// Deja en salida/ solo lo que tiene que estar en internet: sin pruebas, sin herramientas y sin documentación.
//   node herramientas/montar-salida.mjs
// Es la orden de construcción para Cloudflare Pages (carpeta de salida: «salida»). Se para si algo no cabe en su plan gratuito.
import { cpSync, rmSync, mkdirSync, readdirSync, statSync, existsSync, readFileSync } from 'node:fs';
import path from 'node:path'; import { fileURLToPath } from 'node:url';

const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), S = path.join(R, 'salida');
const CARPETAS = ['.well-known', 'apuntes', 'css', 'data', 'fuentes', 'iconos', 'js', 'legal', 'resueltos', 'vendor'], SUELTOS = ['404.html', '_headers', 'app.webmanifest', 'index.html', 'robots.txt', 'sitemap.xml', 'sw.js'], SI_HAY = ['ads.txt'];
const MB = 1024 * 1024, TOPE = 25 * MB, CUANTOS = 20000; // límites de Cloudflare Pages gratis, mirados el 25-12-2026

rmSync(S, { recursive: true, force: true }); mkdirSync(S);
for (const f of [...CARPETAS, ...SUELTOS]) { if (!existsSync(path.join(R, f))) { console.error(`Falta ${f}`); process.exit(1); } cpSync(path.join(R, f), path.join(S, f), { recursive: true }); }
for (const f of SI_HAY) if (existsSync(path.join(R, f))) cpSync(path.join(R, f), path.join(S, f));

const malos = []; let n = 0, peso = 0;
(function mira(d) { for (const e of readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) { mira(f); continue; } const t = statSync(f).size; n++; peso += t; const r = path.relative(S, f); if (t > TOPE) malos.push(`${r}: ${Math.round(t / MB)} MB, y el tope es 25`); if (/(^|[\\/])(\.env|.*\.(pem|key|md|py|bat))$/i.test(r)) malos.push(`${r}: no debería publicarse`); } })(S);
if (n > CUANTOS) malos.push(`${n} archivos, y el tope es ${CUANTOS}`);
if (existsSync(path.join(S, 'ads.txt')) && !/^google\.com, pub-\d{16}, DIRECT, f08c47fec0942fa0\s*$/.test(readFileSync(path.join(S, 'ads.txt'), 'utf8'))) malos.push('ads.txt no tiene el formato de Google');
malos.forEach(m => console.error(m)); console.log(`salida/: ${n} archivos, ${Math.round(peso / MB)} MB${malos.length ? '' : ', todo cabe'}`); process.exit(malos.length ? 1 : 0);
