import { centavos, dinero, MAX, personas } from './model.js';

const $ = id => document.getElementById(id);
const write = (id, text) => { $(id).textContent = text; };
const demo = typeof demoRequest === 'function';
let config, token = '', ticket, imageVersion = 0;
const references = new WeakMap();

async function api(path, body) {
  if (demo) return demoRequest(path, body);
  const headers = token ? { Authorization: 'Bearer ' + token } : {};
  const options = { headers, cache: 'no-store' };
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    options.method = 'POST';
    options.body = JSON.stringify(body);
  }
  const response = await fetch('/api/' + path, options);
  const result = await response.json();
  if (!response.ok) throw Error(result.error || 'No se pudo completar la solicitud.');
  return result;
}

function element(tag, value) {
  const el = document.createElement(tag);
  if (value !== undefined) el.textContent = value;
  return el;
}
function personLabel(count) {
  return count === 1 ? '1 persona' : count.toLocaleString('es-MX') + ' personas';
}
function attachRow(id, label, amount, action, handler) {
  const row = element('li'), text = element('span', label);
  row.append(text, element('strong', dinero(amount)));
  if (action) {
    const button = element('button', action);
    button.type = 'button';
    button.className = 'quiet';
    button.onclick = () => run(button, handler);
    row.append(button);
  }
  $(id).append(row);
}
function updateEstimate() {
  if (!config) return;
  const amount = centavos($('amount').value);
  for (const button of $('presets').children) button.setAttribute('aria-pressed', Number(button.dataset.cents) === amount);
  if (!Number.isFinite(amount) || amount > MAX) {
    write('estimate', $('amount').value ? 'Escribe un importe válido en pesos.' : 'Elige un importe para estimar su impacto.');
    return;
  }
  if (amount < config.minimo) {
    write('estimate', 'Aporte mínimo de ' + dinero(config.minimo) + ' MXN.');
    return;
  }
  const complete = personas(amount, config.costo);
  const partial = Math.min(99, Math.floor(100 * (amount % config.costo) / config.costo));
  const fraction = partial ? partial + ' % del costo para una persona' : 'una parte del costo para una persona';
  write('estimate', complete
    ? 'Cubre la ayuda estimada de ' + personLabel(complete) + (partial ? ' y aporta el ' + fraction + ' más.' : '.')
    : 'Cubre ' + (partial ? 'el ' : '') + fraction + '.');
}

function render(view) {
  const { confirmados, gastos, desglose } = view;
  config = view.config;
  write('activity-name', config.nombre);
  write('confirmed', dinero(confirmados));
  write('impact', 'Ayuda estimada para ' + personLabel(personas(confirmados, config.costo)));
  const next = config.metas.find(goal => goal > confirmados);
  write('next', next ? 'Faltan ' + dinero(next - confirmados) + ' para la siguiente meta.' : 'Todas las metas alcanzadas.');
  $('milestones').replaceChildren();
  for (const target of config.metas) {
    const label = dinero(target) + ' · ' + personLabel(personas(target, config.costo));
    const percent = Math.min(100, Math.floor(confirmados / target * 100));
    const row = element('li'), meter = element('progress');
    row.className = 'tier';
    meter.max = target;
    meter.value = Math.min(confirmados, target);
    meter.setAttribute('aria-label', label);
    row.append(element('span', label), element('small', percent === 100 ? 'Alcanzada' : percent + ' %'), meter);
    $('milestones').append(row);
  }
  write('unit', config.ayuda + ' · ' + dinero(config.costo) + ' MXN por persona');
  $('amount').min = config.minimo / 100;
  $('presets').replaceChildren();
  for (const cents of [...new Set([config.minimo, 5000, 10000, 20000])].filter(n => n >= config.minimo)) {
    const button = element('button', dinero(cents));
    button.className = 'quiet';
    button.type = 'button';
    button.dataset.cents = cents;
    button.onclick = () => { $('amount').value = cents / 100; updateEstimate(); };
    $('presets').append(button);
  }
  updateEstimate();
  $('balance').replaceChildren();
  const saldo = confirmados - gastos;
  for (const [label, cents] of [['Confirmado', confirmados], ['Gastos por reembolsar', gastos],
    [saldo >= 0 ? 'Saldo tras reembolsar' : 'Faltante para reembolsar', Math.abs(saldo)]]) {
    const row = element('div');
    row.append(element('dt', label), element('dd', dinero(cents)));
    $('balance').append(row);
  }
  $('expenses').replaceChildren();
  if (!desglose.length) $('expenses').append(element('li', 'Aún no hay gastos registrados.'));
  desglose.forEach(row => attachRow('expenses', row.concepto, row.monto));
}

function fillSettings() {
  const form = $('settings').elements;
  form.nombre.value = config.nombre;
  form.ayuda.value = config.ayuda;
  form.costo.value = config.costo / 100;
  form.minimo.value = config.minimo / 100;
  form.metas.value = config.metas.map(n => n / 100).join('\n');
}
function renderAdmin(view) {
  render(view);
  $('contribution').elements.monto.min = config.minimo / 100;
  $('queue').replaceChildren();
  if (!view.pendientes.length) $('queue').append(element('li', 'Aún no hay aportes pendientes.'));
  for (const row of view.pendientes) {
    attachRow('queue', row.alias, row.monto, 'Confirmar aporte', async () => {
      renderAdmin(await api('confirmar', { referencia: row.id }));
      write('admin-status', 'Aporte confirmado.');
    });
  }
  $('receipts').replaceChildren();
  if (!view.comprobantes.length) $('receipts').append(element('li', 'Aún no hay gastos registrados.'));
  for (const row of view.comprobantes) {
    attachRow('receipts', row.concepto, row.monto, row.tieneTicket ? 'Ver ticket' : null, async () => {
      const { ticket } = await api('ticket/' + row.id);
      $('receipt-image').src = 'data:image/jpeg;base64,' + ticket;
      write('receipt-title', row.concepto);
      $('receipt-dialog').showModal();
    });
  }
}
async function run(button, action) {
  if (button.disabled) return;
  button.disabled = true;
  write('admin-status', '');
  try { await action(); }
  catch (error) { write('admin-status', error.message); }
  finally { button.disabled = false; }
}
function submit(id, action) {
  $(id).onsubmit = event => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    run(event.submitter || form.querySelector('button'), () => action(values, form));
  };
}
function withReference(form, payload) {
  const snapshot = JSON.stringify(payload);
  const previous = references.get(form);
  const referencia = previous?.snapshot === snapshot ? previous.referencia : crypto.randomUUID();
  references.set(form, { snapshot, referencia });
  return { ...payload, referencia };
}
function openAdmin() {
  $('admin').hidden = false;
  $('open-admin').setAttribute('aria-expanded', 'true');
  $('admin').scrollIntoView({ block: 'start' });
}
async function showTools() {
  renderAdmin(await api('organizador'));
  fillSettings();
  $('sign-in').hidden = true;
  $('admin-tools').hidden = false;
  $('settings').elements.nombre.focus({ preventScroll: true });
}
function clearTicket() {
  imageVersion++;
  ticket = undefined;
  $('ticket-preview').hidden = true;
  $('ticket-preview').removeAttribute('src');
  $('save-expense').disabled = false;
}
function closeAdmin() {
  $('admin').hidden = true;
  $('open-admin').setAttribute('aria-expanded', 'false');
  $('admin-tools').hidden = true;
  $('sign-in').hidden = demo;
  $('token').value = '';
  $('queue').replaceChildren();
  $('receipts').replaceChildren();
  $('expense').reset();
  $('contribution').reset();
  clearTicket();
  if ($('receipt-dialog').open) $('receipt-dialog').close();
  $('receipt-image').removeAttribute('src');
  token = '';
  $('open-admin').focus();
}

$('amount').oninput = updateEstimate;
$('open-admin').onclick = () => {
  if (!$('admin').hidden) return closeAdmin();
  openAdmin();
  if (demo) return run($('open-admin'), showTools);
  $('token').focus({ preventScroll: true });
};
$('close-admin').onclick = closeAdmin;
$('refresh').onclick = () => run($('refresh'), async () => renderAdmin(await api('organizador')));
submit('sign-in', async () => {
  token = $('token').value.trim();
  $('token').value = '';
  try { await showTools(); }
  catch (error) { token = ''; throw error; }
});
submit('settings', async values => {
  const nombre = values.nombre.trim(), ayuda = values.ayuda.trim();
  const costo = centavos(values.costo), minimo = centavos(values.minimo);
  const metas = values.metas.split('\n').filter(line => line.trim()).map(centavos);
  const validAmount = n => Number.isInteger(n) && n > 0 && n <= MAX;
  if (!nombre || !ayuda || !validAmount(costo) || !validAmount(minimo) ||
      !metas.length || metas.length > 6 || metas.some((v, i) => !validAmount(v) || (i > 0 && v <= metas[i - 1]))) {
    throw Error('Revisa el tipo de ayuda, los importes y las metas en orden ascendente.');
  }
  renderAdmin(await api('configuracion', { nombre, ayuda, costo, minimo, metas }));
  fillSettings();
  write('admin-status', 'Configuración guardada.');
});
submit('contribution', async (values, form) => {
  const monto = centavos(values.monto);
  if (!monto || monto < config.minimo || monto > MAX) throw Error('Ingresa un importe igual o mayor al mínimo.');
  await api('aporte', withReference(form, { alias: values.alias.trim() || undefined, monto }));
  renderAdmin(await api('organizador'));
  references.delete(form);
  form.reset();
  write('admin-status', 'Aporte guardado como pendiente.');
});
$('file').onchange = async event => {
  clearTicket();
  const version = imageVersion, [file] = event.target.files;
  if (!file) return;
  $('save-expense').disabled = true;
  try {
    if (!['image/jpeg', 'image/png'].includes(file.type) || file.size > 10000000) throw Error();
    const image = await createImageBitmap(file);
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 1200 / Math.max(image.width, image.height));
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    image.close();
    if (version !== imageVersion) return;
    const encoded = canvas.toDataURL('image/jpeg', .76);
    if (encoded.length > 330000) throw Error();
    ticket = encoded.split(',')[1];
    $('ticket-preview').src = encoded;
    $('ticket-preview').hidden = false;
    write('admin-status', '');
  } catch {
    if (version !== imageVersion) return;
    write('admin-status', 'No pudimos preparar la imagen. Usa un JPG o PNG de menor tamaño.');
    event.target.value = '';
  } finally {
    if (version === imageVersion) $('save-expense').disabled = false;
  }
};
submit('expense', async (values, form) => {
  const monto = centavos(values.monto), concepto = values.concepto.trim();
  if (!monto || monto > MAX || !concepto) throw Error('Revisa el concepto y el importe del gasto.');
  renderAdmin(await api('gasto', withReference(form, { concepto, monto, ticket })));
  references.delete(form);
  form.reset();
  clearTicket();
  write('admin-status', 'Gasto guardado.');
});

if (demo) {
  $('demo-note').hidden = false;
  $('sign-in').hidden = true;
  $('reset').hidden = false;
  $('reset').onclick = () => {
    if (!confirm('¿Restaurar los datos ficticios y borrar los cambios locales?')) return;
    run($('reset'), async () => {
      await api('reset');
      await showTools();
      write('admin-status', 'Datos de ejemplo restaurados.');
    });
  };
}
api('actividad').then(render).catch(() => {
  write('notice', 'El avance no está disponible. Recarga la página para intentarlo de nuevo.');
  $('notice').hidden = false;
});
