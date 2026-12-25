PAU('mat', String.raw`
# 1.16.10
Dado el sistema de ecuaciones lineales:
$$\begin{cases}-mx+my+z=0\\x-my+3z=4\\2x-2y-z=0\end{cases}$$
a) (2 puntos) Discutirlo según los valores del parámetro $m$.
b) (0,5 puntos) Resolverlo en el caso $m=0$.
c) (0,5 puntos) Resolverlo en el caso $m=2$.
~ Discusión con dos valores especiales | discusion sistemas
> Con $m=2$ la primera ecuación es la tercera cambiada de signo: se ve sin calcular nada.
## a)
- $|A|=\D{-m m 1;1 -m 3;2 -2 -1}=-m^2+3m-2=-(m-1)(m-2)$.
- Si $m=1$: primera más segunda da $z=1$ y, en la primera, $x-y=1$. La tercera queda $2-1=0$.
- Si $m=2$: la primera y la tercera son la misma.
= Determinado si $m\neq1$ y $m\neq2$; incompatible si $m=1$; indeterminado si $m=2$.
## b)
- La primera da $z=0$; la segunda, $x=4$; la tercera, $y=x$.
= $x=4$, $y=4$, $z=0$
## c)
- $z=2x-2y$ y $x-2y+3z=4$: $7x-8y=4$. Una solución es $x=4$, $y=3$.
= $x=4+8\lambda$, $y=3+7\lambda$, $z=2+2\lambda$
! Con $m=0$ olvidar que desaparecen dos términos de la primera ecuación.
# 2.16.10
La recta $r$ pasa por $P(2,-1,0)$ y tiene vector director $(1,\lambda,-2)$; la recta $s$ pasa por $Q(1,0,-1)$ y tiene vector director $(2,4,2)$.
a) (2 puntos) Calcular $\lambda>0$ para que la distancia entre $r$ y $s$ sea $\dfrac9{\sqrt{59}}$.
b) (1 punto) Calcular $\lambda$ para que $r$ sea perpendicular a la recta que pasa por $P$ y $Q$.
~ Una distancia que fija un parámetro | distancias productos
> El vector $(2,4,2)$ se puede cambiar por $(1,2,1)$: la recta es la misma y las cuentas, más cortas.
## a)
- $(1,\lambda,-2)\times(1,2,1)=(\lambda+4,\,-3,\,2-\lambda)$ y $\vec{PQ}=(-1,1,-1)$. El producto mixto es $-9$, sin $\lambda$.
- $\frac9{\sqrt{(\lambda+4)^2+9+(2-\lambda)^2}}=\frac9{\sqrt{59}}$: $2\lambda^2+4\lambda+29=59$.
- $\lambda^2+2\lambda-15=0$ da $\lambda=3$ y $\lambda=-5$.
= $\lambda=3$
## b)
- $(1,\lambda,-2)*(-1,1,-1)=\lambda+1=0$.
= $\lambda=-1$
! Dar también $\lambda=-5$: piden $\lambda>0$.
# 3.16.7
a) (0,5 puntos) Estudiar el crecimiento de la función $f(x)=1+2x+3x^2+4x^3$.
b) (1,5 puntos) Demostrar que la ecuación $1+2x+3x^2+4x^3=0$ tiene una única solución real y localizar un intervalo de longitud 1 que la contenga.
~ Una sola solución, sin hallarla | monotonia teoremas
> Bolzano dice que hay al menos una; el crecimiento, que no puede haber dos.
## a)
- $f'(x)=2+6x+12x^2$, con discriminante $36-96<0$: no se anula y es positiva.
= Crece en todo $\mathbb{R}$.
## b)
- $f(-1)=1-2+3-4=-2<0$ y $f(0)=1>0$. $f$ es continua: por Bolzano hay una solución en $(-1,0)$.
- Como $f$ es estrictamente creciente, solo puede pasar una vez por 0.
= Hay una única solución y está en $(-1,0)$.
! Usar solo Bolzano: no asegura que la solución sea única.
%f 1 | 1+2*x+3*x^2+4*x^3 | | -1.6 1 -5 6
# 3.16.8
a) (1 punto) Calcular la integral definida $\displaystyle\int_1^4(1-x)e^{-x}\,dx$
b) (1 punto) Calcular $\displaystyle\lim_{x->+\infty}(1-x)e^{-x}$ y $\displaystyle\lim_{x->-\infty}(1-x)e^{-x}$
~ Una integral y dos límites | tecnicas-integracion limites
> La primitiva es sorprendentemente corta: $xe^{-x}$. Se comprueba derivando.
## a)
- Por partes, con $u=1-x$ y $dv=e^{-x}dx$: $-(1-x)e^{-x}-\int e^{-x}\,dx=-(1-x)e^{-x}+e^{-x}=xe^{-x}$.
- $\left[xe^{-x}\right]_1^4$.
= $\frac4{e^4}-\frac1e\approx-0.295$
## b)
- Hacia $+\infty$: $\frac{1-x}{e^x}$, y L'Hôpital da $\frac{-1}{e^x}->0$.
- Hacia $-\infty$: $1-x->+\infty$ y $e^{-x}->+\infty$.
= $0$ y $+\infty$
! Aplicar L'Hôpital en el segundo límite: no hay indeterminación.
%f 0 | (1-x)*exp(-x) | | -.8 6 -.5 2.6
# 1.16.11
Sabiendo que $\D{a b c;d e f;1 2 3}=3$ y usando las propiedades de los determinantes, calcular el valor de los siguientes determinantes:
a) (1 punto) $\D{2a-2b c 5b;2d-2e f 5e;-2 3 10}$
b) (1 punto) $\D{a-1 b-2 2c-6;2 4 12;d e 2f}$
~ Propiedades de los determinantes | determinantes
> Tres reglas bastan: un factor de una fila o columna sale fuera, sumar a una línea múltiplos de otra no cambia nada, e intercambiar dos cambia el signo.
## a)
- Las columnas son $2C_1-2C_2$, $C_3$ y $5C_2$. El $-2C_2$ sobra, porque $C_2$ ya está en la tercera.
- Salen el 2 y el 5: $10*|C_1\ C_3\ C_2|$. Al ordenar las columnas cambia el signo.
= $-10*3=-30$
## b)
- La tercera columna tiene factor 2 y la segunda fila, otro 2: $4*\D{a-1 b-2 c-3;1 2 3;d e f}$.
- La primera fila es $F_1-F_3$ y se le puede sumar la segunda. Quedan $F_1$, $F_3$, $F_2$: un intercambio.
= $-4*3=-12$
! Olvidar el cambio de signo al reordenar.
# 1.16.12
Dada la matriz $A=\M{3 1;1 0}$ hallar todas las matrices $B=\M{a b;c d}$ que conmutan con $A$, es decir que cumplen $AB=BA$.
~ Matrices que conmutan | matrices sistemas
> La respuesta no es una matriz, sino una familia: quedan parámetros libres.
- $AB=\M{3a+c 3b+d;a b}$ y $BA=\M{3a+b a;3c+d c}$.
- Igualando: $c=b$ y $a=3b+d$. Las otras dos ecuaciones repiten lo mismo.
= $B=\M{3b+d b;b d}$, con $b$ y $d$ cualesquiera.
! Dar solo $I$ y $A$: conmutan, pero hay infinitas más.
# 2.16.11
Dados los puntos $P(-1,-1,1)$, $Q(1,0,2)$ y los planos
$$\pi_1\equiv x-z=0;\quad\pi_2\equiv my-6z=0;\quad\pi_3\equiv x+y-mz=0$$
se pide:
a) (1 punto) Calcular los valores de $m$ para los que los tres planos se cortan en una recta.
b) (1 punto) Para $m=3$, hallar la ecuación del plano que contiene al punto $P$ y es perpendicular a la recta de intersección de los planos $\pi_1$ y $\pi_2$.
c) (1 punto) Hallar la distancia entre los puntos $Q$ y $P'$, siendo $P'$ el punto simétrico de $P$ respecto al plano $\pi_1$.
~ Tres planos por el origen | posiciones planos proyecciones distancias
> Los tres planos pasan por el origen: o se cortan solo ahí, o en una recta. Decide el determinante.
## a)
- $\D{1 0 -1;0 m -6;1 1 -m}=-m^2+m+6=0$ da $m=3$ y $m=-2$. $\pi_1$ y $\pi_2$ nunca coinciden.
= $m=3$ y $m=-2$
## b)
- Dirección de la recta: $(1,0,-1)\times(0,3,-6)=(3,6,3)$, paralela a $(1,2,1)$, que es el normal del plano.
- Pasa por $P$: $-1-2+1=-2$.
= $x+2y+z+2=0$
## c)
- La simetría respecto a $x=z$ intercambia $x$ y $z$: $P'(1,-1,-1)$.
- $\vec{QP'}=(0,-1,-3)$.
= $\sqrt{10}\approx3.16$
! Calcular la distancia de $Q$ a $P$ en lugar de a $P'$.
# 3.16.9
Dada la función
$$f(x)=\begin{cases}a+x\ln(x)&\text{si }x>0\\x^2e^x&\text{si }x<=0\end{cases}$$
(donde $\ln$ denota logaritmo neperiano y $a$ es un número real) se pide:
a) (1 punto) Calcular el valor de $a$ para que $f(x)$ sea continua en todo $\mathbb{R}$.
b) (1 punto) Calcular $f'(x)$ donde sea posible.
c) (1 punto) Calcular $\displaystyle\int_{-1}^0f(x)\,dx$.
~ Continuidad, derivada e integral por partes | continuidad derivabilidad tecnicas-integracion
> $x\ln x$ tiende a 0 cuando $x->0^+$: la $x$ le gana al logaritmo.
## a)
- $\lim_{x->0^+}\frac{\ln x}{1/x}=\lim\frac{1/x}{-1/x^2}=\lim(-x)=0$. Por la derecha queda $a$; por la izquierda, 0.
= $a=0$
## b)
- En 0, con $a=0$, el cociente por la derecha es $\frac{x\ln x}x=\ln x->-\infty$: no es derivable. Con $a\neq0$ ni siquiera es continua.
= $f'(x)=\begin{cases}\ln x+1&\text{si }x>0\\(x^2+2x)e^x&\text{si }x<0\end{cases}$ y no existe $f'(0)$.
## c)
- Por partes dos veces: $\int x^2e^x\,dx=(x^2-2x+2)e^x$. Entre $-1$ y 0: $2-5e^{-1}$.
= $2-\frac5e\approx0.161$
! Escribir $f'(0)=0$ por mirar solo el trozo de la izquierda.
%f 0 | x^2*exp(x) ; -30 ; 0 & x*ln(x) ; .000001 ; 30 | | -6 3 -.8 2.2
# 1.16.13
Dadas las matrices $M=\M{a-1 1 -1;0 a-2 1;1 0 2}$, $X=\M{x;y;z}$ y $O=\M{0;0;0}$, se pide:
a) (1 punto) Determinar los valores del parámetro $a$, para que la matriz $M$ tenga inversa.
b) (1 punto) Hallar la inversa de $M$, para $a=2$.
c) (1 punto) Resolver el sistema homogéneo $MX=O$, para $a=1$.
~ Inversa con parámetro y sistema homogéneo | inversa determinantes sistemas
> Los apartados encajan: c) usa justo uno de los valores en los que no hay inversa.
## a)
- $|M|=2(a-1)(a-2)+1+(a-2)=(a-1)(2(a-2)+1)=(a-1)(2a-3)$.
= Tiene inversa si $a\neq1$ y $a\neq\frac32$.
## b)
- $M=\M{1 1 -1;0 0 1;1 0 2}$, con $|M|=1$. La traspuesta de los adjuntos.
= $M^{-1}=\M{0 -2 1;1 3 -1;0 1 0}$
## c)
- $y-z=0$, $-y+z=0$ y $x+2z=0$.
= $x=-2\lambda$, $y=\lambda$, $z=\lambda$
! Contestar en c) que solo hay la solución nula sin mirar el determinante.
# 2.16.12
Dados los puntos $A(2,1,1)$, $B(0,0,-3)$ y $P(1,1,1)$, se pide:
a) (1 punto) Hallar la ecuación del plano que contiene a $P$ y a la recta que pasa por $A$ y $B$.
b) (1 punto) Hallar el área del triángulo formado por $A$, $B$ y $P$.
c) (1 punto) Hallar las coordenadas del punto $C$ que forma con $A$ y $B$ un triángulo rectángulo en $C$, sabiendo que $C$ está en el eje $OX$ y tiene primera coordenada negativa.
~ Un plano, un área y un ángulo recto | planos areas-volumenes productos
> Ángulo recto en $C$ quiere decir que $\vec{CA}$ y $\vec{CB}$ son perpendiculares: su producto escalar es 0.
## a)
- $\vec{PA}\times\vec{PB}=(1,0,0)\times(-1,-1,-4)=(0,4,-1)$, por $P$.
= $4y-z-3=0$
## b)
- La mitad del módulo de $(0,4,-1)$.
= $\frac{\sqrt{17}}2\approx2.06$ u²
## c)
- $C(c,0,0)$: $(2-c,1,1)*(-c,0,-3)=c^2-2c-3=0$ da $c=3$ y $c=-1$.
= $C(-1,0,0)$
! Poner el ángulo recto en $A$ o en $B$.
# 3.16.10
Dada $f(x)$, función derivable, con derivada continua, tal que $f(0)=0$ y $f'(0)=1$, se define la función $g(x)=(f(x))^2-e^{f(x)}$ y se pide:
a) (1 punto) Hallar $g(0)$, $g'(0)$ y $(fg)'(0)$.
b) (0,5 puntos) Determinar la ecuación de la recta tangente a la curva $y=f(x)$ en $x=0$.
c) (0,5 puntos) Obtener el valor de $\displaystyle\lim_{x->0}\frac{f(x)}x$
~ Derivar sin conocer la función | derivadas limites
> No hace falta saber quién es $f$: en 0 se conocen su valor y su derivada, y con eso basta.
## a)
- $g(0)=0^2-e^0=-1$.
- $g'(x)=2f(x)f'(x)-f'(x)e^{f(x)}$ y $g'(0)=0-1=-1$.
- $(fg)'(0)=f'(0)g(0)+f(0)g'(0)=-1+0$.
= $g(0)=-1$, $g'(0)=-1$ y $(fg)'(0)=-1$
## b)
- Pasa por $(0,0)$ con pendiente 1.
= $y=x$
## c)
- Es la definición de derivada: $\lim\frac{f(x)-f(0)}{x-0}=f'(0)$.
= $1$
! Olvidar $f'(x)$ al derivar $e^{f(x)}$.
# 3.16.11
Dada la función $f(x)=\sqrt{x^2-4x+3}$, se pide:
a) (1 punto) Calcular $\displaystyle\lim_{x->+\infty}\frac{f(x)}x$ y $\displaystyle\lim_{x->-\infty}\frac{f(x)}x$.
b) (1 punto) Justificar que $f$ está definida en todo $x$ del intervalo $[0,1]$ y calcular $\displaystyle\int_0^1(x-2)f(x)\,dx$.
~ Una raíz en el infinito y su integral | limites funciones tecnicas-integracion
> $x-2$ es la mitad de la derivada de lo que hay dentro de la raíz: la integral es casi inmediata.
## a)
- Si $x>0$, $x=\sqrt{x^2}$: $\sqrt{1-\frac4x+\frac3{x^2}}->1$.
- Si $x<0$, $x=-\sqrt{x^2}$: el mismo límite con signo menos.
= $1$ y $-1$
## b)
- $x^2-4x+3=(x-1)(x-3)$: en $[0,1]$ los dos factores son negativos o nulos y el producto es positivo o 0.
- $\int_0^1(x-2)\sqrt{x^2-4x+3}\,dx=\left[\frac13(x^2-4x+3)^{3/2}\right]_0^1=0-\frac{3\sqrt3}3$.
= $-\sqrt3\approx-1.73$
! Dar 1 en los dos límites: con $x$ negativa, el cociente es negativo.
# 1.16.14
Dado el sistema de ecuaciones lineales:
$$\begin{cases}y+z=1\\(k-1)x+y+z=k\\x+(k-1)y+z=0\end{cases}$$
se pide:
a) (2 puntos) Discutir el sistema según los valores de $k$.
b) (1 punto) Resolverlo para $k=0$ y para $k=1$.
~ Discusión con $y+z$ conocido | discusion sistemas
> La primera ecuación dice que $y+z=1$: en la segunda queda $(k-1)x=k-1$.
## a)
- $|A|=\D{0 1 1;k-1 1 1;1 k-1 1}=-(k-2)+k(k-2)=(k-1)(k-2)$.
- Si $k=1$: la segunda ecuación repite la primera.
- Si $k=2$: la segunda es $x+y+z=2$ y la tercera, $x+y+z=0$.
= Determinado si $k\neq1$ y $k\neq2$; indeterminado si $k=1$; incompatible si $k=2$.
## b)
- $k=0$: $x=1$, y con $y+z=1$ y $1-y+z=0$ salen $z=0$ e $y=1$.
- $k=1$: $y=1-z$ y $x=-z$.
= Con $k=0$: $x=1$, $y=1$, $z=0$. Con $k=1$: $x=-\lambda$, $y=1-\lambda$, $z=\lambda$.
! Dividir entre $k-1$ sin apartar antes el caso $k=1$.
# 2.16.13
Dados el plano $\pi\equiv x-y+2z+3=0$, el punto $A(-1,4,1)$ y la recta $r\equiv x-1=y+1=\dfrac{z-1}2$, se pide:
a) (1 punto) Hallar el seno del ángulo formado por $\pi$ y $r$.
b) (1 punto) Hallar las ecuaciones de la recta $s$ que pasa por $A$ y es perpendicular a $\pi$.
~ Ángulo de recta y plano, y una perpendicular | angulos rectas
> El producto del normal y la dirección da el seno, no el coseno: el normal está a 90° del plano.
## a)
- $\sin\alpha=\frac{|(1,-1,2)*(1,1,2)|}{\sqrt6*\sqrt6}=\frac46$.
= $\frac23$
## b)
- La dirección es el normal de $\pi$.
= $\frac{x+1}1=\frac{y-4}{-1}=\frac{z-1}2$
! Usar la dirección de $r$ en b).
# 2.16.14
Dado el vector $\vec v=(1,0,-2)$, se pide:
a) (1 punto) Obtener todos los vectores de módulo $\sqrt5$ que son perpendiculares al vector $\vec v$ y tienen alguna coordenada nula.
b) (1 punto) Obtener los vectores $\vec w$ tales que $\vec v\times\vec w=(2,-3,1)$ y tienen módulo $\sqrt6$.
~ Vectores con condiciones | vectores productos
> Cada condición es una ecuación: perpendicular, producto escalar 0; módulo, suma de cuadrados.
## a)
- $(x,y,z)*(1,0,-2)=0$ da $x=2z$, y el módulo, $5z^2+y^2=5$.
- Si $y=0$, $z=\pm1$. Si $x=0$ o $z=0$, lo son las dos y $y=\pm\sqrt5$.
= $(2,0,1)$, $(-2,0,-1)$, $(0,\sqrt5,0)$ y $(0,-\sqrt5,0)$
## b)
- $\vec v\times\vec w=(2y,\,-2x-z,\,y)$: $y=1$ y $z=3-2x$.
- $x^2+1+(3-2x)^2=6$: $5x^2-12x+4=0$ da $x=2$ y $x=\frac25$.
= $(2,1,-1)$ y $\left(\frac25,1,\frac{11}5\right)$
! Pensar que del producto vectorial se puede despejar $\vec w$ sin usar el módulo: hay infinitos.
# 3.16.12
Sea $f(x)$ una función con derivada de orden dos continua para todo número real y cuya gráfica contiene al origen.
[curva -3.6 4.4 -2 5.2 30 26 1 1 | -3.25,-1.72,7.55 -3,0,6.25 -2.2,3.53,2.73 -1.333,4.63,0 0,3,-2 1,1,-1.75 2,0,0 3,1.5,3.25 3.7,4.84,6.42 | Gráfica de la derivada: corta al eje X en −3, sube hasta un máximo cerca de x = −1,3, pasa por el punto 0, 3 y toca el eje en x = 2 sin cruzarlo]
La función derivada $f'(x)$ (representada en el gráfico adjunto) es positiva para todo $x>2$ y negativa para todo $x<-3$. Se pide:
a) (1 punto) Determinar la ecuación de la recta tangente a la gráfica de $f(x)$ en el punto de abscisa $x=0$.
b) (1 punto) Determinar las abscisas de los extremos relativos de $f(x)$ y clasificar dichos extremos.
c) (1 punto) Demostrar que $f(x)$ tiene un punto de inflexión en el intervalo $(-3,2)$.
~ Leer la función en la gráfica de su derivada | derivadas monotonia curvatura
> La gráfica es de $f'$, no de $f$: donde está por encima del eje, $f$ crece; donde sube, $f$ es convexa.
## a)
- $f(0)=0$, porque la gráfica pasa por el origen, y en el dibujo $f'(0)=3$.
= $y=3x$
## b)
- $f'$ se anula en $-3$ y en 2. En $-3$ pasa de negativa a positiva; en 2 es positiva a los dos lados.
= Mínimo relativo en $x=-3$. En $x=2$ no hay extremo.
## c)
- $f'$ es continua en $[-3,2]$, vale 0 en los extremos y es positiva entre ellos: alcanza su máximo en un punto $c$ de $(-3,2)$.
- Ahí $f''(c)=0$, y $f'$ pasa de crecer a decrecer: $f''$ cambia de positiva a negativa.
= $f$ tiene un punto de inflexión en $x=c$.
! Dar un máximo de $f$ donde el dibujo tiene su punto más alto: es el máximo de $f'$.
# 1.16.1
Dadas las matrices
$$A=\M{-2 4 2;-1 m m;-1 2 1},\quad B=\M{-2;0;-1},\quad X=\M{x;y;z},\quad O=\M{0;0;0}$$
se pide:
a) (1 punto) Estudiar el rango de $A$ según los valores de $m$.
b) (0,5 puntos) Calcular el determinante de la matriz $A^{20}$.
c) (0,75 puntos) Para $m=-2$, resolver el sistema $AX=O$.
d) (0,75 puntos) Para $m=0$, resolver el sistema $AX=B$.
~ Una fila que es el doble de otra | rango determinantes sistemas
> La primera fila es el doble de la tercera: con eso están casi hechos los cuatro apartados.
## a)
- $F_1=2F_3$, así que $|A|=0$. $F_2$ y $F_3$ serían proporcionales si $m=2$ y $m=1$ a la vez, que es imposible.
= Rango 2 para cualquier $m$.
## b)
- $|A^{20}|=|A|^{20}$.
= $0$
## c)
- $-x+2y+z=0$ y $-x-2y-2z=0$. Restando, $4y+3z=0$.
= $x=-2\lambda$, $y=-3\lambda$, $z=4\lambda$
## d)
- La segunda da $x=0$, y las otras dos, $2y+z=-1$.
= $x=0$, $y=\lambda$, $z=-1-2\lambda$
! Calcular potencias de $A$ para b).
# 2.16.1
Dadas las rectas $r\equiv\begin{cases}x=1+2\lambda\\y=\lambda\\z=\lambda\end{cases}$ y $s\equiv\begin{cases}x+y=1\\y=z\end{cases}$, se pide:
a) (1 punto) Estudiar la posición relativa entre ellas. Determinar, en su caso, la intersección entre ambas y el ángulo que forman sus vectores directores.
b) (1 punto) Hallar la ecuación de la recta perpendicular a las direcciones de $r$ y $s$, y que pasa por el punto $(0,0,0)$.
~ Dos rectas perpendiculares que se cortan | posiciones angulos rectas
> El punto $(1,0,0)$ está a la vista en las dos rectas: ya se sabe que se cortan.
## a)
- $r$ en $s$: $1+2\lambda+\lambda=1$ da $\lambda=0$, y $y=z$ se cumple.
- Direcciones $(2,1,1)$ y $(-1,1,1)$: producto escalar $-2+1+1=0$.
= Se cortan en $(1,0,0)$ y forman $90^\circ$.
## b)
- $(2,1,1)\times(-1,1,1)=(0,-3,3)$, paralelo a $(0,1,-1)$.
= $(x,y,z)=(0,\,\lambda,\,-\lambda)$
! Hacer pasar la recta de b) por el punto de corte: piden que pase por el origen.
# 2.16.2
Dados los puntos $P_1(1,-1,2)$, $P_2(2,-3,0)$ y $P_3(3,1,2)$, se pide:
a) (0,5 puntos) Determinar la ecuación del plano $\pi$ que contiene los tres puntos.
b) (0,5 puntos) Determinar la ecuación de la recta $r$ que pasa por $P_1$ y es perpendicular a $\pi$.
c) (1 punto) Hallar la ecuación de las dos superficies esféricas de radio $\sqrt{17}$ que son tangentes al plano $\pi$ en el punto $P_1$.
~ Dos esferas tangentes a un plano | planos rectas distancias
> El centro de una esfera tangente está en la perpendicular por el punto de contacto, a un radio de distancia: uno a cada lado.
## a)
- $\vec{P_1P_2}\times\vec{P_1P_3}=(1,-2,-2)\times(2,2,0)=(4,-4,6)$, paralelo a $(2,-2,3)$.
= $2x-2y+3z-10=0$
## b)
- La dirección es el normal del plano, $(2,-2,3)$.
= $(x,y,z)=(1+2\lambda,\,-1-2\lambda,\,2+3\lambda)$
## c)
- $(2,-2,3)$ mide $\sqrt{17}$, justo el radio: los centros están con $\lambda=1$ y $\lambda=-1$: $(3,-3,5)$ y $(-1,1,-1)$.
= $(x-3)^2+(y+3)^2+(z-5)^2=17$ y $(x+1)^2+(y-1)^2+(z+1)^2=17$
! Poner el centro en $P_1$: ese es el punto de contacto.
# 3.16.1
Dada la función $f(x)=\dfrac{x^2-4x+3}{x^2-1}$, se pide:
a) (0,5 puntos) Hallar el dominio de $f(x)$.
b) (1 punto) Hallar los intervalos de crecimiento y decrecimiento de $f(x)$.
c) (1,5 puntos) El área del recinto limitado por la gráfica de la función, el eje de abscisas y las rectas $x=\pm1/2$.
~ Una fracción que se simplifica | funciones monotonia areas
> $\frac{(x-1)(x-3)}{(x-1)(x+1)}=\frac{x-3}{x+1}$: es una hipérbola con un hueco en $x=1$.
## a)
- $x^2-1=0$ en $x=\pm1$. Simplificar no recupera el punto $x=1$.
= $\mathbb{R}-\{-1,1\}$
## b)
- $f'(x)=\frac{(x+1)-(x-3)}{(x+1)^2}=\frac4{(x+1)^2}>0$.
= Crece en $(-\infty,-1)$, $(-1,1)$ y $(1,+\infty)$.
## c)
- Entre $-\frac12$ y $\frac12$ es negativa. $\frac{x-3}{x+1}=1-\frac4{x+1}$.
- $\int_{-1/2}^{1/2}\left(1-\frac4{x+1}\right)dx=\left[x-4\ln(x+1)\right]_{-1/2}^{1/2}=1-4\ln3$.
= $4\ln3-1\approx3.39$ u²
! Incluir $x=1$ en el dominio después de simplificar.
%f 1 | (x-3)/(x+1) | | -7 7 -9 10
%f 2 | (x-3)/(x+1) | | -.9 1.4 -9 1.5
%area 2 -.5 .5 1-4*ln(3)
# 1.16.2
a) (1,5 puntos) Hallar $X$ e $Y$, matrices $2\times2$, tales que
$$X+\M{3 -1;0 2}Y=\M{2 1;1 3},\quad X+\M{1 0;1 1}Y=\M{1 3;0 1}$$
b) (0,5 puntos) Hallar $Z$, matriz invertible $2\times2$, tal que
$$Z^2\M{3 0;0 3}Z^{-1}=\M{1 3;1 2}$$
~ Un sistema con matrices | ecmatriciales inversa
> Se resuelve como uno de números: se restan las ecuaciones y desaparece $X$.
## a)
- Restando: $\M{2 -1;-1 1}Y=\M{1 -2;1 2}$. La inversa es $\M{1 1;1 2}$.
- $Y=\M{1 1;1 2}\M{1 -2;1 2}=\M{2 0;3 2}$.
- $X=\M{1 3;0 1}-\M{1 0;1 1}\M{2 0;3 2}$.
= $X=\M{-1 3;-5 -1}$, $Y=\M{2 0;3 2}$
## b)
- $\M{3 0;0 3}=3I$, y un número se puede mover: $3Z^2Z^{-1}=3Z$.
= $Z=\frac13\M{1 3;1 2}$
! Desarrollar $Z^2$ con cuatro incógnitas.
# 1.16.3
Dado el sistema de ecuaciones lineales:
$$\begin{cases}mx+y=0\\x+my=0\\mx+my=0\end{cases}$$
se pide:
a) (1,5 puntos) Discutirlo según los valores de $m$.
b) (0,5 puntos) Resolverlo cuando sea compatible indeterminado.
~ Tres ecuaciones y dos incógnitas | discusion rango
> Es homogéneo, así que siempre tiene solución. La cuestión es si el rango llega a 2.
## a)
- Menores de orden 2: $m^2-1$, $m^2-m$ y $m-m^2$. El primero se anula en $\pm1$ y los otros, en 0 y en 1.
- Solo se anulan todos a la vez en $m=1$.
= Determinado, con solución $(0,0)$, si $m\neq1$; indeterminado si $m=1$.
## b)
- Las tres ecuaciones son $x+y=0$.
= $x=\lambda$, $y=-\lambda$
! Decir que con $m=-1$ es indeterminado por mirar solo las dos primeras ecuaciones.
# 2.16.3
Dados el punto $P(1,2,-1)$ y las rectas:
$$r\equiv\begin{cases}x+y-z=4\\x-y-3z=-2\end{cases};\quad s\equiv\begin{cases}x=2\\y=-3\end{cases}$$
se pide:
a) (1 punto) Calcular la mínima distancia entre $r$ y $s$.
b) (1 punto) Determinar el punto $P'$ simétrico de $P$ respecto de $r$.
c) (1 punto) Determinar los puntos de la recta $r$ que equidistan de los planos $XY$ e $YZ$.
~ Distancia, simétrico y puntos que equidistan | distancias proyecciones rectas
> La distancia al plano $XY$ es $|z|$ y al plano $YZ$, $|x|$: en c) no hace falta ninguna fórmula.
## a)
- $r$: $(1+2t,\,3-t,\,t)$. $s$: punto $(2,-3,0)$ y dirección $(0,0,1)$.
- $(2,-1,1)\times(0,0,1)=(-1,-2,0)$ y $(1,-6,0)*(-1,-2,0)=11$.
= $\frac{11}{\sqrt5}\approx4.92$
## b)
- Pie $M$ de la perpendicular: $(2t,\,1-t,\,t+1)*(2,-1,1)=6t=0$, $M(1,3,0)$.
- $P'=2M-P$.
= $P'(1,4,1)$
## c)
- $|t|=|1+2t|$: $t=-1$ o $t=-\frac13$.
= $(-1,4,-1)$ y $\left(\frac13,\frac{10}3,-\frac13\right)$
! Quitar los valores absolutos y perder uno de los dos puntos.
# 3.16.2
Hallar
a) (1 punto) $\displaystyle\lim_{x->0}\frac{\sqrt{1+\sin x}-\sqrt{1-\sin x}}x$.
b) (1 punto) $\displaystyle\int(3x+5)\cos x\,dx$.
c) (1 punto) Los intervalos de crecimiento y decrecimiento y los extremos relativos de la función
$$f(x)=\frac{ex-e^x}x$$
~ Límite, integral y monotonía | limites tecnicas-integracion monotonia
> En c), $f(x)=e-\frac{e^x}x$: la constante $e$ no cuenta al derivar.
## a)
- Con el conjugado: $\frac{2\sin x}{x\left(\sqrt{1+\sin x}+\sqrt{1-\sin x}\right)}$, y $\frac{\sin x}x->1$.
= $\frac22=1$
## b)
- Por partes, con $u=3x+5$: $(3x+5)\sin x-\int3\sin x\,dx$.
= $(3x+5)\sin x+3\cos x+C$
## c)
- $f'(x)=-\frac{xe^x-e^x}{x^2}=\frac{(1-x)e^x}{x^2}$, con el signo de $1-x$. En $x=0$ no está definida.
= Crece en $(-\infty,0)$ y $(0,1)$; decrece en $(1,+\infty)$. Máximo relativo en $(1,0)$.
! Escribir que crece en $(-\infty,1)$: en 0 no hay función.
%f 2 | exp(1)-exp(x)/x | | -4 3.6 -7 9
# 1.16.4
a) (2 puntos) Discutir, según los valores de $m$, el sistema de ecuaciones siguiente:
$$\begin{cases}4x+3y+(m-1)z=0\\x-2y+mz=1\\5x+my+z=1\end{cases}$$
b) (1 punto) Resolver el sistema anterior para el caso $m=1$.
~ Discusión con dos valores especiales | discusion sistemas
> Con $m=1$ se ve que la tercera ecuación es la suma de las otras dos.
## a)
- $|A|=\D{4 3 m-1;1 -2 m;5 m 1}=-3m^2+24m-21=-3(m-1)(m-7)$.
- Si $m=1$: primera más segunda da la tercera.
- Si $m=7$: con $x=1+2y-7z$, la primera da $y-2z=-\frac4{11}$ y la tercera, $y-2z=-\frac4{17}$.
= Determinado si $m\neq1$ y $m\neq7$; indeterminado si $m=1$; incompatible si $m=7$.
## b)
- $4x+3y=0$ y $x-2y+z=1$. Con $x=3\lambda$, $y=-4\lambda$ y $z=1-3\lambda-8\lambda$.
= $x=3\lambda$, $y=-4\lambda$, $z=1-11\lambda$
! Dar un solo valor de $m$ por no resolver la ecuación de segundo grado completa.
# 2.16.4
a) (1 punto) Dados los vectores $\vec u=(2,3,4)$, $\vec v=(-1,-1,-1)$ y $\vec w=(-1,\lambda,-5)$, encontrar los valores de $\lambda$ que hacen que el paralelepípedo $P$ generado por $\vec u$, $\vec v$ y $\vec w$ tenga volumen 6.
b) (1 punto) Obtener la ecuación de la recta incluida en el plano $z=0$, con dirección perpendicular a $\vec u=(2,-1,4)$ y que pasa por el punto $(1,1,0)$.
~ Volumen con parámetro y una recta en el suelo | areas-volumenes productos rectas
> El volumen es el valor absoluto del determinante: hay que igualarlo a 6 y a $-6$.
## a)
- $\D{2 3 4;-1 -1 -1;-1 \lambda -5}=-2\lambda-6$.
- $-2\lambda-6=6$ da $\lambda=-6$; $-2\lambda-6=-6$ da $\lambda=0$.
= $\lambda=-6$ y $\lambda=0$
## b)
- Dirección $(a,b,0)$ con $2a-b=0$: $(1,2,0)$.
= $(x,y,z)=(1+\lambda,\,1+2\lambda,\,0)$
! Usar $\frac16$ del determinante: eso es para el tetraedro.
# 2.16.5
Dados el plano $\pi\equiv x-2y+2z+1=0$ y la superficie esférica $(x-1)^2+(y-1)^2+(z-2)^2=9$, hallar los planos tangentes a la esfera que son paralelos al plano $\pi$.
~ Planos tangentes a una esfera | planos distancias
> Un plano es tangente si su distancia al centro es igual al radio.
- Centro $(1,1,2)$ y radio 3. Planos paralelos a $\pi$: $x-2y+2z+D=0$.
- $\frac{|1-2+4+D|}3=3$: $|D+3|=9$, $D=6$ o $D=-12$.
= $x-2y+2z+6=0$ y $x-2y+2z-12=0$
! Tomar 9 como radio: es el radio al cuadrado.
# 3.16.3
Dada la función
$$f(x)=\frac x{x^2-4}+\frac{\ln(x+1)}{x+1}$$
donde $\ln$ denota logaritmo neperiano, se pide:
a) (1,5 puntos) Determinar el dominio de $f$ y sus asíntotas.
b) (0,75 puntos) Calcular la recta tangente a la curva $y=f(x)$ en $x=0$.
c) (0,75 puntos) Calcular $\displaystyle\int f(x)\,dx$.
~ Una suma de dos funciones | funciones limites derivadas tecnicas-integracion
> El logaritmo obliga a $x>-1$: el $-2$ que anula el otro denominador ya queda fuera.
## a)
- $x+1>0$ y $x\neq\pm2$. En 2, $\frac x{x^2-4}->\pm\infty$. En $-1^+$, $\frac{\ln(x+1)}{x+1}->-\infty$.
- En $+\infty$ los dos sumandos tienden a 0.
= Dominio $(-1,2)\cup(2,+\infty)$; verticales $x=-1$ y $x=2$; horizontal $y=0$ hacia $+\infty$.
## b)
- $f'(x)=\frac{-x^2-4}{(x^2-4)^2}+\frac{1-\ln(x+1)}{(x+1)^2}$: $f'(0)=-\frac14+1$. $f(0)=0$.
= $y=\frac34x$
## c)
- En el primer sumando, arriba está la mitad de la derivada de abajo; en el segundo, $\frac1{x+1}$ es la derivada del logaritmo.
= $\frac12\ln|x^2-4|+\frac12\ln^2(x+1)+C$
! Poner $x=-2$ como asíntota.
%f 1 | x/(x^2-4)+ln(x+1)/(x+1) ; -.9999 ; 60 | 3*x/4 | -2 7 -5 6
# 1.16.5
Dadas las matrices:
$$A=\M{0 0 1;0 1 0;1 0 0},\quad B=\M{3 0 0;0 3 0;0 0 3}$$
se pide:
a) (1 punto) Calcular $A^{15}$ y $A^{20}$
b) (1 punto) Resolver la ecuación matricial $6X=B-3AX$, donde $X$ es una matriz cuadrada de orden 3.
~ Una matriz que se deshace a sí misma | potencias ecmatriciales inversa
> $A$ intercambia la primera y la tercera fila. Hacerlo dos veces deja todo como estaba.
## a)
- $A^2=I$: las potencias pares son $I$ y las impares, $A$.
= $A^{15}=A$ y $A^{20}=I$
## b)
- $6X+3AX=3I$, es decir, $(2I+A)X=I$ y $X=(2I+A)^{-1}$.
- $2I+A=\M{2 0 1;0 3 0;1 0 2}$, de determinante 9.
= $X=\frac13\M{2 0 -1;0 1 0;-1 0 2}$
! Escribir $(6+3A)X$: un número no se puede sumar a una matriz, hace falta $6I$.
# 1.16.6
Dadas las matrices: $A=\M{1 2 3;0 t 2;3 -1 t}$ e $I=\M{1 0 0;0 1 0;0 0 1}$ se pide:
a) (1,25 puntos) Hallar el rango de $A$ en función de $t$.
b) (0,75 puntos) Calcular $t$ para que $\det(A-tI)=0$.
~ Rango con parámetro | rango determinantes
> En $A-tI$ dos de los elementos de la diagonal se hacen 0: conviene desarrollar por la segunda fila.
## a)
- $|A|=t^2+2+12-9t=t^2-9t+14=(t-2)(t-7)$.
- Si $t=2$ o $t=7$, $\D{1 3;0 2}=2\neq0$.
= Rango 3 si $t\neq2$ y $t\neq7$; rango 2 si $t=2$ o $t=7$.
## b)
- $\D{1-t 2 3;0 0 2;3 -1 0}=-2\left(-(1-t)-6\right)=-2(t-7)$.
= $t=7$
! Restar $t$ a todos los elementos: solo se resta en la diagonal.
# 2.16.6
Dados el punto $P(-4,6,6)$, el origen de coordenadas $O$, y la recta $r\equiv\begin{cases}x=-4+4\lambda\\y=8+3\lambda\\z=-2\lambda\end{cases}$ se pide:
a) (1 punto) Determinar un punto $Q$ de la recta $r$, de modo que su proyección $Q'$ sobre $\overline{OP}$ sea el punto medio de este segmento.
b) (1 punto) Determinar la distancia de $P$ a $r$.
c) (1 punto) ¿Existe algún punto $R$ de la recta $r$, de modo que los puntos $O$, $P$ y $R$ estén alineados? En caso afirmativo, encontrar el punto (o los puntos) con esa propiedad o, en caso negativo, justificar la no existencia.
~ Un punto que se proyecta en el centro | proyecciones distancias posiciones
> Los puntos que se proyectan en el centro de $OP$ forman el plano mediador del segmento.
## a)
- Punto medio $(-2,3,3)$. Plano perpendicular a $OP$ por él: $-2x+3y+3z=22$.
- $8-8\lambda+24+9\lambda-6\lambda=22$: $\lambda=2$.
= $Q(4,14,-4)$
## b)
- $A(-4,8,0)$ está en $r$: $\vec{AP}=(0,-2,6)$ y $(0,-2,6)\times(4,3,-2)=(-14,24,8)$.
= $\frac{\sqrt{836}}{\sqrt{29}}\approx5.37$
## c)
- Los puntos de la recta $OP$ son $k(-2,3,3)$: tienen iguales la segunda y la tercera coordenada.
- En $r$, $8+3\lambda=-2\lambda$ da $\lambda=-\frac85$: el punto $\left(-\frac{52}5,\frac{16}5,\frac{16}5\right)$. No es proporcional a $(-2,3,3)$.
= No existe: $r$ y la recta $OP$ no se cortan.
! Usar solo dos de las tres coordenadas en c).
# 3.16.4
Dada la función
$$f(x)=\begin{cases}\dfrac{\sin x}x&\text{si }x<0\\xe^x+1&\text{si }x>=0\end{cases}$$
Se pide:
a) (1 punto) Estudiar la continuidad de $f$.
b) (1 punto) Estudiar la derivabilidad de $f$ y calcular $f'$ donde sea posible.
c) (1 punto) Calcular $\displaystyle\int_1^3f(x)\,dx$.
~ Seno partido por equis y una exponencial | continuidad derivabilidad tecnicas-integracion
> Los dos trozos se juntan en el valor 1, pero uno llega horizontal y el otro sale con pendiente 1.
## a)
- $\lim_{x->0^-}\frac{\sin x}x=1$ y $f(0)=0*e^0+1=1$.
= Continua en $\mathbb{R}$.
## b)
- Por la izquierda, $\lim\frac{x\cos x-\sin x}{x^2}=\lim\frac{-x\sin x}{2x}=0$. Por la derecha, $(x+1)e^x->1$.
= $f'(x)=\begin{cases}\frac{x\cos x-\sin x}{x^2}&\text{si }x<0\\(x+1)e^x&\text{si }x>0\end{cases}$; no es derivable en 0.
## c)
- $\left[(x-1)e^x+x\right]_1^3=2e^3+3-1$.
= $2e^3+2\approx42.17$
! Olvidar integrar el 1.
%f 1 | sin(x)/x ; -60 ; -.00001 & x*exp(x)+1 ; 0 ; 9 | | -8 1.4 -.6 4.4
# 1.16.7
Dadas las matrices: $L=\M{1 0 0;1 3 0;-1 -1 1}$ e $I=\M{1 0 0;0 1 0;0 0 1}$, se pide:
a) (1 punto) Calcular la matriz inversa de $L$.
b) (1 punto) Buscar la matriz $A$, tal que $LAL^t=I$, donde $L^t$ es la traspuesta de $L$.
~ Una matriz triangular y su traspuesta | inversa ecmatriciales
> La inversa de la traspuesta es la traspuesta de la inversa: con a) ya está hecho lo difícil.
## a)
- $|L|=3$, el producto de la diagonal.
= $L^{-1}=\frac13\M{3 0 0;-1 1 0;2 1 3}$
## b)
- $A=L^{-1}(L^t)^{-1}=L^{-1}(L^{-1})^t=\frac19\M{3 0 0;-1 1 0;2 1 3}\M{3 -1 2;0 1 1;0 0 3}$.
= $A=\frac19\M{9 -3 6;-3 2 -1;6 -1 14}$
! Escribir $A=(LL^t)^{-1}$: al invertir el producto cambia el orden y sale otra matriz.
# 1.16.8
Dada la matriz $A=\M{m -2 0;0 -2 0;0 1 m}$, se pide:
a) (1 punto) Estudiar el rango de $A$, según los valores de $m$, e indicar para qué valores de $m$ admite inversa la matriz $A$.
b) (1 punto) Sin calcular $A^{-1}$, hallar $m$ para que $\det(A)=\det(4A^{-1})$.
~ Rango y determinantes con parámetro | rango determinantes inversa
> $\det(4A^{-1})=\frac{4^3}{\det(A)}$: la ecuación se convierte en $\det(A)^2=64$.
## a)
- $|A|=-2m^2$.
- Si $m=0$, la primera y la tercera columna son nulas: solo queda una columna.
= Rango 3 si $m\neq0$, y entonces admite inversa; rango 1 si $m=0$.
## b)
- $|A|^2=64$: $4m^4=64$, $m^4=16$.
= $m=2$ y $m=-2$
! Escribir rango 2 cuando $m=0$ sin mirar la matriz.
# 2.16.7
Dados la recta $r\equiv\begin{cases}x-y+az=0\\ay-z=4\end{cases}$, con $a\in\mathbb{R}$, y el plano $\pi\equiv x+y+z-2=0$, se pide:
a) (1 punto) Hallar todos los valores de $a$ para los que la recta $r$ es paralela al plano $\pi$.
b) (1 punto) Para $a=2$, determinar la distancia de la recta $r$ al plano $\pi$.
c) (1 punto) Para $a=1$, hallar el seno del ángulo que forman $r$ y $\pi$.
~ Recta con parámetro y un plano | posiciones distancias angulos
> Si la recta es paralela, todos sus puntos están a la misma distancia: vale con uno cualquiera.
## a)
- Dirección: $(1,-1,a)\times(0,a,-1)=(1-a^2,\,1,\,a)$. Con $(1,1,1)$: $2+a-a^2=0$, $a=2$ o $a=-1$.
- El punto $(4a,0,-4)$ de $r$ da $4a-6$ en el plano, que no es 0 en ninguno de los dos casos.
= $a=2$ y $a=-1$
## b)
- $(8,0,-4)$: $\frac{|8-4-2|}{\sqrt3}$.
= $\frac2{\sqrt3}\approx1.15$
## c)
- Dirección $(0,1,1)$: $\sin\alpha=\frac2{\sqrt2*\sqrt3}$.
= $\frac{\sqrt6}3\approx0.816$
! No comprobar que la recta está fuera del plano.
# 3.16.5
a) (2 puntos) Determinar los valores $a$, $b$, $c$ para que la función
$$f(x)=\begin{cases}-1&\text{si }x=0\\ax-b&\text{si }0<x<=1\\x^2+bx+c&\text{si }1<x<=2\end{cases}$$
sea continua en el intervalo $[0,2]$ y derivable en $(0,2)$.
b) (1 punto) Aplicar, si es posible, el Teorema del Valor Medio a la función $g(x)=x^2+x$ en el intervalo $[1,2]$ y calcular, en tal caso, un punto de dicho intervalo en el que $g'(x)$ tome el valor predicho por el Teorema del Valor Medio.
~ Tres parámetros y el valor medio | continuidad derivabilidad teoremas
> Tres condiciones para tres letras: continua en 0, continua en 1 y derivable en 1.
## a)
- En 0: $\lim_{x->0^+}(ax-b)=-b=-1$, $b=1$.
- En 1, derivadas iguales: $a=2+b=3$. Valores iguales: $a-b=1+b+c$, es decir, $2=2+c$.
= $a=3$, $b=1$, $c=0$
## b)
- $g$ es un polinomio: continua en $[1,2]$ y derivable en $(1,2)$.
- $\frac{g(2)-g(1)}{2-1}=6-2=4$ y $g'(x)=2x+1=4$.
= $x=\frac32$
! Exigir también derivabilidad en 0: solo se pide en $(0,2)$.
%f 0 | 3*x-1 ; 0 ; 1 & x^2+x ; 1 ; 2 | | -.6 2.6 -1.8 6.6
%f 1 | x^2+x | 4*x-9/4 | -.4 2.8 -2 8
# 1.16.9
a) (2 puntos) Discutir el sistema de ecuaciones $\begin{cases}2x+y=5\\x+my=7\\x-y=4\end{cases}$, en función de los valores del parámetro $m$ y hallar la solución del sistema anterior en los casos en los que esta sea única.
b) (1 punto) Encontrar el valor o valores de $k$ que hacen incompatible el sistema
$$\begin{cases}x-y+kz=2\\kx-ky+4z=-4\end{cases}$$
~ Más ecuaciones que incógnitas, y al revés | discusion sistemas
> En a), dos ecuaciones sin parámetro ya fijan $x$ e $y$: la tercera solo puede cumplirse o no.
## a)
- $2x+y=5$ y $x-y=4$ dan $x=3$ e $y=-1$. En la segunda, $3-m=7$.
= Si $m=-4$, compatible determinado con $x=3$, $y=-1$; si $m\neq-4$, incompatible.
## b)
- Los coeficientes son proporcionales si $\frac k1=\frac4k$, es decir, $k=\pm2$.
- Si $k=2$: la segunda es $x-y+2z=-2$ y la primera pide 2. Si $k=-2$: la segunda es la primera por $-2$.
= $k=2$
! Dar también $k=-2$ sin comprobar el término independiente.
# 2.16.8
Dadas las rectas $r\equiv\begin{cases}x=3+\lambda\\y=2-2\lambda\\z=3+3\lambda\end{cases}$ y $s\equiv\dfrac{x+1}2=y-5=-(z+2)$, se pide:
a) (1 punto) Estudiar la posición relativa de $r$ y $s$.
b) (1 punto) Determinar la ecuación de la recta que pasa por el punto $P(1,6,-3)$, está contenida en el plano que determinan $r$ y $s$ y es perpendicular a $r$.
~ Una recta dentro de un plano | posiciones productos rectas
> La recta de b) es perpendicular a $r$ y también al normal del plano: su dirección es otro producto vectorial.
## a)
- Direcciones $(1,-2,3)$ y $(2,1,-1)$, no proporcionales. Su producto vectorial es $\vec n=(-1,7,5)$.
- Entre $(3,2,3)$ y $(-1,5,-2)$: $(-4,3,-5)*\vec n=4+21-25=0$.
= Se cortan en un punto.
## b)
- $P$ está en el plano, porque está en $r$ ($\lambda=-2$).
- Dirección: $\vec n\times(1,-2,3)=(31,8,-5)$.
= $(x,y,z)=(1+31\lambda,\,6+8\lambda,\,-3-5\lambda)$
! Leer la dirección de $s$ como $(2,1,1)$: el signo menos afecta a la $z$.
# 2.16.9
Dados el plano $\pi\equiv x+y-z+1=0$ y la recta $r\equiv(x,y,z)=(0,0,1)+\lambda(2,1,0)$, se pide:
a) (0,5 puntos) Hallar la ecuación del plano que pasa por el punto $P(1,0,-1)$ y es paralelo a $\pi$.
b) (1 punto) Determinar la distancia del origen de coordenadas a la recta $r$.
c) (0,5 puntos) Determinar la distancia del origen de coordenadas al plano $\pi$.
~ Plano paralelo y dos distancias | planos distancias
> La recta va a altura constante $z=1$ y pasa justo por encima del origen: la distancia se puede adivinar.
## a)
- $x+y-z=1+0+1$.
= $x+y-z-2=0$
## b)
- $(0,0,1)\times(2,1,0)=(-1,2,0)$: $\frac{\sqrt5}{\sqrt5}$.
= $1$
## c)
- $\frac{|1|}{\sqrt3}$.
= $\frac{\sqrt3}3\approx0.577$
! Olvidar el término independiente en c).
# 3.16.6
Dada la función $f(x)=x^2e^{-x}$, se pide:
a) (1 punto) Determinar su dominio, asíntotas y cortes con los ejes.
b) (1 punto) Calcular su derivada, intervalos de crecimiento y decrecimiento y extremos relativos.
c) (1 punto) Determinar los puntos de inflexión y dibujar la curva $y=f(x)$.
~ Estudio completo de $x^2e^{-x}$ | limites monotonia curvatura representacion
> $x^2$ y $e^{-x}$ nunca son negativos: la curva no baja del eje y solo lo toca en el origen.
## a)
- $\lim_{x->+\infty}\frac{x^2}{e^x}=0$ (L'Hôpital dos veces) y $\lim_{x->-\infty}x^2e^{-x}=+\infty$.
= Dominio $\mathbb{R}$; horizontal $y=0$, solo hacia $+\infty$; corta a los ejes en $(0,0)$.
## b)
- $f'(x)=(2x-x^2)e^{-x}=x(2-x)e^{-x}$.
= Decrece en $(-\infty,0)$ y $(2,+\infty)$; crece en $(0,2)$. Mínimo relativo en $(0,0)$ y máximo relativo en $\left(2,\frac4{e^2}\right)$.
## c)
- $f''(x)=(x^2-4x+2)e^{-x}=0$ en $x=2\pm\sqrt2$, y cambia de signo en los dos.
= Puntos de inflexión en $x=2-\sqrt2\approx0.59$ e $x=2+\sqrt2\approx3.41$, con alturas 0,19 y 0,38.
! Dibujar la asíntota también por la izquierda.
%f 1 | x^2*exp(-x) | | -1.4 7 -.3 1.6
%f 2 | x^2*exp(-x) | | -1.4 7 -.3 1.6
`);
