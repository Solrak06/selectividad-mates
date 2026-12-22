/* Animaciones de Física, Química, Biología, Geografía, Empresa, Tecnología, Dibujo e Historia.
   Mismo contrato que widgets.js: W.nombre(contenedor, opciones). */
(function () {
  'use strict';
  const { Plot, fmt, alpha } = M;
  const { shell, slider, bindSliders, val, setVal, visible } = W._;
  const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const es = (v, d = 2) => fmt(v, d).replace('.', ',');
  const sci = (v, d = 2) => { if (!v) return '0'; const e = Math.floor(Math.log10(Math.abs(v))); return e > 3 || e < -2 ? `${es(v / 10 ** e, d)}·10${String(e).replace('-', '⁻').replace(/\d/g, x => '⁰¹²³⁴⁵⁶⁷⁸⁹'[x])}` : es(v, d); };
  const opciones = (k, etiqueta, lista) => `<label>${etiqueta}<select data-s="${k}">${lista.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>`;
  const sel = (ui, k) => ui.q(`[data-s="${k}"]`).value;
  const alCambiar = (ui, cb) => ui.qa('select,input[type=checkbox]').forEach(s => s.addEventListener('change', cb));
  // Bucle que solo corre a la vista. Con «reducir movimiento» dibuja un fotograma y responde a los controles.
  function bucle(el, paso) {
    let on = false, corre = false, ult = 0;
    const f = t => { if (!on || !document.body.contains(el)) { corre = false; return; } const dt = Math.min(.05, (t - ult) / 1000 || .016); ult = t; paso(dt); requestAnimationFrame(f); };
    if (quieto()) { paso(0); return; }
    visible(el, v => { on = v; if (v && !corre) { corre = true; ult = performance.now(); requestAnimationFrame(f); } });
  }
  const sinEjes = p => { p.grid = () => { }; };

  /* ---------- Física ---------- */
  W.orbita = function (el) {
    const GM = 3.986e14, RT = 6.371e6;
    const ui = shell(el, 'Órbita y segunda ley de Kepler', '', `
      ${slider('a', 'Radio medio (radios terrestres)', 1.6, 7, .1, 3.5)}${slider('e', 'Excentricidad', 0, .6, .01, .35)}
      <div class="readout" data-out></div><p class="small muted">Las dos zonas sombreadas tienen la misma área y se barren en el mismo tiempo.</p>`, { height: 340 });
    let fase = .6;
    const kepler = (Me, e) => { let E = Me; for (let i = 0; i < 12; i++) E -= (E - e * Math.sin(E) - Me) / (1 - e * Math.cos(E)); return E; };
    const pos = (Me, a, e) => { const E = kepler(Me, e); return [a * (Math.cos(E) - e), a * Math.sqrt(1 - e * e) * Math.sin(E)]; };
    const p = new Plot(ui.cv, { xmin: -8, xmax: 8, ymin: -6, ymax: 6, equal: true, pan: false, draw }); sinEjes(p);
    function draw(P) {
      const c = P.c, a = val(ui, 'a'), e = Math.min(val(ui, 'e'), 1 - 1.12 / a), k = 5.6 / a, m = q => [q[0] * k + e * 5.6 * .6, q[1] * k];
      const pts = []; for (let i = 0; i <= 120; i++) pts.push(m(pos(i / 120 * 2 * Math.PI, a, e)));
      for (const ini of [-.35, Math.PI - .35]) { const s = [m([0, 0])]; for (let i = 0; i <= 24; i++) s.push(m(pos(ini + .7 * i / 24, a, e))); P.poly(s, alpha(c.prob, .16)); }
      P.poly(pts, null, c.ink3, 1.5);
      const T0 = m([0, 0]); P.ctx.beginPath(); P.ctx.arc(P.X(T0[0]), P.Y(T0[1]), Math.max(5, P.X(k) - P.X(0)), 0, 7); P.ctx.fillStyle = c.ana; P.ctx.fill();
      const q = pos(fase, a, e), r = Math.hypot(...q), Q = m(q), Q2 = m(pos(fase + .01, a, e)), d = Math.hypot(Q2[0] - Q[0], Q2[1] - Q[1]);
      const v = Math.sqrt(GM * (2 / (r * RT) - 1 / (a * RT))), L = v / 2600;
      P.arrow(Q[0], Q[1], Q[0] + (Q2[0] - Q[0]) / d * L, Q[1] + (Q2[1] - Q[1]) / d * L, c.ink); P.text('v', Q[0] + (Q2[0] - Q[0]) / d * L, Q[1] + (Q2[1] - Q[1]) / d * L, c.ink, { dx: 8 });
      const g = Math.hypot(Q[0] - T0[0], Q[1] - T0[1]), G = Math.min(1.8, 9 / (r * r) + .7); P.arrow(Q[0], Q[1], Q[0] + (T0[0] - Q[0]) / g * G, Q[1] + (T0[1] - Q[1]) / g * G, c.prob); P.point(Q[0], Q[1], c.ink, 6);
      const T = 2 * Math.PI * Math.sqrt((a * RT) ** 3 / GM);
      ui.q('[data-out]').textContent = `Distancia al centro: ${es(r * RT / 1e6, 1)}·10⁶ m\nVelocidad: ${es(v / 1000)} km/s\nCampo g: ${es(GM / (r * RT) ** 2)} m/s²\nPeriodo: ${es(T / 3600, 1)} h`;
    }
    bindSliders(ui, () => p.redraw()); bucle(el, dt => { fase = (fase + dt * 7 / val(ui, 'a') ** 1.5) % (2 * Math.PI); p.redraw(); });
  };

  W.cargas = function (el) {
    const ui = shell(el, 'Campo de dos cargas', '', `
      ${slider('q1', 'Carga izquierda (µC)', -3, 3, 1, 2)}${slider('q2', 'Carga derecha (µC)', -3, 3, 1, -2)}
      <div class="readout" data-out></div><p class="small muted">Arrastra el punto para medir el campo y el potencial en otro sitio.</p>`, { height: 340 });
    let px = [.4, 1.7]; const A = [-2, 0], B = [2, 0], K = 9e3; // K·µC en m
    const campo = (x, y) => { const s = [0, 0]; for (const [Q, q] of [[A, val(ui, 'q1')], [B, val(ui, 'q2')]]) { const dx = x - Q[0], dy = y - Q[1], r = Math.max(.15, Math.hypot(dx, dy)); s[0] += K * q * dx / r ** 3; s[1] += K * q * dy / r ** 3; } return s; };
    const p = new Plot(ui.cv, { xmin: -5, xmax: 5, ymin: -3.6, ymax: 3.6, equal: true, draw }); sinEjes(p);
    function draw(P) {
      const c = P.c, q1 = val(ui, 'q1'), q2 = val(ui, 'q2'), { ctx } = P;
      for (const [Q, q] of [[A, q1], [B, q2]]) { const n = Math.abs(q) * 6; for (let i = 0; i < n; i++) {
        const an = (i + .5) / n * 2 * Math.PI, s = Math.sign(q); let x = Q[0] + .28 * Math.cos(an), y = Q[1] + .28 * Math.sin(an);
        if (q < 0 && (q === q2 ? q1 : q2) > 0 && Math.abs(q1) >= Math.abs(q2) && Q === B) break; // ya llegan desde la positiva
        ctx.beginPath(); ctx.moveTo(P.X(x), P.Y(y)); let fl = null;
        for (let k = 0; k < 900; k++) { const e = campo(x, y), m = Math.hypot(...e); if (!m) break; x += s * .03 * e[0] / m; y += s * .03 * e[1] / m; ctx.lineTo(P.X(x), P.Y(y)); if (k === 42) fl = [x, y, Math.atan2(-s * e[1], s * e[0]), s]; if (Math.abs(x) > 9 || Math.abs(y) > 7 || Math.hypot(x - A[0], y - A[1]) < .24 || Math.hypot(x - B[0], y - B[1]) < .24) break; }
        ctx.strokeStyle = c.ink3; ctx.lineWidth = 1.2; ctx.stroke();
        if (fl) { const t = fl[2] + (fl[3] < 0 ? Math.PI : 0), X = P.X(fl[0]), Y = P.Y(fl[1]); ctx.beginPath(); ctx.moveTo(X + 6 * Math.cos(t), Y + 6 * Math.sin(t)); ctx.lineTo(X + 6 * Math.cos(t + 2.5), Y + 6 * Math.sin(t + 2.5)); ctx.lineTo(X + 6 * Math.cos(t - 2.5), Y + 6 * Math.sin(t - 2.5)); ctx.fillStyle = c.ink2; ctx.fill(); }
      } }
      for (const [Q, q] of [[A, q1], [B, q2]]) { P.point(Q[0], Q[1], q > 0 ? c.prob : q < 0 ? c.ana : c.ink3, 15); P.text(q > 0 ? '+' : q < 0 ? '−' : '0', Q[0], Q[1], c.card, { align: 'center', base: 'middle', font: '600 18px sans-serif' }); }
      const e = campo(...px), m = Math.hypot(...e), L = Math.min(2.4, .5 + Math.log10(1 + m / 400)); if (m) P.arrow(px[0], px[1], px[0] + e[0] / m * L, px[1] + e[1] / m * L, c.ink, 3); P.point(px[0], px[1], c.ink, 6);
      const V = K * q1 / Math.hypot(px[0] - A[0], px[1] - A[1]) + K * q2 / Math.hypot(px[0] - B[0], px[1] - B[1]);
      ui.q('[data-out]').textContent = `En el punto\nE = ${sci(m)} N/C\nV = ${sci(V)} V\n${q1 * q2 < 0 ? 'Signos opuestos: las líneas van de la + a la −' : q1 && q2 ? 'Mismo signo: entre ellas hay un punto con E = 0' : ''}`;
    }
    let ag = false; p.onPointer = (t, e) => { const r = ui.cv.getBoundingClientRect(), x = p.ix(e.clientX - r.left), y = p.iy(e.clientY - r.top); if (t === 'down') { ag = true; ui.cv.setPointerCapture(e.pointerId); } if (t === 'up') ag = false; if (ag) { px = [x, y]; p.redraw(); } return true; };
    bindSliders(ui, () => p.redraw()); p.redraw();
  };

  W.onda = function (el) {
    const ui = shell(el, 'Onda armónica', '', `
      ${slider('A', 'Amplitud A (m)', .2, 2, .1, 1.2)}${slider('l', 'Longitud de onda λ (m)', 1, 8, .5, 4)}${slider('T', 'Periodo T (s)', .5, 4, .1, 2)}
      <div class="readout" data-out></div><p class="small muted">El punto rojo solo sube y baja: la onda transporta energía, no materia.</p>`, { height: 300 });
    let t = 0;
    const p = new Plot(ui.cv, { xmin: -.6, xmax: 12, ymin: -2.6, ymax: 2.9, pan: false, draw });
    function draw(P) {
      const c = P.c, A = val(ui, 'A'), l = val(ui, 'l'), T = val(ui, 'T'), k = 2 * Math.PI / l, w = 2 * Math.PI / T, f = x => A * Math.sin(w * t - k * x);
      P.fn(f, c.ana, 3, { from: 0 }); const x0 = 3; P.line(x0, -A, x0, A, c.prob, 1.5, [4, 4]); P.point(x0, f(x0), c.prob, 8);
      const cr = ((t / T - .25) % 1 + 1) % 1 * l; if (cr + l < 12) { P.line(cr, A + .35, cr + l, A + .35, c.ink, 1.5); P.line(cr, A + .2, cr, A + .5, c.ink); P.line(cr + l, A + .2, cr + l, A + .5, c.ink); P.text('λ', cr + l / 2, A + .5, c.ink, { align: 'center', dy: -3 }); }
      ui.q('[data-out]').textContent = `y(x,t) = ${es(A, 1)}·sen(${es(w)}t − ${es(k)}x)\nf = 1/T = ${es(1 / T)} Hz\nv = λ/T = ${es(l / T)} m/s\nv máx. de un punto = Aω = ${es(A * w)} m/s`;
    }
    bindSliders(ui, () => p.redraw()); bucle(el, dt => { t += dt; p.redraw(); });
  };

  W.lente = function (el) {
    const ui = shell(el, 'Imagen en una lente delgada', '', `
      ${slider('f', 'Distancia focal f′ (cm)', -6, 6, .5, 3)}${slider('s', 'Posición del objeto s (cm)', -12, -1, .5, -7)}${slider('y', 'Tamaño del objeto (cm)', .5, 2.5, .1, 1.6)}
      <div class="readout" data-out></div><p class="small muted">Normas DIN: a la izquierda de la lente, distancias negativas.</p>`, { height: 340 });
    const p = new Plot(ui.cv, { xmin: -13, xmax: 13, ymin: -5, ymax: 5, equal: true, pan: false, labels: false, draw }); p.grid = () => { };
    function draw(P) {
      const c = P.c, f = val(ui, 'f') || .5, s = val(ui, 's'), y = val(ui, 'y'), si = 1 / (1 / f + 1 / s), inf = !isFinite(si) || Math.abs(si) > 500, b = si / s, yi = y * b, X = 14;
      P.line(-13, 0, 13, 0, c.ink3, 1); P.line(0, -4.4, 0, 4.4, c.ink, 2.5);
      const d = f > 0 ? 1 : -1; for (const g of [1, -1]) { P.line(0, 4.4 * g, -.35, (4.4 - .45 * d) * g, c.ink, 2.5); P.line(0, 4.4 * g, .35, (4.4 - .45 * d) * g, c.ink, 2.5); }
      for (const [x, n] of [[-f, 'F'], [f, 'F′']]) { P.point(x, 0, c.ink2, 4); P.text(n, x, 0, c.ink2, { align: 'center', dy: 20 }); }
      const rayo = (y0, m, col) => { P.line(s, y, 0, y0, col, 1.8); P.line(0, y0, X, y0 + m * X, col, 1.8); if (!inf && si < 0) P.line(0, y0, si, y0 + m * si, col, 1.2, [5, 5]); };
      rayo(y, -y / f, c.prob); rayo(0, y / s, c.geo);
      if (s !== -f) { const y1 = y * f / (f + s); if (Math.abs(y1) < 9) { P.line(s, y, 0, y1, c.ana, 1.8); P.line(0, y1, X, y1, c.ana, 1.8); if (!inf && si < 0) P.line(0, y1, si, y1, c.ana, 1.2, [5, 5]); } }
      P.arrow(s, 0, s, y, c.ink, 3); if (!inf) { P.arrow(si, 0, si, yi, si > 0 ? c.ink : c.ink3, 3); }
      ui.q('[data-out]').textContent = inf ? 'El objeto está en el foco: los rayos salen paralelos y la imagen se forma en el infinito.' : `s′ = ${es(si)} cm\nAumento β = s′/s = ${es(b)}\nTamaño y′ = ${es(yi)} cm\nImagen ${si > 0 ? 'real' : 'virtual'}, ${b > 0 ? 'derecha' : 'invertida'} y ${Math.abs(b) > 1.01 ? 'mayor' : Math.abs(b) < .99 ? 'menor' : 'igual'}\nPotencia = ${es(100 / f, 1)} dioptrías`;
    }
    bindSliders(ui, () => p.redraw()); p.redraw();
  };

  W.fotoelectrico = function (el) {
    const metales = [['2.28', 'Sodio (2,28 eV)'], ['2.14', 'Cesio (2,14 eV)'], ['4.31', 'Cinc (4,31 eV)'], ['4.65', 'Cobre (4,65 eV)'], ['5.65', 'Platino (5,65 eV)']];
    const ui = shell(el, 'Efecto fotoeléctrico', '', `
      ${opciones('w', 'Metal', metales)}${slider('l', 'Longitud de onda (nm)', 150, 700, 5, 400)}${slider('i', 'Intensidad', 1, 10, 1, 5)}
      <div class="readout" data-out></div><p class="small muted">Sube la intensidad por debajo del umbral: no sale ni un electrón.</p>`, { height: 320 });
    let fot = [], ele = [], ac = 0;
    const p = new Plot(ui.cv, { xmin: 0, xmax: 10, ymin: 0, ymax: 6, pan: false, labels: false, draw }); sinEjes(p);
    const color = l => { if (l < 380) return p.c.ink3; const h = l < 440 ? 270 : l < 490 ? 220 : l < 570 ? 130 : l < 590 ? 55 : l < 620 ? 30 : 5; return `hsl(${h} 75% 48%)`; };
    const dat = () => { const E = 1239.84 / val(ui, 'l'), w = +sel(ui, 'w'); return { E, w, K: E - w }; };
    function draw(P) {
      const c = P.c, { E, w, K } = dat(); P.rect(0, 0, 10, 1.3, alpha(c.ink3, .35), c.ink2); P.text('Metal', .25, .5, c.ink2);
      fot.forEach(f => { P.ctx.beginPath(); for (let i = 0; i < 26; i++) { const x = f.x - i * .035, y = f.y + i * .045, o = Math.sin(i * .9) * .09; P.ctx[i ? 'lineTo' : 'moveTo'](P.X(x + o), P.Y(y + o)); } P.ctx.strokeStyle = color(val(ui, 'l')); P.ctx.lineWidth = 2.2; P.ctx.stroke(); });
      ele.forEach(q => P.point(q.x, q.y, c.ana, 5));
      ui.q('[data-out]').textContent = `Energía del fotón: ${es(E)} eV\nTrabajo de extracción: ${es(w)} eV\n${K > 0 ? `Ec máxima = ${es(K)} eV\nPotencial de frenado = ${es(K)} V` : 'No hay emisión: el fotón no llega'}\nλ umbral = ${es(1239.84 / w, 0)} nm`;
    }
    bindSliders(ui, () => p.redraw()); alCambiar(ui, () => p.redraw());
    bucle(el, dt => {
      const { K } = dat(); ac += dt * val(ui, 'i') * 1.6; while (ac > 1) { ac--; fot.push({ x: 1.5 + Math.random() * 5.5 - 3, y: 6.4 }); }
      if (!dt) fot = [{ x: 3, y: 3 }, { x: 5, y: 4 }];
      fot.forEach(f => { f.x += dt * 2.4; f.y -= dt * 3.1; }); const lleg = fot.filter(f => f.y <= 1.3); fot = fot.filter(f => f.y > 1.3);
      if (K > 0) lleg.forEach(f => { const v = .9 + 1.9 * Math.sqrt(K * (.4 + .6 * Math.random())), a = Math.PI * (.2 + .6 * Math.random()); ele.push({ x: f.x, y: 1.35, vx: v * Math.cos(a), vy: v * Math.sin(a) }); });
      ele.forEach(q => { q.x += q.vx * dt; q.y += q.vy * dt; }); ele = ele.filter(q => q.y < 6.3 && q.x > -.3 && q.x < 10.3); p.redraw();
    });
  };

  W.desintegracion = function (el) {
    const ui = shell(el, 'Desintegración radiactiva', '', `
      ${slider('T', 'Semivida (s)', 1, 8, .5, 3)}<button class="btn sm" data-r>Empezar de nuevo</button>
      <div class="readout" data-out></div><p class="small muted">Cada núcleo cae al azar; el conjunto sigue la exponencial.</p>`, { height: 320 });
    const N0 = 200; let vivos, t, pts;
    const reset = () => { vivos = Array(N0).fill(true); t = 0; pts = [[0, N0]]; };
    reset();
    const p = new Plot(ui.cv, { xmin: -1, xmax: 21, ymin: -22, ymax: 225, pan: false, draw });
    function draw(P) {
      const c = P.c, T = val(ui, 'T'), l = Math.LN2 / T; P.fn(x => N0 * Math.exp(-l * x), c.ink3, 1.6, { from: 0, dash: [5, 4] });
      for (let k = 1; k * T < 20; k++) { P.line(k * T, 0, k * T, N0 / 2 ** k, c.line2, 1); }
      P.ctx.beginPath(); pts.forEach(([x, y], i) => P.ctx[i ? 'lineTo' : 'moveTo'](P.X(x), P.Y(y))); P.ctx.strokeStyle = c.prob; P.ctx.lineWidth = 3; P.ctx.stroke();
      const n = 20, s = Math.min(8, P.W * .38 / n), x0 = P.W - n * s - 14; vivos.forEach((v, i) => { P.ctx.beginPath(); P.ctx.arc(x0 + (i % n) * s + s / 2, 18 + Math.floor(i / n) * s, s * .36, 0, 7); P.ctx.fillStyle = v ? c.ana : c.line; P.ctx.fill(); });
      const N = vivos.filter(Boolean).length; ui.q('[data-out]').textContent = `t = ${es(t, 1)} s\nQuedan ${N} de ${N0}\nN₀·e^(−λt) = ${es(N0 * Math.exp(-l * t), 0)}\nλ = ln 2/T = ${es(l, 3)} s⁻¹\nVida media τ = ${es(1 / l)} s`;
    }
    bindSliders(ui, () => { reset(); p.redraw(); }); ui.q('[data-r]').addEventListener('click', () => { reset(); p.redraw(); });
    bucle(el, dt => { if (t < 20) { t += dt; const q = 1 - Math.exp(-Math.LN2 / val(ui, 'T') * dt); vivos = vivos.map(v => v && Math.random() > q); pts.push([t, vivos.filter(Boolean).length]); } p.redraw(); });
  };

  /* ---------- Química ---------- */
  W.equilibrio = function (el) {
    const ui = shell(el, 'Le Chatelier: N₂ + 3 H₂ ⇌ 2 NH₃, exotérmica', '', `
      <div class="row"><button class="btn sm" data-a="n2">Añadir N₂</button><button class="btn sm" data-a="nh3">Retirar NH₃</button><button class="btn sm" data-a="v">Reducir el volumen</button><button class="btn sm" data-a="t">Calentar</button><button class="btn sm" data-a="f">Enfriar</button></div>
      <div class="readout" data-out></div><div class="legend"><span><i style="background:var(--ana)"></i>N₂</span><span><i style="background:var(--geo)"></i>H₂</span><span><i style="background:var(--prob)"></i>NH₃</span></div>`, { height: 320 });
    let c0 = [1, 1.6, .5], K = .6, t = 0, h = [], ev = [], msg = 'Pulsa un cambio y mira hacia dónde se desplaza.';
    const paso = () => { const k = .05, v = k * K * c0[0] * c0[1] ** 3 - k * c0[2] ** 2, d = .1 * v; c0 = [Math.max(1e-3, c0[0] - d), Math.max(1e-3, c0[1] - 3 * d), Math.max(1e-3, c0[2] + 2 * d)]; };
    for (let i = 0; i < 6000; i++) paso(); const graba = () => h.push([t, ...c0]); for (; t < 4; t += .05) graba();
    const p = new Plot(ui.cv, { xmin: 0, xmax: 24, ymin: -.25, ymax: 3.6, pan: false, labels: false, draw });
    function draw(P) {
      const c = P.c; const x0 = Math.max(0, t - 22); P.v.xmin = x0; P.v.xmax = x0 + 24; ev.forEach(x => P.vline(x, c.ink3, 1));
      [c.ana, c.geo, c.prob].forEach((col, j) => { P.ctx.beginPath(); h.forEach((q, i) => P.ctx[i ? 'lineTo' : 'moveTo'](P.X(q[0]), P.Y(q[j + 1]))); P.ctx.strokeStyle = col; P.ctx.lineWidth = 3; P.ctx.stroke(); });
      const Q = c0[2] ** 2 / (c0[0] * c0[1] ** 3); ui.q('[data-out]').textContent = `Q = ${es(Q)}   K = ${es(K)}\n${Math.abs(Q / K - 1) < .03 ? 'En equilibrio' : Q < K ? 'Q < K: avanza hacia NH₃' : 'Q > K: retrocede hacia los reactivos'}\n${msg}`;
    }
    const A = { n2: () => { c0[0] += .8; msg = 'Más reactivo: consume parte del añadido.'; }, nh3: () => { c0[2] *= .4; msg = 'Falta producto: fabrica más.'; }, v: () => { c0 = c0.map(x => x * 1.35); msg = 'Más presión: va al lado con menos moles de gas (2 frente a 4).'; }, t: () => { K = Math.max(.08, K * .45); msg = 'Exotérmica: al calentar, K baja y retrocede.'; }, f: () => { K = Math.min(4, K / .45); msg = 'Exotérmica: al enfriar, K sube y avanza.'; } };
    ui.qa('[data-a]').forEach(b => b.addEventListener('click', () => { A[b.dataset.a](); ev.push(t); if (quieto()) { for (let i = 0; i < 120; i++) { for (let j = 0; j < 8; j++) paso(); t += .05; graba(); } } p.redraw(); }));
    bucle(el, dt => { if (dt) { for (let i = 0; i < 8; i++) paso(); t += dt; graba(); if (h.length > 1700) h = h.slice(-1500); } p.redraw(); });
  };

  W.valoracion = function (el) {
    const ui = shell(el, 'Curva de valoración con NaOH', '', `
      ${opciones('a', 'Ácido', [['0', 'Fuerte (HCl)'], ['1.8e-5', 'Débil (acético, Ka = 1,8·10⁻⁵)'], ['6.3e-5', 'Débil (benzoico, Ka = 6,3·10⁻⁵)']])}
      ${slider('ca', 'Concentración del ácido (M)', .02, .2, .01, .1)}${slider('cb', 'Concentración de NaOH (M)', .05, .2, .01, .1)}${slider('v', 'NaOH añadido (mL)', 0, 50, .1, 10)}
      <div class="readout" data-out></div>`, { height: 340 });
    const Va = 25;
    const pH = (v, ca, cb, Ka) => { const V = Va + v, A = ca * Va / V, Na = cb * v / V; let lo = 0, hi = 14; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2, H = 10 ** -m, an = Ka ? A * Ka / (Ka + H) : A; (H + Na - 1e-14 / H - an > 0) ? lo = m : hi = m; } return (lo + hi) / 2; };
    const p = new Plot(ui.cv, { xmin: -3, xmax: 52, ymin: -1, ymax: 14.5, pan: false, draw });
    function draw(P) {
      const c = P.c, Ka = +sel(ui, 'a'), ca = val(ui, 'ca'), cb = val(ui, 'cb'), v = val(ui, 'v'), Ve = ca * Va / cb, f = x => x < 0 ? NaN : pH(x, ca, cb, Ka), y = f(v), pe = f(Ve);
      P.rect(0, 8.2, 52, 1.6, alpha(c.est, .16)); P.text('fenolftaleína', 1, 8.7, c.ink2, { font: '12px sans-serif' });
      P.fn(f, c.ana, 3, { from: 0, to: 50 }); if (Ve <= 50) { P.line(Ve, 0, Ve, pe, c.ink3, 1.2, [4, 4]); P.point(Ve, pe, c.prob, 6); P.text('equivalencia', Ve, pe, c.prob, { dx: 10, dy: 5 }); }
      if (Ka && Ve / 2 <= 50) P.point(Ve / 2, f(Ve / 2), c.geo, 5); P.point(v, y, c.ink, 7);
      ui.q('[data-out]').textContent = `pH = ${es(y)}\nVolumen de equivalencia: ${es(Ve, 1)} mL\npH en la equivalencia: ${es(pe)}\n${Ka ? `A mitad de camino pH = pKa = ${es(-Math.log10(Ka))}` : 'Ácido y base fuertes: equivalencia en pH 7'}\n${v < Ve - .05 ? 'Sobra ácido' : v > Ve + .05 ? 'Sobra base' : 'Punto de equivalencia'}`;
    }
    bindSliders(ui, () => p.redraw()); alCambiar(ui, () => p.redraw()); p.redraw();
  };

  W.pila = function (el) {
    const E = [['Mg', 'Mg²⁺', -2.37], ['Al', 'Al³⁺', -1.66], ['Zn', 'Zn²⁺', -.76], ['Fe', 'Fe²⁺', -.44], ['Ni', 'Ni²⁺', -.25], ['Pb', 'Pb²⁺', -.13], ['Cu', 'Cu²⁺', .34], ['Ag', 'Ag⁺', .8]];
    const L = E.map((e, i) => [i, `${e[1]}/${e[0]}  (${es(e[2])} V)`]);
    const ui = shell(el, 'Pila galvánica', '', `${opciones('i', 'Electrodo izquierdo', L)}${opciones('d', 'Electrodo derecho', L)}<div class="readout" data-out></div><p class="small muted">El de mayor potencial de reducción es el cátodo.</p>`, { height: 320 });
    ui.q('[data-s="i"]').value = 2; ui.q('[data-s="d"]').value = 6; let t = 0;
    const p = new Plot(ui.cv, { xmin: 0, xmax: 10, ymin: 0, ymax: 7, pan: false, labels: false, draw }); sinEjes(p);
    function draw(P) {
      const c = P.c, a = E[sel(ui, 'i')], b = E[sel(ui, 'd')], dV = b[2] - a[2], s = Math.sign(dV);
      for (const [x, e, cat] of [[1.2, a, s < 0], [6.2, b, s > 0]]) { P.poly([[x, 3.4], [x, .5], [x + 2.6, .5], [x + 2.6, 3.4]], alpha(cat ? c.prob : c.ana, .14)); P.line(x, 3.9, x, .5, c.ink, 2); P.line(x, .5, x + 2.6, .5, c.ink, 2); P.line(x + 2.6, .5, x + 2.6, 3.9, c.ink, 2); P.rect(x + 1, 1, .6, 4, cat ? c.prob : c.ana); P.text(e[0], x + 1.3, 2.4, c.card, { align: 'center' }); P.text(e[1], x + 2.1, 1.1, c.ink2, { align: 'center' }); if (s) P.text(cat ? 'cátodo (+)' : 'ánodo (−)', x + 1.9, 4.5, c.ink); }
      const W2 = [[2.5, 5], [2.5, 6.2], [7.5, 6.2], [7.5, 5]]; for (let i = 0; i < 3; i++) P.line(...W2[i], ...W2[i + 1], c.ink, 2);
      P.ctx.lineWidth = 12; P.ctx.strokeStyle = c.line2; P.ctx.beginPath(); P.ctx.moveTo(P.X(3.3), P.Y(1.6)); P.ctx.lineTo(P.X(3.3), P.Y(4.1)); P.ctx.lineTo(P.X(6.7), P.Y(4.1)); P.ctx.lineTo(P.X(6.7), P.Y(1.6)); P.ctx.stroke(); P.text('puente salino', 5, 4.35, c.ink2, { align: 'center', font: '12px sans-serif' });
      if (s) for (let i = 0; i < 7; i++) { let u = ((i / 7 + t * .12) % 1) * 7.4; if (s < 0) u = 7.4 - u; const q = u < 1.2 ? [2.5, 5 + u] : u < 6.2 ? [2.5 + u - 1.2, 6.2] : [7.5, 6.2 - (u - 6.2)]; P.point(q[0], q[1], c.ink, 5); }
      if (s) P.text('e⁻', 5, 6.45, c.ink, { align: 'center' });
      const [an, ca] = s > 0 ? [a, b] : [b, a], n = z => ({ '⁺': 1, '²': 2, '³': 3 }[z[1].replace(/[A-Za-z]/g, '')[0]]);
      ui.q('[data-out]').textContent = !s ? 'Mismo electrodo: no hay diferencia de potencial.' : `Ánodo, oxidación:\n${an[0]} → ${an[1]} + ${n(an) > 1 ? n(an) : ''}e⁻\nCátodo, reducción:\n${ca[1]} + ${n(ca) > 1 ? n(ca) : ''}e⁻ → ${ca[0]}\nE° = ${es(ca[2])} − (${es(an[2])}) = ${es(Math.abs(dV))} V`;
    }
    alCambiar(ui, () => p.redraw()); bucle(el, dt => { t += dt; p.redraw(); });
  };

  /* ---------- Biología ---------- */
  W.punnett = function (el) {
    el.classList.add('widget');
    const G = { uno: ['AA', 'Aa', 'aa'], dos: ['AABB', 'AABb', 'AaBB', 'AaBb', 'AAbb', 'Aabb', 'aaBB', 'aaBb', 'aabb'], x: null };
    el.innerHTML = `<div class="wh">Cuadro de Punnett</div><div class="wc"><div class="row">${opciones('t', 'Tipo', [['uno', 'Un gen'], ['dos', 'Dos genes'], ['x', 'Ligado al X']])}<label>Madre<select data-s="m"></select></label><label>Padre<select data-s="p"></select></label></div><div class="tw" data-t></div><p data-o></p></div>`;
    const q = s => el.querySelector(s), tipo = q('[data-s=t]'), m = q('[data-s=m]'), p = q('[data-s=p]');
    const rell = () => { const t = tipo.value, o = (s, l, d) => { s.innerHTML = l.map(g => `<option ${g === d ? 'selected' : ''}>${g}</option>`).join(''); }; if (t === 'x') { o(m, ['XDXD', 'XDXd', 'XdXd'], 'XDXd'); o(p, ['XDY', 'XdY'], 'XDY'); } else { o(m, G[t], t === 'uno' ? 'Aa' : 'AaBb'); o(p, G[t], t === 'uno' ? 'Aa' : 'AaBb'); } };
    const gam = g => { const t = tipo.value; if (t === 'x') return g.match(/X[Dd]|Y/g); if (t === 'uno') return [...g]; return [...g.slice(0, 2)].flatMap(a => [...g.slice(2)].map(b => a + b)); };
    const X = s => s.replace(/X([Dd])/g, 'X<sup>$1</sup>'), ord = (a, b) => a.toUpperCase() === a ? a + b : b.toUpperCase() === b ? b + a : a + b;
    function pinta() {
      const t = tipo.value, g1 = [...new Set(gam(m.value))], g2 = [...new Set(gam(p.value))], cuenta = {}, feno = {};
      const une = (a, b) => t === 'x' ? (b === 'Y' ? a + b : a.includes('D') ? a + b : b + a) : t === 'uno' ? ord(a, b) : ord(a[0], b[0]) + ord(a[1], b[1]);
      const fen = g => t === 'x' ? (g.includes('Y') ? (g.includes('D') ? 'varón sano' : 'varón afectado') : g.includes('D') ? (g.includes('d') ? 'mujer portadora' : 'mujer sana') : 'mujer afectada') : t === 'uno' ? (g.includes('A') ? 'dominante' : 'recesivo') : `${g.includes('A') ? 'A' : 'a'} ${g.includes('B') ? 'B' : 'b'}`;
      let N = 0; const filas = g2.map(b => `<tr><th scope="row">${X(b)}</th>${g1.map(a => { const g = une(a, b); cuenta[g] = (cuenta[g] || 0) + 1; feno[fen(g)] = (feno[fen(g)] || 0) + 1; N++; return `<td class="${/recesivo|afectad|a b/.test(fen(g)) ? 'marca' : ''}">${X(g)}</td>`; }).join('')}</tr>`).join('');
      q('[data-t]').innerHTML = `<table class="t punnett"><thead><tr><th></th>${g1.map(a => `<th scope="col">${X(a)}</th>`).join('')}</tr></thead><tbody>${filas}</tbody></table>`;
      const fr = o => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => { const f = new M.Fr(v, N); return `${X(k)} ${f.str()}`; }).join(', '); q('[data-o]').innerHTML = `<b>Fenotipos:</b> ${fr(feno)}. <b>Genotipos:</b> ${fr(cuenta)}.`;
    }
    tipo.addEventListener('change', () => { rell(); pinta(); }); m.addEventListener('change', pinta); p.addEventListener('change', pinta); rell(); pinta();
  };

  const AA = {}; 'UUU Fen UUC Fen UUA Leu UUG Leu CUU Leu CUC Leu CUA Leu CUG Leu AUU Ile AUC Ile AUA Ile AUG Met GUU Val GUC Val GUA Val GUG Val UCU Ser UCC Ser UCA Ser UCG Ser CCU Pro CCC Pro CCA Pro CCG Pro ACU Tre ACC Tre ACA Tre ACG Tre GCU Ala GCC Ala GCA Ala GCG Ala UAU Tir UAC Tir UAA Fin UAG Fin CAU His CAC His CAA Gln CAG Gln AAU Asn AAC Asn AAA Lis AAG Lis GAU Asp GAC Asp GAA Glu GAG Glu UGU Cis UGC Cis UGA Fin UGG Trp CGU Arg CGC Arg CGA Arg CGG Arg AGU Ser AGC Ser AGA Arg AGG Arg GGU Gli GGC Gli GGA Gli GGG Gli'.split(' ').forEach((x, i, a) => { if (i % 2 === 0) AA[x] = a[i + 1]; });
  W.codigoGenetico = AA;
  W.traduccion = function (el) {
    el.classList.add('widget');
    el.innerHTML = `<div class="wh">Del ADN a la proteína</div><div class="wc"><label>Hebra molde de ADN, de 3′ a 5′<input type="text" data-d value="TACGGACTTAAGATT" spellcheck="false" autocomplete="off"></label><div class="hebras tw" data-h></div><p data-o></p><p class="small muted">Cambia una base y mira si cambia la proteína: así se ve qué es una mutación silenciosa.</p></div>`;
    const inp = el.querySelector('[data-d]');
    const pinta = () => {
      const d = inp.value.toUpperCase().replace(/[^ACGT]/g, '').slice(0, 36), r = [...d].map(b => ({ A: 'U', T: 'A', G: 'C', C: 'G' }[b])).join(''), cod = r.match(/.{1,3}/g) || [], dn = d.match(/.{1,3}/g) || [];
      let ini = false, fin = false; const am = cod.map(c => { if (c.length < 3) return ''; const a = AA[c]; if (!ini) { if (a === 'Met') { ini = true; return a; } return '·'; } if (fin) return '·'; if (a === 'Fin') fin = true; return a; });
      el.querySelector('[data-h]').innerHTML = `<table class="t"><tbody><tr><th scope="row">ADN molde</th>${dn.map(x => `<td>${x}</td>`).join('')}</tr><tr><th scope="row">ARN mensajero</th>${cod.map(x => `<td>${x}</td>`).join('')}</tr><tr><th scope="row">Aminoácido</th>${am.map(x => `<td class="${x === 'Fin' ? 'marca' : ''}"><b>${x}</b></td>`).join('')}</tr></tbody></table>`;
      const pr = am.filter(x => x && x !== '·' && x !== 'Fin'); el.querySelector('[data-o]').textContent = !ini ? 'No hay codón de inicio AUG, así que no se traduce.' : `Proteína: ${pr.join('–')}${fin ? '' : ' (sin codón de parada)'}`;
    };
    inp.addEventListener('input', pinta); pinta();
  };

  /* ---------- Geografía ---------- */
  const CIUDADES = {
    Santander: [[9.7, 9.8, 11.3, 12.4, 15.1, 17.8, 19.8, 20.2, 18.6, 16.1, 12.5, 10.5], [106, 92, 88, 102, 78, 58, 52, 73, 83, 120, 157, 118]],
    Madrid: [[6.3, 7.9, 11.2, 12.9, 16.7, 22.2, 25.6, 25.1, 20.9, 15.1, 9.9, 6.9], [33, 35, 25, 45, 50, 21, 12, 10, 22, 60, 58, 51]],
    Sevilla: [[10.9, 12.5, 15.6, 17.3, 20.7, 25.1, 28.2, 27.9, 25, 20.2, 15.1, 11.9], [66, 50, 36, 54, 30, 10, 2, 5, 27, 68, 91, 99]],
    'Almería': [[12.6, 13.3, 15.1, 17, 19.7, 23.5, 26.1, 26.7, 24.1, 20.1, 16.2, 13.7], [24, 25, 16, 17, 12, 5, 0, 1, 14, 27, 28, 30]],
    'Santa Cruz de Tenerife': [[18.2, 18.3, 19, 19.7, 21, 22.9, 25, 25.5, 24.9, 23.4, 21.3, 19.4], [32, 35, 38, 12, 4, 1, 0, 2, 7, 19, 34, 43]],
  };
  const MES = 'EFMAMJJASOND', MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  W.clima = function (T, Pp) {
    const tot = Pp.reduce((a, b) => a + b, 0), med = T.reduce((a, b) => a + b, 0) / 12, max = Math.max(...T), min = Math.min(...T), amp = max - min, ar = Pp.map((x, i) => x <= 2 * T[i] ? i : -1).filter(i => i >= 0);
    let c; if (med < 10 && tot > 700) c = 'de montaña'; else if (min >= 17 && amp < 9) c = 'subtropical, de Canarias'; else if (tot >= 700 && ar.length <= 1) c = 'oceánico'; else if (tot < 300) c = 'mediterráneo seco o estepario'; else if (min < 7 || amp > 17.5) c = 'mediterráneo continentalizado'; else c = 'mediterráneo costero';
    return { tot, med, max, min, amp, ar, c };
  };
  W.climograma = function (el) {
    const ui = shell(el, 'Climograma', '', `
      ${opciones('c', 'Lugar', [...Object.keys(CIUDADES).map(k => [k, k]), ['*', 'Datos de mi examen']])}
      <div data-prop hidden><label>12 temperaturas (°C)<input type="text" data-T placeholder="6,3 7,9 11,2 …"></label><label>12 precipitaciones (mm)<input type="text" data-P placeholder="33 35 25 …"></label></div>
      <div class="readout" data-out></div><p class="small muted">Medias aproximadas de AEMET, 1981–2010. En rojo, los meses secos.</p>`, { height: 340 });
    let D = CIUDADES.Santander;
    const p = new Plot(ui.cv, { xmin: -.9, xmax: 12.9, ymin: -8, ymax: 96, pan: false, draw }); sinEjes(p);
    function draw(P) {
      const c = P.c, [T, R] = D, r = W.clima(T, R), top = Math.max(60, ...R, 2 * r.max) * 1.12; P.v.ymin = -top * .11; P.v.ymax = top;
      for (let y = 0; y <= top; y += top > 120 ? 40 : 20) { P.line(0, y, 12, y, c.line, 1); P.text(fmt(y / 2, 0) + '°', -.15, y, c.ink2, { align: 'right', base: 'middle', font: '12px sans-serif' }); P.text(fmt(y, 0), 12.12, y, c.ink2, { base: 'middle', font: '12px sans-serif' }); }
      R.forEach((x, i) => { P.rect(i + .15, 0, .7, x, alpha(c.ana, .75)); P.text(MES[i], i + .5, 0, r.ar.includes(i) ? c.prob : c.ink2, { align: 'center', dy: 17 }); });
      P.ctx.beginPath(); T.forEach((x, i) => P.ctx[i ? 'lineTo' : 'moveTo'](P.X(i + .5), P.Y(2 * x))); P.ctx.strokeStyle = c.prob; P.ctx.lineWidth = 3; P.ctx.stroke(); T.forEach((x, i) => P.point(i + .5, 2 * x, c.prob, 4));
      ui.q('[data-out]').textContent = `Lluvia total: ${fmt(r.tot, 0)} mm\nTemperatura media: ${es(r.med, 1)} °C\nAmplitud: ${es(r.amp, 1)} °C\nMeses secos: ${r.ar.length ? `${r.ar.length} (${r.ar.map(i => MESES[i].slice(0, 3)).join(', ')})` : 'ninguno'}\nClima ${r.c}`;
    }
    const lee = s => (ui.q(s).value.match(/-?\d+(?:[.,]\d+)?/g) || []).map(x => +x.replace(',', '.'));
    const cambia = () => { const k = sel(ui, 'c'); ui.q('[data-prop]').hidden = k !== '*'; if (k === '*') { const T = lee('[data-T]'), R = lee('[data-P]'); if (T.length === 12 && R.length === 12) D = [T, R]; else { ui.q('[data-out]').textContent = `Faltan datos: ${T.length} de 12 temperaturas y ${R.length} de 12 precipitaciones.`; return; } } else D = CIUDADES[k]; p.redraw(); };
    alCambiar(ui, cambia); ui.qa('input[type=text]').forEach(i => i.addEventListener('input', cambia)); p.redraw();
  };

  W.piramide = function (el) {
    const ui = shell(el, 'Cómo cambia una pirámide', '', `
      ${slider('n', 'Hijos por mujer', 1, 6, .1, 1.3)}${slider('v', 'Esperanza de vida (años)', 45, 85, 1, 83)}${slider('m', 'Inmigración', 0, 10, 1, 3)}
      <div class="row"><button class="btn sm" data-t="5.2,50,0">Expansiva</button><button class="btn sm" data-t="2.1,75,0">Estable</button><button class="btn sm" data-t="1.2,83,3">Envejecida</button></div><div class="readout" data-out></div>
      <p class="small muted">Es un modelo para entender la forma, no datos reales de un país.</p>`, { height: 340 });
    const p = new Plot(ui.cv, { xmin: -7.4, xmax: 7.4, ymin: -9, ymax: 103, pan: false, labels: false, draw }); sinEjes(p);
    function draw(P) {
      const c = P.c, n = val(ui, 'n'), ev = val(ui, 'v'), mi = val(ui, 'm'), g = Math.log(n / 2.1) / 29, G = [];
      for (let a = 0; a < 20; a++) { const e = a * 5 + 2.5, s = Math.exp(-Math.exp((e - ev - 4) / 8.5)) * (1 - (85 - ev) / 40 * .35 * Math.min(1, e / 60)); G.push(Math.max(0, s * Math.exp(-g * e) * 1) + mi * .045 * Math.exp(-(((e - 36) / 13) ** 2)) * Math.exp(-g * 36)); }
      const tot = G.reduce((a, b) => a + b, 0) * 2, k = G.map(x => x / tot * 100), mx = Math.max(...k), z = 6.2 / Math.max(mx, 6.2);
      k.forEach((x, i) => { const y = i * 5, f = 1 + Math.max(0, i - 13) * .05; P.rect(-x * z / f - .55, y + .4, x * z / f, 4.2, alpha(c.ana, .85)); P.rect(.55, y + .4, x * z * Math.min(1.1, f), 4.2, alpha(c.prob, .85)); if (i % 2 === 0) P.text(String(y), 0, y + 2.4, c.ink2, { align: 'center', base: 'middle', font: '12px sans-serif' }); });
      P.text('Hombres', -4, -5, c.ink2, { align: 'center' }); P.text('Mujeres', 4, -5, c.ink2, { align: 'center' });
      const j = k.slice(0, 3).reduce((a, b) => a + b, 0) * 2, m = k.slice(13).reduce((a, b) => a + b, 0) * 2; ui.q('[data-out]').textContent = `Menores de 15: ${es(j, 0)} %\nMayores de 65: ${es(m, 0)} %\n${n > 2.6 ? 'Base ancha: población joven que crece' : n > 1.9 ? 'Base y centro parecidos: población estable' : 'Base estrecha: población envejecida'}`;
    }
    ui.qa('[data-t]').forEach(b => b.addEventListener('click', () => { const [n, v, m] = b.dataset.t.split(','); setVal(ui, 'n', n); setVal(ui, 'v', v); setVal(ui, 'm', m); p.redraw(); }));
    bindSliders(ui, () => p.redraw()); p.redraw();
  };

  /* ---------- Empresa ---------- */
  W.umbral = function (el) {
    const ui = shell(el, 'Umbral de rentabilidad', '', `
      ${slider('cf', 'Costes fijos (€)', 1000, 20000, 500, 12000)}${slider('cv', 'Coste variable unitario (€)', 1, 15, .5, 5)}${slider('p', 'Precio (€)', 2, 20, .5, 8)}${slider('q', 'Unidades vendidas', 0, 8000, 50, 5500)}<div class="readout" data-out></div>`, { height: 340 });
    const p = new Plot(ui.cv, { xmin: -600, xmax: 8400, ymin: -6000, ymax: 70000, pan: false, draw });
    function draw(P) {
      const c = P.c, F = val(ui, 'cf'), v = val(ui, 'cv'), pr = val(ui, 'p'), q = val(ui, 'q'), I = x => pr * x, C = x => F + v * x, Q = F / (pr - v), B = I(q) - C(q);
      P.v.ymax = Math.max(I(8000), C(8000)) * 1.08; P.v.ymin = -P.v.ymax * .1; const hay = pr > v && Q < 8400;
      P.fillBetween(I, C, 0, hay ? Math.min(Q, 8000) : 8000, alpha(c.prob, .16)); if (hay && Q < 8000) P.fillBetween(I, C, Q, 8000, alpha(c.geo, .2));
      P.fn(() => F, c.ink3, 1.5, { from: 0, dash: [5, 4] }); P.fn(C, c.prob, 3, { from: 0 }); P.fn(I, c.geo, 3, { from: 0 });
      if (hay) { P.line(Q, 0, Q, I(Q), c.ink, 1.3, [4, 4]); P.point(Q, I(Q), c.ink, 6); } P.line(q, I(q), q, C(q), B >= 0 ? c.geo : c.prob, 5);
      ui.q('[data-out]').textContent = `${pr <= v ? 'El precio no cubre ni el coste variable: nunca hay beneficio.' : `Q* = ${F}/(${es(pr)} − ${es(v)}) = ${fmt(Math.ceil(Q - 1e-9), 0)} unidades`}\nIngresos: ${fmt(I(q), 0)} €\nCostes: ${fmt(C(q), 0)} €\n${B >= 0 ? 'Beneficio' : 'Pérdida'}: ${fmt(Math.abs(B), 0)} €`;
    }
    bindSliders(ui, () => p.redraw()); p.redraw();
  };

  W.van = function (el) {
    const ui = shell(el, 'VAN y TIR de una inversión', '', `
      ${slider('d', 'Desembolso inicial (€)', 500, 5000, 100, 1000)}${slider('f1', 'Flujo del año 1 (€)', 0, 3000, 50, 600)}${slider('f2', 'Flujo del año 2 (€)', 0, 3000, 50, 700)}${slider('f3', 'Flujo del año 3 (€)', 0, 3000, 50, 0)}${slider('k', 'Coste del capital (%)', 0, 40, 1, 10)}<div class="readout" data-out></div>`, { height: 340 });
    const p = new Plot(ui.cv, { xmin: -3, xmax: 62, ymin: -800, ymax: 800, pan: false, draw });
    function draw(P) {
      const c = P.c, d = val(ui, 'd'), f = [1, 2, 3].map(i => val(ui, 'f' + i)), k = val(ui, 'k'), V = x => -d + f.reduce((a, q, i) => a + q / (1 + x / 100) ** (i + 1), 0), v = V(k), tir = V(0) > 0 ? M.roots(V, 0, 400)[0] : null;
      const m = Math.max(300, Math.abs(V(0)), Math.abs(V(60))) * 1.15; P.v.ymin = -m; P.v.ymax = m; P.fn(V, c.ana, 3, { from: 0 }); if (tir !== null && tir < 62) { P.point(tir, 0, c.ink, 6); P.text('TIR', tir, 0, c.ink, { dx: 8, dy: -10 }); }
      P.line(k, 0, k, v, v >= 0 ? c.geo : c.prob, 4); P.point(k, v, v >= 0 ? c.geo : c.prob, 7);
      ui.q('[data-out]').textContent = `VAN = −${d}${f.map((q, i) => q ? ` + ${q}/${es(1 + k / 100)}${i ? '²³'[i - 1] : ''}` : '').join('')}\nVAN = ${es(v)} €\nTIR = ${tir === null || tir === undefined ? 'no se recupera la inversión' : es(tir, 1) + ' %'}\n${v > 0 ? 'Conviene: el VAN es positivo' : v < 0 ? 'No conviene: el VAN es negativo' : 'Indiferente'}`;
    }
    bindSliders(ui, () => p.redraw()); p.redraw();
  };

  /* ---------- Historia: línea de tiempo con modo prueba ---------- */
  W.linea = function (el, o) {
    el.classList.add('linea-t'); const h = o.h || [];
    el.innerHTML = `<ol>${h.map(([f, t]) => `<li><b>${f}</b><button type="button" disabled>${t}</button></li>`).join('')}</ol><button class="enlace" data-p>Ocultar para repasar</button>`;
    const b = el.querySelector('[data-p]'), L = [...el.querySelectorAll('li button')];
    b.addEventListener('click', () => { const on = el.classList.toggle('tapada'); L.forEach(x => { x.disabled = !on; x.classList.remove('vista'); x.setAttribute('aria-label', on ? 'Mostrar qué pasó' : x.textContent); }); b.textContent = on ? 'Mostrar todo' : 'Ocultar para repasar'; });
    L.forEach(x => x.addEventListener('click', () => { x.classList.add('vista'); x.removeAttribute('aria-label'); }));
  };

  /* ---------- Tecnología y Dibujo ---------- */
  W.traccion = function (el) {
    const ui = shell(el, 'Ensayo de tracción', '', `${slider('e', 'Alargamiento', 0, 100, 1, 12)}<div class="readout" data-out></div><p class="small muted">Curva típica de un acero dúctil, sin escala real.</p>`, { height: 340 });
    const f = x => x < 12 ? x * 25 : x < 22 ? 300 + 6 * Math.sin((x - 12) * 1.9) * Math.exp(-(x - 12) / 6) : x < 72 ? 300 + 150 * Math.sin((x - 22) / 50 * Math.PI / 2) : 450 - 110 * ((x - 72) / 28) ** 1.7;
    const p = new Plot(ui.cv, { xmin: -6, xmax: 140, ymin: -45, ymax: 520, pan: false, labels: false, draw }); sinEjes(p);
    function draw(P) {
      const c = P.c, e = val(ui, 'e'), z = e < 12 ? 0 : e < 22 ? 1 : e < 72 ? 2 : 3, N = ['Zona elástica: al soltar, recupera su longitud', 'Fluencia: se alarga sin apenas más carga', 'Zona plástica: la deformación es permanente', e >= 100 ? 'Rotura' : 'Estricción: se afina en un punto'];
      [[0, 12], [12, 22], [22, 72], [72, 100]].forEach(([a, b], i) => P.rect(a, 0, b - a, 490, alpha(i === z ? c.prob : c.ink3, i === z ? .14 : .05)));
      P.line(0, 0, 104, 0, c.ink3, 1.4); P.line(0, 0, 0, 500, c.ink3, 1.4); P.text('σ', 0, 500, c.ink2, { dx: -16, dy: 8 }); P.text('ε', 104, 0, c.ink2, { dy: 20 });
      P.fn(f, c.ink3, 1.6, { from: 0, to: 100, dash: [4, 4] }); if (e) P.fn(f, c.ana, 3.5, { from: 0, to: e }); P.point(e, f(e), c.prob, 7);
      const l = 300 + e * 1.1, y0 = 250 - l / 2, y1 = 250 + l / 2, cu = z === 3 ? 1 - .62 * (e - 72) / 28 : 1, w = 5.5; for (const s of [-1, 1]) { const g = e >= 100 ? 9 : 0, a = [[122 - w, 250 + s * l / 2], [122 + w, 250 + s * l / 2], [122 + w, 250 + s * 60], [122 + w * cu, 250 + s * g], [122 - w * cu, 250 + s * g], [122 - w, 250 + s * 60]]; P.poly(a, c.ink3); P.rect(122 - 10, s > 0 ? y1 : y0 - 26, 20, 26, c.ink); }
      ui.q('[data-out]').textContent = N[z];
    }
    bindSliders(ui, () => p.redraw()); p.redraw();
  };

  W.diedrico = function (el) {
    const ui = shell(el, 'Un punto en diédrico', '', `${slider('x', 'Posición lateral', 0, 6, .1, 3)}${slider('y', 'Alejamiento', -3, 3, .1, 2)}${slider('z', 'Cota', -3, 3, .1, 1.6)}${slider('g', 'Abatir el plano horizontal (°)', 0, 90, 1, 0)}<div class="readout" data-out></div>`, { height: 340 });
    const p = new Plot(ui.cv, { xmin: -1, xmax: 15, ymin: -5, ymax: 5, equal: true, pan: false, labels: false, draw }); sinEjes(p);
    function draw(P) {
      const c = P.c, x = val(ui, 'x'), y = val(ui, 'y'), z = val(ui, 'z'), g = val(ui, 'g') * Math.PI / 180, iso = (a, b, h) => [a * .82 + b * -.42 + .8, a * .22 - b * .42 + h * .9 - .8], H = (a, b) => iso(a, b * Math.cos(g), -b * Math.sin(g));
      P.poly([iso(0, 0, -3), iso(6, 0, -3), iso(6, 0, 3), iso(0, 0, 3)], alpha(c.ana, .13), c.ana, 1.2); P.poly([H(0, -3), H(6, -3), H(6, 3), H(0, 3)], alpha(c.prob, .11), c.prob, 1.2); P.line(...iso(0, 0, 0), ...iso(6, 0, 0), c.ink, 2.5);
      const A = iso(x, y, z), A2 = iso(x, 0, z), A1 = H(x, y); if (g < .02) { P.line(...A, ...A2, c.ink3, 1.3, [4, 4]); P.line(...A, ...A1, c.ink3, 1.3, [4, 4]); P.point(...A, c.ink, 6); P.text('A', ...A, c.ink, { dx: 9, dy: -6 }); } P.point(...A2, c.ana, 5); P.point(...A1, c.prob, 5); P.text('A″', ...A2, c.ana, { dx: 8, dy: -6 }); P.text('A′', ...A1, c.prob, { dx: 8, dy: 14 });
      const o = 8; P.line(o, 0, o + 6, 0, c.ink, 2.5); P.line(o, -.18, o + .4, -.18, c.ink, 2); P.line(o + 5.6, -.18, o + 6, -.18, c.ink, 2); P.line(o + x, z, o + x, -y, c.ink3, 1.3, [4, 4]); P.point(o + x, z, c.ana, 6); P.point(o + x, -y, c.prob, 6); P.text('A″', o + x, z, c.ana, { dx: 9, dy: -4 }); P.text('A′', o + x, -y, c.prob, { dx: 9, dy: 12 });
      const cu = Math.abs(y) < .05 || Math.abs(z) < .05 ? 'en un plano de proyección' : y > 0 ? (z > 0 ? 'primer cuadrante' : 'cuarto cuadrante') : z > 0 ? 'segundo cuadrante' : 'tercer cuadrante';
      ui.q('[data-out]').textContent = `Cota ${es(z, 1)}: altura sobre el horizontal\nAlejamiento ${es(y, 1)}: distancia al vertical\nEl punto está ${cu.startsWith('en') ? cu : 'en el ' + cu}`;
    }
    bindSliders(ui, () => p.redraw()); p.redraw();
  };
})();
