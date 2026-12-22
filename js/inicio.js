// Se ejecuta antes de pintar: claro u oscuro, según el ajuste o el sistema.
(function(){var t='claro';try{t=JSON.parse(localStorage.getItem('sm:ajustes')||'{}').tema||t}catch(x){}
document.documentElement.dataset.tema=t==='oscuro'||(t==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches)?'oscuro':'claro'})();
