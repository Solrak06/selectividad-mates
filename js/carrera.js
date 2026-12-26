/* La carrera: un minuto de preguntas rápidas de una materia o de un bloque. Cada acierto salta una valla; tres seguidas, y corre más. También sin reloj.
   Las preguntas no se escriben aquí: salen de los juegos y las pruebas de cada lección (parejas, cajas, orden y las de opciones cortas).
   CARRERA.preguntas(lecciones) las saca, sin tocar la página; CARRERA.vista(app, m, n) la pinta (n: el bloque, o nada para la materia entera). La mejor marca, en prog.car. */
(function () {
  'use strict';
  const TIEMPO = 60, SIN = 20; // segundos con reloj y preguntas sin él
  const corto = (s, n) => String(s).replace(/[$*\\{}]/g, '').length <= n, MIRA = /\b(est[aeo]s?|dibujo|imagen|gr[aá]fic[ao]s?|mapa|aqu[ií]|se[ñn]al\w*|figura|cuadro|esquema|foto\w*|partitura|pentagrama)\b/i;

  /* ---------- de dónde salen ---------- */
  // cada una: { c: de qué va el juego, q: lo que se pregunta, o: [la buena, otras…], t: la lección, k: el tipo, f: por qué }
  function preguntas(T) {
    const R = [];
    T.forEach(({ id, X }) => {
      (X.juegos || []).forEach(J => {
        if (J.k === 'parejas' && J.pares.length > 2) J.pares.forEach(([a, b], i) => { if (corto(a, 60) && J.pares.every(p => corto(p[1], 62))) R.push({ c: J.n, q: a, o: [b, ...J.pares.filter((_, j) => j !== i).map(p => p[1])], t: id, k: 'par', de: J.n }); });
        if (J.k === 'clasifica') J.grupos.forEach((g, i) => g.l.forEach(x => { if (corto(x, 70)) R.push({ c: J.n, q: x, o: [g.n, ...J.grupos.filter((_, j) => j !== i).map(z => z.n)], t: id, k: 'caja', de: J.n }); }));
        if (J.k === 'orden') J.items.slice(1).forEach((x, i) => { if (corto(x, 62) && corto(J.items[i], 62)) R.push({ c: J.n, q: '¿Qué va antes?', o: [J.items[i], x], t: id, k: 'orden', de: J.n }); });
      });
      (X.guiadas || []).forEach(q => { if (!q.o || q.h || !corto(q.q, 92) || q.ver && MIRA.test(q.q) || !q.o.every(x => corto(x.t, 48))) return; const b = q.o.find(x => x.ok); if (b) R.push({ c: X.titulo, q: q.q, o: [b.t, ...q.o.filter(x => x !== b).map(x => x.t)], t: id, k: 'test', f: b.f }); });
    });
    return R;
  }
  if (typeof document === 'undefined') { globalThis.CARRERA = { preguntas }; return; }

  const { $, $$, esc, ruta, tema, temasDe, prog, guardaProg, montar, formulas, cargar } = N, { pieza, gesto, cara, QUIETO } = PIEZAS, L = lineaTema;
  const al = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const may = (s, m) => /^(ingles|frances|aleman|italiano|portugues|latin|griego|catalan|valenciano|gallego|euskera)$/.test(m) ? s : s.replace(/^[a-záéíóúñ](?=[a-záéíóúñ]{2,}(\s|,|$))/, c => c.toUpperCase()); // en un idioma, la mayúscula puede ser parte de la respuesta
  const mates = el => { if (/\$/.test(el.textContent)) window.renderMathInElement ? formulas(el) : montar(el); }; // con KaTeX ya cargado se pintan en el acto, sin que se vea el código
  let quita = () => { }; const limpia = () => { quita(); quita = () => { }; };
  // que no salgan seguidas dos de la misma lección ni del mismo juego
  function baraja(P) { const F = al(P), S = []; while (F.length) { const u = S[S.length - 1]; let i = F.slice(0, 14).findIndex(x => !u || x.t !== u.t); if (i < 0) i = 0; S.push(F.splice(i, 1)[0]); } return S; }
  const VALLA = '<svg viewBox="0 0 70 80" aria-hidden="true"><path d="M10,80V12M60,80V12" stroke="var(--ink)" stroke-width="8" stroke-linecap="round"/><rect x="2" y="14" width="66" height="20" rx="6" fill="#fff"/><path d="M4,34l14,-20h14l-14,20ZM34,34l14,-20h14l-14,20Z" fill="var(--k)"/><rect x="2" y="14" width="66" height="20" rx="6" fill="none" stroke="var(--ink)" stroke-width="4"/></svg>';

  function vista(app, m, n) {
    limpia(); const B = [...new Set(temasDe(m).map(t => t.bloque))][n - 1], T = temasDe(m).filter(t => !B || t.bloque === B), P = preguntas(T.map(t => ({ id: t.id, X: SESION.contenido(m, t.id) }))), M = materia(m), clave = B ? `${m}:${n}` : m, mejor = () => (prog.car || {})[clave] || 0, K = PIEZAS.color(m);
    app.innerHTML = `<div class="cr" style="--k:${K};--kt:${PIEZAS.sobre(K)}"><div class="cr-c"><a href="${ruta(m)}">Salir</a><h1 class="oculto">Carrera de ${esc(B || M.nombre)}</h1><p class="cr-m" aria-hidden="true"><b>0</b> m</p><p class="cr-r" aria-hidden="true"></p><p class="cr-t" role="timer" aria-label="Segundos que quedan"></p></div>
      <div class="cr-w" aria-hidden="true"><div class="cr-f">${DECO(m)}${DECO(m)}${DECO(m)}</div><div class="cr-s"></div><div class="cr-v">${VALLA}</div><div class="cr-y">${pieza(m)}</div></div><div class="cr-b"><i></i></div><div class="cr-p"></div></div>`;
    const W = $('.cr-w', app), Y = $('.cr-y', app), V = $('.cr-v', app), z = $('.pz', Y), Z = $('.cr-p', app), me = $('.cr-m b', app), ra = $('.cr-r', app), re = $('.cr-t', app), ba = $('.cr-b i', app); $$('.dp', W).forEach(x => { x.style.animation = 'none'; });
    let viva = true, cola = [], Q = null, queda = 0, conReloj = true, ultimo = 0, para = true, metros = 0, seg = 0, larga = 0, bien = 0, hechas = 0, fallos = [], tm = 0, iv = 0, foco = false;

    // el mundo: el fondo y el suelo pasan más o menos deprisa
    const an = QUIETO() ? [] : [$('.cr-f', app).animate([{ translate: '0 0' }, { translate: 'calc(-100%/3) 0' }], { duration: 26000, iterations: Infinity }), $('.cr-s', app).animate([{ backgroundPositionX: '0px' }, { backgroundPositionX: '-120px' }], { duration: 420, iterations: Infinity })]; an.forEach(a => a.pause());
    const ritmo = v => { an.forEach(a => { if (!v) a.pause(); else { a.play(); a.updatePlaybackRate(v); } }); Y.classList.toggle('anda-r', v > 0); Y.style.setProperty('--paso', `${Math.max(.16, .34 / Math.max(1, v ** .5)).toFixed(2)}s`); }, base = () => Math.min(2.6, 1 + seg * .2);
    let va = null, x = 0; const ancho = () => W.clientWidth, yo = () => Y.offsetLeft + Y.offsetWidth / 2, donde = () => V.getBoundingClientRect().left - W.getBoundingClientRect().left;
    const mueve = (de, a, ms, ease = 'linear') => { if (va) va.cancel(); x = a; V.style.translate = `${a}px 0`; if (QUIETO()) return; va = V.animate([{ translate: `${de}px 0` }, { translate: `${a}px 0` }], { duration: ms, easing: ease }); };

    const pinta = () => { me.textContent = metros; ra.textContent = seg > 2 ? `${seg} seguidas` : ''; ra.classList.toggle('va', seg > 2); };
    const reloj = () => { if (!conReloj) { re.textContent = `${Math.min(hechas + 1, SIN)} de ${SIN}`; ba.style.scale = `${hechas / SIN} 1`; return; } re.textContent = Math.max(0, Math.ceil(queda / 1000)); ba.style.scale = `${Math.max(0, queda / TIEMPO / 1000)} 1`; };
    const tic = () => { const t = performance.now(); if (!para && conReloj && !document.hidden) { queda -= t - ultimo; reloj(); if (queda <= 0) fin(); } ultimo = t; };

    function otra() {
      if (!viva) return; if (!conReloj && hechas >= SIN) return fin(); if (!cola.length) cola = baraja(P); Q = cola.shift(); const o = al([Q.o[0], ...al(Q.o.slice(1)).slice(0, Q.k === 'caja' ? 3 : 2)]);
      Z.innerHTML = `<p class="cr-d">${Q.k === 'test' ? L(Q.c) : L(Q.de)}</p><h2 aria-live="polite">${Q.k === 'orden' ? Q.q : L(may(Q.q, m))}</h2><div class="cr-o" data-n="${o.length}">${o.map((t, i) => `<button class="fic" data-i="${i}">${L(t)}</button>`).join('')}</div><p class="cr-x" role="status"></p>`; mates(Z); if (foco) $('.fic', Z).focus({ preventScroll: true }); foco = false;
      $$('.fic', Z).forEach((b, i) => { b.onclick = () => juzga(b, o[i] === Q.o[0], o); }); para = false; ultimo = performance.now(); reloj(); cara(z, seg > 2 ? 'abierta' : 'contenta'); ritmo(base()); V.style.rotate = ''; V.style.opacity = 1; mueve(ancho() + 40, yo() + Math.min(ancho() * .3, 330), 1500, 'cubic-bezier(.2,.7,.3,1)');
    }
    function juzga(b, ok, o) {
      if (para) return; para = true; hechas++; foco = Z.contains(document.activeElement); /* un botón apagado suelta el foco */ const F = $$('.fic', Z), buena = F[o.indexOf(Q.o[0])]; F.forEach(f => { f.disabled = true; }); buena.classList.add('bien'); const x0 = donde();
      if (ok) {
        seg++; bien++; larga = Math.max(larga, seg); const g = seg > 5 ? 20 : seg > 2 ? 15 : 10; metros += g; pinta(); para = !conReloj; ultimo = performance.now();
        if (!QUIETO()) { const D = 620, fin_ = -140, tc = D * (x0 + 30 - yo()) / (x0 - fin_), alto = Math.min(120, Y.offsetHeight * .75); mueve(x0, fin_, D); ritmo(7); Y.animate([{ translate: '0 0', rotate: '0deg' }, { translate: `0 ${-alto * .82}px`, rotate: '-6deg', offset: .28 }, { translate: `0 ${-alto}px`, rotate: '0deg', offset: .5 }, { translate: `0 ${-alto * .82}px`, rotate: '5deg', offset: .72 }, { translate: '0 0', rotate: '0deg' }], { duration: 500, delay: Math.max(0, tc - 250), easing: 'linear' }); PIEZAS.pose(z, 'celebra', 620); cara(z, seg > 2 ? 'rie' : 'abierta'); const s = document.createElement('b'); s.className = 'cr-mas'; s.textContent = `+${g}`; s.style.left = yo() + 'px'; W.append(s); s.animate([{ translate: '-50% 0', opacity: 0 }, { translate: '-50% -34px', opacity: 1, offset: .3 }, { translate: '-50% -70px', opacity: 0 }], { duration: 900, easing: 'ease-out' }).onfinish = () => s.remove(); }
        tm = setTimeout(otra, QUIETO() ? 450 : 640);
      } else {
        seg = 0; b.classList.add('mal'); if (!fallos.some(f => f.q === Q.q && f.o[0] === Q.o[0])) fallos.push(Q); if (cola.length > 4) cola.splice(4, 0, Q); pinta(); const f = Q.f ? L(Q.f) : Q.k === 'orden' ? `Va antes: <b>${L(Q.o[0])}</b>` : `${L(may(Q.q, m))}: <b>${L(Q.o[0])}</b>`, e = $('.cr-x', Z); e.innerHTML = f; mates(e);
        ritmo(0); gesto(z, 'no', 'triste'); if (!QUIETO()) { mueve(x0, yo() + 26, 220, 'ease-in'); V.animate([{ rotate: '0deg', opacity: 1 }, { rotate: '0deg', opacity: 1, offset: .25 }, { rotate: '84deg', opacity: 1, offset: .7 }, { rotate: '84deg', opacity: 0 }], { duration: 900, fill: 'forwards' }); }
        const s = document.createElement('button'); s.className = 'enlace'; s.textContent = 'Seguir'; e.append(' ', s); if (foco) s.focus({ preventScroll: true }); const sigue = () => { clearTimeout(tm); if (viva && Q) { V.getAnimations().forEach(a => a.cancel()); otra(); } }; s.onclick = sigue; tm = setTimeout(sigue, conReloj ? 3200 : 60000);
      }
    }
    function fin() {
      if (!Q) return; clearTimeout(tm); clearInterval(iv); para = true; Q = null; ritmo(0); if (va) va.cancel(); V.style.translate = '-200px 0'; const an_ = mejor(), marca = conReloj && metros > an_; if (marca) { prog.car = { ...prog.car, [clave]: metros }; guardaProg(); } $('.cr', app).classList.add('cr-fin'); ba.style.scale = conReloj ? '0 1' : '1 1'; re.textContent = '';
      gesto(z, bien && (marca || bien >= hechas * .8) ? 'fiesta' : 'saluda', bien ? 'abierta' : 'contenta'); const T_ = [...new Map(fallos.map(f => [f.t, f])).values()].slice(0, 4);
      Z.innerHTML = `<div class="cr-e"><div><h2 tabindex="-1">${metros} metros</h2><p>${bien} de ${hechas} bien${larga > 2 ? `, ${larga} seguidas` : ''}. ${!conReloj ? 'Sin reloj no cuenta como marca.' : marca ? an_ ? `Es tu mejor marca: antes, ${an_}.` : 'Ya tienes marca.' : `Tu mejor marca, ${an_}.`}</p><p class="fila"><button class="btn" data-va>Otra carrera</button><a class="enlace" href="${ruta(m)}">Volver a ${esc(M.corto)}</a></p></div>${T_.length ? `<div><h3>Lo que se te ha escapado</h3><ul class="indice">${T_.map(f => `<li><a href="${ruta(m, f.t)}"><span>${f.k === 'orden' ? `${L(may(f.o[0], m))}, antes que ${L(f.o[1])}` : L(may(f.q, m))}<small>${f.k === 'orden' ? L(f.de) : L(f.o[0])}</small></span><i></i><em>${esc(tema(m, f.t).titulo)}</em></a></li>`).join('')}</ul></div>` : ''}</div>`;
      mates(Z); $('[data-va]', Z).onclick = () => corre(conReloj); $('h2', Z).focus({ preventScroll: true });
    }
    function corre(r) { conReloj = r; queda = TIEMPO * 1000; metros = seg = larga = bien = hechas = 0; fallos = []; cola = baraja(P); $('.cr', app).classList.remove('cr-fin'); $('.cr', app).classList.add('cr-va'); pinta(); clearInterval(iv); iv = setInterval(tic, 100); otra(); const f = $('.fic', Z); if (f) f.focus({ preventScroll: true }); }

    const tecla = e => { if (e.ctrlKey || e.metaKey || e.altKey || !/^[1-4]$/.test(e.key) || !Q || document.querySelector('dialog[open]') || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return; const b = $$('.cr-o .fic', Z)[e.key - 1]; if (b && !b.disabled) b.click(); }; document.addEventListener('keydown', tecla);
    quita = () => { viva = false; clearTimeout(tm); clearInterval(iv); an.forEach(a => a.cancel()); document.removeEventListener('keydown', tecla); };
    if (P.some(x => /\$/.test(x.q + x.o.join('')))) cargar('formulas').catch(() => { }); V.style.translate = `${ancho() + 60}px 0`; ba.style.scale = '1 1'; gesto(z, 'saluda', 'contenta');
    Z.innerHTML = P.length < 8 ? `<div class="cr-e"><div><h2>Todavía no hay bastantes preguntas</h2><p class="fila"><a class="btn" href="${ruta(m)}">Volver</a></p></div></div>` : `<div class="cr-e"><div><h2>Un minuto de ${esc(B || M.corto)}</h2><p>Cada acierto salta una valla. Con tres seguidas, corre más.${mejor() ? ` Tu mejor marca, ${mejor()} metros.` : ''}</p><p class="fila"><button class="btn" data-va>Correr</button><button class="enlace" data-sin>Sin reloj, ${SIN} preguntas</button></p></div></div>`;
    if (P.length > 7) { $('[data-va]', Z).onclick = () => corre(true); $('[data-sin]', Z).onclick = () => corre(false); }
  }
  window.CARRERA = { vista, preguntas, limpia };
})();
