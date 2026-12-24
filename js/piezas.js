/* Los personajes: una pieza por materia, dibujada en código. pieza(id) devuelve el SVG; los ojos siguen al puntero.
   Cada una es [color, altura de los ojos, silueta, desplazamiento de la cara, detalle por detrás, detalle por delante]. */
(function () {
  'use strict';
  const AZ = '#2f6bff', RO = '#ff5436', AM = '#ffc629', VE = '#12a66a', RS = '#ff8fc0', NA = '#ff8a1f', LI = '#a78bfa', CE = '#4cc3f0', LM = '#a3d13a', TE = '#d98a5b', T = '#1b1b1f';
  const pol = (n, f) => { let d = ''; for (let i = 0; i < n; i++) { const [r, a] = f(i, n); d += `${i ? 'L' : 'M'}${(100 + r * Math.cos(a)).toFixed(1)},${(96 + r * Math.sin(a)).toFixed(1)}`; } return d + 'Z'; };
  const rueda = pol(32, i => [i % 4 < 2 ? 78 : 60, i * Math.PI / 16 + .1]), chispa = pol(18, i => [i % 2 ? 54 : 80, i * Math.PI / 9 - Math.PI / 2]);
  const flor = (() => { let d = ''; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 - Math.PI / 6, x = 100 + 42 * Math.cos(a), y = 96 + 42 * Math.sin(a); d += `M${x - 36},${y}a36,36 0 1 0 72,0a36,36 0 1 0 -72,0`; } return d; })();
  const L = (d, w = 9, c = T) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const P = {
    lengua: [RO, 84, 'M46,28H154A30,30 0 0 1 184,58V122A30,30 0 0 1 154,152H104L70,182V152H46A30,30 0 0 1 16,122V58A30,30 0 0 1 46,28Z'],
    historia: [AM, 104, 'M28,172V34H60V58H84V34H116V58H140V34H172V172Z'],
    filosofia: [LI, 96, 'M24,172V92A76,76 0 0 1 176,92V172Z', 0, '', `<path d="M66,172V150a34,34 0 0 1 68,0V172Z" fill="#6d4fd0"/>`],
    ingles: [NA, 92, 'M24,48H150V116A56,56 0 0 1 94,172H80A56,56 0 0 1 24,116Z', -13, L('M150,70h16a22,22 0 0 1 0,44h-18', 16, NA)],
    mat: [AZ, 78, 'M8,172C52,172 54,18 100,18S148,172 192,172Z'],
    fisica: [VE, 92, 'M100,20A76,76 0 1 1 99,20Z', 0, '', `<ellipse cx="100" cy="128" rx="98" ry="20" fill="none" stroke="#0b6b45" stroke-width="8" transform="rotate(-10 100 128)"/>`],
    quimica: [RS, 122, 'M78,20H122V72L182,154Q190,172 170,172H30Q10,172 18,154L78,72Z'],
    biologia: [LM, 96, 'M100,14C172,46 188,120 150,172H50C12,120 28,46 100,14Z', 0, '', L('M100,172V136M100,154L122,138', 6, '#5f8512')],
    geologia: [TE, 122, 'M8,172L66,58L100,102L132,40L192,172Z', 6, '', '<path d="M132,40L112,79L128,88L142,76L152,84Z" fill="#fff"/>'],
    dibujo: [CE, 126, 'M26,172V22L188,172Z', -22],
    tecnologia: [NA, 88, rueda],
    cs: [CE, 124, 'M16,172V126H70V84H124V36H184V172Z', 10],
    geografia: [VE, 78, 'M100,16A68,68 0 0 1 168,84C168,130 124,150 100,178C76,150 32,130 32,84A68,68 0 0 1 100,16Z'],
    arte: [RO, 82, 'M100,24C160,24 190,62 188,104C186,140 150,126 138,142C126,158 140,172 104,172C50,172 14,144 14,98C14,54 52,24 100,24Z', -8, '', '<circle cx="152" cy="86" r="10" fill="#ffc629"/><circle cx="52" cy="132" r="10" fill="#2f6bff"/><circle cx="132" cy="52" r="9" fill="#fff"/>'],
    empresa: [AZ, 104, 'M20,60H180V172H20Z', 0, L('M70,60V34H130V60', 12)],
    latin: [LI, 116, 'M12,74L100,20L188,74V88H170V172H30V88H12Z'],
    griego: [NA, 96, 'M76,20H124V44C170,70 168,130 128,172H72C32,130 30,70 76,44Z', 0, L('M78,34C30,30 22,76 42,92M122,34C170,30 178,76 158,92', 10)],
    generales: [AM, 78, 'M100,16A66,66 0 0 1 138,136V172H62V136A66,66 0 0 1 100,16Z', 0, '', L('M70,152H130', 6)],
    movimientos: [RS, 108, 'M18,172V62Q45,18 72,62T128,62T182,62V172Z'],
    fundamentos: [AZ, 116, 'M100,14C130,60 168,88 168,122A68,50 0 0 1 32,122C32,88 70,60 100,14Z'],
    dibujoartistico: [AM, 106, 'M54,172V74L100,14L146,74V172Z', 0, '', '<path d="M88,30L100,14L112,30Z" fill="#1b1b1f"/>'],
    diseno: [VE, 92, 'M100,12L184,94L100,174L16,94Z'],
    expresion: [RO, 92, chispa],
    dibujoaplicado: [LI, 86, 'M100,16L176,58V132L100,172L24,132V58Z', 0, '', L('M100,172V136M100,136L30,100M100,136L170,100', 5, '#6d4fd0')],
    escenicas: [CE, 88, 'M22,34Q100,60 178,34V104C178,146 136,172 100,172S22,146 22,104Z'],
    dramatica: [RO, 98, 'M10,44Q58,26 100,48Q142,26 190,44V160Q142,144 100,168Q58,144 10,160Z'],
    musical: [TE, 124, 'M70,20H130L166,172H34Z', 0, L('M100,96L142,14', 7)],
    musica: [NA, 120, 'M100,16C140,16 148,52 136,74C172,96 176,172 100,172S28,96 64,74C52,52 60,16 100,16Z'],
    coro: [LM, 84, 'M34,172V88A66,66 0 0 1 166,88V172Z'],
    frances: [AZ, 112, 'M84,16H116L126,84L182,172H138Q100,126 62,172H18L74,84Z'],
    aleman: [VE, 128, 'M100,12L150,74H130L178,132H148L162,172H38L52,132H22L70,74H50Z'],
    italiano: [RS, 78, 'M100,18A58,58 0 0 1 154,92L112,176H88L46,92A58,58 0 0 1 100,18Z', 0, '', L('M50,98H150', 6, '#d8558f')],
    portugues: [CE, 100, 'M26,30H174V172H26Z', 0, '', '<path d="M26,30h34a34,34 0 0 1 -34,34ZM174,30v34a34,34 0 0 1 -34,-34ZM26,172v-34a34,34 0 0 1 34,34ZM174,172h-34a34,34 0 0 1 34,-34Z" fill="#fff"/>'],
    catalan: [RO, 92, flor],
    valenciano: [NA, 98, 'M100,30A71,71 0 1 1 99,30Z', 0, '', '<path d="M100,32C104,8 132,4 146,12C140,32 120,38 100,32Z" fill="#12a66a"/>'],
    gallego: [AM, 100, 'M100,172L64,160C20,130 6,84 22,56Q40,60 46,34Q66,44 78,22Q92,38 100,18Q108,38 122,22Q134,44 154,34Q160,60 178,56C194,84 180,130 136,160Z'],
    euskera: [VE, 126, 'M18,92C18,40 182,40 182,92C182,106 164,108 158,108V172H42V108C36,108 18,106 18,92Z', 0, L('M100,50V34', 9)],
  };
  // Las bocas se cambian con gesto(): contenta, sorpresa, triste, dormida
  const BOCA = { contenta: ['M-10,0q10,9 20,0', 'none'], abierta: ['M-12,-2q12,20 24,0Z', T], sorpresa: ['M-6,2a6,7 0 1 0 12,0a6,7 0 1 0 -12,0', T], triste: ['M-10,6q10,-9 20,0', 'none'], dormida: ['M-6,2h12', 'none'] };
  let n = 0;
  function pieza(id, c = '') {
    const p = P[id] || P.mat, [k, e, d, dx = 0, atras = '', delante = ''] = p, x = 100 + dx;
    return `<svg class="pz ${c}" viewBox="0 0 200 214" aria-hidden="true"><path class="pies" d="M78,165v40h-12M122,165v40h12"/>${atras}<path d="${d}" fill="${k}" stroke="${k}" stroke-width="10" stroke-linejoin="round"/>${delante}<g class="cara"><g class="par" style="animation-delay:${-(n++ * 1.3 % 5)}s"><circle cx="${x - 20}" cy="${e}" r="16" fill="#fff"/><circle cx="${x + 20}" cy="${e}" r="16" fill="#fff"/><g class="ojos"><circle cx="${x - 20}" cy="${e}" r="8" fill="${T}"/><circle cx="${x + 20}" cy="${e}" r="8" fill="${T}"/></g></g><path class="boca" transform="translate(${x},${e + 27})" d="${BOCA.contenta[0]}" fill="none" stroke="${T}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;
  }
  const QUIETO = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function mira(z, x, y) { const r = z.getBoundingClientRect(); if (!r.width) return; const a = Math.atan2(y - r.top - r.height * .42, x - r.left - r.width / 2), o = z.querySelector('.ojos'); if (o) o.style.transform = `translate(${(Math.cos(a) * 6).toFixed(1)}px,${(Math.sin(a) * 6).toFixed(1)}px)`; }
  function cara(z, b) { const m = z && z.querySelector('.boca'); if (!m) return; m.setAttribute('d', BOCA[b][0]); m.setAttribute('fill', BOCA[b][1]); z.classList.toggle('duerme', b === 'dormida'); }
  const MOV = {
    salta: [[{ transform: 'none' }, { transform: 'scale(1.06,.92)', offset: .15 }, { transform: 'translateY(-22%) scale(.95,1.06)', offset: .48, easing: 'ease-in' }, { transform: 'translateY(0) scale(1.07,.92)', offset: .82 }, { transform: 'none' }], 520],
    no: [[{ transform: 'none' }, { transform: 'translateX(-5%) rotate(-3deg)' }, { transform: 'translateX(5%) rotate(3deg)' }, { transform: 'none' }], 300],
    asiente: [[{ transform: 'none' }, { transform: 'scale(1.03,.95)' }, { transform: 'none' }], 260],
    fiesta: [[{ transform: 'none' }, { transform: 'translateY(-34%) rotate(-10deg)', offset: .22 }, { transform: 'none', offset: .42 }, { transform: 'translateY(-34%) rotate(10deg)', offset: .64 }, { transform: 'scale(1.07,.92)', offset: .88 }, { transform: 'none' }], 1100],
  };
  function gesto(z, g, b) { if (!z) return; if (b) cara(z, b); if (g && MOV[g] && !QUIETO()) { z.style.transformOrigin = '50% 96%'; z.animate(MOV[g][0], { duration: MOV[g][1], easing: 'ease-out' }); } }
  let raf = 0, ex, ey; addEventListener('pointermove', e => { ex = e.clientX; ey = e.clientY; if (raf) return; raf = requestAnimationFrame(() => { raf = 0; document.querySelectorAll('.pz:not(.fija)').forEach(z => mira(z, ex, ey)); }); }, { passive: true });
  // La bola de las gráficas: sube con esfuerzo, se para y baja contenta
  const BOLA = k => `<g class="bola"><circle r="33" fill="${k}"/><path class="gira" d="M-30,-9A31,31 0 0 1 -9,-30" stroke="#fff" stroke-opacity=".5" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="-11" cy="-7" r="9" fill="#fff"/><circle cx="11" cy="-7" r="9" fill="#fff"/><g class="ob"><circle cx="-11" cy="-7" r="4.5" fill="${T}"/><circle cx="11" cy="-7" r="4.5" fill="${T}"/></g><path class="bb" d="M-10,12q10,9 20,0" stroke="${T}" stroke-width="4" stroke-linecap="round" fill="none"/></g>`;
  // el color de letra que se lee encima de otro
  const sobre = h => { const [r, g, b] = [1, 3, 5].map(i => { const c = parseInt(h.trim().slice(i, i + 2), 16) / 255; return c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; }), l = .2126 * r + .7152 * g + .0722 * b; return 1.05 / (l + .05) > (l + .05) / .0605 ? '#fff' : '#1b1b1f'; };
  window.PIEZAS = { pieza, sobre, color: id => (P[id] || P.mat)[0], gesto, cara, mira, BOLA, QUIETO, ids: Object.keys(P) };
})();
