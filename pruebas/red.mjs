// node pruebas/red.mjs <web servida> <puerto del Chrome>: corta una vez la descarga de cada archivo, como en un túnel, y comprueba que la web se recupera sola y la página se ve entera
const [,, WEB = 'http://127.0.0.1:8080/', PUERTO = '9378'] = process.argv, D = ms => new Promise(r => setTimeout(r, ms));
// dirección, qué tiene que acabar viéndose y los archivos que se cortan, uno en cada visita
const CASOS = [
  ['#/', `document.querySelector('#app h1')`, 'js/materias.js js/indice.js js/nucleo.js js/piezas.js js/app.js css/styles.css'],
  ['#/m/fisica/campo-gravitatorio', `document.querySelector('.esc-d')?.childElementCount`, 'js/temas/fisica.js js/sesion.js js/escenas.js js/juegos.js js/apuntes.js'],
  ['#/m/historia', `document.querySelector('#app h1')&&window.CAMINO`, 'js/camino.js data/senala.js js/iconos.js'],
  ['#/fisica/problema/26e.2B', `document.querySelector('[data-pr]')?.childElementCount`, 'js/pregunta.js js/pau.js js/resultado.js data/pau/fisica.js css/pregunta.css'],
  ['#/laboratorio/refraccion', `document.querySelector('[data-w]')?.childElementCount`, 'js/lab.js js/lab-apuestas.js js/lab-ciencias.js'],
  ['#/formulas/fisica', `document.querySelector('.katex')`, 'vendor/katex/katex.min.js js/formulas.js js/formulario.js data/formulas/fisica.js'],
];
const ws = new WebSocket((await (await fetch(`http://127.0.0.1:${PUERTO}/json/version`)).json()).webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; });
let id = 0; const esp = new Map(), oye = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { const p = esp.get(m.id); esp.delete(m.id); if (p) m.error ? p[1](new Error(m.error.message)) : p[0](m.result); } else if (oye.has(m.sessionId)) oye.get(m.sessionId)(m); };
const manda = (method, params = {}, sessionId) => new Promise((a, b) => { const i = ++id; esp.set(i, [a, b]); setTimeout(() => esp.delete(i) && b(new Error('sin respuesta: ' + method)), 20000); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
async function prueba([ruta, bien, corta]) {
  const c = (await manda('Target.createBrowserContext')).browserContextId; let cortados = 0;
  try {
    const { targetId } = await manda('Target.createTarget', { url: 'about:blank', browserContextId: c }), s = (await manda('Target.attachToTarget', { targetId, flatten: true })).sessionId;
    oye.set(s, m => { if (m.method === 'Fetch.requestPaused') manda(...(cortados++ ? ['Fetch.continueRequest', { requestId: m.params.requestId }] : ['Fetch.failRequest', { requestId: m.params.requestId, errorReason: 'ConnectionReset' }]), s).catch(() => { }); });
    await manda('Runtime.enable', {}, s); await manda('Page.enable', {}, s); await manda('Fetch.enable', { patterns: [{ urlPattern: '*/' + corta + '*' }] }, s);
    await manda('Page.navigate', { url: WEB + ruta }, s); let v = '';
    for (let t = 0; t < 90; t++) { await D(150); v = (await manda('Runtime.evaluate', { returnByValue: true, expression: `(()=>{const h=document.querySelector('#app h1');if(h&&/^No se ha podido/.test(h.textContent))return 'sale «No se ha podido cargar»';if(document.querySelector('.arranque'))return 'se queda en «Abriendo la web»';if(![...document.styleSheets].some(x=>/css\\/styles/.test(x.href)))return 'sin estilos';try{return (${bien})?'':'falta lo principal'}catch(x){return String(x)}})()` }, s).catch(x => ({ result: { value: String(x) } }))).result.value; if (cortados && v === '') break; }
    return cortados ? v : 'ese archivo no se pide aquí';
  } finally { await manda('Target.disposeBrowserContext', { browserContextId: c }).catch(() => { }); }
}
const L = CASOS.flatMap(([r, b, f]) => f.split(' ').map(x => [r, b, x])); let mal = 0, i = 0;
await Promise.all(Array.from({ length: 4 }, async () => { while (i < L.length) { const x = L[i++], v = await prueba(x).catch(e => String(e)); if (v) { mal++; console.log(`${x[0]} sin ${x[2]}: ${v}`); } } }));
console.log(`${L.length} cortes de red; ${mal ? mal + ' mal' : 'BIEN'}`); ws.close(); process.exit(mal ? 1 : 0);
