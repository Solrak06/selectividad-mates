// Plantilla de las páginas sueltas (apuntes, exámenes resueltos y legales). La usan generar-paginas.mjs y configurar-sitio.mjs.
// Cada página guarda sus datos en un comentario y su contenido entre dos marcas, para poder rehacer cabecera, pie y anuncios sin volver a dibujarla.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

export const RAIZ = new URL('../../', import.meta.url);
export const CARPETAS = ['apuntes', 'resueltos', 'legal'];
export const sitio = () => { const s = JSON.parse(readFileSync(new URL('sitio.json', RAIZ), 'utf8')); s.direccion = s.dominio ? `https://${s.dominio.replace(/^https?:\/\/|\/+$/g, '')}/` : s.direccion.replace(/\/*$/, '/'); return s; };
// adónde se avisa de un fallo: al correo si lo hay y, si no, a los avisos públicos del repositorio. Lo que falta al final es el texto, con la página
export const avisar = S => S.correo ? `mailto:${S.correo}?subject=${encodeURIComponent('Un fallo en ' + S.nombre)}&body=` : `${S.repositorio}/issues/new?title=${encodeURIComponent('Un fallo en la web')}&body=`;
export const textoAviso = url => encodeURIComponent(`Página: ${url}\n\nQué falla:\n`);
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const llano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const ICONO = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cpath d='M8,180C52,180 54,18 100,18S148,180 192,180Z' fill='%232e6aff' stroke='%232e6aff' stroke-width='10' stroke-linejoin='round'/%3E%3Ccircle cx='78' cy='84' r='19' fill='%23fff'/%3E%3Ccircle cx='122' cy='84' r='19' fill='%23fff'/%3E%3Ccircle cx='80' cy='86' r='10' fill='%231b1b1f'/%3E%3Ccircle cx='124' cy='86' r='10' fill='%231b1b1f'/%3E%3C/svg%3E`;
// Con anuncios, la política la pide así Google: https://support.google.com/adsense/answer/16283098
const CSP = nonce => nonce
  ? `script-src 'nonce-${nonce}' 'unsafe-inline' 'unsafe-eval' 'strict-dynamic' https: http:; object-src 'none'; base-uri 'none'`
  : "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'";
const NONCE = 'selectividad';

/* p: { ruta, titulo, desc, migas: [[texto, ruta]], tipo: 'leccion'|'examen'|'indice'|'legal', extra, anuncios } */
export function pagina(p, cuerpo, S = sitio()) {
  const n = p.ruta.split('/').length - 1, R = '../'.repeat(n) || './', url = S.direccion + p.ruta.replace(/index\.html$/, ''), ad = p.anuncios && /^ca-pub-\d{16}$/.test(S.adsense.cliente) ? S.adsense : null, app = h => `${R}index.html${h}`;
  const lista = [['Inicio', ''], ...(p.migas || [])];
  const json = [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [...lista, [p.corto || p.titulo, p.ruta]].map(([t, r], i) => ({ '@type': 'ListItem', position: i + 1, name: t, item: S.direccion + r.replace(/index\.html$/, '') })) }];
  if (p.tipo === 'leccion' || p.tipo === 'examen') json.push({ '@context': 'https://schema.org', '@type': 'LearningResource', name: p.corto || p.titulo, description: p.desc, inLanguage: p.lengua || 'es', learningResourceType: p.tipo === 'examen' ? 'Examen resuelto' : 'Apuntes', educationalLevel: '2.º de Bachillerato', isAccessibleForFree: true, url, about: p.materia, publisher: { '@type': 'Organization', name: S.nombre, url: S.direccion } });
  const hueco = `<aside class="anuncio" aria-label="Publicidad"><p>Publicidad</p><ins class="adsbygoogle" data-ad-client="${esc(S.adsense.cliente)}" data-ad-slot="${esc(S.adsense.bloque)}" data-ad-format="auto" data-full-width-responsive="true" data-tag-for-age-treatment="2"></ins></aside>`;
  let k = 0; const dentro = cuerpo.replace(/<!--anuncio-->/g, () => ad && ad.bloque && k++ < 3 ? `<!--anuncio-->${hueco}` : '<!--anuncio-->');
  return `<!DOCTYPE html>
<html lang="${p.lengua || 'es'}" data-tema="claro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="${CSP(ad ? NONCE : '')}">
<title>${esc(p.titulo)}</title>
<meta name="description" content="${esc(p.desc.replace(/'/g, '’'))}">
<link rel="canonical" href="${esc(url)}">
<meta property="og:type" content="${p.tipo === 'leccion' || p.tipo === 'examen' ? 'article' : 'website'}">
<meta property="og:locale" content="es_ES">
<meta property="og:site_name" content="${esc(S.nombre)}">
<meta property="og:title" content="${esc(p.corto || p.titulo)}">
<meta property="og:description" content="${esc(p.desc.replace(/'/g, '’'))}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(S.direccion)}iconos/compartir.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="${ICONO}">
<link rel="apple-touch-icon" href="${R}iconos/icono-180.png">
<script${ad ? ` nonce="${NONCE}"` : ''} src="${R}js/inicio.js"></script>
${/class="lz"/.test(cuerpo) ? `<script${ad ? ` nonce="${NONCE}"` : ''} src="${R}js/hoja.js" defer></script>\n` : ''}<link rel="preload" href="${R}fuentes/gabarito-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${R}css/letras.css">
${/class="katex/.test(cuerpo) ? `<link rel="stylesheet" href="${R}vendor/katex/katex.min.css">\n` : ''}<link rel="stylesheet" href="${R}css/styles.css">
${p.preguntas ? `<link rel="stylesheet" href="${R}css/pregunta.css">\n` : ''}<link rel="stylesheet" href="${R}css/pagina.css">
${ad ? `<script nonce="${NONCE}" async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(ad.cliente)}" crossorigin="anonymous"></script>\n<script nonce="${NONCE}" src="${R}js/anuncios.js" defer></script>\n` : ''}${json.map(j => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n')}
<!--datos ${JSON.stringify(p).replace(/--/g, '\\u002d\\u002d')}-->
</head>
<body class="hoja-p">
<a class="salta" href="#app">Ir al contenido</a>
<header class="barra"><a href="${app('')}">${esc(S.nombre)}</a>
  <nav aria-label="Principal"><a href="${R}apuntes/index.html"${/^apuntes/.test(p.ruta) ? ' class="on"' : ''}>Apuntes</a><a href="${R}resueltos/index.html"${/^resueltos/.test(p.ruta) ? ' class="on"' : ''}>Exámenes resueltos</a><a href="${app('#/examenes')}">Exámenes</a></nav>
  <a class="fab" href="${app(p.app || '')}">${p.app ? 'Practicar' : 'Entrar'}</a></header>
<main id="app" tabindex="-1">
${p.migas && p.migas.length ? `<p class="migas">${p.migas.map(([t, r]) => `<a href="${R}${r}">${esc(t)}</a>`).join('<span aria-hidden="true"> / </span>')}</p>` : ''}
<!--cuerpo-->${dentro}<!--/cuerpo-->
</main>
<footer class="pie"><p>${esc(S.nombre)}: apuntes, ejercicios y exámenes para preparar la PAU. Gratis y sin registro.</p>
  <nav aria-label="Más"><a href="${R}apuntes/index.html">Apuntes</a><a href="${R}resueltos/index.html">Exámenes resueltos</a><a href="${R}legal/aviso-legal.html">Aviso legal</a><a href="${R}legal/privacidad.html">Privacidad</a><a href="${R}legal/cookies.html">Cookies</a>${ad ? '<button class="enlace" data-cookies>Privacidad y cookies</button>' : ''}<a href="${app('#/creditos')}">Créditos</a><a href="${R}legal/sobre.html">Cómo se hace</a><a href="${esc(avisar(S) + textoAviso(url))}" target="_blank" rel="noopener">Avisar de un fallo</a></nav></footer>
</body>
</html>
`;
}
// lee una página ya hecha: sus datos y su contenido, sin los anuncios
export function lee(h) {
  const d = h.match(/<!--datos (.*?)-->/), c = h.match(/<!--cuerpo-->([\s\S]*?)<!--\/cuerpo-->/); if (!d || !c) return null;
  return { p: JSON.parse(d[1]), cuerpo: c[1].replace(/<!--anuncio--><aside class="anuncio"[\s\S]*?<\/aside>/g, '<!--anuncio-->') };
}
export function hechas() {
  const o = [], R = decodeURIComponent(RAIZ.pathname).replace(/^\/(?=[A-Za-z]:)/, ''), ve = d => { let L = []; try { L = readdirSync(d); } catch { return; } for (const f of L) { const x = join(d, f); if (statSync(x).isDirectory()) ve(x); else if (f.endsWith('.html')) o.push(relative(R, x).split(sep).join('/')); } };
  CARPETAS.forEach(c => ve(join(R, c))); return o.sort();
}
