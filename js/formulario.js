/* El formulario que se ve. Los datos y las cuentas están en js/formulas.js.
   vista(app, materia, id): la página de fórmulas de una materia · detalle(el, f): una fórmula que se toca, se despeja y se calcula ·
   panel(el, problema): las que hacen falta en un problema de Matemáticas · sala(el, materia, preguntas): el formulario al lado de un examen en PDF ·
   juego(app, materia): diez preguntas con sus fórmulas · lista(l): las de una respuesta de «Preguntar» */
(function () {
  'use strict';
  const { $, $$, esc, prog, guardaProg, tema, ruta, formulas } = N, { pieza, gesto, cara, QUIETO } = PIEZAS, F = FORMULA, L = lineaTema;
  const anima = (x, k, o) => QUIETO() ? null : x.animate(k, { duration: 260, easing: 'cubic-bezier(.2,.7,.2,1)', ...o });
  const grande = t => `$${/frac|binom|int|lim|sum/.test(t) ? '\\displaystyle ' : ''}${t}$`, parte = t => { const R = ['']; let h = 0; for (let i = 0; i < t.length; i++) { if (t[i] === '{') h++; if (t[i] === '}') h--; if (!h && t.startsWith('\\qquad', i) && !/\\left/.test(t)) { R[R.length - 1] = R[R.length - 1].replace(/[,;]\s*$/, ''); R.push(''); i += 5; continue; } R[R.length - 1] += t[i]; } return R; }, // lo que va separado con \qquad puede bajar de línea
    enTex = f => f.tex.map(t => `<span>${parte(t).map(x => `<span>${grande(x)}</span>`).join('')}</span>`).join(''), dibuja = f => enTex(f) + f.txt.map(t => `<div class="fm-w">${F.frase(t, L)}</div>`).join(''),
    // en la lista, solo el primer renglón de lo que va en palabras, o la primera fila si es una tabla; lo demás sale al abrirla y al imprimir
    corta = f => { const i = f.txt.findIndex(t => !t.startsWith('||')), una = i < 0 && f.txt.length ? f.txt[0].split('\n')[1].slice(2).split(' | ').map(x => x.trim()) : null; return enTex(f) + (una ? `<span class="fm-w fm-1">${una.map(L).join('<i> · </i>')}</span>` : '') + f.txt.map((t, j) => `<span class="fm-w${j === i ? '' : ' fm-im'}">${F.frase(t, L)}</span>`).join(''); }, nombre = m => N.nombreForm(m);

  /* ---------- un número escrito como se escribe a mano: «3,5», «6,67·10^-11», «5 cm», «1/2» ---------- */
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', pega = n => { const a = Math.abs(n); if (a && (a >= 1e6 || a < 1e-3)) { const e = Math.floor(Math.log10(a) + 1e-9); return `${String(+(n / 10 ** e).toPrecision(5)).replace('.', ',')}·10${[...String(e)].map(c => c === '-' ? '⁻' : SUP[c]).join('')}`; } return String(+n.toPrecision(8)).replace('.', ','); };
  function numero(s, u) {
    let t = String(s).trim().replace(/(\d)\s?['’‘´`]\s?(?=\d)/g, '$1,').replace(/[−–]/g, '-').replace(/[⁰¹²³⁴-⁹⁻]+/g, x => '^' + [...x].map(c => c === '⁻' ? '-' : SUP.indexOf(c)).join('')).replace(/(\d)\s+(?=\d)/g, '$1').replace(/\s*[·×*x]\s*10\s*\^?\s*\(?\s*([-+]?\d+)\s*\)?/i, 'e$1').replace(/^10\s*\^\s*\(?([-+]?\d+)\)?/, '1e$1');
    if (/^\d{1,3}(\.\d{3})+(,\d+)?(?!\d|e)/.test(t)) t = t.replace(/\.(?=\d{3})/g, ''); const m = t.match(/^([-+]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[-+]?\d+)?)(?:\s*\/\s*(\d+(?:[.,]\d+)?))?\s*(.*)$/i); if (!m) return { mal: 'Escribe un número.' };
    const n = +m[1].replace(',', '.') / (m[2] ? +m[2].replace(',', '.') : 1), w = m[3].trim(); if (!w || w === u) return { n }; const a = F.unidad(w), b = F.unidad(u); if (!a || !b) return { mal: `Escribe solo el número${u ? `, en ${u}` : ''}.` }; if (a[0] !== b[0]) return { mal: `Tiene que ir en ${u}.` }; return { n: F.pasaA(n, w, u) };
  }

  /* ---------- una fórmula que se maneja ---------- */
  function detalle(box, f, o = {}) {
    const LT = f.eq ? F.letras(f) : [], cal = LT.length > 1, t = tema(f.m, f.t), puede = x => !!F.despeja(f, x) || (f.s.find(s => s.v === x) || {}).d === null; let v = o.v && LT.includes(o.v) ? o.v : LT[0];
    const D = Object.assign({}, o.datos), una = s => cal && LT.includes(s.v);
    box.innerHTML = `<div class="fm-g"${!cal && o.lista && !f.txt.length ? ' hidden' : ''}></div>${cal ? '<p class="fm-ay">Toca la letra que buscas y escribe las demás.</p>' : ''}${f.s.length ? `<ul class="fm-l${cal ? ' cal' : ''}">${f.s.map(s => una(s) ? `<li data-v="${esc(s.v)}"><button class="fm-k" aria-pressed="false"${puede(s.v) ? '' : ' disabled'} aria-label="Buscar ${esc(s.q.replace(/\$/g, ''))}">$${s.x}$</button><label><span>${L(s.q)}</span><span class="fm-i"><input autocomplete="off" spellcheck="false" value="${D[s.v] !== undefined ? pega(D[s.v]) : s.d !== null ? pega(s.d) : ''}"><i>${esc(s.u)}</i></span></label></li>` : `<li><b class="fm-k">$${s.x}$</b><span>${L(s.q)}${s.u ? `, en ${esc(s.u)}` : ''}</span></li>`).join('')}</ul>` : ''}
      ${cal ? '<div class="fm-r" role="status"></div><details class="fm-c"><summary>Cómo se despeja</summary><ol></ol></details>' : ''}${f.para ? `<p class="fm-p">${L(f.para)}</p>` : ''}${t ? `<p><a class="enlace" href="${ruta(f.m, f.t)}">La lección: ${L(t.titulo)}</a></p>` : ''}`;
    const G = $('.fm-g', box), R = $('.fm-r', box), pinta = mueve => {
      const z = cal && v !== LT[0] ? F.despeja(f, v) : null, S = f.s.find(s => s.v === v); G.innerHTML = z ? `<span>${grande(`${S.x}=${F.tex(z.x, f)}`)}</span>` : dibuja(f); formulas(G); if (mueve) anima(G, [{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }]);
      if (!cal) return; $$('li[data-v]', box).forEach(li => { const es = li.dataset.v === v; li.classList.toggle('fm-b', es); $('button', li).setAttribute('aria-pressed', es); $('input', li).readOnly = es; if (es) $('input', li).value = ''; $('input', li).placeholder = es ? 'lo que buscas' : ''; });
      const C = $('.fm-c', box); C.hidden = !z; if (z) { $('ol', C).innerHTML = z.pasos.map(p => `<li><p>${L(p.h)}</p>$${p.tex}$</li>`).join(''); formulas(C); }
    }, cuenta = () => {
      if (!cal) return; const datos = {}; let mal = '', faltan = 0; $$('li[data-v]', box).forEach(li => { if (li.dataset.v === v) return; const i = $('input', li), s = f.s.find(x => x.v === li.dataset.v); i.removeAttribute('aria-invalid'); if (!i.value.trim()) { faltan++; return; } const r = numero(i.value, s.u); if (r.mal) { mal = mal || `${s.q[0].toUpperCase()}${s.q.slice(1).replace(/\$/g, '')}: ${r.mal[0].toLowerCase()}${r.mal.slice(1)}`; i.setAttribute('aria-invalid', 'true'); } else datos[s.v] = r.n; });
      const out = $('.fm-b input', box), S = f.s.find(s => s.v === v); if (out) out.value = ''; if (mal) { R.textContent = mal; return; } if (faltan) { R.textContent = ''; return; }
      const r = F.calcula(f, datos, v); if (!r.v || !r.v.length) { R.textContent = 'Con esos números no hay resultado. Revísalos.'; return; }
      out.value = r.v.map(x => pega(+x.toPrecision(4))).join('  o  '); R.innerHTML = `${r.t ? `<span>$${S.x}=${r.t}$</span>` : ''}<b>${r.v.map(x => F.cifra(x)).join(' o ')}${S.u ? ` ${esc(S.u)}` : ''}</b>`; formulas(R); if (o.al) o.al(r);
    };
    if (cal) { box.onclick = e => { const b = e.target.closest('.fm-k'); if (!b || b.disabled || b.tagName !== 'BUTTON') return; const n = b.parentElement.dataset.v; if (n === v) return; const vieja = $(`li[data-v="${CSS.escape(v)}"] input`, box), s = f.s.find(x => x.v === v), antes = vieja.value; v = n; pinta(true); vieja.value = antes.split('  o  ')[0] || (s.d !== null ? pega(s.d) : ''); cuenta(); }; box.oninput = cuenta; }
    formulas(box); pinta(); if (cal) cuenta();
  }
  // una lista de fórmulas que se abren al tocarlas
  function filas(l, abre) { return `<ul class="fm-m">${l.map(f => `<li><button data-f="${f.m}:${f.id}" aria-expanded="false"><b>${L(f.n)}</b><span class="fm-t">${corta(f)}</span></button></li>`).join('')}</ul>${abre || ''}`; }
  function abre(el) {
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-f]'); if (!b || !el.contains(b)) return; const li = b.parentElement, ya = b.getAttribute('aria-expanded') === 'true'; $$('[data-f][aria-expanded=true]', el).forEach(x => { x.setAttribute('aria-expanded', 'false'); const d = $('.fm-d', x.parentElement); if (d) d.remove(); }); if (ya) return;
      b.setAttribute('aria-expanded', 'true'); const d = document.createElement('div'), [m, id] = b.dataset.f.split(':'); d.className = 'fm-d'; li.append(d); detalle(d, F.una(m, id), { lista: 1 }); anima(d, [{ opacity: 0, translate: '0 -8px' }, { opacity: 1, translate: '0 0' }]);
    });
  }

  /* ---------- las que hacen falta en un problema: el botón «Fórmulas» de los exámenes ---------- */
  function panel(el, k, m) {
    const P = F.problema(ENUN[k], EXPL[k], m), ya = new Set(); if (!P.length) { el.innerHTML = '<p>Este problema sale razonando: no pide ninguna fórmula.</p>'; return; }
    el.innerHTML = P.map(p => { const n = p.l.filter(f => !ya.has(f.id)), v = p.l.filter(f => ya.has(f.id)); n.forEach(f => ya.add(f.id)); return `<section>${p.n && P.length > 1 ? `<h3>${esc(p.n)}</h3>` : ''}<div>${n.length ? filas(n) : ''}${v.length ? `<p class="muted">${n.length ? 'Y otra vez' : 'Las mismas'}: ${v.map(f => L(f.n[0].toLowerCase() + f.n.slice(1))).join(', ')}.</p>` : ''}</div></section>`; }).join('') + `<p><a class="enlace" href="#/formulas/${m}">${nombre(m) === 'Fórmulas' ? 'Todas las fórmulas' : 'Todo el formulario'}</a></p>`;
    formulas(el); abre(el);
  }
  // botón que abre y cierra el panel; de(): dónde va y qué problema es
  function boton(b, k, m) {
    b.onclick = () => { const ab = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', !ab); if (ab) { b.fm.remove(); return; } if (!b.fm) { b.fm = document.createElement('div'); b.fm.className = 'fm-x'; panel(b.fm, k, m); } b.closest('.fila').after(b.fm); anima(b.fm, [{ opacity: 0, translate: '0 -10px' }, { opacity: 1, translate: '0 0' }]); };
  }

  /* ---------- la página de una materia ---------- */
  const caza = (m, q) => { const n = norm(q), T = F.todas(m), S = new Map(F.busca(q, m, true).map(r => [r.f, r.p])); return T.filter(f => S.has(f) || f.alias.some(a => a.includes(n)) || f.s.some(s => n.length > 2 && norm(s.q).includes(n))).sort((a, b) => (S.get(b) || 0) - (S.get(a) || 0)); }, norm = F.norm;
  const bloques = m => F.de(m).map(b => `<section><h2>${esc(b.n)}</h2>${filas(b.l)}</section>`).join('');
  const busca = (el, m, de) => { const i = $('[data-q]', el), C = $('.fm-lista', el), todo = C.innerHTML; i.oninput = () => { const q = i.value.trim(); if (!q) { C.innerHTML = todo; formulas(C); return; } const l = caza(m, q); C.innerHTML = l.length ? `<section>${filas(l.slice(0, 30))}</section>` : `<p class="muted">No hay nada con ese nombre. Prueba con otra palabra, como «${esc((de || F.todas(m))[0].n.toLowerCase())}».</p>`; formulas(C); }; };
  function vista(app, m, id) {
    const M = materia(m), T = F.todas(m), mejor = (prog.form || {})[m], ancho = () => innerWidth > 1000;
    app.innerHTML = `<div class="cabm"><div><p class="migas"><a href="${ruta(m)}">${esc(M.corto)}</a></p><h1>${nombre(m)}</h1><p class="entra">${nombre(m) === 'Fórmulas' ? `${T.length} fórmulas. Toca una para ver qué es cada letra, despejar la que buscas y hacer la cuenta.` : `${T.length} esquemas. Toca uno para ver cómo se forma, cuándo se usa y su lección.`}</p><div class="fila"><a class="btn" href="#/formulas/${m}/juego">Ponme a prueba</a><button class="enlace" data-tapa aria-pressed="false">Tapar</button><button class="enlace" data-imp>Imprimir</button>${mejor ? `<span class="muted">Tu mejor ronda: ${mejor} de 10</span>` : ''}</div></div><div class="mundo">${DECO(m)}${pieza(m)}</div><i class="raya"></i></div>
      <label class="fm-q"><span class="oculto">Buscar</span><input type="search" data-q placeholder="Busca: ${esc(T[Math.min(4, T.length - 1)].n.toLowerCase())}"></label><div class="fm"><div class="fm-lista">${bloques(m)}</div><aside class="fm-a"></aside></div>`;
    const A = $('.fm-a', app), lista = $('.fm-lista', app); formulas(lista); busca(app, m);
    const elige = (f, foco) => { $$('.fm-lista [data-f]', app).forEach(b => b.setAttribute('aria-expanded', b.dataset.f === `${f.m}:${f.id}`)); A.innerHTML = `<h2>${L(f.n)}</h2><div class="fm-d"></div>`; detalle($('.fm-d', A), f); anima(A, [{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }]); if (foco) history.replaceState(null, '', `#/formulas/${m}/${f.id}`); };
    lista.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; if (app.classList.contains('fm-tapa') && !b.classList.contains('vista')) { b.classList.add('vista'); e.stopImmediatePropagation(); return; } if (!ancho()) return; e.stopImmediatePropagation(); const [x, y] = b.dataset.f.split(':'); elige(F.una(x, y), true); }); abre(lista);
    const f0 = id && F.una(m, id) || T.find(f => f.eq) || T[0]; if (ancho()) elige(f0); if (id && F.una(m, id)) { const b = $(`[data-f="${f0.m}:${f0.id}"]`, lista); if (b) { if (!ancho()) b.click(); requestAnimationFrame(() => b.scrollIntoView({ block: 'center' })); } }
    $('[data-tapa]', app).onclick = e => { const s = app.classList.toggle('fm-tapa'); e.target.setAttribute('aria-pressed', s); e.target.textContent = s ? 'Destapar' : 'Tapar'; $$('.vista', lista).forEach(x => x.classList.remove('vista')); }; $('[data-imp]', app).onclick = () => print();
  }

  /* ---------- al lado de un examen en PDF ---------- */
  function sala(el, m, preguntas) {
    const Q = preguntas || [];
    el.innerHTML = `<div class="fm-s"><h2>${nombre(m)}</h2><label class="fm-q"><span class="oculto">Buscar una fórmula</span><input type="search" data-q placeholder="Buscar"></label><div class="fm-lista">${Q.length ? `<div class="fm-x"><p class="muted">Las que parecen hacer falta, por cómo está escrita cada pregunta. Debajo, todas.</p>${Q.map(q => `<section><h3>${esc(q.n.replace('_', ', '))}</h3><div>${filas(q.l)}</div></section>`).join('')}</div>` : ''}${bloques(m)}</div></div>`; const C = $('.fm-lista', el); formulas(C); abre(C); busca(el, m);
  }

  /* ---------- la ronda: diez preguntas con las fórmulas de la materia ---------- */
  const azar = l => l[Math.floor(Math.random() * l.length)], mezcla = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  // despejes que parecen buenos: algo que sube y tendría que bajar, o una raíz que falta
  function falsos(f, z) {
    const { O, N: num, vale } = F.arbol, d = {}; F.letras(f).forEach((x, i) => { d[x] = 1.7 + i * .83; }); const bien = vale(z, d), R = new Map(), mete = x => { const n = vale(x, d); if (isFinite(n) && Math.abs(n - bien) > 1e-6 && ![...R.values()].some(k => Math.abs(k[1] - n) < 1e-6)) R.set(F.tex(x, f), [x, n]); };
    const cambia = (x, pon) => { if (x.t === '*') pon(O('/', x.a, x.b)); if (x.t === '/') { pon(O('*', x.a, x.b)); pon(O('/', x.b, x.a)); } if (x.t === '+') pon(O('-', x.a, x.b)); if (x.t === '-') pon(O('+', x.a, x.b)); if (x.t === '^') pon(x.a); if (x.t === 'f' && x.n === 'sqrt') pon(x.a); if (x.a) cambia(x.a, y => pon({ ...x, a: y })); if (x.b) cambia(x.b, y => pon({ ...x, b: y })); };
    cambia(z, mete); if (z.t !== '/') mete(O('/', num(1), z)); return mezcla([...R.keys()]);
  }
  function pregunta(m, usadas) {
    const linea = f => f.txt.find(t => !t.startsWith('||')), cara = f => f.tex.length ? grande(f.tex[0]) : L(linea(f)), T = F.todas(m).filter(f => f.tex.length ? f.tex[0].length < 110 && !/array/.test(f.tex[0]) : linea(f) && linea(f).length < 130), libres = T.filter(f => !usadas.has(f.id)), f = azar(libres.length ? libres : T), cerca = mezcla(F.de(m).find(b => b.l.includes(f)).l.filter(x => x !== f && T.includes(x))), otras = [...cerca, ...mezcla(T.filter(x => x !== f && !cerca.includes(x)))]; usadas.add(f.id);
    const tipos = ['nombre', 'cual']; if (f.s.length > 1) tipos.push('letra'); if (f.eq) tipos.push('despeja', 'despeja'); const tipo = azar(tipos), ops = (bien, mal) => mezcla([[bien, true], ...[...new Set(mal)].filter(x => x !== bien).slice(0, 3).map(x => [x, false])]);
    if (tipo === 'cual') return { f, p: `¿Cuál es? ${L(f.n)}`, o: ops(cara(f), otras.map(cara)) };
    if (tipo === 'letra' && f.tex.length && f.s.some(s => f.tex[0].includes(s.x))) { const s = azar(f.s.filter(s => f.tex[0].includes(s.x))), q = x => L(x.q); return { f, p: `¿Qué es $${s.x}$ aquí?`, t: f.tex[0], o: ops(q(s), [...f.s.filter(x => x !== s).map(q), ...otras.flatMap(x => x.s.map(q))]) }; }
    if (tipo === 'despeja') { const V = F.letras(f).slice(1).filter(x => (f.s.find(s => s.v === x) || {}).d === null).map(x => [x, F.despeja(f, x)]).filter(x => x[1]); if (V.length) { const [x, z] = azar(V), W = falsos(f, z.x); if (W.length > 2) { const X = f.s.find(s => s.v === x).x; return { f, p: `Despeja $${X}$`, t: f.eq.split('=').length === 2 ? F.tex(F.despeja(f, F.letras(f)[0]) && f.l[0], f) + '=' + F.tex(f.l[1], f) : f.tex[0], o: ops(grande(`${X}=${F.tex(z.x, f)}`), W.map(w => grande(`${X}=${w}`))) }; } } }
    return { f, p: f.tex.length ? '¿Qué fórmula es?' : '¿Qué es esto?', t: f.tex[0], w: f.tex.length ? '' : cara(f), o: ops(L(f.n), otras.map(x => L(x.n))) };
  }
  function juego(app, m) {
    const TOT = 10, usadas = new Set(), fallos = []; let i = 0, bien = 0, racha = 0, larga = 0, sig = null;
    app.innerHTML = `<div class="fj"><header><a href="#/formulas/${m}">Salir</a><h1>${nombre(m)} de ${esc(materia(m).corto)}</h1><p class="fj-n" role="status"></p></header><div class="fj-p"></div><div class="fj-s"><div class="via"><i></i></div><div class="anda">${pieza(m)}</div></div></div>`;
    const P = $('.fj-p', app), z = $('.anda .pz', app), S = $('.fj', app), avanza = () => { S.style.setProperty('--h', i / TOT); $('.fj-n', app).innerHTML = i < TOT ? `<span>${i + 1} de ${TOT}</span>${racha > 1 ? `<b>${racha} seguidas</b>` : ''}` : ''; };
    const otra = () => {
      if (i === TOT) return fin(); const q = pregunta(m, usadas); avanza(); P.innerHTML = `<h2 tabindex="-1">${q.p}</h2>${q.t ? `<div class="fm-g"><span>${grande(q.t)}</span></div>` : q.w ? `<div class="fm-g"><div class="fm-w">${q.w}</div></div>` : ''}<div class="fj-o">${q.o.map((o, j) => `<button data-o="${j}"><kbd>${j + 1}</kbd><span>${o[0]}</span></button>`).join('')}</div><div class="fj-e" role="status"></div>`; formulas(P); cara(z, 'contenta'); if (i) $('h2', P).focus({ preventScroll: true }); $$('.fj-o button', P).forEach((b, j) => anima(b, [{ opacity: 0, translate: '0 14px' }, { opacity: 1, translate: '0 0' }], { delay: j * 40, fill: 'backwards' }));
      P.onclick = e => {
        const b = e.target.closest('[data-o]'); if (!b || b.disabled) return; const ok = q.o[b.dataset.o][1]; $$('[data-o]', P).forEach((x, j) => { x.disabled = true; if (q.o[j][1]) x.classList.add('bien'); }); if (!ok) b.classList.add('mal'); i++;
        if (ok) { bien++; racha++; larga = Math.max(larga, racha); gesto(z, racha % 5 === 0 ? 'fiesta' : 'salta', 'abierta'); anima(b, [{ scale: 1 }, { scale: 1.04 }, { scale: 1 }], { duration: 320 }); } else { racha = 0; fallos.push(q.f); gesto(z, 'cae', 'triste'); anima(b, [{ translate: 0 }, { translate: '-7px' }, { translate: '6px' }, { translate: '-3px' }, { translate: 0 }], { duration: 300 }); }
        avanza(); const E = $('.fj-e', P); E.innerHTML = `${ok || !q.f.para ? '' : `<p>${L(q.f.para)}</p>`}<button class="btn" data-sig>${i === TOT ? 'Ver el resultado' : 'Siguiente'}</button>`; formulas(E); sig = $('[data-sig]', E); sig.onclick = otra; sig.focus({ preventScroll: true }); if (sig.getBoundingClientRect().bottom > innerHeight) sig.scrollIntoView({ block: 'end', behavior: QUIETO() ? 'auto' : 'smooth' });
      };
    };
    const fin = () => {
      const antes = (prog.form || {})[m] || 0; if (bien > antes) { prog.form = Object.assign({}, prog.form, { [m]: bien }); guardaProg(); } P.onclick = null; const U = [...new Set(fallos)];
      P.innerHTML = `<h2 tabindex="-1">${bien === TOT ? 'Las diez' : `${bien} de ${TOT}`}</h2><p class="entra">${bien > antes && antes ? `Tu mejor ronda era de ${antes}.` : larga > 2 ? `Has llegado a ${larga} seguidas.` : bien < 5 ? 'Tapa la lista y ve destapando: a la segunda ronda se nota.' : ''}</p><div class="fila"><button class="btn" data-mas>Otras diez</button><a class="enlace" href="#/formulas/${m}">Volver a la lista</a></div>${U.length ? `<h3>Para mirar otra vez</h3>${filas(U)}` : ''}`; formulas(P); if (U.length) abre(P); gesto(z, bien > 6 ? 'fiesta' : 'salta', bien > 4 ? 'abierta' : 'contenta'); $('h2', P).focus({ preventScroll: true }); $('[data-mas]', P).onclick = () => juego(app, m); avanza();
    };
    juego.tecla = e => { if (!S.isConnected) return document.removeEventListener('keydown', juego.tecla); if (/^[1-4]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) { const b = $(`[data-o="${e.key - 1}"]`, P); if (b && !b.disabled) { e.preventDefault(); b.click(); } } }; document.addEventListener('keydown', juego.tecla); otra();
  }

  window.FORMULARIO = { vista, detalle, panel, boton, sala, juego, filas, abre, numero, pega, dibuja, pregunta };
})();
