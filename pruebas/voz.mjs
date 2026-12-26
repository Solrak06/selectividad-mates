// La fórmula dicha con palabras (js/sesion.js, «hablado»): la lee la voz de Míralo y es el nombre de los botones con fórmula. Que no quede ni una orden de TeX sin traducir
// node pruebas/voz.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const t = fs.readFileSync('js/sesion.js', 'utf8'), h = new Function(t.slice(t.indexOf('  const DICE ='), t.indexOf('  const calla = ()')) + ';return hablado')();
const DICHO = [
  ['$\\lim_{x\\to0}\\frac{\\sin x}{x}=1$', 'límite cuando x tiende a 0 de seno de x partido por x igual a 1'],
  ['$\\int_0^2 x^2\\,dx$', 'integral entre 0 y 2 de x al cuadrado dx'], ['$\\left[x^3\\right]_0^2$', '[x al cubo] entre 0 y 2'],
  ['$v=\\sqrt{\\frac{GM}{r}}$', 'v igual a raíz de GM partido por r'], ["$f'(x)=3x^2-1$", 'f prima (x) igual a 3x al cuadrado menos 1'], ['$f^{-1}(x)$', 'f inversa (x)'], ['$A^t$', 'A traspuesta'],
  ['$\\mathrm{SO_4^{2-}}$', 'SO 4 2 menos'], ['$\\mathrm{N_2+3H_2\\rightleftharpoons2NH_3}$', 'N 2 más 3H 2 en equilibrio con 2NH 3'], ['$\\text{CO}_2$', 'CO 2'],
  ['$P(A\\mid B)$', 'P(A condicionado a B)'], ['$\\overline A\\cap B$', 'A barra intersección B'], ['$90^\\circ$', '90 grados'], ['$\\displaystyle\\sum F=ma$', 'suma de F igual a ma'],
  ['$\\begin{cases}x+y=1\\\\x-y=3\\end{cases}$', 'x más y igual a 1; x menos y igual a 3'], ['$\\begin{pmatrix}1&2\\\\3&0\\end{pmatrix}$', 'fila 1: 1, 2; fila 2: 3, 0'],
];
let n = 0, mal = 0; const di = (...x) => { if (mal++ < 20) console.log(...x); };
for (const [x, b] of DICHO) { const r = h(x).replace(/ ?([[\]]) ?/g, (_, c) => c === '[' ? '[' : '] ').trim(); if (r !== b) di('DICE MAL', x, '→', r, '| debía:', b); }
const lee = (d, vale) => { for (const f of fs.readdirSync(d)) if (f.endsWith('.js') && vale(f)) for (const m of fs.readFileSync(path.join(d, f), 'utf8').matchAll(/\$[^$\n`]+\$/g)) { if (m[0].startsWith('$]')) continue; /* es una expresión regular, no una fórmula */ n++; const r = h(m[0]); if (/[\\{}^_$]|undefined|displaystyle|mathrm|frac\b/.test(r)) di('SIN TRADUCIR', d + '/' + f, m[0], '→', r); } };
for (const d of ['js/temas', 'js/ejercicios', 'js/fondo', 'data/formulas', 'data/pau']) lee(d, f => !/^gen/.test(f)); lee('js/temario', f => /sesiones/.test(f));
console.log(`${n} fórmulas dichas, ${DICHO.length} frases comprobadas`); console.log(mal ? `MAL: ${mal}` : 'BIEN'); process.exit(mal ? 1 : 0);
