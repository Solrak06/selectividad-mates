/* Soluciones animadas. SOL.monta(el, p) pone el reproductor de un problema de mates:
   los pasos de su explicación (EXPL) se escriben de uno en uno, con su figura si la tiene (FIGURAS), y se puede hacer uno mismo eligiendo el paso que toca.
   FIGURAS se genera con herramientas/generar-figuras.mjs, que comprueba cada número antes de dibujarlo. */
(function () {
  'use strict';
  const { $, $$, esc, montar } = N, { gesto, BOLA } = PIEZAS, { Repro, tiempo, baraja } = SESION;
  const RUEDA = '<svg class="rueda" viewBox="-40 -40 80 80" aria-hidden="true">' + BOLA('#2e6aff') + '</svg>';
  const boca = (r, t) => { const b = $('.bb', r); b.setAttribute('d', t === 'bien' ? 'M-12,7q12,17 24,0Z' : t === 'ojo' ? 'M-5,11a5,6 0 1 0 10,0a5,6 0 1 0 -10,0' : 'M-10,12q10,9 20,0'); b.setAttribute('fill', t ? '#1b1b1f' : 'none'); };
  const gira = (r, y) => { r.style.translate = `0 ${y}px`; const g = $('.gira', r); g.style.transition = 'rotate .7s cubic-bezier(.2,.7,.2,1)'; g.style.rotate = `${y * 1.6}deg`; };

  /* ---------- figuras: funciones, árbol y campana ---------- */
  const W = 560, H = 440, num = (x, d = 2) => String(+x.toFixed(d)).replace('.', ',').replace('-', '−');
  function figura(F) {
    const capa = (en, h) => `<g data-en="${en}" class="no">${h}</g>`; if (F.k === 'arbol') return arbol(F, capa); if (F.k === 'normal') return campana(F, capa); if (F.k === 'region') return region(F, capa);
    const [x0, x1, y0, y1] = F.v, X = x => (x - x0) / (x1 - x0) * W, Y = y => (y1 - y) / (y1 - y0) * H, f = F.f.map(([s, a, b]) => ({ g: M.compile(s), a: a ?? x0, b: b ?? x1 })), G = F.g ? F.g.split('&').map(t => { const [s, a, b] = t.split(';'); return { g: M.compile(s), a: a === undefined ? x0 : +a, b: b === undefined ? x1 : +b }; }) : [], g = G.length ? x => (G.find(t => x >= t.a - 1e-9 && x <= t.b + 1e-9) || G[0]).g(x) : null; // la segunda curva puede ir a trozos: «fórmula ; desde ; hasta & …»
    const traza = (fn, a, b, n = 700) => { let d = '', on = false, ant = 0, vale = NaN; const borde = (m, z) => { for (let j = 0; j < 30; j++) { const q = (m + z) / 2; Number.isFinite(fn(q)) ? z = q : m = q; } return `${X(z).toFixed(1)},${Y(fn(z)).toFixed(1)}`; }, h = (b - a) / n; // donde empieza o acaba el dominio se busca el punto justo
      for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = fn(x), va = Number.isFinite(y); if (i && va !== vale) { if (va && Math.abs(y) < (y1 - y0) / 4) { d += `M${borde(x - h, x)}`; on = true; ant = y; } else if (!va && on && Math.abs(ant) < (y1 - y0) / 4) d += `L${borde(x, x - h)}`; } vale = va; const ok = Number.isFinite(y) && y > y0 - (y1 - y0) * .6 && y < y1 + (y1 - y0) * .6 && !(on && Math.abs(y - ant) > (y1 - y0) * .9); if (ok) { d += `${on ? 'L' : 'M'}${X(x).toFixed(1)},${Y(y).toFixed(1)}`; } on = ok; ant = y; } return d; };
    const id = 'rc' + Math.random().toString(36).slice(2, 7), evalua = x => { const t = f.find(t => x >= t.a - 1e-9 && x <= t.b + 1e-9) || f[0]; return t.g(x); };
    const paso = r => { const p = 10 ** Math.floor(Math.log10(r / 4)), q = r / 4 / p; return p * (q > 5 ? 10 : q > 2 ? 5 : q > 1 ? 2 : 1); }, px = paso(x1 - x0); let mar = ''; for (let k = Math.ceil(x0 / px); k * px <= x1; k++) if (k) { const s = num(k * px), m = s.length * 5 + 3; mar += `<text class="gr-num" style="paint-order:stroke;stroke:var(--mesa);stroke-width:4px" x="${Math.min(W - m, Math.max(m, X(k * px)))}" y="${Math.min(H - 4, Math.max(16, Y(0) + 20))}">${s}</text>`; }
    const area = (F.area || []).map(([a, b, en]) => { let d = ''; const n = 80; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; d += `${i ? 'L' : 'M'}${X(x).toFixed(1)},${Y(evalua(x)).toFixed(1)}`; } for (let i = n; i >= 0; i--) { const x = a + (b - a) * i / n; d += `L${X(x).toFixed(1)},${Y(g ? g(x) : 0).toFixed(1)}`; } return capa(en, `<path class="gr-area" d="${d}Z"/>`); }).join('');
    const as = (F.as || []).map(([t, v, en]) => t === 'o' ? capa(en, `<path class="gr-as" d="${traza(M.compile(v), x0, x1, 60)}"/>`) : capa(en, `<path class="gr-as" d="${t === 'x' ? `M${X(v)},0V${H}` : `M0,${Y(v)}H${W}`}"/>`)).join('');
    // el nombre de cada asíntota va encima de todo y en el lado por el que no pasa la curva
    const asn = (F.as || []).filter(z => z[0] !== 'o').map(([t, v, en]) => {
      let x, y, a = 'middle'; if (t === 'x') { const e = (x1 - x0) / 400, der = evalua(v + e), izq = evalua(v - e), m = (y0 + y1) / 2, i = [!(der > m), !(izq > m), !(der < m)].indexOf(true); x = X(v) + (i === 1 ? -8 : 8); y = i === 2 ? H - 10 : 18; a = i === 1 ? 'end' : 'start'; }
      else { const c = q => Math.abs(evalua(q) - v), a0 = x0 + (x1 - x0) * .08, a1 = x1 - (x1 - x0) * .08, q = c(a0) < c(a1) ? a0 : a1; x = X(q); y = Y(v) + (evalua(q) > v ? 24 : -10); }
      return capa(en, `<text class="gr-tx" x="${x}" y="${y}" style="text-anchor:${a}">${t} = ${num(v)}</text>`);
    }).join('');
    const pt = (F.pt || []).map(([x, y, tx, en]) => { const arriba = !/m[íi]n/.test(tx), px_ = Math.min(W - 60, Math.max(60, X(x))); return capa(en, `<circle class="gr-pt" cx="${X(x)}" cy="${Y(y)}" r="9"/><text class="gr-tx" x="${px_}" y="${Math.min(H - 6, Math.max(18, Y(y) + (arriba ? -20 : 34)))}">${tx ? tx + ' ' : ''}(${num(x)}; ${num(y)})</text>`); }).join('');
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(F.alt || 'Gráfica de la función del problema')}"><clipPath id="${id}"><rect x="-4" y="-4" width="${W + 8}" height="${H + 8}"/></clipPath><path class="gr-eje" d="M0,${Y(0)}H${W}M${X(0)},0V${H}"/><g clip-path="url(#${id})">${area}${as}${g ? capa(F.gen || 0, G.map(t => `<path class="gr-g" pathLength="1" d="${traza(t.g, Math.max(x0, t.a), Math.min(x1, t.b))}"/>`).join('')) : ''}${f.map(t => `<path class="gr-f traza" pathLength="1" d="${traza(t.g, Math.max(x0, t.a), Math.min(x1, t.b))}"/>`).join('')}</g>${mar}${asn}${pt}</svg>`;
  }
  function arbol(F, capa) { // F.r: [[suceso, p, en, [[suceso, p, en], …]], …]
    const n = F.r.reduce((a, r) => a + r[3].length, 0), h = Math.max(300, n * 62), y = i => (i + .5) * h / n; let k = 0, s = ''; const nodo = (x, yy, t) => `<text class="gr-tx" x="${x}" y="${yy + 7}">${esc(t)}</text>`, rama = (x, a, z, b, p) => `<path class="gr-eje" style="stroke:var(--ink);stroke-width:4" d="M${x},${a}C${x + 50},${a} ${z - 50},${b} ${z},${b}"/><text class="gr-num" style="font-size:18px;font-weight:600;fill:var(--ink);paint-order:stroke;stroke:var(--mesa);stroke-width:6px" x="${(x + z) / 2}" y="${(a + b) / 2 + (b < a ? -8 : 20)}">${num(p, 4)}</text>`;
    F.r.forEach(r => { const ys = r[3].map(() => y(k++)), ym = ys.reduce((a, b) => a + b, 0) / ys.length; s += capa(r[2], rama(20, h / 2, 170, ym, r[1]) + nodo(200, ym, r[0])) + r[3].map((q, i) => capa(q[2], rama(230, ym, 380, ys[i], q[1]) + nodo(412, ys[i], q[0]) + `<text class="gr-num" style="font-size:17px;text-anchor:start" x="446" y="${ys[i] + 6}">${num(r[1] * q[1], 4)}</text>`)).join(''); });
    return `<svg viewBox="0 0 560 ${h}" role="img" aria-label="Árbol de probabilidades del problema"><circle cx="16" cy="${h / 2}" r="8" fill="var(--ink)"/>${s}</svg><p>A la derecha, el producto de cada camino.</p>`;
  }
  function campana(F, capa) { // F.z: [desde, hasta] en z; F.t: rótulo
    const X = z => (z + 3.6) / 7.2 * W, Y = z => 300 - 270 * Math.exp(-z * z / 2), t = (a, b) => { let d = ''; for (let i = 0; i <= 90; i++) { const z = a + (b - a) * i / 90; d += `${i ? 'L' : 'M'}${X(z).toFixed(1)},${Y(z).toFixed(1)}`; } return d; }, a = Math.max(-3.6, F.z[0]), b = Math.min(3.6, F.z[1]); let m = 0, s = 0; for (let i = 0; i <= 90; i++) { const z = a + (b - a) * i / 90, h = Math.exp(-z * z / 2); m += z * h; s += h; } // el rótulo, donde hay más zona
    return `<svg viewBox="0 0 ${W} 350" role="img" aria-label="Campana normal con la zona ${esc(F.t)}">${capa(F.en, `<path class="gr-area" d="${t(a, b)}L${X(b)},300L${X(a)},300Z"/>`)}<path class="gr-eje" d="M0,300H${W}"/><path class="gr-f traza" pathLength="1" d="${t(-3.6, 3.6)}"/>${capa(F.en, `${[a, b].filter(z => Math.abs(z) < 3.6).map(z => `<path class="gr-as" d="M${X(z)},${Y(z)}V300"/><text class="gr-tx" x="${X(z)}" y="328">${num(z, 3)}</text>`).join('')}<text class="gr-tx" x="${Math.min(W - 80, Math.max(80, X(m / s)))}" y="250" style="font-size:24px;stroke:#ffc629;fill:#1b1b1f">${esc(F.t)}</text>`)}</svg>`;
  }

  function region(F, capa) { // F.v: vértices en orden; F.op: el óptimo
    const xs = F.v.map(p => p[0]), ys = F.v.map(p => p[1]), mx = Math.max(...xs, 0), my = Math.max(...ys, 0), nx = Math.min(...xs, 0), ny = Math.min(...ys, 0), X = x => 46 + (x - nx) / (mx - nx || 1) * 440, Y = y => 372 - (y - ny) / (my - ny || 1) * 320, cx = xs.reduce((a, b) => a + b, 0) / xs.length, cy = ys.reduce((a, b) => a + b, 0) / ys.length;
    const puestos = [], rot = ([x, y, n]) => { // hacia fuera de la región, sin salirse, sin tapar el vértice y sin pisar otro rótulo
      const s = `${n} (${num(x)}; ${num(y)})`.trim(), w = s.length * 4.6 + 4, a = Math.atan2(Y(y) - Y(cy), X(x) - X(cx)), cabe = q => Math.min(W - w, Math.max(w, q)); let tx = cabe(X(x) + Math.cos(a) * (w + 4)), ty = Y(y) + Math.sin(a) * 28 + 6;
      if (Math.abs(tx - X(x)) < w + 12 && Math.abs(ty - 6 - Y(y)) < 24) ty = Y(y) + (Math.sin(a) < 0 ? -20 : 34);
      const p = puestos.find(p => Math.abs(p[0] - tx) < p[2] + w + 6 && Math.abs(p[1] - ty) < 20); if (p) { const q = p[0] + (X(x) < p[0] ? -1 : 1) * (p[2] + w + 10); if (cabe(q) === q) tx = q; else ty = p[1] + 24; }
      ty = Math.min(H - 8, Math.max(20, ty)); puestos.push([tx, ty, w]); return `<text class="gr-tx" x="${tx}" y="${ty}">${s}</text>`;
    };
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Región factible del problema con sus vértices"><path class="gr-eje" d="M0,${Y(0)}H${W}M${X(0)},0V${H}"/>${capa(F.en, `<path class="gr-area" d="M${F.v.map(p => `${X(p[0])},${Y(p[1])}`).join('L')}Z"/><path class="gr-f traza" pathLength="1" style="stroke-width:5" d="M${F.v.map(p => `${X(p[0])},${Y(p[1])}`).join('L')}Z"/>${F.v.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="6" fill="var(--ink)"/>${rot(p)}`).join('')}`)}${F.op ? capa(F.op[2], `<circle cx="${X(F.op[0])}" cy="${Y(F.op[1])}" r="13" fill="#ff5436" stroke="var(--ink)" stroke-width="4"/>`) : ''}</svg>`;
  }

  /* ---------- pasos de una explicación ---------- */
  function lineas(e) {
    const L = []; if (e.idea) L.push({ k: 'idea', h: e.idea, a: 'Idea' });
    (e.apartados || []).forEach((a, i) => { const n = (a.label || (e.apartados.length > 1 ? `Parte ${i + 1}` : 'Resolución')); (a.pasos || []).forEach((h, j) => L.push({ k: 'paso', h, a: n, cab: j === 0 && a.label ? a.label : '', en: a.en && a.en[j], dx: a.esc })); if (a.resultado) L.push({ k: 'res', h: a.resultado, a: n, dx: a.esc }); });
    if (e.errores && e.errores.length) L.push({ k: 'ojo', h: `<ul>${e.errores.map(x => `<li>${x}</li>`).join('')}</ul>`, a: 'Cuidado', voz: e.errores.join('. ') }); return L;
  }
  const texto = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent; };

  function conPasos(el, p, e, modo = 'ver') {
    const L = lineas(e), F = window.FIGURAS && FIGURAS[clave(p)], V = e.esc, FG = F || V; let R = null, Z = null; let puesta = V;
    // el dibujo se queda donde estaba hasta el siguiente paso que lo mueve; si el texto no lo lleva hasta el final, lo terminan los renglones que quedan en ese apartado
    const llega = {}; if (V) { const u = {}; L.forEach(l => { const d = l.dx || V; l.pone = l.en !== undefined; if (l.pone) u[d] = l.en; l.en = u[d] || 0; }); }
    const reparte = (d, K) => {
      if (llega[d]) return; llega[d] = 1; const de = L.map((l, i) => i).filter(i => (L[i].dx || V) === d && /^(paso|res)$/.test(L[i].k)), u = de.findLastIndex(i => L[i].pone), m = u < 0 ? 0 : L[de[u]].en; if (!de.length || de.some(i => L[i].pone && L[i].en >= K - 1)) return;
      const q = de.slice(u + 1).filter(i => L[i].a === L[de[Math.max(u, 0)]].a); q.forEach((i, j) => { L[i].en = Math.round(m + (K - 1 - m) * (j + 1) / q.length); }); if (q.length) L.forEach((l, i) => { if (i > q[q.length - 1] && (l.dx || V) === d) l.en = K - 1; });
    };
    el.innerHTML = `<div class="modo" role="group" aria-label="Cómo quieres verla">${[['ver', 'Paso a paso'], ['yo', 'Hacerla yo'], ['todo', 'Entera']].map(([m, n]) => `<button data-mo="${m}" aria-pressed="${m === modo}">${n}</button>`).join('')}</div><div class="sol-m ${FG ? '' : 'sola'}${V ? ' conesc' + (/^(version|hoja|poema|tiempo|tabla|compara|oracion)\b/.test(V) ? ' alta' : '') : ''}"><div><ol class="pasos-s">${RUEDA}</ol><div data-q></div></div>${F ? '<div class="fig"></div>' : V ? '<div class="fig"><div class="esc-d"></div></div>' : ''}</div><div class="man"></div>`; if (V) { el.style.setProperty('--k', 'inherit'); Z = ESC.monta($('.fig .esc-d', el), V, p.m || p.s); reparte(V, Z.K); }
    const ol = $('.pasos-s', el), rueda = $('.rueda', el), man = $('.man', el), Q = $('[data-q]', el);
    const limpia = () => { $$('li', ol).filter(x => x.parentElement === ol).forEach(x => x.remove()); fi = -1; };
    let sueltos = []; let fi = -1; // la figura que toca en cada apartado
    const enciende = n => { if (Z) { const cu = L[n].dx || V; if (cu !== puesta) { puesta = cu; Z.quita(); const d = $('.fig .esc-d', el); d.innerHTML = ''; Z = ESC.monta(d, cu, p.m || p.s); reparte(cu, Z.K); Z.ir(L[n].en); return; } const x = L[n].en; if (x !== Z.k || !n) Z.ir(x); return; } if (!F) return; const k = Math.max(0, F.findLastIndex(f => f.d <= n)), fg = $('.fig', el); if (k !== fi) { fi = k; fg.innerHTML = figura(F[k]); fg.offsetWidth; } $$('[data-en]', fg).forEach(g => g.classList.toggle('no', +g.dataset.en > n)); };
    // escribe las líneas 0…n; las que ya estaban no se repiten
    function hasta(n) {
      const H_ = $$(':scope>li[data-l]', ol); H_.filter(x => +x.dataset.l > n).forEach(x => { const c = x.previousElementSibling; if (c && c.classList.contains('ap')) c.remove(); x.remove(); }); let k = $$(':scope>li[data-l]', ol).length;
      for (; k <= n; k++) { const l = L[k]; if (l.cab) ol.insertAdjacentHTML('beforeend', `<li class="ap">${l.cab}</li>`); ol.insertAdjacentHTML('beforeend', `<li class="${l.k}" data-l="${k}"><div style="--d:${Math.min(1.6, .5 + texto(l.h).length / 120).toFixed(2)}s">${l.h}</div></li>`); }
      const T = $$(':scope>li[data-l]', ol), u = T[n]; T.forEach((x, i) => x.classList.toggle('ya', i < n && !x.classList.contains('res'))); montar(ol); if (window.GLOSA) GLOSA.marca(ol, p.m || p.s, p.id, { examen: true, abre: () => { if (R) R.para(); } });
      requestAnimationFrame(() => { gira(rueda, u.offsetTop + Math.min(u.offsetHeight / 2, 24) - 22); boca(rueda, L[n].k === 'res' ? 'bien' : L[n].k === 'ojo' ? 'ojo' : ''); const r = u.getBoundingClientRect(); if (R && (R.on || R.i) && (r.bottom > innerHeight - 150 || r.top < 60)) u.scrollIntoView({ block: 'center', behavior: PIEZAS.QUIETO() ? 'auto' : 'smooth' }); });
      if (L[n].k === 'res') gesto(rueda, 'salta'); enciende(n);
    }
    function ver() {
      Q.innerHTML = ''; limpia(); man.hidden = false; const P = []; L.forEach(l => { let u = P[P.length - 1]; if (!u || u.n !== l.a) P.push(u = { n: l.a, g: [] }); u.g.push({ ms: tiempo(texto(l.h)) + 700, voz: l.voz || texto(l.h) }); }); const ini = []; P.reduce((a, x, i) => (ini[i] = a, a + x.g.length), 0);
      R = new Repro(P, { alGolpe: (i, j) => hasta(ini[i] + j) }); R.controles(man); R.ir(0, false); if (!PIEZAS.QUIETO()) R.toca();
    }
    // Hacerla yo: se elige el paso que toca entre pasos de este mismo problema
    function yo() {
      if (R) { R.para(); R = null; } man.hidden = true; limpia(); let n = L[0].k === 'idea' ? 0 : -1; if (n === 0) hasta(0); let bien = 0, tot = 0;
      const pide = () => {
        n++; while (L[n] && L[n].k === 'ojo') { hasta(n); n++; } if (!L[n]) { Q.innerHTML = `<div class="turno"><h3>Resuelto: ${bien} de ${tot} a la primera</h3><button class="btn hueco peq" data-rep>Repetir</button></div>`; $('[data-rep]', Q).onclick = yo; return; }
        const quedan = L.map((l, i) => i).filter(i => i > n && L[i].k !== 'ojo' && L[i].h !== L[n].h), atras = L.map((l, i) => i).filter(i => i < n && L[i].k === 'paso'), D = [...baraja(quedan, n + 3), ...baraja(atras, n + 5)].slice(0, 2), O = baraja([n, ...D], n * 3 + L.length); tot++; let limpio = true;
        Q.innerHTML = `<div class="turno"><h3>${n && L[n].cab ? `${L[n].cab} ` : ''}¿Qué toca ahora?</h3><div class="opc">${O.map(i => `<button class="fic" data-i="${i}">${L[i].h.replace(/<div class="tabla-enu">[^]*?<\/div>/g, '')}</button>`).join('')}</div><p class="dice" role="status"></p></div>`; montar(Q);
        $$('.fic', Q).forEach(b => { b.onclick = () => { const i = +b.dataset.i; if (i === n) { if (limpio) bien++; hasta(n); if (L[n].k !== 'res') gesto(rueda, 'asiente'); pide(); const t = $('.turno', Q); if (t && t.getBoundingClientRect().bottom > innerHeight) t.scrollIntoView({ block: 'end', behavior: PIEZAS.QUIETO() ? 'auto' : 'smooth' }); return; } limpio = false; b.classList.add('mal'); b.disabled = true; $('.dice', Q).textContent = i > n ? 'Eso va más adelante: todavía te falta algo antes.' : 'Eso ya está hecho.'; $('.dice', Q).className = 'dice no'; gesto(rueda, 'no'); }; });
      }; pide();
    }
    // toda escrita de una vez, para leerla o imprimirla
    function todo() { if (R) { R.para(); R = null; } Q.innerHTML = ''; man.hidden = true; limpia(); ol.classList.add('sol-e'); hasta(L.length - 1);
      sueltos.forEach(z => z.quita()); sueltos = []; const u = {}; L.forEach((l, i) => { if (l.dx) u[l.dx] = i; }); Object.entries(u).forEach(([d, i]) => { const x = $(`:scope>li[data-l="${i}"]`, ol); if (!x || !V) return; x.insertAdjacentHTML('beforebegin', '<li class="dib-ap"><div class="esc-d"></div></li>'); const z = ESC.monta(x.previousElementSibling.firstChild, d, p.m || p.s); z.fijo(99); sueltos.push(z); }); }
    const abre = () => { ol.classList.remove('sol-e'); ({ ver, yo, todo })[modo](); };
    $$('[data-mo]', el).forEach(b => { b.onclick = () => { if (b.dataset.mo === modo) return; modo = b.dataset.mo; $$('[data-mo]', el).forEach(x => x.setAttribute('aria-pressed', x === b)); abre(); }; }); abre(); return { para() { if (R) R.para(); if (Z) Z.quita(); sueltos.forEach(z => z.quita()); } };
  }

  let viva = []; const clave = p => p.k || MATES.gk(p);
  // modo: 'ver' (paso a paso), 'yo' (se elige el paso que toca) o 'todo'
  async function monta(el, p, modo) { el.classList.add('sol-p'); const e = EXPL[clave(p)]; await N.cargar('figuras', 'graficos', ...(N.esMates(p.m || p.s) ? [] : ['glosa-' + (p.m || p.s)]), ...(e.esc ? ['escenas', ...(/^atlas/.test(e.esc) ? ['mapas'] : [])] : [])); if (el.isConnected) viva.push(conPasos(el, p, e, modo)); }
  window.SOL = { monta, para() { viva.forEach(c => c.para()); viva = []; }, lineas, figura };
})();
