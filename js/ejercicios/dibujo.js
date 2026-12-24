/* Ejercicios de Dibujo Técnico. El formato, en js/ejercicios.js. */
EJER('dibujo', String.raw`
# tangencias
gen: tangentes-distancia
caso: Tienes que redondear una esquina de 90° con un arco de 15 mm de radio que enlace las dos rectas.
r: ¿Dónde pinchas el compás? | A 15 mm de cada recta | En el vértice de la esquina => El arco cortaría las rectas en ángulo recto, no las tocaría con suavidad. | A 15 mm del vértice => Tiene que estar a 15 mm de las rectas, no del punto.
s: El centro de un arco tangente a una recta está a una distancia igual al radio.
s: Traza una paralela a cada recta, por dentro, a 15 mm.
s: Donde se cortan las dos paralelas está el centro.
s: Desde él, baja una perpendicular a cada recta: ahí están los puntos de tangencia, donde el arco empieza y acaba.
clave: Primero el centro, después los puntos de tangencia y al final el arco.
caza: Reglas de tangencia | El radio en el punto de tangencia es ((perpendicular)) a la recta tangente. Dos circunferencias tangentes tienen los centros y el punto de tangencia [[en triángulo => alineados => Siempre en la misma recta.]]. Para trazar tangentes desde un punto exterior se usa el arco capaz de [[60° => 90° => Es la circunferencia que tiene por diámetro el segmento del punto al centro.]]. Desde un punto exterior salen ((dos)) tangentes, y miden [[distinto => lo mismo => Los dos triángulos rectángulos son iguales.]].

# potencia
gen: potencia-punto
caza: Potencia y eje radical | La potencia de un punto que está en la circunferencia vale ((cero)). Si el punto está dentro, es [[positiva => negativa => Las dos distancias se miden en sentidos opuestos.]]. El eje radical es el lugar de los puntos con ((la misma potencia)) respecto a dos circunferencias. Es [[paralelo => perpendicular => Corta en ángulo recto a la recta que une los centros.]] a la línea de los centros. Si las circunferencias se cortan, el eje radical pasa por ((los dos puntos de corte)). El centro radical es de [[dos => tres => Es donde se cortan sus tres ejes radicales.]] circunferencias.

# conicas
gen: elipse-focos
caso: Clavas dos chinchetas a 8 cm, atas una cuerda de 10 cm a las dos y la tensas con un lápiz. Das la vuelta.
r num: ¿Cuánto mide el eje mayor de la elipse, en cm? | 10 | cm
s: En cada punto, la suma de las distancias a las chinchetas es la cuerda entera.
s: En un extremo del eje mayor, la distancia a la chincheta lejana más la de la cercana sigue siendo 10 cm.
s: Esa suma es justo el eje mayor: 10 cm.
s: Las chinchetas son los focos. El eje menor sale del triángulo: $b=\sqrt{5^2-4^2}=3$, es decir, 6 cm.
clave: La cuerda es el eje mayor.
vf: Un cono y un cuchillo
+ Un corte paralelo a una generatriz da una parábola => Es el único caso en que la curva no se cierra ni tiene dos ramas.
- Un corte perpendicular al eje da una elipse => Da una circunferencia.
- Si se acercan los focos, la elipse se aplasta más => Se parece más a una circunferencia. Si coinciden, lo es.

# hiperbola-parabola
caso: Un punto de una parábola está a 23 mm del foco.
r num: ¿A qué distancia está de la directriz? | 23 | mm
s: Una parábola es el conjunto de puntos que están igual de lejos del foco y de la directriz.
s: Por tanto, está a 23 mm de la directriz.
s: Así se dibuja por puntos: una paralela a la directriz a 23 mm y un arco desde el foco con radio 23. Donde se cortan, hay un punto.
s: El vértice está justo en medio del foco y la directriz.
clave: Misma distancia al punto y a la recta. Esa es toda la parábola.
caza: Dos curvas abiertas | En la hipérbola es constante la [[suma => diferencia => La suma es de la elipse.]] de distancias a los focos. Las rectas a las que se acerca sin tocarlas son ((las asíntotas)). La hipérbola tiene ((dos ramas)). La recta que ayuda a definir la parábola es [[la asíntota => la directriz => La parábola no tiene asíntotas.]]. En una antena parabólica, el receptor se coloca en ((el foco)), porque ahí llegan [[la mitad => todas => Los rayos paralelos al eje se reflejan hacia él.]] las señales.

# tangentes-conicas
caso: Tienes una elipse, sus focos y un punto P de ella. Unes P con los dos focos.
r: ¿Cómo se traza la tangente en P? | Bisectriz del ángulo exterior | Bisectriz del ángulo interior => Esa es la normal en la elipse. En la hipérbola sí sería la tangente. | Perpendicular al eje mayor => Solo pasa en los dos extremos de ese eje.
s: Los segmentos de P a los focos se llaman radios vectores.
s: Forman dos ángulos: el que mira hacia dentro y el que queda fuera, al prolongar uno.
s: La tangente reparte en dos el exterior. La normal, perpendicular a ella, reparte el interior.
s: Por eso en una sala elíptica lo que se dice en un foco se oye en el otro: el sonido rebota de uno a otro.
clave: Elipse, exterior. Hipérbola, interior.
caza: Dos circunferencias que ayudan | La circunferencia focal tiene el centro en ((un foco)) y radio [[a => 2a => Es el eje mayor entero.]]. La principal tiene el centro en [[un foco => el centro de la elipse => Y pasa por los extremos del eje mayor.]] y radio ((a)). El simétrico de un foco respecto a una tangente está en la circunferencia ((focal)). El pie de la perpendicular desde un foco a la tangente está en la [[focal => principal => Queda a mitad de camino.]].

# homologia
caso: Conoces el centro O, el eje y dos puntos homólogos, A y A′. Buscas el homólogo de B.
r: ¿Qué haces primero? | Prolongar AB hasta el eje | Unir A′ con el centro O => Esa recta pasa por A y no dice nada de B. | Unir B con el punto A′ => No son homólogos: esa recta no sirve.
s: La recta AB corta al eje en un punto M. Ese punto es doble: es su propio homólogo.
s: La recta homóloga pasa por M y por A′. Trázala.
s: B′ tiene que estar en línea con O y B. Traza OB.
s: Donde OB corta a MA′ está B′.
clave: Un punto homólogo sale de dos rectas: una que viene del eje y otra que pasa por el centro.
caza: Las dos reglas | Un punto y su homólogo están alineados con ((el centro)). Dos rectas homólogas se cortan en [[el centro => el eje => O son las dos paralelas a él.]]. Los puntos del eje son ((dobles)). Una recta que pasa por el centro se transforma en [[su perpendicular => ella misma => Aunque sus puntos cambian de sitio.]]. La homología aparece al cortar ((una pirámide)) por dos planos.

# afinidad
caso: Abates un plano para ver un triángulo en verdadera magnitud. Los vértices se mueven en líneas perpendiculares a la charnela.
r: ¿Qué relación hay entre el triángulo abatido y su proyección? | Una afinidad | Una homotecia => Tendría un centro y las figuras serían semejantes. | Una simetría => Las dos figuras serían iguales, y la proyección está deformada.
s: Todas las líneas que unen un vértice con su transformado son paralelas.
s: Eso es una homología con el centro en el infinito: una afinidad.
s: El eje es la charnela, porque sus puntos no se mueven.
s: Sirve para ahorrar trabajo: abates un vértice y sacas los demás con la afinidad.
clave: Rectas de unión paralelas, afinidad. Que se juntan en un punto, homología.
vf: Homología o afinidad
+ En una afinidad, dos rectas paralelas siguen siendo paralelas => El infinito no se mueve de sitio.
- En una homología, las paralelas siguen siempre paralelas => Suelen acabar cortándose en un punto de la recta límite.
- La afinidad no tiene eje => Lo tiene. Lo que está en el infinito es el centro.

# casos-limite
caso: Una circunferencia no toca la recta límite de su figura.
r: ¿Qué sale al transformarla por homología? | Una elipse | Una parábola => Saldría si fuera tangente a la recta límite. | Una hipérbola => Saldría si la cortara en dos puntos.
s: Los puntos de la recta límite se van al infinito.
s: Si la circunferencia no tiene ninguno, su transformada no llega al infinito: es cerrada.
s: Si tiene uno, se abre por un sitio: parábola. Si tiene dos, por dos: hipérbola.
s: En casos particulares la elipse puede ser otra circunferencia.
clave: Cuenta los puntos en común: cero, elipse; uno, parábola; dos, hipérbola.
caza: Los límites | La recta límite es [[perpendicular => paralela => Las rectas homólogas a la del infinito son paralelas al eje.]] al eje. Sus puntos tienen el homólogo en ((el infinito)). Una homotecia es una homología con [[el centro => el eje => Por eso las rectas homólogas son paralelas.]] en el infinito. En una homotecia las figuras son ((semejantes)): tienen los mismos [[lados => ángulos => Los lados son proporcionales.]].

# diedrico
caso: Un punto está a 20 mm del suelo y a 35 mm de la pared vertical.
r: ¿Cómo se coloca en el papel? | Alzado a 20 y planta a 35 | Alzado a 35 y planta a 20 => Al revés: el alzado enseña la altura. | Los dos a 20 => Cota y alejamiento son distintos.
s: La cota es la altura sobre el plano horizontal: 20 mm. Se ve en el alzado, por encima de la línea de tierra.
s: El alejamiento es la distancia al plano vertical: 35 mm. Se ve en la planta, por debajo.
s: Las dos proyecciones están en la misma perpendicular a la línea de tierra.
clave: Arriba, lo alto que está. Abajo, lo lejos que está.
caza: Un solo papel | La línea donde se unen los dos planos es ((la línea de tierra)). Un punto con cota cero está en el plano [[vertical => horizontal => Está apoyado en el suelo.]]. Para que un punto esté en una recta, sus proyecciones tienen que estar en [[una => las dos => Una sola no basta: puede coincidir por casualidad.]] de la recta. Una recta horizontal tiene el alzado ((paralelo a la línea de tierra)). Una recta vertical se ve en planta como ((un punto)).

# plano-diedrico
caso: Buscas dónde corta una recta r a un plano oblicuo α.
r: ¿Cuál es el primer paso? | Meter r en un plano auxiliar | Abatir el plano α => Serviría para medir en él, no para hallar el corte. | Hallar las trazas de r => Ayuda poco: no dice dónde toca a α.
s: Se usa un plano que contenga a r y sea fácil: uno proyectante, de canto.
s: Se halla la recta i donde se cortan ese plano y α.
s: r e i están en el mismo plano auxiliar, así que se cortan. Ese punto es el que buscas.
s: Falta decidir qué parte de r se ve y qué parte queda tapada.
clave: Plano que contiene, recta de corte, punto. Siempre los mismos tres pasos.
caza: Trazas | La traza de un plano es donde corta ((a los planos de proyección)). Las dos trazas de un plano oblicuo se juntan en [[el infinito => la línea de tierra => Salvo que el plano sea paralelo a ella.]]. Una recta perpendicular a un plano tiene sus proyecciones ((perpendiculares a las trazas)). Un plano de perfil tiene las dos trazas [[paralelas => perpendiculares => Se ven como una sola línea vertical.]] a la línea de tierra.

# medir-diedrico
gen: verdadera-magnitud
caso: Tienes que hallar la forma real de un triángulo que está en un plano oblicuo.
r: ¿Qué método conviene? | Abatir el plano | Leerlo en la planta => En planta se ve deformado: el plano está inclinado. | Medir sus lados en el alzado => También están deformados.
s: Se elige una charnela: la traza horizontal del plano.
s: Se gira el plano alrededor de ella hasta tumbarlo en el horizontal.
s: Un vértice se abate con un triángulo rectángulo. Los otros, con la afinidad.
s: En el papel queda el triángulo de verdad, con sus ángulos y sus lados.
clave: Para un segmento basta el triángulo. Para una figura, mejor abatir.
vf: Medir de verdad
+ Un segmento horizontal se ve en planta con su medida real => Es paralelo al plano de proyección.
- Cualquier segmento se ve en alzado con su medida real => Solo si es paralelo al plano vertical.
+ La charnela no se mueve al abatir => Es el eje de giro.

# solidos
gen: altura-tetraedro
caza: Contar caras | Euler dice que caras más vértices es igual a aristas más ((dos)). Un cubo tiene 6 caras, 8 vértices y [[10 => 12 => Compruébalo: 6 + 8 = 12 + 2.]] aristas. Un octaedro tiene ((ocho)) caras, que son [[cuadrados => triángulos => Son triángulos equiláteros.]]. Los poliedros regulares son [[siete => cinco => Tetraedro, cubo, octaedro, dodecaedro e icosaedro.]]. La sección principal del cubo es ((un rectángulo)).

# secciones
caso: Cortas un cubo con un plano que pasa por el punto medio de seis aristas y es perpendicular a una diagonal.
r: ¿Qué figura sale? | Un hexágono regular | Un cuadrado => Saldría con un plano paralelo a una cara. | Un triángulo equilátero => Saldría cerca de un vértice, con el mismo ángulo.
s: El plano corta las seis caras del cubo.
s: En cada cara deja un segmento: seis lados.
s: Todos miden lo mismo, porque unen puntos medios de aristas vecinas.
s: Un cubo no puede dar más de seis lados: tiene seis caras.
clave: El número de lados de la sección es el número de caras que corta el plano.
caza: Cortar y mirar | Para unir dos puntos de la sección tienen que estar en ((la misma cara)). Si el plano está de canto, la sección se ve en una proyección como [[un punto => una línea => Y los cortes con las aristas se leen directamente.]]. Dos caras paralelas se cortan por segmentos ((paralelos)). Un cono cortado por un plano que pasa por el vértice da [[una elipse => un triángulo => Dos generatrices y una cuerda de la base.]].

# desarrollos
gen: desarrollo-cono
caso: Una lata cilíndrica tiene 40 mm de radio y 110 mm de alto.
r num: ¿Cuánto mide de largo su etiqueta? | 251,3 | mm
s: Al despegar la etiqueta sale un rectángulo.
s: Un lado es la altura, 110 mm. El otro es el perímetro de la base.
s: $2\pi\cdot40=251{,}3$ mm.
s: Si solapa para pegarse, se añade una pestaña.
clave: Desarrollar un cilindro es desenrollar su circunferencia.
vf: Abrir como una caja
+ El desarrollo de un prisma recto es un rectángulo con sus dos bases => El rectángulo tiene de largo el perímetro de la base.
- Una esfera se puede desarrollar en plano sin deformarla => Es imposible: por eso los mapas del mundo siempre engañan.
- El radio del sector de un cono es su altura => Es su generatriz, que es mayor.

# axonometrico
gen: isometrico-reduccion
caza: Tres caras a la vez | En la isométrica los ejes forman ángulos de ((120°)). Si dos ejes se reducen igual y el tercero no, es [[trimétrica => dimétrica => En la trimétrica los tres son distintos.]]. En la caballera se ve sin deformar [[la planta => el alzado => La cara de frente. La planta sin deformar es de la militar.]]. En la caballera la profundidad se suele ((reducir a la mitad)). Caballera y militar son proyecciones [[ortogonales => oblicuas => Los rayos no llegan perpendiculares al papel.]]. La isométrica, la dimétrica y la trimétrica son ((ortogonales)).

# pieza-isometrica
caso: En una pieza isométrica hay una rampa que no sigue ningún eje.
r: ¿Cómo la dibujas? | Uniendo sus dos extremos | Midiendo su longitud real => Solo se mide sobre los ejes. Una línea inclinada queda deformada. | Con un ángulo de 30° => Los 30° son de las aristas paralelas a los ejes X e Y.
s: Localiza un extremo midiendo sobre los ejes: tanto a lo largo, tanto a lo ancho y tanto en alto.
s: Haz lo mismo con el otro.
s: Une los dos puntos: la rampa sale sola.
s: Es la razón para empezar por la caja que envuelve la pieza.
clave: Lo que no es paralelo a un eje se une, no se mide.
caza: El óvalo | Una circunferencia en una cara isométrica se ve como ((una elipse)). Con compás se dibuja un [[círculo => óvalo => Se parece mucho a la elipse y se hace con arcos.]] de [[dos => cuatro => Dos grandes y dos pequeños.]] arcos. Se inscribe en ((un rombo)), que es el cuadrado visto en esa cara. El eje mayor de la elipse de la cara de arriba es ((horizontal)).

# conica-perspectiva
caso: Dibujas la misma habitación dos veces. En la primera, la línea del horizonte está a la altura de los ojos. En la segunda, por encima del techo.
r: ¿Qué cambia en la segunda? | Se ve desde arriba | Se ve desde el suelo => Entonces el horizonte estaría muy bajo. | La habitación es más grande => El tamaño no depende del horizonte.
s: La línea del horizonte está siempre a la altura del ojo.
s: Si está por encima de todo, el ojo está por encima de todo: vista de pájaro.
s: Si está a ras de suelo, vista de hormiga.
s: Lo que está por debajo del horizonte se ve desde arriba, y lo que está por encima, desde abajo.
clave: Pregunta dónde está el horizonte y sabrás dónde está quien mira.
caza: Los nombres | El plano transparente en el que se dibuja es ((el plano del cuadro)). El suelo es el plano [[del cuadro => geometral => Donde se apoya el objeto.]]. Las rectas paralelas entre sí van a ((un mismo punto de fuga)). Las paralelas al suelo fugan en [[la línea de tierra => la línea de horizonte => La línea de tierra es donde el cuadro toca el suelo.]]. Las paralelas al cuadro [[fugan en el centro => no fugan => Se siguen viendo paralelas.]].

# dibujar-conica
caso: Dibujas un edificio de esquina: ves dos fachadas, una hacia cada lado.
r: ¿Qué perspectiva es? | Oblicua, con dos puntos de fuga | Frontal, con un punto de fuga => En ella una fachada queda paralela al cuadro. | Aérea, con tres puntos de fuga => Hace falta inclinar el cuadro, como al mirar un rascacielos hacia arriba.
s: Ninguna fachada es paralela al cuadro.
s: Las líneas horizontales de la izquierda fugan en un punto y las de la derecha en otro.
s: Los dos puntos están en la línea del horizonte.
s: Las aristas verticales siguen verticales.
clave: Cuenta las direcciones horizontales que no son paralelas al cuadro: esa es la cantidad de fugas.
caza: Medir en perspectiva | Una altura solo se mide de verdad en ((el plano del cuadro)). Para otra más lejana se lleva la medida [[a ojo => con líneas hacia el punto de fuga => Así se encoge en su justa proporción.]]. Los puntos de distancia sirven para medir ((la profundidad)). Las líneas a 45° con el cuadro fugan en [[el punto principal => el punto de distancia => Está tan lejos del principal como el ojo del cuadro.]].

# acotados
gen: pendiente-intervalo
caza: Un dibujo y un número | En el sistema acotado se usa ((una proyección)) y las cotas. Una recta con todos sus puntos en la misma cota es ((horizontal)). Graduar una recta es marcar los puntos de cota [[media => entera => Quedan separados siempre lo mismo.]]. Un plano se representa por su ((línea de máxima pendiente)). Esa línea es [[paralela => perpendicular => En planta forman ángulo recto.]] a las horizontales del plano. Con más pendiente, el intervalo es [[mayor => menor => Se sube un metro en menos espacio.]].

# cubiertas
caso: Una casa rectangular de 8 m por 14 m tiene un tejado a cuatro aguas con la misma pendiente en todas.
r num: ¿Cuánto mide la cumbrera, en metros? | 6 | m
s: Con igual pendiente, cada línea de encuentro en planta es la bisectriz de la esquina: 45°.
s: Las dos bisectrices de un lado corto se juntan a 4 m de ese lado, la mitad del ancho.
s: Pasa lo mismo en el otro extremo: se pierden 4 m por cada lado.
s: Cumbrera: $14-4-4=6$ m.
clave: En un rectángulo, la cumbrera es el largo menos el ancho.
caza: El tejado y el agua | El borde bajo por donde cae el agua es ((el alero)). La línea más alta, horizontal, es ((la cumbrera)). Una esquina que sale hacia fuera da una [[limahoya => limatesa => Reparte el agua a los dos lados.]]. Una esquina hacia dentro da una [[limatesa => limahoya => Recoge el agua: ahí va un canalón.]]. Si las pendientes son distintas, en lugar de la bisectriz se unen puntos ((de igual cota)).

# terrenos
caso: En un mapa a escala 1:1000 con curvas cada 5 m, dos curvas seguidas están a 10 mm.
r num: ¿Qué pendiente hay, en %? | 50 | %
s: Los 10 mm del papel son $10\cdot1000=10\,000$ mm, 10 m en la realidad.
s: Entre dos curvas se suben 5 m.
s: Pendiente: $\dfrac{5}{10}=0{,}5$, un 50 %.
s: Si las curvas estuvieran a 5 mm, sería el 100 %: una ladera de 45°.
clave: Curvas juntas, cuesta fuerte.
caza: Curvas y explanadas | La diferencia de altura entre dos curvas seguidas es ((la equidistancia)). Dos curvas de distinta cota [[se cruzan a veces => no se cruzan => Un punto no puede tener dos alturas.]]. Cortar el terreno con un plano vertical da ((un perfil)). Para hacer una explanada en una ladera se quita tierra en el [[terraplén => desmonte => En el terraplén se añade.]] y se añade en el ((terraplén)).

# normalizacion
caso: Dibujas una pieza en el sistema europeo, de primer diedro.
r: ¿Dónde pones la planta? | Debajo del alzado | Encima del alzado => Es el sistema americano, de tercer diedro. | A la derecha del alzado => Ahí va el perfil izquierdo.
s: En el primer diedro la pieza está entre quien mira y el papel.
s: Lo que ves desde arriba se proyecta en el suelo: debajo.
s: Lo que ves desde la izquierda se proyecta en la pared de la derecha.
s: El símbolo del cono truncado en el cajetín dice qué sistema se usa.
clave: En el sistema europeo cada vista se pone al otro lado de donde miras.
caza: Cada línea dice algo | Una arista visible va en línea ((continua gruesa)). Una arista oculta, en línea [[de punto y raya => de trazos => La de punto y raya es para los ejes.]]. Las cotas se dibujan con línea [[gruesa => fina => Así no se confunden con la pieza.]]. El eje de un cilindro va en ((trazo y punto)). Hay que dibujar [[siempre las seis vistas => solo las vistas necesarias => Las que hagan falta para entender la pieza.]].

# acotar
gen: escala-dibujo
caza: Acotar bien | Cada medida se pone ((una sola vez)). El símbolo Ø indica ((un diámetro)). La R indica [[una rosca => un radio => Una rosca métrica se indica con M.]]. Se acota la medida [[del dibujo => real => La escala no cambia la cota.]]. Las líneas de cota no deben [[ser finas => cruzarse => Las cortas van más cerca de la pieza.]]. El título, la escala y quien dibuja van en ((el cajetín)).

# cortes
caso: Una pieza cilíndrica y simétrica tiene un agujero complicado por dentro. Quieres enseñar a la vez cómo es por dentro y por fuera, en una sola vista.
r: ¿Qué usas? | Un medio corte | Un corte total => Enseña el interior entero, pero no el exterior. | Una rotura => Sirve para enseñar un detalle pequeño o acortar una pieza larga.
s: Como es simétrica, las dos mitades son iguales.
s: Se dibuja una mitad cortada, con el interior, y la otra sin cortar.
s: Las separa el eje de simetría, en trazo y punto, no una línea gruesa.
s: En la mitad exterior no hacen falta las líneas ocultas.
clave: Simetría: aprovecha las dos mitades para contar dos cosas.
caza: Cortar para ver | El rayado marca ((lo que toca el plano de corte)). Va a [[90° => 45° => En línea fina y siempre con la misma separación en una pieza.]]. Una sección enseña [[todo lo que hay detrás => solo la parte cortada => El corte enseña además lo de detrás.]]. Un tornillo cortado a lo largo [[se raya => no se raya => Tampoco los nervios, ejes, remaches ni bolas.]]. Dos piezas juntas se rayan ((en sentidos distintos)).

# cad
caso: Tienes que modelar un jarrón.
r: ¿Qué operación conviene? | Revolucionar un perfil | Extruir un círculo => Saldría un cilindro recto, sin curvas. | Unir muchos cubos => Nunca quedaría liso.
s: Un jarrón es igual mires por donde mires: tiene un eje de giro.
s: Dibujas la mitad de su silueta y el eje.
s: La giras 360° y aparece el sólido.
s: Para el hueco, se dibuja el perfil con su grosor o se resta otro sólido.
clave: Si tiene eje, revoluciona. Si tiene la misma forma en todo su largo, extruye.
vf: Modelar en 3D
+ Un agujero se hace restando un cilindro => Es una operación booleana: diferencia.
- Un modelo en 3D obliga a dibujar las vistas a mano => El programa saca el alzado, la planta y los cortes solo.
- Extruir es girar un perfil => Es estirarlo en línea recta.

# cad-precision
caso: Una pieza tiene 12 agujeros iguales en círculo. El cliente pide 16.
r: ¿Qué te ahorra más trabajo? | Un patrón circular | Copiar y girar a mano => Habría que recolocarlos todos. | Dibujarlos en otra capa => Las capas ordenan, no repiten.
s: Dibujas un solo agujero y pides un patrón de 12 alrededor del eje.
s: El programa reparte los 360° por igual.
s: Para tener 16 cambias un número. Eso es diseño paramétrico.
s: Si cambias el diámetro del primero, cambian todos.
clave: Guarda la regla, no el resultado.
caza: Dibujar con precisión | Para que dos líneas se toquen de verdad se usan ((las referencias a objetos)). En el ordenador se dibuja a escala [[1:100 => 1:1 => La escala se decide al imprimir.]]. Las capas sirven para ((agrupar y ocultar partes)). Una curva de Bézier se mueve con ((puntos de control)), y la curva [[pasa por todos => solo pasa por el primero y el último => Los demás tiran de ella sin tocarla.]].

# del-boceto
caso: En el plano de una mesa, cada pieza lleva un número con un globo y al lado hay una tabla.
r: ¿Qué es la tabla? | La lista de piezas | El cajetín => Dice el título, la escala y quién lo ha hecho. | El presupuesto => Va en otro documento del proyecto.
s: En el plano de conjunto se ve todo montado, y cada pieza lleva su marca.
s: La lista dice, para cada marca, el nombre, cuántas hay y el material.
s: En el despiece, cada pieza está sola, con sus cotas.
s: Quien monta mira el conjunto; quien fabrica, el despiece.
clave: Conjunto para montar, despiece para fabricar.
vf: Del boceto a la fábrica
+ Un croquis se hace a mano alzada, con proporción y con cotas => Es rápido, pero tiene que entenderse.
- El plano de conjunto lleva todas las cotas de cada pieza => Esas van en el despiece.
- Las piezas normalizadas, como un tornillo, se dibujan en el despiece => Basta con nombrarlas con su designación: se compran hechas.
`);
