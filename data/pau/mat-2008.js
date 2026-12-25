PAU('mat', String.raw`
# 1.9.5
Dada la matriz:
$$A=\M{2 a+1 1;2a 0 1;2 0 a+1}$$
se pide:
a) (1,5 puntos) Determinar el rango de $A$ según los valores del parámetro $a$.
b) (1,5 puntos) Decir cuándo la matriz $A$ es invertible. Calcular la inversa para $a=1$.
~ Una columna con dos ceros | rango inversa determinantes
> La segunda columna solo tiene un número distinto de 0: el determinante se desarrolla por ella.
## a)
- $|A|=-(a+1)\D{2a 1;2 a+1}=-2(a+1)(a^2+a-1)$. Es 0 en $a=-1$ y en $a=\frac{-1\pm\sqrt5}2$.
- Si $a=-1$, $\D{2 1;-2 1}=4\neq0$. En los otros dos, la primera fila no depende de la tercera, porque $a+1\neq0$.
= Rango 2 si $a=-1$ o $a=\frac{-1\pm\sqrt5}2$; rango 3 en los demás casos.
## b)
- Es invertible cuando $|A|\neq0$. Con $a=1$, $|A|=-4$.
= Todos menos $a=-1$ y $a=\frac{-1\pm\sqrt5}2$. Para $a=1$, $A^{-1}=\M{0 1 -1/2;1/2 -1/2 0;0 -1 1}$
! Olvidar el signo menos del adjunto de la primera fila y la segunda columna.
# 2.9.7
Dados los puntos $P(1,1,3)$ y $Q(0,1,0)$, se pide:
a) (1 punto) Hallar todos los puntos $R$ tales que la distancia entre $P$ y $R$ sea igual a la distancia entre $Q$ y $R$. Describir dicho conjunto de puntos.
b) (1 punto) Hallar todos los puntos $S$ contenidos en la recta que pasa por $P$ y $Q$ que verifican $\text{dist}(P,S)=2\,\text{dist}(Q,S)$, donde «dist» significa distancia.
~ A la misma distancia, o al doble | distancias planos
> En b) hay dos puntos: uno entre $Q$ y $P$ y otro al otro lado de $Q$.
## a)
- $(x-1)^2+(y-1)^2+(z-3)^2=x^2+(y-1)^2+z^2$: los cuadrados se van y queda $-2x-6z+10=0$.
= El plano $x+3z=5$, perpendicular al segmento $PQ$ por su punto medio.
## b)
- $S=Q+t\,\overrightarrow{QP}=(t,1,3t)$. Entonces $|1-t|=2|t|$: $t=\frac13$ o $t=-1$.
= $\left(\frac13,1,1\right)$ y $(-1,1,-3)$
! Quitar los valores absolutos y perder el segundo punto.
# 2.9.8
Dadas las rectas:
$$r:\frac{x+1}1=\frac{y-2}2=\frac z3,\quad s:\frac x2=\frac{y-1}3=\frac z4$$
hallar la ecuación de la recta $t$ perpendicular común a ambas.
~ La perpendicular común | rectas productos distancias
> Se toma un punto de cada recta y se exige que el vector que los une sea perpendicular a las dos.
- $R(-1+\lambda,\,2+2\lambda,\,3\lambda)$ y $S(2\mu,\,1+3\mu,\,4\mu)$. $\overrightarrow{RS}=(2\mu-\lambda+1,\,3\mu-2\lambda-1,\,4\mu-3\lambda)$.
- Por $(1,2,3)$: $20\mu-14\lambda=1$. Por $(2,3,4)$: $29\mu-20\lambda=1$. Sale $\lambda=-\frac32$ y $\mu=-1$.
- $S(-2,-2,-4)$ y $\overrightarrow{RS}=\left(\frac12,-1,\frac12\right)$.
= $t:\frac{x+2}1=\frac{y+2}{-2}=\frac{z+4}1$
! Quedarse en el producto vectorial $(-1,2,-1)$: falta un punto por el que pase.
# 3.9.7
Dada la función:
$$f(x)=e^{-x}(x^2+1)$$
se pide:
a) (2 puntos) Dibujar la gráfica de $f$, estudiando el crecimiento, decrecimiento, puntos de inflexión y asíntotas.
b) (1 punto) Calcular: $\displaystyle\int_0^1f(x)\,dx$
~ Una función que nunca sube | representacion curvatura tecnicas-integracion
> La derivada es un cuadrado con un signo menos delante: se anula en 1, pero no cambia de signo.
## a)
- $f'(x)=-(x-1)^2e^{-x}<=0$: siempre decrece, con tangente horizontal en $x=1$.
- $f''(x)=(x-1)(x-3)e^{-x}$: cambia de signo en 1 y en 3.
- $\lim_{x->+\infty}f(x)=0$ y $\lim_{x->-\infty}f(x)=+\infty$.
= Decrece en $\mathbb{R}$; inflexiones en $\left(1,\frac2e\right)$ y $\left(3,\frac{10}{e^3}\right)$; asíntota $y=0$ solo hacia $+\infty$.
## b)
- Por partes, dos veces: $\int e^{-x}(x^2+1)\,dx=-e^{-x}(x^2+2x+3)$.
= $3-\frac6e\approx0.7927$
! Decir que en $x=1$ hay un extremo porque la derivada es 0.
%f 0 | exp(-x)*(x^2+1) | | -1.7 6 -.6 5
%f 1 | exp(-x)*(x^2+1) | | -.6 2.4 -.3 2
%area 1 0 1 3-6*exp(-1)
# 1.9.6
Resolver el siguiente sistema:
$$\begin{cases}x-2y+z-3v=-4\\x+2y+z+3v=4\\2x-4y+2z-6v=-8\\2x+2z=0\end{cases}$$
~ Cuatro ecuaciones que son dos | sistemas
> La tercera es el doble de la primera y la cuarta es la suma de las dos primeras: sobran.
- Primera más segunda: $2x+2z=0$, así que $x=-z$.
- Segunda menos primera: $4y+6v=8$, así que $2y+3v=4$.
- Cuatro incógnitas y dos ecuaciones: dos parámetros. Con $v=2\mu$, $y=2-3\mu$.
= $x=-\lambda$, $y=2-3\mu$, $z=\lambda$, $v=2\mu$
! Contar cuatro ecuaciones y buscar una solución única.
# 1.9.7
El cajero automático de una determinada entidad bancaria sólo admite billetes de 50, de 20 y de 10 euros. Los viernes depositan en el cajero 225 billetes por un importe total de 7000 euros. Averiguar el número de billetes de cada valor depositado, sabiendo que la suma del número de billetes de 50 y de 10 euros es el doble que el número de billetes de 20 euros.
~ Los billetes del cajero | planteamiento sistemas
> Los de 50 y los de 10 juntos son el doble que los de 20: los de 20 son la tercera parte del total.
- $x$, $y$, $z$: billetes de 50, 20 y 10. $x+y+z=225$, $50x+20y+10z=7000$, $x+z=2y$.
- $3y=225$: $y=75$ y $x+z=150$. En la segunda, $50x+10z=5500$; restando $10(x+z)=1500$, $40x=4000$.
= 100 billetes de 50 €, 75 de 20 € y 50 de 10 €
! Escribir $2(x+z)=y$: el doble está del otro lado.
# 2.9.9
Dados el plano:
$$\pi_1:x+y+z=1$$
y la recta:
$$r:\frac{x-1}2=\frac{y+1}3=\frac z{-4}$$
se pide:
a) (1 punto) Hallar el punto $P$ determinado por la intersección de $r$ con $\pi_1$.
b) (2 puntos) Hallar el plano $\pi_2$ paralelo a $\pi_1$ y tal que el segmento de la recta $r$ comprendido entre los planos $\pi_1$, $\pi_2$ tenga longitud $\sqrt{29}$ unidades.
~ Un paso justo de la recta | planos posiciones distancias
> El vector de la recta mide $\sqrt{4+9+16}=\sqrt{29}$: el segmento es un vector director exacto.
## a)
- $(1+2t,\,-1+3t,\,-4t)$ en $\pi_1$: $t=1$.
= $P(3,2,-4)$
## b)
- El otro extremo es $P\pm(2,3,-4)$: $(5,5,-8)$, que suma 2, o $(1,-1,0)$, que suma 0.
= $x+y+z=2$ o $x+y+z=0$
! Tomar $\sqrt{29}$ como la distancia entre los planos: la recta los cruza inclinada.
# 1.9.1
Dado el sistema de ecuaciones:
$$\begin{cases}x+y+mz=m+2\\2x+(m+1)y+(m+1)z=-m\\(m+2)x+3y+(2m+1)z=3m+4\end{cases}$$
a) (2 puntos) Discutirlo según los valores del parámetro real $m$.
b) (1 punto) Resolverlo cuando tenga infinitas soluciones.
~ Una raíz doble | discusion sistemas
> El determinante se anula en 1 y en $-2$, y hay que mirar cada valor por separado: uno no tiene solución y el otro, infinitas.
## a)
- $|A|=-m^3+3m-2=-(m-1)^2(m+2)$.
- Si $m=1$: $x+y+z=3$ y $2x+2y+2z=-1$.
- Si $m=-2$: $x+y-2z=0$, $2x-y-z=2$ y $3y-3z=-2$; la tercera es el doble de la primera menos la segunda.
= Determinado si $m\neq1$ y $m\neq-2$; incompatible si $m=1$; indeterminado si $m=-2$.
## b)
- $m=-2$: $y=z-\frac23$ y $x=2z-y$.
= $x=\lambda+\frac23$, $y=\lambda-\frac23$, $z=\lambda$
! Suponer que en $m=1$ también hay infinitas soluciones por ser raíz doble.
# 3.9.8
a) (1,5 puntos) Calcular: $\displaystyle\int x^3\ln(x)\,dx$, donde $\ln(x)$ es el logaritmo neperiano de $x$.
b) (1,5 puntos) Utilizar el cambio de variable $x=e^t-e^{-t}$ para calcular: $\displaystyle\int\frac1{\sqrt{4+x^2}}\,dx$
**Indicación.** Para deshacer el cambio de variable utilizar: $t=\ln\left(\dfrac{x+\sqrt{x^2+4}}2\right)$
~ Por partes y con un cambio | tecnicas-integracion
> El cambio está elegido para que $4+x^2$ sea un cuadrado perfecto y la raíz desaparezca.
## a)
- $u=\ln x$ y $dv=x^3dx$: $\frac{x^4}4\ln x-\int\frac{x^3}4dx$.
= $\frac{x^4}4\ln x-\frac{x^4}{16}+C$
## b)
- $dx=(e^t+e^{-t})\,dt$ y $4+x^2=4+e^{2t}-2+e^{-2t}=(e^t+e^{-t})^2$.
- La integral es $\int1\,dt=t+C$.
= $\ln\left(\frac{x+\sqrt{x^2+4}}2\right)+C$
! Dejar el resultado en función de $t$.
# 2.9.1
Sean los puntos $A(1,0,2)$ y $B(1,1,-4)$.
a) (1 punto) Determinar las coordenadas de los puntos $P$ y $Q$ que dividen al segmento $AB$ en tres partes iguales.
b) (1 punto) Si $P$ es el punto del apartado anterior más próximo al punto $A$, determinar la ecuación del plano $\pi$ que contiene a $P$ y es perpendicular a la recta $AB$.
c) (1 punto) Determinar la posición relativa del plano $\pi$ y la recta $r:\dfrac{x-3}{-2}=\dfrac y1=\dfrac{z+1}1$
~ Partir un segmento en tres | vectores planos posiciones
> Se avanza desde $A$ un tercio del vector $\overrightarrow{AB}$, y luego otro.
## a)
- $\overrightarrow{AB}=(0,1,-6)$ y un tercio es $\left(0,\frac13,-2\right)$.
= $P\left(1,\frac13,0\right)$ y $Q\left(1,\frac23,-2\right)$
## b)
- Normal $(0,1,-6)$. En $P$, $y-6z=\frac13$.
= $3y-18z-1=0$
## c)
- $(-2,1,1)*(0,1,-6)=-5\neq0$: no son paralelos. $t-6(-1+t)=\frac13$ da $t=\frac{17}{15}$.
= Se cortan en el punto $\left(\frac{11}{15},\frac{17}{15},\frac2{15}\right)$.
! Dividir las coordenadas de $B$ entre 3 en lugar del vector $\overrightarrow{AB}$.
# 3.9.1
Se considera la función
$$f(x)=\frac x{e^x}$$
a) (1 punto) Hallar sus asíntotas y sus extremos locales.
b) (1 punto) Calcular los puntos de inflexión de $f(x)$ y dibujar la gráfica de $f(x)$.
~ La exponencial gana | limites monotonia curvatura representacion
> Hacia la derecha $e^x$ crece mucho más deprisa que $x$; hacia la izquierda, dividir entre $e^x$ hace enorme el resultado.
## a)
- $\lim_{x->+\infty}\frac x{e^x}=\lim\frac1{e^x}=0$ y $\lim_{x->-\infty}\frac x{e^x}=-\infty$.
- $f'(x)=\frac{1-x}{e^x}$: positiva antes de 1 y negativa después.
= Asíntota horizontal $y=0$ hacia $+\infty$. Máximo en $\left(1,\frac1e\right)$.
## b)
- $f''(x)=\frac{x-2}{e^x}$: cambia de signo en 2.
= Inflexión en $\left(2,\frac2{e^2}\right)$. Pasa por $(0,0)$, sube hasta el máximo y baja hacia el eje sin tocarlo.
! Poner la asíntota también hacia $-\infty$.
%f 1 | x*exp(-x) | | -1.2 6 -1.4 .9
# 3.9.2
Calcular:
a) (1 punto) $\displaystyle\lim_{n->\infty}\left(\frac{2+n}{1+n}\right)^{1-5n}$
b) (1 punto) $\displaystyle\lim_{n->\infty}\frac{\sqrt{n^4+2n^3-3}-\sqrt{n^4-n}}{n+5}$
~ Uno a la infinito, e infinito menos infinito | limites
> En a) la base es $1+\frac1{1+n}$; en b), el conjugado quita la resta de raíces.
## a)
- Es $1^\infty$: $e^L$, con $L=\lim\frac{1-5n}{1+n}=-5$.
= $e^{-5}$
## b)
- Por el conjugado: $\frac{2n^3+n-3}{(n+5)\left(\sqrt{n^4+2n^3-3}+\sqrt{n^4-n}\right)}$.
- Arriba manda $2n^3$, y abajo, $n*2n^2=2n^3$.
= $1$
! Contestar 0 en b) porque las dos raíces «son iguales» en el infinito.
# 1.9.2
Sean las matrices:
$$A=\M{1 1;0 1},\quad B=\M{7 -3;8 -3}$$
a) (1 punto) Hallar una matriz $X$ tal que $AXA^{-1}=B$.
b) (1 punto) Calcular $A^{10}$.
c) (1 punto) Hallar todas las matrices $M$ que satisfacen
$$(A-M)(A+M)=A^2-M^2$$
~ Cuando sí vale la diferencia de cuadrados | ecmatriciales potencias matrices
> $(A-M)(A+M)=A^2+AM-MA-M^2$: solo es $A^2-M^2$ si $AM=MA$.
## a)
- $X=A^{-1}BA$, con $A^{-1}=\M{1 -1;0 1}$. $A^{-1}B=\M{-1 0;8 -3}$.
= $X=\M{-1 -1;8 5}$
## b)
- $A^2=\M{1 2;0 1}$ y $A^3=\M{1 3;0 1}$: cada vez se suma 1 arriba a la derecha.
= $A^{10}=\M{1 10;0 1}$
## c)
- Con $M=\M{a b;c d}$: $AM=\M{a+c b+d;c d}$ y $MA=\M{a a+b;c c+d}$. Son iguales si $c=0$ y $a=d$.
= $M=\M{a b;0 a}$, con $a$ y $b$ cualesquiera
! Decir que la igualdad se cumple siempre, como con los números.
# 2.9.2
Hallar los puntos de la recta $r:\begin{cases}2x+z=0\\x-y+z=3\end{cases}$ cuya distancia al plano $\pi:3x+4y=4$ es igual a $\dfrac13$.
~ Puntos a un tercio del plano | distancias rectas
> Un punto cualquiera de $r$ depende de un solo número; la distancia da una ecuación con valor absoluto.
- $x=t$: $z=-2t$ e $y=x+z-3=-t-3$.
- $\frac{|3t+4(-t-3)-4|}5=\frac{|t+16|}5=\frac13$: $t+16=\pm\frac53$.
= $\left(-\frac{43}3,\frac{34}3,\frac{86}3\right)$ y $\left(-\frac{53}3,\frac{44}3,\frac{106}3\right)$
! Dar solo el punto del signo positivo.
# 2.9.3
Dados los puntos $A(1,3,-2)$, $B(2,2k+1,k)$ y $C(k+1,4,3)$, se pide:
a) (1 punto) Determinar para qué valor de $k$ el triángulo $BAC$ es rectángulo, con el ángulo recto en el vértice $A$.
b) (1 punto) Para el valor $k=0$ hallar el área del triángulo $ABC$.
~ Ángulo recto en $A$ | productos areas-volumenes
> El ángulo recto está en $A$: los vectores que se multiplican salen de $A$.
## a)
- $\overrightarrow{AB}=(1,2k-2,k+2)$ y $\overrightarrow{AC}=(k,1,5)$. Producto escalar: $8k+8=0$.
= $k=-1$
## b)
- $k=0$: $(1,-2,2)\times(0,1,5)=(-12,-5,1)$, de módulo $\sqrt{170}$.
= $\frac{\sqrt{170}}2\approx6.52$ u²
! Usar el vector $\overrightarrow{BC}$ en a).
# 3.9.3
Se considera la función
$$f(x)=\begin{cases}ax^2+b&\text{si }|x|<2\\1/x^2&\text{si }|x|>=2\end{cases}$$
Se pide:
a) (1,5 puntos) Calcular $a$ y $b$ para que $f$ sea continua y derivable en todo $\mathbb{R}$.
b) (1,5 puntos) Para los valores de $a$ y $b$ obtenidos en el apartado anterior, calcular el área de la región acotada limitada por la gráfica de $f$, el eje horizontal y las rectas $x=1$, $x=3$.
~ Una parábola que tapa el hueco | continuidad derivabilidad areas
> La función es par: lo que se consigue en $x=2$ vale también en $x=-2$.
## a)
- Derivadas en 2: $4a=-\frac2{2^3}=-\frac14$. Continua en 2: $4a+b=\frac14$.
= $a=-\frac1{16}$, $b=\frac12$
## b)
- $\int_1^2\left(\frac12-\frac{x^2}{16}\right)dx=\frac12-\frac7{48}=\frac{17}{48}$ e $\int_2^3\frac1{x^2}dx=\frac12-\frac13=\frac16$.
= $\frac{25}{48}\approx0.5208$ u²
! Integrar la parábola hasta 3: en 2 cambia el trozo.
%f 0 | 1/x^2 ; -60 ; -2 & 1/2-x^2/16 ; -2 ; 2 & 1/x^2 ; 2 ; 60 | | -5 5 -.2 .8
%f 1 | 1/x^2 ; -60 ; -2 & 1/2-x^2/16 ; -2 ; 2 & 1/x^2 ; 2 ; 60 | | -1 5 -.2 .8
%area 1 1 3 25/48
# 1.9.3
Dado el sistema de ecuaciones lineales:
$$\begin{cases}x-ay=2\\ax-y=a+1\end{cases}$$
se pide:
a) (2 puntos) Discutir el sistema según los valores del parámetro $a$. Resolverlo cuando la solución sea única.
b) (1 punto) Determinar para qué valor o valores de $a$ el sistema tiene solución en la que $y=2$.
~ Una solución con $y=2$ | discusion sistemas
> En b) cuentan también los casos con infinitas soluciones: entre ellas puede haber una con $y=2$.
## a)
- $|A|=a^2-1$. Si $a=1$, las dos son $x-y=2$. Si $a=-1$, $x+y=2$ y $-x-y=0$.
- Cramer: $x=\frac{a^2+a-2}{a^2-1}$ e $y=\frac{1-a}{a^2-1}$, y se simplifica $a-1$.
= Determinado si $a\neq\pm1$, con $x=\frac{a+2}{a+1}$, $y=-\frac1{a+1}$; indeterminado si $a=1$; incompatible si $a=-1$.
## b)
- $-\frac1{a+1}=2$: $a=-\frac32$. Y con $a=1$ vale $x=4$, $y=2$.
= $a=-\frac32$ y $a=1$
! Olvidar $a=1$.
# 2.9.4
Dadas las rectas:
$$r:\begin{cases}x-ay=2\\ay+z=1\end{cases}\qquad s:\begin{cases}x-z=1\\y+z=3\end{cases}$$
se pide:
a) (1,5 puntos) Discutir la posición relativa de las dos rectas $r$, $s$ según los valores del parámetro $a$.
b) (1,5 puntos) Si $a=1$, calcular la distancia mínima entre las dos rectas $r$ y $s$.
~ Cruzarse casi siempre | posiciones distancias rectas
> Con un punto y un vector de cada recta, un solo determinante responde a los dos apartados.
## a)
- $r$: punto $(2,0,1)$ y vector $(a,1,-a)$. $s$: punto $(1,3,0)$ y vector $(1,-1,1)$. No son proporcionales con ningún $a$.
- $\D{a 1 -a;1 -1 1;-1 3 -1}=-4a$.
= Se cortan si $a=0$, en $(2,2,1)$; se cruzan si $a\neq0$.
## b)
- $(1,1,-1)\times(1,-1,1)=(0,-2,-2)$, de módulo $2\sqrt2$. $d=\frac{|-4|}{2\sqrt2}$.
= $\sqrt2$ u
! Decir que son paralelas sin comprobar las tres coordenadas.
# 3.9.4
Estudiar los siguientes límites:
a) (1 punto) $\displaystyle\lim_{x->+\infty}(e^x-x^2)$
b) (1 punto) $\displaystyle\lim_{x->+\infty}\frac{4^x+5^x}{3^x+6^x}$
~ Quién crece más deprisa | limites
> Entre exponenciales manda la de base mayor, y cualquier exponencial con base mayor que 1 gana a una potencia.
## a)
- $e^x\left(1-\frac{x^2}{e^x}\right)$, y por L'Hôpital, dos veces, $\frac{x^2}{e^x}->0$.
= $+\infty$
## b)
- Se divide entre $6^x$: $\frac{(4/6)^x+(5/6)^x}{(3/6)^x+1}->\frac{0+0}{0+1}$.
= $0$
! Contestar 0 en a) por restar infinito menos infinito.
# 3.9.5
Obtener los máximos y mínimos relativos, y los puntos de inflexión de la función:
$$f(x)=x(\ln(x))^2$$
siendo $\ln(x)$ el logaritmo neperiano de $x$.
~ El logaritmo al cuadrado | monotonia curvatura
> Solo hay función para $x>0$, y ahí $\ln x$ hace de incógnita: la derivada es $\ln x(\ln x+2)$.
- $f'(x)=(\ln x)^2+2\ln x=0$: $\ln x=0$ o $\ln x=-2$. Es positiva, negativa y positiva.
- $f''(x)=\frac{2\ln x+2}x=0$: $\ln x=-1$, y ahí cambia de signo.
= Máximo en $\left(\frac1{e^2},\frac4{e^2}\right)$, mínimo en $(1,0)$ e inflexión en $\left(\frac1e,\frac1e\right)$
! Derivar $(\ln x)^2$ como $\frac1{x^2}$.
%f 0 | x*ln(x)^2 ; 0.0001 ; 60 | | -.3 2.5 -.25 1.4
# 1.9.4
Dada la siguiente matriz de orden $n$:
$$A_n=\M{1 1 1 \cdots 1 1;-1 9 1 \cdots 1 1;-1 -1 9 \cdots 1 1;\vdots \vdots \vdots \ddots \vdots \vdots;-1 -1 -1 \cdots -1 9}$$
se pide:
a) (0,5 puntos) Calcular el determinante de la matriz $A_2$.
b) (0,5 puntos) Calcular el determinante de la matriz $A_3$.
c) (2 puntos) Calcular el determinante de la matriz $A_5$.
~ Un determinante de orden cinco | determinantes
> Al sumar la primera fila a todas las demás, los $-1$ se hacen 0 y queda una matriz triangular.
## a)
- $\D{1 1;-1 9}=9+1$.
= $10$
## b)
- Sumando la primera fila a las otras: $\D{1 1 1;0 10 2;0 0 10}$.
= $100$
## c)
- Igual: queda triangular, con 1, 10, 10, 10 y 10 en la diagonal.
= $10^4=10000$
! Desarrollar el de orden 5 por adjuntos: son muchas cuentas para el mismo resultado.
# 2.9.5
Dados los puntos $A(0,0,1)$, $B(1,0,-1)$, $C(0,1,-2)$ y $D(1,2,0)$, se pide:
a) (0,5 puntos) Demostrar que los cuatro puntos no son coplanarios.
b) (1 punto) Hallar la ecuación del plano $\pi$ determinado por los puntos $A$, $B$ y $C$.
c) (0,5 puntos) Hallar la distancia del punto $D$ al plano $\pi$.
~ Cuatro puntos y un plano | planos distancias productos
> Si están en un mismo plano, los tres vectores que salen de $A$ tienen determinante 0.
## a)
- $\D{1 0 -2;0 1 -3;1 2 -1}=7\neq0$.
= No son coplanarios.
## b)
- $\overrightarrow{AB}\times\overrightarrow{AC}=(1,0,-2)\times(0,1,-3)=(2,3,1)$. Pasa por $A$.
= $2x+3y+z-1=0$
## c)
- $\frac{|2+6+0-1|}{\sqrt{14}}=\frac7{\sqrt{14}}$.
= $\frac{\sqrt{14}}2\approx1.87$ u
! Usar las coordenadas de los puntos como vectores en el determinante.
# 2.9.6
Dados el plano $\pi:3x+2y-z+10=0$ y el punto $P(1,2,3)$, se pide:
a) (0,5 puntos) Hallar la ecuación de la recta $r$ perpendicular al plano $\pi$ que pasa por el punto $P$.
b) (0,5 puntos) Hallar el punto $Q$ intersección de $\pi$ con $r$.
c) (0,5 puntos) Hallar el punto $R$ intersección de $\pi$ con el eje $OY$.
d) (0,5 puntos) Hallar el área del triángulo $PQR$
~ Un triángulo que ya es rectángulo | rectas proyecciones areas-volumenes
> $PQ$ es perpendicular al plano y $QR$ está en él: el ángulo de $Q$ es recto y no hace falta producto vectorial.
## a)
- Vector director, el normal del plano: $(3,2,-1)$.
= $\frac{x-1}3=\frac{y-2}2=\frac{z-3}{-1}$
## b)
- $(1+3t,\,2+2t,\,3-t)$ en $\pi$: $14+14t=0$, $t=-1$.
= $Q(-2,0,4)$
## c)
- $x=0$ y $z=0$: $2y+10=0$.
= $R(0,-5,0)$
## d)
- $|\overrightarrow{PQ}|=\sqrt{14}$ y $|\overrightarrow{QR}|=|(2,-5,-4)|=\sqrt{45}$. La mitad del producto.
= $\frac{3\sqrt{70}}2\approx12.55$ u²
! Tomar $PR$ como altura: el ángulo recto está en $Q$.
# 3.9.6
a) (1,5 puntos) Para cada valor de $c>0$, calcular el área de la región acotada comprendida entre la gráfica de la función:
$$f(x)=cx^4+\frac1cx^2+1$$
el eje $OX$ y las rectas $x=0$, $x=1$.
b) (1,5 puntos) Hallar el valor de $c$ para el cual el área obtenida en el apartado anterior es mínima.
~ El área más pequeña | areas optimizacion
> Al integrar, la $x$ desaparece y queda una función de $c$: esa es la que se minimiza.
## a)
- $f(x)>0$ siempre. $\int_0^1f(x)\,dx=\left[\frac{cx^5}5+\frac{x^3}{3c}+x\right]_0^1$.
= $\frac c5+\frac1{3c}+1$
## b)
- $A'(c)=\frac15-\frac1{3c^2}=0$: $c^2=\frac53$. $A''(c)=\frac2{3c^3}>0$.
= $c=\sqrt{\frac53}\approx1.29$
! Derivar $f$ respecto de $x$: lo que cambia es $c$.
%f 1 | x/5+1/(3*x)+1 ; 0.05 ; 60 | | -.5 4.6 -.4 4
`);
