/* Exámenes de todas las comunidades: lee los nombres de archivo de FiQuiPedia y los agrupa por convocatoria.
   Los PDF no están en esta web: cada enlace lleva al original. Prueba: node pruebas/examenes.mjs */
(function (raiz) {
  'use strict';
  const BASE = 'https://gitlab.com/fiquipedia/drive.fiquipedia/-/raw/main/PAUxComunidades/', WEB = 'https://www.examenesdepau.com/examenes/';
  const CONV = [['mo', 'Modelo', 0], ['ord', 'Ordinaria', 1], ['ext', 'Extraordinaria', 2]];
  const sin = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function lee(archivo) {
    const n = sin(archivo.split('/').pop()).replace(/\.(pdf|jpe?g|png|docx?|odt|zip)$/, ''), a = n.match(/(19[7-9]\d|20[0-3]\d)/); if (!a) return null;
    const p = n.split(/[-_ .]+/), t = r => p.some(x => r.test(x)); const y = +a[1];
    if (/reunion|acta|informe|estadistic|presentacion|convocatoria-|calendario|resultados/.test(n)) return null;
    const mes = (n.match(/^\d{4}-(0[1-9]|1[0-2])(?!\d)/) || [])[1];
    const conv = t(/^(mo|mod|modelo\w{0,2}|model|muestra|cero|piloto)$/) ? 0 : t(/^(ext|extra|extraordinaria|sep|sept|septiembre|jul|julio)$/) || mes === '09' || mes === '07' ? 2 : t(/^(ord|ordinaria|jun|junio)$/) || mes === '06' ? 1 : 3;
    const v = []; const co = n.match(/coin?c?[a-z]*(\d)?/); if (t(/^coin?c?/)) v.push('coincidente' + (co && co[1] ? ' ' + co[1] : '')); const rs = p.find(x => /^reserva/.test(x)); if (rs) v.push('reserva' + (rs.match(/\d|[a-z]$/) && rs !== 'reserva' ? ' ' + rs.slice(7).toUpperCase() : '')); if (t(/^suplente/)) v.push('suplente'); if (t(/^titular/)) v.push('titular'); if (t(/^fg$/)) v.push('fase general'); if (t(/^fe$/)) v.push('fase específica'); if (t(/^incidencias?/)) v.push('incidencias'); const o = n.match(/opcion-?([ab])\b/); if (o) v.push('opción ' + o[1].toUpperCase());
    const xl = p.map(x => (x.match(/^exam([a-f])$/) || [])[1]).find(Boolean); if (xl) v.push('examen ' + xl.toUpperCase());
    const ex = t(/^(exam|examen|enunciado|enun)/), so = t(/^(soluc|sol|solucion|soluciones|resuelto)/), cr = t(/^(crit|criterio)/), cou = t(/^cou$/), or = t(/^(orient|guia|estructura|contenido|matriz|programa|temario|informacion|instruccion)/);
    const tipo = or && !ex && !so ? 'Orientaciones' : ex && so ? 'Enunciado con solución' : so && cr ? 'Solución y criterios' : so ? 'Solución' : ex && cr ? 'Enunciado y criterios' : cr ? 'Criterios' : 'Enunciado';
    const nom = conv < 3 ? CONV[conv][1] : v.length ? '' : cou ? 'COU' : tipo === 'Orientaciones' || (cr && !ex && !so) ? 'Sobre la prueba' : 'Examen';
    return { y, conv, nom, var: v.join(', '), tipo };
  }
  const ORD = ['Enunciado', 'Enunciado con solución', 'Enunciado y criterios', 'Solución', 'Solución y criterios', 'Criterios', 'Orientaciones'];
  // [{y, convs:[{n:'Ordinaria', v:'coincidente', l:[{t:'Enunciado', u:'https…'}]}]}] de más nuevo a más viejo
  function lista(reg) {
    if (!reg) return []; const A = {};
    for (const f of reg.f) { const e = lee(f); if (!e) continue; const k = `${e.conv}|${e.nom}|${e.var}`, g = (A[e.y] = A[e.y] || {}), u = BASE + (f[0] === '/' ? f.slice(1).split('/').map(encodeURIComponent).join('/') : reg.d + '/' + encodeURIComponent(f)); (g[k] = g[k] || { o: e.conv + (e.var ? .5 : 0) + (e.nom === 'Sobre la prueba' ? 1 : 0), n: e.nom || e.var[0].toUpperCase() + e.var.slice(1), v: e.nom ? e.var : '', l: [] }).l.push({ t: e.tipo, u }); }
    return Object.keys(A).sort((a, b) => b - a).map(y => ({ y: +y, convs: Object.values(A[y]).sort((a, b) => a.o - b.o || a.v.localeCompare(b.v)).map(c => { c.l.sort((a, b) => ORD.indexOf(a.t) - ORD.indexOf(b.t)); const n = {}; c.l.forEach(x => { n[x.t] = (n[x.t] || 0) + 1; if (n[x.t] > 1) x.t += ' ' + n[x.t]; }); return c; }) }));
  }
  const web = (ccaa, slug) => `${WEB}${ccaa}/${slug}/`;
  const API = { lee, lista, web, BASE }; if (typeof module !== 'undefined' && module.exports) module.exports = API; else raiz.EXAM = API;
})(typeof window !== 'undefined' ? window : globalThis);
