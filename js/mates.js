/* Exámenes resueltos: el examen con reloj, los problemas por bloques, la pregunta suelta y las tablas de la normal. Los de Matemáticas salen de data/mat.js, data/cs.js y data/pau/<mat|cs>-<año>.js;
   los de las demás materias (N.conExamen), de data/pau/<materia>.js. El enunciado y la solución los lee js/pau.js (ENUN y EXPL) y la hoja de respuesta es js/pregunta.js.
   Conserva las claves de guardado de la primera versión: exam:*, pf:*, progress. Lo escrito en una pregunta suelta va en pau:<materia>:<id>. */
(function () {
  'use strict';
  const { $, $$, esc, norm, store, prog, guardaProg, tema, ruta, formulas, cargar, esMates } = N, { pieza, gesto, QUIETO } = PIEZAS;
  const app = $('#app'), en = s => app.querySelector(s);
  const NOMB = { alg: 'Álgebra', geo: 'Geometría', ana: 'Análisis', prob: 'Probabilidad', est: 'Estadística' }, ORD = { alg: 0, ana: 1, geo: 2, prob: 3, est: 4 };
  const MIN = 90, NOTA = ['Mal', 'A medias', 'Bien'], coma = PREG.coma, P_ = PREG.P;
  let byId = {}, EX = {}, reloj = null, viva = null;
  const conv = c => { const n = c.toLowerCase(); let o = n.startsWith('modelo') ? 0 : /^(ordinaria|junio)/.test(n) ? 1 : /^(extraordinaria|septiembre|julio)/.test(n) ? 3 : 5; if (/coincid|general|espec|valencia|\(2\)|reserva/.test(n)) o += 1; return o; };
  /* Cómo se elegía en Matemáticas, según las instrucciones de cada examen de Madrid: hasta 2019, la opción A o la B entera; de 2020 a 2024, cuatro preguntas cualesquiera de ocho
     (cinco de diez en Sociales); en 2025, una por bloque en Matemáticas II. Desde entonces la elección va dentro de cada pregunta («responda a una de las dos, a o b»). */
  const ELIGE = { mat: 4, cs: 5 }, libre = (s, y) => esMates(s) && y > 2019 && y < 2025 ? ELIGE[s] : 0;
  function agrupa(s) {
    const m = new Map(); for (const p of DATA[s]) { if (!m.has(p.x)) m.set(p.x, { key: p.x, y: p.y, c: p.c, u: p.u, probs: [] }); m.get(p.x).probs.push(p); }
    const l = [...m.values()]; l.forEach(e => { if (s === 'mat' && e.y === 2025) e.probs = e.probs.filter((p, i) => !e.probs.slice(0, i).some(q => ENUN[q.k] === ENUN[p.k])); /* la de probabilidad está apuntada en dos bloques */ if (!e.probs[0].n) e.probs.sort((a, b) => (a.o || 'Z').localeCompare(b.o || 'Z') || (s === 'mat' ? ORD[a.b] - ORD[b.b] : 0) || a.id.localeCompare(b.id, undefined, { numeric: true })); e.opts = [...new Set(e.probs.map(p => p.o).filter(Boolean))].sort(); if ((e.el = libre(s, e.y))) { const n = {}; e.probs.forEach(p => { n[p.o] = (n[p.o] || 0) + 1; p.q = (p.o ? p.o + '.' : '') + n[p.o]; }); e.opts = []; } });
    return l.sort((a, b) => b.y - a.y || conv(a.c) - conv(b.c) || a.c.localeCompare(b.c));
  }
  // sin materia, las dos de Matemáticas
  async function datos(m) { const L = !m || esMates(m) ? ['mat', 'cs'] : [m]; await cargar(L.length > 1 ? 'problemas' : 'pau-' + m); for (const s of L) if (!EX[s]) { for (const p of DATA[s]) { const k = s + ':' + p.id; p.s = p.m = s; p.k = k; p.pts = p.p || 2.5; Object.defineProperty(p, 't', { configurable: true, get: () => { const t = `${p.tit || ''} ${PAU.llano(k)}`; Object.defineProperty(p, 't', { value: t }); return t; } }); byId[k] = p; } EX[s] = agrupa(s); } }

  const gk = p => p.s + ':' + p.id, rotulo = e => `${e.c} ${e.y}`, bloque = p => NOMB[p.b] || p.b;
  // Título de un problema: de qué va; y en una línea, lo que pide, sin la coletilla común ni «a) (2 puntos)»
  const titulo = p => p.tit || (p.tt || (p.tt = PAU.tema(gk(p)))), resumen = p => p.r_ || (p.r_ = PAU.titulo(gk(p))), pelado = t => norm(t).replace(/[^a-z0-9]+/g, ' ').trim();
  // Preguntas de examen que tocan un tema, las más nuevas primero
  const relacionados = (s, id) => { const t = tema(s, id); return t ? (DATA[s] || []).filter(p => (!esMates(s) || p.b === t.b) && EXPL[gk(p)].teoria.includes(id)).sort((a, b) => b.y - a.y) : []; };
  const CIFRA = ['', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'];
  const nada = s => { const M_ = materia(s); app.innerHTML = `<div class="nada" style="--k:${PIEZAS.color(s)}"><div><h1>Eso no está aquí</h1><p class="entra">El enlace puede ser antiguo o estar mal copiado. Los exámenes de ${esc(M_.corto || M_.nombre)} están todos juntos.</p><p class="fila"><a class="btn" href="#/examenes/${s}">Ver los exámenes</a><a class="enlace" href="#/${s}/practica">Pregunta a pregunta</a></p></div><div class="pj">${pieza(s)}</div></div>`; };
  const quita = () => { if (viva) viva.quita(); viva = null; SOL.para(); };
  const nota3 = f => f >= .85 ? 2 : f >= .3 ? 1 : 0;

  /* ---------- el examen: una pregunta por pantalla ---------- */
  function examen(s, key) {
    const e = EX[s].find(x => x.key === key); if (!e) return nada(s); const sk = `exam:${s}:${key}`, M_ = materia(s), num = p => p.n ? p.n.replace(/[A-Z]$/, '') : '';
    const cero = () => ({ status: 'idle', opt: e.opts.length > 1 ? e.opts[0] : '', sel: {}, r: {}, q: 0, elapsed: 0 }); let st = Object.assign(cero(), store.get(sk, {})); if (!st.r) st.r = {}; const guarda = () => store.set(sk, st);
    // las preguntas: cada una, con sus opciones si hay que elegir
    const grupos = () => {
      if (e.el) return Array.from({ length: e.el }, (_, j) => ({ n: String(j + 1), id: 'l' + (j + 1), j, l: e.probs }));
      if (s === 'mat' && e.y === 2025) { const B = new Map(); e.probs.forEach(p => { (B.get(p.b) || B.set(p.b, []).get(p.b)).push(p); }); return [...B.values()].map((l, i) => ({ n: String(i + 1), l })); }
      if (e.opts.length > 1 || !e.probs[0].n) return e.probs.filter(p => !st.opt || !p.o || p.o === st.opt).map((p, i) => ({ n: String(i + 1), l: [p] })); const G = new Map(); e.probs.forEach(p => { const n = num(p); if (!G.has(n)) G.set(n, { n, l: [] }); G.get(n).l.push(p); }); return [...G.values()].flatMap(g => Array.from({ length: g.l[0].el || 1 }, (_, j) => ({ ...g, j, id: j ? `${g.n}#${j}` : g.n }))).map((g, i) => ({ ...g, n: String(i + 1) }));
    };
    const T = x => { const n = x < 0; x = Math.abs(Math.round(x)); return `${n ? '−' : ''}${String(Math.floor(x / 60)).padStart(2, '0')}:${String(x % 60).padStart(2, '0')}`; }, van = () => st.elapsed + (st.status === 'running' && st.t0 ? (Date.now() - st.t0) / 1000 : 0);
    const una = g => g.l[Math.min(g.l.length - 1, st.sel[g.id || g.n] ?? (g.j || 0))], opts = () => e.opts.length > 1 ? `<div class="pest" role="group" aria-label="Opción">${e.opts.map(o => `<button data-opt="${o}" aria-pressed="${st.opt === o}">Opción ${o}</button>`).join('')}</div>` : '';
    const original = () => e.u ? `<a class="enlace" href="${esc(e.u)}" target="_blank" rel="noopener">El PDF oficial</a>` : '';
    function portada() {
      const G = grupos(), tot = G.reduce((a, g) => a + g.l[0].pts, 0);
      app.innerHTML = `<div class="cabm"><div><p class="migas"><a href="#/examenes/${s}">Exámenes de ${esc(M_.corto)}</a></p><h1>${esc(rotulo(e))}</h1><p class="entra">${esc(M_.nombre)}, ${/Valencia/.test(e.c) ? 'Comunidad Valenciana' : 'Madrid'}. ${MIN} minutos.</p><div class="fila"><button class="btn" data-ini>Empezar el examen</button>${st.viejo ? '<button class="enlace" data-viejo>Recuperar mis respuestas</button>' : ''}<button class="enlace" data-ver>Ver las soluciones sin hacerlo</button>${original()}</div></div><div class="mundo">${DECO(s)}${pieza(s)}</div><i class="raya"></i></div>
        <div class="previo"><section><h2>${G.length} preguntas${e.opts.length > 1 ? ` en la opción ${esc(st.opt)}` : e.el ? `, a elegir entre ${CIFRA[e.probs.length]}` : ''}</h2>${opts()}<div class="diez" aria-hidden="true">${G.map(g => `<i style="flex:${g.l[0].pts / tot}">${coma(g.l[0].pts)}</i>`).join('')}</div><ol>${e.el ? e.probs.map(p => `<li><b>${p.q}</b><span>${esc(bloque(p))}</span><em>${P_(p.pts)}</em></li>`).join('') : G.map(g => `<li><b>${g.n}</b><span>${g.j ? 'Otra de las mismas' : ['mat', 'cs'].includes(s) ? esc([...new Set(g.l.map(bloque))].join(' o ')) : g.l.map(q => esc(q.tit)).join('<br>')}${g.l.length > 1 ? `<small>${g.l[0].el ? `Eliges ${CIFRA[g.l[0].el]}` : 'Eliges una'} de ${CIFRA[g.l.length] || g.l.length}</small>` : ''}</span><em>${P_(g.l[0].pts)}</em></li>`).join('')}</ol></section>
        <section><h2>Cómo va</h2><p>Lo que se responde con un número o por escrito lo puedes poner aquí. Lo demás, en papel.</p><p>Al entregar se corrige lo que has escrito y se abren las soluciones. El resto lo puntúas tú, apartado a apartado, y sale tu nota sobre 10.</p></section></div>`;
      $$('[data-opt]').forEach(b => b.onclick = () => { st.opt = b.dataset.opt; guarda(); portada(); });
      en('[data-ini]').onclick = () => { st = Object.assign(cero(), { opt: st.opt, status: 'running', t0: Date.now() }); guarda(); pinta(); scrollTo(0, 0); }; const vj = en('[data-viejo]'); if (vj) vj.onclick = () => { st = Object.assign(cero(), st.viejo); guarda(); pinta(); scrollTo(0, 0); }; en('[data-ver]').onclick = () => { Object.assign(st, { status: 'done', peek: true, q: 0 }); guarda(); pinta(); scrollTo(0, 0); };
    }
    const lleno = r => r && Object.values(r.a || {}).some(x => Array.isArray(x) ? x.some(z => z.trim()) : x && x.trim());
    // la nota sobre 10 y lo que queda por puntuar
    function cuenta() { const G = grupos(); let t = 0, n = 0, falta = []; const F = G.map((g, i) => { const p = una(g), A = PREG.partes(p.k, p.pts), r = st.r[p.k], tt = PREG.total(A), x = r ? PREG.suma(A, r) : 0; t += p.pts; n += x / tt * p.pts; if (!PREG.hecha(A, r)) falta.push(i + 1); return { g, p, x: x / tt * p.pts, r }; }); return { nota: 10 * n / t, falta, F, toca: F.some(f => f.r && Object.keys(f.r.g).length) }; }
    function salva() { if (st.peek || st.status !== 'done') return; const c = cuenta(); if (!c.toca) return; prog.exams[s + ':' + key] = { score: c.nota, date: N.hoy(), time: Math.round(st.elapsed), opt: st.opt }; c.F.forEach(f => { if (f.r && Object.keys(f.r.g).length) prog.grades[f.p.k] = nota3(f.x / f.p.pts); }); guardaProg(); }
    const chips = () => { const G = grupos(), fin = st.status === 'done', c = fin && !st.peek && cuenta(); return `${c ? `<li><button data-q="0"${st.q ? '' : ' aria-current="true"'}>Nota</button></li>` : ''}${G.map((g, i) => `<li><button data-q="${i + 1}"${st.q === i + 1 ? ' aria-current="true"' : ''} class="${!fin && lleno(st.r[una(g).k]) ? 'lleno' : ''}" aria-label="Pregunta ${g.n}"${c ? ` style="--g:${(c.F[i].x / c.F[i].p.pts).toFixed(2)}"` : ''}>${g.n}</button></li>`).join('')}`; };
    function pinta() {
      clearInterval(reloj); quita(); if (st.status === 'idle') return portada(); const cor = st.status === 'running', G = grupos(); if (cor || st.peek) st.q = Math.max(1, st.q); st.q = Math.min(st.q, G.length);
      app.innerHTML = `<div class="ex-b"><a href="#/examenes/${s}">Salir</a><h1>${esc(rotulo(e))}</h1><ol>${chips()}</ol>${cor ? `<span class="reloj" data-reloj role="timer">${T(MIN * 60 - van())}</span><button class="enlace" data-pausa>${st.t0 ? 'Pausar' : 'Seguir'}</button><button class="btn peq" data-fin>Entregar</button>` : '<button class="enlace" data-otra>Repetir</button>'}</div><div data-hoja></div>`;
      const H = en('[data-hoja]'), ve = q => { if (q && st.status === 'done') delete st.antes; st.q = q; guarda(); pinta(); scrollTo(0, 0); }; $$('[data-q]').forEach(b => { b.onclick = () => ve(+b.dataset.q); });
      const h = (q, f) => { const x = en(q); if (x) x.onclick = f; }; h('[data-pausa]', () => { if (st.t0) { st.elapsed = van(); st.t0 = null; } else st.t0 = Date.now(); guarda(); pinta(); }); h('[data-otra]', () => { const { viejo, antes, ...v } = st; st = Object.assign(cero(), { opt: st.opt }, v.peek ? viejo ? { viejo } : {} : Object.values(v.r).some(lleno) ? { viejo: v } : {}); guarda(); pinta(); scrollTo(0, 0); });
      // «Entregar» sin querer: mientras no se haya abierto una solución, se vuelve al examen como estaba
      const entrega = () => { if (van() < MIN * 60) st.antes = JSON.parse(JSON.stringify({ r: st.r, q: st.q, nota: prog.exams[s + ':' + key] || null })); Object.assign(st, { elapsed: van(), t0: null, status: 'done', peek: false, q: 0 }); G.forEach(g => { const p = una(g), r = st.r[p.k]; if (r) PREG.corrige(PREG.partes(p.k, p.pts), r); }); salva(); guarda(); pinta(); scrollTo(0, 0); }; h('[data-fin]', entrega);
      const vuelve = () => { const { r, q, nota } = st.antes; delete st.antes; if (nota) prog.exams[s + ':' + key] = nota; else delete prog.exams[s + ':' + key]; guardaProg(); Object.assign(st, { r, q, status: 'running', t0: Date.now() }); guarda(); pinta(); scrollTo(0, 0); };
      if (!cor && !st.peek && !st.q) hoja(H, ve, vuelve); else pregunta(H, G, ve, entrega);
      if (cor) { const el = en('[data-reloj]'); reloj = setInterval(() => { if (!el.isConnected) return clearInterval(reloj); const q = MIN * 60 - van(); el.textContent = T(q); el.classList.toggle('poco', q < 600); }, 500); }
    }
    function pregunta(H, G, ve, entrega) {
      const i = st.q - 1, g = G[i], p = una(g), cor = st.status === 'running', ult = i === G.length - 1;
      H.innerHTML = `<div class="ex-t"><h2>${esc(titulo(p))}</h2><p>Pregunta ${esc(p.n || g.n)}${e.el ? ` de ${G.length}, la ${p.q} del examen` : ''}. ${esc(bloque(p))}, ${P_(p.pts)}</p></div>${g.l.length > 1 ? `<div class="pest ex-o${e.el ? ' ex-8' : ''}" role="group" aria-label="Elige una pregunta"><span>Elige una</span>${g.l.map((x, j) => `<button data-o="${j}" aria-pressed="${x === p}"${G.some(h => h !== g && h.id && h.l[0] === g.l[0] && una(h) === x) ? ' disabled' : ''}><b>${esc(x.q || (x.n ? x.n.slice(-1) : 'AB'[j]))}</b><span>${esc(titulo(x))}</span></button>`).join('')}</div>` : ''}<div data-pr></div><p class="fila entre ex-n">${i ? '<button class="enlace" data-ant>Anterior</button>' : '<span></span>'}${ult ? cor ? '<button class="btn" data-fin2>Entregar y corregir</button>' : st.peek ? '<span></span>' : '<button class="btn" data-nota>Ver la nota</button>' : '<button class="btn hueco" data-sig>Siguiente</button>'}</p>`;
      viva = PREG.monta($('[data-pr]', H), p, { modo: cor ? 'examen' : st.peek ? 'practica' : 'corregido', R: st.r[p.k], alCambiar(R) { st.r[p.k] = R; guarda(); salva(); const b = en(`[data-q="${st.q}"]`); if (b && cor) b.classList.toggle('lleno', !!lleno(R)); else if (b && !st.peek) b.style.setProperty('--g', (cuenta().F[i].x / p.pts).toFixed(2)); } });
      if (!cor && !st.peek && st.r[p.k] && st.r[p.k].s) viva.ver('ver', false);
      $$('[data-o]', H).forEach(b => { b.onclick = () => { st.sel[g.id || g.n] = +b.dataset.o; guarda(); pinta(); }; }); const h = (q, f) => { const x = $(q, H); if (x) x.onclick = f; }; h('[data-ant]', () => ve(i)); h('[data-sig]', () => ve(i + 2)); h('[data-nota]', () => ve(0)); h('[data-fin2]', entrega);
    }
    // la nota: el número, cada pregunta con su barra y qué lección repasar
    function hoja(H, ve, vuelve) {
      const c = cuenta(), flojas = [...new Set(c.F.filter(f => f.r && f.x < f.p.pts * .6).flatMap(f => EXPL[f.p.k].teoria))].map(t => tema(s, t)).filter(Boolean).slice(0, 4), n = c.nota;
      H.innerHTML = `<div class="ex-f"><div class="pj">${pieza(s)}</div><div>${c.toca ? `<p class="notaza" data-nz>${coma(n)}</p>` : '<h2 class="ex-e">Entregado</h2>'}<p class="entra">${c.falta.length ? `${c.toca ? 'Nota hasta ahora. ' : ''} Falta puntuar ${c.falta.length === 1 ? `la pregunta ${c.falta[0]}` : `las preguntas ${c.falta.slice(0, -1).join(', ')} y ${c.falta[c.falta.length - 1]}`}: compara tu hoja con la solución.` : n >= 5 ? 'Aprobado, con lo que has puntuado.' : 'Todavía no llega. Abajo tienes por dónde empezar.'} Has tardado ${T(st.elapsed)}.</p>${c.falta.length || st.antes ? `<div class="fila">${c.falta.length ? `<button class="btn" data-q2="${c.falta[0]}">Puntuar la ${c.falta[0]}</button>` : ''}${st.antes ? '<button class="enlace" data-vuelve>Volver al examen</button>' : ''}</div>` : ''}</div></div>
        <ol class="ex-r">${c.F.map((f, i) => `<li><button data-q2="${i + 1}"><b>${esc(f.p.n || f.g.n)}</b><span>${esc(titulo(f.p))}</span><i style="--g:${(f.x / f.p.pts).toFixed(3)}"></i><em>${c.falta.includes(i + 1) && !f.x ? 'Sin puntuar' : `${coma(f.x)} de ${coma(f.p.pts)}`}</em></button></li>`).join('')}</ol>
        ${flojas.length ? `<section><h2>Para repasar</h2><ul class="indice">${flojas.map(t => `<li><a href="${ruta(s, t.id)}"><span>${esc(t.titulo)}</span><i></i><em>Lección</em></a></li>`).join('')}</ul></section>` : ''}`;
      $$('[data-q2]', H).forEach(b => { b.onclick = () => ve(+b.dataset.q2); }); const vu = $('[data-vuelve]', H); if (vu) vu.onclick = vuelve; const z = $('.pz', H); if (n >= 5 && !c.falta.length) setTimeout(() => gesto(z, n >= 9 ? 'fiesta' : 'salta', 'abierta'), 500);
      const nz = $('[data-nz]', H); if (nz && !QUIETO() && n > .2) { const t0 = performance.now(), b = t => { const k = Math.min(1, (t - t0) / 900); if (!nz.isConnected) return; nz.textContent = k < 1 ? (n * (1 - (1 - k) ** 3)).toFixed(1).replace('.', ',') : coma(n); if (k < 1) requestAnimationFrame(b); }; requestAnimationFrame(b); }
    }
    pinta();
  }

  /* ---------- práctica ---------- */
  const bloques = s => esMates(s) ? TEMARIO[s].blocks.map(b => [b.key, b.name]) : [...new Set(DATA[s].map(p => p.b))].map(b => [b, b]);
  const lista = (s, b) => DATA[s].filter(p => !b || p.b === b).sort((a, b) => b.y - a.y || conv(a.c) - conv(b.c) || a.id.localeCompare(b.id, undefined, { numeric: true }));
  function practica(s, bk) { if (bk && !bloques(s).some(b => b[0] === bk)) bk = '';
    const f = Object.assign({ b: '', y: '', st: '', q: '', page: 0 }, bk ? { b: bk } : store.get('pf:' + s, {})); if (f.st === 'expl') f.st = ''; const años = [...new Set(DATA[s].map(p => p.y))].sort((a, b) => b - a), PER = 24; let L = [];
    const o = (v, t) => `<option value="${esc(v)}">${esc(t)}</option>`;
    app.innerHTML = `<div class="cabm practica"><div><p class="migas"><a href="${ruta(s)}">${esc(materia(s).corto)}</a></p><h1>Preguntas de examen</h1>
      <div class="filtros"><label>Bloque<select data-f="b">${o('', 'Todos')}${bloques(s).map(b => o(...b)).join('')}</select></label><label>Año<select data-f="y">${o('', 'Todos')}${años.map(y => o(y, y)).join('')}</select></label><label>Estado<select data-f="st">${o('', 'Todos')}${o('new', 'Sin hacer')}${o('bad', 'Mal o a medias')}${o('ok', 'Bien')}</select></label><label class="crece">Buscar<input data-f="q" type="search" placeholder="${esMates(s) ? 'asíntota, Bayes' : 'una palabra'}"></label></div></div><div class="mundo">${DECO(s)}${pieza(s)}</div><i class="raya"></i></div>
      <p class="fila"><span class="muted" data-n role="status"></span><button class="btn hueco peq" data-azar>Una al azar</button></p><ul class="ex-l" data-l></ul><p class="fila" data-pg></p>`;
    $$('[data-f]').forEach(i => { i.value = f[i.dataset.f]; i.addEventListener(i.tagName === 'INPUT' ? 'input' : 'change', () => { f[i.dataset.f] = i.value; f.page = 0; pinta(); }); });
    function pinta() {
      store.set('pf:' + s, f); const q = norm(f.q); L = lista(s, f.b).filter(p => { const g = prog.grades[gk(p)]; return (!f.y || +f.y === p.y) && (!f.st || (f.st === 'new' ? g === undefined : f.st === 'ok' ? g === 2 : g === 0 || g === 1)) && (!q || norm(`${p.t} ${p.c} ${p.y}`).includes(q)); });
      const n = Math.ceil(L.length / PER); f.page = Math.min(f.page, Math.max(0, n - 1)); en('[data-n]').textContent = L.length === 1 ? '1 pregunta' : `${L.length} preguntas`;
      en('[data-l]').innerHTML = L.slice(f.page * PER, (f.page + 1) * PER).map(p => { const g = prog.grades[gk(p)]; return `<li><a href="#/${s}/problema/${p.id}"><b>${esc(titulo(p))}</b>${pelado(resumen(p)) === pelado(titulo(p)) ? '' : `<small>${esc(resumen(p))}</small>`}<em>${g === undefined ? '' : `<b class="g${g}">${NOTA[g]}</b> `}${esc(p.c)} ${p.y}</em></a></li>`; }).join('') || '<li class="muted">Ninguna pregunta coincide. Quita algún filtro.</li>';
      en('[data-pg]').innerHTML = n > 1 ? `<button class="enlace" data-p="-1" ${f.page ? '' : 'disabled'}>Anteriores</button><span class="muted">${f.page + 1} de ${n}</span><button class="enlace" data-p="1" ${f.page < n - 1 ? '' : 'disabled'}>Siguientes</button>` : ''; $$('[data-p]').forEach(b => b.onclick = () => { f.page += +b.dataset.p; pinta(); scrollTo(0, 0); });
    }
    en('[data-azar]').onclick = () => { if (L.length) location.hash = `#/${s}/problema/${L[Math.floor(Math.random() * L.length)].id}`; }; pinta();
  }

  function problema(s, id) {
    const p = byId[s + ':' + id]; if (!p) return nada(s); quita(); const pf = store.get('pf:' + s, {}), L = lista(s, pf.b && pf.b === p.b ? pf.b : ''), i = L.findIndex(x => x.id === id), k = 'pau:' + p.k, u = x => `#/${s}/problema/${x.id}`, T = EXPL[p.k].teoria.map(t => tema(s, t)).filter(Boolean).slice(0, 3);
    app.innerHTML = `<p class="migas"><a href="#/${s}/practica">Preguntas de ${esc(materia(s).corto)}</a></p><div class="ex-t solo"><h1>${esc(titulo(p))}</h1><p>${esc(p.c)} ${p.y}${p.n ? `, pregunta ${esc(p.n)}` : p.o ? `, opción ${p.o}` : ''}. ${esc(bloque(p))}, ${P_(p.pts)}</p></div><div data-pr></div>
      ${T.length ? `<p class="ex-m">Se estudia en ${T.map((t, i, A) => `${!i ? '' : i === A.length - 1 ? ' y ' : ', '}<a href="${ruta(s, t.id)}">${esc(t.titulo)}</a>`).join('')}.</p>` : ''}<p class="fila entre ex-n">${L[i - 1] ? `<a href="${u(L[i - 1])}">Anterior</a>` : '<span></span>'}<a href="#/${s}/examen/${encodeURIComponent(p.x)}">Examen completo</a>${L[i + 1] ? `<a href="${u(L[i + 1])}">Siguiente</a>` : '<span></span>'}</p>`;
    viva = PREG.monta(en('[data-pr]'), p, { modo: 'practica', R: store.get(k, null), sigue: L[i + 1] && u(L[i + 1]), alCambiar(R, x, t, A) { store.set(k, R); if (PREG.hecha(A, R)) { prog.grades[p.k] = nota3(x / t); guardaProg(); } } });
  }

  /* ---------- la tabla de la normal ---------- */
  // la curva de la normal entre dos valores, en el dibujo de 640 de ancho
  const CAMPANA = (a, b) => { let d = ''; for (let i = 0; i <= 60; i++) { const x = a + (b - a) * i / 60; d += `${i ? 'L' : 'M'}${(320 + x * 78).toFixed(1)},${(270 - Math.exp(-x * x / 2) * 226).toFixed(1)}`; } return d; };
  function tablas() {
    const c = v => M.Phi(v).toFixed(4).replace('.', ','), D = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    app.innerHTML = `<h1>Tablas</h1><section class="calc-n"><h2>Normal N(0, 1)</h2><div class="norm"><div class="camp"><svg viewBox="0 0 640 316" data-camp role="img" aria-label="Campana de la normal con el área elegida pintada"><path class="a" data-area/><path class="c" d="${CAMPANA(-4, 4)}"/><path class="e" d="M8,270H632"/>${[-3, -2, -1, 0, 1, 2, 3].map(v => `<text x="${320 + v * 78}" y="300">${String(v).replace('-', '−')}</text>`).join('')}<g data-asa><path class="m" d="M0,270V34"/><circle r="15" cy="270"/></g></svg></div><div><div class="filtros"><label>z<input type="number" step="0.01" value="1.96" data-z></label><label>P(Z ≤ z)<input type="number" step="0.0001" min="0" max="1" value="0.975" data-p></label></div><div class="areas" role="group" aria-label="Área que se pinta">${[0, 1, 2].map(i => `<button data-ar="${i}" aria-pressed="${!i}"><span></span><b></b></button>`).join('')}</div></div></div>
      <div class="tw"><table class="t"><thead><tr><th scope="col">Confianza</th>${[80, 90, 95, 98, 99].map(x => `<th scope="col">${x} %</th>`).join('')}</tr></thead><tbody><tr><th scope="row">Valor crítico</th>${[.8, .9, .95, .98, .99].map(x => `<td>${M.invPhi(1 - (1 - x) / 2).toFixed(3).replace('.', ',')}</td>`).join('')}</tr></tbody></table></div>
      <details class="mas"><summary>Tabla completa de P(Z ≤ z)</summary><div class="tw ztable" tabindex="0"><table class="t"><thead><tr><th scope="col">z</th>${D.map(d => `<th scope="col">0,0${d}</th>`).join('')}</tr></thead><tbody>${Array.from({ length: 40 }, (_, r) => `<tr><th scope="row">${(r / 10).toFixed(1).replace('.', ',')}</th>${D.map(d => `<td data-zc="${(r / 10 + d / 100).toFixed(2)}">${c(r / 10 + d / 100)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details></section>
<section><h2>Fórmulas</h2><p>Todas, con lo que significa cada letra: se despejan y se calculan.</p><p class="fila"><a class="btn" href="#/formulas/mat">De Matemáticas II</a><a class="btn hueco" href="#/formulas/cs">De CCSS</a></p></section>`;
    let area = 0; const z = en('[data-z]'), p = en('[data-p]'), upd = de => { if (de === 'p' && +p.value > 0 && +p.value < 1) z.value = M.invPhi(+p.value).toFixed(2); const v = +z.value; if (de !== 'p') p.value = M.Phi(v).toFixed(4); const t = Math.abs(v), k = x => String(x).replace('.', ',').replace('-', '−'); [[`P(Z ≤ ${k(v)})`, c(v)], [`P(Z ≥ ${k(v)})`, c(-v)], [`P(−${k(t)} ≤ Z ≤ ${k(t)})`, (2 * M.Phi(t) - 1).toFixed(4).replace('.', ',')]].forEach(([a, b], i) => { const e = en(`[data-ar="${i}"]`); e.firstChild.textContent = a; e.lastChild.textContent = b; e.setAttribute('aria-pressed', i === area); }); const w = Math.max(-4, Math.min(4, v)), [d, h] = [[-4, w], [w, 4], [-Math.abs(w), Math.abs(w)]][area]; en('[data-area]').setAttribute('d', h > d ? `${CAMPANA(d, h)}V270H${320 + d * 78}Z` : ''); en('[data-asa]').setAttribute('transform', `translate(${320 + w * 78},0)`); $$('[data-zc]').forEach(d => d.classList.toggle('hl', d.dataset.zc === Math.min(3.99, t).toFixed(2))); };
    z.oninput = () => upd('z'); p.oninput = () => upd('p'); $$('[data-ar]').forEach(b => { b.onclick = () => { area = +b.dataset.ar; upd('z'); }; });
    const G = en('[data-camp]'), lleva = e => { const r = G.getBoundingClientRect(); z.value = Math.max(-3.99, Math.min(3.99, ((e.clientX - r.left) / r.width * 640 - 320) / 78)).toFixed(2); upd('z'); }; G.onpointerdown = e => { G.setPointerCapture(e.pointerId); lleva(e); G.onpointermove = lleva; }; G.onpointerup = G.onpointercancel = () => { G.onpointermove = null; };
    upd('z'); N.montar(app);
  }

  // Quien llama espera antes a datos() (o a cargar('graficos') en tablas)
  window.MATES = { titulo, resumen, datos, examen, practica, problema, tablas, relacionados, gk, rotulo, NOTA, get EX() { return EX; }, para() { clearInterval(reloj); quita(); } };
})();
