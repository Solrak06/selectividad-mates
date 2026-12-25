// Los 112 intentos que se ven en el vídeo: los da el aprendizaje de verdad de la web (js/aprende.js), con una semilla fija.
// node intentos.mjs  ->  assets/intentos.js
import { readFileSync, writeFileSync } from 'node:fs'; import vm from 'node:vm';
const F = ['............', '......#...F.', '......#.....', '......#.....', '......#.....', '......#.....', '.R....#.....', '............'];
function haz(sem) {
  let s = sem; const M = Object.create(Math); M.random = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const w = {}; vm.runInNewContext(readFileSync(new URL('../../js/aprende.js', import.meta.url), 'utf8'), { window: w, Math: M, Float32Array, Set, Map, console });
  const A = w.APRENDE, m = A.plano(F), L = []; m.eps = .32;
  for (let n = 0; n < 112; n++) { const p = [m.ini]; let e = m.ini; for (let k = 0; k < 46 && !A.acaba(m, e); k++) { const a = A.elige(m.q, e, m.eps), z = A.mueve(m, e, a); A.apunta(m, e, a, z); e = z; p.push(z); } m.eps = Math.max(.0, m.eps * .965 - .001); L.push(p); }
  return { L, corto: A.corto(m), fin: m.fin };
}
let g = null; for (let s = 1; s < 4000; s++) { const { L, corto, fin } = haz(s), ok = L.map(p => p.at(-1) === fin), pri = ok.indexOf(true), cola = L.slice(-14).every(p => p.length - 1 === corto), ini = new Set(L[0]).size; if (pri >= 26 && pri <= 45 && cola && ini > 9) { g = { s, L, corto, pri }; break; } }
if (!g) throw new Error('ninguna semilla vale');
writeFileSync(new URL('assets/intentos.js', import.meta.url), `/* sale de intentos.mjs (semilla ${g.s}): 112 intentos seguidos, casilla a casilla, en un tablero de 12 por 8 */\nwindow.INTENTOS=${JSON.stringify(g.L)};\n`);
console.log('semilla', g.s, 'primera llegada', g.pri + 1, 'camino corto', g.corto, 'pasos', g.L.map(p => p.length - 1).join(' '));
