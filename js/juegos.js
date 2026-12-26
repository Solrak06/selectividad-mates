/* Los cuatro juegos de Practica. Se juegan tocando, arrastrando o con el teclado.
   orden: una escalera por la que sube el personaje · parejas: piezas que encajan de dos en dos · clasifica: una carta que se lanza a su caja ·
   nombra: el dibujo de un apartado, ya entero, con los rótulos en blanco para devolverlos a su sitio.
   Cada uno: (el, juego, ok(frase al acabar), mal(ficha, por qué), id de la materia). Quien los llama, sesion.js. */
(function () {
  'use strict';
  const { $, $$, esc, montar } = N, { pieza, mira, QUIETO } = PIEZAS, L = lineaTema, plano = s => String(s).replace(/[$*]/g, '');
  const anima = (x, k, o) => QUIETO() ? null : x.animate(k, { duration: 380, easing: 'cubic-bezier(.2,.7,.2,1)', ...o });
  const mezcla = a => { let b = a; for (let s = 3; s < 40; s += 7) { b = SESION.baraja(a, s); if (b.some((x, i) => x !== a[i])) break; } return b; };
  const cabeza = (n, ay, id) => `<header class="ju-c"><div><h2>${L(n)}</h2><p class="ay" role="status">${ay}</p></div><div class="pj" aria-hidden="true">${pieza(id)}</div></header>`;
  // x llega a su sitio desde donde estaba r
  function llega(x, r) {
    const q = x.getBoundingClientRect(); if (!q.width) return; const a = anima(x, [{ translate: `${r.left + r.width / 2 - q.left - q.width / 2}px ${r.top + r.height / 2 - q.top - q.height / 2}px` }, { translate: '0 0' }]);
    if (a) { x.classList.add('llega'); a.onfinish = () => x.classList.remove('llega'); }
  }
  // las demás se recolocan sin saltos
  function recoloca(X, hace) { const R = X.map(x => x.getBoundingClientRect()); hace(); X.forEach((x, i) => { const q = x.getBoundingClientRect(), dx = R[i].left - q.left, dy = R[i].top - q.top; if (dx || dy) anima(x, [{ translate: `${dx}px ${dy}px` }, { translate: '0 0' }]); }); }
  // arrastrar `que` hasta `donde`; un toque sigue siendo un toque. suelta(ficha, sitio, dónde estaba) devuelve true si se queda allí
  function arrastre(el, que, donde, suelta) {
    let b = null, id, x0, y0, va = false, en = null, traga = false; const quita = () => { if (en) en.classList.remove('encima'); en = null; };
    el.classList.toggle('libre', document.documentElement.scrollHeight <= innerHeight + 6); // con el dedo, solo si no hay que desplazar la página
    el.addEventListener('pointerdown', e => { const f = e.target.closest(que); if (!f || f.disabled || !e.isPrimary || e.button || b || e.pointerType === 'touch' && getComputedStyle(f).touchAction !== 'none') return; b = f; id = e.pointerId; x0 = e.clientX; y0 = e.clientY; va = false; });
    el.addEventListener('pointermove', e => {
      if (!b || e.pointerId !== id) return; const dx = e.clientX - x0, dy = e.clientY - y0; if (!va) { if (Math.hypot(dx, dy) < 7) return; va = true; b.setPointerCapture(id); b.classList.add('vuela'); }
      b.style.translate = `${dx}px ${dy}px`; b.style.rotate = `${Math.max(-5, Math.min(5, dx / 40))}deg`; const s = document.elementsFromPoint(e.clientX, e.clientY).map(x => x !== b && !b.contains(x) && x.closest(donde)).find(Boolean) || null; if (s !== en) { quita(); en = s; if (s) s.classList.add('encima'); }
    });
    const fin = e => {
      if (!b || e.pointerId !== id) return; const f = b, s = en; b = null; quita(); if (!va) return; va = false; traga = true; setTimeout(() => { traga = false; }, 50);
      const r = f.getBoundingClientRect(); f.classList.remove('vuela'); f.style.translate = f.style.rotate = ''; if (!(e.type === 'pointerup' && s && suelta(f, s, r))) llega(f, r);
    };
    el.addEventListener('pointerup', fin); el.addEventListener('pointercancel', fin); el.addEventListener('click', e => { if (traga) { e.stopPropagation(); e.preventDefault(); } }, true);
  }
  // a la tercera, se señala la buena
  const pista = busca => { let n = 0; return { falla() { if (++n > 2) { const x = busca(); if (x) x.classList.add('aqui'); } }, bien() { n = 0; } }; };

  // Pone un hueco en el sitio de cada rótulo de `l` en una escena ya montada y quieta. Devuelve { rótulo: { e: el rótulo, b: su hueco } }; los de `ya` se dejan escritos.
  // Lo usan `nombra` y «¿Dónde va?» de Míralo (sesion.js).
  function huecos(D, S, l, ya = new Set()) {
    const H = {}, W = D.clientWidth, f = S.z.f, R = [...S.z.d.children].filter(x => x.classList.contains('lt') && +getComputedStyle(x).opacity > .1), liso = x => N.norm(x).replace(/\s+/g, ' ').trim(), t = x => liso(x.textContent), d = D.getBoundingClientRect(); // el espacio que no parte y el normal valen lo mismo
    l.forEach((x, i) => {
      const e = R.find(r => t(r) === liso(x)) || R.find(r => t(r).startsWith(liso(x))); if (!e) return;
      const r = e.getBoundingClientRect(), b = document.createElement('button'); b.className = 'hn'; b.dataset.n = i; b.setAttribute('aria-label', `Hueco ${i + 1} de ${l.length}`); b.textContent = '?';
      Object.assign(b.style, { left: (r.left + r.width / 2 - d.left) / f + 'px', top: (r.top + r.height / 2 - d.top) / f + 'px' }); H[x] = { e, b }; e.style.opacity = 1; e.style.visibility = ya.has(x) ? '' : 'hidden'; if (!ya.has(x)) S.z.d.append(b);
    });
    // más estrechos si están muy juntos; y si pisan un rótulo que no se pregunta, se encogen o se apartan
    const V = R.filter(r => t(r) && !l.some(x => H[x] && H[x].e === r)).map(r => { const z = r.getBoundingClientRect(); return { x: z.left + z.width / 2 - d.left, y: z.top + z.height / 2 - d.top, w: z.width, h: z.height }; });
    const Q = l.filter(x => H[x] && !ya.has(x)).map(x => H[x].b), P = Q.map(b => [parseFloat(b.style.left) * f, parseFloat(b.style.top) * f]);
    const Z = Q.map((b, i) => {
      let w = Math.max(38, Math.min(58, W * .11)), h = Math.max(28, w * .68); P.forEach((p, j) => { if (j === i) return; const dx = Math.abs(p[0] - P[i][0]), dy = Math.abs(p[1] - P[i][1]); if (dx < w + 4 && dy < h + 4) { if (dy / h > dx / w) h = Math.max(22, dy - 4); else w = Math.max(30, dx - 4); } });
      V.forEach(v => { const [x, y] = P[i], ax = Math.abs(v.x - x) - v.w / 2, ay = Math.abs(v.y - y) - v.h / 2; if (ax > w / 2 - 2 || ay > h / 2 - 2) return; if (ay >= ax) { h = Math.max(20, Math.min(h, ay * 2)); P[i][1] -= Math.sign(v.y - y) * Math.max(0, h / 2 - ay); } else { w = Math.max(28, Math.min(w, ax * 2)); P[i][0] -= Math.sign(v.x - x) * Math.max(0, w / 2 - ax); } });
      return [w, h];
    });
    // al apartarse pueden haberse juntado otra vez: ceden los dos por el lado que menos se pisan
    Z.forEach((a, i) => Z.forEach((c, j) => { if (j <= i) return; const dx = Math.abs(P[i][0] - P[j][0]), dy = Math.abs(P[i][1] - P[j][1]), ox = (a[0] + c[0]) / 2 + 4 - dx, oy = (a[1] + c[1]) / 2 + 4 - dy; if (ox <= 0 || oy <= 0) return; if (oy <= ox) { a[1] = Math.max(18, a[1] - oy); c[1] = Math.max(18, c[1] - oy); } else { a[0] = Math.max(24, a[0] - ox); c[0] = Math.max(24, c[0] - ox); } }));
    Q.forEach((b, i) => { const [w, h] = Z[i]; Object.assign(b.style, { left: P[i][0] / f + 'px', top: P[i][1] / f + 'px', width: w / f + 'px', height: h / f + 'px', fontSize: Math.min(20, h * .56, w * .5) / f + 'px' }); });
    return H;
  }
  // un toque cerca de un hueco vale por el hueco
  const cercano = (D, e) => { const B = $$('.hn', D), d = b => { const r = b.getBoundingClientRect(); return Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2); }; return e.target.closest('.hn') || B.sort((x, y) => d(x) - d(y)).find(x => d(x) < 46); };
  // el rótulo vuelve a su sitio desde donde estaba r
  function rotula(e, r) { e.style.visibility = ''; const c = e.getBoundingClientRect(), g = c.width / (e.offsetWidth || 1); anima(e, [{ transform: `translate(${(r.left + r.width / 2 - c.left - c.width / 2) / g}px,${(r.top + r.height / 2 - c.top - c.height / 2) / g}px) scale(1.3)` }, { transform: 'none' }], { duration: 420 }); }

  window.JUEGOS = {
    huecos, cercano, rotula,
    orden(el, J, ok, mal, id) {
      const n = J.items.length; let j = 0;
      el.innerHTML = `<header class="ju-c"><div><h2>${L(J.n)}</h2><p class="ay" role="status">¿Qué va primero? Tócalo, o llévalo a su escalón.</p></div></header><div class="escalera" style="--n:${n}"><ol>${J.items.map((_, i) => `<li data-p="${i}" style="--i:${i}"></li>`).join('')}</ol><svg class="asta" viewBox="0 0 60 80" aria-hidden="true"><path d="M8,80V6" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/><path class="tela" d="M10,8c12,-7 22,6 42,-1v28c-20,7 -30,-6 -42,1Z" fill="var(--k)"/></svg><div class="quien" aria-hidden="true">${pieza(id)}</div></div><ul class="fichas">${mezcla(J.items.map((_, i) => i)).map(i => `<li><button class="fic" data-x="${i}">${L(J.items[i])}</button></li>`).join('')}</ul>`;
      const E = $('.escalera', el), Q = $('.quien', el), P = $$('li', E), F = $('.fichas', el), pi = pista(() => $(`[data-x="${j}"]`, F));
      // en ancho sube por los escalones; en estrecho, baja de renglón en renglón
      const lugar = k => { const w = Q.offsetWidth, h = Q.offsetHeight; if (innerWidth <= 900) { const p = P[Math.min(k, n - 1)]; return [E.clientWidth - w - 10, p.offsetTop + (k < n ? p.offsetHeight - h + 2 : p.offsetHeight + 6)]; } if (!k) return [14, E.clientHeight - h - 7]; const p = P[k - 1]; return [p.offsetLeft + (p.offsetWidth - w) / 2, p.offsetTop - h + 3]; };
      const va = k => { const [x, y] = lugar(k), z = `${x}px ${y}px`, a = Q.style.translate; Q.style.translate = z; if (a && a !== z) { const [ax, ay = 0] = a.split(' ').map(parseFloat); anima(Q, [{ translate: a, easing: 'ease-out' }, { translate: `${(ax + x) / 2}px ${Math.min(ay, y) - 30}px`, easing: 'ease-in' }, { translate: z }], { duration: 440, delay: 120, fill: 'backwards', easing: 'linear' }); } };
      const texto = i => `<span>${J.pre ? `<b>${esc(String(J.pre[i]))}</b> ` : ''}${L(J.items[i])}</span>`;
      // el primer escalón, tan alto como pida el texto más largo: así cada uno queda por encima del anterior
      const mide = () => { if (innerWidth <= 900) return; const s = Math.min(54, Math.max(14, innerHeight * .13 - 66), 290 / n); E.style.setProperty('--base', Math.max(86, ...P.map((p, i) => { const v = p.innerHTML; if (!v) p.innerHTML = texto(i); const h = p.firstChild.offsetHeight + 58 - i * s; if (!v) p.innerHTML = ''; return Math.ceil(h); })) + 'px'); };
      const ro = new ResizeObserver(() => { if (!E.isConnected) return ro.disconnect(); mide(); const [x, y] = lugar(j); Q.style.translate = `${x}px ${y}px`; }); mide(); ro.observe(E);
      const pon = (b, r = b.getBoundingClientRect()) => {
        const i = +b.dataset.x, p = P[i], foco = document.activeElement === b; p.innerHTML = texto(i); p.classList.add('ya'); montar(p);
        recoloca($$('.fic', F).filter(x => x !== b), () => b.parentElement.remove()); llega($('span', p), r); pi.bien(); while (P[j] && P[j].classList.contains('ya')) j++; if (foco) { const s = $('.fic', F); if (s) s.focus({ preventScroll: true }); }
        if (j === n) { E.classList.add('toda'); F.remove(); } va(j); $('.ay', el).textContent = j < n ? 'Y ahora, ¿qué va?' : ''; ok(j === n && 'Todo en su orden.');
      };
      $$('.fic', F).forEach(b => { b.onclick = () => { if (+b.dataset.x === j) return pon(b); mal(b, j ? `Después de «${plano(J.items[j - 1])}» va otra cosa.` : 'Hay algo antes.'); pi.falla(); }; });
      arrastre(el, '.fic', '.escalera li:not(.ya)', (b, p, r) => { if (b.dataset.x === p.dataset.p) { pon(b, r); return true; } mal(b, `En el escalón ${+p.dataset.p + 1} va otra cosa.`); pi.falla(); return false; });
    },
    parejas(el, J, ok, mal, id) {
      const N_ = J.pares.length; let s = null, n = 0, ult = null;
      el.innerHTML = cabeza(J.n, 'Toca dos piezas que encajen, o lleva una hasta la otra.', id) + `<div class="encaja">${J.pares.map((p, i) => `<button class="pza izq" data-a="${i}" data-f="${i + 1}" aria-pressed="false" style="grid-row:${i + 1}">${L(p[0])}</button>`).join('')}${mezcla(J.pares.map((_, i) => i)).map((i, f) => `<button class="pza der" data-z="${i}" data-f="${f + 1}" aria-pressed="false" style="grid-row:${f + 1}">${L(J.pares[i][1])}</button>`).join('')}</div>`;
      const X = $$('.pza', el); PIEZAS.entera(X); const pj = $('.pj', el), pi = pista(() => $(ult.dataset.a ? `[data-z="${ult.dataset.a}"]` : `[data-a="${ult.dataset.z}"]`, el)), elige = b => { s = b; X.forEach(x => { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', x === b); if (!b) x.classList.remove('aqui'); }); }, fila = (x, f) => { x.dataset.f = f; x.style.gridRow = f; };
      const une = (x, y, r) => {
        const a = x.dataset.a ? x : y, z = a === x ? y : x; if (a.dataset.a !== z.dataset.z) { mal(y, `Esa no va con «${plano(J.pares[a === x ? a.dataset.a : z.dataset.z][a === x ? 0 : 1]).slice(0, 60)}».`); ult = x; if (!r && s !== x) elige(x); pi.falla(); return false; }
        const oc = X.find(q => q.dataset.z && q.dataset.f === a.dataset.f), f = z.dataset.f; recoloca([z, oc], () => { if (oc !== z) { fila(z, a.dataset.f); fila(oc, f); } [a, z].forEach(q => { q.classList.add('junta'); q.disabled = true; }); }); if (r) llega(x, r); elige(null); pi.bien(); n++; pj.style.setProperty('--p', n / N_); ok(n === N_ && 'Todas encajan.'); return true;
      };
      X.forEach(b => { b.onclick = () => { if (!s || s === b || !!s.dataset.a === !!b.dataset.a) return elige(s === b ? null : b); une(s, b); }; });
      arrastre(el, '.pza', '.pza:not(:disabled)', (b, p, r) => !!b.dataset.a !== !!p.dataset.a && une(b, p, r));
    },
    clasifica(el, J, ok, mal, id) {
      const T = SESION.baraja(J.grupos.flatMap((g, i) => g.l.map(x => [x, i])), 11); let n = 0;
      el.innerHTML = cabeza(J.n, 'Lanza la carta a su caja, o toca la caja.', id) + `<div class="pila"><p class="cual"></p></div><div class="cubos">${J.grupos.map((g, i) => `<button class="cubo" data-g="${i}"><strong>${L(g.n)}</strong></button>`).join('')}</div>`; montar($('.cubos', el)); PIEZAS.entera($$('.cubo strong', el));
      const pila = $('.pila', el), q = $('.cual', el), pj = $('.pj', el), pi = pista(() => $(`[data-g="${T[n][1]}"]`, el)), pon = () => { pila.dataset.q = Math.min(3, T.length - n); q.innerHTML = L(T[n][0]); montar(q); anima(q, [{ scale: '.94', opacity: .3 }, { scale: '1', opacity: 1 }], { duration: 260 }); }; pon();
      const echa = (b, de) => { const r = de || q.getBoundingClientRect();
        if (+b.dataset.g !== T[n][1]) { const c = b.getBoundingClientRect(); if (!de) anima(q, [{ translate: '0 0' }, { translate: `${(c.left + c.width / 2 - r.left - r.width / 2) * .45}px ${(c.top - r.top) * .45}px` }, { translate: '0 0' }], { duration: 420 }); mal(b, `«${plano(T[n][0])}» no va en «${plano(J.grupos[b.dataset.g].n)}».`); pi.falla(); return false; }
        b.insertAdjacentHTML('beforeend', `<span>${L(T[n][0])}</span>`); const c = b.lastElementChild; montar(c); PIEZAS.entera([c]); llega(c, r); $$('.aqui', el).forEach(x => x.classList.remove('aqui')); pi.bien(); n++; pj.style.setProperty('--p', n / T.length);
        if (n === T.length) { pila.remove(); $$('.cubo', el).forEach(x => { x.disabled = true; }); ok('Cada una en su caja.'); } else { $('.ay', el).textContent = T.length - n > 1 ? `Quedan ${T.length - n}.` : 'La última.'; pon(); ok(); } return true;
      };
      $$('.cubo', el).forEach(b => { b.onclick = () => echa(b); }); arrastre(el, '.cual', '.cubo', (_, b, r) => echa(b, r));
    },
    nombra(el, J, ok, mal, id, m) {
      const ya = new Set(), H = {}; let T = SESION.baraja(J.l, 5), n = 0, W = 0;
      el.innerHTML = cabeza(J.n, 'Toca su sitio en el dibujo, o llévalo hasta allí.', id) + '<div class="pila nbr"><p class="cual"></p></div><div class="esc-d dibn"></div>';
      const pila = $('.pila', el), q = $('.cual', el), D = $('.dibn', el), pj = $('.pj', el), pi = pista(() => H[T[n]] && H[T[n]].b), pon = () => { pila.dataset.q = Math.min(3, T.length - n); q.innerHTML = L(T[n]); anima(q, [{ scale: '.94', opacity: .3 }, { scale: '1', opacity: 1 }], { duration: 260 }); };
      // el dibujo, en su último paso y quieto: cada rótulo pedido se esconde y deja un hueco en su sitio
      const pinta = () => {
        W = D.clientWidth; const S = ESC.monta(D, J.e, m); S.foto(J.k_ === undefined ? S.K - 1 : J.k_); S.quita(); const h = huecos(D, S, J.l, ya); J.l.forEach(x => { if (!h[x]) console.error('nombra: no está «' + x + '» en', J.e); }); Object.assign(H, h);
      };
      const echa = (b, de) => {
        const x = J.l[b.dataset.n], r = de || q.getBoundingClientRect(); if (x !== T[n]) { mal(b, `«${plano(T[n])}» no va ahí.`); pi.falla(); return false; }
        const { e } = H[x], foco = document.activeElement === b; ya.add(x); b.remove(); $$('.aqui', el).forEach(z => z.classList.remove('aqui')); pi.bien(); n++; pj.style.setProperty('--p', n / T.length);
        rotula(e, r);
        if (n === T.length) { recoloca([D], () => pila.remove()); ok('Cada nombre en su sitio.'); } else { $('.ay', el).textContent = T.length - n > 1 ? `Quedan ${T.length - n}.` : 'El último.'; pon(); ok(); if (foco) $('.hn', D).focus({ preventScroll: true }); }
        return true;
      };
      pinta(); T = T.filter(x => H[x]); pon(); const ro = new ResizeObserver(() => { if (!D.isConnected) return ro.disconnect(); if (Math.abs(D.clientWidth - W) > 6) pinta(); }); ro.observe(D); if (document.fonts && document.fonts.status === 'loading') document.fonts.ready.then(() => D.isConnected && pinta());
      D.addEventListener('click', e => { const b = cercano(D, e); if (b) echa(b); });
      arrastre(el, '.cual', '.hn', (_, b, r) => echa(b, r));
    },
  };
})();
