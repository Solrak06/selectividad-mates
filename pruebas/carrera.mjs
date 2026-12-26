// node pruebas/carrera.mjs: las preguntas rápidas de la carrera (js/carrera.js). Cada materia y cada bloque tienen bastantes, con opciones distintas y una sola buena.
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), run = f => vm.runInThisContext(fs.readFileSync(path.join(R, f), 'utf8'), { filename: f }); globalThis.window = globalThis;
for (const f of ['js/materias.js', 'js/indice.js', 'js/temario.js', 'js/carrera.js']) run(f); for (const d of ['js/temas', 'js/temario']) for (const f of fs.readdirSync(path.join(R, d))) if (d === 'js/temas' || /^sesiones/.test(f)) run(`${d}/${f}`);
const mal = []; let total = 0, menos = [1e9, ''];
for (const M of MATERIAS) {
  const m = M.id, B = m === 'mat' || m === 'cs' ? TEMARIO[m].blocks.map(b => [b.name || b.titulo || b.id, b.groups.flatMap(g => g.topics).filter(id => SESIONES[id]).map(id => ({ id, X: SESIONES[id] }))]) : [...new Set(TEMAS[m].map(t => t.bloque))].map(b => [b, TEMAS[m].filter(t => t.bloque === b).map(X => ({ id: X.id, X }))]);
  let n = 0; for (const [b, T] of B) { const P = CARRERA.preguntas(T); n += P.length; if (P.length < 8) mal.push(`${m} «${b}»: solo ${P.length} preguntas`); if (P.length < menos[0]) menos = [P.length, `${m} «${b}»`];
    for (const q of P) { const o = q.o.map(x => String(x).trim()); if (o.some(x => !x || x === 'undefined')) mal.push(`${m}/${q.t}: opción vacía en «${q.q}»`); if (new Set(o).size !== o.length) mal.push(`${m}/${q.t}: opciones repetidas en «${q.q}»: ${q.o.join(' | ')}`); if (o.length < 2) mal.push(`${m}/${q.t}: una sola opción en «${q.q}»`); if (!q.q || !q.t) mal.push(`${m}: pregunta sin texto`); } }
  total += n; if (n < 60) mal.push(`${m}: solo ${n} preguntas`);
}
mal.forEach(x => console.log('MAL', x)); console.log(`${total} preguntas rápidas en ${MATERIAS.length} materias; el bloque con menos, ${menos[1]}: ${menos[0]}`); console.log(mal.length ? `${mal.length} fallos` : 'BIEN'); process.exit(mal.length ? 1 : 0);
