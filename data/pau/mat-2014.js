PAU('mat', String.raw`
# 1.15.9
Dadas las matrices:
$$A=\M{1 a a;1 a 1;a-1 a 2},\quad X=\M{x;y;z},\quad O=\M{0;0;0}$$
a) (1 punto) Determinar el valor o valores de $a$ para los cuales no existe la matriz inversa $A^{-1}$.
b) (1 punto) Para $a=-2$, hallar la matriz inversa $A^{-1}$.
c) (1 punto) Para $a=1$, calcular todas las soluciones del sistema lineal $AX=O$.
~ Inversa con parámetro y sistema homogéneo | inversa determinantes sistemas
> Las dos primeras filas solo se diferencian en la última columna: restarlas deja dos ceros.
## a)
- Primera fila menos la segunda: $(0,0,a-1)$. $|A|=(a-1)\D{1 a;a-1 a}=a(a-1)(2-a)$.
= No existe si $a=0$, $a=1$ o $a=2$.
## b)
- $|A|=(-2)(-3)*4=24$. La traspuesta de los adjuntos, entre 24.
= $A^{-1}=\frac1{24}\M{-2 8 -6;-5 -4 -3;-8 8 0}$
## c)
- Las dos primeras ecuaciones son $x+y+z=0$ y la tercera, $y+2z=0$: $y=-2z$ y $x=z$.
= $x=\lambda$, $y=-2\lambda$, $z=\lambda$
! Dividir entre $a$ al igualar a 0 y perder la solución $a=0$.
# 2.15.8
Dados los puntos $A(2,0,-2)$, $B(3,-4,-1)$, $C(5,4,-3)$ y $D(0,1,4)$, se pide:
a) (1 punto) Calcular el área del triángulo de vértices $A$, $B$ y $C$.
b) (1 punto) Calcular el volumen del tetraedro $ABCD$.
~ Área y volumen con cuatro puntos | areas-volumenes productos
> El producto vectorial de a) sirve para b): basta multiplicarlo por $\overrightarrow{AD}$.
## a)
- $\overrightarrow{AB}=(1,-4,1)$ y $\overrightarrow{AC}=(3,4,-1)$, con producto vectorial $(0,4,16)$.
- Su módulo es $\sqrt{272}=4\sqrt{17}$, y el área, la mitad.
= $2\sqrt{17}\approx8.25$ u²
## b)
- $\overrightarrow{AD}=(-2,1,6)$ y $(0,4,16)*(-2,1,6)=100$. El volumen es la sexta parte.
= $\frac{50}3$ u³
! Dividir entre 2 en el tetraedro o entre 6 en el triángulo.
# 2.15.9
Dados los planos
$$\pi_1\equiv2x+z-1=0,\quad\pi_2\equiv x+z+2=0,\quad\pi_3\equiv x+3y+2z-3=0,$$
se pide:
a) (1 punto) Obtener las ecuaciones paramétricas de la recta determinada por $\pi_1$ y $\pi_2$.
b) (1 punto) Calcular el seno del ángulo que la recta del apartado anterior forma con el plano $\pi_3$.
~ Una recta paralela al eje Y | rectas angulos
> En $\pi_1$ y $\pi_2$ no aparece la $y$: queda libre y la recta va en su dirección.
## a)
- Restando: $x-3=0$. Con $x=3$, $z=-5$.
= $x=3$, $y=\lambda$, $z=-5$
## b)
- Dirección $(0,1,0)$ y normal $(1,3,2)$: $\sin\alpha=\frac{|3|}{1*\sqrt{14}}$.
= $\frac3{\sqrt{14}}\approx0.8018$
! Llamar coseno a esa cuenta: con la normal del plano se obtiene el seno.
# 3.15.10
Dada la función
$$f(x)=\frac1{x+1}+\frac x{x+4},$$
se pide:
a) (1 punto) Determinar el dominio de $f$ y sus asíntotas.
b) (1 punto) Calcular $f'(x)$ y determinar los extremos relativos de $f(x)$.
c) (1 punto) Calcular $\displaystyle\int_0^1f(x)\,dx$.
~ Una suma de dos fracciones | limites monotonia definida
> No hace falta juntar las fracciones: separadas se derivan y se integran mejor.
## a)
- Los denominadores se anulan en $-1$ y $-4$, y ahí la función se va a infinito.
- En el infinito, $\frac1{x+1}->0$ y $\frac x{x+4}->1$.
= Dominio $\mathbb{R}-\{-4,-1\}$. Asíntotas verticales $x=-1$ y $x=-4$; horizontal $y=1$.
## b)
- $f'(x)=-\frac1{(x+1)^2}+\frac4{(x+4)^2}$, que se anula si $2(x+1)=\pm(x+4)$: $x=2$ o $x=-2$.
- $f'(-3)>0$ y $f'(0)<0$; $f'(0)<0$ y $f'(3)>0$.
= Máximo relativo en $(-2,-2)$ y mínimo relativo en $\left(2,\frac23\right)$.
## c)
- $\frac x{x+4}=1-\frac4{x+4}$. La primitiva es $\ln(x+1)+x-4\ln(x+4)$.
= $1+\ln2-4\ln\frac54\approx0.8006$
! Al pasar $4(x+1)^2=(x+4)^2$ a raíces, quedarse solo con el signo positivo.
%f 1 | 1/(x+1)+x/(x+4) | | -9 7 -8 8
%f 2 | 1/(x+1)+x/(x+4) | | -.8 3 -.6 3
%area 2 0 1 1+ln(2)-4*ln(5/4)
# 1.15.10
Dada la ecuación matricial:
$$\M{a 2;3 7}*B=\M{1 1;1 1}$$
donde $B$ es una matriz cuadrada de tamaño $2\times2$, se pide:
a) (1 punto) Calcular el valor o valores de $a$ para los que esta ecuación tiene solución.
b) (1 punto) Calcular $B$ en el caso $a=1$.
~ Una ecuación matricial con parámetro | ecmatriciales inversa
> Si la matriz no tiene inversa, todavía hay que mirar si la ecuación tiene solución: aquí no.
## a)
- $7a-6\neq0$: hay inversa y una solución única.
- Si $a=\frac67$, la primera fila es $\frac27$ de la segunda, pero a la derecha las dos filas son iguales: imposible.
= Tiene solución si $a\neq\frac67$.
## b)
- El determinante vale 1. $B=\M{7 -2;-3 1}\M{1 1;1 1}$.
= $B=\M{5 5;-2 -2}$
! Multiplicar por la inversa a la derecha.
# 1.15.11
Estudiar el rango de la matriz:
$$A=\M{2 -1 -3 5;2 2 -1 a;1 1 1 6;3 1 -4 a}$$
según los valores del parámetro $a$.
~ El rango de una matriz de orden 4 | rango determinantes
> Las tres primeras columnas no tienen $a$: un menor de ahí fija que el rango es al menos 3.
- $\D{2 -1 -3;2 2 -1;1 1 1}=9\neq0$: el rango es 3 o 4.
- Con la tercera fila se hacen ceros en la primera columna: $|A|=\D{-3 -5 -7;0 -3 a-12;-2 -7 a-18}=12-2a$.
= Rango 4 si $a\neq6$; rango 3 si $a=6$.
! Aplicar la regla de Sarrus a un determinante de orden 4.
# 2.15.10
Dados el plano $\pi$ y la recta $r$ siguientes:
$$\pi\equiv2x-y+2z+3=0,\quad r\equiv\begin{cases}x=1-2t,\\y=2-2t,\\z=1+t,\end{cases}$$
se pide:
a) (1 punto) Estudiar la posición relativa de $r$ y $\pi$.
b) (1 punto) Calcular la distancia entre $r$ y $\pi$.
c) (1 punto) Obtener el punto $P'$ simétrico de $P(3,2,1)$ respecto del plano $\pi$.
~ Recta paralela y punto simétrico | posiciones distancias proyecciones
> Si la recta es paralela, todos sus puntos están a la misma distancia del plano: basta uno.
## a)
- $(-2,-2,1)*(2,-1,2)=0$, y el punto $(1,2,1)$ da $2-2+2+3=5\neq0$.
= La recta es paralela al plano y no está contenida en él.
## b)
- Distancia de $(1,2,1)$ al plano: $\frac5{\sqrt9}$.
= $\frac53$ u
## c)
- Perpendicular por $P$: $(3+2t,\,2-t,\,1+2t)$. En el plano, $9+9t=0$, $t=-1$: $M(1,3,-1)$.
- $P'=2M-P$.
= $P'(-1,4,-3)$
! Dar $M$ como simétrico: es el punto medio.
# 3.15.1
Calcular los siguientes límites:
a) (1 punto) $\displaystyle\lim_{x->0}\frac{\arctan x-x}{x^3}$
b) (1 punto) $\displaystyle\lim_{x->0}[1-\sin x]^{1/x}$
~ Dos indeterminaciones | limites
> Uno es $\frac00$ y se deriva; el otro es $1^\infty$ y se pasa a la exponencial.
## a)
- L'Hôpital: $\frac{\frac1{1+x^2}-1}{3x^2}=\frac{-x^2}{3x^2(1+x^2)}=\frac{-1}{3(1+x^2)}$.
= $-\frac13$
## b)
- Forma $1^\infty$: el límite es $e^L$ con $L=\lim_{x->0}\frac{-\sin x}x=-1$.
= $\frac1e$
! Contestar 1 en b) porque la base tiende a 1.
# 3.15.11
Dada la función:
$$f(x)=\begin{cases}\dfrac{5\sin x}{2x}+\dfrac12&\text{si }x<0\\a&\text{si }x=0\\xe^x+3&\text{si }x>0\end{cases}$$
Se pide:
a) (1 punto) Hallar, si existe, el valor de $a$ para que $f(x)$ sea continua.
b) (1 punto) Decidir si la función es derivable en $x=0$ para algún valor de $a$.
c) (1 punto) Calcular la integral $\displaystyle\int_1^{\ln5}f(x)\,dx$, donde $\ln$ denota logaritmo neperiano.
~ Continua, pero con pico | continuidad derivabilidad tecnicas-integracion
> Solo hay que mirar la derivabilidad para el valor de $a$ que la hace continua: con los demás ya falla.
## a)
- Por la izquierda, $\frac52*1+\frac12=3$, porque $\frac{\sin x}x->1$. Por la derecha, 3.
= $a=3$
## b)
- Por la derecha: $\frac{xe^x+3-3}x=e^x->1$.
- Por la izquierda: $\frac{\frac{5\sin x}{2x}-\frac52}x=\frac52*\frac{\sin x-x}{x^2}->0$, aplicando L'Hôpital dos veces.
= No es derivable en $x=0$ para ningún valor de $a$.
## c)
- Entre 1 y $\ln5$ la función es $xe^x+3$. Por partes, $\int xe^xdx=(x-1)e^x$.
- $\left[(x-1)e^x+3x\right]_1^{\ln5}=5\ln5-5+3\ln5-3$.
= $8\ln5-8\approx4.8755$
! Usar el primer trozo en la integral: los límites son positivos.
%f 0 | 5*sin(x)/(2*x)+1/2 ; -40 ; -0.0001 & x*exp(x)+3 ; 0 ; 9 | | -9 2.4 -2 10
%f 2 | 5*sin(x)/(2*x)+1/2 ; -40 ; -0.0001 & x*exp(x)+3 ; 0 ; 9 | | -.8 2.2 -1.5 14
%area 2 1 ln(5) 8*ln(5)-8
# 1.15.1
Dadas las matrices
$$A=\M{1 1 1;1 1 2;4 3 k};\quad B=\M{0 0 1;0 1 0;1 0 0}$$
se pide:
a) (0,5 puntos) Hallar los valores de $k$ para los que existe la matriz inversa $A^{-1}$.
b) (1 punto) Hallar la matriz $A^{-1}$ para $k=6$.
c) (1,5 puntos) Resolver la ecuación matricial $AX-A=B$ para $k=6$.
~ Una matriz que siempre tiene inversa | inversa ecmatriciales
> $AX-A=A(X-I)$. Además, multiplicar por $B$ a la derecha solo cambia de sitio las columnas primera y tercera.
## a)
- $|A|=(k-6)-(k-8)+(3-4)=1$: no depende de $k$.
= Existe para cualquier valor de $k$.
## b)
- Como $|A|=1$, la inversa es la traspuesta de los adjuntos.
= $A^{-1}=\M{0 -3 1;2 2 -1;-1 1 0}$
## c)
- $X=I+A^{-1}B$, con $A^{-1}B=\M{1 -3 0;-1 2 2;0 1 -1}$.
= $X=\M{2 -3 0;-1 3 2;0 1 0}$
! Escribir $X=A^{-1}B+A$ al despejar.
# 2.15.1
Dados el punto $P(1;\,1;\,1)$ y los planos
$$\pi_1\equiv3x+ay+z=0;\quad\pi_2\equiv ax+y+2z=0;\quad\pi_3\equiv x+y-z=0;$$
se pide:
a) (1 punto) Calcular los valores de $a$ para los que los planos se cortan en una recta.
b) (1 punto) Para $a=2$, hallar la ecuación del plano que pasa por el punto $P$ y es perpendicular a la recta intersección de los planos $\pi_1$ y $\pi_2$.
c) (1 punto) Hallar el punto $P'$ proyección de $P$ sobre el plano $\pi_3$.
~ Tres planos que pasan por el origen | posiciones planos proyecciones
> Los tres pasan por el origen: o se cortan solo ahí o comparten una recta. Lo decide el determinante.
## a)
- $\D{3 a 1;a 1 2;1 1 -1}=a^2+3a-10=(a-2)(a+5)$.
- Con esos valores no hay dos planos iguales, así que el rango es 2.
= $a=2$ y $a=-5$
## b)
- La dirección de la recta es el normal del plano: $(3,2,1)\times(2,1,2)=(3,-4,-1)$.
- $3(x-1)-4(y-1)-(z-1)=0$.
= $3x-4y-z+2=0$
## c)
- Perpendicular por $P$: $(1+t,\,1+t,\,1-t)$. En $\pi_3$: $1+3t=0$, $t=-\frac13$.
= $P'\left(\frac23,\frac23,\frac43\right)$
! Escribir la ecuación de la recta en b): piden un plano.
# 3.15.2
a) (1 punto) Sea $g(x)$ una función derivable que cumple $\displaystyle g(6)=\int_5^6g(x)\,dx$. Hallar $\displaystyle\int_5^6(x-5)g'(x)\,dx$
b) (1 punto) Sea $f(x)$ una función continua que verifica $\displaystyle\int_1^ef(u)\,du=\frac12$. Hallar $\displaystyle\int_0^2f(e^{x/2})e^{x/2}\,dx$
~ Integrales de funciones que no se conocen | definida tecnicas-integracion
> No se puede calcular $f$ ni $g$: hay que transformar cada integral hasta que aparezca la que dan.
## a)
- Por partes: $\left[(x-5)g(x)\right]_5^6-\int_5^6g(x)\,dx=g(6)-g(6)$.
= $0$
## b)
- $u=e^{x/2}$, $du=\frac12e^{x/2}dx$. Los límites pasan de 0 y 2 a 1 y $e$.
- $2\int_1^ef(u)\,du=2*\frac12$.
= $1$
! Cambiar la variable sin cambiar los límites.
# 1.15.2
Dado el sistema de ecuaciones lineales
$$\begin{cases}(a+2)x+(a+1)y=-6\\x+5y=a\\x+y=-5\end{cases}$$
se pide:
a) (1,5 puntos) Discutir el sistema según los valores de $a$.
b) (0,5 puntos) Resolverlo cuando sea posible.
~ Tres ecuaciones con dos incógnitas | discusion sistemas
> Las dos últimas ya dan $x$ e $y$: falta ver para qué $a$ cumplen también la primera.
## a)
- $\D{1 5;1 1}=-4\neq0$: el rango de $A$ es siempre 2.
- $|A^*|=\D{a+2 a+1 -6;1 5 a;1 1 -5}=-21a-21$, que solo se anula en $a=-1$.
= Compatible determinado si $a=-1$; incompatible si $a\neq-1$.
## b)
- Con $a=-1$: $x=-6$ por la primera, y $y=1$ por la tercera. La segunda se cumple: $-6+5=-1$.
= $x=-6$, $y=1$
! Buscar un caso con infinitas soluciones: con rango 2 y dos incógnitas no puede haberlo.
# 1.15.3
Sabiendo que el valor del determinante
$$\D{x y z;1 0 1;2 4 6}$$
es igual a 1, calcular el valor de los determinantes:
a) (1 punto) $\D{3 0 1;3x 2y z;6 8 6}$
b) (1 punto) $\D{2+x 4+y 6+z;3x-1 3y 3z-1;3 4 7}$
~ Propiedades de los determinantes | determinantes
> No hay que desarrollar: se busca cómo se forma cada fila o columna a partir de las del determinante conocido.
## a)
- La primera columna tiene un 3 de factor y la segunda, un 2: $6\D{1 0 1;x y z;2 4 6}$.
- Cambiar dos filas cambia el signo.
= $-6$
## b)
- Con $F=(x,y,z)$, $U=(1,0,1)$ y $T=(2,4,6)$, las filas son $F+T$, $3F-U$ y $U+T$.
- Repartiendo la suma, solo quedan $\det(F,-U,T)=-1$ y $\det(T,3F,U)=3$.
= $2$
! Olvidar el cambio de signo al intercambiar filas.
# 2.15.2
a) (1 punto) Determinar si se puede construir un triángulo que tenga dos de sus lados sobre las rectas
$$r\equiv\begin{cases}x=-2+\lambda\\y=-6+2\lambda\\z=1+\lambda\end{cases}\qquad s\equiv\begin{cases}x+y-4=0\\2x+z-6=0\end{cases}$$
b) (2 puntos) Encontrar la ecuación de la recta perpendicular común a las dos rectas anteriores.
~ Dos rectas que se cruzan | posiciones rectas
> Dos lados de un triángulo comparten un vértice: la pregunta es si las rectas se cortan.
## a)
- $s$: $(t,\,4-t,\,6-2t)$. Direcciones $(1,2,1)$ y $(1,-1,-2)$, con producto vectorial $(-3,3,-3)$.
- De $(-2,-6,1)$ a $(0,4,6)$ va $(2,10,5)$, y $(-3,3,-3)*(2,10,5)=9\neq0$: se cruzan.
= No se puede: las rectas no tienen ningún punto común.
## b)
- El vector entre un punto de cada una es $(t+2-\lambda,\,10-t-2\lambda,\,5-2t-\lambda)$. Perpendicular a las dos: $t+2\lambda=9$ y $2t+\lambda=6$.
- $t=1$ y $\lambda=4$: los puntos son $(2,2,5)$ y $(1,3,4)$.
= $(x,y,z)=(2+\mu,\,2-\mu,\,5+\mu)$
! Dar una recta con esa dirección que no toque a las dos.
# 3.15.3
Dada la función
$$f(x)=\begin{cases}\dfrac{2x^2+6}{x-1}&\text{si }x<0\\\dfrac{x^2-1}{x^2+1}&\text{si }x>=0\end{cases}$$
se pide:
a) (0,75 puntos) Estudiar su continuidad.
b) (1 punto) Estudiar la existencia de asíntotas de su gráfica y, en su caso, calcularlas.
c) (1,25 puntos) Hallar los extremos relativos y esbozar su gráfica.
~ Dos cocientes unidos con un salto | continuidad limites representacion
> $x=1$ anula el primer denominador, pero ese trozo solo llega hasta 0: ahí no hay asíntota.
## a)
- Por la izquierda de 0, $-6$; por la derecha, $-1$. En el resto los denominadores no se anulan.
= Continua en $\mathbb{R}-\{0\}$; en $x=0$ hay un salto.
## b)
- Hacia $-\infty$: $\frac{2x^2+6}{x-1}=2x+2+\frac8{x-1}$. Hacia $+\infty$, el cociente tiende a 1.
= Oblicua $y=2x+2$ hacia $-\infty$ y horizontal $y=1$ hacia $+\infty$. No hay verticales.
## c)
- Para $x<0$, $f'(x)=\frac{2(x-3)(x+1)}{(x-1)^2}$: positiva antes de $-1$ y negativa entre $-1$ y 0.
- Para $x>0$, $f'(x)=\frac{4x}{(x^2+1)^2}>0$: crece desde $-1$ hacia 1.
= Máximo relativo en $(-1,-4)$. No hay mínimos relativos.
! Dar un mínimo en $x=0$: justo a su izquierda la función vale cerca de $-6$, menos que $f(0)=-1$.
%f 1 | (2*x^2+6)/(x-1) ; -60 ; 0 & (x^2-1)/(x^2+1) ; 0 ; 60 | 2*x+2 ; -60 ; 0 & 1 ; 0 ; 60 | -7 7 -13 4
%f 2 | (2*x^2+6)/(x-1) ; -60 ; 0 & (x^2-1)/(x^2+1) ; 0 ; 60 | | -7 7 -13 4
# 1.15.4
Dadas las matrices
$$A=\M{\alpha \beta \gamma;\gamma 0 \alpha;1 \beta \gamma};\quad X=\M{x;y;z};\quad B=\M{1;0;1};\quad O=\M{0;0;0}$$
se pide:
a) (1,5 puntos) Calcula $\alpha$, $\beta$ y $\gamma$ para que $\M{1;2;3}$ sea solución del sistema $AX=B$.
b) (1 punto) Si $\beta=\gamma=1$, ¿qué condición o condiciones debe cumplir $\alpha$ para que el sistema lineal homogéneo $AX=O$ sea compatible determinado?
c) (0,5 puntos) Si $\alpha=-1$, $\beta=1$ y $\gamma=0$, resuelve el sistema $AX=B$.
~ Una matriz con tres letras | sistemas discusion determinantes
> En a) las incógnitas son las letras: se ponen 1, 2 y 3 en lugar de $x$, $y$, $z$.
## a)
- $\alpha+2\beta+3\gamma=1$, $\gamma+3\alpha=0$ y $1+2\beta+3\gamma=1$.
- De la tercera, $2\beta+3\gamma=0$; con la primera, $\alpha=1$; con la segunda, $\gamma=-3$.
= $\alpha=1$, $\beta=\frac92$, $\gamma=-3$
## b)
- $\D{\alpha 1 1;1 0 \alpha;1 1 1}=\alpha-\alpha^2=\alpha(1-\alpha)$, que tiene que ser distinto de 0.
= $\alpha\neq0$ y $\alpha\neq1$
## c)
- $-x+y=1$, $-z=0$ y $x+y=1$.
= $x=0$, $y=1$, $z=0$
! Pedir en b) que el determinante sea 0: entonces habría infinitas soluciones.
# 2.15.3
Dados el punto $P(1,0,1)$, el plano $\pi\equiv x+5y-6z=1$ y la recta $r:\begin{cases}x=0\\y=0\end{cases}$, se pide:
a) (1 punto) Calcular el punto $P'$ simétrico a $P$ respecto de $\pi$.
b) (1 punto) Hallar la distancia de $P$ a $r$.
c) (1 punto) Calcular el volumen del tetraedro formado por el origen de coordenadas $O(0,0,0)$ y las intersecciones de $\pi$ con los ejes coordenados $OX$, $OY$ y $OZ$.
~ Simétrico, distancia y tetraedro | proyecciones distancias areas-volumenes
> $r$ es el eje $Z$: la distancia de un punto a él se ve en sus coordenadas $x$ e $y$.
## a)
- Perpendicular por $P$: $(1+t,\,5t,\,1-6t)$. En el plano: $62t-5=1$, $t=\frac3{31}$.
- El simétrico corresponde a $2t=\frac6{31}$.
= $P'\left(\frac{37}{31},\frac{30}{31},-\frac5{31}\right)$
## b)
- $\sqrt{1^2+0^2}$.
= $1$ u
## c)
- Los cortes son $(1,0,0)$, $\left(0,\frac15,0\right)$ y $\left(0,0,-\frac16\right)$: $V=\frac16*1*\frac15*\frac16$.
= $\frac1{180}$ u³
! Dar un volumen negativo por el signo de $-\frac16$.
# 3.15.4
a) (1 punto) Sea $f:\mathbb{R}->\mathbb{R}$ una función dos veces derivable. Sabiendo que el punto de abscisa $x=-2$ es un punto de inflexión de la gráfica de $f(x)$ y que la recta de ecuación $y=16x+16$ es tangente a la gráfica de $f(x)$ en dicho punto, determinar: $f(-2)$, $f'(-2)$ y $f''(-2)$
b) (1 punto) Determinar el área de la región acotada limitada por la gráfica de la función $g(x)=x^4+4x^3$ y el eje $OX$.
~ Lo que dice una tangente | derivadas curvatura areas
> La tangente da dos datos: por dónde pasa la función y su pendiente. La inflexión da el tercero.
## a)
- La recta y la curva comparten el punto: $16*(-2)+16=-16$. La pendiente es 16.
- En un punto de inflexión la segunda derivada es 0.
= $f(-2)=-16$, $f'(-2)=16$, $f''(-2)=0$
## b)
- $x^3(x+4)=0$: $x=-4$ y $x=0$. Entre medias, $g$ es negativa.
- $\int_{-4}^0(x^4+4x^3)\,dx=\left[\frac{x^5}5+x^4\right]_{-4}^0=\frac{1024}5-256=-\frac{256}5$.
= $\frac{256}5=51.2$ u²
! Dar el área con signo negativo.
%f 1 | x^4+4*x^3 | | -5 1.6 -32 18
# 3.15.5
Calcular justificadamente:
a) $\displaystyle\lim_{x->0}\frac{1-2x-e^x+\sin(3x)}{x^2}$
b) $\displaystyle\lim_{x->\infty}\frac{(5x^2+2)(x-6)}{(x^2-1)(2x-1)}$
~ Un límite en 0 y otro en el infinito | limites
> En b) no hay que desarrollar: solo cuentan los términos de mayor grado, $5x^2*x$ y $x^2*2x$.
## a)
- L'Hôpital: $\frac{-2-e^x+3\cos(3x)}{2x}$, otra vez $\frac00$.
- Otra vez: $\frac{-e^x-9\sin(3x)}2$.
= $-\frac12$
## b)
- Numerador y denominador son de grado 3, con coeficientes 5 y 2.
= $\frac52$
! Derivar $\sin(3x)$ sin multiplicar por 3.
# 1.15.5
Dada la matriz
$$A=\M{-1 -1 a;-3 2 a;0 a -1}$$
se pide:
a) (1 punto) Hallar el valor o valores de $a$ para que la matriz $A$ tenga inversa.
b) (1 punto) Calcular la matriz inversa $A^{-1}$ de $A$, en el caso $a=2$.
~ Inversa de orden 3 | inversa determinantes
> En la primera columna hay un 0: desarrollar por ella ahorra un menor.
## a)
- $|A|=-(-2-a^2)+3(1-a^2)=5-2a^2$, que se anula si $a^2=\frac52$.
= Tiene inversa si $a\neq\frac{\sqrt{10}}2$ y $a\neq-\frac{\sqrt{10}}2$.
## b)
- $|A|=-3$. Traspuesta de los adjuntos, entre $-3$: $-\frac13\M{-6 3 -6;-3 1 -4;-6 2 -5}$.
= $A^{-1}=\M{2 -1 2;1 -1/3 4/3;2 -2/3 5/3}$
! Quedarse con la raíz positiva y olvidar la negativa.
# 1.15.6
Por la compra de cinco cuadernos, dos rotuladores y tres bolígrafos se han pagado veintidós euros. Si se compran dos cuadernos, un rotulador y seis bolígrafos, el coste es de catorce euros. Se pide:
a) (1 punto) Expresar, en función del precio de un bolígrafo, lo que costaría un cuaderno y lo que costaría un rotulador.
b) (1 punto) Calcular lo que deberíamos pagar si adquirimos ocho cuadernos y tres rotuladores.
~ Dos ecuaciones y tres precios | planteamiento sistemas
> No se pueden saber los tres precios, pero sí el total de b): el bolígrafo desaparece de la cuenta.
## a)
- $5c+2r+3b=22$ y $2c+r+6b=14$. De la segunda, $r=14-2c-6b$.
- En la primera: $c+28-9b=22$.
= Cuaderno: $c=9b-6$. Rotulador: $r=26-24b$
## b)
- $8(9b-6)+3(26-24b)=72b-48+78-72b$.
= 30 €
! Inventar un precio para el bolígrafo: el resultado no depende de él.
# 2.15.4
Dados el plano $\pi\equiv2x-y=2$ y la recta $r\equiv\begin{cases}x=1\\y-2z=2\end{cases}$
a) (1 punto) Estudiar la posición relativa de $r$ y $\pi$.
b) (1 punto) Determinar el plano que contiene a $r$ y es perpendicular a $\pi$.
c) (1 punto) Determinar la recta que pasa por $A(-2,1,0)$, corta a $r$, y es paralela a $\pi$.
~ Una recta con tres condiciones | posiciones planos rectas
> En c) se toma un punto cualquiera de $r$: así ya la corta, y solo queda pedir que sea paralela.
## a)
- $r$: $(1,\,2+2t,\,t)$, de dirección $(0,2,1)$. Con el normal $(2,-1,0)$ da $-2\neq0$.
- $2-(2+2t)=2$: $t=-1$.
= Se cortan en el punto $(1,0,-1)$.
## b)
- Normal: $(0,2,1)\times(2,-1,0)=(1,2,-4)$. Pasa por $(1,2,0)$.
= $x+2y-4z-5=0$
## c)
- De $A$ al punto de $r$ va $(3,\,1+2t,\,t)$. Paralelo a $\pi$: $6-(1+2t)=0$, $t=\frac52$.
- Dirección $\left(3,6,\frac52\right)$, o $(6,12,5)$.
= $(x,y,z)=(-2+6\lambda,\,1+12\lambda,\,5\lambda)$
! Usar el normal de $\pi$ como dirección: daría una perpendicular.
# 3.15.6
Dada la función
$$f(x)=\begin{cases}a+\ln(1-x)&\text{si }x<0\\x^2e^{-x}&\text{si }x>=0\end{cases}$$
(donde $\ln$ denota logaritmo neperiano) se pide:
a) (1 punto) Calcular $\displaystyle\lim_{x->\infty}f(x)$ y $\displaystyle\lim_{x->-\infty}f(x)$.
b) (1 punto) Calcular el valor de $a$, para que $f(x)$ sea continua en todo $\mathbb{R}$.
c) (1 punto) Estudiar la derivabilidad de $f$ y calcular $f'$, donde sea posible.
~ Logaritmo y exponencial | limites continuidad derivabilidad
> Hacia $+\infty$ la exponencial gana a cualquier potencia.
## a)
- $\frac{x^2}{e^x}->0$ (L'Hôpital dos veces). Hacia $-\infty$, $1-x->+\infty$ y su logaritmo también.
= $\displaystyle\lim_{x->\infty}f(x)=0$ y $\displaystyle\lim_{x->-\infty}f(x)=+\infty$
## b)
- Por la izquierda, $a+\ln1=a$; por la derecha, 0.
= $a=0$
## c)
- $f'(x)=\frac{-1}{1-x}$ si $x<0$, y $f'(x)=(2x-x^2)e^{-x}$ si $x>0$.
- En 0, con $a=0$, las derivadas laterales son $-1$ y 0. Con $a\neq0$ ni siquiera es continua.
= Derivable en $\mathbb{R}-\{0\}$, con esas derivadas; en $x=0$ no lo es.
! Derivar $\ln(1-x)$ como $\frac1{1-x}$: falta el signo menos.
%f 1 | ln(1-x) ; -60 ; 0 & x^2*exp(-x) ; 0 ; 60 | | -6 8 -1.4 3
# 1.15.7
Dado el sistema de ecuaciones lineales
$$\begin{cases}x-y+z=1\\y-z=a\\x+y-z=3a^2\end{cases}$$
se pide:
a) (2 puntos) Discutirlo según los valores de $a$.
b) (1 punto) Resolverlo cuando sea posible.
~ El bloque y − z se repite | discusion sistemas
> $y-z$ aparece en las tres ecuaciones: la segunda dice que vale $a$, y las otras dan $x$ de dos maneras.
## a)
- $\D{1 -1 1;0 1 -1;1 1 -1}=0$ y el rango de $A$ es 2.
- Primera más segunda: $x=1+a$. Tercera menos segunda: $x=3a^2-a$. Coinciden si $3a^2-2a-1=0$.
= Compatible indeterminado si $a=1$ o $a=-\frac13$; incompatible en los demás casos.
## b)
- $x=1+a$ e $y=z+a$.
= Si $a=1$: $x=2$, $y=1+\lambda$, $z=\lambda$. Si $a=-\frac13$: $x=\frac23$, $y=-\frac13+\lambda$, $z=\lambda$
! Buscar valores con solución única: el determinante es 0 siempre.
# 2.15.5
Dado el plano $\pi\equiv2x-y+z=1$, se pide:
a) (1 punto) Obtener las rectas que pasan por el origen de coordenadas, son paralelas al plano $\pi$ y cortan al plano $z=0$ con un ángulo de 45 grados.
b) (1 punto) Hallar la ecuación de la esfera de centro el origen $O(0,0,0)$ que es tangente a $\pi$.
~ Rectas con un ángulo pedido | angulos rectas distancias
> Se busca la dirección $(a,b,c)$: ser paralela a $\pi$ da una ecuación y el ángulo, otra.
## a)
- Paralela a $\pi$: $2a-b+c=0$. Ángulo de 45° con $z=0$: $\frac{|c|}{\sqrt{a^2+b^2+c^2}}=\frac{\sqrt2}2$, es decir, $c^2=a^2+b^2$.
- Con $c=b-2a$: $3a^2-4ab=0$, así que $a=0$ o $3a=4b$.
= $(x,y,z)=\lambda(0,1,1)$ y $(x,y,z)=\lambda(4,3,-5)$
## b)
- El radio es la distancia del origen a $\pi$: $\frac1{\sqrt6}$.
= $x^2+y^2+z^2=\frac16$
! Dividir entre $a$ y perder la primera recta.
# 2.15.6
Sean los puntos $A(2,1,0)$ y $B(0,1,-4)$. Se pide:
a) (1 punto) Hallar la ecuación del plano $\pi$ respecto del cual $A$ y $B$ son simétricos.
b) (1 punto) Calcular los puntos situados sobre la recta determinada por $A$ y $B$ que están a $\sqrt6$ unidades de distancia de $P(2,-1,1)$.
~ El plano mediador | planos distancias rectas
> El plano de simetría pasa por el punto medio y es perpendicular al segmento.
## a)
- Punto medio $(1,1,-2)$ y normal $(2,0,4)$, o $(1,0,2)$: $(x-1)+2(z+2)=0$.
= $x+2z+3=0$
## b)
- Puntos de la recta: $(2+t,\,1,\,2t)$. Distancia a $P$ al cuadrado: $t^2+4+(2t-1)^2=6$.
- $5t^2-4t-1=0$: $t=1$ y $t=-\frac15$.
= $(3,1,2)$ y $\left(\frac95,1,-\frac25\right)$
! Igualar la distancia al cuadrado a $\sqrt6$ en vez de a 6.
# 3.15.7
Dada la función $f(x)=\dfrac{mx^3-1}{x^2}$, se pide:
a) (1 punto) Hallar el valor de $m$ para el que $f$ tiene un extremo relativo en $x=1$.
b) (1 punto) Obtener las asíntotas de $f$ para el caso $m=-2$.
c) (1 punto) En el caso $m=-2$, estudiar los intervalos de crecimiento de $f$ y calcular los puntos de corte con los ejes. Esbozar la gráfica de $f$ y sus asíntotas.
~ Una racional partida en dos | monotonia limites representacion
> $f(x)=mx-\frac1{x^2}$: escrita así se deriva de cabeza y la asíntota oblicua ya se ve.
## a)
- $f'(x)=m+\frac2{x^3}$ y $f'(1)=m+2=0$. $f''(x)=-\frac6{x^4}<0$: es un máximo.
= $m=-2$
## b)
- $f(x)=-2x-\frac1{x^2}$. En 0, $f(x)->-\infty$; en el infinito, $\frac1{x^2}->0$.
= Vertical $x=0$ y oblicua $y=-2x$.
## c)
- $f'(x)=\frac{2(1-x^3)}{x^3}$: negativa si $x<0$, positiva entre 0 y 1 y negativa después. $f(1)=-3$.
- $-2x^3-1=0$: $x=-\frac1{\sqrt[3]2}\approx-0.79$. No corta al eje $Y$.
= Crece en $(0,1)$; decrece en $(-\infty,0)$ y $(1,+\infty)$. Corta al eje $X$ en $\left(-\frac1{\sqrt[3]2},0\right)$.
! Unir los dos intervalos en que decrece: entre ellos está la asíntota y el tramo en que crece.
%f 1 | -2*x-1/x^2 | -2*x | -4 4 -11 8
%f 2 | -2*x-1/x^2 | | -4 4 -11 8
# 1.15.8
Sabiendo que la matriz $A=\M{a b c;1 2 3;x y z}$ tiene determinante igual a 10, se pide calcular justificadamente:
a) (1 punto) El determinante de la matriz $\M{2a+b b c;4 2 3;2x+y y z}$.
b) (1 punto) El determinante de la matriz $\M{3x 3y 3z;1 2 3;2a 2b 2c}$.
c) (1 punto) El determinante de la matriz $(BB^t)^3$, donde $B=\M{a+2 b+4 c+6;1 2 3;x y z}$ y $B^t$ es la matriz transpuesta de $B$.
~ Tres determinantes a partir de uno | determinantes
> En cada matriz hay que reconocer las filas o columnas de $A$, sumadas, multiplicadas o cambiadas de sitio.
## a)
- La primera columna es el doble de la primera de $A$ más la segunda. Sumar otra columna no cambia nada; el doble multiplica por 2.
= $20$
## b)
- Salen un 3 de la primera fila y un 2 de la tercera, y las filas primera y tercera están cambiadas: $3*2*(-10)$.
= $-60$
## c)
- La primera fila de $B$ es la de $A$ más el doble de la segunda: $|B|=10$, y $|B^t|=10$.
- $(10*10)^3$.
= $10^6$
! Multiplicar por 2 en c): sumar el doble de otra fila no cambia el determinante.
# 2.15.7
Dados el plano $\pi\equiv5x-3y+4z-10=0$ y la recta $r\equiv\dfrac{x-2}3=\dfrac{y+6}1=\dfrac{z-8}{-3}$, se pide:
a) (1 punto) Hallar la distancia de la recta al plano.
b) (1 punto) Hallar la proyección del punto $P(5,-2,1)$ sobre el plano $\pi$.
c) (1 punto) Hallar la proyección del punto $Q(-1,7,3)$ sobre la recta $r$.
~ Proyectar sobre un plano y sobre una recta | distancias proyecciones
> Sobre un plano se baja por la perpendicular; sobre una recta se busca el punto cuyo vector es perpendicular a ella.
## a)
- $(3,1,-3)*(5,-3,4)=0$: es paralela. Con el punto $(2,-6,8)$: $\frac{|10+18+32-10|}{\sqrt{50}}$.
= $\sqrt{50}=5\sqrt2\approx7.07$ u
## b)
- Perpendicular por $P$: $(5+5t,\,-2-3t,\,1+4t)$. En el plano, $25+50t=0$, $t=-\frac12$.
= $\left(\frac52,-\frac12,-1\right)$
## c)
- Punto de $r$: $(2+3t,\,-6+t,\,8-3t)$. El vector desde $Q$ es $(3+3t,\,-13+t,\,5-3t)$.
- Perpendicular a $r$: $19t-19=0$, $t=1$.
= $(5,-5,5)$
! Calcular la distancia sin comprobar antes que la recta es paralela.
# 3.15.8
Sea $f(x)$ una función con derivada continua tal que $f(0)=1$ y $f'(0)=2$. Se considera la función $g(x)=2(f(x))^2$ y se pide:
a) (1 punto) Hallar la recta tangente a la curva $y=g(x)$ en $x=0$.
b) (1 punto) Calcular $\displaystyle\lim_{x->0}\frac{f(x)-1}{e^{-x}-1}$.
~ Trabajar con los datos de una función | derivadas limites
> De $f$ solo se sabe lo que pasa en 0, y con eso basta para los dos apartados.
## a)
- $g(0)=2$. $g'(x)=4f(x)f'(x)$ y $g'(0)=4*1*2=8$.
= $y=8x+2$
## b)
- Es $\frac00$. L'Hôpital: $\frac{f'(x)}{-e^{-x}}->\frac2{-1}$.
= $-2$
! Derivar $(f(x))^2$ como $2f(x)$, sin multiplicar por $f'(x)$.
# 3.15.9
Calcular:
a) (1 punto) $\displaystyle\int_1^{3/2}\frac{dx}{1-4x^2}$
b) (1 punto) $\displaystyle\lim_{x->1}\left(\frac1{x-1}-\frac1{\ln x}\right)$, donde $\ln$ denota logaritmo neperiano.
~ Fracciones simples y una resta de infinitos | tecnicas-integracion definida limites
> En a) el integrando es negativo en todo el intervalo: el resultado tiene que salir negativo.
## a)
- $\frac1{1-4x^2}=\frac12\left(\frac1{1-2x}+\frac1{1+2x}\right)$, con primitiva $\frac14\ln\left|\frac{1+2x}{1-2x}\right|$.
- En $\frac32$ da $\frac14\ln2$ y en 1, $\frac14\ln3$.
= $\frac14\ln\frac23\approx-0.1014$
## b)
- Juntas: $\frac{\ln x-x+1}{(x-1)\ln x}$, que es $\frac00$.
- L'Hôpital: $\frac{\frac1x-1}{\ln x+\frac{x-1}x}=\frac{1-x}{x\ln x+x-1}$. Otra vez: $\frac{-1}{\ln x+2}$.
= $-\frac12$
! Dar 0 en b): $\infty-\infty$ es una indeterminación.
%f 0 | 1/(1-4*x^2) | | .6 2.4 -1 .4
%area 0 1 1.5 ln(2/3)/4
`);
