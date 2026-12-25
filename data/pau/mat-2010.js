PAU('mat', String.raw`
# 1.11.13
El sistema $AX=B$, donde
$$A=\M{1 0 1;0 2 0;a 5 a},\quad X=\M{x;y;z},$$
tiene diferentes soluciones según sea la matriz $B$
a) (1 punto) Determinar, si existen, el valor o valores de $a$ para los que el sistema es compatible determinado (independientemente del valor de $B$).
b) (0,5 puntos) Si $a=4$, y $B=\M{0;-1;b}$, determinar, si existen, el valor o los valores de $b$ para los que el sistema es incompatible.
c) (1,5 puntos) Si $a=4$, y $B=\M{0;c;10}$, determinar, si existen, el valor o los valores de $c$ para los que el sistema es compatible indeterminado. Resolver el sistema.
~ Dos columnas iguales | discusion sistemas determinantes
> La primera columna y la tercera de $A$ son iguales: el determinante es 0 valga lo que valga $a$.
## a)
- $|A|=2a-2a=0$ para cualquier $a$: el rango nunca llega a 3.
= No existe ninguno.
## b)
- $x+z=0$ y $2y=-1$. La tercera, $4(x+z)+5y=b$, queda $-\frac52=b$.
= Es incompatible para cualquier $b\neq-\frac52$.
## c)
- $x+z=0$, $y=\frac c2$ y $5y=10$: $y=2$ y $c=4$.
= $c=4$, con soluciones $x=-\lambda$, $y=2$, $z=\lambda$
! Buscar en a) un valor de $a$ por no ver las columnas iguales.
# 2.11.11
Se consideran las rectas:
$$r:\begin{cases}x=1+\lambda\\y=2\\z=3-\lambda\end{cases}\qquad s:\begin{cases}x+2y-z=-1\\x+y=-2\end{cases}$$
Determinar la ecuación de la recta $t$ que pasa por el punto $P(0,1,-2)$ y corta a las rectas $r$ y $s$.
~ La recta que corta a otras dos | rectas planos
> $t$ está en el plano que forman $P$ y $r$, y también en el que forman $P$ y $s$: es su intersección.
- Plano de $P$ y $r$: $(1,0,-1)\times(1,1,5)=(1,-6,1)$, $x-6y+z+8=0$.
- Plano de $P$ y $s$: $(x+2y-z+1)+\mu(x+y+2)=0$ en $P$ da $5+3\mu=0$. Queda $2x-y+3z+7=0$.
- Dirección: $(1,-6,1)\times(2,-1,3)=(-17,-1,11)$.
= $(x,y,z)=(17\lambda,\,1+\lambda,\,-2-11\lambda)$
! No comprobar que $t$ corta de verdad a las dos rectas: a $r$, en $(17,2,-13)$, y a $s$, en $\lambda=-\frac16$.
# 3.11.11
Obtener el valor de $a$ para que
$$\lim_{x->\infty}\left(\frac{x^2-3}{x^2+3}\right)^{ax^2}=4$$
~ Una indeterminación de tipo uno elevado a infinito | limites
> $\lim f^g=e^{\lim g(f-1)}$ cuando la base tiende a 1.
- $\frac{x^2-3}{x^2+3}-1=\frac{-6}{x^2+3}$ y $ax^2*\frac{-6}{x^2+3}->-6a$.
- $e^{-6a}=4$: $-6a=\ln4$.
= $a=-\frac{\ln4}6=-\frac{\ln2}3\approx-0.2310$
! Decir que el límite es 1 porque la base tiende a 1.
# 3.11.12
Hallar:
a) (0,5 puntos) $\displaystyle\int_{14}^{16}(x-15)^8\,dx$
b) (1,5 puntos) $\displaystyle\int_9^{11}(x-10)^{19}(x-9)\,dx$
~ Potencias grandes sin desarrollar | definida tecnicas-integracion
> En b), con $u=x-10$ el intervalo pasa a ser $[-1,1]$ y la parte impar se anula sola.
## a)
- $\left[\frac{(x-15)^9}9\right]_{14}^{16}=\frac19+\frac19$.
= $\frac29$
## b)
- $\int_{-1}^1u^{19}(u+1)\,du=\int_{-1}^1u^{20}du+\int_{-1}^1u^{19}du=\frac2{21}+0$.
= $\frac2{21}$
! Olvidar cambiar los límites al cambiar de variable.
# 1.11.14
Dado el sistema de ecuaciones:
$$\begin{cases}x+y+kz=k\\x+ky+z=k^2\\kx+y+z=1\end{cases}$$
se pide:
a) (2 puntos) Discutirlo según los valores del parámetro $k$.
b) (1 punto) Resolverlo para $k=0$.
~ La k que cambia de sitio | discusion sistemas
> La suma de las tres es $(k+2)(x+y+z)=k^2+k+1$: con $k=-2$ se ve el problema.
## a)
- $|A|=\D{1 1 k;1 k 1;k 1 1}=-k^3+3k-2=-(k-1)^2(k+2)$.
- Si $k=1$: las tres ecuaciones son $x+y+z=1$.
- Si $k=-2$: la suma da $0=3$.
= Determinado si $k\neq1$ y $k\neq-2$; indeterminado si $k=1$; incompatible si $k=-2$.
## b)
- $x+y=0$, $x+z=0$, $y+z=1$: sumadas, $x+y+z=\frac12$. Se resta cada una.
= $x=-\frac12$, $y=\frac12$, $z=\frac12$
! Con $k=1$, decir que hay un parámetro: el rango es 1 y quedan dos.
# 2.11.12
Dadas las rectas:
$$r:\begin{cases}2x+y-z=-2\\x-2y=-1\end{cases}\qquad s:\frac{x+1}1=\frac y{-3}=\frac{z-1}2$$
Se pide:
a) (1 punto) Dados los puntos $A(1,0,-1)$ y $B(a,3,-3)$, determinar el valor de $a$ para que la recta $t$ que pasa por los puntos $A$ y $B$, sea paralela a $s$.
b) (1 punto) Hallar la ecuación del plano que contiene a $r$ y es paralelo a $s$.
~ Paralela y plano paralelo | rectas planos
> En los dos apartados solo interesa la dirección de $s$, $(1,-3,2)$, no por dónde pasa.
## a)
- $\overrightarrow{AB}=(a-1,3,-2)$ es proporcional a $(1,-3,2)$ con factor $-1$: $a-1=-1$.
= $a=0$
## b)
- Dirección de $r$: $(2,1,-1)\times(1,-2,0)=(-2,-1,-5)$. Punto de $r$: $(-1,0,0)$.
- Normal: $(2,1,5)\times(1,-3,2)=(17,1,-7)$.
= $17x+y-7z+17=0$
! Hacer pasar el plano de b) por el punto de $s$.
# 2.11.13
Hallar la ecuación del plano que pasa por el origen de coordenadas y es perpendicular a los planos:
$$\pi_1:5x-y-7z=1,\quad\pi_2:2x+3y+z=5$$
~ Perpendicular a dos planos | planos productos
> Su normal tiene que ser perpendicular a los dos normales: es su producto vectorial.
- $(5,-1,-7)\times(2,3,1)=(20,-19,17)$. Pasa por el origen: el término independiente es 0.
= $20x-19y+17z=0$
! Sumar los dos normales en lugar de multiplicarlos.
# 3.11.13
Dada la función:
$$f(x)=\frac{3x^2+5x-20}{x+5}$$
se pide:
a) (1,5 puntos) Estudiar y obtener las asíntotas.
b) (1 punto) Estudiar los intervalos de concavidad y convexidad.
c) (0,5 puntos) Representar gráficamente la función.
~ Dividir para estudiar | limites curvatura representacion
> $f(x)=3x-10+\frac{30}{x+5}$: la oblicua y la segunda derivada salen de aquí.
## a)
- En $-5$ el numerador vale 30. $\frac{30}{x+5}->0$ en el infinito.
= Vertical $x=-5$ y oblicua $y=3x-10$; no hay horizontales.
## b)
- $f'(x)=3-\frac{30}{(x+5)^2}$ y $f''(x)=\frac{60}{(x+5)^3}$, que nunca se anula y cambia de signo en $-5$.
= Forma $\cap$ en $(-\infty,-5)$ y forma $\cup$ en $(-5,+\infty)$; no hay inflexiones.
## c)
- $f'(x)=0$: $x=-5\pm\sqrt{10}$. Corta al eje $Y$ en $(0,-4)$.
= Dos ramas: la izquierda con un máximo en $(-8.16;\,-43.97)$ y la derecha con un mínimo en $(-1.84;\,-6.03)$.
! Dar un punto de inflexión en $x=-5$, donde la función no existe.
%f 2 | (3*x^2+5*x-20)/(x+5) | 3*x-10 | -17 9 -90 40
# 1.11.10
Dada la matriz:
$$A=\M{m-1 1 m 1;1 m-1 m 1;1 1 2 m-1}$$
se pide:
a) (2 puntos) Estudiar el rango de $A$ según los valores del parámetro $m$
b) (1 punto) En el caso de $m=0$, resolver el sistema
$$A\M{x;y;z;t}=\M{0;0;0}$$
~ Una columna que sobra | rango sistemas
> La tercera columna es la suma de las dos primeras: no aporta nada al rango.
## a)
- Sin la tercera columna: $\D{m-1 1 1;1 m-1 1;1 1 m-1}=(m-2)^2(m+1)$.
- Si $m=2$, las tres filas son iguales. Si $m=-1$, $\D{-2 1;1 -2}=3\neq0$.
= Rango 3 si $m\neq2$ y $m\neq-1$; rango 2 si $m=-1$; rango 1 si $m=2$.
## b)
- $-x+y+t=0$ y $x-y+t=0$: sumadas, $t=0$, e $y=x$. En la tercera, $2x+2z=0$.
= $x=\lambda$, $y=\lambda$, $z=-\lambda$, $t=0$
! Calcular los cuatro menores de orden 3 sin ver antes la columna que depende de las otras.
# 2.11.9
Dadas las rectas:
$$r_1\equiv\begin{cases}y=1\\z=3\end{cases}\qquad r_2\equiv\begin{cases}x=0\\y-z=0\end{cases}$$
se pide:
a) (2 puntos) Hallar la ecuación de la recta $t$ que corta a $r_1$ y $r_2$ y es perpendicular a ambas.
b) (1 puntos) Hallar la mínima distancia entre las rectas $r_1$ y $r_2$.
~ La perpendicular común | rectas distancias
> Los dos puntos donde $t$ toca a las rectas dan también la distancia: b) sale gratis.
## a)
- $P(\lambda,1,3)$ y $Q(0,\mu,\mu)$. $\overrightarrow{PQ}=(-\lambda,\mu-1,\mu-3)$ es perpendicular a $(1,0,0)$ y a $(0,1,1)$: $\lambda=0$ y $2\mu-4=0$.
- $P(0,1,3)$ y $Q(0,2,2)$.
= $t\equiv\begin{cases}x=0\\y+z=4\end{cases}$
## b)
- $|\overrightarrow{PQ}|=|(0,1,-1)|$.
= $\sqrt2\approx1.41$ u
! Usar la misma letra para los puntos de las dos rectas.
# 3.11.8
Calcular los límites:
a) (1 punto) $\displaystyle\lim_{x->0}(1+\arctan x)^{a/x}$
b) (1 punto) $\displaystyle\lim_{x->\infty}\frac{3x+2e^x}{7x+5e^x}$.
~ Un número e y una exponencial que manda | limites
> En a) la base tiende a 1 y el exponente, a infinito; en b), $e^x$ crece mucho más que $x$.
## a)
- $e^L$, con $L=\lim\frac ax*\arctan x=a$, porque $\frac{\arctan x}x->1$.
= $e^a$
## b)
- Dividiendo entre $e^x$: $\frac{3x/e^x+2}{7x/e^x+5}$, y $\frac x{e^x}->0$.
= $\frac25$
! Dar $\frac37$ en b) mirando solo los términos en $x$.
# 3.11.9
Calcular:
a) (1 punto) $\displaystyle\int_0^1\frac x{\sqrt{4-x^2}}\,dx$
b) (1 punto) $\displaystyle\int_0^\pi x\cos x\,dx$
~ Una inmediata y otra por partes | tecnicas-integracion definida
> En a), $x$ es, salvo un número, la derivada de lo que hay dentro de la raíz.
## a)
- La primitiva es $-\sqrt{4-x^2}$: $-\sqrt3+2$.
= $2-\sqrt3\approx0.2679$
## b)
- $u=x$, $dv=\cos x\,dx$: $\left[x\sin x+\cos x\right]_0^\pi=-1-1$.
= $-2$
! Elegir $u=\cos x$ en b): la integral que queda es peor.
# 1.11.11
Dado el sistema:
$$\begin{cases}x+2y-z=0\\2x-y+z=3\end{cases}$$
se pide:
a) (1 punto) Estudiar la compatibilidad del sistema
b) (0,5 puntos) Añadir una ecuación para que el sistema sea compatible determinado. Razonar la respuesta.
c) (0,5 puntos) Añadir una ecuación para que el sistema sea incompatible. Razonar la respuesta.
~ Inventar la tercera ecuación | sistemas discusion
> Hay muchas respuestas buenas: conviene elegir las más fáciles de justificar.
## a)
- $\D{1 2;2 -1}=-5\neq0$: rango 2 en las dos matrices, con tres incógnitas.
= Compatible indeterminado, con un parámetro.
## b)
- Por ejemplo, $z=0$: $\D{1 2 -1;2 -1 1;0 0 1}=-5\neq0$, y el rango pasa a ser 3.
= $z=0$ (la solución es $x=\frac65$, $y=-\frac35$, $z=0$)
## c)
- Se repite la parte izquierda de la primera con otro resultado.
= $x+2y-z=1$, que contradice a $x+2y-z=0$
! Añadir en b) la suma de las dos ecuaciones: no aporta nada nuevo.
# 1.11.12
Dada la matriz:
$$A=\M{-a 0 a;a a-1 0;0 a a+2}$$
Se pide:
a) (1 punto) Estudiar el rango de $A$ según los valores del parámetro $a$.
b) (1 punto) ¿Para qué valores de $a$ existe la matriz inversa $A^{-1}$? Calcular $A^{-1}$ para $a=1$.
~ Rango e inversa | rango inversa
> El determinante contesta a las dos primeras preguntas: rango 3 e inversa van juntos.
## a)
- $|A|=-a(a-1)(a+2)+a^3=a(2-a)$.
- Si $a=0$, $\D{-1 0;0 2}=-2\neq0$. Si $a=2$, $\D{-2 0;2 1}=-2\neq0$.
= Rango 3 si $a\neq0$ y $a\neq2$; rango 2 si $a=0$ o $a=2$.
## b)
- Existe cuando $|A|\neq0$. Con $a=1$, $A=\M{-1 0 1;1 0 0;0 1 3}$ y $|A|=1$.
= Para $a\neq0$ y $a\neq2$. $A^{-1}=\M{0 1 0;-3 -3 1;1 1 0}$
! Decir que con $a=0$ el rango es 0: quedan dos números en la diagonal.
# 2.11.10
Dados el plano
$$\pi_1\equiv2x-3y+z=a$$
y el plano $\pi_2$ determinado por el punto $P(0,2,4)$ y los vectores $v_1=(0,2,6)$ y $v_2=(1,0,b)$, se pide:
a) (1 punto) Calcular los valores de $a$ y $b$ para que $\pi_1$ y $\pi_2$ sean paralelos.
b) (1 punto) Para $a=1$ y $b=0$ determinar las ecuaciones paramétricas de la recta intersección de $\pi_1$ y $\pi_2$.
c) (1 punto) Para $a=4$ y $b=-2$ determinar los puntos que están a igual distancia de $\pi_1$ y $\pi_2$.
~ Paralelos, secantes y el plano de en medio | posiciones planos rectas
> Lo primero es escribir $\pi_2$ con $b$: sirve para los tres apartados.
## a)
- $(0,1,3)\times(1,0,b)=(b,3,-1)$ y $\pi_2$: $bx+3y-z=2$.
- Es proporcional a $(2,-3,1)$ si $b=-2$: $\pi_2$ es $2x-3y+z=-2$.
= $b=-2$ y $a\neq-2$ (si $a=-2$, son el mismo plano)
## b)
- $2x-3y+z=1$ y $3y-z=2$: sumadas, $2x=3$. $z=3y-2$.
= $x=\frac32$, $y=\lambda$, $z=-2+3\lambda$
## c)
- $2x-3y+z=4$ y $2x-3y+z=-2$ son paralelos: los puntos están en el plano de en medio, con $\frac{4-2}2=1$.
= El plano $2x-3y+z=1$
! Dar $b=-2$ y olvidar la condición sobre $a$.
# 3.11.10
Los puntos $P(1,2,1)$, $Q(2,1,1)$ y $A(a,0,0)$ con $a>3$, determinan un plano $\pi$ que corta a los semiejes positivos de $OY$ y $OZ$ en los puntos $B$ y $C$ respectivamente. Calcular el valor de $a$ para que el tetraedro determinado por los puntos $A$, $B$, $C$ y el origen de coordenadas tenga volumen mínimo.
~ El tetraedro más pequeño | optimizacion planos areas-volumenes
> Con los cortes $a$, $b$ y $c$ en los ejes, el plano es $\frac xa+\frac yb+\frac zc=1$ y el volumen, $\frac{abc}6$.
- $P$: $\frac1a+\frac2b+\frac1c=1$. $Q$: $\frac2a+\frac1b+\frac1c=1$. Restadas, $b=a$, y de ahí $c=\frac a{a-3}$.
- $V(a)=\frac{a^3}{6(a-3)}$ y $V'(a)=\frac{a^2(2a-9)}{6(a-3)^2}=0$ en $a=\frac92$: negativa antes y positiva después.
= $a=\frac92$, con un volumen de $\frac{81}8$ u³
! Derivar sin haber dejado el volumen con una sola letra.
%f 0 | x^3/(6*(x-3)) ; 3.01 ; 60 | | -1 11 -3 30
# 1.11.1
Obtener, para todo número natural $n$, el valor de:
$$\M{1 1;1 1}^n+\M{1 -1;-1 1}^n$$
~ Dos potencias que se compensan | potencias
> Al elevar al cuadrado, cada una de las matrices se multiplica por 2.
- $\M{1 1;1 1}^2=2\M{1 1;1 1}$ y $\M{1 -1;-1 1}^2=2\M{1 -1;-1 1}$.
- Repitiendo, cada potencia $n$ es la matriz por $2^{n-1}$ (por inducción).
- $2^{n-1}\left(\M{1 1;1 1}+\M{1 -1;-1 1}\right)=2^{n-1}\M{2 0;0 2}$.
= $\M{2^n 0;0 2^n}$
! Escribir $A^n+B^n=(A+B)^n$: da lo mismo aquí, pero no es una regla.
# 1.11.2
Discutir razonadamente, en función del parámetro $k$, el siguiente sistema:
$$\begin{cases}x+ky+z=k+2\\kx+y+z=k\\x+y+kz=-2(k+1)\end{cases}$$
~ La suma de las tres ecuaciones | discusion sistemas
> Al sumarlas, los términos independientes se van: $(k+2)(x+y+z)=0$.
- $|A|=\D{1 k 1;k 1 1;1 1 k}=-k^3+3k-2=-(k-1)^2(k+2)$.
- Si $k=1$: las tres tienen la misma parte izquierda, $x+y+z$, igualada a 3, 1 y $-4$.
- Si $k=-2$: la suma es $0=0$, así que una ecuación sobra. Quedan dos independientes.
= Determinado si $k\neq1$ y $k\neq-2$; incompatible si $k=1$; indeterminado si $k=-2$.
! Dar los dos valores por el mismo caso, porque los dos anulan el determinante.
# 2.11.1
Se consideran las rectas:
$$r\equiv\frac x{-1}=\frac{y-1}1=\frac{z-2}{-2}$$
$$s\equiv\frac{x-5}6=\frac y2=\frac{z+1}2$$
a) (1,5 puntos) Determinar la ecuación de la recta $t$ que corta a $r$ y $s$, y que contiene al origen de coordenadas.
b) (1,5 puntos) Determinar la mínima distancia entre las rectas $r$ y $s$.
~ Desde el origen, cortando a las dos | rectas planos distancias
> $t$ está en el plano del origen y $r$, y en el del origen y $s$.
## a)
- Con $r$: $(-1,1,-2)\times(0,1,2)=(4,2,-1)$, $4x+2y-z=0$. Con $s$: $(6,2,2)\times(5,0,-1)=(-2,16,-10)$, $x-8y+5z=0$.
- Dirección: $(4,2,-1)\times(1,-8,5)=(2,-21,-34)$.
= $\frac x2=\frac y{-21}=\frac z{-34}$
## b)
- $(-1,1,-2)\times(6,2,2)=(6,-10,-8)$, o $(3,-5,-4)$. De $(0,1,2)$ a $(5,0,-1)$: $(5,-1,-3)$.
- $\frac{|15+5+12|}{\sqrt{50}}=\frac{32}{5\sqrt2}$.
= $\frac{16\sqrt2}5\approx4.53$ u
! Dar un solo plano como respuesta de a).
# 3.11.1
Dada la función:
$$f(x)=e^x+a\,e^{-x},$$
siendo $a$ un número real, estudiar los siguientes apartados en función de $a$:
a) (1,5 puntos) Hallar los extremos relativos y los intervalos de crecimiento y decrecimiento de $f$.
b) (1 punto) Estudiar para qué valor, o valores, de $a$ la función $f$ tiene alguna asíntota horizontal.
c) (0,5 puntos) Para $a>=0$, hallar el área de la región acotada comprendida entre la gráfica de $f$, el eje $OX$ y las rectas $x=0$, $x=2$.
~ Una exponencial y su contraria | monotonia limites areas
> Todo depende del signo de $a$: con $a$ positivo la función baja y sube; con $a$ negativo o 0, solo sube.
## a)
- $f'(x)=e^x-ae^{-x}=0$: $e^{2x}=a$, que solo tiene solución si $a>0$: $x=\frac{\ln a}2$. Ahí $f$ vale $2\sqrt a$.
= Si $a<=0$, crece en $\mathbb{R}$ y no tiene extremos. Si $a>0$, decrece hasta $x=\frac{\ln a}2$ y crece después: mínimo relativo en $\left(\frac{\ln a}2,2\sqrt a\right)$.
## b)
- Hacia $+\infty$, $f(x)->+\infty$. Hacia $-\infty$, $e^x->0$ y $ae^{-x}$ se va a infinito salvo si $a=0$.
= Solo con $a=0$: la asíntota es $y=0$, hacia $-\infty$.
## c)
- Si $a>=0$, $f$ es positiva. $\left[e^x-ae^{-x}\right]_0^2=(e^2-ae^{-2})-(1-a)$.
= $e^2-1+a(1-e^{-2})$ u²
! Escribir $x=\frac{\ln a}2$ sin decir que hace falta $a>0$.
%f 0 | exp(x)+exp(-x) | | -2.6 2.6 -1 9
# 1.11.3
Dado el sistema:
$$\begin{cases}x+z=2\\x+\lambda y-z=4\\-\lambda x-y-z=-5\end{cases}$$
a) (1 punto) Discutirlo para los distintos valores del parámetro $\lambda$
b) (1 punto) Resolverlo cuando el sistema sea compatible indeterminado.
c) (1 punto) Resolverlo para $\lambda=-2$.
~ Discutir y resolver dos veces | discusion sistemas
> $z=2-x$ sale de la primera: al ponerla en las otras dos queda un sistema de dos ecuaciones.
## a)
- $|A|=\D{1 0 1;1 \lambda -1;-\lambda -1 -1}=\lambda^2-\lambda-2=(\lambda-2)(\lambda+1)$.
- Con $z=2-x$: $2x+\lambda y=6$ y $(1-\lambda)x-y=-3$.
- Si $\lambda=2$: las dos son $x+y=3$. Si $\lambda=-1$: $2x-y=6$ y $2x-y=-3$.
= Determinado si $\lambda\neq2$ y $\lambda\neq-1$; indeterminado si $\lambda=2$; incompatible si $\lambda=-1$.
## b)
- $\lambda=2$: $y=3-x$ y $z=2-x$.
= $x=\mu$, $y=3-\mu$, $z=2-\mu$
## c)
- $\lambda=-2$: $x-y=3$ y $3x-y=-3$. Restadas, $2x=-6$.
= $x=-3$, $y=-6$, $z=5$
! Usar la letra $\lambda$ también como parámetro de la solución.
# 2.11.2
Dados los puntos $A(2,2,3)$ y $B(0,-2,1)$, hallar el punto, o los puntos, de la recta:
$$r\equiv\frac{x-2}3=\frac y{-1}=\frac{z-4}2$$
que equidistan de $A$ y de $B$.
~ Un punto a la misma distancia | distancias rectas
> Igualar los cuadrados de las distancias evita las raíces, y los $t^2$ se van.
- Punto de $r$: $(2+3t,\,-t,\,4+2t)$.
- A $A$: $9t^2+(t+2)^2+(2t+1)^2=14t^2+8t+5$. A $B$: $(2+3t)^2+(2-t)^2+(3+2t)^2=14t^2+20t+17$.
- $8t+5=20t+17$: $t=-1$.
= $(-1,1,2)$
! Buscar el punto medio de $A$ y $B$ en la recta.
# 2.11.3
Dados el plano $\pi\equiv5x-4y+z=0$ y la recta:
$$r\equiv\frac x1=\frac y2=\frac z3$$
contenida en $\pi$, obtener la recta $s$ contenida en $\pi$ que es perpendicular a $r$, y que pasa por el origen de coordenadas $O(0,0,0)$.
~ Perpendicular dentro del plano | rectas productos
> $s$ es perpendicular a $r$ y al normal de $\pi$: su dirección es el producto vectorial de los dos.
- $(1,2,3)\times(5,-4,1)=(14,14,-14)$, o $(1,1,-1)$.
- Pasa por el origen, que está en $\pi$.
= $s\equiv\frac x1=\frac y1=\frac z{-1}$
! Buscar una dirección perpendicular a $r$ que no esté en el plano.
# 3.11.2
Dada la función:
$$f(x)=x^3-x$$
Se pide:
a) (1 punto) Hallar la ecuación de la recta tangente a la gráfica de $f$ en el punto $(-1,f(-1))$.
b) (1 punto) Determinar los puntos de intersección de la recta hallada en el apartado anterior con la gráfica de $f$.
c) (1 punto) Calcular el área de la región acotada que está comprendida entre la gráfica de $f$ y la recta obtenida en el apartado anterior.
~ Una tangente que vuelve a cortar | derivadas areas
> En el punto de tangencia la solución es doble: $(x+1)^2$ se puede sacar de la ecuación sin más cuentas.
## a)
- $f(-1)=0$. $f'(x)=3x^2-1$ y $f'(-1)=2$.
= $y=2x+2$
## b)
- $x^3-3x-2=(x+1)^2(x-2)=0$.
= $(-1,0)$ y $(2,6)$
## c)
- $\int_{-1}^2(2x+2-x^3+x)\,dx=\left[\frac{3x^2}2+2x-\frac{x^4}4\right]_{-1}^2=6+\frac34$.
= $\frac{27}4$ u²
! Restar al revés: entre $-1$ y 2 la recta va por encima.
%f 1 | x^3-x | 2*x+2 | -2.4 2.8 -6 11
%f 2 | 2*x+2 | x^3-x | -2.4 2.8 -6 11
%area 2 -1 2 27/4
# 1.11.7
Sabiendo que $\D{1 2 3;6 0 3;\alpha \beta \gamma}=3$, y utilizando las propiedades de los determinantes, calcular:
a) (1 punto) El determinante de la matriz $\M{2 4 6;6 0 3;\alpha \beta \gamma}^4$
b) (1 punto) $\D{10 20 30;2 0 1;3\alpha 3\beta 3\gamma}$
c) (1 punto) $\D{3\alpha+2 3\beta+4 3\gamma+6;2\alpha 2\beta 2\gamma;\alpha+6 \beta \gamma+3}$
~ Reconocer las filas | determinantes
> Cada fila nueva es una fila conocida multiplicada por un número, o la suma de dos.
## a)
- La primera fila es el doble: el determinante es 6. El de la potencia es la potencia del determinante.
= $6^4=1296$
## b)
- Las filas son $10F_1$, $\frac13F_2$ y $3F_3$: $10*\frac13*3*3$.
= $30$
## c)
- Las filas son $3F_3+2F_1$, $2F_3$ y $F_3+F_2$. Quitando $F_3$ a la primera y a la tercera: $2F_1$, $2F_3$, $F_2$.
- $4\det(F_1,F_3,F_2)=-4*3$.
= $-12$
! Olvidar en c) el cambio de signo al cambiar dos filas.
# 2.11.7
Dada la recta:
$$r\equiv\frac{x+1}{-2}=\frac{y-2}1=\frac{z+1}3$$
y el punto $P(2,0,-1)$, se pide:
a) (1 punto) Hallar la distancia del punto $P$ a la recta $r$.
b) (2 puntos) Hallar las coordenadas del punto $P'$ simétrico de $P$ respecto de la recta $r$.
~ Un pie de perpendicular para dos preguntas | distancias proyecciones
> Encontrar el punto $M$ de la recta más cercano a $P$ resuelve los dos apartados.
## a)
- $M(-1-2t,\,2+t,\,-1+3t)$. $\overrightarrow{PM}*(-2,1,3)=14t+8=0$: $t=-\frac47$ y $M\left(\frac17,\frac{10}7,-\frac{19}7\right)$.
- $|\overrightarrow{PM}|=\frac{\sqrt{169+100+144}}7=\frac{\sqrt{413}}7$.
= $\frac{\sqrt{413}}7\approx2.90$ u
## b)
- $P'=2M-P$.
= $P'\left(-\frac{12}7,\frac{20}7,-\frac{31}7\right)$
! Dar $M$ como simétrico.
# 3.11.5
Hallar:
a) (1 punto) $\displaystyle\lim_{x->\infty}\left[\frac{\sqrt[3]{3+5x-8x^3}}{1+2x}\right]^{25}$
b) (1 punto) $\displaystyle\lim_{x->0}(1+4x^3)^{2/x^3}$
~ Una raíz cúbica y un número e | limites
> $\sqrt[3]{-8x^3}=-2x$: la raíz cúbica de un número negativo existe y es negativa.
## a)
- Lo de dentro se comporta como $\frac{-2x}{2x}=-1$, y $(-1)^{25}=-1$.
= $-1$
## b)
- $e^L$, con $L=\lim\frac2{x^3}*4x^3=8$.
= $e^8$
! Perder el signo menos en la raíz cúbica.
# 3.11.6
Dada la función $f(x)=\ln(x^2+4x-5)$, donde $\ln$ significa logaritmo neperiano, se pide:
a) (1 punto) Determinar el dominio de definición de $f(x)$ y las asíntotas verticales de su gráfica.
b) (1 punto) Estudiar los intervalos de crecimiento y decrecimiento de $f(x)$.
~ Un logaritmo con hueco | limites monotonia
> El vértice de la parábola, $x=-2$, cae en el hueco del dominio: no hay extremos.
## a)
- $x^2+4x-5=(x+5)(x-1)>0$ fuera de $[-5,1]$. Al acercarse a $-5$ o a 1, lo de dentro tiende a 0 y el logaritmo, a $-\infty$.
= Dominio $(-\infty,-5)\cup(1,+\infty)$; verticales $x=-5$ y $x=1$.
## b)
- $f'(x)=\frac{2x+4}{x^2+4x-5}$: el denominador es positivo en el dominio y manda el signo de $2x+4$.
= Decrece en $(-\infty,-5)$ y crece en $(1,+\infty)$.
! Escribir que decrece hasta $-2$ y crece desde ahí: esa zona no es del dominio.
%f 1 | ln(x^2+4*x-5) ; -90 ; -5.0001 & ln(x^2+4*x-5) ; 1.0001 ; 90 | | -13 9 -4 6
# 1.11.8
Se considera el sistema de ecuaciones:
$$\begin{cases}2x+my+3z=3\\x+y-2z=0\\5x+(m+1)y+z=9\end{cases}$$
a) (1,5 puntos) Discutir el sistema según los valores del parámetro $m$.
b) (0,5 puntos) Resolver el sistema para el caso de $m=0$.
~ Una incógnita que no depende del parámetro | discusion sistemas
> Tercera menos las otras dos: $2x=6$. La $x$ vale 3 siempre que haya solución.
## a)
- $|A|=\D{2 m 3;1 1 -2;5 m+1 1}=-4m-6$.
- Si $m=-\frac32$: con $x=3$, la primera es $-\frac32y+3z=-3$, o $y-2z=2$, y la segunda pide $y-2z=-3$.
= Determinado si $m\neq-\frac32$; incompatible si $m=-\frac32$.
## b)
- $x=3$. De la primera, $3z=-3$; de la segunda, $y=2z-3$.
= $x=3$, $y=-5$, $z=-1$
! Equivocarse al desarrollar $m+1$ en el determinante.
# 1.11.9
Dada la matriz $A=\M{1 a 1;0 1 0;0 1 a}$ estudiar para qué valores de $a$ tiene inversa y calcularla siempre que sea posible.
~ Una inversa con una letra | inversa
> La primera columna tiene un solo número: el determinante sale en un paso.
- $|A|=\D{1 0;1 a}=a$: hay inversa si $a\neq0$.
- Traspuesta de los adjuntos: $\M{a 1-a^2 -1;0 a 0;0 -1 1}$.
= Si $a\neq0$, $A^{-1}=\frac1a\M{a 1-a^2 -1;0 a 0;0 -1 1}$. Si $a=0$, no existe.
! Calcular la inversa solo para un valor concreto de $a$.
# 2.11.8
Dados el plano $\pi\equiv2x+ay+4z+25=0$ y la recta:
$$r\equiv x+1=\frac{y-1}2=\frac{z+3}5$$
se pide:
a) (1 punto) Calcular los valores de $a$ para los que la recta $r$ está contenida en el plano $\pi$.
b) (1 punto) Para el valor de $a=-2$, hallar el punto (o los puntos) que pertenecen a la recta perpendicular a $\pi$ que pasa por $P(-3/2,0,-11/2)$, y que dista (o distan) $\sqrt6$ unidades de $\pi$.
c) (1 punto) Para $a=-2$, halla el seno del ángulo que forman $r$ y $\pi$.
~ Recta contenida, distancia y ángulo | posiciones distancias angulos
> El seno del ángulo entre recta y plano es el coseno del ángulo entre la recta y el normal.
## a)
- El punto $(-1,1,-3)$ en $\pi$: $-2+a-12+25=0$, $a=-11$.
- La dirección es perpendicular al normal: $2+2a+20=0$, que también da $a=-11$.
= $a=-11$
## b)
- Con la dirección $(1,-1,2)$: $\left(-\frac32+t,\,-t,\,-\frac{11}2+2t\right)$. En $\pi$ da $12t$, y el normal mide $\sqrt{24}$.
- $\frac{12|t|}{2\sqrt6}=\sqrt6$: $t=\pm1$.
= $\left(-\frac12,-1,-\frac72\right)$ y $\left(-\frac52,1,-\frac{15}2\right)$
## c)
- $\frac{|(1,2,5)*(1,-1,2)|}{\sqrt{30}*\sqrt6}=\frac9{\sqrt{180}}$.
= $\frac{3\sqrt5}{10}\approx0.6708$
! Dar ese valor como coseno del ángulo pedido.
# 3.11.7
Dadas las funciones:
$$y=9-x^2,\quad y=2x+1$$
se pide:
a) (1 punto) Dibujar las gráficas de las dos funciones identificando el recinto acotado por ellas.
b) (1 punto) Calcular el área de dicho recinto acotado.
c) (1 punto) Hallar el volumen de un cuerpo de revolución obtenido al hacer girar alrededor del eje $OX$ el recinto acotado por la gráfica de $y=9-x^2$ y el eje $OX$.
~ Parábola, recta y un cuerpo que gira | areas representacion definida
> En c) ya no interviene la recta: el recinto es otro, entre $-3$ y 3.
## a)
- $9-x^2=2x+1$: $x^2+2x-8=0$, $x=-4$ y $x=2$. La parábola tiene el vértice en $(0,9)$.
= Se cortan en $(-4,-7)$ y $(2,5)$; el recinto está por debajo de la parábola y por encima de la recta.
## b)
- $\int_{-4}^2(8-2x-x^2)\,dx=\left[8x-x^2-\frac{x^3}3\right]_{-4}^2=\frac{28}3+\frac{80}3$.
= $36$ u²
## c)
- $\pi\int_{-3}^3(81-18x^2+x^4)\,dx=2\pi\left(243-162+\frac{243}5\right)$.
= $\frac{1296\pi}5\approx814.30$ u³
! Elevar al cuadrado la integral en vez de la función.
%f 0 | 9-x^2 | 2*x+1 | -5.4 4 -10 11
%f 1 | 9-x^2 | 2*x+1 | -5.4 4 -10 11
%area 1 -4 2 36
# 1.11.4
Dado el sistema homogéneo de ecuaciones:
$$\begin{cases}x+ky-z=0\\2x-y+2z=0\\x-4y+kz=0\end{cases}$$
se pide:
a) (1 punto) Determinar para qué valores del parámetro $k$ el sistema tiene soluciones distintas de $x=y=z=0$.
b) (1 punto) Resolverlo para el caso de $k=3$.
~ Un sistema homogéneo | discusion sistemas
> Un sistema homogéneo siempre tiene la solución 0: tiene más solo si el determinante es 0.
## a)
- $|A|=\D{1 k -1;2 -1 2;1 -4 k}=-2k^2+k+15=0$: $k=\frac{1\pm11}4$.
= $k=3$ y $k=-\frac52$
## b)
- Las soluciones son proporcionales al producto vectorial de dos filas: $(1,3,-1)\times(2,-1,2)=(5,-4,-7)$.
= $x=5\lambda$, $y=-4\lambda$, $z=-7\lambda$
! Hablar de «incompatible»: un sistema homogéneo nunca lo es.
# 1.11.5
Dadas las matrices:
$$A=\M{1 1;1 -2},\quad I=\M{1 0;0 1}$$
se pide:
a) (1 punto) Hallar dos constantes $a$ y $b$, tales que $A^2=aA+bI$.
b) (1 punto) Sin calcular explícitamente $A^3$ y $A^4$, y utilizando sólo la expresión anterior, obtener la matriz $A^5$.
~ Bajar potencias con una igualdad | potencias
> Cada vez que aparece $A^2$ se cambia por $-A+3I$: nunca hay que multiplicar matrices.
## a)
- $A^2=\M{2 -1;-1 5}$ y $aA+bI=\M{a+b a;a -2a+b}$.
= $a=-1$, $b=3$
## b)
- $A^3=-A^2+3A=4A-3I$. $A^4=4A^2-3A=-7A+12I$. $A^5=-7A^2+12A=19A-21I$.
= $A^5=\M{-2 19;19 -59}$
! Escribir $3$ en lugar de $3I$ al operar.
# 2.11.4
Dadas las rectas:
$$r\equiv\frac x2=\frac{y-1}3=\frac{z+4}{-1},\quad s\equiv\frac x1=\frac y1=\frac z4$$
se pide:
a) (2 puntos) Determinar la ecuación de la recta perpendicular común a $r$ y $s$
b) (1 punto) Calcular la mínima distancia entre las rectas $r$ y $s$.
~ La perpendicular común con dos planos | rectas planos distancias
> Con números feos es mejor dar la recta como corte de dos planos: no hace falta calcular los puntos.
## a)
- Dirección: $(2,3,-1)\times(1,1,4)=(13,-9,-1)$.
- Plano que contiene a $r$ y a esa dirección: $(2,3,-1)\times(13,-9,-1)=(-12,-11,-57)$. Plano con $s$: $(1,1,4)\times(13,-9,-1)=(35,53,-22)$.
= $\begin{cases}12x+11y+57z+217=0\\35x+53y-22z=0\end{cases}$
## b)
- De $(0,1,-4)$ a $(0,0,0)$: $(0,-1,4)*(13,-9,-1)=5$. Entre $|(13,-9,-1)|=\sqrt{251}$.
= $\frac5{\sqrt{251}}\approx0.32$ u
! Hacer pasar los dos planos por el mismo punto.
# 3.11.3
Dada la función:
$$f(x)=\frac{x^2+2}{x^2+1}$$
se pide:
a) (0,75 puntos) Estudiar los intervalos de crecimiento y decrecimiento de $f(x)$.
b) (0,75 puntos) Hallar los puntos de inflexión de la gráfica de $f(x)$.
c) (0,75 puntos) Hallar las asíntotas y dibujar la gráfica de $f(x)$.
d) (0,75 puntos) Hallar el área del recinto acotado que limitan la gráfica de $f(x)$, el eje de abscisas y las rectas $y=x+2$, $x=1$.
~ Una campana sobre su asíntota | monotonia curvatura limites areas
> $f(x)=1+\frac1{x^2+1}$: es la curva del arco tangente, subida una unidad.
## a)
- $f'(x)=\frac{-2x}{(x^2+1)^2}$.
= Crece en $(-\infty,0)$ y decrece en $(0,+\infty)$, con máximo en $(0,2)$.
## b)
- $f''(x)=\frac{6x^2-2}{(x^2+1)^3}=0$: $x=\pm\frac{\sqrt3}3$, con cambio de signo.
= $\left(\frac{\sqrt3}3,\frac74\right)$ y $\left(-\frac{\sqrt3}3,\frac74\right)$
## c)
- $x^2+1$ no se anula. En el infinito, $f(x)->1$.
= Horizontal $y=1$. Es simétrica respecto al eje $Y$ y siempre queda por encima de 1.
## d)
- $x+2=f(x)$ solo en $x=0$. De $-2$ a 0 el techo es la recta: un triángulo de área 2.
- De 0 a 1 el techo es la curva: $\int_0^1\left(1+\frac1{x^2+1}\right)dx=1+\frac\pi4$.
= $3+\frac\pi4\approx3.7854$ u²
! Empezar en $x=0$ y olvidar el triángulo de la izquierda.
%f 2 | (x^2+2)/(x^2+1) | 1 | -5 5 -.6 2.8
%f 3 | (x^2+2)/(x^2+1) | x+2 | -2.8 2 -.6 3.4
# 1.11.6
Dado el sistema:
$$\begin{cases}x+ay-z=a\\ax+2z=-2\\x+z=-2\end{cases}$$
a) (2 puntos) Discutirlo según los valores del parámetro $a$.
b) (1 punto) Resolverlo en el caso de $a=0$.
~ Una y que puede quedar libre | discusion sistemas
> La $y$ solo está en la primera ecuación, multiplicada por $a$: si $a=0$, desaparece.
## a)
- Por la columna de la $y$: $|A|=-a\D{a 2;1 1}=-a(a-2)$.
- Si $a=0$: $z=-1$, $x=-1$, y la primera, $x-z=0$, se cumple.
- Si $a=2$: la segunda da $x+z=-1$ y la tercera, $x+z=-2$.
= Determinado si $a\neq0$ y $a\neq2$; indeterminado si $a=0$; incompatible si $a=2$.
## b)
- La $y$ no aparece en ninguna ecuación: puede valer cualquier cosa.
= $x=-1$, $y=\lambda$, $z=-1$
! Dar $y=0$ en b) por no verla en las ecuaciones.
# 2.11.5
Dadas las rectas:
$$r\equiv x=\frac{y-1}2=\frac{z+1}{-1},\quad s\equiv\begin{cases}x+z=3\\2x-y=2\end{cases}$$
se pide:
a) (1 punto) Hallar la ecuación del plano $\pi$ determinado por $r$ y $s$.
b) (1 punto) Hallar la distancia desde el punto $A(0,1,-1)$ a la recta $s$.
~ Dos rectas paralelas y su distancia | planos distancias productos
> $s$ es $(x,\,2x-2,\,3-x)$: tiene la misma dirección que $r$. Y $A$ es un punto de $r$.
## a)
- De $(0,1,-1)$ a $(0,-2,3)$: $(0,-3,4)$. Normal: $(1,2,-1)\times(0,-3,4)=(5,-4,-3)$.
= $5x-4y-3z+1=0$
## b)
- El mismo producto vectorial da el área: $\frac{|(5,-4,-3)|}{|(1,2,-1)|}=\frac{\sqrt{50}}{\sqrt6}$.
= $\frac{5\sqrt3}3\approx2.89$ u
! Usar la distancia entre $A$ y el punto conocido de $s$, que es 5.
# 2.11.6
Sea el plano $\pi$ que contiene a los puntos $P(1,0,0)$, $Q(0,2,0)$ y $R(0,0,3)$. Se pide:
a) (1 punto) Hallar el volumen del tetraedro determinado por el origen de coordenadas y los puntos $P$, $Q$ y $R$.
b) (1 punto) Calcular las coordenadas del punto simétrico del origen de coordenadas respecto del plano $\pi$.
~ Los tres puntos en los ejes | areas-volumenes proyecciones planos
> El plano es $\frac x1+\frac y2+\frac z3=1$, o $6x+3y+2z=6$.
## a)
- $\frac16*1*2*3$.
= $1$ u³
## b)
- Perpendicular desde el origen: $(6t,3t,2t)$. En $\pi$, $49t=6$. El simétrico está al doble: $t=\frac{12}{49}$.
= $\left(\frac{72}{49},\frac{36}{49},\frac{24}{49}\right)$
! Pararse en $t=\frac6{49}$, que da el pie de la perpendicular.
# 3.11.4
Dada la función:
$$f(x)=\begin{cases}\dfrac{\sqrt x\ln x}{2^x}&\text{si }x>0\\x+k&\text{si }x<=0\end{cases}$$
donde $\ln x$ significa logaritmo neperiano de $x$, se pide:
a) (1 punto) Determinar el valor de $k$ para que la función sea continua en $\mathbb{R}$.
b) (1 punto) Hallar los puntos de corte con los ejes de coordenadas.
c) (1 punto) Obtener la ecuación de la recta tangente a la gráfica de la función en el punto de abscisa $x=1$.
~ Una raíz que vence al logaritmo | continuidad limites derivadas
> En $x=1$ el logaritmo vale 0: de la derivada del producto solo queda un trozo.
## a)
- $\sqrt x\ln x=\frac{\ln x}{x^{-1/2}}$, y por L'Hôpital, $\frac{1/x}{-\frac12x^{-3/2}}=-2\sqrt x->0$. $2^x->1$.
= $k=0$
## b)
- Para $x>0$, $\ln x=0$ en $x=1$. Para $x<=0$, $x+0=0$ en $x=0$.
= $(0,0)$ y $(1,0)$
## c)
- $f(1)=0$. Con $f(x)=\frac{\sqrt x}{2^x}*\ln x$, $f'(1)=\frac12*\frac11+(\ldots)*0=\frac12$.
= $y=\frac{x-1}2$
! Decir que el límite de a) es infinito porque lo es el del logaritmo.
%f 2 | x ; -9 ; 0 & sqrt(x)*ln(x)/2^x ; 0.0001 ; 60 | (x-1)/2 | -1.6 4 -1.6 1.6
`);
