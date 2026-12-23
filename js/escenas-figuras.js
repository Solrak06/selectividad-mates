/* Figuras planas para el dibujo libre y para las escenas de letras. En «dib»:  fig n x y alto color nombre texto   (con «<» detrás del nombre mira al otro lado).
   Se mueven, crecen y se tiñen como las bolas. Cada una se dibuja en una caja de 100 de alto centrada en el origen; lo que no lleva color propio usa el que se pide.
   personas: persona sabio rey nino mujer soldado   animales: caballo camello leon toro pez buho angel aguila   cosas: cabeza carro templo columna montana fuego tranvia arbol brote
   semilla estatua bloque sol barco gafas anfora libro balanza vela casa espada escudo rueda puerta */
(function () {
  'use strict';
  const { C } = ESC, NEG = '#1b1b1f', BLA = '#fff', PIEL = '#f7d9bd', GRI = '#9aa0b4';
  const ojos = (q, x = 0, y = -33, d = 6, r = 4.7) => [-d, d].forEach(a => { q.c(x + a, y, r, BLA); q.c(x + a, y + .8, r * .5, NEG); });
  const cuerpo = q => { q.p('M-24,50L-18,-9Q0,-25 18,-9L24,50Z'); q.c(0, -32, 18); };
  const F = {
    persona: q => { cuerpo(q); ojos(q); },
    mujer: q => { q.p('M-21,-30C-24,-56 24,-56 21,-30L24,-4H12L-12,-4H-24Z', NEG); cuerpo(q); q.p('M-18,-34C-14,-54 14,-54 18,-34C8,-42 -6,-42 -18,-34Z', NEG); ojos(q); },
    sabio: q => { cuerpo(q); q.p('M-18,-9L-22,16L24,50L12,50L-24,50L-18,-9Z', BLA, { 'fill-opacity': .85 }); q.p('M-16,-26Q-14,0 0,4Q14,0 16,-26Q0,-16 -16,-26Z', BLA); ojos(q, 0, -36); },
    rey: q => { cuerpo(q); q.p('M-15,-44L-18,-62L-8,-54L0,-66L8,-54L18,-62L15,-44Z', C.am); ojos(q); },
    soldado: q => { cuerpo(q); q.p('M-20,-30C-20,-56 20,-56 20,-30L12,-30L12,-38L-12,-38L-12,-30Z', C.am); q.p('M-5,-50C-8,-66 14,-68 22,-50C12,-54 4,-54 -5,-50Z', C.ro); q.c(-20, 14, 15, C.ro); q.c(-20, 14, 5, C.am); q.l(26, 50, 26, -46, NEG, 3.5); q.p('M26,-60L31,-44H21Z', GRI); ojos(q); },
    nino: q => { q.p('M-17,50L-13,14Q0,4 13,14L17,50Z'); q.c(0, -8, 24); q.p('M-4,-31C-6,-42 8,-44 10,-34C6,-36 2,-34 4,-30Z', NEG); ojos(q, 0, -8, 8, 6); q.p('M-6,4Q0,10 6,4', 'none', { stroke: NEG, 'stroke-width': 2.4, 'stroke-linecap': 'round' }); },
    // la cabeza mira a la izquierda; dentro queda un hueco claro donde poner cosas
    cabeza: q => { q.p('M22,50L20,28C42,20 50,-4 42,-24C34,-46 8,-54 -12,-48C-34,-42 -40,-24 -38,-8L-48,10C-50,14 -46,16 -42,16L-41,28C-41,36 -34,38 -24,36L-14,35L-14,50Z'); q.p('M-26,-16C-26,-40 34,-46 36,-14C36,10 -26,10 -26,-16Z', C.ca, { 'fill-opacity': .92 }); q.c(-32, 4, 3.4, BLA); },
    caballo: q => { const m = { fill: NEG, 'fill-opacity': .32 }; q.p('M-22,12L-41,30L-37,49L-30,48L-32,33L-10,20Z'); q.p('M20,14L44,28L52,46L45,50L36,33L14,20Z'); q.p('M-24,-6C-10,-12 20,-12 34,-6C42,0 42,16 34,20L-18,20C-28,16 -30,2 -24,-6Z'); q.p('M-14,14L-20,50H-11L-2,16Z'); q.p('M16,14L15,34L25,50L33,47L25,33L32,14Z'); q.p('M-27,10L-40,-34L-26,-44L-2,-8Z'); q.p('M-24,-46L-38,-43L-58,-25Q-60,-16 -52,-15L-34,-23L-24,-34Z'); q.p('M-31,-43L-29,-55L-21,-42Z'); q.p('M34,-5C52,-10 58,8 55,24C48,16 44,8 34,7Z', NEG, m); q.p('M-25,-45C-10,-36 -4,-20 2,-8L-9,-8C-13,-20 -19,-32 -28,-41Z', NEG, m); q.c(-40, -34, 3.6, BLA); q.c(-40.6, -33.6, 1.9, NEG); },
    camello: q => { [-25, -13, 13, 24].forEach(x => q.r(x, 12, 8, 38, null, 2)); q.p('M-30,6C-28,-12 -20,-30 -10,-14C-4,-5 2,-5 6,-14C14,-32 26,-28 30,-8C36,4 34,18 28,21L-24,21C-32,19 -32,12 -30,6Z'); q.p('M-24,17C-46,16 -50,-8 -47,-27L-36,-27C-36,-10 -32,-3 -18,1Z'); q.p('M-35,-40L-50,-38L-61,-29Q-61,-22 -54,-21L-37,-22Z'); q.p('M-37,-39L-34,-47L-31,-38Z'); q.r(-14, -40, 26, 22, C.ro, 4); q.p('M-14,-29H12M-1,-40V-18', 'none', { stroke: NEG, 'stroke-width': 3 }); q.c(-47, -32, 3.2, BLA); q.c(-47.6, -31.6, 1.7, NEG); },
    leon: q => { q.p('M34,4C54,2 52,-24 44,-32', 'none', { stroke: NEG, 'stroke-width': 5, 'stroke-linecap': 'round' }); q.c(44, -35, 6.5, C.te); [-12, 0, 20, 31].forEach(x => q.r(x, 18, 9, 32, null, 3)); q.p('M-12,0C8,-8 34,-6 40,6V24L-14,27Z'); q.c(-22, -12, 30, C.te); q.c(-22, -11, 19.5); [-29, -15].forEach(x => { q.c(x, -15, 4.4, BLA); q.c(x, -14.4, 2.2, NEG); }); q.p('M-26,-7H-18L-22,-2Z', NEG); q.p('M-29,3Q-22,9 -15,3', 'none', { stroke: NEG, 'stroke-width': 2.6, 'stroke-linecap': 'round' }); },
    toro: q => { [-24, -12, 16, 28].forEach(x => q.r(x, 14, 9, 36, null, 2)); q.p('M-34,-10C-20,-34 6,-24 38,-14C46,0 44,20 36,24L-22,26C-34,22 -40,4 -34,-10Z'); q.p('M-30,-14L-52,-8L-56,14Q-52,22 -44,20L-28,10Z'); q.p('M-46,-10C-60,-12 -64,-26 -58,-36C-56,-26 -50,-20 -40,-16Z', BLA); q.p('M40,-10C54,-4 50,16 52,30', 'none', { stroke: NEG, 'stroke-width': 4, 'stroke-linecap': 'round' }); q.c(-44, 0, 3.4, BLA); q.c(-44, .4, 1.8, NEG); },
    pez: q => { q.p('M-46,0C-28,-30 14,-30 30,0C14,30 -28,30 -46,0Z'); q.p('M24,0L50,-22V22Z'); q.c(-26, -5, 5, BLA); q.c(-27, -4.6, 2.5, NEG); },
    angel: q => { [-1, 1].forEach(d => q.p(`M${d * 12},-10C${d * 30},-40 ${d * 58},-38 ${d * 54},-8C${d * 52},14 ${d * 36},26 ${d * 14},16Z`, BLA, { stroke: GRI, 'stroke-width': 2 })); cuerpo(q); ojos(q); q.p('M-17,-55C-17,-61 17,-61 17,-55C17,-49 -17,-49 -17,-55Z', 'none', { stroke: C.am, 'stroke-width': 4 }); },
    aguila: q => { [-1, 1].forEach(d => { q.p(`M${d * 10},-14C${d * 26},-40 ${d * 50},-46 ${d * 62},-36L${d * 56},-20L${d * 60},-4L${d * 48},4L${d * 46},20L${d * 32},18L${d * 14},26Z`); }); q.p('M-15,-16C-15,-26 15,-26 15,-16L17,18L8,46L0,38L-8,46L-17,18Z'); q.c(0, -30, 15, BLA); q.p('M-6,-28H6L0,-13Z', C.am); [-6, 6].forEach(x => q.c(x, -33, 2.6, NEG)); q.p('M-9,30L-12,42M9,30L12,42', 'none', { stroke: C.am, 'stroke-width': 4, 'stroke-linecap': 'round' }); },
    buho: q => { q.p('M-30,50C-42,10 -38,-34 -30,-50L-14,-38H14L30,-50C38,-34 42,10 30,50Z'); [-14, 14].forEach(x => { q.c(x, -14, 14, BLA); q.c(x, -14, 6, NEG); }); q.p('M-6,-4H6L0,8Z', C.am); q.p('M-14,18H14M-10,28H10', 'none', { stroke: NEG, 'stroke-width': 3, 'stroke-opacity': .4 }); },
    carro: q => { q.p('M-24,-50L-20,-50C-22,-10 -12,12 34,12V20H-8C-26,16 -32,-10 -24,-50Z'); q.c(8, 28, 22, NEG); q.c(8, 28, 16, C.ca); q.p('M8,12V44M-8,28H24M-3,17L19,39M19,17L-3,39', 'none', { stroke: NEG, 'stroke-width': 3 }); q.c(8, 28, 5, NEG); },
    ala: q => { q.p('M-40,40C-44,-10 -6,-46 46,-50C40,-38 34,-32 26,-28C34,-28 34,-20 20,-12C28,-10 24,0 10,6C14,12 6,20 -6,20C-8,32 -24,40 -40,40Z'); },
    templo: q => { q.p('M-58,-20L0,-50L58,-20Z'); q.r(-56, -18, 112, 8); [-50, -26, -2, 22, 40].slice(0, 5).forEach((_, i) => q.r(-50 + i * 22.5, -8, 11, 44)); q.r(-58, 38, 116, 6); q.r(-64, 45, 128, 6); },
    columna: q => { q.r(-20, -50, 40, 8); q.p('M-16,-40H16L12,-32H-12Z'); q.r(-11, -32, 22, 70); [-5, 1, 7].forEach(x => q.r(x - 1, -30, 2, 66, NEG, 0, .18)); q.r(-16, 38, 32, 6); q.r(-21, 44, 42, 6); },
    montana: q => { q.p('M-80,50L-14,-50L18,-6L34,-24L80,50Z'); q.p('M-30,-26L-14,-50L4,-25L-4,-18L-14,-27L-21,-17Z', BLA); },
    fuego: q => { q.p('M0,-50C6,-30 30,-18 28,14C28,38 14,50 0,50C-16,50 -28,38 -28,16C-28,2 -20,-6 -16,-18C-10,-10 -8,-6 -6,-2C-2,-18 -6,-34 0,-50Z', C.na); q.p('M2,-8C6,4 16,12 14,28C12,40 6,46 0,46C-8,46 -14,40 -14,28C-14,18 -8,14 -6,6C-2,10 0,12 0,14C2,6 0,-2 2,-8Z', C.am); },
    tranvia: q => { q.l(-30, -46, 6, -66, NEG, 4); q.l(-10, -67, 22, -67, NEG, 4); q.r(-70, -44, 140, 76, null, 12); [-56, -22, 12].forEach(x => q.r(x, -30, 26, 26, '#cfeaf8', 4)); q.r(46, -30, 14, 48, '#cfeaf8', 4); q.r(-70, 8, 110, 6, BLA, 0, .7); [-44, -26, 24, 42].forEach(x => { q.c(x, 38, 9, NEG); q.c(x, 38, 3, BLA); }); },
    arbol: q => { q.r(-6, 6, 12, 44, C.te, 2); q.c(0, -20, 30); q.c(-20, -6, 18); q.c(20, -6, 18); },
    brote: q => { q.p('M-2,50C-3,20 -2,10 0,0', 'none', { stroke: C.te, 'stroke-width': 6, 'stroke-linecap': 'round' }); q.p('M0,4C-34,6 -40,-20 -38,-32C-14,-32 0,-18 0,4Z'); q.p('M0,-4C2,-32 20,-44 38,-42C38,-20 24,-4 0,-4Z'); },
    semilla: q => { q.p('M0,-50C34,-20 36,50 0,50C-36,50 -34,-20 0,-50Z', C.te); q.p('M-8,-10C-14,6 -14,22 -8,34', 'none', { stroke: BLA, 'stroke-width': 5, 'stroke-opacity': .5, 'stroke-linecap': 'round' }); },
    estatua: q => { q.r(-26, 34, 52, 16, GRI, 2); q.p('M-14,34L-13,-8Q0,-18 13,-8L22,-30L28,-27L17,6L14,34Z'); q.c(0, -28, 13); q.p('M-14,-6L-24,12L-16,20L-10,10Z'); },
    bloque: q => { q.p('M-38,50L-42,-10L-26,-44L8,-50L36,-36L42,14L34,50Z'); q.p('M-26,-44L-12,-14L-20,50M-12,-14L36,-36', 'none', { stroke: NEG, 'stroke-width': 3, 'stroke-opacity': .25 }); },
    sol: q => { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; q.l(35 * Math.cos(a), 35 * Math.sin(a), 48 * Math.cos(a), 48 * Math.sin(a), C.am, 6); } q.c(0, 0, 28, C.am); },
    barco: q => { q.r(-3, -50, 5, 72, C.te); q.p('M4,-46C34,-40 36,-6 30,12H4Z', BLA); q.p('M-6,-38C-26,-26 -30,-4 -28,12H-6Z', BLA); q.p('M-54,18H54L38,48H-36Z'); },
    gafas: q => { [-42, 42].forEach(x => { q.c(x, 0, 34); q.c(x, 0, 25, '#cfeaf8'); }); q.p('M-10,-4Q0,-16 10,-4', 'none', { stroke: 'currentColor', 'stroke-width': 9 }); },
    anfora: q => { q.p('M-10,-50H10V-40C10,-32 30,-22 28,4C26,28 10,40 8,50H-8C-10,40 -26,28 -28,4C-30,-22 -10,-32 -10,-40Z'); q.p('M-10,-38C-34,-40 -36,-12 -26,-8M10,-38C34,-40 36,-12 26,-8', 'none', { stroke: 'currentColor', 'stroke-width': 5 }); q.p('M-28,0H28L27,12H-27Z', NEG, { 'fill-opacity': .75 }); },
    libro: q => { q.p('M0,-34C-16,-46 -44,-46 -60,-38V38C-44,30 -16,30 0,42C16,30 44,30 60,38V-38C44,-46 16,-46 0,-34Z'); q.p('M0,-34V42M-48,-24C-34,-28 -20,-26 -10,-20M-48,-6C-34,-10 -20,-8 -10,-2M48,-24C34,-28 20,-26 10,-20M48,-6C34,-10 20,-8 10,-2', 'none', { stroke: NEG, 'stroke-width': 3.5, 'stroke-opacity': .55 }); },
    vela: q => { q.r(-10, -10, 20, 60, BLA, 3); q.p('M0,-50C8,-36 14,-30 10,-18C8,-12 -8,-12 -10,-18C-14,-30 -4,-36 0,-50Z', C.na); },
    casa: q => { q.p('M-52,-6L0,-50L52,-6Z', C.ro); q.r(-40, -6, 80, 56); q.r(-10, 18, 20, 32, C.te, 2); [-30, 16].forEach(x => q.r(x, 4, 14, 14, '#cfeaf8', 2)); },
    espada: q => { q.p('M-5,-50L0,-58L5,-50V20H-5Z', GRI); q.r(-18, 20, 36, 7, C.am, 2); q.r(-4, 27, 8, 18, C.te, 2); q.c(0, 48, 5, C.am); },
    escudo: q => { q.c(0, 0, 50); q.c(0, 0, 38, C.ca, { 'fill-opacity': .25 }); q.c(0, 0, 13, C.am); },
    rueda: q => { q.c(0, 0, 50); q.c(0, 0, 38, C.ca); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; q.l(40 * Math.cos(a), 40 * Math.sin(a), -40 * Math.cos(a), -40 * Math.sin(a), NEG, 5); } q.c(0, 0, 9, NEG); },
    puerta: q => { q.p('M-30,50V-24C-30,-58 30,-58 30,-24V50Z'); q.p('M0,-48V50', 'none', { stroke: NEG, 'stroke-width': 3, 'stroke-opacity': .4 }); [-6, 6].forEach(x => q.c(x, 6, 3, C.am)); },
  };
  // pinta la figura en el grupo g con el color c y la deja a la escala de su altura
  const figura = (z, g, n, c, alto) => {
    const gira = /<$/.test(n), f = F[n.replace('<', '')]; if (!f) throw new Error('no hay figura ' + n); const G = z.s('g', { fill: c, color: c }, g), q = {
      p: (d, fi, o = {}) => z.s('path', { d, ...(fi ? { fill: fi } : {}), 'stroke-linejoin': 'round', ...o }, G), c: (cx, cy, r, fi, o = {}) => z.s('circle', { cx, cy, r, ...(fi ? { fill: fi } : {}), ...o }, G),
      r: (x, y, width, height, fi, rx = 0, op = 1) => z.s('rect', { x, y, width, height, rx, ...(fi ? { fill: fi } : {}), 'fill-opacity': op }, G), l: (x1, y1, x2, y2, c_, w) => z.s('line', { x1, y1, x2, y2, stroke: c_, 'stroke-width': w, 'stroke-linecap': 'round' }, G) };
    f(q); G.alto = a => G.setAttribute('transform', `scale(${(gira ? -a : a) / 100},${a / 100})`); G.alto(alto); return G;
  };
  ESC.figura = figura; ESC.FIGURAS = Object.keys(F);
})();
