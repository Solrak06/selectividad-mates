/* Vistas y enrutador. Rutas:
   #/  #/materias  #/m/<materia>[/<tema>[/apuntes]]  #/examenes[/<materia>[/<comunidad>]]  #/elegir  #/repaso[/<materia>]
   #/nota  #/pau  #/ajustes  #/universalis  #/tablas  y las de mates: #/mat/examen/…  #/mat/problema/…  #/mat/practica[/bloque]
   #/m/<materia>/<tema> abre la sesión guiada (sesion.js); con /apuntes, el texto entero. */
(function () {
  'use strict';
  const { $, $$, esc, norm, store, aj, guardaAj, prog, guardaProg, hoy, cargar, esMates, temasDe, tema, ruta, visto, marca, siguiente, misMaterias, tarjetasDe, montar, TIC } = N;
  const { pieza, gesto, cara, color, QUIETO } = PIEZAS, app = $('#app'), en = s => app.querySelector(s), L = lineaTema, raizDoc = document.documentElement;
  const pl = (n, u, v) => `${n} ${n === 1 ? u : v}`, K = m => `style="--k:${color(m)}"`;
  const fila = (href, izq, der, extra = '') => `<li><a href="${href}"><span>${izq}</span><i></i><em>${der}</em>${extra}</a></li>`;
  /* La línea del suelo es el progreso: se llena con las lecciones hechas, y en la portada va partida por bloques. */
  const avance = m => { const T = temasDe(m), B = [...new Set(T.map(t => t.bloque))].map(b => { const l = T.filter(t => t.bloque === b); return { b, n: l.length, v: l.filter(t => visto(m, t.id)).length }; }); return { T, B, v: B.reduce((a, x) => a + x.v, 0) }; };
  const parte = (v, n) => n ? +(v / n).toFixed(3) : 0;
  let pase = 0; // cada navegación invalida las cargas pendientes de la anterior

  /* ---------- Inicio: tus materias, y entras en la que quieras ---------- */
  const PROPIO = /^(Platón|Aristóteles|Agustín|Tomás|Descartes|Locke|Hume|Hobbes|Rousseau|Kant|Marx|Nietzsche|Ortega|Arendt|Wittgenstein|Beauvoir|Al-|Reyes|Alfonso|Grecia|Roma|Bizancio|Renacimiento|Le |Isabel|Rouché|España|Europa|Goya|Edad|Antiguo|Segunda|Guerra|Restauración|Transición|Bayes|Gauss|Cramer|Rolle|Mendel|Kepler|Bohr|Faraday|[A-ZÁÉÍÓÚ]{2}|I[^a-z]|DAFO|ADN|B1)/;
  const minus = t => PROPIO.test(t) ? t : t[0].toLowerCase() + t.slice(1);
  function vInicio() {
    const mias = misMaterias().slice(0, 8);
    const de = m => { const T = temasDe(m), v = T.filter(t => visto(m, t.id)).length, a = T.find(t => !visto(m, t.id) && store.get(`ses:${m}:${t.id}`, 0)); return { m, h: materia(m).nombre, p: !T.length ? 'Exámenes de otros años' : v ? `${v} de ${T.length} lecciones hechas` : pl(T.length, 'lección', 'lecciones'), b: 'Entrar', href: ruta(m), x: a ? `<a class="enlace" href="${ruta(m, a.id)}">Seguir con ${esc(minus(a.titulo))}</a>` : '' }; };
    const A = aj.materias.length ? mias.map(de) : [{ m: 'mat', h: 'Selectividad, tema a tema', p: 'Elige tus materias y empieza por donde quieras.', b: 'Elegir mis materias', href: '#/elegir', x: '<a class="enlace" href="#/materias">Verlas todas</a>' }, ...mias.filter(m => m !== 'mat').map(de)];
    app.innerHTML = `<section class="hoy"><div class="tx"><h1></h1><p></p><div class="fila" style="margin:0"><a class="btn"></a><span data-x></span></div></div><div class="gr"></div><div class="suelo"></div><div class="borde" aria-hidden="true"></div><ul class="elenco" aria-label="Otras materias">${A.map((a, i) => `<li data-i="${i}"><button aria-label="${esc(materia(a.m).corto)}: ${esc(a.h)}" title="${esc(materia(a.m).corto)}">${pieza(a.m)}</button></li>`).join('')}</ul></section>`;
    const H = en('h1'), gr = en('.gr'), pon = (i, salta) => { const a = A[i]; H.textContent = a.h; H.className = a.h.length > 62 ? 'muylargo' : a.h.length > 34 ? 'largo' : ''; en('.tx p').textContent = a.p; const b = en('.tx .btn'); b.textContent = a.b; b.href = a.href; en('[data-x]').innerHTML = a.x || ''; en('.hoy').style.setProperty('--k', color(a.m)); en('.borde').innerHTML = avance(a.m).B.map(x => `<i style="flex:${x.n};--p:${parte(x.v, x.n)}"></i>`).join(''); $$('.elenco li', app).forEach((l, j) => { l.hidden = j === i; }); gr.innerHTML = pieza(a.m);
      if (salta && !QUIETO()) gr.firstChild.animate([{ transform: 'translate(-60%,30%) scale(.3)' }, { transform: 'translate(-22%,-34%) scale(.8,.86)', offset: .5 }, { transform: 'none', offset: .82 }, { transform: 'translate(0,2.5%) scale(1.05,.95)', offset: .9 }, { transform: 'none' }], { duration: 620, easing: 'ease-out' }); };
    $$('.elenco li', app).forEach(l => { l.firstChild.onclick = () => { pon(+l.dataset.i, true); en('.tx .btn').focus({ preventScroll: true }); }; }); pon(0);
  }

  /* ---------- Materias ---------- */
  const cuenta = m => { const T = temasDe(m), v = T.filter(t => visto(m, t.id)).length; return !T.length ? 'Exámenes' : v ? `${v} de ${T.length}` : pl(T.length, 'lección', 'lecciones'); };
  const estante = (n, l, c = '') => l.length ? `<section class="estante ${c}" style="--n:${l.length}"><h2>${n}</h2><ul>${l.map(m => `<li ${K(m)}><a href="${ruta(m)}"><div class="pie-z" style="--p:${parte(avance(m).v, temasDe(m).length)}">${pieza(m)}</div><span><strong>${esc(materia(m).corto)}</strong><small>${cuenta(m)}</small></span></a></li>`).join('')}</ul></section>` : '';
  function vMaterias() {
    const mias = aj.materias, G = ['Comunes', 'Segunda lengua extranjera', 'Ciencias y Tecnología', 'Humanidades y Ciencias Sociales', 'General', 'Artes', 'Lengua cooficial'];
    app.innerHTML = `<h1>Materias</h1><div class="filtros"><label class="crece">Buscar un tema<input type="search" data-q placeholder="Bayes, desamortización, efecto fotoeléctrico"></label></div><div data-r role="status"></div><div data-todo>
      ${mias.length ? estante('Las mías', mias, 'mias') : '<p class="fila"><a class="btn" href="#/elegir">Elegir las mías</a></p>'}<div class="estantes">${G.map(g => estante(g, MATERIAS.filter(m => m.grupo === g && !mias.includes(m.id)).map(m => m.id))).join('')}</div></div>`;
    en('[data-q]').onfocus = e => cargar('temas').then(() => { if (e.target.value.trim()) e.target.oninput(e); }).catch(() => { });    // para buscar también dentro de los apuntes
    en('[data-q]').oninput = e => { const q = norm(e.target.value.trim()), r = en('[data-r]'); en('[data-todo]').hidden = q.length > 1; if (q.length < 2) { r.innerHTML = ''; return; }
      const orden = [...mias, ...MATERIAS.map(m => m.id).filter(m => !mias.includes(m))], H = []; for (const m of orden) for (const t of temasDe(m)) { const n = norm(t.titulo), i = n.indexOf(q), T = !esMates(m) && (TEMAS[m] || []).find(x => x.id === t.id); const p = i === 0 ? 4 : i > 0 ? 3 : norm(t.sub + ' ' + t.bloque).includes(q) ? 2 : T && norm(T.secciones.map(s => s.titulo + s.html.replace(/<[^>]+>/g, ' ')).join(' ')).includes(q) ? 1 : 0; if (p) H.push({ m, t, p: p + (mias.includes(m) ? .5 : 0) }); }
      H.sort((a, b) => b.p - a.p); r.innerHTML = H.length ? `<ul class="indice" style="margin-top:20px">${H.slice(0, 25).map(h => fila(ruta(h.m, h.t.id), esc(h.t.titulo), esc(materia(h.m).corto))).join('')}</ul>` : `<p style="margin-top:20px">Ningún tema con «${esc(e.target.value)}». <button class="enlace" data-as>Preguntarlo al asistente</button></p>`; const b = en('[data-as]'); if (b) b.onclick = () => ASIS.preguntar(e.target.value); };
  }

  // la mejor nota de una prueba: «4 de 5»
  const nota = k => { const n = prog.test[k]; return n ? `<span class="nt${n[0] === n[1] ? ' ok' : ''}"><span class="oculto">Prueba: </span>${n[0]} de ${n[1]}</span>` : ''; };
  function vMateria(m) {
    const M_ = materia(m); if (!M_) return vNada(); const { T, B: A, v } = avance(m), s = siguiente(m), B = A.map(x => x.b); let n = 0;
    app.innerHTML = `<div class="cabm"><div><p class="migas"><a href="#/materias">Materias</a></p><h1 class="${M_.nombre.length > 24 ? 'largo' : ''}">${esc(M_.nombre)}</h1>
      <div class="fila">${s ? `<a class="btn" href="${ruta(m, s.id)}">${v || store.get(`ses:${m}:${s.id}`, 0) ? 'Seguir' : 'Empezar'}</a>` : ''}<a class="${s ? 'enlace' : 'btn'}" href="#/examenes/${m}">Exámenes</a>${T.length ? `<a class="enlace" href="#/repaso/${m}">Tarjetas</a>` : ''}${esMates(m) ? `<a class="enlace" href="#/${m}/practica">Problemas</a><a class="enlace" href="#/tablas">Tablas</a>` : ''}</div></div>${pieza(m)}${T.length ? `<nav class="tramos" aria-label="Bloques">${A.map((x, k) => `<button data-b="${k}" style="flex:${x.n} 1 0;--p:${parte(x.v, x.n)}"><i></i><span>${esc(x.b)}<span class="oculto">, ${x.v} de ${x.n}</span></span></button>`).join('')}</nav>` : '<i class="raya"></i>'}</div>
      <div class="temas-m"><div class="camino">${B.map((b, k) => `<section><div class="cab-b"><h2>${esc(b)}</h2><a href="${ruta(m)}/prueba/${k + 1}">${nota(`${m}:b:${b}`) || 'Prueba del bloque'}</a></div><ol>${T.filter(t => t.bloque === b).map(t => { n++; const ya = visto(m, t.id), e = store.get(`ses:${m}:${t.id}`, 0); return `<li class="${ya ? 'ya' : ''}"><a href="${ruta(m, t.id)}" data-t="${t.id}"><b>${ya ? `${TIC}<span class="oculto">hecho</span>` : n}</b><span>${esc(t.titulo)}<small>${L(t.sub || '')}</small></span><em>${ya ? nota(`${m}:${t.id}`) : e ? `Vas por «${SESION.ETAPAS[e] || 'Prueba'}»` : ''}</em></a></li>`; }).join('')}</ol></section>`).join('')}</div>${T.length ? '<div class="vitrina" aria-hidden="true"><div class="marco"><div class="esc-d"></div></div></div>' : ''}</div>`;
    const z = en('.cabm .pz'); if (z && T.length && v === T.length) cara(z, 'abierta'); montar(en('.camino'));
    $$('.tramos button', app).forEach(b => { b.onclick = () => { const h = $$('.camino h2', app)[b.dataset.b]; h.tabIndex = -1; h.focus({ preventScroll: true }); h.closest('section').scrollIntoView({ behavior: QUIETO() ? 'auto' : 'smooth' }); }; });
    if (T.length && innerWidth > 1000) { APUNTES.escaparate(app, m, (s || T[0]).id); }
  }

  /* ---------- Exámenes ---------- */
  const deExamenes = m => materia(m) ? m : materia(store.get('exM', '')) ? store.get('exM', '') : misMaterias()[0] || 'mat';
  const enlista = l => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} y ${l[l.length - 1]}`;
  /* La forma del examen de Madrid, según su modelo oficial: una barra de diez puntos y qué se pide en cada parte. */
  const puntos = n => `${String(n).replace('.', ',')} ${n === 1 ? 'punto' : 'puntos'}`;
  function formaExamen(m) {
    const P = (window.PRUEBA_MADRID || {})[m]; if (!P) return '';
    return `<section class="forma${P.p.length < 5 ? ' fija' : ''}"><h2>Cómo es el examen</h2><div class="diez" aria-hidden="true">${P.p.map(x => `<i style="flex:${x[1]}">${String(x[1]).replace('.', ',')}</i>`).join('')}</div><ol>${P.p.map(x => `<li><b>${puntos(x[1])}</b><span>${esc(x[0])}${x[2] ? `<small>${esc(/^\d/.test(x[2]) ? `Eliges ${x[2]}` : x[2][0].toUpperCase() + x[2].slice(1))}</small>` : ''}</span></li>`).join('')}</ol><p class="muted">Dura 90 minutos. Resumido del <a href="${esc(P.u)}" target="_blank" rel="noopener">modelo oficial de 2027</a>: léelo entero antes del examen.</p></section>`;
  }
  function vExamenes(m, c) {
    m = deExamenes(m); c = COMUNIDADES.some(x => x.id === c) ? c : aj.comunidad; store.set('exM', m);
    const M_ = materia(m), C_ = COMUNIDADES.find(x => x.id === c), mias = misMaterias(), o = (l, s) => l.map(x => `<option value="${x.id}" ${x.id === s ? 'selected' : ''}>${esc(x.corto || x.nombre)}</option>`).join('');
    const R = EXAM.de(m, c), Y = R.años.map(a => a.y).filter(Boolean), otras = COMUNIDADES.filter(x => x.id !== c && EXAM.hay(m).includes(x.id)), viejas = [...new Set(R.años.flatMap(a => a.convs.map(k => k.m)).filter(Boolean))], CORTE = 9;
    const enlace = (a, k) => x => `<a href="${esc(x.u)}" target="_blank" rel="noopener" title="${esc(x.f)}" aria-label="${esc(`${x.t}: ${k.n.toLowerCase()}${a.y ? ` de ${a.y}` : ''}${k.v ? `, ${k.v}` : ''}, en ${x.f}`)}">${esc(x.t)}</a>`;
    const grupo = a => `<section class="año"><h2>${a.y || 'Todos'}</h2><ul class="indice">${a.convs.map(k => `<li class="multi"><span>${esc(k.n)}${k.v ? `, ${esc(k.v)}` : ''}${k.m ? `<small>${esc(k.m)}</small>` : ''}</span><i></i><em>${k.l.map(enlace(a, k)).join(' ')}</em></li>`).join('')}</ul></section>`;
    let propios = ''; if (esMates(m) && c === 'madrid') {
      const A = {}; MATES.EX[m].forEach(e => (A[e.y] = A[e.y] || []).push(e));
      propios = `<h2 class="sep">Para hacer aquí</h2><p class="muted">Con cronómetro, y luego ves cada solución paso a paso. Enunciados y soluciones de Isaac Musat.</p>${Object.keys(A).sort((a, b) => b - a).map(y => `<section class="año"><h2>${y}</h2><ul class="indice">${A[y].map(e => { const r = prog.exams[`${m}:${e.key}`]; return fila(`#/${m}/examen/${encodeURIComponent(e.key)}`, esc(e.c), r ? `<b>${r.score.toFixed(1).replace('.', ',')}</b>` : pl(e.probs.length, 'problema', 'problemas')); }).join('')}</ul></section>`).join('')}<h2 class="sep">Los originales, en PDF</h2>`;
    } else if (c === 'madrid' && (window.PRUEBA_MADRID || {})[m]) propios = '<h2 class="sep">Todos los exámenes</h2>';
    const ofi = R.fuentes.filter(f => f[0] !== 'examenesdepau.com'), ext = R.fuentes.some(f => f[0] === 'examenesdepau.com'), a_ = (t, u) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`, resto = R.años.slice(CORTE), Yr = resto.map(a => a.y).filter(Boolean);
    const intro = R.total ? `<p class="entra">${pl(R.total, 'examen', 'exámenes')}${Y.length > 1 ? `, de ${Math.min(...Y)} a ${Math.max(...Y)}` : ''}.</p><p class="muted fuentes-ex">${ofi.length ? `Enlaces a ${enlista(ofi.map(f => a_(f[0], f[1])))}${ext ? `; lo que falta y las copias, a ${a_('examenesdepau.com', EXAM.web(c, M_.web))}` : ''}.` : `Enlaces a las fichas de ${a_('examenesdepau.com', EXAM.web(c, M_.web))}, con el PDF original.`}${Y.some(y => y < 2025) && Y.some(y => y > 2024) ? ' El examen cambió en 2025: los anteriores sirven para practicar el contenido, no el formato.' : ''}${viejas.length ? ` Donde pone ${enlista(viejas)}, la materia era otra y el temario coincide solo en parte.` : ''}</p>`
      : `<p class="entra">No hemos encontrado exámenes de ${esc(M_.nombre)} en ${esc(C_.nombre)}.${otras.length ? ` Sí los hay de ${otras.slice(0, 6).map(x => `<a href="#/examenes/${m}/${x.id}">${esc(x.nombre)}</a>`).join(', ')}.` : ''}</p>`;
    const F = c === 'madrid' ? formaExamen(m) : '';
    app.innerHTML = `<div class="cabm"><div><h1>Exámenes</h1><div class="filtros"><label>Materia<select data-m><optgroup label="Las mías">${o(MATERIAS.filter(x => mias.includes(x.id)), m)}</optgroup><optgroup label="Todas">${o(MATERIAS.filter(x => !mias.includes(x.id)), m)}</optgroup></select></label><label>Comunidad<select data-c>${o(COMUNIDADES, c)}</select></label></div></div>${pieza(m)}<i class="raya"></i></div><div class="exa${F ? ' dos' : ''}">${F}<div>${propios}${intro}<div>${R.años.slice(0, CORTE).map(grupo).join('')}</div>${resto.length ? `<div data-mas><p class="fila"><button class="btn hueco">Ver también ${Yr.length > 1 ? `de ${Math.min(...Yr)} a ${Math.max(...Yr)}` : Yr[0]}</button></p></div>` : ''}</div></div>`;
    const mas = en('[data-mas]'); if (mas) $('button', mas).onclick = () => { mas.innerHTML = resto.map(grupo).join(''); const h = $('h2', mas); h.tabIndex = -1; h.focus({ preventScroll: true }); };
    en('[data-m]').onchange = e => { location.hash = `#/examenes/${e.target.value}/${c}`; }; en('[data-c]').onchange = e => { location.hash = `#/examenes/${m}/${e.target.value}`; };
  }

  /* ---------- Elegir materias ---------- */
  function vElegir() {
    const G = [...new Set(MATERIAS.map(m => m.grupo))], sel = new Set(aj.materias);
    app.innerHTML = `<h1>Mis materias</h1><p class="entra">Marca las que cursas. Saldrán en el inicio y las primeras en las listas.</p><form class="preparar">
      ${G.map((g, i) => `<fieldset aria-labelledby="g${i}"><h2 id="g${i}">${g}</h2><div class="elige figuras">${MATERIAS.filter(m => m.grupo === g).map(m => `<label ${K(m.id)}><input type="checkbox" name="m" value="${m.id}" ${sel.has(m.id) ? 'checked' : ''}><span>${pieza(m.id)}${esc(m.corto)}</span></label>`).join('')}</div></fieldset>`).join('')}
      <p><button class="btn"></button></p></form>`;
    const f = $('form', app), pon = () => { const n = $$('input:checked', f).length; $('.btn', f).textContent = n ? `Guardar ${pl(n, 'materia', 'materias')}` : 'Guardar'; }; pon(); f.onchange = e => { pon(); if (e.target.checked) gesto($('.pz', e.target.nextElementSibling), 'salta', 'contenta'); };
    f.onsubmit = e => { e.preventDefault(); const ms = new FormData(f).getAll('m'); aj.materias = [...aj.materias.filter(m => ms.includes(m)), ...ms.filter(m => !aj.materias.includes(m))]; guardaAj(); location.hash = '#/'; };
  }

  const baja = (n, t, tipo) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: tipo })); a.download = n; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };

  /* ---------- Repaso con tarjetas ---------- */
  function vRepaso(m) {
    const mapa = store.get('tarjetas', {}), h = hoy(), ms = m && materia(m) ? [m] : misMaterias(), T = ms.flatMap(x => temasDe(x).map(t => [x, t.id])), de = l => l.flatMap(([x, t]) => tarjetasDe(x, t).map(c => ({ ...c, m: x, t })));
    // primero, las de los temas que ya has visto; si no queda ninguna, las que no han salido nunca
    let cola = de(T.filter(([x, t]) => visto(x, t) || tarjetasDe(x, t).some(c => mapa[c.k]))).filter(c => !mapa[c.k] || mapa[c.k].d <= h); if (!cola.length) cola = de(T).filter(c => !mapa[c.k]);
    cola = cola.map(c => [Math.random(), c]).sort((a, b) => a[0] - b[0]).map(x => x[1]).slice(0, 20); const tot = cola.length; let i = 0, bien = 0;
    const fin = () => { app.innerHTML = `<h1>${tot ? `${bien} de ${tot}` : 'Nada que repasar'}</h1><p class="entra">${tot ? 'Las falladas vuelven antes. Las que sabías, más tarde.' : 'Ya has visto todas las tarjetas de momento.'}</p><div class="fila"><a class="btn" href="#/materias">Ir a las materias</a><button class="enlace" data-otra>Otra ronda</button></div>`; en('[data-otra]').onclick = () => vRepaso(m); };
    const pinta = () => { if (i >= tot) return fin(); const c = cola[i]; app.innerHTML = `<h1 class="oculto">Repaso con tarjetas</h1><p class="migas">${m ? `<a href="${ruta(m)}">${esc(materia(m).nombre)}</a>` : 'Repaso'}</p><div class="ficha" style="--k:${color(c.m)};--p:${parte(i + 1, tot)}" data-q="${Math.min(tot - i, 3)}"><div><p class="cuenta">${esc(materia(c.m).corto)}, ${i + 1} de ${tot}</p><div class="preg-g" id="pg">${c.p}</div><div data-r hidden tabindex="-1">${c.r}</div><div class="fila"><button class="btn" data-v>Ver la respuesta</button><button class="btn" data-b hidden>La sabía</button><button class="btn hueco" data-m hidden>No la sabía</button></div><p class="small"><a href="${ruta(c.m, c.t)}">${esc(tema(c.m, c.t).titulo)}</a></p></div><div class="pj">${pieza(c.m)}</div></div>`; montar(app); if (i) gesto(en('.pj .pz'), 'asiente');
      const ver = () => { en('[data-r]').hidden = false; en('[data-v]').hidden = true; en('[data-b]').hidden = en('[data-m]').hidden = false; en('[data-b]').focus({ preventScroll: true }); gesto(en('.pj .pz'), 'asiente', 'abierta'); }, resp = ok => { mapa[c.k] = REPASO.responde(mapa[c.k], ok, h); store.set('tarjetas', mapa); if (ok) bien++; i++; pinta(); const v = en('[data-v]'); if (v) v.focus({ preventScroll: true }); }; en('[data-v]').onclick = ver; en('[data-b]').onclick = () => resp(true); en('[data-m]').onclick = () => resp(false); };
    pinta();
  }

  /* ---------- Nota: el personaje camina por una regla de 0 a 14 ---------- */
  function vNota() {
    const g = store.get('nota', { b: '', f: ['', '', '', ''], c: '', e: [['', '0.2'], ['', '0.2']], o: '' }), co = ['catalunya', 'baleares', 'comunidad-valenciana', 'galicia', 'pais-vasco', 'navarra'].includes(aj.comunidad), F4 = ['Lengua', 'Historia o Filosofía', 'Lengua extranjera', 'Modalidad'];
    const inp = (k, v) => `<input type="text" inputmode="decimal" data-k="${k}" value="${esc(v)}" size="5" autocomplete="off">`, PARTES = [['Bachillerato', '#2f6bff'], ['PAU', '#ffc629'], ['Específicas', '#12a66a']];
    app.innerHTML = `<h1>¿Qué nota me sale?</h1><div class="nota-v"><form><h2>Acceso</h2><label class="ln"><span>Media de Bachillerato</span>${inp('b', g.b)}</label>${F4.map((t, i) => `<label class="ln"><span>${t}</span>${inp('f' + i, g.f[i])}</label>`).join('')}${co ? `<label class="ln"><span>Lengua cooficial</span>${inp('c', g.c)}</label>` : ''}
      <h2>Para subir hasta 14</h2>${g.e.map((e, i) => `<div class="ln"><label><span>Materia ${i + 1}</span>${inp('e' + i, e[0])}</label><label>Pondera <select data-w="${i}">${['0.1', '0.15', '0.2'].map(p => `<option value="${p}" ${p === e[1] ? 'selected' : ''}>${p.replace('.', ',')}</option>`).join('')}</select></label></div>`).join('')}<label class="ln"><span>Nota que buscas</span>${inp('o', g.o)}</label></form>
      <div class="saca"><p class="notaza" data-nz></p><div class="regla" aria-hidden="true"><div class="anda">${pieza('mat')}</div><div class="tope" hidden></div><div class="via">${PARTES.map(p => `<i style="background:${p[1]}"></i>`).join('')}</div>${[0, 5, 10, 14].map(x => `<b style="left:${x / .14}%">${x}</b>`).join('')}</div><ul class="de-que">${PARTES.map(p => `<li><i style="background:${p[1]}"></i>${p[0]}<b></b></li>`).join('')}</ul><div data-sal role="status"></div></div></div>
      <p class="small muted">Acceso: 60 % Bachillerato y 40 % PAU, con al menos un 4 en la PAU. Las ponderaciones las publica cada universidad para cada grado: compruébalas en la suya.</p>`;
    const num = s => { const v = parseFloat(String(s).replace(',', '.')); return v >= 0 && v <= 14 ? v : null; }, es = v => v.toFixed(3).replace('.', ','), z = en('.anda .pz'); let antes = -1;
    const calc = () => { $$('[data-k]').forEach(i => { const k = i.dataset.k; if (k[0] === 'f') g.f[+k[1]] = i.value; else if (k[0] === 'e') g.e[+k[1]][0] = i.value; else g[k] = i.value; }); $$('[data-w]', app).forEach(s => { g.e[+s.dataset.w][1] = s.value; }); store.set('nota', g);
      const b0 = num(g.b), b = b0 !== null && b0 <= 10 ? b0 : null, f = [...g.f, ...(co ? [g.c] : [])].map(num), s = en('[data-sal]'), esp = g.e.filter(e => num(e[0]) !== null).map(e => ({ nota: num(e[0]), peso: +e[1] })), ex = CALC.nota(0, 0, esp).extra, o = num(g.o), toda = f.every(x => x !== null && x <= 10), pau = toda ? f.reduce((a, x) => a + x, 0) / f.length : null;
      const V = [b === null ? 0 : b * .6, pau === null ? 0 : pau * .4, ex], tot = b !== null && toda ? CALC.nota(b, pau, esp) : null, suma = V[0] + V[1] + V[2];
      en('[data-nz]').textContent = tot ? es(tot.extra ? tot.admision : tot.acceso) : '–'; $$('.via i', app).forEach((i, k) => { i.style.width = `${V[k] / .14}%`; }); $$('.de-que b', app).forEach((i, k) => { i.textContent = V[k] ? es(V[k]) : ''; });
      en('.anda').style.left = `${Math.min(suma, 14) / .14}%`; const t = en('.tope'); t.hidden = o === null; if (o !== null) { t.style.left = `${o / .14}%`; t.textContent = String(o).replace('.', ','); }
      cara(z, !suma ? 'dormida' : tot && !tot.valida ? 'triste' : tot && (o === null ? suma >= 9 : suma >= o) ? 'abierta' : 'contenta'); if (antes >= 0 && Math.abs(suma - antes) > .2) gesto(z, 'asiente'); antes = suma;
      if (b === null) { s.innerHTML = '<p class="muted">Escribe tu media de Bachillerato para empezar.</p>'; return; }
      let h = tot ? `<p>Media de la PAU ${es(pau)}. Acceso ${es(tot.acceso)} sobre 10${tot.extra ? `, más ${es(tot.extra)} de las específicas` : ''}.</p>${tot.valida ? '' : `<p class="aviso">${pau < 4 ? 'Con menos de un 4 en la PAU no se hace media.' : 'El acceso tiene que llegar a 5.'}</p>`}` : '<p class="muted">Rellena las notas de la PAU para ver el total.</p>';
      if (o !== null) { const n = CALC.necesito(b, o, ex); h += `<p class="aviso">${n > 10 ? `Para un ${es(o)} necesitarías más de un 10 en la PAU: sube con las específicas.` : `Para un ${es(o)} necesitas un ${es(Math.max(4, n))} de media en la PAU${ex ? ', contando las específicas' : ''}.`}</p>`; } s.innerHTML = h; };
    app.querySelector('form').oninput = calc; calc();
  }

  function vPau() {
    const quien = (ids, t, s) => `<li><div class="pie-z" style="--p:1;--k:${color(ids[0])}">${ids.map(i => pieza(i)).join('')}</div><strong>${t}</strong><small>${s}</small></li>`;
    app.innerHTML = `<h1>Cómo es la PAU</h1><p class="entra">El mismo formato en toda España, con exámenes hechos por cada comunidad.</p>
      <section class="pau"><h2>Cuatro exámenes para entrar</h2><ul class="cuatro">${quien(['lengua'], 'Lengua Castellana y Literatura II', 'La hace todo el mundo')}${quien(['historia', 'filosofia'], 'Historia de España o de la Filosofía', 'Una de las dos, a tu elección')}${quien(['ingles'], 'Lengua Extranjera II', 'La que hayas cursado')}${quien(['mat'], 'Una obligatoria de tu modalidad', 'Matemáticas, Latín, Fundamentos…')}</ul><p>Cada uno dura 90 minutos, con al menos 30 de descanso entre uno y otro. Si tu comunidad tiene lengua cooficial, son cinco. Y puedes presentarte a otras materias para subir nota.</p></section>
      <section class="pau"><h2>Hay que explicar, no marcar casillas</h2><div class="reparto" style="--k:#ff5436"><p style="flex:7"><b>70 %</b>Como mínimo, preguntas abiertas o semiabiertas</p><p style="flex:3" class="flojo"><b>30 %</b>Como mucho, el resto</p></div><p>Hay un único modelo de examen, con elección en algunas preguntas.</p></section>
      <section class="pau"><h2>La nota</h2><div class="reparto" style="--k:#2f6bff"><p style="flex:6"><b>60 %</b>Tu media de Bachillerato</p><p style="flex:4;--k:#ffc629"><b>40 %</b>La PAU, si llegas al menos a un 4</p></div><p><a href="#/nota">Calcula la tuya</a>, también con las materias que te presentes para subir.</p></section>
      <p class="small muted" style="margin-top:56px;max-width:76ch">Según el Real Decreto 534/2024 (<a href="https://www.boe.es/buscar/doc.php?id=BOE-A-2024-11858" target="_blank" rel="noopener">BOE-A-2024-11858</a>). Cada comunidad publica sus fechas, criterios y lecturas: mira siempre la web de tu universidad.</p>`;
  }

  const ORIGEN = [['Junta de Andalucía', 'https://www.juntadeandalucia.es/economiaconocimientoempresasyuniversidad/sguit/?q=grados&d=g_b_examenes_anteriores.php'],
    ['Universidad de Zaragoza', 'https://academico.unizar.es/acceso-admision-grado/pau/exame'],
    ['Universidad de Oviedo', 'https://www.uniovi.es/estudia/grados/sobrelosgrados/ebau/examenes'],
    ['Universitat de les Illes Balears', 'https://estudis.uib.es/estudis-de-grau/com-hi-pots-accedir/acces/batxiller/modelsexamenpbau'],
    ['Gobierno de Canarias', 'https://www.gobiernodecanarias.org/educacion/web/bachillerato/pau/pau/examenes-recursos-coordin-materias/materias-pau/'],
    ['Junta de Castilla y León', 'https://www.educa.jcyl.es/universidad/es/servicio-ensenanza-universitaria/acceso-universidades-publicas-castilla-leon'],
    ['Generalitat de Catalunya', 'https://universitats.gencat.cat/ca/pau/models-examen-anys-anteriors/'],
    ['Generalitat Valenciana', 'https://universitats.gva.es/es/prova-acces-universitat-pau'],
    ['Universidad de Extremadura', 'https://vrestudiantes.unex.es/funciones/coordinacion-pau/'],
    ['CIUG (Galicia)', 'https://ciug.gal/pau/exames'],
    ['Universidad de La Rioja', 'https://www.unirioja.es/administracion-y-servicios/oficina-de-estudiantes/pau/examenes-y-criterios/'],
    ['Comunidad de Madrid', 'https://www.comunidad.madrid/servicios/educacion/evau-pruebas-acceso-universidad'],
    ['Universidad Complutense', 'https://www.ucm.es/pau'],
    ['Universidad Carlos III', 'https://www.uc3m.es/pruebasacceso/modelos-examenes'],
    ['Universidad de Alcalá', 'https://www.uah.es/es/admision-y-ayudas/grados/pruebas-de-acceso/'],
    ['Universidad de Murcia', 'https://www.um.es/web/estudios/acceso/estudiantes-bachillerato-y-ciclos-formativos/materias-y-coordinadores'],
    ['Universidad Pública de Navarra', 'https://www.unavarra.es/estudiantes/acceso-y-admision'],
    ['Universidad del País Vasco', 'https://www.ehu.eus/es/web/unibertsitaterako-sarbidea/vias-de-acceso/bachillerato-y-ciclos-formativos-de-grado-superior-pau/examenes-anos-anteriores']];
  function vCreditos() {
    const limpio = t => esc(t.replace(/^\*/, '')), L = Object.values(window.ARTE || {}).sort((a, b) => a[2].replace(/^\*|[¿«]/g, '').localeCompare(b[2].replace(/^\*|[¿«]/g, ''), 'es'));
    app.innerHTML = `<h1>Créditos</h1><div class="texto"><p class="entra">De dónde sale lo que no hemos hecho aquí.</p><p>Mapas: <a href="https://www.naturalearthdata.com" target="_blank" rel="noopener">Natural Earth</a>, de dominio público. Iconos: <a href="https://lucide.dev" target="_blank" rel="noopener">Lucide</a>, licencia ISC. Fórmulas: <a href="https://katex.org" target="_blank" rel="noopener">KaTeX</a>, licencia MIT. Letras Gabarito, Instrument Sans e Inter, licencia OFL.</p><h2>Exámenes</h2><p>Aquí solo hay enlaces: cada examen se abre en la web que lo publica. Las colecciones oficiales son de ${ORIGEN.map(o => `<a href="${esc(o[1])}" target="_blank" rel="noopener">${esc(o[0])}</a>`).join(', ')}. Los años que faltan salen de <a href="https://www.fiquipedia.es" target="_blank" rel="noopener">FiQuiPedia</a>, de Enrique García, con licencia Creative Commons, y de las fichas de <a href="https://www.examenesdepau.com" target="_blank" rel="noopener">examenesdepau.com</a>. Los exámenes de matemáticas resueltos son de <a href="http://www.musat.net" target="_blank" rel="noopener">Isaac Musat</a>.</p><h2>Obras de arte</h2><p>Las ${L.length} imágenes vienen de Wikimedia Commons, reducidas de tamaño y, en unos pocos casos, algo más claras para que se distingan en pantalla. Cada enlace lleva a su página, con la licencia completa.</p></div><ul class="indice">${L.map(o => `<li><a href="${esc(o[8])}" target="_blank" rel="noopener"><span>${limpio(o[2])}</span><i></i><em>${o[7] ? `Foto: ${esc(o[6])}, ${esc(o[7])}` : 'Dominio público'}</em></a></li>`).join('')}</ul>`;
  }

  /* ---------- Ajustes ---------- */
  const FONDOS = [['auto', 'Como el sistema', 'au'], ['claro', 'Claro', 'cl'], ['oscuro', 'Oscuro', 'os']];
  function vAjustes() {
    const ia = aj.ia; app.innerHTML = `<h1>Ajustes</h1><section><h2 id="est">Fondo</h2><div class="temas-v" role="radiogroup" aria-labelledby="est">${FONDOS.map(([k, n, c]) => `<label><input type="radio" name="tema" value="${k}" ${aj.tema === k ? 'checked' : ''}><i class="${c}"></i>${n}</label>`).join('')}</div></section>
      <section><h2>Materias</h2><p>${aj.materias.length ? `${aj.materias.map(m => esc(materia(m).corto)).join(', ')}.` : 'Sin materias elegidas.'}</p><p><a class="enlace" href="#/elegir">Cambiarlas</a></p><div class="filtros"><label>Comunidad, para los exámenes<select data-ccaa>${COMUNIDADES.map(c => `<option value="${c.id}" ${c.id === aj.comunidad ? 'selected' : ''}>${esc(c.nombre)}</option>`).join('')}</select></label></div></section>
      <section><h2>Asistente</h2><p>Responde sin conexión con el temario, calcula y busca exámenes. Si conectas una IA, además explica con sus palabras.</p><div class="filtros"><label>Inteligencia artificial<select data-t><option value="no">Sin IA</option><option value="ollama">Ollama, en este ordenador</option><option value="otra">Otro servicio compatible con OpenAI</option></select></label></div><div data-ia hidden><div class="filtros"><label class="crece">Dirección<input type="url" data-u value="${esc(ia.url)}"></label><label>Modelo<input type="text" data-mo value="${esc(ia.modelo)}"></label><label data-cl>Clave<input type="password" data-c value="${esc(ia.clave)}" autocomplete="off"></label></div><p class="small muted" data-av></p><div class="fila"><button class="btn peq" data-pr>Guardar y probar</button><span data-es role="status"></span></div></div></section>
      <section><h2>Tus datos</h2><p>Todo se guarda solo en este navegador.</p><div class="fila"><button class="enlace" data-ex>Descargar una copia</button><label class="enlace"><input type="file" accept=".json,application/json" data-im class="oculto">Restaurar una copia</label><button class="enlace" data-bo>Borrar todo</button></div><p data-ds role="status"></p></section>`;
    en('[data-ccaa]').onchange = e => { aj.comunidad = e.target.value; guardaAj(); };
    $('.temas-v').onchange = e => { aj.tema = e.target.value; guardaAj(); fondo(); };
    const t = en('[data-t]'), u = en('[data-u]'), mo = en('[data-mo]'), c = en('[data-c]'), es = en('[data-es]'), ver = () => { en('[data-ia]').hidden = t.value === 'no'; en('[data-cl]').hidden = t.value === 'ollama'; en('[data-av]').textContent = t.value === 'ollama' ? 'Abre la web con Abrir.bat para que Ollama acepte la conexión. Tus preguntas no salen del ordenador.' : 'La clave se guarda en este navegador y tus preguntas se envían a ese servicio. No la pongas en un ordenador compartido.'; }; t.value = ia.tipo; ver();
    t.onchange = () => { if (t.value === 'ollama') { u.value = 'http://localhost:11434/v1'; mo.value = mo.value || 'qwen3:8b'; } ver(); es.textContent = ''; if (t.value === 'no') { ia.tipo = 'no'; guardaAj(); } };
    en('[data-pr]').onclick = async () => { Object.assign(ia, { tipo: t.value, url: u.value.trim().replace(/\/+$/, ''), modelo: mo.value.trim(), clave: t.value === 'ollama' ? '' : c.value.trim() }); guardaAj(); es.textContent = 'Probando…'; try { await ASIS.probar(); es.textContent = 'Funciona. El asistente ya la usa.'; } catch (e) { es.textContent = e.message; } };
    const ds = en('[data-ds]'); en('[data-ex]').onclick = () => { const o = {}; Object.keys(localStorage).filter(k => k.startsWith('sm:')).forEach(k => { o[k.slice(3)] = store.get(k.slice(3)); }); if (o.ajustes) o.ajustes = { ...o.ajustes, ia: { ...o.ajustes.ia, clave: '' } }; baja(`selectividad-${hoy()}.json`, JSON.stringify({ web: 'selectividad', v: 2, datos: o }), 'application/json'); };
    en('[data-im]').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const d = JSON.parse(await f.text()); if (d.web === 'selectividad' && d.datos && typeof d.datos === 'object') Object.keys(d.datos).forEach(k => store.set(k, d.datos[k])); else if (d.grades && d.exams) store.set('progress', Object.assign({ grades: {}, exams: {}, seen: {} }, d)); else throw 0; location.reload(); } catch (x) { ds.textContent = 'Ese archivo no es una copia de esta web.'; } };
    en('[data-bo]').onclick = e => { if (!e.target.dataset.s) { e.target.dataset.s = 1; e.target.textContent = 'Pulsa otra vez para borrar notas, progreso y ajustes'; return; } store.borra(); location.hash = '#/'; location.reload(); };
  }
  const oscuroSis = matchMedia('(prefers-color-scheme: dark)');
  function fondo() { const o = aj.tema === 'oscuro' || (aj.tema === 'auto' && oscuroSis.matches); raizDoc.dataset.tema = o ? 'oscuro' : 'claro'; $('meta[name=theme-color]').content = o ? '#171a36' : '#ffffff'; setTimeout(() => dispatchEvent(new Event('themechange')), 60); }
  oscuroSis.addEventListener('change', () => { if (aj.tema === 'auto') fondo(); });

  const vNada = () => { const m = misMaterias()[0], k = m && materia(m) ? m : 'geografia'; app.innerHTML = `<div class="nada" style="--k:${color(k)}"><div class="pj">${pieza(k)}</div><h1>Eso no está aquí</h1><p class="entra">El enlace puede ser antiguo o la lección ha cambiado de nombre. Todas están en Materias.</p><p class="fila"><a class="btn" href="#/materias">Ver las materias</a><a class="enlace" href="#/">Ir al inicio</a></p></div>`; };

  /* ---------- enrutador ---------- */
  const TIT = { '': 'Inicio', materias: 'Materias', examenes: 'Exámenes', elegir: 'Mis materias', repaso: 'Repaso', nota: 'Calcular la nota', pau: 'Cómo es la PAU', ajustes: 'Ajustes', creditos: 'Créditos', universalis: 'Universalis', tablas: 'Tablas y formulario' };
  async function ve() {
    const tk = ++pase; MATES.para(); SESION.cierra(); APUNTES.limpia(); SOL.para(); UNIV.sale(); let r; try { r = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent); } catch (e) { r = ['?']; } const [a = '', b, c, d] = r;
    // enlaces de la primera versión
    if (esMates(a)) { if (!b) return location.replace(`#/m/${a}`); if (b === 'temario') return location.replace(d ? `#/m/${a}/${d}` : `#/m/${a}`); if (b === 'examenes') return location.replace(`#/examenes/${a}/madrid`); } if (a === 'progreso') return location.replace('#/materias'); if (a === 'preparar') return location.replace('#/elegir'); if (a === 'plan') return location.replace('#/');
    const sec = esMates(a) ? (b === 'examen' ? 'examenes' : 'materias') : { m: 'materias', tablas: 'materias', elegir: 'materias' }[a] || a; $$('#nav a').forEach(x => x.dataset.s === sec ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
    const mat = a === 'm' ? b : esMates(a) ? a : a === 'examenes' ? deExamenes(b) : a === 'repaso' ? (b || '') : ''; const pb = a === 'm' && c === 'prueba' && materia(b) && SESION.bloques(b)[d - 1], ses = pb || a === 'm' && c && d !== 'apuntes' && materia(b) && tema(b, c); raizDoc.dataset.vista = ses ? 'sesion' : a || 'hoy'; raizDoc.style.setProperty('--k', mat ? color(mat) : '#2f6bff'); app.onclick = null;
    const G = []; if (a === 'm' && c && materia(b)) { // los apuntes salen con el texto, y los dibujos llegan detrás
      if (pb) temasDe(b).filter(t => t.bloque === pb).forEach(t => G.push(`lec:${b}:${t.id}`)); else if (ses) G.push(`lec:${b}:${c}`); else G.push(esMates(b) ? 'mates' : 'temas-' + b); if (!pb && !esMates(b)) G.push('fondo-' + b); } if (a === 'repaso') G.push(...new Set((materia(b) ? [b] : misMaterias()).map(x => esMates(x) ? 'mates' : 'temas-' + x))); if (a === 'examenes') G.push('pdfs', 'ex-' + deExamenes(b)); if (a === 'tablas') G.push('graficos'); if (esMates(a) && innerWidth < 620) G.push('movil-' + a); if (a === 'nota') G.push('calculo'); if (a === 'creditos') G.push('arte');
    try { const esp = setTimeout(() => { if (tk === pase) app.setAttribute('aria-busy', 'true'); }, 150); if (G.length) await cargar(...G); if (esMates(a) || a === 'examenes') await MATES.datos(); clearTimeout(esp); } catch (e) { if (tk === pase) app.innerHTML = '<h1>No se ha podido cargar</h1><p class="entra">Falta un archivo de la web o se ha cortado la conexión.</p><p><button class="btn" data-recarga>Reintentar</button></p>'; return; }
    if (tk !== pase) return; app.removeAttribute('aria-busy');
    const pinta = () => { if (!a) vInicio(); else if (a === 'materias') vMaterias(); else if (a === 'm') pb ? SESION.abreBloque(app, b, +d) : ses ? SESION.abre(app, b, c, d === 'prueba' ? 2 : undefined) : c && tema(b, c) ? APUNTES.vista(app, b, c) : vMateria(b); else if (a === 'examenes') vExamenes(b, c); else if (a === 'elegir') vElegir(); else if (a === 'repaso') vRepaso(b); else if (a === 'nota') vNota(); else if (a === 'pau') vPau(); else if (a === 'ajustes') vAjustes(); else if (a === 'creditos') vCreditos(); else if (a === 'universalis') UNIV.vista(app); else if (a === 'tablas') MATES.tablas();
    else if (esMates(a) && b === 'examen') MATES.examen(a, r.slice(2).join('/')); else if (esMates(a) && b === 'practica') MATES.practica(a, c); else if (esMates(a) && b === 'problema') MATES.problema(a, c); else vNada();
    if (viaja) { const z = en('.cabm .pz'); if (z) z.style.viewTransitionName = 'pieza'; }
    const h = $('h1', app); document.title = `${TIT[a] !== undefined ? TIT[a] : h ? h.textContent.trim() : 'Selectividad'} | Selectividad`; scrollTo(0, 0); if (window.ASIS) ASIS.contexto(mat, a === 'm' ? c : ''); if (ve.ya && h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } ve.ya = 1; };
    const viaja = a === 'm' && !c && sale && document.startViewTransition && !QUIETO(), z0 = sale; sale = null;
    if (!viaja) return pinta(); z0.style.viewTransitionName = 'pieza'; document.startViewTransition(pinta);
  }
  let sale = null; document.addEventListener('click', e => { const l = e.target.closest('.estante a, .hoy .tx .btn'); sale = l ? $('.pz', l.closest('.hoy') ? en('.gr') : l) : null; });
  document.addEventListener('click', e => { const i = e.target.closest('img.st'); if (i) i.classList.toggle('grande'); });
  document.addEventListener('click', e => { if (e.target.closest('.salta')) { e.preventDefault(); app.focus(); } else if (e.target.closest('[data-recarga]')) location.reload(); });
  document.addEventListener('submit', e => e.preventDefault()); // ningún formulario sale de la página
  window.APP = { ve, fondo }; fondo(); addEventListener('hashchange', ve); ve();
})();
