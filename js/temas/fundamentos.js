TEMARIO_DE('fundamentos', String.raw`
# lenguaje-visual | Punto, peso, equilibrio y líneas | Leer una imagen
idea: Cada cosa de una imagen pesa y tira de tu mirada. Componer es repartir ese peso.
## De un punto sale todo
% dib 100 56 | bola 50 26 3 rojo & t 50 50 un punto | ! curva rojo 14,40 34,8 58,42 86,12 & t 50 50 si se mueve, una línea | ! poli rojo 28,10 74,6 80,38 24,42 & t 50 50 si la línea se cierra, un plano | ! poli rojo 24,16 54,16 54,42 24,42 & poli naranja 24,16 38,6 68,6 54,16 & poli tierra 54,16 68,6 68,32 54,42 & t 50 50 y varios planos, un volumen
- El **punto** marca un sitio. ^0
- La **línea** tiene dirección: sube, corta, abraza. ^1
- El **plano** ocupa. ^2
- El **volumen** pesa. Con textura, color y luz, ya tienes una imagen. ^3
## El peso visual
% dib 100 56 | poli papel 20,3 80,3 80,45 20,45 & bola a 50 24 5 rojo & s0=t 50 51 en el centro: tranquilo | mueve a 72 37 & quita s0 & s1=t 50 51 en la esquina: tira de ti | mueve a 68 32 & crece a 11 & quita s1 & t 50 51 grande: pesa más
- Cada cosa de una imagen **pesa**: atrae más o menos la mirada. ^0
- Pesa más lo que está solo o cerca del borde. ^1
- También lo grande, lo oscuro, lo vivo y las caras. ^2
## Dos maneras de equilibrar
% dib 100 56 | poli tinta 50,37 45,46 55,46 & linea 14 36 86 36 & bola 28 27 8 azul & bola 72 27 8 azul & t 50 52 simétrico: igual a los dos lados | ! poli tinta 50,37 45,46 55,46 & linea 14 36 86 36 & bola 36 24 12 azul & bola 83 32 4 rojo & t 50 52 asimétrico: lo pequeño, vivo y lejos
- **Simétrico**: calma, orden, poder. Un templo, un retrato de rey. ^0
- **Asimétrico**: también está quieto, pero con tensión. Funciona como una balanza. ^1
- Asimétrico no quiere decir desequilibrado.
pre: A un lado hay un elefante gris; al otro, un niño con globo rojo, lejos del centro. ¿Está equilibrado? | Sí, como una balanza => Lo pequeño y vivo, lejos del centro, pesa mucho. | No, falta otro elefante => Eso sería simetría. | No, sobra el globo => Es lo que lo equilibra.
## Líneas que llevan tu ojo
% obra libertad | l 3 96 55 3 ambar & l 97 96 55 3 ambar todo sube hacia la bandera | m 47 4 24 58 azul arriba, ella
- Traza las líneas que ves: aquí forman una pirámide. ^0
- Tu mirada sube sola hasta la bandera. ^1
- Horizontal: calma. Vertical: solemnidad. Diagonal: movimiento.
! Usar «bonito» o «impactante» en lugar de vocabulario técnico.
escribe: Analiza una imagen que tengas cerca con cuatro elementos del lenguaje visual. | Punto, línea, plano y textura: dices cuál manda ; Peso visual: lo grande, oscuro o aislado pesa más ; Equilibrio simétrico o asimétrico ; Líneas que guían el ojo y dónde acaba la mirada
* ¿Qué línea transmite calma? | la horizontal => Como un horizonte o alguien tumbado. | la diagonal => Da movimiento. | la quebrada => Da tensión.
* Un punto pequeño, solo, en una esquina. ¿Por qué pesa tanto? | por estar aislado => Nada compite con él. | por ser pequeño => El tamaño restaría peso. | por ser redondo => La forma apenas influye.
* ¿Qué suele transmitir una composición simétrica? | orden y poder => Templos y retratos de reyes. | prisa y caos => Eso lo dan las diagonales. | risa y juego => No es lo habitual.
* ¿Qué forma tienen las figuras de *La Libertad guiando al pueblo*? | una pirámide => Tu mirada sube hasta la bandera. | un círculo => No giran alrededor de un centro. | una fila => No están a la misma altura.
? ¿Qué es la composición? :: La manera de ordenar los elementos de una obra para dirigir la mirada.
? ¿Qué es el peso visual? :: La fuerza con que un elemento atrae la mirada, por su tamaño, color, posición o aislamiento.
? ¿Qué es el equilibrio asimétrico? :: El que se consigue con elementos distintos que se compensan, como una balanza con un peso grande cerca y otro pequeño lejos.
guia: Un cartel blanco con un círculo rojo, pequeño, abajo a la derecha.
ver: dib 100 56 | poli papel 26,2 74,2 74,54 26,54 & bola 65 44 4 rojo | arco 65 44 7 0 360 azul | flecha 34 10 60 39 azul & t 13 12 tu mirada | poli suave 45,5 71,5 71,22 45,22 & t 58 14 vacío ^0
paso: ¿Dónde va el ojo primero? | al círculo rojo => Contraste de color y soledad. | al centro vacío => El vacío hace destacar al círculo. | arriba a la izquierda => Ahí se empieza a leer, pero manda el contraste.
paso: ¿Qué lo hace pesar tanto? | su color y su aislamiento => Es lo único distinto que hay. | su tamaño en la hoja => Es pequeño. | su contorno muy grueso => No tiene contorno.
paso: ¿Qué clase de equilibrio hay? | asimétrico, con el vacío => El blanco compensa al círculo. | simétrico, en el eje => Las dos mitades son distintas. | radial, desde el centro => Nada gira en torno al centro.
fin: Peso visual = tamaño, color, posición y aislamiento.

# color | El color | Leer una imagen
idea: Tono, saturación y luminosidad. Y un vecino que lo cambia todo.
## El círculo del color
% croma todos :: Doce colores, ordenados | primarios :: No salen de ninguna mezcla | secundarios :: Dos primarios a partes iguales | complementarios rojo :: Cara a cara en el círculo
- **Primarios** de la pintura tradicional: amarillo, rojo y azul. ^1
- Rojo y amarillo dan naranja; amarillo y azul, verde; azul y rojo, violeta. ^2
- Los **complementarios** están enfrente: juntos se encienden. ^3
## Tres mandos para un color
% mandos 210 80 50 | 20 80 50 :: Tono: qué color es | 20 15 50 :: Saturación: cuánto color hay | 20 15 85 :: Luminosidad: cuánta luz tiene
- **Tono**: el nombre del color. ^1
- **Saturación**: vivo o grisáceo. ^2
- **Luminosidad**: claro u oscuro. ^3
## Un color nunca está solo
% contraste naranja azul amarillo | une :: Es el mismo naranja
- ¿Qué naranja es más fuerte? Míralos bien. ^0
- Son iguales. El fondo cambia lo que ves. ^1
- Sobre su complementario, el azul, el naranja grita.
pre: Un jersey naranja te parece apagado en la tienda y chillón junto a una pared azul. ¿Qué ha cambiado? | El fondo => Junto a su complementario, el naranja grita. | El jersey => Es el mismo. | La luz del jersey => Lo que cambia es el contraste.
## El color que no copia
% obra marc | m 8 5 57 88 azul un caballo azul | f 8 5 57 88 no lo pinta como es, sino como lo siente
- **Descriptivo**: un limón amarillo. Copia.
- **Expresivo**: un caballo azul. Siente. ^1
- **Simbólico**: el manto azul de la Virgen. Significa.
! Creer que un color se ve igual en todas partes: depende de lo que tiene al lado.
nombra: Los tres mandos del color | 2^0 | tono ; saturación ; luminosidad
parejas: Contrastes de color | Rojo y verde = complementarios ; Azul y naranja claro = frío y cálido ; Blanco y negro = luminosidad ; Rojo puro y rojo grisáceo = saturación
clasifica: ¿Qué función tiene el color? | Descriptiva: un limón amarillo, el césped verde ; Expresiva: un caballo azul de Franz Marc ; Simbólica: el azul del manto de la Virgen, el luto negro
escribe: Explica las tres propiedades del color y qué ocurre al poner juntos dos complementarios. | Tono, saturación y luminosidad ; Complementarios: opuestos en el círculo, como rojo y verde ; Juntos se refuerzan; mezclados se apagan
* En este cuadro, ¿qué función tiene el color? | expresiva => Marc pinta lo que siente, no lo que ve. | descriptiva => Los caballos no son azules. | decorativa => No rellena: es el centro del cuadro.
ver: obra marc~ ^0
* ¿Qué ha cambiado entre estos dos rojos? | la saturación => El segundo tiene menos color. | la luminosidad => Los dos son igual de claros. | el tono => Los dos siguen siendo rojos.
ver: mandos 0 85 50 | 0 25 50 ^1
* ¿Cuál es el complementario del azul? | el naranja => Está enfrente en el círculo. | el verde => Es vecino suyo. | el violeta => También es vecino.
ver: croma primarios | complementarios azul ^0
* El manto azul de la Virgen, ¿qué función del color es? | simbólica => El azul significa algo. | descriptiva => No copia una tela concreta. | expresiva => No busca solo emocionar.
? ¿Qué son colores complementarios? :: Los opuestos en el círculo cromático, como rojo y verde: juntos se intensifican.
? ¿Qué es la saturación de un color? :: Su pureza: un color saturado es vivo; uno poco saturado, grisáceo.
? ¿Qué es la luminosidad de un color? :: Lo claro o lo oscuro que es.

# comentario-obra | De lo que ves a lo que significa | Leer una imagen
idea: Primero describe, luego busca el símbolo y al final pregunta por su época.
## Reconocer un estilo de un vistazo
% galeria partenon Clásico: proporción ; leon Gótico: verticalidad y luz ; atenas Renacimiento: perspectiva ; dafne Barroco: movimiento ; impresion Impresionismo: instante ; mondrian Vanguardias: ruptura
- Una palabra por estilo, para empezar. ^5
- Después, busca en la obra algo que la demuestre.
## Qué se ve y qué significa
% obra arnolfini | f 38 78 28 20 1. Qué hay: un perro pequeño | m 38 78 28 20 ambar 2. Qué representa: fidelidad | m 36 20 26 76 azul 3. Qué dice de su época: el matrimonio como contrato
- Primero describe, sin interpretar. ^0
- **Iconografía**: qué tema o símbolo es. ^1
- **Iconología**: qué cuenta de su tiempo. Los tres niveles son de **Panofsky**. ^2
pre: Un cuadro tiene una calavera sobre un libro. ¿Qué frase es iconográfica? | «Es un símbolo de la muerte» => Dice qué significa el objeto. | «Hay una calavera y un libro» => Eso es describir. | «La época temía la condena» => Eso es iconología.
## El orden del comentario
% obra tresmayo | f 20 34 30 46 un hombre con los brazos en cruz | ! m 56 66 10 14 ambar la única luz & l 46 47 34 45 rojo todos los fusiles, a él | ! f 46 40 52 48 para denunciar: el pelotón no tiene cara | ! f 2 26 96 72 Madrid, 1808: la guerra contra Napoleón | ! f 20 34 30 46 el héroe es alguien cualquiera
- **Ficha**: título, autor, fecha. Lo pone abajo. ^0
- Qué se ve. ^1
- **Forma**: línea, color, luz, espacio. ^2
- **Función**: para qué se hizo. ^3
- **Contexto**: época y encargo. ^4
- **Valoración**, con argumentos. De lo que ves a lo que piensas, nunca al revés. ^5
! Empezar por la interpretación: primero va lo que se ve.
> Análisis formal, funcional y de contexto de una obra.
orden: Comentar una obra | Describe lo que se ve > Analiza la forma > Busca los símbolos > Relaciona con su época > Valora con razones
escribe: Explica los pasos de un comentario de obra y la diferencia entre describir e interpretar. | Identificar, describir, analizar, explicar el significado y valorar ; Describir: lo que cualquiera ve ; Interpretar: lo que significa, con pruebas de la imagen ; El estilo se justifica con rasgos concretos
* Alguien dice que el perro de este retrato representa la fidelidad. ¿Qué está haciendo? | iconografía => Reconoce un símbolo. | iconología => Eso explicaría la época. | análisis formal => Eso hablaría de línea y color.
ver: obra arnolfini~ | m 38 78 28 20 ambar ^1
* ¿Qué va primero en un comentario? | la descripción => Lo que se ve, sin interpretar. | la valoración => Va al final. | el contexto => Va después del análisis.
* Dices que una vela encendida representa la presencia de Dios. ¿Qué nivel es? | iconográfico => Reconoces un símbolo. | descriptivo => Sería decir solo «hay una vela». | técnico => Hablaría de la pintura al óleo.
* ¿Qué se pregunta la iconología? | qué dice la obra de su tiempo => Es el nivel más profundo. | qué colores se usan => Eso es análisis formal. | cuánto mide el cuadro => Eso es la ficha.
? ¿Qué estudia la iconografía? :: Los temas y símbolos de una imagen: quién es quién y qué representa cada cosa.
? ¿Qué estudia la iconología? :: El sentido de una imagen en su época y su cultura. El método es de Erwin Panofsky.
? ¿En qué orden se comenta una obra de arte? :: Descripción, análisis formal, significado, contexto y valoración.

# clasico | Grecia: templo, órdenes y cuerpo ideal | Lo clásico y sus regresos
idea: Un triángulo sobre columnas y un cuerpo que descansa en una pierna. Todo el mundo los copió.
## La fachada que copió todo el mundo
% templo dorico | m gradas gradas | m columnas columnas | m arquitrabe arquitrabe | m friso friso | m fronton frontón
- Un templo es la casa de un dios, no una sala para fieles.
- Columnas que sostienen y un triángulo encima: el **frontón**. ^5
- Con estas piezas reconocerás un edificio clásico de cualquier siglo.
## Tres órdenes, tres caracteres
% capiteles todos | dorico :: Sin basa, capitel liso: sobrio | jonico :: Dos volutas: elegante | corintio :: Hojas de acanto: rico
- Mira el **capitel**, la pieza de arriba. ^0
- Liso, dórico. Con rizos, jónico. Con hojas, corintio. ^3
pre: El Ayuntamiento de tu ciudad tiene columnas con dos rizos arriba. ¿Qué orden es? | Jónico => Las volutas lo delatan. | Dórico => Su capitel es liso. | Corintio => Lleva hojas de acanto.
## El cuerpo ideal
% obra doriforo | l 26 24 66 18 azul & l 34 46 58 50 rojo hombros y cadera, al revés | m 38 2 22 14 ambar una cara sin edad
- **Policleto** busca las medidas perfectas: un **canon**. ^1
- El peso cae en una pierna y el cuerpo se ondula: es el ***contrapposto***. ^0
! Decir que el templo griego era para que entraran los fieles: era la casa del dios, y el culto se hacía fuera.
> Comparar una obra clásica con otra que la retoma.
nombra: Los tres órdenes | 2^0 | Dórico ; Jónico ; Corintio
parejas: Cada orden, con su seña | dórico = capitel liso ; jónico = dos volutas ; corintio = hojas de acanto
escribe: Compara los tres órdenes griegos y explica qué es el canon. | Dórico: sin basa, capitel liso, sobrio ; Jónico: basa y volutas; corintio: hojas de acanto ; Canon: proporciones ideales del cuerpo, según partes que se repiten ; Policleto, *Doríforo*
* El peso cae en una pierna y los hombros se inclinan al revés que la cadera. ¿Cómo se llama? | contrapposto => Da vida a una figura quieta. | escorzo => Es ver algo en profundidad. | canon => Es la medida ideal.
ver: obra doriforo~ | l 26 24 66 18 azul & l 34 46 58 50 rojo ^1
* ¿Qué orden lleva hojas en el capitel? | corintio => Hojas de acanto. | jónico => Lleva volutas. | dórico => Es liso.
ver: capiteles ? | corintio ^0
* ¿Cómo es el capitel dórico? | liso => Sin rizos ni hojas. | con volutas => Ese es el jónico. | con hojas => Ese es el corintio.
* ¿Qué es un canon? | un sistema de proporciones => Policleto lo aplicó a la figura humana. | un tipo de columna => Eso es un orden. | un relato de los dioses => Eso es un mito.
? ¿Qué es el *contrapposto*? :: El peso en una pierna, que inclina caderas y hombros en sentido contrario.
? ¿Cómo es el capitel jónico? :: Con dos volutas, como un pergamino enrollado.
? ¿Cómo es el capitel corintio? :: Con hojas de acanto.
? ¿Quién fijó un canon de proporciones con el *Doríforo*? :: Policleto, en el siglo V a. C.

# roma-medieval | Roma y la Edad Media | Lo clásico y sus regresos
idea: Roma añade el arco, la bóveda y las arrugas. Los cristianos se quedan con la basílica.
## Roma quiere que se te parezca
% dib 100 56 | poli papel 39.0,23.0 38.7,26.6 37.8,29.9 36.4,33.0 34.5,35.5 32.2,37.4 29.7,38.6 27.0,39.0 24.3,38.6 21.8,37.4 19.5,35.5 17.6,33.0 16.2,29.9 15.3,26.6 15.0,23.0 15.3,19.4 16.2,16.1 17.6,13.0 19.5,10.5 21.8,8.6 24.3,7.4 27.0,7.0 29.7,7.4 32.2,8.6 34.5,10.5 36.4,13.0 37.8,16.1 38.7,19.4 & curva tinta 15,20 17,9 27,6 37,9 39,20 & curva tinta 20,21 23,19.5 25.5,21 & curva tinta 28.5,21 31,19.5 34,21 & linea 27 21 26 27 & curva tinta 24,31 27,32 30,31 & t 27 47 griego: nadie concreto | poli papel 87.0,24.0 86.6,27.8 85.6,31.4 83.9,34.6 81.7,37.3 79.1,39.3 76.1,40.6 73.0,41.0 69.9,40.6 66.9,39.3 64.3,37.3 62.1,34.6 60.4,31.4 59.4,27.8 59.0,24.0 59.4,20.2 60.4,16.6 62.1,13.4 64.3,10.7 66.9,8.7 69.9,7.4 73.0,7.0 76.1,7.4 79.1,8.7 81.7,10.7 83.9,13.4 85.6,16.6 86.6,20.2 & curva tinta 66,20 69,18.5 71.5,20 & curva tinta 74.5,20 77,18.5 80,20 & curva tinta 66,23 69,24.5 71,23 & curva tinta 75,23 77,24.5 80,23 & linea 73 20 70 27 & linea 70 27 74 28 & curva tinta 68,33 73,31.5 78,33 & curva tinta 65,14 73,12.5 81,14 & curva tinta 66,11 73,9.8 80,11 & curva tinta 65,27 66.5,31 65,35 & curva tinta 81,27 79.5,31 81,35 & curva tinta 66,38 73,40 80,38 & t 73 47 romano: tu bisabuelo
- La escultura griega busca el **ideal**. ^0
- El retrato romano, la **persona**: arrugas, papada, calva. ^1
- Venía de las máscaras de los antepasados que guardaban las familias.
## Lo que añade Roma
% panteon corte | portico :: El pórtico, griego | esfera :: Dentro cabe una esfera perfecta | oculo :: La luz entra por un solo hueco
- Columnas y frontón, de Grecia. ^1
- El arco, la **bóveda** y el **hormigón** permiten espacios enormes. ^2
- El Partenón se mira desde fuera; el Panteón se vive por dentro.
pre: Quieres una sala enorme sin columnas en medio. ¿A quién copias? | A Roma => Con arco, bóveda y hormigón. | A Grecia => Sus templos necesitan muchas columnas. | A Egipto => Sus salas son bosques de columnas.
## Entre medias, la Edad Media
% dib 100 56 | poli tierra 4,12 40,12 40,34 4,34 & linea 5 18.5 39 18.5 papel & linea 5 27.5 39 27.5 papel & arco 40 23 5 -90 90 tierra & t 22 42 basílica romana & ico a 22 5 4.4 gris scale :: Edificio civil: juicios y negocios | flecha 47 23 54 23 gris & poli azul 58,12 94,12 94,34 58,34 & poli azul 78,6 86,6 86,40 78,40 & t 76 48 iglesia cristiana & ico b 70 23 4.6 papel cross :: La misma planta alargada, con un brazo | ! poli tierra 8,44 8,20 12,20 12,44 & poli tierra 38,44 38,20 42,20 42,44 & arco 25 20 15 0 180 tierra & linea 4 44 46 44 gris & +bola v 40 28 1.4 cielo & T 25 52 Románico :: Muro grueso y bóveda | poli azul 58,44 58,14 60.5,14 60.5,44 & poli azul 89.5,44 89.5,14 92,14 92,44 & curva azul 59,14 66,5 75,1 & curva azul 91,14 84,5 75,1 & linea 54 44 96 44 gris & poli cielo 64,40 64,18 75,8 86,18 86,40 & T 75 52 Gótico :: Estructura ligera y luz
- La **basílica** romana servía para juicios y negocios: cabía mucha gente. ^0
- Los cristianos no copian el templo: copian la **basílica**. ^1
- El **Románico** cierra el muro para aguantar la bóveda. ^2
- El **Gótico** lo abre a la luz. El arte clásico no desaparece: sigue debajo. ^3
! Decir que Roma solo copió a Grecia: el hormigón y la cúpula le dan espacios que Grecia no tuvo.
escribe: Compara el retrato griego con el romano y di qué añade Roma a la arquitectura. | Grecia idealiza; Roma, en la República, retrata arrugas y edad ; En el Imperio, el retrato es propaganda: *Augusto de Prima Porta* ; Arco, bóveda, cúpula y hormigón
* Un busto muestra a un hombre mayor, con papada y arrugas. ¿De dónde será? | de Roma => Buscaba el parecido. | de Atenas => Buscaba el ideal. | de Bizancio => Hacía figuras planas.
* ¿Qué permite a Roma cubrir espacios enormes? | el arco y el hormigón => Con ellos se hacen bóvedas y cúpulas. | las columnas dóricas => Son de origen griego. | las vigas de hierro => Llegan en el siglo XIX.
* ¿Qué era una basílica romana antes de ser iglesia? | un edificio público => Tribunal y lugar de negocios. | un templo pequeño => El templo se usaba de otra manera. | una casa rica => Eso es una *domus*.
* ¿Desde dónde se disfruta sobre todo el Panteón? | desde dentro => Su cúpula encierra un espacio inmenso. | desde lejos => Eso vale más para el Partenón. | desde arriba => No se pensó para eso.
? ¿Qué diferencia el retrato romano del griego? :: El romano busca el parecido, incluso con defectos; el griego, un ideal.
? ¿Qué edificio romano copian las primeras iglesias cristianas? :: La basílica, que era un edificio civil para juicios y negocios.
? ¿Qué aporta Roma a la arquitectura griega? :: El arco, la bóveda y el hormigón, que permiten grandes espacios interiores.
guia: Un edificio de Madrid con columnas y piedra. ¿Es griego?
ver: obra prado~ | m 5 8 93 37 ambar | m 5 50 90 34 azul ^0
paso: ¿Qué dato lo aclara? | la fecha y el uso => Se empieza en 1785: el lenguaje es clásico; el edificio, no. | las columnas de arriba => Las usan muchas épocas. | el color de la piedra => Depende de la cantera.
paso: ¿Cómo lo llamas? | neoclásico => Vuelve a lo clásico por razón y orden. | renacentista => Es de los siglos XV y XVI. | románico => Usa muro grueso y pocos huecos.
paso: ¿Por qué volvía a lo clásico? | por la razón ilustrada => Orden, claridad y utilidad pública. | por la fe de la Edad Media => Eso buscará el neogótico. | por la moda de lo exótico => Eso es el orientalismo.
fin: Un mismo vocabulario cambia de significado con la época.

# regresos-clasicos | Cuatro regresos de lo clásico | Lo clásico y sus regresos
idea: Renacimiento, Neoclasicismo, plazas vacías y citas con humor: cada época vuelve por algo distinto.
## Primer regreso: Renacimiento
% obra tempietto | m 15 58 73 30 azul columnas en círculo | m 28 5 44 35 ambar cúpula | l 50 4 50 96 rojo todo gira alrededor de un punto
- **Bramante** toma columnas y cúpula de Roma y las ordena con el compás. ^2
- El templete es pequeño, pero se copió en todo el mundo.
## Segundo regreso: Neoclasicismo
% obra horacios | m 4 30 36 64 azul líneas rectas, como una fachada | l 50 98 50 30 ambar tres arcos, tres grupos
- **David** cuenta una historia romana para hablar de su presente: el deber. ^0
- Razón, virtud y contornos limpios contra las curvas del Rococó. ^1
- En escultura, Canova; en Madrid, el **Museo del Prado**, de Juan de Villanueva.
## Tercer regreso: la plaza vacía
% dib 100 56 | poli ambar 0,34 100,34 100,56 0,56 & poli papel 6,8 34,16 34,38 6,46 & poli tinta 8.5,44.5 8.5,26.0 8.8,24.7 9.5,23.5 10.7,22.8 12.0,22.5 13.3,22.8 14.5,23.5 15.2,24.7 15.5,26.0 15.5,43.0 & poli tinta 18.0,41.8 18.0,26.0 18.2,24.9 18.8,23.9 19.8,23.3 20.9,23.1 22.0,23.3 23.0,23.9 23.6,24.9 23.8,26.0 23.8,40.6 & poli tinta 26.0,39.8 26.0,26.0 26.2,25.1 26.7,24.3 27.5,23.8 28.4,23.6 29.3,23.8 30.1,24.3 30.6,25.1 30.8,26.0 30.8,38.8 & t 82 8 arcos | poli tinta 58,38 63,38 92,50 80,50 & fig 60 28 20 papel estatua & t 82 14 una estatua | t 82 20 y nadie más
- **De Chirico**, hacia 1914: arcos, estatuas y sombras largas. ^1
- Todo es clásico y todo inquieta. La perspectiva no cuadra. ^2
- Es la **pintura metafísica**, y prepara el surrealismo.
- Este dibujo es un esquema, no un cuadro suyo.
pre: Una plaza con arcos, una estatua y sombras larguísimas a mediodía. ¿Qué te inquieta? | Que nada cuadra => De Chirico usa lo clásico para desorientar. | Que está sucia => Está limpia y vacía. | Que es muy moderna => Todo lo que hay es clásico.
## Cuarto regreso: la cita
% dib 100 56 | poli rosa 36,18 64,18 64,50 36,50 & linea 42 20 42 48 & linea 47 20 47 48 & linea 53 20 53 48 & linea 58 20 58 48 & t 50 54 un rascacielos de oficinas | poli naranja 36,18 36,11 47,4 47,10 53,10 53,4 64,11 64,18 & t 82 12 un frontón roto | t 82 18 como el de un armario
- La **posmodernidad**, desde los años 70, pone columnas y frontones como quien hace una cita. ^1
- A veces con humor: un rascacielos con remate de mueble antiguo. ^2
! Usar «clásico» como sinónimo de «antiguo».
parejas: Obra y arquitecto | Partenón = Ictino y Calícrates ; Cúpula de Florencia = Brunelleschi ; Museo del Prado = Juan de Villanueva ; Templete de San Pietro in Montorio = Bramante
orden: Lo clásico vuelve | Renacimiento: proporción y perspectiva, siglo XV > Neoclasicismo: David y Canova, siglo XVIII > Pintura metafísica: De Chirico, siglo XX > Posmodernidad: columnas como cita
escribe: Explica dos regresos de lo clásico en la historia del arte. | Renacimiento: el ser humano como medida, proporción y perspectiva ; Neoclasicismo: razón y virtud; David y Canova ; Pintura metafísica de De Chirico: plazas vacías ; Posmodernidad: cita con humor, como la Piazza d'Italia
* ¿Qué añade De Chirico a lo clásico? | inquietud => Arcos y estatuas en plazas sin nadie. | alegría => Son espacios silenciosos. | realismo => Las perspectivas no cuadran.
* ¿Para qué usa David una historia romana? | para hablar del deber en su época => Pinta poco antes de la Revolución francesa. | para decorar un templo romano => Es un cuadro del siglo XVIII. | para enseñar arqueología => No es un estudio científico.
* ¿Qué ordena Bramante en su templete? | columnas y cúpula => Vocabulario romano con compás renacentista. | hierro y vidrio => Son del siglo XIX. | gárgolas y agujas => Son del gótico.
* Un rascacielos acaba en un frontón partido, casi de broma. ¿De qué momento es? | de la posmodernidad => Cita lo clásico con humor. | del Renacimiento => No había rascacielos. | del Neoclasicismo => Se lo tomaba en serio.
? ¿Qué es la pintura metafísica? :: La de Giorgio de Chirico: plazas vacías, arcos y estatuas que inquietan.
? ¿Quién proyectó el edificio del Museo del Prado? :: Juan de Villanueva, en estilo neoclásico.
? ¿Quién pintó *El juramento de los Horacios*? :: Jacques-Louis David, en 1784.

# espacio | Antes de la perspectiva | Pintar el espacio
idea: Egipto pinta lo que sabe, la Edad Media pinta quién manda y Giotto pone los pies en el suelo.
## El problema
% dib 100 56 | poli azul 12,20 34,20 34,42 12,42 & poli cielo 12,20 20,12 42,12 34,20 & poli cian 34,20 42,12 42,34 34,42 & t 26 50 el mundo tiene fondo | flecha 48 28 58 28 & poli papel 64,8 92,8 92,44 64,44 & t 78 50 el papel, no
- Hay que meter tres dimensiones en dos. ^1
- Cada época ha encontrado su truco. Ninguno es «el bueno».
## Egipto: cada parte, por su mejor lado
% obra nebamun | m 54 14 14 14 ambar la cara, de perfil | m 47 25 32 14 azul el pecho, de frente | m 44 53 34 23 rojo las piernas, de perfil
- De perfil se reconoce una nariz; de frente, unos hombros. ^1
- No es torpeza: es querer que se entienda todo. ^2
- El más grande es el más importante.
## Edad Media: el tamaño es rango
% obra tahull | m 22 6 56 80 ambar Cristo, enorme | m 4 12 22 30 azul & m 74 10 22 32 azul los demás, pequeños | f 22 6 56 80 sin suelo ni fondo: es el cielo
- Importa quién es, no dónde está. ^1
- El fondo plano o de oro dice que aquello no es este mundo. ^2
pre: En una tabla medieval, la Virgen es más grande que los árboles y las casas. ¿Por qué? | Porque es la más importante => El tamaño es rango. | Porque está más cerca => No hay cerca ni lejos. | Porque los árboles son bajos => No copia medidas reales.
## Giotto pone los pies en el suelo
% obra giotto | m 40 72 20 22 azul de espaldas: ocupa un sitio | l 97 38 20 74 rojo la roca baja hacia los rostros
- Hacia 1305, las figuras ya **pesan**. ^0
- Aún no hay perspectiva exacta, pero hay un lugar. ^1
! Decir que el arte medieval «no sabía» hacer perspectiva: buscaba otra cosa.
clasifica: ¿Cómo resuelven el espacio? | Egipto: cada parte por su mejor lado, sin fondo ; Edad Media: fondo de oro, tamaño según el rango ; Giotto: figuras con peso, un lugar reconocible
escribe: Explica cómo se representa el espacio en Egipto, en la Edad Media y en Giotto. | Egipto: cada parte por su lado más claro, sin profundidad ; Edad Media: tamaño según importancia y fondo dorado ; Giotto: volumen, suelo y arquitecturas donde caben las figuras ; No es torpeza: cada época quiere contar algo distinto
* ¿Por qué esta figura tiene el pecho de frente y la cara de perfil? | por claridad => Cada parte, por su lado más reconocible. | por falta de técnica => Se repitió tres mil años a propósito. | por el movimiento => La postura es solemne y fija.
ver: obra nebamun~ | m 47 25 32 14 azul & m 54 14 14 14 ambar ^1
* ¿Por qué el faraón es más grande que los demás? | porque importa más => Es la perspectiva jerárquica. | porque está más cerca => Egipto no usa la distancia. | porque era más alto => No es un dato real.
* ¿Qué indica un fondo dorado en una pintura medieval? | un lugar sagrado => No es este mundo. | una puesta de sol => No representa un paisaje. | una sala con lámparas => No hay espacio real.
* ¿Qué novedad traen las figuras de Giotto? | tienen peso y volumen => Pisan un suelo. | tienen punto de fuga exacto => Falta un siglo para eso. | aparecen desnudas y solas => Van vestidas y en grupo.
? ¿Qué es la perspectiva jerárquica? :: Dibujar más grande al personaje más importante, no al que está más cerca.
? ¿Por qué se pintaba en Egipto el rostro de perfil y el torso de frente? :: Para mostrar cada parte por donde mejor se reconoce.
? ¿Qué aportó Giotto a la pintura hacia 1305? :: Figuras con peso en un espacio creíble, aunque sin perspectiva exacta.

# perspectiva | Punto de fuga y aire | Pintar el espacio
idea: Un punto a la altura de tus ojos y, más tarde, el aire que borra lo lejano.
## Renacimiento: un punto y se acabó
% obra trinidad | l 24 16 50 68 rojo & l 36 8 50 68 rojo & l 64 8 50 68 rojo & l 76 16 50 68 rojo todas se juntan aquí | f 16 2 68 26 una bóveda que no existe
- **Brunelleschi** lo descubre, **Alberti** lo escribe, Masaccio lo pinta. ^0
- El **punto de fuga** está a la altura de tus ojos. ^0
- El cuadro se convierte en una ventana. ^1
## Cómo se construye
% fuga frontal
- Una línea de horizonte, a la altura de los ojos.
- Un punto en ella: allí van las líneas que se alejan.
- Lo que está de frente no se deforma: solo se hace pequeño.
pre: Dibujas un pasillo y una puerta que está justo de frente, al fondo. ¿Cómo la pintas? | Rectangular y pequeña => De frente no se deforma, solo encoge. | En forma de trapecio => Eso pasa con las de los lados. | Del mismo tamaño que la primera => Lo lejano se hace pequeño.
@ fuga
## Barroco: el aire también se pinta
% obra meninas | m 58 68 36 28 verde cerca: nítido | f 36 44 28 20 lejos: borroso y con menos color | l 57 57 40 90 ambar luz desde el fondo
- La **perspectiva aérea**: con la distancia, los contornos se deshacen. ^1
- El Barroco también saca el cuadro del marco: tú estás donde los reyes. ^2
! Poner el punto de fuga en cualquier sitio: va en la línea del horizonte, a la altura de los ojos.
orden: Dibujar una calle en perspectiva | Traza el horizonte > Marca el punto de fuga > Lleva a él las líneas que se alejan > Dibuja de frente lo que está de cara
escribe: Explica la perspectiva lineal y la aérea con un ejemplo de cada una. | Lineal: las paralelas se juntan en un punto de fuga ; *La Trinidad*, de Masaccio, o *La última cena*, de Leonardo ; Aérea: lo lejano, más claro, azulado y borroso ; *Las meninas*, de Velázquez
* ¿Dónde se juntan estas líneas? | en el punto de fuga => Está en la cabeza de Jesús. | en el centro de la mesa => Míralas: pasan por encima. | en el borde del cuadro => Van hacia dentro.
ver: obra cena~ | l 14 4 50 48 rojo & l 86 4 50 48 rojo & l 3 22 50 48 rojo & l 97 22 50 48 rojo ^0
* Las montañas del fondo se ven azuladas y borrosas. ¿Qué recurso es? | perspectiva aérea => El aire se interpone. | perspectiva lineal => Usa puntos de fuga. | perspectiva jerárquica => Usa el tamaño como rango.
* ¿Quién escribió las reglas de la perspectiva para pintores? | Alberti => Brunelleschi las descubre y Masaccio las pinta. | Giotto => Pintó un siglo antes. | Velázquez => Es del siglo XVII.
* Si te agachas, ¿qué pasa con la línea del horizonte? | baja contigo => Está siempre a la altura de tus ojos. | sube => Va con tu mirada, no al revés. | desaparece => Sigue ahí.
? ¿Qué es un punto de fuga? :: El lugar del cuadro donde se juntan las líneas que en la realidad son paralelas y se alejan.
? ¿Qué es la perspectiva aérea? :: Dar profundidad con el aire: lo lejano se ve más borroso, más claro y con menos color.
? ¿Quién escribió el primer tratado sobre la perspectiva en pintura? :: Leon Battista Alberti, en 1435.

# sin-fuga | Sin punto de fuga: Asia, Cézanne y el cubismo | Pintar el espacio
idea: El ojo puede pasear por la escena, inclinar una mesa o rodear una guitarra.
## China y Japón: sin punto de fuga
% obra hiroshige | l 2 78 98 52 azul líneas que no se juntan | m 0 50 98 40 ambar visto desde arriba
- Vista alta y líneas **paralelas**. ^1
- El ojo pasea por la escena en vez de mirar por una ventana.
- Cuando estas estampas llegan a París, los impresionistas se quedan boquiabiertos.
## Cézanne inclina la mesa
% obra cesta | m 10 50 78 48 azul la mesa no cuadra a los dos lados | m 5 10 40 40 ambar la cesta, desde arriba | m 43 2 11 48 rojo la botella, torcida
- Cada cosa está vista desde un sitio distinto. ^2
- No quiere copiar la mesa: quiere **construir** el cuadro.
## El cubismo gira alrededor
% dib 100 56 | poli azul 10,16 26,16 24,38 12,38 & t 18 46 de frente | bola 50 27 9 ambar & t 50 46 desde arriba | poli verde 74,18 88,18 86,38 76,38 & arco 88 27 5 -90 90 verde & t 82 46 de lado | ! poli azul 34,12 54,16 50,44 38,40 & poli verde 52,18 70,14 66,42 50,40 & bola 52 14 9 ambar & T 50 53 una taza, las tres vistas a la vez
- **Picasso** y **Braque** siguen a Cézanne: varios puntos de vista en un solo cuadro. ^3
- **Analítico**: el objeto roto en facetas, casi sin color.
- **Sintético**: pegan periódico y papel pintado. Nace el ***collage***.
pre: Una guitarra en trozos grises y marrones, vista por todos lados. ¿Qué cubismo es? | Analítico => Rompe el objeto, casi sin color. | Sintético => Pegaría papel y usaría colores. | Ninguno => Varios puntos de vista a la vez es cubismo.
## Fuera de Europa
% obra benin | m 41 49 18 26 ambar el rey, en el centro y más grande | m 0 0 98 98 azul placas de latón del palacio
- **Benín**, en la actual Nigeria: jerarquía por tamaño, como en Egipto. ^0
- En América, mayas, incas y aztecas trabajan piedra, tejido y oro con formas llenas de símbolos.
- Las máscaras africanas, de uso ritual, impresionaron a Picasso.
! Decir que el cubismo es abstracto: el objeto sigue ahí, visto desde varios lados.
> Analizar la representación del espacio en dos obras de épocas distintas.
clasifica: Cubismos | Analítico: colores apagados, objeto casi irreconocible ; Sintético: papel pegado, colores vivos
orden: Del contorno a la faceta | Impresionismo: la luz deshace el contorno > Cézanne: planos de color > Cubismo analítico: facetas > Cubismo sintético: collage
escribe: Explica tres maneras de representar el espacio sin punto de fuga. | China y Japón: rollos que se recorren, vista alta y vacíos ; Cézanne: varios puntos de vista en una misma mesa ; Cubismo: todas las caras a la vez ; La perspectiva es una convención, no la única forma de ver
* Un cuadro lleva un trozo de periódico pegado y colores vivos. ¿Qué cubismo es? | sintético => Suma materiales reales. | analítico => Descompone, casi sin color. | órfico => Trabaja con discos de color.
* ¿Cómo se alejan las cosas en muchas estampas japonesas? | con líneas paralelas => No se juntan en un punto. | con un punto de fuga => Es el sistema del Renacimiento. | con sombras largas => Casi no hay sombras.
* ¿Qué se propone Cézanne con su mesa inclinada? | construir el cuadro => Junta varios puntos de vista. | copiar la mesa => Entonces no se inclinaría. | pintar un sueño => Eso es surrealismo.
* ¿Quiénes crean el cubismo hacia 1907? | Picasso y Braque => Siguen el camino de Cézanne. | Monet y Renoir => Son impresionistas. | Dalí y Magritte => Son surrealistas.
? ¿Qué son los bronces de Benín? :: Placas y cabezas del reino de Benín (actual Nigeria), muchas expoliadas por los británicos en 1897.
? ¿Qué es el *collage*? :: Pegar materiales reales en la obra; lo introducen Picasso y Braque hacia 1912.
? ¿Qué caracteriza al cubismo analítico? :: El objeto se descompone en facetas y casi no hay color.
? ¿Por qué se considera a Cézanne el puente hacia el cubismo? :: Porque reduce las cosas a planos y las mira desde varios sitios a la vez.
guia: La mesa de este cuadro parece inclinada y las manzanas, a punto de caer.
ver: obra cesta~ | m 10 50 78 48 azul | m 5 10 40 40 ambar & m 43 2 11 48 rojo | f 5 2 90 96 ^0
paso: ¿A qué se debe? | a varios puntos de vista => Le interesa construir, no copiar. | a un error de dibujo => Conocía la perspectiva de sobra. | a una mesa rota => Mira cada lado: no encajan.
paso: ¿De quién es? | de Cézanne => Finales del XIX. | de Giotto => Es del siglo XIV. | de Velázquez => Es del XVII.
paso: ¿A quién abre la puerta? | a los cubistas => Picasso y Braque lo tenían por maestro. | a los neoclásicos => Son un siglo anteriores. | a los románticos => También son anteriores.
fin: De una ventana a un objeto con sus propias reglas.

# expresion-emocion | Que la obra te toque: Bernini y Goya | Arte y emoción
idea: Mármol que siente y un fusilado con los brazos en cruz.
## Una línea de fuego
% galeria teresa Barroco: el cuerpo en éxtasis ; tresmayo Romanticismo: el miedo ; kirchner Die Brücke: la calle que angustia ; marc Der Blaue Reiter: el color que siente
- Una misma idea durante tres siglos: que la obra te **toque**. ^0
- Con la **luz**, Goya. ^1
- Con la **línea**, Kirchner. ^2
- Con el **color**, Marc. Después, Dadá (1916) y Fluxus (1962) lo harán con el propio cuerpo. ^3
## Barroco: teatro de piedra
% obra teresa | m 14 4 72 34 ambar una ventana escondida ilumina la escena | f 50 42 32 26 el rostro, fuera de sí | l 30 82 80 44 rojo pliegues que tiemblan
- **Bernini** no esculpe a una santa: esculpe lo que siente. ^1
- Luz dirigida, diagonal, instante máximo. ^2
- En pintura hace lo mismo **Caravaggio** con la sombra.
pre: Bernini elige a David justo mientras lanza la piedra. ¿Qué instante habría elegido Miguel Ángel? | El de antes => Su David está quieto y pensando. | El mismo => Eso es lo barroco: el giro. | El de después => Lo hicieron otros, con la cabeza de Goliat.
## Romanticismo: el miedo, sin rostro
% obra tresmayo | f 20 34 30 46 una víctima con luz y con cara | m 46 40 52 48 azul un pelotón sin rostro
- **Goya** ilumina a quien va a morir y borra a quien dispara. ^1
- Pincelada suelta, color de tierra, nada de héroes a caballo.
! Decir que el Barroco es solo adorno: usa la luz y la diagonal para emocionar.
orden: La emoción manda | Barroco: Bernini y Caravaggio > Romanticismo: Goya, Turner y Delacroix > Fauvismo y Die Brücke, 1905 > Der Blaue Reiter, 1911 > Expresionismo figurativo: Francis Bacon
escribe: Compara cómo emocionan Bernini y Goya. | Bernini: teatro, luz escondida y gesto en su punto más alto ; Goya: soldados sin rostro y víctima iluminada ; Bernini quiere acercar a la fe; Goya, denunciar ; Los dos usan la luz para dirigir la mirada
* La luz cae solo sobre un hombre con los brazos en cruz. ¿Qué consigue? | que lo mires como a una víctima => Recuerda a un crucificado. | que se vea mejor la hora => La hora da igual. | que parezca más rico => Lleva ropa humilde.
ver: obra tresmayo~ | f 20 34 30 46 ^1
* ¿Qué instante elige Bernini para esculpir? | el de máxima emoción => El punto más alto de la historia. | el de reposo, antes de actuar => Eso hace el Renacimiento. | el del nacimiento => No es lo habitual.
* ¿Por qué Goya no enseña la cara de los soldados? | para que sean una máquina => Sin rostro no hay compasión. | por falta de tiempo => Es una decisión. | para que no los detuvieran => No es la razón.
* ¿Qué recurso comparten Caravaggio y Bernini? | la luz dirigida => Ilumina solo lo que importa. | el color plano => Eso llega con la estampa y el cartel. | la geometría pura => Eso es la abstracción.
? ¿Qué quiso hacer Goya con los soldados de *El 3 de mayo*? :: Los pintó de espaldas y sin rostro, como una máquina de matar.
? ¿Qué recursos usa el Barroco para emocionar? :: Luz dirigida, diagonales y el instante de máxima tensión.
? ¿Quién esculpió el *Éxtasis de santa Teresa*? :: Gian Lorenzo Bernini, en Roma, a mediados del siglo XVII.

# fauvismo-expresionismo | Fauvismo y expresionismo | Arte y emoción
idea: Dos grupos sueltan el color a la vez. Uno lo hace con alegría y el otro, con angustia.
## 1905: las fieras
% croma complementarios rojo :: Rojo contra verde | analogos naranja :: Naranjas que se dan la mano | calidos :: Y pintura sin mezclar, directa del tubo
- En París, un crítico llama *fauves*, «fieras», a **Matisse** y sus amigos. ^0
- Una cara puede ser verde y una playa, roja. El color ya no describe: **alegra**. ^2
- El fauvismo busca el placer de mirar.
## 1905: el puente
% obra kirchner | m 20 18 45 42 ambar caras como máscaras | m 35 30 60 68 azul hombres apretados, sin mirarse | l 10 95 70 5 rojo todo es ángulo y prisa
- **Die Brücke** («El puente») nace en Dresde. Ya en Berlín, Kirchner pinta la ciudad que agobia. ^2
- **Kirchner**: línea rota, color ácido, figuras alargadas. ^0
- Mismo año que los fauves, ánimo contrario.
## 1911: el jinete azul
% obra marc | f 8 5 57 88 azul: para Marc, lo espiritual
- En Múnich, **Der Blaue Reiter** busca algo más interior.
- **Kandinsky**, Marc y **Gabriele Münter**: color como música.
- De aquí sale la abstracción.
pre: Un cuadro ya casi no tiene cosas, solo manchas que suenan como una orquesta. ¿Adónde va Kandinsky? | A la abstracción => El color basta, como en la música. | Al realismo => Se aleja de copiar. | Al cubismo => No rompe objetos: los borra.
## Fauvismo o expresionismo
% dib 100 56 | T 25 3 París & T 75 3 Alemania & punt 50 1 50 55 gris & poli papel 4,8 46,8 46,46 4,46 & poli papel 54,8 96,8 96,46 54,46 :: El mismo paisaje, en 1905 | +poli naranja 5,9 45,9 45,28 5,28 & +poli rosa 5,28 45,28 45,45 5,45 & +bola s 36 16 4 ambar & +poli #b9d400 55,9 95,9 95,28 55,28 & +poli #4b1d6b 55,28 95,28 95,45 55,45 & +poli rojo 84,12 90,14 88,20 82,18 :: Los dos inventan el color; uno alegra y el otro choca | +curva azul 6,34 14,24 22,33 30,24 38,32 44,26 & +curva verde 12,42 18,36 24,42 30,37 36,42 & +linea 57 34 65 17 #1b1b1f & +linea 65 17 70 32 #1b1b1f & +linea 70 32 78 20 #1b1b1f & +linea 78 20 84 36 #1b1b1f & +linea 84 36 93 26 #1b1b1f :: Línea curva y suelta; línea angulosa | ico a 25 51 4.4 ambar smile & ico b 75 51 4.4 lila frown :: Alegría; angustia
- **Fauvismo** a la izquierda, **expresionismo** a la derecha. ^0
- Los dos inventan el color. ^1
- Uno lo dibuja con curvas; el otro, con picos. ^2
- La diferencia está en el **ánimo**. ^3
! Confundir el expresionismo alemán (1905) con el expresionismo abstracto (Pollock, años 40 y 50).
> Comentario de una obra expresiva: qué recurso produce qué emoción.
nombra: La mitad cálida del círculo | 1 | amarillo ; amarillo anaranjado ; naranja ; rojo anaranjado ; rojo ; rojo violáceo
clasifica: ¿Fauvismo o expresionismo? | Fauvismo: color alegre y decorativo, Matisse ; Expresionismo: angustia y líneas duras, Kirchner
escribe: Compara el fauvismo con los dos grupos expresionistas alemanes. | Fauvismo, París, 1905: Matisse, color puro y gozo ; Die Brücke, Dresde, 1905: Kirchner, formas afiladas y angustia ; Der Blaue Reiter, Múnich, 1911: Kandinsky y Marc, color espiritual ; Todos separan el color de la realidad
* Un cuadro de 1905 con una playa roja y árboles azules, muy alegre. ¿Qué es? | fauvismo => Color libre y gozoso. | expresionismo => Sería tenso. | realismo => No copia el color.
* ¿Qué grupo pintó animales de color azul? | Der Blaue Reiter => Franz Marc era uno de ellos. | Die Brücke => Pintaba la ciudad. | Fluxus => Hacía acciones.
ver: obra marc~ ^0
* ¿Qué pinta Die Brücke? | la ciudad que agobia => Línea rota y color ácido. | jardines con nenúfares => Eso es Monet. | santos sobre oro => Eso es la Edad Media.
* ¿Con qué comparaba Kandinsky el color? | con la música => Cada color suena de una manera. | con la cocina => No es su comparación. | con la arquitectura => Buscaba algo más interior.
? ¿Qué fue Die Brücke? :: El grupo expresionista fundado en Dresde en 1905, con Kirchner.
? ¿Qué fue Der Blaue Reiter? :: El grupo de Múnich, de 1911, con Kandinsky, Franz Marc y Gabriele Münter.
? ¿Por qué se llamó *fauves* a Matisse y su grupo? :: Un crítico los llamó «fieras» por sus colores violentos, en 1905.
guia: Un cuadro de 1913 con caras como máscaras y ángulos por todas partes.
ver: obra kirchner~ | m 20 18 45 42 ambar | l 10 95 70 5 rojo | f 20 18 45 42 ^0
paso: ¿Qué te dice el color? | expresa un estado de ánimo => Nadie tiene esa piel: es color emocional. | describe la luz de la calle => No hay foco que la explique. | copia los trajes de la época => Las caras también cambian.
paso: ¿Qué emoción producen esos ángulos? | tensión => La línea quebrada inquieta. | calma => La darían las horizontales. | ternura => La darían las curvas.
paso: ¿Por qué no es fauvismo? | por la angustia => El fauvismo busca el placer. | por el tamaño => El tamaño no define un estilo. | por el tema urbano => El tema solo no decide.
fin: Color, línea y clima emocional.

# dada-fluxus | Del grabado a Fluxus: contra la guerra y contra el objeto | Arte y emoción
idea: Tinta negra, recortes, gestos y cuerpos que se deshacen.
## Duelo en blanco y negro
% obra kollwitz | m 14 8 72 60 ambar todo el cuerpo es un abrazo
- **Käthe Kollwitz** graba el dolor de las madres y del hambre.
- Con tinta negra y papel basta. La expresión no necesita color. ^0
## Dadá: contra la razón
% dib 100 56 | poli papel 8,8 40,8 40,46 8,46 & bola 24 20 7 tierra & poli azul 14,28 34,28 36,46 12,46 & t 24 52 una foto | poli rojo 58,10 70,6 72,24 60,26 & bola 84 18 8 ambar & poli verde 60,32 74,30 76,46 58,48 & bola 86 38 5 azul & t 74 52 recortes de otras | ! poli papel 26,3 74,3 74,48 26,48 & poli azul 38,26 62,26 66,48 34,48 & bola 50 16 10 ambar & poli rojo 46,8 60,4 62,16 50,18 & poli verde 40,30 52,28 54,40 42,42 & bola 60 33 5 rojo & t 50 53 fotomontaje: otra verdad
- **Zúrich, 1916**, en plena guerra: si la razón ha llevado a esto, fuera la razón. ^0
- Azar, burla, objetos encontrados. ^1
- **Hannah Höch** corta fotos de revistas y monta el retrato de una sociedad rota. ^2
- Es un esquema de la técnica, no una obra suya.
## Fluxus: la obra es lo que pasa
% dib 100 56 | poli suave 6,46 94,46 94,50 6,50 & fig 30 32 28 azul mujer & t 30 54 alguien hace una acción | fig 62 34 22 ambar persona & fig 76 34 22 verde persona< & t 72 54 el público participa | flecha 44 26 54 26 rojo & flecha 54 32 44 32 rojo & t 50 8 y al acabar no queda cuadro
- Años 60: **George Maciunas** y **Yoko Ono** mezclan música, gesto y vida. ^1
- No hay objeto que vender. ^2
pre: Una obra consiste en escuchar un minuto la calle. ¿Qué se puede vender? | Nada => En Fluxus, la obra es lo que pasa. | La calle => Solo es donde ocurre. | El silencio => No hay objeto que llevarse.
## Francis Bacon: el cuerpo que se deshace
% dib 100 56 | linea 20 8 80 8 & linea 20 8 12 50 & linea 80 8 88 50 & linea 30 14 70 14 & linea 30 14 30 44 & linea 70 14 70 44 & linea 30 44 70 44 & t 50 52 una jaula de líneas | poli rosa 40,44 41,34 46,31 43,27 44,18 49,15 56,17 59,24 55,30 58,33 62,44 & curva rojo 41,20 48,27 60,19 & curva papel 43,25 50,20 58,27 & curva tinta 46,20 49,19 51,21 & curva rojo 45,29 52,31 57,26 & T 50 5 y dentro, una cara que se borra
- Después de la Segunda Guerra Mundial, el **expresionismo figurativo**: aún hay figura, pero deshecha. ^1
- La angustia ya no se cuenta: se ve en la carne.
- Es un esquema.
! Decir que dadá no significa nada: su burla es una protesta contra la guerra.
clasifica: ¿De quién se habla? | Käthe Kollwitz: grabados del dolor de las madres ; Hannah Höch: fotomontajes dadá ; Yoko Ono: acciones de Fluxus ; Francis Bacon: cuerpos deformados
escribe: Explica qué quieren Dadá y Fluxus. | Dadá, Zúrich, 1916: contra la guerra y la razón que la permitió ; Azar, absurdo, collage y objetos encontrados ; Fluxus, años sesenta: arte como acción, juego y vida diaria; Yoko Ono ; Los dos atacan la idea de obra única y cara
* ¿Qué une a dadá y Fluxus? | borran el límite entre arte y vida => Con humor y contra el mercado. | recuperan la belleza clásica => La atacan. | pintan paisajes al aire libre => Eso es el Impresionismo.
* ¿Por qué Käthe Kollwitz graba en blanco y negro? | porque basta para el dolor => La expresión no necesita color. | porque no había tintas de color => Las había. | porque copiaba fotografías => Trabaja con sus propias figuras.
* ¿Qué queda después de una acción de Fluxus? | casi nada que vender => La obra es lo que ha pasado. | una estatua de bronce => No hace objetos así. | un edificio => No es arquitectura.
* ¿Qué les pasa a las figuras de Francis Bacon? | se deforman => Aún hay cuerpo, pero deshecho. | desaparecen del todo => Sigue siendo pintura figurativa. | se vuelven geométricas => No usa retículas.
? ¿Dónde nace dadá? :: En el Cabaret Voltaire de Zúrich, en 1916.
? ¿Quién fue Hannah Höch? :: Artista dadá, pionera del fotomontaje.
? ¿Qué es Fluxus? :: Un movimiento de los años 60 que mezcla música, acción y vida cotidiana, con George Maciunas y Yoko Ono.
? ¿Qué es un fotomontaje? :: Una imagen nueva hecha con trozos de fotografías.

# real-surreal | Enseñar la realidad | Realidad, sueño y abstracción
idea: Dos obreros del tamaño de un rey y una calle pintada un rato cada mañana.
## Tres caminos
% dib 100 56 | fig 18 26 34 rojo arbol & t 18 50 enseñarla | poli cielo 36,10 64,10 64,42 36,42 & fig 50 30 20 verde arbol & fig 50 14 9 azul pez & t 50 50 soñarla | poli rojo 72,10 84,10 84,26 72,26 & poli ambar 84,26 94,26 94,42 84,42 & bola 78 36 5 azul & t 83 50 dejarla fuera
- El mismo árbol, tres actitudes. ^2
- Realismo, surrealismo y abstracción no son escalones: conviven.
## Enseñarla: Courbet
% obra picapedreros | m 14 8 28 84 azul demasiado joven | m 46 18 38 78 rojo demasiado viejo :: Sin cara y a tamaño grande
- **Realismo**, hacia 1850: gente que trabaja, sin adornos. ^1
- Lo escandaloso era el tamaño: tan grande como un rey.
## Enseñarla demasiado: hiperrealismo
% dib 100 56 | ico c 14 12 6 gris camera & poli rojo 26,34 32,24 44,16 64,16 74,25 88,28 90,38 26,38 & poli cielo 38,24 45,18.4 53,18.4 53,24 & poli cielo 55,18.4 63,18.4 69,24 55,24 & bola r1 40 38 5 tinta & bola r2 76 38 5 tinta :: El pintor parte de una foto | punt 24 14 92 14 gris & punt 24 22 92 22 gris & punt 24 30 92 30 gris & punt 24 38 92 38 gris & punt 24 46 92 46 gris & punt 24 14 24 46 gris & punt 41 14 41 46 gris & punt 58 14 58 46 gris & punt 75 14 75 46 gris & punt 92 14 92 46 gris :: Cuadrícula: la copia trozo a trozo | +curva blanco 30,31 44,28 58,31 72,28 86,32 & +bola g1 40 38 2 claro & +bola g2 76 38 2 claro & +linea 47 20 44 23 blanco & +linea 60 20 57 23 blanco & +bola f 87 31 1.6 ambar :: Detalle: reflejos, cromados, etiquetas | ico e 14 34 6 lila eye & t 14 45 demasiado & t 14 51 real :: Extrañeza: más real que lo real
- Desde finales de los 60, en Estados Unidos: escaparates, coches, cromados. ^0
- Copian la foto a cuadros. ^1
- No se dejan ni un reflejo. ^2
- Tanto detalle acaba pareciendo raro. **Antonio López** no copia fotos: pinta Madrid delante de la calle, durante años. ^3
pre: Ves un escaparate pintado con tanto detalle que marea. ¿Qué lo hace raro? | Que todo está nítido => El ojo real enfoca una cosa cada vez. | Que está mal copiado => Está copiado de más. | Que es muy grande => El tamaño no es lo que inquieta.
## La luz que cambia mientras pintas
% dib 100 56 | poli cielo 4,4 96,4 96,40 4,40 & poli claro 4,24 30,18 30,48 4,48 & poli suave 70,18 96,24 96,48 70,48 & poli tinta 30,40 70,40 90,54 10,54 & ico sol 24 12 5 ambar sun & t 50 34 una calle, a las 6:30 | mueve sol 50 9 & t 50 14 a otra hora ya no es la misma
- Para pintar una calle con la misma luz, **Antonio López** solo podía trabajar un rato cada mañana. ^0
- Por eso tardó años en un cuadro de la Gran Vía. ^1
! Usar «realista» como sinónimo de «muy detallado»: el Realismo es un movimiento que mira a la gente corriente.
parejas: ¿Qué enseña cada uno? | Courbet = obreros a tamaño de héroe ; Antonio López = una calle con la misma luz ; el hiperrealismo = cromados y reflejos
escribe: Compara el Realismo de Courbet con el hiperrealismo. | Courbet, siglo XIX: gente corriente en gran formato, con intención social ; Hiperrealismo, desde los años sesenta: parte de fotos y es frío y exacto ; Uno enseña lo que nadie quería ver; el otro nos hace dudar de la imagen ; Ejemplos: *Los picapedreros* y Richard Estes
* ¿Qué escandalizó de este cuadro en 1850? | dar tamaño de héroe a unos obreros => Lo grande se guardaba para reyes y santos. | pintar un paisaje con montañas => Era de lo más normal. | usar colores sin mezclar => Los colores son apagados.
ver: obra picapedreros~ ^0
* ¿Por qué Antonio López tardaba años en un cuadro de calle? | por buscar siempre la misma luz => Solo duraba un rato cada mañana. | por pintar de memoria => Pintaba en el sitio. | por usar piezas de mosaico => Es óleo.
* ¿Qué efecto produce el hiperrealismo? | tanto detalle que resulta extraño => Se ve más de lo que vería el ojo. | una mancha sin contornos => Eso es el impresionismo. | un orden de líneas y planos => Eso es la abstracción geométrica.
* ¿Qué temas prefiere el hiperrealismo de Estados Unidos? | escaparates y coches => Reflejos y cromados. | dioses griegos => Eso es lo clásico. | batallas antiguas => Es pintura de historia.
? ¿Qué es el hiperrealismo? :: Pintura o escultura con un detalle casi fotográfico, desde finales de los años 60.
? ¿Qué pintor realista retrató *Los picapedreros*? :: Gustave Courbet, en 1849.
? ¿En qué se diferencia el Realismo del siglo XIX del hiperrealismo? :: El Realismo denuncia o retrata a la gente corriente; el hiperrealismo copia con un detalle casi fotográfico.

# surrealismo | Soñarla: el surrealismo | Realidad, sueño y abstracción
idea: Cosas normales en un sitio imposible y una pipa que no se puede fumar.
## Soñarla: surrealismo
% dib 100 56 | poli cielo 0,0 100,0 100,30 0,30 & poli ambar 0,30 100,30 100,56 0,56 & fig 30 28 30 tierra puerta & t 30 52 una puerta en el desierto | fig 66 34 16 verde arbol & fig 66 18 12 azul pez & t 66 52 un pez que anida | bola 88 12 5 papel & T 50 6 todo nítido, nada posible
- **Manifiesto** de Breton, 1924: escuchar al inconsciente. ^2
- Dalí, Magritte, Miró, **Leonora Carrington**, **Remedios Varo**.
- Cosas normales juntas donde no deben: ahí está el truco. ^1
- El Bosco lo hacía cuatro siglos antes; los surrealistas lo adoraban.
## Dos maneras de soñar
% dib 100 56 | poli papel 4,6 46,6 46,42 4,42 & +curva k 8,30 14,14 20,32 26,12 32,30 24,36 14,26 28,20 40,14 36,34 42,24 & +bola a 18 20 1.6 rojo & +bola b 38 28 2.2 azul & +bola c 28 32 1.4 ambar & t 25 50 la mano va sola :: Automatismo: Miró, Masson | poli #8fc3ea 54,6 96,6 96,30 54,30 & poli #d9b26a 54,30 96,30 96,42 54,42 & +fig p 64 27 24 tierra puerta & +fig z 83 15 7 naranja pez & +ico n 78 26 4 claro cloud & t 75 50 el sueño, con detalle :: Imagen de sueño: Dalí, Magritte
- **Automatismo**: dibujar sin que la razón mande. ^0
- O contar el sueño con dibujo de academia: escenas imposibles, pintadas con todo cuidado. ^1
pre: Un pintor cierra los ojos y deja correr el lápiz. Otro pinta un reloj blando con todo detalle. ¿Qué comparten? | Que buscan el sueño => Uno sin control, otro contándolo. | Que copian la realidad => Ninguno lo hace. | Que usan automatismo => Solo lo usa el primero.
## Esto no es una pipa
% dib 100 56 | poli papel 14,4 86,4 86,50 14,50 & poli tierra 26,16 38,16 38,28 62,22 74,20 74,23 62,27 40,36 28,34 & t 50 44 Esto no es una pipa | flecha 82 16 72 20 rojo & T 50 10 es un dibujo de una pipa
- **Magritte** pinta una pipa y escribe que no lo es. ^0
- Tiene razón: no se puede fumar. ^1
- Imagen, palabra y cosa son tres cosas distintas. El surrealismo también piensa.
- Es un esquema del cuadro *La traición de las imágenes* (1929).
! Llamar surrealista a cualquier imagen rara: el surrealismo busca el inconsciente.
> Identificar y comparar tres maneras de tratar la realidad.
clasifica: ¿Quién es? | Surrealista: Magritte, Remedios Varo ; Abstracto: Mondrian, Rothko ; Hiperrealista: Richard Estes, Chuck Close
escribe: Explica las dos maneras de pintar surrealista y comenta *La traición de las imágenes*. | Automatismo: dejar que salga solo; Miró, Masson ; Sueño pintado con detalle: Dalí, Magritte ; Magritte pinta una pipa y escribe que no lo es: es una imagen ; Freud y el inconsciente; manifiesto de Breton, 1924
* Un piano lleno de hormigas flota en una playa, pintado con todo detalle. ¿Qué es? | surrealismo => Cosas reales en un lugar imposible. | realismo => No podría pasar. | abstracción => Se reconocen los objetos.
* ¿Qué intenta el automatismo? | dibujar sin control => Que la razón no mande. | copiar con máquinas => No tiene que ver con aparatos. | repetir un modelo => Es lo contrario.
* «Esto no es una pipa.» ¿Por qué tiene razón Magritte? | porque es una imagen => No se puede fumar. | porque es un sombrero => Está pintada una pipa. | porque está rota => No lo está.
* ¿De quién viene la idea de escuchar al inconsciente? | de Freud => Breton lo leyó antes de escribir su manifiesto. | de Newton => Estudió la luz y la gravedad. | de Platón => No habla del inconsciente.
? ¿Qué es el automatismo surrealista? :: Crear sin control de la razón, dejando salir el inconsciente.
? ¿Quién es Remedios Varo? :: Pintora surrealista española que trabajó en México.
? ¿Quién escribió el *Manifiesto del surrealismo* de 1924? :: André Breton.
guia: Un cuadro muestra una pipa y debajo pone «Esto no es una pipa».
ver: dib 100 56 | poli papel 14,4 86,4 86,50 14,50 & poli tierra 26,16 38,16 38,28 62,22 74,20 74,23 62,27 40,36 28,34 & t 50 44 Esto no es una pipa | flecha 82 14 72 20 rojo & T 50 10 una imagen | t 74 37 la cosa no está | T 50 53 Magritte, 1929 ^0
paso: ¿Qué estás viendo en realidad? | pintura sobre un lienzo => No se puede fumar. | una pipa de madera => Prueba a cogerla. | un anuncio de tabaco => No vende nada.
paso: ¿Qué cuestiona? | el lazo entre imagen y cosa => Y entre palabra y cosa. | la salud de quien fuma => No va de eso. | la perspectiva clásica => La pipa está bien dibujada.
paso: ¿De qué movimiento es? | del surrealismo => Es de Magritte. | del hiperrealismo => Llegó cuarenta años después. | del suprematismo => No pinta objetos.
fin: Descripción, idea y movimiento. El surrealismo también piensa.

# abstraccion | Ordenarla: la abstracción | Realidad, sueño y abstracción
idea: Un árbol que pierde ramas hasta quedarse en líneas.
## Del árbol a la abstracción
% galeria arbol-r 1908: un árbol rojo ; arbol-g 1911: un árbol gris, en curvas ; arbol-f 1912: casi solo ritmo ; mondrian 1930: rectas y primarios
- **Mondrian** quita un poco en cada cuadro. ^2
- Al final no queda árbol: queda su orden. ^3
## Abstraer no es una sola cosa
% obra kandinsky | l 14 16 88 70 ambar lírica: color y ritmo, como música | ! f 30 30 34 46 ningún objeto que reconocer
- **Lírica** (Kandinsky): emoción. ^0
- **Geométrica** (Mondrian): orden.
- **Suprematismo** (Malévich): lo mínimo, un cuadrado.
- **Gestual** (Pollock): el movimiento del brazo.
- **Campos de color** (Rothko): un color que te envuelve.
## El gesto y el campo
% dib 100 56 | poli papel 4,6 46,6 46,44 4,44 & curva tinta 6,20 16,10 22,34 32,12 44,30 & curva rojo 8,38 18,26 26,40 38,22 44,14 & curva azul 6,12 20,22 28,16 40,38 & t 25 51 gestual: gotear y moverse | poli rojo 56,4 94,4 94,46 56,46 & poli naranja 59,7 91,7 91,24 59,24 & poli lila 59,28 91,28 91,43 59,43 & t 75 51 campos: color inmenso
- **Pollock** pone el lienzo en el suelo y camina alrededor, goteando pintura. ^0
- **Rothko** pinta rectángulos enormes de bordes borrosos. ^1
- Son esquemas. Los dos, en el Nueva York de los años 40 y 50.
pre: Te pones muy cerca de un lienzo enorme con dos rectángulos borrosos. ¿Qué quería Rothko? | Que te rodeara el color => Por eso los hace tan grandes. | Que buscaras una figura => No hay ninguna escondida. | Que contaras las gotas => Las gotas son de Pollock.
## La que llegó antes
% obra klint | m 26 16 60 36 ambar formas que crecen | m 38 52 40 38 azul letras, espirales, pétalos
- La sueca **Hilma af Klint** pinta cuadros abstractos ya en **1906**. ^1
- Pidió que no se enseñaran hasta veinte años después de su muerte. Por eso los libros la olvidaron.
! Buscar «qué se parece» en una obra abstracta.
parejas: Tipos de abstracción | Kandinsky = lírica ; Mondrian = geométrica ; Pollock = gestual ; Rothko = campos de color
escribe: Explica dos caminos hacia la abstracción y qué aportó Hilma af Klint. | Mondrian simplifica el árbol hasta líneas y colores primarios ; Kandinsky busca una emoción como la de la música ; Tras 1945: gesto de Pollock y campos de color de Rothko ; Af Klint hizo obras abstractas desde 1906, antes que ellos, y casi no se conocieron
* ¿Qué busca la abstracción? | emocionar u ordenar sin representar => Como la música sin letra. | esconder un objeto para que lo adivines => No es un acertijo. | copiar la realidad con más detalle => Eso es el hiperrealismo.
ver: obra kandinsky~ ^0
* Rectas negras y colores primarios. ¿Qué abstracción es? | geométrica => Es de Mondrian. | gestual => No se ve el movimiento del brazo. | lírica => No hay curvas ni manchas.
ver: obra mondrian~ ^0
* ¿Qué hace Mondrian cuadro a cuadro con el árbol? | le quita detalles => Hasta dejar su orden. | lo pinta más grande => El tamaño no es lo importante. | lo llena de hojas => Es lo contrario.
* ¿Qué pinta Rothko? | grandes campos de color => Rectángulos de bordes borrosos. | hilos de pintura goteada => Eso es Pollock. | un cuadrado negro solo => Eso es Malévich.
? ¿Quién pintó cuadros abstractos ya en 1906? :: La sueca Hilma af Klint, antes que Kandinsky.
? ¿Qué es el suprematismo? :: La abstracción de Malévich: formas geométricas mínimas, como su *Cuadrado negro*.
? ¿Cómo pintaba Jackson Pollock? :: Goteando pintura sobre un lienzo extendido en el suelo.

# diseno-arquitectura | Hierro, vidrio y la línea que crece | Diseño y arquitectura
idea: Un invernadero gigante, una torre de quita y pon y una casa sin rectas.
## Cien años de cambios
% galeria cristal 1851: hierro y cristal ; eiffel 1889: hierro a la vista ; casa-batllo 1906: la curva ; bauhaus 1926: la función ; chrysler 1930: Art Déco
- Primero cambian los **materiales**: el Crystal Palace se monta con piezas. ^0
- La torre Eiffel no esconde su esqueleto. ^1
- Después, las **formas**: Gaudí las ondula. ^2
- La Bauhaus quita todo adorno. ^3
- Y el Art Déco lo devuelve, geométrico y brillante. ^4
## Hierro y vidrio
% obra cristal | m 18 26 80 14 ambar piezas iguales, hechas en fábrica | m 58 18 16 22 azul vidrio en lugar de muro
- **Paxton**, 1851: un invernadero gigante, montado en meses. ^0
- Lo hizo un jardinero, no un arquitecto. ^1
## La torre que iban a desmontar
% obra eiffel | l 24 86 48 8 rojo & l 76 86 48 8 rojo su forma sale del viento | f 38 14 24 42 la estructura, a la vista
- 1889. Se levantó para una exposición, por veinte años. ^0
- El hierro ya no se esconde: es la belleza. ^1
pre: En 1889 algunos artistas firman contra una torre «inútil». ¿Qué les molestaba? | El hierro a la vista => Hasta entonces se escondía. | La piedra tallada => No lleva. | Que fuera antigua => Era lo más nuevo de París.
## Modernismo: la línea que crece
% obra metro | m 35 30 33 12 ambar hasta las letras son plantas | m 28 8 47 30 azul un tejado como un ala
- **Guimard** en París, **Horta** en Bruselas, **Gaudí** en Barcelona. ^1
- Curva, naturaleza y artesanía de lujo.
- Es una respuesta a los objetos feos y repetidos de la fábrica.
## La casa sin rectas
% obra casa-batllo | m 7 19 93 13 azul barandillas como antifaces | m 8 53 22 29 ambar columnas como huesos
- **Gaudí** no decora la fachada: la modela. ^1
! Decir que el Modernismo es lo mismo que el Movimiento Moderno: uno adorna, el otro quita.
> Análisis de un objeto o edificio: forma, función, material y época.
orden: Del vidrio a la curva | Crystal Palace, 1851 > Torre Eiffel, 1889 > Bocas de metro de Guimard, hacia 1900 > Casa Batlló, 1906
escribe: Compara la arquitectura del hierro con el Modernismo. | Hierro y vidrio: piezas en serie, montaje rápido y estructura a la vista; Crystal Palace, 1851 ; Torre Eiffel, 1889: pensada para desmontarse ; Modernismo: línea curva, artesanía y naturaleza; Horta, Gaudí ; Los dos rechazan copiar estilos antiguos
* ¿De qué estilo es esta entrada de metro? | Art Nouveau => Curvas y formas de planta. | Art Déco => Sería geométrica. | Bauhaus => No tendría adorno.
ver: obra metro~ ^0
* ¿Qué era por dentro el Crystal Palace? | un invernadero gigante => Piezas de hierro y vidrio montadas en meses. | un palacio de cristal de reyes => Fue para una exposición. | una estación de tren => Usaban la misma técnica, pero no lo era.
* ¿Qué escandalizó al principio de la torre Eiffel? | que el hierro quedara a la vista => Parecía una obra sin terminar. | que fuera demasiado baja => Fue la construcción más alta del mundo. | que tuviera vidrieras => No las tiene.
* ¿De dónde toma sus formas Gaudí? | de la naturaleza => Huesos, conchas, plantas. | de las máquinas => Eso le interesa al futurismo. | de los templos griegos => Eso es el Neoclasicismo.
? ¿Quién diseñó las bocas de metro modernistas de París? :: Hector Guimard, hacia 1900.
? ¿Qué edificio de hierro y vidrio se levantó en Londres en 1851? :: El Crystal Palace, de Joseph Paxton, para la Exposición Universal.
? ¿Por qué fue importante el Crystal Palace de 1851? :: Mostró que con piezas de hierro y vidrio se podía levantar un edificio enorme en pocos meses.

# bauhaus | La Bauhaus | Diseño y arquitectura
idea: Un tubo como el de una bicicleta y una escuela donde el arte y la fábrica se dan la mano.
## Bauhaus: que lo pueda tener cualquiera
% obra bauhaus | m 13 18 35 60 azul pared de cristal: el taller necesita luz | m 52 6 30 78 ambar cada parte, según su uso
- **Walter Gropius** la funda en Weimar en **1919**: arte, artesanía e industria, juntos. ^1
- Pasa por Dessau y Berlín. Los nazis fuerzan su cierre en **1933**.
- Allí trabajan **Marianne Brandt** (metal) y **Anni Albers** (tejido).
## Una silla con tubo de bicicleta
% dib 100 56 | curva tinta 30,10 33,28 36,32 58,31 62,33 62,47 59,50 30,50 & curva tinta 44,4 47,22 50,26 72,25 76,27 76,41 73,44 44,44 & t 52 55 tubo de acero, de una pieza | poli rojo 37,32 57,31 71,25 51,26 & poli rojo 30.5,13 44.5,7 46.5,20 32.5,26 & t 82 12 rejilla o cuero | flecha 52 46 52 36 azul & t 88 34 sin patas atrás
- **Marcel Breuer** dobla tubo de acero, como el del manillar de su bici. La primera, la **Wassily**, es de 1925. ^0
- Ligera, fabricable en serie, fácil de limpiar. ^1
- En esta, de hacia 1928, el asiento vuela: el acero aguanta sin patas detrás. ^2
pre: Una silla se sostiene solo por delante y tú pareces flotar. ¿Qué lo permite? | El tubo de acero => Aguanta doblado, sin patas detrás. | La madera maciza => Se partiría. | El asiento blando => El asiento no la sostiene.
## Curva contra recta
% dib 100 56 | curva verde 8,40 10,28 18,22 24,12 34,9 38,17 31,22 27,16 & curva verde 12,40 20,32 32,33 40,26 & curva #0a5c3a 16,40 26,38 36,40 43,34 & bola f1 27 16 2.6 rojo & bola f2 40 26 3 lila & bola f3 43 34 2.4 rojo & bola f4 14 25 2 ambar & t 24 46 modernismo & t 24 52 a mano y con adorno :: Todo se curva y se llena de plantas | poli rojo 56,40 56,24 72,24 72,40 & poli azul 73,40 73,12 84,12 84,40 & bola c 91 33 6.6 ambar & linea 56 20 72 20 tinta & t 75 46 Bauhaus & t 75 52 en serie y sin adorno :: Rectas, círculos y nada que sobre
- Los dos quieren unir arte y vida. ^1
- Uno llena; el otro quita. ^1
! Llamar estilo Bauhaus a todo lo que es blanco y cuadrado: fue una escuela, de 1919 a 1933.
nombra: La silla de tubo | 2 | tubo de acero, de una pieza ; rejilla o cuero ; sin patas atrás
escribe: Explica qué fue la Bauhaus y comenta la silla Wassily. | Escuela alemana, 1919-1933, fundada por Gropius en Weimar; después, Dessau y Berlín ; Une arte, artesanía e industria ; Silla de Breuer, 1925-1926: tubo de acero, como el de una bicicleta ; Ligera, en serie y sin adorno; la cerró la presión nazi
* ¿Qué buscaba la Bauhaus? | unir arte e industria => Buen diseño que se pudiera fabricar. | volver a la Edad Media => Eso atraía a William Morris. | decorar palacios => Quería objetos para todos.
ver: obra bauhaus~ ^0
* ¿De dónde sacó Breuer la idea de su silla? | del manillar de su bicicleta => Tubo de acero doblado. | de un trono antiguo => No lleva adornos. | de una rama curva => Eso es el Modernismo.
* ¿Qué ventaja tiene una silla de tubo? | se fabrica en serie => Ligera y barata de repetir. | es única => Es lo contrario de su idea. | imita una planta => No imita nada.
* ¿Qué separa al Modernismo de la Bauhaus? | uno llena y la otra quita => Los dos quieren unir arte y vida. | uno es ruso y la otra, japonesa => Los dos nacen en Europa occidental. | uno pinta y la otra esculpe => Los dos hacen objetos y edificios.
? ¿Quién fundó la Bauhaus? :: Walter Gropius, en Weimar, en 1919.
? ¿Por qué cerró la Bauhaus en 1933? :: Por la presión de los nazis, que consideraban degenerado el arte moderno.
? ¿Quién fue Anni Albers? :: Artista textil formada en la Bauhaus, que convirtió el tejido en arte moderno.
guia: Una silla de los años 20, sin un solo adorno.
ver: dib 100 56 | curva tinta 30,10 33,28 36,32 58,31 62,33 62,47 59,50 30,50 & curva tinta 44,4 47,22 50,26 72,25 76,27 76,41 73,44 44,44 & poli rojo 37,32 57,31 71,25 51,26 & poli rojo 30.5,13 44.5,7 46.5,20 32.5,26 | flecha 90 36 78 36 azul & t 90 32 acero | t 12 32 en serie & flecha 16 36 28 42 azul | T 66 8 Bauhaus ^0
paso: ¿Qué material manda? | el acero => Tubo doblado, como el de una bicicleta. | la madera tallada => No hay ni una pieza. | el hierro forjado => Eso es del Modernismo.
paso: ¿Cómo se fabrica? | en serie, con piezas iguales => Pensada para la industria. | a mano, una a una => Eso haría un taller modernista. | con molde de piedra => No tendría sentido.
paso: ¿De qué escuela es? | de la Bauhaus => La diseñó Marcel Breuer. | del Art Nouveau => Llevaría curvas vegetales. | del Art Déco => Sería de lujo.
fin: Material industrial, forma honesta: función, material y economía.

# movimiento-moderno | Movimiento Moderno, Déco y orgánica | Diseño y arquitectura
idea: Pilares que liberan el muro, geometría con joyas y una casa encima de la cascada.
## Cinco puntos para una casa
% dib 100 56 | poli verde 0,48 100,48 100,56 0,56 & linea 14 32 14 48 & linea 30 32 30 48 & linea 46 32 46 48 & linea 62 32 62 48 & t 84 42 1. pilotes | poli papel 6,16 70,16 70,32 6,32 & t 38 28 2 y 3. planta y fachada libres | poli azul 8,18 68,18 68,23 8,23 & t 84 20 4. ventana & t 84 25 alargada | poli verde 12,12 64,12 64,16 12,16 & t 38 7 5. terraza jardín
- **Le Corbusier**: si unos pilares sostienen, el muro queda libre. ^1
- La ventana puede correr de lado a lado: **ventana alargada**. ^2
- Y el tejado se usa: **terraza jardín**. ^3
- Es un esquema de la Villa Saboya (1931).
## Mies: menos es más
% dib 100 56 | poli tinta 10,14 90,14 90,18 10,18 & t 50 8 un plano que flota | linea 22 18 22 42 & linea 78 18 78 42 & poli cielo 24,18 76,18 76,42 24,42 & t 50 30 paredes de vidrio | poli claro 6,42 94,42 94,46 6,46 & t 50 52 y otro plano debajo
- **Mies van der Rohe**, último director de la Bauhaus. ^2
- Acero y vidrio, sin nada más: el **estilo internacional**, igual en Chicago que en Tokio.
## Art Déco: la geometría se pone joyas
% obra chrysler | m 24 26 18 40 ambar arcos de acero que brillan
- París, **1925**: zigzags, rayos y materiales caros. ^0
- Es geométrico, no floral. Rascacielos, cines y transatlánticos.
pre: Un cine de 1930 tiene rayos dorados y zigzags en la puerta. ¿Qué estilo es? | Art Déco => Geometría con lujo. | Art Nouveau => Llevaría flores y curvas. | Bauhaus => Quitaría los adornos.
## Orgánica: que crezca con el sitio
% obra cascada | m 0 40 84 15 ambar terrazas como rocas | m 30 60 60 36 azul el agua pasa por debajo
- **Frank Lloyd Wright** pone la casa encima de la cascada, no enfrente. ^1
- **Alvar Aalto**, en Finlandia, hace lo mismo con madera y curvas.
! Confundir Art Nouveau (curvo) con Art Déco (geométrico).
orden: La arquitectura se moderniza | Crystal Palace: Paxton, 1851 > Torre Eiffel: 1889 > Modernismo: Gaudí, Horta y Guimard > Bauhaus: Gropius, 1919 > Estilo internacional: Mies y Le Corbusier
clasifica: ¿De qué estilo? | Modernismo: Casa Batlló, bocas de metro de París ; Art Déco: edificio Chrysler ; Movimiento Moderno: Villa Saboya
escribe: Compara el Movimiento Moderno, el Art Déco y la arquitectura orgánica. | Moderno: función y sin adorno; Le Corbusier y Mies, «menos es más» ; Art Déco: geometría lujosa; edificio Chrysler ; Orgánica: crece con el lugar; Wright y Aalto ; Cada una responde de forma distinta a la época de la máquina
* Uno de estos no es de los cinco puntos de Le Corbusier. ¿Cuál? | vidrieras de colores => Los cinco son pilotes, planta libre, fachada libre, ventana alargada y terraza jardín. | planta libre => Sí es suyo. | terraza jardín => Sí es suyo.
* ¿Qué hace que esta casa sea orgánica? | se une al sitio => La cascada pasa por debajo. | copia un templo => No tiene columnas ni frontón. | usa solo madera => Es de hormigón y piedra.
ver: obra cascada~ ^0
* ¿Para qué sirven los *pilotes* de Le Corbusier? | para levantar la casa => El suelo queda libre. | para decorar la fachada => No son adorno. | para sujetar la cubierta de tejas => Usa terraza jardín.
* ¿Cómo es el Art Déco? | geométrico y lujoso => Zigzags, rayos, materiales caros. | vegetal y curvo => Eso es el Art Nouveau. | desnudo y barato => Eso busca la Bauhaus.
? ¿Qué es la arquitectura orgánica? :: La que busca unirse al lugar y a la vida de quien la habita, como la Casa de la Cascada.
? ¿Cuáles son los cinco puntos de Le Corbusier? :: Pilotes, planta libre, fachada libre, ventana alargada y terraza jardín.
? ¿Qué arquitecto resumió su trabajo en «menos es más»? :: Ludwig Mies van der Rohe.
? ¿Qué arquitecto hizo la Casa de la Cascada? :: Frank Lloyd Wright. La proyectó en 1935 y se acabó en 1939.

# arte-comunicacion | El cartel | Arte y comunicación
idea: Tres segundos para enterarte. Pocos colores, un contorno y una palabra.
## Del muro a la pantalla
% dib 100 56 | poli ambar 4,8 19,8 19,30 4,30 & +fig a 11.5 20 16 rojo mujer & t 12 37 1891 & t 12 43 cartel :: Moulin Rouge, de Toulouse-Lautrec | poli rojo 24,8 39,8 39,30 24,30 & +ico b 31.5 19 5 papel megaphone & t 31.5 37 1914 & t 31.5 43 guerra :: Carteles para alistarse | poli papel 45,10 57,10 57,30 45,30 & +poli rojo 45,10 57,10 57,20 45,20 & t 51 37 1962 & t 51 43 lata :: Las sopas de Warhol | ico d 71 19 7.6 gris tv & t 71 37 1965 & t 71 43 vídeo :: El primer videoarte | ico e 90 19 7.6 azul globe & t 90 37 1995 & t 90 43 la red :: Arte hecho para internet
- El arte sigue a los medios de su época. El **cartel** sale a la calle. ^0
- El mismo cartel sirve para ir a la **guerra**. ^1
- El **supermercado** entra en el museo. ^2
- La **televisión** se vuelve pincel. ^3
- Y la obra cabe en el bolsillo. Cada medio cambia el público. ^4
## Un cartel que se lee corriendo
% obra goulue | m 0 26 98 20 azul público en silueta | m 54 34 38 60 ambar una figura cortada por el borde | f 16 28 54 46 color plano y contorno
- **Toulouse-Lautrec**, 1891. Tienes tres segundos para enterarte. ^0
- Pocos colores, contorno, letras grandes. ^2
- Lo imprimían en **litografía**: miles de copias pegadas por París.
## La lección japonesa
% obra puente + hiroshige | m 4 10 92 80 ambar Van Gogh, 1887 | 2m 4 10 92 80 azul Hiroshige, 1857
- Las estampas japonesas llegan a París, a veces como papel de envolver. ^1
- Enseñan a aplanar, a cortar y a dejar vacío. ^0
- Sin ellas no hay cartel moderno.
pre: Un cartel de Toulouse-Lautrec deja media hoja vacía y corta una figura. ¿De quién lo aprendió? | De las estampas japonesas => Aplanar, cortar y dejar vacío. | De los retablos góticos => Lo llenan todo. | De los frescos romanos => No enseñan ese encuadre.
## El dedo que te señala
% obra kitchener | m 34 26 32 32 ambar te mira a los ojos | m 16 45 30 28 rojo te señala | m 40 62 38 16 azul «TÚ»
- 1914: el Reino Unido necesita soldados. ^0
- Mirada, gesto y una palabra. No puedes escapar. ^2
- Lo copiaron en Estados Unidos con el Tío Sam.
## Propaganda sin dibujar a nadie
% obra lissitzky | m 12 14 54 46 rojo la cuña roja: el Ejército Rojo | m 42 30 48 58 azul el círculo blanco: sus enemigos
- **El Lissitzky**, 1919: un triángulo y un círculo cuentan una guerra. ^1
- Quien no sabía leer también lo entendía.
! Analizar un cartel como si fuera un cuadro de museo: hay que decir qué anuncia y a quién.
> Comentario de un cartel o una obra digital, con función y público.
orden: Arte y medios | Carteles de Chéret y Toulouse-Lautrec > Carteles de la Primera Guerra Mundial > Pop art: Warhol y Lichtenstein > Arte en la red
escribe: Explica cómo funciona un cartel y qué toma Toulouse-Lautrec de Japón. | Se lee en segundos: una imagen, poco texto y contraste ; Lautrec: colores planos, silueta, contorno y encuadre cortado ; El cartel político señala a quien mira, como el del Tío Sam ; Vende, informa o convence: es arte y comunicación
* ¿Qué representa la cuña roja? | al Ejército Rojo => Rompe el círculo de los blancos. | a una flecha de tráfico => Es propaganda de guerra. | al fuego de una batalla => Es pura geometría.
ver: obra lissitzky~ | m 12 14 54 46 rojo ^1
* ¿Qué recurso usa este cartel para que no escapes? | mirada y dedo hacia ti => Te habla de tú a tú. | muchos datos juntos => Apenas hay texto. | un paisaje lejano => El fondo está vacío.
ver: obra kitchener~ | m 34 26 32 32 ambar & m 16 45 30 28 rojo ^1
* ¿Cuánto tiempo tiene un cartel de calle para contar su mensaje? | unos segundos => Quien pasa no se para. | varios minutos => Eso es para un cuadro en un museo. | una hora => Eso es una película.
* ¿Por qué entendía el cartel de El Lissitzky quien no sabía leer? | por sus formas claras => Una cuña que entra en un círculo. | por su texto largo => Haría falta leer. | por su retrato famoso => No aparece nadie.
? ¿Con qué técnica se imprimían los carteles de Toulouse-Lautrec? :: Con litografía, que permitía miles de copias en color.
? ¿Qué aprendió el cartel moderno de la estampa japonesa? :: Colores planos, contorno marcado, encuadres cortados y zonas vacías.
? ¿Qué rasgos tiene un cartel de Toulouse-Lautrec? :: Pocos colores planos, contorno marcado, encuadre atrevido y letras grandes.
guia: Analiza este cartel de 1891.
ver: obra goulue~ | f 16 28 54 46 | m 54 34 38 60 ambar | f 4 2 92 24 ^0
paso: ¿Cómo está pintado? | con color plano y contorno => Como una estampa japonesa. | con claroscuro y volumen => No hay ni una sombra. | con puntos de color => Eso es el puntillismo.
paso: ¿Qué hace el hombre del primer plano? | corta la escena y da profundidad => Encuadre de fotografía. | presenta el espectáculo al público => Ni siquiera mira. | tapa un error de impresión => Está puesto a propósito.
paso: ¿Para qué se hizo? | para anunciar un local => Tiene que leerse en segundos. | para decorar un palacio => Iba pegado en la calle. | para enseñar religión => Anuncia un baile.
fin: Forma simple para una mirada rápida.

# pop-luz-pantalla | Pop, luz y pantalla | Arte y comunicación
idea: Cien latas en una tarde, tubos de oficina y una tele que hace de pincel.
## Pop art: la lata en el museo
% dib 100 56 | caja 20 18 16 24 rojo SOPA & t 20 40 una lata | caja 44 18 16 24 azul SOPA & caja 62 18 16 24 ambar SOPA & caja 80 18 16 24 verde SOPA & t 62 40 y otra, y otra, y otra | T 50 51 repetir como una fábrica
- **Warhol** toma lo del supermercado y lo repite como una fábrica. ^1
- Usa la **serigrafía**, la técnica de los envases. ^2
- **Lichtenstein** agranda viñetas de cómic hasta que se ven los puntos.
- Las latas del dibujo son inventadas.
## Cómo repite Warhol
% estampa tamiz
- Una malla con partes tapadas. ^0
- La tinta pasa solo por lo abierto. ^2
- Cien copias en una tarde, cada una con su pequeño fallo. ^3
## La luz es el material
% dib 100 56 | poli tinta 4,4 96,4 96,48 4,48 & poli rosa 20,12 24,12 24,42 20,42 & t 21 53 un tubo de oficina | poli lila 40,14 72,14 72,38 40,38 & t 56 53 una pared de luz | curva azul 78,14 84,26 78,42 & fig 86 38 14 papel persona & t 86 53 y tú, dentro
- **Dan Flavin** cuelga tubos de los que hay en una oficina. ^0
- **James Turrell** llena una sala de color hasta que no sabes dónde está la pared. ^1
- No miras un objeto: estás dentro. ^2
pre: Entras en una sala llena de azul y no sabes dónde acaba la pared. ¿Qué es la obra? | Estar dentro => Turrell trabaja con la luz, no con objetos. | La pared => Es justo lo que desaparece. | Un cuadro azul => No hay nada colgado.
## Videoarte y red
% dib 100 56 | caja t1 10 14 13 10 gris & caja t2 24 14 13 10 gris & caja t3 10 25 13 10 gris & caja t4 24 25 13 10 gris & +bola p1 10 14 2.6 rojo & +bola p2 24 14 2.6 ambar & +bola p3 10 25 2.6 verde & +bola p4 24 25 2.6 azul & t 17 38 videoarte :: Años 60: Nam June Paik | ico b 43 20 8 azul monitor & t 43 38 digital :: Hecho con ordenador | ico c 65 20 8 verde globe & t 65 38 en la red :: Vive en internet | ico d 88 20 8 naranja smartphone & +ico h 94 28 4 rosa hand & t 88 38 interactivo :: Cambia si tú haces algo
- La televisión como **pincel**. ^0
- El ordenador, como **taller**. ^1
- El **arte en la red** se crea para internet: ahí existe y ahí se comparte. ^2
- El público deja de mirar y empieza a **tocar**. ^3
! Separar el mensaje de la técnica: en el pop son lo mismo.
clasifica: ¿Con qué trabaja? | Luz: James Turrell, Dan Flavin ; Imágenes de consumo: Andy Warhol, Roy Lichtenstein ; Pantallas: Nam June Paik, el arte en la red
escribe: Explica cómo usan nuevos materiales Warhol, Flavin y Nam June Paik. | Warhol: serigrafía, repetición y marcas ; Flavin: tubos fluorescentes; la luz es la obra ; Paik: televisores y vídeo ; El arte entra en la era de los medios y la tecnología
* ¿Por qué usa Warhol la serigrafía? | para repetir como una fábrica => La técnica dice lo mismo que el tema. | para lograr una pieza única => Es justo lo contrario. | para imitar el óleo antiguo => Deja colores planos.
ver: estampa tamiz ^3
* ¿Cómo funciona la serigrafía? | la tinta pasa por una malla => Solo por las partes abiertas. | se talla una piedra => Eso es otra técnica. | se pinta con pincel cada copia => Entonces no sería rápida.
* ¿Con qué trabaja Dan Flavin? | con tubos fluorescentes => Los mismos de una oficina. | con pan de oro => Eso es Klimt. | con vídeos => Eso es Nam June Paik.
* ¿Dónde existe una obra de arte en la red? | en internet => Se crea para verse y compartirse ahí. | en un pedestal => No es un objeto. | en un almacén => No se guarda como un cuadro.
? ¿Qué es el arte en la red? :: El creado para internet, donde existe y se comparte.
? ¿A quién se considera el pionero del videoarte? :: Al coreano Nam June Paik, en los años 60.
? ¿Con qué trabaja James Turrell? :: Con la luz y el espacio: salas enteras llenas de color.
? ¿Qué agrandaba Roy Lichtenstein en sus cuadros? :: Viñetas de cómic, con sus puntos de imprenta a la vista.

# tierra-participacion | Tierra, árboles y participación | Arte y comunicación
idea: Una espiral en un lago y siete mil robles plantados entre todos.
## Una espiral de piedra
% dib 100 56 | poli cian 0,6 100,6 100,48 0,48 & curva tierra 90,46 78,40 66,40 52,44 38,38 34,26 44,16 58,16 66,24 62,33 52,33 48,26 54,23 & t 50 53 una espiral en un lago
- **Robert Smithson**, 1970: *Spiral Jetty*, con tierra y roca, en un lago de Utah. ^0
- Es ***land art***: el paisaje es la obra, y el paisaje la cambia.
- Es un esquema.
## 7000 robles
% dib 100 56 | poli verde 2,44 98,44 98,48 2,48 & caja 12 38 5 12 gris & fig 20 32 22 verde arbol & t 50 53 un árbol y una piedra | caja 34 38 5 12 gris & fig 42 32 22 verde arbol & caja 56 38 5 12 gris & fig 64 32 22 verde arbol & caja 78 38 5 12 gris & fig 86 32 22 verde arbol & T 50 12 y otro, hasta 7000
- **Joseph Beuys**, Kassel, 1982: cada persona que quería plantaba uno. ^1
- Lo llamó **escultura social**: la obra es lo que hace la gente junta.
- El último lo plantó su hijo, cuando Beuys ya había muerto.
pre: Cien vecinos tejen una manta para cubrir un puente. ¿Qué diría Beuys? | Que es escultura social => La obra es lo que hacen juntos. | Que no es arte => Decía que cualquiera puede crear. | Que la firme uno => Importa el grupo, no la firma.
## De quien firma a quien participa
% dib 100 56 | fig a 10 26 20 azul persona & poli papel 18,14 30,14 30,28 18,28 & +ico f 24 21 4 azul signature & t 18 42 autor :: Una firma, una obra | fig b1 40 26 16 rojo persona & fig b2 47 26 16 verde persona & fig b3 54 26 16 ambar persona & t 47 42 colaborativo :: Un barrio, una escuela | fig c 70 23 24 verde arbol & t 70 42 ecológico :: Cuida un sitio | fig d 90 26 18 rosa persona & ico m 90 10 5 rojo megaphone & t 90 42 activismo :: Busca un cambio
- Una persona, una firma. ^0
- Muchas manos, ninguna firma. ^1
- La obra puede ser un huerto. ^2
- Lo que cuenta ya no es el objeto: es lo que **mueve**. ^3
! Buscar el objeto en la escultura social de Beuys: la obra es lo que hace la gente.
clasifica: ¿Quién hace la obra? | Una sola persona: un óleo firmado, un busto de mármol ; Mucha gente: siete mil robles plantados, un mural vecinal
escribe: Compara *Spiral Jetty* con *7000 robles*. | Smithson, 1970: espiral de roca en un lago salado de Utah ; Beuys, 1982: plantar 7000 árboles en Kassel, con ayuda de la gente ; Una cambia el paisaje; la otra, la ciudad y a quien participa ; La obra no se vende ni cabe en un museo
* Miles de personas plantan un roble cada una. ¿Dónde está la obra? | en la acción de todas => Es escultura social. | en la foto del árbol => Es solo un recuerdo. | en la firma del autor => Aquí pesa menos que nunca.
* ¿Con qué está hecha *Spiral Jetty*? | con tierra y roca => En un lago de Utah. | con hierro y vidrio => No es un edificio. | con hielo => No se derrite.
* ¿Quién plantaba los robles de Beuys? | cualquiera que quisiera => La participación era la obra. | solo el artista => Eran siete mil. | una empresa de jardines => Perdería el sentido.
* ¿Qué gana importancia en el arte participativo? | lo que mueve en la gente => No el objeto. | la firma del autor => Es lo que pierde peso. | el marco del cuadro => No suele haberlo.
? ¿Qué es la escultura social de Beuys? :: La idea de que la sociedad entera puede moldearse como una obra, con la participación de todas las personas.
? ¿Qué es el *land art*? :: El que usa el propio paisaje como material, como *Spiral Jetty*, de Robert Smithson.
? ¿Quién hizo *Spiral Jetty*? :: Robert Smithson, en 1970, en un lago de Utah.

# preguntas-breves | Fotografía y cine | Nombres para contestar en una línea
idea: Una caja oscura, ocho horas de luz y unos cuantos nombres que caen a menudo.
## Antes de la foto, un cuarto oscuro
% dib 100 56 | poli tinta 40,8 70,8 70,54 40,54 & bola 40 31 1.4 ambar | fig 14 31 26 verde arbol | linea 14 18 66 44 ambar & linea 14 44 66 18 ambar | linea 63 19.5 63 32 tierra & bola 63 36.5 6 verde & t 84 31 sale del revés
- **Cámara oscura**: una caja cerrada con un agujerito. La luz entra y dibuja la escena **del revés**. ^2
- Los pintores la usaron para calcar. Luego alguien puso dentro un papel que guardaba la luz. ^2
## Quién fotografió qué
% galeria niepce Niépce: la primera foto, hacia 1826 ; lange Lange: la pobreza, en 1936 ; melies Méliès: el cine como truco de magia
- **Niépce**: ocho horas o más de luz para una sola imagen. ^0
- **Man Ray**: *El violín de Ingres* (1924). Una espalda convertida en violín, con dos trazos. ^0
- **Ansel Adams**: paisajes de Yosemite en blanco y negro, nítidos hasta el fondo. ^1
- **Georges Méliès**: *Viaje a la Luna* (1902), los primeros efectos especiales. ^2
pre: Una foto en blanco y negro de Yosemite, nítida del primer árbol a la última montaña. ¿De quién? | De Ansel Adams => Sus paisajes son nítidos hasta el fondo. | De Man Ray => Juega con el cuerpo y el sueño. | De Niépce => Su foto apenas se distingue.
## Cine en una frase
% dib 100 56 | poli #23232b 2,4 98,4 98,44 2,44 & +poli claro 5,10 26,10 26,38 5,38 & +ico a 15.5 24 7 gris cog & t 15 50 Chaplin :: Reino Unido. Tiempos modernos: el obrero y la máquina | +poli claro 28.5,10 49.5,10 49.5,38 28.5,38 & +ico b 39 24 7 lila eye & t 39 50 Buñuel :: España. La edad de oro: surrealismo | +poli claro 52,10 73,10 73,38 52,38 & +fig c1 57 26 13 tierra soldado & +fig c2 63 26 13 tierra soldado & +fig c3 69 26 13 tierra soldado & t 62 50 Kurosawa :: Japón. Los siete samuráis | +poli claro 75.5,10 96,10 96,38 75.5,38 & +ico d 85.7 24 7 ambar trophy & t 85 50 Garci :: España. Volver a empezar: el primer Óscar
- **Charles Chaplin**: la risa contra la máquina. ^0
- **Luis Buñuel** hizo *Un perro andaluz* con Dalí. *La edad de oro* es de 1930. ^1
- **Akira Kurosawa**: siete guerreros defienden una aldea. ^2
- **José Luis Garci**: primer Óscar para una película española. Después lo gana **Pedro Almodóvar**, con *Todo sobre mi madre*. ^3
! Decir que la cámara oscura es una cámara de fotos: proyecta la imagen, pero no la guarda.
parejas: ¿Quién lo hizo? | El violín de Ingres = Man Ray ; Viaje a la Luna = Georges Méliès ; Paisajes de Yosemite = Ansel Adams ; Un perro andaluz = Luis Buñuel ; Todo sobre mi madre = Pedro Almodóvar
escribe: Explica qué es la cámara oscura y caracteriza a dos fotógrafos. | Caja o cuarto con un agujero por el que entra la imagen invertida ; Con un material sensible a la luz se fija: la fotografía ; Cartier-Bresson: el instante decisivo ; Dorothea Lange: la Gran Depresión; o Robert Capa, la guerra
* ¿Qué hace que una imagen de cámara oscura salga del revés? | el cruce de los rayos => Lo de arriba va abajo. | el color de la caja => Solo evita otra luz. | el blanco del papel => Solo recoge la imagen.
* ¿Quién hizo la primera fotografía que se conserva? | Niépce => Hacia 1826, con horas de luz. | Man Ray => Es del siglo XX. | Lumière => Son los del cinematógrafo.
* ¿Con quién hizo Buñuel *Un perro andaluz*? | con Salvador Dalí => En 1929. | con Pablo Picasso => No participó. | con Akira Kurosawa => Es un director japonés posterior.
* *El violín de Ingres* es una fotografía. ¿Qué muestra? | una espalda de mujer => Con las aberturas de un violín. | un violín sobre una mesa => El violín no aparece. | un músico en un teatro => No es una actuación.
? ¿Qué es una cámara oscura? :: Una caja o habitación cerrada con un pequeño orificio por el que la luz proyecta la imagen exterior, invertida.
? ¿Quién hizo la primera fotografía conservada? :: Nicéphore Niépce, hacia 1826.
? ¿Quién es el autor de *El violín de Ingres*? :: Man Ray, fotógrafo ligado al dadaísmo y al surrealismo, en 1924.
? ¿Quién dirigió *Los siete samuráis*? :: Akira Kurosawa, en 1954.
? ¿Qué película española ganó el primer Óscar? :: *Volver a empezar*, de José Luis Garci.

# edificios-nombres | Edificios y quién los hizo | Nombres para contestar en una línea
idea: Una rampa en espiral, una cúpula de vidrio, un museo colgado y un claustro que cuenta historias.
## Quién dibujó el edificio
% dib 100 56 | poli #e3d3b4 9,41 19,41 19.6,36 8.4,36 & poli #e3d3b4 7.6,34.6 20.4,34.6 21,29.6 7,29.6 & poli #e3d3b4 6.2,28.2 21.8,28.2 22.4,23 5.6,23 & poli #e3d3b4 4.8,21.6 23.2,21.6 24,15 4,15 & t 14 46 Wright & t 14 51 Nueva York :: El Guggenheim por dentro es una rampa en espiral | poli cielo 29,23 48,23 48,41 29,41 & poli tierra 26,23 38.5,14 51,23 & +linea 29 23 29 41 & +linea 35.3 23 35.3 41 & +linea 41.7 23 41.7 41 & +linea 48 23 48 41 & t 38.5 46 Dubé & t 38.5 51 Madrid :: El mercado de San Miguel: hierro y cristal | forma cian 57,28 57.5,20 63,15 68.5,20 69,28 & curva blanco 58,26 68,24 59,21 67,19 & poli #cbb58c 53,28 73,28 73,41 53,41 & poli #b39a6d 59,28 63,24.6 67,28 & t 63 46 Foster & t 63 51 Berlín :: En el Reichstag, la gente camina por encima de sus políticos | poli cielo 77,29 98,29 98,41 77,41 & forma cielo 82,30 82.5,21 87.5,16 92.5,21 93,30 & +linea 77 29 77 41 & +linea 82 26 82 41 & +linea 87.5 16 87.5 41 & +linea 93 26 93 41 & +linea 98 29 98 41 & +linea 77 29 98 29 & t 87 46 Velázquez Bosco & t 87 51 Madrid :: El Palacio de Cristal del Retiro
- **Frank Lloyd Wright**: el Guggenheim es una rampa en espiral. ^0
- **Norman Foster** puso una cúpula de vidrio para que la gente camine por encima de sus políticos. ^2
- **Velázquez Bosco**: hierro y cristal en el Retiro, 1887. ^3
- **Santiago Calatrava**: estructuras blancas, como esqueletos. ^3
- **Louis Sullivan**: «la forma sigue a la función». ^3
- **Mies van der Rohe**: último director de la Bauhaus. «Menos es más». ^3
## Arquitectas
% dib 100 56 | fig u 15 27 28 lila mujer & ico m 28 12 4.6 ambar medal & t 17 46 Matilde Ucelay & t 17 51 1936 :: La primera arquitecta titulada en España | poli rojo 36,12 64,12 64,15.5 36,15.5 & poli rojo 36,12 39,12 39,41 36,41 & poli rojo 61,12 64,12 64,41 61,41 & caja b 50 24 22 12 cian museo & fig p 46 37 7 tinta persona & fig q 53 37 7 tinta persona & t 50 46 Lina Bo Bardi & t 50 51 São Paulo :: Un museo colgado de dos vigas: debajo queda una plaza | forma blanco 71,41 73,26 82,15 90,22 98,41 86,39 & curva gris 74,38 77,28 83,21 88,27 94,38 & curva gris 78,38 81,30 84,27 86,31 90,38 & t 85 46 Zaha Hadid & t 85 51 Pritzker 2004 :: Edificios que parecen moverse
- **Matilde Ucelay** acabó la carrera en 1936. Tras la guerra la inhabilitaron. ^0
- **Lina Bo Bardi** cuelga un museo entero de dos vigas rojas. ^1
- **Zaha Hadid**, angloiraquí, premio Pritzker en 2004. ^2
pre: Un museo cuelga entero de dos grandes vigas rojas y deja la plaza libre debajo. ¿De quién es? | De Lina Bo Bardi => El MASP, en São Paulo. | De Zaha Hadid => Se le reconoce por las curvas fluidas. | De Matilde Ucelay => Hizo sobre todo casas.
## Un claustro que cuenta historias
% dib 100 56 | poli papel 26,8 74,8 74,52 26,52 & poli lima 36,19 64,19 64,41 36,41 & t 50 30 patio | bola 38 17 1 tinta & bola 44 17 1 tinta & bola 50 17 1 tinta & bola 56 17 1 tinta & bola 62 17 1 tinta & bola 38 43 1 tinta & bola 44 43 1 tinta & bola 50 43 1 tinta & bola 56 43 1 tinta & bola 62 43 1 tinta & bola 34 21 1 tinta & bola 34 27 1 tinta & bola 34 33 1 tinta & bola 34 39 1 tinta & bola 66 21 1 tinta & bola 66 27 1 tinta & bola 66 33 1 tinta & bola 66 39 1 tinta & t 87 30 galerías | caja 13 30 18 44 tierra & t 13 30 iglesia
- **Santo Domingo de Silos**, en Burgos: claustro románico de los siglos XI y XII. ^0
- Un **claustro** es un patio rodeado de galerías con columnas, pegado a la iglesia. ^2
- En las esquinas, grandes relieves cuentan escenas de la vida de Cristo. ^2
! Escribir solo el apellido cuando hay dos personas famosas. «Velázquez» puede ser el pintor o el arquitecto Velázquez Bosco.
! Atribuir los dos Guggenheim a la misma persona: el de Nueva York es de Wright; el de Bilbao, de Gehry.
> Preguntas de una línea: quién hizo una obra, a qué movimiento pertenece o qué es un término (Madrid).
nombra: Las partes de un claustro | 3 | patio ; galerías ; iglesia
parejas: ¿Quién lo proyectó? | Guggenheim de Nueva York = Frank Lloyd Wright ; Guggenheim de Bilbao = Frank Gehry ; cúpula del Reichstag = Norman Foster ; Palacio de Cristal del Retiro = Velázquez Bosco ; museo de São Paulo = Lina Bo Bardi
escribe: Elige tres edificios del siglo XX, di quién los hizo y qué los distingue. | Nombre, autor o autora, ciudad y fecha aproximada ; *Villa Savoye*, Le Corbusier: pilotis ; *Casa de la cascada*, Wright: sobre el río ; Incluyes una arquitecta, como Zaha Hadid o Lina Bo Bardi
* ¿Quién es arquitecta? | Lina Bo Bardi => Museo de Arte de São Paulo. | Tamara de Lempicka => Es pintora. | Dorothea Lange => Es fotógrafa.
* ¿Quién fue la primera arquitecta titulada en España? | Matilde Ucelay => Acabó la carrera en 1936. | Zaha Hadid => Nació en Irak y trabajó en Londres. | Lina Bo Bardi => Italiana, trabajó en Brasil.
* ¿Qué forma tiene por dentro el Guggenheim de Nueva York? | una rampa en espiral => Se recorre bajando. | una sala circular vacía => La recorre una rampa. | una torre de pisos iguales => No tiene plantas separadas.
* ¿Qué es un claustro? | un patio con galerías => Suele estar en un monasterio. | una capilla con altar => Es otro espacio. | una torre con campanas => Es el campanario.
? ¿Quién fue Matilde Ucelay? :: La primera mujer que obtuvo el título de arquitecta en España, en 1936.
? ¿Quién fue la primera mujer con el premio Pritzker en solitario? :: Zaha Hadid, en 2004.
? ¿Quién diseñó el Museo Guggenheim de Nueva York? :: Frank Lloyd Wright. Se abrió en 1959.
? ¿Quién proyectó la cúpula actual del Reichstag de Berlín? :: Norman Foster.
? ¿Quién proyectó el Palacio de Cristal del Retiro? :: Ricardo Velázquez Bosco, en 1887.
? ¿Quién fue el último director de la Bauhaus? :: Ludwig Mies van der Rohe.

# pintura-tecnicas | Pintura, mosaico y grabado | Nombres para contestar en una línea
idea: El dato que delata a cada pintor y tres maneras de hacer una imagen.
## Pintores: el dato que los delata
% galeria judit-a Gentileschi: Judit, con fuerza ; caminante Friedrich: de espaldas ante lo inmenso ; goulue Toulouse-Lautrec: el cartel de cabaret ; saturno Goya: Pinturas negras
- **Zurbarán**: monjes blancos y silencio. ^0
- **Thomas Cole**: paisajes de América, Escuela del río Hudson. ^1
- **Tamara de Lempicka**: retratos ***art déco***. ^2
- **Pinturas negras**: Goya las pintó en las paredes de su casa, la **Quinta del Sordo**. ^3
- **Otto Dix**: la guerra sin adornos, Nueva Objetividad. ^3
- **Frida Kahlo**: autorretratos con dolor y México. ^3
- **Giorgio de Chirico**: plazas vacías, **pintura metafísica**. ^3
- **Francis Bacon**: cuerpos que se deshacen y gritan. **Lucian Freud**: piel sin halagos. ^3
## Miles de piedrecitas o una plancha
% dib 100 56 | caja 29 8 6 6 cielo & caja 36 8 6 6 rojo & caja 43 8 6 6 rojo & caja 50 8 6 6 cielo & caja 57 8 6 6 rojo & caja 64 8 6 6 rojo & caja 71 8 6 6 cielo & caja 29 15 6 6 rojo & caja 36 15 6 6 rojo & caja 43 15 6 6 rojo & caja 50 15 6 6 rojo & caja 57 15 6 6 rojo & caja 64 15 6 6 rojo & caja 71 15 6 6 rojo & caja 29 22 6 6 rojo & caja 36 22 6 6 rojo & caja 43 22 6 6 rojo & caja 50 22 6 6 rojo & caja 57 22 6 6 rojo & caja 64 22 6 6 rojo & caja 71 22 6 6 rojo & caja 29 29 6 6 cielo & caja 36 29 6 6 rojo & caja 43 29 6 6 rojo & caja 50 29 6 6 rojo & caja 57 29 6 6 rojo & caja 64 29 6 6 rojo & caja 71 29 6 6 cielo & caja 29 36 6 6 cielo & caja 36 36 6 6 cielo & caja 43 36 6 6 rojo & caja 50 36 6 6 rojo & caja 57 36 6 6 rojo & caja 64 36 6 6 cielo & caja 71 36 6 6 cielo & caja 29 43 6 6 cielo & caja 36 43 6 6 cielo & caja 43 43 6 6 cielo & caja 50 43 6 6 rojo & caja 57 43 6 6 cielo & caja 64 43 6 6 cielo & caja 71 43 6 6 cielo & t 50 52 de lejos, un corazón; de cerca, piedras
- **Mosaico**: imagen hecha con **teselas**, piezas pequeñas de piedra o vidrio. ^0
- El de la **batalla de Issos**, en Pompeya, enfrenta a Alejandro Magno con Darío. Lleva más de un millón. ^0
## Grabar: una plancha, muchas copias
% galeria melencolia Durero, con buril sobre cobre ; rinoceronte Durero, en madera
- **Grabado**: se dibuja en una plancha, se entinta y se imprime muchas veces. ^0
- En **madera** la tinta queda en lo que sobresale; en **cobre**, en los surcos. ^1
pre: Una estampa se vendió por miles en las ferias. ¿Por qué no un cuadro? | Porque la plancha se repite => Un cuadro es único. | Porque el papel es más bonito => Lo que importa es la copia. | Porque se pinta más rápido => Tallar una plancha es lento.
## Dos cuadros con nombre propio
% galeria sofonisba Sofonisba Anguissola se pinta trabajando ; galette Renoir: un baile al aire libre
- **Sofonisba Anguissola**: retratista en la corte de Felipe II. Durante siglos, sus cuadros se atribuyeron a hombres. ^0
- **Renoir**: luz que se cuela entre las hojas, en manchas. Impresionismo y gente corriente. ^1
! Decir que un mosaico está pintado: está hecho con piezas pequeñas.
parejas: La seña de cada pintor | Zurbarán = monjes blancos ; De Chirico = plazas vacías ; Thomas Cole = paisajes de América ; Renoir = fiestas con luz
escribe: Compara fresco, óleo y grabado. | Fresco: pigmento con agua sobre cal húmeda; hay que ir deprisa ; Óleo: pigmento con aceite; seca despacio y permite veladuras ; Grabado: plancha entintada y muchas copias ; Cada técnica condiciona el resultado
* Una plaza vacía, un tren al fondo y sombras larguísimas. ¿Quién la pintó? | Giorgio de Chirico => Pintura metafísica. | Otto Dix => Pinta la guerra. | Thomas Cole => Pinta paisajes de América.
* ¿Qué ventaja tiene un grabado? | da muchas copias => Con una sola plancha. | es más grande => El tamaño no es lo importante. | se hace sin dibujo => Se dibuja en la plancha.
* Monjes de hábito blanco en silencio, sobre fondo oscuro. ¿De quién son? | Zurbarán => Barroco español. | Renoir => Impresionista: fiestas y luz. | De Chirico => Plazas vacías.
* ¿Qué pasó durante siglos con los cuadros de Sofonisba Anguissola? | se atribuyeron a hombres => Fue retratista en la corte de Felipe II. | se perdieron todos => Se conservan varios. | se guardaron en Japón => Están en Europa.
? ¿Dónde pintó Goya las Pinturas negras? :: En las paredes de su casa de Madrid, la Quinta del Sordo.
? ¿Quién fue Giorgio de Chirico? :: Pintor italiano de la pintura metafísica: plazas vacías y sombras largas que inspiraron a los surrealistas.
? ¿Qué es un mosaico? :: Una imagen formada por piezas pequeñas de piedra, cerámica o vidrio, llamadas teselas.
? ¿Quién fue Sofonisba Anguissola? :: Una pintora italiana del Renacimiento, retratista en la corte de Felipe II.

# objetos-danza | Objetos, moda, música y danza | Nombres para contestar en una línea
idea: Una silla de tubos, un desfile que cuenta una historia y un saxofón que no para.
## Escultura y suelo
% dib 100 56 | poli cielo 0,10 100,10 100,56 0,56 | curva tierra 6,20 22,26 40,34 58,38 72,32 72,22 60,18 50,24 54,30 60,28 & t 40 50 una espiral en un lago
- ***Land art***: la obra es el paisaje. **Robert Smithson**, *Spiral Jetty* (1970). ^1
- ***Arte povera***: Italia, años sesenta. Trapos, tierra y ramas: materiales pobres. ^1
- **Brancusi**: reduce a la forma más simple. *El beso*, *Columna sin fin*. ^1
- **Jorge Oteiza**: vacía cubos de acero, las «cajas metafísicas». ^1
- **Cellini**: *Perseo con la cabeza de Medusa*, y un salero de oro. ^1
## Moda, joyas y objetos
% dib 100 56 | poli rosa 10,10 13,13 16,13 19,10 18,20 26,42 3,42 11,20 & t 14 48 vestido & t 14 53 McQueen :: Desfiles que cuentan una historia | forma cian 39,20 30,11 25,14 29,20 38,23 & forma cian 41,20 50,11 55,14 51,20 42,23 & forma verde 39,25 31,26 28,31 33,32 39,28 & forma verde 41,25 49,26 52,31 47,32 41,28 & linea 40 18 40 42 tierra & bola h 40 16 2.4 ambar & t 40 48 joya & t 40 53 Masriera :: Esmaltes, ninfas y libélulas | poli tierra 62,5 70,5 70,43 62,43 & caja w 66 24 14 14 gris & caja x 66 24 10.5 10.5 papel & +linea 66 24 66 20.5 & +linea 66 24 69 24 & t 66 48 reloj & t 66 53 Santos :: Cuadrado y de pulsera, para mirar la hora sin soltar los mandos | poli ambar 82,24 96,24 96,41 82,41 & poli rojo 80,24 89,13 98,24 & +linea 80 24 89 13 & +linea 89 13 98 24 & +linea 80 24 98 24 & +linea 82 24 82 41 & +linea 96 24 96 41 & +linea 82 41 96 41 & +linea 87 41 87 32 & +linea 91 41 91 32 & +linea 87 32 91 32 & t 89 48 línea clara & t 89 53 Hergé :: El mismo contorno en todo y colores planos
- **Alexander McQueen** y **John Galliano**: desfiles que cuentan una historia. ^0
- **Lluís Masriera**: joyas con esmaltes, ninfas y libélulas. ^1
- El reloj **Santos** (1904) se hizo para un aviador, Santos-Dumont: no podía soltar los mandos para mirar el de bolsillo. ^2
- **Escuela de Ulm** (1953): heredera de la Bauhaus, diseño con método. ^3
- **Hergé**: *Tintín* y la **línea clara**, contornos iguales y colores planos. ^3
## Música y danza
% dib 100 56 | fig a 12 26 24 azul persona & curva ambar 20,22 26,10 31,30 36,8 41,26 & t 22 46 Coltrane :: Saxo y jazz: A Love Supreme, 1965 | fig b 54 26 24 tierra persona & ico g 62 28 6 naranja guitar & t 56 46 Paco de Lucía :: Guitarra flamenca: Entre dos aguas | fig c 81 28 24 rosa persona & fig d 90 21 22 verde persona & flecha 95 35 84 38 gris & t 84 46 Paxton :: Danza de contacto, 1972: dos cuerpos que comparten peso
- **John Coltrane**: improvisa largo y muy rápido. ^0
- **Paco de Lucía**: abre el flamenco al jazz y a otras músicas. ^1
- ***Contact improvisation***, de Steve Paxton. Sin pasos fijos: el punto de contacto guía el baile. ^2
pre: Dos bailarines se apoyan uno en otro y nadie sabe qué viene ahora. ¿Qué bailan? | *Contact improvisation* => El punto de contacto decide. | Ballet clásico => Los pasos están fijados. | Un vals => Tiene paso y compás fijos.
## Una silla de tubos y una caja para mirar
% dib 100 56 | poli tierra 9,31 23,29 23,33 9,35 & poli tierra 19,12 23,12 26,28 21,29 & linea 6 42 26 42 gris & linea 6 42 6 22 gris & linea 6 22 27 22 gris & linea 26 42 27 14 gris & t 16 48 silla Wassily & t 16 53 1925 :: Tubo de acero doblado, como un manillar, y tiras de cuero | caja k 52 31 13 22 tierra & fig p 41 28 28 azul persona & ico e 52 16 3.8 tinta eye & t 47 48 kinetoscopio & t 47 53 1891 :: Mira una persona cada vez | poli papel 68,6 98,6 98,25 68,25 & fig v 83 16 11 rojo tranvia & bola u1 71 37 3 azul & bola u2 79 37 3 verde & bola u3 87 37 3 rosa & bola u4 95 37 3 naranja & t 83 48 cinematógrafo & t 83 53 1895 :: Se proyecta en grande: lo ve una sala entera
- **Wassily**: ligera, barata de repetir y sin adornos. ^0
- **Kinetoscopio** contra **cinematógrafo**: la diferencia es el **público**. ^2
! Mezclar *land art* y *arte povera*: uno trabaja con el paisaje; el otro, con materiales pobres.
escribe: Explica cómo cambian la danza y la moda en el siglo XX con un ejemplo de cada una. | Isadora Duncan baila descalza y libre ; Ballets Rusos: música, pintura y danza juntas ; Chanel simplifica la ropa y da comodidad ; Los dos liberan el cuerpo
* ¿Qué instrumento tocaba John Coltrane? | el saxofón => *A Love Supreme* es de 1965. | la guitarra => Eso es Paco de Lucía. | el piano => No era su instrumento.
* ¿Qué diferencia al cinematógrafo del kinetoscopio? | proyecta para un público => El kinetoscopio lo mira una sola persona. | funciona con sonido => Los dos eran mudos. | usa dibujos => Los dos usaban película.
* ¿Qué hace Paco de Lucía con el flamenco? | lo abre al jazz => Sin dejar de tocar flamenco. | lo prohíbe en el teatro => Hizo lo contrario. | lo pasa al piano => Tocaba la guitarra.
* ¿Con qué materiales trabaja el *arte povera*? | con trapos y ramas => Lo que nadie valora. | con oro y diamantes => Es justo lo contrario. | con píxeles => Eso es arte digital.
? ¿Qué es el *arte povera*? :: Un movimiento italiano de los años sesenta que usa materiales pobres: tierra, trapos, madera.
? ¿Quién fue Jorge Oteiza? :: Escultor vasco que vaciaba cubos de acero: sus «cajas metafísicas».
? ¿Quién creó la danza *contact improvisation*? :: Steve Paxton, en 1972.
? ¿Qué es la línea clara en el cómic? :: El estilo de Hergé: contornos de grosor igual y colores planos, sin sombras.
? ¿Qué fue la Escuela de Ulm? :: Una escuela alemana de diseño, abierta en 1953, que siguió el camino de la Bauhaus.
? ¿Quién diseñó la silla Wassily? :: Marcel Breuer, en la Bauhaus, en 1925, con tubo de acero.
? ¿Qué diferencia el kinetoscopio del cinematógrafo? :: En el kinetoscopio miraba una sola persona; el cinematógrafo proyectaba para toda una sala.
guia: «¿Quién es el autor de *Spiral Jetty* y a qué corriente pertenece?»
ver: dib 100 56 | poli cielo 0,10 100,10 100,56 0,56 & curva tierra 6,20 22,26 40,34 58,38 72,32 72,22 60,18 50,24 54,30 60,28
paso: ¿Quién la hizo? | Robert Smithson => En un lago de Utah, en 1970. | Constantin Brancusi => Esculpía piezas exentas. | Jorge Oteiza => Trabajaba el acero.
paso: ¿De qué corriente es? | del *land art* => La obra está hecha con el paisaje. | del *pop art* => Usa imágenes de consumo. | del *art déco* => Es decorativo.
fin: Nombre, corriente y una razón: respuesta completa en una línea.

# comentar-lamina | El informe de una lámina, con una delante | El examen
idea: Primero lo que se ve, después cómo está hecho, luego qué significa y al final por qué importa.
## Cinco párrafos cortos
% obra medusa | f 4 50 92 46 una balsa llena de gente en el mar | ! l 4 90 72 10 ambar una diagonal que sube | ! m 58 8 26 36 azul la esperanza, arriba & m 4 60 40 36 rojo la muerte, abajo | ! f 4 50 92 46 gente corriente a tamaño de reyes
- **Ficha**: lo que sepas con seguridad. Aquí la tienes abajo. ^0
- **Descripción**: lo que se ve. ^1
- **Análisis**: composición, luz, color. ^2
- **Significado**: el tema y su época. ^3
- **Valoración**: qué aporta. Los dos últimos salen de lo que sabes tú. ^4
## Descripción: de lo grande a lo pequeño
% obra medusa | m 5 52 60 44 rojo cuerpos sin vida, abajo | m 58 8 26 36 ambar quien agita un trapo, arriba | p 81.4 40 azul un barco diminuto
- **Dónde** estamos: una balsa en mitad del mar. ^0
- **Abajo**, la muerte; **arriba**, la esperanza. ^2
- Al fondo, casi invisible, **el barco**. ^3
## Análisis: las líneas mandan
% obra medusa | l 4 90 72 10 ambar la que sube: esperanza | l 34 4 96 92 azul la que baja: el mástil y el viento | f 56 6 32 50 el vértice de la pirámide
- Dos **diagonales** se cruzan. ^2
- Los cuerpos forman una **pirámide** que sube. ^3
- Color **terroso** y luz lateral, sin adornos. ^3
pre: «Las figuras forman un triángulo con la base ancha.» ¿Qué añades para que sea análisis? | «Y eso da estabilidad» => Une la forma con su efecto. | «Y son cinco» => Contar es describir. | «Y me gusta mucho» => Es una opinión.
## Significado: lo que pasó y lo que dice
% dib 100 56 | poli azul 2,38 98,38 98,46 2,46 & fig b 24 26 26 tierra barco & t 24 52 la fragata Medusa :: 1816: encalla frente a África | mueve b 14 26 & poli tierra 44,36 66,36 66,38.6 44,38.6 & fig n1 48 31 10 rojo persona & fig n2 55 31 10 ambar persona & fig n3 62 31 10 verde persona & t 56 52 la balsa & fig j 88 34 12 tinta persona & flecha 76 26 92 26 gris & t 85 20 el capitán se va :: Los botes sueltan la balsa | ico p 40 11 6 rojo newspaper & t 58 11 un escándalo :: La prensa lo cuenta | ! poli tierra 14,4 86,4 86,46 14,46 & +poli #35506b 17,7 83,7 83,43 17,43 & +poli #7a5230 28,36 72,36 72,39 28,39 & +fig m1 38 28 16 #d8a070 persona & +fig m2 50 25 20 #c98d5e persona & +fig m3 63 22 26 #a96f45 persona & fig v 93 45 10 gris persona & t 50 52 casi cinco metros de alto :: Víctimas en lugar de héroes
- El tema: un **suceso reciente**, no un mito. ^0
- La denuncia: fue culpa de un **mal mando**, que abandonó la balsa. ^1
- Toda Francia lo supo. ^2
- La novedad: gente **anónima** en formato de pintura de historia. ^3
## Valoración con argumento
% cambia a Es una obra / b maestra. => a Es una obra / b que cambia / c quién puede ser protagonista.
- «Maestra» **no explica** nada. ^0
- Di **qué cambia** y a quién abre camino. ^1
! Empezar por la opinión: sin descripción ni análisis no se sostiene.
> En Madrid: análisis de una lámina con un pequeño informe, 3 puntos.
orden: El informe de una lámina | ficha > descripción > análisis formal > significado y contexto > valoración
escribe: Escribe el informe de una lámina, en cinco párrafos cortos, sobre *La gran ola de Kanagawa*. | Ficha: Hokusai, xilografía, hacia 1831, Japón ; Descripción: de la ola grande a las barcas y al Fuji, pequeño, al fondo ; Análisis: diagonal, espiral, azul de Prusia y vacío ; Significado y valoración: fuerza de la naturaleza e influencia en los impresionistas
* ¿Cuál es una frase de análisis formal? | Las diagonales dan inestabilidad. => Recurso y efecto. | Hay varios hombres en una balsa. => Es descripción. | Ocurrió tras un naufragio real. => Es contexto.
* No recuerdas el año de la obra. ¿Qué escribes? | el siglo o el periodo => Es suficiente y es seguro. | un año al azar => Puede ser un error. | una disculpa => No aporta nada.
* ¿Qué valoración está argumentada? | Da a la gente corriente el tamaño de los reyes. => Dice qué cambia. | Es uno de los cuadros más bonitos del mundo. => Es gusto. | Todo el mundo debería ir a verlo al museo. => Es una recomendación.
* ¿Qué parte del informe habla de líneas, color y luz? | el análisis => Cómo está hecha la obra. | la ficha => Solo da los datos. | la valoración => Dice por qué importa.
? ¿Qué cinco partes puede tener el informe de una lámina en Fundamentos Artísticos? :: Ficha, descripción, análisis formal, significado y valoración.
? ¿Qué forma compositiva domina en *La balsa de la Medusa*? :: Una pirámide de cuerpos y dos diagonales que se cruzan.
? ¿Quién pintó *La balsa de la Medusa*? :: Théodore Géricault, del Romanticismo francés.
? ¿Qué novedad tiene el tema de *La balsa de la Medusa*? :: Es un suceso real y reciente, con víctimas anónimas en lugar de héroes.
? Si no reconoces una obra en el examen, ¿por dónde empiezas? :: Por la descripción y el análisis; de sus rasgos se deduce el estilo.
guia: Te ponen esta lámina, sin título. Haz el informe.
ver: obra libertad~ ^0
paso: ¿Qué describes primero? | una mujer con bandera sobre los caídos => Es lo que se ve. | la revolución de 1830 en París => Eso es contexto. | la genialidad de su autor => Es una valoración.
paso: ¿Qué forma tiene la composición? | una pirámide => Sube desde los cuerpos hasta la bandera. | un círculo cerrado => Se abre hacia ti. | una cuadrícula => No hay orden regular.
paso: ¿A qué estilo te lleva? | al Romanticismo => Emoción, movimiento, color. | al Neoclasicismo => Sería quieto y ordenado. | al Cubismo => No hay facetas.
fin: Pirámide de cuerpos, colores que repiten la bandera, una alegoría entre gente real: Delacroix, Romanticismo.

# reconocer-imagen | Unir cada imagen con su autor | El examen
idea: Cada autor deja una seña que se ve en tres segundos: luz, línea, color o materia.
## Pintura: la seña de cada mano
% galeria caminante Friedrich: figura de espaldas ante lo inmenso ; tresmayo Goya: luz sobre la víctima ; impresion Monet: manchas, sin contorno ; noche Van Gogh: pincelada que gira ; klimt Klimt: oro y dibujo plano
- **Friedrich**: alguien de espaldas. ^0
- **Goya**: luz violenta, sin héroe. ^1
- **Monet**: instante sin contorno. ^2
- **Van Gogh**: el trazo se ve y se mueve. ^3
- **Klimt**: oro, y el cuerpo entre dibujos. ^4
## Vanguardias: qué han roto
% galeria kandinsky Kandinsky: color sin objeto ; malevich Malévich: lo mínimo ; mondrian Mondrian: rectas y primarios ; gris Juan Gris: objetos en planos ; kirchner Kirchner: calle angulosa y ácida
- **Kandinsky**: manchas que flotan. ^0
- **Malévich**: una sola forma. ^1
- **Mondrian**: retícula. ^2
- **Gris**: aún hay objetos, partidos. ^3
- **Kirchner**: figuras alargadas y tensas. ^4
## Escultura: peso, hueco o movimiento
% galeria david-ma Miguel Ángel: tensión antes de actuar ; david-b Bernini: el gesto en marcha ; pensador Rodin: superficie viva ; boccioni Boccioni: el cuerpo deja estela
- **Miguel Ángel**: quieto, a punto de. ^0
- **Bernini**: en pleno giro. ^1
- **Rodin**: el barro se nota aunque sea bronce. ^2
- **Boccioni**: velocidad hecha forma. ^3
pre: Una figura de bronce parece hecha de barro, con marcas de dedos. ¿De quién es? | De Rodin => Deja la huella a propósito. | De Bernini => Pule el mármol hasta que parece piel. | De Boccioni => Convierte la velocidad en llamas.
## Edificios: qué sostiene y qué se ve
% galeria casa-batllo Gaudí: fachada que ondula ; bauhaus Gropius: vidrio y función ; cascada Wright: terrazas sobre el agua ; gugg Gehry: titanio como escultura ; chrysler Van Alen: Art Déco
- **Curva** y color: Gaudí. ^0
- **Vidrio** y ángulo recto: Bauhaus. ^1
- **Voladizos** en la naturaleza: Wright. ^2
- **Escamas** de metal: Gehry. ^3
- **Remate** de rayos y triángulos: Art Déco. ^4
## Cuando dudas: eliminar
% dib 100 56 | ico q 14 20 9 ambar image & t 14 36 ¿de quién es? & caja a 42 10 24 9 gris Giotto & caja b 42 24 24 9 gris Rubens & caja c 42 38 24 9 gris Monet & caja d 78 24 24 9 gris Mondrian :: Cuatro opciones | ico s 14 48 4.6 azul clock & t 37 50 mancha suelta: XIX :: ¿De qué siglo parece? | +ico x1 55 10 4 rojo ban & +ico x2 91 24 4 rojo ban :: Tacha los imposibles | ico e 78 42 5 lila scan-eye & t 78 52 sin contorno & +ico x3 55 24 4 rojo ban :: Busca una seña | tinte c verde & +ico ok 55 38 4 verde check :: Decide
- No la reconoces. Tranquilidad: hay método. ^0
- El **siglo** elimina la mitad. ^1
- Tacha. ^2
- Una **seña** segura vale más que tres dudas. ^3
- Y contesta: no dejes huecos si no **resta**. ^4
! Fiarse del tema: muchos pintan caballos o mujeres; lo que delata es cómo.
> En Madrid: relacionar cinco autores o movimientos con cinco imágenes, 2 puntos.
parejas: Cada seña, con su nombre | Oro y dibujo plano = Klimt ; Retícula y primarios = Mondrian ; Voladizos sobre el agua = Wright ; Cuerpo que deja estela = Boccioni
escribe: Explica cómo reconocerías una obra de Van Gogh, una de Mondrian y una escultura de Giacometti. | Van Gogh: pincelada gruesa que ondula y color intenso ; Mondrian: líneas negras rectas y rojo, azul y amarillo ; Giacometti: figuras muy delgadas, de superficie rugosa ; Justificas con lo que se ve, no solo con el nombre
* Una imagen tiene un único cuadrado oscuro sobre fondo claro. ¿Quién? | Malévich => Lo mínimo, sin red. | Mondrian => Pondría una retícula. | Monet => Pintaría la luz.
* Una escultura camina y su cuerpo parece llama. ¿Quién? | Boccioni => Futurismo en bronce. | Rodin => Sus cuerpos no se deshacen por la velocidad. | Bernini => Es barroco y en mármol.
* Una fachada de vidrio con talleres detrás y letras verticales. ¿Qué es? | la Bauhaus de Gropius => El edificio de Dessau. | la Casa Batlló de Gaudí => Es curva y de color. | el Chrysler de Van Alen => Es un rascacielos.
* Has unido tres imágenes seguras y te quedan dos. ¿Qué haces? | mirar el siglo de cada una => Suele descartar a la mitad. | dejarlas en blanco => Se pierde la oportunidad. | cambiar las seguras => No hay motivo.
? ¿Qué seña distingue a Klimt de Mucha? :: Klimt usa oro y dibujo de mosaico; Mucha, contorno marcado y letras de cartel.
? ¿Qué diferencia a Malévich de Mondrian? :: Malévich deja formas simples flotando en el vacío; Mondrian ordena la superficie con una retícula.
? ¿Qué diferencia el David de Miguel Ángel del de Bernini? :: El de Miguel Ángel está quieto, antes de actuar; el de Bernini, en pleno lanzamiento.
? ¿Cómo reconoces un edificio de Frank Lloyd Wright en plena naturaleza? :: Por las terrazas voladas que siguen el terreno.
? ¿Qué tres preguntas ayudan a reconocer a un pintor? :: Si manda la línea o la mancha, si el color copia o inventa y si la pincelada se esconde o se ve.
guia: ¿De quién es esta obra?
ver: obra degas~ ^0
paso: ¿Qué manda en la imagen? | el cuerpo en movimiento => Es una bailarina vista desde arriba. | la arquitectura => El fondo apenas se define. | el paisaje => Son decorados.
paso: ¿Qué tiene de fotografía? | el encuadre descentrado => La figura no está en el medio. | la nitidez => Es borrosa. | el blanco y negro => Hay color.
paso: ¿Quién encaja? | Degas => Bailarinas, pastel y encuadres atrevidos. | Mondrian => No pinta figuras así. | Friedrich => Pinta paisajes.
fin: *La estrella*, pastel de Degas: escenario visto desde un palco, figura descentrada y luz que sube desde abajo.
`);
