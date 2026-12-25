PAU('mat', String.raw`
# 1.18.8
Se dispone de tres aleaciones $A$, $B$ y $C$ que contienen, entre otros metales, oro y plata en las proporciones indicadas en la tabla adjunta.
[tabla ; Oro (%) ; Plata (%) | A ; 100 ; 0 | B ; 75 ; 15 | C ; 60 ; 22]
Se quiere obtener un lingote de 25 gramos, con una proporción del 72 % de oro y una proporción del 16 % de plata, tomando $x$ gramos de $A$, $y$ gramos de $B$ y $z$ gramos de $C$. Determínense las cantidades $x$, $y$, $z$.
~ Un lingote con tres aleaciones | planteamiento sistemas
> Los porcentajes se pasan a gramos: 18 g de oro y 4 g de plata en un lingote de 25 g.
- Peso: $x+y+z=25$. Oro: $x+0.75y+0.6z=18$. Plata: $0.15y+0.22z=4$.
- Primera menos segunda: $0.25y+0.4z=7$, así que $y=28-1.6z$.
- En la de la plata: $4.2-0.24z+0.22z=4$, $0.02z=0.2$ y $z=10$. Después, $y=12$ y $x=25-22$.
= $x=3$ g, $y=12$ g y $z=10$ g
! Igualar los gramos de oro a 72 en vez de al 72 % de 25.
# 2.18.7
Dadas las rectas $r_1\equiv\begin{cases}6x-y-z=1\\2x-y+z=1\end{cases}$ y $r_2\equiv\begin{cases}3x-5y-2z=3\\3x+y+4z=3\end{cases}$, se pide:
a) (1 punto) Estudiar la posición relativa de $r_1$ y $r_2$.
b) (1 punto) Calcular la distancia entre las dos rectas.
c) (1 punto) Hallar la ecuación del plano que contiene a $r_1$ y al punto $P(1,2,3)$.
~ Rectas que se cruzan, distancia y plano | posiciones distancias planos
> Antes de operar en c), se prueba $P$ en los dos planos que definen $r_1$: si está en uno, ese es el plano.
## a)
- $r_1$: punto $A(0,-1,0)$ y dirección $(1,4,2)$. $r_2$: punto $B(1,0,0)$ y dirección $(1,1,-1)$.
- $\vec{AB}=(1,1,0)$ y $\D{1 4 2;1 1 -1;1 1 0}=-3\neq0$.
= Se cruzan.
## b)
- $(1,4,2)\times(1,1,-1)=(-6,3,-3)$, de módulo $3\sqrt6$.
- $\frac{|-3|}{3\sqrt6}$.
= $\frac{\sqrt6}6\approx0.41$
## c)
- $P$ cumple $6x-y-z=6-2-3=1$, que es la primera ecuación de $r_1$.
= $6x-y-z=1$
! Dividir entre 6 el producto mixto, como en un tetraedro: la distancia es volumen del paralelepípedo entre área de la base.
# 3.18.9
Dada la función $f(x)=\begin{cases}xe^{2x}&\text{si }x<0\\\dfrac{\ln(x+1)}{x+1}&\text{si }x>=0\end{cases}$, donde $\ln$ significa logaritmo neperiano, se pide:
a) (1 punto) Estudiar la continuidad y derivabilidad de $f(x)$ en $x=0$.
b) (1 punto) Calcular $\displaystyle\lim_{x->-\infty}f(x)$ y $\displaystyle\lim_{x->\infty}f(x)$.
c) (1 punto) Calcular $\displaystyle\int_{-1}^0f(x)\,dx$.
~ Dos trozos que encajan sin pico | continuidad derivabilidad limites tecnicas-integracion
> Los límites en el infinito son exponencial contra polinomio y polinomio contra logaritmo: gana siempre el que crece más deprisa.
## a)
- Por la izquierda, $0*e^0=0$. Por la derecha, $\frac{\ln1}1=0=f(0)$.
- Derivadas: $(1+2x)e^{2x}->1$ y $\frac{1-\ln(x+1)}{(x+1)^2}->1$.
= Es continua y derivable en $x=0$, con $f'(0)=1$.
## b)
- $\lim_{x->-\infty}\frac x{e^{-2x}}$: L'Hôpital, $\frac1{-2e^{-2x}}->0$.
- $\lim_{x->\infty}\frac{\ln(x+1)}{x+1}$: L'Hôpital, $\frac1{x+1}->0$.
= Los dos valen 0.
## c)
- Por partes, con $u=x$: $\int xe^{2x}\,dx=\frac x2e^{2x}-\frac14e^{2x}=\frac{2x-1}4e^{2x}$.
- Entre $-1$ y 0: $-\frac14+\frac34e^{-2}$.
= $\frac3{4e^2}-\frac14\approx-0.148$
! Cambiar el signo de c): piden la integral, no el área.
%f 0 | x*exp(2*x) ; -30 ; 0 & ln(x+1)/(x+1) ; 0 ; 60 | | -3 6 -.4 .6
# 4.1.4
Dados dos sucesos, $A$ y $B$, de un experimento aleatorio, con probabilidades tales que $P(A)=\frac49$, $P(B)=\frac12$ y $P(A\cup B)=\frac23$, se pide:
a) (1 punto) Comprobar si los sucesos $A$ y $B$ son independientes o no.
b) (1 punto) Calcular $P(\overline A|B)$, donde $\overline A$ denota el suceso complementario de $A$.
~ Independencia y condicionada con fracciones | sucesos condicionada
> Con denominador común 18 todo se compara de un vistazo.
## a)
- $P(A\cap B)=\frac49+\frac12-\frac23=\frac{8+9-12}{18}=\frac5{18}$.
- $P(A)*P(B)=\frac29=\frac4{18}$.
= No son independientes.
## b)
- $P(\overline A|B)=1-\frac{5/18}{1/2}=1-\frac59$.
= $\frac49$
! Ver que sale $\frac49$, igual que $P(A)$, y pensar que hay un error: es casualidad.
# 1.18.9
Dada la matriz $A=\M{2 0 0;0 0 1;0 1 0}$ y la matriz identidad $I=\M{1 0 0;0 1 0;0 0 1}$, se pide:
a) (0,5 puntos) Calcular la matriz $B=(A-I)(2I+2A)$.
b) (1,5 puntos) Determinar el rango de las matrices $A-I$, $A^2-I$ y $A^3-I$.
c) (1 punto) Calcular la matriz inversa de $A^6$, en caso de que exista.
~ Potencias de una matriz casi diagonal | potencias rango inversa
> El bloque $\M{0 1;1 0}$ intercambia dos filas: hecho dos veces, todo vuelve a su sitio.
## a)
- $A^2=\M{4 0 0;0 1 0;0 0 1}$. Como $A$ e $I$ conmutan, $B=2(A-I)(A+I)=2(A^2-I)$.
= $B=\M{6 0 0;0 0 0;0 0 0}$
## b)
- $A-I=\M{1 0 0;0 -1 1;0 1 -1}$: las dos últimas filas son opuestas.
- $A^2-I=\M{3 0 0;0 0 0;0 0 0}$.
- $A^3=A^2A=\M{8 0 0;0 0 1;0 1 0}$ y $A^3-I=\M{7 0 0;0 -1 1;0 1 -1}$.
= Rangos 2, 1 y 2.
## c)
- $A^6=(A^2)^3=\M{64 0 0;0 1 0;0 0 1}$, de determinante 64.
= $(A^6)^{-1}=\M{1/64 0 0;0 1 0;0 0 1}$
! Elevar a 6 cada elemento de $A$: los unos de fuera de la diagonal no se quedan donde están.
# 2.18.8
Sea $r$ la recta que pasa por los puntos $P_1(3,2,0)$ y $P_2(7,0,2)$. Se pide:
a) (1 punto) Hallar la distancia del punto $Q(3,5,-3)$ a la recta $r$.
b) (1 punto) Hallar el punto de corte de la recta $r$ con el plano perpendicular a $r$ que pasa por el punto $Q$.
~ Distancia de un punto a una recta | distancias planos rectas
> El punto de b) es el pie de la perpendicular: si se halla primero, a) es la distancia entre dos puntos.
## a)
- $\vec{P_1P_2}=(4,-2,2)$, paralelo a $(2,-1,1)$. $\vec{P_1Q}=(0,3,-3)$.
- $(0,3,-3)\times(2,-1,1)=(0,-6,-6)$: $\frac{6\sqrt2}{\sqrt6}$.
= $2\sqrt3\approx3.46$
## b)
- Plano: $2x-y+z=6-5-3=-2$. Recta: $(3+2t,\,2-t,\,t)$.
- $6+4t-2+t+t=-2$ da $t=-1$.
= $(1,3,-1)$
! Usar $P_1P_2$ sin dividir después entre su módulo.
# 2.18.9
Se considera el triángulo cuyos vértices son los puntos $A(1,3,-1)$, $B(3,1,0)$ y $C(2,5,1)$, y se pide:
a) (1 punto) Determinar razonadamente si el triángulo es equilátero, isósceles o escaleno.
b) (1 punto) Obtener las medidas de sus tres ángulos.
~ Un triángulo en el espacio | vectores productos angulos
> Los tres lados ya dicen casi todo: si $3^2+3^2=(\sqrt{18})^2$, hay un ángulo recto.
## a)
- $\vec{AB}=(2,-2,1)$, $\vec{AC}=(1,2,2)$ y $\vec{BC}=(-1,4,1)$, de longitudes 3, 3 y $\sqrt{18}=3\sqrt2$.
= Isósceles
## b)
- $\vec{AB}*\vec{AC}=2-4+2=0$: el ángulo en $A$ es recto.
- Los otros dos son iguales y suman $90^\circ$.
= $90^\circ$ en $A$ y $45^\circ$ en $B$ y en $C$
! Calcular el ángulo en $B$ con $\vec{AB}$ y $\vec{BC}$: los dos vectores tienen que salir de $B$.
# 3.18.10
Se considera la función $f(x)=\dfrac{e^{-x}}{x^2+1}$ y se pide:
a) (1 punto) Obtener la ecuación de la recta tangente a la curva $y=f(x)$ en el punto de abscisa $x=0$.
b) (1 punto) Estudiar la existencia de asíntotas horizontales y verticales de la función $f$ y, en su caso, determinarlas.
c) (1 punto) Hallar los intervalos de crecimiento y decrecimiento de la función y sus extremos relativos en el caso de que existan.
~ Una función que solo baja | derivadas limites monotonia
> El numerador de la derivada es un cuadrado perfecto: se anula en un punto, pero no cambia de signo.
## a)
- $f'(x)=\frac{-e^{-x}(x^2+1)-2xe^{-x}}{(x^2+1)^2}=-\frac{e^{-x}(x+1)^2}{(x^2+1)^2}$. $f(0)=1$ y $f'(0)=-1$.
= $y=-x+1$
## b)
- $x^2+1$ no se anula. Hacia $+\infty$, $\frac1{e^x(x^2+1)}->0$. Hacia $-\infty$, L'Hôpital dos veces da $\frac{e^{-x}}2->+\infty$.
= Horizontal $y=0$, solo hacia $+\infty$; no hay verticales.
## c)
- $f'(x)<0$ salvo en $x=-1$, donde vale 0 sin cambiar de signo.
= Decrece en todo $\mathbb{R}$ y no tiene extremos relativos.
! Dar un extremo en $x=-1$ solo porque $f'(-1)=0$.
%f 0 | exp(-x)/(x^2+1) | 1-x | -3 4 -1.5 3.5
%f 1 | exp(-x)/(x^2+1) | | -3 5 -.6 3
# 1.18.10
Dado el sistema de ecuaciones $\begin{cases}x+y=1\\ty+z=0\\x+(1+t)y+tz=t+1\end{cases}$, se pide:
a) (2 puntos) Discutirlo en función del parámetro $t$.
b) (0,5 puntos) Resolverlo para $t=0$.
c) (0,5 puntos) Resolverlo para $t=-1$.
~ Discusión con parámetro | discusion sistemas
> La primera más la segunda es $x+(1+t)y+z=1$: se parece mucho a la tercera.
## a)
- $|A|=\D{1 1 0;0 t 1;1 1+t t}=t^2-t=t(t-1)$.
- Si $t=0$: la tercera ecuación es $x+y=1$, igual que la primera.
- Si $t=1$: la primera más la segunda da $x+2y+z=1$ y la tercera dice $x+2y+z=2$.
= Determinado si $t\neq0$ y $t\neq1$; indeterminado si $t=0$; incompatible si $t=1$.
## b)
- $z=0$ y $x+y=1$.
= $x=1-\lambda$, $y=\lambda$, $z=0$
## c)
- $x+y=1$, $z=y$ y $x-z=0$: las tres incógnitas son iguales.
= $x=y=z=\frac12$
! Olvidar que el término $t+1$ de la tercera ecuación también cambia.
# 2.18.10
Dados los planos
$$\pi_1\equiv2x+y-z=1\quad\text{y}\quad\pi_2\equiv x+2y+z=3,$$
se pide:
a) (1 punto) Calcular el plano o planos formados por los puntos que equidistan de $\pi_1$ y $\pi_2$.
b) (1 punto) Calcular la recta paralela a $\pi_1$, paralela a $\pi_2$ y que pasa por el punto $A(1,1,1)$.
~ Planos bisectores y una recta paralela a dos planos | distancias planos rectas
> Al igualar dos distancias con valor absoluto salen dos planos: los que parten por la mitad los ángulos.
## a)
- Los dos normales tienen módulo $\sqrt6$: $|2x+y-z-1|=|x+2y+z-3|$.
- Con el mismo signo, $x-y-2z+2=0$. Con signo contrario, $3x+3y-4=0$.
= $x-y-2z+2=0$ y $3x+3y-4=0$
## b)
- La dirección es perpendicular a los dos normales: $(2,1,-1)\times(1,2,1)=(3,-3,3)$, paralelo a $(1,-1,1)$.
= $(x,y,z)=(1+\lambda,\,1-\lambda,\,1+\lambda)$
! Dar solo uno de los dos planos.
# 3.18.11
Dada la función $f(x)=\begin{cases}\dfrac{\sin(2x)}x&\text{si }x<0\\xe^x+2&\text{si }x>=0\end{cases}$, se pide:
a) (1 punto) Estudiar la continuidad de $f$ en todo $\mathbb{R}$.
b) (1 punto) Obtener la recta tangente a la curva $y=f(x)$ en el punto de abscisa $x=-\pi$.
c) (1 punto) Calcular la integral $\displaystyle\int_1^2f(x)\,dx$.
~ Seno partido por equis y una exponencial | continuidad derivadas tecnicas-integracion
> $-\pi$ está en el primer trozo y el intervalo de la integral, en el segundo.
## a)
- Cada trozo es continuo en su zona: el denominador solo se anula en 0, que no está en el primero.
- En 0: $\lim\frac{\sin2x}x=\lim\frac{2\cos2x}1=2$ y $f(0)=2$.
= Es continua en todo $\mathbb{R}$.
## b)
- $f'(x)=\frac{2x\cos2x-\sin2x}{x^2}$. $f(-\pi)=0$ y $f'(-\pi)=\frac{-2\pi}{\pi^2}=-\frac2\pi$.
= $y=-\frac2\pi(x+\pi)$, es decir, $y=-\frac2\pi x-2$
## c)
- Por partes, $\int xe^x\,dx=(x-1)e^x$. $\left[(x-1)e^x+2x\right]_1^2=e^2+4-2$.
= $e^2+2\approx9.39$
! Decir que $\frac{\sin2x}x$ tiende a 1: ese límite es el de $\frac{\sin x}x$.
%f 1 | sin(2*x)/x ; -60 ; -.00001 & x*exp(x)+2 ; 0 ; 9 | -2*x/pi-2 | -6.5 1 -1.6 4.2
# 4.1.5
Una empresa fabrica móviles de tres marcas distintas: $A$, $N$ y $M$. El 20 % de los móviles fabricados son de la marca $A$ y el 40 % de la marca $N$. Se decide instalar un software oculto que permita espiar a los usuarios de estos móviles. El software espía se instala en el 15 % de los móviles de la marca $A$, en un 10 % de la marca $N$ y en un 12 % de los móviles de la marca $M$. Se pide:
a) (1 punto) Determinar la probabilidad de que una persona que compra uno de estos móviles tenga instalado el software espía.
b) (1 punto) Si el móvil de una persona tiene instalado el software espía, calcular la probabilidad de que sea de la marca $A$.
~ Móviles con software espía | bayes condicionada
> La marca $M$ no trae su porcentaje: es lo que falta hasta 100, un 40 %.
## a)
- $0.2*0.15+0.4*0.10+0.4*0.12=0.030+0.040+0.048$.
= $0.118$
## b)
- $\frac{0.030}{0.118}$.
= $\approx0.2542$
! Responder $0.15$: es la probabilidad de tener el programa si el móvil es de la marca $A$.
# 1.18.11
Dada la matriz $A=\M{1 -1 7 a;1 0 5 2a;0 2 -4 2a}$, se considera la matriz $B$ formada por las tres últimas columnas de $A$ y se pide:
a) (1 punto) Estudiar para qué valores del parámetro real $a$ la matriz $B$ es invertible.
b) (1 punto) Obtener el rango de $A$ en función de los valores del parámetro real $a$.
c) (1 punto) Resolver el sistema $B\M{x;y;z}=\M{1;1;0}$, en el caso $a=0$.
~ Un parámetro que no cambia nada | rango determinantes sistemas
> Que el determinante salga 0 para cualquier $a$ no es un error: las columnas dependen unas de otras.
## a)
- $|B|=\D{-1 7 a;0 5 2a;2 -4 2a}=-18a+28a-10a=0$.
= Para ninguno: $B$ nunca es invertible.
## b)
- $C_3=5C_1-2C_2$ y $C_4=2aC_1+aC_2$. Las dos primeras columnas son independientes.
= Rango 2 para cualquier $a$.
## c)
- $-x+7y=1$, $5y=1$ y $2x-4y=0$. $y=\frac15$ y $x=2y=\frac25$, que cumplen la primera. $z$ no aparece.
= $x=\frac25$, $y=\frac15$, $z=\lambda$
! Dar $z=0$: la tercera columna de $B$ es nula, así que $z$ puede valer cualquier cosa.
# 2.18.11
Dados los puntos $P_1(1,1,3)$, $P_2(0,0,3)$, $P_3(4,-3,1)$ y $O(0,0,0)$. Se pide:
a) (1 punto) Hallar el plano $\pi$ que contiene los puntos $P_1$, $P_2$, $P_3$.
b) (1 punto) Hallar el punto simétrico de $O$ respecto del plano $\pi'\equiv x+y-z+3=0$.
c) (1 punto) Hallar el volumen del tetraedro con vértices $O$, $P_1$, $P_2$, $P_3$.
~ Plano, simétrico y tetraedro | planos proyecciones areas-volumenes
> Como un vértice es el origen, el volumen sale con las coordenadas de los otros tres puntos, sin restar.
## a)
- $\vec{P_2P_1}=(1,1,0)$ y $\vec{P_2P_3}=(4,-3,-2)$. Producto vectorial: $(-2,2,-7)$.
= $2x-2y+7z-21=0$
## b)
- Perpendicular desde $O$: $(t,t,-t)$. $3t+3=0$ da $t=-1$; el simétrico está con $t=-2$.
= $(-2,-2,2)$
## c)
- $\frac16\left|\D{1 1 3;0 0 3;4 -3 1}\right|=\frac{21}6$.
= $\frac72$ u³
! Dar $(-1,-1,1)$ en b): es la proyección.
# 3.18.12
Se dispone de una plancha de cartón cuadrada cuyo lado mide 1,2 metros. Determínense las dimensiones de la caja (sin tapa) de volumen máximo que se puede construir, recortando un cuadrado igual a cada esquina de la plancha y doblando adecuadamente para unir las aristas resultantes de los cortes.
[forma 0 6 0 6 | 0,0 6,0 6,6 0,6 0,0 / 1.2,0 1.2,1.2 0,1.2 / 4.8,0 4.8,1.2 6,1.2 / 0,4.8 1.2,4.8 1.2,6 / 4.8,6 4.8,4.8 6,4.8 | | Un cuadrado con un cuadrado pequeño marcado en cada una de sus cuatro esquinas]
~ La caja de volumen máximo | optimizacion
> El lado del cuadrado que se recorta es, al doblar, la altura de la caja.
- $x$: lado de cada recorte. La base mide $1.2-2x$ y $0<x<0.6$. $V(x)=x(1.2-2x)^2$.
- $V'(x)=(1.2-2x)^2-4x(1.2-2x)=(1.2-2x)(1.2-6x)$, que se anula en $x=0.2$ y en $x=0.6$.
- $V'$ es positiva antes de 0,2 y negativa después: es el máximo. $x=0.6$ no deja base.
= Base de 0,8 m × 0,8 m y altura de 0,2 m, con un volumen de 0,128 m³.
! Quitar solo una $x$ a cada lado: hay dos esquinas en cada uno.
%f 0 | x*(1.2-2*x)^2 ; 0 ; .6 | | -.08 .7 -.02 .16
# 3.18.13
Dada la función $f(x)=\dfrac{1-x^2}{x^2+1}$, calcúlese el área comprendida entre la curva $y=f(x)$ y la recta $y=1-x$.
~ Área entre una curva y una recta | areas tecnicas-integracion
> $1-x$ es factor común de los dos lados: no hay que desarrollar la ecuación.
- Cortes: $\frac{(1-x)(1+x)}{x^2+1}=1-x$ da $x=1$ o $1+x=x^2+1$, es decir, $x=0$ y $x=1$.
- $f(x)=-1+\frac2{x^2+1}$. En $x=\frac12$, $f=0.6$ y la recta, $0.5$: la curva va por encima.
- $\int_0^1\left(-2+x+\frac2{x^2+1}\right)dx=\left[-2x+\frac{x^2}2+2\arctan x\right]_0^1=-\frac32+\frac\pi2$.
= $\frac{\pi-3}2\approx0.071$ u²
! Integrar $\frac1{x^2+1}$ como un logaritmo.
%f 0 | (1-x^2)/(x^2+1) | 1-x | -.6 1.6 -.5 1.5
# 1.18.1
Dadas las matrices
$$A=\M{1 -1 1;1 0 -1;-1 2 2},\quad B=\M{1 2 m;2 4 1;m 2 -1},\quad C=\M{1 1 -1;-1 2 1;1 -2 0}$$
se pide:
a) (1,5 puntos) Determinar el rango de $B$ en función de los valores de $m$.
b) (1,5 puntos) Calcular la matriz inversa de $A$ y comprobar que verifica $A^{-1}=\frac15(A^2+3C)$.
~ Rango con parámetro y una inversa comprobada | rango inversa matrices
> El 5 de la fórmula no es casual: es el determinante de $A$.
## a)
- $|B|=-4m^2+6m-2=-2(2m-1)(m-1)$.
- Si $m=1$, $\D{2 1;4 1}\neq0$. Si $m=\frac12$, $\D{2 1;2 -1}\neq0$. En los dos casos hay un menor de orden 2.
= Rango 3 si $m\neq1$ y $m\neq\frac12$; rango 2 si $m=1$ o $m=\frac12$.
## b)
- $|A|=2+1+2=5$. La traspuesta de los adjuntos, entre 5: $A^{-1}=\frac15\M{2 4 1;-1 3 2;2 -1 1}$.
- $A^2=\M{-1 1 4;2 -3 -1;-1 5 1}$ y $A^2+3C=\M{2 4 1;-1 3 2;2 -1 1}$.
= Las dos matrices coinciden.
! Elevar al cuadrado cada elemento para hacer $A^2$.
# 2.18.1
Dadas las rectas $r\equiv\dfrac{x-2}5=\dfrac{y-3}1=\dfrac{z+1}2$ y $s\equiv\begin{cases}x=1+\lambda\\y=3-\lambda\\z=2\end{cases}$, se pide:
a) (1,5 puntos) Comprobar que se cruzan y calcular la distancia entre ellas.
b) (1 punto) Hallar la ecuación del plano que contiene a $r$ y es paralelo a $s$.
c) (0,5 puntos) Hallar el ángulo que forma la recta $r$ con el plano $y=0$.
~ Rectas que se cruzan | posiciones distancias angulos planos
> Un solo producto vectorial da el producto mixto, la distancia y el plano de b).
## a)
- $R(2,3,-1)$, $S(1,3,2)$ y $\vec{RS}=(-1,0,3)$. $(5,1,2)\times(1,-1,0)=(2,2,-6)$.
- $\vec{RS}*(2,2,-6)=-20\neq0$: se cruzan. $\frac{20}{\sqrt{44}}$.
= Distancia $\frac{10}{\sqrt{11}}\approx3.02$
## b)
- Normal $(1,1,-3)$ y pasa por $R$: $2+3+3=8$.
= $x+y-3z=8$
## c)
- $\sin\alpha=\frac{|(5,1,2)*(0,1,0)|}{\sqrt{30}*1}=\frac1{\sqrt{30}}$.
= $\alpha\approx10.52^\circ$
! Usar el coseno en c): con el normal del plano sale el ángulo complementario.
# 3.18.1
Los estudiantes de un centro docente han organizado una rifa benéfica, con la que pretenden recaudar fondos para una ONG. Han decidido sortear un ordenador portátil, que les cuesta 600 euros. Quieren fijar el precio de la papeleta, de modo que la recaudación sea máxima. Saben que si el precio de cada una es 2 euros, venderían 5000 papeletas, pero que, por cada euro de incremento en dicho precio, venderán 500 papeletas menos. ¿A qué precio deben vender la papeleta?
Si el único gasto que tienen es la compra del ordenador, ¿cuánto dinero podrán donar a la ONG?
~ El precio de una rifa | optimizacion
> Recaudación = precio por papeletas vendidas. La variable cómoda es cuántos euros se sube el precio.
- $x$: euros de subida. Precio $2+x$ y papeletas $5000-500x$.
- $R(x)=(2+x)(5000-500x)=10000+4000x-500x^2$.
- $R'(x)=4000-1000x=0$ da $x=4$, y $R''(x)=-1000<0$: es un máximo.
- Se venden 3000 papeletas a 6 €: 18000 €. Menos los 600 del ordenador.
= A 6 € la papeleta; podrán donar 17400 €.
! Responder que el precio es 4 €: eso es lo que sube.
%f 0 | 10000+4000*x-500*x^2 ; 0 ; 10 | | -1 11 -2500 21000
# 3.18.2
Calcular el área comprendida entre la curva $y=(x-1)e^x$ y la recta $y=x-1$.
~ Área entre una exponencial y una recta | areas tecnicas-integracion
> $(x-1)e^x=x-1$ se resuelve sacando $x-1$ factor común, nunca dividiendo por él.
- $(x-1)(e^x-1)=0$: $x=1$ y $x=0$.
- Entre 0 y 1, $x-1$ es negativo y $e^x>1$: la curva va por debajo de la recta.
- $\int_0^1\left(x-1-(x-1)e^x\right)dx=\left[\frac{x^2}2-x-(x-2)e^x\right]_0^1=-\frac12+e-2$.
= $e-\frac52\approx0.218$ u²
! Dividir entre $x-1$ y perder el corte en $x=1$.
%f 0 | (x-1)*exp(x) | x-1 | -1.4 1.7 -1.8 1
# 4.1.1
En una población de cierta especie de cérvidos, el 43 % de los adultos son machos y el 57 % hembras. Se sabe que el 11 % de los machos adultos y el 4 % de las hembras adultas sufre alguna afección ocular. Se supone que se captura al azar un ejemplar adulto y se pide:
a) (1 punto) Determinar la probabilidad de que tenga alguna afección ocular.
b) (1 punto) Si el ejemplar capturado padeciere una afección ocular ¿cuál sería la probabilidad de que fuera un macho?
~ Cérvidos con afección ocular | bayes condicionada
> Hay menos machos, pero enferman casi el triple: entre los enfermos serán mayoría.
## a)
- $0.43*0.11+0.57*0.04=0.0473+0.0228$.
= $0.0701$
## b)
- $\frac{0.0473}{0.0701}$.
= $\approx0.6748$
! Escribir 4 % como 0,4.
# 1.18.2
A un florista le han encargado preparar 5 ramos iguales para cinco eventos. El precio total acordado es de 610 euros. Ha decidido emplear rosas, tulipanes y lilas. Cada ramo llevará un total de 24 flores y el número de rosas empleado doblará al número total de flores de otras especies. ¿Cuál es el número de flores de cada tipo que usará en cada ramo sabiendo que cada rosa cuesta 6 euros, cada tulipán cuesta 4 y cada lila 3?
~ Cinco ramos iguales | planteamiento sistemas
> Se trabaja con un solo ramo: $\frac{610}5=122$ euros.
- $x$, $y$, $z$: rosas, tulipanes y lilas de un ramo. $x+y+z=24$, $x=2(y+z)$ y $6x+4y+3z=122$.
- $x=2(24-x)$ da $x=16$, así que $y+z=8$.
- $4y+3z=122-96=26$. Con $z=8-y$: $y+24=26$.
= 16 rosas, 2 tulipanes y 6 lilas en cada ramo.
! Escribir $2x=y+z$: las rosas son las que doblan a las demás.
# 2.18.2
Dados los puntos $A(2,1,1)$, $B(0,0,-3)$ y $P(1,1,1)$, se pide:
a) (1 punto) Hallar la ecuación del plano que contiene a los tres puntos.
b) (1 punto) Hallar el área del triángulo formado por $A$, $B$ y $P$.
c) (1 punto) Hallar la distancia del punto $P$ a la recta que pasa por $A$ y $B$.
~ Plano, área y distancia con tres puntos | planos areas-volumenes distancias
> La distancia de c) es la altura del triángulo sobre $AB$: doble del área entre la base.
## a)
- $\vec{PA}=(1,0,0)$ y $\vec{PB}=(-1,-1,-4)$. $\vec{PA}\times\vec{PB}=(0,4,-1)$.
= $4y-z-3=0$
## b)
- $\frac12|(0,4,-1)|$.
= $\frac{\sqrt{17}}2\approx2.06$ u²
## c)
- $|\vec{AB}|=|(-2,-1,-4)|=\sqrt{21}$ y $\frac{2*\sqrt{17}/2}{\sqrt{21}}$.
= $\sqrt{\frac{17}{21}}\approx0.90$
! Olvidar el $\frac12$ en el área y arrastrarlo a la distancia.
# 3.18.3
Se considera la función $f(x)=xe^{-x}$ y se pide:
a) (0,5 puntos) Determinar el dominio y las asíntotas de $f$.
b) (1,5 puntos) Estudiar los intervalos de crecimiento y decrecimiento y hallar sus extremos relativos.
c) (1 punto) Calcular el área del recinto acotado limitado por la curva $y=f(x)$, el eje de abscisas y las rectas $x=1$ y $x=3$.
~ Estudio de $xe^{-x}$ y un área | limites monotonia areas tecnicas-integracion
> Escrita como $\frac x{e^x}$, se ve que a la derecha se hunde hacia el eje y a la izquierda cae sin límite.
## a)
- $\lim_{x->+\infty}\frac x{e^x}=\lim\frac1{e^x}=0$ y $\lim_{x->-\infty}xe^{-x}=-\infty$.
= Dominio $\mathbb{R}$; horizontal $y=0$, solo hacia $+\infty$; no hay verticales.
## b)
- $f'(x)=(1-x)e^{-x}$: positiva antes de 1 y negativa después.
= Crece en $(-\infty,1)$ y decrece en $(1,+\infty)$. Máximo relativo en $\left(1,\frac1e\right)$.
## c)
- $\int xe^{-x}\,dx=-(x+1)e^{-x}$ y la función es positiva entre 1 y 3.
- $\left[-(x+1)e^{-x}\right]_1^3=-4e^{-3}+2e^{-1}$.
= $\frac2e-\frac4{e^3}\approx0.54$ u²
! Escribir que crece hasta $x=0$: el cambio está donde se anula la derivada.
%f 1 | x*exp(-x) | | -1.2 6 -1.4 .7
%f 2 | x*exp(-x) | | -.4 5 -.2 .55
%area 2 1 3 2*exp(-1)-4*exp(-3)
# 1.18.3
Dado el sistema de ecuaciones $\begin{cases}2x+ay+z=a\\x-4y+(a+1)z=1\\4y-az=0\end{cases}$, se pide:
a) (2 puntos) Discutirlo en función de los valores del parámetro real $a$.
b) (0,5 puntos) Resolverlo en el caso $a=1$.
c) (0,5 puntos) Resolverlo en el caso $a=2$.
~ Discusión con dos valores especiales | discusion sistemas
> La tercera ecuación permite cambiar $4y$ por $az$: la segunda se queda en $x+z=1$ para cualquier $a$.
## a)
- $|A|=\D{2 a 1;1 -4 a+1;0 4 -a}=a^2-4$.
- Si $a=2$: $z=2y$ y $x=1-z$. La primera, $2-4y+2y+2y=2$, se cumple.
- Si $a=-2$: $z=-2y$ y $x=1+2y$. La primera, $2+4y-2y-2y=-2$, no se cumple.
= Determinado si $a\neq2$ y $a\neq-2$; indeterminado si $a=2$; incompatible si $a=-2$.
## b)
- $z=4y$ y $x=1-4y$. En $2x+y+z=1$: $2-3y=1$.
= $x=-\frac13$, $y=\frac13$, $z=\frac43$
## c)
- Ya está hecho en a).
= $x=1-2\lambda$, $y=\lambda$, $z=2\lambda$
! Dar por incompatibles los dos valores que anulan el determinante.
# 2.18.3
Dados los puntos $P(1,-2,1)$, $Q(-4,0,1)$, $R(-3,1,2)$, $S(0,-3,0)$, se pide:
a) (1 punto) Hallar la ecuación del plano que contiene a $P$, $Q$ y $R$.
b) (1 punto) Estudiar la posición relativa de la recta $r$, que pasa por los puntos $P$ y $Q$, y la recta $s$, que pasa por $R$ y $S$.
c) (1 punto) Hallar el área del triángulo formado por los puntos $P$, $Q$ y $R$.
~ Cuatro puntos en un mismo plano | planos posiciones areas-volumenes
> Para b) basta con ver si $S$ está en el plano de a): si lo está, las rectas son paralelas o se cortan.
## a)
- $\vec{PQ}=(-5,2,0)$ y $\vec{PR}=(-4,3,1)$. $\vec{PQ}\times\vec{PR}=(2,5,-7)$.
= $2x+5y-7z+15=0$
## b)
- $S$: $0-15-0+15=0$, está en el plano. $\vec{RS}=(3,-4,-2)$ no es proporcional a $\vec{PQ}$.
= Se cortan en un punto.
## c)
- $\frac12\sqrt{4+25+49}$.
= $\frac{\sqrt{78}}2\approx4.42$ u²
! Concluir que se cruzan solo porque las direcciones no son proporcionales.
# 3.18.4
Se administra una medicina a un enfermo y $t$ horas después la concentración en sangre del principio activo viene dada por $c(t)=te^{-t/2}$ miligramos por mililitro. Determine el valor máximo de $c(t)$ e indique en qué momento se alcanza dicho valor máximo. Sabiendo que la máxima concentración sin peligro es de 1 mg/ml, señale si en algún momento hay riesgo para el paciente.
~ La concentración de una medicina | optimizacion
> Si el valor máximo no llega a 1, no llega ninguno: basta con comparar ese.
- $c'(t)=e^{-t/2}-\frac t2e^{-t/2}=\left(1-\frac t2\right)e^{-t/2}$, que se anula en $t=2$.
- $c'$ es positiva antes de 2 y negativa después: es el máximo absoluto.
- $c(2)=2e^{-1}=\frac2e\approx0.74<1$.
= El máximo es $\frac2e\approx0.74$ mg/ml, a las 2 horas. No hay riesgo en ningún momento.
! Olvidar el $\frac12$ al derivar el exponente.
%f 0 | x*exp(-x/2) ; 0 ; 40 | 1 | -.8 10 -.15 1.2
# 3.18.5
Dada la función $f(x)=\dfrac{x^2+x+6}{x-2}$, se pide:
a) (0,5 puntos) Determinar su dominio y asíntotas verticales.
b) (0,5 puntos) Calcular $\displaystyle\lim_{x->\infty}\frac{f(x)}x$.
c) (1 punto) Calcular $\displaystyle\int_3^5f(x)\,dx$.
~ Dominio, un límite e integral de una racional | limites tecnicas-integracion definida
> El grado de arriba es mayor: antes de integrar se divide.
## a)
- En $x=2$ el numerador vale 12, así que el límite es infinito.
= Dominio $\mathbb{R}-\{2\}$; vertical $x=2$.
## b)
- $\lim\frac{x^2+x+6}{x^2-2x}$: mismo grado, coeficientes 1 y 1.
= $1$
## c)
- $f(x)=x+3+\frac{12}{x-2}$.
- $\left[\frac{x^2}2+3x+12\ln(x-2)\right]_3^5=\frac{25}2+15+12\ln3-\frac92-9$.
= $14+12\ln3\approx27.18$
! Integrar numerador y denominador por separado.
%f 0 | (x^2+x+6)/(x-2) | | -9 13 -16 26
# 1.18.4
Dadas las matrices
$$P=\M{1 2 1;3 2 2;2 3 2},\quad J=\M{-1 0 0;0 2 0;0 0 1}$$
se pide:
a) (1 punto) Determinar la matriz $P^{-1}$, inversa de la matriz $P$.
b) (1 punto) Determinar la matriz $B^{-1}$, inversa de la matriz $B=P^{-1}J^{-1}$.
c) (1 punto) Calcular el determinante de la matriz $A^2$, siendo $A=PJP^{-1}$.
~ Inversas y determinantes sin calcular de más | inversa determinantes
> La inversa de un producto es el producto de las inversas al revés: $(P^{-1}J^{-1})^{-1}=JP$.
## a)
- $|P|=-2-4+5=-1$. La traspuesta de los adjuntos, entre $-1$.
= $P^{-1}=\M{2 1 -2;2 0 -1;-5 -1 4}$
## b)
- $B^{-1}=(J^{-1})^{-1}(P^{-1})^{-1}=JP$: cada fila de $P$ por su elemento de $J$.
= $B^{-1}=\M{-1 -2 -1;6 4 4;2 3 2}$
## c)
- $|A|=|P|*|J|*\frac1{|P|}=|J|=-2$.
= $|A^2|=(-2)^2=4$
! Calcular $A$ entera: solo piden su determinante.
# 2.18.4
a) (1 punto) Determine la distancia entre las rectas
$$r_1\equiv x=y=z\quad\text{y}\quad r_2\equiv\begin{cases}x+y-1=0\\x-z+1=0\end{cases}$$
b) (1 punto) Obtenga el punto de corte de la recta $s\equiv x=2-y=z-1$ con el plano perpendicular a $s$, que pasa por el origen.
~ Distancia entre rectas y un corte | distancias rectas planos
> Escribir las rectas con un parámetro evita los errores de signo: $2-y=t$ es $y=2-t$.
## a)
- $r_1$: $(0,0,0)$ y $(1,1,1)$. $r_2$: $(t,1-t,1+t)$, con punto $(0,1,1)$ y dirección $(1,-1,1)$.
- $(1,1,1)\times(1,-1,1)=(2,0,-2)$. $\frac{|(0,1,1)*(2,0,-2)|}{\sqrt8}=\frac2{2\sqrt2}$.
= $\frac{\sqrt2}2\approx0.71$
## b)
- $s$: $(t,2-t,1+t)$, de dirección $(1,-1,1)$. Plano: $x-y+z=0$.
- $t-2+t+1+t=0$ da $t=\frac13$.
= $\left(\frac13,\frac53,\frac43\right)$
! Leer $(1,1,1)$ como dirección de $s$: en $2-y$ la $y$ va con signo menos.
# 3.18.6
Dadas las funciones $f(x)=\dfrac2x$ y $g(x)=\sin x$, se pide:
a) (1 punto) Calcular $\displaystyle\lim_{x->0}\left(f(x)-\frac2{g(x)}\right)$.
b) (0,75 puntos) Calcular la ecuación de la recta tangente a la curva $y=f(x)$ en el punto $\left(\frac12,4\right)$.
c) (1,25 puntos) Calcular el área delimitada por la curva $y=f(x)$ y la recta $y=-x+3$.
~ Un límite, una tangente y un área | limites derivadas areas
> $\infty-\infty$ con fracciones se resuelve sumándolas: queda $\frac00$ y se puede usar L'Hôpital.
## a)
- $\frac2x-\frac2{\sin x}=\frac{2\sin x-2x}{x\sin x}$. L'Hôpital: $\frac{2\cos x-2}{\sin x+x\cos x}$, otra vez $\frac00$.
- De nuevo: $\frac{-2\sin x}{2\cos x-x\sin x}->\frac02$.
= $0$
## b)
- $f'(x)=-\frac2{x^2}$ y $f'\left(\frac12\right)=-8$. $y-4=-8\left(x-\frac12\right)$.
= $y=-8x+8$
## c)
- $\frac2x=3-x$ da $x^2-3x+2=0$: $x=1$ y $x=2$. Entre ellos la recta va por encima.
- $\int_1^2\left(3-x-\frac2x\right)dx=\left[3x-\frac{x^2}2-2\ln x\right]_1^2$.
= $\frac32-2\ln2\approx0.114$ u²
! Decir que $\infty-\infty$ es 0 sin operar, aunque aquí el resultado coincida.
%f 1 | 2/x | 8-8*x | -1.2 3 -7 9
%f 2 | 3-x | 2/x | -.4 3.6 -.6 4
# 4.1.2
El 40 % de los sábados Marta va al cine, el 30 % va de compras y el 30 % restante juega a videojuegos. Cuando va al cine, el 60 % de las veces lo hace con sus compañeros de baloncesto. Lo mismo le ocurre el 20 % de las veces que va de compras, y el 80 % de las veces que juega a videojuegos. Se pide:
a) (1 punto) Hallar la probabilidad de que el próximo sábado Marta no quede con sus compañeros de baloncesto.
b) (1 punto) Si se sabe que Marta ha quedado con los compañeros de baloncesto, ¿cuál es la probabilidad de que vayan al cine?
~ Los sábados de Marta | bayes condicionada
> Los datos hablan de quedar y a) pregunta por no quedar: se calcula lo primero y se resta de 1.
## a)
- Queda: $0.4*0.6+0.3*0.2+0.3*0.8=0.24+0.06+0.24=0.54$.
= $1-0.54=0.46$
## b)
- $\frac{0.24}{0.54}$.
= $\frac49\approx0.4444$
! Usar $0.46$ como denominador en b).
# 1.18.5
En un supermercado tienen tres artículos con ofertas por la compra de una segunda unidad. La segunda unidad del artículo $A$ tiene un descuento del 60 %, la segunda unidad del artículo $B$ tiene un descuento del 75 %, mientras que la segunda unidad del artículo $C$ se oferta con un descuento del 50 %. Si un cliente compra un artículo de cada clase y, por lo tanto, no se beneficia de descuento alguno, debe pagar 26 euros. Si compra dos artículos de cada clase pagará 35,20 euros. Finalmente, si no adquiere el artículo $A$, pagará lo mismo comprando dos unidades de $B$ y una de $C$ que si compra dos unidades de $C$ y una de $B$. Determínese el precio de cada artículo.
~ La segunda unidad, con descuento | planteamiento sistemas
> Dos unidades de $A$ cuestan $1.4x$, no $1.6x$: con un 60 % de descuento se paga el 40 %.
- $x$, $y$, $z$: precios de $A$, $B$ y $C$. $x+y+z=26$ y $1.4x+1.25y+1.5z=35.2$.
- $1.25y+z=1.5z+y$ da $0.25y=0.5z$, es decir, $y=2z$.
- $x=26-3z$. En la segunda: $36.4-4.2z+4z=35.2$, $0.2z=1.2$ y $z=6$.
= $A$, 8 €; $B$, 12 €; $C$, 6 €.
! Aplicar el descuento a las dos unidades.
# 1.18.6
Dada la matriz $A=\M{0 1 2;1 0 3;4 -3 8}$, se pide:
a) (1 punto) Calcular su inversa.
b) (1 punto) Calcular la matriz $B$ para que $X=\M{-4;0;1}$ sea solución del sistema $A^2X=B$.
~ Inversa y un producto por pasos | inversa matrices
> $A^2X=A(AX)$: con dos productos por una columna se evita calcular $A^2$.
## a)
- $|A|=4-6=-2$. La traspuesta de los adjuntos, entre $-2$.
= $A^{-1}=\M{-9/2 7 -3/2;-2 4 -1;3/2 -2 1/2}$
## b)
- $AX=\M{2;-1;-8}$ y $A(AX)=\M{-1-16;2-24;8+3-64}$.
= $B=\M{-17;-22;-53}$
! Usar $A^{-1}$ en b): aquí $X$ es el dato y $B$, la incógnita.
# 2.18.5
Dada la recta $r\equiv x-1=y=z$, se pide:
a) (1 punto) Calcular la ecuación de una recta $r'$, con dirección perpendicular a $r$, que esté contenida en el plano $OXY$ y pase por el punto $(1,2,0)$.
b) (1 punto) Hallar un plano perpendicular a $OXY$, que contenga a la recta $r$.
c) (1 punto) Calcular la distancia del origen de coordenadas $O(0,0,0)$ a la recta $r$.
~ Una recta y el plano del suelo | rectas planos distancias
> $OXY$ es el plano $z=0$: una dirección contenida en él tiene la tercera coordenada nula.
## a)
- Dirección $(a,b,0)$ con $(a,b,0)*(1,1,1)=a+b=0$: vale $(1,-1,0)$.
= $(x,y,z)=(1+\lambda,\,2-\lambda,\,0)$
## b)
- Contiene las direcciones $(1,1,1)$ y $(0,0,1)$: normal $(1,-1,0)$. Pasa por $(1,0,0)$.
= $x-y=1$
## c)
- $(1,0,0)\times(1,1,1)=(0,-1,1)$: $\frac{\sqrt2}{\sqrt3}$.
= $\frac{\sqrt6}3\approx0.82$
! En b), usar $(0,0,1)$ como normal: ese es el normal de $OXY$.
# 3.18.7
Dadas las funciones $f(x)=\dfrac1{x+2}$ y $g(x)=\dfrac1{x-4}$, definidas para $x\in(-2,4)$, se pide:
a) (0,5 puntos) Hallar el valor o valores de $x$ para los que $f'(x)=g'(x)$.
b) (1 punto) Hallar el punto $x$ del intervalo $(-2,4)$ en el que la diferencia $f(x)-g(x)$ es mínima y determinar el valor de esta diferencia mínima.
c) (0,5 puntos) Hallar $\displaystyle\lim_{x->-2^+}(f(x)-g(x))$ y $\displaystyle\lim_{x->4^-}(f(x)-g(x))$.
d) (1 punto) Hallar $F(x)$, primitiva de la función $f(x)-g(x)$, que cumple la condición $F(2)=2+\ln2$.
~ La diferencia entre dos hipérbolas | derivadas optimizacion limites integrales
> El punto donde las derivadas son iguales es justo donde la derivada de la diferencia se anula: a) prepara b).
## a)
- $-\frac1{(x+2)^2}=-\frac1{(x-4)^2}$: $(x+2)^2=(x-4)^2$, $12x=12$.
= $x=1$
## b)
- $f-g$ es $\frac1{x+2}+\frac1{4-x}$, y su derivada solo se anula en 1. A la izquierda es negativa y a la derecha, positiva.
= $x=1$, con una diferencia de $\frac13+\frac13=\frac23$
## c)
- En $-2^+$, $\frac1{x+2}->+\infty$. En $4^-$, $\frac1{4-x}->+\infty$.
= Los dos valen $+\infty$.
## d)
- $F(x)=\ln(x+2)-\ln(4-x)+C$. $F(2)=\ln4-\ln2+C=\ln2+C$, luego $C=2$.
= $F(x)=\ln\frac{x+2}{4-x}+2$
! Escribir $\ln(x-4)$: en el intervalo $x-4$ es negativo, hace falta el valor absoluto.
%f 1 | 1/(x+2)-1/(x-4) ; -1.9999 ; 3.9999 | | -2.6 4.6 -.4 4
# 1.18.7
Dado el sistema de ecuaciones lineales
$$\begin{cases}x+my+3z=4\\x+y-2z=-2\\3x+(m+1)z=m+2\end{cases}$$
se pide:
a) (2 puntos) Discutirlo según los valores del parámetro real $m$.
b) (0,5 puntos) Resolverlo para $m=-3$.
c) (0,5 puntos) Para cierto valor de $m$, que hace que el sistema sea compatible, se ha obtenido una solución con $y=0$. Determinar $x$ y $z$ para esa solución. ¿Cuál es el valor de $m$?
~ Discusión y una solución que descubre el parámetro | discusion sistemas
> En c), con $y=0$ el parámetro desaparece de la primera ecuación: las dos primeras dan $x$ y $z$, y la tercera, $m$.
## a)
- $|A|=\D{1 m 3;1 1 -2;3 0 m+1}=-(m+2)(m+4)$.
- Si $m=-2$: $z=3x$ e $y=5x-2$. La primera, $x-10x+4+9x=4$, se cumple.
- Si $m=-4$: $z=x+\frac23$ e $y=x-\frac23$. La primera da $\frac{14}3=4$: imposible.
= Determinado si $m\neq-2$ y $m\neq-4$; indeterminado si $m=-2$; incompatible si $m=-4$.
## b)
- $z=\frac{3x+1}2$ e $y=2z-2-x=2x-1$. En $x-3y+3z=4$: $-\frac x2+\frac92=4$.
= $x=1$, $y=1$, $z=2$
## c)
- $x+3z=4$ y $x-2z=-2$: $5z=6$.
- $3*\frac25+\frac65(m+1)=m+2$: $12+6m=5m+10$.
= $x=\frac25$, $z=\frac65$ y $m=-2$
! Buscar $m$ probando los valores de a): sale directo de la tercera ecuación.
# 2.18.6
Dado el punto $P(5,7,10)$ y el plano de ecuación $\pi\equiv x+2y+3z=7$, se pide:
a) (1 punto) Calcular el punto $P'$, simétrico de $P$ respecto de $\pi$.
b) (1 punto) Hallar la posición relativa del plano $\pi$ y la recta que pasa por el punto $Q(1,1,1)$ y tiene dirección $\vec v=(-10,2,2)$.
c) (1 punto) Calcular el área del triángulo que tiene por vértices a los puntos $P$, $Q$ y al origen de coordenadas $O(0,0,0)$.
~ Simétrico, recta paralela y área | proyecciones posiciones areas-volumenes
> Una recta es paralela a un plano si su dirección es perpendicular al normal; luego falta ver si está dentro o fuera.
## a)
- $(5+t,\,7+2t,\,10+3t)$ en $\pi$: $49+14t=7$, $t=-3$. El simétrico, con $t=-6$.
= $P'(-1,-5,-8)$
## b)
- $(-10,2,2)*(1,2,3)=-10+4+6=0$. $Q$: $1+2+3=6\neq7$.
= Son paralelos, sin puntos comunes.
## c)
- $\vec{OP}\times\vec{OQ}=(5,7,10)\times(1,1,1)=(-3,5,-2)$.
= $\frac{\sqrt{38}}2\approx3.08$ u²
! No comprobar el punto $Q$ y decir que la recta está contenida en el plano.
# 3.18.8
a) (1 punto) Calcule los siguientes límites:
$$\lim_{x->0}\frac{4\sin^2x-5\sin x\cos x}{3\sin^2x\cos x+2\sin x};\quad\lim_{x->\infty}\left(\sqrt x-\sqrt{2x+7}\right)$$
b) (1 punto) Calcule las siguientes integrales:
$$\int(3u+1)\cos(2u)\,du;\quad\int_2^5\frac7{4x+1}\,dx$$
~ Dos límites y dos integrales | limites tecnicas-integracion definida
> En el primer límite, $\sin x$ está en todos los términos: se simplifica y ya no hay indeterminación.
## a)
- $\frac{4\sin x-5\cos x}{3\sin x\cos x+2}->\frac{0-5}{0+2}$.
- Con el conjugado: $\frac{x-(2x+7)}{\sqrt x+\sqrt{2x+7}}=\frac{-x-7}{\sqrt x+\sqrt{2x+7}}$, y arriba el grado es mayor.
= $-\frac52$ y $-\infty$
## b)
- Por partes, con $3u+1$ para derivar: $\frac{3u+1}2\sin2u-\int\frac32\sin2u\,du$.
- $\left[\frac74\ln(4x+1)\right]_2^5=\frac74(\ln21-\ln9)$.
= $\frac{3u+1}2\sin2u+\frac34\cos2u+C$ y $\frac74\ln\frac73\approx1.48$
! Olvidar el 4 al integrar $\frac7{4x+1}$: el resultado no es $7\ln(4x+1)$.
# 4.1.3
En una empresa el 20 % de los empleados son matemáticos, el 50 % ingenieros y el resto no tienen carrera universitaria. Entre los matemáticos el 40 % ocupa un cargo directivo, entre los ingenieros ese porcentaje se reduce a la mitad y entre el resto de empleados el porcentaje es del 5 %. Elegido un empleado al azar, se pide:
a) (1 punto) Determinar la probabilidad de que ocupe un cargo directivo.
b) (1 punto) Si no ocupa un cargo directivo, ¿cuál es la probabilidad de que sea matemático?
~ Cargos directivos | bayes condicionada
> «Se reduce a la mitad»: el 20 % de los ingenieros. Y el resto son un 30 %.
## a)
- $0.2*0.4+0.5*0.2+0.3*0.05=0.08+0.10+0.015$.
= $0.195$
## b)
- Matemático y sin cargo: $0.2*0.6=0.12$. Sin cargo: $1-0.195=0.805$.
= $\frac{0.12}{0.805}\approx0.1491$
! Usar $0.08$ en b): esos son los matemáticos que sí tienen cargo.
`);
