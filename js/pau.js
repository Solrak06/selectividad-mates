/* Los exámenes de Matemáticas de Madrid: enunciado y solución propia, escritos en data/pau/<mat|cs>-<año>.js:

     PAU('mat', String.raw`
       # 1.27.5                    el problema (el mismo número que en data/mat.js); «# 4.9.5 5.8.2», si es el mismo con dos números
       texto del enunciado          un párrafo por línea; «a) (1 punto) …» y «b.1) …» son apartados; «* …», un punto de una lista; $$…$$, fórmula aparte;
                                    [graf x0 x1 y0 y1 | x,y x,y … | qué se ve], una gráfica de tramos rectos ([curva …], suave: x,y,pendiente);
                                    [zonas x0 x1 y0 y1 | Rótulo: x,y x,y … / a,b,c a,b,c … | …], recintos con sus rectas ax + by = c
                                    [tabla ; Cabecera ; Cabecera | Fila ; dato ; dato | …], una tabla, y [forma x0 x1 y0 y1 | x,y x,y … / … | x,y rótulo / … | qué se ve], un dibujo sin ejes
                                    [img archivo | pie | qué se ve], una imagen de data/pau-img; «| texto», un párrafo del documento que se comenta; [pdf Leer el texto], un enlace al examen oficial
       ~ Título | tema tema         de qué va y qué lecciones toca
       > idea                       por dónde se entra
       ## a)                        un apartado de la solución; sin él, va todo seguido
       - paso
       = resultado
       ! error frecuente
     Y, además, en las preguntas de otras materias:
       %e escena                    el dibujo del enunciado, con la sintaxis de js/escenas*.js; %s escena, el de la solución; %a escena, debajo de un «## a)», el de ese apartado solo
       [tabla …]                    detrás de un paso, una tabla que sale con él
       - paso ^2                    al llegar a este paso, el dibujo de la solución avanza al suyo (el 2; se cuentan desde 0)
       + 0.5 | qué se mira | palabra, otra/sinónimo    lo que tiene que llevar una respuesta escrita, con sus puntos; las palabras lo buscan en el texto del alumno
       : 1 | ~Jaén | 0.1           una respuesta corta que se corrige sola: rótulo, lo que se da por bueno (varias con «/»; con «~» se perdona una letra) y puntos;
                                    «: Rótulo | *Verdadero ; Falso | 0.5», para elegir: la buena lleva *
       f: ley-gravitacion campo     las fórmulas que pide (ids de data/formulas)
     `);

   Atajos dentro de las fórmulas: \M{1 2;3 4} matriz, \D{…} determinante, \A{1 2 | 3;…} matriz ampliada, 0.5 → 0,5, => ⇒, -> →, <=, >=, * ·
   Una línea que empieza por «%» es un comentario. Lo que no trae «~» solo pone el enunciado: su explicación está en data/explicaciones.js. Prueba: python -I pruebas/pau.py
   PAU.examen(materia, id, año, convocatoria, dirección del PDF, texto) apunta un examen entero de otra materia (data/pau/<materia>.js): cada pregunta empieza por «# 2A | 2,5 | Bloque | Título» (con « | elige 2», de las que llevan ese número se hacen dos; con « | mejores 5», cuentan sus cinco mejores apartados). Las que
   comparten número son opciones: se elige una. */
(function (raiz) {
  'use strict';
  const EN = raiz.ENUN = raiz.ENUN || {}, esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // {…} equilibrado a partir de la llave de i
  const llaves = (s, i) => { let n = 0; for (let j = i; j < s.length; j++) { if (s[j] === '{') n++; else if (s[j] === '}' && !--n) return j; } return s.length; };
  const celdas = s => { const F = []; let f = [], c = '', n = 0; for (const x of s.trim() + ';') { if (x === '{') n++; if (x === '}') n--; if (!n && (x === ' ' || x === ';')) { if (c) f.push(c); c = ''; if (x === ';') { if (f.length) F.push(f); f = []; } } else c += x; } return F; };
  const CAJA = { M: ['(', ')'], D: ['|', '|'], A: ['(', ')'] };
  function cajas(s) {
    for (let m; (m = /\\([MDA])\{/.exec(s));) { const i = m.index, j = llaves(s, i + 2), F = celdas(s.slice(i + 3, j)), b = F[0].indexOf('|'), n = F[0].length - (b < 0 ? 0 : 1), [p, q] = CAJA[m[1]]; s = s.slice(0, i) + (m[1] === 'A' ? `\\left(\\begin{array}{${'c'.repeat(b)}|${'c'.repeat(n - b)}}${F.map(f => f.filter(x => x !== '|').join('&')).join('\\\\')}\\end{array}\\right)` : `\\begin{${p === '(' ? 'p' : 'v'}matrix}${F.map(f => f.join('&')).join('\\\\')}\\end{${q === ')' ? 'p' : 'v'}matrix}`) + s.slice(j + 1); }
    return s;
  }
  const mate = s => cajas(s).replace(/(\d)\.(?=\d)/g, '$1{,}').replace(/<=>/g, '\\Leftrightarrow ').replace(/=>/g, '\\Rightarrow ').replace(/->/g, '\\to ').replace(/<=/g, '\\le ').replace(/>=/g, '\\ge ').replace(/</g, '\\lt ').replace(/>/g, '\\gt ').replace(/\*/g, '\\cdot ').replace(/&/g, '&amp;');
  // las fórmulas por un lado y el texto por otro: ni el uno estropea a las otras ni al revés
  // las fórmulas se apartan antes de poner negritas y cursivas, para que una cursiva pueda llevar fórmulas dentro
  const linea = s => { const F = []; return esc(s.replace(/\\\*/g, '\u0003').replace(/\$\$[^$]+\$\$|\$[^$]+\$/g, x => { F.push(x[1] === '$' ? `$$${mate(x.slice(2, -2))}$$` : `$${mate(x.slice(1, -1))}$`); return `\u0002${F.length - 1}\u0002`; })).replace(/\*\*\*([^*]+)\*\*\*/g, '<b><i>$1</i></b>').replace(/\*\*((?:[^*]|\*[^*]+\*(?!\*(?!\*)))+)\*\*/g, '<b>$1</b>').replace(/\*([^*]+)\*/g, '<i>$1</i>').replace(/([A-Z])_([a-z]|[LC])(?![a-záéíóú_])/g, '$1<sub>$2</sub>').replace(/\u0002(\d+)\u0002/g, (_, i) => F[i]).replace(/\u0003/g, '*'); };
  // [graf x0 x1 y0 y1 | x,y x,y … | qué se ve]: una gráfica hecha de tramos rectos, con su cuadrícula; « / » separa los trozos sueltos
  // [curva …]: igual, con x,y,pendiente en cada punto y la línea suave entre ellos. Trozos aparte: «p x,y» un punto, «o x,y» un punto hueco y
  // «s x0 x1» sombrea lo que hay entre el primer trozo y el eje. Detrás de y1 pueden ir los píxeles por unidad (ancho y alto) y cada cuánto se numera cada eje
  function graf(t, suave) {
    const [r, p, d] = t.split('|').map(x => x.trim()), [a, b, c, e, ux = 24, uy = ux, px = 1, py = 1] = r.split(/\s+/).map(Number), X = x => +((x - a) * ux + 4).toFixed(1), Y = y => +((e - y) * uy + 4).toFixed(1), n = (u, v, q) => Array.from({ length: Math.floor(v / q + 1e-9) - Math.ceil(u / q - 1e-9) + 1 }, (_, i) => +((Math.ceil(u / q - 1e-9) + i) * q).toFixed(4)), W = (b - a) * ux + 8, H = (e - c) * uy + 8, sg = x => String(x).replace('-', '−').replace('.', ',');
    const T = [], M = [], S = [], tr = P => P.map((q, i) => { if (!i) return `M${X(q[0])} ${Y(q[1])}`; if (!suave) return `L${X(q[0])} ${Y(q[1])}`; const o = P[i - 1], k = (q[0] - o[0]) / 3; return `C${X(o[0] + k)} ${Y(o[1] + k * o[2])} ${X(q[0] - k)} ${Y(q[1] - k * q[2])} ${X(q[0])} ${Y(q[1])}`; }).join('');
    p.split('/').forEach(z => { z = z.trim(); const m = z.match(/^([pos]) (.+)$/); if (!m) T.push(z.split(/\s+/).map(q => q.split(',').map(Number))); else if (m[1] === 's') S.push(m[2].split(' ').map(Number)); else M.push([...m[2].split(',').map(Number), m[1] === 'o']); });
    const gl = n(c, e, py).some(y => y && y > c && y < e) && X(0) < 26 ? 26 : 0, ar = Y(0) < 16, gt = ar ? 14 : 0, gb = H - Y(0) < 16 ? 14 : 0; // sitio para los números cuando el eje va en el borde
    return `<svg class="grafe" viewBox="${-gl} ${-gt} ${W + gl} ${H + gt + gb}" width="${Math.round((W + gl) * 1.4)}" role="img" aria-label="${esc(d || 'Gráfica')}"><path class="cua" d="${n(a, b, px).map(x => `M${X(x)} 4V${H - 4}`).join('')}${n(c, e, py).map(y => `M4 ${Y(y)}H${W - 4}`).join('')}"/>${S.map(([u, v]) => { const P = T[0].filter(q => q[0] >= u && q[0] <= v); return `<path class="som" d="${tr(P)}L${X(v)} ${Y(0)}H${X(u)}Z"/>`; }).join('')}<path class="eje" d="M${X(0)} 4V${H - 4}M4 ${Y(0)}H${W - 4}"/><path class="cur" d="${T.map(tr).join('')}"/>${M.map(([x, y, o]) => `<circle${o ? ' class="hue"' : ''} cx="${X(x)}" cy="${Y(y)}" r="${o ? 3.4 : 3.6}"/>`).join('')}${n(a, b, px).filter(x => x && x > a && x < b).map(x => `<text x="${X(x)}" y="${Y(0) + (ar ? -4 : 11)}" text-anchor="middle">${sg(x)}</text>`).join('')}${n(c, e, py).filter(y => y && y > c && y < e).map(y => `<text x="${X(0) - 4}" y="${Y(y) + 3.5}" text-anchor="end">${sg(y)}</text>`).join('')}</svg>`;
  }
  // [zonas x0 x1 y0 y1 | Rótulo: x,y x,y … / a,b,c a,b,c … | …]: recintos sombreados, cada uno con sus rectas ax + by = c
  function zonas(t) {
    const [r, ...G] = t.split('|').map(x => x.trim()), [a, b, c, e] = r.split(/\s+/).map(Number), U = 160 / Math.max(b - a, e - c), W = (b - a) * U + 8, H = (e - c) * U + 8, X = x => +((x - a) * U + 4).toFixed(1), Y = y => +((e - y) * U + 4).toFixed(1), pt = q => q.split(',').map(Number), marca = (u, v) => { const p = v - u > 8 ? 2 : 1, o = []; for (let i = Math.ceil(u / p) * p; i < v; i += p) if (i && i > u) o.push(i); return o; };
    return `<div class="zonas">${G.map(g => {
      const [, rot, pol, rec] = g.match(/^([^:]*):([^/]*)(?:\/(.*))?$/), P = pol.trim().split(/\s+/).map(pt);
      const lin = (rec || '').trim().split(/\s+/).filter(Boolean).map(pt).map(([m, n, k]) => { const s = []; const mete = (x, y) => { if (x >= a - 1e-9 && x <= b + 1e-9 && y >= c - 1e-9 && y <= e + 1e-9 && !s.some(q => Math.hypot(q[0] - x, q[1] - y) < 1e-6)) s.push([x, y]); }; if (n) { mete(a, (k - m * a) / n); mete(b, (k - m * b) / n); } if (m) { mete((k - n * c) / m, c); mete((k - n * e) / m, e); } return s.length > 1 ? `M${X(s[0][0])} ${Y(s[0][1])}L${X(s[1][0])} ${Y(s[1][1])}` : ''; }).join('');
      return `<figure><svg class="grafe" viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="${esc(`${rot.trim()}: recinto de vértices ${P.map(q => `(${q.map(n => String(n).replace('.', ',')).join('; ')})`).join(', ')}`)}"><path class="eje" d="M${X(0)} 4V${H - 4}M4 ${Y(0)}H${W - 4}"/><path class="rec" d="${lin}"/><path class="zon" d="M${P.map(q => `${X(q[0])} ${Y(q[1])}`).join('L')}Z"/>${P.map(q => `<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="2.6"/>`).join('')}${marca(a, b).map(x => `<text x="${X(x)}" y="${Y(0) + 11}" text-anchor="middle">${String(x).replace('-', '−')}</text>`).join('')}${marca(c, e).map(y => `<text x="${X(0) - 4}" y="${Y(y) + 3.5}" text-anchor="end">${String(y).replace('-', '−')}</text>`).join('')}</svg>${rot.trim() ? `<figcaption>${esc(rot.trim())}</figcaption>` : ''}</figure>`;
    }).join('')}</div>`;
  }
  // [tabla ; Nitrógeno ; Oxígeno | A ; 80 % ; 20 % | …]: la primera fila es la cabecera y la primera celda de cada fila, su nombre
  const tabla = t => { const F = t.split('|').map(f => f.split(';').map(c => linea(c.trim()))); return `<div class="tabla-enu"><table><thead><tr>${F[0].map(c => c ? `<th scope="col">${c}</th>` : '<td></td>').join('')}</tr></thead><tbody>${F.slice(1).map(f => `<tr>${f.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`; };
  // [forma x0 x1 y0 y1 | x,y x,y … / x,y x,y … | x,y rótulo / … | qué se ve]: un dibujo de líneas sin ejes; con «r» detrás de un círculo «cx,cy,r»
  function forma(t) {
    const [r, l, n, d] = t.split('|').map(x => x.trim()), [a, b, c, e] = r.split(/\s+/).map(Number), U = Math.min(260 / (b - a), 190 / (e - c)), W = (b - a) * U + 8, H = (e - c) * U + 8, X = x => +((x - a) * U + 4).toFixed(1), Y = y => +((e - y) * U + 4).toFixed(1);
    return `<svg class="grafe" viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="${esc(d || 'Figura')}">${l.split('/').map(p => { const P = p.trim().split(/\s+/).map(q => q.split(',').map(Number)); return P.length === 1 ? `<circle class="cur" cx="${X(P[0][0])}" cy="${Y(P[0][1])}" r="${+(P[0][2] * U).toFixed(1)}"/>` : `<path class="cur" d="M${P.map(q => `${X(q[0])} ${Y(q[1])}`).join('L')}"/>`; }).join('')}${(n || '').split('/').filter(q => q.trim()).map(q => { const [, x, y, s] = q.trim().match(/^([-\d.]+),([-\d.]+) (.+)$/); return `<text class="rot" x="${X(+x)}" y="${Y(+y) + 4}" text-anchor="middle">${esc(s)}</text>`; }).join('')}</svg>`;
  }
  function enunciado(L) {
    let h = '', ul = 0, bq = 0; for (const l of L) {
      const ci = l.match(/^\| (.+)/); if (!!ci !== !!bq) { h += (ul ? '</ul>' : '') + (ci ? '<blockquote>' : '</blockquote>'); ul = 0; bq = !!ci; } if (ci) { h += `<p>${linea(ci[1])}</p>`; continue; }
      const pd = l.match(/^\[pdf (.+)\]$/); if (pd) { h += `${ul ? '</ul>' : ''}<p><a class="enlace" data-pdf target="_blank" rel="noopener">${linea(pd[1])}</a></p>`; ul = 0; continue; }
      const im = l.match(/^\[img ([\w-]+) \| ([^|]*?) \| ([^|]+)\]$/); if (im) { h += `${ul ? '</ul>' : ''}<figure class="enu-f"><img src="data/pau-img/${im[1]}.webp" alt="${esc(im[3])}">${im[2] ? `<figcaption>${linea(im[2])}</figcaption>` : ''}</figure>`; ul = 0; continue; }
      const gr = l.match(/^\[(graf|curva) (.+)\]$/); if (gr) { h += (ul ? '</ul>' : '') + graf(gr[2], gr[1] === 'curva'); ul = 0; continue; }
      const zo = l.match(/^\[zonas (.+)\]$/); if (zo) { h += (ul ? '</ul>' : '') + zonas(zo[1]); ul = 0; continue; }
      const tf = l.match(/^\[(tabla|forma) (.+)\]$/); if (tf) { h += (ul ? '</ul>' : '') + (tf[1] === 'tabla' ? tabla : forma)(tf[2]); ul = 0; continue; }
      const p = l.match(/^\* (.+)/), a = l.match(/^([a-j](?:\.\d|\.[a-z])?|[ivI]{1,3}|\d)\) (?:\(([\d,.]+) puntos?\) ?)?(.*)/); if (!!p !== !!ul) { h += ul ? '</ul>' : '<ul>'; ul = !!p; }
      h += p ? `<li>${linea(p[1])}</li>` : a ? `<div class="ap${/\./.test(a[1]) ? ' sub' : ''}"><b>${a[1]})</b><p>${linea(a[3])}${a[2] ? ` <small>${a[2].replace('.', ',')} ${a[2] === '1' ? 'punto' : 'puntos'}</small>` : ''}</p></div>` : `<p>${linea(l)}</p>`;
    } return h + (ul ? '</ul>' : '') + (bq ? '</blockquote>' : '');
  }
  // un problema: su enunciado y, si trae «~», su explicación
  function lee(txt) {
    const L = []; let e = null, a = null, dib = ''; const ap = n => (e.apartados.push(a = { label: n, pasos: [], resultado: '' }), a), paso = x => { const q = x.match(/^(.*\S) \^(\d+)$/), z = a || ap(''); if (q) (z.en = z.en || [])[z.pasos.length] = +q[2]; z.pasos.push(linea(q ? q[1] : x)); };
    txt.split('\n').forEach(cr => {
      const l = cr.trim(); let x; if ((x = l.match(/^%([esa]) (.+)/))) { if (x[1] === 'e') dib = x[2]; else if (x[1] === 's') e.esc = x[2]; else a.esc = x[2]; return; } if (!l || l[0] === '%') return; if ((x = l.match(/^~ ([^|]+)\|(.*)$/))) { e = { tema: x[1].trim(), idea: '', apartados: [], errores: [], teoria: x[2].trim().split(/\s+/), propia: 1 }; return; } if (!e) { L.push(l); return; }
      if ((x = l.match(/^> (.+)/))) e.idea = linea(x[1]); else if ((x = l.match(/^## (.+)/))) ap(linea(x[1])); else if ((x = l.match(/^! (.+)/))) e.errores.push(linea(x[1])); else if ((x = l.match(/^- (.+)/))) paso(x[1]); else if ((x = l.match(/^\[tabla (.+)\]$/)) && a && a.pasos.length) a.pasos[a.pasos.length - 1] += tabla(x[1]); else if ((x = l.match(/^\+ ([\d.]+) \| ([^|]+?)(?: \| (.+))?$/))) { const z = a || ap(''); (z.rub = z.rub || []).push({ p: +x[1], t: linea(x[2]), w: (x[3] || '').split(',').map(q => q.trim()).filter(Boolean) }); } else if ((x = l.match(/^: ([^|]+?) \| ([^|]+?) \| ([\d.]+)$/))) { const z = a || ap(''), o = / ; /.test(x[2]) && x[2].split(' ; ').map(q => q.trim()); (z.cor = z.cor || []).push({ n: linea(x[1]), p: +x[3], o: o && o.map(q => linea(q.replace(/^\*/, ''))), v: o ? [linea(o.find(q => q[0] === '*').slice(1))] : x[2].split('/').map(q => q.trim()) }); } else if (e && (x = l.match(/^f: (.+)/))) e.form = x[1].trim().split(/\s+/); else if ((x = l.match(/^= (.+)/))) (a || ap('')).resultado = linea(x[1]); else throw new Error(`Línea que no se entiende: ${l}`);
    }); if (e) e.apartados.forEach(z => { if (z.cor && !z.resultado) z.resultado = `<span class="corr">${z.cor.map(c => `<span><b>${c.n}</b> ${c.v[0].replace(/^~/, '')}</span>`).join('')}</span>`; }); return [enunciado(L), e, dib];
  }
  // la fórmula escrita en una línea de texto, para las listas y el buscador; null si no cabe en una línea (matrices, límites, integrales…)
  const GR = { alpha: 'α', beta: 'β', gamma: 'γ', lambda: 'λ', mu: 'μ', sigma: 'σ', pi: 'π', theta: 'θ', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', in: '∈', infty: '∞', cdot: '·', times: '×', pm: '±', cap: '∩', cup: '∪', equiv: '≡', to: '→', approx: '≈', perp: '⊥', sin: 'sen ', cos: 'cos ', tan: 'tan ', ln: 'ln ', quad: ' ', qquad: ' ', dots: '…', ldots: '…', mid: '|', R: 'ℝ', setminus: '∖' }, SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻', '+': '⁺', n: 'ⁿ', x: 'ˣ', t: 'ᵗ' };
  const formula = t => {
    let s = t.replace(/\\(?:left|right|displaystyle|,|;|!)/g, '').replace(/\\mathbb\s*\{?R\}?/g, '\\R ').replace(/\\(?:text|mathrm|operatorname)\{([^{}]*)\}/g, '$1').replace(/\\(?:vec|overrightarrow|widehat|hat)\s*(?:\{([^{}]*)\}|(\w))/g, (_, a, b) => a || b).replace(/<=>/g, '⇔').replace(/=>/g, '⇒').replace(/->/g, '→').replace(/<=/g, '≤').replace(/>=/g, '≥').replace(/\*/g, '·').replace(/(\d)\.(?=\d)/g, '$1,');
    const uno = x => /^[\wπ,]+$/.test(x) ? x : `(${x})`; for (let i = 0; i < 4; i++) s = s.replace(/\\[dt]?frac\s*(?:\{([^{}]*)\}|(\d))\s*(?:\{([^{}]*)\}|(\w))/g, (_, a, b, c, d, i, z) => { const q = `${uno(a ?? b)}/${uno(c ?? d)}`; return /^\s*[a-zA-Z(\\]/.test(z.slice(i + _.length)) ? `(${q})` : q; }).replace(/\\sqrt\{([^{}]*)\}/g, (_, a) => `√${uno(a)}`).replace(/\\sqrt\s*(\w)/g, '√$1');
    s = s.replace(/\^\{?\\infty\}?/g, '⌃∞').replace(/\^(?:\{([^{}]*)\}|(\w))/g, (_, a, b) => { const e = a ?? b; return [...e].every(c => SUP[c]) ? [...e].map(c => SUP[c]).join('') : `^${uno(e)}`; }).replace(/_(?:\{(\d+)\}|(\d))/g, (_, a, b) => [...(a ?? b)].map(d => '₀₁₂₃₄₅₆₇₈₉'[d]).join('')).replace(/\\([a-zA-Z]+) ?/g, (q, n) => GR[n] || q).replace(/\\([{}])/g, (_, c) => c === '{' ? '⦃' : '⦄').replace(/\\ /g, ' ');
    return /[\\{}&_]|\^(?!\()/.test(s) ? null : s.replace(/⌃/g, '^').replace(/⦃/g, '{').replace(/⦄/g, '}').replace(/-/g, '−').replace(/\s+/g, ' ').trim();
  };
  const CRUDO = {}, renglones = k => (CRUDO[k] || '').split(/\n\s*~ /)[0].split('\n').map(l => l.trim()).filter(l => l && !/^[%[|]/.test(l)), limpia = t => t.replace(/\*+([^*]+)\*+/g, '$1').replace(/([A-Za-z])_(?=[a-z]{1,3}\b)/g, '$1');
  const llano = k => renglones(k).map(l => l.replace(/^\* /, '').split(/(\$\$?[^$]+\$\$?)/).map((x, i) => i % 2 ? formula(x.replace(/\$/g, '')) ?? '' : limpia(x)).join('')).join(' ').replace(/\s+/g, ' ').trim();
  // de qué va, en una línea: el principio hasta la primera fórmula que no cabe y lo que pide el primer apartado
  const COLA = /(\s+(se pide|se (sabe|verifica|cumple)|además|definida por|dad[oa]s? por|dad[oa]s?|definida|para (el|la|los|las) (que|cual|cuales)|tal(es)? que|siguientes?|donde|y|e|o|de|es|por|para|con|que|a|las?|los?|el|si|en|una?|ecuaci[oó]n(es)?|matri(z|ces)|sistema|funci[oó]n|expresi[oó]n))*[\s:,;.]*$/i;
  function titulo(k) {
    const L = renglones(k), AP = /^([a-j](?:\.\d)?)\) (?:\([\d,.]+ puntos?\) ?)?/, corta = t => { let o = '', roto = false; for (const [i, x] of t.replace(/^\* /, '').split(/(\$\$?[^$]+\$\$?)/).entries()) { if (!(i % 2)) { o += limpia(x); continue; } const g = formula(x.replace(/\$/g, '')); if (g === null || g.length > 46) { roto = true; break; } o += g; } return [roto || /se pide\W*$|:$/.test(o) ? o.replace(COLA, '') : o.trim(), roto]; };
    const n = L.findIndex(l => AP.test(l)), ini = L.slice(0, n < 0 ? L.length : n).join(' ').replace(/^Responda [^:.]*[:.](\s*a\) o b\)\.)?\s*/, '').replace(/^Se pide\W*$/, ''); let [t, roto] = ini ? corta(ini) : ['', true];
    if (n >= 0 && (roto || t.length < 90)) { const q = L.slice(n).filter(l => AP.test(l)).map(l => corta(l.replace(AP, ''))[0]).find(x => x.split(' ').length > 2); if (roto && t.length < 16) t = ''; if (q) t = `${t.replace(/[\s.:,;]+$/, '')}${t ? (roto ? '… ' : '. ') : ''}${q}`; }
    return t.length < 26 || roto && t.length < 46 && !t.includes('… ') && !/[a-zñáéíóú]\.$/.test(t) ? tema(k) : t;
  }
  const tema = k => raiz.EXPL[k].tema.split(' / ')[0].replace(/\$([^$]+)\$/g, (_, x) => formula(x) ?? '…'); // de qué va, en pocas palabras
  // al cargar solo se parte el texto: cada problema se traduce la primera vez que alguien lo pide
  raiz.PAU = (m, txt) => {
    const X = raiz.EXPL = raiz.EXPL || {}, pon = (O, k, f) => Object.defineProperty(O, k, { configurable: true, enumerable: true, get: f });
    ('\n' + txt).split(/\n\s*# (?=\d)/).slice(1).forEach(t => { const i = t.indexOf('\n'), c = t.slice(i); let r = null; const que = () => r || (r = lee(c)); t.slice(0, i).trim().split(/\s+/).forEach(id => { const k = `${m}:${id}`; CRUDO[k] = c; pon(EN, k, () => que()[0]); if (/\n\s*~ /.test(c)) pon(X, k, () => que()[1]); }); });
  };
  // los puntos de cada apartado, según el enunciado: { 'a)': 1, 'b.1)': 1 }; en solo, los que se eligen entre varios; op, si la pregunta entera es «responda a una de las dos, a o b»
  const puntos = k => { const P = {}, X = {}, solo = new Set(); let pa = '', pp = 0, op = false; renglones(k).forEach(l => { if (!pa && /(?:^|\. )Respond\S+ [^.]*\b(?:una de las|uno de los)\b/.test(l)) op = true; const x = l.match(/^([a-j](?:\.\d|\.[a-z])?|\d)\) (?:\(([\d.,]+) puntos?\) ?)?(.*)/); if (!x) return; X[x[1] + ')'] = x[3]; const n = x[2] ? +x[2].replace(',', '.') : 0; if (x[1].length > 1) { if (n) P[x[1] + ')'] = n; else if (pp) { P[x[1] + ')'] = pp; solo.add(x[1] + ')'); } } else { pa = x[1]; pp = /solo|uno de|una de|elija|escoja/i.test(x[3]) ? n : 0; if (n) P[pa + ')'] = n; } }); return { P, X, solo, op, mej: MEJ[k] }; }, MEJ = {};
  const ESC = raiz.ENUNESC = raiz.ENUNESC || {}; // el dibujo del enunciado
  raiz.PAU.examen = (m, id, y, c, u, txt) => {
    const D = (raiz.DATA = raiz.DATA || {}), L = D[m] = D[m] || [];
    ('\n' + txt).split(/\n\s*# (?=\d)/).slice(1).forEach(t => {
      const i = t.indexOf('\n'), [n, pt, b, tit, mas] = t.slice(0, i).split(' | ').map(x => x.trim()), c_ = t.slice(i), pid = `${id}.${n}`, k = `${m}:${pid}`; let r = null; const que = () => { if (!r) { r = lee(c_); r[0] = r[0].replace(' data-pdf ', ` href="${esc(u)}" `); } return r; }, pon = (O, f) => Object.defineProperty(O, k, { configurable: true, enumerable: true, get: f });
      L.push({ id: pid, n, b, y, c, x: `${y}|${c}`, p: +pt.replace(',', '.'), u, tit, ...(/^elige/.test(mas) ? { el: +mas.slice(6) } : {}) }); if (/^mejores/.test(mas)) MEJ[k] = +mas.slice(8); CRUDO[k] = c_; pon(EN, () => que()[0]); pon(raiz.EXPL = raiz.EXPL || {}, () => que()[1]); pon(ESC, () => que()[2]);
    });
  };
  Object.assign(raiz.PAU, { linea, mate, llano, titulo, tema, puntos }); if (typeof module !== 'undefined' && module.exports) module.exports = raiz.PAU;
})(typeof window !== 'undefined' ? window : globalThis);
