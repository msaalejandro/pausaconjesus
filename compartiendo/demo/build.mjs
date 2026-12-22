import { readFileSync, writeFileSync } from 'node:fs';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const hero = readFileSync(new URL('../public/comunidad.webp', import.meta.url)).toString('base64');
const model = read('../public/model.js').replace(/^export /gm, '');
const app = read('../public/app.js').replace(/^import .*\n/, '');
const html = read('../public/index.html')
  .replace('<link rel="icon" href="./favicon.svg" type="image/svg+xml">', '')
  .replace('<link rel="stylesheet" href="./style.css">', () => '<style>' + read('../public/style.css') + '</style>')
  .replace('<script type="module" src="./app.js"></script>', () =>
    '<script type="module">\n' + model + read('./local.js') + '\n' + app + '</script>')
  .replace('./comunidad.webp', 'data:image/webp;base64,' + hero);
writeFileSync(process.argv[2] || 'Compartiendo-el-pan-v2.html', html);
