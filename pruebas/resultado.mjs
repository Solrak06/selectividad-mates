// node pruebas/resultado.mjs   Lo que se escribe en una respuesta con número (js/resultado.js): las maneras en que lo escribe un alumno y la pista de cada fallo.
// Que cada solución se dé por buena a sí misma lo mira pruebas/pau.mjs.
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), w = { console, document: { documentElement: {} } }; w.window = w; w.self = w; const ctx = vm.createContext(w);
['js/plot.js', 'js/resultado.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctx, { filename: f }));
let ok = 0, mal = 0; const R = w.RES, bien = (v, ...L) => L.forEach(t => { if (R.compara([].concat(v), t).ok) ok++; else { mal++; console.log(`✗ «${t}» tendría que valer por ${v}: ${R.compara([].concat(v), t).h}`); } }), pista = (v, t, re) => { const r = R.compara([].concat(v), t); if (!r.ok && re.test(r.h)) ok++; else { mal++; console.log(`✗ «${t}» por ${v}: ${r.ok ? 'lo da por bueno' : r.h}`); } };
bien(.5, "0'5", '0’5', '0´5', '0,5', '0.5', '1/2', ' 0,50 ', ',5', '50/100', 'x = 0,5', 'x=1/2', '0,5 m', '0,5 m/s');
bien(.125, '0.125', '0,125', '1/8'); bien(1.125, '1.125', '1,125'); bien(15000, '15.000', '15000', '15 000', '15.000 €', '1,5·10^4');
bien(-2, '-2', '−2', '- 2', '-2,0', '–2', '-4/2');
bien(1234.5, '1234,5', '1.234,5', '1 234,5', '1234.5');
bien(1500, '1500', '1.500', '1 500', '1,5·10^3', '1,5x10^3', '1,5 × 10³', '1.5e3', '1500 N', '1500 euros');
bien(6.02e23, '6,02·10^23', '6,02 · 10²³', '6.02x10^23', '6,02e23', '6,02*10^23', '6,02 10^23');
bien(3e-7, '3·10^-7', '3·10^(-7)', '3·10⁻⁷', '3 x 10^-7 m', '3e-7', '0,0000003');
bien(Math.sqrt(3), '√3', 'raiz de 3', 'raíz(3)', 'raíz de 3', 'sqrt(3)', '1,73', '1,732', '√(3)');
bien(2 * Math.sqrt(3), '2√3', '2·√3', '2 raíz de 3', '2 √3', '3,46'); bien(Math.sqrt(3) / 2, '√3/2', '(√3)/2', '0,866');
bien(Math.log(2), 'ln 2', 'ln2', 'ln(2)', '0,693'); bien(Math.PI / 3, 'π/3', 'pi/3', '1,047'); bien(2 * Math.PI, '2π', '2 π', '2 pi', '2pi', '6,28'); bien(2 * Math.log(2), '2 ln 2', '2ln2'); bien(9.8, 'g = 9,8 m/s²', '9,8 m/s²', '9,8 m·s⁻²', '9,8 N/kg'); bien(5, 'x₁ = 5', 'P(A) = 5');
bien(37, '37%', '37 %', '37º', '37 ºC', '37 °C'); bien([1, -2, 3], '(1,-2,3)', '1; -2; 3', '(1, -2, 3)', '1, -2, 3', '1 -2 3'); bien([.5, 2], '0,5; 2', '1/2 ; 2', '(0,5 ; 2)', '0,5 y 2', 'x = 0,5; y = 2', 'x=0,5 y y=2');
pista(-2, '2', /signo/); pista(3, '0,003', /1000|1\.000/); pista(4, '0,25', /al revés/); pista(9, '3', /raíz de más/); pista(3, '9', /Falta la raíz/); pista(5, '10', /doble/); pista(10, '5', /mitad/); pista(.3, '0,7', /contrario|lo contrario/); pista(100, '97', /cerca/); pista(7, 'no sé', /Escribe solo/); pista([1, 2, 3], '1;2', /3 números/); pista([1, 2, 3], '1;2;4', /Coinciden 2 de 3/); pista(8, '3', /No coincide/);
// lo mismo en las lecciones, que leen el número por su cuenta (js/sesion.js)
{ const s = fs.readFileSync(path.join(raiz, 'js/sesion.js'), 'utf8'), linea = n => s.split('\n').find(l => l.trim().startsWith(`const ${n} = `)), { numero, cerca } = new Function(`${linea('cerca')}\n${linea('numero')}\nreturn { numero, cerca };`)();
  for (const [n, ...L] of [[.5, '0,5', '1/2', 'x = 0,5', '0.5'], [15000, '15.000', '15000', '15 000', '15.000 €'], [.375, '0,375', '0.375', '3/8'], [8, '8', '8 cm', '8cm', '8 cm²'], [-3, '-3', '−3', '–3', 'x=-3'], [20, '20 %', '20%'], [1.125, '1.125', '1,125'], [30, '30º', '30 °'], [1300, '1.300 kcal']]) for (const t of L) if (cerca(numero(t, n), n)) ok++; else { mal++; console.log(`✗ lección: «${t}» tendría que valer por ${n}, y sale ${numero(t, n)}`); }
  // y las de palabra: un artículo de más vale; una letra cambiada, no, pero se avisa
  const { escrito, pelada, unaLetra } = new Function('N', `${linea('escrito')}\n${linea('pelada')}\nreturn { escrito, pelada, unaLetra };`)({ norm: x => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') }), vale = (h, t) => escrito(h) === escrito(t) || escrito(h) === pelada(t);
  for (const [h, t, v, c] of [['mitosis', 'la mitosis', 1], ['mitosis', 'Mitosis.', 1], ['hipóstila', 'hipostila', 1], ['de', 'de', 1], ['la', 'la', 1], ['nitrato', 'nitrito', 0, 1], ['clorofila', 'clorofilla', 0, 1], ['mitosis', 'meiosis', 0, 0], ['sino', 'si no', 0, 0]]) if (vale(h, t) === !!v && (v || unaLetra(escrito(h), pelada(t)) === !!c)) ok++; else { mal++; console.log(`✗ hueco: «${t}» por «${h}»`); }
  for (const t of ['no sé', '', '1/', 'a']) if (isNaN(numero(t, 3))) ok++; else { mal++; console.log(`✗ lección: «${t}» no es un número`); } }
console.log(`${ok} bien, ${mal} mal`); process.exit(mal ? 1 : 0);
