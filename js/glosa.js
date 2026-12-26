/* Palabras que se tocan: en Míralo, en los apuntes y en las soluciones de examen, las del glosario van subrayadas con puntos y al pulsarlas
   salen con su significado, contadas por el personaje. Qué palabras lleva cada lección lo calcula herramientas/glosa.mjs (data/glosa/<materia>.js),
   que ya deja fuera las que esa lección explica y las que se dan por sabidas. Una palabra se puede guardar: pasa a ser una tarjeta de Repaso (sm:palabras).
   GLOSA.marca(donde, materia, lección, { examen, abre }): examen, si es una pregunta en vez de una lección; abre(), lo que se hace al tocar una (parar el dibujo). */
(function () {
  'use strict';
  const { $, $$, esMates, tema, ruta, store, montar, hoy } = N, { pieza, gesto, QUIETO } = PIEZAS, L = lineaTema, LET = 'a-zA-ZáéíóúüñçàèìòùâêîôûäëïöÁÉÍÓÚÑ0-9';
  const de = m => (window.GLOSAS || {})[esMates(m) ? 'mates' : m], mayus = s => s[0].toUpperCase() + s.slice(1);
  let caja = null, viene = null;
  function cierra(vuelve) { if (!caja) return; caja.remove(); caja = null; if (viene) { viene.setAttribute('aria-expanded', 'false'); if (vuelve && viene.isConnected) viene.focus({ preventScroll: true }); } viene = null; }
  // debajo de la palabra o, si no cabe, encima; en el móvil la hoja de estilo la pega abajo
  function coloca() {
    if (!caja || !viene) return; if (!viene.isConnected || !viene.offsetParent) return cierra(); if (innerWidth < 621) { caja.style.left = caja.style.top = ''; return; }
    const r = viene.getClientRects()[0], w = caja.offsetWidth, h = caja.offsetHeight, bajo = innerHeight - r.bottom > h + 24 || r.top < h + 24;
    caja.style.left = `${Math.max(12, Math.min(innerWidth - w - 28, r.left - 24)) + scrollX}px`; caja.style.top = `${(bajo ? r.bottom + 10 : r.top - h - 10) + scrollY}px`;
  }
  function abre(el, m, e, o) {
    if (viene === el) return cierra(true); cierra(); if (o.abre) o.abre(); viene = el; el.setAttribute('aria-expanded', 'true');
    const [n, d, t, mt] = e, mm = mt && !tema(m, t) ? mt : m, T = tema(mm, t), k = `${mm}:${t}:w:${n}`, ya = () => !!store.get('palabras', {})[k];
    caja = document.createElement('div'); caja.className = 'dicc'; caja.setAttribute('role', 'dialog'); caja.setAttribute('aria-label', `Qué es ${n.replace(/[*$]/g, '')}`); caja.tabIndex = -1; caja.style.setProperty('--k', getComputedStyle(el).getPropertyValue('--k'));
    caja.innerHTML = `<div class="pj" aria-hidden="true">${pieza(m)}</div><div><b>${L(mayus(n))}</b><p>${L(d)}</p><div class="fila"><button class="enlace" data-g></button>${T ? `<a class="enlace" href="${ruta(mm, t)}/apuntes">Ver la lección</a>` : ''}</div></div>`;
    document.body.append(caja); const b = $('[data-g]', caja), pinta = () => { b.textContent = ya() ? 'Guardada en Repaso' : 'Guardar'; b.setAttribute('aria-pressed', ya()); }; pinta();
    b.onclick = () => { // guardarla es crear una tarjeta que toca hoy; quitarla, borrar esa tarjeta
      const P = store.get('palabras', {}), C = store.get('tarjetas', {}); if (P[k]) { delete P[k]; delete C[k]; } else { P[k] = [n, d]; C[k] = { c: -1, d: hoy() }; gesto($('.pz', caja), 'asiente', 'contenta'); } store.set('palabras', P); store.set('tarjetas', C); pinta();
    };
    if (/\$/.test(d)) montar(caja); coloca(); gesto($('.pz', caja), 'ensena', 'abierta'); caja.focus({ preventScroll: true });
    if (!QUIETO()) caja.animate([{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 200, easing: 'cubic-bezier(.2,.7,.2,1)' });
  }
  addEventListener('keydown', e => { if (e.key === 'Escape' && caja) { e.stopPropagation(); cierra(true); } }, true);
  document.addEventListener('pointerdown', e => { if (caja && !caja.contains(e.target) && !(viene && viene.contains(e.target))) cierra(); });
  addEventListener('resize', coloca); addEventListener('hashchange', () => cierra());

  // subraya la primera vez que sale cada palabra dentro de «donde»; las fórmulas, los títulos, los botones y los dibujos no se tocan
  const NO = '.voc,.katex,a,button,summary,h1,h2,h3,label,code,.formula,.pre,.esc-d,[hidden],.oculto';
  function marca(donde, m, id, o = {}) {
    const G = de(m), P = G && (o.examen ? G.p : G.l)[id]; if (!P || !donde) return; const ya = new Set($$('.voc', donde).filter(v => !v.closest('[hidden]')).map(v => +v.dataset.i));
    const w = document.createTreeWalker(donde, NodeFilter.SHOW_TEXT, { acceptNode: n => n.data.trim().length < 4 || n.parentElement.closest(NO) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT }), T = []; while (w.nextNode()) T.push(w.currentNode);
    const F = [...P].sort((a, b) => b[0].length - a[0].length).map(([f, i]) => [new RegExp(`(?<![${LET}-])${f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![${LET}-])`), i]);
    const uno = n => { // en cada trozo, la palabra que antes salga; devuelve lo que queda detrás
      let mejor = null; for (const [r, i] of F) { if (ya.has(i)) continue; const k = r.exec(n.data); if (k && n.data.slice(0, k.index).split('$').length % 2 && !/^\s*[:=]/.test(n.data.slice(k.index + k[0].length)) && (!mejor || k.index < mejor[0])) mejor = [k.index, k[0].length, i]; }
      if (!mejor) return null; const [a, l, i] = mejor, x = n.splitText(a), z = x.splitText(l), v = document.createElement('span'); v.className = 'voc'; v.dataset.i = i; v.tabIndex = 0; v.setAttribute('role', 'button'); v.setAttribute('aria-expanded', 'false'); x.before(v); v.append(x); ya.add(i);
      v.onclick = ev => { ev.preventDefault(); ev.stopPropagation(); abre(v, m, G.d[i], o); }; v.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ev.stopPropagation(); abre(v, m, G.d[i], o); } };
      return z;
    };
    T.forEach(n => { for (let k = 0; k < 4 && n; k++) n = uno(n); });
  }
  window.GLOSA = { marca, cierra };
})();
