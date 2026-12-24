/* Laboratorios: dibujos que se manejan, con tres retos que se comprueban solos. En un tema se ponen con «@ nombre», como los gráficos.
   Este archivo es el banco común; los laboratorios están en lab-ciencias.js, lab-letras.js y lab-artes.js, y se apuntan en LAB.nombre = el => banco(el, {…}).

   banco(el, {
     t: 'Título',
     s: { a: 30, medio: 'agua' },             lo que cambia. Los números se mueven con suavidad hacia su valor; en «seco» van los que saltan
     m: [ { r: 'a', t: 'Ángulo', min, max, p, f: v => v + '°' }        mando deslizante
          { o: 'medio', t: 'Medio', v: [['agua', 'Agua'], …] }          una de varias
          { i: 'gira', t: 'Que gire sola' }                              sí o no
          { b: 'Pasa una generación', f: s => {…} } ],                  botón. «si: s => …» esconde un mando cuando no toca
     alto: W => 360, pinta: (v, W, H, s) => '<circle …>',               v son los valores suavizados; s, los de verdad. Medidas en píxeles reales
     arr: { asa: (s, x, y, W, H) => {…} }, toca: (s, clave) => {…},    lo que se arrastra lleva data-a="asa" (LAB.asa) y lo que se pulsa, data-t="clave" (LAB.tac)
     cada: (dt, s) => {…},                                              si hay tiempo: solo corre a la vista y sin «reducir movimiento»
     dice: s => 'texto', pie: 'nota',
     retos: [ { q: 'Consigue que…', ok: s => …, si: 'Qué ha pasado y por qué', p: 'Pista', pon: s => {…} } ] })
   Todo lo que se arrastra tiene además su mando, para usarlo con el teclado. */
(function () {
  'use strict';
  const C = { az: '#2f6bff', ro: '#ff5436', am: '#ffc629', ve: '#12a66a', rs: '#ff8fc0', na: '#ff8a1f', li: '#a78bfa', ce: '#4cc3f0', lm: '#a3d13a', te: '#d98a5b', no: '#1b1b1f', ti: 'var(--ink)', t2: 'var(--ink-2)', ln: 'var(--line-2)', l1: 'var(--line)', ca: 'var(--card)', su: 'var(--suave)', k: 'var(--k)', kt: 'var(--kt)', t: 'var(--t)' };
  // letra blanca u oscura sobre un color: la que más contraste da
  const sobre = h => { const m = /^#(..)(..)(..)$/.exec(h.trim()); if (!m) return '#1b1b1f'; const [r, g, b] = m.slice(1).map(x => { x = parseInt(x, 16) / 255; return x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b < .19 ? '#ffffff' : '#1b1b1f'; };
  const lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mez = (a, b, q) => a + (b - a) * q, es = (v, d = 1) => String(+(+v).toFixed(d)).replace('.', ',').replace('-', '−'), f1 = x => (+x).toFixed(1);
  const QUIETO = () => matchMedia('(prefers-reduced-motion: reduce)').matches, esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- dibujo: cada función devuelve un trozo de SVG ---------- */
  const lapiz = document.createElement('canvas').getContext('2d'), ancho = (t, f = 16, b = 600) => { lapiz.font = `${b} ${f}px Gabarito,Griega,system-ui,sans-serif`; return lapiz.measureText(t).width; };
  const tx = (x, y, t, o = {}) => `<text x="${f1(x)}" y="${f1(y + (o.f || 16) * .35)}" fill="${o.c || C.ti}" font-size="${o.f || 16}" font-weight="${o.b || 600}" text-anchor="${o.a === 'i' ? 'start' : o.a === 'd' ? 'end' : 'middle'}"${o.h ? ' class="halo"' : ''}${o.op !== undefined ? ` opacity="${f1(o.op)}"` : ''}>${esc(t)}</text>`;
  const li = (x1, y1, x2, y2, c = C.ti, g = 3, o = {}) => `<path d="M${f1(x1)},${f1(y1)}L${f1(x2)},${f1(y2)}" fill="none" stroke="${c}" stroke-width="${g}" stroke-linecap="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.op !== undefined ? ` opacity="${(+o.op).toFixed(2)}"` : ''}/>`;
  const via = (d, o = {}) => `<path d="${d}" fill="${o.fi || 'none'}" stroke="${o.c || 'none'}" stroke-width="${o.g || 3}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.op !== undefined ? ` opacity="${(+o.op).toFixed(2)}"` : ''}${o.x || ''}/>`;
  const poli = (P, o) => via('M' + P.map(p => f1(p[0]) + ',' + f1(p[1])).join('L') + (o.abre ? '' : 'Z'), o);
  const ci = (x, y, r, c, o = {}) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(Math.max(0, r))}" fill="${c}"${o.c ? ` stroke="${o.c}" stroke-width="${o.g || 3}"` : ''}${o.op !== undefined ? ` opacity="${(+o.op).toFixed(2)}"` : ''}${o.x || ''}/>`;
  const re = (x, y, w, h, r, c, o = {}) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0, w))}" height="${f1(Math.max(0, h))}" rx="${r}" fill="${c}"${o.c ? ` stroke="${o.c}" stroke-width="${o.g || 3}"` : ''}${o.op !== undefined ? ` opacity="${(+o.op).toFixed(2)}"` : ''}${o.x || ''}/>`;
  const fl = (x1, y1, x2, y2, c = C.ti, g = 4, o = {}) => { const a = Math.atan2(y2 - y1, x2 - x1), l = g * 2.8; return li(x1, y1, x2, y2, c, g, o) + via(`M${f1(x2 - l * Math.cos(a - .55))},${f1(y2 - l * Math.sin(a - .55))}L${f1(x2)},${f1(y2)}L${f1(x2 - l * Math.cos(a + .55))},${f1(y2 - l * Math.sin(a + .55))}`, { c, g, op: o.op }); };
  // rótulo con fondo; no se sale del cuadro si se le da W
  const cha = (x, y, t, o = {}) => { const f = o.f || 16, w = ancho(t, f, o.b || 700) + 20, h = f + 14; if (o.W) x = lim(x, w / 2 + 4, o.W - w / 2 - 4); return re(x - w / 2, y - h / 2, w, h, h / 2.6, o.bg || C.ca, o.bo ? { c: o.bo, g: 2 } : {}) + tx(x, y, t, { f, b: o.b || 700, c: o.c || (/^#/.test(o.bg || '') ? '#1b1b1f' : C.ti) }); };
  // el punto que se agarra
  const asa = (k, x, y, c = C.k) => `<g data-a="${k}" class="asa">${ci(x, y, 30, 'transparent')}${ci(x, y, 15, c, { c: C.ca, g: 5 })}${ci(x, y, 5, C.ca)}</g>`;
  const tac = (k, dentro, nombre, on) => `<g data-t="${esc(k)}" class="tac" tabindex="0" role="button" aria-label="${esc(nombre)}"${on === undefined ? '' : ` aria-pressed="${!!on}"`}>${dentro}</g>`;

  const cas = (a, b) => Math.abs(a - b) < 1e-6;
  // ejes con escala distinta en x y en y; px y py, cada cuánto va una raya
  const ejes = (W, H, x0, x1, y0, y1, o = {}) => {
    const l = o.l ?? 10, r = o.r ?? 10, t = o.t ?? 12, b = o.b ?? 28, kx = (W - l - r) / (x1 - x0), ky = (H - t - b) / (y1 - y0), X = x => l + (x - x0) * kx, Y = y => H - b - (y - y0) * ky, e0 = lim(0, y0, y1), x00 = lim(0, x0, x1); let g = '';
    for (let x = Math.ceil(x0 / (o.px || 1)) * (o.px || 1); x <= x1 + 1e-9; x += o.px || 1) { g += li(X(x), t, X(x), H - b, cas(x, 0) ? C.t2 : C.l1, cas(x, 0) ? 2.5 : 1); if (!o.mudo) { const c = cas(x, 0) && y0 < 0; g += tx(X(x) - (c ? 7 : 0), Math.min(Y(e0) + (o.baja || 16), H - 10), es(x), { f: 13, c: C.t2, a: c ? 'd' : '' }); } }
    if (o.py !== 0) for (let y = Math.ceil(y0 / (o.py || 1)) * (o.py || 1); y <= y1 + 1e-9; y += o.py || 1) { g += li(l, Y(y), W - r, Y(y), cas(y, 0) ? C.t2 : C.l1, cas(y, 0) ? 2.5 : 1); if (!cas(y, 0) && !o.muda) g += tx(X(x00) - 7, Y(y), es(y), { f: 13, c: C.t2, a: 'd' }); } else g += li(l, Y(e0), W - r, Y(e0), C.t2, 2.5);
    return { X, Y, g, x: p => x0 + (p - l) / kx, t, b: H - b };
  };
  const trazo = (f, a, b, P, o) => { let d = '', on = false; for (let i = 0; i <= 120; i++) { const x = a + (b - a) * i / 120, y = P.Y(f(x)); if (!isFinite(y) || y < -400 || y > 2000) { on = false; continue; } d += (on ? 'L' : 'M') + f1(P.X(x)) + ',' + f1(y); on = true; } return via(d, { g: 5, ...o }); };

  /* ---------- el banco ---------- */
  const mando = m => m.r ? `<label data-m><span class="lab"><span>${m.t}</span><span class="v" data-v="${m.r}"></span></span><input type="range" data-r="${m.r}" min="${m.min}" max="${m.max}" step="${m.p || 1}"></label>`
    : m.o ? `<div data-m role="group" aria-label="${esc(m.t)}"><span class="lab"><span>${m.t}</span></span><div class="seg">${m.v.map(([v, t]) => `<button type="button" data-o="${m.o}" value="${esc(v)}">${t}</button>`).join('')}</div></div>`
      : m.i ? `<label data-m class="llave"><input type="checkbox" data-i="${m.i}"><i></i><span>${m.t}</span></label>` : `<div data-m><button type="button" class="btn peq hueco" data-b>${m.b}</button></div>`;

  function banco(el, o) {
    const s = { ...o.s }, v = { ...s }, nom = el.dataset.w, q = x => el.querySelector(x), qa = x => [...el.querySelectorAll(x)], seco = new Set(o.seco || []), M = o.m || [], G = window.N && N.prog ? (N.prog.lab = N.prog.lab || {}) : {};
    let W = 0, H = 0, raf = 0, ult = 0, i = 0, hecho = false, espera = 0, vista = true, agarra = null;
    el.classList.add('widget', 'lab'); el.style.setProperty('--kt', sobre(getComputedStyle(el).getPropertyValue('--k'))); el.innerHTML = `<div class="lab-c"><h3>${o.t}</h3><ol aria-hidden="true">${o.retos.map(() => '<li></li>').join('')}</ol><div class="lab-q" role="status"><p></p></div><div class="lab-b"><button type="button" class="btn peq" data-sg hidden></button><button type="button" class="enlace" data-pi hidden>Pista</button></div></div>
      <div class="wb"><div class="lab-d">${o.html ? '' : '<svg role="img"></svg>'}</div><div class="ctrl">${M.map(mando).join('').replace(/(?:<div data-m><button[^>]*data-b>[^<]*<\/button><\/div>){2,}/g, x => `<div class="bts">${x}</div>`)}${o.dice ? '<div class="readout" data-out></div>' : ''}${o.pie ? `<p class="small muted">${o.pie}</p>` : ''}</div></div>`;
    const d = q('.lab-d'), svg = q('svg'), sal = q('[data-out]'), P = qa('.lab-c li'); if (svg) svg.setAttribute('aria-label', o.t);

    const refleja = () => {
      qa('[data-m]').forEach((x, j) => { if (M[j].si) x.hidden = !M[j].si(s); });
      M.forEach(m => { if (m.r) { const x = q(`[data-r="${m.r}"]`); x.value = s[m.r]; const t = (m.f || (y => es(y, 2)))(s[m.r], s); q(`[data-v="${m.r}"]`).textContent = t; x.setAttribute('aria-valuetext', t); x.style.setProperty('--p', (s[m.r] - m.min) / (m.max - m.min) * 100 + '%'); } else if (m.i) q(`[data-i="${m.i}"]`).checked = !!s[m.i]; });
      qa('[data-o]').forEach(b => b.setAttribute('aria-pressed', String(s[b.dataset.o]) === b.value)); if (sal) sal.innerHTML = o.dice(s).replace(/([\d)|])·(?=[\d(|√c])/g, '$1\u2009·\u2009');
    };
    const dibuja = () => {
      if (o.html) { o.html(d, v, s, W); return; } const f = document.activeElement && svg.contains(document.activeElement) ? document.activeElement.dataset.t : null;
      svg.innerHTML = o.pinta(v, W, H, s); if (f !== null) { const x = svg.querySelector(`[data-t="${CSS.escape(f)}"]`); if (x) x.focus({ preventScroll: true }); }
    };
    const paso = t => {
      raf = 0; if (!el.isConnected) return; const dt = Math.min(.05, (t - ult) / 1000 || .016), Q = QUIETO(); ult = t; let sigue = false;
      if (o.cada && vista && !Q && o.cada(dt, s, v) !== false) sigue = true;
      for (const k in s) { if (typeof s[k] !== 'number' || seco.has(k) || Q) { v[k] = s[k]; continue; } const e = s[k] - v[k]; if (Math.abs(e) > Math.max(1e-3, Math.abs(s[k]) * 1e-3)) { v[k] += e * (1 - Math.exp(-dt * 16)); sigue = true; } else v[k] = s[k]; }
      dibuja(); if (sigue) pide();
    };
    const pide = () => { if (!raf) { raf = requestAnimationFrame(paso); } };
    const mide = () => { const w = Math.round(d.clientWidth); if (!w) return; const h = Math.round(o.alto ? o.alto(W) : W < 480 ? 320 : 400), c = q('.ctrl'); if (w !== W) { W = w; H = 0; }
      // si los mandos van al lado y ocupan más que el dibujo, el dibujo crece hasta su altura (nunca encoge al cambiar un texto)
      if (svg && c.offsetLeft > d.offsetLeft + 10) { svg.style.height = '0px'; H = Math.max(H, h, Math.min(c.offsetHeight, Math.round(h * 1.5))); } else H = h;
      if (svg) { svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.height = H + 'px'; } pide(); };

    /* los retos: se dan por buenos cuando el estado se queda quieto medio segundo */
    const fijo = t => t.replace(/ (?=%|metros?\b|\d+(?:[\s,.:]|$))/g, '\u00a0'), reto = () => { const r = o.retos[i]; hecho = false; if (r.pon) { r.pon(s); refleja(); pide(); } else if (r.ok(s)) { Object.assign(s, o.s); refleja(); pide(); } q('.lab-q').classList.remove('si', 'pi'); q('.lab-q p').innerHTML = fijo(r.q); q('[data-sg]').hidden = true; q('[data-pi]').hidden = !r.p; P.forEach((x, j) => { x.className = j < i ? 'ya' : j === i ? 'va' : ''; }); };
    const mira = () => {
      const r = o.retos[i]; if (hecho || agarra || !r.ok(s)) return; hecho = true; const u = i === o.retos.length - 1, z = q('.lab-q'); P[i].className = 'ya'; z.classList.remove('pi'); z.classList.add('si'); z.firstElementChild.innerHTML = fijo(typeof r.si === 'function' ? r.si(s) : r.si); q('[data-pi]').hidden = true;
      const b = q('[data-sg]'); b.hidden = false; b.textContent = u ? 'Empezar otra vez' : 'Siguiente reto'; b.classList.toggle('hueco', u); G[nom] = Math.max(G[nom] || 0, i + 1); if (window.N && N.guardaProg) N.guardaProg(); el.dispatchEvent(new CustomEvent('reto', { bubbles: true, detail: { nom, n: i + 1, de: o.retos.length } }));
    };
    const cambia = () => { refleja(); pide(); clearTimeout(espera); espera = setTimeout(mira, 480); };
    q('[data-sg]').onclick = () => { i = (i + 1) % o.retos.length; if (!i) { Object.assign(s, o.s); refleja(); pide(); } reto(); q('.lab-q').scrollIntoView({ block: 'nearest', behavior: QUIETO() ? 'auto' : 'smooth' }); };
    q('[data-pi]').onclick = () => { const z = q('.lab-q'), on = z.classList.toggle('pi'); z.firstElementChild.innerHTML = fijo(on ? o.retos[i].p : o.retos[i].q); q('[data-pi]').textContent = on ? 'Ver el reto' : 'Pista'; };

    const c = q('.ctrl'); c.addEventListener('input', e => { const x = e.target; if (x.dataset.r) { s[x.dataset.r] = +x.value; if (o.al) o.al(s, x.dataset.r); cambia(); } else if (x.dataset.i) { s[x.dataset.i] = x.checked; if (o.al) o.al(s, x.dataset.i); cambia(); } });
    c.addEventListener('click', e => { const x = e.target.closest('button'); if (!x) return; if (x.dataset.o) { const n = typeof o.s[x.dataset.o] === 'number'; s[x.dataset.o] = n ? +x.value : x.value; if (o.al) o.al(s, x.dataset.o); cambia(); } else if ('b' in x.dataset) { M[qa('[data-m]').indexOf(x.closest('[data-m]'))].f(s, v, el); cambia(); } });
    if (svg) {
      const mueve = e => { const r = svg.getBoundingClientRect(); o.arr[agarra](s, (e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height, W, H); cambia(); };
      svg.addEventListener('pointerdown', e => { const a = e.target.closest('[data-a]'); if (!a || !o.arr) return; agarra = a.dataset.a; svg.setPointerCapture(e.pointerId); e.preventDefault(); el.classList.add('coge'); mueve(e); });
      svg.addEventListener('pointermove', e => { if (agarra) mueve(e); }); const suelta = () => { if (!agarra) return; agarra = null; el.classList.remove('coge'); if (o.suelta) o.suelta(s); cambia(); }; svg.addEventListener('pointerup', suelta); svg.addEventListener('pointercancel', suelta);
      const pulsa = e => { const t = e.target.closest('[data-t]'); if (t && o.toca) { o.toca(s, t.dataset.t); cambia(); return true; } }; svg.addEventListener('click', pulsa); svg.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && pulsa(e)) e.preventDefault(); });
    }
    new ResizeObserver(mide).observe(d); new IntersectionObserver(E => { vista = E[0].isIntersecting; if (vista) pide(); }).observe(el);
    refleja(); mide(); reto(); return { s, cambia, el };
  }
  window.LAB = Object.assign(window.LAB || {}, { banco });
  window.LABU = { C, lim, mez, es, f1, esc, QUIETO, ancho, tx, li, via, poli, ci, re, fl, cha, asa, tac, banco, ejes, trazo };
})();
