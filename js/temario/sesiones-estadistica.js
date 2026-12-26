/* Sesiones de Matemáticas, Estadística. Formato en js/materias.js; los apuntes completos están en estadistica.js. */
window.SESIONES = window.SESIONES || {};
window.leerTemas(String.raw`
# muestreo | Muestreo
idea: Para saber si la sopa está salada no te la bebes entera: pruebas una cucharada bien removida.
## El todo y la cucharada
% puntos 100 | 88 el resto de la **población** ; 12 tu **muestra**
- La **población** es todo el grupo que te interesa. ^0
- Casi nunca puedes preguntar a todo el mundo. ^0
- La **muestra** es la parte que sí miras. Con ella intentas acertar cómo es el todo. ^1
## El dato de verdad y el que mides
% dib 100 56 | bola p0 7 9 1.5 azul & bola p1 11 9 1.5 azul & bola p2 15 9 1.5 azul & bola p3 19 9 1.5 azul & bola p4 23 9 1.5 ambar & bola p5 27 9 1.5 azul & bola p6 31 9 1.5 azul & bola p7 35 9 1.5 azul & bola p8 39 9 1.5 azul & bola p9 43 9 1.5 azul & bola p10 7 13.6 1.5 ambar & bola p11 11 13.6 1.5 azul & bola p12 15 13.6 1.5 azul & bola p13 19 13.6 1.5 azul & bola p14 23 13.6 1.5 azul & bola p15 27 13.6 1.5 ambar & bola p16 31 13.6 1.5 azul & bola p17 35 13.6 1.5 azul & bola p18 39 13.6 1.5 azul & bola p19 43 13.6 1.5 ambar & bola p20 7 18.2 1.5 azul & bola p21 11 18.2 1.5 azul & bola p22 15 18.2 1.5 ambar & bola p23 19 18.2 1.5 azul & bola p24 23 18.2 1.5 azul & bola p25 27 18.2 1.5 ambar & bola p26 31 18.2 1.5 azul & bola p27 35 18.2 1.5 azul & bola p28 39 18.2 1.5 azul & bola p29 43 18.2 1.5 ambar & bola p30 7 22.8 1.5 azul & bola p31 11 22.8 1.5 azul & bola p32 15 22.8 1.5 ambar & bola p33 19 22.8 1.5 ambar & bola p34 23 22.8 1.5 azul & bola p35 27 22.8 1.5 azul & bola p36 31 22.8 1.5 azul & bola p37 35 22.8 1.5 ambar & bola p38 39 22.8 1.5 ambar & bola p39 43 22.8 1.5 azul & bola p40 7 27.4 1.5 ambar & bola p41 11 27.4 1.5 ambar & bola p42 15 27.4 1.5 ambar & bola p43 19 27.4 1.5 azul & bola p44 23 27.4 1.5 azul & bola p45 27 27.4 1.5 ambar & bola p46 31 27.4 1.5 ambar & bola p47 35 27.4 1.5 ambar & bola p48 39 27.4 1.5 azul & bola p49 43 27.4 1.5 azul & bola p50 7 32 1.5 ambar & bola p51 11 32 1.5 ambar & bola p52 15 32 1.5 ambar & bola p53 19 32 1.5 ambar & bola p54 23 32 1.5 azul & bola p55 27 32 1.5 azul & bola p56 31 32 1.5 azul & bola p57 35 32 1.5 ambar & bola p58 39 32 1.5 ambar & bola p59 43 32 1.5 ambar & t 25 39 toda la población & t 25 46 $p=0{,}4$, no la sabes :: Parámetro: fijo, pero escondido | flecha 48 13 58 13 gris & bola m0 63 10.6 1.7 ambar & bola m1 67.6 10.6 1.7 azul & bola m2 72.2 10.6 1.7 ambar & bola m3 76.8 10.6 1.7 ambar & bola m4 81.4 10.6 1.7 azul & bola m5 63 15.2 1.7 azul & bola m6 67.6 15.2 1.7 ambar & bola m7 72.2 15.2 1.7 azul & bola m8 76.8 15.2 1.7 azul & bola m9 81.4 15.2 1.7 ambar & t 74 21 $\hat p=0{,}5$ :: Estadístico: lo calculas con tu muestra | flecha 48 31 58 31 gris & bola n0 63 29 1.7 azul & bola n1 67.6 29 1.7 azul & bola n2 72.2 29 1.7 ambar & bola n3 76.8 29 1.7 azul & bola n4 81.4 29 1.7 ambar & bola n5 63 33.6 1.7 azul & bola n6 67.6 33.6 1.7 azul & bola n7 72.2 33.6 1.7 azul & bola n8 76.8 33.6 1.7 ambar & bola n9 81.4 33.6 1.7 azul & t 74 40 $\hat p=0{,}3$ :: Otra muestra, otro resultado
- Los datos de la población, como su media $\mu$ o su proporción $p$, se llaman **parámetros**. Existen, pero no los conoces. ^0
- Los de la muestra, $\overline x$ y $\hat p$, se llaman **estadísticos**. Los calculas tú. ^1
- Si tomas otra muestra, el estadístico cambia un poco. ^2
## Cuatro maneras de elegir
% muestra
- Sesenta personas de tres cursos, repartidas en seis clases. ^0
- **Aleatorio simple**: un sorteo entre todas. ^1
- **Sistemático**: eliges una y luego vas de cinco en cinco. ^2
- **Estratificado**: un sorteo dentro de cada curso, para que todos estén representados. ^3
- **Por conglomerados**: sorteas clases y preguntas a la clase entera. ^4
pre: Metes los 600 nombres del instituto en una caja y sacas 40. ¿Qué muestreo es? | Aleatorio simple => Un solo sorteo entre todas las personas. | Estratificado => Habría un sorteo en cada curso. | Sistemático => Irías por la lista a saltos iguales.
## Repartir en proporción
% resuelve \dfrac{50}{500}=0{,}1 :: muestra entre población: 1 de cada 10 => 300\cdot0{,}1=30 :: los de la ESO => 200\cdot0{,}1=20 :: los de Bachillerato => 30+20=50 :: comprobación
- Un instituto tiene 300 personas en la ESO y 200 en Bachillerato. Quieres una muestra de 50. ^0
- Calcula qué parte coges: 1 de cada 10. ^0
- Coge esa misma parte de cada grupo. ^2
- Comprueba que suman lo que querías. ^3
## Una muestra grande no arregla una mala
% dib 100 56 | ico gy 26 11 6.4 naranja dumbbell & bola a0 10.6 24 1.6 naranja & bola a1 15 24 1.6 naranja & bola a2 19.4 24 1.6 naranja & bola a3 23.8 24 1.6 naranja & bola a4 28.2 24 1.6 naranja & bola a5 32.6 24 1.6 naranja & bola a6 37 24 1.6 naranja & bola a7 41.4 24 1.6 naranja & bola a8 10.6 28.6 1.6 naranja & bola a9 15 28.6 1.6 naranja & bola a10 19.4 28.6 1.6 naranja & bola a11 23.8 28.6 1.6 naranja & bola a12 28.2 28.6 1.6 naranja & bola a13 32.6 28.6 1.6 naranja & bola a14 37 28.6 1.6 naranja & bola a15 41.4 28.6 1.6 naranja & bola a16 10.6 33.2 1.6 naranja & bola a17 15 33.2 1.6 naranja & bola a18 19.4 33.2 1.6 naranja & bola a19 23.8 33.2 1.6 naranja & bola a20 28.2 33.2 1.6 naranja & bola a21 32.6 33.2 1.6 naranja & bola a22 37 33.2 1.6 naranja & bola a23 41.4 33.2 1.6 naranja & t 26 41 en la puerta & t 26 47 del gimnasio :: Mil respuestas, todas parecidas | ico ba 74 11 6.4 azul house & bola b0 65.4 24 1.6 naranja & bola b1 69.8 24 1.6 azul & bola b2 74.2 24 1.6 azul & bola b3 78.6 24 1.6 verde & bola b4 83 24 1.6 azul & bola b5 87.4 24 1.6 naranja & bola b6 91.8 24 1.6 lila & bola b7 96.2 24 1.6 azul & t 74 41 sorteo entre & t 74 47 todo el barrio :: Cien respuestas que se parecen al total
- ¿Cuánto deporte hace el barrio? Si solo preguntas donde te conviene, la muestra está **sesgada**. ^0
- Preguntar a más gente del mismo sitio no lo arregla. ^0
- Lo que importa es que todas las personas puedan salir elegidas. ^1
guia: Una empresa tiene 120 personas en fábrica, 60 en oficina y 20 en reparto. Quieres una muestra estratificada de 40.
ver: barras personas | fábrica 120 ; oficina 60 ; reparto 20 ^2
paso num: ¿Cuántas personas hay en total? | 200 | => $120+60+20$.
paso num: ¿Qué parte del total es la muestra? | 0,2 | => $\frac{40}{200}$: una de cada cinco.
paso num: ¿A cuántas personas de oficina preguntas? | 12 | => $60\cdot0{,}2$.
fin: 24, 12 y 4: suman 40.
escribe: Un instituto tiene 240 alumnos de ESO y 160 de Bachillerato. Explica cómo harías una muestra estratificada de 50. | Total 400: cada grupo aporta su proporción ; ESO: $50\cdot\frac{240}{400}=30$ ; Bachillerato: 20 ; Dentro de cada grupo se elige al azar
* Preguntas por deporte a quien sale de un gimnasio. ¿Qué le pasa a la muestra? | Está sesgada => Quien sale de ahí hace más deporte. | Es demasiado pequeña => El tamaño no es el problema. | Es estratificada => No hay ningún reparto por grupos.
* ¿Qué tipo de muestreo sortea dentro de cada grupo de edad? | Estratificado => Cada grupo es un estrato. | Sistemático => Eso es ir de $k$ en $k$. | Por conglomerados => Ahí se sortean grupos enteros.
* Eliges 3 clases al azar y preguntas a todo el alumnado de esas clases. ¿Qué muestreo es? | Por conglomerados => Se sortean grupos y entran enteros. | Estratificado => Habría que sortear dentro de cada clase. | Aleatorio simple => El sorteo sería entre personas.
num: Hay 300 estudiantes de 1.º y 200 de 2.º. En una muestra estratificada de 50, ¿cuántos son de 2.º? | 20 | => $50\cdot\frac{200}{500}$.
* Con la lista de la clase, eliges a una de cada diez personas empezando por una al azar. ¿Qué muestreo es? | Sistemático => Avanzas siempre con el mismo salto. | Estratificado => No has repartido a nadie por grupos. | Aleatorio simple => Solo la primera persona sale por sorteo.
clasifica: ¿Parámetro o estadístico? | Parámetro: media de toda la población, proporción real de votantes ; Estadístico: media de 100 encuestados, porcentaje en la muestra
? ¿Qué diferencia hay entre población y muestra? :: La población es todo el grupo que interesa; la muestra, la parte que se estudia.
? ¿Qué diferencia hay entre parámetro y estadístico? :: El parámetro es un dato de la población; el estadístico se calcula con la muestra.
? ¿Qué es el muestreo estratificado? :: Dividir la población en grupos y hacer un sorteo dentro de cada uno, normalmente en proporción a su tamaño.
? ¿Qué es el muestreo por conglomerados? :: Sortear grupos enteros y estudiar a todos sus miembros.
? ¿Qué es el muestreo sistemático? :: Elegir una persona al azar en una lista y después una de cada $k$.
? ¿Qué es una muestra sesgada? :: La que se elige de una manera que favorece a unas personas y deja fuera a otras, así que no representa a la población.
! Creer que una muestra grande siempre es buena.
> Una pregunta teórica corta o un reparto proporcional.

# media-muestral | La media muestral
idea: Las medias bailan menos que los datos: cuanto mayor es la muestra, más quietas.
## Un dato suelto y una media
% graf 430 570 0 0.11 | f 0.019947*exp(-((x-500)^2)/800) :: Un paquete suelto: puede alejarse bastante de 500 g | f 0.039894*exp(-((x-500)^2)/200) :: La media de 4 paquetes se aleja menos | f 0.099736*exp(-((x-500)^2)/32) :: La media de 25, muy poco
- Unos paquetes pesan 500 gramos de media, con desviación 20. ^0
- Un paquete suelto puede salir de 470 o de 530. ^0
- Si haces la media de 4, los que se pasan se compensan con los que no llegan. ^1
- Con 25, la media casi siempre cae muy cerca de 500. ^2
## Cuánto se estrecha
% resuelve \sigma_{\overline X}=\dfrac{\sigma}{\sqrt n} :: la desviación de las medias => \dfrac{20}{\sqrt4}=10 :: con 4 paquetes => \dfrac{20}{\sqrt{25}}=4 :: con 25
- La media de las medias sigue siendo $\mu$. ^0
- La desviación se divide entre la **raíz** de $n$. ^0
- Con cuatro veces más datos, la mitad de desviación. ^2
= Media muestral: $\overline X\sim N\left(\mu,\,\dfrac{\sigma}{\sqrt n}\right)$
## Aunque los datos no sean normales
% arbol ¿Puedo usar la normal con la media? > La población es normal: Sí, con cualquier tamaño ; No lo es, pero $n$ llega a 30: Sí, por el teorema central del límite ; No lo es y $n$ es pequeño: No
- Si la población es normal, la media también lo es. ^1
- Si no lo es, pero la muestra es grande, la media **acaba siendo casi normal**. ^2
- Eso dice el teorema central del límite. Suele pedirse $n\geq30$. ^2
pre: Los sueldos de un país no son normales. ¿Con cuántos datos la media ya se porta casi como una normal? | Con 50 => Pasa de 30. | Con 5 => Son muy pocos. | Con ninguno => El teorema central del límite dice que sí se puede.
## La misma pregunta, dos respuestas
% campana 500 4 | menos 492 :: La media de 25 paquetes por debajo de 492 | tip 492
- ¿Es raro que un paquete pese menos de 492? No: pasa en 1 de cada 3. ^0
- ¿Es raro que la **media de 25** baje de 492? Mucho: un 2,3 %. ^1
- La diferencia está en qué desviación usas: 4, no 20. ^2
guia: Unas bombillas duran de media 1000 horas, con desviación 60 y distribución normal. Coges 36. ¿Qué probabilidad hay de que su media pase de 1015?
ver: formula \sigma_{\bar x}=\dfrac{\p1{\sigma}}{\sqrt{\p2{n}}} | la de una bombilla: 60 ; bombillas que coges: 36 ^1
paso num: ¿Qué desviación tiene la media de 36 bombillas? | 10 | => $\frac{60}{\sqrt{36}}$.
paso num: ¿Cuánto vale $z$ para 1015? | 1,5 | => $\frac{1015-1000}{10}$.
ver: campana 1000 10 | mas 1015 :: La media de 36 bombillas por encima de 1015 | tip 1015 ^0
paso num: $P(Z\leq1{,}5)=0{,}9332$. ¿Qué probabilidad te piden? | 0,0668 | => $1-0{,}9332$.
fin: Primero cambia la desviación; después, tipifica como siempre.
escribe: Un peso sigue $N(500;\,20)$. Halla la probabilidad de que la media de 16 paquetes baje de 490. ($P(Z\leq2)=0{,}9772$) | La media sigue $N\left(500;\,\frac{20}{\sqrt{16}}\right)=N(500;\,5)$ ; $z=\frac{490-500}{5}=-2$ ; $1-0{,}9772=0{,}0228$ ; La media varía menos que un paquete suelto
* La muestra pasa de 25 a 100 datos. ¿Qué le ocurre a la desviación de la media? | Se divide entre 2 => $\sqrt4=2$. | Se divide entre 4 => Va con la raíz. | Se queda igual => Depende de $n$.
* ¿Qué desviación usas si preguntan por **una** bombilla elegida al azar? | $\sigma$ => Es un solo dato. | $\frac{\sigma}{\sqrt n}$ => Esa es para la media de una muestra. | $\frac{\sigma}{n}$ => Esa no se usa.
num: $\sigma=12$ y tomas muestras de 9. ¿Cuál es la desviación de la media muestral? | 4 | => $\frac{12}{3}$.
num: $\sigma=15$ y la media muestral tiene desviación 3. ¿De qué tamaño es la muestra? | 25 | => $\frac{15}{\sqrt n}=3$, así que $\sqrt n=5$.
* La población no es normal y tomas muestras de 100. ¿Cómo se reparte la media muestral? | Casi como una normal => Con muestras de 30 o más lo asegura el teorema central del límite. | Igual que la población => Las medias se parecen entre sí más que los datos sueltos. | De una forma que no se puede saber => Con muestras grandes sale siempre una campana.
clasifica: ¿Qué desviación usas? | $\sigma$: una persona al azar, un solo paquete ; $\frac{\sigma}{\sqrt n}$: la media de 40 personas, el peso medio de una caja de 25
? ¿Qué distribución sigue la media de una muestra de tamaño $n$? :: $N\left(\mu,\dfrac{\sigma}{\sqrt n}\right)$, si la población es normal o la muestra es grande (30 o más).
? ¿Entre qué se divide $\sigma$ para hallar la desviación de la media muestral? :: Entre la raíz cuadrada del tamaño de la muestra.
? ¿Qué dice el teorema central del límite? :: Que la media de muestras grandes sigue aproximadamente una normal, aunque la población no lo sea.
? ¿Cuántas veces hay que aumentar la muestra para reducir a la mitad la desviación de la media? :: Cuatro veces.
! Usar $\sigma$ en lugar de $\frac{\sigma}{\sqrt n}$.
> Probabilidad sobre la media de una muestra, junto a un intervalo.

# intervalos | Intervalo de confianza
idea: No sabes la media exacta, pero sí una red en la que casi seguro está.
## Lanzar una red
% rango 80 3,92
- La media de tu muestra es 80. La de toda la población estará **cerca**, pero no sabes cuánto. ^0
- Así que abres los brazos lo mismo a cada lado: es el **error**. ^1
- Lo que queda dentro es el **intervalo de confianza**. ^2
## Qué quiere decir 95 %
% intervalos 95
- Imagina que veinte personas repiten el estudio, cada una con su muestra. ^0
- Cada una obtiene un intervalo distinto. ^0
- Con un 95 % de confianza, unos 19 de cada 20 atrapan la media de verdad. ^0
- Alguno se escapa, y no sabes si es el tuyo. ^0
## Cuánto se abre
% resuelve E=z_{\alpha/2}\cdot\dfrac{\sigma}{\sqrt n} :: cuánta confianza, por cuánto bailan las medias => E=1{,}96\cdot\dfrac{12}{\sqrt{36}} :: con el 95 %, σ = 12 y n = 36 => E=1{,}96\cdot2=3{,}92
- Un trozo depende de la **confianza** que pides: 1,96 para el 95 %. ^1
- El otro, de cuánto bailan las medias: $\frac{\sigma}{\sqrt n}$. ^1
- Se multiplican y sale el error. ^2
= Intervalo: $\left(\overline x-z_{\alpha/2}\dfrac{\sigma}{\sqrt n},\;\;\overline x+z_{\alpha/2}\dfrac{\sigma}{\sqrt n}\right)$
## De dónde sale el 1,96
% campana 0 1 | entre -1,96 1,96 :: El 95 % del centro | menos 1,96 :: Por debajo de 1,96 queda el 97,5 %
- Quieres el 95 % **del centro**. Sobra un 5 %, repartido en dos colas de 2,5 %. ^1
- Por debajo de 1,96 está el centro y la cola izquierda: 97,5 %. ^2
- Por eso en la tabla se busca **0,975**, no 0,95. ^2
pre: Bajas a un 90 % de confianza. ¿Cuánto sobra en cada cola? | El 5 % => Sobra un 10 %, repartido en dos. | El 10 % => Es lo que sobra en total. | El 2,5 % => Eso es con el 95 %.
## Los tres valores de siempre
% campana 0 1 | entre -1,645 1,645 :: 90 %: busca 0,95 en la tabla y sale 1,645 | entre -1,96 1,96 :: 95 %: busca 0,975 y sale 1,96 | entre -2,575 2,575 :: 99 %: busca 0,995 y sale 2,575
- La campana entera es el 100 %. Tú te quedas con el centro. ^0
- Con el 90 %, fuera queda un 5 % a cada lado. ^1
- Para otra confianza, suma la mitad de lo que falta hasta 1 y busca en la tabla. ^2
- Más confianza, número mayor y red más ancha. ^3
## Al revés
% rango reves 24,02 25,98
- A veces te dan el intervalo y preguntan de dónde sale. ^0
- La media de la muestra está en el **centro**. ^1
- El error es la **mitad** de la anchura. ^2
clasifica: ¿Qué le pasa al intervalo? | Se ensancha: más confianza, más desviación ; Se estrecha: una muestra mayor, menos confianza
guia: Mides a 100 personas y la media es 50. Se sabe que $\sigma=10$. Halla el intervalo del 95 %.
ver: formula E=\p1{z}\cdot\dfrac{\p2{\sigma}}{\sqrt{\p3{n}}} | 1,96 para el 95 % ; desviación: 10 ; personas: 100 ^2
paso num: ¿Cuánto vale $\frac{\sigma}{\sqrt n}$? | 1 | => $\frac{10}{\sqrt{100}}$.
paso num: ¿Cuánto vale el error? | 1,96 | => $1{,}96\cdot1$.
ver: rango 50 1,96 ^0
paso: ¿Cuál es el intervalo? | $(48{,}04;\;51{,}96)$ => $50\pm1{,}96$. | $(49;\;51)$ => Falta multiplicar por 1,96. | $(50;\;51{,}96)$ => El error va a los dos lados.
fin: Centro, error y dos cuentas: una suma y una resta.
escribe: Una muestra de 64 da media 25, con $\sigma=4$. Halla el intervalo de confianza del 95 % e interprétalo. | $z_{\alpha/2}=1{,}96$ ; Error: $1{,}96\cdot\frac{4}{\sqrt{64}}=0{,}98$ ; $(24{,}02;\,25{,}98)$ ; Si repitieras muchas muestras, el 95 % de los intervalos contendría la media real
* ¿Qué valor se busca en la tabla para una confianza del 95 %? | 0,975 => El 95 % del centro y la cola izquierda. | 0,95 => Ese es para el 90 %. | 0,025 => Es lo que queda en cada cola.
* ¿Qué significa «95 % de confianza»? | Que unos 95 de cada 100 intervalos hechos así contienen la media => Habla de lo que acierta el método. | Que el 95 % de los datos está dentro del intervalo => El intervalo habla de la media, no de los datos. | Que la media de la muestra acierta el 95 % de las veces => La media de la muestra es solo el centro.
* Pasas del 95 % al 99 % con la misma muestra. ¿Qué le pasa al intervalo? | Se ensancha => Para fallar menos, abres más la red. | Se estrecha => Eso pasa con una muestra mayor. | Se desplaza => El centro es el mismo.
num: Un intervalo es $(18;\,24)$. ¿Cuál era la media de la muestra? | 21 | => El centro: $\frac{18+24}{2}$.
ver: rango reves 18 24 ^0
num: Un intervalo de confianza es $(40;\,50)$. ¿Cuánto vale el error máximo? | 5 | => Es la mitad de lo que mide el intervalo.
? ¿Cuál es la fórmula del intervalo de confianza para la media? :: $\overline x\pm z_{\alpha/2}\dfrac{\sigma}{\sqrt n}$.
? ¿Cuánto vale $z_{\alpha/2}$ para una confianza del 95 %? :: 1,96.
? ¿Cuánto vale $z_{\alpha/2}$ para una confianza del 99 %? :: 2,575.
? ¿Cuánto vale $z_{\alpha/2}$ para una confianza del 90 %? :: 1,645.
? Si conoces los extremos de un intervalo de confianza, ¿cómo hallas la media de la muestra? :: Es el punto medio de los dos extremos.
? Si conoces los extremos de un intervalo de confianza, ¿cómo hallas el error máximo? :: Es la mitad de la anchura del intervalo.
? ¿Qué le pasa a un intervalo de confianza si aumenta el tamaño de la muestra? :: Se estrecha, porque el error se divide entre $\sqrt n$.
! Buscar 0,95 en la tabla: para el 95 % hay que buscar **0,975**.
> Construir un intervalo, o deducir media, error o $n$ a partir de él.

# tamano | Tamaño de la muestra
idea: Afinar el doble cuesta cuatro veces más.
## Más gente, menos error
% graf 0 1000 0 6 | f E = 1.96*15/sqrt(x) en 25 1000 | p 100 $n=100$: error 2,94 | p 400 $n=400$: error 1,47 :: Para partir el error por la mitad, cuatro veces más gente
- Cuantas más personas, menos error. ^0
- Al principio baja muy deprisa. ^1
- Después cuesta mucho: para la **mitad** de error necesitas **cuatro** veces más gente. ^2
## Despejar n
% resuelve E=z_{\alpha/2}\cdot\dfrac{\sigma}{\sqrt n} => \sqrt n=\dfrac{z_{\alpha/2}\cdot\sigma}{E} :: la raíz sube y el error baja => n=\left(\dfrac{z_{\alpha/2}\cdot\sigma}{E}\right)^2 :: eleva al cuadrado
- Partes de la fórmula del error. ^0
- Despeja la raíz de $n$. ^1
- Eleva al cuadrado. **No te lo olvides**: es el fallo más común. ^2
= Tamaño: $n\geq\left(\dfrac{z_{\alpha/2}\,\sigma}{E}\right)^2$
pre: Has llegado a $\sqrt n\geq12$. ¿A cuántas personas preguntas? | 144 => Falta elevar al cuadrado. | 12 => Es la raíz, no $n$. | 24 => Elevar al cuadrado no es doblar.
## Siempre hacia arriba
% resuelve n\geq\left(\dfrac{1{,}96\cdot15}{3}\right)^2 => n\geq9{,}8^2 => n\geq96{,}04 :: con 96 personas el error aún pasa de 3 => n=97
- Con desviación 15, confianza del 95 % y error 3. ^0
- Sale 96,04. No puedes preguntar a 0,04 personas. ^2
- Con 96 no llegas. Hacen falta **97**. ^3
- Se redondea hacia arriba aunque sobre muy poco. ^3
orden: Hallar el tamaño de la muestra | Valor de $z$ para esa confianza > Sustituir $\sigma$ y el error > Hacer la división > Elevar al cuadrado > Pasar al entero siguiente
guia: Quieres estimar una media con error máximo 2, $\sigma=10$ y confianza del 95 %.
ver: resuelve n\geq\left(\dfrac{1{,}96\cdot10}{2}\right)^2 => n\geq9{,}8^2 => n\geq96{,}04 => n=97 ^0
paso num: ¿Cuánto da lo de dentro del paréntesis? | 9,8 | => $\frac{1{,}96\cdot10}{2}$.
paso num: ¿Y al elevarlo al cuadrado? | 96,04 | => $9{,}8^2$.
paso num: ¿A cuántas personas hay que preguntar como mínimo? | 97 | => Al entero siguiente.
fin: Dividir, elevar al cuadrado y redondear hacia arriba.
escribe: $\sigma=12$. ¿Qué tamaño de muestra hace falta para un error menor que 3 con confianza del 95 %? | $E=1{,}96\cdot\frac{12}{\sqrt n}$ ; $\sqrt n=\frac{1{,}96\cdot12}{3}=7{,}84$ ; $n=61{,}47$ ; Hacen falta 62: se redondea hacia arriba
* Quieres un error tres veces menor. ¿Cuánto tiene que crecer la muestra? | 9 veces => El error va con la raíz: $3^2$. | 3 veces => Con eso el error baja solo a $\frac{1}{\sqrt3}$. | 6 veces => Se eleva al cuadrado, no se dobla.
* La cuenta da $n\geq150{,}2$. ¿Cuál es el tamaño mínimo? | 151 => Siempre hacia arriba. | 150 => Con 150 el error aún se pasa. | 150,2 => No hay fracciones de persona.
* Subes la confianza del 95 % al 99 % sin cambiar el error. ¿Qué le pasa a $n$? | Aumenta => El valor de $z$ es mayor. | Disminuye => Eso pasa si aceptas más error. | Se mantiene => $n$ depende de $z$.
num: $\sigma=10$, confianza del 95 % y error máximo 2. ¿Cuál es el tamaño mínimo de la muestra? | 97 | => $\left(\frac{1{,}96\cdot10}{2}\right)^2=96{,}04$, y se redondea hacia arriba.
* ¿Por qué el tamaño de la muestra se redondea hacia arriba? | Porque con menos datos el error pasaría del máximo => Con una persona de menos ya no se cumple lo pedido. | Porque así la fórmula sale con números enteros => También sería entero redondeando hacia abajo. | Porque hacia abajo cambiaría la confianza pedida => La confianza la has fijado tú, y no cambia.
clasifica: ¿Qué le pasa al tamaño necesario? | Sube: más confianza, menos error, más desviación ; Baja: aceptar más error, menos confianza
? ¿Qué fórmula da el tamaño mínimo de la muestra para estimar una media? :: $n\geq\left(\dfrac{z_{\alpha/2}\,\sigma}{E}\right)^2$.
? ¿Cómo se redondea el tamaño de una muestra? :: Siempre hacia arriba: 96,04 personas son 97.
? ¿Cuánto hay que aumentar la muestra para reducir el error a la mitad? :: Cuatro veces.
! Redondear hacia abajo, u olvidar el cuadrado.
> Último apartado de un ejercicio de intervalos.

# proporcion | Intervalo para la proporción
idea: Lo mismo que con la media, pero contando síes.
## De la muestra a la proporción
% puntos 100 | 40 dicen que **sí** ; 60 dicen que no
- De 400 personas, 160 dicen que sí: 40 de cada 100. ^0
- Esa es la proporción de tu muestra: $\hat p=0{,}4$. ^0
- La de toda la población estará cerca. ^1
## Cuánto baila una proporción
% resuelve \sqrt{\dfrac{\hat p\,(1-\hat p)}{n}} :: los síes, por los noes, entre el tamaño => \sqrt{\dfrac{0{,}4\cdot0{,}6}{400}}\approx0{,}0245 => E=1{,}96\cdot0{,}0245\approx0{,}048 :: por el valor de z, como siempre
- Con proporciones no te dan $\sigma$: sale de los síes y los noes. ^0
- Multiplica los dos, divide entre $n$ y haz la raíz. ^1
- Por 1,96 y ya tienes el error. ^2
= Intervalo: $\hat p\pm z_{\alpha/2}\sqrt{\dfrac{\hat p(1-\hat p)}{n}}$
## El intervalo
% rango 0,4 0,048 proporción
- La proporción de la muestra, en el centro. ^0
- El error, a los dos lados. ^1
- Entre el 35,2 % y el 44,8 %, con un 95 % de confianza. ^2
pre: De 400 personas, 160 dicen que sí. ¿Qué número va en el centro del intervalo? | 0,4 => Es la proporción de la muestra. | 160 => Son personas, no una proporción. | 0,5 => Se usa cuando no hay ningún dato.
## Si no sabes nada, usa 0,5
% graf 0 1 0 0.3 | f x*(1-x) | p 0.2 & p 0.8 :: Con 0,2 o 0,8 sale 0,16 | tan 0.5 máximo: 0,25 :: Con 0,5 sale lo máximo posible
- Para calcular el tamaño necesitas $\hat p(1-\hat p)$, y aún no has preguntado a nadie. ^0
- Ese producto nunca pasa de 0,25, y llega ahí con 0,5. ^2
- Si pones 0,5 te cubres en el **peor caso**. ^2
= Tamaño: $n\geq\left(\dfrac{z_{\alpha/2}}{E}\right)^2\hat p(1-\hat p)$
clasifica: ¿Media o proporción? | Media: gasto en euros, horas de sueño ; Proporción: votará a un partido, tiene mascota
guia: De 100 personas, 20 tienen perro. Halla el intervalo del 95 %.
ver: puntos 100 | 20 con perro ; 80 sin perro ^1
paso num: ¿Cuánto vale $\hat p$? | 0,2 | => $\frac{20}{100}$.
paso num: ¿Cuánto vale $\sqrt{\frac{0{,}2\cdot0{,}8}{100}}$? | 0,04 | => $\sqrt{0{,}0016}$.
paso num: ¿Cuánto vale el error, con cuatro decimales? | 0,0784 | => $1{,}96\cdot0{,}04$.
ver: rango 0,2 0,0784 proporción ^0
fin: $0{,}2\pm0{,}0784$: entre el 12,16 % y el 27,84 %.
escribe: De 400 personas, 240 están a favor. Halla el intervalo de confianza del 95 % para la proporción. | $\hat p=0{,}6$ ; Error: $1{,}96\sqrt{\frac{0{,}6\cdot0{,}4}{400}}=0{,}048$ ; $(0{,}552;\,0{,}648)$ ; La mayoría está a favor, porque todo el intervalo pasa de 0,5
* ¿Por qué se usa $\hat p=0{,}5$ cuando no hay datos? | Porque da el tamaño más grande que podría hacer falta => $\hat p(1-\hat p)$ es máximo ahí. | Porque la mitad de la gente suele decir que sí => No se supone nada de la gente. | Porque así la muestra sale más pequeña => Sale la mayor.
* En una encuesta, el 30 % dice que sí. ¿Qué número pones dentro de la raíz? | $0{,}3\cdot0{,}7$ => Síes por noes, en tanto por uno. | $30\cdot70$ => Hay que usar decimales. | $0{,}3\cdot0{,}3$ => El segundo es $1-0{,}3$.
num: Error máximo 0,05, confianza del 95 % y sin datos previos. ¿A cuántas personas preguntas? | 385 | => $\left(\frac{1{,}96}{0{,}05}\right)^2\cdot0{,}25=384{,}16$, y hacia arriba.
num: En una muestra de 400 personas, 240 dicen que sí. ¿Cuánto vale $\hat p$? | 0,6 | => $\frac{240}{400}$.
num: $\hat p=0{,}5$ y $n=100$. ¿Cuánto vale $\sqrt{\frac{\hat p(1-\hat p)}{n}}$? | 0,05 | => $\sqrt{\frac{0{,}25}{100}}=\frac{0{,}5}{10}$.
? ¿Cuál es la fórmula del intervalo de confianza para una proporción? :: $\hat p\pm z_{\alpha/2}\sqrt{\dfrac{\hat p(1-\hat p)}{n}}$.
? ¿Qué es $\hat p$? :: La proporción de síes en la muestra: los que dicen que sí entre el total de la muestra.
? ¿Qué valor de $\hat p$ se usa para hallar el tamaño si no hay ningún dato previo? :: 0,5, porque es el caso que exige una muestra mayor.
? ¿Qué fórmula da el tamaño de la muestra para estimar una proporción? :: $n\geq\left(\dfrac{z_{\alpha/2}}{E}\right)^2\hat p(1-\hat p)$.
! Usar porcentajes dentro de la raíz: 40 en lugar de 0,4.
> Encuesta con intervalo y tamaño de la muestra.

# estrategia-est | Estrategia: Estadística
idea: Tres preguntas deciden el ejercicio: ¿media o proporción?, ¿intervalo o tamaño?, ¿qué confianza?
## Qué ejercicio es
% arbol ¿Qué te dan? > Una muestra y su media: Construye el intervalo ; Un error máximo: Halla el tamaño ; Un intervalo ya hecho: Problema al revés ; $\mu$ y $\sigma$ conocidas: Probabilidad de $\overline X$
- Mira qué dato te dan, no de qué va la historia. ^0
- Una muestra y su media: intervalo. ^1
- «Con un error menor que»: tamaño. ^2
- Los extremos de un intervalo: al revés. ^3
- Conoces la población: probabilidad de la media. ^4
## Ojo con la varianza
% compara Desviación típica: $\sigma=5$ ; es la que va en las fórmulas | Varianza: $\sigma^2=25$ ; haz la raíz antes de usarla
- Algunos enunciados dan la **varianza**. ^1
- En las fórmulas va la desviación: haz la raíz. ^1
- También se escribe $N(\mu,\sigma)$: el segundo número es la desviación. ^0
pre: Varianza 25 y muestra de 100 personas. ¿Cuál es la desviación de la media? | 0,5 => $\sigma=5$, entre $\sqrt{100}=10$. | 2,5 => Has usado la varianza sin hacer la raíz. | 0,25 => Has dividido la varianza entre 100.
## La frase final
% frase Con un {95 % de confianza:cuánto te fías} , {la media:de qué hablas} está entre 24,02 y 25,98 {minutos:unidades}
- El número solo no basta: hay que **interpretarlo**. ^0
- Di la confianza. ^1
- Di de qué parámetro hablas: la media de la población. ^2
- Y las unidades. ^3
orden: Una respuesta completa | Datos con sus letras > Valor de $z$ y de dónde sale > Fórmula > Cuenta > Frase con unidades
guia: Un intervalo del 95 % es $(24{,}02;\;25{,}98)$ y $\sigma=5$. ¿De qué tamaño era la muestra?
ver: rango reves 24,02 25,98 ^0
paso num: ¿Cuál es la media de la muestra? | 25 | => El centro del intervalo.
paso num: ¿Cuánto vale el error? | 0,98 | => La mitad de la anchura, que es 1,96.
paso num: $\sqrt n=\frac{1{,}96\cdot5}{0{,}98}=10$. ¿Cuánto vale $n$? | 100 | => Falta elevar al cuadrado.
fin: Centro, mitad de la anchura y despejar.
escribe: Un intervalo del 95 % para la media es $(38;\,42)$ con $\sigma=10$. Halla la media de la muestra y su tamaño. | Media: el centro, 40 ; Error: la mitad de la anchura, 2 ; $2=1{,}96\cdot\frac{10}{\sqrt n}$, y $\sqrt n=9{,}8$ ; $n=96{,}04$: unas 96 personas
* ¿Qué frase cierra bien un intervalo? | «Con un 95 % de confianza, la media está entre 24 y 26 minutos» => Confianza, parámetro y unidades. | «El 95 % de las personas tarda entre 24 y 26 minutos en llegar» => El intervalo no habla de las personas, sino de la media. | «La media de la muestra está entre 24 y 26 minutos con seguridad» => La de la muestra ya la sabes, y no hay seguridad.
* El enunciado dice «con varianza 36». ¿Qué valor pones en la fórmula? | $\sigma=6$ => La raíz de la varianza. | $\sigma=36$ => Esa es la varianza. | $\sigma=18$ => Se hace la raíz, no la mitad.
* «Halla a cuántas personas hay que encuestar para que el error sea menor que 2». ¿Qué te piden? | El tamaño de la muestra => Te dan el error y buscas $n$. | Un intervalo de confianza => No te dan ninguna media. | Una probabilidad => No preguntan qué opción hay de nada.
num: La varianza es 36 y la muestra, de 9 datos. ¿Cuánto vale $\frac{\sigma}{\sqrt n}$? | 2 | => $\sigma$ es 6, no 36: $\frac63$.
* Conoces la media de una muestra y piden entre qué valores está la media de la población. ¿Qué ejercicio es? | Un intervalo de confianza => Vas de la muestra a la población. | Una probabilidad de la media muestral => Para eso te darían la media de la población. | El cálculo del tamaño de la muestra => No preguntan a cuántas personas hay que encuestar.
clasifica: ¿Qué te piden? | Intervalo: estimar con un 95 % de confianza ; Tamaño: cuántas personas encuestar ; Probabilidad: que la media supere 30
? Un enunciado da la varianza. ¿Qué hay que hacer antes de usar las fórmulas? :: La raíz cuadrada, para tener la desviación típica.
? ¿Qué tres cosas debe decir la frase final de un intervalo de confianza? :: La confianza, de qué parámetro habla y las unidades.
? Si un enunciado da un error máximo y pregunta a cuántas personas encuestar, ¿qué pide? :: El tamaño mínimo de la muestra.
! Mezclar $\sigma$ y $\sigma^2$: mira si el enunciado da la varianza.
> Un repaso de tipos, para el día antes.
`).forEach(t => { window.SESIONES[t.id] = t; });
