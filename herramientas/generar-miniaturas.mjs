// Saca a data/labs/ el dibujo de cada laboratorio tal como empieza, en claro y en oscuro (<nombre>.webp y <nombre>-oscuro.webp), para la lista de #/laboratorio.
// Uso, con la web servida y un Chrome abierto con --remote-debugging-port:
//   node herramientas/generar-miniaturas.mjs http://127.0.0.1:8911/ 9222 [nombre de laboratorio...]
// Se repite si se añade un laboratorio o cambia su dibujo.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const [, , web, puerto, ...solo] = process.argv, raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), sale = path.join(raiz, 'data/labs'); fs.mkdirSync(sale, { recursive: true });
const ws = new WebSocket((await (await fetch(`http://127.0.0.1:${puerto}/json/version`)).json()).webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let id = 0; const esp = new Map(); ws.onmessage = e => { const m = JSON.parse(e.data), p = m.id && esp.get(m.id); if (p) { esp.delete(m.id); m.error ? p[1](new Error(m.error.message)) : p[0](m.result); } };
const cdp = (method, params = {}, sessionId) => new Promise((a, b) => { esp.set(++id, [a, b]); ws.send(JSON.stringify({ id, method, params, sessionId })); }), espera = ms => new Promise(r => setTimeout(r, ms));
const AN = 470, AL = 320, COL = 4, TANDA = 20;   // por debajo de 480 px el dibujo va en su versión estrecha, con la letra más grande
async function saca(tema) {
  const { browserContextId } = await cdp('Target.createBrowserContext'), { targetId } = await cdp('Target.createTarget', { url: 'about:blank', browserContextId, newWindow: true }), { sessionId: s } = await cdp('Target.attachToTarget', { targetId, flatten: true });
  const J = async x => { const r = await cdp('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }, s); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  await cdp('Page.enable', {}, s); await cdp('Emulation.setDeviceMetricsOverride', { width: COL * (AN + 30), height: 2400, deviceScaleFactor: 1, mobile: false }, s);
  await cdp('Page.addScriptToEvaluateOnNewDocument', { source: `localStorage.setItem('sm:ajustes',JSON.stringify({materias:['mat'],tema:'${tema}'}))` }, s);
  await cdp('Page.navigate', { url: web + '#/laboratorio' }, s); for (let i = 0; i < 200 && !await J(`document.readyState==='complete'&&!!document.querySelector('.lab .lab-d svg')`).catch(() => 0); i++) await espera(60);
  const T = (await J('Object.keys(LABS)')).filter(k => !solo.length || solo.includes(k)); let peso = 0;
  await J(`N.cargar(...new Set(Object.values(LABS).map(x=>'lab-'+x[0]))).then(()=>document.fonts.ready).then(()=>1)`);
  for (let i = 0; i < T.length; i += TANDA) {
    // solo el dibujo: sin retos, mandos ni marco
    const R = await J(`(async()=>{const L=${JSON.stringify(T.slice(i, i + TANDA))};document.body.innerHTML='<div id="mini" style="display:grid;grid-template-columns:repeat(${COL},${AN}px);gap:30px;align-items:start">'+L.map(k=>'<div style="--k:'+PIEZAS.color(LABS[k][2])+'"><div class="widget lab" style="margin:0;border:0;border-radius:0;width:${AN}px" data-w="'+k+'"></div></div>').join('')+'</div><style>#mini .lab-c,#mini .ctrl{position:absolute;visibility:hidden}</style>';scrollTo(0,0);await N.montar(document.querySelector('#mini'));await new Promise(r=>setTimeout(r,900));return L.map(k=>{const r=document.querySelector('#mini [data-w="'+k+'"] .lab-d').getBoundingClientRect();return [k,r.left,r.top,r.width,r.height]})})()`);
    for (const [k, x, y, w, h] of R) { if (w < 300 || h < 100) { console.log('sin dibujo', k, w, h); continue; } const a = Math.min(h, AL + 60), { data } = await cdp('Page.captureScreenshot', { format: 'webp', quality: 80, clip: { x, y, width: w, height: a, scale: 1 } }, s), B = Buffer.from(data, 'base64'); peso += B.length; fs.writeFileSync(path.join(sale, `${k}${tema === 'oscuro' ? '-oscuro' : ''}.webp`), B); }
  }
  await cdp('Target.disposeBrowserContext', { browserContextId }); return `${tema}: ${T.length} laboratorios, ${Math.round(peso / 1024)} KB`;
}
console.log((await Promise.all(['claro', 'oscuro'].map(saca))).join('\n')); process.exit(0);
