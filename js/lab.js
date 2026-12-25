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
   Antes de los retos, la primera vez, va la apuesta (js/lab-apuestas.js). Con data-reto="1" sale solo ese reto, para la ronda; con data-sg="#/…", adónde se va al acabar los tres.
   Todo lo que se arrastra tiene además su mando, para usarlo con el teclado. */
(function () {
  'use strict';
  const C = { az: '#2e6aff', ro: '#ff5436', am: '#ffc629', ve: '#12a66a', rs: '#ff8fc0', na: '#ff8a1f', li: '#a78bfa', ce: '#4cc3f0', lm: '#a3d13a', te: '#d98a5b', no: '#1b1b1f', ti: 'var(--ink)', t2: 'var(--ink-2)', ln: 'var(--line-2)', l1: 'var(--line)', ca: 'var(--card)', su: 'var(--suave)', k: 'var(--k)', kt: 'var(--kt)', t: 'var(--t)' };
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
    const s = { ...o.s }, v = { ...s }, nom = el.dataset.w, q = x => el.querySelector(x), qa = x => [...el.querySelectorAll(x)], seco = new Set(o.seco || []), M = o.m || [], PR = window.N && N.prog ? N.prog : {}, G = PR.lab = PR.lab || {}, MARCA = PR.labm = PR.labm || {}, VISTA = PR.laba = PR.laba || {}, uno = el.dataset.reto === undefined ? -1 : +el.dataset.reto, A = uno < 0 && !VISTA[nom] && !G[nom] ? (window.APUESTAS || {})[nom] : null;
    let W = 0, H = 0, raf = 0, ult = 0, i = 0, hecho = false, espera = 0, vista = true, agarra = null, lento = false, mov = 0, ayuda = false, sueno = 0, pre = !!A;
    el.classList.add('widget', 'lab'); el.style.setProperty('--kt', sobre(getComputedStyle(el).getPropertyValue('--k'))); const PZ = window.PIEZAS, quien = el.dataset.pz || ((window.LABS || {})[nom] || [])[2] || 'mat';
    el.innerHTML = `<div class="lab-c">${PZ ? `<div class="lab-p" aria-hidden="true">${PZ.pieza(quien)}</div>` : ''}<h3>${o.t}</h3><ol aria-hidden="true">${o.retos.map(() => '<li></li>').join('')}</ol><div class="lab-q" role="status"><p></p><small></small></div><div class="lab-b"><button type="button" class="btn peq" data-sg hidden></button><button type="button" class="enlace" data-pi hidden>Pista</button></div><div class="lab-ap" role="group" aria-label="Tu apuesta" hidden></div></div>
      <div class="wb"><div class="lab-d">${o.html ? '' : '<svg role="img"></svg>'}</div><div class="ctrl">${M.map(mando).join('').replace(/(?:<div data-m><button[^>]*data-b>[^<]*<\/button><\/div>){2,}/g, x => `<div class="bts">${x}</div>`)}${o.dice ? '<div class="readout" data-out></div>' : ''}${o.pie ? `<p class="small muted">${o.pie}</p>` : ''}</div></div>`;
    const d = q('.lab-d'), svg = q('svg:not(.pz)'), sal = q('[data-out]'), P = qa('.lab-c li'), pz = q('.lab-p .pz'); if (svg) svg.setAttribute('aria-label', o.t);
    // el personaje: mira lo que mueves, piensa si se atasca contigo, salta cuando sale y se duerme si lo dejas solo
    const gesto = (g, b) => { if (pz) PZ.gesto(pz, g, b); }, cara = b => { if (pz) PZ.cara(pz, b); }, despierta = () => { if (!pz) return; if (pz.classList.contains('c-duerme')) cara('contenta'); clearTimeout(sueno); sueno = setTimeout(() => { if (el.isConnected && !hecho) { PZ.pose(pz, '', 0); cara('dormida'); } }, 45000); };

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
      for (const k in s) { if (typeof s[k] !== 'number' || seco.has(k) || Q) { v[k] = s[k]; continue; } const e = s[k] - v[k]; if (Math.abs(e) > Math.max(1e-3, Math.abs(s[k]) * 1e-3)) { v[k] += e * (1 - Math.exp(-dt * (lento ? 7 : 16))); sigue = true; } else v[k] = s[k]; }
      dibuja(); if (sigue) pide();
    };
    const pide = () => { if (!raf) { raf = requestAnimationFrame(paso); } };
    const mide = () => { const w = Math.round(d.clientWidth); if (!w) return; const h = Math.round(o.alto ? o.alto(W) : W < 480 ? 320 : 400), c = q('.ctrl'); if (w !== W) { W = w; H = 0; }
      // si los mandos van al lado y ocupan más que el dibujo, el dibujo crece hasta su altura (nunca encoge al cambiar un texto)
      if (svg && c.offsetLeft > d.offsetLeft + 10) { svg.style.height = '0px'; H = Math.max(H, h, Math.min(c.offsetHeight, Math.round(h * 1.5))); } else H = h;
      if (svg) { svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.height = H + 'px'; } pide(); };

    /* los retos: se dan por buenos cuando el estado se queda quieto medio segundo */
    const fijo = t => t.replace(/ (?=%|metros?\b|\d+(?:[\s,.:]|$))/g, '\u00a0'), z = q('.lab-q'), dilo = (t, c = '', nota = '') => { z.className = 'lab-q ' + c; z.firstElementChild.innerHTML = fijo(t); z.lastElementChild.textContent = nota; }, B = q('[data-sg]'), pone = (k, c) => { Object.assign(s, typeof k === 'function' ? {} : k); if (typeof k === 'function') k(s, o); else if (o.al) for (const x in k) o.al(s, x); };
    const reto = () => {
      const r = o.retos[i]; hecho = false; mov = 0; ayuda = false; if (r.pon) { r.pon(s); refleja(); pide(); } else if (r.ok(s)) { Object.assign(s, o.s); refleja(); pide(); } const m = (MARCA[nom] || [])[i];
      dilo(r.q, '', m ? `Tu mejor marca: ${m} ${m === 1 ? 'movimiento' : 'movimientos'}` : ''); B.hidden = true; q('[data-pi]').hidden = !r.p; q('[data-pi]').textContent = 'Pista'; P.forEach((x, j) => { x.className = j < i ? 'ya' : j === i ? 'va' : ''; }); if (pz) { PZ.pose(pz, '', 0); cara('contenta'); } despierta();
    };
    const mira = () => {
      const r = o.retos[i]; if (pre || hecho || agarra) return; if (!r.ok(s)) { if (mov === 9) gesto('piensa', 'piensa'); return; }
      hecho = true; const u = i === o.retos.length - 1, L = MARCA[nom] = MARCA[nom] || [], antes = L[i], n = Math.max(1, mov); if (!antes || n < antes) L[i] = n; P[i].className = 'ya';
      dilo(typeof r.si === 'function' ? r.si(s) : r.si, 'si', `${n === 1 ? 'En un movimiento' : `En ${n} movimientos`}${antes && n < antes ? ', tu mejor marca' : antes && n > antes ? `. Tu mejor marca es ${antes}` : ''}`); q('[data-pi]').hidden = true;
      B.hidden = false; B.textContent = uno >= 0 ? 'Siguiente' : u ? el.dataset.sg ? 'Otro laboratorio' : 'Empezar otra vez' : 'Siguiente reto'; B.classList.toggle('hueco', u && uno < 0 && !el.dataset.sg);
      gesto('fiesta', 'abierta'); if (u && uno < 0) lluvia(); G[nom] = Math.max(G[nom] || 0, uno >= 0 ? Math.min(G[nom] || 0, 3) : i + 1); if (window.N && N.guardaProg) N.guardaProg(); el.dispatchEvent(new CustomEvent('reto', { bubbles: true, detail: { nom, n: i + 1, de: o.retos.length, mov: n, ayuda } }));
    };
    // al completar los tres, saltan unas cuantas piezas desde el personaje
    const lluvia = () => { if (!pz || QUIETO()) return; const c = q('.lab-p'), K = [C.az, C.ro, C.am, C.ve, C.rs, C.li]; for (let j = 0; j < 14; j++) { const x = document.createElement('i'), a = -Math.PI * (.12 + .76 * j / 13), f = 90 + 70 * ((j * 7) % 5) / 4; x.style.background = K[j % 6]; x.style.borderRadius = ['50%', '4px', '50% 50% 0 0'][j % 3]; c.append(x); x.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${f1(Math.cos(a) * f)}px,${f1(Math.sin(a) * f)}px) rotate(${j * 40}deg)`, opacity: 1, offset: .45, easing: 'ease-in' }, { transform: `translate(${f1(Math.cos(a) * f * 1.25)}px,${f1(Math.sin(a) * f + 170)}px) rotate(${j * 90}deg)`, opacity: 0 }], { duration: 1300 + j * 30, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = () => x.remove(); } };

    /* la apuesta: dices qué va a pasar y el laboratorio mueve sus mandos solo */
    const ap = q('.lab-ap'), MR = M.filter(m => m.r), empieza = () => { pre = false; lento = false; el.classList.remove('lab-pre'); q('.wb').inert = false; ap.hidden = true; VISTA[nom] = 1; if (window.N && N.guardaProg) N.guardaProg(); Object.assign(s, JSON.parse(JSON.stringify(o.s))); refleja(); reto(); pide(); };
    const actua = fin => {
      Object.assign(s, JSON.parse(JSON.stringify(o.s))); if (A[5]) pone(A[5]); Object.assign(v, s); refleja(); pide(); const de = { ...s }; pone(A[3]); const a = { ...s }, X = MR.filter(m => a[m.r] !== de[m.r]), t0 = performance.now(), T = 1700; if (!X.length || QUIETO()) { refleja(); pide(); setTimeout(fin, QUIETO() ? 0 : 900); return; }
      lento = true; const va = t => { if (!el.isConnected || !pre) return; const u = lim((t - t0 - 250) / T), e = u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2; for (const m of X) { const p = m.p || 1, y = de[m.r] + (a[m.r] - de[m.r]) * e; s[m.r] = u === 1 ? a[m.r] : lim(+(m.min + Math.round((y - m.min) / p) * p).toFixed(4), m.min, m.max); } refleja(); pide(); if (u < 1) requestAnimationFrame(va); else setTimeout(fin, 350); }; requestAnimationFrame(va);
    };
    const apuesta = () => {
      el.classList.add('lab-pre'); q('.wb').inert = true; dilo(A[0]); ap.hidden = false; q('[data-pi]').hidden = true; B.hidden = true; ap.innerHTML = A[1].map((t, j) => `<button type="button" class="btn hueco peq" data-ap="${j}">${t}</button>`).join(''); if (A[5]) { pone(A[5]); Object.assign(v, s); refleja(); pide(); }
      ap.onclick = e => { const b = e.target.closest('[data-ap]'); if (!b || ap.classList.contains('ya')) return; const j = +b.dataset.ap, bien = j === A[2]; ap.classList.add('ya'); b.classList.add('mia'); b.setAttribute('aria-pressed', 'true'); cara('sorpresa'); z.className = 'lab-q mira'; z.lastElementChild.textContent = 'Míralo';
        actua(() => { if (!el.isConnected) return; lento = false; ap.children[A[2]].classList.add('ok'); gesto(bien ? 'salta' : 'asiente', bien ? 'abierta' : 'contenta'); dilo(A[4], bien ? 'si' : 'si casi', bien ? 'Has acertado' : 'Esta no era'); B.hidden = false; B.textContent = 'A los retos'; B.classList.remove('hueco'); el.dispatchEvent(new CustomEvent('apuesta', { bubbles: true, detail: { nom, bien } })); }); };
    };
    const cambia = () => { refleja(); pide(); despierta(); clearTimeout(espera); espera = setTimeout(mira, 480); }, cuenta = () => { if (!hecho && !pre) mov++; };
    B.onclick = () => { if (pre) { empieza(); return; } if (uno >= 0) { el.dispatchEvent(new CustomEvent('sigue', { bubbles: true })); return; } if (i === o.retos.length - 1 && el.dataset.sg) { location.hash = el.dataset.sg; return; } i = (i + 1) % o.retos.length; if (!i) { Object.assign(s, o.s); refleja(); pide(); } reto(); z.scrollIntoView({ block: 'nearest', behavior: QUIETO() ? 'auto' : 'smooth' }); };
    q('[data-pi]').onclick = () => { const on = z.classList.toggle('pi'); ayuda = true; gesto(on ? 'ensena' : '', 'contenta'); z.firstElementChild.innerHTML = fijo(on ? o.retos[i].p : o.retos[i].q); q('[data-pi]').textContent = on ? 'Ver el reto' : 'Pista'; };

    const c = q('.ctrl'); c.addEventListener('input', e => { const x = e.target; if (x.dataset.r) { s[x.dataset.r] = +x.value; if (o.al) o.al(s, x.dataset.r); cambia(); } else if (x.dataset.i) { s[x.dataset.i] = x.checked; if (o.al) o.al(s, x.dataset.i); cambia(); } }); c.addEventListener('change', cuenta);
    c.addEventListener('click', e => { const x = e.target.closest('button'); if (!x) return; cuenta(); if (x.dataset.o) { const n = typeof o.s[x.dataset.o] === 'number'; s[x.dataset.o] = n ? +x.value : x.value; if (o.al) o.al(s, x.dataset.o); cambia(); } else if ('b' in x.dataset) { M[qa('[data-m]').indexOf(x.closest('[data-m]'))].f(s, v, el); cambia(); } });
    if (svg) {
      const mueve = e => { const r = svg.getBoundingClientRect(); o.arr[agarra](s, (e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height, W, H); cambia(); };
      svg.addEventListener('pointerdown', e => { const a = e.target.closest('[data-a]'); if (!a || !o.arr) return; agarra = a.dataset.a; svg.setPointerCapture(e.pointerId); e.preventDefault(); el.classList.add('coge'); if (!hecho) cara('sorpresa'); mueve(e); });
      svg.addEventListener('pointermove', e => { if (agarra) mueve(e); }); const suelta = () => { if (!agarra) return; agarra = null; cuenta(); if (!hecho) cara('contenta'); el.classList.remove('coge'); if (o.suelta) o.suelta(s); cambia(); }; svg.addEventListener('pointerup', suelta); svg.addEventListener('pointercancel', suelta);
      const pulsa = e => { const t = e.target.closest('[data-t]'); if (t && o.toca) { cuenta(); o.toca(s, t.dataset.t); cambia(); return true; } }; svg.addEventListener('click', pulsa); svg.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && pulsa(e)) e.preventDefault(); });
    }
    new ResizeObserver(() => requestAnimationFrame(mide)).observe(d); new IntersectionObserver(E => { vista = E[0].isIntersecting; if (vista) pide(); }).observe(el);
    refleja(); mide(); if (A) apuesta(); else { i = uno >= 0 ? uno : (G[nom] || 0) < o.retos.length ? G[nom] || 0 : 0; reto(); } return { s, cambia: () => { cuenta(); cambia(); }, el };
  }
  window.LAB = Object.assign(window.LAB || {}, { banco });
  window.LABU = { C, lim, mez, es, f1, esc, QUIETO, ancho, tx, li, via, poli, ci, re, fl, cha, asa, tac, banco, ejes, trazo };
})();
