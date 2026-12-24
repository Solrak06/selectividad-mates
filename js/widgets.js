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

  /* =============== 2. Límites: acercamiento por izquierda y derecha =============== */
  W.limits = function (el) {
    const presets = [
      { f: '(x^2-1)/(x-1)', a: 1, n: 'Indeterminación 0/0 (evitable)' },
      { f: '1/(x-2)', a: 2, n: 'Asíntota vertical (±∞)' },
      { f: 'sin(x)/x', a: 0, n: 'sen x / x → 1' },
      { f: '(x+abs(x-1)-1)/(x-1)', a: 1, n: 'Salto finito (límites laterales ≠)' },
      { f: '(1+1/x)^x', a: 30, n: '(1+1/x)^x → e cuando x→∞' },
      { f: '(2x^2+1)/(x^2-4)', a: 25, n: 'Asíntota horizontal y = 2' }];
    const ui = shell(el, 'Límites: acércate a x = a por los dos lados', 'Límites', `
      <select data-pre>${presets.map((p, i) => `<option value="${i}">${p.n}</option>`).join('')}</select>
      ${slider('d', 'Distancia δ a «a»', 0.001, 2, 0.001, 1)}
      <button class="btn sm" data-play>Acercar</button>
      <div class="readout" data-out></div>`);
    let P = presets[0], f = compile(P.f);
    const p = new Plot(ui.cv, { xmin: -3, xmax: 5, ymin: -3, ymax: 5, draw });
    function draw(p) {
      const c = p.c, d = val(ui, 'd'), a = P.a;
      p.fn(f, c.ana, 3);
      p.vline(a, c.ink3);
      const xl = a - d, xr = a + d, yl = f(xl), yr = f(xr);
      [[xl, yl, c.alg], [xr, yr, c.geo]].forEach(([x, y, col]) => { if (isFinite(y)) { p.line(x, 0, x, y, col, 1, [3, 3]); p.line(p.v.xmin, y, x, y, alpha(col, .5), 1, [2, 4]); p.point(x, y, col, 6); } });
      const fa = f(a); if (!isFinite(fa)) { const L = (yl + yr) / 2; if (Math.abs(yl - yr) < .05 && isFinite(L)) p.point(a, L, c.ana, 6, true); }
      ui.q('[data-out]').innerHTML = `x → ${a}⁻ : f(${fmt(xl, 4)}) = <b>${fmt(yl, 5)}</b>\nx → ${a}⁺ : f(${fmt(xr, 4)}) = <b>${fmt(yr, 5)}</b>\nf(${a}) = ${isFinite(fa) ? fmt(fa, 5) : 'no existe'}`;
    }
    function load(i) { P = presets[i]; f = compile(P.f); const a = P.a; if (a > 10) p.setView({ xmin: -2, xmax: a + 15, ymin: -2, ymax: 6 }); else p.setView({ xmin: a - 4, xmax: a + 4, ymin: -4, ymax: 5 }); setVal(ui, 'd', a > 10 ? 2 : 1); if (a > 10) { ui.q('[data-k="d"]').max = 40; } else ui.q('[data-k="d"]').max = 2; p.redraw(); }
    ui.q('[data-pre]').addEventListener('change', e => load(+e.target.value));
    bindSliders(ui, () => p.redraw());
    ui.q('[data-play]').addEventListener('click', () => {
      const r = ui.q('[data-k="d"]'); let v = +r.max * .9; const end = P.a > 10 ? 39 : 0.002;
      const grow = P.a > 10; v = grow ? 1 : v;
      const tick = () => { v = grow ? v + .25 : v * .965; setVal(ui, 'd', v.toFixed(3)); p.redraw(); if (grow ? v < end : v > end) requestAnimationFrame(tick); };
      tick();
    });
    load(0);
  };

  /* =============== 3. Continuidad de funciones a trozos =============== */
  W.piecewise = function (el) {
    const ui = shell(el, 'Continuidad: ajusta los parámetros para «coser» la función', 'Continuidad', `
      <div class="readout">f(x) = x² + a  si x &lt; 1\nf(x) = b·x + 1  si x ≥ 1</div>
      ${slider('a', 'a', -3, 3, 0.1, -1)}${slider('b', 'b', -3, 3, 0.1, 2)}
      <div class="readout" data-out></div>
      <div class="small muted">Continua en x = 1 ⇔ lím⁻ = lím⁺ = f(1). Derivable si además coinciden las derivadas laterales (2·1 = b).</div>`);
    const p = new Plot(ui.cv, { xmin: -2.5, xmax: 3.5, ymin: -3, ymax: 6, draw });
    function draw(p) {
      const c = p.c, a = val(ui, 'a'), b = val(ui, 'b');
      p.fn(x => x * x + a, c.ana, 3, { to: 1 }); p.fn(x => b * x + 1, c.alg, 3, { from: 1 });
      const L = 1 + a, R = b + 1;
      p.point(1, L, c.ana, 6, true); p.point(1, R, c.alg, 6);
      const cont = Math.abs(L - R) < 1e-9, der = cont && Math.abs(b - 2) < 1e-9;
      ui.q('[data-out]').innerHTML = `lím x→1⁻ = 1 + a = <b>${fmt(L)}</b>\nlím x→1⁺ = b + 1 = <b>${fmt(R)}</b>\n${cont ? 'CONTINUA en x = 1' : `Discontinuidad de salto finito (salto = ${fmt(Math.abs(R - L))})`}\n${cont ? (der ? 'y DERIVABLE (f′(1⁻)=f′(1⁺)=2)' : `No derivable: f′(1⁻)=2, f′(1⁺)=${fmt(b)} (punto anguloso)`) : ''}`;
    }
    bindSliders(ui, () => p.redraw()); p.redraw();
  };

  /* =============== 4. Sumas de Riemann =============== */
  W.riemann = function (el) {
    const ui = shell(el, 'Integral definida como límite de sumas de rectángulos', 'Integrales', `
      <label>f(x) =<input type="text" data-f value="0.5x^2-x+2" spellcheck="false"></label>
      <div class="row"><label style="flex:1">a<input type="number" data-a value="0" step="0.5"></label><label style="flex:1">b<input type="number" data-b value="4" step="0.5"></label></div>
      ${slider('n', 'Número de rectángulos n', 1, 200, 1, 4)}
      <select data-m><option value="l">Extremo izquierdo</option><option value="r">Extremo derecho</option><option value="m" selected>Punto medio</option><option value="t">Trapecios</option></select>
      <button class="btn sm" data-play>n → ∞</button>
      <div class="readout" data-out></div>`);
    let f = compile(ui.q('[data-f]').value);
    const p = new Plot(ui.cv, { xmin: -1, xmax: 5, ymin: -1, ymax: 7, draw });
    function draw(p) {
      const c = p.c, a = +ui.q('[data-a]').value, b = +ui.q('[data-b]').value, n = val(ui, 'n'), m = ui.q('[data-m]').value;
      const dx = (b - a) / n; let S = 0;
      for (let i = 0; i < n; i++) {
        const x = a + i * dx;
        if (m === 't') { const y1 = f(x), y2 = f(x + dx); S += (y1 + y2) / 2 * dx; p.poly([[x, 0], [x, y1], [x + dx, y2], [x + dx, 0]], alpha(c.ana, .18), n < 60 ? alpha(c.ana, .7) : null, 1); }
        else { const xs = m === 'l' ? x : m === 'r' ? x + dx : x + dx / 2, y = f(xs); S += y * dx; p.rect(x, 0, dx, y, y >= 0 ? alpha(c.alg, .2) : alpha(c.bad, .2), n < 60 ? alpha(c.alg, .75) : null); }
      }
      p.fn(f, c.ana, 3);
      p.vline(a, c.ink3); p.vline(b, c.ink3);
      const I = simpson(f, a, b, 2000);
      ui.q('[data-out]').innerHTML = `Suma (n=${n}) = <b>${fmt(S, 5)}</b>\n∫ₐᵇ f(x)dx ≈ <b>${fmt(I, 5)}</b>\nError = ${fmt(Math.abs(S - I), 6)}`;
    }
    const upd = () => { try { f = compile(ui.q('[data-f]').value); } catch (e) { } p.redraw(); };
    ui.qa('input[type=text],input[type=number],select').forEach(i => i.addEventListener('input', upd));
    bindSliders(ui, () => p.redraw());
    ui.q('[data-play]').addEventListener('click', () => { let n = 1; const t = () => { setVal(ui, 'n', Math.round(n)); p.redraw(); n *= 1.06; if (n <= 200) setTimeout(t, 40); }; t(); });
    p.redraw();
  };

  /* =============== 5. Área entre curvas =============== */
  W.areaBetween = function (el, o = {}) {
    const ui = shell(el, 'Área entre dos curvas', 'Áreas', `
      <label>f(x) =<input type="text" data-f value="${o.f || '4-x^2'}" spellcheck="false"></label>
      <label>g(x) =<input type="text" data-g value="${o.g || 'x+2'}" spellcheck="false"></label>
      <div class="readout" data-out></div>
      <div class="small muted">1) Iguala f(x)=g(x) para hallar los cortes. 2) En cada tramo integra |f−g|. 3) Suma las áreas.</div>`);
    let f = compile(ui.q('[data-f]').value), g = compile(ui.q('[data-g]').value);
    const p = new Plot(ui.cv, { xmin: -4, xmax: 3, ymin: -3, ymax: 5, draw });
    function draw(p) {
      const c = p.c, r = roots(x => f(x) - g(x), -20, 20, 4000);
      let txt = `Cortes: ${r.map(v => fmt(v, 3)).join(', ') || 'ninguno'}\n`, A = 0;
      for (let i = 0; i + 1 < r.length; i++) {
        const a = r[i], b = r[i + 1], up = f((a + b) / 2) > g((a + b) / 2);
        p.fillBetween(f, g, a, b, alpha(up ? c.geo : c.prob, .28));
        const I = Math.abs(simpson(x => f(x) - g(x), a, b));
        A += I; txt += `∫[${fmt(a, 2)}; ${fmt(b, 2)}] |f−g| = ${fmt(I, 4)}\n`;
      }
      p.fn(f, c.ana, 3); p.fn(g, c.alg, 3);
      r.forEach(x => p.point(x, f(x), c.ink, 5));
      ui.q('[data-out]').innerHTML = txt + (r.length > 1 ? `ÁREA TOTAL = <b>${fmt(A, 4)}</b> u²` : 'Las curvas deben cortarse al menos dos veces');
    }
    ui.qa('input[type=text]').forEach(i => i.addEventListener('input', () => { try { f = compile(ui.q('[data-f]').value); g = compile(ui.q('[data-g]').value); } catch (e) { } p.redraw(); }));
    p.redraw();
  };

  /* =============== 6. Bolzano: bisección =============== */
  W.bolzano = function (el) {
    const ui = shell(el, 'Teorema de Bolzano y método de bisección', 'Teoremas', `
      <label>f(x) =<input type="text" data-f value="x^3+x-1" spellcheck="false"></label>
      <div class="row"><label style="flex:1">a<input type="number" data-a value="0" step="0.5"></label><label style="flex:1">b<input type="number" data-b value="1" step="0.5"></label></div>
      <div class="row"><button class="btn sm" data-step>Bisecar ›</button><button class="btn sm ghost" data-reset>Reiniciar</button></div>
      <div class="readout" data-out></div>
      <div class="small muted">Si f es continua en [a,b] y f(a)·f(b) &lt; 0 ⇒ ∃ c ∈ (a,b) con f(c) = 0.</div>`);
    let f, A, B, hist = [];
    const p = new Plot(ui.cv, { xmin: -1.5, xmax: 2.5, ymin: -2.5, ymax: 3, draw });
    function draw(p) {
      const c = p.c;
      p.rect(A, p.v.ymin, B - A, p.v.ymax - p.v.ymin, alpha(c.prob, .1));
      p.fn(f, c.ana, 3);
      hist.forEach(([a, b], i) => p.line(a, -0.15 * (i + 1) - .1, b, -0.15 * (i + 1) - .1, alpha(c.alg, .9), 3));
      p.point(A, f(A), f(A) < 0 ? c.bad : c.ok, 6); p.point(B, f(B), f(B) < 0 ? c.bad : c.ok, 6);
      const ok = f(A) * f(B) < 0;
      ui.q('[data-out]').innerHTML = `[a, b] = [${fmt(A, 6)}; ${fmt(B, 6)}]\nf(a) = ${fmt(f(A), 4)} · f(b) = ${fmt(f(B), 4)}\n${ok ? 'Cambio de signo → hay raíz' : 'Sin cambio de signo: Bolzano no asegura nada'}\nAmplitud = ${fmt(B - A, 6)}  · iteración ${hist.length}`;
    }
    function reset() { try { f = compile(ui.q('[data-f]').value); } catch (e) { return; } A = +ui.q('[data-a]').value; B = +ui.q('[data-b]').value; hist = []; p.redraw(); }
    ui.q('[data-step]').addEventListener('click', () => { if (f(A) * f(B) >= 0) return; const m = (A + B) / 2; hist.push([A, B]); if (f(A) * f(m) <= 0) B = m; else A = m; p.redraw(); });
    ui.q('[data-reset]').addEventListener('click', reset);
    ui.qa('input').forEach(i => i.addEventListener('change', reset));
    reset();
  };

  /* =============== 7. Teorema del valor medio / Rolle =============== */
  W.meanValue = function (el) {
    const ui = shell(el, 'Teorema del Valor Medio (Lagrange) y Rolle', 'Teoremas', `
      <label>f(x) =<input type="text" data-f value="x^3-3x^2+2x+1" spellcheck="false"></label>
      ${slider('a', 'a', -2, 3, 0.05, -0.2)}${slider('b', 'b', -1, 4, 0.05, 2.6)}
      <div class="readout" data-out></div>
      <div class="small muted">Existe c ∈ (a,b) donde la tangente es paralela a la secante: f′(c) = (f(b)−f(a))/(b−a). Si f(a)=f(b) es el T. de Rolle (f′(c)=0).</div>`);
    let f = compile(ui.q('[data-f]').value);
    const p = new Plot(ui.cv, { xmin: -1.5, xmax: 3.5, ymin: -1.5, ymax: 4, draw });
    function draw(p) {
      const c = p.c, a = val(ui, 'a'), b = val(ui, 'b'); if (b <= a) return p.fn(f, c.ana, 3);
      const m = (f(b) - f(a)) / (b - a);
      p.fn(f, c.ana, 3);
      p.fn(x => f(a) + m * (x - a), c.alg, 2, { dash: [6, 4] });
      p.point(a, f(a), c.alg, 6); p.point(b, f(b), c.alg, 6);
      const cs = roots(x => D(f, x) - m, a + 1e-6, b - 1e-6);
      cs.forEach(x => { p.fn(t => f(x) + m * (t - x), c.prob, 2); p.point(x, f(x), c.prob, 6); p.text('c', x, f(x), c.prob, { dy: -12, align: 'center' }); });
      ui.q('[data-out]').innerHTML = `Pendiente secante = <b>${fmt(m, 4)}</b>\nc = ${cs.map(v => fmt(v, 4)).join(' , ') || '—'}\n${Math.abs(f(a) - f(b)) < .05 ? '≈ Rolle: f(a) = f(b)' : ''}`;
    }
    ui.q('[data-f]').addEventListener('input', () => { try { f = compile(ui.q('[data-f]').value); } catch (e) { } p.redraw(); });
    bindSliders(ui, () => p.redraw()); p.redraw();
  };

  /* =============== 8. Optimización (caja sin tapa) =============== */
  W.optimization = function (el) {
    const ui = shell(el, 'Optimización: caja sin tapa a partir de una lámina 12×12', 'Optimización', `
      ${slider('x', 'Corte en las esquinas x', 0.05, 5.95, 0.05, 1)}
      <button class="btn sm" data-play>Barrer</button>
      <div class="readout" data-out></div>
      <div class="small muted">V(x) = x(12−2x)². V′(x) = 0 ⇒ x = 2 (x = 6 no vale). V″(2) &lt; 0 ⇒ máximo.</div>`, { height: 380 });
    const V = x => x * (12 - 2 * x) ** 2;
    const p = new Plot(ui.cv, { xmin: -0.5, xmax: 6.5, ymin: -20, ymax: 150, pan: false, draw });
    function draw(p) {
      const c = p.c, x = val(ui, 'x');
      p.fn(V, c.ana, 3); p.point(2, V(2), c.ok, 5); p.text('máx', 2, V(2), c.ok, { dy: -10, align: 'center' });
      p.vline(x, c.prob); p.point(x, V(x), c.prob, 7);
      // dibujo de la lámina (en píxeles)
      const ctx = p.ctx, s = 7, ox = p.W - 12 * s - 14, oy = 14;
      ctx.save(); ctx.fillStyle = alpha(c.alg, .12); ctx.strokeStyle = c.alg; ctx.lineWidth = 1.5;
      ctx.fillRect(ox, oy, 12 * s, 12 * s); ctx.strokeRect(ox, oy, 12 * s, 12 * s);
      ctx.fillStyle = c.card; ctx.strokeStyle = c.bad; ctx.setLineDash([3, 3]);
      [[0, 0], [12 - x, 0], [0, 12 - x], [12 - x, 12 - x]].forEach(([a, b]) => { ctx.fillRect(ox + a * s, oy + b * s, x * s, x * s); ctx.strokeRect(ox + a * s, oy + b * s, x * s, x * s); });
      ctx.restore();
      ui.q('[data-out]').innerHTML = `Base: ${fmt(12 - 2 * x, 2)} × ${fmt(12 - 2 * x, 2)}\nAltura: ${fmt(x, 2)}\nV(x) = <b>${fmt(V(x), 2)}</b>\nV′(x) = ${fmt(12 * x * x - 96 * x + 144, 2)}`;
    }
    bindSliders(ui, () => p.redraw());
    ui.q('[data-play]').addEventListener('click', () => { let x = .05; const t = () => { setVal(ui, 'x', x.toFixed(2)); p.redraw(); x += .04; if (x < 5.95) requestAnimationFrame(t); }; t(); });
    p.redraw();
  };

  /* =============== 9. Transformación lineal 2×2 =============== */
  W.linearMap = function (el) {
    const ui = shell(el, 'Una matriz 2×2 transforma el plano: el determinante es el factor de área', 'Matrices', `
      <div class="matin" style="grid-template-columns:1fr 1fr">
        <input type="number" data-m="0" value="2" step="0.1"><input type="number" data-m="1" value="1" step="0.1">
        <input type="number" data-m="2" value="0.5" step="0.1"><input type="number" data-m="3" value="1.5" step="0.1"></div>
      ${slider('t', 'Animación t', 0, 1, 0.01, 1)}
      <div class="row"><button class="btn sm" data-play>Transformar</button>
      <select data-pre style="flex:1"><option value="">Ejemplos…</option><option value="0,-1,1,0">Giro 90°</option><option value="1,1,0,1">Cizalla</option><option value="2,0,0,2">Homotecia ×2</option><option value="1,2,2,4">Singular (det 0)</option><option value="-1,0,0,1">Simetría eje Y</option></select></div>
      <div class="readout" data-out></div>`);
    const p = new Plot(ui.cv, { xmin: -5, xmax: 5, ymin: -4, ymax: 4, equal: true, draw });
    const get = () => [0, 1, 2, 3].map(i => +ui.q(`[data-m="${i}"]`).value || 0);
    function draw(p) {
      const c = p.c, [a, b, cc, d] = get(), t = val(ui, 't');
      const A = [1 + (a - 1) * t, b * t, cc * t, 1 + (d - 1) * t];
      const T = (x, y) => [A[0] * x + A[1] * y, A[2] * x + A[3] * y];
      p.ctx.save(); p.ctx.lineWidth = 1;
      for (let k = -8; k <= 8; k++) {
        const [x1, y1] = T(k, -8), [x2, y2] = T(k, 8); p.line(x1, y1, x2, y2, alpha(c.alg, .35), 1);
        const [x3, y3] = T(-8, k), [x4, y4] = T(8, k); p.line(x3, y3, x4, y4, alpha(c.alg, .35), 1);
      }
      p.ctx.restore();
      p.poly([T(0, 0), T(1, 0), T(1, 1), T(0, 1)], alpha(c.prob, .3), c.prob, 2);
      p.arrow(0, 0, ...T(1, 0), c.ana, 3); p.arrow(0, 0, ...T(0, 1), c.geo, 3);
      // un "dibujo" para ver orientación
      const F = [[.3, .3], [.3, 1.6], [1, 1.6], [.3, 1.6], [.3, 1], [.8, 1]].map(([x, y]) => T(x - 2.5, y - 2.5));
      p.ctx.save(); p.ctx.strokeStyle = c.ink; p.ctx.lineWidth = 2.5; p.ctx.beginPath(); F.forEach(([x, y], i) => i ? p.ctx.lineTo(p.X(x), p.Y(y)) : p.ctx.moveTo(p.X(x), p.Y(y))); p.ctx.stroke(); p.ctx.restore();
      const det = a * d - b * cc;
      ui.q('[data-out]').innerHTML = `|A| = ${fmt(a)}·${fmt(d)} − ${fmt(b)}·${fmt(cc)} = <b>${fmt(det)}</b>\nÁrea del cuadrado unidad → ${fmt(Math.abs(det))}\n${det === 0 ? '|A| = 0: el plano se aplasta en una recta.\n   A NO tiene inversa, rango < 2' : det < 0 ? 'det < 0: invierte la orientación (la F se refleja)' : 'det > 0: conserva la orientación'}\n${det !== 0 ? `A⁻¹ = 1/${fmt(det)} · (${fmt(d)}  ${fmt(-b)} ; ${fmt(-cc)}  ${fmt(a)})` : ''}`;
    }
    ui.qa('[data-m]').forEach(i => i.addEventListener('input', () => p.redraw()));
    ui.q('[data-pre]').addEventListener('change', e => { if (!e.target.value) return; e.target.value.split(',').forEach((v, i) => ui.q(`[data-m="${i}"]`).value = v); play(); });
    bindSliders(ui, () => p.redraw());
    function play() { let t = 0; const s = () => { setVal(ui, 't', t.toFixed(2)); p.redraw(); t += .02; if (t <= 1.001) requestAnimationFrame(s); }; s(); }
    ui.q('[data-play]').addEventListener('click', play);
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

  /* =============== 11. Sistemas 2×2 con parámetro: rectas =============== */
  W.lines2 = function (el) {
    const ui = shell(el, 'Discusión gráfica: ax + y = 2 ;  x + y = b', 'Sistemas', `
      ${slider('a', 'a', -3, 3, 0.1, 2)}${slider('b', 'b', -3, 4, 0.1, 1)}
      <div class="readout" data-out></div>
      <div class="small muted">Cada ecuación lineal en 2 incógnitas es una recta. Cortarse = SCD, paralelas = SI, coincidentes = SCI.</div>`);
    const p = new Plot(ui.cv, { xmin: -5, xmax: 5, ymin: -4, ymax: 5, equal: true, draw });
    function draw(p) {
      const c = p.c, a = val(ui, 'a'), b = val(ui, 'b');
      p.infLine(a, 1, 2, c.ana, 3); p.infLine(1, 1, b, c.alg, 3, Math.abs(a - 1) < 1e-9 && Math.abs(b - 2) < 1e-9 ? [8, 8] : null);
      const det = a - 1; let s;
      if (Math.abs(det) > 1e-9) { const x = (2 - b) / det, y = b - x; p.point(x, y, c.prob, 7); s = `|A| = a − 1 = ${fmt(det)} ≠ 0\n⇒ <b>S.C.D.</b>  (x, y) = (${fmt(x)}; ${fmt(y)})`; }
      else if (Math.abs(b - 2) < 1e-9) s = `a = 1 y b = 2: rectas coincidentes\n⇒ <b>S.C.I.</b> infinitas soluciones`;
      else s = `a = 1, b ≠ 2: rectas paralelas\n⇒ <b>S.I.</b> sin solución`;
      ui.q('[data-out]').innerHTML = s;
    }
    bindSliders(ui, () => p.redraw()); p.redraw();
  };

  /* =============== 12. Programación lineal =============== */
  W.linprog = function (el) {
    const ui = shell(el, 'Programación lineal: región factible y recta de nivel', 'Prog. lineal', `
      <label>Restricciones (una por línea)<textarea data-r rows="5" style="width:100%;font-family:var(--mono);font-size:.82rem;padding:6px;border:1px solid var(--line-2);border-radius:8px;background:var(--paper)">x + y <= 8
2x + y <= 12
x >= 0
y >= 0
y <= 6</textarea></label>
      <div class="row"><select data-t style="width:auto"><option>max</option><option>min</option></select><input type="text" data-z value="3x + 2y" style="flex:1"></div>
      <button class="btn sm accent" data-play>Desplazar recta de nivel</button>
      <div class="readout" data-out></div>`, { height: 400 });
    let C = [], verts = [], Z = [3, 2], level = null;
    const p = new Plot(ui.cv, { xmin: -1, xmax: 10, ymin: -1, ymax: 10, equal: true, draw });
    const parseLin = (s) => {
      s = s.replace(/\s/g, '').replace(/−/g, '-'); let a = 0, b = 0, k = 0;
      const terms = s.match(/[+-]?[^+-]+/g) || [];
      for (const t of terms) {
        const m = t.match(/^([+-]?)(\d*\.?\d*)\*?([xy]?)$/); if (!m) throw 0;
        const coef = (m[1] === '-' ? -1 : 1) * (m[2] === '' ? 1 : +m[2]);
        if (m[3] === 'x') a += coef; else if (m[3] === 'y') b += coef; else k += coef;
      }
      return [a, b, k];
    };
    function parse() {
      C = [];
      for (const line of ui.q('[data-r]').value.split('\n')) {
        const m = line.match(/^(.*?)(<=|>=|≤|≥|<|>|=)(.*)$/); if (!m) continue;
        try { const L = parseLin(m[1]), R = parseLin(m[3]); let a = L[0] - R[0], b = L[1] - R[1], c = R[2] - L[2]; const ge = />|≥/.test(m[2]); if (ge) { a = -a; b = -b; c = -c; } C.push({ a, b, c, s: line.trim() }); } catch (e) { }
      }
      try { const z = parseLin(ui.q('[data-z]').value); Z = [z[0], z[1]]; } catch (e) { }
      // vértices
      const BIG = 1e3, all = [...C, { a: 1, b: 0, c: BIG, art: 1 }, { a: -1, b: 0, c: BIG, art: 1 }, { a: 0, b: 1, c: BIG, art: 1 }, { a: 0, b: -1, c: BIG, art: 1 }];
      const pts = [];
      for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
        const A = all[i], B = all[j], det = A.a * B.b - A.b * B.a; if (Math.abs(det) < 1e-12) continue;
        const x = (A.c * B.b - A.b * B.c) / det, y = (A.a * B.c - A.c * B.a) / det;
        if (all.every(k => k.a * x + k.b * y <= k.c + 1e-7)) pts.push({ x, y, art: A.art || B.art });
      }
      const uniq = pts.filter((q, i) => pts.findIndex(r => Math.hypot(r.x - q.x, r.y - q.y) < 1e-7) === i);
      const cx = uniq.reduce((s, q) => s + q.x, 0) / uniq.length, cy = uniq.reduce((s, q) => s + q.y, 0) / uniq.length;
      verts = uniq.sort((a, b) => Math.atan2(a.y - cy, a.x - cx) - Math.atan2(b.y - cy, b.x - cx));
      level = null;
    }
    function opt() {
      if (!verts.length) return null;
      const mx = ui.q('[data-t]').value === 'max';
      let best = null; for (const v of verts) { const z = Z[0] * v.x + Z[1] * v.y; if (!best || (mx ? z > best.z + 1e-9 : z < best.z - 1e-9)) best = { ...v, z }; }
      const ties = verts.filter(v => Math.abs(Z[0] * v.x + Z[1] * v.y - best.z) < 1e-7);
      return { best, ties };
    }
    function draw(p) {
      const c = p.c;
      C.forEach(k => p.infLine(k.a, k.b, k.c, alpha(c.ink3, .7), 1.2));
      p.poly(verts.map(v => [v.x, v.y]), alpha(c.geo, .22), c.geo, 2);
      const o = opt();
      verts.filter(v => !v.art).forEach(v => { p.point(v.x, v.y, c.geo, 5); p.text(`(${fmt(v.x, 2)}; ${fmt(v.y, 2)})`, v.x, v.y, c.ink2, { dx: 6, dy: -6, font: '12px "IBM Plex Mono"' }); });
      if (level !== null && (Z[0] || Z[1])) p.infLine(Z[0], Z[1], level, c.ana, 2.5, [8, 5]);
      if (o && level !== null && Math.abs(level - o.best.z) < 1e-6) o.ties.forEach(v => p.point(v.x, v.y, c.ana, 8));
      let s = 'Vértices y valor de z:\n' + verts.filter(v => !v.art).map(v => `(${fmt(v.x, 2)}; ${fmt(v.y, 2)}) → z = ${fmt(Z[0] * v.x + Z[1] * v.y, 2)}`).join('\n');
      if (o) {
        if (o.best.art) s += `\n\nRegión no acotada: no existe ${ui.q('[data-t]').value === 'max' ? 'máximo' : 'mínimo'}.`;
        else s += `\n\n<b>Óptimo z = ${fmt(o.best.z, 3)}</b> en ${o.ties.map(v => `(${fmt(v.x, 2)}; ${fmt(v.y, 2)})`).join(' y ')}${o.ties.length > 1 ? '\n(infinitas soluciones: todo el segmento)' : ''}`;
      } else s = 'Región factible vacía';
      ui.q('[data-out]').innerHTML = s;
    }
    function play() {
      const o = opt(); if (!o) return; const lo = Math.min(0, ...verts.map(v => Z[0] * v.x + Z[1] * v.y)), target = o.best.z;
      const mx = ui.q('[data-t]').value === 'max'; let L = mx ? lo : Math.max(...verts.filter(v => !v.art).map(v => Z[0] * v.x + Z[1] * v.y)) * 1.3; const steps = 70, d = (target - L) / steps; let i = 0;
      const t = () => { level = L + d * i; p.redraw(); if (i++ < steps) requestAnimationFrame(t); else { level = target; p.redraw(); } }; t();
    }
    ui.qa('textarea,input,select').forEach(i => i.addEventListener('input', () => { parse(); p.redraw(); }));
    ui.q('[data-play]').addEventListener('click', play);
    parse(); p.redraw();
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

  /* =============== 14. Árbol de probabilidad / Bayes =============== */
  W.bayes = function (el) {
    const ui = shell(el, 'Probabilidad total y teorema de Bayes (diagrama de árbol)', 'Probabilidad', `
      ${slider('p1', 'P(A₁)', 0, 1, 0.01, 0.3)}${slider('p2', 'P(A₂)', 0, 1, 0.01, 0.5)}
      <div class="small muted" data-p3></div>
      ${slider('b1', 'P(B | A₁)', 0, 1, 0.01, 0.02)}${slider('b2', 'P(B | A₂)', 0, 1, 0.01, 0.03)}${slider('b3', 'P(B | A₃)', 0, 1, 0.01, 0.05)}
      <div class="readout" data-out></div>`, { height: 400 });
    const cv = ui.cv, ctx = cv.getContext('2d'); let W_, H_;
    new ResizeObserver(() => { const r = ui.stage.getBoundingClientRect(), d = devicePixelRatio || 1; W_ = r.width; H_ = r.height; cv.width = W_ * d; cv.height = H_ * d; ctx.setTransform(d, 0, 0, d, 0, 0); draw(); }).observe(ui.stage);
    function draw() {
      if (!W_) return; const c = M.colors();
      let p1 = val(ui, 'p1'), p2 = val(ui, 'p2'); if (p1 + p2 > 1) { p2 = +(1 - p1).toFixed(2); setVal(ui, 'p2', p2); }
      const p3 = Math.max(0, 1 - p1 - p2); ui.q('[data-p3]').textContent = `P(A₃) = 1 − P(A₁) − P(A₂) = ${fmt(p3, 2)}`;
      const P = [p1, p2, p3], B = [val(ui, 'b1'), val(ui, 'b2'), val(ui, 'b3')];
      const tot = P.reduce((s, p, i) => s + p * B[i], 0);
      ctx.clearRect(0, 0, W_, H_);
      const x0 = 24, x1 = W_ * .42, x2 = W_ * .8, y0 = H_ / 2, cols = [c.ana, c.alg, c.geo];
      const node = (x, y, t, col) => { ctx.fillStyle = c.card; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 15, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = c.ink; ctx.font = M.F('600 12px "IBM Plex Sans"'); ctx.textAlign = 'center'; ctx.fillText(t, x, y + 4); };
      const edge = (xa, ya, xb, yb, w, col, lab) => { ctx.strokeStyle = col; ctx.lineWidth = 1 + w * 9; ctx.globalAlpha = .75; ctx.beginPath(); ctx.moveTo(xa, ya); ctx.lineTo(xb, yb); ctx.stroke(); ctx.globalAlpha = 1; ctx.fillStyle = c.ink2; ctx.font = M.F('12px "IBM Plex Mono"'); ctx.textAlign = 'center'; ctx.fillText(lab, (xa + xb) / 2, (ya + yb) / 2 - 7); };
      P.forEach((p, i) => {
        const y = H_ * (i + .5) / 3; edge(x0, y0, x1, y, p, cols[i], fmt(p, 2));
        [[B[i], 'B', -1], [1 - B[i], 'B̄', 1]].forEach(([q, l, s]) => { const yy = y + s * H_ / 13; edge(x1, y, x2, yy, q * p * 2, cols[i], fmt(q, 2)); node(x2, yy, l, l === 'B' ? c.prob : c.line2); ctx.fillStyle = l === 'B' ? c.prob : c.ink3; ctx.font = M.F('600 12px "IBM Plex Mono"'); ctx.textAlign = 'left'; ctx.fillText(fmt(p * q, 4), x2 + 20, yy + 4); });
        node(x1, y, 'A' + (i + 1), cols[i]);
      });
      node(x0, y0, 'Ω', c.ink3);
      ui.q('[data-out]').innerHTML = `P(B) = Σ P(Aᵢ)·P(B|Aᵢ)\n     = <b>${fmt(tot, 4)}</b>  (prob. total)\n\nBayes: P(Aᵢ | B) = P(Aᵢ)P(B|Aᵢ) / P(B)\n` + P.map((p, i) => `P(A${i + 1}|B) = <b>${tot ? fmt(p * B[i] / tot, 4) : '—'}</b>`).join('\n');
    }
    bindSliders(ui, draw);
  };

  /* =============== 15. Distribución binomial =============== */
  W.binomial = function (el) {
    const ui = shell(el, 'Distribución binomial B(n, p) y aproximación normal', 'Distribuciones', `
      ${slider('n', 'n (ensayos)', 1, 60, 1, 10)}${slider('p', 'p (éxito)', 0.01, 0.99, 0.01, 0.3)}${slider('k', 'k: P(X ≤ k)', 0, 60, 1, 3)}
      <label style="flex-direction:row;gap:6px;align-items:center"><input type="checkbox" data-nm> Superponer normal N(np, √npq)</label>
      <div class="readout" data-out></div>`);
    const p = new Plot(ui.cv, { xmin: -1, xmax: 11, ymin: -0.03, ymax: 0.4, pan: false, draw });
    function draw(P) {
      const c = P.c, n = val(ui, 'n'), pr = val(ui, 'p'); let k = Math.min(val(ui, 'k'), n); ui.q('[data-k="k"]').max = n;
      const pm = []; let mx = 0; for (let i = 0; i <= n; i++) { pm.push(comb(n, i) * pr ** i * (1 - pr) ** (n - i)); mx = Math.max(mx, pm[i]); }
      if (Math.abs(P.v.xmax - (n + 1)) > .5 || Math.abs(P.v.ymax - mx * 1.25) > mx * .1) { P.v = { xmin: -1, xmax: n + 1, ymin: -mx * .08, ymax: mx * 1.25 }; }
      let cum = 0;
      pm.forEach((q, i) => { if (i <= k) cum += q; P.rect(i - .4, 0, .8, q, i <= k ? alpha(c.prob, .75) : alpha(c.ink3, .3), null); });
      const mu = n * pr, sd = Math.sqrt(n * pr * (1 - pr));
      if (ui.q('[data-nm]').checked && sd > 0) { P.fn(x => Math.exp(-((x - mu) ** 2) / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI)), c.ana, 2.5); }
      P.vline(mu, c.alg, 1.5);
      const approx = sd > 0 ? Phi((k + .5 - mu) / sd) : NaN;
      ui.q('[data-out]').innerHTML = `μ = np = <b>${fmt(mu, 3)}</b>\nσ = √(npq) = <b>${fmt(sd, 3)}</b>\nP(X = ${k}) = ${fmt(pm[k] ?? 0, 5)}\nP(X ≤ ${k}) = <b>${fmt(cum, 5)}</b>\nNormal (corr. continuidad):\n  P(X' ≤ ${k},5) ≈ ${fmt(approx, 5)}\n${n * pr > 5 && n * (1 - pr) > 5 ? 'np>5 y nq>5: buena aproximación' : 'np o nq ≤ 5: aprox. pobre'}`;
    }
    bindSliders(ui, () => p.redraw()); ui.q('[data-nm]').addEventListener('change', () => p.redraw()); p.redraw();
  };

  /* =============== 16. Distribución normal =============== */
  W.normal = function (el) {
    const ui = shell(el, 'Distribución normal N(μ, σ): tipificación y áreas', 'Distribuciones', `
      ${slider('mu', 'μ', -5, 5, 0.1, 0)}${slider('s', 'σ', 0.3, 4, 0.1, 1)}
      ${slider('a', 'a', -10, 10, 0.05, -1)}${slider('b', 'b', -10, 10, 0.05, 1)}
      <select data-t><option value="ab">P(a ≤ X ≤ b)</option><option value="lb">P(X ≤ b)</option><option value="ga">P(X ≥ a)</option></select>
      <div class="readout" data-out></div>`);
    const p = new Plot(ui.cv, { xmin: -5, xmax: 5, ymin: -0.05, ymax: 0.5, pan: false, draw });
    function draw(P) {
      const c = P.c, mu = val(ui, 'mu'), s = val(ui, 's'), t = ui.q('[data-t]').value;
      let a = val(ui, 'a'), b = val(ui, 'b'); if (t === 'lb') a = mu - 8 * s; if (t === 'ga') b = mu + 8 * s; if (a > b) [a, b] = [b, a];
      const f = x => Math.exp(-((x - mu) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
      P.v = { xmin: mu - 4.2 * s, xmax: mu + 4.2 * s, ymin: -f(mu) * .1, ymax: f(mu) * 1.3 };
      P.clear(); P.grid();
      P.fillBetween(f, () => 0, Math.max(a, P.v.xmin), Math.min(b, P.v.xmax), alpha(c.est, .35));
      P.fn(f, c.est, 3); P.vline(mu, c.ink3);
      [-1, 1, -2, 2].forEach(k => P.line(mu + k * s, 0, mu + k * s, f(mu + k * s), alpha(c.ink3, .6), 1, [2, 3]));
      const za = (a - mu) / s, zb = (b - mu) / s, pr = Phi(zb) - Phi(za);
      ui.q('[data-out]').innerHTML = `Tipificar: Z = (X − μ)/σ\n${t !== 'lb' ? `z_a = (${fmt(a, 2)} − ${fmt(mu, 2)})/${fmt(s, 2)} = ${fmt(za, 2)}\n` : ''}${t !== 'ga' ? `z_b = (${fmt(b, 2)} − ${fmt(mu, 2)})/${fmt(s, 2)} = ${fmt(zb, 2)}\n` : ''}Probabilidad = <b>${fmt(pr, 4)}</b>\n\nRegla 68–95–99,7:\n μ±σ: 0,6827 · μ±2σ: 0,9545`;
    }
    bindSliders(ui, () => p.redraw()); ui.q('[data-t]').addEventListener('change', () => p.redraw()); p.redraw();
  };

  /* =============== 17. Intervalos de confianza simulados =============== */
  W.confidence = function (el) {
    const ui = shell(el, 'Intervalos de confianza: ¿cuántos atrapan a μ?', 'Inferencia', `
      ${slider('n', 'Tamaño muestral n', 4, 400, 1, 36)}
      <select data-c><option value="0.90">90 %</option><option value="0.95" selected>95 %</option><option value="0.99">99 %</option></select>
      <div class="row"><button class="btn sm accent" data-go>Tomar 40 muestras</button><button class="btn sm" data-anim>Animar</button></div>
      <div class="readout" data-out></div>
      <div class="small muted">Población N(μ = 100, σ = 15). IC = ( x̄ − z·σ/√n , x̄ + z·σ/√n ).</div>`, { height: 420 });
    const mu = 100, sig = 15; let ivs = [];
    const p = new Plot(ui.cv, { xmin: 85, xmax: 115, ymin: 0, ymax: 41, pan: false, draw });
    p.labels = true;
    function sample() { const n = val(ui, 'n'); let s = 0; for (let i = 0; i < n; i++) s += mu + sig * randn(); return s / n; }
    function draw(P) {
      const c = P.c, n = val(ui, 'n'), cl = +ui.q('[data-c]').value, z = invPhi(1 - (1 - cl) / 2), E = z * sig / Math.sqrt(n);
      P.vline(mu, c.ink, 2, null);
      let hit = 0;
      ivs.forEach((m, i) => { const ok = Math.abs(m - mu) <= E; if (ok) hit++; P.line(m - E, i + 1, m + E, i + 1, ok ? c.geo : c.bad, 3); P.point(m, i + 1, ok ? c.geo : c.bad, 3); });
      ui.q('[data-out]').innerHTML = `z_{α/2} = <b>${fmt(z, 3)}</b>\nError máximo E = z·σ/√n = <b>${fmt(E, 3)}</b>\nAmplitud = 2E = ${fmt(2 * E, 3)}\n${ivs.length ? `Contienen a μ: <b>${hit}/${ivs.length}</b> (${fmt(100 * hit / ivs.length, 1)} %)` : ''}\n\nTamaño para E dado: n ≥ (z·σ/E)²`;
    }
    ui.q('[data-go]').addEventListener('click', () => { ivs = Array.from({ length: 40 }, sample); p.redraw(); });
    ui.q('[data-anim]').addEventListener('click', () => { ivs = []; const t = () => { ivs.push(sample()); p.redraw(); if (ivs.length < 40) setTimeout(t, 60); }; t(); });
    bindSliders(ui, () => p.redraw()); ui.q('[data-c]').addEventListener('change', () => p.redraw());
    ivs = Array.from({ length: 40 }, sample); p.redraw();
  };

  /* =============== 18. Distribución de la media muestral (TCL) =============== */
  W.sampling = function (el) {
    const ui = shell(el, 'Distribución de la media muestral: X̄ ~ N(μ, σ/√n)', 'Muestreo', `
      ${slider('n', 'n', 1, 100, 1, 4)}
      <div class="row"><button class="btn sm accent" data-go>+500 muestras</button><button class="btn sm ghost" data-r>Vaciar</button></div>
      <div class="readout" data-out></div>
      <div class="small muted">Población uniforme en [0, 10] (¡no normal!). Aun así, X̄ se acerca a una normal (Teorema Central del Límite).</div>`);
    let data = [];
    const p = new Plot(ui.cv, { xmin: 0, xmax: 10, ymin: 0, ymax: 1, pan: false, draw });
    function draw(P) {
      const c = P.c, n = val(ui, 'n'), mu = 5, s = 10 / Math.sqrt(12), se = s / Math.sqrt(n);
      const bins = 50, cnt = Array(bins).fill(0); data.forEach(v => { const b = Math.floor(v / 10 * bins); if (b >= 0 && b < bins) cnt[b]++; });
      const w = 10 / bins, dens = cnt.map(k => data.length ? k / (data.length * w) : 0), fpk = 1 / (se * Math.sqrt(2 * Math.PI));
      P.v.ymax = Math.max(fpk, ...dens) * 1.15; P.clear(); P.grid();
      dens.forEach((d, i) => P.rect(i * w, 0, w * .92, d, alpha(c.alg, .55)));
      P.fn(x => Math.exp(-((x - mu) ** 2) / (2 * se * se)) * fpk, c.ana, 2.5);
      ui.q('[data-out]').innerHTML = `Muestras: ${data.length}\nE[X̄] = μ = 5\nσ(X̄) = σ/√n = ${fmt(s, 3)}/√${n} = <b>${fmt(se, 3)}</b>\n${data.length ? `media obs. = ${fmt(data.reduce((a, b) => a + b, 0) / data.length, 3)}` : ''}`;
    }
    ui.q('[data-go]').addEventListener('click', () => { const n = val(ui, 'n'); for (let k = 0; k < 500; k++) { let s = 0; for (let i = 0; i < n; i++) s += Math.random() * 10; data.push(s / n); } p.redraw(); });
    ui.q('[data-r]').addEventListener('click', () => { data = []; p.redraw(); });
    bindSliders(ui, () => { data = []; p.redraw(); }); p.redraw();
  };

  /* =============== 19. Asíntotas =============== */
  W.asymptotes = function (el) {
    const ui = shell(el, 'Asíntotas de funciones racionales', 'Representación', `
      <select data-pre><option value="(x^2+1)/(x-1)">(x²+1)/(x−1) · vertical + oblicua</option><option value="(2x+1)/(x-3)">(2x+1)/(x−3) · vertical + horizontal</option><option value="x^2/(x^2-4)">x²/(x²−4) · dos verticales</option><option value="(x^3)/(x^2+1)">x³/(x²+1) · oblicua</option><option value="exp(x)/(x+1)">eˣ/(x+1) · horizontal por la izquierda</option></select>
      <label>f(x) =<input type="text" data-f value="(x^2+1)/(x-1)"></label>
      <div class="readout" data-out></div>`);
    let f = compile(ui.q('[data-f]').value);
    const p = new Plot(ui.cv, { xmin: -8, xmax: 8, ymin: -8, ymax: 10, draw });
    function draw(P) {
      const c = P.c; let s = '';
      // verticales: saltos grandes
      const vs = []; let prev = f(-30);
      for (let x = -30; x <= 30; x += 0.001 * 50) { const y = f(x); if ((!isFinite(y) || Math.abs(y) > 1e4) && !vs.some(v => Math.abs(v - x) < .1)) { let lo = x - .05, hi = x + .05; vs.push(Math.round(x * 1000) / 1000); } prev = y; }
      // refinar verticales con raíces de 1/f
      const vr = roots(x => 1 / f(x), -30, 30, 6000).filter(x => Math.abs(f(x + 1e-4)) > 1e3);
      vr.forEach(x => { P.vline(x, c.bad, 1.8, [6, 5]); s += `AV: x = ${fmt(x, 3)}\n`; });
      // horizontales / oblicuas
      [[1e5, '+∞'], [-1e5, '−∞']].forEach(([X, l]) => {
        const m = f(X) / X, n = f(X) - m * X;
        if (Math.abs(f(X)) < 1e4 && isFinite(f(X))) { P.hline(f(X), c.geo, 1.8, [6, 5]); s += `AH (x→${l}): y = ${fmt(f(X), 3)}\n`; }
        else if (isFinite(m) && Math.abs(m) > 1e-3 && Math.abs(m) < 1e3 && isFinite(n) && Math.abs(n) < 1e3) { P.fn(x => m * x + n, c.alg, 1.8, { dash: [6, 5] }); s += `AO (x→${l}): y = ${fmt(m, 3)}x ${n < 0 ? '−' : '+'} ${fmt(Math.abs(n), 3)}\n`; }
      });
      P.fn(f, c.ana, 3);
      ui.q('[data-out]').innerHTML = (s || 'Sin asíntotas detectadas') + '\nAV: lím f = ±∞ en x = a\nAH: lím x→±∞ f = k\nAO: m = lím f/x, n = lím (f − mx)';
    }
    const upd = () => { try { f = compile(ui.q('[data-f]').value); } catch (e) { } p.redraw(); };
    ui.q('[data-f]').addEventListener('input', upd);
    ui.q('[data-pre]').addEventListener('change', e => { ui.q('[data-f]').value = e.target.value; upd(); });
    p.redraw();
  };

  /* =============== Hero animado =============== */
  W.hero = function (el) {
    const cv = h('canvas'); el.appendChild(cv);
    const p = new Plot(cv, { xmin: -1, xmax: 9, ymin: -2.6, ymax: 3.4, pan: false, labels: false, draw });
    p.labels = false;
    let t = 0;
    const f = x => Math.sin(x) * 1.4 + 0.25 * x - .6 + .25 * Math.cos(2.3 * x);
    function draw(P) {
      const c = P.c; const x0 = 0.3 + (Math.sin(t * .35) * .5 + .5) * 7.6;
      const n = 6 + Math.round((Math.sin(t * .2) * .5 + .5) * 18), a = .5, b = x0, dx = (b - a) / n;
      for (let i = 0; i < n; i++) { const x = a + i * dx, y = f(x + dx / 2); P.rect(x, 0, dx, y, alpha(y >= 0 ? c.alg : c.ana, .13), alpha(y >= 0 ? c.alg : c.ana, .35)); }
      P.fn(x => Math.cos(x) * 1.4 + .25 - .575 * Math.sin(2.3 * x), alpha(c.geo, .7), 1.6, { dash: [4, 4] });
      P.fn(f, c.ink, 3);
      const y0 = f(x0), m = D(f, x0);
      P.line(x0 - 1.6, y0 - 1.6 * m, x0 + 1.6, y0 + 1.6 * m, c.ana, 2.5);
      P.vline(x0, alpha(c.ink3, .7), 1, [3, 4]);
      P.point(x0, y0, c.ana, 7);
      const right = P.X(x0) > P.W - 170;
      P.text(`f′(${fmt(x0, 1)}) = ${fmt(m, 2)}`, x0, y0, c.ana, { align: right ? 'right' : 'left', dx: right ? -12 : 12, dy: -14, font: '600 14px "IBM Plex Mono"', bg: alpha(c.card, .85) });
      P.text(`∫ ≈ ${fmt(simpson(f, a, b, 100), 2)}`, (a + b) / 2, -1.9, c.alg, { align: 'center', font: '600 14px "IBM Plex Mono"' });
    }
    let on = false, running = false;
    visible(el, v => { on = v; if (v && !running) { running = true; loop(); } });
    function loop() { if (!on || !document.body.contains(el)) { running = false; return; } t += 1 / 60; p.redraw(); requestAnimationFrame(loop); }
  };

  /* =============== 20. Producto de matrices animado =============== */
  W.matmul = function (el) {
    el.classList.add('widget');
    el.innerHTML = `<div class="wh">Producto de matrices: fila × columna</div>
      <div style="padding:16px;display:grid;gap:14px">
        <div class="row small muted">Dimensiones: A <select data-d="m"><option>1</option><option selected>2</option><option>3</option></select>×<select data-d="n"><option>1</option><option>2</option><option selected>3</option></select> · B n×<select data-d="p"><option>1</option><option selected>2</option><option>3</option></select></div>
        <div class="mm-row"><div data-A></div><span class="mm-op">·</span><div data-B></div><span class="mm-op">=</span><div data-C></div></div>
        <div class="readout" data-out style="min-height:48px"></div>
        <div class="row"><button class="btn sm accent" data-play>Animar producto</button><button class="btn sm" data-step>Paso a paso ›</button><button class="btn sm ghost" data-swap>Probar B·A</button></div>
      </div>`;
    const q = s => el.querySelector(s);
    let A = [[1, 2, 0], [-1, 3, 2]], B = [[2, 1], [0, -1], [4, 3]], k = -1, timer = null;
    const dims = () => [+q('[data-d="m"]').value, +q('[data-d="n"]').value, +q('[data-d="p"]').value];
    function resize() {
      const [m, n, p] = dims();
      const fit = (M, r, c) => Array.from({ length: r }, (_, i) => Array.from({ length: c }, (_, j) => M[i]?.[j] ?? Math.round(Math.random() * 6 - 2)));
      A = fit(A, m, n); B = fit(B, n, p); k = -1; render();
    }
    const grid = (M, name, hl) => `<div class="mm"><div class="mm-name">${name}</div><div class="mm-grid" style="grid-template-columns:repeat(${M[0].length},46px)">${M.map((r, i) => r.map((v, j) => `<input data-m="${name}" data-i="${i}" data-j="${j}" value="${v === null ? '' : v}" class="${hl(i, j) ? 'hl' : ''}" ${name === 'C' ? 'readonly' : ''}>`).join('')).join('')}</div></div>`;
    function render() {
      const [m, n, p] = dims(), ci = k >= 0 ? Math.floor(k / p) : -1, cj = k >= 0 ? k % p : -1;
      const C = Array.from({ length: m }, (_, i) => Array.from({ length: p }, (_, j) => (i * p + j <= k) ? A[i].reduce((s, a, t) => s + a * B[t][j], 0) : null));
      q('[data-A]').innerHTML = grid(A, 'A', i => i === ci); q('[data-B]').innerHTML = grid(B, 'B', (i, j) => j === cj); q('[data-C]').innerHTML = grid(C, 'C', (i, j) => i === ci && j === cj);
      q('[data-out]').innerHTML = k < 0 ? `Para obtener c<sub>ij</sub> se multiplica la fila i de A por la columna j de B, término a término, y se suma.\nA es ${m}×${n}, B es ${n}×${p} ⇒ A·B es ${m}×${p}.` :
        `c<sub>${ci + 1}${cj + 1}</sub> = ${A[ci].map((a, t) => `(${a})·(${B[t][cj]})`).join(' + ')} = <b>${A[ci].reduce((s, a, t) => s + a * B[t][cj], 0)}</b>`;
      el.querySelectorAll('input[data-m]').forEach(inp => inp.addEventListener('change', () => { const M = inp.dataset.m === 'A' ? A : B; M[+inp.dataset.i][+inp.dataset.j] = +inp.value || 0; render(); }));
    }
    const total = () => dims()[0] * dims()[2];
    q('[data-step]').addEventListener('click', () => { k = (k + 1) % total(); render(); });
    q('[data-play]').addEventListener('click', () => { clearInterval(timer); k = -1; timer = setInterval(() => { k++; render(); if (k >= total() - 1) clearInterval(timer); }, 1100); });
    q('[data-swap]').addEventListener('click', () => {
      const [m, n, p] = dims();
      if (p !== m) { q('[data-out]').innerHTML = `B·A no existe: B es ${n}×${p} y A es ${m}×${n}; harían falta ${p} = ${m}.`; return; }
      const BA = B.map(r => A[0].map((_, j) => r.reduce((s, b, t) => s + b * A[t][j], 0)));
      q('[data-out]').innerHTML = `B·A (${n}×${n}) = [ ${BA.map(r => r.join('  ')).join(' ; ')} ]\n⇒ en general A·B ≠ B·A (ni siquiera tienen el mismo tamaño aquí).`;
    });
    el.querySelectorAll('[data-d]').forEach(s => s.addEventListener('change', resize));
    render();
  };

  /* =============== 21. Regla de Sarrus animada =============== */
  W.sarrus = function (el) {
    const ui = shell(el, 'Determinante 3×3 por la regla de Sarrus', 'Determinantes', `
      <div class="matin" style="grid-template-columns:repeat(3,1fr)">${[1, 2, 3, 0, 1, 4, 5, 6, 0].map((v, i) => `<input type="text" data-c="${i}" value="${v}">`).join('')}</div>
      <div class="row"><button class="btn sm accent" data-play>Animar</button><button class="btn sm" data-step>Paso ›</button></div>
      <div class="readout" data-out></div>`, { height: 300 });
    const cv = ui.cv, ctx = cv.getContext('2d'); let W_, H_, k = 6, timer;
    new ResizeObserver(() => { const r = ui.stage.getBoundingClientRect(), d = devicePixelRatio || 1; W_ = r.width; H_ = r.height; cv.width = W_ * d; cv.height = H_ * d; ctx.setTransform(d, 0, 0, d, 0, 0); draw(); }).observe(ui.stage);
    const getM = () => { const v = [...ui.qa('[data-c]')].map(i => +i.value || 0); return [v.slice(0, 3), v.slice(3, 6), v.slice(6, 9)]; };
    const diags = [[[0, 0], [1, 1], [2, 2]], [[0, 1], [1, 2], [2, 0]], [[0, 2], [1, 0], [2, 1]], [[0, 2], [1, 1], [2, 0]], [[0, 0], [1, 2], [2, 1]], [[0, 1], [1, 0], [2, 2]]];
    function draw() {
      if (!W_) return; const col = window.M.colors(); const A = getM();
      ctx.clearRect(0, 0, W_, H_);
      const cw = Math.min(64, W_ / 6.5), x0 = (W_ - cw * 5) / 2, y0 = H_ / 2 - cw * 1.5;
      // matriz extendida (columnas 1 y 2 repetidas)
      ctx.font = M.F(`600 ${Math.round(cw * .34)}px "IBM Plex Mono"`); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) { ctx.fillStyle = j > 2 ? col.ink3 : col.ink; ctx.fillText(A[i][j % 3], x0 + cw * (j + .5), y0 + cw * (i + .5)); }
      ctx.strokeStyle = col.ink2; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + 4, y0); ctx.lineTo(x0 + 4, y0 + cw * 3); ctx.moveTo(x0 + cw * 3 - 4, y0); ctx.lineTo(x0 + cw * 3 - 4, y0 + cw * 3); ctx.stroke();
      for (let d = 0; d < Math.min(k, 6); d++) {
        const pos = d < 3 ? [0, 1, 2].map(i => [i, d + i]) : [0, 1, 2].map(i => [i, (d - 3) + 2 - i]);
        const colr = d < 3 ? col.ok : col.bad, active = d === k - 1;
        ctx.strokeStyle = window.M.alpha(colr, active ? .9 : .35); ctx.lineWidth = active ? 5 : 3; ctx.beginPath();
        pos.forEach(([i, j], t) => { const X = x0 + cw * (j + .5), Y = y0 + cw * (i + .5); t ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
      }
      const terms = diags.map((dg, d) => dg.reduce((p, [i, j]) => p * A[i][j], 1) * (d < 3 ? 1 : -1));
      const shown = terms.slice(0, Math.min(k, 6));
      ui.q('[data-out]').innerHTML = `Diagonales ↘ (+): ${diags.slice(0, 3).map((dg, d) => d < k ? `<b style="color:var(--ok)">${dg.map(([i, j]) => A[i][j]).join('·')}</b>` : '…').join(' + ')}\nDiagonales ↙ (−): ${diags.slice(3).map((dg, d) => d + 3 < k ? `<b style="color:var(--bad)">${dg.map(([i, j]) => A[i][j]).join('·')}</b>` : '…').join(' + ')}\n${k >= 6 ? `|A| = ${terms.slice(0, 3).join(' + ')} − (${terms.slice(3).map(t => -t).join(' + ')}) = <b>${terms.reduce((a, b) => a + b, 0)}</b>` : `Suma parcial = ${shown.reduce((a, b) => a + b, 0)}`}`;
    }
    ui.qa('[data-c]').forEach(i => i.addEventListener('input', draw));
    ui.q('[data-step]').addEventListener('click', () => { k = k >= 6 ? 1 : k + 1; draw(); });
    ui.q('[data-play]').addEventListener('click', () => { clearInterval(timer); k = 0; draw(); timer = setInterval(() => { k++; draw(); if (k >= 6) clearInterval(timer); }, 900); });
  };

  /* =============== 22. Diagrama de Venn =============== */
  W.venn = function (el) {
    const ui = shell(el, 'Sucesos y diagramas de Venn', 'Probabilidad', `
      ${slider('a', 'P(A)', 0.05, 0.9, 0.01, 0.5)}${slider('b', 'P(B)', 0.05, 0.9, 0.01, 0.4)}${slider('ab', 'P(A ∩ B)', 0, 0.9, 0.01, 0.2)}
      <select data-r><option value="union">A ∪ B</option><option value="inter">A ∩ B</option><option value="AminB">A − B = A ∩ B̄</option><option value="BminA">B − A</option><option value="none">Ā ∩ B̄ (ninguno)</option><option value="xor">Solo uno de los dos</option><option value="AgB">P(A | B)</option><option value="BgA">P(B | A)</option></select>
      <div class="readout" data-out></div>`, { height: 320 });
    const cv = ui.cv, ctx = cv.getContext('2d'); let W_, H_;
    new ResizeObserver(() => { const r = ui.stage.getBoundingClientRect(), d = devicePixelRatio || 1; W_ = r.width; H_ = r.height; cv.width = W_ * d; cv.height = H_ * d; ctx.setTransform(d, 0, 0, d, 0, 0); draw(); }).observe(ui.stage);
    const lens = (r1, r2, d) => { if (d >= r1 + r2) return 0; if (d <= Math.abs(r1 - r2)) return Math.PI * Math.min(r1, r2) ** 2; const a = Math.acos((d * d + r1 * r1 - r2 * r2) / (2 * d * r1)), b = Math.acos((d * d + r2 * r2 - r1 * r1) / (2 * d * r2)); return r1 * r1 * (a - Math.sin(2 * a) / 2) + r2 * r2 * (b - Math.sin(2 * b) / 2); };
    function draw() {
      if (!W_) return; const c = window.M.colors();
      let pa = val(ui, 'a'), pb = val(ui, 'b'), pab = val(ui, 'ab');
      const lo = Math.max(0, pa + pb - 1), hi = Math.min(pa, pb); if (pab > hi) { pab = hi; setVal(ui, 'ab', hi.toFixed(2)); } if (pab < lo) { pab = lo; setVal(ui, 'ab', lo.toFixed(2)); }
      const pad = 16, Rw = W_ - 2 * pad, Rh = H_ - 2 * pad, area = Rw * Rh * .9;
      const r1 = Math.sqrt(pa * area / Math.PI), r2 = Math.sqrt(pb * area / Math.PI), target = pab * area;
      let lo2 = Math.abs(r1 - r2), hi2 = r1 + r2; for (let i = 0; i < 50; i++) { const m = (lo2 + hi2) / 2; if (lens(r1, r2, m) > target) lo2 = m; else hi2 = m; }
      const d = (lo2 + hi2) / 2, cx = W_ / 2, cy = H_ / 2, x1 = cx - d / 2 + (r1 - r2) * .0, x2 = cx + d / 2;
      ctx.clearRect(0, 0, W_, H_);
      const reg = ui.q('[data-r]').value;
      const inA = (x, y) => (x - x1) ** 2 + (y - cy) ** 2 <= r1 * r1, inB = (x, y) => (x - x2) ** 2 + (y - cy) ** 2 <= r2 * r2;
      const sel = { union: (a, b) => a || b, inter: (a, b) => a && b, AminB: (a, b) => a && !b, BminA: (a, b) => b && !a, none: (a, b) => !a && !b, xor: (a, b) => a !== b, AgB: (a, b) => a && b, BgA: (a, b) => a && b }[reg];
      // sombreado por píxeles (rejilla de 3px)
      ctx.fillStyle = M.alpha(c.prob, .45);
      for (let x = pad; x < W_ - pad; x += 3) for (let y = pad; y < H_ - pad; y += 3) if (sel(inA(x, y), inB(x, y))) ctx.fillRect(x, y, 3, 3);
      ctx.strokeStyle = c.ink3; ctx.lineWidth = 1.5; ctx.strokeRect(pad, pad, Rw, Rh);
      if (reg === 'AgB' || reg === 'BgA') { ctx.save(); ctx.setLineDash([6, 4]); ctx.lineWidth = 3; ctx.strokeStyle = c.ink; ctx.beginPath(); reg === 'AgB' ? ctx.arc(x2, cy, r2, 0, 7) : ctx.arc(x1, cy, r1, 0, 7); ctx.stroke(); ctx.restore(); }
      ctx.lineWidth = 2.5; ctx.strokeStyle = c.ana; ctx.beginPath(); ctx.arc(x1, cy, r1, 0, 7); ctx.stroke(); ctx.strokeStyle = c.alg; ctx.beginPath(); ctx.arc(x2, cy, r2, 0, 7); ctx.stroke();
      ctx.font = M.F('700 16px "IBM Plex Sans"'); ctx.fillStyle = c.ana; ctx.fillText('A', x1 - r1 * .7, cy - r1 * .7); ctx.fillStyle = c.alg; ctx.fillText('B', x2 + r2 * .55, cy - r2 * .7); ctx.fillStyle = c.ink3; ctx.fillText('Ω', pad + 6, pad + 18);
      const u = pa + pb - pab, vals = { union: [u, 'P(A)+P(B)−P(A∩B)'], inter: [pab, 'dato'], AminB: [pa - pab, 'P(A)−P(A∩B)'], BminA: [pb - pab, 'P(B)−P(A∩B)'], none: [1 - u, '1 − P(A∪B)  (De Morgan)'], xor: [u - pab, 'P(A∪B) − P(A∩B)'], AgB: [pab / pb, 'P(A∩B)/P(B)'], BgA: [pab / pa, 'P(A∩B)/P(A)'] };
      const ind = Math.abs(pab - pa * pb) < 0.005;
      ui.q('[data-out]').innerHTML = `P = ${vals[reg][1]}\n  = <b>${fmt(vals[reg][0], 4)}</b>\n\nP(A)·P(B) = ${fmt(pa * pb, 4)} ${ind ? '= P(A∩B) ⇒ <b>independientes</b>' : '≠ P(A∩B) ⇒ dependientes'}\n${pab === 0 ? 'P(A∩B)=0 ⇒ <b>incompatibles</b>' : ''}`;
    }
    bindSliders(ui, draw); ui.q('[data-r]').addEventListener('change', draw);
  };

  /* =============== 23. Tabla de signos de f′ =============== */
  W.signChart = function (el, o = {}) {
    const ui = shell(el, 'Monotonía con la tabla de signos de f′', 'Monotonía', `
      <label>f(x) =<input type="text" data-f value="${o.f || 'x^3-3x^2-9x+5'}" spellcheck="false"></label>
      <select data-pre><option value="">Ejemplos…</option><option>x^3-3x^2-9x+5</option><option>x^4-2x^2</option><option>x/(x^2+1)</option><option>(x^2-3)/(x-2)</option><option>x*exp(-x)</option><option>x^2*ln(x)</option></select>
      <button class="btn sm" data-play>Recorrer la gráfica</button>
      <div class="readout" data-out></div>
      <div class="legend"><span><i style="background:var(--ok)"></i>crece (f′&gt;0)</span><span><i style="background:var(--bad)"></i>decrece (f′&lt;0)</span></div>`, { height: 400 });
    let f = compile(ui.q('[data-f]').value), xp = null, anim = null;
    const p = new Plot(ui.cv, { xmin: -4, xmax: 6, ymin: -30, ymax: 20, draw });
    function analyze(P) {
      const a = P.v.xmin, b = P.v.xmax, df = x => D(f, x);
      const crit = roots(df, a, b, 1500);
      const breaks = []; let prev = f(a);
      for (let i = 1; i <= 1500; i++) { const x = a + (b - a) * i / 1500, y = f(x); if ((!isFinite(y)) !== (!isFinite(prev)) || (isFinite(y) && isFinite(prev) && Math.abs(y - prev) > (P.v.ymax - P.v.ymin))) breaks.push(x); prev = y; }
      const pts = [...crit.map(x => ({ x, t: 'c' })), ...breaks.map(x => ({ x, t: 'b' }))].sort((u, v) => u.x - v.x);
      return pts;
    }
    function draw(P) {
      const c = P.c, pts = analyze(P), xs = [P.v.xmin, ...pts.map(q => q.x), P.v.xmax];
      const H = P.H, strip = 46;
      // curva coloreada por tramos
      for (let i = 0; i + 1 < xs.length; i++) { const m = (xs[i] + xs[i + 1]) / 2, s = D(f, m); P.fn(f, s > 0 ? c.ok : c.bad, 3, { from: xs[i] + 1e-6, to: xs[i + 1] - 1e-6 }); }
      pts.forEach(q => { if (q.t === 'c') { const y = f(q.x); P.point(q.x, y, c.ink, 5); } else P.vline(q.x, c.ink3); });
      // tira de signos (px)
      const ctx = P.ctx; ctx.save(); ctx.fillStyle = M.alpha(c.card, .94); ctx.fillRect(0, H - strip, P.W, strip); ctx.strokeStyle = c.line2; ctx.beginPath(); ctx.moveTo(0, H - strip); ctx.lineTo(P.W, H - strip); ctx.stroke();
      ctx.font = M.F('600 12px "IBM Plex Mono"'); ctx.textAlign = 'center';
      ctx.fillStyle = c.ink3; ctx.textAlign = 'left'; ctx.fillText("f′", 6, H - strip + 18); ctx.fillText('f', 6, H - 8); ctx.textAlign = 'center';
      for (let i = 0; i + 1 < xs.length; i++) {
        const m = (xs[i] + xs[i + 1]) / 2, s = D(f, m), X = (P.X(Math.max(xs[i], P.v.xmin)) + P.X(xs[i + 1])) / 2;
        ctx.fillStyle = s > 0 ? c.ok : c.bad; ctx.fillText(s > 0 ? '+' : '−', X, H - strip + 18); ctx.font = M.F('700 16px sans-serif'); ctx.fillText(s > 0 ? '↗' : '↘', X, H - 8); ctx.font = M.F('600 12px "IBM Plex Mono"');
      }
      pts.forEach(q => { const X = P.X(q.x); ctx.strokeStyle = c.line2; ctx.beginPath(); ctx.moveTo(X, H - strip); ctx.lineTo(X, H); ctx.stroke(); ctx.fillStyle = c.ink2; ctx.fillText(fmt(q.x, 2), X, H - strip - 4); });
      ctx.restore();
      if (xp !== null) { const y = f(xp), s = D(f, xp); if (isFinite(y)) { P.point(xp, y, s > 0 ? c.ok : c.bad, 7); P.fn(x => y + s * (x - xp), M.alpha(c.prob, .8), 1.5, { from: xp - 1, to: xp + 1 }); } }
      // texto
      let txt = '', ext = [];
      for (let i = 0; i + 1 < xs.length; i++) { const m = (xs[i] + xs[i + 1]) / 2, s = D(f, m); txt += `(${i ? fmt(xs[i], 2) : '−∞'}, ${i + 2 < xs.length ? fmt(xs[i + 1], 2) : '+∞'}): f′ ${s > 0 ? '> 0 ↗ crece' : '< 0 ↘ decrece'}\n`; }
      pts.filter(q => q.t === 'c').forEach(q => { const l = D(f, q.x - 1e-3), r = D(f, q.x + 1e-3); if (l > 0 && r < 0) ext.push(`Máx (${fmt(q.x, 2)}; ${fmt(f(q.x), 2)})`); else if (l < 0 && r > 0) ext.push(`Mín (${fmt(q.x, 2)}; ${fmt(f(q.x), 2)})`); });
      ui.q('[data-out]').innerHTML = txt + (ext.length ? '\n<b>' + ext.join('\n') + '</b>' : '\nSin extremos relativos visibles');
    }
    function fit() { const cr = roots(x => D(f, x), -10, 10, 2000); if (cr.length) { const a = Math.min(...cr), b = Math.max(...cr), w = Math.max(2.5, (b - a) * .6); p.v.xmin = a - w; p.v.xmax = b + w; } else { p.v.xmin = -5; p.v.xmax = 5; } const ys = []; for (let x = p.v.xmin; x <= p.v.xmax; x += (p.v.xmax - p.v.xmin) / 200) { const y = f(x); if (isFinite(y)) ys.push(y); } ys.sort((a, b) => a - b); if (ys.length > 10) { const lo = ys[Math.floor(ys.length * .2)], hi = ys[Math.floor(ys.length * .8)], m = (hi - lo) * .35 + .5; p.v.ymin = lo - m - (hi - lo) * .25; p.v.ymax = hi + m; } p.redraw(); }
    const upd = () => { try { f = compile(ui.q('[data-f]').value); } catch (e) { return; } fit(); };
    ui.q('[data-f]').addEventListener('input', upd);
    ui.q('[data-pre]').addEventListener('change', e => { if (e.target.value) { ui.q('[data-f]').value = e.target.value; upd(); } });
    ui.q('[data-play]').addEventListener('click', () => { cancelAnimationFrame(anim); xp = p.v.xmin; const t = () => { xp += (p.v.xmax - p.v.xmin) / 300; p.redraw(); if (xp < p.v.xmax) anim = requestAnimationFrame(t); else { xp = null; p.redraw(); } }; t(); });
    fit();
  };

  /* =============== 24. Función integral / Teorema fundamental =============== */
  W.accumulate = function (el) {
    const ui = shell(el, 'Función integral F(x) = ∫ₐˣ f(t) dt y Teorema Fundamental', 'Integrales', `
      <label>f(t) =<input type="text" data-f value="2-t" spellcheck="false"></label>
      <label>a (límite inferior)<input type="number" data-a value="0" step="0.5"></label>
      ${slider('x', 'x', -3, 6, 0.01, 1)}
      <button class="btn sm" data-play>Acumular</button>
      <div class="readout" data-out></div>
      <div class="legend"><span><i style="background:var(--ana)"></i>f</span><span><i style="background:var(--alg)"></i>F (área acumulada)</span></div>`);
    let f = compile(ui.q('[data-f]').value, ['t']);
    const p = new Plot(ui.cv, { xmin: -2, xmax: 6, ymin: -3, ymax: 4, draw });
    const F = (x, a) => simpson(f, a, x, 200);
    function draw(P) {
      const c = P.c, a = +ui.q('[data-a]').value || 0, x = val(ui, 'x');
      const lo = Math.min(a, x), hi = Math.max(a, x);
      P.fillBetween(t => Math.max(0, f(t)), () => 0, lo, hi, M.alpha(c.ok, .3)); P.fillBetween(t => Math.min(0, f(t)), () => 0, lo, hi, M.alpha(c.bad, .3));
      P.fn(f, c.ana, 2.5);
      // F trazada hasta x
      const pts = []; const N = 160; let Fprev = 0;
      P.fn(t => F(t, a), M.alpha(c.alg, .25), 1.5, { dash: [4, 4] });
      P.fn(t => F(t, a), c.alg, 3, { from: Math.min(a, x), to: Math.max(a, x) });
      const Fx = F(x, a); P.point(x, Fx, c.alg, 6); P.point(x, f(x), c.ana, 5); P.vline(x, c.ink3, 1);
      P.fn(t => Fx + f(x) * (t - x), M.alpha(c.prob, .9), 1.5, { from: x - .8, to: x + .8 });
      ui.q('[data-out]').innerHTML = `F(${fmt(x, 2)}) = ∫ de ${fmt(a)} a ${fmt(x, 2)} = <b>${fmt(Fx, 4)}</b>\n(área verde − área roja)\nF′(${fmt(x, 2)}) = pendiente de F = ${fmt(D(t => F(t, a), x), 3)}\nf(${fmt(x, 2)}) = ${fmt(f(x), 3)}  ← ¡coinciden! F′ = f\n${Math.abs(f(x)) < .05 ? '★ f(x)=0: F tiene aquí un extremo' : ''}`;
    }
    ui.qa('input[type=text],input[type=number]').forEach(i => i.addEventListener('input', () => { try { f = compile(ui.q('[data-f]').value, ['t']); } catch (e) { } p.redraw(); }));
    bindSliders(ui, () => p.redraw());
    ui.q('[data-play]').addEventListener('click', () => { let x = +ui.q('[data-a]').value || 0; const t = () => { x += .03; setVal(ui, 'x', x.toFixed(2)); p.redraw(); if (x < 5.9) requestAnimationFrame(t); }; t(); });
    p.redraw();
  };

  W._ = { shell, slider, bindSliders, val, setVal, visible, h };
  window.W = W;
})();
