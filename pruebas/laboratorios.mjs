/* Los laboratorios, sin navegador: cada reto se puede resolver con los mandos que hay en pantalla, no viene resuelto de casa
   y el dibujo aguanta cualquier combinación sin dar NaN. Prueba combinaciones al azar (con semilla fija). node pruebas/laboratorios.mjs [nombre] */
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), solo = process.argv[2]; let sem = 7; const az = () => (sem = sem * 16807 % 2147483647) / 2147483647, uno = L => L[Math.floor(az() * L.length)];
const nodo = () => ({ dataset: {}, style: { setProperty() { } }, getContext: () => ({ measureText: t => ({ width: String(t).length * 9 }) }) }), w = { console, matchMedia: () => ({ matches: false }), addEventListener() { }, document: { createElement: nodo, addEventListener() { }, querySelectorAll: () => [] } }; w.window = w; const ctx = vm.createContext(w), run = f => vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctx, { filename: f });
run('js/indice.js'); run('js/lab.js'); run('js/lab-apuestas.js'); let cap = null; w.LABU.banco = (el, o) => { cap = o; return { s: o.s, cambia() { }, el }; }; w.ESC = { SON: { toca() { }, calla() { } } }; run('data/climas.js'); for (const f of ['mates', 'ciencias', 'mas', 'letras', 'artes']) run(`js/lab-${f}.js`);
let bien = 0; const mal = [];
// los que al azar no salen: los pasos exactos, siempre con mandos o piezas de la pantalla
const PASOS = {
  'cisnes 3': (o, s) => { s.f = 'v'; o.al(s, 'f'); for (let i = 0; i < 8; i++) o.toca(s, i); },
  'seleccion 2': (o, s) => { for (let i = 0; i < 80 && !o.retos[1].ok(s); i++) o.m.find(m => m.b).f(s); },
  'atomo 1': (o, s) => { s.z = 6; s.n = 6; s.e = 6; }, 'atomo 3': (o, s) => { s.z = 17; s.n = 18; s.e = 18; }, 'seleccion 3': (o, s) => { s.bg = 'claro'; for (let i = 0; i < 80 && !o.retos[2].ok(s); i++) o.m.find(m => m.b).f(s); },
  'modulo 2': (o, s) => { o.m[2].f(s); for (let i = 0; i < 16; i++) if ((i % 4 + Math.floor(i / 4)) % 2) o.toca(s, String(i)); if (s.b0 % 180) for (let i = 0; i < 16; i++) o.toca(s, String(i)); },
  'compas 3': (o, s) => { s.k = '4/4'; o.al(s, 'k'); for (const i of [1, 3, 5, 7]) o.toca(s, 'p-' + i); },
};
for (const n of Object.keys(w.LABS).filter(n => !solo || n === solo)) {
  if (!w.LAB[n]) { mal.push(`${n}: está en el índice y no existe`); continue; } const el = { ...nodo(), dataset: { w: n }, querySelector: () => ({ textContent: '' }) }; w.LAB[n](el); const o = cap, M = o.m || [];
  if (o.retos.length !== 3) mal.push(`${n}: ${o.retos.length} retos`); const s = { ...o.s };
  const dibuja = () => { if (!o.pinta) return ''; const z = []; for (const W of [340, 760]) { const H = Math.round(o.alto ? o.alto(W) : W < 480 ? 320 : 400), d = o.pinta({ ...s }, W, H, s); if (/NaN|undefined|Infinity/.test(d)) mal.push(`${n}: dibuja ${d.match(/.{30}(NaN|undefined|Infinity)/)?.[0]} con ${JSON.stringify(s)}`); z.push(d); } return z[1]; };
  const texto = t => { if (!/^(string|number)$/.test(typeof t) || /NaN|undefined/.test(t)) mal.push(`${n}: texto «${t}»`); };
  const mueve = d => { // una acción de las que puede hacer quien estudia
    if (o.gira) { const i = Math.floor(az() * o.gira.length); s['r' + i] = Math.floor(az() * o.gira[i]); return; } const T = [...d.matchAll(/data-t="([^"]*)"/g)].map(m => m[1]), V = M.filter(m => !m.si || m.si(s)), k = az();
    if (T.length && (k < .5 || !V.length)) { o.toca(s, uno(T)); return; } if (!V.length) return; const m = uno(V);
    if (m.r) { const p = m.p || 1, N = Math.round((m.max - m.min) / p); s[m.r] = az() < .25 ? uno([m.min, m.max]) : +(m.min + p * Math.floor(az() * (N + 1))).toFixed(4); if (o.al) o.al(s, m.r); texto((m.f || String)(s[m.r], s)); } else if (m.o) { const v = uno(m.v)[0]; s[m.o] = typeof o.s[m.o] === 'number' ? +v : v; if (o.al) o.al(s, m.o); } else if (m.i) { s[m.i] = !s[m.i]; if (o.al) o.al(s, m.i); } else m.f(s, { ...s }, el);
  };
  // la apuesta: una pregunta con dos o tres respuestas distintas; al moverse solo, el laboratorio cambia de verdad y no deja resuelto un reto
  const A = w.APUESTAS[n]; if (!A) mal.push(`${n}: sin apuesta`); else {
    const [q, L, b, k, si, ini] = A, z = JSON.parse(JSON.stringify(o.s)), pone = x => { if (typeof x === 'function') { x(z, o); return; } for (const c in x) if (!(c in o.s)) mal.push(`${n}: la apuesta mueve «${c}», que no existe`); Object.assign(z, x); if (o.al) for (const c in x) o.al(z, c); };
    if (!/[?]$/.test(q) || q.length > 110) mal.push(`${n}: apuesta de ${q.length} letras: ${q}`); if (L.length < 2 || L.length > 3 || new Set(L).size !== L.length || !L[b]) mal.push(`${n}: opciones de la apuesta`); if (Math.max(...L.map(x => x.length)) > 38 || Math.max(...L.map(x => x.length)) > 3.6 * Math.min(...L.map(x => x.length)) + 6) mal.push(`${n}: opciones desiguales: ${L.join(' / ')}`); if (si.length < 25 || si.length > 170) mal.push(`${n}: explicación de ${si.length} letras`); texto(si);
    if (ini) pone(ini); const an = JSON.stringify(z); pone(k); if (JSON.stringify(z) === an) mal.push(`${n}: la apuesta no mueve nada`); for (const m of o.m || []) if (m.r && (z[m.r] < m.min - 1e-9 || z[m.r] > m.max + 1e-9)) mal.push(`${n}: la apuesta se sale del mando ${m.r}`);
    o.retos.forEach((r, i) => { const c = JSON.parse(JSON.stringify(z)); if (r.ok(c) && !/^(circuito 3|duda 2)$/.test(`${n} ${i + 1}`)) mal.push(`${n}: la apuesta enseña la solución del reto ${i + 1}: ${r.q}`); }); if (o.pinta) for (const W of [340, 760]) { const d = o.pinta({ ...z }, W, 400, z); if (/NaN|undefined|Infinity/.test(d)) mal.push(`${n}: la apuesta dibuja NaN`); } if (solo) console.log('apuesta:', o.dice ? o.dice(z).replace(/<[^>]+>/g, ' ') : '', JSON.stringify(z).slice(0, 200));
  }
  // sueltos, como salen en la ronda: desde la posición inicial, sin haber hecho los anteriores
  o.retos.forEach((r, i) => { const z = JSON.parse(JSON.stringify(o.s)); if (r.pon) r.pon(z); if (r.ok(z)) mal.push(`${n}: suelto, el reto ${i + 1} sale ya resuelto`); });
  o.retos.forEach((r, i) => {
    if (r.pon) r.pon(s); if (r.ok(s) && !i) mal.push(`${n}: el primer reto viene resuelto`); if (r.pon && r.ok(s)) mal.push(`${n}: el reto ${i + 1} viene resuelto`); const ya = r.ok(s); let k = 0, d = dibuja(); const ini = JSON.stringify(s), P = PASOS[`${n} ${i + 1}`]; if (P) P(o, s);
    while (!r.ok(s) && k < 60000) { if (k % 12 === 0) Object.assign(s, JSON.parse(ini)); mueve(d); if (o.toca || k % 40 === 0) d = o.toca && o.pinta ? o.pinta({ ...s }, 760, 400, s) : dibuja(); k++; }
    if (!r.ok(s)) mal.push(`${n}: no se resuelve el reto ${i + 1}: ${r.q}`); else { bien++; dibuja(); texto(typeof r.si === 'function' ? r.si(s) : r.si); texto(r.p || ''); if (o.dice) texto(o.dice(s)); if (solo) console.log(i + 1, ya ? '(ya estaba)' : k + ' pasos', JSON.stringify(s)); }
  });
}
console.log(mal.length ? [...new Set(mal)].slice(0, 80).join('\n') + `\nMAL: ${mal.length}` : `BIEN: ${bien} retos de ${Object.keys(w.LABS).length} laboratorios se resuelven con sus mandos`); process.exit(mal.length ? 1 : 0);
