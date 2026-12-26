// Saca de js/temas/*.js el índice de lecciones (js/indice.js): sirve para pintar portadas y buscar sin cargar los 3 MB del temario, y para
// saber qué archivos de dibujos, mapas, fórmulas y gráficos usa cada lección y traer solo esos (N.cargar('lec:<materia>:<id>')).
// Uso: node herramientas/generar-indice.mjs   (después de tocar un id, título, bloque, idea o escena; pruebas/estructura.mjs avisa si está viejo)
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url'; import { escribe as glosas } from './glosa.mjs';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), lee = f => fs.readFileSync(path.join(raiz, f), 'utf8'), carpeta = d => fs.readdirSync(path.join(raiz, d)).map(f => `${d}/${f}`);
// Lo que lleva cualquier lección con dibujos, y lo que se trae solo si hace falta, en el orden en que tiene que cargarse
const BASE = ['js/iconos.js', 'data/climas.js', 'js/escenas.js', 'js/escenas-ciencias.js'];
const EXTRA = ['data/mapas.js', 'js/escenas-quimica.js', 'js/escenas-bio.js', 'js/escenas-geo.js', 'js/escenas-mundo.js', 'js/escenas-tecno.js', 'js/escenas-dibujo.js', 'js/escenas-mapas.js', 'js/escenas-geografia.js', 'js/escenas-lengua.js', 'js/escenas-figuras.js', 'js/escenas-filosofia.js', 'data/arte.js', 'js/escenas-arte.js', 'js/escenas-empresa.js', 'js/escenas-clasicas.js', 'js/escenas-idiomas.js', 'js/escenas-musica.js', 'js/escenas-taller.js', 'vendor/katex/katex.min.js', 'vendor/katex/contrib/auto-render.min.js', 'js/plot.js', 'js/widgets.js', 'js/linea.js', 'js/lab.js', 'js/lab-ciencias.js', 'js/lab-mas.js', 'js/lab-letras.js', 'js/lab-artes.js', 'js/lab-mates.js', 'js/escenas-mates.js'];
const SUELTO = { 'js/escenas-arte.js': ['data/arte.js'], 'vendor/katex/katex.min.js': ['vendor/katex/contrib/auto-render.min.js'], 'js/plot.js': ['js/widgets.js'], 'js/lab-ciencias.js': ['js/lab.js'], 'js/lab-mas.js': ['js/lab.js'], 'js/lab-letras.js': ['js/lab.js'], 'js/lab-artes.js': ['js/lab.js', 'js/escenas-musica.js'], 'js/lab-mates.js': ['js/lab.js'] };
// Los laboratorios: nombre → archivo, título y, cuando se sabe, la materia y la lección que lo llevan
const laboratorios = () => { const L = {}; for (const f of ['mates', 'ciencias', 'mas', 'letras', 'artes']) if (fs.existsSync(path.join(raiz, `js/lab-${f}.js`))) for (const m of lee(`js/lab-${f}.js`).matchAll(/^ {2}L\.(\w+) = el => (?:\{.*? )?\w+\(el, \{\s*t: '((?:[^'\\]|\\.)*)'/gm)) L[m[1]] = [f, m[2].replace(/\\'/g, "'")]; return L; };
const letra = i => i.toString(36);

function contexto() {
  const w = { console, setTimeout, addEventListener() { }, matchMedia: () => ({ matches: false, addEventListener() { } }) }; w.window = w; w.document = { addEventListener() { }, currentScript: null }; const ctx = vm.createContext(w);
  return { w, run: f => vm.runInContext(lee(f), ctx, { filename: f }) };
}
/* De qué archivo sale cada tipo de escena y qué otros necesita: los que definen las funciones de ESC que usa. */
function mapaEscenas() {
  const { w, run } = contexto(), tipo = {}, sale = {}, usa = {}; run('js/materias.js');
  for (const f of [...BASE, ...EXTRA].filter(f => /escenas/.test(f))) {
    const T0 = new Set(Object.keys((w.ESC || {}).T || {})), E0 = new Set(Object.keys(w.ESC || {})); run(f); const s = lee(f);
    for (const t of Object.keys(w.ESC.T)) if (!T0.has(t)) tipo[t] = f; for (const e of Object.keys(w.ESC)) if (!E0.has(e)) sale[e] = f;
    usa[f] = new Set([...(s.match(/const \{([^}]+)\} = ESC\b/) || ['', ''])[1].split(',').map(x => x.trim()), ...[...s.matchAll(/ESC\.(\w+)/g)].map(m => m[1])].filter(Boolean));
  }
  const nec = f => { const o = new Set(), va = g => { if (o.has(g)) return; o.add(g); (SUELTO[g] || []).forEach(va); (usa[g] || []).forEach(e => sale[e] && va(sale[e])); }; va(f); return o; };
  const calcula = new Set(Object.keys(w.ESC.T).filter(t => /\bM\.(compile|comb|Phi|invPhi)\b/.test(w.ESC.T[t]))); // las que piden cuentas a js/plot.js
  const escribe = new Set(Object.keys(w.ESC.T).filter(t => /\$(?!\{)[^$`'/|\n]{1,60}\$/.test(String(w.ESC.T[t]).replace(/\$\{[^{}]*\}/g, '#')))); // las que escriben fórmulas por su cuenta
  return { tipo, nec, calcula, escribe };
}
const textos = o => { const t = []; const va = x => { if (typeof x === 'string') t.push(x); else if (x && typeof x === 'object') Object.values(x).forEach(va); }; va(o); return t; };

export function indice() {
  const { w, run } = contexto(), E = mapaEscenas(), LABS = laboratorios(); run('js/materias.js'); for (const f of [...carpeta('js/temas'), ...carpeta('js/fondo'), 'js/ejercicios.js', ...carpeta('js/ejercicios')]) run(f); const ejer = (m, id) => { const d = (w.EJER.datos[m] || {})[id]; return [d, d && d.some(x => x.k === 'gen') ? '$' : '']; };
  run('js/temario.js'); const DE = {}; for (const f of carpeta('js/temario').filter(f => !/titulos/.test(f))) { const a = new Set([...Object.keys(w.TOPICS || {}).map(x => 'T' + x), ...Object.keys(w.SESIONES || {}).map(x => 'S' + x)]); run(f); for (const x of [...Object.keys(w.TOPICS || {}).map(x => 'T' + x), ...Object.keys(w.SESIONES || {}).map(x => 'S' + x)]) if (!a.has(x)) DE[x] = f; }
  const usa = (X, fondo) => {
    const S = new Set(), pon = f => E.nec(f).forEach(g => S.add(g)), ver = [...X.secciones.map(s => s.esc), ...[...X.guias, ...X.guias.flatMap(g => g.pasos), ...X.guiadas].map(q => q.ver && q.ver.e)].filter(Boolean), todo = textos([X, fondo]).join('\n');
    for (const e of ver) { const t = e.match(/^\w+/)[0]; if (!E.tipo[t]) throw new Error(`escena desconocida: ${e}`); pon(E.tipo[t]); if (E.calcula.has(t)) S.add('js/plot.js'); if (/\bfig\b|\bfigura\b/.test(e)) pon('js/escenas-figuras.js'); if (/^(mapa|atlas)\b/.test(e)) S.add('data/mapas.js'); }
    if (/\$/.test(todo) || ver.some(e => E.escribe.has(e.match(/^\w+/)[0]) || /^(formula|resuelve|cambia|grafica|graf)\b/.test(e))) pon('vendor/katex/katex.min.js'); for (const [, n] of todo.matchAll(/data-w="(\w+)"/g)) pon(LABS[n] ? `js/lab-${LABS[n][0]}.js` : n === 'linea' ? 'js/linea.js' : 'js/plot.js');
    return EXTRA.map((f, i) => S.has(f) ? letra(i) : '').join('');
  };
  const M = w.MATERIAS.filter(m => w.TEMAS[m.id]).map(m => `${m.id}: ${JSON.stringify(w.TEMAS[m.id].map(t => [t.id, t.titulo, t.bloque, usa(t, [(w.FONDOS[m.id] || {})[t.id], ejer(m.id, t.id)])]))}`).join(',\n');
  for (const m of w.MATERIAS) for (const t of w.TEMAS[m.id] || []) for (const [n] of t.widgets) if (LABS[n]) LABS[n].push(m.id, t.id);
  for (const m of ['mat', 'cs']) for (const id of w.TEMARIO[m].blocks.flatMap(b => b.groups.flatMap(g => g.topics))) for (const [, n] of ((w.TOPICS[id] || {}).html || '').matchAll(/data-w="(\w+)"/g)) if (LABS[n]) LABS[n].push(m, id);
  const V = { secciones: [], guias: [], guiadas: [] }, MT = {}; for (const id in w.TOPICS) MT[id] = [usa({ ...V, ...((w.SESIONES || {})[id] || {}), html: w.TOPICS[id].html }, (w.FONDOS.mates || {})[id]), ...[DE['T' + id], DE['S' + id]].filter(Boolean).map(f => f.replace(/^js\/temario\/|\.js$/g, ''))];
  return `/* Índice de lecciones: id, título, bloque y archivos de dibujos que usa. La frase que la resume está en js/ideas.js. Se genera con herramientas/generar-indice.mjs. */\nwindow.INDICE = {\n${M}\n};\nwindow.LEC_MATES = ${JSON.stringify(MT)};\nwindow.LEC_BASE = ${JSON.stringify(BASE)};\nwindow.LEC_EXTRA = ${JSON.stringify(EXTRA)};\n// materias con ejercicios al final de cada lección; 1 si además los hay con números nuevos cada vez\nwindow.CON_EJER = ${JSON.stringify(Object.fromEntries(carpeta('js/ejercicios').filter(f => !/^gen/.test(f)).map(f => [path.basename(f, '.js'), +/^gen: /m.test(lee(f))])))};\n// laboratorio: archivo, título y las lecciones que lo llevan (materia, lección, …)\nwindow.LABS = {\n${Object.entries(LABS).map(([n, x]) => `${n}: ${JSON.stringify(x)}`).join(',\n')}\n};\n`;
}
/* La frase que resume cada lección: solo hace falta en la portada de cada materia y en el buscador, y así la página de entrada pesa la mitad. */
export function ideas() {
  const { w, run } = contexto(); run('js/materias.js'); for (const f of carpeta('js/temas')) run(f);
  return `/* La frase que resume cada lección. Se genera con herramientas/generar-indice.mjs. */\nwindow.IDEAS = {\n${w.MATERIAS.filter(m => w.TEMAS[m.id]).map(m => `${m.id}: ${JSON.stringify(Object.fromEntries(w.TEMAS[m.id].map(t => [t.id, t.idea])))}`).join(',\n')}\n};\n`;
}
/* Para buscar: los apartados de cada lección y las palabras que lleva en negrita. Se carga al abrir el buscador (js/buscar.js). */
export function buscable() {
  const { w, run } = contexto(); run('js/materias.js'); for (const f of carpeta('js/temas')) run(f); run('js/temario.js'); for (const f of carpeta('js/temario')) run(f);
  const pl = s => String(s).replace(/<[^>]+>/g, '').replace(/\*+/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const de = L => Object.fromEntries(L.map(t => [t.id, t.secciones.filter(s => s.titulo).map(s => [pl(s.titulo), [...new Set([...s.html.matchAll(/<(b|strong)>([\s\S]*?)<\/\1>/g)].map(m => pl(m[2])).filter(x => x.length > 2 && x.length < 40 && !/[$\\]/.test(x)))].join('|')])]));
  const o = {}; for (const m of w.MATERIAS) if (w.TEMAS[m.id]) o[m.id] = de(w.TEMAS[m.id]);
  for (const m of ['mat', 'cs']) o[m] = de(w.TEMARIO[m].blocks.flatMap(b => b.groups.flatMap(g => g.topics)).filter(id => (w.SESIONES || {})[id]).map(id => ({ ...w.SESIONES[id], id })));
  // las fórmulas y las tablas de gramática del formulario: id, nombre, cómo más se pide y su lección
  const FM = {}; w.FORMULAS = (m, txt) => { FM[m] = txt.split('\n').filter(l => /^\s*# /.test(l)).map(l => { const [id, n, t] = l.trim().slice(2).split(' | '), [a, ...b] = n.split(';').map(x => x.trim()); return [id.trim(), pl(a), b.join('|'), (t || '').trim()]; }); }; for (const f of carpeta('data/formulas').filter(f => f.endsWith('.js'))) run(f);
  // las preguntas de examen resueltas aquí, menos las de Matemáticas, que son 1.748 y se buscan por su lección: id, título, bloque y examen
  const EX = {}; for (const f of carpeta('data/pau')) { const t = lee(f), m = (t.match(/PAU\.examen\('(\w+)'/) || [])[1]; if (!m) continue; let q = null; EX[m] = [];
    for (const l of t.split('\n')) { const a = l.match(/^PAU\.examen\('\w+', '(\w+)', (\d+), '([^']+)'/), b = l.match(/^# ([\w.]+) \| [\d,.]+ \| ([^|]+) \| ([^|]+)/), c = l.match(/^~ ([^|]+)(?:\| (.*))?/);
      if (a) q = a; else if (b && q) EX[m].push([`${q[1]}.${b[1]}`, pl(b[3]), pl(b[2]), `${q[3]} ${q[2]}`]); // las lecciones donde se estudia también sirven para encontrarla
      else if (c && EX[m].length) { const u = EX[m].at(-1), de = w.TEMAS[m] || []; u[2] = [u[2], pl(c[1]), ...(c[2] || '').trim().split(/\s+/).map(i => (de.find(t => t.id === i) || {}).titulo).filter(Boolean).map(pl)].join('|'); } } }
  // los nombres que se buscan y no están en negrita: los términos del glosario y las obras del repertorio, que ya dicen cuál es su lección
  const NM = {}, pon = (m, id, l) => { if (!w.TEMAS[m] || !w.TEMAS[m].some(t => t.id === id)) return; const s = (NM[m] = NM[m] || {})[id] = NM[m][id] || new Set(); l.map(pl).filter(x => x.length > 2 && x.length < 60 && !/[$\\]/.test(x)).forEach(x => s.add(x)); };
  let gm = ''; for (const l of lee('data/glosario.js').split('\n')) { const a = l.match(/^@ (\w+)/), b = l.match(/^([^|@]+) \| ([\w-]+) \| /); if (a) gm = a[1]; else if (b && gm) pon(gm, b[2], b[1].split(';').map(x => x.trim())); }
  for (const l of lee('data/repertorio.js').split('@@ obras').at(-1).split('\n')) { const c = l.split(' | '), d = (c[4] || '').trim().split('/'); if (c.length > 4 && d[1]) pon(d[0], d[1].split(/\s/)[0], [...c[0].split(';').map(x => x.trim()), c[1].trim()]); }
  const NB = Object.fromEntries(Object.entries(NM).map(([m, x]) => [m, Object.fromEntries(Object.entries(x).map(([id, s]) => [id, [...s].join('|')]))]));
  return `/* Apartados, palabras clave y fórmulas de cada lección, para el buscador. Se genera con herramientas/generar-indice.mjs. */\nwindow.BUSCAR = ${JSON.stringify(o)};\nwindow.BUSCAR_FORM = ${JSON.stringify(FM)};\nwindow.BUSCAR_EX = ${JSON.stringify(EX)};\n// términos y obras de cada lección, que no salen en negrita\nwindow.BUSCAR_NOM = ${JSON.stringify(NB)};\n`;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) { fs.writeFileSync(path.join(raiz, 'js/indice.js'), indice()); fs.writeFileSync(path.join(raiz, 'js/ideas.js'), ideas()); fs.writeFileSync(path.join(raiz, 'data/buscar.js'), buscable()); const g = glosas(); console.log(`js/indice.js, js/ideas.js, data/buscar.js y las palabras de ${g.length} materias al día`); }
