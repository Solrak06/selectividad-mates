/* La película entera es una función del tiempo: PINTA(t) coloca cada cosa donde toca. b = pulsos (162 por minuto). */
(() => {
  const B = 60 / 162, T = '#1b1b1f', F = document.getElementById('film'), UI = 'assets/ui/';
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;
  const E = { out: k => 1 - (1 - k) ** 4, inn: k => k ** 3, io: k => k < .5 ? 8 * k ** 4 : 1 - (-2 * k + 2) ** 4 / 2, sua: k => k * k * (3 - 2 * k), pasa: k => { const c = 1.5; return 1 + (c + 1) * (k - 1) ** 3 + c * (k - 1) ** 2; }, lin: k => k };
  const PZ = { mat: ['#2f6bff', 78, 0, 'M8,172C52,172 54,18 100,18S148,172 192,172Z', '', ''], len: ['#ff5436', 86, 0, 'M46,28H154A30,30 0 0 1 184,58V122A30,30 0 0 1 154,152H104L70,182V152H46A30,30 0 0 1 16,122V58A30,30 0 0 1 46,28Z', '', ''], his: ['#ffc629', 104, 0, 'M28,172V34H60V58H84V34H116V58H140V34H172V172Z', '', ''],
    fis: ['#12a66a', 88, 0, 'M100,20A76,76 0 1 1 99,20Z', '', '<ellipse cx="100" cy="128" rx="98" ry="20" fill="none" stroke="#0b6b45" stroke-width="8" transform="rotate(-10 100 128)"/>'], qui: ['#ff8fc0', 126, 0, 'M78,20H122V72L182,154Q190,172 170,172H30Q10,172 18,154L78,72Z', '', ''], ing: ['#ff8a1f', 92, -13, 'M24,48H150V116A56,56 0 0 1 94,172H80A56,56 0 0 1 24,116Z', '<path d="M150,70h16a22,22 0 0 1 0,44h-18" fill="none" stroke="#ff8a1f" stroke-width="16" stroke-linecap="round"/>', ''] };
  const BO = { bien: ['M-10,0q10,9 20,0', 'none'], abierta: ['M-12,-2q12,20 24,0Z', T], oh: ['M-6,2a6,7 0 1 0 12,0a6,7 0 1 0 -12,0', T], mal: ['M-10,6q10,-9 20,0', 'none'], calla: ['M-7,2h14', 'none'] };
  const nodo = (h, pa) => { const d = document.createElement('div'); d.innerHTML = h.trim(); const n = d.firstElementChild; pa.append(n); return n; };
  const pon = (n, x, y, s = 1, r = 0, o = 1, sy = s) => { if (o <= .001) { n.style.display = 'none'; return; } n.style.display = ''; n.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${r.toFixed(3)}deg) scale(${s.toFixed(4)},${sy.toFixed(4)})`; n.style.opacity = o; };
  /* cara: párpados del color del cuerpo, ojos que miran, boca */
  const LUZ = { '#2f6bff': '#7ea4ff', '#ff5436': '#ff8f7a', '#ffc629': '#ffe08c', '#12a66a': '#55cb9a', '#ff8fc0': '#ffc4de', '#ff8a1f': '#ffb875' };
  const caraSVG = c => `<g class="ca"><ellipse cx="-38" cy="20" rx="8" ry="5.5" fill="${LUZ[c]}"/><ellipse cx="38" cy="20" rx="8" ry="5.5" fill="${LUZ[c]}"/><circle cx="-20" r="16" fill="#fff"/><circle cx="20" r="16" fill="#fff"/><g class="oj"><circle cx="-20" r="9" fill="${T}"/><circle cx="20" r="9" fill="${T}"/><circle cx="-23" cy="-3.5" r="3" fill="#fff"/><circle cx="17" cy="-3.5" r="3" fill="#fff"/></g><g clip-path="url(#ojos)"><g class="pa" fill="${c}"><rect x="-38" y="-19" width="36" height="38"/><rect x="2" y="-19" width="36" height="38"/></g></g><path class="bo" transform="translate(0,27)" stroke="${T}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>`;
  const gesto = (n, mx, my, boca, cierra) => { const q = c => n._c[c]; n._c ??= Object.fromEntries(['oj', 'pa', 'bo'].map(k => [k, n.querySelector('.' + k)])); q('oj').setAttribute('transform', `translate(${(mx * 6).toFixed(2)},${(my * 6).toFixed(2)})`); q('pa').setAttribute('transform', `translate(0,${(-36 + 36 * cierra).toFixed(2)})`); q('pa').style.display = cierra < .02 ? 'none' : ''; const [d, f] = BO[boca]; if (n._b !== boca) { q('bo').setAttribute('d', d); q('bo').setAttribute('fill', f); n._b = boca; } };
  const clipOjos = `<clipPath id="ojos"><circle cx="-20" r="16.4"/><circle cx="20" r="16.4"/></clipPath>`; nodo(`<svg width="0" height="0" style="position:absolute"><defs>${clipOjos}</defs></svg>`, document.body);
  // el muñeco es la misma pieza de la web (assets/piezas.js es copia de js/piezas.js), con la cara de arriba, que se mueve fotograma a fotograma
  const ID = { mat: 'mat', len: 'lengua', his: 'historia', fis: 'fisica', qui: 'quimica', ing: 'ingles' };
  const muneco = (k, pa) => { const [c, e, dx] = PZ[k]; return nodo(PIEZAS.pieza(ID[k], 'mu').replace('<svg ', '<svg width="200" height="214" ').replace(/<g class="cara">.*?<g class="brazos">/s, `<g transform="translate(${100 + dx},${e})">${caraSVG(c)}</g><g class="brazos">`), pa); };
  const brazos = (n, i, d = -i) => { n._z ??= [n.querySelector('.bi'), n.querySelector('.bd')]; n._z[0].style.rotate = i.toFixed(1) + 'deg'; n._z[1].style.rotate = d.toFixed(1) + 'deg'; };
  /* pone un muñeco por el centro de los pies (x, y), tamaño t, con estirón sy */
  const pie = (n, x, y, t, r = 0, est = 1, o = 1) => { const s = t / 200, sx = s / Math.sqrt(est), sy = s * est; n.style.transformOrigin = '100px 205px'; pon(n, x - 100, y - 205, sx, r, o, sy); };
  const parpadea = (b, d) => { const k = ((b + d) % 11) / .55; return k < 1 ? Math.sin(k * Math.PI) : 0; };
  const plano = id => nodo(`<div class="pl" id="${id}"></div>`, F), ver = (n, si) => { n.style.display = si ? '' : 'none'; return si; };
  const titulo = (pa, L, cls = '') => nodo(`<div class="t ${cls}">${L.map(l => `<span><i>${l}</i></span>`).join('')}</div>`, pa);
  /* cada renglón sube desde su propia línea en 0,3 s; sale hacia arriba en 0,18 s */
  const escribe = (n, x, y, b, ini, fin = 1e9) => { const on = b >= ini && b < fin + .6; ver(n, on); if (!on) return; n.style.transform = `translate(${x}px,${y}px)`; n._i ??= [...n.querySelectorAll('i')]; n._i.forEach((el, i) => { const k = E.out(cl((b - ini - i * .28) / 1)), z = E.inn(cl((b - fin) / .6)); el.style.transform = `translateY(${((1 - k) * 112 - z * 135).toFixed(2)}%)`; }); };
  const cursor = pa => nodo(`<svg class="cr" width="64" height="64" viewBox="0 0 24 24"><path d="M5 2.6v16.2l4.3-3.9 2.7 6.1 2.9-1.3-2.7-6h5.9Z" fill="#1b1b1f" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>`, pa);
  /* la mancha: la silueta crece hasta comerse el plano y la cara se queda */
  const mancha = (pa, k) => { const n = nodo(`<svg class="mancha" width="200" height="200" viewBox="0 0 200 200" style="overflow:visible"><path d="${PZ[k][3]}" fill="${PZ[k][0]}" stroke="${PZ[k][0]}" stroke-width="10" stroke-linejoin="round"/></svg>`, pa); return n; };
  const cara = (pa, k) => nodo(`<svg class="mu" width="120" height="100" viewBox="-60 -40 120 100"><defs>${''}</defs>${caraSVG(PZ[k][0])}</svg>`, pa);
  const ponCara = (n, x, y, s, r = 0) => { n.style.transformOrigin = '60px 40px'; pon(n, x - 60, y - 40, s, r); };
  const CENTRO = { mat: [100, 130], len: [100, 92], his: [100, 118], fis: [100, 96], qui: [100, 140] };
  /* de asomar (pulsos ini-2 a ini) a comerse el plano (ini a ini+1.3). Devuelve si ya cubre */
  function come(m, c, k, b, ini, desde, hasta, t0 = 300) {
    const [cx, cy] = CENTRO[k], [, e, dx] = PZ[k], sube = E.pasa(cl((b - ini + 2) / 1)), ag = Math.sin(cl((b - ini + .6) / .6) * Math.PI) * .12, g = E.inn(cl((b - ini) / 1.1)), f = E.io(cl((b - ini) / 1.5));
    if (b < ini - 2) { pon(m, 0, 0, 1, 0, 0); pon(c, 0, 0, 1, 0, 0); return false; }
    const s0 = t0 / 200, x = desde[0], y = desde[1] + (1 - sube) * t0 * 1.1, s = lerp(s0, 46, g), ox = lerp(x, 960, g), oy = lerp(y, 540, g);
    m.style.transformOrigin = `${cx}px ${cy}px`; pon(m, ox - cx, oy - cy, s * (1 + ag), 0, 1, s * (1 - ag));
    const px = x + (100 + dx - cx) * s0, py = y + (e - cy) * s0 * (1 - ag * .5); ponCara(c, lerp(px, hasta[0], f), lerp(py, hasta[1], f), lerp(s0, hasta[2], f)); return g >= 1;
  }

  /* ---------- 1. el montón, con gravedad de verdad calculada de antemano ---------- */
  const SEIS = ['len', 'fis', 'his', 'mat', 'qui', 'ing'], R = 184, TA = 424, SUELO = 1080;
  const sim = (() => {
    const dt = 1 / 240, G = 4200, cae = [2, 3.5, 5, 6.5, 8, 9.5], X = [620, 1290, 960, 1640, 380, 1180], P = SEIS.map((k, i) => ({ x: X[i], y: -R, vx: [90, -120, 60, -160, 150, -40][i], vy: 0, a: [-.7, .5, .9, -.5, .7, -.9][i], va: [1.6, -2, -1.4, 1.8, -1.2, 1.5][i], t0: cae[i] * B - Math.sqrt(2 * (SUELO + R - 2 * R) / G) }));
    const out = [], N = Math.ceil(24 * B / dt);
    for (let f = 0; f < N; f++) { const t = f * dt;
      for (const p of P) { if (t < p.t0) continue; p.vy += G * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt; p.c = 0; if (p.y > SUELO - R) { p.y = SUELO - R; if (p.vy > 200) p.vy *= -.26; else p.vy = 0; p.vx *= .985; p.va = p.va * .93 + p.vx / R * .07; } if (p.x < R) { p.x = R; p.vx = Math.abs(p.vx) * .4; } if (p.x > 1920 - R) { p.x = 1920 - R; p.vx = -Math.abs(p.vx) * .4; } }
      for (let q = 0; q < 6; q++) for (let j = q + 1; j < 6; j++) { const a = P[q], c = P[j]; if (t < a.t0 || t < c.t0) continue; const dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy) || .01, s = 2 * R - d; if (s <= 0) continue; const nx = dx / d, ny = dy / d; a.x -= nx * s / 2; a.y -= ny * s / 2; c.x += nx * s / 2; c.y += ny * s / 2; const v = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny; if (v < 0) { const im = -v * .62; a.vx -= im * nx; a.vy -= im * ny; c.vx += im * nx; c.vy += im * ny; const tg = (c.vx - a.vx) * -ny + (c.vy - a.vy) * nx; a.va = a.va * .9 + tg / R * .06; c.va = c.va * .9 + tg / R * .06; } a.va *= .985; c.va *= .985; a.vx *= .994; c.vx *= .994; }
      if (f % 4 === 0) out.push(P.map(p => [p.x, p.y, p.a])); }
    return (i, t) => { const f = cl(t * 60, 0, out.length - 1.001), k = Math.floor(f), a = out[k][i], c = out[k + 1][i], u = f - k; return [lerp(a[0], c[0], u), lerp(a[1], c[1], u), lerp(a[2], c[2], u)]; };
  })();
  const S1 = plano('monton'), VE = 1560 / 1440, VX = 180, VY = 262;
  const t1 = titulo(S1, ['Seis asignaturas']), t1b = titulo(S1, ['Todo a la vez']), t2 = titulo(S1, ['Cada prueba, en su día']);
  const v2 = nodo(`<div class="vent" style="width:1560px;height:975px"><img src="${UI}cal-0.webp"></div>`, S1);
  const DIA = { fis: [629, 451.5], mat: [629, 563.5], len: [629, 589.1], his: [515, 675.5], ing: [629, 675.5], qui: [743, 675.5] }, NOM = { fis: 'FIS', mat: 'MAT', len: 'LEN', his: 'HIS', ing: 'ING', qui: 'QUI' }, ALTO = { len: 23 };
  const ch = {}, m1 = {}; for (const k of SEIS) { ch[k] = nodo(`<img class="abs" src="${UI}chip-${NOM[k]}.webp" style="width:${98 * VE}px;height:auto">`, v2); }
  for (const k of SEIS) m1[k] = muneco(k, S1);
  const LLEGA = { fis: 18, mat: 19, len: 20, his: 21, ing: 22, qui: 23 };
  function p1(b) {
    if (!ver(S1, b < 29.6)) return;
    escribe(t1, 110, 88, b, -.6, 7.4); escribe(t1b, 110, 88, b, 8, 15.6); escribe(t2, 176, 62, b, 17);
    const sale = E.pasa(cl((b - 15.9) / 1.6)), acerca = 1 + .035 * E.sua(cl((b - 17) / 12)), sac = SEIS.reduce((s, k) => s + (b > LLEGA[k] ? Math.sin(cl((b - LLEGA[k]) / .8) * Math.PI) * 5 : 0), 0);
    v2.style.transformOrigin = `${(629 + 49) * VE}px ${575 * VE}px`; pon(v2, VX, VY + (1 - sale) * 900 + sac, acerca, 0, b > 15.6 ? 1 : 0);
    const ox = VX + (629 + 49) * VE, oy = VY + 575 * VE;
    SEIS.forEach((k, i) => {
      const n = m1[k], [hx, hy, ha] = sim(i, Math.min(b, 16) * B), fin = LLEGA[k], u = cl((b - 16) / (fin - 16));
      const dx = ox + (VX + (DIA[k][0] + 49) * VE - ox) * acerca, dy = oy + (VY + (DIA[k][1] + 11) * VE - oy) * acerca + sac;
      if (b >= fin) { pon(n, 0, 0, 1, 0, 0); const q = cl((b - fin) / .9), s = 1 + (1 - E.out(q)) * .55; const c = ch[k]; c.style.transformOrigin = '50% 50%'; pon(c, DIA[k][0] * VE, DIA[k][1] * VE, s); return; }
      pon(ch[k], 0, 0, 1, 0, 0);
      const h = 190 + 34 * i, x = lerp(hx, dx, E.sua(u)), y = lerp(hy, dy, u) - 4 * h * u * (1 - u), t = lerp(TA, 96, E.inn(u)), vuelta = Math.round(ha / (2 * Math.PI)) * 2 * Math.PI, a = lerp(ha, vuelta, E.out(cl(u * 1.6)));
      const s = t / 200; n.style.transformOrigin = '100px 100px'; const est = b > 16 ? 1 + .16 * Math.sin(u * Math.PI) : 1; pon(n, x - 100, y - 100, s / est, a * 180 / Math.PI, 1, s * est);
      const c = Math.cos(-a), se = Math.sin(-a), gx = 960 - x, gy = (b > 15 ? 1200 : 250) - y, L = Math.hypot(gx, gy) || 1, lx = (gx * c - gy * se) / L, ly = (gx * se + gy * c) / L; const al = b > 16 ? E.out(cl(u * 4)) : 1 - E.sua(cl((b - 2 - i * 1.5) / 1.2)); brazos(n, 138 * al - 14 * (1 - al) + (al > .5 ? 9 * Math.sin(b * 5 + i) : 0)); gesto(n, lx, ly, b > 16 ? 'abierta' : b > 13.5 || (i < 5 && Math.abs(b - (3.6 + i * 1.5)) < .8) ? 'oh' : i % 2 ? 'mal' : 'calla', parpadea(b, i * 3.7));
    });
  }

  /* ---------- 2. Lengua: mover una prueba ---------- */
  const S2 = plano('mover'), K2 = 1.36, W2 = 820 * K2, H2 = 609.75 * K2, X2 = 748, Y2 = 126;
  const z2 = nodo(`<div class="mancha" style="background:${PZ.len[0]};width:200px;height:46px;border-radius:12px"></div>`, S2), c2 = cara(S2, 'len'), g2 = nodo(`<div class="cap" style="width:820px;height:609.75px;border-radius:19.6px"><img src="${UI}g-b.webp"></div>`, S2), hueco = nodo(`<div class="abs" style="width:110px;height:108px;border-radius:12px;box-shadow:inset 0 0 0 3px ${PZ.len[0]}"></div>`, g2), l2 = nodo(`<img class="abs" src="${UI}chip-LEN.webp" style="width:98px;height:auto;border-radius:6px">`, g2), u2 = cursor(S2), t3 = titulo(S2, ['¿Te lo', 'cambian?', 'Muévelo'], 'chico');
  function p2(b) {
    if (!ver(S2, b >= 27.9 && b < 41.6)) return;
    const k = E.inn(cl((b - 28) / 1.2)), f = E.io(cl((b - 28) / 1.5)), a = 1.035, ox = VX + 678 * VE, oy = VY + 575 * VE, wx = ox + (VX + 268 * VE - ox) * a, wy = oy + (VY + 151.78 * VE - oy) * a;
    const sx = lerp(98 * VE / 200, 30, k), sy = lerp(22.6 * VE / 46, 72, k), mx = lerp(ox + (VX + 678 * VE - ox) * a, 960, k), my = lerp(oy + (VY + 600 * VE - oy) * a, 540, k); z2.style.transformOrigin = '100px 23px'; pon(z2, mx - 100, my - 23, sx, 0, b >= 28 ? 1 : 0, sy);
    const cs = lerp(VE * a, K2, f), cx = lerp(wx, X2, f), cy = lerp(wy, Y2, f); pon(g2, cx, cy, cs);
    const coge = cl((b - 32) / .5), va = E.io(cl((b - 32.4) / 2.4)), suelta = cl((b - 35.2) / .7), al = coge * (1 - E.out(suelta)), de = [629 - 268, 589.1 - 151.78], ha = [401 - 268, 675.5 - 151.78];
    const lx = lerp(de[0], ha[0], va), ly = lerp(de[1], ha[1], va) - Math.sin(va * Math.PI) * 26 - al * 5, bota = b > 35.2 ? 1 + Math.sin(cl((b - 35.2) / .9) * Math.PI) * .12 : 1, avisa = b > 29.6 && b < 32 ? Math.sin((b - 29.6) * 9) * 2.2 * (1 - cl((b - 29.6) / 1.6)) : 0;
    l2.style.transformOrigin = '50% 50%'; l2.style.boxShadow = al > .05 ? `0 ${12 * al}px ${18 * al}px -6px rgba(20,22,40,.4)` : 'none'; pon(l2, lx + avisa, ly, (1 + .22 * al) * bota, -5 * al); hueco.style.transformOrigin = '50% 50%'; pon(hueco, 395 - 268, 640.5 - 151.78, 1, 0, cl((va - .5) * 5) * (1 - cl((b - 36.6) / .8)));
    const px = X2 + (lx + 62) * K2, py = Y2 + (ly + 14) * K2, en = E.out(cl((b - 30.4) / 1.5)), fu = E.inn(cl((b - 36.4) / 1.4)); u2.style.transformOrigin = '13px 8px'; pon(u2, lerp(1500, px, en) + fu * 260, lerp(1160, py, en) + fu * 700, 1 - .1 * al, 0, b > 30.4 && b < 38 ? 1 : 0);
    const FX = 330, FY = 800, S = 5.4, ex = lerp(ox, FX, f), ey = lerp(oy + 20, FY, f), gx = X2 + (lx + 49) * K2 - ex, gy = Y2 + (ly + 11) * K2 - ey, L = Math.hypot(gx, gy) || 1; ponCara(c2, ex, ey, lerp(.2, S, f)); gesto(c2, gx / L, gy / L, b < 32 ? 'oh' : b < 35.2 ? 'calla' : 'abierta', b > 28.6 ? parpadea(b, 5) : 0); c2.style.opacity = cl((b - 28.1) * 4);
    escribe(t3, 82, 116, b, 29.2); t3.style.fontSize = '148px';
  }

  /* ---------- 3. Matemáticas: ¿y si saco un ocho? ---------- */
  const S3 = plano('ysi'), z3 = mancha(S3, 'mat'), c3 = cara(S3, 'mat'), K3 = 2.9, g3 = nodo(`<div class="cap" style="width:296.3px;height:278px;border-radius:19.6px"></div>`, S3), im3 = []; for (let v = 45; v <= 80; v++) im3.push(nodo(`<img class="abs" src="${UI}ysi-${v}.webp">`, g3));
  const u3 = cursor(S3), t4 = titulo(S3, ['¿Y si saco', 'un ocho?']); t4.style.color = '#fff';
  function p3(b) {
    if (!ver(S3, b >= 38 && b < 57.6)) return;
    come(z3, c3, 'mat', b, 40, [1560, 960], [1460, 720, 6.6], 320);
    const en = E.pasa(cl((b - 41) / 1.4)), X = 110, Y = 137; pon(g3, X, Y + (1 - en) * 1080, K3, (1 - en) * -5, b >= 41 ? 1 : 0);
    const u = b < 47.5 ? .55 * E.io(cl((b - 44) / 2.6)) : lerp(.55, 1, E.io(cl((b - 47.5) / 2.2))), v = Math.round(45 + 35 * u); im3.forEach((n, i) => { n.style.display = i === v - 45 ? '' : 'none'; });
    const tx = X + (23 + 11 + (254.3 - 22) * v / 100) * K3, ty = Y + (631.9 + 11 - 478.8) * K3, ll = E.out(cl((b - 42) / 1.6)), fu = E.inn(cl((b - 51.5) / 1.6)), pr = cl((b - 43.7) / .3) * (1 - cl((b - 50.4) / .4)); u3.style.transformOrigin = '13px 8px'; pon(u3, lerp(1100, tx, ll) - 13 + fu * 300, lerp(1180, ty, ll) - 4 + fu * 700, 1.1 - .12 * pr, 0, b > 42 && b < 53.2 ? 1 : 0);
    const nf = 2.175 + v * .07, salta = b > 50 ? Math.abs(Math.sin(cl((b - 50) / 2) * Math.PI * 2)) * 34 * (1 - cl((b - 50) / 2)) : 0; if (b > 41.5) ponCara(c3, 1460, 720 - salta, 6.6);
    const gx = tx - 1440, gy = (b > 50.2 ? Y + 250 * K3 : ty) - 720, L = Math.hypot(gx, gy); gesto(c3, b < 41 ? 0 : gx / L, b < 41 ? -.6 : gy / L, b < 42 ? 'bien' : nf < 6 ? 'mal' : nf < 7 ? 'calla' : nf < 7.7 ? 'bien' : 'abierta', parpadea(b, 1.2));
    escribe(t4, 1066, 140, b, 42.4);
  }

  /* ---------- 4. Física: veinticinco minutos con lluvia ---------- */
  const S4 = plano('foco'), z4 = mancha(S4, 'fis'), ll4 = nodo(`<svg class="mancha" width="1920" height="1080" viewBox="0 0 1920 1080"></svg>`, S4), c4 = cara(S4, 'fis'), K4 = 4.55, g4 = nodo(`<div class="cap" style="width:212px;height:106px;border-radius:14px"></div>`, S4), im4 = []; for (let k = 0; k <= 73; k++) im4.push(nodo(`<img class="abs" src="${UI}reloj-${String(k).padStart(2, '0')}.webp">`, g4)); im4.push(nodo(`<img class="abs" src="${UI}reloj-fin.webp">`, g4));
  const t5 = titulo(S4, ['25 minutos.', 'Nada más.']), gotas = []; for (let i = 0; i < 46; i++) { const l = document.createElementNS('http://www.w3.org/2000/svg', 'path'); l.setAttribute('stroke', '#0c8a57'); l.setAttribute('stroke-width', 9); l.setAttribute('stroke-linecap', 'round'); ll4.append(l); gotas.push([l, (i * 379 % 1960) - 20, (i * 617 % 1400), 560 + (i * 97 % 260), 60 + (i * 53 % 70)]); }
  function p4(b) {
    if (!ver(S4, b >= 54 && b < 73.6)) return;
    come(z4, c4, 'fis', b, 56, [1040, 950], [470, 740, 6.6], 320);
    const t = b * B, fu = cl((b - 59.5) / 2) * (1 - cl((b - 69) / 1.2)); ll4.style.opacity = fu; ver(ll4, fu > 0); if (fu > 0) gotas.forEach(([l, x, y0, v, h]) => { const y = (y0 + v * 1.9 * t) % 1400 - 200; l.setAttribute('d', `M${x},${y}l${-h * .12},${h}`); });
    const en = E.pasa(cl((b - 57) / 1.4)), X = 880, Y = 470; pon(g4, X, Y + (1 - en) * 800, K4, (1 - en) * 5, b >= 57 ? 1 : 0);
    const u = E.sua(cl((b - 59.5) / 9.3)), q = b >= 69 ? 74 : Math.min(73, Math.floor(u * 73.99)); im4.forEach((n, i) => { n.style.display = i === q ? '' : 'none'; });
    const son = b >= 69 ? Math.sin(cl((b - 69) / 1) * Math.PI) * .03 : 0; if (son) pon(g4, X - 482 * son, Y - 241 * son, K4 * (1 + son));
    const cal = E.sua(cl((b - 60) / 2)) * (1 - E.out(cl((b - 69) / .5))), sal = b > 69 ? Math.abs(Math.sin(cl((b - 69) / 1.6) * Math.PI)) * 60 : 0; if (b > 57.5) ponCara(c4, 470, 740 - sal + cal * 6 * Math.sin(b * .8), 6.6);
    gesto(c4, b < 57 ? 0 : .97, b < 57 ? -.5 : -.05, b < 60 ? 'bien' : b < 69 ? 'calla' : 'abierta', Math.max(cal * .27, parpadea(b, 7)));
    escribe(t5, 110, 96, b, 58);
  }

  /* ---------- 5. Química: la que falla, vuelve ---------- */
  const S5 = plano('tarjetas'), z5 = mancha(S5, 'qui'), c5 = cara(S5, 'qui'), K5 = 2.12, X5 = 812, Y5 = 84, CW = 480, PB = 163.33, BW = 153.3, bajo = nodo(`<div class="abs"></div>`, S5), CA = {};
  const carta = k => { const n = nodo(`<div class="abs" style="width:480px;height:340px;perspective:2200px;transform-origin:50% 50%"><div class="gi" style="position:absolute;inset:0;transform-style:preserve-3d">${['a', 'b'].map(l => `<div class="cap" style="position:absolute;inset:0;border-radius:19.6px;backface-visibility:hidden;${l === 'b' ? 'transform:rotateX(180deg)' : ''}"><img src="${UI}fc${k}-${l}.webp"></div>`).join('')}</div></div>`, S5); n._g = n.querySelector('.gi'); return n; };
  CA[2] = carta(2); CA[1] = carta(1); CA[3] = carta(3);
  const nb = [1, 2, 3].map(k => nodo(`<div class="abs" style="width:480px;height:66px"><img src="${UI}nb-${k}.webp" style="display:block;width:100%;mix-blend-mode:multiply"></div>`, S5)), bts = [0, 1, 2].map(i => { const n = nodo(`<div class="cap abs" style="width:153.3px;height:65.8px;border-radius:12px;box-shadow:none"><img style="width:480px;height:auto;margin-left:${(-i * 163.33).toFixed(2)}px"></div>`, S5); n._m = n.querySelector('img'); return n; });
  const u5 = cursor(S5), t6 = titulo(S5, ['Lo que', 'fallas,', 'vuelve']);
  function p5(b) {
    if (!ver(S5, b >= 70 && b < 93.6)) return;
    come(z5, c5, 'qui', b, 72, [1420, 1000], [336, 850, 5], 320); nb.forEach(n => ver(n, false)); ver(bajo, false);
    const en = E.pasa(cl((b - 73) / 1.4)), cx = X5, cy = Y5, D = (n, x, y, s, r, gi, z, o = 1) => { n.style.zIndex = z; pon(n, x + CW * (K5 - 1) / 2, y + 340 * (K5 - 1) / 2, s * K5, r, o); n._g.style.transform = `rotateX(${gi}deg)`; };
    const gira = (a) => 180 * E.io(cl((b - a) / 1.1)), y0 = (1 - en) * 1000;
    /* la primera: se gira en 76, «No la sabía» en 78.5, se va detrás en 79 */
    const s1 = E.io(cl((b - 79) / 1.6)), del = b < 79.8; D(CA[1], cx + Math.sin(s1 * Math.PI) * 420 + s1 * 0, cy + y0 - s1 * 44, 1 - .06 * s1, Math.sin(s1 * Math.PI) * 9, gira(76), del ? 5 : 2, b >= 73 && b < 83 ? 1 : 0);
    /* la segunda: detrás, pasa delante, se gira en 81, acierta en 82.7 */
    const s2 = E.out(cl((b - 79.4) / 1)), f2 = E.inn(cl((b - 83) / 1)); D(CA[2], cx + f2 * 1500, cy + y0 - 44 * (1 - s2) - f2 * 120, .94 + .06 * s2, f2 * 14, gira(81), 4, b >= 73 && b < 84.2 ? 1 : 0);
    /* la primera vuelve, ya en su caja 0, y ahora sí */
    const s3 = E.out(cl((b - 83.4) / 1)), f3 = E.inn(cl((b - 90.6) / 1.1)); D(CA[3], cx + f3 * 1500, cy - 44 * (1 - s3) - f3 * 120, .94 + .06 * s3, f3 * 14, gira(85), 3, b >= 83 && b < 91.8 ? 1 : 0);
    const vu = b < 79.4 ? 0 : b < 83.4 ? 1 : 2, on = [[77, 79], [82, 83], [86, 90.4]][vu], pul = [78.5, 82.7, 87.4][vu], cu = [0, 2, 2][vu], ap = cl((b - on[0]) / .5) * (1 - cl((b - on[1]) / .4));
    bts.forEach((n, i) => { const src = `${UI}nb-${vu + 1}.webp`; if (n._s !== src) { n._m.src = src; n._s = src; } const e = i === cu ? 1 - .07 * Math.sin(cl((b - pul) / .6) * Math.PI) : 1; n.style.zIndex = 6; n.style.transformOrigin = '50% 50%'; n.style.outline = i === cu && b > pul ? '3px solid #1b1b1f' : 'none'; pon(n, cx + i * PB * K5 + BW * (K5 - 1) / 2, cy + 340 * K5 + 40 + 65.8 * (K5 - 1) / 2 + (1 - ap) * 40, K5 * e, 0, ap); });
    const P5 = [[75, 1640, 1180], [76.6, 1250, 520], [78.2, cx + 220, cy + 340 * K5 + 122], [80.9, 1300, 540], [82.4, cx + 2.55 * PB * K5 + 20, cy + 340 * K5 + 122], [84.9, 1300, 540], [87, cx + 2.55 * PB * K5 + 20, cy + 340 * K5 + 122], [89.8, 1980, 1180]]; let x = P5[0][1], y = P5[0][2]; for (let i = 1; i < P5.length; i++) { const k = E.io(cl((b - P5[i][0] + 1.4) / 1.4)); x = lerp(x, P5[i][1], k); y = lerp(y, P5[i][2], k); }
    const pu = [76, 78.5, 81, 82.7, 85, 87.4].reduce((s, q) => s + (b > q - .15 ? Math.sin(cl((b - q + .15) / .5) * Math.PI) : 0), 0); u5.style.zIndex = 9; u5.style.transformOrigin = '13px 8px'; pon(u5, x, y, 1.05 - .14 * pu, 0, b > 73.8 && b < 89.8 ? 1 : 0);
    const FX = 336, FY = 850, gx = x - FX, gy = (s1 > 0 && b < 81 ? 300 : y) - FY, L = Math.hypot(gx, gy), sal = b > 87.6 ? Math.abs(Math.sin(cl((b - 87.6) / 1.6) * Math.PI)) * 50 : 0; if (b > 73.6) ponCara(c5, FX, FY - sal, 5);
    gesto(c5, b < 73 ? 0 : gx / L, b < 73 ? -.5 : gy / L, b < 77 ? 'bien' : b < 82.6 ? 'mal' : b < 83.6 ? 'bien' : b < 87.5 ? 'oh' : 'abierta', parpadea(b, 3));
    escribe(t6, 82, 150, b, 74); t6.style.fontSize = '160px';
  }

  /* ---------- 6. Historia: todo en un sitio, y el cierre ---------- */
  const S7 = plano('cierre'), S6 = plano('sitio'), z6 = mancha(S6, 'his'), c6 = cara(S6, 'his'), v6 = nodo(`<div class="vent" style="width:1500px;height:937.5px;position:absolute">${['inicio', 'asignaturas', 'calendario', 'calendario-oscuro'].map(f => `<img src="${UI}${f}.webp" style="position:absolute;inset:0">`).join('')}</div>`, S6), pan6 = [...v6.children], t7 = titulo(S6, ['El curso, en un sitio']), m6 = {}; const FILA = ['mat', 'len', 'fis', 'his', 'qui', 'ing']; for (const k of FILA) m6[k] = muneco(k, S6); const OCRE = { '#ffc629': '#e79600', '#efa500': '#b97200', '#ffe08c': '#ffc629' }, ORO = [...m6.his.querySelectorAll('[fill],[stroke]')].flatMap(e => ['fill', 'stroke'].filter(a => OCRE[e.getAttribute(a)]).map(a => [e, a, e.getAttribute(a)]));
  const logo = nodo(`<img class="abs" src="${UI}logo.webp" style="width:190px">`, S7), t8 = titulo(S7, ['Universalis']), t9 = titulo(S7, ['Totalmente gratis, para Windows']), linea = nodo(`<div class="abs" style="width:1920px;height:10px;background:${T};transform-origin:0 0"></div>`, S7); t8.style.fontSize = '250px'; t9.style.fontSize = '84px'; t9.style.letterSpacing = '-.02em'; t9.style.fontWeight = 700;
  const VX6 = 210, VY6 = 372, LIN = 968, hueX = i => 435 + 210 * i;
  function p6(b) {
    ver(S7, b >= 103.9); if (!ver(S6, b >= 90)) return; S7.style.background = '#fff';
    if (b < 104) come(z6, c6, 'his', b, 92, [1500, 965], [960, 540, 6], 320);
    if (b >= 90 && b < 96) gesto(c6, 0, b < 92 ? -.6 : cl((b - 93) * 2) * .9, b > 93 ? 'oh' : 'bien', 0); ver(c6, b >= 90 && b < 94.5 || b >= 104 && b < 105.5);
    const cierra = E.io(cl((b - 104) / 1.6)); if (b >= 104) { const i = 3, s = lerp(46, 190 / 200, E.out(cl((b - 104) / 1.5))), x = lerp(960, hueX(i), E.out(cl((b - 104) / 1.5))), y = lerp(540, LIN - 82, E.out(cl((b - 104) / 1.5))); z6.style.transformOrigin = '100px 118px'; pon(z6, x - 100, y - 118, s, 0, b < 105.5 ? 1 : 0); const u = E.out(cl((b - 104) / 1.5)); if (b < 105.5) ponCara(c6, lerp(VX6 + 640 + 450, hueX(3), u), lerp(VY6 + 4 - 101 * .78, LIN - 101 * .95, u), lerp(.78, .95, u)); gesto(c6, 0, 0, 'oh', 0); }
    const en = E.pasa(cl((b - 93) / 1.5)), enc = E.inn(cl((b - 103.4) / 1.2)); v6.style.transformOrigin = '750px 300px'; pon(v6, lerp(VX6, 210, enc), VY6 + (1 - en) * 800 + enc * -240, (1 + .02 * E.sua(cl((b - 94) / 10))) * (1 - enc * .93), 0, b >= 93 && b < 104.7 ? 1 : 0);
    /* un paseo por las pantallas: cada una empuja a la anterior; la última se oscurece desde el menú */
    [96.6, 99.2].forEach((q, i) => { const k = E.out(cl((b - q) / 1.1)), n = pan6[i + 1]; ver(n, k > 0); n.style.clipPath = `inset(0 0 0 ${((1 - k) * 84.7 + 15.3 * (k < 1 ? 1 : 0)).toFixed(2)}%)`; n.style.transform = `translateX(${((1 - k) * 110).toFixed(2)}px)`; });
    { const k = E.io(cl((b - 101.3) / 1.2)); ver(pan6[3], k > 0); pan6[3].style.clipPath = `circle(${(k * 125).toFixed(2)}% at 8% 62%)`; }
    escribe(t7, 206, 40, b, 94, 103.2); t7.style.fontSize = '146px';
    ORO.forEach(([e, a, c]) => e.setAttribute(a, b < 105 ? OCRE[c] : c));
    FILA.forEach((k, i) => {
      const n = m6[k], ll = 95 + i, x0 = VX6 + 640 + i * 150, y0 = VY6 + 4, kk = cl((b - ll + 1) / 1), y1 = lerp(-200, y0, E.inn(kk)), gol = b > ll ? Math.sin(cl((b - ll) / .7) * Math.PI) * .2 * (1 - cl((b - ll) / .9)) : 0;
      if (b < ll - 1 || (k === 'his' && b >= 104 && b < 105.5)) { pon(n, 0, 0, 1, 0, 0); return; }
      const u = k === 'his' && b >= 105.5 ? 1 : cl((b - 103.6 - i * .16) / 1.7), x = lerp(x0, hueX(i), E.sua(u)), y = lerp(y1, LIN, E.inn(u)) - Math.sin(u * Math.PI) * 150, t = lerp(156, 190, u), cae = b > 105.3 + i * .16 ? Math.sin(cl((b - 105.3 - i * .16) / .7) * Math.PI) * .16 : 0;
      const ju = cl((b - 112 - (i % 2) * .5) / 1), fi = cl((b - 115) / 1), sal = (Math.sin(ju * Math.PI) + Math.sin(fi * Math.PI)) * 74, est = 1 - gol - cae + .1 * Math.sin(ju * Math.PI) + .1 * Math.sin(fi * Math.PI);
      const br = cl(Math.sin(cl(u) * Math.PI) + (b < ll ? 1 : 1 - cl((b - ll) / 1)) + Math.sin(ju * Math.PI) + Math.sin(fi * Math.PI)), sa = k === 'mat' && b > 107.5 && b < 111.6 ? E.sua(cl((b - 107.5) / .7)) * (1 - E.sua(cl((b - 110.9) / .7))) : 0; brazos(n, 138 * br - 8 * (1 - br), -138 * Math.max(br, sa * (1 + .12 * Math.sin(b * 5))) + 8 * (1 - br)); pie(n, x, y - sal, t, 0, est); const mira = b < 104 ? [.1, .9] : b < 111 ? [(960 - x) / 700, -.75] : [0, 0]; gesto(n, mira[0], mira[1], b < 103.6 ? 'bien' : b < 105.6 ? 'oh' : b > 111.8 ? 'abierta' : 'bien', parpadea(b, i * 2.3));
    });
    if (b >= 103.9) { const lo = E.pasa(cl((b - 104.6) / 1.1)); logo.style.transformOrigin = '50% 50%'; pon(logo, 865, 96, Math.max(.05, lo), (1 - lo) * -20, b > 104.6 ? 1 : 0); escribe(t8, 0, 300, b, 105.5); t8.style.width = t9.style.width = '1920px'; t8.style.textAlign = t9.style.textAlign = 'center'; escribe(t9, 0, 572, b, 108); pon(linea, 0, LIN, E.out(cl((b - 104.6) / 2)), 0, 1, 1); }
  }
  window.PINTA = t => { const b = t / B; p1(b); p2(b); p3(b); p4(b); p5(b); p6(b); };
})();
