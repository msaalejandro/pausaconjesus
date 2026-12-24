const DEMO_KEY = 'compartiendo-el-pan-demo-v2';
const demoSeed = () => ({
  config: structuredClone(DEFAULT_CONFIG),
  contributions: [{ id: 'aporte-demo', monto: 180000, confirmed: true }],
  expenses: [{ id: 'pan-demo', concepto: 'Pan dulce', monto: 84000 },
    { id: 'fruta-demo', concepto: 'Fruta de temporada', monto: 36000 }],
});
function demoRequest(path, body) {
  const state = path === 'reset' ? demoSeed() : JSON.parse(localStorage.getItem(DEMO_KEY)) ?? demoSeed();
  if (path.startsWith('ticket/')) return { ticket: state.expenses.find(row => row.id === path.slice(7))?.ticket };
  if (path === 'configuracion') state.config = body;
  if (path === 'aporte') state.contributions.unshift({ ...body, id: body.referencia, alias: body.alias || 'Anónimo' });
  if (path === 'confirmar') state.contributions.find(row => row.id === body.referencia).confirmed = true;
  if (path === 'gasto') state.expenses.unshift({ ...body, id: body.referencia });
  if (body || path === 'reset') localStorage.setItem(DEMO_KEY, JSON.stringify(state));
  return {
    config: state.config,
    confirmados: state.contributions.filter(row => row.confirmed).reduce((total, row) => total + row.monto, 0),
    gastos: state.expenses.reduce((total, row) => total + row.monto, 0),
    desglose: state.expenses,
    historial: state.contributions.filter(row => row.confirmed).slice(0, 100),
    pendientes: state.contributions.filter(row => !row.confirmed),
    comprobantes: state.expenses.map(row => ({ ...row, tieneTicket: Boolean(row.ticket) })),
  };
}
