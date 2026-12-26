// Qué dibujos sirven para «Tócalo en el dibujo» (js/sesion.js): los que llevan al menos tres rótulos que el apartado nombra en su texto.
//   node herramientas/generar-senala.mjs <web servida> <puerto de un Chrome con --remote-debugging-port> [-v]
// Escribe data/senala.js: por lección, [apartado, rótulos que se tapan, los que se preguntan]. Con -v enseña la lista entera, para leerla.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), A = process.argv.slice(2).filter(a => a[0] !== '-'), V = process.argv.includes('-v'), [WEB = 'http://127.0.0.1:8931/', P = '9377'] = A, D = t => new Promise(r => setTimeout(r, t));
// apartados que no se preguntan: sus rótulos no son partes del dibujo o hay dos respuestas buenas («materia/lección/apartado»)
const lista = path.join(R, 'herramientas/senala-fuera.json'), FUERA = fs.existsSync(lista) ? JSON.parse(fs.readFileSync(lista, 'utf8')) : [];
const ws = new WebSocket((await (await fetch(`http://127.0.0.1:${P}/json/version`)).json()).webSocketDebuggerUrl); await new Promise(r => ws.onopen = r); let id = 0; const esp = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data), p = m.id && esp.get(m.id); if (p) { esp.delete(m.id); m.error ? p[1](new Error(JSON.stringify(m.error))) : p[0](m.result); } };
const S = (method, params = {}, sessionId) => new Promise((a, b) => { const i = ++id; esp.set(i, [a, b]); ws.send(JSON.stringify({ id: i, method, params, sessionId })); setTimeout(() => esp.delete(i) && b(new Error('tarda ' + method)), 170000); });

// se ejecuta dentro de la página
async function enPagina(ms) {
  const O = {}, $$ = N.$$, n = s => N.norm(String(s)).replace(/\s+/g, ' ').trim(), raiz = s => n(s).replace(/(es|s)$/, '');
  const VALE = /^(dib|obra|atlas|celula|corte|cielo|orquesta|templo|planta|nave|boveda|fonador|cuerpo|teatro|sala|esfera|rostro|torre|caverna|tierra|tectonica|isometria|diedro|axo|graf|traza)\b/;
  await N.cargar('estudio', 'escenas', 'mapas', 'fondo-mates', 'mates'); await document.fonts.ready;
  const D = document.createElement('div'); D.className = 'esc-d'; D.style.cssText = 'width:620px;height:430px;position:relative;grid-area:auto'; document.querySelector('#app').innerHTML = ''; document.querySelector('#app').append(D);
  for (const m of ms) {
    if (!N.esMates(m)) await N.cargar('temas-' + m, 'fondo-' + m); D.style.setProperty('--k', PIEZAS.color(m));
    for (const t of N.temasDe(m)) {
      const X = SESION.contenido(m, t.id), ya = new Set((X.juegos || []).filter(j => j.k === 'nombra').map(j => j.e)), L = [];
      X.secciones.forEach((s, si) => {
        if (!s.esc || ya.has(s.esc) || (s.pre || []).length || !VALE.test(s.esc)) return;
        let z; try { D.innerHTML = ''; z = ESC.monta(D, s.esc, m); z.foto(z.K - 1); } catch (e) { return; } if (!z.z || !z.z.d) return;
        const caja = document.createElement('div'); caja.innerHTML = s.html; const negras = new Set($$('b,strong', caja).map(b => raiz(b.textContent.replace(/[.:,]$/, ''))));
        const tp = n(caja.textContent), tx = n(caja.textContent + ' ' + APUNTES.fondo(m, t.id, s.titulo).replace(/<[^>]+>/g, ' '));
        const E = [...z.z.d.children].filter(x => x.classList.contains('lt') && !x.classList.contains('nota') && +getComputedStyle(x).opacity > .1), T = E.map(x => x.textContent.trim()), en = {}; E.forEach((x, i) => { const r = x.getBoundingClientRect(); en[T[i]] = [r.left + r.width / 2, r.top + r.height / 2]; });
        const suelto = (x, L) => L.every(y => y === x || Math.abs(en[x][0] - en[y][0]) > 90 || Math.abs(en[x][1] - en[y][1]) > 46); // dos rótulos de la misma cosa, uno debajo del otro, no son dos preguntas
        const G = [...new Set(T)].filter(x => x.length > 2 && x.length < 27 && /^[A-ZÁÉÍÓÚÑa-záéíóúñü«¿ ,.'’-]+$/.test(x) && !/(^| )(con|de|del|la|el|los|las|un|una|y|o|en|a|que|por|al|se|no|es|su)$/.test(n(x)) && T.filter(y => n(y) === n(x)).length === 1);
        z.quita(); if (G.length < 3) return; const Q = [...new Set([...G.filter(x => negras.has(raiz(x))), ...G.filter(x => tp.includes(raiz(x)))])].reduce((a, x) => suelto(x, a) ? [...a, x] : a, []).slice(0, 4); if (!Q.length) return;
        const h = [...new Set([...Q, ...G.filter(x => tx.includes(raiz(x))), ...G])].reduce((a, x) => a.length < Math.max(Q.length, Q.length < 3 ? 4 : 0) && suelto(x, a) ? [...a, x] : a, []); // con tres nombres propios del apartado, lo demás se queda a la vista como pista
        if (h.length > 2) L.push([si, h, Q, s.titulo, Q.length * 10 + G.length]);
      });
      if (L.length) O[m + '/' + t.id] = L;
    }
  }
  return O;
}
async function busca(ms) {
  const bc = (await S('Target.createBrowserContext')).browserContextId, { targetId } = await S('Target.createTarget', { url: 'about:blank', browserContextId: bc, newWindow: true }), s = (await S('Target.attachToTarget', { targetId, flatten: true })).sessionId;
  for (const d of ['Page', 'Runtime']) await S(d + '.enable', {}, s); await S('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false }, s); await S('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }, s);
  const J = async x => { const r = await S('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }, s); if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception?.description || 'error').slice(0, 300)); return r.result.value; };
  await S('Page.navigate', { url: `${WEB}#/pau` }, s); for (let j = 0; j < 100 && !(await J(`document.readyState==='complete'&&!!window.APP&&!!document.querySelector('#app h1')`).catch(() => false)); j++) await D(50);
  const r = await J(`(${enPagina})(${JSON.stringify(ms)})`); await S('Target.disposeBrowserContext', { browserContextId: bc }).catch(() => { }); return r;
}
const M = fs.readdirSync(path.join(R, 'js/temas')).map(f => f.replace('.js', '')).concat('mat', 'cs'), G = [0, 1, 2].map(k => M.filter((_, i) => i % 3 === k)), O = Object.assign({}, ...await Promise.all(G.map(busca))), F = {}; let n = 0;
for (const k of Object.keys(O).sort()) {
  const [m, t] = k.split('/'), L = O[k].filter(x => !FUERA.includes(`${k}/${x[0]}`)).sort((a, b) => b[4] - a[4]).slice(0, 2).sort((a, b) => a[0] - b[0]); if (!L.length) continue;
  (F[m] = F[m] || {})[t] = L.map(x => x.slice(0, 3)); n += L.length; if (V) L.forEach(x => console.log(`${k}/${x[0]} «${x[3]}» ${x[2].join(', ')} | ${x[1].filter(y => !x[2].includes(y)).join(', ')}`));
}
fs.writeFileSync(path.join(R, 'data/senala.js'), `/* Dibujos en los que se pide tocar una parte: por lección, [apartado, rótulos que se tapan, los que se preguntan]. Se genera con herramientas/generar-senala.mjs. */\nwindow.SENALA = ${JSON.stringify(F)};\n`);
console.log(`${n} dibujos en ${Object.values(F).reduce((a, x) => a + Object.keys(x).length, 0)} lecciones`); ws.close(); process.exit(0);
