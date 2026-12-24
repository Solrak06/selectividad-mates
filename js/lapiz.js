/* El lápiz de Laboratorio IA, pasado a la web: los mismos personajes que en el programa, dibujados con trazos en un lienzo.
   LAPIZ.nuevo(ctx) da un lápiz; l.empezar(x, y, alto) pone los pies de la figura en (x, y) y dice cuánto mide.
   Medidas de cada figura: origen en los pies, alto 1, mira a la derecha y la Y crece hacia abajo.
   Caras: normal, feliz, mareo, susto, duda, fija y triste. `t` son segundos (parpadeo y cola) y `fase`, el paso. */
(function () {
  'use strict';
  const T = '#17211D', S = Math.sin, PI = Math.PI, lim = (v, a, b) => Math.max(a, Math.min(b, v)), rep = (v, n) => v - Math.floor(v / n) * n;
  class Lapiz {
    constructor(c) { this.c = c; }
    empezar(x, y, alto, grosor = .017) { const e = alto / .5; this.m = [e, 0, 0, e, x, y]; this.esc = this.base = e; this.g = grosor; this.pila = []; this.c.lineJoin = this.c.lineCap = 'round'; return this; }
    dentro(x, y, s = 1, giro = 0, sx = 1, sy = 1) { this.pila.push([this.m, this.esc]); const [a, b, c, d, e, f] = this.m, g = giro * PI / 180, co = Math.cos(g), si = S(g), A = co * s * sx, B = si * s * sx, C = -si * s * sy, D = co * s * sy; this.m = [a * A + c * B, b * A + d * B, a * C + c * D, b * C + d * D, a * x + c * y + e, b * x + d * y + f]; this.esc *= s; }
    fuera() { [this.m, this.esc] = this.pila.pop(); }
    v(x, y) { const [a, b, c, d, e, f] = this.m; return [a * x + c * y + e, b * x + d * y + f]; }
    G(k = 1) { return Math.max(1, this.base * this.g * k * lim((this.esc / this.base * 1.9) ** .7, .42, 1)); }
    traza(col, k = 1) { const c = this.c; c.strokeStyle = col; c.lineWidth = this.G(k); c.stroke(); }
    cierra(col, tinta = 1) { const c = this.c; c.closePath(); if (col) { c.fillStyle = col; c.fill(); } if (tinta > 0) this.traza(T, tinta); }
    ve(x, y) { this.c.beginPath(); this.c.moveTo(...this.v(x, y)); }
    a(x, y) { this.c.lineTo(...this.v(x, y)); }
    cu(x1, y1, x2, y2) { this.c.quadraticCurveTo(...this.v(x1, y1), ...this.v(x2, y2)); }
    cb(x1, y1, x2, y2, x3, y3) { this.c.bezierCurveTo(...this.v(x1, y1), ...this.v(x2, y2), ...this.v(x3, y3)); }
    poli(col, tinta, ...p) { this.ve(p[0], p[1]); for (let i = 2; i < p.length; i += 2) this.a(p[i], p[i + 1]); this.cierra(col, tinta); }
    blanda(col, tinta, ...p) { const n = p.length / 2, P = i => { i = (i + n) % n; return [p[i * 2], p[i * 2 + 1]]; }, M = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; this.ve(...M(P(0), P(1))); for (let i = 1; i <= n; i++) this.cu(...P(i), ...M(P(i), P(i + 1))); this.cierra(col, tinta); }
    elipse(x, y, rx, ry, col, tinta = 1) { const [a, b, c, d] = this.m, p = this.v(x, y); this.c.beginPath(); this.c.ellipse(p[0], p[1], rx * Math.hypot(a, b), ry * Math.hypot(c, d), Math.atan2(b, a), 0, PI * 2); this.cierra(col, tinta); }
    disco(x, y, r, col, tinta) { this.elipse(x, y, r, r, col, tinta); }
    caja(x, y, w, h, r, col, tinta = 1) { const q = Math.min(r, w / 2), z = Math.min(r, h / 2); this.ve(x + q, y); this.a(x + w - q, y); this.cu(x + w, y, x + w, y + z); this.a(x + w, y + h - z); this.cu(x + w, y + h, x + w - q, y + h); this.a(x + q, y + h); this.cu(x, y + h, x, y + h - z); this.a(x, y + z); this.cu(x, y, x + q, y); this.cierra(col, tinta); }
    linea(col, k, ...p) { this.ve(p[0], p[1]); for (let i = 2; i < p.length; i += 2) this.a(p[i], p[i + 1]); this.traza(col, k); }
    curva(col, k, x0, y0, x1, y1, x2, y2) { this.ve(x0, y0); this.cu(x1, y1, x2, y2); this.traza(col, k); }
    miembro(col, ancho, x0, y0, x1, y1, x2, y2) { const a = ancho * this.esc, c = this.c; for (let i = 0; i < 2; i++) { c.strokeStyle = i ? col : T; c.lineWidth = i ? a : a + this.G() * 1.7; this.ve(x0, y0); this.cu(x1, y1, x2, y2); c.stroke(); } }
    ojos(x, y, r, d, cara, t, mira = .4, cejas = true) {
      const pes = rep(t, 3.1) < .12 && cara !== 'mareo' && cara !== 'susto' ? .12 : 1, fi = lim(r * this.esc / (this.base * .05), .42, 1);
      for (const k of [-1, 1]) {
        const cx = x + k * d;
        if (cara === 'feliz') { this.curva(T, 1.5 * fi, cx - r * .85, y + r * .25, cx, y - r * 1.1, cx + r * .85, y + r * .25); continue; }
        if (cara === 'mareo') { this.disco(cx, y, r, '#fff', fi); this.linea(T, 1.1 * fi, cx - r * .45, y - r * .45, cx + r * .45, y + r * .45); this.linea(T, 1.1 * fi, cx + r * .45, y - r * .45, cx - r * .45, y + r * .45); continue; }
        const su = cara === 'susto', g = su ? 1.18 : 1; this.elipse(cx, y, r * g, r * g * pes, '#fff', fi); if (pes < 1) continue; const q = su ? .3 : .5, mx = mira * r * .42, my = cara === 'duda' ? -r * .35 : cara === 'fija' ? r * .2 : 0;
        this.disco(cx + mx, y + my, r * q, T, 0); if (q > .4) this.disco(cx + mx + r * .16, y + my - r * .18, r * .15, '#fff', 0);
        if (cejas) { const e = cara === 'fija' || cara === 'normal' ? k * .28 : su || cara === 'triste' ? -k * .35 : k > 0 ? -.35 : .1, h = y - r * (su ? 1.75 : 1.45); this.linea(T, 1.7 * fi, cx - r * .6, h - r * e * .6, cx + r * .6, h + r * e * .6); }
      }
    }
    boca(x, y, a, cara) {
      if (cara === 'feliz') { this.ve(x - a, y - a * .25); this.cu(x, y + a * 1.9, x + a, y - a * .25); this.cierra('#8E2A20', 1); } else if (cara === 'susto') this.elipse(x, y + a * .2, a * .42, a * .55, '#8E2A20');
      else if (cara === 'mareo') { this.ve(x - a, y); this.cu(x - a * .5, y - a * .6, x, y); this.cu(x + a * .5, y + a * .6, x + a, y); this.traza(T, 1.2); } else if (cara === 'triste') this.curva(T, 1.2, x - a * .8, y + a * .4, x, y - a * .5, x + a * .8, y + a * .4);
      else if (cara === 'duda') this.linea(T, 1.2, x - a * .5, y + a * .15, x + a * .5, y - a * .15); else this.curva(T, 1.2, x - a * .7, y, x, y + a * .55, x + a * .7, y - a * .1);
    }
  }

  const paso = (f, k) => S(f + (k > 0 ? PI : 0));
  const QUIEN = {
    cubo(l, s, c, t, f = 0, dir = 1) {
      l.dentro(0, 0, s, 0, dir); const b = Math.abs(S(f)) * .03;
      for (const k of [-1, 1]) { const px = f ? k * .17 + paso(f, k) * .11 : k * .17, py = f ? -Math.max(0, S(f + (k > 0 ? PI : 0) + 1.6)) * .07 : 0; l.linea(T, 2.2, k * .16, -.2, px, py - .02); l.linea(T, 2.6, px - .02, py - .015, px + .07, py - .015); }
      l.caja(-.4, -.98 - b, .8, .82, .13, '#E8551A'); l.caja(-.4, -.98 - b, .68, .82, .13, '#FF7A33', 0); l.caja(-.385, -.965 - b, .77, .17, .1, '#FFB057', 0); l.caja(-.4, -.98 - b, .8, .82, .13, null);
      l.ojos(.04, -.6 - b, .135, .165, c, t); l.boca(.05, -.34 - b, .09, c); l.fuera();
    },
    rata(l, s, c, t, f = 0, dir = 1, lleva) {
      l.dentro(0, 0, s, 0, dir); const gr = '#A9B0B4', ro = '#F2A7AE', b = Math.abs(S(f)) * .03, cola = S(t * 3) * .05;
      for (let i = 0; i < 2; i++) { l.ve(-.2, -.14); l.cb(-.5, -.02, -.52, -.42 + cola, -.4, -.52 + cola); l.traza(i ? ro : T, i ? 2.4 : 4.4); }
      for (const k of [-1, 1]) l.elipse(k * .12 + (f ? paso(f, k) * .08 : 0) + .03, -.03, .1, .045, ro);
      l.blanda(gr, 1, -.26, -.02, .28, -.02, .24, -.5, -.18, -.52); l.elipse(.05, -.2, .13, .15, '#D6DADC', 0);
      l.disco(-.2, -.88 - b, .19, gr); l.disco(-.2, -.88 - b, .115, ro, .7); l.disco(.2, -.9 - b, .19, gr); l.disco(.2, -.9 - b, .115, ro, .7);
      l.blanda(gr, 1, -.32, -.42 - b, -.3, -.86 - b, .24, -.9 - b, .33, -.58 - b, .5, -.44 - b, .2, -.34 - b);
      l.ojos(.06, -.66 - b, .095, .13, c, t, .4, false); l.disco(.4, -.52 - b, .045, ro); l.boca(.22, -.42 - b, .06, c);
      for (const k of [-1, 0, 1]) l.linea(T, .55, .3, -.47 - b + k * .015, .1 + .02 * k, -.46 - b + k * .05);
      if (lleva === 'cuaderno') {
        const la = S(t * 14) * .025, na = '#FF6A2B'; l.miembro(gr, .07, -.14, -.38, -.02, -.22, .14, -.24); l.dentro(.24, -.26, 1, -14); l.caja(-.17, -.13, .34, .25, .02, '#fff'); l.linea(T, 1, 0, -.13, 0, .12); for (let i = 0; i < 3; i++) { l.linea(na, .8, -.13, -.07 + i * .06, -.04, -.07 + i * .06); if (rep(t, 1.8) > i * .5) l.linea(na, .8, .04, -.07 + i * .06, .12, -.07 + i * .06); } l.fuera();
        l.miembro(gr, .07, .18, -.4, .36, -.42, .36 + la, -.33); l.linea(T, 3.2, .36 + la, -.33, .3 + la, -.24); l.linea('#FFC93C', 1.6, .36 + la, -.33, .32 + la, -.27);
      } else if (lleva === 'arriba') { l.miembro(gr, .07, -.16, -.4, -.38, -.44, -.36, -.62 + S(t * 9) * .03); l.miembro(gr, .07, .2, -.4, .42, -.34, .52, -.56 - S(t * 9) * .03); }
      else { const w = f ? S(f) * .08 : 0; l.miembro(gr, .07, -.14, -.38, -.2, -.26, -.12 + w, -.2); l.miembro(gr, .07, .18, -.38, .3, -.3, .26 - w, -.22); }
      l.fuera();
    },
    persona(l, s, c, t, f = 0, dir = 1, brazos = c === 'feliz' ? 'arriba' : 'anda') {
      l.dentro(0, 0, s, 0, dir); const piel = '#F2C9A8', ropa = '#58C4C9', b = Math.abs(S(f)) * .02, w = S(f), arr = brazos === 'arriba', bra = (hx, mx, my, ex, ey) => { l.miembro(ropa, .085, hx, -.52 - b, mx, my - b, ex, ey - b); l.disco(ex, ey - b, .045, piel); };
      if (arr) bra(-.13, -.32, -.6, -.3, -.84 + S(t * 9) * .03); else bra(-.12, -.2, -.38, -.13 - w * .13, -.26);
      for (const k of [-1, 1]) { const q = w * k; l.miembro('#5D6B8C', .1, k * .055, -.28, k * .06 + q * .06, -.16, k * .06 + q * .16, -.06 - (f ? Math.max(0, S(f + (k > 0 ? 0 : PI) + 1.6)) * .03 : 0)); l.elipse(k * .06 + q * .16 + .035, -.03, .075, .035, '#fff'); }
      l.caja(-.15, -.58 - b, .29, .34, .07, ropa); l.disco(.02, -.75 - b, .175, piel); l.blanda('#6B5344', 1, -.2, -.66 - b, -.2, -.98 - b, .14, -1.02 - b, .24, -.8 - b, .06, -.88 - b, -.08, -.82 - b);
      l.ojos(.07, -.74 - b, .06, .072, c, t); l.boca(.08, -.645 - b, .045, c); if (arr) bra(.12, .32, -.6, .33, -.84 - S(t * 9) * .03); else bra(.12, .22, -.38, .15 + w * .13, -.26); l.fuera();
    },
    coche(l, s, c, t, f = 0, dir = 1) {
      l.dentro(0, 0, s, 0, dir); const ro = '#E4473A', b = f ? S(f * 2) * .008 : 0;
      l.blanda(ro, 1, -.6, -.12 + b, -.62, -.44 + b, -.32, -.46 + b, .3, -.44 + b, .64, -.42 + b, .64, -.1 + b, 0, -.1 + b);
      l.blanda('#EB7B71', 1, -.4, -.38 + b, -.36, -.82 + b, .22, -.82 + b, .38, -.38 + b); l.blanda('#BFE6EA', .8, -.12, -.42 + b, -.1, -.76 + b, .2, -.75 + b, .33, -.42 + b);
      l.caja(-.58, -.2 + b, 1.18, .07, .03, '#AB3C32', 0); l.ojos(.12, -.56 + b, .085, .11, c, t); l.boca(.44, -.28 + b, .06, c); l.disco(.57, -.3 + b, .05, '#FFE08A', .8);
      for (const r of [-.34, .34]) { l.disco(r, -.12, .145, '#2B3430'); l.disco(r, -.12, .065, '#D5D6CE', .8); for (let i = 0; i < 2; i++) { const a = f + i * 1.57; l.linea(T, .7, r - Math.cos(a) * .055, -.12 - S(a) * .055, r + Math.cos(a) * .055, -.12 + S(a) * .055); } }
      l.fuera();
    },
    meta(l, s, c, t) {
      l.dentro(0, 0, s); l.elipse(0, 0, .34, .1, null, 0); l.traza(T, 4.6); l.elipse(0, 0, .34, .1, null, 0); l.traza('#FFC93C', 2.6); l.linea(T, 4.2, 0, 0, 0, -.98); l.linea('#FBFAF7', 2.2, 0, 0, 0, -.98);
      const o = S(t * 5) * .035; l.ve(.015, -.98); l.cu(.25, -.98 + o * 2, .52, -.78 + o); l.cu(.22, -.66 - o, .015, -.56); l.cierra('#FFC93C'); l.fuera();
    },
    pregunta(l, s, c, t, col = '#FFC93C') { l.dentro(0, 0, s); for (let i = 0; i < 2; i++) { l.ve(-.28, -.62); l.cb(-.25, -1.08, .42, -1.02, .26, -.6); l.cu(.16, -.45, 0, -.28); l.traza(i ? col : T, i ? 2.6 : 4.6); } l.disco(0, 0, .1, col); l.fuera(); },
  };
  window.LAPIZ = { nuevo: c => new Lapiz(c), ...QUIEN };
})();
