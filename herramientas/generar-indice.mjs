// Saca de js/temas/*.js el índice de lecciones (js/indice.js), para pintar portadas y buscar sin cargar los 3 MB del temario. Cada materia se carga al entrar en ella.
// Uso: node herramientas/generar-indice.mjs   (después de tocar un id, título, bloque o idea; pruebas/estructura.mjs avisa si está viejo)
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), lee = f => fs.readFileSync(path.join(raiz, f), 'utf8');
export function indice() {
  const w = {}; w.window = w; const ctx = vm.createContext(w); for (const f of ['js/materias.js', ...fs.readdirSync(path.join(raiz, 'js/temas')).map(f => 'js/temas/' + f)]) vm.runInContext(lee(f), ctx, { filename: f });
  return '/* Índice de lecciones: id, título, bloque e idea. Se genera con herramientas/generar-indice.mjs. */\nwindow.INDICE = {\n' + w.MATERIAS.filter(m => w.TEMAS[m.id]).map(m => `${m.id}: ${JSON.stringify(w.TEMAS[m.id].map(t => [t.id, t.titulo, t.bloque, t.idea]))}`).join(',\n') + '\n};\n';
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) { fs.writeFileSync(path.join(raiz, 'js/indice.js'), indice()); console.log('js/indice.js al día'); }
