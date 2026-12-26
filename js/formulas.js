/* El formulario: lee data/formulas/<materia>.js, busca una fórmula por su nombre, despeja cualquier letra y calcula. Sin DOM: lo usan formulario.js (lo que se ve), cerebro.js y las pruebas.

     FORMULAS('fisica', String.raw`
       ## Bloque
       # id | Nombre; cómo más se pide; otra manera | id de la lección
       $ fórmula en TeX                        una línea por renglón
       | en palabras                           para una estructura de un idioma o una regla sin símbolos; admite *cursiva* y **negrita**
       || caso | singular | plural             una tabla: las líneas seguidas son sus filas, y la primera, la cabecera
       = F=m*a                                 la misma, para calcular: + - * / ^, sqrt, sin, cos, tan (en grados), ln, log, exp y pi. Las letras, sin barras ni guiones: \Delta V → DeltaV, E_p → Ep
       - F = qué es [unidad] ; m = masa [kg] ; G = constante [N·m²/kg²] 6.67e-11          con un número detrás, ya viene puesta
       > cuándo se usa, o en qué se falla
       ~ condición & condición                 cuándo hace falta en un ejercicio (varias líneas: basta con una). Cada condición es una expresión regular sobre el texto en minúsculas y sin tildes;
                                               «e:», solo en el enunciado; «s:», solo en la solución; «t:», que el problema toque una de esas lecciones; «!» delante, que no salga; «2x2» y «3x3», una matriz de ese tamaño
       ~~ condición                            la que se usa en vez de las de arriba cuando solo hay enunciado: los exámenes en PDF de Matemáticas
     `);

   FORMULA.de(m): bloques [{ n, l }] de una materia · hacen({ e, s, t }, m): las que necesita un ejercicio · busca(texto, m) · despeja(f, letra) · calcula(f, datos, letra) */
(function (raiz) {
  'use strict';
  const D = {}, POR = {}, norm = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const letra = s => s.replace(/\\varepsilon/g, 'epsilon').replace(/\\(?:text|bar|overline|vec|hat)\b/g, '').replace(/[\\{}_\s,^]/g, '');
  const NUM = '(?:(?!&|\\\\\\\\|\\\\end).)*', fila = k => Array(k).fill(NUM).join('&'), MATRIZ = { '«2x2»': `(?:p|v)matrix\\}${fila(2)}\\\\\\\\${fila(2)}\\\\end`, '«3x3»': `(?:p|v)matrix\\}${fila(3)}\\\\\\\\${fila(3)}\\\\\\\\${fila(3)}\\\\end` };
  function condicion(c) {
    return c.split(' & ').map(x => { const no = x[0] === '!'; if (no) x = x.slice(1); return { no, o: x.split(/\|(?=[est]:|«)/).map(y => { const k = (y.match(/^([est]):/) || [])[1]; if (k) y = y.slice(2); return k === 't' ? { k, t: y.split(',') } : { k, r: new RegExp(y.replace(/«[23]x[23]»/g, z => MATRIZ[z])) }; }) }; });
  }
  raiz.FORMULAS = (m, txt) => {
    const M = D[m] = D[m] || []; let b = M[M.length - 1], f = null;
    txt.split('\n').forEach(cr => {
      const l = cr.trim(); let x; if (!l) return;
      if (l.startsWith('## ')) { M.push(b = { n: l.slice(3), l: [] }); return; }
      if (l.startsWith('# ')) { const [id, n, t] = l.slice(2).split(' | ').map(s => s.trim()); if (!t) throw new Error(`Formulario de ${m}: falta la lección en «${l}»`); const N = n.split(/;\s*/); b.l.push(f = { id, m, t, n: N[0], alias: N.map(norm), tex: [], eq: '', s: [], para: '', c: [], sola: [], txt: [] }); POR[`${m}:${id}`] = f; return; }
      if (l.startsWith('$ ')) f.tex.push(l.slice(2)); else if (l.startsWith('||')) { const k = f.txt.length - 1; if (k >= 0 && f.txt[k].startsWith('||')) f.txt[k] += '\n' + l; else f.txt.push(l); } else if (l.startsWith('| ')) f.txt.push(l.slice(2)); else if (l.startsWith('= ')) f.eq = l.slice(2); else if (l.startsWith('> ')) f.para = l.slice(2); else if (l.startsWith('~ ')) f.c.push(l.slice(2)); else if (l.startsWith('~~ ')) f.sola.push(l.slice(3)); /* f.x2 */
      else if (l.startsWith('- ')) l.slice(2).split(' ; ').forEach(s => { if (!(x = s.match(/^(.+?) = (.+?)(?: \[([^\]]+)\])?(?: (-?[\d.]+(?:e-?\d+)?))?$/))) throw new Error(`Formulario de ${m}: no se entiende «${s}»`); f.s.push({ x: x[1].trim(), v: letra(x[1]), q: x[2], u: x[3] || '', d: x[4] === undefined ? null : +x[4] }); });
      else throw new Error(`Formulario de ${m}: no se entiende «${l.slice(0, 80)}»`);
    });
  };

  // CCSS lleva también las de Matemáticas II que son de sus lecciones
  const deCS = () => { const T = raiz.TEMARIO && TEMARIO.cs ? new Set(TEMARIO.cs.blocks.flatMap(b => b.groups.flatMap(g => g.topics))) : null; return (D.mat || []).map(b => ({ n: b.n, l: b.l.filter(f => !T || T.has(f.t)) })).filter(b => b.l.length); };
  const de = m => m === 'cs' ? (B => { const p = (D.cs || []), i = B.findIndex(b => /^Vectores|^Límites/.test(b.n)); return [...B.slice(0, i), ...p.slice(0, 1), ...B.slice(i), ...p.slice(1)]; })(deCS()) : D[m] || [];
  const todas = m => de(m).flatMap(b => b.l);

  /* ---------- lo que necesita un ejercicio ---------- */
  const cumple = (f, x) => { if (!f.r) { f.r = f.c.map(condicion); f.rs = f.sola.map(condicion); } return (!x.s && f.rs.length ? f.rs : f.r).some(C => C.every(c => c.no !== c.o.some(o => o.k === 't' ? o.t.some(t => x.t.includes(t)) : o.r.test(o.k === 'e' ? x.e : o.k === 's' ? x.s : x.todo)))); };
  const prepara = x => { const e = norm(x.e), s = norm(x.s || ''); return { e, s, todo: e + ' ' + s, t: x.t || [] }; };
  const hacen = (x, m) => { const y = prepara(x); return todas(m).filter(f => f.c.length && cumple(f, y)); };
  // las de un problema de Matemáticas, apartado por apartado: [{ n: 'a)', l: [fórmulas] }]. h: su enunciado (ENUN); e: su solución (EXPL)
  const llano = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  function problema(h, e, m) {
    const P = {}, comun = llano(String(h).replace(/<div class="ap[^"]*"><b>([^<]+)<\/b><p>([\s\S]*?)<\/p><\/div>/g, (_, n, t) => { P[n] = t; return ' '; })), t = e.teoria || [], A = e.apartados || [], idea = llano(e.idea);
    const L = A.map(a => { const n = llano(a.label).trim(), madre = n.replace(/\.\w+\)$/, ')'); return { n, l: hacen({ e: `${comun} ${madre !== n ? llano(P[madre]) : ''} ${llano(P[n])}`, s: llano([...(a.pasos || []), a.resultado].join(' ')) + (A.length === 1 ? ' ' + idea : ''), t }, m) }; });
    return L.filter(x => x.l.length);
  }

  /* ---------- un examen entero, por preguntas ---------- */
  // t: su texto, con un salto por renglón o en párrafos <p>. Lo que va antes de la primera pregunta son instrucciones
  const MAY = '[(¿A-ZÁÉÍÓÚÑÀÈÒÜ«"“]', CABE = [ // cómo empieza una pregunta: [expresión, lo que se saca]
    [/^\s*(?:opci[oó]n?\s+[AB]\s*[.:-]?\s*)?(pregunta|cuesti[oó]n|problema|ejercicio|quest[aã]o|q[uü]esti[oó]|exercici|exercicio)\s*(?:n[.ºo°]*\s*)?(?:([A-D])[\s.-]*)?(\d{1,2})(?:[\s.-]*([A-D])(?![\wáéíóúàèò])|([.]\d)(?!\d))?\s*[.:\-–)ªº]*/i, m => ({ w: m[1].toLowerCase(), n: (m[2] || '') + m[3] + (m[4] || m[5] || '') })],
    [/^\s*opci[oó]n?\s+(\d)\s?([AB])\b/i, m => ({ n: m[1] + m[2] })], [/^\s*opci[oó]n?\s+[uú]nica\b/i, () => ({ n: '1' })],
    [/^\s*secci[oó]n?\s+(I{1,3}|IV|VI{0,3})\b/, m => ({ n: String(['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'].indexOf(m[1]) + 1) })],
    [new RegExp(`^\\s*([A-EP])\\s?[.-]?\\s?(\\d{1,2})\\s*([.\\-–):ªº]*)\\s+(?=${MAY}|[a-d]\\))`), m => ({ n: m[1].replace(/[PE]/, '') + m[2] })],
    [new RegExp(`^\\s*(\\d{1,2})(?:\\s?([A-D])(?![\\wáéíóú])|([.]\\d)(?!\\d))?\\s*([.\\-–)ªº]+)\\s*(?=${MAY}|[a-d]\\)|\\s*$)`), m => ({ n: m[1] + (m[2] || m[3] || ''), e: m[3] || m[2] ? '' : m[4].replace(/[^.)-]/g, '') || m[4] })], [new RegExp(`^\\s*(\\d{1,2})\\s?([A-D])\\s+(?=${MAY}|[a-d]\\))`), m => ({ n: m[1] + m[2] })]
  ], BLO = /^\s*(?:bloque?|bloc)\s+(\d|I{1,3}V?|IV)\b/i;
  const OPC = /^\s*(?:opci[oó]n?|proposta|propuesta|repertorio)\s+([AB])\b/i, FIN = /^\s*(?:criterios?|criteris|soluci[oó]n(?:es|s|ario)?\b|especificaciones|crit[eè]rios)(?:\s+(?:espec[ií]fic\w+|generales?|de|d[’'])\b.*)?\s*[.:]?\s*$/i;
  // cada pregunta con su número. Las opciones de dentro («Opción A» tras «Pregunta 1») son 1A y 1B; si el examen entero va por opciones, también se dice cuál
  // en algunos PDF la tilde va suelta («funci ́on»); se pega a su letra, y si era el principio de una palabra se deja el espacio
  const sana = t => t.replace(/ ?[\u0300\u0301\u0303\u0308] ?(?=(?:area|angul|arbol|algebra|unic|ultim|exit|optim|indic|orden|esfer))/gi, ' ').replace(/ ?[\u0300\u0301\u0303\u0308]\s?/g, '').replace(/ı/g, 'i');
  function trozos(t) {
    const L = llano(sana(String(t).normalize('NFKC')).replace(/<\/p>\s*<p>/g, '\n')).replace(/\u00ad\n?/g, '').split(/\n+/), corre = conB => {
      const R = [], V = new Map(); let a = null, opc = '', madre = '', estilo = null; const abre = (n, w, resto) => { a = { n, n0: n, t: resto }; V.set(n, w); R.push(a); madre = w; };
      for (const l of L) {
        if (FIN.test(l) && R.length > 2) break; let h = null, m = null; for (const [r, f] of CABE) if ((m = l.match(r))) { h = f(m); break; } if (!h && conB && (m = l.match(BLO))) h = { n: m[1] };
        const o = !h && l.match(OPC); if (o) { const x = o[1].toUpperCase(); if (a && /pregunt/.test(madre)) { const n = a.n0 + x, n0 = a.n0; if (V.has(n)) break; abre(n, madre, l.slice(o[0].length)); a.n0 = n0; } else { opc = x; estilo = null; } continue; }
        if (h && h.e) { if (estilo === null) estilo = h.e; else if (estilo !== h.e) h = null; } // «5) Clorato de potasio», dentro de un examen que numera «1.-», no es la pregunta 5
        if (h) { let n = h.n.replace(/\s/g, '').toUpperCase(); const w = h.w || ''; if (+(n.match(/\d+/) || [0])[0] < 16) { if (opc && /^\d/.test(n) && !/[A-D]$/.test(n)) n = opc + n; if (V.has(n) && w && V.get(n) && V.get(n) !== w) n += '_' + w; if (V.has(n)) { if (R.length > 2) break; continue; } abre(n, w, l.slice(m[0].length)); continue; } }
        if (/^\s*(?:BLOQUE?|Bloque?|BLOC|Bloc)\s+[A-Z0-9]/.test(l)) { a = null; continue; } // el título del bloque siguiente no es de esta pregunta
        if (a) a.t += '\n' + l;
      } return R.filter(x => x.t.replace(/\s+/g, ' ').length > 60);
    }; const R = corre(false); return R.length > 1 ? R : corre(true);
  }
  // los exámenes en catalán, valenciano o gallego: las palabras que miran las condiciones, en castellano
  const LENGUAS = [[/\bcamps?\b/g, 'campo'], [/gravitatori\b/g, 'gravitatorio'], [/\borbita(l)?s?\b/g, 'orbita$1'], [/sat[eè]l·?lits?\b/g, 'satelite'], [/carregu?e?s?\b/g, 'carga'], [/\bones?\b(?= (?:que|harm|trans|son|es|elec|mec))/g, 'onda'], [/longitud d['’]ona/g, 'longitud de onda'], [/\bona\b/g, 'onda'], [/harmonic/g, 'armonico'], [/moviment/g, 'movimiento'], [/molla\b/g, 'muelle'], [/corda\b/g, 'cuerda'], [/frequencia/g, 'frecuencia'], [/velocitat/g, 'velocidad'], [/acceleracio/g, 'aceleracion'], [/forca\b|força\b/g, 'fuerza'], [/energia mecanica/g, 'energia mecanica'], [/treball/g, 'trabajo'], [/conductors?\b/g, 'conductor'], [/\bfils?\b/g, 'hilo'], [/paral·?lels?/g, 'paralelo'], [/espires?\b/g, 'espira'], [/flux/g, 'flujo'], [/magnetic\b/g, 'magnetico'], [/electric\b/g, 'electrico'], [/refraccio/g, 'refraccion'], [/lents?\b/g, 'lente'], [/miralls?\b/g, 'espejo'], [/imatge/g, 'imagen'], [/fotoelectric\b/g, 'fotoelectrico'], [/llindar/g, 'umbral'], [/desintegracio/g, 'desintegracion'], [/radioactiv/g, 'radiactiv'], [/nuclis?\b/g, 'nucleo'], [/massa\b/g, 'masa'], [/masses\b/g, 'masas'], [/pressio/g, 'presion'], [/concentracio/g, 'concentracion'], [/dissolucio/g, 'disolucion'], [/solubilitat/g, 'solubilidad'], [/equilibri\b/g, 'equilibrio'], [/dissociacio/g, 'disociacion'], [/\bacids?\b/g, 'acido'], [/feble/g, 'debil'], [/oxidacio/g, 'oxidacion'], [/reduccio/g, 'reduccion'], [/(?<=potencial(?:s)? )(?:estandard|normal)/g, 'estandar'], [/entalpies\b/g, 'entalpias'], [/formacio/g, 'formacion'], [/combustio/g, 'combustion'], [/reaccio\b/g, 'reaccion'], [/espontani\w*|espontania/g, 'espontanea'], [/traccio/g, 'traccion'], [/esforc/g, 'esfuerzo'], [/biga\b/g, 'viga'], [/rendiment/g, 'rendimiento'], [/altern\b/g, 'alterna'], [/llindar de rendibilitat|punt mort/g, 'umbral'], [/costos?\b/g, 'coste'], [/costes? fixos?/g, 'costes fijos'], [/beneficis?\b/g, 'beneficio'], [/rendibilitat/g, 'rentabilidad'], [/productivitat/g, 'productividad'], [/actiu\b/g, 'activo'], [/fons de maniobra/g, 'fondo de maniobra'], [/periode/g, 'periodo'], [/inversio\b/g, 'inversion'], [/pes\b/g, 'peso'], [/raigs?\b/g, 'rayo'], [/equacions/g, 'ecuaciones'], [/ecuacions/g, 'ecuaciones'], [/matriu\b/g, 'matriz'], [/matrius\b/g, 'matrices'], [/funcio\b/g, 'funcion'], [/funcions\b/g, 'funciones'], [/asimptota/g, 'asintota'], [/probabilitat|probabilidade/g, 'probabilidad'], [/interval\b/g, 'intervalo'], [/confianca/g, 'confianza'], [/mitjana/g, 'media'], [/tipica|tipus/g, 'tipica'], [/mostra\b/g, 'muestra'], [/creixement|creixent|crecemento/g, 'crecimiento'], [/tangent\b|tanxente/g, 'tangente'], [/continuitat|continuidade/g, 'continuidad'], [/\bpla\b/g, 'plano'], [/\bplans\b/g, 'planos'], [/rexion|regio\b/g, 'region'], [/recinte/g, 'recinto'], [/\bpunts?\b/g, 'puntos'], [/resoleu/g, 'resuelve'], [/discutiu|discutiz|discutid/g, 'discute'], [/perpendiculars?\b/g, 'perpendicular'], [/paral·lel/g, 'paralel'], [/delimitada|limitada/g, 'limitada'], [/parametre/g, 'parametro'], [/distribucio\b/g, 'distribucion'], [/restriccions/g, 'restricciones'], [/beneficio?s?\b/g, 'beneficio'], [/sabent|sabendo/g, 'sabiendo'], [/\bcurta\b/g, 'corta'], [/simetrics?\b/g, 'simetrico'], [/tipificada/g, 'tipificada'], [/electromotriu/g, 'electromotriz'], [/induida/g, 'inducida'], [/proto\b/g, 'proton'], [/electro\b/g, 'electron'], [/accelera\w*/g, 'acelera'], [/llum\b/g, 'luz'], [/equacio/g, 'ecuacion']];
  // de un examen que no se puede leer desde la web: lo que se sacó de su PDF está en data/formulas/examenes/<materia>.js (herramientas/formulas-examenes/)
  const marca = u => { let h = 2166136261; for (let i = 0; i < u.length; i++) h = Math.imul(h ^ u.charCodeAt(i), 16777619) >>> 0; return h.toString(36); };
  const leido = (u, m) => { const X = (raiz.FORMEX || {})[m], i = X ? X.indexOf(`\n${marca(u)} `) : -1; return i < 0 ? null : X.slice(i + 1, X.indexOf('\n', i + 1)).split(' ').slice(1).map(z => { const [n, l] = z.split(':'); return { n, l: l.split(',').map(id => POR[`${m}:${id}`]).filter(Boolean) }; }).filter(q => q.l.length); };
  // una línea en palabras o una tabla, ya en HTML. L: quien pone la cursiva y la negrita
  const frase = (t, L) => { if (!t.startsWith('||')) return L(t); const [c, ...F] = t.split('\n').map(l => l.slice(2).split(' | ').map(x => x.trim())); c[0] = c[0].replace(/^\|$/, ''); return `<table><thead><tr>${c.map(x => `<th scope="col">${L(x)}</th>`).join('')}</tr></thead><tbody>${F.map(l => `<tr>${l.map((x, i) => i ? `<td>${L(x)}</td>` : `<th scope="row">${L(x)}</th>`).join('')}</tr>`).join('')}</tbody></table>`; };
  // [{ n: '2A', l: [fórmulas] }], solo las preguntas que piden alguna. cc: la comunidad
  const DE_FUERA = /^(catalunya|baleares|comunidad-valenciana|galicia)$/;
  function examen(t, m, cc, max = 7) { return trozos(t).map(q => { let e = norm(q.t).replace(/(calificacion|puntuacion|cualificacion) maxima[^a-z]{0,24}/g, ''); if (DE_FUERA.test(cc)) for (const [a, b] of LENGUAS) e = e.replace(a, b); return { n: q.n, l: hacen({ e, s: '', t: [] }, m).slice(0, max) }; }).filter(q => q.l.length); }

  /* ---------- por su nombre ---------- */
  const PAJA = /^(formulas?|ecuacion(es)?|expresion|como|se|calcula|calcular|calculo|halla|hallar|saca|sacar|obtiene|obtener|cual|cuales|es|son|la|el|los|las|lo|de|del|un|una|unos|unas|en|para|que|y|o|a|al|dime|dame|di|pon|ponme|escribe|quiero|necesito|sabes|explica|explicame|recuerdame|recuerda|con|por|su|sus|me|mi|matematica|fisica|quimica|hay|usa|usar|uso|utiliza|sirve|significa|cada|letra|simbolo|despeja|despejar|despejame|define|definicion)$/;
  const raizP = w => w.length > 4 ? w.replace(/(es|s)$/, '').replace(/[aoe]$/, '') : w, util = t => norm(t).replace(/[’']/g, "'").split(/[^a-z0-9ñ'+/^=]+/).filter(w => w && !PAJA.test(w)).map(raizP);
  let PESO = null, van = 0; const peso = () => { const n = Object.keys(POR).length; if (PESO && van === n) return PESO; van = n; const c = {}; for (const k in POR) { const f = POR[k]; f.w = f.alias.map(util); new Set(f.w.flat()).forEach(w => { c[w] = (c[w] || 0) + 1; }); } PESO = w => c[w] ? Math.log(1 + n / c[w]) : 0; return PESO; };
  // [{ f, p }], de mejor a peor; p va de 0 a 1. m: la materia que se prefiere; solo: ninguna otra
  function busca(q, m, solo) {
    const p = peso(), Q = [...new Set(util(q))]; if (!Q.length) return []; const tot = Q.reduce((a, w) => a + (p(w) || 4), 0), R = [];
    for (const k in POR) { const f = POR[k]; if (solo && f.m !== m && !(m === 'cs' && f.m === 'mat')) continue; let top = 0; f.w.forEach((w, i) => { if (!w.length) return; const c = w.filter(x => Q.includes(x)), s = c.reduce((a, x) => a + p(x), 0), t = w.reduce((a, x) => a + p(x), 0), v = 2 * s / (tot + t) + (i ? 0 : .01); if (v > top) top = v; }); if (top > .3) R.push({ f, p: top + (f.m === m || (m === 'cs' && f.m === 'mat') ? .12 : 0) }); }
    return R.sort((a, b) => b.p - a.p);
  }

  /* ---------- la ecuación, en árbol ---------- */
  const N = v => ({ t: 'n', v }), V = n => ({ t: 'v', n }), O = (t, a, b) => ({ t, a, b }), F = (n, a) => ({ t: 'f', n, a }), FUN = ['sqrt', 'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'ln', 'log', 'exp'];
  function lee(s) {
    const T = s.match(/\d+(?:\.\d+)?(?:e-?\d+)?|[A-Za-z][A-Za-z0-9]*'?|[-+*/^()]/g) || []; let i = 0; if (T.join('') !== s.replace(/\s/g, '')) throw new Error(`No se entiende «${s}»`);
    const suma = () => { let a = prod(); while (T[i] === '+' || T[i] === '-') { const o = T[i++]; a = O(o, a, prod()); } return a; }, prod = () => { let a = menos(); while (T[i] === '*' || T[i] === '/') { const o = T[i++]; a = O(o, a, menos()); } return a; }, menos = () => { if (T[i] === '-') { i++; return O('*', N(-1), menos()); } return pot(); }, pot = () => { const a = uno(); if (T[i] === '^') { i++; return O('^', a, menos()); } return a; };
    const uno = () => { const x = T[i++]; if (x === '(') { const a = suma(); if (T[i++] !== ')') throw new Error('Falta un paréntesis en ' + s); return a; } if (/^\d/.test(x)) return N(+x); if (x === 'pi') return { t: 'pi' }; if (FUN.includes(x)) { if (T[i++] !== '(') throw new Error('Falta un paréntesis en ' + s); const a = suma(); i++; return F(x, a); } if (/^[A-Za-z]/.test(x || '')) return V(x); throw new Error(`Sobra algo en ${s}`); };
    const r = suma(); if (i < T.length) throw new Error(`Sobra algo en ${s}`); return r;
  }
  const lados = f => f.l || (f.l = f.eq.split('=').map(lee)), cuenta = (x, v) => x.t === 'v' ? +(x.n === v) : x.t === 'n' || x.t === 'pi' ? 0 : cuenta(x.a, v) + (x.b ? cuenta(x.b, v) : 0), letras = f => [...new Set((function g(x) { return x.t === 'v' ? [x.n] : x.a ? [...g(x.a), ...(x.b ? g(x.b) : [])] : []; })({ a: lados(f)[0], b: lados(f)[1] }))];
  const G = Math.PI / 180, FN = { sqrt: Math.sqrt, sin: x => Math.sin(x * G), cos: x => Math.cos(x * G), tan: x => Math.tan(x * G), asin: x => Math.asin(x) / G, acos: x => Math.acos(x) / G, atan: x => Math.atan(x) / G, ln: Math.log, log: Math.log10, exp: Math.exp };
  const vale = (x, d) => x.t === 'n' ? x.v : x.t === 'pi' ? Math.PI : x.t === 'v' ? d[x.n] : x.t === 'f' ? FN[x.n](vale(x.a, d)) : (a => { const b = vale(x.b, d); return x.t === '+' ? a + b : x.t === '-' ? a - b : x.t === '*' ? a * b : x.t === '/' ? a / b : a < 0 && Math.abs(b % 1) > 1e-9 ? NaN : a ** b; })(vale(x.a, d));

  /* ---------- el árbol, en TeX ---------- */
  const COMA = v => { const a = Math.abs(v); if (a && (a >= 1e5 || a < 1e-3)) { const e = Math.floor(Math.log10(a) + 1e-9), m = +(v / 10 ** e).toPrecision(4); return `${m === 1 ? '' : m === -1 ? '-' : String(m).replace('.', '{,}') + '\\cdot'}10^{${e}}`; } return String(+v.toPrecision(6)).replace('.', '{,}'); };
  function tex(x, S, d) {
    const g = y => tex(y, S, d), par = y => y.t === '+' || y.t === '-' ? `\\left(${g(y)}\\right)` : g(y);
    if (x.t === 'n') return COMA(x.v); if (x.t === 'pi') return '\\pi'; if (x.t === 'v') return d ? (v => v < 0 ? `(${COMA(v)})` : COMA(v))(d[x.n]) : S[x.n] || x.n;
    if (x.t === 'f') return x.n === 'sqrt' ? `\\sqrt{${g(x.a)}}` : x.n === 'exp' ? `e^{${g(x.a)}}` : `${{ asin: '\\arcsin', acos: '\\arccos', atan: '\\arctan' }[x.n] || '\\' + x.n}${/^(\\?\w+(_\{?\w+\}?)?|\d+)$/.test(g(x.a)) ? ' ' + g(x.a) : `\\left(${g(x.a)}\\right)`}`;
    if (x.t === '+' || x.t === '-') { const b = g(x.b); return `${g(x.a)}${x.t}${x.t === '-' && (x.b.t === '+' || x.b.t === '-') ? `(${b})` : b}`; }
    if (x.t === '^') { if (x.b.t === '/' && x.b.a.t === 'n' && x.b.a.v === 1 && x.b.b.t === 'n') return x.b.b.v === 2 ? `\\sqrt{${g(x.a)}}` : `\\sqrt[${x.b.b.v}]{${g(x.a)}}`; const b = g(x.a); return `${x.a.t === 'v' && !d ? (/'$/.test(b) ? `{${b}}` : b) : x.a.t === 'n' && x.a.v >= 0 && !/10\^/.test(b) || x.a.t === 'pi' ? b : `\\left(${b.replace(/^\((.*)\)$/, '$1')}\\right)`}^{${g(x.b)}}`; }
    // producto y cociente: se junta todo lo de arriba y todo lo de abajo
    const A = [], B = [], junta = (y, arr) => { if (y.t === '*') { junta(y.a, arr); junta(y.b, arr); } else if (y.t === '/') { junta(y.a, arr); junta(y.b, !arr); } else (arr ? A : B).push(y); }; junta(x, true);
    let sig = ''; const men = L => L.filter(y => { if (y.t === 'n' && y.v === -1) { sig = sig ? '' : '-'; return false; } return !(y.t === 'n' && y.v === 1); }), pega = L => { L = men(L); if (!L.length) return '1'; const orden = y => y.t === 'n' ? 0 : y.t === 'pi' ? 1 : 2, M = d ? L : [...L].sort((a, b) => Math.min(2, orden(a)) - Math.min(2, orden(b))); return M.map(y => L.length > 1 ? par(y) : g(y)).reduce((a, y, i) => !i ? y : a + (d || /^[\d(-]/.test(y) && !/^\\left/.test(y) ? '\\cdot ' : '\\,') + y, ''); };
    const a = pega(A); if (!men(B).length) return sig + a; const b = pega(B); return `${sig}\\frac{${a}}{${b}}`;
  }
  const simbolos = f => f.S || (f.S = Object.fromEntries(f.s.map(s => [s.v, s.x])));

  /* ---------- despejar: se deshace lo que rodea a la letra, de fuera adentro ---------- */
  // { x: árbol con la letra sola, pasos: [{ h, tex }] }; null si la letra sale más de una vez
  function despeja(f, v) {
    if (!f.eq) return null; let [a, b] = lados(f), S = simbolos(f); const na = cuenta(a, v), nb = cuenta(b, v); if (na + nb !== 1) return null; if (nb) [a, b] = [b, a]; const P = [], T = y => `$${tex(y, S)}$`, di = h => P.push({ h, tex: `${tex(a, S)}=${tex(b, S)}` });
    while (a.t !== 'v') {
      if (a.t === 'f') { const n = a.n, inv = { sqrt: y => O('^', y, N(2)), sin: y => F('asin', y), cos: y => F('acos', y), tan: y => F('atan', y), ln: y => F('exp', y), log: y => O('^', N(10), y), exp: y => F('ln', y) }[n]; if (!inv) return null; a = a.a; b = inv(b); di({ sqrt: 'La raíz se quita elevando al cuadrado.', sin: 'El seno se quita con el arcoseno (en la calculadora, SHIFT y sin).', cos: 'El coseno se quita con el arcocoseno.', tan: 'La tangente se quita con la arcotangente.', ln: 'El logaritmo neperiano se quita con la exponencial.', log: 'El logaritmo se quita con una potencia de 10.', exp: 'La exponencial se quita con el logaritmo neperiano.' }[n]); continue; }
      const iz = cuenta(a.a, v) === 1, [d, o] = iz ? [a.a, a.b] : [a.b, a.a];
      if (a.t === '+') { b = O('-', b, o); a = d; di(`${T(o)} está sumando: pasa restando.`); }
      else if (a.t === '-') { if (iz) { b = O('+', b, o); a = d; di(`${T(o)} está restando: pasa sumando.`); } else { b = O('-', o, b); a = d; di(`Se deja sola la parte con la letra: cambia de lado, y ${T(o)} se queda.`); } }
      else if (a.t === '*') { // de golpe, todo lo que multiplica y divide
        const A = [], B = []; let queda = null; const junta = (y, arr) => { if (y.t === '*' || y.t === '/') { junta(y.a, arr); junta(y.b, y.t === '*' ? arr : !arr); } else if (cuenta(y, v)) queda = [y, arr]; else (arr ? A : B).push(y); }; junta(a, true); ({ a, b } = pasa(queda, A, B, b, di, T));
        if (P[P.length - 1].f) { delete P[P.length - 1].f; } P[P.length - 1].tex = `${tex(a, S)}=${tex(b, S)}`;
      }
      else if (a.t === '/') { const A = [], B = []; let queda = null; const junta = (y, arr) => { if (y.t === '*' || y.t === '/') { junta(y.a, arr); junta(y.b, y.t === '*' ? arr : !arr); } else if (cuenta(y, v)) queda = [y, arr]; else (arr ? A : B).push(y); }; junta(a, true); ({ a, b } = pasa(queda, A, B, b, di, T)); P[P.length - 1].tex = `${tex(a, S)}=${tex(b, S)}`; }
      else if (a.t === '^') { if (iz) { const k = o.t === 'n' ? o.v : null; b = k === 1 ? b : O('^', b, o.t === '/' && o.a.t === 'n' && o.a.v === 1 ? o.b : O('/', N(1), o)); a = d; di(k === 2 ? 'El cuadrado se quita con una raíz.' : k === 3 ? 'El cubo se quita con una raíz cúbica.' : k ? `La potencia se quita con una raíz de índice ${k}.` : 'La potencia se quita elevando a la inversa.'); } else { b = O('/', F('ln', b), F('ln', o)); a = d; di('El exponente se baja tomando logaritmos.'); } }
      else return null;
    } return { x: b, pasos: P };
  }
  const multi = L => L.length ? L.reduce((a, y) => O('*', a, y)) : N(1);
  function pasa([y, arriba], A, B, b, di, T) {
    const uno = L => L.length === 1 && L[0].t === 'n' && L[0].v === 1; if (uno(A)) A = []; let h;
    if (arriba) { h = [B.length ? `${T(multi(B))} está dividiendo: pasa multiplicando.` : '', A.length ? (A.length === 1 && A[0].t === 'n' && A[0].v === -1 ? 'El signo menos cambia de lado.' : `${T(multi(A))} está multiplicando: pasa dividiendo.`) : ''].filter(Boolean).join(' '); b = B.length ? O('*', b, multi(B)) : b; if (A.length) b = O('/', b, multi(A)); }
    else { h = `La letra está abajo: sube multiplicando y ${T(b)} baja dividiendo.`; const num = A.length ? multi(A) : N(1), den = B.length ? O('*', b, multi(B)) : b; b = O('/', num, den); }
    di(h); return { a: y, b };
  }

  // el valor de una letra con las demás puestas. { v: [valores], d: despeje, t: la cuenta en TeX }
  function calcula(f, datos, v) {
    const L = letras(f), d = {}; for (const x of L) if (x !== v) { const s = f.s.find(y => y.v === x), k = datos[x] ?? (s && s.d); if (k === null || k === undefined || !isFinite(k)) return { falta: x }; d[x] = k; }
    const z = despeja(f, v); if (z) { let r = vale(z.x, d); if (/[-+]/.test(z.x.t) && Math.abs(r) < 1e-13 * Math.abs(vale(z.x.a, d))) r = 0; return { v: isFinite(r) ? [r] : [], d: z, t: isFinite(r) ? tex(z.x, simbolos(f), d) : '', datos: d }; }
    // la letra sale dos veces: se busca el valor probando
    const g = y => { const q = { ...d, [v]: y }, [a, b] = lados(f).map(l => vale(l, q)); return a - b; }, R = [], X = []; for (let e = -40; e <= 40; e += .05) X.push(10 ** e); const T = /°$/.test((f.s.find(y => y.v === v) || {}).u) ? Array.from({ length: 180 }, (_, i) => i / 2 + .1) : [...X.map(x => -x).reverse(), ...X];
    for (let i = 1; i < T.length; i++) { let a = T[i - 1], b = T[i], fa = g(a); const fb = g(b); if (!isFinite(fa) || !isFinite(fb) || fa === 0 || fa * fb > 0) { if (fa === 0) R.push(a); continue; } for (let k = 0; k < 90; k++) { const m = (a + b) / 2, fm = g(m); if (fa * fm <= 0) b = m; else { a = m; fa = fm; } } const r = (a + b) / 2; if (Math.abs(g(r)) < 1e-6 * (1 + Math.abs(vale(lados(f)[0], { ...d, [v]: r }))) && !R.some(q => Math.abs(q - r) < 1e-9 * Math.abs(r))) R.push(r); }
    const pos = R.filter(r => r > 0); if (R.length > 4) return { v: [], d: null, t: '', datos: d }; return { v: pos.length ? pos : R, d: null, t: '', datos: d };
  }

  /* ---------- unidades: lo que se escribe pasa a la de la fórmula ---------- */
  const U = { m: ['L', 1], km: ['L', 1e3], cm: ['L', .01], mm: ['L', 1e-3], 'µm': ['L', 1e-6], um: ['L', 1e-6], nm: ['L', 1e-9], pm: ['L', 1e-12], 'å': ['L', 1e-10], dm: ['L', .1], kg: ['M', 1], g: ['M', 1e-3], mg: ['M', 1e-6], t: ['M', 1e3], u: ['u', 1], s: ['T', 1], ms: ['T', 1e-3], min: ['T', 60], h: ['T', 3600], 'día': ['T', 86400], 'días': ['T', 86400], 'año': ['T', 31557600], 'años': ['T', 31557600], 'm/s': ['v', 1], 'km/h': ['v', 1 / 3.6], 'km/s': ['v', 1e3], n: ['F', 1], kn: ['F', 1e3], j: ['E', 1], kj: ['E', 1e3], ev: ['E', 1.6e-19], kev: ['E', 1.6e-16], mev: ['E', 1.6e-13], cal: ['E', 4.184], kcal: ['E', 4184], kwh: ['E', 3.6e6], w: ['P', 1], kw: ['P', 1e3], mw: ['P', 1e-3], cv: ['P', 735.5], c: ['q', 1], mc: ['q', 1e-3], 'µc': ['q', 1e-6], uc: ['q', 1e-6], nc: ['q', 1e-9], pc: ['q', 1e-12], v: ['V', 1], kv: ['V', 1e3], mv: ['V', 1e-3], a: ['I', 1], ma: ['I', 1e-3], t_: ['B', 1], mt: ['B', 1e-3], 'µt': ['B', 1e-6], ut: ['B', 1e-6], hz: ['f', 1], khz: ['f', 1e3], mhz: ['f', 1e6], ghz: ['f', 1e9], pa: ['p', 1], kpa: ['p', 1e3], mpa: ['p', 1e6], bar: ['p', 1e5], atm: ['p', 101325], l: ['Vo', 1e-3], ml: ['Vo', 1e-6], 'm³': ['Vo', 1], 'cm³': ['Vo', 1e-6], 'dm³': ['Vo', 1e-3], 'm²': ['S', 1], 'cm²': ['S', 1e-4], 'mm²': ['S', 1e-6], 'ω': ['R', 1], ohm: ['R', 1], ohmios: ['R', 1], 'kω': ['R', 1e3], '°': ['a', 1], rad: ['a', 180 / Math.PI], k: ['K', 1], f: ['C', 1], 'µf': ['C', 1e-6], nf: ['C', 1e-9], pf: ['C', 1e-12] };
  const unidad = s => { const x = String(s || '').trim().replace(/\u03bc/g, 'µ').replace(/m2$/, 'm²').replace(/m3$/, 'm³').replace(/^º$/, '°'); if (x === 'T') return U.t_; if (x === 'mW') return U.mw; if (x === 'MW') return ['P', 1e6]; if (x === 'MPa') return U.mpa; if (x === 'mPa') return ['p', 1e-3]; return U[x.toLowerCase()]; };
  // «5 cm» en una fórmula que pide metros → 0,05; sin unidad, o si no se conoce, tal cual
  const pasaA = (n, de_, a) => { const x = unidad(de_), y = unidad(a); return x && y && x[0] === y[0] ? n * x[1] / y[1] : n; };

  const cifra = (v, c = 4) => { if (!v) return '0'; const a = Math.abs(v); if (a >= 1e5 || a < 1e-3) { const e = Math.floor(Math.log10(a) + 1e-9), m = +(v / 10 ** e).toPrecision(c - 1); return `${String(m).replace('.', ',').replace('-', '−')}·10<sup>${String(e).replace('-', '−')}</sup>`; } return String(+v.toPrecision(c)).replace('.', ',').replace('-', '−'); };
  raiz.FORMULA = { de, todas, hacen, problema, trozos, examen, frase, leido, marca, busca, despeja, calcula, letras, tex: (x, f) => tex(x, simbolos(f)), lee, pasaA, unidad, cifra, norm, arbol: { O, N, vale }, una: (m, id) => POR[`${m}:${id}`] || (m === 'cs' ? POR[`mat:${id}`] : null), hay: m => m === 'cs' ? !!D.mat : !!D[m], datos: D };
})(typeof window !== 'undefined' ? window : globalThis);
