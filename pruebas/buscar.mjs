// node pruebas/buscar.mjs [-v]   Lo que un alumno escribe en el buscador, y la lección que tiene que salir entre las tres primeras (o la fórmula, «f:id»)
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), nada = () => { }, el = { addEventListener: nada, append: nada }, w = { console, document: { addEventListener: nada, body: el, documentElement: { dataset: {} } }, localStorage: { getItem: () => null, setItem: nada }, addEventListener: nada, matchMedia: () => ({ matches: false, addEventListener: nada }), navigator: {}, location: { hash: '' }, PIEZAS: {} }; w.window = w;
const ctx = vm.createContext(w); for (const f of ['js/materias.js', 'js/temario.js', 'js/temario/titulos.js', 'js/indice.js', 'data/buscar.js', 'js/nucleo.js', 'js/buscar.js']) vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8').replace('misMaterias } = N', 'misMaterias: _ } = N, misMaterias = () => MIAS'), Object.assign(ctx, { MIAS: ['mat', 'lengua', 'historia', 'ingles', 'fisica', 'quimica'] }), { filename: f });
const CASOS = `integrales por partes = mat/tecnicas-integracion
no entiendo las integrales por partes = mat/tecnicas-integracion
no me sale la regla de la cadena = f:cadena
matrices inversas = mat/inversa
discutir un sistema con parametros = mat/discusion
como hallo las asintotas de una funcion = mat/representacion
problemas de optimizacion = mat/optimizacion
teorema de rolle = mat/teoremas
arbol de probabilidad = mat/bayes
distribucion normal = mat/normal
intervalos de confianza = cs/intervalos
programacion lineal = cs/pl
ejercicios de limites = mat/limites
campo magnetico = fisica/campo-magnetico
induccion electromagnetica = fisica/induccion
lentes convergentes = fisica/optica-geometrica
defectos de la vista = fisica/ojo-espejos
efecto fotoelectrico = fisica/fisica-moderna
ondas estacionarias = f:estacionaria
velocidad de escape = fisica/energia-orbital
ph de un acido debil = quimica/acidos-debiles
como ajusto una reaccion redox = f:ajuste-redox
principio de le chatelier = quimica/le-chatelier
fuerzas intermoleculares = quimica/intermoleculares
formulacion organica = quimica/organica
isomeria = quimica/isomeria
mitosis y meiosis = biologia/division
ciclo de krebs = biologia/metabolismo
sistema inmune = biologia/inmunologia
problemas de genetica = biologia/genetica-molecular
enzimas = biologia/enzimas
guerra civil = historia/guerra-civil
causas de la guerra civil = historia/guerra-civil
segunda republica = historia/segunda-republica
franquismo = historia/franquismo
guerras carlistas = historia/isabel-ii
transicion = historia/transicion
constitucion de 1978 = historia/constitucion-1978
reyes catolicos = historia/monarquia-hispanica
resumen de la restauracion = historia/restauracion
comentario de texto = lengua/comentario-texto
analisis sintactico = lengua/sintaxis
oraciones subordinadas = lengua/compuesta
generacion del 27 = lengua/generacion-27
teatro de posguerra = lengua/teatro-posguerra
novela de posguerra = lengua/lit-posguerra
el mito de la caverna = filosofia/platon
platon = filosofia/platon
aristoteles = filosofia/aristoteles
nietzsche = filosofia/nietzsche
kant = filosofia/kant
descartes = filosofia/descartes
marx = filosofia/marx
umbral de rentabilidad = empresa/produccion
fondo de maniobra = empresa/liquidez
dafo = empresa/dafo
climograma = geografia/clima
piramide de poblacion = geografia/poblacion
barroco = arte/barroco
goya = arte/goya
velazquez = arte/velazquez
catedral gotica = arte/gotico
declinaciones = latin/declinaciones
participios griegos = griego/participios-griegos
reported speech = ingles/reported-speech
passive voice = ingles/passive-voice
como hago un writing = ingles/writing
subjonctif = f:subjonctif
tectonica de placas = geologia/tectonica
tipos de rocas = geologia/minerales-rocas
diedrico = dibujo/diedrico
axonometrica = dibujo/axonometrico
karnaugh = tecnologia/karnaugh
motor de carnot = tecnologia/carnot
teoria del color = fundamentos/color
la casa de bernarda alba = lengua/lit-teatro-xx
luces de bohemia = lengua/machado-valle
el jarama = lengua/lit-posguerra
cien años de soledad = lengua/boom
estilo indirecto libre = lengua/la-regenta
turnismo = historia/restauracion
buero vallejo = lengua/teatro-posguerra
la restauración borbónica = historia/restauracion
canovas = historia/restauracion
los girasoles = arte/posimpresionismo
park guell = arte/gaudi
qué es el esperpento = lengua/machado-valle`.split('\n').map(l => l.split(' = ')); let mal = 0, peor = 0;
w.BUSCA.encuentra('calienta');
for (const [q, bien] of CASOS) { const t = performance.now(), H = w.BUSCA.encuentra(q); peor = Math.max(peor, performance.now() - t); const L = H.filter(f => 'ts'.includes(f.k)).slice(0, 3).map(f => `${f.m}/${f.t}`), F = H.filter(f => f.k === 'f').map(f => 'f:' + f.id), ok = (bien[1] === ':' ? F : [...L, ...H.filter(f => f.k === 'f').slice(0, 3).map(f => `${f.m}/${f.le}`)]).includes(bien); if (!ok) mal++; if (!ok || process.argv.includes('-v')) console.log(ok ? '✓' : '✗', q, '→', bien, '· sale', [...L, ...F.slice(0, 3)].join(' ') || 'nada'); }
console.log(`${CASOS.length} búsquedas, ${mal} mal; la más lenta, ${Math.round(peor)} ms`); process.exit(mal ? 1 : 0);
