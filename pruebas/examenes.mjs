// node pruebas/examenes.mjs
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'; import vm from 'vm';
const dir = path.dirname(fileURLToPath(import.meta.url)), m = { exports: {} }; vm.runInThisContext(`(function(module){${fs.readFileSync(path.join(dir, '../js/examenes.js'), 'utf8')}\n})`)(m); const E = m.exports;
let mal = 0; const t = (a, b) => { if (JSON.stringify(a) !== JSON.stringify(b)) { mal++; console.log('✗', a, b); } }, no = (...a) => { mal++; console.log('✗', ...a); };
t(E.lee('2026-ord-madrid-fisica-exam-soluc.pdf'), { y: 2026, conv: 1, nom: 'Ordinaria', var: '', tipo: 'Enunciado con solución' }); t(E.lee('2015-modelo-madrid-fisica-exam.pdf').conv, 0); t(E.lee('2012-09-x-fisica-criterios.pdf'), { y: 2012, conv: 2, nom: 'Extraordinaria', var: '', tipo: 'Criterios' });
// Los enlaces: un archivo por materia. Madrid tiene que estar entero desde 2018 y ningún documento puede salir dos veces en la misma lista.
for (const f of fs.readdirSync(path.join(dir, '../data/examenes'))) vm.runInThisContext(`(function(window){${fs.readFileSync(path.join(dir, '../data/examenes', f), 'utf8')}\n})`)(globalThis);
vm.runInThisContext(fs.readFileSync(path.join(dir, '../js/materias.js'), 'utf8').replace(/\bwindow\b/g, 'globalThis'));
// Tecnología no tuvo examen de 2018 a 2023: Tecnología Industrial no era materia de la EvAU de Madrid
const LOCAL = { catalan: 'catalunya', valenciano: 'comunidad-valenciana', gallego: 'galicia', euskera: 'pais-vasco' }, NUEVAS = ['generales', 'dibujoaplicado', 'expresion', 'dramatica', 'musical', 'coro', 'escenicas', 'dibujoartistico', 'musica'];
let docs = 0, grupos = 0; const huecos = [], porCc = {};
for (const M of MATERIAS) {
  if (!EXA[M.id]) { no('sin archivo de exámenes', M.id); continue; }
  for (const cc of E.hay(M.id)) {
    const R = E.de(M.id, cc), vistos = new Set(); if (!COMUNIDADES.some(c => c.id === cc)) no('comunidad desconocida', M.id, cc); porCc[cc] = (porCc[cc] || 0) + R.total; grupos += R.total;
    if (!R.total || !R.fuentes.length || R.fuentes.some(f => !/^https:\/\//.test(f[1]))) no('sin exámenes o sin fuente', M.id, cc);
    for (const a of R.años) { if (a.y && (a.y < 1990 || a.y > 2027)) no('año imposible', M.id, cc, a.y); for (const g of a.convs) { if (!g.l.length) no('fila vacía', M.id, cc, a.y, g.n); for (const x of g.l) { docs++; if (/^http/.test(x.u) && !/^https?:\/\/[\w-]+(\.[\w-]+)+(:\d+)?\//.test(x.u)) no('dirección imposible', M.id, cc, x.u); if (!/^(https?:\/\/|data\/pdf\/)[^\s"<>]+$/.test(x.u) || !x.t || !x.f) no('enlace mal formado', M.id, cc, a.y, x.t, x.u); const k = `${a.y}|${g.n}|${x.u}`; if (vistos.has(k)) no('enlace repetido', M.id, cc, a.y, g.n, x.u); vistos.add(k); } } }
  }
  if (LOCAL[M.id]) { if (E.de(M.id, LOCAL[M.id]).total < 10) no('pocos exámenes de su comunidad', M.id); continue; }
  const A = E.de(M.id, 'madrid').años; for (let y = NUEVAS.includes(M.id) ? 2025 : 2018; y <= 2026; y++) for (const n of ['Modelo', 'Ordinaria', 'Extraordinaria']) if (!(M.id === 'tecnologia' && y < 2024) && !A.some(a => a.y === y && a.convs.some(g => g.n === n))) huecos.push(`${M.id} ${n.toLowerCase()} ${y}`);
}
console.log(Object.keys(EXA).length, 'materias,', grupos, 'exámenes y', docs, 'enlaces;', porCc); console.log('huecos de Madrid desde 2018:', huecos.length, huecos.join(', '));
// La sala (js/sala.js): cada documento tiene una forma de verse dentro de la web, los marcos están en la política de seguridad y cada convocatoria tiene su propia dirección.
const vias = {}, csp = fs.readFileSync(path.join(dir, '../_headers'), 'utf8'), marcos = csp.match(/frame-src ([^;]+)/)[1].split(' '); let soloFicha = 0, claves = 0; const copias = new Set();
for (const M of MATERIAS) for (const cc of E.hay(M.id)) for (const a of E.de(M.id, cc).años) {
  const K = a.convs.map(E.clave); if (new Set(K).size !== K.length || K.some(k => !/^[a-z0-9-]+$/.test(k))) no('dos convocatorias con la misma dirección', M.id, cc, a.y, K.join()); claves += K.length;
  for (const g of a.convs) { if (new Set(g.l.map(x => x.t)).size < g.l.length) no('dos documentos con el mismo nombre', M.id, cc, a.y, g.n); const V = g.l.map(x => E.como(x.u, true, x.t)); if (V.every(v => v.v === 'ficha')) soloFicha++; g.l.forEach((x, i) => { const v = V[i], o = v.copia ? '' : new URL(v.u).origin; if (v.copia) { copias.add(x.u); const f = path.join(dir, '..', x.u); if (!fs.existsSync(f) || fs.readFileSync(f).subarray(0, 1024).indexOf('%PDF') < 0) no('la copia no está o no es un PDF', x.u); } vias[v.fuera ? 'fuera' : v.v] = (vias[v.fuera ? 'fuera' : v.v] || 0) + 1; if (/marco|google|drive|ficha/.test(v.v) && !marcos.includes(o)) no('marco sin permiso en _headers', o); if (v.v === 'suena' && !csp.match(/media-src ([^;]+)/)[1].split(' ').includes(o)) no('audio sin permiso en _headers', o); if (/^(Audio|Vídeo)/.test(x.t) && !/suena|visor|archivo/.test(v.v)) no('un audio que no se puede oír', M.id, cc, a.y, x.u); if (v.v === 'marco' && E.como(x.u, false).v !== 'google') no('sin salida para el móvil', x.u); }); }
}
console.log('cómo se ven los documentos:', vias, '; convocatorias que solo tienen ficha:', soloFicha, 'de', claves); if ((vias.archivo || 0) > 600) no('demasiados exámenes solo para bajar');
const enDisco = fs.readdirSync(path.join(dir, '../data/pdf'), { recursive: true }).filter(f => /\.pdf$/.test(f)); console.log('copias propias:', copias.size, 'de', enDisco.length); for (const f of enDisco) if (!copias.has('data/pdf/' + f.replace(/\\/g, '/'))) no('copia que nadie enlaza', f);
if (Object.keys(EXA).length !== MATERIAS.length || Object.keys(porCc).length !== COMUNIDADES.length) no('faltan materias o comunidades'); if (huecos.length > 8) no('demasiados huecos en Madrid');
// La forma del examen de Madrid: una ficha por materia, diez puntos y un enlace al modelo.
vm.runInThisContext(fs.readFileSync(path.join(dir, '../data/modelos-madrid.js'), 'utf8').replace(/\bwindow\b/g, 'globalThis'));
for (const M of MATERIAS) if (!LOCAL[M.id]) { const P = PRUEBA_MADRID[M.id]; if (!P) { no('sin forma del examen', M.id); continue; } if (Math.abs(P.p.reduce((a, x) => a + x[1], 0) - 10) > 1e-9 || !/^https:/.test(P.u) || P.p.some(x => x.length !== 3 || !x[0] || /[!¡]/.test(x[0]))) no('forma del examen mal escrita', M.id); }
// Las explicaciones de los exámenes resueltos y sus figuras: cada punto está en su curva, cada área cabe en la ventana y los números se leen de una sola forma.
const x = {}; x.window = x; vm.createContext(x); for (const f of ['data/explicaciones.js', 'data/figuras.js', 'js/pau.js', ...fs.readdirSync(path.join(dir, '../data/pau')).map(f => 'data/pau/' + f)]) vm.runInContext(fs.readFileSync(path.join(dir, '..', f), 'utf8'), x);
const falla = (k, q, d = '') => { mal++; console.log('✗', k, q, d); }, FUN = { exp: Math.exp, sin: Math.sin, cos: Math.cos, ln: Math.log, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, pi: Math.PI, e: Math.E };
const fn = s => { const f = Function(...Object.keys(FUN), 'x', `return ${s.replace(/\^/g, '**').replace(/(^|[(+*/])-(\w+|\([^()]*\))\*\*/g, '$1-1*$2**')}`); return z => f(...Object.values(FUN), z); };
let nt = 0, nf = 0; for (const k in x.EXPL) {
  const e = x.EXPL[k]; if (!e) { falla(k, 'explicación vacía'); continue; } const L = [e.tema, e.idea, ...e.errores]; for (const a of e.apartados) { L.push(...a.pasos, a.resultado); for (const r of a.rub || []) L.push(r.t); for (const c of a.cor || []) L.push(c.n); if (!a.pasos.length || !a.resultado && !a.rub && !a.cor) falla(k, 'apartado sin pasos o sin resultado', a.label); }
  for (const s of L) {
    nt++; if (/soluci[óo]n oficial/i.test(s)) falla(k, 'llama oficial a una solución nuestra', s.slice(0, 80)); if ((s.match(/\$/g) || []).length % 2) falla(k, 'fórmula sin cerrar', s.slice(0, 80));
    for (const [, m] of s.matchAll(/\$([^$]*)\$/g)) { const q = m.replace(/\\(?:left|right)/g, '').replace(/\{,\}/g, '.').replace(/\\\{[^{}]*\\\}|\[[^\[\]()]*[\])]|\([^()]*\)/g, ''); if (/(?:=|\\ne(?:q)?|\\approx|\\cdot|[<>+])\s*-?\d+,\d/.test(q)) falla(k, 'coma que se puede leer como decimal o como lista', m.slice(0, 80)); }
  }
}
for (const k in x.FIGURAS) for (const F of x.FIGURAS[k]) {
  nf++; if (F.k) continue; const [x0, x1, y0, y1] = F.v, T = F.f.map(([s, a, b]) => [fn(s), a ?? -Infinity, b ?? Infinity]), f = z => { const t = T.find(t => z >= t[1] - 1e-3 && z <= t[2] + 1e-3); return t ? t[0](z) : NaN; };
  for (const [a, b, tx] of F.pt || []) { if (!(Math.abs(f(a) - b) <= .01 * (1 + Math.abs(b)))) falla(k, 'punto fuera de la curva', `(${a}; ${b}) ${tx}`); if (a < x0 || a > x1 || b < y0 || b > y1) falla(k, 'punto fuera de la ventana', `(${a}; ${b})`); }
  for (const [a, b] of F.area || []) if (a < x0 || b > x1 || [a, (a + b) / 2, b].some(z => { const v = f(z); return Number.isFinite(v) && (v < y0 || v > y1); })) falla(k, 'área fuera de la ventana', `[${a}; ${b}]`);
}
console.log(nt, 'textos de', Object.keys(x.EXPL).length, 'problemas explicados;', nf, 'figuras');
console.log(mal ? 'MAL' : 'BIEN'); process.exit(mal ? 1 : 0);
