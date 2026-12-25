// node pruebas/pau.mjs   Los exámenes de Matemáticas en texto (js/pau.js y data/pau/): que se lean, que todas sus fórmulas se pinten y que cada solución esté entera.
// Las cuentas se comprueban aparte, con python -I pruebas/pau.py
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), w = { console }; w.window = w; w.self = w; const ctx = vm.createContext(w), run = f => vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctx, { filename: f });
['vendor/katex/katex.min.js', 'data/mat.js', 'data/cs.js', 'data/explicaciones.js', 'js/temario.js', 'js/pau.js'].forEach(run); const viejas = Object.keys(w.EXPL).length; const mal = []; let nf = 0;
for (const f of fs.readdirSync(path.join(raiz, 'data/pau')).sort()) try { run('data/pau/' + f); } catch (e) { mal.push(`${f}: ${e.message}`); }
const P = new Map(['mat', 'cs'].flatMap(m => w.DATA[m].map(p => [`${m}:${p.id}`, p]))), html = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const pinta = (k, s) => { const t = String(s || ''); if ((t.match(/\$/g) || []).length % 2) mal.push(`${k}: $ sin pareja en «${t.slice(0, 60)}»`); for (const x of t.matchAll(/\$\$([^$]+)\$\$|\$([^$]+)\$/g)) { nf++; try { w.katex.renderToString(html(x[1] || x[2]), { throwOnError: true, strict: false }); } catch (e) { mal.push(`${k}: ${e.message.slice(0, 120)}`); } } };
const temas = m => new Set(w.TEMARIO[m].blocks.flatMap(b => b.groups.flatMap(g => g.topics)));
for (const k in w.ENUN) {
  if (!P.has(k)) mal.push(`${k}: no está en data/`); pinta(k, w.ENUN[k]); const e = w.EXPL[k]; if (!e) { mal.push(`${k}: enunciado sin solución`); continue; } const T = temas(k.split(':')[0]);
  if (e.propia) { if (!e.idea) mal.push(`${k}: sin idea`); if (!e.apartados.length) mal.push(`${k}: sin pasos`); if (!e.errores.length) mal.push(`${k}: sin errores frecuentes`); e.apartados.forEach(a => { if (!a.pasos.length || !a.resultado) mal.push(`${k}: apartado ${a.label} sin pasos o sin resultado`); }); e.teoria.forEach(t => { if (!T.has(t)) mal.push(`${k}: tema que no existe, ${t}`); }); }
  [e.idea, ...e.errores, ...e.apartados.flatMap(a => [a.label, a.resultado, ...a.pasos])].forEach(s => pinta(k, s));
}
for (const k in w.EXPL) if (/musat/i.test(JSON.stringify(w.EXPL[k]))) mal.push(`${k}: cita una resolución ajena`);
const n = Object.keys(w.ENUN).length; mal.slice(0, 60).forEach(x => console.log('MAL', x)); console.log(`${n} de ${P.size} problemas con enunciado y solución propios, ${nf} fórmulas (${viejas} explicaciones de antes)`); console.log(mal.length ? `${mal.length} fallos` : 'BIEN'); process.exit(mal.length ? 1 : 0);
