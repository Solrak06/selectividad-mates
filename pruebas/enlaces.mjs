// node pruebas/enlaces.mjs [expresión sobre «servidor materia/comunidad/año»] [cuántos por servidor: 12; 0 = todos]
// Pide el principio de cada examen a la web que lo publica y mira que sigue ahí y que es lo que dice ser: un PDF, un audio, un ZIP. Un hilo por servidor y con pausas.
// La muestra tarda medio minuto; con 0 son unos 40.000 y más de una hora: basta una vez por curso. www.uclm.es rechaza a los programas y gitlab.com corta a las pocas decenas: se dicen aparte, no como rotos.
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), [,, EX = '', N = '12'] = process.argv, g = globalThis; g.window = g;
for (const f of ['js/materias.js', 'js/examenes.js', ...fs.readdirSync(path.join(R, 'data/examenes')).map(f => 'data/examenes/' + f)]) vm.runInThisContext(fs.readFileSync(path.join(R, f), 'utf8'));
const H = {}, ya = new Set(), re = new RegExp(EX, 'i'), D = ms => new Promise(r => setTimeout(r, ms)); let n = 0;
for (const m of MATERIAS) for (const cc of EXAM.hay(m.id)) for (const a of EXAM.de(m.id, cc).años) for (const c of a.convs) for (const x of c.l) { if (/^data/.test(x.u) || ya.has(x.u)) continue; const h = new URL(x.u).host, en = `${m.id}/${cc}/${a.y || 'todos'}`; if (!re.test(`${h} ${en}`)) continue; ya.add(x.u); (H[h] = H[h] || []).push({ u: x.u, en, t: x.t, v: EXAM.como(x.u, true, x.t).v }); }
async function pide(x) {
  let u = x.u; const d = /drive\.google\.com/.test(u) && u.match(/\/d\/([\w-]+)|[?&]id=([\w-]+)/), c = u.match(/drive\.google\.com.*folders\/([\w-]+)/); if (d) u = `https://drive.google.com/file/d/${d[1] || d[2]}/preview`; if (c) u = `https://drive.google.com/embeddedfolderview?id=${c[1]}`;
  const k = new AbortController(), t = setTimeout(() => k.abort(), 25000);
  try { const r = await fetch(u, { headers: { Range: 'bytes=0-1023', 'User-Agent': 'Mozilla/5.0 (compatible; comprobador-de-enlaces)' }, signal: k.signal }), v = r.body ? (await r.body.getReader().read()).value : null, b = Buffer.from(v || []).subarray(0, 1024); k.abort(); return [r.status, b.includes('%PDF') ? 'pdf' : b.subarray(0, 2).toString() === 'PK' ? 'zip' : (r.headers.get('content-type') || '?').split(';')[0]]; } catch (e) { return [0, String(e.cause?.code || e.name)]; } finally { clearTimeout(t); }
}
const mal = [], sin = {}, T = {};
await Promise.all(Object.entries(H).map(async ([h, L]) => { const paso = +N ? Math.max(1, L.length / +N) : 1, S = +N ? [...new Set([...Array(Math.min(+N, L.length))].map((_, i) => L[Math.floor(i * paso)]))] : L; if (h === 'www.uclm.es') { sin[h] = L.length; return; }
  let no = 0; for (const x of S) { let r = await pide(x); if ([0, 429, 503].includes(r[0])) { await D(3000); r = await pide(x); } n++;
    if ([401, 403, 429].includes(r[0])) { sin[h] = (sin[h] || 0) + 1; if (++no >= 3) { sin[h] = `corta a los programas (${r[0]}): ${S.length - S.indexOf(x)} sin mirar`; return; } await D(2000); continue; }
    no = 0; const ok = r[0] === 200 || r[0] === 206, raro = ok && (x.v === 'suena' ? !/^(audio|video)/.test(r[1]) : x.v === 'visor' ? !/pdf|zip|image/.test(r[1]) : false); T[r[1]] = (T[r[1]] || 0) + 1; if (!ok || raro) mal.push(`${x.en} ${x.t}: ${r.join(' ')} ${x.u}`); await D(h === 'drive.google.com' ? 400 : 120); } }));
console.log(n, 'enlaces de', ya.size, 'en', Object.keys(H).length, 'servidores', T); if (Object.keys(sin).length) console.log('sin comprobar:', sin); mal.forEach(m => console.log('✗', m)); console.log(mal.length ? 'MAL' : 'BIEN'); process.exit(mal.length ? 1 : 0);
