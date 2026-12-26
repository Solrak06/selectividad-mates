PAU('mat', String.raw`
# 1.12.5
Calcular el rango de la matriz
$$A=\M{1 3 -2;-1 1 a;2 0 -a;a+2 0 a}$$
según los valores del parámetro $a$.
~ Un rango que no depende de la letra | rango determinantes
> Con cuatro filas hay varios menores de orden 3: para el rango 3 basta con que uno no se anule.
- Filas 1, 2 y 3: $\D{1 3 -2;-1 1 a;2 0 -a}=2a+4$, que solo se anula en $a=-2$.
- Si $a=-2$, con las filas 1, 2 y 4: $\D{1 3 -2;-1 1 -2;0 0 -2}=-8\neq0$.
= El rango es 3 para cualquier valor de $a$.
! Decir que con $a=-2$ el rango baja a 2 sin mirar los demás menores.
# 1.12.6
Dada la matriz
$$M=\M{\sin{x} \cos{x} 0;\cos{x} -\sin{x} 0;0 0 1}$$
se pide:
a) (0,5 puntos) Calcular el determinante de la matriz $M$.
b) (1 punto) Hallar la matriz $M^2$.
c) (0,5 puntos) Hallar la matriz $M^{25}$.
~ Una matriz con senos y cosenos | determinantes potencias
> $\sin^2x+\cos^2x=1$ aparece en todas las cuentas.
## a)
- Por la tercera fila: $-\sin^2x-\cos^2x$.
= $|M|=-1$
## b)
- La diagonal da $\sin^2x+\cos^2x=1$; fuera de ella, $\sin x\cos x-\cos x\sin x=0$.
= $M^2=I$
## c)
- $25=2*12+1$: $M^{25}=(M^2)^{12}*M=I*M$.
= $M^{25}=M$
! Elevar cada elemento de la matriz.
# 2.12.7
Dados los planos
$$\pi_1:2x+3y+z-1=0;\quad\pi_2:2x+y-3z-1=0,$$
y la recta
$$r:\frac{x-1}2=y+1=\frac{z+2}2;$$
se pide:
a) (1 punto) El punto o puntos de $r$ que equidistan de $\pi_1$ y $\pi_2$.
b) (1 punto) El volumen del tetraedro que $\pi_1$ forma con los planos coordenados $XY$, $XZ$ e $YZ$.
c) (1 punto) La proyección ortogonal de $r$ sobre el plano $\pi_2$.
~ Distancias, volumen y proyección | distancias areas-volumenes proyecciones
> Los dos normales miden lo mismo, $\sqrt{14}$: al igualar distancias se simplifican.
## a)
- Punto de $r$: $(1+2t,\,-1+t,\,-2+2t)$. En $\pi_1$ da $9t-4$ y en $\pi_2$, $6-t$.
- $9t-4=6-t$: $t=1$. $9t-4=t-6$: $t=-\frac14$.
= $(3,0,0)$ y $\left(\frac12,-\frac54,-\frac52\right)$
## b)
- $\pi_1$ corta a los ejes en $\frac12$, $\frac13$ y 1: $\frac16*\frac12*\frac13*1$.
= $\frac1{36}$ u³
## c)
- La proyección es el corte de $\pi_2$ con el plano que contiene a $r$ y es perpendicular a $\pi_2$.
- Su normal: $(2,1,2)\times(2,1,-3)=(-5,10,0)$. Pasa por $(1,-1,-2)$: $x-2y-3=0$.
= $\begin{cases}x-2y-3=0\\2x+y-3z-1=0\end{cases}$
! Dar en a) un solo punto por quitar mal el valor absoluto.
# 3.12.7
a) (1 punto) Calcular los límites: $\displaystyle\lim_{x->-\infty}\frac2{4+e^{-(x+1)}}$, $\displaystyle\lim_{x->+\infty}\frac2{4+e^{-(x+1)}}$
b) (1 punto) Calcular la integral: $\displaystyle\int_0^1\frac x{1+3x^2}\,dx$
c) (1 punto) Hallar el dominio de definición de la función $f(x)=\sqrt{x^2+9x+14}$. Hallar el conjunto de puntos en los que la función $f$ tiene derivada.
~ Límites, un logaritmo y un dominio | limites definida derivabilidad
> Una raíz cuadrada existe cuando lo de dentro es 0, pero ahí no tiene derivada.
## a)
- Hacia $-\infty$, $e^{-(x+1)}->+\infty$. Hacia $+\infty$, $e^{-(x+1)}->0$.
= $0$ y $\frac12$
## b)
- La derivada de $1+3x^2$ es $6x$: $\frac16\left[\ln(1+3x^2)\right]_0^1=\frac{\ln4}6$.
= $\frac{\ln2}3\approx0.2310$
## c)
- $x^2+9x+14=(x+2)(x+7)>=0$. $f'(x)=\frac{2x+9}{2\sqrt{x^2+9x+14}}$ pide que lo de dentro no sea 0.
= Dominio $(-\infty,-7]\cup[-2,+\infty)$; tiene derivada en $(-\infty,-7)\cup(-2,+\infty)$.
! Dar el mismo conjunto para la función y para su derivada.
%f 2 | sqrt(x^2+9*x+14) ; -60 ; -7 & sqrt(x^2+9*x+14) ; -2 ; 60 | | -14 5 -2 9
# 1.12.7
Dado el sistema de ecuaciones lineales
$$\begin{cases}2x+4y=4k\\-k^3x+k^2y+kz=0\\x+ky=k^2\end{cases}$$
se pide:
a) (2 puntos) Discutirlo en función del valor del parámetro $k$.
b) (0,5 puntos) Resolver el sistema para $k=1$.
c) (0,5 puntos) Resolver el sistema para $k=2$.
~ Un sistema que siempre tiene solución | discusion sistemas
> La $z$ solo está en la segunda ecuación, multiplicada por $k$: con $k=0$ se queda libre.
## a)
- Por la columna de la $z$: $|A|=-k\D{2 4;1 k}=-2k(k-2)$.
- Si $k=0$: $x+2y=0$ y $x=0$, y la segunda es $0=0$.
- Si $k=2$: la primera es el doble de la tercera.
= Determinado si $k\neq0$ y $k\neq2$; indeterminado si $k=0$ o $k=2$.
## b)
- $x+2y=2$ y $x+y=1$: $y=1$, $x=0$. De la segunda, $z=x-y$.
= $x=0$, $y=1$, $z=-1$
## c)
- $x=4-2y$, y en la segunda, $z=4x-2y=16-10y$.
= $x=4-2\lambda$, $y=\lambda$, $z=16-10\lambda$
! Dividir la segunda ecuación entre $k$ sin apartar el caso $k=0$.
# 2.12.8
Dado el punto $P(0,1,1)$ y las rectas:
$$r:\frac{x-1}2=\frac{y+1}1=\frac z{-1},\quad s:\begin{cases}x=0\\y=0\end{cases}$$
se pide:
a) (1,5 puntos) Determinar las coordenadas del punto simétrico de $P$ respecto a $r$.
b) (1,5 puntos) Determinar la recta que pasa por el punto $P$, tiene dirección perpendicular a la recta $r$ y corta a la recta $s$.
~ Un simétrico y una recta a medida | proyecciones rectas productos
> $s$ es el eje $Z$: el punto de corte de b) es $(0,0,c)$, con una sola letra por encontrar.
## a)
- Punto de $r$: $(1+2t,\,-1+t,\,-t)$. El vector desde $P$, por $(2,1,-1)$: $6t+1=0$, $t=-\frac16$.
- $M\left(\frac23,-\frac76,\frac16\right)$ y $P'=2M-P$.
= $P'\left(\frac43,-\frac{10}3,-\frac23\right)$
## b)
- De $P$ a $(0,0,c)$: $(0,-1,c-1)*(2,1,-1)=-c=0$. Pasa por el origen.
= $\begin{cases}x=0\\y=z\end{cases}$
! Pedir en b) que corte también a $r$: solo tiene que ser perpendicular.
# 3.12.8
Dada la función
$$f(x)=\begin{cases}e^{1/x}&\text{si }x<0\\k&\text{si }x=0\\\dfrac{\cos x-1}{\sin x}&\text{si }x>0\end{cases}$$
hallar el valor de $k$ para que $f$ sea continua en $x=0$. Justificar la respuesta.
~ Dos límites que se encuentran en 0 | continuidad limites
> Por la izquierda, $\frac1x->-\infty$: la exponencial se va a 0, no a infinito.
- Por la izquierda: $e^{1/x}->0$.
- Por la derecha, L'Hôpital: $\frac{-\sin x}{\cos x}->0$.
- Los dos límites coinciden: $f(0)$ tiene que valer lo mismo.
= $k=0$
! Escribir que $e^{1/x}->+\infty$ sin mirar el signo de $x$.
%f 0 | exp(1/x) ; -60 ; -0.001 & (cos(x)-1)/sin(x) ; 0.001 ; 3 | | -6 3 -4 1.6
# 3.12.9
a) (1 punto) Hallar el área del recinto limitado por la gráfica de $f(x)=-\sin x$ y el eje $OX$ entre las abscisas $x=0$ y $x=2\pi$.
b) (1 punto) Hallar el volumen del sólido de revolución que se obtiene al hacer girar la gráfica de $f(x)=-\sin x$ alrededor del eje $OX$ entre las abscisas $x=0$ y $x=2\pi$.
~ Área y volumen con un seno | areas definida
> En el área hay que partir en $\pi$, donde cambia el signo; en el volumen no, porque se eleva al cuadrado.
## a)
- $\int_0^\pi\sin x\,dx=2$, y la otra mitad es igual.
= $4$ u²
## b)
- $V=\pi\int_0^{2\pi}\sin^2x\,dx=\pi\int_0^{2\pi}\frac{1-\cos2x}2\,dx=\pi*\pi$.
= $\pi^2\approx9.8696$ u³
! Integrar de 0 a $2\pi$ de una vez: el área saldría 0.
%f 0 | -sin(x) ; 0 ; 2*pi | | -.6 7 -1.6 1.6
# 1.12.1
Dado el sistema:
$$\begin{cases}\lambda x+\lambda z=2\\x+\lambda y-z=1\\x+3y+z=2\lambda\end{cases}$$
se pide:
a) (1,5 puntos) Discutir el sistema según los valores del parámetro $\lambda$
b) (1,5 puntos) Resolver el sistema para $\lambda=1$.
~ Una discusión de un solo valor | discusion sistemas
> $\lambda$ multiplica a toda la parte izquierda de la primera ecuación: con $\lambda=0$ queda $0=2$.
## a)
- $|A|=\D{\lambda 0 \lambda;1 \lambda -1;1 3 1}=\lambda(\lambda+3)+\lambda(3-\lambda)=6\lambda$.
= Determinado si $\lambda\neq0$; incompatible si $\lambda=0$.
## b)
- $x+z=2$ y $x+3y+z=2$: $y=0$. Con $x-z=1$, $2x=3$.
= $x=\frac32$, $y=0$, $z=\frac12$
! Decir que con $\lambda=0$ hay infinitas soluciones por ver una fila de ceros en $A$.
# 2.12.1
Dadas las rectas:
$$r\equiv\frac{x+1}2=\frac y1=\frac{z+1}1,\quad s\equiv\frac{x-5}2=\frac{y-4}1=\frac z1$$
se pide:
a) (1 punto) Estudiar la posición relativa de las rectas $r$ y $s$.
b) (1 punto) Determinar la ecuación del plano $\pi$ que contiene a las rectas $r$ y $s$.
~ El plano de dos rectas paralelas | posiciones planos
> Con dos rectas paralelas, sus direcciones no bastan para el plano: hace falta el vector que une un punto de cada una.
## a)
- Misma dirección, $(2,1,1)$. De $(-1,0,-1)$ a $(5,4,0)$ va $(6,4,1)$, que no es proporcional.
= Son paralelas y distintas.
## b)
- $(2,1,1)\times(6,4,1)=(-3,4,2)$. Pasa por $(-1,0,-1)$.
= $3x-4y-2z+1=0$
! Multiplicar las dos direcciones iguales: el producto vectorial da 0.
# 2.12.2
Dados los planos $\alpha\equiv2x+y+2z+1=0$ y $\beta\equiv x-2y+6z=0$, se pide:
a) (1 punto) Obtener las ecuaciones paramétricas de la recta $r$ determinada por la intersección de $\alpha$ con $\beta$.
b) (1 punto) Determinar el plano $\gamma$ que es paralelo al plano $\alpha$ y pasa por el punto $(\sqrt2,1,0)$
~ Un corte y un paralelo | rectas planos
> La dirección de la recta es perpendicular a los dos normales: su producto vectorial.
## a)
- $(2,1,2)\times(1,-2,6)=(10,-10,-5)$, o $(2,-2,-1)$.
- Con $z=0$: $x=2y$ y $5y=-1$. Punto $\left(-\frac25,-\frac15,0\right)$.
= $x=-\frac25+2t$, $y=-\frac15-2t$, $z=-t$
## b)
- $2x+y+2z+D=0$, con $2\sqrt2+1+D=0$.
= $2x+y+2z-1-2\sqrt2=0$
! Olvidar el paréntesis y escribir $D=-2\sqrt2+1$.
# 3.12.1
Dada la función:
$$f(x)=\frac{x-1}{(x+1)^2}$$
se pide:
a) (1,5 puntos) Obtener, si existen, los máximos y mínimos relativos, y las asíntotas.
b) (1,5 puntos) Calcular el área del recinto acotado comprendido entre la gráfica de $f$, el eje $OX$ y las rectas $x=0$, $x=3$.
~ Dos logaritmos que se cancelan | monotonia limites areas tecnicas-integracion
> La función se anula en 1, dentro del intervalo: hay que partir la integral ahí.
## a)
- $f'(x)=\frac{(x+1)-2(x-1)}{(x+1)^3}=\frac{3-x}{(x+1)^3}$: positiva entre $-1$ y 3 y negativa fuera.
- En $-1$ el numerador vale $-2$: la función baja a $-\infty$ por los dos lados. En el infinito tiende a 0.
= Máximo relativo en $\left(3,\frac18\right)$; no hay mínimos. Asíntotas $x=-1$ e $y=0$.
## b)
- $\frac{x-1}{(x+1)^2}=\frac1{x+1}-\frac2{(x+1)^2}$. Primitiva: $\ln(x+1)+\frac2{x+1}$.
- $\int_0^1f=\ln2-1$, negativa, e $\int_1^3f=\ln2-\frac12$. Área: $(1-\ln2)+\left(\ln2-\frac12\right)$.
= $\frac12$ u²
! Integrar de 0 a 3 sin partir: da $2\ln2-\frac32$, que es negativo.
%f 0 | (x-1)/(x+1)^2 | | -7 11 -4 1
%f 1 | (x-1)/(x+1)^2 ; -0.99 ; 60 | | -.6 4 -1.8 .8
# 1.12.2
Dadas las matrices:
$$A=\M{2 -1 -1;1 0 -1;-2 2 3},\quad I=\M{1 0 0;0 1 0;0 0 1}$$
Se pide:
a) (1 punto) Calcular $A^2-4A+3I$
b) (1 punto) Demostrar que la matriz inversa $A^{-1}$ de $A$ es $\frac13(4I-A)$.
c) (1 punto) Hallar la matriz inversa de la matriz $A-2I$.
~ La inversa que sale de una igualdad | potencias inversa
> El resultado de a) contiene los otros dos: basta con reordenarlo.
## a)
- $A^2=\M{5 -4 -4;4 -3 -4;-8 8 9}$ y $4A=\M{8 -4 -4;4 0 -4;-8 8 12}$.
= La matriz nula: $A^2-4A+3I=0$.
## b)
- De a), $4A-A^2=3I$: $A(4I-A)=3I$ y $(4I-A)A=3I$. Dividiendo entre 3, $A*\frac13(4I-A)=I$.
= Queda demostrado: $A^{-1}=\frac13(4I-A)$.
## c)
- $(A-2I)^2=A^2-4A+4I=(A^2-4A+3I)+I=I$: es su propia inversa.
= $(A-2I)^{-1}=A-2I=\M{0 -1 -1;1 -2 -1;-2 2 1}$
! Escribir $(A-2I)^{-1}=A^{-1}-\frac12I$: la inversa de una resta no se reparte.
# 2.12.3
Dados los puntos $A(1,-3,0)$, $B(3,1,-2)$, $C(7,2,3)$, $D(5,-2,5)$ y $E(1,0,2)$, se pide:
a) (1 punto) Demostrar que los puntos $A$, $B$, $C$ y $D$ son coplanarios.
b) (1 punto) Demostrar que el polígono $ABCD$ es un paralelogramo y calcular su área.
c) (1 punto) Hallar la distancia del punto $E$ al plano $\pi$ determinado por los puntos $A$, $B$, $C$ y $D$
~ Un paralelogramo en el espacio | productos areas-volumenes distancias
> $\overrightarrow{AB}=\overrightarrow{DC}$ demuestra las dos primeras cosas a la vez.
## a)
- $\overrightarrow{AB}=(2,4,-2)$, $\overrightarrow{AC}=(6,5,3)$ y $\overrightarrow{AD}=(4,1,5)$: $\overrightarrow{AC}=\overrightarrow{AB}+\overrightarrow{AD}$.
= Los tres vectores son dependientes: los cuatro puntos están en un plano.
## b)
- $\overrightarrow{DC}=(2,4,-2)=\overrightarrow{AB}$: dos lados opuestos iguales y paralelos.
- $\overrightarrow{AB}\times\overrightarrow{AD}=(22,-18,-14)$, de módulo $\sqrt{1004}$.
= Es un paralelogramo, de área $2\sqrt{251}\approx31.69$ u².
## c)
- $\pi$: $11x-9y-7z-38=0$. $\frac{|11-14-38|}{\sqrt{251}}$.
= $\frac{41}{\sqrt{251}}\approx2.59$ u
! Tomar $\overrightarrow{AB}$ y $\overrightarrow{AC}$ como lados: $AC$ es una diagonal.
# 3.12.2
Calcular los siguientes límites:
a) (1 punto) $\displaystyle\lim_{x->0^+}xe^{1/x}$
b) (1 punto) $\displaystyle\lim_{x->0}\frac{\sqrt{1+\tan x}-\sqrt{1-\tan x}}x$
~ Dos indeterminaciones | limites
> En a), escribir el producto como cociente: $\frac{e^{1/x}}{1/x}$.
## a)
- Es $0*\infty$. Con $u=\frac1x->+\infty$: $\frac{e^u}u$, y por L'Hôpital, $\frac{e^u}1->+\infty$.
= $+\infty$
## b)
- Por el conjugado: $\frac{2\tan x}{x\left(\sqrt{1+\tan x}+\sqrt{1-\tan x}\right)}$. $\frac{\tan x}x->1$ y el paréntesis tiende a 2.
= $1$
! Responder 0 en a) porque un factor tiende a 0.
# 3.12.3
Dada la función $f(x)=\frac12-\sin x$, calcular el área del recinto acotado comprendido entre la gráfica de $f$, el eje $OX$ y las rectas $x=0$, $x=\frac\pi2$.
~ Partir donde el seno vale un medio | areas definida
> $\sin x=\frac12$ en $x=\frac\pi6$: antes la función es positiva y después, negativa.
- Primitiva: $\frac x2+\cos x$.
- $\int_0^{\pi/6}f=\frac\pi{12}+\frac{\sqrt3}2-1$ e $\int_{\pi/6}^{\pi/2}f=\frac\pi4-\frac\pi{12}-\frac{\sqrt3}2=\frac\pi6-\frac{\sqrt3}2$, negativa.
- Área: $\left(\frac\pi{12}+\frac{\sqrt3}2-1\right)+\left(\frac{\sqrt3}2-\frac\pi6\right)$.
= $\sqrt3-1-\frac\pi{12}\approx0.4703$ u²
! Integrar de 0 a $\frac\pi2$ sin partir.
%f 0 | 1/2-sin(x) | | -.4 2 -.9 .9
# 1.12.3
Dada la matriz:
$$A=\M{2a -2 a^2;-1 a -1;2 1 a}$$
Se pide:
a) (1 punto) Calcular el rango de $A$ en función de los valores de $a$.
b) (1 punto) En el caso de $a=2$, discutir el sistema $A\M{x;y;z}=\M{2;1;b}$ en función de los valores de $b$, y resolverlo cuando sea posible.
c) (1 punto) En el caso de $a=1$, resolver el sistema $A\M{x;y;z}=\M{-1;2;2}$
~ Rango y dos sistemas con la misma matriz | rango discusion sistemas
> Con $a=2$ la primera columna y la tercera son iguales: $x$ y $z$ van siempre juntas, como $x+z$.
## a)
- $|A|=2a(a^2+1)+2(2-a)-a^2(1+2a)=4-a^2$.
- En $a=\pm2$ el menor $\D{2a -2;-1 a}=2a^2-2=6\neq0$.
= Rango 3 si $a\neq2$ y $a\neq-2$; rango 2 si $a=2$ o $a=-2$.
## b)
- $4x-2y+4z=2$ y $-x+2y-z=1$: sumadas, $x+z=1$, y de ahí $y=1$.
- La tercera: $2(x+z)+y=3$, que tiene que ser $b$.
= Si $b\neq3$, incompatible. Si $b=3$, $x=1-\lambda$, $y=1$, $z=\lambda$
## c)
- $2x-2y+z=-1$ más dos veces $-x+y-z=2$: $-z=3$. Quedan $y=x-1$ y $2x+y=5$.
= $x=2$, $y=1$, $z=-3$
! Contestar en b) solo la discusión y no escribir la solución.
# 2.12.4
a) (1,5 puntos) Hallar el volumen del tetraedro que tiene un vértice en el origen y los otros tres vértices en las intersecciones de las rectas
$$r_1\equiv x=y=z,\quad r_2\equiv\begin{cases}y=0\\z=0\end{cases},\quad r_3\equiv\begin{cases}x=0\\z=0\end{cases}$$
con el plano $\pi\equiv2x+3y+7z=24$.
b) (1,5 puntos) Hallar la recta $s$ que corta perpendicularmente a las rectas
$$r_4\equiv\frac{x+1}1=\frac{y-5}2=\frac{z+1}{-2},\quad r_5\equiv\frac x2=\frac{y+1}3=\frac{z-1}{-1}$$
~ Un tetraedro y una perpendicular común | areas-volumenes rectas productos
> En b), el vector que une un punto de cada recta tiene que ser perpendicular a las dos direcciones: dos ecuaciones, dos parámetros.
## a)
- $r_1$: $12x=24$, $(2,2,2)$. $r_2$: $(12,0,0)$. $r_3$: $(0,8,0)$.
- $\frac16\left|\D{2 2 2;12 0 0;0 8 0}\right|=\frac{192}6$.
= $32$ u³
## b)
- $P(-1+t,\,5+2t,\,-1-2t)$ y $Q(2u,\,-1+3u,\,1-u)$.
- $\overrightarrow{PQ}$ por $(1,2,-2)$: $10u-9t=15$. Por $(2,3,-1)$: $14u-10t=18$. $u=\frac6{13}$, $t=-\frac{15}{13}$.
- $Q\left(\frac{12}{13},\frac5{13},\frac7{13}\right)$ y $\overrightarrow{PQ}=\frac{10}{13}(4,-3,-1)$.
= $s$: $(x,y,z)=\left(\frac{12}{13}+4\lambda,\,\frac5{13}-3\lambda,\,\frac7{13}-\lambda\right)$
! Dar solo la dirección, $(4,-3,-1)$, con un punto cualquiera de una de las rectas.
# 3.12.4
Se pide:
a) (1 punto) Calcular la integral $\displaystyle\int_1^3x\sqrt{4+5x^2}\,dx$.
b) (1 punto) Hallar los valores mínimo y máximo absolutos de la función $f(x)=\sqrt{12-3x^2}$.
~ Una raíz para integrar y otra para acotar | tecnicas-integracion definida optimizacion
> $x$ es, salvo un número, la derivada de $4+5x^2$: la integral es inmediata.
## a)
- $\frac1{10}\int10x(4+5x^2)^{1/2}dx=\frac{(4+5x^2)^{3/2}}{15}$. En 3, $49^{3/2}=343$; en 1, $9^{3/2}=27$.
= $\frac{316}{15}\approx21.0667$
## b)
- Dominio: $12-3x^2>=0$, es decir, $[-2,2]$. Lo de dentro es máximo en $x=0$ y vale 0 en los bordes.
= Mínimo 0, en $x=\pm2$; máximo $2\sqrt3$, en $x=0$.
! Olvidar los bordes del dominio: ahí la derivada no existe, pero está el mínimo.
%f 1 | sqrt(12-3*x^2) ; -2 ; 2 | | -3 3 -.8 4.2
# 3.12.5
Se pide:
a) (1 punto) Calcular el siguiente límite:
$$\lim_{x->\infty}\frac{\sqrt x}{\sqrt{x+\sqrt x}}$$
b) (1 punto) Demostrar que la ecuación $4x^5+3x+m=0$ sólo tiene una raíz real, cualquiera que sea el número $m$. Justificar la respuesta indicando qué teoremas se usan.
~ Un límite con raíces y una raíz única | limites teoremas
> Para «una sola raíz» hacen falta dos cosas: que haya una (Bolzano) y que no haya dos (Rolle).
## a)
- $\sqrt{\frac x{x+\sqrt x}}=\sqrt{\frac1{1+\frac1{\sqrt x}}}$.
= $1$
## b)
- $f(x)=4x^5+3x+m$ es continua, tiende a $-\infty$ por un lado y a $+\infty$ por el otro: cambia de signo y, por Bolzano, tiene al menos una raíz.
- Si tuviera dos, por Rolle $f'(x)=20x^4+3$ se anularía entre ellas, y es siempre mayor o igual que 3.
= Tiene exactamente una raíz real, para cualquier $m$.
! Usar solo Bolzano: asegura que hay alguna raíz, no que sea única.
# 1.12.4
a) (1,5 puntos) Discutir el sistema de ecuaciones $AX=B$, donde
$$A=\M{0 1 m-1;0 m-1 1;m-2 0 0},\quad X=\M{x;y;z},\quad B=\M{m;m;m+2}$$
según los valores de $m$.
b) (1,5 puntos) Resolver el sistema en los casos $m=0$ y $m=1$.
~ Un sistema partido en dos | discusion sistemas
> La tercera ecuación solo tiene $x$ y las otras dos, solo $y$ y $z$: son dos problemas separados.
## a)
- $|A|=(m-2)\D{1 m-1;m-1 1}=(m-2)*m(2-m)=-m(m-2)^2$.
- Si $m=0$: $y-z=0$ y $-y+z=0$ son la misma, y $-2x=2$.
- Si $m=2$: la tercera es $0=4$.
= Determinado si $m\neq0$ y $m\neq2$; indeterminado si $m=0$; incompatible si $m=2$.
## b)
- $m=0$: $x=-1$ e $y=z$. $m=1$: $y=1$, $z=1$ y $-x=3$.
= Si $m=0$: $x=-1$, $y=\lambda$, $z=\lambda$. Si $m=1$: $x=-3$, $y=1$, $z=1$
! Desarrollar $(m-1)^2$ y perder el factor $m$.
# 2.12.5
Dados los planos
$$\pi_1\equiv2x+y-2z=1,\quad\pi_2\equiv x-y+2z=1$$
se pide:
a) (0,5 puntos) Estudiar su posición relativa.
b) (1,5 puntos) En caso de que los planos sean paralelos hallar la distancia entre ellos, en caso de que se corten, hallar un punto y un vector de dirección de la recta que determinan.
~ Dos planos que se cortan | posiciones planos rectas
> Al sumar las dos ecuaciones se van la $y$ y la $z$: la $x$ es la misma en toda la recta.
## a)
- $(2,1,-2)$ y $(1,-1,2)$ no son proporcionales.
= Se cortan en una recta.
## b)
- Sumadas: $3x=2$. Con $x=\frac23$ y $z=0$, $y=-\frac13$.
- $(2,1,-2)\times(1,-1,2)=(0,-6,-3)$, o $(0,2,1)$.
= Por ejemplo, punto $\left(\frac23,-\frac13,0\right)$ y vector $(0,2,1)$.
! Comparar solo dos coordenadas de los normales, $(1,-2)$ y $(-1,2)$, y decir que son paralelos.
# 2.12.6
Se pide:
a) (0,75 puntos) Hallar la ecuación del plano $\pi_1$ que pasa por los puntos $A(1,0,0)$, $B(0,2,0)$ y $C(0,0,1)$.
b) (0,75 puntos) Hallar la ecuación del plano $\pi_2$ que contiene al punto $P(1,2,3)$ y es perpendicular al vector $\vec v=(-2,1,1)$.
c) (0,5 puntos) Hallar el volumen del tetraedro de vértices $A$, $B$, $C$ y $P$.
~ Planos rápidos de escribir | planos areas-volumenes
> $A$, $B$ y $C$ están en los ejes: el plano se escribe directamente, $\frac x1+\frac y2+\frac z1=1$.
## a)
- Multiplicando por 2.
= $2x+y+2z-2=0$
## b)
- $-2(x-1)+(y-2)+(z-3)=0$.
= $2x-y-z+3=0$
## c)
- $\frac16\left|\D{-1 2 0;-1 0 1;0 2 3}\right|=\frac86$.
= $\frac43$ u³
! Olvidar el $\frac16$ del tetraedro.
# 3.12.6
Dada la función:
$$f(x)=\frac{ax^4+1}{x^3}$$
Se pide:
a) (1 punto) Determinar el valor de $a$ para el que la función posee un mínimo relativo en $x=1$. Para este valor de $a$ obtener los otros puntos en que $f$ tiene un extremo relativo.
b) (1 punto) Obtener las asíntotas de la gráfica de $y=f(x)$ para $a=1$.
c) (1 punto) Esbozar la gráfica de la función para $a=1$.
~ Una función impar | monotonia limites representacion
> Dividida, $f(x)=ax+\frac1{x^3}$: la recta de la oblicua y lo que sobra, a la vista.
## a)
- $f'(x)=a-\frac3{x^4}$ y $f'(1)=a-3=0$. $f''(x)=\frac{12}{x^5}$ es positiva en 1.
- Con $a=3$, $f'$ también se anula en $-1$, donde $f''$ es negativa.
= $a=3$; el otro extremo es un máximo relativo en $(-1,-4)$.
## b)
- En 0 el numerador vale 1. En el infinito, $\frac1{x^3}->0$.
= Vertical $x=0$ y oblicua $y=x$.
## c)
- Es impar y no corta a los ejes. $1-\frac3{x^4}=0$ en $x=\pm\sqrt[4]3\approx\pm1.32$.
= Dos ramas simétricas respecto al origen: mínimo en $(1.32;\,1.75)$ y máximo en $(-1.32;\,-1.75)$.
! Usar en b) y c) el valor $a=3$ de a).
%f 0 | 3*x+1/x^3 | | -3 3 -12 12
%f 2 | x+1/x^3 | x | -5 5 -7 7
`);
