/* Utilidades de dibujo: Plot 2D, parser de expresiones, fracciones, KaTeX helper */
(function () {
  'use strict';
  const css = (v, el) => getComputedStyle(el || document.documentElement).getPropertyValue(v).trim();
  // Las letras de los gráficos salen del estilo elegido (boli, separadores o pizarra)
  let letra = 'sans-serif';
  const F = (f) => f.replace(/"IBM Plex (Sans|Mono)"(,\s*[\w-]+)?|(?<=px )(sans-serif|serif)$/, letra);
  // Con un elemento, lee los colores que hereda (el panel del asistente tiene los suyos)
  const C = (el) => { const css = (v) => getComputedStyle(el && el.isConnected ? el : document.documentElement).getPropertyValue(v).trim(); return letra = css('--sans') || 'sans-serif', {
    ink: css('--ink'), ink2: css('--ink-2'), ink3: css('--ink-3'), line: css('--line'), line2: css('--line-2'),
    paper: css('--paper'), card: css('--card'),
    alg: css('--alg'), geo: css('--geo'), ana: css('--ana'), prob: css('--prob'), est: css('--est'),
    ok: css('--ok'), bad: css('--bad'), mid: css('--mid'),
  }; };
  function alpha(col, a) {
    // admite #rrggbb
    if (col.startsWith('#') && col.length === 7) {
      const n = parseInt(col.slice(1), 16);
      return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
    }
    return col;
  }

  /* ---------- parser de expresiones seguro ---------- */
  const FN = {
    sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, arctg: Math.atan,
    sen: Math.sin, tg: Math.tan, exp: Math.exp, ln: Math.log, log: Math.log10, sqrt: Math.sqrt, raiz: Math.sqrt,
    abs: Math.abs, sinh: Math.sinh, cosh: Math.cosh, floor: Math.floor, sign: Math.sign, cbrt: Math.cbrt,
  };
  const CONST = { pi: Math.PI, e: Math.E };
  function compile(src, vars = ['x']) {
    let s = String(src).toLowerCase().replace(/\s+/g, '').replace(/·/g, '*').replace(/,/g, '.').replace(/π/g, 'pi').replace(/√/g, 'sqrt');
    if (!/^[0-9a-z.+\-*/^()]*$/.test(s)) throw new Error('Caracteres no válidos');
    // tokenizar
    const toks = [];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/[0-9.]/.test(ch)) { let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; toks.push({ t: 'n', v: s.slice(i, j) }); i = j; }
      else if (/[a-z]/.test(ch)) {
        let j = i; while (j < s.length && /[a-z]/.test(s[j])) j++;
        let w = s.slice(i, j);
        // separar palabras compuestas: p.ej. "xsin" o "2pix"
        const parts = [];
        while (w.length) {
          let m = null;
          for (const k of [...Object.keys(FN), ...Object.keys(CONST), ...vars].sort((a, b) => b.length - a.length)) {
            if (w.startsWith(k)) { m = k; break; }
          }
          if (!m) throw new Error('Desconocido: ' + w);
          parts.push(m); w = w.slice(m.length);
        }
        for (const p of parts) toks.push({ t: FN[p] ? 'f' : 'v', v: p });
        i = j;
      } else { toks.push({ t: 'o', v: ch }); i++; }
    }
    // multiplicación implícita
    const out = [];
    for (let k = 0; k < toks.length; k++) {
      const a = toks[k - 1], b = toks[k];
      if (a && ((a.t === 'n' || a.t === 'v' || a.v === ')') && (b.t === 'n' || b.t === 'v' || b.t === 'f' || b.v === '('))) out.push({ t: 'o', v: '*' });
      out.push(b);
    }
    // De ahí a una función, sin pasar por el evaluador de JavaScript: suma, producto, signo y potencia, por ese orden. El signo va
    // después de la potencia (-x^2 es menos x al cuadrado) y la potencia se asocia por la derecha.
    let q = 0; const es = v => out[q] && out[q].t === 'o' && out[q].v === v, mal = () => { throw new Error('Fórmula incompleta'); };
    const suma = () => { let a = prod(); while (es('+') || es('-')) { const s_ = out[q++].v, x = a, y = prod(); a = s_ === '+' ? e => x(e) + y(e) : e => x(e) - y(e); } return a; };
    const prod = () => { let a = signo(); while (es('*') || es('/')) { const s_ = out[q++].v, x = a, y = signo(); a = s_ === '*' ? e => x(e) * y(e) : e => x(e) / y(e); } return a; };
    const signo = () => { if (es('-')) { q++; const x = signo(); return e => -x(e); } if (es('+')) { q++; return signo(); } return pot(); };
    const pot = () => { const x = base(); if (!es('^')) return x; q++; const y = signo(); return e => Math.pow(x(e), y(e)); };
    const base = () => {
      const t = out[q++]; if (!t) mal();
      if (t.t === 'n') { const n = +t.v; if (!Number.isFinite(n)) mal(); return () => n; }
      if (t.t === 'v') { const k = vars.indexOf(t.v); if (k >= 0) return e => e[k]; const c = CONST[t.v]; return () => c; }
      if (t.t === 'f') { if (!es('(')) mal(); const g = FN[t.v], x = base(); return e => g(x(e)); }
      if (t.v !== '(') mal(); const x = suma(); if (!es(')')) mal(); q++; return x;
    };
    const fn = suma(); if (q < out.length) mal();
    return (...a) => { const r = fn(a); return typeof r === 'number' ? r : NaN; };
  }
  const D = (f, x, h = 1e-4) => (f(x + h) - f(x - h)) / (2 * h);
  const D2 = (f, x, h = 1e-3) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
  function simpson(f, a, b, n = 400) {
    if (n % 2) n++;
    const h = (b - a) / n; let s = f(a) + f(b);
    for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
    return s * h / 3;
  }
  function roots(f, a, b, n = 600) {
    const r = []; let px = a, py = f(a);
    for (let i = 1; i <= n; i++) {
      const x = a + (b - a) * i / n, y = f(x);
      if (isFinite(py) && isFinite(y)) {
        if (py === 0) r.push(px);
        else if (py * y < 0 && Math.abs(py - y) < 50) {
          let lo = px, hi = x, flo = py;
          for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2, fm = f(m); if (flo * fm <= 0) hi = m; else { lo = m; flo = fm; } }
          r.push((lo + hi) / 2);
        }
      }
      px = x; py = y;
    }
    return r.filter((v, i, arr) => i === 0 || Math.abs(v - arr[i - 1]) > 1e-6);
  }
  const fmt = (v, d = 3) => {
    if (!isFinite(v)) return v > 0 ? '+∞' : v < 0 ? '−∞' : '—';
    let s = (+v.toFixed(d)).toString();
    if (s === '-0') s = '0';
    return s.replace('-', '−').replace('.', ',');
  };

  /* ---------- fracciones ---------- */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  class Fr {
    constructor(n, d = 1) { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); this.n = n / g; this.d = d / g; }
    static of(v) { if (v instanceof Fr) return v; if (Number.isInteger(v)) return new Fr(v, 1); const s = String(v); if (s.includes('/')) { const [a, b] = s.split('/').map(Number); return new Fr(a, b); } let d = 1; while (!Number.isInteger(v * d) && d < 1e6) d *= 10; return new Fr(Math.round(v * d), d); }
    add(o) { return new Fr(this.n * o.d + o.n * this.d, this.d * o.d); }
    sub(o) { return new Fr(this.n * o.d - o.n * this.d, this.d * o.d); }
    mul(o) { return new Fr(this.n * o.n, this.d * o.d); }
    div(o) { return new Fr(this.n * o.d, this.d * o.n); }
    isZero() { return this.n === 0; }
    neg() { return new Fr(-this.n, this.d); }
    tex() { return this.d === 1 ? String(this.n) : (this.n < 0 ? '-' : '') + `\\frac{${Math.abs(this.n)}}{${this.d}}`; }
    str() { return this.d === 1 ? String(this.n) : `${this.n}/${this.d}`; }
    val() { return this.n / this.d; }
  }

  /* ---------- KaTeX ---------- */
  function tex(s, display = false) {
    if (window.katex) { try { return katex.renderToString(s, { displayMode: display, throwOnError: false }); } catch (e) { } }
    return `<code>${s}</code>`;
  }
  function renderMath(el) {
    if (window.renderMathInElement) {
      renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '\\(', right: '\\)', display: false }, { left: '$', right: '$', display: false }], throwOnError: false });
    }
  }

  /* ---------- Plot 2D ---------- */
  class Plot {
    constructor(canvas, o = {}) {
      this.cv = canvas; this.ctx = canvas.getContext('2d');
      this.v = { xmin: o.xmin ?? -6, xmax: o.xmax ?? 6, ymin: o.ymin ?? -4, ymax: o.ymax ?? 4 };
      this.equal = o.equal ?? false; this.draw = o.draw || (() => { }); this.labels = o.labels ?? true;
      this.c = C(canvas);
      this._resize();
      new ResizeObserver(() => { this._resize(); this.redraw(); }).observe(canvas.parentElement);
      if (o.pan !== false) this._interact();
      const tema = () => { if (!canvas.isConnected) return window.removeEventListener('themechange', tema); this.c = C(canvas); this.redraw(); }; window.addEventListener('themechange', tema);
    }
    _resize() {
      const r = this.cv.parentElement.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
      this.W = Math.max(50, r.width); this.H = Math.max(50, r.height);
      this.cv.width = this.W * dpr; this.cv.height = this.H * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (this.equal) {
        const cx = (this.v.xmin + this.v.xmax) / 2, cy = (this.v.ymin + this.v.ymax) / 2;
        const sx = (this.v.xmax - this.v.xmin) / this.W, sy = (this.v.ymax - this.v.ymin) / this.H, s = Math.max(sx, sy);
        this.v = { xmin: cx - s * this.W / 2, xmax: cx + s * this.W / 2, ymin: cy - s * this.H / 2, ymax: cy + s * this.H / 2 };
      }
    }
    X(x) { return (x - this.v.xmin) / (this.v.xmax - this.v.xmin) * this.W; }
    Y(y) { return this.H - (y - this.v.ymin) / (this.v.ymax - this.v.ymin) * this.H; }
    ix(p) { return this.v.xmin + p / this.W * (this.v.xmax - this.v.xmin); }
    iy(p) { return this.v.ymin + (this.H - p) / this.H * (this.v.ymax - this.v.ymin); }
    setView(v) { Object.assign(this.v, v); if (this.equal) this._resize(); this.redraw(); }
    redraw() { this.c = this.c || C(); this.clear(); this.grid(); this.draw(this); }
    clear() { this.ctx.clearRect(0, 0, this.W, this.H); }
    step(range, px) { const raw = range / (px / 60); const p = Math.pow(10, Math.floor(Math.log10(raw))); const m = raw / p; return (m < 2 ? 1 : m < 5 ? 2 : 5) * p; }
    grid() {
      const { ctx, v } = this, c = this.c;
      const sx = this.step(v.xmax - v.xmin, this.W), sy = this.step(v.ymax - v.ymin, this.H);
      ctx.lineWidth = 1; ctx.strokeStyle = c.line; ctx.beginPath();
      for (let x = Math.ceil(v.xmin / sx) * sx; x <= v.xmax; x += sx) { const p = Math.round(this.X(x)) + .5; ctx.moveTo(p, 0); ctx.lineTo(p, this.H); }
      for (let y = Math.ceil(v.ymin / sy) * sy; y <= v.ymax; y += sy) { const p = Math.round(this.Y(y)) + .5; ctx.moveTo(0, p); ctx.lineTo(this.W, p); }
      ctx.stroke();
      // ejes
      ctx.strokeStyle = c.ink3; ctx.lineWidth = 1.3; ctx.beginPath();
      const x0 = this.X(0), y0 = this.Y(0);
      if (x0 >= 0 && x0 <= this.W) { ctx.moveTo(x0, 0); ctx.lineTo(x0, this.H); }
      if (y0 >= 0 && y0 <= this.H) { ctx.moveTo(0, y0); ctx.lineTo(this.W, y0); }
      ctx.stroke();
      if (!this.labels) return;
      ctx.fillStyle = c.ink3; ctx.font = F('12px "IBM Plex Mono",monospace');
      const ly = Math.min(Math.max(y0 + 13, 12), this.H - 4), lx = Math.min(Math.max(x0 + 4, 4), this.W - 30);
      ctx.textAlign = 'center';
      for (let x = Math.ceil(v.xmin / sx) * sx; x <= v.xmax; x += sx) { if (Math.abs(x) < sx / 2) continue; ctx.fillText(fmt(x, 2), this.X(x), ly); }
      ctx.textAlign = 'left';
      for (let y = Math.ceil(v.ymin / sy) * sy; y <= v.ymax; y += sy) { if (Math.abs(y) < sy / 2) continue; ctx.fillText(fmt(y, 2), lx, this.Y(y) + 4); }
    }
    fn(f, color, w = 2.5, o = {}) {
      const { ctx } = this; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineJoin = 'round';
      if (o.dash) ctx.setLineDash(o.dash);
      ctx.beginPath(); let pen = false, py = null;
      const a = o.from !== undefined ? Math.max(this.X(o.from), 0) : 0, b = o.to !== undefined ? Math.min(this.X(o.to), this.W) : this.W;
      for (let p = a; p <= b; p += 1) {
        const x = this.ix(p), y = f(x), Y = this.Y(y);
        if (!isFinite(y) || Math.abs(Y) > 1e5 || (py !== null && Math.abs(Y - py) > this.H * 1.5)) { pen = false; py = null; continue; }
        if (!pen) { ctx.moveTo(p, Y); pen = true; } else ctx.lineTo(p, Y);
        py = Y;
      }
      if (o.to !== undefined) { const y = f(o.to); if (isFinite(y) && pen) ctx.lineTo(this.X(o.to), this.Y(y)); }
      ctx.stroke(); ctx.restore();
    }
    line(x1, y1, x2, y2, color, w = 1.5, dash) {
      const { ctx } = this; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(this.X(x1), this.Y(y1)); ctx.lineTo(this.X(x2), this.Y(y2)); ctx.stroke(); ctx.restore();
    }
    infLine(a, b, c, color, w = 2, dash) { // ax+by=c
      const { v } = this;
      if (Math.abs(b) > 1e-12) this.line(v.xmin - 1, (c - a * (v.xmin - 1)) / b, v.xmax + 1, (c - a * (v.xmax + 1)) / b, color, w, dash);
      else this.line(c / a, v.ymin - 1, c / a, v.ymax + 1, color, w, dash);
    }
    vline(x, color, w = 1.2, dash = [5, 5]) { this.line(x, this.v.ymin, x, this.v.ymax, color, w, dash); }
    hline(y, color, w = 1.2, dash = [5, 5]) { this.line(this.v.xmin, y, this.v.xmax, y, color, w, dash); }
    point(x, y, color, r = 5, hollow = false) {
      const { ctx } = this; ctx.beginPath(); ctx.arc(this.X(x), this.Y(y), r, 0, 7);
      if (hollow) { ctx.fillStyle = this.c.card; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = color; ctx.stroke(); }
      else { ctx.fillStyle = color; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = this.c.card; ctx.stroke(); }
    }
    poly(pts, fill, stroke, w = 1.5) {
      if (!pts.length) return; const { ctx } = this; ctx.beginPath();
      pts.forEach(([x, y], i) => i ? ctx.lineTo(this.X(x), this.Y(y)) : ctx.moveTo(this.X(x), this.Y(y)));
      ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = w; ctx.stroke(); }
    }
    rect(x, y, w, h, fill, stroke) { this.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, stroke, 1); }
    arrow(x1, y1, x2, y2, color, w = 2.5) {
      const { ctx } = this; const X1 = this.X(x1), Y1 = this.Y(y1), X2 = this.X(x2), Y2 = this.Y(y2);
      const a = Math.atan2(Y2 - Y1, X2 - X1); ctx.save(); ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(X1, Y1); ctx.lineTo(X2 - 8 * Math.cos(a), Y2 - 8 * Math.sin(a)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(X2, Y2); ctx.lineTo(X2 - 12 * Math.cos(a - .4), Y2 - 12 * Math.sin(a - .4)); ctx.lineTo(X2 - 12 * Math.cos(a + .4), Y2 - 12 * Math.sin(a + .4)); ctx.fill(); ctx.restore();
    }
    text(s, x, y, color, o = {}) {
      const { ctx } = this; ctx.save(); ctx.fillStyle = color || this.c.ink; ctx.font = F(o.font || '500 14px "IBM Plex Sans",sans-serif');
      ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'alphabetic';
      const X = typeof x === 'number' && !o.px ? this.X(x) : x, Y = !o.px ? this.Y(y) : y;
      if (o.bg) { const m = ctx.measureText(s); const pad = 4; const bx = o.align === 'center' ? X - m.width / 2 : o.align === 'right' ? X - m.width : X; ctx.fillStyle = o.bg; ctx.fillRect(bx - pad, Y - 13, m.width + pad * 2, 18); ctx.fillStyle = color || this.c.ink; }
      ctx.fillText(s, X + (o.dx || 0), Y + (o.dy || 0)); ctx.restore();
    }
    fillBetween(f, g, a, b, color) {
      const { ctx } = this; const n = Math.max(2, Math.ceil(Math.abs(this.X(b) - this.X(a))));
      ctx.beginPath();
      for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; const y = f(x); i ? ctx.lineTo(this.X(x), this.Y(y)) : ctx.moveTo(this.X(x), this.Y(y)); }
      for (let i = n; i >= 0; i--) { const x = a + (b - a) * i / n; ctx.lineTo(this.X(x), this.Y(g(x))); }
      ctx.closePath(); ctx.fillStyle = color; ctx.fill();
    }
    _interact() {
      const cv = this.cv; let drag = null;
      cv.addEventListener('pointerdown', e => { if (this.onPointer && this.onPointer('down', e)) return; drag = { x: e.clientX, y: e.clientY, v: { ...this.v } }; cv.setPointerCapture(e.pointerId); });
      cv.addEventListener('pointermove', e => {
        if (this.onPointer && this.onPointer('move', e)) return;
        if (!drag) return; const dx = (e.clientX - drag.x) / this.W * (drag.v.xmax - drag.v.xmin), dy = (e.clientY - drag.y) / this.H * (drag.v.ymax - drag.v.ymin);
        this.v = { xmin: drag.v.xmin - dx, xmax: drag.v.xmax - dx, ymin: drag.v.ymin + dy, ymax: drag.v.ymax + dy }; this.redraw();
      });
      cv.addEventListener('pointerup', e => { if (this.onPointer) this.onPointer('up', e); drag = null; });
      cv.addEventListener('wheel', e => {
        if (!e.ctrlKey && !e.shiftKey && !this.wheelAlways) return; // no secuestrar scroll
        e.preventDefault(); const r = cv.getBoundingClientRect(); const mx = this.ix(e.clientX - r.left), my = this.iy(e.clientY - r.top); const k = e.deltaY > 0 ? 1.12 : 1 / 1.12;
        this.v = { xmin: mx + (this.v.xmin - mx) * k, xmax: mx + (this.v.xmax - mx) * k, ymin: my + (this.v.ymin - my) * k, ymax: my + (this.v.ymax - my) * k }; this.redraw();
      }, { passive: false });
    }
    zoom(k) { const cx = (this.v.xmin + this.v.xmax) / 2, cy = (this.v.ymin + this.v.ymax) / 2; this.v = { xmin: cx + (this.v.xmin - cx) * k, xmax: cx + (this.v.xmax - cx) * k, ymin: cy + (this.v.ymin - cy) * k, ymax: cy + (this.v.ymax - cy) * k }; this.redraw(); }
  }

  // normal estándar
  function erf(x) { const t = 1 / (1 + .3275911 * Math.abs(x)); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-x * x); return x >= 0 ? y : -y; }
  const Phi = (z) => .5 * (1 + erf(z / Math.SQRT2));
  function invPhi(p) { let lo = -8, hi = 8; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
  function comb(n, k) { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }
  function randn() { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

  window.M = { F, Plot, compile, D, D2, simpson, roots, fmt, Fr, tex, renderMath, colors: C, alpha, Phi, invPhi, comb, randn, css };
})();
