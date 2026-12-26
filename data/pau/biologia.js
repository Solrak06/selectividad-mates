/* Biología: exámenes de Madrid enteros, con solución propia. El formato está en la cabecera de js/pau.js. Los enunciados son los oficiales; los dibujos se han hecho aquí a partir de los suyos. */
PAU.examen('biologia', '27m', 2027, 'Modelo', 'https://www.ucm.es/file/modelo-biologia-con-orientaciones-2026-27-def2', String.raw`
# 1 | 2 | La célula por dentro | Un fagocito enseña lo que ha comido
La figura A representa la captura de un antígeno por parte de un fagocito y la posterior exhibición sobre su membrana celular de los fragmentos antigénicos asociados al MHC (Complejo Mayor de Histocompatibilidad). Como resultado de la presentación del complejo antígeno-MHC se produce la estimulación y división de los linfocitos T colaboradores (T4 *helper*), cuya acción es fundamental para el funcionamiento del sistema inmunitario.
%e dib 100 92 | t 50 3 Figura A & forma #fbe3c4 12,30 14,14 28,7 46,8 56,20 57,34 48,48 30,52 16,44 & bola fc 82 29 15 #cfeaf8 & bola nu 82 29 8 lila núcleo & t 32 56 Fagocito & t 82 48 Linfocito T & flecha 5 12 14 18 rojo & t 8 8 antígeno & T 17 22 **1** & bola v1 22 28 3.6 papel & linea 20.5 28 23.5 28 rojo & linea 35 12 46 12 naranja & linea 34 14.5 47 14.5 naranja & linea 35 17 46 17 naranja & T 51 14 **2** & bola ls 30 36 3.6 verde & T 25.5 36 **3** & bola fl 41 41 5 lima & linea 39 40 41 42 rojo & linea 42 39 43.5 41 rojo & T 48.5 43 **4** & flecha 31.5 38 36 40 tinta & flecha 24 31 36.5 39.5 tinta & bola vm 41 25 3.2 papel & flecha 41 18.5 41 21.5 tinta & flecha 44 25 53 27 tinta & bola mh 58 28 2 negro MHC & t 50 62 Figura B & bola ca 26 78 12 papel & t 26 92 Célula A & bola cb 74 78 12 papel & t 74 92 Célula B & +linea 18.5 77 23.5 77 azul & +linea 18.5 79 23.5 79 azul & +linea 28.5 77 33.5 77 rojo & +linea 28.5 79 33.5 79 rojo & +linea 66.5 75 71.5 75 azul & +linea 66.5 77 71.5 77 azul & +linea 66.5 80 71.5 80 cian & +linea 66.5 82 71.5 82 cian & +linea 76.5 75 81.5 75 rojo & +linea 76.5 77 81.5 77 rojo & +linea 76.5 80 81.5 80 naranja & +linea 76.5 82 81.5 82 naranja
a) (0,4 puntos) Nombre el proceso indicado con el número “1” y los orgánulos “2”, “3” y “4” mostrados en la figura A.
b) (0,4 puntos) Teniendo en cuenta que el MHC es de naturaleza proteica, indique dos orgánulos que habría que incorporar a la imagen del fagocito para completar todo el proceso de producción del MHC.
c) (0,6 puntos) Una vez activado, el linfocito se divide mediante mitosis. Explique por qué un linfocito requiere llevar a cabo su proceso de división mediante mitosis, mientras que una célula procariota no.
d) (0,6 puntos) En relación con los procesos de división celular, indique si las dos células representadas en la figura B pueden pertenecer al mismo individuo. Justifique su respuesta en función de la dotación cromosómica de las células e identifique las fases representadas.
~ Orgánulos, mitosis y meiosis | celula tipos-celula division meiosis
> En la figura B, mira cómo están colocados los cromosomas. De uno en uno, o por parejas de homólogos: eso dice la fase.
%s celula animal | rugoso :: Aquí se fabrica la proteína del MHC | viaja rugoso golgi :: Pasa al Golgi, que la termina y la envuelve en una vesícula | lisosoma :: El lisosoma trae las enzimas que trocean el antígeno
## a)
- **1**, endocitosis (fagocitosis): la membrana rodea el antígeno y lo mete dentro en una vesícula.
- **2**, aparato de Golgi: de él sale la vesícula con el MHC. ^2
- **3**, lisosoma: trae las enzimas digestivas. ^3
- **4**, fagolisosoma (lisosoma secundario): la vesícula y el lisosoma fusionados, donde el antígeno se trocea.
+ 0.1 | 1: endocitosis o fagocitosis | endocitosis/fagocitosis
+ 0.1 | 2: aparato de Golgi | golgi
+ 0.1 | 3: lisosoma | lisosoma
+ 0.1 | 4: fagolisosoma o lisosoma secundario | fagolisosoma/secundario/digestiva
## b)
- Una proteína se fabrica en los ribosomas. Las que van a la membrana, en los del **retículo endoplasmático rugoso**. ^1
- La receta está en el ADN, así que también falta el **núcleo**, donde se copia a ARN mensajero.
= Dos de estos: ribosomas, retículo endoplasmático rugoso y núcleo
+ 0.2 | El retículo endoplasmático rugoso (o los ribosomas) | reticulo/rugoso/ribosoma
+ 0.2 | Otro de ellos: ribosomas o núcleo | ribosoma/nucleo
## c)
- El linfocito es una célula **eucariota**: tiene su ADN repartido en 46 cromosomas lineales, dentro de un núcleo.
- Para que cada célula hija reciba una copia de todos hay que desmontar la envoltura nuclear y separar las cromátidas con el huso: eso es la mitosis.
- La **procariota** tiene un solo cromosoma circular, sin núcleo. Lo copia, cada copia se va a un lado y la célula se parte en dos: bipartición.
+ 0.3 | Eucariota: varios cromosomas en un núcleo, y la mitosis los reparte por igual | eucariota/nucleo, cromosomas
+ 0.3 | Procariota: un solo cromosoma circular, sin núcleo ni huso; se divide por bipartición | circular/sin nucleo/no tiene nucleo/biparticion
## d)
- **Célula B**: los cromosomas están por parejas de homólogos en el centro. Es una **metafase I** de la meiosis, con 4 cromosomas: $2n=4$.
- **Célula A**: hay 2 cromosomas, cada uno con sus dos cromátidas, de uno en uno. Es una **metafase II**, con $n=2$.
- La meiosis I separa los homólogos: de una célula con $2n=4$ salen dos con $n=2$, que son las que entran en la meiosis II.
= Sí, pueden ser del mismo individuo, de dotación $2n=4$
+ 0.2 | B: metafase I, con los homólogos emparejados, $2n=4$ | metafase i/metafase 1/primera
+ 0.2 | A: metafase II, $n=2$ | metafase ii/metafase 2/segunda
+ 0.2 | Sí: A viene de una célula como B al terminar la meiosis I | si, homologo/meiosis
! Si A fuera una metafase de mitosis, su individuo sería $2n=2$ y no podría ser el de B. Hay que decir en qué fase está para poder contestar.
# 2 | 2 | Genética | El ADN del planeta Rosalind
En el año 2253, una nave espacial en misión científica envía al planeta Tierra muestras celulares y material genético desde el planeta Rosalind, donde ha sido descubierta vida vegetal. Como genetista molecular, usted analiza ese material y demuestra que las células vegetales rosalindnianas son de tipo eucariótico terrestre y cumplen con el dogma central de la biología molecular. Asimismo, usted demuestra que el ADN genómico de esta especie vegetal forma una doble hélice que, además de las bases adenina (A), guanina (G), citosina (C) y timina (T), incluye dos nuevas bases nitrogenadas, lulina (L), de tipo purina y rowina (R), de tipo pirimidina, que se aparean entre sí mediante dos puentes de hidrógeno.
a) (0,6 puntos) Considerando dos fragmentos de ADN de la misma longitud de secuencia, responda justificando sus respuestas: ¿qué ADN tendría una temperatura de fusión más baja, uno terráqueo con 20% de adeninas y 30% de citosinas o uno rosalindniano con 15% de adeninas, 25% de citosinas y 10% de rowinas? ¿Cuál de los dos ADN sería más rico en purinas?
b) (0,8 puntos) A partir de la muestra de células, usted aísla un ARN mensajero rosalindniano y su secuencia de nucleótidos es la siguiente: 5’-CCAUGGAGRCURUCLRAGUAUAAGCCGA-3’. Escriba la secuencia del ADN de doble hebra que ha originado este ARN mensajero e indique la orientación de cada hebra. Además, asumiendo que los codones de iniciación y de terminación terráqueos tienen la misma función en los ARN mensajeros rosalindnianos, indique el número de codones de este ARN mensajero que codifican aminoácidos, sabiendo que el codón STOP en el ARN se lee como UAA.
c) (0,6 puntos) Por último, usted demuestra que al aislar pre-ARN mensajero de células vegetales terrestres e introducirlo en el núcleo de células vegetales rosalindnianas, se sintetiza la proteína terrestre. Describa brevemente los principales eventos que deben tener lugar en el proceso de maduración del pre-ARNm terrestre introducido en el núcleo rosalindniano.
~ Reglas de Chargaff, transcripción y maduración | genetica-molecular expresion codigo-genetico
> Cada base trae a su pareja en la misma cantidad. Y separar las hebras cuesta más cuantos más puentes de hidrógeno haya.
%s dib 100 56 | caja a 22 12 16 9 ambar A & caja t 44 12 16 9 azul T & linea 30 10.5 36 10.5 tinta & linea 30 13.5 36 13.5 tinta & t 74 12 2 puentes | caja l 22 28 16 9 lila L & caja r 44 28 16 9 lima R & linea 30 26.5 36 26.5 tinta & linea 30 29.5 36 29.5 tinta & t 74 28 2 puentes :: La pareja nueva se sujeta como la A con la T | caja g 22 44 16 9 rojo G & caja c 44 44 16 9 verde C & linea 30 41.5 36 41.5 tinta & linea 30 44 36 44 tinta & linea 30 46.5 36 46.5 tinta & t 74 44 3 puentes :: Cuantas más G y C, más cuesta separar las hebras
## a)
- En el terráqueo: A = T = 20 % y C = G = 30 %. Suman 100 %. El 60 % son G y C, con tres puentes. ^2
- En el rosalindniano: A = T = 15 %, C = G = 25 %, R = L = 10 %. Solo el 50 % son G y C; el resto se une con dos puentes. ^1
- Menos puentes, menos calor hace falta para separarlo: funde antes el **rosalindniano**.
- Purinas: 20 + 30 = 50 % en el terráqueo (A y G); 15 + 25 + 10 = 50 % en el otro (A, G y L).
= El rosalindniano funde a menos temperatura; purinas, las mismas
+ 0.3 | El rosalindniano, porque tiene menos G–C (50 % frente a 60 %), que se unen con tres puentes | rosalindniano, puentes/tres
+ 0.3 | Los dos tienen el 50 % de purinas: siempre hay tantas purinas como pirimidinas | 50/igual/mismo/misma/ninguno
## b)
- La hebra codificante es igual que el ARN, con T donde pone U: 5’-CCATGGAGRCTRTCLRAGTATAAGCCGA-3’.
- La hebra molde es la complementaria, en sentido contrario: 3’-GGTACCTCLGALAGRLTCATATTCGGCT-5’.
- Se busca AUG y se lee de tres en tres: AUG · GAG · RCU · RUC · LRA · GUA · **UAA**.
- El UAA es el final y no pone aminoácido.
= 6 codones que codifican aminoácidos
+ 0.25 | Hebra codificante: 5’-CCATGGAGRCTRTCLRAGTATAAGCCGA-3’ | ccatggagrctrtclragtataagccga
+ 0.25 | Hebra molde: 3’-GGTACCTCLGALAGRLTCATATTCGGCT-5’ | ggtacctclgalagrltcatattcggct
+ 0.3 | Seis codones, del AUG al anterior al UAA | 6/seis
## c)
- **Caperuza** en el extremo 5’: una guanosina modificada que protege el ARN y ayuda a que el ribosoma lo reconozca.
- **Cola poli-A** en el extremo 3’: unas 200 adeninas que lo protegen y le ayudan a salir del núcleo.
- **Corte y empalme** (*splicing*): se quitan los intrones y se unen los exones, que son los que codifican.
= Caperuza, cola poli-A y eliminación de intrones
+ 0.2 | Caperuza en 5’ (guanosina metilada) | caperuza/guanosina/cap
+ 0.2 | Cola de poli-A en 3’ | poli/adeninas
+ 0.2 | Se eliminan los intrones y se empalman los exones | intrones, exones
! Las dos hebras del ADN van en sentidos contrarios. Una secuencia sin sus 5’ y 3’ está a medias.
# 3A | 2 | El metabolismo | La alpinista que se queda sin oxígeno
Una alpinista asciende a gran altitud, donde la concentración de oxígeno en el aire disminuye. A las pocas horas, comienza a sentirse fatigada y con dificultad para mantener el ritmo de marcha.
a) (0,4 puntos) Indique el proceso metabólico que se ve limitado en estas condiciones de hipoxia y el orgánulo donde se produce este proceso metabólico.
b) (0,4 puntos) Indique qué molécula energética fundamental disminuye por la limitación de oxígeno y cómo afecta al metabolismo.
c) (0,6 puntos) Nombre qué ruta metabólica anaerobia se activa en las células de la alpinista debido a una reducción de la concentración de oxígeno. Indique en qué compartimento celular se produce esta ruta anaerobia y nombre el producto final que se acumula.
d) (0,6 puntos) Indique las diferencias entre el metabolismo anaerobio y el aerobio en animales, en cuanto a eficiencia energética y a los diferentes aceptores finales de electrones en ambos procesos.
~ Respiración y fermentación | respiracion metabolismo
> El oxígeno solo hace una cosa en la célula: recoger los electrones al final de la cadena. Si falta, se atasca todo lo que va antes.
%s respira electrones | protones | atp | agua :: El oxígeno recoge los electrones: sin él, la cadena se para
## a)
- La **respiración celular aerobia**, y dentro de ella la cadena de transporte de electrones y la fosforilación oxidativa, que necesita el oxígeno. ^3
- Ocurre en la **mitocondria**, en su membrana interna.
+ 0.2 | Respiración celular (cadena respiratoria, fosforilación oxidativa) | respiracion/cadena/fosforilacion oxidativa
+ 0.2 | En la mitocondria | mitocondria
## b)
- Baja el **ATP**. ^2
- Con menos ATP se frena todo lo que gasta energía: la contracción de los músculos, el transporte activo y la síntesis de moléculas. De ahí la fatiga.
+ 0.2 | El ATP | atp
+ 0.2 | Se frenan los procesos que gastan energía: contracción, transporte activo, biosíntesis | contraccion/musculo/transporte activo/sintesis/anabol/energia
## c)
- La **fermentación láctica**: la glucosa da piruvato en la glucólisis y el piruvato pasa a lactato.
- En el **citosol**.
- Se acumula **ácido láctico** (lactato). Al hacerlo se recupera el $\mathrm{NAD^{+}}$, y la glucólisis puede seguir.
+ 0.2 | Fermentación láctica | lactica
+ 0.2 | En el citosol (hialoplasma) | citosol/hialoplasma/citoplasma
+ 0.2 | Ácido láctico o lactato | lactico/lactato
## d)
- **Eficiencia**: con oxígeno, la glucosa se degrada entera, hasta $\mathrm{CO_{2}}$ y agua, y da entre 30 y 38 ATP según cómo se cuente. Sin él, solo 2, los de la glucólisis.
- **Aceptor final**: en la vía aerobia, el **oxígeno**, que da agua. En la anaerobia, una molécula orgánica, el **piruvato**, que da lactato.
+ 0.3 | Aerobio, 30–38 ATP por glucosa; anaerobio, 2 | 2/dos, 30/32/36/38
+ 0.3 | Aceptor final: el $\mathrm{O_2}$ en el aerobio y el piruvato en el anaerobio | oxigeno/o2, piruvato/organic
! La fermentación no da ATP por sí misma: los 2 son de la glucólisis. Lo que hace es devolverle el $\mathrm{NAD^{+}}$.
# 3B | 2 | El metabolismo | La fotosíntesis y su tope
En relación con la fotosíntesis:
[curva -4 95 -5 63 3.3 4.4 10 10 | 0,0,1.6 10,15.5,1.55 20,30,1.35 30,41.5,0.95 40,49,0.45 50,51.5,0.13 60,52.7,0.07 70,53.2,0.03 82,53.4,0 | Asimilación de CO₂ (µmol por metro cuadrado y segundo) frente a la concentración ambiental de CO₂ (Pa): sube casi recta hasta 30 Pa, se curva y desde 50 Pa se queda en unos 53]
a) (0,8 puntos) Nombre las dos fases principales de la fotosíntesis, indicando los compartimentos concretos del orgánulo donde se producen.
b) (0,6 puntos) Indique en qué fase de la fotosíntesis se forman el ATP y el NADPH y cuál es la función de ambas biomoléculas en este proceso metabólico.
c) (0,6 puntos) Interprete la gráfica adjunta relacionándola con la actividad fotosintética de una planta. Indique la enzima implicada en este proceso.
~ Fases de la fotosíntesis y saturación por CO₂ | fotosintesis enzimas
> La primera fase carga las pilas con luz; la segunda las gasta para fabricar azúcar. La gráfica mide la segunda.
%s tilacoide luz | agua | protones | atp :: La fase luminosa deja hechos el ATP y el NADPH
## a)
- **Fase luminosa** (dependiente de la luz): en la membrana de los **tilacoides**. ^0
- **Fase oscura** (ciclo de Calvin, no depende directamente de la luz): en el **estroma**.
= Luminosa, en los tilacoides; oscura, en el estroma
+ 0.4 | Fase luminosa, en la membrana de los tilacoides | luminosa/dependiente de la luz, tilacoide
+ 0.4 | Fase oscura o ciclo de Calvin, en el estroma | oscura/calvin, estroma
## b)
- Los dos se forman en la **fase luminosa**. ^3
- Se gastan en el ciclo de Calvin: el **ATP** pone la energía y el **NADPH**, los electrones (el poder reductor) para convertir el $\mathrm{CO_{2}}$ en azúcar.
+ 0.2 | En la fase luminosa | luminosa
+ 0.2 | El ATP aporta energía para el ciclo de Calvin | energia
+ 0.2 | El NADPH aporta poder reductor: reduce el $\mathrm{CO_2}$ | reductor/electrones/reduce/reducir
## c)
- Al principio, cuanto más $\mathrm{CO_{2}}$ hay, más se asimila: el $\mathrm{CO_{2}}$ es lo que limita.
- Hacia 40 o 50 Pa la curva se aplana, en unas 53 µmol por metro cuadrado y segundo. Añadir más $\mathrm{CO_{2}}$ ya no sirve.
- La enzima está **saturada**: todos sus centros activos están ocupados (o falta ATP y NADPH, porque no llega más luz).
- La enzima es la **rubisco** (ribulosa-1,5-bisfosfato carboxilasa oxigenasa), que fija el $\mathrm{CO_{2}}$.
+ 0.2 | A más $\mathrm{CO_2}$, más fotosíntesis, mientras es lo que limita | aumenta/sube/limita/crece
+ 0.2 | Llega un punto en que se satura y no sube más | satura/constante/meseta/maximo
+ 0.2 | La enzima es la rubisco | rubisco/ribulosa
! «Fase oscura» no quiere decir de noche. Ocurre de día, porque necesita el ATP y el NADPH que acaban de salir de la luz.
# 4A | 2 | Microbios y defensas | La PCR, paso a paso
Respecto a la Reacción en Cadena de la Polimerasa (PCR):
a) (0,2 puntos) Explique en qué consiste la Reacción en Cadena de la Polimerasa.
b) (0,6 puntos) Indique cuántas etapas tiene cada ciclo de PCR y describa brevemente qué ocurre en cada una de ellas.
c) (0,4 puntos) Explique qué sucedería si se añade a la reacción una ADN polimerasa obtenida de una bacteria que no es termorresistente (que no es termófila).
d) (0,4 puntos) Explique por qué la PCR requiere cebadores o *primers*.
e) (0,4 puntos) Cite dos aplicaciones de esta técnica.
~ La PCR | biotecnologia genetica-molecular
> Es copiar ADN dentro de un tubo. Lo que en la célula hacen las enzimas para abrir la hélice, aquí lo hace el calor.
%s pcr separa | ceba | copia | cuenta
## a)
- Es una técnica para fabricar en el laboratorio millones de copias de un fragmento de ADN, a partir de muy poca cantidad.
+ 0.2 | Obtener muchas copias (amplificar) de un fragmento de ADN | copias/amplific
## b)
- Tres, y se repiten entre 25 y 35 veces:
- **Desnaturalización**, a unos 95 °C: se rompen los puentes de hidrógeno y las dos hebras se separan. ^0
- **Hibridación**, entre 50 y 65 °C: los cebadores se unen a los extremos del fragmento. ^1
- **Extensión**, a 72 °C: la ADN polimerasa alarga los cebadores y copia cada hebra. ^2
- Y vuelta a empezar: en cada ciclo se **dobla** el número de copias. ^3
+ 0.2 | Desnaturalización: el calor separa las dos hebras | desnaturaliza, hebras/cadenas
+ 0.2 | Hibridación: los cebadores se unen por complementariedad | hibrida/alineamiento/annealing, cebador/primer
+ 0.2 | Extensión: la polimerasa sintetiza la hebra complementaria | extension/elongacion/sintesis, polimerasa
## c)
- A 95 °C, una polimerasa normal se desnaturaliza: pierde su forma y con ella su función.
- Solo habría copias, como mucho, hasta la primera subida de temperatura. Habría que añadir enzima nueva en cada ciclo.
- Por eso se usa la *Taq* polimerasa, de una bacteria que vive en aguas termales.
+ 0.2 | La enzima se desnaturaliza con el calor | desnaturaliza/pierde
+ 0.2 | No habría amplificación (o habría que añadir enzima en cada ciclo) | no se/no habria/añadir/detiene/para
## d)
- La ADN polimerasa no sabe empezar de cero: solo añade nucleótidos al extremo 3’ de una cadena que ya existe. El cebador le da ese extremo.
- Además, los cebadores marcan por dónde empieza y dónde acaba el fragmento que se quiere copiar.
+ 0.2 | La polimerasa necesita un extremo 3’ libre para empezar | 3’/3'/extremo/empezar/iniciar
+ 0.2 | Delimitan el fragmento que se amplifica | delimita/fragmento/region/marca
## e)
- Diagnóstico de infecciones (la prueba de la covid-19), identificación de personas en una investigación policial, pruebas de paternidad, detección de enfermedades genéticas o estudio de ADN antiguo.
+ 0.2 | Una aplicación | diagnostic/forense/paternidad/policia/covid/genetic/antiguo/clonar/secuenci
+ 0.2 | Otra distinta
! La hibridación no la hace la polimerasa: los cebadores se unen solos, por complementariedad, al bajar la temperatura.
# 4B | 2 | Microbios y defensas | Las levaduras hacen el vino
Respecto a la biotecnología y su aplicación en la elaboración del vino:
a) (0,2 puntos) Indique qué tipo de organismos se utilizan en el proceso metabólico de la elaboración del vino.
b) (0,8 puntos) Defina el proceso metabólico que se lleva a cabo en la elaboración del vino. Indique el sustrato empleado y los productos químicos que se obtienen.
c) (0,2 puntos) Indique la localización celular donde se llevan a cabo las reacciones químicas en los organismos implicados en la obtención del vino.
d) (0,6 puntos) Indique qué consecuencia tendría la entrada accidental de aire en el fermentador durante el proceso de elaboración del vino. Razone brevemente qué proceso metabólico se vería favorecido en dichas condiciones y cuál sería la consecuencia.
e) (0,2 puntos) Cite otro ejemplo de aplicación de la biotecnología en la industria alimentaria en el que se empleen los mismos organismos que se utilizan en la elaboración del vino.
~ Fermentación alcohólica | bacterias respiracion biotecnologia
> Una levadura puede vivir con oxígeno y sin él. Con oxígeno respira y le saca más energía al azúcar; sin él, fermenta y deja alcohol.
%s dib 100 56 | poli #cfeaf8 30,14 70,14 70,50 30,50 & linea 30 8 30 50 tinta & linea 30 50 70 50 tinta & linea 70 50 70 8 tinta & bola l1 40 40 3.4 ambar & bola l2 52 44 3.4 ambar & bola l3 61 37 3.4 ambar & t 50 55 levaduras & caja az 50 24 18 6 rosa glucosa :: Azúcar de la uva y levaduras, sin aire | flecha 72 30 82 30 rojo & T 90 30 etanol & bola c1 44 16 1.8 papel & bola c2 54 14 1.8 papel & bola c3 60 18 1.8 papel & t 52 5 $\mathrm{CO_2}$ & vibra c1 0 1 & vibra c2 0 1.2 & vibra c3 0 1 :: Fermentan: el azúcar pasa a etanol y CO₂ | bola o1 14 14 3 rojo O₂ & bola o2 14 26 3 rojo O₂ & flecha 18 20 28 20 rojo :: Si entra aire, respiran: menos alcohol y más levaduras
## a)
- **Levaduras**, hongos de una sola célula: sobre todo *Saccharomyces cerevisiae*. ^0
+ 0.2 | Levaduras (hongos unicelulares) | levadura/saccharomyces
## b)
- Es la **fermentación alcohólica**: una degradación incompleta de los azúcares, sin oxígeno, en la que el aceptor final de los electrones es una molécula orgánica. ^1
- **Sustrato**: la glucosa (y la fructosa) del mosto.
- **Productos**: etanol y $\mathrm{CO_{2}}$, y 2 ATP para la levadura.
+ 0.3 | Fermentación alcohólica: degradación de azúcares sin oxígeno | alcoholica, oxigeno/anaerobi/incompleta
+ 0.2 | Sustrato: glucosa (o los azúcares de la uva) | glucosa/fructosa/azucar
+ 0.3 | Productos: etanol y $\mathrm{CO_2}$ | etanol/alcohol etilico, co2/dioxido
## c)
- En el **citosol**, igual que la glucólisis.
+ 0.2 | En el citosol | citosol/hialoplasma/citoplasma
## d)
- Con oxígeno, la levadura pasa a la **respiración aerobia**, que le da mucho más ATP por cada glucosa. ^2
- El azúcar acaba en $\mathrm{CO_{2}}$ y agua en vez de en etanol: el vino saldría con poco alcohol y habría más levaduras.
- Además, con aire crecen las bacterias del ácido acético, que convierten el etanol en vinagre.
+ 0.3 | Se favorece la respiración aerobia, porque da más energía | respiracion
+ 0.3 | Se produce menos etanol (o el vino se avinagra) | menos/disminuye/baja/vinagre/acetico/no se produc
## e)
- El pan: el $\mathrm{CO_{2}}$ hincha la masa. O la cerveza, a partir de la malta de cebada.
+ 0.2 | El pan o la cerveza | pan/cerveza/sidra/reposteria
! El vinagre no lo hacen las levaduras, sino bacterias, y necesitan oxígeno. No es otra fermentación alcohólica.
# 5A | 2 | Microbios y defensas | Cuatro tipos de trasplante
En relación con los trasplantes:
a) (0,2 puntos) Explique en qué consiste un trasplante de órganos.
b) (1,2 puntos) Mencione y explique brevemente los cuatro tipos distintos de trasplante de órganos en función de la relación entre donante y receptor.
c) (0,6 puntos) En ocasiones, se debe tratar al paciente con fármacos inmunosupresores antes y después de un trasplante. Indique para qué se administran estos fármacos y explique brevemente por qué.
~ Trasplantes y rechazo | vacunas inmunologia
> Los cuatro van de más parecido a menos: uno mismo, un gemelo, otra persona y otra especie. El riesgo de rechazo sube en ese orden.
%s dib 100 56 | fig p1 14 48 26 azul persona & arco 14 22 6 20 160 rojo & t 14 9 Auto :: De una persona a sí misma: sin rechazo | fig p2 34 48 26 azul persona & fig p3 44 48 26 azul persona & flecha 36 20 42 20 rojo & t 39 9 Iso :: Entre gemelos idénticos: mismos genes | fig p4 60 48 26 azul persona & fig p5 70 48 26 verde persona & flecha 62 20 68 20 rojo & t 65 9 Alo :: Entre dos personas distintas: el más frecuente | fig p6 95 48 26 azul persona & fig p7 83 47 15 tierra toro & flecha 86 30 92 28 rojo & t 88 9 Xeno :: De otra especie: el rechazo más fuerte
## a)
- Es sustituir un órgano o un tejido que no funciona por otro sano, que viene de un donante.
+ 0.2 | Sustituir un órgano dañado por otro sano, de un donante | sustitu/reemplaz/cambiar/organo
## b)
- **Autotrasplante** (autoinjerto): donante y receptor son la misma persona. Por ejemplo, piel de la pierna para una quemadura. ^0
- **Isotrasplante**: entre dos personas genéticamente idénticas, gemelos univitelinos. ^1
- **Alotrasplante**: entre dos individuos de la misma especie con genes distintos. Es el más habitual. ^2
- **Xenotrasplante**: el donante es de otra especie, como una válvula de corazón de cerdo o de vaca. ^3
+ 0.3 | Autotrasplante: la misma persona | autotrasplante/autoinjerto/autologo, misma/mismo
+ 0.3 | Isotrasplante: entre gemelos idénticos | isotrasplante/isoinjerto/isogenic, gemelos/identic
+ 0.3 | Alotrasplante: entre dos individuos de la misma especie | alotrasplante/aloinjerto/alogenic, especie
+ 0.3 | Xenotrasplante: entre especies distintas | xenotrasplante/xenoinjerto, especie
## c)
- Se dan para **evitar el rechazo**.
- Las células del órgano llevan en su membrana unas proteínas (MHC o HLA) distintas de las del receptor. Los linfocitos T las reconocen como extrañas y las atacan.
- Los inmunosupresores frenan esa respuesta. A cambio, el paciente queda más expuesto a las infecciones.
+ 0.3 | Para evitar el rechazo del órgano | rechazo
+ 0.3 | El sistema inmunitario reconoce como extrañas las moléculas MHC/HLA del donante | mhc/hla/histocompatibilidad/extrañ/ajen/antigeno
! No digas solo «para que no lo rechace». La segunda mitad de los puntos está en el porqué: las moléculas del donante son distintas.
# 5B | 2 | Microbios y defensas | La segunda vez, más rápido y más fuerte
En relación con la respuesta inmunitaria:
%e dib 100 60 | linea 8 6 8 50 tinta & linea 8 50 98 50 tinta & t 16 3 anticuerpos en sangre & t 84 57 tiempo (semanas) & t 16 53.5 1 & t 24 53.5 2 & t 32 53.5 3 & t 40 53.5 4 & t 48 53.5 5 & t 56 53.5 6 & t 64 53.5 7 & t 72 53.5 8 & t 80 53.5 9 & curva naranja 17.6,48 22,41 29.6,37 36,40 42,45 52.8,49 60,45 66,38 71,36 80,40 90,47 & curva azul 20.8,48 27,45 34.4,43.5 41.6,46.5 48,49 54.4,45 60,34 66,21 72,14 78,12.5 88,15 97,18 & flecha 10 24 10 34 rojo & t 17 19 1.ª exposición & flecha 48 24 48 34 rojo & t 42 19 2.ª exposición & t 88 33 anticuerpo 1 & t 88 9 anticuerpo 2
a) (0,4 puntos) Explique cuál es el mecanismo por el que se produce una alta especificidad entre un antígeno y un anticuerpo.
b) (0,4 puntos) Mencione qué proceso ocurre tras la inactivación del antígeno por un anticuerpo y cómo se llaman las células implicadas.
c) (0,4 puntos) Como se observa en la gráfica, tras la segunda exposición a un antígeno, el periodo de latencia es menor y la respuesta para el anticuerpo 2 es más intensa. Explique por qué se produce este fenómeno.
d) (0,4 puntos) Mencione cuáles son los anticuerpos con mayor concentración tras la primera y segunda exposición a un antígeno (anticuerpos 1 y 2, respectivamente).
e) (0,4 puntos) Algunas inmunodeficiencias congénitas impiden la producción de grandes cantidades de linfocitos de memoria. Razone cómo será la respuesta a sucesivas infecciones de un antígeno en este caso.
~ Anticuerpos y memoria | anticuerpos vacunas inmunologia
> La primera vez hay que encontrar el linfocito que encaja y multiplicarlo. La segunda, ya hay muchos esperando.
%s defensa come | avisa | anticuerpos | memoria
## a)
- El anticuerpo tiene en la punta de sus brazos una **región variable** (el paratopo), con una forma que solo encaja con una parte concreta del antígeno, el **epítopo**. ^2
- Encajan como una llave en su cerradura, y se sujetan con uniones débiles.
+ 0.2 | La región variable del anticuerpo (paratopo) se une a una parte del antígeno (epítopo) | variable/paratopo/epitopo/determinante
+ 0.2 | Encajan por la forma: son complementarios, como llave y cerradura | complementari/llave/forma/encaja
## b)
- La **fagocitosis**: el anticuerpo marca al antígeno (opsonización) y las células lo comen y lo destruyen.
- Las hacen los **fagocitos**: macrófagos y neutrófilos. ^0
+ 0.2 | Fagocitosis | fagocitosis/fagocit
+ 0.2 | Macrófagos y neutrófilos | macrofago/neutrofilo
## c)
- En la primera exposición quedan **linfocitos B de memoria**, específicos para ese antígeno, que duran años. ^3
- En la segunda, ya hay muchos: se activan enseguida, se dividen y producen anticuerpos antes y en mayor cantidad. Es la **respuesta secundaria**.
+ 0.2 | Quedan linfocitos de memoria de la primera vez | memoria
+ 0.2 | Se activan más rápido y producen más anticuerpos (respuesta secundaria) | rapid/secundaria/antes/mas anticuerpos
## d)
- Tras la primera, la **IgM**. Tras la segunda, la **IgG**.
= Anticuerpo 1, IgM; anticuerpo 2, IgG
+ 0.2 | Primera exposición: IgM | igm
+ 0.2 | Segunda exposición: IgG | igg
## e)
- Sin linfocitos de memoria, cada infección es como la primera: larga latencia, pocos anticuerpos y sobre todo IgM.
- La persona volvería a enfermar con el mismo microbio, y las vacunas le protegerían poco.
+ 0.2 | Cada respuesta sería como la primaria | primaria/primera
+ 0.2 | Lenta y débil: volvería a enfermar | lenta/debil/menor/enferma/tarda
! La IgG también sale en la primera respuesta, pero poca y más tarde. Mira la gráfica: es la línea que sube despacio y se queda baja.
`);
PAU.examen('biologia', '26o', 2026, 'Ordinaria', 'https://www.ucm.es/file/biolog%C3%8Da-27', String.raw`
# 1 | 2 | Microbios y defensas | Linfocitos entrenados contra el cáncer
La inmunoterapia es un tratamiento que refuerza el sistema inmunitario de una persona para combatir enfermedades como el cáncer. Entre las distintas técnicas de inmunoterapia destaca el uso de las llamadas células CAR-T. Esta terapia usa linfocitos T de la sangre del propio paciente que se modifican, mediante técnicas de ingeniería genética, para expresar una proteína que reconozca de manera específica un antígeno de células cancerosas. Así, una vez reintroducidas en el paciente, las células CAR-T pueden encontrar y destruir las células cancerosas según el esquema que se muestra en la imagen:
%e dib 100 78 | caja sa 8 18 6 16 rojo & t 8 31 sangre & flecha 13 18 20 18 tinta & bola li 28 18 7 #cfeaf8 & bola nu 28 18 3.4 lila & t 28 31 linfocito T & arco 53 18 6 0 360 azul & arco 53 18 6 20 100 rojo & T 53 7 **B** & flecha 45 18 37 18 tinta & arco 73 12 5 60 380 azul & flecha 66 14 60 16 tinta & arco 92 9 5 0 360 azul & T 92 21 **A** & flecha 86 10 79 11 tinta & T 82 6 **1** & arco 72 30 5 20 100 rojo & t 72 36 gen & flecha 67 27 60 22 tinta & curva verde 88,26 92,30 88,34 92,38 88,42 & curva naranja 92,26 88,30 92,34 88,38 92,42 & t 90 46 ADN & flecha 85 33 79 30 tinta & T 82 27 **1** & flecha 28 34 28 44 tinta & bola c1 24 54 5 #cfeaf8 & bola c2 33 54 5 #cfeaf8 & bola c3 28 62 5 #cfeaf8 & linea 24 49 24 46 rojo & linea 33 49 33 46 rojo & linea 28 67 28 70 rojo & t 28 75 células CAR-T & flecha 40 57 48 57 tinta & fig pa 55 67 20 azul persona & t 55 71 paciente & flecha 62 57 70 57 tinta & bola d1 77 57 5 #cfeaf8 & linea 82 57 84 57 rojo & bola d2 90 57 6 tierra & t 84 68 célula cancerosa
a) (0,8 puntos) Mencione y describa el procedimiento de ingeniería genética mostrado en la imagen, nombrando las moléculas “A” y “B”, así como las que llevan a cabo el proceso “1”.
b) (0,6 puntos) Uno de los problemas actuales de las terapias CAR-T es su baja eficacia. Para mejorarla, se está experimentando con técnicas que editan el genoma de los linfocitos T, inactivando algunos de sus genes. Indique qué técnica biotecnológica sería adecuada para este tipo de edición génica y explique brevemente en qué consiste.
c) (0,4 puntos) La modificación genética se puede realizar en cualquier clase de linfocitos T. Justifique, de acuerdo con su función, qué clase de linfocito T sería la óptima para destruir células cancerosas.
d) (0,2 puntos) ¿Qué tipo de respuesta inmunitaria se produciría si, por error, se introdujera en las células T una secuencia de ADN que expresara una proteína que reconociera por igual a las células cancerosas y a las no cancerosas?
~ ADN recombinante, CRISPR y linfocitos T | biotecnologia anticuerpos vacunas
> Sigue las flechas de derecha a izquierda: un círculo se abre, un gen se corta, se pegan y el resultado entra en el linfocito.
%s plasmido corta :: La misma enzima de restricción corta el gen y el plásmido | pega :: La ligasa los une: el plásmido B entra en el linfocito T
## a)
- Es la **técnica del ADN recombinante** (clonación de un gen en un vector): se une un gen a un ADN que lo lleva dentro de la célula.
- **A** es un plásmido, un ADN circular que sirve de vector. ^0
- **1**: las **enzimas de restricción** cortan el plásmido y el ADN por la misma secuencia y dejan extremos que encajan.
- La **ADN ligasa** pega el gen en el plásmido: sale **B**, el plásmido recombinante. ^1
- B se mete en los linfocitos T, que fabrican la proteína nueva y la ponen en su membrana.
+ 0.2 | Técnica del ADN recombinante: insertar un gen con un vector | recombinante/clonacion/vector
+ 0.2 | A: plásmido (vector) | plasmido/vector
+ 0.2 | 1: enzimas (endonucleasas) de restricción, que cortan | restriccion/endonucleasa
+ 0.2 | B: plásmido recombinante, unido por la ligasa | recombinante/ligasa
## b)
- **CRISPR-Cas9**.
- Un ARN guía, complementario del gen que se quiere tocar, lleva hasta él a la enzima Cas9, que corta las dos hebras.
- Al reparar el corte, la célula comete errores y el gen queda inactivado. También se puede dar un molde para cambiarlo.
+ 0.2 | CRISPR-Cas9 | crispr
+ 0.2 | Un ARN guía reconoce la secuencia por complementariedad | arn guia/guia
+ 0.2 | La nucleasa Cas9 corta el ADN y el gen se inactiva al repararse | corta/corte, cas9/nucleasa
## c)
- Los **linfocitos T citotóxicos** (T8, CD8⁺).
- Su trabajo es justo ese: reconocen una célula infectada o tumoral y la matan, con perforinas y granzimas que la llevan a la apoptosis. Los colaboradores solo activan a otras células.
+ 0.2 | Los T citotóxicos (CD8) | citotoxic/cd8/t8
+ 0.2 | Porque destruyen directamente las células tumorales o infectadas | destruy/mata/lisis/perforina/apoptosis
## d)
- Una respuesta **autoinmune**: atacarían también a las células sanas del propio cuerpo.
+ 0.2 | Autoinmune | autoinmun
! El plásmido es la herramienta y el gen, el pasajero. No digas que las enzimas de restricción «pegan»: cortan. Quien pega es la ligasa.
# 2A | 2 | La base molecular | Cuatro moléculas por su dibujo
En relación con las biomoléculas:
%e dib 100 86 | T 10 8 **A** & poli papel 14,24 20,14 32,14 38,24 32,33 20,33 & t 34 14 O & linea 20 14 20 9 tinta & t 20 7 CH₂OH & t 9 25 HO & t 43 25 OH & t 32 39 OH & t 21 28 OH | T 84 7 **B** & poli papel 62,22 74,14 86,22 82,33 66,33 & t 74 14 O & linea 62 22 60 12 tinta & t 60 9 CH₂OH & t 92 18 OH & t 66 39 OH & t 82 39 H | T 16 48 **C** & poli papel 6,66 18,58 30,66 26,77 10,77 & t 18 58 O & linea 6 66 5 56 tinta & t 8 53 CH₂OH & t 36 62 OH & t 10 83 OH & t 26 83 OH | T 66 48 **D** & bola f1 46 62 3.2 ambar P & bola f2 54 62 3.2 ambar P & bola f3 62 62 3.2 ambar P & linea 49 62 51 62 tinta & linea 57 62 59 62 tinta & linea 65 62 69 66 tinta & poli papel 69,68 76,63 83,68 81,75 71,75 & t 76 63 O & t 71 81 OH & t 81 81 OH & linea 83 68 86 60 tinta & caja ad 88 56 20 8 verde adenina
a) (0,8 puntos) Cite el nombre de las cuatro moléculas representadas: “A”, “B”, “C” y “D”. No es necesario concretar sus formas isoméricas pero sí identificar con precisión el nombre de la molécula.
b) (0,6 puntos) Indique un polímero en el que se podría encontrar la molécula “A”. Cite un polímero en el que se podría encontrar la molécula “B”. Nombre un polímero en el que se podría encontrar la molécula “C”.
c) (0,2 puntos) ¿Qué tipo de base nitrogenada está representada en la molécula “D”?
d) (0,4 puntos) Explique brevemente dos funciones diferentes de la molécula “D”.
~ Monosacáridos y ATP | glucidos-lipidos enzimas metabolismo
> B y C son casi iguales: cinco carbonos. La diferencia está abajo a la derecha: donde C lleva OH, B solo lleva H.
%s une nucleotido
## a)
- **A**: seis carbonos en un anillo de seis lados. Glucosa.
- **B**: cinco carbonos, y le falta un OH en el carbono 2. Desoxirribosa.
- **C**: igual, pero con su OH. Ribosa.
- **D**: tres fosfatos, ribosa y adenina. ATP (adenosín trifosfato).
= Glucosa, desoxirribosa, ribosa y ATP
+ 0.2 | A: glucosa | glucosa/glucopiranosa
+ 0.2 | B: desoxirribosa | desoxirribosa
+ 0.2 | C: ribosa | ribosa
+ 0.2 | D: ATP | atp/adenosin
## b)
- La glucosa, en el **almidón**, el **glucógeno** o la **celulosa**.
- La desoxirribosa, en el **ADN**.
- La ribosa, en el **ARN**. ^2
+ 0.2 | A: almidón, glucógeno o celulosa | almidon/glucogeno/celulosa
+ 0.2 | B: ADN | adn
+ 0.2 | C: ARN | arn
## c)
- La adenina, que tiene dos anillos: es una base **púrica**.
+ 0.2 | Púrica (purina) | puric/purina
## d)
- Es la **moneda de energía** de la célula: al romper el enlace de su último fosfato libera energía para la contracción, el transporte activo o la síntesis.
- Es uno de los cuatro nucleótidos con los que se fabrica el **ARN**. También cede su fosfato a otras moléculas (las fosforila) para activarlas.
+ 0.2 | Almacena y cede energía para las reacciones de la célula | energia
+ 0.2 | Precursor del ARN, o donador de fosfato en las fosforilaciones, o origen del AMP cíclico | arn/fosforila/fosfato/amp
! «Azúcar» no basta en a): se pide el nombre preciso. Y ribosa y desoxirribosa no son lo mismo.
# 2B | 2 | La base molecular | Los fosfatos, por todas partes
Los seres vivos disponen de sistemas de regulación del pH como el tampón fosfato, que actúa intracelularmente, y el tampón bicarbonato, que lo hace a nivel extracelular. Por otra parte, los fosfatos pueden ser componentes de varios tipos de moléculas orgánicas.
a) (0,6 puntos) Explique qué le ocurriría a la célula si no tuviera estos sistemas de regulación, indicando qué tipos de moléculas se verían especialmente afectadas y de qué manera.
b) (0,8 puntos) Indique cuatro tipos de moléculas orgánicas que contengan fosfatos.
c) (0,6 puntos) ¿Qué tipo de monómeros pueden establecer el enlace fosfodiéster? ¿Qué grupos funcionales intervienen en la formación de este enlace?
~ Tampones, fosfatos y enlace fosfodiéster | biomoleculas proteinas enzimas
> Cambiar el pH es cambiar las cargas de las proteínas, y con ellas la forma. Una enzima sin su forma no trabaja.
%s proteina terciaria | desnatura :: Con otro pH, la proteína pierde su forma y su función
## a)
- El pH cambiaría con cada ácido o base que produce el metabolismo, y la célula no lo aguantaría.
- Las más afectadas son las **proteínas**, y entre ellas las **enzimas**: cambian las cargas de sus aminoácidos, se rompen los enlaces débiles que mantienen su forma y se **desnaturalizan**. ^1
- Sin forma no hay función: las reacciones del metabolismo se paran y la célula puede morir.
+ 0.2 | El pH variaría y se alteraría el metabolismo | ph
+ 0.2 | Las proteínas, sobre todo las enzimas | proteina/enzima
+ 0.2 | Se desnaturalizan y pierden su función | desnaturaliz/forma/estructura/funcion
## b)
- **Ácidos nucleicos** (ADN y ARN).
- **Nucleótidos libres**, como el ATP, el GTP o el $\mathrm{NADP^{+}}$.
- **Fosfolípidos** de las membranas.
- **Proteínas fosforiladas**, como la caseína de la leche. También valen los azúcares fosforilados, como la glucosa-6-fosfato.
+ 0.2 | Ácidos nucleicos, ADN o ARN | adn/arn/nucleicos
+ 0.2 | Nucleótidos como el ATP | atp/nucleotido/nad
+ 0.2 | Fosfolípidos | fosfolipido
+ 0.2 | Fosfoproteínas, o azúcares con fosfato | fosfoproteina/caseina/glucosa-6/fosforila/gliceraldehido
## c)
- Los **nucleótidos**, al unirse para formar ADN o ARN.
- Reaccionan el **grupo fosfato** del carbono 5’ de uno y el **grupo hidroxilo** (OH) del carbono 3’ del anterior. Se suelta una molécula de agua.
+ 0.2 | Los nucleótidos | nucleotido
+ 0.2 | El grupo fosfato del carbono 5’ | fosfato
+ 0.2 | El hidroxilo del carbono 3’ | hidroxilo/oh/alcohol
! Un nucleótido lleva fosfato; un nucleósido, no. Si escribes nucleósidos en c), el enlace no se puede formar.
# 3A | 2 | La célula por dentro | Ocho parejas de la membrana
En relación con las membranas biológicas y las cubiertas extracelulares:
a) (0,8 puntos) Relacione cada elemento o descripción de la columna de la izquierda con un único proceso de entre los de la derecha (no hace falta que copie el texto, solo que empareje los números y letras que identifican cada opción).
[tabla ; Elemento ; ; Proceso | 1 ; Fusión de lisosoma con vesícula endocítica ; A ; Fuerza protón motriz | 2 ; Fusión de vesículas del Golgi en la placa de división ; B ; Digestión intracelular | 3 ; Interacción específica entre un ligando extracelular y una proteína transmembrana ; C ; Mantenimiento del potencial de membrana en células animales | 4 ; Entrada de O₂ gas a favor de gradiente ; D ; Mecanismo de recepción de señales | 5 ; Entrada de glucosa a favor de gradiente ; E ; Vesícula autofágica | 6 ; Mitocondria englobada por un lisosoma ; F ; Difusión facilitada por permeasas | 7 ; Bomba de Na⁺/K⁺ ; G ; Difusión simple a través de la bicapa lipídica | 8 ; Gradiente de protones en la membrana interna mitocondrial ; H ; Formación del fragmoplasto (lámina media)]
b) (0,4 puntos) Cite dos funciones de la membrana plasmática.
c) (0,8 puntos) Cite dos componentes principales de la pared celular de células vegetales e indique dos funciones de esta estructura celular.
~ Transporte por la membrana y pared vegetal | membrana tipos-celula celula
> Empieza por las que no dudas y ve tachando. El $\mathrm{O_{2}}$ y la glucosa se diferencian en una cosa: uno cruza solo y la otra necesita puerta.
%s membrana mosaico | difusion :: Los gases como el O₂ cruzan solos | facilitada :: La glucosa necesita una permeasa | activo :: La bomba de Na⁺/K⁺ gasta ATP | endo :: Lo grande entra en una vesícula
## a)
- **1-B**: el lisosoma digiere lo que trae la vesícula.
- **2-H**: las vesículas del Golgi forman el tabique que separa las dos células vegetales.
- **3-D**: el ligando es la señal; la proteína, el receptor.
- **4-G**: el oxígeno es pequeño y apolar, cruza solo. ^1
- **5-F**: la glucosa es polar y grande, pasa por una permeasa. ^2
- **6-E**: la célula digiere una parte de sí misma.
- **7-C**: saca 3 $\mathrm{Na^{+}}$ y mete 2 $\mathrm{K^{+}}$ en cada vuelta. ^3
- **8-A**: los protones acumulados empujan para volver, y eso mueve la ATP sintasa.
= 1-B, 2-H, 3-D, 4-G, 5-F, 6-E, 7-C, 8-A
+ 0.1 | 1-B | 1b/1-b/1 b/1:b/1. b/1) b/1 - b
+ 0.1 | 2-H | 2h/2-h/2 h/2:h/2 - h
+ 0.1 | 3-D | 3d/3-d/3 d/3:d/3 - d
+ 0.1 | 4-G | 4g/4-g/4 g/4:g/4 - g
+ 0.1 | 5-F | 5f/5-f/5 f/5:f/5 - f
+ 0.1 | 6-E | 6e/6-e/6 e/6:e/6 - e
+ 0.1 | 7-C | 7c/7-c/7 c/7:c/7 - c
+ 0.1 | 8-A | 8a/8-a/8 a/8:a/8 - a
## b)
- Separa la célula de fuera y controla lo que entra y lo que sale (permeabilidad selectiva).
- Recibe señales con sus receptores y permite que unas células reconozcan a otras.
+ 0.2 | Permeabilidad selectiva: regula el paso de sustancias | permeab/paso/transporte/entra/intercambio
+ 0.2 | Recepción de señales, reconocimiento, o delimitar y proteger la célula | señal/receptor/reconoc/delimita/separa/protege
## c)
- **Componentes**: celulosa y pectinas (o hemicelulosa; lignina en las células que se endurecen).
- **Funciones**: dar forma y rigidez a la célula, e impedir que reviente cuando entra agua.
+ 0.2 | Un componente: celulosa | celulosa
+ 0.2 | Otro: pectina, hemicelulosa o lignina | pectina/hemicelulosa/lignina/suberina
+ 0.2 | Da forma, rigidez y sostén | forma/rigidez/sosten/soporte/resistencia
+ 0.2 | Evita que estalle por ósmosis, protege o une unas células con otras | estalle/estallar/reviente/osmo/turgencia/protec/protege/une/union
! Facilitada no es activa: la glucosa del 5 va a favor de gradiente y no gasta ATP.
# 3B | 2 | La célula por dentro | El pescado en sal y los garbanzos en remojo
En relación con las células eucariotas:
a) (1 punto) Indique qué estructuras celulares se encargan, en una célula eucariota, de las siguientes funciones: 1) comunicación entre células vegetales; 2) modificación y transporte de proteínas de secreción; 3) síntesis de colesterol; 4) comunicación entre células animales; 5) separación equitativa de cromosomas en la división celular.
b) (0,6 puntos) Los dos ejemplos siguientes corresponden a tejidos biológicos que han sufrido fenómenos osmóticos: A) pescado curado en sal; B) garbanzos tras el remojo (previo a la cocción). Indique en cada caso cómo es el medio externo de partida, cuál es la dirección del flujo osmótico y la situación final de las células.
c) (0,4 puntos) Indique dos diferencias entre un microscopio óptico y un microscopio electrónico de transmisión (TEM).
~ Funciones de los orgánulos, ósmosis y microscopios | celula membrana tipos-celula
> El agua va hacia donde hay más sal. Fuera del pescado hay mucha; dentro del garbanzo hay más que en el agua del grifo.
%s osmosis iso | hiper :: El pescado en sal: el agua sale y la célula se arruga | hipo :: El garbanzo en remojo: el agua entra y la célula se hincha
## a)
- 1) **Plasmodesmos**: canales que cruzan la pared.
- 2) **Aparato de Golgi** (junto con el retículo endoplasmático rugoso).
- 3) **Retículo endoplasmático liso**.
- 4) **Uniones comunicantes** (*gap*), hechas de conexones.
- 5) **Huso mitótico**, formado por microtúbulos.
+ 0.2 | 1) Plasmodesmos | plasmodesmo
+ 0.2 | 2) Aparato de Golgi | golgi
+ 0.2 | 3) Retículo endoplasmático liso | liso
+ 0.2 | 4) Uniones comunicantes o tipo *gap* | comunicante/gap/conexon/nexo
+ 0.2 | 5) Huso mitótico (microtúbulos) | huso/microtubulo
## b)
- **A)** El medio es **hipertónico**: mucha sal fuera. El agua **sale** de las células y quedan arrugadas, deshidratadas. ^1
- **B)** El medio es **hipotónico**: agua con pocas sales. El agua **entra** y las células quedan hinchadas, **turgentes**. No revientan porque tienen pared. ^2
+ 0.3 | A: medio hipertónico, el agua sale y la célula se deshidrata | hipertonic, sale/salida
+ 0.3 | B: medio hipotónico, el agua entra y la célula queda turgente | hipotonic, entra/entrada
## c)
- El óptico ilumina con **luz** visible; el TEM, con un **haz de electrones**.
- El TEM distingue detalles mucho más pequeños: aumenta cientos de miles de veces, frente a unas mil del óptico.
- También vale: con el óptico se pueden ver células vivas y en color; con el TEM no, porque la muestra va cortada y en el vacío.
+ 0.2 | Uno usa luz y el otro, electrones | luz, electrones
+ 0.2 | El TEM tiene más resolución y aumento; o solo el óptico permite ver células vivas | resolucion/aumento/vivas/color/vacio
! «Hipertónico» se dice del medio de fuera. Si escribes «la célula es hipertónica», estás diciendo lo contrario.
# 4A | 2 | Genética | Okazaki, transiciones e intrones
En relación con la genética molecular:
a) (0,4 puntos) Defina brevemente qué es un fragmento de Okazaki en la replicación del ADN.
b) (0,4 puntos) Explique brevemente la diferencia entre mutación puntual por transición y mutación puntual por transversión.
c) (0,6 puntos) Describa brevemente el inicio de la transcripción en procariotas.
d) (0,6 puntos) Describa brevemente en qué consiste el mecanismo de *splicing* o ayuste y en qué biomolécula tiene lugar. Razone si es un mecanismo propio de procariotas o de eucariotas.
~ Replicación, mutaciones y transcripción | genetica-molecular mutaciones-evolucion expresion
> La ADN polimerasa solo avanza en un sentido, de 5’ a 3’. Como las hebras van al revés una de otra, una de las dos se copia a trozos.
%s adn abre | copia | okazaki :: La hebra retrasada se copia a trozos: los fragmentos de Okazaki
## a)
- Es un trozo corto de ADN, con su cebador de ARN, que se sintetiza en la **hebra retrasada**. ^2
- Aparece porque la polimerasa solo trabaja en sentido 5’→3’ y esa hebra queda al revés. Después se quitan los cebadores y la **ligasa** une los trozos.
+ 0.2 | Fragmento corto de ADN de la hebra retrasada | retrasada/retardada/discontinua
+ 0.2 | Se debe a que la polimerasa solo copia en sentido 5’→3’, o lo une después la ligasa | 5/sentido/ligasa
## b)
- **Transición**: se cambia una base por otra del **mismo tipo**, púrica por púrica (A ↔ G) o pirimidínica por pirimidínica (C ↔ T).
- **Transversión**: se cambia por una del **otro tipo**, púrica por pirimidínica o al revés (A ↔ C, por ejemplo).
+ 0.2 | Transición: púrica por púrica, o pirimidínica por pirimidínica | transicion, puric/purina/mismo tipo
+ 0.2 | Transversión: púrica por pirimidínica, o al revés | transversion, pirimidin/otro tipo/distinto
## c)
- La **ARN polimerasa**, con ayuda del factor sigma (σ), reconoce el **promotor**, una secuencia que va antes del gen, con zonas como la caja TATAAT.
- Se une a él y abre la doble hélice: queda a la vista la **hebra molde**.
- Empieza a unir ribonucleótidos en sentido 5’→3’, sin necesitar cebador.
+ 0.3 | La ARN polimerasa (con el factor sigma) reconoce el promotor | arn polimerasa, promotor
+ 0.3 | Separa las hebras y empieza a copiar la hebra molde en sentido 5’→3’ | abre/separa/desenrolla, molde/5
## d)
- Es cortar los **intrones**, que no codifican, y unir los **exones**. Lo hace el espliceosoma (ARN pequeños y proteínas).
- Ocurre en el **ARN mensajero inmaduro** (pre-ARNm), en el núcleo.
- Es propio de **eucariotas**: sus genes están partidos por intrones. Los de las procariotas no suelen tenerlos, y su ARNm se traduce según se copia.
+ 0.2 | Se eliminan los intrones y se unen los exones | intrones, exones
+ 0.2 | En el pre-ARNm (transcrito primario) | arn
+ 0.2 | De eucariotas, porque sus genes tienen intrones | eucariota
! No confundas el ayuste del ARN con cortar ADN: el gen se queda como está. Solo se recorta su copia.
# 4B | 2 | Genética | Copiar, transcribir y traducir
En relación con la genética molecular:
a) (0,4 puntos) Describa brevemente el modelo de replicación semiconservativa del ADN e indique en qué se diferencia del modelo conservativo.
b) (0,6 puntos) Indique el nombre de las enzimas responsables de la replicación del ADN, de la transcripción del ADN a ARN y de la conversión de ARN en ADN.
c) (0,4 puntos) Describa brevemente la función del sitio o centro “P” y del sitio o centro “A” en el ribosoma.
d) (0,6 puntos) Indique en qué compartimentos u orgánulos de la célula eucariota animal los ribosomas pueden traducir el mensaje genético.
~ Replicación, enzimas y ribosomas | genetica-molecular expresion codigo-genetico
> El nombre de una polimerasa dice lo que **fabrica**: la ADN polimerasa hace ADN y la ARN polimerasa, ARN.
%s adn helice | abre | copia | hijas :: Cada hija lleva una hebra vieja y otra nueva
## a)
- **Semiconservativo**: las dos hebras se separan y cada una sirve de molde. Cada molécula hija lleva **una hebra antigua y una nueva**. ^3
- **Conservativo**: la molécula original quedaría entera y la copia tendría **las dos hebras nuevas**. Meselson y Stahl comprobaron en 1958 que no es así.
+ 0.2 | Semiconservativo: cada hija tiene una hebra original y otra nueva | nueva, original/antigua/vieja/molde/parental
+ 0.2 | Conservativo: una hija con las dos hebras originales y otra con las dos nuevas | conservativ, dos
## b)
- De ADN a ADN, la **ADN polimerasa**.
- De ADN a ARN, la **ARN polimerasa**.
- De ARN a ADN, la **transcriptasa inversa** (retrotranscriptasa), propia de los retrovirus como el VIH.
+ 0.2 | Replicación: ADN polimerasa | adn polimerasa
+ 0.2 | Transcripción: ARN polimerasa | arn polimerasa
+ 0.2 | ARN a ADN: transcriptasa inversa o retrotranscriptasa | inversa/retrotranscriptasa
## c)
- **Sitio A** (aminoacil): donde entra cada ARNt cargado con el siguiente aminoácido.
- **Sitio P** (peptidil): donde está el ARNt que sujeta la cadena que se va formando. Ahí se coloca también el primer ARNt, el de la metionina.
+ 0.2 | P: sujeta el ARNt unido al péptido que crece | peptid/cadena/crece/formacion
+ 0.2 | A: recibe el ARNt con el aminoácido siguiente | aminoacid/entra/siguiente
## d)
- En el **citosol**, los ribosomas libres.
- En la superficie del **retículo endoplasmático rugoso**.
- Dentro de las **mitocondrias**, que tienen sus propios ribosomas, parecidos a los de las bacterias.
+ 0.2 | Citosol | citosol/citoplasma/hialoplasma/libres
+ 0.2 | Retículo endoplasmático rugoso | rugoso/reticulo
+ 0.2 | Mitocondrias | mitocondria
! En d) dice célula **animal**: los cloroplastos también tienen ribosomas, pero aquí no cuentan.
# 5A | 2 | El metabolismo | La cadena respiratoria, pieza a pieza
Respecto al metabolismo de las células eucariotas:
%e dib 100 62 | poli #e9dcc0 4,20 96,20 96,28 4,28 & linea 4 20 96 20 tierra & linea 4 28 96 28 tierra & t 28 4 entre las dos membranas & t 92 58 matriz & bola i 14 24 6 azul I & bola ii 29 27 5 cian II & bola q 38 22 3 ambar Q & bola iii 47 24 6 verde III & bola cc 56 17 3 ambar & t 56 11.5 cit c & bola iv 65 24 6 lila IV & bola v 86 25 7 naranja V & flecha 14 17 14 13 rojo H⁺ & flecha 47 17 47 13 rojo H⁺ & flecha 65 17 65 13 rojo H⁺ & bola n1 8 40 3 papel 1 & bola n2 20 40 3 papel 2 & curva tinta 9.5,37 14,32 18.5,37 & t 34 38 FADH₂ → FAD & bola n3 60 40 3 papel 3 & bola n4 71 40 3 papel 4 & curva tinta 61.5,37 65,32 69.5,37 & bola n5 80 40 3 papel 5 & bola n6 92 40 3 papel 6 & curva tinta 81.5,37 86,34 90.5,37 & flecha 86 9 86 17 rojo & flecha 86 44 86 50 rojo H⁺ & linea 6 48 72 48 tinta & T 39 53 **A** & linea 78 54 96 54 tinta & T 80 59 **B**
a) (0,6 puntos) Indique los nombres de los procesos metabólicos marcados con las letras “A” y “B” en el esquema y cite la localización subcelular donde ocurren.
b) (0,4 puntos) Indique dos tipos de organismos eucarióticos que llevan a cabo los procesos “A” y “B”.
c) (0,6 puntos) Cite los distintos sustratos y productos generados, marcados en el esquema con los números del “1” al “6”.
d) (0,4 puntos) Explique brevemente la relación entre la β-oxidación de ácidos grasos y el ciclo de Krebs.
~ Cadena de electrones y fosforilación oxidativa | respiracion metabolismo
> Los electrones entran por 1 y salen en 4. Por el camino empujan protones hacia fuera, y al volver por la última pieza fabrican 6.
%s respira electrones | protones | atp | agua
## a)
- **A**: la **cadena de transporte de electrones** (cadena respiratoria). ^0
- **B**: la **fosforilación oxidativa**, la síntesis de ATP en la ATP sintasa. ^2
- Los dos, en la **membrana interna de la mitocondria** (en las crestas).
+ 0.2 | A: cadena de transporte de electrones o cadena respiratoria | cadena/transporte de electrones
+ 0.2 | B: fosforilación oxidativa (síntesis de ATP, quimiósmosis) | fosforilacion/sintesis de atp/quimiosmo
+ 0.2 | En la membrana mitocondrial interna | membrana, mitocondria
## b)
- Todos los que tienen mitocondrias: **animales** y **plantas**, por ejemplo. También los hongos y los protozoos.
+ 0.2 | Un tipo: animales, plantas, hongos, algas o protozoos | animal/planta/vegetal/hongo/alga/protozoo/levadura
+ 0.2 | Otro distinto
## c)
- **1**, NADH; **2**, $\mathrm{NAD^{+}}$: el NADH deja sus electrones en el complejo I.
- **3**, oxígeno ($\mathrm{O_{2}}$); **4**, agua: el oxígeno los recoge al final. ^3
- **5**, ADP y fosfato; **6**, ATP.
+ 0.2 | 1, NADH; 2, $\mathrm{NAD^+}$ | nadh, nad+/nad
+ 0.2 | 3, $\mathrm{O_2}$; 4, $\mathrm{H_2O}$ | o2/oxigeno, agua/h2o
+ 0.2 | 5, ADP y Pi; 6, ATP | adp, atp
## d)
- La β-oxidación corta el ácido graso de dos en dos carbonos y cada trozo sale como **acetil-CoA**.
- Ese acetil-CoA entra en el **ciclo de Krebs**, unido al oxalacetato, y se oxida hasta $\mathrm{CO_{2}}$. Las dos rutas ocurren en la matriz mitocondrial.
+ 0.2 | La β-oxidación produce acetil-CoA | acetil
+ 0.2 | El acetil-CoA entra en el ciclo de Krebs y se oxida | krebs/oxalacetato/citrato
! Plantas también en b): tienen cloroplastos **y** mitocondrias, y respiran de día y de noche.
# 5B | 2 | El metabolismo | Del azúcar al piruvato, y después
Respecto al metabolismo celular:
a) (0,4 puntos) Cite el proceso metabólico al que corresponde la siguiente reacción general e indique su localización subcelular: $\text{Glucosa}+2\,\mathrm{ADP}+2\,\text{Pi}+2\,\mathrm{NAD^{+}}\to 2\,\text{piruvato}+2\,\mathrm{ATP}+2\,\mathrm{NADH}+2\,\mathrm{H^{+}}$
b) (1 punto) Explique brevemente qué procesos metabólicos se darían a continuación de la vía metabólica del apartado a) si esta se diera en presencia o en ausencia de oxígeno.
c) (0,2 puntos) Indique otra vía metabólica distinta de la del apartado a) en la que se genere NADH.
d) (0,4 puntos) Razone por qué si dejamos glucosa en un tarro abierto tarda años en transformarse en $\mathrm{CO_{2}}$ y $\mathrm{H_{2}O}$ y, sin embargo, en el interior de las células esta transformación ocurre en solo unos minutos.
~ Glucólisis, respiración, fermentación y enzimas | metabolismo respiracion enzimas
> De una glucosa salen dos piruvatos. Lo que les pasa después depende de una pregunta: ¿hay oxígeno?
%s dib 100 56 | caja gl 14 28 22 9 rosa glucosa & flecha 26 28 35 28 tinta & caja pi 48 28 24 9 ambar 2 piruvato & t 30 17 glucólisis :: En el citosol: 2 ATP y 2 NADH | flecha 60 25 70 14 verde & caja mi 84 11 28 9 verde respiración & t 84 20 en la mitocondria & t 66 6 con O₂ :: Con oxígeno: Krebs y cadena respiratoria, hasta CO₂ y agua | flecha 60 31 70 42 naranja & caja fe 84 45 28 9 naranja fermentación & t 84 36 en el citosol & t 66 51 sin O₂ :: Sin oxígeno: lactato o etanol, para recuperar el NAD⁺
## a)
- Es la **glucólisis**. ^0
- En el **citosol**.
+ 0.2 | Glucólisis | glucolisis
+ 0.2 | En el citosol (hialoplasma) | citosol/hialoplasma/citoplasma
## b)
- **Con oxígeno**: el piruvato entra en la mitocondria y pierde un $\mathrm{CO_{2}}$: queda acetil-CoA. ^1
- El acetil-CoA entra en el **ciclo de Krebs**, en la matriz, que da más $\mathrm{CO_{2}}$, NADH y $\mathrm{FADH_{2}}$.
- El NADH y el $\mathrm{FADH_{2}}$ llevan sus electrones a la **cadena respiratoria**, y la **fosforilación oxidativa** fabrica la mayor parte del ATP.
- **Sin oxígeno**: **fermentación**, en el citosol. El piruvato pasa a lactato (músculo, bacterias lácticas) o a etanol y $\mathrm{CO_{2}}$ (levaduras). No da más ATP: recupera el $\mathrm{NAD^{+}}$ para que la glucólisis no se pare. ^2
+ 0.2 | Con oxígeno: el piruvato pasa a acetil-CoA en la mitocondria | acetil
+ 0.2 | Ciclo de Krebs | krebs
+ 0.2 | Cadena respiratoria y fosforilación oxidativa | cadena/fosforilacion/respiratoria
+ 0.2 | Sin oxígeno: fermentación láctica o alcohólica | fermentacion
+ 0.2 | La fermentación regenera el $\mathrm{NAD^+}$ (o da lactato o etanol) | nad/lactato/lactico/etanol
## c)
- El ciclo de Krebs. También la β-oxidación de los ácidos grasos o el paso de piruvato a acetil-CoA.
+ 0.2 | Ciclo de Krebs, β-oxidación o descarboxilación del piruvato | krebs/oxidacion/descarboxila
## d)
- La reacción libera energía, pero antes hay que superar una barrera: la **energía de activación**. A temperatura ambiente casi ninguna molécula la supera.
- En la célula hay **enzimas**, que bajan esa barrera y aceleran la reacción millones de veces. Además la reparten en muchos pasos pequeños.
+ 0.2 | En la célula hay enzimas | enzima
+ 0.2 | Bajan la energía de activación y aceleran la reacción | activacion/acelera/velocidad
! La reacción del enunciado oficial pone un solo $\mathrm{NAD^{+}}$ a la izquierda; ajustada, son dos, porque salen 2 NADH.
`);
PAU.examen('biologia', '26e', 2026, 'Extraordinaria', 'https://www.ucm.es/file/biolog%C3%8Da-28', String.raw`
# 1 | 2 | Genética | Insulina humana hecha por bacterias
Con respecto a las aplicaciones biotecnológicas de la genética molecular: producción de insulina recombinante.
La insulina es una hormona esencial para los seres vivos. Antes de la década de 1980, la insulina usada con fines terapéuticos se obtenía a partir de páncreas de animales. En la actualidad, se produce insulina humana recombinante mediante técnicas de ingeniería genética a partir de un gen humano.
%e dib 100 63 | curva azul 4,16 8,9 14,13 18,6 24,10 & curva cian 4,9 8,15 14,7 18,12 24,4 & t 14 20.5 ADN humano & flecha 26 9 37 9 tinta & T 31.5 4 **A** & T 31.5 14.5 **1** & linea 40 6 44 13 rojo & arco 90 9 6 0 360 azul & t 88 19 plásmido & flecha 82 9 73 9 tinta & T 77.5 4 **A** & arco 65 9 6 20 320 azul & flecha 44 16 49 23 tinta & flecha 61 16 56 23 tinta & T 52.5 12 **2** & T 52.5 18 **B** & arco 52 31 6 110 400 azul & arco 52 31 6 40 110 rojo & flecha 60 31 68 31 tinta & T 64 26 **3** & caja k 83 31 26 10 verde & +arco 83 31 3.4 0 360 #1f3f8f & t 66 40 bacteria & flecha 83 37 83 42 tinta & caja f 81 53 24 18 #cfe6ee & +bola k1 74 48.5 2.2 verde & +bola k2 82 48 2.2 verde & +bola k3 88 51 2.2 verde & +bola k4 78 54 2.2 verde & +bola k5 73.5 58 2.2 verde & +bola k6 86 57.5 2.2 verde & T 97 53 **4** & flecha 67 53 57 53 tinta & T 62 48 **5** & caja v 50 53 8 12 ambar & t 36 53 insulina
a) (0,5 puntos) Con la ayuda del dibujo, indique las etapas fundamentales del proceso biotecnológico para obtener insulina humana recombinante, numeradas del «1» al «5».
b) (0,6 puntos) Identifique las enzimas señaladas con las letras «A» y «B» que intervienen en los procesos «1» y «2». Explique brevemente la función de estas enzimas en el proceso representado.
c) (0,5 puntos) El gen humano de la insulina tiene dos intrones, por lo que es necesario insertar en la bacteria ADN complementario obtenido a partir de un ARN maduro del gen. Indique la enzima necesaria para sintetizar el ADN complementario y explique brevemente por qué no es posible utilizar directamente el gen humano en bacterias.
d) (0,4 puntos) La producción de insulina recombinante implica la traducción de un gen humano por una bacteria. Explique cómo es posible que un organismo procariota pueda sintetizar una proteína humana funcional.
~ ADN recombinante, intrones y código genético | biotecnologia expresion codigo-genetico
> Sigue el dibujo como una receta: consigue el gen, mételo en un anillo, mete el anillo en una bacteria, críala y recoge.
%s plasmido corta :: La misma tijera corta el gen y el plásmido | pega :: La ligasa los une | entra :: El anillo entra en la bacteria | fabrica :: La bacteria se divide y fabrica insulina
## a)
- **1.** Se **obtiene el gen** de la insulina, cortándolo del ADN humano. ^0
- **2.** Se **inserta** en un plásmido abierto con la misma enzima. Ya es ADN recombinante. ^1
- **3.** El plásmido se **introduce** en una bacteria: es la transformación. ^2
- **4.** Las bacterias se **cultivan** en un tanque. Se multiplican y expresan el gen. ^3
- **5.** Se **extrae y purifica** la insulina.
+ 0.1 | 1: obtener el gen | gen/insulina
+ 0.1 | 2: insertarlo en un plásmido | plasmido/recombinante/vector
+ 0.1 | 3: introducirlo en la bacteria (transformación) | bacteria/bacterias/transformacion
+ 0.1 | 4: cultivar las bacterias, que expresan el gen | cultivo/cultivan/cultivar/expresion/multiplican/fermentador
+ 0.1 | 5: purificar la insulina | purifica/purificacion/purificar/extraer/extrae/extraccion
## b)
- **A, enzima de restricción** (endonucleasa). Corta el ADN por una secuencia concreta. Como corta igual el gen y el plásmido, sus extremos encajan. ^0
- **B, ADN ligasa.** Une los dos trozos con enlaces fosfodiéster y cierra el anillo. ^1
+ 0.1 | A: enzima de restricción | restriccion/endonucleasa
+ 0.2 | Corta el ADN en secuencias específicas | corta/cortan/corte, secuencia/secuencias/especifica/especificas/concreta
+ 0.1 | B: ADN ligasa | ligasa
+ 0.2 | Une los fragmentos de ADN | une/unir/pega/sella/enlaces
## c)
- La **transcriptasa inversa**: copia el ARN maduro en ADN, al revés de lo habitual.
- Las bacterias no tienen **intrones** en sus genes ni maquinaria para quitarlos. No sabrían hacer la **maduración** (el *splicing*): traducirían también los intrones y saldría una proteína equivocada.
- El ARN maduro ya viene limpio, solo con los **exones**. Por eso se parte de él.
+ 0.2 | Transcriptasa inversa | transcriptasa/retrotranscriptasa
+ 0.3 | Las bacterias no eliminan los intrones, y la proteína saldría mal | intrones/intron, splicing/maduracion/eliminar/quitar/quitarlos/cortar/cortarlos/procesar/procesamiento/empalmar
## d)
- El **código genético es universal**: cada triplete de bases significa el mismo aminoácido en una bacteria y en ti.
- Si la bacteria lee los mismos tripletes en el mismo orden, une los mismos aminoácidos. Sale la misma proteína.
+ 0.2 | El código genético es universal | universal/universalidad
+ 0.2 | Los mismos codones dan los mismos aminoácidos | codones/codon/tripletes/triplete, aminoacidos/aminoacido
! Contestar en d) que la bacteria «tiene ribosomas». Es cierto, pero lo que explica que salga la **misma** proteína es que el código es universal.

# 2A | 2 | La base molecular | Dos etiquetas: yogur y postre de soja
Con relación a las biomoléculas, en dos envases de productos de tipo yogur aparece la siguiente información nutricional:
[tabla Por 100 g ; Yogur natural entero (origen animal) ; Postre vegetal de soja (origen vegetal) | Valor energético ; 243 kJ / 58 kcal ; 320 kJ / 76 kcal | Grasas totales ; 2,5 g (saturadas: 2,2 g) ; 2,5 g (saturadas: 0,4 g) | Hidratos de carbono ; 4 g (azúcares: 4 g) ; 6,2 g (azúcares: 4,8 g) | Proteínas ; 3,5 g ; 3,5 g | Sal ; 0,12 g ; 0,18 g | Calcio añadido ; no lleva ; 120 mg | Vitaminas ; B2, A, D y E ; D y B12]
a) (0,4 puntos) Indique cuál de los dos productos aporta mayor energía y explique brevemente la razón.
b) (0,8 puntos) Indique una función en el metabolismo celular de cada una de las biomoléculas orgánicas presentes en la etiqueta.
c) (0,4 puntos) El postre vegetal de soja incluye calcio añadido. Indique dos funciones del calcio en el organismo.
d) (0,4 puntos) Las proteínas del postre vegetal de soja carecen de algunos aminoácidos esenciales. Defina el concepto de nutriente esencial. Indique otra biomolécula de las que aparecen en la etiqueta nutricional que sea un nutriente esencial.
~ Para qué sirve cada biomolécula | glucidos-lipidos proteinas enzimas biomoleculas
> Lee la tabla fila a fila y tacha lo que es igual. Lo que queda explica la diferencia.
%s dib 100 58 | caja a1 28 45.2 34 7.4 ambar grasas 2,5 g & caja a2 28 36.2 34 10.4 rojo proteínas 3,5 g & caja b1 72 45.2 34 7.4 ambar grasas 2,5 g & caja b2 72 36.2 34 10.4 rojo proteínas 3,5 g & t 28 53 yogur & t 72 53 postre de soja :: Las mismas grasas y las mismas proteínas | caja a3 28 25 34 11.8 azul hidratos 4 g & caja b3 72 21.7 34 18.4 azul hidratos 6,2 g :: La diferencia está en los hidratos de carbono | T 28 14 58 kcal & T 72 7.5 76 kcal :: Más hidratos, más energía
## a)
- El **postre de soja**: 76 kcal frente a 58.
- Los dos llevan las mismas grasas y las mismas proteínas. ^0
- Lo que cambia son los **hidratos de carbono**: 6,2 g frente a 4 g. De ahí sale la energía de más. ^1
= El postre de soja, porque lleva más hidratos de carbono ^2
+ 0.2 | El postre vegetal de soja | soja/vegetal
+ 0.2 | Porque tiene más hidratos de carbono | hidratos/glucidos/carbohidratos
## b)
- **Hidratos de carbono (glúcidos):** dan **energía** rápida; la glucosa es el primer combustible de la célula.
- **Grasas (lípidos):** **reserva de energía**. Algunos, los esteroides, son hormonas y **regulan**.
- **Proteínas:** son **enzimas**, que aceleran las reacciones, y hormonas como la insulina.
- **Vitaminas:** **regulan** el metabolismo. Muchas son **coenzimas** o forman parte de una: la B2 está en el FAD.
- Son cuatro: la sal y el calcio también están en la etiqueta, pero son **inorgánicos**.
+ 0.2 | Glúcidos: energía | glucidos/hidratos/carbohidratos, energia/energetica
+ 0.2 | Lípidos: reserva de energía o regulación | grasas/lipidos, energia/energetica/reserva/reguladora/hormonas/regulan
+ 0.2 | Proteínas: enzimas, regulación o energía | proteinas, enzimas/enzimatica/hormonas/reguladora/regulan/energetica/catalizan
+ 0.2 | Vitaminas: regulación, coenzimas | vitaminas, coenzimas/coenzima/reguladora/regulan/reguladoras
## c)
- **Estructural:** forma los **huesos** y los dientes.
- **Reguladora:** hace falta para la **contracción de los músculos**, para que la sangre **coagule** y para que las neuronas se pasen el mensaje.
+ 0.2 | Una función del calcio | huesos/dientes/contraccion/muscular/musculos/coagulacion/coagule/nerviosa/neuronas/nervioso
+ 0.2 | Otra función del calcio | contraccion/muscular/musculos/coagulacion/coagule/nerviosa/neuronas/nervioso/senal
## d)
- **Nutriente esencial:** el que el cuerpo **necesita y no puede fabricar**, o no en cantidad suficiente. Tiene que llegar con la **dieta**.
- En la etiqueta, las **vitaminas**: B2, A, D, E o B12.
+ 0.2 | No lo fabrica el cuerpo y hay que tomarlo en la dieta | fabricar/sintetizar/producir/fabrica/sintetiza, dieta/alimentos/comer/alimentacion
+ 0.2 | Las vitaminas | vitaminas/vitamina
! Creer que «esencial» quiere decir «muy importante». La glucosa es importantísima y no es esencial, porque el cuerpo sabe fabricarla.

# 2B | 2 | La base molecular | El ARN de transferencia, bucle a bucle
En relación con las biomoléculas:
%e dib 100 80 | linea 50 13 50 34 gris & linea 54 6 54 34 gris & linea 50 15 54 15 gris & linea 50 19 54 19 gris & linea 50 23 54 23 gris & linea 50 27 54 27 gris & linea 50 31 54 31 gris & linea 34 36 49 36 gris & linea 34 40 49 40 gris & linea 36 36 36 40 gris & linea 39.5 36 39.5 40 gris & linea 43 36 43 40 gris & linea 46.5 36 46.5 40 gris & arco 27.6 38 6.7 18 342 gris & linea 55 36 70 36 gris & linea 55 40 70 40 gris & linea 57.5 36 57.5 40 gris & linea 61 36 61 40 gris & linea 64.5 36 64.5 40 gris & linea 68 36 68 40 gris & arco 76.4 38 6.7 -162 162 gris & linea 50 43 50 56 gris & linea 54 43 54 56 gris & linea 50 45 54 45 gris & linea 50 48.5 54 48.5 gris & linea 50 52 54 52 gris & linea 50 55 54 55 gris & arco 52 62.4 6.7 -72 252 gris & linea 49 69 49 72 gris & linea 52 69 52 72 gris & linea 55 69 55 72 gris & t 52 3 extremo 3′ & t 10 38 bucle 1 & t 92.5 38 bucle 3 & t 52 76 bucle 2
a) (0,8 puntos) El dibujo representa la estructura secundaria de una molécula de ARNt, que para ejercer su función necesita unirse simultáneamente a un orgánulo, una enzima y un par de moléculas orgánicas. Indique a qué enzima se une el bucle 1. Indique a qué molécula se une el bucle 2. Indique a qué orgánulo se une el bucle 3. Indique a qué molécula se une el extremo 3′.
b) (0,4 puntos) ¿Qué tipo de monómeros constituyen la secuencia de este polímero? ¿Qué enlace se establece entre ellos para mantener la estructura primaria del ARNt?
c) (0,6 puntos) Cite tres localizaciones intracelulares en las que se podría encontrar el ARNt en células eucariotas.
d) (0,2 puntos) El dibujo muestra tramos de doble cadena formados por emparejamientos intracatenarios con sus correspondientes enlaces. Cite el nombre de este tipo de enlace.
~ El ARNt y la traducción | expresion enzimas celula
> Empieza por lo que seguro sabes: abajo está el **anticodón**, que lee el ARNm, y arriba cuelga el **aminoácido**. Quedan dos huecos, la enzima y el ribosoma.
%s dib 100 80 | linea 50 13 50 34 ambar & linea 54 6 54 34 ambar & linea 50 15 54 15 ambar & linea 50 19 54 19 ambar & linea 50 23 54 23 ambar & linea 50 27 54 27 ambar & linea 50 31 54 31 ambar & linea 34 36 49 36 azul & linea 34 40 49 40 azul & linea 36 36 36 40 azul & linea 39.5 36 39.5 40 azul & linea 43 36 43 40 azul & linea 46.5 36 46.5 40 azul & arco 27.6 38 6.7 18 342 azul & linea 55 36 70 36 verde & linea 55 40 70 40 verde & linea 57.5 36 57.5 40 verde & linea 61 36 61 40 verde & linea 64.5 36 64.5 40 verde & linea 68 36 68 40 verde & arco 76.4 38 6.7 -162 162 verde & linea 50 43 50 56 rojo & linea 54 43 54 56 rojo & linea 50 45 54 45 rojo & linea 50 48.5 54 48.5 rojo & linea 50 52 54 52 rojo & linea 50 55 54 55 rojo & arco 52 62.4 6.7 -72 252 rojo & linea 49 69 49 72 rojo & linea 52 69 52 72 rojo & linea 55 69 55 72 rojo & e1=t 10 38 bucle 1 & e3=t 92.5 38 bucle 3 & e2=t 52 76 bucle 2 & e4=t 52 3 extremo 3′ :: El ARNt, plegado en forma de trébol | quita e1 & t 14 27 enzima que & t 14 30.5 lo carga | quita e2 & T 52 77 ARNm | quita e3 & t 88 28 ribosoma | quita e4 & bola aa 54 5 4 naranja & t 72 5 aminoácido
## a)
- **Bucle 1:** la **aminoacil-ARNt sintetasa**, la enzima que le carga su aminoácido. ^1
- **Bucle 2:** el **ARN mensajero**. Aquí está el anticodón, tres bases que se emparejan con el codón. ^2
- **Bucle 3:** el **ribosoma**. ^3
- **Extremo 3′:** el **aminoácido**, que se engancha a la punta. ^4
: Bucle 1 | *aminoacil-ARNt sintetasa ; ARN polimerasa ; ADN ligasa | 0.2
: Bucle 2 | aminoácido ; *ARN mensajero ; ribosoma | 0.2
: Bucle 3 | núcleo ; ARN mensajero ; *ribosoma | 0.2
: Extremo 3′ | *aminoácido ; ATP ; ADN | 0.2
## b)
- Los monómeros son **nucleótidos**: con adenina, guanina, citosina o **uracilo**, y ribosa como azúcar.
- Se unen con enlaces **fosfodiéster**, entre el fosfato de uno y la ribosa del siguiente.
+ 0.2 | Nucleótidos (ribonucleótidos) | nucleotidos/ribonucleotidos/nucleotido
+ 0.2 | Enlace fosfodiéster | fosfodiester/nucleotidico/fosforico
## c)
- El **citoplasma** (citosol), donde se traduce casi todo.
- Las **mitocondrias** y los **cloroplastos**: tienen ADN y ribosomas propios, así que también traducen.
- También valdría el **núcleo**: es donde se fabrica antes de salir. El documento de corrección cita las otras tres.
+ 0.2 | Citoplasma | citoplasma/citosol/hialoplasma/rugoso
+ 0.2 | Mitocondrias | mitocondria/mitocondrias/mitocondrial
+ 0.2 | Cloroplastos | cloroplasto/cloroplastos/nucleo
## d)
- **Puentes de hidrógeno**, los mismos que unen las dos hebras del ADN.
+ 0.2 | Puentes (enlaces) de hidrógeno | hidrogeno
! Confundir los dos enlaces. El fosfodiéster une cada nucleótido con el siguiente **de la fila**; el puente de hidrógeno, con el que tiene **enfrente**.

# 3A | 2 | Microbios y defensas | Dibujar un anticuerpo
En relación con el sistema inmunitario:
a) (1 punto) Dibuje un esquema rotulado de la estructura molecular básica de un anticuerpo, señalando y nombrando cuatro de sus partes principales.
b) (0,6 puntos) Explique la función principal de los anticuerpos y mencione dos tipos.
c) (0,4 puntos) Explique brevemente la función de la inmunoglobulina G, así como su localización en el organismo.
~ La forma de un anticuerpo | anticuerpos vacunas
> Dibuja una Y con doble línea en el tronco y en los brazos. Con la forma y cuatro rótulos claros tienes el punto entero.
%s dib 100 56 | linea 48.5 50 48.5 30 ambar & linea 51.5 50 51.5 30 ambar & linea 48.5 30 32 10 ambar & linea 51.5 30 68 10 ambar & t 21 40 cadena pesada & flecha 35 40 46 40 tinta :: Dos cadenas pesadas, iguales | linea 42.8 29.6 28.8 12.6 naranja & linea 57.2 29.6 71.2 12.6 naranja & t 84 30 cadena ligera & flecha 71 29 64 24 tinta :: Dos cadenas ligeras, más cortas | +linea 48.5 34 51.5 34 rojo & +linea 48.5 38 51.5 38 rojo & +linea 44.5 25.2 41.3 27.8 rojo & +linea 55.5 25.2 58.7 27.8 rojo & t 77 42 puentes disulfuro & flecha 61 41 53 38.5 tinta :: Unidas por puentes disulfuro | +linea 39.4 19 32 10 verde & +linea 60.6 19 68 10 verde & +linea 36.2 21.6 28.8 12.6 verde & +linea 63.8 21.6 71.2 12.6 verde & t 13 24 región variable & t 22 50 región constante :: Las puntas cambian de un anticuerpo a otro; el resto, no | bola g1 29 6.5 3.6 rosa & bola g2 71 6.5 3.6 rosa & t 50 4 aquí encaja & t 50 8 el antígeno :: Dos sitios de unión, iguales
## a)
- Dos **cadenas pesadas**, que forman el tronco y la parte interior de los brazos. ^0
- Dos **cadenas ligeras**, por fuera de los brazos. ^1
- Los **puentes disulfuro** que las sujetan. ^2
- La **región variable**, en las puntas, y la **región constante**, en el resto. ^3
- El **sitio de unión al antígeno** (paratopo), al final de cada brazo. ^4
- El dibujo vale 0,2 y cada rótulo, 0,2. Con cuatro llegas al punto; pon uno más por si acaso.
+ 0.2 | El dibujo: una Y con cuatro cadenas
+ 0.2 | Una parte bien señalada | pesada/pesadas/ligera/ligeras/variable/constante/disulfuro/paratopo/union
+ 0.2 | Otra parte | ligera/ligeras/variable/constante/disulfuro/paratopo/union
+ 0.2 | Otra parte | variable/constante/disulfuro/paratopo/union
+ 0.2 | Otra parte | constante/disulfuro/paratopo/union
## b)
- Son **proteínas** que fabrican los linfocitos B convertidos en células plasmáticas. **Reconocen** un antígeno concreto (un virus, una bacteria, una toxina), se unen a él y lo **neutralizan** o lo marcan para que otras células lo destruyan. ^4
- **Tipos:** IgG, IgM, IgA, IgE e IgD. Con dos basta.
+ 0.4 | Reconocen antígenos concretos y los neutralizan | reconocen/reconocer/unen/unirse, neutralizan/neutralizar/marcan/destruir/bloquean/antigenos/antigeno
+ 0.2 | Dos tipos de inmunoglobulinas | igg/igm/iga/ige/igd
## c)
- **Función:** es la protagonista de la **respuesta secundaria**, la segunda vez que llega el mismo antígeno. Lo marca para que lo coman los fagocitos (**opsonización**). Además **atraviesa la placenta** y protege al feto.
- **Dónde está:** sobre todo en el **suero** de la sangre. También en el líquido que rodea las células y en la leche materna.
+ 0.2 | Respuesta secundaria, opsonización o paso por la placenta | secundaria/opsonizacion/placenta/feto/fagocitosis
+ 0.2 | En el suero sanguíneo | suero/sangre/plasma/intersticial/leche
! Dibujar una Y de una sola línea. No se verían las cadenas pesadas y las ligeras, que son justo lo que hay que rotular.

# 3B | 2 | Microbios y defensas | Cuatro errores sobre las vacunas
En relación con la inmunidad:
a) (0,8 puntos) Identifique los cuatro errores del texto siguiente y corríjalos con la/s palabra/s correspondiente/s.
| Las vacunas son productos biológicos que ayudan al sistema inmunitario del cuerpo generando solo una respuesta celular. Las vacunas están compuestas únicamente por bacterias o virus completos. Una vez inoculadas, el sistema inmunitario reconoce los agentes de la vacuna como extraños, destruyéndolos y generando una inmunidad innata. Las vacunas se administran para diagnosticar enfermedades.
b) (0,6 puntos) Explique la diferencia entre una vacuna con organismos atenuados y una vacuna con organismos inactivados. Indique cuál/es de estas son capaces de inmunizar al organismo receptor.
c) (0,6 puntos) ¿En qué consiste la sueroterapia y qué tipo de respuesta inmunitaria produce?
~ Vacunas y sueros | vacunas anticuerpos
> Hay cuatro frases y cuatro errores: uno por frase. Subraya en cada una la palabra que la hace falsa.
%s hoja Las vacunas generan {a:solo una respuesta celular}. / Llevan {b:siempre} microbios completos. / Generan una inmunidad {c:innata}. / Se administran para {d:diagnosticar} enfermedades. | c a respuesta humoral y celular & m a verde anticuerpos y linfocitos T | c b a veces & m b verde o solo una proteína, una toxina… | c c adquirida & m c verde la ganas al vacunarte | c d prevenir & m d verde se ponen antes de enfermar
## a)
- **«Solo una respuesta celular»** → **humoral y celular**. También se fabrican anticuerpos. ^1
- **«Únicamente por bacterias o virus completos»** → también por **partes** de ellos: proteínas, toxinas inactivadas o instrucciones para fabricarlas. ^2
- **«Innata»** → **adquirida**. La innata es la que tienes al nacer. ^3
- **«Diagnosticar»** → **prevenir**. ^4
: … generando una respuesta | *humoral y celular ; solo humoral ; inflamatoria | 0.2
: … compuestas por bacterias, virus | siempre vivos ; *completos o partes de ellos ; y anticuerpos | 0.2
: … generando una inmunidad | natural ; *adquirida ; pasiva | 0.2
: … se administran para | *prevenir ; detectar ; contagiar | 0.2
## b)
- **Atenuada:** el microbio está **vivo, pero debilitado**. Todavía se multiplica un poco, sin causar la enfermedad en personas sanas. Ejemplo: la triple vírica.
- **Inactivada:** el microbio está **muerto** y no se multiplica, o solo van trozos suyos. Ejemplo: la de la gripe inyectada. Suele necesitar dosis de recuerdo.
- **Las dos** inmunizan: en ambas, el cuerpo reconoce los antígenos y guarda memoria.
+ 0.2 | Atenuada: vivo, debilitado, aún se multiplica | vivo/vivos/debilitado/debilitados/replica/replicarse/multiplica/multiplicarse
+ 0.2 | Inactivada: muerto, no se multiplica | muerto/muertos/no se replica/no se multiplica/sin capacidad
+ 0.2 | Las dos inmunizan | las dos/ambas/los dos
## c)
- Consiste en **inyectar anticuerpos ya hechos**, fabricados por otro organismo contra ese antígeno. Sirve cuando no hay tiempo: una mordedura de víbora, el tétanos.
- Da una inmunidad **pasiva y artificial**: actúa enseguida, pero dura poco y **no deja memoria**, porque tu cuerpo no ha fabricado nada.
+ 0.4 | Se inyecta suero con anticuerpos específicos | anticuerpos/inmunoglobulinas, suero/sueros/inyectar/inyectan/administrar/aplicacion
+ 0.2 | Inmunidad pasiva (artificial) | pasiva
! Confundir vacuna y suero. La vacuna **enseña** a fabricar anticuerpos y tarda; el suero los **regala** y se gastan.

# 4A | 2 | La célula por dentro | Contar cromosomas con 2n = 12
Respecto a los procesos de división celular. Considerando un organismo unicelular con una dotación cromosómica 2n = 12:
a) (0,4 puntos) Indique mediante qué proceso de división celular llevaría a cabo su reproducción asexual. Mencione en qué fase de dicho proceso observaríamos células con 24 cromosomas, todos en el estado de una cromátida.
b) (0,8 puntos) Con relación al proceso de la meiosis en dicho organismo, indique cuántos cromosomas y en qué estado (con una o con dos cromátidas) se observan dentro de una célula en cada una de las siguientes fases: 1) metafase I; 2) anafase II; 3) anafase I y 4) metafase II.
c) (0,4 puntos) Razone brevemente si las cuatro células haploides que se originan tras la meiosis podrían ser genéticamente idénticas.
d) (0,4 puntos) Si las células de este organismo presentasen una pared celular similar a la de las células vegetales, explique brevemente cómo se llevaría a cabo el proceso de citocinesis.
~ Mitosis y meiosis, cromosoma a cromosoma | division meiosis
> Dibújalo con palotes. El número de cromosomas solo sube cuando las **cromátidas se separan**, y solo baja cuando la **célula se parte**.
%s dib 100 56 | bola c 50 25 23 #e4f1f8 & +linea 34.6 9.4 34.6 14.6 rojo & +linea 37.4 9.4 37.4 14.6 azul & +linea 40.2 9.4 40.2 14.6 rojo & +linea 43.0 9.4 43.0 14.6 azul & +linea 45.8 9.4 45.8 14.6 rojo & +linea 48.6 9.4 48.6 14.6 azul & +linea 51.4 9.4 51.4 14.6 rojo & +linea 54.2 9.4 54.2 14.6 azul & +linea 57.0 9.4 57.0 14.6 rojo & +linea 59.8 9.4 59.8 14.6 azul & +linea 62.6 9.4 62.6 14.6 rojo & +linea 65.4 9.4 65.4 14.6 azul & +linea 34.6 35.4 34.6 40.6 rojo & +linea 37.4 35.4 37.4 40.6 azul & +linea 40.2 35.4 40.2 40.6 rojo & +linea 43.0 35.4 43.0 40.6 azul & +linea 45.8 35.4 45.8 40.6 rojo & +linea 48.6 35.4 48.6 40.6 azul & +linea 51.4 35.4 51.4 40.6 rojo & +linea 54.2 35.4 54.2 40.6 azul & +linea 57.0 35.4 57.0 40.6 rojo & +linea 59.8 35.4 59.8 40.6 azul & +linea 62.6 35.4 62.6 40.6 rojo & +linea 65.4 35.4 65.4 40.6 azul :: Mitosis, anafase: 24 cromosomas de una cromátida | ! bola c 50 25 23 #e4f1f8 & +linea 33.7 17.6 36.3 23.4 azul & +linea 36.3 17.6 33.7 23.4 azul & +linea 39.7 17.6 42.3 23.4 azul & +linea 42.3 17.6 39.7 23.4 azul & +linea 45.7 17.6 48.3 23.4 azul & +linea 48.3 17.6 45.7 23.4 azul & +linea 51.7 17.6 54.3 23.4 azul & +linea 54.3 17.6 51.7 23.4 azul & +linea 57.7 17.6 60.3 23.4 azul & +linea 60.3 17.6 57.7 23.4 azul & +linea 63.7 17.6 66.3 23.4 azul & +linea 66.3 17.6 63.7 23.4 azul & +linea 33.7 26.6 36.3 32.4 rojo & +linea 36.3 26.6 33.7 32.4 rojo & +linea 39.7 26.6 42.3 32.4 rojo & +linea 42.3 26.6 39.7 32.4 rojo & +linea 45.7 26.6 48.3 32.4 rojo & +linea 48.3 26.6 45.7 32.4 rojo & +linea 51.7 26.6 54.3 32.4 rojo & +linea 54.3 26.6 51.7 32.4 rojo & +linea 57.7 26.6 60.3 32.4 rojo & +linea 60.3 26.6 57.7 32.4 rojo & +linea 63.7 26.6 66.3 32.4 rojo & +linea 66.3 26.6 63.7 32.4 rojo :: Metafase I: 12 cromosomas de dos cromátidas, en 6 parejas | ! bola c 50 25 23 #e4f1f8 & +linea 35.7 8.6 38.3 14.4 azul & +linea 38.3 8.6 35.7 14.4 azul & +linea 40.9 8.6 43.5 14.4 rojo & +linea 43.5 8.6 40.9 14.4 rojo & +linea 46.1 8.6 48.7 14.4 azul & +linea 48.7 8.6 46.1 14.4 azul & +linea 51.3 8.6 53.9 14.4 azul & +linea 53.9 8.6 51.3 14.4 azul & +linea 56.5 8.6 59.1 14.4 rojo & +linea 59.1 8.6 56.5 14.4 rojo & +linea 61.7 8.6 64.3 14.4 rojo & +linea 64.3 8.6 61.7 14.4 rojo & +linea 35.7 35.6 38.3 41.4 rojo & +linea 38.3 35.6 35.7 41.4 rojo & +linea 40.9 35.6 43.5 41.4 azul & +linea 43.5 35.6 40.9 41.4 azul & +linea 46.1 35.6 48.7 41.4 rojo & +linea 48.7 35.6 46.1 41.4 rojo & +linea 51.3 35.6 53.9 41.4 rojo & +linea 53.9 35.6 51.3 41.4 rojo & +linea 56.5 35.6 59.1 41.4 azul & +linea 59.1 35.6 56.5 41.4 azul & +linea 61.7 35.6 64.3 41.4 azul & +linea 64.3 35.6 61.7 41.4 azul :: Anafase I: siguen los 12, enteros, 6 hacia cada lado | ! bola c 50 25 20 #e4f1f8 & +linea 33.7 22.1 36.3 27.9 azul & +linea 36.3 22.1 33.7 27.9 azul & +linea 39.7 22.1 42.3 27.9 rojo & +linea 42.3 22.1 39.7 27.9 rojo & +linea 45.7 22.1 48.3 27.9 azul & +linea 48.3 22.1 45.7 27.9 azul & +linea 51.7 22.1 54.3 27.9 azul & +linea 54.3 22.1 51.7 27.9 azul & +linea 57.7 22.1 60.3 27.9 rojo & +linea 60.3 22.1 57.7 27.9 rojo & +linea 63.7 22.1 66.3 27.9 rojo & +linea 66.3 22.1 63.7 27.9 rojo :: Metafase II: en cada célula, 6 de dos cromátidas | ! bola c 50 25 20 #e4f1f8 & +linea 40.0 11.4 40.0 16.6 azul & +linea 44.0 11.4 44.0 16.6 rojo & +linea 48.0 11.4 48.0 16.6 azul & +linea 52.0 11.4 52.0 16.6 azul & +linea 56.0 11.4 56.0 16.6 rojo & +linea 60.0 11.4 60.0 16.6 rojo & +linea 40.0 33.4 40.0 38.6 azul & +linea 44.0 33.4 44.0 38.6 rojo & +linea 48.0 33.4 48.0 38.6 azul & +linea 52.0 33.4 52.0 38.6 azul & +linea 56.0 33.4 56.0 38.6 rojo & +linea 60.0 33.4 60.0 38.6 rojo :: Anafase II: se parten; 12 de una cromátida
## a)
- Por **mitosis**: de una célula salen dos iguales.
- En la **anafase**. Cada uno de los 12 cromosomas se parte en sus dos cromátidas, y durante un momento hay 24 en la misma célula. ^0
+ 0.2 | Mitosis | mitosis/mitotica
+ 0.2 | Anafase | anafase
## b)
- **Metafase I:** los 12 están en el centro, por parejas. Aún no se ha partido nada: **12 de dos cromátidas**. ^1
- **Anafase I:** se separan las parejas, no las cromátidas. En la célula sigue habiendo **12 de dos cromátidas**, 6 a cada lado. ^2
- **Metafase II:** la célula ya se dividió, y a cada una le tocaron **6 de dos cromátidas**. ^3
- **Anafase II:** ahora sí se separan las cromátidas: **12 de una cromátida**, 6 a cada lado. ^4
: 1) Metafase I | *12 de dos cromátidas ; 12 de una ; 6 de dos cromátidas | 0.2
: 2) Anafase II | 6 de una cromátida ; *12 de una cromátida ; 24 de una | 0.2
: 3) Anafase I | 24 de una cromátida ; 6 de dos ; *12 de dos cromátidas | 0.2
: 4) Metafase II | *6 de dos cromátidas ; 12 de dos ; 6 de una cromátida | 0.2
## c)
- **No.** Hay dos motivos para que salgan distintas.
- En la profase I, los homólogos se intercambian trozos: es el **sobrecruzamiento**.
- En la anafase I, cada pareja se reparte **al azar**: a una célula le toca el del padre y a la otra, el de la madre. Esto ocurre siempre, así que aunque no hubiera sobrecruzamiento serían diferentes. ^2
+ 0.2 | Sobrecruzamiento (recombinación) | sobrecruzamiento/recombinacion/entrecruzamiento
+ 0.2 | Reparto al azar de los cromosomas homólogos | azar/segregacion/aleatoria/reparto/homologos
## d)
- Con una pared rígida la célula **no puede estrangularse** por la mitad, como hace una animal.
- Se levanta un tabique desde dentro: **vesículas del aparato de Golgi**, cargadas de material de pared, se juntan en el centro y se fusionan. Forman el **fragmoplasto** o placa celular, que crece hasta tocar los bordes.
+ 0.2 | Se forma un tabique: fragmoplasto o placa celular | fragmoplasto/placa/tabique
+ 0.2 | Con vesículas del aparato de Golgi | vesiculas/golgi
! Decir que en la anafase I hay 24. Se separan **cromosomas enteros**: el número no cambia hasta que se separan las cromátidas.

# 4B | 2 | La célula por dentro | Bacteria y célula animal: dónde ocurre cada cosa
Con respecto a la estructura y los orgánulos de las células procariotas y eucariotas. Si comparamos una célula procariota (bacteria) y una célula animal:
a) (0,4 puntos) Indique dónde se localiza concretamente la cadena transportadora de electrones respiratoria en cada tipo de célula.
b) (0,6 puntos) Indique en qué compartimento/s celular/es o subcelular/es podemos encontrar ribosomas en cada tipo de célula.
c) (0,6 puntos) Indique en qué compartimento/s celular/es o subcelular/es pueden darse procesos de transcripción en cada tipo de célula.
d) (0,4 puntos) Indique en qué compartimento/s celular/es o subcelular/es podemos encontrar lisosomas en cada tipo de célula.
~ Procariota y eucariota | tipos-celula celula respiracion
> La bacteria es una sola habitación: todo pasa en el citoplasma o en su membrana. En la animal, no olvides la **mitocondria**: tiene ADN y ribosomas propios.
%s celula animal | mitocondria :: Respira en la membrana interna. La bacteria, en su membrana plasmática | ribosoma :: Sueltos, en el retículo rugoso y dentro de la mitocondria | nucleo :: Transcribe aquí y en la mitocondria. La bacteria, en el citoplasma | lisosoma :: En el citoplasma. La bacteria no tiene
## a)
- **Bacteria:** en su **membrana plasmática**, porque no tiene mitocondrias.
- **Animal:** en la **membrana interna de la mitocondria**, la que se pliega en crestas. ^0
+ 0.2 | Bacteria: membrana plasmática | plasmatica/celular
+ 0.2 | Animal: membrana interna mitocondrial, las crestas | interna/crestas
## b)
- **Bacteria:** en el **citoplasma**.
- **Animal:** en el **citoplasma**, sueltos o pegados al **retículo endoplásmico rugoso**, y dentro de las **mitocondrias**, en la matriz. ^1
+ 0.2 | Bacteria: citoplasma | citoplasma/citosol
+ 0.2 | Animal: citoplasma, libres o en el retículo rugoso | reticulo/rugoso/libres/sueltos
+ 0.2 | Animal: mitocondrias | mitocondria/mitocondrias/matriz/mitocondrial
## c)
- **Bacteria:** en el **citoplasma**, donde está su ADN.
- **Animal:** en el **núcleo** y también en la **matriz de la mitocondria**, que transcribe su propio ADN. ^2
+ 0.2 | Bacteria: citoplasma | citoplasma/nucleoide/citosol
+ 0.2 | Animal: núcleo | nucleo
+ 0.2 | Animal: mitocondria | mitocondria/mitocondrias/matriz/mitocondrial
## d)
- **Bacteria:** en ninguno. No tiene orgánulos con membrana. ^3
- **Animal:** en el **citoplasma**.
+ 0.2 | La bacteria no tiene lisosomas | no tiene/no hay/ninguno/no presenta/carece/no presentan/no tienen
+ 0.2 | Animal: citoplasma | citoplasma/citosol
! Olvidar la mitocondria en b) y en c). Es la trampa de la pregunta: hace por su cuenta lo mismo que el resto de la célula.

# 5A | 2 | El metabolismo | Las enzimas y la cuesta que rebajan
Respecto a las enzimas:
%e dib 100 60 | linea 10 6 10 52 tinta & linea 10 52 98 52 tinta & t 13 3 energía & t 74 56.5 avance de la reacción & punt 24 36 96 36 & curva rojo 10,36 20,36 26,33 34,18 41,10 48,18 56,38 63,45 72,46 97,46 & curva azul 10,36 20,36 28,33.5 35,28.5 41,26 47,29 55,39 63,45 72,46 97,46 & T 29 14 **A** & T 41 31 **B** & t 18 32 sustrato & t 88 49.3 producto & t 41 6 estado de transición
a) (0,4 puntos) La gráfica representa los cambios de energía durante una reacción química. Explique brevemente cuál de las dos reacciones, «A» o «B», se corresponde con una reacción catalizada por una enzima.
b) (0,4 puntos) Describa brevemente qué es el centro activo de una enzima.
c) (0,8 puntos) Indique una similitud y una diferencia entre cofactor enzimático y coenzima, y cite un ejemplo de cada uno de ellos.
d) (0,4 puntos) Defina qué es un inhibidor enzimático y cite los dos tipos de inhibición que existen.
~ Enzimas: activación, centro activo e inhibidores | enzimas metabolismo
> Mira la altura del pico, no dónde acaban las curvas: las dos empiezan y terminan en el mismo sitio.
%s dib 100 60 | linea 10 6 10 52 tinta & linea 10 52 98 52 tinta & t 13 3 energía & t 74 56.5 avance de la reacción & punt 24 36 96 36 & curva rojo 10,36 20,36 26,33 34,18 41,10 48,18 56,38 63,45 72,46 97,46 & flecha 41 35 41 12 rojo & t 41 6 sin enzima: A & t 18 32 sustrato & t 88 49.3 producto :: La cuesta que hay que subir es la energía de activación | curva azul 10,36 20,36 28,33.5 35,28.5 41,26 47,29 55,39 63,45 72,46 97,46 & flecha 44 35 44 28.5 azul & t 74 24 con enzima: B & flecha 59 25 49 28 azul :: Con la enzima, la cuesta es más baja | cota 90 36 90 46 & t 78 41 lo mismo :: La energía que se libera no cambia
## a)
- Antes de reaccionar, el sustrato tiene que subir una cuesta: la **energía de activación**. ^0
- La enzima la **rebaja**. La curva **B** tiene el pico más bajo, así que es la catalizada. ^1
- La energía liberada es igual en las dos: la enzima acelera, pero no cambia el resultado. ^2
= La reacción B
+ 0.2 | La B | b
+ 0.2 | Porque necesita menos energía de activación | activacion
## b)
- Es la zona de la enzima donde **se une el sustrato** y donde ocurre la reacción que lo convierte en **producto**.
- Tiene una forma que encaja solo con él: por eso cada enzima sirve para una reacción.
+ 0.2 | Donde se une el sustrato | sustrato
+ 0.2 | Donde se produce la catálisis | catalisis/reaccion/producto/transforma/convierte
## c)
- **En qué se parecen:** ninguno es una proteína, y los dos se unen a la enzima para que **funcione**.
- **En qué se diferencian:** el **cofactor** es **inorgánico**, un ion metálico; la **coenzima** es una molécula **orgánica**.
- **Ejemplos:** cofactor, el magnesio o el hierro; coenzima, el NAD⁺ o el FAD, que salen de vitaminas.
- Muchos libros llaman cofactor a los dos y tratan la coenzima como un tipo. Si lo explicas así, dilo claro; el documento de corrección usa la distinción de arriba.
+ 0.2 | Similitud: no son proteínas y ayudan a la enzima | proteica/proteicas/proteinas/proteina/ayudan/facilitan/funcione/necesarios/necesarias
+ 0.2 | Diferencia: inorgánico frente a orgánica | inorganico/inorganicos/inorganica/inorganicas, organica/organicas/organico/organicos
+ 0.2 | Ejemplo de cofactor | magnesio/hierro/cobre/zinc/manganeso/cobalto/mg/fe/cu/zn/mn
+ 0.2 | Ejemplo de coenzima | nad/nadh/fad/fadh2/coa/vitamina/vitaminas/atp/nadp
## d)
- **Inhibidor:** sustancia que se une a la enzima y **reduce o anula** su actividad.
- **Tipos:** **irreversible**, si se queda pegado y la estropea para siempre, y **reversible**, si puede soltarse. La reversible puede ser competitiva o no competitiva.
+ 0.2 | Se une a la enzima y frena o bloquea su actividad | reduce/disminuye/bloquea/anula/frena/disminuyendo/bloqueando/impide
+ 0.2 | Reversible e irreversible | irreversible, reversible
! Decir que la enzima «da energía» a la reacción. No da nada: hace que se necesite menos para empezar.

# 5B | 2 | El metabolismo | Sin oxígeno: glucosa y ácidos grasos
Respecto al metabolismo de los seres vivos:
a) (0,4 puntos) Indique las diferencias entre los organismos fotoautótrofos y quimioheterótrofos según sus fuentes de carbono y energía.
b) (0,8 puntos) Teniendo en cuenta que los organismos quimioheterótrofos pueden nutrirse de glucosa y ácidos grasos, razone brevemente cómo afectaría la falta de oxígeno al metabolismo de estos dos nutrientes.
c) (0,6 puntos) Indique a qué vías metabólicas corresponden las siguientes reacciones generales:
* 1. $\text{Acetil-CoA} + \mathrm{NAD^+} + \mathrm{FAD} + \mathrm{GDP} + \mathrm{P_i} + \mathrm{H_2O} \to \mathrm{CoA} + \mathrm{NADH} + \mathrm{FADH_2} + \mathrm{GTP} + \mathrm{CO_2}$
* 2. $\mathrm{H_2O} + \mathrm{CO_2} + \text{luz} \to \text{glucosa} + \mathrm{O_2}$
* 3. $\mathrm{NADH} + \mathrm{FADH_2} + \mathrm{O_2} \to \mathrm{NAD^+} + \mathrm{FAD} + \mathrm{H_2O}$
d) (0,2 puntos) Indique en qué orgánulo y, dentro del mismo, en qué compartimento ocurre el ciclo de Calvin.
~ Respirar, fermentar y hacer la fotosíntesis | respiracion metabolismo fotosintesis glucidos-lipidos
> El oxígeno es el final de la cadena. Si falta, se atasca todo lo que dependía de ella; lo único que tiene salida de emergencia es la glucosa.
%s dib 100 56 | caja g 14 13 24 9 azul glucosa & flecha 27 13 34 13 azul & caja p 46 13 22 9 azul piruvato & fp=flecha 58 14 69 20 azul & caja a 14 40 26 9 naranja ácido graso & flecha 28 40 34 40 naranja & caja b 49 40 28 9 naranja β-oxidación & fb=flecha 64 38 71 32 naranja & caja c 84 26 28 13 verde cadena respiratoria & bola o 84 8 5 cian O₂ & fo=flecha 84 14 84 18.5 cian :: Con oxígeno, los dos acaban en la cadena respiratoria | quita o fo & tinte c gris :: Sin oxígeno la cadena se para: nadie vacía el NADH ni el FADH₂ | quita fp & caja l 84 9 24 9 rojo lactato & flecha 58 12 71 10 rojo :: La glucosa aún tiene salida: fermentar | quita fb & tinte b gris & T 70 40 ✕ :: Los ácidos grasos no: se quedan sin usar
## a)
- Las palabras lo dicen: *foto* o *quimio* es la **energía**; *auto* o *hetero*, el **carbono**.
- **Fotoautótrofos,** como las plantas: energía de la **luz** y carbono del $\mathrm{CO_{2}}$.
- **Quimioheterótrofos,** como tú: energía y carbono de la **materia orgánica** que comen y oxidan.
+ 0.2 | Fotoautótrofos: luz y CO₂ | luz/solar/luminosa, co2/dioxido
+ 0.2 | Quimioheterótrofos: energía y carbono de compuestos orgánicos | organica/organicos/organicas/organico/oxidacion
## b)
- Sin oxígeno, nadie recoge los electrones al final de la **cadena respiratoria**. Se para, y el NADH y el $\mathrm{FADH_{2}}$ se quedan cargados. ^1
- **Glucosa:** no se oxida entera. Hace la glucólisis y después **fermenta**: el piruvato pasa a **lactato** y se recupera el $\mathrm{NAD^{+}}$. Da solo 2 ATP. ^2
- **Ácidos grasos:** la **β-oxidación** necesita $\mathrm{NAD^{+}}$ y FAD libres. Sin la cadena no se reponen, y no hay fermentación que los salve: **no se pueden usar**. ^3
+ 0.4 | La glucosa solo se oxida en parte, por fermentación | fermentacion/fermenta/fermentar/lactica/lactato/lactico
+ 0.4 | Los ácidos grasos no se oxidan, porque la cadena respiratoria no repone NAD⁺ y FAD | grasos, oxidacion/cadena/nad/fad/respiratoria
## c)
- **1.** Entra acetil-CoA y sale $\mathrm{CO_{2}}$: **ciclo de Krebs**.
- **2.** Con luz, de agua y $\mathrm{CO_{2}}$ sale glucosa: **fotosíntesis**.
- **3.** NADH y $\mathrm{FADH_{2}}$ ceden sus electrones al oxígeno, y sale agua: **cadena respiratoria**.
: Reacción 1 | glucólisis ; *ciclo de Krebs ; ciclo de Calvin | 0.2
: Reacción 2 | *fotosíntesis ; respiración celular ; fermentación | 0.2
: Reacción 3 | β-oxidación ; ciclo de Krebs ; *cadena respiratoria | 0.2
## d)
- En el **estroma** del **cloroplasto**: el líquido que rodea los tilacoides.
+ 0.2 | Estroma de los cloroplastos | estroma
! Contestar que, sin oxígeno, los ácidos grasos «también fermentan». Solo los azúcares tienen esa salida.
`);
