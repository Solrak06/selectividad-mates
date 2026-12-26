/* Ejercicios de Tecnología e Ingeniería. El formato, en js/ejercicios.js. */
EJER('tecnologia', String.raw`
# materiales
gen: alargamiento
caza: La curva de tracción | En la zona elástica, al soltar la probeta, ((vuelve a su tamaño)). En la plástica [[también vuelve => queda alargada => La deformación es permanente.]]. El esfuerzo es la fuerza dividida entre ((la sección)). El módulo de Young es [[el punto más alto => la pendiente de la recta => Mide la rigidez.]] de la gráfica. Un material con más módulo de Young se estira ((menos)). Justo antes de romper, la probeta se estrecha: es [[la fluencia => la estricción => La fluencia es alargarse casi sin aumentar la fuerza.]].

# dureza-choque-fatiga
gen: resiliencia
caso: Una biela aguanta una fuerza enorme en el ensayo de tracción. En el motor, con la quinta parte de esa fuerza, se rompe al cabo de dos años.
r: ¿Por qué? | Por fatiga | Por falta de dureza => La dureza es resistencia a rayarse, y aquí no se ha gastado: se ha roto. | Por falta de resiliencia => No ha recibido ningún golpe fuerte.
s: En el motor la fuerza cambia de sentido miles de veces por minuto.
s: En cada ciclo una grieta minúscula avanza un poco.
s: Cuando queda poca sección sana, se rompe de golpe, con una fuerza que parecía segura.
s: Se evita sin esquinas vivas, puliendo la superficie y revisando las piezas.
clave: Muchas veces poco puede más que una vez mucho.
vf: Los cuatro ensayos
+ El vidrio es duro y frágil => Cuesta rayarlo, pero se rompe con poca energía.
- Un material duro es siempre tenaz => Son propiedades distintas, y muchas veces opuestas.
- En el ensayo Brinell se mide la energía que absorbe la pieza => Se mide la huella que deja una bola. La energía se mide en el de Charpy.

# aceros-fases
gen: regla-palanca
caza: Tratar el acero | El temple consiste en calentar y enfriar ((muy deprisa)). El acero queda duro y [[blando => frágil => Por eso casi siempre se hace después un revenido.]]. El revenido le devuelve ((tenacidad)). El recocido, con enfriamiento lento, lo deja [[más duro => más blando => Así es más fácil trabajarlo.]]. La cementación añade carbono a ((la superficie)). Un hierro con un 3 % de carbono es [[un acero => una fundición => El límite está en torno al 2,1 %.]].

# estructuras
caso: Un marco de cuatro barras unidas con tornillos se tumba al empujarlo de lado. Añades una barra en diagonal y ya no se mueve.
r: ¿Por qué funciona? | Forma dos triángulos | Añade peso => El peso no evita que gire por las uniones. | Hace el marco más grande => Mide lo mismo.
s: En un cuadrado con uniones que giran, los ángulos pueden cambiar sin cambiar las barras.
s: En un triángulo no: con tres lados fijos solo hay una forma posible.
s: La diagonal convierte el cuadrado en dos triángulos.
s: Por eso las torres, grúas y cubiertas están llenas de diagonales.
clave: El triángulo es la única figura de barras que no se deforma.
caza: Cinco maneras de sufrir | El cable de un ascensor trabaja a ((tracción)). La pata de una mesa, a ((compresión)). Una estantería cargada, a [[torsión => flexión => Se curva: por abajo se estira y por arriba se comprime.]]. Una llave que gira en una cerradura, a ((torsión)). El papel entre las hojas de una tijera, a [[tracción => cortante => Dos fuerzas muy juntas y en sentidos contrarios.]]. El momento es fuerza por ((distancia)): con una llave inglesa más larga hace falta [[más => menos => A más distancia, menos fuerza.]] fuerza.

# reacciones
gen: reaccion-viga
caza: Sujetar una viga | Para que algo esté quieto, la suma de fuerzas y la de ((momentos)) tienen que ser cero. Un apoyo móvil da [[dos reacciones => una reacción => Solo impide moverse en perpendicular al suelo.]]. Un apoyo fijo, ((dos)). Un empotramiento da [[dos => tres => Impide además que gire: hay un momento.]]. Si hay más incógnitas que ecuaciones, la estructura es [[isostática => hiperestática => Isostática es la que se puede resolver con las tres ecuaciones.]]. Una viga con un apoyo fijo y uno móvil es ((isostática)).

# cortante-flector
gen: flector-repartida
caso: Una viga apoyada de 6 m lleva una sola carga de 12 kN en el centro.
r num: ¿Cuánto vale el momento flector máximo, en kN·m? | 18 | kN·m
s: Por simetría cada apoyo aguanta 6 kN.
s: El cortante vale 6 kN hasta el centro y −6 kN después. Cambia de signo justo bajo la carga.
s: Ahí el momento es máximo: $M=6\cdot3=18$ kN·m.
s: El diagrama de momentos es un triángulo. Con carga repartida sería una parábola.
clave: El momento es máximo donde el cortante cambia de signo.

# termicas
gen: cilindrada
caza: Los cuatro tiempos | En la admisión entra ((aire, con o sin combustible)). En la compresión el pistón [[baja => sube => Reduce el espacio y el aire se calienta.]]. El único tiempo que da trabajo es [[la compresión => la explosión => En la compresión el motor lo gasta.]]. Un ciclo completo son ((dos vueltas)) del cigüeñal. En un motor de gasolina la mezcla se enciende con ((una bujía)). En un diésel se enciende [[con una bujía más grande => por la alta temperatura del aire comprimido => Por eso su relación de compresión es mayor.]].

# carnot
gen: carnot
caso: Alguien vende un motor que trabaja entre 27 °C y 327 °C y promete un rendimiento del 60 %.
r: ¿Es posible? | No, supera el límite de Carnot | Sí, si está bien engrasado => El rozamiento baja el rendimiento, pero quitarlo no sube el límite. | Sí, si usa buen combustible => El límite solo depende de las dos temperaturas.
s: Pasa a kelvin: $T_f=300$ K y $T_c=600$ K.
s: El máximo es $1-\dfrac{300}{600}=0{,}5$, un 50 %.
s: Promete un 60 %: es imposible, sea cual sea el motor.
s: Un motor real entre esas temperaturas se quedaría bastante por debajo del 50 %.
clave: Ante una promesa de rendimiento, calcula primero el límite.

# nevera-bomba
gen: bomba-calor
caza: Por dentro de la nevera | El fluido absorbe calor del interior en ((el evaporador)). El compresor le sube ((la presión y la temperatura)). El calor sale a la cocina por [[la válvula => el condensador => Es la rejilla caliente de detrás.]]. La válvula de expansión hace que se [[caliente => enfríe => Al bajar la presión de golpe, baja la temperatura.]]. Si dejas la puerta de la nevera abierta, la cocina [[se enfría => se calienta => Echa fuera el calor que saca y además el del motor.]]. Una bomba de calor con eficiencia 4 da ((4 kWh de calor por cada kWh eléctrico)).

# neumatica
gen: cilindro-neumatico
caza: Aire que empuja | La presión es fuerza entre ((superficie)). Un bar son unos [[1000 => 100 000 => Y equivale a 10 N en cada centímetro cuadrado.]] pascales. Un cilindro de simple efecto vuelve gracias a ((un muelle)). Uno de doble efecto usa aire [[solo al avanzar => al avanzar y al volver => Por eso puede hacer fuerza en los dos sentidos.]]. Con el doble de diámetro y la misma presión, la fuerza es [[el doble => cuatro veces mayor => El diámetro va al cuadrado.]].

# valvulas
caso: Una prensa solo debe bajar si el operario pulsa a la vez dos botones separados medio metro.
r: ¿Qué válvula une las dos señales? | Una de simultaneidad | Una selectora de circuito => Deja pasar con cualquiera de las dos señales: bastaría un botón. | Una antirretorno => Solo impide que el aire vuelva atrás.
s: Hace falta que lleguen las dos señales: es la función Y.
s: La válvula de simultaneidad solo da salida si recibe aire por las dos entradas.
s: Así las dos manos están en los botones y no debajo de la prensa.
s: La selectora es la función O: serviría para abrir una puerta desde dentro o desde fuera.
clave: Las dos a la vez, simultaneidad. Cualquiera de las dos, selectora.
caza: Leer un esquema | Una válvula 3/2 tiene tres ((vías)) y dos ((posiciones)). Para un cilindro de doble efecto se usa una [[2/2 => 5/2 => Tiene que llevar aire a los dos lados y vaciarlos.]]. Cada posición se dibuja como ((un cuadrado)). El esquema se lee [[de arriba abajo => de abajo arriba => El aire entra por abajo y el cilindro está arriba.]].

# hidraulica
gen: prensa
caso: El agua va a 1 m/s por un tubo de 6 cm de diámetro que se estrecha hasta 2 cm.
r num: ¿A qué velocidad va en la parte estrecha? | 9 | m/s
s: El agua no se comprime: por cada sitio pasa el mismo caudal, $S_1v_1=S_2v_2$.
s: El diámetro es tres veces menor, así que la sección es $3^2=9$ veces menor.
s: Para que pase la misma agua, la velocidad tiene que ser 9 veces mayor: 9 m/s.
clave: Donde se estrecha, corre más. Y el diámetro cuenta al cuadrado.
vf: Aire o aceite
+ El aceite permite más fuerza y más precisión que el aire => No se comprime, y trabaja a presiones mucho mayores.
- La neumática necesita un depósito al que vuelva el aire => El aire se suelta a la atmósfera. El que vuelve al depósito es el aceite.
+ Una fuga de aire ensucia menos que una de aceite => Por eso en la industria de alimentos se prefiere la neumática.

# electricidad
caso: En tu enchufe hay 230 V eficaces.
r num: ¿Hasta qué tensión máxima llega? | 325 | V
s: La tensión de casa cambia todo el rato: sube, baja, cambia de signo y vuelve a empezar 50 veces por segundo.
s: El valor eficaz es el que daría el mismo calor con corriente continua.
s: $V_{\text{máx}}=V_{\text{ef}}\cdot\sqrt2=230\cdot1{,}414=325$ V.
s: Un voltímetro marca 230, pero los aparatos tienen que aguantar 325.
clave: Eficaz por raíz de dos, máximo.
caza: Tres que se comportan distinto | En una resistencia, tensión y corriente van ((a la vez)). En una bobina, la corriente va [[adelantada => retrasada => La bobina se opone a que la corriente cambie.]]. En un condensador va ((adelantada)). Si sube la frecuencia, la reactancia de la bobina ((sube)) y la del condensador [[también sube => baja => Está en el denominador: 1/(ωC).]]. Con corriente continua, un condensador cargado [[deja pasar => no deja pasar => Hace de interruptor abierto.]] corriente.

# impedancia-potencia
gen: impedancia
gen: factor-potencia
caza: Tres potencias | La potencia activa se mide en ((vatios)), la reactiva en ((var)) y la aparente en [[vatios => voltamperios => Es tensión por intensidad, sin más.]]. En resonancia, la bobina y el condensador ((se anulan)), la impedancia es [[máxima => mínima => Solo queda la resistencia.]] y la corriente, máxima. Para mejorar el factor de potencia de un motor se pone [[otra bobina => un condensador => El motor ya es inductivo: el condensador lo compensa.]] en paralelo.

# control-digital
caso: Simplifica $\overline{A+B}\cdot\overline{A}$.
r: ¿Qué queda? | $\overline{A}\cdot\overline{B}$ | $\overline{A}+\overline{B}$ => Al partir la barra, la suma se convierte en producto. | $\overline{A}$ => También hace falta que $B$ sea 0.
s: De Morgan: $\overline{A+B}=\overline A\cdot\overline B$.
s: Queda $\overline A\cdot\overline B\cdot\overline A$.
s: Algo por sí mismo es él mismo: $\overline A\cdot\overline A=\overline A$.
s: Resultado: $\overline A\cdot\overline B$, que es una puerta NOR.
clave: Al partir la barra, cambia la operación.
caza: Puertas | Una AND da 1 si ((todas las entradas son 1)). Una OR da 0 si [[alguna es 0 => todas son 0 => Con una sola a 1 ya da 1.]]. Una XOR da 1 si las entradas son [[iguales => distintas => Es la o exclusiva.]]. Una NAND es una AND ((negada)). Con puertas [[OR => NAND => NAND y NOR son universales; OR sola no puede negar.]] se puede construir cualquier circuito. $A+1$ vale ((1)).

# karnaugh
caso: Una alarma con tres sensores, A, B y C, suena si se activan al menos dos.
r: ¿Cuál es la función simplificada? | $AB+AC+BC$ | $ABC$ => Pediría los tres a la vez. | $A+B+C$ => Sonaría con uno solo.
s: Tabla de verdad: hay un 1 en 011, 101, 110 y 111.
s: En el mapa de Karnaugh, el 111 es vecino de los otros tres.
s: Agrupa de dos en dos: 111 con 110 da $AB$; con 101, $AC$; con 011, $BC$.
s: En cada grupo desaparece la variable que cambia. Un mismo 1 se puede usar en varios grupos.
clave: Grupos lo más grandes posible, aunque se repitan unos.
caza: Reglas del mapa | Los grupos tienen que ser de 1, 2, 4 u 8, nunca de [[4 => 3 => Tienen que ser potencias de dos.]]. En cada grupo se va la variable que ((cambia)). El borde izquierdo y el derecho [[no se tocan => se tocan => El mapa se enrolla como un cilindro.]]. Cuanto mayor es el grupo, [[más => menos => Se eliminan más.]] variables quedan. La función en suma de productos se monta con puertas ((AND y una OR)).

# biestables
caso: Pulsas el botón de una lámpara y se enciende. Lo sueltas y sigue encendida. Lo vuelves a pulsar y se apaga.
r: ¿Qué tipo de circuito hay dentro? | Secuencial | Combinacional => Su salida solo dependería del botón: al soltarlo se apagaría.
s: La misma entrada, pulsar, da resultados distintos.
s: Eso quiere decir que el circuito recuerda cómo estaba.
s: Los circuitos con memoria se llaman secuenciales. Su pieza básica es el biestable, que guarda un bit.
clave: Si con la misma entrada sale algo distinto, hay memoria.
vf: Un bit de memoria
+ En un biestable D, la salida copia la entrada cuando llega el reloj => Entre un golpe de reloj y otro no hace caso a D.
- Un biestable guarda un byte => Guarda un bit. Hacen falta ocho para un byte.
- Un sumador necesita memoria => Es combinacional: la suma solo depende de los números que entran.

# automaticos
caso: Una tostadora se para a los dos minutos, esté como esté el pan. Un horno mide la temperatura y enciende o apaga la resistencia.
r: ¿Qué lazo usa cada uno? | Abierto y cerrado | Cerrado y abierto => El que mide el resultado es el horno. | Cerrado los dos => La tostadora no comprueba nada: solo cuenta tiempo.
s: Pregunta: ¿mira cómo ha salido? La tostadora, no.
s: El horno compara la temperatura medida con la que has pedido. La diferencia es el error.
s: Según el error, actúa. Eso es realimentación.
s: Si abres la puerta, el horno lo corrige. Si el pan estaba congelado, la tostadora no se entera.
clave: Mide y corrige, lazo cerrado. Cumple sin mirar, abierto.
caza: Las piezas del lazo | Lo que se le pide al sistema es ((la consigna)). El que convierte temperatura en señal eléctrica es ((el transductor)). El error es la consigna [[más => menos => Dice cuánto falta para llegar.]] la salida medida. El que decide qué hacer es ((el regulador)). La resistencia de un horno es [[el sensor => el actuador => El sensor mide; el actuador hace.]]. Un viento que enfría la casa es [[un error => una perturbación => Viene de fuera y el lazo tiene que compensarla.]].

# bloques-pid
gen: bloques
caza: Tres maneras de corregir | La acción proporcional corrige según ((el error que hay ahora)). La integral suma [[lo que va a pasar => el error acumulado => Así elimina el que se resiste a desaparecer.]]. La derivativa mira ((lo deprisa que cambia el error)). Con solo la P suele quedar ((un pequeño error permanente)). Si la ganancia es demasiado alta, el sistema [[se calma => oscila => Corrige de más y se pasa una y otra vez.]]. Dos bloques en paralelo se [[multiplican => suman => Se multiplican los que están en serie.]].

# estabilidad
caso: El denominador de un sistema es $s^3+2s^2+3s+K$.
r: ¿Para qué valores de $K$ es estable? | $0<K<6$ | $K>0$ => Hace falta que todos los coeficientes sean positivos, pero no basta. | $K<6$ => Con $K$ negativa hay un coeficiente negativo: es inestable.
s: Primera condición: todos los coeficientes positivos. $K>0$.
s: Tabla de Routh. Primera fila: 1 y 3. Segunda: 2 y $K$.
s: Tercera: $\dfrac{2\cdot3-1\cdot K}{2}=\dfrac{6-K}{2}$. Tiene que ser positiva: $K<6$.
s: La primera columna queda 1, 2, $\dfrac{6-K}{2}$, $K$, sin cambios de signo si $0<K<6$.
clave: La primera columna de Routh no puede cambiar de signo.
vf: ¿Se calma o se dispara?
+ Un sistema es estable si todos sus polos tienen parte real negativa => Sus oscilaciones se van apagando.
- Un solo polo con parte real positiva no importa si los demás son negativos => Basta uno para que la salida se dispare.
- Routh da el valor exacto de los polos => Dice cuántos hay a la derecha, sin calcularlos.

# informatica-emergente
caso: Un programa acierta el 99 % de las fotos con las que se entrenó y solo el 60 % de las nuevas.
r: ¿Qué le pasa? | Sobreajuste | Le falta potencia de cálculo => Con más potencia aprendería de memoria aún más deprisa. | Está bien entrenado => Un buen modelo acierta también con lo que no ha visto.
s: La prueba de verdad son las fotos nuevas.
s: Ha aprendido detalles de esas fotos concretas, no la idea general.
s: Es como memorizar las respuestas de un examen del año pasado.
s: Remedios: más ejemplos variados, un modelo más simple y separar siempre datos de prueba.
clave: Aprender es acertar con lo que no has visto.
caza: Cómo aprende una máquina | En la programación clásica las reglas las escribe ((una persona)). En el aprendizaje automático salen de [[la intuición => los ejemplos => El programa ajusta sus números hasta fallar menos.]]. Una red neuronal aprende cambiando ((sus pesos)). Entrenar es [[añadir reglas a mano => repetir y corregir fallos => Miles o millones de veces.]]. Los datos de prueba [[se usan para entrenar => no se usan para entrenar => Si no, no sabrías si ha aprendido o memorizado.]].

# datos-sesgos
caso: Una empresa entrena un programa con los currículos que contrató en veinte años. Casi todos eran de hombres. El programa empieza a descartar mujeres.
r: ¿De dónde sale el sesgo? | De los datos | De que el programa es machista => No tiene opiniones: repite el patrón que ha visto. | De un fallo de programación => El código puede estar perfecto y el resultado ser injusto.
s: El programa busca qué tenían en común los contratados.
s: Encuentra que eran hombres, y lo toma como pista de buen candidato.
s: Repite en automático una discriminación que hacían las personas.
s: Remedio: revisar los datos, medir los resultados por grupos y que decida una persona.
clave: Un modelo aprende el mundo que le enseñas, con sus injusticias.
caza: Tres maneras y cinco V | Aprender con ejemplos ya etiquetados es aprendizaje ((supervisado)). Buscar grupos sin etiquetas es [[por refuerzo => no supervisado => Por refuerzo es con premios y castigos.]]. Aprender a jugar ganando puntos es ((por refuerzo)). Las cinco V son volumen, velocidad, variedad, ((veracidad)) y valor. Guardar copias de los datos en varios ordenadores es una base [[centralizada => distribuida => Si uno falla, los datos siguen en otro.]].

# ciberseguridad
caso: Recibes un mensaje de «tu banco»: tu cuenta se cerrará en una hora si no entras en un enlace. La dirección es banc0-seguro.top.
r: ¿Qué ataque es? | *Phishing* | *Ransomware* => Cifra tus archivos y pide un rescate. Aquí aún no ha entrado nada. | Denegación de servicio => Satura un servidor con peticiones, no engaña a una persona.
s: Señales: prisa, amenaza y una dirección que no es la del banco.
s: Quieren que escribas tu contraseña en una web falsa.
s: No pulses. Entra en el banco como siempre, desde su aplicación.
s: La verificación en dos pasos te protege aunque roben la contraseña.
clave: Contra el engaño no hay antivirus: párate y mira la dirección.
caza: Qué se protege | La seguridad protege tres cosas: confidencialidad, ((integridad)) y disponibilidad. Cifrar es [[borrar => transformar el mensaje para que solo lo lea quien tiene la clave => El mensaje sigue ahí, ilegible.]]. En la clave asimétrica hay [[una clave => dos claves => Una pública, para cifrar, y otra privada, para descifrar.]]. Una bombilla que se enciende desde el móvil forma parte ((del internet de las cosas)). Dejar la contraseña de fábrica en una cámara es [[seguro => un riesgo => Está publicada en internet.]].

# sostenible
caso: Un equipo entrega cada dos semanas una versión que funciona y la enseña a quien la usará. Cambia el plan con lo que le dicen.
r: ¿Cómo trabaja? | Con un método ágil | En cascada => Se haría todo el diseño, después toda la fabricación, y se enseñaría al final. | Sin planificar => Planifica, pero en ciclos cortos.
s: Ciclos cortos: en Scrum se llaman *sprints*.
s: Cada ciclo acaba con algo que se puede probar.
s: Un error se descubre a las dos semanas, no al cabo de un año.
s: La cascada funciona bien cuando todo está claro desde el principio, como en un puente.
clave: Entregar pronto y poco es barato de corregir.
vf: Del problema al prototipo
+ Lo primero es entender qué necesidad hay => Si no, puedes resolver muy bien algo que no hacía falta.
- En un tablero Kanban, las tarjetas indican personas => Indican tareas. Las columnas dicen en qué estado están.
- Un prototipo es el producto listo para vender => Es una prueba para aprender y corregir.

# ciclo-vida
caso: Fabricar un coche eléctrico emite 14 toneladas de CO₂ y uno de gasolina, 7. En uso, el eléctrico emite 50 g por km y el de gasolina, 190.
r num: ¿A partir de cuántos kilómetros compensa el eléctrico? | 50000 | km
s: El eléctrico empieza con desventaja: $14-7=7$ toneladas más, sobre todo por la batería.
s: En cada kilómetro ahorra $190-50=140$ g.
s: 7 toneladas son 7 000 000 g. $\dfrac{7\,000\,000}{140}=50\,000$ km.
s: A partir de ahí, cada kilómetro cuenta a su favor. El número real depende de cómo se produzca la electricidad.
clave: Mira la vida entera: solo la fabricación o solo el uso engañan.
caza: La vida entera | El análisis de ciclo de vida va ((desde la materia prima hasta el residuo)). En un móvil, la mayor parte del impacto está en [[el uso => la fabricación => Gasta poca electricidad, pero extraer y fabricar sus piezas cuesta mucho.]]. En una nevera vieja, en ((el uso)). Alargar la vida de un móvil dos años [[no sirve de nada => reduce su impacto => Se reparte la fabricación entre más tiempo.]].

# circular
caso: Una marca vende lavadoras que se abren con un destornillador normal, publica los planos y guarda repuestos 15 años.
r: ¿Qué principio aplica? | Economía circular | Economía lineal => Sería fabricar, usar y tirar. | Obsolescencia programada => Es justo lo contrario: diseñar para que dure poco.
s: En el modelo lineal el camino acaba en la basura.
s: En el circular se busca que el material dé vueltas: reducir, reparar, reutilizar, y reciclar al final.
s: Reparar gasta mucho menos que reciclar: la máquina sigue entera.
s: Todo eso se decide al diseñar, no cuando se rompe.
clave: Reciclar es el último recurso, no el primero.
caza: Energía y duración | El sol y el viento son energías ((renovables)). La nuclear [[emite mucho CO₂ => no emite CO₂ al funcionar => Su problema son los residuos y que el uranio se acaba.]]. Tirar un móvil que funciona porque ha salido otro es obsolescencia [[programada => percibida => No falla: te parece viejo.]]. Una batería que no se puede cambiar es un ejemplo de obsolescencia ((programada)). En la economía circular un residuo es [[un gasto => un recurso => Sirve de materia prima para otra cosa.]].
`);
