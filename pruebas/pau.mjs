// node pruebas/pau.mjs [materia]   Los exámenes resueltos en texto (js/pau.js y data/pau/): que se lean, que todas sus fórmulas se pinten, que cada solución esté entera, que los puntos cuadren
// y que lo que se comprueba solo se dé por bueno a sí mismo.
// Las cuentas se comprueban aparte, con python -I pruebas/pau.py
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
// cuántos pasos tiene un dibujo: casi todos los separan con « | »; las líneas del tiempo y las barras, con « ; »; otros traen los suyos
const pasosDe = s => { const t = s.split(' ')[0]; return { une: 3, cuba: 4, pila: 6, valora: 4, estampa: 4 }[t] || (/^compara filas:/.test(s) ? s.split(' | ')[0].split(' ; ').length + 1 : 0) || (/^compara col filas:/.test(s) || / \| por lados$/.test(s) ? s.split(' | ').length - 1 + (t === 'balanza' ? s.replace(/ \| por lados$/, '').split(' | ').join(' ; ').split(' ; ').length - 1 : 0) : 0) || (t === 'red' ? s.split(' | ').slice(1).join(' ; ').split(' ; ').length + 1 : 0) || s.split({ tiempo: ' ; ', barras: ' ; ', resuelve: ' => ', cadena: ' > ', galeria: ' ; ', forma: ' ; ', muda: ' > ', libros: ' ; ' }[t] || ' | ').length; };
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), w = { console, document: { documentElement: {} } }; w.window = w; w.self = w; const ctx = vm.createContext(w), run = f => vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctx, { filename: f });
['vendor/katex/katex.min.js', 'data/mat.js', 'data/cs.js', 'data/explicaciones.js', 'js/temario.js', 'js/indice.js', 'js/plot.js', 'js/pau.js', 'js/resultado.js'].forEach(run); const viejas = Object.keys(w.EXPL).length; const mal = []; let nf = 0;
for (const f of fs.readdirSync(path.join(raiz, 'data/pau')).sort()) try { run('data/pau/' + f); } catch (e) { mal.push(`${f}: ${e.message}`); }
// quien pasa de Historia a Matemáticas y vuelve: cargar las soluciones antiguas después no puede borrar las que ya estaban
{ const hay = Object.keys(w.EXPL).length; run('data/explicaciones.js'); if (Object.keys(w.EXPL).length !== hay || !w.EXPL['historia:26e.1A']) mal.push('data/explicaciones.js borra las soluciones de otras materias'); }
const P = new Map(Object.keys(w.DATA).flatMap(m => w.DATA[m].map(p => [`${m}:${p.id}`, p]))), html = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const pinta = (k, s) => { const t = String(s || ''); if ((t.match(/\$/g) || []).length % 2) mal.push(`${k}: $ sin pareja en «${t.slice(0, 60)}»`); for (const x of t.matchAll(/\$\$([^$]+)\$\$|\$([^$]+)\$/g)) { nf++; try { w.katex.renderToString(html(x[1] || x[2]), { throwOnError: true, strict: false }); } catch (e) { mal.push(`${k}: ${e.message.slice(0, 120)}`); } } };
const temas = m => new Set(w.TEMARIO[m] ? w.TEMARIO[m].blocks.flatMap(b => b.groups.flatMap(g => g.topics)) : w.INDICE[m].map(t => t[0])); let solos = 0, aps = 0;
for (const k in w.ENUN) {
  if (!P.has(k)) mal.push(`${k}: no está en data/`); pinta(k, w.ENUN[k]); const e = w.EXPL[k]; if (!e) { mal.push(`${k}: enunciado sin solución`); continue; } const T = temas(k.split(':')[0]);
  if (e.propia) { if (!e.idea) mal.push(`${k}: sin idea`); if (!e.apartados.length) mal.push(`${k}: sin pasos`); if (!e.errores.length) mal.push(`${k}: sin errores frecuentes`); e.apartados.forEach(a => { if (!a.pasos.length && !a.cor || !a.resultado && !a.rub) mal.push(`${k}: apartado ${a.label} sin pasos o sin resultado`); }); e.teoria.forEach(t => { if (!T.has(t)) mal.push(`${k}: tema que no existe, ${t}`); }); }
  const p = P.get(k), { P: pts } = w.PAU.puntos(k), L = Object.values(pts); if (p && p.n) { // los de otras materias: título, tema y puntos
    if (!p.tit) mal.push(`${k}: sin título`); if (!e.teoria.length) mal.push(`${k}: sin lección`); const malP = e.apartados.filter(a => /^[a-j]\)/.test(a.label) && !pts[a.label.slice(0, 2)]); const deLista = !L.length && e.apartados.every(a => a.rub || a.cor), sumaL = a => (a.rub || a.cor).reduce((q, x) => q + x.p, 0); if (deLista) { const t = e.apartados.reduce((q, a) => q + sumaL(a), 0); if (Math.abs(t - (p.p || 2.5)) > .02) mal.push(`${k}: las listas suman ${t}, no ${p.p || 2.5}`); } if (malP.length && !deLista) mal.push(`${k}: ${malP.map(a => a.label)} sin puntos en el enunciado`);
    const mej = w.PAU.puntos(k).mej, s = L.slice(0, mej || 99).reduce((a, b) => a + b, 0); if (L.length && Math.abs(s - (p.p || 2.5)) > .02 && !w.PAU.puntos(k).solo.size) mal.push(`${k}: los puntos suman ${s}, no ${p.p || 2.5}`);
    const n = e.esc ? pasosDe(e.esc) : 0; e.apartados.forEach(a => { const na = a.esc ? pasosDe(a.esc) : n; (a.en || []).forEach(x => { if (x !== undefined && (!e.esc || x > na)) mal.push(`${k}${a.label}: ^${x} y el dibujo tiene ${na}`); }); if ((a.rub || a.cor) && !deLista) { const r = (a.rub || a.cor).reduce((q, x) => q + x.p, 0), q = pts[(a.label.match(/^[a-j](?:\.\w)?\)/) || [''])[0]] || p.p || 2.5; if (r > q + .02 || Math.abs(r - q) > .02 && !e.apartados.some(b => b !== a && b.label.slice(0, 2) === a.label.slice(0, 2) && /^[a-j]\) \w+\)/.test(b.label))) mal.push(`${k}${a.label}: la lista suma ${r} y vale ${q}`); } });
  }
  e.apartados.forEach(a => { aps++; if (a.cor) solos++; const V = !a.rub && !a.cor && w.RES.valores(a.resultado); if (V) { solos++; for (const v of V) if (!w.RES.mira(v, w.RES.buena(v)).ok) mal.push(`${k}${a.label}: no se da por bueno a sí mismo, ${JSON.stringify(v)}`); } });
  [e.idea, ...e.errores, ...e.apartados.flatMap(a => [a.label, a.resultado, ...a.pasos])].forEach(s => pinta(k, s));
}
// lo que la hoja de respuesta reparte tiene que sumar lo que vale la pregunta, también en cada una de las opciones a) y b); y cada examen entero, 10 puntos, elegido como se elegía ese año
w.N = { norm: t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), esc: x => x }; w.PIEZAS = {}; run('js/pregunta.js');
for (const [k, p] of P) if (w.EXPL[k]) { const pts = p.p || 2.5, A = w.PREG.partes(k, pts); for (const L of w.PREG.opciones(A)) { L.mej = A.mej; const t = w.PREG.total(L); if (Math.abs(t - pts) > .011) mal.push(`${k}: la hoja reparte ${t} y vale ${pts}`); } }
{ const X = new Map(), s = L => L.reduce((a, p) => a + (p.p || 2.5), 0); for (const m in w.DATA) for (const p of w.DATA[m]) if (w.ENUN[`${m}:${p.id}`]) { const k = `${m} ${p.x}`; if (!X.has(k)) X.set(k, []); X.get(k).push(p); }
  for (const [k, L] of X) { const [m, y] = [k.split(' ')[0], L[0].y], libre = (m === 'mat' || m === 'cs') && y > 2019 && y < 2025, ops = [...new Set(L.map(p => p.o).filter(Boolean))]; let v;
    if (libre) { const n = m === 'mat' ? 4 : 5; v = [s(L) / L.length * n]; if (L.length !== 2 * n || new Set(L.map(p => p.p || 2.5)).size > 1) mal.push(`${k}: ${L.length} preguntas para elegir ${n}`); }
    else if (m === 'mat' && y === 2025) { const B = {}; L.forEach(p => { B[p.b] = p.p || 2.5; }); v = [Object.values(B).reduce((a, x) => a + x, 0)]; }
    else if (ops.length > 1) v = ops.map(o => s(L.filter(p => !p.o || p.o === o)));
    else { const G = {}; L.forEach(p => { G[p.n ? p.n.replace(/[A-Z]$/, '') : p.id] = (p.p || 2.5) * (p.el || 1); }); v = [Object.values(G).reduce((a, x) => a + x, 0)]; }
    if (v.some(x => Math.abs(x - (/Valencia/.test(k) ? 30 : 10)) > .02)) mal.push(`${k}: el examen suma ${v.join(' y ')}`); } }
// una cursiva o una negrita mal cerrada enseña su asterisco; «*una llamada muy telefónica», en Lengua, es una frase mal hecha a propósito
for (const k in w.EXPL) { const e = w.EXPL[k], T = [w.ENUN[k], e.idea, ...e.errores, ...e.apartados.flatMap(a => [...a.pasos, a.resultado])].filter(Boolean).map(x => String(x).replace(/\$\$?[^$]+\$\$?/g, '')), x = T.find(t => /\*(?![a-záéíóúñ])|\w\*/i.test(t)); if (x) mal.push(`${k}: asterisco suelto en «${x.match(/.{0,30}\*.{0,20}/)[0]}»`); }
for (const k in w.EXPL) if (/musat/i.test(JSON.stringify(w.EXPL[k]))) mal.push(`${k}: cita una resolución ajena`);
// un icono que no está en js/iconos.js sale como un círculo vacío
run('js/iconos.js'); for (const f of fs.readdirSync(path.join(raiz, 'data/pau'))) for (const l of fs.readFileSync(path.join(raiz, 'data/pau', f), 'utf8').split('\n')) if (l[0] === '%') { const I = [...l.matchAll(/\bico (?:[a-z]\w* )?[-\d.]+ [-\d.]+ [\d.]+ \S+ ([a-z][a-z0-9-]*)/g), ...l.matchAll(/\[([a-z][a-z0-9-]+)\]/g), ...(/ teatro /.test(l) ? l.matchAll(/ o [\d.]+ [\d.]+ ([a-z][a-z0-9-]*) /g) : [])]; for (const m of I) if (!w.ICONOS[m[1]]) mal.push(`${f}: icono sin generar, ${m[1]}, en «${l.slice(0, 60)}»`); }
/* Las redacciones modelo tienen que caber en las palabras que pide su examen. */
const PIDE = [/(\d{3})(?: and | et | und | a |-| e le )(\d{3}) (?:words|mots|Wörter|palavras|palabras|parole)/], cuenta = s => s.replace(/[*—–]/g, ' ').split(/\s+/).filter(x => /[\p{L}\d]/u.test(x)).length; let red = 0;
for (const m of ['ingles', 'frances', 'aleman', 'italiano', 'portugues']) {
  const t = fs.readFileSync(path.join(raiz, `data/pau/${m}.js`), 'utf8').replace(/\r/g, '').replace(/ \^\d+(?=\n)/g, '');
  for (const b of t.split(/\n(?=# )/)) { const r = b.match(PIDE[0]); if (!r || !/^# \w+ \| 3 /.test(b)) continue; red++;
    const s = b.split('\n').map(l => l.match(/^- (?:\*\*[^*]+\*\* )?\*([^*].*)\*\s*$/)).filter(Boolean).reduce((a, k) => a + cuenta(k[1]), 0);
    if (s < +r[1] || s > +r[2]) mal.push(`${m} ${b.slice(0, 60).split('\n')[0]}: la redacción tiene ${s} palabras y piden de ${r[1]} a ${r[2]}`); }
}
if (red < 20) mal.push(`solo ${red} redacciones con su número de palabras`);
const n = Object.keys(w.ENUN).length; mal.slice(0, 60).forEach(x => console.log('MAL', x)); console.log(`${n} de ${P.size} problemas con enunciado y solución propios, ${nf} fórmulas (${viejas} explicaciones de antes); ${solos} de ${aps} apartados se comprueban solos`); console.log(mal.length ? `${mal.length} fallos` : 'BIEN'); process.exit(mal.length ? 1 : 0);
