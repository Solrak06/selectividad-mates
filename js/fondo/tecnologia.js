FONDO('tecnologia', String.raw`
# materiales
## Estirar hasta romper
La gráfica se lee de izquierda a derecha y cada tramo contesta una pregunta. Hasta dónde vuelve solo: límite elástico. Cuánto aguanta como máximo: resistencia a tracción. Cuánto se estira antes de romper: ductilidad.
En el cálculo de una pieza se trabaja siempre por debajo del límite elástico, dividido además por un coeficiente de seguridad.
ej: Un clip que abres un poco y vuelve está en zona elástica. Si se queda abierto, ha pasado a la plástica.
## Esfuerzo: la fuerza repartida
Dividir entre la sección permite comparar piezas de distinto grosor. Se usa la sección inicial $S_0$, aunque durante el ensayo la barra adelgace. Para una barra redonda, $S_0=\pi D^2/4$.
ej: 10 000 N sobre una barra de 100 mm² son 100 MPa. Sobre una de 50 mm², 200 MPa: la fina sufre el doble.
## Deformación: cuánto se estira, en proporción
Dos barras iguales salvo en la longitud, una de 1 m y otra de 2 m, no se estiran lo mismo con la misma fuerza; en proporción, sí. A veces se da en tanto por ciento: 0,002 es un 0,2 %.
Usa las mismas unidades arriba y abajo, porque el resultado no lleva ninguna.
ej: Una barra de 200 mm que pasa a 200,4 mm: $\varepsilon=0{,}4/200=0{,}002$.
## Rigidez: la pendiente
Rígido no es lo mismo que resistente. Rígido es que se deforma poco con una carga dada; resistente, que aguanta mucho antes de romper. El módulo de Young solo habla de lo primero, y solo vale en la zona recta.
Juntando las tres fórmulas sale la que más se usa en los problemas: $\Delta L=\dfrac{F\,L_0}{S_0\,E}$.

# dureza-choque-fatiga
## Dureza: dejar huella
En la norma, una dureza Brinell se escribe con todos sus datos, por ejemplo 180 HB 10/3000/30: valor 180, bola de 10 mm, 3000 kp de carga durante 30 segundos.
Vickers sirve para piezas finas y materiales muy duros, porque la pirámide de diamante deja una huella pequeñísima. Rockwell es el más rápido: la máquina da el número directamente.
ej: Bola de 10 mm, 3000 kp y huella de 4 mm de diámetro: $S=13{,}1$ mm² y $HB=3000/13{,}1\approx229$.
## Resiliencia: aguantar un golpe
La energía que falta entre la altura de salida $H$ y la de llegada $h$ es la que se ha tragado la probeta. Un material frágil absorbe poca: el péndulo sube casi hasta donde estaba.
El frío vuelve frágiles a muchos aceros. Se vio con barcos que se partían en aguas heladas.
ej: Un péndulo de 20 kg cae desde 1 m y sube a 0,6 m. Energía absorbida: $20\cdot9{,}8\cdot0{,}4=78{,}4$ J.
## Fatiga: romper sin fuerza
Lo que cuenta es el número de ciclos y el tamaño de la carga. En los aceros hay un valor por debajo del cual la pieza aguanta, en teoría, ciclos sin fin: el límite de fatiga.
Las grietas nacen en esquinas, agujeros y rayas, donde el esfuerzo se concentra. Por eso las ventanas de los aviones son redondeadas.
ej: Dobla un clip varias veces por el mismo sitio. Con poca fuerza cada vez, acaba partiéndose.
## Los cuatro ensayos, juntos
Relaciona siempre ensayo, propiedad y aparato. Tracción: resistencia y elasticidad. Dureza: resistencia a la huella. Charpy: tenacidad. Fatiga: aguante a cargas repetidas.
Los ensayos no destructivos, como las radiografías o los ultrasonidos, buscan grietas sin romper la pieza.
ej: A la biela de un motor le importa la fatiga: se mueve millones de veces. A un casco, el choque. A una broca, la dureza.

# aceros-fases
## Endurecer el acero
Lo que cambia es la estructura interna. Al calentar, el acero se transforma en austenita; si se enfría de golpe, el carbono queda atrapado y aparece la martensita, durísima y frágil.
ej: Un cuchillo se templa y luego se reviene. Un engranaje se cementa: superficie dura para no desgastarse y corazón tenaz para no partirse.
## Diagrama de fases: ¿sólido o líquido?
En la zona de dos fases dibuja una horizontal a la temperatura que te dan. El corte con cada línea dice la composición de cada fase; los trozos de la horizontal, cuánta hay de cada una.
ej: Aleación con un 40 % de níquel, sólido con un 60 % y líquido con un 30 %. Fracción de líquido: $(60-40)/(60-30)=0{,}67$. Hay un 67 % de líquido.
## Acero o fundición: el carbono
El acero más blando, con menos de 0,2 % de carbono, se dobla y se suelda bien: chapas y perfiles. Con un 0,8 % ya sirve para muelles y herramientas. La fundición es frágil, pero funde a menor temperatura y rellena bien los moldes.
Añadir cromo y níquel da acero inoxidable.
ej: Un radiador antiguo o una tapa de alcantarilla: fundición. Una viga: acero.

# estructuras
## Cinco maneras de sufrir
Primero mira hacia dónde van las fuerzas. Las dos tiran hacia fuera, tracción; empujan hacia dentro, compresión. Una barra larga y fina comprimida se dobla de lado antes de aplastarse: es el pandeo.
En una viga apoyada en sus dos extremos, la parte de arriba se comprime y la de abajo se estira. Por eso ahí el acero del hormigón armado va abajo; en un balcón, que cuelga de un lado, va arriba.
ej: Escurrir una bayeta es torsión; cortar papel con tijeras, cortante; colgarte de una barra, tracción en los brazos.
## Por qué se ven tantos triángulos
Es la única figura de barras que es rígida por sí misma. Una estructura de triángulos se llama celosía, y sus barras trabajan solo a tracción o a compresión.
ej: Mueve una estantería sin fondo: se tumba hacia un lado. Atornilla una diagonal y se acaba el problema.
## El momento: la fuerza que hace girar
La distancia se mide en perpendicular, desde el punto hasta la línea de la fuerza. Si la fuerza pasa por el punto, no hay giro. Se da en newton metro (N·m) y con signo: elige un sentido como positivo y no lo cambies.
ej: 100 N al final de una llave de 0,3 m dan 30 N·m. Con una llave de 0,6 m, 60 N·m: por eso cuesta menos.

# reacciones
## Tres condiciones para estar quieto
Son las tres ecuaciones de cualquier problema de estructuras. Para la de momentos puedes escoger el punto que quieras. Escoge uno donde haya incógnitas: al no tener brazo, desaparecen de la ecuación.
ej: En una viga con apoyos A y B, tomar momentos en A deja sola a $R_B$.
## Cómo se sujeta una viga
Un truco: cada movimiento impedido es una reacción. El móvil solo impide bajar. El fijo impide bajar y desplazarse. El empotramiento impide todo, también girar.
ej: Los puentes tienen un extremo sobre rodillos para que puedan alargarse con el calor.
## Encontrar las reacciones
Pasos: dibuja la viga con las fuerzas, toma momentos en un apoyo, saca la otra reacción y usa la suma vertical para la que falta. Comprueba al final tomando momentos en el otro apoyo.
ej: Momentos en A: $12\cdot1=R_B\cdot4$, así que $R_B=3$ kN. Vertical: $R_A=12-3=9$ kN.
## ¿Se puede resolver con tres ecuaciones?
En las vigas de examen basta con contar reacciones. Viga con apoyo fijo y móvil, tres: isostática. Empotrada en los dos extremos, seis: hiperestática. Con menos de tres se mueve: es un mecanismo.
Las hiperestáticas aguantan mejor si algo falla, pero sufren más con los cambios de temperatura.
ej: Una viga con apoyo fijo y móvil es isostática. Ponle otro apoyo en el centro: cuatro reacciones, hiperestática.

# cortante-flector
## Lo que sufre por dentro
El cortante se dibuja escalón a escalón: sube lo que sube cada reacción y baja lo que baja cada carga. Al final tiene que volver a cero; si no, hay un fallo en las reacciones.
El flector en un punto es el área del cortante hasta allí.
ej: Con 9 kN en A y la carga a 1 m, el flector máximo es $9\cdot1=9$ kN·m, justo bajo la carga.
## Una carga repartida
Cada metro añade lo mismo, y por eso el cortante es una recta inclinada. Concentrar la carga en el centro solo vale para calcular las reacciones, nunca para dibujar los diagramas.
ej: $q=2$ kN/m y $L=6$ m: $M=2\cdot6^2/8=9$ kN·m. Con los 12 kN juntos en el centro saldrían 18: el doble.

# termicas
## Los cuatro tiempos
Dos vueltas del cigüeñal por cada explosión. Por eso los motores llevan varios cilindros: mientras uno empuja, los demás hacen el resto, y el giro es más suave.
El motor de dos tiempos lo hace todo en una vuelta. Es más ligero, pero contamina más.
ej: A 3000 vueltas por minuto, cada cilindro da 1500 explosiones por minuto: 25 por segundo.
## Cilindrada: cuánto cabe
El diámetro del cilindro se llama calibre y lo que recorre el pistón, carrera. Trabaja en centímetros y el resultado sale en centímetros cúbicos.
ej: Cuatro cilindros de 8 cm de diámetro y 9 cm de carrera: $\dfrac{\pi\cdot8^2}{4}\cdot9\cdot4\approx1810$ cm³, un «1.8».
## Comprimir más, aprovechar más
Se calcula con dos volúmenes: el del cilindro con el pistón abajo entre el que queda con el pistón arriba, $r=V_1/V_2$. En el aire, $\gamma$ vale 1,4.
Si se comprime demasiado, parte de la gasolina arde sola, sin esperar a la llama de la chispa: es la detonación o «picado» del motor, y lo estropea.
ej: Con $r=8$: $\eta=1-1/8^{0{,}4}\approx0{,}56$. Es el ideal; un motor real se queda cerca de la mitad.
## Gasolina o diésel
El diésel puede comprimir mucho más, porque dentro solo hay aire y no hay riesgo de que explote antes de tiempo. Por eso rinde más y gasta menos. A cambio pesa más y emite más óxidos de nitrógeno y partículas.
ej: Compresión típica: gasolina, de 8 a 12; diésel, de 14 a 22.

# carnot
## Del calor al movimiento
El calor que se tira no es un descuido: sin un foco frío, la máquina no funciona. Lo que entra es igual a lo que sale: $Q_c=W+Q_f$. Con dos de los tres datos sacas el que falta.
ej: Un motor da 30 kW útiles con un rendimiento del 25 %. Consume $30/0{,}25=120$ kW de calor y tira 90.
## El límite de Carnot
Para acercarse al máximo hay que subir la temperatura del foco caliente o bajar la del frío. En la práctica manda la primera: hacen falta materiales que aguanten.
Sirve para cazar mentiras: si un rendimiento anunciado supera el de Carnot, no es posible.

# nevera-bomba
## La nevera: el calor al revés
El COP puede ser mayor que 1 porque no es un rendimiento: no transformas energía, la mueves. En el caso ideal, $\text{COP}=\dfrac{T_f}{T_c-T_f}$, en kelvin. Cuanto más parecidas las temperaturas, menos cuesta.
ej: Dejar la nevera abierta calienta la cocina: suelta detrás más calor del que saca.
## Por dentro de la nevera
Es un líquido que da vueltas cambiando de estado. Al evaporarse absorbe calor; al condensarse lo suelta. El compresor sube la presión, y la válvula de expansión la baja.
ej: Tu piel hace lo mismo: el sudor se evapora y se lleva calor.
## La bomba de calor
Si se piden las dos en el mismo problema, usa el atajo: $\text{COP}_{bomba}=\text{COP}_{nevera}+1$, porque el calor entregado es el que se sacó más el trabajo.
En los días de mucho frío el COP baja: hay más diferencia de temperatura que vencer.
ej: Con COP 4, para dar 8 kWh de calor paga 2 kWh de electricidad. El radiador pagaría 8.
## Las tres máquinas ideales
Antes de escribir una fórmula, decide qué quieres y qué pagas. Motor: quieres $W$ y pagas $Q_c$. Nevera: quieres $Q_f$ y pagas $W$. Bomba: quieres $Q_c$ y pagas $W$.
Con las temperaturas en kelvin, los tres límites salen de la misma idea de Carnot.
ej: Entre 300 K y 250 K: el motor rinde como mucho un 16,7 %, la nevera llega a COP 5 y la bomba, a COP 6.

# neumatica
## Presión: fuerza en cada centímetro
Un tacón fino hunde el suelo y una bota no: misma fuerza, distinta superficie. En neumática conviene recordar que 1 bar $=10^5$ Pa $=0{,}1$ N/mm².
Hay presión absoluta y relativa. El manómetro marca la relativa: lo que hay por encima de la atmosférica.
ej: 6 bar sobre un émbolo de 20 cm²: $6\cdot10^5\cdot0{,}002=1200$ N.
## Un cilindro de simple efecto
Gasta la mitad de aire que uno de doble efecto, porque la vuelta es gratis. A cambio, parte de la fuerza se pierde en comprimir el muelle y la carrera es corta.
ej: Se usa para sujetar piezas, expulsarlas o cortar: trabajos en un solo sentido.
## Un cilindro de doble efecto
Mientras una cámara se llena, la otra tiene que vaciarse. Por eso hace falta una válvula con dos salidas al cilindro, una 4/2 o una 5/2.
Regulando el aire que sale, no el que entra, el movimiento es más suave.
ej: La puerta de un autobús: el aire la abre y el aire la cierra. Con simple efecto, la cerraría un muelle.
## Empuja más de lo que tira
La diferencia es el área del vástago. El rendimiento $\eta$ descuenta los rozamientos: suele estar entre 0,8 y 0,95. Cuida las unidades: pascales con metros cuadrados, o N/mm² con milímetros cuadrados.
ej: $D=50$ mm, $d=20$ mm y 6 bar, sin pérdidas. Avance: $0{,}6\cdot1963=1178$ N. Retroceso: $0{,}6\cdot1649=990$ N.

# valvulas
## Leer el nombre de una válvula
En el símbolo, cada cuadrado es una posición. Las flechas dicen por dónde pasa el aire y las T, que está cerrado. A los lados se dibuja cómo se acciona y cómo vuelve: pulsador, palanca, muelle o aire.
ej: 3/2: entrada, salida al cilindro y escape; dos posiciones. 5/2: entrada, dos salidas y dos escapes.
## Las dos válvulas que piensan
Son las puertas lógicas del aire. La de simultaneidad es un «y»; la selectora es un «o». Un mismo circuito se puede dibujar con aire o con electricidad.
ej: Abrir una puerta desde dentro o desde fuera: válvula selectora, basta con una de las dos señales.
## El camino del aire
Cada elemento lleva número. Los cilindros, 1.0 y 2.0; la válvula que los gobierna, 1.1; las que dan la orden, 1.2 y 1.3. Las líneas continuas llevan el aire de trabajo; las de trazos, el de mando.
En el examen describe el ciclo en frases cortas: qué se pulsa, qué válvula cambia, qué cilindro se mueve.
ej: «Pulso 1.2, la válvula 1.1 cambia, entra aire por detrás del pistón y el cilindro 1.0 avanza.» Un ciclo, una frase.

# hidraulica
## La prensa: multiplicar la fuerza
Un pistón pequeño y uno grande unidos por aceite. Lo que ganas en fuerza lo pagas en recorrido: $F_1\,d_1=F_2\,d_2$.
ej: Con 100 N sobre 5 cm² y un émbolo grande de 200 cm²: $F_2=100\cdot200/5=4000$ N. Puedes levantar 400 kg con una mano.
## Donde se estrecha, corre más
El caudal es el volumen que pasa cada segundo: $Q=S\,v$, y es el mismo en todo el tubo. Donde el fluido va más rápido, la presión baja: es el principio de Bernoulli.
ej: Si el tubo pasa de 10 cm² a 5 cm², la velocidad se dobla.
## Aire o aceite
El aire se comprime; el aceite, casi no. Por eso el aire da movimientos rápidos y elásticos, es limpio y se suelta a la atmósfera. El aceite da fuerza enorme y precisión, pero necesita retorno y mancha.
ej: Neumática: la fresa del dentista, la puerta de un autobús. Hidráulica: frenos de un coche, grúas, elevadores.

# electricidad
## Una tensión que va y viene
La alterna es fácil de producir girando una bobina entre imanes, y se puede subir o bajar con un transformador. Por eso se usa para llevar energía lejos.
En las fórmulas de potencia se usan siempre valores eficaces, que son los que marca el polímetro.
ej: $230\cdot\sqrt2\approx325$ V. En un cargador de móvil, la alterna se convierte en continua de 5 V.
## Resistencia, bobina y condensador
La regla se recuerda con una frase: en la bobina la corriente se retrasa 90°, y en el condensador se adelanta 90°. En un circuito real, con resistencia, el desfase queda entre 0 y 90°.
ej: Un motor lleva bobinas: su corriente va retrasada. Es un circuito inductivo.
## Cuánto frena cada uno
Con corriente continua, la frecuencia es cero: la bobina es un simple cable y el condensador corta el paso. A frecuencias altas pasa lo contrario.
ej: $L=0{,}1$ H a 50 Hz: $X_L=2\pi\cdot50\cdot0{,}1\approx31{,}4\ \Omega$. $C=100\ \mu$F: $X_C=1/(314\cdot10^{-4})\approx31{,}8\ \Omega$.

# impedancia-potencia
## La impedancia es una hipotenusa
Se puede dibujar o escribir como número complejo: $Z=R+j(X_L-X_C)$. El ángulo del triángulo es el desfase: $\tan\varphi=(X_L-X_C)/R$. Si sale positivo, manda la bobina.
En serie, la corriente es la misma en todos; lo que se reparte es la tensión, y también se suma en triángulo.
## Resonancia: cuando se anulan
La frecuencia de resonancia es $f_0=\dfrac{1}{2\pi\sqrt{LC}}$. La impedancia es la mínima, la corriente la máxima y no hay desfase.
Cuidado: en la bobina y en el condensador puede haber tensiones mayores que la de la fuente, aunque se anulen entre sí.
ej: Al girar el mando de una radio cambias $C$ hasta que la resonancia cae en la emisora.
## Tres potencias
Forman otro triángulo rectángulo: $S^2=P^2+Q^2$. Unidades distintas para no confundirlas: vatios, voltamperios reactivos y voltamperios.
ej: $V=230$ V, $I=10$ A, $\cos\varphi=0{,}8$. $S=2300$ VA, $P=1840$ W y $Q=1380$ VAr.
## El factor de potencia
Con un factor bajo, para la misma potencia útil circula más corriente: los cables se calientan más y la compañía cobra un recargo.
El condensador que hace falta se calcula con $C=\dfrac{P(\tan\varphi_1-\tan\varphi_2)}{2\pi f\,V^2}$, y se pone en paralelo con el motor.
ej: 2300 W a 230 V: con $\cos\varphi=1$ pasan 10 A; con 0,5, pasan 20 A. El mismo trabajo con el doble de corriente.

# control-digital
## Tres preguntas básicas
Dibuja cada puerta con su símbolo y su tabla. AND es un producto: un solo 0 la apaga. OR es una suma: un solo 1 la enciende. NOT cambia el valor.
ej: Microondas: funciona si la puerta está cerrada *y* has pulsado el botón. AND.
## Las que salen de ellas
XOR se escribe con un signo más dentro de un círculo: $A\oplus B=\overline A\,B+A\,\overline B$. Es la puerta de los sumadores.
ej: Una NAND con las dos entradas unidas es una NOT. Ponla detrás de otra NAND y tienes una AND.
## Las reglas del álgebra de Boole
Las que más se usan: $A+\overline A=1$, $A\cdot\overline A=0$, $A+A=A$, $A\cdot1=A$ y $A+AB=A$. No es el álgebra de siempre: aquí $1+1=1$.
ej: $AB+A\overline B=A(B+\overline B)=A$. Dos puertas menos.
## De Morgan: partir la barra
También sirve al revés: para escribir una función solo con puertas NAND. Se niega dos veces, lo que no cambia nada, y se parte la barra de dentro.
ej: $AB+CD=\overline{\overline{AB+CD}}=\overline{\overline{AB}\cdot\overline{CD}}$: tres puertas NAND.

# karnaugh
## Del problema a la tabla
Pon por escrito qué significa el 1 en cada variable antes de rellenar nada: casi todos los errores nacen ahí. Cada fila con salida 1 se escribe con la variable tal cual si vale 1 y negada si vale 0.
ej: La fila $A=1$, $B=0$, $C=1$ da el producto $A\,\overline B\,C$.
## Karnaugh: juntar los unos
Cada grupo tiene que ser rectangular y lo más grande posible. Los valores de las casillas van en el orden 00, 01, 11, 10, para que entre vecinas cambie una sola variable.
Un grupo de 2 quita una variable; uno de 4, dos; uno de 8, tres.
ej: Unos en las casillas $AB\overline{C}$ y $ABC$: la $C$ cambia de una a otra y desaparece. Queda $AB$.
## Los bordes también se tocan
Antes de cerrar un grupo pequeño, comprueba si puede crecer por el otro lado del mapa. Si en el enunciado hay combinaciones que nunca ocurren, se marcan con una X y puedes usarlas como 1 si te conviene.
ej: Con cuatro variables, las esquinas se juntan en $\overline{B}\,\overline{D}$: cuatro términos largos quedan en uno de dos letras.
## De la función a las puertas
Coloca las variables en vertical a la izquierda, saca las negadas con una NOT y dibuja un producto por fila. Al terminar, prueba una fila de la tabla siguiendo los cables.
ej: $S=AC+AB$ necesita dos AND y una OR. Sacando factor común, $S=A(B+C)$: una OR y una AND.

# biestables
## Con memoria o sin memoria
La pista está en el enunciado: si dice «se mantiene», «cuenta» o «recuerda», hace falta memoria. El secuencial lleva biestables, y su salida depende de las entradas y de lo que pasó antes.
ej: Un sumador es combinacional. Un contador de coches, secuencial.
## Un bit de memoria: el biestable D
El biestable RS se pone a 1 con S y a 0 con R. El JK hace lo mismo y, si las dos valen 1, cambia. El T cambia de valor con cada pulso: con varios seguidos se construye un contador.
ej: Con ocho biestables D se guarda un byte.

# automaticos
## Cumplir sin mirar
Es barato y sencillo, y basta cuando nada va a cambiar. Falla en cuanto aparece una perturbación: algo de fuera que nadie controla.
ej: Lavadora con programa fijo, semáforo con tiempos fijos, riego por reloj.
## Mirar y corregir
La clave es el error: consigna menos valor medido. Mientras sea distinto de cero, el sistema actúa. A cambio, es más caro y, si corrige con demasiada fuerza, puede oscilar.
ej: Tu cuerpo también es un lazo cerrado: si tienes calor, sudas; si tienes frío, tiritas.
## Las piezas del lazo
Nómbralas en un ejemplo concreto: en el examen te dan una situación y tienes que decir quién es cada pieza.
ej: Control de velocidad de un coche. Consigna: 100 km/h. Sensor: el velocímetro. Controlador: la centralita. Actuador: el acelerador. Perturbación: una cuesta.
## Y si la salida corrige
Es la idea que une la electrónica con el control: medir la salida, compararla y corregir. $G$ es el camino directo y $H$, el de vuelta.
ej: Un amplificador con $G=100$ y $H=0{,}1$ da $100/(1+10)\approx9{,}1$. Pierde ganancia, pero gana estabilidad.

# bloques-pid
## Bloques: en serie y en paralelo
La función de transferencia es salida entre entrada. Antes de operar, busca grupos sencillos y sustitúyelos por un bloque; repite hasta que quede uno.
ej: Dos bloques en serie de 3 y 4 valen 12. Esos mismos en paralelo, 7.
## Bloques: la realimentación
Sale de seguir las señales: el error es la entrada menos $H$ por la salida. Si la realimentación fuera positiva, el denominador sería $1-GH$.
ej: $G=8$ y $H=0{,}5$: $M=8/(1+4)=1{,}6$.
## Tres maneras de corregir: PID
Con solo P suele quedar un pequeño error al final. La I lo va sumando hasta eliminarlo, pero puede provocar oscilaciones. La D las amortigua, aunque se vuelve loca si el sensor mete ruido.
ej: Al aparcar: P, frenas según lo que falta; D, frenas más si te acercas muy deprisa; I, corriges ese palmo que siempre te queda.

# estabilidad
## Estable: vuelve a la calma
Lo contrario es un micrófono delante de su propio altavoz: el sonido entra, se amplifica, vuelve a entrar y acaba en un pitido. Estable no quiere decir rápido: puede tardar mucho en calmarse.
ej: Un columpio, tras un empujón, acaba quieto abajo: estable. Un lápiz de pie sobre su punta se cae al menor roce: inestable.
## Los polos lo dicen
Con $M=G/(1+GH)$, la ecuación característica es $1+GH=0$, y sus soluciones son los polos. En el dibujo, el eje vertical es la frontera. Con una pareja de polos justo encima, el sistema oscila sin parar.
ej: $s^2+3s+2=0$ da $s=-1$ y $s=-2$: los dos a la izquierda, estable.
## Routh: saberlo sin resolver
Primera comprobación, sin tabla: si falta un término o hay un coeficiente negativo, ya no es estable. Si todos son positivos, haz la tabla. Cada cambio de signo en la primera columna es un polo a la derecha.
ej: La fila de $s^1$ es $\dfrac{2\cdot3-K}{2}$. Para que sea positiva, $K<6$; y por la última fila, $K>0$.

# informatica-emergente
## Reglas escritas o reglas aprendidas
La diferencia es quién escribe la regla. Conviene el programa clásico cuando la regla se conoce, como calcular un impuesto, y el aprendizaje cuando nadie sabe escribirla, como distinguir un gato de un perro.
La IA generativa va un paso más allá: produce textos o imágenes nuevos a partir de los patrones que ha aprendido. Puede inventarse datos con mucha seguridad.
ej: «Si el correo dice PREMIO, a la basura» es una regla escrita. Un filtro que aprende de lo que tú marcas saca las suyas.
## Aprender es fallar menos
Lo que mide los fallos se llama función de error, y mover la línea «un poco» en la buena dirección es ajustar los parámetros. Cuantos más ejemplos y más variados, mejor queda la línea.
ej: Un filtro de correo basura se entrena con miles de mensajes marcados como basura o no.
## Una red neuronal
Las capas de en medio se llaman ocultas; si hay muchas, se habla de aprendizaje profundo. Las primeras capas detectan bordes, las siguientes formas y las últimas, cosas enteras.
La respuesta «gato, 92 %» no es una certeza: es la opción que mejor encaja con lo que ha visto.
ej: Entran 1 y 3, con pesos 0,5 y 0,2: $1\cdot0{,}5+3\cdot0{,}2=1{,}1$. Esa suma decide cuánto se activa la neurona.
## Aprender de memoria no es aprender
Para detectarlo se separan los datos: unos para entrenar y otros para probar. Si acierta mucho en los primeros y poco en los segundos, hay sobreajuste. Se arregla con más datos o con un modelo más sencillo.
ej: Es quien se aprende las respuestas del examen del año pasado y suspende el de este.

# datos-sesgos
## Tres maneras de aprender
Fíjate en qué recibe la máquina. Datos con respuesta, supervisado. Datos sin respuesta, no supervisado. Premios y castigos, por refuerzo.
ej: Diagnosticar con radiografías ya etiquetadas; agrupar clientes parecidos; aprender a jugar al ajedrez.
## El sesgo entra por los ejemplos
No hace falta mala intención. Si en el pasado se contrató sobre todo a hombres, un programa que aprenda de esos datos repetirá la costumbre. Se combate revisando los datos, probando con grupos distintos y dejando la decisión final a una persona.
La Unión Europea aprobó en 2024 una ley que clasifica los sistemas de IA según su riesgo.
ej: Un detector de manchas de la piel entrenado casi solo con pieles claras falla más en las oscuras: le faltaban ejemplos.
## Datos masivos: las cinco V
No basta con tener muchos datos. Si no son fiables o no contestan una pregunta, solo ocupan sitio. En el examen, acompaña cada V con un ejemplo.
ej: Una ciudad mide el tráfico: millones de datos, cada segundo, de cámaras y móviles, con errores que filtrar y con un fin, regular los semáforos.
## Repartir los datos para no perderlos
Tiene ventajas (no se cae todo a la vez, aguanta más usuarios) y un coste: mantener las copias iguales. Si la red se parte, hay que elegir entre responder con un dato viejo o no responder.
ej: Una red social puede enseñarte un contador atrasado. Un banco, no.

# ciberseguridad
## Qué protege la ciberseguridad
Se recuerdan como un triángulo. Confidencialidad: solo lo ve quien debe. Integridad: nadie lo cambia sin permiso. Disponibilidad: está cuando hace falta.
ej: Te leen los mensajes, falla la primera. Te cambian una nota, la segunda. La web no abre, la tercera.
## Cuatro ataques
Phishing: engaño para que des tus datos. Ransomware: cifra tus archivos y pide rescate. Denegación de servicio: se satura una web a peticiones para tirarla, a menudo desde miles de equipos a la vez. Malware: cualquier programa dañino.
Defensas básicas: contraseñas distintas, verificación en dos pasos, actualizar y tener copias de seguridad.
ej: «Su paquete está retenido, pague 1,99 €», desde un número desconocido: prisa, un enlace y tu tarjeta. Es phishing.
## Cifrar un mensaje
En el simétrico, la misma clave cierra y abre: rápido, pero hay que pasársela a la otra persona. En el asimétrico hay dos: la pública cierra y solo la privada abre. Las webs usan el segundo para acordar la clave del primero.
Que haya candado no dice que la web sea honrada, solo que nadie lee por el camino.
ej: Si cada letra avanza tres puestos, SOL se convierte en VRO. Solo hay 25 claves que probar: se rompe en un minuto.
## Objetos conectados
Suele tener cuatro piezas: sensor, conexión, un lugar donde se guardan y analizan los datos y una aplicación. Conviene cambiar la contraseña de fábrica: es lo primero que prueba quien ataca.
ej: Contenedores que avisan cuando están llenos: el camión solo va donde hace falta.

# sostenible
## Del problema al prototipo
En el examen puede salir como pregunta abierta: te dan un problema y cuentas las fases. Empieza por quién lo va a usar y qué límites hay: dinero, tiempo, materiales y normas.
ej: «Los alumnos dejan luces encendidas». Investigar cuánto se gasta, proponer sensor o cartel, probar un mes en un aula, medir y decidir.
## Entregar poco a poco
El método más usado, Scrum, trabaja en ciclos de una a cuatro semanas. Hay una lista de tareas ordenada por importancia, una reunión corta cada día y, al final, se enseña lo hecho y se decide qué cambiar.
Conviene cuando no se sabe bien qué quiere el usuario. Para construir un puente, el método clásico sigue siendo mejor.
ej: Una app para pedir cita médica: primer *sprint*, pedirla; segundo, cancelarla; tercero, el recordatorio. Cada uno se prueba.
## El tablero Kanban
Lo importante es limitar cuántas tareas puede haber a la vez en la columna de en medio. Si se llena, no se empieza otra: se ayuda a terminar.
ej: Por hacer, haciendo, hecho. Con pósits en una pared ya funciona.

# ciclo-vida
## La vida entera de un producto
Las fases: extraer materiales, fabricar, transportar, usar y desechar. Cada una gasta energía, agua y materiales. La huella de carbono es la parte que mide gases de efecto invernadero.
ej: En una bombilla pesa más el uso. En un móvil, la fabricación.
## Las preguntas que hay que hacerle a un móvil
Preguntas que puedes copiar para cualquier objeto: de dónde salen sus materiales, quién lo ha hecho y en qué condiciones, cuánta energía gasta, si se puede abrir y arreglar, y dónde acaba.
En Europa crece el «derecho a reparar»: obligar a vender piezas de recambio durante años.
ej: Unos auriculares sin cable: litio de una mina, batería pegada, dos o tres años de uso y al cajón. Falla el poder abrirlos.
## Un ejemplo: eléctrico o gasolina
El punto en que empieza a compensar depende de cómo se genere la electricidad: con renovables llega antes. Por eso dos estudios serios pueden dar números distintos.
Es buen modelo de respuesta: ventajas, inconvenientes, de qué depende y conclusión.
ej: Con números inventados: si fabricarlo emite 5 toneladas más y ahorra 1,2 cada 10 000 km, compensa hacia los 42 000 km.

# circular
## De la línea al círculo
La Unión Europea ordena qué hacer con los residuos: primero evitarlos, luego reutilizar, reciclar, sacar energía y, al final, el vertedero.
ej: Botella de vidrio que se rellena: reutilizar. La misma botella fundida para hacer otra: reciclar. Lo primero gasta mucha menos energía.
## De dónde sale la energía
Ninguna es perfecta. El sol y el viento no siempre están, y piden almacenamiento. La hidráulica se regula bien, pero inunda valles. La nuclear es constante, pero deja residuos durante miles de años. El gas emite, aunque menos que el carbón.
Por eso se habla de mezcla de fuentes, no de una sola.
ej: Una noche de invierno sin viento no hay sol ni aerogeneradores: cubren el gasto el agua embalsada, la nuclear y el gas.
## Hecho para durar poco
Hay una tercera, la obsolescencia técnica: aparece algo mejor de verdad. No todo lo que dura poco es un engaño.
ej: Una impresora con un contador que la bloquea: programada. Cambiar de móvil por el color: percibida.
`);
