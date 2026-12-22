// Saca a data/portada.js el examen más reciente de cada tema de matemáticas, para que la portada no cargue los 1,1 MB de problemas.
// Uso: node herramientas/generar-portada.mjs (hay que repetirlo si cambian data/mat.js, data/cs.js, data/explicaciones.js o js/guias.js)
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const w = {}; w.window = w; const ctx = vm.createContext(w);
for (const f of ['js/temario.js', 'js/guias.js', 'data/mat.js', 'data/cs.js', 'data/explicaciones.js']) vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctx, { filename: f });
const D = w.DATA || vm.runInContext('DATA', ctx), X = w.EXPL || vm.runInContext('EXPL', ctx), G = w.GUIAS || vm.runInContext('GUIAS', ctx), T = w.TEMARIO, out = {};
for (const s of ['mat', 'cs']) {
  out[s] = {};
  for (const b of T[s].blocks) for (const id of b.groups.flatMap(g => g.topics)) {
    const p = D[s].filter(p => { p.s = s; return p.b === b.key && ((X[s + ':' + p.id]?.teoria || []).includes(id) || G.classify(p).includes(id)); }).sort((a, z) => z.y - a.y)[0];
    if (p) out[s][id] = { s, id: p.id, c: p.c, y: p.y, t: p.t.slice(0, 200), e: p.e };
  }
}
fs.writeFileSync(path.join(raiz, 'data/portada.js'), 'window.PORTADA=' + JSON.stringify(out) + ';\n');
console.log('mat', Object.keys(out.mat).length, 'cs', Object.keys(out.cs).length, 'temas con examen');
