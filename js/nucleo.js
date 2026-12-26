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
  const DEF = { tema: 'claro', comunidad: 'madrid', materias: [], ia: { tipo: 'no', url: '', clave: '', modelo: '' } };
  const aj = Object.assign({}, DEF, store.get('ajustes', {}));
  aj.materias = aj.materias.filter(id => materia(id)); if (!COMUNIDADES.some(c => c.id === aj.comunidad)) aj.comunidad = 'madrid';
  const guardaAj = () => store.set('ajustes', aj);
  const prog = Object.assign({ grades: {}, exams: {}, seen: {}, test: {} }, store.get('progress', {}));
  const guardaProg = () => store.set('progress', prog);
  // los temas largos se partieron en lecciones: quien ya había visto uno conserva vistas todas sus partes
  { const P = Object.assign({}, prog.partido); let n = 0; for (const m in window.PARTIDO || {}) if (!P[m]) { P[m] = n = 1; for (const t in PARTIDO[m]) if (prog.seen[`${m}:${t}`]) PARTIDO[m][t].forEach(h => { prog.seen[`${m}:${h}`] = prog.seen[`${m}:${t}`]; }); } if (n) { prog.partido = P; guardaProg(); } }
  const hoy = () => REPASO.iso(new Date());

  /* ---------- carga bajo demanda: funciona igual abriendo el archivo que en un servidor ---------- */
  const T = f => `js/temario/${f}.js`;
  const GRUPOS = {
    temas: Object.keys(INDICE).map(m => `js/temas/${m}.js`), // y 'temas-<materia>': las lecciones de esa materia
    formulas: ['vendor/katex/katex.min.js', 'vendor/katex/contrib/auto-render.min.js'],
    formulario: ['vendor/katex/katex.min.js', 'vendor/katex/contrib/auto-render.min.js', 'css/formulas.css', 'js/formulas.js', 'js/formulario.js'], // y 'form-<materia>': las fórmulas de esa materia
    pide: ['js/formulas-pide.js'], // las preguntas sobre fórmulas del asistente
    graficos: ['js/plot.js', 'js/widgets.js'], linea: ['js/linea.js'],
    'lab-ciencias': ['js/lab.js', 'js/lab-apuestas.js', 'js/lab-ciencias.js'], 'lab-mas': ['data/climas.js', 'js/lab.js', 'js/lab-apuestas.js', 'js/lab-mas.js'], 'lab-mates': ['js/lab.js', 'js/lab-apuestas.js', 'js/lab-mates.js'], 'lab-letras': ['js/lab.js', 'js/lab-apuestas.js', 'js/lab-letras.js'], 'lab-artes': ['js/escenas.js', 'js/escenas-musica.js', 'js/lab.js', 'js/lab-apuestas.js', 'js/lab-artes.js'],
    mates: ['algebra', 'geometria', 'analisis1', 'analisis2', 'probabilidad', 'estadistica', 'sesiones-algebra', 'sesiones-geometria', 'sesiones-analisis', 'sesiones-probabilidad', 'sesiones-estadistica'].map(T),
    problemas: ['js/pau.js', 'data/mat.js', 'data/cs.js', 'data/explicaciones.js', ...['mat', 'cs'].flatMap(m => [2027, 2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012, 2011, 2010, 2009, 2008, 2007, 2006, 2005, 2004, 2003, 2002, 2001, 2000].map(y => `data/pau/${m}-${y}.js`))], // data/pau: un archivo por materia y año.
    figuras: ['data/figuras.js'],
    pdfs: ['js/examenes.js', 'data/modelos-madrid.js', 'js/sala.js'], visor: ['vendor/pdfjs/pdf.min.js'], // y 'ex-<materia>': los enlaces de esa materia
    calculo: ['js/calculo.js'], ideas: ['js/ideas.js'], buscar: ['js/ideas.js', 'data/buscar.js'],
    // lo que solo usa parte de la web: se pide al entrar en ella o, si no, cuando el navegador está libre
    estudio: ['data/senala.js', 'js/juegos.js', 'js/sesion.js', 'js/apuntes.js', 'js/camino.js'], carrera: ['css/carrera.css', 'js/carrera.js'], resueltos: ['css/pregunta.css', 'js/sesion.js', 'js/plot.js', 'js/pau.js', 'js/resultado.js', 'js/solucion.js', 'js/pregunta.js', 'js/mates.js'], universalis: ['js/cine.js', 'js/universalis.js'], asistente: ['js/asistente.js'],
    fechas: ['data/fechas-pau.js'], cerebro: ['data/fechas-pau.js', 'data/glosario.js', 'data/repertorio.js', 'data/palabras.js', 'data/arte.js', 'js/casos.js', 'js/cuentas.js', 'js/cerebro.js'], arte: ['data/arte.js'],
    escenas: ['js/iconos.js', 'data/climas.js', 'js/escenas.js', 'js/escenas-mates.js', 'js/escenas-ciencias.js', 'js/escenas-quimica.js', 'js/escenas-bio.js', 'js/escenas-geo.js', 'js/escenas-mundo.js', 'js/escenas-tecno.js', 'js/escenas-dibujo.js', 'js/escenas-mapas.js', 'js/escenas-geografia.js', 'js/escenas-lengua.js', 'js/escenas-figuras.js', 'js/escenas-filosofia.js', 'data/arte.js', 'js/escenas-arte.js', 'js/escenas-empresa.js', 'js/escenas-clasicas.js', 'js/escenas-idiomas.js', 'js/escenas-musica.js', 'js/escenas-taller.js'], mapas: ['data/mapas.js'],
  };
  const FORM = { mat: 'mates', cs: 'mates' }; ['fisica', 'quimica', 'empresa', 'tecnologia', 'dibujo', 'geografia', 'biologia', 'geologia', 'generales', 'lengua', 'ingles', 'frances', 'aleman', 'italiano', 'portugues', 'latin', 'griego', 'catalan', 'valenciano', 'gallego', 'euskera'].forEach(m => { FORM[m] = m; }); // las que tienen formulario
  const conExamen = ['mat', 'cs', 'fisica', 'quimica', 'biologia', 'historia', 'geografia', 'filosofia', 'empresa', 'arte', 'tecnologia', 'geologia', 'generales', 'latin', 'griego', 'lengua', 'ingles', 'dibujo', 'fundamentos', 'movimientos', 'diseno', 'musical', 'escenicas', 'dibujoartistico', 'expresion', 'dibujoaplicado', 'musica', 'dramatica', 'coro', 'italiano', 'frances', 'aleman', 'portugues']; // las que tienen exámenes para hacer aquí, con solución propia: data/pau/<materia>.js
  const nombreForm = m => /^(ingles|frances|aleman|italiano|portugues|latin|griego|catalan|valenciano|gallego|euskera)$/.test(m) ? 'Gramática' : m === 'lengua' ? 'Esquemas' : 'Fórmulas';
  const hechos = {}, rotos = new Set(); addEventListener('error', e => { if (e.filename) rotos.add(e.filename); });
  const script = (src, otra) => hechos[src] || (hechos[src] = new Promise((ok, mal) => { const css = src.endsWith('.css'), s = document.createElement(css ? 'link' : 'script'); if (css) { s.rel = 'stylesheet'; s.href = src; } else { s.src = src; s.async = false; rotos.delete(s.src); } s.onload = () => { if (css || otra || !rotos.has(s.src) && (window.katex || !src.includes('auto-render'))) return ok(); s.remove(); delete hechos[src]; mal(new Error('Se quedó a medias ' + src)); }; s.onerror = () => { s.remove(); if (css && !src.includes('?')) return setTimeout(() => { const o = s.cloneNode(); o.href = src + '?2'; o.onload = ok; o.onerror = () => { o.remove(); delete hechos[src]; mal(new Error('No se pudo cargar ' + src)); }; document.head.appendChild(o); }, 700); delete hechos[src]; mal(new Error('No se pudo cargar ' + src)); }; document.head.appendChild(s); }));
  // 'lec:<materia>:<id>' trae una lección con los dibujos, mapas y fórmulas que usa (js/indice.js), y nada más
  const lec = x => { const [, m, id] = x.split(':'), U = esMates(m) ? LEC_MATES[id] : [((INDICE[m] || []).find(t => t[0] === id) || [])[3] || '']; if (!U) return []; return [...(esMates(m) ? U.slice(1).map(T) : [`js/temas/${m}.js`]), ...LEC_BASE, ...[...U[0]].map(c => LEC_EXTRA[parseInt(c, 36)])]; };
  const ejer = m => CON_EJER[m] === undefined ? [] : ['js/ejercicios.js', ...(CON_EJER[m] ? [m === 'mates' ? 'js/ejercicios/gen-mates.js' : 'js/ejercicios/gen.js'] : []), `js/ejercicios/${m}.js`]; // 'ej-<materia>': los ejercicios del final de cada lección
  const archivos = (...g) => g.flatMap(x => x.startsWith('lec:') ? lec(x) : x.startsWith('ex-') ? [`data/examenes/${x.slice(3)}.js`] : x.startsWith('fondo-') ? [`js/fondo/${x.slice(6)}.js`] : x.startsWith('form-') ? (FORM[x.slice(5)] ? [...GRUPOS.formulario, `data/formulas/${FORM[x.slice(5)]}.js`] : []) : x.startsWith('pau-') ? [`data/pau/${x.slice(4)}.js`] : x.startsWith('glosa-') ? ['js/glosa.js', `data/glosa/${esMates(x.slice(6)) ? 'mates' : x.slice(6)}.js`] : x.startsWith('cur-') ? [`data/curiosidades/${esMates(x.slice(4)) ? 'mates' : x.slice(4)}.js`] : x.startsWith('formex-') ? (/^(mat|cs|fisica|quimica|tecnologia|empresa)$/.test(x.slice(7)) ? [`data/formulas/examenes/${x.slice(7)}.js`] : []) : x.startsWith('ej-') ? ejer(esMates(x.slice(3)) ? 'mates' : x.slice(3)) : x.startsWith('temas-') ? (INDICE[x.slice(6)] ? [`js/temas/${x.slice(6)}.js`] : []) : GRUPOS[x]);
  // si un archivo no llega (un túnel, un cambio de red) se pide otra vez, y con él los que se quedaron a medias por faltarles ese
  const cargar = async (...g) => { const L = archivos(...g), R = await Promise.allSettled(L.map(x => script(x))); if (R.every(r => r.status === 'fulfilled')) return; await new Promise(r => setTimeout(r, 700)); for (const x of L) await script(x, 1); };

  /* ---------- temas ---------- */
  const esMates = id => id === 'mat' || id === 'cs';
  const cache = Object.create(null); // la dirección puede traer cualquier palabra, hasta «constructor»
  function temasDe(id) {
    if (cache[id]) return cache[id]; if (!materia(id)) return [];
    if (esMates(id)) return cache[id] = TEMARIO[id].blocks.flatMap(b => b.groups.flatMap(g => g.topics.filter(t => TITULOS[t]).map(t => ({ id: t, titulo: TITULOS[t][0], sub: TITULOS[t][1], bloque: b.name, b: b.key }))));
    return cache[id] = (INDICE[id] || []).map(([t, titulo, bloque]) => ({ id: t, titulo, bloque, get sub() { return ((window.IDEAS || {})[id] || {})[t] || ''; } }));
  }
  const tema = (m, t) => temasDe(m).find(x => x.id === t);
  const ruta = (m, t) => `#/m/${m}${t ? '/' + t : ''}`;
  const visto = (m, t) => !!prog.seen[`${m}:${t}`];
  function marca(m, t, si) { const k = `${m}:${t}`; if (si) prog.seen[k] = hoy(); else delete prog.seen[k]; guardaProg(); }
  const siguiente = m => temasDe(m).find(t => !visto(m, t.id)) || null;
  const misMaterias = () => (aj.materias.length ? aj.materias : ['mat', 'lengua', 'historia', 'ingles', 'fisica', 'quimica']);
  const comunidad = () => COMUNIDADES.find(c => c.id === aj.comunidad);

  /* ---------- tarjetas ---------- */
  // las palabras guardadas al tocarlas (js/glosa.js) son tarjetas de la lección donde se explican
  const guardadas = (m, t) => Object.entries(store.get('palabras', {})).filter(([k]) => k.startsWith(`${m}:${t}:w:`)).map(([k, [n, d]]) => ({ k, p: `¿Qué es <b>${lineaTema(n)}</b>?`, r: lineaTema(d) }));
  const tarjetasDe = (m, t) => [...deLeccion(m, t), ...guardadas(m, t)];
  function deLeccion(m, t) {
    if (!esMates(m)) { const x = (TEMAS[m] || []).find(y => y.id === t); return x ? x.tarjetas.map((q, i) => ({ k: `${m}:${t}:${i}`, p: lineaTema(q[0]), r: lineaTema(q[1]) })) : []; }
    const S = (window.SESIONES || {})[t]; if (S && S.tarjetas.length) return S.tarjetas.map((q, i) => ({ k: `${m}:${t}:${i}`, p: lineaTema(q[0]), r: lineaTema(q[1]) }));
    const x = window.TOPICS && TOPICS[t]; if (!x) return []; const d = document.createElement('template'); d.innerHTML = x.html;
    return [...d.content.querySelectorAll('.quiz .q')].map((q, i) => ({ k: `${m}:${t}:${i}`, p: (q.querySelector(':scope > p')?.innerHTML || '').replace(/^\s*\d+\.\s+/, ''), r: q.querySelector('details p')?.innerHTML || q.querySelector('details')?.innerHTML || '' }));
  }

  /* ---------- montaje de fórmulas y gráficos ---------- */
  let io = null;
  const teclado = root => $$('.tw,.katex-display', root).forEach(x => { if (x.scrollWidth > x.clientWidth + 1) x.tabIndex = 0; }); // lo que se desplaza de lado, también con el teclado
  async function montar(root) {
    requestAnimationFrame(() => teclado(root));
    const mates = /\$|\\\(/.test(root.textContent), w = $$('[data-w]', root);
    if (mates) cargar('formulas').then(() => { if (root.isConnected) { formulas(root); teclado(root); } }).catch(() => { });
    const lab = n => (window.LABS || {})[n], de = n => (window.LAB || {})[n] || (window.W || {})[n];
    if (!w.length) return; await cargar(...new Set(w.map(el => lab(el.dataset.w) ? 'lab-' + lab(el.dataset.w)[0] : el.dataset.w === 'linea' ? 'linea' : 'graficos'))).catch(() => { }); if (!root.isConnected) return;
    if (io) io.disconnect(); io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); const el = e.target; if (el.dataset.mounted) return; el.dataset.mounted = 1; try { de(el.dataset.w)(el, el.dataset.o ? JSON.parse(el.dataset.o) : {}); } catch (x) { console.error(x); el.remove(); } }), { rootMargin: '300px 0px' });
    w.forEach(el => de(el.dataset.w) ? io.observe(el) : el.remove());
  }
  // el punto o la coma que sigue a una fórmula no se queda solo al principio de la línea siguiente
  const pega = root => $$('.katex', root).forEach(k => { const n = k.parentNode.nextSibling; const x = n && n.nodeType === 3 && /^[.,;:)»?!…]+/.exec(n.data); if (!x) return; n.data = n.data.slice(x[0].length); const B = $$('.base', k); if (B.length > 1) { const s = document.createElement('span'); s.className = 'cola'; s.textContent = x[0]; B.pop().append(s); return; } const g = document.createElement('span'); g.className = 'nw'; k.parentNode.before(g); g.append(k.parentNode, x[0]); });
  // un botón con una fórmula dentro se queda sin nombre para el lector de pantalla: se le pone leído con palabras
  const nombra = root => { if (!window.SESION || !SESION.hablado) return; new Set($$('button .katex', root).map(k => k.closest('button'))).forEach(b => { const c = b.cloneNode(true); $$('.katex', c).forEach(k => { k.replaceWith(` ${SESION.hablado(`$${($('annotation', k) || k).textContent}$`)} `); }); b.setAttribute('aria-label', c.textContent.replace(/\s+/g, ' ').trim()); }); };
  // una molécula larga puede partirse después de un enlace; sin esto se sale de la pantalla del móvil
  const parteQ = t => t.length < 34 ? t : t.replace(/\\mathrm\{((?:[^{}]|\{[^{}]*\})*)\}/g, (m, x) => { const P = x.replace(/\\text\{([–=≡])\}|(?<!\^)([–≡])/g, (q) => q + '\u0001').split('\u0001').filter(Boolean); return P.length < 4 ? m : P.map(p => `\\mathrm{${p}}`).join('\\allowbreak '); });
  const formulas = root => { if (!window.renderMathInElement) return; renderMathInElement(root, { preProcess: parteQ, delimiters: [{ left: '$$', right: '$$', display: true }, { left: '\\(', right: '\\)', display: false }, { left: '$', right: '$', display: false }], throwOnError: false }); pega(root); nombra(root); };

  const TIC = '<svg class="tic" viewBox="0 0 20 16" aria-hidden="true"><path d="M2,9C5,11 6,13 7,14C9,9 13,4 18,1.5" pathLength="1"/></svg>';

  window.N = { $, $$, esc, norm, store, aj, guardaAj, prog, guardaProg, hoy, cargar, archivos, esMates, temasDe, tema, ruta, visto, marca, siguiente, misMaterias, comunidad, tarjetasDe, montar, formulas, TIC, nombreForm, conExamen, conFormulas: Object.keys(FORM) };
})();
