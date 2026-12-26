PAU('mat', String.raw`
# 1.5.6
Dadas las matrices
$$A=\M{1 2 0;0 1 2;0 2 3},\quad B=\M{1 1 2;1 1 -1;0 1 3}$$
a) (1 punto) Determinar la matriz inversa de $B$.
b) (1 punto) Determinar una matriz $X$ tal que $A=B*X$.
~ Despejar por la izquierda | inversa ecmatriciales
> $B$ está a la izquierda de $X$: su inversa también tiene que entrar por la izquierda.
## a)
- $|B|=3$. La traspuesta de los adjuntos, entre 3.
= $B^{-1}=\frac13\M{4 -1 -3;-3 3 3;1 -1 0}$
## b)
- $X=B^{-1}A$.
= $X=\frac13\M{4 1 -11;-3 3 15;1 1 -2}$
! Calcular $AB^{-1}$, que da otra matriz.
# 1.5.7
a) (1 punto) Si $A$ es una matriz tal que $A^2=\M{0 0;0 0}$, ¿cuál es el valor del determinante de $A$?
b) (1 punto) Calcular un número $k$ tal que:
$$\left[\M{3 -4;1 -1}-k*\M{1 0;0 1}\right]^2=\M{0 0;0 0}$$
~ Un cuadrado que se anula | determinantes matrices
> El determinante de un producto es el producto de los determinantes: a) sirve para resolver b).
## a)
- $|A^2|=|A|^2=0$.
= $|A|=0$
## b)
- La matriz es $\M{3-k -4;1 -1-k}$, y su determinante tiene que ser 0: $(3-k)(-1-k)+4=(k-1)^2=0$, $k=1$.
- Se comprueba: $\M{2 -4;1 -2}^2=\M{0 0;0 0}$.
= $k=1$
! No comprobarlo: que el determinante sea 0 no basta para que el cuadrado lo sea.
# 2.5.6
Sea el plano $\pi:x+2y+3z=6$.
a) (1 punto) Hallar el punto simétrico del $(0,0,0)$ respecto de $\pi$.
b) (1 punto) Hallar el plano perpendicular a $\pi$ que contiene a $OZ$.
c) (1 punto) Hallar el volumen del tetraedro cuyos vértices son el origen y los puntos de intersección de $\pi$ con los ejes de coordenadas.
~ Un plano y tres preguntas | proyecciones planos areas-volumenes
> El vector normal $(1,2,3)$ da la dirección para buscar el simétrico y también sirve en b).
## a)
- $(\lambda,2\lambda,3\lambda)$ en $\pi$: $14\lambda=6$, $\lambda=\frac37$. El simétrico está al doble.
= $\left(\frac67,\frac{12}7,\frac{18}7\right)$
## b)
- Contiene a $(1,2,3)$ y a $(0,0,1)$: normal $(2,-1,0)$, y pasa por el origen.
= $2x-y=0$
## c)
- Cortes: $(6,0,0)$, $(0,3,0)$ y $(0,0,2)$. $V=\frac{6*3*2}6$.
= 6 u³
! Dar el pie de la perpendicular como simétrico.
# 3.5.7
Sabiendo que una función $f(x)$ tiene como derivada
$$f'(x)=(x-4)^2(x^2-8x+7)$$
a) (1 punto) Hallar los intervalos de crecimiento y de decrecimiento de $f$.
b) (1 punto) Hallar los máximos y mínimos relativos de $f$.
c) (1 punto) ¿Es el punto $x=4$ un punto de inflexión de $f$? Justificar razonadamente la respuesta.
~ Todo desde la derivada | monotonia curvatura
> $(x-4)^2$ nunca es negativo: el signo de $f'$ lo pone $x^2-8x+7=(x-1)(x-7)$.
## a)
- $f'$ se anula en 1, 4 y 7. Es positiva fuera de $[1,7]$, y negativa entre 1 y 7 salvo en 4.
= Crece en $(-\infty,1)$ y $(7,+\infty)$; decrece en $(1,7)$.
## b)
- En 1 pasa de crecer a decrecer; en 7, al revés; en 4 no cambia.
= Máximo relativo en $x=1$ y mínimo relativo en $x=7$.
## c)
- $f''(x)=2(x-4)(2x^2-16x+23)$. En 4, el paréntesis vale $-9$: $f''$ es positiva antes de 4 y negativa después.
= Sí: $f''(4)=0$ y la curvatura cambia de signo.
! Decir que en $x=4$ hay un extremo porque $f'(4)=0$.
# 1.5.8
a) (2 puntos) Discutir según los valores del parámetro real $\lambda$ el sistema
$$\begin{cases}\lambda x+3y+z=\lambda\\x+\lambda y+\lambda z=1\\x+y-z=1\end{cases}$$
b) (1 punto) Resolver el sistema anterior en el caso $\lambda=2$
~ La solución que está a la vista | discusion sistemas
> Los términos independientes son iguales que la columna de la $x$: $(1,0,0)$ siempre es solución.
## a)
- $|A|=-2\lambda^2+2\lambda+4=-2(\lambda-2)(\lambda+1)$.
- Nunca es incompatible, porque $(1,0,0)$ cumple las tres ecuaciones.
= Determinado si $\lambda\neq2$ y $\lambda\neq-1$; indeterminado si $\lambda=2$ o $\lambda=-1$.
## b)
- Segunda menos tercera: $y+3z=0$. De la tercera, $x=1-y+z$.
= $x=1+4\mu$, $y=-3\mu$, $z=\mu$
! Calcular el rango de la ampliada sin ver que dos columnas son iguales.
# 2.5.7
a) (1,5 puntos) Hallar el conjunto formado por los puntos del plano $z=0$ que distan 3 unidades del plano de ecuación $2x-y+2z=4$.
b) (0,5 puntos) Describir dicho conjunto.
~ Dos rectas en el suelo | distancias planos
> La distancia lleva valor absoluto: salen dos ecuaciones, una por cada lado del plano.
## a)
- $\frac{|2x-y-4|}{\sqrt{4+1+4}}=3$: $2x-y-4=\pm9$.
= $\begin{cases}2x-y=13\\z=0\end{cases}$ y $\begin{cases}2x-y=-5\\z=0\end{cases}$
## b)
- Las dos tienen vector $(1,2,0)$ y no comparten puntos.
= Dos rectas paralelas contenidas en el plano $z=0$.
! Quedarse con una sola recta.
# 2.5.8
El plano $\pi:2x-2y+z=-2$ determina un tetraedro con los tres planos coordenados. Se pide:
a) (0,5 puntos) Calcular la longitud de la altura del tetraedro que parte del origen.
b) (0,5 puntos) Determinar las ecuaciones paramétricas de la recta que contiene a dicha altura.
c) (1 punto) Calcular el área de la cara del tetraedro que está contenida en el plano $\pi$.
~ El área a partir del volumen | areas-volumenes distancias
> El volumen se calcula de dos formas: con los cortes en los ejes y con base por altura entre 3.
## a)
- Distancia del origen a $\pi$: $\frac{|2|}{\sqrt{4+4+1}}$.
= $\frac23$ u
## b)
- Pasa por el origen con la dirección del vector normal.
= $x=2\lambda$, $y=-2\lambda$, $z=\lambda$
## c)
- Cortes: $(-1,0,0)$, $(0,1,0)$ y $(0,0,-2)$. $V=\frac{1*1*2}6=\frac13$.
- $\frac13*S*\frac23=\frac13$.
= $S=\frac32$ u²
! Poner longitudes negativas al calcular el volumen.
# 3.5.8
Sea la función $f(x)=\dfrac{2x+1}{(x^2+x+1)^2}$
a) (1 punto) Hallar sus máximos y mínimos relativos y sus asíntotas.
b) (1 punto) Dibujar la gráfica de la función, utilizando la información obtenida en el apartado anterior, teniendo en cuenta, además, que $f$ tiene exactamente tres puntos de inflexión cuyas abscisas son $x_1=\dfrac{-1-\sqrt3}2$, $x_2=-\dfrac12$, $x_3=\dfrac{-1+\sqrt3}2$, respectivamente.
c) (1 punto) Calcular el área del recinto limitado por la gráfica de la función $f$, el eje $OX$, la recta $x=0$, y la recta $x=2$.
~ El numerador es una derivada | monotonia representacion areas
> $2x+1$ es la derivada de $x^2+x+1$, que nunca se anula: ni asíntotas verticales ni integral difícil.
## a)
- $f'(x)=\frac{-6x(x+1)}{(x^2+x+1)^3}$: negativa antes de $-1$, positiva de $-1$ a 0 y negativa después.
- En el infinito gana el denominador.
= Mínimo relativo en $(-1,-1)$, máximo relativo en $(0,1)$ y asíntota horizontal $y=0$.
## b)
- Corta al eje en $x=-\frac12$. En $x_1$ y $x_3$, $x^2+x+1=\frac32$ y $f=\pm\frac{4\sqrt3}9\approx\pm0.77$.
= Un valle y un pico simétricos respecto a $\left(-\frac12,0\right)$, pegados al eje por los dos extremos.
## c)
- $\int_0^2\frac{2x+1}{(x^2+x+1)^2}\,dx=\left[-\frac1{x^2+x+1}\right]_0^2=1-\frac17$.
= $\frac67\approx0.8571$ u²
! Buscar raíces a $x^2+x+1$: no tiene.
%f 1 | (2*x+1)/(x^2+x+1)^2 | | -5 4 -1.5 1.5
%f 2 | (2*x+1)/(x^2+x+1)^2 | | -5 4 -1.5 1.5
%area 2 0 2 6/7
# 1.5.1
Discutir según los valores del parámetro $\lambda$, y resolver en los casos que sea posible el sistema:
$$\begin{cases}6x+4y+2\lambda z=2\\\lambda x+y-z=2\\5x+3y+3z=2\lambda\end{cases}$$
~ Resolver con la letra puesta | discusion sistemas
> Fuera de los dos valores especiales hay una sola solución, y depende de $\lambda$: se saca por Cramer.
- $|A|=6\lambda^2-22\lambda+16=2(\lambda-1)(3\lambda-8)$.
- $\lambda=1$: primera menos segunda da $5x+3y+3z=0$, y la tercera dice 2.
- $\lambda=\frac83$: el lado izquierdo de la tercera es $\frac9{14}$ de la primera más $\frac37$ de la segunda, que daría $\frac{15}7$ y no $\frac{16}3$.
- Por Cramer, los numeradores son $-4\lambda^2+4\lambda-12$, $4\lambda^3-14\lambda+26$ y $-8\lambda^2+18\lambda-6$. Todo se simplifica entre 2.
= Incompatible si $\lambda=1$ o $\lambda=\frac83$. En los demás casos, determinado: $x=\frac{-2\lambda^2+2\lambda-6}{3\lambda^2-11\lambda+8}$, $y=\frac{2\lambda^3-7\lambda+13}{3\lambda^2-11\lambda+8}$, $z=\frac{-4\lambda^2+9\lambda-3}{3\lambda^2-11\lambda+8}$
! Discutir y olvidar la segunda parte: resolver.
# 2.5.1
Dado el plano:
$$\pi:x+y+az+1=0$$
y las rectas
$$r:\begin{cases}x=1\\y=t\\z=t\end{cases}\qquad r':\begin{cases}x=2\\y=2t\\z=t\end{cases}\qquad r'':\begin{cases}x=3\\y=3t\\z=t\end{cases}$$
Se pide:
a) (1,5 puntos) Calcular el valor de $a$ para que los puntos de corte del plano $\pi$ con las rectas $r$, $r'$ y $r''$ estén alineados.
b) (0,75 puntos) Calcula las ecuaciones de la recta que pasa por esos tres puntos.
c) (0,75 puntos) Calcula la distancia de dicha recta al origen.
~ Tres puntos en fila | posiciones rectas distancias
> Las $x$ de los puntos son 1, 2 y 3: están alineados si el segundo es el punto medio de los otros dos.
## a)
- $z$ de los cortes: $-\frac2{a+1}$, $-\frac3{a+2}$ y $-\frac4{a+3}$. La $y$ es $z$, $2z$ y $3z$.
- Punto medio en $z$: $\frac6{a+2}=\frac2{a+1}+\frac4{a+3}$, que da $a=1$. En $y$: $-1-3=2*(-2)$, también se cumple.
= $a=1$
## b)
- Los puntos son $(1,-1,-1)$, $(2,-2,-1)$ y $(3,-3,-1)$.
= $x=1+\lambda$, $y=-1-\lambda$, $z=-1$
## c)
- Con vector $(1,-1,0)$: $(1,-1,-1)\times(1,-1,0)=(-1,-1,0)$. $d=\frac{\sqrt2}{\sqrt2}$.
= 1 u
! Comprobar solo una coordenada en a).
# 3.5.1
a) (1 punto) Calcular el límite de la sucesión cuyo término general es $\left(\dfrac{3n-1}{3n}\right)^{2n}$.
b) (1 punto) Sean las funciones $F(x)=\displaystyle\int_1^x\sqrt{5+e^{t^4}}\,dt$, $g(x)=x^2$. Calcular $(F(g(x)))'$.
~ El número e y una integral sin calcular | limites derivadas definida
> a) es 1 elevado a infinito. En b) la integral no se puede hacer, ni hace falta: se deriva.
## a)
- La base es $1-\frac1{3n}$. El límite es $e^L$, con $L=\lim\left(-\frac1{3n}\right)*2n=-\frac23$.
= $e^{-2/3}\approx0.5134$
## b)
- Teorema fundamental: $F'(x)=\sqrt{5+e^{x^4}}$. Regla de la cadena: $F'(x^2)*2x$.
= $2x\sqrt{5+e^{x^8}}$
! Olvidar el $2x$, o dejar $x^4$ en el exponente.
# 3.5.2
Dada la función
$$f(x)=\begin{cases}\dfrac{e^x-1}{x^2-x}&\text{si }x\neq0\\[1.5ex]a&\text{si }x=0\end{cases}$$
a) (1 punto) Determinar su dominio, y calcular los límites laterales cuando $x->1$.
b) (1 punto) Estudiar su continuidad, y hallar el valor de $a$ para el que $f$ es continua en $x=0$.
~ Un hueco que se rellena y otro que no | continuidad limites
> El denominador se anula en 0 y en 1, pero en 0 el numerador también: solo ahí hay arreglo.
## a)
- $x^2-x=x(x-1)$. En 0 la función vale $a$; en 1 no existe.
- Cerca de 1 el numerador es casi $e-1>0$, y el denominador cambia de signo.
= Dominio $\mathbb R-\{1\}$; $\lim_{x->1^-}f(x)=-\infty$ y $\lim_{x->1^+}f(x)=+\infty$.
## b)
- $\lim_{x->0}\frac{e^x-1}{x^2-x}$ es $\frac00$. Por L'Hôpital, $\frac{e^x}{2x-1}->-1$.
= $a=-1$. Con ese valor es continua en todo su dominio; si $a\neq-1$, no lo es en $x=0$.
! Dejar 0 fuera del dominio: la función está definida ahí.
%f 0 | (exp(x)-1)/(x^2-x) ; -9 ; -0.01 & (exp(x)-1)/(x^2-x) ; 0.01 ; 9 | | -5 5 -12 14
# 1.5.2
Se considera el siguiente sistema lineal de ecuaciones, dependiente del parámetro real $a$:
$$\begin{cases}x+3y-az=4\\x+ay+z=2\\x+4y-5z=6\end{cases}$$
Se pide:
a) (2 puntos) Discutir el sistema según los diferentes valores del parámetro $a$.
b) (1 punto) Resolver el sistema en el caso de que tenga infinitas soluciones.
~ Restar la primera a las otras | discusion sistemas
> Las tres $x$ tienen coeficiente 1: restar ecuaciones las quita al momento.
## a)
- $|A|=a^2-9a+14=(a-2)(a-7)$.
- $a=2$: primera menos segunda, $y-3z=2$; tercera menos primera, $y-3z=2$.
- $a=7$: segunda menos primera, $y+2z=-\frac12$; tercera menos primera, $y+2z=2$.
= Determinado si $a\neq2$ y $a\neq7$; indeterminado si $a=2$; incompatible si $a=7$.
## b)
- $a=2$: $y=2+3z$ y $x=4-3y+2z$.
= $x=-2-7\lambda$, $y=2+3\lambda$, $z=\lambda$
! Dar por indeterminados los dos valores.
# 2.5.2
Se consideran las rectas
$$r:\begin{cases}x-y=2\\2x-z+1=0\end{cases}\qquad s:\begin{cases}2x-z+2=0\\2y-mz=6\end{cases}$$
a) Hallar el valor de $m$ para que $r$ y $s$ sean paralelas.
b) Para el valor de $m$ obtenido en el apartado anterior, determinar la ecuación del plano que contiene las rectas $r$ y $s$.
~ El plano de dos paralelas | posiciones rectas planos
> Dos paralelas tienen el mismo vector: el segundo vector del plano une un punto de cada una.
## a)
- $r$: $(t,\,t-2,\,2t+1)$, vector $(1,1,2)$. $s$: $(t,\,3+m(t+1),\,2t+2)$, vector $(1,m,2)$.
= $m=1$
## b)
- $(0,-2,1)$ está en $r$ y $(0,4,2)$ en $s$: los une $(0,6,1)$. $(1,1,2)\times(0,6,1)=(-11,-1,6)$.
= $11x+y-6z+8=0$
! Multiplicar los dos vectores directores: son el mismo y sale 0.
# 2.5.3
Calcular las ecuaciones paramétricas de la recta que pasa por el punto $P(3,-1,0)$ y corta perpendicularmente a la recta
$$r:\begin{cases}x=3+2\lambda\\y=4+\lambda\\z=5+3\lambda\end{cases}$$
~ Cortar en ángulo recto | rectas proyecciones
> Se busca el punto $Q$ de $r$ que hace que $\overrightarrow{PQ}$ sea perpendicular a $r$.
- $\overrightarrow{PQ}=(2\lambda,\,5+\lambda,\,5+3\lambda)$. Por $(2,1,3)$: $14\lambda+20=0$, $\lambda=-\frac{10}7$.
- $\overrightarrow{PQ}=\left(-\frac{20}7,\frac{25}7,\frac57\right)$, proporcional a $(-4,5,1)$.
= $x=3-4\mu$, $y=-1+5\mu$, $z=\mu$
! Tomar un vector perpendicular cualquiera: la recta quizá no corte a $r$.
# 3.5.3
Se considera la función:
$$f(x)=\frac1{1+(\sin x)^2}$$
Se pide:
a) (1 punto) Calcular sus puntos críticos en el intervalo abierto $(-\pi,\pi)$.
b) (1 punto) Calcular los extremos relativos y/o absolutos de la función $f(x)$ en el intervalo cerrado $[-\pi,\pi]$.
c) (1 punto) Hallar la ecuación de la recta tangente a la gráfica de la función $f(x)$ en el punto $(\pi/4,f(\pi/4))$.
~ Olas entre un medio y uno | derivadas monotonia
> $(\sin x)^2$ va de 0 a 1: sin derivar ya se sabe que $f$ va de $\frac12$ a 1.
## a)
- $f'(x)=\frac{-2\sin x\cos x}{(1+(\sin x)^2)^2}=0$ si $\sin x=0$ o $\cos x=0$.
= $x=-\frac\pi2$, $x=0$ y $x=\frac\pi2$
## b)
- $f\left(\pm\frac\pi2\right)=\frac12$, $f(0)=1$ y, en los bordes, $f(\pm\pi)=1$.
= Mínimos relativos y absolutos en $\left(\pm\frac\pi2,\frac12\right)$; máximo relativo y absoluto en $(0,1)$; en $(\pm\pi,1)$ también se alcanza el máximo absoluto.
## c)
- $f\left(\frac\pi4\right)=\frac1{3/2}=\frac23$ y $f'\left(\frac\pi4\right)=\frac{-1}{9/4}=-\frac49$.
= $y-\frac23=-\frac49\left(x-\frac\pi4\right)$
! Olvidar los extremos del intervalo cerrado.
%f 1 | 1/(1+sin(x)^2) | | -3.1416 3.1416 -.3 1.4
%f 2 | 1/(1+sin(x)^2) | 1.0157325-4*x/9 | -3.1416 3.1416 -.3 1.6
# 1.5.3
Se considera el sistema de ecuaciones
$$\begin{cases}(1-a)x-2y+4z=0\\x-(1+a)y+z=0\\-x+ay-z=0\end{cases}$$
a) (1,5 puntos) Estudiar su compatibilidad según los valores del parámetro $a$.
b) (1,5 puntos) Resolver el sistema anterior cuando sea compatible indeterminado.
~ Una suma que lo aclara | discusion sistemas
> Segunda más tercera: $-y=0$. La $y$ vale siempre 0, sea cual sea $a$.
## a)
- $|A|=-a-3$. Es homogéneo: nunca es incompatible.
= Determinado si $a\neq-3$, con solución $(0,0,0)$; indeterminado si $a=-3$.
## b)
- $a=-3$: $y=0$. La primera, $4x+4z=0$, y la segunda, $x+z=0$, dicen lo mismo.
= $x=\lambda$, $y=0$, $z=-\lambda$
! Buscar un caso incompatible en un sistema homogéneo.
# 2.5.4
Se consideran la recta y los planos siguientes:
$$r:\begin{cases}x=2-3\lambda\\y=1+2\lambda\\z=4-\lambda\end{cases};\quad\pi_1:2-3x+2y-z=0;\quad\pi_2:3+2x+2y-2z=0$$
a) (1 punto) Determinar la posición relativa de la recta con respecto a cada uno de los planos.
b) (1 punto) Determinar la posición relativa de los dos planos.
c) (1 punto) Calcular la distancia de $r$ a $\pi_2$.
~ Perpendicular a uno, paralela al otro | posiciones distancias
> El vector de $r$ es $(-3,2,-1)$, que es justo el vector normal de $\pi_1$.
## a)
- Con $\pi_2$: $(-3,2,-1)*(2,2,-2)=-6+4+2=0$. El punto $(2,1,4)$ da $3+4+2-8=1\neq0$.
= Corta a $\pi_1$ perpendicularmente y es paralela a $\pi_2$.
## b)
- Los normales $(-3,2,-1)$ y $(2,2,-2)$ no son proporcionales y su producto es 0.
= Se cortan en una recta y son perpendiculares.
## c)
- Del punto $(2,1,4)$ a $\pi_2$: $\frac{|1|}{\sqrt{4+4+4}}$.
= $\frac{\sqrt3}6\approx0.2887$ u
! Decir que $r$ está contenida en $\pi_2$ sin probar un punto.
# 3.5.4
Calcular la base y la altura del triángulo isósceles de perímetro 8 y área máxima.
~ El mejor isósceles | optimizacion
> Llamando $2x$ a la base, los lados iguales miden $4-x$ y no aparecen fracciones.
- Altura: $h=\sqrt{(4-x)^2-x^2}=\sqrt{16-8x}$. Área: $S=x\sqrt{16-8x}$, con $0<x<2$.
- $S^2=16x^2-8x^3$, y su derivada $32x-24x^2=0$ da $x=\frac43$, donde pasa de positiva a negativa.
- $h=\sqrt{16-\frac{32}3}=\frac4{\sqrt3}$.
= Base $\frac83\approx2.67$ y altura $\frac{4\sqrt3}3\approx2.31$ (es equilátero)
! Dar $\frac43$ como base: es la mitad.
%f 0 | x*sqrt(16-8*x) ; 0 ; 2 | | -.4 2.6 -.6 3.8
# 3.5.5
Se considera la función
$$f(x)=\frac{(2x-1)^2}{4x^2+1}$$
a) (1 punto) Calcular las asíntotas, el máximo y el mínimo absolutos de la función $f(x)$.
b) (1 punto) Calcular $\displaystyle\int_0^1f(x)\,dx$
~ Partir la fracción en dos | limites monotonia definida
> Desarrollando el cuadrado, $f(x)=1-\frac{4x}{4x^2+1}$: así se deriva y se integra de un vistazo.
## a)
- $4x^2+1$ nunca es 0. En el infinito, $f->1$.
- $f'(x)=\frac{4(4x^2-1)}{(4x^2+1)^2}=0$ en $x=\pm\frac12$. $f\left(\frac12\right)=0$ y $f\left(-\frac12\right)=\frac42$.
= Asíntota $y=1$; máximo absoluto en $\left(-\frac12,2\right)$ y mínimo absoluto en $\left(\frac12,0\right)$.
## b)
- $\left[x-\frac12\ln(4x^2+1)\right]_0^1$.
= $1-\frac{\ln5}2\approx0.1953$
! No comprobar que en el infinito $f$ se queda entre 0 y 2.
%f 0 | (2*x-1)^2/(4*x^2+1) | 1 | -5 5 -.6 2.6
%f 1 | (2*x-1)^2/(4*x^2+1) | | -2 2.6 -.6 2.6
# 1.5.4
Dadas las matrices
$$A=\M{1 0 0;-3 1 -1;5 -1 2};\quad B=\M{1 0 0;0 -1 0;0 0 0}$$
Se pide:
a) (1 punto) Hallar $A^{-1}$.
b) (1 punto) Hallar la matriz $X$, tal que:
$$A*X*A^T=B$$
(donde $A^T$ significa la matriz traspuesta de $A$).
~ Una inversa que sirve dos veces | inversa ecmatriciales
> La inversa de $A^T$ es la traspuesta de $A^{-1}$: basta con una inversa.
## a)
- $|A|=1$. La traspuesta de los adjuntos.
= $A^{-1}=\M{1 0 0;1 2 1;-2 1 1}$
## b)
- $X=A^{-1}B(A^{-1})^T$. $A^{-1}B=\M{1 0 0;1 -2 0;-2 -1 0}$, por $\M{1 1 -2;0 2 1;0 1 1}$.
= $X=\M{1 1 -2;1 -3 -4;-2 -4 3}$
! Poner $A^{-1}$ también a la derecha, sin trasponer.
# 1.5.5
a) (1 punto) Dado el sistema $\begin{cases}x+2y=1\\3x-y=2\end{cases}$, escribir una tercera ecuación de la forma $ax+by=c$ (distinta de las anteriores) de manera que el sistema de tres ecuaciones y dos incógnitas resultante siga siendo compatible.
b) (1 punto) Dado el sistema $\begin{cases}2x+2y-z=1\\x+y+2z=1\end{cases}$, escribir una tercera ecuación de la forma $\alpha x+\beta y+\gamma z=1$ (distinta de las anteriores) de manera que el sistema de tres ecuaciones y tres incógnitas resultante siga siendo compatible indeterminado.
~ Inventar una ecuación que no estorbe | sistemas
> Una ecuación que sale de sumar o restar las otras no quita ninguna solución.
## a)
- Se suman las dos.
= $4x+y=3$ (vale cualquier otra mezcla de las dos)
## b)
- El término independiente tiene que ser 1: el doble de la primera menos la segunda, $2-1=1$.
= $3x+3y-4z=1$ (vale $p$ veces la primera más $q$ veces la segunda, con $p+q=1$)
! Sumar las dos en b): el término independiente sería 2.
# 2.5.5
a) (2 puntos) Determinar la posición relativa de los siguientes planos, para los distintos valores del parámetro $k$:
$$\begin{aligned}\pi_1&:2x+3y+kz=3\\\pi_2&:x+ky-z=-1\\\pi_3&:3x+y-3z=-k\end{aligned}$$
b) (1 punto) En los casos en que los tres planos anteriores se corten a lo largo de una recta común, hallar un vector director de dicha recta.
~ Tres planos con una letra | posiciones discusion productos
> El determinante separa el caso general; en los demás hay que mirar los planos uno a uno.
## a)
- $|A|=-3k^2-5k+2=-(3k-1)(k+2)$.
- $k=\frac13$: $\pi_2$, por 3, es $3x+y-3z=-3$; $\pi_3$ es $3x+y-3z=-\frac13$.
- $k=-2$: $\pi_1$ más $\pi_2$ es $3x+y-3z=2$, que es $\pi_3$.
= Si $k\neq\frac13$ y $k\neq-2$, se cortan en un punto. Si $k=\frac13$, $\pi_2$ y $\pi_3$ son paralelos y $\pi_1$ los corta. Si $k=-2$, los tres comparten una recta.
## b)
- $k=-2$: $(2,3,-2)\times(1,-2,-1)=(-7,0,-7)$.
= $(1,0,1)$, o cualquier múltiplo
! Contestar solo con el tipo de sistema.
# 3.5.6
Dada la función $f(x)=1-x^2$, se pide:
a) (1 punto) Halla la ecuación de la recta tangente a la gráfica de $f$ en el punto $P(a,f(a))$, donde $0<a<1$.
b) (1 punto) Hallar los puntos $A$ y $B$ en los que la recta hallada en el apartado anterior corta a los ejes vertical y horizontal respectivamente.
c) (1 punto) Determinar el valor de $a\in(0,1)$ para el cual la distancia entre el punto $A$ y el punto $P(a,f(a))$ es el doble de la distancia entre el punto $B$ y el punto $P(a,f(a))$.
~ Distancias sin raíces | derivadas
> $A$, $P$ y $B$ están en la misma recta: la proporción de distancias es la misma que la de sus $x$.
## a)
- $f'(a)=-2a$: $y-(1-a^2)=-2a(x-a)$.
= $y=-2ax+a^2+1$
## b)
- Con $x=0$ y con $y=0$.
= $A(0,\,a^2+1)$ y $B\left(\frac{a^2+1}{2a},\,0\right)$
## c)
- En horizontal, de $A$ a $P$ hay $a$, y de $P$ a $B$, $\frac{a^2+1}{2a}-a=\frac{1-a^2}{2a}$.
- $a=2*\frac{1-a^2}{2a}$: $a^2=1-a^2$.
= $a=\frac{\sqrt2}2\approx0.7071$
! Aceptar la solución negativa.
%f 2 | 1-x^2 | 1.5-1.4142136*x | -1.6 1.8 -1 2
`);
