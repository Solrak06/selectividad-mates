/* Núcleo: almacenamiento, ajustes, carga bajo demanda y lista única de temas de todas las materias. */
(function () {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  /* ---------- almacenamiento (prefijo sm:, el mismo que tenía la web de mates) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('sm:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('sm:' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    borra() { try { Object.keys(localStorage).filter(k => k.startsWith('sm:')).forEach(k => localStorage.removeItem(k)); } catch (e) { } },
  };
  const DEF = { tema: 'claro', comunidad: 'madrid', materias: [], niveles: {}, fecha: '', dias: [1, 2, 3, 4, 5], minutos: 80, ia: { tipo: 'no', url: '', clave: '', modelo: '' } };
  const aj = Object.assign({}, DEF, store.get('ajustes', {}));
  aj.materias = aj.materias.filter(id => materia(id)); if (!COMUNIDADES.some(c => c.id === aj.comunidad)) aj.comunidad = 'madrid';
  const guardaAj = () => store.set('ajustes', aj);
  const prog = Object.assign({ grades: {}, exams: {}, seen: {} }, store.get('progress', {}));
  const guardaProg = () => store.set('progress', prog);
  const hoy = () => PLAN.iso(new Date());

  /* ---------- carga bajo demanda: funciona igual abriendo el archivo que en un servidor ---------- */
  const T = f => `js/temario/${f}.js`;
  const GRUPOS = {
    formulas: ['vendor/katex/katex.min.js', 'vendor/katex/contrib/auto-render.min.js'],
    graficos: ['js/plot.js', 'js/widgets.js', 'js/widgets2.js'],
    mates: ['algebra', 'geometria', 'analisis1', 'analisis2', 'probabilidad', 'estadistica', 'sesiones'].map(T),
    problemas: ['js/guias.js', 'data/mat.js', 'data/cs.js', 'data/explicaciones.js'],
    figuras: ['data/figuras.js'],
    renglones: ['data/renglones.js'], 'movil-mat': ['data/movil-mat.js'], 'movil-cs': ['data/movil-cs.js'],
    pdfs: ['js/examenes.js', 'data/examenes.js'],
    calculo: ['js/calculo.js'],
    cerebro: ['js/cerebro.js'],
  };
  const hechos = {};
  const script = src => hechos[src] || (hechos[src] = new Promise((ok, mal) => { const s = document.createElement('script'); s.src = src; s.async = false; s.onload = ok; s.onerror = () => { delete hechos[src]; s.remove(); mal(new Error('No se pudo cargar ' + src)); }; document.head.appendChild(s); }));
  const cargar = (...g) => Promise.all(g.flatMap(x => GRUPOS[x]).map(script));

  /* ---------- temas ---------- */
  const esMates = id => id === 'mat' || id === 'cs';
  const cache = {};
  function temasDe(id) {
    if (cache[id]) return cache[id];
    if (esMates(id)) return cache[id] = TEMARIO[id].blocks.flatMap(b => b.groups.flatMap(g => g.topics.filter(t => TITULOS[t]).map(t => ({ id: t, titulo: TITULOS[t][0], sub: TITULOS[t][1], bloque: b.name, b: b.key }))));
    return cache[id] = (TEMAS[id] || []).map(t => ({ id: t.id, titulo: t.titulo, sub: t.idea, bloque: t.bloque }));
  }
  const tema = (m, t) => temasDe(m).find(x => x.id === t);
  const ruta = (m, t) => `#/m/${m}${t ? '/' + t : ''}`;
  const visto = (m, t) => !!prog.seen[`${m}:${t}`];
  function marca(m, t, si) { const k = `${m}:${t}`; if (si) prog.seen[k] = hoy(); else delete prog.seen[k]; guardaProg(); }
  const siguiente = m => temasDe(m).find(t => !visto(m, t.id)) || null;
  const misMaterias = () => (aj.materias.length ? aj.materias : ['mat', 'lengua', 'historia', 'ingles', 'fisica', 'quimica']);
  const comunidad = () => COMUNIDADES.find(c => c.id === aj.comunidad);

  /* ---------- tarjetas ---------- */
  function tarjetasDe(m, t) {
    if (!esMates(m)) { const x = (TEMAS[m] || []).find(y => y.id === t); return x ? x.tarjetas.map((q, i) => ({ k: `${m}:${t}:${i}`, p: lineaTema(q[0]), r: lineaTema(q[1]) })) : []; }
    const x = window.TOPICS && TOPICS[t]; if (!x) return []; const d = document.createElement('template'); d.innerHTML = x.html;
    return [...d.content.querySelectorAll('.quiz .q')].map((q, i) => ({ k: `${m}:${t}:${i}`, p: (q.querySelector(':scope > p')?.innerHTML || '').replace(/^\s*\d+\.\s+/, ''), r: q.querySelector('details p')?.innerHTML || q.querySelector('details')?.innerHTML || '' }));
  }

  /* ---------- plan guardado: se rehace cada día y cuando cambian los ajustes ---------- */
  const fechaEstimada = () => { const d = new Date(), a = d.getMonth() > 5 || (d.getMonth() === 5 && d.getDate() > 7) ? d.getFullYear() + 1 : d.getFullYear(); return `${a}-06-01`; };
  const fechaExamen = () => aj.fecha && aj.fecha > hoy() ? aj.fecha : fechaEstimada();
  function plan(forzar) {
    if (!aj.materias.length) return null;
    const h = hoy(), clave = JSON.stringify([aj.materias, aj.niveles, fechaExamen(), aj.dias, aj.minutos]); let p = store.get('plan', null);
    if (!forzar && p && p.creado === h && p.clave === clave) return p;
    const estudiados = {}; for (const k in prog.seen) estudiados[k] = typeof prog.seen[k] === 'string' ? prog.seen[k] : h;
    p = PLAN.generar({ hoy: h, fecha: fechaExamen(), dias: aj.dias, minutos: aj.minutos, estudiados, materias: aj.materias.map(m => ({ id: m, nivel: aj.niveles[m] || 'normal', temas: temasDe(m).filter(t => !visto(m, t.id)).map(t => t.id) })).filter(m => temasDe(m.id).length) });
    p.creado = h; p.clave = clave; store.set('plan', p); return p;
  }
  const hechas = () => store.get('hechas', {});
  const claveSesion = (f, s) => `${f}|${s.t}|${s.m || ''}|${s.id || ''}`;
  const sesionHecha = (f, s) => s.t === 'tema' ? visto(s.m, s.id) : !!hechas()[claveSesion(f, s)];
  function marcaSesion(f, s, si) { if (s.t === 'tema') return marca(s.m, s.id, si); const h = hechas(); if (si) h[claveSesion(f, s)] = 1; else delete h[claveSesion(f, s)]; store.set('hechas', h); }

  /* ---------- montaje de fórmulas y gráficos ---------- */
  let io = null;
  const teclado = root => $$('.tw,.lam,.katex-display', root).forEach(x => { if (x.scrollWidth > x.clientWidth + 1) x.tabIndex = 0; }); // lo que se desplaza de lado, también con el teclado
  async function montar(root) {
    requestAnimationFrame(() => teclado(root));
    const mates = /\$|\\\(/.test(root.textContent), w = $$('[data-w]', root);
    if (mates) cargar('formulas').then(() => { if (root.isConnected) { formulas(root); teclado(root); } }).catch(() => { });
    if (!w.length) return; await cargar('graficos').catch(() => { }); if (!root.isConnected || !window.W) return;
    if (io) io.disconnect(); io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); const el = e.target; if (el.dataset.mounted) return; el.dataset.mounted = 1; try { W[el.dataset.w](el, el.dataset.o ? JSON.parse(el.dataset.o) : {}); } catch (x) { console.error(x); el.remove(); } }), { rootMargin: '300px 0px' });
    w.forEach(el => W[el.dataset.w] ? io.observe(el) : el.remove());
  }
  const formulas = root => renderMathInElement(root, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '\\(', right: '\\)', display: false }, { left: '$', right: '$', display: false }], throwOnError: false });

  const DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'], MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const fechaLarga = f => { const d = PLAN.deIso(f); return `${DIAS[PLAN.dia(f) - 1]} ${d.getDate()} de ${MESES[d.getMonth()]}`; };
  const TIC = '<svg class="tic" viewBox="0 0 20 16" aria-hidden="true"><path d="M2,9C5,11 6,13 7,14C9,9 13,4 18,1.5" pathLength="1"/></svg>';

  window.N = { $, $$, esc, norm, store, aj, guardaAj, prog, guardaProg, hoy, cargar, esMates, temasDe, tema, ruta, visto, marca, siguiente, misMaterias, comunidad, tarjetasDe, plan, fechaExamen, fechaEstimada, sesionHecha, marcaSesion, montar, formulas, fechaLarga, DIAS, MESES, TIC };
})();
