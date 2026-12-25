/* Exámenes de todas las comunidades. data/examenes/<materia>.js trae, por comunidad, los enlaces oficiales (c), los nombres de archivo de
   FiQuiPedia (q) y las fichas de examenesdepau.com (e); aquí se juntan por año y convocatoria, sin repetir el mismo documento.
   Casi todos se leen del sitio que los publica. Los que ya no tienen sitio propio, o solo están dentro de un paquete enorme, van copiados en
   data/pdf/<comunidad>/ y su dirección empieza por «data/». Prueba: node pruebas/examenes.mjs */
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
  /* ---------- las tres fuentes juntas ---------- */
  const año = n => n >= 90 ? 1900 + n : 2000 + n, FICHA = 'examenesdepau.com', FIQ = 'FiQuiPedia', ORDEN = ['Examen', 'Examen y criterios', 'Examen y corrección', 'Guía y modelo', 'Con solución', 'Soluciones', 'Corrección', 'Criterios', 'Orientaciones', 'Audio'];
  const PRUEBA = { andalucia: 'pevau', aragon: 'evau', madrid: 'evau', navarra: 'evau', 'castilla-la-mancha': 'evau', catalunya: 'pau', 'comunidad-valenciana': 'pau', galicia: 'abau', baleares: 'pbau', 'pais-vasco': 'eau' };
  const VIEJA = { economia: 'Economía de la Empresa', 'tecnologia-industrial': 'Tecnología Industrial', electrotecnia: 'Electrotecnia', mecanica: 'Mecánica', 'ciencias-de-la-tierra': 'Ciencias de la Tierra', 'cultura-audiovisual': 'Cultura Audiovisual', imagen: 'Imagen', arte: 'Fundamentos del Arte', anatomia: 'Anatomía Aplicada', 'literatura-universal': 'Literatura Universal', 'lenguaje-musical': 'Lenguaje y Práctica Musical', 'literatura-catalana': 'Literatura Catalana', 'literatura-castellana': 'Literatura Castellana' };
  const ficha = (cc, s, y, c, id) => `https://www.examenesdepau.com/examen/${cc}-${s}-${y < 2010 ? 'selectividad' : y < 2017 ? 'pau' : PRUEBA[cc] || 'ebau'}-${y}-${c === 'o' ? 'ordinaria' : 'extraordinaria'}/${id}/`;
  const datos = id => (raiz.EXA || {})[id], hay = id => { const R = datos(id); return R ? [...new Set([...Object.keys(R.c), ...Object.keys(R.e), ...Object.keys(R.q || {})])] : []; };
  const NOMBRE = ['Modelo', 'Ordinaria', 'Extraordinaria', 'Todo el año'];
  /* de('historia', 'madrid') → { años: [{ y, convs: [{ n: 'Ordinaria', v: 'martes', m: 'nombre antiguo de la materia', l: [{ t: 'Examen', u, f: 'fuente' }] }] }], fuentes: [[nombre, web]], total } */
  function de(id, cc) {
    const R = datos(id), A = {}, F = new Map(); if (!R) return { años: [], fuentes: [], total: 0 };
    const caja = (y, c, n, v, m) => { const k = `${c}|${n}|${v}|${m}`, a = (A[y] = A[y] || {}); return a[k] || (a[k] = { c, n, v, m, l: [] }); };
    for (const [y, c, v, t, n, p, u] of R.c[cc] || []) { const [b, s] = R.p[p]; F.set(R.s[s][0], R.s[s][1]); caja(y ? año(y) : 0, c, y ? NOMBRE[c] : 'Todas las convocatorias', R.v[v], R.n[n]).l.push({ t: R.t[t], u: b + u, f: R.s[s][0] }); }
    const oficial = new Set(Object.keys(A).flatMap(y => Object.values(A[y]).map(g => `${y}|${g.c}`)));
    for (const a of lista((R.q || {})[cc])) for (const k of a.convs) {
      const i = NOMBRE.indexOf(k.n), c = i < 0 ? 3 : i, m = id === 'tecnologia' && a.y < 2024 ? 'Tecnología Industrial' : '', g = caja(a.y, c, k.n, k.v, m), tiene = r => g.l.some(x => r.test(x.t) && x.f !== FIQ);
      for (const x of k.l) { const t = x.t.replace('Enunciado con solución', 'Con solución').replace('Enunciado y criterios', 'Examen y criterios').replace('Enunciado', 'Examen'); if (/^Examen/.test(t) && tiene(/^Examen/) || /^Criterios/.test(t) && tiene(/riterios|orrección/)) continue; g.l.push({ t, u: x.u, f: FIQ }); F.set(FIQ, 'https://www.fiquipedia.es'); }
      if (!g.l.length) delete A[a.y][`${c}|${k.n}|${k.v}|${m}`];
    }
    for (const s in R.e[cc] || {}) for (const [, y2, c, i] of R.e[cc][s].matchAll(/(\d\d)([oe])(\w{6})/g)) {
      const y = año(+y2), n = c === 'o' ? 1 : 2, m = VIEJA[s] && !(id === 'geologia' && s === 'geologia') ? VIEJA[s] : id === 'geologia' && y < 2024 ? 'Geología' : '';
      if (Object.values(A[y] || {}).some(g => g.c === n && g.m === m && /^(fase|mejora|LOGSE)/.test(g.v) && g.l.some(x => /^Examen/.test(x.t)))) continue; // ya está el oficial, separado por fases
      const g = caja(y, n, NOMBRE[n], '', m); g.l.push({ t: oficial.has(`${y}|${n}`) || g.l.length ? 'Otra copia' : 'Ver el examen', u: ficha(cc, s, y, c, i), f: FICHA }); F.set(FICHA, WEB.replace('examenes/', ''));
    }
    const pos = t => { const i = ORDEN.indexOf(t.replace(/ \d+$/, '')); return t === 'Otra copia' ? 99 : i < 0 ? 50 : i; };
    // primero la carpeta con todas las convocatorias (año 0), luego de más nuevo a más viejo
    const años = Object.keys(A).map(y => ({ y: +y, convs: Object.values(A[y]).sort((a, b) => a.m.localeCompare(b.m) || a.c - b.c || a.n.localeCompare(b.n) || a.v.localeCompare(b.v)) })).filter(a => a.convs.length).sort((a, b) => (a.y ? 1 : 0) - (b.y ? 1 : 0) || b.y - a.y);
    // dos documentos que se llaman igual se numeran: «Examen 1», «Examen 2»
    const numera = l => { const N = {}, hay = new Set(l.map(x => x.t)); for (const x of l) N[x.t] = (N[x.t] || 0) + 1; const v = {}; for (const x of l) { const t = x.t; if (N[t] < 2) continue; do v[t] = (v[t] || 0) + 1; while (hay.has(`${t} ${v[t]}`)); x.t = `${t} ${v[t]}`; } };
    let total = 0; for (const a of años) for (const g of a.convs) { g.l.sort((x, z) => pos(x.t) - pos(z.t)); numera(g.l); total++; }
    return { años, fuentes: [...F], total };
  }
  /* Cómo se enseña cada documento dentro de la web, sin copiarlo: { v, u }.
     'visor': su servidor deja leerlo y lo dibujamos aquí (js/sala.js). 'marco': se enmarca y lo dibuja el navegador. 'google': no se deja ninguna de las dos cosas y lo dibuja el visor de Google.
     'suena': un audio o un vídeo suelto, con su reproductor. 'drive' y 'ficha': páginas que se enmarcan enteras. 'archivo': solo se puede bajar, y la sala lo abre desde el disco. t: qué documento es. pdfDentro: si el navegador sabe pintar un PDF enmarcado (en el móvil, casi nunca). */
  const google = u => ({ v: 'google', u: 'https://docs.google.com/gview?embedded=true&hl=es&url=' + encodeURIComponent(u) });
  function como(u, pdfDentro = true, t = '') {
    if (/^data\//.test(u)) return { v: (raiz.location || {}).protocol === 'file:' ? 'marco' : 'visor', u, copia: true }; // con doble clic no se puede leer un archivo propio: lo pinta el navegador
    let h; try { h = new URL(u).host; } catch (e) { return { v: 'archivo', u }; }
    if (h === 'www.uniovi.es' && /^(Audio|Vídeo)/.test(t)) return { v: 'suena', u };
    if (h === 'gitlab.com') return { v: 'visor', u: 'https://gitlab.com/api/v4/projects/fiquipedia%2Fdrive.fiquipedia/repository/files/' + encodeURIComponent(decodeURIComponent(u.split('/raw/main/')[1])) + '/raw?ref=main&lfs=true' };
    if (h === 'drive.google.com') { const d = u.match(/\/d\/([\w-]+)|[?&]id=([\w-]+)/), c = u.match(/folders\/([\w-]+)/); return c ? { v: 'drive', u: `https://drive.google.com/embeddedfolderview?id=${c[1]}#list` } : d ? { v: 'drive', u: `https://drive.google.com/file/d/${d[1] || d[2]}/preview` } : { v: 'archivo', u }; }
    if (h === 'www.examenesdepau.com') return { v: 'ficha', u };
    if (/^(www\.ehu\.eus|www\.um\.es|universitats\.gencat\.cat|www\.educa\.jcyl\.es)$/.test(h)) return { v: 'visor', u };
    if (h === 'www.uclm.es') return { v: 'archivo', u, fuera: true }; // su servidor solo atiende a quien entra en persona
    if (h === 'unirioja.sharepoint.com' || /\.zip(\W|$)/i.test(u) || /[?&]folderId=|\.html?$/.test(u)) return { v: 'archivo', u };
    if (/^(academico\.unizar\.es|www\.gobiernodecanarias\.org|www\.comunidad\.madrid|www\.selecat\.cat|www\.upm\.es|www2?\.unavarra\.es|vrestudiantes\.unex\.es|(www|precomunicacion)\.uah\.es)$/.test(h) && pdfDentro) return { v: 'marco', u: u + '#navpanes=0&view=FitH' };
    return google(u);
  }
  // el trozo de dirección de una convocatoria: 'ordinaria', 'ordinaria-martes', 'extraordinaria-tecnologia-industrial'
  const clave = k => sin([k.n, k.v, k.m].filter(Boolean).join(' ')).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const API = { lee, lista, web, de, hay, BASE, como, google, clave }; if (typeof module !== 'undefined' && module.exports) module.exports = API; else raiz.EXAM = API;
})(typeof window !== 'undefined' ? window : globalThis);
