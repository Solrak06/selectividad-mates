// node pruebas/estructura.mjs [-v]   Cada tema trae lo que necesita su sesión (idea, apartados, preguntas, juegos, tarjetas, errores, examen), nada está roto y todas las fórmulas se pintan
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), w = { console }; w.window = w; w.self = w; const ctx = vm.createContext(w), run = f => vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctx, { filename: f });
const hay = f => fs.readFileSync(path.join(raiz, 'index.html'), 'utf8').includes(f), T = fs.readdirSync(path.join(raiz, 'js/temas')).map(f => 'js/temas/' + f);
['js/materias.js', ...T, 'js/temario.js', 'js/temario/titulos.js', ...['algebra', 'geometria', 'analisis1', 'analisis2', 'probabilidad', 'estadistica', 'sesiones'].map(f => `js/temario/${f}.js`), 'vendor/katex/katex.min.js'].forEach(run);
const V = process.argv.includes('-v'), mal = [], F = { temas: 0, preguntas: 0, juegos: 0, guias: 0, tarjetas: 0, formulas: 0 }, no = (k, x) => mal.push(`${k}: ${x}`);
T.filter(f => !hay(f)).forEach(f => no(f, 'no está en index.html'));
const desescapa = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
function mira(k, t, sesion) {
  F.temas++; const Q = [...t.guiadas, ...t.guias.flatMap(g => g.pasos)]; F.preguntas += Q.length; F.juegos += t.juegos.length; F.guias += t.guias.length; F.tarjetas += t.tarjetas.length;
  if (!t.idea) no(k, 'sin idea'); if (!t.secciones.length) no(k, 'sin apartados'); if (!Q.length) no(k, 'sin preguntas'); if (!t.errores.length) no(k, 'sin errores típicos'); if (!t.examen.length) no(k, 'sin «cómo cae»'); if (!sesion && t.tarjetas.length < 2) no(k, 'menos de dos tarjetas');
  Q.forEach(q => { if (q.o.length < 2 || q.o.some(o => !o.t)) no(k, `pregunta sin opciones: ${q.q}`); if (q.o.slice(1).some(o => !o.f)) no(k, `opción sin explicar: ${q.q}`); if (new Set(q.o.map(o => o.t)).size < q.o.length) no(k, `opciones repetidas: ${q.q}`); });
  t.guias.forEach(g => { if (!g.pasos.length || !g.fin) no(k, `guía a medias: ${g.e}`); });
  t.juegos.forEach(j => { const l = j.items || j.pares || j.grupos; if (!l || l.length < 2 || (j.items && j.items.length < 3) || (j.pares && j.pares.some(p => p.length !== 2 || !p[1])) || (j.grupos && j.grupos.some(g => !g.n || !g.l.length || !g.l[0]))) no(k, `juego roto: ${j.n}`); if (j.pares && new Set(j.pares.map(p => p[1])).size < j.pares.length) no(k, `parejas con la misma respuesta: ${j.n}`); });
  [t.idea, ...t.secciones.flatMap(s => [s.titulo, desescapa(s.html.replace(/<[^>]+>/g, ' '))]), ...t.errores, ...t.examen, ...t.tarjetas.flat(), ...Q.flatMap(q => [q.q, ...q.o.flatMap(o => [o.t, o.f])]), ...t.guias.flatMap(g => [g.e, g.fin]), ...t.juegos.flatMap(j => [j.n, ...(j.items || []), ...(j.pares || []).flat(), ...(j.grupos || []).flatMap(g => [g.n, ...g.l])])].forEach(s => {
    s = String(s || ''); if ((s.match(/\$/g) || []).length % 2) no(k, `falta un $: ${s.slice(0, 60)}`); if (s.includes('**') && (s.match(/\*\*/g).length % 2)) no(k, `negrita sin cerrar: ${s.slice(0, 60)}`);
    for (const m of s.matchAll(/\$\$?([^$]+)\$\$?/g)) { F.formulas++; try { w.katex.renderToString(m[1], { throwOnError: true, strict: false }); } catch (e) { no(k, `fórmula: ${m[1].slice(0, 60)}`); } }
  });
}
for (const { id } of w.MATERIAS) { if (id === 'mat' || id === 'cs') continue; const L = w.TEMAS[id] || []; if (L.length < 3) no(id, `solo ${L.length} temas`); if (new Set(L.map(t => t.id)).size < L.length) no(id, 'temas repetidos'); L.forEach(t => mira(`${id}/${t.id}`, t)); if (V) console.log(id.padEnd(16), L.length); }
const TO = vm.runInContext('TOPICS', ctx); for (const id in TO) w.SESIONES[id] ? mira(`mates/${id}`, w.SESIONES[id], true) : no(`mates/${id}`, 'sin sesión');
console.log(Object.entries(F).map(([k, v]) => `${v} ${k}`).join(', ')); mal.slice(0, 40).forEach(x => console.log('✗', x)); console.log(mal.length ? `${mal.length} fallos` : 'BIEN'); process.exit(mal.length ? 1 : 0);
