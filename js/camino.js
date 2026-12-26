/* El camino de una materia: cada lección es una lámina con su propio dibujo, de pie sobre una línea que va y viene como en un juego de mesa y se
   llena con lo que ya has hecho. El personaje está encima de la que toca y, al terminar una, salta hasta la siguiente. Al final de cada bloque, su prueba.
   CAMINO.html(m, datos) devuelve el marcado; CAMINO.vive(app, m) traza la línea, monta los dibujos según se acercan y los anima al señalarlos (con el dedo, al pasar por el centro). */
(function () {
  'use strict';
  const { $, $$, esc, cargar, ruta, visto, store, TIC, temasDe } = N, { pieza, gesto, cara, QUIETO } = PIEZAS, L = lineaTema;
  const AN = 470, G = 10, ult = {}; // el ancho al que se montan los dibujos, el grueso de la línea y por dónde iba el personaje en esta visita
  let fin = []; const limpia = () => { fin.forEach(f => f()); fin = []; };
  const META = '<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M44,80V14" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path class="tela" d="M46,14c12,-7 22,6 40,-1v27c-18,7 -28,-6 -40,1Z" fill="currentColor"/></svg>';

  // datos: { B: [{ b, n, v }], sigue: la que toca, nota: clave => html, lab: Set de lecciones con laboratorio }
  function html(m, { B, sigue, nota, lab }) {
    const T = temasDe(m); let n = 0;
    return `<div class="camino" style="--sobre-k:${PIEZAS.sobre(PIEZAS.color(m))}">${B.map(({ b, n: cu, v }, k) => `<section><div class="cab-b"><h2>${esc(b)}</h2><span>${v === cu ? 'Hecho' : `${v} de ${cu}`}</span><a class="enlace" href="${ruta(m)}/carrera/${k + 1}">Un minuto de carrera</a></div><ol>${T.filter(t => t.bloque === b).map(t => {
      n++; const ya = visto(m, t.id), e = store.get(`ses:${m}:${t.id}`, 0), d = ya ? nota(`${m}:${t.id}`) : e ? `Vas por «${SESION.ETAPAS[e] || 'Prueba'}»` : lab.has(t.id) ? 'Con laboratorio' : '';
      return `<li class="lecc${ya ? ' ya' : ''}${sigue && t.id === sigue.id ? ' toca' : ''}"><a href="${ruta(m, t.id)}" data-t="${t.id}"><span class="lam" aria-hidden="true"></span><b>${ya ? `${TIC}<span class="oculto">Hecha: </span>` : n}</b><span class="rotu"><strong>${esc(t.titulo)}</strong><small>${L(t.sub || '')}</small>${d ? `<em>${d}</em>` : ''}</span></a></li>`;
    }).join('')}<li class="lecc meta${v === cu ? ' ya' : ''}${!sigue && k === B.length - 1 ? ' toca' : ''}"><a href="${ruta(m)}/prueba/${k + 1}"><span class="lam">${META}</span><b aria-hidden="true"></b><span class="rotu"><strong>Prueba del bloque</strong><small>Hasta diez preguntas mezcladas, distintas cada vez.</small>${(x => x ? `<em>${x}</em>` : '')(nota(`${m}:b:${b}`))}</span></a></li></ol></section>`).join('')}</div>`;
  }

  /* ---------- la línea ---------- */
  const sitio = (li, C) => { const l = $('.lam', li), o = li.parentElement; return { li, a: l.offsetLeft, b: l.offsetLeft + l.offsetWidth, y: l.offsetTop + l.offsetHeight + G / 2, X: o.offsetLeft + l.offsetLeft + l.offsetWidth / 2, Y: o.offsetTop + l.offsetTop, w: l.offsetWidth }; };
  function traza(ol, nuevas) {
    const E = $$('.lecc', ol).map(sitio), g = Math.min(26, parseFloat(getComputedStyle(ol).getPropertyValue('--vu')) || 12), f = x => x.toFixed(1); let fila = 0, base = '', hecho = '';
    E.forEach((e, i) => { if (i && e.y > E[i - 1].y + 20) fila++; e.d = fila % 2 ? -1 : 1; });
    const nuevo = [];
    E.forEach((e, i) => {
      const s = E[i + 1], ini = e.d > 0 ? e.a : e.b, sal = e.d > 0 ? e.b : e.a, ya = e.li.classList.contains('ya'), va = s && (s.li.classList.contains('ya') || s.li.classList.contains('toca')); let l = `M${f(ini)},${f(e.y)}H${f(sal)}`, u = '';
      if (s) u = s.y - e.y < 20 ? `H${f(s.d > 0 ? s.a : s.b)}` : `h${e.d * 1}a${g},${g} 0 0 ${e.d > 0 ? 1 : 0} ${e.d * g},${g}V${f(s.y - g)}a${g},${g} 0 0 ${e.d > 0 ? 1 : 0} ${-e.d * g},${g}h${-e.d}`;
      base += l + u; if (ya) { const x = l + (va ? u : ''); if (nuevas.has(e.li)) nuevo.push(x); else hecho += x; }
    });
    let v = $('.riel', ol); if (!v) { v = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); v.setAttribute('class', 'riel'); v.setAttribute('aria-hidden', 'true'); ol.append(v); }
    v.innerHTML = `<path class="v0" d="${base}"/><path class="v1" d="${hecho || 'M0,0'}"/>${nuevo.map(d => `<path class="v1 nu" pathLength="1" d="${d}"/>`).join('')}`; return E;
  }

  /* ---------- los dibujos ---------- */
  function dibujos(app, m) {
    const S = new Map(), usados = new Set(), cola = []; let libre = true, vivo = true;
    const listo = Promise.all([document.fonts ? document.fonts.ready : 0, ...(m === 'griego' || m === 'filosofia' ? ['λ', 'ἀ'].map(x => document.fonts.load('700 20px Griega', x).catch(() => { })) : [])]);
    const monta = a => { const d = document.createElement('span'); d.className = 'esc-d'; d.style.scale = 'none'; $('.lam', a).replaceChildren(d); const s = ESC.monta(d, S.get(a).e, m); d.style.scale = ''; return s; }; // se mide a su tamaño y luego se encoge
    const quieto = a => { const x = S.get(a); if (!x) return; if (x.v) x.v.quita(); const s = monta(a); s.foto(s.K - 1); s.quita(); x.v = null; a.classList.remove('viva'); };
    const mueve = a => { const x = S.get(a); if (!x || x.v || QUIETO() || !vivo) return; $$('a.viva', app).forEach(b => { if (b !== a && !b.matches(':hover')) quieto(b); }); x.v = monta(a); a.classList.add('viva'); x.v.empieza(x.v.K - 1); };
    const tira = async () => { if (!libre || !cola.length || !vivo) return; libre = false; const a = cola.shift(); try { await Promise.all([listo, cargar(`lec:${m}:${a.dataset.t}`)]); if (vivo && a.isConnected && !S.has(a)) { const e = APUNTES.muestra(m, a.dataset.t, usados); if (e) { usados.add(e); S.set(a, { e, v: null }); quieto(a); a.classList.add('lista'); } } } catch (x) { /* sin red: la lámina se queda lisa */ } requestAnimationFrame(() => { libre = true; tira(); }); };
    const cerca = new IntersectionObserver(L_ => { L_.forEach(x => { if (x.isIntersecting) { cerca.unobserve(x.target); cola.push(x.target); } }); tira(); }, { rootMargin: '400px 0px' }), A = $$('a[data-t]', app); A.forEach(a => cerca.observe(a));
    // con ratón o teclado se anima lo que señalas; con el dedo, lo que pasa por el centro de la pantalla
    const dedo = matchMedia('(hover: none)').matches, centro = dedo && new IntersectionObserver(L_ => L_.forEach(x => { if (x.isIntersecting) mueve(x.target); }), { rootMargin: '-46% 0px -46% 0px' }); if (dedo) A.forEach(a => centro.observe(a));
    A.forEach(a => { let t = 0; a.onpointerenter = e => { if (e.pointerType !== 'touch') t = setTimeout(() => mueve(a), 130); }; a.onpointerleave = e => { clearTimeout(t); if (e.pointerType !== 'touch') quieto(a); }; a.onfocus = () => { if (a.matches(':focus-visible')) mueve(a); }; a.onblur = () => { if (S.get(a) && S.get(a).v) quieto(a); }; });
    fin.push(() => { vivo = false; cerca.disconnect(); if (centro) centro.disconnect(); S.forEach(x => { if (x.v) x.v.quita(); }); });
  }

  /* ---------- el personaje ---------- */
  const salto = (yo, P) => { // P: por dónde pasa, de la primera a la última; cada tramo es un arco
    const [xf, yf] = P[P.length - 1], K = []; P.slice(1).forEach(([x1, y1], j) => { const [x0, y0] = P[j]; for (let i = j ? 1 : 0; i <= 14; i++) { const q = i / 14, al = Math.max(26, 64 - Math.abs(y1 - y0) * .1); K.push({ translate: `${x0 + (x1 - x0) * q - xf}px ${y0 + (y1 - y0) * q - yf - Math.sin(q * Math.PI) * al}px` }); } K.push(K[K.length - 1], K[K.length - 1]); });
    return yo.animate(K, { duration: 480 * (P.length - 1), easing: 'linear' });
  };
  function vive(app, m) {
    limpia(); const C = $('.camino', app); if (!C) return; const O = $$('ol', C), T = $$('.lecc', C), aqui = $('.toca', C), antes = ult[m], hechas = new Set(T.filter(x => x.classList.contains('ya'))), nuevas = new Set(antes ? [...hechas].filter(x => !antes.hechas.has(T.indexOf(x))) : []);
    const yo = document.createElement('div'); yo.className = 'peon'; yo.setAttribute('aria-hidden', 'true'); yo.innerHTML = pieza(m); C.append(yo); const z = $('.pz', yo); if (aqui && aqui.classList.contains('meta')) cara(z, 'abierta');
    const pies = li => { const s = sitio(li); return [s.X - yo.offsetWidth / 2, s.Y - yo.offsetHeight + 5]; };
    const coloca = () => { const l = $('.lam', C); C.style.setProperty('--e', l.offsetWidth / AN); O.forEach(o => traza(o, nuevas)); if (aqui) { const [x, y] = pies(aqui); yo.style.left = x + 'px'; yo.style.top = y + 'px'; } }; coloca();
    let W = C.offsetWidth, H = O.map(o => o.offsetHeight).join(); const ro = new ResizeObserver(() => { const h = O.map(o => o.offsetHeight).join(); if (Math.abs(C.offsetWidth - W) < 1 && h === H) return; W = C.offsetWidth; H = h; coloca(); }); ro.observe(C); O.forEach(o => ro.observe(o)); if (document.fonts) document.fonts.ready.then(() => { if (C.isConnected) coloca(); }); fin.push(() => ro.disconnect());
    dibujos(app, m);
    const i = T.indexOf(aqui), de = antes ? antes.i : -1; ult[m] = { i, hechas: new Set([...hechas].map(x => T.indexOf(x))) };
    if (aqui && antes && de >= 0 && de !== i && nuevas.size) { // vuelve de terminar una: se ve cómo avanza
      const r = aqui.getBoundingClientRect(); const pasos = T.slice(Math.min(de, i), Math.max(de, i) + 1); if (de > i) pasos.reverse(); const P = pasos.slice(-5).map(pies);
      if (!QUIETO()) { const a = salto(yo, P); a.pause(); const ya = setTimeout(() => { a.play(); if (r.top < 90 || r.bottom > innerHeight - 90) aqui.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 420); a.onfinish = () => gesto(z, aqui.classList.contains('meta') ? 'fiesta' : 'saluda', 'abierta'); fin.push(() => clearTimeout(ya)); }
    } else if (aqui && !QUIETO()) yo.animate([{ translate: '0 -26px', opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: 380, delay: 220, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
  }
  // una lámina suelta, con el dibujo de esa lección, fuera del camino (el final de la sesión)
  const suelta = (el, m) => { limpia(); const l = $('.lam', el); if (!l) return; const mide = () => el.style.setProperty('--e', l.offsetWidth / AN); mide(); const ro = new ResizeObserver(mide); ro.observe(l); dibujos(el, m); fin.push(() => ro.disconnect()); };
  window.CAMINO = { html, vive, suelta, limpia };
})();
