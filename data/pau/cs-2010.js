PAU('cs', String.raw`
# 10.3.1
Un club de fútbol dispone de un máximo de 2 millones de euros para fichajes de futbolistas españoles y extranjeros. Se estima que el importe total de las camisetas vendidas por el club con el nombre de futbolistas españoles es igual al 10 % de la cantidad total invertida por el club en fichajes españoles, mientras que el importe total de las camisetas vendidas con el nombre de futbolistas extranjeros es igual al 15 % de la cantidad total invertida por el club en fichajes extranjeros. Los estatutos del club limitan a un máximo de 800000 euros la inversión total en jugadores extranjeros y exigen que la cantidad total invertida en fichajes de españoles ha de ser como mínimo de 500000 euros. Además, la cantidad total invertida en fichajes de españoles ha de ser mayor o igual que la invertida en fichajes extranjeros. ¿Qué cantidad debe invertir el club en cada tipo de fichajes para que el importe de las camisetas vendidas sea máximo? Calcúlese dicho importe máximo. Justifíquese.
~ Fichajes y camisetas | pl planteamiento
> En miles de euros los números se quedan en tres o cuatro cifras.
- $x$: miles de euros en españoles; $y$: en extranjeros. $x+y<=2000$, $0<=y<=800$, $x>=500$, $x>=y$. Camisetas: $0.1x+0.15y$.
- Recinto de vértices $(500,0)$, $(2000,0)$, $(1200,800)$, $(800,800)$ y $(500,500)$.
- El importe es, en ese orden, 50, 200, 240, 200 y 125 miles de euros.
= 1200 miles de euros en españoles y 800 en extranjeros; el importe es de 240000 €.
! Gastar los 2 millones en extranjeros porque dan más: los estatutos lo impiden.
%op 1200,800 0.1*x+0.15*y
# 10.3.2
Se considera la función real de variable real definida por: $f(x)=\dfrac{x^2}{x-1}$
a) Determínense sus asíntotas.
b) Calcúlense sus máximos y mínimos locales. Esbócese la gráfica de $f$.
c) Calcúlese el área del recinto plano acotado limitado por las rectas verticales $x=2$, $x=3$, la gráfica de $f$ y la recta de ecuación $y=x+1$.
~ El área entre la curva y su asíntota | limites monotonia areas
> $f(x)=x+1+\frac1{x-1}$: al restar la recta de c) solo queda la fracción.
## a)
- En 1 el numerador vale 1. En el infinito, $\frac1{x-1}->0$.
= Vertical $x=1$ y oblicua $y=x+1$.
## b)
- $f'(x)=\frac{x^2-2x}{(x-1)^2}=0$ en 0 y 2: positiva antes de 0, negativa hasta 2 (salvo en 1) y positiva después.
= Máximo local en $(0,0)$ y mínimo local en $(2,4)$. Dos ramas, separadas por $x=1$.
## c)
- $\int_2^3\frac1{x-1}\,dx=\left[\ln(x-1)\right]_2^3$.
= $\ln2\approx0.6931$ u²
! Extrañarse de que el máximo esté más bajo que el mínimo: son locales y de ramas distintas.
%f 1 | x^2/(x-1) | x+1 | -5 7 -7 12
%f 2 | x^2/(x-1) ; 1.05 ; 60 | x+1 | -.6 5 -1 8
%area 2 2 3 ln(2)
# 10.3.3
Sean $A$ y $B$ dos sucesos de un experimento aleatorio tal que $P(A)=0.5$; $P(B)=0.4$; $P(A\cap B)=0.1$. Calcúlense las siguientes probabilidades:
a) $P(A\cup B)$
b) $P(\overline A\cup\overline B)$
c) $P(A|B)$
d) $P(\overline A\cap B)$
~ Cuatro cuentas con dos sucesos | sucesos condicionada
> Que falle alguno es lo contrario de que ocurran los dos: b) sale de $P(A\cap B)$, no de a).
## a)
- $0.5+0.4-0.1$.
= $0.8$
## b)
- $1-P(A\cap B)=1-0.1$.
= $0.9$
## c)
- $\frac{0.1}{0.4}$.
= $0.25$
## d)
- $P(B)-P(A\cap B)=0.4-0.1$.
= $0.3$
! Contestar $1-0.8$ en b): esa es la probabilidad de que no ocurra ninguno.
# 10.3.4
Se supone que el tiempo de vida útil en miles de horas (Mh) de un cierto modelo de televisor, se puede aproximar por una variable aleatoria con distribución normal de desviación típica 0,5 Mh. Para una muestra aleatoria simple de 4 televisores de dicho modelo, se obtiene una media muestral de 19,84 Mh de vida útil.
a) Hállese un intervalo de confianza al 95 % para el tiempo de vida útil medio de los televisores de dicho modelo.
b) Calcúlese el tamaño muestral mínimo necesario para que el valor absoluto del error de la estimación de la media poblacional mediante la media muestral sea inferior a 0,2 Mh con probabilidad mayor o igual que 0,95.
~ La vida de un televisor | intervalos tamano
> Con solo cuatro televisores el error ya es de medio millar de horas.
## a)
- $E=1.96*\frac{0.5}2=0.49$.
= $(19.35;\,20.33)$ Mh
## b)
- $1.96*\frac{0.5}{\sqrt n}<0.2$: $\sqrt n>4.9$ y $n>24.01$.
= 25 televisores
! Redondear 24,01 a 24.
# 10.4.1
Se considera el siguiente sistema lineal de ecuaciones, dependiente del parámetro real $k$:
$$\begin{cases}kx-2y+7z=8\\x-y+kz=2\\-x+y+z=2\end{cases}$$
a) Discútase el sistema para los distintos valores de $k$.
b) Resuélvase el sistema para el caso en que tenga infinitas soluciones.
c) Resuélvase el sistema para $k=0$.
~ Segunda más tercera | discusion sistemas
> Al sumar las dos últimas ecuaciones queda $(k+1)z=4$: con $k=-1$ no hay solución.
## a)
- $|A|=\D{k -2 7;1 -1 k;-1 1 1}=(k+1)(2-k)$.
- Si $k=-1$: $0=4$.
- Si $k=2$: $z=\frac43$, y las tres ecuaciones dan $x-y=-\frac23$.
= Determinado si $k\neq-1$ y $k\neq2$; incompatible si $k=-1$; indeterminado si $k=2$.
## b)
- $k=2$: de lo anterior, $x=y-\frac23$.
= $x=\lambda-\frac23$, $y=\lambda$, $z=\frac43$
## c)
- $k=0$: $z=4$. De la primera, $2y=20$, y de la segunda, $x=y+2$.
= $x=12$, $y=10$, $z=4$
! Dar dos parámetros en b): la $z$ está fijada.
# 10.4.2
Se considera la función real de variable real definida por:
$$f(x)=\begin{cases}-x^2-x+a&\text{si }x<=1\\\dfrac3{bx}&\text{si }x>1\end{cases}$$
a) Calcúlense los valores de $a$, $b$, para que $f$ sea continua y derivable en todos los puntos.
b) Para $a=6$, $b=3/4$, determínense los puntos de corte de la gráfica $f$ con los ejes de coordenadas.
c) Para $a=6$, $b=3/4$, calcúlese el área del recinto plano acotado limitado por la gráfica de la función $f$, el eje $OX$ y la recta vertical $x=2$.
~ Parábola e hipérbola que se unen | continuidad derivabilidad areas
> Cada corte se comprueba: solo vale si está en la zona de su trozo.
## a)
- Derivadas laterales en 1: $-3$ y $-\frac3b$: $b=1$. Continua: $a-2=\frac3b=3$.
= $a=5$, $b=1$
## b)
- $-x^2-x+6=0$ da $x=-3$ y $x=2$, pero 2 no cumple $x<=1$. El segundo trozo, $\frac4x$, no se anula.
= $(-3,0)$ y $(0,6)$
## c)
- $\int_{-3}^1(-x^2-x+6)\,dx=\frac{31}6+\frac{27}2=\frac{56}3$ e $\int_1^2\frac4xdx=4\ln2$.
= $\frac{56}3+4\ln2\approx21.44$ u²
! Dar $(2,0)$ como corte.
%f 0 | -x^2-x+5 ; -9 ; 1 & 3/x ; 1 ; 60 | | -3.6 6 -3 6.4
%f 2 | -x^2-x+6 ; -9 ; 1 & 4/x ; 1 ; 60 | | -4 4 -2 7.4
%area 2 -3 2 56/3+4*ln(2)
# 10.4.3
Se dispone de un dado equilibrado de seis caras, que se lanza seis veces con independencia. Calcúlese la probabilidad de cada uno de los sucesos siguientes:
a) Obtener al menos un seis en el total de los lanzamientos.
b) Obtener un seis en el primer y último lanzamientos y en los restantes lanzamientos un número distinto de seis.
~ Seis tiradas de un dado | sucesos
> En b) se dice en qué tiradas sale el seis: no hay que contar combinaciones.
## a)
- Ningún seis: $\left(\frac56\right)^6=\frac{15625}{46656}$. Se resta de 1.
= $\frac{31031}{46656}\approx0.6651$
## b)
- $\frac16*\left(\frac56\right)^4*\frac16$.
= $\frac{625}{46656}\approx0.0134$
! Sumar $\frac16$ seis veces en a): daría 1.
# 10.1.3
Según un cierto estudio, el 40 % de los hogares europeos tienen contratado acceso a internet, el 33 % tiene contratada televisión por cable, y el 20 % disponen de ambos servicios. Se selecciona un hogar europeo al azar.
a) ¿Cuál es la probabilidad de que sólo tenga contratada la televisión por cable?
b) ¿Cuál es la probabilidad de que no tenga contratado ninguno de los dos servicios?
~ Internet y televisión por cable | sucesos
> De cada 100 hogares: 20 con las dos cosas, 20 solo con internet y 13 solo con cable.
## a)
- $0.33-0.20$.
= $0.13$
## b)
- $1-(0.40+0.33-0.20)=1-0.53$.
= $0.47$
! Contestar 0,33 en a): incluye los hogares con las dos cosas.
# 10.4.4
Se supone que el tiempo de espera de una llamada a una línea de atención al cliente de una cierta empresa se puede aproximar mediante una variable aleatoria con distribución normal de desviación típica 0,5 minutos. Se toma una muestra aleatoria simple de 100 llamadas y se obtiene un tiempo medio de espera igual a 6 minutos.
a) Determínese un intervalo de confianza al 95 % para el tiempo medio de espera de una llamada a dicha línea de atención al cliente.
b) ¿Cuál debe ser el tamaño muestral mínimo que debe observarse para que dicho intervalo de confianza tenga una longitud total igual o inferior a 1 minuto?
~ Al teléfono, esperando | intervalos tamano
> La longitud total es el doble del error: 1 minuto de longitud son 0,5 de error.
## a)
- $E=1.96*\frac{0.5}{10}=0.098$.
= $(5.902;\,6.098)$ minutos
## b)
- $1.96*\frac{0.5}{\sqrt n}<=0.5$: $\sqrt n>=1.96$ y $n>=3.84$.
= 4 llamadas
! Usar 1 minuto como error.
# 10.1.1
Se considera el sistema lineal de ecuaciones, dependiente del parámetro real $k$:
$$\begin{cases}x+ky+z=1\\2y+kz=2\\x+y+z=1\end{cases}$$
a) Discútase el sistema para los distintos valores de $k$.
b) Resuélvase el sistema para el caso en que tenga infinitas soluciones.
c) Resuélvase el sistema para $k=3$.
~ Primera menos tercera | discusion sistemas
> La resta es $(k-1)y=0$: o $k=1$, o la $y$ es 0.
## a)
- $|A|=\D{1 k 1;0 2 k;1 1 1}=k^2-k=k(k-1)$.
- Si $k=0$: la resta da $y=0$ y la segunda, $y=1$.
- Si $k=1$: la primera y la tercera son iguales.
= Determinado si $k\neq0$ y $k\neq1$; incompatible si $k=0$; indeterminado si $k=1$.
## b)
- $k=1$: $z=2-2y$ y $x=1-y-z=y-1$.
= $x=\lambda-1$, $y=\lambda$, $z=2-2\lambda$
## c)
- $k=3$: $y=0$, $3z=2$ y $x=1-z$.
= $x=\frac13$, $y=0$, $z=\frac23$
! Dividir entre $k-1$ antes de separar el caso $k=1$.
# 10.1.2
Se considera la curva de ecuación cartesiana:
$$y=x^2$$
a) Calcúlense las coordenadas del punto en el que la recta tangente a la curva propuesta es paralela a la bisectriz del primer cuadrante.
b) Calcúlese el área del recinto plano acotado limitado por las gráficas de la curva propuesta, la recta tangente a dicha curva en el punto $P(1,1)$ y el eje $OX$.
~ Un recinto muy fino | derivadas areas
> El recinto es lo que hay bajo la parábola menos el triángulo que queda bajo la tangente.
## a)
- La bisectriz, $y=x$, tiene pendiente 1: $2x=1$.
= $\left(\frac12,\frac14\right)$
## b)
- Tangente en $(1,1)$: $y=2x-1$, que corta al eje en $\frac12$.
- $\int_0^1x^2dx-\frac12*\frac12*1=\frac13-\frac14$.
= $\frac1{12}\approx0.0833$ u²
! Integrar $x^2-(2x-1)$ de 0 a 1: antes de $\frac12$ la recta está por debajo del eje.
%f 1 | x^2 | 2*x-1 | -.9 1.8 -.6 2
# 10.1.4
Se supone que la duración de una bombilla fabricada por una cierta empresa se puede aproximar por una variable aleatoria con distribución normal de media 900 horas y desviación típica 80 horas. La empresa vende 1000 lotes de 100 bombillas cada uno. ¿En cuántos lotes puede esperarse que la duración media de las bombillas que componen el lote sobrepase 910 horas?
~ Lotes que duran más de la cuenta | media-muestral
> Cada lote es una muestra de 100: primero la probabilidad de un lote y después se multiplica por 1000.
- Desviación de la media: $\frac{80}{10}=8$. $P\left(Z>\frac{910-900}8\right)=P(Z>1.25)=1-0.8944=0.1056$.
- $1000*0.1056=105.6$.
= Unos 106 lotes
! Tipificar con 80, como si fuera una sola bombilla.
# 10.2.1
Una empresa de instalaciones dispone de 195 kg de cobre, 20 kg de titanio y 14 de aluminio. Para fabricar 100 metros de cable de tipo $A$ se necesitan 10 kg de cobre, 2 kg de titanio y 1 kg de aluminio. Para fabricar 100 metros de cable de tipo $B$ se necesitan 15 kg de cobre, 1 kg de titanio y 1 kg de aluminio. El beneficio que obtiene la empresa por cada 100 metros de cable de tipo $A$ fabricados es igual a 1500 euros, y por cada 100 metros de cable de tipo $B$ es igual a 1000 euros. Calcúlese los metros de cable de cada tipo que han de fabricarse para maximizar el beneficio y determínese dicho beneficio máximo.
~ Cables de tres metales | pl planteamiento
> La unidad natural son los rollos de 100 metros: los datos vienen así.
- $x$, $y$: cientos de metros de $A$ y de $B$. $10x+15y<=195$, $2x+y<=20$, $x+y<=14$, $x>=0$, $y>=0$. Beneficio: $1500x+1000y$.
- Recinto de vértices $(0,0)$, $(10,0)$, $(6,8)$, $(3,11)$ y $(0,13)$.
- El beneficio es, en ese orden, 0, 15000, 17000, 15500 y 13000.
= 6 cientos de metros de $A$ (600 m) y 8 de $B$ (800 m), con un beneficio de 17000 €.
! Contestar 6 y 8 metros por olvidar la unidad elegida.
%op 6,8 1500*x+1000*y
# 10.2.2
Se considera la función real de variable real definida por:
$$f(x)=ax^3+bx^2+c,\quad a,b,c\in\mathbb{R}$$
a) ¿Qué valores deben tomar $a$, $b$ y $c$ para que la gráfica de $f$ pase por el punto $(0,0)$ y además tenga un máximo relativo en el punto $(1,2)$?
b) Para $a=1$, $b=-2$ y $c=0$, determínense los puntos de corte de $f$ con los ejes de coordenadas.
c) Para $a=1$, $b=-2$ y $c=0$, calcúlese el área del recinto plano acotado limitado por la gráfica de la función $f$ y el eje $OX$.
~ Una cúbica a medida | derivadas monotonia areas
> El máximo en $(1,2)$ da dos ecuaciones: $f(1)=2$ y $f'(1)=0$.
## a)
- $f(0)=c=0$. $a+b=2$ y $3a+2b=0$. $f''(1)=6a+2b=-12<0$: es un máximo.
= $a=-4$, $b=6$, $c=0$
## b)
- $x^3-2x^2=x^2(x-2)=0$.
= $(0,0)$ y $(2,0)$
## c)
- Entre 0 y 2 la función es negativa. $\int_0^2(x^3-2x^2)\,dx=4-\frac{16}3=-\frac43$.
= $\frac43$ u²
! Dejar el área con signo menos.
%f 0 | -4*x^3+6*x^2 | | -.9 1.8 -2.4 4
%f 2 | x^3-2*x^2 | | -1 2.8 -2.4 2.6
# 10.2.3
Sean $A$ y $B$ dos sucesos aleatorios tal que:
$$P(A)=\frac34,\quad P(B)=\frac12,\quad P(\overline A\cap\overline B)=\frac1{20}$$
Calcular:
$$P(A\cup B),\quad P(A\cap B),\quad P(\overline A|B),\quad P(\overline B|A)$$
~ Cuatro probabilidades encadenadas | sucesos condicionada
> Cada una se apoya en la anterior: unión, intersección y las dos condicionadas.
- $P(A\cup B)=1-\frac1{20}=\frac{19}{20}$.
- $P(A\cap B)=\frac34+\frac12-\frac{19}{20}=\frac3{10}$.
- $P(\overline A|B)=1-\frac{3/10}{1/2}=\frac25$ y $P(\overline B|A)=1-\frac{3/10}{3/4}=\frac35$.
= $\frac{19}{20}$, $\frac3{10}$, $\frac25$ y $\frac35$
! Dividir las dos condicionadas entre el mismo número.
# 10.2.4
La temperatura corporal de cierta especie de aves se puede aproximar mediante una variable aleatoria con distribución normal de media 40,5 °C y desviación típica 4,9 °C. Se elige una muestra aleatoria simple de 100 aves de esa especie. Sea $\overline X$ la media muestral de las temperaturas observadas.
a) ¿Cuáles son la media y la varianza de $\overline X$?
b) ¿Cuál es la probabilidad de que la temperatura media de dicha muestra esté comprendida entre 39,9 °C y 41,1 °C?
~ La temperatura de cien aves | media-muestral
> Piden la varianza, que es el cuadrado de la desviación típica.
## a)
- Media, la de la población. Desviación típica, $\frac{4.9}{10}=0.49$; varianza, $0.49^2$.
= Media 40,5 °C y varianza 0,2401.
## b)
- $\frac{41.1-40.5}{0.49}\approx1.22$, y el otro lado es simétrico: $2*0.8888-1$.
= $0.7776$
! Dar 0,49 como varianza.
# 10.5.1
Se considera el siguiente sistema lineal de ecuaciones dependiente de un parámetro real $a$:
$$\M{1;2;1}x+\M{1 -1;-3 2;-4 a}\M{y;z}=\M{1;22;7a}$$
a) Discútase el sistema para los diferentes valores del parámetro $a$.
b) Resuélvase el sistema para el valor de $a$ para el cual el sistema tiene infinitas soluciones.
c) Resuélvase el sistema para $a=0$.
~ Un sistema escrito con matrices | discusion sistemas matrices
> Antes de discutir, escribirlo como siempre: $x+y-z=1$, $2x-3y+2z=22$, $x-4y+az=7a$.
## a)
- $|A|=\D{1 1 -1;2 -3 2;1 -4 a}=15-5a$.
- Si $a=3$: la tercera es la segunda menos la primera, $x-4y+3z=21$.
= Determinado si $a\neq3$; indeterminado si $a=3$.
## b)
- Dos veces la primera más la segunda: $4x-y=24$. $y=4x-24$ y $z=x+y-1$.
= $x=\lambda$, $y=4\lambda-24$, $z=5\lambda-25$
## c)
- $a=0$: $x=4y$. Segunda menos primera: $x-4y+3z=21$, $z=7$. En la primera, $5y=8$.
= $x=\frac{32}5$, $y=\frac85$, $z=7$
! Olvidar que $7a$ también cambia con el parámetro.
# 10.5.2
El coste de un marco para una ventana rectangular es de 50 euros por cada metro de lado vertical y de 25 euros por cada metro de lado horizontal. Se desea construir una ventana de superficie igual a 2 m². Calcúlense las dimensiones (largo y alto) para que el marco sea lo más barato posible. Calcúlese el precio mínimo del marco de dicha ventana.
~ El marco más barato | optimizacion economia
> Lo vertical cuesta el doble: la ventana sale más ancha que alta.
- $x$: largo; $y$: alto. $xy=2$. Hay dos lados de cada: $C=2*25x+2*50y=50x+\frac{200}x$.
- $C'(x)=50-\frac{200}{x^2}=0$: $x=2$. $C''(x)=\frac{400}{x^3}>0$.
= 2 m de largo y 1 m de alto, con un precio de 200 €.
! Contar un solo lado de cada tipo.
%f 0 | 50*x+200/x ; 0.1 ; 60 | | -.8 7 -40 460
# 10.5.3
Sean tres sucesos $A$, $B$ y $C$ de un experimento aleatorio tal que:
$$P(A|C)>=P(B|C),\quad P(A|\overline C)>=P(B|\overline C)$$
Razónese cuál de las siguientes desigualdades es cierta:
* $P(A)<P(B)$
* $P(A)>=P(B)$
**Nota.** $\overline C$ representa el suceso complementario de $C$.
~ Demostrar una desigualdad | condicionada
> $C$ ocurre o no ocurre: en los dos casos $A$ es al menos tan probable como $B$.
- Probabilidad total: $P(A)=P(A|C)P(C)+P(A|\overline C)P(\overline C)$, y lo mismo con $B$.
- $P(C)$ y $P(\overline C)$ no son negativas: cada sumando de $P(A)$ es mayor o igual que el de $P(B)$.
= Es cierta $P(A)>=P(B)$.
! Dar un ejemplo con números: comprueba un caso, pero no demuestra todos.
# 10.5.4
Se considera una variable aleatoria con distribución normal de desviación típica igual a 320. Se toma una muestra aleatoria simple de 36 elementos.
a) Calcúlese la probabilidad de que el valor absoluto de la diferencia entre la media muestral y la media de la distribución normal sea mayor o igual que 50.
b) Determínese el intervalo de confianza del 95 % para la media de la distribución normal, si la media muestral es igual a 4820.
~ Alejarse 50 o más | media-muestral intervalos
> El valor absoluto recoge las dos colas de la normal.
## a)
- $\frac{320}6\approx53.33$ y $\frac{50}{53.33}\approx0.94$. $2(1-0.8264)$.
= $0.3472$
## b)
- $E=1.96*\frac{320}6\approx104.53$.
= $(4715.47;\,4924.53)$
! Calcular $P(Z<0.94)$ en lugar de las colas.
# 10.6.1
Un pintor necesita pintura para pintar como mínimo una superficie de 480 m². Puede comprar la pintura a dos proveedores, $A$ y $B$. El proveedor $A$ le ofrece una pintura con un rendimiento de 6 m² por kg y un precio de 1 euro por kg. La pintura del proveedor $B$ tiene un precio de 1,2 euros por kg y un rendimiento de 8 m² por kg. Ningún proveedor le puede proporcionar más de 75 kg y el presupuesto máximo del pintor es de 120 euros. Calcúlese la cantidad de pintura que el pintor tiene que comprar a cada proveedor para obtener el mínimo coste. Calcúlese dicho coste mínimo.
~ La pintura que sale más barata | pl planteamiento
> Un metro cuadrado cuesta $\frac16\approx0.167$ € con $A$ y $\frac{1.2}8=0.15$ € con $B$: ya se ve quién gana.
- $x$, $y$: kg de $A$ y de $B$. $6x+8y>=480$, $x+1.2y<=120$, $0<=x<=75$, $0<=y<=75$. Coste: $x+1.2y$.
- Recinto de vértices $(0,60)$, $(75,3.75)$, $(75,37.5)$, $(30,75)$ y $(0,75)$.
- El coste es, en ese orden, 72, 79,5, 120, 120 y 90.
= 0 kg de $A$ y 60 kg de $B$, con un coste de 72 €.
! Buscar el máximo por costumbre: aquí se pide el coste mínimo.
%op 0,60 0-x-1.2*y
# 10.6.2
Se considera la función real de variable real definida por:
$$f(x)=\begin{cases}2x^2-a&\text{si }x<=-1\\-3x^2+b&\text{si }-1<x<1\\\log x+a&\text{si }x>=1\end{cases}$$
a) Calcúlese $a$, $b$, para que $f$ sea continua en todos los puntos.
b) Para $a=0$, $b=3$, represéntese gráficamente la función $f$.
c) Para $a=0$, $b=3$, calcúlese la integral definida $\displaystyle\int_{-1}^1f(x)\,dx$.
**Nota.** La notación $\log$ representa logaritmo neperiano.
~ Tres trozos y dos uniones | continuidad representacion definida
> Hay dos puntos que comprobar, $-1$ y 1: dos ecuaciones para dos letras.
## a)
- En $-1$: $2-a=-3+b$. En 1: $-3+b=0+a$. Entonces $2-a=a$.
= $a=1$, $b=4$
## b)
- $2x^2$ hasta $-1$, donde vale 2. $3-3x^2$ entre $-1$ y 1, con vértice en $(0,3)$. $\log x$ desde $(1,0)$.
= En $x=-1$ hay un salto, de 2 a 0; en $x=1$ los trozos se unen.
## c)
- $\int_{-1}^1(3-3x^2)\,dx=\left[3x-x^3\right]_{-1}^1=2+2$.
= $4$
! Dibujar el logaritmo como una recta.
%f 1 | 2*x^2 ; -9 ; -1 & 3-3*x^2 ; -1 ; 1 & ln(x) ; 1 ; 60 | | -2.4 5 -1.4 7
# 10.6.3
Se consideran los siguientes sucesos:
* Suceso $A$: la economía de un cierto país está en recesión.
* Suceso $B$: un indicador económico muestra que la economía de dicho país está en recesión.
Se sabe que:
$$P(A)=0.005,\quad P(B|A)=0.95,\quad P(\overline B|\overline A)=0.96$$
a) Calcúlese la probabilidad de que el indicador económico muestre que la economía del país no está en recesión y además la economía del país esté en recesión.
b) Calcúlese la probabilidad de que el indicador económico muestre que la economía del país está en recesión.
**Nota.** La notación $\overline A$ representa el suceso complementario de $A$.
~ Un indicador que se equivoca poco | condicionada bayes
> El indicador avisa casi nueve veces más de lo que debería: las recesiones son raras y las falsas alarmas, no tanto.
## a)
- $P(A\cap\overline B)=0.005*(1-0.95)=0.005*0.05$.
= $0.00025$
## b)
- $0.005*0.95+0.995*(1-0.96)=0.00475+0.0398$.
= $0.04455$
! Contestar 0,05 en a): es una condicionada, y se pide que ocurran las dos cosas.
# 10.6.4
Para estimar la media de una población con distribución normal de desviación típica igual a 5, se ha extraído una muestra aleatoria simple de tamaño 100, con la que se ha obtenido el intervalo de confianza $(173.42;\,175.56)$ para dicha media poblacional.
a) Calcúlese la media de la muestra seleccionada.
b) Calcúlese el nivel de confianza del intervalo obtenido.
~ Del intervalo a la confianza | intervalos
> El centro del intervalo es la media, y su anchura esconde el nivel de confianza.
## a)
- $\frac{173.42+175.56}2$.
= $174.49$
## b)
- $E=\frac{175.56-173.42}2=1.07$ y $z=\frac{1.07}{5/10}=2.14$. $2*0.9838-1=0.9676$.
= Un 96,76 %
! Dar 0,9838 como nivel de confianza.
`);
