// Páginas sueltas: los dibujos se escalan con CSS (css/pagina.css). Si el navegador no sabe hacerlo, se escalan aquí.
(function () {
  'use strict';
  var D = document.querySelectorAll('.hoja-p .esc-d'), va = function (d) { var z = d.firstElementChild; if (z) z.style.scale = d.clientWidth / z.offsetWidth; };
  if (!D.length || !D[0].firstElementChild || Math.abs(D[0].firstElementChild.getBoundingClientRect().width - D[0].clientWidth) < 2) return;
  D.forEach(va); addEventListener('resize', function () { D.forEach(va); });
})();
