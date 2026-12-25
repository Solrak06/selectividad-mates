/* Apuntes de un tema: cada apartado con su escena al lado, su resumen, la explicación a fondo (js/fondo/<materia>.js, formato en materias.js) y un ejemplo.
   La explicación también se abre en la sesión con el botón «Más a fondo». Aquí está además el escaparate de la portada de cada materia. */
(function () {
  'use strict';
  const { $, $$, esc, esMates, temasDe, tema, ruta, visto, marca, montar, cargar, TIC } = N, L = lineaTema, { QUIETO } = PIEZAS, ICO = SESION.ICO;
  const trozos = (m, id, titulo) => (((FONDOS[esMates(m) ? 'mates' : m] || {})[id] || {})[FONDO.clave(titulo)] || { p: [] }).p;
  // El ejemplo de un apartado, tal como está escrito: en la sesión lo da el personaje
  const ejemplo = (m, id, titulo) => (trozos(m, id, titulo).find(l => l.startsWith('ej: ')) || '').slice(4);
  const grande = s => s.replace(/\\frac/g, '\\dfrac'); // en un ejemplo suelto hay sitio para fracciones a tamaño normal
  // HTML de la explicación de un apartado, o '' si no la tiene; sinEj: sin su ejemplo
  function fondo(m, id, titulo, sinEj) {
    return trozos(m, id, titulo).filter(l => !sinEj || !l.startsWith('ej: ')).map(l => { const x = l.match(/^ej: (.+)$/); return x ? `<div class="ejem"><b>Ejemplo</b><p>${L(grande(x[1]))}</p></div>` : `<p>${L(l)}</p>`; }).join('');
  }

  /* ---------- escenario: una escena con sus pasos. Se monta al acercarse, se cuenta sola la primera vez y después la lleva quien lee ---------- */
  const pisa = (frases, K) => frases.map((f, i) => i === frases.length - 1 ? K - 1 : Math.min(K - 1, f.dataset.k !== undefined ? +f.dataset.k : Math.ceil((i + 1) * K / frases.length) - 1));
  let ios = [];
  const limpia = () => { ios.forEach(f => f()); ios = []; };
  function escenario(caja, e, m, frases = []) {
    caja.innerHTML = `<div class="marco"><div class="esc-d" aria-hidden="true"></div></div><div class="pasitos"><button data-a aria-label="Paso anterior del dibujo">${ICO.ant}</button><ol aria-hidden="true"></ol><button data-s aria-label="Paso siguiente del dibujo">${ICO.sig}</button></div>`;
    const D = $('.esc-d', caja), ol = $('ol', caja), A = $('[data-a]', caja), B = $('[data-s]', caja); let S = null, k = 0, visto_ = false, tm = 0, ks = [];
    const pinta = marcar => {
      $$('li', ol).forEach((l, i) => l.className = i <= k ? 'on' : ''); A.disabled = k === 0; const fin = S && k === S.K - 1; B.innerHTML = fin ? ICO.otra : ICO.sig; B.setAttribute('aria-label', fin ? 'Ver el dibujo otra vez' : 'Paso siguiente del dibujo');
      let u = -1; ks.forEach((x, i) => { if (x <= k) u = i; }); frases.forEach((f, i) => f.classList.toggle('toca', !!marcar && i === u));
    };
    const va = (n, marcar = true) => { clearTimeout(tm); k = Math.max(0, Math.min(S.K - 1, n)); S.ir(k); pinta(marcar); };
    // la primera vez cuenta el dibujo entero, paso a paso
    const cuenta = () => { visto_ = true; if (QUIETO()) { S.fijo(k = S.K - 1); return pinta(); } k = 0; S.empieza(0); pinta(); const sig = () => { if (!S || k >= S.K - 1) return; tm = setTimeout(() => { if (!S) return; k++; S.ir(k); pinta(); sig(); }, Math.max(900, S.ms(k, k) + 350)); }; sig(); };
    const pon = () => { if (S) return; S = ESC.monta(D, e, m); ks = pisa(frases, S.K); if (ol.children.length !== S.K) ol.innerHTML = '<li></li>'.repeat(S.K); caja.classList.toggle('uno', S.K < 2); if (visto_) S.fijo(k = S.K - 1); else S.fijo(k = 0); pinta(); };
    const quita = () => { if (!S) return; clearTimeout(tm); S.quita(); S = null; D.innerHTML = ''; frases.forEach(f => f.classList.remove('toca')); };
    A.onclick = () => va(k - 1); B.onclick = () => k === S.K - 1 ? cuenta() : va(k + 1);
    frases.forEach((f, i) => { f.classList.add('fr'); f.onclick = ev => { if (S && !ev.target.closest('a,button,summary')) va(ks[i]); }; });
    const cerca = new IntersectionObserver(x => x[x.length - 1].isIntersecting ? pon() : quita(), { rootMargin: '700px 0px' }), dentro = new IntersectionObserver(x => { if (x[x.length - 1].isIntersecting && !visto_) { pon(); cuenta(); } }, { threshold: .55 });
    const imprime = () => { if (!window.ESC) return; pon(); clearTimeout(tm); visto_ = true; S.fijo(k = S.K - 1); }; addEventListener('beforeprint', imprime);
    ios.push(() => { cerca.disconnect(); dentro.disconnect(); quita(); removeEventListener('beforeprint', imprime); });
    return () => { cerca.observe(caja); dentro.observe(D); };
  }

  /* ---------- la vista ---------- */
  function bloque(X, m, id, s, errores) {
    const V = SESION.escenaDe(s), f = fondo(m, id, s.titulo);
    return `<section class="bloq${V.e ? '' : ' solo'}"${V.e ? ` data-esc="${esc(V.e)}"` : ''}><div class="cuerpo">${s.titulo ? `<h2>${L(s.titulo)}</h2>` : ''}<div class="resumen">${s.html}</div>${f ? `<div class="fondo">${f}</div>` : ''}${errores.map(x => `<p class="fallo"><b>Error típico</b> ${L(x)}</p>`).join('')}</div>${V.e ? '<div class="lamina"></div>' : ''}</section>`;
  }
  function salta(k, suave = true) { const d = $$('.tema .bloq')[k], h = d && $('h2', d); if (!d) return; d.scrollIntoView({ behavior: QUIETO() || !suave ? 'auto' : 'smooth', block: 'start' }); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
  /* El tema completo de Matemáticas es largo: su índice acompaña la lectura y se va llenando con lo leído. */
  function hilo(sec) {
    const H = $$('.mates>h3', sec), nav = $('.hilo', sec), ol = $('ol', nav); if (H.length < 3) { nav.hidden = true; return; }
    ol.innerHTML = H.map(h => `<li><button>${h.innerHTML}</button></li>`).join(''); const B = [...ol.children]; let va = -2, raf = 0;
    B.forEach((b, i) => { b.firstElementChild.onclick = () => { H[i].scrollIntoView({ behavior: QUIETO() ? 'auto' : 'smooth', block: 'start' }); H[i].tabIndex = -1; H[i].focus({ preventScroll: true }); }; });
    const mira = () => { raf = 0; let k = -1; H.forEach((h, i) => { if (h.getBoundingClientRect().top < innerHeight * .4) k = i; }); if (k === va) return; va = k; B.forEach((b, i) => { b.className = i < k ? 'ya' : i === k ? 'va' : ''; b.firstElementChild.toggleAttribute('aria-current', i === k); }); }, al = () => { raf = raf || requestAnimationFrame(mira); };
    addEventListener('scroll', al, { passive: true }); ios.push(() => { removeEventListener('scroll', al); cancelAnimationFrame(raf); }); mira();
  }
  function vista(app, m, id) {
    limpia(); const M_ = materia(m), t = tema(m, id), T = temasDe(m), i = T.findIndex(x => x.id === id), sig = T[i + 1], mt = esMates(m), X = SESION.contenido(m, id), E = X.errores.slice(), S = X.secciones, n = S.length;
    const cuerpo = S.map((s, k) => bloque(X, m, id, s, k >= n - E.length || n <= E.length ? E.splice(0, k === n - 1 ? E.length : 1) : [])).join('');
    const nav = S.filter(s => s.titulo).length > 3 ? `<nav class="partes" aria-label="Apartados"><ol>${S.map((s, k) => s.titulo ? `<li><button data-ir="${k}">${L(s.titulo)}</button></li>` : '').join('')}${mt ? `<li><button data-ir="${n}">El tema completo</button></li>` : ''}</ol></nav>` : '';
    app.innerHTML = `<p class="migas"><a href="${ruta(m)}">${esc(M_.nombre)}</a></p><article class="tema"><h1 class="${t.titulo.length > 34 ? 'largo' : ''}">${esc(t.titulo)}</h1><p class="idea">${L(X.idea)}</p><div class="fila"><a class="btn" href="${ruta(m, id)}">Hacer la lección</a><button class="enlace" data-imp>Imprimir</button></div>${nav}${cuerpo}
      ${mt ? `<section class="bloq solo todo"><h2>El tema completo</h2><nav class="hilo" aria-label="En el tema completo"><ol></ol></nav><div class="cuerpo mates">${TOPICS[id].html}</div></section>` : ''}
      ${X.escribe ? `<section class="cae"><h2>Por escrito</h2><div><p><b>${L(X.escribe.q)}</b></p><details class="preg claves-a"><summary>Qué tiene que llevar la respuesta</summary><ul>${X.escribe.c.map(c => `<li>${L(c)}</li>`).join('')}</ul></details></div></section>` : ''}
      ${(ej => ej ? `<section class="cae"><h2>Ejercicios</h2><div>${ej}<p><a href="${ruta(m, id)}/ejercicios">Hacerlos en pantalla</a></p></div></section>` : '')(window.EJER ? EJER.apuntes(mt ? 'mates' : m, id) : '')}
      ${X.examen.length ? `<section class="cae"><h2>Cómo cae</h2><div>${X.examen.map(x => `<p>${L(x)}</p>`).join('')}<p><a href="#/examenes/${m}">Exámenes de ${esc(M_.corto)}</a></p></div></section>` : ''}
      ${!mt && X.tarjetas.length ? `<section class="compr"><h2>Compruébalo</h2><div>${X.tarjetas.map(q => `<details class="preg"><summary>${L(q[0])}</summary><p class="resp-t">${L(q[1])}</p></details>`).join('')}</div></section>` : ''}
      <div class="fila fin">${X.guiadas.length ? `<a class="btn" href="${ruta(m, id)}/prueba">Hacer la prueba</a>` : ''}<button class="btn hueco" data-visto></button>${sig ? `<a class="enlace" href="${ruta(m, sig.id)}/apuntes">Siguiente: ${esc(sig.titulo)}</a>` : `<a class="enlace" href="#/examenes/${m}">Ir a los exámenes</a>`}</div></article>`;
    const B = $$('.bloq', app); $$('.pre', app).forEach(x => x.remove()); // las predicciones son de la sesión
    const E_ = B.filter(b => b.dataset.esc).map(b => escenario($('.lamina', b), b.dataset.esc, m, $$('.resumen :is(li,p):not(.flujo li)', b).filter(x => !x.closest('.worked,.tw,.flujo,[data-w]')))), yo = $('.tema', app);
    if (E_.length) cargar(`lec:${m}:${id}`).then(() => { if (yo.isConnected) E_.forEach(f => f()); }).catch(() => { }); // los dibujos, detrás del texto
    if (mt) hilo($('.todo', app));
    $$('[data-ir]', app).forEach(b => { b.onclick = () => salta(+b.dataset.ir); });
    const b = $('[data-visto]', app), pinta = () => { const v = visto(m, id); b.innerHTML = v ? `Estudiado${TIC}` : 'Marcar como estudiado'; b.setAttribute('aria-pressed', v); }; pinta(); b.onclick = () => { marca(m, id, !visto(m, id)); pinta(); }; $('[data-imp]', app).onclick = () => print(); montar(app);
  }

  /* ---------- el escaparate de una materia: la escena del tema al que apuntas ---------- */
  const RICO = /^(dib|obra|galeria|atlas|traza|poema|hoja|oracion|torre|caverna|cosmos|teatro|pauta|voces|orquesta|teclado|rostro|encaje|esfera|estampa|mosaico|focos|declina|version|verbal|climograma|circuito|celula|cartel|croma|mezcla|mundo|mapa)/;
  function muestra(m, id) { const X = esMates(m) ? (window.SESIONES || {})[id] : (TEMAS[m] || []).find(x => x.id === id), E = X ? X.secciones.map(s => s.esc).filter(Boolean) : []; return E.find(e => RICO.test(e)) || E.find(e => !/^(cadena|compara|tabla|red|capas)/.test(e)) || E[0] || ''; }
  function escaparate(app, m, primero) {
    limpia(); const el = $('.vitrina .esc-d', app); if (!el || !el.offsetWidth) return; let S = null, ya = '', tm = 0;
    const pon = async id => { if (id === ya) return; ya = id; try { await cargar(`lec:${m}:${id}`); } catch (x) { return; } const e = muestra(m, id); if (!e || id !== ya || !el.isConnected) return; if (S) S.quita(); el.innerHTML = ''; S = ESC.monta(el, e, m); S.empieza(S.K - 1); $$('.camino a', app).forEach(a => a.classList.toggle('sale', a.dataset.t === id)); };
    $$('.camino a', app).forEach(a => { a.onpointerenter = ev => { if (ev.pointerType === 'touch') return; clearTimeout(tm); tm = setTimeout(() => pon(a.dataset.t), 140); }; a.onpointerleave = () => clearTimeout(tm); a.onfocus = () => pon(a.dataset.t); });
    pon(primero); ios.push(() => { clearTimeout(tm); if (S) S.quita(); S = null; });
  }
  // los ejemplos de una lección, cada uno con el título de su apartado
  const ejemplos = (m, id) => Object.values((FONDOS[esMates(m) ? 'mates' : m] || {})[id] || {}).map(a => [a.t, (a.p.find(l => l.startsWith('ej: ')) || '').slice(4)]).filter(x => x[1]).map(([t, e]) => [L(t), `<div class="ejem"><b>Ejemplo</b><p>${L(grande(e))}</p></div>`]);
  window.APUNTES = { vista, salta, fondo, ejemplo, ejemplos, grande, escaparate, muestra, limpia };
})();
