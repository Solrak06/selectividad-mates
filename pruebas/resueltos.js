/* RESUELTO(materia, id): en la página de un problema ya abierta, contesta con las respuestas buenas, mira si se aceptan, abre la solución y la recorre paso a paso midiendo cada dibujo donde se ve de verdad.
   Devuelve { F: [[qué falla, detalle]], pasos }. La lanza pruebas/resueltos.mjs; usa REVISA (paginas.js) y MIDE_ESC (audita.js). */
window.RESUELTO = async (m, id) => {
  const F = [], no = (q, d = '') => { if (F.length < 40) F.push([q, String(d).slice(0, 90)]); }, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], pausa = t => new Promise(r => setTimeout(r, t)), k = `${m}:${id}`;
  const mide = (el, donde) => { const c = el.closest('.esc-mal') || $('.esc-mal', el); if (c) return no('dibujo roto', donde); const f = $('.lz', el); const z = f && /scale\(([\d.]+)/.exec(f.style.transform); MIDE_ESC(el, (p, q, t) => /^[+−-] × ([+−-]|[\d,]+ V)$/.test(t) || no('dibujo ' + q.replace(/ [\d.]+$/, ''), `${donde}: ${t} (${q})`), 0, z ? +z[1] : 1); };
  const pagina = donde => REVISA().forEach(([q, t, w]) => /^[A-Z]{15,}$/.test(t) || no('página ' + q, `${donde}: ${t} ${w}`));
  await document.fonts.ready; await pausa(60); pagina('pregunta'); $$('.rp-d .esc-d').forEach(e => mide(e, 'enunciado'));
  for (const i of $$('.enu-p img,.rp img')) { try { await i.decode(); } catch (e) { no('imagen que no carga', i.getAttribute('src')); } }
  // las respuestas buenas tienen que darse por buenas
  const A = PREG.partes(k), H = $('.rp-h'), li = i => $(`li[data-i="${i}"]`, H), van = [];
  A.forEach(a => { const l = li(a.i); if (!l) return no('falta la hoja de un apartado', a.n);
    if (a.V) { a.V.forEach((v, j) => { const z = $(`[data-j="${j}"]`, l), t = RES.buena(v), T = t.split(' ; '); if (v.m) $$('input', z).forEach((x, i) => { x.value = T[i]; }); else z.value = t; }); van.push(a); }
    else if (a.cor) { a.cor.forEach((c, j) => { const z = $(`[data-j="${j}"]`, l); if (c.o) { const b = $$('button', z).find(b => b.innerHTML === c.v[0]); if (b) b.click(); else no('falta el botón bueno', c.v[0]); } else $('input', z).value = c.v[0].replace(/^~/, ''); }); van.push(a); }
    else if (a.rub) { const t = $('textarea', l); if (!t && !$('.rp-pa', l)) no('falta dónde escribir', a.n); } });
  const B = $$('.btn', H).find(b => /Comprobar/.test(b.textContent)); if (van.length) { if (!B) no('sin botón de comprobar'); else { B.click(); await pausa(30); van.forEach(a => { if (!li(a.i).classList.contains('bien')) no('respuesta buena no aceptada', `${a.n} ${$('.dice', li(a.i)).textContent}`); }); } }
  // la solución, paso a paso
  let pasos = 0; if (!$('.sol-p .modo')) { const v = $('[data-sol]', H); if (v) v.click(); else no('sin «Ver la solución»'); }
  for (let i = 0; i < 400 && !$('.sol-p .modo'); i++) await pausa(20); const P = $('.sol-p'); if (!P || !$('.modo', P)) { no('la solución no se abre'); return { F, pasos }; } await pausa(40);
  const si = $('.man [data-si]', P); let antes = -1; for (let n = 0; n < 60; n++) { const c = $$('.pasos-s>li:not(.rueda)', P).length; if (c === antes) break; antes = c; pasos++; const e = $('.fig .esc-d', P); if (e) mide(e, 'paso ' + n); if (si) si.click(); await pausa(12); }
  pagina('solución'); const en = $('[data-mo=todo]', P); if (en) { en.click(); await pausa(60); $$('.dib-ap .esc-d', P).forEach((e, i) => mide(e, 'entera ' + i)); const e = $('.fig .esc-d', P); if (e) mide(e, 'entera'); pagina('entera'); }
  if ($('.katex-error')) no('fórmula que no se pinta', $('.katex-error').textContent); return { F, pasos };
};
/* FINALES(id): qué dibujos de la solución se quedan sin llegar a su último paso, porque el texto no los mueve hasta allí ni quedan renglones que los terminen (js/solucion.js, «reparte»). */
window.FINALES = async (m, id) => {
  const e = EXPL[`${m}:${id}`], o = []; if (!e || !e.esc) return o; const u = {}; e.apartados.forEach(a => { const d = a.esc || e.esc, q = u[d] = u[d] || { mx: 0, sigue: 0, ya: 0 }, n = a.pasos.length + (a.resultado ? 1 : 0), i = (a.en || []).findLastIndex(x => x !== undefined); if (i >= 0) { q.mx = Math.max(q.mx, ...a.en.filter(x => x !== undefined)); q.sigue = n - 1 - i; q.ya = 1; } else if (!q.ya) q.sigue += n; });
  const c = document.createElement('div'); c.className = 'esc-d'; c.style.cssText = 'position:fixed;left:0;top:0;width:366px;height:300px;visibility:hidden'; document.body.append(c);
  for (const d in u) { c.innerHTML = ''; const z = ESC.monta(c, d, m), K = z.K; z.quita(); if (K - 1 > u[d].mx && !u[d].sigue) o.push(`${d.slice(0, 40)}… (${u[d].mx} de ${K - 1})`); } c.remove(); return o;
};
