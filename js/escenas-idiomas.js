/* Escenas para los idiomas modernos. Los pasos van separados por « | »; dentro de un paso, las órdenes por « & »; con «:: texto» llevan nota. Un «! » delante borra lo anterior.
   verbal    Past ; Now ; Future | h -60 rojo I saw it :: fecha cerrada | d -80 azul I have lived here | …
             línea del tiempo con «ahora» en el centro; las posiciones van de -100 (pasado) a 100 (futuro)
             h x color texto (un hecho: punto) · b x1 x2 color texto (algo que dura) · d x color texto (desde x hasta ahora) · r x1 x2 n color texto (n veces)
             f x color texto (de ahora hacia x) · a x1 x2 color texto (salto de x1 a x2) · p x color texto (irreal: círculo hueco) · v x color texto (una raya: el límite) */
(function () {
  'use strict';
  const { T, C, E, parte, lim, mez, OSC, notas, pasos, pon, TONO, NOTA } = ESC, f1 = x => x.toFixed(1);
  const letra = c => OSC.has(c) ? '#fff' : c === C.ca ? C.ti : c === C.ti || c === C.t2 ? C.ca : '#1b1b1f';

  T.verbal = (z, s) => {
    const P = pasos(s), [cab, n0] = P.shift(), N = parte(cab, ' ; '), O = P.map(([o]) => ({ b: /^!/.test(o), q: parte(o.replace(/^!\s*/, ''), ' & ').map(x => x.trim()).filter(Boolean) })), K = P.length + 1, hay = !!n0 || P.some(p => p[1]), Hh = z.H - (hay ? NOTA : 0), ax = Hh * (z.est ? .62 : .6), me = z.W / 2, X = v => me + v / 100 * (me - 46), ocu = [], fin = i => { const j = O.findIndex((o, x) => x > i && o.b); return j < 0 ? undefined : j + 1; };
    z.en(z.via(`M22,${ax}H${z.W - 22}`, { c: C.ln, g: 10 }), 0, 0, 'traza', 700); const pu = z.via(`M${z.W - 34},${ax - 12}L${z.W - 20},${ax}L${z.W - 34},${ax + 12}`, { c: C.ln, g: 8 }); z.en(pu, 0, 600, 'ver', 200);
    z.en(z.linea(me, ax - 26, me, ax + 26, { g: 5 }), 0, 300, 'traza', 260); const mu = z.muneco(z.est ? 58 : 66); pon(mu, me, ax + 34 + (z.est ? 29 : 33)); z.en(mu, 0, 360, 'sube'); const fn = z.est ? 18 : 20, bajo = ax + 34 + (z.est ? 76 : 84);
    z.en(z.t(me, bajo, N[1], { f: fn, b: 700 }), 0, 420, 'ver'); z.en(z.t(26, ax + 34, N[0], { f: fn, b: 600, al: 'i', c: C.t2 }), 0, 420, 'ver'); z.en(z.t(z.W - 26, ax + 34, N[2], { f: fn, b: 600, al: 'd', c: C.t2 }), 0, 420, 'ver');
    const capaB = z.g(), capaP = z.g(); // los puntos, siempre encima de las barras
    const rotulo = (x, y0, t, c, i, d) => { // sube de fila hasta que no pisa a otro que esté a la vez
      if (!t) return; const e = z.t(0, 0, t, { f: z.est ? 20 : 26, b: 700, w: z.est ? z.W * .7 : 420, bg: c, c: letra(c), cl: 'chi' }), a = e.offsetWidth / 2, h = e.offsetHeight / 2, cx = lim(x, a + 6, z.W - a - 6), fi = fin(i - 1) ?? 1e9; let y = y0 - h; while (y - h > 4 && ocu.some(o => o.i < fi && i < o.f && Math.abs(o.x - cx) < o.a + a + 8 && Math.abs(o.y - y) < o.h + h + 5)) y -= 7; y = Math.max(h + 2, y); ocu.push({ x: cx, y, a, h, i, f: fi }); pon(e, cx, y); z.en(e, i, d, 'pop', 400, fin(i - 1)); if (y0 - h - y > 12) { const l = z.linea(x, y + h, x, y0 + 4, { c, g: 3 }); z.svg.prepend(l); z.en(l, i, d, 'ver', 300, fin(i - 1)); }
    };
    O.forEach((o, j) => { const i = j + 1, fi = fin(j); o.q.forEach((q, n) => {
      const m = q.match(/^([hbdrfapv])\s+(.*)$/); if (!m) throw new Error('verbal: no entiendo «' + q + '»'); const w = m[2].split(/\s+/), dl = n * 420, nu = { h: 1, d: 1, f: 1, p: 1, v: 1, b: 2, a: 2, r: 3 }[m[1]], V = w.slice(0, nu).map(Number), c = TONO(z, w[nu]), t = w.slice(nu + 1).join(' '); if (!c || V.some(isNaN)) throw new Error('verbal: faltan datos en «' + q + '»');
      const pt = (x, r, d, hu) => { const e = z.s('circle', { cx: X(x), cy: ax, r, fill: hu ? 'var(--mesa)' : c, stroke: hu ? c : C.ti, 'stroke-width': 5, ...(hu ? { 'stroke-dasharray': '9 7' } : {}) }, capaP); z.en(e, i, d, 'pop', 420, fi); }, arco = (a, b, d) => { const xa = X(a), xb = X(b), al = 46 + Math.abs(xb - xa) * .16, g = z.g(), an = Math.atan2(ax - 24 - (ax - al - 24), xb - (xa + xb) / 2), l = z.via(`M${f1(xa)},${f1(ax - 22)}Q${f1((xa + xb) / 2)},${f1(ax - 22 - al * 1.9)} ${f1(xb)},${f1(ax - 24)}`, { c, g: 6 }, g), vx = xb - (xa + xb) / 2, vy = al * 1.9, r = Math.atan2(vy, vx), p = z.via(`M${f1(xb - 20 * Math.cos(r - .5))},${f1(ax - 24 - 20 * Math.sin(r - .5))}L${f1(xb)},${f1(ax - 24)}L${f1(xb - 20 * Math.cos(r + .5))},${f1(ax - 24 - 20 * Math.sin(r + .5))}`, { c, g: 6 }, g); z.en(l, i, d, 'traza', 620, fi); z.en(p, i, d + 520, 'ver', 160, fi); return ax - 22 - al * .95; };
      if (m[1] === 'h') { pt(V[0], 15, dl); rotulo(X(V[0]), ax - 30, t, c, i, dl + 200); }
      if (m[1] === 'p') { pt(V[0], 17, dl, 1); rotulo(X(V[0]), ax - 32, t, c, i, dl + 200); }
      if (m[1] === 'v') { z.en(z.linea(X(V[0]), ax - 40, X(V[0]), ax + 40, { c, g: 6 }), i, dl, 'traza', 300, fi); rotulo(X(V[0]), ax - 46, t, c, i, dl + 200); }
      if (m[1] === 'b') { z.en(z.via(`M${f1(X(V[0]) + 10)},${ax}H${f1(X(V[1]) - 10)}`, { c, g: 24 }, capaB), i, dl, 'traza', 800, fi); rotulo((X(V[0]) + X(V[1])) / 2, ax - 26, t, c, i, dl + 300); }
      if (m[1] === 'd') { z.en(z.via(`M${f1(X(V[0]) + 10)},${ax}H${f1(me - 26)}`, { c, g: 24 }, capaB), i, dl, 'traza', 900, fi); z.en(z.s('path', { d: `M${me - 30},${ax - 25}L${me - 2},${ax}L${me - 30},${ax + 25}Z`, fill: c, stroke: c, 'stroke-width': 4, 'stroke-linejoin': 'round' }, capaB), i, dl + 760, 'pop', 300, fi); rotulo((X(V[0]) + me) / 2, ax - 30, t, c, i, dl + 300); }
      if (m[1] === 'r') { for (let k = 0; k < V[2]; k++) pt(V[0] + (V[1] - V[0]) * k / (V[2] - 1), 10, dl + k * 90); rotulo((X(V[0]) + X(V[1])) / 2, ax - 26, t, c, i, dl + 300); }
      if (m[1] === 'f') { const y = arco(0, V[0], dl); pt(V[0], 14, dl + 480); rotulo((me + X(V[0])) / 2, y - 6, t, c, i, dl + 300); }
      if (m[1] === 'a') { const y = arco(V[0], V[1], dl); rotulo((X(V[0]) + X(V[1])) / 2, y - 6, t, c, i, dl + 300); }
    }); z.ms[i] = 700 + o.q.length * 420; });
    if (hay) notas(z, [n0, ...P.map(p => p[1])]); return K;
  };
})();
