/* Ejercicios de Diseño. El formato, en js/ejercicios.js. */
EJER('diseno', String.raw`
# proceso-diseno
caso: Un hospital pide: «Queremos un cartel más bonito en la entrada». La gente se pierde al buscar urgencias.
r: ¿Cuál es el problema de diseño? | Que la gente no encuentra urgencias | Que el cartel es feo => Es lo que dice el cliente, no lo que pasa. | Que falta un color corporativo => No ayuda a nadie a llegar.
s: El encargo habla de un objeto: un cartel.
s: El problema es de una persona: está nerviosa y perdida.
s: Se va, se mira dónde duda la gente y se pregunta.
s: Quizá la solución sea una línea en el suelo y no un cartel.
clave: No resuelvas lo que te piden hasta saber qué falla.
caza: Del problema al encargo | El documento con el encargo es ((el briefing)). Tiene que decir qué, ((para quién)), con qué límites y para cuándo. Lo primero del proceso es [[dibujar => investigar => Sin saber qué pasa, dibujas a ciegas.]]. El proceso va [[siempre hacia delante => hacia delante y hacia atrás => Al probar se descubre algo y se vuelve.]]. Observar enseña lo que la gente ((hace)), que no siempre es lo que dice.

# bocetos-prototipos
caso: Tienes diez minutos. Un compañero dibuja una idea con mucho detalle. Otro, ocho en miniatura.
r: ¿Quién va mejor al principio? | El de las ocho miniaturas | El del dibujo detallado => Se ha casado con la primera idea sin compararla. | Da igual => La primera idea casi nunca es la mejor.
s: Primero se diverge: cantidad, rápido y pequeño.
s: Después se converge: se comparan con los requisitos.
s: Se elige una y entonces se detalla.
s: Un boceto barato se tira sin pena.
clave: Cuanto antes te equivoques, menos cuesta.
vf: Equivocarse barato
+ Un prototipo de cartón ya sirve para probar el tamaño => Responde a esa pregunta.
- Un prototipo debe parecer el producto final => Depende de lo que quieras probar.
- Converger es sacar más ideas => Es elegir. Sacar ideas es divergir.

# probar-justificar
caso: Das tu prototipo de abrelatas a una persona mayor. Lo coge al revés. Tú dices: «No, es así».
r: ¿Qué has hecho mal? | Explicarle cómo se usa | Dárselo a una persona mayor => Es quien lo va a usar. | Probar demasiado pronto => Nunca es demasiado pronto.
s: Cuando se venda, tú no estarás al lado.
s: Si lo coge al revés, el fallo es del objeto.
s: Calla, mira y apunta: dónde duda, qué intenta.
s: Después cambias la forma para que se entienda sola.
clave: En una prueba no se enseña: se observa.
caza: La memoria | La memoria explica ((por qué)) se ha tomado cada decisión. «Es azul porque me gusta» [[vale => no vale => Falta relacionarlo con el usuario o con la función.]]. «Es amarillo para verlo de noche» ((vale)). Una prueba con cinco personas [[no sirve => ya descubre muchos fallos => Los más graves se repiten enseguida.]].

# campos-diseno
caso: Un jarrón hecho a mano, único y firmado. Un botijo de un alfarero. Una botella de plástico de la que se hacen millones.
r: ¿Qué son? | Arte, artesanía y diseño industrial | Artesanía, arte y diseño industrial => El botijo es de uso y de oficio: artesanía. | Diseño los tres => El diseño separa pensar y fabricar en serie.
s: Arte: pieza única, para expresar.
s: Artesanía: útil, a mano, con técnica heredada.
s: Diseño industrial: se proyecta una vez y se fabrica muchas.
s: La frontera se cruza: hay sillas en los museos.
clave: Pregunta cuántas se hacen, quién las hace y para qué.
caza: Ramas | Los libros y revistas son diseño ((editorial)). Las flechas de un aeropuerto son [[publicitario => señalética => Orientan, no venden.]]. Los envases son ((packaging)). Un escaparate es [[interiorismo => escaparatismo => El interiorismo es el espacio por dentro.]]. El telar de Jacquard usaba ((tarjetas perforadas)). El ecodiseño piensa en [[el reciclaje solo => toda la vida del producto => Desde el material hasta el final.]].

# historia-diseno
caso: Hacia 1870 un inglés ve muebles de fábrica feos y mal hechos. Propone volver al taller y diseña papeles pintados con pájaros y hojas.
r: ¿Quién es? | William Morris | Marcel Breuer => Hizo muebles de tubo de acero, en serie, en los años veinte. | Hector Guimard => Hizo las entradas del metro de París, después.
s: Movimiento: Arts and Crafts.
s: Quería objetos bellos y trabajo digno.
s: Su contradicción: a mano salía caro, y solo podían comprarlo los ricos.
s: La Bauhaus lo resuelve después: acepta la máquina.
clave: La pregunta de todo el diseño: ¿bueno y para todos?
caza: Curvas por Europa | El Art Nouveau se da hacia ((1900)). Se inspira en [[las máquinas => las plantas => Tallos, flores, alas de insecto.]]. En España se llama ((modernismo)). Los carteles de Sarah Bernhardt son de [[Toulouse-Lautrec => Mucha => Toulouse-Lautrec hizo los del Moulin Rouge.]].

# bauhaus
caso: Una lámpara de mesa: base redonda, tubo, media esfera de vidrio. Nada más.
r: ¿Qué principio sigue? | La forma sigue a la función | El adorno demuestra calidad => Es la idea contra la que lucha. | Cada pieza debe ser única => Estaba pensada para fabricarse en serie.
s: Cada parte hace algo: apoyar, sostener, repartir la luz.
s: Si quitas una, deja de funcionar. Si añades otra, sobra.
s: Es la lámpara de Wagenfeld, de 1924, en la Bauhaus.
s: La frase es de Louis Sullivan, de treinta años antes.
clave: Prueba a quitar piezas hasta que falle.
caza: Los nombres | La Bauhaus la fundó ((Walter Gropius)). El último director fue [[Breuer => Mies van der Rohe => Hasta el cierre en 1933.]]. La silla Wassily es de ((Marcel Breuer)). Marianne Brandt trabajaba en ((metal)). Con Mies colaboró en muebles y espacios [[Anni Albers => Lilly Reich => Anni Albers era tejedora.]]. Antes de la Bauhaus ya unía arte e industria el [[De Stijl => Deutscher Werkbund => De 1907.]].

# quien-hizo-que
caso: Una silla de listones negros, un tablero rojo de respaldo y otro azul de asiento, con las puntas amarillas.
r: ¿De quién es? | De Gerrit Rietveld | De Eero Saarinen => Sus sillas son curvas, como un tulipán. | De William Morris => Usaba madera y telas con plantas.
s: Es la silla Roja y Azul.
s: Lleva a tres dimensiones un cuadro de Mondrian.
s: Movimiento: De Stijl, en Holanda.
s: Líneas rectas y colores primarios.
clave: Rojo, azul, amarillo y ángulo recto: De Stijl.
caza: Seis imágenes | La cuña roja contra el círculo blanco es ((constructivismo)). El fundador de la revista *De Stijl* fue [[Mondrian => Theo van Doesburg => Mondrian era su pintor más conocido.]]. La silla Tulip es de ((Saarinen)). Alvar Aalto usaba sobre todo [[tubo de acero => madera curvada => Más cálida.]]. El organicismo toma sus formas de ((la naturaleza)).

# funcionalismo
caso: Una radio blanca, lisa, con cuatro botones en fila y una rejilla de agujeros.
r: ¿De quién puede ser? | De Dieter Rams | De Ettore Sottsass => Llenaría la radio de colores y formas raras. | De Mucha => Es de carteles con flores, medio siglo antes.
s: Diseñaba para Braun, en Alemania.
s: Su lema: menos, pero mejor.
s: Cada cosa se entiende sin instrucciones.
s: El primer iPod se parece mucho a una radio suya.
clave: Buen diseño es el diseño mínimo que se entiende solo.
caza: Orden suizo | El estilo suizo ordena la página con ((una retícula)). La letra que lo representa es la [[Times => Helvetica => De 1957, sin remates.]]. La Escuela de ((Ulm)) siguió el camino de la Bauhaus. En el estilo suizo el texto va [[centrado => alineado a la izquierda => Y el blanco también cuenta.]].

# diseno-hoy
caso: Una estantería de colores chillones con baldas torcidas. No es muy práctica y hace sonreír.
r: ¿De qué grupo es? | Memphis | La Bauhaus => Quitaría todo lo que no sirve. | La Escuela de Ulm => Buscaba método y sobriedad.
s: Es la Carlton, de Ettore Sottsass, de 1981.
s: Se burla del «menos es más».
s: Un objeto también puede emocionar o hacer gracia.
s: Es posmodernismo: mezcla, ironía y color.
clave: Después de la regla viene la risa.
caza: Roto o viejo | Cambiar de móvil porque parece antiguo es obsolescencia ((percibida)). Una impresora que se bloquea tras tantas copias es [[percibida => programada => Está pensado en la fábrica.]]. *Diseñar para el mundo real* es de ((Victor Papanek)). Las lámparas PET, con botellas recicladas, son de [[Philippe Starck => Álvaro Catalán de Ocón => Con tejedores de varios países.]].

# diseno-grafico
caso: En un rótulo, la A y la V parecen más separadas que las demás letras. Las acercas un poco.
r: ¿Qué has ajustado? | El *kerning* | El *tracking* => Cambia el aire de toda la palabra por igual. | El interlineado => Es el espacio entre renglones.
s: La A y la V tienen lados inclinados: entre las dos queda un hueco.
s: Aunque la distancia sea la misma, el ojo ve más.
s: El *kerning* corrige un par de letras.
s: No se mide: se mira.
clave: Entre dos letras, kerning. En toda la palabra, tracking. Entre líneas, interlineado.
caza: Voces | Una letra con remates finos es ((romana)). Sin remates es [[egipcia => palo seco => La egipcia tiene remates gruesos.]]. La altura de la x mide [[las mayúsculas => las minúsculas sin rabo => a, c, e, x.]]. Para un texto largo conviene un interlineado ((algo mayor que el cuerpo)). Un texto entero en mayúsculas se lee [[mejor => peor => Todas las palabras tienen la misma silueta.]].

# cartel-jerarquia
caso: Un cartel de un concierto tiene el nombre del grupo, la fecha, el lugar y los patrocinadores, todo al mismo tamaño.
r: ¿Qué le falta? | Jerarquía | Más colores => Con más colores habría más desorden. | Más texto => Ya hay demasiado que mirar a la vez.
s: Decide qué se lee primero, segundo y tercero.
s: Primero, el grupo. Después, fecha y lugar. Al final, los patrocinadores.
s: Lo consigues con tamaño, peso, color y espacio alrededor.
s: Entorna los ojos: lo que sigues viendo es lo primero.
clave: Si todo grita, no se oye nada.
caza: Que lo lea todo el mundo | El contraste mínimo recomendado para un texto normal es de ((4,5 a 1)). Un gris claro sobre blanco [[cumple => no cumple => Mucha gente no puede leerlo.]]. Un dibujo que se entiende sin idioma es ((un pictograma)). El blanco de una página [[está desperdiciado => también se diseña => Separa y da importancia.]]. Informar solo con el color [[es suficiente => no es suficiente => Hay personas que no distinguen el rojo del verde.]].

# marca
caso: Una marca tiene un dibujo de un pájaro al lado de su nombre. A veces usa solo el pájaro.
r: ¿Qué tipo de marca es? | Imagotipo | Isologo => Dibujo y texto estarían fundidos: no se podrían separar. | Logotipo => Sería solo el nombre, con su letra.
s: Logotipo: solo letras.
s: Isotipo: solo símbolo.
s: Imagotipo: los dos, separables.
s: Isologo: los dos, inseparables, como un escudo.
clave: Intenta separarlos: si puedes, imagotipo.
caza: Normas y color | Las reglas de una marca están en ((el manual de identidad)). En una pantalla se usa ((RGB)). En una imprenta, [[RGB => CMYK => Cian, magenta, amarillo y negro.]]. Una marca tiene que funcionar también [[solo en color => en blanco y negro y en pequeño => En un sello o en un móvil.]].

# percepcion-composicion
caso: Doce puntos iguales. Los ves como tres grupos de cuatro porque están más juntos entre sí.
r: ¿Qué ley es? | Proximidad | Semejanza => Agruparía por el color o la forma, y aquí son iguales. | Cierre => Completaría una figura incompleta.
s: El cerebro ordena antes de pensar.
s: Lo que está cerca parece del mismo grupo.
s: En un menú, separar los postres con un espacio ya los agrupa, sin poner una línea.
clave: El espacio es la forma más barata de ordenar.
caza: Ver el todo | La escuela que estudió esto es ((la Gestalt)). Si unos puntos son rojos y otros azules, agrupas por [[proximidad => semejanza => Se parecen en el color.]]. El panda de WWF, sin contorno completo, usa la ley de ((cierre)). En la copa y las dos caras lo que cambia es [[el color => cuál es la figura y cuál el fondo => No se ven las dos a la vez.]].

# ritmo-peso-color
caso: Una fachada repite ventana grande, ventana pequeña, ventana grande, ventana pequeña.
r: ¿Qué ritmo es? | Alterno | Constante => Todas serían iguales. | Creciente => Irían de menor a mayor.
s: Ritmo es repetir con un orden.
s: Constante: siempre lo mismo. Alterno: dos elementos que se turnan. Creciente: cada vez más.
s: Funciona como en la música: fuerte, débil, fuerte, débil.
clave: Pregunta qué viene después: si lo sabes, hay ritmo.
caza: Módulo, peso y luz | La pieza que se repite es ((el módulo)). La proporción áurea vale cerca de ((1,618)). Una composición con diagonales es [[estática => dinámica => La estática usa horizontales y verticales.]]. Sumar luz roja, verde y azul da [[negro => blanco => El negro sale al sumar tintas.]]. La imprenta trabaja con síntesis ((sustractiva)).

# producto-espacios
caso: Diseñas la altura de una puerta y la altura de un estante para que casi todo el mundo pueda usarlos.
r: ¿Para quién mides cada uno? | La puerta, el más alto; el estante, el más bajo | La puerta, el más bajo; el estante, el más alto => El alto se daría en la cabeza y el bajo no llegaría. | Los dos, la persona media => La mitad quedaría fuera en cada caso.
s: Si hay que caber, se mira a los más grandes: percentil 95.
s: Si hay que llegar, se mira a los más pequeños: percentil 5.
s: Si hay que ajustar, como en una silla de oficina, se hace regulable.
clave: Caber, grandes. Llegar, pequeños. Nadie es la media.
caza: Medidas del cuerpo | La antropometría ((mide el cuerpo)). La ergonomía [[mide el cuerpo => adapta el objeto a la persona => Usa esas medidas.]]. Percentil 95 quiere decir que el 95 % mide [[más => igual o menos => Solo un 5 % es más grande.]]. Una silla con altura regulable es ((ajustable)).

# envase
caso: Un ingeniero suizo vuelve de pasear con el perro lleno de semillas pegadas. Las mira al microscopio y ve ganchos.
r: ¿Qué inventó? | El velcro | El celo => Usa un adhesivo, no ganchos. | La cremallera => Tiene dientes que encajan.
s: Copió el gancho de la planta y el pelo del perro.
s: Eso es biomimética: tomar soluciones de la naturaleza.
s: Otro caso: el morro del tren bala imita el pico del martín pescador.
clave: La naturaleza lleva millones de años probando prototipos.
caza: Inclusión y envase | Una rampa la usan sillas de ruedas, carritos y ((maletas)). Eso es diseño ((inclusivo)). Un envase de cartón y plástico pegados se recicla [[mejor => peor => Hay que separar los materiales.]]. Las pestañas para pegar una caja son las ((solapas)). El nombre de un producto se protege con [[una patente => una marca => La patente es para inventos.]].

# espacios
caso: En una cocina, el fregadero está en una punta, la placa en otra y la nevera en el pasillo.
r: ¿Qué falla? | El recorrido | La iluminación => No sabemos nada de la luz. | El estilo => Puede ser bonita y agotadora.
s: Casi todo el tiempo se va de la nevera al fregadero y de ahí a la placa.
s: Esos tres puntos forman el triángulo de la cocina.
s: Si está bien, son pocos pasos y nadie lo cruza.
s: Antes de colocar muebles, dibuja los pasos de quien vive ahí.
clave: Un espacio se diseña con los pies.
caza: Luz y ruido | La luz que cubre toda la sala es ((general)). La de una lámpara de lectura, [[ambiental => puntual => La ambiental crea sensación, no sirve para leer.]]. Una sala con todo duro y liso tiene [[poco => mucho => El sonido rebota. Telas y alfombras lo absorben.]] eco. En una casa, el dormitorio es una zona ((privada)).

# factores-encargo
caso: Te piden justificar unas tijeras. Escribes: «Son ergonómicas, seguras y sostenibles».
r: ¿Qué falta? | Decir cómo lo son | Más adjetivos => Nombrar un factor no es aplicarlo. | El precio => Puede ir, pero no arregla la frase.
s: Ergonómicas: ojos de distinto tamaño, para el pulgar y para dos dedos.
s: Seguras: punta redonda.
s: Sostenibles: tornillo en lugar de remache, para poder afilarlas.
s: Cada factor lleva su decisión y su para qué.
clave: Factor, decisión, motivo. Tres piezas por frase.
vf: Una lista para todo
+ El mismo factor puede chocar con otro => Más seguro suele ser más caro: hay que elegir y explicarlo.
- La función de un objeto es solo para qué sirve => También puede ser simbólica o estética.
- El coste no es cosa del diseño => Un buen diseño que nadie puede pagar no resuelve el problema.

# envase-marca-cartel
caso: Diseñas un bote de champú. Queda precioso, liso y redondo.
r: ¿Qué problema tendrá? | Se escurre en la ducha | Es difícil de leer => No se dice nada del texto. | Pesa demasiado => No depende de que sea liso.
s: Imagina el momento: ducha, ojos cerrados, manos con jabón.
s: Hace falta un sitio donde agarrar, un tapón que se abra con una mano y no confundirlo con el gel.
s: Se puede distinguir al tacto, con una forma o un relieve.
clave: Diseña para el peor momento de uso, no para la foto.
caza: Marca y cartel | Una marca se dibuja primero en ((un solo color)). Un cartel tiene unos ((tres segundos)). En un cartel conviene [[contar todo => una idea => Lo demás se busca después.]]. Un logotipo con muchos detalles [[gana => se pierde => A 16 píxeles no queda nada.]] en pequeño.

# analizar-mejorar
caso: Miras el cartel de una farmacia y escribes: «No me gusta, es feo».
r: ¿Cómo lo conviertes en análisis? | Decir a quién le falla y en qué | Decir que es muy feo => Sigue siendo una opinión. | Proponer otro color sin más => Falta el problema que resuelve.
s: Compruébalo: la letra mide 1 cm y hay que leerla desde la acera de enfrente.
s: A quién: a quien pasa en coche o ve mal.
s: Solución: letra cuatro veces mayor y menos texto.
s: Ahora se puede discutir y medir.
clave: De «no me gusta» a «no se lee a diez metros».
caza: La mejora justa | Se cambia ((lo que falla)). Lo que funciona [[también => no se toca => Si no, no es una mejora: es otro diseño.]]. Toda mejora dice qué ((se gana)) y qué [[se inventa => se pierde o cuesta => Más grande, más caro.]]. El análisis y la propuesta tienen que ir ((unidos)).

# proyecto-examen
caso: El examen pide un expositor de gafas para una feria, desmontable, para dos personas. Empiezas por dibujar un expositor precioso de una pieza.
r: ¿Qué has pasado por alto? | Un requisito | La perspectiva => Puede estar muy bien dibujado. | El color => El encargo no dice nada de él.
s: Subraya el encargo: qué, para quién, dónde y con qué límites.
s: Requisitos: ferias, desmontable, lo montan dos personas.
s: Lo que no dice lo decides tú, y lo explicas.
s: Antes de pasar a limpio, repasa la lista.
clave: Un proyecto precioso que incumple el encargo suspende.
caza: De la hoja en blanco a la lámina | Conviene sacar ((tres ideas)) y elegir una. El dibujo principal va en [[planta => perspectiva => Se entiende de un vistazo.]]. Las flechas explican ((el uso)). La memoria repite [[lo que ya se ve => el porqué de las decisiones => Lo que se ve no hace falta contarlo.]]. Al final se deja tiempo para ((comprobar los requisitos)).
`);
