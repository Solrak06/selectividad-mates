/* Cálculo exacto para el asistente: álgebra simbólica pequeña, sistemas, matrices, química y nota de acceso.
   No toca la página: se puede probar con node (pruebas/calculo.mjs). Los textos salen con LaTeX entre $...$. */
(function (raiz) {
  'use strict';
  /* ---------- fracciones ---------- */
  const mcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const q = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } if (!Number.isInteger(n) || !Number.isInteger(d)) return dec(n / d); const g = mcd(n, d); return { n: n / g, d: d / g }; };
  const dec = v => { if (Number.isInteger(v)) return { n: v, d: 1 }; let d = 1; while (d < 1e6 && Math.abs(v * d - Math.round(v * d)) > 1e-9) d *= 10; const n = Math.round(v * d), g = mcd(n, d); return { n: n / g, d: d / g }; };
  const qs = (a, b) => q(a.n * b.d + b.n * a.d, a.d * b.d), qm = (a, b) => q(a.n * b.n, a.d * b.d), qi = a => q(a.d, a.n), qv = a => a.n / a.d;
  const qTex = a => a.d === 1 ? `${a.n}` : `${a.n < 0 ? '-' : ''}\\frac{${Math.abs(a.n)}}{${a.d}}`;

  /* ---------- árbol: N número, V variable, C constante, S suma, P producto, W potencia, F función ---------- */
  const N = (n, d = 1) => ({ t: 'N', q: typeof n === 'object' ? n : q(n, d) }), V = n => ({ t: 'V', n }), C = n => ({ t: 'C', n });
  const S = a => ({ t: 'S', a }), P = a => ({ t: 'P', a }), W = (b, e) => ({ t: 'W', b, e }), F = (n, a) => ({ t: 'F', n, a });
  const UNO = N(1), CERO = N(0), es = (x, v) => x.t === 'N' && x.q.d === 1 && x.q.n === v;
  const clave = x => x.t === 'N' ? `${x.q.n}/${x.q.d}` : x.t === 'V' || x.t === 'C' ? x.n : x.t === 'F' ? `${x.n}(${clave(x.a)})` : x.t === 'W' ? `(${clave(x.b)})^(${clave(x.e)})` : `${x.t}[${x.a.map(clave).sort().join(',')}]`;
  const tiene = (x, v = 'x') => x.t === 'V' ? x.n === v : x.t === 'W' ? tiene(x.b, v) || tiene(x.e, v) : x.t === 'F' ? tiene(x.a, v) : x.a ? x.a.some(y => tiene(y, v)) : false;

  const FN = { sen: 'sen', sin: 'sen', cos: 'cos', tan: 'tg', tg: 'tg', ln: 'ln', log: 'log', arctan: 'arctg', arctg: 'arctg', atan: 'arctg', arcsen: 'arcsen', arcsin: 'arcsen', arccos: 'arccos', exp: 'exp', raiz: 'raiz', sqrt: 'raiz', abs: 'abs' };
  // tope de pasos por expresión: una torre como x^x^x^x… crece sin fin y dejaría la página parada
  let gasto = 0; const TOPE = 20000;
  function lee(src, vars = 'xyztnkabcm') {
    gasto = 0; if (String(src).length > 400) throw Error('Es demasiado larga');
    let s = String(src).toLowerCase().replace(/\\(left|right|,|;|!)/g, '').replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))').replace(/\\cdot|\\times/g, '*').replace(/\\/g, '')
      .replace(/[·×]/g, '*').replace(/[÷:]/g, '/').replace(/[−–]/g, '-').replace(/π/g, 'pi').replace(/√\s*\(/g, 'raiz(').replace(/√\s*([a-z0-9.,]+)/g, 'raiz($1)').replace(/raíz/g, 'raiz')
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => '^' + [...m].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')).replace(/⁻\^/g, '^-').replace(/\{/g, '(').replace(/\}/g, ')').replace(/\[/g, '(').replace(/\]/g, ')').replace(/(\d),(\d)/g, '$1.$2').replace(/\|([^|]+)\|/g, 'abs($1)').replace(/\*\*/g, '^');
    const tk = []; let i = 0; const pal = [...Object.keys(FN), 'pi', 'e', ...vars].sort((a, b) => b.length - a.length);
    while (i < s.length) {
      const c = s[i]; if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.]/.test(c)) { const m = s.slice(i).match(/^\d*\.?\d+|^\d+\.?/); if (!m) throw Error('número'); tk.push({ k: 'n', v: parseFloat(m[0]) }); i += m[0].length; continue; }
      if (/[a-z]/.test(c)) { const p = pal.find(w => s.startsWith(w, i)); if (!p) throw Error('No entiendo «' + s.slice(i).match(/^[a-z]+/)[0] + '»'); tk.push({ k: FN[p] ? 'f' : 'v', v: FN[p] || p }); i += p.length; continue; }
      if ('+-*/^()'.includes(c)) { tk.push({ k: c }); i++; continue; }
      throw Error('No entiendo «' + c + '»');
    }
    let j = 0; const ve = () => tk[j] && tk[j].k, come = k => { if (ve() !== k) throw Error('Falta «' + k + '»'); j++; };
    const suma = () => { let a = [term()]; while (ve() === '+' || ve() === '-') { const m = tk[j++].k === '-'; const t = term(); a.push(m ? P([N(-1), t]) : t); } return a.length > 1 ? S(a) : a[0]; };
    const term = () => { let a = [uni()]; for (;;) { const k = ve(); if (k === '*') { j++; a.push(uni()); } else if (k === '/') { j++; a.push(W(uni(), N(-1))); } else if (k === 'n' || k === 'v' || k === 'f' || k === '(') a.push(pot()); else break; } return a.length > 1 ? P(a) : a[0]; };
    const uni = () => { if (ve() === '-') { j++; return P([N(-1), uni()]); } if (ve() === '+') { j++; return uni(); } return pot(); };
    const pot = () => { const b = atom(); if (ve() === '^') { j++; const e = uni(); return W(b, e); } return b; };
    const atom = () => {
      const t = tk[j++]; if (!t) throw Error('Expresión incompleta');
      if (t.k === 'n') return N(dec(t.v)); if (t.k === 'v') return t.v === 'pi' || t.v === 'e' ? C(t.v) : V(t.v);
      if (t.k === '(') { const r = suma(); come(')'); return r; }
      if (t.k === 'f') {
        let e = null; if (ve() === '^') { j++; e = atom(); }
        let a; if (ve() === '(') { j++; a = suma(); come(')'); } else { const l = [pot()]; while (ve() === 'v' || (ve() === 'n')) l.push(pot()); a = l.length > 1 ? P(l) : l[0]; }
        const r = t.v === 'raiz' ? W(a, N(1, 2)) : t.v === 'exp' ? W(C('e'), a) : F(t.v, a); return e ? W(r, e) : r;
      }
      throw Error('No esperaba «' + t.k + '»');
    };
    const r = suma(); if (j < tk.length) throw Error('Sobra algo al final'); return r;
  }

  /* ---------- simplificación ---------- */
  function simp(x) {
    if (++gasto > TOPE) throw Error('Es demasiado larga');
    if (x.t === 'N' || x.t === 'V' || x.t === 'C') return x;
    if (x.t === 'F') { const a = simp(x.a); if (x.n === 'ln') { if (es(a, 1)) return CERO; if (a.t === 'C' && a.n === 'e') return UNO; if (a.t === 'W' && a.b.t === 'C' && a.b.n === 'e') return a.e; } if ((x.n === 'sen' || x.n === 'tg' || x.n === 'arctg') && es(a, 0)) return CERO; if (x.n === 'cos' && es(a, 0)) return UNO; return F(x.n, a); }
    if (x.t === 'W') {
      const b = simp(x.b), e = simp(x.e);
      if (es(e, 0)) return UNO; if (es(e, 1)) return b; if (es(b, 1)) return UNO;
      if (b.t === 'N' && e.t === 'N') { if (e.q.d === 1 && Math.abs(e.q.n) <= 40 && !(b.q.n === 0 && e.q.n < 0)) { const r = q(b.q.n ** Math.abs(e.q.n), b.q.d ** Math.abs(e.q.n)); return N(e.q.n < 0 ? qi(r) : r); } if (e.q.d === 2 && b.q.n > 0) { const n = Math.sqrt(b.q.n), d = Math.sqrt(b.q.d); if (Number.isInteger(n) && Number.isInteger(d)) return simp(W(N(n, d), N(e.q.n))); if (e.q.n === 1 && b.q.d === 1) { let k = 1; for (let i = 2; i * i <= b.q.n; i++) while (b.q.n / k / k % (i * i) === 0) k *= i; if (k > 1) return P([N(k), W(N(b.q.n / k / k), e)]); } } }
      if (b.t === 'W' && b.e.t === 'N' && e.t === 'N' && (e.q.d === 1)) return simp(W(b.b, N(qm(b.e.q, e.q))));
      if (b.t === 'W' && e.t === 'N' && e.q.d === 1) return simp(W(b.b, P([b.e, e])));
      if (b.t === 'P' && e.t === 'N' && e.q.d === 1) return simp(P(b.a.map(y => W(y, e))));
      if (b.t === 'C' && b.n === 'e' && e.t === 'F' && e.n === 'ln') return e.a;
      return W(b, e);
    }
    if (x.t === 'P') {
      let k = { n: 1, d: 1 }; const m = new Map();
      const mete = y => { if (y.t === 'P') return y.a.forEach(mete); if (y.t === 'N') { k = qm(k, y.q); return; } const [b, e] = y.t === 'W' ? [y.b, y.e] : [y, UNO]; const c = clave(b); m.has(c) ? m.get(c).e.push(e) : m.set(c, { b, e: [e] }); };
      x.a.map(simp).forEach(mete); if (k.n === 0) return CERO;
      const f = []; for (const { b, e } of m.values()) { const r = simp(W(b, e.length > 1 ? S(e) : e[0])); if (r.t === 'N') k = qm(k, r.q); else if (r.t === 'P') { r.a.forEach(y => y.t === 'N' ? (k = qm(k, y.q)) : f.push(y)); } else f.push(r); }
      if (!f.length) return N(k); if (k.n === 1 && k.d === 1) return f.length > 1 ? P(f) : f[0];
      if (f.length === 1 && f[0].t === 'S') return simp(S(f[0].a.map(y => P([N(k), y]))));
      return P([N(k), ...f]);
    }
    let k = { n: 0, d: 1 }; const m = new Map();
    const mete = y => { if (y.t === 'S') return y.a.forEach(mete); if (y.t === 'N') { k = qs(k, y.q); return; } let c = { n: 1, d: 1 }, r = y; if (y.t === 'P' && y.a[0].t === 'N') { c = y.a[0].q; const z = y.a.slice(1); r = z.length > 1 ? P(z) : z[0]; } const h = clave(r); m.has(h) ? (m.get(h).c = qs(m.get(h).c, c)) : m.set(h, { r, c }); };
    x.a.map(simp).forEach(mete);
    const f = []; for (const { r, c } of m.values()) if (c.n) f.push(c.n === 1 && c.d === 1 ? r : P([N(c), ...(r.t === 'P' ? r.a : [r])]));
    if (k.n) f.push(N(k)); return !f.length ? CERO : f.length === 1 ? f[0] : S(f);
  }

  /* ---------- polinomios en x: [a0, a1, a2…] con fracciones, o null ---------- */
  const pSuma = (a, b) => Array.from({ length: Math.max(a.length, b.length) }, (_, i) => qs(a[i] || q(0), b[i] || q(0)));
  const pMul = (a, b) => { const r = Array(a.length + b.length - 1).fill(q(0)); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] = qs(r[i + j], qm(x, y)); })); return r; };
  const poda = a => { a = a.slice(); while (a.length > 1 && !a[a.length - 1].n) a.pop(); return a; };
  function poli(x, v = 'x') {
    if (x.t === 'N') return [x.q]; if (x.t === 'V') return x.n === v ? [q(0), q(1)] : null;
    if (x.t === 'S') { let r = [q(0)]; for (const y of x.a) { const p = poli(y, v); if (!p) return null; r = pSuma(r, p); } return poda(r); }
    if (x.t === 'P') { let r = [q(1)]; for (const y of x.a) { const p = poli(y, v); if (!p) return null; r = pMul(r, p); } return poda(r); }
    if (x.t === 'W' && x.e.t === 'N' && x.e.q.d === 1 && x.e.q.n >= 0 && x.e.q.n <= 12) { const p = poli(x.b, v); if (!p) return null; let r = [q(1)]; for (let i = 0; i < x.e.q.n; i++) r = pMul(r, p); return poda(r); }
    return null;
  }
  const dePoli = (p, v = 'x') => simp(S(p.map((c, i) => P([N(c), W(V(v), N(i))])).reverse()));
  const pEval = (p, x) => p.reduceRight((a, c) => a * x + qv(c), 0), pEvalQ = (p, x) => p.reduceRight((a, c) => qs(qm(a, x), c), q(0));
  const pDiv = (a, b) => { a = a.slice(); const c = []; for (let i = a.length - b.length; i >= 0; i--) { const k = qm(a[i + b.length - 1], qi(b[b.length - 1])); c[i] = k; b.forEach((y, j) => { a[i + j] = qs(a[i + j], qm(q(-1), qm(k, y))); }); } return [c.length ? c : [q(0)], poda(a.slice(0, Math.max(1, b.length - 1)))]; };
  // numerador y denominador
  function partes(x) { if (x.t === 'W' && x.e.t === 'N' && x.e.q.n < 0) return [UNO, simp(W(x.b, N(q(-x.e.q.n, x.e.q.d))))]; if (x.t !== 'P') return [x, UNO]; const n = [], d = []; x.a.forEach(y => { if (y.t === 'N') { if (y.q.n !== 1) n.push(N(y.q.n)); if (y.q.d !== 1) d.push(N(y.q.d)); } else { const [a, b] = partes(y); if (!es(a, 1)) n.push(a); if (!es(b, 1)) d.push(b); } }); const j = l => !l.length ? UNO : l.length > 1 ? P(l) : l[0]; return [j(n), j(d)]; }
  // Deja una fracción con el numerador desarrollado y saca e^u factor común
  function bonito(x) {
    x = simp(x); const p = poli(x); if (p) return dePoli(p);
    if (x.t === 'S') {
      const ex = x.a.map(y => (y.t === 'P' ? y.a : [y]).find(z => z.t === 'W' && z.b.t === 'C' && z.b.n === 'e' && tiene(z.e)));
      if (ex.every(Boolean) && new Set(ex.map(clave)).size === 1) { const r = simp(S(x.a.map(y => P([y, W(ex[0].b, P([N(-1), ex[0].e]))])))); return simp(P([bonito(r), ex[0]])); }
      const pr = x.a.map(partes); if (pr.some(([, d]) => tiene(d))) {
        const den = []; pr.forEach(([, d]) => { (d.t === 'P' ? d.a : [d]).forEach(y => { if (y.t === 'N') return; const [b, e] = y.t === 'W' ? [y.b, y.e] : [y, UNO]; const k = den.find(z => clave(z.b) === clave(b)); if (!k) den.push({ b, e }); else if (e.t === 'N' && k.e.t === 'N' && qv(e.q) > qv(k.e.q)) k.e = e; }); });
        const D = simp(P(den.map(z => W(z.b, z.e)))), num = simp(S(x.a.map(y => P([y, D])))), pn = poli(num); if (pn || !tiene(partes(num)[1])) return junta(pn ? dePoli(pn) : num, D);
      }
    }
    if (x.t === 'P') { const [n, d] = partes(x); if (tiene(d)) { const pn = poli(n); return junta(pn ? dePoli(pn) : n, d); } }
    return x;
  }
  const junta = (n, d) => { const pn = poli(n), pd = poli(d); if (pn && pd && pd.length > 1 && pn.length >= pd.length) { const [c, r] = pDiv(pn, pd); if (r.every(z => !z.n)) return dePoli(c); } const f = [n, ...(d.t === 'P' ? d.a : [d]).map(y => y.t === 'W' ? W(y.b, simp(P([N(-1), y.e]))) : W(y, N(-1)))]; return { t: 'P', a: f.filter(y => !es(y, 1)), junto: 1 }; };

  /* ---------- LaTeX y evaluación ---------- */
  const TX = { sen: '\\operatorname{sen}', cos: '\\cos', tg: '\\operatorname{tg}', ln: '\\ln', log: '\\log', arctg: '\\operatorname{arctg}', arcsen: '\\operatorname{arcsen}', arccos: '\\arccos' };
  const par = s => `\\left(${s}\\right)`;
  const grado = x => x.t === 'V' ? 1 : x.t === 'W' && x.b.t === 'V' && x.e.t === 'N' ? qv(x.e.q) : x.t === 'P' ? x.a.reduce((a, y) => a + grado(y), 0) : 0;
  function tex(x) {
    if (x.t === 'N') return qTex(x.q); if (x.t === 'V') return x.n; if (x.t === 'C') return x.n === 'pi' ? '\\pi' : 'e';
    if (x.t === 'F') return x.n === 'abs' ? `\\left|${tex(x.a)}\\right|` : x.a.t === 'F' && x.a.n === 'abs' ? TX[x.n] + tex(x.a) : `${TX[x.n]}${x.a.t === 'V' || x.a.t === 'N' && x.a.q.n >= 0 ? ' ' + tex(x.a) : par(tex(x.a))}`;
    if (x.t === 'W') {
      if (x.e.t === 'N' && x.e.q.n < 0) return `\\frac{1}{${tex(simp(W(x.b, N(q(-x.e.q.n, x.e.q.d)))))}}`;
      if (x.e.t === 'N' && x.e.q.d === 2) { const r = `\\sqrt{${tex(x.b)}}`; return x.e.q.n === 1 ? r : par(r) + `^{${x.e.q.n}}`; } if (x.e.t === 'N' && x.e.q.d === 3 && x.e.q.n === 1) return `\\sqrt[3]{${tex(x.b)}}`;
      if (x.b.t === 'F' && x.b.n !== 'abs') return `${TX[x.b.n]}^{${tex(x.e)}}${x.b.a.t === 'V' ? ' ' + tex(x.b.a) : par(tex(x.b.a))}`;
      return `${x.b.t === 'V' || x.b.t === 'C' || x.b.t === 'N' && x.b.q.d === 1 && x.b.q.n >= 0 ? tex(x.b) : par(tex(x.b))}^{${tex(x.e)}}`;
    }
    if (x.t === 'S') { const a = x.a.slice().sort((u, v) => grado(v) - grado(u)); if (a.length === 2 && tex(a[0])[0] === '-' && tex(a[1])[0] !== '-') a.reverse(); return a.map((y, i) => { const s = tex(y); return i && s[0] !== '-' ? '+' + s : s; }).join(''); }
    let neg = false, [n, d] = partes(x); const fac = z => (z.t === 'P' ? z.a : [z]).filter(y => !(y.t === 'N' && Math.abs(y.q.n) === 1 && y.q.d === 1 && (y.q.n < 0 ? (neg = !neg, true) : true)));
    const or = y => y.t === 'N' ? 0 : y.t === 'V' ? 1 : y.t === 'W' && y.b.t === 'V' ? 1 : y.t === 'S' ? 3 : y.t === 'F' ? 5 : y.t === 'W' && y.b.t === 'C' ? 4 : 2;
    const un = z => { const l = fac(z).sort((u, v) => or(u) - or(v)); if (l[0] && l[0].t === 'N' && l[0].q.n < 0) { neg = !neg; l[0] = N(q(-l[0].q.n, l[0].q.d)); } if (!l.length) return '1'; if (l.length === 1) return tex(l[0]); return l.map((y, i) => { const s = y.t === 'S' ? par(tex(y)) : tex(y); return i && /^\d/.test(s) ? '\\cdot ' + s : s; }).join(l.some(y => y.t === 'F') ? '\\,' : ''); };
    const A = un(n), B = es(d, 1) ? '' : un(d); return (neg ? '-' : '') + (B ? `\\frac{${A}}{${B}}` : A);
  }
  const val = (x, e) => x.t === 'N' ? qv(x.q) : x.t === 'V' ? e[x.n] : x.t === 'C' ? Math[x.n === 'pi' ? 'PI' : 'E'] : x.t === 'S' ? x.a.reduce((a, y) => a + val(y, e), 0) : x.t === 'P' ? x.a.reduce((a, y) => a * val(y, e), 1) : x.t === 'W' ? (() => { const b = val(x.b, e); if (x.e.t === 'N' && x.e.q.d === 3 && b < 0) return Math.cbrt(b) ** x.e.q.n; return b ** val(x.e, e); })() : { sen: Math.sin, cos: Math.cos, tg: Math.tan, ln: Math.log, log: Math.log10, arctg: Math.atan, arcsen: Math.asin, arccos: Math.acos, abs: Math.abs }[x.n](val(x.a, e));

  /* ---------- derivadas ---------- */
  const D1 = { sen: a => F('cos', a), cos: a => P([N(-1), F('sen', a)]), tg: a => W(F('cos', a), N(-2)), ln: a => W(a, N(-1)), log: a => W(P([a, F('ln', N(10))]), N(-1)), arctg: a => W(S([UNO, W(a, N(2))]), N(-1)), arcsen: a => W(S([UNO, P([N(-1), W(a, N(2))])]), N(-1, 2)), arccos: a => P([N(-1), W(S([UNO, P([N(-1), W(a, N(2))])]), N(-1, 2))]), abs: a => P([a, W(F('abs', a), N(-1))]) };
  function der(x, v = 'x') {
    if (!tiene(x, v)) return CERO; if (x.t === 'V') return UNO; if (x.t === 'S') return S(x.a.map(y => der(y, v)));
    if (x.t === 'P') return S(x.a.map((y, i) => P([...x.a.slice(0, i), der(y, v), ...x.a.slice(i + 1)])));
    if (x.t === 'F') return P([D1[x.n](x.a), der(x.a, v)]);
    if (!tiene(x.e, v)) return P([x.e, W(x.b, S([x.e, N(-1)])), der(x.b, v)]);
    if (!tiene(x.b, v)) return P([x, F('ln', x.b), der(x.e, v)]);
    return P([x, S([P([der(x.e, v), F('ln', x.b)]), P([x.e, der(x.b, v), W(x.b, N(-1))])])]);
  }
  function derivada(src, v = 'x') {
    const f = simp(typeof src === 'string' ? lee(src) : src), r = bonito(der(f, v)), pasos = [], [n, d] = partes(f), T = y => `$${tex(y)}$`, DD = y => bonito(der(y, v));
    if (poli(f)) pasos.push('Es un polinomio: deriva cada término con $(x^n)\'=n\\,x^{n-1}$.');
    else if (tiene(d, v)) { if (tiene(n, v)) { pasos.push('Es un cociente: $\\left(\\frac uv\\right)\'=\\frac{u\'v-uv\'}{v^2}$.'); pasos.push(`$u=${tex(n)}$, $u'=${tex(DD(n))}$; $v=${tex(d)}$, $v'=${tex(DD(d))}$.`); } else { pasos.push(`El numerador es constante: $\\left(\\frac kv\\right)'=-\\frac{k\\,v'}{v^2}$, con $v=${tex(d)}$ y $v'=${tex(DD(d))}$.`); } }
    else if (f.t === 'S') { pasos.push('Es una suma: deriva término a término.'); f.a.forEach(y => pasos.push(`$\\left(${tex(y)}\\right)'=${tex(DD(y))}$`)); }
    else if (f.t === 'P' && f.a.filter(y => tiene(y, v)).length > 1) { const k = f.a.filter(y => tiene(y, v)), u = k[0], w = k.length > 2 ? P(k.slice(1)) : k[1]; pasos.push('Es un producto: $(u\\,v)\'=u\'v+u\\,v\'$.'); pasos.push(`$u=${tex(u)}$, $u'=${tex(DD(u))}$; $v=${tex(w)}$, $v'=${tex(DD(w))}$.`); }
    else { const g = f.t === 'P' ? f.a.find(y => tiene(y, v)) : f, den = g.t === 'F' ? g.a : g.t === 'W' ? (tiene(g.b, v) ? g.b : g.e) : null; if (g.t === 'W' && tiene(g.b, v) && tiene(g.e, v)) pasos.push('La variable está en la base y en el exponente: toma logaritmos, $\\ln y=g\\,\\ln f$, y deriva los dos lados.'); else if (den && den.t !== 'V') pasos.push(`Regla de la cadena: deriva por fuera y multiplica por la derivada de lo de dentro. Dentro está ${T(den)}, y su derivada es ${T(DD(den))}.`); else pasos.push('Derivada inmediata.'); }
    return { f, r, tex: tex(r), texF: tex(f), pasos };
  }

  /* ---------- integrales ---------- */
  const lin = (x, v = 'x') => { const p = poli(x, v); return p && p.length === 2 ? p : null; };
  function prim(x, info) {
    x = simp(x); if (!tiene(x)) return P([x, V('x')]);
    if (x.t === 'S') { const r = []; for (const y of x.a) { const z = prim(y, info); if (!z) return prac(x, info); r.push(z); } return S(r); }
    if (x.t === 'P') { const k = x.a.filter(y => !tiene(y)), m = x.a.filter(y => tiene(y)); if (k.length) { const z = prim(m.length > 1 ? P(m) : m[0], info); return z && P([...k, z]); } }
    const p = poli(x); if (p) { info.add('potencia'); return S(p.map((c, i) => P([N(qm(c, q(1, i + 1))), W(V('x'), N(i + 1))]))); }
    if (x.t === 'W' && x.e.t === 'N') { const l = lin(x.b); if (l) { if (es(x.e, -1)) { info.add('logaritmo'); return P([N(qi(l[1])), F('ln', F('abs', x.b))]); } info.add('potencia'); const m = qs(x.e.q, q(1)); return P([N(qi(qm(m, l[1]))), W(x.b, N(m))]); } }
    if (x.t === 'W' && !tiene(x.b)) { const l = lin(x.e); if (l) { info.add('exponencial'); return P([N(qi(l[1])), W(F('ln', x.b), N(-1)), x]); } }
    if (x.t === 'W' && x.b.t === 'F' && x.b.n === 'cos' && es(x.e, -2)) { const l = lin(x.b.a); if (l) return P([N(qi(l[1])), F('tg', x.b.a)]); }
    if (x.t === 'F') { const l = lin(x.a); if (l) { const k = N(qi(l[1])); if (x.n === 'sen') { info.add('trigonométrica'); return P([N(-1), k, F('cos', x.a)]); } if (x.n === 'cos') { info.add('trigonométrica'); return P([k, F('sen', x.a)]); } if (x.n === 'tg') return P([N(-1), k, F('ln', F('abs', F('cos', x.a)))]); if (x.n === 'ln') { info.add('partes'); return P([k, S([P([x.a, x]), P([N(-1), x.a])])]); } } }
    const cv = cambio(x, info); if (cv) return cv;
    if (x.t === 'P') {
      const pol = x.a.map(y => poli(y)), i = pol.findIndex(y => y), resto = x.a.filter((_, j) => j !== i);
      if (i >= 0 && resto.length === 1) { const g = resto[0];
        if (g.t === 'F' && (g.n === 'ln')) { const l = lin(g.a); if (l && !l[0].n) { info.add('partes'); const Q = simp(prim(x.a[i], new Set())); const z = prim(simp(S((Q.t === 'S' ? Q.a : [Q]).map(y => P([y, W(V('x'), N(-1))])))), new Set()); return S([P([Q, g]), P([N(-1), z])]); } }
        const esE = g.t === 'W' && !tiene(g.b) && lin(g.e), esT = g.t === 'F' && (g.n === 'sen' || g.n === 'cos') && lin(g.a);
        if (esE || esT) { info.add('partes'); const G = simp(prim(g, new Set())), dp = simp(der(x.a[i])), z = es(dp, 0) ? CERO : prim(simp(P([dp, G])), new Set()); return z && S([P([x.a[i], G]), P([N(-1), z])]); } }
    }
    return prac(x, info);
  }
  // g'(x)·h(g(x)): prueba con los «dentro» que aparecen
  function cambio(x, info) {
    const cand = []; const ver = y => { if (y.t === 'F') { cand.push(y.a, y); ver(y.a); } else if (y.t === 'W') { if (tiene(y.b)) cand.push(y.b); if (tiene(y.e)) cand.push(y.e); ver(y.b); ver(y.e); } else if (y.a) (Array.isArray(y.a) ? y.a : [y.a]).forEach(ver); }; ver(x);
    for (const g of cand) { if (g.t === 'V' || lin(g)) continue; const k = clave(g), pon = y => clave(y) === k ? V('u') : y.t === 'F' ? F(y.n, pon(y.a)) : y.t === 'W' ? W(pon(y.b), pon(y.e)) : y.a ? { t: y.t, a: y.a.map(pon) } : y;
      const u = simp(P([pon(x), W(der(g), N(-1))])), du = simp(der(g)); let z = u; if (tiene(z)) { const pd = poli(du), [n, d] = partes(simp(pon(x))), fs = (n.t === 'P' ? n.a : [n]); const kx = fs.filter(y => tiene(y)), pk = kx.length ? poli(kx.length > 1 ? P(kx) : kx[0]) : [q(1)]; if (!pd || !pk || tiene(d)) continue; const r = qm(pk[pk.length - 1], qi(pd[pd.length - 1])); if (pk.length !== pd.length || !pk.every((c, i) => { const m = qm(pd[i], r); return m.n === c.n && m.d === c.d; })) continue; z = simp(P([N(r), ...fs.filter(y => !tiene(y)), W(d, N(-1))])); }
      if (tiene(z)) continue; const ren = (y, a, b) => y.t === 'V' ? (y.n === a ? b : y) : y.t === 'F' ? F(y.n, ren(y.a, a, b)) : y.t === 'W' ? W(ren(y.b, a, b), ren(y.e, a, b)) : y.a ? { t: y.t, a: y.a.map(w => ren(w, a, b)) } : y;
      const pr = prim(ren(z, 'u', V('x')), new Set()); if (pr) { info.add('cambio'); info.u = g; info.du = du; return ren(pr, 'x', g); } }
    return null;
  }
  // racionales con denominador de grado 2
  function prac(x, info) {
    const [n, d] = partes(bonito(x)), pn = poli(n), pd = poli(d); if (!pn || !pd || pd.length < 2) return null; let ent = null, r = pn; if (pn.length >= pd.length) { const z = pDiv(pn, pd); ent = z[0]; r = z[1]; info.add('división'); }
    let res = null; if (pd.length === 2) res = P([N(r[0]), prim(W(dePoli(pd), N(-1)), info)]);
    else if (pd.length === 3) { const [c, b, a] = pd, D = qs(qm(b, b), qm(q(-4), qm(a, c))), rD = Math.sqrt(qv(D)), A = r[1] || q(0), B = r[0], X = V('x');
      if (D.n > 0) { const s = dec(rD); if (Math.abs(qv(s) - rD) > 1e-9) return null; info.add('fracciones simples'); const i2 = qi(qm(q(2), a)), x1 = qm(qs(qm(q(-1), b), s), i2), x2 = qm(qs(qm(q(-1), b), qm(q(-1), s)), i2), den = qi(qm(a, qs(x1, qm(q(-1), x2)))), k1 = qm(qs(qm(A, x1), B), den), k2 = qm(q(-1), qm(qs(qm(A, x2), B), den)); info.r = [k1, x1, k2, x2]; const L = z => F('ln', F('abs', simp(S([X, N(qm(q(-1), z))])))); res = S([P([N(k1), L(x1)]), P([N(k2), L(x2)])]); }
      else if (D.n === 0) { const x1 = qm(qm(q(-1), b), qi(qm(q(2), a))), z = simp(S([X, N(qm(q(-1), x1))])); info.add('fracciones simples'); res = S([P([N(qm(A, qi(a))), F('ln', F('abs', z))]), P([N(qm(q(-1), qm(qs(qm(A, x1), B), qi(a)))), W(z, N(-1))])]); }
      else { info.add('arcotangente'); const k = qm(A, qi(qm(q(2), a))), m = qs(B, qm(q(-1), qm(k, b))), R = simp(W(N(qm(q(-1), D)), N(1, 2))); res = S([P([N(k), F('ln', dePoli(pd))]), P([N(qm(q(2), m)), W(R, N(-1)), F('arctg', P([dePoli([b, qm(q(2), a)]), W(R, N(-1))]))])]); } }
    if (!res) return null; return ent ? S([prim(dePoli(ent), new Set()), res]) : res;
  }
  const COMO = { potencia: 'Usa $\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}$ término a término.', logaritmo: 'La derivada del denominador está en el numerador: sale un logaritmo neperiano.', exponencial: 'Exponencial inmediata: divide entre la derivada del exponente.', trigonométrica: 'Trigonométrica inmediata: divide entre la derivada de lo de dentro.', partes: 'Se hace por partes: $\\int u\\,dv=uv-\\int v\\,du$. Elige $u$ según ALPES (arco, logaritmo, polinomio, exponencial, seno).', 'división': 'El grado de arriba es mayor o igual que el de abajo: primero divide.', 'fracciones simples': 'Factoriza el denominador y descompón en fracciones simples.', arcotangente: 'El denominador no tiene raíces reales: aparece una arcotangente.' };
  function integral(src, a, b) {
    const f = simp(typeof src === 'string' ? lee(src) : src), info = new Set(); let G = null; try { G = prim(f, info); } catch (e) { G = null; }
    if (G) { G = simp(G); // la primitiva se comprueba derivándola
      const g = simp(der(G)); let ok = 0, mal = 0; for (const x of [.37, .83, 1.41, 2.29, 3.7, -.61, -1.9]) { const u = val(f, { x }), w = val(g, { x }); if (isFinite(u) && isFinite(w)) Math.abs(u - w) < 1e-6 * (1 + Math.abs(u)) ? ok++ : mal++; } if (!ok || mal) G = null; }
    const pasos = [...info].map(k => k === 'cambio' ? `Cambio de variable: $u=${tex(info.u)}$, $du=${/^[^+]*$/.test(tex(info.du)) ? tex(info.du) : par(tex(info.du))}\\,dx$.` : COMO[k]); const r = { f, texF: tex(f), G, tex: G && tex(G), pasos };
    if (a !== undefined) { const A = simp(typeof a === 'string' ? lee(a) : N(a)), B = simp(typeof b === 'string' ? lee(b) : N(b)), va = val(A, {}), vb = val(B, {}); r.a = tex(A); r.b = tex(B); const h = (vb - va) / 2000; let s = 0, malo = false; for (let i = 0; i <= 2000; i++) { const y = val(f, { x: va + i * h }); if (!isFinite(y)) malo = true; s += y * (i === 0 || i === 2000 ? 1 : i % 2 ? 4 : 2); } r.impropia = malo; r.valor = s * h / 3; const pg = G && poli(G); if (pg && A.t === 'N' && B.t === 'N') { const z = qs(pEvalQ(pg, B.q), qm(q(-1), pEvalQ(pg, A.q))); r.exacto = qTex(z); r.valor = qv(z); } }
    return r;
  }

  /* ---------- ecuaciones ---------- */
  const num = (v, d = 4) => { const s = (+v.toFixed(d)).toString(); return (s === '-0' ? '0' : s).replace('.', '{,}'); };
  const numT = (v, d = 4) => { const s = (+v.toFixed(d)).toString(); return (s === '-0' ? '0' : s).replace('.', ',').replace('-', '−'); };
  function raicesPoli(p) {
    p = poda(p); const pasos = [], r = []; let cte = p; const m = p.reduce((a, c) => a * c.d / mcd(a, c.d), 1); let e = p.map(c => c.n * m / c.d);
    const RU = () => { if (e[0] === 0) return 0; const D = n => { n = Math.abs(n); const l = []; for (let i = 1; i * i <= n && i < 2000; i++) if (n % i === 0) l.push(i, n / i); return l; }; for (const a of [...new Set(D(e[0]))].sort((x, y) => x - y)) for (const b of [...new Set(D(e[e.length - 1]))].sort((x, y) => x - y)) for (const s of [1, -1]) { const x = q(s * a, b), z = e.reduceRight((ac, c) => qs(qm(ac, x), q(c)), q(0)); if (!z.n) return x; } return null; };
    while (e.length > 3) { let x = RU(); if (x === null) break; if (x === 0) x = q(0); const [c] = pDiv(e.map(y => q(y)), [qm(q(-1), x), q(1)]); r.push({ t: qTex(x), v: qv(x) }); pasos.push(x.n === 0 ? 'Saca $x$ factor común: una solución es $x=0$.' : `Ruffini con $x=${qTex(x)}$: da resto 0.`); const m2 = c.reduce((a, y) => a * y.d / mcd(a, y.d), 1); e = c.map(y => y.n * m2 / y.d); }
    if (e.length === 3) { const [c, b, a] = e, D = b * b - 4 * a * c; pasos.push(`Segundo grado con $a=${a}$, $b=${b}$, $c=${c}$. Discriminante: $b^2-4ac=${D}$.`); if (D < 0) pasos.push('Es negativo: no añade soluciones reales.'); else { const s = Math.sqrt(D); if (Number.isInteger(s)) [...new Set([-b + s, -b - s])].forEach(z => { const w = q(z, 2 * a); r.push({ t: qTex(w), v: qv(w) }); }); else for (const g of ['+', '-']) { const w = simp(P([S([N(-b), P([N(g === '+' ? 1 : -1), W(N(D), N(1, 2))])]), N(1, 2 * a)])); r.push({ t: tex(w), v: (-b + (g === '+' ? s : -s)) / (2 * a) }); } } }
    else if (e.length === 2) { const w = q(-e[0], e[1]); r.push({ t: qTex(w), v: qv(w) }); if (p.length === 2) pasos.push('Primer grado: despeja la $x$.'); }
    else if (e.length > 3) { cte = null; pasos.push('No tiene más raíces racionales: el resto se aproxima.'); for (const v of rNum(x => e.reduceRight((a, c) => a * x + c, 0))) r.push({ t: num(v), v, aprox: 1 }); }
    const u = []; r.forEach(x => { if (!u.some(y => Math.abs(y.v - x.v) < 1e-9)) u.push(x); }); return { r: u.sort((x, y) => x.v - y.v), pasos, cte };
  }
  function rNum(f, a = -60, b = 60, n = 12000) { const r = []; let px = a, py = f(a); for (let i = 1; i <= n; i++) { const x = a + (b - a) * i / n, y = f(x); if (py === 0) r.push(px); else if (isFinite(py) && isFinite(y) && py * y < 0) { let lo = px, hi = x, fl = py; for (let k = 0; k < 70; k++) { const m = (lo + hi) / 2, w = f(m); if (fl * w <= 0) hi = m; else { lo = m; fl = w; } } const z = (lo + hi) / 2; if (Math.abs(f(z)) < 1e-4) r.push(z); } px = x; py = y; } return r; }
  function ecuacion(src) {
    const [i, d = '0'] = src.split('='); const f = simp(S([lee(i), P([N(-1), lee(d)])])), p = poli(f); if (p) { if (poda(p).length === 1) return { r: [], pasos: [p[0].n ? 'Queda una igualdad falsa: no tiene solución.' : 'Se cumple siempre: es una identidad.'], tex: tex(f) }; return { ...raicesPoli(p), tex: tex(dePoli(p)) }; }
    const r = rNum(x => val(f, { x })); return { r: r.map(v => { const z = dec(+v.toFixed(9)); return z.d < 50 ? { t: qTex(z), v } : { t: num(v), v, aprox: 1 }; }), pasos: ['No es un polinomio: las soluciones se buscan con el cambio de signo (Bolzano) entre −60 y 60.'], tex: tex(f) };
  }

  /* ---------- matrices y sistemas ---------- */
  const clon = A => A.map(f => f.map(x => ({ ...x })));
  function matriz(s) { const t = s.trim().replace(/\]\s*,?\s*\[/g, ';').replace(/[[\]()]/g, ' ').replace(/\n+/g, ';'); const F_ = t.split(';').map(f => f.trim()).filter(Boolean).map(f => (/,\s|\s,/.test(f) || (f.includes(',') && !/\s/.test(f)) ? f.split(',') : f.split(/\s+/)).map(x => x.trim()).filter(Boolean).map(x => { const m = x.replace('−', '-').replace(',', '.').match(/^(-?[\d.]+)(?:\/(\d+))?$/); if (!m) throw Error('No entiendo «' + x + '»'); return qm(dec(+m[1]), q(1, +(m[2] || 1))); })); if (!F_.length || F_.some(f => f.length !== F_[0].length)) throw Error('Las filas no tienen el mismo número de elementos'); return F_; }
  const mTex = (A, k = 'pmatrix') => `\\begin{${k}}${A.map(f => f.map(qTex).join('&')).join('\\\\')}\\end{${k}}`;
  const det = A => A.length === 1 ? A[0][0] : A[0].reduce((s, x, j) => x.n ? qs(s, qm(qm(q(j % 2 ? -1 : 1), x), det(A.slice(1).map(f => f.filter((_, k) => k !== j))))) : s, q(0));
  function gauss(A, cols = A[0].length) { A = clon(A); const piv = []; let r = 0; for (let c = 0; c < cols && r < A.length; c++) { const p = A.findIndex((f, i) => i >= r && f[c].n); if (p < 0) continue; [A[r], A[p]] = [A[p], A[r]]; const k = qi(A[r][c]); A[r] = A[r].map(x => qm(x, k)); A.forEach((f, i) => { if (i !== r && f[c].n) { const m = qm(q(-1), f[c]); A[i] = f.map((x, j) => qs(x, qm(m, A[r][j]))); } }); piv.push(c); r++; } return { A, piv }; }
  const rango = A => gauss(A).piv.length;
  function inversa(A) { const n = A.length; if (!det(A).n) return null; return gauss(A.map((f, i) => [...f, ...f.map((_, j) => q(i === j ? 1 : 0))]), n).A.map(f => f.slice(n)); }
  function sistema(ecs) {
    const T = ecs.map(e => { const [i, d] = e.split('='); if (d === undefined) throw Error('Falta el signo ='); return simp(S([lee(i), P([N(-1), lee(d)])])); }); const vs = [...'xyztabc'].filter(v => T.some(t => tiene(t, v))); if (vs.length < 2) return null; const cero = Object.fromEntries(vs.map(v => [v, 0]));
    const M_ = T.map(t => { const c = val(t, cero), f = vs.map(v => val(t, { ...cero, [v]: 1 }) - c), pr = Object.fromEntries(vs.map((v, i) => [v, i + 1.7])); if (Math.abs(val(t, pr) - c - f.reduce((a, k, i) => a + k * (i + 1.7), 0)) > 1e-7) throw Error('No es lineal'); return [...f, -c].map(x => dec(+x.toFixed(9))); });
    const n = vs.length, { A, piv } = gauss(M_, n), rA = piv.length, rB = rango(M_), r = { vs, matriz: M_, rA, rB, n }; if (rA < rB) return { ...r, tipo: 'SI' }; const lib = vs.filter((_, i) => !piv.includes(i)); const par_ = ['\\lambda', '\\mu'];
    r.sol = vs.map((v, i) => { const k = piv.indexOf(i); if (k < 0) return [v, par_[lib.indexOf(v)] || v]; let s = A[k][n].n || !lib.length ? qTex(A[k][n]) : ''; lib.forEach((l, j) => { const c = qm(q(-1), A[k][vs.indexOf(l)]); if (c.n) { const a = qTex({ n: Math.abs(c.n), d: c.d }); s += (c.n < 0 ? '-' : s ? '+' : '') + (a === '1' ? '' : a) + par_[j]; } }); return [v, s || '0']; }); return { ...r, tipo: lib.length ? 'SCI' : 'SCD', libres: lib.length };
  }

  /* ---------- química ---------- */
  const MA = {}; 'H 1.008 He 4.003 Li 6.94 Be 9.012 B 10.81 C 12.011 N 14.007 O 15.999 F 18.998 Ne 20.180 Na 22.990 Mg 24.305 Al 26.982 Si 28.085 P 30.974 S 32.06 Cl 35.45 Ar 39.948 K 39.098 Ca 40.078 Sc 44.956 Ti 47.867 V 50.942 Cr 51.996 Mn 54.938 Fe 55.845 Co 58.933 Ni 58.693 Cu 63.546 Zn 65.38 Ga 69.723 Ge 72.630 As 74.922 Se 78.971 Br 79.904 Kr 83.798 Rb 85.468 Sr 87.62 Ag 107.868 Cd 112.414 Sn 118.710 Sb 121.760 I 126.904 Xe 131.293 Cs 132.905 Ba 137.327 W 183.84 Pt 195.084 Au 196.967 Hg 200.592 Pb 207.2 Bi 208.980 U 238.029'.split(' ').forEach((x, i, a) => { if (i % 2 === 0) MA[x] = +a[i + 1]; });
  const sub = s => s.replace(/[₀-₉]/g, c => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c));
  function atomos(f) { f = sub(f).replace(/\((s|l|g|ac|aq)\)/g, '').replace(/[·.*](\d*)H2O/, (_, n) => `(H2O)${n || 1}`).replace(/\^?\{?\d*[+-]\}?$/, ''); let i = 0; const g = () => { const r = {}; while (i < f.length && f[i] !== ')') { let p; if (f[i] === '(') { i++; p = g(); if (f[i] !== ')') throw Error('paréntesis'); i++; } else { const m = f.slice(i).match(/^[A-Z][a-z]?/); let e = m && m[0]; if (e && !MA[e]) e = e[0]; if (!e || !MA[e]) throw Error('No conozco «' + f.slice(i) + '»'); i += e.length; p = { [e]: 1 }; } const n = f.slice(i).match(/^\d+/); if (n) i += n[0].length; for (const k in p) r[k] = (r[k] || 0) + p[k] * (n ? +n[0] : 1); } return r; }; const r = g(); if (i < f.length || !Object.keys(r).length) throw Error('fórmula'); return r; }
  const masaMolar = f => { const a = atomos(f); return { a, M: Object.entries(a).reduce((s, [e, n]) => s + MA[e] * n, 0) }; };
  const fTex = f => `\\mathrm{${sub(f).replace(/(\d+)/g, '_{$1}')}}`;
  function ajusta(s) {
    const [i, d] = s.split(/->|→|⇌|<=>|=>|=/); if (!d) throw Error('Falta la flecha'); const L = z => z.split('+').map(x => x.trim().replace(/^\d+\s*(?=[A-Z(])/, '')).filter(Boolean), a = L(i), b = L(d), T = [...a, ...b].map(atomos), E = [...new Set(T.flatMap(Object.keys))]; const { A, piv } = gauss(E.map(e => T.map((t, j) => q((j < a.length ? 1 : -1) * (t[e] || 0))))), n = T.length; if (n - piv.length !== 1) throw Error('No sale un ajuste único');
    const l = [...Array(n).keys()].find(k => !piv.includes(k)), c = Array(n).fill(q(1)); piv.forEach((p, k) => { c[p] = qm(q(-1), A[k][l]); }); const m = c.reduce((x, y) => x * y.d / mcd(x, y.d), 1); let z = c.map(y => y.n * m / y.d); const g = z.reduce(mcd); z = z.map(y => y / g); if (z.some(y => y <= 0)) throw Error('No se puede ajustar así'); const w = (f, k) => (z[k] > 1 ? z[k] + '\\,' : '') + fTex(f); return { c: z, a, b, tex: a.map((f, k) => w(f, k)).join('+') + '\\rightarrow ' + b.map((f, k) => w(f, k + a.length)).join('+') };
  }
  const ACIDOS = { HCl: 0, HNO3: 0, HBr: 0, HI: 0, HClO4: 0, CH3COOH: 1.8e-5, HF: 6.8e-4, HCN: 6.2e-10, HCOOH: 1.8e-4, HNO2: 4.5e-4, HClO: 3e-8, C6H5COOH: 6.3e-5 }, BASES = { NaOH: [1, 0], KOH: [1, 0], LiOH: [1, 0], 'Ca(OH)2': [2, 0], 'Ba(OH)2': [2, 0], NH3: [1, 1.8e-5] };
  function pH(f, c) { f = sub(f); if (f in ACIDOS) { const K = ACIDOS[f], h = K ? (-K + Math.sqrt(K * K + 4 * K * c)) / 2 : c; return { pH: -Math.log10(h), h, K, acido: 1, alfa: h / c }; } if (f in BASES) { const [n, K] = BASES[f], o = K ? (-K + Math.sqrt(K * K + 4 * K * c)) / 2 : n * c; return { pH: 14 + Math.log10(o), oh: o, K, n, alfa: K ? o / c : 1 }; } return null; }

  /* ---------- nota de acceso y admisión ---------- */
  function nota(bach, pau, esp = []) { const ac = .6 * bach + .4 * pau, ex = esp.filter(e => e.nota >= 5).map(e => e.nota * e.peso).sort((a, b) => b - a).slice(0, 2).reduce((a, b) => a + b, 0); return { acceso: ac, valida: pau >= 4 && ac >= 5, admision: ac + ex, extra: ex }; }
  const necesito = (bach, obj, extra = 0) => (obj - extra - .6 * bach) / .4;

  const API = { q, qs, qm, qv, qTex, lee, simp, bonito, tex, val, der, derivada, integral, ecuacion, raicesPoli, rNum, poli, dePoli, poda, partes, tiene, matriz, mTex, det, rango, inversa, sistema, atomos, masaMolar, MASAS: MA, ajusta, pH, fTex, nota, necesito, num, numT };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else raiz.CALC = API;
})(typeof window !== 'undefined' ? window : globalThis);
