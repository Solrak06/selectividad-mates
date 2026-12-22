TEMARIO_DE('fisica', String.raw`
# campo-gravitatorio | Campo gravitatorio | Campo gravitatorio
idea: Una masa cambia el espacio a su alrededor: cualquier otra masa que pongas ahí nota una fuerza de atracción.
## Fuerza, campo y potencial
La fuerza entre dos masas siempre es atractiva y va en la recta que las une. El **campo** es la fuerza por unidad de masa y es un vector; el **potencial** es la energía por unidad de masa y es un número.
= Ley de gravitación: $F=G\dfrac{Mm}{r^2}$
= Intensidad de campo: $g=\dfrac{GM}{r^2}$
= Potencial: $V=-\dfrac{GM}{r}$
= Energía potencial: $E_p=-\dfrac{GMm}{r}$
La distancia $r$ se mide **desde el centro** del planeta: $r=R+h$. El signo menos dice que en el infinito la energía es cero y que hay que aportar energía para alejarse.
## Principio de superposición
Con varias masas, los campos se suman como vectores (componente a componente) y los potenciales como números.
1. Dibuja el vector campo de cada masa en el punto, apuntando hacia la masa.
2. Calcula cada módulo.
3. Descompón en $x$ e $y$ con el seno y el coseno.
4. Suma componentes y, si te lo piden, halla el módulo.
## Trabajo del campo
El campo gravitatorio es conservativo: el trabajo no depende del camino.
= Trabajo del campo: $W_{A\to B}=-\Delta E_p=m(V_A-V_B)$
ej: Un planeta tiene el doble de masa y el doble de radio que la Tierra. ¿Cuánto vale la gravedad en su superficie si en la Tierra es 9,8 m/s²? || $g'=\dfrac{G\cdot 2M}{(2R)^2}=\dfrac{2}{4}\dfrac{GM}{R^2}=\dfrac{g}{2}=4{,}9\ \text{m/s}^2$
! Usar la altura $h$ en lugar de $r=R+h$.
! Sumar los módulos de los campos sin descomponerlos: el campo es un vector.
> Suele caer el punto donde se anula el campo entre dos masas, o el campo y el potencial creados por masas en los vértices de un cuadrado o triángulo.
? ¿Qué unidades tiene la intensidad del campo gravitatorio? :: N/kg, que equivale a m/s².
? ¿Puede anularse el potencial gravitatorio entre dos masas? :: No. Es siempre negativo; solo vale cero en el infinito. El campo sí puede anularse.
? ¿Qué significa que un campo sea conservativo? :: Que el trabajo entre dos puntos no depende del camino y que en una trayectoria cerrada es cero.
guia: ¿A qué distancia de la Tierra se anula el campo entre la Tierra y la Luna? $d=3{,}84\cdot10^8$ m y $M_T=81\,M_L$.
paso: ¿Qué condición se cumple en ese punto? | $\dfrac{GM_T}{x^2}=\dfrac{GM_L}{(d-x)^2}$ => Los dos campos tiran en sentidos opuestos y con el mismo módulo. | $V_T=V_L$ => Se pide campo nulo, no potenciales iguales. | $\dfrac{GM_T}{x}=\dfrac{GM_L}{d-x}$ => Falta el cuadrado: eso sería el potencial.
paso: Con $M_T=81\,M_L$ y raíces cuadradas, queda… | $9(d-x)=x$ => $\sqrt{81}=9$: evitas la ecuación de segundo grado. | $81(d-x)=x$ => Has olvidado la raíz. | $9x=d-x$ => Al revés: está más lejos del astro grande.
paso: Resuelve. | $x=0{,}9\,d=3{,}46\cdot10^8$ m => Cerca de la Luna, como era de esperar. | $x=0{,}1\,d=3{,}84\cdot10^7$ m => Esa es la distancia a la Luna. | $x=0{,}5\,d$ => Solo si tuvieran la misma masa.
fin: A $3{,}46\cdot10^8$ m de la Tierra el campo es cero; el potencial, no.
clasifica: ¿Vector o número? | Vector: campo, fuerza, momento angular ; Número: potencial, energía potencial, trabajo
* Si te alejas de la Tierra, la energía potencial… | aumenta, porque se hace menos negativa => De $-10$ a $-5$ es subir. | disminuye, porque la fuerza es menor => La fuerza baja, pero la energía sube hacia cero. | no cambia => Solo es constante a la misma distancia del centro.
* ¿Qué se conserva siempre en un movimiento bajo una fuerza central? | El momento angular => La fuerza apunta al centro y no da momento: $\vec M=\vec r\times\vec F=0$. | La velocidad => Cambia en las órbitas elípticas. | La energía cinética => Se intercambia con la potencial.

# orbitas | Órbitas, satélites y leyes de Kepler | Campo gravitatorio
idea: En una órbita circular la gravedad es exactamente la fuerza centrípeta que hace falta para girar.
@ orbita
## Velocidad y periodo
Iguala la fuerza gravitatoria a la centrípeta y sale todo lo demás.
= Velocidad orbital: $\dfrac{GMm}{r^2}=\dfrac{mv^2}{r}\Rightarrow v=\sqrt{\dfrac{GM}{r}}$
= Tercera ley de Kepler: $T^2=\dfrac{4\pi^2}{GM}r^3$
Más lejos se gira **más despacio** y se tarda más. La masa del satélite no influye.
## Leyes de Kepler
1. Las órbitas son elipses con el Sol en un foco.
2. El radio vector barre áreas iguales en tiempos iguales: el momento angular se conserva, así que en el perihelio se va más rápido ($r_p v_p=r_a v_a$).
3. $T^2/r^3$ es constante para todo lo que gira alrededor del mismo astro.
## Energía de una órbita
= Energía mecánica en órbita: $E_m=-\dfrac{GMm}{2r}$
= Velocidad de escape: $v_e=\sqrt{\dfrac{2GM}{R}}$
Para cambiar de órbita, la energía que hay que aportar es la diferencia de energías mecánicas: $\Delta E=E_{final}-E_{inicial}$.
ej: ¿A qué altura orbita un satélite geoestacionario? ($M_T=5{,}97\cdot10^{24}$ kg, $R_T=6{,}37\cdot10^6$ m) || $T=86400$ s. $r=\sqrt[3]{\dfrac{GMT^2}{4\pi^2}}=\sqrt[3]{\dfrac{6{,}67\cdot10^{-11}\cdot5{,}97\cdot10^{24}\cdot86400^2}{4\pi^2}}\approx4{,}22\cdot10^7$ m, luego $h=r-R_T\approx3{,}59\cdot10^7$ m, unos 35 900 km.
! Poner el periodo en horas o días: siempre en segundos.
! Confundir la velocidad de escape con la orbital: la de escape es $\sqrt2$ veces mayor a la misma distancia.
> Pregunta fija: energía para lanzar un satélite desde la superficie hasta su órbita, o para pasar de una órbita a otra.
? ¿Qué le pasa al periodo si el radio de la órbita se multiplica por 4? :: Se multiplica por 8, porque $T\propto r^{3/2}$.
? ¿Por qué la energía mecánica de un satélite es negativa? :: Porque está ligado al planeta: haría falta aportarle energía para llevarlo al infinito.
? ¿Dónde es mayor la velocidad de un planeta, en el perihelio o en el afelio? :: En el perihelio, porque se conserva el momento angular.
guia: Un satélite de 500 kg gira a 600 km de altura. $M_T=5{,}97\cdot10^{24}$ kg, $R_T=6{,}37\cdot10^6$ m.
paso: ¿Cuál es el radio de la órbita? | $6{,}97\cdot10^6$ m => $r=R_T+h$, con $h=0{,}6\cdot10^6$ m. | $6\cdot10^5$ m => Eso es la altura, no la distancia al centro. | $6{,}37\cdot10^6$ m => Eso sería rozando el suelo.
paso: ¿Y la velocidad? | $v=\sqrt{GM/r}\approx7{,}56\cdot10^3$ m/s => Sale de igualar la gravedad a la fuerza centrípeta. | $v=\sqrt{2GM/r}\approx1{,}07\cdot10^4$ m/s => Esa es la de escape desde ahí. | $v=\sqrt{GMm/r}$ => La masa del satélite se va.
paso: ¿Cuánto tarda en dar una vuelta? | $T=\dfrac{2\pi r}{v}\approx5\,790$ s, unos 97 minutos => Longitud de la órbita entre velocidad. | 24 horas => Eso es el geoestacionario, mucho más arriba. | $T=\dfrac{r}{v}\approx920$ s => Falta el $2\pi$.
paso: ¿Energía mecánica? | $-\dfrac{GMm}{2r}\approx-1{,}43\cdot10^{10}$ J => Negativa: está ligado a la Tierra. | $+1{,}43\cdot10^{10}$ J => Con energía positiva se escaparía. | $-\dfrac{GMm}{r}$ => Es solo la potencial.
fin: 7,56 km/s, 97 minutos y energía negativa: un satélite ligado.
flujo: das energía al satélite > sube a una órbita mayor > allí la energía mecánica es mayor > pero la velocidad es menor
* Un satélite pasa a una órbita más alta. ¿Qué ocurre? | Va más despacio y su energía mecánica aumenta => La cinética baja, la potencial sube el doble. | Va más deprisa => $v=\sqrt{GM/r}$: a mayor $r$, menor $v$. | Su periodo disminuye => $T^2$ crece con $r^3$.
* ¿Dónde va más rápido un planeta en su elipse? | En el perihelio, el punto más cercano => $r_p v_p=r_a v_a$. | En el afelio => Es donde va más lento. | En todos igual => Solo en una circunferencia.

# cosmologia | Astrofísica y cosmología | Campo gravitatorio
idea: La misma gravedad que hace caer una manzana enciende las estrellas y frena, o no, la expansión del universo.
## La vida de una estrella
flujo: nube de gas > la gravedad la comprime > se calienta hasta fusionar hidrógeno > equilibrio entre gravedad y presión > se agota el hidrógeno > gigante roja > según la masa: enana blanca, estrella de neutrones o agujero negro
Un **agujero negro** es una masa tan concentrada que la velocidad de escape supera la de la luz. Su **radio de Schwarzschild**:
= Radio de Schwarzschild: $R_s=\dfrac{2GM}{c^2}$
Para el Sol son unos 3 km; para la Tierra, unos 9 mm.
## Un universo que se expande
Las galaxias se alejan, y más deprisa cuanto más lejos están: se ve en el **corrimiento al rojo** de su luz.
= Ley de Hubble: $v=H_0\,d$
| Prueba del Big Bang | Qué se observa |
| Expansión | Corrimiento al rojo de las galaxias |
| Fondo cósmico de microondas | Radiación a 2,7 K en todas direcciones |
| Abundancia de elementos | Un 75 % de hidrógeno y un 25 % de helio en masa |
Edad aproximada: **13 800 millones de años**. Las galaxias giran más rápido de lo que permite la masa visible: de ahí la **materia oscura**. Y la expansión se acelera: **energía oscura**.
parejas: ¿Qué prueba qué? | Corrimiento al rojo = las galaxias se alejan ; Radiación de fondo = el universo fue denso y caliente ; Curvas de rotación = hay materia que no vemos ; Supernovas lejanas = la expansión se acelera
* ¿Qué significa que una galaxia tenga corrimiento al rojo? | Que se aleja: sus ondas nos llegan estiradas => Parecido al efecto Doppler del sonido. | Que está muy caliente => El color por temperatura es otra cosa. | Que es muy vieja => Su edad no se lee en el corrimiento.
* Si comprimes una masa hasta su radio de Schwarzschild, la velocidad de escape es… | la de la luz => De $v_e=\sqrt{2GM/R}=c$ sale $R_s$. | cero => Nunca es cero. | infinita => Es $c$; por eso nada sale.
! Imaginar el Big Bang como una explosión en un lugar del espacio: se expande el propio espacio.
> Aparece como cuestión corta: calcular un radio de Schwarzschild o una velocidad de escape, o explicar una prueba del Big Bang.
? ¿Por qué no se hunde el Sol sobre sí mismo? :: Porque la presión que genera la fusión compensa la gravedad.
? ¿Qué es la materia oscura? :: Materia que no emite luz y que se deduce por su gravedad, por ejemplo en la rotación de las galaxias.

# campo-electrico | Campo eléctrico | Campo electromagnético
idea: Funciona como el gravitatorio, pero las cargas pueden atraerse o repelerse.
@ cargas
## Fuerza, campo y potencial
= Ley de Coulomb: $F=K\dfrac{|q_1q_2|}{r^2}$
= Campo de una carga: $E=K\dfrac{|q|}{r^2}$
= Potencial de una carga: $V=K\dfrac{q}{r}$
= Energía potencial: $E_p=K\dfrac{q_1q_2}{r}$
El campo **sale** de las cargas positivas y **entra** en las negativas. En el potencial y la energía sí se pone el signo de cada carga.
## Trabajo y movimiento
= Trabajo del campo: $W_{A\to B}=q(V_A-V_B)$
= Campo uniforme: $E=\dfrac{\Delta V}{d}$
Si solo actúa el campo, la energía se conserva: $\tfrac12mv^2=|q\,\Delta V|$ para una carga que parte del reposo.
Las cargas positivas van hacia potenciales menores y las negativas hacia potenciales mayores.
## Teorema de Gauss
= Flujo eléctrico: $\Phi=\oint\vec E\cdot d\vec S=\dfrac{Q_{int}}{\varepsilon_0}$
= Plano infinito cargado: $E=\dfrac{\sigma}{2\varepsilon_0}$
= Hilo infinito cargado: $E=\dfrac{\lambda}{2\pi\varepsilon_0r}$
Dentro de un conductor en equilibrio el campo es cero. Fuera de una esfera cargada, el campo es el de una carga puntual en su centro.
ej: Un electrón parte del reposo y se acelera con 200 V. ¿Qué velocidad alcanza? ($m=9{,}1\cdot10^{-31}$ kg, $e=1{,}6\cdot10^{-19}$ C) || $\tfrac12mv^2=e\Delta V\Rightarrow v=\sqrt{\dfrac{2\cdot1{,}6\cdot10^{-19}\cdot200}{9{,}1\cdot10^{-31}}}\approx8{,}4\cdot10^6$ m/s
! Poner el signo de la carga en el módulo del campo: el signo decide el sentido en el dibujo.
! Olvidar pasar los microculombios y nanoculombios a culombios.
> Combina casi siempre campo y potencial de dos o tres cargas con el trabajo para mover otra entre dos puntos.
? ¿Qué forma tienen las superficies equipotenciales de una carga puntual? :: Esferas concéntricas, perpendiculares a las líneas de campo.
? ¿Cuánto trabajo cuesta mover una carga por una superficie equipotencial? :: Cero, porque la diferencia de potencial es nula.
? ¿Dónde se anula el campo entre dos cargas iguales del mismo signo? :: En el punto medio.
## Flujo y teorema de Gauss
El **flujo** cuenta cuántas líneas de campo atraviesan una superficie. Si es cerrada, solo importa la carga de dentro.
= Teorema de Gauss: $\Phi=\oint\vec E\cdot d\vec S=\dfrac{q_{int}}{\varepsilon_0}$
Sirve con simetría: fuera de una esfera cargada, el campo es como si toda la carga estuviera en el centro; **dentro de un conductor** en equilibrio, es cero.
| | Gravitatorio | Eléctrico |
| Lo crea | La masa | La carga |
| Signo | Siempre atrae | Atrae o repele |
| Constante | $G$, universal | $K$, depende del medio |
| Conservativo | Sí | Sí |
guia: $q_1=+4\ \mu$C y $q_2=+1\ \mu$C están separadas 3 m. ¿Dónde se anula el campo y cuánto vale allí el potencial?
paso: ¿En qué zona puede anularse? | Entre las dos => Las dos repelen: solo ahí los campos se oponen. | Fuera, al lado de la mayor => Ahí los dos campos apuntan igual. | En ninguna => Con el mismo signo sí hay un punto.
paso: $\dfrac{4}{x^2}=\dfrac{1}{(3-x)^2}$. ¿Cuánto vale $x$? | 2 m desde $q_1$ => $2(3-x)=x$. Más cerca de la pequeña. | 1 m desde $q_1$ => Ahí manda la carga grande. | 1,5 m => Solo con cargas iguales.
paso: Potencial en ese punto ($K=9\cdot10^9$). | $V=9\cdot10^9\left(\dfrac{4\cdot10^{-6}}{2}+\dfrac{10^{-6}}{1}\right)=2{,}7\cdot10^4$ V => Se suman como números. | 0 V => El campo es cero; el potencial, no. | $9\cdot10^3$ V => Se han restado, y las dos cargas son positivas.
fin: A 2 m de $q_1$, con $E=0$ y $V=27\,000$ V.
* ¿Hacia dónde se mueve solo un electrón? | Hacia potenciales mayores => Es negativo: va contra el campo. | Hacia potenciales menores => Eso hace una carga positiva. | Por una línea equipotencial => Ahí el trabajo es cero: nada lo empuja en esa dirección.
? ¿Qué son las superficies equipotenciales? :: Las que tienen el mismo potencial; son perpendiculares a las líneas de campo y moverse por ellas no cuesta trabajo.

# campo-magnetico | Campo magnético | Campo electromagnético
idea: El campo magnético solo actúa sobre cargas en movimiento, y siempre empuja de lado.
## Fuerza sobre una carga
= Fuerza de Lorentz: $\vec F=q\,(\vec v\times\vec B)$
= Módulo: $F=|q|vB\,\text{sen}\,\alpha$
La fuerza es perpendicular a la velocidad: cambia la dirección, **no la rapidez**, y no hace trabajo. Si $\vec v\perp\vec B$, la carga describe una circunferencia.
= Radio de la trayectoria: $R=\dfrac{mv}{|q|B}$
= Periodo: $T=\dfrac{2\pi m}{|q|B}$
## Corrientes
= Hilo recto: $B=\dfrac{\mu_0I}{2\pi d}$
= Centro de una espira: $B=\dfrac{\mu_0I}{2R}$
= Interior de un solenoide: $B=\mu_0\dfrac{N}{L}I$
= Fuerza sobre un conductor: $F=ILB\,\text{sen}\,\alpha$
= Fuerza entre dos hilos paralelos: $\dfrac FL=\dfrac{\mu_0I_1I_2}{2\pi d}$
Dos corrientes paralelas en el **mismo sentido se atraen**; en sentidos opuestos se repelen.
## Regla de la mano derecha
Para un hilo, el pulgar va en el sentido de la corriente y los dedos dan el del campo. Para $\vec v\times\vec B$, gira los dedos de $\vec v$ a $\vec B$: el pulgar da la fuerza sobre una carga positiva. Para una negativa, al revés.
ej: Un protón entra a $2\cdot10^5$ m/s perpendicular a un campo de 0,1 T. ¿Qué radio describe? ($m=1{,}67\cdot10^{-27}$ kg) || $R=\dfrac{1{,}67\cdot10^{-27}\cdot2\cdot10^5}{1{,}6\cdot10^{-19}\cdot0{,}1}\approx2{,}1\cdot10^{-2}$ m, unos 2,1 cm.
! No invertir el sentido de la fuerza cuando la carga es un electrón.
! Decir que el campo magnético acelera la partícula hasta ir más rápido.
> Clásico: selector de velocidades. Si la carga no se desvía, $qE=qvB$ y por tanto $v=E/B$.
? ¿Por qué la fuerza magnética no hace trabajo? :: Porque siempre es perpendicular al desplazamiento.
? ¿Qué trayectoria sigue una carga que entra paralela al campo magnético? :: Una recta: la fuerza es cero porque $\text{sen}\,0=0$.
? ¿Cómo se define el amperio con dos hilos? :: Es la corriente que, en dos hilos paralelos separados 1 m, produce una fuerza de $2\cdot10^{-7}$ N por metro (definición histórica).
## Los campos que crea la corriente
| Conductor | Campo |
| Hilo recto | $B=\dfrac{\mu_0 I}{2\pi d}$ |
| Centro de una espira | $B=\dfrac{\mu_0 I}{2R}$ |
| Interior de un solenoide | $B=\dfrac{\mu_0 N I}{L}$ |
| Interior de un toro | $B=\dfrac{\mu_0 N I}{2\pi r}$ |
Las líneas del campo magnético son **cerradas**: no hay cargas magnéticas sueltas. Por eso no es conservativo.
guia: Un protón entra a $2\cdot10^6$ m/s perpendicular a un campo de 0,1 T. $m=1{,}67\cdot10^{-27}$ kg, $q=1{,}6\cdot10^{-19}$ C.
paso: ¿Qué trayectoria sigue? | Una circunferencia => La fuerza es siempre perpendicular a la velocidad: solo la gira. | Una parábola => Eso pasa en un campo eléctrico uniforme. | Una recta acelerada => La fuerza magnética no hace trabajo.
paso: ¿Qué ecuación da el radio? | $qvB=\dfrac{mv^2}{R}$ => Fuerza magnética = fuerza centrípeta. | $qE=ma$ => No hay campo eléctrico. | $qvB=mg$ => El peso es despreciable.
paso: Calcula $R$. | $R=\dfrac{mv}{qB}\approx0{,}21$ m => Más velocidad, más radio. | 21 m => Revisa las potencias de diez. | $R=\dfrac{qB}{mv}\approx4{,}8$ m => Está del revés.
paso: Si entrara el doble de rápido, el periodo… | no cambia => $T=\dfrac{2\pi m}{qB}$: no depende de $v$. Es la clave del ciclotrón. | se reduce a la mitad => Va el doble de rápido por una vuelta el doble de larga. | se duplica => Lo que se duplica es el radio.
fin: Circunferencia de 21 cm y periodo de $6{,}6\cdot10^{-7}$ s, sea cual sea la velocidad.
clasifica: Una carga en un campo… | Eléctrico: la fuerza no depende de la velocidad, puede cambiar la energía cinética ; Magnético: en reposo no siente nada, la fuerza es perpendicular a la velocidad
* Dos hilos paralelos con corrientes del mismo sentido… | se atraen => Es la base de la antigua definición del amperio. | se repelen => Eso es con sentidos contrarios. | no se afectan => Cada uno está en el campo del otro.

# induccion | Inducción electromagnética | Campo electromagnético
idea: Si cambia el flujo magnético que atraviesa un circuito, aparece una corriente que se opone a ese cambio.
## Flujo y ley de Faraday-Lenz
= Flujo magnético: $\Phi=NBS\cos\theta$
= Ley de Faraday-Lenz: $\varepsilon=-\dfrac{d\Phi}{dt}$
$\theta$ es el ángulo entre el campo y la **normal** a la espira. Hay corriente si cambia $B$, cambia $S$ o cambia $\theta$. El signo menos es la ley de Lenz: la corriente inducida intenta mantener el flujo como estaba.
## Casos típicos
= Varilla que se mueve: $\varepsilon=BLv$
= Generador de corriente alterna: $\varepsilon=NBS\omega\,\text{sen}(\omega t)$
= Transformador: $\dfrac{V_1}{V_2}=\dfrac{N_1}{N_2}=\dfrac{I_2}{I_1}$
Con la ley de Ohm, $I=\varepsilon/R$.
ej: Una bobina de 50 espiras y 20 cm² es perpendicular a un campo que pasa de 0,4 T a 0 en 0,1 s. ¿Qué fuerza electromotriz media se induce? || $\Delta\Phi=50\cdot(0-0{,}4)\cdot20\cdot10^{-4}=-0{,}04$ Wb. $\varepsilon=-\dfrac{\Delta\Phi}{\Delta t}=0{,}4$ V
! Medir el ángulo con el plano de la espira en lugar de con su normal.
! Olvidar multiplicar por el número de espiras.
> Te piden el sentido de la corriente y que lo justifiques: di si el flujo crece o decrece y hacia dónde debe ir el campo inducido.
? ¿Se induce corriente en una espira que se mueve dentro de un campo uniforme sin girar? :: No: el flujo no cambia.
? ¿En qué unidad se mide el flujo magnético? :: En webers (Wb), que son T·m².
? Si acercas el polo norte de un imán a una espira, ¿qué hace la corriente inducida? :: Crea un campo que se opone al acercamiento: la espira presenta también un polo norte.
## De la central al enchufe
flujo: una turbina gira una espira dentro de un campo > el flujo cambia sin parar > aparece corriente alterna (alternador) > un transformador sube la tensión > viaja con poca corriente y pocas pérdidas > otro la baja para tu casa
= Alternador: $\varepsilon=NBS\omega\,\operatorname{sen}(\omega t)$
= Transformador ideal: $\dfrac{V_1}{V_2}=\dfrac{N_1}{N_2}=\dfrac{I_2}{I_1}$
Un **motor** hace lo contrario: corriente dentro de un campo, y gira. Un transformador **no funciona con corriente continua**: sin variación de flujo no hay inducción.
guia: Una bobina de 200 espiras cuadradas de 10 cm de lado está perpendicular a un campo de 0,5 T que se anula en 0,1 s.
paso: ¿Qué flujo atraviesa cada espira al principio? | $\Phi=BS=0{,}5\cdot0{,}01=5\cdot10^{-3}$ Wb => El lado es 0,1 m: superficie 0,01 m². | $0{,}05$ Wb => Has multiplicado por el lado, no por la superficie. | 0 => Es cero si el campo es paralelo al plano de la espira.
paso: ¿Fuerza electromotriz? | $\varepsilon=N\dfrac{|\Delta\Phi|}{\Delta t}=200\cdot\dfrac{0{,}005}{0{,}1}=10$ V => No olvides el número de espiras. | 0,05 V => Falta multiplicar por 200. | 1 V => Revisa la división entre 0,1.
paso: ¿Qué sentido tiene la corriente? | El que crea un campo en el mismo sentido que el que desaparece => Lenz: se opone al cambio, así que intenta mantener el flujo. | El que crea un campo contrario => Sería así si el flujo aumentara. | No hay corriente => El flujo cambia: sí hay.
fin: 10 V, con una corriente que intenta sostener el campo que se va.
* ¿Cuándo hay fuerza electromotriz inducida? | Cuando cambia el flujo: el campo, la superficie o el ángulo => Lo que cuenta es la variación. | Siempre que hay campo magnético => Un imán quieto no induce nada. | Solo si se mueve el imán => También si se mueve o se deforma la espira.
? ¿Por qué se transporta la electricidad a alta tensión? :: Para la misma potencia hace falta menos corriente, y las pérdidas por calor dependen de $I^2$.

# mas | Movimiento armónico simple | Vibraciones y ondas
idea: Todo lo que oscila por una fuerza que tira hacia el centro, y más cuanto más se aparta, se mueve como un seno.
## Posición, velocidad y aceleración
= Posición: $x=A\,\operatorname{sen}(\omega t+\varphi_0)$
= Velocidad: $v=A\omega\cos(\omega t+\varphi_0)=\pm\omega\sqrt{A^2-x^2}$
= Aceleración: $a=-\omega^2x$
= Pulsación: $\omega=\dfrac{2\pi}{T}=2\pi f$
| Posición | Velocidad | Aceleración | Energía |
| Centro | Máxima, $A\omega$ | Cero | Toda cinética |
| Extremos | Cero | Máxima, $A\omega^2$ | Toda potencial |
## Muelle y péndulo
= Muelle: $\omega=\sqrt{\dfrac{k}{m}}$, $T=2\pi\sqrt{\dfrac{m}{k}}$
= Péndulo (ángulos pequeños): $T=2\pi\sqrt{\dfrac{L}{g}}$
= Energía: $E=\dfrac12kA^2=\dfrac12kx^2+\dfrac12mv^2$
El periodo no depende de la amplitud. El del péndulo tampoco de la masa: en la Luna iría más lento.
guia: Una masa de 0,2 kg oscila con amplitud 5 cm y frecuencia 2 Hz. En $t=0$ está en el extremo positivo.
paso: ¿Cuánto vale $\omega$? | $4\pi\approx12{,}6$ rad/s => $\omega=2\pi f$. | 2 rad/s => Eso es la frecuencia en hercios. | $\pi$ rad/s => $2\pi/T$ con $T=0{,}5$ s da $4\pi$.
paso: ¿Fase inicial, con la función seno? | $\pi/2$ => $\operatorname{sen}(\pi/2)=1$: empieza en $x=A$. | 0 => Empezaría en el centro. | $\pi$ => También en el centro, yendo hacia el otro lado.
paso: ¿Velocidad máxima? | $A\omega=0{,}05\cdot12{,}6\approx0{,}63$ m/s => En el centro. | $A\omega^2\approx7{,}9$ => Eso es la aceleración máxima, en m/s². | $0{,}05\cdot2=0{,}1$ m/s => Falta el $2\pi$.
paso: ¿Energía total? | $\dfrac12m\omega^2A^2\approx0{,}039$ J => $k=m\omega^2\approx31{,}6$ N/m. | 0,39 J => Un cero de más. | 0, porque en el extremo está parado => Toda es potencial, no cero.
fin: $x=0{,}05\,\operatorname{sen}(4\pi t+\pi/2)$ m, con 0,039 J que van y vienen entre muelle y movimiento.
clasifica: ¿Dónde es máxima? | En el centro: velocidad, energía cinética ; En los extremos: aceleración, fuerza, energía potencial
* Si duplicas la amplitud, la energía… | se multiplica por 4 => Depende de $A^2$. | se duplica => Sería así si dependiera de $A$. | no cambia => Lo que no cambia es el periodo.
! Usar grados en la calculadora: en $\operatorname{sen}(\omega t)$ siempre radianes.
! Sustituir $A$ en centímetros.
> Suele caer deducir la ecuación a partir de una gráfica o de las condiciones iniciales, y el reparto de energía.
? ¿En qué punto son iguales la energía cinética y la potencial? :: En $x=\pm A/\sqrt2$.
? ¿Qué condición define un MAS? :: Que la fuerza sea proporcional al desplazamiento y de sentido contrario: $F=-kx$.

# movimiento-ondulatorio | Ondas y movimiento armónico | Vibraciones y ondas
idea: Una onda transporta energía sin transportar materia: cada punto solo oscila.
@ onda
## Movimiento armónico simple
= Posición: $x(t)=A\,\text{sen}(\omega t+\varphi_0)$
= Velocidad máxima: $v_{max}=A\omega$
= Aceleración: $a=-\omega^2x$
= Muelle: $\omega=\sqrt{\dfrac km}$
= Energía mecánica: $E=\tfrac12kA^2$
## Ecuación de una onda armónica
= Onda armónica: $y(x,t)=A\,\text{sen}(\omega t\mp kx+\varphi_0)$
= Número de onda y pulsación: $k=\dfrac{2\pi}{\lambda},\quad\omega=\dfrac{2\pi}{T}=2\pi f$
= Velocidad de propagación: $v=\lambda f=\dfrac{\omega}{k}$
Con signos **opuestos** entre $\omega t$ y $kx$ la onda va hacia la derecha (+x); con el mismo signo, hacia la izquierda.
## Dos velocidades distintas
La de **propagación** ($v=\lambda f$) es constante y depende del medio. La de **vibración** de un punto se obtiene derivando $y$ respecto de $t$ y su máximo es $A\omega$.
ej: Una onda es $y=0{,}05\,\text{sen}(20\pi t-4\pi x)$ en unidades del SI. Halla la amplitud, la frecuencia, la longitud de onda y la velocidad. || $A=0{,}05$ m; $f=\dfrac{20\pi}{2\pi}=10$ Hz; $\lambda=\dfrac{2\pi}{4\pi}=0{,}5$ m; $v=\lambda f=5$ m/s hacia +x.
! Confundir la velocidad de propagación con la de vibración.
! Dejar la calculadora en grados: las fases van en radianes.
> Te darán la gráfica o la ecuación y habrá que sacar todo lo demás, incluida la diferencia de fase entre dos puntos: $\Delta\varphi=k\,\Delta x$.
? ¿Qué distancia separa dos puntos consecutivos en fase? :: Una longitud de onda.
? ¿Qué diferencia una onda transversal de una longitudinal? :: En la transversal se vibra perpendicular a la propagación (luz, cuerda); en la longitudinal, en la misma dirección (sonido).
? ¿Qué magnitud no cambia cuando una onda pasa a otro medio? :: La frecuencia.
guia: Una onda viaja por una cuerda: $y=0{,}02\,\operatorname{sen}(4\pi t-2\pi x)$, en unidades del SI.
paso: ¿Hacia dónde va? | Hacia la derecha => Signos opuestos en $t$ y $x$. | Hacia la izquierda => Sería con el mismo signo. | No avanza => Una estacionaria sería un producto.
paso: ¿Longitud de onda? | 1 m => $k=2\pi/\lambda=2\pi$. | $2\pi$ m => Eso es el número de onda, en rad/m. | 2 m => Eso sale si $k=\pi$.
paso: ¿Velocidad de propagación? | $v=\dfrac{\omega}{k}=2$ m/s => También $\lambda f=1\cdot2$. | $0{,}02\cdot4\pi=0{,}25$ m/s => Es la velocidad máxima de un punto de la cuerda. | 8 m/s => $\omega/k=4\pi/2\pi$.
paso: ¿Qué distancia separa dos puntos en oposición de fase? | $\lambda/2=0{,}5$ m => La mitad de un ciclo. | 1 m => Esos están en fase. | 0,25 m => Ahí el desfase es $\pi/2$.
fin: Onda de 1 m y 2 Hz que va a 2 m/s, mientras cada punto sube y baja como mucho a 0,25 m/s.
clasifica: Tipos de onda | Mecánicas: sonido, cuerda, sismo ; Electromagnéticas: luz, radio, rayos X
* ¿Qué transporta una onda? | Energía, pero no materia => El corcho sube y baja, no llega a la orilla. | Materia y energía => Las partículas solo oscilan. | Materia => Es justo lo que no transporta.
* Una onda pasa del aire al agua. ¿Qué no cambia? | La frecuencia => La fija el foco emisor. | La velocidad => Depende del medio. | La longitud de onda => Cambia con la velocidad.

# sonido | Sonido y fenómenos ondulatorios | Vibraciones y ondas
idea: El oído responde a multiplicaciones, no a sumas: por eso la escala de decibelios es logarítmica.
## Intensidad y nivel sonoro
= Intensidad de un foco puntual: $I=\dfrac{P}{4\pi r^2}$
= Nivel de intensidad: $\beta=10\log\dfrac{I}{I_0}$ con $I_0=10^{-12}\ \text{W/m}^2$
Doblar la potencia suma unos 3 dB; multiplicarla por 10 suma 10 dB. Las **intensidades se suman**, los decibelios no.
## Fenómenos
- **Reflexión y refracción**: la onda rebota o cambia de medio y de dirección.
- **Difracción**: rodea obstáculos o rendijas de tamaño parecido a $\lambda$.
- **Interferencia**: dos ondas se suman. Constructiva si $\Delta r=n\lambda$; destructiva si $\Delta r=(2n+1)\lambda/2$.
- **Efecto Doppler**: si el foco se acerca, el sonido se oye más agudo; si se aleja, más grave.
= Ondas estacionarias en cuerda fija por los dos extremos: $\lambda_n=\dfrac{2L}{n}$
ej: A 2 m de un altavoz se miden 80 dB. ¿Cuántos se miden a 20 m? || La distancia se multiplica por 10, así que la intensidad se divide entre 100. $\Delta\beta=10\log\dfrac1{100}=-20$ dB, luego quedan 60 dB.
! Sumar decibelios: 60 dB más 60 dB son unos 63 dB, no 120.
! Usar logaritmo neperiano en lugar de decimal.
> Aparece mucho: dos focos iguales sonando a la vez, o a qué distancia deja de oírse un sonido.
? ¿Qué intensidad corresponde a 0 dB? :: $10^{-12}$ W/m², el umbral de audición.
? ¿Qué determina el tono de un sonido? :: La frecuencia. La intensidad depende de la amplitud y el timbre, de la forma de la onda.
## Si se mueve quien suena: efecto Doppler
Al acercarse, las ondas se amontonan y el tono sube; al alejarse, baja.
= Efecto Doppler: $f'=f\,\dfrac{v\pm v_{obs}}{v\mp v_{foco}}$
Arriba, los signos de cuando se acercan. Aplicaciones: radar de tráfico, ecografía, velocidad de las galaxias.
guia: Una ambulancia emite 680 Hz y se acerca a 25 m/s ($v=340$ m/s).
paso: ¿Qué frecuencia oyes? | $680\cdot\dfrac{340}{340-25}\approx734$ Hz => Más aguda, porque se acerca. | $680\cdot\dfrac{340}{340+25}\approx633$ Hz => Esa es cuando se aleja. | 680 Hz => Es la que oye quien conduce.
paso: ¿Y si dejas de estar a 10 m y pasas a 20 m de un altavoz de 70 dB? | 64 dB => La intensidad se divide entre 4: $10\log4\approx6$ dB menos. | 35 dB => Los decibelios no se dividen: son logaritmos. | 17,5 dB => Tampoco: hay que restar.
fin: El tono depende del movimiento; el nivel, de la distancia.
| Cualidad | Depende de |
| Intensidad (fuerte o flojo) | Amplitud |
| Tono (agudo o grave) | Frecuencia |
| Timbre (qué instrumento) | Forma de la onda, armónicos |
* Dos altavoces iguales de 60 dB juntos dan… | 63 dB => Doble intensidad son 3 dB más. | 120 dB => Los decibelios no se suman. | 60 dB => Se nota, aunque poco.
? ¿Qué es la resonancia? :: Que un sistema oscile con mucha amplitud cuando le llega su frecuencia propia, como un columpio empujado a ritmo.

# optica-fisica | Luz, reflexión y refracción | Óptica
idea: La luz se dobla al cambiar de medio porque cambia su velocidad.
## Naturaleza de la luz
Es una onda electromagnética transversal: los campos eléctrico y magnético vibran perpendiculares entre sí y a la propagación. En el vacío va a $c=3\cdot10^8$ m/s. En orden de frecuencia creciente: radio, microondas, infrarrojo, visible, ultravioleta, rayos X y gamma.
= Índice de refracción: $n=\dfrac cv$
= Ley de Snell: $n_1\,\text{sen}\,i=n_2\,\text{sen}\,r$
= Longitud de onda en un medio: $\lambda=\dfrac{\lambda_0}{n}$
Al entrar en un medio de mayor índice, el rayo se **acerca a la normal**.
## Reflexión total
Solo ocurre al pasar de un medio de mayor índice a otro de menor índice, con ángulos mayores que el límite. Es lo que hace funcionar la fibra óptica.
= Ángulo límite: $\text{sen}\,L=\dfrac{n_2}{n_1}$
ej: ¿Cuál es el ángulo límite entre el agua (n = 1,33) y el aire? || $\text{sen}\,L=\dfrac1{1{,}33}=0{,}752\Rightarrow L\approx48{,}8^\circ$
! Medir los ángulos desde la superficie: se miden desde la normal.
! Aplicar la reflexión total de aire a agua, donde es imposible.
> Lámina de caras paralelas y prisma: haz el dibujo grande y aplica Snell en cada cara. En la lámina, el rayo sale paralelo al que entró.
? ¿Qué cambia y qué no cuando la luz pasa del aire al vidrio? :: Cambian la velocidad y la longitud de onda; la frecuencia (y el color) no.
? ¿Por qué un prisma separa los colores? :: Porque el índice depende de la frecuencia: el violeta se desvía más que el rojo. Se llama dispersión.
## ¿Onda o partícula? Tres siglos de debate
flujo: Newton: corpúsculos > Huygens: ondas > Young ve interferencias (1801) > Maxwell: es una onda electromagnética (1865) > Einstein: también llega en fotones (1905) > hoy: doble naturaleza
Todas las ondas electromagnéticas van a $c=3\cdot10^8$ m/s en el vacío.
orden: De menor a mayor frecuencia | Radio > Microondas > Infrarrojo > Visible > Ultravioleta > Rayos X > Rayos gamma
guia: Un rayo pasa del aire a un vidrio de $n=1{,}5$ con un ángulo de 30°.
paso: ¿Con qué ángulo se refracta? | 19,5° => $\operatorname{sen} r=\dfrac{\operatorname{sen}30°}{1{,}5}=0{,}333$. | 48,6° => Has multiplicado: eso es de vidrio a aire. | 20° exactos => El ángulo no se divide entre $n$; el seno, sí.
paso: ¿Velocidad de la luz en el vidrio? | $2\cdot10^8$ m/s => $v=c/n$. | $4{,}5\cdot10^8$ m/s => Nada supera $c$. | $3\cdot10^8$ m/s => Solo en el vacío.
paso: ¿Desde qué ángulo hay reflexión total al salir al aire? | 41,8° => $\operatorname{sen} L=1/1{,}5$. | Desde ninguno => Al pasar a menor índice sí puede haberla. | 90° => Ese es el ángulo refractado en el límite.
fin: 19,5° dentro, y a partir de 41,8° la luz ya no sale: así funciona la fibra óptica.
* ¿Por qué un prisma separa los colores? | Porque el índice depende de la longitud de onda => El violeta se desvía más que el rojo: dispersión. | Porque el vidrio tiene color => Es transparente. | Porque refleja unos colores => Los refracta todos, con ángulos distintos.

# optica-geometrica | Lentes y espejos | Óptica
idea: Con dos rayos bien trazados sabes dónde está la imagen y cómo es.
@ lente
## Lentes delgadas
= Ecuación de la lente: $\dfrac1{s'}-\dfrac1s=\dfrac1{f'}$
= Aumento lateral: $\beta=\dfrac{y'}{y}=\dfrac{s'}{s}$
= Potencia: $P=\dfrac1{f'}$ en dioptrías, con $f'$ en metros
Normas DIN: la luz viaja hacia la derecha y las distancias a la izquierda son negativas, así que $s<0$. Convergente: $f'>0$. Divergente: $f'<0$.
## Trazado de rayos
1. El rayo paralelo al eje sale pasando por el foco imagen.
2. El rayo que pasa por el centro no se desvía.
3. El rayo que pasa por el foco objeto sale paralelo al eje.
## Cómo es la imagen
| Situación | Imagen |
| Convergente, objeto más allá del foco | Real e invertida |
| Convergente, objeto entre el foco y la lente | Virtual, derecha y mayor (lupa) |
| Divergente, siempre | Virtual, derecha y menor |
## Espejos y ojo
= Espejo esférico: $\dfrac1{s'}+\dfrac1s=\dfrac1f,\quad f=\dfrac R2$
- **Miopía**: el ojo enfoca delante de la retina. Se corrige con lentes divergentes.
- **Hipermetropía**: enfoca detrás. Se corrige con convergentes.
ej: Un objeto está a 30 cm de una lente convergente de 20 cm de focal. ¿Dónde se forma la imagen? || $\dfrac1{s'}=\dfrac1{20}+\dfrac1{-30}=\dfrac1{60}\Rightarrow s'=60$ cm. $\beta=\dfrac{60}{-30}=-2$: real, invertida y del doble de tamaño.
! Poner $s$ positiva en las normas DIN.
! Calcular la potencia con la focal en centímetros.
> Siempre piden cálculo **y** dibujo. Si no coinciden, revisa los signos.
? ¿Qué significa un aumento de −0,5? :: Imagen invertida y de la mitad de tamaño.
? ¿Cuándo forma una lente convergente una imagen virtual? :: Cuando el objeto está entre el foco y la lente.
guia: Un objeto está a 15 cm de una lente convergente de 10 cm de focal. Norma DIN.
paso: ¿Qué signo lleva la posición del objeto? | $s=-15$ cm => A la izquierda de la lente, negativo. | $s=+15$ cm => En DIN lo de la izquierda es negativo. | Da igual => Cambia el resultado entero.
paso: $\dfrac{1}{s'}-\dfrac{1}{s}=\dfrac{1}{f'}$. ¿Dónde está la imagen? | $s'=30$ cm => $\dfrac1{10}-\dfrac1{15}=\dfrac1{30}$. | $s'=6$ cm => Has sumado: vigila el signo de $s$. | $s'=-30$ cm => Sería virtual, con el objeto dentro de la focal.
paso: ¿Aumento y tipo de imagen? | $A=s'/s=-2$: real, invertida y el doble de grande => El signo menos quiere decir invertida. | $A=2$: derecha => El cociente es negativo. | $A=-0{,}5$ => Está del revés.
fin: Imagen real a 30 cm, invertida y doble: así trabaja un proyector.
| Defecto | Qué pasa | Lente |
| Miopía | Enfoca antes de la retina | Divergente |
| Hipermetropía | Enfoca detrás | Convergente |
| Astigmatismo | Córnea desigual | Cilíndrica |
| Presbicia | El cristalino pierde flexibilidad | Convergente para cerca |
clasifica: ¿Qué imagen da? | Siempre virtual, derecha y menor: lente divergente, espejo convexo ; Depende de la posición: lente convergente, espejo cóncavo
* ¿Cuándo una lente convergente hace de lupa? | Con el objeto entre la lente y el foco => Imagen virtual, derecha y mayor. | Con el objeto muy lejos => La imagen es real y pequeña. | Con el objeto justo en el foco => Los rayos salen paralelos: imagen en el infinito.

# fisica-moderna | Física cuántica | Física del siglo XX
idea: La energía de la luz va en paquetes, y las partículas también se comportan como ondas.
@ fotoelectrico
## Efecto fotoeléctrico
La luz arranca electrones de un metal solo si su frecuencia supera la **frecuencia umbral**. Más intensidad arranca más electrones, pero no más rápidos.
= Energía del fotón: $E=hf=\dfrac{hc}{\lambda}$
= Ecuación de Einstein: $hf=W_0+E_{c,max}$
= Trabajo de extracción: $W_0=hf_0$
= Potencial de frenado: $E_{c,max}=eV_f$
## Dualidad onda-corpúsculo
= Longitud de onda de De Broglie: $\lambda=\dfrac{h}{mv}$
= Principio de indeterminación: $\Delta x\,\Delta p\ge\dfrac{h}{4\pi}$
## Relatividad especial
Las leyes físicas son iguales en todos los sistemas inerciales y la velocidad de la luz es la misma para todos.
= Factor de Lorentz: $\gamma=\dfrac1{\sqrt{1-v^2/c^2}}$
= Dilatación del tiempo: $\Delta t=\gamma\,\Delta t_0$
= Contracción de longitudes: $L=\dfrac{L_0}{\gamma}$
= Energía en reposo: $E_0=mc^2$
ej: Un metal tiene un trabajo de extracción de 2 eV y se ilumina con luz de 400 nm. ¿Se emiten electrones? ¿Con qué energía? || $E=\dfrac{6{,}63\cdot10^{-34}\cdot3\cdot10^8}{400\cdot10^{-9}}=4{,}97\cdot10^{-19}$ J $=3{,}11$ eV. Como supera los 2 eV, sí: $E_c=3{,}11-2=1{,}11$ eV.
! Mezclar electronvoltios y julios en la misma ecuación.
! Decir que con más intensidad los electrones salen más rápidos.
> Una gráfica de energía cinética frente a frecuencia: la pendiente es $h$ y el corte con el eje de frecuencias es $f_0$.
? ¿Por qué el efecto fotoeléctrico contradice la teoría ondulatoria? :: Porque existe una frecuencia umbral y la emisión es instantánea, algo que una onda continua no explica.
? ¿Por qué no vemos el comportamiento ondulatorio de una pelota? :: Porque su masa es tan grande que su longitud de onda de De Broglie es despreciable.
## La luz arranca electrones
flujo: llega un fotón > un electrón absorbe toda su energía > gasta una parte en salir (trabajo de extracción) > lo que sobra es energía cinética
guia: Luz de 400 nm ilumina sodio, con trabajo de extracción 2,3 eV. ($hc=1240$ eV·nm)
paso: ¿Energía de cada fotón? | 3,1 eV => $1240/400$. | 0,32 eV => Es la división al revés. | 1240 eV => Falta dividir entre la longitud de onda.
paso: ¿Energía cinética máxima? | 0,8 eV => $3{,}1-2{,}3$. | 5,4 eV => Se resta, no se suma. | 3,1 eV => Una parte se gasta en salir.
paso: ¿Longitud de onda umbral? | 539 nm => $1240/2{,}3$: por encima no hay efecto. | 1550 nm => Es la que corresponde a 0,8 eV. | 400 nm => Esa es la que usamos.
paso: Si doblas la **intensidad**, ¿qué pasa? | Salen el doble de electrones, con la misma energía => Más fotones iguales. | Salen con el doble de energía => Eso depende de la frecuencia. | No pasa nada => Cambia la corriente.
fin: 0,8 eV por electrón, sea cual sea la intensidad: la prueba de que la luz llega a paquetes.
## Tres ideas raras
= Longitud de onda de De Broglie: $\lambda=\dfrac{h}{mv}$
= Principio de incertidumbre: $\Delta x\,\Delta p\ge\dfrac{h}{4\pi}$
La **materia también es onda**: los electrones hacen interferencias, y de ahí el microscopio electrónico. No se puede conocer a la vez posición y velocidad exactas, y no es por tener malos aparatos. Lo que calculamos son **probabilidades**.
* ¿Por qué no notamos la onda de una pelota? | Porque su masa es enorme y la longitud de onda sale ridícula => Del orden de $10^{-34}$ m. | Porque las pelotas no cumplen la cuántica => La cumplen, sin efectos visibles. | Porque va despacio => A menor velocidad, mayor longitud; sigue siendo minúscula.
La incertidumbre también une energía y tiempo: cuanto menos dura un estado, peor definida está su energía.
= Incertidumbre energía-tiempo: $\Delta E\,\Delta t\ge\dfrac{h}{4\pi}$

# relatividad | Relatividad especial | Física del siglo XX
idea: La luz va igual de rápido para todo el mundo, y para que eso cuadre el tiempo y el espacio tienen que ceder.
## Dos postulados
1. Las leyes de la física son las mismas en todos los sistemas inerciales.
2. La luz en el vacío va a $c$ para cualquier observador, se mueva quien se mueva.
flujo: Michelson y Morley buscan el éter y no lo encuentran (1887) > Einstein acepta que $c$ es constante (1905) > el tiempo deja de ser absoluto > masa y energía son lo mismo
= Factor de Lorentz: $\gamma=\dfrac{1}{\sqrt{1-v^2/c^2}}$
= Dilatación del tiempo: $\Delta t=\gamma\,\Delta t_0$
= Contracción de longitud: $L=\dfrac{L_0}{\gamma}$
= Energía en reposo y total: $E_0=mc^2$, $E=\gamma mc^2$
= Energía cinética relativista: $E_c=(\gamma-1)mc^2$
El **tiempo propio** lo mide quien va con el suceso; la **longitud propia**, quien está quieto respecto al objeto.
guia: Un muon vive 2,2 µs en reposo y viaja a $0{,}8c$.
paso: ¿Cuánto vale $\gamma$? | 1,67 => $\dfrac1{\sqrt{1-0{,}64}}=\dfrac1{0{,}6}$. | 0,6 => Es la inversa: $\gamma$ siempre es 1 o más. | 1,25 => $1/0{,}8$: falta la raíz.
paso: ¿Cuánto vive visto desde la Tierra? | 3,67 µs => El reloj que se mueve va más lento. | 1,32 µs => Has dividido entre $\gamma$. | 2,2 µs => Eso lo mide el propio muon.
paso: ¿Qué distancia recorre para nosotros? | $0{,}8\cdot3\cdot10^8\cdot3{,}67\cdot10^{-6}\approx880$ m => Por eso llegan más muones al suelo de los esperados. | 528 m => Es la que se obtiene con el tiempo propio. | 1100 m => Has usado $c$ en vez de $0{,}8c$.
fin: 3,67 µs y 880 m: la prueba diaria de la relatividad cae del cielo.
clasifica: ¿Cambia con el observador? | Cambia: tiempo entre dos sucesos, longitud, simultaneidad ; No cambia: velocidad de la luz, leyes de la física
* Una nave de 100 m pasa a $0{,}8c$. ¿Cuánto mide para ti? | 60 m => $100/1{,}67$: se acorta en la dirección del movimiento. | 167 m => Se contrae, no se alarga. | 100 m => Eso mide quien va dentro.
* ¿Por qué nada con masa llega a $c$? | Porque haría falta energía infinita => $\gamma$ crece sin límite. | Porque no hay motores buenos => No es un problema técnico. | Porque el aire frena => En el vacío tampoco.
! Aplicar $E_c=\frac12mv^2$ a velocidades cercanas a $c$.
! Confundir quién mide el tiempo propio.
> Cae como cuestión con $\gamma$ o con masa y energía: aceleradores, muones, gemelos.
? ¿Qué energía en reposo tiene un electrón? :: 0,511 MeV.
? ¿Qué dice la paradoja de los gemelos? :: Que quien viaja y vuelve envejece menos: es quien cambia de sistema de referencia al dar la vuelta.

# fisica-nuclear | Física nuclear | Física del siglo XX
idea: Un núcleo pesa menos que sus piezas por separado: esa masa que falta es la energía que lo mantiene unido.
@ desintegracion
## Energía de enlace
= Defecto de masa: $\Delta m=Zm_p+(A-Z)m_n-M$
= Energía de enlace: $E=\Delta m\,c^2$
La energía de enlace **por nucleón** mide la estabilidad y es máxima cerca del hierro. Por eso se obtiene energía fusionando núcleos ligeros o fisionando pesados.
## Desintegración radiactiva
= Ley de desintegración: $N=N_0e^{-\lambda t}$
= Periodo de semidesintegración: $T_{1/2}=\dfrac{\ln2}{\lambda}$
= Actividad: $A=\lambda N$ en becquerelios (Bq)
| Radiación | Qué es | Cambio en el núcleo |
| Alfa | Núcleo de helio | Z baja 2, A baja 4 |
| Beta − | Electrón y antineutrino | Z sube 1, A igual |
| Beta + | Positrón y neutrino | Z baja 1, A igual |
| Gamma | Fotón | Ninguno |
Penetran más en este orden: alfa, beta, gamma. Ionizan más justo al revés.
## Partículas e interacciones
Las cuatro interacciones son la fuerte (la más intensa), la electromagnética, la débil y la gravitatoria. Los protones y neutrones están hechos de quarks; el electrón y el neutrino son leptones.
ej: Una muestra tiene un periodo de semidesintegración de 8 días. ¿Qué fracción queda a los 24 días? || Han pasado 3 periodos: $\left(\tfrac12\right)^3=\tfrac18$, el 12,5 %.
! Confundir la vida media $\tau=1/\lambda$ con el periodo de semidesintegración.
! Usar unidades de tiempo distintas en $\lambda$ y en $t$.
> Datación con carbono-14: despeja $t=\dfrac{1}{\lambda}\ln\dfrac{N_0}{N}$.
? ¿Qué se conserva en una reacción nuclear? :: El número másico A, la carga Z, la energía total (incluida la masa) y el momento lineal.
? ¿Qué fuerza mantiene unido el núcleo? :: La interacción nuclear fuerte, de muy corto alcance.
? ¿Qué partícula se emite además del electrón en la desintegración beta menos? :: Un antineutrino electrónico.
guia: El yodo-131 tiene un periodo de semidesintegración de 8 días. Hay 80 mg.
paso: ¿Cuánto queda a los 24 días? | 10 mg => Tres periodos: 80, 40, 20, 10. | 26,7 mg => No se divide entre 3. | 0 mg => Nunca llega a cero del todo.
paso: ¿Cuánto vale la constante $\lambda$? | $\dfrac{\ln2}{8}\approx0{,}087$ día⁻¹ => $T_{1/2}=\ln2/\lambda$. | $8\ln2$ => Es dividir. | $1/8=0{,}125$ día⁻¹ => Eso sería con la vida media, no con el periodo.
paso: ¿Y la **vida media**? | $\tau=1/\lambda\approx11{,}5$ días => Es mayor que el periodo de semidesintegración. | 4 días => No es la mitad del periodo. | 8 días => Ese es $T_{1/2}$.
fin: 10 mg a los 24 días. Con $N=N_0e^{-\lambda t}$ sale lo mismo.
| Emisión | Qué sale | Cambio | La frena |
| Alfa | Núcleo de helio | $Z-2$, $A-4$ | Un papel |
| Beta − | Electrón (y antineutrino) | $Z+1$, $A$ igual | Aluminio |
| Gamma | Fotón | Nada | Plomo |
clasifica: Fisión o fusión | Fisión: centrales nucleares, uranio-235, residuos de larga duración ; Fusión: el Sol, hidrógeno, millones de grados
* ¿Por qué un núcleo pesa menos que sus piezas sueltas? | Porque parte de la masa se convirtió en energía de enlace => $E=\Delta m\,c^2$. | Porque pierde electrones => El defecto de masa es del núcleo. | Porque la balanza falla => Se mide con enorme precisión.
* ¿Qué núcleo es más estable? | El de mayor energía de enlace **por nucleón** => El máximo está cerca del hierro-56. | El de mayor energía de enlace total => El uranio tiene más total y es inestable. | El más pesado => Suelen ser inestables.
Aplicaciones: **radioterapia** y diagnóstico (PET, yodo-131), datación con **carbono-14**, esterilización de material médico y producción de energía eléctrica.

# particulas | Partículas e interacciones | Física del siglo XX
idea: Con seis quarks, seis leptones y cuatro fuerzas se construye todo lo que ves; y lo que no ves, todavía no.
## El modelo estándar
| Familia | Quarks | Leptones |
| 1.ª | arriba (u), abajo (d) | electrón, neutrino electrónico |
| 2.ª | encanto (c), extraño (s) | muon, neutrino muónico |
| 3.ª | cima (t), fondo (b) | tau, neutrino tauónico |
Los quarks tienen carga $+\frac23$ o $-\frac13$ y no aparecen sueltos: forman **hadrones**. Tres quarks son un **barión** (protón uud, neutrón udd); quark y antiquark, un **mesón**.
## Las cuatro interacciones
| Interacción | Actúa sobre | Alcance | La lleva |
| Fuerte | Quarks | $10^{-15}$ m | Gluones |
| Electromagnética | Cargas | Infinito | Fotón |
| Débil | Quarks y leptones; desintegración beta | $10^{-18}$ m | $W^+$, $W^-$, $Z^0$ |
| Gravitatoria | Masas | Infinito | Gravitón (no detectado) |
El **bosón de Higgs**, detectado en el **CERN** en 2012, explica por qué las partículas elementales tienen masa.
orden: De más intensa a menos | Fuerte > Electromagnética > Débil > Gravitatoria
parejas: Composición | Protón = uud ; Neutrón = udd ; Mesón = quark y antiquark ; Fotón = sin quarks: es un bosón
* Comprueba la carga del protón (uud). | $\frac23+\frac23-\frac13=+1$ => Y la del neutrón: $\frac23-\frac13-\frac13=0$. | $\frac23+\frac23+\frac13=\frac53$ => El quark d tiene carga negativa. | $3\cdot\frac13=1$ => El quark u aporta $\frac23$.
* ¿Qué interacción es responsable de la desintegración beta? | La débil => Cambia un quark d en uno u. | La fuerte => Mantiene unido el núcleo. | La gravitatoria => Es despreciable entre partículas.
! Decir que el electrón está hecho de quarks: es elemental.
> Cae como cuestión corta: clasificar partículas, comprobar cargas o nombrar interacciones.
? ¿Qué es la antimateria? :: Partículas con la misma masa y carga opuesta. Al juntarse con su pareja se aniquilan y producen fotones.
? ¿Qué confirma el bosón de Higgs? :: La existencia del campo que da masa a las partículas elementales.
## Cómo se buscan
Un **acelerador** lanza partículas cargadas casi a la velocidad de la luz y las hace chocar. Los campos eléctricos las aceleran; los magnéticos las curvan. La energía del choque se convierte en partículas nuevas: $E=mc^2$ al revés.
`);
