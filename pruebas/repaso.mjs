// node pruebas/repaso.mjs
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'; import vm from 'vm';
const dir = path.dirname(fileURLToPath(import.meta.url)), m = { exports: {} }; vm.runInThisContext(`(function(module){${fs.readFileSync(path.join(dir, '../js/repaso.js'), 'utf8')}\n})`)(m); const P = m.exports;
let ok = 0, mal = 0; const t = (n, c) => { c ? ok++ : (mal++, console.log('✗', n)); };
t('mas cruza mes', P.mas('2026-12-30', 3) === '2027-01-02'); t('mas cruza el cambio de hora', P.mas('2027-03-27', 2) === '2027-03-29');
let k = P.responde(null, true, '2026-12-22'); t('tarjeta bien', k.c === 0 && k.d === '2026-12-23'); k = P.responde(k, true, '2026-12-23'); t('segunda bien', k.c === 1 && k.d === '2026-12-26'); k = P.responde(k, false, '2026-12-26'); t('fallo vuelve', k.c === 0 && k.d === '2026-12-27');
for (let i = 0; i < 9; i++) k = P.responde(k, true, '2026-12-27'); t('la última caja no se pasa', k.c === P.CAJA.length - 1);
console.log(`${ok} bien, ${mal} mal`); process.exit(mal ? 1 : 0);
