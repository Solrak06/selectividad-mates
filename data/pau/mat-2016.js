PAU('mat', String.raw`
# 1.17.8
a) (1 punto) Determine, si es posible, los parámetros $\alpha$ y $\beta$ de modo que se verifique la igualdad:
$$\alpha\M{3 -4;5 -1}+\beta\M{1 0;2 1}^2=\M{3 -8;-2 -5}$$
b) (1 punto) Determine los posibles valores de $\lambda$ para que el rango de la matriz $A$ sea 2, donde
$$A=\lambda\M{2 2;1 3}+\M{1 0;0 1}$$
~ Una igualdad de matrices y un rango | matrices rango determinantes
> Hay cuatro ecuaciones y dos incógnitas: dos sirven para despejar y las otras dos, para comprobar.
## a)
- $\M{1 0;2 1}^2=\M{1 0;4 1}$.
- Primera fila: $-4\alpha=-8$ y $3\alpha+\beta=3$, así que $\alpha=2$ y $\beta=-3$.
- Segunda fila: $5*2-3*4=-2$ y $-2-3=-5$. Se cumplen.
= $\alpha=2$, $\beta=-3$
## b)
- $A=\M{2\lambda+1 2\lambda;\lambda 3\lambda+1}$ y $|A|=(2\lambda+1)(3\lambda+1)-2\lambda^2=4\lambda^2+5\lambda+1$.
- Se anula en $\lambda=-1$ y en $\lambda=-\frac14$.
= Cualquier valor salvo $\lambda=-1$ y $\lambda=-\frac14$.
! Elevar al cuadrado cada número: en la matriz aparece un 4 por casualidad, pero el procedimiento está mal.
# 1.17.9
Cierta fundación ha destinado 247000 euros para la dotación de 115 becas de estudios. El importe de cada beca es de 3000 euros, si el estudiante cursa un grado universitario; de 2000 euros, si cursa formación profesional y de 1500 euros, si realiza estudios de postgrado. Sabiendo que la fundación ha concedido doble número de becas de formación profesional que de postgrado, ¿cuántas becas ha concedido a cada nivel de estudios?
~ Un reparto de becas | planteamiento sistemas
> Como las de formación profesional son el doble que las de postgrado, todo se escribe con las de postgrado.
- $x$, $y$, $z$: becas de grado, de formación profesional y de postgrado. $x+y+z=115$, $y=2z$ y $3000x+2000y+1500z=247000$.
- $x=115-3z$. Dividiendo la del dinero entre 500: $6x+4y+3z=494$.
- $690-18z+8z+3z=494$: $7z=196$ y $z=28$.
= 31 de grado, 56 de formación profesional y 28 de postgrado.
! Escribir $2y=z$.
# 2.17.10
Dadas las rectas $r\equiv\begin{cases}x-2z-1=0\\x+y+z-4=0\end{cases}$ y $s\equiv\{(2+\lambda,\,1-3\lambda,\,\lambda);\ \lambda\in\mathbb{R}\}$
a) (1 punto) Obtener la recta que pasa por el punto $P(1,0,5)$ y corta perpendicularmente a $r$.
b) (1 punto) Obtener el plano que contiene a la recta $r$ y es paralelo a $s$.
c) (1 punto) Hallar la distancia entre las rectas $r$ y $s$.
~ Perpendicular que corta, plano paralelo y distancia | rectas planos distancias
> El plano de b) sirve para c): la distancia entre las rectas es la de cualquier punto de $s$ a ese plano.
## a)
- $r$: $(1+2t,\,3-3t,\,t)$. Se busca el punto $Q$ de $r$ con $\vec{PQ}=(2t,\,3-3t,\,t-5)$ perpendicular a $(2,-3,1)$.
- $4t-9+9t+t-5=0$ da $t=1$: $Q(3,0,1)$ y $\vec{PQ}=(2,0,-4)$.
= $(x,y,z)=(1+\lambda,\,0,\,5-2\lambda)$
## b)
- $(2,-3,1)\times(1,-3,1)=(0,-1,-3)$ y pasa por $(1,3,0)$.
= $y+3z-3=0$
## c)
- Del punto $(2,1,0)$ de $s$ al plano: $\frac{|1-3|}{\sqrt{10}}$.
= $\frac{\sqrt{10}}5\approx0.63$
! Dar en a) una recta perpendicular a $r$ que no la corta: hay infinitas.
# 3.17.9
Dada la función $f(x)=(6-x)e^{x/3}$, se pide:
a) (1 punto) Determinar su dominio, asíntotas y cortes con los ejes.
b) (1 punto) Calcular su derivada, intervalos de crecimiento y decrecimiento y extremos relativos.
c) (1 punto) Determinar el área del triángulo que forman los ejes coordenados con la tangente a la curva $y=f(x)$ en el punto $x=0$.
~ Estudio de una exponencial y un triángulo | limites monotonia derivadas
> Hacia la izquierda la exponencial se hace cero y arrastra al polinomio; hacia la derecha las dos partes crecen y manda el signo.
## a)
- $\lim_{x->-\infty}\frac{6-x}{e^{-x/3}}$: L'Hôpital, $\frac{-1}{-\frac13e^{-x/3}}->0$. Hacia $+\infty$ el límite es $-\infty$.
- $f(0)=6$ y $f(x)=0$ solo en $x=6$.
= Dominio $\mathbb{R}$; horizontal $y=0$, solo hacia $-\infty$; cortes en $(0,6)$ y $(6,0)$.
## b)
- $f'(x)=-e^{x/3}+\frac{6-x}3e^{x/3}=\frac{3-x}3e^{x/3}$.
= Crece en $(-\infty,3)$ y decrece en $(3,+\infty)$. Máximo relativo en $(3,3e)$.
## c)
- $f(0)=6$ y $f'(0)=1$: la tangente es $y=x+6$, que corta a los ejes en $(0,6)$ y $(-6,0)$.
= $\frac{6*6}2=18$ u²
! Olvidar el $\frac13$ al derivar $e^{x/3}$.
%f 1 | (6-x)*exp(x/3) | | -11 8 -4 10
%f 2 | (6-x)*exp(x/3) | x+6 | -8 7 -3 10
# 1.17.10
Dado el sistema de ecuaciones siguiente:
$$\begin{cases}2x+(a-1)y-2z=a\\2x+y-az=2\\-x+y+z=1-a\end{cases}$$
se pide:
a) (2 puntos) Discutirlo según los valores de $a$.
b) (1 punto) Resolverlo cuando sea posible.
~ Discutir y resolver con el parámetro dentro | discusion sistemas
> «Cuando sea posible» son dos respuestas: una con $a$ en las fórmulas y otra para el caso indeterminado.
## a)
- $|A|=\D{2 a-1 -2;2 1 -a;-1 1 1}=a^2-a-2=(a-2)(a+1)$.
- Si $a=2$: las dos primeras ecuaciones son iguales.
- Si $a=-1$: la primera es $x-y-z=-\frac12$ y la tercera, $x-y-z=-2$.
= Determinado si $a\neq2$ y $a\neq-1$; indeterminado si $a=2$; incompatible si $a=-1$.
## b)
- Cramer: el determinante de $x$ es $a(a-2)(a+1)$ y el de $y$, $-(a-2)^2$. Así, $x=a$ e $y=\frac{2-a}{a+1}$.
- En la tercera, $z=1-a+x-y=1-y=\frac{2a-1}{a+1}$.
- Si $a=2$: $2x+y-2z=2$ y $-x+y+z=-1$. Restando, $3x-3z=3$: $x=1+z$ e $y=0$.
= Si $a\neq2$ y $a\neq-1$: $x=a$, $y=\frac{2-a}{a+1}$, $z=\frac{2a-1}{a+1}$. Si $a=2$: $x=1+\lambda$, $y=0$, $z=\lambda$.
! Resolver solo un caso y olvidar el otro.
# 2.17.11
Sea $\pi$ el plano que contiene a los puntos $A(0,2,1)$, $B(1,0,1)$ y $C(-1,-2,-1)$. Calcule el volumen del tetraedro que forma el origen de coordenadas con los puntos de intersección de $\pi$ con cada uno de los ejes coordenados.
~ El tetraedro que un plano corta en los ejes | planos areas-volumenes
> Con los vértices en los ejes, el volumen es la sexta parte del producto de las tres longitudes.
- $\vec{AB}\times\vec{AC}=(1,-2,0)\times(-1,-4,-2)=(4,2,-6)$. Plano: $2x+y-3z+1=0$.
- Con dos coordenadas nulas: $\left(-\frac12,0,0\right)$, $(0,-1,0)$ y $\left(0,0,\frac13\right)$.
- $V=\frac16*\frac12*1*\frac13$.
= $\frac1{36}$ u³
! Calcular el tetraedro de vértices $O$, $A$, $B$ y $C$, que es otro.
# 2.17.12
Dado el plano $\pi\equiv3x+3y+z-9=0$, se pide:
a) (1 punto) Determinar la ecuación del plano perpendicular a $\pi$ que contiene al eje $OX$.
b) (1 punto) Determinar el punto del plano $\pi$ más cercano al origen de coordenadas.
~ Plano perpendicular y punto más cercano | planos proyecciones distancias
> El punto más cercano a $O$ es el pie de la perpendicular: la proyección del origen.
## a)
- El plano contiene las direcciones $(1,0,0)$ y $(3,3,1)$: $(1,0,0)\times(3,3,1)=(0,-1,3)$. Pasa por el origen.
= $y-3z=0$
## b)
- Perpendicular desde $O$: $(3t,3t,t)$. $9t+9t+t=9$ da $t=\frac9{19}$.
= $\left(\frac{27}{19},\frac{27}{19},\frac9{19}\right)$
! Tomar $(3,3,1)$ como normal del plano de a): es una dirección contenida en él.
# 3.17.10
Dada la función
$$f(x)=\begin{cases}\dfrac1{5-x}&\text{si }x<=0\\\dfrac1{5+x}&\text{si }x>0\end{cases}$$
se pide:
a) (1 punto) Estudiar la continuidad de $f$ y determinar sus asíntotas.
b) (1 punto) Estudiar la derivabilidad de $f$ y calcular $f'(x)$ donde sea posible.
c) (1 punto) Calcular $\displaystyle\int_{-1}^1f(x)\,dx$.
~ Una función simétrica con un pico | continuidad derivabilidad limites definida
> Los denominadores se anulan en 5 y en $-5$, pero cada uno queda fuera de su trozo: no molestan.
## a)
- En 0 los dos trozos valen $\frac15$. En $\pm\infty$ los denominadores crecen y $f$ tiende a 0.
= Continua en $\mathbb{R}$; horizontal $y=0$ por los dos lados; no hay verticales.
## b)
- $f'(x)=\begin{cases}\frac1{(5-x)^2}&\text{si }x<0\\-\frac1{(5+x)^2}&\text{si }x>0\end{cases}$. En 0 saldría $\frac1{25}$ por la izquierda y $-\frac1{25}$ por la derecha.
= Derivable en $\mathbb{R}-\{0\}$.
## c)
- $\left[-\ln(5-x)\right]_{-1}^0+\left[\ln(5+x)\right]_0^1=(\ln6-\ln5)+(\ln6-\ln5)$.
= $2\ln\frac65\approx0.365$
! Poner asíntotas verticales en $x=5$ y $x=-5$.
%f 1 | 1/(5-x) ; -30 ; 0 & 1/(5+x) ; 0 ; 30 | | -14 14 -.06 .26
# 1.17.1
Dado el sistema de ecuaciones lineales:
$$\begin{cases}x+2y+kz=1\\2x+4y+z=3\\kx+2y-z=3\end{cases}$$
se pide:
a) (2 puntos) Discutirlo según los valores de $k$.
b) (0,5 puntos) Resolverlo en el caso $k=2$.
c) (0,5 puntos) Resolverlo en el caso $k=1$.
~ Discusión con dos valores especiales | discusion sistemas
> El doble de la primera ecuación menos la segunda deja solo $z$: $(2k-1)z=-1$.
## a)
- $|A|=\D{1 2 k;2 4 1;k 2 -1}=-4k^2+6k-2=-2(2k-1)(k-1)$.
- Si $k=\frac12$: $(2k-1)z=-1$ queda $0=-1$.
- Si $k=1$: $z=-1$ y las tres ecuaciones se reducen a $x+2y=2$.
= Determinado si $k\neq1$ y $k\neq\frac12$; indeterminado si $k=1$; incompatible si $k=\frac12$.
## b)
- $3z=-1$, $z=-\frac13$. Quedan $x+2y=\frac53$ y $2x+2y=\frac83$: $x=1$.
= $x=1$, $y=\frac13$, $z=-\frac13$
## c)
- $x=2-2y$.
= $x=2-2\lambda$, $y=\lambda$, $z=-1$
! Dejar $z$ libre en c): es $y$ la que puede valer cualquier cosa.
# 2.17.1
Dados el plano $\pi\equiv x+2y-z=5$ y la recta $r\equiv\begin{cases}x+y-2z=1\\2x+y-z=2\end{cases}$ se pide:
a) (1 punto) Determinar la ecuación del plano que contiene a la recta $r$ y pasa por el punto $P(1,0,1)$.
b) (1 punto) Hallar la ecuación de la recta que es perpendicular al plano $\pi$ y pasa por el punto $Q(2,1,1)$.
~ Un plano y una recta | planos rectas
> Para un plano hacen falta un punto y dos direcciones: la de $r$ y la que une $r$ con $P$.
## a)
- $r$: $(1-t,\,3t,\,t)$, con punto $(1,0,0)$ y dirección $(-1,3,1)$. Hasta $P$: $(0,0,1)$.
- $(-1,3,1)\times(0,0,1)=(3,1,0)$.
= $3x+y-3=0$
## b)
- La dirección es el normal de $\pi$: $(1,2,-1)$.
= $(x,y,z)=(2+\lambda,\,1+2\lambda,\,1-\lambda)$
! Usar el plano $\pi$ en a): no interviene.
# 2.17.2
Dados los puntos $P(1,1,3)$ y $Q(0,1,1)$, se pide:
a) (1 punto) Hallar todos los puntos $R$ que equidistan de $P$ y $Q$. Describir dicho conjunto de puntos.
b) (1 punto) Hallar los puntos $S$ contenidos en la recta que pasa por $P$ y $Q$ que verifiquen que $d(P,S)=2d(Q,S)$.
~ Equidistar y estar al doble de distancia | distancias planos rectas
> En b) hay dos puntos: uno entre $P$ y $Q$ y otro por fuera, más allá de $Q$.
## a)
- $(x-1)^2+(y-1)^2+(z-3)^2=x^2+(y-1)^2+(z-1)^2$: se van los cuadrados y queda $-2x-4z+9=0$.
= El plano $2x+4z-9=0$, perpendicular al segmento $PQ$ por su punto medio.
## b)
- Recta: $S=Q+t\,\vec{QP}=(t,\,1,\,1+2t)$, con $Q$ en $t=0$ y $P$ en $t=1$.
- $|t-1|=2|t|$: $t=\frac13$ o $t=-1$.
= $\left(\frac13,1,\frac53\right)$ y $(-1,1,-1)$
! Dar solo el punto que está entre los dos.
# 3.17.1
Dada la función $f(x)=2x^2-\dfrac{x^3}3$, se pide:
a) (0,75 puntos) Hallar los intervalos de crecimiento y decrecimiento de $f(x)$.
b) (0,5 puntos) Determinar las coordenadas de sus extremos relativos.
c) (0,75 puntos) El valor máximo que puede tener la pendiente de una recta tangente a la gráfica de $f(x)$.
d) (1 punto) El volumen del cuerpo de revolución que se obtiene al girar la gráfica de la función en torno al eje $OX$, entre los puntos de corte de la misma con dicho eje.
~ Un polinomio, su pendiente y un volumen | monotonia derivadas definida
> La pendiente es $f'(x)$: en c) se busca el máximo de la derivada, no el de la función.
## a)
- $f'(x)=4x-x^2=x(4-x)$.
= Crece en $(0,4)$; decrece en $(-\infty,0)$ y $(4,+\infty)$.
## b)
- $f(0)=0$ y $f(4)=32-\frac{64}3=\frac{32}3$.
= Mínimo relativo en $(0,0)$ y máximo relativo en $\left(4,\frac{32}3\right)$.
## c)
- $f''(x)=4-2x=0$ en $x=2$, y $f'$ es una parábola hacia abajo: ahí está su máximo.
= $f'(2)=4$
## d)
- $x^2\left(2-\frac x3\right)=0$ da $x=0$ y $x=6$. $V=\pi\int_0^6f(x)^2\,dx$.
- $\pi\int_0^6\left(4x^4-\frac{4x^5}3+\frac{x^6}9\right)dx=\pi\left[\frac{4x^5}5-\frac{2x^6}9+\frac{x^7}{63}\right]_0^6$.
= $\frac{10368\pi}{35}\approx930.6$ u³
! Integrar $f$ y elevar después: el cuadrado va dentro de la integral.
%f 1 | 2*x^2-x^3/3 | | -2.6 7.4 -5 13
%f 2 | 2*x^2-x^3/3 | 4*x-8/3 | -2.6 7.4 -8 16
# 1.17.2
Dadas las matrices
$$M=\M{1 2 0;2 1 0;0 0 3},\quad I=\M{1 0 0;0 1 0;0 0 1},\quad X=\M{x;y;z},\quad O=\M{0;0;0}$$
se pide:
a) (1 punto) Calcular el valor o valores de $\lambda$ que hacen que el determinante de la matriz $M-\lambda I$ sea igual a 0.
b) (1 punto) Para $\lambda=-1$, resolver el sistema de ecuaciones lineales: $(M-\lambda I)X=O$.
~ Un determinante con $\lambda$ en la diagonal | determinantes sistemas
> Los ceros de la tercera fila dejan un determinante $2\times2$: no conviene desarrollar un polinomio de grado 3.
## a)
- $\D{1-\lambda 2 0;2 1-\lambda 0;0 0 3-\lambda}=(3-\lambda)\left((1-\lambda)^2-4\right)$.
- $(1-\lambda)^2=4$ da $1-\lambda=\pm2$: $\lambda=-1$ o $\lambda=3$.
= $\lambda=-1$ y $\lambda=3$ (doble)
## b)
- $M+I=\M{2 2 0;2 2 0;0 0 4}$: $2x+2y=0$ y $4z=0$.
= $x=-t$, $y=t$, $z=0$
! Restar 1 en vez de sumarlo: con $\lambda=-1$, $M-\lambda I=M+I$.
# 1.17.3
Dadas las matrices:
$$A=\M{1 0 0;-1 2 3;0 1 2},\quad B=\M{0 0 1;0 1 0;1 0 0},\quad I=\M{1 0 0;0 1 0;0 0 1}$$
resolver la ecuación matricial $AX+3B=B(A^t+3I)$, donde $A^t$ denota la matriz transpuesta de $A$.
~ Una ecuación que se simplifica sola | ecmatriciales inversa
> Al quitar el paréntesis aparece $3B$ en los dos lados y se va.
- $AX+3B=BA^t+3B$, así que $AX=BA^t$ y $X=A^{-1}BA^t$.
- $|A|=1$ y $A^{-1}=\M{1 0 0;2 2 -3;-1 -1 2}$.
- Multiplicar por $B$ a la izquierda intercambia las filas 1 y 3: $BA^t=\M{0 3 2;0 2 1;1 -1 0}$.
= $X=\M{0 3 2;-3 13 6;2 -7 -3}$
! Escribir $X=BA^tA^{-1}$.
# 2.17.3
Dados los planos
$$\pi_1\equiv3x+4y-5z-7=0,\quad\pi_2\equiv x-2y+z-3=0$$
se pide:
a) (1 punto) Hallar un vector unitario cuya dirección sea paralela a los planos $\pi_1$ y $\pi_2$.
b) (1 punto) Hallar la distancia del punto $P(3,-1,2)$ al plano $\pi_1$.
c) (1 punto) Hallar el coseno del ángulo que forman los planos $\pi_1$ y $\pi_2$.
~ Vector unitario, distancia y ángulo | productos distancias angulos
> Una dirección paralela a los dos planos es perpendicular a los dos normales.
## a)
- $(3,4,-5)\times(1,-2,1)=(-6,-8,-10)$, paralelo a $(3,4,5)$, de módulo $\sqrt{50}=5\sqrt2$.
= $\frac1{5\sqrt2}(3,4,5)$ (también vale su opuesto)
## b)
- $\frac{|9-4-10-7|}{\sqrt{50}}=\frac{12}{5\sqrt2}$.
= $\frac{6\sqrt2}5\approx1.70$
## c)
- $\frac{|3-8-5|}{\sqrt{50}*\sqrt6}=\frac{10}{\sqrt{300}}$.
= $\frac{\sqrt3}3\approx0.577$
! Dar $(3,4,5)$ sin dividir entre su módulo: no es unitario.
# 3.17.2
Dada la función:
$$f(x)=\begin{cases}|x|&\text{si }x<1\\xe^{1-x}&\text{si }x>=1\end{cases}$$
se pide:
a) (1,5 puntos) Estudiar su continuidad y derivabilidad y calcular la función derivada $f'$ donde sea posible.
b) (0,5 puntos) Calcular $\displaystyle\int_{-1}^1f(x)\,dx$.
c) (1 punto) Calcular $\displaystyle\int_1^2f(x)\,dx$.
~ Valor absoluto y exponencial | continuidad derivabilidad tecnicas-integracion
> El valor absoluto esconde un segundo punto de cambio: en 0 hay un pico.
## a)
- En 1: $|1|=1$ y $1*e^0=1$. Es continua en todo $\mathbb{R}$.
- En 0 las derivadas laterales son $-1$ y 1. En 1, por la izquierda 1 y por la derecha $(1-1)e^0=0$.
= Continua en $\mathbb{R}$ y derivable en $\mathbb{R}-\{0,1\}$, con $f'(x)=\begin{cases}-1&\text{si }x<0\\1&\text{si }0<x<1\\(1-x)e^{1-x}&\text{si }x>1\end{cases}$
## b)
- Son dos triángulos de base 1 y altura 1.
= $1$
## c)
- Por partes, $\int xe^{1-x}\,dx=-(x+1)e^{1-x}$. Entre 1 y 2: $-3e^{-1}+2$.
= $2-\frac3e\approx0.896$
! Integrar $|x|$ como $\frac{x^2}2$ de $-1$ a 1: daría 0.
%f 0 | abs(x) ; -9 ; 1 & x*exp(1-x) ; 1 ; 9 | | -2 5 -.5 2.2
# 1.17.4
a) (1,5 puntos) Despeje $X$ en la ecuación matricial $X(CD)^{-1}=A+X(D^{-1}C^{-1}-B)$, siendo $A$, $B$, $C$, $D$ matrices cuadradas invertibles. Exprese $X$ de la forma más simple posible.
b) (1,5 puntos) Para $A=\M{2 0 -1;1 0 1;2 1 1}$ y $B=\M{1 1 -1;-1 0 1;1 1 1}$ determine la matriz $Y$ tal que $YB=A$.
~ Despejar con letras y con números | ecmatriciales inversa
> $(CD)^{-1}=D^{-1}C^{-1}$: el mismo término está en los dos lados y desaparece.
## a)
- $XD^{-1}C^{-1}=A+XD^{-1}C^{-1}-XB$, luego $XB=A$.
= $X=AB^{-1}$
## b)
- $|B|=2$ y $B^{-1}=\frac12\M{-1 -2 1;2 2 0;-1 0 1}$. $Y=AB^{-1}$.
= $Y=\frac12\M{-1 -4 1;-2 -2 2;-1 -2 3}$
! Creer que $(CD)^{-1}$ es $C^{-1}D^{-1}$: el orden se invierte.
# 2.17.4
Dados los planos $\pi_1\equiv ax+y-z+1=0$ y $\pi_2\equiv x+ay+z-2=0$, determine, en caso de que existan, el valor o posibles valores del parámetro $a$, para cada uno de los siguientes supuestos:
a) (0,5 puntos) Que $\pi_1$ y $\pi_2$ sean paralelos.
b) (0,5 puntos) Que $\pi_1$ y $\pi_2$ sean perpendiculares.
c) (1 punto) Que la recta intersección de $\pi_1$ y $\pi_2$ sea perpendicular al plano $x=y$.
~ Dos planos con parámetro | planos posiciones productos
> Todo se decide con los normales $(a,1,-1)$ y $(1,a,1)$.
## a)
- Proporcionales: $\frac a1=\frac1a=\frac{-1}1$, que solo se cumple con $a=-1$. Los términos 1 y $-2$ no guardan esa proporción: no coinciden.
= $a=-1$
## b)
- $(a,1,-1)*(1,a,1)=2a-1=0$.
= $a=\frac12$
## c)
- Dirección de la recta: $(a,1,-1)\times(1,a,1)=(a+1)(1,-1,a-1)$. El normal de $x-y=0$ es $(1,-1,0)$.
- Son paralelos si $a-1=0$. Con $a=-1$ no hay recta.
= $a=1$
! Tomar $a=1$ en a): $\frac a1=\frac1a$ se cumple, pero falta la tercera coordenada.
# 2.17.5
Dado el punto $P(2,1,-1)$, determine el punto simétrico de $P$ respecto al plano que pasa por los puntos $A(0,2,-1)$; $B(1,-3,0)$ y $C(2,1,1)$.
~ Simétrico respecto a un plano dado por tres puntos | proyecciones planos
> Tres pasos: el plano, la perpendicular desde $P$ y el doble del recorrido.
- $\vec{AB}\times\vec{AC}=(1,-5,1)\times(2,-1,2)=(-9,0,9)$: normal $(1,0,-1)$ y plano $x-z=1$.
- Perpendicular por $P$: $(2+t,\,1,\,-1-t)$. $3+2t=1$ da $t=-1$; el simétrico está con $t=-2$.
= $P'(0,1,1)$
! Parar en $(1,1,0)$: es el punto del plano, a mitad de camino.
# 3.17.3
Dada la función:
$$f(x)=\begin{cases}\dfrac{\ln(1-x)}{1-x}&\text{si }x<0\\xe^{-x}&\text{si }x>=0\end{cases}$$
se pide:
a) (1 punto) Estudiar la continuidad de $f$ y calcular $\displaystyle\lim_{x->-\infty}f(x)$.
b) (0,5 puntos) Calcular la recta tangente a la curva $y=f(x)$, en $x=2$.
c) (1,5 puntos) Calcular $\displaystyle\int_{-1}^1f(x)\,dx$.
~ Continuidad, tangente e integral por trozos | continuidad derivadas tecnicas-integracion
> $\frac1{1-x}$ es, salvo el signo, la derivada de $\ln(1-x)$: la primera integral sale sola.
## a)
- Si $x<0$, $1-x>1$: no hay problemas. En 0, $\frac{\ln1}1=0$ y $0*e^0=0$.
- $\lim_{x->-\infty}\frac{\ln(1-x)}{1-x}$: L'Hôpital, $\frac{-1/(1-x)}{-1}=\frac1{1-x}->0$.
= Continua en $\mathbb{R}$; el límite es 0.
## b)
- $f'(x)=(1-x)e^{-x}$: $f(2)=2e^{-2}$ y $f'(2)=-e^{-2}$.
= $y=-e^{-2}(x-4)$, es decir, $y=\frac{4-x}{e^2}$
## c)
- $\int_{-1}^0=\left[-\frac{\ln^2(1-x)}2\right]_{-1}^0=\frac{\ln^22}2$. $\int_0^1xe^{-x}\,dx=\left[-(x+1)e^{-x}\right]_0^1=1-\frac2e$.
= $\frac{\ln^22}2+1-\frac2e\approx0.504$
! Confundir $\ln^22$ con $\ln4$: es $(\ln2)^2$.
%f 1 | ln(1-x)/(1-x) ; -40 ; 0 & x*exp(-x) ; 0 ; 40 | (4-x)/exp(2) | -4 7 -.5 .9
# 1.17.5
Dado el sistema de ecuaciones lineales:
$$\begin{cases}3x+y+mz=1\\x-y+2z=-2\\5x+(m+1)y+2z=4\end{cases}$$
se pide:
a) (2 puntos) Discutirlo según los valores de $m$.
b) (0,5 puntos) Resolverlo en el caso $m=0$.
c) (0,5 puntos) Resolverlo en el caso $m=2$.
~ Discusión con dos valores opuestos | discusion sistemas
> Los dos valores que anulan el determinante son 2 y $-2$, pero se comportan de forma distinta.
## a)
- $|A|=\D{3 1 m;1 -1 2;5 m+1 2}=m^2-4$.
- Si $m=2$: el doble de la primera menos la segunda es la tercera, también en los términos.
- Si $m=-2$: primera más segunda da $4x=-1$; tercera menos segunda, $4x=6$.
= Determinado si $m\neq2$ y $m\neq-2$; indeterminado si $m=2$; incompatible si $m=-2$.
## b)
- Tercera menos segunda: $4x+2y=6$, $2x+y=3$. Con $3x+y=1$: $x=-2$ e $y=7$.
- $2z=-2-x+y=7$.
= $x=-2$, $y=7$, $z=\frac72$
## c)
- Primera más segunda: $4x+4z=-1$. $y=x+2z+2$.
= $x=-\frac14-\lambda$, $y=\frac74+\lambda$, $z=\lambda$
! No comprobar los términos independientes al decir que una ecuación sale de las otras.
# 2.17.6
Se consideran los puntos $A(0,5,3)$, $B(0,6,4)$, $C(2,4,2)$ y $D(2,3,1)$ y se pide:
a) (1 punto) Comprobar que los cuatro puntos son coplanarios y que el polígono $ABCD$ es un paralelogramo.
b) (1 punto) Calcular el área de dicho paralelogramo.
c) (1 punto) Determinar el lugar geométrico de los puntos $P$ cuya proyección sobre el plano $ABCD$ es el punto medio del paralelogramo.
~ Un paralelogramo en el espacio | vectores areas-volumenes rectas
> Si $\vec{AB}=\vec{DC}$, los cuatro puntos están en un mismo plano y además forman un paralelogramo: una comprobación vale por dos.
## a)
- $\vec{AB}=(0,1,1)$ y $\vec{DC}=(0,1,1)$. $\vec{AD}=(2,-2,-2)$ no es proporcional a ellos.
= Son coplanarios y $ABCD$ es un paralelogramo.
## b)
- $\vec{AB}\times\vec{AD}=(0,2,-2)$.
= $\sqrt8=2\sqrt2\approx2.83$ u²
## c)
- Punto medio de $AC$: $\left(1,\frac92,\frac52\right)$. Los puntos están en la perpendicular al plano por él, de dirección $(0,1,-1)$.
= La recta $(x,y,z)=\left(1,\,\frac92+\lambda,\,\frac52-\lambda\right)$
! Comparar $\vec{AB}$ con $\vec{CD}$: en un paralelogramo $ABCD$ son opuestos.
# 3.17.5
Estudie la continuidad y la derivabilidad en $x=0$ y en $x=1$ de $f(x)=\begin{cases}0&\text{si }x<=0\\|x\ln x|&\text{si }x>0\end{cases}$, donde $\ln$ denota el logaritmo neperiano.
~ Un valor absoluto que cambia en 1 | continuidad derivabilidad limites
> $\ln x$ es negativo antes de 1 y positivo después: el valor absoluto cambia la fórmula en ese punto.
- $|x\ln x|=-x\ln x$ si $0<x<1$ y $x\ln x$ si $x>=1$.
- En 0: $\lim_{x->0^+}\frac{\ln x}{1/x}=\lim\frac{1/x}{-1/x^2}=\lim(-x)=0=f(0)$. Continua.
- Derivada en 0 por la derecha: $\lim\frac{-x\ln x}x=\lim(-\ln x)=+\infty$. No existe.
- En 1: $f(1)=0$ y los dos trozos valen 0. Derivadas: $-(\ln x+1)->-1$ y $\ln x+1->1$.
= Es continua en los dos puntos y no es derivable en ninguno.
! Sustituir $x=0$ en $-(\ln x+1)$ y decir que «no existe» sin hacer el límite del cociente.
%f 0 | 0 ; -9 ; 0 & abs(x*ln(x)) ; .000001 ; 9 | | -.8 2 -.2 1.2
# 3.17.4
a) (1 punto) Determine el polinomio $f(x)$, sabiendo que $f'''(x)=12$, para todo $x\in\mathbb{R}$ y además verifica: $f(1)=3$; $f'(1)=1$; $f''(1)=4$.
b) (1 punto) Determine el polinomio $g(x)$, sabiendo que $g''(x)=6$, para todo $x\in\mathbb{R}$ y que además verifica:
$$\int_0^1g(x)\,dx=5;\quad\int_0^2g(x)\,dx=14$$
~ Reconstruir polinomios | integrales definida
> Cada integral trae una constante, y cada dato sirve para hallar una.
## a)
- $f''(x)=12x+c$ y $f''(1)=4$: $c=-8$.
- $f'(x)=6x^2-8x+d$ y $f'(1)=1$: $d=3$.
- $f(x)=2x^3-4x^2+3x+k$ y $f(1)=3$: $k=2$.
= $f(x)=2x^3-4x^2+3x+2$
## b)
- $g(x)=3x^2+bx+c$, con primitiva $x^3+\frac b2x^2+cx$.
- $1+\frac b2+c=5$ y $8+2b+2c=14$, es decir, $\frac b2+c=4$ y $b+c=3$: $b=-2$ y $c=5$.
= $g(x)=3x^2-2x+5$
! Poner una sola constante al final en vez de una en cada paso.
# 1.17.6
Dadas las matrices $A=\M{-1 0 2;0 a 0;0 0 1}$ y $B=\M{1 2 0;0 2 -2;1 5 -1}$, se pide:
a) (1 punto) Determinar los valores del parámetro $a$, para que se verifique la igualdad $A^2=I$, siendo $I$ la matriz identidad de orden 3.
b) (1,5 puntos) Para $a=2$, resolver la ecuación matricial $AXA^{-1}=B$.
c) (0,5 puntos) Calcular el determinante de la matriz $(2B)^{-1}$.
~ Potencia, ecuación y determinante | potencias ecmatriciales determinantes
> Para dejar sola la $X$ hay que quitar $A$ por la izquierda y $A^{-1}$ por la derecha: $X=A^{-1}BA$.
## a)
- $A^2=\M{1 0 0;0 a^2 0;0 0 1}$.
= $a=1$ o $a=-1$
## b)
- $A^{-1}=\M{-1 0 2;0 1/2 0;0 0 1}$ y $A^{-1}B=\M{1 8 -2;0 1 -1;1 5 -1}$.
= $X=A^{-1}BA=\M{-1 16 0;0 2 -1;-1 10 1}$
## c)
- $|B|=8-4=4$ y $|2B|=2^3*4=32$.
= $\frac1{32}$
! Sacar un solo 2 de $|2B|$: son tres filas, sale $2^3$.
# 2.17.7
Dadas las rectas $r_1\equiv\begin{cases}x=z-1\\y=2-3z\end{cases}$ y $r_2\equiv\begin{cases}x=4+5z\\y=4z-3\end{cases}$, se pide:
a) (1,5 puntos) Estudiar su posición relativa y hallar la distancia entre ellas.
b) (1,5 puntos) Hallar la recta que pasa por el origen de coordenadas y corta a $r_1$ y a $r_2$.
~ Una recta que corta a otras dos | posiciones distancias rectas
> La recta de b) está a la vez en el plano de $O$ y $r_1$ y en el de $O$ y $r_2$: es su intersección.
## a)
- $r_1$: $(-1,2,0)$ y $(1,-3,1)$. $r_2$: $(4,-3,0)$ y $(5,4,1)$.
- $(1,-3,1)\times(5,4,1)=(-7,4,19)$ y $(5,-5,0)*(-7,4,19)=-55\neq0$.
= Se cruzan, a distancia $\frac{55}{\sqrt{426}}\approx2.66$.
## b)
- Plano de $O$ y $r_1$: normal $(-1,2,0)\times(1,-3,1)=(2,1,1)$. Plano de $O$ y $r_2$: normal $(4,-3,0)\times(5,4,1)=(-3,-4,31)$.
- Dirección: $(2,1,1)\times(3,4,-31)=(-35,65,5)$, paralela a $(-7,13,1)$.
= $(x,y,z)=(-7\lambda,\,13\lambda,\,\lambda)$, que corta a $r_1$ con $\lambda=\frac18$ y a $r_2$ con $\lambda=-\frac13$
! Usar el producto vectorial de las dos direcciones: da la perpendicular común, que no pasa por $O$.
# 3.17.6
Los estudiantes de un centro docente han organizado una rifa benéfica, con la que pretenden recaudar fondos para una ONG. Han decidido sortear un ordenador portátil, que les cuesta 600 euros. Quieren fijar el precio de la papeleta, de modo que la recaudación sea máxima. Saben que si el precio de cada una es 2 euros, venderían 5000 papeletas, pero que, por cada euro de incremento en dicho precio, venderán 500 papeletas menos. ¿A qué precio deben vender la papeleta?
Si el único gasto que tienen es la compra del ordenador, ¿cuánto dinero podrán donar a la ONG?
~ El precio de una rifa | optimizacion
> También se puede tomar como variable el precio $p$: las papeletas son $5000-500(p-2)=6000-500p$.
- $R(p)=p(6000-500p)=6000p-500p^2$.
- $R'(p)=6000-1000p=0$ da $p=6$, y $R''(p)=-1000<0$: es un máximo.
- $R(6)=6*3000=18000$. Se restan los 600 € del ordenador.
= A 6 € la papeleta; podrán donar 17400 €.
! Restar 500 papeletas por cada euro del precio y no por cada euro de subida.
%f 0 | 6000*x-500*x^2 ; 0 ; 12 | | -1 13 -2500 21000
# 3.17.7
Se consideran las funciones $f(x)=2+x-x^2$ y $g(x)=\dfrac2{x+1}$, definida para $x\neq-1$. Se pide:
a) (1,5 puntos) Hallar el área del recinto del primer cuadrante limitado por las curvas $y=f(x)$ e $y=g(x)$.
b) (0,5 puntos) Calcular $\displaystyle\lim_{x->-1}f(x)g(x)$.
~ Área entre una parábola y una hipérbola | areas limites
> $2+x-x^2=(2-x)(x+1)$: el factor $x+1$ ayuda en los dos apartados.
## a)
- $(2+x-x^2)(x+1)=2$ da $3x-x^3=0$: $x=0$ y $x=\pm\sqrt3$. En el primer cuadrante, de 0 a $\sqrt3$.
- En $x=1$, $f=2$ y $g=1$: la parábola va por encima.
- $\left[2x+\frac{x^2}2-\frac{x^3}3-2\ln(x+1)\right]_0^{\sqrt3}=2\sqrt3+\frac32-\sqrt3-2\ln(1+\sqrt3)$.
= $\sqrt3+\frac32-2\ln(1+\sqrt3)\approx1.22$ u²
## b)
- $f(x)g(x)=\frac{2(2-x)(x+1)}{x+1}=2(2-x)$.
= $6$
! Quedarse en $0*\infty$ sin simplificar.
%f 0 | 2+x-x^2 | 2/(x+1) | -.8 2.6 -.6 3.4
%area 0 0 sqrt(3) sqrt(3)+3/2-2*ln(1+sqrt(3))
# 1.17.7
Dado el sistema de ecuaciones lineales:
$$\begin{cases}ax-y+z=0\\x+y+az=0\\ax+4y+2z=a\end{cases}$$
se pide:
a) (2 puntos) Discutirlo según los valores del parámetro $a$.
b) (0,5 puntos) Resolverlo, si es posible, para $a=1$.
c) (0,5 puntos) Resolverlo, si es posible, para $a=-1$.
~ Discusión con un valor fraccionario | discusion sistemas
> Con $a=-1$ las dos primeras ecuaciones son la misma con el signo cambiado: se ve antes de hacer cuentas.
## a)
- $|A|=\D{a -1 1;1 1 a;a 4 2}=-5a^2+a+6=-(5a-6)(a+1)$.
- Si $a=-1$: la segunda ecuación es la primera cambiada de signo.
- Si $a=\frac65$: la suma de las dos primeras da $z=-x$, y de ahí $y=\frac x5$. La tercera queda $0=\frac65$.
= Determinado si $a\neq-1$ y $a\neq\frac65$; indeterminado si $a=-1$; incompatible si $a=\frac65$.
## b)
- Restando las dos primeras, $y=0$ y $x=-z$. En la tercera, $-z+2z=1$.
= $x=-1$, $y=0$, $z=1$
## c)
- $z=x+y$. En $-x+4y+2z=-1$: $x+6y=-1$.
= $x=-1-6\lambda$, $y=\lambda$, $z=-1-5\lambda$
! Olvidar que el término independiente de la tercera ecuación también es $a$.
# 2.17.8
Dados el plano $\pi\equiv x-y+2z+3=0$, el punto $A(1,1,3)$ y la recta $r\equiv x=y-2=\dfrac z2$, se pide:
a) (1 punto) Hallar la distancia del punto $A$ a la recta $r$.
b) (1 punto) Hallar la proyección del punto $A$ sobre el plano $\pi$.
~ Distancia a una recta y proyección en un plano | distancias proyecciones
> Un punto y una dirección de $r$ se leen en la ecuación: $(0,2,0)$ y $(1,1,2)$.
## a)
- $(1,-1,3)\times(1,1,2)=(-5,1,2)$: $\frac{\sqrt{30}}{\sqrt6}$.
= $\sqrt5\approx2.24$
## b)
- Perpendicular: $(1+t,\,1-t,\,3+2t)$. $9+6t=0$ da $t=-\frac32$.
= $\left(-\frac12,\frac52,0\right)$
! Tomar $(0,-2,0)$ como punto de la recta: $y-2=0$ es $y=2$.
# 2.17.9
Dada una recta $r$ cuyo vector director es $\vec v=(a,b,c)$ con $a,b,c>0$, se pide:
a) (1,5 puntos) Si $r$ forma un ángulo de $\frac\pi3$ con el eje $OX$ y de $\frac\pi4$ con el eje $OY$, determinar el ángulo que forma la recta con el eje $OZ$.
b) (0,5 puntos) Si $\vec v=(1,5,3)$, hallar la ecuación del plano perpendicular a la recta y que contiene al punto $A(3,0,1)$.
~ Los ángulos con los tres ejes | angulos planos
> Los cosenos de los ángulos con los ejes son las coordenadas del vector unitario: sus cuadrados suman 1.
## a)
- $\cos^2\frac\pi3+\cos^2\frac\pi4+\cos^2\gamma=1$: $\frac14+\frac12+\cos^2\gamma=1$.
- $\cos\gamma=\frac12$, positivo porque $c>0$.
= $\gamma=\frac\pi3$
## b)
- Normal $(1,5,3)$: $x+5y+3z=3+0+3$.
= $x+5y+3z-6=0$
! Restar los ángulos como si sumaran $\pi$: eso pasa en un triángulo, no con los ejes.
# 3.17.8
Dada la función $f(x)=\begin{cases}\dfrac9{2x-4}+2x-1&\text{si }x\neq2\\0&\text{si }x=2\end{cases}$, se pide:
a) (1 punto) Hallar las asíntotas de la curva $y=f(x)$.
b) (1 punto) Determinar los posibles extremos relativos y puntos de inflexión de $y=f(x)$.
c) (1 punto) Calcular $\displaystyle\int_{-1}^1f(x)\,dx$.
~ Asíntotas, extremos e integral | limites monotonia curvatura definida
> La fórmula ya viene dividida: recta más una fracción que tiende a 0. La oblicua se lee sin calcular.
## a)
- En $x=2$ la fracción tiende a $\pm\infty$, aunque la función valga 0 en ese punto. $\frac9{2x-4}->0$ en el infinito.
= Vertical $x=2$; oblicua $y=2x-1$; no hay horizontales.
## b)
- $f'(x)=2-\frac{18}{(2x-4)^2}=0$ da $2x-4=\pm3$: $x=\frac12$ y $x=\frac72$.
- $f''(x)=\frac{72}{(2x-4)^3}$: negativa en $\frac12$ y positiva en $\frac72$. No se anula nunca.
= Máximo relativo en $\left(\frac12,-3\right)$ y mínimo relativo en $\left(\frac72,9\right)$. No hay puntos de inflexión.
## c)
- $\left[\frac92\ln|2x-4|+x^2-x\right]_{-1}^1=\frac92\ln2-\left(\frac92\ln6+2\right)$.
= $-2-\frac92\ln3\approx-6.94$
! Dar $x=2$ como punto de inflexión porque ahí cambia la curvatura: la función no es continua.
%f 1 | 9/(2*x-4)+2*x-1 | 2*x-1 | -4 8 -14 20
`);
