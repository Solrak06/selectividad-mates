/* Panel «Preguntar». Responde con cerebro.js (sin red). Si hay una IA conectada en Ajustes, las dudas de temario las redacta ella
   a partir de los mismos fragmentos; los cálculos, los exámenes y el plan se resuelven siempre aquí. */
(function () {
  'use strict';
  const { $, $$, esc, aj, cargar, temasDe, tema, ruta, tarjetasDe, store, hoy, misMaterias, formulas, fechaExamen, fechaLarga, esMates } = N;
  const caja = $('#asis'), fab = $('#fab'), log = $('.asis-c', caja), form = $('form', caja), q = $('#asis-q'), sel = $('[data-am]', caja), env = $('button', form);
  let m = '', t = '', ult = null, listo = null, ocupado = null, hist = [];
  const movil = () => innerWidth < 760, resto = $$('.barra,#app,.pie');

  sel.innerHTML = `<option value="">Todas</option>${MATERIAS.map(x => `<option value="${x.id}">${esc(x.corto)}</option>`).join('')}`; sel.onchange = () => { m = sel.value; t = ''; ult = null; if (!hist.length) saluda(); };
  const prepara = () => listo || (listo = cargar('calculo', 'pdfs', 'mates', 'cerebro', 'formulas').catch(e => { listo = null; throw e; }));

  function abre() { caja.hidden = false; fab.hidden = true; if (movil()) resto.forEach(x => { x.inert = true; }); if (!log.children.length) saluda(); if (matchMedia('(pointer:fine)').matches) q.focus(); else $('[data-ac]', caja).focus(); prepara().then(() => { if (!hist.length && !log.dataset.dicho) saluda(); }).catch(() => { }); }
  function cierra(foco = true) { if (caja.hidden) return; caja.hidden = true; fab.hidden = false; resto.forEach(x => { x.inert = false; }); if (foco) fab.focus(); }
  fab.onclick = abre; $('[data-ac]', caja).onclick = () => cierra(); document.addEventListener('keydown', e => { if (e.key === 'Escape' && !caja.hidden) cierra(); }); // en el documento: al borrar un botón pulsado, el foco se va del panel
  const sugiere = l => `<div class="sigue">${l.map(x => `<button data-q="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
  function saluda() { log.innerHTML = `<div class="el"><p>${m ? `Pregunta lo que quieras de ${esc(materia(m).corto)}.` : 'Pregunta una duda, pide un cálculo o busca un examen.'}</p></div>${window.CEREBRO ? sugiere(CEREBRO.ejemplos(m).slice(0, 4)) : ''}`; }
  log.addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (b) pregunta(b.dataset.q); });
  const baja = el => { const r = el.offsetTop - log.offsetTop - 12; log.scrollTo({ top: Math.min(r, log.scrollHeight), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };

  q.addEventListener('input', () => { q.style.height = 'auto'; q.style.height = Math.min(130, q.scrollHeight) + 'px'; });
  q.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });
  form.onsubmit = e => { e.preventDefault(); if (ocupado) { ocupado.abort(); return; } const v = q.value.trim(); if (!v) return; q.value = ''; q.style.height = 'auto'; pregunta(v); };

  /* ---------- una pregunta ---------- */
  async function pregunta(txt) {
    txt = String(txt).slice(0, 1500); log.dataset.dicho = 1; if (caja.hidden) abre(); if (!hist.length) log.innerHTML = ''; $$('.sigue', log).forEach(x => x.remove());
    const yo = document.createElement('p'); yo.className = 'yo'; yo.textContent = txt; const el = document.createElement('div'); el.className = 'el'; el.innerHTML = '<p class="pensando">Un momento</p>'; log.append(yo, el); baja(yo);
    let r; try {
      await prepara(); const n = CEREBRO.norm(txt), mq = CEREBRO.materiaEn(n) || m; if (/examen|modelo|enunciado|convocatoria/.test(n) && esMates(mq)) await MATES.datos(); if (/ (que|cual) .*nota|^nota/.test(n)) await cargar('calculo');
      const c = ult || { m, t }; r = CEREBRO.responde(txt, { m: c.m || m, t: c.t || t, ccaa: aj.comunidad, EX: MATES.EX });
    } catch (e) { console.error(e); el.innerHTML = '<p>No he podido cargar el temario. Recarga la página y prueba otra vez.</p>'; hist.push(['user', txt]); return; }
    if (r.plan) r = elPlan(); else if (r.dias) { const d = PLAN.entre(hoy(), fechaExamen()); r = { h: `<p>Quedan <b>${d} días</b> hasta el ${fechaLarga(fechaExamen())}${aj.fecha ? '' : ', una fecha orientativa que puedes cambiar en el plan'}.</p>`, fuentes: [{ t: 'Tu plan', u: '#/plan' }] }; }
    if (r.quiz) { hist.push(['user', txt], ['assistant', 'Preguntas de repaso']); return examina(el, r.quiz); }
    const d0 = r.doc && r.doc[0] && !r.nose ? r.doc[0].d : null; if (d0) ult = { m: d0.m, t: d0.t };
    if (aj.ia.tipo !== 'no' && (r.doc || r.nose)) { try { await conIA(txt, r, el); hist.push(['user', txt], ['assistant', el.textContent.slice(0, 1200)]); return; } catch (e) { if (e.name === 'AbortError') { hist.push(['user', txt]); return; } r = { ...r, aviso: e.message }; } }
    pinta(el, r); hist.push(['user', txt], ['assistant', CEREBRO.plano(r.h).slice(0, 1200)]); baja(yo);
  }
  const pieDe = r => (r.fuentes && r.fuentes.length ? `<p class="fuentes">${r.fuentes.map(f => `<a href="${esc(f.u)}">${esc(f.t)}</a>`).join('')}</p>` : '');
  function pinta(el, r) {
    el.innerHTML = `${r.h}${r.graf ? '<div class="graf" style="height:220px"><canvas role="img" aria-label="Gráfica de la función"></canvas></div>' : ''}${pieDe(r)}${r.aviso ? `<p class="small muted">${esc(r.aviso)} Te respondo con el temario.</p>` : ''}`;
    $$('[id]', el).forEach(x => x.removeAttribute('id')); $$('[data-w]', el).forEach(x => x.remove()); formulas(el); if (r.sigue && r.sigue.length) el.insertAdjacentHTML('afterend', sugiere(r.sigue.slice(0, 2))); if (r.graf) grafica($('.graf', el), r.graf).catch(e => { console.error(e); $('.graf', el).remove(); });
  }
  async function grafica(div, g) {
    await cargar('graficos'); if (!div.isConnected) return; const e = CALC.simp(CALC.lee(g.f)), f = x => { const y = CALC.val(e, { x }); return typeof y === 'number' ? y : NaN; }, Y = []; for (let i = 0; i <= 300; i++) { const y = f(g.a + (g.b - g.a) * i / 300); if (isFinite(y)) Y.push(y); } if (!Y.length) throw new Error('sin valores');
    Y.sort((a, b) => a - b); const k = p => Y[Math.min(Y.length - 1, Math.floor(p * Y.length))]; let a = k(0), b = k(1); const c = k(.12), d = k(.88); if (g.ys && g.ys.length > 1 && Math.max(...g.ys) - Math.min(...g.ys) > .01) { const s = Math.max(...g.ys) - Math.min(...g.ys); a = Math.max(a, Math.min(...g.ys) - s * .8); b = Math.min(b, Math.max(...g.ys) + s * .8); } else if (b - a > 6 * (d - c + 1)) { a = c; b = d; } a = Math.min(a, 0); b = Math.max(b, 0); const h = (b - a || 2) * .14;
    const p = new M.Plot($('canvas', div), { xmin: g.a, xmax: g.b, ymin: a - h, ymax: b + h, draw: P => { if (g.sa !== undefined) P.fillBetween(f, () => 0, g.sa, g.sb, M.alpha(P.c.ana, .3)); P.fn(f, P.c.ana, 2.5); } }); p.redraw();
  }
  function elPlan() {
    if (!aj.materias.length) return { h: '<p>Todavía no tienes plan. Elige tus materias y te lo ordeno hasta la PAU.</p>', fuentes: [{ t: 'Hacer mi plan', u: '#/preparar' }] };
    const h = APP.deHoy(); if (!h.S.length) return { h: '<p>Hoy no toca estudiar según tu plan.</p>', fuentes: [{ t: 'Tu plan', u: '#/plan' }] }; if (h.hecho) return { h: '<p>Ya has hecho todo lo de hoy.</p>', fuentes: [{ t: 'Tu plan', u: '#/plan' }] };
    return { h: `<p>Hoy te queda:</p><ul>${h.pend.map(s => `<li><a href="${APP.rutaSesion(s)}">${esc(APP.nombreSesion(s))}</a>${s.m ? `, ${esc(materia(s.m).corto)}` : ''}, ${s.min} min</li>`).join('')}</ul>`, fuentes: [{ t: 'Tu plan', u: '#/plan' }] };
  }

  /* ---------- preguntas de repaso dentro del chat ---------- */
  function examina(el, z) {
    const ms = z.m ? [z.m] : misMaterias(), L = ms.flatMap(x => (z.t ? [{ id: z.t }] : temasDe(x)).flatMap(y => tarjetasDe(x, y.id).map(c => ({ ...c, m: x, t: y.id })))).map(c => [Math.random(), c]).sort((a, b) => a[0] - b[0]).map(x => x[1]).slice(0, 5); let i = 0, bien = 0;
    if (!L.length) { el.innerHTML = `<p>No tengo preguntas de eso${z.m ? '' : ' todavía'}.</p>`; return; }
    const una = () => {
      if (i >= L.length) { el.insertAdjacentHTML('beforeend', `<p><b>${bien} de ${L.length}.</b> ${bien === L.length ? 'Lo llevas bien.' : 'Las falladas volverán en tu repaso.'}</p>${pieDe({ fuentes: [{ t: z.t ? tema(z.m, z.t).titulo : 'Repasar más tarjetas', u: z.t ? ruta(z.m, z.t) : `#/repaso${z.m ? '/' + z.m : ''}` }] })}`); log.scrollTop = log.scrollHeight; return; }
      const c = L[i], d = document.createElement('div'); d.innerHTML = `<p class="small muted">${i + 1} de ${L.length}${z.m ? '' : `, ${esc(materia(c.m).corto)}`}</p><div>${c.p}</div><div class="fila"><button class="btn peq">Ver la respuesta</button></div>`; if (!i) el.innerHTML = ''; el.append(d); formulas(d); log.scrollTop = log.scrollHeight; const f = $('.fila', d), b = $('button', f); if (i) b.focus({ preventScroll: true });
      b.onclick = () => { f.insertAdjacentHTML('beforebegin', `<div class="nota">${c.r}</div>`); formulas(d); f.innerHTML = '<button class="btn peq" data-v="1">La sabía</button><button class="btn peq hueco" data-v="0">No la sabía</button>'; $('button', f).focus({ preventScroll: true }); log.scrollTop = log.scrollHeight; $$('button', f).forEach(x => x.onclick = () => { const ok = x.dataset.v === '1', mapa = store.get('tarjetas', {}); mapa[c.k] = PLAN.responde(mapa[c.k], ok, hoy()); store.set('tarjetas', mapa); if (ok) bien++; f.remove(); i++; una(); if (i >= L.length) q.focus({ preventScroll: true }); }); };
    }; una();
  }

  /* ---------- IA opcional: cualquier servicio con la API de OpenAI, también Ollama ---------- */
  const SIS = 'Eres el profesor particular de una web española para preparar la PAU (Selectividad). Responde en español, salvo que el ejercicio sea de otra lengua. Ve al grano: menos de 150 palabras si no te piden un desarrollo. Usa sobre todo el MATERIAL del temario; si no basta, completa solo con lo que sepas con seguridad y di que no está en el temario. No inventes fechas, citas, notas de corte ni enunciados. En matemáticas y ciencias muestra los pasos y escribe las fórmulas en LaTeX entre $. Sin emojis.';
  function fallo(e, r) { if (e && e.name === 'AbortError') return e; if (r) return new Error(r.status === 401 || r.status === 403 ? 'El servicio de IA no acepta la clave.' : r.status === 404 ? 'El servicio de IA no encuentra ese modelo o esa dirección.' : r.status === 429 ? 'El servicio de IA ha llegado a su límite de uso.' : `El servicio de IA ha respondido con un error (${r.status}).`); return new Error(aj.ia.tipo === 'ollama' ? 'No conecto con Ollama. Comprueba que está abierto y que has entrado con Abrir.bat.' : 'No conecto con el servicio de IA.'); }
  async function llama(msgs, o = {}) {
    let u; try { u = new URL(aj.ia.url); } catch (e) { throw new Error('La dirección de la IA no es válida.'); } if (!/^https?:$/.test(u.protocol)) throw new Error('La dirección de la IA tiene que empezar por http o https.'); if (!aj.ia.modelo) throw new Error('Falta el nombre del modelo.');
    let r; try { r = await fetch(`${aj.ia.url}/chat/completions`, { method: 'POST', signal: o.signal, headers: { 'Content-Type': 'application/json', ...(aj.ia.clave ? { Authorization: `Bearer ${aj.ia.clave}` } : {}) }, body: JSON.stringify({ model: aj.ia.modelo, messages: msgs, stream: !!o.trozo, ...(o.max ? { max_tokens: o.max } : {}) }) }); } catch (e) { throw fallo(e); }
    if (!r.ok) throw fallo(null, r); if (!o.trozo) return r.json(); const lee = r.body.getReader(), dec = new TextDecoder(); let buf = '', tot = '';
    for (; ;) { const { done, value } = await lee.read(); if (done) break; buf += dec.decode(value, { stream: true }); const L = buf.split('\n'); buf = L.pop(); for (const l of L) { const s = l.replace(/^data:\s*/, '').trim(); if (!s || s === '[DONE]' || s[0] !== '{') continue; try { const d = JSON.parse(s).choices?.[0]?.delta?.content; if (d) { tot += d; o.trozo(tot); } } catch (e) { } } }
    return tot;
  }
  // Markdown mínimo: todo el texto se escapa antes de darle formato
  function md(s) {
    s = s.replace(/<think>[\s\S]*?(<\/think>|$)/g, '').replace(/\\\[([\s\S]*?)\\\]/g, (_, a) => `$$${a}$$`).replace(/\\\(([\s\S]*?)\\\)/g, (_, a) => `$${a}$`).replace(/\$\$([\s\S]*?)\$\$/g, (_, a) => `$$${a.replace(/\s*\n\s*/g, ' ')}$$`); let h = '', l = ''; const fin = () => { if (l) { h += `</${l}>`; l = ''; } };
    for (const x of s.split('\n')) { const y = x.trim(); let k; if (!y) { fin(); continue; } if ((k = y.match(/^#{1,6}\s+(.*)/))) { fin(); h += `<h4>${lineaTema(k[1])}</h4>`; } else if ((k = y.match(/^[-*•]\s+(.*)/))) { if (l !== 'ul') { fin(); h += '<ul>'; l = 'ul'; } h += `<li>${lineaTema(k[1])}</li>`; } else if ((k = y.match(/^\d+[.)]\s+(.*)/))) { if (l !== 'ol') { fin(); h += '<ol>'; l = 'ol'; } h += `<li>${lineaTema(k[1])}</li>`; } else { fin(); h += `<p>${lineaTema(y)}</p>`; } } fin(); return h;
  }
  async function conIA(txt, r, el) {
    const doc = (r.doc || []).slice(0, 5).map(x => `[${materia(x.d.m).corto}: ${x.d.tit}${x.d.s ? `, ${x.d.s}` : ''}] ${x.d.p ? CEREBRO.plano(x.d.p) + ' ' : ''}${CEREBRO.plano(x.d.h).slice(0, 900)}`).join('\n\n'); ocupado = new AbortController(); env.textContent = 'Parar'; log.setAttribute('aria-busy', 'true'); let visto = 0, ultimo = '';
    try {
      const tot = await llama([{ role: 'system', content: SIS }, ...hist.slice(-6).map(([role, content]) => ({ role, content })), { role: 'user', content: `${doc ? `MATERIAL:\n${doc}\n\n` : ''}${m ? `Materia: ${materia(m).nombre}. ` : ''}PREGUNTA: ${txt}` }], { signal: ocupado.signal, trozo: s => { ultimo = s; if (Date.now() - visto < 120) return; visto = Date.now(); const h = md(s); if (h) el.innerHTML = h; } });
      const h = md(tot); if (!h) throw new Error('La IA no ha devuelto ninguna respuesta.'); el.innerHTML = `${h}${pieDe(r)}`; formulas(el);
    } catch (e) { if (e.name === 'AbortError') el.innerHTML = `${md(ultimo)}<p class="small muted">Parado.</p>`; throw e; } finally { ocupado = null; env.textContent = 'Enviar'; log.removeAttribute('aria-busy'); }
  }

  window.ASIS = {
    preguntar: pregunta, md, probar: async () => { const c = new AbortController(), k = setTimeout(() => c.abort(), 60000); try { const r = await llama([{ role: 'user', content: 'Responde solo: vale' }], { signal: c.signal }); if (!r.choices) throw new Error('Ese servicio no responde con el formato de OpenAI.'); } catch (e) { throw e.name === 'AbortError' ? new Error('Ha tardado más de un minuto en responder.') : e; } finally { clearTimeout(k); } },
    contexto(a, b) { if (movil() && !caja.hidden) cierra(false); if (materia(a)) { m = a; t = b || ''; ult = null; } else t = ''; sel.value = m; if (!hist.length && log.children.length) saluda(); },
  };
})();
