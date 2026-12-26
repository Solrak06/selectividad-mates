/* Una lección: Míralo (los apuntes contados por partes), Practica (juegos y laboratorios), Ejercicios (con su solución explicada: ejercicios.js, el guiado y el escrito) y Prueba (preguntas de un solo intento, con su nota;
   al acabar, las falladas explicadas, cómo cae en el examen y dónde más se falla). La prueba de un bloque mezcla preguntas de todas sus lecciones. Las escenas las dibuja escenas.js. Sale todo del formato de temas de materias.js; en Matemáticas, de js/temario/sesiones.js.
   Repro es el reproductor común: también lo usa solucion.js. */
(function () {
  'use strict';
  const { $, $$, esc, store, esMates, materia: _, temasDe, tema, ruta, visto, marca, montar, tarjetasDe, prog, guardaProg } = N, { pieza, gesto, cara, mira, QUIETO } = PIEZAS, L = lineaTema;
  const I = (d, f) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" ${f ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"'}/></svg>`;
  const ICO = { play: I('M7 4.5v15L20 12z', 1), pausa: I('M7 5h3.6v14H7zM13.4 5H17v14h-3.6z', 1), otra: I('M5 12a7 7 0 1 0 2.2-5.1M5 4v4h4'), ant: I('M15 5l-7 7 7 7'), sig: I('M9 5l7 7-7 7'), bom: I('M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9.5 17.5h5M10.5 21h3') };

  /* ---------- voz: las fórmulas se leen con palabras ---------- */
  // la fórmula, dicha con palabras: la lee la voz y es el nombre de los botones que llevan una. Baja por las llaves como el propio TeX
  const DICE = { cdot: 'por', times: 'por', Delta: 'incremento de', infty: 'infinito', to: 'tiende a', approx: 'aproximadamente', leq: 'menor o igual que', le: 'menor o igual que', geq: 'mayor o igual que', ge: 'mayor o igual que', neq: 'distinto de', lt: 'menor que', gt: 'mayor que', cap: 'intersección', cup: 'unión', in: 'pertenece a', mid: 'condicionado a', pm: 'más menos', mp: 'menos más', cos: 'coseno de', sin: 'seno de', ln: 'logaritmo neperiano de', log: 'logaritmo de', det: 'determinante de', int: 'integral de', oint: 'integral cerrada de', lim: 'límite de', sum: 'suma de', Rightarrow: ', luego', Leftrightarrow: 'equivale a', Longleftrightarrow: 'equivale a', iff: 'equivale a', implies: ', luego', longrightarrow: 'da', xrightarrow: 'da', notin: 'no pertenece a', subset: 'está contenido en', perp: 'perpendicular a', parallel: 'paralelo a', equiv: 'idéntico a', simeq: 'aproximadamente', div: 'entre', ast: 'por', exists: 'existe', forall: 'para todo', partial: 'derivada parcial de', nabla: 'nabla', ell: 'ele', hbar: 'h barra', ldots: '…', cdots: '…', vdots: '…', tan: 'tangente de', arctan: 'arco tangente de', arcsin: 'arco seno de', arccos: 'arco coseno de', setminus: 'menos', wedge: 'y', vee: 'o', oplus: 'o exclusivo', ddots: '…', max: 'máximo de', min: 'mínimo de', rightleftharpoons: 'en equilibrio con', rightarrow: 'da', sim: 'sigue', propto: 'proporcional a', varnothing: 'vacío', dots: '…', circ: 'grados', alpha: 'alfa', varepsilon: 'épsilon', epsilon: 'épsilon', mu: 'mu', nu: 'nu', phi: 'fi', varphi: 'fi', Phi: 'fi', Omega: 'omega', Sigma: 'sigma', Lambda: 'lambda', rho: 'ro' };
  const MUDA = /^(displaystyle|textstyle|left|right|b|big|Big|bigg|Bigg|quad|qquad|limits|lvert|rvert|[,;:! {}|])$/, FUN = { sen: 'seno de', tg: 'tangente de', cos: 'coseno de', arctg: 'arco tangente de', arcsen: 'arco seno de', arccos: 'arco coseno de', rang: 'rango de', rg: 'rango de', Ran: 'rango de', Rg: 'rango de' };
  function leeTex(s) {
    s = s.replace(/\{,\}/g, ',').replace(/\^\s*\{?\\circ\}?/g, '\\circ '); let i = 0; const quim = /\\(mathrm|text)\{[^}]*[A-Z][a-z]?(_|\^|\\|\()/.test(s) || /\\rightleftharpoons/.test(s);
    const grupo = q => { while (s[i] === ' ') i++; if (s[i] === '{') { i++; const r = serie(q); i++; return r; } return s[i] === '\\' ? orden(q) : s[i++] || ''; };
    function limites(a, b, de) { let x = '', y = ''; for (let k = 0; k < 2; k++) { while (s[i] === ' ') i++; if (s[i] === '_') { i++; x = grupo(); } else if (s[i] === '^') { i++; y = grupo(); } } return x && y ? ` ${a} ${x} ${b} ${y} de ` : x ? ` ${de} ${x} de ` : ''; }
    function orden(q) {
      const c = /^\\([a-zA-Z]+|[\s\S]?)/.exec(s.slice(i))[1]; i += c.length + 1;
      if (/^[dt]?frac$/.test(c)) { const a = grupo(q), b = grupo(q); return ` ${a} partido por ${b} `; }
      if (/^[dt]?binom$/.test(c)) { const a = grupo(q), b = grupo(q); return ` ${a} sobre ${b} `; }
      if (c === 'sqrt') { let n = ''; if (s[i] === '[') { const k = s.indexOf(']', i); n = s.slice(i + 1, k); i = k + 1; } return ` raíz ${n === '3' ? 'cúbica ' : n ? `de índice ${n} ` : ''}de ${grupo(q)} `; }
      if (/^(vec|overrightarrow)$/.test(c)) return ` vector ${grupo(q)} `; if (c === 'overline') return ` ${grupo(q)} barra `; if (c === 'hat' || c === 'widehat') return ` ${grupo(q)} gorro `; if (c === 'bar') return ` ${grupo(q)} media `;
      if (/^(mathrm|mathbf|mathbb|mathit|text|textbf)$/.test(c)) return ` ${grupo(1)}${s[i] === '_' ? (i++, ' ' + grupo(1)) : ''} `; if (c === 'operatorname') { const f = grupo().trim(); return ` ${FUN[f] || f} `; }
      if (c === 'int') { const l = limites('integral entre', 'y', 'integral en'); return l || ' integral de '; } if (c === 'lim') { const l = limites('límite cuando', 'hasta', 'límite cuando'); return l || ' límite de '; } if (c === 'sum') { const l = limites('suma desde', 'hasta', 'suma en'); return l || ' suma de '; }
      if (c === 'begin') { const f = grupo().trim(); if (f === 'array') grupo(); const k = s.indexOf(`\\end{${f}}`, i), d = s.slice(i, k < 0 ? s.length : k); i = k < 0 ? s.length : k + f.length + 6; const F = d.split('\\\\').map(l => l.split('&').map(x => leeTex(x).trim()).filter(Boolean).join(/matrix|array/.test(f) ? ', ' : ' ')).filter(Boolean); return /matrix|array/.test(f) ? ` ${F.map((l, n) => `fila ${n + 1}: ${l}`).join('; ')} ` : ` ${F.join('; ')} `; }
      if (c === 'right' && /^[\]|)]_/.test(s.slice(i))) { const z = s[i++]; return `${z} ${limites('entre', 'y', 'en').replace(/ de $/, ' ')}`; } if (c === 'to' && quim) return ' da '; return MUDA.test(c) ? ' ' : c === '%' ? ' % ' : ` ${DICE[c] || (/^[a-zA-Z]{3,}$/.test(c) ? c : c.length > 1 ? c : '')} `;
    }
    function serie(q) {
      let r = '', antes = ''; while (i < s.length && s[i] !== '}') {
        const c = s[i]; if (c === '\\') { r += orden(q); antes = '\\'; continue; } if (c === '{') { r += grupo(q); antes = '}'; continue; } i++;
        if (c === '^') { const k0 = i, e = grupo(q).trim(); r += /^\d? *(más|menos)$/.test(e) || /\d[spdf]\^$/.test(s.slice(Math.max(0, k0 - 3), k0)) ? ` ${e} ` : e === '2' ? ' al cuadrado ' : e === '3' ? ' al cubo ' : /^[tT]$/.test(e) && /[A-Z)]/.test(antes) && !q ? ' traspuesta ' : /^(-|menos) ?1$/.test(e) && /[A-Zf]/.test(antes) && !q ? ' inversa ' : ` elevado a ${e} `; }
        else if (c === '_') { const e = grupo(q).trim(); r += q && /^[\d(]/.test(e) ? ` ${e} ` : ` sub ${e} `; }
        else if (c === "'") { let n = 1; while (s[i] === "'") { i++; n++; } r += [' prima ', ' segunda ', ' tercera '][n - 1] || ' prima '; }
        else r += c === '=' ? ' igual a ' : c === '-' || c === '−' ? ' menos ' : c === '+' ? ' más ' : c === '<' ? ' menor que ' : c === '>' ? ' mayor que ' : c === '~' || c === '|' || c === '&' ? ' ' : c;
        antes = c === ' ' ? antes : c; } return r;
    }
    let r = ''; while (i < s.length) { r += serie(); if (s[i] === '}') i++; } return r;
  }
  const hablado = s => s.replace(/&(lt|gt|amp);/g, (_, x) => ({ lt: '<', gt: '>', amp: '&' })[x]).replace(/\$\$?([^$]+)\$\$?/g, (_, x) => leeTex(x)).replace(/\s+/g, ' ').replace(/ ([,;.:)])/g, '$1').replace(/\( /g, '(').trim();
  const calla = () => { if (window.speechSynthesis) speechSynthesis.cancel(); };

  /* ---------- reproductor: partes (segmentos) hechas de golpes (lo que aparece de uno en uno) ---------- */
  class Repro {
    // partes: [{ n: nombre, g: [{ ms, voz }] }]; alGolpe(parte, golpe, animado) pinta
    constructor(partes, o) { Object.assign(this, { partes, o, i: 0, j: 0, t: 0, on: false, voz: store.get('voz', false) && 'speechSynthesis' in window }); this.dur = partes.map(p => p.g.reduce((a, g) => a + g.ms, 0)); }
    controles(el) {
      this.el = el; const n = this.partes.length;
      el.innerHTML = `<button data-pp></button><button class="sec" data-an aria-label="Anterior">${ICO.ant}</button><button class="sec" data-si aria-label="Siguiente">${ICO.sig}</button><ol>${this.partes.map((p, i) => `<li><button data-i="${i}" aria-label="Ir a ${esc(p.n)}"><i></i><span>${esc(p.n)}</span></button></li>`).join('')}</ol>${'speechSynthesis' in window ? `<button class="sec voz" aria-pressed="${this.voz}">Voz</button>` : ''}`;
      if (innerWidth < 620) $('ol', el).inert = true; this.li = $$('li', el); this.li.forEach((l, i) => { l.onclick = () => this.ir(i, this.on || i > this.i); }); $('[data-pp]', el).onclick = () => this.alterna(); $('[data-an]', el).onclick = () => this.paso(-1); $('[data-si]', el).onclick = () => this.paso(1);
      const v = $('.voz', el); if (v) v.onclick = () => { this.voz = !this.voz; store.set('voz', this.voz); v.setAttribute('aria-pressed', this.voz); if (this.voz) { if (!this.on) this.toca(); else this.di(); } else { calla(); this.habla = false; } };
      return this;
    }
    ir(i, tocar = this.on, j = 0) { cancelAnimationFrame(this.r); this.on = false; this.i = Math.max(0, Math.min(this.partes.length - 1, i)); this.j = Math.max(0, Math.min(this.partes[this.i].g.length - 1, j)); this.t = 0; this.o.alGolpe(this.i, this.j, true); if (tocar) this.toca(); else { calla(); this.pinta(); } }
    paso(d) { const G = this.partes[this.i].g; if (d > 0) { if (this.j < G.length - 1) this.ir(this.i, false, this.j + 1); else if (this.i < this.partes.length - 1) this.ir(this.i + 1, false); else { this.fin = true; this.o.alFin && this.o.alFin(true); } } else if (this.j > 0) this.ir(this.i, false, this.j - 1); else if (this.i > 0) this.ir(this.i - 1, false, 99); }
    alterna() { this.on ? this.para() : this.toca(); }
    acabado() { return this.i === this.partes.length - 1 && this.j === this.partes[this.i].g.length - 1 && this.t >= this.partes[this.i].g[this.j].ms; }
    toca() {
      if (this.acabado()) return this.ir(0, true); this.on = true; this.di(); let ant = performance.now();
      const b = t => {
        if (!this.on || !this.el.isConnected) { this.on = false; calla(); return; } this.t += Math.min(100, t - ant); ant = t; const G = this.partes[this.i].g, g = G[this.j]; if (g.espera) this.t = Math.min(this.t, g.ms * .9);
        if (this.t >= g.ms && !(this.habla && this.t < g.ms * 4)) {
          if (this.j < G.length - 1) { this.j++; this.t = 0; this.o.alGolpe(this.i, this.j, true); this.di(); }
          else if (this.i < this.partes.length - 1) { this.i++; this.j = 0; this.t = 0; this.o.alGolpe(this.i, 0, true); this.di(); }
          else { this.t = g.ms; this.on = false; this.pinta(); this.o.alFin && this.o.alFin(false); return; }
        } this.pinta(); this.r = requestAnimationFrame(b);
      }; cancelAnimationFrame(this.r); this.r = requestAnimationFrame(b); this.pinta();
    }
    para() { this.on = false; cancelAnimationFrame(this.r); calla(); this.habla = false; if (this.el && this.el.isConnected) this.pinta(); }
    di() { this.habla = false; if (!this.voz || !this.on) return; calla(); const x = this.partes[this.i].g[this.j].voz; if (!x) return; const u = new SpeechSynthesisUtterance(hablado(x)); u.lang = 'es-ES'; const v = speechSynthesis.getVoices().find(z => /^es[-_]ES/i.test(z.lang)); if (v) u.voice = v; this.habla = true; u.onend = u.onerror = () => { if (this.u === u) this.habla = false; }; this.u = u; speechSynthesis.speak(u); }
    pinta() { if (!this.el) return; const G = this.partes[this.i].g, h = G.slice(0, this.j).reduce((a, g) => a + g.ms, 0) + Math.min(this.t, G[this.j].ms); this.li.forEach((l, k) => { l.className = k === this.i ? 'on' : ''; l.style.setProperty('--p', k < this.i ? 1 : k === this.i ? Math.max(.03, h / this.dur[k]) : 0); }); const b = $('[data-pp]', this.el), e = this.on ? 'pausa' : this.acabado() ? 'otra' : 'play'; if (b.dataset.e !== e) { b.dataset.e = e; b.innerHTML = ICO[e]; b.setAttribute('aria-label', { pausa: 'Pausar', otra: 'Ver otra vez', play: 'Reproducir' }[e]); } }
  }
  const tiempo = s => Math.max(1700, Math.min(14000, 800 + s.replace(/\$[^$]+\$/g, ' una fórmula corta ').split(/\s+/).length * 250));

  /* ---------- Míralo: cada apartado es una escena; las frases la hacen avanzar ---------- */
  const PAG = 5, llano = s => s.replace(/ ; /g, ', ').replace(/ \/ /g, '/').replace(/ \| /g, ', ').replace(/ => /g, ' → ');
  // La escena de un apartado: la que trae escrita («% …») o la que sale de su cadena de causas o de su tabla
  function escenaDe(s) {
    if (s.esc) return { e: s.esc }; if (s.flu) return { e: 'cadena ' + s.flu, de: '.flujo', b: 0 }; if (!s.tab || s.tab.length < 2) return { e: '' };
    const [c, ...f] = s.tab.map(r => r.map(llano)); return { de: '.tw', b: 1, e: c.length === 3 && f.length < 7 ? `compara filas: ${f.map(r => r[0]).join(' ; ')} | ${c[1]}: ${f.map(r => r[1]).join(' ; ')} | ${c[2]}: ${f.map(r => r[2]).join(' ; ')}` : `tabla ${[c, ...f].map(r => r.join(' ; ')).join(' / ')}` };
  }
  // ejemplo(título): el ejemplo escrito de un apartado (js/fondo); es su último golpe, y lo dice el personaje
  // senala: de data/senala.js, los dibujos en los que se pide tocar dónde va un rótulo, cuando ya se ha visto el apartado
  function escenas(X, ejemplo = () => '', senala = []) {
    const E = [{ n: 'De qué va', t: X.titulo.replace(/ (?=[IVX]+\b)/g, '\u00a0'), h: `<p data-b="0">${L(X.idea)}</p>`, g: [{ x: X.idea }], idea: 1, s: -1 }], ini = [];
    X.secciones.forEach((s, si) => {
      const d = document.createElement('div'); d.innerHTML = s.html; $$('[data-w]', d).forEach(x => x.remove()); const V = escenaDe(s);
      $$('details.steps', d).forEach(x => { x.querySelector('summary').remove(); x.replaceWith(...x.childNodes); });
      // lo que la escena ya enseña (su tabla o su cadena) no se repite en el texto: queda para lectores de pantalla
      const Y = V.de && $(V.de, d); if (Y) Y.classList.add('oculto');
      const B = $$('p,li,tbody tr,.formula,.pre', d).filter(x => !x.parentElement.closest('li,tbody tr,.formula')); if (!B.length) return; let k = V.de ? 0 : undefined, r = 0; const marcas = B.some(b => b.dataset.k);
      const g = B.map((b, i) => { b.dataset.b = i; if (Y && Y.contains(b)) k = V.b + r++; else if (b.dataset.k) k = +b.dataset.k; else if (marcas && k === undefined) k = 0; const q = b.dataset.pre !== undefined ? s.pre[b.dataset.pre] : null; return { x: q ? q.q : b.classList.contains('formula') || b.tagName === 'TR' ? [...b.children].map(x => x.textContent).join(': ') : b.textContent, k, q, o: !!(Y && Y.contains(b)) }; });
      const tx = g.filter(x => !x.o), cola = g.length > 1 && g[g.length - 1].q ? 1 : 0, N = g.length - cola, n = Math.max(1, Math.ceil((tx.length - cola) / PAG), Math.ceil(tx.slice(0, tx.length - cola).reduce((a, x) => a + x.x.length, 0) / 480)), por = Math.ceil(N / n);
      const pag = (a, b, sola) => E.push({ n: s.titulo || X.titulo, t: L(s.titulo || X.titulo), h: d.innerHTML, g: g.slice(a, b), de: a, tot: N, esc: V.e, s: si, sola }); if (V.e) ini.push({ i: E.length, n: s.titulo || X.titulo, e: V.e });
      for (let p = 0; p * por < N; p++) pag(p * por, Math.min(N, (p + 1) * por)); const ej = ejemplo(s.titulo), ult = E[E.length - 1]; ult.fin = 1; if (ej) { ult.ej = ej; ult.g.push({ x: `Por ejemplo. ${ej}`, ej }); } if (cola) pag(N, N + 1, 1); // la pregunta que cierra el apartado va sola, con la escena ya completa
      const q = senala.find(x => x[0] === si); if (q && V.e) E.push({ n: s.titulo || X.titulo, t: L(s.titulo || X.titulo), h: '<div class="pre toca" data-b="0"></div>', g: [{ x: `¿Dónde va en el dibujo? ${q[2].slice(0, 2).join(', ')}`, toca: q }], de: 0, tot: 1, esc: V.e, s: si, sola: 1, toca: 1 });
    });
    // lo que te llevas: los dibujos de la lección en pequeño, y el error que más se repite
    const ojo = (X.errores || [])[0]; if (ini.length > 1) E.push({ n: 'Lo que te llevas', t: 'Lo que te llevas', cierre: ini, ojo: ojo || X.idea, rot: ojo ? 'Donde más se falla' : 'En una frase', h: '', g: [...ini.map(x => ({ x: x.n })), { x: ojo || X.idea, ej: ojo || X.idea }], s: 'fin' });
    return E;
  }
  function verMiralo(C, X) {
    const E = escenas(X, t => APUNTES.ejemplo(C.m_, C.t, t), ((window.SENALA || {})[C.m_] || {})[C.t]); C.m.innerHTML = `<div class="esc-m idea"><div class="esc-t"><h2 data-t></h2><div class="guion" data-g></div><div class="fondo" data-f hidden></div><button class="enlace fo-b" data-fo hidden></button><button class="enlace bom-b" data-cu aria-expanded="false" aria-controls="curio" hidden>${ICO.bom}Curiosidad</button></div><div class="esc-d" aria-hidden="true"></div><div class="pj">${DECO(C.id)}${pieza(C.id, 'fija')}</div><div class="globo no" id="curio" data-gl hidden></div></div>`; const Gl = $('[data-gl]', C.m), Tx = $('.esc-t', C.m); const h = $('[data-t]', C.m), G = $('[data-g]', C.m), pz = $('.pz', C.m), M_ = $('.esc-m', C.m), D = $('.esc-d', C.m); let esc_ = -1, sec = -1, S = null; const Fd = $('[data-f]', C.m), Fb = $('[data-fo]', C.m);
 const aFondo = si => { Fd.hidden = !si; G.hidden = si; Fb.textContent = si ? 'Ver resumen' : 'Más a fondo'; if (si) R.para(); }; Fb.onclick = () => aFondo(Fd.hidden);
    // la bombilla: una curiosidad que no entra en el examen y que cuenta el personaje. Al apagarla vuelve lo que hubiera en el bocadillo
    const Cb = $('[data-cu]', C.m); let antes = null; const curio = () => { const e = E[esc_]; return e && e.fin && !e.sola ? APUNTES.curioso(C.m_, C.t, e.n) : ''; };
    const apaga = () => { if (!antes) return; Gl.innerHTML = antes.h; Gl.hidden = antes.o; Gl.classList.toggle('no', antes.n); antes = null; Cb.setAttribute('aria-expanded', 'false'); };
    Cb.onclick = () => {
      if (antes) { apaga(); return talla(); } R.para(); antes = { h: Gl.innerHTML, o: Gl.hidden, n: Gl.classList.contains('no') }; Cb.setAttribute('aria-expanded', 'true'); Gl.classList.add('no'); Gl.hidden = false; Gl.innerHTML = `<b>Curiosidad</b><p>${L(curio())}</p>`; montar(Gl); talla();
      requestAnimationFrame(() => { if (!antes) return; Gl.classList.remove('no'); Gl.scrollIntoView({ block: 'nearest', behavior: QUIETO() ? 'auto' : 'smooth' }); }); gesto(pz, 'salta', 'abierta');
    };
    N.cargar('cur-' + C.m_).then(() => { Cb.hidden = !curio(); talla(); }).catch(() => { });
    // la letra del apartado crece hasta llenar su hueco: con dos frases se lee desde lejos, y con siete cabe todo
    const talla = () => { G.style.fontSize = ''; const e = E[esc_]; if (!e || e.idea || e.sola || e.cierre || innerWidth < 1001) return; const tope = M_.clientHeight - Math.max($('.pj', M_).offsetHeight, Gl.hidden ? 0 : Gl.offsetHeight) - 34; for (const f of [30, 28, 26, 24, 22, 20.5, 19]) { G.style.fontSize = f + 'px'; if (Tx.offsetHeight <= tope) break; } };
    const alCambiar = () => { if (!M_.isConnected) return removeEventListener('resize', alCambiar); talla(); if (E[esc_] && E[esc_].cierre) encoge(true); }; addEventListener('resize', alCambiar);
    // cada miniatura es la escena de verdad, terminada y a escala
    const minis = []; const encoge = ya => minis.forEach(({ el, c }) => { const w = c.clientWidth, h = c.clientHeight, z = Math.min(w / 620, h / 430); el.style.cssText = `width:${w / z}px;height:${h / z}px;` + (ya ? `transform:scale(${z})` : 'opacity:0'); });
    const recoge = e => { G.innerHTML = `<ol class="llevas${e.cierre.length < 5 ? ' una' : ''}" style="--n:${e.cierre.length < 5 ? e.cierre.length : 3}">${e.cierre.map((x, k) => `<li data-b="${k}"><button data-ir="${x.i}"><span class="mini" aria-hidden="true"><span class="esc-d"></span></span><b>${L(x.n)}</b></button></li>`).join('')}</ol>`; const c = $$('.mini', G); minis.length = 0; c.forEach((c, k) => { const el = c.firstChild; minis.push({ el, c }); }); encoge(false); c.forEach((c, k) => { const s = ESC.monta(c.firstChild, e.cierre[k].e, C.m_); s.fijo(s.K - 1); minis[k].s = s; }); setTimeout(() => encoge(true), 90); // hay escenas que se miden al montarse: la escala, después
      $$('[data-ir]', G).forEach(b => { b.onclick = () => R.ir(+b.dataset.ir, false); }); };
    const suelta = () => { minis.forEach(x => x.s && x.s.quita()); minis.length = 0; };
    // las palabras del glosario se pueden tocar; al hacerlo, el dibujo espera
    const glosa = () => { if (window.GLOSA && G.isConnected && esc_ >= 0 && !E[esc_].cierre) [G, Fd].forEach(x => GLOSA.marca(x, C.m_, C.t, { abre: () => R.para() })); }; N.cargar('glosa-' + C.m_).then(glosa).catch(() => { });
    // la última frase de un apartado siempre deja la escena entera
    const paso = (e, j, K) => { const g = e.g[j]; return e.de + j + 1 >= e.tot ? K - 1 : Math.min(K - 1, g.k !== undefined ? g.k : Math.ceil((e.de + j + 1) * K / e.tot) - 1); };
    const pregunta = (g, b) => { // predicción: el reproductor espera la respuesta
      const q = g.q; if (b.firstChild) return; b.innerHTML = `<b>${L(q.q)}</b><div>${baraja(q.o.map((_, i) => i), q.q.length).map(i => `<button class="fic" data-k="${i}">${L(q.o[i].t)}</button>`).join('')}</div><p class="dice" role="status"></p>`; montar(b);
      $$('.fic', b).forEach(f => { f.onclick = () => { const o = q.o[f.dataset.k]; $$('.fic', b).forEach(x => { x.disabled = true; if (q.o[x.dataset.k].ok) x.classList.add('bien'); }); if (!o.ok) f.classList.add('mal'); const p = $('.dice', b); p.innerHTML = L(o.f || (o.ok ? 'Eso es.' : 'Mira.')); p.className = 'dice ' + (o.ok ? 'si' : 'no'); montar(p); p.scrollIntoView({ block: 'nearest', behavior: QUIETO() ? 'auto' : 'smooth' }); gesto(pz, o.ok ? 'salta' : 'no', o.ok ? 'abierta' : 'triste'); g.g.espera = false; R.t = g.g.ms - tiempo(p.textContent); if (S) S.ir(paso(E[R.i], R.j, S.K)); }; });
    };
    // «¿Dónde va?»: el dibujo que se acaba de ver, con sus rótulos en blanco; se toca el sitio de uno y después el de otro
    let hue = null; const cierraHue = () => { if (!hue) return; const h = hue; hue = null; if (S) S.cambia = null; D.classList.remove('con-hue'); D.setAttribute('aria-hidden', 'true'); $$('.hn', D).forEach(x => x.remove()); Object.values(h.H).forEach(x => { x.e.style.visibility = ''; }); };
    const senala = (g, b) => {
      const [, l, q] = g.toca, T = baraja(q, C.t.length + l.length).slice(0, 2), ya = new Set(); let n = 0, fallos = 0; S.fijo(S.K - 1); D.classList.add('con-hue'); D.removeAttribute('aria-hidden'); hue = { H: JUEGOS.huecos(D, S, l) }; S.cambia = () => { if (!hue) return; $$('.hn', D).forEach(x => x.remove()); S.fijo(S.K - 1); hue.H = JUEGOS.huecos(D, S, l, ya); if (fallos > 1 && hue.H[Q[n]]) hue.H[Q[n]].b.classList.add('aqui'); };
      const Q = T.filter(x => hue.H[x]), sigue = () => { g.g.espera = false; R.t = Math.max(0, g.g.ms - 1500); }; if (!Q.length || Object.keys(hue.H).length < 3) { cierraHue(); b.innerHTML = '<b>Mira el dibujo entero antes de seguir.</b>'; return sigue(); }
      const pon = () => { b.innerHTML = `<b>${n ? 'Y ahora, ¿dónde va?' : '¿Dónde va en el dibujo?'}</b><div><span class="rot">${L(Q[n])}</span></div><p class="dice" role="status">${n ? '' : 'Toca su hueco.'}</p>`; }; pon();
      hue.toca = e => {
        const h = JUEGOS.cercano(D, e); if (!h || n >= Q.length) return; const x = l[h.dataset.n], p = $('.dice', b);
        if (x !== Q[n]) { fallos++; h.classList.add('mal'); setTimeout(() => h.classList.remove('mal'), 700); gesto(pz, 'no', 'triste'); p.textContent = fallos > 1 ? 'Es el que está marcado.' : 'Ahí va otro. Mira qué tiene al lado.'; p.className = 'dice no'; if (fallos > 1) hue.H[Q[n]].b.classList.add('aqui'); return; }
        const de = $('.rot', b).getBoundingClientRect(); ya.add(x); h.remove(); JUEGOS.rotula(hue.H[x].e, de); fallos = 0; n++;
        if (n < Q.length) { gesto(pz, 'asiente', 'abierta'); return pon(); }
        gesto(pz, 'salta', 'abierta'); l.forEach(y => { if (!ya.has(y) && hue.H[y]) { hue.H[y].b.remove(); hue.H[y].e.style.visibility = ''; } }); b.innerHTML = `<b>${Q.length > 1 ? 'Los dos en su sitio.' : 'En su sitio.'}</b>`; cierraHue(); sigue();
      };
    };
    // el dibujo también se toca: un rótulo lleva a la frase que lo explica, y cualquier otro sitio, a lo siguiente
    D.addEventListener('click', e => {
      if (hue) return hue.toca && hue.toca(e); const E_ = E[esc_]; if (!S || !E_ || E_.cierre || E_.idea || String(getSelection())) return; const z = e.target.closest('button,a,input,select,label,[tabindex]'); if (z && D.contains(z)) return; const g = E_.g[R.j]; if (g.q && g.g.espera) return;
      const t = e.target.closest('.lt,td,th,li,b,p,span'), n = s => N.norm(s).replace(/\s+/g, ' ').trim(), w = t && t !== D && t.textContent.length < 60 ? n(t.textContent).replace(/(es|s)$/, '') : '';
      if (w.length > 2) for (let i = 0; i < E.length; i++) { if (E[i].s !== E_.s || E[i].sola) continue; const j = E[i].g.findIndex(x => !x.ej && !x.q && n(x.x).includes(w)); if (j >= 0) { if (i === esc_ && j === R.j) break; if (!QUIETO()) t.animate([{ scale: 1 }, { scale: 1.12 }, { scale: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)' }); return R.ir(i, false, j); } }
      if (R.j < E_.g.length - 1) R.ir(esc_, R.on, R.j + 1); else if (esc_ < E.length - 1) R.ir(esc_ + 1, R.on);
    });
    const R = new Repro(E.map(e => ({ n: e.toca ? '¿Dónde va?' : e.sola ? 'Pregunta' : e.n.replace(/[$*]/g, ''), g: e.g.map(g => (g.g = { ms: tiempo(g.x), voz: g.x, espera: !!(g.q || g.toca) })) })), {
      alGolpe(i, j) {
        apaga(); const e = E[i], de = e.de || 0, nueva = sec !== e.s;
        if (esc_ !== i) {
          esc_ = i; Cb.hidden = !curio(); suelta(); cierraHue(); G.style.fontSize = ''; const fo = e.idea || e.sola || e.cierre ? '' : APUNTES.fondo(C.m_, C.t, e.n, true); Gl.hidden = !(e.ej || e.ojo); Gl.classList.add('no'); Gl.innerHTML = e.ej ? `<b>Por ejemplo</b><p>${L(APUNTES.grande(e.ej))}</p>` : e.ojo ? `<b>${e.rot}</b><p>${L(e.ojo)}</p>` : ''; if (/\$/.test(Gl.textContent)) montar(Gl); Fd.innerHTML = fo; Fd.hidden = true; G.hidden = false; Fb.hidden = !fo; Fb.textContent = 'Más a fondo'; if (/\$/.test(fo)) montar(Fd); h.innerHTML = e.idea ? esc(e.t) : e.t; G.innerHTML = e.h; const fin = de + e.g.length; if (e.cierre) { M_.className = 'esc-m cierre'; recoge(e); } $$('[data-b]', G).forEach(b => { b.classList.add('bt', 'no'); if (+b.dataset.b < de || +b.dataset.b >= fin) b.hidden = true; });
          $$('ul,ol,.tw,.worked', G).forEach(x => { if (!$('[data-b]:not([hidden])', x)) x.hidden = true; }); e.g.forEach((g, k) => { if (g.q) pregunta(g, $(`[data-b="${de + k}"]`, G)); }); const n = e.g.reduce((a, g) => a + (g.o ? 0 : g.x.length), 0); M_.classList.toggle('sola', !!e.sola); G.className = 'guion ' + (n < 150 ? 'poco' : n > 420 ? 'mucho' : ''); if (/\$/.test(h.textContent + G.textContent)) montar($('.esc-t', C.m)); if (nueva && !QUIETO() && !(C.ya && !i)) h.animate([{ opacity: 0, translate: '0 14px' }, { opacity: 1, translate: '0 0' }], { duration: 350, easing: 'cubic-bezier(.2,.7,.2,1)' }); PIEZAS.pose(pz, ''); gesto(pz, e.idea ? 'saluda' : e.cierre ? 'salta' : e.sola ? 'piensa' : nueva ? 'ensena' : 'asiente');
          if (nueva) { sec = e.s; if (S) { S.quita(); S = null; } M_.className = 'esc-m' + (e.cierre ? ' cierre' : e.esc ? '' : ' idea') + (e.sola ? ' sola' : ''); D.innerHTML = ''; if (e.esc) S = ESC.monta(D, e.esc, C.m_); }
          talla(); glosa(); if (e.toca && S) senala(e.g[0], $('.toca', G));
        }
        if (S && !e.toca) { const n = paso(e, j, S.K), a = nueva ? (de + j ? Math.max(0, n - 1) : -1) : S.k; if (nueva && a < 0) S.empieza(n); else { if (nueva) S.fijo(a); if (n !== S.k || nueva) S.ir(n); } const g = e.g[j].g; g.ms = Math.max(tiempo(e.g[j].x), n > a ? S.ms(a + 1, n) + 500 : 0); R.dur[i] = R.partes[i].g.reduce((x, y) => x + y.ms, 0); }
        requestAnimationFrame(() => { $$('[data-b]', G).forEach(b => { const k = +b.dataset.b - de; b.classList.toggle('no', k > j); b.classList.toggle('ya', k < j); }); const ej = !!e.g[j].ej, b = ej ? Gl : $(`[data-b="${de + j}"]:not(.oculto *)`, G); if (ej && Gl.classList.contains('no')) gesto(pz, 'asiente'); Gl.classList.toggle('no', !ej); if (b) { const r = b.getBoundingClientRect(); if (S) { const q = D.getBoundingClientRect(); mira(pz, q.left + q.width / 2, q.top + q.height / 2); } else mira(pz, r.left + r.width / 3, r.top + r.height / 2); if (r.bottom > innerHeight - 110 || r.top < 70) b.scrollIntoView({ block: 'nearest', behavior: QUIETO() ? 'auto' : 'smooth' }); } }); cara(pz, e.sola ? 'contenta' : j % 2 ? 'contenta' : 'abierta'); C.avance(0, (i + (j + 1) / e.g.length) / E.length);
      },
      alFin(salta) { G.classList.add('todo'); cara(pz, 'contenta'); C.avance(0, 1); if (salta) C.ir(1); else gesto(pz, 'salta'); },
    });
    C.p.innerHTML = '<div class="man"></div><button class="btn" data-sig>Ahora yo</button>'; R.controles($('.man', C.p)); $('[data-sig]', C.p).onclick = () => C.ir(1); C.R = R; C.fin = () => { cierraHue(); if (S) S.quita(); suelta(); removeEventListener('resize', alCambiar); }; R.ir(0, !QUIETO());
  }

  /* ---------- Practica: gráficos, juegos y laboratorios ---------- */
  const baraja = (a, s = 7) => { const b = [...a]; let h = Math.imul(s + 1, 2654435761) >>> 0; for (let i = b.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822519) + 2654435769 >>> 0; h = (h ^ (h >>> 13)) >>> 0; const j = Math.floor(h / 4294967296 * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  // Si un tema no trae juego, sale uno de su primera tabla de dos columnas o de sus tarjetas cortas
  function juegoDe(X) {
    for (const s of X.secciones) { const d = document.createElement('div'); d.innerHTML = s.html; const f = $$('tbody tr', d).map(r => [...r.children].map(c => c.textContent)); if (f.length >= 3 && f[0].length === 2 && f.every(r => r[1].length < 70 && !/\$/.test(r.join('')))) return { k: 'parejas', n: s.titulo || 'Empareja', pares: f.slice(0, 6) }; }
    const c = X.tarjetas.filter(q => q[1].length < 64 && q[0].length < 80); return c.length >= 3 ? { k: 'parejas', n: 'Une cada pregunta con su respuesta', pares: c.slice(0, 5) } : null;
  }
  function verPractica(C, X) {
    // una cronología se ordena en vez de mirarse; si el tema ya trae un juego de ordenar, sobra
    const W = X.widgets.filter(w => w[0] !== 'linea').map(w => ({ w })), C_ = X.widgets.filter(w => w[0] === 'linea' && !X.juegos.some(j => j.k === 'orden')).map(w => ({ k: 'orden', n: 'Del más antiguo al más reciente', items: (JSON.parse(w[1] || '{}').h || []).slice(0, 7).map(h => h[1]), pre: (JSON.parse(w[1] || '{}').h || []).map(h => h[0]) })).filter(j => j.items.length > 2), J = [...C_, ...X.juegos], T = [...W, ...(J.length || W.length ? J : [juegoDe(X)].filter(Boolean))]; const sigue = () => C.ir(2), otro = 'Ahora, los ejercicios', salta = 'Saltar', parte_ = 1; if (!T.length) return sigue(); let i = 0;
    const pon = () => {
      const t = T[i]; C.avance(1, i / T.length * parte_); C.m.innerHTML = `<div class="mesa"></div>${t.k && t.k !== 'nombra' ? `<div class="fondo-j" aria-hidden="true">${DECO(C.m_)}${DECO(C.m_)}</div>` : ''}`; const el = $('.mesa', C.m); let van = 0, malas = 0, malo = false; C.p.innerHTML = `<span class="muted">${T.length > 1 ? `${i + 1} de ${T.length}` : ''}</span><button class="btn" data-sig style="margin-left:auto">${i < T.length - 1 ? 'Siguiente' : otro}</button>`; const b = $('[data-sig]', C.p); b.onclick = () => { i++; if (i < T.length) pon(); else sigue(); };
      if (t.w) { el.innerHTML = `<div data-w="${t.w[0]}"${t.w[1] ? ` data-o='${t.w[1].replace(/'/g, '&#39;')}'` : ''}></div>`; montar(el); return; }
      b.classList.add('hueco'); b.textContent = i < T.length - 1 ? 'Saltar' : salta; const ay = () => $('.ay', el);
      const pz = () => $('.pz', el), calma = () => setTimeout(() => { const z = pz(); if (z) cara(z, 'contenta'); }, 1100); JUEGOS[t.k](el, t, fin => { van++; if (malo) malas++; malo = false; gesto(pz(), fin ? 'fiesta' : 'salta', 'abierta'); if (!fin) return calma(); ay().textContent = `${fin} ${malas ? `${van - malas} de ${van} a la primera.` : 'Sin un fallo.'}`; if (malas) { const r = document.createElement('button'); r.className = 'enlace'; r.textContent = 'Repetir'; r.onclick = pon; b.before(r); r.style.marginLeft = 'auto'; b.style.marginLeft = ''; } b.classList.remove('hueco'); b.textContent = i < T.length - 1 ? 'Siguiente' : otro; b.focus({ preventScroll: true }); C.avance(1, (i + 1) / T.length * parte_); }, (x, por) => { malo = true; gesto(pz(), 'no', 'triste'); calma(); ay().textContent = por; x.classList.add('mal'); setTimeout(() => x.classList.remove('mal'), 700); }, C.id, C.m_); if (/\$/.test(el.textContent)) montar(el); el.style.minHeight = el.offsetHeight + 'px'; // que nada salte al vaciarse
    }; pon();
  }

  /* ---------- una pregunta en pantalla: se elige, se escribe un número o se completa una frase ---------- */
  const solu = p => p.o ? p.o[0].t : p.h ? `**${p.h[0]}**` : `$${p.nt.replace(',', '{,}')}$${p.u ? ' ' + p.u : ''}`;
  // vale «x = 3», «15.000», «8 cm» y «1/2»; b, lo que tiene que salir: «1.125» es mil ciento veinticinco o uno coma ciento veinticinco, según toque
  const numero = (s, b) => { s = s.trim().replace(/(\d)\s?['’‘´`]\s?(?=\d)/g, '$1,').replace(/^[^=]{1,14}=/, '').replace(/[−–—]/g, '-').replace(/\s/g, ''); const u = x => x === undefined ? 1 : /^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(x) && !(b !== undefined && cerca(+x, b)) ? +x.replace(/\./g, '').replace(',', '.') : +x.replace(',', '.'), m = s.match(/^(-?[\d.,]+)(?:\/(-?[\d.,]+))?(?:%|[€ºª°Ωµa-zA-Záéíóúñ][\w€°Ωµáéíóúñ·/²³⁻¹]*)?$/); return m ? u(m[1]) / u(m[2]) : NaN; };
  // lo escrito en un hueco: no cuentan las tildes, los signos ni el tipo de apóstrofo
  const escrito = s => N.norm(s).replace(/[’‘`´]/g, "'").replace(/[.,;:¿?¡!«»"…]/g, ' ').replace(/\s+/g, ' ').trim();
  // «la mitosis» vale por «mitosis»; una letra cambiada no vale (nitrato y nitrito), pero se dice
  const pelada = s => escrito(s).replace(/^(?:(?:el|la|los|las|un|una|unos|unas|de|del|al|en|es|son) )+/, ''), unaLetra = (a, b) => { if (a === b || a.length < 5 || Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; return [[1, 1], [1, 0], [0, 1]].some(([x, y]) => a.slice(i + x) === b.slice(i + y)); };
  const cerca = (a, b) => Math.abs(a - b) <= Math.max(1e-9, Math.abs(b) * (Number.isInteger(b) && Math.abs(b) < 100 ? .001 : .02));
  // el dibujo es el propio texto del enunciado: no se escribe dos veces (queda para quien usa lector de pantalla)
  const yaEsta = (e, d) => { const p = t => N.norm(t).match(/[a-z0-9ñ]+/g) || [], D = new Set(p(d)), E = p(e); return E.length > 5 && E.filter(w => D.has(w)).length / E.length > .85; };
  // o: { uno: un solo intento, pie: qué va abajo a la izquierda, semilla, base/final: pasos de la escena, S: la escena que sigue de la pregunta anterior, boton, alFin(ok, dicho), sigue() }
  function pregunta(C, P, o) {
    const g = P.g, V = P.ver || (g && g.ver), txt = P.q.replace(/\$[^$]+\$/g, 'xxxx').length;
    const enun = o.enun || (g ? g.e : ''), resp = P.o ? `<div class="opc">${baraja(P.o.map((_, k) => k), o.semilla).map(k => `<button class="fic" data-k="${k}">${L(P.o[k].t)}</button>`).join('')}</div>` : `<form class="escr">${P.h ? '' : `<label class="oculto" for="esc-r">Tu respuesta</label><input id="esc-r" inputmode="decimal" autocomplete="off" size="8"><button type="button" class="signo" aria-label="Cambiar el signo">±</button>${P.u ? `<span>${L(P.u)}</span>` : ''}`}<button class="btn">Comprobar</button></form>`;
    const q = P.h ? `${L(P.a)}<input class="hue" aria-label="Lo que falta" autocomplete="off" autocapitalize="off" spellcheck="false" size="${Math.max(5, P.h[0].length + 1)}">${L(P.z)}` : L(P.q);
    C.m.innerHTML = `<div class="haz${V ? ' con' : ''}"><div>${enun ? `<p class="enun">${L(enun)}</p>` : ''}${g ? `${P.k && !P.rep ? `<ul class="hechos">${g.pasos.slice(0, P.k).map(p => `<li>${N.TIC}<span><i>${L(p.q)}</i> ${L(solu(p))}</span></li>`).join('')}</ul>` : ''}` : ''}<h2 class="${txt > 90 ? 'larga' : ''}">${q}</h2>${resp}<p class="dice" role="status"></p></div>${V ? '<div class="esc-d" aria-hidden="true"></div>' : `<div class="pj">${pieza(C.id)}</div>`}</div>`;
    C.p.innerHTML = `${o.pie}<button class="btn" data-sig style="margin-left:auto" disabled>${o.boton || 'Siguiente'}</button>`; if (/\$/.test(C.m.textContent)) montar(C.m);
    const di = $('.dice', C.m), pz = $('.pj .pz', C.m), sig = $('[data-sig]', C.p); let S = null, limpio = true, tiros = 0, hecho = false;
    if (V) { S = ESC.monta($('.esc-d', C.m), V.e, C.m_); if (g && yaEsta(g.e, $('.esc-d', C.m).textContent)) $('.enun', C.m).classList.add('oculto'); if (P.ver || !P.k) S.empieza(o.base); else S.fijo(o.base); } C.fin = () => S && S.quita();
    const dice = (t, si) => { di.innerHTML = L(t); di.className = 'dice ' + (si ? 'si' : 'no'); if (/\$/.test(di.textContent)) montar(di); if (di.getBoundingClientRect().bottom > innerHeight - 90) di.scrollIntoView({ block: 'nearest', behavior: QUIETO() ? 'auto' : 'smooth' }); };
    // se acabó la pregunta: se enseña la escena entera y se puede seguir
    const acaba = (f, ok, dicho) => { if (hecho) return; hecho = true; if (pz) gesto(pz, ok ? 'salta' : 'no', ok ? 'abierta' : 'triste'); if (S) S.ir(o.final); dice(f, ok); sig.disabled = false; sig.focus({ preventScroll: true }); o.alFin(limpio, dicho); };
    $$('.fic', C.m).forEach(b => { b.onclick = () => { const x = P.o[+b.dataset.k], B = $$('.fic', C.m); if (x.ok) { b.classList.add('bien'); B.forEach(y => { y.disabled = true; }); acaba((x.f || 'Eso es.') + (o.cola || ''), true, x.t); return; } limpio = false; b.classList.add('mal'); b.disabled = true;
      if (o.uno) { B.forEach(y => { y.disabled = true; if (P.o[y.dataset.k].ok) y.classList.add('bien'); }); acaba(x.f || 'No es esa.', false, x.t); } else { if (pz) gesto(pz, 'no', 'triste'); dice(x.f || 'No es esa. Prueba otra.'); } }; });
    const fo = $('form', C.m), inp = $('input', C.m); if (fo) { const sg = $('.signo', fo); if (sg) sg.onclick = () => { const v = inp.value.trim(); inp.value = v.startsWith('-') ? v.slice(1) : '-' + v; inp.focus(); }; const cierra = si => { inp.disabled = true; $$('button', fo).forEach(b => { b.hidden = true; }); inp.classList.add(si ? 'bien' : 'mal'); }; const mira_ = () => { const v = inp.value.trim(); if (!v) { inp.focus(); return; } const ok = P.h ? P.h.some(h => escrito(h) === escrito(v) || escrito(h) === pelada(v)) : cerca(numero(v, P.n), P.n); if (ok) { cierra(1); acaba((P.f || 'Eso es.') + (o.cola || ''), true, v); return; } if (!P.h && isNaN(numero(v, P.n))) { dice('Escribe solo el número.'); inp.select(); return; } limpio = false; tiros++; if (o.uno || tiros > 1) { cierra(0); acaba(`Era ${solu(P)}. ${P.f || ''}${o.cola || ''}`, false, v); return; } if (pz) gesto(pz, 'no', 'triste'); dice(P.h ? P.h.some(h => unaLetra(escrito(h), pelada(v))) ? 'Casi: falla una letra. Mira cómo se escribe.' : 'No es esa palabra. Prueba otra vez.' : numero(v, P.n) === -P.n ? 'Revisa el signo.' : 'No sale eso. Repasa la cuenta.'); inp.select(); }; fo.onsubmit = e => { e.preventDefault(); mira_(); }; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); mira_(); } }; if (innerWidth > 760) inp.focus({ preventScroll: true }); }
    sig.onclick = () => { if (S) S.quita(); if (C.fin && !V) C.fin(); C.fin = null; o.sigue(); }; scrollTo(0, 0);
    // quien no sabe por dónde empezar pide la solución: se marca la buena y se explica
    return { rinde() { if (hecho) return; limpio = false; $$('.fic', C.m).forEach(y => { y.disabled = true; if (P.o[y.dataset.k].ok) y.classList.add('bien'); }); if (inp) { inp.disabled = true; $$('button', fo).forEach(b => { b.hidden = true; }); inp.value = P.h ? P.h[0] : P.nt; inp.classList.add('bien'); } hecho = true; dice(P.o ? 'La buena está marcada. Sigue la solución paso a paso.' : `Sale ${solu(P)}. Sigue la solución paso a paso.`, true); sig.disabled = false; if (S) S.ir(o.final); o.alFin(false); } };
  }

  /* ---------- el ejercicio guiado: paso a paso, y se insiste hasta acertar ---------- */
  function verGuia(C, X, base, fin_, sigue) {
    const Q = X.guias.flatMap(g => g.pasos.map((p, k) => ({ ...p, g, k }))); let i = 0;
    const pon = () => {
      const P = Q[i], g = P.g, V = P.ver || g.ver, ult = P.k === g.pasos.length - 1, k0 = V ? V.k + (P.ver ? 0 : P.k) : 0; C.avance(2, base + (fin_ - base) * i / Q.length);
      pregunta(C, P, { semilla: i * 5 + P.q.length + 2, base: k0, final: P.ver || ult ? 99 : k0 + 1, pie: `<span class="muted">Paso ${P.k + 1} de ${g.pasos.length}</span>`, boton: i < Q.length - 1 ? 'Siguiente' : X.escribe ? 'Ahora, por escrito' : 'Ir a la prueba', cola: ult ? ` ${g.fin}` : '', alFin() { C.avance(2, base + (fin_ - base) * (i + 1) / Q.length); }, sigue() { i++; if (i < Q.length) pon(); else sigue(); } });
    }; pon();
  }

  /* ---------- por escrito: se contesta como en el examen y se compara con las claves; cada clave marcada llena la línea del suelo ---------- */
  function verEscribe(C, X) {
    const E = X.escribe, k = `esc:${C.m_}:${C.t}`, g = store.get(k, ''); C.avance(2, .85);
    C.m.innerHTML = `<div class="haz escribe"><div><h2 class="larga">${L(E.q)}</h2><label><span class="oculto">Tu respuesta</span><textarea rows="7" spellcheck="true" placeholder="Escríbelo aquí o en papel, sin mirar.">${esc(g)}</textarea></label><div class="claves" hidden><h3 tabindex="-1">Marca lo que has puesto</h3><ul>${E.c.map(c => `<li><label><input type="checkbox"><i>${N.TIC}</i><span>${L(c)}</span></label></li>`).join('')}</ul><p class="dice" role="status"></p></div></div><div class="pj" style="--p:0">${pieza(C.id)}</div></div>`;
    C.p.innerHTML = `<span class="muted"></span><button class="btn" data-sig style="margin-left:auto">Ver las claves</button>`; if (/\$/.test(C.m.textContent)) montar(C.m);
    const t = $('textarea', C.m), cl = $('.claves', C.m), b = $('[data-sig]', C.p), pj = $('.pj', C.m), di = $('.dice', cl); t.oninput = () => store.set(k, t.value);
    b.onclick = () => { if (!cl.hidden) return C.ir(3); cl.hidden = false; C.avance(2, 1); b.textContent = 'Ir a la prueba'; const h = $('h3', cl); h.focus({ preventScroll: true }); cl.scrollIntoView({ block: 'nearest', behavior: QUIETO() ? 'auto' : 'smooth' }); };
    cl.onchange = () => { const n = $$('input:checked', cl).length, T = E.c.length; pj.style.setProperty('--p', n / T); gesto($('.pz', pj), n === T ? 'salta' : 'asiente', n === T ? 'abierta' : 'contenta'); di.textContent = n === T ? 'Lo llevas todo.' : `${n} de ${T}. Añade lo que falta con tus palabras.`; di.className = 'dice' + (n === T ? ' si' : ''); }; scrollTo(0, 0);
  }

  /* ---------- Ejercicios: los de ejercicios.js, cada uno con su solución; después el guiado y el escrito ---------- */
  function verEjercicios(C, X, i = 0) {
    const E = window.EJER ? EJER.de(esMates(C.m_) ? 'mates' : C.m_, C.t) : [], n = E.length + (X.guias.length ? 1 : 0) + (X.escribe ? 1 : 0); if (!n) return C.ir(3); const p = k => k / n;
    if (i < E.length) { C.avance(2, p(i)); return EJER.pon(C, X, E[i], { pie: `Ejercicio ${i + 1} de ${n}`, boton: i + 1 < E.length ? 'Siguiente' : X.guias.length ? 'Ahora, uno guiado' : X.escribe ? 'Ahora, por escrito' : 'Ir a la prueba', hecho: () => C.avance(2, p(i + 1)), sigue: () => verEjercicios(C, X, i + 1) }); }
    if (X.guias.length && i === E.length) return verGuia(C, X, p(i), p(i + 1), () => verEjercicios(C, X, i + 1)); if (X.escribe) return verEscribe(C, X); C.ir(3);
  }

  /* ---------- la prueba: un intento por pregunta y, al final, la nota ---------- */
  function verPrueba(C, X, Q = X.guiadas, vez = 0) {
    if (!Q.length) return autoeval(C, X); const R = [], O = vez ? baraja(Q.map((_, i) => i), vez * 13 + Q.length) : Q.map((_, i) => i); let i = 0;
    const pon = () => {
      const P = Q[O[i]]; C.avance(3, i / Q.length);
      pregunta(C, P, { uno: true, semilla: i * 5 + P.q.length + 2 + vez * 31, base: P.ver ? P.ver.k : 0, final: 99, boton: i < Q.length - 1 ? 'Siguiente' : 'Ver la nota', pie: `<ol class="notas-p" aria-hidden="true">${O.map((_, k) => `<li class="${k < i ? R[k].ok ? 'si' : 'no' : k === i ? 'on' : ''}"></li>`).join('')}</ol><span class="muted">${i + 1} de ${Q.length}</span>`,
        alFin(ok, dicho) { R.push({ P, ok, dicho }); $$('.notas-p li', C.p)[i].className = ok ? 'si' : 'no'; C.avance(3, (i + 1) / Q.length); }, sigue() { i++; if (i < Q.length) pon(); else resultado(C, X, R, vez); } });
    }; pon();
  }
  function autoeval(C, X) {
    const Q = X.tarjetas; if (!Q.length) return resultado(C, X, [], 0); let i = 0;
    const pon = () => { C.avance(3, i / Q.length); C.m.innerHTML = `<div class="haz"><div><h2>${L(Q[i][0])}</h2><p class="dice" role="status">Piénsalo antes de mirar.</p></div><div class="pj">${pieza(C.id)}</div></div>`; C.p.innerHTML = `<span class="muted">${i + 1} de ${Q.length}</span><button class="btn" data-v style="margin-left:auto">Ver la respuesta</button>`; if (/\$/.test(C.m.textContent)) montar(C.m); const v = $('[data-v]', C.p); let vista = false; v.onclick = () => { if (!vista) { vista = true; const d = $('.dice', C.m); d.innerHTML = L(Q[i][1]); d.className = 'dice si'; montar(d); gesto($('.pj .pz', C.m), 'asiente', 'abierta'); v.textContent = 'Siguiente'; return; } i++; if (i < Q.length) pon(); else resultado(C, X, [], 0); }; }; pon();
  }

  /* ---------- la nota: las falladas con su porqué, cómo cae en el examen y dónde más se falla ---------- */
  function resultado(C, X, R, vez) {
    const m = C.m_, n = R.length, b = R.filter(r => r.ok).length, F = R.filter(r => !r.ok), blo = C.bloque, mt = esMates(m), T = temasDe(m), s = blo ? null : T[T.findIndex(t => t.id === C.t) + 1], cl = blo ? `${m}:b:${blo}` : `${m}:${C.t}`;
    if (!blo) { marca(m, C.t, true); store.set(`ses:${m}:${C.t}`, 0); } C.avance(blo ? 0 : 3, 1);
    if (n && (!vez || n >= (C.total || n))) { C.total = n; const v = prog.test[cl]; if (!v || b / n >= v[0] / v[1]) { prog.test[cl] = [b, n]; guardaProg(); } }
    const di = !n ? 'Ya la has visto entera.' : b === n ? vez && n < C.total ? 'Ahora sí: las que se te resistían, resueltas.' : 'Todo bien. Puedes seguir.' : b >= n * .6 ? `Vas bien. ${F.length === 1 ? 'Mira la que se te ha escapado.' : `Mira las ${F.length} que se te han escapado.`}` : 'Aún no está. Lee por qué fallan y vuelve a intentarlo.';
    const repasa = P => { const k = blo ? -1 : EJER.apartado(X, [P.q, solu(P), P.f || (P.o && P.o[0].f) || ''].join(' ')); return k < 0 ? '' : `<p><a href="${ruta(m, C.t)}/apuntes/${k + 1}">Repasar «${L(X.secciones[k].titulo || X.titulo)}»</a></p>`; };
    C.m.innerHTML = `<div class="nota-l"><div class="nl-c${s ? ' con-s' : ''}"><div class="pj">${pieza(C.id)}</div><div class="nl-t">${n ? `<ol class="notas-p" aria-hidden="true">${R.map(r => `<li data-ok="${r.ok ? 'si' : 'no'}"></li>`).join('')}</ol>` : ''}<h2>${n ? `${b} de ${n}` : 'Lección hecha'}</h2><p class="entra">${di}${!blo && X.tarjetas.length ? ' Sus tarjetas ya están en tu repaso.' : ''}</p><div class="fila">${F.length ? `<button class="btn${b >= n * .6 ? ' hueco' : ''}" data-f>${F.length === 1 ? 'Repetir la fallada' : 'Repetir las falladas'}</button>` : ''}${blo ? `<a class="btn${F.length && b < n * .6 ? ' hueco' : ''}" href="${ruta(m)}">Volver a la materia</a>` : s ? '' : `<a class="btn${F.length && b < n * .6 ? ' hueco' : ''}" href="#/examenes/${m}">Ir a los exámenes</a>`}${n && !F.length ? '<button class="enlace" data-o>Repetir la prueba</button>' : ''}</div></div>${s ? `<a class="nl-s" href="${ruta(m, s.id)}" data-t="${s.id}"><span class="lam" aria-hidden="true"></span><strong>${esc(s.titulo)}</strong><span class="btn${n && b < n * .6 ? ' hueco' : ''}">Siguiente lección</span></a>` : ''}</div>
      ${F.length ? `<section><h3>Repasa esto</h3><ul class="falladas">${F.map(({ P, dicho }) => `<li><p><b>${L(P.q)}</b></p><p class="bien-r">${L(solu(P))}</p><p>${L(P.o ? (P.o[0].f || (P.o.find(x => x.t === dicho) || {}).f || '') : P.f || '')}</p>${repasa(P)}</li>`).join('')}</ul></section>` : ''}
      ${X.examen.length ? `<section><h3>Cómo cae en el examen</h3>${X.examen.map(x => `<p>${L(x)}</p>`).join('')}<p><a href="#/examenes/${m}">Exámenes de ${esc(materia(m).corto)}</a></p></section>` : ''}<div data-rel></div>
      ${X.errores.length ? `<section><h3>Donde más se falla</h3><ul class="ojos-l">${X.errores.map(x => `<li>${L(x)}</li>`).join('')}</ul></section>` : ''}</div>`;
    C.p.innerHTML = ''; montar(C.m); const z = $('.pj .pz', C.m), acaba = () => gesto(z, b >= n * .6 ? 'fiesta' : 'asiente', b >= n * .6 ? 'abierta' : 'contenta'), bol = $$('.nl-t .notas-p li', C.m), cae = PIEZAS.QUIETO() ? 0 : Math.min(130, 900 / (bol.length || 1)); bol.forEach((x, i) => setTimeout(() => x.classList.add(x.dataset.ok), 200 + i * cae)); setTimeout(acaba, 260 + bol.length * cae); if (s) CAMINO.suelta(C.m, m); scrollTo(0, 0); const h = $('h2', C.m); h.tabIndex = -1; h.focus({ preventScroll: true });
    const f = $('[data-f]', C.m), o = $('[data-o]', C.m); if (f) f.onclick = () => verPrueba(C, X, F.map(r => r.P), vez + 1); if (o) o.onclick = () => verPrueba(C, X, X.guiadas, vez + 1);
    if (N.conExamen.includes(m) && !blo) N.cargar('resueltos').then(() => MATES.datos(m)).then(() => { const el = $('[data-rel]', C.m); if (!el) return; const P = MATES.relacionados(m, C.t), con = P.filter(p => EXPL[MATES.gk(p)]), l = [...con, ...P.filter(p => !con.includes(p))].slice(0, 5); if (l.length) el.innerHTML = `<section><h3>Así ha caído en Madrid</h3><ul class="indice">${l.map(p => `<li><a href="#/${m}/problema/${p.id}"><span class="corta">${esc(MATES.titulo(p))}</span><i></i><em>${esc(p.c)} ${p.y}</em></a></li>`).join('')}</ul>${P.length > l.length ? `<p class="mas-p"><a href="#/${m}/practica${mt ? `/${tema(m, C.t).b}` : ''}">Hay ${P.length} de este tema</a></p>` : ''}</section>`; }).catch(() => { });
  }

  /* ---------- la sesión ---------- */
  const ETAPAS = ['Míralo', 'Practica', 'Ejercicios', 'Prueba'], VER = [verMiralo, verPractica, verEjercicios, verPrueba]; let viva = null;
  // El contenido de la sesión: del formato de temas, o de sesiones.js y los apuntes en HTML si es de mates
  function contenido(m, id) {
    if (!esMates(m)) return TEMAS[m].find(x => x.id === id); const t = tema(m, id), S = (window.SESIONES || {})[id]; const d = document.createElement('div'); d.innerHTML = TOPICS[id].html; const W = $$('[data-w]', d).map(x => [x.dataset.w, x.dataset.o || '']);
    if (S) return { ...S, titulo: t.titulo, widgets: W, tarjetas: S.tarjetas.length ? S.tarjetas : tarjetasDe(m, id).map(c => [c.p, c.r]) };
    return { titulo: t.titulo, idea: t.sub || '', secciones: [], widgets: W, juegos: [], guias: [], guiadas: [], tarjetas: [], examen: [], errores: [] };
  }
  function abre(app, m, id, e0) {
    const X = contenido(m, id), pc = [0, 0, 0, 0], M_ = materia(m), ya = !!$('.espera', app); app.innerHTML = `<div class="ses" data-m="${m}" style="--k:${PIEZAS.color(m)};--kt:${PIEZAS.sobre(PIEZAS.color(m))}"><div class="ses-c"><a href="${ruta(m)}">Salir</a><h1 class="oculto">${esc(tema(m, id).titulo)}</h1><ol class="etapas">${ETAPAS.map((e, i) => `<li><button data-e="${i}"><i></i>${e}</button></li>`).join('')}</ol><a href="${ruta(m, id)}/apuntes">Apuntes</a></div><div class="ses-m"></div><div class="ses-p"></div></div>`;
    const li = $$('.etapas li', app), C = { m: $('.ses-m', app), p: $('.ses-p', app), id: m, m_: m, t: id, R: null, bien: null, ya, avance(e, p) { pc[e] = Math.max(pc[e], p); li[e].style.setProperty('--p', pc[e]); }, ir(e) { if (C.R) { C.R.para(); C.R = null; } if (C.fin) { C.fin(); C.fin = null; } C.e = e; for (let k = 0; k < e; k++) C.avance(k, 1); li.forEach((l, k) => { l.className = k === e ? 'on' : ''; l.firstChild.toggleAttribute('aria-current', k === e); }); store.set(`ses:${m}:${id}`, e); scrollTo(0, 0); VER[e](C, X); } };
    $$('[data-e]', app).forEach(b => { b.onclick = () => C.ir(+b.dataset.e); }); viva = C; const g = store.get(`ses:${m}:${id}`, 0); C.ir(e0 !== undefined ? e0 : g > 0 && g < 4 ? g : 0); return C;
  }
  // la prueba de un bloque: hasta diez preguntas, repartidas entre sus lecciones y distintas cada vez
  const bloques = m => [...new Set(temasDe(m).map(t => t.bloque))];
  function abreBloque(app, m, n) {
    const B = bloques(m)[n - 1], al = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }, G = al(temasDe(m).filter(t => t.bloque === B).map(t => al(contenido(m, t.id).guiadas))), Q = []; for (let k = 0; Q.length < 10 && G.some(g => g[k]); k++) G.forEach(g => { if (g[k] && Q.length < 10) Q.push(g[k]); });
    app.innerHTML = `<div class="ses" data-m="${m}" style="--k:${PIEZAS.color(m)};--kt:${PIEZAS.sobre(PIEZAS.color(m))}"><div class="ses-c"><a href="${ruta(m)}">Salir</a><h1 class="una">Prueba de ${esc(B)}</h1></div><div class="ses-m"></div><div class="ses-p"></div></div>`;
    const C = { m: $('.ses-m', app), p: $('.ses-p', app), id: m, m_: m, t: '', bloque: B, R: null, avance() { } }; viva = C; verPrueba(C, { titulo: B, guiadas: Q, tarjetas: [], examen: [], errores: [] }); return C;
  }
  function cierra() { if (viva && viva.R) viva.R.para(); if (viva && viva.fin) viva.fin(); viva = null; calla(); }
  document.addEventListener('keydown', e => { const R = viva && viva.R; if (!R || !R.el || !R.el.isConnected || e.target.closest && e.target.closest('input,textarea,select,button,a') || !$('#asis').hidden) return; if (e.key === ' ') { e.preventDefault(); R.alterna(); } else if (e.key === 'ArrowRight') R.paso(1); else if (e.key === 'ArrowLeft') R.paso(-1); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && viva && viva.R) viva.R.para(); });
  document.addEventListener('suena', () => { if (viva && viva.R && viva.R.on) viva.R.para(); }); // una escena de música ha empezado a sonar: la explicación espera
  window.SESION = { pregunta, hablado, abre, abreBloque, bloques, cierra, contenido, escenas, escenaDe, Repro, ICO, tiempo, baraja, ETAPAS };
})();
