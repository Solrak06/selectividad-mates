/* Laboratorios de Física, Química, Biología, Geología, Tecnología, Ciencias Generales, Geografía, Dibujo Técnico y Empresa. El banco está en lab.js. */
(function () {
  'use strict';
  const { C, lim, mez, es, f1, ancho, tx, li, via, poli, ci, re, fl, cha, asa, tac, banco } = LABU, R = Math.PI / 180, L = window.LAB, rango = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const azar = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

  /* ================= Física ================= */
  const MED = { aire: ['Aire', 1, 'transparent'], agua: ['Agua', 1.33, '#4cc3f055'], vidrio: ['Vidrio', 1.5, '#a78bfa44'], diamante: ['Diamante', 2.42, '#a78bfa77'] };
  const snell = s => { const a = MED[s.a][1], b = MED[s.b][1], x = a * Math.sin(s.i * R) / b; return { a, b, total: x > 1, r: x > 1 ? 90 : Math.asin(x) / R, lim: a > b ? Math.asin(b / a) / R : null }; };
  L.refraccion = el => banco(el, {
    t: 'Un rayo que cambia de medio', s: { i: 30, a: 'aire', b: 'vidrio' }, alto: W => W < 480 ? 330 : 420,
    m: [{ r: 'i', t: 'Ángulo de incidencia', min: 0, max: 85, f: v => v + '°' }, { o: 'a', t: 'Arriba', v: Object.entries(MED).map(([k, x]) => [k, x[0]]) }, { o: 'b', t: 'Abajo', v: Object.entries(MED).map(([k, x]) => [k, x[0]]) }],
    arr: { laser: (s, x, y, W, H) => { s.i = Math.round(lim(Math.atan2(W / 2 - x, Math.max(1, H / 2 - y)) / R, 0, 85)); } },
    pinta: (v, W, H, s) => {
      const q = snell(s), cx = W / 2, cy = H / 2, D = Math.min(W, H) * .44, i = v.i * R, x = q.a * Math.sin(i) / q.b, tot = x > 1, r = tot ? Math.PI / 2 : Math.asin(x), ax = cx - D * Math.sin(i), ay = cy - D * Math.cos(i), cR = Math.cos(i), cT = Math.cos(r);
      const Rs = ((q.a * cR - q.b * cT) / (q.a * cR + q.b * cT)) ** 2, Rp = ((q.a * cT - q.b * cR) / (q.a * cT + q.b * cR)) ** 2, ref = tot ? 1 : lim((Rs + Rp) / 2, 0, 1), arco = (a0, a1, rr, c) => via(`M${f1(cx + rr * Math.sin(a0))},${f1(cy - rr * Math.cos(a0))}A${rr},${rr} 0 0 ${a1 > a0 ? 1 : 0} ${f1(cx + rr * Math.sin(a1))},${f1(cy - rr * Math.cos(a1))}`, { c, g: 4 });
      return re(0, 0, W, cy, 0, MED[s.a][2]) + re(0, cy, W, H - cy, 0, MED[s.b][2]) + li(0, cy, W, cy, C.ln, 2) + li(cx, 16, cx, H - 16, C.ln, 2, { dash: '3 9' })
        + arco(-i, 0, 52, C.az) + (tot ? '' : arco(Math.PI, Math.PI - r, 64, C.ve)) + li(cx, cy, cx + D * Math.sin(i), cy - D * Math.cos(i), C.ro, 2 + 5 * ref, { op: .25 + .75 * Math.sqrt(ref) }) + (tot ? '' : li(cx, cy, cx + D * Math.sin(r), cy + D * Math.cos(r), C.ro, 2 + 5 * (1 - ref)))
        + li(ax, ay, cx, cy, C.ro, 7) + tx(14, 24, `${MED[s.a][0]}, n = ${es(q.a, 2)}`, { a: 'i', c: C.t2, f: 15 }) + tx(14, H - 20, `${MED[s.b][0]}, n = ${es(q.b, 2)}`, { a: 'i', c: C.t2, f: 15 })
        + (s.i > 6 ? cha(cx - 78 * Math.sin(i / 2) - 12, cy - 78 * Math.cos(i / 2), s.i + '°', { f: 15 }) : '') + (tot || s.i < 7 ? '' : cha(cx + 92 * Math.sin(r / 2) + 12, cy + 92 * Math.cos(r / 2), es(q.r, 0) + '°', { f: 15 })) + (tot ? cha(cx, cy + 40, 'No sale nada', { W, bg: C.am }) : '') + asa('laser', ax, ay, C.ro);
    },
    dice: s => { const q = snell(s); return `${es(q.a, 2)} · sen ${s.i}° = ${es(q.b, 2)} · ${q.total ? `sen r, y saldría ${es(q.a * Math.sin(s.i * R) / q.b, 2)}: imposible` : `sen ${es(q.r)}°`}${q.lim ? `<br>Ángulo límite: ${es(q.lim)}°` : ''}`; },
    retos: [
      { q: 'Haz que el rayo, al entrar, se acerque a la normal.', ok: s => { const q = snell(s); return q.b > q.a && s.i >= 20 && s.i !== 30; }, si: 'El segundo medio tiene más índice, así que la luz va más despacio y se cierra hacia la normal.', p: 'La normal es la línea de puntos. Mueve el láser con un medio de más índice abajo.' },
      { q: 'Ahora, que al salir se aleje de la normal.', ok: s => { const q = snell(s); return q.b < q.a && !q.total && s.i >= 10; }, si: 'Pasa a un medio de menos índice: va más deprisa y se abre.', p: 'Pon arriba un medio de más índice que el de abajo.' },
      { q: 'Consigue que no salga nada de luz.', ok: s => snell(s).total, si: s => `Reflexión total: pasados los ${es(snell(s).lim)}° del ángulo límite, toda la luz se queda dentro. Así viaja por una fibra óptica.`, p: 'Sigue abriendo el ángulo cuando la luz ya se aleja de la normal.' }],
  });

  L.espira = el => banco(el, {
    t: 'Una espira que gira entre imanes', s: { a: 40, w: 1, gira: false }, seco: ['a'], alto: W => W < 480 ? 400 : 420,
    m: [{ r: 'a', t: 'Ángulo de la espira', min: 0, max: 360, f: v => Math.round(v) + '°' }, { r: 'w', t: 'Vueltas por segundo', min: .5, max: 3, p: .5 }, { i: 'gira', t: 'Que gire sola' }],
    cada: (dt, s) => { if (!s.gira) return false; s.a = (s.a + dt * s.w * 90) % 360; },
    arr: { esp: (s, x, y, W, H) => { s.gira = false; const h = H * .52; s.a = Math.round((Math.atan2(y - h / 2, x - W / 2) / R + 90 + 360) % 360); } },
    pinta: (v, W, H, s) => {
      const h = H * .52, cx = W / 2, cy = h / 2, r = Math.min(h * .36, W * .24), a = s.a * R, dx = Math.sin(a), dy = -Math.cos(a), iw = Math.min(70, W * .16), n = 7, x0 = iw + 6, x1 = W - iw - 6; let o = re(-10, cy - r - 14, iw + 10, 2 * r + 28, 12, C.ro) + re(W - iw, cy - r - 14, iw + 10, 2 * r + 28, 12, C.az) + tx(iw / 2, cy, 'N', { f: 28, b: 800, c: '#1b1b1f' }) + tx(W - iw / 2, cy, 'S', { f: 28, b: 800, c: '#fff' });
      for (let i = 0; i < n; i++) { const y = cy - r + 2 * r * i / (n - 1), d = Math.abs(y - cy) <= Math.abs(dy) * r + 1; o += fl(x0, y, x1, y, d ? C.k : C.ln, d ? 3.5 : 2); }
      // la espira, de canto: la cruzan más líneas cuanto más de frente está
      o += li(cx - dx * r, cy - dy * r, cx + dx * r, cy + dy * r, C.ti, 11) + ci(cx - dx * r, cy - dy * r, 9, C.ca, { c: C.ti, g: 4 }) + asa('esp', cx + dx * r, cy + dy * r);
      const g0 = h + 26, gh = H - g0 - 22, gx = 12, gw = W - 24, ym = g0 + gh / 2, A = gh / 2 - 6, cur = (f, c) => via('M' + Array.from({ length: 73 }, (_, i) => `${f1(gx + gw * i / 72)},${f1(ym - f(i * 5 * R) * A)}`).join('L'), { c, g: 4 }), px = gx + gw * s.a / 360, fe = t => Math.sin(t) * v.w / 3;
      return o + li(gx, ym, gx + gw, ym, C.ln, 2) + li(px, g0, px, g0 + gh, C.ln, 2, { dash: '3 7' }) + cur(t => Math.cos(t) * .8, C.k) + cur(fe, C.na) + ci(px, ym - Math.cos(a) * .8 * A, 8, C.k) + ci(px, ym - fe(a) * A, 8, C.na) + tx(gx, g0 - 10, 'Flujo', { a: 'i', c: C.k, b: 700, f: 15 }) + tx(gx + 54, g0 - 10, 'Fuerza electromotriz', { a: 'i', b: 700, f: 15 }) + li(gx + 54, g0, gx + 54 + 140, g0, C.na, 4);
    },
    dice: s => `Flujo: ${es(Math.cos(s.a * R) * 100, 0)} % del máximo<br>Fem ahora: ${es(Math.abs(Math.sin(s.a * R)) * 100, 0)} % de su máximo`,
    retos: [
      { q: 'Para la espira donde la cruzan más líneas.', ok: s => !s.gira && Math.abs(Math.cos(s.a * R)) > .985, si: 'Flujo máximo. Y mira la curva naranja: la fem es cero, porque en ese instante el flujo no cambia.', p: 'De frente a las líneas, no a lo largo.' },
      { q: 'Ahora, déjala donde la fem es máxima.', ok: s => !s.gira && Math.abs(Math.sin(s.a * R)) > .985, si: 'El flujo pasa por cero, pero es cuando cambia más deprisa. La fem mide el cambio, no la cantidad.', p: 'Busca el punto más alto de la curva naranja.' },
      { q: 'Triplica la fem máxima sin tocar el imán.', ok: s => s.w >= 3, si: 'Con el triple de vueltas, el flujo cambia tres veces más deprisa: ε máxima = N·B·S·ω.', p: '¿Qué puedes cambiar que no sea el campo ni la espira?' }],
  });

  L.muelle = el => banco(el, {
    t: 'Un muelle que va y viene', s: { A: 4, m: .5, k: 20, f: 0, on: true }, seco: ['f'], alto: W => W < 480 ? 380 : 410,
    m: [{ r: 'A', t: 'Amplitud', min: 1, max: 10, f: v => v + ' cm' }, { r: 'm', t: 'Masa', min: .1, max: 3, p: .1, f: v => es(v) + ' kg' }, { r: 'k', t: 'Constante del muelle', min: 5, max: 60, p: 1, f: v => v + ' N/m' }, { i: 'on', t: 'En movimiento' }],
    cada: (dt, s) => { if (!s.on) return false; s.f += dt * Math.sqrt(s.k / s.m); },
    arr: { masa: (s, x, y, W) => { s.on = false; s.f = 0; s.A = Math.round(lim((x - W * .5) / (W * .34) * 10, 1, 10)); } }, suelta: s => { s.on = true; },
    pinta: (v, W, H, s) => {
      const y = H * .2, x0 = W * .5, e = W * .034, x = x0 + s.A * Math.cos(s.f) * e, l = 34 + 16 * Math.cbrt(v.m), n = 11, T = 2 * Math.PI * Math.sqrt(s.m / s.k), d = 6 - v.k / 14; let Z = `M14,${y}L30,${y}`;
      for (let i = 0; i < n * 2; i++) Z += `L${f1(30 + (x - l / 2 - 44) * (i + .5) / (n * 2))},${f1(y + (i % 2 ? 13 : -13))}`; Z += `L${f1(x - l / 2)},${y}`;
      const g0 = H * .43, gh = H * .3, ym = g0 + gh / 2, tt = 4, P = Array.from({ length: 121 }, (_, i) => { const t = tt * i / 120; return [12 + (W - 24) * i / 120, ym - v.A / 10 * Math.cos(s.f - t * Math.sqrt(s.k / s.m)) * gh / 2]; }), Ep = Math.cos(s.f) ** 2, b = H - 46, bw = W - 24, E = (s.A / 10) ** 2;
      return re(6, y - 34, 9, 68, 4, C.ln) + li(8, y + l / 2 + 4, W - 8, y + l / 2 + 4, C.ln, 3) + li(x0, y - 44, x0, y + l / 2 + 4, C.ln, 2, { dash: '3 7' }) + via(Z, { c: C.ti, g: Math.max(2, 6 - d) }) + re(x - l / 2, y - l / 2, l, l, 8, C.k) + asa('masa', x, y) + tx(x0, y - 54, 'equilibrio', { f: 14, c: C.t2 })
        + li(12, ym, W - 12, ym, C.ln, 2) + poli(P, { c: C.k, g: 4, abre: 1 }) + tx(12, g0 - 8, 'Posición en los últimos 4 segundos', { a: 'i', f: 14, c: C.t2 }) + (T < 4 ? li(12, g0 + gh + 8, 12 + (W - 24) * T / 4, g0 + gh + 8, C.am, 6) : '')
        + re(12, b, bw, 20, 6, C.su) + re(12, b, bw * E, 20, 6, C.na) + re(12, b, bw * E * Ep, 20, 6, C.az) + ci(18, b + 34, 6, C.az) + tx(30, b + 34, W < 320 ? 'Del muelle' : 'Energía del muelle', { a: 'i', f: 14, c: C.t2 }) + ci(W < 320 ? 130 : 176, b + 34, 6, C.na) + tx(W < 320 ? 142 : 188, b + 34, 'del movimiento', { a: 'i', f: 14, c: C.t2 });
    },
    dice: s => `T = 2π√(m/k) = ${es(2 * Math.PI * Math.sqrt(s.m / s.k), 2)} s<br>Energía total: ${es(.5 * s.k * (s.A / 100) ** 2 * 1000, 0)} mJ`,
    retos: [
      { q: 'Haz que cada vaivén dure 2 segundos.', ok: s => Math.abs(2 * Math.PI * Math.sqrt(s.m / s.k) - 2) < .06, si: 'Más masa o un muelle más blando: los dos lo hacen más lento. El periodo solo depende de m y de k.', p: 'La franja amarilla es lo que dura un vaivén.' },
      { q: 'Duplica la amplitud sin que cambie el periodo.', pon: s => { s.A = 4; }, ok: s => s.A >= 8 && Math.abs(2 * Math.PI * Math.sqrt(s.m / s.k) - 2) < .12, si: 'El doble de recorrido en el mismo tiempo: va el doble de rápido. La amplitud no entra en el periodo.', p: 'Agarra la masa y tira de ella hasta 8 cm.' },
      { q: 'Consigue 100 milijulios de energía o más.', ok: s => .5 * s.k * (s.A / 100) ** 2 >= .1, si: 'E = ½·k·A²: al doblar la amplitud, la energía se multiplica por cuatro.', p: 'La amplitud va al cuadrado: es lo que más pesa.' }],
  });

  /* ================= Química ================= */
  const ELE = 'H Hidrógeno,He Helio,Li Litio,Be Berilio,B Boro,C Carbono,N Nitrógeno,O Oxígeno,F Flúor,Ne Neón,Na Sodio,Mg Magnesio,Al Aluminio,Si Silicio,P Fósforo,S Azufre,Cl Cloro,Ar Argón,K Potasio,Ca Calcio'.split(',').map(x => x.split(' '));
  const carga = q => !q ? '' : (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−');
  L.atomo = el => banco(el, {
    t: 'Construye un átomo', s: { z: 3, n: 4, e: 3 }, seco: ['z', 'n', 'e'], alto: W => W < 480 ? 330 : 420,
    m: [{ r: 'z', t: 'Protones', min: 1, max: 20 }, { r: 'n', t: 'Neutrones', min: 0, max: 24 }, { r: 'e', t: 'Electrones', min: 0, max: 20 }],
    pinta: (v, W, H, s) => {
      const cx = W / 2, cy = H / 2, M = Math.min(W, H) / 2 - 14, cap = [2, 8, 8, 2], N = s.z + s.n, rn = 8.5, us = s.e <= 10 ? 1.32 : s.e <= 18 ? 1.16 : 1; let q = s.e, o = '';
      cap.forEach((c, i) => { const r = M * (.42 + .193 * i) * us, k = Math.min(q, c); q -= k; if (k || i === 0) { o += ci(cx, cy, r, 'none', { c: C.ln, g: 2 }); for (let j = 0; j < k; j++) { const a = j / c * 2 * Math.PI - Math.PI / 2 + i * .3; o += ci(cx + r * Math.cos(a), cy + r * Math.sin(a), 9, C.az) + li(cx + r * Math.cos(a) - 3.5, cy + r * Math.sin(a), cx + r * Math.cos(a) + 3.5, cy + r * Math.sin(a), '#fff', 2.4); } } });
      // el núcleo: protones y neutrones mezclados en espiral
      let p = 0; for (let i = N - 1; i >= 0; i--) { const a = i * 2.39996, r = N > 1 ? Math.sqrt(i + .4) * rn * 1.02 : 0, esP = Math.floor((i + 1) * s.z / N) > Math.floor(i * s.z / N), x = cx + r * Math.cos(a), y = cy + r * Math.sin(a); if (esP) p++; o += ci(x, y, rn, esP ? C.ro : '#b4b4c0', { c: C.ca, g: 1.5 }) + (esP ? li(x - 3.2, y, x + 3.2, y, '#fff', 2) + li(x, y - 3.2, x, y + 3.2, '#fff', 2) : ''); }
      return o;
    },
    dice: s => { const E = ELE[s.z - 1], q = s.z - s.e; return `<span class="nuc"><span><sup>${s.z + s.n}</sup><sub>${s.z}</sub></span>${E[0]}<sup>${carga(q)}</sup></span><br>${E[1]}-${s.z + s.n}${q ? `, ion con carga ${carga(q)}` : ', átomo neutro'}`; },
    pie: 'Las capas están simplificadas: 2, 8, 8 y 2.',
    retos: [
      { q: 'Construye un átomo neutro de carbono-12.', ok: s => s.z === 6 && s.n === 6 && s.e === 6, si: 'Seis protones lo hacen carbono. Y 12 es la suma de protones y neutrones.', p: 'El carbono es el elemento número 6. Si es neutro, tiene tantos electrones como protones.' },
      { q: 'Conviértelo en carbono-14.', ok: s => s.z === 6 && s.n === 8 && s.e === 6, si: 'Sigue siendo carbono: es un isótopo, con dos neutrones más.', p: 'Los protones no se tocan: si cambian, ya no es carbono.' },
      { q: 'Haz el ion cloruro, Cl⁻, con 18 neutrones.', ok: s => s.z === 17 && s.n === 18 && s.e === 18, si: 'Un electrón de más, y la última capa se llena con ocho, como la del argón.', p: 'El cloro es el 17. La carga negativa es un electrón que sobra.' }],
  });

  // tres dimensiones sin librerías: gira y se aplana
  const gira3 = (p, a, b) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
  const ZON = { 2: [[-1, 0, 0], [1, 0, 0]], 3: [0, 1, 2].map(i => [Math.sin(i * 120 * R), -Math.cos(i * 120 * R), 0]), 4: [[0, -1, 0], ...[0, 1, 2].map(i => [Math.cos(i * 120 * R + .5) * .943, .333, Math.sin(i * 120 * R + .5) * .943])] };
  const FOR = { '2,0': ['Lineal', '180°', 'CO₂ o BeCl₂'], '3,0': ['Trigonal plana', '120°', 'BF₃'], '2,1': ['Angular', 'algo menos de 120°', 'SO₂'], '4,0': ['Tetraédrica', '109,5°', 'CH₄'], '3,1': ['Pirámide trigonal', 'unos 107°', 'NH₃'], '2,2': ['Angular', 'unos 104,5°', 'H₂O'] };
  L.molecula = el => banco(el, {
    t: 'La forma de una molécula', s: { b: 4, l: 0, x: 25, y: 14 }, seco: ['b', 'l'], alto: W => W < 480 ? 330 : 420,
    m: [{ o: 'b', t: 'Átomos unidos al del centro', v: [[2, '2'], [3, '3'], [4, '4']] }, { o: 'l', t: 'Pares de electrones libres', v: [[0, '0'], [1, '1'], [2, '2']] }, { r: 'x', t: 'Girar', min: -180, max: 180, f: v => v + '°' }],
    al: (s, k) => { while (s.b + s.l > 4) { if (k === 'b') s.l--; else s.b--; } },
    arr: { '*': (s, x, y, W, H) => { s.x = Math.round((x / W - .5) * 360); s.y = Math.round((y / H - .5) * 120); } },
    pinta: (v, W, H, s) => {
      const cx = W / 2, cy = H / 2 - 6, M = Math.min(W, H) * .3, Z = ZON[s.b + s.l], a = v.x * R, b = v.y * R, P = Z.map((p, i) => ({ p: gira3(p, a, b), libre: i < s.l })), pr = q => [cx + q[0] * M * (1 + q[2] * .16), cy + q[1] * M * (1 + q[2] * .16)];
      const D = P.map(o => { const [x, y] = pr(o.p), k = 1 + o.p[2] * .16; if (o.libre) { const g = Math.atan2(y - cy, x - cx) / R, d = Math.hypot(x - cx, y - cy); return { z: o.p[2], t: `<g transform="translate(${f1(cx)},${f1(cy)}) rotate(${f1(g)})"><ellipse cx="${f1(d * .56)}" cy="0" rx="${f1(Math.max(d * .4, 20))}" ry="${f1(25 * k)}" fill="${C.am}" opacity=".85"/></g>` + ci(cx + (x - cx) * .62 - 5, cy + (y - cy) * .62, 4, '#1b1b1f') + ci(cx + (x - cx) * .62 + 7, cy + (y - cy) * .62, 4, '#1b1b1f') }; } return { z: o.p[2], t: li(cx, cy, x, y, C.t2, 10 * k) + ci(x, y, 25 * k, C.ce, { c: C.ca, g: 3 }) }; });
      return re(0, 0, W, H, 0, 'transparent', { x: ' data-a="*" class="asa"' }) + `<g style="pointer-events:none">${[...D, { z: 0, t: ci(cx, cy, 36, C.k, { c: C.ca, g: 3 }) }].sort((p, q) => p.z - q.z).map(o => o.t).join('')}${tx(W / 2, H - 18, 'Arrastra para darle la vuelta', { f: 14, c: C.t2 })}</g>`;
    },
    dice: s => { const f = FOR[s.b + ',' + s.l]; return `<b>${f[0]}</b>, ${f[1]}<br>Como ${f[2]}. Con los átomos iguales, ${s.l ? 'polar' : 'apolar'}.`; },
    retos: [
      { q: 'Haz la molécula de agua.', ok: s => s.b === 2 && s.l === 2, si: 'Cuatro zonas de electrones, pero solo dos llevan átomo. Los pares libres empujan y la doblan.', p: 'El oxígeno tiene seis electrones de valencia y gasta dos en enlaces.' },
      { q: 'Quítale los pares libres. ¿Sigue doblada?', ok: s => s.b === 2 && !s.l, si: 'No: queda recta, como el CO₂. Lo que dobla el agua son sus pares libres.', p: 'Deja los dos átomos y pon los pares a cero.' },
      { q: 'Consigue una molécula polar con tres átomos alrededor.', ok: s => s.b === 3 && s.l === 1, si: 'El amoniaco: el par libre rompe la simetría y los dipolos ya no se anulan.', p: 'Sin pares libres, los tres dipolos se anulan.' }],
  });

  const fmb = (E, T) => { const k = E / (.0083145 * T); return Math.sqrt(k) * Math.exp(-k); }, pasan = (T, Ea) => { let a = 0, b = 0; for (let E = .1; E < 60; E += .1) { const f = fmb(E, T); a += f; if (E >= Ea) b += f; } return b / a; };
  L.choques = el => banco(el, {
    t: 'Choques que reaccionan y choques que no', s: { T: 300, cat: false, tt: 0, ea: 9 }, seco: ['tt'], alto: W => W < 480 ? 390 : 420,
    m: [{ r: 'T', t: 'Temperatura', min: 250, max: 600, p: 10, f: v => v + ' K' }, { i: 'cat', t: 'Con catalizador' }], al: s => { s.ea = s.cat ? 5 : 9; },
    cada: (dt, s) => { s.tt += dt * Math.sqrt(s.T / 300); },
    pinta: (v, W, H, s) => {
      const h = H * .4, n = W < 480 ? 26 : 40, fr = pasan(s.T, s.ea); let o = re(6, 6, W - 12, h - 6, 18, C.su);
      const reb = (p, L_) => { p = ((p % (2 * L_)) + 2 * L_) % (2 * L_); return p < L_ ? p : 2 * L_ - p; };
      for (let i = 0; i < n; i++) { const a = azar(i) * 6.28, u = 60 + 70 * azar(i + 50), x = 22 + reb(azar(i + 9) * W + Math.cos(a) * u * s.tt, W - 44), y = 22 + reb(azar(i + 77) * h + Math.sin(a) * u * s.tt, h - 40), va = azar(i + 31) < fr; o += (va ? ci(x, y, 15, C.am) : '') + ci(x, y, 8, va ? C.ro : C.az); }
      const g0 = h + 30, gh = H - g0 - 34, X = E => 14 + (W - 28) * E / 30, mx = .43 * 1.15, Y = E => g0 + gh - fmb(E, v.T) / mx * gh * 300 / v.T * .95, Q = (a, b) => { const P = []; for (let E = a; E <= b + .01; E += .3) P.push([X(E), Y(E)]); return P; }, base = g0 + gh;
      o += poli([[X(v.ea), base], ...Q(v.ea, 30), [X(30), base]], { fi: C.am }) + poli(Q(0, 30), { c: C.k, g: 4, abre: 1 }) + li(14, base, W - 14, base, C.ti, 3) + li(X(v.ea), g0 - 4, X(v.ea), base, C.ro, 4, { dash: '2 8' }) + cha(X(v.ea), g0 - 8, 'barrera: ' + es(v.ea, 0) + ' kJ/mol', { W, f: 14, bg: C.ca, bo: C.ro }) + tx(W - 14, base + 18, 'energía de las moléculas', { a: 'd', f: 14, c: C.t2 });
      return o;
    },
    dice: s => `Pasan la barrera ${es(pasan(s.T, s.ea) * 100, 1)} de cada 100 moléculas`, pie: 'Barrera de ejemplo, baja, para que se vea en el dibujo.',
    retos: [
      { q: 'Sin catalizador, haz que pasen el doble de moléculas.', ok: s => !s.cat && pasan(s.T, 9) >= 2 * pasan(300, 9), si: s => `Con ${s.T - 300} grados más ya son el doble. La curva se estira y su cola pasa la barrera.`, p: 'La zona amarilla son las que pasan. Sube la temperatura.' },
      { q: 'Vuelve a 300 K y consíguelo sin calentar.', ok: s => s.cat && Math.abs(s.T - 300) <= 10, si: 'El catalizador no da energía a nadie: baja la barrera, y la misma curva pasa mejor.', p: 'Si no cambias las moléculas, cambia la barrera.' },
      { q: 'Frena la reacción todo lo que puedas: menos de 4 de cada 100.', ok: s => pasan(s.T, s.ea) < .04, si: 'Fría y sin catalizador. Por eso guardamos la comida en la nevera.', p: 'Sin catalizador y lo más frío que puedas.' }],
  });

  /* ================= Biología ================= */
  const nace = (n, osc) => Array.from({ length: n }, (_, i) => ({ x: (i % 6 + .12 + .76 * azar(i * 3 + osc)) / 6, y: (Math.floor(i / 6) + .12 + .76 * azar(i * 5 + osc + .3)) / 4, g: azar(i + osc * 2) * 360, k: azar(i * 7 + osc), v: true })).map((b, i, A) => ({ ...b, o: A.filter(c => c.k < b.k).length % 2 === 0 }));
  L.seleccion = el => banco(el, {
    t: 'Tú eres el pájaro', s: { bg: 'oscuro', G: 1, B: nace(24, 1), c: 0, h: [50] }, alto: W => W < 480 ? 380 : 420,
    m: [{ o: 'bg', t: 'El suelo', v: [['oscuro', 'Oscuro'], ['claro', 'Claro']] }, { b: 'Que cace otro pájaro', f: s => { const V = s.B.filter(b => b.v && (b.o ? s.bg === 'claro' : s.bg === 'oscuro')), T = V.length ? V : s.B.filter(b => b.v); caza(s, s.B.indexOf(T[(s.G * 7 + s.c * 5) % T.length])); } }],
    toca: (s, k) => caza(s, +k),
    pinta: (v, W, H, s) => {
      const h = H - 66, f = s.bg === 'oscuro' ? '#5a4636' : '#e8d3ad', b = s.bg === 'oscuro' ? '#4a392c' : '#d9c093'; let o = `<g>${re(0, 0, W, h, 0, f)}` + rango(70, i => ci(azar(i) * W, 12 + azar(i + 40) * (h - 24), 3 + 9 * azar(i + 80), b)) + '</g>';
      s.B.forEach((x, i) => { if (!x.v) return; const c = x.o ? '#54402f' : '#e3cda4', p = x.o ? '#3a2b1f' : '#c4a877'; o += `<g data-t="${i}" class="tac" tabindex="0" role="button" aria-label="Escarabajo ${x.o ? 'oscuro' : 'claro'}" transform="translate(${f1(24 + x.x * (W - 48))},${f1(24 + x.y * (h - 48))}) rotate(${f1(x.g)})"><circle r="24" fill="transparent"/><path d="M-13,-8l-7,-5M-14,0h-8M-13,8l-7,5M13,-8l7,-5M14,0h8M13,8l7,5" stroke="${p}" stroke-width="2.5" stroke-linecap="round"/><ellipse rx="13" ry="17" fill="${c}" stroke="${p}" stroke-width="2.5"/><path d="M0,-9V17M-10,-10Q0,-3 10,-10" fill="none" stroke="${p}" stroke-width="2.5"/></g>`; });
      const n = s.h.length, wx = Math.min(46, (W - 20) / Math.max(6, n)); s.h.forEach((q, i) => { const x = 10 + i * wx; o += re(x, h + 10, wx - 6, 34, 6, '#e3cda4') + re(x, h + 10 + 34 * (1 - q / 100), wx - 6, 34 * q / 100, 6, '#54402f') + tx(x + (wx - 6) / 2, h + 55, i + 1, { f: 13, c: C.t2 }); }); return o;
    },
    dice: s => { const V = s.B.filter(b => b.v), q = V.filter(b => b.o).length; return `Generación ${s.G}. Quedan ${q} oscuros y ${V.length - q} claros.<br>${s.c < 8 ? `Te faltan ${8 - s.c} por cazar` : ''}`; },
    pie: 'Abajo, una columna por generación: cuántos son de cada color.',
    retos: [
      { q: 'Caza ocho escarabajos, los primeros que veas.', ok: s => s.G > 1, si: 'Los que quedan se han reproducido, y sus crías se les parecen. Ya hay otra mezcla de colores.', p: 'Tócalos. Si no ves más, que cace otro pájaro.' },
      { q: 'Sigue hasta que ocho de cada diez sean oscuros.', ok: s => s.h[s.h.length - 1] >= 80, si: 'Ningún escarabajo ha cambiado de color. Lo que ha cambiado es cuántos hay de cada uno.', p: 'En el suelo oscuro, los claros se ven antes. Déjate llevar.' },
      { q: 'Cambia el suelo y haz que ganen los claros.', ok: s => s.bg === 'claro' && s.h[s.h.length - 1] <= 40, si: 'Lo que ayer era una ventaja hoy es un problema. No hay color mejor: depende del ambiente.', p: 'Con el suelo claro, ¿a quién se ve ahora?' }],
  });
  function caza(s, i) {
    if (!s.B[i] || !s.B[i].v) return; s.B[i].v = false; s.c++; if (s.c < 8) return;
    const V = s.B.filter(b => b.v), q = V.filter(b => b.o).length / V.length, n = Math.round(lim(q, .1, .9) * 24); s.G++; s.c = 0; s.B = nace(24, s.G).map((b, i, A) => ({ ...b, o: A.filter(c => c.k < b.k).length < n })); s.h = [...s.h, Math.round(n / 24 * 100)].slice(-12);
  }

  const ENZ = { pepsina: ['Pepsina, del estómago', 2], amilasa: ['Amilasa, de la saliva', 7], tripsina: ['Tripsina, del intestino', 8] }, act = s => s.rota ? 0 : Math.exp(-(((s.pH - ENZ[s.z][1]) / 1.5) ** 2)) * (s.T <= 37 ? Math.exp(-(((s.T - 37) / 17) ** 2)) : Math.exp(-(((s.T - 37) / 9) ** 2)));
  L.enzima = el => banco(el, {
    t: 'Una enzima y sus condiciones', s: { z: 'pepsina', T: 20, pH: 7, tt: 0, rota: false, frio: false }, seco: ['tt'], alto: W => W < 480 ? 380 : 410,
    m: [{ o: 'z', t: 'Enzima', v: Object.entries(ENZ).map(([k, x]) => [k, x[0].split(',')[0]]) }, { r: 'T', t: 'Temperatura', min: 0, max: 80, f: v => v + ' °C' }, { r: 'pH', t: 'pH', min: 1, max: 12, p: .5 }, { b: 'Poner una enzima nueva', si: s => s.rota, f: s => { s.rota = false; s.T = 37; } }],
    al: s => { if (s.T >= 60) s.rota = true; if (s.T <= 5) s.frio = true; }, cada: (dt, s) => { s.tt += dt * act(s) * 1.1; },
    pinta: (v, W, H, s) => {
      const cx = W / 2, cy = H * .27, r = Math.min(74, W * .19), a = act(s), f = s.tt % 1, x = mez(Math.min(cx + r * 2.6, W - 34), cx + r * .5, Math.min(1, f / .45)), corta = f > .55, sep = corta ? (f - .55) * 2 : 0; let o = '';
      if (s.rota) { let d = `M${cx - r * 1.7},${cy}`; for (let i = 1; i <= 12; i++) d += `Q${f1(cx - r * 1.7 + r * 3.4 * (i - .5) / 12)},${f1(cy + (i % 2 ? -1 : 1) * (26 + 20 * azar(i)))} ${f1(cx - r * 1.7 + r * 3.4 * i / 12)},${f1(cy + 12 * azar(i + 5))}`; o += via(d, { c: C.k, g: 13 }) + cha(cx, cy + r + 14, 'Ha perdido la forma', { W, bg: C.am }); }
      else o += via(`M${f1(cx + r * .62)},${f1(cy - r * .78)}A${f1(r)},${f1(r)} 0 1 0 ${f1(cx + r * .62)},${f1(cy + r * .78)}L${f1(cx + r * .1)},${f1(cy + r * .3)}L${f1(cx + r * .1)},${f1(cy - r * .3)}Z`, { fi: C.k, c: C.k, g: 6 }) + tx(cx - r * .5, cy, 'enzima', { f: 15, c: C.kt, b: 700 });
      if (!s.rota) { const w = r * .34, h = r * .28, dy = sep * r * 1.1; o += re(x + sep * r * .8 - w * .6, cy - h - dy - 1, w * 1.6, h, 7, C.am) + re(x + sep * r * .8 - w * .6, cy + dy + 1, w * 1.6, h, 7, corta ? C.na : C.am); }
      const G = (gx, gw, mx, val, fn, tit, col) => { const g0 = H * .6, gh = H * .25; const P = Array.from({ length: 61 }, (_, i) => [gx + gw * i / 60, g0 + gh - fn(mx * i / 60) * gh]); return poli([[gx, g0 + gh], ...P, [gx + gw, g0 + gh]], { fi: C.t }) + poli(P, { c: col, g: 4, abre: 1 }) + li(gx, g0 + gh, gx + gw, g0 + gh, C.ti, 3) + li(gx + gw * val / mx, g0 - 6, gx + gw * val / mx, g0 + gh, C.ln, 2, { dash: '3 6' }) + ci(gx + gw * val / mx, g0 + gh - fn(val) * gh, 9, col, { c: C.ca, g: 3 }) + tx(gx + gw / 2, g0 + gh + 20, tit, { f: 14, c: C.t2 }); };
      const w = (W - 44) / 2; return o + G(14, w, 80, v.T, t => s.rota ? 0 : act({ ...s, T: t, pH: ENZ[s.z][1] }), 'temperatura', C.ro) + G(30 + w, w, 12, v.pH, p => s.rota ? 0 : act({ ...s, T: 37, pH: p }), 'pH', C.az);
    },
    dice: s => s.rota ? 'Desnaturalizada: actividad, 0 %' : `Actividad: ${es(act(s) * 100, 0)} %`, pie: 'Curvas orientativas, para una enzima humana.',
    retos: [
      { q: 'Encuentra dónde trabaja mejor la pepsina.', ok: s => s.z === 'pepsina' && act(s) > .95, si: 'A 37 °C y pH 2: el calor del cuerpo y el ácido del estómago.', p: '¿En qué órgano trabaja? Piensa en su pH.' },
      { q: 'Enfríala hasta que se pare y vuelve a calentarla.', pon: s => { s.frio = false; }, ok: s => s.frio && !s.rota && act(s) > .85, si: 'Vuelve a trabajar como antes. El frío la frena, pero no la rompe.', p: 'Baja de 5 °C y vuelve a 37.' },
      { q: 'Caliéntala a 70 °C y vuelve a 37. ¿Se recupera?', ok: s => s.rota && s.T <= 45, si: 'No. El calor deshace su forma, y sin forma no hay centro activo: se ha desnaturalizado. Es lo que le pasa a un huevo al freírlo.', p: 'Sube y luego baja, sin poner una enzima nueva.' }],
  });

  /* ================= Geología y Geografía ================= */
  const borde = s => s.mv === 'rozan' ? ['Falla transformante', 'Se rozan de lado, sin crear ni destruir placa. Hay terremotos y casi ningún volcán, como en San Andrés.'] : s.mv === 'separan' ? s.a === 'o' && s.b === 'o' ? ['Dorsal oceánica', 'Sube magma y nace suelo oceánico nuevo, como en mitad del Atlántico.'] : ['Rift continental', 'El continente se estira y se hunde en medio, como en el este de África. Si sigue, entrará el mar.'] : s.a === 'c' && s.b === 'c' ? ['Cordillera de colisión', 'Ninguna se hunde: se arrugan y se levantan, como el Himalaya.'] : s.a !== s.b ? ['Subducción y cordillera', 'La oceánica, más densa, se mete debajo. En el borde del continente crecen montañas y volcanes, como en los Andes.'] : ['Subducción y arco de islas', 'La más vieja y densa se hunde, y encima salen islas volcánicas, como Japón.'];
  L.placas = el => banco(el, {
    t: 'Dos placas y un borde', s: { a: 'o', b: 'c', mv: 'rozan', t: 60 }, alto: W => W < 480 ? 320 : 400,
    m: [{ o: 'a', t: 'Placa de la izquierda', v: [['o', 'Oceánica'], ['c', 'Continental']] }, { o: 'b', t: 'Placa de la derecha', v: [['o', 'Oceánica'], ['c', 'Continental']] }, { o: 'mv', t: 'Movimiento', v: [['chocan', 'Chocan'], ['separan', 'Se separan'], ['rozan', 'Se rozan']] }, { r: 't', t: 'Millones de años', min: 0, max: 100, f: v => v === 0 ? 'ahora' : v }],
    al: (s, k) => { if (k !== 't') s.t = s.t || 60; },
    pinta: (v, W, H, s) => {
      const p = v.t / 100, mar = H * .34, cx = W / 2, M = '#ffb38a', oc = '#6b7ea8', co = '#c98f5f', go = { o: 26, c: 58 }, y = k => k === 'o' ? mar + 26 : mar - 12, dos = s.a + s.b; let o = re(0, 0, W, H, 0, M, { op: .5 }) + re(0, 0, W, mar, 0, C.ca) + re(0, mar, W, 32, 0, '#4cc3f0', { op: .7 });
      const placa = (x0, x1, k) => re(x0, y(k), x1 - x0, go[k], 6, k === 'o' ? oc : co), volcan = (x, b, h) => poli([[x - h * .8, b], [x - 7, b - h], [x + 7, b - h], [x + h * .8, b]], { fi: '#a8643b' }) + ci(x, b - h - 4, 7, C.ro) + ci(x + 8, b - h - 20, 9, C.ln, { op: .7 }) + ci(x - 2, b - h - 36, 12, C.ln, { op: .5 }), flA = (x, yy, d, c = C.ti) => fl(x - 26 * d, yy, x + 26 * d, yy, c, 5);
      if (s.mv === 'chocan' && dos === 'cc') { const h = 16 + 88 * p, w = 60 + 70 * p; o += placa(-10, cx, 'c') + placa(cx, W + 10, 'c') + poli([[cx - w, y('c') + 4], [cx - w * .6, y('c') - h * .55], [cx - w * .4, y('c') - h * .42], [cx - 8, y('c') - h], [cx + w * .2, y('c') - h * .62], [cx + w * .45, y('c') - h * .8], [cx + w, y('c') + 4], [cx + w * .6, y('c') + go.c + h * .5], [cx - w * .6, y('c') + go.c + h * .5]], { fi: co }) + poli([[cx - 34, y('c') - h * .73], [cx - 8, y('c') - h], [cx + 16, y('c') - h * .78], [cx, y('c') - h * .7]], { fi: '#fff' }) + [0, 1, 2].map(i => via(`M${f1(cx - w * .8)},${f1(y('c') + 16 + i * 14)}Q${f1(cx - w * .3)},${f1(y('c') - h * .4 + i * 16)} ${f1(cx)},${f1(y('c') + 14 + i * 14)}T${f1(cx + w * .8)},${f1(y('c') + 16 + i * 14)}`, { c: '#a8643b', g: 3 })).join(''); }
      else if (s.mv === 'chocan') { const izq = s.a === 'o', d = izq ? 1 : -1, k = izq ? s.b : s.a, l = (W * .2 + W * .28 * p), ang = 38 * R, x0 = cx - 24 * d, yb = y('o'), g = go.o; // la que se hunde viene de la izquierda (d = 1) o de la derecha
        o += poli([[izq ? -10 : W + 10, yb], [x0, yb], [x0 + d * l * Math.cos(ang), yb + l * Math.sin(ang)], [x0 + d * l * Math.cos(ang) - d * g * Math.sin(ang), yb + l * Math.sin(ang) + g * Math.cos(ang)], [x0 - d * g * .5, yb + g], [izq ? -10 : W + 10, yb + g]], { fi: oc }); o += izq ? placa(cx - 6, W + 10, k) : placa(-10, cx + 6, k); const vx = cx + d * W * .19; if (p > .15) o += via(`M${f1(vx)},${f1(yb + l * .55)}L${f1(vx)},${f1(y(k) + 6)}`, { c: C.ro, g: 6, dash: '2 11' }) + volcan(vx, y(k) + 4, (k === 'c' ? 34 : 38) + 34 * p); }
      else if (s.mv === 'separan') { const w = 12 + W * .16 * p, nuevo = dos === 'oo', a0 = cx - w, b0 = cx + w; if (nuevo) o += placa(-10, W + 10, 'o') + poli([[cx - w - 26, y('o') + 3], [cx - 9, y('o') - 15], [cx, y('o') - 4], [cx + 9, y('o') - 15], [cx + w + 26, y('o') + 3]], { fi: oc }) + [1, 2, 3].map(i => li(cx - w * i / 3 - 8, y('o') + 5, cx - w * i / 3 - 8, y('o') + go.o - 4, C.am, 4, { op: 1 - i * .25 }) + li(cx + w * i / 3 + 8, y('o') + 5, cx + w * i / 3 + 8, y('o') + go.o - 4, C.am, 4, { op: 1 - i * .25 })).join(''); else o += placa(-10, a0, s.a) + placa(b0, W + 10, s.b) + poli([[a0 - 2, y(s.a) + 20 + 12 * p], [b0 + 2, y(s.b) + 20 + 12 * p], [b0 + 2, y(s.b) + go[s.b]], [a0 - 2, y(s.a) + go[s.a]]], { fi: co, op: .85 }); o += fl(cx, H - 20, cx, y('o') + go.o + 30, C.ro, 7) + fl(cx, H * .74, cx - W * .16, H * .74, C.ro, 5) + fl(cx, H * .74, cx + W * .16, H * .74, C.ro, 5); }
      else { o += placa(-10, cx - 3, s.a) + placa(cx + 3, W + 10, s.b); const c = [[-54, -10], [-18, 12], [-62, 26], [-30, 40]]; o += c.map(q => ci(cx + 40 + q[0] * .5, mar + 74 + q[1], 5, C.ro)).join('') + tx(cx + 46, mar + 88, W < 370 ? 'terremotos' : 'focos de terremotos', { f: 14, a: 'i' }) + ci(cx - W * .24, y(s.a) - 24, 15, C.ca, { c: C.ti, g: 3 }) + ci(cx - W * .24, y(s.a) - 24, 4, C.ti) + ci(cx + W * .24, y(s.b) - 24, 15, C.ca, { c: C.ti, g: 3 }) + li(cx + W * .24 - 7, y(s.b) - 31, cx + W * .24 + 7, y(s.b) - 17, C.ti, 3) + li(cx + W * .24 + 7, y(s.b) - 31, cx + W * .24 - 7, y(s.b) - 17, C.ti, 3); }
      if (s.mv !== 'rozan') { const d = s.mv === 'chocan' ? 1 : -1, yy = 30; o += flA(W * .16, yy, d) + flA(W * .84, yy, -d); }
      return o + cha(cx, H - 22, borde(s)[0], { W, f: 17, bg: C.ca });
    },
    dice: s => borde(s)[1], pie: 'Las flechas del borde que se rozan salen del papel (punto) y entran en él (aspa).',
    retos: [
      { q: 'Levanta el Himalaya.', ok: s => s.mv === 'chocan' && s.a + s.b === 'cc' && s.t > 40, si: 'Continente contra continente: los dos flotan demasiado para hundirse, así que se pliegan.', p: 'India y Asia son dos continentes.' },
      { q: 'Fabrica los Andes, con sus volcanes.', ok: s => s.mv === 'chocan' && s.a !== s.b && s.t > 30, si: 'La placa oceánica se mete bajo Sudamérica, suelta agua, el manto se funde y salen volcanes.', p: 'Hace falta una placa que se hunda y otra que no.' },
      { q: 'Abre el Atlántico.', ok: s => s.mv === 'separan' && s.a + s.b === 'oo', si: 'Es una dorsal: las rocas del centro son nuevas y, cuanto más lejos, más viejas.', p: 'Suelo oceánico a los dos lados, y que se alejen.' }],
  });

  L.esfuerzo = el => banco(el, {
    t: 'Aprieta o estira las rocas', s: { f: 0, d: 'fria' }, alto: W => W < 480 ? 310 : 380,
    m: [{ r: 'f', t: 'Fuerza', min: -100, max: 100, p: 5, f: v => v === 0 ? 'ninguna' : v > 0 ? `aprieta, ${v}` : `estira, ${-v}` }, { o: 'd', t: 'La roca está', v: [['fria', 'Fría, cerca de la superficie'], ['caliente', 'Caliente, muy abajo']] }],
    arr: { izq: (s, x, y, W) => { s.f = Math.round(lim((x - W * .16) / (W * .11), -1, 1) * 20) * 5; }, der: (s, x, y, W) => { s.f = Math.round(lim((W * .84 - x) / (W * .11), -1, 1) * 20) * 5; } },
    pinta: (v, W, H, s) => {
      const q = v.f / 100, x0 = W * .16 + q * W * .11, x1 = W - x0, w = x1 - x0, y0 = H * .3, g = 25, col = ['#e8c48f', '#c98f5f', '#7fb0a0', '#d9a441', '#8a6f8f'], N = 48, plas = s.d === 'caliente'; let o = '', mu;
      const Y = plas ? u => q > 0 ? -Math.cos((u - .5) * Math.PI * 4) * 40 * q : 0 : null;
      col.forEach((c, i) => {
        if (plas) { const A = [], B = [], gr = u => q < 0 ? 1 + q * .55 * Math.exp(-(((u - .5) / .2) ** 2)) : 1, my = y0 + g * 2.5; for (let j = 0; j <= N; j++) { const u = j / N, e = gr(u); A.push([x0 + w * u, my + (i - 2.5) * g * e + Y(u)]); B.unshift([x0 + w * u, my + (i - 1.5) * g * e + Y(u)]); } o += poli([...A, ...B], { fi: c, c: C.ca, g: 2 }); }
        else if (Math.abs(q) < .04) o += re(x0, y0 + i * g, w, g, 0, c, { c: C.ca, g: 2 });
        else { const sal = 62 * q, xm = W / 2, yy = y0 + i * g, inc = .5, a = sal / 2, X = y => xm + (y - y0 - 60) * inc; // el bloque de la izquierda descansa sobre el plano: baja si se estira, sube si se aprieta
          const ya = yy - a, yb = yy + a, xa = Y => X(Y) - 1; o += poli([[x0, yb], [xa(yb), yb], [xa(yb + g), yb + g], [x0, yb + g]], { fi: c, c: C.ca, g: 2 }) + poli([[xa(ya) + 2, ya], [x1, ya], [x1, ya + g], [xa(ya + g) + 2, ya + g]], { fi: c, c: C.ca, g: 2 }); }
      });
      if (!plas && Math.abs(q) > .1) { const Xf = y => W / 2 + (y - y0 - 60) * .5; o += li(Xf(y0 - 40), y0 - 40, Xf(y0 + g * 5 + 40), y0 + g * 5 + 40, C.ro, 5); }
      mu = Math.abs(q) > .04; const ym = y0 + g * 2.5, d = Math.sign(q) || 1, l = 16 + 40 * Math.abs(q); if (mu) o += q > 0 ? fl(x0 - 26 - l, ym - 44, x0 - 26, ym - 44, C.ro, 7) + fl(x1 + 26 + l, ym - 44, x1 + 26, ym - 44, C.ro, 7) : fl(x0 - 8, ym - 44, x0 - 8 - l, ym - 44, C.ro, 7) + fl(x1 + 8, ym - 44, x1 + 8 + l, ym - 44, C.ro, 7);
      return o + asa('izq', x0 - 4, ym) + asa('der', x1 + 4, ym) + cha(W / 2, H - 24, !mu ? 'Sin deformar' : plas ? q > 0 ? 'Pliegues' : 'Se adelgaza en el centro' : q > 0 ? 'Falla inversa' : 'Falla normal', { W, f: 18, bg: mu ? C.am : C.ca });
    },
    dice: s => Math.abs(s.f) < 5 ? 'Agarra los lados y muévelos' : s.d === 'caliente' ? s.f > 0 ? 'Hacia arriba, anticlinal; hacia abajo, sinclinal' : 'Fluye sin romperse, como el chicle' : s.f > 0 ? 'Un bloque sube por encima del otro' : 'Un bloque resbala hacia abajo por el plano de falla',
    retos: [
      { q: 'Haz un pliegue.', ok: s => s.d === 'caliente' && s.f >= 40, si: 'Caliente y apretada, la roca se dobla sin romperse: comportamiento plástico.', p: 'Si la roca se rompe, no hay pliegue. ¿Dónde está más blanda?' },
      { q: 'Haz una falla normal.', ok: s => s.d === 'fria' && s.f <= -40, si: 'Al estirar una roca frágil, se parte y un bloque baja. Es lo que pasa donde la corteza se separa.', p: 'Normal es la que sale al estirar.' },
      { q: 'Haz una falla inversa.', ok: s => s.d === 'fria' && s.f >= 40, si: 'Al apretar, el bloque que está encima del plano sube. Pasa donde chocan las placas.', p: 'Lo contrario de estirar.' }],
  });

  const alt = (x, y) => 120 + 760 * Math.exp(-(((x - .3) / .17) ** 2 + ((y - .36) / .2) ** 2)) + 560 * Math.exp(-(((x - .72) / .2) ** 2 + ((y - .62) / .17) ** 2)) + 60 * Math.sin(x * 5 + y * 3); let CUR = {};
  const curvas = (W, h) => { // cuadrículas que marchan: una línea por cota
    const k = W + 'x' + h; if (CUR[k]) return CUR[k]; const n = 56, m = Math.round(56 * h / W), Z = []; for (let j = 0; j <= m; j++) { Z.push([]); for (let i = 0; i <= n; i++) Z[j].push(alt(i / n, j / m)); } let o = '';
    for (let c = 200; c < 900; c += 100) { let d = ''; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const P = [], q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]]; for (let e = 0; e < 4; e++) { const [a, b] = q[e], [a2, b2] = q[(e + 1) % 4], z = Z[b][a], z2 = Z[b2][a2]; if ((z < c) !== (z2 < c)) { const t = (c - z) / (z2 - z); P.push([(a + (a2 - a) * t) * W / n, (b + (b2 - b) * t) * h / m]); } } for (let e = 0; e + 1 < P.length; e += 2) d += `M${f1(P[e][0])},${f1(P[e][1])}L${f1(P[e + 1][0])},${f1(P[e + 1][1])}`; } o += via(d, { c: '#a8643b', g: c === 500 ? 3.4 : 1.7 }); }
    CUR = { [k]: o }; return o;
  };
  const cota = s => Array.from({ length: 61 }, (_, i) => { const t = i / 60; return alt(mez(s.ax, s.bx, t), mez(s.ay, s.by, t)); });
  L.perfil = el => banco(el, {
    t: 'Del mapa al perfil', s: { ax: .1, ay: .85, bx: .5, by: .92 }, alto: W => W < 480 ? 400 : 440,
    m: [{ r: 'ax', t: 'A, de izquierda a derecha', min: .04, max: .96, p: .01, f: v => es(v * 5, 1) + ' km' }, { r: 'ay', t: 'A, de arriba abajo', min: .05, max: .95, p: .01, f: v => es(v * 3, 1) + ' km' }, { r: 'bx', t: 'B, de izquierda a derecha', min: .04, max: .96, p: .01, f: v => es(v * 5, 1) + ' km' }, { r: 'by', t: 'B, de arriba abajo', min: .05, max: .95, p: .01, f: v => es(v * 3, 1) + ' km' }],
    arr: { A: (s, x, y, W, H) => { s.ax = lim(Math.round(x / W * 100) / 100, .04, .96); s.ay = lim(Math.round(y / (H * .58) * 100) / 100, .05, .95); }, B: (s, x, y, W, H) => { s.bx = lim(Math.round(x / W * 100) / 100, .04, .96); s.by = lim(Math.round(y / (H * .58) * 100) / 100, .05, .95); } },
    pinta: (v, W, H) => {
      const h = Math.round(H * .58), Z = cota(v), g0 = h + 26, gh = H - g0 - 24, X = i => 40 + (W - 54) * i / 60, Y = z => g0 + gh - (z / 900) * gh, x1 = v.ax * W, y1 = v.ay * h, x2 = v.bx * W, y2 = v.by * h;
      return re(0, 0, W, h, 0, '#dcebc4') + curvas(W, h) + cha(.3 * W, .36 * h, '880', { f: 14, c: '#6b3d20', bg: '#dcebc4' }) + cha(.72 * W, .62 * h, '690', { f: 14, c: '#6b3d20', bg: '#dcebc4' }) + li(x1, y1, x2, y2, C.ro, 5) + asa('A', x1, y1, C.az) + asa('B', x2, y2, C.az) + tx(x1, y1 - 28, 'A', { b: 800, f: 19, c: '#1b1b1f' }) + tx(x2, y2 - 28, 'B', { b: 800, f: 19, c: '#1b1b1f' })
        + [0, 300, 600, 900].map(z => li(40, Y(z), W - 14, Y(z), C.l1, z ? 1.5 : 3) + tx(34, Y(z), z, { f: 13, a: 'd', c: C.t2 })).join('') + poli([[X(0), Y(0)], ...Z.map((z, i) => [X(i), Y(z)]), [X(60), Y(0)]], { fi: '#c98f5f' }) + tx(X(0) + 2, H - 10, 'A', { b: 800, a: 'i' }) + tx(X(60), H - 10, 'B', { b: 800, a: 'd' });
    },
    dice: s => { const Z = cota(s), d = Math.hypot((s.bx - s.ax) * 5, (s.by - s.ay) * 3); return `De ${es(Math.round(Z[0] / 10) * 10, 0)} m a ${es(Math.round(Z[60] / 10) * 10, 0)} m, en ${es(d)} km<br>Pendiente media: ${es(Math.abs(Z[60] - Z[0]) / Math.max(d, .05) / 10, 0)} %`; }, pie: 'Terreno inventado. Cada línea une puntos a la misma altura, de 100 en 100 metros.',
    retos: [
      { q: 'Traza un corte que pase por las dos cumbres.', ok: s => { const Z = cota(s), P = Z.filter((z, i) => i > 0 && i < 60 && z > Z[i - 1] && z >= Z[i + 1]); return P.length >= 2 && Math.max(...P) > 820 && P.filter(z => z > 630).length >= 2; }, si: 'Dos cimas y un collado en medio. En el mapa, las cimas son los círculos cerrados más pequeños.', p: 'Pon A a un lado de la cumbre de 880 y B más allá de la de 690.' },
      { q: 'Busca la subida más dura: más del 45 % de pendiente media.', ok: s => { const Z = cota(s), d = Math.hypot((s.bx - s.ax) * 5, (s.by - s.ay) * 3); return d > .3 && Math.abs(Z[60] - Z[0]) / d / 10 > 45; }, si: 'Líneas muy juntas, pendiente fuerte: subes mucho en muy poca distancia.', p: 'Busca dónde se aprietan las curvas y crúzalas de frente.' },
      { q: 'Anda más de un kilómetro casi en llano.', ok: s => { const Z = cota(s); return Math.hypot((s.bx - s.ax) * 5, (s.by - s.ay) * 3) > 1 && Math.max(...Z) - Math.min(...Z) < 60; }, si: 'Si sigues una curva de nivel o vas donde están muy separadas, no subes ni bajas.', p: 'Los bordes del mapa, lejos de las dos cumbres.' }],
  });

  /* ================= Tecnología ================= */
  L.viga = el => banco(el, {
    t: 'Una carga que pasea por una viga', s: { x: 1.5, P: 10 }, alto: W => W < 480 ? 400 : 430,
    m: [{ r: 'x', t: 'Dónde está la carga', min: 0, max: 6, p: .1, f: v => es(v) + ' m' }, { r: 'P', t: 'Cuánto pesa', min: 4, max: 20, f: v => v + ' kN' }], arr: { P: (s, x, y, W) => { s.x = Math.round(lim((x - 30) / (W - 60)) * 60) / 10; } },
    pinta: (v, W, H, s) => {
      const X = x => 30 + (W - 60) * x / 6, a = v.x, Ra = v.P * (6 - a) / 6, Rb = v.P * a / 6, M = v.P * a * (6 - a) / 6, y = H * .25, fe = M / 30 * 26, k = 2.6; let o = via(`M${X(0)},${y}Q${X(3)},${f1(y + fe * 1.6)} ${X(6)},${y}`, { c: C.ti, g: 13 });
      const ap = x => poli([[x, y + 8], [x - 15, y + 32], [x + 15, y + 32]], { fi: C.ln }), px = X(a), py = y + fe * .8 * (1 - ((a - 3) / 3) ** 2) - 8;
      o += ap(X(0)) + ap(X(6)) + re(px - 24, py - 40 - v.P, 48, 32 + v.P, 7, C.k) + asa('P', px, py - 24 - v.P / 2) + fl(X(0), y + 44 + Ra * k + 12, X(0), y + 40, C.ve, 6) + fl(X(6), y + 44 + Rb * k + 12, X(6), y + 40, C.ve, 6) + cha(X(0) + 34, y + 62, es(Ra) + ' kN', { W, f: 14 }) + cha(X(6) - 34, y + 62, es(Rb) + ' kN', { W, f: 14 });
      const y1 = H * .59, q = H * .08, V = z => y1 - z / 20 * q * 1.4; o += poli([[X(0), y1], [X(0), V(Ra)], [px, V(Ra)], [px, V(-Rb)], [X(6), V(-Rb)], [X(6), y1]], { fi: C.ce, op: .85 }) + li(X(0), y1, X(6), y1, C.ti, 2) + tx(X(3), y1 - q * 1.4 - 14, 'Esfuerzo cortante', { f: 14, c: C.t2 });
      const y2 = H * .76, hm = H * .2 * M / 30; o += poli([[X(0), y2], [px, y2 + hm], [X(6), y2]], { fi: C.na, op: .9 }) + li(X(0), y2, X(6), y2, C.ti, 2) + tx(X(3), y2 - 12, 'Momento flector', { f: 14, c: C.t2 }) + cha(px, y2 + hm + 16, es(M) + ' kN·m', { W, f: 14 }); return o;
    },
    dice: s => `Izquierda: ${es(s.P)}·(6 − ${es(s.x)}) / 6 = ${es(s.P * (6 - s.x) / 6)}\u00a0kN<br>Derecha: ${es(s.P)}·${es(s.x)} / 6 = ${es(s.P * s.x / 6)}\u00a0kN`,
    retos: [
      { q: 'Haz que el apoyo derecho lleve tres cuartas partes del peso.', ok: s => Math.abs(s.x / 6 - .75) < .02, si: 'A 4,5 m de 6. Cada apoyo carga más cuanto más cerca tiene el peso.', p: 'Tres cuartas partes del peso, a tres cuartas partes del camino.' },
      { q: 'Con 10 kN, busca el momento flector más grande.', pon: s => { s.P = 10; }, ok: s => s.P === 10 && Math.abs(s.x - 3) < .11, si: 'En el centro: P·L/4 = 15 kN·m. Por eso las vigas se parten por la mitad.', p: 'Mira cuándo se dobla más.' },
      { q: 'Con 20 kN, que el flector no pase de 15 kN·m.', pon: s => { s.P = 20; }, ok: s => s.P === 20 && s.x > 0 && s.x < 6 && 20 * s.x * (6 - s.x) / 6 <= 15, si: 'El doble de peso con el mismo flector: basta con acercarlo a un apoyo.', p: 'Lleva la carga hacia un extremo, sin llegar.' }],
  });

  const PU = { AND: (a, b) => a & b, OR: (a, b) => a | b, XOR: (a, b) => a ^ b, NAND: (a, b) => 1 - (a & b), NOR: (a, b) => 1 - (a | b) }, sal = (s, a, b, c) => PU[s.g2](PU[s.g1](a, b), c), tabla = s => [0, 1, 2, 3, 4, 5, 6, 7].map(i => sal(s, i >> 2 & 1, i >> 1 & 1, i & 1)).join('');
  L.puertas = el => banco(el, {
    t: 'Dos puertas y una lámpara', s: { a: 0, b: 0, c: 0, g1: 'OR', g2: 'AND' }, seco: ['a', 'b', 'c'], alto: W => W < 480 ? 400 : 420,
    m: [{ o: 'g1', t: 'Primera puerta', v: Object.keys(PU).map(k => [k, k]) }, { o: 'g2', t: 'Segunda puerta', v: Object.keys(PU).map(k => [k, k]) }], toca: (s, k) => { if (k in s) s[k] = 1 - s[k]; else [s.a, s.b, s.c] = [+k[1], +k[2], +k[3]]; },
    pinta: (v, W, H, s) => {
      const e = Math.min(1, W / 520), Y = [46, 118, 196], x0 = 34, xg = W * .42, xh = W * .68, xl = W - 44, m = PU[s.g1](s.a, s.b), z = sal(s, s.a, s.b, s.c), col = b => b ? C.am : C.ln, y1 = 82, y2 = 150; let o = '';
      const h = (P, b) => via('M' + P.map(p => p.join(',')).join('L'), { c: col(b), g: 6 }), pu = (x, y, t) => re(x - 46 * e, y - 30, 92 * e, 60, 18, C.k) + tx(x, y, t, { f: 18 * Math.max(.85, e), b: 800, c: C.kt });
      o += h([[x0 + 24, Y[0]], [xg - 70 * e, Y[0]], [xg - 70 * e, y1 - 12], [xg - 40 * e, y1 - 12]], s.a) + h([[x0 + 24, Y[1]], [xg - 70 * e, Y[1]], [xg - 70 * e, y1 + 12], [xg - 40 * e, y1 + 12]], s.b) + h([[xg + 40 * e, y1], [xh - 62 * e, y1], [xh - 62 * e, y2 - 12], [xh - 40 * e, y2 - 12]], m) + h([[x0 + 24, Y[2]], [xh - 62 * e, Y[2]], [xh - 62 * e, y2 + 12], [xh - 40 * e, y2 + 12]], s.c) + h([[xh + 40 * e, y2], [xl - 14, y2]], z) + pu(xg, y1, s.g1) + pu(xh, y2, s.g2);
      o += (z ? ci(xl, y2, 42, C.am, { op: .35 }) : '') + ci(xl, y2, 24, z ? C.am : C.su, { c: C.ti, g: 4 }) + li(xl - 8, y2 + 6, xl - 3, y2 - 6, C.no, 3) + li(xl - 3, y2 - 6, xl + 3, y2 + 6, C.no, 3) + li(xl + 3, y2 + 6, xl + 8, y2 - 6, C.no, 3);
      ['a', 'b', 'c'].forEach((k, i) => { const on = s[k]; o += tac(k, re(x0 - 28, Y[i] - 20, 60, 40, 20, on ? C.am : C.su, { c: C.ti, g: 3 }) + ci(x0 + (on ? 12 : -8), Y[i], 13, on ? '#1b1b1f' : C.t2) + tx(x0 + 2, Y[i] - 32, k.toUpperCase(), { b: 800, f: 15 }), 'Entrada ' + k.toUpperCase(), on); });
      const tw = Math.min(W - 16, 460), tx0 = (W - tw) / 2, cw = tw / 8, y = 252, fila = s.a * 4 + s.b * 2 + s.c; ['A', 'B', 'C', 'Luz'].forEach((t, j) => { if (tx0 > 30) o += tx(tx0 - 8, y + 12 + j * 32, t, { a: 'd', f: 14, c: C.t2 }); });
      for (let i = 0; i < 8; i++) { const b = [i >> 2 & 1, i >> 1 & 1, i & 1], r = sal(s, ...b), x = tx0 + i * cw; o += tac('f' + b.join(''), re(x + 2, y - 6, cw - 4, 132, 10, i === fila ? C.t : C.su, i === fila ? { c: C.k, g: 3 } : {}) + b.map((q, j) => tx(x + cw / 2, y + 12 + j * 32, q, { f: 16, c: q ? C.ti : C.t2, b: q ? 800 : 500 })).join('') + (r ? ci(x + cw / 2, y + 108, 13, C.am) : '') + tx(x + cw / 2, y + 108, r, { b: 800, c: r ? '#1b1b1f' : C.t2 }), `A ${b[0]}, B ${b[1]}, C ${b[2]}: luz ${r}`); } return o;
    },
    dice: s => `Luz = (A ${s.g1} B) ${s.g2} C = ${sal(s, s.a, s.b, s.c)}`, pie: 'Toca los interruptores o una columna de la tabla.',
    retos: [
      { q: 'Haz que la luz se encienda solo con los tres interruptores puestos.', ok: s => tabla(s) === '00000001', si: 'Dos AND seguidas: A·B·C. En la tabla queda un único 1, el último.', p: 'La tabla de abajo tiene que acabar con un solo 1.' },
      { q: 'Ahora, que se encienda si A y B son distintos y C está puesto.', ok: s => tabla(s) === '00010100', si: 'XOR detecta la diferencia y AND exige C. Es la alarma que salta si dos sensores no están de acuerdo.', p: 'Hay una puerta que da 1 solo cuando sus entradas no coinciden.' },
      { q: 'Enciende la luz con los tres interruptores apagados.', ok: s => !s.a && !s.b && !s.c && sal(s, 0, 0, 0) === 1, si: 'Una puerta negada, NAND o NOR, da 1 cuando no le llega nada.', p: 'Prueba las que empiezan por N.' }],
  });

  /* ================= Ciencias Generales ================= */
  const fase = a => { a = (a + 360) % 360; return a < 12 || a > 348 ? 'Luna nueva' : Math.abs(a - 90) < 12 ? 'Cuarto creciente' : Math.abs(a - 180) < 12 ? 'Luna llena' : Math.abs(a - 270) < 12 ? 'Cuarto menguante' : a < 90 ? 'Creciente' : a < 180 ? 'Gibosa creciente' : a < 270 ? 'Gibosa menguante' : 'Menguante'; };
  L.luna = el => banco(el, {
    t: 'Mueve la Luna y mira al cielo', s: { a: 40, on: false }, seco: ['a'], alto: W => W < 480 ? 400 : 420,
    m: [{ r: 'a', t: 'Días desde la luna nueva', min: 0, max: 359, f: v => es(v / 360 * 29.5) }, { i: 'on', t: 'Que pase el mes' }], cada: (dt, s) => { if (!s.on) return false; s.a = (s.a + dt * 36) % 360; },
    arr: { luna: (s, x, y, W, H) => { s.on = false; const p = W < 480 ? [W * .5, H * .3] : [W * .4, H * .5]; s.a = Math.round((Math.atan2(y - p[1], -(x - p[0])) / R + 360) % 360); } },
    pinta: (v, W, H, s) => {
      const es_ = W < 480, cx = es_ ? W * .5 : W * .4, cy = es_ ? H * .3 : H * .5, r = es_ ? Math.min(W * .3, H * .22) : Math.min(W * .25, H * .37), a = s.a * R, x = cx - r * Math.cos(a), y = cy + r * Math.sin(a), rl = 19, semi = (X, Y, q, d) => via(`M${f1(X)},${f1(Y - q)}A${q},${q} 0 0 ${d} ${f1(X)},${f1(Y + q)}Z`, { fi: '#fff7dc' });
      let o = re(0, 0, W, H, 0, '#12142b') + rango(36, i => ci(azar(i) * W, azar(i + 60) * H, 1 + azar(i + 5), '#fff', { op: .5 })) + ci(-34, cy, 78, C.am) + [-60, -20, 20, 60].map(d => fl(54, cy + d, 84, cy + d, C.am, 4)).join('') + ci(cx, cy, r, 'none', { c: '#5b608f', g: 2 }) + li(cx, cy, x, y, '#8f94c4', 2, { dash: '3 7' });
      o += ci(cx, cy, 25, '#1c4f8f') + via(`M${cx},${cy - 25}A25,25 0 0 0 ${cx},${cy + 25}Z`, { fi: '#4cc3f0' }) + `<g data-a="luna" class="asa">${ci(x, y, 32, 'transparent')}${ci(x, y, rl, '#50546f', { c: '#fff', g: 2 })}${semi(x, y, rl - 1, 0)}</g>`;
      // lo que se ve desde el hemisferio norte: creciendo, luz a la derecha
      const X = es_ ? W * .5 : W * .82, Y = es_ ? H * .765 : H * .46, q = es_ ? 50 : Math.min(74, W * .12), k = Math.cos(a), cre = s.a < 180, w = Math.abs(k) * q, lado = cre ? 1 : 0; o += ci(X, Y, q, '#2a2e4f') + via(`M${f1(X)},${f1(Y - q)}A${q},${q} 0 0 ${lado} ${f1(X)},${f1(Y + q)}A${f1(Math.max(.1, w))},${q} 0 0 ${k > 0 ? 1 - lado : lado} ${f1(X)},${f1(Y - q)}Z`, { fi: '#fff7dc' }) + tx(X, Y + q + 24, fase(s.a), { c: '#fff', f: 18, b: 700 }) + tx(X, Y - q - 20, 'Desde España se ve así', { c: '#c5c8ea', f: 14 }); return o;
    },
    dice: s => `Se ve iluminado el ${es((1 - Math.cos(s.a * R)) / 2 * 100, 0)} %`, pie: 'Los tamaños y las distancias no están a escala.',
    retos: [
      { q: 'Consigue luna llena.', ok: s => !s.on && Math.abs(s.a - 180) < 10, si: 'La Tierra queda en medio: vemos entera la cara que el Sol ilumina. No hay eclipse cada mes porque su órbita está algo inclinada.', p: 'Pon la Luna al otro lado de la Tierra.' },
      { q: 'Coloca la Luna donde puede haber un eclipse de Sol.', ok: s => !s.on && (s.a < 9 || s.a > 351), si: 'Luna nueva: está entre el Sol y la Tierra, y nos enseña su cara a oscuras.', p: 'Para taparnos el Sol, tiene que estar delante.' },
      { q: 'Busca el cuarto creciente.', ok: s => !s.on && Math.abs(s.a - 90) < 10, si: 'Media luna con la luz a la derecha, con forma de D. En España, la D crece y la C mengua.', p: 'Un cuarto de vuelta después de la luna nueva.' }],
  });

  const cir = s => { const n = s.x + s.y + s.z, R_ = 6; if (s.t === 'serie') { const ok = n === 3, I = ok ? 6 / (R_ * 3) : 0; return { I, b: [I, I, I], R: ok ? 18 : null }; } return { I: n, b: [s.x, s.y, s.z], R: n ? R_ / n : null }; };
  L.circuito = el => banco(el, {
    t: 'Tres bombillas y una pila', s: { t: 'serie', x: 1, y: 1, z: 1 }, seco: ['x', 'y', 'z'], alto: W => W < 480 ? 320 : 380,
    m: [{ o: 't', t: 'Montaje', v: [['serie', 'En serie, en fila'], ['paralelo', 'En paralelo, cada una por su lado']] }], toca: (s, k) => { s[k] = 1 - s[k]; },
    pinta: (v, W, H, s) => {
      const q = cir(s), c = q.I ? C.am : C.ln, g = 6, x0 = W * .1, x1 = W * .9, y0 = H * .22, y1 = H * .82, K = ['x', 'y', 'z']; let o = '';
      const bom = (x, y, i) => { const on = s[K[i]], b = q.b[i]; return tac(K[i], ci(x, y, 40, 'transparent') + (b ? ci(x, y, 24 + 26 * b, C.am, { op: .3 }) : '') + (on ? ci(x, y, 22, b ? C.am : C.su, { c: C.ti, g: 4 }) + via(`M${f1(x - 9)},${f1(y + 7)}l6,-14l6,14l6,-14`, { c: C.no, g: 3 }) : ci(x, y - 40, 22, C.su, { c: C.ti, g: 4 }) + ci(x - 13, y, 5, C.ti) + ci(x + 13, y, 5, C.ti)), `Bombilla ${i + 1}`, on); };
      const pila = re(W / 2 - 46, y1 - 20, 92, 40, 9, C.k) + re(W / 2 + 46, y1 - 9, 8, 18, 3, C.k) + tx(W / 2, y1, '6 V', { c: C.kt, b: 800, f: 17 });
      if (s.t === 'serie') { const X = [.27, .5, .73].map(f => W * f); o += via(`M${W / 2 - 40},${y1}H${x0}V${y0 + 30}H${X[0] - 14}M${X[0] + 14},${y0 + 30}H${X[1] - 14}M${X[1] + 14},${y0 + 30}H${X[2] - 14}M${X[2] + 14},${y0 + 30}H${x1}V${y1}H${W / 2 + 40}`, { c, g }) + X.map((x, i) => bom(x, y0 + 30, i)).join(''); }
      else { const Y = [.16, .38, .6].map(f => H * f); o += via(`M${W / 2 - 40},${y1}H${x0}V${Y[0]}M${x1},${Y[0]}V${y1}H${W / 2 + 40}`, { c, g }) + Y.map((y, i) => via(`M${x0},${y}H${W / 2 - 14}M${W / 2 + 14},${y}H${x1}`, { c: q.b[i] ? C.am : C.ln, g })).join('') + Y.map((y, i) => bom(W / 2, y, i)).join(''); }
      return o + pila;
    },
    dice: s => { const q = cir(s); return `Corriente de la pila: ${es(q.I, 2)} A<br>${q.R ? `Resistencia total: ${es(q.R, 1)} Ω` : 'Circuito abierto: no pasa nada'}`; }, pie: 'Cada bombilla tiene 6 Ω. Tócala para aflojarla.',
    retos: [
      { q: 'En serie, afloja una sola bombilla.', ok: s => s.t === 'serie' && s.x + s.y + s.z === 2, si: 'Se apagan las tres: en serie solo hay un camino, y lo has cortado.', p: 'Toca una bombilla.' },
      { q: 'Haz que se apague una y las otras sigan igual.', ok: s => s.t === 'paralelo' && s.x + s.y + s.z === 2, si: 'En paralelo cada una tiene su camino. Así están conectadas las de tu casa.', p: 'Cambia el montaje antes de aflojar.' },
      { q: 'Consigue la mayor corriente posible.', ok: s => s.t === 'paralelo' && s.x + s.y + s.z === 3, si: 'Tres caminos: 3 A, nueve veces más que en serie. Brillan más, y la pila se gasta antes.', p: 'Cuantos más caminos, más corriente.' }],
  });

  /* ================= Dibujo Técnico ================= */
  const con = b => b > 88 ? 'Circunferencia' : b > 31.5 ? 'Elipse' : b >= 28.5 ? 'Parábola' : 'Hipérbola';
  L.cono = el => banco(el, {
    t: 'Corta un cono', s: { b: 62, g: 20 }, alto: W => W < 480 ? 400 : 420,
    m: [{ r: 'b', t: 'Ángulo del plano con el eje', min: 5, max: 90, f: v => v + '°' }, { r: 'g', t: 'Dar la vuelta al cono', min: -80, max: 80, f: v => v + '°' }],
    arr: { pl: (s, x, y, W, H) => { const c = W < 480 ? [W / 2, H * .29] : [W * .3, H / 2]; s.b = Math.round(lim(90 - Math.abs(Math.atan2(y - c[1], x - c[0]) / R), 5, 90)); if (Math.abs(s.b - 30) < 2) s.b = 30; } },
    pinta: (v, W, H, s) => {
      const es_ = W < 480, cx = es_ ? W / 2 : W * .3, cy = es_ ? H * .29 : H / 2, h = es_ ? H * .24 : H * .38, al = 30 * R, ta = Math.tan(al), m = 1 / Math.tan(v.b * R), inc = .32, G = v.g * R, pr = (x, y, z) => { const X = x * Math.cos(G) + y * Math.sin(G), Y = -x * Math.sin(G) + y * Math.cos(G); return [cx + X * h, cy - z * h + Y * h * inc]; }, z0 = v.b < 31 ? .34 : .44, ani = z => Array.from({ length: 49 }, (_, i) => pr(z * ta * Math.cos(i * 7.5 * R), z * ta * Math.sin(i * 7.5 * R), z)); let o = '';
      [1, -1].forEach(z => { o += poli([[cx, cy], [cx - ta * h, cy - z * h], ...(z > 0 ? [] : []), [cx + ta * h, cy - z * h]], { fi: C.t }) + poli(ani(z), { fi: z > 0 ? C.su : C.t, c: C.ln, g: 2.5 }) + li(cx, cy, cx - ta * h, cy - z * h, C.ln, 2.5) + li(cx, cy, cx + ta * h, cy - z * h, C.ln, 2.5); });
      // el plano z = z0 + m·x (m = cotangente) y su corte: z = z0 / (1 − m·tg α·cos θ)
      const l = Math.min(.8, .86 / Math.hypot(1, m)), P = [[-l, -.6], [l, -.6], [l, .6], [-l, .6]].map(([x, y]) => pr(x, y, z0 + m * x)); o += poli(P, { fi: C.ce, op: .38 }) + poli(P, { c: C.ce, g: 2.5 }); let T = [], S = [];
      for (let i = 0; i <= 240; i++) { const t = i * 1.5 * R, d = 1 - m * ta * Math.cos(t), z = z0 / d; if (Math.abs(d) < .02 || Math.abs(z) > 1) { if (T.length > 1) S.push(T); T = []; continue; } T.push(pr(z * ta * Math.cos(t), z * ta * Math.sin(t), z)); } if (T.length > 1) S.push(T); o += S.map(t => poli(t, { c: C.ro, g: 6, abre: 1 })).join('');
      const am = pr(l * .92, 0, z0 + m * l * .92); o += asa('pl', am[0], am[1]);
      // la sección, de frente: r = p / (1 − e·cos θ)
      const X = es_ ? W / 2 : W * .78, Y = es_ ? H * .745 : H * .47, q = es_ ? H * .12 : Math.min(H * .28, W * .17), e = v.b > 88 ? 0 : Math.cos(v.b * R) / Math.cos(al), U = [[]]; for (let i = 0; i <= 360; i += 2) { const t = i * R, d = 1 - e * Math.cos(t); if (Math.abs(d) < .03) { U.push([]); continue; } const r = (e < .96 ? q * (1 - e * e) : q * .5) / d, x = e < .96 ? r * Math.cos(t) - q * e : r * Math.cos(t) - q * .35, y = r * Math.sin(t); if (Math.abs(x) > q * 1.15 || Math.abs(y) > q * 1.1) { U.push([]); continue; } U[U.length - 1].push([X + x, Y + y]); }
      return o + U.filter(u => u.length > 1).map(u => poli(u, { c: C.ro, g: 6, abre: 1 })).join('') + tx(X, Y + q + 26, con(s.b), { f: 20, b: 800 }) + (es_ ? '' : tx(X, Y - q - 26, 'El corte, visto de frente', { f: 14, c: C.t2 }));
    },
    dice: s => `Plano: ${s.b}°. Generatrices del cono: 30°.<br>${con(s.b)}`,
    retos: [
      { q: 'Corta el cono en una circunferencia.', ok: s => s.b > 88, si: 'Con el plano perpendicular al eje. En cuanto lo inclinas un poco, ya es una elipse.', p: 'El eje es vertical: pon el plano horizontal.' },
      { q: 'Consigue una parábola.', ok: s => s.b >= 29 && s.b <= 31, si: 'Solo sale con un ángulo exacto: el plano, paralelo a una generatriz. Un grado más o menos y se pierde.', p: 'El plano tiene que ir paralelo al borde del cono, que está a 30°.' },
      { q: 'Haz que el plano corte los dos lados del cono.', ok: s => s.b < 27, si: 'Una hipérbola, con sus dos ramas: el plano está más tieso que las generatrices.', p: 'Sigue poniéndolo de pie.' }],
  });

  /* ================= Empresa ================= */
  const bal = s => { const exi = 25 - s.v, cli = 10 - s.c, din = 5 + s.v + s.c, pc = 65 - s.l; return { exi, cli, din, ac: 40, pc, pnc: s.l, pn: 35, fm: 40 - pc, liq: 40 / pc, tes: (cli + din) / pc }; };
  L.fondo = el => banco(el, {
    t: 'Una empresa que no llega a fin de mes', s: { l: 5, v: 0, c: 0 }, alto: W => W < 480 ? 360 : 420,
    m: [{ r: 'l', t: 'Deuda que pasas a largo plazo', min: 5, max: 50, f: v => v + ' mil €' }, { r: 'v', t: 'Existencias que vendes', min: 0, max: 25, f: v => v + ' mil €' }, { r: 'c', t: 'Facturas que cobras a clientes', min: 0, max: 10, f: v => v + ' mil €' }],
    pinta: (v, W, H, s) => {
      const b = bal(v), g = 14, w = (W - 28 - g) / 2, y0 = 34, h = H - y0 - 12, k = h / 100; let o = tx(14 + w / 2, 14, 'Lo que tiene', { f: 15, c: C.t2 }) + tx(14 + w + g + w / 2, 14, 'De dónde sale', { f: 15, c: C.t2 });
      const col = (x, L_) => { let y = y0; return L_.map(([t, q, c, bl]) => { const a = q * k, z = q > .3 ? re(x, y + 1, w, Math.max(0, a - 2), 8, c) + (a > 19 ? tx(x + 10, y + a / 2, t, { a: 'i', f: W < 480 ? 14 : 16, c: bl ? '#fff' : '#1b1b1f' }) + tx(x + w - 10, y + a / 2, es(q, 0), { a: 'd', f: 16, b: 800, c: bl ? '#fff' : '#1b1b1f' }) : '') : ''; y += a; return z; }).join(''); };
      o += col(14, [['Local y máquinas', 60, C.az, 1], ['Existencias', b.exi, C.na], ['Clientes', b.cli, C.am], ['Dinero', b.din, C.lm]]) + col(14 + w + g, [['Capital propio', 35, C.ve, 1], ['Deuda a largo', b.pnc, C.li], [W < 480 ? 'Deuda ya' : 'Deuda a corto', b.pc, C.ro]]);
      const ya = y0 + 60 * k, yb = y0 + (35 + b.pnc) * k, x = 14 + w + g / 2, ok = b.fm >= 0; return o + li(x, ya, x, yb, C.ti, 8) + li(14 + w - 12, ya, x + 12, ya, C.ti, 4) + li(x - 12, yb, x + g / 2 + 12, yb, C.ti, 4) + cha(x, (ya + yb) / 2, (ok ? '+' : '−') + es(Math.abs(b.fm), 0), { bg: ok ? C.bien || '#c9efdd' : '#ffd9d1', f: 17 });
    },
    dice: s => { const b = bal(s); return `Fondo de maniobra: 40 − ${b.pc} = ${es(b.fm, 0)}<br>Liquidez: ${es(b.liq, 2)} · Tesorería: ${es(b.tes, 2)}`; }, pie: 'Empresa inventada, en miles de euros. Cada mando cambia algo de sitio: el total siempre es 100.',
    retos: [
      { q: 'Lo que debe pronto es más de lo que cobrará pronto. Dale la vuelta.', ok: s => bal(s).fm > 0, si: 'Fondo de maniobra positivo: parte de lo que usa cada día se paga con dinero que no corre prisa. Fíjate: vender existencias no lo cambia.', p: 'Vender o cobrar solo cambia el color del activo. Mira el otro lado.' },
      { q: 'Haz que pueda pagar sus deudas a corto sin vender una caja más: tesorería de 1 o más.', ok: s => bal(s).tes >= 1, si: 'La tesorería solo cuenta dinero y clientes, no lo que está en el almacén.', p: 'Vende existencias o pasa más deuda a largo.' },
      { q: 'Liquidez entre 1,5 y 2, con menos de 15 de dinero parado.', ok: s => { const b = bal(s); return b.liq >= 1.5 && b.liq <= 2 && b.din < 15; }, si: 'Es la zona que los libros dan como sana: paga sin apuros y no deja dinero dormido. Es orientativo: depende del sector.', p: 'Liquidez es 40 entre la deuda a corto. ¿Cuánta puede tener?' }],
  });
})();
