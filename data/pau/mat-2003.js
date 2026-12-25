PAU('mat', String.raw`
# 1.4.7
Se considera el sistema de ecuaciones
$$\begin{cases}3x+4y+3z=9\\mx+2y+z=5\\x+y+z=2\end{cases}$$
a) (1,5 puntos) Determinar los valores de $m$ para que el sistema dado tenga solución única.
b) (1,5 puntos) Resolverlo para $m=1$.
~ El valor que quita la solución única | discusion sistemas
> b) pide justo el valor que a) deja fuera: hay que ver si no hay soluciones o si hay infinitas.
## a)
- Solución única quiere decir determinante distinto de 0. $|A|=1-m$.
= $m\neq1$
## b)
- $m=1$: segunda menos tercera, $y=3$. La tercera queda $x+z=-1$.
- La primera, $3x+12+3z=9$, dice lo mismo.
= $x=-1-\lambda$, $y=3$, $z=\lambda$
! Decir que con $m=1$ no hay solución porque el determinante es 0.
# 2.4.5
Dados los puntos $A(1,0,1)$ y $B(0,2,0)$, y el plano $\pi\equiv x-2y-z-7=0$, determinar el plano que es perpendicular al plano $\pi$ y pasa por los puntos $A$ y $B$.
~ Plano por dos puntos y perpendicular a otro | planos productos
> El plano contiene a $\overrightarrow{AB}$ y también al vector normal de $\pi$: con dos vectores y un punto ya está.
- $\overrightarrow{AB}=(-1,2,-1)$. $(-1,2,-1)\times(1,-2,-1)=(-4,-2,0)$, o $(2,1,0)$.
- Pasa por $A$: $2(x-1)+y=0$.
= $2x+y-2=0$
! Usar $(1,-2,-1)$ como normal del plano que se busca: saldría un plano paralelo.
# 2.4.6
Dadas las rectas:
$$r:\frac{x-1}{-1}=\frac{y+1}1=\frac{z-k}1\qquad s:\begin{cases}x-y+z=3\\3x+z=1\end{cases}$$
a) (1 punto) Hallar el valor de $k$ para que las dos rectas estén contenidas en el mismo plano.
b) (1 punto) Para el valor de $k$ obtenido en el apartado anterior, determinar la ecuación general del plano que las contiene.
~ Que quepan en un plano | posiciones planos
> No son paralelas, así que comparten plano solo si se cortan: el producto mixto tiene que ser 0.
## a)
- $s$: $(t,\,-2-2t,\,1-3t)$, vector $(1,-2,-3)$. $(-1,1,1)\times(1,-2,-3)=(-1,-2,1)$.
- De $(1,-1,k)$ a $(0,-2,1)$: $(-1,-1,1-k)$. Producto mixto: $1+2+1-k=0$.
= $k=4$
## b)
- Normal $(1,2,-1)$ y pasa por $(0,-2,1)$: $-4-1+D=0$.
= $x+2y-z+5=0$
! Buscar $k$ para que sean paralelas: no pueden serlo.
# 3.4.7
Sea la función
$$f(x)=\frac{\sin x}{2-\cos x}$$
definida en el intervalo cerrado y acotado $[-2\pi,2\pi]$. Se pide:
a) (1 punto) Calcular los puntos del intervalo dado donde $f$ alcanza sus valores máximo y mínimo absolutos.
b) (1 punto) Dibujar la gráfica de la función $f$ en el intervalo dado.
c) (1 punto) Calcular $\displaystyle\int_0^{\pi/3}f(x)\,dx$
~ Dos vueltas de una onda torcida | monotonia representacion definida
> Se repite cada $2\pi$, y el numerador es la derivada del denominador: la integral es un logaritmo.
## a)
- $f'(x)=\frac{2\cos x-1}{(2-\cos x)^2}=0$ si $\cos x=\frac12$: $x=\pm\frac\pi3$ y $x=\pm\frac{5\pi}3$.
- $f\left(\frac\pi3\right)=\frac{\sqrt3/2}{3/2}=\frac{\sqrt3}3$. En los bordes vale 0.
= Máximo, $\frac{\sqrt3}3$, en $x=\frac\pi3$ y $x=-\frac{5\pi}3$; mínimo, $-\frac{\sqrt3}3$, en $x=-\frac\pi3$ y $x=\frac{5\pi}3$.
## b)
- Corta al eje en $0$, $\pm\pi$ y $\pm2\pi$. Es impar.
= Dos ondas iguales, que suben deprisa alrededor de 0 y de $\pm2\pi$ y bajan despacio alrededor de $\pi$ y $-\pi$.
## c)
- $\left[\ln(2-\cos x)\right]_0^{\pi/3}=\ln\frac32-\ln1$.
= $\ln\frac32\approx0.4055$
! Dar solo un máximo: el intervalo tiene dos vueltas enteras.
%f 1 | sin(x)/(2-cos(x)) | | -6.2832 6.2832 -.9 .9
%f 2 | sin(x)/(2-cos(x)) | | -.6 3.4 -.35 .8
# 1.4.8
Un mayorista del sector turístico vende a la agencia de viajes $A$, 10 billetes a destinos nacionales, 10 billetes a destinos extranjeros europeos comunitarios, y 10 billetes a destinos internacionales no comunitarios, cobrando por todo ello 12000 euros. A una segunda agencia $B$ le vende 10 billetes a destinos nacionales y 20 a destinos internacionales no comunitarios, y cobra 13000 euros. A una tercera agencia $C$ le vende 10 billetes a destinos nacionales y 10 a destinos extranjeros europeos comunitarios, cobrando 7000 euros. Se pide:
a) (1,5 puntos) Hallar el precio de cada billete.
b) (0,5 puntos) Por razones de mercado, el mayorista se ve obligado a bajar un 20 por ciento el precio de todos los billetes nacionales. Hallar en qué porcentaje debe incrementar el precio de todos los billetes extranjeros europeos comunitarios (suponiendo que mantiene constante el precio de todos los billetes internacionales no comunitarios) para mantener constantes sus ingresos totales por las ventas a las tres agencias.
~ Billetes de tres clases | planteamiento sistemas
> En b) cuentan los billetes de las tres agencias juntas: 30 nacionales y 20 comunitarios.
## a)
- $x$, $y$, $z$: precio del nacional, del comunitario y del no comunitario. $x+y+z=1200$, $x+2z=1300$, $x+y=700$.
- Primera menos tercera: $z=500$. Después, $x=300$ e $y=400$.
= Nacional, 300 €; comunitario, 400 €; no comunitario, 500 €.
## b)
- Cada nacional baja 60 €: se pierden $30*60=1800$ €. Entre 20 comunitarios, 90 € más cada uno.
- $\frac{90}{400}=0.225$.
= Un 22,5 %
! Contestar 20 %: ni los precios ni las cantidades son iguales.
# 1.4.9
a) Sean $A$ y $B$ dos matrices invertibles que verifican la identidad $A+B=AB$. Comprobar que entonces se tiene la fórmula:
$$(I-B)^{-1}=-B^{-1}A$$
(Donde $I$ denota la matriz identidad).
b) Dada la matriz $A=\M{-1 1;2 -1}$, hallar la matriz $B$ para la cual se verifica $A+B=AB$.
~ Comprobar una inversa multiplicando | inversa ecmatriciales
> Para ver que dos matrices son inversas no hay que calcular ninguna: basta con que su producto sea $I$.
## a)
- $(-B^{-1}A)(I-B)=-B^{-1}A+B^{-1}AB$.
- Se cambia $AB$ por $A+B$: $-B^{-1}A+B^{-1}A+B^{-1}B=I$.
= El producto es $I$: $-B^{-1}A$ es la inversa de $I-B$.
## b)
- $AB-B=A$: $(A-I)B=A$ y $B=(A-I)^{-1}A$.
- $A-I=\M{-2 1;2 -2}$, con inversa $\frac12\M{-2 -1;-2 -2}$.
= $B=\M{0 -1/2;-1 0}$
! Escribir $B=A(A-I)^{-1}$ sin fijarse en el lado.
# 3.4.8
Sea la función $f(x)=2x|4-x|$.
a) Estudiar su continuidad y su derivabilidad.
b) Dibujar su gráfica.
c) Calcular el área del recinto acotado por la gráfica $y=f(x)$, las rectas $x=0$, $x=5$, y el eje $OX$.
~ Una parábola doblada | continuidad derivabilidad representacion areas
> El valor absoluto cambia en $x=4$: hasta ahí es $8x-2x^2$, y después, su opuesta.
## a)
- En 4 los dos trozos valen 0: continua. Derivadas: $8-4x$ da $-8$ y $4x-8$ da 8.
= Continua en $\mathbb R$; derivable en todos los puntos menos en $x=4$.
## b)
- Corta al eje en 0 y 4. Máximo relativo en $(2,8)$.
= Sube hasta $(2,8)$, baja hasta $(4,0)$, donde hace un pico, y vuelve a subir.
## c)
- Entre 0 y 5 no es negativa. $\int_0^4(8x-2x^2)\,dx=\frac{64}3$ e $\int_4^5(2x^2-8x)\,dx=\frac{14}3$.
= $\frac{78}3=26$ u²
! Integrar la misma fórmula de 0 a 5.
%f 1 | 2*x*abs(4-x) | | -1.2 6 -12 20
%f 2 | 2*x*abs(4-x) | | -1 5.6 -4 16
%area 2 0 5 26
# 2.4.7
Dado el plano
$$\pi:x+y+z=0$$
y la recta
$$r:\frac{x-1}1=\frac y2=\frac{z+1}2$$
se pide:
a) (1 punto) Calcular el punto $Q$ en el que se cortan el plano $\pi$ y la recta $r$.
b) (2 puntos) Encontrar un plano $\pi'$, paralelo a $\pi$, tal que el punto $Q'$ en el que se cortan el plano $\pi'$ y la recta $r$ esté a distancia 2 del punto $Q$ hallado en el apartado anterior.
~ Dos pasos por la recta | rectas planos distancias
> La distancia se mide a lo largo de $r$, no entre los planos: se avanza 2 desde $Q$ por la recta.
## a)
- $(1+t,\,2t,\,-1+2t)$ en $\pi$: $5t=0$.
= $Q(1,0,-1)$
## b)
- El vector $(1,2,2)$ mide 3: para avanzar 2, $t=\pm\frac23$.
- Con $t=\frac23$, $Q'\left(\frac53,\frac43,\frac13\right)$ y la suma es $\frac{10}3$; con $t=-\frac23$, $Q'\left(\frac13,-\frac43,-\frac73\right)$ y la suma es $-\frac{10}3$.
= $x+y+z=\frac{10}3$ o $x+y+z=-\frac{10}3$; vale cualquiera de los dos
! Buscar un plano a distancia 2 de $\pi$.
# 1.4.1
Sea $M$ una matriz cuadrada de orden $n$ que verifica la identidad $M^2-2M=3I$, donde $I$ denota la matriz identidad de orden $n$. Se pide:
a) (1 punto) Estudiar si existe la matriz inversa de $M$. En caso afirmativo, expresar $M^{-1}$ en términos de $M$ e $I$.
b) (1 punto) Expresar $M^3$ como combinación lineal de $M$ e $I$.
c) (1 punto) Hallar todas las matrices de la forma $M=\M{a b;b a}$ que verifican la identidad del enunciado.
~ Una identidad que lo contesta todo | inversa potencias matrices
> Sacando $M$ factor común, la identidad dice que $M$ por algo es la identidad: ese algo es la inversa.
## a)
- $M(M-2I)=3I$: $M*\frac13(M-2I)=I$.
= Sí existe: $M^{-1}=\frac13(M-2I)$
## b)
- $M^2=2M+3I$. $M^3=2M^2+3M=2(2M+3I)+3M$.
= $M^3=7M+6I$
## c)
- $M^2-2M=\M{a^2+b^2-2a 2ab-2b;2ab-2b a^2+b^2-2a}$: $2b(a-1)=0$ y $a^2+b^2-2a=3$.
- Si $b=0$: $a^2-2a-3=0$, $a=3$ o $a=-1$. Si $a=1$: $b^2=4$, $b=\pm2$.
= $\M{3 0;0 3}$, $\M{-1 0;0 -1}$, $\M{1 2;2 1}$ y $\M{1 -2;-2 1}$
! Escribir $M-2$: a una matriz se le resta $2I$.
# 2.4.1
Se consideran el plano $\pi$ y la recta $r$ siguientes:
$$\pi:x+y-2z=6;\quad r:\frac{x-1}2=\frac y3=\frac{z+1}{-1}$$
Se pide:
a) (1,5 puntos) Hallar el punto simétrico de $M(1,1,1)$ respecto del plano $\pi$.
b) (1,5 puntos) Hallar el punto simétrico de $M(1,1,1)$ respecto de la recta $r$.
~ Simétrico dos veces | proyecciones
> Primero el pie de la perpendicular; el simétrico está al otro lado, a la misma distancia.
## a)
- $(1+t,\,1+t,\,1-2t)$ en $\pi$: $6t=6$, $t=1$: pie $(2,2,-1)$. Simétrico: con $t=2$.
= $(3,3,-3)$
## b)
- $Q(1+2t,\,3t,\,-1-t)$. $\overrightarrow{MQ}=(2t,\,3t-1,\,-2-t)$ por $(2,3,-1)$: $14t-1=0$.
- $Q\left(\frac87,\frac3{14},-\frac{15}{14}\right)$ y el simétrico es $2Q-M$.
= $\left(\frac97,-\frac47,-\frac{22}7\right)$
! Dar el pie en lugar del simétrico.
# 3.4.1
Determinar los valores de las constantes $A$, $B$, $C$ y $D$ para los cuales la gráfica de la función real de variable real
$$f(x)=A\sin x+Bx^2+Cx+D$$
tiene tangente horizontal en el punto $(0,4)$ y además su derivada segunda es $f''(x)=3\sin x-10$
~ Derivar dos veces y comparar | derivadas
> La segunda derivada da $A$ y $B$; el punto $(0,4)$ da las otras dos.
- $f'(x)=A\cos x+2Bx+C$ y $f''(x)=-A\sin x+2B$: $-A=3$ y $2B=-10$.
- $f(0)=D=4$. $f'(0)=A+C=0$.
= $A=-3$, $B=-5$, $C=3$, $D=4$
! Olvidar el signo al derivar dos veces el seno.
%f 0 | 3*x-3*sin(x)-5*x^2+4 | 4 | -2.4 2.4 -8 7
# 3.4.2
Calcular la siguiente integral indefinida:
$$\int\frac{x^2+4}{x^2-5x+6}\,dx$$
~ Primero dividir, luego partir | tecnicas-integracion integrales
> Numerador y denominador tienen el mismo grado: antes de descomponer hay que hacer la división.
- $\frac{x^2+4}{x^2-5x+6}=1+\frac{5x-2}{(x-2)(x-3)}$.
- $\frac{5x-2}{(x-2)(x-3)}=\frac A{x-2}+\frac B{x-3}$. Con $x=2$, $A=-8$; con $x=3$, $B=13$.
= $x-8\ln|x-2|+13\ln|x-3|+C$
! Saltarse la división y perder la $x$.
# 1.4.2
Hallar todas las matrices $X$ tales que $XA=AX$, siendo $A$ la matriz
$$A=\M{1 1;0 1}$$
~ Matrices que conmutan | matrices sistemas
> Se escribe $X$ con cuatro letras y se igualan los dos productos elemento a elemento.
- $X=\M{a b;c d}$: $XA=\M{a a+b;c c+d}$ y $AX=\M{a+c b+d;c d}$.
- $a=a+c$ da $c=0$; $a+b=b+d$ da $a=d$.
= $X=\M{a b;0 a}$, con $a$ y $b$ cualesquiera
! Contestar solo con $I$ y $A$.
# 1.4.3
Para cada valor del parámetro real $k$, se considera el sistema lineal de ecuaciones:
$$\begin{cases}x-y=3\\2x-3y=2k\\3x-5y=k^2\end{cases}$$
Se pide:
a) (1 punto) Discutir el sistema según los valores de $k$.
b) (1 punto) Resolver el sistema en los casos en que sea compatible.
~ Tres rectas por un mismo punto | discusion sistemas
> Con dos ecuaciones ya salen $x$ e $y$: la tercera solo se cumple para algunos valores de $k$.
## a)
- De las dos primeras: $y=6-2k$ y $x=9-2k$. En la tercera, $4k-3=k^2$.
- $k^2-4k+3=0$: $k=1$ y $k=3$.
= Determinado si $k=1$ o $k=3$; incompatible en los demás casos.
## b)
- Se cambia $k$ en $x=9-2k$, $y=6-2k$.
= Si $k=1$: $x=7$, $y=4$. Si $k=3$: $x=3$, $y=0$.
! Decir que hay infinitas soluciones porque sobra una ecuación.
# 2.4.2
Se consideran los puntos:
$$A(1,1,1),\quad B(0,-2,2)\quad C(-1,0,2)\quad D(2,-1,-2).$$
Se pide:
a) (1 punto) Calcular el volumen del tetraedro de vértices $A$, $B$, $C$ y $D$.
b) (1 punto) Calcular la distancia del punto $D$ al plano determinado por los puntos $A$, $B$ y $C$.
c) (1 punto) Hallar unas ecuaciones cartesianas de la recta que pasa por $D$ y es perpendicular al plano determinado por los puntos $A$, $B$ y $C$.
~ Un vector para los tres apartados | areas-volumenes distancias rectas
> $\overrightarrow{AB}\times\overrightarrow{AC}$ da el volumen, el plano y la dirección de la recta.
## a)
- $\overrightarrow{AB}=(-1,-3,1)$, $\overrightarrow{AC}=(-2,-1,1)$: producto vectorial $(-2,-1,-5)$. Por $\overrightarrow{AD}=(1,-2,-3)$: 15.
= $\frac{15}6=\frac52$ u³
## b)
- Plano: $2x+y+5z-8=0$. $\frac{|4-1-10-8|}{\sqrt{30}}=\frac{15}{\sqrt{30}}$.
= $\frac{\sqrt{30}}2\approx2.739$ u
## c)
- Vector $(2,1,5)$ y punto $D$.
= $\frac{x-2}2=\frac{y+1}1=\frac{z+2}5$
! Dividir el producto mixto entre 3.
# 3.4.3
Se considera la función real de variable real definida por:
$$f(x)=\sqrt[3]{x+1}-\sqrt[3]x$$
a) (1 punto) Hallar sus máximos y mínimos relativos y sus asíntotas.
b) (0,5 puntos) Hallar los puntos donde la gráfica de $f$ tiene tangente vertical.
c) (0,5 puntos) Representar gráficamente la función.
d) (1 punto) Calcular el área del recinto plano acotado limitado por la gráfica de la función, el eje $OX$ y las rectas $x=-1$, $x=1$.
**Nota.** Para obtener las asíntotas puede ser de utilidad la igualdad: $A-B=\dfrac{A^3-B^3}{A^2+AB+B^2}$
~ Raíces cúbicas y rectas verticales | monotonia limites representacion areas
> Con $A=\sqrt[3]{x+1}$ y $B=\sqrt[3]x$, la igualdad deja un 1 arriba y algo que crece abajo.
## a)
- $f'(x)=\frac13\left(\frac1{\sqrt[3]{(x+1)^2}}-\frac1{\sqrt[3]{x^2}}\right)=0$: $(x+1)^2=x^2$, $x=-\frac12$. Antes es positiva y después, negativa.
- $f\left(-\frac12\right)=2\sqrt[3]{\frac12}=\sqrt[3]4\approx1.587$. Por la nota, $f(x)=\frac1{A^2+AB+B^2}->0$.
= Máximo relativo en $\left(-\frac12,\sqrt[3]4\right)$, sin mínimos; asíntota horizontal $y=0$.
## b)
- $f'$ se hace infinita donde se anula un denominador: $x=-1$ y $x=0$.
= $(-1,1)$ y $(0,1)$
## c)
- Siempre es positiva y es simétrica respecto a $x=-\frac12$.
= Una montaña con la cima en $\left(-\frac12,\sqrt[3]4\right)$, de laderas verticales en $(-1,1)$ y $(0,1)$, que se pega al eje por los dos lados.
## d)
- $\left[\frac34\sqrt[3]{(x+1)^4}-\frac34\sqrt[3]{x^4}\right]_{-1}^1=\frac34\sqrt[3]{16}-\frac34+\frac34$.
= $\frac34\sqrt[3]{16}=\frac32\sqrt[3]2\approx1.890$ u²
! Decir que en $x=0$ y $x=-1$ hay asíntotas verticales: la función vale 1 en las dos.
%f 2 | cbrt(x+1)-cbrt(x) | | -4 3 -.5 2
%f 3 | cbrt(x+1)-cbrt(x) | | -2.4 2.4 -.5 2
# 1.4.4
Se considera el sistema de ecuaciones
$$\begin{cases}(m+2)x+(m-1)y-z=3\\mx-y+z=2\\x+my-z=1\end{cases}$$
a) (1 punto) Resolverlo para $m=1$.
b) (2 puntos) Discutirlo para los distintos valores de $m$.
~ Un caso concreto y luego todos | discusion sistemas
> $m=1$ no anula el determinante: a) tiene una sola solución y se resuelve sumando ecuaciones.
## a)
- $3x-z=3$, $x-y+z=2$, $x+y-z=1$. Segunda más tercera: $2x=3$.
= $x=\frac32$, $y=1$, $z=\frac32$
## b)
- $|A|=-m(m+1)$.
- $m=0$: segunda más el doble de la tercera, $2x-y-z=4$; la primera dice 3.
- $m=-1$: segunda más tercera, $y=-\frac32$; primera menos tercera, $y=-2$.
= Determinado si $m\neq0$ y $m\neq-1$; incompatible si $m=0$ o $m=-1$.
! Dar por indeterminados los casos con determinante 0.
# 2.4.3
Dadas las rectas en el espacio:
$$r:\frac{x-2}3=\frac{y-1}{-2}=\frac z1\qquad s:\frac{x+1}2=\frac{y+2}{-1}=\frac{z-1}2$$
a) (1,5 puntos) Hallar la distancia entre las dos rectas.
b) (1,5 puntos) Determinar las ecuaciones de la perpendicular común a $r$ y $s$.
~ La perpendicular que las une | distancias rectas productos
> El vector que une los puntos más cercanos es proporcional al producto vectorial, y ya se conoce su longitud.
## a)
- $(3,-2,1)\times(2,-1,2)=(-3,-4,1)$, de módulo $\sqrt{26}$. De $(2,1,0)$ a $(-1,-2,1)$: $(-3,-3,1)$.
- $d=\frac{|9+12+1|}{\sqrt{26}}=\frac{22}{\sqrt{26}}$.
= $\frac{11\sqrt{26}}{13}\approx4.31$ u
## b)
- $R(2+3p,\,1-2p,\,p)$ y $S(-1+2q,\,-2-q,\,1+2q)$, con $\overrightarrow{RS}=\frac{22}{26}(-3,-4,1)$: $p=-\frac4{13}$, $q=-\frac3{13}$.
- $R\left(\frac{14}{13},\frac{21}{13},-\frac4{13}\right)$.
= $(x,y,z)=\left(\frac{14}{13},\frac{21}{13},-\frac4{13}\right)+\lambda(3,4,-1)$
! Hacer pasar la perpendicular por $(2,1,0)$.
# 3.4.4
Calcular los siguientes límites (donde $\ln$ significa logaritmo neperiano).
a) (1 punto) $\displaystyle\lim_{x->0}\frac{\ln(\cos(3x))}{\ln(\cos(2x))}$
b) (1 punto) $\displaystyle\lim_{x->0}\frac{\sqrt{4+x}-\sqrt{4-x}}{4x}$
~ Dos cero entre cero | limites
> a) se arregla con L'Hôpital y b) con el conjugado.
## a)
- Derivando: $\frac{-3\tan(3x)}{-2\tan(2x)}$, que sigue siendo $\frac00$. Otra vez: $\frac{9(1+\tan^2(3x))}{4(1+\tan^2(2x))}$.
= $\frac94$
## b)
- Por el conjugado: $\frac{2x}{4x\left(\sqrt{4+x}+\sqrt{4-x}\right)}=\frac1{2\left(\sqrt{4+x}+\sqrt{4-x}\right)}$.
= $\frac18$
! Contestar $\frac32$ en a) por simplificar los ángulos dentro del coseno.
# 3.4.5
Dada la función
$$f(x)=\frac{x^5-x^8}{1-x^6}$$
a) (1 punto) Encontrar los puntos de discontinuidad de $f$. Determinar razonadamente si alguna de las discontinuidades es evitable.
b) (1 punto) Estudiar si $f$ tiene alguna asíntota vertical.
~ Simplificar para ver el hueco | continuidad limites
> $1-x^6=(1-x^3)(1+x^3)$, y el numerador es $x^5(1-x^3)$: hay un factor que se va.
## a)
- El denominador es 0 en $\pm1$. Fuera de $x=1$, $f(x)=\frac{x^5}{1+x^3}$.
- En 1 el límite es $\frac12$. En $-1$ el numerador tiende a $-1$ y el denominador a 0: es infinito.
= Discontinua en $x=1$, evitable, y en $x=-1$, no evitable.
## b)
- $\lim_{x->-1^-}f(x)=+\infty$ y $\lim_{x->-1^+}f(x)=-\infty$.
= Solo $x=-1$.
! Poner también $x=1$: ahí el límite es finito.
%f 1 | x^5/(1+x^3) | | -3 3 -8 12
# 1.4.5
Comprobar, aplicando las propiedades de los determinantes, la identidad:
$$\D{a^2 ab b^2;2a a+b 2b;1 1 1}=(a-b)^3$$
~ Restar columnas | determinantes
> La última fila son unos: al restar columnas vecinas salen ceros, y además un factor común.
- Primera menos segunda: $(a^2-ab,\,a-b,\,0)=(a-b)(a,1,0)$. Segunda menos tercera: $(ab-b^2,\,a-b,\,0)=(a-b)(b,1,0)$.
- Se sacan los dos factores: $(a-b)^2\D{a b b^2;1 1 2b;0 0 1}=(a-b)^2(a-b)$.
= Queda $(a-b)^3$, como se quería comprobar.
! Desarrollarlo por Sarrus: piden usar las propiedades.
# 1.4.6
Encontrar un número real $\lambda\neq0$, y todas las matrices $B$ de dimensión $2\times2$ (distintas de la matriz nula), tales que
$$B*\M{\lambda 0;3 1}=B*\M{3 0;9 3}$$
~ No se puede tachar la $B$ | ecmatriciales matrices
> $B$ solo se podría quitar si tuviera inversa, y aquí no la tiene: las dos matrices no son iguales.
- Se pasa todo a un lado: $B\M{\lambda-3 0;-6 -2}=0$. Con $B=\M{x y;z t}$, la segunda columna da $-2y=0$ y $-2t=0$.
- La primera queda $x(\lambda-3)=0$ y $z(\lambda-3)=0$. Como $B$ no es nula, $\lambda=3$.
= $\lambda=3$ y $B=\M{x 0;z 0}$, con $x$ y $z$ no nulos a la vez
! Igualar las dos matrices y decir que no hay solución.
# 2.4.4
Dados el plano
$$\pi:x+3y-z=1$$
y la recta
$$s:\frac{x+2}6=\frac{y-1}2=\frac z1$$
a) (1,5 puntos) Hallar la ecuación general del plano $\pi'$ que contiene a $s$ y es perpendicular a $\pi$.
b) (1,5 puntos) Escribir las ecuaciones paramétricas de la recta intersección de los planos $\pi$, $\pi'$.
~ La sombra de una recta | planos rectas productos
> El plano que se busca contiene el vector de $s$ y también el normal de $\pi$.
## a)
- $(6,2,1)\times(1,3,-1)=(-5,7,16)$. Pasa por $(-2,1,0)$: $10+7+D=0$.
= $5x-7y-16z+17=0$
## b)
- $(1,3,-1)\times(5,-7,-16)=(-55,11,-22)$, o $(5,-1,2)$. El punto $(-2,1,0)$ de $s$ cumple $-2+3=1$: está en los dos planos.
= $x=-2+5\lambda$, $y=1-\lambda$, $z=2\lambda$
! Usar el vector de $s$ como normal de $\pi'$.
# 3.4.6
a) (1 punto) Dibujar la gráfica de la función $g(x)=e^x-x$
b) (1 punto) Calcular el dominio de definición de $f(x)=\dfrac1{e^x-x}$ y su comportamiento para $x->\infty$ y $x->-\infty$.
c) (1 punto) Determinar (si existen) los máximos y mínimos absolutos de $f(x)$ en su dominio de definición.
~ Una función y su inversa | representacion funciones limites monotonia
> $f=\frac1g$: donde $g$ es más pequeña, $f$ es más grande. Todo sale de la gráfica de a).
## a)
- $g'(x)=e^x-1=0$ en $x=0$, y $g''(x)=e^x>0$: mínimo en $(0,1)$.
- Cuando $x->-\infty$, $e^x->0$: asíntota oblicua $y=-x$. Cuando $x->+\infty$, crece sin límite.
= Un valle con el fondo en $(0,1)$: por la izquierda se pega a $y=-x$ y por la derecha sube como la exponencial.
## b)
- $g(x)>=1$: el denominador nunca se anula. En los dos lados $g->+\infty$.
= Dominio $\mathbb R$; $\lim_{x->\infty}f(x)=0$ y $\lim_{x->-\infty}f(x)=0$.
## c)
- $f$ es máxima donde $g$ es mínima. Y $f(x)>0$, que se acerca a 0 sin llegar.
= Máximo absoluto en $(0,1)$; no hay mínimo absoluto.
! Decir que el mínimo es 0.
%f 0 | exp(x)-x | 0-x | -4 3 -1.2 6
%f 2 | 1/(exp(x)-x) | | -6 5 -.35 1.4
`);
