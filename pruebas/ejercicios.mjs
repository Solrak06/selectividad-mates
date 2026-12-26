// node pruebas/ejercicios.mjs [materia]   Los ejercicios del final de cada lección: que estén, que se entiendan, que se puedan resolver y que sus fórmulas se pinten.
// Los problemas con números nuevos se hacen 200 veces cada uno.
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), lee = f => fs.readFileSync(path.join(raiz, f), 'utf8'), w = { console }; w.window = w; w.self = w; const ctx = vm.createContext(w), run = f => vm.runInContext(lee(f), ctx, { filename: f });
const solo = process.argv[2], mal = [], no = (k, x) => mal.push(`${k}: ${x}`), F = { lecciones: 0, casos: 0, cazas: 0, vf: 0, gen: 0, formulas: 0 };
['js/materias.js', 'vendor/katex/katex.min.js', 'js/ejercicios.js', 'js/ejercicios/gen.js', 'js/ejercicios/gen-mates.js', 'js/temario.js', 'js/temario/titulos.js'].forEach(run);
const M = fs.readdirSync(path.join(raiz, 'js/ejercicios')).filter(f => !/^gen(-mates)?\.js$/.test(f)).map(f => f.slice(0, -3)).filter(m => !solo || m === solo); M.forEach(m => { if (m !== 'mates') run(`js/temas/${m}.js`); run(`js/ejercicios/${m}.js`); });
const plano = s => String(s).replace(/\$[^$]+\$/g, m => 'x'.repeat(Math.min(14, Math.round(m.length / 2)))).replace(/\*/g, '');
const pinta = (k, s) => { for (const m of String(s).matchAll(/\$\$?([^$]+)\$\$?/g)) { F.formulas++; try { w.katex.renderToString(m[1], { throwOnError: true, strict: false }); } catch (e) { no(k, `fórmula que no se pinta: ${m[1].slice(0, 70)}`); } } if ((String(s).match(/\$/g) || []).length % 2) no(k, `un $ sin cerrar: ${String(s).slice(0, 70)}`); if (/NaN|undefined|Infinity/.test(s)) no(k, `cuenta rota: ${String(s).slice(0, 80)}`); if (/[¡!](?!\w*\()/.test(plano(s).replace(/«[^»]*»|¡Ay, Carmela!/g, '')) && !/\d!/.test(s)) no(k, `exclamación: ${plano(s).slice(0, 60)}`); };
function caso(k, E) {
  if (!E.P) return no(k, 'caso sin pregunta'); [E.e, E.P.q, ...E.s, E.clave].forEach(s => pinta(k, s)); if (E.s.length < 2) no(k, `solución de un solo paso: ${plano(E.e).slice(0, 50)}`); if (!E.clave) no(k, `sin la idea que queda: ${plano(E.e).slice(0, 50)}`);
  if (!E.P.o) { if (E.P.h ? !E.P.h[0] : !isFinite(E.P.n)) no(k, `respuesta rota: ${plano(E.P.q).slice(0, 50)}`); return; }
  E.P.o.forEach(o => { pinta(k, o.t); pinta(k, o.f); }); if (E.P.o.length < 2) no(k, 'pregunta sin opciones'); if (E.P.o.slice(1).some(o => !o.f)) no(k, `opción sin explicar: ${plano(E.P.q).slice(0, 50)}`); const l = E.P.o.map(o => plano(o.t).length), mx = Math.max(...l.slice(1)); if (l[0] > mx * 1.4 && l[0] - mx > 9) no(k, `la correcta se delata por larga: ${plano(E.P.q).slice(0, 50)}`);
}
for (const m of M) {
  const D = w.EJER.datos[m], ids = m === 'mates' ? Object.keys(w.TOPICS || {}).length ? Object.keys(w.TOPICS) : Object.keys(D) : w.TEMAS[m].map(t => t.id);
  Object.keys(D).forEach(id => { if (!ids.includes(id)) no(m, `lección que no existe: ${id}`); });
  for (const id of ids) {
    const k = `${m}/${id}`, L = D[id] || []; F.lecciones++; if (L.length < 2) no(k, `solo ${L.length} ejercicios`);
    for (const E of L) {
      if (E.k === 'caso') { F.casos++; caso(k, E); }
      if (E.k === 'caza') { F.cazas++; const x = E.t.filter(t => t.m), ok = E.t.filter(t => t.ok); if (x.length < 2 || x.length > 5) no(k, `caza con ${x.length} errores`); if (ok.length < 2) no(k, 'caza con menos de dos trozos buenos'); x.forEach(t => { if (!t.b || !t.p) no(k, `error sin corrección o sin porqué: ${t.m}`); [t.m, t.b, t.p].forEach(s => pinta(k, s)); }); E.t.filter(t => typeof t === 'string').forEach(s => { pinta(k, s); if (/\[\[|\]\]|\(\(|\)\)/.test(s)) no(k, `trozo mal cerrado: ${s.slice(0, 60)}`); }); }
      if (E.k === 'vf') { F.vf++; if (E.f.length < 3) no(k, 'verdadero o falso con menos de tres frases'); if (new Set(E.f.map(f => f.v)).size < 2) no(k, 'todas las frases dicen lo mismo'); E.f.forEach(f => { pinta(k, f.t); pinta(k, f.p); }); }
      if (E.k === 'gen') { F.gen++; if (!w.GEN[E.g]) { no(k, `no existe el problema ${E.g}`); continue; } const V = new Set(); for (let i = 0; i < 200; i++) { let o; try { o = w.EJER.genera(E.g, i * 7919 + 13); } catch (e) { no(k, `${E.g}: ${e.message}`); break; } const antes = mal.length; V.add(o.e + o.P.q); if (i < 12) caso(k, o); else { [o.e, ...o.s].forEach(s => { if (/NaN|undefined|Infinity/.test(s)) no(k, `${E.g}: cuenta rota`); }); if (!o.P.o && !isFinite(o.P.n)) no(k, `${E.g}: resultado roto`); } if (!o.P.o) { const fin = o.s.join(' ').replace(/\{,\}/g, ',').replace(/\\,/g, ''); if (!fin.includes(o.P.nt.replace(/^-/, ''))) no(k, `${E.g}: el resultado ${o.P.nt} no sale en la solución`); } if (mal.length > antes + 3) break; } if (V.size < 8) no(k, `${E.g}: solo da ${V.size} enunciados distintos`); }
    }
  }
}
const u = [...new Set(mal)]; u.slice(0, 60).forEach(x => console.log('MAL', x)); console.log(Object.entries(F).map(([a, b]) => `${a} ${b}`).join(', ')); console.log(u.length ? `${u.length} fallos` : 'BIEN'); process.exit(u.length ? 1 : 0);
