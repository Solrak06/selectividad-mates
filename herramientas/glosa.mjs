// Qué palabras del glosario (data/glosario.js) salen en cada lección y en cada examen resuelto, para poder tocarlas y ver qué significan (js/glosa.js).
// Lo llama generar-indice.mjs, que escribe data/glosa/<materia>.js. Con «node herramientas/glosa.mjs lengua» enseña lo que encuentra, con la frase donde está, para revisarlo.
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), lee = f => fs.readFileSync(path.join(raiz, f), 'utf8'), carpeta = d => fs.readdirSync(path.join(raiz, d)).filter(f => f.endsWith('.js')).map(f => `${d}/${f}`);
// palabras que en esa materia casi siempre salen con otro sentido, o que nadie necesita que le expliquen
const FUERA = { lengua: ['tema', 'editorial', 'El camino', 'novela', 'verbo'], fisica: ['cuanto', 'sonido'], historia: ['Cuba', 'juntas'], geografia: ['tiempo', 'ciudad'], empresa: ['precio', 'oferta'], biologia: ['agua'], geologia: ['playa', 'roca sedimentaria'], filosofia: ['costumbre', 'hábito'], arte: ['columna'],
  mates: ['máximo', 'mínimo', 'recorrido', 'base', 'porcentaje'], musica: ['concierto', 'ritmo'], movimientos: ['cita', 'museo', 'galería'], escenicas: ['gesto'], fundamentos: ['tono'], diseno: ['cuerpo', 'diseño'], dibujoaplicado: ['corte'], dramatica: ['paso'], generales: ['masa', 'base', 'trabajo', 'peso'], tecnologia: ['resistencia'] };
const TOPE = 8; // si una palabra sale en más lecciones que estas, a esa altura ya se sabe
const LET = 'a-zA-ZáéíóúüñçàèìòùâêîôûäëïöÁÉÍÓÚÑ', NEXO = /^(de|del|la|el|los|las|y|en|a|por|al)$/;
const plural = w => /[aeiouáéó]$/.test(w) ? w + 's?' : /z$/.test(w) ? w.slice(0, -1) + '(?:z|ces)' : /[íú]$/.test(w) ? w + '(?:e?s)?' : /ón$/.test(w) ? w.slice(0, -2) + '(?:ón|ones)' : /[lrndj]$/.test(w) ? w + '(?:es)?' : w;
function busca(t) { const nombre = /^[A-ZÁÉÍÓÚÑ]/.test(t), r = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').split(' ').map(w => nombre || NEXO.test(w) ? w : plural(w)).join(' '); return new RegExp(`(?<![${LET}\\d\\-])(?:${r})(?![${LET}\\d\\-])`, nombre ? 'g' : 'gi'); }

// Una entrada del glosario explica a veces varias cosas («dórico; jónico; corintio»). La ficha se titula con la palabra tocada y lleva las frases que hablan de ella;
// si la definición no la nombra ni se parece a la palabra que la encabeza, no se marca.
const raices = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[\s-]+/).filter(x => x.length > 3).map(x => x.slice(0, 5));
function ficha(e, n) {
  const c = raices(e.n[0]), a = raices(n); if (n === e.n[0] || a.length && a.every(x => c.includes(x)) || c.length && c.every(x => a.includes(x))) return [e.n[0], e.d]; if (!a.length) return null;
  const F = e.d.split(/(?<=[.;])\s+(?=[A-ZÁÉÍÓÚÑ«*¿$]|(?:en|el|la|los|las|un) )/).filter(f => { const r = raices(f.replace(/[*«».,;:()]/g, ' ')); return a.every(x => r.includes(x)); }); if (!F.length) return null; let d = F.join(' ').replace(/;$/, '.'); const y = d.match(/^\*{0,2}([^*:]{3,40})\*{0,2}: (?=\S.{24})/); if (y && raices(y[1]).join() === a.join()) d = d.slice(y[0].length); // «Linterna: la torrecilla…» ya lleva su título encima
  return [n, d.replace(/[*$]/g, '').length < 45 && e.d.length < 300 ? e.d : d[0].toUpperCase() + d.slice(1)];
}

export function glosas() {
  const w = { console, setTimeout, addEventListener() { }, matchMedia: () => ({ matches: false, addEventListener() { } }) }; w.window = w; w.document = { addEventListener() { }, currentScript: null }; const ctx = vm.createContext(w), run = f => vm.runInContext(lee(f), ctx, { filename: f });
  run('js/materias.js'); [...carpeta('js/temas'), 'js/temario.js', ...carpeta('js/temario'), ...carpeta('js/fondo'), 'data/glosario.js'].forEach(run);
  const G = {}; let m = ''; for (const l of w.GLOSARIO.split('\n')) { if (l[0] === '@') { m = l.slice(1).trim(); continue; } const x = l.split(' | '); if (x.length < 3) continue; const k = m === 'mat' || m === 'cs' ? 'mates' : m; (G[k] = G[k] || []).push({ n: x[0].split(';').map(y => y.trim().replace(/\*/g, '')), t: x[1].trim(), d: x.slice(2).join(' | ').trim(), m }); }
  // «\u0001» marca dónde acaba una etiqueta: una palabra no puede saltar de una a otra, porque en la página serían dos trozos
  const llano = h => String(h).replace(/\$\$?[^$]+\$\$?/g, '\u0001').replace(/<[^>]+>|\*+/g, '\u0001').replace(/&nbsp;/g, '\u00a0').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const fuera = {}; for (const mat in G) {
    const lec = {}; if (mat === 'mates') { for (const id in w.SESIONES || {}) lec[id] = [...w.SESIONES[id].secciones.map(s => s.html), ...Object.values((w.FONDOS.mates || {})[id] || {}).map(a => a.p.join('\n'))]; }
    else for (const t of w.TEMAS[mat] || []) lec[t.id] = [...t.secciones.map(s => s.html), ...Object.values((w.FONDOS[mat] || {})[t.id] || {}).map(a => a.p.join('\n'))];
    const f = path.join(raiz, `data/pau/${mat}.js`), pau = {}; if (fs.existsSync(f)) { let ex = '', q = ''; for (const l of fs.readFileSync(f, 'utf8').split('\n')) { const a = l.match(/^PAU\.examen\('\w+', '(\w+)'/), b = l.match(/^# ([\w.]+) \|/); if (a) ex = a[1]; else if (b) pau[q = `${ex}.${b[1]}`] = []; else if (q && /^(- |> |! )/.test(l)) pau[q].push(l.replace(/ \^\d+$/, '').slice(2)); } }
    const E = G[mat].flatMap((e, i) => e.n.filter(n => n.length > 3 && !(FUERA[mat] || []).includes(n)).map(n => ({ i, n, r: busca(n), t: e.t, q: ficha(e, n) })).filter(x => x.q)).sort((a, b) => b.n.length - a.n.length);
    const halla = (trozos, id) => { const H = new Map(); for (const tr of trozos) { const x = llano(tr), oc = []; for (const e of E) { if (e.t === id) continue; for (const k of x.matchAll(e.r)) {
      const a = k.index, z = a + k[0].length, ini = !a || /[.:;¿¡\u0001\n«(]\s*$/.test(x.slice(0, a)); if (oc.some(o => a < o[1] && o[0] < z)) continue;
      if (/^[A-ZÁÉÍÓÚÑ]/.test(k[0]) && !/^[A-ZÁÉÍÓÚÑ]/.test(e.n) && !ini) continue; // «San Pedro de la Nave»
      if (/^[\s\u0001]*[:=]/.test(x.slice(z))) continue; // ahí mismo se explica
      oc.push([a, z]); if (!H.has(k[0]) && ![...H.values()].some(v => v.q[0] === e.q[0] && v.f.toLowerCase() === k[0].toLowerCase())) H.set(k[0], { i: e.i, q: e.q, f: k[0], x: x.slice(Math.max(0, a - 30), z + 24).replace(/\u0001|\n/g, ' ') }); break; } } } return [...H.values()]; };
    const L = {}, P = {}, cu = {}; for (const id in lec) { L[id] = halla(lec[id], id); new Set(L[id].map(h => h.q[0])).forEach(i => { cu[i] = (cu[i] || 0) + 1; }); } const cabe = h => (cu[h.q[0]] || 0) <= TOPE; for (const id in pau) P[id] = halla(pau[id], '').filter(cabe); for (const id in L) L[id] = L[id].filter(cabe);
    const usa = []; for (const h of [...Object.values(L), ...Object.values(P)].flat()) if (!usa.some(u => u.i === h.i && u.q[0] === h.q[0])) usa.push(h); if (!usa.length) continue; const de = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v.length).map(([k, v]) => [k, v.map(h => [h.f, usa.findIndex(u => u.i === h.i && u.q[0] === h.q[0])])]));
    fuera[mat] = { L, P, D: usa.map(u => u.q), js: `/* Palabras del glosario que se pueden tocar en cada lección y en cada examen. Se genera con herramientas/generar-indice.mjs. */\n(window.GLOSAS = window.GLOSAS || {}).${mat} = ${JSON.stringify({ d: usa.map(u => { const e = G[mat][u.i]; return [...u.q, e.t, ...(mat === 'mates' ? [e.m] : [])]; }), l: de(L), p: de(P) })};\n` };
  } return fuera;
}
export function escribe() { const O = glosas(), d = path.join(raiz, 'data/glosa'); fs.mkdirSync(d, { recursive: true }); for (const m in O) fs.writeFileSync(path.join(d, `${m}.js`), O[m].js); return Object.keys(O); }
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) { const O = glosas(), M = process.argv[2] ? process.argv[2].split(',') : Object.keys(O); for (const m of M) { const { L, P, D } = O[m], n = o => Object.values(o).reduce((a, x) => a + x.length, 0); console.log(`## ${m}: ${n(L)} en ${Object.keys(L).length} lecciones, ${n(P)} en ${Object.keys(P).length} preguntas, ${D.length} palabras, ${Math.round(O[m].js.length / 1024)} kB`); if (process.argv[2]) for (const [id, l] of [...Object.entries(L), ...Object.entries(P)]) for (const h of l) console.log(`${id} [${h.f}] ${h.x}`); } }
