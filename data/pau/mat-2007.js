PAU('mat', String.raw`
# 1.8.6
Dado el sistema de ecuaciones lineales
$$\begin{cases}x+(k+1)y+2z=-1\\kx+y+z=k\\(k-1)x-2y-z=k+1\end{cases}$$
se pide:
a) (2 puntos) Discutirlo según los distintos valores de $k$.
b) (1 punto) Resolverlo cuando tenga infinitas soluciones.
~ Uno sin solución y otro con infinitas | discusion sistemas
> Hay dos valores especiales y se comportan distinto: con $k=2$ la tercera ecuación es la segunda menos la primera.
## a)
- $|A|=2k^2-5k+2=(2k-1)(k-2)$.
- Si $k=2$: segunda menos primera es $x-2y-z=3$, la tercera.
- Si $k=\frac12$: la segunda y la tercera suman $-y=2$; con $y=-2$, la primera da $x+2z=2$ y la segunda, $x+2z=5$.
= Determinado si $k\neq2$ y $k\neq\frac12$; indeterminado si $k=2$; incompatible si $k=\frac12$.
## b)
- $k=2$: de la segunda, $z=2-2x-y$. En la primera, $-3x+y=-5$.
= $x=\lambda$, $y=3\lambda-5$, $z=7-5\lambda$
! Dar por hecho que los dos valores que anulan el determinante tienen infinitas soluciones.
# 2.8.6
Hallar los puntos de la recta $r:\dfrac{x-3}1=\dfrac{y-5}1=\dfrac{z+1}1$ cuya distancia al plano $\pi:2x-y+2z+1=0$ es igual a 1.
~ Dos puntos a distancia 1 | distancias rectas
> El punto general de la recta, dentro de la fórmula de la distancia, deja una ecuación con valor absoluto.
- $(3+t,\,5+t,\,-1+t)$: $\frac{|2(3+t)-(5+t)+2(-1+t)+1|}3=\frac{|3t|}3=|t|=1$.
= $(4,6,0)$ y $(2,4,-2)$
! Olvidar $t=-1$.
# 2.8.7
Se consideran las rectas:
$$r:\begin{cases}x-y=3\\x+y-z=0\end{cases}\qquad s:\begin{cases}x-z=4\\2x-y=7\end{cases}$$
Hallar la ecuación continua de la recta que contiene al punto $P(2,-1,2)$ y cuyo vector director es perpendicular a los vectores directores de las dos rectas anteriores.
~ Perpendicular a dos vectores | rectas productos
> Un vector perpendicular a otros dos es su producto vectorial: se usa tres veces en este problema.
- $r$: $(1,-1,0)\times(1,1,-1)=(1,1,2)$.
- $s$: con $x=t$, $y=2t-7$, $z=t-4$: $(1,2,1)$.
- $(1,1,2)\times(1,2,1)=(-3,1,1)$.
= $\frac{x-2}{-3}=\frac{y+1}1=\frac{z-2}1$
! Usar los vectores normales de los planos como si fueran los directores de las rectas.
# 3.8.7
a) (1,5 puntos) Hallar los máximos y los mínimos relativos y los puntos de inflexión de la función: $f(x)=\dfrac{3x^2+x+3}{x^2+1}$
b) (1,5 puntos) Determinar una función $F(x)$ tal que su derivada sea $f(x)$ y además $F(0)=4$.
~ Dividir antes de empezar | monotonia curvatura tecnicas-integracion
> $f(x)=3+\frac x{x^2+1}$: así las derivadas y la integral quedan mucho más cortas.
## a)
- $f'(x)=\frac{1-x^2}{(x^2+1)^2}=0$ en $\pm1$: positiva entre los dos.
- $f''(x)=\frac{2x(x^2-3)}{(x^2+1)^3}=0$ en 0 y $\pm\sqrt3$, con cambio de signo en los tres.
= Mínimo en $\left(-1,\frac52\right)$ y máximo en $\left(1,\frac72\right)$. Inflexiones en $(0,3)$, $\left(\sqrt3,3+\frac{\sqrt3}4\right)$ y $\left(-\sqrt3,3-\frac{\sqrt3}4\right)$.
## b)
- $F(x)=3x+\frac12\ln(x^2+1)+C$ y $F(0)=C=4$.
= $F(x)=3x+\frac12\ln(x^2+1)+4$
! Olvidar la constante, que es la que da $F(0)=4$.
%f 0 | 3+x/(x^2+1) | | -5 5 -.5 4.3
# 1.8.7
Calcular una matriz cuadrada $X$ sabiendo que verifica
$$XA^2+BA=A^2$$
siendo $A=\M{0 0 -1;0 -1 0;-1 0 0}$ y $B=\M{0 0 -2;0 -2 0;-2 0 0}$.
~ Mirar antes de operar | ecmatriciales potencias
> $B=2A$ y $A^2=I$: con eso la ecuación se queda en nada.
- $A^2=I$, y $BA=2A*A=2I$.
- La ecuación es $X+2I=I$.
= $X=-I=\M{-1 0 0;0 -1 0;0 0 -1}$
! Lanzarse a calcular $A^{-1}$ sin mirar las matrices.
# 1.8.8
Dado el sistema de ecuaciones
$$\begin{cases}x+2y-3z=3\\2x+3y+z=5\end{cases}$$
se pide:
a) (1 punto) Calcular $a$ y $b$ de manera que al añadir una tercera ecuación de la forma $ax+y+bz=1$ el sistema resultante tenga las mismas soluciones que el sistema original.
b) (1 punto) Calcular las soluciones del sistema dado tales que la suma de los valores de las incógnitas sea igual a 4.
~ Una ecuación que no añade nada | sistemas rango
> La tercera ecuación tiene que ser una mezcla de las otras dos: $p$ veces la primera más $q$ veces la segunda.
## a)
- En la $y$: $2p+3q=1$. En el término independiente: $3p+5q=1$. Sale $p=2$ y $q=-1$.
- $a=p+2q=0$ y $b=-3p+q=-7$.
= $a=0$, $b=-7$
## b)
- Se añade $x+y+z=4$. Primera menos esta: $y-4z=-1$. Segunda menos el doble: $y-z=-3$. Entonces $3z=-2$.
= $x=\frac{25}3$, $y=-\frac{11}3$, $z=-\frac23$
! Usar en b) la tercera ecuación de a).
# 2.8.8
Sean las rectas
$$r:\frac x1=\frac{y-1}{-1}=\frac{z-2}2,\quad s:\begin{cases}x-3y-5=0\\x-3z-8=0\end{cases}$$
a) (1,5 puntos) Hallar la ecuación del plano $\pi$ que contiene a $r$ y es paralelo a $s$.
b) (1,5 puntos) Calcular la distancia entre el plano $\pi$ y la recta $s$.
~ Un plano paralelo a una recta | planos distancias rectas
> Como $s$ es paralela al plano, todos sus puntos están a la misma distancia: vale cualquiera.
## a)
- $s$: con $z=t$, $x=3t+8$ e $y=t+1$: vector $(3,1,1)$ y punto $(8,1,0)$.
- $(1,-1,2)\times(3,1,1)=(-3,5,4)$. Pasa por $(0,1,2)$.
= $3x-5y-4z+13=0$
## b)
- $\frac{|3*8-5*1-0+13|}{\sqrt{50}}=\frac{32}{5\sqrt2}$.
= $\frac{16\sqrt2}5\approx4.53$ u
! Tomar un punto de $r$ en b): está en el plano y daría 0.
# 3.8.8
Sea $g(x)$ una función continua y derivable para todo valor real de $x$, de la que se conoce la siguiente información:
* $g'(x)>0$ para todo $x\in(-\infty,0)\cup(2,+\infty)$, mientras que $g'(x)<0$ para todo $x\in(0,2)$.
* $g''(x)>0$ para todo $x\in(1,3)$ y $g''(x)<0$ para todo $x\in(-\infty,1)\cup(3,+\infty)$.
* $g(-1)=0$, $g(0)=2$, $g(2)=1$.
* $\displaystyle\lim_{x->-\infty}g(x)=-\infty$ y $\displaystyle\lim_{x->+\infty}g(x)=3$
Teniendo en cuenta los datos anteriores, se pide:
a) (1 punto) Analizar razonadamente la posible existencia o no existencia de asíntotas verticales, horizontales u oblicuas.
b) (1 punto) Dibujar de manera esquemática la gráfica de la función $g(x)$.
c) (1 punto) Si $G(x)=\displaystyle\int_0^xg(t)\,dt$ encontrar un valor $x_0$ tal que su derivada $G'(x_0)=0$
~ Dibujar sin fórmula | representacion monotonia curvatura
> Cada dato es una instrucción para el lápiz: sube, baja, se curva hacia arriba o hacia abajo, pasa por aquí.
## a)
- Vertical: $g$ es continua en todo $\mathbb{R}$, así que no se va a infinito en ningún punto.
- Hacia $+\infty$ el límite es 3. Hacia $-\infty$ es $-\infty$: no hay horizontal, y los datos no dicen si se acerca a una recta inclinada.
= Ninguna vertical; horizontal $y=3$ solo hacia $+\infty$; hacia $-\infty$ podría haber una oblicua, pero no se puede asegurar.
## b)
- Máximo en $(0,2)$, mínimo en $(2,1)$, inflexiones en $x=1$ y $x=3$, y corte en $(-1,0)$.
= Sube desde $-\infty$ por $(-1,0)$ hasta $(0,2)$, baja hasta $(2,1)$ y vuelve a subir hacia $y=3$ sin llegar.
## c)
- $G'(x)=g(x)$, y $g(-1)=0$.
= $x_0=-1$
! Buscar en c) un punto donde se anule $g'$.
%f 1 | 2-2*x^2 ; -60 ; 0 & 2-0.75*x^2+0.25*x^3 ; 0 ; 2 & 3-2*exp(0-(x-2)^2/2) ; 2 ; 60 | 3 | -2.2 7 -2.4 4
# 1.8.1
Dado el sistema de ecuaciones:
$$\begin{cases}x+ky+k^2z=1\\x+ky-kz=k^2\\-x+ky-k^2z=k^2\end{cases}$$
a) (2 puntos) Discutirlo según los distintos valores de $k$.
b) (1 punto) Resolverlo para $k=-1$.
~ Dos ecuaciones que se repiten | discusion sistemas
> Con $k=-1$ las dos primeras ecuaciones son la misma; con $k=0$ se contradicen.
## a)
- $|A|=2k^3+2k^2=2k^2(k+1)$.
- Si $k=0$: $x=1$ y $x=0$.
- Si $k=-1$: las dos primeras son $x-y+z=1$, y la tercera, $-x-y-z=1$.
= Determinado si $k\neq0$ y $k\neq-1$; incompatible si $k=0$; indeterminado si $k=-1$.
## b)
- Primera más tercera: $-2y=2$. Con $y=-1$, $x+z=0$.
= $x=-\lambda$, $y=-1$, $z=\lambda$
! Dejar la $y$ en función de $\lambda$.
# 2.8.1
Se considera la recta $r:\begin{cases}x-y=0\\x+2y+3z=0\end{cases}$ y el punto $P(1,1,1)$. Dado el punto $Q(0,0,0)$ de $r$, hallar todos los puntos $A$ contenidos en $r$ tales que el triángulo de vértices $A$, $P$ y $Q$ tenga área 1.
~ Fijar el área | areas-volumenes rectas
> $Q$ es el origen: los lados del triángulo son directamente las coordenadas de $A$ y de $P$.
- $r$: $x=y=t$ y $z=-t$, así que $A(t,t,-t)$.
- $(t,t,-t)\times(1,1,1)=(2t,-2t,0)$, de módulo $2\sqrt2\,|t|$. Área: $\sqrt2\,|t|=1$.
= $\left(\frac{\sqrt2}2,\frac{\sqrt2}2,-\frac{\sqrt2}2\right)$ y $\left(-\frac{\sqrt2}2,-\frac{\sqrt2}2,\frac{\sqrt2}2\right)$
! Olvidar el $\frac12$ del triángulo.
# 2.8.2
a) (1,5 puntos) Calcula la ecuación general de un plano $\pi_1$ que contiene a la recta
$$r:\begin{cases}x=1+\lambda\\y=-1+2\lambda\\z=\lambda\end{cases}$$
y es perpendicular al plano $\pi_2:2x+y-z=2$.
b) (0,5 puntos) Determinar las ecuaciones paramétricas de la recta intersección de los planos $\pi_1$ y $\pi_2$.
~ Planos perpendiculares | planos rectas productos
> El normal de $\pi_1$ es perpendicular a dos cosas: a la recta y al normal de $\pi_2$.
## a)
- $(1,2,1)\times(2,1,-1)=(-3,3,-3)$, o $(1,-1,1)$. Pasa por $(1,-1,0)$.
= $\pi_1:x-y+z=2$
## b)
- Sumando los dos planos, $3x=4$. En $\pi_1$, $z=y+\frac23$.
= $x=\frac43$, $y=\lambda$, $z=\lambda+\frac23$
! Dar $r$ como intersección: $r$ no está en $\pi_2$.
# 3.8.1
a) (1 punto) Si $f$ es una función continua, obtener $F'(x)$ siendo $F(x)=\displaystyle\int_0^x(f(t)+t^2+t^3)\,dt$
b) (2 puntos) Si $f(1)=1$ y además $\displaystyle\int_0^1f(t)\,dt=1$, hallar la ecuación de la recta tangente a la gráfica de $F(x)$ en el punto $(1,F(1))$.
~ El teorema fundamental del cálculo | teoremas definida derivadas
> Derivar una integral de 0 a $x$ devuelve lo que había dentro, con $x$ en lugar de $t$.
## a)
- Lo de dentro es continuo: se aplica el teorema fundamental.
= $F'(x)=f(x)+x^2+x^3$
## b)
- $F(1)=1+\frac13+\frac14=\frac{19}{12}$ y $F'(1)=1+1+1=3$.
- $y-\frac{19}{12}=3(x-1)$.
= $y=3x-\frac{17}{12}$
! Usar $f(1)$ como $F(1)$.
# 1.8.2
Dada la matriz
$$M=\M{2 -1 \lambda;2 -\lambda 1;2\lambda -1 1}$$
a) (1,5 puntos) Determinar el rango de $M$ según los valores del parámetro $\lambda$.
b) (1,5 puntos) Determinar para qué valores de $\lambda$ existe la matriz inversa de $M$. Calcular dicha inversa para $\lambda=0$.
~ De rango 3 a rango 1 | rango inversa
> Con $\lambda=1$ las tres filas son $(2,-1,1)$: el rango baja dos escalones de golpe.
## a)
- $|M|=2\lambda^3-6\lambda+4=2(\lambda-1)^2(\lambda+2)$. En $\lambda=-2$, $\D{2 -1;2 2}=6\neq0$.
= Rango 3 si $\lambda\neq1$ y $\lambda\neq-2$; rango 2 si $\lambda=-2$; rango 1 si $\lambda=1$.
## b)
- Existe cuando $|M|\neq0$. Con $\lambda=0$, $|M|=4$.
= Para $\lambda\neq1$ y $\lambda\neq-2$. Con $\lambda=0$, $M^{-1}=\frac14\M{1 1 -1;-2 2 -2;-2 2 2}$
! Decir que el rango es 2 siempre que el determinante es 0.
# 2.8.3
Se consideran el punto $P(1,0,1)$ y la recta:
$$r:\frac{x-1}1=\frac y2=\frac{z+1}{-1}$$
y el plano $\pi:x+y+z=0$. Se pide:
a) (1,5 puntos) Obtener un punto $P'$, simétrico de $P$ respecto del plano $\pi$.
b) (1,5 puntos) Determinar la ecuación de la recta $s$ que contiene al punto $P$, corta a la recta $r$ y es paralela al plano $\pi$.
~ Simétrico y recta con condiciones | proyecciones rectas posiciones
> En b) se busca el punto de $r$ que, unido con $P$, da un vector perpendicular al normal del plano.
## a)
- $(1+t,\,t,\,1+t)$ en $\pi$: $2+3t=0$, $t=-\frac23$. El simétrico, con $t=-\frac43$.
= $P'\left(-\frac13,-\frac43,-\frac13\right)$
## b)
- $X(1+t,\,2t,\,-1-t)$ de $r$: $\overrightarrow{PX}=(t,2t,-2-t)$. Por $(1,1,1)$: $2t-2=0$, $t=1$ y $\overrightarrow{PX}=(1,2,-3)$.
= $s:\frac{x-1}1=\frac y2=\frac{z-1}{-3}$
! Pedir que $\overrightarrow{PX}$ sea proporcional al normal: eso sería perpendicular al plano.
# 3.8.2
Dada la función $f(x)=6x^2-x^3$, se pide:
a) (1 punto) Hallar un valor $a>0$ tal que la recta tangente a la gráfica de $f$ en el punto $(a,f(a))$ sea paralela a la recta $y=-15x$.
b) (1 punto) Hallar el área de la región acotada limitada por la gráfica de $f$ y la parte positiva del eje $OX$.
~ Pendiente $-15$ | derivadas areas
> Rectas paralelas, misma pendiente: la derivada en $a$ tiene que valer $-15$.
## a)
- $f'(a)=12a-3a^2=-15$: $a^2-4a-5=0$, con soluciones 5 y $-1$.
= $a=5$
## b)
- $x^2(6-x)=0$ en 0 y 6. $\int_0^6(6x^2-x^3)\,dx=432-324$.
= $108$ u²
! Igualar $f(a)$ a $-15a$ en vez de las pendientes.
%f 0 | 6*x^2-x^3 | 100-15*x | -2.2 8.4 -25 45
%f 1 | 6*x^2-x^3 | | -1.6 7 -12 38
%area 1 0 6 108
# 3.8.3
Obtener el valor de $k$ sabiendo que
$$\lim_{x->\infty}\left(\frac{x+3}x\right)^{kx+5}=e^2$$
~ El exponente que falta | limites
> La base es $1+\frac3x$: el límite es $e$ elevado a lo que tienda $\frac3x(kx+5)$.
- $\lim\frac{3(kx+5)}x=3k$, así que el límite es $e^{3k}$.
- $3k=2$.
= $k=\frac23$
! Pensar que el 5 del exponente influye en el resultado.
# 1.8.3
Estudiar el rango de la matriz $\M{m m-1 m(m-1);m 1 m;m 1 m-1}$ según los valores del parámetro $m$.
~ Restar las dos últimas filas | rango determinantes
> La segunda fila menos la tercera es $(0,0,1)$: el determinante se queda en uno de orden 2.
- $|A|=-\D{m m-1;m 1}=m^2-2m=m(m-2)$.
- Si $m=0$: $\D{-1 0;1 -1}=1\neq0$, con las columnas segunda y tercera.
- Si $m=2$: $\D{1 2;1 1}=-1\neq0$, con las mismas columnas.
= Rango 3 si $m\neq0$ y $m\neq2$; rango 2 si $m=0$ o $m=2$.
! Dividir entre $m$ y perder el caso $m=0$.
# 1.8.4
Sean las matrices
$$A=\M{2 0;0 -1}\qquad B=\M{8 -9;6 -7}$$
Hallar una matriz $X$ tal que $XAX^{-1}=B$
~ Una de muchas | ecmatriciales sistemas
> Multiplicando por $X$ a la derecha desaparece la inversa: $XA=BX$, que es un sistema.
- Con $X=\M{a b;c d}$: $\M{2a -b;2c -d}=\M{8a-9c 8b-9d;6a-7c 6b-7d}$.
- Queda $2a=3c$ y $b=d$. Se elige $a=3$, $c=2$, $b=d=1$, que da $|X|=1\neq0$.
= $X=\M{3 1;2 1}$, por ejemplo
! Elegir valores que den $|X|=0$: $X$ tiene que tener inversa.
# 2.8.4
Dados el punto $A(1,-2,-3)$, la recta $r:\begin{cases}x+y+1=0\\z=0\end{cases}$ y el plano $\pi:x-2y-3z+1=0$, se pide:
a) (1,5 puntos) Ecuación del plano que pasa por $A$, es paralelo a $r$ y perpendicular a $\pi$.
b) (1,5 puntos) Ecuación de la recta que pasa por $A$, corta a $r$ y es paralela a $\pi$.
~ Un plano y una recta a medida | planos rectas productos
> Paralelo a $r$ y perpendicular a $\pi$: el plano contiene las direcciones del vector de $r$ y del normal de $\pi$.
## a)
- $r$ tiene vector $(1,-1,0)$. $(1,-1,0)\times(1,-2,-3)=(3,3,-1)$. Pasa por $A$: $3-6+3=0$.
= $3x+3y-z=0$
## b)
- $X(t,-1-t,0)$ de $r$: $\overrightarrow{AX}=(t-1,1-t,3)$. Por $(1,-2,-3)$: $3t-12=0$, $t=4$ y $\overrightarrow{AX}=(3,-3,3)$.
= $\frac{x-1}1=\frac{y+2}{-1}=\frac{z+3}1$
! Tomar el normal de $\pi$ como normal del plano de a): saldría paralelo, no perpendicular.
# 3.8.4
Se considera la función $f(x)=x^2+m$, donde $m>0$ es una constante.
a) (1,5 puntos) Para cada valor de $m$ hallar el valor de $a>0$ tal que la recta tangente a la gráfica de $f$ en el punto $(a,f(a))$ pase por el origen de coordenadas.
b) (1,5 puntos) Hallar el valor de $m$ para que la recta $y=x$ sea tangente a la gráfica de $f(x)$.
~ Tangentes que pasan por el origen | derivadas
> $y=x$ también pasa por el origen: b) es un caso de a) en el que la pendiente vale 1.
## a)
- $y=2a(x-a)+a^2+m$. En $(0,0)$: $0=-a^2+m$.
= $a=\sqrt m$
## b)
- Pendiente 1: $2a=1$, $a=\frac12$. Entonces $m=a^2$.
= $m=\frac14$
! Igualar $x^2+m=x$ y no pedir que la solución sea única.
%f 1 | x^2+1/4 | x | -1.3 1.8 -.6 2.2
# 1.8.5
Dadas las matrices
$$A=\M{5 2 0;2 5 0;0 0 1}\qquad B=\M{a b 0;c c 0;0 0 1}$$
Se pide:
a) (1,5 puntos) Encontrar las condiciones que deben cumplir $a$, $b$ y $c$ para que se verifique $AB=BA$.
b) (1,5 puntos) Para $a=b=c=1$, calcular $B^{10}$.
~ Conmutar y elevar a diez | matrices potencias
> Con unos en la esquina, cada potencia dobla la anterior: $B^2$ tiene doses, $B^3$ cuatros.
## a)
- $AB=\M{5a+2c 5b+2c 0;2a+5c 2b+5c 0;0 0 1}$ y $BA=\M{5a+2b 2a+5b 0;7c 7c 0;0 0 1}$.
- El primer elemento da $b=c$ y el segundo, $a=c$. Los demás se cumplen.
= $a=b=c$
## b)
- $B^2=\M{2 2 0;2 2 0;0 0 1}$, $B^3=\M{4 4 0;4 4 0;0 0 1}$: en la esquina, $2^{n-1}$.
= $B^{10}=\M{512 512 0;512 512 0;0 0 1}$
! Doblar también el 1 de abajo.
# 2.8.5
Sean los puntos
$$A(\lambda,2,\lambda),\quad B(2,-\lambda,0),\quad C(\lambda,0,\lambda+2)$$
a) (1 punto) ¿Existe algún valor de $\lambda$ para el que los puntos $A$, $B$ y $C$ están alineados?
b) (1 punto) Comprobar que si $A$, $B$ y $C$ no están alineados el triángulo que forman es isósceles.
c) (1 punto) Calcular la ecuación del plano que contiene al triángulo $ABC$ para el valor $\lambda=0$ y hallar la distancia de este plano al origen de coordenadas.
~ Un triángulo siempre isósceles | vectores planos distancias
> Los lados se comparan con sus cuadrados: así no aparece ninguna raíz.
## a)
- $\overrightarrow{AC}=(0,-2,2)$ y $\overrightarrow{AB}=(2-\lambda,-\lambda-2,-\lambda)$. Para ser proporcionales, $\lambda=2$, pero entonces $\overrightarrow{AB}=(0,-4,-2)$.
= No, ninguno.
## b)
- $|\overrightarrow{AB}|^2=(2-\lambda)^2+(\lambda+2)^2+\lambda^2=3\lambda^2+8$.
- $|\overrightarrow{BC}|^2=(\lambda-2)^2+\lambda^2+(\lambda+2)^2=3\lambda^2+8$.
= $AB$ y $BC$ miden lo mismo para cualquier $\lambda$.
## c)
- $A(0,2,0)$, $B(2,0,0)$, $C(0,0,2)$: los tres suman 2. Distancia: $\frac2{\sqrt3}$.
= $x+y+z=2$, a $\frac{2\sqrt3}3\approx1.15$ u del origen
! Comprobar b) solo con un valor de $\lambda$.
# 3.8.5
Dada la función $f(x)=\dfrac{x^2-12}{x^2+4}$ calcular el área de la región acotada encerrada por su gráfica y el eje $OX$.
~ Un arcotangente escondido | areas tecnicas-integracion
> Se divide primero: $f(x)=1-\frac{16}{x^2+4}$, y lo que queda es un arcotangente.
- Cortes: $x^2=12$, $x=\pm2\sqrt3$. En medio la función es negativa ($f(0)=-3$) y es par.
- $\int\frac{16}{x^2+4}\,dx=8\arctan\frac x2$.
- Área $=2\left[8\arctan\frac x2-x\right]_0^{2\sqrt3}=2\left(\frac{8\pi}3-2\sqrt3\right)$.
= $\frac{16\pi}3-4\sqrt3\approx9.827$ u²
! Usar la calculadora en grados para $\arctan\sqrt3$: son $\frac\pi3$ radianes.
%f 0 | (x^2-12)/(x^2+4) | | -7 7 -3.6 1.6
%area 0 -3.4641016 3.4641016 4*sqrt(3)-16*pi/3
# 3.8.6
Dibujar la gráfica de la función
$$f(x)=\frac{|x|}{2-x}$$
indicando su dominio, intervalos de crecimiento y decrecimiento y asíntotas.
~ Dos asíntotas horizontales | representacion limites monotonia
> El valor absoluto parte la función en dos, y cada parte tiene su propia asíntota horizontal.
- Si $x<0$, $f(x)=\frac{-x}{2-x}$, con $f'(x)=\frac{-2}{(2-x)^2}<0$. Si $x>0$, $f(x)=\frac x{2-x}$, con $f'(x)=\frac2{(2-x)^2}>0$.
- $\lim_{x->-\infty}f(x)=1$ y $\lim_{x->+\infty}f(x)=-1$. En $x=2$ el denominador es 0.
= Dominio $\mathbb{R}-\{2\}$. Decrece en $(-\infty,0)$; crece en $(0,2)$ y $(2,+\infty)$; mínimo en $(0,0)$. Asíntotas $x=2$, $y=1$ hacia $-\infty$ e $y=-1$ hacia $+\infty$.
! Dar una sola asíntota horizontal.
%f 0 | abs(x)/(2-x) | | -8 9 -8 6
`);
