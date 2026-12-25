/* La película entera es una función del tiempo: PINTA(t) coloca cada cosa donde toca. b = pulsos de la música (134 por minuto).
   0-8 el cubo no sabe nada · 8-20 prueba y choca · 20-34 aprende en el programa · 34-44 lo que piensa · 44-55 su cerebro · 55-64 las trampas · 64-84 quién gana · 84-94 cierre */
(() => {
  const B = 60 / 134, T = '#1b1b1f', UI = 'assets/ui/', $ = id => document.getElementById(id);
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;
  const E = { out: k => 1 - (1 - k) ** 4, inn: k => k ** 3, io: k => k < .5 ? 8 * k ** 4 : 1 - (-2 * k + 2) ** 4 / 2, sua: k => k * k * (3 - 2 * k), pasa: k => { const c = 1.5; return 1 + (c + 1) * (k - 1) ** 3 + c * (k - 1) ** 2; } };
  const nodo = (h, pa) => { const d = document.createElement('div'); d.innerHTML = h.trim(); const n = d.firstElementChild; pa.append(n); return n; };
  const pon = (n, x, y, s = 1, r = 0, o = 1, sy = s) => { if (o <= .001) { n.style.display = 'none'; return; } n.style.display = ''; n.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${r.toFixed(3)}deg) scale(${s.toFixed(4)},${sy.toFixed(4)})`; n.style.opacity = o; };
  const ver = (n, si) => { n.style.display = si ? '' : 'none'; return si; };

  /* ---------- los cuatro: la misma pieza de la web, con una cara que se mueve fotograma a fotograma ---------- */
  // [color, claro, altura de los ojos, silueta, centro de la silueta]
  const PZ = { cubo: ['#ff8a1f', '#ffb875', 100, 'M34,48H166V172H34Z', [100, 110]], rata: ['#98a1ba', '#c3cadb', 100, 'M100,46C148,46 170,94 168,134Q166,172 130,172H70Q34,172 32,134C30,94 52,46 100,46Z', [100, 112]], persona: ['#f4b48a', '#ffd3b4', 100, 'M50,98A50,50 0 0 1 150,98V172H50Z', [100, 112]], coche: ['#ff5436', '#ff8f7a', 84, 'M14,166V124Q14,104 36,100L56,56Q61,46 74,46H128Q140,46 145,56L164,100Q186,104 186,124V166Z', [100, 110]] };
  const BO = { bien: ['M-10,0q10,9 20,0', 'none'], abierta: ['M-12,-2q12,20 24,0Z', T], oh: ['M-6,2a6,7 0 1 0 12,0a6,7 0 1 0 -12,0', T], mal: ['M-10,6q10,-9 20,0', 'none'], calla: ['M-7,2h14', 'none'], duda: ['M-9,4q9,-4 17,-1', 'none'] };
  const caraSVG = k => { const [c, l] = PZ[k]; return `<g class="ca"><ellipse cx="-38" cy="20" rx="8" ry="5.5" fill="${l}"/><ellipse cx="38" cy="20" rx="8" ry="5.5" fill="${l}"/><circle cx="-20" r="16" fill="#fff"/><circle cx="20" r="16" fill="#fff"/><g class="oj"><circle cx="-20" r="9" fill="${T}"/><circle cx="20" r="9" fill="${T}"/><circle cx="-23" cy="-3.5" r="3" fill="#fff"/><circle cx="17" cy="-3.5" r="3" fill="#fff"/></g><clipPath id="oj-${k}"><circle cx="-20" r="16.8"/><circle cx="20" r="16.8"/></clipPath><g clip-path="url(#oj-${k})"><g class="pa" fill="${c}"><rect x="-38" y="-19" width="36" height="38"/><rect x="2" y="-19" width="36" height="38"/></g></g><g class="ce" fill="none" stroke="${T}" stroke-width="5" stroke-linecap="round"><path d="M-33,-24q12,-8 24,-1"/><path d="M33,-24q-12,-8 -24,-1"/></g><path class="bo" transform="translate(0,27)" stroke="${T}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>`; };
  const gesto = (n, mx, my, boca, cierra, ceja = null) => { const c = n._c ??= Object.fromEntries(['oj', 'pa', 'bo', 'ce'].map(k => [k, n.querySelector('.' + k)])); c.oj.setAttribute('transform', `translate(${(mx * 6).toFixed(2)},${(my * 6).toFixed(2)})`); c.pa.setAttribute('transform', `translate(0,${(-37 + 37 * cierra).toFixed(2)})`); c.pa.style.display = cierra < .02 ? 'none' : ''; c.ce.style.display = ceja === null ? 'none' : ''; if (ceja !== null) c.ce.setAttribute('transform', `translate(0,${(-ceja * 6).toFixed(1)})`); const [d, f] = BO[boca]; if (n._b !== boca) { c.bo.setAttribute('d', d); c.bo.setAttribute('fill', f); n._b = boca; } };
  const muneco = (k, pa) => nodo(PIEZAS.pieza(k, 'mu').replace('<svg ', '<svg width="200" height="214" ').replace(/<g class="cara">.*?<g class="brazos">/s, `<g transform="translate(100,${PZ[k][2]})">${caraSVG(k).replaceAll('oj-' + k, 'oj-' + k + '-' + (++nn))}</g><g class="brazos">`), pa); let nn = 0;
  const brazos = (n, i, d = -i) => { n._z ??= [n.querySelector('.bi'), n.querySelector('.bd')]; n._z[0].style.rotate = i.toFixed(1) + 'deg'; n._z[1].style.rotate = d.toFixed(1) + 'deg'; };
  /* pone un muñeco por el centro de los pies (x, y), tamaño t, con estirón est */
  const pie = (n, x, y, t, r = 0, est = 1, o = 1) => { const s = t / 200, sx = s / Math.sqrt(est), sy = s * est; n.style.transformOrigin = '100px 205px'; pon(n, x - 100, y - 205, sx, r, o, sy); };
  const parpadea = (b, d) => { const k = ((b + d) % 9) / .5; return k < 1 ? Math.sin(k * Math.PI) : 0; };
  const titulo = (pa, L, tam, cls = '') => { const n = nodo(`<div class="t ${cls}">${L.map(l => `<span><i>${l}</i></span>`).join('')}</div>`, pa); n.style.fontSize = tam + 'px'; return n; };
  /* cada renglón sube desde su propia línea; sale hacia arriba */
  const escribe = (n, x, y, b, ini, fin = 1e9) => { const on = b >= ini && b < fin + .6; ver(n, on); if (!on) return; n.style.transform = `translate(${x}px,${y}px)`; n._i ??= [...n.querySelectorAll('i')]; n._i.forEach((el, i) => { const k = E.out(cl((b - ini - i * .3) / 1)), z = E.inn(cl((b - fin) / .6)); el.style.transform = `translateY(${((1 - k) * 112 - z * 135).toFixed(2)}%)`; }); };
  const mancha = (pa, k) => nodo(`<svg width="200" height="200" viewBox="0 0 200 200" style="overflow:visible"><path d="${PZ[k][3]}" fill="${PZ[k][0]}" stroke="${PZ[k][0]}" stroke-width="10" stroke-linejoin="round"/></svg>`, pa);
  const cara = (pa, k) => nodo(`<svg class="mu" width="120" height="100" viewBox="-60 -40 120 100">${caraSVG(k).replaceAll('oj-' + k, 'oj-g-' + k)}</svg>`, pa);
  const ponCara = (n, x, y, s) => { n.style.transformOrigin = '60px 40px'; pon(n, x - 60, y - 40, s); };
  /* la silueta crece desde (x, y) hasta comerse el plano y la cara se va a su sitio */
  const come = (m, c, k, b, ini, de, hasta, s0, pre = .5) => { const [cx, cy] = PZ[k][4], g = E.inn(cl((b - ini) / 1.1)), f = E.io(cl((b - ini) / 1.5)), ag = Math.sin(cl((b - ini + .5) / .5) * Math.PI) * .12; if (b < ini - pre) { pon(m, 0, 0, 1, 0, 0); pon(c, 0, 0, 1, 0, 0); return; } const s = lerp(s0, 46, g); m.style.transformOrigin = `${cx}px ${cy}px`; pon(m, lerp(de[0], 960, g) - cx, lerp(de[1], 540, g) - cy, s * (1 + ag), 0, 1, s * (1 - ag)); ponCara(c, lerp(de[0], hasta[0], f), lerp(de[1] + (PZ[k][2] - cy) * s0, hasta[1], f), lerp(s0, hasta[2], f)); };
  const cursor = pa => nodo('<svg class="cr" width="64" height="64" viewBox="0 0 24 24"><path d="M5 2.6v16.2l4.3-3.9 2.7 6.1 2.9-1.3-2.7-6h5.9Z" fill="#1b1b1f" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>', pa);
  const estrella = (pa, c) => nodo(`<svg width="60" height="60" viewBox="-30 -30 60 60" style="overflow:visible"><path d="M0,-26L7.6,-9.4L25.8,-7.4L12.3,4.9L16,22.8L0,13.8L-16,22.8L-12.3,4.9L-25.8,-7.4L-7.6,-9.4Z" fill="${c}" stroke="${T}" stroke-width="5" stroke-linejoin="round"/></svg>`, pa);
  /* n estrellas que salen de (x, y) en el pulso ini, a ritmo de caída libre */
  const estallido = (L, x, y, b, ini, r = 420) => L.forEach((n, i) => { const u = (b - ini) / 3.2, a = i / L.length * 6.283 + .4 + (i % 3) * .2, k = E.out(cl(u * 1.6)), v = r * (.62 + .38 * ((i * 7) % 5) / 4); n.style.transformOrigin = '30px 30px'; pon(n, x + Math.cos(a) * v * k - 30, y + Math.sin(a) * v * k * .8 + 260 * Math.max(0, u) ** 2 - 30, .7 + .6 * ((i * 3) % 4) / 3, i * 40 + 200 * u, b < ini ? 0 : 1 - E.inn(cl((u - .35) / .65))); });

  /* ---------- 1 y 2. el tapete: cerca no sabe nada; de lejos, 112 intentos de verdad ---------- */
  const S1 = $('tapete'), CE = 118, NC = 12, NF = 8, BX = 54, BY = 68; S1.style.background = '#dfe5dd';
  const mapa = nodo(`<div style="width:${NC * CE}px;height:${NF * CE}px"></div>`, S1);
  mapa.innerHTML = `<svg width="${NC * CE}" height="${NF * CE}" style="position:absolute;left:0;top:0;overflow:visible"><rect x="-32" y="-32" width="${NC * CE + 64}" height="${NF * CE + 82}" rx="10" fill="#123f30"/><rect x="-32" y="-32" width="${NC * CE + 64}" height="${NF * CE + 64}" rx="10" fill="#28634f"/><path d="${Array.from({ length: NC + 1 }, (_, i) => `M${i * CE},0V${NF * CE}`).join('')}${Array.from({ length: NF + 1 }, (_, i) => `M0,${i * CE}H${NC * CE}`).join('')}" stroke="#fff" stroke-opacity=".2" stroke-width="2.5" fill="none"/><rect width="${NC * CE}" height="${NF * CE}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="4"/><circle cx="${1.5 * CE}" cy="${6.5 * CE}" r="46" fill="none" stroke="#ff9d5c" stroke-width="9"/><circle cx="${10.5 * CE}" cy="${1.5 * CE}" r="46" fill="none" stroke="#ffd76a" stroke-width="9"/></svg><canvas width="${NC * CE}" height="${NF * CE}" style="position:absolute;left:0;top:0"></canvas><svg width="${NC * CE}" height="${NF * CE}" style="position:absolute;left:0;top:0;overflow:visible"><path d="M${6 * CE + 8},${CE}h${CE - 16}v${6 * CE + 22}h${-(CE - 16)}Z" fill="#c9bfa8"/><rect x="${6 * CE + 8}" y="${CE - 14}" width="${CE - 16}" height="${6 * CE}" fill="#efe8d8"/><g id="ban"><path d="M0,0V-104" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path class="tela" fill="#ffc629"/></g></svg>`;
  const Q = mapa.querySelector('canvas').getContext('2d'), ban = mapa.querySelector('#ban'), tela = mapa.querySelector('.tela'), c1 = muneco('cubo', mapa), nube = Array.from({ length: 14 }, (_, i) => estrella(S1, ['#ffc629', '#ff6a2b', '#fff'][i % 3]));
  const t1 = titulo(S1, ['Este cubo', 'no sabe nada'], 176, 'bl'), P2 = titulo(S1, ['Prueba'], 104), C2 = titulo(S1, ['Choca'], 104), O2 = titulo(S1, ['Y vuelve'], 92), L2 = titulo(S1, ['Llega'], 118), N2 = nodo('<div class="num" style="font-size:210px"></div>', S1), R2 = nodo('<div style="font-size:50px;font-weight:600"></div>', S1);
  const IN = window.INTENTOS, cen = s => [(s % NC + .5) * CE, ((s / NC | 0) + .5) * CE];
  // punto del intento n a los p pasos, y si en ese paso ha chocado
  const punto = (p, k) => { k = cl(k, 0, p.length - 1); const i = Math.floor(k), a = cen(p[i]), c = cen(p[Math.min(p.length - 1, i + 1)]), u = E.sua(k - i); return [lerp(a[0], c[0], u), lerp(a[1], c[1], u), p[i] === p[i + 1] ? Math.sin((k - i) * Math.PI) : 0]; };
  const raya = (p, hasta, col, w, al, j = 0) => { if (al <= 0) return; Q.globalAlpha = al; Q.strokeStyle = col; Q.lineWidth = w; Q.lineCap = Q.lineJoin = 'round'; Q.beginPath(); const k = Math.min(hasta, p.length - 1); let [x, y] = cen(p[0]); Q.moveTo(x + j, y + j); for (let i = 1; i <= k; i++) { [x, y] = cen(p[i]); Q.lineTo(x + j, y + j); } if (k > 0 && k % 1) { [x, y] = punto(p, k); Q.lineTo(x + j, y + j); } Q.stroke(); Q.globalAlpha = 1; };
  const LLEGA = p => p.at(-1) === 1 * NC + 10;
  // qué intento toca en cada pulso: el primero y el segundo despacio, después cada vez más deprisa
  const cual = b => b < 11.6 ? 1 : b < 13.2 ? 2 : Math.min(111, Math.floor(2 + 109 * ((b - 13.2) / 4.4) ** 1.9) + 1);
  function p1(b) {
    if (!ver(S1, b < 21.4)) return;
    /* la cámara: cerca del cubo, se aparta entre 6.8 y 8.8 */
    const lejos = E.io(cl((b - 6.6) / 2.2)), z = lerp(3.3, 1, lejos), [hx, hy] = cen(6 * NC + 1), ox = lerp(520 - hx * 3.3, BX, lejos), oy = lerp(760 - hy * 3.3, BY, lejos), emp = b > 19.9 ? Math.sin(cl((b - 19.9) / .8) * Math.PI) * 6 : 0; pon(mapa, ox + emp, oy, z);
    escribe(t1, 850, 250, b, 2.6, 6.6);
    const ond = Math.sin(b * 1.9) * 7; ban.setAttribute('transform', `translate(${10.5 * CE},${1.5 * CE + 12})`); tela.setAttribute('d', `M2,-104Q34,${-116 + ond} 64,${-88 + ond}Q34,${-66 - ond * .6} 2,-54Z`);
    Q.clearRect(0, 0, NC * CE, NF * CE); const n = cual(b), final = b >= 17.7;
    /* rastros: los que no llegan, en naranja apagado; los que llegan, en amarillo */
    if (b > 8.8) {
      if (n > 2 || final) for (let q = Math.max(3, (final ? 111 : n) - 15); q < (final ? 111 : n); q++) { const p = IN[q - 1], ed = (final ? 111 : n) - q; raya(p, 99, LLEGA(p) ? '#ffd76a' : '#ff9d7a', LLEGA(p) ? 9 : 6, (1 - ed / 16) * .62 * (final ? 1 - .7 * cl((b - 17.7) / 1) : 1), ((q * 37) % 23) - 11); }
      const paso = final ? E.sua(cl((b - 17.8) / 2.1)) * (IN[111].length - 1) : n === 1 ? (b - 8.9) * 5.6 : n === 2 ? (b - 11.6) * 13 : 99;
      if (n <= 2 || final) raya(IN[final ? 111 : n - 1], paso, final ? '#ffd76a' : '#ff9d7a', final ? 14 : 9, .95);
    }
    /* el cubo */
    let x = hx, y = hy, ch = 0, est = 1, boca = 'calla', mx = 0, my = 0, ceja = 1; const caida = cl((b - .6) / 1);
    if (b < 8.8) { const k = caida, alt = (1 - k * k) * 560; y = hy - alt; est = b > 1.6 ? 1 - .3 * Math.exp(-(b - 1.6) * 2.4) * Math.cos((b - 1.6) * 5.2) : 1.12; const vis = [[2.2, 0, .2], [3, -1, 0], [4, 1, -.5], [5, .9, -.8], [5.9, 0, .6], [7, 1, -.6]]; for (const [q, a, c] of vis) { const u = E.io(cl((b - q) / .35)); mx = lerp(mx, a, u); my = lerp(my, c, u); } boca = b < 1.6 ? 'oh' : b < 4 ? 'calla' : 'duda'; }
    else if (final) { [x, y, ch] = punto(IN[111], E.sua(cl((b - 17.8) / 2.1)) * (IN[111].length - 1)); boca = 'abierta'; mx = .7; my = -.5; ceja = null; est = 1 + .05 * Math.sin(b * 14); }
    else { const p = IN[n - 1], k = n === 1 ? (b - 8.9) * 5.6 : n === 2 ? (b - 11.6) * 13 : ((b * 9.1) % 1) * (p.length - 1); [x, y, ch] = punto(p, Math.max(0, k)); boca = ch > .3 ? 'oh' : 'duda'; mx = Math.sin(b * 3.1); my = -.3; est = 1 - .22 * ch; }
    const lleg = b > 19.9 ? Math.sin(cl((b - 19.9) / .7) * Math.PI) * 60 : 0; pie(c1, x, y + 44 - lleg, 150, ch * 9 * Math.sin(b * 20), est, b < 20.3 ? 1 : 0); gesto(c1, mx, my, boca, parpadea(b, 4.6), ceja); const an = Math.abs(Math.sin(b * 9)) * 26; brazos(c1, b > 19.7 ? 138 : b < 1.6 ? 120 : 10 + (b > 8.9 ? an : 0));
    /* la columna de la derecha */
    const XD = 1530; escribe(P2, XD, 232, b, 9, 11.2); escribe(C2, XD, 232, b, 11.6, 13); escribe(O2, XD, 240, b, 13.4, 17); escribe(L2, XD, 226, b, 17.6, 1e9); N2.style.transform = `translate(${XD - 4}px,360px)`; R2.style.transform = `translate(${XD + 4}px,580px)`; ver(N2, b > 8.8); ver(R2, b > 8.8); const v = final ? 112 : n; if (N2._v !== v) { N2.textContent = v; R2.textContent = v === 1 ? 'intento' : 'intentos'; N2._v = v; }
    estallido(nube, BX + 10.5 * CE, BY + 1.1 * CE, b, 19.9, 330);
  }

  /* ---------- 3. el programa de verdad: pulsa Entrenar y la curva sube ---------- */
  const S3 = $('aprende'), z3 = mancha(S3, 'cubo'), k3 = cara(S3, 'cubo'), t3 = titulo(S3, ['Aprende delante de ti'], 150), t3b = titulo(S3, ['En un segundo'], 150), VW = 1500, VH = 843.75, v3 = nodo(`<div class="vent" style="width:${VW}px;height:${VH}px"><img src="${UI}antes.webp"><img class="d1" src="${UI}despues.webp"><img class="d2" src="${UI}despues.webp"><img class="d3" src="${UI}despues.webp"></div>`, S3), u3 = cursor(S3), n3 = Array.from({ length: 16 }, (_, i) => estrella(S3, ['#ffc629', '#fff', '#28634f'][i % 3])), D3 = ['d1', 'd2', 'd3'].map(c => v3.querySelector('.' + c));
  function p3(b) {
    if (!ver(S3, b >= 19.9 && b < 35.4)) return;
    come(z3, k3, 'cubo', b, 20.3, [BX + 10.5 * CE, BY + 92], [180, 900, 2.5], .75, 0);
    const en = E.out(cl((b - 21.2) / 1.5)), ac = E.io(cl((b - 25) / 1.4)) * (1 - E.io(cl((b - 28.4) / 1.2))), sale = E.inn(cl((b - 33.9) / .9)), cre = .03 * E.sua(cl((b - 29.6) / 4)), s = 1 + .62 * ac + cre, X = 352, Y = 190 + VH * cre; v3.style.transformOrigin = '62% 100%'; pon(v3, X, Y + (1 - en) * 960 - sale * 1100, s, 0, b >= 21.2 ? 1 : 0);
    const [d1, d2, d3] = D3, cur = E.sua(cl((b - 25.2) / 3)); d1.style.clipPath = `inset(${(1000 / 1080 * 100 - 4.9).toFixed(2)}% ${(100 - lerp(25.6, 98.6, cur)).toFixed(2)}% 0 20%)`; ver(d1, b > 25.1);
    const pn = cl((b - 25.6) / .5); d2.style.clipPath = 'inset(11% 0 21.8% 75%)'; ver(d2, pn > 0); d2.style.opacity = pn;
    ver(d3, b >= 28.2); d3.style.opacity = cl((b - 28.2) / .25);
    escribe(t3, 352, 26, b, 22, 25.2); escribe(t3b, 352, 26, b, 30.1, 33.8);
    /* el cursor va al botón Entrenar (15 % del ancho, 86 % del alto) */
    const bx = X + VW * .1, by = Y + VH * .845, m = E.io(cl((b - 22.6) / 1.3)), f = E.inn(cl((b - 25) / 1)), pu = b > 24 ? Math.sin(cl((b - 24) / .5) * Math.PI) : 0; u3.style.transformOrigin = '13px 8px'; pon(u3, lerp(1500, bx, m) - f * 60, lerp(1180, by, m) + f * 460, 1.2 - .2 * pu, 0, b > 22.6 && b < 26 ? 1 : 0);
    const mira = b < 25 ? [.7, -.2] : b < 28.2 ? [.9, .3] : [.6, -.7]; gesto(k3, b < 22 ? 0 : mira[0], b < 22 ? 0 : mira[1], b < 21.4 ? 'abierta' : b < 25 ? 'bien' : b < 28.2 ? 'oh' : 'abierta', parpadea(b, 2)); if (b > 21.9) ponCara(k3, 180, 900 - (b > 28.2 ? Math.abs(Math.sin(cl((b - 28.2) / 2.4) * Math.PI * 2)) * 70 : 0), 2.5);
    estallido(n3, X + VW * .5, Y + VH * .42, b, 28.2, 760);
  }

  /* ---------- 4. la rata: cada flecha es lo que haría en esa casilla ---------- */
  const S4 = $('piensa'), w4 = $('w-rata'), z4 = mancha(S4, 'rata'), k4 = cara(S4, 'rata'), t4 = titulo(S4, ['Mira lo que piensa'], 150), t4b = titulo(S4, ['Cada flecha, una idea'], 150); S4.append(w4);
  function p4(b) {
    if (!ver(S4, b >= 33.4 && b < 44)) return;
    const sube = E.pasa(cl((b - 32.6) / 1)); come(z4, k4, 'rata', b, 34.2, [960, 1180 - 260 * sube], [190, 900, 2.4], 1.5);
    const en = E.out(cl((b - 34.9) / 1.4)), pu = E.sua(cl((b - 36.4) / 7)); w4.style.transformOrigin = '30% 0%'; pon(w4, 340, 192 + (1 - en) * 960, .915 + .16 * pu, 0, b >= 34.9 ? 1 : 0);
    escribe(t4, 352, 26, b, 35.6, 39.2); escribe(t4b, 352, 26, b, 39.7);
    const a = b * .9; gesto(k4, b < 36 ? 0 : .75 + .2 * Math.sin(a), b < 36 ? 0 : -.45 + .35 * Math.sin(a * .7), b < 35.6 ? 'oh' : b < 39.7 ? 'bien' : 'abierta', parpadea(b, 5.4));
  }

  /* ---------- 5. el cerebro del cubo, a toda pantalla ---------- */
  const S5 = $('cerebro'), w5 = $('w-cer'), t5 = titulo(S5, ['Ábrele', 'el cerebro'], 164, 'bl'), t5b = titulo(S5, ['Apágale ocho', 'neuronas'], 116, 'bl'); S5.style.background = '#28634f';
  function p5(b) {
    if (!ver(S5, b >= 44 && b < 55.6)) return;
    const k = E.sua(cl((b - 44) / 11)), gol = b > 49 ? Math.sin(cl((b - 49) / .8) * Math.PI) * .05 : 0, en = 1.12 - .12 * E.out(cl((b - 44) / 1.2)), s = (lerp(2.04, 2.18, k) + gol) * en; w5.style.transformOrigin = '100% 46%'; pon(w5, 0, 0, s);
    escribe(t5, 64, 640, b, 44.6, 48.4); escribe(t5b, 64, 660, b, 49.2);
  }

  /* ---------- 6. las trampas: ocho dibujos del programa, uno por pulso ---------- */
  const S6 = $('trampas'), t6 = titulo(S6, ['Tú pones las trampas'], 176), V6 = Array.from({ length: 8 }, (_, i) => nodo(`<img src="${UI}v${i}.webp" style="width:436px">`, S6)); S6.style.background = '#fbfaf7';
  function p6(b) {
    if (!ver(S6, b >= 55 && b < 66)) return;
    const baja = E.out(cl((b - 55) / .9)); S6.style.clipPath = `inset(0 0 ${((1 - baja) * 100).toFixed(2)}% 0)`;
    escribe(t6, 64, 44, b, 55.5);
    V6.forEach((n, i) => { const k = cl((b - 56 - i * .75) / .8), e = E.pasa(k); n.style.transformOrigin = '50% 60%'; pon(n, 66 + (i % 4) * 452, 290 + (i / 4 | 0) * 368 + (1 - e) * 90, .3 + .7 * e, (1 - e) * (i % 2 ? 16 : -16), k > 0 ? Math.min(1, k * 4) : 0); });
  }

  /* ---------- 7. la carrera: lo que tarda cada uno en dominar El laberinto, medido en el programa ---------- */
  const S7 = $('carrera'), z7 = mancha(S7, 'coche'), k7 = cara(S7, 'coche'), t7 = titulo(S7, ['¿Quién aprende antes?'], 150, 'bl'), t7b = titulo(S7, ['Ninguno gana siempre'], 150, 'bl'), CU = ['cubo', 'rata', 'persona', 'coche'], TAR = [312, 44, 1472, 2520], X0 = 190, X1 = 1330, Y7 = i => 408 + i * 178;
  const pista = nodo(`<svg width="1920" height="1080" style="overflow:visible">${CU.map((_, i) => `<rect x="60" y="${Y7(i) - 142}" width="1800" height="160" rx="22" fill="#fff" fill-opacity="${i % 2 ? .16 : .24}"/>`).join('')}${Array.from({ length: 28 }, (_, i) => `<rect x="${1430 + (i % 2) * 22}" y="${266 + i * 25.1}" width="22" height="25.1" fill="#fff"/><rect x="${1430 + (1 - i % 2) * 22}" y="${266 + i * 25.1}" width="22" height="25.1" fill="${T}"/>`).join('')}</svg>`, S7), m7 = CU.map(k => muneco(k, S7)), n7 = CU.map(() => nodo('<div class="num bl" style="font-size:112px;width:360px"></div>', S7)), r7 = nodo('<div class="bl" style="font-size:40px;font-weight:600"></div>', S7), e7 = Array.from({ length: 12 }, (_, i) => estrella(S7, ['#ffc629', '#fff'][i % 2])), INI = 68, FIN = 80.4, mete = TAR.map(v => INI + (FIN - INI) * Math.log(v) / Math.log(2520));
  function p7(b) {
    if (!ver(S7, b >= 63 && b < 85.4)) return;
    const sube = E.pasa(cl((b - 62.6) / 1)); come(z7, k7, 'coche', b, 64.2, [960, 1190 - 280 * sube], [960, 560, 7], 1.6); const cae = E.inn(cl((b - 66) / .8)); if (b >= 65.7) { ponCara(k7, 960, 560 + cae * 900, 7); } gesto(k7, 0, b < 65.4 ? 0 : .5, b < 65.4 ? 'oh' : 'abierta', parpadea(b, 1)); ver(k7, b < 66.9);
    const en = E.out(cl((b - 66) / 1)); pon(pista, 0, (1 - en) * 900, 1, 0, b >= 66 ? 1 : 0); escribe(t7, 60, 40, b, 65.4, 80.6); escribe(t7b, 60, 40, b, 81.1);
    const cuenta = Math.min(2520, Math.round(2520 ** cl((b - INI) / (FIN - INI))));
    CU.forEach((k, i) => {
      const n = m7[i], u = cl((b - INI) / (mete[i] - INI)), ya = b >= mete[i], x = lerp(X0, X1, u), llega = E.pasa(cl((b - 66.4 - i * .22) / .9)), co = b > INI && !ya, sal = ya ? Math.sin(cl((b - mete[i]) / .8) * Math.PI) * 46 : 0, ri = [6.2, 9.5, 5.4, 7.4][i], pa = co ? Math.abs(Math.sin(b * ri)) : 0;
      pie(n, x, Y7(i) + (1 - llega) * 800 - pa * 12 - sal, 138, co ? Math.sin(b * ri) * (k === 'coche' ? 2 : 5) + 3 : 0, 1 - pa * .04 + (ya ? .1 * Math.sin(cl((b - mete[i]) / .8) * Math.PI) : 0), b >= 66.2 ? 1 : 0);
      gesto(n, co ? .9 : ya ? 0 : b < INI ? .8 : 0, ya ? 0 : .1, ya ? (i === 1 ? 'abierta' : 'bien') : b < INI ? 'bien' : u > .75 ? 'oh' : 'calla', parpadea(b, i * 2.1)); brazos(n, ya ? (i === 1 || b < mete[i] + 1 ? 138 : 10) : 14 + pa * 34);
      const v = ya ? TAR[i] : b < INI ? '' : cuenta; if (n7[i]._v !== v) { n7[i].textContent = v; n7[i]._v = v; } const gol = ya ? Math.sin(cl((b - mete[i]) / .7) * Math.PI) * .18 : 0; n7[i].style.transformOrigin = '0 50%'; pon(n7[i], 1530, Y7(i) - 122, 1 + gol, 0, b >= INI ? (ya ? 1 : .55) : 0);
    });
    if (r7.textContent === '') r7.textContent = 'Prácticas hasta dominar El laberinto, medidas en el programa'; pon(r7, 64, 1000, 1, 0, E.sua(cl((b - 68.4) / .8))); estallido(e7, 1450, Y7(1) - 70, b, mete[1], 300);
  }

  /* ---------- 8. cierre ---------- */
  const S8 = $('cierre'), t8 = titulo(S8, ['Laboratorio IA'], 262), t8b = titulo(S8, ['Totalmente gratis, para Windows'], 88), raya8 = nodo(`<div style="width:1920px;height:10px;background:${T}"></div>`, S8), m8 = CU.map(k => muneco(k, S8)), LIN = 950, H8 = i => 420 + i * 360; S8.style.background = '#fbfaf7'; for (const t of [t8, t8b]) { t.style.width = '1920px'; t.style.textAlign = 'center'; } t8b.style.fontWeight = 700; t8b.style.letterSpacing = '-.02em';
  function p8(b) {
    if (!ver(S8, b >= 84)) return;
    const baja = E.out(cl((b - 84) / 1)); S8.style.clipPath = `inset(${((1 - baja) * 100).toFixed(2)}% 0 0 0)`;
    escribe(t8, 0, 168, b, 84.8); escribe(t8b, 0, 462, b, 86.6); pon(raya8, 0, LIN, E.out(cl((b - 84.4) / 1.4)), 0, 1, 1);
    CU.forEach((k, i) => { const c = cl((b - 84.8 - i * .5) / 1), y = lerp(-260, LIN, E.inn(c)), des = b - 85.8 - i * .5, est = c < 1 ? 1.08 : 1 - .26 * Math.exp(-des * 2.6) * Math.cos(des * 5.4), sal = Math.sin(cl((b - 89.4 - i * .25) / 1) * Math.PI) * 80, sa = i === 0 ? E.sua(cl((b - 87) / .6)) * (1 - E.sua(cl((b - 89) / .6))) : 0, ar = Math.max(c < 1 ? 1 : 0, Math.sin(cl((b - 89.4 - i * .25) / 1) * Math.PI)); pie(m8[i], H8(i), y - sal, 250, 0, est, b >= 84.8 + i * .5 ? 1 : 0); gesto(m8[i], b < 88 ? (960 - H8(i)) / 700 : 0, b < 88 ? -.8 : 0, c < 1 ? 'oh' : b > 89.2 ? 'abierta' : 'bien', parpadea(b, i * 2.7 + 1)); brazos(m8[i], 138 * ar + 8, -138 * Math.max(ar, sa * (1 + .12 * Math.sin(b * 5))) - 8); });
  }
  window.PINTA = t => { const b = t / B; p1(b); p3(b); p4(b); p5(b); p6(b); p7(b); p8(b); };
})();
