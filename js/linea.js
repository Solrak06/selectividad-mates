/* La línea del tiempo de los temas: se lee entera o se tapa para repasar. En un tema: @ linea {"h":[["1212","Las Navas de Tolosa"], …]} */
(function () {
  'use strict';
  const linea = (el, o) => {
    el.classList.add('linea-t'); const h = o.h || [];
    el.innerHTML = `<ol>${h.map(([f, t]) => `<li><b>${f}</b><button type="button" disabled>${t}</button></li>`).join('')}</ol><button class="enlace" data-p>Ocultar para repasar</button>`;
    const b = el.querySelector('[data-p]'), L = [...el.querySelectorAll('li button')];
    b.addEventListener('click', () => { const on = el.classList.toggle('tapada'); L.forEach(x => { x.disabled = !on; x.classList.remove('vista'); x.setAttribute('aria-label', on ? 'Mostrar qué pasó' : x.textContent); }); b.textContent = on ? 'Mostrar todo' : 'Ocultar para repasar'; });
    L.forEach(x => x.addEventListener('click', () => { x.classList.add('vista'); x.removeAttribute('aria-label'); }));
  };
  window.LAB = Object.assign(window.LAB || {}, { linea });
})();
