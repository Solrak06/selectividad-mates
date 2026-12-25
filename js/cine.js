/* El vídeo del final de las presentaciones (Universalis y Laboratorio IA). No se baja hasta que se pide y nunca arranca solo.
   CINE.html({ carpeta, titulo, dura, cuenta }) da la sección; CINE.monta(app) la pone en marcha y devuelve cómo pararla. */
(function () {
  'use strict';
  const { $, $$, esc } = N, { QUIETO } = PIEZAS;
  const html = o => `<section class="cine" id="video"><h2>${esc(o.titulo)}</h2><div class="marco"><video data-peli preload="none" playsinline poster="${o.carpeta}presentacion.webp" width="1920" height="1080" aria-label="${esc(o.titulo)}, con música y sin voz. ${esc(o.cuenta)}"><source src="${o.carpeta}presentacion.mp4" type="video/mp4"></video><button class="play" data-play><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19 12Z" fill="currentColor" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg><span>Ver el vídeo</span><small>${o.dura} segundos, con música</small></button></div></section>`;
  function monta(app) {
    const v = $('[data-peli]', app), b = $('[data-play]', app), va = () => { b.hidden = true; v.controls = true; v.play().catch(() => { b.hidden = false; v.controls = false; }); };
    b.onclick = va; v.onended = () => { v.controls = false; b.hidden = false; $('span', b).textContent = 'Verlo otra vez'; b.focus({ preventScroll: true }); };
    $$('[data-ver]', app).forEach(x => { x.onclick = () => { $('.cine', app).scrollIntoView({ behavior: QUIETO() ? 'auto' : 'smooth', block: 'center' }); va(); }; });
    return () => v.pause();
  }
  window.CINE = { html, monta };
})();
