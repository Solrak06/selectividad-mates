/* Tres maneras de aprender que funcionan de verdad en el navegador, sin nada de pantalla: las usa js/ialab.js y las comprueba pruebas/ialab.mjs.
   LA RATA    una tabla con lo que vale cada movimiento en cada casilla (Q-learning)
   EL CUBO    una red de tres entradas, cinco neuronas y tres salidas que calcula qué premio espera de ir a cada lado y se corrige
   LOS COCHES treinta redes que corren; las nueve mejores tienen hijos con cambios (algoritmo genético) */
(function () {
  'use strict';
  const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0], az = Math.random;

  /* ---------- la rata ---------- */
  // en los planos: # pared, ~ lava, R la rata, F la bandera
  const PLANOS = {
    grande: { 'El muro': ['...........', '.....#...F.', '.....#.....', '..#..#.....', '.....#..#..', '.....#..#..', '.R...#.....', '...........'], Pasillos: ['.R.#.....#.', '...#..#..#.', '...#..#..#.', '...#..#..#.', '...#..#..#.', '...#..#..#.', '......#....', '......#..F.'], Lava: ['...........', '.R..~~~..F.', '....~~~....', '....~~~....', '....~~~....', '...........', '...........', '...........'], Laberinto: ['.R.#......#', '.#.#.####..', '.#...#...#.', '.#####.#.#.', '.......#.#.', '.#######.#.', '.#.....#.#.', '...###...#F'] },
    movil: { 'El muro': ['........', '....#.F.', '....#...', '.#..#...', '....#.#.', '....#...', '.R..#...', '........'], Pasillos: ['R.#....#', '..#.#..#', '..#.#..#', '..#.#..#', '..#.#..#', '..#.#...', '....#..F', '....#...'], Lava: ['........', 'R..~~..F', '...~~...', '...~~...', '...~~...', '........', '........', '........'], Laberinto: ['.R.#....', '.#.#.##.', '.#...#..', '.#####.#', '.......#', '.####.##', '.#......', '...##.#F'] },
  };
  function plano(f) { const C = f[0].length, R = f.length, m = { C, R, muro: new Set(), lava: new Set(), ini: 0, fin: 1, q: new Float32Array(C * R * 4), eps: .3 }; f.forEach((l, y) => [...l].forEach((k, x) => { const i = y * C + x; if (k === '#') m.muro.add(i); else if (k === '~') m.lava.add(i); else if (k === 'R') m.ini = i; else if (k === 'F') m.fin = i; })); return m; }
  const pared = (m, x, y) => x < 0 || y < 0 || x >= m.C || y >= m.R || m.muro.has(y * m.C + x);
  const vale = (q, s) => Math.max(q[s * 4], q[s * 4 + 1], q[s * 4 + 2], q[s * 4 + 3]);
  const mejor = (q, s) => { const v = vale(q, s); return [0, 1, 2, 3].find(a => q[s * 4 + a] === v); };
  function elige(q, s, eps) { if (az() < eps) return az() * 4 | 0; const v = vale(q, s), l = [0, 1, 2, 3].filter(a => q[s * 4 + a] === v); return l[az() * l.length | 0]; }
  const mueve = (m, s, a) => { const x = s % m.C + DX[a], y = (s / m.C | 0) + DY[a]; return pared(m, x, y) ? s : y * m.C + x; };
  const acaba = (m, s) => s === m.fin || m.lava.has(s);
  function apunta(m, s, a, n) { const r = n === m.fin ? 1 : m.lava.has(n) ? -1 : n === s ? -.05 : -.01, i = s * 4 + a; m.q[i] += .5 * (r + (acaba(m, n) ? 0 : .97 * vale(m.q, n)) - m.q[i]); }
  // cuántos pasos hay por el camino más corto; 0 si no se puede llegar
  function corto(m) { const d = new Map([[m.ini, 0]]), c = [m.ini]; for (const s of c) { if (s === m.fin) return d.get(s); if (m.lava.has(s)) continue; for (let a = 0; a < 4; a++) { const n = mueve(m, s, a); if (!d.has(n)) { d.set(n, d.get(s) + 1); c.push(n); } } } return 0; }
  function intento(m, q, tope, eps) { let s = m.ini; const p = [s]; while (!acaba(m, s) && p.length <= tope) { s = mueve(m, s, elige(q, s, eps)); p.push(s); } return p; }
  const examen = (m, q = m.q, tope = corto(m) * 2 + 10) => Array.from({ length: 10 }, () => intento(m, q, tope, m.lava.size ? 0 : .04));
  const llegan = (m, l) => l.filter(p => p[p.length - 1] === m.fin).length;
  // entrena sin dibujar nada, hasta tres exámenes seguidos de nueve o más
  function deGolpe(m) { let n = 0, bien = 0; const tope = m.C * m.R * 4; m.eps = .3; while (bien < 3 && n < 4000) { let s = m.ini; for (let k = 0; k < tope && !acaba(m, s); k++) { const a = elige(m.q, s, m.eps), z = mueve(m, s, a); apunta(m, s, a, z); s = z; } m.eps = Math.max(.03, m.eps * .97); if (++n % 8 === 0) bien = llegan(m, examen(m)) >= 9 ? bien + 1 : 0; } return n; }

  /* ---------- el cubo ---------- */
  // siente si hay bloque a la izquierda, delante y a la derecha en la fila que viene (−1 o 1) y elige a qué lado se mueve
  const N = 5, ANCHO = 5, ruido = () => Math.sqrt(-2 * Math.log(1 - az())) * Math.cos(2 * Math.PI * az());
  const red = () => ({ a: Array.from({ length: N }, () => Array.from({ length: 4 }, () => ruido() * .5)), b: Array.from({ length: 3 }, () => Array.from({ length: N + 1 }, () => ruido() * .2)), off: new Set() });
  function piensa(r, x) { const h = r.a.map((w, j) => r.off.has(j) ? 0 : 1 / (1 + Math.exp(-(w[0] * x[0] + w[1] * x[1] + w[2] * x[2] + w[3])))); return { x, h, z: r.b.map(w => h.reduce((t, v, j) => t + v * w[j], w[N])) }; }
  // cada salida dice el premio que espera; si se equivoca, los pesos que han tenido que ver se corrigen un poco
  function corrige(r, k, a, premio, paso = .25) { const e = premio - k.z[a], w = r.b[a]; for (let j = 0; j < N; j++) { const d = e * w[j] * k.h[j] * (1 - k.h[j]); for (let i = 0; i < 3; i++) r.a[j][i] += paso * d * k.x[i]; r.a[j][3] += paso * d; } for (let j = 0; j < N; j++) w[j] += paso * e * k.h[j]; w[N] += paso * e; }
  // una fila de bloques en la que siempre queda sitio a un paso de cualquier columna
  function fila() { for (;;) { const f = Array.from({ length: ANCHO }, () => az() < .5), libre = c => c >= 0 && c < ANCHO && !f[c]; if (f.some(v => v) && f.every((_, c) => libre(c - 1) || libre(c) || libre(c + 1))) return f; } }
  const siente = (f, c) => [-1, 0, 1].map(d => c + d < 0 || c + d >= ANCHO || f[c + d] ? 1 : -1);
  // una decisión: qué ve, qué hace y si choca. Con `aprende`, una de cada cinco veces prueba cualquier cosa, y corrige; sin él, va a la salida de más premio
  function decide(r, f, c, aprende) { const k = piensa(r, siente(f, c)), a = aprende && az() < .2 ? az() * 3 | 0 : k.z.indexOf(Math.max(...k.z)), n = c + a - 1, choca = n < 0 || n >= ANCHO || f[n]; if (aprende) corrige(r, k, a, choca ? -1 : a === 1 ? 1 : .7); return { k, a, n: Math.max(0, Math.min(ANCHO - 1, n)), choca }; }
  function esquiva(r, filas = 400) { let c = 2, bien = 0; for (let i = 0; i < filas; i++) { const d = decide(r, fila(), c, false); if (!d.choca) bien++; c = d.n; } return Math.round(bien / filas * 100); }

  /* ---------- los coches ---------- */
  const AN = 960, AL = 540, SEMI = 34, PTS = 420, RAYOS = [-1.2, -.55, 0, .55, 1.2], VE = 170, GENES = 5 * 4 + 4 + 4 * 2 + 2;
  const NODOS = [[150, 120], [330, 80], [470, 165], [620, 80], [810, 110], [850, 270], [700, 330], [800, 440], [590, 470], [470, 340], [330, 300], [310, 450], [130, 440], [90, 280]];
  function circuito(nodos = NODOS) { // curva cerrada que pasa por los nodos, con sus puntos a la misma distancia
    const n = nodos.length, P = [], cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
    for (let i = 0; i < n; i++) for (let k = 0; k < 60; k++) { const [a, b, c, d] = [-1, 0, 1, 2].map(o => nodos[(i + o + n) % n]); P.push([cr(a[0], b[0], c[0], d[0], k / 60), cr(a[1], b[1], c[1], d[1], k / 60)]); }
    const L = [0]; for (let i = 1; i <= P.length; i++) { const a = P[i - 1], b = P[i % P.length]; L.push(L[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
    const largo = L[P.length], pts = []; let j = 0; for (let i = 0; i < PTS; i++) { const s = i / PTS * largo; while (L[j + 1] < s) j++; const u = (s - L[j]) / (L[j + 1] - L[j]), a = P[j], b = P[(j + 1) % P.length]; pts.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); }
    const G = 12, W = AN / G, H = AL / G, cerca = new Int16Array(W * H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let m = 1e9, q = 0; for (let i = 0; i < PTS; i++) { const d = (pts[i][0] - (x + .5) * G) ** 2 + (pts[i][1] - (y + .5) * G) ** 2; if (d < m) { m = d; q = i; } } cerca[y * W + x] = q; }
    // el punto del eje más cercano y a qué distancia queda
    const donde = (x, y) => { if (x < 0 || y < 0 || x >= AN || y >= AL) return [0, 1e9]; const c = cerca[(y / G | 0) * W + (x / G | 0)]; let m = 1e9, q = c; for (let o = -5; o <= 5; o++) { const i = (c + o + PTS) % PTS, d = (pts[i][0] - x) ** 2 + (pts[i][1] - y) ** 2; if (d < m) { m = d; q = i; } } return [q, Math.sqrt(m)]; };
    return { pts, largo, donde };
  }
  const genes = () => Float32Array.from({ length: GENES }, () => ruido() * .5);
  const coche = (t, g) => ({ g, x: t.pts[0][0], y: t.pts[0][1], a: Math.atan2(t.pts[2][1] - t.pts[0][1], t.pts[2][0] - t.pts[0][0]), v: 1.6, i: 0, hecho: 0, vivo: true, parado: 0, paso: 0, vuelta: false, ojos: [] });
  function avanza(t, c) { // un instante de un coche: mira, piensa y se mueve
    if (!c.vivo) return; c.ojos = RAYOS.map(r => { const dx = Math.cos(c.a + r), dy = Math.sin(c.a + r); let d = 8; while (d < VE && t.donde(c.x + dx * d, c.y + dy * d)[1] < SEMI) d += 9; return Math.min(d, VE) / VE; });
    const g = c.g; let k = 0; const h = []; for (let j = 0; j < 4; j++) { let s = g[k++]; for (let i = 0; i < 5; i++) s += g[k++] * (c.ojos[i] * 2 - 1); h.push(Math.tanh(s)); } const o = []; for (let j = 0; j < 2; j++) { let s = g[k++]; for (let i = 0; i < 4; i++) s += g[k++] * h[i]; o.push(Math.tanh(s)); }
    c.a += o[0] * .085; c.v = Math.max(1.2, Math.min(4.6, c.v + o[1] * .14)); c.x += Math.cos(c.a) * c.v; c.y += Math.sin(c.a) * c.v; c.paso++;
    const [i, d] = t.donde(c.x, c.y); let s = i - c.i; if (s > PTS / 2) s -= PTS; if (s < -PTS / 2) s += PTS; c.i = i; c.hecho += s; if (c.hecho > (c.max || 0) + 2) { c.max = c.hecho; c.parado = 0; } else c.parado++;
    if (c.hecho >= PTS) { c.vuelta = true; c.vivo = false; } else if (d > SEMI - 5 || c.parado > 70 || c.paso > 1600) c.vivo = false;
  }
  const nota = c => Math.max(0, Math.min(PTS, c.hecho)) / PTS + (c.vuelta ? 1 - c.paso / 1700 : 0);
  // los nueve mejores tienen hijos: cada gen sale de un padre o del otro y algunos cambian. El mejor pasa tal cual
  function cria(l, cambio) { const p = [...l].sort((a, b) => nota(b) - nota(a)).slice(0, 9), h = [p[0].g]; while (h.length < 30) { const a = p[az() * 9 | 0].g, b = p[az() * 9 | 0].g; h.push(a.map((v, i) => (az() < .5 ? v : b[i]) + (az() < .3 ? ruido() * cambio : 0))); } return h; }

  window.APRENDE = { DX, DY, PLANOS, plano, vale, mejor, elige, mueve, acaba, apunta, corto, intento, examen, llegan, deGolpe, N, ANCHO, red, piensa, fila, decide, esquiva, AN, AL, SEMI, PTS, circuito, genes, coche, avanza, nota, cria };
})();
