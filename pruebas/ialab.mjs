/* Comprueba que lo que se enseña en «IA Lab» aprende de verdad: node pruebas/ialab.mjs */
import { readFileSync } from 'node:fs';
globalThis.window = {}; new Function(readFileSync(new URL('../js/aprende.js', import.meta.url), 'utf8'))(); const A = window.APRENDE; let mal = 0; const di = (ok, t) => { if (!ok) mal++; console.log(`${ok ? 'bien' : 'MAL '}  ${t}`); };
const med = l => [...l].sort((a, b) => a - b)[l.length >> 1];

for (const [k, P] of Object.entries(A.PLANOS)) for (const [n, f] of Object.entries(P)) {
  di(f.every(l => l.length === f[0].length) && f.join('').split('R').length === 2 && f.join('').split('F').length === 2, `plano ${k}, ${n}: rectangular, con una rata y una bandera`); const c = A.corto(A.plano(f)); di(c > 0, `plano ${k}, ${n}: se puede llegar (${c} pasos)`);
  const l = Array.from({ length: 15 }, () => { const m = A.plano(f), v = A.deGolpe(m); return [v, A.llegan(m, A.examen(m)), A.intento(m, m.q, 400, 0).length - 1]; }); di(l.every(x => x[0] < 4000) && l.filter(x => x[1] >= 8).length >= 13, `plano ${k}, ${n}: la rata aprende en ${med(l.map(x => x[0]))} prácticas (de ${Math.min(...l.map(x => x[0]))} a ${Math.max(...l.map(x => x[0]))}); camino de ${med(l.map(x => x[2]))}`);
}

{ const antes = [], filas = [], uno = [], dos = []; for (let v = 0; v < 25; v++) { const r = A.red(); antes.push(A.esquiva(r)); let c = 2, n = 0, e = 0; while (n < 12000 && (e = A.esquiva(r, 300)) < 99) { for (let i = 0; i < 100; i++, n++) c = A.decide(r, A.fila(), c, true).n; } filas.push(n); uno.push(Math.min(...Array.from({ length: A.N }, (_, j) => { r.off = new Set([j]); return A.esquiva(r); }))); dos.push(Array.from({ length: A.N }, (_, j) => { r.off = new Set([j]); return A.esquiva(r); }).filter(x => x < 95).length); }
  di(med(antes) < 75, `el cubo empieza chocando: esquiva ${med(antes)} de cada 100`); di(Math.max(...filas) < 12000, `el cubo aprende en ${med(filas)} filas (como mucho, ${Math.max(...filas)})`); di(med(uno) < 92, `apagar la neurona que más pesa se nota: baja a ${med(uno)} de 100, y ${med(dos)} de las ${A.N} importan`); }

{ const t = A.circuito(), g = []; let s = 0; for (let v = 0; v < 8; v++) { let l = Array.from({ length: 30 }, () => A.coche(t, A.genes())), n = 1; for (; n < 60; n++) { while (l.some(c => c.vivo)) { l.forEach(c => A.avanza(t, c)); s++; } if (l.some(c => c.vuelta)) break; l = A.cria(l, .3).map(x => A.coche(t, x)); } g.push(n); } di(Math.max(...g) < 60 && med(g) > 2, `los coches dan la vuelta entera en la generación ${med(g)} (${g.join(', ')}); ${Math.round(s / g.reduce((a, b) => a + b))} instantes por generación; pista de ${Math.round(t.largo)}`);
  const m = t.pts; let min = 1e9; for (let i = 0; i < m.length; i++) for (let j = i + 40; j < m.length - (i < 40 ? 40 - i : 0); j++) min = Math.min(min, Math.hypot(m[i][0] - m[j][0], m[i][1] - m[j][1])); di(min > A.SEMI * 2 + 12, `la pista no se pisa a sí misma (${Math.round(min)} entre ejes)`); }
console.log(mal ? `${mal} MAL` : 'TODO BIEN'); process.exit(mal ? 1 : 0);
