/* Ejercicios de Física. El formato, en js/ejercicios.js. */
EJER('fisica', String.raw`
# campo-gravitatorio
gen: gravedad-planeta
caza: La manzana y la Tierra | La Tierra tira de una manzana y la manzana tira de la Tierra con [[una fuerza mucho menor => la misma fuerza => Es acción y reacción: las dos fuerzas valen lo mismo. Lo que cambia es el efecto, porque la Tierra tiene muchísima más masa.]]. Esa fuerza ((siempre es de atracción)) y va ((de centro a centro)). Si la distancia entre los centros se hace el triple, la fuerza queda [[tres veces menor => nueve veces menor => La distancia va al cuadrado: 3² = 9.]]. El campo gravitatorio se mide en [[newtons => N/kg => El campo es la fuerza que notaría cada kilo: newtons por kilogramo, que equivale a m/s².]].
vf: El campo de la Tierra
- A 400 km de altura, donde está la Estación Espacial, casi no hay gravedad => A esa altura la gravedad es cerca del 90 % de la del suelo. Los astronautas flotan porque caen a la vez que la estación.
+ La fuerza gravitatoria conserva el momento angular => Apunta siempre al centro, así que no hace girar más ni menos: su momento respecto a ese punto es cero.
- Un cuerpo de 2 kg tiene un campo gravitatorio terrestre doble que uno de 1 kg => El campo es el mismo para los dos. Lo que se duplica es la fuerza.

# potencial-gravitatorio
caso: Dos masas iguales de $10^{24}$ kg están separadas $2\cdot10^8$ m. Te colocas justo en el punto medio. Usa $G=6{,}67\cdot10^{-11}$.
r: ¿Cómo son allí el campo y el potencial? | El campo es cero y el potencial, negativo | Los dos son cero => El potencial no lleva dirección: los dos se suman y no se anulan. | El campo es negativo y el potencial, cero => Es justo al revés: el campo es una flecha y puede anularse con otra.
s: El campo es un vector. Las dos masas tiran de ti con la misma fuerza y en sentidos opuestos, así que se anulan: $\vec g=0$.
s: El potencial es un número con signo: $V=-\dfrac{GM}{r}$. Cada masa está a $r=10^8$ m.
s: Cada una aporta $V=-\dfrac{6{,}67\cdot10^{-11}\cdot10^{24}}{10^8}=-6{,}67\cdot10^{5}$ J/kg.
s: Se suman: $V=-1{,}33\cdot10^{6}$ J/kg. No es cero, aunque no notes ninguna fuerza.
clave: Campo cero no quiere decir potencial cero. Uno se suma con flechas y el otro con números.
caza: Subir un satélite | La energía potencial gravitatoria se toma como cero ((en el infinito)). Por eso cerca de la Tierra es [[positiva => negativa => Para llegar al infinito, donde vale cero, hay que aportar energía: cerca de la Tierra está por debajo de cero.]]. Al subir un satélite su energía potencial [[disminuye => aumenta => Se hace menos negativa, que es crecer.]]. El trabajo de la gravedad depende [[del camino que sigas => solo del punto de salida y del de llegada => La fuerza gravitatoria es conservativa: da igual ir recto que dar un rodeo.]], y ((en un viaje de ida y vuelta es cero)).

# orbitas
gen: velocidad-orbita
caso: Un planeta tarda 8 años en dar una vuelta a su estrella. Otro planeta de la misma estrella está cuatro veces más lejos.
r num: ¿Cuántos años tarda el segundo? | 64 | años
s: Los dos giran alrededor de la misma estrella, así que cumplen la tercera ley de Kepler: $\dfrac{T_1^2}{r_1^3}=\dfrac{T_2^2}{r_2^3}$.
s: Despeja el cociente de los periodos: $\left(\dfrac{T_2}{T_1}\right)^2=\left(\dfrac{r_2}{r_1}\right)^3=4^3=64$.
s: La raíz: $\dfrac{T_2}{T_1}=8$. El segundo tarda 8 veces más.
s: $T_2=8\cdot8=64$ años. No ha hecho falta saber la masa de la estrella.
clave: Periodo al cuadrado, radio al cubo. Trabaja con cocientes y las constantes se van solas.
vf: Las leyes de Kepler
- El Sol está en el centro de la elipse que describe la Tierra => Está en uno de los focos, que no es el centro.
+ Un cometa va más rápido cuando pasa cerca del Sol => Su línea al Sol barre áreas iguales en tiempos iguales: si es más corta, tiene que moverse más deprisa.
- Un satélite de 1000 kg necesita más velocidad que uno de 100 kg en la misma órbita => La masa del satélite se cancela al igualar la gravedad con la fuerza centrípeta.

# energia-orbital
gen: energia-satelite
caso: Una sonda sale del suelo de la Tierra. La velocidad de una órbita rasante sería de 7,9 km/s.
r num: ¿Qué velocidad necesita para escapar sin volver nunca? | 11,2 | km/s
s: Escapar es llegar al infinito, aunque sea sin velocidad. Allí la energía total es cero.
s: La energía se conserva, así que también tiene que ser cero al salir: $\dfrac12mv_e^2-\dfrac{GMm}{R}=0$.
s: De ahí $v_e=\sqrt{\dfrac{2GM}{R}}$. La de una órbita rasante es $v=\sqrt{\dfrac{GM}{R}}$.
s: Una es $\sqrt2$ veces la otra: $v_e=1{,}41\cdot7{,}9=11{,}2$ km/s.
clave: La masa de la sonda no aparece: una pluma y un barco necesitan la misma velocidad de escape.
caza: Cambiar de órbita | Un satélite en órbita tiene energía mecánica ((negativa)). Para llevarlo a una órbita más alta hay que [[quitarle => darle => Más arriba su energía es menos negativa, es decir, mayor.]] energía. Una vez arriba, se mueve [[más deprisa => más despacio => A más radio, menos velocidad: v = √(GM/r).]]. La energía que hace falta es ((la diferencia entre la final y la inicial)).

# cosmologia
gen: agujero-negro
caza: La vida de una estrella | El Sol brilla porque ((fusiona hidrógeno en helio)). La presión que sale de dentro equilibra [[la fuerza eléctrica => la gravedad => La gravedad intenta hundir la estrella; el calor del núcleo la sostiene.]]. Cuando se le acabe el combustible será una gigante roja y después [[un agujero negro => una enana blanca => Para acabar en agujero negro hace falta mucha más masa.]]. Las estrellas muy grandes ((estallan como supernovas)) y dejan [[siempre una enana blanca => una estrella de neutrones o un agujero negro => Lo que queda depende de la masa que conserve el núcleo.]].

# universo
gen: hubble
vf: Pruebas del Big Bang
+ La radiación de fondo llega de todas las direcciones => Es el resplandor que quedó cuando el universo se hizo transparente. Llena todo el espacio, no sale de un punto.
- El Big Bang fue una explosión en un lugar del espacio => No hubo un centro: lo que se estira es el propio espacio, en todas partes.
- El corrimiento al rojo indica que la galaxia es de color rojo => Indica que sus ondas llegan estiradas porque se aleja. Su color no importa.
+ Las galaxias giran como si tuvieran más masa de la que se ve => Es la pista principal de la materia oscura.

# campo-electrico
gen: campo-carga
caso: Dos placas paralelas separadas 5 cm tienen una diferencia de potencial de 200 V. Se suelta un electrón junto a la placa negativa. Datos: $q=1{,}6\cdot10^{-19}$ C y $m=9{,}1\cdot10^{-31}$ kg.
r num: ¿Con qué energía cinética llega a la positiva, en eV? | 200 | eV
s: El electrón es negativo: va solo hacia el potencial mayor, la placa positiva.
s: La fuerza eléctrica es conservativa, así que lo que pierde de energía potencial lo gana de cinética: $E_c=|q|\,\Delta V$.
s: En julios, $1{,}6\cdot10^{-19}\cdot200=3{,}2\cdot10^{-17}$ J. En electronvoltios es más corto: un electrón que cruza 200 V gana 200 eV.
s: Si te piden la velocidad, $v=\sqrt{\dfrac{2E_c}{m}}=8{,}4\cdot10^{6}$ m/s. Los 5 cm no hacen falta.
clave: El electronvoltio está hecho para esto: carga de un electrón por voltios atravesados.
caza: Líneas de campo | Las líneas de campo eléctrico salen de las cargas [[negativas => positivas => El campo señala hacia dónde iría una carga positiva: la positiva la repele.]] y ((entran en las negativas)). Donde están más juntas, el campo es [[más débil => más intenso => La densidad de líneas representa la intensidad del campo.]]. Son ((perpendiculares a las superficies equipotenciales)). Mover una carga por una superficie equipotencial [[cuesta mucho trabajo => no cuesta trabajo => El potencial es el mismo en todos sus puntos: W = q·ΔV = 0.]].

# gauss
caso: Una esfera metálica de 10 cm de radio tiene una carga de $+4$ nC. Usa $K=9\cdot10^9$ N·m²/C².
r: ¿Cuánto vale el campo a 5 cm del centro y a 20 cm? | 0 y 900 N/C | 14 400 y 900 N/C => Dentro del metal no hay carga: la superficie de Gauss de 5 cm no encierra nada. | 0 y 3600 N/C => Fuera, la distancia se mide hasta el centro: 20 cm, no los 10 que sobran.
s: En un metal la carga se reparte por fuera. Una esfera de Gauss de 5 cm no encierra carga, así que $E=0$.
s: Por fuera, el teorema dice que la esfera se comporta como si toda su carga estuviera en el centro: $E=K\dfrac{Q}{r^2}$.
s: $E=9\cdot10^9\cdot\dfrac{4\cdot10^{-9}}{0{,}20^2}=900$ N/C.
clave: Lo primero en Gauss es contar qué carga queda dentro de la superficie. Lo de fuera no cuenta.
vf: El flujo eléctrico
+ Si una superficie cerrada no encierra carga, su flujo total es cero => Todas las líneas que entran acaban saliendo.
- Si el flujo total es cero, el campo es cero en toda la superficie => Pueden entrar tantas líneas como salen. Junto a una carga exterior hay campo y el flujo es cero.
- El flujo depende del tamaño de la esfera que rodea a la carga => Las líneas son las mismas: al alejarte hay menos campo y más superficie, y se compensan.

# campo-magnetico
gen: radio-ciclotron
caso: En un selector de velocidades hay un campo eléctrico de 3000 V/m y uno magnético de 0,15 T, perpendiculares entre sí.
r num: ¿Qué velocidad llevan las cargas que pasan rectas? | 20000 | m/s
s: Para ir recto, las dos fuerzas tienen que anularse: la eléctrica, $qE$, y la magnética, $qvB$.
s: $qE=qvB$. La carga se va de los dos lados: el selector no distingue cargas, solo velocidades.
s: $v=\dfrac{E}{B}=\dfrac{3000}{0{,}15}=20\,000$ m/s.
clave: Las que van más rápido se desvían hacia el lado de la fuerza magnética; las lentas, hacia el de la eléctrica.
caza: Una carga en un campo magnético | La fuerza magnética sobre una carga es ((perpendicular a su velocidad)). Por eso le cambia [[la rapidez => la dirección => Una fuerza de lado no hace trabajo: la rapidez no cambia.]]. Si la carga está quieta, la fuerza es [[máxima => cero => F = q·v·B: sin velocidad no hay fuerza.]]. Si entra perpendicular al campo describe ((una circunferencia)). Al doblarle la velocidad, el tiempo de una vuelta [[se hace la mitad => no cambia => El círculo es el doble de grande y lo recorre al doble de velocidad.]].

# corrientes
gen: campo-hilo
caso: Dos hilos paralelos separados 10 cm llevan 5 A cada uno en el mismo sentido. Usa $\mu_0=4\pi\cdot10^{-7}$ T·m/A.
r: ¿Cuánto vale el campo en el punto medio entre los dos? | Cero | 40 μT => Ese es el campo de los dos sumados, y aquí van en sentidos contrarios. | 20 μT => Eso es lo que aporta uno solo.
s: Cada hilo crea a 5 cm un campo $B=2\cdot10^{-7}\cdot\dfrac{5}{0{,}05}=20$ μT.
s: Con la regla de la mano derecha, el campo de uno entra en el papel y el del otro sale: entre los dos hilos van en sentidos opuestos.
s: Son iguales y contrarios: se anulan, $B=0$.
s: Si las corrientes fueran de sentidos contrarios, se sumarían y darían 40 μT.
clave: Dibuja el sentido de cada campo antes de sumar. El cálculo de uno solo es la parte fácil.

# induccion
gen: fem-bobina
caza: Un imán y una espira | Un imán quieto dentro de una espira [[produce una corriente constante => no produce corriente => Tiene que cambiar el flujo. Quieto, no cambia.]]. Al acercar el polo norte, la espira crea un campo que ((se opone a que entre más flujo)). Por tanto, el imán y la espira [[se atraen => se repelen => Lenz: la espira hace de polo norte frente al polo norte que llega.]]. Si acercas el imán más deprisa, la corriente es ((mayor)). El flujo se mide en [[teslas => webers => Tesla es la unidad del campo; el flujo es campo por superficie, y se mide en webers.]].
caso: Una varilla de 20 cm se desliza a 5 m/s sobre dos raíles, perpendicular a un campo de 0,4 T. El circuito tiene una resistencia de 2 Ω.
r num: ¿Qué intensidad circula? | 0,2 | A
s: Al moverse la varilla, el circuito encierra cada vez más superficie, y el flujo crece.
s: En un segundo barre $L\,v$ de superficie, así que $\varepsilon=B\,L\,v=0{,}4\cdot0{,}20\cdot5=0{,}4$ V.
s: Ley de Ohm: $I=\dfrac{\varepsilon}{R}=\dfrac{0{,}4}{2}=0{,}2$ A.
s: Por Lenz, esa corriente crea una fuerza que frena la varilla. Para que siga a 5 m/s hay que empujarla.
clave: La energía eléctrica no sale gratis: la pone quien empuja la varilla.

# alternador
gen: transformador
caso: Una central transporta 1 MW por una línea de 10 Ω. Puede hacerlo a 10 kV o a 100 kV.
r: ¿Cuántas veces menos se pierde en calor a 100 kV? | 100 veces | 10 veces => La intensidad sí es 10 veces menor, pero en la pérdida va al cuadrado. | Se pierde lo mismo => La potencia transportada es la misma, no la que se queda en el cable.
s: La intensidad sale de $P=V\,I$. A 10 kV son 100 A. A 100 kV son 10 A.
s: Lo que se pierde en el cable es $P_{\text{perdida}}=I^2R$.
s: A 10 kV: $100^2\cdot10=100\,000$ W, un 10 % de lo que sale. A 100 kV: $10^2\cdot10=1000$ W, un 0,1 %.
s: El cociente es 100: la intensidad va al cuadrado.
clave: Por eso hay torres de alta tensión y un transformador cerca de tu casa.
vf: Corriente alterna
- Un transformador también funciona con una pila => La corriente continua da un flujo constante, y sin cambio de flujo no se induce nada en el secundario.
+ Si un alternador gira el doble de rápido, su tensión máxima se duplica => $\varepsilon_{\text{máx}}=NBS\omega$: es proporcional a la velocidad de giro.
- Un transformador que sube la tensión crea energía => Sube la tensión y baja la corriente: la potencia, como mucho, es la misma.

# mas
gen: mas-velocidad
caza: Un muelle que va y viene | En un movimiento armónico la fuerza es proporcional a la distancia al centro y ((apunta siempre hacia él)). En los extremos la velocidad es [[máxima => cero => Ahí se para un instante para volver.]] y la aceleración, [[cero => máxima => Es donde más estirado está el muelle: a = −ω²x.]]. El tiempo de una oscilación completa es ((el periodo)). En ese tiempo la masa recorre [[dos amplitudes => cuatro amplitudes => Del centro a un extremo, vuelta, al otro extremo y vuelta.]].
caso: Una masa oscila según $x=0{,}04\,\text{sen}(10t)$, en unidades del Sistema Internacional.
r num: ¿Cuánto vale su aceleración máxima? | 4 | m/s²
s: De la ecuación se leen la amplitud, $A=0{,}04$ m, y la pulsación, $\omega=10$ rad/s.
s: La aceleración es $a=-\omega^2x$. Es máxima donde $x$ es máxima: en los extremos, con $x=A$.
s: $a_{\text{máx}}=\omega^2A=10^2\cdot0{,}04=4$ m/s².
clave: Con la amplitud y ω tienes todo: Aω es la velocidad máxima y Aω², la aceleración máxima.

# energia-mas
gen: pendulo
caso: Un muelle de constante $k=200$ N/m oscila con una amplitud de 10 cm y una masa de 0,5 kg.
r num: ¿A qué velocidad pasa la masa por el centro? | 2 | m/s
s: La energía total es la que tiene en el extremo, donde solo hay potencial: $E=\dfrac12kA^2=\dfrac12\cdot200\cdot0{,}1^2=1$ J.
s: En el centro el muelle no está deformado, así que toda esa energía es cinética.
s: $\dfrac12mv^2=1$, de donde $v=\sqrt{\dfrac{2\cdot1}{0{,}5}}=2$ m/s.
clave: No hace falta el periodo ni el tiempo: la energía total es la misma en todos los puntos.
vf: Muelles y péndulos en la Luna
+ Un péndulo va más despacio en la Luna => $T=2\pi\sqrt{L/g}$: con menos gravedad, periodo más largo.
- Un muelle va más despacio en la Luna => Su periodo es $2\pi\sqrt{m/k}$. La gravedad no aparece.
- Si doblas la amplitud, la energía se dobla => La amplitud va al cuadrado: la energía se hace cuatro veces mayor.

# movimiento-ondulatorio
gen: onda-ecuacion
caza: Una ola y un corcho | Cuando pasa una ola, un corcho ((sube y baja casi en el mismo sitio)). Lo que avanza es [[el agua => la energía => La onda lleva energía, no materia.]]. En una cuerda la onda es [[longitudinal => transversal => La cuerda se mueve de lado a lado y la onda avanza a lo largo: son direcciones perpendiculares.]]. La distancia entre dos crestas seguidas es ((la longitud de onda)). Si la frecuencia sube y la velocidad no cambia, la longitud de onda [[también sube => baja => λ = v/f: si una crece, la otra disminuye.]].

# fase-onda
caso: Una onda de 20 Hz avanza por una cuerda a 40 m/s.
r num: ¿Cuál es la menor distancia entre dos puntos en oposición de fase? | 1 | m
s: La longitud de onda es $\lambda=\dfrac{v}{f}=\dfrac{40}{20}=2$ m.
s: Dos puntos separados una longitud de onda se mueven a la vez: están en fase.
s: En oposición, cuando uno está arriba el otro está abajo. Eso pasa a media longitud de onda.
s: $d=\dfrac{\lambda}{2}=1$ m. También valen 3 m, 5 m…, pero la menor es 1 m.
clave: Una λ entera, en fase. Media λ, en oposición.
vf: Al cambiar de medio
+ La frecuencia de una onda no cambia al pasar del aire al agua => La marca la fuente: cada segundo entran tantas ondas como salen.
- Si la onda va más despacio en el nuevo medio, su longitud de onda aumenta => $\lambda=v/f$. Con la misma frecuencia y menos velocidad, la onda se acorta.
- Un punto de la cuerda se mueve a la misma velocidad que la onda => La onda avanza a velocidad constante. El punto sube y baja, y su velocidad cambia todo el rato.

# sonido
gen: decibelios
caso: Un altavoz da 80 dB a 2 m de distancia. Te alejas hasta los 20 m. El sonido se reparte por igual en todas las direcciones.
r num: ¿Cuántos decibelios oyes ahora? | 60 | dB
s: La intensidad se reparte por una esfera: $I=\dfrac{P}{4\pi r^2}$. Depende de la distancia al cuadrado.
s: La distancia se ha multiplicado por 10, así que la intensidad se divide entre $10^2=100$.
s: Dividir entre 100 es quitar dos ceros. Cada cero son 10 dB: se pierden 20 dB.
s: $80-20=60$ dB.
clave: Diez veces más lejos, 20 dB menos, sea cual sea el sonido.
caza: Dos altavoces | El sonido es una onda ((longitudinal)) y [[puede viajar por el vacío => necesita un medio => Es aire, agua o pared que vibra: sin materia no hay sonido.]]. Un altavoz da 70 dB. Con dos iguales oyes [[140 dB => 73 dB => Se suman las intensidades, no los decibelios. El doble de intensidad son 3 dB más.]]. Un sonido más agudo tiene [[más amplitud => más frecuencia => La amplitud marca lo fuerte que suena; la frecuencia, el tono.]], y dos instrumentos se distinguen por ((el timbre)).

# interferencias
gen: cuerda-armonicos
caso: Dos altavoces emiten a la vez el mismo sonido, con una longitud de onda de 0,8 m. Estás a 3 m de uno y a 4,2 m del otro.
r: ¿Qué oyes? | Casi nada: se anulan | El doble de fuerte: se suman => Para sumarse, la diferencia de caminos tendría que ser un número entero de ondas. | Lo mismo que con un solo altavoz => Llegan dos ondas: se refuerzan o se estorban.
s: Lo que decide es la diferencia de caminos: $4{,}2-3=1{,}2$ m.
s: Mídela en ondas: $\dfrac{1{,}2}{0{,}8}=1{,}5$ longitudes de onda.
s: Una onda y media de diferencia: cuando llega la cresta de una, llega el valle de la otra.
s: La interferencia es destructiva. Si te mueves un poco, el sonido vuelve.
clave: Diferencia entera de ondas, se suman. Entera y media, se anulan.
vf: Doppler y difracción
+ Una ambulancia que se acerca suena más aguda => Cada onda sale desde más cerca que la anterior y llegan más juntas.
- La ambulancia cambia el sonido que emite al pasar a tu lado => Ella emite siempre lo mismo. Quien va dentro no nota nada.
- La luz no puede doblar esquinas porque no es una onda => Sí se difracta, pero su longitud de onda es tan corta que hace falta una rendija muy estrecha para notarlo.

# optica-fisica
gen: snell
caza: Luz que entra en el vidrio | La luz es una onda [[mecánica => electromagnética => No necesita un medio: viaja por el vacío.]]. Al entrar del aire al vidrio va ((más despacio)) y su frecuencia [[disminuye => no cambia => La frecuencia la fija la fuente. Lo que se acorta es la longitud de onda.]]. El rayo se acerca a ((la normal)). El índice de refracción es siempre [[menor que 1 => 1 o mayor => n = c/v, y nada va más rápido que la luz en el vacío.]].

# reflexion-total
gen: angulo-limite
caso: Un rayo entra perpendicular por una cara de un prisma de vidrio ($n=1{,}5$) y llega por dentro a la otra cara con un ángulo de 45°.
r: ¿Qué le pasa al llegar al aire? | Se refleja entero dentro | Sale rozando la superficie => Eso ocurre justo en el ángulo límite, que aquí es 41,8°. | Sale doblado hacia la normal => Al salir al aire se alejaría de la normal, y con 45° ya no puede salir.
s: Va de un medio de índice mayor a otro de índice menor: puede haber reflexión total.
s: El ángulo límite: $\text{sen}\,L=\dfrac{1}{1{,}5}=0{,}667$, luego $L=41{,}8°$.
s: Llega con 45°, que es más de 41,8°. No sale nada de luz: el prisma hace de espejo perfecto.
clave: Los prismáticos usan prismas de 45° en vez de espejos por esto.
vf: Prismas y láminas
+ En un prisma, el violeta se desvía más que el rojo => El vidrio tiene un índice algo mayor para el violeta.
- Una lámina de caras paralelas desvía el rayo un ángulo => Lo que se dobla al entrar se deshace al salir: sale paralelo, solo que desplazado.
- Puede haber reflexión total al pasar del aire al agua => El rayo se acerca a la normal y siempre encuentra por dónde pasar.

# optica-geometrica
gen: lente
caso: Miras un sello con una lupa de 5 cm de distancia focal. El sello está a 4 cm de la lente.
r num: ¿Cuántas veces más grande lo ves? | 5 | veces
s: El sello está entre el foco y la lente: la lente hace de lupa.
s: $\dfrac{1}{s'}=\dfrac{1}{5}+\dfrac{1}{-4}=\dfrac{4-5}{20}=-\dfrac{1}{20}$, así que $s'=-20$ cm.
s: Es negativa: la imagen es virtual y está del mismo lado que el sello.
s: El aumento: $\dfrac{s'}{s}=\dfrac{-20}{-4}=5$. Positivo, derecha y cinco veces mayor.
clave: Para usar una lente como lupa, el objeto va más cerca que el foco.
caza: Lentes | Un rayo paralelo al eje sale de una lente convergente pasando por ((el foco)). El que pasa por el centro de la lente [[se dobla hacia abajo => no se desvía => Ahí las dos caras son paralelas.]]. Una imagen real ((se puede recoger en una pantalla)). Una lente divergente da siempre una imagen [[mayor y real => menor y virtual => Separa los rayos: nunca llegan a juntarse al otro lado.]]. La potencia se mide en [[centímetros => dioptrías => Es la inversa de la focal en metros.]].

# ojo-espejos
caso: Una persona miope no ve con claridad más allá de 50 cm. Quiere unas gafas para ver lejos.
r num: ¿Cuántas dioptrías necesita? | -2 | D
s: Las gafas tienen que coger un objeto muy lejano y dar una imagen donde su ojo sí ve: a 50 cm.
s: El objeto está en el infinito, $\dfrac{1}{s}=0$. La imagen es virtual, del mismo lado: $s'=-0{,}50$ m.
s: $P=\dfrac{1}{f'}=\dfrac{1}{s'}-\dfrac{1}{s}=\dfrac{1}{-0{,}50}-0=-2$ D.
s: El signo menos indica una lente divergente, como toca en la miopía.
clave: Trabaja en metros: las dioptrías son la inversa de una distancia en metros.
caza: Defectos de la vista | El ojo forma la imagen en ((la retina)). En la miopía la imagen se forma [[detrás => delante => El ojo es demasiado largo o converge de más.]] de la retina, y se corrige con una lente ((divergente)). En la hipermetropía cuesta ver [[de lejos => de cerca => La imagen caería detrás: el ojo converge poco.]]. La presbicia llega con la edad porque el cristalino ((pierde elasticidad)).

# fisica-moderna
gen: fotoelectrico
caza: Luz sobre un metal | La luz llega en paquetes llamados ((fotones)). La energía de cada uno depende de [[la intensidad de la luz => su frecuencia => E = h·f. La intensidad dice cuántos fotones llegan.]]. Si la frecuencia es menor que la umbral, [[salen pocos electrones => no sale ninguno => A cada electrón le da un solo fotón: si no llega para arrancarlo, da igual cuántos haya.]]. Al doblar la intensidad salen ((el doble de electrones)), con [[el doble de energía => la misma energía => Cada fotón sigue llevando lo mismo.]].
caso: En la gráfica de la energía cinética frente a la frecuencia, la recta corta el eje horizontal en $5\cdot10^{14}$ Hz. Usa $h=4{,}14\cdot10^{-15}$ eV·s.
r num: ¿Cuál es el trabajo de extracción? | 2,07 | eV
s: La recta es $E_c=hf-W$. Su pendiente es $h$, igual para todos los metales.
s: Donde corta el eje horizontal, $E_c=0$: es la frecuencia umbral $f_0$.
s: Ahí $hf_0=W$, así que $W=4{,}14\cdot10^{-15}\cdot5\cdot10^{14}=2{,}07$ eV.
clave: Otro metal daría una recta paralela, desplazada a un lado.

# dualidad
gen: de-broglie
vf: Ondas y partículas
- Si lanzas electrones de uno en uno por dos rendijas, no hay interferencia => Aparece igual, punto a punto: cada electrón se comporta como una onda.
+ Cuanto mejor conoces la posición de un electrón, peor conoces su velocidad => Es el principio de incertidumbre: $\Delta x\,\Delta p\geq\dfrac{h}{4\pi}$.
- El principio de incertidumbre se arreglará con aparatos mejores => No es un fallo de medida: la partícula no tiene las dos cosas definidas a la vez.
- Una pelota no tiene onda asociada => La tiene, pero es tan corta que no se puede notar.

# relatividad
gen: tiempo-relativo
caza: Una nave muy rápida | La velocidad de la luz es ((la misma para todos)). Si una nave va a la mitad de la velocidad de la luz y enciende un faro, desde la Tierra esa luz va a [[1,5c => c => Las velocidades no se suman así cuando hay luz por medio.]]. El reloj de la nave, visto desde la Tierra, va [[más rápido => más lento => El tiempo que mides en movimiento se estira.]]. Quien va en la nave nota ((su tiempo normal)). A la velocidad de un coche el efecto es [[apreciable => despreciable => γ vale prácticamente 1.]].

# masa-energia
gen: longitud-relativa
caso: Una reacción hace desaparecer 2 mg de materia. Usa $c=3\cdot10^8$ m/s.
r num: ¿Cuántos gigajulios libera? | 180 | GJ
s: La masa que desaparece se convierte en energía: $E=\Delta m\,c^2$.
s: En kilos: $2$ mg $=2\cdot10^{-6}$ kg.
s: $E=2\cdot10^{-6}\cdot(3\cdot10^8)^2=2\cdot10^{-6}\cdot9\cdot10^{16}=1{,}8\cdot10^{11}$ J $=180$ GJ.
clave: El factor c² es enorme: con una mota de materia hay energía para un hogar durante años.
vf: Longitudes y energía
- Una nave que pasa muy deprisa se ve más baja y más corta => Solo se acorta en la dirección en la que se mueve.
+ Un cuerpo quieto tiene energía por el hecho de tener masa => Es la energía en reposo, $E_0=mc^2$.
- Con un motor bastante potente, una nave llegaría a la velocidad de la luz => Cada vez cuesta más acelerarla: haría falta una energía infinita.

# fisica-nuclear
gen: defecto-masa
caso: El uranio-238 ($Z=92$) emite una partícula alfa y después dos partículas beta menos.
r: ¿Qué núcleo queda? | $A=234$ y $Z=92$ | $A=234$ y $Z=90$ => Falta contar las dos beta: cada una suma un protón. | $A=236$ y $Z=90$ => La alfa se lleva 4 nucleones, no 2.
s: Una alfa son 2 protones y 2 neutrones: $A$ baja 4 y $Z$ baja 2. Queda $A=234$, $Z=90$.
s: En una beta menos, un neutrón se convierte en protón y sale un electrón: $A$ no cambia y $Z$ sube 1.
s: Dos betas: $Z=90+2=92$. Queda $^{234}_{92}\text{U}$.
s: Ha vuelto a ser uranio, pero otro isótopo, con cuatro neutrones menos.
clave: Cuadra por separado los números de arriba y los de abajo: tienen que sumar lo mismo a los dos lados.
caza: Dentro del núcleo | Un núcleo pesa ((menos)) que sus protones y neutrones sueltos. Esa masa que falta es [[un error de medida => la energía que lo mantiene unido => Al juntarse, las piezas soltaron energía, y esa energía tenía masa.]]. Los núcleos más estables están cerca del ((hierro)). Los muy pesados ganan estabilidad al [[fusionarse => partirse => Es la fisión: se acercan a la zona del hierro.]]. La radiación gamma [[quita un protón => no cambia el núcleo => Son fotones: solo le quita energía.]].

# desintegracion
gen: desintegracion
caso: En un hueso queda la cuarta parte del carbono-14 que tiene un ser vivo. Su periodo de semidesintegración es de 5730 años.
r num: ¿Cuántos años tiene el hueso? | 11460 | años
s: Al morir, el ser vivo deja de reponer carbono-14, y el que tenía va desapareciendo.
s: Tras un periodo queda la mitad. Tras dos, la cuarta parte.
s: Han pasado dos periodos: $2\cdot5730=11\,460$ años.
s: Si la fracción no fuera tan redonda, se usa $t=\dfrac{T}{\ln2}\ln\dfrac{N_0}{N}$.
clave: Mira primero si la fracción es una potencia de un medio: te ahorras los logaritmos.
vf: Centrales y reactores
+ Las barras de control absorben neutrones => Con menos neutrones, menos fisiones: así se regula o se para la reacción.
- En una central nuclear se produce una fusión => Se parten núcleos de uranio: es fisión.
- A los dos periodos de semidesintegración ya no queda nada => Queda la cuarta parte. Cada periodo se va la mitad de lo que hay.

# particulas
caso: Una partícula está formada por los quarks *u*, *u* y *s*. El *u* tiene carga $+\dfrac23$ y el *s*, $-\dfrac13$.
r: ¿Qué carga tiene y qué tipo de partícula es? | Carga +1, un barión | Carga +1, un mesón => Un mesón tiene dos piezas: un quark y un antiquark. | Carga 0, un barión => Suma otra vez: 2/3 + 2/3 − 1/3.
s: La carga es la suma: $\dfrac23+\dfrac23-\dfrac13=\dfrac33=+1$.
s: Tiene tres quarks. Los hadrones de tres quarks son bariones, como el protón y el neutrón.
s: Los de un quark y un antiquark son mesones.
clave: Cuenta los quarks para saber el tipo y suma sus cargas para saber la carga.
caza: La familia de las partículas | El electrón es ((una partícula elemental)). El protón está hecho de [[electrones => quarks => Dos u y un d.]]. Los quarks [[se han visto sueltos => nunca van sueltos => Van siempre de tres en tres o en parejas quark-antiquark.]]. El neutrino es ((un leptón)). Los hadrones formados por un quark y un antiquark son [[bariones => mesones => Los bariones llevan tres.]].

# interacciones
caza: Las cuatro fuerzas | Los protones del núcleo se repelen, pero los sujeta la fuerza ((nuclear fuerte)). La desintegración beta la causa la [[electromagnética => débil => Es la única que convierte un neutrón en protón.]]. La más floja de las cuatro es la [[débil => gravitatoria => Entre dos protones es insignificante. Manda en los planetas porque siempre suma.]]. Un electrón y un positrón que se encuentran ((se aniquilan)) y dejan [[un protón => fotones => Toda su masa se convierte en radiación.]].
caso: Un electrón y un positrón casi quietos se aniquilan y salen dos fotones iguales. La energía en reposo de cada partícula es 0,511 MeV.
r num: ¿Qué energía lleva cada fotón? | 0,511 | MeV
s: Antes hay dos masas iguales: $2\cdot0{,}511=1{,}022$ MeV en total.
s: La energía se conserva, y ahora la llevan los fotones.
s: Al principio el momento total es cero, así que los fotones salen en sentidos opuestos y con la misma energía.
s: A cada uno le tocan $0{,}511$ MeV.
clave: Un solo fotón no podría llevarse la energía: el momento no quedaría a cero.
`);
