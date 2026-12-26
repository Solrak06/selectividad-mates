// node pruebas/temario.mjs [-v]   Pregunta al asistente por cada apartado del temario y mira si contesta con ese tema y con contexto
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
import os from 'os'; import { execFile } from 'child_process';
// Son miles de preguntas: se reparten entre varios procesos («i/n» es uno de ellos) y el primero suma
const PT = (process.argv.find(x => /^\d+\/\d+$/.test(x)) || '').split('/').map(Number), N = Math.max(2, Math.min(6, os.cpus().length >> 1));
if (PT.length < 2) {
  const R = await Promise.all([...Array(N).keys()].map(i => new Promise((si, no) => execFile(process.execPath, [fileURLToPath(import.meta.url), `${i}/${N}`], { maxBuffer: 1 << 26 }, (e, o) => e ? no(e) : si(JSON.parse(o.trim().split('\n').pop()))))));
  const S = k => R.reduce((a, r) => a + r[k], 0), J = k => R.flatMap(r => r[k]), n = S('n'), ap = S('ap'), sin = J('sinCtx');
  console.log(`${n} apartados: tema correcto ${S('tema')}, el propio apartado ${ap}, respuestas sueltas ${sin.length}, sin respuesta ${J('no').length}`); if (process.argv.includes('-v')) console.log([...sin.slice(0, 12), ...J('no').slice(0, 8), ...J('fallos').slice(0, 40)].join('\n'));
  process.exit(ap < n * .85 || sin.length ? 1 : 0);
}
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), w = { console }; w.window = w; const ctx = vm.createContext(w), run = f => vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctx, { filename: f });
['js/materias.js', ...fs.readdirSync(path.join(raiz, 'js/temas')).map(f => 'js/temas/' + f), 'js/temario.js', 'js/temario/titulos.js', ...['algebra', 'geometria', 'analisis1', 'analisis2', 'probabilidad', 'estadistica', 'sesiones-algebra', 'sesiones-geometria', 'sesiones-analisis', 'sesiones-probabilidad', 'sesiones-estadistica'].map(f => `js/temario/${f}.js`), 'js/calculo.js', 'js/examenes.js', ...fs.readdirSync(path.join(raiz, 'data/examenes')).map(f => 'data/examenes/' + f), 'data/modelos-madrid.js', 'data/fechas-pau.js', 'data/glosario.js', 'data/repertorio.js', 'data/palabras.js', 'data/arte.js', 'js/indice.js', 'js/casos.js', 'js/cuentas.js', 'js/cerebro.js'].forEach(run);
const P = w.CEREBRO.plano, T = { ...vm.runInContext('TEMAS', ctx) }; for (const t of Object.values(w.SESIONES)) { const m = w.TEMARIO.mat.blocks.some(b => b.groups.some(g => g.topics.includes(t.id))) ? 'mat' : 'cs'; (T[m] = T[m] || []).push(t); } // las sesiones de Matemáticas van aparte
let nn = 0, n = 0, tema = 0, ap = 0, sinCtx = [], no = [], fallos = [];
for (const m in T) for (const t of T[m]) for (const s of t.secciones) {
  if (!s.titulo || P(s.html).length < 26 || nn++ % PT[1] !== PT[0]) continue; n++;
  const q = `explícame ${P(s.titulo).toLowerCase()}`, r = w.CEREBRO.responde(q, { m, azar: () => 0 }), h = P(r.h || ''), u = (r.fuentes || [])[0]?.u || '';
  if (/no lo tengo/i.test(h) || !r.h) no.push(`${m}/${t.id}: ${q}`); if (u.endsWith(`/${m}/${t.id}`)) tema++; else fallos.push(`${m}/${t.id}: ${q} -> ${u}`);
  if (h.includes(P(s.html).slice(0, 25))) ap++; if (h.length < 160 && !/[?:]/.test(h) && t.tarjetas.some(c => P(c[1]).slice(0, 40) === h.slice(0, 40))) sinCtx.push(`${m}/${t.id}: ${q} -> ${h.slice(0, 90)}`);
}
console.log(JSON.stringify({ n, tema, ap, sinCtx, no, fallos })); process.exit(0);
