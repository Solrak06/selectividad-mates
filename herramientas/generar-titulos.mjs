// Saca los títulos de js/temario/*.js a js/temario/titulos.js para no tener que cargar los 550 KB del temario en la portada.
// Uso: node herramientas/generar-titulos.mjs
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const w = { addEventListener() { }, matchMedia: () => ({ matches: false }), document: { addEventListener() { } } }; w.window = w; const ctx = vm.createContext(w);
const run = f => vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctx, { filename: f });
run('js/temario.js');
for (const f of ['algebra', 'geometria', 'analisis1', 'analisis2', 'probabilidad', 'estadistica']) run(`js/temario/${f}.js`);
run('js/materias.js'); for (const f of ['algebra', 'geometria', 'analisis', 'probabilidad', 'estadistica']) run(`js/temario/sesiones-${f}.js`); // la frase que resume el tema es la de su sesión
const t = {}; for (const id in w.TOPICS) t[id] = [w.TOPICS[id].title, (((w.SESIONES || {})[id] || {}).idea || w.TOPICS[id].sub || '').replace(/[$*]/g, '')];
fs.writeFileSync(path.join(raiz, 'js/temario/titulos.js'), 'window.TITULOS=' + JSON.stringify(t) + ';\n');
console.log(Object.keys(t).length, 'títulos'); for (const s of ['mat', 'cs']) console.log(s, w.TEMARIO[s].blocks.map(b => b.name + ': ' + b.groups.flatMap(g => g.topics).join(' ')).join('\n   '));
