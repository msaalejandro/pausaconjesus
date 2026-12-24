import { DurableObject } from 'cloudflare:workers';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { z } from 'zod';
import { DEFAULT_CONFIG, MAX, personas } from '../public/model.js';

const label = length => z.string().trim().min(1).max(length);
const amount = z.number().int().min(1).max(MAX);
const reference = z.string().regex(/^[a-zA-Z0-9_-]{8,72}$/);
const contribution = z.object({ referencia: reference, alias: label(60).optional(), monto: amount }).strict();
const configuration = z.object({
  nombre: label(80), ayuda: label(60), costo: amount, minimo: amount,
  instrucciones: z.string().trim().max(300).optional(),
  metas: z.array(amount).min(1).max(6).refine(values => values.every((v, i) => i === 0 || v > values[i - 1])),
}).strict();
const expense = z.object({
  referencia: reference, concepto: label(80), monto: amount,
  ticket: z.string().max(330000).regex(/^\/9j\/[A-Za-z0-9+/]+={0,2}$/).optional(),
}).strict();

const privateHeaders = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
const json = (value, status = 200, headers = {}) => Response.json(value, {
  status, headers: { ...privateHeaders, ...headers },
});
const fail = (error, status) => json({ error }, status);
const sum = (db, query) => db.exec(query).one().total;

export class Ledger extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.db = ctx.storage.sql;
    this.db.exec(`CREATE TABLE IF NOT EXISTS config (id INTEGER PRIMARY KEY, value TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS contributions (
        id TEXT PRIMARY KEY, alias TEXT NOT NULL, amount INTEGER NOT NULL,
        confirmed INTEGER DEFAULT 0, created TEXT DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS expenses (
        id TEXT PRIMARY KEY, label TEXT NOT NULL, amount INTEGER NOT NULL, ticket TEXT,
        created TEXT DEFAULT CURRENT_TIMESTAMP
      );`);
  }
  config() {
    return JSON.parse(this.db.exec('SELECT value FROM config WHERE id=1').toArray()[0]?.value
      ?? JSON.stringify(DEFAULT_CONFIG));
  }
  summary() {
    const confirmados = sum(this.db, 'SELECT COALESCE(SUM(amount), 0) AS total FROM contributions WHERE confirmed=1');
    const gastos = sum(this.db, 'SELECT COALESCE(SUM(amount), 0) AS total FROM expenses');
    return { config: this.config(), confirmados, gastos,
      desglose: this.db.exec('SELECT label AS concepto, amount AS monto FROM expenses ORDER BY rowid DESC LIMIT 100').toArray() };
  }
  admin() {
    return { ...this.summary(),
      historial: this.db.exec('SELECT alias, amount AS monto FROM contributions WHERE confirmed=1 ORDER BY rowid DESC LIMIT 100').toArray(),
      pendientes: this.db.exec('SELECT id, alias, amount AS monto FROM contributions WHERE confirmed=0 ORDER BY rowid DESC').toArray(),
      comprobantes: this.db.exec('SELECT id, label AS concepto, amount AS monto, ticket IS NOT NULL AS tieneTicket FROM expenses ORDER BY rowid DESC LIMIT 100').toArray() };
  }
  configure(config) {
    this.db.exec('INSERT OR REPLACE INTO config (id,value) VALUES (1,?)', JSON.stringify(config));
    return this.admin();
  }
  addContribution({ referencia, alias = 'Anónimo', monto }) {
    const previous = this.db.exec('SELECT alias, amount, confirmed FROM contributions WHERE id=?', referencia).toArray()[0];
    if (previous && (previous.alias !== alias || previous.amount !== monto)) {
      return { error: 'La referencia ya corresponde a otro aporte.', status: 409 };
    }
    const config = this.config();
    if (!previous && monto < config.minimo) return { error: 'El aporte está por debajo del mínimo de la actividad.', status: 400 };
    if (!previous) this.db.exec('INSERT INTO contributions (id,alias,amount) VALUES (?,?,?)', referencia, alias, monto);
    return { referencia, estado: previous?.confirmed ? 'confirmado' : 'pendiente', monto,
      personasEstimadas: personas(monto, config.costo), registrado: !previous };
  }
  confirm(id) {
    if (!this.db.exec('SELECT id FROM contributions WHERE id=?', id).toArray().length) return false;
    this.db.exec('UPDATE contributions SET confirmed=1 WHERE id=?', id);
    return true;
  }
  addExpense({ referencia, concepto, monto, ticket }) {
    const previous = this.db.exec('SELECT label, amount, ticket FROM expenses WHERE id=?', referencia).toArray()[0];
    if (previous) return previous.label === concepto && previous.amount === monto && previous.ticket === (ticket ?? null);
    this.db.exec('INSERT INTO expenses (id,label,amount,ticket) VALUES (?,?,?,?)', referencia, concepto, monto, ticket ?? null);
    return true;
  }
  ticket(id) {
    return this.db.exec('SELECT ticket FROM expenses WHERE id=?', id).toArray()[0]?.ticket ?? null;
  }
}

async function matchesSecret(request, secret) {
  if (typeof secret !== 'string' || secret.length < 32) return false;
  const supplied = request.headers.get('Authorization');
  if (!supplied?.startsWith('Bearer ') || supplied.length > 512) return false;
  const encode = value => new TextEncoder().encode(value);
  const [actual, expected] = await Promise.all([
    crypto.subtle.digest('SHA-256', encode(supplied.slice(7))),
    crypto.subtle.digest('SHA-256', encode(secret)),
  ]);
  return crypto.subtle.timingSafeEqual(actual, expected);
}

async function readJson(request, limit) {
  if (!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json') || !request.body) return null;
  const stream = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0, value = '';
  for (;;) {
    const { done, value: chunk } = await stream.read();
    if (done) break;
    size += chunk.byteLength;
    if (size > limit) {
      await stream.cancel();
      return null;
    }
    value += decoder.decode(chunk, { stream: true });
  }
  try { return JSON.parse(value + decoder.decode()); }
  catch { return null; }
}

const toMcp = (payload, isError = false) => ({
  content: [{ type: 'text', text: JSON.stringify(payload) }], ...(isError ? { isError } : {}),
});

async function handleMcp(request, env, ledger) {
  if (env.MCP_TOKEN === env.ORGANIZER_TOKEN || !(await matchesSecret(request, env.MCP_TOKEN))) {
    return fail('Se requiere un token MCP.', 401, { 'WWW-Authenticate': 'Bearer realm="compartiendo"' });
  }
  if (request.method !== 'POST') return fail('Usa POST.', 405, { Allow: 'POST' });
  const message = await readJson(request, 16000);
  if (!message) return fail('Solicitud MCP inválida.', 400);
  const server = new McpServer({ name: 'compartiendo-el-pan', version: '1.0.0' });
  server.registerTool('consultar_avance', {
    description: 'Consulta metas y avance público de la actividad de Compartiendo el pan.',
    inputSchema: {}, annotations: { readOnlyHint: true },
  }, async () => toMcp(await ledger.summary()));
  server.registerTool('registrar_aporte', {
    description: 'Registra un aporte recibido fuera de la app como pendiente. Confirma con la persona usuaria el importe en MXN antes de llamar. Conserva la misma referencia al reintentar un aporte. Usa un alias opcional sin datos de contacto.',
    inputSchema: {
      referencia: reference.describe('Identificador único de 8 a 72 caracteres para evitar duplicados'),
      alias: label(60).optional(),
      monto_mxn: z.number().positive().max(MAX / 100).describe('Importe en pesos mexicanos, con hasta dos decimales'),
    },
    annotations: { idempotentHint: true, destructiveHint: false, openWorldHint: false },
  }, async ({ referencia, alias, monto_mxn }) => {
    const cents = Math.round(monto_mxn * 100);
    if (Math.abs(monto_mxn * 100 - cents) > 0.00001 || cents < 1) {
      return toMcp({ error: 'El importe admite hasta dos decimales.' }, true);
    }
    const result = await ledger.addContribution({ referencia, alias, monto: cents });
    if (result.error) return toMcp({ error: result.error }, true);
    const { monto, ...details } = result;
    return toMcp({ ...details, monto_mxn: monto / 100 });
  });
  const transport = new WebStandardStreamableHTTPServerTransport({ enableJsonResponse: true });
  await server.connect(transport);
  try {
    const response = await transport.handleRequest(request, { parsedBody: message });
    const secured = new Response(response.body, response);
    for (const [key, value] of Object.entries(privateHeaders)) secured.headers.set(key, value);
    return secured;
  } finally { await server.close(); }
}

async function handleApi(request, env, ledger, path) {
  const method = request.method;
  if (path === '/api/actividad' && method === 'GET') return json(await ledger.summary());
  if (!(await matchesSecret(request, env.ORGANIZER_TOKEN))) return fail('Clave de organizador requerida o incorrecta.', 401);
  if (path === '/api/organizador' && method === 'GET') return json(await ledger.admin());
  const ticketId = path.match(/^\/api\/ticket\/([a-zA-Z0-9_-]{8,72})$/)?.[1];
  if (ticketId && method === 'GET') {
    const ticket = await ledger.ticket(ticketId);
    if (!ticket) return fail('Ticket no encontrado.', 404);
    return json({ ticket });
  }
  if (method !== 'POST') return fail('Ruta no disponible.', 404);
  const payload = await readJson(request, path === '/api/gasto' ? 340000 : 4000);
  if (path === '/api/configuracion') {
    const parsed = configuration.safeParse(payload);
    if (!parsed.success) return fail('Revisa el costo, el mínimo y las metas en orden ascendente.', 400);
    return json(await ledger.configure(parsed.data));
  }
  if (path === '/api/aporte') {
    const parsed = contribution.safeParse(payload);
    if (!parsed.success) return fail('Revisa el importe y el alias.', 400);
    const result = await ledger.addContribution(parsed.data);
    return result.error ? fail(result.error, result.status) : json(result);
  }
  if (path === '/api/confirmar') {
    const id = reference.safeParse(payload?.referencia);
    if (!id.success || !await ledger.confirm(id.data)) return fail('No se encontró el aporte.', 404);
    return json(await ledger.admin());
  }
  if (path === '/api/gasto') {
    const parsed = expense.safeParse(payload);
    if (!parsed.success) return fail('Revisa el gasto o el tamaño de la imagen.', 400);
    if (parsed.data.ticket) {
      try {
        if (!atob(parsed.data.ticket).endsWith('\xff\xd9')) return fail('El comprobante no es un JPEG válido.', 400);
      } catch { return fail('El comprobante no es un JPEG válido.', 400); }
    }
    if (!await ledger.addExpense(parsed.data)) return fail('La referencia ya corresponde a otro gasto.', 409);
    return json(await ledger.admin());
  }
  return fail('Ruta no disponible.', 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/mcp' && !url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
    const origin = request.headers.get('Origin');
    if (origin && origin !== url.origin) return fail('Origen no autorizado.', 403);
    const ledger = env.LEDGER.getByName('actividad');
    try {
      return await (url.pathname === '/mcp'
        ? handleMcp(request, env, ledger)
        : handleApi(request, env, ledger, url.pathname));
    } catch {
      return fail('El servicio no pudo completar la solicitud. Intenta de nuevo.', 500);
    }
  },
};
