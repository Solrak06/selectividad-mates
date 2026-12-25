PAU('mat', String.raw`
# 1.22.7
Tres amigas, Sara, Cristina y Jimena, tienen un total de 15000 seguidores en una red social. Si Jimena perdiera el 25 % de sus seguidores todavía tendría el triple de seguidores que Sara. Además, la mitad de los seguidores de Sara más la quinta parte de los de Cristina suponen la cuarta parte de los seguidores de Jimena. Calcule cuántos seguidores tiene cada una de las tres amigas.
~ Seguidores de tres amigas: un sistema 3×3 | planteamiento sistemas
> Tres frases, tres ecuaciones. Todo se puede escribir con los seguidores de Sara.
- $s$, $c$ y $j$: seguidores de Sara, Cristina y Jimena. $s+c+j=15000$.
- Si pierde el 25 %, a Jimena le queda el 75 %: $0.75j=3s$, así que $j=4s$.
- $\frac s2+\frac c5=\frac j4$. Como $\frac j4=s$, queda $\frac c5=\frac s2$ y $c=2.5s$.
- $s+2.5s+4s=7.5s=15000$, luego $s=2000$.
= Sara 2000, Cristina 5000 y Jimena 8000.
! Escribir $0.25j=3s$: el 25 % es lo que pierde, no lo que le queda.
# 2.22.7
Dado el punto $A(1,0,-1)$, la recta $r\equiv x-1=y+1=\dfrac{z-2}2$ y el plano $\pi\equiv x+y-z=6$, se pide:
a) (0,75 puntos) Hallar el ángulo que forman el plano $\pi$ y el plano perpendicular a la recta $r$ que pasa por el punto $A$.
b) (0,75 puntos) Determinar la distancia entre la recta $r$ y el plano $\pi$.
c) (1 punto) Calcular una ecuación de la recta que pasa por $A$, forma un ángulo recto con la recta $r$ y no corta al plano $\pi$.
~ Recta paralela a un plano: ángulo, distancia y perpendicular | angulos distancias rectas
> El vector de la recta, $(1,1,2)$, y el normal del plano, $(1,1,-1)$, son perpendiculares. Con eso salen los tres apartados.
## a)
- El plano perpendicular a $r$ tiene de normal el vector de la recta, $\vec v=(1,1,2)$. El de $\pi$ es $\vec n=(1,1,-1)$.
- $\vec v*\vec n=1+1-2=0$: los normales son perpendiculares.
= $90^\circ$
## b)
- Como $\vec v*\vec n=0$, $r$ es paralela a $\pi$: vale la distancia de cualquiera de sus puntos.
- Con $(1,-1,2)$: $\frac{|1-1-2-6|}{\sqrt3}$.
= $\frac8{\sqrt3}\approx4.62$
## c)
- La dirección es perpendicular a $\vec v$ y también a $\vec n$, para no cortar al plano.
- $\vec v\times\vec n=(-3,3,0)$, proporcional a $(1,-1,0)$.
- $A$ no está en $\pi$: $1+0+1=2\neq6$. La recta es paralela y no lo corta.
= $(x,y,z)=(1+\lambda,\,-\lambda,\,-1)$
! Dar la distancia sin comprobar antes que la recta es paralela: si lo cortara, sería cero.
# 3.22.7
a) (1,25 puntos) Calcule, en caso de existir, el valor de los siguientes límites:
a.1) (0,5 puntos) $\displaystyle\lim_{x->0}\frac{x^2(1-2x)}{x-2x^2-\sin x}$
a.2) (0,75 puntos) $\displaystyle\lim_{x->\infty}\frac1x\left(\frac3x-\frac2{\sin\frac1x}\right)$ (**Indicación:** use el cambio de variable $t=\dfrac1x$ donde sea necesario).
b) (1,25 puntos) Calcule las siguientes integrales:
b.1) (0,5 puntos) $\displaystyle\int\frac x{x^2-1}\,dx$
b.2) (0,75 puntos) $\displaystyle\int_0^1x^2e^{-x}\,dx$
~ Dos límites y dos integrales | limites derivadas integrales tecnicas-integracion definida
> Los límites dan $\frac00$: L'Hôpital o el límite conocido $\frac{\sin t}t\to1$. La primera integral es casi un logaritmo; la segunda pide partes dos veces.
## a.1)
- Es $\frac00$. L'Hôpital: $\lim\frac{2x-6x^2}{1-4x-\cos x}$, otra vez $\frac00$.
- Segunda vez: $\lim\frac{2-12x}{-4+\sin x}=\frac2{-4}$.
= $-\frac12$
## a.2)
- Con $t=\frac1x$, $t->0$: $\lim t\left(3t-\frac2{\sin t}\right)=\lim\left(3t^2-2\,\frac t{\sin t}\right)$.
- $\frac t{\sin t}->1$.
= $-2$
## b.1)
- Arriba está la mitad de la derivada de abajo: $\frac12\int\frac{2x}{x^2-1}\,dx$.
= $\frac12\ln|x^2-1|+C$
## b.2)
- Por partes, $u=x^2$ y $dv=e^{-x}dx$: $-x^2e^{-x}+2\int xe^{-x}\,dx$.
- Otra vez, con $u=x$: una primitiva es $-e^{-x}(x^2+2x+2)$.
- Entre 0 y 1: $-\frac5e+2$.
= $2-\frac5e\approx0.161$
! En b.2, perder el signo menos de $\int e^{-x}dx=-e^{-x}$.
# 4.5.4
En una urna hay dos bolas blancas y cuatro bolas negras. Se extrae una bola al azar. Si la bola extraída es blanca, se devuelve a la urna y se añade otra bola blanca; si es negra, no se devuelve a la urna. A continuación, se vuelve a extraer una bola al azar de la urna.
a) (1 punto) ¿Cuál es la probabilidad de que las dos bolas extraídas sean de distinto color?
b) (1,5 puntos) ¿Cuál es la probabilidad de que la primera bola extraída fuera negra, sabiendo que la segunda ha sido blanca?
~ Una urna que cambia: árbol y Bayes | bayes condicionada
> Antes de calcular, escribe cómo queda la urna en cada caso. La segunda bola depende de la primera.
## a)
- Primera blanca, $\frac26=\frac13$: quedan 3 blancas y 4 negras. Primera negra, $\frac46=\frac23$: quedan 2 blancas y 3 negras.
- Blanca y negra: $\frac13*\frac47=\frac4{21}$. Negra y blanca: $\frac23*\frac25=\frac4{15}$.
= $\frac4{21}+\frac4{15}=\frac{16}{35}\approx0.4571$
## b)
- Segunda blanca: $\frac13*\frac37+\frac23*\frac25=\frac17+\frac4{15}=\frac{43}{105}$.
- $P(N_1|B_2)=\frac{4/15}{43/105}$.
= $\frac{28}{43}\approx0.6512$
! Dejar 6 bolas en la segunda extracción: si salió blanca hay 7, y si salió negra, 5.
# 1.22.8
a) (0,75 puntos) Encuentre un único sistema de dos ecuaciones lineales en las variables $x$ e $y$, que tenga como soluciones $\{x=1,\ y=2\}$ y $\{x=0,\ y=0\}$.
b) (1 punto) Encuentre un sistema de dos ecuaciones lineales en las variables $x$, $y$ y $z$ cuyas soluciones sean, en función del parámetro $\lambda\in\mathbb{R}$:
$$\begin{cases}x=\lambda\\y=\lambda-2\\z=\lambda-1\end{cases}$$
c) (0,75 puntos) Encuentre un sistema de tres ecuaciones lineales con dos incógnitas, $x$ e $y$, que solo tenga como solución a $x=1$ e $y=2$.
~ Construir sistemas a partir de sus soluciones | sistemas discusion
> Es el problema al revés: se dan las soluciones y se piden las ecuaciones. Hay muchas respuestas buenas; se comprueban sustituyendo.
## a)
- Con dos soluciones distintas tiene infinitas: las dos ecuaciones son la misma recta, la que pasa por $(0,0)$ y $(1,2)$.
- Esa recta es $y=2x$.
= Por ejemplo, $\begin{cases}2x-y=0\\4x-2y=0\end{cases}$
## b)
- Se quita $\lambda$, que es $x$: $y=x-2$ y $z=x-1$.
= Por ejemplo, $\begin{cases}x-y=2\\x-z=1\end{cases}$
## c)
- Tres rectas distintas que pasen por $(1,2)$: se eligen los coeficientes y se calcula el segundo miembro.
- $x+y=3$, $x-y=-1$ y $2x+y=4$. Las dos primeras ya obligan a $x=1$, $y=2$.
= Por ejemplo, $\begin{cases}x+y=3\\x-y=-1\\2x+y=4\end{cases}$
! En a), dar dos rectas distintas: se cortarían en un solo punto.
# 2.22.8
Dadas las rectas
$$r\equiv\frac{x-2}1=\frac{y+1}1=\frac{z+4}{-3},\quad s\equiv\begin{cases}x+z=2\\-2x+y-2z=1\end{cases}$$
a) (1,5 puntos) Escriba una ecuación de la recta perpendicular común a $r$ y a $s$.
b) (1 punto) Calcule la distancia entre $r$ y $s$.
~ Perpendicular común y distancia entre rectas que se cruzan | proyecciones distancias posiciones
> Se toma un punto cualquiera de cada recta y se exige que el vector que los une vaya en la dirección perpendicular a las dos.
## a)
- En $s$, $y=1+2(x+z)=5$: $Q(\mu,5,2-\mu)$, dirección $(1,0,-1)$. En $r$: $P(2+t,-1+t,-4-3t)$, dirección $(1,1,-3)$.
- Perpendicular a las dos: $(1,1,-3)\times(1,0,-1)=(-1,-2,-1)$, es decir, $(1,2,1)$.
- $\vec{PQ}=(\mu-2-t,\,6-t,\,6-\mu+3t)$ tiene que ser proporcional a $(1,2,1)$: $6-t=2(\mu-2-t)$ y $6-\mu+3t=\mu-2-t$.
- Sale $t=\frac23$ y $\mu=\frac{16}3$: $P\left(\frac83,-\frac13,-6\right)$ y $Q\left(\frac{16}3,5,-\frac{10}3\right)$.
= $(x,y,z)=\left(\frac{16}3+\lambda,\,5+2\lambda,\,-\frac{10}3+\lambda\right)$
## b)
- Es la longitud de $\vec{PQ}=\left(\frac83,\frac{16}3,\frac83\right)=\frac83(1,2,1)$.
= $\frac{8\sqrt6}3\approx6.53$
! Dar la dirección $(1,2,1)$ con un punto cualquiera de $r$: esa recta no tiene por qué tocar a $s$.
# 3.22.8
Sea la función
$$f(x)=x^3-|x|+2$$
a) (0,75 puntos) Estudie la continuidad y la derivabilidad de $f$ en $x=0$.
b) (1 punto) Determine los extremos relativos de $f(x)$ en la recta real.
c) (0,75 puntos) Calcule el área de la región delimitada por la gráfica de $f$, el eje de abscisas $y=0$, y las rectas $x=-1$ y $x=1$.
~ Un valor absoluto: derivabilidad, extremos y área | derivabilidad monotonia areas
> Se parte en $x=0$: a la izquierda, $x^3+x+2$; a la derecha, $x^3-x+2$.
## a)
- Los dos trozos valen 2 en $x=0$: es continua.
- Derivadas laterales: $3x^2+1->1$ por la izquierda y $3x^2-1->-1$ por la derecha.
= Continua en $x=0$, pero no derivable: tiene un pico.
## b)
- Para $x<0$, $f'(x)=3x^2+1>0$: crece. Para $x>0$, $3x^2-1=0$ da $x=\frac{\sqrt3}3$.
- Entre 0 y $\frac{\sqrt3}3$ decrece y después crece. En $x=0$ pasa de crecer a decrecer.
- $f\left(\frac{\sqrt3}3\right)=2-\frac{2\sqrt3}9\approx1.615$.
= Máximo relativo en $(0,2)$ y mínimo relativo en $\left(\frac{\sqrt3}3,\,2-\frac{2\sqrt3}9\right)$.
## c)
- En $[-1,1]$ la función no es negativa: $f(-1)=0$ y luego sube.
- $\int_{-1}^0(x^3+x+2)\,dx+\int_0^1(x^3-x+2)\,dx=\frac54+\frac74$.
= Área $=3$ u²
! Buscar extremos solo donde $f'=0$: en $x=0$ no hay derivada y, sin embargo, hay un máximo.
%f 0 | x^3-abs(x)+2 | | -1.7 1.7 -1 5
# 5.4.4
Según las estadísticas meteorológicas, en una ciudad nórdica llueve un promedio del 45 % de los días. Un climatólogo analiza los registros pluviométricos de 100 días elegidos al azar entre los de los últimos 50 años.
a) (1 punto) Exprese cómo calcular con exactitud la probabilidad de que en 40 de ellos haya llovido.
b) (1,5 puntos) Calcule dicha probabilidad aproximándola mediante una normal.
~ Binomial grande y su aproximación normal | binomial aprox-normal
> En a) solo hay que dejar la fórmula. En b), un valor exacto de la binomial se convierte en un intervalo de anchura 1.
## a)
- $X$, días de lluvia entre 100: $X\sim B(100,\,0.45)$.
= $P(X=40)=\binom{100}{40}*0.45^{40}*0.55^{60}$
## b)
- $\mu=100*0.45=45$ y $\sigma=\sqrt{100*0.45*0.55}=\sqrt{24.75}\approx4.975$. Se aproxima por $Y\sim N(45;\,4.975)$.
- Corrección de continuidad: $P(X=40)\approx P(39.5<=Y<=40.5)=P(-1.11<=Z<=-0.90)$.
- $0.8665-0.8159$.
= $\approx0.0506$
! Calcular $P(Y=40)$: en una normal, un valor suelto tiene probabilidad cero.
# 1.22.1
Dadas las matrices $A=\M{0 1 x;1 0 x-1;x+1 0 3}$ y $B=\M{0 1/3 -1/3;0 1 0;1 2/3 -2/3}$, se pide:
a) (0,5 puntos) Determinar los valores de $x\in\mathbb{R}$ para los cuales $A$ tiene inversa.
b) (1 punto) Para $x=-1$, calcular la inversa de $A$.
c) (1 punto) Para $x=1$, hallar $(AB^t)^3$ y $(AB^t)^{2020}$ (donde $B^t$ denota la matriz traspuesta de $B$).
~ Inversa y potencias que se repiten | inversa determinantes potencias
> En c), el cubo sale $-I$: a partir de ahí las potencias se repiten y 2020 se reduce dividiendo entre 3.
## a)
- Por la segunda columna: $|A|=-\D{1 x-1;x+1 3}=-(3-(x^2-1))=x^2-4$.
= Para $x\neq2$ y $x\neq-2$.
## b)
- $A=\M{0 1 -1;1 0 -2;0 0 3}$, con $|A|=-3$.
- Se resuelve $A\M{x;y;z}=\M{p;q;r}$: $z=\frac r3$, $x=q+\frac{2r}3$, $y=p+\frac r3$.
= $A^{-1}=\M{0 1 2/3;1 0 1/3;0 0 1/3}$
## c)
- $AB^t=\M{0 1 1;1 0 0;2 0 3}\M{0 0 1;1/3 1 2/3;-1/3 0 -2/3}=\M{0 1 0;0 0 1;-1 0 0}=M$.
- $M^2=\M{0 0 1;-1 0 0;0 -1 0}$ y $M^3=M^2M=-I$.
- $2020=3*673+1$: $M^{2020}=(M^3)^{673}M=(-I)^{673}M=-M$.
= $(AB^t)^3=-I$ y $(AB^t)^{2020}=\M{0 -1 0;0 0 -1;1 0 0}$
! Olvidar que $(-I)^{673}=-I$, porque 673 es impar.
# 2.22.1
Se consideran los puntos $A(3,1,2)$, $B(0,3,4)$ y $P(-1,1,0)$. Se pide:
a) (0,75 puntos) Determinar las coordenadas de un punto $Q$ sabiendo que los vectores $\vec{AB}$ y $\vec{PQ}$ son linealmente dependientes, tienen sentidos opuestos y tienen el mismo módulo.
b) (1 punto) Determinar las coordenadas del punto de intersección de la recta $r$ que contiene a $A$ y $P$, y de la recta $s$ que contiene a $B$ y al punto $C(2,-1,-2)$.
c) (0,75 puntos) Calcular el coseno del ángulo formado por $\vec{PA}$ y $\vec{PB}$.
~ Vector opuesto, corte de rectas y ángulo | vectores rectas productos
> Misma dirección, sentido contrario y mismo módulo: $\vec{PQ}$ es, sencillamente, $-\vec{AB}$.
## a)
- $\vec{AB}=(-3,2,2)$, así que $\vec{PQ}=(3,-2,-2)$.
- $Q=P+\vec{PQ}=(-1+3,\,1-2,\,0-2)$.
= $Q(2,-1,-2)$
## b)
- $r$: $\vec{PA}=(4,0,2)$, dirección $(2,0,1)$: $(-1+2t,\,1,\,t)$.
- $s$: $\vec{BC}=(2,-4,-6)$, dirección $(1,-2,-3)$: $(\mu,\,3-2\mu,\,4-3\mu)$.
- La segunda coordenada da $\mu=1$; la primera, $t=1$. En la tercera, $1=4-3$: se cumple.
= $(1,1,1)$
## c)
- $\vec{PA}=(4,0,2)$ y $\vec{PB}=(1,2,4)$: producto 12, módulos $\sqrt{20}$ y $\sqrt{21}$.
= $\cos\alpha=\frac{12}{\sqrt{420}}=\frac6{\sqrt{105}}\approx0.586$
! Usar el mismo parámetro en las dos rectas: cada una lleva el suyo.
# 3.22.1
Se considera la función real de variable real
$$f(x)=\begin{cases}\dfrac2{x+1}&\text{si }x<=1,\ x\neq-1\\\dfrac{\ln x}{x-1}&\text{si }x>1\end{cases}$$
a) (0,5 puntos) Estudie la continuidad de $f$ en $x=1$.
b) (1 punto) Halle las asíntotas de $f$, si existen.
c) (1 punto) Determine el valor de $x_0<1$ que verifica que la recta tangente a la gráfica de $f$ en el punto $(x_0,f(x_0))$ tiene pendiente $-\dfrac12$. Escriba la ecuación de dicha recta tangente.
~ Función a trozos: continuidad, asíntotas y tangente | continuidad limites derivadas
> Cada trozo se estudia donde manda: el racional hacia $-\infty$ y en $x=-1$; el del logaritmo, hacia $+\infty$.
## a)
- $f(1)=\frac22=1$, y por la izquierda el límite es ese mismo.
- Por la derecha, $\frac{\ln x}{x-1}$ es $\frac00$. L'Hôpital: $\frac{1/x}1->1$.
= Es continua en $x=1$.
## b)
- En $x=-1$ el denominador se anula y el numerador no: el límite es infinito.
- $\lim_{x->-\infty}\frac2{x+1}=0$ y $\lim_{x->+\infty}\frac{\ln x}{x-1}=\lim\frac{1/x}1=0$.
= Vertical $x=-1$ y horizontal $y=0$ en los dos sentidos; no hay oblicuas.
## c)
- Para $x<1$, $f'(x)=-\frac2{(x+1)^2}$. Igualado a $-\frac12$: $(x+1)^2=4$, $x=1$ o $x=-3$.
- Se pide $x_0<1$: $x_0=-3$, con $f(-3)=-1$.
- $y+1=-\frac12(x+3)$.
= $x_0=-3$ y la recta $y=-\frac12x-\frac52$.
! Buscar asíntotas verticales en $x=1$: ahí la función es continua.
%f 0 | 2/(x+1) ; -30 ; 1 & ln(x)/(x-1) ; 1.0001 ; 30 | | -7 7 -5 5
%f 2 | 2/(x+1) ; -30 ; 1 & ln(x)/(x-1) ; 1.0001 ; 30 | -x/2-5/2 | -7 4 -4 4
# 5.4.1
En un instituto, uno de cada cuatro alumnos practica baloncesto. Se eligen 6 alumnos al azar y se considera la variable aleatoria $X$ que representa el número de estudiantes entre estos 6 que practican baloncesto. Se pide:
a) (1 punto) Identificar la distribución de la variable aleatoria $X$ y calcular $P(X=0)$.
b) (0,75 puntos) Calcular la probabilidad de que al menos 5 de los 6 elegidos practiquen baloncesto.
c) (0,75 puntos) Calcular la probabilidad de que al menos 1 de los 6 practique baloncesto.
~ Baloncesto en el instituto: binomial | binomial
> Seis repeticiones iguales e independientes con dos salidas: es una binomial. «Al menos uno» se calcula con el contrario.
## a)
- $n=6$ y $p=\frac14$.
- $P(X=0)=\left(\frac34\right)^6=\frac{729}{4096}$.
= $X\sim B\left(6,\frac14\right)$ y $P(X=0)\approx0.1780$
## b)
- $P(X=5)=6*\left(\frac14\right)^5*\frac34=\frac{18}{4096}$ y $P(X=6)=\frac1{4096}$.
= $\frac{19}{4096}\approx0.0046$
## c)
- Es todo menos que no lo practique ninguno: $1-P(X=0)$.
= $1-0.1780=0.8220$
! Leer «al menos 5» como «exactamente 5»: falta sumar el 6.
# 1.22.2
Dados la matriz $A=\M{0 1 -1;a -3 a;a-1 -3 a}$ y el vector $B=\M{0;1;2}$, determine el valor o valores de $a$ para los que:
a) (1,5 puntos) El sistema $A\M{x;y;z}=B$ no tenga solución.
b) (1 punto) $A=A^{-1}$.
~ Sistema sin solución y matriz igual a su inversa | discusion determinantes inversa
> $A=A^{-1}$ se escribe mejor como $A^2=I$: así no hay que calcular ninguna inversa.
## a)
- $|A|=-(a^2-a(a-1))-(-3a+3(a-1))=-a+3$.
- Si $a\neq3$, hay una única solución. Solo queda mirar $a=3$.
- Con $a=3$: $y=z$; la segunda ecuación da $3x=1$ y la tercera, $2x=2$. Se contradicen.
= $a=3$
## b)
- $A^2=\M{1 0 0;a^2-4a 9-2a a^2-4a;a^2-4a 8-2a a^2-4a+1}$.
- Para que sea $I$: $9-2a=1$, así que $a=4$. Con $a=4$, $a^2-4a=0$ y $8-2a=0$: se cumplen todas.
= $a=4$
! Quedarse con $a=0$, que también anula $a^2-4a$, sin mirar los demás elementos.
# 2.22.2
Dadas las rectas $r:\begin{cases}x+2z=1\\y+z=2\end{cases}$, $s:\begin{cases}x=-3+2\lambda\\y=2-\lambda\\z=1+\lambda\end{cases}$, se pide:
a) (0,5 puntos) Hallar la distancia del origen a la recta $s$.
b) (0,5 puntos) Determinar la posición relativa de $r$ y $s$.
c) (0,75 puntos) Escribir la ecuación del plano que contiene a la recta $r$ y al vector perpendicular a $r$ y a $s$.
d) (0,75 puntos) Escribir la ecuación de una recta perpendicular común a $r$ y a $s$.
~ Dos rectas que se cruzan y su perpendicular común | distancias posiciones planos proyecciones
> El apartado c) prepara el d): el plano que contiene a $r$ y a la dirección perpendicular corta a $s$ justo en el pie de la perpendicular común.
## a)
- $S(-3,2,1)$ y $\vec v=(2,-1,1)$. $\vec{OS}\times\vec v=(3,5,-1)$, de módulo $\sqrt{35}$.
= $\frac{\sqrt{35}}{\sqrt6}\approx2.42$
## b)
- $r$: $(1-2t,\,2-t,\,t)$, con $R(1,2,0)$ y $\vec u=(-2,-1,1)$. No es proporcional a $\vec v$.
- $\vec{RS}=(-4,0,1)$ y $\D{-2 -1 1;2 -1 1;-4 0 1}=4\neq0$.
= Se cruzan.
## c)
- $\vec u\times\vec v=(0,4,4)$, es decir, $\vec w=(0,1,1)$.
- Normal del plano: $\vec u\times\vec w=(-2,2,-2)$, es decir, $(1,-1,1)$. Pasa por $R(1,2,0)$.
= $x-y+z+1=0$
## d)
- Se corta $s$ con ese plano: $(-3+2\lambda)-(2-\lambda)+(1+\lambda)+1=0$, $\lambda=\frac34$.
- Pie en $s$: $\left(-\frac32,\frac54,\frac74\right)$. Dirección $(0,1,1)$.
= $(x,y,z)=\left(-\frac32,\,\frac54+t,\,\frac74+t\right)$
! En a), usar la distancia a un punto cualquiera de $s$: hace falta el producto vectorial o el pie de la perpendicular.
# 3.22.2
Dada la función $f(x)=x^6-4x^4$, se pide:
a) (0,5 puntos) Estudiar sus intervalos de crecimiento y decrecimiento.
b) (1 punto) Encontrar sus máximos y mínimos relativos, y determinar si son o no absolutos.
c) (1 punto) Hallar el área de la región acotada limitada por el eje $y=0$ y la gráfica de $f$.
~ Un polinomio par: monotonía, extremos y área | monotonia optimizacion areas
> La función es par: todo lo que pasa a la derecha se repite a la izquierda.
## a)
- $f'(x)=6x^5-16x^3=2x^3(3x^2-8)$: se anula en $0$ y en $x=\pm\sqrt{\frac83}=\pm\frac{2\sqrt6}3\approx\pm1.63$.
- Signos de $f'$, de izquierda a derecha: $-$, $+$, $-$, $+$.
= Decrece en $\left(-\infty,-\frac{2\sqrt6}3\right)$ y $\left(0,\frac{2\sqrt6}3\right)$; crece en $\left(-\frac{2\sqrt6}3,0\right)$ y $\left(\frac{2\sqrt6}3,+\infty\right)$.
## b)
- $f(x)=x^4(x^2-4)$: con $x^2=\frac83$ vale $\frac{64}9*\left(-\frac43\right)=-\frac{256}{27}$.
- Los límites en $\pm\infty$ son $+\infty$: no hay máximo absoluto y los mínimos sí lo son.
= Mínimos en $\left(\pm\frac{2\sqrt6}3,-\frac{256}{27}\right)$, relativos y absolutos. Máximo relativo en $(0,0)$, que no es absoluto.
## c)
- Cortes con el eje: $x=0$ y $x=\pm2$. Entre ellos la función es negativa.
- Por simetría, $2\int_0^2(4x^4-x^6)\,dx=2\left[\frac{4x^5}5-\frac{x^7}7\right]_0^2=2\left(\frac{128}5-\frac{128}7\right)$.
= Área $=\frac{512}{35}\approx14.63$ u²
! Dar el área negativa: la región está bajo el eje y hay que cambiar el signo.
%f 0 | x^6-4*x^4 | | -2.4 2.4 -11 7
%area 2 -2 2 -512/35
# 4.5.1
Una prueba diagnóstica para una enfermedad da resultado negativo el 5 % de las veces que se aplica a un individuo que la padece y da resultado positivo el 10 % de las veces que se aplica a un individuo que no la padece. Las estadísticas muestran que dicha enfermedad afecta a 50 de cada diez mil personas. Si una persona elegida al azar se somete a la prueba diagnóstica, calcule la probabilidad de:
a) (0,5 puntos) Que la prueba dé resultado positivo.
b) (0,75 puntos) Que la persona padezca la enfermedad, si el resultado de la prueba ha sido positivo.
c) (0,75 puntos) Que la persona no padezca la enfermedad, si el resultado de la prueba ha sido negativo.
d) (0,5 puntos) Que el resultado de la prueba diagnóstica sea erróneo.
~ Una prueba diagnóstica: probabilidad total y Bayes | bayes condicionada
> La enfermedad es muy rara, 5 de cada mil. Por eso la mayoría de los positivos son falsos.
## a)
- $P(E)=\frac{50}{10000}=0.005$, $P(+|E)=0.95$ y $P(+|\overline E)=0.10$.
- $P(+)=0.005*0.95+0.995*0.10=0.00475+0.0995$.
= $0.10425$
## b)
- $P(E|+)=\frac{0.00475}{0.10425}$.
= $\approx0.0456$
## c)
- $P(-)=1-0.10425=0.89575$ y $P(\overline E\cap-)=0.995*0.90=0.8955$.
= $\frac{0.8955}{0.89575}\approx0.9997$
## d)
- Hay dos errores: enfermo con negativo y sano con positivo. $0.005*0.05+0.995*0.10$.
= $0.09975$
! Leer «50 de cada diez mil» como el 5 %: es el 0,5 %.
# 1.22.3
Tres hermanos quieren repartirse de forma equitativa un total de 540 acciones valoradas en 1560 euros, que corresponden a tres empresas $A$, $B$ y $C$. Sabiendo que el valor actual en bolsa de la acción $A$ es el triple que el de $B$ y la mitad que el de $C$, que el número de acciones de $C$ es la mitad que el de $B$ y que el actual valor en bolsa de la acción $B$ es 1 euro, encuentre el número de cada tipo de acción que le corresponde a cada hermano.
~ Reparto de acciones | planteamiento sistemas
> Los precios se saben antes de plantear nada: $B$ vale 1, $A$ vale 3 y $C$ vale 6. Las incógnitas son las cantidades.
- $x$, $y$, $z$: acciones de $A$, $B$ y $C$ entre los tres. $x+y+z=540$ y $3x+y+6z=1560$.
- Hay la mitad de $C$ que de $B$: $y=2z$.
- Al sustituir: $x+3z=540$ y $3x+8z=1560$. De la primera, $x=540-3z$; en la segunda, $1620-z=1560$ y $z=60$.
- $y=120$ y $x=360$. Se divide entre tres hermanos.
= A cada uno, 120 acciones de $A$, 40 de $B$ y 20 de $C$.
! Responder con el total: el enunciado pide lo que recibe cada hermano.
# 2.22.3
Sean la recta $r\equiv\begin{cases}-x-y+z=0\\2x+3y-z+1=0\end{cases}$ y el plano $\pi\equiv2x+y-z+3=0$. Se pide:
a) (0,75 puntos) Calcular el ángulo que forman $r$ y $\pi$.
b) (1 punto) Hallar el simétrico del punto de intersección de la recta $r$ y el plano $\pi$ con respecto al plano $z-y=0$.
c) (0,75 puntos) Determinar la proyección ortogonal de la recta $r$ sobre el plano $\pi$.
~ Recta y plano: ángulo, simetría y proyección | angulos proyecciones rectas
> La proyección de una recta pasa por dos puntos fáciles: donde corta al plano y el pie de otro punto cualquiera.
## a)
- $z=x+y$ y, al sustituir, $x=-1-2y$: $r$ es $(-1-2t,\,t,\,-1-t)$, con $\vec v=(-2,1,-1)$.
- $\sin\alpha=\frac{|\vec v*\vec n|}{|\vec v||\vec n|}=\frac{|-4+1+1|}{\sqrt6\sqrt6}=\frac13$.
= $\alpha\approx19.47^\circ$
## b)
- Corte: $2(-1-2t)+t+1+t+3=2-2t=0$, $t=1$. Es $(-3,1,-2)$.
- El plano $z=y$ intercambia las coordenadas $y$ y $z$.
= $(-3,-2,1)$
## c)
- Pie de $(-1,0,-1)$: al sustituir en $\pi$ da 2, y $|\vec n|^2=6$. El pie es $(-1,0,-1)-\frac26(2,1,-1)=\left(-\frac53,-\frac13,-\frac23\right)$.
- El vector entre los dos puntos es $\left(\frac43,-\frac43,\frac43\right)$, dirección $(1,-1,1)$.
= $(x,y,z)=(-3+\lambda,\,1-\lambda,\,-2+\lambda)$
! Usar el coseno con el vector normal: con una recta y un plano es el seno.
# 3.22.3
Calcule el área de la región delimitada por las gráficas de las funciones
$$f(x)=2+x-x^2,\quad g(x)=2x^2-4x$$
~ Área entre dos parábolas | areas
> Una parábola abre hacia abajo y la otra hacia arriba: entre los dos cortes, $f$ va por encima.
- Cortes: $2+x-x^2=2x^2-4x$, es decir, $3x^2-5x-2=0$. Salen $x=-\frac13$ y $x=2$.
- En $x=0$, $f(0)=2$ y $g(0)=0$: $f$ está arriba.
- $\int_{-1/3}^2(2+5x-3x^2)\,dx=\left[2x+\frac{5x^2}2-x^3\right]_{-1/3}^2=6+\frac{19}{54}$.
= Área $=\frac{343}{54}\approx6.35$ u²
! Equivocar el signo al sustituir $-\frac13$ en $-x^3$: queda $+\frac1{27}$.
%f 0 | 2+x-x^2 | 2*x^2-4*x | -1.4 3.2 -3 5
%area 0 -1/3 2 343/54
# 5.4.2
El tiempo de vida de los individuos de cierta especie animal tiene una distribución normal con una media de 8,8 meses y una desviación típica de 3 meses.
a) (1 punto) ¿Qué porcentaje de individuos de esta especie supera los 10 meses? ¿Qué porcentaje de individuos ha vivido entre 7 y 10 meses?
b) (1 punto) Si se toman al azar 4 especímenes, ¿cuál es la probabilidad de que al menos uno no supere los 10 meses de vida?
c) (0,5 puntos) ¿Qué valor de $c$ es tal que el intervalo $(8.8-c;\,8.8+c)$ incluye el tiempo de vida (medido en meses) del 98 % de los individuos de esta especie?
~ Tiempo de vida: normal, binomial e intervalo centrado | normal binomial
> En b), lo contrario de «al menos uno no supera los 10 meses» es que los cuatro los superen.
## a)
- $P(X>10)=P\left(Z>\frac{10-8.8}3\right)=P(Z>0.4)=1-0.6554=0.3446$.
- $P(7<X<10)=P(-0.6<Z<0.4)=0.6554-(1-0.7257)=0.3811$.
= Un 34,46 % supera los 10 meses y un 38,11 % vive entre 7 y 10.
## b)
- Los cuatro superan los 10 meses: $0.3446^4\approx0.0141$.
= $1-0.0141=0.9859$
## c)
- $P(|Z|<\frac c3)=0.98$, así que $P(Z<\frac c3)=0.99$ y $\frac c3\approx2.33$.
= $c\approx6.99$ meses
! En c), buscar 0,98 en la tabla: quedan un 1 % por arriba y otro por abajo, así que se busca 0,99.
# 1.22.4
Se considera el siguiente sistema de ecuaciones dependientes del parámetro real $a$:
$$\begin{cases}ax-2y+(a-1)z=4\\-2x+3y-6z=2\\-ax+y-6z=6\end{cases}$$
a) (2 puntos) Discuta el sistema según los diferentes valores de $a$.
b) (0,5 puntos) Resuelva el sistema para $a=1$.
~ Discusión con parámetro | discusion sistemas
> El determinante da los dos valores delicados. En cada uno se mira si la ampliada sube de rango.
## a)
- $|A|=3a^2-29a+26=(a-1)(3a-26)$.
- Con las columnas $x$, $y$ y los términos: $\D{a -2 4;-2 3 2;-a 1 6}=32a-32$.
- Si $a=\frac{26}3$, ese menor no es cero: la ampliada tiene rango 3 y $A$, rango 2.
- Si $a=1$, la tercera ecuación es la suma de las otras dos: rango 2 en las dos matrices.
= Determinado si $a\neq1$ y $a\neq\frac{26}3$; incompatible si $a=\frac{26}3$; indeterminado si $a=1$.
## b)
- Quedan $x-2y=4$ y $-2x+3y-6z=2$. Con $x=4+2y$: $-y-6z=10$.
= $x=-16-12\lambda$, $y=-10-6\lambda$, $z=\lambda$
! Dar por hecho que los dos valores que anulan el determinante se portan igual.
# 2.22.4
Sean los planos $\pi_1\equiv x+y=1$ y $\pi_2\equiv x+z=1$.
a) (1,5 puntos) Halle los planos paralelos al plano $\pi_1$ tales que su distancia al origen de coordenadas sea 2.
b) (0,5 puntos) Halle la recta que pasa por el punto $(0,2,0)$ y es perpendicular al plano $\pi_2$.
c) (0,5 puntos) Halle la distancia entre los puntos de intersección del plano $\pi_1$ con los ejes $x$ e $y$.
~ Planos paralelos a una distancia dada | planos distancias rectas
> Un plano paralelo a $\pi_1$ solo cambia el término independiente. La distancia dice cuánto, y salen dos: uno a cada lado.
## a)
- $x+y+D=0$, a distancia $\frac{|D|}{\sqrt2}=2$ del origen: $|D|=2\sqrt2$.
= $x+y+2\sqrt2=0$ y $x+y-2\sqrt2=0$
## b)
- La dirección es el normal de $\pi_2$, $(1,0,1)$.
= $(x,y,z)=(\lambda,2,\lambda)$
## c)
- Con $y=z=0$, $(1,0,0)$. Con $x=z=0$, $(0,1,0)$.
= $\sqrt2$
! Quedarse con un solo plano: el valor absoluto da dos.
# 3.22.4
Se considera la función
$$f(x)=\begin{cases}\sin x&\text{si }x<0\\xe^x&\text{si }x>=0\end{cases}$$
a) (0,75 puntos) Estudie la continuidad y la derivabilidad de $f$ en $x=0$.
b) (1 punto) Estudie los intervalos de crecimiento y decrecimiento de $f$ restringida a $(-\pi,2)$. Demuestre que existe un punto $x_0\in[0,1]$ de manera que $f(x_0)=2$.
c) (0,75 puntos) Calcule $\displaystyle\int_{-\frac\pi2}^1f(x)\,dx$.
~ Seno y exponencial unidos en cero | derivabilidad monotonia teoremas definida
> Los dos trozos se juntan en el origen con el mismo valor y la misma pendiente. Para probar que toma el valor 2 basta la continuidad.
## a)
- $\sin0=0$ y $0*e^0=0$: es continua.
- $\cos x->1$ por la izquierda y $(1+x)e^x->1$ por la derecha.
= Continua y derivable en $x=0$, con $f'(0)=1$.
## b)
- Para $x<0$, $\cos x$ es negativo en $\left(-\pi,-\frac\pi2\right)$ y positivo en $\left(-\frac\pi2,0\right)$. Para $x>=0$, $(1+x)e^x>0$.
- En $[0,1]$ es continua, con $f(0)=0$ y $f(1)=e>2$: por el teorema de los valores intermedios toma el valor 2.
= Decrece en $\left(-\pi,-\frac\pi2\right)$ y crece en $\left(-\frac\pi2,2\right)$. El punto $x_0$ existe.
## c)
- $\int_{-\pi/2}^0\sin x\,dx=[-\cos x]_{-\pi/2}^0=-1$.
- $\int_0^1xe^x\,dx=[(x-1)e^x]_0^1=1$.
= $-1+1=0$
! Decir que como la integral es cero no hay área: hay una parte bajo el eje y otra igual por encima.
%f 0 | sin(x) ; -9 ; 0 & x*exp(x) ; 0 ; 9 | | -3.4 1.7 -1.6 4
# 4.5.2
Una estación de medición de calidad del aire mide niveles de NO₂ y de partículas en suspensión. La probabilidad de que en un día se mida un nivel de NO₂ superior al permitido es 0,16. En los días en los que se supera el nivel permitido de NO₂, la probabilidad de que se supere el nivel permitido de partículas es 0,33. En los días en los que no se supera el nivel de NO₂, la probabilidad de que se supere el nivel de partículas es 0,08.
a) (0,5 puntos) ¿Cuál es la probabilidad de que en un día se superen los dos niveles permitidos?
b) (0,75 puntos) ¿Cuál es la probabilidad de que se supere al menos uno de los dos?
c) (0,5 puntos) ¿Son independientes los sucesos «en un día se supera el nivel permitido de NO₂» y «en un día se supera el nivel permitido de partículas»?
d) (0,75 puntos) ¿Cuál es la probabilidad de que en un día se supere el nivel permitido de NO₂, sabiendo que no se ha superado el nivel permitido de partículas?
~ Calidad del aire: unión, independencia y condicionada | condicionada bayes sucesos
> $N$: se supera el NO₂; $T$: se superan las partículas. El dato 0,33 es una condicionada, no una intersección.
## a)
- $P(N\cap T)=0.16*0.33$.
= $0.0528$
## b)
- $P(T)=0.0528+0.84*0.08=0.12$.
- $P(N\cup T)=0.16+0.12-0.0528$.
= $0.2272$
## c)
- $P(N)*P(T)=0.16*0.12=0.0192$, que no es $0.0528$.
= No son independientes.
## d)
- $P(N\cap\overline T)=0.16*0.67=0.1072$ y $P(\overline T)=0.88$.
= $\frac{0.1072}{0.88}\approx0.1218$
! Decir que son independientes sin comparar $P(N\cap T)$ con el producto.
# 1.22.5
Dadas las siguientes matrices:
$$A=\M{0 1 1;m 1 0;1 0 1},\quad B=\M{0;1;0}$$
a) (1,25 puntos) Determine los valores del parámetro real $m$ para los que la matriz $A$ es invertible y calcule su inversa en esos casos.
b) (0,75 puntos) Estudie el sistema de ecuaciones $A\M{x;y;z}=B$ en función del parámetro $m$.
c) (0,5 puntos) Resuelva el sistema del apartado anterior para el valor $m=2$.
~ Inversa con parámetro y sistema asociado | inversa discusion
> Con la inversa ya calculada, el sistema de c) se resuelve con un producto: $X=A^{-1}B$.
## a)
- $|A|=-m-1$: es invertible si $m\neq-1$.
- Traspuesta de los adjuntos: $\M{1 -1 -1;-m -1 m;-1 1 -m}$. Se divide entre $-(m+1)$.
= Si $m\neq-1$, $A^{-1}=\frac1{m+1}\M{-1 1 1;m 1 -m;1 -1 m}$
## b)
- Si $m\neq-1$, el rango es 3.
- Si $m=-1$: $y=-z$, $x=-z$ y $-x+y=1$. La última quedaría $0=1$.
= Determinado si $m\neq-1$; incompatible si $m=-1$.
## c)
- $X=A^{-1}B$ es la segunda columna de $A^{-1}$ con $m=2$.
= $x=\frac13$, $y=\frac13$, $z=-\frac13$
! Olvidar trasponer la matriz de los adjuntos.
# 2.22.5
Desde el punto $P_1=(1,1,-1)$ se ha trazado una recta, $r$, perpendicular a un plano, $\pi$. El punto de intersección del plano con la recta es $P_2=(0,0,0)$. Se pide:
a) (1 punto) Hallar una ecuación de la recta $r$.
b) (1 punto) Hallar una ecuación del plano $\pi$.
c) (0,5 puntos) Hallar la distancia de $P_1$ al plano $\pi$.
~ Recta perpendicular a un plano por su pie | rectas planos distancias
> El vector que une los dos puntos hace dos papeles: dirección de la recta y normal del plano.
## a)
- $\vec{P_2P_1}=(1,1,-1)$ y pasa por el origen.
= $x=y=-z$
## b)
- Normal $(1,1,-1)$ y pasa por el origen.
= $x+y-z=0$
## c)
- $P_2$ es el pie de la perpendicular: la distancia es $|\vec{P_1P_2}|$.
= $\sqrt3\approx1.73$
! Volver a calcular la distancia con la fórmula sin ver que ya se tiene el pie.
# 3.22.5
Se quiere construir un acuario con forma de paralelepípedo recto, con tapa y base cuadradas. La tapa es de metacrilato, la base es de un material metálico y las caras verticales, de cristal. El metacrilato tiene un precio de 15 euros/m², el material metálico, de 90 euros/m², y el cristal, de 25 euros/m².
a) (0,75 puntos) Exprese la altura del acuario en función del lado de la base, $x$, y del coste total del material utilizado, $C$.
b) (1,75 puntos) Con un presupuesto de 1260 euros, ¿cuál es el volumen máximo del acuario que se puede construir con estas características?
~ El acuario más grande con un presupuesto | optimizacion
> El coste es la condición que ata la altura con el lado. Con ella, el volumen queda en función de una sola letra.
## a)
- Tapa y base: $15x^2+90x^2=105x^2$. Cuatro caras: $25*4xh=100xh$.
- $C=105x^2+100xh$ y se despeja $h$.
= $h=\frac{C-105x^2}{100x}$
## b)
- $V=x^2h=\frac{1260x-105x^3}{100}=12.6x-1.05x^3$.
- $V'=12.6-3.15x^2=0$ da $x=2$. $V''=-6.3x<0$: es un máximo.
- $h=\frac{1260-420}{200}=4.2$ m y $V=4*4.2$.
= $16.8$ m³, con 2 m de lado y 4,2 m de altura.
! Contar una sola cara de cristal: son cuatro.
%f 1 | 12.6*x-1.05*x^3 ; 0 ; 3.4641 | | -.4 3.8 -3 20
# 4.5.3
En el primer cajón de una mesita de noche hay 6 calcetines rojos y 4 verdes. En el segundo cajón de dicha mesita hay 4 calcetines rojos y 10 verdes. Se extrae aleatoriamente uno de los calcetines del primer cajón para introducirlo en el segundo cajón. Se extraen posteriormente dos calcetines del segundo cajón. Calcule la probabilidad de que estos dos calcetines sean del mismo color.
~ Calcetines que cambian de cajón | bayes condicionada
> El segundo cajón pasa a tener 15 calcetines, y su mezcla depende del que ha llegado: dos ramas.
- Pasa uno rojo, $0.6$: quedan 5 rojos y 10 verdes. Mismo color: $\frac5{15}*\frac4{14}+\frac{10}{15}*\frac9{14}=\frac{110}{210}$.
- Pasa uno verde, $0.4$: quedan 4 rojos y 11 verdes. Mismo color: $\frac4{15}*\frac3{14}+\frac{11}{15}*\frac{10}{14}=\frac{122}{210}$.
- Total: $0.6*\frac{110}{210}+0.4*\frac{122}{210}$.
= $\frac{41}{75}\approx0.5467$
! Sacar los dos con denominador 15: el segundo se saca de 14.
# 1.22.6
Una tienda online de productos *gourmet* elabora tres tipos de cafés exclusivos, el Gold Cuvée (a 7,85 euros/kg), el Paradiso (a 13,3 euros/kg) y el Cremissimo (a 24,85 euros/kg). Para ello utiliza solo dos tipos de grano, el Arábica y el Robusta. El Gold Cuvée tiene un 90 % de grano tipo Arábica, el Paradiso un 85 % y el Cremissimo un 80 %.
A lo largo de un mes han necesitado utilizar 27,1 kg de grano del tipo Robusta para atender todos los pedidos y han ingresado un total de 3112,5 euros. Sabiendo que se ha vendido doble cantidad de café Cremissimo que de las otras dos especialidades juntas, se pide calcular los kilogramos de grano del tipo Arábica que se han utilizado a lo largo de ese mes.
~ Mezclas de café | planteamiento sistemas
> El enunciado da los porcentajes de Arábica, pero el dato en kilos es de Robusta: hay que usar los que faltan hasta 100.
- $x$, $y$, $z$: kilos de Gold Cuvée, Paradiso y Cremissimo. Robusta: $0.10x+0.15y+0.20z=27.1$.
- Ingresos: $7.85x+13.3y+24.85z=3112.5$. Doble cantidad: $z=2(x+y)$.
- Al sustituir $z$: $0.5x+0.55y=27.1$ y $57.55x+63y=3112.5$.
- De la primera, $x=54.2-1.1y$; en la segunda, $y=22$. Entonces $x=30$ y $z=104$.
- Arábica: $0.9*30+0.85*22+0.8*104=27+18.7+83.2$.
= $128.9$ kg de Arábica
! Responder con los kilos de café: se piden los de grano Arábica.
# 2.22.6
En un laboratorio se lanza un rayo láser desde el punto $P(2,3,-5)$ en la dirección del vector $\vec v=(-1,-2,2)$, para que impacte en una placa metálica plana de ecuación $\pi\equiv3x-2y-2z=1$, con el fin de perforar un orificio.
a) (0,75 puntos) Calcule las coordenadas del punto de impacto.
b) (0,75 puntos) Si el ángulo entre el láser y el plano es menor a $45^\circ$, el rayo será reflejado y no se realizará el orificio. Determine si ese es el caso.
c) (1 punto) Para optimizar la velocidad de perforación, se decide lanzar el rayo desde $P$ en dirección perpendicular a $\pi$, y lanzar simultáneamente otro rayo, también perpendicular a $\pi$, desde un punto situado al otro lado del plano y a la misma distancia de $\pi$ que $P$. ¿Dónde habría que situar el origen del segundo rayo para que ambos impacten en el mismo punto del plano?
~ Un láser contra una placa | rectas angulos proyecciones
> Bajo la historia hay tres clásicos: corte de recta y plano, ángulo entre ellos y punto simétrico.
## a)
- El rayo es $(2-t,\,3-2t,\,-5+2t)$. En el plano: $10-3t=1$, $t=3$.
= $(-1,-3,1)$
## b)
- $\sin\alpha=\frac{|\vec v*\vec n|}{|\vec v||\vec n|}=\frac{|-3+4-4|}{3\sqrt{17}}=\frac1{\sqrt{17}}$.
- $\alpha\approx14.04^\circ$, menor que $45^\circ$.
= El rayo se refleja y no hace el orificio.
## c)
- Es el simétrico de $P$ respecto a $\pi$. En la recta $P+\lambda(3,-2,-2)$, el plano se corta con $\lambda=-\frac9{17}$.
- El simétrico está al doble: $\lambda=-\frac{18}{17}$.
= $\left(-\frac{20}{17},\,\frac{87}{17},\,-\frac{49}{17}\right)$
! En c), dar el punto de impacto: se pide el que está al otro lado, a la misma distancia.
# 3.22.6
Sea la función $f(x)=\sqrt[5]{(x-2)^2}$.
a) (0,5 puntos) Estudie su continuidad y derivabilidad en $[-2,4]$.
b) (1,25 puntos) Analice crecimiento, decrecimiento, máximos y mínimos absolutos de $f$ en $[-2,4]$.
c) (0,75 puntos) Determine si la función $g(x)=f'(x)$ es continua en $x=2$ y si tiene recta tangente en dicho punto.
~ Una raíz quinta con un pico | derivabilidad monotonia optimizacion
> El exponente es $\frac25$, menor que 1: en $x=2$ la función existe pero su derivada se va a infinito.
## a)
- Es una raíz de índice impar de un polinomio: es continua en todo $\mathbb{R}$.
- $f'(x)=\frac25(x-2)^{-3/5}=\frac2{5\sqrt[5]{(x-2)^3}}$, que no existe en $x=2$.
= Continua en $[-2,4]$ y derivable en todos los puntos interiores menos en $x=2$.
## b)
- $f'<0$ si $x<2$ y $f'>0$ si $x>2$.
- $f(2)=0$. En los extremos, $f(-2)=\sqrt[5]{16}\approx1.74$ y $f(4)=\sqrt[5]4\approx1.32$.
= Decrece en $(-2,2)$ y crece en $(2,4)$. Mínimo absoluto en $(2,0)$ y máximo absoluto en $(-2,\sqrt[5]{16})$.
## c)
- $g(x)=\frac2{5\sqrt[5]{(x-2)^3}}$ no está definida en $x=2$: tiende a $-\infty$ por la izquierda y a $+\infty$ por la derecha.
= No es continua en $x=2$ ni tiene recta tangente ahí: tiene una asíntota vertical.
! Buscar el mínimo solo con $f'=0$: aquí $f'$ no se anula nunca.
%f 0 | cbrt((x-2)^2)^0.6 ; -2 ; 4 | | -2.6 4.6 -.4 2.2
# 5.4.3
El delantero de un equipo de fútbol, que suele marcar en tres quintas partes de sus disparos a puerta, ha de lanzar una tanda de penaltis en un entrenamiento.
a) (0,5 puntos) Calcule la probabilidad de no marcar si la tanda es de cuatro disparos.
b) (1 punto) Calcule la probabilidad de que marque más de dos penaltis en la tanda de cuatro disparos.
c) (1 punto) Calcule cuántos penaltis debería lanzar para que la probabilidad de marcar al menos un tanto sea mayor que 0,999.
~ Una tanda de penaltis: binomial | binomial
> Marcar al menos uno es lo contrario de fallarlos todos: así c) se convierte en una potencia.
## a)
- $X\sim B(4,\,0.6)$: $P(X=0)=0.4^4$.
= $0.0256$
## b)
- $P(X=3)=4*0.6^3*0.4=0.3456$ y $P(X=4)=0.6^4=0.1296$.
= $0.4752$
## c)
- $1-0.4^n>0.999$, es decir, $0.4^n<0.001$.
- $n>\frac{\ln0.001}{\ln0.4}\approx7.54$.
= 8 penaltis
! Olvidar cambiar el sentido de la desigualdad al dividir entre $\ln0.4$, que es negativo.
`);
