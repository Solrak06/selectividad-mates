/* Los esquemas de Lengua: análisis, ortografía, métrica y comentario. El formato está en la cabecera de js/formulas.js. */
FORMULAS('lengua', String.raw`
## Sintaxis
# funciones | Cómo se reconoce cada función; funciones sintacticas; pruebas para reconocer los complementos; como saber si es complemento directo; complementos del verbo | complementos
|| función | prueba
|| sujeto | concuerda con el verbo: cambia el número y cambian los dos
|| complemento directo | *lo, la, los, las*; en pasiva pasa a sujeto
|| complemento indirecto | *le, les*; siempre con *a*
|| atributo | con *ser, estar, parecer*; *lo*
|| predicativo | concuerda con el sujeto o el directo, y el verbo no es copulativo
|| de régimen | preposición que pide el verbo; *de ello, en eso*
|| agente | *por* en una pasiva; en activa es el sujeto
|| circunstancial | *así, allí, entonces*; se puede quitar
# atributo-predicativo | Atributo o predicativo; diferencia entre atributo y predicativo; prueba del lo | complementos
| *Es **feliz*** → *Lo es*: **atributo**
| *Vive **feliz*** → *Lo vive*, no: **predicativo**, concuerda y dice cómo está mientras vive
# coordinadas | Tipos de coordinadas; oraciones coordinadas; coordinacion; copulativas disyuntivas adversativas | compuesta
|| tipo | qué dice | nexos
|| copulativa | suma | *y, e, ni*
|| disyuntiva | elige | *o, u, o bien*
|| adversativa | se opone | *pero, sino, sin embargo*
|| distributiva | alterna | *ya… ya, bien… bien*
|| explicativa | aclara | *es decir, o sea*
# subordinadas | Tipos de subordinadas; oraciones subordinadas; sustantivas adjetivas y adverbiales; como distinguir las subordinadas | compuesta
|| tipo | se cambia por | nexos
|| sustantiva | *eso* | *que, si, quién, qué,* infinitivo
|| de relativo | un adjetivo | *que, quien, donde, cuyo, el cual*
|| adverbial | *así, entonces, por eso* | *cuando, como, porque, si, aunque, para que*
> *Me gusta **que vengas*** → *Me gusta **eso***: sustantiva de sujeto.
# adverbiales | Subordinadas adverbiales; clases de adverbiales; causales finales concesivas consecutivas condicionales | compuesta
|| clase | nexo de muestra
|| de tiempo | *cuando, mientras, en cuanto*
|| de lugar | *donde*
|| de modo | *como, según*
|| causal | *porque, ya que, puesto que*
|| final | *para que, a fin de que*
|| condicional | *si, siempre que, a menos que*
|| concesiva | *aunque, a pesar de que*
|| consecutiva | *tan… que, así que, luego*
|| comparativa | *más… que, tan… como*
# que | Valores de que; que conjuncion o relativo; diferencia entre que relativo y conjuncion; tipos de que | relativas
| **relativo**: se cambia por *el cual* y tiene un antecedente · *El libro **que** leo*
| **conjunción**: no tiene antecedente y todo se cambia por *eso* · *Quiero **que** vengas*
| también: *más… **que***, comparativo · *tan… **que***, consecutivo · ***qué***, interrogativo o exclamativo
# se | Valores de se; tipos de se; clases de se; se reflexivo reciproco pasiva refleja impersonal | complementos
|| valor | prueba | ejemplo
|| por *le* | va con *lo, la* | ***Se** lo di*
|| reflexivo | *a sí mismo* | *Ana **se** lava*
|| recíproco | *el uno al otro* | *Ana y Leo **se** escriben*
|| pronominal | el verbo lo lleva siempre | ***se** arrepiente*
|| dativo de interés | se puede quitar | ***Se** comió el pan*
|| pasiva refleja | hay sujeto que concuerda | ***Se** venden pisos*
|| impersonal | no hay sujeto; verbo en singular | ***Se** vive bien aquí*
# perifrasis | Perífrasis verbales; perifrasis verbal; tipos de perifrasis; perifrasis modales y aspectuales | sintaxis
|| clase | ejemplos
|| obligación | *tener que, haber de, deber* + infinitivo
|| duda | *deber de, venir a* + infinitivo
|| va a empezar | *ir a, estar a punto de* + infinitivo
|| empieza | *empezar a, ponerse a, echarse a* + infinitivo
|| sigue | *estar, seguir, llevar* + gerundio
|| acaba | *acabar de, dejar de* + infinitivo; *tener* + participio
|| se repite | *volver a, soler* + infinitivo
> El segundo verbo no se cambia por *eso*: *Tengo que salir*, no «tengo eso».
## Palabras
# formacion | Formación de palabras; derivacion composicion parasintesis; como se forma una palabra; procedimientos de formacion de palabras | formar-palabras
|| procedimiento | cómo | ejemplo
|| derivación | raíz + prefijo o sufijo | ***des**hacer, libr**ero***
|| composición | dos raíces | ***saca**corchos*
|| parasíntesis | prefijo + raíz + sufijo a la vez | ***en**trist**ecer***
|| parasíntesis con composición | dos raíces + sufijo | ***quince**añ**ero***
|| siglas y acrónimos | iniciales o trozos | *ONU, informática*
|| acortamiento | se recorta | *foto, bici*
> Es parasíntesis si al quitar solo el prefijo o solo el sufijo no queda una palabra: ni *entriste* ni *tristecer*.
# clases | Clases de palabras; categorias gramaticales; categoria gramatical de una palabra | morfologia
|| clase | cómo se reconoce
|| sustantivo | admite *el, la, un*
|| adjetivo | acompaña al nombre y concuerda; admite *muy*
|| verbo | se conjuga
|| adverbio | no cambia; va con un verbo, un adjetivo u otro adverbio
|| determinante | va delante del nombre y concuerda
|| pronombre | va en lugar del nombre
|| preposición | enlaza un complemento con su núcleo
|| conjunción | une palabras u oraciones
# semantica | Relaciones de significado; sinonimia antonimia polisemia; relaciones semanticas; homonimia hiperonimia | lexico
|| relación | qué es | ejemplo
|| sinonimia | casi el mismo significado | *empezar, comenzar*
|| antonimia | lo contrario | *frío, caliente*
|| polisemia | una palabra, varios sentidos | *hoja*
|| homonimia | dos palabras con la misma forma | *vino*, bebida y verbo
|| hiperonimia | una incluye a otras | *flor* sobre *rosa*
|| metonimia | la parte, la causa o el sitio por la cosa | *un Picasso*
# origen | Origen de las palabras; patrimoniales cultismos y prestamos; cultismo; doblete | origen-palabras
|| tipo | qué es | ejemplo
|| patrimonial | cambió con el uso | *hijo*
|| cultismo | entró tarde y casi igual | *filial*
|| doblete | las dos, de la misma palabra | *delgado, delicado*
|| préstamo | viene de otra lengua | *almohada, chalé, fútbol*
## Escribir bien
# tildes | Reglas de acentuación; reglas de las tildes; cuando se pone tilde; agudas llanas esdrujulas | tildes
|| palabra | lleva tilde si acaba en
|| aguda | vocal, *n* o *s*
|| llana | otra consonante, o *s* tras consonante: *bíceps*
|| esdrújula y sobresdrújula | siempre
> Hiato de vocal cerrada tónica con abierta, siempre: *país, río*. Los adverbios en *-mente*, si la llevaba el adjetivo.
# diacritica | Tilde diacrítica; monosilabos con tilde; mas tu el si te de se mi | tildes
| *él* / *el* · *tú* / *tu* · *mí* / *mi* · *sí* / *si* · *té* / *te* · *dé* / *de* · *sé* / *se* · *más* / *mas*
| *qué, quién, cómo, cuándo, dónde, cuánto, cuál*, si preguntan o exclaman, también dentro de otra frase
> *Solo*, *guion* y *este* van sin tilde. En *solo* y los demostrativos solo se admite si puede haber confusión.
# porque | Por qué, porque, porqué y por que; diferencia entre porque y por que; porque y por que | errores-frecuentes
|| forma | cuándo | ejemplo
|| ***por qué*** | pregunta | *¿**Por qué** vienes?*
|| ***porque*** | causa | *Vengo **porque** quiero.*
|| ***porqué*** | nombre: el motivo | *el **porqué** de todo*
|| ***por que*** | por el cual | *la razón **por que** vino*
# sino | Sino y si no; haber y a ver; hay ahi y ay; errores frecuentes de ortografia; haya halla | errores-frecuentes
| *No es rojo, **sino** azul.* · ***Si no** vienes, me voy.*
| ***haber***, verbo · ***a ver***, vamos a ver · ***hay***, existe · ***ahí***, lugar · ***ay***, queja
| ***haya***, de haber · ***halla***, encuentra · ***allá***, lugar
# concordancia | Errores de concordancia y régimen; queismo dequeismo; dequeismo; leismo laismo; haber impersonal | gramaticalidad
|| error | mal | bien
|| dequeísmo | *Pienso **de que*** | *Pienso **que***
|| queísmo | *Me alegro **que*** | *Me alegro **de que***
|| laísmo | ***La** dije que no* | ***Le** dije que no*
|| *haber* impersonal | ***Habían** muchos* | ***Había** muchos*
|| concordancia | *La gente **vinieron*** | *La gente **vino***
> Para el *de*: pregunta con *qué*. *¿**De** qué me alegro?*
# coma | Usos de la coma; cuando se pone coma; reglas de la coma; signos de puntuacion | norma-puntuacion
| **sí**: enumeraciones, incisos, vocativos, tras una subordinada larga que va delante, conectores (*sin embargo, …*)
| **nunca**: entre sujeto y verbo, ni entre verbo y complemento
> Punto y coma: entre partes que ya llevan comas. Dos puntos: anuncian lo que sigue.
## Métrica y figuras
# silabas | Medir un verso; computo silabico; contar silabas; sinalefa; como se mide un verso; metrica | generacion-27
| sílabas + 1 si acaba en **aguda** · igual si acaba en **llana** · − 1 si acaba en **esdrújula**
| **sinalefa**: vocal final con vocal inicial cuentan una sola
> Hasta ocho sílabas, arte menor y letras minúsculas en el esquema; de nueve en adelante, arte mayor y mayúsculas.
# rima | Tipos de rima; rima asonante y consonante; rima | generacion-27
| **consonante**: iguales vocales y consonantes desde la última tónica · *vent**ana**, mañ**ana***
| **asonante**: solo las vocales · *c**a**s**a**, m**a**nch**a***
| **verso blanco**: medida sin rima · **verso libre**: ni medida ni rima
# estrofas | Estrofas; tipos de estrofas; soneto; romance; lira; silva; decima; esquema del soneto | generacion-27
|| estrofa | esquema
|| soneto | 14 versos de 11: ABBA ABBA CDC DCD
|| romance | versos de 8, rima asonante en los pares: – a – a
|| terceto encadenado | ABA BCB CDC
|| cuarteto y serventesio | ABBA y ABAB, de 11
|| redondilla y cuarteta | abba y abab, de 8
|| copla | – a – a, cuatro versos
|| lira | aBabB, de 7 y 11
|| décima | abbaaccddc, de 8
|| octava real | ABABABCC, de 11
|| silva | 7 y 11, rima a gusto del poeta
# figuras | Recursos literarios; figuras retoricas; figuras literarias; metafora anafora hiperbaton | machado-valle
|| figura | qué hace
|| metáfora | una cosa por otra que se le parece: *tus perlas*
|| símil | compara con *como*
|| personificación | lo que no es humano actúa como persona
|| símbolo | un objeto que vale por una idea
|| antítesis | ideas opuestas
|| paradoja | se contradice y dice algo verdadero
|| hipérbole | exagera
|| anáfora | repite al principio
|| paralelismo | repite la construcción
|| hipérbaton | cambia el orden
|| encabalgamiento | la frase sigue en el verso siguiente
|| aliteración | repite un sonido
## Comentario de texto
# comentario | Pasos del comentario de texto; comentario de texto; como hacer un comentario de texto; estructura del comentario | comentario-texto
| **Tema**: una frase, con un nombre abstracto. No cuentes: di de qué va.
| **Resumen**: lo esencial con tus palabras, sin ejemplos ni opinión.
| **Estructura**: qué hace cada parte y dónde está la tesis.
| **Opinión**: tu tesis, dos argumentos con ejemplo y un cierre.
# tesis | Dónde está la tesis; estructura del texto argumentativo; estructura inductiva y deductiva; analizante sintetizante; tesis | estructura-argumentos
|| estructura | la tesis está
|| deductiva o analizante | al principio
|| inductiva o sintetizante | al final
|| encuadrada | al principio y al final
|| paralela | repartida: varias ideas del mismo peso
# argumentos | Tipos de argumentos; clases de argumentos; argumento de autoridad; argumentos | estructura-argumentos
|| tipo | se apoya en
|| de autoridad | un experto
|| de datos | cifras y estudios
|| de ejemplo | un caso
|| de causa | por qué ocurre algo
|| de analogía | algo parecido
|| de experiencia | lo que uno ha vivido
|| de lo que piensa la mayoría | *todo el mundo sabe*
# cohesion | Mecanismos de cohesión; cohesion textual; anafora catafora elipsis; propiedades del texto | cohesion
|| mecanismo | qué hace
|| repetición | la misma palabra o una de su familia
|| sinónimos e hiperónimos | dicen lo mismo con otra palabra
|| campo semántico | palabras del mismo tema
|| anáfora | un pronombre que señala atrás
|| catáfora | un pronombre que señala adelante
|| elipsis | se calla lo que ya se sabe
|| conectores | dicen cómo se unen las ideas
# conectores | Conectores textuales; marcadores del discurso; conectores; tipos de conectores | conectores
|| para | conectores
|| ordenar | *en primer lugar, por último*
|| añadir | *además, asimismo, incluso*
|| oponer | *sin embargo, no obstante, en cambio*
|| causa | *ya que, puesto que, debido a que*
|| consecuencia | *por tanto, así pues, en consecuencia*
|| ejemplo | *por ejemplo, en concreto*
|| aclarar | *es decir, o sea*
|| cerrar | *en definitiva, en resumen*
# modalizacion | Marcas de subjetividad; modalizacion; rasgos de subjetividad; subjetividad en un texto; objetividad | texto-argumentativo
| **subjetivo**: primera persona, adjetivos que valoran, *quizá, sin duda, por suerte*, exclamaciones, ironía, preguntas retóricas
| **objetivo**: tercera persona, impersonales con *se*, datos, presente, léxico preciso
# funciones-lenguaje | Funciones del lenguaje; funcion referencial expresiva apelativa poetica; funciones de la lengua | generos-discursivos
|| función | se centra en | señal
|| referencial | la realidad | datos, tercera persona
|| expresiva | quien habla | *yo*, exclamaciones
|| apelativa | quien escucha | imperativos, preguntas
|| fática | el canal | *¿me oyes?*
|| metalingüística | la lengua | definiciones
|| poética | la forma del mensaje | recursos literarios
`);
