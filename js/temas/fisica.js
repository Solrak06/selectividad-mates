TEMARIO_DE('fisica', String.raw`
# campo-gravitatorio | La atracción entre masas | Campo gravitatorio
idea: Todo lo que tiene masa tira de lo demás. Con el doble de distancia, cuatro veces menos.
## Dos masas se atraen
% dib 100 50 | bola A 16 22 8 azul $M$ & bola b 50 22 4 naranja $m$ | f1=flecha 25 22 34 22 rojo & f2=flecha 45 22 36 22 rojo & f3=t 35 13 $\vec F$, igual en las dos | r1=cota 16 38 50 38 tinta $r$ | quita f1 f2 f3 r1 & mueve b 84 22 & r2=cota 16 38 84 38 tinta $2r$ & flecha 79 22 75.5 22 rojo & flecha 25 22 28.5 22 rojo :: Al doble de distancia, la cuarta parte de fuerza
- Dos masas siempre se **atraen**, en la recta que une sus centros. ^0
- Las dos fuerzas son iguales y contrarias, aunque una masa sea enorme. ^1
- $r$ se mide de **centro a centro**. ^2
- Si la distancia se duplica, la fuerza se divide entre **cuatro**: va con $r^2$. ^3
= Ley de gravitación: $F=G\dfrac{Mm}{r^2}$
## Desde el centro, no desde el suelo
% dib 100 56 | bola T 24 24 16 azul & ico s 80 24 5 ambar satellite :: ¿A qué distancia está el satélite? | +cota 24 24 40 24 papel $R$ | cota 40 24 75 24 rojo $h$ | punt 24 24 24 50 gris & punt 80 30 80 50 gris & cota 24 50 80 50 tinta $r=R+h$ :: La que va en las fórmulas
- $R$ es el radio del planeta: del centro al suelo. ^1
- $h$ es la altura: del suelo al satélite. ^2
- En las fórmulas entra $r=R+h$, desde el centro. ^3
pre: Un satélite vuela a una altura igual al radio del planeta. ¿Qué distancia pones en la fórmula? | $2R$ => Del centro al suelo, $R$, y otro tanto de altura. | $R$ => Esa es la distancia de quien está en el suelo. | $h$ => La altura sola olvida el tramo hasta el centro.
## El campo: la fuerza que notaría 1 kg
% lineas m4 50 | equi :: Cada círculo naranja une puntos con el mismo potencial
- La masa llena de campo el espacio que la rodea, aunque no haya nada cerca. ^0
- El campo apunta siempre **hacia la masa** y es más fuerte donde las líneas están juntas. ^1
- El **potencial** es la energía por kilo. Es un número, sin dirección. ^2
= Intensidad de campo: $g=\dfrac{GM}{r^2}$
= Potencial: $V=-\dfrac{GM}{r}$
! Usar la altura $h$ en lugar de $r=R+h$.
> Suele caer el punto donde se anula el campo entre dos masas, o el campo y el potencial creados por masas en los vértices de un cuadrado o triángulo.
clasifica: ¿Vector o número? | Vector: campo, fuerza, velocidad ; Número: potencial, energía potencial, trabajo
escribe: Un planeta tiene el doble de radio que la Tierra y la misma masa. ¿Cuánto vale allí la gravedad en la superficie? Razónalo. | Partes de $g=\frac{GM}{R^2}$ ; La masa no cambia y el radio está al cuadrado ; $g'=\frac{g}{4}\approx2{,}45\ \text{m/s}^2$ ; Dices que la distancia se mide desde el centro
num: En un planeta con la masa de la Tierra y el doble de radio, ¿cuánto vale $g$? En la Tierra, 9,8 m/s². | 2,45 | m/s² => El radio va al cuadrado: $9{,}8/4$.
* Te alejas al triple de distancia del centro de un planeta. ¿Cómo queda el campo? | nueve veces menor => Baja con el cuadrado de la distancia. | tres veces menor => Falta elevar al cuadrado. | igual que antes => Se debilita al alejarse.
* La Tierra tira de una manzana. ¿Con qué fuerza tira la manzana de la Tierra? | con la misma => Son iguales y contrarias. | con mucha menos => Lo que cambia es la aceleración. | con ninguna => La atracción es mutua.
num: Un satélite está a 630 km de altura y el radio de la Tierra es 6370 km. ¿Cuánto vale $r$, en km? | 7000 | km => $6370+630$.
? ¿Qué unidades tiene la intensidad del campo gravitatorio? :: N/kg, que equivale a m/s².
? Si te alejas al triple de distancia del centro de un planeta, ¿cuánto baja la gravedad? :: Se divide entre 9, porque depende de $1/r^2$.
? ¿En qué se diferencian campo y potencial gravitatorio? :: El campo es un vector, la fuerza sobre cada kilo; el potencial es un número, la energía de cada kilo.

# potencial-gravitatorio | Energía, potencial y superposición | Campo gravitatorio
idea: Un pozo del que cuesta salir. Los campos se suman como flechas; los potenciales, como números.
## La energía es un pozo
% dib 100 56 | punt 8 8 97 8 gris & t 78 4 en el infinito, $E_p=0$ | curva azul 13,56 18,38.7 24,28.4 34,21.1 50,16.4 70,13.8 95,12.1 & t 18 51 planeta | bola a 18.5 34.5 2.6 rojo m :: Cerca del planeta estás en el fondo | mueve a 24 24.6 34 17.6 50 13 :: Alejarse es subir
- El cero de energía se pone en el infinito, muy lejos. ^0
- Por debajo de ese cero, la energía potencial es **negativa**. ^1
- Cerca del planeta estás en el fondo del pozo. ^2
- Alejarte es subir: la energía aumenta porque se hace **menos negativa**. ^3
= Energía potencial: $E_p=-\dfrac{GMm}{r}$
## Sumar campos: flechas, no números
% dib 100 56 | bola a 20 44 6 azul $M$ & bola b 80 44 6 azul $M$ & bola p 50 12 1.6 tinta P | flecha 50 12 35 28 naranja $\vec g_1$ & flecha 50 12 65 28 verde $\vec g_2$ | punt 35 28 50 44 gris & punt 65 28 50 44 gris & flecha 50 12 50 42 rojo $\vec g$ | T 82 12 $V=V_1+V_2$ :: El potencial se suma como un número
- En P, cada masa pone su flecha, apuntando hacia ella. ^1
- Se suman como vectores: aquí las partes horizontales se anulan. ^2
- El potencial no tiene dirección: se suman los números, con su signo menos. ^3
= Superposición: $\vec g=\vec g_1+\vec g_2,\quad V=V_1+V_2$
pre: Dos masas iguales. En el punto medio, ¿qué signo tiene el potencial? | Negativo => Se suman dos números, y los dos son negativos. | Cero => Eso le pasa al campo: las flechas sí se anulan. | Positivo => El potencial de una masa nunca es positivo.
## El trabajo solo mira la salida y la llegada
% dib 100 56 | bola A 14 42 4.5 azul A & bola B 86 14 4.5 rojo B | curva verde 18,39 36,14 58,8 81.5,13 : corto | curva naranja 19,43 40,54 68,46 84,19 & t 58 40 largo | T 48 27 $W$ es el mismo :: El campo gravitatorio es conservativo
- Lleva una masa de A a B por el camino que quieras. ^2
- El trabajo del campo es **el mismo** por todos: es un campo conservativo. ^3
- Si vuelves al punto de partida, el trabajo total es cero. ^3
= Trabajo del campo: $W_{A\to B}=-\Delta E_p=m(V_A-V_B)$
ej: ¿Qué trabajo hace el campo al llevar 2 kg de un punto con $V=-40$ MJ/kg a otro con $V=-60$ MJ/kg? || $W=m(V_A-V_B)=2\,(-40+60)=40$ MJ. Sale positivo: la masa cae sola.
! Sumar los módulos de los campos sin descomponerlos: el campo es un vector.
> Trabajo para llevar una masa de un punto a otro: potencial en cada punto y resta.
escribe: Dos masas iguales están en dos vértices de un triángulo equilátero. Explica cómo hallas el campo y el potencial en el tercer vértice. | El campo es un vector: dibujas dos flechas hacia las masas ; Por simetría se anulan las componentes paralelas al lado que une las masas y se suman las otras ; El potencial es un número: $V=-\frac{2GM}{d}$ ; Con el potencial hallas el trabajo: $W=-m\,\Delta V$
* Un satélite se aleja de la Tierra. ¿Qué le pasa a su energía potencial? | Aumenta => Se hace menos negativa: de $-10$ a $-5$ es subir. | Disminuye => Lo que disminuye es la fuerza. | Sigue igual => Solo es constante a la misma distancia del centro.
ver: dib 100 56 | punt 8 8 97 8 gris & t 80 4 $E_p=0$ | curva azul 13,56 18,38.7 24,28.4 34,21.1 50,16.4 70,13.8 95,12.1 & bola a 18.5 34.5 2.6 rojo | mueve a 24 24.6 34 17.6 50 13 :: Sube por la cuesta ^1
* ¿Dónde puede anularse el campo creado por dos masas? | Entre las dos => Solo ahí las flechas tienen sentidos opuestos. | Fuera, junto a la mayor => Ahí las dos flechas apuntan al mismo lado. | En el infinito y en ningún sitio más => Entre ellas siempre hay un punto.
* En el punto medio entre dos masas iguales, ¿cuánto vale el campo? | cero => Las dos flechas se anulan. | el doble => Tienen sentidos contrarios. | infinito => Solo si te acercas mucho a una.
* Llevas una masa de A a B por un camino más largo. ¿Qué le pasa al trabajo del campo? | sigue igual => Solo cuentan la salida y la llegada. | aumenta => Eso ocurre con el rozamiento. | se anula => Solo si el potencial de salida y el de llegada son iguales.
? ¿Puede anularse el potencial gravitatorio entre dos masas? :: No. Es siempre negativo y solo vale cero en el infinito. El campo sí puede anularse.
? ¿Qué significa que un campo sea conservativo? :: Que el trabajo entre dos puntos no depende del camino. En una trayectoria cerrada es cero.
? ¿Por qué la energía potencial gravitatoria es negativa? :: Porque el cero se pone en el infinito, y acercar dos masas que se atraen libera energía.
guia: ¿A qué distancia de la Tierra se anula el campo entre la Tierra y la Luna? La masa de la Tierra es 81 veces la de la Luna.
ver: dib 100 42 | bola T 14 18 9 azul Tierra & bola L 91 18 4.6 gris Luna | bola P 82 18 1.5 rojo P & flecha 82 10 73 10 azul $g_T$ & flecha 82 10 91 10 naranja $g_L$ :: Las dos flechas se compensan | cota 14 31 82 31 tinta $x$ & cota 82 31 91 31 rojo & t 86.5 36 $d-x$ | T 48 39 $x=0{,}9\,d$ :: Está mucho más cerca de la Luna ^0
paso: ¿Cómo son los dos campos en ese punto? | Iguales y opuestos => Uno tira hacia la Tierra y el otro hacia la Luna. | Iguales y con el mismo sentido => Entonces se sumarían. | Mayor el de la Tierra => Entonces el total no sería cero.
paso: ¿Qué ecuación lo expresa? | $\dfrac{81}{x^2}=\dfrac{1}{(d-x)^2}$ => $G$ y $M_L$ se van de los dos lados. | $\dfrac{81}{x}=\dfrac{1}{d-x}$ => Falta el cuadrado: eso igualaría potenciales. | $81x^2=(d-x)^2$ => La distancia va dividiendo.
paso num: Con raíces queda $9(d-x)=x$. ¿Qué fracción de $d$ es $x$? | 0,9 | => $10x=9d$. Con $d=3{,}84\cdot10^8$ m salen $3{,}46\cdot10^8$ m.
fin: A $0{,}9\,d$ de la Tierra el campo es cero. El potencial, no: es negativo.

# orbitas | Órbitas y leyes de Kepler | Campo gravitatorio
idea: Caer sin llegar nunca al suelo. Y cuanto más lejos, más despacio.
## Caer sin llegar al suelo
% orbita circular
- Un satélite tiene una velocidad de lado, tangente a la órbita. ^1
- La gravedad tira de él hacia el centro y le dobla el camino. ^2
- Como no hay aire que lo frene, sigue girando sin motor. ^2
- Basta con igualar la gravedad a la fuerza centrípeta. ^2
= Velocidad orbital: $\dfrac{GMm}{r^2}=\dfrac{mv^2}{r}\Rightarrow v=\sqrt{\dfrac{GM}{r}}$
@ satelite
## Más lejos, más despacio
% orbita dos
- La velocidad solo depende del planeta y de $r$. La masa del satélite **se va**. ^0
- Más arriba hay menos gravedad, así que hace falta menos velocidad. ^1
- Va más despacio y el camino es más largo: el periodo crece mucho. ^1
= Tercera ley de Kepler: $T^2=\dfrac{4\pi^2}{GM}r^3$
ej: ¿A qué altura orbita un satélite geoestacionario? ($M_T=5{,}97\cdot10^{24}$ kg, $R_T=6{,}37\cdot10^6$ m) || $T=86400$ s. $r=\sqrt[3]{\dfrac{GMT^2}{4\pi^2}}=\sqrt[3]{\dfrac{6{,}67\cdot10^{-11}\cdot5{,}97\cdot10^{24}\cdot86400^2}{4\pi^2}}\approx4{,}22\cdot10^7$ m, luego $h=r-R_T\approx3{,}59\cdot10^7$ m, unos 35 900 km.
pre: Dos satélites van por la misma órbita y uno pesa el doble. ¿Cuál va más rápido? | Ninguno: van igual => La masa del satélite no aparece en la velocidad. | El que pesa más => Su masa se va al igualar las fuerzas. | El que pesa menos => La velocidad solo depende del planeta y de $r$.
## Las tres leyes de Kepler
% orbita kepler
- **Primera**: la órbita es una elipse, con el Sol en un foco. ^0
- **Segunda**: la línea que une el planeta con el Sol barre áreas iguales en tiempos iguales. ^1
- Por eso cerca del Sol (perihelio) va más rápido que lejos (afelio). ^2
- **Tercera**: $T^2/r^3$ vale lo mismo para todo lo que gira alrededor del mismo astro. ^2
= Conservación del momento angular: $r_p\,v_p=r_a\,v_a$
! Poner el periodo en horas o días en una fórmula con $G$: ahí, siempre en segundos.
> Calcular el periodo o el radio de una órbita, o comparar dos planetas con la tercera ley.
nombra: Kepler en una órbita | 3 | Sol, en un foco ; rápido ; despacio
clasifica: ¿Dónde ocurre? | Perihelio: más cerca del Sol, más velocidad ; Afelio: más lejos del Sol, menos velocidad
escribe: Deduce la velocidad de un satélite en órbita circular y explica qué pasa con el periodo si la órbita es más grande. | La gravedad hace de fuerza centrípeta: $\frac{GMm}{r^2}=\frac{mv^2}{r}$ ; Sale $v=\sqrt{\frac{GM}{r}}$, y no depende de la masa del satélite ; Con $T=\frac{2\pi r}{v}$ se llega a $T^2=\frac{4\pi^2}{GM}r^3$ ; A más radio, va más despacio y tarda más
* Un satélite sube a una órbita más alta. ¿Qué le pasa a su velocidad? | Disminuye => $v=\sqrt{GM/r}$: a mayor $r$, menor $v$. | Aumenta => Más arriba hay menos gravedad que compensar. | Sigue igual => Depende de la distancia al centro.
ver: orbita dos ^0
* ¿Dónde va más rápido un planeta en su elipse? | En el perihelio => Es el punto más cercano: $r_pv_p=r_av_a$. | En el afelio => Es donde va más lento. | Igual en toda la órbita => Solo si fuera una circunferencia.
* ¿Qué se conserva siempre cuando la fuerza apunta a un centro fijo? | El momento angular => Una fuerza central no da momento: $\vec r\times\vec F=0$. | La velocidad => En una elipse cambia todo el rato. | La energía cinética => Se intercambia con la potencial.
num: El radio de una órbita se multiplica por 4. ¿Por cuánto se multiplica el periodo? | 8 | => $T^2$ crece con $r^3$: $\sqrt{4^3}=8$.
* Dos satélites, uno de 100 kg y otro de 1000 kg, están en la misma órbita. ¿Cuál va más deprisa? | Van igual => La masa del satélite no aparece en $v=\sqrt{GM/r}$. | El de 100 kg => Pesa menos, pero también necesita menos fuerza. | El de 1000 kg => La fuerza es mayor, pero su masa también.
? ¿Qué le pasa al periodo si el radio de la órbita se multiplica por 4? :: Se multiplica por 8, porque $T\propto r^{3/2}$.
? ¿Dónde es mayor la velocidad de un planeta, en el perihelio o en el afelio? :: En el perihelio, el punto más cercano al Sol, porque se conserva el momento angular.
? ¿Qué dice la segunda ley de Kepler? :: Que la línea que une el planeta con el Sol barre áreas iguales en tiempos iguales.

# energia-orbital | Energía de un satélite y velocidad de escape | Campo gravitatorio
idea: Subir de órbita cuesta energía. Con la justa, no vuelve nunca.
## La energía de un satélite
% barras GJ | Cinética 14,3 ; Potencial -28,6 ; *Total -14,3
- La energía cinética es positiva. ^0
- La potencial es negativa y vale el **doble**. ^1
- La suma queda negativa: el satélite está atrapado por el planeta. ^2
= Energía mecánica en órbita: $E_m=-\dfrac{GMm}{2r}$
## Cambiar de órbita
% dib 100 56 | bola T 50 28 7 azul & arco 50 28 13 0 360 gris & bola s 63 28 2 rojo :: $E_1$, muy negativa | arco 50 28 25 0 360 gris :: ¿Cuánta energía falta para llegar aquí? | mueve s 68 18 72 10 & T 16 10 $\Delta E=E_2-E_1$ :: $E_2$, menos negativa
- Cada órbita tiene su energía mecánica. ^0
- Para subir hay que aportar la **diferencia** entre las dos. ^2
- Desde el suelo, el satélite parado solo tiene energía potencial. ^2
= Cambio de órbita: $\Delta E=\dfrac{GMm}{2}\left(\dfrac1{r_1}-\dfrac1{r_2}\right)$
pre: ¿Qué energía tiene un satélite parado en el suelo, antes del lanzamiento? | Solo potencial => Aún no se mueve: la cinética es cero. | Solo cinética => Está quieto. | Ninguna => Está dentro del campo del planeta: la potencial no es cero.
## Escapar del todo
% dib 100 56 | bola T 18 40 12 azul Tierra | curva gris 26,31 36,14 50,14 58,30 : poca velocidad | curva naranja 26,31 40,10 66,4 96,3 & t 74 12 velocidad de escape :: Llega al infinito sin nada de velocidad
- Si lanzas algo flojo, sube y vuelve. ^1
- Con la **velocidad de escape** llega al infinito justo, sin que le sobre energía. ^2
- Energía total cero: $\frac12mv^2-\frac{GMm}{R}=0$. ^2
= Velocidad de escape: $v_e=\sqrt{\dfrac{2GM}{R}}$
ej: ¿A qué velocidad se escapa de la Tierra? ($M_T=5{,}97\cdot10^{24}$ kg, $R_T=6{,}37\cdot10^6$ m) || $v_e=\sqrt{\dfrac{2\cdot6{,}67\cdot10^{-11}\cdot5{,}97\cdot10^{24}}{6{,}37\cdot10^6}}\approx1{,}12\cdot10^4$ m/s, unos 11,2 km/s.
flujo: das energía al satélite > sube a una órbita mayor > allí la energía mecánica es mayor > pero la velocidad es menor
! Confundir la velocidad de escape con la orbital: la de escape es $\sqrt2$ veces mayor a la misma distancia.
> Pregunta fija: energía para lanzar un satélite desde la superficie hasta su órbita, o para pasar de una órbita a otra.
escribe: Deduce la velocidad de escape desde la superficie de un planeta. | Escapar es llegar al infinito con velocidad cero, así que la energía total es 0 ; $\frac12mv^2-\frac{GMm}{R}=0$ ; $v_e=\sqrt{\frac{2GM}{R}}$ ; No depende de la masa que se lanza
* Un satélite tiene energía mecánica negativa. ¿Qué significa? | que está atrapado => Le falta energía para irse. | que está cayendo => Puede girar sin fin. | que va hacia atrás => El signo no dice el sentido.
num: Un satélite en órbita circular tiene 3 GJ de energía cinética. ¿Cuánto vale su energía mecánica, en GJ? | -3 | GJ => En una órbita circular, $E_m=-E_c$.
* ¿Cuál es la velocidad de escape comparada con la de una órbita rasante? | $\sqrt2$ veces mayor => Sale de comparar las dos fórmulas. | el doble => Es la energía la que se dobla. | la misma => Con esa solo giras.
* Lanzas dos sondas, una de 100 kg y otra de 500 kg. ¿Cuál necesita más velocidad para escapar? | las dos igual => La masa se va de la ecuación. | la de 500 kg => Necesita más energía, no más velocidad. | la de 100 kg => La velocidad no depende de la masa.
? ¿Por qué la energía mecánica de un satélite es negativa? :: Porque está ligado al planeta: hay que aportarle energía para llevarlo al infinito.
? ¿Qué es un satélite geoestacionario? :: El que gira sobre el ecuador en el mismo sentido que la Tierra y tarda lo mismo que ella, unas 24 horas. Desde el suelo parece quieto. Está a unos 35 800 km de altura.
? ¿Qué relación hay entre la velocidad de escape y la orbital a la misma distancia? :: La de escape es $\sqrt2$ veces mayor.
guia: Un satélite de 500 kg gira a 600 km de altura sobre la Tierra. $GM_T=3{,}98\cdot10^{14}$ y $R_T=6{,}37\cdot10^6$ m.
ver: dib 100 56 | bola T 30 28 15 azul Tierra & ico s 76 28 4.5 ambar satellite | punt 30 28 72 28 gris & t 56 23 $r=6{,}97\cdot10^6$ m | flecha 76 23 76 6 verde $v$ :: $7{,}56$ km/s | arco 30 28 46 -28 28 naranja & t 89 46 97 min | T 50 52 $E_m\lt0$ :: Ligado a la Tierra ^0
paso num: ¿Cuál es el radio de la órbita, en millones de metros? | 6,97 | => $r=R_T+h=6{,}37+0{,}6$.
paso: ¿A qué velocidad va? | $\sqrt{GM/r}\approx7{,}56$ km/s => Sale de igualar la gravedad a la fuerza centrípeta. | $\sqrt{2GM/r}\approx10{,}7$ km/s => Esa es la de escape desde ahí. | $\sqrt{GM/R_T}\approx7{,}9$ km/s => Eso sería rozando el suelo.
paso: ¿Cuánto tarda en dar una vuelta? | Unos 97 minutos => $T=2\pi r/v\approx5\,790$ s. | Unas 24 horas => Eso es el geoestacionario, mucho más arriba. | Unos 15 minutos => Falta el $2\pi$.
paso: ¿Cuánto vale su energía mecánica? | $-1{,}43\cdot10^{10}$ J => $-\dfrac{GMm}{2r}$: negativa, está ligado. | $+1{,}43\cdot10^{10}$ J => Con energía positiva se escaparía. | $-2{,}86\cdot10^{10}$ J => Esa es solo la potencial.
fin: 7,56 km/s, 97 minutos y energía negativa: un satélite ligado.

# cosmologia | Estrellas y agujeros negros | Campo gravitatorio
idea: Una pelea entre la gravedad y la presión que dura millones de años.
## La vida de una estrella
% dib 100 56 | bola s 50 28 23 lila :: Una nube enorme de gas frío | crece s 11 & tinte s ambar :: La gravedad la comprime y se enciende | g1=flecha 50 4 50 15 rojo & g2=flecha 50 52 50 41 rojo & g3=flecha 28 28 37 28 rojo & g4=flecha 72 28 63 28 rojo & g5=t 88 28 gravedad & p1=flecha 59 19 67 11 verde presión & p2=flecha 41 37 33 45 verde :: Empate: así aguanta miles de millones de años | quita g1 g2 g3 g4 g5 p1 p2 & crece s 24 & tinte s rojo :: Se acaba el hidrógeno: gigante roja | crece s 3.5 & tinte s papel :: Si era como el Sol, queda una enana blanca | crece s 6 & tinte s tinta & arco 50 28 11 0 360 naranja :: Si era enorme, una estrella de neutrones o un agujero negro
- Todo empieza con una nube de hidrógeno. ^0
- La gravedad la aprieta hasta que el centro empieza a **fusionar** hidrógeno. ^1
- La gravedad tira hacia dentro y la presión de la fusión empuja hacia fuera. ^2
- Cuando el combustible se acaba, el equilibrio se rompe y la estrella se hincha. ^3
- Lo que queda al final depende de su masa. ^5
## Agujeros negros
% dib 100 56 | bola s 50 28 22 ambar & t 50 54 el Sol, 700 000 km de radio | crece s 6 & tinte s tinta :: Aprieta toda su masa en 3 km | arco 50 28 13 0 360 naranja & t 80 12 de aquí no sale ni la luz :: Radio de Schwarzschild
- Cuanto más aprietas una masa, mayor es la velocidad de escape en su superficie. ^0
- Llega un tamaño en el que esa velocidad es la de la luz. ^1
- Ese tamaño es el **radio de Schwarzschild**: unos 3 km para el Sol y 9 mm para la Tierra. ^2
= Radio de Schwarzschild: $R_s=\dfrac{2GM}{c^2}$
! Decir que un agujero negro lo aspira todo: de lejos atrae igual que una estrella de su misma masa.
pre: ¿Qué tendría que pasarle a la Tierra para ser un agujero negro? | Encogerse hasta 9 mm => Es su radio de Schwarzschild, con toda su masa dentro. | Crecer hasta 3 km más => Al crecer baja la velocidad de escape. | Girar mucho más rápido => Lo que cuenta es lo apretada que esté la masa.
> Aparece como cuestión corta: calcular un radio de Schwarzschild o una velocidad de escape, o explicar una prueba del Big Bang.
orden: La vida de una estrella como el Sol | Nube de gas > Se enciende la fusión > Equilibrio > Gigante roja > Enana blanca
escribe: Explica cómo termina la vida de una estrella según su masa. | En equilibrio, la presión de la fusión compensa la gravedad ; Cuando se acaba el hidrógeno del núcleo, se hincha: gigante roja ; Una como el Sol acaba en enana blanca ; Una muy masiva estalla en supernova y deja una estrella de neutrones o un agujero negro
* ¿Qué fuerza evita que el Sol se hunda sobre sí mismo? | La presión de la fusión => Empuja hacia fuera y compensa la gravedad. | La fuerza magnética => No sostiene su peso. | La gravedad de los planetas => Es diminuta en comparación.
ver: dib 100 56 | bola s 50 28 12 ambar | flecha 50 4 50 14 rojo & flecha 50 52 50 42 rojo & flecha 26 28 36 28 rojo & flecha 74 28 64 28 rojo & t 84 28 gravedad | flecha 59 19 68 10 verde presión & flecha 41 37 32 46 verde ^1
* ¿Qué destino le espera al Sol? | Acabar como enana blanca => No tiene masa para más. | Acabar como agujero negro => Hace falta una masa mucho mayor. | Acabar como estrella de neutrones => También pide más masa.
* ¿Qué queda después de estallar una estrella muy grande? | una estrella de neutrones => O un agujero negro, si era aún mayor. | una enana blanca => Es el final de las parecidas al Sol. | otra estrella igual => El combustible se ha gastado.
* La masa de un agujero negro se duplica. ¿Qué le pasa a su radio de Schwarzschild? | se duplica => Es proporcional a la masa. | se reduce a la mitad => Crece con la masa. | sigue igual => Solo depende de la masa.
? ¿Por qué no se hunde el Sol sobre sí mismo? :: Porque la presión que genera la fusión compensa la gravedad.
? ¿Qué es el radio de Schwarzschild? :: El tamaño al que hay que comprimir una masa para que ni la luz pueda escapar: $R_s=2GM/c^2$.
? ¿Qué es una enana blanca? :: Lo que queda de una estrella parecida al Sol cuando agota su combustible.
guia: ¿Qué radio debería tener el Sol para ser un agujero negro? $M=2\cdot10^{30}$ kg, $G=6{,}67\cdot10^{-11}$, $c=3\cdot10^8$ m/s.
ver: resuelve v_e=\sqrt{\dfrac{2GM}{R}} => c=\sqrt{\dfrac{2GM}{R_s}} :: la de escape, igual a la luz => R_s=\dfrac{2GM}{c^2} :: despejo => R_s\approx3000\text{ m} :: sustituyo ^0
paso: ¿Qué debe valer la velocidad de escape en su superficie? | $c$, como la luz => Así ni la luz puede salir. | Cero => Entonces cualquier cosa saldría. | Infinito => Basta con llegar a $c$.
paso: Despeja el radio. | $R_s=\dfrac{2GM}{c^2}$ => Elevas al cuadrado y pasas $R$. | $R_s=\dfrac{2GM}{c}$ => Falta el cuadrado de $c$. | $R_s=\dfrac{c^2}{2GM}$ => Está del revés.
paso num: ¿Cuántos kilómetros salen? Redondea al entero. | 3 | km => $\dfrac{2\cdot6{,}67\cdot10^{-11}\cdot2\cdot10^{30}}{9\cdot10^{16}}\approx2\,960$ m.
fin: Toda la masa del Sol en una bola de 3 km de radio.

# universo | Un universo que crece | Campo gravitatorio
idea: La luz llega estirada y el cielo guarda un resto de calor. Con eso se cuenta la historia entera.
## Un universo que se expande
% hubble
- Miremos donde miremos, las galaxias lejanas se alejan. ^1
- No es que viajen por el espacio: es el espacio el que **crece** entre ellas. ^1
- Las más lejanas se alejan más deprisa: al doble de distancia, el doble de velocidad. ^2
= Ley de Hubble: $v=H_0\,d$
## Cómo lo sabemos: el corrimiento al rojo
% dib 100 56 | curva azul 6,14 10,8 14,14 18,20 22,14 26,8 30,14 34,20 38,14 42,8 46,14 50,20 54,14 58,8 62,14 66,20 70,14 & t 86 14 como salió | curva rojo 6,40 12,33 18,40 24,47 30,40 36,33 42,40 48,47 54,40 60,33 66,40 & t 86 40 como llega :: Ondas más largas: más rojas | T 50 28 el espacio la ha estirado
- La luz de una galaxia sale con unos colores que conocemos. ^0
- Al llegar, sus ondas son **más largas**: se han corrido hacia el rojo. ^1
- El espacio se ha estirado mientras viajaba, y la luz con él. ^2
## Las pruebas del Big Bang
% dib 100 56 | bola a 50 25 2.6 ambar & bola b 44 21 2.2 azul & bola c 57 20 2.2 rosa & bola d 45 30 2.2 verde & bola e 56 30 2.2 lila & bola f 50 17 2 cian & t 50 40 galaxias :: Hace mucho, todo estaba junto y muy caliente | mueve b 44 21 18 11 & mueve c 57 20 82 9 & mueve d 45 30 20 39 & mueve e 56 30 83 38 & mueve f 50 17 50 5 & flecha 40 20 26 14.5 azul & flecha 61 19 74 12.5 rosa & flecha 40.5 32 27 37 verde & flecha 60 31.5 75 36.5 lila :: Prueba 1: las galaxias se alejan unas de otras | curva naranja 4.0,46.5 5.9,45.1 7.8,47.2 9.8,47.5 11.7,45.3 13.6,46.1 15.5,47.9 17.4,46.1 19.3,45.3 21.2,47.5 23.2,47.2 25.1,45.1 27.0,46.5 28.9,47.9 30.8,45.8 32.8,45.5 34.7,47.7 36.6,46.9 38.5,45.1 40.4,46.9 42.3,47.7 44.2,45.5 46.2,45.8 48.1,47.9 50.0,46.5 51.9,45.1 53.8,47.2 55.8,47.5 57.7,45.3 59.6,46.1 61.5,47.9 63.4,46.1 65.3,45.3 67.2,47.5 69.2,47.2 71.1,45.1 73.0,46.5 74.9,47.9 76.8,45.8 78.8,45.5 80.7,47.7 82.6,46.9 84.5,45.1 86.4,46.9 88.3,47.7 90.2,45.5 92.2,45.8 94.1,47.9 96.0,46.5 & t 50 52 2,7 K en todas direcciones :: Prueba 2: queda un resplandor frío por todo el cielo | ! poli azul 6,40 6,10 71,10 71,40 & poli ambar 71,40 71,10 93,10 93,40 & +t 38 25 hidrógeno: 75 % & +t 82 25 helio: 25 % :: Prueba 3: justo la mezcla que predice el modelo
- Si ahora todo se separa, hace mucho estuvo junto y muy caliente. ^0
- Las galaxias se alejan, y más deprisa las que están más lejos. ^1
- Queda un resplandor de aquel calor por todo el cielo: el **fondo de microondas**. ^2
- Y las cantidades de hidrógeno y helio cuadran. ^3
- Edad aproximada del universo: **13 800 millones de años**. ^3
pre: Hay un resplandor muy frío que llega de todo el cielo. ¿Qué es? | El resto del calor inicial => El universo se ha enfriado al crecer. | La luz de la Vía Láctea => Vendría de una sola banda del cielo. | El reflejo del Sol en el polvo => Llegaría de unas zonas, no de todas.
## Lo que no se ve
% dib 100 56 | linea 10 50 95 50 gris & linea 10 50 10 6 gris & t 78 54 distancia al centro & t 24 3 velocidad de giro | curva naranja 10,50 20,21 32,17 48,27 66,34 84,38 : lo esperado | curva azul 10,50 20,20 32,15 48,14 66,14 84,14 : lo que se mide | T 60 24 falta masa :: Materia oscura
- Lejos del centro de una galaxia las estrellas deberían ir despacio. ^1
- Pero van igual de rápido. Hay más gravedad de la que explica lo que brilla. ^2
- A esa masa invisible se la llama **materia oscura**. ^3
- Además la expansión se acelera, y a lo que la empuja se le llama **energía oscura**. ^3
! Imaginar el Big Bang como una explosión en un lugar del espacio: se expande el propio espacio.
> Cuestión corta: dar pruebas del Big Bang o usar la ley de Hubble.
nombra: La curva que no cuadra | 4 | distancia al centro ; velocidad de giro ; lo esperado ; lo que se mide ; falta masa
parejas: ¿Qué prueba qué? | Corrimiento al rojo = Las galaxias se alejan ; Radiación de fondo = El universo fue muy caliente ; Curvas de rotación = Hay materia que no vemos ; Supernovas lejanas = La expansión se acelera
escribe: Explica las pruebas de que el universo se expande y empezó en un Big Bang. | La luz de las galaxias llega corrida hacia el rojo ; Ley de Hubble: cuanto más lejos están, más deprisa se alejan ; La radiación de fondo de microondas es el resto de aquel calor ; La proporción de hidrógeno y helio también encaja
* La luz de una galaxia llega corrida al rojo. ¿Qué indica? | Que se aleja => Sus ondas llegan estiradas. | Que se acerca => Entonces se correría al azul. | Que está muy caliente => El color por temperatura es otra cosa.
num: Una galaxia está a 100 megapársecs. Con $H_0=70$ km/s por megapársec, ¿a qué velocidad se aleja? | 7000 | km/s => $v=H_0d=70\cdot100$.
* Una galaxia está al doble de distancia que otra. ¿A qué velocidad se aleja? | al doble => Es la ley de Hubble. | a la mitad => Las lejanas van más deprisa. | a la misma => Depende de la distancia.
* ¿Qué delata la existencia de la materia oscura? | cómo giran las galaxias => Van demasiado deprisa en los bordes. | un brillo muy débil => No emite luz. | el color de las estrellas => No informa sobre esa masa.
? ¿Qué es la materia oscura? :: Materia que no emite luz y que se deduce por su gravedad, por ejemplo en la rotación de las galaxias.
? ¿Qué dice la ley de Hubble? :: Que las galaxias se alejan con una velocidad proporcional a su distancia: $v=H_0d$.
? ¿Qué es el fondo cósmico de microondas? :: La radiación que quedó de cuando el universo era denso y caliente. Hoy está a 2,7 K y llega de todas partes.

# campo-electrico | Cargas, campo y potencial | Campo electromagnético
idea: Las líneas salen del más y entran en el menos. Una carga suelta busca siempre bajar su energía.
## Atraer o repeler
% dib 100 50 | bola a 34 14 5 rojo + & bola b 66 14 5 azul − | fa=flecha 40 14 48 14 tinta & fb=flecha 60 14 52 14 tinta & t 50 5 signos distintos | bola c 40 38 5 rojo + & bola d 60 38 5 rojo + | flecha 34 38 25 38 tinta & flecha 66 38 75 38 tinta & t 50 47 mismo signo
- Cargas de signo distinto se **atraen**. ^1
- Cargas del mismo signo se **repelen**. ^3
- La fuerza baja con el cuadrado de la distancia, igual que la gravedad. ^3
= Ley de Coulomb: $F=K\dfrac{|q_1q_2|}{r^2}$
@ coulomb
## El campo sale del más y entra en el menos
% lineas + 30 ; - 70 | equi :: En naranja, puntos con el mismo potencial
- Una carga llena de campo el espacio que la rodea. ^0
- Las líneas **salen** de las positivas y **entran** en las negativas. ^1
- El campo es la fuerza que notaría una carga de 1 C ahí. ^1
- Las superficies **equipotenciales** cortan siempre a las líneas en ángulo recto. ^2
= Campo de una carga: $E=K\dfrac{|q|}{r^2}$
= Potencial de una carga: $V=K\dfrac{q}{r}$
## Dónde va el signo
% dib 100 56 | punt 50 4 50 48 gris & bola q 12 24 6 azul − & bola p 40 24 1.6 tinta & t 40 29.5 P & t 25 48 flechas: $F$ y $E$ :: Una carga negativa y un punto P | flecha 38 24 24 24 rojo & t 30 18 $E=K\frac{|q|}{r^2}$ :: Módulo sin signo; el sentido, en el dibujo | bola r 62 24 6 azul − & bola s 90 24 1.6 tinta & t 90 29.5 P & t 77 13 $V=K\frac{q}{r}$ & t 77 38 sale negativo & t 75 48 números: $V$ y $E_p$ :: Aquí sí: el signo de la carga va en la fórmula
- Hay magnitudes que son flechas y magnitudes que son números. ^0
- Fuerza y campo son flechas: calcula el módulo y decide el sentido en el dibujo. ^1
- Potencial y energía son números: el signo de la carga **sí** se pone. ^2
= Energía potencial: $E_p=K\dfrac{q_1q_2}{r}$
pre: Calculas la fuerza entre dos cargas negativas. ¿Qué haces con los signos? | Usarlos para dibujar el sentido => Se repelen; el módulo sale sin signos. | Decidir que se atraen, por ser las dos negativas => Con el mismo signo se repelen. | Ignorarlos del todo => Dicen si se atraen o se repelen.
## Hacia dónde se mueve sola una carga
% placas + | -
- Entre dos placas el campo es uniforme: igual en todas partes. ^0
- Una carga positiva va a favor del campo, hacia el potencial **menor**. ^0
- Un electrón va al revés, hacia el potencial **mayor**. ^1
- La energía que pierde de potencial la gana de velocidad: $\frac12mv^2=|q\,\Delta V|$. ^1
= Trabajo del campo: $W_{A\to B}=q(V_A-V_B)$
= Campo uniforme: $E=\dfrac{\Delta V}{d}$
! Poner el signo de la carga en el módulo del campo: el signo decide el sentido en el dibujo.
! Olvidar pasar los microculombios y nanoculombios a culombios.
> Combina casi siempre campo y potencial de dos o tres cargas con el trabajo para mover otra entre dos puntos.
escribe: Dos cargas iguales de signo contrario están separadas una distancia $d$. ¿Cuánto valen el campo y el potencial en el punto medio? | Los dos campos van hacia la carga negativa y se suman ; $E=2\cdot\frac{Kq}{(d/2)^2}=\frac{8Kq}{d^2}$ ; Los potenciales tienen signo contrario y dan 0 ; Potencial cero no significa campo cero
* Sueltas un electrón en un campo eléctrico. ¿Hacia dónde va? | Hacia potenciales mayores => Es negativo: va contra el campo. | Hacia potenciales menores => Eso hace una carga positiva. | Por una línea equipotencial => En esa dirección nada lo empuja.
ver: placas - ^0
* Mueves una carga por una superficie equipotencial. ¿Cuánto trabajo hace el campo? | Cero => No hay diferencia de potencial: $W=q\cdot0$. | $qV$ => Faltaría una diferencia de potencial. | Depende del camino => El campo es conservativo.
num: Dos placas separadas 2 cm tienen 100 V de diferencia. ¿Qué campo hay entre ellas, en V/m? | 5000 | V/m => $E=\Delta V/d=100/0{,}02$.
* Entre dos cargas, una de +3 y otra de −3 nC, ¿hacia dónde apunta el campo? | hacia la negativa => Las dos flechas van en ese sentido. | hacia la positiva => De ella sale. | hacia ninguna => Se anularían si fueran iguales.
* En el punto medio entre una carga +q y otra −q, ¿cuánto vale el potencial? | cero => Los dos números se anulan. | el doble => Llevan signos contrarios. | depende del camino => El potencial no depende del camino.
? ¿Qué forma tienen las superficies equipotenciales de una carga puntual? :: Esferas concéntricas, perpendiculares a las líneas de campo.
? ¿Cuánto trabajo cuesta mover una carga por una superficie equipotencial? :: Cero, porque la diferencia de potencial es nula.
? ¿Dónde se anula el campo entre dos cargas iguales del mismo signo? :: En el punto medio.
? ¿Hacia dónde se mueve sola una carga positiva? :: En el sentido del campo, hacia potenciales menores.
guia: Dos cargas de $+4\ \mu$C y $+1\ \mu$C están separadas 3 m. ¿Dónde se anula el campo y cuánto vale allí el potencial?
ver: dib 100 44 | bola a 12 18 6 rojo +4 & bola b 88 18 4 rojo +1 & cota 12 34 88 34 tinta 3 m | flecha 62.7 10 74 10 rojo $E_1$ & flecha 62.7 10 51 10 naranja $E_2$ & bola p 62.7 18 1.6 tinta :: Las dos repelen: aquí los campos se oponen | t 38 22 2 m & t 75 24 1 m | T 62.7 41 $V=27\,000$ V :: Campo cero, potencial no ^0
paso: ¿En qué zona puede anularse el campo? | Entre las dos cargas => Solo ahí las dos flechas se oponen. | Fuera, junto a la mayor => Ahí los dos campos apuntan igual. | Fuera, junto a la menor => Ahí también apuntan al mismo lado.
paso num: Se cumple $\dfrac{4}{x^2}=\dfrac{1}{(3-x)^2}$. ¿A cuántos metros de la carga mayor está? | 2 | m => Con raíces, $2(3-x)=x$.
paso num: ¿Cuántos voltios vale ahí el potencial? $K=9\cdot10^9$. | 27000 | V => $9\cdot10^9\left(\dfrac{4\cdot10^{-6}}{2}+\dfrac{10^{-6}}{1}\right)$: se suman como números.
fin: A 2 m de la carga mayor, con campo cero y potencial de 27 000 V.

# gauss | El teorema de Gauss | Campo electromagnético
idea: Cuenta las líneas que salen y sabrás cuánta carga hay dentro.
## Flujo: contar las líneas que salen
% dib 100 56 | bola q 40 28 4 rojo + & flecha 45 28 66 28 gris & flecha 35 28 14 28 gris & flecha 40 23 40 3 gris & flecha 40 33 40 53 gris & flecha 44 24 57 11 gris & flecha 36 24 23 11 gris & flecha 44 32 57 45 gris & flecha 36 32 23 45 gris | s1=arco 40 28 11 0 360 naranja & t1=t 84 20 cruzan 8 líneas | s2=arco 40 28 18 0 360 verde & t 84 28 aquí, también 8 | arco 82 46 6 0 360 azul & t 82 54 sin carga: flujo cero :: Lo que entra, sale
- Rodea la carga con una superficie cerrada y cuenta las líneas que salen. ^1
- Con una superficie más grande salen **las mismas**. ^2
- Si la carga está fuera, lo que entra sale: el flujo es cero. ^3
- Solo cuenta la carga de dentro. ^3
= Teorema de Gauss: $\Phi=\oint\vec E\cdot d\vec S=\dfrac{Q_{int}}{\varepsilon_0}$
## Lo que da Gauss
% dib 100 56 | bola s 28 28 15 gris & t 28 28 $E=0$ | bola a 28 13 1.8 rojo + & bola b 43 28 1.8 rojo + & bola c 28 43 1.8 rojo + & bola d 13 28 1.8 rojo + & bola e 38.6 17.4 1.8 rojo + & bola f 38.6 38.6 1.8 rojo + & bola g 17.4 38.6 1.8 rojo + & bola h 17.4 17.4 1.8 rojo + :: En un conductor, la carga se va a la superficie | flecha 46 28 60 28 naranja $\vec E$ | t 82 12 Plano: $E=\dfrac{\sigma}{2\varepsilon_0}$ & t 82 28 Hilo: $E=\dfrac{\lambda}{2\pi\varepsilon_0r}$ & t 82 44 Esfera: $E=K\dfrac{Q}{r^2}$
- Dentro de un conductor en equilibrio el campo es **cero**. ^0
- La carga sobrante se queda en la superficie. ^1
- Fuera de una esfera, el campo es como si toda la carga estuviera en el centro. ^2
- Con simetría, Gauss da el campo del plano y del hilo en una línea. ^3
= Plano infinito cargado: $E=\dfrac{\sigma}{2\varepsilon_0}$
= Hilo infinito cargado: $E=\dfrac{\lambda}{2\pi\varepsilon_0r}$
pre: Un rayo cae sobre un coche. ¿Por qué no hay campo dentro? | Porque la carga queda en la chapa => Dentro de un conductor el campo es cero. | Porque las ruedas son de goma => No es la goma lo que protege. | Porque el aire no deja pasar carga => El rayo acaba de atravesarlo.
## En qué se parece al gravitatorio
% tabla Campo ; Gravitatorio ; Eléctrico / Lo crea ; La masa ; La carga / Signo ; Siempre atrae ; Atrae o repele / Constante ; $G$, universal ; $K$, según el medio / Conservativo ; Sí ; Sí | fila 1 | fila 2 La gran diferencia | fila 4 En los dos hay potencial
- La fórmula es la misma: solo cambia quién crea el campo. ^1
- La gravedad nunca repele. ^2
- Los dos son conservativos y por eso tienen potencial. ^3
ej: ¿Cuántas veces es mayor la repulsión eléctrica entre dos protones que su atracción gravitatoria? ($m=1{,}67\cdot10^{-27}$ kg, $e=1{,}6\cdot10^{-19}$ C) || $\dfrac{F_e}{F_g}=\dfrac{Ke^2}{Gm^2}=\dfrac{9\cdot10^9\cdot(1{,}6\cdot10^{-19})^2}{6{,}67\cdot10^{-11}\cdot(1{,}67\cdot10^{-27})^2}\approx1{,}2\cdot10^{36}$. La distancia se va: ocurre a cualquier separación.
! Contar las cargas de fuera en el flujo: solo cuentan las encerradas.
> Demostrar con Gauss el campo de una esfera, un hilo o un plano.
clasifica: ¿De quién es cada rasgo? | Campo gravitatorio: siempre atrae, lo crea la masa ; Campo eléctrico: puede repeler, depende del medio
escribe: Halla el campo de un plano infinito cargado con el teorema de Gauss. | El flujo a través de una superficie cerrada es $\frac{Q}{\varepsilon_0}$ ; Eliges un cilindro que atraviesa el plano: el campo solo sale por las dos tapas ; $2ES=\frac{\sigma S}{\varepsilon_0}$ ; $E=\frac{\sigma}{2\varepsilon_0}$, igual a cualquier distancia
* ¿Cuánto vale el campo dentro de una esfera metálica cargada en equilibrio? | Cero => La carga se ha ido a la superficie. | $KQ/r^2$ => Eso vale fuera de la esfera. | $\sigma/2\varepsilon_0$ => Eso es un plano infinito.
* Rodeas una carga con una esfera de doble radio. ¿Qué le pasa al flujo? | sigue igual => Salen las mismas líneas. | se duplica => La superficie crece, pero el campo baja. | se divide entre 4 => Eso le pasa al campo.
* Una superficie cerrada encierra $+5$ y $-5$ nC. ¿Cuál es el flujo total? | cero => La carga neta de dentro es cero. | 10 nC entre $\varepsilon_0$ => Se suman con su signo. | infinito => Depende de la carga encerrada.
* Te alejas de un plano infinito cargado. ¿Qué le pasa al campo? | sigue igual => La fórmula no lleva distancia. | baja con $r$ => Eso ocurre con el hilo. | baja con $r^2$ => Eso ocurre con la carga puntual.
? ¿Qué dice el teorema de Gauss? :: Que el flujo eléctrico a través de una superficie cerrada es la carga que encierra dividida entre $\varepsilon_0$.
? ¿Dónde se coloca la carga sobrante de un conductor en equilibrio? :: En la superficie: dentro el campo es cero.
? ¿En qué se parecen el campo eléctrico y el gravitatorio? :: Los dos son conservativos y, alrededor de una masa o de una carga puntual, bajan con el cuadrado de la distancia.

# campo-magnetico | Una fuerza que empuja de lado | Campo electromagnético
idea: Sin velocidad no hay fuerza. Con velocidad, la carga gira sin ganar rapidez.
## Empuja de lado
% carga quieta | + | - | rapida
- Una carga quieta no nota el campo magnético. ^0
- Si se mueve, la fuerza es **perpendicular** a la velocidad: la hace girar. ^1
- Una carga negativa gira al revés. ^2
- Cambia la dirección, pero **no la rapidez**: la fuerza no hace trabajo. ^2
= Fuerza de Lorentz: $\vec F=q\,(\vec v\times\vec B),\quad F=|q|vB\,\text{sen}\,\alpha$
## El radio y el tiempo de una vuelta
% carga + | rapida
- La fuerza magnética es la que hace falta para girar: $\lvert q\rvert vB=\frac{mv^2}{R}$. ^0
- Con más velocidad, el círculo es más grande. ^1
- Pero tarda **lo mismo** en dar la vuelta: el periodo no depende de $v$. ^1
= Radio de la trayectoria: $R=\dfrac{mv}{|q|B}$
= Periodo: $T=\dfrac{2\pi m}{|q|B}$
pre: Un protón entra en un campo magnético al doble de velocidad. ¿Cuánto tarda en dar la vuelta? | Lo mismo => El círculo es el doble de grande y lo recorre el doble de rápido. | La mitad => El camino también crece. | El doble => Va más rápido, y lo compensa.
## Selector de velocidades
% dib 100 56 | caja u 50 7 64 4 rojo + + + + + + & caja d 50 49 64 4 azul − − − − − − | bola q 14 28 3 naranja + & fe=flecha 50 31 50 42 azul $qE$ & fb=flecha 50 25 50 14 verde $qvB$ :: La eléctrica tira hacia abajo; la magnética, hacia arriba | punt 18 28 96 28 gris & mueve q 50 28 90 28 :: Si son iguales, pasa recto
- Un campo eléctrico empuja la carga hacia abajo. ^1
- Un campo magnético bien colocado la empuja hacia arriba. ^1
- Si $qE=qvB$, no se desvía: solo pasan las que van a esa velocidad. ^2
= Selector de velocidades: $v=\dfrac{E}{B}$
! No invertir el sentido de la fuerza cuando la carga es un electrón.
! Decir que el campo magnético acelera la partícula hasta ir más rápido.
> Clásico: selector de velocidades. Si la carga no se desvía, $qE=qvB$ y por tanto $v=E/B$.
clasifica: Una carga en un campo… | Eléctrico: nota fuerza aunque esté quieta, puede ganar velocidad ; Magnético: quieta no nota nada, solo cambia de dirección
escribe: Un protón entra perpendicular a un campo magnético uniforme. Explica su movimiento y halla el radio. | La fuerza es perpendicular a la velocidad: cambia la dirección, no la rapidez ; Describe una circunferencia ; $qvB=\frac{mv^2}{r}$, así que $r=\frac{mv}{qB}$ ; Si entrara paralelo al campo, no notaría fuerza
* Una carga entra paralela al campo magnético. ¿Cómo se mueve? | En línea recta => $\text{sen}\,0=0$: no hay fuerza. | En círculo => Eso ocurre si entra perpendicular. | Se frena hasta parar => El campo magnético no hace trabajo.
num: En un selector de velocidades $E=2000$ V/m y $B=0{,}1$ T. ¿A qué velocidad pasan las cargas sin desviarse? | 20000 | m/s => $v=E/B$.
* Un electrón está quieto dentro de un campo magnético. ¿Qué fuerza nota? | ninguna => Hace falta velocidad. | una hacia el polo norte => Eso lo nota un imán. | una que lo hace girar => Solo si ya se mueve.
* Una carga gira en un campo magnético y le doblas la velocidad. ¿Qué cambia? | el radio => Se hace el doble. | el periodo => No depende de la velocidad. | el sentido de giro => Depende del signo de la carga.
? ¿Por qué la fuerza magnética no hace trabajo? :: Porque siempre es perpendicular al desplazamiento.
? ¿Qué trayectoria sigue una carga que entra paralela al campo magnético? :: Una recta: la fuerza es cero porque $\text{sen}\,0=0$.
? ¿Qué hace un selector de velocidades? :: Deja pasar recto solo las cargas que cumplen $v=E/B$.
guia: Un protón entra a $2\cdot10^6$ m/s perpendicular a un campo de 0,1 T. $m=1{,}67\cdot10^{-27}$ kg y $q=1{,}6\cdot10^{-19}$ C.
ver: carga quieta :: El protón, dentro del campo de 0,1 T | + :: La fuerza apunta siempre al centro | + :: $qvB=\dfrac{mv^2}{R}$ | + :: $R\approx0{,}21$ m | rapida :: El doble de rápido, el mismo periodo ^0
paso: ¿Qué trayectoria sigue? | Una circunferencia => La fuerza siempre es perpendicular a la velocidad. | Una parábola => Eso pasa en un campo eléctrico uniforme. | Una recta => Haría falta que entrara paralelo al campo.
paso: ¿Qué ecuación da el radio? | $qvB=\dfrac{mv^2}{R}$ => Fuerza magnética igual a centrípeta. | $qE=\dfrac{mv^2}{R}$ => Aquí no hay campo eléctrico. | $qvB=mg$ => El peso es despreciable.
paso num: ¿Qué radio sale, en metros? Con dos decimales. | 0,21 | m => $R=\dfrac{mv}{qB}=\dfrac{1{,}67\cdot10^{-27}\cdot2\cdot10^6}{1{,}6\cdot10^{-19}\cdot0{,}1}$.
paso: Si entra el doble de rápido, ¿qué le pasa al periodo? | Sigue igual => $T=\dfrac{2\pi m}{qB}$: no depende de $v$. | Se duplica => Lo que se duplica es el radio. | Se reduce a la mitad => El camino también es el doble de largo.
fin: Circunferencia de 21 cm de radio. El periodo, $6{,}6\cdot10^{-7}$ s, es el mismo a cualquier velocidad.

# corrientes | Corrientes que crean campo | Campo electromagnético
idea: Todo cable con corriente es un imán. Si lo enrollas, uno muy bueno.
## Una corriente crea campo
% hilos uno
- Las cargas de un cable se mueven, y eso crea un campo a su alrededor. ^0
- Mano derecha: el pulgar sigue la corriente y los dedos se cierran como el campo. ^0
- Cuanto más lejos del hilo, más débil. ^0
= Hilo recto: $B=\dfrac{\mu_0I}{2\pi d}$
## Enrollar el cable
% dib 100 56 | arco 18 28 9 0 360 tierra & flecha 18 38 18 14 k $\vec B$ & t 18 52 espira | linea 44 18 44 38 tierra & linea 50 18 50 38 tierra & linea 56 18 56 38 tierra & linea 62 18 62 38 tierra & linea 68 18 68 38 tierra & linea 74 18 74 38 tierra & linea 80 18 80 38 tierra & t 62 52 solenoide | flecha 38 23 88 23 k & flecha 38 28 88 28 k $\vec B$ & flecha 38 33 88 33 k :: Dentro, el campo es uniforme y fuerte
- Una espira junta el campo en su centro. ^0
- Muchas vueltas seguidas hacen un **solenoide**. ^1
- Dentro el campo es casi uniforme: se comporta como un imán. ^2
= Centro de una espira: $B=\dfrac{\mu_0I}{2R}$
= Interior de un solenoide: $B=\mu_0\dfrac{N}{L}I$
= Interior de un toro: $B=\dfrac{\mu_0NI}{2\pi r}$
pre: Quieres un imán que se pueda apagar. ¿Qué montas? | Un solenoide con corriente => Sin corriente deja de haber campo. | Una espira sin corriente => Sin corriente no crea ningún campo. | Una carga en reposo => Quieta solo crea campo eléctrico.
## Dos cables se notan
% hilos igual | contrario
- Cada cable está dentro del campo del otro, así que nota una fuerza. ^0
- Corrientes en el **mismo sentido** se atraen. ^0
- En sentidos contrarios, se repelen. ^1
= Fuerza sobre un conductor: $F=ILB\,\text{sen}\,\alpha$
= Fuerza entre dos hilos: $\dfrac FL=\dfrac{\mu_0I_1I_2}{2\pi d}$
ej: Un cable de 50 cm lleva 4 A dentro de un campo de 0,2 T perpendicular a él. ¿Qué fuerza nota? || $F=ILB=4\cdot0{,}5\cdot0{,}2=0{,}4$ N, perpendicular al cable y al campo.
! Confundir la distancia al hilo con el radio de la espira: son fórmulas distintas, una lleva $\pi$ y la otra no.
> Campo creado por dos hilos en un punto: calcula cada uno, dibuja su flecha y suma.
parejas: Quién crea cada campo | hilo recto = círculos a su alrededor ; espira = fuerte en el centro ; solenoide = uniforme dentro ; toro = encerrado en el anillo
escribe: Dos cables paralelos llevan corriente en el mismo sentido. Explica qué fuerza aparece entre ellos. | Cada cable crea un campo $B=\frac{\mu_0I}{2\pi d}$ alrededor ; Ese campo empuja al otro cable: $F=ILB$ ; Con la regla de la mano derecha sale que se atraen ; Con corrientes en sentidos contrarios se repelen
* Dos hilos paralelos llevan corrientes del mismo sentido. ¿Qué les pasa? | Se atraen => Cada uno está en el campo del otro. | Se repelen => Eso es con sentidos contrarios. | Siguen quietos => Cada corriente crea campo a su alrededor.
ver: hilos igual ^0
* Te alejas de un hilo al doble de distancia. ¿Cómo queda el campo? | La mitad => $B$ va con $1/d$, sin cuadrado. | La cuarta parte => Sería así con $1/d^2$. | Igual => Se debilita al alejarse.
num: Un hilo lleva 5 A. ¿Qué campo crea a 10 cm, en microteslas? ($\mu_0=4\pi\cdot10^{-7}$) | 10 | µT => $2\cdot10^{-7}\cdot5/0{,}1=10^{-5}$ T.
* ¿Cómo haces más fuerte el campo de un solenoide? | con más vueltas por metro => También con más corriente. | con el hilo más largo => Lo que cuenta es la densidad de vueltas. | con vueltas más anchas => El radio no aparece en la fórmula.
? ¿Cómo se definía el amperio con dos hilos? :: Como la corriente que, en dos hilos paralelos separados 1 m, produce $2\cdot10^{-7}$ N por metro.
? ¿Cómo son las líneas del campo magnético? :: Cerradas: no hay polos sueltos. Por eso el campo magnético no es conservativo.
? ¿Cómo se usa la regla de la mano derecha en un hilo? :: El pulgar en el sentido de la corriente; los dedos se cierran en el sentido del campo.

# induccion | Mover un imán y hacer corriente | Campo electromagnético
idea: No importa cuánto campo haya, sino que cambie. Y la corriente siempre lleva la contraria.
## Flujo: cuánto campo atraviesa la espira
% dib 100 56 | flecha 8 10 92 10 k & flecha 8 19 92 19 k & flecha 8 28 92 28 k & flecha 8 37 92 37 k & flecha 8 46 92 46 k & a=linea 50 7 50 49 naranja :: De frente al campo la atraviesan 5 líneas | quita a & b=linea 36 13 64 43 naranja :: Inclinada, menos | quita b & linea 28 23.5 72 23.5 naranja :: Paralela al campo, ninguna: flujo cero
- El **flujo** mide cuánto campo atraviesa una superficie. ^0
- Si la espira se inclina, la atraviesan menos líneas. ^1
- Si queda paralela al campo, ninguna. ^2
- $\theta$ es el ángulo entre el campo y la **perpendicular** a la espira. ^2
= Flujo magnético: $\Phi=NBS\cos\theta$
## Mover el imán crea corriente
% iman acerca | quieto | aleja
- Acercas el imán: la aguja se mueve, hay corriente. ^0
- Imán quieto: nada, por muy potente que sea. ^1
- Lo alejas: corriente al revés. ^2
- Lo que cuenta no es el flujo, sino **que cambie**. ^2
= Ley de Faraday-Lenz: $\varepsilon=-\dfrac{d\Phi}{dt}$
## Lenz: siempre a la contra
% iman acerca :: Entra más campo: la bobina empuja en contra | aleja :: Se va el campo: la bobina intenta sostenerlo
- El signo menos dice que la corriente inducida se **opone al cambio**. ^0
- Si el flujo crece, crea un campo contrario. ^0
- Si el flujo baja, crea un campo a favor para mantenerlo. ^1
pre: Acercas el polo norte de un imán a una espira. ¿Qué cara le pone la espira? | Un polo norte => Lo repele: se opone a que el flujo crezca. | Un polo sur => Lo atraería, y ayudaría al cambio. | Ninguno => El flujo está cambiando: hay corriente.
## Una varilla sobre raíles
% dib 100 56 | linea 12 10 92 10 tierra & linea 12 46 92 46 tierra & linea 12 10 12 46 tierra & caja v 38 28 3 40 naranja & T 24 20 × & T 24 36 × & T 60 20 × & T 60 36 × & T 80 20 × & T 80 36 × :: El campo entra en el papel | mueve v 72 28 & flecha 74 28 88 28 verde $v$ :: El circuito encierra cada vez más campo | corre azul 9 14 70,10 12,10 12,46 70,46 70,10 & T 40 28 $\varepsilon=BLv$
- La varilla cierra un circuito con los raíles. ^0
- Al moverla, la superficie crece y el flujo también. ^1
- Aparece corriente mientras se mueve. ^2
= Varilla que se mueve: $\varepsilon=BLv$
! Medir el ángulo con el plano de la espira en lugar de con su normal.
! Olvidar multiplicar por el número de espiras.
> Te piden el sentido de la corriente y que lo justifiques: di si el flujo crece o decrece y hacia dónde debe ir el campo inducido.
clasifica: ¿Hay corriente inducida? | Sí: acercar un imán, girar la espira, deformar la espira ; No: imán quieto dentro, campo uniforme sin giro
escribe: Acercas el polo norte de un imán a una espira. Explica qué corriente aparece y por qué. | El flujo que atraviesa la espira aumenta ; Ley de Faraday: $\varepsilon=-\frac{d\Phi}{dt}$ ; Ley de Lenz: la corriente se opone al cambio y crea un polo norte frente al imán ; Si el imán se para, no hay corriente
* ¿Cuándo aparece una fuerza electromotriz inducida? | Cuando cambia el flujo => Da igual si cambia el campo, la superficie o el ángulo. | Cuando hay un campo fuerte => Un imán quieto no induce nada. | Cuando el circuito está cerrado => Eso hace falta para que circule corriente, pero no basta.
ver: iman quieto :: El imán está dentro, pero quieto | acerca :: Ahora el flujo cambia ^0
num: El flujo pasa de 0,6 a 0,2 Wb en 0,1 s. ¿Qué fuerza electromotriz media aparece, en voltios? | 4 | V => $0{,}4/0{,}1$.
* Alejas el polo norte de un imán de una espira. ¿Qué hace la espira? | lo atrae => Quiere conservar el flujo. | lo repele => Lo haría si se acercara. | nada => El flujo cambia.
* Una varilla sobre raíles se mueve el doble de rápido. ¿Qué pasa con la tensión? | se duplica => $\varepsilon=BLv$. | se cuadruplica => La velocidad no va al cuadrado. | sigue igual => Depende de la velocidad.
? ¿Se induce corriente en una espira que se mueve dentro de un campo uniforme sin girar? :: No: el flujo no cambia.
? ¿En qué unidad se mide el flujo magnético? :: En webers (Wb), que son T·m².
? Si acercas el polo norte de un imán a una espira, ¿qué hace la corriente inducida? :: Crea un campo que se opone al acercamiento: la espira presenta también un polo norte.
? ¿Qué significa el signo menos de la ley de Faraday? :: Es la ley de Lenz: la corriente inducida se opone al cambio de flujo que la produce.
guia: Una bobina de 200 espiras cuadradas de 10 cm de lado está perpendicular a un campo de 0,5 T que se anula en 0,1 s.
ver: dib 100 56 | flecha 10 14 90 14 k & flecha 10 28 90 28 k $\vec B$ & flecha 10 42 90 42 k & linea 50 6 50 50 naranja & t 50 54 200 espiras de 0,01 m² | t 26 21 $\Phi=0{,}005$ Wb en cada una | T 74 21 $\varepsilon=10$ V | t 26 35 la corriente sostiene el campo que se va ^0
paso num: ¿Qué flujo atraviesa cada espira al principio, en webers? | 0,005 | Wb => El lado es 0,1 m, así que $S=0{,}01$ m² y $\Phi=0{,}5\cdot0{,}01$.
paso num: ¿Qué fuerza electromotriz se induce? | 10 | V => $\varepsilon=N\dfrac{|\Delta\Phi|}{\Delta t}=200\cdot\dfrac{0{,}005}{0{,}1}$.
paso: ¿Hacia dónde apunta el campo que crea la corriente inducida? | Igual que el que desaparece => Lenz: el flujo baja, así que intenta mantenerlo. | Contrario al que desaparece => Sería así si el flujo aumentara. | Perpendicular al que desaparece => Así no compensaría nada.
fin: 10 V, con una corriente que intenta sostener el campo que se va.

# alternador | Alternadores y transformadores | Campo electromagnético
idea: Casi toda la electricidad que usas sale de algo que gira.
## El alternador
% alterna
- En una central, algo hace girar una espira dentro de un campo. ^0
- El flujo sube y baja sin parar, así que la corriente cambia de sentido: es **alterna**. ^1
- Un motor hace lo contrario: le das corriente y gira. ^1
@ espira
= Generador de corriente alterna: $\varepsilon=NBS\omega\,\text{sen}(\omega t)$
## El transformador
% dib 100 56 | poli gris 28,8 72,8 72,48 28,48 & poli papel 38,18 62,18 62,38 38,38 & t 50 4 núcleo de hierro | linea 25 22 41 22 naranja & linea 25 28 41 28 naranja & linea 25 34 41 34 naranja & t 12 28 $V_1$, 3 vueltas | linea 59 19 75 19 azul & linea 59 23 75 23 azul & linea 59 27 75 27 azul & linea 59 31 75 31 azul & linea 59 35 75 35 azul & linea 59 39 75 39 azul & t 88 28 $V_2$, 6 vueltas | T 50 28 $V_2=2V_1$ :: El doble de vueltas, el doble de tensión
- Dos bobinas comparten un núcleo de hierro. ^0
- La corriente alterna de la primera crea un flujo que cambia. ^1
- Ese flujo atraviesa la segunda y le induce una tensión. ^2
- Más vueltas, más tensión. Con corriente **continua** no funciona. ^3
= Transformador ideal: $\dfrac{V_1}{V_2}=\dfrac{N_1}{N_2}=\dfrac{I_2}{I_1}$
pre: El cargador del móvil baja la tensión de 230 V a 5 V. ¿Qué bobina tiene menos vueltas? | La de salida => Menos vueltas, menos tensión. | La de entrada => Es la que recibe los 230 V. | Las dos tienen las mismas => La tensión no cambiaría.
## De la central a tu enchufe
% dib 100 56 | ico c 11 16 7 gris factory & poli azul 4,46 4,42 10,42 10,46 & poli rojo 12,46 12,32 18,32 18,46 & linea 18 16 26 16 tinta & bola la 28 52 1.5 azul & t 38 52 tensión & bola lb 55 52 1.5 rojo & t 67 52 corriente :: La central genera corriente alterna | caja t1 30 16 8 14 ambar & t 30 5 sube :: El transformador sube la tensión, y la corriente baja | linea 34 11 48 9 tinta & linea 48 9 67 11 tinta & linea 43 28 48 5 tinta & linea 53 28 48 5 tinta & linea 42 9 54 9 tinta & linea 45 20 51 20 tinta & poli azul 41,46 41,31 47,31 47,46 & poli rojo 49,46 49,43 55,43 55,46 :: Viaja con mucha tensión y poca corriente: los cables casi no se calientan | caja t2 71 16 8 14 ambar & t 71 5 baja & linea 75 16 83 16 tinta & fig h 91 17 15 ambar casa & poli azul 83,46 83,43 89,43 89,46 & poli rojo 91,46 91,33 97,33 97,46 :: Otro la baja antes de entrar en tu casa
- Para la misma potencia, más tensión es menos corriente. ^1
- Y menos corriente es menos calor perdido en los cables: las pérdidas van con $I^2$. ^2
ej: Una bobina de 50 espiras y 20 cm² es perpendicular a un campo que pasa de 0,4 T a 0 en 0,1 s. ¿Qué fuerza electromotriz media se induce? || $\Delta\Phi=50\cdot(0-0{,}4)\cdot20\cdot10^{-4}=-0{,}04$ Wb. $\varepsilon=-\dfrac{\Delta\Phi}{\Delta t}=0{,}4$ V
! Usar un transformador con corriente continua: sin flujo que cambie, no hay tensión en la salida.
> Tensión máxima de un alternador, o número de vueltas de un transformador.
orden: De la central a tu enchufe | alternador > transformador que eleva la tensión > línea de alta tensión > transformador que la baja > enchufe
escribe: Explica por qué la electricidad se transporta a alta tensión y qué papel tiene el transformador. | La potencia es $P=VI$: con más tensión hace falta menos corriente ; En el cable se pierde $I^2R$, así que baja mucho la pérdida ; El transformador cambia la tensión según las vueltas: $\frac{V_1}{V_2}=\frac{N_1}{N_2}$ ; Solo funciona con corriente alterna, porque necesita un flujo que cambie
* ¿Por qué se transporta la electricidad a alta tensión? | Para perder menos calor => Más tensión es menos corriente, y el calor va con $I^2$. | Para que llegue antes => La tensión no cambia la rapidez de llegada. | Para generar más energía => El transformador no crea energía.
num: Un transformador tiene 1000 vueltas en la entrada, a 230 V, y 50 en la salida. ¿Qué tensión sale? | 11,5 | V => $V_2=230\cdot\dfrac{50}{1000}$.
* ¿Qué pasa si conectas un transformador a una pila? | Sale tensión cero => El flujo no cambia, así que no hay inducción. | Sale más tensión => Con corriente continua no transforma nada. | Sale la misma tensión => Las dos bobinas no están conectadas.
* Un alternador gira al doble de velocidad. ¿Qué le pasa a su tensión máxima? | se duplica => Lleva $\omega$ en la fórmula. | sigue igual => Solo cambiaría la frecuencia. | baja a la mitad => Crece con la velocidad.
* Un transformador ideal baja la tensión diez veces. ¿Qué le pasa a la corriente? | sube diez veces => La potencia es la misma. | baja diez veces => Perdería potencia. | se queda igual => Cambia al revés que la tensión.
? ¿Por qué se transporta la electricidad a alta tensión? :: Para la misma potencia hace falta menos corriente, y las pérdidas por calor dependen de $I^2$.
? ¿Qué diferencia un motor de un alternador? :: El motor recibe corriente y gira; el alternador gira y da corriente.
? ¿Por qué un transformador no funciona con corriente continua? :: Porque el flujo no cambia y no induce nada en la segunda bobina.

# mas | Ir y volver: el movimiento armónico | Vibraciones y ondas
idea: Estira un muelle y suelta. La posición dibuja un seno.
## Ir y volver
% muelle v
- La masa va y viene entre $-A$ y $A$. $A$ es la **amplitud**. ^0
- Siempre tarda lo mismo en repetir: el **periodo** $T$. ^0
- Pasa por el centro a toda velocidad y se para un instante en los extremos. ^1
= Pulsación: $\omega=\dfrac{2\pi}{T}=2\pi f$
## Por qué vuelve
% muelle f
- Si estiras el muelle, tira hacia el centro. Si lo comprimes, empuja hacia el centro. ^1
- Cuanto más lejos, más fuerza. Eso define el movimiento armónico simple. ^1
- La aceleración también apunta al centro: por eso lleva el signo menos. ^1
= Fuerza recuperadora: $F=-kx$
= Aceleración: $a=-\omega^2x$
pre: Un bloque en un muelle pasa por el centro. ¿Cuánto vale su aceleración? | Cero => En el centro el muelle no tira. | La máxima => Eso es en los extremos. | Lo mismo que siempre => Cambia con la distancia al centro.
## La posición es un seno
% graf -0.4 13.2 -1.7 1.7 | f sin(x) :: $x(t)$: dónde está en cada momento | p 1.571 amplitud :: Lo más que se aparta | p 7.854 un periodo después :: De una cresta a la siguiente pasa $T$ | tan 3.1416 aquí va más rápido :: La velocidad es la pendiente
- Dibuja dónde está la masa en cada momento y sale una onda. ^0
- La altura es la amplitud. ^1
- De cresta a cresta pasa un periodo. ^2
- La velocidad es la pendiente: máxima al cruzar el centro. ^3
@ muelle
= Posición: $x=A\,\operatorname{sen}(\omega t+\varphi_0)$
= Velocidad: $v=A\omega\cos(\omega t+\varphi_0)=\pm\omega\sqrt{A^2-x^2}$
! Usar grados en la calculadora: en $\operatorname{sen}(\omega t)$ siempre radianes.
! Sustituir $A$ en centímetros.
> Escribir la ecuación $x(t)$ con los datos: amplitud, pulsación y fase inicial.
escribe: Un cuerpo oscila con amplitud 5 cm y periodo 2 s, y sale del centro. Escribe su ecuación y halla la velocidad máxima. | $\omega=\frac{2\pi}{T}=\pi\ \text{rad/s}$ ; $x=0{,}05\,\operatorname{sen}(\pi t)$, en metros ; $v_{máx}=A\omega=0{,}157\ \text{m/s}$ ; Es máxima en el centro, y la aceleración, en los extremos
num: Una masa tarda 0,5 s en ir y volver. ¿Cuál es su frecuencia? | 2 | Hz => $1/0{,}5$.
* En $x=0{,}1\,\text{sen}(20t)$, ¿cuánto vale la velocidad máxima? | 2 m/s => $A\omega=0{,}1\cdot20$. | 0,1 m/s => Es la amplitud, en metros. | 40 m/s => $A\omega^2$ es la aceleración, en m/s².
* La masa está a la derecha del centro. ¿Hacia dónde apunta la aceleración? | hacia la izquierda => Siempre hacia el centro. | hacia la derecha => Se alejaría sin volver. | hacia ningún lado => Solo es cero en el centro.
* ¿Qué distancia recorre la masa en un periodo completo? | $4A$ => Ida y vuelta, dos veces la amplitud a cada lado. | $2A$ => Es de un extremo al otro. | $A$ => Es del centro a un extremo.
? ¿Qué condición define un movimiento armónico simple? :: Que la fuerza sea proporcional al desplazamiento y de sentido contrario: $F=-kx$.
? ¿Cuánto vale la velocidad máxima en un movimiento armónico simple? :: $A\omega$, y la alcanza en el centro.
? ¿Qué es la amplitud de un movimiento armónico? :: Lo máximo que se aparta del centro.
guia: Una masa de 0,2 kg oscila con amplitud 5 cm y frecuencia 2 Hz. En $t=0$ está en el extremo positivo.
ver: graf -0.05 1.05 -1.7 1.7 | f cos(12.566*x) :: Empieza arriba del todo | p 0.5 $T=0{,}5$ s :: $\omega=4\pi$ rad/s | p 0 empieza en $A$ :: Fase inicial $\pi/2$ | tan 0.125 el más rápido :: $A\omega\approx0{,}63$ m/s ^0
paso: ¿Cuánto vale $\omega$? | $4\pi$ rad/s => $\omega=2\pi f$, con $f=2$ Hz. | $2$ rad/s => Eso es la frecuencia en hercios. | $\pi$ rad/s => Has dividido entre 2 en vez de multiplicar.
paso: ¿Qué fase inicial lleva la función seno? | $\pi/2$ => $\operatorname{sen}(\pi/2)=1$: empieza en $x=A$. | $0$ => Empezaría en el centro. | $\pi$ => Empezaría en el centro, hacia el otro lado.
paso num: ¿Qué velocidad máxima alcanza, en m/s? Con dos decimales. | 0,63 | m/s => $A\omega=0{,}05\cdot4\pi$.
fin: $x=0{,}05\,\operatorname{sen}(4\pi t+\pi/2)$ m, con una energía de $\frac12m\omega^2A^2\approx0{,}039$ J.

# energia-mas | Energía, muelles y péndulos | Vibraciones y ondas
idea: La energía va de la velocidad al muelle y vuelve, sin perderse.
## Centro y extremos
% tabla Lugar ; Velocidad ; Aceleración ; Energía / Centro ; Máxima, $A\omega$ ; Cero ; Toda cinética / Extremos ; Cero ; Máxima, $A\omega^2$ ; Toda potencial | fila 1 Pasa a toda velocidad y sin fuerza | fila 2 Se para, pero el muelle tira al máximo
- En el centro la velocidad es máxima y la fuerza es cero. ^1
- En los extremos, justo al revés. ^2
## La energía va y viene
% muelle e
- En los extremos toda la energía es potencial. ^1
- En el centro toda es cinética. ^1
- La suma no cambia y depende del **cuadrado** de la amplitud. ^1
= Energía: $E=\dfrac12kA^2=\dfrac12kx^2+\dfrac12mv^2$
pre: En cierto punto, un tercio de la energía del muelle es potencial. ¿Cuánta es cinética? | Dos tercios => La suma no cambia nunca. | Un tercio => Faltaría un tercio de la energía. | Nada => Solo es cero en los extremos.
## Muelle y péndulo
% pendulo 1 4
- En un muelle, más masa es más lento, y más rigidez es más rápido. ^0
- En un péndulo solo importan la longitud y la gravedad. ^1
- Ni la amplitud ni la masa cambian el periodo del péndulo, si oscila poco. ^1
= Muelle: $\omega=\sqrt{\dfrac{k}{m}},\quad T=2\pi\sqrt{\dfrac{m}{k}}$
= Péndulo (ángulos pequeños): $T=2\pi\sqrt{\dfrac{L}{g}}$
ej: Un muelle de $k=50$ N/m sostiene 0,5 kg. ¿Con qué frecuencia oscila? || $\omega=\sqrt{\dfrac{50}{0{,}5}}=10$ rad/s, así que $f=\dfrac{\omega}{2\pi}\approx1{,}6$ Hz.
! Meter la masa en el periodo de un péndulo: solo cuentan la longitud y la gravedad.
> Suele caer deducir la ecuación a partir de una gráfica o de las condiciones iniciales, y el reparto de energía.
clasifica: ¿Dónde es máxima? | En el centro: velocidad, energía cinética ; En los extremos: aceleración, fuerza, energía potencial
escribe: ¿En qué punto de la oscilación de un muelle son iguales la energía cinética y la potencial? | La energía total es constante: $\frac12kA^2$ ; La potencial es $\frac12kx^2$ y tiene que ser la mitad ; $x=\frac{A}{\sqrt2}\approx0{,}71A$, a los dos lados del centro ; En el centro todo es cinética, y en los extremos, potencial
* Duplicas la amplitud de un muelle. ¿Qué le pasa a su energía? | Se multiplica por 4 => Depende de $A^2$. | Se multiplica por 2 => Sería así si dependiera de $A$. | Sigue igual => Lo que no cambia es el periodo.
ver: muelle e ^1
* Llevas un péndulo a la Luna, donde hay menos gravedad. ¿Cómo oscila? | Más despacio => $T=2\pi\sqrt{L/g}$: con menos $g$, más periodo. | Más deprisa => Hay menos fuerza que lo devuelva al centro. | Igual que en la Tierra => El periodo depende de $g$.
num: Un péndulo de 1 m tarda 2 s en ir y volver. ¿Cuánto tarda uno de 4 m? | 4 | s => El periodo va con la raíz de la longitud: $\sqrt4=2$ veces más.
* ¿En qué punto es máxima la aceleración? | En los extremos => $a=-\omega^2x$: crece con la distancia al centro. | En el centro => Ahí la fuerza es cero. | Es igual en todos => Solo sería así con una fuerza constante.
* Llevas un muelle con una masa a la Luna. ¿Cómo cambia su periodo? | sigue igual => Depende de la masa y de $k$. | se alarga => Eso le pasa al péndulo. | se acorta => La gravedad no entra en la fórmula.
? ¿En qué punto son iguales la energía cinética y la potencial en un muelle? :: En $x=\pm A/\sqrt2$.
? ¿De qué depende el periodo de un péndulo que oscila poco? :: De su longitud y de la gravedad. No depende de la masa ni de la amplitud.
? ¿Qué le pasa al periodo de un muelle si le cuelgas cuatro veces más masa? :: Se duplica, porque $T=2\pi\sqrt{m/k}$.

# movimiento-ondulatorio | Qué es una onda y cómo se escribe | Vibraciones y ondas
idea: Avanza la forma, no la cuerda. Una sola ecuación lo cuenta todo.
## Avanza la forma, no la cuerda
% onda viaja | punto | long
- Sacudes una cuerda y la forma viaja hasta el final. ^0
- Fíjate en un punto: sube y baja, pero **no avanza**. ^1
- Si vibra de lado respecto al avance, la onda es **transversal**: la luz, una cuerda. ^1
- Si vibra en la misma dirección, es **longitudinal**: el sonido. ^2
@ olas
## Las medidas de una onda
% onda viaja | amplitud | lambda | punto
- **Amplitud** $A$: lo que se aparta del centro. ^1
- **Longitud de onda** $\lambda$: de una cresta a la siguiente. ^2
- **Periodo** $T$: lo que tarda un punto en subir, bajar y volver. **Frecuencia**: las veces por segundo. ^3
- En un periodo, la onda avanza justo una longitud de onda. ^3
= Velocidad de propagación: $v=\lambda f=\dfrac{\lambda}{T}$
pre: Una onda tiene un periodo de 2 s. ¿Cuánto avanza en ese tiempo? | Una longitud de onda => Un periodo, una longitud de onda: siempre. | Dos longitudes de onda => Los 2 s son un solo periodo. | Una amplitud => La amplitud mide hacia los lados.
## Leer la ecuación
% formula y=\p1{A}\,\operatorname{sen}(\p2{\omega}\,t\p3{-}\p4{k}\,x) | amplitud ; pulsación: $2\pi f$ ; signo contrario: va hacia la derecha ; número de onda: $2\pi/\lambda$
- Lo que multiplica al seno es la amplitud. ^1
- Junto a $t$ está $\omega$: de ahí sale la frecuencia. ^2
- Signos **opuestos**: va hacia la derecha. Iguales: hacia la izquierda. ^3
- Junto a $x$ está $k$: de ahí sale la longitud de onda. ^4
= Onda armónica: $y(x,t)=A\,\text{sen}(\omega t\mp kx+\varphi_0)$
= Número de onda y pulsación: $k=\dfrac{2\pi}{\lambda},\quad\omega=\dfrac{2\pi}{T}=2\pi f$
! Confundir la velocidad de propagación con la de vibración.
> Te dan la ecuación y sacas amplitud, frecuencia, longitud de onda y velocidad.
clasifica: Tipos de onda | Mecánicas: sonido, cuerda, sismo ; Electromagnéticas: luz, radio, rayos X
escribe: Una onda es $y=0{,}02\,\operatorname{sen}(4\pi t-2\pi x)$ en unidades del SI. Halla sus características. | Amplitud, 0,02 m ; $\omega=4\pi$: $f=2$ Hz y $T=0{,}5$ s ; $k=2\pi$: $\lambda=1$ m ; $v=\lambda f=2$ m/s, y avanza hacia las $x$ positivas por el signo menos
* Un corcho flota en el mar y pasa una ola. ¿Qué hace el corcho? | Sube y baja en el sitio => La onda lleva energía, no materia. | Viaja con la ola hasta la orilla => El agua solo oscila. | Se queda quieto => La ola le da energía y lo mueve.
ver: onda punto ^0
num: Una onda tiene 0,5 m de longitud de onda y 10 Hz de frecuencia. ¿A qué velocidad va? | 5 | m/s => $v=\lambda f$.
* En $y=0{,}1\,\text{sen}(8\pi t-2\pi x)$, ¿hacia dónde va la onda? | hacia la derecha => $t$ y $x$ llevan signos opuestos. | hacia la izquierda => Tendrían el mismo signo. | hacia arriba => Los puntos suben, la onda avanza.
num: En $y=0{,}1\,\text{sen}(8\pi t-2\pi x)$, ¿cuánto vale la longitud de onda, en metros? | 1 | m => $2\pi/k=2\pi/2\pi$.
? ¿Qué diferencia una onda transversal de una longitudinal? :: En la transversal se vibra perpendicular a la propagación (luz, cuerda); en la longitudinal, en la misma dirección (sonido).
? En la ecuación de una onda, ¿cómo sabes hacia dónde va? :: Si los signos de $\omega t$ y $kx$ son opuestos, hacia la derecha; si son iguales, hacia la izquierda.
? ¿Qué transporta una onda? :: Energía, sin transportar materia.
guia: Una onda viaja por una cuerda: $y=0{,}02\,\operatorname{sen}(4\pi t-2\pi x)$, en unidades del SI.
ver: formula y=\p1{0{,}02}\,\operatorname{sen}(\p4{4\pi}t\p2{-}\p3{2\pi}x) | la amplitud: 2 cm ; signos opuestos: hacia la derecha ; $k=2\pi$, luego $\lambda=1$ m ; $v=\omega/k=2$ m/s ^0
paso: ¿Hacia dónde va? | Hacia la derecha => Signos opuestos delante de $t$ y de $x$. | Hacia la izquierda => Sería con el mismo signo. | Se queda en el sitio => Una estacionaria sería un producto.
paso num: ¿Cuánto mide la longitud de onda? | 1 | m => $k=2\pi/\lambda=2\pi$.
paso num: ¿A qué velocidad se propaga? | 2 | m/s => $v=\dfrac{\omega}{k}=\dfrac{4\pi}{2\pi}$.
fin: Onda de 1 m y 2 Hz que va a 2 m/s, mientras cada punto llega como mucho a $A\omega\approx0{,}25$ m/s.

# fase-onda | Puntos que vibran y cambios de medio | Vibraciones y ondas
idea: Una cosa es lo rápido que va la ola y otra lo rápido que sube el corcho.
## Dos velocidades distintas
% onda viaja :: La onda avanza siempre igual de rápido: $v=\lambda f$ | punto :: El punto solo sube y baja: rápido en el centro, parado arriba y abajo
- La onda avanza siempre igual de rápido en el mismo medio. ^0
- Un punto de la cuerda va rápido en el centro y se para arriba y abajo. ^1
- La de un punto sale de derivar $y$ respecto al tiempo. ^1
## Puntos que van a la vez
% graf -0.4 13.2 -1.7 1.7 | f sin(x) :: La onda, en una foto | p 1.571 A & p 7.854 B :: A y B, en fase: separados una $\lambda$ | ! f sin(x) & p 1.571 A & p 4.712 C :: A y C, en oposición: separados media $\lambda$
- Dos puntos separados una longitud de onda hacen lo mismo a la vez: están **en fase**. ^1
- Si los separa media longitud de onda, hacen lo contrario: **oposición de fase**. ^2
= Diferencia de fase: $\Delta\varphi=k\,\Delta x$
pre: Dos boyas están separadas media longitud de onda. Una está arriba del todo. ¿Y la otra? | Abajo del todo => Están en oposición de fase. | Arriba del todo => Haría falta una longitud de onda entera. | En el centro => Eso es con un cuarto de longitud de onda.
## Al cambiar de medio
% dib 100 56 | poli suave 50,4 96,4 96,46 50,46 :: Una onda pasa a un medio más lento | curva azul 6,25 10,17 14,25 18,33 22,25 26,17 30,25 34,33 38,25 42,17 46,25 50,33 | curva azul 50,33 52,25 54,17 56,25 58,33 60,25 62,17 64,25 66,33 68,25 70,17 72,25 74,33 76,25 78,17 80,25 82,33 84,25 86,17 88,25 90,33 :: Las crestas se juntan | T 50 52 $f$ es la misma a los dos lados
- La **frecuencia** no cambia: la decide quien agita la cuerda. ^3
- Si la velocidad baja, la longitud de onda se acorta. ^2
ej: Una onda de 10 Hz va a 5 m/s y pasa a un medio donde va a 3 m/s. ¿Cuánto mide antes y después? || Antes, $\lambda=\dfrac{5}{10}=0{,}5$ m. Después, $\lambda=\dfrac{3}{10}=0{,}3$ m. La frecuencia sigue siendo 10 Hz.
! Dejar la calculadora en grados: las fases van en radianes.
> Te darán la gráfica o la ecuación y habrá que sacar todo lo demás, incluida la diferencia de fase entre dos puntos: $\Delta\varphi=k\,\Delta x$.
clasifica: Al cambiar de medio | Cambia: velocidad, longitud de onda ; No cambia: frecuencia, periodo
escribe: Explica qué cambia y qué no cuando una onda pasa a otro medio. | La frecuencia no cambia: la marca quien la produce ; La velocidad depende del medio ; Como $v=\lambda f$, la longitud de onda cambia igual que la velocidad ; La velocidad de la onda no es la de vibración de cada punto
* Una onda de radio pasa del aire al agua. ¿Qué magnitud no cambia? | La frecuencia => La fija quien emite. | La velocidad => Depende del medio. | La longitud de onda => Cambia con la velocidad.
* Dos puntos están separados media longitud de onda. ¿Cómo oscilan? | En oposición => Cuando uno está arriba, el otro está abajo. | En fase => Para eso hace falta una longitud entera. | Con frecuencias distintas => Toda la onda tiene la misma frecuencia.
* ¿Dónde va más rápido un punto de la cuerda? | al cruzar el centro => Arriba y abajo se para. | en lo más alto => Ahí su velocidad es cero. | en todos igual => La que no cambia es la de la onda.
* Una ola pasa a una zona donde va más despacio. ¿Qué le ocurre a su longitud de onda? | se acorta => La frecuencia se mantiene. | se alarga => Ocurriría si fuera más deprisa. | sigue igual => La que no cambia es la frecuencia.
? ¿Qué distancia separa dos puntos consecutivos en fase? :: Una longitud de onda.
? ¿Qué magnitud no cambia cuando una onda pasa a otro medio? :: La frecuencia.
? ¿Qué diferencia hay entre la velocidad de una onda y la de un punto de la cuerda? :: La de la onda es constante, $v=\lambda f$; la del punto cambia y como mucho vale $A\omega$.

# sonido | El sonido y los decibelios | Vibraciones y ondas
idea: Aire que se aprieta y se separa. El oído cuenta multiplicaciones, no sumas.
## El sonido es aire que va y viene
% onda long :: Zonas apretadas y zonas sueltas que avanzan
- Un altavoz empuja el aire: unas capas se aprietan y otras se separan. ^0
- El aire no viaja hasta ti. Lo que llega es la vibración. ^0
- Es una onda **longitudinal** y necesita un medio: en el vacío no hay sonido. ^0
## Se reparte y se debilita
% dib 100 56 | ico a 12 28 5 ambar volume-2 | arco 12 28 16 -45 45 k & t 26 50 1 m | arco 12 28 32 -45 45 k & t 45 50 2 m :: Al doble de distancia, cuatro veces más superficie | arco 12 28 64 -26 26 k & t 78 54 4 m :: La misma energía, cada vez más repartida
- El sonido sale en todas direcciones, como una esfera que crece. ^1
- Al doble de distancia, la misma energía cubre **cuatro** veces más superficie. ^2
- Por eso la intensidad baja con el cuadrado de la distancia. ^3
= Intensidad de un foco puntual: $I=\dfrac{P}{4\pi r^2}$
## Decibelios: contar ceros
% escala 0 130 dB | 0 umbral ; 30 susurro ; 60 conversación ; 90 tráfico fuerte ; 120 dolor
- El oído nota desde $10^{-12}$ hasta 1 W/m²: demasiados ceros. ^0
- La escala en decibelios cuenta multiplicaciones: cada **10 dB** es 10 veces más intensidad. ^2
- Entre un susurro y el dolor hay 90 dB: mil millones de veces más. ^4
= Nivel de intensidad: $\beta=10\log\dfrac{I}{I_0}$ con $I_0=10^{-12}\ \text{W/m}^2$
pre: Un ruido pasa de 60 a 80 dB. ¿Cuánto ha crecido la intensidad? | 100 veces => Dos saltos de 10 dB: 10 por 10. | 20 veces => Los decibelios cuentan multiplicaciones, no sumas. | 2 veces => Cada 10 dB ya son 10 veces más.
## Dos altavoces no son el doble de decibelios
% dib 100 56 | linea 3 44 97 44 tinta & poli naranja 9,44 9,40.8 17,40.8 17,44 & poli azul 19,44 19,17 27,17 27,44 & t 18 12 60 dB & t 18 49 1 altavoz :: En naranja, la intensidad. En azul, los decibelios | poli naranja 41,44 41,37.6 49,37.6 49,44 & poli azul 51,44 51,15.6 59,15.6 59,44 & t 50 11 63 dB & t 50 49 2 altavoces :: La intensidad se dobla. Los decibelios suben solo 3 | poli naranja 73,44 73,12 81,12 81,44 & poli azul 83,44 83,12.5 91,12.5 91,44 & t 82 7 70 dB & t 82 49 10 altavoces :: Diez veces más intensidad son solo 10 decibelios más
- Con dos focos independientes se suma la **intensidad**, no los decibelios. ^1
- El doble de intensidad son solo unos 3 dB más. ^1
- Diez veces más, 10 dB más. ^2
ej: A 2 m de un altavoz se miden 80 dB. ¿Cuántos se miden a 20 m? || La distancia se multiplica por 10, así que la intensidad se divide entre 100. $\Delta\beta=10\log\dfrac1{100}=-20$ dB, luego quedan 60 dB.
## Fuerte, agudo, distinto
% dib 100 56 | curva azul 6.0,13.0 7.1,11.5 8.2,10.4 9.4,10.0 10.5,10.4 11.6,11.5 12.8,13.0 13.9,14.5 15.0,15.6 16.1,16.0 17.2,15.6 18.4,14.5 19.5,13.0 20.6,11.5 21.8,10.4 22.9,10.0 24.0,10.4 25.1,11.5 26.2,13.0 27.4,14.5 28.5,15.6 29.6,16.0 30.8,15.6 31.9,14.5 33.0,13.0 34.1,11.5 35.2,10.4 36.4,10.0 37.5,10.4 38.6,11.5 39.8,13.0 40.9,14.5 42.0,15.6 43.1,16.0 44.2,15.6 45.4,14.5 46.5,13.0 47.6,11.5 48.8,10.4 49.9,10.0 51.0,10.4 52.1,11.5 53.2,13.0 54.4,14.5 55.5,15.6 56.6,16.0 57.8,15.6 58.9,14.5 60.0,13.0 & curva azul 6.0,35.0 7.1,30.5 8.2,27.2 9.4,26.0 10.5,27.2 11.6,30.5 12.8,35.0 13.9,39.5 15.0,42.8 16.1,44.0 17.2,42.8 18.4,39.5 19.5,35.0 20.6,30.5 21.8,27.2 22.9,26.0 24.0,27.2 25.1,30.5 26.2,35.0 27.4,39.5 28.5,42.8 29.6,44.0 30.8,42.8 31.9,39.5 33.0,35.0 34.1,30.5 35.2,27.2 36.4,26.0 37.5,27.2 38.6,30.5 39.8,35.0 40.9,39.5 42.0,42.8 43.1,44.0 44.2,42.8 45.4,39.5 46.5,35.0 47.6,30.5 48.8,27.2 49.9,26.0 51.0,27.2 52.1,30.5 53.2,35.0 54.4,39.5 55.5,42.8 56.6,44.0 57.8,42.8 58.9,39.5 60.0,35.0 & ico a 76 13 5 azul volume-1 & ico b 76 35 5 azul volume-2 & t 90 13 flojo & t 90 35 fuerte :: Intensidad: la altura de la onda | ! curva rojo 6.0,13.0 7.1,11.4 8.2,10.0 9.4,8.8 10.5,7.8 11.6,7.2 12.8,7.0 13.9,7.2 15.0,7.8 16.1,8.8 17.2,10.0 18.4,11.4 19.5,13.0 20.6,14.6 21.8,16.0 22.9,17.2 24.0,18.2 25.1,18.8 26.2,19.0 27.4,18.8 28.5,18.2 29.6,17.2 30.8,16.0 31.9,14.6 33.0,13.0 34.1,11.4 35.2,10.0 36.4,8.8 37.5,7.8 38.6,7.2 39.8,7.0 40.9,7.2 42.0,7.8 43.1,8.8 44.2,10.0 45.4,11.4 46.5,13.0 47.6,14.6 48.8,16.0 49.9,17.2 51.0,18.2 52.1,18.8 53.2,19.0 54.4,18.8 55.5,18.2 56.6,17.2 57.8,16.0 58.9,14.6 60.0,13.0 & curva rojo 6.0,35.0 6.8,31.5 7.5,29.3 8.3,29.3 9.1,31.5 9.9,35.0 10.6,38.5 11.4,40.7 12.2,40.7 12.9,38.5 13.7,35.0 14.5,31.5 15.3,29.3 16.0,29.3 16.8,31.5 17.6,35.0 18.3,38.5 19.1,40.7 19.9,40.7 20.7,38.5 21.4,35.0 22.2,31.5 23.0,29.3 23.7,29.3 24.5,31.5 25.3,35.0 26.1,38.5 26.8,40.7 27.6,40.7 28.4,38.5 29.1,35.0 29.9,31.5 30.7,29.3 31.5,29.3 32.2,31.5 33.0,35.0 33.8,38.5 34.5,40.7 35.3,40.7 36.1,38.5 36.9,35.0 37.6,31.5 38.4,29.3 39.2,29.3 39.9,31.5 40.7,35.0 41.5,38.5 42.3,40.7 43.0,40.7 43.8,38.5 44.6,35.0 45.3,31.5 46.1,29.3 46.9,29.3 47.7,31.5 48.4,35.0 49.2,38.5 50.0,40.7 50.7,40.7 51.5,38.5 52.3,35.0 53.1,31.5 53.8,29.3 54.6,29.3 55.4,31.5 56.1,35.0 56.9,38.5 57.7,40.7 58.5,40.7 59.2,38.5 60.0,35.0 & ico c 76 13 5 rojo drum & ico d 76 35 5 rojo bell & t 90 13 grave & t 90 35 agudo :: Tono: cuántas ondas caben en un segundo | ! curva verde 6.0,13.0 7.1,10.5 8.2,8.4 9.4,7.0 10.5,6.5 11.6,7.0 12.8,8.4 13.9,10.5 15.0,13.0 16.1,15.5 17.2,17.6 18.4,19.0 19.5,19.5 20.6,19.0 21.8,17.6 22.9,15.5 24.0,13.0 25.1,10.5 26.2,8.4 27.4,7.0 28.5,6.5 29.6,7.0 30.8,8.4 31.9,10.5 33.0,13.0 34.1,15.5 35.2,17.6 36.4,19.0 37.5,19.5 38.6,19.0 39.8,17.6 40.9,15.5 42.0,13.0 43.1,10.5 44.2,8.4 45.4,7.0 46.5,6.5 47.6,7.0 48.8,8.4 49.9,10.5 51.0,13.0 52.1,15.5 53.2,17.6 54.4,19.0 55.5,19.5 56.6,19.0 57.8,17.6 58.9,15.5 60.0,13.0 & curva verde 6.0,33.5 6.8,29.9 7.5,27.9 8.3,27.9 9.1,29.6 9.9,31.7 10.6,33.2 11.4,33.6 12.2,32.9 12.9,32.0 13.7,31.7 14.5,32.5 15.3,34.1 16.0,35.9 16.8,37.3 17.6,38.1 18.3,38.6 19.1,39.4 19.9,40.5 20.7,41.8 21.4,42.3 22.2,41.4 23.0,38.8 23.7,34.9 24.5,31.0 25.3,28.3 26.1,27.7 26.8,28.9 27.6,31.0 28.4,32.9 29.1,33.6 29.9,33.2 30.7,32.2 31.5,31.7 32.2,32.1 33.0,33.5 33.8,35.3 34.5,36.9 35.3,37.9 36.1,38.5 36.9,39.1 37.6,40.1 38.4,41.4 39.2,42.3 39.9,41.9 40.7,39.8 41.5,36.3 42.3,32.2 43.0,29.0 43.8,27.6 44.6,28.3 45.3,30.3 46.1,32.3 46.9,33.5 47.7,33.4 48.4,32.5 49.2,31.8 50.0,31.8 50.7,33.0 51.5,34.7 52.3,36.5 53.1,37.6 53.8,38.3 54.6,38.8 55.4,39.7 56.1,41.0 56.9,42.1 57.7,42.2 58.5,40.7 59.2,37.6 60.0,33.5 & ico e 76 13 5 verde wind & ico f 76 35 5 verde guitar & t 90 13 flauta & t 90 35 guitarra :: Timbre: la forma. La misma nota, otro instrumento
- **Intensidad**: más amplitud, más fuerte. ^0
- **Tono**: más frecuencia, más agudo. ^1
- **Timbre**: la forma de la onda distingue un instrumento de otro. ^2
! Sumar decibelios: 60 dB más 60 dB son unos 63 dB, no 120.
! Usar logaritmo neperiano en lugar de decimal.
> Aparece mucho: dos focos iguales sonando a la vez, o a qué distancia deja de oírse un sonido.
parejas: Lo que oyes, con lo que cambia en la onda | más fuerte = amplitud ; más agudo = frecuencia ; otro instrumento = forma de la onda
escribe: Un altavoz da 60 dB a cierta distancia. ¿Cuántos decibelios dan diez altavoces iguales? Razónalo. | Las intensidades se suman, los decibelios no ; La intensidad se multiplica por 10 ; $\beta=10\log\frac{I}{I_0}$ sube $10\log10=10$ dB ; Son 70 dB, no 600
* Dos altavoces iguales dan 60 dB cada uno. ¿Cuánto dan juntos? | 63 dB => El doble de intensidad son 3 dB más. | 120 dB => Los decibelios no se suman. | 60 dB => Se nota, aunque poco.
num: Un sonido tiene una intensidad de $10^{-6}$ W/m². ¿Cuántos decibelios son? | 60 | dB => $10\log\dfrac{10^{-6}}{10^{-12}}=10\cdot6$.
* Cantas la misma nota más fuerte. ¿Qué cambia en la onda? | La amplitud => Más amplitud, más intensidad. | La frecuencia => Entonces cambiaría la nota. | La velocidad => La fija el aire.
num: Te alejas de un altavoz al triple de distancia. ¿Entre cuánto se divide la intensidad? | 9 | => Va con el cuadrado de la distancia.
* Un piano y un violín tocan la misma nota con la misma fuerza. ¿Qué los distingue? | el timbre => La forma de la onda. | el tono => La nota es la misma. | la intensidad => Suenan igual de fuerte.
? ¿Qué intensidad corresponde a 0 dB? :: $10^{-12}$ W/m², el umbral de audición.
? ¿Qué determina el tono de un sonido? :: La frecuencia. La intensidad depende de la amplitud y el timbre, de la forma de la onda.
? ¿Qué es la resonancia? :: Que un sistema oscile con mucha amplitud cuando le llega su frecuencia propia, como un columpio empujado a ritmo.
? ¿Cuántos decibelios suben si la intensidad se multiplica por 100? :: 20 dB: 10 por cada vez que se multiplica por 10.

# interferencias | Interferencias, ondas quietas y Doppler | Vibraciones y ondas
idea: Dos ondas pueden sumar silencio. Y una ambulancia canta otra nota cuando se va.
## Dos ondas se encuentran
% fase 0 :: Llegan a la vez: se refuerzan | 180 :: Llegan al revés: se anulan | 90 :: En los demás casos, algo intermedio
- Cuando dos ondas coinciden, se **suman**. ^0
- Si llega cresta con cresta, el resultado es el doble: interferencia **constructiva**. ^0
- Si llega cresta con valle, se restan, y si son iguales se anulan: interferencia **destructiva**. ^1
- Así funcionan los auriculares con cancelación de ruido. ^1
= Interferencia: constructiva si $\Delta r=n\lambda$; destructiva si $\Delta r=(2n+1)\dfrac{\lambda}{2}$
ej: Dos altavoces acompasados emiten a 680 Hz. Estás a 3 m de uno y a 3,25 m del otro. ¿Qué oyes? ($v=340$ m/s) || $\lambda=\dfrac{340}{680}=0{,}5$ m. La diferencia de caminos es $0{,}25$ m, media longitud de onda: se anulan y apenas oyes nada.
## Ondas que no avanzan
% esta 1 | 2 | 3
- En una cuerda de guitarra la onda rebota y se suma consigo misma. ^0
- Hay puntos que no se mueven nunca, los **nodos**, y otros que se mueven al máximo, los **vientres**. ^1
- Solo caben las ondas que encajan entre los dos extremos. ^2
= Cuerda fija por los dos extremos: $\lambda_n=\dfrac{2L}{n}$
## Doblar la esquina
% dib 100 56 | linea 10 8 10 48 k & linea 18 8 18 48 k & linea 26 8 26 48 k & linea 34 8 34 48 k :: Una onda llega a una pared con un hueco | poli tinta 44,2 47,2 47,23 44,23 & poli tinta 44,33 47,33 47,54 44,54 | arco 47 28 9 -80 80 k & arco 47 28 18 -75 75 k & arco 47 28 27 -62 62 k & arco 47 28 36 -45 45 k :: Al pasar, se abre
- Al pasar por un hueco del tamaño de su longitud de onda, la onda se abre: **difracción**. ^2
- El sonido rodea una puerta porque sus ondas miden decímetros o metros. ^2
- La luz casi no, porque sus ondas son diminutas. ^2
pre: Oyes a alguien detrás de una puerta abierta, pero no lo ves. ¿Por qué? | Porque el sonido tiene ondas largas => Miden como el hueco y doblan la esquina. | Porque la luz va más rápido => La velocidad no hace que una onda se abra. | Porque el sonido atraviesa todo => Entra por el hueco, no por la pared.
## Si se mueve quien suena
% doppler 0 | 0,5
- Con la ambulancia parada, el sonido llega igual a todos lados. ^0
- Si avanza, delante las ondas se amontonan: se oye **más agudo**. ^1
- Detrás se separan: se oye más grave. ^1
- Lo usan el radar, la ecografía y quien mide la velocidad de las galaxias. ^1
= Efecto Doppler: $f'=f\,\dfrac{v\pm v_{obs}}{v\mp v_{foco}}$: arriba, + si el observador va hacia el foco; abajo, − si el foco va hacia el observador. Si se alejan, al revés
! Decir que con el efecto Doppler cambia el sonido que emite la ambulancia: cambia el que te llega.
> Diferencia de caminos entre dos altavoces: decidir si se refuerzan o se anulan.
parejas: Une cada situación con su fenómeno | Oyes a alguien tras la puerta = Difracción ; La sirena cambia de tono al pasar = Doppler ; Auriculares que quitan ruido = Interferencia ; Eco en una montaña = Reflexión
escribe: Explica cómo se forma una onda estacionaria en una cuerda y qué frecuencias son posibles. | Se suman dos ondas iguales que van en sentidos contrarios ; Hay nodos, que no se mueven, y vientres, que vibran al máximo ; Con los extremos fijos tienen que caber medias ondas: $L=n\frac{\lambda}{2}$ ; $f_n=\frac{nv}{2L}$
num: Una cuerda de 0,6 m vibra con un solo vientre. ¿Cuánto mide la longitud de onda? | 1,2 | m => $\lambda=2L$: en la cuerda cabe media onda.
ver: esta 1 ^0
* Dos altavoces acompasados distan de ti 4 m y 5 m. La onda mide 1 m. ¿Qué oyes? | más fuerte => La diferencia es una longitud entera. | nada => Haría falta media longitud. | más agudo => La frecuencia no cambia.
* Una ambulancia se aleja de ti. ¿Cómo oyes la sirena? | más grave => Las ondas llegan más separadas. | más aguda => Ocurre cuando se acerca. | igual que quien conduce => Quien conduce va con ella.
* ¿Por qué oyes a alguien tras una esquina, pero no lo ves? | el sonido se difracta más => Sus ondas miden como la esquina. | el sonido es más rápido => Es mucho más lento que la luz. | la luz pesa más => La luz no tiene masa.
? ¿Qué es la difracción? :: Que una onda se abra al pasar por un hueco o un obstáculo de tamaño parecido a su longitud de onda.
? ¿Qué son los nodos de una onda estacionaria? :: Los puntos que no se mueven nunca. Los que más se mueven son los vientres.
? ¿Qué es el efecto Doppler? :: El cambio de frecuencia que notas cuando la fuente y tú os acercáis o alejáis.
guia: Una ambulancia emite a 680 Hz y se acerca a 25 m/s. El sonido va a 340 m/s.
ver: doppler 0,5 :: Mira cómo son las ondas por delante | 0,5 :: Más juntas: más aguda | 0,5 :: $f'=680\cdot\dfrac{340}{340-25}$ | 0,5 :: Al acercarse, 734 Hz; al alejarse, 633 Hz ^0
paso: ¿Cómo la oirás mientras se acerca? | Más aguda => Las ondas te llegan más juntas. | Más grave => Eso pasa cuando se aleja. | Igual de aguda => Solo si estuviera parada.
paso: ¿Qué cuenta da la frecuencia que oyes? | $680\cdot\dfrac{340}{340-25}$ => Al restar abajo, el resultado crece. | $680\cdot\dfrac{340}{340+25}$ => Ese signo es para cuando se aleja. | $680\cdot\dfrac{340-25}{340}$ => Está del revés: saldría más grave.
paso num: ¿Cuántos hercios salen? Redondea al entero. | 734 | Hz => $680\cdot\dfrac{340}{315}$.
fin: La oyes a 734 Hz al acercarse y a 633 Hz al alejarse.

# optica-fisica | Qué es la luz y cómo se dobla | Óptica
idea: Onda y partícula. Al entrar en el agua frena, y al frenar se dobla.
## La luz que ves es una rendija
% espectro
- La luz es una onda **electromagnética**: no necesita aire ni agua para viajar. ^0
- En el vacío todas van a $c=3\cdot10^8$ m/s. ^0
- El ojo solo ve una franja muy estrecha. ^1
- Las de la derecha llevan más energía: por eso los rayos X y gamma son peligrosos. ^2
= Velocidad de la luz: $c=\lambda f=3\cdot10^8\ \text{m/s}$
## ¿Onda o partícula?
% dib 100 56 | linea 72 6 72 20 gris & linea 72 30 72 44 gris & ico s 10 25 7 ambar sun & corre ambar 7 14 18,25 94,25 & n1=T 45 8 1704 & n2=t 45 14 Newton :: Newton: la luz son partículas | ! linea 34 6 34 17 gris & linea 34 21 34 29 gris & linea 34 33 34 44 gris & ico s2 9 25 6 ambar sun & arco 34 19 10 -60 60 azul & arco 34 19 20 -50 50 azul & arco 34 31 10 -60 60 azul & arco 34 31 20 -50 50 azul & arco 34 19 30 -35 35 azul & arco 34 31 30 -35 35 azul & linea 80 6 80 44 tinta & caja r1 84 25 4 6 ambar & caja r2 84 14 4 4 ambar & caja r3 84 36 4 4 ambar & T 91 7 1801 & t 20 8 Young & t 90 50 franjas :: Young: pasa por dos rendijas y hace franjas, como las olas | ! curva rojo 6.0,25.0 7.8,21.5 9.7,18.3 11.5,15.9 13.3,14.4 15.2,14.0 17.0,14.8 18.8,16.7 20.7,19.5 22.5,22.9 24.3,26.4 26.2,29.9 28.0,32.8 29.8,34.9 31.7,35.9 33.5,35.8 35.3,34.5 37.2,32.3 39.0,29.2 40.8,25.7 42.7,22.2 44.5,18.9 46.3,16.3 48.2,14.6 50.0,14.0 51.8,14.6 53.7,16.3 55.5,18.9 57.3,22.2 59.2,25.7 61.0,29.2 62.8,32.3 64.7,34.5 66.5,35.8 68.3,35.9 70.2,34.9 72.0,32.8 73.8,29.9 75.7,26.4 77.5,22.9 79.3,19.5 81.2,16.7 83.0,14.8 84.8,14.0 86.7,14.4 88.5,15.9 90.3,18.3 92.2,21.5 94.0,25.0 & curva azul 6.0,25.0 9.0,26.4 11.9,27.7 14.5,28.7 16.8,29.3 18.8,29.4 20.3,29.1 21.5,28.3 22.5,27.2 23.2,25.9 23.9,24.4 24.6,23.1 25.5,21.9 26.6,21.1 28.1,20.6 30.0,20.7 32.2,21.2 34.8,22.1 37.6,23.3 40.6,24.7 43.6,26.1 46.5,27.4 49.2,28.5 51.6,29.2 53.6,29.4 55.2,29.2 56.5,28.5 57.5,27.4 58.3,26.1 58.9,24.7 59.6,23.3 60.5,22.1 61.5,21.2 63.0,20.7 64.8,20.6 66.9,21.1 69.5,21.9 72.2,23.1 75.2,24.4 78.2,25.9 81.1,27.2 83.9,28.3 86.3,29.1 88.4,29.4 90.1,29.3 91.5,28.7 92.5,27.7 93.3,26.4 94.0,25.0 & flecha 86 45 97 45 tinta & T 50 6 1865 & t 24 45 eléctrico & t 58 45 magnético :: Maxwell: es una onda electromagnética | ! poli gris 60,44 60,8 66,8 66,44 & corre ambar 5 16 8,14 59,26 & bola e 78 20 2.4 azul & bola e2 88 30 2.4 azul & flecha 68 24 75 21 azul & flecha 68 28 85 30 azul & T 30 40 1905 & t 88 13 electrones & t 63 49 metal :: Einstein: además llega en paquetes, los fotones
- Newton pensaba que la luz eran partículas. Huygens, que era una onda. ^0
- Las interferencias de Young le dieron la razón a la onda. ^1
- Maxwell descubrió que es una onda **electromagnética**. ^2
- Einstein vio que además llega en paquetes. Hoy decimos que tiene **doble naturaleza**. ^3
## Más lenta dentro de las cosas
% barras miles de km/s | Vacío 300 ; Agua 225 ; Vidrio 200 ; Diamante 124
- En el vacío va lo más rápido posible. En el agua, bastante menos. ^1
- El **índice de refracción** dice cuántas veces más lenta va. ^2
- Al frenar, su longitud de onda se acorta. La frecuencia, y el color, no cambian. ^3
= Índice de refracción: $n=\dfrac cv$
= Longitud de onda en un medio: $\lambda=\dfrac{\lambda_0}{n}$
pre: Un rayo rojo entra en el agua. ¿Qué le pasa a su color? | Sigue siendo rojo => La frecuencia no cambia. | Se vuelve azul => Se acorta la longitud de onda, pero no la frecuencia. | Desaparece => Solo va más despacio.
## Se dobla al entrar
% snell 1 1,5 | 0 :: Si entra recto, no se desvía | 30 | 60
- La línea a rayas es la **normal**: perpendicular a la superficie. Los ángulos se miden desde ella. ^0
- Al entrar en un medio más lento, el rayo se **acerca** a la normal. ^1
- Una parte se refleja con el mismo ángulo. ^2
= Ley de Snell: $n_1\,\text{sen}\,i=n_2\,\text{sen}\,r$
! Medir los ángulos desde la superficie: se miden desde la normal.
> Aplicar la ley de Snell con un dibujo de la normal y los ángulos.
nombra: El espectro, de punta a punta | 1 | Radio ; Microondas ; Infrarrojo ; Visible ; Ultravioleta ; Rayos X ; Gamma
orden: De menor a mayor frecuencia | Radio > Microondas > Infrarrojo > Visible > Ultravioleta > Rayos X > Rayos gamma
escribe: Un rayo pasa del aire al agua ($n=1{,}33$) con un ángulo de $30^\circ$. Explica qué le ocurre y halla el ángulo de refracción. | Ley de Snell: $n_1\operatorname{sen}\theta_1=n_2\operatorname{sen}\theta_2$ ; $\operatorname{sen}\theta_2=\frac{0{,}5}{1{,}33}=0{,}376$, y $\theta_2\approx22^\circ$ ; Se acerca a la normal porque en el agua la luz va más despacio ; La frecuencia no cambia
* La luz pasa del aire al vidrio. ¿Qué no cambia? | La frecuencia => Y con ella, el color. | La velocidad => Baja a $c/n$. | La longitud de onda => Se acorta al frenar.
num: La luz va a 125 000 km/s dentro de un cristal. ¿Cuál es su índice de refracción? | 2,4 | => $n=c/v=300\,000/125\,000$.
* La luz pasa del aire al agua, de lado. ¿Hacia dónde se dobla el rayo? | hacia la normal => Entra en un medio más lento. | lejos de la normal => Ocurre al salir al aire. | hacia ningún lado => Solo si entra perpendicular.
* ¿Qué experimento apoyó que la luz es una onda? | las rendijas de Young => Las interferencias son cosa de ondas. | el efecto fotoeléctrico => Apoya los paquetes. | el prisma de Newton => Separa colores.
? ¿Qué cambia y qué no cuando la luz pasa del aire al vidrio? :: Cambian la velocidad y la longitud de onda; la frecuencia (y el color) no.
? ¿Qué mide el índice de refracción? :: Cuántas veces más lenta va la luz en ese medio que en el vacío: $n=c/v$.
? ¿Qué relaciona la ley de Snell? :: El índice y el ángulo en cada medio: $n_1\,\text{sen}\,i=n_2\,\text{sen}\,r$.
guia: Un rayo pasa del aire a un vidrio de índice 1,5 con un ángulo de 30°.
ver: snell 1 1,5 | 0 :: ¿Hacia dónde se doblará? | 30 :: Se acerca a la normal | 30 :: $\text{sen}\,r=\dfrac{\text{sen}\,30^\circ}{1{,}5}=0{,}333$ | 30 :: A 200 000 km/s dentro del vidrio ^0
paso: ¿Hacia dónde se desvía? | Se acerca a la normal => El vidrio tiene más índice: la luz va más lenta. | Se aleja de la normal => Eso pasa al salir del vidrio. | Sigue recto => Solo si entrara perpendicular.
paso num: ¿Qué ángulo de refracción sale? Con un decimal. | 19,5 | ° => $\text{sen}\,r=\dfrac{0{,}5}{1{,}5}=0{,}333$.
paso num: ¿A cuántos miles de km/s viaja dentro? | 200 | => $v=c/n=300\,000/1{,}5$ km/s.
fin: Entra a 30°, sigue a 19,5° y a dos tercios de la velocidad en el vacío.

# reflexion-total | Reflexión total, prisma y lámina | Óptica
idea: Hay un ángulo a partir del cual la luz no puede salir. De eso vive internet.
## Reflexión total
% snell 1,5 1 | 25 | 41,8 :: Ángulo límite: sale rozando la superficie | 60
- Al salir a un medio más rápido, el rayo se **aleja** de la normal. ^0
- Hay un ángulo en el que sale pegado a la superficie: el **ángulo límite**. ^1
- Más allá, no sale nada: toda la luz se refleja dentro. ^2
- Así viaja la luz por la fibra óptica. Solo pasa al ir de mayor a menor índice. ^2
@ refraccion
= Ángulo límite: $\text{sen}\,L=\dfrac{n_2}{n_1}$
## El prisma separa los colores
% dib 100 56 | poli suave 50,6 76,48 24,48 | linea 4 38 37 27 tinta :: Entra luz blanca | linea 37 27 61 27 rojo & linea 37 27 62 29 verde & linea 37 27 63.5 31.5 lila | linea 61 27 94 36 rojo & linea 62 29 94 43 verde & linea 63.5 31.5 92 52 lila & t 94 32 rojo & t 95 48 violeta :: El violeta se desvía más
- La luz blanca es una mezcla de colores. ^1
- El índice del vidrio es un poco distinto para cada uno. ^2
- El violeta se dobla más que el rojo y salen separados: **dispersión**. ^3
pre: ¿Por qué unas gotas de lluvia pueden formar un arcoíris? | Doblan distinto cada color => Hacen lo mismo que un prisma. | Tienen colores dentro => Los colores vienen en la luz blanca. | Filtran la luz del Sol => Salen todos los colores, solo que separados.
## La lámina devuelve el rayo paralelo
% dib 100 56 | poli suave 10,18 90,18 90,38 10,38 & t 80 28 vidrio | flecha 22 2 40 18 rojo | flecha 40 18 49 38 rojo :: Se acerca a la normal | flecha 49 38 67 54 rojo & punt 40 18 80 53.6 gris :: Sale paralelo, pero desplazado
- Al entrar en el vidrio, el rayo se acerca a la normal. ^2
- Al salir se aleja justo lo mismo. ^3
- Sale **paralelo** al que entró, un poco desplazado. ^3
ej: ¿Cuál es el ángulo límite entre el agua (n = 1,33) y el aire? || $\text{sen}\,L=\dfrac1{1{,}33}=0{,}752\Rightarrow L\approx48{,}8^\circ$
! Aplicar la reflexión total de aire a agua, donde es imposible.
> Lámina de caras paralelas y prisma: haz el dibujo grande y aplica Snell en cada cara. En la lámina, el rayo sale paralelo al que entró.
clasifica: ¿Puede haber reflexión total? | Sí: del agua al aire, del vidrio al agua ; No: del aire al agua, del agua al vidrio
escribe: Explica cuándo hay reflexión total y halla el ángulo límite de un vidrio de $n=1{,}5$ en aire. | Solo al pasar a un medio de índice menor ; El ángulo límite es el que da un refractado de $90^\circ$ ; $\operatorname{sen}\theta_L=\frac{1}{1{,}5}$, y $\theta_L\approx41{,}8^\circ$ ; Es lo que guía la luz en la fibra óptica
* ¿Cuándo puede haber reflexión total? | Del agua al aire => Va de mayor a menor índice. | Del aire al agua => Ahí el rayo siempre entra. | Del aire al vidrio => También de menor a mayor índice.
ver: snell 1,33 1 | 30 | 48,8 :: Ángulo límite | 65 ^0
* ¿Por qué un prisma separa los colores? | Cada color tiene su índice => El violeta se desvía más que el rojo. | El vidrio tiñe la luz => Es transparente: no añade color. | Refleja unos colores sí y otros no => Los refracta todos, con ángulos distintos.
* Un rayo dentro del vidrio llega con 50° y el ángulo límite es 42°. ¿Qué ocurre? | se refleja entero => Ha pasado el ángulo límite. | sale al aire doblado => Solo por debajo de 42°. | sale sin desviarse => Solo si llega perpendicular.
* ¿Qué color se desvía más en un prisma? | el violeta => Tiene el índice mayor. | el rojo => Es el que menos se desvía. | todos igual => Entonces no se separarían.
? ¿Por qué un prisma separa los colores? :: Porque el índice depende de la frecuencia: el violeta se desvía más que el rojo. Se llama dispersión.
? ¿Qué dos condiciones hacen falta para la reflexión total? :: Ir de un medio de mayor índice a otro de menor, y llegar con un ángulo mayor que el límite.
? ¿Cómo sale un rayo de una lámina de caras paralelas? :: Paralelo al que entró, pero desplazado.

# optica-geometrica | Lentes: dos rayos y una fórmula | Óptica
idea: Dos rayos bastan para saber dónde, cómo y de qué tamaño saldrá la imagen.
## Dos rayos bastan
% lente 20 -30 8
- El primero va paralelo al eje y sale pasando por el **foco** $F'$. ^1
- El segundo pasa por el centro de la lente y no se desvía. ^2
- Donde se cruzan está la **imagen**. ^3
- Aquí sale invertida y mayor. Se puede recoger en una pantalla: es **real**. ^3
= Ecuación de la lente: $\dfrac1{s'}-\dfrac1s=\dfrac1{f'}$
@ lupa
## Los signos
% dib 100 56 | linea 4 28 96 28 gris & forma k 50,4 54,28 50,52 46,28 | flecha 46 46 8 46 rojo & t 26 52 izquierda: negativo | flecha 54 46 92 46 verde & t 74 52 derecha: positivo | flecha 14 28 14 14 tinta & t 14 9 objeto, $s\lt0$ | flecha 82 28 82 40 azul & t 82 9 imagen real, $s'\gt0$
- Todo se mide desde la lente y la luz va hacia la derecha: normas DIN. ^0
- Lo que queda a la izquierda es negativo. El objeto casi siempre está ahí: $s\lt0$. ^3
- Lo que queda a la derecha es positivo. ^4
- Hacia arriba, positivo; hacia abajo, negativo. ^4
= Aumento lateral: $\beta=\dfrac{y'}{y}=\dfrac{s'}{s}$
## La lupa
% lente 20 -12 8
- Pon el objeto **entre el foco y la lente**. ^0
- Los rayos salen abriéndose: a la derecha no se cruzan. ^2
- El ojo los prolonga hacia atrás y ve la imagen ahí: **virtual**, derecha y mayor. ^3
pre: Miras un sello con una lupa. ¿Dónde está la imagen que ves? | Al mismo lado que el sello => Es virtual: el ojo prolonga los rayos hacia atrás. | Al otro lado de la lente => Allí los rayos se abren y no se cruzan. | Dentro de la lente => La lente dobla los rayos; la imagen se forma fuera.
## La lente divergente
% lente -20 -30 12
- Es más fina por el centro y separa los rayos. ^0
- El que entra paralelo sale como si viniera del foco. ^1
- La imagen es siempre virtual, derecha y **menor**. ^3
- La potencia se mide en dioptrías: positiva si converge, negativa si diverge. ^3
= Potencia: $P=\dfrac1{f'}$ en dioptrías, con $f'$ en metros
! Poner $s$ positiva en las normas DIN.
! Calcular la potencia con la focal en centímetros.
> Siempre piden cálculo **y** dibujo. Si no coinciden, revisa los signos.
escribe: Un objeto está a 30 cm de una lente convergente de 10 cm de focal. Halla dónde está la imagen y cómo es. | $\frac{1}{s'}-\frac{1}{s}=\frac{1}{f'}$ con $s=-30$ cm ; $\frac{1}{s'}=\frac{1}{10}-\frac{1}{30}$, y $s'=15$ cm ; $M=\frac{s'}{s}=-0{,}5$ ; Es real, invertida y de la mitad de tamaño, y el dibujo lo confirma con dos rayos
* ¿Dónde pones el objeto para usar una lente convergente como lupa? | Entre el foco y la lente => Sale una imagen virtual, derecha y mayor. | Un poco más allá del foco => La imagen sería real e invertida. | Más allá del doble del foco => La imagen sería real y más pequeña.
ver: lente 20 -12 8 ^0
num: Una lente tiene una focal de 25 cm. ¿Cuántas dioptrías son? | 4 | => $P=1/f'=1/0{,}25$, con la focal en metros.
* Un aumento lateral vale $-0{,}5$. ¿Cómo es la imagen? | Invertida y menor => El signo da la vuelta; el 0,5, la mitad de tamaño. | Derecha y menor => El signo menos la pone cabeza abajo. | Invertida y mayor => 0,5 es menos que 1.
num: Un objeto está a 30 cm de una lente convergente de 15 cm de focal. ¿A cuántos centímetros se forma la imagen? | 30 | cm => $1/15-1/30=1/30$: el doble de la focal, igual tamaño.
? ¿Qué significa un aumento de −0,5? :: Imagen invertida y de la mitad de tamaño.
? ¿Cuándo forma una lente convergente una imagen virtual? :: Cuando el objeto está entre el foco y la lente.
? ¿Cómo es siempre la imagen de una lente divergente? :: Virtual, derecha y menor que el objeto.
? ¿Qué dos rayos se trazan para hallar la imagen de una lente? :: El que pasa por el centro, que no se desvía, y el paralelo al eje: en una convergente sale por el foco imagen; en una divergente, como si viniera de él.
? ¿Qué es una dioptría? :: La unidad de potencia de una lente: el inverso de su distancia focal en metros.
guia: Un objeto está a 15 cm de una lente convergente de 10 cm de focal.
ver: lente 10 -15 5 ^0
paso: ¿Qué valor de $s$ pones en la ecuación? | $-15$ cm => El objeto está a la izquierda: negativo. | $+15$ cm => En las normas DIN el objeto lleva signo menos. | $-5$ cm => Se mide desde la lente, no desde el foco.
paso num: ¿A cuántos centímetros de la lente se forma la imagen? | 30 | cm => $\dfrac1{s'}=\dfrac1{10}-\dfrac1{15}=\dfrac1{30}$.
paso num: ¿Cuánto vale el aumento lateral? | -2 | => $\beta=\dfrac{s'}{s}=\dfrac{30}{-15}$: invertida y del doble de tamaño.
fin: Imagen real a 30 cm, invertida y del doble de tamaño.

# ojo-espejos | El ojo y los espejos | Óptica
idea: Un ojo que enfoca antes de tiempo se arregla con un vidrio. Un espejo también forma imágenes.
## Tu ojo es una lente
% ojo normal | miope | miope lente | hiper | hiper lente
- En un ojo sano los rayos se juntan justo en la **retina**. ^0
- **Miopía**: se juntan antes. De lejos se ve borroso. ^1
- Se corrige con una lente divergente. ^2
- **Hipermetropía**: se juntarían detrás. ^3
- Se corrige con una convergente. ^4
## Otros defectos
% dib 100 56 | linea 28.0 24.0 41.0 24.0 tinta & linea 27.5 26.0 38.7 32.5 tinta & linea 26.0 27.5 32.5 38.7 tinta & linea 24.0 28.0 24.0 41.0 tinta & linea 22.0 27.5 15.5 38.7 tinta & linea 20.5 26.0 9.3 32.5 tinta & linea 20.0 24.0 7.0 24.0 tinta & linea 20.5 22.0 9.3 15.5 tinta & linea 22.0 20.5 15.5 9.3 tinta & linea 24.0 20.0 24.0 7.0 tinta & linea 26.0 20.5 32.5 9.3 tinta & linea 27.5 22.0 38.7 15.5 tinta & t 24 47 lo que hay & bola o 74 24 17 papel & +bola c 58 24 5 azul & t 76 47 córnea redonda :: Un ojo sin defecto ve igual de nítidas todas las líneas | ! linea 28.0 24.0 41.0 24.0 tinta & linea 27.5 26.0 38.7 32.5 tinta & linea 26.0 27.5 32.5 38.7 claro & linea 24.0 28.0 24.0 41.0 claro & linea 22.0 27.5 15.5 38.7 claro & linea 20.5 26.0 9.3 32.5 tinta & linea 20.0 24.0 7.0 24.0 tinta & linea 20.5 22.0 9.3 15.5 tinta & linea 22.0 20.5 15.5 9.3 claro & linea 24.0 20.0 24.0 7.0 claro & linea 26.0 20.5 32.5 9.3 claro & linea 27.5 22.0 38.7 15.5 tinta & t 24 47 lo que ve & bola o2 74 24 17 papel & +forma azul 60,17 56,20 54.4,24 56,28 60,31 61.6,24 & t 76 47 córnea ovalada & t 80 3.6 lente cilíndrica :: Astigmatismo: unas direcciones se ven borrosas | ! fig p 20 28 28 gris persona & linea 24 27 60 25 gris & fig l 66 23 11 rojo libro & t 45 19 lejos & ico g 88 15 6 azul glasses & t 86 26 convergentes & t 20 48 vista cansada :: Presbicia: el cristalino se endurece y no enfoca de cerca
- Hay defectos que no son miopía ni hipermetropía. ^0
- **Astigmatismo**: la córnea no es igual en todas direcciones. Se corrige con una lente cilíndrica. ^1
- **Presbicia**: con la edad, el cristalino pierde flexibilidad. Se corrige con lentes convergentes para leer. ^2
pre: A los 50 años una persona aleja el móvil para leer. ¿Qué le ocurre? | Tiene presbicia => El cristalino ya no se abomba bien para ver de cerca. | Tiene miopía => Vería mal de lejos. | Tiene astigmatismo => Vería borroso a cualquier distancia.
## Espejos
% espejo -20 -50 12
- El rayo paralelo al eje se refleja hacia el foco. ^1
- El que da en el centro rebota con el mismo ángulo. ^2
- En un espejo la imagen real está **delante**, en el lado del objeto. ^3
- El foco está a mitad de camino entre el espejo y su centro de curvatura. ^3
= Espejo esférico: $\dfrac1{s'}+\dfrac1s=\dfrac1f,\quad f=\dfrac R2$
ej: Un objeto está a 30 cm de un espejo cóncavo de 20 cm de focal. ¿Dónde se forma la imagen? || Con las normas DIN, $s=-30$ y $f=-20$ cm. $\dfrac1{s'}=-\dfrac1{20}+\dfrac1{30}=-\dfrac1{60}\Rightarrow s'=-60$ cm, delante del espejo. $\beta=-\dfrac{s'}{s}=-2$: real, invertida y del doble de tamaño.
! Poner una lente convergente a la miopía: necesita una divergente, que separe los rayos.
> Defecto del ojo: di qué ocurre, qué lente lo corrige y dibújalo.
parejas: ¿Qué imagen forma? | Convergente, objeto lejos = Real e invertida ; Convergente, objeto muy cerca = Virtual y mayor ; Divergente = Virtual y menor ; Objeto justo en el foco = En el infinito
escribe: Explica qué es la miopía, qué lente la corrige y por qué. | La imagen de lo lejano se forma delante de la retina ; Se ve mal de lejos y bien de cerca ; Se corrige con una lente divergente, que abre los rayos ; Su potencia es negativa: $P=\frac{1}{f'}$
* ¿Qué lente corrige la miopía? | Divergente => Abre los rayos y retrasa el punto hasta la retina. | Convergente => Esa corrige la hipermetropía. | Cilíndrica => Esa corrige el astigmatismo.
ver: ojo miope | miope lente ^0
* Una persona mayor aleja el libro para leer. ¿Qué tiene? | presbicia => El cristalino ha perdido flexibilidad. | miopía => De cerca vería bien. | astigmatismo => Vería borroso en una dirección.
* ¿Qué lente corrige la hipermetropía? | convergente => Adelanta el punto donde se juntan los rayos. | divergente => Lo retrasaría aún más. | cilíndrica => Es para el astigmatismo.
* Un espejo convexo de un cruce, ¿qué imagen da? | derecha y menor => Siempre, y además virtual. | invertida y mayor => Es cosa del cóncavo. | derecha y mayor => Es el espejo de aumento, cóncavo.
? ¿Con qué lente se corrige la miopía y por qué? :: Con una divergente: el ojo miope enfoca antes de la retina y la lente retrasa ese punto.
? ¿Dónde está el foco de un espejo esférico? :: A mitad de camino entre el espejo y su centro de curvatura.
? ¿Qué es la hipermetropía? :: Un defecto del ojo en el que los rayos se juntarían detrás de la retina.

# fisica-moderna | La luz en paquetes | Física del siglo XX
idea: Mucha luz roja no arranca nada; un poco de violeta, sí. Lo que cuenta es cada fotón.
## La luz va en paquetes
% dib 100 56 | curva rojo 6,14 14,6 22,14 30,22 38,14 46,6 54,14 62,22 70,14 & t 88 14 luz roja | bola a 14 40 2 rojo & bola b 30 40 2 rojo & bola c 46 40 2 rojo & t 80 40 paquetes pequeños :: Cada paquete es un fotón | bola d 14 51 4 lila & bola e 30 51 4 lila & bola f 46 51 4 lila & t 80 51 luz violeta: más grandes
- Planck y Einstein vieron que la luz no entrega energía de forma continua. ^0
- Llega en paquetes: los **fotones**. ^1
- Cuanto mayor es la frecuencia, más energía lleva cada fotón. ^2
= Energía del fotón: $E=hf=\dfrac{hc}{\lambda}$
@ fotones
## Efecto fotoeléctrico: la luz arranca electrones
% foto roja | roja mucha | violeta | violeta mucha
- Ilumina un metal con luz roja: no pasa nada. ^0
- Pon más luz roja: tampoco. A cada fotón le falta energía. ^1
- Con luz violeta salen electrones al instante, aunque haya poca. ^2
- Más luz violeta arranca **más** electrones, pero **no más rápidos**. ^3
= Ecuación de Einstein: $hf=W_0+E_{c,max}$
## En qué se gasta el fotón
% barras eV | Trae el fotón 3,1 ; Cuesta salir 2,3 ; *Le sobra al electrón 0,8
- Un electrón absorbe un fotón entero: todo o nada. ^0
- Gasta una parte en escapar del metal: el **trabajo de extracción**. ^1
- Lo que sobra es su energía cinética. ^2
= Trabajo de extracción: $W_0=hf_0$
= Potencial de frenado: $E_{c,max}=eV_f$
pre: Un fotón trae 5 eV y escapar del metal cuesta 3 eV. ¿Con qué energía sale el electrón? | Con 2 eV => Lo que sobra es energía cinética. | Con 5 eV => Ha gastado una parte en salir. | Con 8 eV => Salir gasta energía, no la da.
## La gráfica del examen
% graf -1 11 -4.5 6 | f x-4 en 4 11 :: Energía cinética según la frecuencia | p 4 0 $f_0$ :: Frecuencia umbral: por debajo no sale nada | tan 7 pendiente $h$ :: La misma para todos los metales | f x-4 en 0 4 & p 0 -4 $-W_0$ :: El corte, prolongando la recta
- En horizontal, la frecuencia de la luz. En vertical, la energía con que salen. ^0
- Hasta la **frecuencia umbral** no sale ningún electrón. ^1
- La pendiente es la constante de Planck, sea cual sea el metal. ^2
- Si prolongas la recta, corta en menos el trabajo de extracción. ^3
! Mezclar electronvoltios y julios en la misma ecuación.
! Decir que con más intensidad los electrones salen más rápidos.
> Una gráfica de energía cinética frente a frecuencia: la pendiente es $h$ y el corte con el eje de frecuencias es $f_0$.
clasifica: En el efecto fotoeléctrico, ¿qué cambia? | Más intensidad: salen más electrones ; Más frecuencia: salen más rápidos, sube el potencial de frenado
escribe: Explica el efecto fotoeléctrico y por qué la luz roja intensa puede no arrancar electrones. | La luz llega en fotones de energía $E=hf$ ; Cada electrón absorbe un solo fotón y necesita al menos el trabajo de extracción ; $hf=W+E_c$ ; Más intensidad son más fotones, no fotones con más energía
* Iluminas un metal con luz roja muy intensa y no sale nada. ¿Qué haces? | Usar luz de mayor frecuencia => Cada fotón debe traer energía suficiente. | Usar aún más luz roja => Más fotones, pero todos igual de flojos. | Esperar más tiempo => Los electrones no ahorran energía de varios fotones.
ver: foto roja mucha | violeta ^0
num: Un metal tiene un trabajo de extracción de 3 eV y le llegan fotones de 5 eV. ¿Cuántos voltios frenan a los electrones? | 2 | V => Sobran 2 eV: $eV_f=2$ eV.
* En la gráfica de energía cinética frente a frecuencia, ¿qué es la pendiente? | La constante de Planck => De $E_c=hf-W_0$: multiplica a $f$. | El trabajo de extracción => Con signo menos, es el corte con el eje vertical. | La frecuencia umbral => Esa es el corte con el eje horizontal.
* Aumentas la frecuencia de la luz sobre un metal que ya emite. ¿Qué cambia? | la energía de los electrones => Cada fotón trae más. | el trabajo de extracción => Es propio del metal. | la constante de Planck => Es la misma siempre.
? ¿Por qué el efecto fotoeléctrico contradice la teoría ondulatoria? :: Porque existe una frecuencia umbral y la emisión es instantánea, algo que una onda continua no explica.
? ¿Qué es el trabajo de extracción? :: La energía mínima para arrancar un electrón de un metal: $W_0=hf_0$.
? Si aumentas la intensidad de la luz sobre un metal que ya emite electrones, ¿qué cambia? :: Salen más electrones, pero con la misma energía cinética máxima.
guia: Luz de 400 nm ilumina sodio, que tiene un trabajo de extracción de 2,3 eV. Usa $hc=1240$ eV·nm.
ver: barras eV | Cuesta salir 2,3 ; Trae el fotón 3,1 ; *Le sobra 0,8 ^0
paso num: ¿Cuánta energía trae cada fotón? | 3,1 | eV => $E=\dfrac{hc}{\lambda}=\dfrac{1240}{400}$.
paso num: ¿Con qué energía cinética máxima sale el electrón? | 0,8 | eV => $3{,}1-2{,}3$.
paso: Pones el doble de luz del mismo color. ¿Qué cambia? | Salen más electrones => Hay más fotones, pero cada uno trae lo mismo. | Salen más rápidos => La energía de cada fotón no ha cambiado. | Todo sigue igual => Hay el doble de fotones.
fin: Salen con 0,8 eV. Para que salieran más rápidos haría falta luz de mayor frecuencia.

# dualidad | Partículas que son ondas | Física del siglo XX
idea: Electrones de uno en uno que dibujan franjas. Y un límite a lo que se puede saber.
## Las partículas también son ondas
% dib 100 56 | caja k 6 28 8 10 tinta & t 12 40 electrones, uno a uno | corre azul 3 16 11,28 44,28 & poli tinta 44,4 47,4 47,21 44,21 & poli tinta 44,25 47,25 47,31 44,31 & poli tinta 44,35 47,35 47,52 44,52 | linea 92 4 92 52 tinta & bola a 91 28 1.2 azul & bola b 91 26 1.2 azul & bola c 91 30 1.2 azul & bola d 91 27 1.2 azul & bola e 91 29 1.2 azul | bola f 91 15 1.2 azul & bola g 91 13.5 1.2 azul & bola h 91 16.5 1.2 azul & bola i 91 41 1.2 azul & bola j 91 42.5 1.2 azul & bola l 91 39.5 1.2 azul & t 72 10 franjas, como las ondas :: Un electrón también interfiere
- Lanza electrones de uno en uno contra dos rendijas. ^1
- Cada uno deja un punto, como una partícula. ^2
- Pero todos juntos dibujan franjas, como una **onda**. ^3
- La longitud de esa onda baja al aumentar la masa: en una pelota es ridícula. ^3
= Longitud de onda de De Broglie: $\lambda=\dfrac{h}{mv}$
## No se puede saber todo
% dib 100 56 | curva azul 6,16 12,9 18,16 24,23 30,16 36,9 42,16 48,23 54,16 60,9 66,16 72,23 78,16 & t 40 28 onda larga: sé su velocidad, no dónde está | curva naranja 6,44 30,44 34,42 37,49 40,34 43,50 46,41 50,44 78,44 & t 40 54 onda corta: sé dónde está, no su velocidad
- Si conoces muy bien la velocidad, la posición queda borrosa. ^0
- Si fijas la posición, se emborrona la velocidad. ^1
- No es culpa de los aparatos: la naturaleza es así. Se calculan **probabilidades**. ^1
= Principio de indeterminación: $\Delta x\,\Delta p\ge\dfrac{h}{4\pi}$
= Energía y tiempo: $\Delta E\,\Delta t\ge\dfrac{h}{4\pi}$
ej: ¿Qué longitud de onda tiene un electrón que va a $2\cdot10^6$ m/s? ($m=9{,}1\cdot10^{-31}$ kg) || $\lambda=\dfrac{h}{mv}=\dfrac{6{,}63\cdot10^{-34}}{9{,}1\cdot10^{-31}\cdot2\cdot10^6}\approx3{,}6\cdot10^{-10}$ m, como la distancia entre los átomos de un cristal.
! Achacar la indeterminación a unos aparatos malos: es una propiedad de la naturaleza.
pre: Con un aparato perfecto, ¿sabrías a la vez dónde está un electrón y a qué velocidad va? | No, lo impide la naturaleza => Cuanto más fijas una, más se borra la otra. | Sí, si no hay errores => No es un problema de los aparatos. | Sí, si va despacio => El límite vale a cualquier velocidad.
> Calcular una longitud de onda de De Broglie o explicar el principio de indeterminación.
parejas: Quién propuso qué | Planck = la energía va en paquetes ; Einstein = explicación del efecto fotoeléctrico ; De Broglie = ondas de materia ; Heisenberg = indeterminación
escribe: Explica la hipótesis de De Broglie y por qué no notas la onda de una pelota. | Toda partícula en movimiento tiene una onda: $\lambda=\frac{h}{mv}$ ; Se comprobó con la difracción de electrones ; Con una masa grande, $\lambda$ es demasiado pequeña para notarse
* ¿Por qué no notamos la onda de una pelota? | Su longitud de onda es diminuta => Del orden de $10^{-34}$ m, por su masa enorme. | Las pelotas no tienen onda => La tienen: $\lambda=h/mv$. | Su velocidad es muy baja => Eso alarga la onda, y aun así es minúscula.
* Un electrón va al doble de velocidad. ¿Qué le pasa a su longitud de onda? | baja a la mitad => Es inversa a la velocidad. | se duplica => Va al revés. | sigue igual => Depende de la velocidad.
* Conoces muy bien la posición de un electrón. ¿Qué queda borroso? | su velocidad => Las dos a la vez no se pueden. | su carga => Es siempre la misma. | su masa => No entra en esta relación.
* Lanzas electrones de uno en uno por dos rendijas. ¿Qué aparece al final? | franjas => Se comportan como ondas. | dos manchas => Es lo que harían unas bolitas. | un solo punto => Es lo que deja cada uno.
? ¿Por qué no vemos el comportamiento ondulatorio de una pelota? :: Porque su masa es tan grande que su longitud de onda de De Broglie es despreciable.
? ¿Qué dice el principio de indeterminación? :: Que no se pueden conocer a la vez con total precisión la posición y el momento lineal (masa por velocidad) de una partícula.
? ¿Qué propuso De Broglie? :: Que toda partícula en movimiento tiene una onda asociada, de longitud $h/(mv)$.

# relatividad | El tiempo que se estira | Física del siglo XX
idea: La luz va igual de rápido para todo el mundo. Entonces, algo tiene que ceder: el tiempo.
## La luz no se suma
% dib 100 56 | ico p 14 16 5 ambar car & flecha 20 16 38 16 verde 100 km/h & t 78 16 si lanza a 30, va a 130 | ico n 14 40 5 lila rocket & flecha 20 40 40 40 verde $0{,}5c$ | flecha 52 40 84 40 rojo $c$ & t 68 49 la luz de su faro va a $c$, no a $1{,}5c$ :: Para todos los observadores
- Si lanzas una pelota desde un coche, su velocidad se suma a la del coche. ^0
- Con la luz no ocurre: va a $c$ para quien va en la nave y para quien la ve pasar. ^2
- Ese es el **segundo postulado**. El primero: las leyes de la física son iguales para todos los que se mueven a velocidad constante. ^2
## El tiempo se estira
% reloj
- Un reloj de luz: cada rebote es un tictac. ^0
- Si el reloj se mueve, tú ves la luz ir en diagonal: recorre **más camino**. ^1
- Como va igual de rápido, tarda más. Su tiempo pasa más despacio para ti. ^2
= Dilatación del tiempo: $\Delta t=\gamma\,\Delta t_0$
= Factor de Lorentz: $\gamma=\dfrac{1}{\sqrt{1-v^2/c^2}}$
pre: Una nave pasa muy rápido delante de ti. ¿Cómo ves su reloj? | Va más despacio que el tuyo => Su luz hace más camino en cada tictac. | Va más deprisa que el tuyo => Es justo al revés. | Va igual que el tuyo => Solo sería así si estuviera quieta.
## Cuánto se nota
% graf -0.05 1.05 -0.5 8 | f 1/sqrt(1-x^2) en 0 0.991 :: El factor $\gamma$ según la velocidad | p 0.1 a $0{,}1c$, casi 1 | p 0.8 a $0{,}8c$, 1,67 | vert 1 $c$ :: Nunca se alcanza
- A velocidades de la vida diaria, $\gamma$ es 1: no se nota nada. ^1
- A $0{,}8c$ el tiempo va 1,67 veces más lento. ^2
- Al acercarse a $c$ crece sin límite. ^3
! Creer que en la nave se nota que el tiempo va lento: dentro todo parece normal.
> Calcular el tiempo que pasa en la Tierra y en la nave con el factor $\gamma$.
escribe: Un muon vive $2{,}2\ \mu\text{s}$ en reposo y viaja a $0{,}98c$. ¿Cuánto vive visto desde la Tierra? | $\gamma=\frac{1}{\sqrt{1-v^2/c^2}}$ ; Con $0{,}98c$ sale $\gamma\approx5$ ; $\Delta t=\gamma\,\Delta t_0\approx11\ \mu\text{s}$ ; El tiempo propio es el que mide quien viaja con el muon
* Una nave va a $0{,}5c$ y enciende un faro hacia delante. ¿A qué velocidad ves tú esa luz? | $c$ => La misma para todos los observadores. | $1{,}5c$ => La velocidad de la luz no se suma. | $0{,}5c$ => Tampoco se resta.
* Una persona viaja casi a la velocidad de la luz y vuelve. ¿Quién ha envejecido menos? | Quien ha viajado => Es quien cambia de sistema de referencia al dar la vuelta. | Quien se ha quedado => Para quien se queda pasa más tiempo. | Las dos igual => Sus relojes no han marcado lo mismo.
num: Una nave va a $0{,}6c$ ($\gamma=1{,}25$) y en ella pasan 4 años. ¿Cuántos pasan en la Tierra? | 5 | años => $1{,}25\cdot4$.
* ¿Cuánto vale $\gamma$ para un coche en la autopista? | prácticamente 1 => No se nota nada. | cerca de 0 => Nunca baja de 1. | más de 10 => Haría falta casi la velocidad de la luz.
? ¿Qué dice la paradoja de los gemelos? :: Que quien viaja y vuelve envejece menos: es quien cambia de sistema de referencia al dar la vuelta.
? ¿Cuáles son los dos postulados de la relatividad especial? :: Las leyes físicas son iguales en todos los sistemas inerciales, y la luz en el vacío va a $c$ para cualquier observador.
? ¿Entre qué valores puede estar el factor de Lorentz? :: Desde 1, en reposo, hasta infinito, al acercarse a la velocidad de la luz.
guia: Un muon vive 2,2 µs en reposo y viaja a $0{,}8c$ hacia la Tierra.
ver: dib 100 56 | bola m 14 14 3 rojo muon & linea 4 52 96 52 tierra & t 82 48 suelo :: En reposo vive 2,2 µs | T 68 12 $\gamma=1{,}67$ | mueve m 40 28 & t 62 26 para ti vive 3,7 µs | mueve m 60 44 & cota 8 14 8 50 tinta 880 m :: Sin relatividad serían 530 m ^0
paso num: ¿Cuánto vale $\gamma$? Con dos decimales. | 1,67 | => $\dfrac{1}{\sqrt{1-0{,}64}}=\dfrac1{0{,}6}$.
paso: ¿Cuánto vive visto desde la Tierra? | 3,7 µs => $\gamma\cdot2{,}2$: su reloj va más lento para ti. | 1,3 µs => Has dividido: el tiempo se dilata, no se acorta. | 2,2 µs => Eso es lo que mide el propio muon.
paso: ¿Qué distancia recorre antes de desintegrarse? | Unos 880 m => $0{,}8c\cdot3{,}7$ µs. | Unos 530 m => Eso saldría sin dilatar el tiempo. | Unos 1 100 m => Eso sería viajando a la velocidad de la luz.
fin: Recorre 880 m en vez de 530. Por eso llegan al suelo más muones de los que deberían.

# masa-energia | Longitudes, masa y energía | Física del siglo XX
idea: Lo que corre se acorta, y un gramo de cualquier cosa guarda una energía enorme.
## El espacio se encoge
% dib 100 56 | caja a 50 14 60 10 azul nave quieta: 100 m | caja b 50 38 36 10 naranja a $0{,}8c$: 60 m & flecha 72 38 88 38 verde :: Se acorta en la dirección en que va | punt 20 20 20 50 gris & punt 80 20 80 50 gris :: Dentro de la nave no notan nada
- Una nave que pasa rápido se ve **más corta**. ^1
- Solo se acorta en la dirección en que se mueve. ^1
- Dentro todo sigue igual: son los demás quienes la miden más corta. ^2
= Contracción de longitud: $L=\dfrac{L_0}{\gamma}$
## Quién mide lo «propio»
% dib 100 56 | forma #c9cfdc 6,24 12,16 34,16 44,24 34,32 12,32 & +ico r 20 24 5 azul clock & +fig a 31 25 11 azul persona & +flecha 46 24 56 24 rojo & t 24 40 va con el reloj & t 24 46 tiempo propio: 1 h :: Quien viaja con el suceso mide el tiempo más corto | fig b 80 34 15 verde persona & linea 60 42 98 42 tinta & linea 62 16 96 16 verde & linea 62 14 62 18 verde & linea 96 14 96 18 verde & t 79 10 una vía quieta & t 79 47 no se mueve de aquí & t 79 53 longitud propia :: Quien ve quieta la vía mide su longitud más larga
- **Tiempo propio**: lo mide el reloj que está donde pasan las cosas. ^0
- **Longitud propia**: la mide quien está quieto respecto al objeto. ^1
- Los demás miden más tiempo y menos longitud. ^1
pre: Un astronauta mide su propia nave y tú la mides al pasar. ¿Quién obtiene más longitud? | El astronauta => Está quieto respecto a la nave: mide la propia. | Tú, desde fuera => La ves contraída. | Los dos lo mismo => Solo si la nave no se moviera.
## La masa es energía
% dib 100 56 | T 50 10 $E=mc^2$ | caja m 20 34 16 16 tierra 1 g & t 20 50 de cualquier cosa | flecha 34 34 60 34 rojo & bola e 78 34 14 ambar 90 billones de J :: Como 25 millones de kWh
- Un cuerpo quieto ya tiene energía, solo por tener masa. ^0
- $c^2$ es un número enorme: muy poca masa da muchísima energía. ^2
- Al acelerar, la energía total crece con $\gamma$. Para llegar a $c$ haría falta energía infinita. ^2
= Energía en reposo y total: $E_0=mc^2,\quad E=\gamma mc^2$
= Energía cinética relativista: $E_c=(\gamma-1)mc^2$
ej: Un electrón va a $0{,}8c$. ¿Cuánta energía cinética tiene? ($mc^2=0{,}511$ MeV) || $\gamma=\dfrac1{\sqrt{1-0{,}64}}=1{,}67$, luego $E_c=(\gamma-1)mc^2=0{,}67\cdot0{,}511\approx0{,}34$ MeV. Con $\frac12mv^2$ saldría 0,16, menos de la mitad.
flujo: Michelson y Morley buscan el éter y no lo encuentran (1887) > Einstein acepta que $c$ es constante (1905) > el tiempo deja de ser absoluto > masa y energía son lo mismo
! Aplicar $E_c=\frac12mv^2$ a velocidades cercanas a $c$.
! Confundir quién mide el tiempo propio.
> Cae como cuestión con $\gamma$ o con masa y energía: aceleradores, muones, gemelos.
clasifica: Una nave pasa a gran velocidad. ¿Quién lo mide? | Desde fuera: la nave más corta, su reloj más lento ; Desde dentro: la longitud propia, el tiempo propio
escribe: Explica qué significa $E=mc^2$ y pon un ejemplo. | La masa es una forma de energía ; $c^2$ es enorme: 1 g equivale a $9\cdot10^{13}$ J ; En la fisión y en la fusión desaparece un poco de masa y sale energía ; Un cuerpo en reposo ya tiene energía por tener masa
num: Una nave de 100 m pasa a $0{,}8c$. ¿Cuánto mide para ti? | 60 | m => $100/1{,}67$: se acorta en la dirección del movimiento.
* ¿Por qué nada con masa llega a la velocidad de la luz? | Haría falta energía infinita => $\gamma$ crece sin límite. | Los motores no dan para más => No es un problema técnico. | El roce del espacio lo frena => En el vacío tampoco se puede.
ver: graf -0.05 1.05 -0.5 8 | f 1/sqrt(1-x^2) en 0 0.991 :: La energía crece con $\gamma$ | vert 1 $c$ ^0
* Una nave pasa muy deprisa. ¿Qué le ves más corto? | el largo => Solo la dirección en que se mueve. | el alto => No cambia. | todo por igual => Solo se contrae en una dirección.
* ¿Cuánta energía en reposo tiene 1 kg de plomo comparado con 1 kg de agua? | la misma => Solo depende de la masa. | más el plomo => Pesa igual: es un kilo. | más el agua => El material no importa.
? ¿Qué energía en reposo tiene un electrón? :: 0,511 MeV.
? ¿Qué es el tiempo propio? :: El que mide un reloj que está en el lugar donde ocurren los sucesos. Es el más corto de todos.
? ¿En qué dirección se contrae un objeto que se mueve muy deprisa? :: Solo en la dirección del movimiento.

# fisica-nuclear | El núcleo y sus desintegraciones | Física del siglo XX
idea: Un núcleo pesa menos que sus piezas. Lo que falta es lo que lo mantiene unido.
## La masa que falta
% dib 100 56 | poli gris 47,46 53,46 50,20 & bola a1 14 20 3.4 rojo + & bola a2 22 20 3.4 rojo + & bola a3 30 20 3.4 azul & bola a4 38 20 3.4 azul & n0=linea 8 25 44 25 tinta & t 25 31 4,0319 u & t 25 11 2 protones y 2 neutrones :: Se pesan sueltos | bola b1 70.6 18 3.4 rojo + & bola b2 76.4 18 3.4 azul & bola b3 70.6 23.6 3.4 azul & bola b4 76.4 23.6 3.4 rojo + & quita n0 & linea 8 28 50 20 tinta & linea 50 20 92 12 tinta & mueve a1 14 20 14 22.4 & mueve a2 22 20 22 21 & mueve a3 30 20 30 19.4 & mueve a4 38 20 38 18 & mueve b1 70.6 18 70.6 7 & mueve b2 76.4 18 76.4 6 & mueve b3 70.6 23.6 70.6 12.4 & mueve b4 76.4 23.6 76.4 11.4 & t 74 24 4,0015 u & t 74 29 núcleo de helio :: Se pesan juntos: pesan menos | ico z 88 38 5.4 ambar zap & t 73 38 0,0304 u & t 76 49 unos 28 MeV :: Lo que falta salió como energía al unirse
- Pesa dos protones y dos neutrones sueltos. ^0
- Ahora pesa el núcleo que forman juntos: pesa **menos**. ^1
- Lo que falta es el **defecto de masa**: se fue como energía al unirse. ^2
- Para separarlos habría que devolver esa energía de enlace. ^2
= Defecto de masa: $\Delta m=Zm_p+(A-Z)m_n-M$
= Energía de enlace: $E=\Delta m\,c^2$
## Qué núcleos aguantan más
% nucleon
- Lo que mide la estabilidad es la energía de enlace **por nucleón**. ^0
- El hierro está en la cima: ahí están los núcleos más estables. ^0
- Unir núcleos ligeros libera energía: **fusión**. Es lo que hace el Sol. ^1
- Partir núcleos pesados también: **fisión**. Es lo que hacen las centrales. ^2
## Tres maneras de desintegrarse
% radia alfa | beta | gamma
- **Alfa**: el núcleo expulsa dos protones y dos neutrones. ^0
- **Beta**: un neutrón se convierte en protón y sale un electrón (y un antineutrino). ^1
- **Gamma**: el núcleo suelta energía en forma de luz. No cambia de elemento. ^2
- La que menos penetra es la que más ioniza: la alfa. ^2
pre: Un neutrón de un núcleo se convierte en protón. ¿Qué sale del núcleo? | Un electrón => Y un antineutrino: es la desintegración beta. | Un núcleo de helio => Eso es la alfa. | Solo luz => Eso es la gamma, y no cambia el número de protones.
## Escribir la reacción
% dib 100 56 | bola a0 16.0 22.0 2.7 rojo & bola a1 21.0 22.0 2.7 azul & bola a2 18.5 26.3 2.7 rojo & bola a3 13.5 26.3 2.7 azul & bola a4 11.0 22.0 2.7 rojo & bola a5 13.5 17.7 2.7 azul & bola a6 18.5 17.7 2.7 rojo & bola h1 48 17 2.7 rojo & bola h2 52.4 17 2.7 azul & bola h3 48 21.4 2.7 azul & bola h4 52.4 21.4 2.7 rojo & flecha 27 22 42 20 tinta & t 50 30 alfa & t 80 14 $Z$: baja 2 & t 80 22 $A$: baja 4 :: Alfa: sale un núcleo de helio | ! bola b0 16.0 22.0 2.7 rojo & bola b1 21.0 22.0 2.7 azul & bola b2 18.5 26.3 2.7 rojo & bola b3 13.5 26.3 2.7 azul & bola b4 11.0 22.0 2.7 rojo & bola b5 13.5 17.7 2.7 azul & bola b6 18.5 17.7 2.7 rojo & tinte b1 rojo & bola e 50 20 2.9 verde − & flecha 27 22 44 20 tinta & t 50 30 beta − & t 80 14 $Z$: sube 1 & t 80 22 $A$: igual & t 16 38 un neutrón se hace protón :: Beta menos: sale un electrón | ! bola c0 16.0 22.0 2.7 rojo & bola c1 21.0 22.0 2.7 azul & bola c2 18.5 26.3 2.7 rojo & bola c3 13.5 26.3 2.7 azul & bola c4 11.0 22.0 2.7 rojo & bola c5 13.5 17.7 2.7 azul & bola c6 18.5 17.7 2.7 rojo & tinte c0 azul & bola p 50 20 2.9 ambar + & flecha 27 22 44 20 tinta & t 50 30 beta + & t 80 14 $Z$: baja 1 & t 80 22 $A$: igual & t 16 38 un protón se hace neutrón :: Beta más: sale un positrón | ! bola d0 16.0 22.0 2.7 rojo & bola d1 21.0 22.0 2.7 azul & bola d2 18.5 26.3 2.7 rojo & bola d3 13.5 26.3 2.7 azul & bola d4 11.0 22.0 2.7 rojo & bola d5 13.5 17.7 2.7 azul & bola d6 18.5 17.7 2.7 rojo & curva lila 27.0,21.0 27.7,19.2 28.4,18.1 29.1,18.2 29.8,19.5 30.4,21.4 31.1,23.1 31.8,24.0 32.5,23.6 33.2,22.1 33.9,20.2 34.6,18.6 35.2,18.0 35.9,18.6 36.6,20.2 37.3,22.1 38.0,23.6 38.7,24.0 39.4,23.1 40.1,21.4 40.8,19.5 41.4,18.2 42.1,18.1 42.8,19.2 43.5,21.0 44.2,22.8 44.9,23.9 45.6,23.8 46.2,22.5 46.9,20.6 47.6,18.9 48.3,18.0 49.0,18.4 49.7,19.9 50.4,21.8 51.1,23.4 51.8,24.0 52.4,23.4 53.1,21.8 53.8,19.9 54.5,18.4 55.2,18.0 55.9,18.9 56.6,20.6 57.2,22.5 57.9,23.8 58.6,23.9 59.3,22.8 60.0,21.0 & t 46 30 gamma & t 80 14 $Z$: igual & t 80 22 $A$: igual :: Gamma: sale un fotón. Solo pierde energía
- Arriba y abajo tienen que cuadrar: se conservan $A$ y $Z$. ^0
- En la beta menos, un neutrón pasa a protón: $Z$ sube y $A$ no cambia. ^1
- En la beta más, al revés. ^2
- En la gamma no cambia ningún nucleón. ^3
! Restar uno al número atómico en la beta menos: un neutrón pasa a protón, así que sube.
> Completar una reacción nuclear o calcular la energía de enlace por nucleón.
nombra: Qué para a cada radiación | 3 | papel ; aluminio ; plomo
orden: De la que menos penetra a la que más | Alfa > Beta > Gamma
escribe: Explica qué es el defecto de masa y por qué son estables los núcleos como el hierro. | El núcleo pesa menos que sus partículas por separado ; Esa diferencia es la energía de enlace: $E=\Delta m\,c^2$ ; Para comparar núcleos se divide entre el número de nucleones ; El máximo está cerca del hierro: los ligeros se unen y los pesados se parten
* ¿Por qué un núcleo pesa menos que sus piezas sueltas? | Parte de la masa se fue como energía => $E=\Delta m\,c^2$. | Ha perdido sus electrones => El defecto de masa es del núcleo. | Los protones pesan menos dentro => Lo que cambia es la energía del conjunto.
* ¿Qué indica que un núcleo es muy estable? | Mucha energía de enlace por nucleón => El máximo está cerca del hierro-56. | Mucha energía de enlace total => El uranio tiene más total y es inestable. | Muchos protones y neutrones => Los muy pesados suelen ser inestables.
ver: nucleon ^0
num: El radio-226 ($Z=88$) emite una partícula alfa. ¿Qué número másico tiene el núcleo que queda? | 222 | => $A$ baja 4 y $Z$ baja 2: es radón-222.
* Un núcleo sufre una desintegración beta menos. ¿Qué le pasa a su número atómico? | Sube uno => Un neutrón se ha convertido en protón. | Baja uno => Eso es la beta más. | Baja dos => Eso es la alfa.
* Un núcleo emite radiación gamma. ¿En qué se convierte? | sigue siendo el mismo => Solo pierde energía. | en otro elemento => Haría falta cambiar $Z$. | en un isótopo => Haría falta cambiar $A$.
? ¿Qué se conserva en una reacción nuclear? :: El número másico A, la carga Z, la energía total (incluida la masa) y el momento lineal.
? ¿Qué fuerza mantiene unido el núcleo? :: La interacción nuclear fuerte, de muy corto alcance.
? ¿Qué partícula se emite además del electrón en la desintegración beta menos? :: Un antineutrino electrónico.
? ¿Qué diferencia hay entre fisión y fusión? :: La fisión parte un núcleo pesado en dos; la fusión une dos ligeros. En las dos se libera energía.
? ¿Qué frena cada tipo de radiación? :: La alfa, un papel; la beta, una lámina de aluminio; la gamma, plomo.

# desintegracion | Ley de desintegración, fisión y usos | Física del siglo XX
idea: Cada cierto tiempo, la mitad. Con esa regla se fecha un hueso o se trata un tumor.
## Cada cierto tiempo, la mitad
% semi 64 8 días
- No se sabe cuál se desintegrará, pero sí cuántos. ^0
- En un **periodo de semidesintegración** cae la mitad. ^1
- En el siguiente, la mitad de los que quedaban. No el resto. ^2
- Nunca se acaban de golpe: es una exponencial. ^3
= Ley de desintegración: $N=N_0e^{-\lambda t}$
= Periodo de semidesintegración: $T_{1/2}=\dfrac{\ln2}{\lambda}$
= Actividad: $A=\lambda N$ en becquerelios (Bq)
@ nucleos
## Partir un núcleo
% dib 100 56 | bola u 44 28 10 azul U-235 & bola n 6 28 1.8 gris n :: Un neutrón va hacia el uranio | mueve n 34 28 | quita u n & bola a 38 16 6.5 lila Kr & bola b 38 41 7.5 cian Ba :: Se parte en dos | bola x 56 28 1.8 gris & bola y 55 22 1.8 gris & bola z 55 34 1.8 gris & mueve x 88 28 & mueve y 84 8 & mueve z 84 48 & t 72 54 3 neutrones más: la cadena sigue
- Un neutrón choca con un núcleo de uranio-235. ^1
- El núcleo se parte en dos más ligeros y libera mucha energía. ^2
- Salen también dos o tres neutrones, que pueden partir otros núcleos: **reacción en cadena**. ^3
- En una central se controla absorbiendo parte de esos neutrones. ^3
pre: Una fisión suelta tres neutrones y cada uno parte otro núcleo, que suelta tres más. ¿Cuántos hay ya? | 9 => Tres núcleos por tres neutrones. | 6 => Se multiplica en cada vuelta, no se suma. | 3 => Esos son los de la primera fisión.
## Para qué sirve
% dib 100 56 | fig p 24 27 28 azul persona & bola t 24 28 2.6 rojo & +flecha 6 18 20.4 26 lila & +flecha 42 18 27.6 26 lila & +flecha 6 38 20.4 30 lila & +flecha 42 38 27.6 30 lila & t 24 46 radioterapia :: Muchos haces débiles se cruzan en el tumor | ico b 62 14 6 tierra bone & caja c1 80 10 20 4 verde & caja c2 75 16 10 4 verde & caja c3 72.5 22 5 4 verde & t 82 28 5730 años por paso :: Carbono-14: queda la mitad cada 5730 años | ico j 62 40 5 cian syringe & t 70 49 esterilizar :: Mata microbios sin calentar | ico z 88 40 5 ambar zap & t 90 49 electricidad :: Y en una central mueve turbinas
- En medicina destruye tumores y permite ver dentro del cuerpo. ^0
- El carbono-14 dice cuándo murió un ser vivo: queda la mitad cada 5 730 años. ^1
- También esteriliza material médico. ^2
- Y produce electricidad. ^3
ej: Una muestra tiene un periodo de semidesintegración de 8 días. ¿Qué fracción queda a los 24 días? || Han pasado 3 periodos: $\left(\tfrac12\right)^3=\tfrac18$, el 12,5 %.
! Confundir la vida media $\tau=1/\lambda$ con el periodo de semidesintegración.
! Usar unidades de tiempo distintas en $\lambda$ y en $t$.
> Datación con carbono-14: despeja $t=\dfrac{1}{\lambda}\ln\dfrac{N_0}{N}$.
escribe: Una muestra tiene un periodo de semidesintegración de 8 días. ¿Qué fracción queda a los 24 días? Halla la constante. | $24=3\cdot8$: han pasado tres periodos ; Queda $\left(\frac12\right)^3=\frac18$ ; $\lambda=\frac{\ln2}{T_{1/2}}=0{,}087\ \text{días}^{-1}$ ; La ley general es $N=N_0e^{-\lambda t}$
num: Hay 40 g de una sustancia que se reduce a la mitad cada 5 años. ¿Cuántos gramos quedan a los 15 años? | 5 | g => Tres periodos: 20, 10 y 5.
* ¿Qué hacen las barras de control de una central nuclear? | absorber neutrones => Así cada fisión provoca solo otra. | dar más uranio => El combustible va aparte. | enfriar el agua => De eso se encarga el circuito.
* Un hueso tiene la mitad del carbono-14 de un ser vivo. ¿Cuánto hace que murió? | unos 5730 años => Justo un periodo. | unos 11 460 años => Quedaría la cuarta parte. | unos 2865 años => Quedaría más de la mitad.
* ¿Qué mantiene una reacción en cadena? | los neutrones que salen => Cada uno puede partir otro núcleo. | el calor del agua => El calor es el resultado. | los rayos gamma => No parten el uranio.
? ¿Qué es el periodo de semidesintegración? :: El tiempo que tarda en desintegrarse la mitad de los núcleos de una muestra.
? ¿Qué es la actividad de una muestra radiactiva? :: Los núcleos que se desintegran cada segundo. Se mide en becquerelios.
? ¿Qué es una reacción en cadena? :: La que se mantiene sola: los neutrones de una fisión provocan las siguientes.
guia: El yodo-131 tiene un periodo de semidesintegración de 8 días. Hay 80 mg.
ver: semi 80 8 días ^0
paso num: ¿Cuántos miligramos quedan a los 8 días? | 40 | mg => Ha pasado un periodo: la mitad.
paso num: ¿Y a los 16 días? | 20 | mg => La mitad de los 40 que quedaban.
paso num: ¿Y a los 24 días? | 10 | mg => Tres periodos: $80/2^3$.
fin: A los 24 días quedan 10 mg, la octava parte. Con la fórmula, $\lambda=\ln2/8\approx0{,}087$ por día.

# particulas | Quarks y leptones | Física del siglo XX
idea: Dentro del átomo, el núcleo; dentro del protón, tres quarks. El electrón ya no se abre más.
## Más y más pequeño
% anida Materia > Átomo > Núcleo > Protón > Quark
- La materia está hecha de átomos, y el átomo es casi todo vacío. ^1
- En su centro está el núcleo, con protones y neutrones. ^3
- Y dentro de cada uno, tres **quarks**. ^4
- El electrón, en cambio, no tiene piezas: es **elemental**. ^4
## Por dentro de un protón
% dib 100 56 | bola P 28 26 18 suave & bola N 74 26 18 suave & t 28 50 protón & t 74 50 neutrón | bola a 22 20 5 rojo u & bola b 35 20 5 rojo u & bola c 28 34 5 azul d & vibra a 0.6 0.6 & vibra b 0.6 0.6 & vibra c 0.6 0.6 :: $\frac23+\frac23-\frac13=1$ | bola d 68 20 5 rojo u & bola e 81 20 5 azul d & bola f 74 34 5 azul d & vibra d 0.6 0.6 & vibra e 0.6 0.6 & vibra f 0.6 0.6 :: $\frac23-\frac13-\frac13=0$
- El quark *u* tiene carga $+\frac23$ y el *d*, $-\frac13$. ^1
- Dos *u* y un *d* suman $+1$: un **protón**. ^1
- Un *u* y dos *d* suman cero: un **neutrón**. ^2
- Los quarks no salen sueltos: siempre van en grupo. ^2
## La familia completa
% tabla Familia ; Quarks ; Leptones / 1.ª ; arriba (u), abajo (d) ; electrón y su neutrino / 2.ª ; encanto (c), extraño (s) ; muon y su neutrino / 3.ª ; cima (t), fondo (b) ; tau y su neutrino | fila 1 Con estos se construye toda la materia normal | fila 3 Cada familia pesa más que la anterior | col 2 Forman hadrones | col 3 Van sueltos
- La primera familia basta para hacer todo lo que tocas. ^1
- Las otras dos son copias más pesadas, y casi todas duran poquísimo. ^2
- Los **quarks** se agrupan en **hadrones**. ^3
- Los **leptones** van por libre. ^4
pre: ¿De qué familia salen las piezas de tu mano? | De la primera => Quarks arriba y abajo, y electrones. | De la segunda => Sus partículas duran poquísimo. | De la tercera => Es la más pesada y la más inestable.
## Hadrones: de tres o de dos
% arbol Hadrones > Bariones, 3 quarks: protón, neutrón ; Mesones, quark y antiquark: pion, kaón
- Tres quarks juntos son un **barión**. ^1
- Un quark con un antiquark es un **mesón**. ^2
! Decir que el electrón está hecho de quarks: es elemental.
> Clasificar partículas o comprobar la carga de una combinación de quarks.
parejas: Composición | Protón = uud ; Neutrón = udd ; Mesón = quark y antiquark ; Fotón = sin quarks
escribe: Explica de qué están hechos un protón y un neutrón y cómo se clasifican las partículas. | Protón: dos quarks *up* y uno *down*, carga $+1$ ; Neutrón: uno *up* y dos *down*, carga 0 ; Quarks y leptones, como el electrón, son elementales ; Los hadrones están hechos de quarks: bariones de tres, mesones de quark y antiquark
* ¿Cuál de estas partículas es elemental? | El electrón => Es un leptón: no tiene piezas. | El protón => Está hecho de tres quarks. | El neutrón => También lleva tres quarks.
* ¿Qué carga tiene una partícula *uud*? | +1 => $\frac23+\frac23-\frac13$: es un protón. | 0 => Es la del neutrón, *udd*. | −1 => Es la del electrón.
* ¿De qué está hecho un mesón? | de quark y antiquark => Son dos piezas. | de tres quarks => Es un barión. | de dos electrones => Los leptones van por libre.
* ¿Cuál de estas partículas es un leptón? | el neutrino => Va por libre, como el electrón. | el neutrón => Está hecho de tres quarks. | el protón => Es un barión.
? ¿De qué quarks está hecho un protón? :: De dos *u* y un *d*: su carga es $\frac23+\frac23-\frac13=+1$.
? ¿Qué diferencia un barión de un mesón? :: El barión tiene tres quarks; el mesón, un quark y un antiquark.
? ¿Qué es un hadrón? :: Una partícula hecha de quarks, como el protón o los mesones.
guia: Una partícula está formada por los quarks *u*, *d* y *d*. ¿Cuál es?
ver: dib 100 56 | bola P 34 28 22 suave & bola a 27 21 6 rojo u & bola b 42 21 6 azul d & bola c 34 38 6 azul d | t 78 14 tres quarks: barión | t 78 28 $\frac23-\frac13-\frac13=0$ | T 78 42 neutrón ^0
paso: Tiene tres quarks. ¿Qué tipo de partícula es? | Un barión => Los bariones llevan tres quarks. | Un mesón => Los mesones llevan un quark y un antiquark. | Un leptón => Los leptones no llevan quarks.
paso num: ¿Qué carga tiene? | 0 | => $\frac23-\frac13-\frac13$.
paso: ¿Qué partícula es? | Un neutrón => Barión sin carga: *udd*. | Un protón => El protón es *uud* y tiene carga $+1$. | Un neutrino => Tampoco tiene carga, pero es un leptón.
fin: *udd* es el neutrón: un barión sin carga.

# interacciones | Fuerzas, antimateria y aceleradores | Física del siglo XX
idea: Cuatro fuerzas para todo lo que ocurre. Y choques que fabrican materia con energía.
## Las cuatro fuerzas
% dib 100 56 | bola n0 13.0 20.0 2.7 rojo & bola n1 18.0 20.0 2.7 azul & bola n2 15.5 24.3 2.7 rojo & bola n3 10.5 24.3 2.7 azul & bola n4 8.0 20.0 2.7 rojo & bola n5 10.5 15.7 2.7 azul & bola n6 15.5 15.7 2.7 rojo & t 13 34 fuerte & t 13 39 $10^{-15}$ m & t 13 46 gluones :: Fuerte: mantiene unido el núcleo | bola k 38 20 3.4 rojo + & bola e 38 9 2.9 azul − & arco 38 20 11 0 359 gris & t 38 34 electromagnética & t 38 41 infinito & t 38 46 fotón :: Electromagnética: la luz, la química, los imanes | bola w1 58 20 3 azul & flecha 62.5 20 67.5 20 tinta & bola w2 71.5 20 3 rojo & bola w3 71.5 11 2.9 verde − & t 64.5 28.5 débil & t 64.5 39 $10^{-18}$ m & t 64.5 46 $W$ y $Z$ :: Débil: transforma un neutrón en un protón | bola s 90 23 5 ambar & bola t 90 10 2.4 azul & flecha 90 13 90 17 tinta & t 89 34 gravitatoria & t 89 41 infinito & t 89 46 ¿gravitón? :: Gravitatoria: la más floja, pero siempre suma
- La **fuerte** pega los quarks y sujeta el núcleo. ^0
- La **electromagnética** está detrás de la luz y de la química. ^1
- La **débil** transforma unas partículas en otras: causa la desintegración beta. ^2
- La **gravitatoria** es la más floja de todas. El gravitón no se ha detectado. ^3
## Materia y antimateria
% dib 100 56 | bola a 18 26 5 azul e⁻ & bola b 82 26 5 rojo e⁺ :: Misma masa, carga opuesta | mueve a 45 26 & mueve b 55 26 | quita a b & flecha 50 26 14 10 ambar fotón & flecha 50 26 86 42 ambar fotón :: Toda su masa se vuelve luz
- Cada partícula tiene su **antipartícula**: igual masa y carga contraria. ^0
- Si se encuentran, se **aniquilan**. ^1
- Su masa se convierte en energía, aquí en fotones: $E=mc^2$. ^2
- También ocurre al revés: de la energía de un choque salen partículas nuevas. ^2
pre: Un fotón muy energético crea un electrón junto a un núcleo. ¿Qué aparece con él? | Un positrón => La carga total tiene que seguir siendo la misma. | Un protón => Su antipartícula pesa lo mismo que él. | Un neutrón => No tiene carga: no compensaría la del electrón.
## Cómo se buscan
% dib 100 56 | arco 50 28 22 0 360 gris & bola a 72 28 2 rojo & bola b 28 28 2 azul :: Un anillo de kilómetros bajo tierra | gira a 50 28 0,5 & gira b 50 28 -0,5 :: Campos eléctricos aceleran; campos magnéticos curvan | t 50 26 chocan y salen & t 50 32 partículas nuevas :: En 2012, el CERN detectó el bosón de Higgs
- Un **acelerador** lanza partículas casi a la velocidad de la luz. ^0
- Los campos eléctricos las aceleran y los magnéticos las hacen girar. ^1
- Al chocar, la energía se convierte en partículas nuevas. ^2
- Así apareció en 2012 el **bosón de Higgs**, que explica por qué las partículas elementales tienen masa. ^2
! Decir que la gravedad es muy fuerte porque nos sujeta al suelo: es la más débil de las cuatro.
> Cae como cuestión corta: clasificar partículas, comprobar cargas o nombrar interacciones.
orden: De más intensa a menos | Fuerte > Electromagnética > Débil > Gravitatoria
escribe: Nombra las cuatro interacciones fundamentales y di qué hace cada una. | Fuerte: une los quarks y el núcleo ; Electromagnética: actúa entre cargas y une los átomos ; Débil: causa la desintegración beta ; Gravitatoria: la más débil, pero la que manda a gran escala
* ¿Qué interacción causa la desintegración beta? | La débil => Cambia un quark *d* en uno *u*. | La fuerte => Mantiene unido el núcleo. | La electromagnética => Actúa sobre las cargas.
* Un electrón se encuentra con un positrón. ¿Qué queda? | Fotones => Toda la masa se convierte en energía. | Un neutrón => Un neutrón pesa mucho más que los dos. | Dos electrones => La carga total debe seguir siendo cero.
ver: dib 100 56 | bola a 18 26 5 azul e⁻ & bola b 82 26 5 rojo e⁺ | mueve a 45 26 & mueve b 55 26 | quita a b & flecha 50 26 14 10 ambar fotón & flecha 50 26 86 42 ambar fotón ^1
* ¿Qué fuerza sujeta los protones dentro del núcleo? | la fuerte => Vence a su repulsión. | la gravitatoria => Es ridículamente débil. | la electromagnética => Los separa.
* En un acelerador circular, ¿para qué sirven los imanes? | para curvar el camino => Un campo magnético no cambia la rapidez. | para dar velocidad => De eso se encargan los campos eléctricos. | para frenar los choques => Se busca lo contrario.
? ¿Qué es la antimateria? :: Partículas con la misma masa y carga opuesta. Al juntarse con su pareja se aniquilan y producen fotones.
? ¿Qué confirma el bosón de Higgs? :: La existencia del campo que da masa a las partículas elementales.
? ¿Cuáles son las cuatro interacciones, de más a menos intensa? :: Fuerte, electromagnética, débil y gravitatoria.
`);
