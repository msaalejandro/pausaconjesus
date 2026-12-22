export const DEFAULT_CONFIG = {
  nombre: 'Desayuno comunitario',
  ayuda: 'desayuno completo',
  costo: 7500,
  minimo: 5000,
  metas: [300000, 450000, 600000],
};
export const MAX = 99999900;
export const dinero = cents => new Intl.NumberFormat('es-MX', {
  style: 'currency', currency: 'MXN', minimumFractionDigits: cents % 100 ? 2 : 0,
}).format(cents / 100);
export const personas = (cents, costo) => Math.floor(cents / costo);
export const centavos = value => {
  const match = String(value).trim().match(/^(\d{1,6})(?:[.,](\d{1,2}))?$/);
  return match ? Number(match[1]) * 100 + Number((match[2] || '').padEnd(2, '0')) : NaN;
};
