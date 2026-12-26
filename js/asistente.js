/* Panel «Preguntar». Responde con cerebro.js (sin red). Si hay una IA conectada en Ajustes, las dudas de temario las redacta ella
   a partir de los mismos fragmentos; los cálculos y los exámenes se resuelven siempre aquí. */
(function () {
  'use strict';
  const { $, $$, esc, aj, cargar, temasDe, tema, ruta, tarjetasDe, store, hoy, misMaterias, formulas, esMates } = N;
  const caja = $('#asis'), fab = $('#fab'), log = $('.asis-c', caja), form = $('form', caja), q = $('#asis-q'), sel = $('[data-am]', caja), env = $('button', form);
  let m = '', t = '', ult = null, listo = null, ocupado = null, hist = [];
  const movil = () => innerWidth < 760, resto = $$('.barra,#app,.pie');

  sel.innerHTML = `<option value="">Todas</option>${MATERIAS.map(x => `<option value="${x.id}">${esc(x.corto)}</option>`).join('')}`; sel.onchange = () => { m = sel.value; t = ''; ult = null; if (!hist.length) saluda(); };
  const prepara = () => listo || (listo = cargar('estudio', 'resueltos', 'temas', 'calculo', 'pdfs', 'mates', 'cerebro', 'formulas', ...new Set(N.conFormulas.map(x => 'form-' + (x === 'cs' ? 'mat' : x))), 'pide').catch(e => { listo = null; throw e; }));

  function abre() { caja.hidden = false; fab.hidden = true; if (movil()) resto.forEach(x => { x.inert = true; }); if (!log.children.length) saluda(); if (matchMedia('(pointer:fine)').matches) q.focus(); else $('[data-ac]', caja).focus(); prepara().then(() => { if (!hist.length && !log.dataset.dicho && !$('.hola .sigue', log)) saluda(); return CEREBRO.adelanta(); }).catch(() => { }); }
  function cierra(foco = true) { if (caja.hidden) return; caja.hidden = true; fab.hidden = false; resto.forEach(x => { x.inert = false; }); if (foco) fab.focus(); }
  fab.onclick = abre; $('[data-ac]', caja).onclick = () => cierra(); document.addEventListener('keydown', e => { if (e.key === 'Escape' && !caja.hidden) cierra(); }); // en el documento: al borrar un botón pulsado, el foco se va del panel
  const quimica = t => t.replace(/\b(?:[A-Z][a-z]?\d*){2,}\b/g, f => f.replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]));   // CH3COOH se lee CH₃COOH
  const sugiere = l => `<div class="sigue">${l.map(x => `<button data-q="${esc(x)}">${esc(quimica(x))}</button>`).join('')}</div>`;
  // saluda la pieza de la materia, y propone los apartados de la lección que está abierta
  const quien = $('.quien-a', caja), cabeza = () => { const p = m || 'lengua'; if (quien.dataset.p !== p) { quien.dataset.p = p; quien.innerHTML = PIEZAS.pieza(p); } caja.style.setProperty('--k', PIEZAS.color(p)); return $('.pz', quien); };
  // salen de la lección, que ya está cargada: no hay que esperar al resto del temario
  const apartados = () => { const X = (TEMAS[m] || []).find(x => x.id === t), H = window.TOPICS && TOPICS[t]; return [...new Set((X ? X.secciones.map(s => s.titulo || '') : H ? [...H.html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map(x => x[1]) : []).map(s => s.replace(/<[^>]+>/g, '').trim()))].filter(s => s.length > 5 && s.length < 46 && !/[$&*]|^Autoeval/.test(s)); };
  function saluda() {
    cabeza(); const T = t && tema(m, t), ap = T ? apartados().slice(0, 3) : [], L = !window.CEREBRO && !ap.length ? [] : ap.length ? [...ap, `Errores típicos: ${T.titulo}`] : CEREBRO.ejemplos(m).slice(0, 4);
    log.innerHTML = `<div class="hola"><p class="di">${T ? `¿Qué no te cuadra de «${esc(T.titulo)}»?` : m ? `Pregunta lo que quieras de ${esc(materia(m).corto)}.` : 'Pregunta una duda, pide un cálculo o busca un examen.'}</p>${L.length ? sugiere(L) : ''}<p class="aut">${aj.ia.tipo === 'no' ? 'Contesta un programa automático, con lo que hay escrito en la web.' : 'Contesta la IA que has conectado, y puede equivocarse. No le des datos personales.'}</p><div class="pj" aria-hidden="true">${PIEZAS.pieza(m || 'lengua')}</div></div>`; if (L.length) PIEZAS.gesto($('.hola .pz', log), 'saluda', 'abierta');
  }
  log.addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (b) pregunta(b.dataset.q); });
  const baja = el => { const r = el.offsetTop - log.offsetTop - 12; log.scrollTo({ top: Math.min(r, log.scrollHeight), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };

  q.addEventListener('input', () => { q.style.height = 'auto'; q.style.height = Math.min(130, q.scrollHeight) + 'px'; });
  q.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });
  form.onsubmit = e => { e.preventDefault(); if (ocupado) { ocupado.abort(); return; } const v = q.value.trim(); if (!v) return; q.value = ''; q.style.height = 'auto'; pregunta(v); };

  /* ---------- una pregunta ---------- */
  async function pregunta(txt) {
    txt = String(txt).slice(0, 1500); log.dataset.dicho = 1; if (caja.hidden) abre(); if (!hist.length && !$('.yo', log)) log.innerHTML = ''; caja.classList.add('hablando'); const pz = cabeza(); PIEZAS.gesto(pz, 'piensa', 'piensa'); $$('.sigue', log).forEach(x => x.remove());
    const yo = document.createElement('p'); yo.className = 'yo'; yo.textContent = txt; const el = document.createElement('div'); el.className = 'el'; el.innerHTML = '<p class="pensando">Un momento</p>'; log.append(yo, el); baja(yo);
    const c0 = ult || {}; let r; try {
      await prepara(); const n = CEREBRO.norm(txt), mq = CEREBRO.materiaEn(n) || (ult || {}).m || m; if (mq && /examen|modelo|enunciado|convocatoria|criterios/.test(n)) await Promise.all([cargar('ex-' + mq), N.conExamen.includes(mq) ? MATES.datos(mq) : 0]); if (/ (que|cual) .*nota|^nota/.test(n)) await cargar('calculo');
      const c = ult || { m, t }; r = CEREBRO.responde(txt, { m: c.m || m, t: c.t || t, s: c.s, o: c.o, mias: misMaterias(), visto: N.visto, test: N.prog.test, ccaa: aj.comunidad, EX: MATES.EX });
    } catch (e) { console.error(e); el.innerHTML = '<p>No he podido cargar el temario. Recarga la página y prueba otra vez.</p>'; hist.push(['user', txt]); return; }
    // un apartado se contesta también con su explicación a fondo y su ejemplo
    // «ponme un ejemplo»: el del apartado del que se habla; a la siguiente, el de otro
    if (r.ejem && r.sec) try { await cargar('estudio', 'fondo-' + (esMates(r.sec.m) ? 'mates' : r.sec.m)); const E = APUNTES.ejemplos(r.sec.m, r.sec.t); if (r.de) { const P = E.map(x => CEREBRO.plano(x[0] + ' ' + x[1]).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')), k = P.map(x => r.de.filter(w => x.includes(w)).length), i = k.indexOf(Math.max(...k)); if (k[i] > 0) { r.h += E[i][1]; r.sec.s = CEREBRO.plano(E[i][0]); r.sec.e = i; E.length = 0; } } const i = c0.t === r.sec.t && c0.e >= 0 ? (c0.e + 1) % E.length : Math.max(0, E.findIndex(x => CEREBRO.plano(x[0]) === CEREBRO.plano(r.sec.s))); if (E.length) { r.h = `<p>${E[i][0]}</p>${E[i][1]}`; r.sec.e = i; r.sigue = ['Otro ejemplo', ...(r.sigue || []).slice(1)]; } } catch (e) { }
    else if (r.sec && r.sec.s) try { await cargar('estudio', 'fondo-' + (esMates(r.sec.m) ? 'mates' : r.sec.m)); r.h += APUNTES.fondo(r.sec.m, r.sec.t, CEREBRO.plano(r.sec.s)); } catch (e) { }
    if (r.ejer) try { const g = 'ej-' + (esMates(r.ejer.m) ? 'mates' : r.ejer.m); await cargar('estudio', g); const h = window.EJER ? EJER.uno(r.ejer.m, r.ejer.t) : ''; if (h) { r.h = h; r.sigue = ['Otro ejercicio']; } } catch (e) { }
    if (!el.isConnected) { PIEZAS.pose(pz, ''); return; } // la conversación se ha vaciado mientras se buscaba
    PIEZAS.pose(pz, ''); PIEZAS.gesto(pz, r.nose ? 'no' : 'asiente', r.nose ? 'triste' : 'contenta');
    if (r.quiz) { hist.push(['user', txt], ['assistant', 'Preguntas de repaso']); return examina(el, r.quiz); }
    const d0 = r.doc && r.doc[0] && !r.nose ? r.doc[0].d : null; const lig = r.fuentes && r.fuentes.map(f => /^#\/m\/([\w-]+)\/([\w-]+)$/.exec(f.u)).find(Boolean), dd = r.sec || r.ejer || d0 || (lig && { m: lig[1], t: lig[2] }); if (dd && !r.nose) ult = { m: dd.m, t: dd.t, s: dd.s, e: dd.e, o: r.o }; else if (r.o) ult = { ...(ult || { m, t }), o: r.o };
    if (aj.ia.tipo !== 'no' && (r.doc || r.nose)) { try { await conIA(txt, r, el); hist.push(['user', txt], ['assistant', el.textContent.slice(0, 1200)]); return; } catch (e) { if (e.name === 'AbortError') { hist.push(['user', txt]); return; } r = { ...r, aviso: e.message }; } }
    pinta(el, r); hist.push(['user', txt], ['assistant', CEREBRO.plano(r.h).slice(0, 1200)]); baja(yo);
  }
  const pieDe = r => (r.fuentes && r.fuentes.length ? `<p class="fuentes">${r.fuentes.map(f => `<a href="${esc(f.u)}"${/^https:/.test(f.u) ? ' target="_blank" rel="noopener"' : ''}>${esc(f.t)}</a>`).join('')}</p>` : '');
  function pinta(el, r) {
    el.innerHTML = `${r.h.replace(/<(\/?)h4\b/g, '<$1h3')}${r.graf ? '<div class="graf" style="height:220px"><canvas role="img" aria-label="Gráfica de la función"></canvas></div>' : ''}${pieDe(r)}${r.aviso ? `<p class="small muted">${esc(r.aviso)} Te respondo con el temario.</p>` : ''}`;
    $$('[id]', el).forEach(x => x.removeAttribute('id')); $$('[data-w]', el).forEach(x => x.remove()); formulas(el); if (r.formu) manda(el, r.formu); if (r.sigue && r.sigue.length) el.insertAdjacentHTML('afterend', sugiere(r.sigue.slice(0, 2))); if (r.graf) grafica($('.graf', el), r.graf).catch(e => { console.error(e); $('.graf', el).remove(); });
  }
  // la fórmula de la respuesta se puede tocar: despejar otra letra y cambiar los datos
  function manda(el, z) {
    const f = FORMULA.una(...z.k.split(':')); if (!f) return; const pon = (d, o) => { d.className = 'fm-d'; FORMULARIO.detalle(d, f, { v: z.v, datos: z.datos, ...o }); $$('a.enlace', d).forEach(a => a.parentElement.remove()); }, fo = $('.fo', el); if (fo && !z.datos) return pon(fo); if (!f.eq) return;
    const p = document.createElement('p'); p.innerHTML = '<button class="enlace">Cambiar los datos</button>'; (fo || $('.fuentes', el) || el.lastElementChild).before(p); $('button', p).onclick = () => { const d = document.createElement('div'); p.replaceWith(d); pon(d); const i = $('input:not([readonly])', d); if (i) i.focus({ preventScroll: true }); };
  }
  async function grafica(div, g) {
    await cargar('graficos'); if (!div.isConnected) return; const e = CALC.simp(CALC.lee(g.f)), f = x => { const y = CALC.val(e, { x }); return typeof y === 'number' ? y : NaN; }, Y = []; for (let i = 0; i <= 300; i++) { const y = f(g.a + (g.b - g.a) * i / 300); if (isFinite(y)) Y.push(y); } if (!Y.length) throw new Error('sin valores');
    Y.sort((a, b) => a - b); const k = p => Y[Math.min(Y.length - 1, Math.floor(p * Y.length))]; let a = k(0), b = k(1); const c = k(.12), d = k(.88); if (g.ys && g.ys.length > 1 && Math.max(...g.ys) - Math.min(...g.ys) > .01) { const s = Math.max(...g.ys) - Math.min(...g.ys); a = Math.max(a, Math.min(...g.ys) - s * .8); b = Math.min(b, Math.max(...g.ys) + s * .8); } else if (b - a > 6 * (d - c + 1)) { a = c; b = d; } a = Math.min(a, 0); b = Math.max(b, 0); const h = (b - a || 2) * .14;
    const p = new M.Plot($('canvas', div), { xmin: g.a, xmax: g.b, ymin: a - h, ymax: b + h, draw: P => { if (g.sa !== undefined) P.fillBetween(f, () => 0, g.sa, g.sb, M.alpha(P.c.ana, .3)); P.fn(f, P.c.ana, 2.5); } }); p.redraw();
  }

  /* ---------- preguntas de repaso dentro del chat ---------- */
  function examina(el, z) {
    const ms = z.m ? [z.m] : misMaterias(), L = ms.flatMap(x => (z.t ? [{ id: z.t }] : temasDe(x)).flatMap(y => tarjetasDe(x, y.id).map(c => ({ ...c, m: x, t: y.id })))).map(c => [Math.random(), c]).sort((a, b) => a[0] - b[0]).map(x => x[1]).slice(0, 5); let i = 0, bien = 0;
    if (!L.length) { el.innerHTML = `<p>No tengo preguntas de eso${z.m ? '' : ' todavía'}.</p>`; return; }
    const una = () => {
      if (i >= L.length) { el.insertAdjacentHTML('beforeend', `<p><b>${bien} de ${L.length}.</b> ${bien === L.length ? 'Lo llevas bien.' : 'Las falladas volverán en tu repaso.'}</p>${pieDe({ fuentes: [{ t: z.t ? tema(z.m, z.t).titulo : 'Repasar más tarjetas', u: z.t ? ruta(z.m, z.t) : `#/repaso${z.m ? '/' + z.m : ''}` }] })}`); log.scrollTop = log.scrollHeight; return; }
      const c = L[i], d = document.createElement('div'); d.innerHTML = `<p class="small muted">${i + 1} de ${L.length}${z.m ? '' : `, ${esc(materia(c.m).corto)}`}</p><div>${c.p}</div><div class="fila"><button class="btn peq">Ver la respuesta</button></div>`; if (!i) el.innerHTML = ''; el.append(d); formulas(d); log.scrollTop = log.scrollHeight; const f = $('.fila', d), b = $('button', f); if (i) b.focus({ preventScroll: true });
      b.onclick = () => { f.insertAdjacentHTML('beforebegin', `<div class="nota">${c.r}</div>`); formulas(d); f.innerHTML = '<button class="btn peq" data-v="1">La sabía</button><button class="btn peq hueco" data-v="0">No la sabía</button>'; $('button', f).focus({ preventScroll: true }); log.scrollTop = log.scrollHeight; $$('button', f).forEach(x => x.onclick = () => { const ok = x.dataset.v === '1', mapa = store.get('tarjetas', {}); mapa[c.k] = REPASO.responde(mapa[c.k], ok, hoy()); store.set('tarjetas', mapa); if (ok) bien++; f.remove(); i++; una(); if (i >= L.length) q.focus({ preventScroll: true }); }); };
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
