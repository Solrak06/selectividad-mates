PAU('cs', String.raw`
# 5.3.1
Se considera el siguiente sistema lineal de ecuaciones, dependiente del parámetro real $k$
$$\begin{cases}2x-3y+z=0\\x-ky-3z=0\\5x+2y-z=0\end{cases}$$
Se pide:
a) Discutir el sistema para los distintos valores de $k$.
b) Resolver el sistema en los casos en los que sea posible.
~ Siempre hay al menos una | discusion sistemas
> Todos los términos independientes son 0: $x=y=z=0$ siempre es solución, y solo falta ver si hay más.
## a)
- $|A|=\D{2 -3 1;1 -k -3;5 2 -1}=7k+56$.
= Determinado si $k\neq-8$; indeterminado si $k=-8$.
## b)
- $k=-8$: primera más tercera, $7x-y=0$. De la primera, $z=3y-2x=19x$.
= Si $k\neq-8$: $x=y=z=0$. Si $k=-8$: $x=\lambda$, $y=7\lambda$, $z=19\lambda$
! Decir que con $k\neq-8$ no hay solución: la nula lo es.
# 5.3.2
La función:
$$B(x)=\frac{-x^2+9x-16}x$$
representa, en miles de euros, el beneficio neto de un proceso de venta, siendo $x$ el número de artículos vendidos. Calcular el número de artículos que deben venderse para obtener el beneficio máximo y determinar dicho beneficio máximo.
~ Vender cuatro | economia optimizacion
> Repartiendo el denominador, $B(x)=-x+9-\frac{16}x$: se deriva en una línea.
- $B'(x)=-1+\frac{16}{x^2}=0$: $x=4$ (solo vale $x>0$). $B''(x)=-\frac{32}{x^3}<0$: máximo.
- $B(4)=-4+9-4=1$ mil euros.
= 4 artículos, con un beneficio de 1000 €
! Contestar 1 €: la función está en miles de euros.
%f 0 | -x+9-16/x ; 0.5 ; 60 | | -.8 11 -5 3
# 5.3.3
Una caja con una docena de huevos contiene dos rotos. Se extraen al azar sin reemplazamiento (sin devolverlos después y de manera consecutiva) cuatro huevos.
a) Calcular la probabilidad de extraer los cuatro huevos en buen estado.
b) Calcular la probabilidad de extraer de entre los cuatro huevos, exactamente uno roto.
~ Huevos rotos en la docena | condicionada sucesos
> Cada huevo que sale deja uno menos en la caja: 12, 11, 10 y 9.
## a)
- $\frac{10}{12}*\frac9{11}*\frac8{10}*\frac79$.
= $\frac{14}{33}\approx0.4242$
## b)
- El roto puede salir en cuatro posiciones: $4*\frac{2*10*9*8}{12*11*10*9}$.
= $\frac{16}{33}\approx0.4848$
! Olvidar el 4 de las posiciones.
# 5.3.4
En una encuesta se pregunta a 10000 personas cuántos libros lee al año, obteniéndose una media de 5 libros. Se sabe que la población tiene una distribución normal con desviación típica 2.
a) Hallar un intervalo de confianza al 80 % para la media poblacional.
b) Para garantizar un error de estimación de la media poblacional no superior a 0,25 con un nivel de confianza del 95 %, ¿a cuántas personas como mínimo sería necesario entrevistar?
~ Libros al año | intervalos tamano
> Con 10000 personas el intervalo es finísimo; para un error de 0,25 sobran casi todas.
## a)
- Para el 80 %, $P(Z<=z)=0.90$ y $z=1.28$. $E=1.28*\frac2{100}=0.0256$.
= $(4.9744;\,5.0256)$ libros
## b)
- $1.96*\frac2{\sqrt n}<=0.25$: $\sqrt n>=15.68$ y $n>=245.86$.
= 246 personas
! Buscar 0,80 en la tabla para a): hay que repartir el 20 % en dos colas.
# 5.4.1
Un mayorista vende productos congelados que presenta en dos envases de dos tamaños: pequeño y grande. La capacidad de sus congeladores no le permite almacenar más de 1000 envases en total. En función de la demanda sabe que debe mantener un stock mínimo de 100 envases pequeños y 200 envases grandes. La demanda de envases grandes es igual o superior a la de envases pequeños. El coste por almacenaje es de 10 céntimos de euro para cada envase pequeño y de 20 céntimos de euro para cada envase grande. ¿Qué cantidad de cada tipo de envases proporciona el gasto mínimo de almacenaje? Obtener dicho mínimo.
~ Guardar lo justo | pl planteamiento
> Todo cuesta dinero: el mínimo está en guardar el stock obligatorio y nada más.
- $x$, $y$: envases pequeños y grandes. $x+y<=1000$, $x>=100$, $y>=200$, $y>=x$. Coste en euros: $0.1x+0.2y$.
- Recinto de vértices $(100,200)$, $(200,200)$, $(500,500)$ y $(100,900)$.
- El coste es, en ese orden, 50, 60, 150 y 190.
= 100 envases pequeños y 200 grandes, con un gasto de 50 €.
! Dar 5000 € por no pasar los céntimos a euros.
%op 100,200 0-0.1*x-0.2*y
# 5.4.2
a) Hallar la ecuación de una recta tangente a la gráfica de $f(x)=e^{2-x}$ en el punto donde ésta corta al eje de ordenadas.
b) Calcular el área del recinto limitado por la gráfica de la función $f(x)=x^2-4x$, el eje $OX$ y las rectas $x=-1$, $x=4$.
~ Dos preguntas, dos funciones | derivadas areas
> El eje de ordenadas es el vertical: el punto de corte tiene $x=0$.
## a)
- $f(0)=e^2$ y $f'(x)=-e^{2-x}$, así que $f'(0)=-e^2$.
= $y=-e^2x+e^2$
## b)
- $x^2-4x=0$ en 0 y 4: positiva de $-1$ a 0 y negativa de 0 a 4.
- $\int_{-1}^0(x^2-4x)\,dx=\frac73$ e $\int_0^4(x^2-4x)\,dx=-\frac{32}3$.
= $\frac73+\frac{32}3=13$ u²
! Integrar de $-1$ a 4 sin partir en 0.
%f 1 | x^2-4*x | | -2 5 -5 6.5
# 5.4.3
En un experimento aleatorio consistente en lanzar simultáneamente tres dados equilibrados de seis caras, se pide calcular la probabilidad de cada uno de los siguientes sucesos: «Obtener tres unos», «Obtener al menos un dos», «Obtener tres números distintos» y «Obtener una suma de cuatro».
~ Tres dados, cuatro preguntas | sucesos
> Los tres dados dan $6^3=216$ resultados igual de probables: todo es contar.
- Tres unos: un solo resultado.
- Al menos un dos: todos menos los que no tienen ninguno, $216-5^3=91$.
- Tres distintos: $6*5*4=120$.
- Suma 4: dos unos y un dos, con el dos en cualquiera de los tres dados: 3.
= $\frac1{216}$, $\frac{91}{216}\approx0.4213$, $\frac{120}{216}=\frac59$ y $\frac3{216}=\frac1{72}$
! Contar un solo resultado para la suma 4.
# 5.4.4
Para una población $N(\mu,\sigma=25)$, ¿qué tamaño muestral mínimo es necesario para estimar $\mu$ mediante un intervalo de confianza, con un error menor o igual que 5 unidades, y con una probabilidad mayor o igual que 0,95?
~ Un 96 que no basta | tamano
> El resultado pasa de 96 por muy poco, y aun así hay que subir al siguiente.
- $1.96*\frac{25}{\sqrt n}<=5$: $\sqrt n>=9.8$ y $n>=96.04$.
= 97
! Redondear a 96.
# 5.1.1
Se dice que una matriz cuadrada es ortogonal si $AA^T=I$
a) Estudiar si la matriz $A$ es ortogonal
$$A=\M{4/5 0 -3/5;3/5 0 4/5;0 1 0}$$
b) Siendo $A$ la matriz del apartado anterior, resolver el sistema
$$A\M{x;y;z}=\M{1;1;-1}$$
**Nota.** La notación $A^T$ significa matriz traspuesta de $A$.
~ La traspuesta hace de inversa | matrices inversa sistemas
> Si $AA^T=I$, entonces $A^{-1}=A^T$: b) se resuelve sin calcular ninguna inversa.
## a)
- Cada fila por sí misma da 1: $\frac{16}{25}+\frac9{25}=1$. Dos filas distintas dan 0: $\frac{12}{25}-\frac{12}{25}=0$.
= $AA^T=I$: sí es ortogonal.
## b)
- $\M{x;y;z}=A^T\M{1;1;-1}=\M{4/5 3/5 0;0 0 1;-3/5 4/5 0}\M{1;1;-1}$.
= $x=\frac75$, $y=-1$, $z=\frac15$
! Multiplicar por $A$ en lugar de por $A^T$.
# 5.1.2
Sea la función: $f(x)=x^3-3x$
a) Calcular sus extremos y sus puntos de inflexión.
b) Calcular el área del recinto plano acotado limitado por la gráfica de $f(x)$, el eje $OX$ y las rectas verticales $x=-1$, $x=\dfrac12$.
~ Una curva que cambia de lado | monotonia curvatura areas
> Entre $-1$ y $\frac12$ la curva cruza el eje en 0: son dos recintos.
## a)
- $f'(x)=3x^2-3=0$ en $\pm1$. $f''(x)=6x=0$ en 0, con cambio de signo.
= Máximo en $(-1,2)$, mínimo en $(1,-2)$ e inflexión en $(0,0)$.
## b)
- $\int_{-1}^0(x^3-3x)\,dx=\frac54$ e $\int_0^{1/2}(x^3-3x)\,dx=\frac1{64}-\frac38=-\frac{23}{64}$.
= $\frac54+\frac{23}{64}=\frac{103}{64}\approx1.609$ u²
! Restar los dos trozos por no cambiar el signo del segundo.
%f 0 | x^3-3*x | | -2.3 2.3 -3 3
%f 1 | x^3-3*x | | -1.6 1.2 -2.6 2.6
# 5.1.3
Un ajedrecista gana una partida con probabilidad 0,6, la empata con probabilidad 0,3 y la pierde con probabilidad 0,1. El jugador juega dos partidas.
a) Describir el espacio muestral y la probabilidad de cada uno de los resultados de este experimento aleatorio.
b) Calcular la probabilidad de que gane al menos una partida.
~ Dos partidas de ajedrez | sucesos
> Una partida no influye en la otra: las probabilidades se multiplican, y las nueve suman 1.
## a)
- $G$, $E$ y $P$ son ganar, empatar y perder. La primera letra es la primera partida.
= $GG$ 0,36; $GE$ 0,18; $GP$ 0,06; $EG$ 0,18; $EE$ 0,09; $EP$ 0,03; $PG$ 0,06; $PE$ 0,03; $PP$ 0,01
## b)
- No gana ninguna: $0.4*0.4=0.16$.
= $1-0.16=0.84$
! Sumar $0.6+0.6$.
# 5.1.4
El número de días de ausencia en el trabajo de los empleados de cierta empresa para un período de seis meses, se puede aproximar mediante una distribución normal de desviación típica 1,5 días. Una muestra aleatoria de diez empleados ha proporcionado los siguientes datos
$$5\quad4\quad6\quad8\quad7\quad4\quad2\quad7\quad6\quad1$$
a) Determinar un intervalo de confianza al 90 % para el número medio de días que los empleados de esa empresa han faltado durante los seis últimos meses.
b) ¿Qué tamaño debe tener la muestra para que el error máximo de la estimación sea de 0,5 días, con el mismo nivel de confianza?
~ Días de ausencia | intervalos tamano
> Al 90 % le corresponde $z=1.645$, y los dos apartados usan el mismo.
## a)
- $\overline x=\frac{50}{10}=5$. $E=1.645*\frac{1.5}{\sqrt{10}}\approx0.78$.
= $(4.22;\,5.78)$ días
## b)
- $1.645*\frac{1.5}{\sqrt n}<=0.5$: $\sqrt n>=4.935$ y $n>=24.35$.
= 25 empleados
! Usar 6, los meses, en alguna cuenta.
# 5.2.1
Una compañía naviera dispone de dos barcos $A$ y $B$ para realizar un determinado crucero. El barco $A$ debe hacer tantos viajes o más que el barco $B$, pero no puede sobrepasar 12 viajes. Entre los dos barcos deben hacer no menos de 6 viajes y no más de 20. La naviera obtiene un beneficio de 18000 euros por cada viaje del barco $A$ y 12000 euros por cada viaje del $B$. Se desea que las ganancias sean máximas.
a) Expresar la función objetivo.
b) Describir mediante inecuaciones las restricciones del problema y representar gráficamente el recinto definido.
c) Hallar el número de viajes que debe efectuar cada barco para obtener el máximo beneficio. Calcular dicho beneficio máximo.
~ Dos barcos y veinte viajes | pl planteamiento
> El barco $A$ deja más dinero: se le dan todos los viajes que puede, y el resto a $B$.
## a)
- $x$, $y$: viajes de $A$ y de $B$.
= $18000x+12000y$, que hay que hacer máxima
## b)
- $x>=y$, $x<=12$, $6<=x+y<=20$, $y>=0$.
- Recinto de vértices $(6,0)$, $(12,0)$, $(12,8)$, $(10,10)$ y $(3,3)$.
= El pentágono con esos vértices, con los lados incluidos.
## c)
- En ese orden, en miles de euros: 108, 216, 312, 300 y 90.
= 12 viajes de $A$ y 8 de $B$, con un beneficio de 312000 €.
! Escribir $x<=y$: el que hace más viajes es $A$.
%op 12,8 18*x+12*y
# 5.2.2
Se considera la función real de variable real definida por
$$f(x)=\begin{cases}2x^2-3x+1&\text{si }x<=1\\\ln x&\text{si }x>1\end{cases}$$
a) Estudiar la continuidad de $f(x)$ en $x=1$.
b) Esbozar su gráfica.
c) Hallar la ecuación de la recta tangente a dicha gráfica en $x=1$.
~ Una unión sin pico | continuidad representacion derivadas
> Los dos trozos llegan a $(1,0)$ con la misma pendiente: por eso hay recta tangente.
## a)
- Por la izquierda, $2-3+1=0$. Por la derecha, $\ln1=0$. $f(1)=0$.
= Es continua en $x=1$.
## b)
- La parábola corta al eje en $\frac12$ y 1, con vértice en $\left(\frac34,-\frac18\right)$; el logaritmo crece despacio desde $(1,0)$.
= Una parábola que baja, pasa por $(0,1)$, toca su mínimo en $\left(\frac34,-\frac18\right)$ y se une en $(1,0)$ con el logaritmo.
## c)
- $4x-3=1$ y $\frac1x=1$ en $x=1$: $f'(1)=1$.
= $y=x-1$
! Dar por hecha la derivada sin mirar los dos lados.
%f 1 | 2*x^2-3*x+1 ; -9 ; 1 & ln(x) ; 1 ; 60 | | -1 4.4 -.8 3
%f 2 | 2*x^2-3*x+1 ; -9 ; 1 & ln(x) ; 1 ; 60 | x-1 | -1 4.4 -2 3
# 5.2.3
En un centro de enseñanza hay 240 estudiantes matriculados en 2º curso de Bachillerato. La siguiente tabla recoge su distribución por sexo y por opción que se cursa
[tabla ; Chicas ; Chicos | Científico-Tecnológica ; 64 ; 52 | Humanidades y C. Sociales ; 74 ; 50]
Si se elige un estudiante al azar de entre los que cursan 2º de Bachillerato en ese centro, calcular la probabilidad de que:
a) No curse la opción Científico-Tecnológica.
b) Si es chico, curse la opción de Humanidades y Ciencias Sociales.
~ Leer una tabla de dos entradas | condicionada sucesos
> «Si es chico» deja fuera a las chicas: el total pasa de 240 a 102.
## a)
- $\frac{74+50}{240}=\frac{124}{240}$.
= $\frac{31}{60}\approx0.5167$
## b)
- Chicos: $52+50=102$. De ellos, 50.
= $\frac{50}{102}=\frac{25}{51}\approx0.4902$
! Dividir 50 entre 240 en b).
# 5.2.4
La temperatura corporal en una cierta especie animal es una variable aleatoria que tiene una distribución normal de media 36,7 °C y desviación típica 3,8 °C. Se elige aleatoriamente una muestra de 100 ejemplares de esa especie. Hallar la probabilidad de que la temperatura corporal media de la muestra:
a) Sea menor o igual a 36,9 °C.
b) Esté comprendida entre 36,5 °C y 37,3 °C.
~ La temperatura media de cien animales | media-muestral
> La media de 100 datos tiene una desviación diez veces menor: $\frac{3.8}{10}=0.38$.
## a)
- $\frac{36.9-36.7}{0.38}\approx0.53$.
= $0.7019$
## b)
- $\frac{36.5-36.7}{0.38}\approx-0.53$ y $\frac{37.3-36.7}{0.38}\approx1.58$.
- $0.9429-(1-0.7019)$.
= $0.6448$
! Tipificar con 3,8, como si fuera un solo animal.
# 5.5.1
En una empresa de alimentación se dispone de 24 kg de harina de trigo y 15 kg de harina de maíz, que se utilizan para obtener dos tipos de preparados: $A$ y $B$. La ración del preparado $A$ contiene 200 g de harina de trigo y 300 g de harina de maíz, con 600 cal de valor energético. La ración del preparado $B$ contiene 200 g de harina de trigo y 100 g de harina de maíz, con 400 cal de valor energético. ¿Cuántas raciones de cada tipo hay que preparar para obtener el máximo rendimiento energético total? Obtener el rendimiento máximo.
~ Raciones de harina | pl planteamiento
> Las raciones van en gramos y las existencias en kilos: todo a la misma unidad antes de empezar.
- $x$, $y$: raciones de $A$ y de $B$. $200x+200y<=24000$, $300x+100y<=15000$, $x>=0$, $y>=0$. Energía: $600x+400y$.
- Simplificadas: $x+y<=120$ y $3x+y<=150$.
- Recinto de vértices $(0,0)$, $(50,0)$, $(15,105)$ y $(0,120)$.
- La energía es, en ese orden, 0, 30000, 51000 y 48000.
= 15 raciones de $A$ y 105 de $B$, con 51000 calorías.
! Escribir $200x+200y<=24$.
%op 15,105 600*x+400*y
# 5.5.2
Se considera la curva de ecuación $y=\dfrac{x^3}{x^2+1}$. Se pide:
a) Hallar la ecuación de la recta tangente a dicha curva en el punto de abscisa $x=1$.
b) Hallar las asíntotas de la curva.
~ Una asíntota que pasa por el origen | derivadas limites
> Dividiendo, $y=x-\frac x{x^2+1}$: lo que sobra tiende a 0.
## a)
- $y'=\frac{x^4+3x^2}{(x^2+1)^2}$: en 1 vale 1, y la curva pasa por $\left(1,\frac12\right)$.
= $y=x-\frac12$
## b)
- $x^2+1$ nunca es 0: no hay verticales. $\frac x{x^2+1}->0$.
= Solo la oblicua $y=x$.
! Poner una asíntota vertical en $x=-1$.
%f 0 | x^3/(x^2+1) | x-1/2 | -4 4 -4 4
%f 1 | x^3/(x^2+1) | x | -4 4 -4 4
# 5.5.3
En un colectivo de inversores bursátiles, el 20 % realiza operaciones vía internet. De los inversores que realizan operaciones vía internet, un 80 % consulta InfoBolsaWeb. De los inversores bursátiles que no realizan inversiones vía internet sólo un 20 % consulta InfoBolsaWeb. Se pide:
a) Obtener la probabilidad de que un inversor elegido al azar en este colectivo consulte InfoBolsaWeb.
b) Si se elige al azar un inversor bursátil de este colectivo y resulta que consulta InfoBolsaWeb, ¿cuál es la probabilidad de que realice operaciones por internet?
~ Inversores por internet | bayes condicionada
> De cada 100: 16 operan por internet y consultan la web, y otros 16 la consultan sin operar por internet.
## a)
- $0.2*0.8+0.8*0.2=0.16+0.16$.
= $0.32$
## b)
- $\frac{0.16}{0.32}$.
= $0.5$
! Contestar 0,8 en b): es la condicionada del revés.
# 5.5.4
La duración de las baterías de un determinado modelo de teléfono móvil tiene una distribución normal de media 34,5 horas y una desviación típica de 6,9 horas. Se toma una muestra aleatoria simple de 36 teléfonos móviles.
a) ¿Cuál es la probabilidad de que la duración media de las baterías de la muestra esté comprendida entre 32 y 33,5 horas?
b) ¿Y de que sea mayor de 38 horas?
~ La batería media de 36 móviles | media-muestral
> Los dos números de a) están por debajo de la media: los dos valores de $Z$ son negativos.
## a)
- $\frac{6.9}6=1.15$. $\frac{32-34.5}{1.15}\approx-2.17$ y $\frac{33.5-34.5}{1.15}\approx-0.87$.
- Por simetría, $P(0.87<Z<2.17)=0.9850-0.8078$.
= $0.1772$
## b)
- $\frac{38-34.5}{1.15}\approx3.04$. $1-0.9988$.
= $0.0012$
! Sumar las dos probabilidades de a) por ser negativos los valores.
# 5.6.1
Se considera el siguiente sistema de ecuaciones que depende del parámetro real $p$
$$\begin{cases}x+y+z=0\\-x+2y+pz=-3\\x-2y-z=p\end{cases}$$
a) Discutir el sistema según los distintos valores de $p$.
b) Resolver el sistema para $p=2$.
~ La suma de las dos últimas | discusion sistemas
> Al sumar la segunda y la tercera queda $(p-1)z=p-3$: todo depende de esa ecuación.
## a)
- $|A|=3p-3$.
- Si $p=1$: $0=-2$.
= Determinado si $p\neq1$; incompatible si $p=1$.
## b)
- $p=2$: $z=-1$. Entonces $x+y=1$ y $x-2y=1$.
= $x=1$, $y=0$, $z=-1$
! Olvidar que $p$ también está en el término independiente.
# 5.6.2
Se considera la función real de variable real definida por
$$f(x)=\frac{x^2}{x^2-9}$$
a) Hallar sus asíntotas.
b) Calcular sus máximos y sus mínimos relativos, si existen.
~ Un máximo entre dos asíntotas | limites monotonia
> El denominador se anula en $\pm3$: hay tres ramas, y el único extremo está en la del medio.
## a)
- En $\pm3$ el numerador vale 9. En el infinito, $\frac{x^2}{x^2}=1$.
= Verticales $x=3$ y $x=-3$; horizontal $y=1$.
## b)
- $f'(x)=\frac{-18x}{(x^2-9)^2}$: positiva si $x<0$ y negativa si $x>0$.
= Máximo relativo en $(0,0)$; no hay mínimos.
! Extrañarse de que haya valores mayores que el máximo: es relativo.
%f 1 | x^2/(x^2-9) | 1 | -9 9 -6 8
# 5.6.3
Sean $A$ y $B$ dos sucesos, tal que $P(A)=\dfrac12$, $P(\overline B)=\dfrac25$ y $P(\overline A\cup\overline B)=\dfrac34$. Calcular
a) $P(B|A)$.
b) $P(\overline A|B)$.
**Nota.** $\overline A$ representa el suceso contrario del suceso $A$.
~ De Morgan abre la puerta | condicionada sucesos
> $\overline A\cup\overline B$ es lo contrario de $A\cap B$: de ahí sale la intersección.
## a)
- $P(A\cap B)=1-\frac34=\frac14$. $\frac{1/4}{1/2}$.
= $\frac12$
## b)
- $P(B)=\frac35$. $P(\overline A|B)=1-\frac{1/4}{3/5}=1-\frac5{12}$.
= $\frac7{12}\approx0.5833$
! Usar $\frac25$ como $P(B)$.
# 5.6.4
El tiempo de reacción de una alarma electrónica ante un fallo del sistema es una variable aleatoria normal con desviación típica 1 segundo. A partir de una muestra de 100 alarmas se ha estimado la media poblacional del tiempo de reacción, mediante un intervalo de confianza, con un error máximo de estimación igual a 0,2 segundos. ¿Con qué nivel de confianza se ha realizado la estimación?
~ Averiguar la confianza | intervalos
> Se conoce el error y falta el nivel: la fórmula se usa hacia atrás, de $E$ a $z$ y de $z$ a la tabla.
- $z*\frac1{\sqrt{100}}=0.2$: $z=2$.
- $P(-2<Z<2)=2*0.9772-1$.
= $0.9544$, un 95,44 %
! Dar 0,9772: falta quitar la otra cola.
`);
