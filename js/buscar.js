/* Buscador: se abre desde cualquier pantalla con la lupa, con «/» o con Ctrl+K. Busca materias, lecciones, apartados y palabras clave (data/buscar.js,
   que se genera con herramientas/generar-indice.mjs), exámenes («lengua madrid 2025») y pantallas de la web. Si no hay nada, ofrece preguntarlo.
   BUSCA.abre(texto) lo abre; BUSCA.reciente(m, t) apunta por dónde vas; BUSCA.recientes() lo devuelve. */
(function () {
  'use strict';
  const { $, $$, esc, norm, store, aj, cargar, esMates, temasDe, tema, ruta, visto, misMaterias } = N;
  const limpio = s => norm(String(s)).replace(/[^a-z0-9ñ]+/g, ' ').trim(), HUECAS = new Set('de del la el los las un una y en a al con por para que es o se su lo'.split(' '));
  const PAGINAS = [['Laboratorio', '#/laboratorio', 'laboratorios simulador simulacion interactivo experimento jugar retos'], ['Exámenes de otros años', '#/examenes', 'examenes pau evau ebau modelos convocatorias'], ['Tarjetas de repaso', '#/repaso', 'tarjetas repasar flashcards memorizar'], ['Calcular mi nota', '#/nota', 'nota de corte admision media ponderar calculadora'], ['Cómo es la PAU', '#/pau', 'selectividad fases formato duracion ortografia'], ['Tablas y formulario', '#/tablas', 'tabla normal derivadas integrales inmediatas formulas regla producto cociente cadena bayes binomial'], ['Problemas resueltos de Matemáticas II', '#/mat/practica', 'problemas practicar'], ['Problemas resueltos de Matemáticas CCSS', '#/cs/practica', 'problemas practicar sociales'], ['Elegir mis materias', '#/elegir', 'materias cambiar'], ['Ajustes', '#/ajustes', 'tema oscuro claro copia de seguridad ia comunidad'], ['Privacidad', '#/privacidad', 'datos cookies proteccion'], ['Universalis', '#/universalis', 'horario agenda organizacion app'], ['Laboratorio IA', '#/ia-lab', 'ia lab inteligencia artificial aprender red neuronal neuronas aprendizaje refuerzo programa descargar'], ['Créditos', '#/creditos', 'fuentes licencias']];
  // cómo se llama cada materia y cada comunidad cuando alguien escribe deprisa
  const ALIAS = { mat: 'mates 2 ii', cs: 'mates sociales aplicadas ccss', historia: 'historia espana', arte: 'historia del arte', empresa: 'economia empresa emprendimiento', dibujo: 'dibujo tecnico', generales: 'ciencias generales', filosofia: 'historia filosofia', geologia: 'geologia ambientales', lengua: 'lengua castellana literatura sintaxis', ingles: 'english', frances: 'francais', aleman: 'deutsch', biologia: 'bio', quimica: 'quimica' };
  const DE = { catalan: 'catalunya', valenciano: 'comunidad-valenciana', gallego: 'galicia', euskera: 'pais-vasco' };   // las lenguas cooficiales se examinan en su comunidad
  let caja, q, lista, F = null, foco = null;

  function ficha() {   // cada cosa que se puede encontrar, con sus palabras ya limpias
    if (F && F.completa) return F; F = []; F.completa = !!window.BUSCAR; const mias = misMaterias();
    for (const M of MATERIAS) { const p = mias.includes(M.id) ? 1.5 : 0, al = limpio(`${M.nombre} ${M.corto} ${ALIAS[M.id] || ''}`); F.push({ k: 'm', m: M.id, a: limpio(M.nombre), b: al, mat: al, p: p + 4 });
      for (const t of temasDe(M.id)) { F.push({ k: 't', m: M.id, t: t.id, a: limpio(t.titulo), b: limpio(`${t.sub} ${t.bloque}`), mat: al, p: p + 1 });
        ((window.BUSCAR || {})[M.id] || {})[t.id]?.forEach((s, i) => F.push({ k: 's', m: M.id, t: t.id, i, tx: s[0], cl: s[1], a: limpio(s[0]), b: limpio(s[1]), mat: al, p })); } }
    for (const [n, x] of Object.entries(window.LABS || {})) F.push({ k: 'l', n, m: x[2], a: limpio(x[1]), b: limpio(`${x[3] ? (tema(x[2], x[3]) || {}).titulo || '' : ''} laboratorio`), mat: limpio(materia(x[2]).nombre), p: mias.includes(x[2]) ? 2.5 : 1 });
    return F;
  }
  const trozo = (s, w) => s === w ? 3 : s.startsWith(w) ? 2 : w.length > 3 && s.includes(w) ? 1 : 0;
  const casa = (texto, w) => { if (!texto) return 0; let m = 0; for (const s of texto.split(' ')) { const v = trozo(s, w); if (v > m) { m = v; if (v === 3) break; } } return m; };
  function encuentra(txt, tope = 14, floja = false) {
    const nq = limpio(txt), P = nq.split(' ').filter(w => w && !HUECAS.has(w)); if (!P.length) return []; const R = [];
    for (const f of ficha()) { let n = f.p, ok = true, propia = false; for (const w of P) { const a = casa(f.a, w), b = a === 3 ? 0 : casa(f.b, w), c = casa(f.mat, w); if (a || b) { propia = true; n += Math.max(a * 4, b * 2); } else if (c > 1 && f.k !== 'm') n += c; else if (floja) n -= 5; else { ok = false; break; } } if (!ok || !propia) continue; if (f.a === nq) n += 12; else if (f.a.startsWith(nq)) n += 6; else if (P.length > 1 && f.a.includes(nq)) n += 5; R.push({ f, n }); }
    R.sort((x, y) => y.n - x.n); const vistos = {}, out = []; for (const r of R) { const k = `${r.f.m}:${r.f.t || ''}`; if (r.f.t && (vistos[k] = (vistos[k] || 0) + 1) > 2) continue; out.push(r.f); if (out.length >= tope) break; } return out.length || floja || P.length < 2 ? out : Object.assign(encuentra(txt, 6, true), { floja: true });
  }
  /* «lengua madrid 2025»: la materia y la comunidad se sacan de lo que pone; sin decirla, la de Ajustes */
  function examenes(txt) {
    const nq = ` ${limpio(txt)} `, y = (nq.match(/ (19|20)\d\d /) || [''])[0].trim(), pide = /exam|modelo|ordinaria|convocatoria|evau|ebau|\bpau\b|criterio/.test(nq), C = COMUNIDADES.find(c => limpio(c.nombre).split(' ').some(w => w.length > 4 && w !== 'comunidad' && nq.includes(` ${w} `)));
    if (!y && !pide && !C) return []; const M = [...MATERIAS].map(x => { const w = limpio(`${x.nombre} ${x.corto} ${ALIAS[x.id] || ''}`).split(' ').filter(z => !HUECAS.has(z)); return { x, n: nq.trim().split(' ').filter(z => z.length > 1 && !/^\d+$/.test(z)).reduce((s, z) => s + (w.includes(z) ? 2 : z.length > 3 && w.some(v => v.startsWith(z)) ? 1 : 0), 0) - (x.grupo === 'Lengua cooficial' && !(C && C.id === DE[x.id]) ? 1 : 0) }; }).filter(r => r.n > 0).sort((a, b) => b.n - a.n), S = M.length ? M.filter(r => r.n === M[0].n).slice(0, 3).map(r => r.x) : y || pide ? misMaterias().slice(0, 4).map(materia) : [];
    return S.map(m => ({ m: m.id, c: C || COMUNIDADES.find(c => c.id === DE[m.id]) || COMUNIDADES.find(c => c.id === aj.comunidad), y }));
  }

  const marca = (t, P) => { let s = esc(t); for (const w of P) if (w.length > 1) { const L = [...norm(t)], i = L.join('').length === t.length ? norm(t).search(new RegExp(`(^|[^a-z0-9ñ])${w}`)) : -1; if (i >= 0) { const j = i + (/[a-z0-9ñ]/.test(norm(t)[i]) && norm(t).startsWith(w, i) ? 0 : 1); s = `${esc(t.slice(0, j))}<mark>${esc(t.slice(j, j + w.length))}</mark>${esc(t.slice(j + w.length))}`; break; } } return s; };
  const li = (href, m, t, s, d = '') => `<li><a href="${href}" ${m ? `style="--k:${PIEZAS.color(m)}"` : ''}>${m ? PIEZAS.pieza(m, 'fija') : '<i class="nada-p"></i>'}<span>${t}${s ? `<small>${s}</small>` : ''}</span>${d}</a></li>`;
  const grupo = (t, l) => l.length ? `<section><h2>${t}</h2><ul>${l.join('')}</ul></section>` : '';
  function pinta() {
    const v = q.value.trim(), P = limpio(v).split(' ').filter(w => w && !HUECAS.has(w)); lista.scrollTop = 0;
    if (!P.length) { const R = recientes().slice(0, 4); lista.innerHTML = grupo('Por donde ibas', R.map(r => li(ruta(r.m, r.t), r.m, esc(tema(r.m, r.t).titulo), esc(materia(r.m).corto)))) + grupo('Mis materias', misMaterias().map(m => li(ruta(m), m, esc(materia(m).nombre), ''))) + grupo('Otras pantallas', PAGINAS.map(p => li(p[1], '', p[0], ''))); return; }
    const H = encuentra(v), E = examenes(v), nq = limpio(v), G = PAGINAS.filter(p => P.every(w => casa(limpio(p[0]) + ' ' + p[2], w)));
    const filas = H.map(f => f.k === 'm' ? li(ruta(f.m), f.m, marca(materia(f.m).nombre, P), `${temasDe(f.m).length ? `${temasDe(f.m).length} lecciones` : 'Exámenes de otros años'}`) : f.k === 't' ? li(ruta(f.m, f.t), f.m, marca(tema(f.m, f.t).titulo, P), esc(materia(f.m).corto)) : f.k === 'l' ? li(`#/laboratorio/${f.n}`, f.m, marca(LABS[f.n][1], P), `Laboratorio de ${esc(materia(f.m).corto)}`) : li(`${ruta(f.m, f.t)}/apuntes/${f.i + 1}`, f.m, marca(f.tx, P), `${esc(materia(f.m).corto)}, en «${esc(tema(f.m, f.t).titulo)}»${clave(f, P)}`));
    const ex = E.map(e => li(`#/examenes/${e.m}/${e.c.id}${e.y ? `/${e.y}` : ''}`, e.m, `Exámenes de ${esc(materia(e.m).corto)}${e.y ? ` de ${e.y}` : ''}`, esc(e.c.nombre)));
    lista.innerHTML = grupo('Exámenes', ex) + grupo(H.floja ? 'Lo más parecido' : ex.length || G.length ? 'Lecciones' : 'Resultados', filas) + grupo('Otras pantallas', G.map(p => li(p[1], '', p[0], ''))) + (!H.floja && H.length + ex.length + G.length > 3 && !/\?|^(que|como|por que|cual|cuando|quien) /.test(nq) ? '' : `<p class="fila"><button class="btn hueco" data-preg>Preguntar «${esc(v.length > 42 ? v.slice(0, 40) + '…' : v)}»</button></p>`);
    const b = $('[data-preg]', lista); if (b) b.onclick = () => { cierra(false); APP.asiste().then(A => A.preguntar(v)); };
  }
  const clave = (f, P) => { const k = P.find(w => !casa(f.a, w) && casa(f.b, w)); if (!k) return ''; const t = f.cl.split('|').find(x => casa(limpio(x), k)); return t ? `: ${marca(t, [k])}` : ''; };

  function crea() {
    caja = document.createElement('dialog'); caja.className = 'busca'; caja.setAttribute('aria-label', 'Buscar'); caja.innerHTML = `<form role="search"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5,4a6.5,6.5 0 1 0 0,13a6.5,6.5 0 1 0 0,-13M15.5,15.5L20,20"/></svg><input type="search" aria-label="Buscar lecciones, exámenes o pantallas" placeholder="Bayes, Goya, lengua madrid 2025" autocomplete="off" enterkeyhint="search"><button type="button" class="enlace" data-x>Cerrar</button></form><div class="busca-l" tabindex="-1"></div>`;
    document.body.append(caja); q = $('input', caja); lista = $('.busca-l', caja); q.oninput = pinta; $('[data-x]', caja).onclick = () => cierra(); $('form', caja).onsubmit = e => { e.preventDefault(); const a = $('a', lista); if (a) a.click(); };
    caja.addEventListener('click', e => { if (e.target === caja) cierra(); else if (e.target.closest('a')) cierra(false); }); caja.addEventListener('cancel', e => { e.preventDefault(); cierra(); });
    caja.addEventListener('keydown', e => { if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return; const A = $$('a,[data-preg]', lista), i = A.indexOf(document.activeElement), j = i + (e.key === 'ArrowDown' ? 1 : -1); if (!A.length) return; e.preventDefault(); if (j < 0) q.focus(); else A[Math.min(j, A.length - 1)].focus(); });
  }
  function abre(v = '') { if (!caja) crea(); if (caja.open) return q.focus(); foco = document.activeElement; q.value = v; pinta(); caja.showModal(); q.focus(); q.select(); if (!window.BUSCAR) cargar('buscar').then(() => { F = null; if (caja.open && q.value) pinta(); }).catch(() => { }); }
  function cierra(vuelve = true) { if (!caja || !caja.open) return; caja.close(); if (vuelve && foco && foco.isConnected) foco.focus({ preventScroll: true }); }

  const recientes = () => store.get('reciente', []).filter(r => materia(r.m) && tema(r.m, r.t)); const reciente = (m, t) => { store.set('reciente', [{ m, t }, ...recientes().filter(r => r.m !== m || r.t !== t)].slice(0, 8)); };
  document.addEventListener('keydown', e => { const esc_ = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable; if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !esc_ && !e.ctrlKey && !document.querySelector('dialog[open]'))) { e.preventDefault(); abre(); } });
  document.addEventListener('click', e => { const b = e.target.closest('[data-buscar]'); if (b) abre(); });
  window.BUSCA = { abre, cierra, encuentra, examenes, reciente, recientes, refresca: () => { F = null; } };
})();
