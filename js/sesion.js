/* Sesión guiada de un tema: Míralo (los apuntes contados por partes), Tócalo (animaciones y juegos), Hazlo (ejercicio guiado y preguntas)
   y Así cayó (examen, errores típicos y cierre). Sale todo del formato de temas de materias.js; en Matemáticas, de js/temario/sesiones.js.
   Repro es el reproductor común: también lo usa solucion.js. */
(function () {
  'use strict';
  const { $, $$, esc, store, esMates, materia: _, temasDe, tema, ruta, visto, marca, montar, tarjetasDe } = N, { pieza, gesto, cara, mira, QUIETO } = PIEZAS, L = lineaTema;
  const I = (d, f) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" ${f ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"'}/></svg>`;
  const ICO = { play: I('M7 4.5v15L20 12z', 1), pausa: I('M7 5h3.6v14H7zM13.4 5H17v14h-3.6z', 1), otra: I('M5 12a7 7 0 1 0 2.2-5.1M5 4v4h4'), ant: I('M15 5l-7 7 7 7'), sig: I('M9 5l7 7-7 7') };

  /* ---------- voz: las fórmulas se leen con palabras ---------- */
  const VOZ = [[/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, ' $1 partido por $2 '], [/\\sqrt\{([^{}]+)\}/g, ' raíz de $1 '], [/\^\{?2\}?(?!\d)/g, ' al cuadrado '], [/\^\{?3\}?(?!\d)/g, ' al cubo '], [/\^\{?([^{}\s]+)\}?/g, ' elevado a $1 '], [/_\{?([^{}\s]+)\}?/g, ' sub $1 '], [/\\int/g, ' integral '], [/\\lim/g, ' límite '], [/\\to/g, ' tiende a '], [/\\infty/g, ' infinito '], [/\\(Rightarrow|Leftrightarrow)/g, ', luego '], [/\\(cdot|times)/g, ' por '], [/\\leq?|\\le\b/g, ' menor o igual que '], [/\\geq?/g, ' mayor o igual que '], [/\\neq/g, ' distinto de '], [/\\lt/g, ' menor que '], [/\\gt/g, ' mayor que '], [/\\cap/g, ' intersección '], [/\\cup/g, ' unión '], [/\\in\b/g, ' pertenece a '], [/\\approx/g, ' aproximadamente '], [/\\vec\{?(\w+)\}?/g, ' vector $1 '], [/\\(sin|operatorname\{sen\})/g, ' seno '], [/\\cos/g, ' coseno '], [/\\ln/g, ' logaritmo neperiano '], [/f''/g, 'f segunda '], [/f'/g, 'f prima '], [/=/g, ' igual a '], [/(?<=[\s\w)}])-/g, ' menos '], [/\\[a-zA-Z]+/g, m => ' ' + m.slice(1) + ' '], [/[\\{}$&]/g, ' ']];
  const hablado = s => s.replace(/\$\$?([^$]+)\$\$?/g, (_, x) => { VOZ.forEach(([a, b]) => { x = x.replace(a, b); }); return x; }).replace(/\s+/g, ' ').trim();
  const calla = () => { if (window.speechSynthesis) speechSynthesis.cancel(); };

  /* ---------- reproductor: partes (segmentos) hechas de golpes (lo que aparece de uno en uno) ---------- */
  class Repro {
    // partes: [{ n: nombre, g: [{ ms, voz }] }]; alGolpe(parte, golpe, animado) pinta
    constructor(partes, o) { Object.assign(this, { partes, o, i: 0, j: 0, t: 0, on: false, voz: store.get('voz', false) && 'speechSynthesis' in window }); this.dur = partes.map(p => p.g.reduce((a, g) => a + g.ms, 0)); }
    controles(el) {
      this.el = el; const n = this.partes.length;
      el.innerHTML = `<button data-pp></button><button class="sec" data-an aria-label="Anterior">${ICO.ant}</button><button class="sec" data-si aria-label="Siguiente">${ICO.sig}</button><ol class="${n > 9 ? 'muchos' : ''}">${this.partes.map((p, i) => `<li><button data-i="${i}" aria-label="Ir a ${esc(p.n)}"><i></i><span>${i && this.partes[i - 1].n === p.n ? '&nbsp;' : esc(p.n)}</span></button></li>`).join('')}</ol>${'speechSynthesis' in window ? `<button class="sec voz" aria-pressed="${this.voz}">Voz</button>` : ''}`;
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
        if (!this.on || !this.el.isConnected) { this.on = false; calla(); return; } this.t += Math.min(100, t - ant); ant = t; const G = this.partes[this.i].g, g = G[this.j];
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

  /* ---------- Míralo: cada apartado es una escena; si es largo, varias ---------- */
  const PAG = 5;
  function escenas(X) {
    const E = [{ n: 'De qué va', t: X.titulo, h: `<p data-b="0">${L(X.idea)}</p>`, g: [X.idea], idea: 1 }];
    for (const s of X.secciones) {
      const d = document.createElement('div'); d.innerHTML = s.html; $$('[data-w]', d).forEach(x => x.remove());
      $$('details.steps', d).forEach(x => { x.querySelector('summary').remove(); x.replaceWith(...x.childNodes); });
      const B = $$('p,li,tbody tr,.formula', d).filter(x => !x.parentElement.closest('li,tbody tr,.formula')); if (!B.length) continue;
      const g = B.map((b, i) => { b.dataset.b = i; return b.classList.contains('formula') ? [...b.children].map(x => x.textContent).join(': ') : b.tagName === 'TR' ? [...b.children].map(x => x.textContent).join(': ') : b.textContent; });
      const n = Math.max(1, Math.ceil(B.length / PAG)), por = Math.ceil(B.length / n);
      for (let k = 0; k < n; k++) E.push({ n: s.titulo || X.titulo, t: L(s.titulo || X.titulo), h: d.innerHTML, g: g.slice(k * por, (k + 1) * por), de: k * por });
    }
    return E;
  }
  function verMiralo(C, X, z) {
    const E = escenas(X); C.m.innerHTML = `<div class="esc-m"><div class="esc-t"><h2 data-t></h2><div class="guion" data-g></div></div><div class="pj">${pieza(C.id, 'fija')}</div></div>`; const h = $('[data-t]', C.m), G = $('[data-g]', C.m), pz = $('.pz', C.m); let esc_ = -1;
    const R = new Repro(E.map(e => ({ n: e.n.replace(/[$*]/g, ''), g: e.g.map(x => ({ ms: tiempo(x), voz: (e.g[0] === x && !e.idea ? '' : '') + x })) })), {
      alGolpe(i, j) {
        const e = E[i], de = e.de || 0;
        if (esc_ !== i) {
          esc_ = i; h.innerHTML = e.idea ? esc(e.t) : e.t; G.innerHTML = e.h; const fin = de + e.g.length; $$('[data-b]', G).forEach(b => { b.classList.add('bt', 'no'); if (+b.dataset.b < de || +b.dataset.b >= fin) b.hidden = true; });
          $$('ul,ol,.tw,.worked', G).forEach(x => { if (!$('[data-b]:not([hidden])', x)) x.hidden = true; }); const n = e.g.join(' ').length; G.className = 'guion ' + (n < 170 ? 'poco' : n > 620 ? 'mucho' : ''); if (/\$/.test(h.textContent + G.textContent)) montar($('.esc-t', C.m)); h.animate && !QUIETO() && h.animate([{ opacity: 0, translate: '0 14px' }, { opacity: 1, translate: '0 0' }], { duration: 350, easing: 'cubic-bezier(.2,.7,.2,1)' }); gesto(pz, i ? 'asiente' : 'salta');
        }
        requestAnimationFrame(() => { $$('[data-b]', G).forEach(b => { const k = +b.dataset.b - de; b.classList.toggle('no', k > j); b.classList.toggle('ya', k < j); }); const b = $(`[data-b="${de + j}"]`, G); if (b) { const r = b.getBoundingClientRect(); mira(pz, r.left + r.width / 3, r.top + r.height / 2); if (r.bottom > innerHeight - 110 || r.top < 70) b.scrollIntoView({ block: 'center', behavior: QUIETO() ? 'auto' : 'smooth' }); } }); cara(pz, j % 2 ? 'contenta' : 'abierta'); C.avance(0, (i + (j + 1) / e.g.length) / E.length);
      },
      alFin(salta) { G.classList.add('todo'); cara(pz, 'contenta'); C.avance(0, 1); if (salta) C.ir(1); else gesto(pz, 'salta'); },
    });
    C.p.innerHTML = '<div class="man"></div><button class="btn" data-sig>Ahora yo</button>'; R.controles($('.man', C.p)); $('[data-sig]', C.p).onclick = () => C.ir(1); C.R = R; R.ir(0, !QUIETO());
  }

  /* ---------- Tócalo ---------- */
  const baraja = (a, s = 7) => { const b = a.map((x, i) => [((i + 1) * 9301 + s * 49297) % 233280, x]); return b.sort((x, y) => x[0] - y[0]).map(x => x[1]); };
  const mezcla = a => { let b = a; for (let s = 3; s < 40; s += 7) { b = baraja(a, s); if (b.some((x, i) => x !== a[i])) break; } return b; };
  const HACER = {
    orden(el, J, ok, mal) {
      el.innerHTML = `<h2>${L(J.n)}</h2><p class="ay" role="status">Pulsa en orden, empezando por el primero.</p><ol class="cadena"></ol><ul class="fichas">${mezcla(J.items).map(x => `<li><button class="fic" data-x="${J.items.indexOf(x)}">${L(x)}</button></li>`).join('')}</ul>`; let n = 0;
      $$('.fic', el).forEach(b => { b.onclick = () => { if (+b.dataset.x !== n) { mal(b, n ? `Después de «${J.items[n - 1].replace(/[$*]/g, '')}» va otra cosa.` : 'Hay algo antes.'); return; } $('.cadena', el).insertAdjacentHTML('beforeend', `<li><span>${J.pre ? `<b>${esc(String(J.pre[n]))}</b> ` : ''}${L(J.items[n])}</span></li>`); montar($('.cadena', el)); b.parentElement.remove(); n++; if (n === J.items.length) ok('En su sitio.'); else ok(); }; });
    },
    parejas(el, J, ok, mal) {
      const D = mezcla(J.pares.map((p, i) => i)); el.innerHTML = `<h2>${L(J.n)}</h2><p class="ay" role="status">Elige uno de la izquierda y luego su pareja.</p><div class="dosc"><ul>${J.pares.map((p, i) => `<li><button class="fic" data-a="${i}" aria-pressed="false">${L(p[0])}</button></li>`).join('')}</ul><ul>${D.map(i => `<li><button class="fic" data-z="${i}">${L(J.pares[i][1])}</button></li>`).join('')}</ul></div>`; let s = null, n = 0;
      const elige = b => { $$('[data-a]', el).forEach(x => { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', x === b); }); s = b; };
      $$('[data-a]', el).forEach(b => { b.onclick = () => elige(b); }); $$('[data-z]', el).forEach(b => { b.onclick = () => { if (!s) { $('.ay', el).textContent = 'Primero, uno de la izquierda.'; return; } if (b.dataset.z !== s.dataset.a) { mal(b, 'Esa no va con «' + s.textContent.trim().slice(0, 60) + '».'); return; } [s, b].forEach(x => { x.className = 'fic bien'; x.disabled = true; }); s = null; n++; if (n === J.pares.length) ok('Todas emparejadas.'); else ok(); }; });
    },
    clasifica(el, J, ok, mal) {
      const T = baraja(J.grupos.flatMap((g, i) => g.l.map(x => [x, i])), 11); let n = 0; el.innerHTML = `<h2>${L(J.n)}</h2><p class="ay" role="status">¿Dónde va?</p><p class="cual" data-q></p><div class="cubos">${J.grupos.map((g, i) => `<button class="cubo" data-g="${i}"><strong>${L(g.n)}</strong></button>`).join('')}</div>`; montar($('.cubos', el));
      const pon = () => { const q = $('[data-q]', el), c = q.cloneNode(); c.innerHTML = L(T[n][0]); q.replaceWith(c); montar(c); }; pon();
      $$('.cubo', el).forEach(b => { b.onclick = () => { if (+b.dataset.g !== T[n][1]) { mal(b, `«${T[n][0].replace(/[$*]/g, '')}» no va en ${J.grupos[b.dataset.g].n}.`); return; } b.insertAdjacentHTML('beforeend', `<span>${L(T[n][0])}</span>`); montar(b); n++; if (n === T.length) { $('[data-q]', el).remove(); $$('.cubo', el).forEach(x => { x.disabled = true; }); ok('Todo colocado.'); } else { $('.ay', el).textContent = `Quedan ${T.length - n}.`; pon(); ok(); } }; });
    },
  };
  // Si un tema no trae juego, sale uno de su primera tabla de dos columnas o de sus tarjetas cortas
  function juegoDe(X) {
    for (const s of X.secciones) { const d = document.createElement('div'); d.innerHTML = s.html; const f = $$('tbody tr', d).map(r => [...r.children].map(c => c.textContent)); if (f.length >= 3 && f[0].length === 2 && f.every(r => r[1].length < 70 && !/\$/.test(r.join('')))) return { k: 'parejas', n: s.titulo || 'Empareja', pares: f.slice(0, 6) }; }
    const c = X.tarjetas.filter(q => q[1].length < 64 && q[0].length < 80); return c.length >= 3 ? { k: 'parejas', n: 'Une cada pregunta con su respuesta', pares: c.slice(0, 5) } : null;
  }
  function verTocalo(C, X) {
    // una cronología se ordena en vez de mirarse; si el tema ya trae un juego de ordenar, sobra
    const W = X.widgets.filter(w => w[0] !== 'linea').map(w => ({ w })), C_ = X.widgets.filter(w => w[0] === 'linea' && !X.juegos.some(j => j.k === 'orden')).map(w => ({ k: 'orden', n: 'Del más antiguo al más reciente', items: (JSON.parse(w[1] || '{}').h || []).slice(0, 7).map(h => h[1]), pre: (JSON.parse(w[1] || '{}').h || []).map(h => h[0]) })).filter(j => j.items.length > 2), J = [...C_, ...X.juegos], T = [...W, ...(J.length || W.length ? J : [juegoDe(X)].filter(Boolean))]; if (!T.length) return C.ir(2); let i = 0;
    const pon = () => {
      const t = T[i]; C.avance(1, i / T.length); C.m.innerHTML = '<div class="mesa"></div>'; const el = $('.mesa', C.m); C.p.innerHTML = `<span class="muted">${T.length > 1 ? `${i + 1} de ${T.length}` : ''}</span><button class="btn" data-sig style="margin-left:auto">${i < T.length - 1 ? 'Siguiente' : 'Ahora, un ejercicio'}</button>`; const b = $('[data-sig]', C.p); b.onclick = () => { i++; if (i < T.length) pon(); else { C.avance(1, 1); C.ir(2); } };
      if (t.w) { el.innerHTML = `<div data-w="${t.w[0]}"${t.w[1] ? ` data-o='${t.w[1].replace(/'/g, '&#39;')}'` : ''}></div>`; montar(el); return; }
      b.classList.add('hueco'); b.textContent = i < T.length - 1 ? 'Saltar' : 'Saltar al ejercicio'; const ay = () => $('.ay', el);
      HACER[t.k](el, t, fin => { if (!fin) return; ay().textContent = fin; b.classList.remove('hueco'); b.textContent = i < T.length - 1 ? 'Siguiente' : 'Ahora, un ejercicio'; b.focus({ preventScroll: true }); C.avance(1, (i + 1) / T.length); }, (x, por) => { ay().textContent = por; x.classList.add('mal'); setTimeout(() => x.classList.remove('mal'), 700); }); if (/\$/.test(el.textContent)) montar(el);
    }; pon();
  }

  /* ---------- Hazlo: ejercicio por pasos y preguntas, con respuesta a cada error ---------- */
  function verHazlo(C, X) {
    const Q = [...X.guias.flatMap(g => g.pasos.map((p, k) => ({ ...p, g, k }))), ...X.guiadas]; if (!Q.length) return autoeval(C, X); let i = 0, bien = 0;
    const pon = () => {
      const P = Q[i], g = P.g, orden = baraja(P.o.map((_, k) => k), i * 5 + P.q.length + 2); C.avance(2, i / Q.length);
      C.m.innerHTML = `<div class="haz"><div>${g ? `<p class="enun">${L(g.e)}</p>${P.k ? `<ul class="hechos">${g.pasos.slice(0, P.k).map(p => `<li>${N.TIC}<span>${L(p.o[0].t)}</span></li>`).join('')}</ul>` : ''}` : ''}<h2>${L(P.q)}</h2><p class="dice" role="status"></p><div class="opc">${orden.map(k => `<button class="fic" data-k="${k}">${L(P.o[k].t)}</button>`).join('')}</div></div><div class="pj">${pieza(C.id)}</div></div>`;
      C.p.innerHTML = `<span class="muted">${g ? `Paso ${P.k + 1} de ${g.pasos.length}` : `Pregunta ${i + 1 - X.guias.reduce((a, x) => a + x.pasos.length, 0)} de ${X.guiadas.length}`}</span><button class="btn" data-sig style="margin-left:auto" disabled>Siguiente</button>`; if (/\$/.test(C.m.textContent)) montar(C.m);
      const di = $('.dice', C.m), pz = $('.pj .pz', C.m), sig = $('[data-sig]', C.p); let limpio = true;
      $$('.fic', C.m).forEach(b => { b.onclick = () => { const o = P.o[+b.dataset.k]; if (o.ok) { if (limpio) bien++; b.classList.add('bien'); $$('.fic', C.m).forEach(x => { x.disabled = true; }); gesto(pz, 'salta', 'abierta'); const fin = g && P.k === g.pasos.length - 1 ? ` ${g.fin}` : ''; di.innerHTML = L((o.f || 'Eso es.') + fin); di.className = 'dice si'; sig.disabled = false; sig.focus({ preventScroll: true }); C.avance(2, (i + 1) / Q.length); } else { limpio = false; b.classList.add('mal'); b.disabled = true; gesto(pz, 'no', 'triste'); di.innerHTML = L(o.f || 'No es esa. Prueba otra.'); di.className = 'dice no'; } if (/\$/.test(di.textContent)) montar(di); }; });
      sig.onclick = () => { i++; if (i < Q.length) pon(); else { C.bien = [bien, Q.length]; C.ir(3); } }; scrollTo(0, 0);
    }; pon();
  }
  function autoeval(C, X) {
    const Q = X.tarjetas; if (!Q.length) return C.ir(3); let i = 0;
    const pon = () => { C.avance(2, i / Q.length); C.m.innerHTML = `<div class="haz"><div><h2>${L(Q[i][0])}</h2><p class="dice" role="status">Piénsalo antes de mirar.</p></div><div class="pj">${pieza(C.id)}</div></div>`; C.p.innerHTML = `<span class="muted">${i + 1} de ${Q.length}</span><button class="btn" data-v style="margin-left:auto">Ver la respuesta</button>`; if (/\$/.test(C.m.textContent)) montar(C.m); const v = $('[data-v]', C.p); let vista = false; v.onclick = () => { if (!vista) { vista = true; const d = $('.dice', C.m); d.innerHTML = L(Q[i][1]); d.className = 'dice si'; montar(d); gesto($('.pj .pz', C.m), 'asiente', 'abierta'); v.textContent = 'Siguiente'; return; } i++; if (i < Q.length) pon(); else C.ir(3); }; }; pon();
  }

  /* ---------- Así cayó ---------- */
  function verCayo(C, X) {
    const M_ = materia(C.m_), mt = esMates(C.m_); C.m.innerHTML = `<div class="cayo"><h2>Así cae en el examen</h2>${X.examen.map(x => `<p>${L(x)}</p>`).join('')}<div data-rel></div>${X.errores.length ? `<h3>Donde más se falla</h3><ul class="ojos-l">${X.errores.map(x => `<li>${L(x)}</li>`).join('')}</ul>` : ''}</div>`;
    C.p.innerHTML = `<a class="enlace" style="white-space:nowrap" href="#/examenes/${C.m_}">Todos los exámenes</a><button class="btn" data-fin style="margin-left:auto">Terminar</button>`; $('[data-fin]', C.p).onclick = () => final(C, X); montar(C.m); C.avance(3, .5);
    if (mt) MATES.datos().then(() => { const el = $('[data-rel]', C.m); if (!el) return; const R = MATES.relacionados(C.m_, C.t); const con = R.filter(p => EXPL[MATES.gk(p)]), l = [...con, ...R.filter(p => !con.includes(p))].slice(0, 5); if (l.length) el.innerHTML = `<h3>Problemas reales de Madrid, con la solución animada</h3><ul class="indice">${l.map(p => `<li><a href="#/${C.m_}/problema/${p.id}"><span class="corta">${esc(MATES.resumen(p))}</span><i></i><em>${esc(p.c)} ${p.y}</em></a></li>`).join('')}</ul>${R.length > l.length ? `<p class="mas-p"><a href="#/${C.m_}/practica/${tema(C.m_, C.t).b}">Hay ${R.length} de este tema</a></p>` : ''}`; }).catch(() => { });
  }
  function final(C, X) {
    marca(C.m_, C.t, true); store.set(`ses:${C.m_}:${C.t}`, 0); C.avance(3, 1); const T = temasDe(C.m_), s = T[T.findIndex(t => t.id === C.t) + 1], b = C.bien;
    C.m.innerHTML = `<div class="final"><div class="pj">${pieza(C.id)}</div><h2>${b && b[0] === b[1] ? 'Todo a la primera' : 'Tema hecho'}</h2><p class="entra" style="margin:0">${b ? `${b[0]} de ${b[1]} a la primera. ` : ''}${X.tarjetas.length ? 'Sus tarjetas ya están en tu repaso.' : ''}</p><div class="fila">${s ? `<a class="btn" href="${ruta(C.m_, s.id)}">Siguiente tema: ${esc(s.titulo)}</a>` : `<a class="btn" href="#/examenes/${C.m_}">Ir a los exámenes</a>`}<a class="enlace" href="#/">Volver a Hoy</a></div></div>`; C.p.innerHTML = ''; const z = $('.pj .pz', C.m); setTimeout(() => gesto(z, 'fiesta', 'abierta'), 150); scrollTo(0, 0); const f = $('.btn', C.m); if (f) f.focus({ preventScroll: true });
  }

  /* ---------- la sesión ---------- */
  const ETAPAS = ['Míralo', 'Tócalo', 'Hazlo', 'Así cayó'], VER = [verMiralo, verTocalo, verHazlo, verCayo]; let viva = null;
  // El contenido de la sesión: del formato de temas, o de sesiones.js y los apuntes en HTML si es de mates
  function contenido(m, id) {
    if (!esMates(m)) return TEMAS[m].find(x => x.id === id); const t = tema(m, id), S = (window.SESIONES || {})[id]; const d = document.createElement('div'); d.innerHTML = TOPICS[id].html; const W = $$('[data-w]', d).map(x => [x.dataset.w, x.dataset.o || '']);
    if (S) return { ...S, titulo: t.titulo, widgets: W, tarjetas: S.tarjetas.length ? S.tarjetas : tarjetasDe(m, id).map(c => [c.p, c.r]) };
    return { titulo: t.titulo, idea: t.sub || '', secciones: [], widgets: W, juegos: [], guias: [], guiadas: [], tarjetas: [], examen: [], errores: [] };
  }
  function abre(app, m, id) {
    const X = contenido(m, id), pc = [0, 0, 0, 0], M_ = materia(m); app.innerHTML = `<div class="ses" data-m="${m}" style="--k:${PIEZAS.color(m)}"><div class="ses-c"><a href="${ruta(m)}">Salir</a><h1 class="oculto">${esc(tema(m, id).titulo)}</h1><ol class="etapas">${ETAPAS.map((e, i) => `<li><button data-e="${i}"><i></i>${e}</button></li>`).join('')}</ol><a href="${ruta(m, id)}/apuntes">Apuntes</a></div><div class="ses-m"></div><div class="ses-p"></div></div>`;
    const li = $$('.etapas li', app), C = { m: $('.ses-m', app), p: $('.ses-p', app), id: m, m_: m, t: id, R: null, bien: null, avance(e, p) { pc[e] = Math.max(pc[e], p); li[e].style.setProperty('--p', pc[e]); }, ir(e) { if (C.R) { C.R.para(); C.R = null; } C.e = e; for (let k = 0; k < e; k++) C.avance(k, 1); li.forEach((l, k) => { l.className = k === e ? 'on' : ''; l.firstChild.toggleAttribute('aria-current', k === e); }); store.set(`ses:${m}:${id}`, e); scrollTo(0, 0); VER[e](C, X); } };
    $$('[data-e]', app).forEach(b => { b.onclick = () => C.ir(+b.dataset.e); }); viva = C; const g = store.get(`ses:${m}:${id}`, 0); C.ir(g > 0 && g < 4 ? g : 0); return C;
  }
  function cierra() { if (viva && viva.R) viva.R.para(); viva = null; calla(); }
  document.addEventListener('keydown', e => { const R = viva && viva.R; if (!R || !R.el || !R.el.isConnected || e.target.closest('input,textarea,select,button,a') || !$('#asis').hidden) return; if (e.key === ' ') { e.preventDefault(); R.alterna(); } else if (e.key === 'ArrowRight') R.paso(1); else if (e.key === 'ArrowLeft') R.paso(-1); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && viva && viva.R) viva.R.para(); });
  window.SESION = { abre, cierra, contenido, escenas, Repro, ICO, tiempo, baraja, ETAPAS };
})();
