PAU('mat', String.raw`
# 1.7.6
Dadas las matrices $A=\M{3 1;-8 -3}$, $I=\M{1 0;0 1}$
a) (1 punto) Comprobar que $|A^2|=|A|^2$, y que $|A+I|=|A|+|I|$
b) (0,5 puntos) Sea $M$ una matriz cuadrada de orden 2. ¿Se puede asegurar que se cumple $|M^2|=|M|^2$? Razonar la respuesta.
c) (1,5 puntos) Encontrar todas las matrices cuadradas $M$, de orden 2, tales que:
$$|M+I|=|M|+|I|$$
~ Lo que vale siempre y lo que no | determinantes matrices
> El determinante de un producto es el producto de los determinantes; con la suma, solo a veces.
## a)
- $|A|=-9+8=-1$ y $A^2=\M{1 0;0 1}$, con determinante $1=(-1)^2$.
- $A+I=\M{4 1;-8 -2}$, con determinante $-8+8=0$, y $|A|+|I|=-1+1=0$.
= Se cumplen las dos igualdades.
## b)
- $|M^2|=|M*M|=|M|*|M|$, por la propiedad del producto.
= Sí, siempre.
## c)
- Con $M=\M{a b;c d}$: $|M+I|=(a+1)(d+1)-bc=|M|+a+d+1$. Tiene que ser $|M|+1$.
= Las que cumplen $a+d=0$: $M=\M{a b;c -a}$
! Generalizar la igualdad de la suma a partir del ejemplo de a).
# 2.7.7
Se consideran los puntos $A(0,1,0)$ y $B(1,0,1)$. Se pide:
a) (1 punto) Escribir la ecuación que deben verificar los puntos $X(x,y,z)$ que equidistan de $A$ y $B$.
b) (0,5 puntos) Determinar la ecuación que verifican los puntos $X(x,y,z)$ cuya distancia a $A$ es igual a la distancia de $A$ a $B$.
c) (1,5 puntos) Escribir las ecuaciones paramétricas de la recta formada por los puntos $C(x,y,z)$ del plano $x+y+z=3$ tales que el triángulo $ABC$ es rectángulo con el ángulo recto en el vértice $A$.
~ Un plano, una esfera y una recta | distancias planos rectas
> Cada condición sobre distancias o ángulos se escribe como una ecuación en $x$, $y$, $z$.
## a)
- $x^2+(y-1)^2+z^2=(x-1)^2+y^2+(z-1)^2$, y los cuadrados se van.
= $2x-2y+2z-1=0$, un plano
## b)
- $|\overrightarrow{AB}|=|(1,-1,1)|=\sqrt3$.
= $x^2+(y-1)^2+z^2=3$, una esfera
## c)
- $\overrightarrow{AC}*\overrightarrow{AB}=x-(y-1)+z=0$, junto con $x+y+z=3$.
- Restando, $2y-1=3$: $y=2$, y queda $x+z=1$.
= $x=\lambda$, $y=2$, $z=1-\lambda$
! Poner el ángulo recto en $C$ o en $B$.
# 3.7.6
Calcular $\displaystyle\int_1^2\frac{dx}{x^2+2x}$
~ Dos fracciones simples | tecnicas-integracion definida
> $x^2+2x=x(x+2)$: la fracción se parte en dos con numeradores constantes.
- $\frac1{x(x+2)}=\frac12\left(\frac1x-\frac1{x+2}\right)$.
- $\frac12\left[\ln x-\ln(x+2)\right]_1^2=\frac12\left(\ln\frac12-\ln\frac13\right)$.
= $\frac12\ln\frac32\approx0.2027$
! Escribir $\ln(x^2+2x)$ como primitiva.
# 3.7.7
a) (1 punto) Calcular los valores de $a$ y $b$ para que la función
$$f(x)=\begin{cases}3x+2&\text{si }x<0\\x^2+2a\cos x&\text{si }0<=x<\pi\\ax^2+b&\text{si }x>=\pi\end{cases}$$
sea continua en todo valor de $x$.
b) (1 punto) Estudiar la derivabilidad de $f(x)$ para todos los valores $a$ y $b$ obtenidos en el apartado anterior.
~ Un pico y una unión suave | continuidad derivabilidad
> Los tres trozos son derivables por dentro: solo hay que mirar en 0 y en $\pi$.
## a)
- En 0: $2=2a$. En $\pi$: $\pi^2-2a=a\pi^2+b$, y con $a=1$, $b=-2$.
= $a=1$, $b=-2$
## b)
- Derivadas: 3, $2x-2\sin x$ y $2x$.
- En 0: 3 por la izquierda y 0 por la derecha. En $\pi$: $2\pi$ por los dos lados.
= Derivable en $\mathbb{R}-\{0\}$; en $x=0$ no lo es.
! Escribir $\cos\pi=1$.
%f 1 | 3*x+2 ; -60 ; 0 & x^2+2*cos(x) ; 0 ; 3.14159265 & x^2-2 ; 3.14159265 ; 60 | | -2.6 4.6 -5 17
# 1.7.7
a) (1 punto) Resolver el sistema de ecuaciones:
$$\begin{cases}x+y-3z=0\\2x+3y-z=5\end{cases}$$
b) (1 punto) Hallar la solución del sistema anterior tal que la suma de los valores correspondientes a cada una de las tres incógnitas sea igual a 4.
~ De infinitas, una | sistemas
> En b) no hace falta resolver otro sistema: basta con sumar la solución de a) e igualar a 4.
## a)
- Segunda menos el doble de la primera: $y+5z=5$. En la primera, $x=3z-y$.
= $x=8\lambda-5$, $y=5-5\lambda$, $z=\lambda$
## b)
- $(8\lambda-5)+(5-5\lambda)+\lambda=4\lambda=4$: $\lambda=1$.
= $x=3$, $y=0$, $z=1$
! Contestar $\lambda=1$ y no dar $x$, $y$, $z$.
# 1.7.8
a) (1 punto) Hallar todas las matrices $A=\M{a a;0 b}$ distintas de $\M{0 0;0 0}$ tales que $A^2=A$
b) (1 punto) Para cualquiera de las matrices $A$ obtenidas en el apartado a), calcular
$$M=A+A^2+A^3+\cdots+A^{10}$$
~ Matrices que no cambian al elevarlas | potencias matrices
> Si $A^2=A$, todas las potencias son $A$: la suma tiene diez sumandos iguales.
## a)
- $A^2=\M{a^2 a^2+ab;0 b^2}$. Entonces $a^2=a$, $b^2=b$ y $a^2+ab=a$.
- Si $a=0$, $b=1$ (con $b=0$ sale la nula). Si $a=1$, $1+b=1$ y $b=0$.
= $\M{0 0;0 1}$ y $\M{1 1;0 0}$
## b)
- $A^3=A^2*A=A*A=A$, y así todas: $M=10A$.
= $\M{0 0;0 10}$ o $\M{10 10;0 0}$, según la matriz
! Añadir la identidad: tiene un 0 arriba a la derecha y $a=1$, no es de esta forma.
% revisado: el original llama «1.)» al apartado a).
# 2.7.8
Un plano $\pi$ corta a los ejes de coordenadas en los puntos $A(1,0,0)$, $B(0,\lambda,0)$ y $C(0,0,4)$. Se pide:
a) (1,5 puntos) Hallar el valor de $\lambda>0$ de manera que el volumen del tetraedro $OABC$ (donde $O$ es el origen), sea 2.
b) (1,5 puntos) Para el valor de $\lambda$ obtenido en el apartado a), calcular la longitud de la altura del tetraedro $OABC$ correspondiente al vértice $O$.
~ La altura es una distancia | areas-volumenes distancias planos
> La altura desde $O$ es la distancia del origen al plano $ABC$.
## a)
- Volumen: $\frac16*1*\lambda*4=\frac{2\lambda}3=2$.
= $\lambda=3$
## b)
- Plano: $\frac x1+\frac y3+\frac z4=1$, es decir, $12x+4y+3z-12=0$.
- $d=\frac{12}{\sqrt{144+16+9}}$.
= $\frac{12}{13}\approx0.9231$ u
! Usar $\frac13$ en vez de $\frac16$ con las tres aristas.
% revisado: el original llama «1.)» al apartado a).
# 3.7.8
Dada la función $f(x)=xe^{2x}$, se pide:
a) (1,5 puntos) Dibujar su gráfica indicando su dominio, asíntotas, intervalos de crecimiento y decrecimiento, máximos y mínimos relativos, intervalos de concavidad y convexidad y puntos de inflexión.
b) (1,5 puntos) Calcular el área comprendida entre el eje $OX$ y la gráfica de $f(x)$ entre $-1<=x<=1$.
~ Estudio completo de $xe^{2x}$ | representacion curvatura areas tecnicas-integracion
> El signo de $f$ es el de $x$: el área se parte en 0.
## a)
- Dominio $\mathbb{R}$. $\lim_{x->-\infty}xe^{2x}=0$ y $\lim_{x->+\infty}xe^{2x}=+\infty$.
- $f'(x)=(1+2x)e^{2x}$: cambia de signo en $-\frac12$. $f''(x)=4(1+x)e^{2x}$: cambia en $-1$.
= Asíntota $y=0$ solo hacia $-\infty$. Decrece hasta $-\frac12$ y crece después: mínimo en $\left(-\frac12,-\frac1{2e}\right)$. Curvada hacia abajo antes de $-1$ y hacia arriba después: inflexión en $\left(-1,-\frac1{e^2}\right)$.
## b)
- Por partes, $\int xe^{2x}dx=\frac{e^{2x}}4(2x-1)$.
- De $-1$ a 0: $-\frac14+\frac3{4e^2}$, negativa. De 0 a 1: $\frac{e^2}4+\frac14$.
= $\frac{e^2}4+\frac12-\frac3{4e^2}\approx2.2458$ u²
! Integrar de $-1$ a 1 sin partir en 0.
%f 0 | x*exp(2*x) | | -3.2 1.1 -.5 2
%f 1 | x*exp(2*x) | | -1.6 1.3 -1.2 8.5
# 1.7.1
Dado el sistema de ecuaciones:
$$\begin{cases}2x+3y-z=k\\x+2y+3z=2\\kx+ky-4z=-1\end{cases}$$
a) (2 puntos) Discutirlo según los distintos valores de $k$.
b) (1 punto) Resolverlo cuando sea compatible indeterminado.
~ Nunca es incompatible | discusion sistemas
> Solo hay un valor especial, y en él la tercera ecuación es la primera menos la segunda.
## a)
- $|A|=\D{2 3 -1;1 2 3;k k -4}=4k-4$.
- Si $k=1$: primera menos segunda, $x+y-4z=-1$, que es la tercera.
= Determinado si $k\neq1$; indeterminado si $k=1$.
## b)
- $k=1$: segunda menos tercera, $y+7z=3$. Entonces $x=2-2y-3z$.
= $x=11\lambda-4$, $y=3-7\lambda$, $z=\lambda$
! Cambiar la $k$ del determinante y olvidar la del término independiente.
# 2.7.1
Un punto de luz situado en $P(0,1,1)$ proyecta la sombra de la recta:
$$x=y=-z$$
sobre el plano $\pi:x-z=0$.
Calcular las coordenadas del punto de esta proyección que pertenece al plano $z=1$.
~ La sombra de una recta | proyecciones planos
> Los rayos que pasan por la recta forman un plano: la sombra es donde ese plano corta a $\pi$.
- Plano de la luz y la recta: contiene $(0,0,0)$, el vector $(1,1,-1)$ y el punto $P$. $(1,1,-1)\times(0,1,1)=(2,-1,1)$: $2x-y+z=0$.
- Sombra: $x=z$ e $y=2x+z=3z$. Con $z=1$.
= $(1,3,1)$
! Proyectar en perpendicular: los rayos salen de $P$, no son paralelos.
# 2.7.2
Se consideran las rectas:
$$r:\frac x1=\frac{y-6}1=\frac{z-5}2\qquad s:\begin{cases}x=3+\lambda\\y=-4+3\lambda\\z=0\end{cases}$$
Hallar la ecuación de la recta que contiene al punto $P(2,-1,1)$ y cuyo vector director es perpendicular a los vectores directores de las dos rectas anteriores.
~ Un producto vectorial y listo | rectas productos
> Solo importan los vectores directores: los puntos de $r$ y $s$ no se usan.
- $(1,1,2)\times(1,3,0)=(-6,2,2)$, o $(-3,1,1)$.
= $\frac{x-2}{-3}=\frac{y+1}1=\frac{z-1}1$
! Leer el vector de $s$ como $(3,-4,0)$, que es un punto.
# 3.7.1
Dada la función:
$$f(x)=\frac{-4x}{(1+x^2)^2}$$
a) (2 puntos) Hallar sus máximos y mínimos locales y/o globales.
b) (1 punto) Determinar el valor del parámetro $a>0$ para el cual es:
$$\int_0^af(x)\,dx=-1$$
~ Extremos que además son globales | monotonia definida
> La función tiende a 0 por los dos lados: el punto más alto y el más bajo son los extremos relativos.
## a)
- $f'(x)=\frac{4(3x^2-1)}{(1+x^2)^3}=0$: $x=\pm\frac{\sqrt3}3$. Positiva, negativa, positiva.
- $f\left(\frac{\sqrt3}3\right)=\frac{-4\sqrt3/3}{16/9}=-\frac{3\sqrt3}4$, y es impar.
= Máximo local y global en $\left(-\frac{\sqrt3}3,\frac{3\sqrt3}4\right)$; mínimo local y global en $\left(\frac{\sqrt3}3,-\frac{3\sqrt3}4\right)$.
## b)
- $\int\frac{-4x}{(1+x^2)^2}\,dx=\frac2{1+x^2}$. $\frac2{1+a^2}-2=-1$: $1+a^2=2$.
= $a=1$
! Olvidar que la primitiva en 0 vale 2.
%f 0 | -4*x/(1+x^2)^2 | | -4.2 4.2 -1.8 1.8
# 1.7.2
Se consideran las matrices:
$$A=\M{2 2 -1;-1 -1 1;-1 -2 2}\qquad I=\M{1 0 0;0 1 0;0 0 1}$$
Se pide:
a) (1,5 puntos) Hallar $(A-I)^2$.
b) (1,5 puntos) Calcular $A^4$ haciendo uso del apartado anterior.
~ Una potencia sin multiplicar matrices | potencias matrices
> Si $(A-I)^2=0$, entonces $A^2=2A-I$: cada potencia se puede escribir con $A$ e $I$.
## a)
- $A-I=\M{1 2 -1;-1 -2 1;-1 -2 1}$: las tres filas son proporcionales, y al multiplicar todo se anula.
= $\M{0 0 0;0 0 0;0 0 0}$
## b)
- $A^2-2A+I=0$, así que $A^2=2A-I$.
- $A^4=(2A-I)^2=4A^2-4A+I=4(2A-I)-4A+I=4A-3I$.
= $\M{5 8 -4;-4 -7 4;-4 -8 5}$
! Desarrollar $(A-I)^2$ y cambiar $I$ por el número 1.
# 2.7.3
Dadas las rectas:
$$r:\frac{x+1}3=\frac{y+2}1=\frac{z+3}1\qquad s:\frac x{-1}=\frac{y+1}1=\frac{z-2}{-2}$$
a) (1,5 puntos) Hallar la ecuación del plano que contiene a $r$ y es paralelo a $s$.
b) (1,5 puntos) Calcular la distancia de $s$ al plano anterior.
~ De la recta al plano | planos distancias
> El plano se construye con un punto de $r$ y los dos vectores; la distancia, con un punto de $s$.
## a)
- $(3,1,1)\times(-1,1,-2)=(-3,5,4)$. Pasa por $(-1,-2,-3)$.
= $3x-5y-4z-19=0$
## b)
- $(0,-1,2)$ de $s$: $\frac{|0+5-8-19|}{\sqrt{50}}=\frac{22}{5\sqrt2}$.
= $\frac{11\sqrt2}5\approx3.11$ u
! Hacer pasar el plano por un punto de $s$.
# 3.7.2
a) (1 punto) Hallar el punto $P$ en el que se cortan las gráficas de las funciones:
$$f(x)=\frac2x\qquad g(x)=+\sqrt{x^2-3}$$
b) (1 punto) Hallar las ecuaciones de las rectas tangentes en el punto $P$ a cada una de las curvas anteriores y demostrar que son perpendiculares.
~ Curvas que se cruzan en ángulo recto | derivadas
> Dos rectas son perpendiculares cuando el producto de sus pendientes es $-1$.
## a)
- La raíz no es negativa, así que $x>0$. $\frac4{x^2}=x^2-3$: $x^4-3x^2-4=0$, $x^2=4$.
= $P(2,1)$
## b)
- $f'(x)=-\frac2{x^2}$ y $f'(2)=-\frac12$. $g'(x)=\frac x{\sqrt{x^2-3}}$ y $g'(2)=2$.
= $y=-\frac12x+2$ e $y=2x-3$. Son perpendiculares: $-\frac12*2=-1$.
! Dar también $x=-2$: ahí $f$ es negativa y $g$ no.
%f 0 | sqrt(x^2-3) ; 1.7320509 ; 60 | 2/x | -.7 5.4 -.6 4.8
# 3.7.3
Se considera la función:
$$f(x)=\frac1{2+\sin x-\cos x}$$
Se pide:
a) (1 punto) Calcular los extremos locales y/o globales en el intervalo $[-\pi,\pi]$
b) (1 punto) Comprobar la existencia de, al menos, un punto $c\in[-\pi,\pi]$ tal que $f''(c)=0$. (Sugerencia: utilizar el teorema de Rolle). Demostrar que en $c$ hay un punto de inflexión.
~ Rolle aplicado a la derivada | monotonia teoremas curvatura
> El teorema de Rolle vale para cualquier función derivable, también para $f'$: si $f'$ se anula en dos sitios, $f''$ se anula en medio.
## a)
- $f'(x)=-\frac{\cos x+\sin x}{(2+\sin x-\cos x)^2}=0$ cuando $\tan x=-1$: $x=-\frac\pi4$ y $x=\frac{3\pi}4$.
- $f\left(-\frac\pi4\right)=\frac1{2-\sqrt2}$, $f\left(\frac{3\pi}4\right)=\frac1{2+\sqrt2}$ y, en los extremos, $f(\pm\pi)=\frac13$.
= Máximo local y global en $x=-\frac\pi4$, de valor $\frac{2+\sqrt2}2\approx1.71$; mínimo local y global en $x=\frac{3\pi}4$, de valor $\frac{2-\sqrt2}2\approx0.29$.
## b)
- $f'$ es derivable y $f'\left(-\frac\pi4\right)=f'\left(\frac{3\pi}4\right)=0$. Por Rolle, hay un $c$ entre los dos con $f''(c)=0$.
- Con $D=2+\sin x-\cos x$, $f''(x)=\frac{-D^2+6D-4}{D^3}$, que se anula si $D=3-\sqrt5$ (el otro valor, $3+\sqrt5$, es demasiado grande).
- Entre $-\frac\pi4$ y $\frac{3\pi}4$, $D$ crece de $2-\sqrt2$ a $2+\sqrt2$: pasa una sola vez por $3-\sqrt5$, y ahí $f''$ cambia de negativa a positiva.
= Existe $c$ en $\left(-\frac\pi4,\frac{3\pi}4\right)$ con $f''(c)=0$, y es un punto de inflexión.
! Dar por hecho que $f''(c)=0$ basta para que haya inflexión: falta el cambio de signo.
%f 0 | 1/(2+sin(x)-cos(x)) ; -3.14159265 ; 3.14159265 | | -3.7 3.7 -.3 2.2
# 1.7.3
Dado el sistema homogéneo
$$\begin{cases}x+ky-z=0\\kx-y+z=0\\(k+1)x+y=0\end{cases}$$
averiguar para qué valores de $k$ tiene soluciones distintas de $x=y=z=0$. Resolverlo en tales casos.
~ Homogéneo con soluciones de sobra | discusion sistemas
> Un sistema homogéneo tiene más soluciones que la nula solo si su determinante es 0.
- $|A|=k^2-k-2=(k-2)(k+1)$.
- $k=2$: de la tercera, $y=-3x$; de la primera, $z=x+2y=-5x$.
- $k=-1$: de la tercera, $y=0$; de la primera, $z=x$.
= $k=2$: $x=\lambda$, $y=-3\lambda$, $z=-5\lambda$. $k=-1$: $x=\lambda$, $y=0$, $z=\lambda$
! Contestar que es incompatible: un sistema homogéneo nunca lo es.
# 1.7.4
Dada la matriz $A=\M{1 2;0 1}$ encontrar todas las matrices
$$P=\M{a b;c d}$$
tales que $AP=PA$.
~ Matrices que conmutan | matrices sistemas
> Se multiplican en los dos órdenes y se igualan los elementos uno a uno.
- $AP=\M{a+2c b+2d;c d}$ y $PA=\M{a 2a+b;c 2c+d}$.
- Primer elemento: $c=0$. Arriba a la derecha: $2d=2a$.
= $P=\M{a b;0 a}$, con $a$ y $b$ cualesquiera
! Dar solo la identidad como ejemplo: piden todas.
# 2.7.4
Sean las rectas:
$$r:\frac{x+1}{-2}=\frac{y-2}2=\frac z{-4}\qquad s:\frac{x-2}3=\frac{y+1}1=\frac{z+2}1$$
a) (1,5 puntos) Hallar la ecuación de la recta $t$ que pasa por el origen y corta a las dos rectas anteriores.
b) (1,5 puntos) Hallar la recta perpendicular común a las rectas $r$ y $s$.
~ Dos rectas que tocan a otras dos | rectas planos productos
> La recta $t$ está en el plano que forman el origen y $r$, y también en el del origen y $s$: es donde se cortan.
## a)
- El vector de $r$ se simplifica a $(1,-1,2)$. Plano de $O$ y $r$: $(-1,2,0)\times(1,-1,2)=(4,2,-1)$.
- Plano de $O$ y $s$: $(2,-1,-2)\times(3,1,1)=(1,-8,5)$.
- $(4,2,-1)\times(1,-8,5)=(2,-21,-34)$.
= $t:\frac x2=\frac y{-21}=\frac z{-34}$
## b)
- $R(-1+p,\,2-p,\,2p)$ y $S(2+3q,\,-1+q,\,-2+q)$. $\overrightarrow{RS}$ perpendicular a las dos: $6p-4q=2$ y $4p-11q=4$.
- $p=\frac3{25}$ y $q=-\frac8{25}$: $R\left(-\frac{22}{25},\frac{47}{25},\frac6{25}\right)$. Dirección: $(1,-1,2)\times(3,1,1)=(-3,5,4)$.
= $(x,y,z)=\left(-\frac{22}{25},\frac{47}{25},\frac6{25}\right)+\lambda(-3,5,4)$
! Hacer pasar la perpendicular común por el origen.
# 3.7.4
Se pide:
a) (1 punto) Dibujar la gráfica de la función $f(x)=\dfrac{2x}{x+1}$ indicando su dominio, intervalos de crecimiento y decrecimiento y asíntotas.
b) (1 punto) Demostrar que la función $a_n=\dfrac{2n}{n+1}$ es monótona creciente.
c) (1 punto) Calcular $\displaystyle\lim_{n->\infty}n^2(a_{n+1}-a_n)$
~ De la función a la sucesión | representacion limites
> La resta $a_{n+1}-a_n$ de b) es justo lo que hace falta en c).
## a)
- $f(x)=2-\frac2{x+1}$ y $f'(x)=\frac2{(x+1)^2}>0$.
= Dominio $\mathbb{R}-\{-1\}$. Crece en $(-\infty,-1)$ y en $(-1,+\infty)$. Asíntotas $x=-1$ e $y=2$.
## b)
- $a_{n+1}-a_n=\frac{2(n+1)}{n+2}-\frac{2n}{n+1}=\frac2{(n+1)(n+2)}>0$.
= Cada término es mayor que el anterior: es creciente.
## c)
- $\frac{2n^2}{(n+1)(n+2)}$: mismo grado arriba y abajo.
= $2$
! Demostrar b) calculando los tres primeros términos.
%f 0 | 2*x/(x+1) | 2 | -7 6 -4 8
# 1.7.5
Dada la matriz:
$$M=\M{2 1 -a;2a 1 -1;2 a 1}$$
a) (1,5 puntos) Determinar el rango de $M$ según los valores del parámetro $a$.
b) (1,5 puntos) Determinar para qué valores de $a$ existe la matriz inversa de $M$. Calcular dicha matriz inversa para $a=2$.
~ Tres valores que bajan el rango | rango inversa
> En los tres casos especiales el rango solo baja un escalón: siempre queda un menor de orden 2.
## a)
- $|M|=-2a^3+2a=-2a(a-1)(a+1)$.
- Si $a=0$, $\D{2 1;0 1}=2$. Si $a=1$, $\D{1 -1;1 1}=2$, con las filas segunda y tercera. Si $a=-1$, $\D{2 1;-2 1}=4$.
= Rango 2 si $a=0$, $a=1$ o $a=-1$; rango 3 en los demás casos.
## b)
- Existe cuando $|M|\neq0$. Con $a=2$, $|M|=-12$.
= Para $a$ distinto de 0, 1 y $-1$. Con $a=2$, $M^{-1}=\frac1{12}\M{-3 5 -1;6 -6 6;-6 2 2}$
! Olvidar el signo del determinante al dividir.
# 2.7.5
Sea $r$ la recta que pasa por el origen de coordenadas $O$ y tiene como vector director $\vec v=(4,3,1)$. Hallar un punto $P$ contenido en dicha recta, tal que si se llama $Q$ a su proyección sobre el plano $\pi:z=0$, el triángulo $OPQ$ tenga área 1.
~ Un triángulo de sombra | proyecciones areas-volumenes
> Proyectar sobre $z=0$ es quitar la altura: el triángulo tiene el ángulo recto en $Q$.
- $P(4t,3t,t)$ y $Q(4t,3t,0)$. Catetos: $|OQ|=5|t|$ y $|PQ|=|t|$.
- $\frac{5t^2}2=1$: $t=\pm\frac{\sqrt{10}}5$.
= $P\left(\frac{4\sqrt{10}}5,\frac{3\sqrt{10}}5,\frac{\sqrt{10}}5\right)$, o el opuesto
! Tomar $OP$ como cateto: es la hipotenusa.
# 2.7.6
Determinar la posición relativa de las rectas:
$$r:\frac{x+4}{-3}=\frac{y-7}4=\frac z1\qquad s:\begin{cases}x+2y-5z-5=0\\2x+y+2z-4=0\end{cases}$$
~ Paralelas o la misma | posiciones rectas
> Si los vectores son proporcionales quedan dos opciones, y un punto decide entre ellas.
- $s$: $(1,2,-5)\times(2,1,2)=(9,-12,-3)=-3(-3,4,1)$, proporcional al de $r$.
- $(-4,7,0)$ de $r$ en la primera ecuación de $s$: $-4+14-0-5=5\neq0$.
= Son paralelas y distintas.
! Parar al ver que los vectores son proporcionales.
# 3.7.5
Se pide:
a) (1,5 puntos) Estudiar y representar gráficamente la función:
$$f(x)=\frac1{(x-2)^2}$$
b) (1,5 puntos) Hallar el área de la región acotada comprendida entre la gráfica de la función anterior y las rectas $y=1$, $x=5/2$.
~ Una chimenea en $x=2$ | representacion areas
> El denominador es un cuadrado: la función es positiva y se va a $+\infty$ por los dos lados de 2.
## a)
- Dominio $\mathbb{R}-\{2\}$. $\lim_{x->2}f(x)=+\infty$ y $\lim_{x->\pm\infty}f(x)=0$.
- $f'(x)=\frac{-2}{(x-2)^3}$ y $f''(x)=\frac6{(x-2)^4}>0$.
= Asíntotas $x=2$ e $y=0$. Crece en $(-\infty,2)$ y decrece en $(2,+\infty)$; curvada hacia arriba; sin extremos. Corta al eje $Y$ en $\left(0,\frac14\right)$.
## b)
- $f(x)=1$ en 1 y 3. La recta $x=\frac52$ está entre 2 y 3, donde la curva va por encima de 1.
- $\int_{5/2}^3\left(\frac1{(x-2)^2}-1\right)dx=\left[-\frac1{x-2}-x\right]_{5/2}^3=1-\frac12$.
= $\frac12$ u²
! Integrar desde 1: el recinto cruzaría la asíntota.
%f 0 | 1/(x-2)^2 | | -1.7 5.7 -.6 5
%f 1 | 1/(x-2)^2 ; 2.05 ; 60 | 1 | -.4 4.2 -.5 5
%area 1 2.5 3 1/2
`);
