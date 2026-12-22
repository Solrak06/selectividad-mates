// node pruebas/estructura.mjs [-v] [materia]   Cada tema trae lo que necesita su sesión (idea, apartados, escenas, preguntas, juegos, tarjetas, errores, examen), nada está roto y todas las fórmulas se pintan.
// En las materias de PULIDAS, además: una escena por apartado, preguntas de una sola cosa con opciones del mismo tipo y tarjetas que se entienden solas.
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), lee = f => fs.readFileSync(path.join(raiz, f), 'utf8'), w = { console }; w.window = w; w.self = w; const ctx = vm.createContext(w), run = f => vm.runInContext(lee(f), ctx, { filename: f });
const PULIDAS = ['mates', 'fisica', 'quimica', 'biologia', 'geologia', 'generales', 'tecnologia'];
const hay = f => lee('index.html').includes(f), T = fs.readdirSync(path.join(raiz, 'js/temas')).map(f => 'js/temas/' + f), S = fs.readdirSync(path.join(raiz, 'js/temario')).filter(f => /^sesiones-/.test(f)).map(f => 'js/temario/' + f);
['js/materias.js', ...T, 'js/temario.js', 'js/temario/titulos.js', ...['algebra', 'geometria', 'analisis1', 'analisis2', 'probabilidad', 'estadistica'].map(f => `js/temario/${f}.js`), ...S, 'vendor/katex/katex.min.js'].forEach(run);
const V = process.argv.includes('-v'), solo = process.argv.slice(2).find(a => a[0] !== '-'), mal = [], F = { temas: 0, apartados: 0, escenas: 0, preguntas: 0, juegos: 0, guias: 0, tarjetas: 0, formulas: 0 }, no = (k, x) => mal.push(`${k}: ${x}`);
T.filter(f => !hay(f)).forEach(f => no(f, 'no está en index.html')); S.filter(f => !lee('js/nucleo.js').includes(path.basename(f, '.js'))).forEach(f => no(f, 'no se carga en js/nucleo.js'));
const TIPOS = new Set(['js/escenas.js', 'js/escenas-mates.js', 'js/escenas-ciencias.js', 'js/escenas-quimica.js', 'js/escenas-bio.js', 'js/escenas-geo.js', 'js/escenas-mundo.js', 'js/escenas-tecno.js'].flatMap(f => [...lee(f).matchAll(/\bT\.(\w+) = /g)].map(m => m[1]))), ICONOS = lee('js/iconos.js');
const desescapa = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'), plano = s => s.replace(/\$[^$]+\$/g, m => 'x'.repeat(Math.min(12, Math.round(m.length / 2)))).replace(/\*/g, '');
const SUELTA = /anterior|el ejemplo|del ejemplo|de arriba|apartado a|este caso|\besa |\bese |\besta (matriz|función|recta|tabla)|estos datos/i;
function pregunta(k, q, pul) {
  const id = plano(q.q).slice(0, 70); if (pul && (q.q.match(/¿/g) || []).length > 1) no(k, `dos preguntas en una: ${id}`);
  if (!q.o) { if (q.h ? q.h.length < 2 : !isFinite(q.n)) no(k, `respuesta rota: ${id}`); if (!q.f) no(k, `respuesta sin explicar: ${id}`); return; }
  if (q.o.length < 2 || q.o.some(o => !o.t)) no(k, `pregunta sin opciones: ${id}`); if (q.o.slice(1).some(o => !o.f)) no(k, `opción sin explicar: ${id}`); if (new Set(q.o.map(o => o.t)).size < q.o.length) no(k, `opciones repetidas: ${id}`);
  if (!pul) return; const l = q.o.map(o => plano(o.t).length), mx = Math.max(...l.slice(1)); if (l[0] > mx * 1.35 && l[0] - mx > 9) no(k, `la correcta se delata por larga: ${id}`);
  const sn = q.o.map(o => /^(sí|no|siempre|nunca)\b/i.test(o.t)); if (sn.some(Boolean) && !sn.every(Boolean)) no(k, `opciones de distinto tipo: ${id}`);
}
{ const V = new Map(); for (const f of ['js/escenas.js', 'js/escenas-mates.js', 'js/escenas-ciencias.js', 'js/escenas-quimica.js', 'js/escenas-bio.js', 'js/escenas-geo.js', 'js/escenas-mundo.js', 'js/escenas-tecno.js']) for (const m of lee(f).matchAll(/\bT\.(\w+) = /g)) { if (V.has(m[1])) no(f, `escena repetida: ${m[1]} ya está en ${V.get(m[1])}`); else V.set(m[1], f); } }
function escena(k, e) { F.escenas++; const t = e.trim().split(/\s/)[0]; if (!TIPOS.has(t)) no(k, `escena que no existe: ${t}`); for (const m of e.matchAll(/\[([a-z][a-z0-9-]+)\]/g)) if (!ICONOS.includes(`"${m[1]}"`) && !ICONOS.includes(`'${m[1]}'`) && !new RegExp(`[{,\\s]${m[1]}:`).test(ICONOS)) no(k, `icono sin generar: ${m[1]}`); }
function mira(k, t, mates) {
  const pul = PULIDAS.includes(k.split('/')[0]), pre = t.secciones.flatMap(s => s.pre || []), Q = [...t.guiadas, ...t.guias.flatMap(g => g.pasos), ...pre]; F.temas++; F.apartados += t.secciones.length; F.preguntas += Q.length; F.juegos += t.juegos.length; F.guias += t.guias.length; F.tarjetas += t.tarjetas.length;
  if (!t.idea) no(k, 'sin idea'); if (!t.secciones.length) no(k, 'sin apartados'); if (!Q.length) no(k, 'sin preguntas'); if (!t.errores.length) no(k, 'sin errores típicos'); if (!t.examen.length) no(k, 'sin «cómo cae»'); if (t.tarjetas.length < (pul ? 3 : 2)) no(k, 'pocas tarjetas');
  Q.forEach(q => pregunta(k, q, pul)); [...t.secciones.map(s => s.esc), ...t.guias.map(g => g.ver && g.ver.e), ...Q.map(q => q.ver && q.ver.e)].filter(Boolean).forEach(e => escena(k, e));
  if (pul) { t.secciones.forEach(s => { if (!s.esc) no(k, `apartado sin escena: ${s.titulo}`); }); if (t.guiadas.length < 3) no(k, 'pocas preguntas sueltas'); t.tarjetas.forEach(([p]) => { if (SUELTA.test(p)) no(k, `tarjeta que depende de otra cosa: ${p.slice(0, 70)}`); }); }
  t.guias.forEach(g => { if (!g.pasos.length || !g.fin) no(k, `guía a medias: ${g.e}`); });
  t.juegos.forEach(j => { const l = j.items || j.pares || j.grupos; if (!l || l.length < 2 || (j.items && j.items.length < 3) || (j.pares && j.pares.some(p => p.length !== 2 || !p[1])) || (j.grupos && j.grupos.some(g => !g.n || !g.l.length || !g.l[0]))) no(k, `juego roto: ${j.n}`); if (j.pares && new Set(j.pares.map(p => p[1])).size < j.pares.length) no(k, `parejas con la misma respuesta: ${j.n}`); });
  [t.idea, ...t.secciones.flatMap(s => [s.titulo, desescapa(s.html.replace(/<[^>]+>/g, ' '))]), ...t.errores, ...t.examen, ...t.tarjetas.flat(), ...Q.flatMap(q => [q.q, q.f, ...(q.o || []).flatMap(o => [o.t, o.f])]), ...t.guias.flatMap(g => [g.e, g.fin]), ...t.juegos.flatMap(j => [j.n, ...(j.items || []), ...(j.pares || []).flat(), ...(j.grupos || []).flatMap(g => [g.n, ...g.l])])].forEach(s => {
    s = String(s || ''); if ((s.match(/\$/g) || []).length % 2) no(k, `falta un $: ${s.slice(0, 60)}`); if (s.includes('**') && (s.match(/\*\*/g).length % 2)) no(k, `negrita sin cerrar: ${s.slice(0, 60)}`);
    for (const m of s.matchAll(/\$\$?([^$]+)\$\$?/g)) { F.formulas++; try { w.katex.renderToString(m[1], { throwOnError: true, strict: false }); } catch (e) { no(k, `fórmula: ${m[1].slice(0, 60)}`); } }
  });
}
for (const { id } of w.MATERIAS) { if (id === 'mat' || id === 'cs' || (solo && solo !== id)) continue; const L = w.TEMAS[id] || []; if (L.length < 3) no(id, `solo ${L.length} temas`); if (new Set(L.map(t => t.id)).size < L.length) no(id, 'temas repetidos'); L.forEach(t => mira(`${id}/${t.id}`, t)); if (V) console.log(id.padEnd(16), L.length); }
const TO = vm.runInContext('TOPICS', ctx); if (!solo || solo === 'mates') for (const id in TO) w.SESIONES[id] ? mira(`mates/${id}`, w.SESIONES[id], true) : no(`mates/${id}`, 'sin sesión');
console.log(Object.entries(F).map(([k, v]) => `${v} ${k}`).join(', ')); mal.slice(0, 40).forEach(x => console.log('✗', x)); console.log(mal.length ? `${mal.length} fallos` : 'BIEN'); process.exit(mal.length ? 1 : 0);
