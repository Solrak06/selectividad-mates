// node pruebas/calculo.mjs
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'; import vm from 'vm';
const dir = path.dirname(fileURLToPath(import.meta.url));
const m = { exports: {} }; vm.runInThisContext(`(function(module){${fs.readFileSync(path.join(dir, '../js/calculo.js'), 'utf8')}\n})`)(m); const C = m.exports;
let ok = 0, mal = 0; const t = (n, a, b) => { if (JSON.stringify(a) === JSON.stringify(b)) ok++; else { mal++; console.log('✗', n, '\n   sale  ', a, '\n   espero', b); } };
const cerca = (n, a, b, e = 1e-6) => { if (Math.abs(a - b) <= e) ok++; else { mal++; console.log('✗', n, a, '≠', b); } };

// Derivadas: se comparan con la derivada numérica en varios puntos
for (const f of ['x^3-3x', '(x^2-1)/(x-2)', 'x e^(-x)', 'ln(x^2+1)', 'sen(2x)', 'e^x/x', 'sqrt(x+4)', 'x^2 ln x', 'cos(x)^3', 'tg x', 'x^x', '3^x', '1/(x^2+1)', 'arctg(3x)', '(2x+1)^5', 'ln(sen x)', 'x·cos x·e^x', '√(x²+1)', '(x+1)/e^x', '5', '2x/3', 'sen²(x)', 'ln((x+1)/(x+2))', 'e^(x²)', 'x^2 e^x sen x', '(ln x)/x', 'arcsen(x/9)', '|x|']) {
  const { f: g, r } = C.derivada(f); let peor = 0; for (const x of [.4, 1.3, 2.7, 3.1]) { const h = 1e-5, n = (C.val(g, { x: x + h }) - C.val(g, { x: x - h })) / (2 * h), v = C.val(r, { x }); if (isFinite(n)) peor = Math.max(peor, Math.abs(n - v) / (1 + Math.abs(n))); } cerca('derivada ' + f, peor, 0, 1e-5);
  const s = C.tex(r); if (/undefined|NaN|\[object/.test(s)) { mal++; console.log('✗ tex', f, s); }
}
t('tex 1', C.derivada('x^3-3x').tex, '3x^{2}-3'); t('tex 2', C.derivada('x e^(-x)').tex, '\\left(1-x\\right)e^{-x}');
console.log('muestras:', ['(x^2-1)/(x-2)', 'ln(x^2+1)', 'sqrt(x+4)', 'e^x/x', 'x^2 ln x', 'sen(2x)', '(ln x)/x', 'tg x', '1/x'].map(f => f + ' → ' + C.derivada(f).tex).join('\n   '));

// Integrales: la función ya comprueba derivando; aquí se exige que encuentre la primitiva
const pr = ['x^3-3x', 'x e^x', 'x^2 e^(-x)', 'ln x', 'x ln x', 'sen(3x)', 'x cos x', '1/x', '1/(2x+3)', '1/(x^2-1)', '(3x+1)/(x^2-5x+6)', '1/(x^2+1)', '(x+1)/(x^2+4)', 'x/(x^2+1)', 'x e^(x^2)', 'cos x sen²x', '(ln x)/x', 'x^3/(x^2-1)', 'e^(2x+1)', 'sqrt(x)', '1/x^2', '(2x+1)^4', 'x sqrt(x^2+1)', '1/(x^2-2x+1)', 'e^x/(1+e^x)', '3^x', 'x^2 sen x', 'tg x', '1/cos(x)^2', '(x^2+1)/x', 'sen(x) e^(cos x)'];
for (const f of pr) { const r = C.integral(f); if (r.G) ok++; else { mal++; console.log('✗ sin primitiva', f); } if (r.tex && /undefined|NaN/.test(r.tex)) { mal++; console.log('✗ tex', f, r.tex); } }
console.log('muestras:', ['x e^x', '1/(x^2-1)', 'x/(x^2+1)', '(x+1)/(x^2+4)', 'x ln x', 'x sqrt(x^2+1)'].map(f => f + ' → ' + C.integral(f).tex).join('\n   '));
t('definida', C.integral('x^2-x^3', 0, 1).exacto, '\\frac{1}{12}'); cerca('definida e', C.integral('e^x', 0, 1).valor, Math.E - 1, 1e-9); cerca('definida pi', C.integral('sen x', '0', 'pi').valor, 2, 1e-9);

// Ecuaciones
const R = s => C.ecuacion(s).r.map(x => +x.v.toFixed(6)); t('2º', R('x^2-5x+6=0'), [2, 3]); t('3º', R('x^3-6x^2+11x-6=0'), [1, 2, 3]); t('1º', R('2x+3=7'), [2]); t('sin real', R('x^2+1=0'), []); t('raíz', C.ecuacion('x^2-2=0').r.map(x => x.t), ['-\\sqrt{2}', '\\sqrt{2}']); t('exp', R('e^x=1'), [0]); t('bicuadrada', R('x^4-5x^2+4=0'), [-2, -1, 1, 2]); t('x fuera', R('x^3-3x=0').length, 3); t('cos', R('cos(x)=2'), []);

// Matrices y sistemas
const A = C.matriz('1 2 3; 0 1 4; 5 6 0'); t('det', C.det(A), { n: 1, d: 1 }); t('inversa', C.inversa(A).map(f => f.map(C.qv)), [[-24, 18, 5], [20, -15, -4], [-5, 4, 1]]); t('rango', C.rango(C.matriz('[[1,2],[2,4]]')), 1); t('singular', C.inversa(C.matriz('1 2;2 4')), null);
let s = C.sistema(['x+y=3', 'x-y=1']); t('scd', [s.tipo, s.sol], ['SCD', [['x', '2'], ['y', '1']]]); s = C.sistema(['x+y+z=1', 'x-y=0']); t('sci', [s.tipo, s.sol], ['SCI', [['x', '\\frac{1}{2}-\\frac{1}{2}\\lambda'], ['y', '\\frac{1}{2}-\\frac{1}{2}\\lambda'], ['z', '\\lambda']]]); t('si', C.sistema(['x+y=1', 'x+y=2']).tipo, 'SI');

// Química
cerca('H2SO4', C.masaMolar('H2SO4').M, 98.07, .02); cerca('Ca(OH)2', C.masaMolar('Ca(OH)2').M, 74.09, .02); cerca('CuSO4·5H2O', C.masaMolar('CuSO4·5H2O').M, 249.68, .05); cerca('subíndices', C.masaMolar('C₆H₁₂O₆').M, 180.16, .02);
t('propano', C.ajusta('C3H8 + O2 -> CO2 + H2O').c, [1, 5, 3, 4]); t('hierro', C.ajusta('Fe2O3 + CO → Fe + CO2').c, [1, 3, 2, 3]); t('permanganato', C.ajusta('KMnO4 + HCl -> KCl + MnCl2 + H2O + Cl2').c, [2, 16, 2, 2, 8, 5]);
cerca('pH HCl', C.pH('HCl', .01).pH, 2); cerca('pH acético', C.pH('CH3COOH', .1).pH, 2.87, .01); cerca('pH NaOH', C.pH('NaOH', .1).pH, 13); cerca('pH NH3', C.pH('NH3', .1).pH, 11.13, .01);

// Nota: 0,6 · bachillerato + 0,4 · PAU, y hasta dos materias aprobadas con su ponderación
let n = C.nota(8, 7, [{ nota: 9, peso: .2 }, { nota: 8, peso: .2 }, { nota: 4, peso: .2 }]); cerca('acceso', n.acceso, 7.6); cerca('admisión', n.admision, 11); t('mínimo 4', C.nota(9, 3.9).valida, false); cerca('necesito', C.necesito(8, 11, 3.4), 7);
for (const e of ['x+', '2**', 'hola', '(x', '']) { let f = false; try { C.lee(e); } catch (x) { f = true; } t('rechaza «' + e + '»', f, true); }
console.log(`${ok} bien, ${mal} mal`); process.exit(mal ? 1 : 0);
