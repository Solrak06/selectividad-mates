/* Widgets interactivos. Cada widget: W.nombre(contenedor, opciones) */
(function () {
  'use strict';
  const { Plot, compile, D, D2, simpson, roots, fmt, Fr, tex, alpha, Phi, invPhi, comb, randn } = M;
  const h = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (html) e.innerHTML = html; return e; };

  function shell(el, title, tag, ctrlHTML, o = {}) {
    el.classList.add('widget');
    el.innerHTML = `<div class="wh">${title}</div>
      <div class="wb"><div class="stage" style="height:${o.height || 360}px"><canvas></canvas></div><div class="ctrl">${ctrlHTML}</div></div>`;
    const q = (s) => el.querySelector(s);
    return { cv: q('canvas'), q, qa: (s) => el.querySelectorAll(s), stage: q('.stage') };
  }
  const dec = v => String(v).replace('.', ',').replace('-', '−'); // coma decimal
  const slider = (id, label, min, max, step, val) => `<label><span class="lab"><span>${label}</span><span class="v" data-v="${id}">${dec(val)}</span></span><input type="range" data-k="${id}" min="${min}" max="${max}" step="${step}" value="${val}" style="--p:${(val - min) / (max - min) * 100}%"></label>`; const llena = r => r.style.setProperty('--p', (r.value - r.min) / (r.max - r.min) * 100 + '%');
  function bindSliders(ui, cb) {
    ui.qa('input[type=range]').forEach(r => r.addEventListener('input', () => { llena(r); const s = ui.q(`[data-v="${r.dataset.k}"]`); if (s) s.textContent = dec(r.value); cb(); }));
  }
  const val = (ui, k) => +ui.q(`[data-k="${k}"]`).value;
  const setVal = (ui, k, v) => { const r = ui.q(`[data-k="${k}"]`); if (!r) return; r.value = v; llena(r); const s = ui.q(`[data-v="${k}"]`); if (s) s.textContent = dec(r.value); };
  const visible = (el, cb) => { const io = new IntersectionObserver(es => es.forEach(e => cb(e.isIntersecting))); io.observe(el); };
  const W = {};

  /* =============== 1. Explorador de funciones + derivada + tangente =============== */
  W.funcExplorer = function (el, o = {}) {
    const presets = o.presets || [
      ['x^3-3x', 'Polinómica (extremos)'], ['(x^2-1)/(x-2)', 'Racional (asíntotas)'], ['x*exp(-x)', 'x·e^(−x)'],
      ['ln(x^2+1)', 'ln(x²+1)'], ['sin(x)+x/2', 'sen x + x/2'], ['x^4-4x^2', 'x⁴−4x²'], ['exp(x)/x', 'eˣ/x'], ['sqrt(x+4)', '√(x+4)']];
    const ui = shell(el, 'Explorador de funciones: f, f′, f″ y recta tangente', 'Análisis', `
      <label>f(x) =<input type="text" data-f value="${o.f || presets[0][0]}" spellcheck="false"></label>
      <select data-pre>${presets.map(p => `<option value="${p[0]}">${p[1]}</option>`).join('')}</select>
      ${slider('x0', 'Punto x₀', -6, 6, 0.01, 1.5)}
      <div class="row"><button class="btn sm" data-play>Animar</button>
      <label style="flex-direction:row;gap:5px;align-items:center"><input type="checkbox" data-d1 checked> f′</label>
      <label style="flex-direction:row;gap:5px;align-items:center"><input type="checkbox" data-d2> f″</label></div>
      <div class="readout" data-out></div>
      <div class="legend"><span><i style="background:var(--ana)"></i>f</span><span><i style="background:var(--alg)"></i>f′</span><span><i style="background:var(--geo)"></i>f″</span><span><i style="background:var(--prob)"></i>tangente</span></div>
      <div class="small muted">Arrastra para mover · Ctrl+rueda para zoom</div>`);
    let f = compile(ui.q('[data-f]').value);
    const p = new Plot(ui.cv, { xmin: -5, xmax: 5, ymin: -4, ymax: 4, draw });
    function draw(p) {
      const c = p.c, x0 = val(ui, 'x0');
      const crit = roots(x => D(f, x), p.v.xmin, p.v.xmax), infl = roots(x => D2(f, x), p.v.xmin, p.v.xmax);
      if (ui.q('[data-d2]').checked) p.fn(x => D2(f, x), c.geo, 1.6, { dash: [6, 4] });
      if (ui.q('[data-d1]').checked) p.fn(x => D(f, x), c.alg, 1.8, { dash: [2, 3] });
      // monotonía: sombreado suave
      p.fn(f, c.ana, 3);
      crit.forEach(x => { const y = f(x), s = D2(f, x); if (isFinite(y)) { p.point(x, y, s > 0 ? c.ok : s < 0 ? c.bad : c.ink3, 5); p.text(s > 0 ? 'mín' : s < 0 ? 'máx' : '', x, y, c.ink2, { align: 'center', dy: s > 0 ? 18 : -10, font: '600 12px "IBM Plex Sans"' }); } });
      infl.forEach(x => { const y = f(x); if (isFinite(y) && Math.abs(D(x2 => D2(f, x2), x)) > 1e-3) p.point(x, y, c.geo, 4, true); });
      const y0 = f(x0), m = D(f, x0);
      if (isFinite(y0) && isFinite(m)) {
        p.fn(x => y0 + m * (x - x0), c.prob, 2);
        p.vline(x0, c.ink3, 1, [3, 4]);
        p.point(x0, y0, c.prob, 6);
        // triángulo de pendiente
        p.poly([[x0, y0], [x0 + 1, y0], [x0 + 1, y0 + m]], alpha(c.prob, .12), alpha(c.prob, .6), 1);
        p.text('1', x0 + .5, y0, c.ink2, { align: 'center', dy: 14, font: '12px "IBM Plex Mono"' });
        p.text('m', x0 + 1, y0 + m / 2, c.ink2, { dx: 5, font: 'italic 12px serif' });
      }
      const sgn = m > 1e-6 ? 'CRECIENTE ↗' : m < -1e-6 ? 'DECRECIENTE ↘' : 'pendiente nula';
      const cur = D2(f, x0) > 1e-4 ? 'convexa ∪' : D2(f, x0) < -1e-4 ? 'cóncava ∩' : '—';
      ui.q('[data-out]').innerHTML = `f(x₀) = <b>${fmt(y0)}</b>\nf′(x₀) = <b>${fmt(m)}</b>  → ${sgn}\nf″(x₀) = ${fmt(D2(f, x0))} → ${cur}\nTangente: y = ${fmt(y0)} ${m < 0 ? '−' : '+'} ${fmt(Math.abs(m))}(x ${x0 < 0 ? '+' : '−'} ${fmt(Math.abs(x0))})\nPuntos críticos: ${crit.map(v => fmt(v, 2)).join(', ') || 'ninguno visible'}`;
    }
    const upd = () => { try { f = compile(ui.q('[data-f]').value); ui.q('[data-f]').style.borderColor = ''; } catch (e) { ui.q('[data-f]').style.borderColor = 'var(--bad)'; } p.redraw(); };
    ui.q('[data-f]').addEventListener('input', upd);
    ui.q('[data-pre]').addEventListener('change', e => { ui.q('[data-f]').value = e.target.value; upd(); });
    ui.qa('input[type=checkbox]').forEach(c => c.addEventListener('change', () => p.redraw()));
    bindSliders(ui, () => p.redraw());
    let anim = null, dir = 1;
    ui.q('[data-play]').addEventListener('click', e => {
      if (anim) { cancelAnimationFrame(anim); anim = null; e.target.textContent = 'Animar'; return; }
      e.target.textContent = 'Parar';
      const r = ui.q('[data-k="x0"]');
      const tick = () => { let v = +r.value + dir * 0.025; if (v > p.v.xmax - .3 || v > 6) dir = -1; if (v < p.v.xmin + .3 || v < -6) dir = 1; setVal(ui, 'x0', v.toFixed(2)); p.redraw(); anim = requestAnimationFrame(tick); };
      tick();
    });
    p.redraw();
  };









  /* =============== 10. Gauss paso a paso con discusión (Rouché) =============== */
  W.gauss = function (el, o = {}) {
    el.classList.add('widget');
    const init = o.m || [[1, 1, 1, 6], [2, -1, 1, 3], [1, 2, -1, 2]];
    el.innerHTML = `<div class="wh">Método de Gauss paso a paso + Teorema de Rouché–Frobenius</div>
      <div style="padding:14px;display:grid;gap:14px">
        <div class="row" style="align-items:flex-start">
          <div><div class="small muted" style="margin-bottom:4px">Matriz ampliada (A | b) — admite fracciones como 1/2</div>
          <div class="matin" style="grid-template-columns:repeat(3,64px) 12px 64px" data-grid></div></div>
          <div style="display:flex;flex-direction:column;gap:8px">
            <select data-pre><option value="">Ejemplos…</option><option value="1,1,1,6;2,-1,1,3;1,2,-1,2">Compatible determinado</option><option value="1,1,1,3;2,2,2,6;1,-1,0,0">Compatible indeterminado</option><option value="1,1,1,3;2,2,2,7;1,-1,0,0">Incompatible</option><option value="1,2,3,1;2,4,6,2;3,6,9,3">Rango 1 (2 parámetros)</option></select>
            <button class="btn sm accent" data-go>Resolver paso a paso</button></div>
        </div>
        <div data-steps style="overflow-x:auto"></div>
      </div>`;
    const grid = el.querySelector('[data-grid]');
    const cells = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) {
      if (j === 3) grid.appendChild(h('span', { style: 'border-left:2px solid var(--ink-3);height:100%' }));
      const inp = h('input', { type: 'text', value: init[i][j] }); cells.push(inp); grid.appendChild(inp);
    }
    const mtex = (m, piv) => `\\left(\\begin{array}{ccc|c}${m.map((r, i) => r.map((v, j) => (piv && piv[0] === i && piv[1] === j) ? `\\boxed{${v.tex()}}` : v.tex()).join('&')).join('\\\\')}\\end{array}\\right)`;
    function solve() {
      let m;
      try { m = [0, 1, 2].map(i => [0, 1, 2, 3].map(j => Fr.of(cells[i * 4 + j].value.trim() || '0'))); } catch (e) { return; }
      const steps = [`$$${mtex(m)}$$`];
      let r = 0; const pivCols = [];
      for (let col = 0; col < 3 && r < 3; col++) {
        let pr = -1; for (let i = r; i < 3; i++) if (!m[i][col].isZero()) { pr = i; break; }
        if (pr < 0) continue;
        if (pr !== r) { [m[pr], m[r]] = [m[r], m[pr]]; steps.push(`<div class="small">Intercambio F${r + 1} ↔ F${pr + 1}</div>$$${mtex(m)}$$`); }
        const ops = [];
        for (let i = r + 1; i < 3; i++) {
          if (m[i][col].isZero()) continue;
          const k = m[i][col].div(m[r][col]);
          m[i] = m[i].map((v, j) => v.sub(k.mul(m[r][j])));
          ops.push(`F_${i + 1} \\to F_${i + 1} ${k.n * k.d < 0 ? '+' : '-'} ${k.n * k.d < 0 ? k.neg().tex() : k.tex()}\\,F_${r + 1}`);
        }
        if (ops.length) steps.push(`<div class="small">${tex(ops.join(',\\quad '))}</div>$$${mtex(m, [r, col])}$$`);
        pivCols.push(col); r++;
      }
      const rA = pivCols.length;
      let rB = rA; for (let i = rA; i < 3; i++) if (!m[i][3].isZero()) { rB = rA + 1; break; }
      let concl = `<p><b>Rango(A) = ${rA}</b>, <b>Rango(A|b) = ${rB}</b>, nº incógnitas = 3.</p>`;
      if (rA !== rB) concl += `<p>Rango(A) ≠ Rango(A|b) ⇒ <b>Sistema Incompatible</b> (no tiene solución). Una fila queda ${tex('0\\;0\\;0\\,|\\,k\\neq 0')}.</p>`;
      else if (rA === 3) {
        // sustitución regresiva
        const x = [null, null, null];
        for (let i = 2; i >= 0; i--) { let s = m[i][3]; for (let j = i + 1; j < 3; j++) s = s.sub(m[i][j].mul(x[j])); x[i] = s.div(m[i][i]); }
        concl += `<p>Rango(A) = Rango(A|b) = 3 = nº incógnitas ⇒ <b>Sistema Compatible Determinado</b> (solución única):</p>$$x=${x[0].tex()},\\quad y=${x[1].tex()},\\quad z=${x[2].tex()}$$`;
      } else concl += `<p>Rango(A) = Rango(A|b) = ${rA} &lt; 3 ⇒ <b>Sistema Compatible Indeterminado</b> (infinitas soluciones, ${3 - rA} parámetro${3 - rA > 1 ? 's' : ''}). Se pasan las incógnitas no principales al otro lado como ${tex('\\lambda')}.</p>`;
      const box = el.querySelector('[data-steps]');
      box.innerHTML = `<div class="row" style="gap:4px 18px;align-items:center">${steps.map((s, i) => `<div class="fade-in" style="animation-delay:${i * .15}s">${s}</div>`).join('<span class="muted">→</span>')}</div><div class="box def fade-in" style="animation-delay:${steps.length * .15}s">${concl}</div>`;
      M.renderMath(box);
    }
    el.querySelector('[data-go]').addEventListener('click', solve);
    el.querySelector('[data-pre]').addEventListener('change', e => { if (!e.target.value) return; e.target.value.split(';').forEach((row, i) => row.split(',').forEach((v, j) => cells[i * 4 + j].value = v)); solve(); });
    solve();
  };



  /* =============== 13. Vista 3D: vectores, rectas y planos =============== */
  W.space3d = function (el, opts = {}) {
    const ui = shell(el, 'Geometría en el espacio (arrastra para girar)', 'Geometría 3D', `
      <select data-mode><option value="cross">Producto vectorial u × v</option><option value="lines">Dos rectas: posición relativa</option><option value="plane">Plano y recta: intersección</option><option value="planes">Dos planos: posición relativa</option><option value="dist">Distancia punto–plano</option></select>
      <div data-in></div>
      <button class="btn sm" data-spin>Girar automático</button>
      <div class="readout" data-out></div>`, { height: 400 });
    const cv = ui.cv, ctx = cv.getContext('2d');
    let yaw = -0.7, pitch = 0.45, W_ = 0, H_ = 0, spin = false;
    const resize = () => { const r = ui.stage.getBoundingClientRect(), d = devicePixelRatio || 1; W_ = r.width; H_ = r.height; cv.width = W_ * d; cv.height = H_ * d; ctx.setTransform(d, 0, 0, d, 0, 0); draw(); };
    new ResizeObserver(resize).observe(ui.stage);
    const proj = ([x, y, z]) => {
      // ejes matemáticos: z arriba
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const X = x * cy - y * sy, Y = x * sy + y * cy; const Zs = z * cp - Y * sp, depth = Y * cp + z * sp;
      const s = Math.min(W_, H_) / 11; return [W_ / 2 + X * s, H_ / 2 - Zs * s, depth];
    };
    const line3 = (a, b, col, w = 2, dash) => { const A = proj(a), B = proj(b); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.restore(); };
    const arrow3 = (a, b, col, label) => { line3(a, b, col, 3); const A = proj(a), B = proj(b), an = Math.atan2(B[1] - A[1], B[0] - A[0]); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(B[0], B[1]); ctx.lineTo(B[0] - 11 * Math.cos(an - .4), B[1] - 11 * Math.sin(an - .4)); ctx.lineTo(B[0] - 11 * Math.cos(an + .4), B[1] - 11 * Math.sin(an + .4)); ctx.fill(); if (label) { ctx.font = M.F('600 13px "IBM Plex Sans"'); ctx.fillText(label, B[0] + 6, B[1] - 6); } };
    const poly3 = (pts, fill, stroke) => { ctx.beginPath(); pts.map(proj).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); } };
    const pt3 = (p, col, label) => { const [x, y] = proj(p); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); if (label) { ctx.font = M.F('600 12px "IBM Plex Sans"'); ctx.fillText(label, x + 7, y - 7); } };
    const add = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]), mul = (a, k) => a.map(v => v * k), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = a => Math.hypot(...a);
    // parche de plano ax+by+cz=d
    function planePatch(n, d, size = 3.2) {
      const nn = norm(n); if (nn < 1e-9) return [];
      const p0 = mul(n, d / (nn * nn)); let u = Math.abs(n[0]) < .9 ? cross(n, [1, 0, 0]) : cross(n, [0, 1, 0]); u = mul(u, 1 / norm(u)); const v = mul(cross(n, u), 1 / nn);
      return [add(p0, add(mul(u, size), mul(v, size))), add(p0, add(mul(u, -size), mul(v, size))), add(p0, add(mul(u, -size), mul(v, -size))), add(p0, add(mul(u, size), mul(v, -size)))];
    }
    const inputs = {
      cross: `<label>u = (u₁, u₂, u₃)<input type="text" data-u value="2, 0, 0"></label><label>v = (v₁, v₂, v₃)<input type="text" data-v value="1, 2, 0"></label>`,
      plane: `<label>Plano π: a, b, c, d (ax+by+cz=d)<input type="text" data-p value="0, 0, 1, 1"></label><label>Recta r: punto P<input type="text" data-pto value="-2, -1, -1"></label><label>Recta r: vector director<input type="text" data-d value="2, 1, 2"></label>`,
      planes: `<label>π₁: a, b, c, d<input type="text" data-p1 value="1, 0, 1, 1"></label><label>π₂: a, b, c, d<input type="text" data-p2 value="0, 1, 1, 1"></label>`,
      dist: `<label>Plano π: a, b, c, d<input type="text" data-p value="1, 1, 1, 2"></label><label>Punto P<input type="text" data-pto value="2, 2, 3"></label>`,
      lines: `<label>r: punto P<input type="text" data-pto value="0, 0, 0"></label><label>r: vector u<input type="text" data-u value="1, 1, 0"></label><label>s: punto Q<input type="text" data-Q value="0, 2, 2"></label><label>s: vector v<input type="text" data-v value="1, -1, 0"></label>
        <select data-pre><option value="">Ejemplos…</option><option value="0,0,0|1,1,0|0,2,2|1,-1,0">Se cruzan</option><option value="0,0,0|1,1,0|0,2,0|1,-1,0">Secantes</option><option value="0,0,0|1,1,0|0,2,1|2,2,0">Paralelas</option><option value="0,0,0|1,1,0|2,2,0|-1,-1,0">Coincidentes</option></select>`,
    };
    const vec = (s, n = 3) => { const a = (ui.q(s)?.value || '').split(/[,;]/).map(t => +t.trim()); return a.length >= n && a.every(isFinite) ? a.slice(0, n) : Array(n).fill(0); };
    const c = () => M.colors();
    function axes(col) {
      const L = 4.5; [[[L, 0, 0], 'X'], [[0, L, 0], 'Y'], [[0, 0, L], 'Z']].forEach(([e, l]) => { line3(mul(e, -1), e, col.line2, 1); const [x, y] = proj(e); ctx.fillStyle = col.ink3; ctx.font = M.F('600 12px "IBM Plex Mono"'); ctx.fillText(l, x + 4, y); });
      for (let i = -4; i <= 4; i++) { line3([i, -4, 0], [i, 4, 0], alpha(col.line, .9), .6); line3([-4, i, 0], [4, i, 0], alpha(col.line, .9), .6); }
    }
    function draw() {
      if (!W_) return; const col = c(); ctx.clearRect(0, 0, W_, H_); axes(col);
      const mode = ui.q('[data-mode]').value; let out = '';
      const F = v => `(${v.map(x => fmt(x, 2)).join('; ')})`;
      if (mode === 'cross') {
        const u = vec('[data-u]'), v = vec('[data-v]'), w = cross(u, v);
        poly3([[0, 0, 0], u, add(u, v), v], alpha(col.prob, .25), col.prob);
        arrow3([0, 0, 0], u, col.ana, 'u'); arrow3([0, 0, 0], v, col.alg, 'v'); arrow3([0, 0, 0], mul(w, 1 / Math.max(1, norm(w) / 4)), col.geo, 'u×v');
        const ang = Math.acos(Math.max(-1, Math.min(1, dot(u, v) / (norm(u) * norm(v) || 1)))) * 180 / Math.PI;
        out = `u·v = <b>${fmt(dot(u, v))}</b>  (escalar)\nángulo(u,v) = ${fmt(ang, 2)}°\nu×v = <b>${F(w)}</b>\n|u×v| = ${fmt(norm(w), 3)} = área paralelogramo\nÁrea triángulo = ${fmt(norm(w) / 2, 3)}\nu×v ⟂ u y ⟂ v (regla mano derecha)`;
      } else if (mode === 'lines') {
        const P = vec('[data-pto]'), u = vec('[data-u]'), Q = vec('[data-Q]'), v = vec('[data-v]'), PQ = sub(Q, P);
        const nu = norm(u) || 1, nv = norm(v) || 1;
        line3(add(P, mul(u, -5 / nu)), add(P, mul(u, 5 / nu)), col.ana, 3); line3(add(Q, mul(v, -5 / nv)), add(Q, mul(v, 5 / nv)), col.alg, 3);
        pt3(P, col.ana, 'P'); pt3(Q, col.alg, 'Q'); arrow3(P, add(P, u), col.ana, 'u'); arrow3(Q, add(Q, v), col.alg, 'v');
        const w = cross(u, v), mix = dot(w, PQ);
        if (norm(w) < 1e-9) {
          const c2 = norm(cross(u, PQ)) < 1e-9;
          out = `rg(u, v) = 1 (u ∥ v)\nrg(u, v, PQ) = ${c2 ? 1 : 2}\n⇒ <b>${c2 ? 'COINCIDENTES' : 'PARALELAS'}</b>${c2 ? '' : `\nd(r,s) = |PQ×u|/|u| = ${fmt(norm(cross(PQ, u)) / nu, 4)}`}`;
        } else if (Math.abs(mix) < 1e-9) {
          // punto de corte: P + t u = Q + k v
          const t = dot(cross(PQ, v), w) / dot(w, w), X = add(P, mul(u, t)); pt3(X, col.prob, 'X');
          out = `rg(u, v) = 2\n[PQ, u, v] = 0 ⇒ rg(u, v, PQ) = 2\n⇒ <b>SECANTES</b> en X = (${X.map(x => fmt(x, 2)).join('; ')})\nángulo = ${fmt(Math.acos(Math.abs(dot(u, v)) / (nu * nv)) * 180 / Math.PI, 2)}°`;
        } else {
          // perpendicular común
          const a = dot(u, u), b = dot(u, v), c2 = dot(v, v), d = dot(u, PQ), e = dot(v, PQ), den = a * c2 - b * b;
          const t = (d * c2 - b * e) / den, k = (b * d - a * e) / den, R = add(P, mul(u, t)), S = add(Q, mul(v, k));
          line3(R, S, col.prob, 2.5, [5, 4]); pt3(R, col.prob); pt3(S, col.prob);
          out = `rg(u, v) = 2\n[PQ, u, v] = ${fmt(mix, 3)} ≠ 0 ⇒ rg = 3\n⇒ <b>SE CRUZAN</b>\nd(r,s) = |[PQ,u,v]| / |u×v|\n       = ${fmt(Math.abs(mix), 3)} / ${fmt(norm(w), 3)} = <b>${fmt(Math.abs(mix) / norm(w), 4)}</b>\n(naranja: perpendicular común)`;
        }
      } else if (mode === 'plane') {
        const pl = vec('[data-p]', 4), n = pl.slice(0, 3), P = vec('[data-pto]'), d = vec('[data-d]');
        poly3(planePatch(n, pl[3]), alpha(col.geo, .22), col.geo);
        line3(add(P, mul(d, -3)), add(P, mul(d, 3)), col.ana, 2.5); pt3(P, col.ana, 'P');
        const den = dot(n, d);
        if (Math.abs(den) > 1e-9) { const t = (pl[3] - dot(n, P)) / den, Q = add(P, mul(d, t)); pt3(Q, col.prob, 'Q'); out = `n·v = ${fmt(den)} ≠ 0 ⇒ <b>recta SECANTE</b>\nSustituyo r en π: t = ${fmt(t, 3)}\nQ = <b>${F(Q)}</b>\nángulo(r,π) = ${fmt(Math.asin(Math.abs(den) / (norm(n) * norm(d))) * 180 / Math.PI, 2)}°`; }
        else out = Math.abs(dot(n, P) - pl[3]) < 1e-9 ? 'n·v = 0 y P ∈ π ⇒ <b>recta CONTENIDA</b> en el plano' : 'n·v = 0 y P ∉ π ⇒ <b>recta PARALELA</b> al plano';
        arrow3(planePatch(n, pl[3]).length ? mul(n, pl[3] / dot(n, n)) : [0, 0, 0], add(mul(n, pl[3] / (dot(n, n) || 1)), mul(n, 1.5 / (norm(n) || 1))), col.geo, 'n');
      } else if (mode === 'planes') {
        const p1 = vec('[data-p1]', 4), p2 = vec('[data-p2]', 4), n1 = p1.slice(0, 3), n2 = p2.slice(0, 3);
        poly3(planePatch(n1, p1[3]), alpha(col.geo, .22), col.geo); poly3(planePatch(n2, p2[3]), alpha(col.alg, .22), col.alg);
        const dv = cross(n1, n2);
        if (norm(dv) > 1e-9) {
          // punto común: resolver con z o el componente mayor
          const k = [0, 1, 2].sort((a, b) => Math.abs(dv[b]) - Math.abs(dv[a]))[0], o = [0, 1, 2].filter(i => i !== k);
          const A = [[n1[o[0]], n1[o[1]]], [n2[o[0]], n2[o[1]]]], det = A[0][0] * A[1][1] - A[0][1] * A[1][0];
          const x0 = (p1[3] * A[1][1] - A[0][1] * p2[3]) / det, y0 = (A[0][0] * p2[3] - p1[3] * A[1][0]) / det;
          const P = [0, 0, 0]; P[o[0]] = x0; P[o[1]] = y0;
          line3(add(P, mul(dv, -4 / norm(dv))), add(P, mul(dv, 4 / norm(dv))), col.ana, 3);
          out = `rango(n₁,n₂) = 2 ⇒ <b>planos SECANTES</b>\nSe cortan en la recta r:\n  punto ${F(P)}\n  dirección n₁×n₂ = ${F(dv)}\nángulo = ${fmt(Math.acos(Math.abs(dot(n1, n2)) / (norm(n1) * norm(n2))) * 180 / Math.PI, 2)}°`;
        } else {
          const k = norm(n2) / norm(n1) * Math.sign(dot(n1, n2)); out = Math.abs(p2[3] - k * p1[3]) < 1e-9 ? '<b>planos COINCIDENTES</b>' : `<b>planos PARALELOS</b>\nd(π₁,π₂) = ${fmt(Math.abs(p2[3] / norm(n2) - Math.sign(dot(n1, n2)) * p1[3] / norm(n1)), 3)}`;
        }
      } else {
        const pl = vec('[data-p]', 4), n = pl.slice(0, 3), P = vec('[data-pto]');
        poly3(planePatch(n, pl[3]), alpha(col.geo, .22), col.geo);
        const t = (pl[3] - dot(n, P)) / dot(n, n), Q = add(P, mul(n, t));
        line3(P, Q, col.ana, 2.5, [6, 4]); pt3(P, col.ana, 'P'); pt3(Q, col.prob, "P'");
        out = `d(P,π) = |aP₁+bP₂+cP₃−d| / |n|\n= |${fmt(dot(n, P) - pl[3])}| / ${fmt(norm(n), 3)} = <b>${fmt(Math.abs(dot(n, P) - pl[3]) / norm(n), 4)}</b>\nProyección P' = ${F(Q)}\nSimétrico P'' = ${F(add(P, mul(n, 2 * t)))}`;
      }
      ui.q('[data-out]').innerHTML = out;
    }
    function setMode() {
      ui.q('[data-in]').innerHTML = inputs[ui.q('[data-mode]').value]; ui.q('[data-in]').querySelectorAll('input').forEach(i => i.addEventListener('input', draw));
      const pre = ui.q('[data-in] [data-pre]'); if (pre) pre.addEventListener('change', () => { if (!pre.value) return; const [P, u, Q, v] = pre.value.split('|'); ui.q('[data-pto]').value = P; ui.q('[data-u]').value = u; ui.q('[data-Q]').value = Q; ui.q('[data-v]').value = v; draw(); });
      draw();
    }
    if (opts.mode && inputs[opts.mode]) ui.q('[data-mode]').value = opts.mode;
    ui.q('[data-mode]').addEventListener('change', setMode);
    let drag = null;
    cv.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY, yaw, pitch]; cv.setPointerCapture(e.pointerId); spin = false; });
    cv.addEventListener('pointermove', e => { if (!drag) return; yaw = drag[2] + (e.clientX - drag[0]) * .01; pitch = Math.max(-1.4, Math.min(1.4, drag[3] + (e.clientY - drag[1]) * .01)); draw(); });
    cv.addEventListener('pointerup', () => drag = null);
    ui.q('[data-spin]').addEventListener('click', () => { spin = !spin; const t = () => { if (!spin) return; yaw += .01; draw(); requestAnimationFrame(t); }; t(); });
    window.addEventListener('themechange', draw);
    setMode();
  };













  W._ = { shell, slider, bindSliders, val, setVal, visible, h };
  window.W = W;
})();
