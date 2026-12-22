/* Tarjetas de repaso: cajas de Leitner. Lógica pura: se prueba con node pruebas/repaso.mjs. */
(function (raiz) {
  'use strict';
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const mas = (s, n) => { const [a, m, d] = s.split('-').map(Number); return iso(new Date(a, m - 1, d + n)); };
  // Una tarjeta sabida tarda cada vez más en volver; una fallada vuelve al día siguiente
  const CAJA = [1, 3, 7, 16, 35, 70];
  const responde = (t, bien, hoy) => { const c = bien ? Math.min(CAJA.length - 1, (t ? t.c : -1) + 1) : 0; return { c, d: mas(hoy, bien ? CAJA[c] : 1) }; };
  const API = { iso, mas, responde, CAJA };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else raiz.REPASO = API;
})(typeof window !== 'undefined' ? window : globalThis);
