/* Empresa, Historia, Filosofía y Lengua: lo que se pregunta y faltaba en el temario. La lista sale de contar las preguntas de Madrid. */
TEMARIO_DE('empresa', String.raw`
# direccion-organizacion | Dirigir y organizar una empresa | Preguntas que se repiten
idea: Dirigir es decidir a dónde se va, repartir el trabajo, conseguir que la gente lo haga y comprobar si se ha llegado.
## Cuatro tareas que dan vueltas
% ciclo [map] Planificar: qué queremos > [network] Organizar: quién hace qué > [users] Gestionar: que ocurra > [clipboard-check] Controlar: ¿ha salido? | dirección
- **Planificar**: fijar objetivos y cómo lograrlos. ^0
- **Organizar**: repartir tareas, medios y responsabilidad. ^1
- **Gestionar** o dirigir: que las personas lo lleven a cabo. ^2
- **Controlar**: comparar lo previsto con lo real y corregir. Y vuelta a empezar. ^3
## Planificar, paso a paso
% cadena [search] Dónde estamos > [flag] Objetivos > [split] Alternativas > [scale] Compararlas > [check] Elegir una > [clipboard-check] Seguirla
- Una panadería quiere abrir un segundo local. ^0
- **Objetivo**: concreto y con fecha. «Vender un 20 % más en un año.» ^1
- **Alternativas**: local en el centro, reparto o franquicia. ^2
- Se **evalúan** en coste y riesgo, se **elige** y se hace un **seguimiento**. ^5
## Líneas de mando
% arbol Dirección > Producción: taller A, taller B ; Ventas: tienda, web
- **Modelo lineal**: cada persona tiene un solo jefe. Claro y rápido, pero todo depende de quien manda. ^1
- **Lineal y *staff***: además, hay especialistas que **aconsejan** y no mandan, como un gabinete jurídico. ^2
- **Funcional**: mandan los especialistas; alguien puede tener dos jefes. ^2
- **Matricial**: se cruza el departamento con el proyecto. ^2
## Mandar o preguntar
% compara col filas: Quién decide ; La información ; Va bien si | [megaphone] Autoritario: solo quien manda ; baja en forma de órdenes ; hay una urgencia | [messages-square] Participativo: se escucha al equipo ; sube y baja ; hacen falta ideas | [bird] Liberal: cada cual ; casi sin control ; el equipo es muy experto
- **Autoritario**: rápido, pero desmotiva. ^0
- **Participativo** o democrático: más lento, y la gente se implica. ^1
- **Liberal** o *laissez-faire*: mucha libertad y riesgo de descontrol. ^2
- Encaja con McGregor: quien cree en la **teoría X** manda; quien cree en la **Y**, confía. ^2
## Por dónde viaja un mensaje
% dib 100 56 | caja 50 9.5 20 11 azul & t 50 9.5 dirección | caja 23 43.5 22 11 verde & t 23 43.5 taller & caja 77 43.5 22 11 verde & t 77 43.5 ventas | flecha 42 17 26 36 rojo & t 16 22 descendente | flecha 74 36 58 17 ambar & t 84 22 ascendente | flecha 36 43.5 64 43.5 lila & t 50 52 horizontal
- **Descendente**: de arriba abajo. Órdenes e información. ^2
- **Ascendente**: de abajo arriba. Quejas, ideas y resultados. ^3
- **Horizontal**: entre personas del mismo nivel. ^4
## Lo que no sale en el organigrama
% compara col filas: Cómo nace ; Quién la dirige | [network] Formal: la diseña la empresa ; quien tiene el cargo | [coffee] Informal: surge sola, tomando café ; quien tiene influencia
- **Organigrama**: el dibujo de la organización **formal**. Enseña departamentos, niveles y quién depende de quién. ^0
- Si no se actualiza, nadie sabe a quién acudir. ^0
- **Organización informal**: amistades y grupos que nadie ha planeado. Puede animar mucho o extender un rumor. ^1
parejas: ¿Qué función es? | fijar un objetivo de ventas = planificar ; repartir tareas = organizar ; motivar al equipo = gestionar ; comparar ventas con lo previsto = controlar
! Decir que el *staff* manda. Asesora: la decisión la toma quien tiene la línea de mando.
> Definir una función, enumerar sus fases o dar dos diferencias entre estilos de dirección.
? ¿Cuáles son las cuatro funciones de la dirección? :: Planificar, organizar, gestionar y controlar.
? ¿En qué consiste la función de planificación? :: En fijar objetivos y elegir cómo alcanzarlos: analizar la situación, plantear alternativas, compararlas, elegir y hacer seguimiento.
? ¿Qué es el control en una empresa? :: Comparar los resultados con los objetivos y corregir las desviaciones.
? ¿Qué es un modelo organizativo lineal? :: Aquel en el que cada persona recibe órdenes de un solo superior.
? ¿Qué hace el *staff* en una organización? :: Asesorar a quienes mandan, sin dar órdenes.
? ¿Qué diferencia un estilo autoritario de uno participativo? :: En el autoritario decide solo quien dirige y manda por órdenes; en el participativo se consulta al equipo y la información va en los dos sentidos.
? ¿Qué es la comunicación ascendente? :: La que va de los trabajadores a la dirección, como sugerencias o informes.
? ¿Qué es un organigrama? :: La representación gráfica de la estructura formal de una empresa: departamentos, niveles y dependencias.
? ¿Qué es la organización informal? :: La red de relaciones personales que surge sola entre quienes trabajan juntos.
guia: Una jefa fija los turnos sin preguntar y el equipo protesta.
ver: compara filas: Quién decide ; La información | [megaphone] Ahora: solo ella ; baja | [messages-square] Después: con el equipo ; sube y baja ^1
paso: ¿Qué estilo usa? | autoritario => Decide sola. | participativo => No ha preguntado. | liberal => Sí controla.
paso: ¿Qué comunicación falta? | la ascendente => Nadie puede proponer nada. | la descendente => Ya da órdenes. | la externa => Es con clientes.
paso: ¿Qué ganaría cambiando? | compromiso => La gente cumple mejor lo que ha ayudado a decidir. | rapidez => Será más lento. | menos sueldos => No depende de eso.
fin: Estilo, consecuencia y propuesta: así se razona un caso.
* ¿Qué función cumple quien reparte las tareas de un proyecto? | organizar => Dice quién hace qué. | planificar => Es fijar el objetivo. | controlar => Es comprobar al final.
* Una abogada aconseja a la directora, pero no da órdenes a nadie. ¿Qué es? | *staff* => Asesora sin mandar. | línea de mando => Tendría gente a su cargo. | organización informal => Su puesto es oficial.
* Un incendio obliga a decidir en segundos. ¿Qué estilo conviene? | autoritario => No hay tiempo de votar. | participativo => Es más lento. | liberal => Deja a cada cual a su aire.

# crecer-investigar | Crecer e investigar el mercado | Preguntas que se repiten
idea: Una empresa crece por dentro o comprando fuera, y antes de moverse pregunta.
## Construir o comprar
% dib 100 56 | caja 15 40 14 12 azul & t 15 51 hoy | caja 33 36 14 20 azul & caja 33 22 14 8 verde & t 33 51 por dentro | caja 67 40 14 12 azul & caja 84 37 16 18 rojo & t 76 51 por fuera & flecha 74 22 70 32 tinta
- **Crecimiento interno**: con sus propios medios. Abre tiendas, compra máquinas, contrata. Lento y controlado. ^1
- **Crecimiento externo**: se une a otra empresa o la compra. Rápido, pero más arriesgado. ^2
- Lidl abriendo supermercados crece por **dentro**. Un banco que absorbe a otro crece por **fuera**. ^2
## Más de lo mismo o algo nuevo
% cuadro Mercado actual ; Mercado nuevo / Producto actual ; Producto nuevo | Penetrar => vender más | Desarrollar producto => otra receta | Desarrollar mercado => otro país | Diversificar => otro negocio
- **Expansión** o especialización: seguir en lo que sabes hacer. Son las tres primeras. ^3
- **Diversificación**: producto y mercado nuevos a la vez. ^4
- **Relacionada**: tiene algo que ver. Una marca de zapatos que hace bolsos. ^4
- **No relacionada** o heterogénea: nada que ver. Una marca de zapatos que abre hoteles. ^4
## Arriba y abajo de la cadena
% cadena [sprout] La viña > [factory] La bodega => tú estás aquí > [truck] La distribución > [store] La tienda
- **Integración vertical**: hacer tú lo que hacía otra empresa de la cadena. ^0
- **Hacia atrás**: la bodega compra la viña. Se asegura la uva. ^1
- **Integración horizontal**: unirse a otra bodega, que hace lo mismo. ^1
- **Hacia delante**: abre su propia tienda. Se queda con el margen. ^3
## Muchas banderas
% atlas mundo | z azul España & p madrid la sede | z ambar México, Brasil, China, India, Marruecos :: Filiales que producen o venden allí
- **Multinacional**: empresa con sede en un país y filiales en otros. ^1
- **Ventajas**: tamaño, costes más bajos y más clientes. ^2
- **Críticas**: impuestos, condiciones de trabajo y daño ambiental. De ahí sale la **responsabilidad social corporativa**. ^2
- **Franquicia**: otra persona paga por abrir un local con tu marca y tu método. Creces sin poner tú el dinero. ^2
## Investigar antes de gastar
% cadena [help-circle] Qué quiero saber > [map] Plan => cómo y a quién > [search] Recoger datos > [chart-column] Analizarlos > [file-text] Conclusiones => y decidir
- **Investigación de mercados**: recoger y analizar datos sobre clientes, competencia y entorno. ^0
- Primero, el **problema**. «¿Pagaría alguien por esto?» ^0
- Después, el plan, los datos, el análisis y el **informe**. ^4
## Datos de otros o datos tuyos
% compara col filas: Quién los recogió ; Coste ; Ejemplos | [library] Secundarias: otra persona, antes ; bajo ; INE, informes, tus ventas | [mic] Primarias: tú, para esto ; alto ; encuesta, entrevista, observación
- Se empieza por las **secundarias**: ya existen y son baratas. ^0
- Si no contestan tu pregunta, vas a las **primarias**. ^1
- **Encuesta**: muchas personas, preguntas cerradas. **Entrevista**: pocas, y a fondo. **Observación**: mirar sin preguntar. ^1
## Del taller a tus manos
% compara col filas: Camino ; A favor ; En contra | [mouse-pointer-click] Directo: fábrica y cliente ; margen entero ; hay que repartir | [store] Corto: fábrica, tienda y cliente ; lo puedes tocar ; la tienda cobra | [truck] Largo: además, un mayorista ; llega a todas partes ; precio más alto
- **Canal de distribución**: el camino del producto hasta quien lo compra. ^0
- **Vender por internet** es un canal directo: abierto a todas horas y sin alquiler de tienda. A cambio hay envíos, devoluciones y más competencia. ^0
- Cada intermediario acerca el producto y suma su parte al precio. ^2
## ¿Lo fabrico o lo encargo?
% tabla Opción ; 1 000 cajas ; 2 000 cajas ; 3 000 cajas / Encargarlas a 8 € ; 8 000 € ; 16 000 € ; 24 000 € / Fabricarlas ; 11 000 € ; 16 000 € ; 21 000 € | col 1 | col 2 | col 3
- **Externalizar**: encargar a otra empresa algo que podrías hacer tú. ^0
- Con **pocas** cajas sale mejor encargarlas: te ahorras el coste fijo. ^1
- Fabricar cuesta 6 000 € fijos y 5 € por caja. En 2 000 da igual. Se calcula igualando: 8q = 6 000 + 5q. ^2
- Con **muchas**, conviene fabricar. Mira también la calidad y el plazo. ^3
clasifica: ¿Qué fuente es? | Primaria: una encuesta propia, una entrevista a clientes, observar una tienda ; Secundaria: datos del INE, un informe del sector, un artículo de prensa
clasifica: ¿Cómo crece? | Por dentro: abrir otra tienda, comprar más máquinas ; Por fuera: absorber a un rival, fusionarse con otra empresa
! Confundir primaria con «importante». Primaria es la que recoges tú para esa investigación.
> Definir crecimiento interno y externo y decir cuál sigue la empresa del caso.
? ¿Qué es el crecimiento interno de una empresa? :: El que hace con sus propias inversiones: más locales, máquinas o personal.
? ¿Qué es el crecimiento externo de una empresa? :: El que logra uniéndose a otras o comprándolas: fusión, absorción o participación.
? ¿Qué es una estrategia de expansión? :: Crecer en la actividad que ya se tiene: vender más, llegar a otro mercado o sacar un producto parecido.
? ¿Qué es la diversificación no relacionada? :: Entrar en un negocio sin relación con el actual, para repartir el riesgo.
? ¿Qué es la integración vertical? :: Asumir una actividad anterior o posterior de la propia cadena, como la de un proveedor o un distribuidor.
? ¿Qué es la integración horizontal? :: Unirse a una empresa que hace lo mismo, para ganar tamaño.
? ¿Qué es una empresa multinacional? :: La que tiene la sede en un país y filiales que producen o venden en otros.
? ¿Qué ventaja tiene crecer con franquicias? :: Se abre en muchos sitios con poca inversión propia, porque el local lo paga quien se asocia.
? ¿Cuáles son las fases de una investigación de mercados? :: Definir el problema, diseñar el plan, recoger datos, analizarlos y presentar conclusiones.
? ¿Qué son las fuentes primarias en una investigación de mercados? :: Datos que la empresa recoge para ese estudio, con encuestas, entrevistas u observación.
? ¿Qué son las fuentes secundarias en una investigación de mercados? :: Datos que ya existían, como los del INE, informes o ventas anteriores.
? ¿Qué es un canal de distribución? :: El camino que sigue un producto desde quien lo fabrica hasta quien lo consume, con o sin intermediarios.
? ¿Qué ventaja y qué inconveniente tiene vender por internet? :: Se vende a todas horas sin tienda física, pero hay que organizar envíos y devoluciones.
? ¿Qué es externalizar? :: Encargar a otra empresa una tarea o una pieza que se podría hacer dentro.
guia: Una cervecera compra los campos de cebada.
ver: cadena [wheat] La cebada > [factory] La cervecera > [beer] El bar ^1
paso: ¿Qué hacía antes con la cebada? | comprarla fuera => Un proveedor va antes en la cadena. | venderla a bares => Es quien la usa. | tirarla => La necesita para la cerveza.
paso: ¿Qué estrategia es? | integración vertical => Asume otra fase de la cadena. | integración horizontal => Sería comprar otra cervecera. | diversificación heterogénea => Tiene mucha relación.
paso: ¿Hacia dónde va? | hacia atrás => Hacia el proveedor. | hacia delante => Sería abrir un bar. | hacia los lados => Sería otra cervecera.
fin: Integración vertical hacia atrás: controla la materia prima.
* Una cadena de gimnasios compra a otra con 40 locales. ¿Qué crecimiento es? | externo => Los locales ya existían. | interno => Los abriría ella. | negativo => Está creciendo.
* ¿Qué miras primero para saber cuántas personas mayores viven en tu barrio? | datos del INE => Ya existen y son gratis. | una encuesta propia => Cara para algo que ya se sabe. | un grupo de discusión => Sirve para opiniones.
* Un fabricante de relojes abre una cadena de hoteles. ¿Qué estrategia es? | diversificación no relacionada => Otro negocio y otro mercado. | penetración de mercado => Sería vender más relojes. | integración vertical => El hotel no está en su cadena.

# almacen-maduracion | El almacén, el tiempo y los intereses | Preguntas que se repiten
idea: El dinero también se queda parado: en cajas, en facturas sin cobrar y en intereses.
## Dos cajas iguales, dos precios
% dib 100 56 | caja 19 19 22 14 azul & t 19 19 100 a 2 € & t 19 33 enero | caja 51 19 22 14 verde & t 51 19 100 a 3 € & t 51 33 marzo | fig 84 22 24 rojo persona & flecha 66 20 76 20 tinta & t 84 42 vende 150 & t 50 52 ¿cuánto te han costado?
- Compras 100 unidades a 2 € y otras 100 a 3 €. ^1
- Vendes 150. ¿Qué coste les pones? ^2
- Hay dos maneras admitidas de calcularlo: **FIFO** y **PMP**. ^2
## FIFO: sale lo que entró antes
% tabla Qué ; Unidades ; Precio ; Total / Del primer lote ; 100 ; 2 € ; 200 € / Del segundo lote ; 50 ; 3 € ; 150 € / Coste de lo vendido ; 150 ; mezcla ; 350 € / Queda en el almacén ; 50 ; 3 € ; 150 € | fila 1 | fila 2 | fila 3 | fila 4
- ***First in, first out***: lo primero que entra es lo primero que sale. ^0
- Agotas el lote barato. ^1
- Las 50 que faltan salen del segundo. ^2
- Lo vendido te ha costado **350 €**. ^3
- En el almacén quedan 50 unidades a 3 €: **150 €**. ^4
## PMP: todo al precio medio
% cascada € | Primer lote 200 | Segundo lote 300 | =Total de 200 unidades
- **Precio medio ponderado**: coste total entre unidades. ^0
- 200 + 300 = 500 €. Entre 200 unidades: **2,5 €** cada una. ^2
- Lo vendido: 150 × 2,5 = **375 €**. Lo que queda: 50 × 2,5 = **125 €**. ^3
num: Compras 10 a 4 € y 30 a 6 €. ¿Cuál es el precio medio ponderado? | 5,5 | € => (40 + 180) : 40 = 5,5.
## Cuánto tarda en volver tu dinero
% cadena [box] En el almacén => 20 días > [factory] Fabricando => 5 días > [store] Hasta venderse => 15 días > [hand-coins] Hasta cobrar => 30 días
- **Periodo medio de maduración económico**: días desde que compras hasta que cobras. ^0
- Suma las cuatro etapas: 20 + 5 + 15 + 30 = **70 días**. ^3
- Cuanto más corto, menos dinero necesitas tener parado. ^3
## Y si pagas más tarde
% dib 100 56 | caja 50 17 88 10 azul & t 50 17 70 días hasta cobrar | caja 31 35 50 10 verde & t 31 35 40 días sin pagar | caja 75 35 38 10 rojo & t 75 35 30 días & t 75 50 los pones tú
- Tus proveedores te dejan pagar a los 40 días. ^1
- **Periodo financiero** = económico − días que tardas en pagar: 70 − 40 = **30 días**. ^2
- Esos 30 días los tienes que financiar tú, con dinero propio o un préstamo. ^2
num: Compras, vendes y cobras en 60 días, y pagas a los 45. ¿Cuántos días financias tú? | 15 | días => 60 − 45 = 15.
## Del ingreso al resultado del ejercicio
% cascada € | Ingresos 100000 | -Gastos de explotación 70000 | =BAII | -Intereses 10000 | =BAI | -Impuestos 5000 | =Beneficio neto
- **BAII**: lo que gana el negocio, sin contar cómo se financia. ^3
- **BAI**: después de pagar los **intereses**. ^5
- **Resultado del ejercicio** o beneficio neto: después del **impuesto de sociedades** (aquí, el 25 %). ^7
## ¿Y si suben los intereses?
% compara col filas: Fórmula ; ¿Cuentan los intereses? ; Si suben | [building-2] Rentabilidad económica: BAII entre activo ; no ; igual | [user] Rentabilidad financiera: beneficio neto entre patrimonio neto ; sí ; baja
- La **económica** usa el BAII, que es de **antes** de los intereses: no cambia. ^0
- La **financiera** usa el beneficio neto, que es de **después**: baja. ^1
- Es una pregunta de examen muy repetida, y se contesta mirando la fórmula. ^1
parejas: ¿Qué mide? | FIFO = coste según el orden de entrada ; PMP = coste medio de las compras ; periodo económico = días hasta cobrar ; periodo financiero = días que financias tú
! Restar los intereses antes del BAII. Las iniciales lo dicen: beneficio **antes** de **intereses** e **impuestos**.
> Calcular existencias por FIFO y PMP, el periodo medio de maduración o el resultado del ejercicio, e interpretarlo.
? ¿Qué significa FIFO en la valoración de existencias? :: Que lo primero que entra en el almacén es lo primero que se da por vendido.
? ¿Cómo se calcula el precio medio ponderado de unas existencias? :: Se divide el coste total de las unidades compradas entre el número de unidades.
? ¿Qué es el periodo medio de maduración económico? :: Los días que pasan desde que se compran los materiales hasta que se cobra la venta.
? ¿Qué es el periodo medio de maduración financiero? :: Los días del ciclo que la empresa debe financiar: el económico menos lo que tarda en pagar a proveedores.
? ¿Qué es el BAII? :: El beneficio antes de intereses e impuestos: ingresos menos gastos de explotación.
? ¿Cómo se obtiene el resultado del ejercicio? :: Ingresos menos gastos de explotación, menos intereses, menos impuesto de sociedades.
? ¿Cómo afecta una subida de intereses a la rentabilidad económica? :: No le afecta, porque se calcula con el beneficio de antes de intereses.
? ¿Cómo afecta una subida de intereses a la rentabilidad financiera? :: La reduce, porque baja el beneficio neto.
guia: Con precios que suben, ¿con FIFO o con PMP sale más beneficio?
ver: tabla Qué ; FIFO ; PMP / Coste de lo vendido ; 350 € ; 375 € / Queda en el almacén ; 150 € ; 125 € | fila 1 ^1
paso: ¿Con cuál cuesta menos lo vendido? | con FIFO => Usa primero lo barato. | con PMP => Mezcla con lo caro. | con las dos => Hay 25 € de diferencia.
paso num: Si vendes por 600 €, ¿qué margen da FIFO? | 250 | € => 600 − 350.
paso num: ¿Y con PMP? | 225 | € => 600 − 375.
fin: Con precios al alza, FIFO da más beneficio, y también más impuestos.
* Una tienda cobra al contado y paga a 60 días. ¿Cómo es su maduración financiera? | muy corta o negativa => La financian sus proveedores. | muy larga y costosa => Sería si cobrara tarde. | igual que la económica => Lo sería si pagara al contado.
* ¿Qué beneficio usas para la rentabilidad económica? | el BAII => Antes de intereses. | el BAI => Ya descuenta intereses. | el neto => Es para la financiera.
* El almacén se vende en 10 días en vez de 20. ¿Qué pasa con la maduración económica? | baja 10 días => El dinero vuelve antes. | sube 10 días => Sería al revés. | sube 20 días => El almacén tarda menos, no más.
`);

TEMARIO_DE('historia', String.raw`
# tres-culturas-navarra | El legado judío, Navarra y los Pactos de Familia | Epígrafes sueltos que caen
idea: Tres asuntos cortos que se quedan fuera de los grandes temas y salen en las preguntas breves.
## Sefarad: mil años de convivencia difícil
% tiempo 300 [users] ya hay comunidades judías ; 711 [star] ayudan y prosperan en al-Ándalus ; 1391 [flame] asaltos a las juderías ; 1492 [door-open] expulsión
- **Sefarad** es el nombre judío de la península. ^0
- En al-Ándalus y en los reinos cristianos fueron médicos, traductores, artesanos y prestamistas. ^1
- La peste y la crisis buscaron culpables. En **1391**, miles de muertos y de conversiones forzadas. ^2
- En **1492**, los Reyes Católicos ordenaron: bautismo o exilio. ^3
## Lo que dejaron
% red [star] Legado judío | [book-open] traducciones en Toledo ; [brain] Maimónides ; [map-pin] juderías y sinagogas ; [languages] el ladino
- **Escuela de Traductores de Toledo**: del árabe al latín y al castellano, con sabios judíos, musulmanes y cristianos. ^1
- **Maimónides** (Córdoba, siglo XII): filósofo y médico. ^2
- **Juderías**: barrios propios, también llamados **aljamas** por su comunidad. Sinagogas como la del Tránsito, en Toledo. ^3
- Los **sefardíes** se llevaron el castellano del XV. Todavía se habla: es el **ladino**. ^4
## Quién era quién
% compara col filas: Religión ; Vive en | [star] Judío: judaísmo ; al-Ándalus o reinos cristianos | [refresh-cw] Judeoconverso: bautizado ; vigilado por la Inquisición | [plane] Sefardí: judaísmo ; expulsado, por el Mediterráneo
- **Judeoconverso**: judío bautizado, por convicción o por miedo. ^1
- La **Inquisición** (1478) buscaba a quien seguía practicando su fe en secreto. ^1
- Los estatutos de **limpieza de sangre** cerraban puertas a sus descendientes. ^1
## Navarra: un reino entre gigantes
% atlas prov~@44.4,-6,40.6,2 | z rojo Navarra & p pamplona Pamplona :: Siglo IX: nace el reino | z ambar La Rioja, Huesca, Vizcaya, Álava, Guipúzcoa, Burgos :: Sancho III el Mayor, hacia 1030 | z nada La Rioja, Huesca, Vizcaya, Álava, Guipúzcoa, Burgos :: 1512: la conquista Fernando el Católico
- Siglo **IX**: nace el **reino de Pamplona**, entre francos y musulmanes. ^1
- **Sancho III el Mayor** (1004-1035) domina casi todo el norte cristiano. Al morir reparte sus tierras: de ahí salen Castilla y Aragón como reinos. ^2
- Después se queda sin frontera con el islam: no puede crecer. ^3
- **1512**: Fernando el Católico la conquista. Se une a Castilla, pero conserva sus **fueros**. ^3
## Pactos de Familia: primos que se ayudan
% cadena [handshake] 1733 => Nápoles y Sicilia, para el infante Carlos > [handshake] 1743 => Parma, para el infante Felipe > [swords] 1761 => guerra contra Gran Bretaña, y se pierde Florida
- Los reyes de España y Francia eran **Borbones**. Firmaron tres alianzas en el siglo **XVIII**. ^0
- Los dos primeros, con **Felipe V**: recuperar Italia para sus hijos. ^1
- El tercero, con **Carlos III**: entra tarde en la **guerra de los Siete Años** y pierde. ^2
- En 1783, tras apoyar la independencia de Estados Unidos, España recupera **Menorca** y **Florida**. ^2
orden: Ordena los hechos | reino de Pamplona > asaltos a las juderías > expulsión de los judíos > conquista de Navarra > primer Pacto de Familia
parejas: ¿Qué pasó? | 1391 = asaltos a las juderías ; 1492 = expulsión de los judíos ; 1512 = conquista de Navarra ; 1761 = tercer Pacto de Familia
! Decir que en 1492 se expulsó a los musulmanes. Ese año fue a los judíos; los moriscos salieron entre 1609 y 1614.
> Preguntas breves de los bloques anteriores a 1700 y del siglo XVIII.
? ¿Qué era Sefarad? :: El nombre que daban los judíos a la península ibérica.
? ¿Qué ocurrió con las juderías en 1391? :: Fueron asaltadas en Castilla y Aragón, con miles de muertos y conversiones forzadas.
? ¿Quién fue Maimónides? :: Filósofo y médico judío nacido en Córdoba en el siglo XII.
? ¿Qué fue la Escuela de Traductores de Toledo? :: Un grupo de sabios de las tres religiones que tradujo obras del árabe al latín y al castellano.
? ¿Qué era un judeoconverso? :: Un judío que había recibido el bautismo, a menudo por obligación.
? ¿Quiénes son los sefardíes? :: Los descendientes de los judíos expulsados de España en 1492.
? ¿Quién fue Sancho III el Mayor? :: Rey de Pamplona entre 1004 y 1035, que dominó la mayor parte del norte cristiano.
? ¿Cuándo se incorporó Navarra a la monarquía hispánica? :: En 1512, conquistada por Fernando el Católico. Conservó sus fueros.
? ¿Qué fueron los Pactos de Familia? :: Tres alianzas entre los Borbones de España y Francia en el siglo XVIII: 1733, 1743 y 1761.
? ¿Qué consiguió España con los dos primeros Pactos de Familia? :: Tronos italianos para los hijos de Felipe V: Nápoles y Sicilia, y Parma.
guia: «Explique brevemente el origen del reino de Navarra y su final.»
ver: tiempo 824 [crown] reino de Pamplona ; 1030 [map] Sancho III ; 1512 [swords] conquista ^2
paso: ¿Cómo nace? | como reino de Pamplona => En el siglo IX. | como condado de Castilla => Es otro núcleo. | como taifa => Es musulmana.
paso: ¿Quién lo lleva a su máximo? | Sancho III el Mayor => Hacia 1030. | Jaime I el Conquistador => Es de Aragón. | Alfonso X el Sabio => Es de Castilla.
paso: ¿Cómo acaba? | conquistado en 1512 => Con sus fueros. | expulsado en 1492 => Eso es la población judía. | repartido en Utrecht => Es de 1713.
fin: Origen, apogeo y final, con tres fechas.
* Una familia de Estambul habla un castellano muy antiguo. ¿Qué lengua es? | ladino => La de los sefardíes. | mozárabe => Es de cristianos en al-Ándalus. | aragonés => Es una lengua romance del Pirineo.
* ¿Por qué Navarra dejó de crecer en la Reconquista? | porque perdió la frontera con el islam => Castilla y Aragón la rodearon. | porque firmó la paz de Utrecht => Es muy posterior. | porque la conquistaron los almohades => No llegaron a ocuparla.
* ¿A quién unían los Pactos de Familia? | a los Borbones de España y Francia => Eran parientes. | a los Austrias de Madrid y Viena => Es del siglo anterior. | a España y Gran Bretaña => Era el rival.

# poblacion-ciudades-xix | Población, clases y ciudades en el siglo XIX | Epígrafes sueltos que caen
idea: España crece despacio, se mueve hacia las ciudades y derriba sus murallas.
## Tres fotos de la población
% barras millones | 1797 10,5 ; 1857 15,5 ; *1900 18,6
- **1797**, censo de Godoy: 10,5 millones. ^0
- **1857**, primer censo moderno: 15,5 millones. ^1
- **1900**: 18,6 millones. En cien años, algo menos del doble. Gran Bretaña creció más del triple. ^2
## Por qué crece tan despacio
% compara col filas: En España ; En el norte de Europa | [baby] Natalidad: muy alta ; empieza a bajar | [skull] Mortalidad: casi 30 de cada 1000 en 1900 ; menos de 20 | [wheat] Hambre: crisis de subsistencias ; ya casi no
- Mueren muchos niños. En 1900, la esperanza de vida no llegaba a los **35 años**. ^1
- **Cólera**, tifus, tuberculosis. Las grandes epidemias de cólera, en 1834, 1855, 1865 y 1885. ^1
- Malas cosechas y pan caro: **crisis de subsistencias**. ^2
- **Cataluña** se adelanta: baja antes la mortalidad y se moderniza primero. ^2
## Hacer la maleta
% atlas mundo@55,-105,-45,25 | f madrid > barcelona verde & f madrid > bilbao verde :: Del campo a la ciudad | ! f madrid > buenosaires azul Argentina & f madrid > habana rojo Cuba & f madrid > 36.75,3.06 ambar Argelia :: Y al otro lado del mar
- **Éxodo rural**: del campo a Madrid, Barcelona o Bilbao. ^1
- **Emigración exterior**: desde 1880, sobre todo a **Argentina** y **Cuba**; también a **Argelia**. ^2
- Salen más gallegos, asturianos y canarios. ^2
## Del privilegio al dinero
% compara col filas: Qué te coloca ; Ante la ley ; Se puede cambiar | [crown] Estamental: el nacimiento ; privilegios ; casi nunca | [coins] De clases: el dinero ; todos iguales ; en teoría, sí
- El **Antiguo Régimen**: nobleza, clero y estado llano. Los dos primeros no pagaban casi impuestos. ^0
- La **revolución liberal** acaba con los privilegios. Ahora separa la **riqueza**. ^1
- Pero el **sufragio censitario** deja votar solo a quien tiene dinero. ^1
## Quién vive arriba
% capas Clase alta: antigua nobleza y burguesía de negocios ; Clases medias: abogados, comerciantes, funcionarios ; Clases populares: jornaleros, obreros, criadas
- **Alta**: la nobleza conserva tierras y se casa con la **burguesía**. ^0
- **Media**: pequeña, urbana y con miedo a caer. ^1
- **Popular**: la gran mayoría. Más de la mitad del país trabaja en el campo. ^2
## La muralla se cae
% dib 100 56 | poli ambar 38,16 58,12 66,28 56,42 38,40 & t 51 28 ciudad vieja | linea 33 10 63 6 gris & linea 63 6 73 28 gris & linea 73 28 61 48 gris & linea 61 48 33 46 gris & linea 33 46 33 10 gris & t 50 54 la muralla aprieta | ! poli ambar 38,16 58,12 66,28 56,42 38,40 & t 51 28 ciudad vieja & t 85 14 ensanche & t 50 54 fuera la muralla & linea 76 20 96 20 azul & linea 76 28 96 28 azul & linea 76 36 96 36 azul & linea 80 18 80 40 azul & linea 87 18 87 40 azul & linea 94 18 94 40 azul
- Dentro no cabe nadie más: calles estrechas, humedad y cólera. ^1
- Se derriban las murallas y se traza un barrio nuevo, en cuadrícula: el **ensanche**. ^2
- **Barcelona**: **Ildefonso Cerdá**, 1859-1860. Manzanas con esquinas cortadas. ^2
- **Madrid**: **Carlos María de Castro**, 1860. Barrio de Salamanca. ^2
- **Ciudad Lineal**: Arturo Soria, a finales de siglo, con un tranvía como eje. ^2
## Dos ciudades en una
% compara col filas: Quién vive ; Qué hay | [building] Ensanche: burguesía ; agua, luz de gas, aceras | [factory] Suburbio: obreros ; chabolas y barro | [landmark] Casco viejo: gente humilde ; casas partidas en cuartos
- La calle también separa clases. ^0
- Llegan el **alumbrado de gas**, el tranvía y el alcantarillado, pero no a todos los barrios. ^1
clasifica: ¿De qué sociedad es? | Estamental: privilegios, diezmo, nacer noble ; De clases: igualdad ante la ley, sufragio censitario, burguesía
orden: Cómo crece una ciudad | llega gente del campo > no cabe dentro de la muralla > se derriba la muralla > se traza el ensanche
! Decir que con el liberalismo todos fueron iguales. Lo fueron ante la ley; no en el voto ni en la riqueza.
> Relacionar un plano, una gráfica o una tabla de población con las transformaciones del siglo XIX (Madrid).
? ¿Cuánta población tenía España en 1857 y en 1900? :: 15,5 millones en 1857 y 18,6 millones en 1900.
? ¿Por qué creció poco la población española en el siglo XIX? :: Porque la mortalidad siguió muy alta: epidemias, hambre y mortalidad infantil.
? ¿Qué es una crisis de subsistencias? :: Una mala cosecha que sube el precio del pan y trae hambre, enfermedad y protestas.
? ¿A dónde emigraban los españoles a finales del siglo XIX? :: Sobre todo a Argentina y Cuba, y también a Argelia.
? ¿Qué diferencia una sociedad estamental de una de clases? :: En la estamental manda el nacimiento y hay privilegios; en la de clases, la riqueza, con igualdad ante la ley.
? ¿Qué es el sufragio censitario? :: El derecho a votar solo de quien tiene cierta renta o paga cierto impuesto.
? ¿Qué es un ensanche? :: Un barrio nuevo y ordenado, trazado en el XIX fuera de las antiguas murallas.
? ¿Quién proyectó el ensanche de Barcelona? :: Ildefonso Cerdá, en 1859.
? ¿Quién proyectó el ensanche de Madrid? :: Carlos María de Castro, aprobado en 1860.
? ¿Qué fue la Ciudad Lineal de Arturo Soria? :: Un barrio de Madrid, de finales del XIX, organizado a los lados de una gran calle con tranvía.
guia: Te dan el plano del ensanche de Barcelona. Coméntalo.
ver: dib 100 56 | poli ambar 38,16 58,12 66,28 56,42 38,40 & t 51 28 ciudad vieja & linea 76 20 96 20 azul & linea 76 28 96 28 azul & linea 76 36 96 36 azul & linea 80 18 80 40 azul & linea 87 18 87 40 azul & linea 94 18 94 40 azul & t 86 48 ensanche
paso: ¿Qué tipo de fuente es? | un plano urbano => Fuente gráfica. | un texto legal => No hay artículos. | una caricatura => No hay burla.
paso: ¿De cuándo es? | de mediados del XIX => Plan Cerdá, 1859. | del siglo XVI => Aún había murallas. | de 1960 => Ya estaba construido.
paso: ¿Con qué lo relacionas? | con el crecimiento urbano => Éxodo rural e industria. | con la Reconquista => Es muy anterior. | con la autarquía => Es del siglo XX.
fin: Tipo de fuente, fecha, contenido y causa: los puntos que pide el enunciado.
* Un jornalero de 1850 es igual ante la ley, pero no puede votar. ¿Por qué? | por el sufragio censitario => Hace falta renta. | por ser del estado llano => Los estamentos ya no cuentan. | por vivir en el campo => No era el criterio.
* ¿Qué zona modernizó antes su población? | Cataluña => Bajó antes la mortalidad. | Extremadura => Fue más tarde. | Canarias => Fue más tarde.
* ¿Qué problema quería resolver un ensanche? | el hacinamiento => La ciudad vieja estaba llena. | la falta de habitantes => Sobraban. | la defensa militar => Se quitaban las murallas.

# fuente-diez-lineas | Comentar una imagen, una tabla o un mapa en diez líneas | Técnica de examen
idea: En Madrid no siempre te dan un texto. Con una foto o una gráfica, el método es el mismo.
## Tres preguntas y una relación
% cadena [image] ¿Qué es? => tipo de fuente > [calendar] ¿De cuándo? => fecha y lugar > [eye] ¿Qué dice? => lo que ves > [link] ¿Con qué se une? => el tema del enunciado
- El enunciado pide tres cosas: **tipo de fuente**, **localización cronológica** y **contenido**. ^2
- Y casi siempre añade una cuarta: **relacionarla** con un epígrafe. ^3
## ¿Qué tipo de fuente es?
% compara col filas: Es primaria si ; Ojo con | [camera] Fotografía: es de la época ; quién la encargó | [scan-line] Caricatura: es de la época ; exagera a propósito | [grid-3x3] Tabla o gráfica: datos de entonces ; unidades y años | [map] Mapa: casi nunca ; suele ser de un libro actual
- **Primaria**: hecha en el momento de los hechos. **Secundaria**: hecha después. ^0
- Un cartel o un cuadro **no es neutral**: dice lo que alguien quería que creyeras. ^1
- Un mapa histórico de un libro es **secundario**. ^3
## Leer una caricatura
% dib 100 56 | caja 50 41 12 14 tierra & linea 14 34 86 26 tinta & t 50 53 el turno | fig 20 21 22 azul persona & t 20 6 liberal | fig 80 13 22 rojo persona & t 80 -2 conservador
- Primero, **lo que ves**: dos políticos en un balancín. Cuando uno sube, el otro baja. ^2
- Después, **lo que significa**: el **turno de partidos** de la Restauración. ^2
- Por último, **lo que critica**: se reparten el poder; las elecciones dan igual. ^2
## Leer una gráfica
% barras millones | 1960 6 ; 1965 14 ; *1973 34
- **Título y unidades**: qué cuenta y en qué. Aquí, visitantes que llegan a España, con cifras redondeadas. ^0
- **Tendencia**: sube, baja, se para. Di de cuánto a cuánto. ^2
- **Causa**: ¿qué pasó en esos años? Aquí, el **desarrollismo**. ^2
## Un párrafo que puntúa
% hoja {a:Es una fuente primaria gráfica, una caricatura de prensa} {b:de la Restauración, a finales del XIX.} {c:Muestra a dos políticos que se turnan en un balancín.} {d:Critica el turno pactado entre Cánovas y Sagasta, sostenido por el caciquismo.} | m a azul tipo | m b ambar fecha | m c verde contenido | m d rosa relación
- Una frase por pregunta, en el **mismo orden** del enunciado. ^4
- Lo que ves va **antes** que lo que sabes. ^4
orden: Pasos para comentar una imagen | decir qué tipo de fuente es > situarla en el tiempo > describir lo que se ve > relacionarla con el tema
clasifica: ¿Primaria o secundaria? | Primaria: un cartel de 1937, una foto de la época, un discurso de Azaña ; Secundaria: un mapa de un libro actual, un manual, un documental de hoy
! Contar todo el tema y olvidar la imagen. Si tu respuesta serviría igual sin ella, no la has comentado.
> «Explique brevemente el tipo de fuente, la localización cronológica y el contenido» y, después, relacionarla con un epígrafe (Madrid).
? ¿Qué tres datos se piden al comentar una fuente en Madrid? :: Tipo de fuente, localización cronológica y contenido.
? ¿Qué es una fuente histórica primaria? :: La que se hizo en la época de los hechos, como una carta, una foto o una ley.
? ¿Qué es una fuente histórica secundaria? :: La que se hizo después, a partir de otras, como un manual o un mapa histórico actual.
? ¿Por qué un cartel de guerra no es neutral? :: Porque lo encargó un bando para convencer, animar o asustar.
? ¿Qué se comenta de una gráfica histórica? :: Qué mide, en qué unidades y años, la tendencia con datos, y la causa.
guia: Te dan un cartel de la Guerra Civil que dice «¡No pasarán!».
ver: hoja {a:Fuente primaria, cartel de propaganda.} {b:Madrid, 1936.} {c:Lema de la defensa de la capital.} | m a azul tipo | m b ambar fecha | m c verde contenido ^3
paso: ¿Qué tipo de fuente es? | primaria y gráfica => Es de la época. | secundaria y escrita => No es un manual. | secundaria y gráfica => No se hizo después.
paso: ¿De qué bando es? | del republicano => Defendía Madrid. | del sublevado => Era quien atacaba. | de ninguno => La propaganda siempre toma partido.
paso: ¿Con qué lo relacionas? | con la batalla de Madrid => Otoño de 1936. | con la batalla del Ebro => Es de 1938. | con la Semana Trágica => Es de 1909.
fin: Tipo, fecha, bando, intención y episodio: comentario completo.
* Un mapa de la Reconquista dibujado en 2020. ¿Qué fuente es? | secundaria => Se hizo siglos después. | primaria => No es de la época. | oral => Es una imagen.
* Una foto de 1909 muestra barricadas en Barcelona. ¿Con qué la relacionas? | con la Semana Trágica => Julio de 1909. | con el Desastre de 1898 => Es la pérdida de Cuba y Filipinas. | con el golpe de 1923 => Fue sin barricadas.
* Una gráfica sube de 2 a 9. ¿Qué te falta para comentarla? | la unidad y los años => Sin ellos no dice nada. | el color de las barras => No aporta información. | el nombre del dibujante => Ayuda poco.
`);

TEMARIO_DE('lengua', String.raw`
# gramaticalidad | ¿Está bien dicho? Gramaticalidad y clases de nombres | Preguntas que se repiten
idea: Una oración es gramatical si sigue las reglas de la lengua. Tú ya las sabes: falta ponerles nombre.
## Suena mal, pero ¿por qué?
% cambia a Me / b gusta / c los helados => a Me / b gustan / c los helados
- «*Me gusta los helados» suena mal. Se marca con un **asterisco**. ^0
- El sujeto es «los helados», en plural: el verbo tiene que **concordar**. ^1
- **Agramatical** no es lo mismo que falso: «los helados me odian» es raro, pero está bien construido. ^1
## Cuatro reglas que se rompen mucho
% compara col filas: Mal ; Bien | [equal] Concordancia: *la gente vinieron ; la gente vino | [link] Régimen: *confío de ti ; confío en ti | [message-circle] Queísmo: *me alegro que vengas ; me alegro de que vengas | [history] Tiempo: *si tendría dinero ; si tuviera dinero
- **Concordancia**: sujeto y verbo, nombre y adjetivo. ^0
- **Régimen**: cada verbo pide su preposición. ^1
- **Queísmo** y **dequeísmo**: quitar o poner un «de». Prueba con «eso»: «me alegro **de** eso», luego «de que». ^2
- Tras el «si» condicional nunca va el condicional. ^3
## Explicar un par
% hoja *Habían muchas personas. / {a:Había} {b:muchas personas}. | m b ambar parece el sujeto, y es el complemento directo | m a azul impersonal: siempre en singular
- Te dan dos oraciones casi iguales: una está mal. ^0
- Di **qué falla** y **qué regla** es, no solo cuál es la buena. ^1
- «Haber», cuando significa que algo existe, no tiene sujeto: va en **singular**. ^2
## Tres sillas, pero no tres arenas
% dib 100 56 | caja 13 33 10 14 azul & caja 27 33 10 14 azul & caja 41 33 10 14 azul & t 27 50 una, dos, tres | poli ambar 58,42 74,18 92,42 & t 75 50 mucha
- **Contable**: se puede contar. «Tres sillas», «pocas sillas». ^0
- **No contable**: materia o idea que no se separa en unidades. «Mucha arena», «poca paciencia». ^1
- Prueba: «mucho» en **singular** con el nombre. «Mucho arroz» va bien; «*mucho silla», no. ^1
## Un nombre puede cambiar de grupo
% compara col filas: No contable ; Contable | [coffee] café: me gusta el café ; dos cafés, por favor | [wine] vino: bebe poco vino ; los vinos de Rioja
- «Dos cafés» son dos **tazas**; «los vinos», dos **clases**. ^1
- Los **colectivos** son otra cosa: en singular nombran un grupo, como «rebaño» o «gente». ^1
clasifica: ¿Se puede contar? | Contable: libro, mesa, idea ; No contable: agua, harina, paciencia
clasifica: ¿Qué falla? | Concordancia: *la gente vinieron, *me gusta los gatos ; Régimen o queísmo: *me alegro que vengas, *confío de ti ; Impersonal: *habían dudas, *hubieron problemas
! Contestar «porque suena mal». Hace falta la regla: concordancia, régimen, impersonalidad o tiempo.
> Decidir cuál de dos oraciones es gramatical y explicarlo, o distinguir nombres contables y no contables.
? ¿Qué es una oración agramatical? :: La que rompe una regla de la lengua, como «*me gusta los helados». Se marca con un asterisco.
? ¿Por qué es incorrecto «habían muchas personas»? :: Porque «haber» es impersonal cuando indica existencia y va siempre en singular: «había».
? ¿Qué es el queísmo? :: Quitar una preposición necesaria delante de «que»: «*me alegro que vengas» en lugar de «me alegro de que vengas».
? ¿Qué es el dequeísmo? :: Poner un «de» que sobra delante de «que»: «*pienso de que tienes razón».
? ¿Qué es un nombre contable? :: El que nombra cosas que se pueden contar una a una: silla, libro.
? ¿Qué es un nombre no contable? :: El que nombra una materia o idea que no se separa en unidades: arena, paciencia.
? ¿Qué es un nombre colectivo? :: El que en singular nombra un conjunto: rebaño, equipo, gente.
guia: «*Pienso de que tienes razón» / «Pienso que tienes razón».
ver: cambia a Pienso / b de / c que tienes razón => a Pienso / c que tienes razón
paso: Cambia lo de después por «eso». ¿Cómo queda? | «Pienso eso» => Sin preposición. | «Pienso de eso» => No se dice así. | «Pienso a eso» => No existe.
paso: ¿Sobra el «de»? | Sobra => «Pienso eso», luego «pienso que». | Hace falta => Lo haría con «me alegro».
paso: ¿Cómo se llama el error? | dequeísmo => Un «de» de más. | queísmo => Es quitarlo. | leísmo => Es de los pronombres.
fin: La segunda es gramatical; la primera tiene dequeísmo, porque «pensar» no pide «de».
* ¿Cuál es gramatical? | «Hubo tres accidentes» => Impersonal, en singular. | «Hubieron tres accidentes» => «Accidentes» no es sujeto. | «Han habido tres accidentes» => Pasa lo mismo.
* ¿Qué nombre no se puede contar? | harina => Es una materia. | galleta => Una, dos, tres. | cuchara => Una, dos, tres.
* «*Me alegro que hayas venido.» ¿Qué error tiene? | queísmo => Falta «de». | dequeísmo => Sobraría «de». | laísmo => Es de los pronombres.
`);
