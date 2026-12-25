PAU('cs', String.raw`
# 22.9.1
Sea $a\in\mathbb{R}$. Considere las matrices
$$A=\M{-a 1 -2;0 -1 1;a a -1},\quad B=\M{1 2 1;0 -1 0;1 1 2},\quad Y=\M{1;0;2}$$
a) Determine los valores de $a$ para que $A$ tenga inversa.
b) Calcule los valores de $a$ para que la solución del sistema $(A-B)X=Y$ sea
$$X=\M{0;-1;0}$$
~ Inversa con parámetro y comprobar una solución | inversa matrices
> En b) no hay que resolver nada: se pone la solución en el sistema. Como $X$ solo tiene un número, solo interviene la segunda columna de $A-B$.
## a)
- $|A|=a^2-2a=a(a-2)$.
= Hay inversa si $a\neq0$ y $a\neq2$.
## b)
- Segunda columna de $A-B$: $\M{1-2;-1+1;a-1}=\M{-1;0;a-1}$.
- Multiplicada por $-1$ tiene que dar $Y$: $\M{1;0;1-a}=\M{1;0;2}$.
= $a=-1$
! Calcular la inversa de $A-B$ con el parámetro dentro: no hace falta.
# 22.9.2
La plataforma digital *Plusfix* va a lanzar un nuevo canal de cine y deporte y tiene que elaborar una propuesta piloto de contenidos, teniendo en cuenta que el tiempo dedicado al cine no puede ser mayor que el tiempo dedicado al deporte. La propuesta piloto debe tener una duración entre 600 y 900 minutos, debe tener al menos 200 minutos de cine y como mucho 500 minutos de deporte. Además, con la emisión de la propuesta la plataforma obtiene 15€ de beneficio por cada minuto de emisión de cine y 10€ de beneficio por cada minuto de emisión de deporte. Determine cuántos minutos de cine y cuántos de deporte debe tener la propuesta para obtener el máximo beneficio y obtenga el beneficio que obtiene la plataforma con dicha propuesta.
~ Un canal de cine y deporte | pl
> «Entre 600 y 900» son dos restricciones: una por abajo y otra por arriba.
- $x$ minutos de cine, $y$ de deporte. Beneficio: $B=15x+10y$.
- $x<=y$, $600<=x+y<=900$, $x>=200$, $y<=500$.
- Vértices: $(200,400)$, $(300,300)$, $(450,450)$, $(400,500)$ y $(200,500)$.
- Beneficio: 7000, 7500, 11 250, 11 000 y 8000 euros.
= 450 minutos de cine y 450 de deporte: 11 250 euros.
! Olvidar que el cine no puede pasar al deporte y dar más de 450 minutos de cine.
%op 450,450 15*x+10*y
# 22.9.4
Sean $A$ y $B$ dos sucesos asociados a un mismo experimento aleatorio. Suponga que $P(A)=0.7$, $P(B^c)=0.7$ y $P(A\cap B)=0.2$.
a) ¿Son $A$ y $B$ independientes? Justifique su respuesta.
b) Calcule $P(A^c\cap B^c)$.
*Nota:* $A^c$ y $B^c$ son, respectivamente, los sucesos complementarios de $A$ y $B$.
~ Independencia y sucesos contrarios | sucesos condicionada
> Dan $P(B^c)$, no $P(B)$: el primer paso es restar de 1.
## a)
- $P(B)=0.3$ y $P(A)*P(B)=0.21$, distinto de $0.2$.
= No son independientes.
## b)
- $P(A\cup B)=0.7+0.3-0.2=0.8$. Lo contrario es «ni $A$ ni $B$».
= $0.2$
! Tomar $P(B)=0.7$: ese es el dato del contrario.
# 22.9.3
a) Halle $\displaystyle\int_0^1\frac x{2x^2+5}\,dx$
b) Considere $f(x)=\dfrac x{2x^2+5}$ y $g(x)=\ln x$. Halle la derivada de la función compuesta $f\circ g(x)$
~ Integral logarítmica y regla de la cadena | definida derivadas
> Arriba está casi la derivada de abajo: falta un 4. Y $f\circ g$ es meter $\ln x$ donde $f$ tiene la $x$.
## a)
- $\int\frac x{2x^2+5}\,dx=\frac14\int\frac{4x}{2x^2+5}\,dx=\frac14\ln(2x^2+5)$.
- Entre 0 y 1: $\frac14(\ln7-\ln5)$.
= $\frac14\ln\frac75\approx0.0841$
## b)
- $f'(x)=\frac{2x^2+5-4x^2}{(2x^2+5)^2}=\frac{5-2x^2}{(2x^2+5)^2}$ y $g'(x)=\frac1x$.
- Regla de la cadena: $f'(g(x))*g'(x)$.
= $(f\circ g)'(x)=\dfrac{5-2\ln^2x}{x\left(2\ln^2x+5\right)^2}$
! Calcular $g\circ f$ en vez de $f\circ g$: el orden cambia la función.
%f 0 | x/(2*x^2+5) | | -3 3 -.35 .35
# 22.9.5
El peso en gramos de ciertas bolsas de palomitas se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ y desviación típica igual a 10.
a) Se toma una muestra aleatoria de tamaño 20 y se obtiene que su media muestral es de 200. Determine un intervalo de confianza del 95 % para el peso medio de dichas bolsas de palomitas.
b) Determine el tamaño mínimo de la muestra para que el error máximo cometido en la estimación de la media sea menor que 0,5 gramos, con un nivel de confianza del 90 %.
~ Bolsas de palomitas | intervalos tamano
> Cada apartado tiene su confianza y, por tanto, su $z$: 1,96 y 1,645.
## a)
- $1.96*\frac{10}{\sqrt{20}}\approx4.38$.
= $(195.62;\,204.38)$ gramos
## b)
- $1.645*\frac{10}{\sqrt n}<0.5$: $\sqrt n>32.9$, $n>1082.41$.
= 1083 bolsas.
! Usar 1,96 en b): ahí la confianza es del 90 %.
# 22.10.1
Considere el sistema de ecuaciones lineales dependiente del parámetro $a\in\mathbb{R}$:
$$\begin{cases}x+2y+z=2\\ax-z=0\\ay+z=a\end{cases}$$
a) Determine $a$ para que el sistema NO sea compatible determinado.
b) Resuelva el sistema para $a=2$.
~ Cuándo un sistema no tiene solución única | discusion sistemas
> Solución única es determinante distinto de cero. Se piden los valores contrarios.
## a)
- $\D{1 2 1;a 0 -1;0 a 1}=a^2-a=a(a-1)$.
= $a=0$ y $a=1$
## b)
- $x+2y+z=2$, $2x-z=0$, $2y+z=2$.
- La primera menos la tercera da $x=0$. Entonces $z=0$ e $y=1$.
= $x=0$, $y=1$, $z=0$
! Contestar $a\neq0$ y $a\neq1$: esos son los valores en que sí es determinado.
# 22.10.2
Se considera la función
$$f(x)=\begin{cases}ax^2-1&\text{si }x<=1\\(x-a)^2&\text{si }x>1\end{cases}$$
a) Determine los valores de $a\in\mathbb{R}$ que hacen que $f$ sea una función continua en su dominio.
b) Para $a=1/2$, determine, si existen, los puntos de corte de la gráfica de $f$ con el eje de las $x$.
~ Continuidad con parámetro y cortes con el eje | continuidad funciones
> En b), cada rama da sus soluciones, pero solo valen las que caen en su trozo.
## a)
- En $x=1$: $a-1=(1-a)^2$, es decir, $a^2-3a+2=0$.
= $a=1$ y $a=2$
## b)
- $\frac12x^2-1=0$ da $x=\pm\sqrt2$. Con $x<=1$ solo vale $-\sqrt2$.
- $\left(x-\frac12\right)^2=0$ da $x=\frac12$, que no cumple $x>1$.
= Un único corte: $(-\sqrt2,0)$.
! Dar también $\sqrt2$ y $\frac12$, que están fuera de su rama.
%f 0 | x^2-1 ; -9 ; 1 & (x-1)^2 ; 1 ; 9 | | -2.6 3 -1.8 4
%f 1 | 0.5*x^2-1 ; -9 ; 1 & (x-0.5)^2 ; 1.0001 ; 9 | | -2.8 3 -1.8 4
# 22.10.3
Un ensayo clínico indica que la cantidad de glucosa en sangre en ratones tras la ingesta de un determinado fármaco depende del tiempo transcurrido, $t$ (en minutos), según la siguiente función expresada en mg/dl:
$$f(t)=90+Ct^2e^{-t/5},\quad0<=t<=60$$
a) Obtenga razonadamente el valor de la constante $C$ sabiendo que la tasa de variación instantánea de la cantidad de glucosa a los 5 minutos de la ingesta del producto es $15/e$.
b) Para $C=3$, indique a partir de qué momento disminuye la cantidad de glucosa en sangre. Señale también la cantidad máxima de glucosa en sangre alcanzada tras la ingesta del fármaco.
*Nota:* Exprese los resultados con 2 cifras decimales.
~ Glucosa en sangre: tasa de variación y máximo | derivadas monotonia
> «Tasa de variación instantánea» es la derivada. Es un producto, y dentro de la exponencial hay un $-\frac15$ que sale al derivar.
## a)
- $f'(t)=C\left(2t-\frac{t^2}5\right)e^{-t/5}$.
- $f'(5)=C(10-5)e^{-1}=\frac{5C}e=\frac{15}e$.
= $C=3$
## b)
- $f'(t)=\frac{3t(10-t)}5e^{-t/5}$: positiva hasta $t=10$ y negativa después.
- $f(10)=90+300e^{-2}$.
= Disminuye a partir de los 10 minutos; el máximo es de 130,60 mg/dl.
! Derivar $e^{-t/5}$ sin el factor $-\frac15$.
%f 0 | 90+3*x^2*exp(-x/5) ; 0 ; 60 | | -5 62 -15 150
# 22.10.4
Un virus muy peligroso está presente en el 5 % de la población nacional. Se tiene un test para detectar la presencia del virus que es correcto en el 85 % de los casos. Es decir, entre los portadores del virus, el test ha dado positivo el 85 % de las veces y entre los no portadores ha dado negativo el 85 % de las veces.
a) Si se practica el test a un individuo de la población escogido al azar, ¿cuál es la probabilidad de que dé positivo?
b) Si da positivo, ¿cuál es la probabilidad de que el individuo escogido realmente sea un portador del virus?
~ Un test y sus falsos positivos | bayes condicionada
> El 85 % parece mucho, pero casi todos están sanos: los falsos positivos ganan a los verdaderos.
## a)
- Portadores: $0.05*0.85=0.0425$. Sanos que dan positivo: $0.95*0.15=0.1425$.
= $0.185$
## b)
- $\frac{0.0425}{0.185}$.
= $\approx0.2297$
! Contestar 0,85: esa es la probabilidad de dar positivo si se tiene el virus.
# 22.10.5
El 64 % de los individuos de una población tienen una misma característica. Se escoge una muestra al azar de 120 individuos.
a) ¿Cuál es la distribución aproximada que sigue la proporción de individuos con esa característica de la muestra?
b) Halle la probabilidad de que más del 70 % de los individuos de la muestra posean dicha característica.
~ Distribución de la proporción muestral | proporcion normal
> La proporción de la muestra se mueve alrededor de la real, con desviación $\sqrt{\frac{pq}n}$.
## a)
- $\sqrt{\frac{0.64*0.36}{120}}\approx0.0438$.
= $\hat p\sim N(0.64;\,0.0438)$
## b)
- $P(\hat p>0.70)=P\left(Z>\frac{0.06}{0.0438}\right)=P(Z>1.37)=1-0.9147$.
= $\approx0.0853$
! Olvidar la raíz al calcular la desviación.
# 22.5.1
Se consideran las matrices:
$$A=\M{0 1 0;1 0 0;0 1 0}$$
y $B=A+aI$, donde $I$ es la matriz identidad de orden 3 y $a$ es un número real.
a) Calcule $A(A^2-A^4)$
b) Calcule los valores de $a$ para que las matrices $B$ y $AB$ sean invertibles.
~ Potencias que se repiten e inversas | potencias inversa determinantes
> $A$ tiene dos filas iguales: su determinante es cero, y eso ya decide lo que pasa con $AB$.
## a)
- $A^2=\M{1 0 0;0 1 0;1 0 0}$ y $A^3=A^2*A=A$.
- Entonces $A^4=A^2$ y el paréntesis se anula.
= La matriz nula, $\M{0 0 0;0 0 0;0 0 0}$.
## b)
- $B=\M{a 1 0;1 a 0;0 1 a}$ y $|B|=a(a^2-1)$.
- $|AB|=|A|\,|B|=0$ para cualquier $a$, porque $|A|=0$.
= $B$ es invertible si $a\neq0$, $a\neq1$ y $a\neq-1$; $AB$ no lo es nunca.
! Pensar que si $B$ es invertible también lo es $AB$.
# 22.5.2
Un almacén de legumbres al por mayor tiene sacos de dos tipos, con capacidad para 5 kg de peso y con capacidad para 10 kg de peso. Sólo tiene 180 sacos de capacidad 10 kg. Debe poner a la venta como mucho 2000 kg de alubias en sacos de ambos tipos. Por cada 3 sacos de 10 kg puede vender como mucho 2 sacos de 5 kg, y como mínimo tiene que poner a la venta 20 sacos de 5 kg y 60 de 10 kg. Por cada saco de 10 kg obtiene un beneficio de 5 € y por cada saco de 5 kg obtiene un beneficio de 2 €. Determine cuántos sacos de cada tipo debe vender para obtener el máximo beneficio y calcule el beneficio que se obtiene.
~ Sacos de legumbres | pl
> La frase difícil es «por cada 3 de 10 kg, como mucho 2 de 5 kg»: los pequeños no pasan de dos tercios de los grandes.
- $x$ sacos de 5 kg, $y$ de 10 kg. Beneficio: $B=2x+5y$.
- $y<=180$; $5x+10y<=2000$, es decir, $x+2y<=400$; $x<=\frac23y$, es decir, $3x<=2y$; $x>=20$; $y>=60$.
- Vértices: $(20,60)$, $(40,60)$, $(100,150)$, $(40,180)$ y $(20,180)$.
- Beneficio: 340, 380, 950, 980 y 940 euros.
= 40 sacos de 5 kg y 180 de 10 kg: 980 euros.
! Escribir la proporción al revés, $2x<=3y$.
%op 40,180 2*x+5*y
# 22.5.3
Se considera la función real de variable real
$$f(x)=\begin{cases}2x-a&\text{si }x<-2\\x^2&\text{si }-2<=x<=1\\x+b&\text{si }x>1\end{cases}$$
a) Determine los valores de $a$ y $b$ que hacen que $f$ sea continua en $\mathbb{R}$.
b) Para $a=b=-8$, calcule
$$\int_{-3}^0f(x)\,dx$$
~ Continuidad con dos parámetros e integral a trozos | continuidad definida
> Cada parámetro se fija en su empalme. La integral cruza $x=-2$: hay que partirla ahí.
## a)
- En $x=-2$: $-4-a=4$, $a=-8$.
- En $x=1$: $1+b=1$, $b=0$.
= $a=-8$ y $b=0$
## b)
- $\int_{-3}^{-2}(2x+8)\,dx=\left[x^2+8x\right]_{-3}^{-2}=-12-(-15)=3$.
- $\int_{-2}^0x^2\,dx=\left[\frac{x^3}3\right]_{-2}^0=\frac83$.
= $3+\frac83=\frac{17}3$
! Usar $x^2$ en todo el intervalo.
%f 0 | 2*x+8 ; -9 ; -2 & x^2 ; -2 ; 1 & x ; 1 ; 9 | | -5 4 -1.5 5.5
# 22.5.4
Sean $A$ y $B$ sucesos independientes de un experimento aleatorio con $P(B)=1/2$.
a) Calcule $P(A)$ para el caso en que $P(A\cup B)=3/4$.
b) Calcule $P(A)$ para el caso en que $P(A\cap B^c)=1/4$.
*Nota:* $B^c$ denota el suceso complementario de $B$.
~ Sucesos independientes | sucesos condicionada
> Si $A$ y $B$ son independientes, la intersección es el producto. Y también lo son $A$ y $B^c$.
## a)
- Con $p=P(A)$: $\frac34=p+\frac12-\frac p2$, es decir, $\frac p2=\frac14$.
= $P(A)=\frac12$
## b)
- $P(A\cap B^c)=p*\frac12=\frac14$.
= $P(A)=\frac12$
! Sumar $P(A)+P(B)$ sin restar la intersección: independientes no es incompatibles.
# 22.5.5
Para estimar la proporción poblacional de las familias que tienen internet en una determinada ciudad se ha tomado una muestra de familias al azar.
a) Si la proporción poblacional fuese $P=0.8$, determine el tamaño mínimo necesario de la muestra de familias para garantizar que, con una confianza del 99 %, el margen de error en la estimación no supera el 6 %.
b) Tomada al azar una muestra de 200 familias, se encontró que 170 tenían internet. Determine un intervalo de confianza al 95 % para la proporción de familias que tienen internet.
~ Familias con internet: tamaño e intervalo | proporcion tamano
> El error de una proporción es $z\sqrt{\frac{pq}n}$: en a) se despeja $n$ y en b) se calcula.
## a)
- $n>=\left(\frac{2.575}{0.06}\right)^2*0.8*0.2\approx294.69$.
= 295 familias.
## b)
- $\hat p=\frac{170}{200}=0.85$. Error: $1.96\sqrt{\frac{0.85*0.15}{200}}\approx0.0495$.
= $(0.8005;\,0.8995)$
! Escribir el 6 % como 6 y no como 0,06.
# 22.6.1
Se considera el sistema de ecuaciones lineales dependiente del parámetro $a\in\mathbb{R}$:
$$\begin{cases}2ax+z=1\\ax-y+z=0\\ay+z=a+1\end{cases}$$
a) Discuta la compatibilidad del sistema para diferentes valores de $a$.
b) Resuelva el sistema para $a=0$.
~ Un sistema que siempre tiene solución | discusion sistemas
> En los dos valores que anulan el determinante, una ecuación sobra. Este sistema no llega a ser incompatible nunca.
## a)
- $\D{2a 0 1;a -1 1;0 a 1}=-a^2-2a=-a(a+2)$.
- $a=0$: la primera y la tercera dicen lo mismo, $z=1$.
- $a=-2$: el doble de la segunda menos la primera es $-2y+z=-1$, justo la tercera.
= Determinado si $a\neq0$ y $a\neq-2$; indeterminado si $a=0$ o $a=-2$.
## b)
- $z=1$ y $-y+z=0$, luego $y=1$. La $x$ no aparece: puede ser cualquiera.
= $(x,y,z)=(t,1,1)$, con $t\in\mathbb{R}$.
! Dar $x=0$ porque no aparece en las ecuaciones: es libre, no cero.
# 22.6.2
La siguiente figura representa la gráfica de una función lineal a trozos $f:[0,6]->\mathbb{R}$
[graf -2 8 -3 6 | 0,4 3,0 6,-2 | Gráfica de dos tramos rectos: baja de (0, 4) a (3, 0) y sigue bajando, más despacio, hasta (6, −2)]
a) Determine razonadamente el valor de la integral definida $\displaystyle\int_0^3f(x)\,dx$
b) ¿Cuál número es mayor, $\displaystyle\int_0^3f(x)\,dx$ o $\displaystyle\int_0^6f(x)\,dx$? Razone su respuesta.
~ La integral como área, leída en una gráfica | definida areas
> No hace falta la fórmula de $f$: la integral es el área de un triángulo, con signo menos si queda bajo el eje.
## a)
- Entre 0 y 3, la gráfica y los ejes forman un triángulo de base 3 y altura 4, sobre el eje.
= $\frac{3*4}2=6$
## b)
- Entre 3 y 6 hay otro triángulo, de base 3 y altura 2, bajo el eje: su integral es $-3$.
- $\int_0^6f(x)\,dx=6-3=3$.
= Es mayor $\int_0^3f(x)\,dx$: 6 frente a 3.
! Sumar las dos áreas: eso sería el área total, no la integral.
%f 0 | 4-4*x/3 ; 0 ; 3 & -2*(x-3)/3 ; 3 ; 6 | | -1 7 -3 5
%area 0 0 3 6
# 22.6.3
Considere la función real de variable real dada por la siguiente expresión:
$$f(x)=\frac{x^3}{(x-K)^2}$$
a) Obtenga el valor de la constante $K$ para que la recta tangente a la función en $x=9$ sea paralela al eje de las $x$. Indique la expresión de dicha recta.
b) Para $K=3$, señale los intervalos de crecimiento y decrecimiento de la función $f(x)$ y clasifique los extremos relativos de esta función.
~ Tangente horizontal y extremos | derivadas monotonia
> Paralela al eje $OX$ es pendiente cero. La derivada, bien factorizada, sirve para los dos apartados.
## a)
- $f'(x)=\frac{3x^2(x-K)-2x^3}{(x-K)^3}=\frac{x^2(x-3K)}{(x-K)^3}$.
- $f'(9)=0$ pide $9=3K$, $K=3$. Y $f(9)=\frac{729}{36}=\frac{81}4$.
= $K=3$ y la recta $y=\frac{81}4$
## b)
- $f'(x)=\frac{x^2(x-9)}{(x-3)^3}$: positiva si $x<3$, negativa entre 3 y 9, positiva si $x>9$.
- En $x=0$ la derivada es cero, pero no cambia de signo.
= Crece en $(-\infty,3)$ y $(9,+\infty)$; decrece en $(3,9)$. Un solo extremo: mínimo en $\left(9,\frac{81}4\right)$.
! Dar un extremo en $x=0$, o un máximo en $x=3$, que no es del dominio.
%f 0 | x^3/(x-3)^2 | | -14 26 -14 46
# 22.6.4
Ganar en el juego del gambón depende de la actitud de los participantes. El 50 % de ellos son pesimistas y se sienten perdedores antes de haber jugado. El 30 % no lo ve claro y el resto son optimistas y se sienten ganadores antes de jugar. La probabilidad de que ganen los primeros es 0,5, de que ganen los segundos es 0,7 y de que ganen los últimos es 0,9.
a) ¿Cuál es la probabilidad de que un jugador escogido al azar gane el juego?
b) ¿Cuál es la probabilidad de que el ganador sea alguien que se haya sentido un perdedor antes de haber jugado el juego?
~ Pesimistas y optimistas | bayes condicionada
> Tres ramas según la actitud: 50 %, 30 % y 20 %. En b) ya se sabe que ha ganado.
## a)
- $0.5*0.5+0.3*0.7+0.2*0.9=0.25+0.21+0.18$.
= $0.64$
## b)
- $\frac{0.25}{0.64}$.
= $\approx0.3906$
! Contestar 0,25: esa es la probabilidad de ser pesimista y ganar, sin saber que ha ganado.
# 22.6.5
Sea una población donde observamos la variable aleatoria $X$ con distribución normal de media 20 y desviación típica 5. Sea $\overline X$ la media muestral de una muestra aleatoria de tamaño 25.
a) ¿Cuál es la distribución de $\overline X$?
b) Calcule $P(19<\overline X<22)$.
~ Distribución de la media muestral | media-muestral normal
> La media de la muestra tiene la misma media que la población y menos desviación: se divide entre $\sqrt{25}$.
## a)
- $\frac5{\sqrt{25}}=1$.
= $\overline X\sim N(20;\,1)$
## b)
- $P(-1<Z<2)=0.9772-(1-0.8413)$.
= $0.8185$
! Dividir entre 25 en vez de entre 5.
# 22.7.1
Sea $a\in\mathbb{R}$. Considere las matrices
$$A=\M{-a 1 1;0 -1 1;a 1 1},\quad B=\M{1 1 1;-1 1 0;1 1 2},\quad X=\M{x;y;z},\quad Y=\M{1;0;2}$$
a) Determine los valores del parámetro real $a$ para que $A$ tenga inversa.
b) Calcule, para $a=1$, la solución del sistema $(A-B)X=Y$.
# 22.7.2
Sea $S$ la región del plano definida por
$$7y-8x<=3400,\quad3x-8y<=2000,\quad11x+14y>=9500,\quad x<=1200,\quad y<=1000$$
a) Represente gráficamente la región $S$ y calcule las coordenadas de sus vértices.
b) Obtenga el valor mínimo de la función $f(x,y)=2x+y$ en $S$, indicando el punto de la región en el cual se alcanza.
# 22.7.3
Considere las funciones reales de variable real $f(x)=x^2-4x+3$ y $g(x)=-x^2+ax+3$.
a) Se define $h(x)$ de la siguiente manera:
$$h(x)=\begin{cases}f(x)&\text{si }x<=1\\g(x)&\text{si }x>1\end{cases}$$
¿Qué valor debe darle a la constante $a\in\mathbb{R}$ para que la función $h$ sea continua en $\mathbb{R}$?
b) Para $a=2$, halle el área de la región acotada del plano que está delimitada por las gráficas de $f$ y de $g$.
# 22.7.4
Supongamos que el espacio muestral de cierto experimento aleatorio es la unión de los sucesos $A$ y $B$. Esto es, $E=A\cup B$. Además suponga que $P(A\cap B)=0.2$ y $P(B)=0.7$.
a) Calcule $P(A^c)$.
b) Calcule $P(A^c\cup B^c)$.
*Nota:* $A^c$ y $B^c$ son, respectivamente, los sucesos complementarios de $A$ y $B$.
# 22.7.5
Una muestra de tornillos, tomada de una compañía encargada de fabricarlos, ha permitido obtener un intervalo de confianza del 95 % para estimar la proporción de tornillos con defectos de fabricación, siendo 0,2 y 0,3 los extremos de dicho intervalo.
a) Estime la proporción de tornillos con defectos de fabricación a partir de esa muestra y dé una cota del error de estimación al nivel de confianza considerado.
b) Utilizando el mismo nivel de confianza, ¿cuál sería el error máximo de estimación si esa misma proporción se hubiera observado en una muestra de 700 tornillos?
# 22.8.1
Considere el sistema de ecuaciones lineales dependiente del parámetro $a\in\mathbb{R}$:
$$\begin{cases}x+ay+z=2\\x-az=0\\x+y+z=2\end{cases}$$
a) Discuta la compatibilidad del sistema para los diferentes valores de $a$.
b) Resuelva el sistema para $a=0$.
# 22.8.2
a) Determine los valores de los parámetros $a,b\in\mathbb{R}$ para que la función $f(x)=ax+\dfrac bx$ verifique que $f(2)=4$ y $f'(2)=0$.
b) Encuentre todas las asíntotas de la función $g(x)=x+\dfrac1x$.
# 22.8.3
Un investigador ha desarrollado un fertilizante para un determinado cultivo. Los estudios de mercado indican que los ingresos, $I(x)$, en miles de euros, vienen expresados por la función
$$I(x)=x\,\frac{170-0.85x}5,$$
en la que $x$ representa la demanda del producto, expresada en miles de litros. Por otra parte, los costes de producción que asume la empresa, en miles de euros, se expresan en función de la demanda mediante la función $C(x)=10+2x+x^2$.
a) Proporcione una expresión para la función beneficio en términos de la demanda $x$ y encuentre la cantidad de producto que debería venderse para maximizarlo. Obtenga también el beneficio máximo.
b) Determine entre qué valores debería encontrarse la cantidad demandada de fertilizante para que el coste medio, $C(x)/x$, no supere los diez mil euros.
*Nota:* Exprese los resultados con 2 cifras decimales.
# 22.8.4
Tres amigas (Ana, Berta y Carla) elaboran una lista para hacer una fiesta sorpresa a una compañera de trabajo. Ana enviará el 30 % de las invitaciones, Berta el 40 % y Carla las restantes. El 2 % de los nombres de la lista de Ana son incorrectos y las invitaciones no llegarán a su destino. En las listas de Berta y Carla, los porcentajes de nombres incorrectos son 3 % y 1 %, respectivamente.
a) Calcule la probabilidad de que una invitación no llegue a su destino.
b) Si una invitación no llegó a su destino, ¿cuál es la probabilidad de que la haya enviado Ana?
# 22.8.5
Considere una población donde observamos una variable aleatoria $X$ con distribución normal de media desconocida y desviación típica igual a 15. Se toma una muestra aleatoria simple para estimar la media muestral que arroja un intervalo de confianza cuyos extremos son 157,125 y 182,875.
a) Calcule el valor de la media muestral.
b) Si el tamaño de la muestra es 9, ¿cuál es el nivel de confianza para este intervalo?
# 22.1.1
Se considera la matriz $A=\M{2 1 1;1 a 2;0 1 1}$
a) Determine los valores del parámetro real $a$ para los cuales la matriz $A$ es invertible.
b) Calcule, para $a=0$, la matriz inversa $A^{-1}$.
# 22.1.2
Sea $S$ la región del plano definida por:
$$x+y>=3,\quad2x+y<=8,\quad x+2y<=10,\quad x>=0,\quad y>=0$$
a) Represente gráficamente la región $S$ y calcule las coordenadas de sus vértices.
b) Obtenga el valor máximo de la función $f(x,y)=2x+3y$ en $S$, indicando el punto de la región en el cual se alcanza el máximo y el valor máximo alcanzado.
# 22.1.3
Se considera la función real de variable real $f(x)=\sqrt{1+x^2}$
a) Calcule la ecuación de la recta tangente a la gráfica de $f(x)$ en el punto de abscisa $x=0$.
b) Calcule $\displaystyle\int_0^12xf(x)\,dx$
# 22.1.4
Una empresa de reparto de comida a domicilio reparte platos de dos restaurantes. El 60 % de los platos que reparte proceden del primer restaurante y el 40 % restante del segundo. El 50 % de los platos que reparte del primer restaurante están cocinados con productos ecológicos, siendo este porcentaje de un 80 % para el segundo restaurante. Elegido un plato al azar:
a) Calcule la probabilidad de que esté cocinado con productos ecológicos.
b) Si el plato seleccionado no está cocinado con productos ecológicos, obtenga la probabilidad de que proceda del segundo restaurante.
# 22.1.5
El tiempo diario de juego con videoconsolas de un estudiante de secundaria sigue una distribución normal de media $\mu$ y desviación típica 0,25 horas.
a) Se toma una muestra aleatoria simple de tamaño 25. Calcule la probabilidad de que la media muestral $\overline X$ no supere las 2,9 horas si $\mu=2.75$ horas.
b) Sabiendo que para una muestra aleatoria simple de 64 personas se ha obtenido un intervalo de confianza $(2.9388;\,3.0613)$ para $\mu$, determine el nivel de confianza con el que se obtuvo dicho intervalo.
# 22.2.1
Se considera el sistema de ecuaciones dependiente del parámetro real $a$:
$$\begin{cases}x-y+z=2\\x-y+az=-1\\2x+y+z=6\end{cases}$$
a) Discuta el sistema en función de los valores del parámetro real $a$.
b) Resuelva el sistema para $a=-2$.
# 22.2.2
Se considera la función real de variable real definida por
$$f(x)=\frac{10}{x^2+2x-3}$$
a) Determine el dominio de $f(x)$ y calcule sus asíntotas.
b) Obtenga los intervalos de crecimiento y decrecimiento de $f(x)$ y determine los extremos relativos indicando si corresponden a máximos o mínimos.
# 22.2.3
Considere la función real de variable real definida por:
$$f(x)=\begin{cases}ax^2-2x&\text{si }x<=2\\\ln(x-1)&\text{si }x>2\end{cases}$$
a) Determine para qué valores de $a\in\mathbb{R}$ la función $f(x)$ es continua en su dominio.
b) Para $a=1$, halle el área de la región acotada delimitada por la función $f(x)$, el eje de abscisas y las rectas $x=-1$, $x=0$.
# 22.2.4
Entre los deportistas profesionales, el 50 % disfrutan de una beca de alto rendimiento y el 30 % está cursando estudios superiores. Se sabe también que el 10 % de los deportistas profesionales disfrutan de una beca de alto rendimiento y además están cursando estudios superiores. Seleccionado un deportista profesional al azar, calcule la probabilidad de que:
a) Disfrute de una beca de alto rendimiento o esté cursando estudios superiores.
b) No disfrute de una beca de alto rendimiento, sabiendo que no está cursando estudios superiores.
# 22.2.5
Una empresa que gestiona una aplicación de movilidad sostenible sabe que el tiempo que tardan en llegar a la universidad en coche los estudiantes se puede aproximar por una variable aleatoria normal de media $\mu$ minutos y desviación típica $\sigma=6$ minutos.
a) Una muestra aleatoria simple de 81 universitarios proporciona un tiempo medio de traslado hasta la universidad de 44 minutos. Calcule el intervalo de confianza al 90 % para estimar $\mu$.
b) Determine el tamaño mínimo de una muestra aleatoria simple para obtener un intervalo de confianza para $\mu$ de amplitud a lo sumo de 3 minutos, con un nivel de confianza del 95 %.
# 22.3.1
Se considera la matriz $A=\M{2 0 1;a -1 1;0 a 1}$.
a) Determine los valores del parámetro real $a$ para los cuales la matriz $A$ es invertible.
b) Calcule $A^{-1}$ para $a=1$.
# 22.3.2
El dueño de una empresa que organiza fiestas infantiles quiere hacer chocolate con leche y dispone para la mezcla de 30 litros de leche y 20 litros de chocolate líquido. Por cada litro de chocolate debe echar como máximo 3 litros de leche, y por cada litro de leche debe echar como máximo 1,6 litros de chocolate. Además, solo dispone de botellas para envasar 45 litros de chocolate con leche. Por cada litro de leche de la mezcla puede obtener un beneficio de 1€ y por cada litro de chocolate un beneficio de 2€. Determine cuántos litros de leche y de chocolate líquido debe mezclar para obtener el máximo beneficio y calcule el beneficio que se obtiene.
# 22.3.3
La figura dada representa la gráfica de cierta función $f$.
[curva -3 6 -2 3 | -2,0,3.4 -1,2,0 0,1.4,-1.1 1,0,0 2,1.5,0 3,0,-1.7 4,-1,0 5,0,1.1 | Curva suave: sale de (−2, 0), sube hasta (−1, 2), baja a tocar el eje en (1, 0), sube a (2; 1,5), cruza el eje en (3, 0), baja hasta (4, −1) y acaba en (5, 0)]
La gráfica representada tiene tangentes horizontales en $x=-1$, $x=1$, $x=2$ y $x=4$.
a) Determine razonadamente los intervalos en los que $f'(x)>0$.
b) Determine razonadamente cuál es el signo de
$$\int_{-2}^5f(x)\,dx$$
# 22.3.4
Sean $A$ y $B$ sucesos de un experimento aleatorio tales que: $P(A)=0.6$, $P(A|B)=0.4$ y $P(A|B^c)=0.8$. Siendo $B^c$ el suceso complementario de $B$. Calcule:
a) $P(B)$.
b) ¿Son $A$ y $B$ independientes? Justifique su respuesta.
# 22.3.5
Una cementera rellena sacos de cemento cuyo peso en kilogramos se puede aproximar por una variable aleatoria con distribución normal de media desconocida y desviación típica igual a 2 kg.
a) Se toma una muestra aleatoria de tamaño 20 y se obtiene que su media muestral es 50 kg. Determine un intervalo de confianza del 99 % para el peso medio de un saco de cemento.
b) Determine el tamaño mínimo de la muestra para que el error máximo cometido en la estimación de la media sea menor que 1 kilogramo, con un nivel de confianza del 90 %.
# 22.4.1
Se considera el sistema de ecuaciones lineales dependiente del parámetro $a\in\mathbb{R}$:
$$\begin{cases}x+ay+z=a\\ax-y-az=0\\x+y+z=1\end{cases}$$
a) Discuta el sistema para los diferentes valores de $a$.
b) Resuelva el sistema para $a=2$.
# 22.4.2
Considere la función real de variable real
$$f(x)=\frac{x^2-x+1}{x-1}$$
a) Determine sus asíntotas (verticales, horizontales y oblicuas).
b) Calcule $f'(x)$ y halle el valor de $f'(2)$.
# 22.4.3
Un escultor quiere dividir un alambre muy fino en dos trozos que se utilizarán para delimitar, respectivamente, un cuadrado y un rectángulo cuya base debe medir el doble que su altura. Posteriormente, se fabricarán ambas figuras planas con un material que cuesta 16 céntimos de euro/cm² para el cuadrado y 10 céntimos de euro/cm² para el rectángulo. Si el alambre inicial mide 450 cm, determine la función de coste total de ambas figuras. Obtenga la longitud de cada trozo de alambre para que el coste total de estas piezas sea mínimo.
*Sugerencia:* Exprese el coste total en función de la altura del rectángulo y utilice 3 cifras decimales para realizar los cálculos.
# 22.4.4
Una carta escogida al azar es eliminada (sin ser vista) de un mazo de 52 cartas de póker, en el que hay 13 cartas de cada palo (diamantes, corazones, picas y tréboles). Una vez eliminada, se escoge al azar una carta, entre las que quedan en el mazo, y esta segunda carta es observada.
a) Calcule la probabilidad de que la carta observada sea de diamantes.
b) Si la carta observada no es diamantes, calcule la probabilidad de que la carta eliminada tampoco lo haya sido.
# 22.4.5
Considere una población donde observamos una variable aleatoria $X$ con distribución normal de media $\mu$ y desviación típica $\sigma$. Sea $\overline X$ la media muestral de una muestra aleatoria de tamaño 10.
a) Determine el valor de $\sigma$ sabiendo que $I=(58.2;\,73.8)$ es un intervalo de confianza del 95 % para $\mu$.
b) Si $\sigma=20$, calcule $P(-10<\overline X-\mu<10)$.
`);
