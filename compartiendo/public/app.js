import { centavos, dinero, MAX, personas } from './model.js';

const $ = id => document.getElementById(id);
const write = (id, text) => { $(id).textContent = text; };
const demo = typeof demoRequest === 'function';
let config, token = '', ticket, imageVersion = 0;
const references = new WeakMap();

async function api(path, body) {
  if (demo) return demoRequest(path, body);
  const headers = token && path !== 'actividad' ? { Authorization: 'Bearer ' + token } : {};
  const options = { headers, cache: 'no-store' };
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    options.method = 'POST';
    options.body = JSON.stringify(body);
  }
  let response, result;
  try {
    response = await fetch('/api/' + path, { ...options, signal: AbortSignal.timeout?.(18000) });
    result = await response.json();
  } catch {
    throw Error('Se interrumpió la conexión. Actualiza la lista antes de repetir un registro.');
  }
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
    button.className = 'text';
    button.onclick = () => run(button, handler);
    row.append(button);
  }
  $(id).append(row);
}

let selected, other = false, lastView, revision = 0;
const readable = word => word.charAt(0).toLocaleUpperCase('es') + word.slice(1);
const isBreakfast = () => config.ayuda.toLowerCase() === 'desayuno completo';
const coverage = cents => {
  const count = personas(cents, config.costo);
  return count ? personLabel(count) : 'parte de un apoyo';
};
function updateEstimate() {
  const amount = other ? centavos($('amount').value) : selected;
  for (const button of $('presets').children) {
    button.setAttribute('aria-pressed', other ? !button.dataset.cents : Number(button.dataset.cents) === amount);
  }
  $('custom').hidden = !other;
  const valid = Number.isInteger(amount) && amount >= config.minimo && amount <= MAX;
  $('help').disabled = !valid;
  write('help-label', valid ? 'Quiero aportar ' + dinero(amount) : 'Quiero aportar');
  const error = !valid && Boolean($('amount').value);
  $('estimate').classList.toggle('error', error);
  $('amount').setAttribute('aria-invalid', String(error));
  if (!valid) {
    write('estimate', error && !(amount < config.minimo)
      ? 'Escribe hasta ' + dinero(MAX) + ' en pesos, sin separador de miles y con máximo dos decimales.'
      : 'Puedes aportar desde ' + dinero(config.minimo) + ' MXN.');
    return;
  }
  const count = personas(amount, config.costo);
  const rest = amount % config.costo;
  const breakfast = isBreakfast();
  const unit = breakfast ? 'un desayuno' : 'el apoyo para una persona';
  if (!count) {
    $('estimate').replaceChildren('Con ', element('strong', dinero(amount)), ' cubres parte de ' + unit +
      '. Faltan ', element('strong', dinero(config.costo - amount)), ' para completarlo.');
  } else {
    const what = breakfast ? (count === 1 ? '1 desayuno' : count.toLocaleString('es-MX') + ' desayunos') : 'el apoyo para ' + personLabel(count);
    $('estimate').replaceChildren('Con este aporte cubres ', element('strong', what),
      rest ? ' y sumas ' : '.', ...(rest ? [element('strong', dinero(rest)), ' para ' + (breakfast ? 'el siguiente.' : 'otra persona.')] : []));
  }
}
function choices() {
  if (!other && (selected === undefined || selected < config.minimo)) selected = Math.max(10000, config.minimo);
  const options = [...new Set([config.minimo, 5000, 10000, 20000, config.minimo * 2, config.minimo * 4])]
    .filter(n => n >= config.minimo && n <= MAX).slice(0, 3).sort((a, b) => a - b);
  if (!other && !options.includes(selected)) selected = options[0];
  $('presets').replaceChildren();
  for (const n of [...options, null]) {
    const button = element('button', n ? dinero(n) : 'Otro');
    if (n) button.dataset.cents = n;
    else button.setAttribute('aria-controls', 'custom');
    button.onclick = () => {
      other = !n;
      if (n) selected = n;
      updateEstimate();
      if (other) $('amount').focus();
    };
    $('presets').append(button);
  }
}
function milestone(goal, index, active, raised) {
  const item = element('li');
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS(icon.namespaceURI, 'use');
  use.setAttribute('href', '#bread' + Math.min(3,index+1));
  icon.setAttribute('aria-hidden', 'true');
  icon.append(use);
  const reached = raised >= goal;
  if (index === active && !reached) item.setAttribute('aria-current', 'step');
  else item.className = reached ? 'complete' : 'future';
  item.append(icon, element('b', coverage(goal)), element('span', dinero(goal)));
  if (reached || index === active) item.append(element('small', reached ? '✓ Alcanzada' : 'Meta actual'));
  $('milestones').append(item);
}
function render(view) {
  const { confirmados, gastos, desglose } = view;
  const previousMin = config?.minimo;
  config = view.config;
  const index = config.metas.findIndex(n => n > confirmados);
  const active = index === -1 ? config.metas.length - 1 : index;
  const goal = config.metas[active];
  const people = personas(goal, config.costo);
  const total = personas(confirmados, config.costo);
  write('activity-name', config.nombre);
  $('purpose').hidden = false;
  if (index === -1 && total) {
    $('purpose').replaceChildren('Lo reunido alcanza para apoyar a ', element('strong', personLabel(total)), '. Gracias por compartir.');
  } else if (people) {
    $('purpose').replaceChildren(isBreakfast() ? 'Queremos compartir un desayuno con ' : 'Queremos que este apoyo llegue a ',
      element('strong', personLabel(people)), '.');
  } else write('purpose', 'Sumamos aportes para cubrir el costo de la ayuda.');
  write('confirmed', dinero(confirmados));
  write('target', (index === -1 ? 'reunidos en MXN' : 'de ' + dinero(goal) + ' MXN'));
  const percent = Math.min(100, Math.floor(confirmados / goal * 100));
  write('percent', confirmados && !percent ? '< 1 %' : percent + ' %');
  $('meter').max = goal;
  $('meter').value = Math.min(confirmados, goal);
  $('meter').setAttribute('aria-valuetext', dinero(confirmados) + ' reunidos para una meta de ' + dinero(goal));
  if (index === -1) write('next', config.metas.length === 1 ? '¡Alcanzamos la meta!' : '¡Alcanzamos todas las metas!');
  else $('next').replaceChildren('Faltan ', element('strong', dinero(goal - confirmados)), ' para ' +
    (index === 0 && config.metas.length > 1 ? 'la primera meta.' : 'alcanzar la meta actual.'));
  $('milestones').replaceChildren();
  config.metas.forEach((target, i) => milestone(target, i, active, confirmados));
  write('impact', (total ? 'Lo reunido alcanza para ' + personLabel(total) + '. ' :
    confirmados ? 'Faltan ' + dinero(config.costo - confirmados) + ' para cubrir a la primera persona. ' : '') +
    'Solo contamos aportes confirmados. El alcance es estimado.');
  write('unit', readable(config.ayuda) + ' · ' + dinero(config.costo) + ' por persona');
  if (previousMin !== config.minimo) choices();
  $('amount').placeholder = 'Desde ' + dinero(config.minimo) + ' MXN';
  updateEstimate();
  $('balance').replaceChildren();
  const saldo = confirmados - gastos;
  for (const [label, cents] of [['Aportes confirmados', confirmados], ['Gastos registrados', gastos],
    [saldo >= 0 ? 'Saldo disponible' : 'Falta por cubrir', Math.abs(saldo)]]) {
    const row = element('div');
    row.append(element('dt', label), element('dd', dinero(cents)));
    $('balance').append(row);
  }
  $('expenses').replaceChildren();
  $('breakdown').hidden = !desglose.length;
  $('empty').hidden = !!desglose.length;
  write('expense-title', desglose.length === 100 ? 'Ver los últimos 100 gastos' : 'Ver detalle de gastos');
  desglose.forEach(row => attachRow('expenses', row.concepto, row.monto));
  $('loading').hidden = $('notice').hidden = true;
  $('content').hidden = false;
  lastView = JSON.stringify({ config, confirmados, gastos, desglose });
}
async function refreshPublic() {
  if ($('admin').open || document.hidden) return;
  const version = ++revision;
  try {
    const view = await api('actividad');
    if (version !== revision) return;
    if (JSON.stringify(view) !== lastView) render(view);
    $('notice').hidden = true;
  } catch {
    if (version !== revision) return;
    $('loading').hidden = true;
    $('notice').hidden = false;
    write('problem', config ? 'No pudimos actualizar las cifras. Ves el último avance disponible.' : 'No pudimos consultar la colecta. Revisa tu conexión.');
  }
}
$('retry').onclick = refreshPublic;
$('amount').oninput = updateEstimate;
function openMessage(pledge) {
  write('copy-status', '');
  write('message-title', pledge ? 'Cómo aportar' : 'Comparte la colecta');
  write('copy-label', pledge ? 'Copiar mensaje' : 'Copiar enlace');
  const amount = other ? centavos($('amount').value) : selected;
  write('instructions', pledge
    ? config.instrucciones || 'Copia este mensaje y envíalo a quien te compartió la colecta para acordar la entrega. El equipo sumará el aporte al recibirlo.'
    : 'Copia el enlace y compártelo con quienes quieran sumarse.');
  $('draft').value = pledge
    ? '¡Hola! Quiero aportar ' + dinero(amount) + ' MXN para «' + config.nombre + '» de Pausa con Jesús. ¿Cómo coordino la entrega?'
    : 'https://compartiendo.pausaconjesus.com/';
  $('draft').rows = pledge ? 3 : 2;
  $('message').showModal();
  $('copy-button').focus();
}
$('share').onclick = () => openMessage(false);
$('help').onclick = () => openMessage(true);
$('copy-button').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('draft').value);
    write('copy-status', 'Listo. Ya puedes pegarlo en tu conversación.');
  } catch {
    $('draft').focus();
    $('draft').select();
    write('copy-status', 'Seleccionamos el texto. Usa la opción Copiar de tu dispositivo.');
  }
};
for (const button of document.querySelectorAll('[data-close]')) button.onclick = () => button.closest('dialog').close();
function review(title, detail, approve) {
  write('review-title', title);
  write('review-detail', detail);
  write('approve', approve);
  const dialog = $('review');
  dialog.returnValue = '';
  return new Promise(resolve => {
    dialog.onclose = () => resolve(dialog.returnValue === 'confirm');
    $('approve').onclick = () => dialog.close('confirm');
    dialog.showModal();
  });
}
function selectPanel(id) {
  for (const button of $('panels').children) {
    const selected = button.dataset.panel === id;
    button.setAttribute('aria-pressed', selected);
    $(button.dataset.panel).hidden = !selected;
  }
  write('admin-status', '');
}
for (const button of $('panels').children) button.onclick = () => selectPanel(button.dataset.panel);
function previewGoals() {
  const form = $('settings').elements;
  const costo = centavos(form.costo.value);
  const goals = form.metas.value.split('\n').filter(line => line.trim()).map(centavos);
  const valid = amount => Number.isInteger(amount) && amount > 0 && amount <= MAX;
  const correct = valid(costo) && goals.length && goals.length <= 6 &&
    goals.every((n,i) => valid(n) && (!i || n > goals[i-1]));
  write('preview-goals', correct ? goals.map(n => dinero(n) + ' → ' +
    (n < costo ? 'apoyo parcial' : personLabel(personas(n, costo)))).join(' · ') :
    'Revisa el costo y ordena las metas de menor a mayor.');
}
$('settings').oninput = previewGoals;
function fillSettings() {
  const form = $('settings').elements;
  form.instrucciones.value = config.instrucciones || '';
  form.nombre.value = config.nombre;
  form.ayuda.value = config.ayuda;
  form.costo.value = config.costo / 100;
  form.minimo.value = config.minimo / 100;
  form.metas.value = config.metas.map(n => n / 100).join('\n');
  previewGoals();
}
function renderAdmin(view) {
  if (!$('admin').open) return;
  render(view);
  write('minimum', 'Desde ' + dinero(config.minimo) + ' MXN. Solo se suma al confirmar la entrega. Evita datos personales.');
  $('history').replaceChildren();
  const history = view.historial || [];
  write('history-label', 'Aportes confirmados · ' + dinero(view.confirmados) + ' en total');
  if (!history.length) $('history').append(element('li', 'Aún no hay aportes confirmados.'));
  if (history.length === 100) $('history').append(element('li', 'Se muestran los últimos 100 por orden de registro.'));
  for (const row of history) attachRow('history', row.alias || 'Anónimo', row.monto);
  $('contribution').elements.monto.min = config.minimo / 100;
  $('queue').replaceChildren();
  if (!view.pendientes.length) $('queue').append(element('li', 'Aún no hay aportes pendientes.'));
  for (const row of view.pendientes) {
    attachRow('queue', row.alias, row.monto, 'Confirmar aporte', async () => {
      if (!await review('¿Recibiste el aporte?', row.alias + ' · ' + dinero(row.monto) +
        ' MXN. Se sumará al avance público. Esta acción no se puede deshacer desde el panel.', 'Sí, lo recibí')) return;
      renderAdmin(await api('confirmar', { referencia: row.id }));
      write('admin-status', 'Aporte confirmado.');
    });
  }
  $('receipts').replaceChildren();
  if (!view.comprobantes.length) $('receipts').append(element('li', 'Aún no hay gastos registrados.'));
  if (view.comprobantes.length === 100) $('receipts').append(element('li', 'Se muestran los últimos 100 gastos.'));
  for (const row of view.comprobantes) {
    attachRow('receipts', row.concepto, row.monto, row.tieneTicket ? 'Ver ticket' : null, async () => {
      const { ticket } = await api('ticket/' + row.id);
      if (!$('admin').open) return;
      $('receipt-image').src = 'data:image/jpeg;base64,' + ticket;
      write('receipt-title', row.concepto);
      $('receipt-dialog').showModal();
    });
  }
}

let busy = false;
async function run(button, action) {
  if (button.disabled || busy) return;
  busy = true;
  button.disabled = true;
  $('admin-status').classList.remove('error');
  write('admin-status', '');
  $('admin').setAttribute('aria-busy', 'true');
  try { await action(); }
  catch (error) {
    $('admin-status').classList.add('error');
    write('admin-status', error.message);
  } finally {
    button.disabled = false;
    busy = false;
    $('admin').removeAttribute('aria-busy');
    if ($('admin-status').textContent && $('admin').open) $('admin-status').scrollIntoView({block:'nearest'});
  }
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

async function showTools() {
  const view = await api('organizador');
  if (!$('admin').open) return;
  renderAdmin(view);
  fillSettings();
  $('sign-in').hidden = true;
  $('admin-tools').hidden = false;
  selectPanel('aportes');
  $('panels').firstElementChild.focus({ preventScroll: true });
}
function clearTicket() {
  imageVersion++;
  ticket = undefined;
  $('preview-box').hidden = true;
  $('ticket-preview').removeAttribute('src');
  $('save-expense').disabled = false;
}
$('remove-image').onclick = () => {
  $('file').value = '';
  clearTicket();
  $('file').focus();
};
$('admin').onclose = () => {
  token = '';
  $('admin-tools').hidden = true;
  $('sign-in').hidden = demo;
  $('token').value = '';
  $('aportes').querySelector('details').open = false;
  for (const id of ['queue','receipts','history']) $(id).replaceChildren();
  for (const id of ['expense','contribution','settings']) $(id).reset();
  write('admin-status', '');
  write('preview-goals', '');
  clearTicket();
  $('receipt-image').removeAttribute('src');
  $('open-admin').focus();
  refreshPublic();
};
$('open-admin').onclick = () => {
  if (busy) return;
  revision++;
  $('admin').showModal();
  $('admin').scrollTop = 0;
  if (demo) return run($('open-admin'), showTools);
  $('token').focus({ preventScroll: true });
};
$('receipt-dialog').onclose = () => $('receipt-image').removeAttribute('src');
$('refresh').onclick = () => run($('refresh'), async () => { renderAdmin(await api('organizador')); write('admin-status', 'Lista actualizada.'); });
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
  const instrucciones = values.instrucciones.trim();
  const detail = [nombre, ayuda + ' · ' + dinero(costo) + ' por persona', 'Aportes desde ' + dinero(minimo),
    $('preview-goals').textContent, instrucciones].filter(Boolean).join('\n');
  if (!await review('¿Publicar estos cambios?', detail, 'Guardar cambios')) return;
  renderAdmin(await api('configuracion', { nombre, ayuda, costo, minimo, metas, instrucciones }));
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
    $('preview-box').hidden = false;
    write('admin-status', '');
  } catch {
    if (version !== imageVersion) return;
    $('admin-status').classList.add('error');
    write('admin-status', 'No se adjuntó el ticket. Elige un JPG o PNG más pequeño.');
    event.target.value = '';
  } finally {
    if (version === imageVersion) $('save-expense').disabled = false;
  }
};
submit('expense', async (values, form) => {
  const monto = centavos(values.monto), concepto = values.concepto.trim();
  if (!monto || monto > MAX || !concepto) throw Error('Revisa el concepto y el importe del gasto.');
  if (!await review('¿Registrar este gasto?', concepto + ' · ' + dinero(monto) + ' MXN. ' +
    (ticket ? 'El ticket queda en el panel. ' : 'Sin ticket. ') +
    'El concepto y el monto se publicarán. No se puede deshacer desde el panel.', 'Guardar gasto')) return;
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
refreshPublic();
if (!demo) {
  window.addEventListener('pageshow', event => { if (event.persisted) refreshPublic(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshPublic(); });
  setInterval(refreshPublic, 60000);
}
