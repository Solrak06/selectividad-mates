// Se ejecuta antes de pintar: claro u oscuro, según el ajuste o el sistema. Y la ficha para instalarla, que abriendo el archivo daría un error.
if(location.protocol!=='file:'){var l=document.createElement('link');l.rel='manifest';l.href=new URL('../app.webmanifest',document.currentScript.src);document.head.appendChild(l)}
(function(){var t='claro';try{t=JSON.parse(localStorage.getItem('sm:ajustes')||'{}').tema||t}catch(x){}
document.documentElement.dataset.tema=t==='oscuro'||(t==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches)?'oscuro':'claro'})();
// Si con mala red no llega un archivo del arranque, la página se pide otra vez, una sola. Si vuelve a fallar queda el aviso de «Volver a cargar».
(function(){var mal=0,s=null;try{s=sessionStorage;s.getItem('sm:otra')}catch(x){s=null}
addEventListener('error',function(e){var t=e.target;if(mal||!s||!t||!(t.tagName==='SCRIPT'&&t.defer||t.tagName==='LINK'&&t.rel==='stylesheet'&&!window.N))return;mal=1;
setTimeout(function(){if(location.protocol==='file:'||navigator.onLine===false||s.getItem('sm:otra')||!document.getElementById('app'))return;s.setItem('sm:otra','1');location.reload()},900)},true);
addEventListener('load',function(){if(!mal&&s)s.removeItem('sm:otra')})})();
