/* Una pregunta de examen que se hace en pantalla (window.PREG): el enunciado con su dibujo y, al lado, la hoja de respuesta.
   Lo que da un número se escribe y se comprueba (js/resultado.js); lo que se redacta se escribe y se compara con la lista de lo que tiene que llevar («+ 0.5 | …» en data/pau);
   lo demás se hace en papel y se corrige con la solución. Las pistas salen de los pasos de la solución, de una en una. La usan js/mates.js en el problema suelto y en el examen.
   PREG.monta(el, q, o): q = { k: 'fisica:27m.2A', m, pts, cab }, o = { modo: 'practica' | 'examen' | 'corregido', R (lo escrito y las notas), alCambiar(R, puntos) } */
(function () {
  'use strict';
  const { $, $$, esc, norm, formulas } = N, { pieza, gesto, QUIETO } = PIEZAS, coma = n => String(+n.toFixed(2)).replace('.', ','), P_ = n => `${coma(n)} ${n === 1 ? 'punto' : 'puntos'}`;
  // «responda a una de las dos, a o b»: los apartados de cada opción por su lado; si no hay que elegir, todos juntos
  const opciones = A => [...new Set(A.map(a => a.op))].map(o => A.filter(a => a.op === o));
  // los apartados de una pregunta con sus puntos: V, los números que se piden; rub, lo que tiene que llevar lo escrito; alt, el grupo del que se elige uno
  function partes(k, pts) {
    const { P, X, solo, op, mej } = PAU.puntos(k), A = EXPL[k].apartados.map((a, i) => { const n = a.label.match(/^[a-j](?:\.\w)?\)/), id = n ? n[0] : ''; return { i, id, n: a.label, x: X[id] || '', V: a.rub || a.cor ? null : RES.valores(a.resultado), cor: a.cor, rub: a.rub, pasos: a.pasos, p: P[id] || (a.cor || a.rub || []).reduce((s, r) => s + r.p, 0), alt: solo.has(id) ? id[0] : '', op: op ? id[0] || '' : '' }; });
    // «a) i)» y «a) ii)» se reparten los puntos de a): lo que no se llevan las listas, a partes iguales
    const S = {}; A.forEach(a => { if (a.id && !a.alt) (S[a.id] = S[a.id] || []).push(a); }); Object.values(S).forEach(g => { if (g.length < 2) return; const L = g.filter(a => a.rub || a.cor), F = g.filter(a => !a.rub && !a.cor); L.forEach(a => { a.p = (a.rub || a.cor).reduce((s, r) => s + r.p, 0); }); F.forEach(a => { a.p = Math.max(P[a.id] - L.reduce((s, a2) => s + a2.p, 0), 0) / F.length; }); });
    opciones(A).forEach(L => { if (L.some(a => !a.p)) { const G = new Set(L.map(a => a.alt || a.i)); L.forEach(a => { a.p = pts / G.size; }); } }); A.mej = mej; return A;
  }
  // de lo que se elige uno solo cuenta el mejor; si se eligen cinco de diez, los cinco mejores
  const junta = (A, G) => { const L = Object.values(G).sort((x, y) => y - x); return (A.mej ? L.slice(0, A.mej) : L).reduce((x, y) => x + y, 0); };
  // de las dos opciones cuenta la que mejor haya salido
  const suma = (A, R) => Math.max(...opciones(A).map(L => { const G = {}; L.forEach(a => { const g = a.alt || a.i, v = (R.g[a.i] || 0) * a.p; G[g] = Math.max(G[g] || 0, v); }); return junta(A, G); }));
  const total = A => Math.max(...opciones(A).map(L => { const G = {}; L.forEach(a => { G[a.alt || a.i] = a.p; }); return junta(A, G); }));
  // ¿está puntuado todo lo que hay que hacer? Basta con una de las opciones, con uno de los que se eligen o con los que piden
  const hecha = (A, R) => { const ya = a => !!R && R.g[a.i] !== undefined; return A.mej ? A.filter(ya).length >= A.mej : opciones(A).some(L => L.every(a => ya(a) || a.alt && L.some(b => b.alt === a.alt && ya(b)))); };
  // una respuesta corta: sin mayúsculas, tildes ni artículo; las que llevan «~» perdonan una letra
  const suelto = x => x.replace(/[’‘´`]/g, "'").replace(/\bcan't\b/g, 'can not').replace(/\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not').replace(/'ve\b/g, ' have').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will').replace(/\bi'm\b/g, 'i am'); // isn't y is not son lo mismo
  const pelo = x => suelto(norm(x)).replace(/[^\p{L}\p{N}\s'-]/gu, ' ').replace(/\s+/g, ' ').trim().replace(/^(el|la|los|las|provincia de|the) /, '');
  const cerca = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; return [[1, 1], [1, 0], [0, 1]].some(([x, y]) => a.slice(i + x) === b.slice(i + y)); };
  const acierta = (c, t) => !!t && (c.o ? t === c.v[0] : c.v.some(v => { const a = pelo(v.replace(/^~/, '')), b = pelo(t); return a === b || v[0] === '~' && a.length > 4 && cerca(a, b); }));
  // una frase que no coincide: hasta dónde va bien, comparada con la que más se le parece
  const hasta = (c, t) => { const W = t.trim().split(/\s+/), y = pelo(t); if (!c.o && c.v.some(v => { const a = pelo(v.replace(/^~/, '')); return a.length > 4 && a !== y && cerca(a, y); })) return 'Casi: falla una letra. Mira cómo se escribe.'; if (c.o || W.length < 3 || c.v[0].split(' ').length < 4) return ''; let n = 0; for (let i = 1; i <= W.length; i++) { const p = pelo(W.slice(0, i).join(' ')); if (c.v.some(v => (pelo(v) + ' ').startsWith(p + ' '))) n = i; } return !n ? 'Fíjate en cómo empieza: ahí ya cambia.' : n === W.length ? 'Vas bien, pero la frase no está entera.' : `Vas bien hasta «${W.slice(0, n).join(' ')}». Mira lo que va después.`; };
  const parte = (a, x) => a.cor.reduce((s, c, j) => s + (acierta(c, x[j]) ? c.p : 0), 0) / a.cor.reduce((s, c) => s + c.p, 0);
  // ¿está en el texto? «palabra/sinónimo»: vale cualquiera; una palabra larga vale también sin su final
  const raices = w => norm(w).split(' ').map(x => x.length > 6 ? x.slice(0, -2) : x);
  const esta = (T, w) => w.split('/').some(q => raices(q.trim()).every(x => T.includes(x)));
  // «sp³», «CO₂», «x^2» y «82 500» se leen como sp3, co2, x2 y 82500
  const lisa = t => { const T = norm(String(t || '').normalize('NFKC')).replace(/[\^_]/g, ''); return `${T} ${T.replace(/(\d)[ .\u00a0](?=\d{3}(?!\d))/g, '$1')}`; };
  const hallado = (t, r) => { const T = lisa(t); return r.w.length ? r.w.every(w => esta(T, w)) : false; };
  const vacia = () => ({ a: {}, g: {}, t: {}, p: 0, s: 0 });
  // corrige lo que se puede corregir solo; devuelve si había algo escrito
  function corrige(A, R) {
    A.forEach(a => {
      const x = R.a[a.i]; if (a.V) { if (!x || !x.some(z => z.trim())) return; const ok = aciertos(a.V, x).every(z => z.ok); if (ok) R.g[a.i] = 1; else if (R.g[a.i] === undefined || R.g[a.i] === 1) R.g[a.i] = 0; }
      else if (a.cor) { if (x && x.some(z => z && z.trim())) R.g[a.i] = parte(a, x); }
      else if (a.rub && x && x.trim() && !R.t[a.i]) { R.t[a.i] = a.rub.map(r => hallado(x, r)); R.g[a.i] = nota(a, R.t[a.i]); }
    });
  }
  const nota = (a, t) => a.rub.reduce((s, r, j) => s + (t[j] ? r.p : 0), 0) / a.rub.reduce((s, r) => s + r.p, 0);
  // varios resultados con el mismo nombre (x = 1 y x = −1) valen en cualquier orden, y también los puntos, planos y matrices a los que cada uno pone la letra que quiere: C y D, S₁ y S₂
  const tipo = v => v.eq || v.m || v.v.length > 1 ? v.n.replace(/\$/g, '').replace(/^[A-Z]?$/, '·').replace(/_\d$/, '_') + (v.m || '') : v.n;
  function aciertos(V, x) {
    const O = V.map((v, j) => RES.mira(v, x[j] || '')); if (O.every(o => o.ok) || new Set(V.map(tipo)).size === V.length) return O; const libre = new Set(V.keys());
    return V.map((v, j) => { const k = [...libre].find(k => tipo(V[k]) === tipo(v) && RES.mira(V[k], x[j] || '').ok); if (k === undefined) return O[j].ok ? { ok: false, h: 'Ese ya lo has puesto.' } : O[j]; libre.delete(k); return RES.mira(V[k], x[j]); });
  }

  const CIFRA = { 2: 'dos', 3: 'tres', 4: 'cuatro', 5: 'cinco', 6: 'seis' };
  // «a) i) *Eodem die… venerunt*»: lo que va detrás de la letra dice qué trozo toca aquí
  const tras = a => a.id ? a.n.slice(a.id.length).trim() : '', cifra = a => (tras(a).match(/^[ivx]+\)$/) ? a.n : a.id), resto = a => { const t = tras(a); return t && !/^[ivx]+\)$/.test(t) ? `<p class="rp-y">${t}</p>` : ''; };
  const LAMINA = /^(dibujo|diseno|expresion)/; // lo que se dibuja se hace en papel: no se pide texto si la lista de lo que lleva no busca palabras
  const ALGO = [['Mal', 0], ['A medias', .5], ['Bien', 1]];
  function monta(el, q, o = {}) {
    const E = EXPL[q.k], A = partes(q.k, q.pts), R = Object.assign(vacia(), o.R), T_ = total(A), dib = (window.ENUNESC || {})[q.k], modo = o.modo || 'practica'; let S = null, Z = null, abierta = false;
    A.forEach(a => { a.lam = !!a.rub && LAMINA.test(q.m) && a.rub.every(r => !r.w.length); });
    const sabe = A.some(a => a.V || a.rub && !a.lam || a.cor), una = A.length === 1 && !A[0].id, avisa = () => { const s = suma(A, R); if (o.alCambiar) o.alCambiar(R, s, T_, A); };
    el.innerHTML = `<div class="rp${!dib && ENUN[q.k].length < 260 && A.length < 3 && A.every(a => a.rub && !a.lam) ? ' rp-l' : ''}"><div class="rp-e"><div class="enu-p">${ENUN[q.k]}</div>${dib ? '<div class="rp-d"><div class="esc-d"></div></div>' : ''}</div>
      <section class="rp-h" aria-label="Tu respuesta"><div class="rp-c"><h2>${modo === 'corregido' ? 'Tu nota' : 'Tu respuesta'}</h2><div class="pj">${pieza(q.m)}</div></div>
      ${A.mej ? `<p class="rp-x">Puntúan ${CIFRA[A.mej] || A.mej}. Elige las que mejor sepas.</p>` : ''}<ol class="${una ? 'rp-1' : A.mej ? 'rp-m' : ''}">${A.map(a => `<li data-i="${a.i}" class="${a.alt ? 'rp-u' : ''}${!una && !a.id ? ' rp-n' : ''}">${una ? '' : `<b>${a.id ? cifra(a) : a.n}</b>`}<div>${resto(a)}${A.mej ? `<p class="rp-y">${esc(a.x.replace(/[*$]/g, ''))}</p>` : ''}<div class="rp-v">${campo(a)}</div><ul class="rp-p"></ul><p class="dice" role="status"></p><div class="rp-g"></div></div></li>`).join('')}</ol>
      <p class="rp-s" role="status"></p><div class="fila"></div></section></div><div class="rp-r" hidden></div>`;
    const H = $('.rp-h', el), pj = $('.pz', H), li = i => $(`[data-i="${i}"]`, H), D = $('.rp-r', el), B = $('.fila', H);
    function campo(a) {
      if (a.V) return a.V.map((v, j) => {
        const x = (R.a[a.i] || [])[j] || '', de = a.id ? ` del apartado ${a.id.slice(0, -1)}` : '', cual = !v.n ? a.V.length > 1 ? ` ${j + 1}` : '' : v.n[0] !== '$' ? `, ${v.n}` : `, ${window.SESION && SESION.hablado ? SESION.hablado(v.n) : v.n.replace(/[$\\{}]/g, '')}`, caja = (val, ph, al, d) => `<input type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false"${d} value="${esc(val)}"${ph ? ` placeholder="${ph}"` : ''} aria-label="${esc(al)}">`;
        const n = v.n ? v.n[0] === '$' && !v.eq ? `${v.n} =` : `${v.n}:` : v.eq ? 'Ecuación' : v.m ? '' : a.V.length > 1 ? '' : 'Resultado';
        if (v.m) { const X = x.split(';').map(z => z.trim()); return `<div class="rp-mz" data-j="${j}"><span>${n}</span><div class="mz" role="group" aria-label="${esc(`Matriz${de}${cual}, de ${v.m[0]} por ${v.m[1]}`)}" style="--c:${v.m[1]}">${v.v.map((_, i) => caja(X[i] || '', '', `Fila ${Math.floor(i / v.m[1]) + 1}, columna ${i % v.m[1] + 1}`, '')).join('')}</div></div>`; }
        return `<label${v.eq || v.rec ? ' class="an"' : ''}><span>${n}</span>${caja(x, v.eq ? v.eq[2] || !v.eq[1] ? '2x − y + 3z = 5' : 'y = 2x − 3' : v.rec ? v.rec.p.length > 2 ? '1+2t ; t ; 3' : '1+2t ; t' : v.v.length > 1 ? v.v.map(() => '·').join(' ; ') : '', `Resultado${de}${cual}`, ` data-j="${j}"`)}<em>${esc(v.u)}</em></label>`;
      }).join('');
      if (a.cor) return `<div class="rp-k${a.cor.some(c => c.o || c.n.length > 14 || c.v[0].length > 24) ? ' larga' : a.cor.some(c => c.n.length > 3) ? ' media' : ''}">${a.cor.map((c, j) => c.o ? `<div class="rp-o" role="group" data-j="${j}"><span>${c.n}</span><p>${c.o.map(o => `<button aria-pressed="${(R.a[a.i] || [])[j] === o}">${o}</button>`).join('')}</p></div>` : `<label data-j="${j}"><span>${c.n}</span><input type="text" autocomplete="off" spellcheck="false" value="${esc((R.a[a.i] || [])[j] || '')}"></label>`).join('')}</div>`;
      if (a.lam) return `<p class="rp-pa">${/^dibujo(aplicado)?$/.test(q.m) ? 'Dibújalo en papel, con regla y compás. Después abre la solución y compara trazo a trazo.' : 'Hazlo en papel. Después abre la solución y marca lo que tiene el tuyo.'}</p>`;
      if (a.rub) return `<label class="rp-t"><span class="oculto">Tu respuesta${a.id ? ` al apartado ${a.id.slice(0, -1)}` : ''}</span><textarea rows="5" style="min-height:${Math.round(Math.min(360, 90 + a.p * 100))}px" spellcheck="true" placeholder="${LAMINA.test(q.m) && a.rub.some(r => !r.w.length) ? 'El dibujo, en papel. Aquí, lo que haya que explicar.' : 'Escríbela aquí o en papel.'}">${esc(R.a[a.i] || '')}</textarea></label>`; return '<p class="muted">En papel. Lo corriges con la solución.</p>';
    }
    const pon = (i, c, h) => { const l = li(i), d = $('.dice', l); l.classList.toggle('bien', c === 'bien'); l.classList.toggle('mal', c === 'mal'); d.className = `dice ${c === 'bien' ? 'si' : c === 'mal' ? 'no' : ''}`; d.textContent = h || ''; };
    // la nota de un apartado: sola si se puede corregir; si no, la pone uno mismo
    function notas() {
      A.forEach(a => {
        const g = $('.rp-g', li(a.i)), ve = abierta || modo === 'corregido'; if (a.rub && (ve || R.t[a.i])) {
          const t = R.t[a.i] || (R.t[a.i] = a.rub.map(() => false)); g.innerHTML = `<p class="rp-q">${R.a[a.i] ? 'He marcado lo que encuentro en tu texto. Repásalo tú:' : a.lam ? 'Marca lo que tiene tu dibujo:' : 'Marca lo que llevaba tu respuesta:'}</p><div class="claves"><ul>${a.rub.map((r, j) => `<li><label><input type="checkbox" data-r="${j}"${t[j] ? ' checked' : ''}><i>${N.TIC}</i><span>${r.t} <small>${coma(r.p)}</small></span></label></li>`).join('')}</ul></div>`; formulas(g);
          $$('[data-r]', g).forEach(c => { c.onchange = () => { t[+c.dataset.r] = c.checked; R.g[a.i] = nota(a, t); cuenta(); avisa(); }; });
        } else if (ve && a.cor && (R.a[a.i] || []).some(z => z && z.trim())) { g.innerHTML = ''; a.cor.forEach((c, j) => { const q = $(`[data-j="${j}"]`, li(a.i)); if (!acierta(c, R.a[a.i][j]) && !$('.rp-b', q)) q.insertAdjacentHTML('beforeend', `<em class="rp-b">${c.v[0].replace(/^~/, '')}</em>`); });
        } else if (ve && !(a.V && R.g[a.i] === 1 && li(a.i).classList.contains('bien'))) {
          g.innerHTML = `<div class="grade" role="group" aria-label="Cómo te ha salido${a.id ? ` el apartado ${a.id.slice(0, -1)}` : ''}">${ALGO.map(([t, v], j) => `<button class="g${j}" aria-pressed="${R.g[a.i] === v}" data-v="${v}">${t}</button>`).join('')}</div>`; $$('[data-v]', g).forEach(b => { b.onclick = () => { R.g[a.i] = +b.dataset.v; $$('[data-v]', g).forEach(x => x.setAttribute('aria-pressed', x === b)); gesto(pj, R.g[a.i] === 1 ? 'salta' : 'asiente', R.g[a.i] === 1 ? 'abierta' : 'contenta'); cuenta(); avisa(); }; });
        } else g.innerHTML = '';
      }); cuenta();
    }
    function cuenta() { const s = $('.rp-s', H), n = A.filter(a => R.g[a.i] !== undefined).length, ve = abierta || modo === 'corregido' || n; s.innerHTML = modo !== 'examen' && ve ? `<b>${coma(suma(A, R))}</b> de ${P_(T_)}` : ''; }
    function lee() { A.forEach(a => { const l = li(a.i); if (a.V) R.a[a.i] = a.V.map((v, j) => { const z = $(`[data-j="${j}"]`, l); if (!v.m) return z.value; const C = $$('input', z).map(i => i.value.trim()); return C.some(Boolean) ? C.join(' ; ') : ''; }); else if (a.cor) R.a[a.i] = a.cor.map((c, j) => { const z = $(`[data-j="${j}"]`, l), b = $('[aria-pressed=true]', z); return c.o ? b ? b.innerHTML : '' : $('input', z).value; }); else if (a.rub && !a.lam) R.a[a.i] = $('textarea', l).value; }); }
    function comprueba(callado) {
      lee(); let bien = 0, mal = 0, algo = 0; A.forEach(a => {
        const x = R.a[a.i]; if (a.V) {
          const O = aciertos(a.V, x), I = $$('input[type=text]', li(a.i)); if (!x.some(z => z.trim())) return; algo++; a.V.forEach((v, j) => { const z = $(`[data-j="${j}"]`, li(a.i)); (v.m ? $$('input', z) : [z]).forEach((i, k) => { const ok = O[j].c ? O[j].c[k] : O[j].ok; i.classList.toggle('si', ok === true); i.classList.toggle('no', ok === false); }); });
          if (O.every(z => z.ok)) { bien++; const p = R.g[a.i]; R.g[a.i] = p === .5 ? .5 : 1; I.forEach(i => { i.readOnly = true; }); pon(a.i, 'bien', modo === 'corregido' ? '' : 'Correcto.'); } else { mal++; if (R.g[a.i] === undefined || modo !== 'corregido') R.g[a.i] = R.g[a.i] === .5 ? .5 : 0; const f = O.find(z => !z.ok && z.h) || {}; pon(a.i, 'mal', f.h || 'Falta un resultado.'); }
        } else if (a.cor) { if (!x.some(z => z && z.trim())) return; algo++; const n = a.cor.filter((c, j) => { const ok = acierta(c, x[j]), z = $(`[data-j="${j}"]`, li(a.i)), y = x[j] && x[j].trim(); z.classList.toggle('si', ok); z.classList.toggle('no', !ok && !!y); return ok; }).length; R.g[a.i] = parte(a, x); if (n === a.cor.length) { bien++; pon(a.i, 'bien', modo === 'corregido' ? '' : 'Correcto.'); } else { mal++; pon(a.i, '', a.cor.length > 1 ? `${n} de ${a.cor.length} bien.${(k => k < 0 ? '' : ' En una falla solo una letra: mira cómo se escribe.')(a.cor.findIndex((c, j) => !acierta(c, x[j]) && hasta(c, x[j] || '').startsWith('Casi')))}` : hasta(a.cor[0], x[0] || '') || 'No es eso. Prueba otra vez.'); }
        } else if (a.rub && x && x.trim()) { algo++; if (!R.t[a.i]) { R.t[a.i] = a.rub.map(r => hallado(x, r)); R.g[a.i] = nota(a, R.t[a.i]); } else a.rub.forEach((r, j) => { if (hallado(x, r)) R.t[a.i][j] = true; }), R.g[a.i] = nota(a, R.t[a.i]); if (R.g[a.i] > .7) bien++; }
      });
      if (callado) return notas(); if (!algo) { pon(A.find(a => a.V || a.rub && !a.lam || a.cor).i, '', 'Escribe algo primero, aunque no estés seguro.'); gesto(pj, 'piensa', 'piensa'); return; }
      notas(); avisa(); const todo = A.filter(a => a.V || a.rub && !a.lam || a.cor).every(a => R.g[a.i] === 1); gesto(pj, mal ? 'no' : todo ? 'fiesta' : bien ? 'salta' : 'asiente', mal ? 'triste' : bien ? 'abierta' : 'contenta'); if (!mal && todo) pie(true);
    }
    // pistas: la idea y, después, los pasos del primer apartado que falte, de uno en uno
    function pista() {
      const L = []; if (E.idea) L.push([-1, E.idea]); A.forEach(a => a.pasos.forEach(x => L.push([a.i, x]))); while (R.p < L.length && L[R.p][0] >= 0 && R.g[L[R.p][0]] === 1) R.p++;
      if (R.p >= L.length) return ver(); saca(L, R.p, true); R.p++; gesto(pj, 'ensena', 'contenta'); avisa(); if (R.p >= L.length) { const b = $('[data-pista]', B); if (b) b.hidden = true; }
    }
    function saca(L, n, anima) { const [i, h] = L[n], u = $('.rp-p', li(i < 0 ? A[0].i : i)); u.insertAdjacentHTML('beforeend', `<li>${h}</li>`); formulas(u.lastChild); if (anima && !QUIETO()) u.lastChild.animate([{ opacity: 0, translate: '0 -8px' }, { opacity: 1, translate: '0 0' }], { duration: 260, easing: 'cubic-bezier(.2,.7,.2,1)' }); }
    function ver(modoSol = 'ver', baja = true) {
      abierta = true; R.s = 1; lee(); H.classList.add('rp-a'); D.hidden = false; D.innerHTML = '<h2>La solución</h2><div></div>'; SOL.para(); SOL.monta(D.lastChild, q, modoSol); comprueba(true); pie(); avisa(); if (baja) D.scrollIntoView({ block: 'start', behavior: QUIETO() ? 'auto' : 'smooth' });
    }
    function pie(hecho) {
      const form = N.conFormulas.includes(q.m) && !o.sinFormulas ? `<button class="enlace" data-fm aria-expanded="false">${N.nombreForm(q.m)}</button>` : '';
      if (modo === 'examen') B.innerHTML = form; else B.innerHTML = abierta ? form : hecho ? `<button class="btn" data-sol>Comparar con la solución</button>${o.sigue ? `<a class="btn hueco" href="${o.sigue}">Siguiente</a>` : ''}` : `${sabe && modo !== 'corregido' ? '<button class="btn" data-comp>Comprobar</button>' : '<button class="btn" data-sol>Ver la solución</button>'}${modo === 'corregido' ? '' : '<button class="btn hueco" data-pista>Pista</button>'}${sabe && modo !== 'corregido' ? '<button class="enlace" data-sol>Ver la solución</button>' : ''}${modo === 'corregido' ? '' : '<button class="enlace" data-guia>Hacerla con ayuda</button>'}${form}`;
      B.hidden = !B.innerHTML; const h = (s, f) => { const b = $(s, B); if (b) b.onclick = f; }; h('[data-comp]', () => comprueba()); h('[data-sol]', () => ver()); h('[data-guia]', () => ver('yo')); h('[data-pista]', pista); const f = $('[data-fm]', B); if (f) FORMULARIO.boton(f, q.k, q.m);
    }
    H.addEventListener('input', e => { const l = e.target.closest('[data-i]'); if (!l || e.target.type === 'checkbox') return; e.target.classList.remove('si', 'no'); if (e.target.closest('[data-j]')) e.target.closest('[data-j]').classList.remove('si', 'no'); if (l.classList.contains('mal')) pon(+l.dataset.i, '', ''); lee(); avisa(); });
    H.addEventListener('click', e => { const b = e.target.closest('.rp-o button'); if (!b) return; const o = b.closest('.rp-o'); $$('button', o).forEach(x => x.setAttribute('aria-pressed', x === b)); o.classList.remove('si', 'no'); lee(); avisa(); });
    H.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input[type=text]') && modo === 'practica') { e.preventDefault(); comprueba(); } });
    formulas(el); if (dib) N.cargar('escenas', ...(/^atlas/.test(dib) ? ['mapas'] : [])).then(() => { if (!el.isConnected) return; Z = ESC.monta($('.rp-d .esc-d', el), dib, q.m); Z.fijo(99); });
    const P0 = R.p; if (P0 && modo === 'practica') { const L = []; if (E.idea) L.push([-1, E.idea]); A.forEach(a => a.pasos.forEach(x => L.push([a.i, x]))); for (let n = 0; n < Math.min(P0, L.length); n++) saca(L, n); }
    pie(); if (modo === 'corregido') { corrige(A, R); comprueba(true); } else if (modo === 'practica' && Object.keys(R.a).length) comprueba(true);
    // el panel y el enunciado se quedan a la vista; el que no cabe en la pantalla se para cuando se ve su final
    const mide = new ResizeObserver(L => L.forEach(e => e.target.style.setProperty('--alto-h', e.target.offsetHeight + 'px'))); [H, $('.rp-e', el)].forEach(e => mide.observe(e));
    S = { quita() { mide.disconnect(); if (Z) Z.quita(); }, ver, get R() { lee(); return R; }, A, puntos: () => suma(A, R) }; return S;
  }
  window.PREG = { acierta, monta, partes, suma, total, hecha, opciones, corrige, vacia, coma, P: P_, hallado };
})();
