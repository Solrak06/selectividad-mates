/* Comprobar un resultado: RES.valores(html) lee los números del resultado de una solución ($x=\frac12$, $g=9{,}8$ m/s²…) y RES.compara dice si lo que se ha escrito
   coincide o, si no, qué ha pasado: el signo, una potencia de diez, una división al revés… También lee puntos, matrices ({ v, m: [filas, columnas] }), la ecuación de una recta
   o de un plano ({ eq: [a, b, c, d] }, vale cualquiera equivalente) y una solución con parámetro ({ rec: { p, d } }, vale cualquier punto y cualquier vector); con «, o cualquier múltiplo» detrás ({ k: 1 }), un vector vale por su dirección. Lo que empieza por
   «Por ejemplo» no se corrige solo, porque hay más respuestas buenas. RES.mira(V, texto)
   compara con lo que toque. Cuando el resultado no es nada de eso (un «sí, porque», una discusión) valores() devuelve null y cada uno se corrige mirando la solución. Usa M.compile (js/plot.js). Prueba: node pruebas/resultado.mjs */
(function (raiz) {
  'use strict';
  // una expresión de LaTeX, escrita como la entiende M.compile
  function llana(t) {
    let s = t.replace(/\\(?:left|right|displaystyle|,|;|!|:|quad|qquad| )/g, '').replace(/&amp;/g, '&').replace(/\{,\}/g, '.').replace(/\\(?:text|mathrm)\{[^{}]*\}/g, '').replace(/\^\{?\\circ\}?|\\%|%|°/g, '').replace(/\\(?:cdot|times)/g, '*').replace(/−/g, '-').replace(/\\pi/g, 'pi ').replace(/\\ln/g, 'ln').replace(/\\(?:sin|operatorname\{sen\})/g, 'sin').replace(/\\cos/g, 'cos').replace(/\\sqrt\[3\]/g, '\\cbrt');
    for (let i = 0; i < 6; i++) s = s.replace(/\\[dt]?frac\s*(?:\{([^{}]*)\}|(pi |[\de]))\s*(?:\{([^{}]*)\}|(pi |[\de]))/g, (_, a, b, c, d) => `((${a ?? b})/(${c ?? d}))`).replace(/\\(sqrt|cbrt)\s*(?:\{([^{}]*)\}|(\d))/g, (_, f, a, b) => `${f}(${a ?? b})`).replace(/\^\{([^{}]*)\}/g, '^($1)').replace(/ln\s*(\d+(?:\.\d+)?)/g, 'ln($1)');
    return s.replace(/[{}]/g, '').replace(/\s+/g, '');
  }
  // sin letras, en su número; NaN si lleva algo más
  function numero(t) {
    const s = llana(t); if (!s || !/\d|pi|e/.test(s) || /\\|[a-df-hj-km-z]/.test(s.replace(/sqrt|cbrt|ln|pi|sin|cos/g, '')) || /[A-Z=<>&|]/.test(s)) return NaN;
    try { return raiz.M.compile(s)(0); } catch (e) { return NaN; }
  }
  // (2,-1,3) o 7: una lista de números
  const COMA = '\u0001', tupla = t => { const m = t.trim().replace(/\\left|\\right|\\[,;! ]/g, '').match(/^\((.+[,;].+)\)$/); if (!m) { const n = numero(t); return Number.isFinite(n) ? [n] : null; } const L = m[1].replace(/\{,\}/g, COMA).split(/[,;]/).map(x => numero(x.replaceAll(COMA, '{,}'))); return L.every(Number.isFinite) ? L : null; };
  const NOMBRE = /^(?:[A-Za-zΑ-ωáéíóúñ]{1,14}|\\[A-Za-z]+)['´]?(?:_(?:\{\\(?:text|mathrm)\{[^{}]{1,16}\}\}|\{?[^{}=]{1,14}\}?))?(?:\^\{?[\w-]{1,3}\}?)?$|^(?:[PfgdEpF]|\\det|\\text\{[^{}]+\})['_\w]*\s*\(.{1,34}\)$|^\|.{1,14}\|$|^\\(?:int|lim).{1,60}$|^\\(?:vec|overline|widehat|text|mathrm)\{[^{}]{1,24}\}(?:_\{?\w+\}?)?$|^\\Delta\s*[A-Z](?:\^\{?\\circ\}?|_\{?\w{1,6}\}?)?$|^[A-Z]\^\{?\\circ\}?$|^\[\\mathrm\{.{1,22}\}\]$|^[A-Zcnm]\(\\(?:mathrm|text)\{[^()]{1,18}\}\)$|^\\frac\{?[A-Z]\}?\{?[A-Z]\}?$|^\\text\{p\}K_\w$/;
  const MALAS = /(?:^|[^\wáéíóúñ])(si|cuando|para|no|entre|intervalo|o|ni|sí|desde|hasta|todos?|cualquier|ejemplo|menos|más|determinado|incompatible|recta|plano|mínimo|máximo|crece|decrece|convexa|cóncava|asíntota|son|es)(?![\wáéíóúñ])/i;
  const UNI = /^\s*(?:(?:de|al?|por)\s+)?((?:[a-zA-ZáéíóúµμΩ€%°º][\wµμΩ·/²³⁻¹⁴%€°ºáéíóúñ]*(?:\/\([\w·]{1,9}\))?)(?:\s+(?:de |por |al? )?[a-zñáéíóúA-ZΩ/][\wñáéíóú·/²³⁻¹Ω]*){0,2})?\s*[.,;:]?\s*(?:y|e)?\s*$/;
  // lo que no es un número suelto. Una expresión de primer grado en esas letras, en sus coeficientes y el término independiente; null si no lo es
  const lineal = (s, L) => {
    let f; try { f = raiz.M.compile(s, L); } catch (e) { return null; } const c = f(...L.map(() => 0)), K = L.map((_, i) => f(...L.map((_, j) => +(i === j))) - c);
    return [c, ...K].every(Number.isFinite) && [[2.3, -1.7, .9], [-5, 3, 7], [.31, 11, -4]].every(p => Math.abs(f(...p.slice(0, L.length)) - K.reduce((x, k, i) => x + k * p[i], c)) < 1e-6 * (1 + Math.abs(c) + K.reduce((x, k) => x + Math.abs(k), 0) * 12)) ? [...K, c].map(x => Math.abs(x) < 1e-12 ? 0 : x) : null;
  };
  const XYZ = ['x', 'y', 'z'], ecuacion = t => { const P = t.split('='); if (P.length !== 2 || !P[0] || !P[1]) return null; const a = lineal(P[0], XYZ), b = lineal(P[1], XYZ); if (!a || !b) return null; const E = a.map((x, i) => x - b[i]); return E.slice(0, 3).some(x => Math.abs(x) > 1e-12) ? E : null; };
  // (1 + 2t, t, 3 − t): un punto y un vector; la letra del parámetro da igual
  const conLetra = L => { const S = new Set(), Q = L.map(s => s.replace(/sqrt|cbrt|ln|pi|\\?(?:lambda|mu)|[a-zλμα]/g, w => /^(sqrt|cbrt|ln|pi)$/.test(w) ? w : (S.add(w.replace('\\', '')), 't'))); if (S.size !== 1 || S.has('x') || S.has('y') || S.has('z')) return null; const R = Q.map(s => lineal(s, ['t'])); return R.every(Boolean) && R.some(r => Math.abs(r[0]) > 1e-12) ? { p: R.map(r => r[1]), d: R.map(r => r[0]) } : null; };
  // (x − 2)/3 = (y + 1)/2 = z, la misma recta de otra manera
  const continua = P => { if (P.length !== 3) return null; const R = P.map((s, i) => { const E = lineal(s, XYZ); return E && E[i] && E.slice(0, 3).filter(Boolean).length === 1 ? { p: -E[3] / E[i], d: 1 / E[i] } : null; }); return R.every(Boolean) ? { p: R.map(r => r.p), d: R.map(r => r.d) } : null; };
  function especial(z) {
    let m = z.match(/^(?:([^=]{1,40})=(?:.*=)?)?\s*(-|-?\\[dt]?frac.{2,14}?|-?\d+)?\s*\\begin\{pmatrix\}(.*)\\end\{pmatrix\}$/s);
    if (m && !/pmatrix/.test(m[3])) { const k = !m[2] ? 1 : m[2] === '-' ? -1 : numero(m[2]), F = m[3].split(/\\\\/).map(f => f.split('&').map(x => k * numero(x))), v = F.flat(); return F[0].length > 0 && v.length > 1 && F.every(f => f.length === F[0].length) && v.every(Number.isFinite) ? { n: m[1] ? `$${m[1].trim()}$` : '', v: v.map(x => x || 0), u: '', m: [F.length, F[0].length] } : null; }
    m = z.match(/^([A-Z]'*(?:_\{?\w+\}?)?)\s*((?:\\left)?\s*\(.*\))$/); if (m) { const v = tupla(m[2]); return v && v.length > 1 && v.length < 4 ? { n: `$${m[1]}$`, v, u: '' } : null; }
    m = z.match(/^(?:(\\?[a-zA-Z]+'*(?:_\d)?)\s*(?::|\\equiv|:\s*\\equiv)\s*)?([^:]+)$/); if (!m || /\\(?!frac|dfrac|tfrac|sqrt|left|right|pi|cdot|[,;! ])/.test(m[2])) return null; const eq = ecuacion(llana(m[2])); return eq && eq.slice(0, 3).filter(Boolean).length > 1 ? { n: m[1] ? `$${m[1]}$` : '', v: [], u: '', eq } : null;
  }
  // $x=1+\lambda$, $y=\lambda$, $z=2$, o (x,y,z)=(…): un solo resultado
  function parametrica(T) {
    const s = T.replace(/\$/g, '').replace(/\\,/g, ' ').replace(/[.\s]+$/, '').replace(/[,;]?(?:\s|\\[,; ])*(?:,|con)?(?:\s|\\[,; ])*(?:\\lambda|\\mu|[tsk])\s*\\in\s*\\mathbb\s*\{?R\}?$/, '').replace(/\{,\}/g, COMA);
    let m = s.match(/^(?:([a-zA-Z]'*(?:_\d)?)\s*(?::|\\equiv)\s*)?\(x,\s*y(?:,\s*z)?\)\s*=\s*(?:\\left)?\((.*?)(?:\\right)?\)$/), L = m && m[2].split(','), n = m && m[1]; const co = s.match(/^(?:([a-zA-Z]'*(?:_\d)?)\s*(?::|\\equiv)\s*)?([^=:,]*x[^=,]*=[^=,]*y[^=,]*=[^=,]*z[^=,]*)$/), cr = co && !/\\(?!frac|dfrac|sqrt|left|right|[,;! ])/.test(co[2]) && continua(co[2].replaceAll(COMA, '{,}').split('=').map(llana)); if (cr) return { n: co[1] ? `$${co[1]}$` : '$(x, y, z)$', v: [], u: '', rec: cr };
    if (!m) { m = s.match(/^x=(.*?),(?:\s|\\[,; ])*y=(.*?),(?:\s|\\[,; ])*z=(.*)$/); L = m && m.slice(1); } if (!L || L.length < 2 || L.length > 3 || L.some(x => /[=<>]|\\(?!frac|dfrac|sqrt|lambda|mu|cdot|left|right|pi|[,;! ])/.test(x))) return null;
    const rec = conLetra(L.map(x => llana(x.replaceAll(COMA, '{,}').replace(/\\lambda/g, 'λ').replace(/\\mu/g, 'μ')))); return rec && { n: n ? `$${n}$` : `$(${XYZ.slice(0, L.length).join(', ')})$`, v: [], u: '', rec };
  }
  const llano = h => h.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  function valores(res) {
    if (!res) return null; const T = llano(res).split(/\$\$?([^$]+)\$\$?/), S = [];
    if (T.length < 2) { const m = T[0].match(/^\s*(?:([A-ZÁÉÍÓÚ][\wáéíóúñ ]{2,30}):\s*)?(-?\d[\d.,]*)\s*([a-zA-Zµ%€°º][^.\d]{0,24})?\.?\s*$/); if (!m || MALAS.test(m[3] || '')) return null; const n = +m[2].replace(/\.(?=\d{3}\b)/g, '').replace(',', '.'); return Number.isFinite(n) ? [{ n: m[1] || '', v: [n], u: (m[3] || '').trim() }] : null; }
    const pa = parametrica(llano(res)); if (pa) return [pa];
    let rot = ''; const antes = T[0].trim(); if (MALAS.test(antes) || antes.split(/\s+/).length > 5) return null;
    for (let i = 1; i < T.length; i += 2) {
      let k = 0; const mio = rot, cola = (T[i + 1] || '').replace(/^\s*,?\s*o cualquier múltiplo\s*/, () => { k = 1; return ''; }).replace(/^\s*[,;]?\s*[ye]\s+([a-záéíóúñ]{3,12}(?: [a-záéíóúñ]{2,12})?)\s*$/, (t, q) => { if (i + 2 >= T.length) return t; rot = q[0].toUpperCase() + q.slice(1); return ' y '; }), trozos = T[i].replace(/(\d)\\,(?=\d{3}(?!\d))/g, '$1').replace(/\{,\}/g, COMA).split(/,(?![^(]*\))|\\(?:q?quad)/).map(x => x.replaceAll(COMA, '{,}').trim()).filter(x => x && !/^\\[,;! ]$/.test(x));
      for (let [j, z] of trozos.entries()) {
        const es = especial(z); if (es) { if (!/^(?:[^\s;.]+ ?){0,3}$/.test(antes) || trozos.length > 1 || !/^\s*[.,;]?\s*(?:y|e)?\s*$/.test(cola)) return null; if (!es.n) es.n = es.eq ? '' : mio || (i === 1 && /^[^\s,]+(?: [^\s,]+)?$/.test(antes) ? antes.replace(/[:=]\s*$/, '') : ''); S.push(es); continue; }
        let ud = ''; z = z.replace(/(?:\\[ ,;]|\s)+u(?:\^\{?([23])\}?)?$/, (_, e) => { ud = 'u' + ({ 2: '²', 3: '³' }[e] || ''); return ''; });
        const P = z.split(/=|\\approx|\\simeq|\\cong|\\equiv/).map(x => x.replace(/^(?:\\[,;! ]|\s)+|(?:\\[,;! ]|\s)+$/g, '')); let u = ud, v = null;
        for (const q of P) { const w = tupla(q); if (w) { v = w; const t = q.match(/\\(?:text|mathrm)\{\s*([^{}]+?)\s*\}/); if (t) u = t[1]; else if (/\\circ|°/.test(q)) u = '°'; else if (/%/.test(q)) u = '%'; } }
        if (!v || !tupla(P[P.length - 1])) return null; const n = tupla(P[0]) ? '' : P[0]; if (n && !NOMBRE.test(n)) return null;
        const c = (j === trozos.length - 1 ? cola : '').replace(/^(\s*[a-zA-ZµΩ°][\w·/()²³]*):\s.*$/s, '$1'), m = c.match(UNI); if (c && !m) return null;
        if (m && m[1] && !/^[ye]$/.test(m[1])) { if (MALAS.test(m[1])) return null; u = u || m[1].replace(/\s+[ye]$/, ''); }
        S.push({ n: n ? `$${n}$` : mio && !j ? mio : i === 1 && !j && antes.split(/\s+/).length < 3 ? antes.replace(/[:=]\s*$/, '').trim() : '', v, u, ...(k && v.length > 1 ? { k } : {}) });
      }
    }
    return S.length && S.length < 7 ? S : null;
  }
  // lo que escribe el alumno: 0,5 · 1/2 · 3·10^5 · 2,4e-3 · √2 · (1, 2, 3)
  const una = t => {
    let s = t.trim().replace(/(\d)\s?['’‘´`]\s?(?=\d)/g, '$1,').replace(/^[^=]{1,14}=\s*/, '').replace(/[−–—]/g, '-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, x => `^(${[...x].map(c => '0123456789-+'['⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺'.indexOf(c)]).join('')})`).replace(/[×x]\s*10/g, '*10').replace(/(\d)(?:\s*[·.*]\s*|\s+)10\s*\^/g, '$1*10^').replace(/(\d)[eE]([+-]?\d+)/g, '$1*10^($2)').replace(/\^([+-]\d+)/g, '^($1)').replace(/(\d)\s+(?=\d{3}\b)/g, '$1').replace(/√\s*(\d+)/g, 'sqrt($1)').replace(/ra[ií]z\s*(?:de)?\s*\(?(\d+)\)?/gi, 'sqrt($1)').replace(/ln\s*(\d+)/g, 'ln($1)').replace(/[%°º]/g, '');
    if (/^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?(?=\s|$)/.test(s)) s = s.replace(/\./g, ''); s = s.replace(/,/g, '.').replace(/([\d)])\s+(?!sqrt|ln|pi|sin|cos)[a-zA-ZΩµ€].*$/, '$1').replace(/\s+/g, ''); if (!s || /x/i.test(s)) return NaN; try { return raiz.M.compile(s)(0); } catch (e) { return NaN; }
  };
  function lee(t, n = 1) {
    if (n === 1) return [una(t)]; const s = t.trim().replace(/^[^=(]{0,12}=\s*(?=\()/, '').replace(/^\(([^]*)\)$/, '$1'), Y = s.split(/;|,\s+|\s+y\s+/), L = / y /.test(s) && Y.length === n ? Y : s.includes(';') ? s.split(';') : s.split(/,\s+/).length === n ? s.split(/,\s+/) : s.split(',').length === n ? s.split(',') : s.split(/\s+/); return L.map(una);
  }
  const casi = (a, b, tol) => Math.abs(a - b) <= Math.max(Math.abs(b) * tol, Math.abs(b) < 1e-12 ? 1e-9 : 0);
  // bien: sale; si no, qué le pasa. tol: cuánto se perdona por redondear
  function compara(v, t, tol = .012) {
    const x = lee(t, v.length), no = h => ({ ok: false, h }); if (!t.trim()) return { ok: false, vacio: true, h: '' };
    if (x.length !== v.length || !x.every(Number.isFinite)) return no(v.length > 1 ? `Escribe ${v.length} números separados por punto y coma.` : 'Escribe solo el número. Vale 0,5, 1/2 o 3·10^5.');
    if (v.every((a, i) => casi(x[i], a, tol))) return { ok: true, h: '' };
    if (v.length < 2 && /^\s*-?\d{1,3}\.\d{3}\s*$/.test(t) && casi(+t, v[0], tol)) return { ok: true, h: '' }; // 1.125 con punto: mil ciento veinticinco o uno coma ciento veinticinco
    if (v.length > 1) return no(v.every((a, i) => casi(-x[i], a, tol)) ? 'Tienes todos los signos cambiados.' : `Coinciden ${v.filter((a, i) => casi(x[i], a, tol)).length} de ${v.length}.`);
    const [a] = v, [b] = x; if (!a || !b) return no('No coincide. Repasa el planteamiento o pide una pista.');
    if (casi(-b, a, tol)) return no('El número está bien, pero el signo es el contrario.'); const r = b / a, d = Math.log10(Math.abs(r)), e = Math.abs(Math.round(d));
    if (Math.abs(d) > .5 && Math.abs(d - Math.round(d)) < .006) return no(`Te has ido por ${e < 7 ? `un factor de ${(10 ** e).toLocaleString('es')}` : 'una potencia de diez'}: repasa las unidades.`);
    if (casi(1 / b, a, tol) && Math.abs(a) !== 1) return no('Te ha salido la división al revés.'); if (casi(b * b, a, tol)) return no('Has hecho una raíz de más: tu número al cuadrado es el resultado.'); if (casi(Math.sqrt(Math.abs(b)), Math.abs(a), tol)) return no('Falta la raíz cuadrada del final.');
    if (casi(r, 2, tol)) return no('Te sale justo el doble: mira si sobra un 2.'); if (casi(r, .5, tol)) return no('Te sale justo la mitad: mira si falta un 2.'); if (a > 0 && a < 1 && casi(1 - b, a, tol)) return no('Has calculado lo contrario: es 1 menos eso.');
    if (Math.abs(r - 1) < .06) return no('Estás muy cerca: parece un redondeo. Guarda más decimales hasta el final.'); return no('No coincide. Repasa el planteamiento o pide una pista.');
  }
  // lo que escribe el alumno cuando no es un número: la ecuación de una recta o de un plano, y una solución con parámetro
  const letra = t => t.trim().toLowerCase().replace(/(\d)\s?['’‘´`]\s?(?=\d)/g, '$1.').replace(/[−–—]/g, '-').replace(/√\s*(\d+)/g, 'sqrt($1)').replace(/ra[ií]z\s*(?:de)?\s*\(?(\d+)\)?/g, 'sqrt($1)').replace(/π/g, 'pi').replace(/·/g, '*');
  const paralelos = (a, b, tol) => { const i = b.reduce((m, x, j) => Math.abs(x) > Math.abs(b[m]) ? j : m, 0), k = a[i] / b[i]; return Number.isFinite(k) && Math.abs(k) > 1e-9 && a.every((x, j) => Math.abs(x / k - b[j]) <= tol * Math.abs(b[i])); };
  function miraEc(E, t, tol) {
    const no = h => ({ ok: false, h }); if (!t.trim()) return { ok: false, vacio: true, h: '' }; let s = letra(t).replace(/^[^=]{0,4}?[a-zπ]'?\s*[:≡]\s*/, '').replace(/,/g, '.').replace(/\s+/g, ''); if (!s.includes('=') && !E[2] && E[1]) s = 'y=' + s;
    const e = ecuacion(s); if (!e) return no(E[2] || !E[1] ? 'Escríbela con x, y, z y un igual: 2x − y + 3z = 5.' : 'Escríbela con x, y y un igual: y = 2x − 3.');
    if (paralelos(e, E, tol)) return { ok: true, h: '' }; if (paralelos(e.slice(0, 3), E.slice(0, 3), tol)) return no(E[2] ? 'El vector normal está bien. Falla el término independiente: comprueba que el punto cumple la ecuación.' : 'La pendiente está bien. Falla el término independiente: comprueba que el punto cumple la ecuación.');
    if (!E[2] && E[1] && e[1] && casi(-e[3] / e[1], -E[3] / E[1], tol)) return no('El término independiente está bien. Falla la pendiente.'); return no('No coincide. Prueba con un punto por el que tenga que pasar: ¿cumple tu ecuación?');
  }
  const trozos = (t, n) => { const s = t.trim().replace(/^[^=]*\)\s*=/, '').replace(/^\s*\((.*)\)\s*$/, '$1'), Q = s.includes(';') ? s.split(';') : s.split(/,\s+/).length === n ? s.split(/,\s+/) : s.split(','); return Q.map(x => letra(x.replace(/^\s*[xyz]\s*=/i, '')).replace(/,/g, '.').replace(/\s+/g, '')); };
  function miraRec({ p, d }, t, tol) {
    const no = h => ({ ok: false, h }), n = p.length; if (!t.trim()) return { ok: false, vacio: true, h: '' }; const cr = n === 3 && continua(letra(t).replace(/^[a-z]'?\s*[:≡]\s*/, '').replace(/,/g, '.').replace(/\s+/g, '').split('=')), L = cr ? [] : trozos(t, n); if (!cr && (L.length !== n || L.some(x => !x))) return no(`Escribe ${n === 3 ? 'las tres coordenadas separadas' : 'las dos coordenadas separadas'} por punto y coma: 1+2t ; t ; 3.`);
    const r = cr || conLetra(L); if (!r) return no('Usa una sola letra para el parámetro, como t: 1+2t ; t ; 3.'); const dir = paralelos(r.d, d, tol), w = r.p.map((x, i) => x - p[i]), g = Math.max(...w.map(Math.abs)), pun = g < 1e-6 + tol * Math.max(1, ...p.map(Math.abs)) || paralelos(w, d, tol);
    return dir && pun ? { ok: true, h: '' } : no(dir ? 'Lo que multiplica al parámetro está bien. Falla el resto: sustitúyelo en las ecuaciones.' : pun ? 'El punto vale. Falla lo que multiplica al parámetro.' : 'No coincide. Sustituye tu solución en las ecuaciones y mira cuál falla.');
  }
  function miraMat(v, t, tol) {
    const X = t.split(';').map(x => x.trim()); if (!X.some(Boolean)) return { ok: false, vacio: true, h: '', c: v.v.map(() => null) }; const N_ = v.v.map((_, i) => X[i] ? una(X[i]) : NaN), c = v.v.map((a, i) => X[i] ? casi(N_[i], a, tol) : null), b = c.filter(Boolean).length, no = h => ({ ok: false, h, c }); if (b === v.v.length) return { ok: true, h: '', c };
    if (c.includes(null)) return no('Faltan huecos por rellenar.'); if (v.v.every((a, i) => casi(-N_[i], a, tol))) return no('Tienes todos los signos cambiados.'); const [f, k] = v.m; if (f === k && v.v.every((a, i) => casi(N_[(i % k) * k + Math.floor(i / k)], a, tol))) return no('Te ha salido la traspuesta: filas y columnas están cambiadas.');
    const r = N_.map((x, i) => x / v.v[i]).filter((_, i) => v.v[i]); if (N_.every((x, i) => v.v[i] || !x) && r.length && Math.abs(r[0]) > 1e-9 && r.every(x => casi(x, r[0], tol))) return no('Todos los números están multiplicados por lo mismo: repasa el número que va delante.'); return no(`${b === 1 ? 'Coincide 1' : `Coinciden ${b}`} de ${v.v.length}.`);
  }
  function miraDir(v, t, tol) { const x = lee(t, v.length); return !t.trim() || x.length !== v.length || !x.every(Number.isFinite) || !x.some(Boolean) ? compara(v, t, tol) : paralelos(x, v, tol) ? { ok: true, h: '' } : { ok: false, h: 'No va en la misma dirección que el bueno. Comprueba las condiciones con el producto escalar.' }; }
  const mira = (V, t, tol = .012) => V.k ? miraDir(V.v, t, tol) : V.eq ? miraEc(V.eq, t, tol) : V.rec ? miraRec(V.rec, t, tol) : V.m ? miraMat(V, t, tol) : compara(V.v, t, tol);
  // una respuesta buena, escrita como la escribiría un alumno: la usan las pruebas
  const buena = V => { const c = x => String(+x.toPrecision(9)).replace('.', ',').replace(/e([+-]?\d+)/, '*10^($1)'), con = (K, L) => K.map((k, i) => k ? `${k < 0 ? '-' : '+'}${c(Math.abs(k))}${L[i]}` : '').join('').replace(/^\+/, '') || '0'; return V.eq ? `${con(V.eq, ['x', 'y', 'z', ''])} = 0` : V.rec ? V.rec.p.map((p, i) => con([p, V.rec.d[i]], ['', 't'])).join(' ; ') : V.v.map(c).join(' ; '); };
  raiz.RES = { valores, compara, mira, buena, lee, numero, casi };
})(typeof window !== 'undefined' ? window : globalThis);
