// node pruebas/temario.mjs [-v]   Pregunta al asistente por cada apartado del temario y mira si contesta con ese tema y con contexto
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), w = { console }; w.window = w; const ctx = vm.createContext(w), run = f => vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctx, { filename: f });
['js/materias.js', ...fs.readdirSync(path.join(raiz, 'js/temas')).map(f => 'js/temas/' + f), 'js/temario.js', 'js/temario/titulos.js', ...['algebra', 'geometria', 'analisis1', 'analisis2', 'probabilidad', 'estadistica'].map(f => `js/temario/${f}.js`), 'js/calculo.js', 'js/examenes.js', 'data/examenes.js', 'js/cerebro.js'].forEach(run);
const V = process.argv.includes('-v'), P = w.CEREBRO.plano, T = vm.runInContext('TEMAS', ctx); let n = 0, tema = 0, ap = 0, sinCtx = [], no = [], fallos = [];
for (const m in T) for (const t of T[m]) for (const s of t.secciones) {
  if (!s.titulo || P(s.html).length < 26) continue; n++;
  const q = `explícame ${P(s.titulo).toLowerCase()}`, r = w.CEREBRO.responde(q, { m, azar: () => 0 }), h = P(r.h || ''), u = (r.fuentes || [])[0]?.u || '';
  if (/no lo tengo/i.test(h) || !r.h) no.push(`${m}/${t.id}: ${q}`); if (u.endsWith(`/${m}/${t.id}`)) tema++; else fallos.push(`${m}/${t.id}: ${q} -> ${u}`);
  if (h.includes(P(s.html).slice(0, 25))) ap++; if (h.length < 160 && !/[?:]/.test(h) && t.tarjetas.some(c => P(c[1]).slice(0, 40) === h.slice(0, 40))) sinCtx.push(`${m}/${t.id}: ${q} -> ${h.slice(0, 90)}`);
}
console.log(`${n} apartados: tema correcto ${tema}, el propio apartado ${ap}, respuestas sueltas ${sinCtx.length}, sin respuesta ${no.length}`); if (V) console.log([...sinCtx.slice(0, 12), ...no.slice(0, 8), ...fallos.slice(0, 12)].join('\n'));
process.exit(ap < n * .85 || sinCtx.length ? 1 : 0);
