/* Vistas y enrutador. Rutas:
   #/  #/materias  #/m/<materia>[/<tema>[/apuntes]]  #/examenes[/<materia>[/<comunidad>]]  #/plan  #/preparar  #/repaso[/<materia>]
   #/nota  #/pau  #/ajustes  #/universalis  #/tablas  y las de mates: #/mat/examen/…  #/mat/problema/…  #/mat/practica[/bloque]
   #/m/<materia>/<tema> abre la sesión guiada (sesion.js); con /apuntes, el texto entero. */
(function () {
  'use strict';
  const { $, $$, esc, norm, store, aj, guardaAj, prog, guardaProg, hoy, cargar, esMates, temasDe, tema, ruta, visto, marca, siguiente, misMaterias, comunidad, tarjetasDe, plan, fechaExamen, sesionHecha, marcaSesion, montar, fechaLarga, DIAS, MESES, TIC } = N;
  const { pieza, gesto, cara, color, QUIETO } = PIEZAS, app = $('#app'), en = s => app.querySelector(s), L = lineaTema, raizDoc = document.documentElement;
  const pl = (n, u, v) => `${n} ${n === 1 ? u : v}`, K = m => `style="--k:${color(m)}"`;
  const fila = (href, izq, der, extra = '') => `<li><a href="${href}"><span>${izq}</span><i></i><em>${der}</em>${extra}</a></li>`;
  let pase = 0; // cada navegación invalida las cargas pendientes de la anterior

  /* ---------- Hoy ---------- */
  const PROPIO = /^(Platón|Aristóteles|Agustín|Tomás|Descartes|Locke|Hume|Hobbes|Rousseau|Kant|Marx|Nietzsche|Ortega|Arendt|Wittgenstein|Beauvoir|Al-|Reyes|Alfonso|Grecia|Roma|Bizancio|Renacimiento|Le |Isabel|Rouché|España|Europa|Goya|Edad|Antiguo|Segunda|Guerra|Restauración|Transición|Bayes|Gauss|Cramer|Rolle|Mendel|Kepler|Bohr|Faraday|[A-ZÁÉÍÓÚ]{2}|I[^a-z]|DAFO|ADN|B1)/;
  const minus = t => PROPIO.test(t) ? t : t[0].toLowerCase() + t.slice(1);
  // Lo que toca hoy: sesión principal y una fila por cada otra materia
  function deHoy() {
    const p = plan(), d = p && p.dias.find(x => x.f === hoy()), S = d ? d.s : [], pend = S.filter(s => !sesionHecha(hoy(), s)), prin = pend.find(s => s.t !== 'repaso') || pend[0] || null;
    const prox = !prin && p ? p.dias.find(x => x.f > hoy() && x.s.some(s => s.t !== 'repaso')) : null, rep = S.find(s => s.t === 'repaso');
    return { p, S, pend, prin, prox, rep, hecho: S.length > 0 && !pend.length };
  }
  const nombreSesion = s => s.t === 'tema' ? (tema(s.m, s.id) || {}).titulo || '' : s.t === 'practica' ? (esMates(s.m) ? 'Problemas de examen' : 'Repasar con exámenes') : s.t === 'examen' ? 'Examen completo' : `Repaso de ${pl(s.temas.length, 'tema', 'temas')}`;
  const rutaSesion = s => s.t === 'tema' ? ruta(s.m, s.id) : s.t === 'repaso' ? '#/repaso' : s.t === 'practica' && esMates(s.m) ? `#/${s.m}/practica` : `#/examenes/${s.m}`;

  function vHoy() {
    const h = deHoy(), conf = aj.materias.length > 0, mias = misMaterias();
    const deSesion = s => { const m = s.m || mias[0]; return { m, h: s.t === 'tema' ? `Hoy toca ${minus(nombreSesion(s))}` : s.t === 'repaso' ? 'Hoy toca repasar' : s.t === 'examen' ? `Hoy, examen de ${materia(m).corto}` : `Hoy toca practicar ${materia(m).corto}`, p: s.t === 'repaso' ? `${nombreSesion(s)}, unos ${s.min} minutos` : `${materia(m).nombre}, unos ${s.min} minutos`, b: 'Empezar', href: rutaSesion(s) }; };
    const suelta = m => { const n = siguiente(m); return { m, h: n ? minus(n.titulo).replace(/^./, c => c.toUpperCase()) : temasDe(m).length ? `${materia(m).corto}, terminada` : `Exámenes de ${materia(m).corto}`, p: materia(m).nombre, b: n ? (store.get(`ses:${m}:${n.id}`, 0) ? 'Seguir' : 'Empezar') : 'Ir a los exámenes', href: n ? ruta(m, n.id) : `#/examenes/${m}` }; };
    let A;
    if (!conf) A = [{ m: 'mat', h: 'Selectividad, tema a tema', p: 'Dinos de qué te examinas y te decimos qué toca cada día.', b: 'Elegir mis materias', href: '#/preparar', x: `<a class="enlace" href="${ruta('mat', 'monotonia')}">Probar una sesión</a>` }, ...mias.filter(m => m !== 'mat').map(suelta)];
    else {
      const x = h.prox && h.prox.s.find(s => s.t !== 'repaso'), p = h.prin ? deSesion(h.prin) : { m: x ? x.m : mias[0], h: h.hecho ? 'Por hoy, hecho' : 'Hoy, descanso', p: x ? `El ${fechaLarga(h.prox.f)} toca ${materia(x.m).corto}: ${minus(nombreSesion(x))}.` : 'No queda nada en el plan.', b: x ? 'Adelantarlo' : 'Ver el plan', href: x ? rutaSesion(x) : '#/plan' };
      if (h.rep && h.prin !== h.rep && !sesionHecha(hoy(), h.rep)) p.x = `<a class="enlace" href="#/repaso">${nombreSesion(h.rep)}</a>`; A = [p, ...mias.filter(m => m !== p.m).slice(0, 7).map(m => { const s = h.S.find(z => z.m === m && !sesionHecha(hoy(), z)); return s ? deSesion(s) : suelta(m); })];
    }
    app.innerHTML = `<section class="hoy"><div class="tx"><h1></h1><p></p><div class="fila" style="margin:0"><a class="btn"></a><span data-x></span></div></div><div class="gr"></div><div class="suelo"></div><ul class="elenco" aria-label="Otras materias">${A.map((a, i) => `<li data-i="${i}"><button aria-label="${esc(materia(a.m).corto)}: ${esc(a.h)}" title="${esc(materia(a.m).corto)}">${pieza(a.m)}</button></li>`).join('')}</ul></section>`;
    const H = en('h1'), gr = en('.gr'), pon = (i, salta) => { const a = A[i]; H.textContent = a.h; H.className = a.h.length > 62 ? 'muylargo' : a.h.length > 34 ? 'largo' : ''; en('.tx p').textContent = a.p; const b = en('.tx .btn'); b.textContent = a.b; b.href = a.href; en('[data-x]').innerHTML = a.x || ''; en('.hoy').style.setProperty('--k', color(a.m)); $$('.elenco li', app).forEach((l, j) => { l.hidden = j === i; }); gr.innerHTML = pieza(a.m);
      if (salta && !QUIETO()) gr.firstChild.animate([{ transform: 'translate(-60%,30%) scale(.3)' }, { transform: 'translate(-22%,-34%) scale(.8,.86)', offset: .5 }, { transform: 'none', offset: .82 }, { transform: 'translate(0,2.5%) scale(1.05,.95)', offset: .9 }, { transform: 'none' }], { duration: 620, easing: 'ease-out' }); };
    $$('.elenco li', app).forEach(l => { l.firstChild.onclick = () => { pon(+l.dataset.i, true); en('.tx .btn').focus({ preventScroll: true }); }; }); pon(0); if (h.hecho) cara($('.pz', gr), 'dormida');
  }

  /* ---------- Materias ---------- */
  const cuenta = m => { const T = temasDe(m), v = T.filter(t => visto(m, t.id)).length; return !T.length ? 'Exámenes' : v ? `${v} de ${T.length}` : pl(T.length, 'tema', 'temas'); };
  const estante = (n, l) => l.length ? `<section class="estante"><h2>${n}</h2><ul>${l.map(m => `<li ${K(m)}><a href="${ruta(m)}"><div class="pie-z">${pieza(m)}</div><span><strong>${esc(materia(m).corto)}</strong><small>${cuenta(m)}</small></span></a></li>`).join('')}</ul></section>` : '';
  function vMaterias() {
    const mias = aj.materias, G = [...new Set(MATERIAS.map(m => m.grupo))];
    app.innerHTML = `<h1>Materias</h1><div class="filtros"><label class="crece">Buscar un tema<input type="search" data-q placeholder="Bayes, desamortización, efecto fotoeléctrico"></label></div><div data-r role="status"></div><div data-todo>
      ${mias.length ? estante('Las mías', mias) : '<p class="fila"><a class="btn" href="#/preparar">Elegir las mías</a></p>'}${G.map(g => estante(g, MATERIAS.filter(m => m.grupo === g && !mias.includes(m.id)).map(m => m.id))).join('')}</div>`;
    en('[data-q]').oninput = e => { const q = norm(e.target.value.trim()), r = en('[data-r]'); en('[data-todo]').hidden = q.length > 1; if (q.length < 2) { r.innerHTML = ''; return; }
      const orden = [...mias, ...MATERIAS.map(m => m.id).filter(m => !mias.includes(m))], H = []; for (const m of orden) for (const t of temasDe(m)) { const n = norm(t.titulo), i = n.indexOf(q), T = !esMates(m) && (TEMAS[m] || []).find(x => x.id === t.id); const p = i === 0 ? 4 : i > 0 ? 3 : norm(t.sub + ' ' + t.bloque).includes(q) ? 2 : T && norm(T.secciones.map(s => s.titulo + s.html.replace(/<[^>]+>/g, ' ')).join(' ')).includes(q) ? 1 : 0; if (p) H.push({ m, t, p: p + (mias.includes(m) ? .5 : 0) }); }
      H.sort((a, b) => b.p - a.p); r.innerHTML = H.length ? `<ul class="indice" style="margin-top:20px">${H.slice(0, 25).map(h => fila(ruta(h.m, h.t.id), esc(h.t.titulo), esc(materia(h.m).corto))).join('')}</ul>` : `<p style="margin-top:20px">Ningún tema con «${esc(e.target.value)}». <button class="enlace" data-as>Preguntarlo al asistente</button></p>`; const b = en('[data-as]'); if (b) b.onclick = () => ASIS.preguntar(e.target.value); };
  }

  function vMateria(m) {
    const M_ = materia(m); if (!M_) return vNada(); const T = temasDe(m), v = T.filter(t => visto(m, t.id)).length, s = siguiente(m), B = [...new Set(T.map(t => t.bloque))]; let n = 0;
    app.innerHTML = `<div class="cabm"><div><p class="migas"><a href="#/materias">Materias</a></p><h1 class="${M_.nombre.length > 24 ? 'largo' : ''}">${esc(M_.nombre)}</h1>
      <div class="fila">${s ? `<a class="btn" href="${ruta(m, s.id)}">${v || store.get(`ses:${m}:${s.id}`, 0) ? 'Seguir' : 'Empezar'}</a>` : ''}<a class="${s ? 'enlace' : 'btn'}" href="#/examenes/${m}">Exámenes</a>${T.length ? `<a class="enlace" href="#/repaso/${m}">Tarjetas</a>` : ''}${esMates(m) ? `<a class="enlace" href="#/${m}/practica">Problemas</a><a class="enlace" href="#/tablas">Tablas</a>` : ''}</div></div>${pieza(m)}</div>
      <div class="camino">${B.map(b => `<section><h2>${esc(b)}</h2><ol>${T.filter(t => t.bloque === b).map(t => { n++; const ya = visto(m, t.id), e = store.get(`ses:${m}:${t.id}`, 0); return `<li class="${ya ? 'ya' : s && s.id === t.id ? 'toca' : ''}"><a href="${ruta(m, t.id)}"><b>${ya ? `${TIC}<span class="oculto">hecho</span>` : n}</b><span>${esc(t.titulo)}</span><em>${!ya && e ? `Vas por «${SESION.ETAPAS[e]}»` : ''}</em></a></li>`; }).join('')}</ol></section>`).join('')}</div>`;
    const z = en('.cabm .pz'); if (z && T.length && v === T.length) cara(z, 'abierta');
  }

  /* ---------- Apuntes de un tema (la sesión está en sesion.js) ---------- */
  function vApuntes(m, id) {
    const M_ = materia(m), t = M_ && tema(m, id); if (!t) return vMateria(m); const T = temasDe(m), i = T.findIndex(x => x.id === id), sig = T[i + 1];
    let cuerpo;
    if (esMates(m)) cuerpo = `<p class="idea">${t.sub || ''}</p><div class="cuerpo mates">${TOPICS[id].html}</div>`;
    else {
      const X = TEMAS[m].find(x => x.id === id), E = X.errores.slice(), S = X.secciones; // los errores típicos se reparten al lado de las secciones
      cuerpo = `<p class="idea">${L(X.idea)}</p>${S.map((s, k) => { const n = k >= S.length - E.length || S.length <= E.length ? E.splice(0, k === S.length - 1 ? E.length : 1) : []; return `<section class="bloq"><div class="cuerpo">${s.titulo ? `<h2>${L(s.titulo)}</h2>` : ''}${s.html}</div>${n.length ? `<aside class="nota" aria-label="Error típico">${n.map(x => `<p>${L(x)}</p>`).join('')}</aside>` : ''}</section>`; }).join('')}
        ${X.examen.length ? `<section class="bloq"><div class="cuerpo"><h2>Cómo cae</h2>${X.examen.map(x => `<p>${L(x)}</p>`).join('')}</div></section>` : ''}
        ${X.tarjetas.length ? `<section class="bloq"><div class="cuerpo"><h2>Compruébalo</h2>${X.tarjetas.map(q => `<details class="preg"><summary>${L(q[0])}</summary><p class="nota">${L(q[1])}</p></details>`).join('')}</div></section>` : ''}`;
    }
    app.innerHTML = `<p class="migas"><a href="${ruta(m)}">${esc(M_.nombre)}</a></p><article class="tema"><h1 class="${t.titulo.length > 34 ? 'largo' : ''}">${esc(t.titulo)}</h1><div class="fila"><a class="btn" href="${ruta(m, id)}">Hacer la sesión</a><button class="enlace" data-imp>Imprimir</button></div>${cuerpo}
      <div class="fila fin"><button class="btn hueco" data-visto></button>${sig ? `<a class="enlace" href="${ruta(m, sig.id)}/apuntes">Siguiente: ${esc(minus(sig.titulo))}</a>` : `<a class="enlace" href="#/examenes/${m}">Ir a los exámenes</a>`}</div></article>`;
    const b = en('[data-visto]'), pinta = () => { const v = visto(m, id); b.innerHTML = v ? `Estudiado${TIC}` : 'Marcar como estudiado'; b.setAttribute('aria-pressed', v); }; pinta(); b.onclick = () => { marca(m, id, !visto(m, id)); pinta(); }; en('[data-imp]').onclick = () => print(); montar(app);
  }

  /* ---------- Exámenes ---------- */
  function vExamenes(m, c) {
    m = materia(m) ? m : store.get('exM', misMaterias()[0]); if (!materia(m)) m = 'mat'; c = COMUNIDADES.some(x => x.id === c) ? c : aj.comunidad; store.set('exM', m);
    const M_ = materia(m), C_ = COMUNIDADES.find(x => x.id === c), mias = misMaterias(), o = (l, s) => l.map(x => `<option value="${x.id}" ${x.id === s ? 'selected' : ''}>${esc(x.corto || x.nombre)}</option>`).join(''), S = M_.web, W_ = PAUWEB[S] || [], otras = COMUNIDADES.filter(x => W_.includes(x.id) && x.id !== c);
    let dentro = '', fuente = '';
    if (esMates(m) && c === 'madrid') {
      const A = {}; MATES.EX[m].forEach(e => (A[e.y] = A[e.y] || []).push(e)); fuente = 'Se hacen aquí, con cronómetro, y luego ves cada solución paso a paso. Enunciados y soluciones de Isaac Musat.';
      dentro = Object.keys(A).sort((a, b) => b - a).map(y => `<section class="año"><h2>${y}</h2><ul class="indice">${A[y].map(e => { const r = prog.exams[`${m}:${e.key}`]; return fila(`#/${m}/examen/${encodeURIComponent(e.key)}`, esc(e.c), r ? `<b>${r.score.toFixed(1).replace('.', ',')}</b>` : pl(e.probs.length, 'problema', 'problemas')); }).join('')}</ul></section>`).join('');
    } else {
      const R = EXAM.lista((PDFS[S] || {})[c]); if (R.length) { fuente = 'Recopilados por Enrique García en FiQuiPedia. Cada enlace descarga el PDF original.'; dentro = R.map(a => `<section class="año"><h2>${a.y}</h2><ul class="indice">${a.convs.map(k => `<li class="multi"><span>${esc(k.n)}${k.v ? `, ${esc(k.v)}` : ''}</span><i></i><em>${k.l.map(x => `<a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a>`).join(' ')}</em></li>`).join('')}</ul></section>`).join(''); }
    }
    const web = W_.includes(c) ? `<p><a class="${dentro ? 'enlace' : 'btn'}" href="${EXAM.web(c, S)}" target="_blank" rel="noopener">${dentro ? 'Más en' : 'Abrir en'} examenesdepau.com</a></p>` : '';
    app.innerHTML = `<h1>Exámenes</h1><div class="filtros"><label>Materia<select data-m><optgroup label="Las mías">${o(MATERIAS.filter(x => mias.includes(x.id)), m)}</optgroup><optgroup label="Todas">${o(MATERIAS.filter(x => !mias.includes(x.id)), m)}</optgroup></select></label><label>Comunidad<select data-c>${o(COMUNIDADES, c)}</select></label></div>
      ${dentro ? `<p class="muted">${fuente}</p>` : web ? `<p class="entra">${esc(M_.nombre)} en ${esc(C_.nombre)}: enunciados y criterios de otros años, en una web externa.</p>` : `<p class="entra">No hemos encontrado exámenes de ${esc(M_.nombre)} en ${esc(C_.nombre)}.${otras.length ? ` Sí los hay de ${otras.slice(0, 6).map(x => `<a href="#/examenes/${m}/${x.id}">${esc(x.nombre)}</a>`).join(', ')}.` : ''}</p>`}${dentro ? '' : web}<div>${dentro}</div>${dentro ? web : ''}`;
    en('[data-m]').onchange = e => { location.hash = `#/examenes/${e.target.value}/${c}`; }; en('[data-c]').onchange = e => { location.hash = `#/examenes/${m}/${e.target.value}`; };
  }

  /* ---------- Preparar: materias, comunidad, fecha y ritmo ---------- */
  function vPreparar() {
    const G = [...new Set(MATERIAS.map(m => m.grupo))], sel = new Set(aj.materias);
    app.innerHTML = `<h1>¿De qué te examinas?</h1><form class="preparar"><div class="filtros"><label>Comunidad<select name="c">${COMUNIDADES.map(c => `<option value="${c.id}" ${c.id === aj.comunidad ? 'selected' : ''}>${esc(c.nombre)}</option>`).join('')}</select></label></div>
      ${G.map((g, i) => `<details class="mas" ${i < 3 || MATERIAS.some(m => m.grupo === g && sel.has(m.id)) ? 'open' : ''}><summary>${g}</summary><div class="elige figuras">${MATERIAS.filter(m => m.grupo === g).map(m => `<label ${K(m.id)}><input type="checkbox" name="m" value="${m.id}" ${sel.has(m.id) ? 'checked' : ''}><span>${pieza(m.id)}${esc(m.corto)}</span></label>`).join('')}</div></details>`).join('')}
      <fieldset data-nivel><legend>¿Cómo las llevas?</legend><div data-nl></div></fieldset>
      <h2>Tu ritmo</h2><div class="filtros"><label>Primer día de la PAU<input type="date" name="f" value="${fechaExamen()}" min="${PLAN.mas(hoy(), 1)}"></label><label>Minutos al día<select name="min">${[[40, '40'], [80, '80'], [120, '2 horas'], [160, 'más de 2 horas'], [240, '4 horas']].map(([v, t]) => `<option value="${v}" ${+aj.minutos === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>
      ${aj.fecha ? '' : '<p class="small muted">El 1 de junio es orientativo. Cámbialo cuando tu universidad publique la fecha.</p>'}
      <fieldset><legend>Días de estudio</legend><div class="elige dias">${DIAS.map((d, i) => `<label><input type="checkbox" name="d" value="${i + 1}" ${aj.dias.includes(i + 1) ? 'checked' : ''}><span>${d}</span></label>`).join('')}</div></fieldset>
      <p class="error" role="alert" data-e></p><button class="btn">Hacer mi plan</button></form>`;
    const f = $('form', app), niveles = () => { const l = $$('[name=m]:checked', f).map(x => x.value); en('[data-nivel]').hidden = !l.length; en('[data-nl]').innerHTML = l.map(m => { const v = f.dataset['n_' + m] || aj.niveles[m] || 'normal'; return `<div class="nivel" role="radiogroup" aria-label="${esc(materia(m).corto)}"><span>${esc(materia(m).corto)}</span>${[['flojo', 'Floja'], ['normal', 'Normal'], ['fuerte', 'Bien']].map(([k, t]) => `<label><input type="radio" name="n_${m}" value="${k}" ${v === k ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>`; }).join(''); };
    niveles(); f.onchange = e => { if (e.target.name === 'm') { niveles(); if (e.target.checked) gesto($('.pz', e.target.nextElementSibling), 'salta', 'contenta'); } if (e.target.name.startsWith('n_')) f.dataset[e.target.name] = e.target.value; };
    f.onsubmit = e => { e.preventDefault(); const d = new FormData(f), ms = d.getAll('m'), ds = d.getAll('d').map(Number), er = en('[data-e]'); if (!ms.length) { er.textContent = 'Marca al menos una materia.'; return; } if (!ds.length) { er.textContent = 'Marca al menos un día de estudio.'; return; } if (d.get('f') <= hoy()) { er.textContent = 'La fecha de la PAU tiene que ser posterior a hoy.'; return; }
      const orden = [...aj.materias.filter(m => ms.includes(m)), ...ms.filter(m => !aj.materias.includes(m))]; Object.assign(aj, { comunidad: d.get('c'), materias: orden, dias: ds, minutos: +d.get('min'), fecha: d.get('f') === N.fechaEstimada() && !aj.fecha ? '' : d.get('f') }); ms.forEach(m => { aj.niveles[m] = d.get('n_' + m) || 'normal'; }); guardaAj(); plan(true); location.hash = '#/plan'; };
  }

  /* ---------- Plan ---------- */
  function vPlan() {
    if (!aj.materias.length) { app.innerHTML = `<h1>Tu plan hasta la PAU</h1><p class="entra">Temas intercalados, repasos a los 3, 10 y 30 días y exámenes completos al final.</p><p><a class="btn" href="#/preparar">Hacer mi plan</a></p>${masPlan}<div class="tropa" aria-hidden="true">${['lengua', 'historia', 'ingles', 'mat', 'fisica', 'quimica'].map(x => pieza(x)).join('')}</div>`; return; }
    const p = plan(), n = PLAN.entre(hoy(), fechaExamen()), ini = p.dias.filter(d => d.f >= hoy()), todo = store.get('planTodo', 0) && 0;
    const dia = d => { const D = PLAN.deIso(d.f); return `<li class="${d.f === hoy() ? 'es-hoy' : ''}"><h3><span>${d.f === hoy() ? 'Hoy' : DIAS[PLAN.dia(d.f) - 1]}</span> ${D.getDate()} ${MESES[D.getMonth()].slice(0, 3)}</h3><ul class="indice">${d.s.map((s, i) => { const h = sesionHecha(d.f, s); return `<li class="${h ? 'tachado' : ''}"><button class="casilla" role="checkbox" aria-checked="${h}" aria-label="Hecho: ${esc(nombreSesion(s))}" data-s="${d.f}|${i}">${h ? TIC : ''}</button>${s.m ? `<span class="mz">${pieza(s.m)}</span>` : ''}<a href="${rutaSesion(s)}"><span>${esc(nombreSesion(s))}</span><i></i><em>${s.m ? esc(materia(s.m).corto) : `${s.min} min`}</em></a></li>`; }).join('')}</ul></li>`; };
    const aviso = p.aviso === 'falta' ? `<p class="aviso">Con ${aj.minutos} minutos no caben ${pl(p.falta, 'tema', 'temas')}. Para verlo todo harían falta unos ${p.minutosNecesarios} minutos al día. <a href="#/preparar">Ajustar</a></p>` : '';
    app.innerHTML = `<h1>Faltan ${pl(n, 'día', 'días')}</h1><p class="entra">${aj.fecha ? `La PAU empieza el ${fechaLarga(fechaExamen())}.` : `Contando con el ${fechaLarga(fechaExamen())}, una fecha orientativa.`}${p.corte ? ` Desde el ${fechaLarga(p.corte)}, exámenes completos.` : ''}</p><div class="fila"><button class="enlace" data-ics>Pasarlo a mi calendario</button><a class="enlace" href="#/preparar">Cambiar</a></div>${aviso}
      <ol class="plan" data-l>${ini.slice(0, 7).map(dia).join('') || '<li>No quedan días de estudio antes de esa fecha. <a href="#/preparar">Cambiar</a></li>'}</ol>${ini.length > 7 ? `<button class="enlace" data-mas>Ver hasta la PAU, ${pl(ini.length - 7, 'día', 'días')} más</button>` : ''}${masPlan}`;
    app.onclick = e => { const b = e.target.closest('[data-s]'); if (!b || !app.contains(b)) return; const [f, i] = b.dataset.s.split('|'), s = p.dias.find(d => d.f === f).s[+i], h = !sesionHecha(f, s); marcaSesion(f, s, h); b.setAttribute('aria-checked', h); b.innerHTML = h ? TIC : ''; b.closest('li').classList.toggle('tachado', h); };
    const k = en('[data-mas]'); if (k) k.onclick = () => { en('[data-l]').insertAdjacentHTML('beforeend', ini.slice(7).map(dia).join('')); k.remove(); };
    en('[data-ics]').onclick = () => baja('plan-pau.ics', PLAN.ics({ dias: ini }, nombreSesion, m => materia(m).corto), 'text/calendar');
  }
  const masPlan = '<p class="pie-v"><a href="#/repaso">Tarjetas de repaso</a> <a href="#/nota">Calcular mi nota</a> <a href="#/pau">Cómo es la PAU</a></p>';
  const baja = (n, t, tipo) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: tipo })); a.download = n; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };

  /* ---------- Repaso con tarjetas ---------- */
  function vRepaso(m) {
    const mapa = store.get('tarjetas', {}), h = hoy(), ms = m && materia(m) ? [m] : misMaterias(), p = plan(), d = p && p.dias.find(x => x.f === h), rep = d && d.s.find(s => s.t === 'repaso'), delDia = new Set(rep && !m ? rep.temas : []);
    const T = ms.flatMap(x => temasDe(x).map(t => [x, t.id])); let C = T.filter(([x, t]) => visto(x, t) || delDia.has(`${x}:${t}`) || tarjetasDe(x, t).some(c => mapa[c.k])).flatMap(([x, t]) => tarjetasDe(x, t).map(c => ({ ...c, m: x, t })));
    const toca = c => mapa[c.k] ? mapa[c.k].d <= h : true; let cola = C.filter(toca); const libre = !cola.length; if (libre) { C = T.flatMap(([x, t]) => tarjetasDe(x, t).map(c => ({ ...c, m: x, t }))); cola = C.filter(c => !mapa[c.k]); }
    cola = cola.map(c => [Math.random(), c]).sort((a, b) => a[0] - b[0]).map(x => x[1]).slice(0, 20); const tot = cola.length; let i = 0, bien = 0;
    const fin = () => { if (rep && !m) marcaSesion(h, rep, true); app.innerHTML = `<h1>${tot ? `${bien} de ${tot}` : 'Nada que repasar'}</h1><p class="entra">${tot ? 'Las falladas vuelven mañana. Las que sabías, cada vez más tarde.' : 'Ya has visto todas las tarjetas. Las siguientes salen el día que toque.'}</p><div class="fila"><a class="btn" href="#/">Volver a Hoy</a><button class="enlace" data-otra>Otra ronda</button></div>`; en('[data-otra]').onclick = () => vRepaso(m); };
    const pinta = () => { if (i >= tot) return fin(); const c = cola[i]; app.innerHTML = `<h1 class="oculto">Repaso con tarjetas</h1><p class="migas">${m ? `<a href="${ruta(m)}">${esc(materia(m).nombre)}</a>` : 'Repaso'}</p><div class="ficha" ${K(c.m)}><div><p class="cuenta">${esc(materia(c.m).corto)}, ${i + 1} de ${tot}</p><div class="preg-g" id="pg">${c.p}</div><div data-r hidden tabindex="-1">${c.r}</div><div class="fila"><button class="btn" data-v>Ver la respuesta</button><button class="btn" data-b hidden>La sabía</button><button class="btn hueco" data-m hidden>No la sabía</button></div><p class="small"><a href="${ruta(c.m, c.t)}">${esc(tema(c.m, c.t).titulo)}</a></p></div><div class="pj">${pieza(c.m)}</div></div>`; montar(app); if (i) gesto(en('.pj .pz'), 'asiente');
      const ver = () => { en('[data-r]').hidden = false; en('[data-v]').hidden = true; en('[data-b]').hidden = en('[data-m]').hidden = false; en('[data-b]').focus({ preventScroll: true }); gesto(en('.pj .pz'), 'asiente', 'abierta'); }, resp = ok => { mapa[c.k] = PLAN.responde(mapa[c.k], ok, h); store.set('tarjetas', mapa); if (ok) bien++; i++; pinta(); const v = en('[data-v]'); if (v) v.focus({ preventScroll: true }); }; en('[data-v]').onclick = ver; en('[data-b]').onclick = () => resp(true); en('[data-m]').onclick = () => resp(false); };
    pinta();
  }

  /* ---------- Nota ---------- */
  function vNota() {
    const g = store.get('nota', { b: '', f: ['', '', '', ''], c: '', e: [['', '0.2'], ['', '0.2']], o: '' }), co = ['catalunya', 'baleares', 'comunidad-valenciana', 'galicia', 'pais-vasco', 'navarra'].includes(aj.comunidad), F4 = ['Lengua', 'Historia o Filosofía', 'Lengua extranjera', 'Modalidad'];
    const inp = (k, v) => `<input type="text" inputmode="decimal" data-k="${k}" value="${esc(v)}" size="5" autocomplete="off">`;
    app.innerHTML = `<h1>¿Qué nota me sale?</h1><div class="nota-v"><form><h2>Acceso</h2><label class="ln"><span>Media de Bachillerato</span>${inp('b', g.b)}</label>${F4.map((t, i) => `<label class="ln"><span>${t}</span>${inp('f' + i, g.f[i])}</label>`).join('')}${co ? `<label class="ln"><span>Lengua cooficial</span>${inp('c', g.c)}</label>` : ''}
      <h2>Para subir hasta 14</h2>${g.e.map((e, i) => `<div class="ln"><label><span>Materia ${i + 1}</span>${inp('e' + i, e[0])}</label><label>Pondera <select data-w="${i}">${['0.1', '0.15', '0.2'].map(p => `<option value="${p}" ${p === e[1] ? 'selected' : ''}>${p.replace('.', ',')}</option>`).join('')}</select></label></div>`).join('')}<label class="ln"><span>Nota que buscas</span>${inp('o', g.o)}</label></form><div class="sale" data-sal role="status"></div></div>
      <p class="small muted">Acceso: 60 % Bachillerato y 40 % PAU, con al menos un 4 en la PAU. Las ponderaciones las publica cada universidad para cada grado: compruébalas en la suya.</p>`;
    const num = s => { const v = parseFloat(String(s).replace(',', '.')); return v >= 0 && v <= 14 ? v : null; }, es = v => v.toFixed(3).replace('.', ',');
    const calc = () => { $$('[data-k]').forEach(i => { const k = i.dataset.k; if (k[0] === 'f') g.f[+k[1]] = i.value; else if (k[0] === 'e') g.e[+k[1]][0] = i.value; else g[k] = i.value; }); $$('[data-w]', app).forEach(s => { g.e[+s.dataset.w][1] = s.value; }); store.set('nota', g);
      const b = num(g.b), f = [...g.f, ...(co ? [g.c] : [])].map(num), s = en('[data-sal]'), esp = g.e.filter(e => num(e[0]) !== null).map(e => ({ nota: num(e[0]), peso: +e[1] })), ex = CALC.nota(0, 0, esp).extra, o = num(g.o); if (b === null || b > 10) { s.innerHTML = '<p class="muted">Escribe tu media de Bachillerato para empezar.</p>'; return; }
      let h = ''; if (f.every(x => x !== null && x <= 10)) { const pau = f.reduce((a, x) => a + x, 0) / f.length, r = CALC.nota(b, pau, esp); h = `<p class="notaza">${es(r.extra ? r.admision : r.acceso)}</p><p>Media de la PAU ${es(pau)}. Acceso ${es(r.acceso)} sobre 10${r.extra ? `, más ${es(r.extra)} de las específicas` : ''}.</p>${r.valida ? '' : `<p class="aviso">${pau < 4 ? 'Con menos de un 4 en la PAU no se hace media.' : 'El acceso tiene que llegar a 5.'}</p>`}`; } else h = '<p class="muted">Rellena las notas de la PAU para ver el total.</p>';
      if (o !== null) { const n = CALC.necesito(b, o, ex); h += `<p class="aviso">${n > 10 ? `Para un ${es(o)} necesitarías más de un 10 en la PAU: sube con las específicas.` : `Para un ${es(o)} necesitas un ${es(Math.max(4, n))} de media en la PAU${ex ? ', contando las específicas' : ''}.`}</p>`; } s.innerHTML = h; };
    app.querySelector('form').oninput = calc; calc();
  }

  function vPau() {
    app.innerHTML = `<h1>Cómo es la PAU</h1><div class="texto"><p class="entra">El mismo formato en toda España, con exámenes hechos por cada comunidad.</p>
      <h2>Los exámenes</h2><p>Cada uno dura 90 minutos, con al menos 30 de descanso entre uno y otro. Para el acceso haces cuatro, o cinco si tu comunidad tiene lengua cooficial:</p><ul><li>Lengua Castellana y Literatura II</li><li>Historia de España o Historia de la Filosofía, a tu elección</li><li>Lengua Extranjera II</li><li>Una materia obligatoria de tu modalidad</li></ul><p>Puedes presentarte además a otras materias para subir nota.</p>
      <h2>Qué te vas a encontrar</h2><p>Hay un único modelo de examen, con elección en algunas preguntas. Al menos el 70 % de la nota viene de preguntas abiertas o semiabiertas: hay que explicar, no marcar casillas.</p>
      <h2>La nota</h2><p>El 60 % es tu media de Bachillerato y el 40 % la PAU, siempre que saques al menos un 4 en ella. <a href="#/nota">Calcula la tuya</a>.</p>
      <p class="small muted">Según el Real Decreto 534/2024 (<a href="https://www.boe.es/buscar/doc.php?id=BOE-A-2024-11858" target="_blank" rel="noopener">BOE-A-2024-11858</a>). Cada comunidad publica sus fechas, criterios y lecturas: mira siempre la web de tu universidad.</p></div>`;
  }

  /* ---------- Ajustes ---------- */
  const FONDOS = [['auto', 'Como el sistema', 'au'], ['claro', 'Claro', 'cl'], ['oscuro', 'Oscuro', 'os']];
  function vAjustes() {
    const ia = aj.ia; app.innerHTML = `<h1>Ajustes</h1><section><h2 id="est">Fondo</h2><div class="temas-v" role="radiogroup" aria-labelledby="est">${FONDOS.map(([k, n, c]) => `<label><input type="radio" name="tema" value="${k}" ${aj.tema === k ? 'checked' : ''}><i class="${c}"></i>${n}</label>`).join('')}</div></section>
      <section><h2>Materias y plan</h2><p>${aj.materias.length ? `${esc(comunidad().nombre)}: ${aj.materias.map(m => esc(materia(m).corto)).join(', ')}.` : `${esc(comunidad().nombre)}, sin materias elegidas.`}</p><a class="enlace" href="#/preparar">Cambiar comunidad, materias y ritmo</a></section>
      <section><h2>Asistente</h2><p>Responde sin conexión con el temario, calcula y busca exámenes. Si conectas una IA, además explica con sus palabras.</p><div class="filtros"><label>Inteligencia artificial<select data-t><option value="no">Sin IA</option><option value="ollama">Ollama, en este ordenador</option><option value="otra">Otro servicio compatible con OpenAI</option></select></label></div><div data-ia hidden><div class="filtros"><label class="crece">Dirección<input type="url" data-u value="${esc(ia.url)}"></label><label>Modelo<input type="text" data-mo value="${esc(ia.modelo)}"></label><label data-cl>Clave<input type="password" data-c value="${esc(ia.clave)}" autocomplete="off"></label></div><p class="small muted" data-av></p><div class="fila"><button class="btn peq" data-pr>Guardar y probar</button><span data-es role="status"></span></div></div></section>
      <section><h2>Tus datos</h2><p>Todo se guarda solo en este navegador.</p><div class="fila"><button class="enlace" data-ex>Descargar una copia</button><label class="enlace"><input type="file" accept=".json,application/json" data-im class="oculto">Restaurar una copia</label><button class="enlace" data-bo>Borrar todo</button></div><p data-ds role="status"></p></section>`;
    $('.temas-v').onchange = e => { aj.tema = e.target.value; guardaAj(); fondo(); };
    const t = en('[data-t]'), u = en('[data-u]'), mo = en('[data-mo]'), c = en('[data-c]'), es = en('[data-es]'), ver = () => { en('[data-ia]').hidden = t.value === 'no'; en('[data-cl]').hidden = t.value === 'ollama'; en('[data-av]').textContent = t.value === 'ollama' ? 'Abre la web con Abrir.bat para que Ollama acepte la conexión. Tus preguntas no salen del ordenador.' : 'La clave se guarda en este navegador y tus preguntas se envían a ese servicio. No la pongas en un ordenador compartido.'; }; t.value = ia.tipo; ver();
    t.onchange = () => { if (t.value === 'ollama') { u.value = 'http://localhost:11434/v1'; mo.value = mo.value || 'qwen3:8b'; } ver(); es.textContent = ''; if (t.value === 'no') { ia.tipo = 'no'; guardaAj(); } };
    en('[data-pr]').onclick = async () => { Object.assign(ia, { tipo: t.value, url: u.value.trim().replace(/\/+$/, ''), modelo: mo.value.trim(), clave: t.value === 'ollama' ? '' : c.value.trim() }); guardaAj(); es.textContent = 'Probando…'; try { await ASIS.probar(); es.textContent = 'Funciona. El asistente ya la usa.'; } catch (e) { es.textContent = e.message; } };
    const ds = en('[data-ds]'); en('[data-ex]').onclick = () => { const o = {}; Object.keys(localStorage).filter(k => k.startsWith('sm:')).forEach(k => { o[k.slice(3)] = store.get(k.slice(3)); }); if (o.ajustes) o.ajustes = { ...o.ajustes, ia: { ...o.ajustes.ia, clave: '' } }; baja(`selectividad-${hoy()}.json`, JSON.stringify({ web: 'selectividad', v: 2, datos: o }), 'application/json'); };
    en('[data-im]').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const d = JSON.parse(await f.text()); if (d.web === 'selectividad' && d.datos && typeof d.datos === 'object') Object.keys(d.datos).forEach(k => store.set(k, d.datos[k])); else if (d.grades && d.exams) store.set('progress', Object.assign({ grades: {}, exams: {}, seen: {} }, d)); else throw 0; location.reload(); } catch (x) { ds.textContent = 'Ese archivo no es una copia de esta web.'; } };
    en('[data-bo]').onclick = e => { if (!e.target.dataset.s) { e.target.dataset.s = 1; e.target.textContent = 'Pulsa otra vez para borrar notas, plan y ajustes'; return; } store.borra(); location.hash = '#/'; location.reload(); };
  }
  const oscuroSis = matchMedia('(prefers-color-scheme: dark)');
  function fondo() { const o = aj.tema === 'oscuro' || (aj.tema === 'auto' && oscuroSis.matches); raizDoc.dataset.tema = o ? 'oscuro' : 'claro'; $('meta[name=theme-color]').content = o ? '#171a36' : '#ffffff'; setTimeout(() => dispatchEvent(new Event('themechange')), 60); }
  oscuroSis.addEventListener('change', () => { if (aj.tema === 'auto') fondo(); });

  const vNada = () => { app.innerHTML = '<h1>Eso no está aquí</h1><p class="entra">El enlace puede ser antiguo.</p><p><a class="btn" href="#/">Volver a Hoy</a></p>'; };

  /* ---------- enrutador ---------- */
  const TIT = { '': 'Hoy', materias: 'Materias', examenes: 'Exámenes', plan: 'Plan', preparar: 'Elegir materias', repaso: 'Repaso', nota: 'Calcular la nota', pau: 'Cómo es la PAU', ajustes: 'Ajustes', universalis: 'Universalis', tablas: 'Tablas y formulario' };
  async function ve() {
    const tk = ++pase; MATES.para(); SESION.cierra(); SOL.para(); UNIV.sale(); let r; try { r = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent); } catch (e) { r = ['?']; } const [a = '', b, c, d] = r;
    // enlaces de la primera versión
    if (esMates(a)) { if (!b) return location.replace(`#/m/${a}`); if (b === 'temario') return location.replace(d ? `#/m/${a}/${d}` : `#/m/${a}`); if (b === 'examenes') return location.replace(`#/examenes/${a}/madrid`); } if (a === 'progreso') return location.replace('#/materias');
    const sec = esMates(a) ? (b === 'examen' ? 'examenes' : 'materias') : { m: 'materias', tablas: 'materias', preparar: 'plan', repaso: 'plan', nota: 'plan', pau: 'plan' }[a] || a; $$('#nav a').forEach(x => x.dataset.s === sec ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
    const mat = a === 'm' ? b : esMates(a) ? a : a === 'examenes' || a === 'repaso' ? (b || '') : ''; const ses = a === 'm' && c && d !== 'apuntes' && materia(b) && tema(b, c); raizDoc.dataset.vista = ses ? 'sesion' : a || 'hoy'; raizDoc.style.setProperty('--k', mat ? color(mat) : '#2f6bff'); app.onclick = null;
    const G = []; if (a === 'm' && esMates(b) && c) G.push('mates', 'graficos'); if (a === 'repaso' && (b ? esMates(b) : misMaterias().some(esMates))) G.push('mates'); if (a === 'examenes') G.push('pdfs'); if (a === 'tablas') G.push('graficos'); if (esMates(a) && innerWidth < 620) G.push('movil-' + a); if (a === 'nota') G.push('calculo');
    try { const esp = setTimeout(() => { if (tk === pase) app.setAttribute('aria-busy', 'true'); }, 150); if (G.length) await cargar(...G); if (esMates(a) || a === 'examenes') await MATES.datos(); clearTimeout(esp); } catch (e) { if (tk === pase) app.innerHTML = '<h1>No se ha podido cargar</h1><p class="entra">Falta un archivo de la web o se ha cortado la conexión.</p><p><button class="btn" data-recarga>Reintentar</button></p>'; return; }
    if (tk !== pase) return; app.removeAttribute('aria-busy');
    if (!a) vHoy(); else if (a === 'materias') vMaterias(); else if (a === 'm') ses ? SESION.abre(app, b, c) : c ? vApuntes(b, c) : vMateria(b); else if (a === 'examenes') vExamenes(b, c); else if (a === 'plan') vPlan(); else if (a === 'preparar') vPreparar(); else if (a === 'repaso') vRepaso(b); else if (a === 'nota') vNota(); else if (a === 'pau') vPau(); else if (a === 'ajustes') vAjustes(); else if (a === 'universalis') UNIV.vista(app); else if (a === 'tablas') MATES.tablas();
    else if (esMates(a) && b === 'examen') MATES.examen(a, r.slice(2).join('/')); else if (esMates(a) && b === 'practica') MATES.practica(a, c); else if (esMates(a) && b === 'problema') MATES.problema(a, c); else vNada();
    const h = $('h1', app); document.title = `${TIT[a] !== undefined ? TIT[a] : h ? h.textContent.trim() : 'Selectividad'} | Selectividad`; scrollTo(0, 0); if (window.ASIS) ASIS.contexto(mat, a === 'm' ? c : ''); if (ve.ya && h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } ve.ya = 1;
  }
  document.addEventListener('click', e => { const i = e.target.closest('img.st'); if (i) i.classList.toggle('grande'); });
  document.addEventListener('click', e => { if (e.target.closest('.salta')) { e.preventDefault(); app.focus(); } else if (e.target.closest('[data-recarga]')) location.reload(); });
  document.addEventListener('submit', e => e.preventDefault()); // ningún formulario sale de la página
  window.APP = { ve, nombreSesion, rutaSesion, deHoy, fondo }; fondo(); addEventListener('hashchange', ve); ve();
})();
