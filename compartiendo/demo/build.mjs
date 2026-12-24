import { readFileSync, writeFileSync } from 'node:fs';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const hero = readFileSync(new URL('../public/desayuno.webp', import.meta.url)).toString('base64');
const model = read('../public/model.js').replace(/^export /gm, '');
const app = read('../public/app.js').replace(/^import .*\n/, '');
const html = read('../public/index.html')
  .replace('<link rel="icon" href="./favicon.svg" type="image/svg+xml">', '')
  .replace('<link rel="stylesheet" href="./style.css">', () => '<style>' + read('../public/style.css') + '</style>')
  .replace('<script type="module" src="./app.js"></script>', () =>
    '<script type="module">\n' + model + read('./local.js') + '\n' + app + '</script>')
  .replace('./desayuno.webp', 'data:image/webp;base64,' + hero)
  .replace(/\.\/tipos\/[a-z0-9-]+\.woff2/g, font => 'data:font/woff2;base64,' +
    readFileSync(new URL('../public/' + font, import.meta.url)).toString('base64'))
  .replace('</body>', () => '<!--\n' + ['atkinson-hyperlegible', 'cormorant-garamond']
    .map(name => read('../public/tipos/' + name + '-LICENSE.txt')).join('\n') + '\n-->\n</body>');
writeFileSync(process.argv[2] || 'Compartiendo-el-pan-v2.html', html);
