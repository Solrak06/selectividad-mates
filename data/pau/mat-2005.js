PAU('mat', String.raw`
# 1.6.7
Dadas las matrices
$$A=\M{1 2;0 1},\quad I=\M{1 0;0 1}$$
a) (1 punto) Hallar dos constantes $\alpha$ y $\beta$ tales que $A^2=\alpha A+\beta I$.
b) (1 punto) Calcular $A^5$ utilizando la expresión obtenida en el apartado anterior.
c) (1 punto) Hallar todas las matrices $X$ que satisfacen $(A-X)(A+X)=A^2-X^2$.
~ Potencias con una fórmula corta | potencias matrices
> Si $A^2$ se escribe con $A$ e $I$, cualquier potencia también: no hace falta multiplicar matrices cinco veces.
## a)
- $A^2=\M{1 4;0 1}$ y $\alpha A+\beta I=\M{\alpha+\beta 2\alpha;0 \alpha+\beta}$: $2\alpha=4$ y $\alpha+\beta=1$.
= $\alpha=2$, $\beta=-1$
## b)
- $A^4=(2A-I)^2=4A^2-4A+I=4(2A-I)-4A+I=4A-3I$.
- $A^5=A*A^4=4A^2-3A=5A-4I$.
= $A^5=\M{1 10;0 1}$
## c)
- $(A-X)(A+X)=A^2+AX-XA-X^2$: hace falta que $AX=XA$.
- Con $X=\M{a b;c d}$: $\M{a+2c b+2d;c d}=\M{a 2a+b;c 2c+d}$, así que $c=0$ y $d=a$.
= $X=\M{a b;0 a}$, con $a$ y $b$ cualesquiera
! Usar los productos notables con matrices sin comprobar que conmutan.
# 2.6.5
Discutir según los valores del parámetro real $\lambda$ la posición relativa de los planos
$$\begin{aligned}\pi_1&:x+z=\lambda\\\pi_2&:4x+(\lambda-2)y+(\lambda+2)z=\lambda+2\\\pi_3&:2(\lambda+1)x-(\lambda+6)z=-\lambda\end{aligned}$$
~ Tres planos y un sistema | posiciones discusion planos
> El sistema dice si hay puntos comunes; los vectores normales, qué dibujo forman cuando no los hay.
- $|A|=(\lambda-2)\D{1 1;2\lambda+2 -\lambda-6}=-(\lambda-2)(3\lambda+8)$.
- $\lambda=2$: $\pi_1:x+z=2$, $\pi_2:x+z=1$ y $\pi_3:3x-4z=-1$.
- $\lambda=-\frac83$: $\pi_1:x+z=-\frac83$ y $\pi_3:x+z=-\frac45$; el normal de $\pi_2$ no es proporcional.
= Si $\lambda\neq2$ y $\lambda\neq-\frac83$, se cortan en un punto. Si $\lambda=2$, $\pi_1$ y $\pi_2$ son paralelos y $\pi_3$ los corta. Si $\lambda=-\frac83$, $\pi_1$ y $\pi_3$ son paralelos y $\pi_2$ los corta.
! Contestar «incompatible» y no describir los planos.
# 2.6.6
Se consideran las rectas
$$r:\begin{cases}x-y=3\\x+y-z=0\end{cases}\qquad s:\begin{cases}x-z=4\\2x-y=7\end{cases}$$
a) (1 punto) Hallar la recta $t$, perpendicular a $r$ y a $s$, que pasa por el origen.
b) (1 punto) Hallar las coordenadas del punto de intersección de la recta $s$ con la recta $t$ obtenida en el apartado anterior.
~ Perpendicular desde el origen | rectas productos
> El vector de $t$ es el producto vectorial de los de $r$ y $s$, y pasa por $(0,0,0)$.
## a)
- $r$ tiene vector $(1,1,2)$ y $s$, $(1,2,1)$. $(1,1,2)\times(1,2,1)=(-3,1,1)$.
= $t:\frac x{-3}=\frac y1=\frac z1$
## b)
- $s$: $(\mu,\,2\mu-7,\,\mu-4)$. En $t$, $y=z$: $2\mu-7=\mu-4$, $\mu=3$, y $x=-3y$ se cumple.
= $(3,-1,-1)$
! No comprobar la tercera igualdad: dos rectas pueden no cortarse.
# 3.6.7
Dada la función $f(x)=\dfrac1x$ se pide:
a) (1 punto) Hallar la ecuación de la recta tangente a su gráfica en el punto $(a,f(a))$ para $a>0$
b) (1 punto) Hallar los puntos de corte de la recta tangente hallada en el apartado anterior con los ejes coordenados.
c) (1 punto) Hallar el valor de $a>0$ que hace que la distancia entre los dos puntos hallados en el apartado anterior sea mínima.
~ La tangente más corta | derivadas optimizacion
> El punto de tangencia está siempre en la mitad del segmento que une los dos cortes.
## a)
- $f'(a)=-\frac1{a^2}$: $y-\frac1a=-\frac1{a^2}(x-a)$.
= $y=-\frac x{a^2}+\frac2a$
## b)
- $y=0$ da $x=2a$; $x=0$ da $y=\frac2a$.
= $(2a,0)$ y $\left(0,\frac2a\right)$
## c)
- Se hace mínimo el cuadrado de la distancia: $D(a)=4a^2+\frac4{a^2}$.
- $D'(a)=8a-\frac8{a^3}=0$: $a^4=1$. $D''(a)=8+\frac{24}{a^4}>0$.
= $a=1$
! Dejar $a=-1$ como otra solución: se pide $a>0$.
%f 2 | 1/x ; 0.05 ; 60 | 2-x | -.8 5 -.8 5
# 1.6.8
Dadas las matrices
$$A=\M{0 k t;0 0 k;0 0 0}\qquad B=\M{1 k t;0 1 k;0 0 1}$$
a) (1 punto) Hallar $A^{10}$.
b) (1 punto) Hallar la matriz inversa de $B$.
c) (1 punto) En el caso particular de $k=0$, hallar $B^{10}$.
~ Una matriz que se agota | potencias inversa
> $A$ solo tiene números por encima de la diagonal: al multiplicarla se van apagando, y $A^3$ ya es 0.
## a)
- $A^2=\M{0 0 k^2;0 0 0;0 0 0}$ y $A^3=0$.
= $A^{10}=\M{0 0 0;0 0 0;0 0 0}$
## b)
- $|B|=1$. La traspuesta de los adjuntos.
= $B^{-1}=\M{1 -k k^2-t;0 1 -k;0 0 1}$
## c)
- Con $k=0$, $B^2=\M{1 0 2t;0 1 0;0 0 1}$ y $B^3=\M{1 0 3t;0 1 0;0 0 1}$.
= $B^{10}=\M{1 0 10t;0 1 0;0 0 1}$
! Escribir $t^{10}$: la $t$ se suma, no se multiplica.
# 2.6.7
Se considera la familia de planos:
$$mx+(m-2)y+3(m+1)z+(m+1)=0$$
siendo $m$ un parámetro real.
Se pide:
a) (1 punto) Determinar la recta común a todos los planos de la familia.
b) (1 punto) Determinar el plano de esta familia que pasa por el punto $P(1,1,0)$.
c) (1 punto) Determinar el plano de esta familia que es paralelo a la recta:
$$\begin{cases}x-2z+1=0\\-y+z+1=0\end{cases}$$
~ Un haz de planos | planos rectas posiciones
> Se separa lo que lleva $m$ de lo que no: si las dos partes son 0, el punto está en todos los planos.
## a)
- $m(x+y+3z+1)+(-2y+3z+1)=0$ para todo $m$.
= $\begin{cases}x+y+3z+1=0\\-2y+3z+1=0\end{cases}$
## b)
- $m+(m-2)+(m+1)=0$: $m=\frac13$. Se multiplica por 3.
= $x-5y+12z+4=0$
## c)
- $x=2z-1$, $y=z+1$: vector $(2,1,1)$. $2m+(m-2)+3(m+1)=0$: $m=-\frac16$.
- El punto $(-1,1,0)$ de la recta no está en el plano: son paralelos, no contenidos.
= $x+13y-15z-5=0$
! Buscar que el normal sea proporcional al vector de la recta: eso es perpendicular.
# 3.6.8
Dada la función $f(x)=\ln\dfrac{x^2}{x-1}$ donde $\ln$ significa *logaritmo neperiano*, definida para $x>1$, hallar un punto $(a,f(a))$ tal que la recta tangente a la gráfica de $f(x)$ en ese punto sea paralela al eje $OX$.
~ Tangente horizontal | derivadas
> Paralela al eje $OX$ quiere decir derivada 0. Antes de derivar, el logaritmo se separa.
- $f(x)=2\ln x-\ln(x-1)$ y $f'(x)=\frac2x-\frac1{x-1}=\frac{x-2}{x(x-1)}=0$.
- $a=2$ y $f(2)=\ln\frac41$.
= $(2,\ln4)$, con $\ln4\approx1.3863$
! Dar solo $a=2$: piden el punto.
%f 0 | ln(x^2/(x-1)) ; 1.001 ; 60 | 1.3862944 | -.6 7 -.6 4
# 2.6.1
Dados los puntos $A(-1,1,1)$, $B(1,-3,-1)$ y $C(1,0,3)$, hallar las coordenadas de un punto $D$ perteneciente a la recta:
$$r:x-1=\frac{y-1}{-1}=z-1$$
de manera que el tetraedro $ABCD$ tenga un volumen igual a 2.
~ Un tetraedro de volumen 2 | areas-volumenes rectas
> El volumen es la sexta parte de un producto mixto, en valor absoluto: salen dos puntos.
- $D(1+t,\,1-t,\,1+t)$. $\overrightarrow{AB}=(2,-4,-2)$, $\overrightarrow{AC}=(2,-1,2)$ y $\overrightarrow{AD}=(2+t,-t,t)$.
- $\overrightarrow{AB}\times\overrightarrow{AC}=(-10,-8,6)$. Por $\overrightarrow{AD}$: $4t-20$.
- $\frac{|4t-20|}6=2$: $4t-20=\pm12$, $t=8$ o $t=2$.
= $(3,-1,3)$ y $(9,-7,9)$; vale cualquiera de los dos
! Dividir entre 3 en lugar de entre 6.
# 3.6.9
Se considera la función
$$f(x)=\frac{e^x}{(1+e^x)^2}$$
a) (1 punto) Calcular los extremos locales y/o globales de la función $f(x)$.
b) (1 punto) Determinar el valor del parámetro $a$ tal que: $\displaystyle\int_0^af(x)\,dx=\frac14$
~ Una campana con exponenciales | monotonia definida
> $e^x$ es la derivada de $1+e^x$: la integral es la de $\frac{u'}{u^2}$.
## a)
- $f'(x)=\frac{e^x(1-e^x)}{(1+e^x)^3}=0$ en $x=0$: positiva antes y negativa después.
- $f(x)>0$ y tiende a 0 por los dos lados: no llega a tener mínimo.
= Máximo local y global en $\left(0,\frac14\right)$; no hay mínimos.
## b)
- $\left[-\frac1{1+e^x}\right]_0^a=\frac12-\frac1{1+e^a}=\frac14$: $1+e^a=4$.
= $a=\ln3\approx1.0986$
! Dar el 0 como mínimo: la función nunca lo alcanza.
%f 0 | exp(x)/(1+exp(x))^2 | | -6 6 -.07 .33
# 1.6.1
a) (2 puntos) Discutir según los valores del parámetro $\lambda$ el sistema
$$\begin{cases}2\lambda x+2y+\lambda z=1\\x+\lambda y-z=1\\4x+3y+z=2\lambda\end{cases}$$
b) (1 punto) Resolver el sistema anterior en los casos en que sea compatible.
~ Cramer con parámetro | discusion sistemas
> En los dos valores especiales no hay solución: solo queda resolver el caso general, con $\lambda$ dentro.
## a)
- $|A|=-2\lambda^2+9\lambda-10=-(\lambda-2)(2\lambda-5)$.
- $\lambda=2$: primera más el doble de la segunda, $x+y=\frac12$; segunda más tercera, $x+y=1$.
- $\lambda=\frac52$: primera más $\frac52$ de la segunda, $5x+\frac{11}2y=\frac73$; segunda más tercera, $5x+\frac{11}2y=6$.
= Determinado si $\lambda\neq2$ y $\lambda\neq\frac52$; incompatible si $\lambda=2$ o $\lambda=\frac52$.
## b)
- Por Cramer, los numeradores son $1-2\lambda^3$, $6\lambda^2-2\lambda-5$ y $4\lambda^3-14\lambda+11$. Se cambia el signo arriba y abajo.
= $x=\frac{2\lambda^3-1}{2\lambda^2-9\lambda+10}$, $y=\frac{-6\lambda^2+2\lambda+5}{2\lambda^2-9\lambda+10}$, $z=\frac{-4\lambda^3+14\lambda-11}{2\lambda^2-9\lambda+10}$, si $\lambda\neq2$ y $\lambda\neq\frac52$
! Dar un ejemplo con un valor de $\lambda$ en lugar de la solución general.
# 3.6.1
a) Justificar razonadamente que la gráfica de la función $f(x)=x^{15}+x+1$ corta al eje $OX$ al menos una vez en el intervalo $[-1,1]$.
b) Determinar el número exacto de puntos de corte con el eje $OX$ cuando $x$ recorre toda la recta real.
~ Al menos uno, y solo uno | teoremas monotonia
> El teorema de Bolzano asegura que hay un corte; la monotonía, que no puede haber dos.
## a)
- $f$ es continua en $[-1,1]$, con $f(-1)=-1<0$ y $f(1)=3>0$.
= Por el teorema de Bolzano, hay un $c$ en $(-1,1)$ con $f(c)=0$.
## b)
- $f'(x)=15x^{14}+1>0$ para todo $x$: $f$ siempre crece y no puede repetir valor.
= Exactamente uno.
! Buscar la raíz exacta: no se puede despejar, y nadie la pide.
%f 1 | x^15+x+1 | | -1.7 1.6 -3 4
# 3.6.2
a) (1 punto) Determinar el punto $P$, contenido en el primer cuadrante, en el que se corta la gráfica de la función $f(x)=\dfrac{x^2}2$ y la circunferencia $x^2+y^2=8$.
b) (1 punto) Calcular el área de la región limitada por la recta que une el origen y el punto $P$ hallado en el apartado anterior, y el arco de la curva $y=\dfrac{x^2}2$ comprendido entre el origen y el punto $P$.
~ Una gota entre recta y curva | areas
> De la parábola se saca $x^2=2y$ y se lleva a la circunferencia: queda una ecuación solo en $y$.
## a)
- $2y+y^2=8$: $y=2$ o $y=-4$. Con $y=2$, $x^2=4$.
= $P(2,2)$
## b)
- La recta es $y=x$, por encima de la parábola entre 0 y 2: $\int_0^2\left(x-\frac{x^2}2\right)dx=2-\frac43$.
= $\frac23\approx0.6667$ u²
! Aceptar $y=-4$: la parábola nunca es negativa.
%f 1 | x | x^2/2 | -1.6 3.4 -.8 4
%area 1 0 2 2/3
# 1.6.2
Considerar el siguiente sistema de ecuaciones, en el que $a$ es un parámetro real:
$$\begin{cases}-ax+4y+az=-a\\4x+ay-az=a\\-x-y+z=1\end{cases}$$
Se pide:
a) (1 punto) Discutir el sistema
b) (1 punto) Resolver el sistema para $a=1$.
~ Sin solución por los dos lados | discusion sistemas
> En los dos valores especiales aparece $x+y-z=1$, y la tercera ecuación dice que vale $-1$.
## a)
- $|A|=a^2-16$.
- $a=4$: la segunda, entre 4, es $x+y-z=1$. La tercera, $x+y-z=-1$.
- $a=-4$: la primera, entre 4, es $x+y-z=1$. La tercera, $x+y-z=-1$.
= Determinado si $a\neq4$ y $a\neq-4$; incompatible si $a=4$ o $a=-4$.
## b)
- Primera menos tercera: $5y=-2$. Segunda más tercera: $3x=2$. Y $z=1+x+y$.
= $x=\frac23$, $y=-\frac25$, $z=\frac{19}{15}$
! Olvidar $a=-4$ al resolver $a^2=16$.
# 1.6.3
Sea la matriz:
$$A=\M{2 2 -2;2 2 -2;2 2 -2}$$
a) (1 punto) Comprobar que $A^3-2A^2=0$
b) (1 punto) Hallar $A^n$.
~ Cada potencia dobla la anterior | potencias
> $A^2=2A$: multiplicar por $A$ es lo mismo que multiplicar por 2.
## a)
- $A^2=\M{4 4 -4;4 4 -4;4 4 -4}=2A$. Multiplicando por $A$, $A^3=2A^2$.
= $A^3-2A^2=0$
## b)
- $A^3=2A^2=4A$, $A^4=8A$: en general, $2^{n-1}A$.
= $A^n=2^{n-1}A=2^n\M{1 1 -1;1 1 -1;1 1 -1}$
! Elevar cada elemento a $n$: los $-2$ darían signos que cambian.
# 2.6.2
Se considera la recta: $r:\dfrac x2=\dfrac{y-4}3=\dfrac{z-5}2$ y la familia de rectas dependientes del parámetro $m$:
$$s:\begin{cases}3x-y=8-12m\\y-3z=7-3m\end{cases}$$
a) (2 puntos) Determinar el valor de $m$ para el que las dos rectas $r$ y $s$ se cortan.
b) (1 punto) Para el caso de $m=0$, hallar la distancia entre las dos rectas.
~ Encajar una recta en otra | posiciones distancias rectas
> $r$ se escribe con un parámetro y se mete en las dos ecuaciones de $s$: dos ecuaciones para $t$ y $m$.
## a)
- $(2t,\,4+3t,\,5+2t)$. En la primera, $3t-4=8-12m$: $t=4-4m$. En la segunda, $-11-3t=7-3m$: $t=m-6$.
- $4-4m=m-6$.
= $m=2$ (se cortan en $(-8,-8,-3)$)
## b)
- $s$ tiene vector $(1,3,1)$ y, con $m=0$, pasa por $(0,-8,-5)$. $(2,3,2)\times(1,3,1)=(-3,0,3)$, o $(-1,0,1)$.
- De $(0,4,5)$ a $(0,-8,-5)$: $(0,-12,-10)$. $d=\frac{|-10|}{\sqrt2}$.
= $5\sqrt2\approx7.07$ u
! Dar la distancia entre los dos puntos elegidos.
# 3.6.3
Sea la función $f(x)=\ln(1+x^2)$, donde $\ln$ significa *Logaritmo Neperiano.*
a) (1 punto) Determinar los intervalos de crecimiento y decrecimiento y los intervalos de concavidad y convexidad.
b) (1 punto) Dibujar la gráfica de $f$.
c) (1 punto) Calcular las ecuaciones de las rectas tangentes a la gráfica de $f$ en sus puntos de inflexión.
~ Un valle que se abre despacio | monotonia curvatura representacion derivadas
> $1+x^2$ nunca es menor que 1: la función existe siempre, no es negativa y es par.
## a)
- $f'(x)=\frac{2x}{1+x^2}$ y $f''(x)=\frac{2(1-x^2)}{(1+x^2)^2}$.
= Decrece en $(-\infty,0)$ y crece en $(0,+\infty)$. Curvada hacia arriba en $(-1,1)$ y hacia abajo en $(-\infty,-1)$ y $(1,+\infty)$.
## b)
- Mínimo en $(0,0)$; inflexiones en $(\pm1,\ln2)$; sin asíntotas, porque crece sin límite pero con pendiente que tiende a 0.
= Un valle simétrico con el fondo en el origen.
## c)
- $f'(1)=1$ y $f'(-1)=-1$.
= $y=x-1+\ln2$ e $y=-x-1+\ln2$
! Dar una sola recta: hay dos puntos de inflexión.
%f 1 | ln(1+x^2) | | -4 4 -.8 3.2
%f 2 | ln(1+x^2) | x-0.3068528 | -4 4 -1.6 3.2
# 1.6.4
Dado el sistema de ecuaciones
$$\begin{cases}(m-1)x+y+z=3\\mx+(m-1)y+3z=2m-1\\x+2y+(m-2)z=4\end{cases}$$
a) (1,5 puntos) Discutirlo según los distintos valores de $m$.
b) (1,5 puntos) Resolverlo cuando sea compatible indeterminado.
~ Tres valores que mirar uno a uno | discusion sistemas
> El determinante se anula en tres valores, y solo uno de ellos deja soluciones.
## a)
- $|A|=(m+1)(m-2)(m-4)$.
- $m=-1$: la segunda más la tercera dan $0=1$.
- $m=2$: tres veces la primera menos la segunda es $x+2y=6$, y la tercera dice $x+2y=4$.
- $m=4$: la segunda es la primera más la tercera.
= Determinado si $m$ no es $-1$, 2 ni 4; incompatible si $m=-1$ o $m=2$; indeterminado si $m=4$.
## b)
- $m=4$: el doble de la primera menos la tercera es $5x=2$. Entonces $y+z=3-3x=\frac95$.
= $x=\frac25$, $y=\frac95-\lambda$, $z=\lambda$
! Poner la $x$ en función de $\lambda$: vale siempre $\frac25$.
# 2.6.3
Dado el punto $P(1,3,-1)$, se pide:
a) (1 punto) Escribir la ecuación que deben verificar los puntos $X(x,y,z)$ cuya distancia a $P$ sea igual a 3.
b) (2 puntos) Calcular los puntos de la recta
$$\begin{cases}x=3\lambda\\y=1+\lambda\\z=1-4\lambda\end{cases}$$
cuya distancia a $P$ es igual a 3.
~ Una recta que atraviesa una esfera | distancias rectas
> Los puntos a distancia 3 de $P$ forman una esfera, y una recta la corta como mucho en dos puntos.
## a)
- Se eleva al cuadrado la distancia para quitar la raíz.
= $(x-1)^2+(y-3)^2+(z+1)^2=9$
## b)
- $(3\lambda-1)^2+(\lambda-2)^2+(2-4\lambda)^2=9$: $26\lambda^2-26\lambda=0$.
- $\lambda=0$ y $\lambda=1$.
= $(0,1,1)$ y $(3,2,-3)$
! Escribir 3 en vez de 9 en la ecuación de la esfera.
# 3.6.4
Sea $f(x)$ una función derivable en $(0,1)$ y continua en $[0,1]$, tal que $f(1)=0$ y $\displaystyle\int_0^12xf'(x)\,dx=1$. Utilizar la fórmula de integración por partes para hallar $\displaystyle\int_0^1f(x)\,dx$.
~ Por partes sin conocer la función | tecnicas-integracion definida
> No se sabe cuál es $f$, pero sí lo que vale en 1, y en 0 la $x$ lo anula todo.
- $u=2x$, $dv=f'(x)dx$: $\int_0^12xf'(x)\,dx=\left[2xf(x)\right]_0^1-2\int_0^1f(x)\,dx$.
- $\left[2xf(x)\right]_0^1=2f(1)-0=0$. Queda $1=-2\int_0^1f(x)\,dx$.
= $\int_0^1f(x)\,dx=-\frac12$
! Suponer una función concreta que cumpla los datos.
# 3.6.5
Calcular un polinomio de tercer grado $p(x)=ax^3+bx^2+cx+d$ sabiendo que verifica:
* tiene un máximo relativo en $x=1$
* tiene un punto de inflexión en el punto de coordenadas $(0,1)$.
* se verifica que $\displaystyle\int_0^1p(x)\,dx=\frac54$
~ Cuatro condiciones, cuatro letras | derivadas definida
> El punto de inflexión da dos ecuaciones de golpe: $p(0)=1$ y $p''(0)=0$.
- $p(0)=d=1$ y $p''(0)=2b=0$. $p'(1)=3a+c=0$.
- $\int_0^1(ax^3+cx+1)\,dx=\frac a4+\frac c2+1=\frac54$: $a+2c=1$.
- Con $c=-3a$: $-5a=1$. $p''(1)=6a<0$: es un máximo.
= $p(x)=-\frac15x^3+\frac35x+1$
! No comprobar que en $x=1$ hay un máximo y no un mínimo.
%f 0 | -x^3/5+3*x/5+1 | | -3.2 3.2 -1.4 3.4
# 1.6.5
a) (1 punto) Resolver el sistema de ecuaciones:
$$\begin{cases}x+2y+3z=1\\2x+y-z=2\end{cases}$$
b) (1 punto) Hallar dos constantes $\alpha$ y $\beta$ de manera que al añadir al sistema anterior una tercera ecuación: $5x+y+\alpha z=\beta$, el sistema resultante sea compatible indeterminado.
~ Añadir sin quitar soluciones | sistemas discusion
> La tercera ecuación tiene que salir de las otras dos: los coeficientes de $x$ e $y$ dicen con qué mezcla.
## a)
- El doble de la segunda menos la primera: $3x-5z=3$. Entonces $y=2-2x+z=-\frac73z$. Con $z=3\lambda$ no hay fracciones.
= $x=1+5\lambda$, $y=-7\lambda$, $z=3\lambda$
## b)
- $p$ veces la primera más $q$ veces la segunda: $p+2q=5$ y $2p+q=1$. Sale $p=-1$, $q=3$.
- $\alpha=3p-q$ y $\beta=p+2q$.
= $\alpha=-6$, $\beta=5$
! Ajustar $\alpha$ y dejar $\beta$ libre: el sistema sería incompatible.
# 1.6.6
Hallar una matriz $X$ tal que:
$$A^{-1}XA=B$$
siendo $A=\M{3 1;-2 -1}$, $B=\M{1 -1;2 1}$
~ Pasar $A$ al otro lado | ecmatriciales inversa
> Se multiplica por $A$ a la izquierda y por $A^{-1}$ a la derecha: cada una por su lado.
- $X=ABA^{-1}$. $|A|=-1$ y $A^{-1}=\M{1 1;-2 -3}$.
- $AB=\M{5 -2;-4 1}$, y por $A^{-1}$.
= $X=\M{9 11;-6 -7}$
! Escribir $X=A^{-1}BA$.
# 2.6.4
Dadas las rectas:
$$r:\frac{x-1}2=\frac{y-1}3=\frac{z-1}4\qquad s:\frac{x+1}1=\frac{y-2}{-1}=\frac z2$$
a) (1,5 puntos) Hallar la ecuación de la recta $t$ que corta a las dos y es perpendicular a ambas.
b) (1,5 puntos) Calcular la mínima distancia entre $r$ y $s$.
~ La recta que mide la distancia | rectas distancias productos
> El vector que une los dos puntos de corte es proporcional al producto vectorial, y su módulo es la distancia.
## a)
- $(2,3,4)\times(1,-1,2)=(10,0,-5)$, o $(2,0,-1)$.
- $R(1+2p,\,1+3p,\,1+4p)$ y $S(-1+q,\,2-q,\,2q)$: $\overrightarrow{RS}=(q-2p-2,\,1-q-3p,\,2q-4p-1)$.
- Segunda coordenada 0: $q=1-3p$. Primera igual a $-2$ veces la tercera: $-1-5p=-2+20p$, $p=\frac1{25}$.
= $t:(x,y,z)=\left(\frac{27}{25},\frac{28}{25},\frac{29}{25}\right)+\lambda(2,0,-1)$
## b)
- $\overrightarrow{RS}=-\frac35(2,0,-1)$, de módulo $\frac35\sqrt5$.
= $\frac{3\sqrt5}5\approx1.34$ u
! Usar un punto cualquiera de $r$ para $t$.
# 3.6.6
Calcular los siguientes límites
a) (1,5 puntos) $\displaystyle\lim_{x->\infty}\left(\sqrt{x^2+x}-\sqrt{x^2-x}\right)$
b) (1,5 puntos) $\displaystyle\lim_{x->\infty}x\left[\arctan(e^x)-\frac\pi2\right]$
~ Restas y productos indeterminados | limites
> a) es infinito menos infinito: conjugado. b) es infinito por 0: se pone como cociente y se usa L'Hôpital.
## a)
- $\frac{2x}{\sqrt{x^2+x}+\sqrt{x^2-x}}$, y dividiendo entre $x$, $\frac2{\sqrt{1+\frac1x}+\sqrt{1-\frac1x}}$.
= $1$
## b)
- $\frac{\arctan(e^x)-\frac\pi2}{1/x}$ es $\frac00$. Derivando, $\frac{e^x/(1+e^{2x})}{-1/x^2}=\frac{-x^2e^x}{1+e^{2x}}$.
- La exponencial $e^{2x}$ gana a $x^2e^x$.
= $0$
! Decir que infinito por 0 vale siempre 0, sin comprobarlo.
`);
