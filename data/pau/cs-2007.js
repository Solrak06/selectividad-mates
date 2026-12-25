PAU('cs', String.raw`
# 7.3.1
Se considera el sistema lineal de ecuaciones, dependiente del parámetro real $a$:
$$\begin{cases}x-2y+z=0\\3x+2y-2z=3\\2x+2y+az=8\end{cases}$$
a) Discutir el sistema para los distintos valores de $a$.
b) Resolver el sistema para $a=4$.
~ Un solo valor sin solución | discusion sistemas
> Las dos primeras ecuaciones no llevan $a$: con ellas se deja todo en función de $x$ y la tercera decide.
## a)
- $|A|=\D{1 -2 1;3 2 -2;2 2 a}=8a+14$.
- Primera más segunda: $z=4x-3$. De la primera, $y=\frac{5x-3}2$. En la tercera, $(7+4a)x=11+3a$.
- Si $a=-\frac74$, queda $0=\frac{23}4$.
= Determinado si $a\neq-\frac74$; incompatible si $a=-\frac74$.
## b)
- $a=4$: $23x=23$.
= $x=1$, $y=1$, $z=1$
! Suponer que con determinante 0 siempre hay infinitas soluciones.
# 7.3.2
Dada la función real de variable real definida por
$$f(x)=\frac{(x-3)^2}{x+3}$$
a) Determinar las asíntotas de la función.
b) Calcular sus máximos y sus mínimos y determinar sus intervalos de crecimiento.
~ Dos ramas a cada lado de $-3$ | limites monotonia
> Dividiendo, $f(x)=x-9+\frac{36}{x+3}$: la asíntota oblicua está a la vista y derivar es más corto.
## a)
- En $-3$ el numerador vale 36. En el infinito, $\frac{36}{x+3}->0$.
= Vertical $x=-3$ y oblicua $y=x-9$.
## b)
- $f'(x)=1-\frac{36}{(x+3)^2}=0$: $x+3=\pm6$, es decir, $x=3$ y $x=-9$.
= Crece en $(-\infty,-9)$ y $(3,+\infty)$; decrece en $(-9,-3)$ y $(-3,3)$. Máximo en $(-9,-24)$ y mínimo en $(3,0)$.
! Olvidar $x=-9$ al hacer la raíz cuadrada.
%f 1 | (x-3)^2/(x+3) | x-9 | -23 17 -52 26
# 7.3.3
Según un cierto estudio, el 40 % de los hogares europeos tienen contratado acceso a internet, el 33 % tiene contratada televisión por cable, y el 20 % disponen de ambos servicios. Se selecciona un hogar europeo al azar.
a) ¿Cuál es la probabilidad de que sólo tenga contratada la televisión por cable?
b) ¿Cuál es la probabilidad de que no tenga contratado ninguno de los dos servicios?
~ Hogares con internet y cable | sucesos
> El 33 % que tiene cable incluye al 20 % que tiene las dos cosas.
## a)
- $P(C)-P(C\cap I)=0.33-0.20$.
= $0.13$
## b)
- $P(C\cup I)=0.40+0.33-0.20=0.53$.
= $1-0.53=0.47$
! Sumar 0,40 y 0,33 sin quitar los que se cuentan dos veces.
# 7.3.4
La edad a la que contraen matrimonio los hombres de la Isla de Barataria es una variable aleatoria que se puede aproximar por una distribución normal de media 35 años y desviación típica de 5 años. Se elige aleatoriamente una muestra de 100 hombres de dicha isla. Sea $\overline X$ la media muestral de la edad de casamiento.
a) ¿Cuáles son la media y la varianza de $\overline X$?
b) ¿Cuál es la probabilidad de que la edad media de casamiento de la muestra esté comprendida entre 36 y 37 años?
~ Bodas en la Isla de Barataria | media-muestral
> Una media de 100 edades casi nunca se aleja un año de 35: por eso b) sale tan pequeña.
## a)
- Desviación típica de la media: $\frac5{10}=0.5$. Varianza: $0.5^2$.
= Media 35 años y varianza 0,25.
## b)
- $\frac{36-35}{0.5}=2$ y $\frac{37-35}{0.5}=4$. $P(2<Z<4)\approx1-0.9772$.
= $0.0228$
! Dar 0,5 como varianza.
# 7.4.1
Una empresa de instalaciones dispone de 195 kg de cobre, 20 kg de titanio y 14 kg de aluminio. Para fabricar 100 metros de cable de tipo $A$ se necesitan 10 kg de cobre, 2 de titanio y 1 de aluminio, mientras que para fabricar 100 metros de cable de tipo $B$ se necesitan 15 kg de cobre, 1 de titanio y 1 de aluminio. El beneficio que se obtiene por 100 metros de tipo $A$ es de 1500 euros, y por 100 metros de tipo $B$, 1000 euros.
Calcular los metros de cable de cada tipo que hay que fabricar para maximizar el beneficio de la empresa. Obtener dicho beneficio.
~ Cobre, titanio y aluminio | pl planteamiento
> Hay una restricción por metal; la función objetivo es el dinero.
- $x$, $y$: rollos de 100 metros de $A$ y de $B$. $10x+15y<=195$, $2x+y<=20$, $x+y<=14$, $x>=0$, $y>=0$. Beneficio: $1500x+1000y$.
- Recinto de vértices $(0,0)$, $(10,0)$, $(6,8)$, $(3,11)$ y $(0,13)$.
- El beneficio es, en ese orden, 0, 15000, 17000, 15500 y 13000.
= 6 rollos de $A$ (600 m) y 8 de $B$ (800 m), con un beneficio de 17000 €.
! Quedarse con $(3,11)$ por ser el vértice que gasta todo el cobre.
%op 6,8 1500*x+1000*y
# 7.4.2
Representar gráficamente la región acotada limitada por las gráficas de las funciones
$$f(x)=\frac54x^2,\quad g(x)=\frac12(5x+20),\quad h(x)=\frac12(-5x+20)$$
y obtener su área.
~ Un tejado sobre una parábola | areas representacion
> Las dos rectas forman un tejado con el pico en $(0,10)$: la región va de la parábola al tejado, y es simétrica.
- $g=h$ en $(0,10)$. $f=g$: $x^2-2x-8=0$, en $-2$ y 4. $f=h$: $x^2+2x-8=0$, en 2 y $-4$.
- La recta más baja es $g$ a la izquierda y $h$ a la derecha: la región va de $x=-2$ a $x=2$, con $y=5$ en los dos extremos.
- $2\int_0^2\left(10-\frac52x-\frac54x^2\right)dx=2\left(20-5-\frac{10}3\right)$.
= $\frac{70}3\approx23.33$ u²
! Integrar hasta 4 y $-4$: ahí la otra recta ya ha pasado por debajo.
%f 0 | 10-2.5*abs(x) | 1.25*x^2 | -4.6 4.6 -1.6 13
%area 0 -2 2 70/3
# 7.4.3
Los pianistas de la isla sordina se forman en tres conservatorios, $C1$, $C2$ y $C3$, que forman al 40 %, 35 % y 25 % de los pianistas, respectivamente. Los porcentajes de pianistas virtuosos que producen estos conservatorios son del 5 %, 3 % y 4 %, respectivamente. Se selecciona un pianista al azar.
a) Calcular la probabilidad de que sea virtuoso.
b) El pianista resulta ser virtuoso. Calcular la probabilidad de que se haya formado en el primer conservatorio $C1$.
~ Pianistas virtuosos | bayes condicionada
> De cada 10000 pianistas, 200 son virtuosos del primero, 105 del segundo y 100 del tercero.
## a)
- $0.40*0.05+0.35*0.03+0.25*0.04=0.02+0.0105+0.01$.
= $0.0405$
## b)
- $\frac{0.02}{0.0405}$.
= $\frac{40}{81}\approx0.4938$
! Contestar 0,05, que es la probabilidad de ser virtuoso viniendo de $C1$.
# 7.4.4
La duración de las rosas conservadas en agua en un jarrón es una variable aleatoria que se puede aproximar por una distribución normal con una desviación típica de 10 horas. Se toma una muestra aleatoria simple de 10 rosas y se obtienen las siguientes duraciones (en horas):
$$57,\quad49,\quad70,\quad40,\quad45,\quad44,\quad49,\quad32,\quad55,\quad45$$
Hallar un intervalo de confianza al 95 % para la duración media de las rosas.
~ Lo que dura una rosa | intervalos
> Con solo diez rosas el intervalo es ancho: más de 12 horas de un extremo al otro.
- $\overline x=\frac{486}{10}=48.6$. $E=1.96*\frac{10}{\sqrt{10}}\approx6.20$.
= $(42.40;\,54.80)$ horas
! Dividir la desviación entre 10 en lugar de entre $\sqrt{10}$.
# 7.5.1
Se considera el sistema lineal de ecuaciones, dependiente del parámetro real $a$:
$$\begin{cases}x+ay+z=1\\2y+az=2\\x+y+z=1\end{cases}$$
a) Discutir el sistema para los distintos valores de $a$.
b) Resolver el sistema para $a=3$ y $a=1$.
~ Dos ecuaciones casi iguales | discusion sistemas
> La primera y la tercera solo se diferencian en la $y$: al restarlas queda $(a-1)y=0$.
## a)
- $|A|=a^2-a=a(a-1)$.
- Si $a=0$: la resta da $y=0$, y la segunda, $2y=2$.
- Si $a=1$: la primera y la tercera coinciden.
= Determinado si $a\neq0$ y $a\neq1$; incompatible si $a=0$; indeterminado si $a=1$.
## b)
- $a=3$: $y=0$, $z=\frac23$ y $x=1-z$.
- $a=1$: $z=2-2y$ y $x=1-y-z=y-1$.
= Si $a=3$: $x=\frac13$, $y=0$, $z=\frac23$. Si $a=1$: $x=\lambda-1$, $y=\lambda$, $z=2-2\lambda$
! Escribir $y=0$ también en el caso $a=1$.
# 7.5.2
Dada la función real de variable real definida por
$$f(x)=\frac{x^2-x}{x^2-3x+2}$$
a) Especificar el dominio de definición.
b) Estudiar su continuidad.
c) Calcular sus asíntotas si las hubiera.
~ Un hueco y una asíntota | continuidad limites
> Al factorizar, $x-1$ está arriba y abajo: en 1 solo falta un punto; en 2 la función se va a infinito.
## a)
- $x^2-3x+2=(x-1)(x-2)$.
= $\mathbb{R}-\{1,2\}$
## b)
- Fuera de esos puntos, $f(x)=\frac x{x-2}$. $\lim_{x->1}f(x)=-1$. En 2 los límites laterales son $-\infty$ y $+\infty$.
= Continua en su dominio; en $x=1$, discontinuidad evitable; en $x=2$, de salto infinito.
## c)
- $\lim_{x->\pm\infty}\frac x{x-2}=1$.
= Vertical $x=2$ y horizontal $y=1$.
! Poner asíntota en $x=1$: el límite ahí es un número.
%f 2 | x/(x-2) ; -60 ; 0.998 & x/(x-2) ; 1.002 ; 60 | 1 | -6 10 -7 9
# 7.5.3
En el departamento de lácteos de un supermercado se encuentran mezclados y a la venta 100 yogures de la marca $A$, 60 de la marca $B$ y 40 de la marca $C$. La probabilidad de que un yogur esté caducado es 0,01 para la marca $A$; 0,02 para la marca $B$ y 0,03 para la marca $C$. Un comprador elige un yogur al azar.
a) Calcular la probabilidad de que el yogur esté caducado.
b) Sabiendo que el yogur elegido está caducado, ¿cuál es la probabilidad de que sea de la marca $B$?
~ Yogures caducados | bayes condicionada
> Son 200 yogures: la marca $A$ es la mitad, $B$ el 30 % y $C$ el 20 %.
## a)
- $0.5*0.01+0.3*0.02+0.2*0.03=0.005+0.006+0.006$.
= $0.017$
## b)
- $\frac{0.006}{0.017}$.
= $\frac6{17}\approx0.3529$
! Hacer la media de 0,01, 0,02 y 0,03: no hay los mismos yogures de cada marca.
# 7.5.4
Se supone que la recaudación diaria de los comercios de un barrio determinado es una variable aleatoria que se puede aproximar por una distribución normal de desviación típica 328 euros. Se ha extraído una muestra de 100 comercios de dicho barrio, obteniéndose que la recaudación diaria media asciende a 1248 euros. Calcular:
a) El intervalo de confianza para la recaudación diaria media con un nivel de confianza del 99 %.
b) El tamaño muestral mínimo necesario para conseguir, con un nivel de confianza del 95 %, un error en la estimación de la recaudación diaria menor de 127 euros.
~ La caja de los comercios | intervalos tamano
> El 99 % pide $z=2.575$; el 95 %, 1,96. Cada apartado, con el suyo.
## a)
- $E=2.575*\frac{328}{10}=84.46$.
= $(1163.54;\,1332.46)$ €
## b)
- $1.96*\frac{328}{\sqrt n}<127$: $\sqrt n>5.062$ y $n>25.62$.
= 26 comercios
! Usar $z=1.96$ para el 99 %.
# 7.6.1
Una aerolínea quiere optimizar el número de filas de clase preferente y de clase turista en un avión. La longitud útil del avión para instalar las filas de asientos es de 104 m, necesitándose 2 m para instalar una fila de clase preferente y 1,5 m para las de clase turista. La aerolínea precisa instalar al menos 3 filas de clase preferente y que las filas de clase turista sean como mínimo el triple que las de preferente. Los beneficios por fila de clase turista son de 152 euros y de 206 euros para la clase preferente.
¿Cuántas filas de clase preferente y cuántas de clase turista se deben instalar para obtener el beneficio máximo?
~ Filas en un avión | pl planteamiento
> Dos vértices dan casi el mismo beneficio: hay que calcular los dos y no fiarse del dibujo.
- $x$, $y$: filas de preferente y de turista. $2x+1.5y<=104$, $x>=3$, $y>=3x$. Beneficio: $206x+152y$.
- Recinto de vértices $(3,9)$, $(16,48)$ y $(3,65.33)$.
- El beneficio es, en ese orden, 1986, 10592 y 10548,67.
= 16 filas de preferente y 48 de turista, con un beneficio de 10592 €.
! Escribir $x>=3y$: el triple son las de turista.
%op 16,48 206*x+152*y
# 7.6.2
La gráfica de la función $f(x)=ax^3+bx^2+c$ satisface las siguientes propiedades:
* Pasa por el punto $(0,0)$.
* Tiene un máximo local en el punto $(1,2)$.
Se pide:
a) Obtener el valor de los coeficientes $a$, $b$ y $c$.
b) Hallar el área de la región acotada del plano limitada por la gráfica de la función $g(x)=-x^3+3x$, el eje $OX$ y la recta $x=1$.
~ Tres condiciones, tres letras | derivadas areas
> Un máximo en $(1,2)$ dice dos cosas: $f(1)=2$ y $f'(1)=0$.
## a)
- $f(0)=c=0$. $a+b=2$ y $3a+2b=0$: $a=-4$ y $b=6$. $f''(1)=6a+2b=-12<0$.
= $a=-4$, $b=6$, $c=0$
## b)
- $g$ corta al eje en 0 y es positiva entre 0 y 1: $\int_0^1(3x-x^3)\,dx=\frac32-\frac14$.
- Se toma la región que empieza en el origen; al otro lado de la recta, de 1 a $\sqrt3$, queda otra de área 1.
= $\frac54=1.25$ u²
! Usar $f$ en b): la función cambia de nombre y de fórmula.
%f 0 | -4*x^3+6*x^2 | | -.9 1.9 -2.4 4
%f 1 | 3*x-x^3 | | -2.3 2.3 -2.7 3
%area 1 0 1 5/4
# 7.6.3
Sean $A$ y $B$ dos sucesos aleatorios tal que:
$$P(A)=\frac34,\quad P(B)=\frac12,\quad P(\overline A\cap\overline B)=\frac1{20}$$
Calcular:
$$P(A\cup B),\quad P(A\cap B),\quad P(\overline A|B),\quad P(\overline B|A)$$
~ De «ninguno» a todo lo demás | sucesos condicionada
> El dato $\frac1{20}$ es la probabilidad de que no ocurra ninguno: de ahí sale la unión, y de la unión, lo demás.
- $P(A\cup B)=1-\frac1{20}=\frac{19}{20}$ y $P(A\cap B)=\frac34+\frac12-\frac{19}{20}=\frac3{10}$.
- Solo $B$: $\frac12-\frac3{10}=\frac15$, y $P(\overline A|B)=\frac{1/5}{1/2}=\frac25$.
- Solo $A$: $\frac34-\frac3{10}=\frac9{20}$, y $P(\overline B|A)=\frac{9/20}{3/4}=\frac35$.
= $\frac{19}{20}$, $\frac3{10}$, $\frac25$ y $\frac35$
! Tomar $P(\overline A\cap\overline B)$ como $1-P(A\cap B)$.
# 7.6.4
El tiempo invertido en cenar por cada cliente de una cadena de restaurantes es una variable aleatoria que se puede aproximar por una distribución normal con desviación típica de 32 minutos. Se quiere estimar la media de dicho tiempo con un error no superior a 10 minutos, y con un nivel de confianza del 95 %.
Determinar el tamaño mínimo muestral necesario para poder llevar a cabo dicha estimación.
~ Cuánto se tarda en cenar | tamano
> Se despeja $\sqrt n$, se eleva al cuadrado y se redondea hacia arriba.
- $1.96*\frac{32}{\sqrt n}<=10$: $\sqrt n>=6.272$ y $n>=39.34$.
= 40 clientes
! Redondear a 39: el error pasaría de 10 minutos.
`);
