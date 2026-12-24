/* Matemáticas: exámenes de Madrid resueltos (Musat), práctica por bloques, problema suelto y tablas.
   Conserva las claves de guardado de la primera versión: exam:*, pf:*, progress. */
(function () {
  'use strict';
  const { $, $$, esc, norm, store, prog, guardaProg, tema, ruta, formulas, cargar } = N;
  const app = $('#app'), en = s => app.querySelector(s);
  const NOMB = { alg: 'Álgebra', geo: 'Geometría', ana: 'Análisis', prob: 'Probabilidad', est: 'Estadística' }, ORD = { alg: 0, ana: 1, geo: 2, prob: 3, est: 4 };
  const MIN = 90, NOTA = ['Mal', 'A medias', 'Bien'];
  let byId = null, EX = null, reloj = null;
  const conv = c => { const n = c.toLowerCase(); let o = n.startsWith('modelo') ? 0 : /^(ordinaria|junio)/.test(n) ? 1 : /^(extraordinaria|septiembre|julio)/.test(n) ? 3 : 5; if (/coincid|general|espec|valencia|\(2\)|reserva/.test(n)) o += 1; return o; };
  function agrupa(s) {
    const m = new Map(); for (const p of DATA[s]) { if (!m.has(p.x)) m.set(p.x, { key: p.x, y: p.y, c: p.c, probs: [] }); m.get(p.x).probs.push(p); }
    const l = [...m.values()]; l.forEach(e => { e.probs.sort((a, b) => (a.o || 'Z').localeCompare(b.o || 'Z') || (s === 'mat' ? ORD[a.b] - ORD[b.b] : 0) || a.id.localeCompare(b.id, undefined, { numeric: true })); e.opts = [...new Set(e.probs.map(p => p.o).filter(Boolean))].sort(); });
    return l.sort((a, b) => b.y - a.y || conv(a.c) - conv(b.c) || a.c.localeCompare(b.c));
  }
  async function datos() { await cargar('problemas'); if (byId) return; byId = {}; for (const s of ['mat', 'cs']) for (const p of DATA[s]) { p.sd = p.s; p.s = s; byId[s + ':' + p.id] = p; } EX = { mat: agrupa('mat'), cs: agrupa('cs') }; }

  const gk = p => p.s + ':' + p.id, pts = p => p.p || 2.5, rotulo = e => `${e.c} ${e.y}`;
  const src = (p, k) => `data/img/${p.s}/${p.id.replace(/\./g, '_')}${k}.webp`;
  // En pantallas estrechas la hoja se recoloca: cada renglón ancho sigue en la línea de abajo (data/movil-*.js dice por dónde partir). 480 px de la hoja llenan la pantalla
  function hoja(p, k, alt) {
    const m = innerWidth < 620 && window.MOVIL && MOVIL[p.s] && MOVIL[p.s][p.id + k], d = k === 's' ? p.sd : p[k]; if (!m || !d) return ''; const izq = Math.min(...m.split(/[ _]/).map(l => parseInt(l.slice(2, 4), 36))); let y = 0;
    const linea = l => {
      const [h, x0, x1, ...c] = l.match(/../g).map(x => parseInt(x, 36)), X = [x0, ...c, x1], w = X.slice(1).map((x, i) => x - X[i] + 2), larga = h < 175 && Math.max(...w) > 530, pad = Math.min(x0 - izq, Math.max(0, 480 - Math.max(...w))), y0 = y; y += h;
      return `<div${larga ? ' class="larga" tabindex="0" role="img" aria-label="Renglón ancho: se desplaza de lado"' : ''} style="padding-left:${(pad / 4.8).toFixed(2)}%">${w.map((a, i) => `<i style="width:${Math.min(larga ? 200 : 100, a / (480 - pad) * 100).toFixed(2)}%;aspect-ratio:${a}/${h};background-size:${(d[0] / a * 100).toFixed(2)}% ${(d[1] / h * 100).toFixed(2)}%;background-position:${(Math.max(0, X[i] - 1) / Math.max(1, d[0] - a) * 100).toFixed(2)}% ${(y0 / Math.max(1, d[1] - h) * 100).toFixed(2)}%"></i>`).join('')}</div>`;
    };
    return `<div class="hoja" role="group" aria-label="${esc(alt)}" style="--hoja:url(${new URL(src(p, k), document.baseURI)})">${m.split(' ').map(r => `<div class="ren">${r.split('_').map(linea).join('')}</div>`).join('')}</div>`;
  }
  const img = (p, k, alt) => { const d = k === 's' ? p.sd : p[k]; return hoja(p, k, alt) || (d ? `<div class="lam"><img class="st" loading="lazy" src="${src(p, k)}" width="${d[0]}" height="${d[1]}" style="width:${Math.round(d[0] * .82)}px" alt="${esc(alt)}"></div>` : '<p class="muted">Este problema no tiene imagen.</p>'); };
  const dim = p => p.sd || null; // medidas de la solución; p.s pasa a ser la materia
  const enlaceTema = (s, id) => { const t = tema(s, id); return t ? `<a href="${ruta(s, id)}">${esc(t.titulo)}</a>` : ''; };
  // Problemas de examen que tocan un tema, los más nuevos primero
  // Título de un problema en una lista: sin la coletilla común ni «a) (2 puntos)»
  // Resumen legible: el texto sale del PDF y las fórmulas llegan rotas, así que se corta antes de la primera y se añade lo que pide el primer apartado que se lea bien
  const hasta = (s, r) => { const i = s.search(r); if (i < 0) return s.trim(); const m = s.slice(0, i).match(/^[^]*[a-záéíóúñü]{3,}(?=[^a-záéíóúñü]|$)/i); return m ? m[0].trim() : ''; };
  const resumen = p => {
    if (p.r_) return p.r_; const t = p.t.replace(/^Responda (únicamente )?a (la|un[ao] de l[ao]s dos) (pregunta|preguntas|apartados) siguientes?:?\s*(a\)? o b\)?)?[\s:.]*(ne )?/i, '').replace(/^a\)\s*(\([\d.,]+ puntos?\)\.?\s*)?/, '') || p.t;
    const [e, ...A] = t.split(/\s[a-e]\)\s*(?:\([\d.,+]+\s*puntos?\)\.?\s*)?/), ini = hasta(e, /[=≡Å∫]|\sZ\s|\(\s?[−\d]*[xyz]\s?[+−]/), rota = ini.length < e.trim().length - 3; if (!rota && ini.length > 60) return (p.r_ = t);
    const q = [...A, (e.slice(ini.length).match(/\b(?:hall|háll|calc|cálc|encontr|obten|averigu|escrib|determin|resolv|represent)[a-zé]+ [^]*/i) || [''])[0]].map(a => hasta(a, /[=≡Å∫∩∪|]|\s?l[ií]m\s|\b[A-Za-z]\d|\sZ\s|\s[−+]\s?\d/)).find(a => a.split(' ').length > 3) || ''; if (ini.length < 12 && !q) { const c = tema(p.s, GUIAS.classify(p)[0]); return (p.r_ = c ? `${c.titulo}: el enunciado es casi todo fórmulas` : 'Enunciado con fórmulas'); } return (p.r_ = `${ini.replace(/(\s+(se pide|definida por|definida|tal(es)? que|tal(es)?|donde|y|de|es|por|con|que|la|el|si))*[\s:,;.]*$/i, '')}${q || rota ? '…' : '.'}${q ? ` ${q[0].toUpperCase()}${q.slice(1).replace(/[\s,;:.]+$/, '')}` : ''}`);
  };
  const relacionados = (s, id) => { const t = tema(s, id); return t ? DATA[s].filter(p => p.b === t.b && ((EXPL[gk(p)]?.teoria || []).includes(id) || GUIAS.classify(p).includes(id))).sort((a, b) => b.y - a.y) : []; };

  // La hoja escaneada queda a mano cuando la solución animada es la explicación escrita
  const escaneada = (p, alt) => EXPL[gk(p)] && p.sd ? `<details class="sol"><summary>La resolución de Isaac Musat</summary>${img(p, 's', alt)}</details>` : '';
  const botones = (attr, g) => `<div class="grade" ${attr} role="group" aria-label="Cómo te ha salido"><span class="muted">¿Cómo te ha salido?</span>${NOTA.map((t, i) => `<button class="g${i}" aria-pressed="${g === i}" data-g="${i}">${t}</button>`).join('')}</div>`;
  const pon = (box, b) => $$('button', box).forEach(x => x.setAttribute('aria-pressed', x === b));
  const nada = () => { app.innerHTML = '<h1>Eso no está aquí</h1><p><a href="#/">Volver al inicio</a></p>'; };

  /* ---------- examen con cronómetro ---------- */
  function examen(s, key) {
    const e = EX[s].find(x => x.key === key); if (!e) return nada(); const sk = `exam:${s}:${key}`, M_ = materia(s);
    let st = store.get(sk, { status: 'idle', opt: e.opts.length > 1 ? e.opts[0] : '', notes: {}, att: {}, grades: {}, elapsed: 0 }); const guarda = () => store.set(sk, st);
    const vis = () => e.probs.filter(p => !st.opt || !p.o || p.o === st.opt), T = x => { const n = x < 0; x = Math.abs(Math.round(x)); return `${n ? '−' : ''}${String(Math.floor(x / 60)).padStart(2, '0')}:${String(x % 60).padStart(2, '0')}`; }, van = () => st.elapsed + (st.status === 'running' && st.t0 ? (Date.now() - st.t0) / 1000 : 0);
    const migas = `<p class="migas"><a href="#/examenes/${s}">Exámenes de ${esc(M_.corto)}</a></p>`;
    const opts = () => e.opts.length > 1 ? `<div class="pest" role="group" aria-label="Opción">${e.opts.map(o => `<button data-opt="${o}" aria-pressed="${st.opt === o}">Opción ${o}</button>`).join('')}<button data-opt="" aria-pressed="${!st.opt}">Todo</button></div>` : '';
    function pinta() {
      clearInterval(reloj);
      if (st.status === 'idle') {
        const V = vis(), tot = V.reduce((a, p) => a + pts(p), 0), P = n => `${String(+n.toFixed(2)).replace('.', ',')} ${n === 1 ? 'punto' : 'puntos'}`;
        app.innerHTML = `<div class="cabm"><div>${migas}<h1>${esc(rotulo(e))}</h1><p class="entra">${esc(M_.nombre)}, Madrid. ${MIN} minutos.</p><div class="fila"><button class="btn" data-ini>Empezar el examen</button><button class="enlace" data-ver>Ver las soluciones sin hacerlo</button></div></div><div class="mundo">${DECO(s)}${PIEZAS.pieza(s)}</div><i class="raya"></i></div>
          <div class="previo"><section><h2>${V.length} problemas${e.opts.length > 1 && st.opt ? ` en la opción ${esc(st.opt)}` : ''}</h2>${opts()}<div class="diez" aria-hidden="true">${V.map(p => `<i style="flex:${pts(p) / tot}">${String(pts(p)).replace('.', ',')}</i>`).join('')}</div><ol>${V.map((p, i) => `<li><b>${i + 1}</b><span>${NOMB[p.b]}</span><em>${P(pts(p))}</em></li>`).join('')}</ol></section>
          <section><h2>Cómo va</h2><p>Resuelve en papel, con el reloj en marcha. Puedes pausarlo.</p><p>Al entregar se abren las soluciones. Puntúas cada problema y sale tu nota sobre 10.</p></section></div>`;
        ata(); en('[data-ini]').onclick = () => { Object.assign(st, { status: 'running', t0: Date.now(), elapsed: 0 }); guarda(); pinta(); scrollTo(0, 0); }; en('[data-ver]').onclick = () => { st.status = 'done'; st.peek = true; guarda(); pinta(); scrollTo(0, 0); }; return;
      }
      const cor = st.status === 'running', ps = vis(); let nota = null;
      const resumenNota = () => { const g = ps.filter(p => st.att[p.id] !== false && st.grades[p.id] !== undefined), t = g.reduce((a, p) => a + pts(p), 0); nota = t ? 10 * g.reduce((a, p) => a + pts(p) * [0, .5, 1][st.grades[p.id]], 0) / t : null; return `<p class="notaza">${nota === null ? '–' : nota.toFixed(2).replace('.', ',')}</p><div><p>${nota === null ? 'Compara tu hoja con la solución y puntúa cada problema.' : 'Tu nota según lo que has puntuado.'} ${st.peek ? '' : `Tiempo: ${T(st.elapsed)}.`}</p><p class="small muted">Bien suma todos los puntos, a medias la mitad. Desmarca los que no elegiste.</p>${nota === null ? '' : '<button class="btn peq" data-guarda>Guardar la nota</button>'}</div>`; };
      app.innerHTML = `${migas}<div class="barra-ex"><h1>${esc(rotulo(e))}</h1>${cor ? `<span class="reloj" data-reloj role="timer">${T(MIN * 60 - van())}</span><button class="enlace" data-pausa>${st.t0 ? 'Pausar' : 'Seguir'}</button><button class="btn peq" data-fin>Entregar</button>` : `<button class="enlace" data-otra>Repetir</button>`}</div>${opts()}
        ${cor ? '' : `<div class="resultado">${resumenNota()}</div>`}
        ${ps.map((p, i) => `<article class="prob" id="p-${p.id.replace(/\./g, '_')}"><header class="hcab"><span>${i + 1}. ${NOMB[p.b]}${p.o ? `, opción ${p.o}` : ''}</span><label class="hecho"><input type="checkbox" data-att="${p.id}" ${st.att[p.id] !== false ? 'checked' : ''}> Lo hago</label><span>${String(pts(p)).replace('.', ',')} puntos</span></header>
          ${img(p, 'e', `Enunciado del problema ${i + 1}: ${p.t.slice(0, 300)}`)}
          ${cor ? `<label class="nota-txt">Tu resultado<textarea data-nt="${p.id}" rows="2">${esc(st.notes[p.id] || '')}</textarea></label>` : `${st.notes[p.id] ? `<p class="mi-nota">Escribiste: ${esc(st.notes[p.id])}</p>` : ''}<div class="fila"><button class="btn peq" data-sol="${p.id}">Ver la solución paso a paso</button></div>${escaneada(p, 'Solución del problema ' + (i + 1))}${botones(`data-eg="${p.id}"`, st.grades[p.id])}`}</article>`).join('')}
        ${cor ? '<div class="fila"><button class="btn" data-fin>Entregar y corregir</button></div>' : ''}`;
      ata(); if (!cor) N.montar(app);
      $$('[data-sol]').forEach(b => { b.onclick = () => { const d = document.createElement('div'); b.parentElement.replaceWith(d); SOL.para(); SOL.monta(d, byId[s + ':' + b.dataset.sol]); }; });
      $$('[data-att]').forEach(c => c.onchange = () => { st.att[c.dataset.att] = c.checked; guarda(); if (!cor) { const y = scrollY; pinta(); scrollTo(0, y); } }); $$('[data-nt]').forEach(t => t.oninput = () => { st.notes[t.dataset.nt] = t.value; guarda(); });
      $$('[data-eg]').forEach(b => b.onclick = ev => { const x = ev.target.closest('[data-g]'); if (!x) return; const id = b.dataset.eg, g = +x.dataset.g; st.grades[id] = g; prog.grades[s + ':' + id] = g; guardaProg(); guarda(); pon(b, x); en('.resultado').innerHTML = resumenNota(); ataNota(); });
      $$('[data-fin]').forEach(b => b.onclick = () => { Object.assign(st, { elapsed: van(), t0: null, status: 'done', peek: false }); guarda(); pinta(); scrollTo(0, 0); });
      function h(q, f) { const x = $(q); if (x) x.onclick = f; } h('[data-pausa]', () => { if (st.t0) { st.elapsed = van(); st.t0 = null; } else st.t0 = Date.now(); guarda(); pinta(); });
      h('[data-otra]', () => { st = { status: 'idle', opt: st.opt, notes: {}, att: {}, grades: {}, elapsed: 0 }; guarda(); pinta(); });
      function ataNota() { h('[data-guarda]', ev => { prog.exams[s + ':' + key] = { score: nota, date: N.hoy(), time: Math.round(st.elapsed), opt: st.opt }; guardaProg(); ev.target.textContent = 'Guardada'; }); } ataNota();
      if (cor) { const el = en('[data-reloj]'); reloj = setInterval(() => { if (!el.isConnected) return clearInterval(reloj); const q = MIN * 60 - van(); el.textContent = T(q); el.classList.toggle('poco', q < 600); }, 500); }
    }
    const ata = () => $$('[data-opt]').forEach(b => b.onclick = () => { st.opt = b.dataset.opt; guarda(); pinta(); }); pinta();
  }

  /* ---------- práctica ---------- */
  function practica(s, bk) { if (bk && !TEMARIO[s].blocks.some(b => b.key === bk)) bk = '';
    const f = Object.assign({ b: '', y: '', st: '', q: '', page: 0 }, bk ? { b: bk } : store.get('pf:' + s, {})), años = [...new Set(DATA[s].map(p => p.y))].sort((a, b) => b - a), PER = 30; let L = [];
    const o = (v, t) => `<option value="${v}">${t}</option>`;
    app.innerHTML = `<div class="cabm practica"><div><p class="migas"><a href="${ruta(s)}">${esc(materia(s).corto)}</a></p><h1>Problemas</h1>
      <div class="filtros"><label>Bloque<select data-f="b">${o('', 'Todos')}${TEMARIO[s].blocks.map(b => o(b.key, b.name)).join('')}</select></label><label>Año<select data-f="y">${o('', 'Todos')}${años.map(y => o(y, y)).join('')}</select></label><label>Estado<select data-f="st">${o('', 'Todos')}${o('new', 'Sin hacer')}${o('bad', 'Mal o a medias')}${o('ok', 'Bien')}${o('expl', 'Con explicación paso a paso')}</select></label><label class="crece">Buscar<input data-f="q" type="search" placeholder="asíntota, plano, Bayes"></label></div></div><div class="mundo">${DECO(s)}${PIEZAS.pieza(s)}</div><i class="raya"></i></div>
      <p class="fila"><span class="muted" data-n role="status"></span><button class="enlace" data-azar>Uno al azar</button></p><ul class="indice doble" data-l></ul><p class="fila" data-pg></p>`;
    $$('[data-f]').forEach(i => { i.value = f[i.dataset.f]; i.addEventListener(i.tagName === 'INPUT' ? 'input' : 'change', () => { f[i.dataset.f] = i.value; f.page = 0; pinta(); }); });
    function pinta() {
      store.set('pf:' + s, f); const q = norm(f.q); L = DATA[s].filter(p => { const g = prog.grades[gk(p)]; return (!f.b || p.b === f.b) && (!f.y || +f.y === p.y) && (!f.st || (f.st === 'expl' ? EXPL[gk(p)] : f.st === 'new' ? g === undefined : f.st === 'ok' ? g === 2 : g === 0 || g === 1)) && (!q || norm(`${p.t} ${p.c} ${p.y}`).includes(q)); }).sort((a, b) => b.y - a.y || a.id.localeCompare(b.id, undefined, { numeric: true }));
      const n = Math.ceil(L.length / PER); f.page = Math.min(f.page, Math.max(0, n - 1)); en('[data-n]').textContent = L.length === 1 ? '1 problema' : `${L.length} problemas`;
      en('[data-l]').innerHTML = L.slice(f.page * PER, (f.page + 1) * PER).map(p => { const g = prog.grades[gk(p)]; return `<li><a href="#/${s}/problema/${p.id}"><span class="corta">${esc(resumen(p))}</span><i></i><em>${g === undefined ? '' : `<b class="g${g}">${NOTA[g]}</b> `}${esc(p.c)} ${p.y}</em></a></li>`; }).join('') || '<li class="muted">Ningún problema coincide. Quita algún filtro.</li>';
      en('[data-pg]').innerHTML = n > 1 ? `<button class="enlace" data-p="-1" ${f.page ? '' : 'disabled'}>Anteriores</button><span class="muted">${f.page + 1} de ${n}</span><button class="enlace" data-p="1" ${f.page < n - 1 ? '' : 'disabled'}>Siguientes</button>` : ''; $$('[data-p]').forEach(b => b.onclick = () => { f.page += +b.dataset.p; pinta(); scrollTo(0, 0); });
    }
    en('[data-azar]').onclick = () => { if (L.length) location.hash = `#/${s}/problema/${L[Math.floor(Math.random() * L.length)].id}`; }; pinta();
  }

  function problema(s, id) {
    const p = byId[s + ':' + id]; if (!p) return nada(); const pf = store.get('pf:' + s, {}), L = DATA[s].filter(x => !pf.b || x.b === pf.b).sort((a, b) => b.y - a.y || a.id.localeCompare(b.id, undefined, { numeric: true })), i = L.findIndex(x => x.id === id);
    app.innerHTML = `<p class="migas"><a href="#/${s}/practica">Practicar ${esc(materia(s).corto)}</a></p><h1>${esc(p.c)} ${p.y}</h1>
      <article class="prob"><header class="hcab"><span>${NOMB[p.b]}${p.o ? `, opción ${p.o}` : ''}</span><span>${String(pts(p)).replace('.', ',')} puntos</span></header>${img(p, 'e', 'Enunciado: ' + p.t.slice(0, 300))}
      <div class="fila"><button class="btn" data-ver>Ver la solución paso a paso</button><span class="muted">Inténtalo antes en papel.</span></div><div data-sol hidden></div><div data-esc hidden>${escaneada(p, 'Solución')}</div>${botones('data-gr', prog.grades[gk(p)])}</article>
      <p class="fila entre">${L[i - 1] ? `<a href="#/${s}/problema/${L[i - 1].id}">Anterior</a>` : '<span></span>'}<a href="#/${s}/examen/${encodeURIComponent(p.x)}">Examen completo</a>${L[i + 1] ? `<a href="#/${s}/problema/${L[i + 1].id}">Siguiente</a>` : '<span></span>'}</p>`;
    en('[data-ver]').onclick = ev => { const d = en('[data-sol]'); d.hidden = en('[data-esc]').hidden = false; ev.target.parentElement.remove(); SOL.monta(d, p); d.scrollIntoView({ block: 'start', behavior: PIEZAS.QUIETO() ? 'auto' : 'smooth' }); };
    en('[data-gr]').onclick = ev => { const b = ev.target.closest('[data-g]'); if (!b) return; prog.grades[gk(p)] = +b.dataset.g; guardaProg(); pon(en('[data-gr]'), b); };
  }

  /* ---------- tablas y formulario ---------- */
  const FORM = [
    ['Álgebra', [['Inversa', 'A^{-1}=\\frac{1}{|A|}(\\text{Adj}A)^t'], ['Inversa 2×2', '\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}'], ['Determinantes', '|AB|=|A||B|,\\ |kA|=k^n|A|,\\ |A^{-1}|=\\tfrac{1}{|A|}'], ['Rouché', '\\text{rg}A=\\text{rg}A^*=n\\Rightarrow SCD;\\ \\lt n\\Rightarrow SCI;\\ \\neq\\Rightarrow SI'], ['Cramer', 'x_i=\\frac{|A_i|}{|A|}']]],
    ['Geometría', [['Producto escalar', '\\vec u\\cdot\\vec v=|\\vec u||\\vec v|\\cos\\alpha'], ['Área del triángulo', 'S=\\tfrac12|\\overrightarrow{AB}\\times\\overrightarrow{AC}|'], ['Volumen del tetraedro', 'V=\\tfrac16|[\\overrightarrow{AB},\\overrightarrow{AC},\\overrightarrow{AD}]|'], ['Punto a plano', '\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}'], ['Punto a recta', '\\frac{|\\overrightarrow{AP}\\times\\vec v|}{|\\vec v|}'], ['Rectas que se cruzan', '\\frac{|[\\overrightarrow{PQ},\\vec u,\\vec v]|}{|\\vec u\\times\\vec v|}'], ['Ángulo recta y plano', '\\sin\\alpha=\\frac{|\\vec v\\cdot\\vec n|}{|\\vec v||\\vec n|}']]],
    ['Derivadas', [['Potencia', "(x^n)'=n\\,x^{n-1}"], ['Raíz', "(\\sqrt x)'=\\frac{1}{2\\sqrt x}"], ['Exponencial', "(e^x)'=e^x,\\quad (a^x)'=a^x\\ln a"], ['Logaritmo', "(\\ln x)'=\\frac1x,\\quad (\\log_a x)'=\\frac{1}{x\\ln a}"], ['Seno y coseno', "(\\sin x)'=\\cos x,\\quad (\\cos x)'=-\\sin x"], ['Tangente', "(\\tan x)'=\\frac{1}{\\cos^2x}=1+\\tan^2x"], ['Arcos', "(\\arcsin x)'=\\frac{1}{\\sqrt{1-x^2}},\\quad (\\arctan x)'=\\frac{1}{1+x^2}"], ['Producto', "(f\\,g)'=f'g+f\\,g'"], ['Cociente', "\\left(\\frac fg\\right)'=\\frac{f'g-f\\,g'}{g^2}"], ['Regla de la cadena', "\\big(f(g(x))\\big)'=f'(g(x))\\,g'(x)"]]],
    ['Integrales inmediatas', [['Potencia', '\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C\\ \\ (n\\neq-1)'], ['Uno partido por x', '\\int\\frac1x\\,dx=\\ln|x|+C'], ['Exponencial', '\\int e^x\\,dx=e^x+C,\\quad \\int a^x\\,dx=\\frac{a^x}{\\ln a}+C'], ['Seno', '\\int\\sin x\\,dx=-\\cos x+C'], ['Coseno', '\\int\\cos x\\,dx=\\sin x+C'], ['Tangente', '\\int\\frac{1}{\\cos^2x}\\,dx=\\tan x+C'], ['Arco seno', '\\int\\frac{1}{\\sqrt{1-x^2}}\\,dx=\\arcsin x+C'], ['Arco tangente', '\\int\\frac{1}{1+x^2}\\,dx=\\arctan x+C'], ['Con la derivada dentro', "\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+C"]]],
    ['Análisis', [['Tangente', "y-f(a)=f'(a)(x-a)"], ['Número e', '\\lim f^g=e^{\\lim g(f-1)}\\ (1^\\infty)'], ["L'Hôpital", "\\lim\\frac fg=\\lim\\frac{f'}{g'}"], ['Asíntota oblicua', 'm=\\lim\\frac{f(x)}{x},\\ n=\\lim(f(x)-mx)'], ['Por partes', '\\int u\\,dv=uv-\\int v\\,du'], ['Barrow', '\\int_a^b f=F(b)-F(a)'], ['Teorema fundamental', "\\left(\\int_a^{g(x)}f(t)dt\\right)'=f(g(x))g'(x)"]]],
    ['Probabilidad y estadística', [['Unión', 'P(A\\cup B)=P(A)+P(B)-P(A\\cap B)'], ['Condicionada', 'P(A|B)=\\frac{P(A\\cap B)}{P(B)}'], ['Bayes', 'P(A_i|B)=\\frac{P(A_i)P(B|A_i)}{\\sum_j P(A_j)P(B|A_j)}'], ['Binomial', 'P(X=k)=\\binom nk p^kq^{n-k},\\ \\mu=np,\\ \\sigma=\\sqrt{npq}'], ['Tipificar', 'Z=\\frac{X-\\mu}{\\sigma}'], ['Media muestral', '\\bar X\\sim N\\left(\\mu,\\frac{\\sigma}{\\sqrt n}\\right)'], ['Intervalo de la media', '\\bar x\\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt n}'], ['Tamaño de la muestra', 'n\\ge\\left(\\frac{z_{\\alpha/2}\\sigma}{E}\\right)^2'], ['Intervalo de la proporción', '\\hat p\\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}']]]];
  // la curva de la normal entre dos valores, en el dibujo de 640 de ancho
  const CAMPANA = (a, b) => { let d = ''; for (let i = 0; i <= 60; i++) { const x = a + (b - a) * i / 60; d += `${i ? 'L' : 'M'}${(320 + x * 78).toFixed(1)},${(270 - Math.exp(-x * x / 2) * 226).toFixed(1)}`; } return d; };
  function tablas() {
    const c = v => M.Phi(v).toFixed(4).replace('.', ','), D = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    app.innerHTML = `<h1>Tablas y formulario</h1><section class="calc-n"><h2>Normal N(0, 1)</h2><div class="norm"><div class="camp"><svg viewBox="0 0 640 316" data-camp role="img" aria-label="Campana de la normal con el área elegida pintada"><path class="a" data-area/><path class="c" d="${CAMPANA(-4, 4)}"/><path class="e" d="M8,270H632"/>${[-3, -2, -1, 0, 1, 2, 3].map(v => `<text x="${320 + v * 78}" y="300">${String(v).replace('-', '−')}</text>`).join('')}<g data-asa><path class="m" d="M0,270V34"/><circle r="15" cy="270"/></g></svg></div><div><div class="filtros"><label>z<input type="number" step="0.01" value="1.96" data-z></label><label>P(Z ≤ z)<input type="number" step="0.0001" min="0" max="1" value="0.975" data-p></label></div><div class="areas" role="group" aria-label="Área que se pinta">${[0, 1, 2].map(i => `<button data-ar="${i}" aria-pressed="${!i}"><span></span><b></b></button>`).join('')}</div></div></div>
      <div class="tw"><table class="t"><thead><tr><th scope="col">Confianza</th>${[80, 90, 95, 98, 99].map(x => `<th scope="col">${x} %</th>`).join('')}</tr></thead><tbody><tr><th scope="row">Valor crítico</th>${[.8, .9, .95, .98, .99].map(x => `<td>${M.invPhi(1 - (1 - x) / 2).toFixed(3).replace('.', ',')}</td>`).join('')}</tr></tbody></table></div>
      <details class="mas"><summary>Tabla completa de P(Z ≤ z)</summary><div class="tw ztable" tabindex="0"><table class="t"><thead><tr><th scope="col">z</th>${D.map(d => `<th scope="col">0,0${d}</th>`).join('')}</tr></thead><tbody>${Array.from({ length: 40 }, (_, r) => `<tr><th scope="row">${(r / 10).toFixed(1).replace('.', ',')}</th>${D.map(d => `<td data-zc="${(r / 10 + d / 100).toFixed(2)}">${c(r / 10 + d / 100)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details></section>
      <div class="forms">${FORM.map(([n, l]) => `<section><h2>${n}</h2>${l.map(([a, b]) => `<div class="formula"><span>${a}</span><span>$${/frac|binom|int|lim/.test(b) ? '\\displaystyle ' : ''}${b}$</span></div>`).join('')}</section>`).join('')}</div>`;
    let area = 0; const z = en('[data-z]'), p = en('[data-p]'), upd = de => { if (de === 'p' && +p.value > 0 && +p.value < 1) z.value = M.invPhi(+p.value).toFixed(2); const v = +z.value; if (de !== 'p') p.value = M.Phi(v).toFixed(4); const t = Math.abs(v), k = x => String(x).replace('.', ',').replace('-', '−'); [[`P(Z ≤ ${k(v)})`, c(v)], [`P(Z ≥ ${k(v)})`, c(-v)], [`P(−${k(t)} ≤ Z ≤ ${k(t)})`, (2 * M.Phi(t) - 1).toFixed(4).replace('.', ',')]].forEach(([a, b], i) => { const e = en(`[data-ar="${i}"]`); e.firstChild.textContent = a; e.lastChild.textContent = b; e.setAttribute('aria-pressed', i === area); }); const w = Math.max(-4, Math.min(4, v)), [d, h] = [[-4, w], [w, 4], [-Math.abs(w), Math.abs(w)]][area]; en('[data-area]').setAttribute('d', h > d ? `${CAMPANA(d, h)}V270H${320 + d * 78}Z` : ''); en('[data-asa]').setAttribute('transform', `translate(${320 + w * 78},0)`); $$('[data-zc]').forEach(d => d.classList.toggle('hl', d.dataset.zc === Math.min(3.99, t).toFixed(2))); };
    z.oninput = () => upd('z'); p.oninput = () => upd('p'); $$('[data-ar]').forEach(b => { b.onclick = () => { area = +b.dataset.ar; upd('z'); }; });
    const G = en('[data-camp]'), lleva = e => { const r = G.getBoundingClientRect(); z.value = Math.max(-3.99, Math.min(3.99, ((e.clientX - r.left) / r.width * 640 - 320) / 78)).toFixed(2); upd('z'); }; G.onpointerdown = e => { G.setPointerCapture(e.pointerId); lleva(e); G.onpointermove = lleva; }; G.onpointerup = G.onpointercancel = () => { G.onpointermove = null; };
    upd('z'); N.montar(app);
  }

  // Quien llama espera antes a datos() (o a cargar('graficos') en tablas)
  window.MATES = { dim, hoja, resumen, datos, examen, practica, problema, tablas, relacionados, img, gk, rotulo, NOTA, get EX() { return EX; }, para: () => clearInterval(reloj) };
})();
