/* Escenas: el dibujo animado que acompaña a cada frase de Míralo (y a los enunciados de Hazlo).
   En los temas se escriben con una línea «% tipo argumentos». Cada escena tiene K pasos; ESC.monta la dibuja y .ir(k) la lleva al paso k.
   Una escena es una función (z, s): z es el lienzo (medidas virtuales z.W × z.H) y s el texto de los argumentos. Devuelve el número de pasos.
   Todo lo que aparece se apunta con z.en(objeto, paso, retraso, modo); lo que se mueve de otra forma, con z.cada((k, t, p) => …).
   Generales: cadena, ciclo, compara, balanza, puente, barras, tiempo, arbol, capas, red, anida, escala, puntos, tabla, frase, cambia, marca,
   dialogo, mapa, formula y resuelve. Las de Matemáticas están en escenas-mates.js y las de ciencias en escenas-ciencias.js. */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg', C = { az: '#2e6aff', ro: '#ff5436', am: '#ffc629', ve: '#12a66a', rs: '#ff8fc0', na: '#ff8a1f', li: '#a78bfa', ce: '#4cc3f0', lm: '#a3d13a', te: '#d98a5b', ti: 'var(--ink)', t2: 'var(--ink-2)', ln: 'var(--line-2)', ca: 'var(--card)' };
  const PAL = [C.az, C.na, C.ve, C.rs, C.li, C.am, C.ce, C.ro], OSC = new Set([C.az, C.ve]); // sobre estos colores, letra blanca
  const lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mez = (a, b, q) => a + (b - a) * q;
  const E = { sale: x => 1 - (1 - x) ** 3, va: x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2, pop: x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2, lin: x => x };
  const QUIETO = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- texto: negrita, fórmulas e iconos ---------- */
  const texo = (s, d) => katex.renderToString(s, { displayMode: !!d, throwOnError: false, trust: true, strict: false, output: 'html' });
  const sin = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const H = s => lineaTema(String(s)).replace(/\$([^$]+)\$/g, (_, x) => x.length < 16 ? `<span class="nw">${texo(sin(x))}</span>` : texo(sin(x))).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const ico = (n, w = 40, c = 'currentColor', g = 2) => `<svg class="ico" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${g}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(window.ICONOS || {})[n] || ''}</svg>`;
  const parte = (s, sep) => { const o = ['']; String(s).split(/(\$[^$]+\$)/).forEach((x, i) => { if (i % 2) { o[o.length - 1] += x; return; } const p = x.split(sep); o[o.length - 1] += p[0]; o.push(...p.slice(1)); }); return o.map(x => x.trim()); };
  // «[icono] texto => detalle»; un * delante lo destaca
  const cosa = s => { const d = /^\*/.test(s), m = s.replace(/^\*/, '').trim().match(/^(?:\[([a-z0-9-]+)\]\s*)?(.*)$/s), [t, de = ''] = parte(m[2], ' => '); return { i: m[1], t, de, d }; };
  const nums = s => (String(s).match(/-?\d+(?:[.,]\d+)?(?:\/\d+)?/g) || []).map(x => { const [a, b] = x.replace(',', '.').split('/'); return b ? a / b : +a; });
  const es = (v, d = 2) => String(+(+v).toFixed(d)).replace('.', ',');

  /* ---------- lienzo ---------- */
  class Z {
    constructor(el, k) {
      const r = { w: el.clientWidth || 800, h: el.clientHeight || 520 }, f = this.f = lim(Math.min(r.w / 800, r.h / 520), .7, 1.4) * lim(Math.min(r.w / 350, r.h / 300), .84, 1); /* con menos de 350 × 300 px se encoge entera: la composición no cambia */ Object.assign(this, { el, W: r.w / f, H: r.h / f, k, A: [], F: [], P: [], ms: {}, vivo: false, C, PAL });
      el.innerHTML = `<div class="lz" style="width:${this.W}px;height:${this.H}px;scale:${f}"><svg viewBox="0 0 ${this.W} ${this.H}" width="${this.W}" height="${this.H}"></svg></div>`; this.d = el.firstChild; this.svg = this.d.firstChild; this.est = this.W < 640;
    }
    s(t, a = {}, p = this.svg) { const e = document.createElementNS(NS, t); for (const x in a) e.setAttribute(x, a[x]); p.append(e); return e; }
    g(p) { return this.s('g', {}, p); }
    // etiqueta HTML centrada en (x, y); al: 'i' pega a la izquierda, 'd' a la derecha
    t(x, y, h, o = {}) { const e = document.createElement('div'); e.className = 'lt ' + (o.cl || ''); e.innerHTML = o.crudo ? h : H(h); Object.assign(e.style, { left: x + 'px', top: y + 'px', fontSize: (o.f || 22) + 'px', color: o.c || '', background: o.bg || '', width: o.an ? o.an + 'px' : '', maxWidth: (o.w || 300) + 'px', translate: `${o.al === 'i' ? 0 : o.al === 'd' ? -100 : -50}% ${o.ar ? 0 : -50}%`, textAlign: o.al === 'i' ? 'left' : o.al === 'd' ? 'right' : 'center', fontWeight: o.b || '' }); this.d.append(e); return e; }
    caja(x, y, h, o = {}) { return this.t(x, y, h, { ...o, cl: 'fx ' + (o.cl || '') }); }
    // círculo con icono
    ico(x, y, n, o = {}) { const r = o.r || 42, b = o.bg || C.ca, e = this.t(x, y, ico(n, r * 1.05, o.c || (OSC.has(b) || o.cl ? '#fff' : b === C.ca ? C.ti : b === C.t2 || b === C.ti ? C.ca : b === '#1b1b1f' ? '#fff' : '#1b1b1f')), { crudo: 1, bg: b }); Object.assign(e.style, { width: r * 2 + 'px', height: r * 2 + 'px', maxWidth: 'none', borderRadius: '50%', display: 'grid', placeItems: 'center' }); return e; }
    linea(x1, y1, x2, y2, o = {}) { return this.via(`M${x1},${y1}L${x2},${y2}`, o); }
    via(d, o = {}, p) { return this.s('path', { d, fill: o.fi || 'none', stroke: o.c || C.ti, 'stroke-width': o.g || 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(o.dash ? { 'stroke-dasharray': o.dash } : { pathLength: 1 }), ...(o.op ? { 'stroke-opacity': o.op } : {}) }, p); }
    flecha(x1, y1, x2, y2, o = {}) {
      const g = this.g(o.en), cu = o.cu || 0, mx = (x1 + x2) / 2 - (y2 - y1) * cu, my = (y1 + y2) / 2 + (x2 - x1) * cu, a = Math.atan2(y2 - my, x2 - mx), w = o.g || 4, L = w * 3.2, c = o.c || C.ti; g.t = this.via(`M${x1},${y1}Q${mx},${my} ${x2 - Math.cos(a) * w},${y2 - Math.sin(a) * w}`, { c, g: w, dash: o.dash }, g);
      g.p = this.s('path', { d: `M${x2 - L * Math.cos(a - .5)},${y2 - L * Math.sin(a - .5)}L${x2},${y2}L${x2 - L * Math.cos(a + .5)},${y2 - L * Math.sin(a + .5)}`, fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); return g;
    }
    en(o, paso, d = 0, modo = 'sube', dur = 480, hasta) { const a = { o, paso, d, modo, dur, hasta, te: 1, tv: 1 }; if (o.ownerSVGElement) { o.style.transformBox = 'fill-box'; o.style.transformOrigin = 'center'; } (o._a = o._a || []).push(a); this.A.push(a); return o; }
    enf(g, paso, d = 0, dur = 480, hasta) { if (g.t.getAttribute('pathLength')) this.en(g.t, paso, d, 'traza', dur, hasta); else this.en(g.t, paso, d, 'ver', dur, hasta); this.en(g.p, paso, d + dur * .8, 'ver', 180, hasta); return g; }
    tenue(o, v) { (o._a || []).forEach(a => { a.te = v; }); }
    // ningún rótulo fijo se sale del cuadro: el que asoma un poco se mete (los que se mueven ya llevan su propio límite)
    dentro() {
      const M = [...this.d.querySelectorAll(':scope>.lt:not(.mu)')].map(e => { const s = e.style, x = parseFloat(s.left), y = parseFloat(s.top); if (!(x || y) || (s.rotate && s.rotate !== 'none')) return null; const tr = s.translate || getComputedStyle(e).translate, [a, b = '0'] = (tr && tr !== 'none' ? tr : '0 0').split(' ').map(parseFloat), w = e.offsetWidth, h = e.offsetHeight, x0 = x + w * a / 100, y0 = y + h * b / 100, dx = w > this.W - 4 ? 0 : Math.max(2 - x0, 0) || Math.min(this.W - 2 - x0 - w, 0), dy = h > this.H - 4 ? 0 : Math.max(2 - y0, 0) || Math.min(this.H - 2 - y0 - h, 0); return dx || dy ? [s, x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy))] : null; });
      M.forEach(m => { if (m && m[3] < 70) { m[0].left = m[1] + 'px'; m[0].top = m[2] + 'px'; } });
    }
    cada(f) { this.F.push(f); }
    al(f) { this.P.push(f); }
    // la silueta pálida de algo que saldrá después: se ve desde el principio cuánto falta y dónde
    hueco(e) { const g = document.createElement('div'); g.className = 'lt hueco'; Object.assign(g.style, { left: e.style.left, top: e.style.top, translate: e.style.translate, width: e.offsetWidth + 'px', height: e.offsetHeight + 'px', borderRadius: getComputedStyle(e).borderRadius }); this.svg.after(g); return e; }
    // el personaje de la materia, para que recorra la escena
    muneco(w = 64) { const e = document.createElement('div'); e.className = 'lt mu'; e.innerHTML = PIEZAS.pieza(this.m || 'mat', 'fija'); e.style.width = w + 'px'; e.style.maxWidth = 'none'; e.w = w; this.d.append(e); return e; }
    // caja de un elemento dentro del lienzo: [x, y, ancho, alto]
    mide(e) { const r = e.getBoundingClientRect(), b = this.d.getBoundingClientRect(); return [(r.left - b.left) / this.f, (r.top - b.top) / this.f, r.width / this.f, r.height / this.f]; }
    pinta(k, t) {
      const p = (paso, d = 0, dur = 480, e = E.sale) => k > paso ? 1 : k < paso ? 0 : e(lim((t - d) / dur)); let quieto = true;
      for (const a of this.A) {
        const q0 = p(a.paso, a.d, a.dur, a.modo === 'pop' ? E.pop : a.modo === 'traza' ? E.va : E.sale), r = a.hasta === undefined ? 0 : p(a.hasta, 0, 260), s = a.o.style; if (Math.abs(a.tv - a.te) > .01) { a.tv += (a.te - a.tv) * .16; quieto = false; } else a.tv = a.te;
        const vis = (q0 > 0 ? 1 : 0) * (1 - r) * a.tv;
        if (a.modo === 'traza') { a.o.setAttribute('stroke-dasharray', 1); a.o.setAttribute('stroke-dashoffset', 1 - q0); s.opacity = vis; }
        else if (a.modo === 'pop') { s.opacity = Math.min(1, q0 * 2.5) * vis; s.transform = `scale(${Math.max(.001, .4 + .6 * q0)})`; }
        else if (a.modo === 'ver') s.opacity = q0 * vis;
        else if (a.modo === 'baja') { s.opacity = Math.min(1, q0 * 3) * vis; s.transform = `translateY(${(q0 - 1) * 90}px)`; }
        else if (a.modo === 'izq') { s.opacity = q0 * vis; s.transform = `translateX(${(q0 - 1) * 60}px)`; }
        else if (a.modo === 'der') { s.opacity = q0 * vis; s.transform = `translateX(${(1 - q0) * 60}px)`; }
        else { s.opacity = q0 * vis; s.transform = `translateY(${(1 - q0) * 16}px)`; }
        s.visibility = vis > 0 ? '' : 'hidden';
      }
      for (const f of this.F) f(k, t, p); return quieto;
    }
    dura(k) { return Math.max(this.ms[k] || 0, ...this.A.filter(a => a.paso === k).map(a => a.d + a.dur), 300); }
  }

  const T = {};
  /* ---------- montar y dirigir ---------- */
  function monta(el, s, m) {
    const [, tipo, args = ''] = s.match(/^(\w+)\s*(.*)$/s) || []; let z, K, k = 0, raf = 0, t0 = 0, cola = [], ro, W0 = 0, H0 = 0, viva = true;
    const hacer = () => { z = new Z(el, PIEZAS.color(m)); z.m = m; try { K = T[tipo](z, args) || 1; z.dentro(); } catch (x) { console.error('escena', s, x); el.classList.add('esc-mal'); K = 1; } W0 = el.clientWidth; H0 = el.clientHeight; };
    const lazo = t => {
      if (!viva || !el.isConnected) { raf = 0; return; } const dt = t - t0, q = z.pinta(k, dt); if (cola.length && dt >= z.dura(k) + 220) { const n = cola.shift(); poner(n); return; }
      raf = dt < z.dura(k) + 400 || !q || z.vivo ? requestAnimationFrame(lazo) : 0;
    };
    const poner = n => { k = n; z.P.forEach(f => f(k)); t0 = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(lazo); };
    const fijo = n => { cola = []; k = n = lim(n, 0, K - 1); /* una guía puede tener más pasos que su dibujo */ z.P.forEach(f => f(k)); z.A.forEach(a => { a.tv = a.te; }); z.pinta(k, 1e6); if (z.vivo && !QUIETO()) { t0 = performance.now() - 1e5; cancelAnimationFrame(raf); raf = requestAnimationFrame(lazo); } };
    hacer(); ro = new ResizeObserver(() => { if (Math.abs(el.clientWidth - W0) > 6 || Math.abs(el.clientHeight - H0) > 6) { hacer(); fijo(k); if (E.cambia) E.cambia(); } }); ro.observe(el);
    // si la letra aún no había llegado, lo medido no vale: se vuelve a colocar sin cortar la animación
    const otra = () => { if (!viva) return; hacer(); z.P.forEach(f => f(k)); if (!raf) fijo(k); if (E.cambia) E.cambia(); }; if (document.fonts && document.fonts.status === 'loading') document.fonts.ready.then(otra);
    else if (document.fonts && /[\u0370-\u1fff]/.test(s) && !(document.fonts.check('700 20px Griega', 'λ') && document.fonts.check('700 20px Griega', 'ἀ'))) Promise.all(['λ', 'ἀ'].map(x => document.fonts.load('700 20px Griega', x))).then(otra, () => {}); // el griego llega aparte
    const E = {
      cambia: null, // si se pone una función, se llama cada vez que la escena se vuelve a dibujar (otro tamaño, o la letra que llega tarde)
      get K() { return K; }, get z() { return z; }, get k() { return k; },
      // lleva la escena de donde está al paso n, pasando por los de en medio
      ir(n, anima = true) { n = lim(n, 0, K - 1); if (!anima || QUIETO()) return fijo(n); cola = []; if (n <= k && raf !== 0 && n !== k) { fijo(Math.max(0, n)); poner(n); return; } const de = n > k ? k + 1 : n; for (let i = de + 1; i <= n; i++) cola.push(i); poner(de); },
      empieza(n = 0) { cola = []; n = lim(n, 0, K - 1); if (QUIETO()) return fijo(n); for (let i = 1; i <= n; i++) cola.push(i); poner(0); },
      ms: (a, b) => { let s = 0; for (let i = a; i <= b; i++) s += z.dura(i) + 220; return s; }, fijo, foto(n, t) { cola = []; cancelAnimationFrame(raf); viva = false; k = n; z.P.forEach(f => f(k)); z.A.forEach(a => { a.tv = a.te; }); z.pinta(n, t === undefined ? 1e6 : t); },
      quita() { viva = false; cancelAnimationFrame(raf); ro.disconnect(); },
    };
    return E;
  }

  /* ---------- cadena: [icono] causa > [icono] consecuencia. Piezas que encajan una en otra: el hueco de las que faltan se ve desde el principio y el personaje salta a la última ---------- */
  // una pieza con pestañas: L = [arriba, derecha, abajo, izquierda], 1 sale, -1 entra, 0 liso
  const pieza_ = (x, y, w, h, L, R, hol) => {
    const r = Math.min(20, h * .2, w * .14), T_ = (v, dx, dy) => { // pestaña en mitad del lado que va en la dirección (dx, dy)
      if (!v) return ''; const q = v > 0 ? R : R + hol, d = v > 0 ? R * .62 : R * .62 - hol, m = Math.sqrt(q * q - d * d); return `l${dx * (-m)},${dy * (-m)}a${q},${q} 0 ${d > 0 ? 1 : 0} ${v > 0 ? 1 : 0} ${dx * 2 * m},${dy * 2 * m}`; };
    return `M${x + r},${y}H${x + w / 2}${T_(L[0], 1, 0)}H${x + w - r}a${r},${r} 0 0 1 ${r},${r}V${y + h / 2}${T_(L[1], 0, 1)}V${y + h - r}a${r},${r} 0 0 1 ${-r},${r}H${x + w / 2}${T_(L[2], -1, 0)}H${x + r}a${r},${r} 0 0 1 ${-r},${-r}V${y + h / 2}${T_(L[3], 0, -1)}V${y + r}a${r},${r} 0 0 1 ${r},${-r}Z`;
  };
  T.cadena = (z, s) => {
    const N_ = parte(s, ' > ').map(cosa), n = N_.length, co = z.est ? (n < 3 ? 1 : 2) : n <= 4 ? n : Math.ceil(n / 2), fi = Math.ceil(n / co), hol = z.est ? 5 : 6, R = z.est ? 13 : 16, ar = z.est ? 6 : 62, sal = z.est ? 0 : 56; // ar: sitio del personaje arriba; sal: hueco entre filas para que quepa de pie
    const w = Math.min((z.W - 4 - hol * (co - 1)) / co, z.est ? 460 : 330), h = Math.min((z.H - ar - 6 - (sal + hol) * (fi - 1)) / fi, z.est ? 220 : 270), x0 = (z.W - w * co - hol * (co - 1)) / 2, y0 = Math.max(ar, (z.H - h * fi - (sal + hol) * (fi - 1) + ar - 6) / 2), O = [], pos = [], OS = OSC.has(z.k) ? '#fff' : '#1b1b1f', G = z.g();
    N_.forEach((x, i) => {
      const f = Math.floor(i / co), iz = f % 2, c = iz ? co - 1 - i % co : i % co, X = x0 + (w + hol) * c, Y = y0 + (h + hol + sal) * f, fin = i % co === co - 1, ult = i === n - 1, pri = i % co === 0, L = [0, 0, 0, 0];
      if (!ult) { if (!fin) L[iz ? 3 : 1] = 1; else if (!sal) L[2] = 1; } if (i) { if (!pri) L[iz ? 1 : 3] = -1; else if (!sal) L[0] = -1; }
      const d = pieza_(X, Y, w, h, L, R, hol); z.s('path', { d, fill: 'color-mix(in srgb,var(--k) 25%,var(--mesa))' }, G); pos.push([X + w / 2, Y]);
      if (pri && i && sal) z.enf(z.flecha(X + w / 2 + (iz ? 1 : -1) * w * .3, Y - sal - hol + 9, X + w / 2 + (iz ? 1 : -1) * w * .3, Y - 7, { g: 6, c: z.k }), i, 0, 260);
      const p = z.s('path', { d }), mo = !i ? 'pop' : iz ? 'izq' : 'der'; p.style.transition = 'fill .3s'; z.en(p, i, i ? 160 : 0, mo, 420);
      // el texto baja de cuerpo hasta que cabe; con poco alto, el icono va al lado
      const la = x.i && h < 128, ti = L[3] < 0 ? 8 : 0, td = L[1] < 0 ? 8 : 0, e = z.t(X + w / 2 + (ti - td) / 2, Y + h / 2, `${x.i ? ico(x.i, 24) : ''}<span><b>${H(x.t)}</b>${x.de ? `<br><span class="de">${H(x.de)}</span>` : ''}</span>`, { crudo: 1, an: w - 26 - ti - td, w: w - 26 - ti - td, cl: 'esl' + (la ? ' la' : '') }), g = e.querySelector('.ico');
      for (let q = x.i ? 23 : 25; q > 11; q--) { e.style.fontSize = q + 'px'; if (g) { const t = la ? Math.min(40, h * .42) : Math.min(76, h * .34, q * 3.1); g.setAttribute('width', t); g.setAttribute('height', t); } if (e.offsetHeight <= h - 16 - (L[0] < 0 ? 14 : 0) && e.scrollWidth <= e.clientWidth + 1) break; }
      if (L[0] < 0) e.style.top = Y + h / 2 + 7 + 'px'; z.en(e, i, i ? 160 : 0, mo, 420); O.push([p, e]);
    });
    z.al(k => O.forEach(([p, e], i) => { const on = i === k; p.style.fill = on ? z.k : C.ca; e.style.color = on ? OS : C.ti; }));
    if (z.est) return n; // en el móvil las piezas ocupan todo y no queda suelo donde ponerse
    const mu = z.muneco(54); z.cada((k, t) => { const [x1, y1] = pos[k], [xa, ya] = pos[Math.max(0, k - 1)], q = k ? E.va(lim((t - 60) / 540)) : 1; mu.style.left = mez(xa, x1, q) + 'px'; mu.style.top = mez(ya, y1, q) - 28 - Math.sin(q * Math.PI) * 34 + 'px'; });
    return n;
  };

  /* ---------- ciclo: a > b > c | texto del centro ---------- */
  T.ciclo = (z, s) => {
    const [a, ce = ''] = parte(s, ' | '), N_ = parte(a, ' > ').map(cosa), n = N_.length, r = 38, cx = z.W / 2, cy = z.H / 2 - 8, rx = Math.min(z.W / 2 - 96, 290), ry = z.H / 2 - 84, an = i => -Math.PI / 2 + i * 2 * Math.PI / n, P = (u, e = 0) => [cx + (rx + e) * Math.cos(u), cy + (ry + e) * Math.sin(u)], O = [];
    N_.forEach((x, i) => {
      const [X, Y] = P(an(i)), h = .34 * (4 / Math.max(4, n)) + .08, u0 = an(i) + h, u1 = an(i + 1) - h; let d = ''; for (let j = 0; j <= 20; j++) { const [p, q] = P(mez(u0, u1, j / 20)); d += `${j ? 'L' : 'M'}${p.toFixed(1)},${q.toFixed(1)}`; }
      z.svg.prepend(z.via(d, { c: 'color-mix(in srgb,var(--k) 25%,var(--mesa))', g: 6 })); const g = z.g(), [ex, ey] = P(u1), [fx, fy] = P(u1 - .05), al = Math.atan2(ey - fy, ex - fx); g.t = z.via(d, { c: z.k, g: 6 }, g); g.p = z.s('path', { d: `M${ex - 17 * Math.cos(al - .55)},${ey - 17 * Math.sin(al - .55)}L${ex},${ey}L${ex - 17 * Math.cos(al + .55)},${ey - 17 * Math.sin(al + .55)}`, fill: 'none', stroke: z.k, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); z.enf(g, i === n - 1 ? i : i + 1, i === n - 1 ? 600 : 0, 420);
      const c = x.i ? z.ico(X, Y - 10, x.i, { r }) : z.caja(X, Y, x.t, { w: 170, f: 20 }); z.hueco(c); z.en(c, i, i ? 340 : 0, 'pop'); O.push(c); if (x.i) z.en(z.t(X, Y + r - 6, x.t, { w: Math.min(190, z.W / 3.2), f: 19, ar: 1, b: 600, cl: 'halo' }), i, i ? 420 : 140);
    });
    if (ce) z.en(z.t(cx, cy, ce, { w: rx * 1.05, f: 24, b: 600 }), 0, 300);
    z.al(k => O.forEach((c, i) => { const on = i === k; if (N_[i].i) { c.style.background = on ? z.k : C.ca; c.querySelector('svg').style.stroke = on && OSC.has(z.k) ? '#fff' : on ? '#1b1b1f' : C.ti; } else c.classList.toggle('act', on); }));
    const b = z.s('circle', { r: 9, fill: C.am, stroke: C.ti, 'stroke-width': 3 }); z.cada((k, t, p) => { const on = k === n - 1 && t > 1100; b.style.opacity = on ? 1 : 0; if (on) { const [X, Y] = P(-Math.PI / 2 + (t - 1100) / 5200 * 2 * Math.PI); b.setAttribute('cx', X); b.setAttribute('cy', Y); } }); z.vivo = true; return n;
  };

  /* ---------- compara: (filas: a ; b |) [icono] Título: x ; y | [icono] Título: x ; y. Sale fila a fila; con «col» delante, columna a columna (para cuando cada frase habla de una) ---------- */
  T.compara = (z, s) => {
    const pc = /^col /.test(s); let P = parte(pc ? s.slice(4) : s, ' | '), fl = null; if (/^filas: /.test(P[0])) fl = parte(P.shift().slice(7), ' ; '); const Q = P.map(x => { const i = x.indexOf(': '), c = cosa(x.slice(0, i)); return { ...c, l: parte(x.slice(i + 2), ' ; ') }; }), m = Q.length, n = Math.max(...Q.map(q => q.l.length)), d = document.createElement('div'), col = [z.k, C.na === z.k ? C.az : C.na, C.li === z.k ? C.ve : C.li, C.ve]; d.className = 'cmp'; const co = z.est && m > 3 ? 2 : m; d.style.gridTemplateColumns = `repeat(${co},minmax(0,1fr))`; if (co < m) d.style.rowGap = '7px'; d.style.fontSize = (n > 5 || m > 3 ? 18 : z.est ? 18 : 20) + 'px'; z.d.append(d);
    for (let b = 0; b < m; b += co) { const Qb = Q.slice(b, b + co); Qb.forEach((q, i_) => { const i = b + i_, e = document.createElement('div'); e.className = 'cmp-t'; e.style.background = col[i % 4]; e.style.color = OSC.has(col[i % 4]) ? '#fff' : '#1b1b1f'; e.innerHTML = `${q.i && !(z.est && m > 2) ? ico(q.i, 34) : ''}<b>${H(q.t)}</b>`; d.append(e); z.en(e, pc ? i : 0, pc ? 0 : i * 260, 'baja'); });
      for (let j = 0; j < n; j++) { if (fl) { const e = document.createElement('div'); e.className = 'cmp-f'; e.innerHTML = H(fl[j] || ''); d.append(e); z.en(e, pc ? 0 : j + 1, 0, 'ver'); } Qb.forEach((q, i_) => { const i = b + i_; const e = document.createElement('div'); e.className = 'cmp-c'; e.innerHTML = H(q.l[j] || ''); d.append(e); z.en(e, pc ? i : j + 1, pc ? 200 + j * 260 : 140 + i * 420, i_ ? 'der' : 'izq'); }); } }
    { const ancha = () => [...d.querySelectorAll('.cmp-c,.cmp-t')].some(c => c.scrollWidth > c.clientWidth + 1), alto = () => { const a = d.firstChild.offsetTop, b = d.lastChild; return b.offsetTop + b.offsetHeight - a; }; for (let f = parseFloat(d.style.fontSize) + 1; f <= (z.est ? 24 : 28); f++) { d.style.fontSize = f + 'px'; if (alto() > z.H * .9 || ancha()) { d.style.fontSize = f - 1 + 'px'; break; } } }
    for (let f = parseFloat(d.style.fontSize); (d.scrollHeight > z.H + 2 || [...d.querySelectorAll('.cmp-c')].some(c => c.scrollWidth > c.clientWidth + 1)) && f > 12; f--) d.style.fontSize = f - 1 + 'px'; PIEZAS.entera([...d.querySelectorAll('.cmp-c,.cmp-t')], 11.5);
    d.querySelectorAll('.cmp-t').forEach(e => { const b = e.lastElementChild, pd = () => parseFloat(getComputedStyle(e).paddingRight); for (let f = parseFloat(getComputedStyle(e).fontSize); b.offsetLeft - e.offsetLeft * (b.offsetParent !== e) + b.scrollWidth + pd() > e.clientWidth + 1.5 && f > 11; f--) e.style.fontSize = f - 1 + 'px'; }); { const T_ = [...d.querySelectorAll('.cmp-t')], f = Math.min(...T_.map(e => parseFloat(getComputedStyle(e).fontSize))); T_.forEach(e => { e.style.fontSize = f + 'px'; }); }
    [...d.children].forEach(e => { if (e.className === 'cmp-f' || (!pc && e.className === 'cmp-t')) return; const g = document.createElement('div'); g.className = 'cmp-v'; Object.assign(g.style, { left: e.offsetLeft + 'px', top: e.offsetTop + 'px', width: e.offsetWidth + 'px', height: e.offsetHeight + 'px', borderRadius: getComputedStyle(e).borderRadius }); z.d.insertBefore(g, d); }); return pc ? m : n + 1;
  };

  /* ---------- balanza: [icono] Título: peso ; peso | [icono] Título: peso. Se inclina hacia donde hay más. Los pesos caen uno a cada lado; con « | por lados» al final, primero todos los de la izquierda ---------- */
  T.balanza = (z, s) => {
    const lados = / \| por lados$/.test(s); if (lados) s = s.replace(/ \| por lados$/, '');
    const Q = parte(s, ' | ').map(x => { const i = x.indexOf(': '), c = cosa(x.slice(0, i)); return { ...c, l: parte(x.slice(i + 2), ' ; ').map(y => { const m = y.match(/^(.*?)(?: \((\d)\))?$/); return { t: m[1], p: +(m[2] || 1) }; }) }; }), cx = z.W / 2, y0 = Math.min(120, z.H * .24), br = Math.min(z.W * .265, 250), O = [[], []], G = z.g(), ord = []; const n = Math.max(Q[0].l.length, Q[1].l.length); for (let i = 0; i < n; i++) [0, 1].forEach(l => { if (Q[l].l[i]) ord.push([l, i]); }); if (lados) ord.sort((a, b) => a[0] - b[0]);
    z.via(`M${cx},${y0}V${z.H - 26}M${cx - 74},${z.H - 26}H${cx + 74}`, { g: 11 }, G); const viga = z.via(`M${cx - br},${y0}H${cx + br}`, { g: 11 }), pl = [0, 1].map(() => z.via('', { g: 5 })), tit = Q.map((q, i) => z.t(0, 0, (q.i ? '' : '') + q.t, { f: 23, b: 700, w: br * 1.5 })), ic = Q.map((q, i) => q.i ? z.ico(0, 0, q.i, { r: 30, bg: i ? C.na : z.k }) : null); z.s('circle', { cx, cy: y0, r: 13, fill: C.am, stroke: C.ti, 'stroke-width': 5 });
    ord.forEach(([l, i], k) => { const e = z.caja(0, 0, Q[l].l[i].t, { w: br * 1.36, f: 18, bg: '' }); e.style.minWidth = br * .9 + 'px'; z.en(e, k + 1, 0, 'baja', 420); O[l].push(e); });
    const peso = (k, t) => { let a = 0, b = 0; ord.forEach(([l, i], j) => { const q = k > j + 1 ? 1 : k < j + 1 ? 0 : E.va(lim((t - 260) / 800)); if (l) b += Q[l].l[i].p * q; else a += Q[l].l[i].p * q; }); return lim((b - a) / 5, -1, 1) * .24; };
    z.cada((k, t) => { const a = peso(k, t) + (t < 1600 && k ? Math.sin(t / 130) * .012 * (1 - t / 1600) : 0); viga.setAttribute('d', `M${cx - br * Math.cos(a)},${y0 - br * Math.sin(a)}L${cx + br * Math.cos(a)},${y0 + br * Math.sin(a)}`); [0, 1].forEach(l => { const g = l ? 1 : -1, x = cx + g * br * Math.cos(a), y = y0 + g * br * Math.sin(a), py = y + z.H * .5, w = br * .78; pl[l].setAttribute('d', `M${x},${y}L${x - w},${py}M${x},${y}L${x + w},${py}M${x - w - 8},${py}H${x + w + 8}`); tit[l].style.left = x + 'px'; tit[l].style.top = py + 26 + 'px'; if (ic[l]) { ic[l].style.left = x + 'px'; ic[l].style.top = y - 2 + 'px'; } let yy = py - 5; O[l].forEach(e => { const h = e.offsetHeight; e.style.left = x + 'px'; e.style.top = yy - h / 2 + 'px'; yy -= h + 5; }); }); }); ord.forEach((_, k) => { z.ms[k + 1] = 1300; }); return ord.length + 1;
  };

  /* ---------- puente: [icono] una cosa | [icono] otra | lo que comparten | esto <> aquello (tabla rota: en qué se separan) ---------- */
  T.puente = (z, s) => {
    const [A, B, ...R] = parte(s, ' | '), D = [A, B].map(cosa), n = R.length, w = lim(z.W * .235, 104, 220), mu = z.muneco(z.est ? 50 : 60), y0 = z.est ? 66 : 78, h = Math.min((z.H - y0 - 6) / n, 118), Hh = h * n, a0 = w - 12, an = z.W - 2 * a0, CO = [z.k, z.k === C.am ? C.na : C.am];
    D.forEach((d, i) => { const x = i ? z.W - w : 0, c = CO[i], g = z.s('rect', { x, y: y0, width: w, height: Hh, rx: 20, fill: c }), l = OSC.has(c) ? '#fff' : '#1b1b1f'; z.en(g, 0, i * 120, 'sube'); let f = z.est ? 19 : 24; const e = z.t(i ? z.W - a0 / 2 : a0 / 2, y0 + Hh / 2, d.t, { f, b: 800, w: a0 - 8, c: l }); if (d.i) { e.insertAdjacentHTML('afterbegin', ico(d.i, z.est ? 32 : 42)); Object.assign(e.firstChild.style, { display: 'block', margin: '0 auto 6px' }); } while (f > 13 && (e.scrollWidth > e.clientWidth + 1 || e.offsetHeight > Hh - 14)) e.style.fontSize = --f + 'px'; z.en(e, 0, 200 + i * 120, 'ver'); });
    const tabla = (t, x, y, a, al, bg, c, dientes) => { let f = z.est ? 18 : 22; const e = z.t(x, y, `<span>${H(t)}</span>`, { crudo: 1, an: a, w: a, f, b: 600, bg, c, cl: 'losa' }); e.style.height = al + 'px'; e.style.boxSizing = 'border-box'; e.style.lineHeight = 1.15; if (dientes) e.style.clipPath = dientes; const q = e.firstChild; while (f > 13 && (q.offsetHeight > al - 8 || q.scrollWidth > a - 22)) e.style.fontSize = --f + 'px'; return e; };
    R.forEach((r, i) => {
      const y = y0 + h * i + (h - 8) / 2, [iz, de] = parte(r, ' <> '), al = h - 8;
      if (de === undefined) { z.en(tabla(iz, z.W / 2, y, an, al, C.ca), i + 1, 0, 'baja', 460); [a0 + 9, z.W - a0 - 9].forEach(x => z.en(z.t(x, y, '', { an: 7, bg: 'var(--ink-2)', cl: 'clavo' }), i + 1, 440, 'pop', 200)); }
      else { const a = an / 2 - 5, z1 = 'polygon(0 0,100% 0,calc(100% - 11px) 25%,100% 50%,calc(100% - 11px) 75%,100% 100%,0 100%)', z2 = 'polygon(11px 0,100% 0,100% 100%,11px 100%,0 75%,11px 50%,0 25%)', T2 = [tabla(iz, a0 + a / 2, y, a, al, `color-mix(in srgb,${CO[0]} 30%,var(--card))`, C.ti, z1), tabla(de, z.W - a0 - a / 2, y, a, al, `color-mix(in srgb,${CO[1]} 34%,var(--card))`, C.ti, z2)]; T2.forEach(e => z.en(e, i + 1, 0, 'ver', 300)); z.cada((k, t) => { const q = k > i + 1 ? 1 : k < i + 1 ? 0 : E.pop(lim((t - 260) / 460)); T2.forEach((e, j) => { e.style.rotate = (j ? -1 : 1) * 2.2 * (1 - q) * (q < 1 ? 1 : 0) + 'deg'; e.style.marginLeft = (j ? -1 : 1) * 5 * (1 - q) + 'px'; }); }); z.ms[i + 1] = 800; }
    });
    // el personaje espera en su orilla y cruza cuando está la última tabla
    const mw = mu.w, x1 = Math.max(mw / 2 + 4, w / 2), x2 = z.W - x1; z.cada((k, t) => { const q = k < n ? 0 : E.va(lim((t - 700) / 1700)); mu.style.left = mez(x1, x2, q) + 'px'; mu.style.top = y0 - mw / 2 + 1 - Math.abs(Math.sin(q * Math.PI * 5)) * 9 + 'px'; mu.style.translate = '-50% -50%'; }); z.ms[n] = 2500; return n + 1;
  };

  /* ---------- barras: unidad | Nombre 34 ; *Nombre 60 ---------- */
  T.barras = (z, s) => {
    const [u, l] = parte(s, ' | '), D = parte(l, ' ; ').map(x => { const c = cosa(x), m = c.t.match(/^(.*?)\s+(-?\d+(?:[.,]\d+)?)$/); return { ...c, t: m[1], v: +m[2].replace(',', '.'), dec: (m[2].split(/[.,]/)[1] || '').length }; }), n = D.length, mx = Math.max(...D.map(d => Math.abs(d.v))), al = Math.min(100, (z.H - 40) / n), y0 = (z.H - al * n) / 2, xl = Math.min(z.W * .36, 250), an = z.W - xl - Math.max(150, 96 + (u || '').length * 13);
    D.forEach((d, i) => { const y = y0 + al * (i + .5), h = Math.min(44, al * .66); z.en(z.t(xl - 14, y, d.t, { al: 'd', w: xl - 14, f: 20, b: d.d ? 700 : 500 }), i, 0, 'ver'); const b = z.s('rect', { x: xl, y: y - h / 2, height: h, rx: Math.min(12, h / 2), fill: d.d ? C.am : z.k }), v = z.t(xl, y, '', { al: 'i', f: 25, b: 800 }); z.cada((k, t, p) => { const q = p(i, 60, 900, E.va), w = an * Math.abs(d.v) / mx * q; b.setAttribute('width', Math.max(0, w)); v.style.left = xl + w + 14 + 'px'; v.textContent = q > 0 ? `${es((d.v * q).toFixed(d.dec), d.dec)}${u ? (/^[%€°]/.test(u) ? ' ' : ' ') + u : ''}` : ''; }); z.ms[i] = 1000; }); return n;
  };

  /* ---------- tiempo: 1808 [icono] texto ; 1810-1814 texto. El personaje recorre la línea ---------- */
  T.tiempo = (z, s) => {
    const D = parte(s, ' ; ').map(x => { const m = x.match(/^(\*?)(-?[\dIVXLa-zé. ]*?\d+|(?:siglo )?[IVXL]+(?: a\. ?C\.)?)(?:[-–](\d+))?(?: (a\. ?C\.))?\s+(.*)$/); const c = cosa((m[1] || '') + m[5]), sg = /siglo/.test(m[2]) && [...m[2].match(/[IVXL]+/)[0]].map(l => ({ I: 1, V: 5, X: 10, L: 50 }[l])).reduce((t, v, i, V) => t + (v < V[i + 1] ? -v : v), 0) * 100 - 50, a = sg || +(m[2].match(/-?\d+/) || [0])[0], ng = m[4] || sg && /a\./.test(m[2]) ? -1 : 1; return { ...c, f: m[2] + (m[3] ? `-${m[3]}` : '') + (m[4] ? ' ' + m[4] : ''), a: a * ng, b: m[3] ? +(m[3].length < 3 ? String(a).slice(0, -m[3].length) + m[3] : m[3]) * ng : null }; }), n = D.length, O = [], pos = [];
    if (z.est) { // de arriba abajo: la línea se llena hasta la fecha de cada paso, y su icono se enciende
      const al = z.H / n, la = D.some(d => d.f.length > 8), r = Math.min(19, al * .36), x = (la ? 112 : 84) + r, y0 = al * .5, y1 = z.H - al * .5, on = OSC.has(z.k) ? '#fff' : '#1b1b1f'; z.linea(x, y0, x, y1, { c: 'color-mix(in srgb,var(--k) 26%,var(--mesa))', g: 8 }); const av = z.linea(x, y0, x, y0, { c: z.k, g: 8 });
      D.forEach((d, i) => { const y = al * (i + .5), re = i ? 300 : 0; pos.push(y); const c = z.t(x, y, d.i ? ico(d.i, r * 1.15) : '', { crudo: 1, cl: 'hito' }); Object.assign(c.style, { width: 2 * r + 'px', height: 2 * r + 'px' }); z.en(c, i, re, 'pop'); z.en(z.t(x - r - 10, y, d.f, { al: 'd', f: la ? 18 : 19, b: 800, w: la ? 104 : 76 }), i, re); const e = z.t(x + r + 12, y, d.t, { al: 'i', f: Math.min(20, al * .36), w: z.W - x - r - 16 }); z.en(e, i, re + 80, 'izq'); O.push([c, e]); });
      z.cada((k, t) => { const y = mez(pos[Math.max(0, k - 1)], pos[k], k ? E.va(lim(t / 420)) : 1); av.setAttribute('d', `M${x},${y0}L${x},${y}`); }); z.al(k => O.forEach(([c, e], i) => { const q = i === k; c.style.background = q ? z.k : i < k ? 'color-mix(in srgb,var(--k) 34%,var(--card))' : C.ca; c.style.color = q ? on : C.ti; e.style.fontWeight = q ? 700 : 500; })); return n;
    }
    const x0 = 86, x1 = z.W - 86, cy = z.H / 2, mi = Math.min(...D.map(d => d.a)), ma = Math.max(...D.map(d => d.b || d.a)), sep = (x1 - x0) / Math.max(1, n - 1), X = D.map((d, i) => mez(x0 + sep * i, x0 + (d.a - mi) / Math.max(1, ma - mi) * (x1 - x0), .35)); for (let v = 0; v < 6; v++) for (let i = 1; i < n; i++) { const f = sep * .72 - (X[i] - X[i - 1]); if (f > 0) { X[i - 1] = Math.max(x0, X[i - 1] - f / 2); X[i] = Math.min(x1, X[i] + f / 2); } }
    z.via(`M${x0 - 40},${cy}H${x1 + 40}`, { c: 'color-mix(in srgb,var(--k) 26%,var(--mesa))', g: 12 }); const av = z.via(`M${x0 - 40},${cy}H${x1 + 40}`, { c: z.k, g: 12 }); av.setAttribute('stroke-dasharray', 1);
    D.forEach((d, i) => { const ar = i % 2 === 0, g = ar ? -1 : 1, w = Math.min(230, sep * 1.75), con = d.i ? 74 : 0; pos.push([X[i], cy]); z.en(z.linea(X[i], cy + g * 14, X[i], cy + g * 50, { g: 4, c: C.t2 }), i, 420, 'traza', 220); z.en(z.s('circle', { cx: X[i], cy, r: 15, fill: d.d ? C.am : C.ca, stroke: C.ti, 'stroke-width': 5 }), i, 380, 'pop'); const e = document.createElement('div'); e.className = 'lt tie'; e.innerHTML = `${d.i ? ico(d.i, 46) : ''}<b>${d.f}</b><span>${H(d.t)}</span>`; Object.assign(e.style, { left: lim(X[i], w / 2 + 4, z.W - w / 2 - 4) + 'px', top: cy + g * 56 + 'px', width: w + 'px', translate: `-50% ${ar ? -100 : 0}%` }); z.d.append(e); z.en(e, i, 460, 'sube'); });
    const mu = z.muneco(58); z.cada((k, t) => { const a = k ? X[k - 1] : x0 - 40, q = E.va(lim(t / 560)), x = mez(a, X[k], q); mu.style.left = x + 'px'; mu.style.top = cy - 45 - Math.abs(Math.sin(q * Math.PI * 2)) * 16 + 'px'; av.setAttribute('stroke-dashoffset', 1 - (x - x0 + 40) / (x1 - x0 + 80)); mu.style.opacity = k % 2 === 0 && q > .9 ? Math.max(0, 1 - (q - .9) * 10) : 1; }); return n;
  };

  /* ---------- arbol: Raíz > [icono] rama: hoja, hoja ; [icono] rama: hoja ---------- */
  T.arbol = (z, s) => {
    const [r, l] = parte(s, ' > '), R = parte(l, ' ; ').map(x => { const i = x.indexOf(': '), c = cosa(i < 0 ? x : x.slice(0, i)); return { ...c, h: i < 0 ? [] : parte(x.slice(i + 2), ', ') }; }), n = R.length, rc = cosa(r), ah = z.H / n, xr = z.est ? 74 : 104, xb = z.est ? z.W * .47 : z.W * .42, xh = z.est ? z.W * .66 : z.W * .63, raiz = z.caja(xr, z.H / 2, `${rc.t}`, { w: Math.min(z.est ? 136 : 196, z.W * .34), f: rc.t.split(/\s+/).some(p => p.length > 12) ? z.est ? 15 : 20 : 23, bg: z.k, cl: 'lleno', c: OSC.has(z.k) ? '#fff' : '#1b1b1f' }); z.en(raiz, 0, 0, 'pop');
    const xb_ = Math.max(xb, xr + raiz.offsetWidth / 2 + 34 + Math.min(200, z.W * .29) / 2), xh_ = Math.max(xh, xb_ + Math.min(200, z.W * .29) / 2 + 26); R.forEach((b, i) => { const y = ah * (i + .5), rw = raiz.offsetWidth / 2, c = z.caja(xb_, y, b.t, { w: Math.min(z.est ? 150 : 200, z.W * .29), f: z.est ? 17 : 20, cl: b.i ? 'con' : '' }); if (b.i) c.insertAdjacentHTML('afterbegin', ico(b.i, 30)); const bw = c.offsetWidth / 2, dv = `M${xr + rw},${z.H / 2}C${(xr + rw + xb_ - bw) / 2},${z.H / 2} ${(xr + rw + xb_ - bw) / 2},${y} ${xb_ - bw},${y}`; z.svg.prepend(z.via(dv, { c: 'color-mix(in srgb,var(--k) 25%,var(--mesa))', g: 5 })); z.hueco(c); const v = z.via(dv, { c: z.k, g: 5 }); z.svg.append(v); z.en(v, i + 1, 0, 'traza', 420); z.en(c, i + 1, 300, 'pop'); const sh = Math.min(42, (ah - 8) / Math.max(1, b.h.length)); b.h.forEach((h, j) => { const yy = y + (j - (b.h.length - 1) / 2) * sh; z.en(z.linea(xb_ + bw + 6, y, xh_ - 8 + (xb_ + bw + 20 > xh_ ? 24 : 0), yy, { g: 3, c: C.ln }), i + 1, 520 + j * 110, 'traza', 240); z.en(z.t(Math.max(xh_, xb_ + bw + 34), yy, h, { al: 'i', f: Math.min(20, sh * .62), w: z.W - Math.max(xh_, xb_ + bw + 34) }), i + 1, 620 + j * 110, 'izq', 300); }); }); return n + 1;
  };

  /* ---------- capas: [icono] arriba => detalle ; [icono] abajo => detalle ( | rotulo ). Caen una sobre otra ---------- */
  T.capas = (z, s) => {
    const [l, tt] = parte(s, ' | '), D = parte(l, ' ; ').map(cosa), n = D.length, ah = Math.min(92, (z.H - (tt ? 50 : 16)) / n), y0 = (z.H - ah * n) / 2 + (tt ? 20 : 0), an = z.est ? z.W * .5 : z.W * .46, pir = /pir[aá]mide/i.test(tt || ''); if (tt) z.en(z.t(z.W / 2, 20, tt, { f: 23, b: 700, w: z.W }), 0, 0, 'ver');
    D.forEach((d, j) => { const i = n - 1 - j, y = y0 + ah * j, c = [z.k, C.am, C.ce, C.rs, C.lm, C.na, C.li, C.ve].filter((x, q, a) => a.indexOf(x) === q)[j % 7], w = pir ? an * (.42 + .58 * j / Math.max(1, n - 1)) : an, e = z.t(an / 2 + 6, y + ah / 2 - 2, d.t, { an: w, w: w, f: Math.min(21, ah * .34), b: 700, bg: c, c: OSC.has(c) ? '#fff' : '#1b1b1f', cl: 'losa' }); e.style.height = ah - 7 + 'px'; if (d.i) e.insertAdjacentHTML('afterbegin', ico(d.i, Math.min(34, ah * .5))); z.hueco(e); z.en(e, i, 0, 'baja', 420); if (d.de) { z.en(z.linea(an + 14, y + ah / 2, an + 44, y + ah / 2, { g: 4, c: C.ln }), i, 380, 'traza', 200); z.en(z.t(an + 54, y + ah / 2, d.de, { al: 'i', f: 19, w: z.W - an - 58 }), i, 460, 'izq'); } }); return n;
  };

  /* ---------- red: [icono] centro | [icono] idea ; [icono] idea ---------- */
  // en el móvil, con cuatro ramas o más que llevan texto, el centro sube y las ramas salen de un tronco, a un lado y a otro
  const arbolRed = (z, ce, D) => {
    const cx = z.W / 2, fi = Math.ceil(D.length / 2), y0 = 118, al = (z.H - y0) / fi, r = Math.min(30, al * .36), O = [], w = cx - 2 * r - 30; z.en(z.ico(cx, 42, ce.i, { r: 38, bg: z.k }), 0, 0, 'pop'); z.en(z.t(cx, 98, ce.t, { f: 22, b: 700, w: z.W - 20 }), 0, 200);
    D.forEach((d, i) => { const f = Math.floor(i / 2), g = i % 2 ? 1 : -1, y = y0 + al * (f + .5), X = cx + g * (r + 14); if (!(i % 2)) z.en(z.linea(cx, f ? y - al : y0 - 2, cx, y, { c: z.k, g: 5 }), i + 1, 0, 'traza', 260); z.en(z.linea(cx, y, cx + g * 14, y, { c: z.k, g: 5 }), i + 1, 160, 'traza', 160); const e = z.hueco(z.ico(X, y, d.i, { r })); z.en(e, i + 1, 220, 'pop'); O.push(e);
      const q = z.t(X + g * (r + 8), y, '', { al: g > 0 ? 'i' : 'd', w, f: 18 }); q.innerHTML = `<b>${H(d.t)}</b>${d.de ? `<br><span class="de">${H(d.de)}</span>` : ''}`; q.style.textAlign = g > 0 ? 'left' : 'right'; for (let f = 18; q.offsetHeight > al - 6 && f > 14; f--) q.style.fontSize = f - 1 + 'px'; z.en(q, i + 1, 320, g > 0 ? 'der' : 'izq'); });
    z.al(k => O.forEach((e, i) => { const on = i === k - 1; e.style.background = on ? C.am : C.ca; e.querySelector('svg').style.stroke = on ? '#1b1b1f' : C.ti; })); return D.length + 1;
  };
  T.red = (z, s) => {
    { const [c, l] = parte(s, ' | '), D = parte(l, ' ; ').map(cosa), ce = cosa(c), n = D.length; if (z.est && n > 3 && ce.i && D.every(d => d.i) && (ce.t.length > 16 || D.some(d => d.de || d.t.length > 16))) return arbolRed(z, ce, D); }
    const [c, l] = parte(s, ' | '), D = parte(l, ' ; ').map(cosa), n = D.length, ce = cosa(c), cx = z.W / 2, cy = z.H / 2 - 6, rx = z.W / 2 - (z.est ? 78 : 118), ry = z.H / 2 - 74, a0 = n % 2 ? -Math.PI / 2 : -Math.PI / 2 + Math.PI / n, O = [];
    const mid = ce.i ? z.ico(cx, cy - 18, ce.i, { r: 56, bg: z.k }) : z.caja(cx, cy, ce.t, { w: 240, f: 25, bg: z.k, cl: 'lleno', c: OSC.has(z.k) ? '#fff' : '#1b1b1f' }); z.en(mid, 0, 0, 'pop'); if (ce.i) z.en(z.t(cx, cy + 44, ce.t, { f: 23, b: 700, w: 260, ar: 1, cl: 'halo' }), 0, 200);
    D.forEach((d, i) => { const u = a0 + i * 2 * Math.PI / n, X = cx + rx * Math.cos(u), Y = cy + ry * Math.sin(u), li = z.via(`M${mez(cx, X, .3)},${mez(cy, Y, .34)}L${mez(cx, X, .74)},${mez(cy, Y, .7)}`, { c: z.k, g: 5 }); z.en(li, i + 1, 0, 'traza', 300); const e = z.hueco(d.i ? z.ico(X, Y - 16, d.i, { r: 36 }) : z.caja(X, Y, d.t, { w: z.est ? 150 : 210, f: 20 })); z.en(e, i + 1, 220, 'pop'); O.push(e); if (d.i) { const q = z.t(X, Y + 22, `**${d.t}**${d.de ? '<br>' + H(d.de) : ''}`, { w: z.est ? 150 : 220, f: 18, ar: 1, cl: 'halo', crudo: 0 }); q.innerHTML = `<b>${H(d.t)}</b>${d.de ? `<br><span class="de">${H(d.de)}</span>` : ''}`; z.en(q, i + 1, 320); } });
    z.al(k => O.forEach((e, i) => { const on = i === k - 1; if (D[i].i) { e.style.background = on ? C.am : C.ca; e.querySelector('svg').style.stroke = on ? '#1b1b1f' : C.ti; } else e.classList.toggle('act', on); })); return n + 1;
  };

  /* ---------- anida: grande > mediano > pequeño (uno dentro de otro) ---------- */
  T.anida = (z, s) => {
    const D = parte(s, ' > ').map(cosa), n = D.length, R = Math.min(z.H / 2 - 6, z.W * .3), cx = z.est ? R + 6 : z.W * .34, cy = z.H / 2, CC = [z.k, C.am, C.ce, C.rs, C.lm, C.na].filter((x, q, a) => a.indexOf(x) === q);
    D.forEach((d, i) => { const r = R * (1 - i * .82 / n), y = cy + (R - r) * .86, c = z.s('circle', { cx, cy: y, r, fill: CC[i % CC.length], stroke: C.ti, 'stroke-width': 4 }); z.en(c, i, 0, 'pop', 560); const ty = z.H * (i + .5) / n, bx = cx + R + 26; z.en(z.via(`M${cx + r * .72},${y - r * .69}L${bx - 6},${ty}`, { g: 3, c: C.t2 }), i, 360, 'traza', 260); const e = z.t(bx, ty, '', { al: 'i', w: z.W - bx - 4, f: 20 }); e.innerHTML = `${d.i ? ico(d.i, 28) + ' ' : ''}<b>${H(d.t)}</b>${d.de ? `<br><span class="de">${H(d.de)}</span>` : ''}`; z.en(e, i, 460, 'izq'); }); return n;
  };

  /* ---------- escala: 0 14 pH | 2 Limón ; 7 Agua ; 12 Lejía ---------- */
  T.escala = (z, s) => {
    const [a, l] = parte(s, ' | '), [lo, hi] = nums(a), u = a.replace(/-?\d+(?:[.,]\d+)?/g, '').trim(), D = parte(l, ' ; ').map(x => { const c = cosa(x), m = c.t.match(/^(-?\d+(?:[.,]\d+)?)\s+(.*)$/); return { ...c, v: +m[1].replace(',', '.'), n: m[1], t: m[2] }; }), x0 = 60, x1 = z.W - 60, cy = z.H * .56, X = v => mez(x0, x1, (v - lo) / (hi - lo)), id = 'gr' + Math.random().toString(36).slice(2, 7), df = z.s('defs'), gr = z.s('linearGradient', { id }, df); (u === 'pH' ? [[0, C.ro], [.5, C.am], [1, C.az]] : [[0, C.ce], [.55, C.am], [1, C.ro]]).forEach(([o, c]) => z.s('stop', { offset: o, 'stop-color': c }, gr)); z.s('rect', { x: x0, y: cy - 13, width: x1 - x0, height: 26, rx: 13, fill: `url(#${id})` });
    z.t(x0, cy + 40, es(lo), { f: 20, b: 700 }); z.t(x1, cy + 40, es(hi), { f: 20, b: 700 }); if (u) z.t(z.W / 2, cy + 44, u, { f: 21, b: 600 }); const OC = [];
    D.forEach((d, i) => { const x = X(d.v), e = z.caja(0, 0, `**${d.n}** ${d.t}`, { w: 190, f: 19 }); if (d.i) e.insertAdjacentHTML('afterbegin', ico(d.i, 28)); const w = e.offsetWidth, h = e.offsetHeight, cx = lim(x, w / 2 + 4, z.W - w / 2 - 4), F = i % 2 ? [-170, -84, 112, -252] : [-84, -170, 112, -252], dy = F.find(q => cy + q - h / 2 > 2 && !OC.some(o => o[2] === q && Math.abs(o[0] - cx) < (o[1] + w) / 2 + 8)) ?? F[0], y = cy + dy; OC.push([cx, w, dy]); e.style.left = cx + 'px'; e.style.top = y + 'px'; z.en(dy < 0 ? z.linea(x, y + h / 2 + 2, x, cy - 20, { g: 4 }) : z.linea(x, y - h / 2 - 2, x, cy + 20, { g: 4 }), i, 420, 'traza', 220); z.en(e, i, 500, 'pop'); });
    const b = z.s('circle', { r: 19, cy, fill: C.ca, stroke: C.ti, 'stroke-width': 5 }); z.cada((k, t) => b.setAttribute('cx', mez(X(k ? D[k - 1].v : lo), X(D[k].v), E.va(lim(t / 520))))); return D.length;
  };

  /* ---------- puntos: 100 | 39 Nombre ; 61 Nombre. Una cuadrícula en la que se cuentan ---------- */
  T.puntos = (z, s) => {
    const [a, l] = parte(s, ' | '), tot = nums(a)[0], D = parte(l, ' ; ').map(x => { const c = cosa(x), m = c.t.match(/^(\d+)\s+(.*)$/); return { ...c, v: +m[1], t: m[2] }; }), co = tot <= 20 ? 5 : tot <= 50 ? 10 : 10, fi = Math.ceil(tot / co), an = z.est ? z.W * .52 : z.W * .5, p = Math.min(an / co, (z.H - 20) / fi), y0 = (z.H - p * fi) / 2, CC = [z.k, C.am, C.rs, C.lm, C.li, C.na].filter((x, q, b) => b.indexOf(x) === q), O = []; let ac = 0;
    for (let i = 0; i < tot; i++) O.push(z.s('circle', { cx: p * (i % co + .5), cy: y0 + p * (Math.floor(i / co) + .5), r: p * .36, fill: C.ca, stroke: C.ln, 'stroke-width': 2 }));
    D.forEach((d, i) => { const de = ac; ac += d.v; const c = CC[i % CC.length]; z.cada((k, t, q) => { const m = Math.round(q(i, 0, 900, E.lin) * d.v); for (let j = 0; j < d.v; j++) if (O[de + j]) { const on = j < m; if (O[de + j]._o !== on) { O[de + j]._o = on; O[de + j].setAttribute('fill', on ? c : C.ca); O[de + j].setAttribute('stroke', on ? c : C.ln); } } }); z.ms[i] = 1000; const e = z.t(p * co + 28, z.H * (i + .5) / D.length, '', { al: 'i', w: z.W - p * co - 36, f: 21 }); e.innerHTML = `<span class="pto"><b class="gran" style="border-color:${c}">${d.v}</b><span>${H(d.t)}${d.de ? `<br><span class="de">${H(d.de)}</span>` : ''}</span></span>`; z.en(e, i, 300, 'izq'); }); return D.length;
  };

  /* ---------- tabla: cab ; cab / celda ; celda / … | fila 2 texto | col 3 texto | celda 2 3 texto ---------- */
  T.tabla = (z, s) => {
    const [a, ...op] = parte(s, ' | '), F = parte(a, ' / ').map(f => parte(f, ' ; ')), d = document.createElement('div'), co = F[0].length; d.className = 'tbl'; d.style.width = 'max-content'; d.style.maxWidth = z.W + 'px'; d.style.gridTemplateColumns = `repeat(${co},auto)`; d.style.fontSize = (co > 5 || F.length > 8 ? 17 : z.est ? 18 : 21) + 'px'; z.d.append(d); const Ce = F.map((f, i) => f.map((x, j) => { const e = document.createElement('div'); e.className = i ? j ? '' : 'pr' : 'cb'; e.innerHTML = `<span>${H(x).replace(/(^|\s)-(?=\p{L})/gu, '$1-\u2060')}</span>`; d.append(e); z.en(e, 0, i * 70, 'ver', 300); return e; }));
    const nota = z.t(z.W / 2, z.H - 4, '', { f: 22, b: 600, w: z.W - 20, cl: 'nota' }); nota.style.translate = '-50% -100%'; const fijas = !op.length, hn = op.some(o => o.length > (z.est ? 50 : 86)) ? 84 : 50; d.style.top = `calc(50% - ${hn * .45}px)`;
    if (fijas) { F.slice(1).forEach((_, i) => op.push(`fila ${i + 1}`)); } z.al(k => { const o = op[k - 1], m = o && (o.match(/^(celda)\s+(\d+)\s+(\d+)\s*(.*)$/) || o.match(/^(fila|col)\s+(\d+)()\s*(.*)$/)); Ce.forEach((f, i) => f.forEach((e, j) => { const on = m && (m[1] === 'fila' ? i === +m[2] : m[1] === 'col' ? j === m[2] - 1 && i > 0 : i === +m[2] && j === m[3] - 1); e.classList.toggle('on', !!on); e.classList.toggle('off', !!m && !on && i > 0 && !(m[1] === 'fila' && fijas)); })); nota.innerHTML = m && m[4] ? H(m[4]) : ''; }); for (let f = Math.min(30, 40 - F.length * 2 - co * 1.5); f >= 11; f--) { d.style.fontSize = f + 'px'; if (d.scrollHeight <= z.H - hn && d.scrollWidth <= z.W + 1 && d.offsetWidth < z.W + 1 && !(f > 20 && Ce.some(r => r.some(e => e.offsetHeight > f * 3.4)))) break; } return op.length + 1;
  };

  /* ---------- frase: {El niño:sujeto} {come:verbo} {pan:CD} | arco 1 2 concuerdan | nota texto ---------- */
  T.frase = (z, s) => {
    const [a, ...op] = parte(s, ' | '), d = document.createElement('div'); d.className = 'fra'; let i = 0; const O = [], CC = [z.k, C.na, C.ve, C.rs, C.li, C.ce, C.am, C.ro].filter((x, q, b) => b.indexOf(x) === q), n0 = a.length; d.style.fontSize = (n0 > 170 ? 23 : n0 > 100 ? 28 : z.est ? 26 : 34) + 'px'; const pi = {};
    a.split(/(\{[^}]+\})/).forEach(x => { if (!x.trim()) return; const m = x.match(/^\{(.+?)(?::([^:}]+))?\}$/), e = document.createElement('span'); if (!m) { e.className = 'pal'; e.innerHTML = H(x.trim()); d.append(e); return; } const et = m[2] || '', c = pi[et] = pi[et] || CC[Object.keys(pi).length % CC.length]; e.className = 'pal m'; e.style.setProperty('--c', c); e.innerHTML = `<span class="w">${H(m[1])}</span><small>${H(et)}</small>`; d.append(e); O.push([e, i++, et]); }); z.d.append(d); z.en(d, 0, 0, 'ver');
    const N_ = O.length, dentro = op.map(o => o.match(/^(arco|nota)\s+(.*)$/)), K = 1 + N_ + op.length; z.al(k => O.forEach(([e, j]) => { e.classList.toggle('on', k > j); e.classList.toggle('act', k === j + 1); })); d.style.top = (op.length ? z.H * .42 : z.H / 2) + 'px';
    dentro.forEach((m, j) => { const pa = 1 + N_ + j; if (m && m[1] === 'arco') { const q = m[2].match(/^(\d+) (\d+)\s*(.*)$/), P = [q[1], q[2]].map(x => { const b = z.mide(O[x - 1][0].querySelector('.w')); return [b[0] + b[2] / 2, b[1]]; }), y = Math.min(P[0][1], P[1][1]), al = 46 + Math.abs(P[1][0] - P[0][0]) * .12; z.en(z.via(`M${P[0][0]},${P[0][1] - 4}C${P[0][0]},${y - al} ${P[1][0]},${y - al} ${P[1][0]},${P[1][1] - 4}`, { c: C.ro, g: 5 }), pa, 0, 'traza', 520, K > pa + 1 ? pa + 1 : undefined); z.en(z.t((P[0][0] + P[1][0]) / 2, y - al * .75 - 18, q[3], { f: 20, b: 700, w: 320, c: C.ti }), pa, 380, 'sube', 400, K > pa + 1 ? pa + 1 : undefined); } else z.en(z.t(z.W / 2, z.H - 8, m ? m[2] : op[j], { f: 22, b: 600, w: z.W - 40, cl: 'nota abajo' }), pa, 0, 'sube', 400, K > pa + 1 ? pa + 1 : undefined); }); return K;
  };

  /* ---------- cambia: a Someone / b stole / c my bike => c My bike / b was stolen. Las piezas con la misma letra viajan ---------- */
  T.cambia = (z, s) => {
    const V = parte(s, ' => ').map(v => { const [p, no = ''] = parte(v, ' :: '); return { no, p: parte(p, ' / ').map(x => { const m = x.match(/^([a-z])\s+(.*)$/); return { id: m[1], t: m[2] }; }) }; }), ids = [...new Set(V.flatMap(v => v.p.map(x => x.id)))], CC = [z.k, C.na, C.ve, C.rs, C.li, C.am, C.ce, C.ro].filter((x, q, b) => b.indexOf(x) === q), n = V.length, tam = Math.max(...V.map(v => v.p.map(x => x.t).join(' ').length)); let f = tam > 70 ? 23 : tam > 42 ? 27 : z.est ? 26 : 33, L, aire;
    const arma = () => V.map(v => { const E_ = v.p.map(x => { const c = CC[ids.indexOf(x.id) % CC.length], e = z.t(0, 0, x.t, { f, b: 700, bg: c, c: OSC.has(c) ? '#fff' : '#1b1b1f', cl: 'fx viajera', w: z.W - 30 }); return { ...x, e, w: e.offsetWidth, h: e.offsetHeight }; }); const F = [[]]; let x = 0; E_.forEach(q => { if (x + q.w > z.W - 20 && F[F.length - 1].length) { F.push([]); x = 0; } F[F.length - 1].push(q); x += q.w + 10; }); const no = v.no && z.t(z.W / 2, 0, v.no, { f: 20, w: z.W - 40, c: C.t2 }), al = F.map(l => Math.max(...l.map(q => q.h)) + 5), an = no ? no.offsetHeight + 2 : 0; return { E_, F, no, al, an, B: al.reduce((a, x) => a + x, an) }; });
    for (; ; f -= 2) { L = arma(); aire = (z.H - L.reduce((a, l) => a + l.B, 0)) / n; if (aire > 26 || f < 20) break; L.forEach(l => { l.E_.forEach(q => q.e.remove()); if (l.no) l.no.remove(); }); } // cada fila, a su altura; si no cabe, letra algo menor
    { let y = aire / 2; L.forEach((l, i) => { l.y0 = y; l.F.forEach((fi, r) => { let X = (z.W - fi.reduce((a, q) => a + q.w + 10, -10)) / 2; fi.forEach(q => { q.x = X + q.w / 2; q.y = y + l.al[r] / 2; X += q.w + 10; }); y += l.al[r]; }); if (l.no) { l.no.style.top = y + l.an / 2 + 'px'; z.en(l.no, i, i ? 700 : 300); } y += l.an; l.y1 = y; y += aire; }); }
    L.forEach((l, i) => l.E_.forEach((q, j) => { const de = i && L[i - 1].E_.find(o => o.id === q.id); if (!i || !de) { q.e.style.left = q.x + 'px'; q.e.style.top = q.y + 'px'; z.en(q.e, i, i ? 620 : j * 160, 'pop'); return; } z.cada((k, t) => { const u = k > i ? 1 : k < i ? 0 : E.va(lim((t - j * 110) / 760)); q.e.style.opacity = u > 0 ? 1 : 0; q.e.style.left = mez(de.x, q.x, u) + 'px'; q.e.style.top = mez(de.y, q.y, u) - Math.sin(u * Math.PI) * 14 + 'px'; }); z.ms[i] = 1300; })); for (let i = 1; i < n; i++) { const me = (L[i - 1].y1 + L[i].y0) / 2, al = Math.max(9, Math.min(16, aire / 2 - 4)), e = z.flecha(z.W / 2 - 30, me - al, z.W / 2 - 30, me + al, { c: C.t2 }); z.svg.append(e); e.setAttribute('transform', 'translate(30,0)'); z.enf(e, i, 0, 260); } return n;
  };

  /* ---------- marca: verso con {trozo:nota} / otro verso. Subraya y anota al margen ---------- */
  T.marca = (z, s) => {
    const [a, fu = ''] = parte(s, ' | '), d = document.createElement('div'); d.className = 'mar'; const O = []; d.innerHTML = parte(a, ' / ').map(v => `<p>${v.split(/(\{[^}]+\})/).map(x => { const m = x.match(/^\{(.+?):([^:}]+)\}$/); if (!m) return H(x); O.push(m[2]); return `<mark data-i="${O.length - 1}">${H(m[1])}<sup>${O.length}</sup></mark>`; }).join('')}</p>`).join('') + (fu ? `<small>${H(fu)}</small>` : ''); d.style.fontSize = (a.length > 330 ? 19 : a.length > 200 ? 22 : a.length > 110 ? 25 : 31) + 'px'; z.d.append(d); z.en(d, 0, 0, 'ver'); const l = document.createElement('ol'); l.className = 'mar-n'; O.forEach(x => { const e = document.createElement('li'); e.innerHTML = H(x); l.append(e); }); z.d.append(l); if (z.est) { d.style.width = z.W + 'px'; l.style.cssText = `left:0;top:auto;bottom:0;translate:0;width:${z.W}px`; d.style.cssText += ';top:0;translate:0'; }
    [...l.children].forEach((e, i) => z.en(e, i + 1, 240, 'izq')); z.al(k => d.querySelectorAll('mark').forEach((m, i) => { m.classList.toggle('on', k > i); m.classList.toggle('act', k === i + 1); })); return O.length + 1;
  };

  /* ---------- dialogo: materia Nombre: frase / materia Nombre: frase ---------- */
  T.dialogo = (z, s) => {
    const D = parte(s, ' / ').map(x => { const m = x.match(/^([a-z]+)\s+(.+?): (.*)$/); return { p: m[1], n: m[2], t: m[3] }; }), Q = [...new Set(D.map(d => d.n))], w = z.est ? 92 : 132, pz = Q.map((n, i) => { const x = i ? z.W - w / 2 - 6 : w / 2 + 6, e = document.createElement('div'); e.className = 'lt'; e.style.cssText = `left:${x}px;top:${z.H - w * .62 - 30}px;width:${w}px;translate:-50% -50%;max-width:none`; e.innerHTML = PIEZAS.pieza(D.find(d => d.n === n).p, 'fija'); z.d.append(e); z.en(e, Math.max(0, D.findIndex(d => d.n === n)), 0, 'sube'); z.en(z.t(x, z.H - 12, n, { f: 19, b: 700, w: w + 60 }), Math.max(0, D.findIndex(d => d.n === n)), 120); return e; }), n = D.length, an = z.W - (z.est ? 40 : 2 * w + 40), alto = z.est ? z.H - w * 1.3 - 40 : z.H - 20, B = D.map((d, i) => { const l = Q.indexOf(d.n), e = z.t(0, 0, d.t, { f: n > 4 ? 19 : 21, w: an * .82, cl: 'glo ' + (l ? 'de-d' : 'de-i'), al: 'i' }); return [e, l]; }); let y = 0; const hs = B.map(([e]) => e.offsetHeight), sep = Math.min(20, (alto - hs.reduce((a, b) => a + b, 0)) / n); B.forEach(([e, l], i) => { e.style.top = 6 + y + hs[i] / 2 + 'px'; e.style.left = (l ? (z.W + an) / 2 - e.offsetWidth : (z.W - an) / 2) + 'px'; y += hs[i] + Math.max(6, sep); z.en(e, i, 140, 'pop'); });
    z.al(k => pz.forEach((e, i) => { const h = Q.indexOf(D[k].n) === i; PIEZAS.cara(e.firstChild, h ? 'abierta' : 'contenta'); if (h) PIEZAS.gesto(e.firstChild, 'asiente'); })); return n;
  };

  /* ---------- mapa: es|eu|mundo | p lugar texto | f lugar > lugar texto | r Zona, Zona texto ---------- */
  const LUG = { madrid: [40.42, -3.7], barcelona: [41.39, 2.17], sevilla: [37.39, -5.98], valencia: [39.47, -.38], bilbao: [43.26, -2.93], zaragoza: [41.65, -.88], granada: [37.18, -3.6], cordoba: [37.88, -4.78], toledo: [39.86, -4.02], cadiz: [36.53, -6.29], covadonga: [43.31, -5.05], burgos: [42.34, -3.7], leon: [42.6, -5.57], santiago: [42.88, -8.54], oviedo: [43.36, -5.85], guernica: [43.31, -2.68], teruel: [40.34, -1.11], badajoz: [38.88, -6.97], salamanca: [40.97, -5.66], malaga: [36.72, -4.42], melilla: [35.29, -2.94], ceuta: [35.89, -5.32], annual: [35.12, -3.58], tetuan: [35.57, -5.37], gibraltar: [36.14, -5.35], navas: [38.28, -3.58], tordesillas: [41.5, -5], valladolid: [41.65, -4.72], numancia: [41.81, -2.44], ampurias: [42.13, 3.12], cartagena: [37.6, -.99], merida: [38.92, -6.34], tarraco: [41.12, 1.25], atapuerca: [42.37, -3.51], altamira: [43.38, -4.12], pamplona: [42.82, -1.64], bailen: [38.1, -3.77], vitoria: [42.85, -2.67], aranjuez: [40.03, -3.6], almansa: [38.87, -1.1], brunete: [40.4, -4], jarama: [40.21, -3.5], ebro: [41.1, .5], londres: [51.5, -.12], paris: [48.86, 2.35], berlin: [52.52, 13.4], viena: [48.21, 16.37], roma: [41.9, 12.5], moscu: [55.75, 37.6], atenas: [37.98, 23.73], bruselas: [50.85, 4.35], amsterdam: [52.37, 4.9], florencia: [43.77, 11.25], venecia: [45.44, 12.33], milan: [45.46, 9.19], lisboa: [38.72, -9.14], bayona: [43.49, -1.47], constantinopla: [41.01, 28.98], jonia: [38, 27.1], mileto: [37.53, 27.28], damasco: [33.51, 36.29], bagdad: [33.31, 44.36], tunez: [36.8, 10.18], cartago: [36.85, 10.32], argel: [36.75, 3.06], rabat: [34.02, -6.83], leipzig: [51.34, 12.37], weimar: [50.98, 11.32], dessau: [51.83, 12.24], cuba: [21.5, -79], habana: [23.11, -82.37], filipinas: [14.6, 121], puertorico: [18.2, -66.5], nuevayork: [40.7, -74], washington: [38.9, -77], mexico: [19.43, -99.13], lima: [-12.05, -77.04], buenosaires: [-34.6, -58.4], tokio: [35.68, 139.7], pekin: [39.9, 116.4], canarias: [28.3, -16.5], koenigsberg: [54.71, 20.45], rusia: [56, 40], alemania: [51, 10], italia: [43, 12], sahara: [24, -13] };
  T.mapa = (z, s) => {
    const [b, ...op] = parte(s, ' | '), M_ = (window.MAPAS || {})[b], [x0, y0, x1, y1] = M_.v, e = Math.min(z.W / (x1 - x0), z.H / (y1 - y0)), ox = (z.W - e * (x1 - x0)) / 2 - e * x0, oy = (z.H - e * (y1 - y0)) / 2 - e * y0, g = z.s('g', { transform: `translate(${ox},${oy}) scale(${e})` }), R = {}; M_.p.forEach(([n, d]) => { R[n] = z.s('path', { d, fill: C.ca, stroke: 'color-mix(in srgb,var(--ink-3) 55%,var(--card))', 'stroke-width': 1.4 / e, 'stroke-linejoin': 'round' }, g); });
    const P = q => { const l = LUG[q] || nums(q), [X, Y] = M_.pr(l[0], l[1]); return [X * e + ox, Y * e + oy]; }, ocup = []; let nr = 0; const CC = [z.k, C.am, C.rs, C.li, C.ce, C.na].filter((x, q, a) => a.indexOf(x) === q);
    const rotula = (X, Y, h, pa, d) => { const t = z.t(0, 0, h, { f: 18, b: 600, w: 190, cl: 'rot' }), w = t.offsetWidth, al = t.offsetHeight; let me = null; for (const [ax, ay] of [[1, 0], [-1, 0], [0, -1], [0, 1], [1, -1], [-1, -1], [1, 1], [-1, 1]]) { const cx = X + ax * (w / 2 + 16), cy = Y + ay * (al / 2 + 16), r = [cx - w / 2, cy - al / 2, cx + w / 2, cy + al / 2], fu = Math.max(0, 2 - r[0]) + Math.max(0, r[2] - z.W + 2) + Math.max(0, 2 - r[1]) + Math.max(0, r[3] - z.H + 2), so = ocup.reduce((a, o) => a + Math.max(0, Math.min(r[2], o[2]) - Math.max(r[0], o[0])) * Math.max(0, Math.min(r[3], o[3]) - Math.max(r[1], o[1])), 0), c = fu * 60 + so; if (!me || c < me.c) me = { c, cx, cy, r }; if (!c) break; } ocup.push(me.r); t.style.left = me.cx + 'px'; t.style.top = me.cy + 'px'; z.en(t, pa, d); };
    op.forEach((o) => { const m = o.match(/^p (\S+)/); if (m) { const [X, Y] = P(m[1]); ocup.push([X - 10, Y - 10, X + 10, Y + 10]); } });
    op.forEach((o, i) => { let m; if ((m = o.match(/^p (\S+)\s*(.*)$/))) { const [X, Y] = P(m[1]); z.en(z.s('circle', { cx: X, cy: Y, r: 9, fill: C.ro, stroke: '#fff', 'stroke-width': 3 }), i, 0, 'pop'); if (m[2]) rotula(X, Y, m[2], i, 160); } else if ((m = o.match(/^f (\S+) > (\S+)\s*(.*)$/))) { const a = P(m[1]), c = P(m[2]); z.enf(z.flecha(...a, ...c, { cu: -.16, c: C.ro, g: 6 }), i, 0, 760); if (m[3]) rotula((a[0] + c[0]) / 2, (a[1] + c[1]) / 2 - 20, m[3], i, 560); } else if ((m = o.match(/^r (.+?)(?: = (.*))?$/))) { const c = CC[nr++ % CC.length], l = m[1].split(', '), caj = [1e9, 1e9, -1e9, -1e9]; l.forEach((n, j) => { const p = R[n]; if (!p) { console.error('mapa sin zona', n); return; } p.style.transition = 'fill .45s'; z.cada((k, t) => { const on = k > i || (k === i && t > j * 90); if (p._o !== on + '' + i) { if (on || (p._o || '').endsWith('' + i)) p.setAttribute('fill', on ? c : C.ca); p._o = on + '' + i; } }); if (j < 1 || l.length < 5) { const bb = p.getBBox(); caj[0] = Math.min(caj[0], bb.x); caj[1] = Math.min(caj[1], bb.y); caj[2] = Math.max(caj[2], bb.x + bb.width); caj[3] = Math.max(caj[3], bb.y + bb.height); } }); z.ms[i] = 500 + l.length * 90; if (m[2]) rotula((caj[0] + caj[2]) / 2 * e + ox, (caj[1] + caj[3]) / 2 * e + oy - 10, m[2], i, 260); } }); return op.length;
  };

  /* ---------- formula: F=\p1{G}\frac{\p2{Mm}}{\p3{r^2}} | qué es 1 ; qué es 2 ; qué es 3. Señala cada pieza ---------- */
  T.formula = (z, s) => {
    const i0 = s.lastIndexOf(' | '), tx = i0 < 0 ? s : s.slice(0, i0), D = i0 < 0 ? [] : parte(s.slice(i0 + 3), ' ; '), CC = [C.na, C.ve, C.ro, C.li, C.az, C.ce, C.rs]; let f = z.est ? 42 : 66; const e = z.t(z.W / 2, z.H * .46, '', { crudo: 1, w: 4000, f, cl: 'fma' }); e.innerHTML = texo(tx.replace(/\\p(\d)\{/g, '\\htmlClass{pz$1}{'), 1); while (e.offsetWidth > z.W - 10 && f > 18) { f -= 3; e.style.fontSize = f + 'px'; } z.en(e, 0, 0, 'pop');
    // las piezas de arriba (numeradores, exponentes) se explican por arriba; las demás, por abajo
    const cy = z.mide(e)[1] + z.mide(e)[3] / 2, P = D.map((d, i) => { const q = e.querySelector('.pz' + (i + 1)), b = q ? z.mide(q) : [z.W / 2, cy, 0, 0]; return { d, i, b, x: b[0] + b[2] / 2, ar: b[1] + b[3] / 2 < cy - f * .22 }; });
    [P.filter(p => p.ar), P.filter(p => !p.ar)].forEach((l, ab) => { l.sort((a, b) => a.x - b.x); const co = z.est ? 2 : 4, fi = Math.ceil(l.length / co); l.forEach((p, k) => { const fl = Math.floor(k / co), n = Math.min(co, l.length - fl * co), X = n === 1 ? lim(p.x, 90, z.W - 90) : z.W * (k % co + .5) / n, Y = ab ? z.H * (fi > 1 ? .74 : .82) + fl * 74 : z.H * .11 + fl * 70, v = z.caja(X, Y, p.d, { w: z.W / Math.max(n, 2) - 14, f: 19 }), c = CC[p.i % 7], h = v.offsetHeight / 2, [bx, by, bw, bh] = p.b, y0 = ab ? by + bh + 5 : by - 5, y1 = ab ? Y - h - 2 : Y + h + 2; v.style.boxShadow = `inset 0 ${ab ? 6 : -6}px 0 ${c}`; v.style[ab ? 'paddingTop' : 'paddingBottom'] = '15px'; z.en(v, p.i + 1, 260, 'pop'); if (bw) z.en(z.via(`M${bx},${y0}H${bx + bw}M${p.x},${y0}C${p.x},${(y0 + y1) / 2} ${X},${(y0 + y1) / 2} ${X},${y1}`, { c, g: 4 }), p.i + 1, 0, 'traza', 420); }); });
    z.al(k => D.forEach((_, i) => { const q = e.querySelector('.pz' + (i + 1)); if (q) q.style.color = k > i ? `color-mix(in srgb,${CC[i % 7]} 78%,var(--ink))` : ''; })); return D.length + 1;
  };

  /* ---------- resuelve: 2x+1=7 => 2x=6 :: resto 1 => x=3 :: divido entre 2 ---------- */
  T.resuelve = (z, s) => {
    const L = parte(s, ' => ').map(x => parte(x, ' :: ')), n = L.length, al = Math.min(118, z.H / n), y0 = (z.H - al * n) / 2; let f = Math.min(46, al * .44); const x = z.W * (z.est ? .5 : .4), O = L.map((l, i) => z.en(z.t(x, y0 + al * (i + .5), /\$/.test(l[0]) ? l[0] : `$${l[0]}$`, { f, w: 4000, cl: 'ren-e' }), i, i ? 300 : 0, i ? 'baja' : 'pop')); const mx = Math.max(...O.map(o => o.offsetWidth)); if (mx > z.W * (z.est ? .98 : .74)) { f *= z.W * (z.est ? .98 : .74) / mx; O.forEach(o => { o.style.fontSize = f + 'px'; }); } while (f > 14 && O.some(o => o.offsetHeight > al - (n > 1 ? 12 : 0))) { f -= 2; O.forEach(o => { o.style.fontSize = f + 'px'; }); }
    L.forEach((l, i) => { if (!l[1]) return; const y = y0 + al * (i || z.est ? i : .5), X = z.est ? z.W * .5 : x + Math.min(mx, z.W * .74) / 2 + 26; if (!z.est && i) z.enf(z.flecha(X - 8, y - 14, X - 8, y + 16, { cu: -.7, c: C.na }), i, 0, 300); z.en(z.t(z.est ? X : X + 14, y, l[1], { al: z.est ? '' : 'i', f: z.est ? 16 : 19, w: z.est ? z.W : z.W - X - 16, c: C.t2, b: 600 }), i, 120); }); z.al(k => O.forEach((o, i) => o.classList.toggle('ult', i === k && i === n - 1))); return n;
  };

  /* ---------- lo que comparten las escenas de las materias ---------- */
  const NOTA = 58, con = o => { const i = o.indexOf('::'); return i < 0 ? [o.trim(), ''] : [o.slice(0, i).trim(), o.slice(i + 2).trim()]; };
  // «! » al principio de un paso: lo dibujado antes se va. d: desplazamiento entre la posición del paso y su número
  const limpia = (z, op, d) => { const B = op.map((o, i) => /^! /.test(o) ? i + d : 0).filter(Boolean), ha = p => B.find(b => b > p), en = z.en; op.forEach((o, i) => { op[i] = o.replace(/^! /, ''); }); if (B.length) z.en = function (e, p, r, m, u, h) { return en.call(z, e, p, r, m, u, h === undefined ? ha(p) : h); }; return ha; };
  // nota al pie que cambia con el paso
  const notas = (z, l) => { const e = z.t(z.W / 2, z.H - NOTA / 2 + 2, '', { f: 21, b: 600, w: z.W - 16, cl: 'nota' }); z.al(k => { let i = k; while (i > 0 && l[i] === undefined) i--; e.innerHTML = l[i] ? H(l[i]) : ''; e.classList.toggle('vacia', !l[i]); }); };
  window.ESC = { T, monta, C, PAL, E, H, ico, parte, cosa, nums, lim, mez, es, texo, OSC, LUG, con, limpia, notas, NOTA };
})();
