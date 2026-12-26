// node herramientas/generar-iconos.mjs <carpeta icons de lucide-static>
// Escribe js/iconos.js solo con los iconos que usan las escenas de los temas («[crown] texto»). Iconos Lucide, licencia ISC.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), de = process.argv[2]; if (!de || !fs.existsSync(path.join(de, 'circle.svg'))) { console.log('Falta la carpeta de iconos de lucide: no se ha tocado nada'); process.exit(1); }
const F = ['js/temas', 'js/temario', 'data/pau'].flatMap(d => fs.readdirSync(path.join(raiz, d)).map(f => path.join(raiz, d, f))), U = new Set(['circle', 'siren', 'ear', 'sprout', 'rabbit', 'cat', 'bird']);
for (const f of F) for (const l of fs.readFileSync(f, 'utf8').split('\n')) if (/^(%|ver:)/.test(l)) { for (const m of l.matchAll(/\[([a-z][a-z0-9-]+)\]/g)) U.add(m[1]); for (const m of l.matchAll(/\bico (?:[a-z]\w* )?[-\d.]+ [-\d.]+ [\d.]+ \w+ ([a-z][a-z0-9-]+)/g)) U.add(m[1]); if (l.includes('atlas ')) for (const m of l.matchAll(/(?:\| |& |! )i \S+ ([a-z][a-z0-9-]+) [a-z]+/g)) U.add(m[1]); }
const o = {}, no = []; for (const n of [...U].sort()) { const f = path.join(de, n + '.svg'); if (!fs.existsSync(f)) { no.push(n); continue; } o[n] = fs.readFileSync(f, 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, '').replace(/\s*\n\s*/g, '').replace(/ \/>/g, '/>').trim(); }
fs.writeFileSync(path.join(raiz, 'js/iconos.js'), `/* Iconos Lucide (https://lucide.dev), licencia ISC. Generado con herramientas/generar-iconos.mjs: solo los que se usan. */\nwindow.ICONOS=${JSON.stringify(o)};\n`);
console.log(`${Object.keys(o).length} iconos`); if (no.length) { console.log('No existen: ' + no.join(', ')); process.exit(1); }
