/* Comprobar un resultado: RES.valores(html) lee los números del resultado de una solución ($x=\frac12$, $g=9{,}8$ m/s²…) y RES.compara dice si lo que se ha escrito
   coincide o, si no, qué ha pasado: el signo, una potencia de diez, una división al revés… Cuando el resultado no son números sueltos (una recta, una matriz, un «sí, porque»)
   valores() devuelve null y cada uno se corrige mirando la solución. Usa M.compile (js/plot.js). Prueba: node pruebas/resultado.mjs */
(function (raiz) {
  'use strict';
  // una expresión de LaTeX sin letras, en su número; NaN si lleva algo más
  function numero(t) {
    let s = t.replace(/\\(?:left|right|displaystyle|,|;|!|:|quad|qquad| )/g, '').replace(/&amp;/g, '&').replace(/\{,\}/g, '.').replace(/\\(?:text|mathrm)\{[^{}]*\}/g, '').replace(/\^\{?\\circ\}?|\\%|%|°/g, '').replace(/\\(?:cdot|times)/g, '*').replace(/−/g, '-').replace(/\\pi/g, 'pi ').replace(/\\ln/g, 'ln').replace(/\\(?:sin|operatorname\{sen\})/g, 'sin').replace(/\\cos/g, 'cos').replace(/\\sqrt\[3\]/g, '\\cbrt');
    for (let i = 0; i < 6; i++) s = s.replace(/\\[dt]?frac\s*(?:\{([^{}]*)\}|(\d))\s*(?:\{([^{}]*)\}|(\d))/g, (_, a, b, c, d) => `((${a ?? b})/(${c ?? d}))`).replace(/\\(sqrt|cbrt)\s*(?:\{([^{}]*)\}|(\d))/g, (_, f, a, b) => `${f}(${a ?? b})`).replace(/\^\{([^{}]*)\}/g, '^($1)').replace(/ln\s*(\d+(?:\.\d+)?)/g, 'ln($1)');
    s = s.replace(/[{}]/g, '').replace(/\s+/g, ''); if (!s || !/\d|pi|e/.test(s) || /\\|[a-df-hj-km-z]/.test(s.replace(/sqrt|cbrt|ln|pi|sin|cos/g, '')) || /[A-Z=<>&|]/.test(s)) return NaN;
    try { return raiz.M.compile(s)(0); } catch (e) { return NaN; }
  }
  // (2,-1,3) o 7: una lista de números
  const COMA = '\u0001', tupla = t => { const m = t.trim().replace(/\\left|\\right|\\[,;! ]/g, '').match(/^\((.+[,;].+)\)$/); if (!m) { const n = numero(t); return Number.isFinite(n) ? [n] : null; } const L = m[1].replace(/\{,\}/g, COMA).split(/[,;]/).map(x => numero(x.replaceAll(COMA, '{,}'))); return L.every(Number.isFinite) ? L : null; };
  const NOMBRE = /^(?:[A-Za-zΑ-ωáéíóúñ]{1,14}|\\[A-Za-z]+)['´]?(?:_(?:\{\\(?:text|mathrm)\{[^{}]{1,16}\}\}|\{?[^{}=]{1,14}\}?))?(?:\^\{?[\w-]{1,3}\}?)?$|^(?:[PfgdEpF]|\\det|\\text\{[^{}]+\})['_\w]*\s*\(.{1,34}\)$|^\|.{1,14}\|$|^\\(?:int|lim).{1,60}$|^\\(?:vec|overline|widehat|text|mathrm)\{[^{}]{1,24}\}(?:_\{?\w+\}?)?$|^\\Delta\s*[A-Z](?:\^\{?\\circ\}?|_\{?\w{1,6}\}?)?$|^[A-Z]\^\{?\\circ\}?$|^\[\\mathrm\{.{1,22}\}\]$|^[A-Zcnm]\(\\(?:mathrm|text)\{[^()]{1,18}\}\)$|^\\frac\{?[A-Z]\}?\{?[A-Z]\}?$|^\\text\{p\}K_\w$/;
  const MALAS = /(?:^|[^\wáéíóúñ])(si|cuando|para|no|entre|intervalo|o|ni|sí|desde|hasta|todos?|cualquier|menos|más|determinado|incompatible|recta|plano|mínimo|máximo|crece|decrece|convexa|cóncava|asíntota|son|es)(?![\wáéíóúñ])/i;
  const UNI = /^\s*(?:(?:de|al?|por)\s+)?((?:[a-zA-ZáéíóúµμΩ€%°º][\wµμΩ·/²³⁻¹⁴%€°ºáéíóúñ]*(?:\/\([\w·]{1,9}\))?)(?:\s+(?:de |por |al? )?[a-zñáéíóúA-ZΩ/][\wñáéíóú·/²³⁻¹Ω]*){0,2})?\s*[.,;:]?\s*(?:y|e)?\s*$/;
  const llano = h => h.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  function valores(res) {
    if (!res) return null; const T = llano(res).split(/\$\$?([^$]+)\$\$?/), S = [];
    if (T.length < 2) { const m = T[0].match(/^\s*(?:([A-ZÁÉÍÓÚ][\wáéíóúñ ]{2,30}):\s*)?(-?\d[\d.,]*)\s*([a-zA-Zµ%€°º][^.\d]{0,24})?\.?\s*$/); if (!m || MALAS.test(m[3] || '')) return null; const n = +m[2].replace(/\.(?=\d{3}\b)/g, '').replace(',', '.'); return Number.isFinite(n) ? [{ n: m[1] || '', v: [n], u: (m[3] || '').trim() }] : null; }
    const antes = T[0].trim(); if (MALAS.test(antes) || antes.split(/\s+/).length > 5) return null;
    for (let i = 1; i < T.length; i += 2) {
      const cola = T[i + 1] || '', trozos = T[i].replace(/(\d)\\,(?=\d{3}(?!\d))/g, '$1').replace(/\{,\}/g, COMA).split(/,(?![^(]*\))|\\(?:q?quad)/).map(x => x.replaceAll(COMA, '{,}').trim()).filter(x => x && !/^\\[,;! ]$/.test(x));
      for (const [j, z] of trozos.entries()) {
        const P = z.split(/=|\\approx|\\simeq|\\cong|\\equiv/).map(x => x.replace(/^(?:\\[,;! ]|\s)+|(?:\\[,;! ]|\s)+$/g, '')); let u = '', v = null;
        for (const q of P) { const w = tupla(q); if (w) { v = w; const t = q.match(/\\(?:text|mathrm)\{\s*([^{}]+?)\s*\}/); if (t) u = t[1]; else if (/\\circ|°/.test(q)) u = '°'; else if (/%/.test(q)) u = '%'; } }
        if (!v || !tupla(P[P.length - 1])) return null; const n = tupla(P[0]) ? '' : P[0]; if (n && !NOMBRE.test(n)) return null;
        const c = (j === trozos.length - 1 ? cola : '').replace(/^(\s*[a-zA-ZµΩ°][\w·/()²³]*):\s.*$/s, '$1'), m = c.match(UNI); if (c && !m) return null;
        if (m && m[1] && !/^[ye]$/.test(m[1])) { if (MALAS.test(m[1])) return null; u = u || m[1].replace(/\s+[ye]$/, ''); }
        S.push({ n: n ? `$${n}$` : i === 1 && !j && antes.split(/\s+/).length < 3 ? antes.replace(/[:=]\s*$/, '').trim() : '', v, u });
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
    if (n === 1) return [una(t)]; const s = t.trim().replace(/^\(|\)$/g, ''), Y = s.split(/;|,\s+|\s+y\s+/), L = / y /.test(s) && Y.length === n ? Y : s.includes(';') ? s.split(';') : s.split(/,\s+/).length === n ? s.split(/,\s+/) : s.split(',').length === n ? s.split(',') : s.split(/\s+/); return L.map(una);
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
  raiz.RES = { valores, compara, lee, numero, casi };
})(typeof window !== 'undefined' ? window : globalThis);
