// Hace una página HTML con dirección propia por cada lección (apuntes/) y por cada examen resuelto (resueltos/, las materias de N.conExamen), con sus índices.
// Son las que leen los buscadores y las únicas que pueden llevar anuncios. Abre la web de verdad en un Chrome sin ventana y copia lo que pinta.
//   node herramientas/generar-paginas.mjs                   todas
//   node herramientas/generar-paginas.mjs historia fisica   solo esas materias (los índices se rehacen siempre)
//   node herramientas/generar-paginas.mjs examenes          solo los exámenes; «examenes otras», solo los que no son de Matemáticas
// Cambiar dominio, titular o anuncios no necesita esto: basta con configurar-sitio.mjs.
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, existsSync, rmSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { pagina, llano, esc, RAIZ } from './paginas/plantilla.mjs';

const R = fileURLToPath(RAIZ), pide = process.argv.slice(2), TIPO = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const srv = createServer((q, r) => { const f = join(R, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (!f.startsWith(R) || !existsSync(f) || !extname(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TIPO[extname(f)] || 'application/octet-stream' }); r.end(readFileSync(f)); });
await new Promise(ok => srv.listen(0, '127.0.0.1', ok));
const web = `http://127.0.0.1:${srv.address().port}/index.html`;
const CHROME = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(x => x && existsSync(x));
const perfil = mkdtempSync(join(tmpdir(), 'paginas-')), chr = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${perfil}`, '--no-first-run', '--disable-gpu', '--force-prefers-reduced-motion', 'about:blank'], { stdio: 'ignore' });
let port = 0; for (let i = 0; i < 100 && !port; i++) { await new Promise(r => setTimeout(r, 150)); try { port = +readFileSync(join(perfil, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch { /* aún no */ } }
const cierra = () => { try { chr.kill(); } catch { /* ya */ } srv.close(); };
process.on('exit', cierra);

const tb = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json(), ws = new WebSocket(tb.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; });
let id = 0; const es = new Map(); ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { es.get(m.id)(m); es.delete(m.id); } };
const p = (method, params = {}) => new Promise(r => { const i = ++id; es.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const eva = async x => { const r = await p('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text); return r.result.result.value; };
const abre = async () => { await p('Page.navigate', { url: web }); for (let i = 0; i < 200; i++) { await new Promise(r => setTimeout(r, 100)); try { if (await eva('document.readyState === "complete" && !!window.PIEZAS && !!document.querySelector("#app h1")')) break; } catch { /* cargando */ } } await eva(`(${EN_LA_WEB})()`); };
await p('Page.enable'); await p('Emulation.setDeviceMetricsOverride', { width: 1060, height: 1200, deviceScaleFactor: 1, mobile: false }); await p('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });

// Esto corre dentro de la página
const EN_LA_WEB = () => {
  const { $, $$, esc, cargar, esMates, temasDe, tema } = N, espera = f => new Promise((ok, mal) => { const t0 = performance.now(), v = () => { const x = f(); if (x) ok(x); else if (performance.now() - t0 > 20000) mal(new Error('no aparece')); else setTimeout(v, 15); }; v(); });
  const llano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), carpeta = m => llano(materia(m).nombre);
  // direcciones: lo que tiene página propia va a ella y lo demás, a la aplicación
  const dir = h => { const x = h.match(/^#\/m\/([a-z]+)\/([a-z0-9-]+)(?:\/apuntes)?$/); if (x && tema(x[1], x[2])) return `../../apuntes/${carpeta(x[1])}/${x[2]}.html`; const y = h.match(/^#\/m\/([a-z]+)$/); if (y) return `../../apuntes/${carpeta(y[1])}/index.html`; return `../../index.html${h}`; };
  function limpia(a) {
    $$('[data-w]', a).forEach(x => { const q = document.createElement('p'); q.className = 'enlace-w'; q.innerHTML = '<a data-aqui>Mover este gráfico en la lección</a>'; x.replaceWith(q); });
    $$('annotation', a).forEach(x => x.remove()); $$('.lz', a).forEach(z => { if (Math.abs(parseFloat(z.style.width) - 500) > 1) throw new Error('dibujo de otra medida: ' + z.style.width); z.style.scale = ''; }); $$('.pasitos,.migas,.fila.fin,[data-imp],nav.hilo,script,.man,.modo', a).forEach(x => x.remove());
    $$('canvas', a).forEach(c => { const i = document.createElement('img'); i.src = c.toDataURL('image/webp', .85); i.alt = ''; c.replaceWith(i); });
    $$('button', a).forEach(b => { const s = document.createElement('span'); s.innerHTML = b.innerHTML; s.className = b.className; b.replaceWith(s); });
    $$('*', a).forEach(e => { [...e.attributes].forEach(t => { if (/^data-/.test(t.name) && t.name !== 'data-aqui' || t.name === 'tabindex' || t.name === 'class' && !t.value.trim()) e.removeAttribute(t.name); }); if (e.classList && e.classList.contains('toca')) e.classList.remove('toca'); });
    $$('a[href^="#/"]', a).forEach(x => { x.setAttribute('href', dir(x.getAttribute('href'))); }); $$('img[src^="data/"]', a).forEach(x => { x.setAttribute('src', '../../' + x.getAttribute('src')); x.loading = 'lazy'; });
    $$('image', a).forEach(x => ['href', 'xlink:href'].forEach(k => { const v = (x.getAttribute(k) || '').replace(location.origin + '/', ''); if (v.startsWith('data/')) x.setAttribute(k, '../../' + v); }));
  }
  const sale = a => a.innerHTML.replace(/<!--[\s\S]*?-->/g, '').replace(/ d="[^"]+"/g, d => d.replace(/(\d+\.\d)\d+/g, '$1')).replace(/(\d+\.\d{2})\d{3,}/g, '$1').replace(/>\s{2,}</g, '> <');
  // los dibujos, en un cuadro de 350 × 350 (500 × 500 por dentro): css/pagina.css cuenta con esa medida
  document.head.insertAdjacentHTML('beforeend', '<style>.lamina .esc-d{width:350px!important;height:350px!important;min-height:0!important;max-width:none!important}</style>');
  window.SIN_GLOSA = true; // sin JavaScript no hay palabras que tocar
  window.PAGS = {
    lista: () => MATERIAS.map(m => ({ m: m.id, nombre: m.nombre, corto: m.corto, carpeta: carpeta(m.id), grupo: m.grupo, color: PIEZAS.color(m.id), pieza: PIEZAS.pieza(m.id, 'fija'), temas: temasDe(m.id).map(t => ({ id: t.id, titulo: t.titulo, bloque: t.bloque })) })),
    async leccion(m, id) {
      const t = tema(m, id); location.hash = `#/m/${m}/${id}/apuntes`; const a = await espera(() => { const x = $('#app article.tema'), h = x && $('h1', x); return h && h.textContent.trim() === t.titulo.trim() && x; });
      await cargar(`lec:${m}:${id}`, 'cur-' + m, ...(esMates(m) || $('.cuerpo', a).textContent.includes('$') ? ['formulas'] : [])); await document.fonts.ready; await new Promise(r => setTimeout(r, 30)); // la vista descarga los dibujos lejanos: se piden otra vez hasta que no falte ninguno
      for (let n = 0, falta = true; falta; n++) { if (n > 40) throw new Error('dibujo sin pintar'); dispatchEvent(new Event('beforeprint')); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); falta = $$('.esc-d', a).some(d => !d.firstChild); }
      const c = a.cloneNode(true), idea = $('.idea', c).textContent.trim(); limpia(c); $('h1', c).remove(); $('.idea', c).remove(); const f = $('.fila', c); if (f && f.parentElement === c) f.remove();
      const H = $$('.bloq>.cuerpo>h2,.todo>h2', c), nav = $('nav.partes', c); H.forEach((h, i) => { h.id = 'a' + (i + 1); }); if (nav) $$('li', nav).forEach((l, i) => { l.innerHTML = `<a href="#a${i + 1}">${l.firstElementChild.innerHTML}</a>`; });
      $$('[data-aqui]', c).forEach(x => { x.removeAttribute('data-aqui'); x.href = `../../index.html#/m/${m}/${id}`; });
      const B = $$('.bloq', c), an = x => x && x.insertAdjacentHTML('beforebegin', '§anuncio§'); if (B.length > 2) an(B[2]); an($('.compr', c) || $$('.cae', c).pop());
      return { idea, html: sale(c).replace(/§anuncio§/g, '<!--anuncio-->'), largo: t.titulo.length > 34 };
    },
    async examenes() { await cargar('resueltos', 'figuras', 'graficos', 'formulas', 'escenas', 'mapas'); await MATES.datos(); for (const m of N.conExamen) if (!esMates(m)) await MATES.datos(m); return Object.fromEntries(N.conExamen.map(s => [s, MATES.EX[s].map(e => ({ key: e.key, y: e.y, c: e.c, n: e.probs.length, ops: e.opts }))])); },
    async examen(s, key) {
      const e = MATES.EX[s].find(x => x.key === key), mt = esMates(s), D = [], lam = d => { D.push(d); return `<div class="lamina"><div class="marco"><div class="esc-d" data-n="${D.length - 1}"></div></div></div>`; }, NOM = { alg: 'Álgebra', geo: 'Geometría', ana: 'Análisis', prob: 'Probabilidad', est: 'Estadística' }, c = document.createElement('div'), P = p => String(p.p || 2.5).replace('.', ','), tit = (x, p) => esc(mt ? x.tema.split(' / ')[0].replace(/^./, l => l.toUpperCase()) : p.tit.replace(/\*/g, '')), ROT = { idea: '<b class="rt">Por dónde empezar</b> ', ojo: '<b class="rt">Errores frecuentes</b>' };
      c.innerHTML = (e.el ? `<p>Se elegían ${e.el === 4 ? 'cuatro' : 'cinco'} preguntas cualesquiera de estas ${e.probs.length === 8 ? 'ocho' : 'diez'}.</p>` : mt && e.y === 2025 && s === 'mat' ? '<p>Se elegía una pregunta de cada bloque: Álgebra, Análisis, Geometría y Probabilidad.</p>' : '') + e.probs.map((p, i) => {
        const k = MATES.gk(p), x = EXPL[k], L = SOL.lineas(x), F = window.FIGURAS && FIGURAS[k];
        const pasos = L.map(l => `${l.cab ? `<li class="ap">${l.cab}</li>` : ''}<li class="${l.k}">${ROT[l.k] || ''}${l.h}</li>`).join(''), prev = e.probs[i - 1];
        return `${mt && e.opts.length > 1 && p.o && (!prev || prev.o !== p.o) ? `<h2 class="opcion">Opción ${esc(p.o)}</h2>` : ''}${i === 2 || i === 5 ? '§anuncio§' : ''}<article class="prob" id="p${i + 1}"><header class="hcab"><h3>${mt ? p.q || i + 1 : p.n}. ${tit(x, p)}</h3><span>${NOM[p.b] || esc(p.b)}, ${P(p)} ${P(p) === '1' ? 'punto' : 'puntos'}</span></header><div class="enu-p">${ENUN[k]}</div>${(window.ENUNESC || {})[k] ? lam(ENUNESC[k]) : ''}<details class="solu"><summary>Solución paso a paso</summary><div class="sol-e${F || x.esc ? ' con' : ''}"><ol class="pasos-e">${pasos}</ol>${F ? `<div class="figs">${F.map(f => `<div class="fig">${SOL.figura(f)}</div>`).join('')}</div>` : x.esc ? `<div class="figs">${lam(x.esc)}</div>` : ''}</div>${(x.teoria || []).length ? `<p class="repasa">Para repasarlo: ${x.teoria.map(t => tema(s, t)).filter(Boolean).map(t => `<a href="#/m/${s}/${t.id}/apuntes">${esc(t.titulo)}</a>`).join(', ')}</p>` : ''}</details></article>`;
      }).join('');
      const ho = $('#app'); ho.innerHTML = '<div class="m"><article class="tema"><div class="bloq solo"></div></article></div>'; $('.bloq', ho).append(c); $$('details', c).forEach(d => { d.open = true; }); ho.style.setProperty('--k', PIEZAS.color(s)); if (D.length) await document.fonts.ready; $$('.esc-d', c).forEach(d => { ESC.monta(d, D[+d.dataset.n], s).fijo(99); if (d.classList.contains('esc-mal') || $('.esc-mal', d)) throw new Error('dibujo roto: ' + D[+d.dataset.n].slice(0, 60)); }); if (D.length) await new Promise(r => setTimeout(r, 60)); $$('details', c).forEach(d => { d.open = false; }); N.formulas(c); $$('.no', c).forEach(g => g.classList.remove('no')); limpia(c); return { html: sale(c).replace(/§anuncio§/g, '<!--anuncio-->'), temas: e.probs.map(p => mt ? EXPL[MATES.gk(p)].tema.split(' / ')[0].replace(/\$/g, '') : p.tit.replace(/\*/g, '')) };
    },
  };
};

// los recortes de los gráficos llevan un id al azar: aquí se numeran, para que rehacer una página no la cambie si no ha cambiado nada
const fijos = h => { const N = new Map(); for (const [, id] of h.matchAll(/url\((?:&quot;|")?#([\w-]+)/g)) if (!N.has(id)) N.set(id, `u${N.size + 1}`); return N.size ? h.replace(/( id="|url\((?:&quot;|")?#)([\w-]+)/g, (z, a, id) => N.has(id) ? a + N.get(id) : z) : h; };
const pon = (ruta, h) => { h = fijos(h); const f = join(R, ruta); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, h); };
const corta = (s, n = 155) => { s = s.replace(/\s+/g, ' ').trim(); return s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:.]$/, '') + '…'; };
const LENG = { catalan: 'ca', valenciano: 'ca-valencia', gallego: 'gl' };
await abre(); const MS = await eva('PAGS.lista()'), fallos = []; let n = 0, t0 = Date.now();
const soloEx = pide.length === 1 && pide[0] === 'examenes', quiere = m => !soloEx && (!pide.length || pide.includes(m));
const clave = m => `--k:${m.color}`;

for (const M of MS) if (quiere(M.m)) {
  for (let i = 0; i < M.temas.length; i++) {
    const t = M.temas[i], ruta = `apuntes/${M.carpeta}/${t.id}.html`, an = M.temas[i - 1], sig = M.temas[i + 1];
    try {
      if (n && n % 60 === 0) await abre(); // de vez en cuando se empieza de cero, para que la memoria no crezca
      const x = await eva(`PAGS.leccion(${JSON.stringify(M.m)}, ${JSON.stringify(t.id)})`), app = `#/m/${M.m}/${t.id}`;
      const cuerpo = `<article class="tema" style="${clave(M)}"><h1${x.largo ? ' class="largo"' : ''}>${esc(t.titulo)}</h1><p class="idea">${esc(x.idea)}</p><div class="fila"><a class="btn" href="../../index.html${app}">Verlo con dibujos animados</a><a class="enlace" href="../../index.html${app}/prueba">Hacer la prueba</a></div>${x.html}<nav class="sigue" aria-label="Otras lecciones">${an ? `<a href="${an.id}.html"><small>Anterior</small>${esc(an.titulo)}</a>` : '<span></span>'}${sig ? `<a href="${sig.id}.html"><small>Siguiente</small>${esc(sig.titulo)}</a>` : `<a href="index.html"><small>Fin</small>Todas las lecciones</a>`}</nav></article>`;
      pon(ruta, pagina({ ruta, titulo: `${t.titulo} | ${M.corto}, PAU`, corto: t.titulo, desc: corta(`${x.idea} Apuntes de ${M.nombre} con dibujos, ejemplos y ejercicios resueltos.`), migas: [['Apuntes', 'apuntes/index.html'], [M.nombre, `apuntes/${M.carpeta}/index.html`]], tipo: 'leccion', materia: M.nombre, lengua: LENG[M.m], app, anuncios: true }, cuerpo)); n++;
    } catch (e) { fallos.push(`${M.m}/${t.id}: ${String(e.message).split('\n')[0]}`); await abre(); }
  }
  console.log(`${M.nombre}: ${M.temas.length} lecciones, ${Math.round((Date.now() - t0) / 1000)} s`);
}
// índices de los apuntes
const ideas = await eva('N.cargar("ideas").then(() => window.IDEAS || {})');
for (const M of MS) {
  const ruta = `apuntes/${M.carpeta}/index.html`, B = [...new Set(M.temas.map(t => t.bloque))], idea = id => { const x = ideas[M.m]; return (x && (x[id] || '')) || ''; };
  pon(ruta, pagina({ ruta, titulo: `Apuntes de ${M.nombre} para la PAU`, corto: M.nombre, desc: `${M.temas.length} lecciones de ${M.nombre} de 2.º de Bachillerato: explicación a fondo, dibujos, ejemplos y ejercicios resueltos. Gratis y sin registro.`, migas: [['Apuntes', 'apuntes/index.html']], tipo: 'indice', materia: M.nombre, app: `#/m/${M.m}` },
    `<div class="cabi" style="${clave(M)}"><div><h1>${esc(M.nombre)}</h1><p class="entra">${M.temas.length} lecciones cortas, con dibujos, ejemplos y ejercicios resueltos.</p><div class="fila"><a class="btn" href="../../index.html#/m/${M.m}">Estudiarla</a><a class="enlace" href="../../index.html#/examenes/${M.m}">Exámenes</a></div></div><div class="cabi-p" aria-hidden="true">${M.pieza}</div></div>
${B.map(b => `<section class="bl"><h2>${esc(b)}</h2><ol>${M.temas.filter(t => t.bloque === b).map(t => `<li><a href="${t.id}.html">${esc(t.titulo)}</a>${idea(t.id) ? `<p>${esc(String(idea(t.id)).replace(/\*|\$/g, ''))}</p>` : ''}</li>`).join('')}</ol></section>`).join('\n')}`));
}
const GR = [...new Set(MS.map(m => m.grupo))];
pon('apuntes/index.html', pagina({ ruta: 'apuntes/index.html', titulo: 'Apuntes de todas las materias de la PAU', corto: 'Apuntes', desc: `${MS.reduce((a, m) => a + m.temas.length, 0)} lecciones de las ${MS.length} materias de 2.º de Bachillerato: explicación, dibujos, ejemplos y ejercicios resueltos. Gratis y sin registro.`, tipo: 'indice' },
  `<h1>Apuntes</h1><p class="entra">Las ${MS.length} materias de la PAU, lección a lección. Se leen aquí mismo.</p>
${GR.map(g => `<section class="bl mats"><h2>${esc(g)}</h2><ul>${MS.filter(m => m.grupo === g).map(m => `<li style="${clave(m)}"><a href="${m.carpeta}/index.html"><span aria-hidden="true">${m.pieza}</span><b>${esc(m.nombre)}</b><small>${m.temas.length} lecciones</small></a></li>`).join('')}</ul></section>`).join('\n')}`));

// exámenes de Matemáticas resueltos
const EX = await eva('PAGS.examenes()'), DE = Object.keys(EX), por = q => Object.fromEntries(MS.map(m => [m.m, m[q]])), CA = { ...por('carpeta'), mat: 'matematicas-ii', cs: 'matematicas-ccss' }, NO = { ...por('nombre'), mat: 'Matemáticas II', cs: 'Matemáticas Aplicadas a las Ciencias Sociales II' }, COR = { ...por('corto'), mat: 'Matemáticas II', cs: 'Matemáticas CCSS' }, QU = s => s === 'mat' || s === 'cs' ? 'problemas' : 'preguntas', AS = s => QU(s) === 'problemas' ? 'resueltos' : 'resueltas';
const rutaEx = (s, e) => `resueltos/${CA[s]}/${e.y}-${llano(e.c)}.html`;
if (!pide.length || pide.includes('examenes')) for (const s of DE.filter(s => !pide.includes('otras') || QU(s) === 'preguntas')) for (let i = 0; i < EX[s].length; i++) {
  const e = EX[s][i], ruta = rutaEx(s, e), sig = EX[s][i + 1], an = EX[s][i - 1], app = `#/${s}/examen/${encodeURIComponent(e.key)}`, nom = `${e.c} ${e.y}`;
  try {
    const x = await eva(`PAGS.examen(${JSON.stringify(s)}, ${JSON.stringify(e.key)})`);
    pon(ruta, pagina({ ruta, titulo: `Examen resuelto de ${COR[s]}, Madrid, ${nom}`, corto: `${NO[s]}, Madrid, ${nom}`, desc: corta(`${QU(s) === 'problemas' ? 'Los' : 'Las'} ${e.n} ${QU(s)} del examen de ${NO[s]} de Madrid (${nom}), con el enunciado oficial y la solución paso a paso: ${x.temas.slice(0, 4).join('; ')}.`), migas: [['Exámenes resueltos', 'resueltos/index.html'], [NO[s], `resueltos/${CA[s]}/index.html`]], tipo: 'examen', materia: NO[s], app, anuncios: true, preguntas: QU(s) === 'preguntas' },
      `<div class="exr" style="${clave(MS.find(m => m.m === s))}"><h1>${esc(nom)}</h1><p class="entra">${esc(NO[s])}, Comunidad de Madrid. ${e.n} ${QU(s)} con el enunciado oficial y una solución propia, paso a paso.</p><div class="fila"><a class="btn" href="../../index.html${app}">Hacerlo con reloj</a><a class="enlace" href="index.html">Otros años</a></div>${x.html}<nav class="sigue" aria-label="Otros exámenes">${an ? `<a href="${rutaEx(s, an).split('/').pop()}"><small>Más nuevo</small>${esc(an.c)} ${an.y}</a>` : '<span></span>'}${sig ? `<a href="${rutaEx(s, sig).split('/').pop()}"><small>Más antiguo</small>${esc(sig.c)} ${sig.y}</a>` : '<span></span>'}</nav></div>`)); n++;
  } catch (e2) { fallos.push(`${s} ${e.key}: ${String(e2.message).split('\n')[0]}`); }
}
for (const s of DE) { const ruta = `resueltos/${CA[s]}/index.html`, Y = [...new Set(EX[s].map(e => e.y))], tot = EX[s].reduce((a, e) => a + e.n, 0);
  pon(ruta, pagina({ ruta, titulo: `Exámenes de ${COR[s]} de Madrid resueltos, ${Y.length > 1 ? `de ${Y.at(-1)} a ${Y[0]}` : Y[0]}`, corto: NO[s], desc: `${EX[s].length} exámenes de selectividad de ${NO[s]} de Madrid, con ${tot} ${QU(s)} ${AS(s)} paso a paso. Gratis y sin registro.`, migas: [['Exámenes resueltos', 'resueltos/index.html']], tipo: 'indice', materia: NO[s], app: `#/examenes/${s}` },
    `<h1>${esc(NO[s])}</h1><p class="entra">${EX[s].length === 1 ? 'Un examen' : `${EX[s].length} exámenes`} de Madrid, ${tot} ${QU(s)} ${AS(s)} paso a paso.</p><div class="anios">${Y.map(y => `<section><h2>${y}</h2><ul>${EX[s].filter(e => e.y === y).map(e => `<li><a href="${rutaEx(s, e).split('/').pop()}">${esc(e.c)}</a></li>`).join('')}</ul></section>`).join('')}</div>`)); }
pon('resueltos/index.html', pagina({ ruta: 'resueltos/index.html', titulo: 'Exámenes de la PAU resueltos paso a paso', corto: 'Exámenes resueltos', desc: `Exámenes de Madrid de ${DE.length} materias con el enunciado oficial y la solución paso a paso. Los de Matemáticas, desde 2000.`, tipo: 'indice' },
  `<h1>Exámenes resueltos</h1><p class="entra">${DE.length} materias de Madrid, con cada paso explicado. Las dos Matemáticas, desde 2000.</p><section class="bl mats dosm"><ul>${DE.map(s => { const M = MS.find(x => x.m === s); return `<li style="${clave(M)}"><a href="${CA[s]}/index.html"><span aria-hidden="true">${M.pieza}</span><b>${esc(NO[s])}</b><small>${EX[s].length} ${EX[s].length === 1 ? 'examen' : 'exámenes'}</small></a></li>`; }).join('')}</ul></section><p class="entra">Del resto de materias y comunidades están los enunciados y los criterios oficiales: <a href="../index.html#/examenes">todos los exámenes</a>.</p>`));

console.log(`${n} páginas en ${Math.round((Date.now() - t0) / 1000)} s`); if (fallos.length) console.log('FALLOS\n' + fallos.join('\n'));
ws.close(); cierra(); setTimeout(() => { try { rmSync(perfil, { recursive: true, force: true }); } catch { /* Chrome aún cerrando */ } process.exit(fallos.length ? 1 : 0); }, 800);
