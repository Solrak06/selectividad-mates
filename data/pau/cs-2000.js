PAU('cs', String.raw`
# 0.3.1
Siendo $a$ un número real cualquiera, se define el sistema
$$\begin{cases}x+2y-az=1\\-y+z=0\\ax+z=a\end{cases}$$
a) Discútase dicho sistema en función del valor de $a$
b) Encuéntrense todas las soluciones para $a=1$
~ Un cuadrado con signo menos | discusion sistemas
> El determinante solo se anula en $a=1$, que es justo el caso de b).
## a)
- $|A|=-a^2+2a-1=-(a-1)^2$.
- $a=1$: con $y=z$, la primera queda $x+z=1$, igual que la tercera.
= Determinado si $a\neq1$; indeterminado si $a=1$.
## b)
- $y=z$ y $x=1-z$.
= $x=1-\lambda$, $y=\lambda$, $z=\lambda$
! Dar una solución suelta: piden todas.
# 0.3.2
Se considera la función
$$f(x)=\begin{cases}\dfrac{x+2}{x-1}&\text{si }x<=2\\[2ex]\dfrac{3x^2-2x}{x+2}&\text{si }x>2\end{cases}$$
a) Estúdiese si $f(x)$ es continua en $x=2$.
b) Calcúlese la ecuación de la recta tangente a $f(x)$ en el punto $x=3$.
c) Calcúlense sus asíntotas oblicuas.
~ Cada pregunta en su trozo | continuidad derivadas limites
> En $x=3$ y hacia $+\infty$ manda el segundo trozo; hacia $-\infty$, el primero.
## a)
- $f(2)=\frac41=4$. Por la derecha, $\frac{12-4}4=2$.
= No es continua: hay un salto de 4 a 2.
## b)
- $f'(x)=\frac{3x^2+12x-4}{(x+2)^2}$. $f(3)=\frac{21}5$ y $f'(3)=\frac{59}{25}$.
= $y=\frac{59}{25}x-\frac{72}{25}$
## c)
- Hacia $+\infty$: $m=\lim\frac{3x^2-2x}{x^2+2x}=3$ y $n=\lim\left(\frac{3x^2-2x}{x+2}-3x\right)=\lim\frac{-8x}{x+2}=-8$.
- Hacia $-\infty$ la función tiende a 1: es horizontal, no oblicua.
= $y=3x-8$, solo hacia la derecha
! Dar $x=-2$ como asíntota: ese trozo solo vale a partir de 2.
%f 1 | (3*x^2-2*x)/(x+2) ; 2.002 ; 9 | 59/25*x-72/25 | -1 8 -3 18
%f 2 | (x+2)/(x-1) ; -9 ; .99 & (x+2)/(x-1) ; 1.01 ; 2 & (3*x^2-2*x)/(x+2) ; 2.002 ; 14 | 3*x-8 | -9 14 -14 32
# 0.3.3
De una urna con 4 bolas blancas y 2 negras se extraen al azar, sucesivamente y sin reemplazamiento, dos bolas.
a) ¿Cuál es la probabilidad de que las bolas extraídas sean blancas?
b) Si la segunda bola ha sido negra, ¿cuál es la probabilidad de que la primera también lo haya sido?
~ La segunda informa de la primera | condicionada bayes
> Saber que una de las dos negras salió en segundo lugar deja una sola negra entre las cinco bolas restantes.
## a)
- $\frac46*\frac35$.
= $\frac25=0.4$
## b)
- Segunda negra: $\frac26*\frac15+\frac46*\frac25=\frac13$. Las dos negras: $\frac26*\frac15=\frac1{15}$.
- $\frac1{15}:\frac13$.
= $\frac15=0.2$
! Contestar $\frac26$: la segunda bola ya ha dado información.
# 0.3.4
En una comunidad autónoma se estudia el número medio de hijos a partir de los datos disponibles en cada municipio. Se supone que este número sigue una distribución normal con desviación típica igual a 0,08. El valor medio de estos datos para 36 municipios resulta ser igual a 1,17 hijos por mujer. Se desea contrastar, con un nivel de significación de 0,01, si el número medio de hijos por mujer en la comunidad es de 1,25.
~ ¿Son 1,25 hijos por mujer? | intervalos media-muestral
> Se supone que la media es 1,25 y se mira si 1,17 sería un resultado normal en una muestra de 36 municipios.
- $H_0:\mu=1.25$ y $H_1:\mu\neq1.25$. Con significación 0,01, $z=2.575$.
- $E=2.575*\frac{0.08}{\sqrt{36}}\approx0.034$: se acepta $H_0$ entre 1,216 y 1,284.
- 1,17 queda fuera.
= Se rechaza que el número medio de hijos por mujer sea 1,25.
! Usar 1,96, que es para una significación de 0,05.
# 0.4.1
Una empresa especializada en la fabricación de mobiliario para casa de muñecas, produce cierto tipo de mesas y sillas que vende a 20 euros y 30 euros, respectivamente. Desea saber cuántas unidades de cada artículo debe de fabricar diariamente un operario para maximizar los ingresos, teniéndose las siguientes restricciones:
* El número total de unidades de los dos tipos no podrá exceder de 4 por día y operario.
* Cada mesa requiere dos horas para su fabricación; cada silla, 3 horas. La jornada laboral máxima es de 10 horas.
* El material utilizado en cada mesa cuesta 4 euros. El utilizado en cada silla cuesta 2 euros. Cada operario dispone de 12 euros diarios de material.
a) Expresa la función objetivo y las restricciones del problema.
b) Representa gráficamente la región factible y calcula los vértices de la misma.
c) Razona si con estas restricciones un operario puede fabricar diariamente una mesa y una silla, y si esto le conviene a la empresa.
d) Resuelve el problema
~ Muebles para casas de muñecas | pl planteamiento
> Los ingresos, $20x+30y$, son diez veces las horas, $2x+3y$: se ingresa lo máximo cuando se usan las diez horas.
## a)
- $x$, $y$: mesas y sillas al día.
= Hacer máxima $20x+30y$, con $x+y<=4$, $2x+3y<=10$, $4x+2y<=12$, $x>=0$ e $y>=0$
## b)
- Las tres rectas pasan por $(2,2)$.
= Recinto de vértices $(0,0)$, $(3,0)$, $(2,2)$ y $\left(0,\frac{10}3\right)$.
## c)
- $(1,1)$: 2 unidades, 5 horas y 6 euros de material. Ingresos: 50 euros.
= Puede, pero no le conviene: le sobran horas y material, y hay repartos con más ingresos.
## d)
- Ingresos en los vértices: 0, 60, 100 y 100. El máximo es todo el lado de $(2,2)$ a $\left(0,\frac{10}3\right)$.
- En ese lado, el único punto con números enteros es $(2,2)$.
= 2 mesas y 2 sillas al día, con 100 € de ingresos
! Restar el coste del material: se pide el máximo de ingresos, no de beneficio.
# 0.4.2
Sea la función dependiente de los parámetros $a$ y $b$.
$$f(x)=\begin{cases}-2x-a&\text{si }x<=0\\x-1&\text{si }0<x<=2\\bx-5&\text{si }x>2\end{cases}$$
a) Halla los valores de $a$ y $b$ para que la función sea continua en el conjunto $\mathbb R$ de los números reales.
b) Representa gráficamente para los valores $a=0$ y $b=3$.
c) Para los valores $a=0$ y $b=3$, halla el área de la región plana acotada limitada por la gráfica de la función, el eje de abscisas y las rectas $x=1$ y $x=3$.
~ Tres rectas que encajan o no | continuidad representacion areas
> Los trozos son rectas: solo hay que mirar los empalmes, en 0 y en 2.
## a)
- En 0: $-a=-1$. En 2: $1=2b-5$.
= $a=1$, $b=3$
## b)
- $-2x$ hasta 0, $x-1$ entre 0 y 2, y $3x-5$ a partir de 2.
= Tres trozos de recta. En 0 hay un salto, de 0 a $-1$; en $(2,1)$ los trozos se unen.
## c)
- $\int_1^2(x-1)\,dx=\frac12$ e $\int_2^3(3x-5)\,dx=\frac{15}2-5=\frac52$.
= 3 u²
! Usar un solo trozo para todo el intervalo de 1 a 3.
%f 1 | -2*x ; -3 ; 0 & x-1 ; .002 ; 2 & 3*x-5 ; 2 ; 4 | | -2.6 3.6 -2 6
%f 2 | x-1 ; .002 ; 2 & 3*x-5 ; 2 ; 4 | | -.6 3.6 -1.6 5.4
%area 2 1 2 1/2
%area 2 2 3 5/2
# 0.4.3
Sean $A$ y $B$ dos sucesos aleatorios tales que: $P(A)=0.6$; $P(B)=0.2$ y $P(\overline A\cup\overline B)=0.7$.
a) Calcula $P(A\cap B)$ y razona si los sucesos $A$ y $B$ son independientes.
b) Calcula $P(A\cup B)$.
~ Unos datos que no encajan | sucesos
> $\overline A\cup\overline B$ es lo contrario de $A\cap B$: es una de las leyes de De Morgan.
## a)
- $P(A\cap B)=1-P(\overline A\cup\overline B)=1-0.7$.
- $P(A)*P(B)=0.6*0.2=0.12$, distinto de $0.3$.
= $P(A\cap B)=0.3$; no son independientes.
## b)
- $P(A\cup B)=0.6+0.2-0.3$.
= $P(A\cup B)=0.5$. Es lo que sale de los datos, pero son imposibles: $A\cap B$ está dentro de $B$ y no puede tener más probabilidad que él ($0.3>0.2$).
! No comprobar el resultado: la intersección nunca pasa de la probabilidad de cada suceso.
# 0.4.4
Una variable aleatoria $X$ tiene distribución normal, siendo su desviación típica igual a 3.
a) Si se consideran muestras de tamaño 16, ¿qué distribución sigue la variable aleatoria media muestral?
b) Si se desea que la media de la muestra no difiera en más de 1 unidad de la media de la población, con probabilidad de 0,99, ¿cuántos elementos, como mínimo, se deberían tomar en la muestra?
~ La media se mueve menos | media-muestral tamano
> La media muestral es normal, con la misma media y con la desviación típica dividida entre $\sqrt n$.
## a)
- $\frac3{\sqrt{16}}=0.75$.
= $\overline X$ sigue una $N(\mu;\,0.75)$, con $\mu$ la media de la población.
## b)
- $2.575*\frac3{\sqrt n}<=1$: $\sqrt n>=7.725$ y $n>=59.68$.
= 60 elementos
! Dividir 3 entre 16.
# 0.1.1
Se considera el siguiente sistema lineal
$$\begin{cases}x-y=a\\x+a^2z=2a+1\\x-y+a(a-1)z=2a\end{cases}$$
a) Discútase el sistema según los distintos valores del parámetro real $a$.
b) Resuélvase dicho sistema para $a=3$.
~ La primera y la tercera casi iguales | discusion sistemas
> La tercera menos la primera es $a(a-1)z=a$: ahí se ve todo.
## a)
- $|A|=a(a-1)$.
- $a=0$: la primera y la tercera son $x-y=0$. $a=1$: dicen $x-y=1$ y $x-y=2$.
= Determinado si $a\neq0$ y $a\neq1$; indeterminado si $a=0$; incompatible si $a=1$.
## b)
- $6z=3$; $x=7-9z$; $y=x-3$.
= $x=\frac52$, $y=-\frac12$, $z=\frac12$
! Simplificar $a$ en $a(a-1)z=a$ sin estudiar aparte $a=0$.
# 0.1.2
a) Calcúlense $p$ y $q$ de modo que la curva $y=x^2+px+q$ contenga al punto $(-2,1)$ y presente un mínimo en $x=-3$.
b) Hállese el área del recinto acotado delimitado por la curva $y=x^2+4x+5$ y la recta $y=5$.
~ Dos parábolas distintas | derivadas areas
> La curva de b) no es la de a): son dos preguntas sueltas.
## a)
- $y'=2x+p$, y $-6+p=0$: $p=6$. En $-2$: $4-12+q=1$.
= $p=6$, $q=9$
## b)
- $x^2+4x+5=5$ en $-4$ y 0; en medio, la recta va por encima.
- $\int_{-4}^0(-x^2-4x)\,dx=\left[-\frac{x^3}3-2x^2\right]_{-4}^0=32-\frac{64}3$.
= $\frac{32}3\approx10.67$ u²
! Creer que el mínimo está en $x=p$: está en $-\frac p2$.
%f 0 | x^2+6*x+9 | | -6.6 1 -1.5 9
%f 1 | 5 | x^2+4*x+5 | -5.2 1.2 -1 9
%area 1 -4 0 32/3
# 0.1.3
Se sabe que el peso en kilogramos de los alumnos de bachillerato de Madrid es una variable aleatoria $X$ que sigue una distribución normal de desviación típica igual a 5 kg.
a) En caso de considerar muestras de 25 alumnos, ¿qué distribución tiene la variable aleatoria media muestral $\overline X$?
b) Si se desea que la media de la muestra no difiera en más de 1 kg de la media de la población, con probabilidad 0,95, ¿cuántos alumnos se deberían tomar en la muestra?
~ El peso medio de una clase | media-muestral tamano
> «No difiera en más de 1 kg» es un error máximo de 1.
## a)
- $\frac5{\sqrt{25}}=1$.
= $\overline X$ sigue una $N(\mu,1)$, con $\mu$ el peso medio de todos los alumnos.
## b)
- $1.96*\frac5{\sqrt n}<=1$: $\sqrt n>=9.8$ y $n>=96.04$.
= Al menos 97 alumnos
! Redondear 96,04 a 96: el error pasaría de 1 kg.
# 0.1.4
Si se escoge un número al azar en la guía telefónica de cierta ciudad española, la probabilidad de que sea nombre de un hombre es 0,7 y de que figure una mujer es 0,3. En dicha ciudad, la probabilidad de que un hombre trabaje es 0,8 y de que lo haga una mujer es 0,7. Se elige un número de teléfono al azar.
a) ¿Cuál es la probabilidad de que corresponda a una persona que trabaja?
b) ¿Cuál es la probabilidad de que corresponda a un hombre, sabiendo que pertenece a una persona que trabaja?
~ Un número de la guía | bayes condicionada
> Dos ramas, hombre y mujer, y en cada una, si trabaja o no.
## a)
- $0.7*0.8+0.3*0.7=0.56+0.21$.
= $0.77$
## b)
- $\frac{0.56}{0.77}$.
= $\frac8{11}\approx0.7273$
! Contestar 0,8: esa es la probabilidad de que trabaje sabiendo que es hombre.
# 0.2.1
Un artesano fabrica collares y pulseras. Hacer un collar le lleva dos horas y hacer una pulsera una hora. El material de que dispone no le permite hacer más de 50 piezas. Como mucho, el artesano puede dedicar al trabajo 80 horas. Por cada collar gana 5 euros y por cada pulsera 4 euros. El artesano desea determinar el número de collares y pulseras que debe fabricar para optimizar sus beneficios.
a) Exprésese la función objetivo y las restricciones del problema.
b) Represéntese gráficamente el recinto definido.
c) Obténgase el número de collares y pulseras correspondientes al máximo beneficio.
~ Collares y pulseras | pl planteamiento
> El collar da más dinero, pero cuesta el doble de tiempo: lo mejor es una mezcla.
## a)
- $x$, $y$: collares y pulseras.
= Hacer máxima $5x+4y$, con $x+y<=50$, $2x+y<=80$, $x>=0$ e $y>=0$
## b)
- $x+y=50$ y $2x+y=80$ se cortan en $x=30$.
= Recinto de vértices $(0,0)$, $(40,0)$, $(30,20)$ y $(0,50)$.
## c)
- Beneficio: 0, 200, 230 y 200.
= 30 collares y 20 pulseras, con 230 € de beneficio
! Hacer solo collares porque es la pieza que más da.
%op 30,20 5*x+4*y
# 0.2.2
El número de individuos, en millones, de una población, viene dado por la función:
$$P(t)=\frac{15+t^2}{(t+1)^2}$$
donde $t$ se mide en años transcurridos desde $t=0$.
Calcúlese:
a) La población inicial.
b) El año en que se alcanzará la mínima población. ¿Cuál será el tamaño de ésta?
c) ¿Cuál será el tamaño de la población a largo plazo?
~ Una población que casi se queda en un millón | derivadas limites monotonia
> Baja deprisa, toca fondo y después sube muy poco a poco hacia un valor fijo.
## a)
- $P(0)=\frac{15}1$.
= 15 millones
## b)
- $P'(t)=\frac{2t(t+1)-2(15+t^2)}{(t+1)^3}=\frac{2t-30}{(t+1)^3}$: negativa hasta 15 y positiva después.
- $P(15)=\frac{240}{256}$.
= A los 15 años, con $0.9375$ millones: 937500 individuos
## c)
- $\lim_{t->+\infty}\frac{15+t^2}{t^2+2t+1}=1$.
= Se acerca a un millón.
! Contestar que a largo plazo desaparece.
%f 1 | (15+x^2)/(x+1)^2 ; 0 ; 40 | 1 | -2 40 -.4 5
# 0.2.3
Un examen consiste en elegir al azar dos temas de entre los diez del programa y desarrollar uno.
a) ¿Qué probabilidad tiene un alumno, que sabe seis temas, de aprobar el examen?
b) ¿Qué probabilidad tiene el mismo alumno de saberse uno de los dos temas elegidos y el otro no?
~ Basta con saberse uno | condicionada sucesos
> Suspende solo si no se sabe ninguno de los dos: se calcula eso y se resta de 1.
## a)
- Ninguno de los dos: $\frac4{10}*\frac39=\frac2{15}$.
= $1-\frac2{15}=\frac{13}{15}\approx0.8667$
## b)
- El que se sabe puede salir primero o segundo: $2*\frac6{10}*\frac49$.
= $\frac8{15}\approx0.5333$
! Olvidar el 2 en b).
# 0.2.4
Se sabe por experiencia que el tiempo obtenido por los participantes olímpicos de la prueba de 100 metros, en la modalidad de Decathlón, es una variable aleatoria que sigue una distribución normal con media 12 segundos y desviación típica 1,5 segundos. Para contrastar, con un nivel de significación de 5 %, si no ha variado el tiempo medio en la última Olimpiada, se extrajo una muestra aleatoria de 10 participantes y se anotó el tiempo obtenido por cada uno, con los resultados siguientes, en segundos:
$$13\quad12\quad11\quad10\quad11\quad11\quad9\quad10\quad12\quad11$$
a) ¿Cuáles son la hipótesis nula y la alternativa del contraste?
b) Determínese la región crítica.
c) Realícese el contraste.
~ ¿Corren más deprisa? | intervalos media-muestral
> «Si no ha variado» es la hipótesis nula: la media sigue siendo 12.
## a)
- La alternativa es que ha cambiado, a más o a menos.
= $H_0:\mu=12$ y $H_1:\mu\neq12$
## b)
- $E=1.96*\frac{1.5}{\sqrt{10}}\approx0.93$.
= Medias menores que 11,07 o mayores que 12,93.
## c)
- $\overline x=\frac{110}{10}=11$, menor que 11,07.
= Se rechaza $H_0$: el tiempo medio ha cambiado.
! Comparar cada corredor con la región crítica, en lugar de la media.
# 0.5.1
Una empresa desea disponer de dinero en efectivo en euros, dólares y libras esterlinas. El valor total entre las tres monedas ha de ser igual a 264000 euros. Se quiere que el valor del dinero disponible en euros sea el doble del valor del dinero en dólares, y que el valor del dinero en libras esterlinas sea la décima parte del dinero en euros.
Si se supone que una libra esterlina es igual a 1,5 euros y un dólar es igual a 1,1 euros, se pide determinar la cantidad de euros, dólares y libras esterlinas que la empresa ha de tener disponible.
~ Tres monedas y un cambio | planteamiento sistemas
> Primero se trabaja con el valor en euros de cada parte; el cambio se hace al final.
- $x$, $y$, $z$: valor en euros de lo que hay en euros, dólares y libras. $x+y+z=264000$, $x=2y$, $z=\frac x{10}$.
- $x+0.5x+0.1x=264000$: $x=165000$, $y=82500$, $z=16500$.
- Dólares: $\frac{82500}{1.1}=75000$. Libras: $\frac{16500}{1.5}=11000$.
= 165000 euros, 75000 dólares y 11000 libras
! Dar 82500 dólares: eso es su valor en euros.
# 0.5.2
Dada la función definida en los números reales salvo en $x=0$
$$f(x)=3-x-\frac2x$$
Calcular
a) Las coordenadas de sus máximos y mínimos relativos.
b) El área de la región plana acotada limitada por la gráfica de $f(x)$ y el semieje $OX$ positivo.
~ Un trocito por encima del eje | monotonia areas
> Para $x>0$ la curva solo está por encima del eje entre sus dos cortes: esa es la región.
## a)
- $f'(x)=-1+\frac2{x^2}=0$: $x=\pm\sqrt2$. $f''(x)=-\frac4{x^3}$: negativa en $\sqrt2$ y positiva en $-\sqrt2$.
= Máximo relativo en $\left(\sqrt2,\,3-2\sqrt2\right)$ y mínimo relativo en $\left(-\sqrt2,\,3+2\sqrt2\right)$.
## b)
- $f(x)=0$: $x^2-3x+2=0$, $x=1$ y $x=2$.
- $\int_1^2\left(3-x-\frac2x\right)dx=\left[3x-\frac{x^2}2-2\ln x\right]_1^2=\frac32-2\ln2$.
= $\frac32-2\ln2\approx0.1137$ u²
! Extrañarse de que el mínimo sea mayor que el máximo: están en ramas distintas.
%f 0 | 3-x-2/x ; -8 ; -.05 & 3-x-2/x ; .05 ; 8 | | -6 6 -6 12
%f 1 | 3-x-2/x ; .05 ; 4 | | -.3 3 -1.2 .6
%area 1 1 2 3/2-2*ln(2)
# 0.5.3
La probabilidad de que un mes dado un cliente de una gran superficie compre un producto $A$ es 0,6; la probabilidad de que compre un producto $B$ es 0,5. Se sabe también que la probabilidad de que un cliente compre un producto $B$ no habiendo comprado el producto $A$ es 0,4.
a) ¿Cuál es la probabilidad de que un cliente haya comprado sólo el producto $B$?
b) ¿Cuál es la probabilidad de que un cliente no haya comprado ninguno de los dos productos?
~ Los que no compran $A$ | condicionada sucesos
> El 0,4 último es una probabilidad condicionada: se refiere solo a los que no han comprado $A$.
## a)
- $P(\overline A)=0.4$. $P(\overline A\cap B)=0.4*0.4$.
= $0.16$
## b)
- $P(\overline A\cap\overline B)=0.4*0.6$.
= $0.24$
! Dar 0,4 como la probabilidad de comprar solo $B$.
# 0.5.4
El número de reclamaciones presentadas durante la campaña de Navidad en 9 tiendas de una empresa ha sido:
$$25\quad31\quad28\quad30\quad32\quad20\quad22\quad34\quad30$$
Se acepta que estos números de reclamaciones siguen una distribución normal con desviación típica igual a 5. Se desea contrastar si el número de reclamaciones es 26, con un nivel de significación de 0,05.
a) Plantéese cuáles son la hipótesis nula y la alternativa de contraste.
b) Determínese la región crítica de contraste.
c) ¿Es posible aceptar la hipótesis con el nivel de significación indicado?
~ Reclamaciones de Navidad | intervalos media-muestral
> Una media de 28 no contradice por sí sola que la verdadera sea 26: depende de cuánto se mueve la media de nueve tiendas.
## a)
- Se contrasta el número medio de reclamaciones por tienda.
= $H_0:\mu=26$ y $H_1:\mu\neq26$
## b)
- $E=1.96*\frac5{\sqrt9}\approx3.27$.
= Medias menores que 22,73 o mayores que 29,27.
## c)
- $\overline x=\frac{252}9=28$, que está entre los dos valores.
= Sí, se puede aceptar.
! Decir que aceptar es demostrar que la media es 26: solo no hay motivos para rechazarlo.
# 0.6.1
Una empresa que sirve comidas preparadas tiene que diseñar un menú utilizando dos ingredientes. El ingrediente $A$ contiene 35 g de grasas y 150 kilocalorías por cada 100 g de ingrediente, mientras que el $B$ contiene 15 g de grasas y 100 kilocalorías por cada 100 g. El coste es de 1,5 euros por cada 100 g del ingrediente $A$ y de 1 euro por cada 100 g del ingrediente $B$.
El menú a diseñar debería contener no más de 30 g de grasas y al menos 110 kilocalorías por cada 100 g de alimento. Se pide determinar las proporciones de cada ingrediente a emplear en el menú de manera que su coste sea lo más reducido posible.
a) Indíquese la expresión de las restricciones y la función objetivo.
b) Represéntese gráficamente la región delimitada por las restricciones.
c) Calcúlese el porcentaje óptimo de cada ingrediente a incluir en el menú.
~ Una mezcla que suma uno | pl planteamiento
> Son proporciones: $x+y=1$. Esa igualdad convierte la región en un trozo de recta.
## a)
- $x$, $y$: partes de $A$ y de $B$, en tanto por uno.
= Hacer mínima $1.5x+y$, con $x+y=1$, $35x+15y<=30$, $150x+100y>=110$, $x>=0$ e $y>=0$
## b)
- Con $y=1-x$: $20x<=15$ y $50x>=10$, es decir, $0.2<=x<=0.75$.
= El segmento de la recta $x+y=1$ que va de $(0.2;\,0.8)$ a $(0.75;\,0.25)$.
## c)
- Coste en los extremos: $0.3+0.8=1.10$ y $1.125+0.25=1.375$.
= 20 % de $A$ y 80 % de $B$, a 1,10 € cada 100 g
! Olvidar $x+y=1$ y trabajar con una región que no tiene sentido para una mezcla.
# 0.6.4
Se supone que los gastos corrientes de los empleados de los distintos departamentos de una empresa siguen una distribución normal con desviación típica de 300 euros.
De los datos disponibles para 16 departamentos se ha obtenido un gasto medio por empleado de 2750 euros. Determínese un intervalo de confianza al 99 % para el gasto corriente medio por empleado en la empresa.
~ El gasto medio por empleado | intervalos
> Media de la muestra, más y menos el error: con el 99 %, $z=2.575$.
- $E=2.575*\frac{300}{\sqrt{16}}=2.575*75\approx193.1$.
= $(2556.9;\,2943.1)$ euros
! Dividir 300 entre 16 en lugar de entre 4.
# 0.6.2
Dada la función
$$s(t)=\frac{340+330t-10t^2}{t+2}$$
definida en los reales, salvo en $t=-2$, calcular:
a) El valor positivo de $t$ en el que se hace cero la función
b) El valor positivo de $t$ en el que $s(t)$ se hace máximo.
c) Las asíntotas de $s(t)$.
~ Una parábola partida por una recta | derivadas limites monotonia
> Dividiendo, $s(t)=-10t+350-\frac{360}{t+2}$: así se deriva mejor y la asíntota se ve sola.
## a)
- $t^2-33t-34=0$: $t=34$ y $t=-1$.
= $t=34$
## b)
- $s'(t)=-10+\frac{360}{(t+2)^2}=0$: $(t+2)^2=36$, $t=4$ o $t=-8$.
- $s'$ pasa de positiva a negativa en 4, donde $s(4)=250$.
= $t=4$
## c)
- En $t=-2$ el denominador es 0 y el numerador, $-360$. En el infinito, $\frac{360}{t+2}->0$.
= Vertical, $t=-2$; oblicua, $y=-10t+350$
! Quedarse con $t=-8$, que no es positivo.
%f 1 | (340+330*x-10*x^2)/(x+2) ; -1.8 ; 40 | | -3 38 -120 300
# 0.6.3
Una empresa emplea tres bufetes de abogados para tratar sus casos legales. La probabilidad de que un caso se deba remitir al bufete $A$ es 0,3; de que se remita al bufete $B$ es 0,5 y de que se remita al bufete $C$ es 0,2. La probabilidad de que un caso remitido al bufete $A$ sea ganado en los tribunales es 0,6; para el bufete $B$ esta probabilidad es 0,8 y para el bufete $C$ es 0,7.
a) Calcúlese la probabilidad de que la empresa gane un caso.
b) Sabiendo que un caso se ha ganado, determínese la probabilidad de que lo haya llevado el bufete $A$.
~ Tres bufetes | bayes condicionada
> Probabilidad total en a); en b), qué parte de los casos ganados es de $A$.
## a)
- $0.3*0.6+0.5*0.8+0.2*0.7=0.18+0.40+0.14$.
= $0.72$
## b)
- $\frac{0.18}{0.72}$.
= $0.25$
! Dividir 0,3 entre 0,72: falta el 0,6.
`);
