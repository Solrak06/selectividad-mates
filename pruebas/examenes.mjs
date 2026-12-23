// node pruebas/examenes.mjs
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'; import vm from 'vm';
const dir = path.dirname(fileURLToPath(import.meta.url)), m = { exports: {} }; vm.runInThisContext(`(function(module){${fs.readFileSync(path.join(dir, '../js/examenes.js'), 'utf8')}\n})`)(m); const E = m.exports;
const w = {}; vm.runInNewContext(fs.readFileSync(path.join(dir, '../data/examenes.js'), 'utf8'), { window: w });
let n = 0, nulos = [], sinConv = [], tipos = {}, vars = {}; for (const s in w.PDFS) for (const c in w.PDFS[s]) for (const f of w.PDFS[s][c].f) { n++; const e = E.lee(f); if (!e) { nulos.push(f); continue; } if (e.nom === 'Examen') sinConv.push(f); tipos[e.tipo] = (tipos[e.tipo] || 0) + 1; vars[e.var] = (vars[e.var] || 0) + 1; }
console.log(n, 'archivos;', nulos.length, 'descartados', nulos.slice(0, 12)); console.log('sin convocatoria', sinConv.length, sinConv.slice(0, 25)); console.log(tipos); console.log(vars);
const l = E.lista(w.PDFS.fisica.andalucia); console.log(JSON.stringify(l[0], null, 1).slice(0, 900)); let mal = 0; const t = (a, b) => { if (JSON.stringify(a) !== JSON.stringify(b)) { mal++; console.log('✗', a, b); } };
t(E.lee('2026-ord-madrid-fisica-exam-soluc.pdf'), { y: 2026, conv: 1, nom: 'Ordinaria', var: '', tipo: 'Enunciado con solución' }); t(E.lee('2015-modelo-madrid-fisica-exam.pdf').conv, 0); t(E.lee('2012-09-x-fisica-criterios.pdf'), { y: 2012, conv: 2, nom: 'Extraordinaria', var: '', tipo: 'Criterios' });
if (nulos.length > n * .02 || sinConv.length > n * .05) { mal++; console.log('✗ demasiados sin clasificar'); } const pw = w.PAUWEB || {}, cc = new Set(Object.values(pw).flat()); if (Object.keys(pw).length < 20 || cc.size < 17 || !pw['historia']) { mal++; console.log('✗ faltan enlaces de examenesdepau.com:', Object.keys(pw).length, 'materias,', cc.size, 'territorios'); }
// Las explicaciones de los exámenes resueltos y sus figuras: cada punto está en su curva, cada área cabe en la ventana y los números se leen de una sola forma.
const x = {}; x.window = x; vm.createContext(x); for (const f of ['explicaciones', 'figuras']) vm.runInContext(fs.readFileSync(path.join(dir, `../data/${f}.js`), 'utf8'), x);
const falla = (k, q, d = '') => { mal++; console.log('✗', k, q, d); }, FUN = { exp: Math.exp, sin: Math.sin, cos: Math.cos, ln: Math.log, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, pi: Math.PI, e: Math.E };
const fn = s => { const f = Function(...Object.keys(FUN), 'x', `return ${s.replace(/\^/g, '**').replace(/(^|[(+*/])-(\w+|\([^()]*\))\*\*/g, '$1-1*$2**')}`); return z => f(...Object.values(FUN), z); };
let nt = 0, nf = 0; for (const k in x.EXPL) {
  const e = x.EXPL[k], L = [e.tema, e.idea, ...e.errores]; for (const a of e.apartados) { L.push(...a.pasos, a.resultado); if (!a.pasos.length || !a.resultado) falla(k, 'apartado sin pasos o sin resultado', a.label); }
  for (const s of L) {
    nt++; if (/soluci[óo]n oficial/i.test(s)) falla(k, 'llama oficial a la resolución de Isaac Musat', s.slice(0, 80)); if ((s.match(/\$/g) || []).length % 2) falla(k, 'fórmula sin cerrar', s.slice(0, 80));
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
