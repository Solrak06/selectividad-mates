// Se ejecuta antes de pintar: claro u oscuro, según el ajuste o el sistema. Y la ficha para instalarla, que abriendo el archivo daría un error.
if(location.protocol!=='file:'){var l=document.createElement('link');l.rel='manifest';l.href=new URL('../app.webmanifest',document.currentScript.src);document.head.appendChild(l)}
(function(){var t='claro';try{t=JSON.parse(localStorage.getItem('sm:ajustes')||'{}').tema||t}catch(x){}
document.documentElement.dataset.tema=t==='oscuro'||(t==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches)?'oscuro':'claro'})();
