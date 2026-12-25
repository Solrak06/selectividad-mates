/* Laboratorios de Lengua, Historia, Filosofía, Latín, Griego e idiomas. El banco está en lab.js.
   «ruedas» es el de los idiomas: se giran dos o tres ruedas y sale la forma y una frase que la usa.
     L.nombre = el => ruedas(el, { t: 'Título', r: [['Persona', ['jo', 'tu', …]], …], sale: (i, j, k) => ({ f: 'forma con <b>marca</b>', o: 'frase', d: 'qué significa', no: true si no encaja }), ini: [0, 0, 0],
       retos: [{ q, v: [i, j, k] (null = da igual), si, p }] }) */
(function () {
  'use strict';
  const { C, lim, mez, es, f1, ancho, tx, li, via, poli, ci, re, fl, cha, tac, banco } = LABU, L = window.LAB, SIG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14.5l6-6 6 6"/></svg>';

  /* ================= las ruedas ================= */
  function ruedas(el, o) {
    const K = o.r.map((_, i) => 'r' + i), s0 = {}; K.forEach((k, i) => { s0[k] = (o.ini || [])[i] || 0; }); let puesto = false, d_;
    const da = s => o.sale(...K.map(k => s[k])), pas = (s, i, d) => { const n = o.r[i][1].length; s[K[i]] = (s[K[i]] + d + n) % n; };
    const B = banco(el, {
      t: o.t, s: s0, seco: K, m: [], pie: o.pie, gira: o.r.map(x => x[1].length),
      html: (d, v, s) => {
        if (!puesto) {
          puesto = true; d_ = d; d.className = 'lab-d rue'; d.innerHTML = `<div class="ruedas">${o.r.map(([n, x], i) => `<div class="rueda-l" data-i="${i}" role="spinbutton" tabindex="0" aria-label="${n}" aria-valuemin="1" aria-valuemax="${x.length}"><small>${n}</small><button type="button" tabindex="-1" aria-label="Anterior" data-d="-1">${SIG}</button><div class="ven"><ul>${x.map(t => `<li>${t}</li>`).join('')}</ul></div><button type="button" tabindex="-1" aria-label="Siguiente" data-d="1">${SIG}</button></div>`).join('')}</div><div class="frs" aria-live="polite"><svg class="lin" hidden></svg><p class="f"></p><p class="o"></p><p class="d"></p></div>`;
          d.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { pas(B.s, +b.closest('[data-i]').dataset.i, +b.dataset.d); B.cambia(); } });
          d.addEventListener('keydown', e => { const r = e.target.closest('[data-i]'), n = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (r && n) { e.preventDefault(); pas(B.s, +r.dataset.i, n); B.cambia(); } });
          let y0 = 0, r = null, ac = 0; d.addEventListener('pointerdown', e => { r = e.target.closest('.ven'); if (!r) return; y0 = e.clientY; ac = 0; r.setPointerCapture(e.pointerId); }); d.addEventListener('pointermove', e => { if (!r) return; const p = Math.round((y0 - e.clientY) / 40); if (p !== ac) { pas(B.s, +r.closest('[data-i]').dataset.i, p - ac); ac = p; B.cambia(); } }); d.addEventListener('pointerup', () => { r = null; }); d.addEventListener('pointercancel', () => { r = null; });
          d.addEventListener('wheel', e => { const x = e.target.closest('.ven'); if (!x || !x.matches(':hover') || document.activeElement !== x.closest('[data-i]')) return; e.preventDefault(); pas(B.s, +x.closest('[data-i]').dataset.i, Math.sign(e.deltaY)); B.cambia(); }, { passive: false });
        }
        d.querySelectorAll('[data-i]').forEach((x, i) => { x.querySelector('ul').style.setProperty('--n', s[K[i]]); x.querySelectorAll('li').forEach((l, j) => l.toggleAttribute('data-on', j === s[K[i]])); x.setAttribute('aria-valuenow', s[K[i]] + 1); x.setAttribute('aria-valuetext', o.r[i][1][s[K[i]]].replace(/<[^>]+>/g, '')); });
        const q = da(s), c = d.querySelector('.frs'), h = q.f + q.o + q.d; if (c.dataset.h !== h) { c.dataset.h = h; c.classList.toggle('no', !!q.no); c.querySelector('.f').innerHTML = q.f; c.querySelector('.o').innerHTML = q.o || ''; c.querySelector('.d').innerHTML = q.d || ''; c.classList.remove('entra-s'); void c.offsetWidth; c.classList.add('entra-s'); const z = c.querySelector('.lin'); if (q.lin) { z.toggleAttribute('hidden', false); const W = Math.max(280, Math.min(560, c.clientWidth - 24)); z.setAttribute('viewBox', `0 0 ${W} 84`); z.style.width = W + 'px'; z.innerHTML = q.lin(W); } }
      },
      retos: o.retos.map(r => ({ q: r.q, p: r.p, si: r.si, ok: r.ok ? s => r.ok(...K.map(k => s[k])) : s => r.v.every((v, i) => v === null || v === s[K[i]]) })),
    }); return B;
  }

  /* ---------- Inglés ---------- */
  // la recta del tiempo: [desde, hasta] de la acción en −1 … 1, «punto» si es un instante, y otra marca con su texto
  const recta = (a, b, o = {}) => W => { const X = u => W / 2 + u * (W / 2 - 26), y = 46; let z = li(8, y, W - 14, y, C.ln, 4) + fl(W - 40, y, W - 8, y, C.ln, 4) + li(X(0), y - 14, X(0), y + 14, C.ti, 4) + tx(X(0), y + 26, 'now', { f: 14 }); z += a === b ? ci(X(a), y, 11, C.k) : re(X(a), y - 9, X(b) - X(a), 18, 9, C.k); if (o.r) z += [0, 1, 2, 3, 4].map(i => ci(X(-.8 + i * .4), y, 8, C.k)).join(''); if (o.m !== undefined) z += li(X(o.m), y - 16, X(o.m), y + 16, C.ro, 5) + tx(lim(X(o.m), 60, W - 60), y - 30, o.mt, { f: 14 }); return z; };
  const ING = [
    [['She <b>worked</b> here.', 'last year', 'Ya acabó, y se sabe cuándo.', recta(-.6, -.6)], ['She <b>was working</b>', 'when I called.', 'Estaba en ello cuando pasó otra cosa.', recta(-.8, -.35, { m: -.5, mt: 'I called' })], ['She <b>had worked</b> here', 'before she moved.', 'Pasado de otro pasado.', recta(-.8, -.8, { m: -.4, mt: 'she moved' })], ['She <b>had been working</b> for two hours', 'when I called.', 'Llevaba un rato, y seguía, en un momento del pasado.', recta(-.85, -.4, { m: -.4, mt: 'I called' })]],
    [['She <b>works</b> here.', 'every day', 'Lo hace siempre: una costumbre.', recta(9, 9, { r: 1 })], ['She <b>is working</b>', 'right now.', 'Está en ello en este momento.', recta(-.12, .12)], ['She <b>has worked</b> here', 'since 2020.', 'Empezó antes y llega hasta ahora.', recta(-.6, 0)], ['She <b>has been working</b>', 'since nine o’clock.', 'Lleva desde las nueve, y no ha parado.', recta(-.35, .03)]],
    [['She <b>will work</b> here', 'next year.', 'Todavía no ha pasado.', recta(.55, .55)], ['She <b>will be working</b>', 'at ten tomorrow.', 'Estará en ello a esa hora.', recta(.35, .75, { m: .55, mt: 'ten' })], ['She <b>will have worked</b> here', 'for a year by June.', 'Para entonces, ya se habrá cumplido.', recta(-.2, .6, { m: .6, mt: 'June' })], ['She <b>will have been working</b>', 'for ten hours by midnight.', 'Cuánto llevará cuando llegue ese momento.', recta(-.1, .6, { m: .6, mt: 'midnight' })]]];
  L.tiemposIngles = el => ruedas(el, {
    t: 'Dos ruedas, doce tiempos verbales', r: [['When', ['past', 'present', 'future']], ['How', ['simple', 'continuous', 'perfect', 'perfect continuous']]], ini: [1, 0], sale: (i, j) => { const x = ING[i][j]; return { f: x[0], o: x[1], d: x[2], lin: x[3] }; },
    retos: [
      { q: 'Empezó a las nueve y sigue trabajando. Dilo.', v: [1, 3], si: 'Present perfect continuous: have been + -ing. En español lo decimos en presente: «lleva trabajando desde las nueve».', p: 'La barra tiene que empezar antes y llegar hasta «now».' },
      { q: 'Llamaste y ella estaba en mitad del trabajo.', v: [0, 1], si: 'Past continuous para lo que estaba en marcha; past simple, para lo que lo interrumpe.', p: 'Una acción larga en el pasado, cortada por la llamada.' },
      { q: 'Primero trabajó allí y después se mudó.', v: [0, 2], si: 'Past perfect: had + participio. Es el pasado del pasado.', p: 'Hay dos pasados. ¿Cuál fue antes?' }],
  });
  const CI = ['If it <b>rains</b>', 'If it <b>rained</b>', 'If it <b>had rained</b>'], CR = ['I <b>stay</b> at home', 'I<b>’ll stay</b> at home', 'I<b>’d stay</b> at home', 'I<b>’d have stayed</b> at home'];
  const CV = { '0,0': 'Zero: siempre que pasa una cosa, pasa la otra.', '0,1': 'First: puede pasar de verdad.', '1,2': 'Second: lo imaginas, ahora no es así.', '2,3': 'Third: ya no tiene arreglo, no llovió.' };
  L.condicionalesIngles = el => ruedas(el, {
    t: 'Encaja las dos mitades de un condicional', r: [['If…', ['it rains', 'it rained', 'it had rained']], ['Result', ['I stay', 'I’ll stay', 'I’d stay', 'I’d have stayed']]], ini: [0, 2], sale: (i, j) => { const v = CV[i + ',' + j]; return { f: `${CI[i]}, ${CR[j]}.`, o: '', d: v || 'Estas dos mitades no encajan.', no: !v }; },
    retos: [
      { q: 'Mañana puede llover. Di qué harás.', v: [0, 1], si: 'If + presente, will + infinitivo. Detrás de if no va will.', p: 'Es una posibilidad real: presente y futuro.' },
      { q: 'Hoy hace sol. Imagina qué harías si lloviera.', v: [1, 2], si: 'If + pasado, would + infinitivo. El pasado aquí no habla de ayer: aleja la idea de la realidad.', p: 'Detrás de if, el pasado; en la otra mitad, would.' },
      { q: 'Ayer no llovió y saliste. Di qué habría pasado.', v: [2, 3], si: 'If + had + participio, would have + participio. Es el condicional de lo que ya no se puede cambiar.', p: 'Las dos mitades dan un paso más hacia atrás.' }],
  });

  /* ---------- Francés ---------- */
  const FV = { '0,0': 'Una costumbre: siempre que tengo tiempo.', '0,1': 'Puede pasar: presente y futuro.', '1,2': 'Lo imagino: ahora no tengo tiempo.', '2,3': 'Ya no tiene arreglo: no tuve tiempo.' };
  L.siFrances = el => ruedas(el, {
    t: 'Las frases con «si»', r: [['Si…', ['j’ai', 'j’avais', 'j’avais eu', 'j’aurais']], ['Résultat', ['je viens', 'je viendrai', 'je viendrais', 'je serais venu']]], ini: [3, 2], sale: (i, j) => { const v = FV[i + ',' + j]; return { f: `Si ${['j’<b>ai</b>', 'j’<b>avais</b>', 'j’<b>avais eu</b>', 'j’<b>aurais</b>'][i]} le temps, ${['je <b>viens</b>', 'je <b>viendrai</b>', 'je <b>viendrais</b>', 'je <b>serais venu(e)</b>'][j]}.`, o: '', d: v || (i === 3 ? 'Detrás de «si» nunca va el condicional.' : 'Estas dos mitades no encajan.'), no: !v }; },
    retos: [
      { q: 'Di: «Si tengo tiempo, vendré».', v: [0, 1], si: 'Si + présent, futur simple: igual que en español.', p: 'Presente detrás de «si»; futuro en la otra mitad.' },
      { q: 'Di: «Si tuviera tiempo, vendría».', v: [1, 2], si: 'Donde el español pone «tuviera», el francés pone el imparfait: j’avais.', p: 'En francés no hay subjuntivo detrás de «si».' },
      { q: 'Di: «Si hubiera tenido tiempo, habría venido».', v: [2, 3], si: 'Si + plus-que-parfait, conditionnel passé. Y venir va con être: je serais venu.', p: 'Las dos mitades, en su forma compuesta.' }],
  });

  /* ---------- Alemán ---------- */
  const AN = ['Hund', 'Katze', 'Kind', 'Kinder'], AB = [['der', 'den', 'dem', 'des'], ['die', 'die', 'der', 'der'], ['das', 'das', 'dem', 'des'], ['die', 'die', 'den', 'der']], AU = [['ein', 'einen', 'einem', 'eines'], ['eine', 'eine', 'einer', 'einer'], ['ein', 'ein', 'einem', 'eines'], ['', '', '', '']], AX = ['El que hace la acción.', 'Lo que ves: complemento directo.', 'A quien ayudas: con helfen, dativo.', 'De quién es.'];
  L.casosAleman = el => ruedas(el, {
    t: 'El artículo cambia con el caso', r: [['Nomen', ['Hund (m)', 'Katze (f)', 'Kind (n)', 'Kinder (pl.)']], ['Kasus', ['Nominativ', 'Akkusativ', 'Dativ', 'Genitiv']], ['Artikel', ['der, die, das', 'ein, eine']]], ini: [0, 0, 0],
    sale: (g, k, u) => { let n = AN[g]; if (k === 3 && (g === 0 || g === 2)) n += g ? '<b>es</b>' : '<b>es</b>'; if (k === 2 && g === 3) n += '<b>n</b>'; const a = (u ? AU : AB)[g][k], may = a && a[0].toUpperCase() + a.slice(1); if (k === 3 && g === 3 && u) return { f: 'die Namen <b>von</b> Kinder<b>n</b>', o: '', d: 'Sin artículo no se ve el genitivo: se usa von con dativo.' };
      return { f: k === 0 ? `<b>${may || ''}</b> ${n} ${g === 3 ? 'schlafen' : 'schläft'}.`.trim() : k === 1 ? `Ich sehe <b>${a}</b> ${n}.` : k === 2 ? `Ich helfe <b>${a}</b> ${n}.` : `${g === 3 ? 'die Namen' : 'der Name'} <b>${a}</b> ${n}`, o: '', d: AX[k] + (u && g === 3 ? ' En plural, «ein» desaparece.' : '') }; },
    retos: [
      { q: 'Di: «Veo un perro».', v: [0, 1, 1], si: 'Einen Hund. El acusativo solo cambia en masculino: der → den, ein → einen.', p: 'Lo que ves va en acusativo.' },
      { q: 'Di: «Ayudo a los niños».', v: [3, 2, 0], si: 'Den Kindern: en dativo plural, el artículo es den y el nombre suma una -n.', p: 'Helfen pide dativo, y son varios.' },
      { q: 'Di: «El nombre de la gata».', v: [1, 3, 0], si: 'Der Katze: en genitivo, el femenino die se convierte en der. No es masculino.', p: '«De la gata» es genitivo.' }],
  });
  const SAT = [['ich', 'Ich'], ['heute', 'Heute'], ['in der Schule', 'In der Schule'], ['Deutsch', 'Deutsch']];
  L.ordenAleman = el => banco(el, {
    t: 'El verbo no se mueve de su sitio', s: { p: 0, w: false }, alto: W => W < 480 ? 330 : 300, m: [{ i: 'w', t: 'Que empiece por «weil» (porque)' }], toca: (s, k) => { s.p = +k; s.w = false; },
    pinta: (v, W, H, s) => {
      const est = W < 480, P = [0, 1, 2, 3], o = s.w ? [...P.map(i => ['s', i]), ['v']] : [['s', s.p], ['v'], ...P.filter(i => i !== s.p).map(i => ['s', i])], A = o.map(([t, i], j) => t === 'v' ? 'lerne' : SAT[i][j === 0 && !s.w ? 1 : 0]); if (s.w) A.unshift('…, weil'); const f = est ? 18 : 21, w = A.map(t => ancho(t, f, 700) + 26), g = 8; let x = 0, y = 0, X = [], fila = 0;
      w.forEach((q, i) => { if (x + q > W - 24) { x = 0; fila++; } X.push([x, fila, q]); x += q + g; }); const h = 54, y0 = (est ? 92 : 104), anchoF = n => X.filter(z => z[1] === n).reduce((m, z) => Math.max(m, z[0] + z[2]), 0); let S = tx(W / 2, 34, s.w ? 'Con «weil», el verbo se va al final' : 'El verbo conjugado, siempre el segundo', { f: est ? 16 : 18, b: 700, c: C.t2 });
      A.forEach((t, i) => { const [a, n, q] = X[i], xx = (W - anchoF(n)) / 2 + a, yy = y0 + n * (h + 30), k = s.w ? i - 1 : i, ob = s.w && !i ? null : o[k], vb = ob && ob[0] === 'v', cuerpo = re(xx, yy, q, h, 14, vb ? C.k : ob ? C.su : 'transparent', ob && !vb && k === 0 && !s.w ? { c: C.ti, g: 3 } : {}) + tx(xx + q / 2, yy + h / 2, t, { f, b: 700, c: vb ? C.kt : C.ti }); S += vb || !ob ? cuerpo : tac(ob[1], cuerpo, 'Empezar por ' + SAT[ob[1]][0]); if (!s.w) S += tx(xx + q / 2, yy + h + 9, vb ? '2.º' : i === 0 ? '1.º' : '', { f: 13, c: C.t2 }); });
      return S + tx(W / 2, H - 26, 'Hoy aprendo alemán en el instituto.', { f: 16, c: C.t2, b: 500 });
    },
    dice: s => s.w ? 'Oración subordinada: verbo al final' : s.p ? 'Al empezar por otra cosa, el sujeto pasa detrás del verbo' : 'Sujeto, verbo y lo demás', pie: 'Toca una pieza para ponerla la primera.',
    retos: [
      { q: 'Empieza la frase por el cuándo.', ok: s => s.p === 1 && !s.w, si: 'Heute lerne ich…: el verbo sigue segundo, y «ich» se pone detrás.', p: '«Hoy» es heute.' },
      { q: 'Ahora, que empiece por el lugar.', ok: s => s.p === 2 && !s.w, si: '«In der Schule» son tres palabras, pero una sola pieza: cuenta como el primer puesto.', p: '«En el instituto» es in der Schule.' },
      { q: 'Haz que el verbo se vaya al final.', ok: s => s.w, si: 'Weil, dass y wenn mandan el verbo al último lugar. Es el fallo que más se ve en las redacciones.', p: 'Hay un mando para eso.' }],
  });

  /* ---------- Italiano ---------- */
  const IT = [['libro', 'libri', 'il', 'i', 'un ', 'dei', 'Caso normal: il, i.'], ['studente', 'studenti', 'lo', 'gli', 'uno ', 'degli', 'Empieza por s + consonante: lo, gli.'], ['zaino', 'zaini', 'lo', 'gli', 'uno ', 'degli', 'Empieza por z: lo, gli.'], ['amico', 'amici', 'l’', 'gli', 'un ', 'degli', 'Masculino con vocal: l’, gli. Un, sin apóstrofo.'], ['casa', 'case', 'la', 'le', 'una ', 'delle', 'Femenino: la, le.'], ['amica', 'amiche', 'l’', 'le', 'un’', 'delle', 'Femenino con vocal: l’ y un’, con apóstrofo.']];
  L.articulosItaliano = el => ruedas(el, {
    t: 'El artículo escucha cómo empieza la palabra', r: [['Nome', IT.map(x => x[0])], ['Numero', ['singolare', 'plurale']], ['Articolo', ['il, la…', 'un, una…']]], ini: [0, 0, 0],
    sale: (i, n, u) => { const x = IT[i], a = u ? (n ? x[5] : x[4].trim()) : n ? x[3] : x[2]; return { f: `<b>${a}</b>${/’$/.test(a) ? '' : ' '}${x[n]}`, o: '', d: x[6] }; },
    retos: [
      { q: 'Di: «los estudiantes».', v: [1, 1, 0], si: 'Gli studenti: el plural de lo es gli, no i.', p: 'S y otra consonante juntas: no puede ser «i».' },
      { q: 'Di: «una amiga».', v: [5, 0, 1], si: 'Un’amica lleva apóstrofo porque es femenino. Un amico no lo lleva.', p: 'La -a de «una» desaparece delante de vocal.' },
      { q: 'Di: «la mochila».', v: [2, 0, 0], si: 'Lo zaino: en italiano es masculino, y la z pide lo.', p: 'Es una de las palabras de la rueda que empiezan raro.' }],
  });

  /* ---------- Portugués y gallego ---------- */
  const PL = ['parque', 'praia', 'jardins', 'ruas', 'bar', 'loja'], PC = [['do', 'da', 'dos', 'das', 'de um', 'de uma'], ['no', 'na', 'nos', 'nas', 'num', 'numa'], ['ao', 'à', 'aos', 'às', 'a um', 'a uma'], ['pelo', 'pela', 'pelos', 'pelas', 'por um', 'por uma']], PV = ['Gosto', 'Estou', 'Vou', 'Passo'], PE = ['Me gusta', 'Estoy en', 'Voy a', 'Paso por'], PS = ['de', 'em', 'a', 'por'], PA = ['o', 'a', 'os', 'as', 'um', 'uma'];
  L.contracoes = el => ruedas(el, {
    t: 'Preposición y artículo se funden', r: [['Preposição', PS], ['Artigo e nome', PL.map((x, i) => `${PA[i]} ${x}`)]], ini: [0, 0], sale: (i, j) => ({ f: `${PV[i]} <b>${PC[i][j]}</b> ${PL[j]}.`, o: `${PS[i]} + ${PA[j]} = ${PC[i][j]}`, d: `${PE[i]} ${['el parque', 'la playa', 'los jardines', 'las calles', 'un bar', 'una tienda'][j]}.`.replace(/^Voy a el/, 'Voy al') + (i === 2 && (j === 1 || j === 3) ? ' El acento grave marca que hay dos aes juntas.' : i === 0 && j > 3 ? ' También se escribe ' + (j === 4 ? 'dum' : 'duma') + '.' : '') }),
    retos: [
      { q: 'Di: «Voy a la playa».', v: [2, 1], si: 'À praia. Es a + a, y la fusión se marca con acento grave.', p: 'Ir pide la preposición a.' },
      { q: 'Di: «Estoy en una tienda».', v: [1, 5], si: 'Numa loja: em + uma = numa.', p: '«Loja» es tienda. Estar en algún sitio pide em.' },
      { q: 'Di: «Paso por el parque».', v: [3, 0], si: 'Pelo parque: por + o = pelo.', p: 'La preposición es la misma que en español, pero se funde.' }],
  });
  const GL = ['o parque', 'a praia', 'os xardíns', 'as rúas', 'un bar', 'unha tenda'], GC = [['do', 'da', 'dos', 'das', 'dun', 'dunha'], ['no', 'na', 'nos', 'nas', 'nun', 'nunha'], ['ao', 'á', 'aos', 'ás', 'a un', 'a unha'], ['polo', 'pola', 'polos', 'polas', 'por un', 'por unha'], ['co', 'coa', 'cos', 'coas', 'cun', 'cunha']], GP = ['de', 'en', 'a', 'por', 'con'], GV = ['Falo', 'Estou', 'Vou', 'Paso', 'Soño'];
  L.contraccionsGal = el => ruedas(el, {
    t: 'A preposición e o artigo fúndense', r: [['Preposición', GP], ['Artigo e nome', GL]], ini: [0, 0], sale: (i, j) => { const [a, n] = GL[j].split(' '); return { f: `${GV[i]} <b>${GC[i][j]}</b> ${n}.`, o: `${GP[i]} + ${a} = ${GC[i][j]}`, d: i === 2 && (j === 1 || j === 3) ? 'O acento marca que hai dous «a» xuntos.' : i === 2 && j === 0 || i === 2 && j === 2 ? `Tamén se admite «${j ? 'ós' : 'ó'}».` : (i === 2 || i === 3) && j > 3 ? 'Con «un» e «unha», esta preposición non se funde.' : 'Contracción obrigatoria.' }; },
    retos: [
      { q: 'Di que vas á praia.', v: [2, 1], si: 'Á praia, con acento: a + a.', p: 'O verbo ir pide «a».' },
      { q: 'Di que pasas polas rúas.', v: [3, 3], si: 'Por + as = polas. Nunca «por las».', p: 'Preposición «por» e «as rúas».' },
      { q: 'Di que soñas cunha tenda.', v: [4, 5], si: 'Con + unha = cunha: tamén «con» se contrae.', p: 'Soñar pide «con».' }],
  });

  /* ---------- Catalán y valenciano ---------- */
  const CT = [['amic', 'el', 1, 'Vocal: s’apostrofa.'], ['home', 'el', 1, 'La h no sona: s’apostrofa.'], ['iogurt', 'el', 0, 'Aquesta i fa de consonant: no s’apostrofa.'], ['hora', 'la', 1, 'La h no sona i la o no és i ni u: s’apostrofa.'], ['illa', 'la', 1, 'La i és forta, tònica: s’apostrofa.'], ['universitat', 'la', 0, 'Femení amb u feble, àtona: «la» no s’apostrofa.'], ['idea', 'la', 0, 'Femení amb i feble, àtona: «la» no s’apostrofa.']];
  L.apostrof = el => ruedas(el, {
    t: 'Quan cau la vocal de l’article', r: [['Paraula', CT.map(x => x[0])], ['Davant', ['el / la', 'de']]], ini: [0, 0], sale: (i, j) => { const [p, a, si, r] = CT[i], v = i !== 2; return { f: j ? (v ? `<b>d’</b>${p}` : `<b>de</b> ${p}`) : si ? `<b>l’</b>${p}` : `<b>${a}</b> ${p}`, o: '', d: j ? (v ? 'La preposició «de» s’apostrofa sempre davant de vocal.' : r) : r }; },
    retos: [
      { q: 'Troba un femení que comenci per vocal i no s’apostrofi.', ok: (i, j) => (i === 5 || i === 6) && j === 0, si: 'La universitat, la idea: davant d’una i o una u àtones, l’article femení es queda sencer.', p: 'Ha de començar per i o per u, i sense força.' },
      { q: 'Ara, un femení que comenci per i i sí que s’apostrofi.', v: [4, 0], si: 'L’illa: la i és tònica. La mateixa lletra, però amb força.', p: 'Digues-les en veu alta: on carregues la veu?' },
      { q: 'Posa «de» davant d’universitat.', v: [5, 1], si: 'D’universitat. L’excepció de les febles és només per a «la», no per a «de».', p: 'La regla de «de» és més senzilla que la de l’article.' }],
  });
  const VP = ['jo', 'tu', 'ell, ella', 'nosaltres', 'vosaltres', 'ells, elles'], VT = [[['cant', 'e|es|a|em|eu|en'], ['cant', 'ava|aves|ava|àvem|àveu|aven'], ['cantar', 'é|às|à|em|eu|an'], ['cant', 'e|es|e|em|eu|en']], [['serv', 'isc|ixes|ix|im|iu|ixen'], ['serv', 'ia|ies|ia|íem|íeu|ien'], ['servir', 'é|às|à|em|eu|an'], ['serv', 'isca|isques|isca|im|iu|isquen']]];
  L.verbsValencia = el => ruedas(el, {
    t: 'La forma valenciana del verb', r: [['Persona', VP], ['Temps', ['present', 'imperfet', 'futur', 'subjuntiu']], ['Verb', ['cantar', 'servir']]], ini: [2, 1, 0], sale: (p, t, v) => { const [a, b] = VT[v][t], x = b.split('|')[p]; return { f: `${t === 3 ? 'que ' : ''}${VP[p].split(',')[0]} ${a}<b>${x}</b>`, o: '', d: t === 0 && p === 0 ? (v ? 'Amb -isc: servisc, no «servixo».' : 'En valencià acaba en -e; en el català central, en -o.') : t === 0 && v && (p === 1 || p === 2 || p === 5) ? 'Incoatiu amb -ix-: la forma valenciana.' : t === 1 && (p === 3 || p === 4) ? 'Amb accent: és esdrúixola.' : t === 3 && v ? 'Subjuntiu amb -isc-.' : '' }; },
    retos: [
      { q: 'Digues que cantes, en present i en primera persona.', v: [0, 0, 0], si: 'Jo cante: la -e final és la marca valenciana de la primera persona.', p: 'Jo, present, cantar.' },
      { q: 'Digues que ella servix el dinar.', v: [2, 0, 1], si: 'Servix, amb -ix. És un verb incoatiu, com oferir o patir.', p: 'Tercera persona del present de servir.' },
      { q: 'Busca una forma que porte accent en l’imperfet.', ok: (p, t) => t === 1 && (p === 3 || p === 4), si: 'Cantàvem, cantàveu, servíem, servíeu: són esdrúixoles, i totes porten accent.', p: 'Prova amb nosaltres i vosaltres.' }],
  });

  /* ---------- Euskera ---------- */
  const EN = [['Ni', 'Nik', 'naiz', 'dut', 'ditut'], ['Zu', 'Zuk', 'zara', 'duzu', 'dituzu'], ['Miren', 'Mirenek', 'da', 'du', 'ditu'], ['Gu', 'Guk', 'gara', 'dugu', 'ditugu'], ['Haiek', 'Haiek', 'dira', 'dute', 'dituzte']];
  L.ergatiboa = el => ruedas(el, {
    t: 'La -k de quien hace algo', r: [['Nor / Nork', ['ni', 'zu', 'Miren', 'gu', 'haiek']], ['Aditza', ['etorri', 'ogia jan', 'ogiak jan']]], ini: [0, 0], sale: (i, j) => { const x = EN[i], S = ['Yo', 'Tú', 'Miren', 'Nosotros', 'Ellos'][i], h = ['he', 'has', 'ha', 'hemos', 'han'][i]; return j ? { f: `${i === 4 ? '<b>Haiek</b>' : x[1].replace(/(e?k)$/, '<b>$1</b>')} ${j === 1 ? 'ogia' : 'ogiak'} jan <b>${x[2 + j]}</b>.`, o: '', d: `${S} ${h} comido ${j === 1 ? 'el pan' : 'los panes'}. ${j === 1 ? 'Hay objeto: el sujeto lleva -k.' : 'Varios objetos: el verbo también lo nota, con -it-.'}` } : { f: `${x[0]} etorri <b>${x[2]}</b>.`, o: '', d: `${S} ${h} venido. Sin objeto, el sujeto va sin marca.` }; },
    retos: [
      { q: 'Di: «Miren ha comido el pan».', v: [2, 1], si: 'Mirenek: acaba en consonante, así que la marca es -ek. Y el verbo pasa a «du».', p: 'Hay objeto: quien lo hace necesita su marca.' },
      { q: 'Di: «Miren ha venido».', v: [2, 0], si: 'Miren, sin -k: nadie recibe la acción. Verbo «da».', p: 'Venir no tiene objeto.' },
      { q: 'Di: «Yo he comido los panes».', v: [0, 2], si: 'Nik… ditut: el verbo dice a la vez quién lo hace y que son varios.', p: 'Plural en ogiak, y el verbo cambia.' }],
  });

  /* ---------- Latín y griego ---------- */
  const LA = [['ros', 'a|am|ae|ae|ā', 'ae|as|arum|is|is', 'la rosa', 'las rosas'], ['lup', 'us|um|i|o|o', 'i|os|orum|is|is', 'el lobo', 'los lobos'], ['r', 'ex|egem|egis|egi|ege', 'eges|eges|egum|egibus|egibus', 'el rey', 'los reyes']], junta = t => t.replace(/\b(a|de) el\b/g, (_, p) => p === 'a' ? 'al' : 'del');
  L.casosLatin = el => ruedas(el, {
    t: 'La terminación dice el oficio', r: [['Palabra', ['rosa', 'lupus', 'rex']], ['Caso', ['nominativo', 'acusativo', 'genitivo', 'dativo', 'ablativo']], ['Número', ['singular', 'plural']]], ini: [1, 0, 0],
    sale: (w, c, n) => { const x = LA[w], t = `${x[0]}<b>${x[1 + n].split('|')[c]}</b>`, e = x[3 + n], T = t[0].toUpperCase() + t.slice(1); return { f: [`${T} adest.`.replace('adest', n ? 'adsunt' : 'adest'), `${T} video.`, `nomen ${t}`, `${T} aquam do.`, `cum ${t}`][c], o: '', d: junta([`${e[0].toUpperCase() + e.slice(1)} ${n ? 'están' : 'está'} aquí. Sujeto.`, `Veo ${w ? 'a ' : ''}${e}. Complemento directo.`, `El nombre de ${e}. Complemento del nombre.`, `Doy agua a ${e}. Complemento indirecto.`, `Con ${e}. Complemento circunstancial.`][c]) }; },
    retos: [
      { q: 'Di: «Veo a los lobos».', v: [1, 1, 1], si: 'Lupos video: -os es el acusativo plural de la segunda.', p: 'Lo que ves es el complemento directo, y son varios.' },
      { q: 'Di: «El nombre del rey».', v: [2, 2, 0], si: 'Nomen regis: el genitivo dice de quién es.', p: '«Del rey» es un complemento del nombre.' },
      { q: 'Encuentra una misma forma que valga para dos casos.', ok: (w, c, n) => { const E = LA[w][1 + n].split('|'); return E.filter(z => z === E[c]).length > 1; }, si: 'Pasa mucho: en plural, dativo y ablativo son siempre iguales. Por eso hay que mirar la frase entera.', p: 'Compara dativo y ablativo en plural.' }],
  });
  const GA = [[['ὁ λόγος', 'τὸν λόγον', 'τοῦ λόγου', 'τῷ λόγῳ'], ['οἱ λόγοι', 'τοὺς λόγους', 'τῶν λόγων', 'τοῖς λόγοις'], 'la palabra', 'las palabras'], [['ἡ χώρα', 'τὴν χώραν', 'τῆς χώρας', 'τῇ χώρᾳ'], ['αἱ χῶραι', 'τὰς χώρας', 'τῶν χωρῶν', 'ταῖς χώραις'], 'la tierra', 'las tierras'], [['τὸ δῶρον', 'τὸ δῶρον', 'τοῦ δώρου', 'τῷ δώρῳ'], ['τὰ δῶρα', 'τὰ δῶρα', 'τῶν δώρων', 'τοῖς δώροις'], 'el regalo', 'los regalos']];
  L.articuloGriego = el => ruedas(el, {
    t: 'El artículo te chiva el caso', r: [['Palabra', ['λόγος (m.)', 'χώρα (f.)', 'δῶρον (n.)']], ['Caso', ['nominativo', 'acusativo', 'genitivo', 'dativo']], ['Número', ['singular', 'plural']]], ini: [0, 0, 0],
    sale: (w, c, n) => { const [a, b] = GA[w][n][c].split(' '), e = GA[w][2 + n]; return { f: `<b>${a}</b> ${b}`, o: '', d: junta([`${e}, sujeto`, `${e}, lo que recibe la acción`, `de ${e}`, `a ${e}, o con ${e}`][c]) + '.' }; },
    retos: [
      { q: 'Di: «de la palabra».', v: [0, 2, 0], si: 'Τοῦ λόγου: tau y -ου, genitivo.', p: 'El «de» español es un caso en griego.' },
      { q: 'Di: «a los regalos».', v: [2, 3, 1], si: 'Τοῖς δώροις: en plural, el dativo acaba en -ις, artículo y nombre a la vez.', p: 'El complemento indirecto, y varios.' },
      { q: 'Busca una palabra con el nominativo y el acusativo iguales.', ok: (w, c) => w === 2 && c < 2, si: 'Los neutros nunca los distinguen: τό, τό; τά, τά. Lo mismo pasa en latín.', p: 'Prueba con cada género.' }],
  });

  /* ================= Lengua ================= */
  // sílabas; en «u», los huecos (contando desde 0) donde hay sinalefa; n, las que tiene que dar; f, cómo acaba
  const VER = [{ s: 'Ca mi nan te, no hay ca mi no', u: [4], n: 8, f: 'llana', a: 'Antonio Machado, «Proverbios y cantares»' }, { s: 'en tu bal cón sus ni dos a col gar', u: [], n: 11, f: 'aguda', a: 'Gustavo Adolfo Bécquer, Rima LIII' }, { s: 'Mi in fan cia son re cuer dos de un pa tio de Se vi lla', u: [0, 8], n: 14, f: 'llana', a: 'Antonio Machado, «Retrato»' }], AJ = { aguda: 1, llana: 0, esdrujula: -1 };
  const cuenta = s => VER[s.v].s.split(' ').length - s.j.length + AJ[s.f];
  L.verso = el => banco(el, {
    t: 'Cuenta las sílabas de un verso', s: { v: 0, j: [], f: 'llana' }, alto: W => W < 480 ? 330 : 300, m: [{ o: 'f', t: 'La última palabra es', v: [['aguda', 'Aguda, suma 1'], ['llana', 'Llana, igual'], ['esdrujula', 'Esdrújula, resta 1']] }],
    toca: (s, k) => { k = +k; s.j = s.j.includes(k) ? s.j.filter(x => x !== k) : [...s.j, k]; },
    pinta: (v, W, H, s) => {
      const V = VER[s.v], S = V.s.split(' '), est = W < 480, f = est ? 19 : 22, w = S.map(t => ancho(t, f, 700) + 14), G = 13, h = 46; let x = 0, n = 0, P = [], o = '';
      w.forEach((q, i) => { if (x + q > W - 20) { x = 0; n++; } P.push([x, n, q]); x += q + (s.j.includes(i) ? 3 : G); }); const an = k => P.filter(p => p[1] === k).reduce((m, p) => Math.max(m, p[0] + p[2]), 0), y0 = est ? 92 : 96; let c = 0;
      const L_ = S.map((_, i) => { if (!i || !s.j.includes(i - 1)) c++; return c; });
      S.forEach((t, i) => { const [a, k, q] = P[i], xx = (W - an(k)) / 2 + a, yy = y0 + k * 74, u = s.j.includes(i) || s.j.includes(i - 1); o += re(xx, yy, q, h, 10, u ? C.am : C.su) + tx(xx + q / 2, yy + h / 2, t, { f, b: 700, c: u ? '#1b1b1f' : C.ti }); if (!s.j.includes(i - 1)) o += tx(xx + q / 2, yy + h + 13, L_[i], { f: 13, c: C.t2 }); });
      // el puente: solo entre vocal y vocal de palabras seguidas
      S.forEach((t, i) => { if (i === S.length - 1 || !/[aeiouáéíóúy]$/i.test(t) || !/^h?[aeiouáéíóú]/i.test(S[i + 1])) return; const [a, k, q] = P[i], [b, k2] = P[i + 1]; if (k !== k2) return; const x1 = (W - an(k)) / 2 + a + q / 2, x2 = (W - an(k)) / 2 + b + P[i + 1][2] / 2, yy = y0 + k * 74, on = s.j.includes(i), m = (x1 + x2) / 2; o += tac(i, re(m - 24, yy - 42, 48, 44, 8, 'transparent') + via(`M${f1(x1)},${yy - 5}Q${f1(m)},${yy - 34} ${f1(x2)},${yy - 5}`, { c: on ? C.k : C.ln, g: on ? 6 : 4, dash: on ? '' : '1 9' }), `Unir ${t} y ${S[i + 1]}`, on); });
      return o + tx(W / 2, 24, V.a, { f: 14, c: C.t2, b: 500 }) + tx(W / 2, H - 30, `${cuenta(s)} sílabas`, { f: 34, b: 800 });
    },
    dice: s => `${VER[s.v].s.split(' ').length} al separar${s.j.length ? ` − ${s.j.length} por sinalefa` : ''}${AJ[s.f] ? (AJ[s.f] > 0 ? ' + 1 por aguda' : ' − 1 por esdrújula') : ''} = ${cuenta(s)}`, pie: 'Toca el arco de puntos para unir dos vocales en una sílaba.',
    retos: VER.map((V, i) => ({ q: ['Este verso tiene 8 sílabas. Haz que salgan.', 'Este es de 11, y al separar solo salen 10.', 'Es un alejandrino: 14 sílabas.'][i], pon: s => { s.v = i; s.j = []; s.f = i === 1 ? 'llana' : 'llana'; }, ok: s => s.v === i && s.f === V.f && s.j.length === V.u.length && V.u.every(x => s.j.includes(x)), si: ['Una sinalefa: «no» y «hay» se dicen de un golpe. La h no suena.', '«Colgar» es aguda, y en un verso agudo se cuenta una más. Hay dos vocales cerca, pero ninguna se toca.', 'Dos sinalefas, «Mi infancia» y «de un», y dos mitades de siete.'][i], p: ['Busca dos vocales de palabras distintas que se toquen.', 'No hay nada que unir. Mira la última palabra.', 'Busca dos sinalefas.'][i] })),
  });

  const ORA = [
    { P: ['Marta', 'regaló', 'un libro', 'a su hermana'], v: 1, R: { 0: { plural: ['Marta y Ana regalar<b>on</b> un libro a su hermana.', 1, 'El verbo cambia: «Marta» es el sujeto.'], lo: ['<b>Lo</b> regaló un libro a su hermana.', 0, 'Ya no se sabe quién regaló, y hay dos objetos.'], le: ['<b>Le</b> regaló un libro a su hermana.', 0, '«Le» repite a la hermana, no a Marta.'], prep: ['—', 0, 'No lleva preposición.'] }, 2: { plural: ['Marta regaló unos libros a su hermana.', 0, 'El verbo no se entera: no es el sujeto.'], lo: ['Marta <b>lo</b> regaló a su hermana.', 1, 'Encaja: «un libro» es el complemento directo.'], le: ['Marta <b>le</b> regaló a su hermana.', 0, 'Falta decir qué regaló.'], prep: ['—', 0, 'No lleva preposición.'] }, 3: { plural: ['Marta regaló un libro a sus hermanas.', 0, 'El verbo no se entera: no es el sujeto.'], lo: ['Marta <b>la</b> regaló un libro.', 0, 'Es un laísmo: suena en algunas zonas, pero no es correcto.'], le: ['Marta <b>le</b> regaló un libro.', 1, 'Encaja: «a su hermana» es el complemento indirecto.'], prep: ['Regalar <b>a</b>…', 0, 'El verbo no exige esta «a»: se puede regalar un libro sin decir a quién.'] } } },
    { P: ['La policía', 'detuvo', 'al ladrón', 'ayer'], v: 1, R: { 0: { plural: ['Los policías detuv<b>ieron</b> al ladrón ayer.', 1, 'El verbo cambia: «la policía» es el sujeto.'], lo: ['<b>La</b> detuvo al ladrón ayer.', 0, 'No tiene sentido.'], le: ['<b>Le</b> detuvo al ladrón ayer.', 0, 'No tiene sentido.'], prep: ['—', 0, 'No lleva preposición.'] }, 2: { plural: ['La policía detuvo a los ladrones ayer.', 0, 'El verbo no se entera: no es el sujeto.'], lo: ['La policía <b>lo</b> detuvo ayer.', 1, 'Encaja: es complemento directo, aunque lleve «a». La «a» está porque es una persona.'], le: ['La policía <b>le</b> detuvo ayer.', 0, 'Se admite con un hombre, pero la forma que decide es «lo».'], prep: ['Detener <b>a</b>…', 0, 'Con una cosa no aparece: «detuvo el coche». El verbo no la exige.'] }, 3: { plural: ['—', 0, 'Un adverbio no tiene plural.'], lo: ['—', 0, '«Ayer» no se cambia por «lo».'], le: ['—', 0, '«Ayer» no se cambia por «le».'], prep: ['—', 0, 'Dice cuándo: es circunstancial de tiempo.'] } } },
    { P: ['Juan', 'confía', 'en sus amigos'], v: 1, R: { 0: { plural: ['Juan y Ana confí<b>an</b> en sus amigos.', 1, 'El verbo cambia: «Juan» es el sujeto.'], lo: ['<b>Lo</b> confía en sus amigos.', 0, 'No tiene sentido.'], le: ['<b>Le</b> confía en sus amigos.', 0, 'No tiene sentido.'], prep: ['—', 0, 'No lleva preposición.'] }, 2: { plural: ['Juan confía en su amigo.', 0, 'El verbo no se entera: no es el sujeto.'], lo: ['Juan <b>los</b> confía.', 0, 'No es lo mismo: ha perdido la «en».'], le: ['Juan <b>les</b> confía.', 0, 'Cambia el sentido, y pide un objeto.'], prep: ['Juan confía <b>en ellos</b>.', 1, 'La preposición se queda: el verbo la exige. Es complemento de régimen.'] } } }];
  const PRU = [['plural', 'Cambiarlo de número y mirar el verbo'], ['lo', 'Poner lo, la, los, las'], ['le', 'Poner le, les'], ['prep', 'Ver si el verbo exige la preposición']];
  L.pruebas = el => banco(el, {
    t: 'Demuestra qué función tiene', s: { f: 0, g: 0, p: 'plural' }, alto: W => W < 480 ? 360 : 300, m: [{ o: 'p', t: 'La prueba', v: PRU }], toca: (s, k) => { s.g = +k; },
    pinta: (v, W, H, s) => {
      const O = ORA[s.f], est = W < 480, f = est ? 19 : 23, w = O.P.map(t => ancho(t, f, 700) + 28), g = 8, h = 54; let x = 0, n = 0, P = [], o = tx(W / 2, 26, 'Toca una parte y elige una prueba', { f: 15, c: C.t2 }); w.forEach(q => { if (x + q > W - 20) { x = 0; n++; } P.push([x, n, q]); x += q + g; }); const an = k => P.filter(p => p[1] === k).reduce((m, p) => Math.max(m, p[0] + p[2]), 0);
      O.P.forEach((t, i) => { const [a, k, q] = P[i], xx = (W - an(k)) / 2 + a, yy = 52 + k * 64, on = i === s.g, c = re(xx, yy, q, h, 14, i === O.v ? 'transparent' : on ? C.k : C.su, i === O.v ? { c: C.ln, g: 2 } : {}) + tx(xx + q / 2, yy + h / 2, t, { f, b: 700, c: on ? C.kt : C.ti }); o += i === O.v ? c : tac(i, c, t, on); });
      const r = O.R[s.g][s.p], y = est ? 226 : 176, tt = r[0].replace(/<[^>]+>/g, ''), ff = Math.min(est ? 19 : 25, (W - 40) / Math.max(1, ancho(tt, 1, 700))); o += re(10, y - 34, W - 20, est ? 74 : 78, 18, r[1] ? '#c9efdd' : C.su) + tx(W / 2, y + 4, tt === '—' ? 'No se puede hacer' : tt, { f: ff, b: 700, c: r[1] ? '#0a5c3a' : C.ti }); return o + (r[1] ? '' : '') + tx(W / 2, y + 66, r[1] ? 'La frase funciona' : 'No sirve', { f: 17, b: 700, c: r[1] ? C.ve : C.t2 });
    },
    dice: s => ORA[s.f].R[s.g][s.p][2],
    retos: [
      { q: 'Encuentra el complemento directo y demuéstralo.', pon: s => { s.f = 0; s.g = 0; s.p = 'plural'; }, ok: s => s.f === 0 && s.g === 2 && s.p === 'lo', si: 'Se cambia por «lo» y la frase sigue diciendo lo mismo. Preguntar «¿qué?» falla a veces; esta prueba, no.', p: 'La prueba del directo es lo, la, los, las.' },
      { q: '«Al ladrón» lleva una «a». ¿Es directo o indirecto? Demuéstralo.', pon: s => { s.f = 1; s.g = 0; s.p = 'plural'; }, ok: s => s.f === 1 && s.g === 2 && s.p === 'lo', si: 'Directo: «lo detuvo». La «a» sale porque es una persona, no porque sea indirecto.', p: 'Prueba con lo y con le: ¿cuál es la buena?' },
      { q: '¿Y «en sus amigos»? Busca la prueba que funciona.', pon: s => { s.f = 2; s.g = 0; s.p = 'plural'; }, ok: s => s.f === 2 && s.g === 2 && s.p === 'prep', si: 'Complemento de régimen: el verbo confiar pide «en», y al sustituirlo la preposición no se va.', p: 'Ni lo ni le valen. Queda una.' }],
  });

  /* ================= Historia ================= */
  const esc = s => { const c = s.c / 100, o = 100 - s.con - s.lib, e = s.g === 'con' ? [78, 18, 4] : [18, 78, 4], R = [s.con, s.lib, o].map((x, i) => Math.round(x * (1 - c) + e[i] * c)); R[2] = 100 - R[0] - R[1]; return R; };
  L.turno = el => banco(el, {
    t: 'Eres el ministro de la Gobernación', s: { g: 'con', con: 40, lib: 20, c: 90 }, alto: W => W < 480 ? 340 : 400,
    m: [{ o: 'g', t: 'El rey llama a gobernar a', v: [['con', 'Conservadores'], ['lib', 'Liberales']] }, { r: 'c', t: 'Cuánto mandan los caciques', min: 0, max: 100, p: 5, f: v => v + ' %' }, { r: 'con', t: 'Votos de verdad a conservadores', min: 5, max: 50, p: 5, f: v => v + ' %' }, { r: 'lib', t: 'Votos de verdad a liberales', min: 5, max: 50, p: 5, f: v => v + ' %' }],
    pinta: (v, W, H, s) => {
      const Q = esc(s), CO = [C.az, C.ro, C.ve], cx = W / 2, cy = H * .62, R = Math.min(W * .45, H * .54), P = []; for (let f = 0; f < 5; f++) { const r = R * (.44 + f * .14), n = [14, 17, 20, 23, 26][f]; for (let i = 0; i < n; i++) { const a = Math.PI * i / (n - 1); P.push([a, cx - r * Math.cos(a), cy - r * Math.sin(a)]); } } P.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      let o = P.map((p, i) => ci(p[1], p[2], Math.max(5, R * .042), CO[i < Q[0] ? 0 : i < Q[0] + Q[1] ? 1 : 2])).join('') + tx(cx, cy - 22, Math.max(...Q), { f: 46, b: 800 }) + tx(cx, cy + 12, 'escaños de cada 100', { f: 14, c: C.t2 });
      const y = H - 56, w = W - 28, V = [s.con, s.lib, 100 - s.con - s.lib]; let x = 14; o += tx(14, y - 16, 'Lo que han votado', { a: 'i', f: 15, c: C.t2 }); V.forEach((q, i) => { const a = w * q / 100; o += re(x, y, a - 2, 30, 6, CO[i]) + (a > 34 ? tx(x + a / 2, y + 15, q, { f: 15, b: 700, c: '#fff' }) : ''); x += a; });
      return o + ['Conservadores', 'Liberales', 'Los demás'].map((t, i) => { const X = 20 + i * (w / 3); return ci(X, y + 45, 6, CO[i]) + tx(X + 11, y + 45, t, { a: 'i', f: 14 }); }).join('');
    },
    dice: s => { const Q = esc(s); return `Escaños: ${Q[0]} conservadores, ${Q[1]} liberales y ${Q[2]} de los demás`; }, pie: 'Cifras inventadas para ver el mecanismo. Los demás: republicanos, socialistas, nacionalistas…',
    retos: [
      { q: 'Haz que los liberales tengan mayoría con solo un 20 % de los votos.', ok: s => s.lib <= 20 && esc(s)[1] > 50, si: 'Primero el rey nombra gobierno, y luego el gobierno fabrica la mayoría. Al revés que en una democracia.', p: 'No toques los votos. ¿Quién llama a gobernar?' },
      { q: 'Dale la vuelta al Congreso sin mover un solo voto.', pon: s => { s.g = 'lib'; s.con = 40; s.lib = 20; s.c = 90; }, ok: s => s.g === 'con' && esc(s)[0] > 50 && s.con < 50, si: 'Es el turno: se reparten los escaños antes de votar, en el «encasillado», y los caciques lo hacen cumplir.', p: 'Que cambie el que gobierna.' },
      { q: 'Quita a los caciques. ¿A quién dejaban fuera?', pon: s => { s.con = 30; s.lib = 25; s.c = 90; }, ok: s => s.c <= 5, si: s => `A todos los demás, que ahora tienen ${esc(s)[2]} de cada 100. Pasa primero en las ciudades, donde el cacique manda menos.`, p: 'Baja su poder a cero.' }],
  });

  /* ================= Filosofía ================= */
  const CRE = ['Esa torre es redonda', 'Estoy junto al fuego', 'Dos y tres son cinco', 'Estoy pensando'], DUD = ['No dudo de nada', 'Los sentidos engañan', '¿Y si estoy soñando?', '¿Y si un genio me engaña siempre?'];
  L.duda = el => banco(el, {
    t: 'Duda de todo lo que puedas', s: { d: 0, q: -1 }, alto: W => W < 480 ? 330 : 380, m: [{ r: 'd', t: 'Hasta dónde dudas', min: 0, max: 3, f: v => DUD[v] }], toca: (s, k) => { s.q = +k; }, al: s => { s.q = -1; },
    pinta: (v, W, H, s) => {
      const h = 56, g = 10, w = Math.min(360, W - 60), x0 = (W - w) / 2, y0 = H - 34; let o = li(12, y0, W - 12, y0, C.ti, 6); // abajo del todo, lo que no cae
      CRE.forEach((t, i) => { const cae = lim(v.d - i, 0, 1), n = 3 - i, col = [C.am, C.na, C.ce, C.k][i], X = x0 + w / 2 + (i < 3 ? cae * (i % 2 ? -1 : 1) * W * .75 : 0), qd = CRE.slice(0, 3).filter((_, j) => j > i && v.d >= j + .5).length, Y = y0 - 3 - h * (n + .5) - g * n + cae * cae * 60 + qd * 0, rot = i < 3 ? cae * (i % 2 ? -50 : 50) : 0; if (cae >= .99 && i < 3) return; const c = `<g transform="translate(${f1(X)},${f1(Y)}) rotate(${f1(rot)})" opacity="${(1 - cae * .6).toFixed(2)}">${re(-w / 2, -h / 2, w, h, 16, col, s.q === i ? { c: C.ti, g: 5 } : {})}${tx(0, 0, t, { f: W < 480 ? 18 : 21, b: 700, c: i === 3 ? C.kt : '#1b1b1f' })}</g>`; o += tac(i, c, t, s.q === i); });
      return o;
    },
    dice: s => ['Todo en pie: así vivimos cada día.', 'De lejos parecía redonda y era cuadrada. Si te han engañado una vez, no son de fiar.', 'En sueños también crees estar junto al fuego. Cae el mundo de fuera.', 'Un ser muy poderoso podría hacer que fallaras hasta al sumar. Caen las matemáticas.'][s.d],
    retos: [
      { q: 'Tira al suelo lo que te dicen los ojos.', ok: s => s.d === 1, si: 'Primer nivel: los sentidos. Descartes no dice que mientan siempre, sino que no sirven como cimiento.', p: 'Sube la duda un punto.' },
      { q: 'Duda hasta de las matemáticas.', ok: s => s.d === 3, si: 'La hipótesis del genio maligno. No cree que exista: la usa para probar hasta dónde aguanta cada idea.', p: 'Llega al último nivel.' },
      { q: '¿Qué ha quedado en pie? Tócalo.', ok: s => s.d === 3 && s.q === 3, si: '«Pienso, luego existo»: para que te engañen tienes que estar ahí. Dudar ya es pensar.', p: 'Mira cuál no se ha caído.' }],
  });

  const MAX = [['Prometer en falso si necesito dinero', 0, 'Nadie cree ya una promesa, así que prometer no sirve de nada. La máxima se destruye sola.'], ['No ayudar a nadie, aunque pueda', 1, 'Un mundo así se puede pensar, pero no puedes quererlo: algún día la ayuda la necesitarás tú.'], ['Ayudar cuando pueda', 2, 'Funciona aunque lo haga todo el mundo. Puedes querer que sea ley.'], ['Pagar lo que debo aunque nadie lo vea', 2, 'Funciona aunque lo haga todo el mundo. Puedes querer que sea ley.']];
  L.maxima = el => banco(el, {
    t: '¿Y si lo hiciera todo el mundo?', s: { m: 0, n: 1 }, alto: W => W < 480 ? 320 : 380, m: [{ o: 'm', t: 'Lo que quieres hacer', v: MAX.map((x, i) => [i, x[0]]) }, { r: 'n', t: 'Cuánta gente lo hace', min: 1, max: 100, f: v => v === 1 ? 'solo tú' : v === 100 ? 'todo el mundo' : v + ' de cada 100' }],
    al: (s, k) => { if (k === 'm') s.n = 1; },
    pinta: (v, W, H, s) => {
      const M = MAX[s.m][1], est = W < 480, nx = est ? 10 : 20, ny = est ? 10 : 5, h = H - 92, cw = (W - 24) / nx, ch = h / ny, r = Math.min(cw, ch) * .27; let o = '';
      for (let i = 0; i < 100; i++) { const k = (i * 37 + 44) % 100, on = k < v.n, x = 12 + cw * (i % nx + .5), y = 8 + ch * (Math.floor(i / nx) + .5), c = on ? (M === 2 ? C.ve : M ? C.na : C.ro) : C.ln; o += ci(x, y - r * .75, r * .62, c) + via(`M${f1(x - r)},${f1(y + r * 1.15)}V${f1(y + r * .75)}A${f1(r)},${f1(r * .8)} 0 0 1 ${f1(x + r)},${f1(y + r * .75)}V${f1(y + r * 1.15)}Z`, { fi: c }); }
      const q = M === 0 ? Math.max(0, 1 - (v.n - 1) / 72) : M === 1 ? 1 - .86 * (v.n - 1) / 99 : .5 + .5 * (v.n - 1) / 99, y = H - 50, w = W - 28; return o + tx(14, y - 12, ['Confianza en las promesas', 'Ayuda que recibirás tú si la necesitas', 'Ayuda que hay para todos', 'Confianza para prestar'][s.m], { a: 'i', f: 15, c: C.t2 }) + re(14, y + 4, w, 24, 12, C.su) + re(14, y + 4, Math.max(24, w * q), 24, 12, q < .25 ? C.ro : q < .6 ? C.am : C.ve);
    },
    dice: s => s.n < 100 ? (s.n === 1 ? 'Solo tú: parece que no pasa nada' : 'Sigue subiendo hasta que sea ley universal') : MAX[s.m][2],
    retos: [
      { q: 'Convierte en ley universal la promesa falsa.', ok: s => s.m === 0 && s.n === 100, si: 'Se contradice: si todos mienten al prometer, ya no existen las promesas. Kant lo llama deber perfecto: no hay excepción.', p: 'Súbelo hasta que lo haga todo el mundo.' },
      { q: 'Encuentra una que se pueda pensar, pero no querer.', ok: s => s.m === 1 && s.n === 100, si: 'Ese mundo no es imposible, pero nadie lo elegiría para vivir en él. Es un deber imperfecto: ayudar.', p: '¿En qué mundo no querrías caer enfermo?' },
      { q: 'Ahora, una que aguante.', ok: s => s.m > 1 && s.n === 100, si: 'Se puede pensar y se puede querer para todos. «Obra solo según una máxima que puedas querer que sea ley universal».', p: 'Quedan dos, y las dos valen.' }],
  });

  /* ================= más de Inglés, Latín y Griego ================= */
  const PAS = [['build', 'is built', 'Se construye: algo habitual.'], ['built', 'was built', 'Se construyó, y ya acabó.'], ['have built', 'has been built', 'Ya está construida.'], ['will build', 'will be built', 'Se construirá.'], ['are building', 'is being built', 'La están construyendo ahora.'], ['must build', 'must be built', 'Hay que construirla.']];
  L.pasiva = el => ruedas(el, {
    t: 'La pasiva copia el tiempo', r: [['Tense', ['present', 'past', 'present perfect', 'future', 'present continuous', 'must']], ['Voice', ['active', 'passive']]], ini: [0, 0],
    sale: (i, j) => ({ f: j ? `The house <b>${PAS[i][1]}</b>.` : `They <b>${PAS[i][0]}</b> the house.`, o: '', d: j ? PAS[i][2] : 'Activa: importa quién lo hace.' }),
    retos: [
      { q: '«La casa se construyó en 1990». Dilo sin decir quién.', v: [1, 1], si: 'Was built. Be va en pasado y built no se mueve.', p: 'Pasado, y con la casa delante.' },
      { q: 'La están construyendo ahora mismo.', v: [4, 1], si: 'Is being built. El -ing se lo queda be: being.', p: 'Busca el presente continuo.' },
      { q: 'Ya la han construido. No importa quién.', v: [2, 1], si: 'Has been built: have, been y participio. En español suele salir con «se» o con «han».', p: 'Un pasado que llega hasta ahora.' }],
  });
  const ESI = [['work', 'worked'], ['worked', 'had worked'], ['will work', 'would work'], ['can work', 'could work']], ESC = [['here', 'there'], ['today', 'that day'], ['tomorrow', 'the next day'], ['yesterday', 'the day before']];
  L.estiloIndirecto = el => ruedas(el, {
    t: 'Cuéntalo tú, un paso atrás', r: [['Ella dijo: «I…', ['work', 'worked', 'will work', 'can work']], ['…»', ['here', 'today', 'tomorrow', 'yesterday']]], ini: [0, 1],
    sale: (i, j) => { const no = i === 1 ? j === 2 : j === 3; return { f: no ? 'Ella no pudo decir eso' : `She said she <b>${ESI[i][1]}</b> <b>${ESC[j][1]}</b>.`, o: `“I ${ESI[i][0]} ${ESC[j][0]}.”`, d: no ? 'El verbo y el día se contradicen.' : `${ESI[i][0]} pasa a ${ESI[i][1]}; ${ESC[j][0]}, a ${ESC[j][1]}.`, no }; },
    retos: [
      { q: 'Te cuentan: «She said she would work the next day». ¿Qué dijo ella?', v: [2, 2], si: '“I will work tomorrow.” Will retrocede a would, y tomorrow, a the next day.', p: 'Would viene de…' },
      { q: '«She said she had worked the day before». ¿Qué dijo?', v: [1, 3], si: '“I worked yesterday.” El pasado simple retrocede a past perfect.', p: 'The day before era, para ella, ayer.' },
      { q: '«She said she could work there». ¿Qué dijo?', v: [3, 0], si: '“I can work here.” También se mueve el lugar: tú ya no estás allí.', p: 'Could viene de…' }],
  });
  const RA = [['bio', 'βίος', 'la vida'], ['foto', 'φῶς', 'la luz'], ['cardio', 'καρδία', 'el corazón'], ['tele', 'τῆλε', 'lejos'], ['micro', 'μικρός', 'lo pequeño'], ['demo', 'δῆμος', 'el pueblo']], RB = [['logía', 'λόγος', 'estudio de'], ['grafía', 'γράφω', 'escribir o describir'], ['scopio', 'σκοπέω', 'mirar'], ['cracia', 'κράτος', 'poder de'], ['patía', 'πάθος', 'sentir o sufrir'], ['fonía', 'φωνή', 'sonido de']];
  const RV = { '00': 'El estudio de la vida.', '01': 'La vida de alguien, escrita.', 11: 'Escribir con luz.', 20: 'El estudio del corazón.', 21: 'El trazado de los latidos del corazón.', 24: 'Una enfermedad del corazón.', 31: 'Escribir a distancia.', 32: 'Aparato para mirar lo que está lejos.', 34: 'Sentir a distancia lo que piensa otro.', 35: 'Hablar a distancia.', 42: 'Aparato para mirar lo pequeño.', 51: 'La descripción de la población, con números.', 53: 'El poder del pueblo.' };
  L.raicesGriegas = el => ruedas(el, {
    t: 'Dos piezas griegas, una palabra', r: [['Primera pieza', RA.map(x => x[0] + '-')], ['Segunda pieza', RB.map(x => '-' + x[0])]], ini: [1, 1],
    sale: (i, j) => { const d = RV['' + i + j]; return { f: `<b>${RA[i][0]}</b>${RB[j][0]}`, o: `${RA[i][1]}, ${RA[i][2]}; ${RB[j][1]}, ${RB[j][2].replace(/ de$/, '')}`, d: d || 'No es una palabra corriente, aunque ya sabrías entenderla.', no: !d }; },
    retos: [
      { q: 'Monta la palabra que quiere decir «el poder del pueblo».', v: [5, 3], si: 'Democracia: δῆμος, pueblo, y κράτος, poder.', p: 'Busca la pieza que significa pueblo.' },
      { q: 'Un aparato para mirar lo pequeño.', v: [4, 2], si: 'Microscopio. Cambia solo la primera pieza y mirarás lo que está lejos.', p: 'Mirar es σκοπέω.' },
      { q: 'Con πάθος, algo que no sea una enfermedad.', v: [3, 4], si: 'Telepatía: sentir a distancia. Πάθος es lo que uno siente o sufre; por eso cardiopatía sí es una enfermedad.', p: 'Prueba la misma segunda pieza con otras primeras.' }],
  });
  const FO = [['cae la -m', f => /m$/.test(f) && f.slice(0, -1)], ['-u final da -o', f => /u$/.test(f) && f.slice(0, -1) + 'o'], ['-ct- da -ch-', f => /ct/.test(f) && f.replace('ct', 'ch')], ['o tónica da ue', f => /^ro/.test(f) && f.replace('o', 'ue')], ['-t- entre vocales da -d-', f => /[aeiou]t[aeiou]/.test(f) && f.replace('t', 'd')], ['-li- ante vocal da j', f => /li[aeiou]/.test(f) && f.replace('li', 'j')], ['f- inicial da h-', f => /^f/.test(f) && 'h' + f.slice(1)]], FW = [['noctem', 'noche'], ['rotam', 'rueda'], ['filium', 'hijo']];
  const fono = s => s.h.reduce((f, i) => FO[i][1](f) || f, FW[s.w][0]);
  L.fonetica = el => banco(el, {
    t: 'Dos mil años en cuatro pasos', s: { w: 0, h: [], no: -1 }, seco: ['w'], alto: W => W < 480 ? 290 : 380, m: [...FO.map(([t], i) => ({ b: t, f: s => { const f = fono(s); if (f === FW[s.w][1]) return; if (FO[i][1](f)) { s.h = [...s.h, i]; s.no = -1; } else s.no = i; } })), { b: 'Empezar otra vez', f: s => { s.h = []; s.no = -1; } }],
    pinta: (v, W, H, s) => { const F = [FW[s.w][0]]; s.h.forEach(i => F.push(FO[i][1](F[F.length - 1]) || F[F.length - 1])); const n = F.length, h = Math.min(70, (H - 12) / 5), y0 = 6 + h / 2, fin = F[n - 1] === FW[s.w][1], x = W < 480 ? 92 : W * .32; return F.map((t, i) => { const y = y0 + i * h, u = i === n - 1; return (i ? li(x, y - h + 21, x, y - 21, C.ln, 3) + tx(x + 74, y, FO[s.h[i - 1]][0], { a: 'i', f: W < 480 ? 15 : 17, c: C.t2 }) : tx(x + 74, y, W < 330 ? 'en latín' : 'así se decía en latín', { a: 'i', f: W < 480 ? 15 : 17, c: C.t2 })) + re(x - 62, y - 21, 124, 42, 12, u ? fin ? C.ve : C.k : C.su) + tx(x, y, t, { f: 23, b: 800, c: u ? fin ? '#ffffff' : C.kt : C.ti }); }).join(''); },
    dice: s => s.no >= 0 ? `En «${fono(s)}» esa regla no tiene dónde actuar` : fono(s) === FW[s.w][1] ? 'Ya es castellano' : 'Elige la regla que se puede aplicar', pie: 'El orden de los cambios está simplificado.',
    retos: [
      { q: 'Lleva «noctem» hasta «noche».', pon: s => { s.w = 0; s.h = []; s.no = -1; }, ok: s => s.w === 0 && fono(s) === 'noche', si: 'Dos pasos: cae la -m del acusativo y -ct- da -ch-. Igual que lactem, leche.', p: 'Lo primero que se pierde es la -m del final.' },
      { q: 'Ahora, «rotam» hasta «rueda».', pon: s => { s.w = 1; s.h = []; s.no = -1; }, ok: s => s.w === 1 && fono(s) === 'rueda', si: 'La o breve y tónica se rompe en ue, y la t entre vocales se ablanda en d.', p: 'Son tres reglas. Fíjate en la o y en la t.' },
      { q: '«Filium» tiene que acabar en «hijo».', pon: s => { s.w = 2; s.h = []; s.no = -1; }, ok: s => s.w === 2 && fono(s) === 'hijo', si: 'Cuatro cambios: -m, -u, -li- y f-. En «filial», que entró más tarde por los libros, no pasó ninguno de los dos últimos.', p: 'Son cuatro, y casi da igual el orden.' }],
  });

  /* ================= más de Lengua ================= */
  const FB = [['igual', 'igualdad', 'igualar'], ['triste', 'tristeza', 'tristecer'], ['útil', 'utilidad', 'utilizar'], ['noble', 'nobleza', 'noblecer']], FP = ['', 'des', 'in', 'en'], FSI = 'igual igualdad igualar desigual desigualdad desigualar triste tristeza entristecer útil utilidad utilizar inútil inutilidad inutilizar noble nobleza ennoblecer innoble'.split(' '), fab = (p, r, s) => FP[p] + FB[r][s];
  L.fabrica = el => ruedas(el, {
    t: 'Fabrica palabras', r: [['Prefijo', ['ninguno', 'des-', 'in-', 'en-']], ['Raíz', ['igual', 'triste', 'útil', 'noble']], ['Sufijo', ['ninguno', 'de nombre', 'de verbo']]], ini: [0, 1, 0],
    sale: (p, r, s) => { const w = fab(p, r, s), si = FSI.includes(w), q = ['Adjetivo', 'Sustantivo', 'Verbo'][s]; return { f: (p ? `<b>${FP[p]}</b>` : '') + FB[r][s], o: si ? q : 'No se usa', d: !si ? 'Quita o cambia una pieza.' : !p && !s ? 'Palabra simple: sin prefijo ni sufijo.' : p === 3 ? `Parasintética: hoy nadie dice «${FB[r][2]}» ni «en${FB[r][0]}».` : 'Derivada: se puede quitar una pieza y queda otra palabra.', no: !si }; },
    retos: [
      { q: 'Convierte «triste» en un verbo.', v: [3, 1, 2], si: 'Entristecer. El prefijo y el sufijo han entrado a la vez: si quitas uno, no queda nada. Es parasintética.', p: 'Con el sufijo solo no basta.' },
      { q: 'Haz un sustantivo con prefijo y sufijo que no sea parasintético.', ok: (p, r, s) => p > 0 && s === 1 && FSI.includes(fab(p, r, s)), si: 'Derivada: quitas el prefijo y sigue habiendo una palabra. Esa es la prueba que se pide en el examen.', p: 'Busca uno que, sin el prefijo, siga existiendo.' },
      { q: 'Dejar algo de forma que ya no sirva. Encuentra el verbo.', v: [2, 2, 2], si: 'Inutilizar: in-, útil, -izar. La tilde de «útil» se pierde porque el golpe de voz se ha ido al final.', p: 'Lo que no sirve no es…' }],
  });
  const GI = ['Además', 'Sin embargo', 'Por tanto'], GF = ['es caro', 'me encanta', 'voy a buscar otro'], GD = { '00': 'Suma: otra pega más.', 10: 'Se opone: siendo pequeño, el precio te sorprende.', 11: 'Se opone: a pesar de todo, te gusta.', 22: 'Consecuencia: lo primero es la causa.' };
  L.giro = el => ruedas(el, {
    t: 'Cambia el conector y cambia el sentido', r: [['Conector', GI], ['Segunda idea', GF]], ini: [2, 1], sale: (i, j) => { const d = GD['' + i + j]; return { f: `El piso es pequeño. <b>${GI[i]}</b>, ${GF[j]}.`, o: '', d: d || 'Chirría: el conector anuncia una cosa y la frase dice otra.', no: !d }; },
    retos: [
      { q: 'Quieres convencer a alguien de que no lo alquile. Suma dos pegas.', v: [0, 0], si: 'Además: las dos ideas empujan hacia el mismo lado.', p: 'Un conector de adición.' },
      { q: 'Con las mismas dos ideas, di que el precio te sorprende.', v: [1, 0], si: 'Los hechos no han cambiado; el conector, sí. Ahora se entiende que un piso pequeño debería ser barato.', p: 'No cambies la segunda idea.' },
      { q: 'Ahora saca una consecuencia.', v: [2, 2], si: 'Por tanto: lo primero es la causa y lo segundo, el resultado. Señalar esto en un comentario es hablar de cohesión.', p: '¿Qué harías si el piso es pequeño?' }],
  });

  /* ================= más de Historia ================= */
  const CONS = [[1812, 'Cádiz', 'n', 'c', 'h', 'Soberanía nacional; solo se admite la religión católica; votan los hombres, de forma indirecta; una cámara.'], [1834, 'Estatuto Real', 'r', '', 'd', 'La concede la Corona; no habla de religión; votan muy pocos; dos cámaras.'], [1837, 'progresista', 'n', 'c', 'd', 'Soberanía nacional; el Estado paga el culto católico; votan los hombres con cierto dinero; dos cámaras.'], [1845, 'moderada', 'c', 'c', 'd', 'La Corona y las Cortes comparten la soberanía; religión católica; votan aún menos; dos cámaras.'], [1869, 'del Sexenio', 'n', 'l', 'h', 'Soberanía nacional; libertad de cultos; votan todos los hombres; dos cámaras.'], [1876, 'Restauración', 'c', 'c', 'd', 'El rey y las Cortes; religión católica, y las demás solo en privado; el voto lo fija la ley: con dinero al principio, todos los hombres desde 1890; dos cámaras.'], [1931, 'República', 'n', 'l', 'm', 'El poder viene del pueblo; Estado sin religión oficial; votan hombres y mujeres; una cámara.'], [1978, 'la actual', 'n', 'l', 'm', 'Soberanía nacional; ninguna religión oficial; votan hombres y mujeres; dos cámaras.']], cumple = s => CONS.filter(c => (s.p === 'x' || c[2] === s.p) && (s.r === 'x' || c[3] === s.r) && (s.v === 'x' || c[4] === s.v)), quedan = (s, ...a) => cumple(s).map(c => c[0]).join() === a.join();
  L.constituciones = el => banco(el, {
    t: 'Ocho textos y tres preguntas', s: { p: 'x', r: 'x', v: 'x', q: 1812 }, alto: W => W < 480 ? 300 : 330, m: [{ o: 'p', t: 'El poder es', v: [['x', 'Da igual'], ['n', 'De la nación'], ['c', 'Compartido con el rey'], ['r', 'Del rey']] }, { o: 'r', t: 'Religión', v: [['x', 'Da igual'], ['c', 'Católica'], ['l', 'Libertad de cultos']] }, { o: 'v', t: 'Votan', v: [['x', 'Da igual'], ['d', 'Hombres con dinero'], ['h', 'Todos los hombres'], ['m', 'Hombres y mujeres']] }],
    toca: (s, k) => { s.q = +k; },
    pinta: (v, W, H, s) => { const n = W < 480 ? 2 : 4, f = 8 / n, w = (W - 24) / n, h = (H - 20) / f, si = cumple(s); return CONS.map((c, i) => { const x = 12 + (i % n) * w, y = 10 + Math.floor(i / n) * h, on = si.includes(c); return tac(c[0], re(x + 4, y + 4, w - 8, h - 8, 14, on ? C.k : C.su, s.q === c[0] ? { c: C.ti, g: 4 } : {}) + tx(x + w / 2, y + h / 2 - 11, c[0], { f: W < 480 ? 24 : 32, b: 800, c: on ? C.kt : C.t2 }) + tx(x + w / 2, y + h / 2 + 16, c[1], { f: 15, c: on ? C.kt : C.t2 }), `${c[0]}, ${c[1]}`, s.q === c[0]); }).join(''); },
    dice: s => `<b>${s.q}.</b> ${CONS.find(c => c[0] === s.q)[5]}`, pie: 'Se encienden las que cumplen lo que pides. Toca una para ver qué dice.',
    retos: [
      { q: 'Deja encendidas solo las dos en las que el rey comparte el poder.', ok: s => quedan(s, 1845, 1876), si: '1845 y 1876: las de los moderados y los conservadores. Compartir la soberanía es su marca.', p: 'La primera pregunta basta.' },
      { q: 'Busca la primera con libertad de cultos en la que votan todos los hombres.', pon: s => { s.p = s.r = s.v = 'x'; }, ok: s => quedan(s, 1869), si: 'La de 1869, tras la revolución que echó a Isabel II. Se la considera la primera democrática.', p: 'Combina la religión y el voto.' },
      { q: 'Ahora, que quede sola la de Cádiz.', pon: s => { s.p = s.r = s.v = 'x'; }, ok: s => quedan(s, 1812), si: 'Muy avanzada en el poder y en el voto, y a la vez con una sola religión. Esa mezcla se pregunta mucho.', p: 'Votan todos los hombres, pero…' }],
  });
  const hondt = s => { const P = [s.a, s.b, s.c], Q = []; P.forEach((x, i) => { for (let d = 1; d <= 8; d++) Q.push([x / d, i, d]); }); Q.sort((x, y) => y[0] - x[0] || P[y[1]] - P[x[1]]); const G = Q.slice(0, s.n), e = [0, 0, 0]; G.forEach(g => { e[g[1]]++; }); return { G, e }; };
  L.escanos = el => banco(el, {
    t: 'De los votos a los escaños', s: { a: 45, b: 35, c: 20, n: 5 }, alto: W => W < 480 ? 330 : 430, m: [{ r: 'n', t: 'Escaños de la provincia', min: 2, max: 8 }, { r: 'a', t: 'Votos del partido A', min: 5, max: 60, f: v => v + ' 000' }, { r: 'b', t: 'Votos del partido B', min: 5, max: 60, f: v => v + ' 000' }, { r: 'c', t: 'Votos del partido C', min: 5, max: 60, f: v => v + ' 000' }],
    pinta: (v, W, H, s) => { const { G, e } = hondt(s), K = [C.az, C.ro, C.ve], l = W < 480 ? 58 : 76, w = (W - l - 12) / 3, y0 = 56, h = (H - y0 - 14) / 5; let o = ''; [s.a, s.b, s.c].forEach((p, i) => { const x = l + i * w; o += ci(x + w / 2 - 30, 26, 9, K[i]) + tx(x + w / 2 + 10, 26, 'ABC'[i] + ': ' + e[i], { f: 23, b: 800 }); for (let d = 1; d <= 5; d++) { const k = G.findIndex(g => g[1] === i && g[2] === d), y = y0 + (d - 1) * h; o += re(x + 3, y + 3, w - 6, h - 6, 9, k >= 0 ? K[i] : C.su) + tx(x + w / 2, y + h / 2, es(p / d, 1), { f: 18, b: k >= 0 ? 800 : 600, c: k >= 0 ? '#ffffff' : C.t2 }); } }); for (let d = 1; d <= 5; d++) o += tx(l - 10, y0 + (d - .5) * h, d === 1 ? 'votos' : '÷ ' + d, { a: 'd', f: 15, c: C.t2 }); return o; },
    dice: s => { const { e } = hondt(s), t = s.a + s.b + s.c; return ['a', 'b', 'c'].map((k, i) => `${'ABC'[i]}: ${es(s[k] / t * 100, 0)} % de los votos, ${es(e[i] / s.n * 100, 0)} % de los escaños`).join('<br>'); }, pie: `Ley D’Hondt: se divide entre 1, 2, 3… y se llevan escaño los números mayores. En miles de votos.`,
    retos: [
      { q: 'Haz que A tenga más de la mitad de los escaños sin llegar a la mitad de los votos.', ok: s => s.a / (s.a + s.b + s.c) < .5 && hondt(s).e[0] > s.n / 2, si: 'Con pocos escaños por provincia, el primero sale ganando. Pasa en las provincias menos pobladas.', p: 'No toques los votos. Prueba con menos escaños.' },
      { q: 'Con 3 escaños, C se queda fuera. ¿Cuántos votos necesita para entrar?', pon: s => { s.a = 45; s.b = 35; s.c = 20; s.n = 3; }, ok: s => s.n === 3 && s.a === 45 && s.b === 35 && hondt(s).e[2] > 0, si: 'Tiene que pasar de 22 500, que es la mitad de A. Lo que decide es el último número que se lleva escaño.', p: 'Fíjate en el número coloreado más pequeño.' },
      { q: 'Devuélvele sus 20 000 y dale un escaño sin tocar los votos.', pon: s => { s.a = 45; s.b = 35; s.c = 20; s.n = 3; }, ok: s => s.a === 45 && s.b === 35 && s.c === 20 && hondt(s).e[2] > 0, si: 'Con cuatro escaños ya entra. Cuantos más se reparten, más se parece el resultado a los votos.', p: 'Cambia el tamaño de la provincia.' }],
  });

  /* ================= más de Filosofía ================= */
  const JU = { bien: ['Cobardía', 'Valor', 'Temeridad', .66], poco: ['Cobardía', 'Valor', 'Temeridad', .32], din: ['Avaricia', 'Generosidad', 'Derroche', .5] }, dista = s => s.x / 100 - JU[s.c][3];
  L.justo = el => banco(el, {
    t: 'La virtud está en lo alto', s: { c: 'bien', x: 12 }, alto: W => W < 480 ? 300 : 390, m: [{ r: 'x', t: 'Cuánto te arriesgas, o cuánto das', min: 0, max: 100, p: 2, f: v => v < 25 ? 'casi nada' : v < 45 ? 'poco' : v < 60 ? 'algo' : v < 80 ? 'bastante' : 'todo' }, { o: 'c', t: 'Situación', v: [['bien', 'Alguien se ahoga y nadas muy bien'], ['poco', 'Alguien se ahoga y apenas sabes nadar'], ['din', 'Un amigo te pide dinero']] }],
    pinta: (v, W, H, s) => { const m = JU[s.c][3], X = x => 24 + x * (W - 48), g = x => Math.exp(-(((x - m) / .2) ** 2)), Y = x => H - 62 - g(x) * (H - 178), x = v.x / 100, P = Array.from({ length: 81 }, (_, i) => [X(i / 80), Y(i / 80)]), d = Math.abs(dista(s)) <= .06, J = JU[s.c]; return poli([[X(0), H - 40], ...P, [X(1), H - 40]], { fi: C.k, op: .22 }) + poli(P, { abre: 1, c: C.k, g: 6 }) + ci(X(x), Y(x) - 21, 18, d ? C.am : C.ro, { c: C.ti, g: 4 }) + (d ? [-50, 0, 50].map(a => { const r = a * Math.PI / 180; return li(X(x) + 30 * Math.sin(r), Y(x) - 21 - 30 * Math.cos(r), X(x) + 42 * Math.sin(r), Y(x) - 21 - 42 * Math.cos(r), C.am, 6); }).join('') : '') + tx(X(0) - 8, H - 18, J[0], { a: 'i', f: 17, b: 700 }) + tx(X(1) + 8, H - 18, J[2], { a: 'd', f: 17, b: 700 }) + (d ? tx(lim(X(x), 80, W - 80), 22, J[1], { f: 24, b: 800 }) : ''); },
    dice: s => { const d = dista(s), J = JU[s.c]; return Math.abs(d) <= .06 ? `${J[1]}: lo que haría una persona prudente` : d < 0 ? `Te quedas corto: ${J[0].toLowerCase()}` : `Te pasas: ${J[2].toLowerCase()}`; }, pie: 'La cima es una imagen: Aristóteles no da números, y dice que cada caso se juzga aparte.',
    retos: [
      { q: 'Alguien se ahoga y tú nadas muy bien. Busca el valor.', ok: s => s.c === 'bien' && Math.abs(dista(s)) <= .06, si: 'Arriesgarse bastante, no todo. El valor está entre la cobardía y la temeridad.', p: 'Sube hasta la cima, sin pasarte.' },
      { q: 'Ahora apenas sabes nadar. ¿Sigue siendo valor hacer lo mismo?', pon: s => { s.c = 'poco'; s.x = 66; }, ok: s => s.c === 'poco' && Math.abs(dista(s)) <= .06, si: 'No: tirarse sería temeridad. Lo valiente aquí es pedir ayuda o lanzar algo que flote. El término medio depende de quién eres.', p: 'La cima se ha movido.' },
      { q: 'Un amigo te pide dinero. Encuentra la virtud.', pon: s => { s.c = 'din'; s.x = 90; }, ok: s => s.c === 'din' && Math.abs(dista(s)) <= .06, si: 'Generosidad: dar a quien conviene, lo que conviene y cuando conviene. Ni avaricia ni derroche.', p: 'Ni nada ni todo.' }],
  });
  const NEG = [3, 6], CIS = { b: 'Todos los cisnes son blancos', n: 'Los cisnes son blancos, o no lo son', v: 'Ningún cisne es verde' };
  L.cisnes = el => banco(el, {
    t: 'Intenta tumbar una teoría', s: { f: 'b', v: [] }, alto: W => W < 480 ? 330 : 330, m: [{ o: 'f', t: 'La teoría', v: Object.entries(CIS) }, { b: 'Taparlos otra vez', f: s => { s.v = []; } }], toca: (s, k) => { if (!s.v.includes(+k)) s.v = [...s.v, +k]; }, al: (s, k) => { if (k === 'f') s.v = []; },
    pinta: (v, W, H, s) => { const n = W < 480 ? 2 : 4, f = 8 / n, w = W / n, h = H / f, z = Math.min(w / 150, h / 92); return re(0, 0, W, H, 0, C.ce, { op: .3 }) + Array.from({ length: 8 }, (_, i) => { const x = (i % n + .5) * w, y = (Math.floor(i / n) + .5) * h, on = s.v.includes(i), ne = NEG.includes(i), c = on ? ne ? '#26262c' : '#ffffff' : C.l1, k = on ? ne ? '#26262c' : '#1b1b1f' : C.t2; return tac(i, `<g transform="translate(${f1(x)},${f1(y)}) scale(${f1(z * 10) / 10})">${re(-66, -40, 132, 84, 0, 'transparent')}${via('M-26,-6C-34,-16 -32,-34 -22,-35C-12,-36 -10,-27 -16,-22C-20,-17 -14,-8 -4,-6C12,-14 38,-14 50,-24C52,-4 40,20 8,20C-16,20 -30,8 -26,-6Z', { fi: c, c: k, g: 3 })}${on ? via('M-31,-30L-46,-25L-32,-23Z', { fi: ne ? '#ff5a36' : '#ff8a1f' }) + ci(-24, -29, 2.4, ne ? '#ffffff' : '#1b1b1f') : tx(8, 4, '?', { f: 24, b: 800, c: C.t2 })}${li(-52, 27, 58, 27, C.az, 4, { op: .5 })}${li(-30, 35, 34, 35, C.az, 4, { op: .5 })}</g>`, on ? ne ? 'Cisne negro' : 'Cisne blanco' : `Cisne ${i + 1}, sin mirar`, on); }).join(''); },
    dice: s => { const n = s.v.length, x = s.v.some(i => NEG.includes(i)); return s.f === 'n' ? 'Mires lo que mires, la frase se salva: no dice nada' : s.f === 'b' && x ? 'Refutada. Bastó uno' : n ? `Resiste: ${n} de 8 mirados` : 'Toca un cisne para mirarlo'; }, pie: 'Popper: una teoría científica dice qué tendría que pasar para que fuera falsa.',
    retos: [
      { q: 'Mira cisnes hasta tumbar la teoría.', pon: s => { s.f = 'b'; s.v = []; }, ok: s => s.f === 'b' && s.v.some(i => NEG.includes(i)), si: 'Mil cisnes blancos no la demuestran; uno negro la tumba. Eso es la falsación.', p: 'Ve tocándolos.' },
      { q: 'Elige una teoría que ningún cisne pueda tumbar.', pon: s => { s.f = 'b'; s.v = []; }, ok: s => s.f === 'n', si: 'No se puede tumbar porque vale para cualquier mundo. Para Popper no es una virtud: no es ciencia.', p: 'Busca la que siempre acierta.' },
      { q: 'Ahora elige una que se arriesgue, y que aguante los ocho cisnes.', pon: s => { s.f = 'n'; s.v = []; }, ok: s => s.f === 'v' && s.v.length === 8, si: 'Ha resistido, pero no está demostrada: el siguiente cisne podría ser verde. Popper lo llama estar corroborada.', p: 'La de los blancos ya sabes cómo acaba.' }],
  });
})();
