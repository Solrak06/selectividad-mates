PAU('mat', String.raw`
# 1.3.7
Se considera el siguiente sistema de ecuaciones, dependientes del parámetro real $\lambda$:
$$\begin{cases}x+y+\lambda z=\lambda^2\\y-z=\lambda\\x+\lambda y+z=\lambda\end{cases}$$
a) (1,5 puntos) Discutir el sistema según los diferentes valores del parámetro $\lambda$.
b) (1 punto) Resolver el sistema en los casos en que sea posible.
c) (0,5 puntos) En el caso $\lambda=2$, indicar la posición relativa de los tres planos cuyas ecuaciones forman el sistema.
~ Un determinante que siempre es 0 | discusion sistemas posiciones
> No hay ningún valor con solución única: la duda es si hay infinitas o ninguna.
## a)
- $|A|=0$ para cualquier $\lambda$. Primera menos tercera: $(1-\lambda)(y-z)=-\lambda(1-\lambda)$.
- Si $\lambda=1$, es $0=0$. Si $\lambda\neq1$, $y-z=-\lambda$, y la segunda dice $y-z=\lambda$: hace falta $\lambda=0$.
= Indeterminado si $\lambda=0$ o $\lambda=1$; incompatible en los demás casos.
## b)
- $\lambda=0$: $y=z$ y $x=-y$. $\lambda=1$: $y=1+z$ y $x=1-y-z$.
= Si $\lambda=0$: $x=-\mu$, $y=\mu$, $z=\mu$. Si $\lambda=1$: $x=-2\mu$, $y=1+\mu$, $z=\mu$.
## c)
- $x+y+2z=4$, $y-z=2$ y $x+2y+z=2$: no hay puntos comunes ni vectores normales proporcionales.
= Se cortan dos a dos en tres rectas paralelas, como las caras de un prisma triangular.
! Decir que con $\lambda=2$ los planos son paralelos.
# 2.3.7
Se consideran las rectas
$$r:\frac x1=\frac{y-1}{-2}=\frac{z-3}2\qquad s:\frac{x-2}3=\frac y1=\frac{z+1}{-1}$$
a) (1 punto) Calcular la distancia entre $r$ y $s$.
b) (1 punto) Hallar las ecuaciones cartesianas de la recta perpendicular común a $r$ y $s$ y que corta a ambas.
c) (1 punto) Hallar unas ecuaciones cartesianas de la recta que corta a $r$ y $s$ y que pasa por el punto $P(1,0,0)$.
~ Dos rectas que se cruzan y dos que las tocan | distancias rectas planos
> Una recta que corta a otra y pasa por un punto está en el plano de los dos: b) y c) son cortes de planos.
## a)
- $(1,-2,2)\times(3,1,-1)=(0,7,7)$, o $(0,1,1)$. De $(0,1,3)$ a $(2,0,-1)$: $(2,-1,-4)$.
- $d=\frac{|-1-4|}{\sqrt2}$.
= $\frac{5\sqrt2}2\approx3.54$ u
## b)
- $R(p,\,1-2p,\,3+2p)$ y $S(2+3q,\,q,\,-1-q)$, con $\overrightarrow{RS}$ proporcional a $(0,1,1)$: $2+3q=p$ y $2q+4p=-3$.
- $p=-\frac5{14}$: $R\left(-\frac5{14},\frac{12}7,\frac{16}7\right)$. En la recta, $x$ es fija y $y-z$ también.
= $\begin{cases}14x+5=0\\7y-7z+4=0\end{cases}$
## c)
- Plano de $P$ y $r$: $(1,-2,2)\times(-1,1,3)=(-8,-5,-1)$, $8x+5y+z=8$.
- Plano de $P$ y $s$: $(3,1,-1)\times(1,0,-1)=(-1,2,-1)$, $x-2y+z=1$.
= $\begin{cases}8x+5y+z=8\\x-2y+z=1\end{cases}$
! Pensar que la recta de c) también es perpendicular.
# 3.3.5
Se considera la función real de variable real definida por:
$$f(x)=\frac x{x^2+1}$$
a) (1 punto) Determinar sus máximos y mínimos relativos.
b) (1 punto) Calcular el valor de $a>0$ para el cual se verifica la igualdad $\displaystyle\int_0^af(x)\,dx=1$
~ Una integral que vale 1 | monotonia definida
> Arriba está la mitad de la derivada de lo de abajo: la primitiva es un logaritmo.
## a)
- $f'(x)=\frac{1-x^2}{(x^2+1)^2}$: negativa antes de $-1$, positiva entre $-1$ y 1, y negativa después.
= Mínimo relativo en $\left(-1,-\frac12\right)$ y máximo relativo en $\left(1,\frac12\right)$.
## b)
- $\left[\frac12\ln(x^2+1)\right]_0^a=\frac12\ln(a^2+1)=1$: $a^2+1=e^2$.
= $a=\sqrt{e^2-1}\approx2.528$
! Dar también la solución negativa: se pide $a>0$.
%f 0 | x/(x^2+1) | | -6 6 -.8 .8
%f 1 | x/(x^2+1) | | -1 4 -.35 .75
%area 1 0 2.5277 1
# 3.3.6
Se considera la función real de variable real definida por:
$$f(x)=\begin{cases}\sqrt[3]{x-2}&\text{si }x>=2\\x(x-2)&\text{si }x<2\end{cases}$$
a) (1 punto) Estudiar su continuidad y derivabilidad.
b) (1 punto) Hallar la ecuación cartesiana de la recta tangente a la gráfica de $f$ en el punto $(3,1)$.
~ Una raíz que arranca en vertical | continuidad derivabilidad derivadas
> En $x=2$ la raíz cúbica empieza con la tangente vertical: su derivada es infinita.
## a)
- En 2 los dos trozos valen 0. Derivada por la izquierda: $2x-2=2$. Por la derecha: $\frac1{3\sqrt[3]{(x-2)^2}}->+\infty$.
= Continua en $\mathbb R$; derivable en todos los puntos menos en $x=2$.
## b)
- $f'(3)=\frac13$: $y-1=\frac13(x-3)$.
= $y=\frac x3$
! Sustituir $x=2$ en la derivada de la raíz y decir que vale 0.
%f 0 | x*(x-2) ; -9 ; 2 & cbrt(x-2) ; 2 ; 9 | | -1.4 6 -1.8 4
%f 1 | x*(x-2) ; -9 ; 2 & cbrt(x-2) ; 2 ; 9 | x/3 | -1.4 6 -1.8 4
# 1.3.8
Sea $A$ una matriz cuadrada de orden $n$ que verifica la igualdad $A^2=I$, siendo $I$ la matriz identidad de orden $n$.
Se pide:
a) (1 punto) Expresar $A^{-1}$ en términos de $A$
b) (1 punto) Expresar $A^n$ en términos de $A$ e $I$, para cualquier número natural $n$.
c) (1 punto) Calcular $a$ para que $A^2=I$, siendo $A$ la matriz: $A=\M{1 1;0 a}$
~ La matriz que se deshace sola | inversa potencias
> $A*A=I$ dice, sin hacer nada más, quién es la inversa de $A$.
## a)
- $A*A=I$.
= $A^{-1}=A$
## b)
- $A^3=A^2A=A$, $A^4=I$, y así una y otra vez.
= $A^n=I$ si $n$ es par; $A^n=A$ si $n$ es impar.
## c)
- $A^2=\M{1 1+a;0 a^2}$: $1+a=0$ y $a^2=1$.
= $a=-1$
! Dar también $a=1$: cumple $a^2=1$, pero no $1+a=0$.
# 2.3.8
Hallar una ecuación cartesiana del lugar geométrico de los puntos del plano cuya diferencia de distancias a los puntos $A(0,3)$ y $B(0,-1)$ es igual a 1. Identificar dicho lugar geométrico.
~ La diferencia de distancias | distancias
> Los puntos cuya diferencia de distancias a otros dos es siempre la misma forman una hipérbola, con esos dos puntos como focos.
- Centro: el punto medio de $A$ y $B$, $(0,1)$. Distancia entre focos: $2c=4$, $c=2$. Diferencia: $2a=1$, $a=\frac12$.
- $b^2=c^2-a^2=4-\frac14=\frac{15}4$. Los focos están en vertical: la $y$ lleva el signo positivo.
- $\frac{(y-1)^2}{1/4}-\frac{x^2}{15/4}=1$.
= Hipérbola de focos $A$ y $B$: $60(y-1)^2-4x^2=15$ (tomando la diferencia en valor absoluto; sin él, una sola de sus ramas)
! Usar $a^2+b^2$ como en la elipse.
# 2.3.9
Para cada valor del parámetro real $a$, se consideran los tres planos siguientes:
$$\pi_1:x+y+az=-2;\quad\pi_2:x+ay+z=-1;\quad\pi_3:ax+y+z=3$$
Se pide:
a) (1,5 puntos) Calcular los valores de $a$ para los cuales los tres planos anteriores contienen una recta común.
b) (0,5 puntos) Para los valores de $a$ calculados, hallar unas ecuaciones cartesianas de dicha recta común.
~ Tres planos por una recta | posiciones discusion planos
> Tener una recta común quiere decir infinitas soluciones: el determinante tiene que ser 0, pero no basta.
## a)
- $|A|=-(a-1)^2(a+2)$.
- $a=1$: $x+y+z$ tendría que valer $-2$, $-1$ y 3. Son paralelos.
- $a=-2$: la suma de las tres ecuaciones es $0=0$, y los normales no son proporcionales.
= $a=-2$
## b)
- La tercera sale de las otras dos: bastan $\pi_1$ y $\pi_2$.
= $\begin{cases}x+y-2z=-2\\x-2y+z=-1\end{cases}$
! Dar también $a=1$.
# 3.3.2
Se considera la función $f(x)=xe^{3x}$
a) (1,5 puntos) Estudiar y representar gráficamente la función $f$.
b) (1,5 puntos) Sabiendo que el área de la región determinada por la gráfica de $f$ y el eje $OX$ entre $x=0$ y $x=p$ ($p>0$) vale $1/9$, calcular el valor de $p$.
~ Un polinomio por una exponencial | representacion monotonia areas
> $e^{3x}$ siempre es positiva: el signo de $f$, de $f'$ y de $f''$ lo pone el otro factor.
## a)
- $f'(x)=(1+3x)e^{3x}=0$ en $-\frac13$, y $f''(x)=(6+9x)e^{3x}=0$ en $-\frac23$.
- $\lim_{x->-\infty}xe^{3x}=0$ y $\lim_{x->+\infty}xe^{3x}=+\infty$.
= Dominio $\mathbb R$ y corte en $(0,0)$; asíntota $y=0$ por la izquierda; mínimo en $\left(-\frac13,-\frac1{3e}\right)$ e inflexión en $\left(-\frac23,-\frac2{3e^2}\right)$; crece desde $-\frac13$.
## b)
- Por partes: $\int xe^{3x}\,dx=\frac{(3x-1)e^{3x}}9+C$. De 0 a $p$: $\frac{(3p-1)e^{3p}+1}9=\frac19$.
- $(3p-1)e^{3p}=0$.
= $p=\frac13$
! Olvidar el $+1$ que sale de evaluar en 0.
%f 0 | x*exp(3*x) | | -2.4 .5 -.2 .5
%f 1 | x*exp(3*x) | | -.6 .5 -.3 1
%area 1 0 1/3 1/9
# 3.3.7
Sea $f(x)$ una función real de variable real, derivable y con derivada continua en todos los puntos y tal que:
$$f(0)=1;\quad f(1)=2;\quad f'(0)=3;\quad f'(1)=4.$$
Se pide:
a) (1 punto) Calcular $g'(0)$, siendo $g(x)=f(x+f(0))$.
b) (2 puntos) Calcular $\displaystyle\lim_{x->0}\frac{2(f(x))^2-f(x+1)}{e^x-1}$
~ Trabajar sin la fórmula | derivadas limites
> No se sabe cuál es $f$, pero los cuatro datos bastan: solo hacen falta sus valores en 0 y en 1.
## a)
- $f(0)=1$: $g(x)=f(x+1)$ y $g'(x)=f'(x+1)$.
= $g'(0)=f'(1)=4$
## b)
- En 0: $2*1^2-2=0$ arriba y 0 abajo. L'Hôpital: $\frac{4f(x)f'(x)-f'(x+1)}{e^x}$.
- En 0: $\frac{4*1*3-4}1$.
= $8$
! Derivar $(f(x))^2$ como $2f(x)$, sin multiplicar por $f'(x)$.
# 1.3.1
Sea $A$ una matriz cuadrada que verifica $A^2+2A=I$, donde $I$ denota la matriz identidad.
a) (1 punto) Demostrar que $A$ es no singular ($\det(A)\neq0$) y expresar $A^{-1}$ en función de $A$ e $I$.
b) (1 punto) Calcular dos números $p$ y $q$ tales que $A^3=pI+qA$
c) (1 punto) Si $A=\M{0 1;1 k}$ cumple la relación de partida, calcular el valor de $k$.
~ La relación que da la inversa | inversa potencias determinantes
> Sacando $A$ factor común queda $A$ por algo igual a $I$.
## a)
- $A(A+2I)=I$. Tomando determinantes, $|A|*|A+2I|=1$: $|A|$ no puede ser 0.
= $A$ es no singular y $A^{-1}=A+2I$.
## b)
- $A^2=I-2A$. $A^3=A-2A^2=A-2(I-2A)$.
= $p=-2$, $q=5$
## c)
- $A^2+2A=\M{1 k+2;k+2 k^2+2k+1}$: $k+2=0$ y $k^2+2k=0$.
= $k=-2$
! Dar $k=0$, que solo cumple una de las dos condiciones.
# 2.3.1
Se considera una varilla $AB$ de longitud 1. El extremo $A$ de esta varilla recorre completamente la circunferencia de ecuación: $x^2+y^2-4x-2y+1=0$; la varilla se mantiene en todo momento tangente a dicha circunferencia.
a) (1 punto) Determinar el lugar geométrico descrito por el extremo $B$ de la varilla.
b) (1 punto) Obtener la ecuación cartesiana de dicho lugar geométrico.
~ La varilla que da la vuelta | distancias
> El radio y la tangente forman ángulo recto: el centro, $A$ y $B$ son un triángulo rectángulo que nunca cambia de medidas.
## a)
- $(x-2)^2+(y-1)^2=4$: centro $C(2,1)$ y radio 2.
- Los catetos miden 2 y 1: $CB=\sqrt{4+1}=\sqrt5$, siempre.
= Una circunferencia con el mismo centro, $(2,1)$, y radio $\sqrt5$.
## b)
- $(x-2)^2+(y-1)^2=5$.
= $x^2+y^2-4x-2y=0$
! Sumar $2+1$ y dar radio 3: la varilla no sigue la dirección del radio.
# 2.3.2
Sean las rectas:
$$r:\begin{cases}x-2y-6z=1\\x+y=0\end{cases}\qquad s:\frac x2=\frac{y-1}a=z$$
a) (1 punto) Determinar la posición relativa de $r$ y $s$ según los valores de $a$.
b) (1 punto) Calcular la distancia entre las rectas $r$ y $s$ cuando $a=-2$.
~ Paralelas o cruzadas | posiciones distancias
> Con un solo valor de $a$ los vectores son proporcionales; en los demás casos hay que ver si se cortan.
## a)
- $r$: pasa por $\left(\frac13,-\frac13,0\right)$ con vector $(2,-2,1)$. $s$: por $(0,1,0)$ con $(2,a,1)$.
- $a=-2$: mismo vector, y $(0,1,0)$ no está en $r$.
- $a\neq-2$: $\D{1/3 -4/3 0;2 -2 1;2 a 1}=-\frac{a+2}3\neq0$.
= Paralelas si $a=-2$; se cruzan si $a\neq-2$.
## b)
- De $(0,1,0)$ a $r$: $\left(\frac13,-\frac43,0\right)\times(2,-2,1)=\left(-\frac43,-\frac13,2\right)$, de módulo $\frac{\sqrt{53}}3$. Entre $|(2,-2,1)|=3$.
= $\frac{\sqrt{53}}9\approx0.8089$ u
! Usar en b) la fórmula de las rectas que se cruzan: con paralelas da 0 entre 0.
# 3.3.1
Dada la parábola $y=4-x^2$, se considera el triángulo rectángulo $T(r)$ formado por los ejes de coordenadas y la tangente a la parábola en el punto de abscisa $x=r>0$.
a) (2 puntos) Hallar $r$ para que $T(r)$ tenga área mínima.
b) (1 punto) Calcular el área de la región delimitada por la parábola, su tangente en el punto de abscisa $x=1$, y el eje vertical.
~ El triángulo de la tangente | optimizacion areas derivadas
> Los catetos son los cortes de la tangente con los ejes: primero la recta, después el área.
## a)
- Tangente: $y=-2rx+r^2+4$. Cortes: $(0,\,r^2+4)$ y $\left(\frac{r^2+4}{2r},\,0\right)$. Área: $T(r)=\frac{(r^2+4)^2}{4r}$.
- $T'(r)=\frac{(r^2+4)(3r^2-4)}{4r^2}=0$: $r^2=\frac43$. Pasa de negativa a positiva: mínimo.
= $r=\frac{2\sqrt3}3\approx1.155$
## b)
- Con $r=1$, $y=5-2x$, por encima de la parábola. $\int_0^1(5-2x-4+x^2)\,dx=\int_0^1(1-x)^2\,dx$.
= $\frac13\approx0.3333$ u²
! Integrar hasta el corte de la parábola con el eje, en 2.
%f 1 | 5-2*x | 4-x^2 | -1.2 3 -.6 5.6
%area 1 0 1 1/3
# 1.3.2
Sean las matrices
$$A=\M{1 0 -1;-1 0 2;0 1 0},\quad B=\M{1 0 2;-1 1 0;1 0 3}$$
a) Calcular $A^{-1}$.
b) Resolver la ecuación matricial $AX=BA$.
~ La $A$ no se va | inversa ecmatriciales
> Hay una $A$ a cada lado, pero no se pueden tachar: una multiplica por la izquierda y la otra por la derecha.
## a)
- $|A|=-1$. La traspuesta de los adjuntos, cambiada de signo.
= $A^{-1}=\M{2 1 0;0 0 1;1 1 0}$
## b)
- $X=A^{-1}BA$, con $BA=\M{1 2 -1;-2 0 3;1 3 -1}$.
= $X=\M{0 4 1;1 3 -1;-1 2 2}$
! Contestar $X=B$.
# 1.3.3
Sea la matriz
$$A=\M{2 -3;1 -2}$$
Para cada número real $\lambda$ definimos la matriz $B=A-\lambda I$, donde $I$ denota la matriz identidad $2\times2$.
a) (1 punto) Hallar los valores de $\lambda$ que hacen que el determinante de $B$ sea nulo.
b) (1 punto) Resolver el sistema
$$B*\M{x;y}=\M{0;0}$$
para los diferentes valores de $\lambda$.
~ Cuándo hay más de una solución | determinantes sistemas
> El sistema es homogéneo: tiene la solución nula siempre, y otras solo si el determinante es 0.
## a)
- $|B|=\D{2-\lambda -3;1 -2-\lambda}=\lambda^2-1$.
= $\lambda=1$ y $\lambda=-1$
## b)
- $\lambda=1$: las dos ecuaciones son $x-3y=0$. $\lambda=-1$: las dos son $x-y=0$.
= Si $\lambda\neq\pm1$: $x=0$, $y=0$. Si $\lambda=1$: $x=3\mu$, $y=\mu$. Si $\lambda=-1$: $x=\mu$, $y=\mu$.
! Restar $\lambda$ a los cuatro elementos: solo se resta en la diagonal.
# 2.3.3
Sea la circunferencia de ecuación $x^2+y^2-2x-4y+1=0$.
a) (1 punto) Hallar su centro y su radio y dibujarla.
b) (1 punto) Hallar el punto de la curva, de abscisa cero, más alejado del origen; hallar también la recta tangente a la curva en ese punto.
c) (1 punto) Hallar las ecuaciones de las tangentes trazadas desde el punto $P(3,0)$ razonando la respuesta.
~ Una circunferencia y sus tangentes | distancias rectas
> Una recta es tangente cuando está a una distancia del centro igual al radio.
## a)
- Completando cuadrados: $(x-1)^2+(y-2)^2=4$.
= Centro $C(1,2)$ y radio 2: toca al eje $OX$ en $(1,0)$ y corta al eje $OY$ en dos puntos.
## b)
- $x=0$: $y^2-4y+1=0$, $y=2\pm\sqrt3$. El más alejado es $\left(0,2+\sqrt3\right)$.
- El radio lleva la dirección $(-1,\sqrt3)$, perpendicular a la tangente: $-x+\sqrt3\left(y-2-\sqrt3\right)=0$.
= $\left(0,2+\sqrt3\right)$, con tangente $y=\frac{\sqrt3}3x+2+\sqrt3$
## c)
- $y=m(x-3)$ a distancia 2 de $C$: $\frac{|2m+2|}{\sqrt{m^2+1}}=2$, $(m+1)^2=m^2+1$, $m=0$.
- Falta la vertical, que no tiene pendiente: $x=3$ está a distancia 2 del centro.
= $y=0$ y $x=3$
! Dar una sola tangente porque la ecuación en $m$ solo tiene una solución.
# 1.3.4
Calcular las edades actuales de una madre y sus dos hijos sabiendo que hace 14 años la edad de la madre era 5 veces la suma de las edades de los hijos en aquel momento, que dentro de 10 años la edad de la madre será la suma de las edades que los hijos tendrán en ese momento y que cuando el hijo mayor tenga la edad actual de la madre, el hijo menor tendrá 42 años.
~ Una madre y dos hijos | planteamiento sistemas
> El tiempo pasa igual para los tres: para que el mayor alcance la edad de la madre faltan $x-y$ años, y los mismos cumple el menor.
- $x$, $y$, $z$: edades de la madre, del mayor y del menor. $x-14=5(y+z-28)$, $x+10=y+z+20$, $z+(x-y)=42$.
- Ordenadas: $x-5y-5z=-126$, $x-y-z=10$, $x-y+z=42$. Tercera menos segunda: $2z=32$.
- Entonces $x-y=26$ y $x-5y=-46$: $4y=72$.
= La madre tiene 44 años; el hijo mayor, 18, y el menor, 16.
! Restar 14 una sola vez a la suma de los dos hijos.
# 1.3.5
Calcular el rango de la matriz $A$ según los diferentes valores del parámetro real $a$:
$$A=\M{2 0 a 2;-1 0 -1 3;5 a+4 -4 -3}$$
~ Una columna casi vacía | rango determinantes
> La segunda columna solo tiene un número que puede no ser 0: los menores que la usan se calculan de un vistazo.
- Las dos primeras filas dan $\D{2 2;-1 3}=8\neq0$: el rango es al menos 2.
- Columnas primera, segunda y cuarta: $-8(a+4)$. Si $a\neq-4$, el rango es 3.
- $a=-4$: la segunda columna es 0, y las otras tres dan $\D{2 -4 2;-1 -1 3;5 -4 -3}=0$.
= Rango 3 si $a\neq-4$; rango 2 si $a=-4$.
! Decir que con $a=-4$ el rango es 3 porque quedan tres columnas.
# 2.3.4
Se consideran las cónicas $C_1$ y $C_2$ cuyas ecuaciones cartesianas son:
$$C_1:9x^2+16y^2=144;\quad C_2:9x^2-16y^2=144$$
a) (2 puntos) Identificar $C_1$ y $C_2$. Especificar, para cada una de ellas, sus elementos característicos: vértices, focos, excentricidad, y asíntotas (si existen).
b) (1 punto) Hallar una ecuación cartesiana de la parábola de eje horizontal, abierta hacia la derecha y que pasa por tres de los vértices de la cónica $C_1$.
~ Un signo separa elipse e hipérbola | distancias
> Dividiendo entre 144 quedan en su forma reducida, y de ahí se leen $a=4$ y $b=3$.
## a)
- $\frac{x^2}{16}+\frac{y^2}9=1$: $c=\sqrt{16-9}=\sqrt7$. $\frac{x^2}{16}-\frac{y^2}9=1$: $c=\sqrt{16+9}=5$.
= $C_1$, elipse: vértices $(\pm4,0)$ y $(0,\pm3)$, focos $\left(\pm\sqrt7,0\right)$, excentricidad $\frac{\sqrt7}4\approx0.661$, sin asíntotas. $C_2$, hipérbola: vértices $(\pm4,0)$, focos $(\pm5,0)$, excentricidad $\frac54$, asíntotas $y=\pm\frac34x$.
## b)
- Abierta hacia la derecha: su vértice es $(-4,0)$, y pasa por $(0,3)$ y $(0,-3)$. $x=ky^2-4$ con $0=9k-4$.
= $x=\frac49y^2-4$, es decir, $y^2=\frac94(x+4)$
! Elegir $(4,0)$ como vértice: la parábola se abriría hacia la izquierda.
# 3.3.3
Se considera la función real de variable real definida por:
$$f(x)=\frac1{x^2+3}$$
a) (1 punto) Hallar la ecuación cartesiana de la recta tangente en el punto de inflexión de abscisa positiva de la gráfica de $f$.
b) (2 puntos) Calcular el área del recinto plano acotado limitado por la gráfica de $f$, la recta anterior y el eje $x=0$.
~ Una rendija entre curva y tangente | curvatura derivadas areas tecnicas-integracion
> En un punto de inflexión la tangente cruza la curva: a la izquierda va por encima.
## a)
- $f'(x)=\frac{-2x}{(x^2+3)^2}$ y $f''(x)=\frac{6(x^2-1)}{(x^2+3)^3}=0$ en $x=1$. $f(1)=\frac14$ y $f'(1)=-\frac18$.
= $y=\frac{3-x}8$
## b)
- $\int_0^1\frac{3-x}8\,dx=\frac5{16}$.
- $\int_0^1\frac{dx}{x^2+3}=\left[\frac1{\sqrt3}\arctan\frac x{\sqrt3}\right]_0^1=\frac1{\sqrt3}*\frac\pi6=\frac{\pi\sqrt3}{18}$.
= $\frac5{16}-\frac{\pi\sqrt3}{18}\approx0.0102$ u²
! Extrañarse de un área tan pequeña: la recta y la curva casi se tocan.
%f 0 | 1/(x^2+3) | (3-x)/8 | -3 4 -.1 .55
%f 1 | (3-x)/8 | 1/(x^2+3) | -.3 1.4 .18 .4
# 1.3.6
Se considera el siguiente sistema lineal de ecuaciones, dependiente del parámetro real $a$:
$$\begin{cases}x-y=2\\ax+y+2z=0\\x-y+az=1\end{cases}$$
Se pide:
a) (1,5 puntos) Discutir el sistema según los diferentes valores del parámetro $a$.
b) (0,5 puntos) Resolver el sistema para $a=-1$.
c) (1 punto) Resolver el sistema para $a=2$.
~ La primera y la tercera casi iguales | discusion sistemas
> Tercera menos primera: $az=-1$. De ahí ya se ve que $a=0$ da problemas.
## a)
- $|A|=a^2+a=a(a+1)$.
- $a=0$: $0=-1$. $a=-1$: $z=1$, y la segunda, $-x+y+2=0$, es la primera.
= Determinado si $a\neq0$ y $a\neq-1$; incompatible si $a=0$; indeterminado si $a=-1$.
## b)
- $z=1$ y $x=2+y$.
= $x=2+\lambda$, $y=\lambda$, $z=1$
## c)
- $2z=-1$. La segunda queda $2x+y=1$ y, con $x-y=2$, $3x=3$.
= $x=1$, $y=-1$, $z=-\frac12$
! Poner $z$ como parámetro en b): vale 1.
# 2.3.5
Hallar una ecuación cartesiana del plano que contiene a la recta $r$:
$$x=1+t,\quad y=-1+2t,\quad z=t$$
y es perpendicular al plano $\pi$:
$$2x+y-z=2.$$
~ Dos direcciones y un punto | planos productos
> El plano contiene el vector de $r$ y el vector normal de $\pi$: su propio normal es perpendicular a los dos.
- $(1,2,1)\times(2,1,-1)=(-3,3,-3)$, o $(1,-1,1)$.
- Pasa por $(1,-1,0)$: $1+1+0=2$.
= $x-y+z=2$
! Usar $(2,1,-1)$ como normal: daría un plano paralelo a $\pi$.
# 2.3.6
Los puntos $A(1,1,1)$, $B(2,2,2)$, $C(1,3,3)$ son tres vértices consecutivos de un paralelogramo.
Se pide:
a) (1 punto) Hallar las coordenadas del cuarto vértice $D$ y calcular el área de dicho paralelogramo.
b) (1 punto) Clasificar el paralelogramo por sus lados y por sus ángulos.
~ El cuarto vértice | vectores areas-volumenes angulos
> Consecutivos quiere decir que $B$ está entre $A$ y $C$: $D$ es el vértice opuesto a $B$.
## a)
- $\overrightarrow{AD}=\overrightarrow{BC}=(-1,1,1)$: $D=A+(-1,1,1)$.
- $\overrightarrow{AB}\times\overrightarrow{AD}=(1,1,1)\times(-1,1,1)=(0,-2,2)$, de módulo $\sqrt8$.
= $D(0,2,2)$ y área $2\sqrt2\approx2.83$ u²
## b)
- $|\overrightarrow{AB}|=|\overrightarrow{AD}|=\sqrt3$. $\overrightarrow{AB}*\overrightarrow{AD}=-1+1+1=1\neq0$.
= Los cuatro lados son iguales y los ángulos no son rectos: es un rombo.
! Calcular $D=A+B-C$, que cambia el orden de los vértices.
# 3.3.4
Se considera la función:
$$f(x)=\begin{cases}\dfrac{x^2+3x+1}x&\text{si }x>=-1\\[1.5ex]\dfrac{2x}{x-1}&\text{si }x<-1\end{cases}$$
a) (0,5 puntos) Estudiar el dominio y la continuidad de $f$.
b) (1,5 puntos) Hallar las asíntotas de la gráfica de $f$.
c) (1 punto) Calcular el área del recinto plano acotado y limitado por la gráfica de $f$ y las rectas $y=0$, $x=1$, $x=2$.
~ Tres asíntotas de tres clases | continuidad limites areas
> Cada fórmula manda en un lado: hacia $-\infty$ se mira la segunda y hacia $+\infty$, la primera.
## a)
- $x=0$ está en el primer trozo y anula su denominador; $x=1$ no está en el segundo.
- En $-1$: $\frac{1-3+1}{-1}=1$ y $\frac{-2}{-2}=1$.
= Dominio $\mathbb R-\{0\}$; continua en todo él, también en $x=-1$.
## b)
- $f(x)=x+3+\frac1x$ si $x>=-1$. Por la izquierda, $\frac{2x}{x-1}->2$.
= Vertical $x=0$; oblicua $y=x+3$ cuando $x->+\infty$; horizontal $y=2$ cuando $x->-\infty$.
## c)
- $\int_1^2\left(x+3+\frac1x\right)dx=\left[\frac{x^2}2+3x+\ln x\right]_1^2$.
= $\frac92+\ln2\approx5.193$ u²
! Poner $x=1$ como asíntota: en 1 manda la otra fórmula.
%f 1 | 2*x/(x-1) ; -9 ; -1 & x+3+1/x ; -1 ; -0.01 & x+3+1/x ; 0.01 ; 9 | | -8 6 -8 12
%f 2 | 2*x/(x-1) ; -9 ; -1 & x+3+1/x ; -1 ; -0.01 & x+3+1/x ; 0.01 ; 9 | | -1 4 -1.5 9
`);
