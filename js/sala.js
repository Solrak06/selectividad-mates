/* La sala de examen: cualquier examen se lee aquí dentro, con reloj, los criterios al lado y tu nota. Ruta: #/examenes/<materia>/<comunidad>/<año>/<convocatoria>.
   EXAM.como() dice cómo se enseña cada uno: desde el sitio que lo publica o desde la copia de esta web. Cuando el servidor lo permite, lo dibuja nuestro visor (vendor/pdfjs), que además
   recorta márgenes en el móvil, deja subrayar y saca el texto para leerlo en pantallas pequeñas. */
(function () {
  'use strict';
  const { $, $$, esc, store, prog, guardaProg, cargar, hoy, esMates } = N, { pieza, gesto, cara, QUIETO } = PIEZAS;
  const MIN = 90, es = n => String(n).replace('.', ','), bocado = n => n < 1e6 ? `${Math.round(n / 1e3)} KB` : `${es((n / 1e6).toFixed(1))} MB`;
  let S = null; // la sala abierta: { id, seg, corre, reloj, … }
  const url = (m, cc, a, k) => `#/examenes/${m}/${cc}/${a.y || 'todos'}/${EXAM.clave(k)}`;
  const nota = (m, cc, y, k) => (prog.salas || {})[`${m}|${cc}|${y || 'todos'}|${k}`];

  /* ---------- abrir ---------- */
  function abre(app, m, cc, año, slug) {
    const M = materia(m), C = COMUNIDADES.find(c => c.id === cc), R = EXAM.de(m, cc), lista = R.años.flatMap(a => a.convs.map(k => ({ a, k }))), i = lista.findIndex(x => String(x.a.y || 'todos') === año && EXAM.clave(x.k) === slug);
    if (i < 0) return false;
    const { a, k } = lista[i], id = `${m}|${cc}|${año}|${slug}`, D = k.l.map(x => ({ ...x, t: k.l.length === 1 && x.t === 'Otra copia' ? 'Ver el examen' : x.t, c: EXAM.como(x.u, navigator.pdfViewerEnabled !== false, x.t) })), que = `${k.n}${k.v ? `, ${k.v}` : ''}${a.y ? ` de ${a.y}` : ''}`, corr = D.findIndex(x => /riterios|orrecci|oluci/.test(x.t) && !/^Examen/.test(x.t));
    // primero lo que se lee mejor aquí: el examen oficial antes que las copias
    const ini = Math.max(0, D.findIndex(x => x.c.v !== 'archivo' && x.c.v !== 'ficha')), dos = corr >= 0 && corr !== ini;
    app.innerHTML = `<div class="sala" style="--k:${PIEZAS.color(m)}"><header class="sala-c"><a href="#/examenes/${m}/${cc}">Salir</a><h1><b>${esc(M.corto)}</b> <span>${esc(C.nombre)}, ${esc(que.toLowerCase())}</span></h1><div class="sala-r"><time role="timer" data-t>${MIN}:00</time><button data-r>Con reloj</button></div></header>
      <div class="pista" data-pista><div class="via"><i></i></div><span style="left:33.33%">30 min</span><span style="left:66.66%">1 hora</span><div class="anda">${pieza(m)}</div></div>
      <div class="sala-d" role="group" aria-label="Documentos"><div class="sala-l">${D.map((x, j) => `<button data-d="${j}">${esc(x.t)}</button>`).join('')}${dos ? '<button class="par" data-par aria-pressed="false">Los dos a la vez</button>' : ''}</div>${N.conFormulas.includes(m) ? `<button data-fm aria-pressed="false">${N.nombreForm(m)}</button>` : ''}<button class="btn sm" data-nota>Ponerme nota</button></div>
      <div class="sala-m"><section class="doc" data-h="0"></section></div></div>`;
    const E = $('.sala', app); S = { id, E, D, m, seg: 0, corre: false, h: 0, bot: [], y: a.y, cc };
    const guardado = store.get('sala', null); if (guardado && guardado.id === id) S.seg = guardado.seg; pinta();
    const pon = j => { $('.sala-m', E).className = 'sala-m'; const fb = $('[data-fm]', E); if (fb) fb.setAttribute('aria-pressed', 'false'); $$('.doc', E).slice(1).forEach(x => x.remove()); marca([j]); return doc($('.doc', E), D[j]); };
    const marca = js => $$('[data-d]', E).forEach(b => b.setAttribute('aria-pressed', js.includes(+b.dataset.d)));
    $$('[data-d]', E).forEach(b => { b.onclick = () => { const p = $('[data-par]', E); if (p) p.setAttribute('aria-pressed', 'false'); pon(+b.dataset.d); }; });
    const par = $('[data-par]', E); if (par) par.onclick = () => { if (par.getAttribute('aria-pressed') === 'true') { par.setAttribute('aria-pressed', 'false'); return pon(ini); } par.setAttribute('aria-pressed', 'true'); pon(ini); const s = document.createElement('section'); s.className = 'doc'; $('.sala-m', E).append(s); $('.sala-m', E).classList.add('dos'); marca([ini, corr]); doc(s, D[corr]); };
    // el formulario se abre al lado; con el texto del PDF, arriba salen las que parece pedir cada pregunta
    const fm = $('[data-fm]', E); if (fm) fm.onclick = async () => { const M_ = $('.sala-m', E), ya = $('.doc-f', E); if (ya) { ya.remove(); fm.setAttribute('aria-pressed', 'false'); if ($$('.doc', E).length < 2) M_.classList.remove('dos'); return; } if (par && par.getAttribute('aria-pressed') === 'true') { par.setAttribute('aria-pressed', 'false'); await pon(ini); } fm.setAttribute('aria-pressed', 'true'); const s = document.createElement('section'); s.className = 'doc doc-f'; s.setAttribute('aria-label', N.nombreForm(m)); M_.append(s); M_.classList.add('dos'); await cargar('form-' + m, 'formex-' + m); const x = D[ini] || D[0], Q = [...new Set([x, ...D])].map(y => FORMULA.leido(y.u, m)).find(Boolean) || (S && S.texto ? FORMULA.examen(S.texto, m, cc) : null); FORMULARIO.sala(s, m, Q); };
    $('[data-r]', E).onclick = () => S.corre ? pausa() : corre(); $('[data-nota]', E).onclick = () => ponNota(lista, i, que);
    pon(ini); return true;
  }

  /* ---------- el reloj: el personaje recorre la línea en 90 minutos ---------- */
  function pinta() {
    const r = MIN * 60 - S.seg, t = $('[data-t]', S.E), p = Math.min(1, S.seg / MIN / 60); t.textContent = r > 0 ? `${Math.floor(r / 60)}:${String(Math.floor(r % 60)).padStart(2, '0')}` : 'Tiempo'; S.E.classList.toggle('conreloj', S.seg > 0 || S.corre); S.E.style.setProperty('--h', p);
    $('[data-r]', S.E).textContent = S.corre ? 'Parar' : S.seg >= MIN * 60 ? 'Otra vez' : S.seg ? 'Seguir' : 'Con reloj';
  }
  function corre() {
    if (S.seg >= MIN * 60) S.seg = 0; S.corre = true; let t0 = Date.now() - S.seg * 1000; const z = $('.anda .pz', S.E); gesto(z, 'salta', 'contenta');
    S.h = setInterval(() => { if (!S || !S.E.isConnected) return; S.seg = Math.min(MIN * 60, Math.round((Date.now() - t0) / 1000)); if (S.seg % 5 === 0) store.set('sala', { id: S.id, seg: S.seg }); if (S.seg === (MIN - 10) * 60) cara(z, 'sorpresa'); if (S.seg >= MIN * 60) { pausa(); gesto(z, 'fiesta', 'abierta'); } pinta(); }, 1000); pinta();
  }
  function pausa() { clearInterval(S.h); S.corre = false; store.set('sala', { id: S.id, seg: S.seg }); pinta(); }

  /* ---------- la nota ---------- */
  function ponNota(L, i, que) {
    if (S.corre) pausa(); const P = S.cc === 'madrid' && S.y === 2027 && (window.PRUEBA_MADRID || {})[S.m], an = (prog.salas || {})[S.id], partes = P ? P.p : [['Nota', 10]], d = document.createElement('dialog'); d.className = 'nota-d'; d.style.setProperty('--k', PIEZAS.color(S.m));
    const { m, cc } = S, id = S.id, sig = L.slice(i + 1).find(x => x.a.y && !nota(m, cc, x.a.y, EXAM.clave(x.k)));
    d.innerHTML = `<form method="dialog"><div class="pj">${pieza(m)}</div><div><h2>¿Qué nota te pones?</h2><p class="muted">Corrige con los criterios delante. ${P ? 'Las partes son las del modelo de 2027.' : 'Si dudas entre dos notas, quédate con la baja.'}</p>${partes.map((p, j) => `<label>${P ? `<span>${esc(p[0])}</span>` : ''}<input type="range" min="0" max="${p[1]}" step="0.25" value="${an && an.p ? an.p[j] ?? 0 : an ? an.n : p[1] / 2}" aria-label="${esc(p[0])}, sobre ${es(p[1])}"><b></b></label>`).join('')}<p class="fila"><output></output><button class="btn" value="si">Guardar</button><button class="enlace" value="no">Ahora no</button></p></div></form>`;
    document.body.append(d); const R = $$('input', d), z = $('.pz', d); let ant = ''; const f = () => { const v = R.map(r => +r.value), n = v.reduce((a, b) => a + b, 0); R.forEach((r, j) => { r.nextElementSibling.textContent = P ? `${es(v[j])} de ${es(partes[j][1])}` : ''; }); $('output', d).textContent = es(n.toFixed(2).replace(/0$/, '').replace(/\.0$/, '')); const c = n < 5 ? 'triste' : n < 7 ? 'contenta' : n < 9 ? 'abierta' : 'sorpresa'; if (c !== ant) { cara(z, c); ant = c; } return { n, v }; };
    d.oninput = f; f(); d.onclose = () => { if (d.returnValue === 'si') { const { n, v } = f(); prog.salas = Object.assign({}, prog.salas, { [id]: { n, d: hoy(), ...(P ? { p: v } : {}) } }); guardaProg(); aviso(n, sig, m, cc); } d.remove(); }; d.onclick = e => { if (e.target === d) d.close('no'); }; d.showModal();
  }
  function aviso(n, sig, m, cc) {
    if (!S) return; $('.sala-f', S.E)?.remove(); const p = document.createElement('p'); p.className = 'sala-f'; p.setAttribute('role', 'status');
    p.innerHTML = `<span>Guardado: <b>${es(n)}</b>.</span> ${sig ? `<a href="${url(m, cc, sig.a, sig.k)}">Hacer otro: ${esc(sig.k.n.toLowerCase())} de ${sig.a.y}</a>` : ''} <a href="#/m/${m}">Repasar el temario</a>`; $('.sala-d', S.E).after(p); gesto($('.anda .pz', S.E), n >= 5 ? 'fiesta' : 'salta', n >= 5 ? 'abierta' : 'contenta');
  }

  /* ---------- un documento ---------- */
  const DE = { marco: '', google: ' Se ve con el visor de Google.', drive: ' Se ve con Google Drive.', ficha: ' No deja leer el PDF desde fuera: bájalo de esta ficha y ábrelo aquí.' };
  function doc(el, x) {
    if (el.fin) el.fin(); el.fin = null; const c = x.c, pie = c.copia ? `<p class="doc-p">Examen oficial de ${esc(x.f)}. <a href="${esc(x.u)}" target="_blank" rel="noopener">Abrir el PDF</a></p>` : `<p class="doc-p">Original en <a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.f)}</a>.${DE[c.v] || ''}</p>`; el.setAttribute('aria-label', x.t);
    if (c.v === 'archivo') return archivo(el, x);
    if (c.v === 'suena') return suena(el, x, pie);
    if (c.v !== 'visor') return marco(el, x, c, pie);
    el.innerHTML = `<div class="doc-e" role="status"><div class="pj">${pieza(S.m, 'fija')}</div><p>Trayendo el examen<i style="--p:0"></i></p></div>`; const ctl = new AbortController(); let vivo = true; el.fin = () => { vivo = false; ctl.abort(); };
    Promise.all([baja(x.c.u, ctl.signal, p => { const b = $('.doc-e i', el); if (b) b.style.setProperty('--p', p); }), cargar('visor')]).then(([b]) => { if (vivo) return abreBytes(el, b, x, pie); }).catch(e => { if (!vivo || e.name === 'AbortError') return; marco(el, x, c.copia ? { v: 'marco', u: x.u } : EXAM.google(x.u), pie); });
  }
  function marco(el, x, c, pie) {
    // un PDF enmarcado no se puede aislar con sandbox: el navegador no lo pinta. Las páginas ajenas sí van aisladas, para que no se lleven la pestaña
    el.innerHTML = `<div class="doc-e" role="status"><div class="pj">${pieza(S.m, 'fija')}</div><p>Trayendo el examen<i class="sin"></i></p></div><iframe title="${esc(x.t)}" referrerpolicy="no-referrer" ${c.v === 'marco' ? '' : 'sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-downloads allow-forms"'} src="${esc(c.u)}"></iframe>${pie.replace('</p>', c.v === 'ficha' ? ' <label class="enlace"><input type="file" accept=".pdf,.zip" class="oculto" data-ar>Abrir el archivo</label></p>' : ' <button class="enlace" data-otra>¿No se ve? Cargarlo otra vez</button></p>')}`;
    const f = $('iframe', el); f.onload = () => { const e = $('.doc-e', el); if (e) e.hidden = true; }; const o = $('[data-otra]', el), a = $('[data-ar]', el); if (o) o.onclick = () => { $('.doc-e', el).hidden = false; f.src = c.u; }; if (a) a.onchange = async () => { const q = a.files[0]; if (!q) return; try { await cargar('visor'); await abreBytes(el, new Uint8Array(await q.arrayBuffer()), x, `<p class="doc-p">Abierto desde tu ordenador: ${esc(q.name)}.</p>`); } catch (e) { a.parentNode.lastChild.textContent = 'Ese archivo no se puede leer: prueba con otro'; } };
  }
  // el audio o el vídeo oficial, desde la web de su universidad
  function suena(el, x, pie) {
    const v = /^Vídeo/.test(x.t) ? 'video' : 'audio'; el.innerHTML = `<div class="doc-s"><h2>${esc(x.t)}</h2><div><${v} controls preload="metadata" playsinline aria-label="${esc(x.t)}" src="${esc(x.u)}"></${v}><p role="status"></p></div></div>${pie}`;
    const m = $(v, el); m.onerror = () => { $('[role=status]', el).textContent = 'No se deja reproducir aquí. Ábrelo en su web, con el enlace de abajo.'; }; el.fin = () => m.pause();
  }
  function archivo(el, x) {
    const zip = /\.zip/i.test(x.u); el.innerHTML = `<div class="doc-a"><div class="pj">${pieza(S.m)}</div><div><h2>Este ${x.c.fuera ? 'se abre en la web de su universidad' : `viene en ${zip ? 'un ZIP' : 'su carpeta'}`}</h2><p>${x.c.fuera ? 'No deja leerlo desde otra web' : `${esc(x.f)} lo publica así y no deja leerlo desde otra web`}. Bájalo y ábrelo aquí: se queda en tu ordenador.</p><ol><li><a class="btn" href="${esc(x.u)}" target="_blank" rel="noopener">${x.c.fuera ? 'Abrir el PDF' : zip ? 'Bajar el ZIP' : 'Ir a la carpeta'}</a></li><li><label class="suelta"><input type="file" accept=".pdf,.zip" class="oculto"><b>Abrir el archivo</b><span>o suéltalo aquí</span></label></li></ol></div></div>`;
    const lee = async f => { if (!f) return; await cargar('visor'); abreBytes(el, new Uint8Array(await f.arrayBuffer()), x, `<p class="doc-p">Abierto desde tu ordenador: ${esc(f.name)}.</p>`).catch(() => { const p = $('.suelta span', el); if (p) p.textContent = 'Ese archivo no se puede leer. Tiene que ser un PDF o un ZIP con PDF dentro.'; }); }, z = $('.suelta', el);
    $('input', z).onchange = e => lee(e.target.files[0]); el.ondragover = e => { e.preventDefault(); z.classList.add('sobre'); }; el.ondragleave = () => z.classList.remove('sobre'); el.ondrop = e => { e.preventDefault(); z.classList.remove('sobre'); lee(e.dataTransfer.files[0]); }; el.fin = () => { el.ondragover = el.ondrop = el.ondragleave = null; };
  }
  async function baja(u, signal, av) {
    const r = await fetch(u, { signal, referrerPolicy: 'no-referrer', credentials: 'omit' }); if (!r.ok) throw new Error('HTTP ' + r.status); const n = +r.headers.get('content-length') || 0; if (!r.body || !n) return new Uint8Array(await r.arrayBuffer());
    const L = r.body.getReader(), T = []; let v = 0; for (;;) { const { done, value } = await L.read(); if (done) break; T.push(value); v += value.length; av(Math.min(1, v / n)); } const o = new Uint8Array(v); let i = 0; for (const t of T) { o.set(t, i); i += t.length; } return o;
  }
  const firma = (b, s) => [...s].every((c, i) => b[i] === c.charCodeAt(0));
  async function abreBytes(el, b, x, pie) {
    if (firma(b, '%PDF')) return visor(el, b, x, pie);
    if (firma(b, 'PK')) {
      const F = (await zip(b)).filter(f => /\.(pdf|mp3|m4a|wav|ogg)$/i.test(f.n)); if (!F.length) throw new Error('ZIP sin PDF'); const son = F.filter(f => !/\.pdf$/i.test(f.n)), pdf = F.filter(f => /\.pdf$/i.test(f.n)), corto = n => n.split('/').pop().replace(/\.\w+$/, '').replace(/[_]+/g, ' ');
      el.innerHTML = `${son.length ? `<div class="doc-s"><h2>${son.length > 1 ? 'Los audios' : 'El audio'}</h2>${son.map((f, i) => `<div><p>${esc(corto(f.n))}</p><audio controls preload="none" data-s="${i}"></audio></div>`).join('')}</div>` : ''}${pdf.length ? `${pdf.length > 1 ? `<div class="doc-z" role="group" aria-label="Archivos del ZIP">${pdf.map((f, i) => `<button data-z="${i}">${esc(corto(f.n))}</button>`).join('')}</div>` : ''}<div class="doc-i"></div>` : ''}${pdf.length ? '' : pie}`;
      const U = []; for (const a of $$('[data-s]', el)) { const f = son[a.dataset.s]; a.src = U[U.length] = URL.createObjectURL(new Blob([await f.lee()], { type: /mp3$/i.test(f.n) ? 'audio/mpeg' : 'audio/mp4' })); } el.fin = () => U.forEach(u => URL.revokeObjectURL(u));
      if (pdf.length) { const d = $('.doc-i', el), va = async i => { $$('[data-z]', el).forEach(q => q.setAttribute('aria-pressed', +q.dataset.z === i)); if (d.fin) d.fin(); await visor(d, await pdf[i].lee(), x, pie); }; $$('[data-z]', el).forEach(q => { q.onclick = () => va(+q.dataset.z); }); await va(0); } return;
    }
    if (firma(b, '\x89PNG') || b[0] === 0xff && b[1] === 0xd8) { const u = URL.createObjectURL(new Blob([b])); el.innerHTML = `<div class="hojas"><img class="pag" alt="${esc(x.t)}" src="${u}"></div>${pie}`; el.fin = () => URL.revokeObjectURL(u); return; }
    throw new Error('Formato desconocido');
  }
  // lector de ZIP: el índice del final dice dónde empieza cada archivo; los comprimidos los infla el navegador
  async function zip(b) {
    const v = new DataView(b.buffer, b.byteOffset, b.byteLength); let p = b.length - 22; while (p >= 0 && v.getUint32(p, true) !== 0x06054b50) p--; if (p < 0) throw new Error('ZIP roto'); const n = v.getUint16(p + 10, true), F = []; let q = v.getUint32(p + 16, true);
    for (let i = 0; i < n && v.getUint32(q, true) === 0x02014b50; i++) { const met = v.getUint16(q + 10, true), tam = v.getUint32(q + 20, true), nl = v.getUint16(q + 28, true), el = v.getUint16(q + 30, true), cl = v.getUint16(q + 32, true), pos = v.getUint32(q + 42, true), utf = v.getUint16(q + 8, true) & 2048, nom = new TextDecoder(utf ? 'utf-8' : 'windows-1252').decode(b.subarray(q + 46, q + 46 + nl)); q += 46 + nl + el + cl; if (/(^|\/)(\.|__MACOSX)/.test(nom)) continue;
      F.push({ n: nom, async lee() { const o = pos + 30 + v.getUint16(pos + 26, true) + v.getUint16(pos + 28, true), d = b.subarray(o, o + tam); if (!met) return d.slice(); return new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()); } }); }
    return F.sort((a, z) => a.n.localeCompare(z.n, 'es', { numeric: true }));
  }

  /* ---------- el visor de PDF ---------- */
  const ZOOM = [1, 1.25, 1.5, 2, 2.6];
  async function visor(el, b, x, pie) {
    const L = window.pdfjsLib; L.GlobalWorkerOptions.workerSrc = 'vendor/pdfjs/pdf.worker.min.js'; const tam = b.length;
    const T = L.getDocument({ data: b, isEvalSupported: false, enableXfa: false, standardFontDataUrl: 'vendor/pdfjs/fuentes/', useSystemFonts: true, verbosity: 0 }), pdf = await T.promise; if (!el.isConnected) return T.destroy();
    const P = await Promise.all(Array.from({ length: pdf.numPages }, (_, i) => pdf.getPage(i + 1))), V = P.map(p => p.getViewport({ scale: 1 }));
    el.innerHTML = `<div class="hojas" tabindex="0" aria-label="${esc(x.t)}">${V.map((v, i) => `<div class="pag" data-i="${i}"><canvas role="img" aria-label="Página ${i + 1} de ${V.length}"></canvas><svg viewBox="0 0 ${v.width.toFixed(1)} ${v.height.toFixed(1)}" preserveAspectRatio="none" aria-hidden="true"></svg></div>`).join('')}</div><div class="util" role="group" aria-label="Herramientas"><button data-u="menos" aria-label="Alejar">−</button><button data-u="mas" aria-label="Acercar">+</button><button data-u="raya" aria-pressed="false">Subrayar</button><button data-u="texto" aria-pressed="false" hidden>Solo texto</button></div>${pie.replace('.</p>', `, ${V.length} ${V.length > 1 ? 'páginas' : 'página'}, ${bocado(tam)}.</p>`)}`;
    const H = $('.hojas', el), hs = $$('.pag', H); let z = 0, rec = null, vivo = true; const hecho = new Map(), yo = store.get('rayas', {})[x.u] || {};
    // en pantallas estrechas se recorta el margen blanco, igual en todas las páginas, para que la letra salga más grande
    if (el.clientWidth < 620) rec = await margenes(P, V).catch(() => null); const parte = i => rec && V[i].width < V[i].height ? rec : [0, 1];
    const mide = () => { const w = H.clientWidth - (el.clientWidth < 620 ? 0 : 48); hs.forEach((h, i) => { const v = V[i], [a, c] = parte(i), util = v.width * (c - a), an = Math.min(w, 980) * ZOOM[z], es_ = an / util; h.style.width = an + 'px'; h.style.height = v.height * es_ + 'px'; for (const t of h.children) { t.style.width = v.width * es_ + 'px'; t.style.height = v.height * es_ + 'px'; t.style.left = -a * v.width * es_ + 'px'; } h.es = es_; }); };
    const dibuja = async i => { const h = hs[i], es_ = h.es * Math.min(2, devicePixelRatio || 1), k = es_.toFixed(3); if (hecho.get(i) === k) return; hecho.set(i, k); const v = P[i].getViewport({ scale: es_ }), c = document.createElement('canvas'), w = $('canvas', h); c.width = v.width; c.height = v.height; try { await P[i].render({ canvasContext: c.getContext('2d', { alpha: false }), viewport: v }).promise; } catch (e) { hecho.delete(i); return; } if (!vivo || hecho.get(i) !== k) return; w.width = c.width; w.height = c.height; w.getContext('2d').drawImage(c, 0, 0); h.classList.add('ya'); };
    const io = new IntersectionObserver(E => E.forEach(e => { const i = +e.target.dataset.i; if (e.isIntersecting) dibuja(i); else if (hecho.has(i)) { hecho.delete(i); const c = $('canvas', e.target); c.width = c.height = 1; e.target.classList.remove('ya'); } }), { root: H, rootMargin: '900px 0px' });
    const rehace = () => { const s = H.scrollTop / (H.scrollHeight || 1); mide(); H.scrollTop = s * H.scrollHeight; hs.forEach((h, i) => { if (hecho.has(i)) dibuja(i); }); }; mide(); hs.forEach(h => io.observe(h)); const ro = new ResizeObserver(() => { if (vivo && H.clientWidth) rehace(); }); ro.observe(el);
    el.fin = () => { vivo = false; io.disconnect(); ro.disconnect(); T.destroy(); };
    // subrayador: el trazo se guarda en este navegador, con las medidas de la página
    const traza = (i, t) => `M${t.map(p => p.join(',')).join('L')}`, repinta = i => { $('svg', hs[i]).innerHTML = (yo[i] || []).map((t, j) => `<path d="${traza(i, t)}" data-j="${j}"/>`).join(''); }; hs.forEach((h, i) => repinta(i));
    const guarda = () => { for (const k in yo) if (!yo[k].length) delete yo[k]; const RY = store.get('rayas', {}); delete RY[x.u]; if (Object.keys(yo).length) RY[x.u] = yo; const K = Object.keys(RY); if (K.length > 30) delete RY[K[0]]; store.set('rayas', RY); }; // se lee otra vez al guardar: puede haber dos documentos abiertos a la vez
    H.onpointerdown = e => { if (!H.classList.contains('marca')) return; const h = e.target.closest('.pag'); if (!h) return; const i = +h.dataset.i, s = $('svg', h), en = m => { const r = s.getBoundingClientRect(); return [+((m.clientX - r.left) / r.width * V[i].width).toFixed(1), +((m.clientY - r.top) / r.height * V[i].height).toFixed(1)]; }; if (e.target.dataset.j) { yo[i].splice(+e.target.dataset.j, 1); repinta(i); return guarda(); } e.preventDefault(); const t = [en(e)], p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); s.append(p); H.setPointerCapture(e.pointerId);
      H.onpointermove = m => { const q = en(m), u = t[t.length - 1]; if (Math.hypot(q[0] - u[0], q[1] - u[1]) < 3) return; if (Math.abs(q[1] - t[0][1]) < 7) q[1] = t[0][1]; t.push(q); p.setAttribute('d', traza(i, t)); }; H.onpointerup = H.onpointercancel = () => { H.onpointermove = H.onpointerup = null; if (t.length > 1) { (yo[i] = yo[i] || []).push(t); guarda(); } repinta(i); }; };
    const U = k => $(`[data-u="${k}"]`, el), zoom = d => { const n = Math.max(0, Math.min(ZOOM.length - 1, z + d)); if (n === z) return; z = n; rehace(); U('menos').disabled = !z; U('mas').disabled = z === ZOOM.length - 1; }; U('menos').disabled = true; U('menos').onclick = () => zoom(-1); U('mas').onclick = () => zoom(1);
    U('raya').onclick = () => { const v = H.classList.toggle('marca'); U('raya').setAttribute('aria-pressed', v); U('raya').textContent = v ? 'Dejar de subrayar' : 'Subrayar'; };
    // solo texto: útil en materias de letras y en el móvil. Si el PDF es una foto, no hay texto y el botón no sale
    texto(P).then(t => { if (vivo && S && !S.texto && t.length > 400 && !/riterios|orrecci|oluci/.test(x.t)) S.texto = t; if (!vivo || t.length < 400 || esMates(S && S.m) || /^(fisica|quimica|dibujo|dibujoaplicado)$/.test(S && S.m)) return; const bt = U('texto'); bt.hidden = false; const d = document.createElement('div'); d.className = 'solo-t'; d.hidden = true; d.tabIndex = 0; d.innerHTML = t; H.after(d); bt.onclick = () => { const v = d.hidden; d.hidden = !v; H.hidden = v; bt.setAttribute('aria-pressed', v); ['menos', 'mas', 'raya'].forEach(k => { U(k).hidden = v; }); bt.textContent = v ? 'Ver el original' : 'Solo texto'; if (!v) rehace(); }; }).catch(() => { });
  }
  async function margenes(P, V) {
    let a = 1, b = 0; for (const i of [...new Set([0, 1, P.length - 1])].filter(i => P[i])) { const v = P[i].getViewport({ scale: 260 / V[i].width }), c = document.createElement('canvas'); c.width = v.width; c.height = v.height; const g = c.getContext('2d', { willReadFrequently: true }); await P[i].render({ canvasContext: g, viewport: v }).promise; const d = g.getImageData(0, 0, c.width, c.height).data; for (let x = 0; x < c.width; x++) { let n = 0; for (let y = 0; y < c.height; y++) if (d[(y * c.width + x) * 4] < 170) n++; if (n > 1) { a = Math.min(a, x / c.width); b = Math.max(b, (x + 1) / c.width); } } }
    return b - a < .4 ? null : [Math.max(0, a - .025), Math.min(1, b + .025)];
  }
  // junta los trozos de texto del PDF en renglones, y los renglones en párrafos
  async function texto(P) {
    let h = ''; for (const p of P.slice(0, 12)) { const T = await p.getTextContent(), R = [], X = T.items.filter(t => t.str.length > 20).map(t => t.transform[4]).sort((a, b) => a - b), borde = X[Math.floor(X.length * .1)] || 0; for (const t of T.items) { if (!t.str || /^\s*\d{1,3}\s*$/.test(t.str) && t.transform[4] < borde - 3) continue; const y = t.transform[5], x = t.transform[4], a = Math.abs(t.transform[3]) || t.height; let r = R.find(q => Math.abs(q.y - y) < a * .45 && q.x < x + 1); if (!r) R.push(r = { y, x, f: x, a, s: '' }); else if (x - r.f > a * .18 && !/\s$/.test(r.s)) r.s += ' '; r.s += t.str; r.f = x + t.width; }
      const l = R.filter(r => r.s.trim() && !(/^\s*\d{1,3}\s*$/.test(r.s) && R.length > 6)); if (!l.length) continue; const sal = l.slice(1).map((r, i) => l[i].y - r.y).filter(s => s > 2).sort((a, b) => a - b), n = sal[Math.floor(sal.length / 2)] || 14; let par = '', ant = null; const cierra = () => { if (par.trim()) h += `<p>${esc(par.trim())}</p>`; par = ''; };
      for (const r of l) { const s = r.s.replace(/\s+/g, ' ').trim(); if (ant && (ant.y - r.y > n * 1.35 || ant.y < r.y || /^(\d+[.)]|[a-hA-H][.)]|[-•–●▪]|OPCI|PREGUNTA|BLOQUE|TEXTO)/.test(s) || ant.f < l.reduce((m, q) => Math.max(m, q.f), 0) * .72 && /[.:?!]$/.test(ant.s.trim()))) cierra(); par += /-$/.test(par) && /^[a-záéíóúñü]/.test(s) ? s.replace(/^/, '\u0000') : (par ? ' ' : '') + s; par = par.replace(/-\u0000/, ''); ant = r; } cierra(); }
    return h;
  }
  function cierra() { if (!S) return; clearInterval(S.h); if (S.seg) store.set('sala', { id: S.id, seg: S.seg }); $$('.doc,.doc-i', S.E).forEach(d => d.fin && d.fin()); S = null; }
  window.SALA = { abre, cierra, url, nota, zip, texto };
})();
