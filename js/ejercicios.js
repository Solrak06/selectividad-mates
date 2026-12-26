/* Los ejercicios del final de cada lección, con su solución explicada. Los datos están en js/ejercicios/<materia>.js:

     EJER('fisica', String.raw`
       # id de la lección
       caso: enunciado                                   un ejercicio; le siguen su pregunta, los pasos de la solución y la idea que queda
       r: pregunta | bien | mal => por qué | …           (o «r num: pregunta | 4,9 | m/s²», o «r hueco: Texto con [palabra/otra válida]»)
       s: un paso de la solución                         tantos como hagan falta
       clave: con lo que te quedas
       caza: Título | Texto con [[mal => bien => por qué]] y ((algo que está bien))     se tocan los trozos que están mal
       vf: Título                                        verdadero o falso; le siguen
       + frase verdadera => por qué
       - frase falsa => por qué
       gen: nombre                                       un problema con números nuevos cada vez (js/ejercicios/gen.js)
     `);

   La solución sale siempre, se acierte o no, junto al dibujo del apartado que más se le parece. */
(function () {
  'use strict';
  const L = lineaTema, D = {}, { parte, TIPO } = leerTemas.partes;
  window.EJER = (m, txt) => {
    const M = D[m] = D[m] || {}; let T = null, u = null;
    txt.split('\n').forEach(cr => {
      const l = cr.trim(); let x; if (!l) return;
      if ((x = l.match(/^# (\S+)$/))) { T = M[x[1]] = M[x[1]] || []; return; }
      if ((x = l.match(/^caso: (.+)$/))) { T.push(u = { k: 'caso', e: x[1], P: null, s: [], clave: '' }); return; }
      if ((x = l.match(/^r(?: (num|hueco))?: (.+)$/))) { if (u.P) throw new Error(`Ejercicios de ${m}: dos preguntas en el mismo caso: «${l.slice(0, 80)}»`); u.P = TIPO[x[1] || ''](x[2]); return; }
      if ((x = l.match(/^s: (.+)$/))) { u.s.push(x[1]); return; }
      if ((x = l.match(/^clave: (.+)$/))) { u.clave = x[1]; return; }
      if ((x = l.match(/^caza: (.+?) \| (.+)$/))) { T.push(u = { k: 'caza', n: x[1], t: trozos(x[2]) }); return; }
      if ((x = l.match(/^vf: (.+)$/))) { T.push(u = { k: 'vf', n: x[1], f: [] }); return; }
      if ((x = l.match(/^([+-]) (.+?) => (.+)$/))) { u.f.push({ v: x[1] === '+', t: x[2], p: x[3] }); return; }
      if ((x = l.match(/^gen: ([\w-]+)$/))) { T.push(u = { k: 'gen', g: x[1] }); return; }
      throw new Error(`Ejercicios de ${m}: no se entiende «${l.slice(0, 80)}»`);
    });
  };
  // el texto de una caza, en trozos: texto suelto, trozo malo { m, b, p } o trozo bueno { ok }
  const trozos = s => s.split(/(\[\[.+?\]\]|\(\(.+?\)\))/).filter(Boolean).map(x => { if (x.startsWith('[[')) { const [m, b, p] = parte(x.slice(2, -2), ' => '); return { m, b, p }; } return x.startsWith('((') ? { ok: x.slice(2, -2) } : x; });
  EJER.de = (m, id) => (D[m] || {})[id] || [];
  EJER.datos = D;

  /* ---------- problemas con números nuevos ---------- */
  // GEN.nombre = r => ({ e, q, n, u, s: [pasos], clave }); r da los números: r.i(a, b[, paso]) entero, r.d(a, b, decimales) decimal, r.de([…]) uno de la lista
  const GEN = window.GEN = window.GEN || {};
  const azar = sem => { let s = sem >>> 0; const f = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; return { f, i: (a, b, p = 1) => a + p * Math.floor(f() * (Math.floor((b - a) / p) + 1)), d: (a, b, c = 1) => +(a + f() * (b - a)).toFixed(c), de: l => l[Math.floor(f() * l.length)] }; };
  // un número como se escribe aquí: coma decimal y, si hace falta, potencia de diez. es() va dentro de una fórmula; ll(), en el texto
  const cifras = (x, c) => { const t = c === undefined ? +x.toPrecision(3) : +x.toFixed(c); return String(t); };
  const es = (x, c) => { const a = Math.abs(x); if (a && (a < .001 || a >= 1e6)) { const e = Math.floor(Math.log10(a)), m = +(x / 10 ** e).toFixed(2); return `${m === 1 ? '' : String(m).replace('.', '{,}') + '\\cdot '}10^{${e}}`; } return cifras(x, c).replace('.', '{,}'); };
  const ll = (x, c) => cifras(x, c).replace('.', ',');
  const genera = (g, sem) => { const o = GEN[g](azar(sem), es, ll); return { k: 'caso', g, e: o.e, P: o.o ? { q: o.q, o: o.o.map((x, i) => ({ t: x[0], f: x[1] || '', ok: !i })) } : { q: o.q, n: o.n, nt: es(o.n, o.c).replace(/\{,\}/g, ','), u: o.u || '', f: '' }, s: o.s, clave: o.clave }; };
  EJER.genera = genera;

  /* ---------- el apartado de la lección que más se parece a un ejercicio, por sus palabras (y, con menos peso, las de su explicación a fondo): su dibujo acompaña a la solución ---------- */
  const palabras = s => new Set((N.norm(s.replace(/\$[^$]+\$/g, ' ').replace(/<[^>]+>/g, ' ')).match(/[a-zñ]{4,}/g) || []).map(w => w.slice(0, 7)));
  const afondo = (id, t) => { for (const m in window.FONDOS || {}) { const a = (FONDOS[m][id] || {})[FONDO.clave(t)]; if (a) return a.p.join(' '); } return ''; };
  function apartado(X, txt) {
    const T = palabras(txt); let mejor = -1, top = 0; const S = X.secciones || [], frec = {}; const P = S.map(s => { const c = palabras(s.html), t = palabras(s.titulo || ''), h = palabras(afondo(X.id, s.titulo)); new Set([...c, ...t, ...h]).forEach(w => { frec[w] = (frec[w] || 0) + 1; }); return [c, t, h]; });
    S.forEach((s, i) => { if (!SESION.escenaDe(s).e) return; let n = 0; T.forEach(w => { if (P[i][0].has(w)) n += 1 / frec[w]; if (P[i][1].has(w)) n += 1.5 / frec[w]; if (P[i][2].has(w)) n += .6 / frec[w]; }); if (n > top) { top = n; mejor = i; } }); return mejor;
  }
  EJER.apartado = apartado;
  const texto = E => E.k === 'caso' ? [E.e, E.P.q, ...E.s, E.clave].join(' ') : E.k === 'caza' ? E.t.map(x => typeof x === 'string' ? x : x.ok || x.b + ' ' + x.p).join(' ') : E.f.map(f => f.t + ' ' + f.p).join(' ');

  /* ---------- la solución: los pasos en una hoja y, al lado, el dibujo. Si has acertado sale entera; si no, se destapa de paso en paso y el dibujo avanza con ella ---------- */
  function solucion(C, X, E, titulo, pasos, clave, entera = true) {
    const { $, montar } = N, { pieza, gesto, QUIETO } = PIEZAS, i = apartado(X, texto(E)), V = i >= 0 ? SESION.escenaDe(X.secciones[i]).e : ''; const d = document.createElement('section'); d.className = 'sol' + (V ? ' con' : ''); if (pasos.length < 3) entera = true; if (!entera) d.classList.add('pasea'); d.setAttribute('aria-label', titulo);
    d.innerHTML = `<div class="sol-t"><h3 tabindex="-1">${titulo}</h3><ol class="${pasos[0] && pasos[0].c ? 'lista' : ''}">${pasos.map((p, k) => `<li style="--i:${entera ? k : 0}"${p.c ? ` class="${p.c}"` : ''}${entera || !k ? '' : ' hidden'}><div>${p.x ? `<s>${L(p.x)}</s> ` : ''}${L(p.t || p)}${p.p ? `<p>${L(p.p)}</p>` : ''}</div></li>`).join('')}</ol>${entera ? '' : `<div class="guia-s">${pieza(C.id, 'fija')}<button class="btn hueco" data-paso>Siguiente paso</button><button class="enlace" data-todo>Verla entera</button></div>`}${clave ? `<p class="clave" style="--i:${entera ? pasos.length : 0}"${entera ? '' : ' hidden'}>${pieza(C.id, 'fija')}<span>${L(clave)}</span></p>` : ''}</div>${V ? `<div class="sol-d"><div class="esc-d" aria-hidden="true"></div><p><a href="${N.ruta(C.m_, C.t)}/apuntes/${i + 1}">Repasar «${L(X.secciones[i].titulo || X.titulo)}»</a></p></div>` : ''}`;
    C.m.appendChild(d); if (/\$/.test(d.textContent)) montar(d); let S = null; if (V) { S = ESC.monta($('.esc-d', d), V, C.m_); if (entera) S.empieza(99); else S.empieza(0); const antes = C.fin; C.fin = () => { if (antes) antes(); S.quita(); }; }
    if (!entera) {
      const li = N.$$('ol>li', d), n = li.length, g = $('.guia-s', d), z = $('.pz', g), cl = $('.clave', d); let k = 1; $('ol', d).setAttribute('aria-live', 'polite'); gesto(z, 'ensena');
      const saca = hasta => { for (; k < hasta; k++) { li[k].style.setProperty('--i', hasta - k > 1 || hasta === n && k < n - 1 ? k % 4 : 0); li[k].hidden = false; } if (S) S.ir(Math.max(S.k, Math.round((k - 1) / (n - 1) * (S.K - 1)))); if (k < n) { gesto(z, 'asiente'); PIEZAS.pose(z, 'ensena', 900); return; }
        g.remove(); if (cl) { cl.hidden = false; gesto($('.pz', cl), 'salta', 'abierta'); } const f = cl || li[n - 1], r = f.getBoundingClientRect(); if (r.bottom > innerHeight - 90) f.scrollIntoView({ block: 'center', behavior: QUIETO() ? 'auto' : 'smooth' }); const s = $('[data-sig]', C.p) || $('.btn', C.p); if (s) s.focus({ preventScroll: true }); };
      $('[data-paso]', d).onclick = () => { saca(k + 1); if (k < n) { const r = g.getBoundingClientRect(); if (r.bottom > innerHeight - 90) scrollBy({ top: r.bottom - innerHeight + 130, behavior: QUIETO() ? 'auto' : 'smooth' }); } }; $('[data-todo]', d).onclick = () => saca(n);
    }
    const h = $('h3', d); requestAnimationFrame(() => { const r = d.getBoundingClientRect(); if (r.top > innerHeight * .55) scrollBy({ top: r.top - innerHeight * .42, behavior: QUIETO() ? 'auto' : 'smooth' }); }); setTimeout(() => gesto($('.clave .pz', d), 'saluda', 'contenta'), 900); return h;
  }

  /* ---------- cada tipo en su pantalla. o: { pie, boton, sigue(), hecho() } ---------- */
  const barra = (C, o, medio = '') => { C.p.innerHTML = `<span class="muted">${o.pie}</span>${medio}<button class="btn hueco" data-sig style="margin-left:auto">Saltar</button>`; const b = N.$('[data-sig]', C.p); b.onclick = () => { if (C.fin) { C.fin(); C.fin = null; } o.sigue(); }; return () => { b.classList.remove('hueco'); b.textContent = o.boton; o.hecho(); }; };

  // si la frase con el hueco ya está en la pregunta, arriba solo queda lo que añade el enunciado: la palabra que hay que usar y la pista
  const enunciado = E => { if (!E.P.h) return E.e; let usa = ''; const r = E.e.replace(/\*[^*]*___[^*]*\*/, m => { const p = m.match(/\(([^)]+)\)/); if (p) usa = `**${p[1]}**`; return ''; }).trim(); return r === E.e.trim() ? E.e : [usa, r].filter(Boolean).join(' · '); };
  function caso(C, X, E, o) {
    const { $, montar } = N; const q = SESION.pregunta(C, { ...E.P }, {
      semilla: E.e.length + 3, base: 0, final: 0, boton: o.boton, pie: `<span class="muted">${o.pie}</span><button class="enlace" data-rinde>Ver la solución</button>`, enun: enunciado(E),
      alFin(ok) { const r = $('[data-rinde]', C.p); if (r) { if (E.g) { r.textContent = innerWidth < 760 ? 'Con otros números' : 'Otro con números nuevos'; r.onclick = () => { if (C.fin) { C.fin(); C.fin = null; } pon(C, X, { k: 'gen', g: E.g }, o); }; } else r.remove(); } o.hecho(ok); solucion(C, X, E, 'Solución', E.s, E.clave, !!ok); },
      sigue: o.sigue,
    }); $('[data-rinde]', C.p).onclick = () => q.rinde(); montar(C.p);
  }

  function caza(C, X, E, o) {
    const { $, $$, montar } = N, { pieza, gesto, cara } = PIEZAS, M = E.t.filter(x => x.m), n = M.length; let hay = 0, fin = false;
    C.m.innerHTML = `<div class="haz caza"><div><h2>${L(E.n)}</h2><p class="muted">Hay ${['', 'un error', 'dos errores', 'tres errores', 'cuatro errores', 'cinco errores'][n]}. Toca lo que esté mal.</p><p class="hoja-c">${E.t.map((x, i) => typeof x === 'string' ? L(x) : `<button class="tro" data-i="${i}">${L(x.m || x.ok)}</button>`).join('')}</p><p class="dice" role="status"></p></div><div class="pj" style="--p:0">${pieza(C.id)}</div></div>`; montar(C.m);
    const listo = barra(C, o, '<button class="enlace" data-rinde>Ver la solución</button>'), di = $('.dice', C.m), z = $('.pj .pz', C.m), pj = $('.pj', C.m); gesto(z, 'piensa', 'piensa');
    const arregla = (b, x, yo) => { x.yo = yo; b.disabled = true; b.className = 'tro mal' + (yo ? '' : ' visto'); b.insertAdjacentHTML('afterend', `<ins>${L(x.b)}</ins>`); if (/\$/.test(x.b)) montar(b.nextElementSibling); };
    const acaba = todo => { if (fin) return; fin = true; $$('.tro', C.m).forEach(b => { const x = E.t[b.dataset.i]; if (x.m && !b.disabled) arregla(b, x, 0); b.disabled = true; }); $('[data-rinde]', C.p).remove(); gesto(z, todo ? 'fiesta' : 'asiente', todo ? 'abierta' : 'contenta'); di.textContent = todo ? 'Los has cazado todos.' : `Has encontrado ${hay} de ${n}.`; di.className = 'dice ' + (todo ? 'si' : ''); listo(); solucion(C, X, E, 'Por qué estaban mal', M.map(x => ({ x: x.m, t: x.b, p: x.p, c: x.yo ? 'si' : 'no' }))); };
    $$('.tro', C.m).forEach(b => { b.onclick = () => { const x = E.t[b.dataset.i]; if (x.m) { hay++; arregla(b, x, 1); pj.style.setProperty('--p', hay / n); di.innerHTML = L(x.p); di.className = 'dice si'; if (/\$/.test(x.p)) montar(di); if (hay === n) acaba(true); else gesto(z, 'salta', 'abierta'); } else { b.classList.add('bueno'); b.disabled = true; di.textContent = 'Eso está bien.'; di.className = 'dice no'; gesto(z, 'no', 'triste'); setTimeout(() => cara(z, 'contenta'), 900); } }; });
    $('[data-rinde]', C.p).onclick = () => acaba(false); scrollTo(0, 0);
  }

  function vf(C, X, E, o) {
    const { $, $$, montar } = N, { pieza, gesto, QUIETO } = PIEZAS, n = E.f.length, R = []; let i = 0;
    C.m.innerHTML = `<div class="haz vf"><div><p class="muted cuenta"></p><h2 class="frase" aria-live="polite"></h2><div class="vf-b"><button class="fic" data-v="1">Verdadero</button><button class="fic" data-v="0">Falso</button></div><p class="dice" role="status"></p><button class="btn" data-otra hidden>Otra frase</button></div><div class="pj" style="--p:0">${pieza(C.id)}</div></div>`;
    const listo = barra(C, o), h = $('.frase', C.m), B = $$('.vf-b .fic', C.m), di = $('.dice', C.m), ot = $('[data-otra]', C.m), z = $('.pj .pz', C.m);
    const saca = () => { const f = E.f[i]; $('.cuenta', C.m).textContent = `${E.n}: ${i + 1} de ${n}`; h.innerHTML = L(f.t); if (/\$/.test(f.t)) montar(h); di.textContent = ''; di.className = 'dice'; ot.hidden = true; B.forEach(b => { b.disabled = false; b.classList.remove('bien', 'mal'); }); gesto(z, 'piensa', 'piensa'); if (!QUIETO()) h.animate([{ opacity: 0, translate: '18px 0' }, { opacity: 1, translate: '0 0' }], { duration: 260, easing: 'cubic-bezier(.2,.7,.2,1)' }); };
    const juzga = v => { const f = E.f[i], ok = v === f.v; R.push(ok); B.forEach(b => { b.disabled = true; if (!!+b.dataset.v === f.v) b.classList.add('bien'); else if (!ok) b.classList.add('mal'); }); di.innerHTML = L(f.p); if (/\$/.test(f.p)) montar(di); di.className = 'dice ' + (ok ? 'si' : 'no'); gesto(z, ok ? 'salta' : 'no', ok ? 'abierta' : 'triste'); $('.pj', C.m).style.setProperty('--p', R.length / n);
      if (++i < n) { ot.hidden = false; ot.focus({ preventScroll: true }); } else { listo(); const b = R.filter(Boolean).length; if (b === n) setTimeout(() => gesto(z, 'fiesta', 'abierta'), 500); solucion(C, X, E, `Has acertado ${b} de ${n}`, E.f.map((f, k) => ({ t: f.t, p: `${f.v ? '**Verdadero.**' : '**Falso.**'} ${f.p}`, c: R[k] ? 'si' : 'no' }))); } };
    B.forEach(b => { b.onclick = () => juzga(!!+b.dataset.v); }); ot.onclick = saca; saca(); scrollTo(0, 0);
  }

  function pon(C, X, E, o) { if (C.fin) { C.fin(); C.fin = null; } if (E.k === 'gen') E = genera(E.g, Math.floor(Math.random() * 1e9)); ({ caso, caza, vf })[E.k](C, X, E, o); }
  EJER.pon = pon;

  /* ---------- en los apuntes: el enunciado y, plegada, su solución. Impresos salen abiertos ---------- */
  EJER.hoja = A => A.length ? `<ol class="ej-a">${A.map(E => `<li>${E.k === 'caso' ? `<p>${L(E.e)}</p><p><b>${L(E.P.q)}</b></p>` : E.k === 'caza' ? `<p><b>${L(E.n)}.</b> Encuentra lo que está mal:</p><p>${E.t.map(x => L(typeof x === 'string' ? x : x.m || x.ok)).join('')}</p>` : `<p><b>${L(E.n)}.</b> ¿Verdadero o falso?</p><ul>${E.f.map(f => `<li>${L(f.t)}</li>`).join('')}</ul>`}<details><summary>Ver la solución</summary>${E.k === 'caso' ? `<ol>${E.s.map(s => `<li>${L(s)}</li>`).join('')}</ol>${E.clave ? `<p><b>${L(E.clave)}</b></p>` : ''}` : E.k === 'caza' ? `<ul>${E.t.filter(x => x.m).map(x => `<li><s>${L(x.m)}</s> <b>${L(x.b)}</b>. ${L(x.p)}</li>`).join('')}</ul>` : `<ul>${E.f.map(f => `<li><b>${f.v ? 'Verdadero' : 'Falso'}.</b> ${L(f.p)}</li>`).join('')}</ul>`}</details></li>`).join('')}</ol>` : '';
  const sale = (E, sem) => E.k === 'gen' ? genera(E.g, sem) : E;
  EJER.apuntes = (m, id) => EJER.hoja(EJER.de(m, id).map(E => sale(E, id.length * 7 + 3)));
  // uno al azar, para el asistente: con números nuevos si los hay
  let salio = ''; EJER.uno = (m, id) => { const A = EJER.de(m, id); if (!A.length) return ''; const C = A.filter(E => E.k === 'gen' || `${m}/${id}/${A.indexOf(E)}` !== salio), B = C.length ? C : A, E = B[Math.random() * B.length | 0]; salio = `${m}/${id}/${A.indexOf(E)}`; return EJER.hoja([sale(E, Date.now() % 1e6 | 1)]).replace('<ol class="ej-a">', '<ol class="ej-a uno">'); };
})();
