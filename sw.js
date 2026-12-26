/* Guarda lo que se va abriendo para que la web siga funcionando sin conexión.
   Con red pide siempre la versión nueva; sin red, o si tarda más de cuatro segundos, usa la guardada.
   Letras, imágenes y bibliotecas no cambian de contenido: esas salen directamente de lo guardado. */
const CAJA = 'selectividad-2', FIJO = /\/(fuentes|vendor|data\/arte|data\/labs|iconos)\//;
const BASE = ['./', 'css/letras.css', 'css/styles.css', 'vendor/katex/katex.min.css', 'fuentes/gabarito-latin.woff2', 'fuentes/instrument-sans-latin.woff2',
  'js/inicio.js', 'js/materias.js', 'js/indice.js', 'js/temario.js', 'js/temario/titulos.js', 'js/repaso.js', 'js/partido.js', 'js/nucleo.js', 'js/piezas.js', 'js/decorado.js', 'js/buscar.js', 'js/app.js'];

self.addEventListener('install', e => e.waitUntil(caches.open(CAJA).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('selectividad-') && n !== CAJA).map(n => caches.delete(n)))).then(() => self.clients.claim())));

const guarda = async (q, r) => { if (r.ok && r.status === 200 && r.type === 'basic') { try { await (await caches.open(CAJA)).put(q, r.clone()); } catch (x) { /* sin sitio: se sigue sin guardar */ } } return r; };
// si el servidor falla un momento (503, 429), se le vuelve a pedir una vez
const pide = async q => { const r = await fetch(q); if (r.status < 500 && r.status !== 429) return r; await new Promise(ok => setTimeout(ok, 700)); return fetch(q); };
async function responde(e) {
  const q = e.request, pagina = q.mode === 'navigate', caja = await caches.open(CAJA), hay = () => pagina ? caja.match('./') : caja.match(q, { ignoreSearch: true });
  if (FIJO.test(new URL(q.url).pathname)) { const g = await hay(); if (g) return g; }
  const red = pide(q).then(async r => { if (r.status >= 500) { const g = await hay(); if (g) return g; } const c = r.clone(); e.waitUntil(guarda(pagina ? './' : q, c)); return r; });
  const tarda = new Promise(ok => setTimeout(async () => { const g = await hay(); if (g) ok(g); }, 4000));
  try { return await Promise.race([red, tarda]); } catch (x) { return await hay() || Response.error(); }
}
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin || q.headers.has('range') || /\.(mp4|pdf)$/.test(u.pathname)) return;
  if (q.mode === 'navigate' && !/\/(index\.html)?$/.test(u.pathname)) return;
  e.respondWith(responde(e));
});
