PAU('mat', String.raw`
# 1.14.9
Dadas las matrices:
$$A=\M{1 1 a a;a 1 1 a;a a 1 1;a a a 1};\quad X=\M{x;y;z;w};\quad O=\M{0;0;0;0}$$
se pide:
a) (1,5 puntos) Calcular el determinante de $A$. Determinar el rango de $A$ según los valores de $a$.
b) (0,5 puntos) Resolver el sistema homogéneo $AX=O$ en el caso $a=1$.
c) (1 punto) Resolver el sistema homogéneo $AX=O$ cuando $a=-1$.
~ Un determinante de orden 4 con parámetro | determinantes rango sistemas
> Al restar cada fila de la siguiente casi todo se hace 0 y sale el factor $1-a$ tres veces.
## a)
- Filas primera menos segunda, segunda menos tercera y tercera menos cuarta: $(1-a)(1,0,-1,0)$, $(1-a)(0,1,0,-1)$ y $(1-a)(0,0,1,0)$.
- Queda $|A|=(1-a)^3(1+a)$.
- Si $a=1$, todas las filas son iguales. Si $a=-1$, esas tres diferencias son independientes.
= $|A|=(1-a)^3(1+a)$. Rango 4 si $a\neq1$ y $a\neq-1$; rango 1 si $a=1$; rango 3 si $a=-1$.
## b)
- Queda una sola ecuación: $x+y+z+w=0$.
= $x=-\alpha-\beta-\gamma$, $y=\alpha$, $z=\beta$, $w=\gamma$
## c)
- Las diferencias dan $x=z$, $y=w$ y $z=0$. La cuarta fila, $-x-y-z+w=0$, se cumple.
= $x=0$, $y=\lambda$, $z=0$, $w=\lambda$
! Decir que con $a=1$ el rango es 3: las cuatro filas son la misma.
# 2.14.9
Dados los puntos $A(2;\,-2;\,1)$, $B(0;\,1;\,-2)$, $C(-2;\,0;\,-4)$, $D(2;\,-6;\,2)$, se pide:
a) (1 punto) Probar que el cuadrilátero $ABCD$ es un trapecio (tiene dos lados paralelos) y hallar la distancia entre los dos lados paralelos.
b) (1 punto) Hallar el área del triángulo $ABC$.
~ Un trapecio en el espacio | distancias areas-volumenes vectores
> El producto vectorial de a) da también el área de b).
## a)
- $\overrightarrow{AB}=(-2,3,-3)$ y $\overrightarrow{CD}=(4,-6,6)=-2\overrightarrow{AB}$: son paralelos. $\overrightarrow{BC}=(-2,-1,-2)$ y $\overrightarrow{DA}=(0,4,-1)$ no lo son.
- Distancia de $C$ a la recta $AB$: $\frac{|\overrightarrow{BC}\times\overrightarrow{AB}|}{|\overrightarrow{AB}|}=\frac{|(9,-2,-8)|}{\sqrt{22}}$.
= $AB$ y $CD$ son paralelos, y están a $\sqrt{\frac{149}{22}}\approx2.6$ u.
## b)
- La mitad del mismo producto vectorial.
= $\frac{\sqrt{149}}2\approx6.1$ u²
! Dar como distancia la longitud de $BC$, que va inclinado.
# 2.14.10
Dados el punto $P(1;\,2;\,-1)$ y el plano $\pi\equiv x+2y-2z+2=0$, sea $S$ la esfera que es tangente al plano $\pi$ en un punto $P'$ de modo que el segmento $PP'$ es uno de sus diámetros. Se pide:
a) (1 punto) Hallar el punto de tangencia $P'$.
b) (1 punto) Hallar la ecuación de $S$.
~ Una esfera apoyada en un plano | proyecciones distancias
> El radio que llega al punto de tangencia es perpendicular al plano: $P'$ es la proyección de $P$.
## a)
- Perpendicular por $P$: $(1+t,\,2+2t,\,-1-2t)$. En el plano, $9+9t=0$, $t=-1$.
= $P'(0,0,1)$
## b)
- Centro, el punto medio: $\left(\frac12,1,0\right)$. Radio: $\frac{|PP'|}2=\frac32$.
= $\left(x-\frac12\right)^2+(y-1)^2+z^2=\frac94$
! Usar $PP'$ como radio: es el diámetro.
# 3.14.9
Dada la función:
$$f(x)=\frac4{x-4}+\frac{27}{2x+2}$$
se pide:
a) (0,75 puntos) Hallar las asíntotas de su gráfica.
b) (1,75 puntos) Determinar los intervalos de crecimiento y decrecimiento y calcular sus puntos de inflexión.
c) (0,5 puntos) Esbozar la gráfica de la función.
~ Una función que siempre decrece | limites monotonia curvatura
> Sin juntar las fracciones, las dos derivadas primeras son negativas a la vista.
## a)
- Los denominadores se anulan en 4 y en $-1$. En el infinito las dos fracciones tienden a 0.
= Verticales $x=4$ y $x=-1$; horizontal $y=0$.
## b)
- $f'(x)=-\frac4{(x-4)^2}-\frac{27}{2(x+1)^2}<0$.
- $f''(x)=\frac8{(x-4)^3}+\frac{27}{(x+1)^3}=0$: $\frac2{x-4}=\frac{-3}{x+1}$, $x=2$. $f(2)=-2+\frac{27}6=\frac52$.
= Decrece en $(-\infty,-1)$, $(-1,4)$ y $(4,+\infty)$. Punto de inflexión $\left(2,\frac52\right)$.
## c)
- Entre $-1$ y 4 baja desde $+\infty$ hasta $-\infty$ pasando por $\left(2,\frac52\right)$.
= Tres ramas decrecientes separadas por las dos asíntotas verticales.
! Escribir que decrece en todo $\mathbb{R}$.
%f 1 | 4/(x-4)+27/(2*x+2) | | -9 13 -14 14
# 1.14.10
Dado el sistema de ecuaciones lineales:
$$\begin{cases}2x+\lambda y+\lambda z=1-\lambda\\x+y+(\lambda-1)z=-2\lambda\\(\lambda-1)x+y+z=\lambda-1\end{cases}$$
Se pide:
a) (2 puntos) Discutirlo según los valores del parámetro $\lambda$.
b) (0,5 puntos) Resolverlo en el caso $\lambda=1$.
c) (0,5 puntos) Resolverlo en el caso $\lambda=-1$.
~ Discusión con una raíz doble | discusion sistemas
> $\lambda^3-3\lambda^2+4$ se anula en $-1$: con Ruffini aparece $(\lambda-2)^2$.
## a)
- $|A|=\D{2 \lambda \lambda;1 1 \lambda-1;\lambda-1 1 1}=\lambda^3-3\lambda^2+4=(\lambda+1)(\lambda-2)^2$.
- Si $\lambda=2$: $2x+2y+2z=-1$ y $x+y+z=-4$ se contradicen.
- Si $\lambda=-1$: la tercera es la primera cambiada de signo.
= Determinado si $\lambda\neq-1$ y $\lambda\neq2$; indeterminado si $\lambda=-1$; incompatible si $\lambda=2$.
## b)
- $2x+y+z=0$, $x+y=-2$ e $y+z=0$: $x=0$.
= $x=0$, $y=-2$, $z=2$
## c)
- $2x-y-z=2$ y $x+y-2z=2$. Sumadas: $3x-3z=4$.
= $x=\frac43+\mu$, $y=\frac23+\mu$, $z=\mu$
! Quedarse en el rango de $A$ y no mirar el del sistema con $\lambda=2$.
# 2.14.11
Sean $r_A$ la recta con vector dirección $(1;\,\lambda;\,2)$ que pasa por el punto $A(1;\,2;\,1)$, $r_B$ la recta con vector dirección $(1;\,1;\,1)$ que pasa por $B(1;\,-2;\,3)$, y $r_C$ la recta con vector dirección $(1;\,1;\,-2)$ que pasa por $C(4;\,1;\,-3)$. Se pide:
a) (1 punto) Hallar $\lambda$ para que las rectas $r_A$ y $r_B$ se corten.
b) (1,5 puntos) Hallar $\lambda$ para que la recta $r_A$ sea paralela al plano definido por $r_B$ y $r_C$.
c) (0,5 puntos) Hallar el ángulo que forman $r_B$ y $r_C$.
~ Tres rectas y un parámetro | posiciones planos angulos
> $\overrightarrow{BC}=3(1,1,-2)$: el punto $B$ está en $r_C$, y por eso $r_B$ y $r_C$ se cortan y definen un plano.
## a)
- $\overrightarrow{AB}=(0,-4,2)$. $\D{1 \lambda 2;1 1 1;0 -4 2}=-2-2\lambda=0$, y las direcciones no son paralelas.
= $\lambda=-1$
## b)
- Normal del plano: $(1,1,1)\times(1,1,-2)=(-3,3,0)$. El plano es $x-y=3$.
- $(1,\lambda,2)*(1,-1,0)=1-\lambda=0$, y $A$ no está en el plano: $1-2\neq3$.
= $\lambda=1$
## c)
- $(1,1,1)*(1,1,-2)=0$.
= 90°
! No comprobar que $A$ queda fuera del plano.
# 3.14.10
Dada la función $f(x)=\dfrac x{x^2+1}$, se pide:
a) (1 punto) Hallar la ecuación de la recta tangente a la gráfica de $f$ en $x=0$.
b) (1 punto) Calcular $\displaystyle\int_0^1xf(x)\,dx$.
~ Tangente en el origen y un arco tangente | derivadas tecnicas-integracion definida
> En b), numerador y denominador tienen el mismo grado: primero se divide.
## a)
- $f(0)=0$. $f'(x)=\frac{1-x^2}{(x^2+1)^2}$ y $f'(0)=1$.
= $y=x$
## b)
- $\frac{x^2}{x^2+1}=1-\frac1{x^2+1}$, con primitiva $x-\arctan x$.
= $1-\frac\pi4\approx0.2146$
! Integrar $f(x)$ y olvidar la $x$ que la multiplica.
%f 0 | x/(x^2+1) | x | -4 4 -1.2 1.2
%f 1 | x^2/(x^2+1) | | -2 2.6 -.4 1.2
%area 1 0 1 1-pi/4
# 3.14.11
Dada la función $f(x)=e^{1/x}$, se pide:
a) (1 punto) Calcular $\displaystyle\lim_{x->+\infty}f(x)$, $\displaystyle\lim_{x->-\infty}f(x)$ y estudiar la existencia de $\displaystyle\lim_{x->0}f(x)$.
b) (1 punto) Esbozar la gráfica $y=f(x)$ determinando los intervalos de crecimiento y decrecimiento de $f(x)$ y sus asíntotas.
~ Una exponencial con dos caras en el 0 | limites monotonia representacion
> Todo se decide en el exponente: mirar primero adónde va $\frac1x$.
## a)
- En $\pm\infty$, $\frac1x->0$ y $e^0=1$.
- Por la derecha de 0, $\frac1x->+\infty$; por la izquierda, $\frac1x->-\infty$ y la función tiende a 0.
= Los dos primeros valen 1. En 0 no hay límite: por la derecha es $+\infty$ y por la izquierda, 0.
## b)
- $f'(x)=-\frac1{x^2}e^{1/x}<0$.
= Decrece en $(-\infty,0)$ y $(0,+\infty)$. Horizontal $y=1$ a los dos lados y vertical $x=0$ solo por la derecha.
! Dar $x=0$ como asíntota también por la izquierda: ahí la curva llega al origen.
%f 1 | exp(1/x) ; -60 ; -0.001 & exp(1/x) ; 0.001 ; 60 | 1 | -6 6 -1 8
# 1.14.11
Dada la matriz $A=\M{1 2 1;0 1 2;0 0 1}$, se pide:
a) (1 punto) Calcular la matriz inversa $A^{-1}$ de $A$.
b) (1 punto) ¿Son iguales las matrices $(A^{-1})^2$ y $(A^2)^{-1}$?
c) (1 punto) Dada la matriz $B=\M{6;8;3}$ resolver la ecuación matricial $AX=B$.
~ Inversa de una matriz triangular | inversa ecmatriciales
> El determinante de una triangular es el producto de su diagonal: aquí, 1.
## a)
- La traspuesta de los adjuntos.
= $A^{-1}=\M{1 -2 3;0 1 -2;0 0 1}$
## b)
- $(A^{-1})^2*A^2=A^{-1}(A^{-1}A)A=A^{-1}A=I$: $(A^{-1})^2$ es la inversa de $A^2$.
= Sí. Las dos valen $\M{1 -4 10;0 1 -4;0 0 1}$.
## c)
- De abajo arriba: $z=3$, $y=8-6=2$, $x=6-4-3=-1$.
= $X=\M{-1;2;3}$
! Elevar al cuadrado cada elemento de la inversa.
# 2.14.12
Dados el plano $\pi\equiv x-2y+z=6$ y la recta $r\equiv\dfrac{x-1}2=\dfrac{y+2}m=z$, se pide:
a) (1 punto) Estudiar la posición relativa de $r$ y $\pi$ según los valores de $m$.
b) (1 punto) Para $m=-2$, determinar el plano que contiene a $r$ y es perpendicular a $\pi$.
c) (1 punto) Para $m=-2$, determinar el punto de corte de $r$ y $\pi$.
~ Recta y plano con parámetro | posiciones planos
> La dirección $(2,m,1)$ por el normal del plano dice si se cortan; el punto de la recta, si está dentro.
## a)
- $(2,m,1)*(1,-2,1)=3-2m$. El punto $(1,-2,0)$ da $1+4=5\neq6$.
= Se cortan en un punto si $m\neq\frac32$; son paralelos si $m=\frac32$.
## b)
- Normal: $(2,-2,1)\times(1,-2,1)=(0,-1,-2)$. Pasa por $(1,-2,0)$.
= $y+2z+2=0$
## c)
- $(1+2t)-2(-2-2t)+t=6$: $5+7t=6$, $t=\frac17$.
= $\left(\frac97,-\frac{16}7,\frac17\right)$
! Decir que con $m=\frac32$ la recta está contenida, sin probar un punto.
# 3.14.12
Dada la función $f(x)=x^3+ax^2+bx+c$, se pide:
a) (1,5 puntos) Hallar los valores de $a$, $b$ y $c$ para que la gráfica de la función tenga un extremo relativo en el punto de abscisa $x=1$, un punto de inflexión en el de abscisa $x=2/3$ y corte el eje $OY$ en el punto de ordenada $y=1$.
b) (0,5 puntos) ¿Es el extremo relativo un máximo o un mínimo?
~ Tres condiciones para tres letras | derivadas monotonia curvatura
> Cada dato es una ecuación, y la de la inflexión solo tiene $a$: se empieza por ella.
## a)
- $f''\left(\frac23\right)=4+2a=0$: $a=-2$. $f'(1)=3+2a+b=0$: $b=1$. $f(0)=c=1$.
= $a=-2$, $b=1$, $c=1$
## b)
- $f''(1)=6-4=2>0$.
= Un mínimo.
! Escribir $f(1)=0$ para el extremo: lo que se anula es la derivada.
%f 1 | x^3-2*x^2+x+1 | | -1.2 2.4 -2 4
# 3.14.13
Dada la función:
$$f(x)=\begin{cases}x^2-x+25&\text{si }x<=1\\5\sqrt{(2+x)^2+(5-x)^2}&\text{si }1<x<2\\\dfrac{5\ln(1+x^2)}{\ln5}&\text{si }x>=2\end{cases}$$
Se pide:
a) (1 punto) Estudiar la continuidad de $f(x)$ en $x=1$ y en $x=2$.
b) (1 punto) Estudiar la derivabilidad de $f(x)$ en $x=1$ y en $x=2$.
~ Continuidad y derivabilidad en dos uniones | continuidad derivabilidad
> En 2 basta con ver que hay un salto: sin continuidad no puede haber derivada.
## a)
- En 1: $f(1)=25$ y por la derecha $5\sqrt{9+16}=25$.
- En 2: por la izquierda, $5\sqrt{16+9}=25$, y $f(2)=\frac{5\ln5}{\ln5}=5$.
= Continua en $x=1$; discontinua en $x=2$, con un salto.
## b)
- En 1, por la izquierda: $2x-1=1$. Por la derecha: $\frac{5(2x-3)}{\sqrt{(2+x)^2+(5-x)^2}}=\frac{-5}5=-1$.
= No es derivable en $x=1$ (hay un pico) ni en $x=2$ (no es continua).
! Separar la raíz de la suma: $\sqrt{9+16}$ no es $3+4$.
%f 0 | x^2-x+25 ; -30 ; 1 & 5*sqrt((2+x)^2+(5-x)^2) ; 1 ; 2 & 5*ln(1+x^2)/ln(5) ; 2 ; 60 | | -3 7 -5 38
# 1.14.12
Resolver la ecuación:
$$\D{x+1 1 6;x-1 0 -6;x^2+2 x 12}=6$$
~ Una ecuación con un determinante | determinantes
> Al desarrollar se van los términos de grado 3: queda una ecuación de segundo grado.
- $(x+1)*6x-\left(12(x-1)+6(x^2+2)\right)+6x(x-1)=6x^2-12x$.
- $6x^2-12x=6$: $x^2-2x-1=0$.
= $x=1+\sqrt2$ y $x=1-\sqrt2$
! Igualar el determinante a 0 en lugar de a 6.
# 1.14.13
Dado el sistema de ecuaciones lineales
$$\begin{cases}x+ay-z=0\\3x+2y+az=0\\7x+9y+9z=0\end{cases}$$
se pide:
a) (1,5 puntos) Discutir el sistema según los valores de $a$.
b) (0,5 puntos) Resolverlo para $a=5$.
~ Un sistema homogéneo | discusion sistemas
> Un sistema homogéneo siempre tiene solución: la duda es si hay más, además de la de todo ceros.
## a)
- $|A|=\D{1 a -1;3 2 a;7 9 9}=7a^2-36a+5=(a-5)(7a-1)$.
= Determinado, con la solución $(0,0,0)$, si $a\neq5$ y $a\neq\frac17$; indeterminado si $a=5$ o $a=\frac17$.
## b)
- $z=x+5y$ en la segunda: $8x+27y=0$. Con $x=27\lambda$, $y=-8\lambda$ y $z=-13\lambda$.
= $x=27\lambda$, $y=-8\lambda$, $z=-13\lambda$
! Buscar valores de $a$ que lo hagan incompatible.
# 2.14.13
Dado el haz de planos de $\mathbb{R}^3$ definido por: $\pi_a\equiv x+2y+az-1=0$ (al variar $a$ en $\mathbb{R}$ se obtienen todos los planos del haz) y la recta $r\equiv\dfrac{x-1}2=y+3=\dfrac z2$, se pide:
a) (1 punto) Determinar para qué valores de $a$ la recta $r$ es paralela al plano $\pi_a$.
b) (1 punto) Razonar si hay algún valor de $a$ tal que la recta $r$ es perpendicular al plano $\pi_a$, y en caso afirmativo calcular dichos valores de $a$.
c) (1 punto) Si $a=1$, obtener los puntos de la recta $r$ cuya distancia al plano $\pi_1$ es $\sqrt6$
~ Una recta y un haz de planos | posiciones distancias
> Paralela: la dirección es perpendicular al normal. Perpendicular: la dirección es proporcional al normal.
## a)
- $(2,1,2)*(1,2,a)=4+2a=0$, y el punto $(1,-3,0)$ no está en el plano: $1-6-1\neq0$.
= $a=-2$
## b)
- $(2,1,2)$ y $(1,2,a)$ tendrían que ser proporcionales, pero $\frac21\neq\frac12$.
= No hay ningún valor de $a$.
## c)
- Punto de $r$: $(1+2t,\,-3+t,\,2t)$. $\frac{|6t-6|}{\sqrt6}=\sqrt6$: $|6t-6|=6$, $t=0$ o $t=2$.
= $(1,-3,0)$ y $(5,-1,4)$
! Quitar el valor absoluto y perder uno de los puntos.
# 3.14.14
Dada la función $f(x)=\dfrac{x^2+\alpha}{x^2+1}$, se pide:
a) (1 punto) Calcular la recta tangente a la gráfica de $f(x)$ en $x=1$.
b) (0,5 puntos) Hallar el valor de $\alpha$ para el que esta recta tangente es horizontal.
c) (1,5 puntos) Representar gráficamente la función $y=f(x)$ para $\alpha=2$, estudiando sus asíntotas y su crecimiento y decrecimiento.
~ Una familia de campanas | derivadas monotonia representacion
> $f(x)=1+\frac{\alpha-1}{x^2+1}$: así se ve que la asíntota es $y=1$ para cualquier $\alpha$.
## a)
- $f(1)=\frac{1+\alpha}2$. $f'(x)=\frac{2x(1-\alpha)}{(x^2+1)^2}$ y $f'(1)=\frac{1-\alpha}2$.
= $y=\frac{1-\alpha}2x+\alpha$
## b)
- $\frac{1-\alpha}2=0$.
= $\alpha=1$
## c)
- $f(x)=1+\frac1{x^2+1}$ y $f'(x)=\frac{-2x}{(x^2+1)^2}$. El denominador no se anula.
= Asíntota horizontal $y=1$. Crece en $(-\infty,0)$ y decrece en $(0,+\infty)$, con máximo en $(0,2)$.
! Dejar la tangente sin simplificar y no ver que pasa por $(0,\alpha)$.
%f 2 | (x^2+2)/(x^2+1) | 1 | -6 6 -.4 2.4
# 1.14.1
Dado el sistema
$$\begin{cases}x+2y+(m+3)z=3\\x+y+(4+m-m^2)z=3\\2x+4y+3(m+2)z=8\end{cases}$$
se pide:
a) (2 puntos) Discutir el sistema según los valores de $m$.
b) (1 punto) Resolverlo para $m=-2$.
~ Restar para quitar dos incógnitas | discusion sistemas
> La tercera menos el doble de la primera deja solo $mz=2$: ahí está toda la discusión.
## a)
- $3(m+2)-2(m+3)=m$, así que $mz=2$. $|A|=-m$.
- Si $m=0$: $0=2$.
= Determinado si $m\neq0$; incompatible si $m=0$.
## b)
- $-2z=2$: $z=-1$. Quedan $x+2y=4$ y $x+y=1$.
= $x=-2$, $y=3$, $z=-1$
! Desarrollar el determinante entero sin mirar antes las filas.
# 2.14.1
a) (1 punto) Hallar el punto de corte entre el plano $\pi_1\equiv6x-y+3z=-2$ y la recta $r$ que pasa por el punto $P(1;\,2;\,0)$ y es perpendicular al plano $\pi_2\equiv2x+3y-z=8$.
b) (1 punto) Hallar el punto común a los tres planos $\pi_3$, $\pi_4$, $\pi_5$ siguientes:
$$\pi_3\equiv5x+2y+7z=4;\quad\pi_4\equiv x+2y-3z=10$$
y $\pi_5$ el plano definido por las rectas
$$r_1\equiv\frac{x+3}2=\frac{y+3}3=z+3;\quad r_2\equiv x+2=y=\frac{z+7}2$$
~ Dos puntos de corte | rectas planos posiciones
> En b) falta un plano: se construye con las direcciones de las dos rectas y un punto.
## a)
- $r$: $(1+2t,\,2+3t,\,-t)$. En $\pi_1$: $4+6t=-2$, $t=-1$.
= $(-1,-1,1)$
## b)
- Normal de $\pi_5$: $(2,3,1)\times(1,1,2)=(5,-3,-1)$. Pasa por $(-3,-3,-3)$: $5x-3y-z+3=0$, y contiene también a $(-2,0,-7)$.
- $\pi_3-\pi_4$: $4x+10z=-6$. Con las otras dos ecuaciones, $z=-1$, $x=1$ e $y=3$.
= $(1,3,-1)$
! Tomar $(-2,0,7)$ como punto de $r_2$: de $z+7$ sale $z=-7$.
# 2.14.2
Dados el plano $\pi\equiv x-y+2z=1$ y la recta
$$r\equiv\frac x{-6}=\frac{y+1}1=\frac z2$$
se pide:
a) (1 punto) Determinar la posición relativa entre el plano $\pi$ y la recta $r$.
b) (1 punto) Determinar el plano que contenga a $r$ y pase por $P(1;\,1;\,1)$.
~ Una recta que corta y un plano que la contiene | posiciones planos
> El punto que se lee en la recta, $(0,-1,0)$, cumple la ecuación del plano: es el punto de corte.
## a)
- $(-6,1,2)*(1,-1,2)=-3\neq0$. Con $(0,-1,0)$: $0+1+0=1$.
= Se cortan en el punto $(0,-1,0)$.
## b)
- De $(0,-1,0)$ a $P$ va $(1,2,1)$. Normal: $(-6,1,2)\times(1,2,1)=(-3,8,-13)$.
= $3x-8y+13z-8=0$
! Leer mal el signo del punto: $y+1$ corresponde a $y=-1$.
# 3.14.1
Dada la función
$$f(x)=\begin{cases}\dfrac{2x^2+3x}{x-1}&\text{si }x<0\\a&\text{si }x=0\\e^{-1/x}&\text{si }x>0\end{cases}$$
se pide:
a) (1 punto) Determinar el valor de $a$ para que $f$ sea continua en $x=0$.
b) (1 punto) Para ese valor de $a$, estudiar la derivabilidad de $f$ en $x=0$.
c) (1 punto) Hallar, si las tiene, las asíntotas de la gráfica $y=f(x)$.
~ Una exponencial que nace plana | continuidad derivabilidad limites
> Por la derecha de 0, $e^{-1/x}$ se hace 0 más deprisa que cualquier potencia de $x$.
## a)
- Por la izquierda, $\frac0{-1}=0$. Por la derecha, $-\frac1x->-\infty$ y la exponencial tiende a 0.
= $a=0$
## b)
- Por la izquierda: $\frac{f(x)}x=\frac{2x+3}{x-1}->-3$. Por la derecha: $\frac{e^{-1/x}}x->0$.
= No es derivable en $x=0$.
## c)
- Hacia $-\infty$: $\frac{2x^2+3x}{x-1}=2x+5+\frac5{x-1}$. Hacia $+\infty$, $e^{-1/x}->1$.
- $x=1$ no está en el primer trozo.
= Oblicua $y=2x+5$ hacia $-\infty$; horizontal $y=1$ hacia $+\infty$.
! Dar $x=1$ como asíntota vertical.
%f 2 | (2*x^2+3*x)/(x-1) ; -60 ; 0 & exp(-1/x) ; 0.001 ; 60 | 2*x+5 ; -60 ; 0 & 1 ; 0 ; 60 | -8 8 -11 6
# 1.14.2
a) (1 punto) Dada la matriz $A=\M{1 2;2 1}$ y la matriz $X=\M{x y;z t}$ obtener las relaciones que deben cumplir $x$, $y$, $z$, $t$ para que la matriz $X$ verifique $AX=XA$.
b) (0,5 puntos) Dar un ejemplo de matriz $X$ distinta de la matriz nula y de la matriz identidad que cumpla la igualdad anterior.
c) (0,5 puntos) Calcular la inversa de la matriz $A$.
~ Matrices que conmutan | matrices inversa
> La propia $A$ conmuta consigo misma: ya es un ejemplo, y sirve para comprobar a).
## a)
- $AX=\M{x+2z y+2t;2x+z 2y+t}$ y $XA=\M{x+2y 2x+y;z+2t 2z+t}$.
- Igualando: $z=y$ y $t=x$.
= $z=y$, $t=x$
## b)
- Se eligen $x=0$, $y=1$.
= Por ejemplo, $X=\M{0 1;1 0}$
## c)
- $|A|=-3$ y $A^{-1}=-\frac13\M{1 -2;-2 1}$.
= $A^{-1}=\M{-1/3 2/3;2/3 -1/3}$
! Pensar que el producto de matrices conmuta siempre.
# 3.14.3
Dada la función $f(x)=\dfrac{x^3}{(x-3)^2}$, se pide:
a) (1 punto) Hallar las asíntotas de su gráfica.
b) (1 punto) Hallar la ecuación de la recta tangente a la gráfica de $f(x)$ en el punto de abscisa $x=2$.
~ Asíntota oblicua y tangente | limites derivadas
> El denominador es un cuadrado: a los dos lados de 3 la función se va a $+\infty$.
## a)
- $x=3$ anula el denominador y el numerador vale 27.
- $\frac{f(x)}x->1$ y $f(x)-x=\frac{6x^2-9x}{(x-3)^2}->6$.
= Vertical $x=3$ y oblicua $y=x+6$.
## b)
- $f(2)=8$. $f'(x)=\frac{x^2(x-9)}{(x-3)^3}$ y $f'(2)=\frac{4*(-7)}{-1}=28$.
= $y=28x-48$
! Dar $y=x$ como asíntota, sin calcular el segundo límite.
%f 0 | x^3/(x-3)^2 | x+6 | -14 22 -14 50
%f 1 | x^3/(x-3)^2 | 28*x-48 | -2 6 -10 50
# 1.14.3
De las matrices cuadradas $A$ y $B$ se sabe que:
$$A+B=\M{2 1 0;2 0 0;-1 0 2},\quad A^2-AB+BA-B^2=\M{-2 0 0;0 2 0;2 -1 0}$$
a) (1 punto) Calcular la matriz $A-B$.
b) (1 punto) Calcular las matrices $A$ y $B$.
~ Una suma por diferencia de matrices | ecmatriciales matrices
> $A(A-B)+B(A-B)=(A+B)(A-B)$: la segunda matriz es el producto de la suma por la diferencia.
## a)
- Con $D=A-B$ y filas $d_1$, $d_2$, $d_3$: $2d_1=(0,2,0)$, $2d_1+d_2=(-2,0,0)$ y $-d_1+2d_3=(2,-1,0)$.
- $d_1=(0,1,0)$, $d_2=(-2,-2,0)$ y $d_3=(1,0,0)$.
= $A-B=\M{0 1 0;-2 -2 0;1 0 0}$
## b)
- $A$ es la mitad de la suma de las dos matrices, y $B$, la mitad de la resta.
= $A=\M{1 1 0;0 -1 0;0 0 1}$ y $B=\M{1 0 0;2 1 0;-1 0 1}$
! Escribir $A^2-B^2=(A+B)(A-B)$: con matrices faltan los términos $-AB+BA$.
# 2.14.3
a) (1 punto) Hallar, si existe, el punto de corte de las rectas
$$r_1:\begin{cases}x-y=2\\x+y+z=3\end{cases};\quad r_2:\begin{cases}x=-1+2\lambda\\y=2+\lambda\\z=-\lambda\end{cases}$$
b) (1 punto) Determinar el valor de $a$ para que los planos
$$\pi_1:x+2y+z=3;\quad\pi_2:2x+3y-z=5;\quad\pi_3:2x+2y+4z=3;\quad\pi_4:x+3y=a$$
tengan un único punto en común.
c) (1 punto) Hallar la recta paralela a los planos
$$\pi_5:2x+5y-z=2;\quad\pi_6:6x-y+z=8$$
que pasa por el punto $P(1;\,5;\,-3)$.
~ Cortes de rectas y planos | posiciones rectas planos
> En b), los tres primeros planos ya dan un punto: solo hay que pedir que el cuarto pase por él.
## a)
- Las coordenadas de $r_2$ en las ecuaciones de $r_1$: $-3+\lambda=2$ da $\lambda=5$, y $1+2\lambda=3$ da $\lambda=1$.
= No existe: las rectas no se cortan.
## b)
- La mitad de $\pi_3$ restada a $\pi_1$: $y-z=\frac32$. Con las demás, $x=-3z$ y $-4z=\frac12$.
- El punto es $\left(\frac38,\frac{11}8,-\frac18\right)$, y $a=\frac38+\frac{33}8$.
= $a=\frac92$
## c)
- Dirección: $(2,5,-1)\times(6,-1,1)=(4,-8,-32)$, o $(1,-2,-8)$.
= $(x,y,z)=(1+t,\,5-2t,\,-3-8t)$
! Quedarse en a) con el primer valor de $\lambda$ sin probarlo en la otra ecuación.
# 3.14.2
a) (0,5 puntos) Representar gráficamente el recinto limitado por la gráfica de la función $f(x)=\ln x$ y el eje $OX$ entre las abscisas $x=1/e$, $x=e$.
b) (1,25 puntos) Calcular el área de dicho recinto.
c) (1,25 puntos) Calcular el volumen del sólido de revolución obtenido al girar dicho recinto alrededor del eje $OX$.
~ El logaritmo y un cuerpo de revolución | areas tecnicas-integracion representacion
> El logaritmo cambia de signo en 1: el área se parte ahí; el volumen no, porque lleva un cuadrado.
## a)
- $\ln\frac1e=-1$, $\ln1=0$ y $\ln e=1$.
= Dos trozos: uno bajo el eje, entre $\frac1e$ y 1, y otro encima, entre 1 y $e$.
## b)
- Una primitiva es $x\ln x-x$. $\int_{1/e}^1\ln x\,dx=-1+\frac2e$ e $\int_1^e\ln x\,dx=1$.
- $\left(1-\frac2e\right)+1$.
= $2-\frac2e\approx1.2642$ u²
## c)
- $V=\pi\int_{1/e}^e(\ln x)^2dx$. Por partes, la primitiva es $x\left((\ln x)^2-2\ln x+2\right)$.
- En $e$ vale $e$ y en $\frac1e$, $\frac5e$.
= $\pi\left(e-\frac5e\right)\approx2.7611$ u³
! Calcular el área con una sola integral: los dos trozos se restarían.
%f 0 | ln(x) | | -.6 3.6 -2 1.8
%f 1 | ln(x) | | -.6 3.6 -2 1.8
%area 1 1/exp(1) 1 -1+2/exp(1)
%area 1 1 exp(1) 1
# 1.14.4
Dado el sistema de ecuaciones lineales
$$\begin{cases}ax+7y+5z=0\\x+ay+z=3\\y+z=-2\end{cases}$$
se pide:
a) (2 puntos) Discutirlo según los valores de $a$.
b) (0,5 puntos) Resolverlo en el caso $a=4$.
c) (0,5 puntos) Resolverlo en el caso $a=2$.
~ Discusión con dos valores especiales | discusion sistemas
> $y+z=-2$ es la ecuación más corta: sirve para sustituir y para ver las contradicciones.
## a)
- $|A|=\D{a 7 5;1 a 1;0 1 1}=a^2-a-2=(a-2)(a+1)$.
- Si $a=2$: la primera menos el doble de la segunda da $3y+3z=-6$, que es la tercera.
- Si $a=-1$: la primera más la segunda da $6y+6z=3$, que contradice a la tercera.
= Determinado si $a\neq2$ y $a\neq-1$; indeterminado si $a=2$; incompatible si $a=-1$.
## b)
- $z=-2-y$: $4x+2y=10$ y $x+3y=5$.
= $x=2$, $y=1$, $z=-3$
## c)
- $z=-2-y$ y, en la segunda, $x=5-y$.
= $x=5-\lambda$, $y=\lambda$, $z=-2-\lambda$
! Olvidar el 0 de la $x$ en la tercera ecuación.
# 2.14.4
Dados el punto $P(-1,0,2)$ y las rectas
$$r:\begin{cases}x-z=1\\y-z=-1\end{cases}\qquad s:\begin{cases}x=1+\lambda\\y=\lambda\\z=3\end{cases}$$
se pide:
a) (1 punto) Determinar la posición relativa de $r$ y $s$.
b) (1 punto) Determinar la ecuación de la recta que pasa por $P$ y corta a $r$ y $s$.
c) (1 punto) Determinar la ecuación de la recta perpendicular común a $r$ y $s$.
~ Una recta que corta a otras dos | posiciones rectas planos
> La recta de b) está en el plano de $P$ y $r$ y también en el de $P$ y $s$: es su intersección.
## a)
- $r$: $(1+t,\,-1+t,\,t)$, de dirección $(1,1,1)$; $s$ tiene dirección $(1,1,0)$. Producto vectorial: $(-1,1,0)$.
- De $(1,-1,0)$ a $(1,0,3)$ va $(0,1,3)$, y $(-1,1,0)*(0,1,3)=1\neq0$.
= Se cruzan.
## b)
- Plano de $P$ y $r$: $x-4y+3z-5=0$. Plano de $P$ y $s$: $x-y-2z+5=0$.
- Dirección: $(1,-4,3)\times(1,-1,-2)=(11,5,3)$.
= $(x,y,z)=(-1+11\mu,\,5\mu,\,2+3\mu)$
## c)
- De un punto de $r$ a uno de $s$: $(\lambda-t,\,\lambda+1-t,\,3-t)$, proporcional a $(-1,1,0)$: $t=3$ y $\lambda=\frac52$.
- El punto de $r$ es $(4,2,3)$.
= $(x,y,z)=(4-\mu,\,2+\mu,\,3)$
! Dar en c) una recta con la dirección correcta, pero que pase por $P$.
# 3.14.4
Calcular las siguientes integrales:
a) $\displaystyle\int\frac{x-3}{x^2+9}\,dx$
b) $\displaystyle\int_1^2\frac{3-x^2+x^4}{x^3}\,dx$
~ Partir antes de integrar | tecnicas-integracion definida
> Las dos se resuelven separando la fracción en sumandos.
## a)
- $\frac12\int\frac{2x}{x^2+9}\,dx-\int\frac3{x^2+9}\,dx$: un logaritmo y un arco tangente.
= $\frac12\ln(x^2+9)-\arctan\frac x3+C$
## b)
- $\int_1^2\left(3x^{-3}-\frac1x+x\right)dx=\left[-\frac3{2x^2}-\ln x+\frac{x^2}2\right]_1^2$.
- $\left(-\frac38-\ln2+2\right)-\left(-\frac32+\frac12\right)$.
= $\frac{21}8-\ln2\approx1.9319$
! Integrar $x^{-3}$ como $\frac{x^{-4}}{-4}$: el exponente sube, no baja.
# 1.14.5
Dadas las matrices
$$A=\M{1 \lambda 0;1 1 2;0 -1 -1}\quad B=\M{0 1 1;1 0 -1;2 1 0}$$
Se pide:
a) (1 punto) Hallar el valor de $\lambda$ para el cual la ecuación matricial $XA=B$ tiene solución única.
b) (1 punto) Calcular la matriz $X$ para $\lambda=4$.
c) (1 punto) Calcular el determinante de la matriz $A^2B$ en función de $\lambda$.
~ La inversa, por la derecha | ecmatriciales determinantes inversa
> En $XA=B$ la inversa se pone a la derecha: $X=BA^{-1}$.
## a)
- Hace falta que $A$ tenga inversa: $|A|=1+\lambda\neq0$.
= Para todo $\lambda\neq-1$.
## b)
- $|A|=5$ y $A^{-1}=\frac15\M{1 4 8;1 -1 -2;-1 1 -3}$. Se multiplica $B*A^{-1}$.
= $X=\frac15\M{0 0 -5;2 3 11;3 7 14}$
## c)
- $|B|=-1$ y $|A^2B|=|A|^2|B|$.
= $-(1+\lambda)^2$
! Calcular $A^{-1}B$, que no es la solución de esta ecuación.
# 2.14.5
a) (1 punto) Hallar los puntos de corte de la recta de dirección $(2,1,1)$ y que pasa por el punto $P(4,6,2)$ con la superficie esférica de centro $C(1,2,-1)$ y radio $\sqrt{26}$.
b) (1 punto) Hallar la distancia del punto $Q(-2,1,0)$ a la recta
$$r\equiv\frac{x-1}2=y+2=\frac{z-3}2$$
~ Recta y esfera | distancias rectas
> Los puntos buscados son los de la recta que están a $\sqrt{26}$ del centro: sale una ecuación de segundo grado.
## a)
- $(3+2t)^2+(4+t)^2+(3+t)^2=26$: $3t^2+13t+4=0$, $t=-\frac13$ o $t=-4$.
= $\left(\frac{10}3,\frac{17}3,\frac53\right)$ y $(-4,2,-2)$
## b)
- De $Q$ a $(1,-2,3)$ va $(3,-3,3)$. $(3,-3,3)\times(2,1,2)=(-9,0,9)$ y $\frac{9\sqrt2}3$.
= $3\sqrt2\approx4.24$ u
! Olvidar dividir entre el módulo de la dirección, que vale 3.
# 2.14.6
Dados el punto $P(1,0,-1)$, el plano $\pi\equiv2x-y+z-1=0$ y la recta
$$r\equiv\begin{cases}-2x+y-1=0\\3x-z-3=0\end{cases}$$
se pide:
a) (1,5 puntos) Determinar la ecuación del plano que pasa por $P$, es paralelo a $r$ y perpendicular al plano $\pi$.
b) (0,5 puntos) Hallar el ángulo entre $r$ y $\pi$.
~ Un plano con tres condiciones | planos angulos
> El normal buscado es perpendicular a la dirección de $r$ y al normal de $\pi$: un producto vectorial.
## a)
- $r$: $y=2x+1$, $z=3x-3$, de dirección $(1,2,3)$. $(1,2,3)\times(2,-1,1)=(5,5,-5)$, o $(1,1,-1)$.
= $x+y-z-2=0$
## b)
- $\sin\alpha=\frac{|2-2+3|}{\sqrt{14}*\sqrt6}=\frac3{\sqrt{84}}\approx0.3273$.
= $\approx19.1$°
! Calcular el arco coseno: daría el ángulo con el normal.
# 3.14.5
Dada la función $f(x)=2\cos^2x$, se pide:
a) (1 punto) Calcular los extremos absolutos de $f(x)$ en $\left[-\frac\pi2,\frac\pi2\right]$
b) (1 punto) Calcular los puntos de inflexión de $f(x)$ en $\left[-\frac\pi2,\frac\pi2\right]$
c) (1 punto) Calcular $\displaystyle\int_0^{\pi/2}f(x)\,dx$
~ El coseno al cuadrado | monotonia curvatura definida
> $2\cos^2x=1+\cos2x$: con esa forma se deriva y se integra sin trabajo.
## a)
- $f'(x)=-2\sin2x=0$ en $-\frac\pi2$, 0 y $\frac\pi2$. $f(0)=2$ y $f\left(\pm\frac\pi2\right)=0$.
= Máximo absoluto 2, en $x=0$; mínimo absoluto 0, en $x=-\frac\pi2$ y $x=\frac\pi2$.
## b)
- $f''(x)=-4\cos2x=0$: $2x=\pm\frac\pi2$, y ahí cambia de signo.
= $\left(-\frac\pi4,1\right)$ y $\left(\frac\pi4,1\right)$
## c)
- $\int_0^{\pi/2}(1+\cos2x)\,dx=\left[x+\frac{\sin2x}2\right]_0^{\pi/2}$.
= $\frac\pi2\approx1.5708$
! Integrar $\cos^2x$ como $\frac{\cos^3x}3$.
%f 0 | 2*cos(x)^2 ; -pi/2 ; pi/2 | | -2 2 -.6 2.6
%f 2 | 2*cos(x)^2 | | -2 2 -.6 2.6
%area 2 0 pi/2 pi/2
# 1.14.6
Dado el sistema de ecuaciones lineales
$$\begin{cases}\lambda x+2y-3z=2\lambda\\x+y+z=1\\2x-3y+2z=2\end{cases}$$
se pide:
a) (1,5 puntos) Discutirlo según los valores de $\lambda$.
b) (1,5 puntos) Para los valores de $\lambda$ tales que el sistema tiene solución única, obtener esta solución en función de $\lambda$.
~ Resolver con el parámetro dentro | discusion sistemas
> La tercera menos el doble de la segunda da $y=0$ para cualquier $\lambda$.
## a)
- $|A|=\D{\lambda 2 -3;1 1 1;2 -3 2}=5\lambda+15$.
- Si $\lambda=-3$: con $y=0$, la primera pide $x+z=2$ y la segunda, $x+z=1$.
= Determinado si $\lambda\neq-3$; incompatible si $\lambda=-3$.
## b)
- $y=0$ y $z=1-x$. En la primera: $\lambda x-3+3x=2\lambda$.
= $x=\frac{2\lambda+3}{\lambda+3}$, $y=0$, $z=\frac{-\lambda}{\lambda+3}$
! Resolver para un número concreto de $\lambda$: piden la solución general.
# 2.14.7
Dada la familia de rectas $r_a:\begin{cases}z=0\\x-ay-3=0\end{cases}$ (variando $a$ en $\mathbb{R}$ se obtiene toda la familia), se pide:
a) (0,75 puntos) Probar que todas las rectas de la familia se cortan en un mismo punto y calcular dicho punto.
b) (1,5 puntos) Dado el punto $P(0,0,1)$, calcular la ecuación del plano $\pi_a$ que pasa por $P$ y contiene a la recta $r_a$. Probar que la recta que pasa por $P$ y por el punto $Q(3,0,0)$ está contenida en el plano $\pi_a$ para todos los valores de $a$.
c) (0,75 puntos) Determinar para qué valores de $a$ la distancia del punto $O(0,0,0)$ al plano de ecuación $x-ay+3z=3$ es $1/2$.
~ Una familia de rectas | rectas planos distancias
> Si un punto está en todas las rectas, no puede depender de $a$: en él, $y$ tiene que ser 0.
## a)
- Con $y=0$ la ecuación queda $x=3$ para cualquier $a$. Dos rectas distintas de la familia no comparten más puntos.
= Todas pasan por $(3,0,0)$.
## b)
- Los planos que contienen a $r_a$ son $x-ay-3+kz=0$. Con $P$: $-3+k=0$.
- $Q$ cumple la ecuación: $3-0+0-3=0$. Con $P$ y $Q$ en el plano, toda la recta está en él.
= $\pi_a\equiv x-ay+3z-3=0$, que contiene a la recta $PQ$ para todo $a$.
## c)
- $\frac3{\sqrt{1+a^2+9}}=\frac12$: $a^2+10=36$.
= $a=\sqrt{26}$ y $a=-\sqrt{26}$
! Comprobar solo uno de los dos puntos en b): hacen falta los dos.
# 3.14.6
Dada la función $f(x)=e^{-x}-x$, se pide:
a) (1 punto) Determinar el polinomio de segundo grado, $P(x)=ax^2+bx+c$, que verifica simultáneamente las tres condiciones siguientes: $P(0)=f(0)$, $P'(0)=f'(0)$, $P''(0)=f''(0)$.
b) (1 punto) Usar los teoremas de Bolzano y Rolle para demostrar que la ecuación $f(x)=0$ tiene una única solución real.
~ Bolzano dice que hay una; Rolle, que no hay dos | teoremas derivadas
> Bolzano asegura que existe al menos una solución, y Rolle impide que haya más.
## a)
- $f(0)=1$, $f'(0)=-1-1=-2$ y $f''(0)=1$. $c=1$, $b=-2$ y $2a=1$.
= $P(x)=\frac12x^2-2x+1$
## b)
- $f$ es continua, $f(0)=1>0$ y $f(1)=\frac1e-1<0$: por Bolzano hay una solución entre 0 y 1.
- Si hubiera dos, por Rolle $f'$ se anularía entre ellas. Pero $f'(x)=-e^{-x}-1<0$ siempre.
= La ecuación tiene una única solución real, y está entre 0 y 1.
! Usar solo Bolzano: dice que hay solución, pero no cuántas.
%f 1 | exp(-x)-x | | -2 3 -3 6
# 3.14.7
Dada la función $f(x)=\begin{cases}a&\text{si }x<0\\1+xe^{-x}&\text{si }x>=0\end{cases}$, se pide:
a) (1 punto) Determinar el valor de $a$ para que $f$ sea continua en $x=0$ y estudiar, en ese caso, la derivabilidad de $f$ en $x=0$.
b) (1 punto) Calcular, en función de $a$, la integral $\displaystyle\int_{-1}^1f(x)\,dx$.
~ Un tramo constante y una integral por partes | continuidad derivabilidad tecnicas-integracion
> A la izquierda la función es constante: su derivada es 0 y su integral, un rectángulo.
## a)
- $f(0)=1$: $a=1$.
- Por la izquierda la derivada es 0; por la derecha, $(1-x)e^{-x}=1$.
= $a=1$, y no es derivable en $x=0$.
## b)
- $\int_{-1}^0a\,dx=a$.
- $\int_0^1(1+xe^{-x})\,dx=\left[x-(x+1)e^{-x}\right]_0^1=1-\frac2e+1$.
= $a+2-\frac2e$
! Sustituir $a=1$ en b): piden el resultado en función de $a$.
%f 0 | 1 ; -9 ; 0 & 1+x*exp(-x) ; 0 ; 30 | | -3 5 -.4 1.8
# 1.14.7
Sean $A$ y $B$ matrices $2\times2$ con determinantes: $\det A=5$, $\det B=3$. Se pide:
a) (0,5 puntos) Hallar $\det\left[B^{-1}A^2B^2\right]$
b) (0,5 puntos) Hallar $\det\left[A+\M{2 0;0 1}A\right]$.
c) (1 punto) Si $c_1$ y $c_2$ son las columnas de la matriz $A$ (es decir, $A=(c_1\ c_2)$), hallar la solución del sistema:
$$A\M{x;y}=(c_2)$$
~ Determinantes sin conocer las matrices | determinantes sistemas
> El determinante de un producto se reparte; el de una suma, no: en b) hay que sacar factor común antes.
## a)
- $\frac13*5^2*3^2$.
= $75$
## b)
- $\left(I+\M{2 0;0 1}\right)A=\M{3 0;0 2}A$, de determinante $6*5$.
= $30$
## c)
- $A\M{x;y}=xc_1+yc_2$, que es $c_2$ con $x=0$, $y=1$. Como $|A|\neq0$, no hay otra.
= $x=0$, $y=1$
! Sumar determinantes: $5+2*5=15$ no es el resultado de b).
# 1.14.8
Dada la matriz $A=\M{-3 \lambda+1 0;3 0 4;\lambda 0 1}$ se pide:
a) (1 punto) Determinar $\lambda$ para que $A$ sea invertible.
b) (1 punto) Calcular $A^{-1}$ en el caso $\lambda=1$.
~ Una columna casi vacía | inversa determinantes
> La segunda columna tiene dos ceros: desarrollando por ella el determinante es un solo producto.
## a)
- $|A|=-(\lambda+1)\D{3 4;\lambda 1}=-(\lambda+1)(3-4\lambda)$.
= $\lambda\neq-1$ y $\lambda\neq\frac34$
## b)
- $|A|=2$. La traspuesta de los adjuntos, entre 2.
= $A^{-1}=\M{0 -1 4;1/2 -3/2 6;0 1 -3}$
! Olvidar el signo menos del adjunto de esa posición.
# 2.14.8
Dadas las rectas: $r\equiv\begin{cases}4x+y+5z=0\\5y-3z=0\end{cases}$ y $s\equiv\begin{cases}y-z-3=0\\x-y-z+1=0\end{cases}$, se pide:
a) (1 punto) Estudiar la posición relativa entre ellas.
b) (1 punto) Hallar la mínima distancia entre $r$ y $s$.
c) (1 punto) Hallar el punto simétrico del origen respecto de la recta $s$.
~ Rectas que se cruzan y un simétrico | posiciones distancias proyecciones
> $r$ pasa por el origen: el vector entre las dos rectas es el propio punto de $s$.
## a)
- $r$: dirección $(-7,3,5)$. $s$: punto $(2,3,0)$ y dirección $(2,1,1)$. Producto vectorial: $(-2,17,-13)$.
- $(-2,17,-13)*(2,3,0)=47\neq0$.
= Se cruzan.
## b)
- $\frac{47}{\sqrt{4+289+169}}$.
= $\frac{47}{\sqrt{462}}\approx2.19$ u
## c)
- Punto de $s$: $(2+2t,\,3+t,\,t)$. Perpendicular a $s$: $7+6t=0$, $t=-\frac76$: $M\left(-\frac13,\frac{11}6,-\frac76\right)$.
- El simétrico es $2M$.
= $\left(-\frac23,\frac{11}3,-\frac73\right)$
! Dar $M$, que es la proyección.
# 3.14.8
Dada la función
$$f(x)=\begin{cases}\dfrac{\sin x}x&\text{si }x<0\\\dfrac{\ln(x+1)}{x+1}&\text{si }x>=0\end{cases}$$
donde $\ln$ significa logaritmo neperiano, se pide:
a) (1 punto) Estudiar la continuidad de $f(x)$ en $x=0$.
b) (1 punto) Calcular $\displaystyle\lim_{x->-\infty}f(x)$, $\displaystyle\lim_{x->\infty}f(x)$
c) (1 punto) Estudiar la derivabilidad de $f$ y calcular $f'$, donde sea posible.
~ Seno entre x y logaritmo | continuidad limites derivabilidad
> El seno siempre está entre $-1$ y 1: dividido entre algo enorme, se va a 0.
## a)
- Por la izquierda, $\frac{\sin x}x->1$. $f(0)=\frac{\ln1}1=0$.
= No es continua en $x=0$: hay un salto.
## b)
- Hacia $-\infty$, un numerador acotado entre algo que crece sin fin. Hacia $+\infty$, L'Hôpital: $\frac{1/(x+1)}1->0$.
= Los dos valen 0.
## c)
- En 0 no es continua, así que no es derivable. En el resto se derivan los cocientes.
= $f'(x)=\frac{x\cos x-\sin x}{x^2}$ si $x<0$ y $f'(x)=\frac{1-\ln(x+1)}{(x+1)^2}$ si $x>0$; en $x=0$ no es derivable.
! Decir que $\frac{\sin x}x$ no tiene límite en $-\infty$ porque el seno oscila.
%f 0 | sin(x)/x ; -60 ; -0.002 & ln(x+1)/(x+1) ; 0 ; 60 | | -14 12 -.5 1.3
`);
