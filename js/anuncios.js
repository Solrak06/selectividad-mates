// Solo en las páginas con anuncios (las que hace herramientas/paginas/plantilla.mjs cuando sitio.json lleva la cuenta de AdSense).
// Pide un anuncio por hueco y abre de nuevo el aviso de cookies de Google cuando se pulsa «Privacidad y cookies».
(function () {
  'use strict';
  window.adsbygoogle = window.adsbygoogle || [];
  document.querySelectorAll('ins.adsbygoogle').forEach(function () { window.adsbygoogle.push({}); });
  window.googlefc = window.googlefc || {}; window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
  var b = document.querySelector('[data-cookies]');
  if (b) b.onclick = function () { window.googlefc.callbackQueue.push(window.googlefc.showRevocationMessage); };
})();
