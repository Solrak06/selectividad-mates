/* Glosario del asistente: lo que contesta a «¿qué es…?». Cada línea es «término; otro nombre | lección | definición».
   «@ materia» abre una materia. Lo lee js/cerebro.js; la prueba (node pruebas/cerebro.mjs) comprueba que cada lección existe
   y que ningún término sale dos veces en la misma materia. */
window.GLOSARIO = String.raw`
@ lengua
prosa | generos-discursivos | La forma normal de escribir: renglones seguidos, sin medida ni rima. Una novela, una noticia y esta respuesta están en prosa.
haiku | novela-hoy | Poema japonés de tres versos, de cinco, siete y cinco sílabas, que fija un instante, casi siempre de la naturaleza. En español lo han escrito José Juan Tablada o Mario Benedetti.
fábula | generos-discursivos | Un relato breve, a menudo con animales que hablan, que termina en una moraleja.
leyenda | generos-discursivos | Un relato que mezcla algo que se da por ocurrido con lo fantástico, y que va ligado a un lugar. Las más conocidas en España son las de Bécquer.
oda | poesia-posguerra | Un poema que alaba a alguien o algo, en tono elevado. Neruda la llevó a lo cotidiano en las *Odas elementales*.
elegía | poesia-posguerra | Un poema que llora una muerte o una pérdida. Dos muy citadas: *Llanto por Ignacio Sánchez Mejías*, de Lorca, y la *Elegía* a Ramón Sijé, de Miguel Hernández.
égloga | generacion-27 | Un poema en el que unos pastores idealizados hablan de amor en medio de la naturaleza. Las de Garcilaso son las más conocidas en castellano.
narrador; tipos de narrador | la-regenta | La voz que cuenta la historia, que no es el autor. En **primera persona** es un personaje; en **tercera**, puede saberlo todo (omnisciente) o contar solo lo que se ve (objetivo).
novela | lit-realismo | Un relato largo en prosa, con personajes, tiempo y lugar, contado por un narrador. Es ficción, aunque cuente hechos que pudieron pasar.
novela picaresca; pícaro; picaresca | lit-realismo | La que cuenta, en primera persona, la vida de alguien pobre que sirve a varios amos y sale adelante con engaños. Empieza con el *Lazarillo de Tormes* (1554) y sigue con el *Guzmán de Alfarache* y el *Buscón*. Es anterior a la literatura que se estudia en segundo de Bachillerato.
adjetivo | morfologia | La palabra que dice cómo es un nombre y concuerda con él: «casa **blanca**», «días **largos**».
sustantivo; nombre sustantivo | morfologia | La palabra que nombra personas, cosas, lugares o ideas: «mesa», «Lucía», «libertad». Es el núcleo del sintagma nominal.
adverbio | morfologia | Una palabra que no cambia de género ni de número y que acompaña a un verbo, a un adjetivo o a otro adverbio: «llegó **tarde**», «**muy** alto».
preposición | morfologia | Una palabra que no cambia y que enlaza un término con lo anterior: *a, ante, bajo, con, contra, de, desde, en, entre, hacia, hasta, para, por, según, sin, sobre, tras*…
conjunción | morfologia | La palabra que une palabras u oraciones: *y, o, pero, que, porque, si, aunque*.
prefijo | formar-palabras | La pieza que se pone delante de la raíz y forma otra palabra: **in**útil, **re**hacer, **des**orden.
sufijo | formar-palabras | La pieza que se pone detrás de la raíz y forma otra palabra: pan**adero**, nacion**al**, bell**eza**.
hiato | tildes | Dos vocales seguidas que están en sílabas distintas: *te-a-tro*, *pa-ís*. Si la *i* o la *u* llevan la fuerza junto a una abierta, siempre van con tilde.
diptongo | tildes | Dos vocales que se dicen en la misma sílaba: *cie-lo*, *cau-sa*, *ciu-dad*.
sinónimo; sinónimos | lexico | Palabras distintas con un significado igual o muy parecido: «empezar» y «comenzar».
antónimo; antónimos | lexico | Palabras de significado opuesto: «frío» y «caliente», «vivo» y «muerto», «comprar» y «vender».
símbolo; símbolo literario | lit-teatro-xx | Una cosa concreta que, además de ser lo que es, quiere decir otra. En Lorca, la luna suele traer la muerte, y el caballo, el deseo.
sintagma; grupo sintáctico; sintagma nominal; sintagma verbal | sintaxis | Una palabra o un grupo de palabras que hace una sola función. Toma el nombre de su núcleo: «**casa** de campo» es nominal; «**cerca** del mar», adverbial.
oración subordinada; subordinación | compuesta | La que hace una función dentro de otra y no puede ir sola: «Quiero **que vengas**». Hay sustantivas, adjetivas y adverbiales.
soneto | poesia-posguerra | Catorce versos, casi siempre de once sílabas, en dos cuartetos y dos tercetos. La rima habitual es ABBA ABBA CDC DCD.
verso libre | generacion-27 | El que no tiene rima ni un número fijo de sílabas. El ritmo sale de repetir palabras, ideas o estructuras.
romance | generacion-27 | Una serie de versos de ocho sílabas que riman en asonante los pares y dejan sueltos los impares. Lorca lo renueva en el *Romancero gitano*.
rima asonante; rima consonante; rima | generacion-27 | Consonante: se repiten vocales y consonantes desde la última tónica («amor», «dolor»). Asonante: solo las vocales («luna», «bruma»).
tema de un texto | comentario-texto | De qué trata, dicho en una línea que empieza por un nombre: «La crítica al turismo masivo».
tesis | estructura-argumentos | La opinión que defiende quien escribe. Se puede estar de acuerdo o no con ella; con el tema, no.
argumento de autoridad | estructura-argumentos | El que se apoya en lo que dice alguien que sabe del asunto: una científica, un informe, una ley.
argumento de ejemplificación | estructura-argumentos | El que convence con un caso concreto que ilustra lo que se defiende.
estructura inductiva | estructura-argumentos | La que empieza por los datos o los ejemplos y deja la tesis para el final.
estructura deductiva | estructura-argumentos | La que da la tesis al principio y después la justifica.
estructura encuadrada; estructura circular | estructura-argumentos | La que pone la tesis al principio y la repite, reforzada, al final.
coherencia | cohesion | Que un texto tenga un solo tema, ideas ordenadas y nada que se contradiga. Es cosa del significado.
cohesión | cohesion | Que las frases estén enlazadas entre sí con repeticiones, sinónimos, pronombres y conectores. Es cosa de la forma.
adecuación | cohesion | Que el texto encaje con la situación: a quién se habla, dónde y para qué.
anáfora | cohesion | Palabra que recoge algo ya dicho: «Vi a Ana y **la** saludé». En poesía, además, repetir la misma palabra al empezar varios versos.
catáfora | cohesion | Palabra que anuncia algo que viene después: «Quiero **esto**: que vengas».
elipsis | cohesion | Quitar una palabra que se entiende sin decirla: «Yo pedí café y Luis, té».
hiperónimo | lexico | Palabra de significado amplio que incluye a otras: «flor» lo es de «rosa» y «clavel».
hipónimo | lexico | Palabra de significado concreto que cabe dentro de otra: «rosa» lo es de «flor».
campo semántico | lexico | Palabras de la misma clase que comparten una parte del significado: silla, sofá, banco, taburete.
familia léxica | lexico | Palabras que comparten la raíz: mar, marino, marea, submarino.
sinonimia | lexico | Relación entre palabras distintas que significan lo mismo o casi: «empezar» y «comenzar».
antonimia | lexico | Relación entre palabras de significado opuesto: «alto» y «bajo», «vivo» y «muerto».
polisemia | lexico | Una sola palabra con varios significados que vienen del mismo origen: la «hoja» del árbol y la del cuaderno.
homonimia | lexico | Dos palabras de origen distinto que han acabado escribiéndose igual: el «vino» que se bebe y «vino» de venir.
paronimia; parónimos | errores-frecuentes | Parecido entre dos palabras que se confunden: «infringir» una norma e «infligir» un castigo.
denotación | origen-palabras | El significado objetivo de una palabra, el del diccionario.
connotación | origen-palabras | Lo que una palabra sugiere además de lo que significa: «hogar» suena más cálido que «vivienda».
eufemismo | origen-palabras | Expresión suave que sustituye a otra dura o molesta: «daños colaterales» por muertos civiles.
tabú | origen-palabras | Palabra que se evita porque ofende o incomoda. En su lugar se usa un eufemismo.
metonimia | origen-palabras | Nombrar una cosa por otra que está en contacto con ella: «beber un vaso», «leer a Lorca».
metáfora | origen-palabras | Llamar a una cosa con el nombre de otra a la que se parece: «tus ojos son dos luceros».
extranjerismo | formar-palabras | Palabra tomada de otra lengua. Si se adapta se escribe normal («fútbol»); si no, en cursiva («*software*»).
neologismo | formar-palabras | Palabra nueva en la lengua, inventada o tomada de otra: «tuitear», «gentrificación».
cultismo | origen-palabras | Palabra tomada del latín o el griego casi sin cambios: «capítulo». La que sí cambió con el uso es patrimonial: «cabildo».
parasíntesis; palabra parasintética | formar-palabras | Formar una palabra con dos piezas a la vez, de modo que con una sola no existe: «en-roj-ecer».
composición | formar-palabras | Formar una palabra uniendo dos: «sacacorchos», «agridulce».
derivación | formar-palabras | Formar una palabra añadiendo prefijos o sufijos a una raíz: «des-hacer», «pan-adero».
acortamiento | formar-palabras | Palabra recortada: «bici», «profe», «cine».
acrónimo | formar-palabras | Palabra hecha con trozos o iniciales que se lee seguida: «ovni», «informática».
morfema | morfologia | La pieza más pequeña de una palabra que tiene significado, léxico o gramatical.
lexema; raíz de una palabra | morfologia | La pieza que lleva el significado principal y se repite en toda la familia: «niñ-» en niño, niñez y aniñado.
interfijo | morfologia | Pieza sin significado que une la raíz y el sufijo: la «-c-» de «cafecito».
determinante | morfologia | Palabra que va delante del nombre y lo concreta: «esta», «mi», «algunos», «tres».
pronombre | morfologia | Palabra que ocupa el sitio de un nombre: «ella», «eso», «alguien», «quien».
locución | morfologia | Grupo de palabras que funciona como una sola: «a pesar de», «echar de menos», «de repente».
perífrasis verbal | sintaxis | Dos o más verbos que forman un solo núcleo: «tengo que irme», «voy a leer», «sigue lloviendo».
sujeto | sintaxis | Lo que concuerda con el verbo en número y persona. Prueba: cambia el número del verbo y mira qué cambia con él.
complemento directo; cd | sintaxis | Lo que se puede cambiar por «lo, la, los, las» y pasa a sujeto en la pasiva: «Leí **el libro**», «Lo leí».
complemento indirecto; ci | sintaxis | A quien va dirigida la acción. Se cambia por «le» o «les»: «Di pan **a los patos**», «Les di pan».
complemento de régimen; suplemento | complementos | El que lleva la preposición que pide el verbo: «confiar **en** ti», «hablar **de** cine». Se sustituye por preposición más pronombre.
atributo | complementos | Lo que se dice del sujeto con «ser», «estar» o «parecer». Se cambia por «lo»: «Está cansada», «Lo está».
complemento predicativo | complementos | El que habla a la vez del verbo y de un nombre, con el que concuerda: «Las niñas volvieron **cansadas**».
complemento circunstancial | complementos | El que añade cuándo, dónde, cómo o por qué. Se puede quitar sin que la oración se rompa.
complemento agente | complementos | Quien hace la acción en una pasiva, con «por»: «El gol fue marcado **por ella**».
oración impersonal | gramaticalidad | La que no tiene sujeto ni puede tenerlo: «Hay problemas», «Llueve», «Se vive bien aquí».
pasiva refleja | gramaticalidad | Pasiva con «se» y sujeto que concuerda con el verbo: «**Se venden** pisos».
dativo ético; se expresivo; dativo de interés | gramaticalidad | Pronombre que se puede quitar y solo da énfasis: «**Me** comí la pizza entera».
leísmo | errores-frecuentes | Usar «le» como complemento directo: «Le vi ayer» se admite para un hombre; «El libro le leí» es incorrecto.
laísmo | errores-frecuentes | Usar «la» como complemento indirecto: «*La dije que viniera*» en vez de «Le dije».
dequeísmo | errores-frecuentes | Poner «de» donde no va: «*Pienso de que*». Prueba: pregunta «¿qué pienso?», no «¿de qué pienso?».
queísmo | errores-frecuentes | Quitar un «de» que hace falta: «*Me alegro que vengas*» en vez de «Me alegro **de** que vengas».
oración coordinada | compuesta | La formada por oraciones del mismo nivel unidas por un nexo: «Vino **y** se fue».
oración subordinada sustantiva | compuesta | La que hace de nombre dentro de otra. Se cambia por «eso»: «Quiero **que vengas**», «Quiero eso».
oración subordinada adjetiva; oración de relativo | relativas | La que completa a un nombre, como un adjetivo, y empieza por un relativo: «El libro **que me diste**».
oración subordinada adverbial | relativas | La que expresa tiempo, causa, condición, concesión o finalidad: «Iré **aunque llueva**».
relativo especificativo; especificativa | relativas | La que limita de qué o de quiénes se habla y va sin comas: «Los alumnos que estudiaron aprobaron» (solo esos).
explicativa | relativas | La que añade un dato y va entre comas: «Los alumnos, que estudiaron, aprobaron» (todos).
deíxis | conectores | Palabras que solo se entienden sabiendo quién habla, dónde y cuándo: «yo», «aquí», «ayer».
modalización | conectores | Las huellas que deja quien opina: «por desgracia», «quizá», «es evidente que».
conector | conectores | Palabra que une ideas y dice cómo se relacionan: «sin embargo», «por tanto», «además».
falacia | falacias-repaso | Argumento que parece bueno y no lo es, como atacar a la persona en vez de a su idea.
infinitivo, gerundio y participio; formas no personales; gerundio; infinitivo; participio | sintaxis | Las formas del verbo que no dicen quién hace la acción: cantar, cantando, cantado.
bilingüismo | variedades | Que una persona o una sociedad use dos lenguas con soltura.
diglosia | variedades | Que de dos lenguas que conviven una tenga más prestigio y se use en lo formal, y la otra quede para casa.
dialecto | acentos | La variedad de una lengua propia de un territorio. Nadie habla «la lengua» a secas: todos hablamos alguna variedad.
seseo | acentos | Pronunciar «c» y «z» como «s». Es lo normal en América, Canarias y parte de Andalucía.
ceceo | acentos | Pronunciar la «s» como «z». Se da en zonas del sur de Andalucía.
yeísmo | acentos | Pronunciar igual «ll» e «y»: «pollo» y «poyo». Es lo más extendido.
voseo | acentos | Usar «vos» en lugar de «tú», como en Argentina: «vos sabés».
registro | generos-discursivos | La manera de hablar según la situación: formal en un juzgado, coloquial con amigos.
editorial | medios | Artículo sin firma que da la opinión del periódico.
columna | medios | Artículo de opinión firmado, con estilo personal.
crónica | medios | Texto que cuenta un hecho y a la vez lo valora, escrito por alguien que ha estado allí.
bulo; fake news | medios | Noticia falsa que se difunde a propósito.
Realismo | lit-realismo | Movimiento de la segunda mitad del XIX que retrata la sociedad de su tiempo. En España, Galdós y Clarín.
Naturalismo | lit-realismo | El Realismo llevado al laboratorio: los personajes están determinados por la herencia y el ambiente. Emilia Pardo Bazán lo discutió y lo practicó.
estilo indirecto libre | la-regenta | Cuando el narrador cuenta con las palabras y el pensamiento de un personaje, sin avisar. Es un sello de *La Regenta*.
Modernismo | lit-98-27 | Movimiento de hacia 1900 que busca la belleza, la música del verso y los mundos lejanos. Lo abre Rubén Darío.
Generación del 98; noventayochistas | lit-98-27 | Escritores preocupados por España y por el sentido de la vida: Unamuno, Baroja, Azorín, Machado, Maeztu.
nivola | lit-98-27 | El nombre que Unamuno dio a sus novelas de ideas y diálogo, casi sin paisaje, como *Niebla*.
esperpento | machado-valle | La manera de Valle-Inclán de deformar la realidad, como un espejo cóncavo, para enseñar lo grotesca que ya es. *Luces de bohemia* es la obra clave.
Novecentismo; Generación del 14 | vanguardias | Intelectuales de hacia 1914 que buscan rigor, Europa y una prosa cuidada: Ortega, Pérez de Ayala, Miró, Juan Ramón Jiménez.
greguería | vanguardias | Frase breve, inventada por Ramón Gómez de la Serna, que junta metáfora y humor.
vanguardias | vanguardias | Movimientos de principios del XX que rompen con lo anterior: futurismo, cubismo, ultraísmo, creacionismo, surrealismo.
surrealismo | vanguardias | Movimiento que escribe desde el sueño y el inconsciente, sin que la razón corrija. Está en *Poeta en Nueva York* o en *Sobre los ángeles*.
poesía pura | generacion-27 | La que quita lo anecdótico y lo sentimental para quedarse con lo esencial. Su maestro es Juan Ramón Jiménez, y su heredero, Guillén.
Generación del 27 | generacion-27 | Poetas que unen tradición y vanguardia: Lorca, Alberti, Cernuda, Salinas, Guillén, Aleixandre. Se llaman así por el homenaje a Góngora de 1927.
Sinsombrero | generacion-27 | Las artistas y escritoras de la época del 27, como María Teresa León, Concha Méndez, Ernestina de Champourcin o Maruja Mallo.
tremendismo | lit-posguerra | Novela de los años cuarenta que muestra lo más duro y violento. Su modelo es *La familia de Pascual Duarte*, de Cela.
realismo social | lit-posguerra | La literatura de los años cincuenta que denuncia la desigualdad con un personaje colectivo y un narrador que casi no opina.
poesía desarraigada | poesia-posguerra | La de quienes ven un mundo roto y lo dicen con angustia, como Dámaso Alonso en *Hijos de la ira*.
poesía arraigada | poesia-posguerra | La de los poetas de posguerra que ven un mundo en orden, con fe y formas clásicas, como Luis Rosales.
posibilismo | teatro-posguerra | La postura de Buero Vallejo: escribir de modo que la censura lo deje pasar y aun así diga algo.
realismo mágico | lit-actual-hispanoamerica | Contar lo maravilloso como si fuera normal. Su obra más conocida es *Cien años de soledad*, de García Márquez.
boom | boom | La explosión de la novela hispanoamericana en los años sesenta: Vargas Llosa, Cortázar, García Márquez, Fuentes.
monólogo interior | novela-experimental | El pensamiento de un personaje tal como le viene, a veces sin puntuación. Está en *Tiempo de silencio* o en *Cinco horas con Mario*.
aliteración | poesia-posguerra | Repetir un sonido para que se note: «bajo el ala aleve del leve abanico».
hipérbole | origen-palabras | Exagerar mucho: «Te lo he dicho mil veces».
símil; comparación | origen-palabras | Comparar dos cosas con «como» u otra palabra parecida: «blanco como la nieve».
personificación; prosopopeya | origen-palabras | Dar rasgos humanos a lo que no lo es: «el viento se queja».
hipérbaton | generacion-27 | Cambiar el orden normal de la frase: «Del salón en el ángulo oscuro».
oxímoron | origen-palabras | Juntar dos palabras que se contradicen: «música callada».
@ historia
revolución | cadiz-1812 | Un cambio profundo y rápido en quién manda o en cómo vive una sociedad. La liberal acaba con el Antiguo Régimen; la obrera quiere acabar con el capitalismo.
golpe de estado | guerra-civil | La toma del poder por la fuerza y contra la ley, casi siempre por militares. En España: Primo de Rivera en 1923, julio de 1936 y el fallido 23-F de 1981. En el XIX se llama pronunciamiento, y suele hacerse para cambiar el gobierno.
democracia | constitucion-1978 | El sistema en el que manda la ciudadanía, que elige a quien gobierna en elecciones libres. Lleva consigo separación de poderes, ley igual para todos y derechos que nadie puede quitar.
dictadura | franquismo | El gobierno de una persona o un grupo que concentra el poder sin elecciones libres ni quien lo controle, y que limita las libertades. En España, las de Primo de Rivera (1923-1930) y Franco (1939-1975).
república | segunda-republica | La forma de Estado en la que la jefatura no se hereda: se elige. España ha tenido dos, de 1873 a 1874 y de 1931 a 1939.
monarquía | restauracion | La forma de Estado con un rey o una reina, cargo que casi siempre se hereda. Puede ser absoluta, si concentra el poder, o parlamentaria, como hoy en España, si reina pero no gobierna.
burguesía | clases-ciudades | La clase que vive de sus negocios, sus propiedades o su profesión: comerciantes, fabricantes, banqueros, abogados. Es la que más gana con la revolución liberal del XIX.
nobleza | crisis-antiguo-regimen | El estamento con títulos, tierras y privilegios de nacimiento, como no pagar impuestos directos. Los pierde al caer el Antiguo Régimen.
feudalismo; sistema feudal | reinos-cristianos | La manera de organizarse la Europa medieval: el rey da tierras a los nobles a cambio de fidelidad y ayuda en la guerra, y los campesinos las trabajan y entregan parte de la cosecha.
absolutismo; monarquía absoluta; absolutista | borbones | El sistema en el que el rey reúne todos los poderes y dice tenerlos de Dios. En España lo refuerzan los Borbones en el XVIII, y Fernando VII lo restaura en 1814 y en 1823.
capitalismo | movimiento-obrero | El sistema económico en el que las fábricas, las tierras y las empresas son privadas, se produce para ganar dinero en un mercado y se trabaja a cambio de un salario.
socialismo | movimiento-obrero | La idea de que la riqueza y los medios para producirla deben estar al servicio de todos, no de unos pocos. En España lo organizan el PSOE, desde 1879, y la UGT, desde 1888.
comunismo | movimiento-obrero | La corriente que, desde Marx, quiere una sociedad sin clases ni propiedad privada de los medios de producción. En España, el PCE nace en 1921.
fascismo | bienio-frente-popular | El movimiento que Mussolini lleva al poder en Italia en 1922: jefe único, nación por encima de la persona, violencia contra el rival y rechazo de la democracia. En España lo sigue Falange, fundada en 1933.
nacionalismo | nacionalismos-98 | La idea de que un pueblo con lengua, historia o costumbres propias forma una nación y debe decidir sobre sí mismo.
revolución industrial | industria | El paso de fabricar a mano a fabricar con máquinas y en fábricas, desde finales del XVIII en Gran Bretaña. A España llega tarde y por zonas: textil en Cataluña, hierro en el País Vasco.
sufragio universal; sufragio universal masculino; sufragio femenino | segunda-republica | Que voten todos los adultos, sin mirar cuánto dinero tienen. En España, para los hombres, en 1868 y otra vez en 1890. Las mujeres votaron por primera vez en unas generales en 1933.
liberalismo; liberales | crisis-antiguo-regimen | La idea contraria al absolutismo: soberanía nacional, Constitución, división de poderes, igualdad ante la ley y propiedad privada.
monarquía parlamentaria | constitucion-1978 | El rey es jefe del Estado pero no gobierna: el gobierno sale del Parlamento, que eligen los ciudadanos. Es la forma del Estado en España desde 1978.
constitución | cadiz-1812 | La ley más importante de un Estado: dice quién manda, cómo se reparte el poder y qué derechos hay. Ninguna otra ley puede ir contra ella.
Atapuerca | raices | Yacimientos de Burgos con restos humanos de hace más de ochocientos mil años, entre los más antiguos de Europa occidental.
Tartessos | raices | Pueblo del suroeste peninsular, rico en metales, que comerció con los fenicios entre los siglos IX y VI a. C.
romanización | roma-visigodos | El proceso por el que los pueblos de la Península adoptaron la lengua, las leyes y la vida de Roma.
Hispania | roma-visigodos | El nombre que Roma dio a la Península. La conquistó entre el 218 y el 19 a. C.
visigodos | roma-visigodos | Pueblo germánico que gobernó la Península desde el siglo VI hasta el 711, con capital en Toledo.
Califato de Córdoba | al-andalus | La etapa de mayor poder de al-Ándalus, de 929 a 1031. La abrió Abderramán III al proclamarse califa.
taifas; reinos de taifas | al-andalus | Los pequeños reinos en que se rompió al-Ándalus al caer el Califato, en 1031. Pagaban parias a los cristianos.
parias | reinos-cristianos | Tributos que las taifas pagaban a los reinos cristianos a cambio de paz.
muladí | tres-culturas-navarra | Cristiano, o hijo de cristianos, que se convirtió al islam en al-Ándalus.
mozárabe | tres-culturas-navarra | Cristiano que vivía en al-Ándalus y conservaba su religión.
mudéjar | tres-culturas-navarra | Musulmán que vivía en territorio cristiano y conservaba su religión.
Mesta | reinos-cristianos | La organización de ganaderos de Castilla que protegía el paso de las ovejas. La creó Alfonso X en 1273.
repoblación | reinos-cristianos | Ocupar y poner a trabajar las tierras conquistadas a al-Ándalus, con presuras, concejos o grandes señoríos.
Reyes Católicos | monarquia-hispanica | Isabel de Castilla y Fernando de Aragón. Unieron dos coronas que conservaron sus leyes por separado, tomaron Granada y financiaron a Colón.
Inquisición | monarquia-hispanica | Tribunal que perseguía la herejía. Los Reyes Católicos lo implantaron en Castilla en 1478, y duró hasta el siglo XIX.
Tratado de Tordesillas | monarquia-hispanica | El reparto de las tierras por descubrir entre Castilla y Portugal, en 1494.
Comunidades; comuneros; guerra de las Comunidades | austrias-mayores | La revuelta de las ciudades castellanas contra Carlos I, entre 1520 y 1521. Acabó con la derrota de Villalar.
Germanías | austrias-mayores | La revuelta de los artesanos de Valencia y Mallorca contra los nobles, en tiempos de Carlos I.
mita | austrias-mayores | Trabajo obligatorio y por turnos de los indígenas, sobre todo en las minas de Potosí.
encomienda | austrias-mayores | Grupo de indígenas que se confiaba a un español. Le daban trabajo o tributos a cambio de protección y evangelización.
valido | austrias-menores | La persona de confianza en quien el rey dejaba el gobierno. Los más conocidos son el duque de Lerma y el conde-duque de Olivares.
Unión de Armas | austrias-menores | El plan de Olivares para que todos los reinos pusieran soldados y dinero. Ayudó a que Cataluña y Portugal se rebelaran en 1640.
expulsión de los moriscos | austrias-menores | La orden de Felipe III, en 1609, que echó a unas trescientas mil personas. Valencia y Aragón perdieron mucha mano de obra.
Guerra de Sucesión | borbones | La guerra de 1701 a 1714 por el trono de Carlos II, entre Felipe de Anjou y el archiduque Carlos. Ganó el primero: Felipe V.
Decretos de Nueva Planta | borbones | Las leyes con las que Felipe V suprimió las instituciones propias de Valencia, Aragón, Mallorca y Cataluña.
Tratado de Utrecht | borbones | La paz de 1713: Felipe V es reconocido rey, y España pierde sus territorios europeos, Gibraltar y Menorca.
Pactos de Familia | borbones | Las alianzas de los Borbones de España con los de Francia, en el siglo XVIII.
despotismo ilustrado | reformismo-ilustrado | «Todo para el pueblo, pero sin el pueblo»: reyes absolutos que reforman la economía y la cultura. En España, Carlos III.
motín de Esquilache | reformismo-ilustrado | La protesta de Madrid en 1766, por la subida del pan y la prohibición de capas largas y sombreros de ala ancha.
Antiguo Régimen | crisis-antiguo-regimen | El sistema anterior al liberalismo: rey absoluto, sociedad de estamentos con privilegios y economía agraria.
estamento | crisis-antiguo-regimen | Grupo social cerrado, fijado por el nacimiento y la ley. Nobleza y clero tenían privilegios; el tercer estado, no.
abdicaciones de Bayona | crisis-antiguo-regimen | En mayo de 1808, Carlos IV y Fernando VII ceden la corona a Napoleón, que se la da a su hermano José.
afrancesado | crisis-antiguo-regimen | Español que apoyó a José I, por convicción o por conservar el puesto.
juntas | crisis-antiguo-regimen | Los gobiernos que se formaron en 1808 en cada zona para dirigir la lucha contra los franceses.
Cortes de Cádiz | cadiz-1812 | La asamblea que, en plena guerra, aprobó la primera Constitución española y desmontó el Antiguo Régimen, de 1810 a 1813.
Constitución de 1812; la Pepa | cadiz-1812 | La primera Constitución de España: soberanía nacional, división de poderes y sufragio masculino indirecto. Se aprobó el 19 de marzo.
soberanía nacional | cadiz-1812 | Que el poder viene de la nación y no del rey. Es la idea de las Cortes de Cádiz.
soberanía compartida | constituciones-desamortizacion | Que el poder se reparte entre el rey y las Cortes. Es la idea de los moderados, en 1845 y en 1876.
Manifiesto de los Persas | fernando-vii | El escrito de 1814 con el que un grupo de diputados pidió a Fernando VII que volviera al absolutismo.
pronunciamiento | fernando-vii | Levantamiento de un grupo de militares para cambiar el Gobierno o el régimen. El de Riego, en 1820, devolvió la Constitución de Cádiz.
Trienio Liberal | fernando-vii | Los tres años, de 1820 a 1823, en que Fernando VII tuvo que gobernar con la Constitución de 1812.
Cien Mil Hijos de San Luis | fernando-vii | El ejército francés que entró en España en 1823 y devolvió el poder absoluto a Fernando VII.
Década Ominosa | fernando-vii | Los diez últimos años de Fernando VII, de 1823 a 1833, de absolutismo y persecución de liberales.
criollos | fernando-vii | Descendientes de españoles nacidos en América. Dirigieron las independencias.
Pragmática Sanción | fernando-vii | La norma que en 1830 permitió reinar a las mujeres. Abrió el paso a Isabel II y el conflicto con su tío Carlos.
Ley Sálica | fernando-vii | La norma traída por Felipe V que cerraba el trono a las mujeres mientras hubiera un varón en la familia.
carlismo; carlistas; guerras carlistas | isabel-ii | El movimiento que defendía a Carlos María Isidro, el absolutismo, la religión y los fueros, con el lema «Dios, Patria, Rey».
fueros | isabel-ii | Las leyes propias de un territorio, como las del País Vasco y Navarra.
Convenio de Vergara; abrazo de Vergara | isabel-ii | El acuerdo de 1839 entre Espartero y Maroto que cerró la primera guerra carlista en el norte.
moderados | isabel-ii | Los liberales que querían un rey con mucho poder, sufragio muy limitado y orden. Los dirigía Narváez.
progresistas | isabel-ii | Los liberales que querían más poder para las Cortes, ayuntamientos elegidos y algo más de sufragio. Los dirigía Espartero.
Estatuto Real | constituciones-desamortizacion | La carta de 1834 con la que María Cristina concedió unas Cortes, sin reconocer derechos ni soberanía nacional.
sufragio censitario | constituciones-desamortizacion | El voto limitado a quienes pagaban cierta cantidad de impuestos.
desamortización | constituciones-desamortizacion | Quitar tierras a la Iglesia o a los ayuntamientos y venderlas en subasta. Mendizábal, en 1836, las del clero; Madoz, en 1855, también las municipales.
Pacto de Ostende | sexenio | El acuerdo de 1866 entre progresistas y demócratas para echar a Isabel II.
La Gloriosa; revolución de 1868 | sexenio | La revolución de septiembre de 1868 que mandó al exilio a Isabel II.
Sexenio Democrático | sexenio | Los seis años de 1868 a 1874: revolución, Constitución de 1869, Amadeo I y Primera República.
Primera República | sexenio | El régimen de febrero de 1873 a 1874. Tuvo cuatro presidentes en menos de un año: Figueras, Pi y Margall, Salmerón y Castelar.
cantonalismo | sexenio | El levantamiento de 1873 de quienes querían una república federal hecha desde abajo. Cartagena fue el cantón que más resistió.
Restauración | restauracion | El periodo que empieza con la vuelta de los Borbones, a fin de 1874. Su sistema de partidos duró hasta 1923.
Cánovas; Cánovas del Castillo | restauracion | El político conservador que diseñó la Restauración, la Constitución de 1876 y el turno de partidos. Lo asesinó un anarquista en 1897.
Sagasta | restauracion | El jefe del Partido Liberal, que se alternaba con Cánovas. Con él llegaron la ley de asociaciones y el sufragio universal masculino, en 1890.
turnismo; turno pacífico; turno de partidos | restauracion | El reparto del poder entre conservadores y liberales en la Restauración. Primero se cambiaba de Gobierno y después se fabricaban las elecciones.
caciquismo; cacique | restauracion | El control del voto por personas poderosas de cada comarca, que daban favores o presionaban.
encasillado | restauracion | La lista de quién iba a ganar en cada distrito, que se preparaba en Madrid antes de votar.
pucherazo | restauracion | Falsear unas elecciones: votos de difuntos, urnas cambiadas, actas inventadas.
Constitución de 1876 | restauracion | La de la Restauración: soberanía compartida, rey con mucho poder y católica, pero con tolerancia. Estuvo en vigor hasta 1923.
Desastre del 98; crisis del 98 | nacionalismos-98 | La derrota ante Estados Unidos en 1898, con la pérdida de Cuba, Puerto Rico y Filipinas.
regeneracionismo | nacionalismos-98 | La corriente que, tras el 98, pide modernizar España: «escuela y despensa», decía Joaquín Costa.
Bases de Manresa | nacionalismos-98 | El programa del catalanismo conservador de 1892, que pedía un poder propio para Cataluña.
Sabino Arana | nacionalismos-98 | El fundador del Partido Nacionalista Vasco, en 1895.
arancel; proteccionismo | industria | Poner impuestos a lo que viene de fuera para proteger lo de dentro. Es lo contrario del librecambio.
Ley Moyano | clases-ciudades | La ley de educación de 1857. Hizo obligatoria la primaria y ordenó la enseñanza durante más de un siglo.
anarquismo | movimiento-obrero | Movimiento obrero que rechaza el Estado y los partidos. En España tuvo mucha fuerza en Cataluña y Andalucía, con la CNT desde 1910.
PSOE; Partido Socialista | movimiento-obrero | Partido fundado en 1879 por Pablo Iglesias. Su sindicato, la UGT, nació en 1888.
CNT | movimiento-obrero | El gran sindicato anarquista, fundado en Barcelona en 1910.
Semana Trágica | alfonso-xiii | La revuelta de Barcelona de julio de 1909 contra el envío de reservistas a Marruecos. Acabó con la ejecución de Ferrer Guardia.
crisis de 1917 | alfonso-xiii | Tres protestas en un año: la de los militares, la de los parlamentarios en Barcelona y la huelga general.
Annual; desastre de Annual | alfonso-xiii | La derrota de 1921 en el Rif, con miles de soldados muertos. Desacreditó al Ejército y al rey.
dictadura de Primo de Rivera; Primo de Rivera | primo-de-rivera | El régimen militar de 1923 a 1930, aceptado por Alfonso XIII. Acabó con la guerra de Marruecos y no encontró salida política.
Pacto de San Sebastián | primo-de-rivera | El acuerdo de agosto de 1930 entre republicanos y catalanistas para traer la República.
Segunda República | segunda-republica | El régimen democrático proclamado el 14 de abril de 1931. Duró en toda España hasta el golpe de julio de 1936.
Constitución de 1931 | segunda-republica | La de la Segunda República: Estado laico, autonomía para las regiones, una sola cámara y voto para las mujeres.
Clara Campoamor | segunda-republica | La diputada que defendió y consiguió el voto femenino en las Cortes de 1931.
bienio reformista; bienio azañista | reformas-republica | De 1931 a 1933, con Azaña: reforma agraria, militar, educativa, laboral y Estatuto de Cataluña.
reforma agraria | reformas-republica | La ley de 1932 que quería repartir grandes fincas entre jornaleros. Avanzó muy despacio.
Casas Viejas | reformas-republica | El pueblo de Cádiz donde, en enero de 1933, la Guardia de Asalto mató a campesinos. Hundió al Gobierno de Azaña.
CEDA | bienio-frente-popular | La gran coalición católica de derechas, dirigida por Gil-Robles, que ganó más escaños que nadie en 1933.
revolución de Asturias; octubre de 1934 | bienio-frente-popular | La insurrección minera de octubre de 1934, tras la entrada de la CEDA en el Gobierno. La sofocó el Ejército.
Frente Popular | bienio-frente-popular | La coalición de izquierdas que ganó las elecciones de febrero de 1936.
Guerra Civil | guerra-civil | La guerra de 1936 a 1939 entre la República y los militares sublevados, que ganó Franco.
Brigadas Internacionales | guerra-civil | Los voluntarios de muchos países, unos treinta y cinco mil, que lucharon por la República.
Legión Cóndor | guerra-civil | La unidad de aviación alemana que ayudó a Franco. Bombardeó Gernika en abril de 1937.
Comité de No Intervención | guerra-civil | El acuerdo europeo para no dar armas a ningún bando. Alemania, Italia y la URSS no lo cumplieron.
batalla del Ebro | fases-guerra | La más larga y sangrienta de la guerra, de julio a noviembre de 1938. Dejó a la República sin fuerzas.
colectivizaciones | retaguardias | Fábricas y tierras que pasaron a manos de sus trabajadores en la zona republicana, sobre todo con la CNT.
franquismo; Franco; dictadura de Franco; dictadura franquista | franquismo | La dictadura de Franco, de 1939 a 1975: un solo jefe, un solo partido, sin derechos políticos.
Movimiento Nacional; FET y de las JONS | franquismo | El partido único del franquismo, creado en 1937 al unir a la fuerza falangistas y carlistas.
Leyes Fundamentales | franquismo | El conjunto de normas que hacía de constitución sin serlo durante el franquismo.
nacionalcatolicismo | franquismo | La unión de la Iglesia y el Estado franquista: la moral católica era ley y se enseñaba en la escuela.
autarquía | economia-franquismo | La política económica de los años cuarenta: producirlo todo dentro y apenas comerciar. Trajo hambre y mercado negro.
estraperlo | economia-franquismo | El mercado negro de la posguerra. El nombre viene de un escándalo de juego de 1935.
Plan de Estabilización; Plan de 1959 | economia-franquismo | Las medidas de 1959 que abrieron la economía al exterior y dieron paso al crecimiento de los sesenta.
desarrollismo | economia-franquismo | El fuerte crecimiento de los años sesenta, con industria, turismo y dinero de los emigrantes.
plan Marshall | economia-franquismo | La ayuda de Estados Unidos para reconstruir Europa, desde 1948. España quedó fuera por ser una dictadura.
Contubernio de Múnich | oposicion-franquismo | Como llamó el régimen a la reunión de 1962 en la que opositores de dentro y de fuera pidieron democracia para España.
proceso 1001 | oposicion-franquismo | El juicio de 1973 contra los dirigentes de Comisiones Obreras.
Carrero Blanco | oposicion-franquismo | El presidente del Gobierno al que ETA mató en diciembre de 1973. Era quien debía continuar el régimen.
Transición | transicion | El paso de la dictadura a la democracia, desde la muerte de Franco en 1975 hasta la consolidación de principios de los ochenta.
Ley para la Reforma Política | transicion | La ley de 1976 que permitió elegir unas Cortes por sufragio universal. La aprobaron las propias Cortes franquistas y un referéndum.
Adolfo Suárez | transicion | El presidente que dirigió la Transición, de 1976 a 1981, y ganó con la UCD las elecciones de 1977.
Pactos de la Moncloa | transicion | Los acuerdos de octubre de 1977 entre Gobierno, partidos y agentes sociales para frenar la crisis económica.
Constitución de 1978 | constitucion-1978 | La vigente: monarquía parlamentaria, Estado social y democrático de derecho y autonomías. Se votó el 6 de diciembre.
Estado de las autonomías; Estado autonómico | constitucion-1978 | El modelo de la Constitución de 1978: comunidades con parlamento, gobierno y competencias propias.
23-F; golpe de Tejero | democracia | El intento de golpe de Estado del 23 de febrero de 1981, cuando Tejero asaltó el Congreso.
estado de bienestar | democracia | Sanidad, educación, pensiones y ayudas para todos, pagadas con impuestos. En España se amplía en los ochenta.
ETA | memoria | Organización terrorista vasca nacida en 1959. Mató a más de ochocientas personas y se disolvió en 2018.
GAL | memoria | Los grupos que, entre 1983 y 1987, asesinaron a personas a las que relacionaban con ETA, con participación de cargos del Estado.
ley de Memoria Democrática; memoria histórica; memoria democrática | memoria | El reconocimiento de las víctimas de la guerra y la dictadura. Hay una ley de 2007 y otra de 2022, que la sustituye.
CEE; entrada en Europa | espana-europa-mundo | La Comunidad Económica Europea, hoy Unión Europea. España entró el 1 de enero de 1986, a la vez que Portugal.
OTAN | espana-europa-mundo | La alianza militar occidental. España entró en 1982 y lo confirmó en el referéndum de 1986.
ley D'Hondt; ley de D'Hondt; sistema D'Hondt; ley de hondt | transicion | El sistema que reparte los escaños de cada provincia dividiendo los votos de cada partido entre 1, 2, 3… y eligiendo los cocientes más altos.
fuente primaria | comentario-historia | La hecha en la misma época que se estudia: una carta, una ley, una foto. La secundaria se escribe después.
@ filosofia
libertad en Sartre; condenados a ser libres; la libertad según Sartre | libertad-beauvoir | No venimos con un guion hecho: siempre elegimos, y no elegir también es elegir. Por eso Sartre dice que estamos «condenados a ser libres». Echarle la culpa a otro es **mala fe**.
filosofía | presocraticos | Pensar con razones, y no por costumbre, sobre las preguntas más generales: qué hay, qué podemos saber, cómo hay que vivir. La palabra es griega y quiere decir «amor a la sabiduría».
moral; diferencia entre ética y moral | etica-kant | Las normas y costumbres con las que una persona o un grupo separa lo que está bien de lo que está mal. La ética es la reflexión sobre esas normas.
libertad | libertad-beauvoir | Poder elegir y responder de lo que se elige. Para Kant es obedecer la ley que se da uno mismo; para Sartre, algo de lo que no se puede escapar.
ilustración; siglo de las luces; la ilustración | ilustracion-feminismo | El movimiento del siglo XVIII que confía en la razón, la educación y la ciencia para mejorar la vida y criticar el poder sin límites. Kant la resume en «atrévete a pensar por ti mismo».
ética | etica-aristoteles | La parte de la filosofía que se pregunta cómo hay que vivir y por qué algo está bien o mal.
metafísica | aristoteles | La parte de la filosofía que se pregunta por lo que hay más allá de lo que se mide: qué es ser, qué es el alma, si existe Dios.
arjé | presocraticos | El principio del que sale todo, según los primeros filósofos: el agua para Tales, el aire para Anaxímenes.
logos | presocraticos | Razón, palabra y orden. Para Heráclito, la ley que gobierna los cambios.
relativismo | socrates | La idea de que la verdad depende de quien mira. «El hombre es la medida de todas las cosas», decía Protágoras.
mayéutica | socrates | El método de Sócrates: preguntar hasta que la otra persona saca la respuesta por sí misma.
ironía socrática | socrates | Hacer como que no se sabe para que el otro se explique y descubra sus contradicciones.
intelectualismo moral | socrates | La idea de que quien conoce el bien lo hace, y quien obra mal es porque no sabe.
Idea; Ideas de Platón; teoría de las Ideas | platon | Para Platón, el modelo perfecto, eterno e inmutable del que las cosas son copias. Se capta con la razón, no con los sentidos.
mito de la caverna; caverna; caverna de Platón | platon | La imagen de Platón: vivimos como presos que toman las sombras por la realidad. Educarse es salir a la luz y volver a contarlo.
reminiscencia; anamnesis | platon | Conocer es recordar: el alma ya vio las Ideas antes de nacer.
doxa | platon | La opinión, el conocimiento de lo que se ve y cambia. Se opone a la *episteme*, el saber firme de las Ideas.
dualismo | alma-ciudad | Pensar que hay dos realidades distintas: mundo sensible e inteligible, o cuerpo y alma.
tripartición del alma; alma tripartita | alma-ciudad | Las tres partes del alma en Platón: razón, ánimo y deseo. La justicia es que cada una haga lo suyo.
filósofo rey; gobierno de los filósofos | alma-ciudad | La propuesta de Platón: que mande quien conoce el Bien, después de una larga educación.
hilemorfismo; materia y forma | aristoteles | La teoría de Aristóteles: todo lo físico es materia (de qué está hecho) y forma (qué lo hace ser lo que es).
acto y potencia; potencia | aristoteles | Acto es lo que algo ya es; potencia, lo que puede llegar a ser. Cambiar es pasar de la potencia al acto.
cuatro causas; causa final | aristoteles | Las cuatro respuestas a «¿por qué existe esto?»: de qué está hecho, qué forma tiene, quién lo hizo y para qué.
sustancia | aristoteles | Lo que existe por sí mismo y sostiene los cambios. Para Aristóteles, este caballo o esta mesa; para Descartes, lo que no necesita de otra cosa para existir.
eudaimonía; felicidad en Aristóteles | etica-aristoteles | La vida lograda, el fin al que todo apunta. Se alcanza usando bien la razón y con buenos hábitos.
término medio; virtud | etica-aristoteles | Para Aristóteles, el hábito de elegir el punto justo entre dos excesos: la valentía, entre la cobardía y la temeridad.
zoon politikon; animal político | etica-aristoteles | «Animal de ciudad»: para Aristóteles, solo somos del todo humanos viviendo en comunidad.
epicureísmo; ataraxia | helenismo | La escuela de Epicuro: buscar placeres sencillos y no tener miedo. La calma que se logra es la ataraxia.
hedonismo | helenismo | Poner el placer como bien principal. En Epicuro es un placer sobrio: no tener dolor ni inquietud.
estoicismo; apatía estoica | estoicos | Aceptar lo que no depende de ti y cuidar lo que sí: tus juicios y tus actos.
iluminación | medieval | En Agustín de Hipona, la ayuda de Dios para que la mente vea las verdades eternas.
las dos ciudades; ciudad de Dios | medieval | La imagen de Agustín: conviven quienes aman a Dios por encima de todo y quienes se aman a sí mismos.
cinco vías; vías de Tomás de Aquino | tomas-aquino | Los cinco argumentos de Tomás de Aquino para llegar a Dios desde lo que vemos: el movimiento, las causas, lo que podría no existir, los grados y el orden.
ley natural | ley-navaja | En Tomás de Aquino, la parte de la ley eterna que la razón descubre en nuestras inclinaciones. Primer precepto: hacer el bien y evitar el mal.
navaja de Ockham; principio de economía | ley-navaja | Entre dos explicaciones que sirven, quédate con la que supone menos cosas.
nominalismo | ley-navaja | La idea de que solo existen los individuos; «humanidad» es un nombre, no una cosa.
humanismo | renacimiento-ciencia | El movimiento del Renacimiento que pone en el centro al ser humano y recupera a los clásicos.
razón de Estado | renacimiento-ciencia | Poner la conservación del poder por encima de la moral corriente. Se asocia a Maquiavelo.
ídolos de Bacon; ídolos | renacimiento-ciencia | Los prejuicios que, según Francis Bacon, estorban al conocimiento: los de la especie, los propios, los del lenguaje y los de la tradición.
método hipotético-deductivo | revolucion-cientifica | Proponer una hipótesis, deducir qué se vería si fuera cierta y comprobarlo con experimentos.
geocentrismo; heliocentrismo | revolucion-cientifica | Geocentrismo es poner la Tierra en el centro; heliocentrismo, el Sol. El paso de uno a otro es la revolución de Copérnico.
racionalismo | descartes | La idea de que el conocimiento seguro sale de la razón, con ideas claras y distintas. Descartes, Spinoza y Leibniz.
duda metódica | descartes | Dudar de todo lo que se pueda dudar para ver qué aguanta. No es escepticismo: es el camino hacia una certeza.
cogito; pienso, luego existo; cogito ergo sum | descartes | La primera verdad de Descartes: aunque dude de todo, no puedo dudar de que estoy pensando.
genio maligno | descartes | El engañador imaginario que Descartes inventa para poner en duda hasta las matemáticas.
ideas innatas | mente-cuerpo | Las que, según Descartes, están en la mente desde el principio, como la de Dios o la de perfección.
res cogitans y res extensa; res cogitans; res extensa | mente-cuerpo | La cosa que piensa y la cosa que ocupa espacio: mente y cuerpo, para Descartes.
empirismo | hume | La idea de que todo conocimiento viene de la experiencia. Locke, Berkeley y Hume.
impresiones e ideas; impresión | hume | En Hume, impresión es lo que sientes ahora, fuerte; idea es su recuerdo, más débil. Toda idea copia una impresión.
crítica a la causalidad; causalidad en Hume | causa-yo-moral | Hume: vemos que una cosa sigue a otra, no que la cause. Que vaya a repetirse es costumbre, no certeza.
emotivismo | causa-yo-moral | La idea de que los juicios morales salen del sentimiento, no de la razón. La defiende Hume.
idealismo trascendental | kant | La teoría de Kant: conocemos las cosas como aparecen (fenómeno), ordenadas por nuestra mente, y no como son en sí (noúmeno).
fenómeno y noúmeno; noúmeno; cosa en sí | kant | Fenómeno es lo que aparece y podemos conocer; noúmeno, la cosa en sí, que solo podemos pensar.
juicio sintético a priori | kant | El que da información nueva y además es universal y necesario: «7 + 5 = 12». Para Kant, la ciencia está hecha de ellos.
giro copernicano | kant | El cambio de Kant: no es la mente la que se adapta a los objetos, sino los objetos los que se adaptan a nuestra manera de conocer.
categorías de Kant | kant | Los doce conceptos con los que el entendimiento ordena lo que recibe, como causa o sustancia.
imperativo categórico | etica-kant | La ley moral de Kant: obra solo según una norma que puedas querer que sea ley universal. Manda sin condiciones.
imperativo hipotético | etica-kant | Un mandato que solo vale si quieres un fin: «si quieres aprobar, estudia».
autonomía moral; autonomía de la voluntad | etica-kant | Darse uno mismo la ley moral con la razón, en vez de recibirla de fuera.
estado de naturaleza | politica-moderna | La situación imaginaria sin Estado ni leyes. Para Hobbes es guerra; para Locke, libertad insegura; para Rousseau, inocencia.
contrato social | politica-moderna | El acuerdo por el que las personas forman una sociedad con poder común.
Leviatán | politica-moderna | El Estado con todo el poder que propone Hobbes a cambio de seguridad.
liberalismo político | politica-moderna | La idea de que el Estado existe para proteger derechos que ya tenemos: vida, libertad y propiedad. Su padre es Locke.
voluntad general | poderes | En Rousseau, lo que quiere la comunidad mirando el bien común. No es la suma de lo que quiere cada uno.
división de poderes | poderes | Repartir hacer leyes, gobernar y juzgar entre manos distintas para que nadie abuse. La propone Montesquieu.
sapere aude; minoría de edad | ilustracion-feminismo | «Atrévete a saber»: el lema de la Ilustración según Kant. La minoría de edad es dejar que otros piensen por ti.
materialismo histórico | marx | La teoría de Marx: la manera de producir explica la política, el derecho y las ideas de cada época.
infraestructura y superestructura; superestructura; infraestructura | marx | La infraestructura es la base económica; la superestructura, el derecho, la política, la religión y las ideas que se levantan sobre ella.
plusvalía | marx | La parte del valor que crea el trabajador y no le pagan. Se la queda el dueño de los medios de producción.
alienación | marx | En Marx, que el trabajador no se reconozca en lo que hace: ni el producto, ni la tarea, ni los demás son suyos.
lucha de clases | marx | El enfrentamiento entre quienes tienen los medios de producción y quienes solo tienen su trabajo. Para Marx, mueve la historia.
ideología | ideologia | En Marx, las ideas que hacen parecer natural un orden que favorece a la clase dominante.
apolíneo y dionisíaco; apolíneo; dionisíaco | nietzsche | Los dos impulsos de la tragedia griega para Nietzsche: orden y medida, frente a embriaguez y vida.
moral de esclavos; moral de señores | nietzsche | Según Nietzsche, la moral de señores afirma la vida y crea valores; la de esclavos nace del resentimiento y llama bueno a lo débil.
muerte de Dios | nietzsche | La frase de Nietzsche para decir que los valores absolutos ya no sostienen nuestra cultura.
nihilismo | superhombre | La sensación de que nada tiene valor. Nietzsche lo ve como un peligro y también como el paso previo a crear valores nuevos.
superhombre | superhombre | El que, según Nietzsche, crea sus propios valores y dice sí a la vida, como un niño que juega.
eterno retorno | superhombre | La prueba de Nietzsche: ¿querrías que tu vida se repitiera igual, infinitas veces?
voluntad de poder | superhombre | En Nietzsche, el impulso de toda vida por crecer y superarse. No es mandar sobre otros.
perspectivismo | siglo-xx | La idea de que solo se conoce desde un punto de vista. Cada uno ve una parte verdadera. La defienden Nietzsche, a su manera, y Ortega.
razón vital; raciovitalismo | siglo-xx | La razón puesta al servicio de la vida concreta, en Ortega. Ni razón sin vida, ni vida sin razón.
circunstancia; yo soy yo y mi circunstancia | siglo-xx | En Ortega, lo que te rodea y forma parte de ti: tu época, tu cuerpo, tu lugar.
hombre masa | ortega-zambrano | Para Ortega, quien se cree con derecho a todo y no se exige nada. No es una clase social.
razón poética | ortega-zambrano | La propuesta de María Zambrano: unir pensamiento y poesía para llegar a lo que la razón sola no alcanza.
razón instrumental | frankfurt-arendt | La que calcula medios sin preguntarse si el fin merece la pena. La critica la Escuela de Fráncfort.
ética del discurso; acción comunicativa | frankfurt-arendt | La propuesta de Habermas: vale la norma que aceptarían todos los afectados tras dialogar en igualdad.
banalidad del mal | arendt | La idea de Hannah Arendt: se puede hacer un mal enorme sin ser un monstruo, solo por no pararse a pensar.
totalitarismo | arendt | El régimen que quiere controlarlo todo, también lo que se piensa, con ideología y terror. Lo analizó Arendt.
existencialismo | existencialismo | La filosofía que parte de la existencia concreta: primero existes y luego te haces, con tus decisiones.
la existencia precede a la esencia | existencialismo | La frase de Sartre: no hay una naturaleza que te diga qué ser. Eres lo que haces.
mala fe | libertad-beauvoir | En Sartre, engañarse diciendo que no se puede elegir.
el otro; la mujer como lo otro | libertad-beauvoir | En Simone de Beauvoir, la mujer ha sido definida como «lo otro» del hombre. «No se nace mujer: se llega a serlo».
falsación; falsacionismo | wittgenstein | El criterio de Popper: una teoría es científica si dice qué observación la echaría abajo.
paradigma | wittgenstein | En Kuhn, el marco de teorías y métodos que comparte una comunidad científica, hasta que una revolución lo cambia.
juegos de lenguaje | juegos-lenguaje | En el segundo Wittgenstein, las palabras significan según su uso en cada actividad: pedir, contar un chiste, dar órdenes.
utilitarismo | primer-feminismo | La ética que busca la mayor felicidad para el mayor número. Bentham y Stuart Mill.
@ ingles
present perfect | tenses | *have* + participio. Une pasado y ahora: algo que empezó y sigue («I have lived here for years») o cuyo momento no se dice.
past simple | tenses | Acción terminada en un momento que se sabe: «I saw her yesterday».
past perfect | past-stories | *had* + participio. Lo que pasó antes de otra cosa del pasado: «When I arrived, they had left».
used to | past-stories | Lo que era costumbre y ya no: «I used to play the piano». Con *be used to* + *-ing* es estar acostumbrado.
first conditional | conditionals-passive | *If* + presente, *will*. Algo que puede pasar: «If it rains, we will stay».
second conditional | conditionals-passive | *If* + pasado, *would*. Algo irreal o poco probable ahora: «If I had time, I would help you».
third conditional | conditionals-passive | *If* + *had* + participio, *would have* + participio. Un pasado que ya no se puede cambiar: «If I had known, I would have come».
i wish | unless-wish | Deseo sobre algo que no es así. Del presente, con pasado («I wish I were taller»); del pasado, con *had* («I wish I had studied»).
unless | unless-wish | «A no ser que». Vale por *if not*: «Unless you hurry, we will be late».
passive voice; pasiva en inglés | passive-voice | *be* en el tiempo del verbo + participio: «They built it in 1900» pasa a «It was built in 1900».
reported speech; estilo indirecto en inglés | reported-speech | Contar lo que dijo otra persona. El verbo da un paso atrás: «I am tired», «She said she was tired».
relative clause | relative-modals | La que añade información a un nombre con *who, which, that, whose* o *where*: «The girl who called you is my sister».
modal verbs; modales | modal-verbs | *can, must, should, may, might…* Van sin *to* y sin *-s*: «She must be tired».
gerund or infinitive | ing-or-to | Tras *enjoy, avoid, finish* o una preposición va *-ing*; tras *want, decide, hope* va *to*.
false friends | reading-words | Palabras que se parecen al español y significan otra cosa: *actually* es «en realidad»; *library*, «biblioteca».
phrasal verb | phrasal-verbs | Verbo más partícula con significado propio: *give up* es rendirse; *look after*, cuidar.
since o for; since y for; since for | tenses | *For* + cuánto tiempo («for two years»); *since* + desde cuándo («since 2020»).
make o do; make y do | phrasal-verbs | *Do* para tareas («do homework»); *make* para lo que se crea o decide («make a cake, make a decision»).
so y such; such | comparison-quantity | *So* + adjetivo («so cold»); *such* + (a) + adjetivo + nombre («such a cold day»).
topic sentence | writing | La primera frase de un párrafo: dice de qué va a tratar.
@ fisica
energía nuclear; central nuclear | desintegracion | La que sale del núcleo de los átomos. Las centrales rompen uranio en una reacción controlada, el calor hierve agua y el vapor mueve una turbina. Casi no emite CO₂, pero deja residuos peligrosos durante miles de años y gasta un recurso que se agota.
campo gravitatorio; intensidad del campo gravitatorio | campo-gravitatorio | La fuerza que sentiría cada kilo puesto en un punto. Se mide en N/kg, que es lo mismo que m/s².
ley de gravitación universal; gravitación universal | campo-gravitatorio | Dos masas se atraen con una fuerza proporcional a su producto e inversa al cuadrado de la distancia: $F=G\frac{Mm}{r^2}$.
campo conservativo; fuerza conservativa | potencial-gravitatorio | Aquel en que el trabajo no depende del camino, solo del principio y del final. Por eso se puede hablar de energía potencial.
potencial gravitatorio | potencial-gravitatorio | La energía potencial que tendría cada kilo en un punto: $V=-\frac{GM}{r}$. Es un número, no un vector.
energía potencial gravitatoria | potencial-gravitatorio | $E_p=-\frac{GMm}{r}$. Es negativa porque el cero se pone en el infinito: hay que dar energía para llegar allí.
principio de superposición | potencial-gravitatorio | Si hay varias masas o cargas, el campo total es la suma de los de cada una. Los campos se suman como vectores; los potenciales, como números.
leyes de Kepler | orbitas | Las órbitas son elipses con el Sol en un foco; el planeta barre áreas iguales en tiempos iguales; y $T^2$ es proporcional a $r^3$.
satélite geoestacionario | orbitas | El que da una vuelta al día sobre el ecuador y parece quieto en el cielo. Está a unos 36 000 km de altura.
velocidad orbital | orbitas | La que mantiene a un satélite en una órbita circular: $v=\sqrt{\frac{GM}{r}}$. No depende de su masa.
velocidad de escape | energia-orbital | La mínima para salir de un planeta sin volver: $v_e=\sqrt{\frac{2GM}{R}}$. En la Tierra, 11,2 km/s.
energía mecánica de un satélite; energía de enlace de un satélite | energia-orbital | En una órbita circular, $E=-\frac{GMm}{2r}$: la mitad de su energía potencial. Negativa, porque está atrapado.
agujero negro | cosmologia | Región con tanta masa en tan poco sitio que ni la luz puede escapar.
materia oscura | universo | Materia que no se ve, pero se nota por su gravedad: sin ella no se explica cómo giran las galaxias.
big bang | universo | El modelo en que el universo empezó muy denso y caliente y desde entonces se expande.
ley de Hubble | universo | Cuanto más lejos está una galaxia, más deprisa se aleja de nosotros: $v=H_0 d$.
ley de Coulomb | campo-electrico | Dos cargas se atraen o se repelen con una fuerza $F=K\frac{|q_1q_2|}{r^2}$. Signos iguales se repelen; contrarios se atraen.
campo eléctrico | campo-electrico | La fuerza que sentiría cada culombio positivo puesto en un punto. Sale de las cargas positivas y entra en las negativas.
potencial eléctrico | campo-electrico | La energía potencial por unidad de carga, en voltios: $V=\frac{Kq}{r}$. Las cargas positivas van solas hacia potenciales menores.
superficie equipotencial | campo-electrico | La que une puntos con el mismo potencial. Mover una carga por ella no cuesta trabajo, y el campo la corta en perpendicular.
flujo eléctrico; flujo | gauss | Cuánto campo atraviesa una superficie: $\Phi=E\,S\cos\alpha$.
teorema de Gauss; ley de Gauss | gauss | El flujo eléctrico por una superficie cerrada es la carga que encierra entre $\varepsilon_0$.
electronvoltio | campo-electrico | La energía que gana un electrón al pasar por 1 V: 1,6·10⁻¹⁹ J.
ley de Lorentz; fuerza de Lorentz; fuerza magnética | campo-magnetico | La que siente una carga que se mueve en un campo magnético: $F=qvB\sin\alpha$, perpendicular a la velocidad y al campo.
espectrómetro de masas | campo-magnetico | Aparato que separa iones por su masa: en un campo magnético, el más pesado gira con radio mayor.
ley de Ampère | corrientes | La circulación del campo magnético por una línea cerrada es $\mu_0$ por la corriente que la atraviesa.
solenoide; bobina | corrientes | Hilo enrollado en muchas espiras. Dentro, su campo es casi uniforme: $B=\mu_0\frac{N}{L}I$.
ley de Faraday; inducción electromagnética | induccion | Si cambia el flujo magnético que atraviesa un circuito, aparece una fuerza electromotriz: $\varepsilon=-\frac{d\Phi}{dt}$.
ley de Lenz | induccion | La corriente inducida se opone al cambio que la produce. Es el signo menos de la ley de Faraday.
alternador | alternador | Máquina que convierte el giro en corriente alterna: una espira que gira en un campo magnético.
transformador | alternador | Dos bobinas sobre el mismo hierro que cambian la tensión de una corriente alterna: $\frac{V_1}{V_2}=\frac{N_1}{N_2}$.
movimiento armónico simple | mas | Ir y venir alrededor de un punto con una aceleración proporcional a lo que te has alejado: $a=-\omega^2x$.
elongación | mas | La distancia al centro en cada momento. La máxima es la amplitud.
pulsación; frecuencia angular | mas | $\omega=2\pi f=\frac{2\pi}{T}$, en rad/s. Dice a qué ritmo oscila.
resonancia | energia-mas | Empujar un sistema justo a su frecuencia propia, de modo que la oscilación crece mucho. Como un columpio.
ley de Hooke | energia-mas | La fuerza de un muelle es proporcional a lo que se estira y va en sentido contrario: $F=-kx$.
onda; movimiento ondulatorio | movimiento-ondulatorio | Una perturbación que viaja y lleva energía sin llevar materia.
onda transversal; onda longitudinal | movimiento-ondulatorio | Transversal: vibra perpendicular a como avanza (luz, cuerda). Longitudinal: vibra en la misma dirección (sonido).
longitud de onda | movimiento-ondulatorio | La distancia entre dos puntos seguidos que vibran igual, como de cresta a cresta. $v=\lambda f$.
frente de onda; principio de Huygens | fase-onda | Cada punto de un frente de onda se comporta como un foco nuevo. Con eso se explican la reflexión, la refracción y la difracción.
difracción | interferencias | Que una onda rodee un obstáculo o se abra al pasar por una rendija. Se nota si el hueco mide como su longitud de onda.
interferencia | interferencias | Lo que pasa cuando se juntan dos ondas: se refuerzan si llegan a la vez cresta con cresta y se anulan si llega cresta con valle.
onda estacionaria | interferencias | La que resulta de dos ondas iguales que van en sentido contrario: hay puntos quietos (nodos) y otros que vibran al máximo (vientres).
efecto Doppler | interferencias | El cambio de frecuencia que notas cuando la fuente se acerca (más agudo) o se aleja (más grave).
intensidad sonora | sonido | La potencia que llega a cada metro cuadrado, en W/m². Baja con el cuadrado de la distancia.
decibelio; nivel de intensidad sonora | sonido | Medida del sonido en escala logarítmica: $\beta=10\log\frac{I}{I_0}$. Cada 10 dB más es diez veces más intensidad.
índice de refracción | optica-fisica | Cuántas veces va más despacio la luz en un medio que en el vacío: $n=\frac{c}{v}$.
ley de Snell; refracción | optica-fisica | Al cambiar de medio, la luz se dobla según $n_1\sin\theta_1=n_2\sin\theta_2$. Se acerca a la normal si entra en un medio de índice mayor.
reflexión total; ángulo límite | reflexion-total | Si la luz va hacia un medio de índice menor y llega muy inclinada, no sale: se refleja entera. Pasa a partir del ángulo límite.
dispersión de la luz | reflexion-total | La separación de los colores al atravesar un prisma: cada uno se desvía un ángulo distinto.
polarización | optica-fisica | Dejar pasar solo la luz que vibra en una dirección. Solo se puede con ondas transversales.
distancia focal | optica-geometrica | Distancia de la lente al punto donde se juntan los rayos que llegan paralelos. Su inversa, en metros, es la potencia.
dioptría; potencia de una lente | optica-geometrica | La potencia de una lente: $P=\frac{1}{f'}$, con la distancia focal en metros. Positiva si converge.
imagen real; imagen virtual | optica-geometrica | Real: los rayos se cortan de verdad y se puede recoger en una pantalla. Virtual: se cortan solo sus prolongaciones.
miopía | ojo-espejos | Ver mal de lejos: la imagen se forma delante de la retina. Se corrige con lentes divergentes.
hipermetropía | ojo-espejos | Ver mal de cerca: la imagen se formaría detrás de la retina. Se corrige con lentes convergentes.
astigmatismo | ojo-espejos | Ver deformado porque la córnea no curva igual en todas direcciones. Se corrige con lentes cilíndricas.
presbicia; vista cansada | ojo-espejos | La pérdida, con los años, de la capacidad de enfocar de cerca. Se corrige con lentes convergentes.
defectos de la visión; defectos del ojo; defectos de la vista | ojo-espejos | Miopía (no se ve de lejos, lente divergente), hipermetropía y presbicia (no se ve de cerca, lente convergente) y astigmatismo (lente cilíndrica).
cuanto de energía; hipótesis de Planck | fisica-moderna | La energía se intercambia en paquetes: $E=hf$. Con esa idea, Planck explicó en 1900 la luz que emite un cuerpo caliente.
fotón | fisica-moderna | El paquete más pequeño de luz. Su energía depende solo de la frecuencia: $E=hf$.
efecto fotoeléctrico | fisica-moderna | La luz arranca electrones de un metal, pero solo si su frecuencia pasa de un mínimo. Más luz da más electrones, no más rápidos.
trabajo de extracción; función de trabajo | fisica-moderna | La energía mínima para arrancar un electrón de un metal: $W=hf_0$.
potencial de frenado | fisica-moderna | La tensión que para justo a los electrones más rápidos: $eV_0=E_{c}$.
dualidad onda-corpúsculo; hipótesis de De Broglie; De Broglie | dualidad | Toda partícula lleva asociada una onda: $\lambda=\frac{h}{mv}$. Solo se nota en cosas tan pequeñas como un electrón.
principio de incertidumbre; principio de indeterminación; Heisenberg | dualidad | No se pueden conocer a la vez, con toda la precisión que se quiera, la posición y la velocidad: $\Delta x\,\Delta p\ge\frac{h}{4\pi}$.
dilatación del tiempo | relatividad | Un reloj que se mueve respecto a ti marca el tiempo más despacio: $\Delta t=\gamma\,\Delta t_0$.
contracción de la longitud | masa-energia | Un objeto que se mueve se mide más corto en la dirección en que avanza: $L=\frac{L_0}{\gamma}$.
postulados de Einstein; relatividad especial | relatividad | Las leyes físicas son iguales en todos los sistemas inerciales, y la luz va a la misma velocidad para todos.
defecto de masa | fisica-nuclear | Lo que le falta a la masa de un núcleo respecto a la suma de sus protones y neutrones. Se fue en forma de energía al unirse.
energía de enlace; energía de enlace nuclear; energía de enlace por nucleón | fisica-nuclear | La que se libera al formar un núcleo, $E=\Delta m\,c^2$. Dividida entre sus nucleones dice cómo de estable es: el máximo está cerca del hierro.
isótopo | fisica-nuclear | Átomos del mismo elemento con distinto número de neutrones, como el carbono-12 y el carbono-14.
radiación alfa, beta y gamma; radiación alfa; radiación beta; radiación gamma | fisica-nuclear | Alfa es un núcleo de helio; beta, un electrón o un positrón; gamma, luz de mucha energía. La gamma es la que más atraviesa.
periodo de semidesintegración; semivida | desintegracion | El tiempo en que se desintegra la mitad de los núcleos: $T_{1/2}=\frac{\ln 2}{\lambda}$.
actividad de una muestra; becquerel | desintegracion | Las desintegraciones por segundo de una muestra: $A=\lambda N$. Se mide en becquereles.
fisión; fisión nuclear | desintegracion | Romper un núcleo pesado, como el uranio-235, en dos más ligeros. Es lo que usan las centrales nucleares.
fusión nuclear | desintegracion | Unir núcleos ligeros, como los del hidrógeno, en otro mayor. Es lo que hace brillar al Sol.
quark | particulas | Partícula que forma protones y neutrones, siempre en grupo. El protón es uud; el neutrón, udd.
leptón | particulas | Partícula que no siente la fuerza nuclear fuerte: el electrón, el muon, el tau y sus neutrinos.
interacciones fundamentales; cuatro interacciones; cuatro fuerzas; fuerzas fundamentales | interacciones | Gravitatoria, electromagnética, nuclear fuerte y nuclear débil. La más intensa es la fuerte; la más débil, la gravitatoria.
antimateria; antipartícula | interacciones | Partícula igual que otra, con la carga contraria. Al juntarse se aniquilan y queda energía.
@ quimica
ion; catión; anión; iones | iones | Un átomo o un grupo de átomos con carga. Si ha perdido electrones es positivo, un **catión** (Na⁺); si los ha ganado es negativo, un **anión** (Cl⁻).
ácido; ácidos | acido-base | Una sustancia que cede protones, H⁺. En agua, su pH es menor que 7: el vinagre, el limón.
base química; sustancia básica; hidróxido | acido-base | Una sustancia que acepta protones. En agua, su pH es mayor que 7: la lejía, la sosa.
valencia; valencia química; electrones de valencia | tabla-periodica | Cuántos enlaces forma un átomo, según los electrones de su última capa: el hidrógeno, uno; el oxígeno, dos; el carbono, cuatro.
velocidad de reacción | cinetica | Cuánto cambia la concentración de una sustancia en cada unidad de tiempo. Se mide en mol·L⁻¹·s⁻¹ y sube con la temperatura, la concentración y un catalizador.
número cuántico; números cuánticos | configuracion | Cuatro números que describen a un electrón: *n* (nivel), *l* (forma), *mₗ* (orientación) y *mₛ* (espín).
orbital | estructura-atomica | Zona del átomo donde es muy probable encontrar al electrón. No es un camino.
modelo de Bohr | estructura-atomica | El electrón gira en órbitas de energía fija y solo absorbe o emite luz al saltar de una a otra. Explica el hidrógeno.
principio de exclusión de Pauli; principio de Pauli | configuracion | En un átomo no hay dos electrones con los cuatro números cuánticos iguales. Por eso en cada orbital caben dos.
regla de Hund | configuracion | En orbitales de la misma energía, los electrones se reparten primero uno en cada uno, con el espín paralelo.
diagrama de Moeller; principio de Aufbau | configuracion | El orden en que se llenan los subniveles: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p…
radio atómico | tabla-periodica | El tamaño del átomo. Baja hacia la derecha, porque el núcleo tira más, y sube hacia abajo, porque hay más capas.
energía de ionización; potencial de ionización | tabla-periodica | La energía para arrancar un electrón a un átomo gaseoso. Sube hacia la derecha y hacia arriba.
afinidad electrónica | iones | La energía que se intercambia cuando un átomo gaseoso gana un electrón. En los halógenos se desprende mucha.
electronegatividad | iones | La fuerza con que un átomo atrae los electrones de un enlace. La mayor es la del flúor.
isoelectrónico; especies isoelectrónicas | iones | Que tienen los mismos electrones, como Na⁺, Ne y F⁻. Es menor el que tiene más protones.
enlace iónico | enlace | La atracción entre iones de signo contrario, formados porque un átomo cede electrones a otro. Metal con no metal.
enlace covalente | enlace | Dos átomos que comparten electrones. No metal con no metal.
enlace metálico | enlace | Iones positivos de un metal rodeados de electrones que se mueven libres. Por eso conduce.
regla del octeto | enlace | La tendencia de los átomos a quedarse con ocho electrones en la última capa. Hay excepciones, como el BF₃.
estructura de Lewis | enlace | Dibujo con los electrones de valencia: pares de enlace como rayas y pares libres como puntos.
hibridación; hibridación sp3; hibridación sp2; hibridación sp | geometria | Mezclar orbitales del átomo central para explicar la geometría: sp (lineal, 180°), sp² (triangular, 120°), sp³ (tetraédrica, 109,5°).
TRPECV; teoría de repulsión de pares | geometria | Los pares de electrones que rodean al átomo central se colocan lo más lejos posible unos de otros. De ahí sale la forma.
polaridad; molécula polar | geometria | Una molécula es polar si sus enlaces lo son y no se anulan por la geometría: el agua lo es; el CO₂, no.
enlace de hidrógeno; puente de hidrógeno | intermoleculares | Atracción entre moléculas que tienen H unido a F, O o N. Por él, el agua hierve a 100 °C.
fuerzas de Van der Waals; fuerzas de London; fuerzas intermoleculares | intermoleculares | Las atracciones débiles entre moléculas. Las de dispersión (London) están en todas y crecen con el tamaño.
energía reticular; energía de red | intermoleculares | La que se desprende al formar un mol de cristal iónico desde sus iones en gas. Es mayor con cargas altas e iones pequeños.
entalpía | termoquimica | El calor de una reacción a presión constante. Si $\Delta H<0$, desprende calor (exotérmica); si es positiva, lo absorbe (endotérmica).
entalpía de formación; entalpía estándar de formación | hess | El calor de formar un mol de compuesto desde sus elementos en su estado normal. La de un elemento es cero.
ley de Hess | hess | La entalpía de una reacción es la misma se haga en una etapa o en varias. Permite sumar reacciones.
entropía | espontaneidad | Medida del desorden de un sistema. Sube si se forma gas o aumenta el número de moles gaseosos.
energía libre de Gibbs; energía de Gibbs | espontaneidad | $\Delta G=\Delta H-T\Delta S$. Si es negativa, la reacción es espontánea.
energía de activación | cinetica | La barrera que hay que superar para que una reacción ocurra. Un catalizador la baja.
complejo activado; estado de transición | cinetica | El momento de mayor energía de la reacción, con unos enlaces rompiéndose y otros formándose.
catalizador | cinetica | Sustancia que acelera la reacción bajando la energía de activación. No se gasta ni cambia el equilibrio.
orden de reacción; ecuación de velocidad | ecuacion-velocidad | En $v=k[A]^a[B]^b$, los exponentes son los órdenes parciales. Se miden: no son los coeficientes.
equilibrio químico; constante de equilibrio; kc | equilibrio | El estado en que la reacción directa y la inversa van a la misma velocidad y las cantidades ya no cambian. $K_c$ es el cociente entre productos y reactivos.
kp | equilibrio | La constante de equilibrio con presiones parciales. $K_p=K_c(RT)^{\Delta n}$.
cociente de reacción | equilibrio | Se calcula como la constante, con las cantidades de ahora. Si es menor que $K$, la reacción avanza hacia los productos.
grado de disociación | equilibrio | La parte de cada mol que se ha disociado, de 0 a 1.
principio de Le Châtelier; Le Chatelier | le-chatelier | Si cambias algo en un equilibrio, el sistema se mueve en el sentido que contrarresta ese cambio.
producto de solubilidad; kps | solubilidad | El producto de las concentraciones de los iones de una sal poco soluble cuando la disolución ya no admite más.
efecto del ion común; ion común | precipitacion | Una sal se disuelve menos si en el agua ya hay uno de sus iones.
ácido y base de Brønsted; ácido de Brønsted; Brønsted-Lowry; Bronsted; teoría de Bronsted | acido-base | Ácido es quien cede un protón; base, quien lo acepta.
ácido y base de Arrhenius; teoría de Arrhenius | acido-base | Ácido es lo que da H⁺ en agua; base, lo que da OH⁻.
par conjugado; base conjugada; ácido conjugado | acido-base | El ácido y la base que se diferencian en un protón, como NH₄⁺ y NH₃. Cuanto más fuerte es uno, más débil es el otro.
pH | acido-base | $\text{pH}=-\log[\mathrm{H_3O^+}]$. A 25 °C, 7 es neutro, menos es ácido y más es básico.
anfótero | acido-base | Que puede actuar como ácido y como base, según con quién esté. Como el agua o el HCO₃⁻.
hidrólisis; hidrólisis de sales | acidos-debiles | La reacción con el agua del ion que viene de un ácido o una base débiles. Por ella, algunas sales dan pH ácido o básico.
disolución reguladora; tampón; disolución tampón; buffer | valoraciones | Mezcla de un ácido débil y su base conjugada que apenas cambia de pH si se añade un poco de ácido o de base.
valoración; neutralización; punto de equivalencia | valoraciones | Añadir una disolución de concentración conocida hasta neutralizar otra y saber así cuánta había. En el punto de equivalencia han reaccionado justo.
indicador; indicador ácido-base | valoraciones | Sustancia que cambia de color según el pH y avisa del final de una valoración.
oxidación; reducción; reacción redox | redox | Oxidarse es perder electrones; reducirse, ganarlos. Siempre pasan a la vez.
oxidante; reductor | redox | El oxidante gana electrones y se reduce; el reductor los pierde y se oxida.
número de oxidación; estado de oxidación | redox | La carga que tendría un átomo si los electrones de cada enlace fueran del más electronegativo.
pila; pila galvánica; pila Daniell; celda galvánica | pilas | Aparato que saca electricidad de una redox espontánea. En el ánodo se oxida; en el cátodo se reduce.
ánodo; cátodo | pilas | En el ánodo hay oxidación; en el cátodo, reducción. Vale en pilas y en electrólisis; lo que cambia es el signo.
puente salino | pilas | Tubo con una sal que cierra el circuito de la pila y mantiene neutras las disoluciones.
potencial de reducción; potencial estándar | pilas | Mide la tendencia a reducirse. La pila da $E^\circ=E^\circ_{c}-E^\circ_{a}$, cátodo menos ánodo, y funciona sola si sale positivo.
electrólisis | electrolisis | Forzar con electricidad una redox que no ocurre sola. Sirve para obtener metales o recubrir piezas.
leyes de Faraday; constante de Faraday | electrolisis | La masa que se deposita es proporcional a la carga que pasa: $m=\frac{M\,I\,t}{n\,F}$, con F = 96 485 C/mol.
grupo funcional | organica | El átomo o grupo que da su carácter a un compuesto orgánico: –OH en alcoholes, –COOH en ácidos.
isomería; isómero | isomeria | Compuestos con la misma fórmula molecular y distinta estructura, y por eso con propiedades distintas.
isomería geométrica; isomería cis-trans | isomeria | Dos formas del mismo doble enlace, que no puede girar: *cis*, grupos al mismo lado; *trans*, a lados contrarios.
isomería óptica; carbono quiral; carbono asimétrico; enantiómero | isomeria | Dos moléculas que son una la imagen de la otra en un espejo. Pasa si un carbono lleva cuatro grupos distintos.
regla de Markovnikov | reacciones-organicas | Al añadir HX a un doble enlace, el H va al carbono que ya tiene más hidrógenos.
regla de Zaitsev; Saytzeff | reacciones-organicas | En una eliminación se forma sobre todo el alqueno más sustituido.
reacción de adición | reacciones-organicas | Se abre un enlace doble o triple y se unen átomos nuevos.
reacción de eliminación | reacciones-organicas | Una molécula pierde átomos y queda un doble enlace: un alcohol pierde agua y da un alqueno.
reacción de sustitución | reacciones-organicas | Un átomo o grupo ocupa el sitio de otro.
esterificación; éster | oxidacion-esteres | Ácido más alcohol dan éster y agua. Es un equilibrio.
saponificación | oxidacion-esteres | Un éster o una grasa con una base fuerte da la sal del ácido (jabón) y el alcohol.
polímero; monómero | polimeros | Molécula muy larga hecha al repetir una pequeña, el monómero: el polietileno repite el eteno.
polimerización por adición; polimerización por condensación | polimeros | Adición: los monómeros se abren y se unen sin perder nada. Condensación: al unirse sueltan una molécula pequeña, como agua.
@ biologia
célula | celula | La parte más pequeña de un ser vivo que ya está viva. Todas tienen membrana, citoplasma y ADN; si el ADN está dentro de un núcleo, es eucariota, y si no, procariota.
hormona; hormonas | glucidos-lipidos | Una sustancia que fabrica una glándula, viaja por la sangre y da una orden a células lejanas, como la insulina, que hace que tomen glucosa.
vitamina; vitaminas | enzimas | Sustancias que el cuerpo necesita en cantidades muy pequeñas y casi no sabe fabricar. Muchas ayudan a las enzimas a trabajar.
ADN; ácido desoxirribonucleico | genetica-molecular | La molécula que guarda las instrucciones de un ser vivo. Son dos cadenas enrolladas en doble hélice, unidas por parejas de bases: A con T y G con C.
proteína; proteínas | proteinas | Una cadena de aminoácidos unidos por enlaces peptídicos y plegada. Su forma decide su trabajo: enzima, transporte, defensa o estructura.
lípido; lípidos | glucidos-lipidos | Moléculas que no se disuelven en agua: grasas, fosfolípidos, ceras y esteroides. Guardan energía y forman las membranas.
glúcido; glúcidos; hidrato de carbono; azúcares | glucidos-lipidos | Moléculas de carbono, hidrógeno y oxígeno que dan energía rápida (glucosa), la guardan (almidón, glucógeno) o sostienen (celulosa).
bioelemento | biomoleculas | Cada elemento químico de los seres vivos. C, H, O, N, P y S son casi todo.
ósmosis | biomoleculas | El paso del agua por una membrana hacia donde hay más soluto. En agua salada, la célula se arruga; en agua dulce, se hincha.
capilaridad | biomoleculas | La subida del agua por tubos muy finos, porque se pega a las paredes y a sí misma. Ayuda a la savia bruta.
monosacárido | glucidos-lipidos | El glúcido más simple, como la glucosa. Se unen por enlaces O-glucosídicos.
enlace O-glucosídico | glucidos-lipidos | El que une dos monosacáridos y suelta una molécula de agua.
almidón; glucógeno; celulosa; polisacárido | glucidos-lipidos | Cadenas de glucosa. Almidón: reserva de las plantas. Glucógeno: reserva de los animales. Celulosa: pared vegetal.
fosfolípido | glucidos-lipidos | Lípido con una cabeza que quiere agua y dos colas que huyen de ella. Forma la bicapa de las membranas.
anfipático | glucidos-lipidos | Que tiene una parte que se mezcla con el agua y otra que no, como un fosfolípido.
esteroide; colesterol | glucidos-lipidos | Lípidos con cuatro anillos. El colesterol da firmeza a las membranas animales y sirve para fabricar hormonas.
aminoácido; enlace peptídico | proteinas | Aminoácido es la pieza de las proteínas; hay veinte. Se unen por enlaces peptídicos, entre el carboxilo de uno y el amino del siguiente.
estructura primaria; estructura secundaria; estructura terciaria; estructura cuaternaria; estructuras de una proteína | proteinas | Primaria: el orden de los aminoácidos. Secundaria: hélice alfa o lámina beta. Terciaria: el plegado final. Cuaternaria: varias cadenas juntas.
desnaturalización | proteinas | Que una proteína pierda su forma, y con ella su función, por calor o por un cambio de pH. La estructura primaria no se rompe.
enzima | enzimas | Molécula, casi siempre una proteína, que acelera una reacción bajando su energía de activación. Es específica y no se gasta.
centro activo | enzimas | El hueco de la enzima donde encaja el sustrato.
inhibición competitiva; inhibidor competitivo | enzimas | Un parecido al sustrato ocupa el centro activo. Se vence añadiendo más sustrato.
cofactor; coenzima | enzimas | Lo que una enzima necesita para trabajar y no es proteína. Si es orgánico, coenzima; muchas vienen de vitaminas.
nucleótido | enzimas | La pieza de los ácidos nucleicos: un azúcar, un fosfato y una base.
mitocondria | celula | Orgánulo de doble membrana donde se hace la respiración celular y casi todo el ATP. Tiene ADN y ribosomas propios.
ribosoma | celula | Donde se fabrican las proteínas. Está en todas las células: 70S en bacterias, 80S en el citoplasma de las eucariotas.
retículo endoplasmático | celula | Red de membranas. El rugoso lleva ribosomas y fabrica proteínas; el liso, lípidos.
aparato de Golgi | celula | Pilas de sacos que terminan, clasifican y envían en vesículas lo que llega del retículo.
lisosoma | celula | Vesícula con enzimas que digieren lo que entra o lo que ya no sirve.
célula procariota; procariota; célula eucariota; eucariota | tipos-celula | La procariota no tiene núcleo ni orgánulos con membrana (bacterias). La eucariota, sí.
cloroplasto | tipos-celula | Orgánulo de plantas y algas donde se hace la fotosíntesis. Tiene tilacoides, estroma y ADN propio.
teoría endosimbiótica; endosimbiosis | tipos-celula | La idea de Lynn Margulis: mitocondrias y cloroplastos fueron bacterias que se quedaron a vivir dentro de otra célula.
transporte activo; transporte pasivo; bomba de sodio-potasio | membrana | Pasivo: a favor de gradiente y sin gastar energía. Activo: en contra y con ATP, como la bomba de sodio-potasio.
mosaico fluido; modelo de mosaico fluido | membrana | La descripción de la membrana: una bicapa de fosfolípidos donde las proteínas flotan y se mueven.
endocitosis; exocitosis; fagocitosis | membrana | Meter cosas en la célula envolviéndolas con la membrana es endocitosis; sacarlas en vesículas, exocitosis.
ciclo celular; interfase | division | La vida de una célula: crece (G1), copia su ADN (S), se prepara (G2) y se divide (M). Las tres primeras son la interfase.
mitosis | division | División del núcleo que da dos iguales. Sirve para crecer y reparar.
citocinesis | division | El reparto del citoplasma. En animales, por estrangulamiento; en plantas, con un tabique.
apoptosis | division | La muerte programada de una célula, ordenada y sin inflamación.
meiosis | meiosis | Dos divisiones seguidas que dan cuatro células con la mitad de cromosomas, y todas distintas. Forma los gametos.
sobrecruzamiento; recombinación | meiosis | El intercambio de trozos entre cromosomas homólogos, en la profase I. Da combinaciones nuevas.
haploide; diploide | meiosis | Haploide (n): una copia de cada cromosoma, como los gametos. Diploide (2n): dos, como casi todas las demás células.
catabolismo; anabolismo; metabolismo | metabolismo | Catabolismo: romper moléculas y sacar energía. Anabolismo: construirlas y gastarla. Juntos, el metabolismo.
ATP | metabolismo | La moneda de energía de la célula. La suelta al perder un fosfato y quedarse en ADP.
glucólisis | metabolismo | La ruptura de una glucosa en dos piruvatos, en el citosol y sin oxígeno. Deja 2 ATP y 2 NADH.
ciclo de Krebs | metabolismo | La rueda de reacciones de la matriz mitocondrial que acaba de oxidar el acetil-CoA. Da CO₂, NADH, FADH₂ y algo de GTP o ATP.
cadena respiratoria; cadena de transporte de electrones | respiracion | Proteínas de la membrana interna mitocondrial que se pasan electrones hasta el oxígeno y bombean protones.
fosforilación oxidativa; quimiosmosis; ATP sintasa | respiracion | Fabricar ATP con la energía de los electrones: los protones bombeados vuelven por la ATP sintasa y la hacen girar.
fermentación | respiracion | Sacar energía de la glucosa sin cadena respiratoria. Da solo 2 ATP y deja lactato o etanol y CO₂.
fotosíntesis | fotosintesis | Fabricar materia orgánica con luz, agua y CO₂. Desprende oxígeno.
fase luminosa | fotosintesis | La parte de la fotosíntesis que ocurre en los tilacoides: la luz rompe agua y da ATP, NADPH y oxígeno.
ciclo de Calvin; fase oscura | fotosintesis | La parte de la fotosíntesis que fija CO₂ en el estroma, con la enzima RuBisCO, y gasta ATP y NADPH.
quimiosíntesis | fotosintesis | Fabricar materia orgánica con la energía de oxidar sustancias inorgánicas. Lo hacen algunas bacterias.
replicación; replicación semiconservativa | genetica-molecular | La copia del ADN. Cada molécula nueva lleva una cadena vieja y una recién hecha.
fragmentos de Okazaki; Okazaki; hebra retardada | genetica-molecular | Los trozos en que se copia la hebra retardada, porque la ADN polimerasa solo trabaja de 5′ a 3′.
transcripción | expresion | Copiar un gen del ADN en ARN mensajero. En eucariotas ocurre en el núcleo.
traducción genética; traducción de proteínas | expresion | Leer el ARNm en el ribosoma y montar la proteína aminoácido a aminoácido.
tipos de ARN; ARNm; ARNt; ARNr; ARN mensajero; ARN transferente; ARN ribosómico; tipos de RNA | expresion | Mensajero (lleva la copia del gen), transferente (trae los aminoácidos) y ribosómico (forma el ribosoma).
maduración del ARN; intrón; exón; intrones y exones | expresion | En eucariotas, quitar los intrones y unir los exones antes de que el ARNm salga del núcleo.
codón; código genético | codigo-genetico | Codón: tres bases del ARNm que piden un aminoácido. El código es casi universal y degenerado: varios codones piden el mismo.
operón; operón lac | codigo-genetico | Grupo de genes bacterianos que se encienden y se apagan juntos. El lac se activa cuando hay lactosa.
mutación | mutaciones-evolucion | Cambio en el ADN. Puede ser de una base, de un trozo de cromosoma o del número de cromosomas. Solo se hereda si está en los gametos.
aneuploidía; trisomía; síndrome de Down | mutaciones-evolucion | Tener un cromosoma de más o de menos. El síndrome de Down es una trisomía del 21.
selección natural | evolucion | Quien tiene rasgos que le ayudan a sobrevivir y reproducirse deja más descendientes, y esos rasgos se hacen comunes.
deriva genética | evolucion | El cambio al azar de los genes de una población, más fuerte cuanto más pequeña es.
gen; alelo | herencia | Gen: trozo de ADN con la información para un producto. Alelo: cada versión de un gen.
genotipo; fenotipo | herencia | Genotipo: los alelos que se tienen. Fenotipo: lo que se ve, resultado de los genes y del ambiente.
homocigoto; heterocigoto | herencia | Homocigoto: dos alelos iguales (AA o aa). Heterocigoto: distintos (Aa).
cruzamiento prueba; retrocruzamiento | herencia | Cruzar con un aa para saber si quien muestra el dominante es AA o Aa. Si sale algún aa, era Aa.
leyes de Mendel | herencia | Uniformidad de la primera generación, separación de los alelos (3 a 1) y herencia independiente de dos caracteres (9:3:3:1).
codominancia | herencia-especial | Que los dos alelos se noten a la vez, como en el grupo sanguíneo AB.
herencia intermedia | herencia-especial | Que el heterocigoto muestre algo entre medias: flor roja por blanca da rosa.
herencia ligada al sexo; daltonismo; hemofilia | ligada-sexo | La de los genes del cromosoma X. Con uno solo recesivo ya lo muestra el hombre; la mujer necesita dos.
virus; bacteriófago | microbiologia | Material genético envuelto en proteínas que solo se multiplica dentro de una célula. El que ataca bacterias es un bacteriófago.
ciclo lítico; ciclo lisogénico | microbiologia | Lítico: el virus se multiplica y rompe la célula. Lisogénico: se queda dormido dentro del ADN de la célula.
retrovirus; VIH | microbiologia | Virus de ARN que se copia en ADN con la transcriptasa inversa y se mete en el genoma. El VIH es uno.
prion | microbiologia | Proteína mal plegada que contagia su forma a otras. Causa el mal de las vacas locas.
tinción de Gram; Gram positivas; Gram negativas | bacterias | Las bacterias Gram positivas tienen una pared gruesa y se tiñen de violeta; las negativas, pared fina y otra membrana, y quedan rosas.
conjugación bacteriana; plásmido | bacterias | Una bacteria pasa a otra una copia de un plásmido, un anillo pequeño de ADN. Así se extiende la resistencia a antibióticos.
PCR | biotecnologia | Técnica que copia millones de veces un trozo de ADN con ciclos de calor y una polimerasa resistente.
CRISPR; CRISPR-Cas9 | biotecnologia | Una guía de ARN lleva a la enzima Cas9 hasta un punto del ADN, y allí corta. Sirve para editar genes.
enzima de restricción; ADN recombinante | biotecnologia | Tijera que corta el ADN por una secuencia fija. Con ella se une ADN de especies distintas: ADN recombinante.
transgénico; organismo transgénico | biotecnologia | Organismo que lleva un gen de otra especie, como la bacteria que fabrica insulina humana.
antígeno; anticuerpo; inmunoglobulina | anticuerpos | Antígeno: lo que el cuerpo reconoce como extraño. Anticuerpo: la proteína que se une a él y lo marca.
linfocito T; linfocito B; respuesta humoral; respuesta celular | anticuerpos | Los B se convierten en células plasmáticas y dan anticuerpos (respuesta humoral). Los T citotóxicos matan células infectadas (celular), y los cooperadores dirigen.
inmunidad innata; respuesta inespecífica; inflamación | inmunologia | La defensa rápida, igual contra todo: piel, mucosas, fagocitos e inflamación.
vacuna; inmunidad activa; inmunidad pasiva; suero | vacunas | Activa: el cuerpo fabrica sus anticuerpos (infección o vacuna) y guarda memoria. Pasiva: los recibe hechos (suero, lactancia) y dura poco.
enfermedad autoinmune; alergia; inmunodeficiencia | vacunas | Autoinmune: el sistema ataca lo propio. Alergia: exagera ante algo inofensivo. Inmunodeficiencia: no defiende bien.
@ geologia
volcán | terremotos-volcanes | Una abertura por la que sale a la superficie el magma, con gases y cenizas. Casi todos están en los bordes de las placas.
terremoto; sismo; seísmo | terremotos-volcanes | Una sacudida del suelo cuando la roca, forzada durante años, se rompe de golpe. Empieza en el foco, y el epicentro es el punto de la superficie que está justo encima.
roca; tipos de rocas | minerales-rocas | Un sólido natural hecho de uno o varios minerales. Según cómo se forme, es ígnea, sedimentaria o metamórfica.
fósil; fósiles | datacion | El resto o la huella de un ser vivo del pasado, conservado en una roca.
delta | rio | La tierra que un río deja en su desembocadura cuando trae más sedimento del que el mar se lleva, como en el Ebro.
estuario | rio | La desembocadura ancha de un río donde manda la marea, que se lleva los sedimentos.
principio de superposición de estratos; estrato | tiempo-geologico | Si nada los ha volcado, el estrato de abajo es más antiguo que el de arriba.
discordancia | tiempo-geologico | Superficie que separa rocas entre las que falta tiempo: hubo erosión o no se depositó nada.
fósil guía | datacion | El de una especie que vivió poco tiempo y en muchos sitios. Sirve para fechar la roca.
datación absoluta; datación relativa | datacion | Relativa: qué fue antes y qué después. Absoluta: cuántos años, con isótopos radiactivos.
dirección y buzamiento; buzamiento | leer-mapa | Dirección: hacia dónde corre la línea horizontal de una capa. Buzamiento: el ángulo con que se hunde.
tectónica de placas; placa tectónica; litosfera | tectonica | La litosfera está rota en placas que se mueven sobre el manto. En sus bordes se concentran volcanes y terremotos.
subducción | bordes | Una placa se hunde bajo otra. Deja una fosa, terremotos profundos y volcanes.
dorsal; dorsal oceánica | bordes | Cordillera submarina donde dos placas se separan y sale magma que crea suelo oceánico.
punto caliente | pruebas-placas | Zona fija del manto de la que sube magma. Al pasar la placa por encima deja una fila de volcanes, como Hawái.
ciclo de Wilson | pruebas-placas | La vida de un océano: se abre, crece, se cierra y acaba en una cordillera.
anticlinal; sinclinal; pliegue | pliegues-fallas | Anticlinal: pliegue con lo más antiguo en el centro, casi siempre en forma de A. Sinclinal: lo más moderno en el centro.
falla; falla normal; falla inversa | pliegues-fallas | Rotura con desplazamiento. Normal: el bloque de arriba baja (estiramiento). Inversa: sube (compresión).
mineral; escala de Mohs | minerales-rocas | Mineral: sólido natural, inorgánico y cristalino con composición definida. La escala de Mohs mide su dureza, del talco (1) al diamante (10).
roca ígnea; roca plutónica; roca volcánica | igneas | La que nace de enfriar magma. Plutónica: despacio y dentro, con cristales visibles (granito). Volcánica: deprisa y fuera (basalto).
roca metamórfica; metamorfismo; foliación | sedimentarias-metamorficas | La que cambia en estado sólido por presión y temperatura. Si los minerales se ponen en láminas, hay foliación.
diagénesis; roca sedimentaria | sedimentarias-metamorficas | El paso de sedimento a roca por compactación y cementación.
meteorización; erosión | procesos-externos | Meteorizar es deshacer la roca en su sitio. Erosionar es arrancarla y llevársela.
karst; dolina; estalactita; paisaje kárstico | karst | Paisaje de caliza disuelta por el agua con CO₂: dolinas, cuevas, estalactitas (cuelgan) y estalagmitas (suben).
morrena | hielo-viento-mar | Montón de piedras que arrastra y abandona un glaciar.
acuífero; nivel freático | acuiferos | Roca porosa que guarda agua. El nivel freático es hasta donde está llena.
riesgo geológico; peligrosidad; exposición; vulnerabilidad | riesgos-ambiente | Riesgo = peligrosidad (qué puede pasar) × exposición (cuánta gente y bienes hay) × vulnerabilidad (cuánto daño harían).
magnitud de un terremoto; intensidad de un terremoto; escala de Richter | terremotos-volcanes | La magnitud mide la energía liberada; la intensidad, los daños en cada sitio.
colapso; subsidencia | inundaciones | Subsidencia es hundirse despacio; colapso, de golpe. Pasan sobre yesos, sales o cuevas.
efecto invernadero | contaminacion | Gases como el CO₂ y el metano retienen parte del calor que emite la Tierra. Es natural; el problema es aumentarlo.
lluvia ácida | contaminacion | La que lleva ácidos formados con óxidos de azufre y de nitrógeno. Daña bosques, lagos y edificios.
eutrofización | contaminacion | Exceso de nutrientes en el agua: crecen las algas, se pudren y se acaba el oxígeno.
capa de ozono; ozono | capas-fluidas | La zona de la estratosfera que absorbe buena parte de los rayos ultravioleta del Sol.
efecto Coriolis; Coriolis | capas-fluidas | El desvío de vientos y corrientes por el giro de la Tierra: a la derecha en el hemisferio norte.
inversión térmica | contaminacion | El aire frío queda abajo, tapado por uno más cálido. La contaminación no sube y se acumula.
recurso y reserva; mena; ganga | recursos-suelo | Recurso es todo lo que hay; reserva, lo que se puede sacar ganando dinero. Mena es el mineral útil; ganga, lo que sobra.
@ geografia
población | poblacion | El conjunto de personas que viven en un lugar en un momento dado. Cambia por los nacimientos, las muertes y las migraciones.
natalidad | conceptos-poblacion-ciudad | Los nacimientos de un año por cada mil habitantes.
mortalidad | conceptos-poblacion-ciudad | Las muertes de un año por cada mil habitantes.
paro; desempleo | conceptos-poblacion-ciudad | Está en paro quien puede trabajar, busca empleo y no lo tiene. La tasa de paro es su porcentaje sobre la población activa, no sobre toda la población.
clima | clima | El tiempo que hace de costumbre en un sitio, sacado de unos treinta años de datos de temperatura y lluvia. Lo de hoy no es el clima: es el tiempo.
oferta y demanda | conceptos-economia | La oferta es lo que se quiere vender a cada precio; la demanda, lo que se quiere comprar. Si sube el precio, suele crecer la primera y bajar la segunda.
relieve | relieve | Las formas de la superficie: montañas, mesetas, depresiones y llanuras. Lo levantan las fuerzas internas y lo gastan el agua, el hielo y el viento.
turismo | turismo-transporte | Viajar y dormir fuera de casa por ocio u otros motivos. En España da mucho empleo, pero se concentra en verano y en la costa.
latitud; longitud geográfica | conceptos-mapa-relieve | Latitud: distancia al ecuador, norte o sur. Longitud: distancia al meridiano de Greenwich, este u oeste.
escala de un mapa; escala | conceptos-mapa-relieve | La relación entre el mapa y la realidad. A 1:50 000, 1 cm son 500 m.
isoyeta; isoterma; isobara; curva de nivel | conceptos-mapa-relieve | Líneas que unen puntos de igual lluvia, temperatura, presión o altura.
Meseta; Meseta Central | relieve | La llanura alta y antigua del centro de la Península, dividida en dos por el Sistema Central.
penillanura | relieve | Llanura suavemente ondulada que queda tras una erosión muy larga.
raña | paisajes-roca | Llanura al pie de una sierra cubierta de cantos rodados y arcilla.
rasa | relieve | Plataforma llana junto al mar, levantada, típica del Cantábrico.
berrocal; tor | paisajes-roca | Berrocal: paisaje de bolas de granito. Tor: esas bolas apiladas.
tómbolo; albufera; marisma | relieve | Tómbolo: arena que une una isla con la costa. Albufera: laguna que una barra de arena separa del mar. Marisma: terreno llano que inunda la marea.
climograma | clima | Gráfico con la temperatura (línea) y la lluvia (barras) de cada mes. Mes seco es aquel en que la barra queda por debajo de la línea.
amplitud térmica | clima | La diferencia entre la media del mes más cálido y la del más frío. El mar la reduce.
aridez; índice de Gaussen | clima | Falta de agua. Un mes es árido si su lluvia, en milímetros, no llega al doble de su temperatura media, en grados.
gota fría; DANA | clima-riesgo | Bolsa de aire muy frío en altura, separada de la corriente general. Sobre el Mediterráneo cálido puede dar lluvias torrenciales.
corriente en chorro; jet stream; frente polar | conceptos-clima-agua | La corriente en chorro es un río de viento rápido en altura que guía las borrascas del Atlántico. El frente polar separa el aire frío del norte del templado.
anticiclón; anticiclón de las Azores; borrasca | conceptos-clima-agua | Anticiclón: altas presiones, tiempo estable. Borrasca: bajas presiones, nubes y lluvia. El de las Azores da el verano seco.
efecto Foehn; efecto Föhn; barlovento; sotavento | conceptos-clima-agua | El aire sube por una ladera (barlovento), llueve, y baja por la otra (sotavento) seco y cálido.
cuenca hidrográfica; vertiente hidrográfica | agua-vegetacion | Cuenca: las tierras que llevan el agua a un mismo río. Vertiente: las cuencas que van al mismo mar.
caudal; régimen fluvial; estiaje | agua-vegetacion | Caudal: agua que pasa por segundo, en m³/s. Régimen: cómo cambia a lo largo del año. Estiaje: el mínimo, en verano.
río más caudaloso; río con más caudal; río más largo; río más caudaloso de España; río con más caudal de España; río más largo de España | agua-vegetacion | El Ebro es el más caudaloso de los que acaban en España; en toda la Península le gana el Duero, que acaba en Oporto. El más largo de la Península es el Tajo, que acaba en Lisboa.
trasvase | agua-guardada | Llevar agua de una cuenca a otra, como el del Tajo al Segura.
maquis; maquia; garriga; matorral mediterráneo | vegetacion | Maquia: matorral alto y espeso que sustituye al encinar. Garriga: más bajo y con claros.
bosque caducifolio; bosque perennifolio | vegetacion | Caducifolio: pierde la hoja en otoño (haya, roble), en clima oceánico. Perennifolio: la conserva (encina, alcornoque), en el mediterráneo.
tasa de natalidad; tasa de mortalidad | poblacion | Nacimientos, o muertes, de un año por cada mil habitantes.
crecimiento vegetativo; crecimiento natural; saldo migratorio; crecimiento real | poblacion | Vegetativo: nacimientos menos muertes. Migratorio: llegadas menos salidas. Real: la suma de los dos.
tasa de fecundidad; índice sintético de fecundidad | envejecimiento | Hijos por mujer. Para que una generación sustituya a la anterior hacen falta 2,1.
transición demográfica | poblacion | El paso de muchas muertes y muchos nacimientos a pocas y pocos. En medio, la población crece mucho.
baby boom | poblacion | Los muchos nacimientos de los años sesenta y primeros setenta en España.
población activa; tasa de paro; tasa de actividad | conceptos-poblacion-ciudad | Activa: quien trabaja o busca trabajo. La tasa de paro se calcula sobre ella, no sobre toda la población.
densidad de población | conceptos-poblacion-ciudad | Habitantes entre superficie, en hab./km².
España vaciada; España vacía; despoblación | desequilibrios | Las comarcas del interior que han perdido población desde el éxodo rural.
éxodo rural | migraciones | La salida masiva del campo a la ciudad, sobre todo de 1950 a 1975.
casco antiguo; ensanche; plano hipodámico; plano ortogonal | ciudad | Casco: calles irregulares, lo más viejo. Ensanche: cuadrícula burguesa del XIX. Hipodámico es el plano en cuadrícula.
CBD; centro de negocios | ciudad | El distrito de oficinas y sedes de una ciudad, con suelo muy caro.
gentrificación | vivir-ciudad | Un barrio popular se pone de moda, suben los precios y sus vecinos tienen que irse.
área metropolitana; conurbación | red-urbana | Área metropolitana: una ciudad grande y las que dependen de ella. Conurbación: dos o más que crecen hasta tocarse.
jerarquía urbana; red urbana | red-urbana | El orden de las ciudades según su tamaño y los servicios que dan. En España, Madrid y Barcelona arriba.
PGOU; plan general de ordenación urbana; planeamiento urbano | vivir-ciudad | El documento de cada municipio que dice qué suelo es urbano, cuál se puede urbanizar y cuál está protegido.
suelo urbano; suelo urbanizable; suelo rústico | vivir-ciudad | Urbano: ya tiene calles y servicios. Urbanizable: podrá tenerlos. No urbanizable o rústico: no se puede construir.
minifundio; latifundio | economia-espacios | Minifundio: finca muy pequeña, típica del norte. Latifundio: muy grande, típica del sur y el oeste.
openfield; bocage; campos abiertos; campos cerrados | economia-espacios | Campos sin vallas, como en Castilla, o cerrados con setos o muros, como en el norte.
barbecho; secano; regadío | economia-espacios | Barbecho: dejar descansar la tierra. Secano: solo con lluvia. Regadío: con agua llevada.
PAC; política agraria común | pac-pesca | La política de la UE que apoya con dinero a los agricultores y exige cuidar el medio ambiente.
acuicultura; caladero | pac-pesca | Caladero: zona donde se pesca. Acuicultura: criar peces y moluscos, como el mejillón en las bateas gallegas.
reconversión industrial; deslocalización | industria-energia | Reconversión: cerrar o reducir industrias viejas en los ochenta. Deslocalización: llevar la fábrica a un país más barato.
parque tecnológico | areas-industriales | Recinto con empresas de alta tecnología, centros de investigación y universidad.
mix energético | energia-espana | El reparto de las fuentes de energía de un país.
PIB; producto interior bruto; PIB per cápita; PIB por habitante | conceptos-economia | El valor de todo lo que se produce en un país en un año. Dividido entre sus habitantes es el PIB por habitante.
IDH; índice de desarrollo humano | espana-mundo | Un número de 0 a 1 que junta salud, educación y renta.
balanza comercial; déficit comercial | conceptos-economia | Lo que se vende fuera menos lo que se compra. Si se compra más, hay déficit.
IPC; inflación | conceptos-economia | Inflación es la subida general de los precios. Se mide con el IPC, que sigue el precio de una cesta de compra.
estacionalidad; turismo de masas | turismo-transporte | Estacionalidad: que casi todo el turismo llegue en verano. Obliga a tener servicios que sobran el resto del año.
huella ecológica | proteger-medio | La superficie de tierra y mar que haría falta para dar lo que consumes y absorber lo que ensucias.
desarrollo sostenible; ODS | proteger-medio | Vivir bien hoy sin quitar a los que vienen la posibilidad de hacerlo. Los ODS son los 17 objetivos de la ONU para 2030.
@ empresa
marketing; mercadotecnia | cuatro-p | Todo lo que hace una empresa para conocer a sus clientes, ofrecerles lo que quieren y que lo compren. Se resume en las cuatro P: producto, precio, distribución y comunicación.
empresa | empresa-entorno | Una organización que junta trabajo, dinero y materiales para ofrecer un producto o un servicio, casi siempre para ganar dinero.
factura | maduracion | El documento que prueba una venta: qué se ha vendido, a quién, por cuánto y con qué impuestos.
beneficio | resultados | Lo que queda al restar los gastos a los ingresos. Si sale negativo, es una pérdida.
impuesto; impuestos | resultados | Lo que se paga al Estado sin recibir a cambio nada concreto. El IVA va en casi todas las compras; el de sociedades, sobre el beneficio de la empresa; el IRPF, sobre la renta de las personas.
demanda | marketing-rrhh | Lo que los clientes están dispuestos a comprar de un producto a cada precio.
oferta | marketing-rrhh | Lo que las empresas están dispuestas a vender de un producto a cada precio.
patrimonio de una empresa | contabilidad | El conjunto de sus bienes, sus derechos de cobro y sus obligaciones de pago. El balance lo ordena en activo, pasivo y patrimonio neto.
IBEX 35; ibex | rentabilidad | El índice de la bolsa española: resume cómo van las 35 empresas con más peso y más compraventa de acciones. Si sube, el conjunto vale más, aunque alguna baje.
coste fijo; coste variable | produccion | Fijo: el que pagas aunque no produzcas (alquiler). Variable: el que sube con cada unidad (materiales).
umbral de rentabilidad; punto muerto | produccion | Las unidades con las que ni ganas ni pierdes: $Q=\frac{CF}{P-CV_u}$.
margen de contribución; margen unitario | produccion | Precio menos coste variable: lo que deja cada unidad para pagar los costes fijos.
economías de escala | crecer-investigar | Producir más y que cada unidad salga más barata, porque los costes fijos se reparten.
productividad | productividad | Lo que se produce dividido entre lo que se gasta para producirlo. Sirve para comparar años o empresas.
eficacia y eficiencia; eficiencia; eficacia | productividad | Eficacia: conseguir el objetivo. Eficiencia: conseguirlo gastando lo menos posible.
just in time; justo a tiempo | productividad | Producir y recibir materiales solo cuando hacen falta, casi sin almacén.
lote económico; modelo de Wilson; Wilson | almacen-maduracion | La cantidad de cada pedido que hace mínimo el gasto de pedir y guardar: $Q=\sqrt{\frac{2DS}{H}}$.
FIFO; PMP; precio medio ponderado | almacen-maduracion | Dos maneras de valorar el almacén. FIFO: sale primero lo que entró primero. PMP: todo al precio medio.
sociedad limitada; SL | formas-juridicas | Empresa cuyos socios solo arriesgan lo que pusieron. El capital se divide en participaciones, que no se venden libremente.
sociedad anónima; SA | formas-juridicas | Empresa con el capital en acciones y un mínimo de 60 000 €. Los socios solo arriesgan lo aportado.
cooperativa | formas-juridicas | Empresa de sus socios, que deciden con un voto cada uno, pongan lo que pongan.
empresario individual; autónomo | formas-juridicas | Persona que trabaja por su cuenta y responde de las deudas con todo lo suyo.
responsabilidad limitada; responsabilidad ilimitada | formas-juridicas | Limitada: pierdes como mucho lo que pusiste. Ilimitada: respondes también con tus bienes.
responsabilidad social corporativa; RSC; RSE | entorno-innovacion | Lo que una empresa hace de más, sin que la ley la obligue, por su plantilla, la sociedad y el medio ambiente.
I+D+i | entorno-innovacion | Investigación, desarrollo e innovación: descubrir, convertirlo en algo y llevarlo al mercado.
matriz de Ansoff; Ansoff | ansoff | Cuatro caminos para crecer: penetración, desarrollo de mercados, desarrollo de productos y diversificación.
matriz BCG; BCG | vida-cuota | Clasifica los productos por crecimiento del mercado y cuota: estrella, interrogante, vaca y perro. La vaca da el dinero para los demás.
crecimiento interno; crecimiento externo; fusión de empresas; absorción de empresas | crecer-investigar | Interno: invertir en lo propio. Externo: unirse a otras o comprarlas. En la fusión nace una empresa nueva; en la absorción, una se queda con la otra.
integración vertical; integración horizontal | crecer-investigar | Vertical: hacerse con proveedores o distribuidores. Horizontal: unirse a competidores.
multinacional | crecer-investigar | Empresa con filiales en varios países y decisiones en una sede central.
PESTEL | estrategia | Repaso del entorno general: político, económico, social, tecnológico, ecológico y legal.
cinco fuerzas de Porter; Porter | estrategia | Lo que decide si un sector es atractivo: rivales, nuevos competidores, sustitutivos, proveedores y clientes.
DAFO | dafo | Debilidades y fortalezas (de dentro), amenazas y oportunidades (de fuera).
liderazgo en costes; diferenciación; ventaja competitiva | dafo | Dos maneras de ganar: ser más barato que nadie o tener algo que los demás no tienen.
lienzo Canvas; modelo Canvas; Canvas; business model canvas | modelo-negocio | Una hoja con nueve bloques que explica cómo gana dinero una empresa. En el centro, la propuesta de valor.
propuesta de valor | modelo-negocio | Lo que hace que un cliente te elija a ti: el problema que le quitas o la ventaja que le das.
producto mínimo viable; PMV; MVP | validar | La versión más sencilla de un producto que ya sirve para aprender de clientes reales.
patente; marca registrada | validar | La patente protege un invento durante veinte años. La marca, un nombre o un logo, y se renueva cada diez.
marketing mix; cuatro P; 4P | cuatro-p | Las cuatro decisiones de venta: producto, precio, distribución y comunicación.
segmentación; segmentación de mercado; público objetivo | marketing-rrhh | Dividir el mercado en grupos de gente parecida para dirigirse mejor a cada uno.
ciclo de vida del producto | vida-cuota | Introducción, crecimiento, madurez y declive. En cada etapa cambian las ventas y lo que conviene hacer.
cuota de mercado | vida-cuota | La parte de las ventas de un sector que se lleva una empresa, en porcentaje.
organigrama | organigrama | El dibujo de quién depende de quién en una empresa.
planificación estratégica; objetivos SMART | direccion-organizacion | Fijar a dónde se quiere llegar y cómo. Los objetivos, concretos, medibles, alcanzables, relevantes y con fecha.
pirámide de Maslow; Maslow | motivacion | Cinco niveles de necesidades: fisiológicas, de seguridad, sociales, de estima y de autorrealización.
Herzberg; teoría de los dos factores | motivacion | Los factores de higiene (sueldo, condiciones) evitan el malestar; los motivadores (logro, reconocimiento) son los que animan.
teoría X e Y; teoría X y teoría Y; McGregor | motivacion | Dos maneras de ver a la plantilla: la X cree que hay que vigilarla; la Y, que quiere implicarse.
activo; activo corriente; activo no corriente | contabilidad | Lo que la empresa tiene. Corriente: se convierte en dinero en menos de un año. No corriente: dura más.
pasivo; pasivo corriente; pasivo no corriente | contabilidad | Lo que la empresa debe. Corriente: vence en menos de un año. No corriente: después.
patrimonio neto | contabilidad | Lo que es de los socios: lo que pusieron más los beneficios guardados. Activo menos pasivo.
balance; balance de situación | contabilidad | La foto de una empresa en un día: a un lado, lo que tiene; al otro, de dónde ha salido el dinero. Siempre cuadra.
amortización | contabilidad | Repartir el coste de un bien entre los años que dura, porque se gasta. En un préstamo, devolver lo prestado.
fondo de maniobra | liquidez | Activo corriente menos pasivo corriente: el colchón con el que se paga el día a día.
ratio de liquidez; liquidez; solvencia; ratio de endeudamiento | liquidez | Liquidez: poder pagar pronto (activo corriente entre pasivo corriente). Endeudamiento: cuánto del total se debe.
concurso de acreedores; suspensión de pagos; quiebra | liquidez | El proceso que se abre cuando una empresa no puede pagar. O se llega a un acuerdo o se liquida.
cuenta de resultados; pérdidas y ganancias; BAII; EBIT | resultados | Ingresos menos gastos de un año. El BAII es el beneficio antes de intereses e impuestos.
rentabilidad económica; ROA; rentabilidad financiera; ROE | rentabilidad | Económica: BAII entre activo. Financiera: beneficio neto entre patrimonio neto; es la que miran los socios.
apalancamiento; apalancamiento financiero | rentabilidad | Usar deuda para ganar más con el propio dinero. Funciona si la empresa rinde más de lo que cuesta el préstamo.
leasing; renting; factoring | finanzas | Leasing: alquiler con opción de compra. Renting: alquiler con mantenimiento. Factoring: vender las facturas por cobrar.
autofinanciación; financiación propia; financiación ajena | finanzas | Propia: de los socios y los beneficios guardados. Ajena: de bancos y proveedores, y hay que devolverla.
VAN; valor actual neto | inversion | Lo que vale hoy todo lo que dará una inversión, menos lo que cuesta. Si es positivo, compensa.
TIR; tasa interna de retorno | inversion | El tipo de interés con el que el VAN sale cero. Compensa si es mayor que el coste del dinero.
pay-back; payback; plazo de recuperación | inversion | El tiempo que se tarda en recuperar lo invertido. No tiene en cuenta lo que se gana después.
periodo medio de maduración; PMM | maduracion | Los días que pasan desde que se paga el material hasta que se cobra al cliente.
outsourcing; externalización; subcontratación | fabricar-comprar | Encargar a otra empresa una parte del trabajo que podrías hacer tú.
crowdfunding; business angel; capital riesgo | finanzas | Tres maneras de financiar una idea: muchas personas con poco, una con experiencia, o un fondo que entra en el capital.
convenio colectivo | contratar | El acuerdo entre representantes de trabajadores y empresa sobre sueldos, horarios y condiciones.
@ arte
escultura | palabras-mirar | El arte de crear formas con volumen, en piedra, madera, metal o barro. Si se puede rodear, es de bulto redondo; si sale de un fondo, es un relieve.
perspectiva | renacimiento-barroco | La manera de dibujar la profundidad en un plano. En la lineal, las líneas que se alejan van a un mismo punto, el de fuga, y lo lejano se hace pequeño.
bodegón; naturaleza muerta | pintura-barroca | Un cuadro de cosas quietas: comida, flores, cacharros, libros. En España destaca en el siglo XVII, con Sánchez Cotán y Zurbarán.
arte gótico; gótico | gotico | El de las catedrales, de los siglos XII al XV: arco apuntado, bóveda de crucería y arbotantes. El peso sale fuera y el muro se abre en vidrieras.
arte románico; románico | romanico | El de los siglos XI y XII: muros gruesos, arco de medio punto, bóveda de cañón y pocas ventanas. Esculturas y pinturas que enseñan la fe.
Renacimiento; arte renacentista | renacimiento-barroco | El arte de los siglos XV y XVI que nace en Florencia: vuelve a Grecia y Roma, mide las proporciones y pinta el espacio con perspectiva.
cúpula | vocabulario-arte | Una bóveda en forma de media esfera. Para apoyarla en una planta cuadrada se usan pechinas o trompas; muchas se levantan sobre un tambor.
bóveda de cañón; bóveda de arista; bóveda de crucería | vocabulario-arte | De cañón: un arco alargado. De arista: dos cañones que se cruzan. De crucería: lleva nervios que reparten el peso; es la gótica.
arbotante; contrafuerte | gotico | El arbotante es un arco que lleva por el aire el empuje de la bóveda hasta un contrafuerte, un pilar macizo de fuera.
arco apuntado; arco ojival; arco de medio punto; arco de herradura | vocabulario-arte | De medio punto: medio círculo, romano y románico. Apuntado: en punta, gótico. De herradura: más de medio círculo, visigodo y andalusí.
dovela; clave de un arco | vocabulario-arte | Dovelas son las piedras en cuña de un arco. La del centro, que lo cierra, es la clave.
orden dórico; orden jónico; orden corintio; órdenes clásicos | antigua | Dórico: sin basa y capitel sencillo. Jónico: capitel con volutas. Corintio: con hojas de acanto.
tímpano; portada románica | romanico | Tímpano es el espacio en medio círculo sobre la puerta de una iglesia románica, casi siempre con relieves.
girola; deambulatorio; crucero; ábside | vocabulario-arte | Ábside: cabecera semicircular. Girola: pasillo que la rodea. Crucero: donde se cruzan las dos naves.
planta basilical; planta de cruz latina; cruz griega | vocabulario-arte | Basilical: rectángulo con naves. Cruz latina: un brazo más largo. Cruz griega: los cuatro iguales.
contrapposto; contraposto | escultura-griega | Postura en la que el peso cae en una pierna y la otra se relaja: caderas y hombros se inclinan al revés.
escorzo | vocabulario-imagen | Dibujar un cuerpo que viene hacia quien mira, acortado por la perspectiva.
claroscuro; tenebrismo | vocabulario-imagen | Claroscuro: modelar con luces y sombras. Tenebrismo: el contraste extremo, con fondo negro, de Caravaggio.
sfumato | gran-pintura | Difuminar los contornos para que las formas se fundan, como en la *Gioconda* de Leonardo.
perspectiva lineal; punto de fuga | renacimiento-barroco | Las líneas que se alejan se juntan en un punto. Brunelleschi la formuló en el siglo XV.
perspectiva aérea | gran-pintura | Dar profundidad con el aire: lo lejano, más borroso y azulado.
Quattrocento; Cinquecento | renacimiento-barroco | El siglo XV y el XVI del arte italiano. Primero Florencia; después Roma y Venecia.
Manierismo | pintores-clave | El arte que, hacia 1520, estira las figuras y busca lo raro en vez del equilibrio. El Greco parte de él.
Barroco; arte barroco | barroco | El arte del XVII: movimiento, contraste y emoción. En Italia, Bernini y Caravaggio; en España, Velázquez.
imaginería | siglo-oro-arte | Escultura religiosa en madera policromada, para pasos y retablos. Gregorio Fernández, Martínez Montañés.
Rococó | rococo-neoclasicismo | Arte del XVIII francés, delicado y de colores claros, con fiestas y juegos de la nobleza.
Neoclasicismo | rococo-neoclasicismo | Vuelta a Grecia y Roma a finales del XVIII: dibujo, orden y temas de virtud. David y Canova.
Romanticismo | siglo-xix | Arte de la primera mitad del XIX que pone por delante la emoción, la naturaleza y la libertad. Friedrich, Géricault, Delacroix.
Impresionismo | impresionismo | Pintar la luz de un momento, al aire libre y con manchas sueltas de color. Monet, Renoir, Degas, Morisot.
Posimpresionismo; postimpresionismo | posimpresionismo | Lo que hicieron Cézanne, Van Gogh, Gauguin y Seurat a partir del Impresionismo, cada uno a su manera.
puntillismo | posimpresionismo | Pintar con puntos de color puro que el ojo mezcla. Seurat.
Fauvismo | siglo-xx-arte | Color fuerte y libre, que no imita al real. Matisse, hacia 1905.
Expresionismo | siglo-xx-arte | Deformar para enseñar lo que se siente por dentro. Kirchner y El Puente; antes, Munch.
Cubismo; cubismo analítico; cubismo sintético | vanguardias-clave | Romper el objeto en planos y mostrar varios lados a la vez. Analítico: casi sin color. Sintético: con *collage*. Picasso y Braque.
Futurismo | vanguardias-clave | Vanguardia italiana que pinta la velocidad y la máquina. Boccioni, Balla.
abstracción; arte abstracto | abstraccion | Arte que no representa cosas: solo formas, líneas y colores. Kandinsky, Mondrian, Malévich.
Neoplasticismo | abstraccion | La abstracción de Mondrian: líneas negras rectas y colores primarios.
suprematismo; constructivismo | abstraccion | Dos vanguardias rusas. Suprematismo: formas puras, como el *Cuadrado negro* de Malévich. Constructivismo: arte útil, con materiales industriales.
Dadaísmo; Dada; ready-made | dada-surrealismo | La protesta absurda contra la guerra y el arte serio, desde 1916. El *ready-made* es un objeto corriente presentado como arte: Duchamp.
collage; frottage; fotomontaje | dada-surrealismo | *Collage*: pegar papeles u objetos. *Frottage*: frotar un lápiz sobre una textura. Fotomontaje: unir trozos de fotos.
Modernismo en arquitectura; Art Nouveau; modernismo catalán | gaudi | Arquitectura y diseño de hacia 1900 con curvas y formas de la naturaleza. En Barcelona, Gaudí y Domènech i Montaner.
trencadís | gaudi | Recubrir con trozos rotos de cerámica, como en el parque Güell.
Movimiento Moderno; racionalismo arquitectónico; arquitectura racionalista | arquitectura-xx | Arquitectura del XX sin adornos: la función manda, con hormigón, acero y vidrio. Le Corbusier, Mies, Gropius.
organicismo; arquitectura orgánica | arquitectura-xx | Arquitectura que se adapta al lugar y a quien la habita. La Casa de la Cascada, de Wright.
expresionismo abstracto; action painting; dripping | arte-actual | Pintura de Nueva York tras 1945: el gesto y el color son el tema. Pollock gotea la pintura sobre el lienzo; Rothko pone campos de color.
pop art; arte pop | arte-actual | Arte de los sesenta que usa anuncios, cómic y famosos. Warhol y Lichtenstein.
minimalismo; arte conceptual; land art | arte-actual | Minimalismo: formas simples y repetidas. Conceptual: importa la idea. *Land art*: obras hechas en el paisaje.
hieratismo; ley de la frontalidad | egipto | Figuras rígidas y de frente, sin emoción. En Egipto: cara y piernas de perfil, ojo y hombros de frente.
kuros; koré | escultura-griega | Estatuas griegas arcaicas de un joven desnudo (kuros) y de una joven vestida (koré), rígidas y con media sonrisa.
fresco; témpera; óleo | vocabulario-imagen | Fresco: sobre cal húmeda. Témpera: pigmento con huevo. Óleo: con aceite, que seca despacio y permite veladuras.
veladura; empaste | vocabulario-imagen | Veladura: capa fina y transparente. Empaste: capa gruesa que se nota.
mozárabe; mudéjar; arte mudéjar | al-andalus-arte | Mozárabe: de cristianos con influencia andalusí. Mudéjar: ladrillo, yeso y cerámica de tradición islámica en edificios de los reinos cristianos.
@ tecnologia
algoritmo | informatica-emergente | Una lista de pasos claros y ordenados que resuelve un problema, como una receta o la manera de dividir a mano. Un programa es un algoritmo escrito para un ordenador.
transistor | control-digital | Un componente con tres patillas: con una corriente o una tensión pequeña en una se controla otra mayor entre las otras dos. Sirve de interruptor y de amplificador.
resistencia eléctrica; resistencia | electricidad | Lo que se opone un material al paso de la corriente. Se mide en ohmios, y en una resistencia $V=R\,I$.
bobina; inductancia | electricidad | Un hilo enrollado que guarda energía en su campo magnético. En alterna retrasa la corriente respecto a la tensión.
condensador; capacidad | electricidad | Dos placas separadas por un aislante que guardan carga. Se mide en faradios. En alterna adelanta la corriente respecto a la tensión.
engranaje; engranajes; relación de transmisión | aceros-fases | Dos ruedas dentadas que se empujan sin resbalar. La pequeña gira más deprisa y con menos par: $z_1\,n_1=z_2\,n_2$.
torno | materiales | Una máquina que hace girar la pieza mientras una cuchilla fija le quita material. Salen piezas redondas: ejes, tornillos, conos.
fresadora | materiales | Una máquina en la que gira la herramienta y la pieza avanza. Hace caras planas, ranuras y huecos.
soldadura | materiales | Unir piezas de metal fundiendo sus bordes o un material de aporte. Es una unión fija: para separarlas hay que romperlas.
ensayo de tracción; módulo de Young; límite elástico | materiales | Estirar una probeta hasta romperla. El módulo de Young es la pendiente del tramo elástico; pasado el límite elástico, ya no vuelve a su forma.
dureza; ensayo Brinell; ensayo Vickers; ensayo Rockwell | dureza-choque-fatiga | La resistencia a ser rayado o marcado. Se mide apretando una bola (Brinell) o una pirámide (Vickers) y midiendo la huella.
resiliencia; péndulo de Charpy | dureza-choque-fatiga | La energía que absorbe un material al romperse de un golpe. Se mide con el péndulo de Charpy.
fatiga; fluencia | dureza-choque-fatiga | Fatiga: romperse por cargas que se repiten, aunque sean pequeñas. Fluencia: deformarse poco a poco con una carga constante.
temple; revenido; recocido | aceros-fases | Temple: enfriar rápido para endurecer. Revenido: recalentar un poco para quitar fragilidad. Recocido: enfriar despacio para ablandar.
eutéctico; diagrama de fases | aceros-fases | Eutéctico es la mezcla que funde a la temperatura más baja y de golpe, como si fuera un metal puro.
esfuerzo cortante; momento flector | cortante-flector | Cortante: el que intenta cortar la viga. Flector: el que intenta doblarla. Donde el cortante es cero, el flector es máximo.
rendimiento; ciclo de Carnot; rendimiento de Carnot | carnot | La parte de la energía que se aprovecha. El máximo de un motor térmico es el de Carnot: $\eta=1-\frac{T_f}{T_c}$, en kelvin.
ciclo Otto; ciclo Diésel; motor de cuatro tiempos | termicas | Admisión, compresión, explosión y escape. En el Otto salta una chispa; en el diésel, el aire muy comprimido enciende el combustible.
bomba de calor; COP; eficiencia frigorífica | nevera-bomba | Máquina que lleva calor de un sitio frío a otro caliente. Su eficiencia puede pasar de 1, porque mueve calor en vez de crearlo.
principio de Pascal; prensa hidráulica | hidraulica | La presión en un líquido encerrado es igual en todas partes: $\frac{F_1}{S_1}=\frac{F_2}{S_2}$. Así se multiplica la fuerza.
impedancia; reactancia | impedancia-potencia | Impedancia: lo que se opone al paso de la corriente alterna, sumando resistencia y reactancia: $Z=\sqrt{R^2+(X_L-X_C)^2}$.
factor de potencia; potencia activa; potencia reactiva; potencia aparente | impedancia-potencia | Activa (W): la útil. Reactiva (var): va y viene. Aparente (VA): la total. El factor de potencia, cos φ, es la activa entre la aparente.
puerta lógica; puertas lógicas; AND; NAND; NOR; XOR | control-digital | Circuitos que combinan ceros y unos. AND da 1 si todas las entradas son 1; OR, si alguna lo es; NOT invierte. NAND y NOR son sus negadas.
álgebra de Boole; leyes de De Morgan; De Morgan | control-digital | Reglas para operar con ceros y unos. De Morgan: la negada de una suma es el producto de las negadas, y al revés.
mapa de Karnaugh; Karnaugh | karnaugh | Tabla para simplificar una función lógica: se agrupan unos vecinos de 2, 4 u 8 y se quita lo que cambia.
biestable; flip-flop; biestable JK | biestables | Circuito que recuerda un bit. El JK, con las dos entradas a 1, cambia de estado con cada pulso.
circuito combinacional; circuito secuencial | biestables | Combinacional: la salida depende solo de las entradas de ahora. Secuencial: también de lo que pasó antes.
lazo abierto; lazo cerrado; realimentación | automaticos | Lazo abierto: no mira el resultado (tostadora). Cerrado: lo mide y corrige (termostato).
controlador PID; PID | bloques-pid | Corrige el error de tres maneras: según cuánto hay ahora (P), cuánto se ha acumulado (I) y a qué ritmo cambia (D).
función de transferencia | bloques-pid | La salida dividida entre la entrada de un sistema, en el dominio de Laplace.
aprendizaje automático; machine learning; aprendizaje supervisado; aprendizaje no supervisado; aprendizaje por refuerzo | datos-sesgos | Que un programa aprenda de ejemplos. Supervisado: con la respuesta. No supervisado: busca grupos solo. Por refuerzo: con premios.
red neuronal; inteligencia artificial | informatica-emergente | Capas de operaciones sencillas conectadas con pesos, que se ajustan hasta que la salida se acerca a la correcta.
big data; datos masivos | datos-sesgos | Datos en tanta cantidad, tan variados y tan rápidos que no se pueden tratar con herramientas normales.
internet de las cosas; IoT | ciberseguridad | Objetos corrientes con sensores y conexión: un termostato, un riego, una pulsera.
phishing; ransomware; malware | ciberseguridad | *Phishing*: hacerse pasar por alguien para robarte claves. *Ransomware*: cifrar tus archivos y pedir un rescate. Los dos usan o son *malware*.
análisis del ciclo de vida; ciclo de vida de un producto | ciclo-vida | Contar el impacto de un producto desde la materia prima hasta el residuo.
economía circular | circular | Diseñar para reparar, reutilizar y reciclar, de modo que los residuos vuelvan a ser material.
obsolescencia programada | ciclo-vida | Diseñar un producto para que deje de servir en un plazo y haya que comprar otro.
@ dibujo
polígono; polígono regular | solidos | Una figura plana y cerrada, de lados rectos. Es regular si todos sus lados y sus ángulos son iguales.
ángulo | tangencias | La abertura entre dos rectas que se cortan. Recto, 90°; agudo, menos; obtuso, más.
circunferencia; diferencia entre circunferencia y círculo | tangencias | La línea cuyos puntos están todos a la misma distancia del centro, el radio. El círculo es lo que queda dentro.
tangencia; tangencias | tangencias | Dos líneas que se tocan en un solo punto sin cortarse. En una circunferencia, la recta tangente es perpendicular al radio en ese punto.
arco capaz | potencia | Los puntos desde los que un segmento se ve con el mismo ángulo. Si es de 90°, es la circunferencia que tiene ese segmento por diámetro.
eje radical; centro radical; potencia de un punto | potencia | Potencia de un punto: el producto de las distancias a los dos cortes con una circunferencia. Eje radical: los puntos con la misma potencia respecto a dos.
elipse | conicas | Los puntos cuya suma de distancias a los dos focos es siempre la misma, igual al eje mayor.
hipérbola | hiperbola-parabola | Los puntos cuya diferencia de distancias a los dos focos es siempre la misma.
parábola | hiperbola-parabola | Los puntos que están a la misma distancia de un foco que de una recta, la directriz.
homología; eje de homología | homologia | Transformación en la que cada punto y su homólogo están alineados con un centro, y cada recta corta a la suya en el eje.
afinidad | afinidad | Homología con el centro en el infinito: las rectas que unen puntos afines son paralelas.
homotecia | casos-limite | Ampliar o reducir desde un centro con la misma razón en todas direcciones.
sistema diédrico; línea de tierra; cota; alejamiento | diedrico | Dibujar un objeto con dos vistas sobre planos perpendiculares. Cota: altura. Alejamiento: distancia al plano vertical.
trazas de un plano; trazas de una recta | plano-diedrico | Por donde un plano o una recta cortan al suelo y a la pared del diédrico.
abatimiento; verdadera magnitud | medir-diedrico | Girar un plano hasta el horizontal para ver sus figuras con su tamaño real.
perspectiva isométrica; coeficiente de reducción | axonometrico | Axonometría con los tres ejes a 120°. El coeficiente de reducción es 0,816; si no se aplica, es un dibujo isométrico.
perspectiva caballera; perspectiva militar | axonometrico | Oblicuas. Caballera: el alzado sin deformar. Militar: la planta sin deformar.
perspectiva cónica; línea de horizonte; punto de vista | conica-perspectiva | La que imita al ojo: lo lejano se ve más pequeño y las paralelas se juntan. El horizonte está a la altura de los ojos.
sistema acotado; intervalo de una recta | acotados | Dibujar en planta con la altura escrita al lado. Intervalo: lo que hay que andar en horizontal para subir 1.
corte y sección; corte; sección en dibujo | cortes | Sección: solo lo que toca el plano. Corte: eso y lo que se ve detrás.
@ latin
declinación; declinaciones | declinaciones | Las terminaciones que toma un nombre según su caso y su número. En latín hay cinco, y se distinguen por el genitivo: -ae, -i, -is, -us, -ei.
Senado; senado romano | roma | La asamblea de antiguos magistrados que aconsejaba y, en la República, dirigía la política exterior y el dinero de Roma. Con el Imperio perdió casi todo su poder.
caso; casos latinos | declinaciones | La forma que toma un nombre según su función. Son seis: nominativo, vocativo, acusativo, genitivo, dativo y ablativo.
nominativo | declinaciones | El caso del sujeto y del atributo.
acusativo | declinaciones | El caso del complemento directo. Con *ad* o *in* indica también a dónde.
genitivo | declinaciones | El caso del complemento del nombre: «de». Su terminación dice a qué declinación pertenece la palabra.
dativo | declinaciones | El caso del complemento indirecto: «a» o «para».
ablativo | declinaciones | El caso de los circunstanciales: con, en, por, desde.
ablativo absoluto | infinitivo-participio | Participio y nombre en ablativo, sueltos de la oración: *urbe capta*, «tomada la ciudad».
oración de infinitivo; infinitivo concertado; oración de infinitivo no concertado | infinitivo-participio | Infinitivo con su sujeto en acusativo. Se traduce con «que»: *dico te venire*, «digo que vienes».
verbo deponente | pasiva-latina | El que tiene forma pasiva y sentido activo: *sequor*, «sigo».
cum histórico | nexos-latinos | *Cum* con subjuntivo. Se traduce por «como», «al» o gerundio: *cum venisset*, «al haber venido».
gerundivo; perifrástica pasiva | subjuntivo-latino | Adjetivo verbal en *-ndus* que expresa obligación: *Carthago delenda est*, «Cartago debe ser destruida».
latinismo | dobletes | Expresión latina que se usa tal cual: *a priori*, *in fraganti*, *quid*.
doblete | dobletes | Dos palabras del mismo origen latino: una cambió con el uso y la otra no. *Operam* dio «obra» y «ópera».
síncopa; monoptongación; sonorización; diptongación | evolucion-latin | Cambios del latín al castellano. Síncopa: cae una vocal. Monoptongación: *au* da *o*. Sonorización: *p, t, k* dan *b, d, g*. Diptongación: *e* y *o* breves tónicas dan *ie* y *ue*.
cursus honorum | sociedad-romana | La carrera de cargos de un político romano: cuestor, edil, pretor y cónsul.
patricios; plebeyos; patricios y plebeyos | sociedad-romana | Patricios: las familias que mandaban al principio. Plebeyos: el resto de los ciudadanos, que fueron ganando derechos.
carpe diem; beatus ille; locus amoenus; tempus fugit | lirica-latina | Tópicos latinos: aprovecha el día, dichoso el que vive en el campo, el lugar agradable y el tiempo vuela.
@ griego
polis; ciudad-estado | grecia | Una ciudad con su territorio que se gobierna sola: sus leyes, sus dioses, su ejército. Atenas y Esparta son las más conocidas.
aoristo | perfecto-aoristos | El tiempo del pasado que cuenta la acción entera, como «dije». Se reconoce por el aumento y, a menudo, por *-σα-*.
genitivo absoluto | participios-griegos | Participio y nombre en genitivo, sueltos de la oración. Equivale al ablativo absoluto latino.
hexámetro; epíteto épico | literatura-griega | Hexámetro: el verso de seis pies de Homero. Epíteto: el adjetivo fijo que acompaña a un nombre, como «Aquiles, el de los pies ligeros».
@ generales
molécula | materia-reacciones | Dos o más átomos unidos por enlaces, que forman la parte más pequeña de una sustancia: dos de hidrógeno y uno de oxígeno, una de agua.
átomo | materia-reacciones | La parte más pequeña de un elemento. Tiene un núcleo con protones y neutrones, y electrones alrededor. Está casi vacío: si el núcleo fuera una canica, los electrones estarían a cientos de metros.
electrón; electrones | materia-reacciones | La partícula de carga negativa que rodea el núcleo del átomo. Los de la última capa son los que hacen los enlaces y la corriente eléctrica.
protón; protones | materia-reacciones | La partícula de carga positiva del núcleo. Cuántos hay dice qué elemento es: uno, hidrógeno; seis, carbono.
neutrón; neutrones | materia-reacciones | La partícula sin carga del núcleo. Pesa casi lo mismo que el protón y ayuda a que el núcleo no se rompa.
fuerza | fuerzas-energia | Lo que cambia el movimiento de un cuerpo o lo deforma. Es la masa por la aceleración, $F=ma$, y se mide en newtons.
masa | fuerzas-energia | La cantidad de materia de un cuerpo y lo que le cuesta cambiar de velocidad. Se mide en kilogramos y es la misma en la Tierra y en la Luna.
peso; diferencia entre masa y peso | fuerzas-energia | La fuerza con la que la gravedad tira de un cuerpo: $P=mg$. Se mide en newtons. En la Luna pesas la sexta parte, con la misma masa.
trabajo; trabajo en física | energia-trabajo | La energía que se da a un cuerpo al empujarlo mientras se mueve: $W=F\,d\cos\alpha$. Se mide en julios. Si no se mueve, no hay trabajo.
energía | energia-trabajo | La capacidad de producir cambios: mover, calentar, iluminar. No se crea ni se destruye: pasa de una forma a otra. Se mide en julios.
especie | evolucion-salud | El conjunto de seres vivos parecidos que pueden tener entre ellos crías que también pueden tenerlas.
evolución; evolución biológica | evolucion-salud | El cambio de las especies a lo largo de muchas generaciones. Surgen diferencias al azar, y quien está mejor adaptado deja más descendientes.
antibiótico; antibióticos | evolucion-salud | Un medicamento que mata bacterias o frena su crecimiento. No sirve contra los virus, y usarlo sin necesidad ayuda a que las bacterias se hagan resistentes.
velocidad | fuerzas-energia | Cuánto cambia la posición en cada segundo, y hacia dónde. Si es constante, se calcula dividiendo la distancia entre el tiempo: $v=\dfrac dt$. Se mide en m/s; para pasar de km/h a m/s, se divide entre 3,6.
densidad | mol | La masa que hay en cada unidad de volumen: $d=\dfrac mV$. La del agua es de 1 g/cm³, que son 1000 kg/m³; lo que tiene menos, flota en ella.
temperatura | calor | La medida de cuánto se mueven, de media, las partículas de un cuerpo. Se mide en grados o en kelvin: K = °C + 273.
gravedad; fuerza de la gravedad | fuerzas-energia | La atracción entre dos cuerpos por tener masa. En la superficie de la Tierra hace que todo caiga con 9,8 m/s² de aceleración, si no hay aire que frene.
tejido; tejidos | biologia-general | Un grupo de células parecidas que hacen juntas la misma tarea, como el muscular o el nervioso. Varios tejidos forman un órgano.
bacteria | biologia-general | Un ser vivo de una sola célula sin núcleo, de pocas milésimas de milímetro. Algunas causan enfermedades; la mayoría, no, y muchas hacen falta para vivir.
virus | evolucion-salud | Un trozo de material genético dentro de una cubierta de proteína. No es una célula: solo se copia dentro de una, y por eso los antibióticos no le hacen nada.
método científico; hipótesis | metodo-cientifico | Observar, preguntar, proponer una hipótesis, probarla y sacar conclusiones que otros puedan repetir.
ecosistema; biocenosis; biotopo | ecosistemas | Un lugar (biotopo), los seres vivos que hay en él (biocenosis) y sus relaciones.
nicho ecológico; hábitat | relaciones-nicho | Hábitat: dónde vive una especie. Nicho: qué papel tiene, qué come y cuándo.
mol | mol | Una cantidad: 6,022·10²³ partículas. La masa de un mol, en gramos, es la masa atómica o molecular.
estaciones; solsticio; equinoccio | dia-estaciones | Hay estaciones porque el eje de la Tierra está inclinado, no por estar más cerca del Sol. Solsticio: el día más largo o el más corto. Equinoccio: día y noche iguales.
eclipse; eclipse de sol; eclipse de luna | luna | De Sol: la Luna se pone delante. De Luna: la Tierra le da sombra.
@ mat
integral; integrar | integrales | Integrar es lo contrario de derivar. La **indefinida** son todas las funciones cuya derivada es la que te dan, por eso lleva $+C$: $\int 2x\,dx=x^2+C$. La **definida** es un número: si la función es positiva, el área que hay debajo.
función | funciones | Una regla que da a cada número de entrada uno solo de salida: $f(x)=x^2$ convierte 3 en 9.
ecuación | sistemas | Una igualdad con algún número desconocido. Resolverla es encontrar los valores que la hacen cierta: en $2x+1=7$, $x=3$.
logaritmo | funciones | El exponente al que hay que elevar la base para llegar a un número: $\log_{10}1000=3$, porque $10^3=1000$. El neperiano, $\ln$, usa la base $e$.
vector | vectores | Una flecha con longitud, dirección y sentido. En el espacio se escribe con tres números, los que hay que avanzar en cada eje: $\vec v=(v_1,v_2,v_3)$.
límite; límite de una función; límite en un punto | limites | El valor al que se acerca la función cuando x se acerca a un punto, aunque justo en ese punto no exista. Hay límite si por la izquierda y por la derecha sale lo mismo.
matriz inversa | inversa | La que multiplicada por A da la identidad. Existe solo si el determinante no es cero.
rango; rango de una matriz | rango | Cuántas filas aportan algo nuevo, es decir, no salen de combinar otras.
determinante | determinantes | Número que se calcula con una matriz cuadrada. Si es cero, no tiene inversa y sus filas dependen unas de otras.
teorema de Rouché; teorema de Rouché-Frobenius; Rouché-Frobenius | discusion | Un sistema tiene solución si el rango de A y el de la ampliada son iguales. Y es única si coinciden con el número de incógnitas.
regla de Cramer; Cramer | sistemas | Resolver un sistema con determinantes: cada incógnita es el determinante con su columna cambiada, entre el de A.
producto escalar | productos | Número que sale de multiplicar dos vectores componente a componente y sumar. Es cero si son perpendiculares.
producto vectorial | productos | Vector perpendicular a otros dos. Su módulo es el área del paralelogramo que forman.
producto mixto | productos | Número que sale de tres vectores. En valor absoluto, el volumen del paralelepípedo; si es cero, están en un plano.
asíntota; asíntota vertical; asíntota horizontal; asíntota oblicua | representacion | Recta a la que se acerca la curva sin fin. Vertical, donde la función se dispara; horizontal u oblicua, muy lejos.
continuidad; función continua | continuidad | Que el límite en un punto exista y valga lo mismo que la función: se dibuja sin levantar el lápiz.
derivada | derivadas | La pendiente de la recta tangente en un punto. Dice a qué ritmo cambia la función.
regla de la cadena | derivadas | Para derivar una función dentro de otra: la de fuera, sin tocar lo de dentro, por la derivada de dentro.
regla de L'Hôpital; L'Hôpital; L'Hopital | limites | Si un límite da 0/0 o ∞/∞, se pueden derivar por separado numerador y denominador.
teorema de Bolzano | teoremas | Si una función continua cambia de signo en un intervalo, en algún punto de dentro vale cero.
teorema de Rolle | teoremas | Si es continua y derivable y vale lo mismo en los dos extremos, en algún punto de dentro la derivada es cero.
teorema del valor medio | teoremas | En algún punto de dentro, la tangente es paralela a la recta que une los extremos.
punto de inflexión | curvatura | Donde la curva cambia de cóncava a convexa o al revés. Allí la segunda derivada cambia de signo.
punto crítico; máximo relativo; mínimo relativo | monotonia | Donde la derivada es cero. Es máximo si pasa de crecer a decrecer, y mínimo si es al revés.
primitiva; integral indefinida | tecnicas-integracion | Una función cuya derivada es la que te dan. Hay infinitas: se diferencian en una constante, la C.
integración por partes | tecnicas-integracion | $\int u\,dv=uv-\int v\,du$. Va bien para un polinomio por una exponencial, un seno o un logaritmo.
regla de Barrow; Barrow | definida | La integral entre *a* y *b* es la primitiva en *b* menos la primitiva en *a*.
teorema fundamental del cálculo | definida | La derivada de $\int_a^x f(t)\,dt$ es $f(x)$: integrar y derivar son operaciones contrarias.
probabilidad condicionada | condicionada | La de A sabiendo que ha pasado B: $P(A|B)=\frac{P(A\cap B)}{P(B)}$.
sucesos independientes; sucesos incompatibles | sucesos | Independientes: que pase uno no cambia la probabilidad del otro. Incompatibles: no pueden pasar a la vez.
probabilidad total; teorema de la probabilidad total | bayes | Sumar la probabilidad por todos los caminos que llevan al suceso.
teorema de Bayes; Bayes | bayes | Ir hacia atrás: sabiendo lo que ha pasado, qué probabilidad tiene cada causa. El camino pedido entre la suma de todos.
distribución binomial; binomial | binomial | Cuenta los éxitos en *n* pruebas iguales e independientes con probabilidad *p*. Media $np$.
distribución normal; campana de Gauss | normal | La campana simétrica alrededor de la media. Entre la media y una desviación a cada lado cae el 68 %.
tipificar | normal | Restar la media y dividir entre la desviación, para poder usar la tabla: $Z=\frac{X-\mu}{\sigma}$.
@ cs
media; mediana; moda; media, mediana y moda | muestreo | **Media**: la suma de los datos entre cuántos son. **Mediana**: el que queda en el centro al ordenarlos. **Moda**: el que más se repite. En 1, 2, 2, 3, 7: media 3, mediana 2 y moda 2.
porcentaje; tanto por ciento | proporcion | Una parte de cada cien. El 20 % de 50 es $50\cdot0{,}20=10$; subir un 20 % es multiplicar por 1,20.
varianza | muestreo | Mide cuánto se separan los datos de su media: es la media de los cuadrados de esas distancias. Su raíz cuadrada es la desviación típica.
nivel de significación; nivel de confianza | intervalos | Confianza: el porcentaje de muestras cuyo intervalo acierta, por ejemplo el 95 %. Significación: lo que falta hasta el 100 %, $\alpha=0{,}05$.
región factible; función objetivo; programación lineal | pl | Buscar el máximo o el mínimo de una función (objetivo) en la zona que cumple todas las condiciones (región factible). Está en un vértice o en un lado.
intervalo de confianza | intervalos | Zona, alrededor de lo medido en la muestra, donde se espera que esté el valor real, con una confianza dada.
error máximo admisible; margen de error | tamano | La mitad de la anchura del intervalo: $E=z_{\alpha/2}\frac{\sigma}{\sqrt n}$. Baja si la muestra crece.
distribución de la media muestral; media muestral | media-muestral | La media de una muestra de tamaño *n* sigue una normal con la misma media y desviación $\frac{\sigma}{\sqrt n}$.
muestreo; muestra; población estadística | muestreo | Población: todos. Muestra: la parte que se estudia. Tiene que elegirse al azar para representar al resto.
@ musica
escala musical; escala mayor | contestar-musica | Una serie de notas ordenadas de grave a aguda. La mayor sigue siempre los mismos pasos: tono, tono, semitono, tono, tono, tono, semitono.
compás | edad-media-renacimiento | Cada uno de los trozos iguales en que se reparte el pulso de una música, separados en la partitura por una línea vertical. Los más usados son 2/4, 3/4 y 4/4.
ritmo | contestar-musica | Cómo se reparten en el tiempo los sonidos y los silencios, unos largos y otros cortos.
melodía | polifonia-partitura | Una serie de notas, una detrás de otra, que se oye como una sola línea: lo que tararearías.
armonía | polifonia-partitura | Las notas que suenan a la vez y cómo se siguen unos acordes a otros.
canto gregoriano; gregoriano | edad-media-renacimiento | Canto litúrgico medieval: una sola melodía, en latín, sin instrumentos y con ritmo libre.
polifonía; contrapunto; homofonía; monodia | polifonia-partitura | Monodia: una melodía sola. Polifonía: varias a la vez. Homofonía: todas las voces se mueven juntas.
bajo continuo | barroco-clasicismo | La línea grave del Barroco sobre la que se improvisan los acordes, con clave u órgano y un instrumento grave.
fuga | barroco-clasicismo | Pieza en la que un tema pasa de una voz a otra, como si se persiguieran. Bach es el maestro.
forma sonata; sonata | clasicismo-musical | Exposición de dos temas, desarrollo que los mueve de tono y reexposición en el tono principal.
sinfonía; concierto; cuarteto de cuerda | clasicismo-musical | Sinfonía: para orquesta, casi siempre en cuatro movimientos. Concierto: solista y orquesta. Cuarteto: dos violines, viola y violonchelo.
aria; recitativo; ópera | opera-ballet | En una ópera, el recitativo cuenta la acción casi hablando y el aria se para a sentir.
leitmotiv | opera-nacionalismos | Melodía corta unida a un personaje, un objeto o una idea. La usó Wagner, y hoy el cine.
lied | romanticismo-musical | Canción alemana del Romanticismo para voz y piano sobre un poema. Schubert.
nacionalismo musical | opera-nacionalismos | Usar ritmos y melodías del folclore propio en la música culta: Falla, Albéniz, Grieg, Músorgski.
atonalidad; dodecafonismo; serialismo | siglo-xx-musica | Atonalidad: música sin tono principal. Dodecafonismo: Schönberg ordena las doce notas en una serie y no repite ninguna hasta usarlas todas.
minimalismo musical; música concreta | ruido-repeticion | Minimalismo: repetir un patrón que cambia muy poco (Reich, Glass). Música concreta: hecha con sonidos grabados.
@ movimientos
performance; happening | arte-efimero | Acción de un artista ante el público. En el *happening*, el público también participa y casi todo se improvisa.
instalación | instalacion-videojuego | Obra que ocupa un espacio y se recorre por dentro.
videoarte | nuevos-lenguajes | Arte hecho con vídeo, desde los años sesenta. Nam June Paik es el pionero.
arte urbano; grafiti | arte-urbano | Obras en la calle: firmas, murales, plantillas. Banksy, Blek le Rat.
curaduría; comisario | museos-ferias | Elegir, ordenar y explicar las obras de una exposición.
@ escenicas
cuarta pared | corrientes-siglo-xx | La pared imaginaria entre el escenario y el público. Romperla es hablar directamente al que mira.
distanciamiento; efecto V; teatro épico | corrientes-siglo-xx | La técnica de Brecht: recordar al público que está viendo teatro para que piense en vez de dejarse llevar.
teatro de la crueldad | politico-crueldad | La propuesta de Artaud: un teatro que sacuda los sentidos con gestos, gritos y luz, más que con palabras.
método Stanislavski; Stanislavski | preparar-personaje | Actuar buscando la verdad: circunstancias, objetivo y qué haría yo en su lugar.
`;
