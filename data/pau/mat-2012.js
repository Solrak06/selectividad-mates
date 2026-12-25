PAU('mat', String.raw`
# 1.13.8
Dado el sistema de ecuaciones lineales
$$\begin{cases}3x+ay+4z=6\\x+(a+1)y+z=3\\(a-1)x-ay-3z=-3\end{cases}$$
se pide:
a) (2 puntos) Discutir el sistema según los valores de $a$.
b) (1 punto) Resolverlo para $a=-1$.
~ Discusión con un valor fraccionario | discusion sistemas
> Primera más tercera quita la $y$: queda $(a+2)x+z=3$.
## a)
- $|A|=\D{3 a 4;1 a+1 1;a-1 -a -3}=-3a^2-8a-5=-(a+1)(3a+5)$.
- Si $a=-1$: primera más tercera es $x+z=3$, que es la segunda.
- Si $a=-\frac53$: la primera, más cinco veces la segunda, más tres veces la tercera da $0=12$.
= Determinado si $a\neq-1$ y $a\neq-\frac53$; indeterminado si $a=-1$; incompatible si $a=-\frac53$.
## b)
- $x=3-z$ y, en la primera, $y=3x+4z-6=3+z$.
= $x=3-\lambda$, $y=3+\lambda$, $z=\lambda$
! Dejar sin estudiar $a=-\frac53$ por ser una fracción.
# 2.13.9
Se dan la recta $r$ y el plano $\pi$, mediante
$$r\equiv\frac{x-4}2=\frac{y-1}{-1}=\frac{z-2}3,\quad\pi\equiv2x+y-2z-7=0$$
Obtener los puntos de la recta cuya distancia al plano es igual a uno.
~ Puntos a distancia uno de un plano | distancias rectas
> Habrá dos puntos, uno a cada lado del plano: salen del valor absoluto.
- Punto de $r$: $(4+2t,\,1-t,\,2+3t)$. En la ecuación del plano da $-2-3t$, y el módulo del normal es 3.
- $\frac{|-2-3t|}3=1$: $t=\frac13$ o $t=-\frac53$.
= $\left(\frac{14}3,\frac23,3\right)$ y $\left(\frac23,\frac83,-3\right)$
! Quitar el valor absoluto y dar un solo punto.
# 2.13.10
Dadas las rectas
$$r\equiv\frac{x-1}2=\frac{y-2}2=\frac z{-2},\quad s\equiv\begin{cases}x+y=4\\2x+z=4\end{cases}$$
se pide:
a) (1,5 puntos) Hallar la ecuación del plano que pasa por $A(2,3,4)$ y es paralelo a las rectas $r$ y $s$.
b) (0,5 puntos) Determinar la ecuación de la recta que pasa por $B(4,-1,2)$ y es perpendicular al plano hallado anteriormente.
~ Un plano paralelo a dos rectas | planos rectas
> Las direcciones de las dos rectas son las del plano: su producto vectorial es el normal.
## a)
- $r$: dirección $(1,1,-1)$. $s$: $(x,\,4-x,\,4-2x)$, dirección $(1,-1,-2)$.
- $(1,1,-1)\times(1,-1,-2)=(-3,1,-2)$, o $(3,-1,2)$. Pasa por $A$: $6-3+8=11$.
= $3x-y+2z-11=0$
## b)
- La dirección es el normal del plano.
= $(x,y,z)=(4+3\lambda,\,-1-\lambda,\,2+2\lambda)$
! Leer la dirección de $s$ en los coeficientes de sus ecuaciones.
# 3.13.10
Dada la función
$$f(x)=\begin{cases}3x+A&\text{si }x<=3\\-4+10x-x^2&\text{si }x>3\end{cases}$$
se pide:
a) (1 punto) Hallar el valor de $A$ para que $f(x)$ sea continua. ¿Es derivable para ese valor de $A$?
b) (1 punto) Hallar los puntos en los que $f'(x)=0$.
c) (1 punto) Hallar el máximo absoluto y el mínimo absoluto de $f(x)$ en el intervalo $[4,8]$.
~ Una recta y una parábola | continuidad derivabilidad optimizacion
> El intervalo $[4,8]$ está entero en el segundo trozo: $A$ no influye en c).
## a)
- $f(3)=9+A$ y por la derecha $-4+30-9=17$.
- Derivadas laterales en 3: por la izquierda, 3; por la derecha, $10-6=4$.
= $A=8$; no es derivable en $x=3$.
## b)
- En el primer trozo la derivada vale 3. En el segundo, $10-2x=0$.
= Solo en $x=5$.
## c)
- $f(4)=20$, $f(5)=21$ y $f(8)=12$.
= Máximo absoluto 21, en $x=5$; mínimo absoluto 12, en $x=8$.
! Mirar solo el punto donde se anula la derivada y olvidar los extremos del intervalo.
%f 0 | 3*x+8 ; -30 ; 3 & -4+10*x-x^2 ; 3 ; 30 | | -3 10.5 -8 25
%f 2 | -4+10*x-x^2 ; 4 ; 8 | | -1 10 -4 25
# 1.13.9
Sean $\vec a$, $\vec b$, $\vec c$ y $\vec d\in\mathbb{R}^3$, vectores columna. Si
$$\det(\vec a,\vec b,\vec d)=-1,\quad\det(\vec a,\vec c,\vec d)=3,\quad\det(\vec b,\vec c,\vec d)=-2$$
calcular razonadamente el determinante de las siguientes matrices:
a) (0,5 puntos) $\det(\vec a,3\vec d,\vec b)$.
b) (0,75 puntos) $\det(\vec a-\vec b,\vec c,-\vec d)$.
c) (0,75 puntos) $\det(\vec d+3\vec b,2\vec a,\vec b-3\vec a+\vec d)$
~ Jugar con las columnas | determinantes
> Tres reglas bastan: sacar un factor, cambiar dos columnas (cambia el signo) y repartir una suma.
## a)
- $3\det(\vec a,\vec d,\vec b)=-3\det(\vec a,\vec b,\vec d)$.
= $3$
## b)
- $-\left(\det(\vec a,\vec c,\vec d)-\det(\vec b,\vec c,\vec d)\right)=-(3+2)$.
= $-5$
## c)
- Sale el 2 y el $-3\vec a$ se puede quitar: $2\det(\vec d+3\vec b,\vec a,\vec b+\vec d)$.
- Repartiendo, solo quedan $\det(\vec d,\vec a,\vec b)=-1$ y $3\det(\vec b,\vec a,\vec d)=3$.
= $2(-1+3)=4$
! Olvidar un cambio de signo al ordenar las columnas.
# 1.13.10
Dado el sistema de ecuaciones lineales:
$$\begin{cases}x-2z=2\\ax-y+z=-8\\2x+az=4\end{cases}$$
se pide:
a) Discutir el sistema según los valores de $a$.
b) Resolverlo para $a=-5$.
% revisado: los puntos de los apartados suman 3 y el problema vale 2; se dejan fuera
~ Una y que solo sale una vez | discusion sistemas
> La $y$ solo está en la segunda ecuación: la discusión depende de las otras dos.
## a)
- Desarrollando por la columna de la $y$: $|A|=-\D{1 -2;2 a}=-(a+4)$.
- Si $a=-4$: la tercera es el doble de la primera, también a la derecha.
= Determinado si $a\neq-4$; indeterminado si $a=-4$.
## b)
- $x=2+2z$ en $2x-5z=4$: $z=0$ y $x=2$. De la segunda, $y=-10+0+8$.
= $x=2$, $y=-2$, $z=0$
! Dar $a=-4$ como incompatible sin mirar el lado derecho.
# 2.13.11
Dado el punto $P(2,1,-1)$, se pide:
a) (0,5 puntos) Hallar el punto $P'$ simétrico de $P$ respecto del punto $Q(3,0,2)$.
b) (1,25 puntos) Hallar el punto $P''$ simétrico de $P$ respecto de la recta $r\equiv x-1=y-1=z$.
c) (1,25 puntos) Hallar el punto $P'''$ simétrico de $P$ respecto del plano $\pi\equiv x+y+z=3$.
~ Tres simetrías del mismo punto | proyecciones rectas planos
> Las tres se acaban igual: con el punto medio $M$, el simétrico es $2M-P$. Solo cambia cómo se encuentra $M$.
## a)
- $M$ es el propio $Q$: $2Q-P$.
= $P'(4,-1,5)$
## b)
- Punto de $r$: $(1+t,\,1+t,\,t)$. El vector desde $P$, $(t-1,\,t,\,t+1)$, por $(1,1,1)$: $3t=0$. $M(1,1,0)$.
= $P''(0,1,1)$
## c)
- Perpendicular por $P$: $(2+t,\,1+t,\,-1+t)$. En el plano, $2+3t=3$, $t=\frac13$. El simétrico está en $t=\frac23$.
= $P'''\left(\frac83,\frac53,-\frac13\right)$
! Dar la proyección $M$ como si fuera el simétrico.
# 3.13.11
Dada la función $f(x)=x^2\sin x$, se pide:
a) (1 punto) Determinar, justificando la respuesta, si la ecuación $f(x)=0$ tiene alguna solución en el intervalo abierto $(\pi/2,\pi)$.
b) (1 punto) Calcular la integral de $f$ en el intervalo $[0,\pi]$.
c) (1 punto) Obtener la ecuación de la recta normal a la gráfica de $y=f(x)$ en el punto $(\pi,f(\pi))$. Recuérdese que la recta normal es la recta perpendicular a la recta tangente en dicho punto.
~ Por partes dos veces | teoremas tecnicas-integracion definida derivadas
> En $(\pi/2,\pi)$ el seno es positivo y $x^2$ también: ahí el producto no puede ser 0.
## a)
- $x^2>0$ y $\sin x>0$ en todo el intervalo abierto.
= No tiene ninguna solución en $(\pi/2,\pi)$.
## b)
- Por partes dos veces: $\int x^2\sin x\,dx=-x^2\cos x+2x\sin x+2\cos x$.
- En $\pi$ vale $\pi^2-2$ y en 0, 2.
= $\pi^2-4\approx5.8696$
## c)
- $f(\pi)=0$. $f'(x)=2x\sin x+x^2\cos x$ y $f'(\pi)=-\pi^2$. La normal tiene pendiente $\frac1{\pi^2}$.
= $y=\frac{x-\pi}{\pi^2}$
! Dar la tangente en vez de la normal.
%f 1 | x^2*sin(x) | | -1 4.4 -5 6
%area 1 0 pi pi^2-4
# 1.13.1
Dado el sistema lineal de ecuaciones:
$$\begin{cases}x+y+2z=2\\-3x+2y+3z=-2\\2x+my-5z=-4\end{cases}$$
se pide:
a) (2 puntos) Discutir el sistema según los valores de $m$.
b) (1 punto) Resolverlo para $m=1$.
~ La suma de las tres ecuaciones | discusion sistemas
> Al sumar las tres, $x$ y $z$ desaparecen: queda $(m+3)y=-4$, y ahí está toda la discusión.
## a)
- $|A|=\D{1 1 2;-3 2 3;2 m -5}=-9m-27=-9(m+3)$.
- Si $m=-3$: la suma de las tres da $0=-4$.
= Determinado si $m\neq-3$; incompatible si $m=-3$.
## b)
- La suma da $4y=-4$: $y=-1$. Quedan $x+2z=3$ y $-3x+3z=0$: $x=z=1$.
= $x=1$, $y=-1$, $z=1$
! Dar $m=-3$ como indeterminado por no mirar el lado derecho.
# 2.13.1
Dados los puntos $A(1,-1,2)$, $B(2,0,-1)$, $C(0,1,3)$, se pide:
a) (2 puntos) Hallar todos los puntos que equidistan de $A$, $B$ y $C$. ¿Cuáles de ellos pertenecen al plano $\pi:2x+2y+2z+1=0$?
b) (1 punto) Hallar la ecuación del plano que pasa por $A$, $B$ y $C$.
~ Puntos a la misma distancia de otros tres | planos rectas distancias
> Los que equidistan de dos puntos forman un plano; los que equidistan de tres, la recta donde se cortan dos de esos planos.
## a)
- Igualando distancias a $A$ y $B$: $2x+2y-6z+1=0$. A $A$ y $C$: $x-2y-z+2=0$.
- Dirección: $(1,1,-3)\times(1,-2,-1)=(-7,-2,-3)$.
- Con $\pi$: restando la primera, $8z=0$. Quedan $2x+2y=-1$ y $x-2y=-2$.
= La recta $\left(-1+7\lambda,\,\frac12+2\lambda,\,3\lambda\right)$. En $\pi$ solo está $\left(-1,\frac12,0\right)$.
## b)
- $\overrightarrow{AB}\times\overrightarrow{AC}=(1,1,-3)\times(-1,2,1)=(7,2,3)$.
= $7x+2y+3z-11=0$
! Buscar un solo punto que equidiste: hay toda una recta.
# 3.13.1
Halla el valor de $\lambda$ para que la función
$$f(x)=\begin{cases}\dfrac{e^{\lambda x^2}-1}{3x^2}&\text{si }x>0\\\dfrac{\sin2x}x&\text{si }x<=0\end{cases}$$
sea continua. Razonar la respuesta.
~ Dos indeterminaciones que se igualan | continuidad limites
> Los dos trozos dan $\frac00$ en 0: se calculan los dos límites y se igualan.
- Por la izquierda: $\frac{\sin2x}x->2$ (L'Hôpital: $\frac{2\cos2x}1$).
- Por la derecha: $\frac{2\lambda xe^{\lambda x^2}}{6x}=\frac{\lambda e^{\lambda x^2}}3->\frac\lambda3$.
- $\frac\lambda3=2$. En $x=0$ la fórmula no se puede calcular: se toma como valor ese límite, $f(0)=2$.
= $\lambda=6$
! Escribir $\frac{\sin2x}x->1$: el 2 de dentro cuenta.
%f 0 | (exp(6*x^2)-1)/(3*x^2) ; 0.0001 ; 3 & sin(2*x)/x ; -60 ; -0.0001 | | -8 1.2 -1.4 7
# 3.13.2
Dado el polinomio $P(x)=x^3+ax^2+bx+c$, obtener los valores de $a$, $b$ y $c$ de modo que se verifiquen las condiciones siguientes:
* El polinomio $P(x)$ tenga extremos relativos en los puntos de abscisas $x=-1/3$, $x=-1$.
* La recta tangente a la gráfica de $P(x)$ en el punto $(0,P(0))$ sea $y=x+3$.
~ Un polinomio con condiciones | derivadas monotonia
> Si $P'$ se anula en dos puntos conocidos, ya se sabe entera: $3\left(x+\frac13\right)(x+1)$.
- $P'(x)=3x^2+4x+1$, que tiene que ser $3x^2+2ax+b$: $a=2$ y $b=1$.
- La tangente en 0 da $P(0)=3$, es decir, $c=3$, y $P'(0)=1$, que coincide con $b$.
= $a=2$, $b=1$, $c=3$
! Olvidar el 3 que multiplica a los factores de la derivada.
%f 0 | x^3+2*x^2+x+3 | x+3 | -2.6 1.4 -2 7
# 1.13.2
Dado el sistema:
$$\begin{cases}x+2y=1\\3x+y=-a\\-3x+2ay=7\end{cases}$$
se pide:
a) (1,5 puntos) Discutir el sistema según los valores del parámetro $a$.
b) (1,5 puntos) Resolver el sistema cuando sea compatible.
~ Tres rectas que han de coincidir | discusion sistemas
> Tres ecuaciones con dos incógnitas: lo normal es que no tenga solución, y se buscan las excepciones.
## a)
- $\D{1 2;3 1}=-5\neq0$: el rango de $A$ es 2.
- $|A^*|=\D{1 2 1;3 1 -a;-3 2a 7}=2a^2+12a-32=2(a-2)(a+8)$.
= Compatible determinado si $a=2$ o $a=-8$; incompatible en los demás casos.
## b)
- Con las dos primeras ecuaciones en cada caso.
= Si $a=2$: $x=-1$, $y=1$. Si $a=-8$: $x=3$, $y=-1$
! Escribir que si $|A^*|\neq0$ hay solución única: es justo al revés.
# 2.13.2
Dados los planos de ecuaciones:
$$\pi:x-2y+2z+4=0,\quad\pi':2x+2y-z-2=0$$
se pide:
a) (1 punto) Obtener la ecuación en forma continua de la recta que determinan.
b) (1 punto) Hallar todos los puntos que equidistan de $\pi$ y $\pi'$.
~ Los planos bisectores | rectas planos distancias
> Los dos normales miden 3: al igualar distancias, los denominadores se van.
## a)
- Sumadas: $3x+z+2=0$, $z=-2-3x$. En la primera, $y=-\frac52x$. Con $x=2t$: $(2t,\,-5t,\,-2-6t)$.
= $\frac x2=\frac y{-5}=\frac{z+2}{-6}$
## b)
- $\frac{|x-2y+2z+4|}3=\frac{|2x+2y-z-2|}3$: las dos expresiones son iguales u opuestas.
= Los puntos de los planos $x+4y-3z-6=0$ y $3x+z+2=0$.
! Quedarse con uno de los dos planos al quitar los valores absolutos.
# 2.13.3
Dadas las rectas
$$r:\frac{x+3}{-6}=\frac{y-9}4=\frac{z-8}4,\quad s:\frac{x-3}3=\frac{y-9}{-2}=\frac{z-8}{-2}$$
se pide:
a) (1 punto) Hallar la posición relativa de las rectas $r$ y $s$.
b) (1 punto) Hallar la distancia mínima entre $r$ y $s$.
~ Dos rectas paralelas | posiciones distancias
> $(-6,4,4)=-2(3,-2,-2)$: las direcciones son proporcionales. Falta ver si es la misma recta.
## a)
- De $(-3,9,8)$ a $(3,9,8)$ va $(6,0,0)$, que no es proporcional a $(3,-2,-2)$.
= Son paralelas y distintas.
## b)
- $(6,0,0)\times(3,-2,-2)=(0,12,-12)$. Distancia: $\frac{12\sqrt2}{\sqrt{17}}$.
= $\frac{12\sqrt{34}}{17}\approx4.12$ u
! Usar la fórmula de las rectas que se cruzan: con direcciones paralelas da $\frac00$.
% revisado: en la hoja, el último numerador de s es «x-8»; es z-8
# 3.13.3
Sabiendo que la función $F(x)$ tiene derivada $f(x)$ continua en el intervalo cerrado $[2,5]$, y, además, que:
$$F(2)=1,\quad F(3)=2,\quad F(4)=6,\quad F(5)=3,\quad f(3)=3\ \text{ y }\ f(4)=-1;$$
Hallar:
a) (0,5 puntos) $\displaystyle\int_2^5f(x)\,dx$
b) (1 punto) $\displaystyle\int_2^3(5f(x)-7)\,dx$
c) (1,5 puntos) $\displaystyle\int_2^4F(x)f(x)\,dx$.
~ La regla de Barrow sin fórmulas | definida
> $F$ es una primitiva de $f$: todo se resuelve con sus valores. $f(3)$ y $f(4)$ no hacen falta.
## a)
- $F(5)-F(2)=3-1$.
= $2$
## b)
- $5(F(3)-F(2))-7(3-2)=5-7$.
= $-2$
## c)
- $F(x)f(x)$ es la derivada de $\frac{F(x)^2}2$: $\frac{F(4)^2-F(2)^2}2=\frac{36-1}2$.
= $\frac{35}2$
! Usar en a) los valores de $f$ en lugar de los de $F$.
# 1.13.3
Dadas las matrices
$$A=\M{k k k^2;1 -1 k;2k -2 2},\quad B=\M{12;6;8},\quad C=\M{4;3;3},\quad X=\M{x;y;z}$$
se pide:
a) (1,5 puntos) Hallar el rango de $A$ en función de los valores de $k$.
b) (0,75 puntos) Para $k=2$, hallar, si existe, la solución del sistema $AX=B$.
c) (0,75 puntos) Para $k=1$, hallar, si existe, la solución del sistema $AX=C$.
~ Rango y dos sistemas | rango sistemas discusion
> En $k=1$ la tercera fila es el doble de la segunda: basta comparar 3 con el doble de 3.
## a)
- $|A|=4k^3-4k=4k(k-1)(k+1)$.
- En $k=0$, $k=1$ y $k=-1$ hay menores de orden 2 distintos de 0; por ejemplo, $\D{1 -1;0 -2}$, $\D{1 1;1 -1}$ y $\D{-1 -1;1 -1}$.
= Rango 3 si $k\neq0$, $k\neq1$ y $k\neq-1$; rango 2 en esos tres valores.
## b)
- $x+y+2z=6$, $x-y+2z=6$ y $2x-y+z=4$. Las dos primeras dan $y=0$.
- $x+2z=6$ y $2x+z=4$.
= $x=\frac23$, $y=0$, $z=\frac83$
## c)
- $x-y+z=3$ y $2x-2y+2z=3$ se contradicen.
= No existe: es incompatible.
! Dividir entre $k$ en a) y perder $k=0$.
# 2.13.4
Dados los puntos $P_1(1,3,-1)$, $P_2(a,2,0)$, $P_3(1,5,4)$ y $P_4(2,0,2)$, se pide:
a) (1 punto) Hallar el valor de $a$ para que los cuatro puntos estén en el mismo plano.
b) (1 punto) Hallar los valores de $a$ para que el tetraedro con vértices en $P_1$, $P_2$, $P_3$, $P_4$ tenga volumen igual a 7.
c) (1 punto) Hallar la ecuación del plano cuyos puntos equidistan de $P_1$ y de $P_3$.
~ Cuatro puntos y un volumen | areas-volumenes planos productos
> El mismo determinante contesta a dos preguntas: si vale 0, están en un plano; si no, da el volumen.
## a)
- $\D{a-1 -1 1;0 2 5;1 -3 3}=21a-28=0$.
= $a=\frac43$
## b)
- $\frac{|21a-28|}6=7$: $21a-28=42$ o $21a-28=-42$.
= $a=\frac{10}3$ y $a=-\frac23$
## c)
- Pasa por el punto medio, $\left(1,4,\frac32\right)$, y es perpendicular a $\overrightarrow{P_1P_3}=(0,2,5)$.
= $4y+10z-31=0$
! Perder la solución negativa del valor absoluto.
# 3.13.4
Hallar $a$, $b$, $c$ de modo que la función $f(x)=x^3+ax^2+bx+c$ alcance en $x=1$ un máximo relativo de valor 2, y tenga en $x=3$ un punto de inflexión.
~ Tres datos para tres letras | derivadas monotonia curvatura
> «Un máximo de valor 2 en $x=1$» son dos ecuaciones: $f(1)=2$ y $f'(1)=0$.
- $f''(3)=18+2a=0$: $a=-9$. $f'(1)=3+2a+b=0$: $b=15$. $f(1)=1-9+15+c=2$: $c=-5$.
- $f''(1)=6-18<0$: es un máximo.
= $a=-9$, $b=15$, $c=-5$
! Escribir $f(3)=0$ por la inflexión: es la segunda derivada la que se anula.
%f 0 | x^3-9*x^2+15*x-5 | | -.8 6.6 -34 14
# 3.13.5
Calcular razonadamente las siguientes integrales definidas:
a) (1 punto) $\displaystyle\int_0^\pi e^{2x}\cos x\,dx$
b) (1 punto) $\displaystyle\int_0^{\pi/2}\frac{\sin2x}{1+\cos^22x}\,dx$
~ Una integral cíclica y un arco tangente | tecnicas-integracion definida
> Con exponencial por coseno, integrar por partes dos veces devuelve la integral de partida: se despeja.
## a)
- $I=e^{2x}\sin x-2\int e^{2x}\sin x\,dx$, y otra vez por partes: $I=e^{2x}\sin x+2e^{2x}\cos x-4I$.
- $I=\frac{e^{2x}(\sin x+2\cos x)}5$. En $\pi$ vale $-\frac{2e^{2\pi}}5$ y en 0, $\frac25$.
= $-\frac25\left(e^{2\pi}+1\right)\approx-214.6$
## b)
- $u=\cos2x$, $du=-2\sin2x\,dx$: la primitiva es $-\frac12\arctan(\cos2x)$.
- $-\frac12\left(-\frac\pi4-\frac\pi4\right)$.
= $\frac\pi4\approx0.7854$
! Cambiar en la segunda vuelta la elección de $u$ y $dv$: se deshace lo hecho.
# 1.13.4
Dadas las matrices
$$A=\M{0 1 2;-2 -1 0;1 a 1},\quad B=\M{4 -1 1 -2;-2 -3 -7 -8;3 2-a 3+a 3}$$
se pide:
a) (1 punto) Estudiar el rango de la matriz $B$ en función de $a$.
b) (1 punto) Para $a=0$, calcular la matriz $X$ que verifica $AX=B$.
~ Rango y ecuación matricial | rango ecmatriciales inversa
> $B$ tiene tres filas: el rango es 3 en cuanto un menor de orden 3 no se anula.
## a)
- $\D{4 -1;-2 -3}=-14\neq0$: el rango es al menos 2.
- Con las columnas 1, 2 y 3 el menor vale $40(1-a)$; con la 1, la 2 y la 4, $36(1-a)$.
= Rango 3 si $a\neq1$; rango 2 si $a=1$.
## b)
- $|A|=4$ y $A^{-1}=\frac14\M{-1 -1 2;2 -2 -4;1 1 2}$. Se multiplica $A^{-1}B$.
= $X=\M{1 2 3 4;0 -1 1 0;2 0 0 -1}$
! Calcular un solo menor en a): para el rango 2 tienen que anularse los dos.
# 1.13.5
Calcular el valor del determinante
$$\D{x 1 1 1;1 y 1 1;1 1 z 1;1 1 1 1}$$
~ Un determinante lleno de unos | determinantes
> Restar la última fila a las demás deja la matriz casi vacía.
- A cada una de las tres primeras filas se le resta la cuarta: $\D{x-1 0 0 0;0 y-1 0 0;0 0 z-1 0;1 1 1 1}$.
- Es triangular: el determinante es el producto de la diagonal.
= $(x-1)(y-1)(z-1)$
! Desarrollar por una fila sin hacer ceros antes: salen cuatro determinantes de orden 3.
# 2.13.7
Una de las caras del paralelepípedo $H$ tiene vértices en los puntos $A(4,2,8)$, $B(6,4,12)$, $C(6,0,10)$ y $D(8,2,14)$.
a) (1 punto) Si el punto $E(6,8,28)$ es otro de los vértices, hallar el volumen de $H$.
b) (1 punto) Hallar el punto $E'$ simétrico de $E$ respecto del plano que contiene a la cara $ABCD$.
~ Un paralelepípedo y un simétrico | areas-volumenes proyecciones planos
> El volumen es el área de la cara por la altura de $E$: no importa sobre qué vértice de la cara esté.
## a)
- $\overrightarrow{AB}=(2,2,4)$, $\overrightarrow{AC}=(2,-2,2)$ y $\overrightarrow{AE}=(2,6,20)$. $\overrightarrow{AB}\times\overrightarrow{AC}=(12,4,-8)$.
- $(12,4,-8)*(2,6,20)=-112$.
= $112$ u³
## b)
- Plano de la cara: $3x+y-2z+2=0$. Perpendicular por $E$: $(6+3t,\,8+t,\,28-2t)$; $-28+14t=0$, $t=2$: $M(12,10,24)$.
= $E'=2M-E=(18,12,20)$
! Tomar $AD$ como lado: es la diagonal de la cara, porque $\overrightarrow{AB}=\overrightarrow{CD}$.
# 2.13.5
Dadas las rectas
$$r_1\equiv\frac{x-2}3=\frac{y-1}{-5}=\frac z2,\quad r_2\equiv\begin{cases}x=-1-\lambda\\y=3+\lambda\\z=5\end{cases}$$
se pide:
a) (1 punto) Estudiar su posición relativa.
b) (2 puntos) Hallar la mínima distancia de $r_1$ a $r_2$.
~ La distancia entre dos rectas que se cruzan | posiciones distancias
> El producto mixto de a) es el numerador de la distancia de b).
## a)
- $(3,-5,2)\times(-1,1,0)=(-2,-2,-2)$. De $(2,1,0)$ a $(-1,3,5)$ va $(-3,2,5)$.
- $(-2,-2,-2)*(-3,2,5)=-8\neq0$.
= Se cruzan.
## b)
- $\frac{|-8|}{\sqrt{12}}$.
= $\frac{4\sqrt3}3\approx2.31$ u
! Usar la distancia entre los dos puntos conocidos, que es mayor.
# 3.13.6
Dadas las funciones
$$f(x)=\frac{3x+\ln(x+1)}{\sqrt{x^2-3}},\quad g(x)=(\ln x)^x,\quad h(x)=\sin(\pi-x)$$
se pide:
a) (1 punto) Hallar el dominio de $f(x)$ y el $\displaystyle\lim_{x->+\infty}f(x)$.
b) (1 punto) Calcular $g'(e)$.
c) (1 punto) Calcular, en el intervalo $(0,2\pi)$, las coordenadas de los puntos de corte con el eje de abscisas y las coordenadas de los extremos relativos de $h(x)$.
~ Tres funciones, tres trucos | limites derivadas monotonia
> $\sin(\pi-x)=\sin x$: el apartado c) es la gráfica del seno de siempre.
## a)
- Hace falta $x+1>0$ y $x^2-3>0$: $x>-1$ y, además, $x>\sqrt3$ o $x<-\sqrt3$.
- Dividiendo entre $x$: $\frac{3+\frac{\ln(x+1)}x}{\sqrt{1-\frac3{x^2}}}->3$.
= Dominio $(\sqrt3,+\infty)$; el límite es 3.
## b)
- $\ln g(x)=x\ln(\ln x)$ y $\frac{g'(x)}{g(x)}=\ln(\ln x)+\frac1{\ln x}$.
- En $e$: $g(e)=1$ y $\ln1+1=1$.
= $g'(e)=1$
## c)
- $\sin x=0$ en $\pi$. $\cos x=0$ en $\frac\pi2$ y $\frac{3\pi}2$.
= Corte $(\pi,0)$; máximo $\left(\frac\pi2,1\right)$ y mínimo $\left(\frac{3\pi}2,-1\right)$.
! Derivar $(\ln x)^x$ como una potencia normal: la $x$ también está en el exponente.
# 1.13.6
Dado el sistema de ecuaciones lineales
$$\begin{cases}3x+2y+(a-1)z=1\\-x+ay+z=0\\2x+y-2z=3\end{cases}$$
se pide:
a) (2 puntos) Discutir sus soluciones según los valores de $a$.
b) (1 punto) Hallar la solución del sistema para $a=1$.
~ Dos valores que lo hacen incompatible | discusion sistemas
> Que el determinante se anule no asegura infinitas soluciones: aquí, en los dos casos, no hay ninguna.
## a)
- $|A|=\D{3 2 a-1;-1 a 1;2 1 -2}=-2a^2-5a-2=-(2a+1)(a+2)$.
- Si $a=-\frac12$: la segunda, por $-2$, es $2x+y-2z=0$, y la tercera pide 3.
- Si $a=-2$: primera más segunda da $x-z=\frac12$; el doble de la tercera más la segunda, $x-z=2$.
= Determinado si $a\neq-\frac12$ y $a\neq-2$; incompatible si $a=-\frac12$ o $a=-2$.
## b)
- $z=x-y$. En la tercera, $3y=3$: $y=1$. De la primera, $3x+2=1$.
= $x=-\frac13$, $y=1$, $z=-\frac43$
! Dar por indeterminados los casos en que el determinante vale 0.
# 2.13.6
a) (1 punto) Dados los puntos $P(2,1,-1)$, $Q(1,0,2)$ y la recta
$$r\equiv\begin{cases}x=2+2\lambda\\y=1-\lambda\\z=3\end{cases}$$
determinar los puntos de $r$ que equidistan de $P$ y $Q$.
b) (1 punto) Determinar la ecuación del plano $\pi$ que pasa por el punto $Q$ y es perpendicular a $r$.
~ El punto de una recta a igual distancia | distancias rectas planos
> Al igualar los cuadrados de las distancias, los términos en $\lambda^2$ se van.
## a)
- A $P$: $4\lambda^2+\lambda^2+16$. A $Q$: $(1+2\lambda)^2+(1-\lambda)^2+1=5\lambda^2+2\lambda+3$.
- $16=2\lambda+3$: $\lambda=\frac{13}2$.
= $\left(15,-\frac{11}2,3\right)$
## b)
- El normal es la dirección de $r$, $(2,-1,0)$: $2(x-1)-y=0$.
= $2x-y-2=0$
! Buscar el punto medio de $P$ y $Q$: no está en la recta.
# 3.13.7
Dada la función $f(x)=\cos^2x$, se pide:
a) (1 punto) Calcular los extremos relativos de $f$ en el intervalo $(-\pi,\pi)$
b) (1 punto) Calcular los puntos de inflexión de $f$ en el intervalo $(-\pi,\pi)$
c) (1 punto) Hallar la primitiva $g(x)$ de $f(x)$ tal que $g(\pi/4)=0$.
~ El coseno al cuadrado y su primitiva | monotonia curvatura tecnicas-integracion
> $\cos^2x=\frac{1+\cos2x}2$ sirve para integrar; para derivar, $f'(x)=-\sin2x$.
## a)
- $\sin2x=0$ en $-\frac\pi2$, 0 y $\frac\pi2$. $f''(x)=-2\cos2x$: negativa en 0 y positiva en $\pm\frac\pi2$.
= Máximo en $(0,1)$; mínimos en $\left(-\frac\pi2,0\right)$ y $\left(\frac\pi2,0\right)$.
## b)
- $\cos2x=0$: $2x=\pm\frac\pi2$ o $2x=\pm\frac{3\pi}2$. En todos la función vale $\frac12$.
= En $x=\pm\frac\pi4$ y $x=\pm\frac{3\pi}4$, a la altura $\frac12$.
## c)
- $g(x)=\frac x2+\frac{\sin2x}4+C$. $g\left(\frac\pi4\right)=\frac\pi8+\frac14+C=0$.
= $g(x)=\frac x2+\frac{\sin2x}4-\frac\pi8-\frac14$
! Dejar fuera $\pm\frac{3\pi}4$: también están en el intervalo.
%f 0 | cos(x)^2 ; -pi ; pi | | -3.6 3.6 -.4 1.3
# 1.13.7
Sabiendo que $\D{x y z;1 1 0;2 3 5}=1$, calcular los siguientes determinantes:
a) (1,5 puntos) $\D{3 1 0;3x y 2z;6 3 10}$
b) (1,5 puntos) $\D{x+1 y+1 z;2-x 2-y -z;3 4 5}$
~ Filas escondidas en otras filas | determinantes
> La tercera fila de b), $(3,4,5)$, es la suma de $(1,1,0)$ y $(2,3,5)$.
## a)
- Sale un 3 de la primera columna y un 2 de la tercera: $6\D{1 1 0;x y z;2 3 5}$. Cambiar dos filas cambia el signo.
= $-6$
## b)
- Con $F=(x,y,z)$, $U=(1,1,0)$ y $T=(2,3,5)$, las filas son $F+U$, $2U-F$ y $U+T$.
- Sumando la primera a la segunda queda $3U$; quitando $U$ a la primera y a la tercera, $\det(F,3U,T)$.
= $3$
! Multiplicar por el 3 y no por el 2, o al revés, en a).
# 2.13.8
Dadas la recta $r$ y la familia de rectas $s$, mediante
$$r\equiv\begin{cases}x+2y=-3\\z=1\end{cases}\qquad s\equiv\begin{cases}2x+2y+z=a\\x+z=0\end{cases},$$
se pide:
a) (1,5 puntos) Hallar el valor de $a$ para que ambas rectas se corten. Calcular el punto de corte.
b) (1,5 puntos) Hallar la ecuación del plano determinado por ambas rectas cuando estas se cortan.
~ Hacer que dos rectas se corten | posiciones rectas planos
> Tres de las cuatro ecuaciones no tienen $a$: dan el punto, y la cuarta da $a$.
## a)
- $z=1$, $x=-z=-1$ y $2y=-3-x=-2$: $y=-1$.
- En la otra ecuación: $-2-2+1=a$.
= $a=-3$, y se cortan en $(-1,-1,1)$.
## b)
- Direcciones: $r$, $(2,-1,0)$; $s$, $(2,2,1)\times(1,0,1)=(2,-1,-2)$. Normal: $(2,-1,0)\times(2,-1,-2)=(2,4,0)$.
= $x+2y+3=0$
! Olvidar comprobar que las direcciones no son paralelas.
# 3.13.8
Dada la función
$$f(x)=\frac{x-3}{\sqrt{x^2-9}}$$
se pide:
a) (1 punto) Hallar $\displaystyle\lim_{x->3^+}f(x)$, $\displaystyle\lim_{x->-3^-}f(x)$
b) (1 punto) Hallar $\displaystyle\lim_{x->+\infty}f(x)$, $\displaystyle\lim_{x->-\infty}f(x)$
~ Una raíz que siempre es positiva | limites
> $\sqrt{x^2}=|x|$: hacia $-\infty$ vale $-x$, y ahí aparece el cambio de signo.
## a)
- Por la derecha de 3: $\frac{x-3}{\sqrt{(x-3)(x+3)}}=\sqrt{\frac{x-3}{x+3}}->0$.
- Por la izquierda de $-3$: el numerador tiende a $-6$ y el denominador, a 0 siendo positivo.
= $0$ y $-\infty$
## b)
- Dividiendo entre $|x|$: el numerador tiende a 1 o a $-1$, y el denominador, a 1.
= $1$ y $-1$
! Dar 1 en los dos infinitos.
%f 1 | (x-3)/sqrt(x^2-9) ; -90 ; -3.0001 & (x-3)/sqrt(x^2-9) ; 3.0001 ; 90 | | -14 14 -6 2.6
# 3.13.9
a) (1 punto) Sea $f(x)$ una función continua tal que $\displaystyle\int_1^8f(u)\,du=3$. Hallar $\displaystyle\int_1^2f(x^3)x^2\,dx$
b) (1 punto) Hallar el dominio de definición y las abscisas de los puntos donde la función $F(x)=\sqrt{(x-3)(9-x)^2}$ alcanza sus máximos y mínimos relativos.
~ Un cambio de variable y una raíz | tecnicas-integracion definida monotonia
> En b), la raíz es máxima o mínima donde lo es lo de dentro: se estudia $(x-3)(9-x)^2$.
## a)
- $u=x^3$, $du=3x^2dx$, y los límites 1 y 2 pasan a 1 y 8: $\frac13\int_1^8f(u)\,du$.
= $1$
## b)
- $(9-x)^2$ nunca es negativo: basta con $x-3>=0$.
- La derivada de lo de dentro es $(9-x)^2-2(x-3)(9-x)=3(9-x)(5-x)$: positiva hasta 5, negativa entre 5 y 9 y positiva después.
= Dominio $[3,+\infty)$. Máximo relativo en $x=5$ y mínimo relativo en $x=9$. En el borde, $x=3$, vale también 0, su valor más bajo.
! Escribir $\sqrt{(9-x)^2}=9-x$: para $x>9$ sería negativo.
%f 1 | sqrt((x-3)*(9-x)^2) ; 3 ; 60 | | -1 14 -1.6 9
`);
