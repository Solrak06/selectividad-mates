// Pasa a toda la web lo que dice sitio.json: dirección, titular y anuncios. No necesita Chrome y tarda unos segundos.
//   node herramientas/configurar-sitio.mjs
// Escribe: la cabecera de index.html (entre las marcas <!--sitio-->), el enlace de 404.html, los textos de legal/, la cabecera, el pie y los
// huecos de anuncio de cada página de apuntes/ y resueltos/, y sitemap.xml, robots.txt, .well-known/security.txt, CNAME (con dominio) y ads.txt (con AdSense).
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { pagina, lee, hechas, sitio, esc, avisar, textoAviso, RAIZ } from './paginas/plantilla.mjs';
import { legales, conAnuncios } from './paginas/legales.mjs';

const S = sitio(), f = r => new URL(r, RAIZ), lee_ = r => readFileSync(f(r), 'utf8'), pon = (r, t) => { if (!existsSync(f(r)) || lee_(r) !== t) { writeFileSync(f(r), t); return 1; } return 0; }, avisos = [];
if (S.dominio && !/^(?:[a-z0-9-]+\.)+[a-z]{2,}$/.test(S.dominio)) { console.error(`«${S.dominio}» no es un dominio. Se escribe solo el nombre, sin https ni barras: midominio.es`); process.exit(1); }
if (S.adsense.cliente && !conAnuncios(S)) { console.error('El identificador de AdSense va así: ca-pub- y 16 cifras.'); process.exit(1); }
if (S.adsense.bloque && !/^\d{6,12}$/.test(S.adsense.bloque)) { console.error('El bloque de anuncios es solo el número de data-ad-slot.'); process.exit(1); }
if (!['github', 'cloudflare'].includes(S.alojamiento)) { console.error('«alojamiento» es github o cloudflare: lo dice la página de privacidad.'); process.exit(1); }
if (S.verificacion && !/^[\w-]{20,}$/.test(S.verificacion)) { console.error('En «verificacion» va solo el código de Search Console, sin la etiqueta.'); process.exit(1); }
const faltan = ['titular', 'nif', 'domicilio', 'correo'].filter(k => !S[k]);
if (conAnuncios(S) && faltan.length) { console.error(`Con anuncios, la ley (LSSI, artículo 10) obliga a decir quién es el titular. Falta en sitio.json: ${faltan.join(', ')}.`); process.exit(1); }

mkdirSync(f('legal/'), { recursive: true }); let n = 0;
for (const { html, ...p } of legales(S)) n += pon(p.ruta, pagina(p, `<div class="legal">${html}</div>`, S));
const P = hechas(); for (const r of P) { if (r.startsWith('legal/')) continue; const x = lee(lee_(r)); if (!x) { avisos.push(`${r}: no la hizo el generador`); continue; } n += pon(r, pagina(x.p, x.cuerpo, S)); }

// la portada
const desc = 'Prepara la PAU gratis: lecciones con dibujos animados de las 37 materias, ejercicios resueltos, exámenes de todas las comunidades y tarjetas de repaso.', ld = [{ '@context': 'https://schema.org', '@type': 'WebSite', name: S.nombre, url: S.direccion, inLanguage: 'es', description: desc }];
const cab = `<!--sitio-->
<title>${esc(S.nombre)}: prepara la PAU gratis</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(S.direccion)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_ES">
<meta property="og:site_name" content="${esc(S.nombre)}">
<meta property="og:title" content="${esc(S.nombre)}: prepara la PAU gratis">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(S.direccion)}">
<meta property="og:image" content="${esc(S.direccion)}iconos/compartir.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
${S.verificacion ? `<meta name="google-site-verification" content="${esc(S.verificacion)}">\n` : ''}${conAnuncios(S) ? `<meta name="google-adsense-account" content="${esc(S.adsense.cliente)}">\n` : ''}${ld.map(j => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
<!--/sitio-->`;
const ind = lee_('index.html'); if (!/<!--sitio-->[\s\S]*?<!--\/sitio-->/.test(ind)) throw new Error('index.html ha perdido las marcas <!--sitio-->'); n += pon('index.html', ind.replace(/<!--sitio-->[\s\S]*?<!--\/sitio-->/, () => cab).replace(/<a data-fallo="[^"]*" href="[^"]*"/, () => `<a data-fallo="${esc(avisar(S))}" href="${esc(avisar(S) + textoAviso(S.direccion))}"`));
n += pon('404.html', lee_('404.html').replace(/(<a data-inicio href=")[^"]*/, `$1${S.direccion}`));

const todas = ['', ...P.map(r => r.replace(/(^|\/)index\.html$/, '$1'))];
n += pon('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${todas.map(r => `<url><loc>${esc(S.direccion + r)}</loc></url>`).join('\n')}\n</urlset>\n`);
n += pon('robots.txt', `# Las páginas sueltas (apuntes, exámenes resueltos y legales) y la portada se pueden leer. Los PDF son copias de los oficiales.\nUser-agent: *\nDisallow: /data/pdf/\nDisallow: /herramientas/\nDisallow: /pruebas/\n\nSitemap: ${S.direccion}sitemap.xml\n`);
mkdirSync(f('.well-known/'), { recursive: true }); n += pon('.well-known/security.txt', `Contact: ${S.correo ? `mailto:${S.correo}` : S.repositorio + '/issues'}\nExpires: 2027-12-25T00:00:00Z\nPreferred-Languages: es\nCanonical: ${S.direccion}.well-known/security.txt\n`);
if (S.dominio) n += pon('CNAME', S.dominio + '\n'); else if (existsSync(f('CNAME'))) rmSync(f('CNAME'));
if (conAnuncios(S)) n += pon('ads.txt', `google.com, ${S.adsense.cliente.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n`); else if (existsSync(f('ads.txt'))) rmSync(f('ads.txt'));

console.log(`${S.direccion}: ${n} archivos cambiados, ${todas.length} direcciones en el mapa del sitio.`);
if (!conAnuncios(S)) console.log('Sin anuncios.'); else if (!S.adsense.bloque) console.log('Anuncios: está el código de la cuenta, pero falta el número del bloque, así que no hay huecos.');
if (faltan.length) console.log(`En el aviso legal no aparece: ${faltan.join(', ')}. Hace falta antes de poner anuncios.`); avisos.forEach(a => console.log(a));
