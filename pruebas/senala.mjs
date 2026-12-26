// node pruebas/senala.mjs <web servida> <puerto de un Chrome con --remote-debugging-port> [expresión sobre «materia/lección»] [ancho] [carpeta para las fotos]
// «¿Dónde va en el dibujo?» de Míralo: abre cada lección que lo lleva (data/senala.js), falla una vez, acierta después y comprueba que hay huecos de sobra, que no se pisan ni se salen, y que el dibujo queda entero al acabar.
// Prueba también que tocar el dibujo hace avanzar la explicación.
import fs from 'node:fs'; import path from 'node:path';
const [,, WEB = 'http://127.0.0.1:8931/', P = '9377', EX = '', AN = '1280', FO = ''] = process.argv, W = +AN, D = t => new Promise(r => setTimeout(r, t));
const ws = new WebSocket((await (await fetch(`http://127.0.0.1:${P}/json/version`)).json()).webSocketDebuggerUrl); await new Promise(r => ws.onopen = r); let id = 0; const esp = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data), p = m.id && esp.get(m.id); if (p) { esp.delete(m.id); m.error ? p[1](new Error(JSON.stringify(m.error))) : p[0](m.result); } };
const S = (method, params = {}, sessionId) => new Promise((a, b) => { const i = ++id; esp.set(i, [a, b]); ws.send(JSON.stringify({ id: i, method, params, sessionId })); setTimeout(() => esp.delete(i) && b(new Error('tarda ' + method)), 60000); });
const w = {}; new Function('window', fs.readFileSync(new URL('../data/senala.js', import.meta.url), 'utf8'))(w); const T = Object.entries(w.SENALA).flatMap(([m, o]) => Object.keys(o).map(t => [m, t, o[t]])).filter(([m, t]) => new RegExp(EX).test(`${m}/${t}`)); let q = 0, hechas = 0; const mal = []; if (FO) fs.mkdirSync(FO, { recursive: true });
async function pesta() {
  const bc = (await S('Target.createBrowserContext')).browserContextId, { targetId } = await S('Target.createTarget', { url: 'about:blank', browserContextId: bc, newWindow: true }), s = (await S('Target.attachToTarget', { targetId, flatten: true })).sessionId;
  for (const d of ['Page', 'Runtime']) await S(d + '.enable', {}, s); await S('Emulation.setDeviceMetricsOverride', { width: W, height: W < 700 ? 844 : 860, deviceScaleFactor: 1, mobile: W < 700 }, s); await S('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }, s);
  const J = async x => { const r = await S('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }, s); if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception?.description || 'error').slice(0, 260)); return r.result.value; };
  const hasta = async (x, t = 12000) => { const f = Date.now() + t; while (Date.now() < f) { if (await J(x).catch(() => 0)) return true; await D(40); } return false; };
  await S('Page.navigate', { url: `${WEB}#/pau` }, s); await hasta(`document.readyState==='complete'&&!!window.APP&&!!document.querySelector('#app h1')`);
  for (let i; (i = q++) < T.length;) {
    const [m, t, L] = T[i], no = x => mal.push(`${m}/${t}: ${x}`);
    try {
      await J(`location.hash='#/m/${m}/${t}'`); if (!await hasta(`document.querySelector('.ses[data-m="${m}"]:not(.espera) .man ol')&&location.hash==='#/m/${m}/${t}'&&!document.querySelector('.ses').dataset.vista_`)) { no('no abre'); continue; }
      await J(`document.querySelector('.ses').dataset.vista_='${m}/${t}'`); const n = await J(`[...document.querySelectorAll('.man ol button')].filter(b=>/¿Dónde va/.test(b.ariaLabel)).length`); if (n !== L.length) no(`salen ${n} dibujos de ${L.length}`);
      for (let k = 0; k < n; k++) {
        await J(`[...document.querySelectorAll('.man ol button')].filter(b=>/¿Dónde va/.test(b.ariaLabel))[${k}].click()`); await D(90); if (!await hasta(`document.querySelectorAll('.esc-m>.esc-d .hn').length>2`, 700)) { await J(`document.querySelector('.man [data-an]').click()`); await D(400); await J(`[...document.querySelectorAll('.man ol button')].filter(b=>/¿Dónde va/.test(b.ariaLabel))[${k}].click()`); await D(120); } // un mapa puede tardar en llegar if (FO) { const c = await J(`(()=>{const r=document.querySelector('.esc-m>.esc-d').getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height}})()`), f = await S('Page.captureScreenshot', { format: 'jpeg', quality: 72, clip: { ...c, scale: 420 / c.width } }, s); fs.writeFileSync(path.join(FO, `${m}~${t}~${L[k][0]}.jpg`), Buffer.from(f.data, 'base64')); }
        const r = await J(`(async()=>{const F=[],$=N.$,$$=N.$$,E=${JSON.stringify(L[k])},D=$('.esc-m>.esc-d'),pausa=t=>new Promise(r=>setTimeout(r,t)),H=()=>$$('.hn',D),d=D.getBoundingClientRect(),R=H().map(b=>b.getBoundingClientRect());if(H().length<3){F.push('solo '+H().length+' huecos en '+E[0]);return F}
          R.forEach((a,i)=>{if(a.left<d.left-3||a.right>d.right+3||a.top<d.top-3||a.bottom>d.bottom+3)F.push('un hueco se sale en '+E[0]);R.forEach((b,j)=>{if(j>i&&Math.min(a.right,b.right)-Math.max(a.left,b.left)>4&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>4)F.push('dos huecos se pisan en '+E[0])})});
          for(let v=0;v<2;v++){const p=$('.toca .rot');if(!p)break;const x=E[1].findIndex(y=>N.norm(y)===N.norm(p.textContent)),b=H().find(z=>+z.dataset.n===x),o=H().find(z=>+z.dataset.n!==x);if(!b){F.push('no está el hueco de «'+p.textContent+'»');break}if(!v&&o){o.click();if(!$('.toca .dice.no'))F.push('el fallo no se dice en '+E[0])}b.click();await pausa(30)}
          if($('.toca .rot'))F.push('no se acaba en '+E[0]);if(H().length)F.push('quedan huecos en '+E[0]);if([...D.querySelectorAll('.lt')].some(x=>x.style.visibility==='hidden'&&+getComputedStyle(x).opacity>.1&&E[1].some(y=>N.norm(y)===N.norm(x.textContent.trim()))))F.push('quedan rótulos escondidos en '+E[0]);if($('.toca')&&$('.toca').scrollWidth>$('.toca').clientWidth+1)F.push('la ficha no cabe en '+E[0]);return F})()`); r.forEach(no);
      }
      // tocar el dibujo, en un apartado con más de una frase, pasa a la siguiente
      const r = await J(`(async()=>{const $=N.$,$$=N.$$,o=$$('.man ol button'),i=o.findIndex((b,i)=>i&&!/¿Dónde va|Pregunta/.test(b.ariaLabel));if(i<0)return'';o[i].click();await new Promise(r=>setTimeout(r,250));const a=()=>$$('.guion [data-b]:not(.no):not([hidden])').length+'|'+$('.esc-t h2').textContent,x=a();if($$('.guion [data-b]:not([hidden])').length<2)return'';const D=$('.esc-m>.esc-d');D.dispatchEvent(new MouseEvent('click',{bubbles:true}));for(let i=0;i<20&&a()===x;i++)await new Promise(r=>setTimeout(r,60));return a()===x?'tocar el dibujo no avanza':''})()`); if (r) no(r); hechas++;
    } catch (e) { no(String(e.message).slice(0, 200)); }
  }
  await S('Target.disposeBrowserContext', { browserContextId: bc }).catch(() => { });
}
const t0 = Date.now(); await Promise.all([pesta(), pesta(), pesta()]); [...new Set(mal)].forEach(x => console.log(x));
console.log(`${hechas} lecciones de ${T.length}, a ${W} px en ${Math.round((Date.now() - t0) / 1000)} s; ${mal.length} avisos`); console.log(mal.length ? 'HAY FALLOS' : 'BIEN'); ws.close(); process.exit(mal.length ? 1 : 0);
