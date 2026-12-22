/* Planificador y repaso espaciado. Lógica pura: se prueba con node pruebas/plan.mjs.
   Reglas: temas intercalados entre materias, más huecos para lo que llevas flojo, repaso a los 3, 10 y 30 días
   y un tramo final reservado para exámenes completos con cronómetro. */
(function (raiz) {
  'use strict';
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const deIso = s => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d); };
  const mas = (s, n) => { const d = deIso(s); d.setDate(d.getDate() + n); return iso(d); };
  const entre = (a, b) => Math.round((Date.UTC(...ymd(b)) - Date.UTC(...ymd(a))) / 864e5);
  const ymd = s => { const [a, m, d] = s.split('-').map(Number); return [a, m - 1, d]; };
  // 1 = lunes … 7 = domingo
  const dia = s => deIso(s).getDay() || 7;

  const MIN = { tema: 40, practica: 40, examen: 90, repaso: 10 };
  const PESO = { flojo: 1.6, normal: 1, fuerte: .65 };
  const REPASOS = [3, 10, 30];

  /* materias: [{id, nivel, temas:[id…]}] solo con lo pendiente; estudiados: {'mat:areas': 'AAAA-MM-DD'} */
  function generar({ hoy, fecha, dias, minutos, materias, estudiados = {} }) {
    const total = entre(hoy, fecha); const libres = []; for (let i = 0; i < total; i++) { const f = mas(hoy, i); if (dias.includes(dia(f))) libres.push(f); }
    if (!libres.length || !materias.length) return { dias: [], aviso: total <= 0 ? 'pasada' : 'vacio', falta: 0 };
    const huecos = Math.max(1, Math.round(minutos / MIN.tema)), pend = materias.reduce((a, m) => a + m.temas.length, 0);
    // El tramo final para simulacros: una quinta parte, entre 2 y 15 días de estudio
    const fin = Math.min(15, Math.max(Math.min(2, libres.length - 1), Math.round(libres.length * .2))), corte = libres.length - fin, cap = corte * huecos;
    const cola = materias.map(m => ({ id: m.id, t: m.temas.slice(), w: PESO[m.nivel] || 1, n: 0, tot: m.temas.length, i: 0 }));
    const plan = libres.map(f => ({ f, s: [] })), idx = Object.fromEntries(libres.map((f, i) => [f, i]));
    let ult = '';
    const elige = () => { // la materia más retrasada respecto a su ritmo, sin repetir la anterior si se puede
      const c = cola.filter(m => m.t.length); if (!c.length) return null; const p = m => (m.n + 1) / (m.tot * m.w), o = c.slice().sort((a, b) => p(a) - p(b) || a.id.localeCompare(b.id)); return (o[0].id === ult && o[1]) || o[0];
    };
    const repasa = (f0, k) => REPASOS.forEach(n => { const ob = mas(f0, n); const i = libres.findIndex(f => f >= ob); if (i >= 0 && entre(ob, libres[i]) <= 6) { const d = plan[i]; let r = d.s.find(x => x.t === 'repaso'); if (!r) { r = { t: 'repaso', min: MIN.repaso, temas: [] }; d.s.unshift(r); } if (!r.temas.includes(k) && r.temas.length < 6) r.temas.push(k); } });
    for (const k in estudiados) if (materias.some(m => k.startsWith(m.id + ':'))) repasa(estudiados[k], k);
    let rueda = 0;
    for (let i = 0; i < corte; i++) for (let h = 0; h < huecos; h++) {
      const m = elige(); if (m) { const id = m.t.shift(); m.n++; ult = m.id; plan[i].s.push({ t: 'tema', m: m.id, id, min: MIN.tema }); repasa(plan[i].f, `${m.id}:${id}`); }
      else { const l = cola.slice().sort((a, b) => b.w - a.w); const x = l[rueda++ % l.length]; if (!plan[i].s.some(z => z.t === 'practica' && z.m === x.id)) plan[i].s.push({ t: 'practica', m: x.id, min: MIN.practica }); }
    }
    for (let i = corte; i < libres.length; i++) { const x = cola.slice().sort((a, b) => b.w - a.w)[(i - corte) % cola.length]; if (minutos >= 60 || (i - corte) % 2 === 0) plan[i].s.push({ t: 'examen', m: x.id, min: MIN.examen }); else plan[i].s.push({ t: 'practica', m: x.id, min: MIN.practica }); }
    const falta = Math.max(0, pend - cap); return { dias: plan.filter(d => d.s.length), aviso: falta ? 'falta' : '', falta, minutosNecesarios: falta ? Math.ceil(pend / Math.max(1, corte)) * MIN.tema : 0, corte: libres[corte] || null };
  }

  /* ---------- tarjetas: cajas de Leitner ---------- */
  const CAJA = [1, 3, 7, 16, 35, 70];
  const responde = (t, bien, hoy) => { const c = bien ? Math.min(CAJA.length - 1, (t ? t.c : -1) + 1) : 0; return { c, d: mas(hoy, bien ? CAJA[c] : 1) }; };
  const tocan = (mapa, hoy) => Object.keys(mapa).filter(k => mapa[k].d <= hoy);

  /* ---------- calendario .ics ---------- */
  function ics(plan, nombre, materia) {
    const e = s => s.replace(/([\\;,])/g, '\\$1').replace(/\n/g, '\\n'), hoy = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
    const corta = l => { const r = []; let b = l; while (new TextEncoder().encode(b).length > 74) { let n = 70; while (new TextEncoder().encode(b.slice(0, n)).length > 72) n--; r.push(b.slice(0, n)); b = ' ' + b.slice(n); } r.push(b); return r.join('\r\n'); };
    const ev = plan.dias.map((d, i) => { const m = d.s.filter(x => x.m).map(x => materia(x.m)); return ['BEGIN:VEVENT', `UID:pau-${d.f}-${i}@selectividad`, `DTSTAMP:${hoy}`, `DTSTART;VALUE=DATE:${d.f.replace(/-/g, '')}`, `DTEND;VALUE=DATE:${mas(d.f, 1).replace(/-/g, '')}`, `SUMMARY:${e('Estudiar ' + ([...new Set(m)].join(', ') || 'repaso'))}`, `DESCRIPTION:${e(d.s.map(nombre).join('\n'))}`, 'TRANSP:TRANSPARENT', 'END:VEVENT'].map(corta).join('\r\n'); });
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Selectividad//Plan//ES', 'CALSCALE:GREGORIAN', ...ev, 'END:VCALENDAR'].join('\r\n') + '\r\n';
  }

  const API = { iso, deIso, mas, entre, dia, generar, responde, tocan, ics, MIN, CAJA };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else raiz.PLAN = API;
})(typeof window !== 'undefined' ? window : globalThis);
