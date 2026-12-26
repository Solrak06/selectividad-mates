FONDO('fisica', String.raw`
# campo-gravitatorio
## Dos masas se atraen
$G=6{,}67\cdot10^{-11}$ es un número pequeñísimo: por eso no notas la atracción entre dos personas. Hace falta que una de las masas sea enorme.
La manzana tira de la Tierra con la misma fuerza con que la Tierra tira de ella. Lo distinto es la aceleración: la masa de la Tierra es tan grande que ni se inmuta.
ej: Si la distancia se multiplica por 3, la fuerza se divide entre 9. Si se reduce a la mitad, se multiplica por 4.
## Desde el centro, no desde el suelo
Es el fallo que más puntos quita. Antes de sustituir, escribe siempre una línea: $r=R+h$, en metros. Si te piden la altura, el paso final es restar: $h=r-R$.
ej: Un satélite a 400 km sobre la Tierra: $r=6370+400=6770$ km $=6{,}77\cdot10^6$ m.
## El campo: la fuerza que notaría 1 kg
El campo existe aunque no pongas nada: la masa que colocas solo sirve para notarlo. Se mide en N/kg, que es lo mismo que m/s². Fuerza y campo se relacionan con $F=mg$; energía y potencial, con $E_p=mV$.
ej: A 400 km de altura, $g=9{,}8\cdot(6370/6770)^2\approx8{,}7$ m/s². Los astronautas no flotan por falta de gravedad: están cayendo con su nave.

# potencial-gravitatorio
## La energía es un pozo
El signo menos dice que hay que pagar para salir. Cerca del suelo se usa $mgh$, que pone el cero en el suelo y da lo que cambia la energía al subir. Es una aproximación: vale mientras $h$ sea muy pequeña comparada con el radio.
ej: Pasar de −60 MJ a −20 MJ es ganar 40 MJ. Sin el signo parece menos, pero −20 es mayor que −60.
## Sumar campos: flechas, no números
Orden de trabajo: dibuja los puntos, pinta un vector por masa hacia ella, calcula cada módulo, descompón en ejes y suma por componentes. Aprovecha la simetría para tachar lo que se anula.
ej: En el punto medio entre dos masas iguales, el campo es cero, pero el potencial no: vale $-2GM/r$.
## El trabajo solo mira la salida y la llegada
Que sea conservativo tiene dos consecuencias: existe una energía potencial y, si no hay rozamiento, la energía mecánica se mantiene. Con esa igualdad se resuelven casi todos los problemas de velocidades.
Cuidado con el orden: el trabajo del campo es $m(V_A-V_B)$; el que haces tú para llevarla despacio, sin que gane velocidad, es el contrario.
ej: Si $W$ sale positivo, la masa baja y puede ir sola. Si sale negativo, sube: hay que empujarla o tiene que llegar con velocidad.

# orbitas
## Caer sin llegar al suelo
Newton lo imaginó con un cañón en una montaña: con poca pólvora, la bala cae cerca; con más, cae lejos; con la justa, la Tierra se curva tan deprisa como la bala cae y no llega nunca.
ej: En una órbita baja, $v\approx7{,}7$ km/s. La Estación Espacial da una vuelta en unos 90 minutos.
## Más lejos, más despacio
Sale de escribir $v=2\pi r/T$ e igualar con la velocidad orbital. Sirve en las dos direcciones: con $T$ y $r$ calculas la masa del astro central. Así se sabe lo que pesa el Sol.
ej: Si $r$ se multiplica por 4, $T^2$ se multiplica por 64 y $T$, por 8.
## Las tres leyes de Kepler
Para comparar dos planetas del mismo sol no hace falta $G$: $\dfrac{T_1^2}{r_1^3}=\dfrac{T_2^2}{r_2^3}$. Si la órbita es una elipse, $r$ es el semieje mayor.
La segunda ley es la conservación del momento angular, que se cumple porque la fuerza apunta siempre al Sol.
ej: Si en el perihelio está a la mitad de distancia que en el afelio, allí va al doble de velocidad.

# energia-orbital
## La energía de un satélite
En una órbita circular se cumplen tres igualdades muy útiles: $E_c=-E_m$, $E_p=2E_m$ y $E_m=E_c+E_p$. Con una energía sacas las otras dos.
ej: Un satélite con $E_c=5\cdot10^9$ J tiene $E_p=-10^{10}$ J y $E_m=-5\cdot10^9$ J.
## Cambiar de órbita
Método fijo: energía que tiene al final menos energía que tenía al principio. En la rampa de lanzamiento, sin contar el giro de la Tierra, solo hay potencial: $-GMm/R$. En la órbita, $-GMm/(2r)$.
ej: Para ponerlo en órbita: $\Delta E=GMm\left(\dfrac1R-\dfrac1{2r}\right)$.
## Escapar del todo
No depende de la masa ni de la dirección en que lo lances. En la Tierra son unos 11,2 km/s; en la Luna, 2,4. Por eso la Luna no retiene atmósfera.
Es justo $\sqrt2$ veces la velocidad de una órbita rasante.
ej: De Júpiter habría que salir a unos 60 km/s. De un asteroide de un kilómetro podrías irte de un salto.

# cosmologia
## La vida de una estrella
El final lo decide la masa. Las parecidas al Sol se hinchan como gigantes rojas y dejan una enana blanca. Las muy grandes estallan como supernovas y dejan una estrella de neutrones o un agujero negro.
ej: El hierro de tu sangre se fabricó dentro de una estrella que explotó antes de que existiera el Sol.
## Agujeros negros
Sale de la velocidad de escape, poniendo $c$ en lugar de $v_e$ y despejando $R$. No «aspira»: si el Sol se convirtiera en uno, la Tierra seguiría en la misma órbita, porque la masa sería la misma.
ej: $R_s=\dfrac{2\cdot6{,}67\cdot10^{-11}\cdot2\cdot10^{30}}{(3\cdot10^8)^2}\approx3000$ m.

# universo
## Un universo que se expande
Imagina un bizcocho con pasas que sube en el horno: cada pasa ve alejarse a las demás, y más deprisa a las que están más lejos. $H_0$ ronda los 70 km/s por cada megapársec.
Al revés, $1/H_0$ da una idea de la edad del universo: unos 14 000 millones de años.
ej: Una galaxia a 100 megapársecs se aleja a $v=70\cdot100=7000$ km/s. Otra a 200, al doble.
## Cómo lo sabemos: el corrimiento al rojo
Cada elemento absorbe unos colores concretos, como un código de barras. Si el código aparece entero, pero desplazado hacia el rojo, la fuente se aleja; si se desplaza hacia el azul, se acerca.
ej: Andrómeda está corrida al azul: es de las pocas que vienen hacia nosotros.
## Las pruebas del Big Bang
Tres pruebas, tres frases. Las galaxias se alejan. Hay un fondo de microondas a unos 2,7 K. Y el universo tiene un 75 % de hidrógeno y un 25 % de helio, justo lo que se calcula para sus primeros minutos.
ej: Penzias y Wilson encontraron el fondo de microondas en 1965 sin buscarlo: creían que era un ruido de su antena.
## Lo que no se ve
Con la ley de órbitas, $v=\sqrt{GM/r}$: lejos del centro, la velocidad tendría que bajar. Vera Rubin midió en los años setenta que no baja, y eso delata masa que no vemos.
ej: Se estima que lo que vemos es un 5 % del total; la materia oscura, un 27 %, y la energía oscura, un 68 %.

# campo-electrico
## Atraer o repeler
$K=9\cdot10^9$ es enorme: la fuerza eléctrica entre dos protones es muchísimo mayor que la gravitatoria. No la notamos porque casi todo tiene tantas cargas positivas como negativas.
ej: Dos cargas de 1 µC a 1 m: $F=9\cdot10^9\cdot10^{-6}\cdot10^{-6}=9\cdot10^{-3}$ N.
## El campo sale del más y entra en el menos
Lee el dibujo: donde las líneas están juntas, el campo es fuerte. No se cruzan nunca, porque en cada punto hay un solo campo. El campo se mide en N/C o V/m; el potencial, en voltios.
ej: Alrededor de una carga puntual las equipotenciales son esferas. Entre dos placas, planos paralelos a ellas.
## Dónde va el signo
En el campo, usa el valor absoluto y decide la flecha mirando: hacia fuera si es positiva, hacia dentro si es negativa. En potencial y energía, el signo va dentro de la cuenta.
ej: Con $+2$ nC y $-2$ nC, el potencial en el punto medio es cero, pero el campo no: las dos flechas apuntan hacia la negativa.
## Hacia dónde se mueve sola una carga
Toda carga suelta va hacia donde baja su energía potencial. Como $E_p=qV$, a la positiva le baja con el potencial y a la negativa le baja cuando el potencial sube.
ej: Un electrón acelerado con 100 V gana 100 eV, que son $1{,}6\cdot10^{-17}$ J. El electronvoltio es solo una unidad de energía.

# gauss
## Flujo: contar las líneas que salen
Cómo se usa: elige una superficie con la misma simetría que la carga, para que el campo valga lo mismo en toda ella y la atraviese de frente. Entonces $\Phi=E\cdot S$ y despejas.
ej: Carga puntual, esfera de radio $r$: $E\cdot4\pi r^2=Q/\varepsilon_0$. Sale otra vez la ley de Coulomb.
## Lo que da Gauss
En un conductor las cargas pueden moverse; si hubiera campo dentro, se moverían hasta anularlo. Es la jaula de Faraday: dentro de un coche estás a salvo de un rayo.
Que el campo sea cero no significa que el potencial lo sea: dentro es constante e igual al de la superficie.
ej: Esfera metálica de 10 cm de radio con 1 nC: a 30 cm del centro, $E=\dfrac{9\cdot10^9\cdot10^{-9}}{0{,}3^2}=100$ N/C. Dentro, cero.
## En qué se parece al gravitatorio
Cambia $G$ por $K$ y masas por cargas, y las fórmulas tienen la misma forma. Cuidado con el signo: el potencial gravitatorio lleva un menos, $-\frac{GM}{r}$; el eléctrico toma el de la carga. Diferencias que se piden: la eléctrica atrae y repele, depende del medio y es mucho más intensa; la gravitatoria solo atrae y es la misma en cualquier medio.
ej: Un electrón entre dos placas cae como una piedra en el suelo: campo uniforme y aceleración constante.

# campo-magnetico
## Empuja de lado
Para la dirección usa la mano derecha: los dedos van de $\vec v$ hacia $\vec B$ y el pulgar marca la fuerza sobre una carga positiva. Si es negativa, al revés. Si $\vec v$ y $\vec B$ son paralelos, la fuerza es cero.
En los dibujos, un punto es un campo que sale del papel, y una cruz, uno que entra.
ej: Un electrón a $10^6$ m/s, perpendicular a un campo de 0,1 T: $F=1{,}6\cdot10^{-19}\cdot10^6\cdot0{,}1=1{,}6\cdot10^{-14}$ N.
## El radio y el tiempo de una vuelta
Si entra perpendicular, gira en círculo. Si entra inclinada, hace una hélice: la parte paralela sigue recta y la perpendicular gira.
ej: Por $R=mv/(|q|B)$ se separan isótopos: a la misma velocidad y carga, el más pesado hace un círculo más grande. Es el espectrómetro de masas.
## Selector de velocidades
Los dos campos son perpendiculares entre sí y a la velocidad. Es bonito porque la carga y la masa desaparecen: solo cuenta la velocidad.
ej: $E=5000$ V/m y $B=0{,}02$ T: pasan las que van a $250\,000$ m/s. Las más rápidas se desvían hacia el lado magnético; las lentas, hacia el eléctrico.

# corrientes
## Una corriente crea campo
Lo descubrió Oersted en 1820, al ver moverse una brújula junto a un cable. Hasta entonces, electricidad y magnetismo parecían cosas distintas.
ej: $\mu_0=4\pi\cdot10^{-7}$. Un cable con 10 A, a 5 cm: $B=2\cdot10^{-7}\cdot10/0{,}05=4\cdot10^{-5}$ T, parecido al campo de la Tierra.
## Enrollar el cable
Fíjate en que en el solenoide importan las vueltas por metro, no las totales. Con un núcleo de hierro el campo crece muchísimo: es un electroimán, y se apaga cortando la corriente.
ej: 1000 vueltas por metro y 2 A: $B=4\pi\cdot10^{-7}\cdot1000\cdot2\approx2{,}5$ mT.
## Dos cables se notan
Se razona en dos pasos: qué campo crea el cable 1 donde está el 2 y qué fuerza hace ese campo sobre el 2. Las dos fuerzas son iguales y contrarias, aunque las corrientes sean distintas.
ej: Dos cables a 10 cm con 20 A cada uno: $\dfrac FL=\dfrac{2\cdot10^{-7}\cdot400}{0{,}1}=8\cdot10^{-4}$ N por metro.

# induccion
## Flujo: cuánto campo atraviesa la espira
Imagina la espira como una ventana y el campo como lluvia. Pasa más si la ventana está de frente. Hay tres maneras de cambiar el flujo: cambiar $B$, cambiar $S$ o girar.
ej: Una espira de 100 cm² en un campo de 0,5 T, de frente: $\Phi=0{,}5\cdot0{,}01=5$ mWb. Inclinada 60°, la mitad.
## Mover el imán crea corriente
Dice dos cosas: cuanto más deprisa cambie el flujo, mayor la tensión, y cuantas más espiras, también. Si el flujo viene dado con una fórmula, se deriva; si cambia de un valor a otro, se divide entre el tiempo y sale la fem media.
ej: Si $\Phi=0{,}02\,\cos(100t)$, entonces $\varepsilon=2\,\text{sen}(100t)$ voltios.
## Lenz: siempre a la contra
Es la conservación de la energía: si la corriente ayudara al cambio, tendríamos energía gratis. Para el examen, tres frases: qué hace el flujo, qué campo crea la espira para oponerse y, con la mano derecha, el sentido de la corriente.
ej: Acercas un polo norte: la espira presenta otro norte para rechazarlo. Lo alejas: presenta un sur para retenerlo.
## Una varilla sobre raíles
Sale directo de Faraday: la superficie crece $L\cdot v$ cada segundo. Además, el campo frena la varilla con una fuerza $ILB$. Quien la mueve hace trabajo, y ese trabajo es la energía eléctrica.
ej: $B=0{,}5$ T, $L=0{,}2$ m y $v=3$ m/s: $\varepsilon=0{,}3$ V.

# alternador
## El alternador
El flujo es un coseno y su derivada, un seno: cuando el flujo es máximo, la tensión es cero, y al revés. En España las espiras giran para dar 50 ciclos por segundo.
ej: Agua, vapor, viento: casi todas las centrales hacen lo mismo, mover un alternador. La excepción es la solar fotovoltaica.
## El transformador
Los subíndices ayudan: tensión y vueltas van juntas, y la corriente, al revés. Lo que gana en tensión lo pierde en corriente, porque la potencia $VI$ es la misma.
ej: De 230 V a 11,5 V hace falta una vuelta en la salida por cada 20 en la entrada.
## De la central a tu enchufe
A la salida de la central se eleva la tensión hasta cientos de miles de voltios; cerca de tu casa se baja, en varios pasos, hasta 230 V.
ej: Con la misma potencia, 10 veces más tensión es 10 veces menos corriente y 100 veces menos calor perdido.

# mas
## Ir y volver
Un ciclo es ir *y* volver: de un extremo al otro solo hay medio periodo. La frecuencia se mide en hercios (vueltas por segundo) y la pulsación, en radianes por segundo.
ej: Si tarda 0,5 s en ir y volver, $f=2$ Hz y $\omega=4\pi$ rad/s. En un periodo recorre $4A$.
## Por qué vuelve
Para demostrar que algo es armónico simple basta con llegar a una fuerza del tipo $F=-kx$. De igualarla a $ma$ sale $\omega^2=k/m$.
ej: $k=100$ N/m y te separas 5 cm: la fuerza es de 5 N hacia el centro.
## La posición es un seno
La fase inicial $\varphi_0$ dice dónde empieza. Se saca poniendo $t=0$: si parte del centro hacia el lado positivo, 0, y hacia el negativo, $\pi$; si parte del extremo positivo, $\pi/2$, y entonces el seno se convierte en coseno.
ej: $x=0{,}1\,\text{sen}(20t)$: amplitud 0,1 m, velocidad máxima $0{,}1\cdot20=2$ m/s, aceleración máxima $0{,}1\cdot400=40$ m/s².

# energia-mas
## Centro y extremos
Es la tabla que hay que tener en la cabeza. Centro: $x=0$, $a=0$, $F=0$, velocidad máxima $A\omega$. Extremos: $x=\pm A$, $v=0$, aceleración máxima $A\omega^2$.
ej: En un columpio, abajo vas más rápido; arriba te paras un instante y es donde notas el tirón de vuelta.
## La energía va y viene
Doblar la amplitud cuadruplica la energía, pero no cambia el periodo. Para hallar en qué punto se reparten a medias, iguala $\frac12kx^2$ con la mitad de la total: sale $x=A/\sqrt2$, un 71 % de la amplitud.
ej: $k=200$ N/m y $A=0{,}1$ m: $E=\frac12\cdot200\cdot0{,}01=1$ J.
## Muelle y péndulo
Un muelle oscila igual en la Tierra y en la Luna; un péndulo, no. El péndulo sirve para medir la gravedad de un lugar: $g=4\pi^2L/T^2$.
ej: Para que un péndulo tarde el doble hay que alargarlo cuatro veces.

# movimiento-ondulatorio
## Avanza la forma, no la cuerda
Una onda transporta energía, no materia. Según si necesitan medio: mecánicas (sonido, olas, cuerda, terremotos) y electromagnéticas (luz, radio), que viajan también por el vacío.
Las transversales se pueden polarizar, hacer que vibren en un solo plano; las longitudinales, no. Así se sabe que la luz es transversal.
ej: En la ola de un estadio, cada persona se levanta y se sienta en su sitio; lo que da la vuelta es la forma.
## Las medidas de una onda
Se distinguen porque unas se miden mirando una foto de la cuerda ($\lambda$, $A$) y otras mirando un punto en el tiempo ($T$, $f$).
ej: Olas que llegan cada 5 s y con 20 m entre crestas: $v=20/5=4$ m/s.
## Leer la ecuación
Truco: compara con la fórmula término a término y no memorices nada más. $\omega$ es lo que acompaña a $t$ y $k$, lo que acompaña a $x$. La velocidad de propagación es $v=\omega/k$.
ej: $y=0{,}02\,\text{sen}(10\pi t-5\pi x)$: $A=2$ cm, $f=5$ Hz, $\lambda=0{,}4$ m, $v=2$ m/s hacia la derecha.

# fase-onda
## Dos velocidades distintas
La de propagación es constante; la de vibración cambia a cada instante, y su máximo es $A\omega$. Derivando otra vez sale la aceleración, con máximo $A\omega^2$.
ej: Con $A=0{,}02$ m y $\omega=10\pi$, un punto alcanza $0{,}2\pi\approx0{,}63$ m/s, aunque la onda avance a 2 m/s.
## Puntos que van a la vez
La fase es todo lo que hay dentro del seno. Entre dos puntos en el mismo instante, $\Delta\varphi=2\pi\,\dfrac{\Delta x}{\lambda}$; en un mismo punto entre dos instantes, $\Delta\varphi=2\pi\,\dfrac{\Delta t}{T}$.
ej: Dos puntos separados $\lambda/4$ están desfasados $\pi/2$: cuando uno está arriba, el otro cruza el centro.
## Al cambiar de medio
La fuente marca la frecuencia; el medio, la velocidad; y la longitud de onda se adapta a los dos. Es la misma regla para la luz, el sonido y una cuerda.
ej: Un sonido de 340 Hz mide 1 m en el aire. En el agua, donde va a unos 1480 m/s, mide unos 4,4 m.

# sonido
## El sonido es aire que va y viene
Las zonas apretadas se llaman compresiones y las separadas, rarefacciones. Va a unos 340 m/s en el aire, más deprisa en el agua y aún más en el acero, porque las partículas están más unidas.
ej: Ves el relámpago y el trueno llega 3 s después: la tormenta está a un kilómetro.
## Se reparte y se debilita
La intensidad se mide en W/m²: energía que cruza cada metro cuadrado en cada segundo. Para comparar dos distancias no hace falta la potencia: $\dfrac{I_1}{I_2}=\dfrac{r_2^2}{r_1^2}$.
ej: Un altavoz de 10 W a 5 m: $I=10/(4\pi\cdot25)\approx0{,}032$ W/m².
## Decibelios: contar ceros
Para volver de decibelios a intensidad: $I=I_0\cdot10^{\beta/10}$. El cero no es silencio total, es lo mínimo que oye una persona joven.
ej: Conversación, 60 dB. Discoteca, 100 dB: diez mil veces más intensidad. Por encima de 85 dB durante horas, el oído se daña.
## Dos altavoces no son el doble de decibelios
Tres pasos: pasa cada nivel a intensidad, suma y vuelve a decibelios. Con $n$ focos iguales hay un atajo: se añaden $10\log n$.
ej: Diez personas hablando a 60 dB cada una: $60+10\log10=70$ dB. No 600.
## Fuerte, agudo, distinto
Son las tres cualidades: intensidad, tono y timbre. El oído joven oye entre 20 y 20 000 Hz. Por debajo hay infrasonidos; por encima, ultrasonidos, que usan los murciélagos y las ecografías.
ej: El *la* de afinar son 440 Hz. Un piano y un violín lo dan con distinta forma de onda: distinto timbre.

# interferencias
## Dos ondas se encuentran
Lo que decide es la diferencia de caminos, no la distancia a cada foco. Número entero de longitudes de onda: refuerzo. Entero y medio: silencio. Los dos focos tienen que vibrar acompasados.
ej: $\lambda=0{,}5$ m, uno a 3 m y otro a 3,75 m. Diferencia, $0{,}75=1{,}5\lambda$: destructiva.
## Ondas que no avanzan
Entre dos nodos seguidos hay media longitud de onda. En la cuerda con los dos extremos fijos, la frecuencia más baja es $f_1=\dfrac{v}{2L}$, y las demás son múltiplos: los armónicos.
ej: Al pisar una cuerda de guitarra a la mitad, $L$ se reduce a la mitad y la nota sube una octava.
## Doblar la esquina
Se explica con el principio de Huygens: cada punto del frente de onda es un foco de ondas nuevas. En el borde del hueco esas ondas se abren.
ej: Oyes a alguien al otro lado de una esquina, pero no lo ves: sonido de 1 m, luz de media milésima de milímetro.
## Si se mueve quien suena
Regla para el signo: si se acercan, la frecuencia tiene que salir mayor; si se alejan, menor. Elige los signos para que ocurra eso y no fallarás.
ej: Ambulancia a 680 Hz y 25 m/s que se acerca: $f'=680\cdot\dfrac{340}{340-25}\approx734$ Hz. Al alejarse, 633 Hz.

# optica-fisica
## La luz que ves es una rendija
De menos a más frecuencia: radio, microondas, infrarrojo, visible, ultravioleta, rayos X y gamma. Al subir la frecuencia baja la longitud de onda y sube la energía. El visible va de 400 nm, violeta, a 700 nm, rojo.
ej: Luz verde de 550 nm: $f=\dfrac{3\cdot10^8}{5{,}5\cdot10^{-7}}\approx5{,}5\cdot10^{14}$ Hz.
## ¿Onda o partícula?
Cada modelo explica unas cosas. Como onda: interferencia, difracción, polarización. Como partícula: efecto fotoeléctrico. Las dos pueden verse en un mismo experimento: la luz llega a la pantalla en golpes sueltos, como partículas, y miles de golpes juntos dibujan franjas, como una onda.
ej: Un láser que pasa por dos rendijas da franjas: onda. Luz ultravioleta que arranca electrones de un metal: partícula.
## Más lenta dentro de las cosas
El índice no tiene unidades y nunca es menor que 1 en estos problemas. Vacío y aire, 1; agua, 1,33; vidrio, alrededor de 1,5; diamante, 2,42.
ej: En el agua, la luz va a $3\cdot10^8/1{,}33\approx2{,}26\cdot10^8$ m/s. La luz roja de 700 nm pasa a medir 526 nm, pero sigue viéndose roja.
## Se dobla al entrar
Dibuja siempre la normal antes de escribir un número. Si el índice crece, el ángulo se hace más pequeño; si baja, más grande. Comprueba que el resultado va en esa dirección.
ej: Del aire al agua con 45°: $\text{sen}\,r=0{,}707/1{,}33=0{,}53$, así que $r\approx32°$. Por eso una pajita parece rota y una piscina, menos honda.

# reflexion-total
## Reflexión total
Se calcula poniendo 90° en el ángulo de salida. Si con la ley de Snell el seno del ángulo de salida te da mayor que 1, no te has equivocado: es que hay reflexión total.
ej: Vidrio de índice 1,5 al aire: $\text{sen}\,L=1/1{,}5$ y $L\approx41{,}8°$. Un rayo que llegue con 45° no sale.
## El prisma separa los colores
Cuanto menor es la longitud de onda, mayor es el índice del vidrio y más se desvía. El arcoíris es lo mismo con gotas de agua: refracción al entrar, reflexión dentro y otra refracción al salir.
En los problemas de prisma, el ángulo interior cumple $r_1+r_2=A$, siendo $A$ el del vértice.
ej: Un vidrio con $n=1{,}51$ para el rojo y $1{,}53$ para el violeta. Si la luz entra a $45^\circ$, siguen a $27{,}9^\circ$ y a $27{,}5^\circ$.
## La lámina devuelve el rayo paralelo
Se demuestra aplicando Snell dos veces: el ángulo de dentro es el mismo en las dos caras, porque son paralelas. Lo que se desplaza el rayo depende del grosor.
ej: Desplazamiento lateral: $d=\dfrac{e\,\text{sen}(i-r)}{\cos r}$, con $e$ el grosor de la lámina.

# optica-geometrica
## Dos rayos bastan
Hay un tercer rayo para comprobar: el que pasa por el foco objeto $F$ sale paralelo. Dibuja a escala y con regla: si el dibujo no cuadra con el cálculo, uno de los dos está mal.
ej: Objeto más allá de $2f$: imagen real, invertida y menor. En $2f$: igual tamaño. Entre $f$ y $2f$: mayor, como en un proyector.
## Los signos
En una convergente $f'$ es positiva; en una divergente, negativa. El signo del aumento cuenta la orientación (negativo, invertida) y su valor sin signo, el tamaño (menor que 1, reducida).
ej: Objeto a 15 cm y $f'=10$ cm: $\dfrac1{s'}=\dfrac1{10}-\dfrac1{15}=\dfrac1{30}$, luego $s'=30$ cm. Aumento, $30/(-15)=-2$: invertida y doble.
## La lupa
Virtual quiere decir que los rayos no pasan por allí: parece que vienen de allí. No se puede recoger en una pantalla, pero el ojo sí la ve. En el cálculo, $s'$ sale negativa.
ej: Objeto a 5 cm de una lente de 10 cm: $s'=-10$ cm y aumento $+2$.
## La lente divergente
No hay que estudiar casos: esté donde esté el objeto, la imagen es virtual, derecha y más pequeña. Por eso los ojos parecen más pequeños detrás de unas gafas de miope.
ej: $f'=-50$ cm son $1/(-0{,}5)=-2$ dioptrías. Si juntas dos lentes, sus potencias se suman.

# ojo-espejos
## Tu ojo es una lente
El cristalino cambia de forma para enfocar: es la acomodación. La miopía suele ser un ojo demasiado largo; la hipermetropía, uno corto. En el examen acompaña la explicación con el dibujo antes y después de la lente.
ej: Una persona miope que ve bien solo hasta 50 cm necesita que lo lejano parezca estar a 50 cm: $f'=-0{,}5$ m, $-2$ dioptrías.
## Otros defectos
El astigmatismo se corrige con lentes cilíndricas: ve borroso en una dirección y nítido en otra. La presbicia es la vista cansada: a partir de los cuarenta y tantos hay que alejar el libro. Se corrige con convergentes para leer.
Una persona puede tener miopía y presbicia a la vez: de ahí las gafas progresivas.
ej: Mira con un solo ojo un dibujo con radios como los de una rueda: si unos se ven negros y otros grises, puede haber astigmatismo.
## Espejos
En el cóncavo pasa lo mismo que en la convergente: según dónde pongas el objeto cambia la imagen. En el convexo, siempre es virtual, derecha y menor: se usa en los cruces de calles, porque abarca mucho.
ej: Un espejo de maquillaje es cóncavo, con tu cara entre el foco y el espejo: virtual y aumentada.

# fisica-moderna
## La luz va en paquetes
Planck lo propuso en 1900 para explicar la luz de los cuerpos calientes, y Einstein lo tomó en serio en 1905. $h=6{,}63\cdot10^{-34}$ J·s es tan pequeña que en la vida diaria no notamos los paquetes.
ej: Un fotón verde de 550 nm: $E\approx3{,}6\cdot10^{-19}$ J, unos 2,3 eV.
## Efecto fotoeléctrico: la luz arranca electrones
La teoría ondulatoria decía que con paciencia cualquier luz arrancaría electrones. No es así: es cada fotón contra un electrón. Intensidad es número de fotones; frecuencia es energía de cada uno.
ej: Con pelotas de ping-pong no tiras un bolo, por muchas que lances. Con una bola de bolera, sí.
## En qué se gasta el fotón
Trabaja en electronvoltios o en julios, pero en todo el problema igual: $1$ eV $=1{,}6\cdot10^{-19}$ J. El potencial de frenado es el voltaje que los detiene, y en voltios coincide con la energía en eV.
ej: Fotones de 5 eV y extracción de 3 eV: salen con 2 eV y los frenan 2 V.
## La gráfica del examen
Cada dato de la gráfica es una respuesta: corte con el eje horizontal, frecuencia umbral; pendiente, $h$; corte con el vertical, $-W_0$. Dos metales distintos dan rectas paralelas.
ej: Si la recta pasa por 0 eV a $5\cdot10^{14}$ Hz, el trabajo de extracción es $hf_0\approx3{,}3\cdot10^{-19}$ J, unos 2,1 eV.

# dualidad
## Las partículas también son ondas
De Broglie lo propuso en 1924 y se comprobó tres años después con electrones que se difractaban en un cristal. El microscopio electrónico lo aprovecha: ondas más cortas permiten ver detalles más pequeños.
ej: Un electrón a $10^6$ m/s: $\lambda\approx0{,}73$ nm, del tamaño de unos átomos. Una pelota de 0,1 kg a 10 m/s: unos $7\cdot10^{-34}$ m.
## No se puede saber todo
Heisenberg lo formuló en 1927. Por eso un electrón no tiene órbita, sino un orbital: una zona donde es probable encontrarlo. En objetos grandes la indeterminación existe, pero es ridícula.
ej: Si sabes dónde está un electrón con un margen de 0,1 nm, su velocidad queda borrosa en unos 580 km/s.

# relatividad
## La luz no se suma
A finales del XIX se pensaba que la luz viajaba por un medio, el éter. Michelson y Morley midieron la velocidad de la luz en varias direcciones, esperando diferencias, y no encontraron ninguna. Einstein tomó ese resultado como punto de partida.
ej: En una nave a $0{,}5c$ que enciende un faro, nadie mide $1{,}5c$: todos miden $c$.
## El tiempo se estira
No es que el reloj se estropee: todo en la nave va más lento visto desde fuera, también el corazón de quien viaja. Para quien está dentro, todo es normal.
ej: A $0{,}6c$, $\gamma=1{,}25$: 8 años en la nave son 10 en la Tierra. Los GPS corrigen sus relojes por esto.
## Cuánto se nota
Valores que ayudan a comprobar: $0{,}6c\rightarrow1{,}25$; $0{,}8c\rightarrow1{,}67$; $0{,}99c\rightarrow7{,}1$. Si te sale menor que 1, hay un error.
ej: En un avión a 900 km/h, $\gamma$ es 1,0000000000003: en diez horas de vuelo, la velocidad atrasa tu reloj unas 12 milmillonésimas de segundo.

# masa-energia
## El espacio se encoge
Los dos efectos cuentan la misma historia desde sitios distintos. Los muones nacen a unos 10 km de altura y deberían desaparecer antes de llegar al suelo. Para nosotros, su reloj va lento; para ellos, el camino es más corto. Llegan en los dos casos.
ej: Una nave de 100 m a $0{,}8c$ mide $100/1{,}67=60$ m para ti.
## Quién mide lo «propio»
Antes de operar, localiza dos sucesos (la salida y la llegada, por ejemplo) y pregúntate qué reloj ha estado en los dos: ese mide el tiempo propio. El propio es siempre el más corto; la longitud propia, la más larga.
ej: En el viaje de una nave, el tiempo propio es el de quien va dentro; la longitud propia del camino, la que mide la Tierra.
## La masa es energía
Vale para todo, no solo para bombas: una pila cargada pesa un poquito más que gastada, tan poco que no hay balanza que lo note. En partículas se usa el MeV: la masa del electrón equivale a 0,511 MeV.
ej: 1 g de masa son $10^{-3}\cdot9\cdot10^{16}=9\cdot10^{13}$ J, como unos 25 millones de kWh.

# fisica-nuclear
## La masa que falta
Se trabaja en unidades de masa atómica, con un atajo: 1 u equivale a 931 MeV. Suma las piezas, resta la masa del núcleo y multiplica.
ej: Helio-4: piezas, 4,0319 u; núcleo, 4,0015 u. Faltan 0,0304 u, unos 28 MeV. Entre 4 nucleones, 7 MeV cada uno.
## Qué núcleos aguantan más
Para comparar dos núcleos no mires la energía total, que siempre crece con el tamaño, sino la que toca a cada nucleón. El máximo está cerca del hierro-56, con unos 8,8 MeV.
ej: Fusión: deuterio más tritio dan helio y un neutrón. Pide millones de grados, porque los núcleos se repelen.
## Tres maneras de desintegrarse
Lo que hace cada una: alfa, $A$ baja 4 y $Z$ baja 2. Beta menos, $A$ igual y $Z$ sube 1. Gamma, nada cambia. La alfa la para una hoja de papel; la beta, una lámina de aluminio; la gamma, plomo u hormigón.
ej: El radón en sótanos emite alfa. Fuera del cuerpo no pasa la piel; respirado, es peligroso.
## Escribir la reacción
Escribe los números y resuelve como un puzle: la suma de arriba a la izquierda tiene que ser la de la derecha, y lo mismo abajo. El neutrón es $^1_0n$; el electrón, $^{\ 0}_{-1}e$.
ej: $^{226}_{88}\mathrm{Ra}\rightarrow{}^{222}_{86}\mathrm{Rn}+{}^4_2\mathrm{He}$. Comprueba: $222+4=226$ y $86+2=88$.

# desintegracion
## Cada cierto tiempo, la mitad
Si el tiempo es un número entero de periodos, no hace falta la exponencial: divide entre dos tantas veces como periodos. Si no, usa $N=N_0e^{-\lambda t}$ con las mismas unidades en $\lambda$ y $t$. La ley vale igual para masas y para actividades.
ej: 80 mg con periodo de 8 días: a los 24 días han pasado 3, y quedan 10 mg.
## Partir un núcleo
Si cada fisión provoca más de una, la reacción crece; sin control, es la bomba. Si provoca justo una, se mantiene: es la central. Las barras de control absorben los neutrones que sobran, y el agua los frena para que acierten más.
El calor calienta agua, el vapor mueve una turbina y ahí ya es como cualquier otra central.
ej: $^{235}\mathrm{U}+n\rightarrow{}^{141}\mathrm{Ba}+{}^{92}\mathrm{Kr}+3n$. Cuenta protones y neutrones: 236 a cada lado.
## Para qué sirve
Junto a cada uso, su precio: residuos que duran miles de años, dosis que hay que vigilar y riesgo de accidentes. Los residuos se guardan aislados según su actividad.
ej: Si en un hueso queda la cuarta parte del carbono-14, han pasado dos periodos: unos 11 460 años.

# particulas
## Más y más pequeño
Si el átomo fuera un estadio, el núcleo sería un guisante en el centro del campo. Elemental quiere decir que, hasta donde se ha podido mirar, no tiene partes.
ej: Tamaños: átomo, $10^{-10}$ m; núcleo, $10^{-15}$ m, cien mil veces menor.
## Por dentro de un protón
En la desintegración beta un quark *d* se convierte en *u*: por eso un neutrón pasa a protón. Lo que los mantiene encerrados es la fuerza fuerte, que crece al intentar separarlos, como una goma.
ej: *uud*: $\frac23+\frac23-\frac13=1$. *udd*: $\frac23-\frac13-\frac13=0$.
## La familia completa
Hay seis quarks (*u, d, c, s, t, b*) y seis leptones (electrón, muon, tau y sus tres neutrinos). Los neutrinos casi no interactúan: miles de millones te atraviesan cada segundo.
Falta un tercer grupo, los bosones: casi todos transmiten las fuerzas, y el de Higgs da masa a otras partículas.
ej: El muon pesa unas 200 veces más que el electrón y dura dos millonésimas de segundo. Llueven del cielo sin parar.
## Hadrones: de tres o de dos
Todos los hadrones tienen carga entera, nunca con decimales. Los mesones viven poquísimo. De los bariones, solo el protón es estable por su cuenta; el neutrón suelto dura unos quince minutos.
ej: Pion positivo: *u* con anti-*d*. Carga, $\frac23+\frac13=+1$.

# interacciones
## Las cuatro fuerzas
Cada fuerza tiene su mensajero: gluones, la fuerte; fotón, la electromagnética; W y Z, la débil. El de la gravedad, el gravitón, no se ha detectado. La fuerte y la débil solo se notan a distancias del tamaño de un núcleo o menores.
ej: Un imán pequeño levanta un clip contra toda la gravedad de la Tierra: así de floja es la gravedad.
## Materia y antimateria
Dirac predijo el positrón en 1928 y se encontró cuatro años después. Se fabrica y se usa: en una tomografía PET, el paciente recibe una sustancia que emite positrones, y los fotones de la aniquilación dibujan la imagen.
ej: Electrón más positrón en reposo: dos fotones de 0,511 MeV cada uno, en sentidos opuestos.
## Cómo se buscan
En el CERN, bajo Suiza y Francia, el anillo mide 27 km. Más energía permite dos cosas: ver detalles más pequeños y crear partículas más pesadas, que duran un instante y se reconocen por los restos.
ej: El bosón de Higgs tiene una masa de unos 125 GeV/$c^2$, parecida a la de un átomo de xenón.
`);
