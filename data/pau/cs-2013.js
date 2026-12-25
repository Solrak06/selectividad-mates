PAU('cs', String.raw`
# 13.3.1
Dada la matriz $A=\M{3 2 0;1 0 -1;1 1 1}$.
a) Calcúlese $A^{-1}$
b) Resuélvase el sistema de ecuaciones dado por $A*\M{x;y;z}=\M{1;0;1}$
~ La inversa que resuelve un sistema | inversa sistemas
> Con la inversa ya calculada, el sistema es un solo producto: $X=A^{-1}B$.
## a)
- $|A|=3(0+1)-2(1+1)=-1$. La traspuesta de los adjuntos, cambiada de signo.
= $A^{-1}=\M{-1 2 2;2 -3 -3;-1 1 2}$
## b)
- $\M{-1 2 2;2 -3 -3;-1 1 2}\M{1;0;1}$.
= $x=1$, $y=-1$, $z=1$
! Olvidar dividir entre $-1$, que cambia todos los signos.
# 13.3.2
Se desea maximizar la función $f(x,y)=64.8x+76.5y$ sujeta a las siguientes restricciones:
$$6x+5y<=700,\quad2x+3y<=300,\quad x>=0,\quad y>=0$$
a) Represéntese gráficamente la región de soluciones factibles y calcúlense las coordenadas de sus vértices.
b) Determínese el valor máximo de $f$ sobre la región, indicando el punto donde se alcanza dicho máximo.
~ Dos recursos limitados | pl
> El triple de la segunda restricción es $6x+9y=900$: restada a la primera da el vértice sin fracciones.
## a)
- $6x+5y=700$ y $2x+3y=300$: $4y=200$, $(75,50)$. Con los ejes: $\left(\frac{350}3,0\right)$ y $(0,100)$.
= Recinto de vértices $(0,0)$, $\left(\frac{350}3,0\right)$, $(75,50)$ y $(0,100)$.
## b)
- $f$ vale, en ese orden, 0, 7560, 8685 y 7650.
= Máximo 8685, en $(75,50)$.
! Tomar como vértices los cortes con los ejes que quedan fuera: $(150,0)$ y $(0,140)$.
%op 75,50 64.8*x+76.5*y
# 13.3.3
Se considera la función real de variable real definida por $f(x)=3e^{-2x}$
a) Obténgase la ecuación de la recta tangente a la gráfica de $f$ en el punto $x=0$
b) Calcúlese el área de la región plana acotada limitada por la gráfica de $f$, las rectas $x=0$, $x=0.5$ y el eje de abscisas.
~ Una exponencial que baja | derivadas areas
> La función siempre es positiva: el área es la integral, sin partir nada.
## a)
- $f(0)=3$. $f'(x)=-6e^{-2x}$ y $f'(0)=-6$.
= $y=-6x+3$
## b)
- $\int_0^{0.5}3e^{-2x}dx=\left[-\frac32e^{-2x}\right]_0^{0.5}=-\frac3{2e}+\frac32$.
= $\frac32\left(1-\frac1e\right)\approx0.9482$ u²
! Multiplicar por $-2$ al integrar en lugar de dividir.
%f 0 | 3*exp(-2*x) | 3-6*x | -.8 2 -2 8
%f 1 | 3*exp(-2*x) | | -.6 1.8 -.8 6
%area 1 0 0.5 1.5*(1-exp(-1))
# 13.3.4
Al analizar las actividades de ocio de un grupo de trabajadores fueron clasificados como deportistas o no deportistas y como lectores o no lectores. Se sabe que el 55 % de los trabajadores se clasificaron como deportistas o lectores, el 40 % como deportistas y el 30 % lectores. Se elige un trabajador al azar:
a) Calcúlese la probabilidad de que sea deportista y no lector.
b) Sabiendo que el trabajador elegido es lector, calcúlese la probabilidad de que sea deportista.
~ Deportistas y lectores | sucesos condicionada
> $40+30=70$, pero la unión es 55: los 15 que sobran están contados dos veces.
## a)
- $P(D\cap L)=0.40+0.30-0.55=0.15$ y $P(D\cap\overline L)=0.40-0.15$.
= $0.25$
## b)
- $\frac{0.15}{0.30}$.
= $0.5$
! Leer «deportistas o lectores» como quienes son las dos cosas.
# 13.3.5
El número de megabytes (Mb) descargados mensualmente por el grupo de clientes de una compañía de telefonía móvil con la tarifa $AA$ se puede aproximar por una distribución normal con media 3,5 Mb y una desviación típica igual a 1,4 Mb. Se toma una muestra aleatoria de tamaño 24.
a) ¿Cuál es la probabilidad de que la media muestral sea inferior a 3,37 Mb?
b) Supóngase ahora que la media poblacional es desconocida y que la media muestral toma el valor de 3,42 Mb. Obténgase un intervalo de confianza al 95 % para la media de la población.
~ Megabytes al mes | media-muestral intervalos
> La misma desviación de la media muestral, $\frac{1.4}{\sqrt{24}}$, sirve en los dos apartados.
## a)
- $\frac{1.4}{\sqrt{24}}\approx0.2858$ y $\frac{3.37-3.5}{0.2858}\approx-0.45$.
- $P(Z<-0.45)=1-0.6736$.
= $0.3264$
## b)
- $E=1.96*0.2858\approx0.56$.
= $(2.86;\,3.98)$ Mb
! Tipificar con 1,4, la desviación de un solo cliente.
# 13.4.1
Se considera el sistema de ecuaciones dependiente del parámetro real $a$:
$$\begin{cases}ax-2y=2\\3x-y-z=-1\\x+3y+z=1\end{cases}$$
a) Discútase en función de los valores del parámetro $a\in\mathbb{R}$.
b) Resuélvase para $a=1$.
~ Sumar para quitar la z | discusion sistemas
> Segunda más tercera: $4x+2y=0$. Comparada con la primera, descubre el valor problemático.
## a)
- $|A|=\D{a -2 0;3 -1 -1;1 3 1}=2a+8$.
- Si $a=-4$: la primera es $4x+2y=-2$, y las otras dos dan $4x+2y=0$.
= Determinado si $a\neq-4$; incompatible si $a=-4$.
## b)
- $x-2y=2$ y $4x+2y=0$: $5x=2$, $x=\frac25$, $y=-\frac45$. De la tercera, $z=3$.
= $x=\frac25$, $y=-\frac45$, $z=3$
! Olvidar el 0 de la $z$ en la primera ecuación.
# 13.4.2
Se considera la función real de variable real
$$f(x)=\begin{cases}e^x&\text{si }x<0\\\dfrac{a+3x}{x^2-4x+3}&\text{si }x>=0\end{cases}$$
a) Estúdiese la continuidad de $f$ en $x=0$ para los distintos valores del parámetro $a$.
b) Determínense las asíntotas de la función.
~ Asíntotas que dependen de una letra | continuidad limites
> Una vertical desaparece si el numerador se anula en el mismo punto: hay que mirarlo según $a$.
## a)
- Por la izquierda, $e^0=1$. $f(0)=\frac a3$.
= Continua en $x=0$ si $a=3$; discontinua si $a\neq3$.
## b)
- $x^2-4x+3=(x-1)(x-3)$. El numerador vale $a+3$ en 1 y $a+9$ en 3.
- Hacia $-\infty$, $e^x->0$. Hacia $+\infty$, el denominador tiene mayor grado.
= Horizontal $y=0$ a los dos lados. Verticales $x=1$ (salvo si $a=-3$) y $x=3$ (salvo si $a=-9$).
! Dar las dos verticales sin mirar el numerador.
%f 1 | exp(x) ; -60 ; 0 & (3+3*x)/(x^2-4*x+3) ; 0 ; 60 | | -5 11 -20 20
# 13.4.3
Se considera la función real de variable real definida por $f(x)=x(5-x)^2$
a) Determínense los intervalos de crecimiento y decrecimiento de $f$.
b) Determínense los intervalos de concavidad y convexidad de $f$.
~ Sacar factor común en la derivada | monotonia curvatura
> En la derivada se repite el factor $5-x$: sacarlo evita resolver una ecuación de segundo grado.
## a)
- $f'(x)=(5-x)^2-2x(5-x)=(5-x)(5-3x)$, que se anula en $\frac53$ y 5.
= Crece en $\left(-\infty,\frac53\right)$ y $(5,+\infty)$; decrece en $\left(\frac53,5\right)$.
## b)
- $f'(x)=3x^2-20x+25$ y $f''(x)=6x-20=0$ en $x=\frac{10}3$.
= Forma $\cap$ en $\left(-\infty,\frac{10}3\right)$ y forma $\cup$ en $\left(\frac{10}3,+\infty\right)$.
! Derivar $(5-x)^2$ como $2(5-x)$: falta el $-1$ de dentro.
%f 1 | x*(5-x)^2 | | -1 7.4 -10 26
# 13.4.4
Una tienda de trajes de caballero trabaja con tres sastres. Un 5 % de los clientes atendidos por el sastre $A$ no queda satisfecho, tampoco el 8 % de los atendidos por el sastre $B$ ni el 10 % de los atendidos por el sastre $C$. El 55 % de los arreglos se encargan al sastre $A$, el 30 % al $B$ y el 15 % restante al $C$. Calcúlese la probabilidad de que:
a) Un cliente no quede satisfecho con el arreglo.
b) Si un cliente no ha quedado satisfecho, le haya hecho el arreglo el sastre $A$
~ Tres sastres | bayes condicionada
> $A$ es quien menos falla, pero hace más de la mitad de los arreglos: sigue siendo el origen más probable de una queja.
## a)
- $0.55*0.05+0.30*0.08+0.15*0.10=0.0275+0.024+0.015$.
= $0.0665$
## b)
- $\frac{0.0275}{0.0665}$.
= $\approx0.4135$
! Dar 0,05 en b): es la probabilidad al revés.
# 13.4.5
La duración en horas de un determinado tipo de bombillas se puede aproximar por una distribución normal de media $\mu$ y desviación típica igual a 1940 h. Se toma una muestra aleatoria simple.
a) ¿Qué tamaño muestral se necesitaría como mínimo para que, con nivel de confianza del 95 %, el valor absoluto de la diferencia entre $\mu$ y la duración media observada $\overline X$ de esas bombillas sea inferior a 100 h?
b) Si el tamaño de la muestra es 225 y la duración media observada $\overline X$ es de 12415 h, obténgase un intervalo de confianza al 90 % para $\mu$.
~ La duración de las bombillas | tamano intervalos
> «El valor absoluto de la diferencia» es otra forma de decir el error.
## a)
- $1.96*\frac{1940}{\sqrt n}<100$, así que $\sqrt n>38.024$ y $n>1445.82$.
= 1446 bombillas
## b)
- $E=1.645*\frac{1940}{15}\approx212.75$.
= $(12202.25;\,12627.75)$ horas
! Usar 1,96 también en b).
# 13.5.1
Se considera el sistema de ecuaciones:
$$\begin{cases}x+2y+3z=-2\\x+ay=-2a-1\\4x+y+5z=-1\end{cases}$$
a) Resuélvase en el caso $a=1$.
b) Discútase en función del parámetro $a\in\mathbb{R}$.
~ Una solución que vale siempre | sistemas discusion
> $y=-2$, $x=-1$ cumple $x+ay=-2a-1$ para cualquier $a$: el sistema nunca puede ser incompatible.
## a)
- $x=-3-y$. En las otras: $y+3z=1$ y $-3y+5z=11$. De ahí, $z=1$ e $y=-2$.
= $x=-1$, $y=-2$, $z=1$
## b)
- $|A|=\D{1 2 3;1 a 0;4 1 5}=-7a-7$.
- Si $a=-1$: la solución de a) sigue valiendo, así que es compatible, con rango 2.
= Determinado si $a\neq-1$; indeterminado si $a=-1$.
! Dar $a=-1$ como incompatible sin comprobarlo.
# 13.5.2
Calcúlese la derivada de cada una de las funciones siguientes ($\ln x$ denota al logaritmo neperiano de $x$):
a) $f(x)=(x^3+2x)*\ln x$
b) $g(x)=\dfrac{2x}{x-1}*e^{x^2}$
~ Dos productos que se derivan | derivadas
> Las dos son productos: primera derivada por la segunda sin derivar, más la primera sin derivar por la derivada de la segunda.
## a)
- $(3x^2+2)\ln x+(x^3+2x)*\frac1x$.
= $f'(x)=(3x^2+2)\ln x+x^2+2$
## b)
- $\frac{-2}{(x-1)^2}e^{x^2}+\frac{2x}{x-1}*2xe^{x^2}$, y se saca factor común.
= $g'(x)=\frac{4x^3-4x^2-2}{(x-1)^2}e^{x^2}$
! Derivar $e^{x^2}$ y dejarla igual: falta el $2x$.
# 13.5.3
Se considera la función real de variable real $f(x)=2x^2+2x-4$
a) Represéntese gráficamente $f$.
b) Calcúlese el área del recinto plano acotado limitado por la gráfica de $f$ y el eje de abscisas.
~ Una parábola bajo el eje | representacion areas
> Entre los cortes la parábola está por debajo del eje: la integral sale negativa y el área es su valor absoluto.
## a)
- $2(x-1)(x+2)=0$: $x=1$ y $x=-2$. Vértice en $\left(-\frac12,-\frac92\right)$. $f(0)=-4$.
= Parábola con las ramas hacia arriba, que corta al eje $X$ en $-2$ y 1.
## b)
- $\int_{-2}^1(2x^2+2x-4)\,dx=\left[\frac{2x^3}3+x^2-4x\right]_{-2}^1=-\frac73-\frac{20}3=-9$.
= $9$ u²
! Dar $-9$ como área.
%f 1 | 2*x^2+2*x-4 | | -3.6 2.6 -6 8
# 13.5.4
En un instituto se imparten únicamente dos lenguas extranjeras: inglés y francés. El 72 % de los alumnos de ese instituto estudia inglés y el 42 % estudia francés. Todos los alumnos estudian al menos una lengua extranjera. Si se elige un alumno al azar, calcúlese la probabilidad de que:
a) Estudie inglés y francés.
b) Estudie inglés, y no estudie francés.
~ Inglés, francés o las dos | sucesos
> Como nadie se queda sin lengua, quien no estudia francés estudia inglés.
## a)
- $0.72+0.42-1$.
= $0.14$
## b)
- $0.72-0.14$, que es también $1-0.42$.
= $0.58$
! Contestar 0,72 en b): incluye a quienes estudian las dos.
# 13.5.5
La altura en centímetros de los individuos de una población se puede aproximar por una distribución normal de media $\mu$ y desviación típica igual a 20 cm.
a) En una muestra aleatoria simple de 500 individuos se ha obtenido una altura media de 174 cm. Obténgase un intervalo de confianza al 95 % para $\mu$
b) ¿Cuál debe ser el tamaño mínimo de la muestra para que el correspondiente intervalo de confianza para $\mu$, al 90 %, tenga de amplitud a lo sumo 5 cm?
~ La altura de una población | intervalos tamano
> La amplitud es el doble del error: 5 cm de amplitud son 2,5 de error.
## a)
- $E=1.96*\frac{20}{\sqrt{500}}\approx1.75$.
= $(172.25;\,175.75)$ cm
## b)
- $1.645*\frac{20}{\sqrt n}<=2.5$, así que $\sqrt n>=13.16$ y $n>=173.19$.
= 174 individuos
! Usar 5 como error: saldría una muestra cuatro veces menor.
# 13.6.1
Encuéntrese la matriz $X$ que verifica
$$\M{2 0;4 1}*X=\M{2 -1;-1 2}*X+\M{11 3;-7 -2}$$
~ Pasar X al mismo lado | ecmatriciales
> Se restan las dos matrices que multiplican a $X$ antes de buscar ninguna inversa.
- $\left(\M{2 0;4 1}-\M{2 -1;-1 2}\right)X=\M{0 1;5 -1}X=\M{11 3;-7 -2}$.
- La primera fila dice que la segunda de $X$ es $(11,3)$; la segunda, que $5F_1=(-7,-2)+(11,3)=(4,1)$.
= $X=\M{4/5 1/5;11 3}$
! Dividir matrices o sacar $X$ por el lado que no es.
# 13.6.2
Sea $C$ la región del plano delimitada por el sistema de inecuaciones
$$\begin{cases}2x-y>=1\\x+y>=5\\7x+y<=35\end{cases}$$
a) Represéntese la región $C$ y calcúlense las coordenadas de sus vértices.
b) Calcúlense los valores máximo y mínimo absolutos de la función $f(x,y)=3x-2y$ sobre la región $C$, determinando los puntos donde se alcanzan dichos valores máximo y mínimo.
~ Un triángulo que toca el eje | pl
> Tres rectas, tres cortes: los tres resultan ser vértices.
## a)
- $2x-y=1$ y $x+y=5$: $(2,3)$. $x+y=5$ y $7x+y=35$: $(5,0)$. $2x-y=1$ y $7x+y=35$: $(4,7)$.
= Triángulo de vértices $(2,3)$, $(5,0)$ y $(4,7)$.
## b)
- $f$ vale, en ese orden, 0, 15 y $-2$.
= Máximo 15, en $(5,0)$; mínimo $-2$, en $(4,7)$.
! Pensar que el mínimo es 0 por no calcular los tres valores.
%op 5,0 3*x-2*y
# 13.6.3
Supongamos que el consumo eléctrico de un país (expresado en gigavatios) entre las 0 y las 8 horas viene dado por la función $c(x)=10x-x^2+16$, con $0<=x<=8$.
a) Determínese cuáles son el consumo máximo y el mínimo en ese intervalo de tiempo, y los instantes en los que se alcanzan.
b) Calcúlese $\dfrac{\int_0^8c(x)\,dx}8$ (que representa el consumo medio a lo largo de esas 8 horas).
~ El consumo de una noche | optimizacion economia definida
> En un intervalo cerrado, los extremos pueden estar donde se anula la derivada o en los bordes: hay que mirar los tres puntos.
## a)
- $c'(x)=10-2x=0$ en $x=5$. $c(0)=16$, $c(5)=41$ y $c(8)=32$.
= Máximo, 41 gigavatios a las 5 horas; mínimo, 16 gigavatios a las 0 horas.
## b)
- $\frac18\left[5x^2-\frac{x^3}3+16x\right]_0^8=\frac18*\frac{832}3$.
= $\frac{104}3\approx34.67$ gigavatios
! Dar el consumo de las 8 horas como mínimo por ser el final.
%f 0 | 10*x-x^2+16 ; 0 ; 8 | | -1 9 -4 46
# 13.6.4
a) Sean $A$ y $B$ dos sucesos de un mismo espacio muestral. Sabiendo que $P(A)=0.6$, $P(B)=0.4$ y $P(A\cup B)=0.8$, determínese la probabilidad de $A$ condicionado a que $B$ haya ocurrido.
b) Sean $C$ y $D$ dos sucesos de un mismo espacio muestral. Sabiendo que $P(C)=0.4$, $P(D)=0.5$ y que $C$ y $D$ son incompatibles, determínese $P(C\cup D)$.
~ Uniones con y sin parte común | sucesos condicionada
> En a) hay parte común y hay que calcularla; en b) no hay, y la unión es una suma.
## a)
- $P(A\cap B)=0.6+0.4-0.8=0.2$ y $\frac{0.2}{0.4}$.
= $0.5$
## b)
- $0.4+0.5$.
= $0.9$
! Dividir entre $P(A)$ en a): el que ha ocurrido es $B$.
# 13.6.5
Una envasadora empaqueta naranjas en bolsas. Para realizar un control de calidad, se tomó una muestra del peso real de 8 bolsas y se obtuvieron los siguientes resultados:
$$2.4\quad1.8\quad2\quad2.4\quad2.2\quad2\quad1.6\quad2.2$$
El peso de las bolsas que salen de esa planta de envasado se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ y desviación típica 0,5 kg.
a) Obténgase un intervalo de confianza, al 95 %, para la media poblacional $\mu$
b) Hállese el error máximo que se cometería en la estimación de $\mu$ usando el intervalo de confianza anterior.
~ Bolsas de naranjas | intervalos
> El error de b) ya se ha calculado al hacer el intervalo: es la mitad de su amplitud.
## a)
- $\overline x=\frac{16.6}8=2.075$ y $E=1.96*\frac{0.5}{\sqrt8}\approx0.3465$.
= $(1.7285;\,2.4215)$ kg
## b)
- Es el valor de $E$.
= 0,3465 kg
! Dar la amplitud entera, 0,693.
# 13.1.1
Discútase el sistema siguiente en función del parámetro $a\in\mathbb{R}$:
$$\begin{cases}x-y=a\\x+az=0\\2x-y+a^2z=1\end{cases}$$
~ Discusión con 0 y 1 | discusion sistemas
> Con $a=1$, la tercera es la suma de las dos primeras.
- $|A|=\D{1 -1 0;1 0 a;2 -1 a^2}=a^2-a=a(a-1)$.
- Si $a=0$: $x=0$, $y=0$ y la tercera pide $0=1$.
- Si $a=1$: sumando las dos primeras, $2x-y+z=1$, que es la tercera.
= Determinado si $a\neq0$ y $a\neq1$; incompatible si $a=0$; indeterminado si $a=1$.
! Dividir entre $a$ y perder el caso $a=0$.
# 13.1.2
Dada la función real de variable real $f(x)=\dfrac{3x^2-5}{x+1}$
a) Hállense sus asíntotas horizontales, verticales y oblicuas.
b) Hállense los puntos de corte de la gráfica de $f$ con los ejes de coordenadas y sus intervalos de crecimiento y decrecimiento.
~ Una racional que siempre crece | limites monotonia
> Al dividir, $f(x)=3x-3-\frac2{x+1}$: se ven la oblicua y el crecimiento.
## a)
- En $-1$ el numerador vale $-2$. En el infinito, $\frac2{x+1}->0$.
= Vertical $x=-1$ y oblicua $y=3x-3$; no hay horizontales.
## b)
- $3x^2=5$: $x=\pm\sqrt{\frac53}\approx\pm1.29$. $f(0)=-5$.
- $f'(x)=3+\frac2{(x+1)^2}>0$.
= Cortes $\left(\pm\sqrt{\frac53},0\right)$ y $(0,-5)$. Crece en $(-\infty,-1)$ y en $(-1,+\infty)$.
! Buscar extremos: el numerador de la derivada, $3x^2+6x+5$, no se anula nunca.
%f 0 | (3*x^2-5)/(x+1) | 3*x-3 | -6 5 -26 20
%f 1 | (3*x^2-5)/(x+1) | | -6 5 -26 20
# 13.1.3
Dada la función real de variable real
$$f(x)=\begin{cases}-x^2-3x+5&\text{si }x<=1\\x^2&\text{si }x>1\end{cases}$$
a) Estúdiese la continuidad de la función en $\mathbb{R}$.
b) Calcúlese $\displaystyle\int_0^2f(x)\,dx$
~ Una integral que cambia de trozo | continuidad definida
> El 1 está dentro de $[0,2]$: la integral se parte ahí.
## a)
- Los dos trozos son polinomios. En 1: $-1-3+5=1$ y $1^2=1$.
= Continua en todo $\mathbb{R}$.
## b)
- $\int_0^1(-x^2-3x+5)\,dx=-\frac13-\frac32+5=\frac{19}6$ e $\int_1^2x^2dx=\frac73$.
= $\frac{11}2$
! Usar un solo trozo en toda la integral.
%f 0 | -x^2-3*x+5 ; -9 ; 1 & x^2 ; 1 ; 9 | | -4 3.4 -4 9
%f 1 | -x^2-3*x+5 ; -9 ; 1 & x^2 ; 1 ; 9 | | -4 3.4 -4 9
%area 1 0 2 11/2
# 13.1.4
Tres máquinas $A$, $B$ y $C$ fabrican tornillos del mismo tipo. La probabilidad de que un tornillo fabricado en la máquina $A$ sea defectuoso es 0,01, de que lo sea uno fabricado en $B$ es 0,02 y de que lo sea si ha sido manufacturado en $C$ es 0,03. En una caja se mezclan 120 tornillos: 15 de la máquina $A$, 30 de la $B$ y 75 de la $C$.
a) Calcúlese la probabilidad de que un tornillo elegido al azar no sea defectuoso.
b) Elegido un tornillo al azar resulta defectuoso. ¿Cuál es la probabilidad de que haya sido fabricado por la máquina $B$?
~ Tornillos de tres máquinas | bayes condicionada
> Las probabilidades de cada máquina salen del reparto de la caja: 15, 30 y 75 de 120.
## a)
- $\frac{15}{120}=0.125$, $\frac{30}{120}=0.25$ y $\frac{75}{120}=0.625$.
- Defectuoso: $0.125*0.01+0.25*0.02+0.625*0.03=0.025$.
= $0.975$
## b)
- $\frac{0.25*0.02}{0.025}=\frac{0.005}{0.025}$.
= $0.2$
! Repartir un tercio a cada máquina.
# 13.1.5
El peso en gramos del contenido de las cajas de cereales de una cierta marca se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica igual a 5 gramos. Se toma una muestra de tamaño 144.
a) Calcúlese la probabilidad de que el valor absoluto de la diferencia entre la media de la muestra y $\mu$ sea menor de 1 gramo.
b) Si la media muestral obtenida es igual a 499,5 gramos, determínese un intervalo de confianza con un nivel del 90 % para el peso medio de ese tipo de cajas de cereales.
~ A menos de un gramo de la media | media-muestral intervalos
> No hace falta conocer $\mu$: la diferencia $\overline X-\mu$ sigue una normal de media 0.
## a)
- $\frac5{12}\approx0.4167$ y $\frac1{0.4167}=2.4$.
- $P(-2.4<Z<2.4)=2*0.9918-1$.
= $0.9836$
## b)
- $E=1.645*\frac5{12}\approx0.69$.
= $(498.81;\,500.19)$ gramos
! Contestar 0,9918: el valor absoluto incluye los dos lados.
# 13.2.2
Sea la matriz $A=\M{2 3;-1 -2}$
a) Obténgase $A^{2007}$.
b) Hállese la matriz $B$ tal que $A*B=\M{11 5 1;-7 -3 0}$
~ Una matriz que es su propia inversa | potencias inversa ecmatriciales
> $A^2=I$ sirve dos veces: para la potencia y porque dice que $A^{-1}=A$.
## a)
- $A^2=\M{4-3 6-6;-2+2 -3+4}=I$. Como $2007=2*1003+1$, $A^{2007}=I^{1003}*A$.
= $A^{2007}=A=\M{2 3;-1 -2}$
## b)
- $B=A^{-1}C=A*C=\M{2 3;-1 -2}\M{11 5 1;-7 -3 0}$.
= $B=\M{1 1 2;3 1 -1}$
! Elevar cada número de la matriz a 2007.
# 13.2.1
a) Determínense los valores de $a$ y $b$ para que la función objetivo $F(x,y)=3x+y$ alcance su valor máximo en el punto $(6,3)$ de la región factible definida por
$$\begin{cases}x>=0\\y>=0\\x+ay<=3\\2x+y<=b\end{cases}$$
b) Represéntese la región factible para esos valores y calcúlense las coordenadas de todos sus vértices.
~ Buscar la región a partir del óptimo | pl
> Un máximo único está en un vértice: por $(6,3)$ tienen que pasar las dos rectas que no son los ejes.
## a)
- $6+3a=3$: $a=-1$. $2*6+3=b$: $b=15$.
= $a=-1$, $b=15$
## b)
- $x-y<=3$ y $2x+y<=15$, en el primer cuadrante. $F$ vale 0, 9, 21 y 15 en los vértices: el máximo está en $(6,3)$.
= Recinto de vértices $(0,0)$, $(3,0)$, $(6,3)$ y $(0,15)$.
! No comprobar al final que el máximo sale en $(6,3)$.
# 13.2.3
El coste de fabricación de una serie de hornos microondas viene dado por la función $C(x)=x^2+40x+30000$; donde $x$ representa el número de hornos fabricados. Supongamos que cada horno se vende por 490 euros.
a) Determínese la función de beneficios.
b) ¿Cuántos microondas deben fabricarse y venderse para que los beneficios sean máximos? ¿Cuál es el importe de esos beneficios máximos?
~ El beneficio de los microondas | economia optimizacion
> Beneficio es lo que se ingresa menos lo que cuesta: hay que restar todo el coste, también los 30000 fijos.
## a)
- $490x-(x^2+40x+30000)$.
= $B(x)=-x^2+450x-30000$
## b)
- $B'(x)=-2x+450=0$: $x=225$, y $B''(x)=-2<0$. $B(225)=-50625+101250-30000$.
= 225 microondas, con un beneficio de 20625 €.
! Restar el coste sin paréntesis y dejar $+40x$.
%f 1 | -x^2+450*x-30000 ; 0 ; 600 | | -40 480 -34000 28000
# 13.2.4
Sean $A$ y $B$ dos sucesos aleatorios tal que
$$P(A)=\frac12,\quad P(\overline B)=\frac34,\quad P(A\cup B)=\frac23$$
a) Determínese si son compatibles o incompatibles los sucesos $A$ y $B$.
b) Determínese si son dependientes o independientes los sucesos $A$ y $B$.
Nota: $\overline S$ denota al suceso complementario del suceso $S$.
~ Compatibles y dependientes | sucesos
> Las dos preguntas se contestan con $P(A\cap B)$: compararla con 0 y con $P(A)*P(B)$.
## a)
- $P(B)=\frac14$ y $P(A\cap B)=\frac12+\frac14-\frac23=\frac1{12}\neq0$.
= Son compatibles.
## b)
- $P(A)*P(B)=\frac18\neq\frac1{12}$.
= Son dependientes.
! Pensar que compatibles e independientes son lo mismo.
# 13.2.5
La altura de los árboles de una determinada comarca se puede aproximar por una variable aleatoria con distribución normal de media desconocida y varianza 25 cm². Se toma una muestra aleatoria simple y, para un nivel de confianza del 95 %, se construye un intervalo de confianza para la media poblacional cuya amplitud es de 2,45 cm.
a) Determínese el tamaño de la muestra seleccionada.
b) Determínese el límite superior y el inferior del intervalo de confianza si la altura media para la muestra seleccionada fue de 170 cm.
~ Varianza y amplitud | tamano intervalos
> Dos trampas en una línea: dan la varianza, no la desviación, y la amplitud, no el error.
## a)
- $\sigma=\sqrt{25}=5$ y $E=\frac{2.45}2=1.225$.
- $1.96*\frac5{\sqrt n}=1.225$: $\sqrt n=8$.
= $n=64$ árboles
## b)
- $170\pm1.225$.
= Inferior, 168,775 cm; superior, 171,225 cm
! Usar 25 como desviación típica.
# 13.7.1
Se consideran las matrices $A=\M{0 2;3 0}$ y $B=\M{-3 8;3 -5}$.
a) Calcúlese la matriz inversa de $A$
b) Resuélvase la ecuación matricial $A*X=B-I$; donde $I$ es la matriz identidad.
~ Una inversa con ceros | inversa ecmatriciales
> $I$ solo tiene unos en la diagonal: al restarla cambian dos números de $B$, no los cuatro.
## a)
- $|A|=-6$ y $A^{-1}=-\frac16\M{0 -2;-3 0}$.
= $A^{-1}=\M{0 1/3;1/2 0}$
## b)
- $X=A^{-1}(B-I)=\M{0 1/3;1/2 0}\M{-4 8;3 -6}$.
= $X=\M{1 -2;-2 4}$
! Restar 1 a todos los elementos de $B$.
# 13.7.2
Sea $C$ la región del plano delimitada por el sistema de inecuaciones
$$\begin{cases}x+3y>=3\\2x-y<=4\\2x+y<=24\\x>=0,\ y>=0\end{cases}$$
a) Represéntese la región $C$ y calcúlense las coordenadas de sus vértices.
b) Determínese el punto de $C$ donde la función $f(x,y)=3x+y$ alcanza su valor máximo. Calcúlese dicho valor.
~ Un cuadrilátero sin el origen | pl
> $(0,0)$ no cumple $x+3y>=3$: el origen no es vértice.
## a)
- $x+3y=3$ y $2x-y=4$: $\left(\frac{15}7,\frac27\right)$. $2x-y=4$ y $2x+y=24$: $(7,10)$. Sobre el eje $Y$: $(0,1)$ y $(0,24)$.
= Recinto de vértices $(0,1)$, $\left(\frac{15}7,\frac27\right)$, $(7,10)$ y $(0,24)$.
## b)
- $f$ vale, en ese orden, 1, $\frac{47}7$, 31 y 24.
= Máximo 31, en $(7,10)$.
! Dar $(2,0)$ como vértice: no cumple $x+3y>=3$.
%op 7,10 3*x+y
# 13.7.3
Se considera la función real de variable real definida por $f(x)=\dfrac{x^3}{x^2-9}$
a) Hállense las asíntotas de $f$.
b) Determínese la ecuación de la recta tangente a la gráfica de $f$ en el punto de abscisa $x=1$
~ Tres asíntotas y una tangente | limites derivadas
> El numerador tiene un grado más que el denominador: además de las verticales hay una oblicua.
## a)
- $x^2-9=0$ en $\pm3$. $\frac{x^3}{x^2-9}=x+\frac{9x}{x^2-9}$, y la fracción tiende a 0.
= Verticales $x=3$ y $x=-3$; oblicua $y=x$.
## b)
- $f(1)=-\frac18$. $f'(x)=\frac{x^4-27x^2}{(x^2-9)^2}$ y $f'(1)=-\frac{26}{64}=-\frac{13}{32}$.
= $y=-\frac{13}{32}x+\frac9{32}$
! Equivocarse de signo en $f(1)$: el denominador es $1-9$.
%f 0 | x^3/(x^2-9) | x | -10 10 -20 20
%f 1 | x^3/(x^2-9) | 9/32-13*x/32 | -2.8 2.8 -4 4
# 13.7.4
En un avión de línea regular existe clase turista y clase preferente. La clase turista ocupa las dos terceras partes del pasaje y la clase preferente el resto. Se sabe que todos los pasajeros que viajan en la clase preferente saben hablar inglés y que el 40 % de los pasajeros que viajan en clase turista no saben hablar inglés. Se elige un pasajero del avión al azar.
a) Calcúlese la probabilidad de que el pasajero elegido sepa hablar inglés.
b) Si se observa que el pasajero elegido sabe hablar inglés, ¿cuál es la probabilidad de que viaje en la clase turista?
~ Dos clases en un avión | bayes condicionada
> El dato de turista viene al revés: el 40 % no sabe, así que sabe el 60 %.
## a)
- $\frac23*0.6+\frac13*1=\frac6{15}+\frac5{15}$.
= $\frac{11}{15}\approx0.7333$
## b)
- $\frac{6/15}{11/15}$.
= $\frac6{11}\approx0.5455$
! Usar 0,4 como la probabilidad de saber inglés en turista.
# 13.7.5
El tiempo de renovación de un teléfono móvil, expresado en años, se puede aproximar mediante una distribución normal con desviación típica 0,4 años.
a) Se toma una muestra aleatoria simple de 400 usuarios y se obtiene una media muestral igual a 1,75 años. Determínese un intervalo de confianza al 95 % para el tiempo medio de renovación de un teléfono móvil.
b) Determínese el tamaño muestral mínimo necesario para que el valor absoluto de la diferencia entre la media muestral y la media poblacional sea menor o igual a 0,02 años con un nivel de confianza del 90 %.
~ Cada cuánto se cambia de móvil | intervalos tamano
> Bajar el error a la mitad pide muestras mucho mayores, incluso con menos confianza.
## a)
- $E=1.96*\frac{0.4}{20}=0.0392$.
= $(1.7108;\,1.7892)$ años
## b)
- $1.645*\frac{0.4}{\sqrt n}<=0.02$, así que $\sqrt n>=32.9$ y $n>=1082.41$.
= 1083 usuarios
! Redondear 1082,41 a 1082.
# 13.8.1
Se considera el siguiente sistema de ecuaciones lineales, dependiente del parámetro $k$:
$$\begin{cases}kx+y=0\\x+ky-2z=1\\kx-3y+kz=0\end{cases}$$
a) Discútase el sistema según los diferentes valores de $k$.
b) Resuélvase el sistema para $k=1$.
~ Discusión con tres valores especiales | discusion sistemas
> Los tres valores que anulan el determinante no se comportan igual: con 0 hay infinitas soluciones y con $\pm3$, ninguna.
## a)
- $|A|=\D{k 1 0;1 k -2;k -3 k}=k^3-9k=k(k-3)(k+3)$.
- Si $k=0$: $y=0$ y $x-2z=1$.
- Si $k=\pm3$: la primera da $y=-kx$ y la tercera, $z=-4x$. En la segunda, $x-9x+8x=0$, no 1.
= Determinado si $k\neq0$ y $k\neq\pm3$; indeterminado si $k=0$; incompatible si $k=3$ o $k=-3$.
## b)
- $y=-x$. La segunda da $-2z=1$ y la tercera, $4x+z=0$.
= $x=\frac18$, $y=-\frac18$, $z=-\frac12$
! Dividir entre $k$ y perder el caso $k=0$.
# 13.8.2
Se considera la función real de variable real definida por:
$$f(x)=\begin{cases}ax^2-3&\text{si }x<=1\\\ln(2x-1)&\text{si }x>1\end{cases}$$
a) Calcúlese $a$ para que la función $f$ sea continua en todo $\mathbb{R}$.
b) Represéntese gráficamente la función para el caso $a=3$.
Nota: $\ln x$ denota al logaritmo neperiano del número $x$.
~ Una parábola y un logaritmo | continuidad representacion
> $\ln1=0$: los dos trozos se tienen que encontrar en el eje $X$.
## a)
- $f(1)=a-3$ y $\lim_{x->1^+}\ln(2x-1)=0$.
= $a=3$
## b)
- $3x^2-3$: vértice en $(0,-3)$ y cortes en $-1$ y 1. $\ln(2x-1)$: sale de $(1,0)$ y crece cada vez más despacio.
= Una parábola hasta $(1,0)$ y, desde ahí, una curva logarítmica creciente.
! Dibujar el logaritmo desde $x=0$: solo empieza en 1.
%f 1 | 3*x^2-3 ; -9 ; 1 & ln(2*x-1) ; 1 ; 60 | | -2.4 7 -4.4 7
# 13.8.3
Se considera la función real de variable real definida por $f(x)=\dfrac x{x^2+4}$
a) Determínense los extremos relativos de $f$.
b) Calcúlese la integral definida $\displaystyle\int_0^1f(x)\,dx$.
~ Dos extremos simétricos y un logaritmo | monotonia definida
> El numerador es, salvo un 2, la derivada del denominador: la integral es un logaritmo.
## a)
- $f'(x)=\frac{4-x^2}{(x^2+4)^2}=0$ en $\pm2$: negativa antes de $-2$, positiva en medio y negativa después de 2.
= Mínimo relativo en $\left(-2,-\frac14\right)$ y máximo relativo en $\left(2,\frac14\right)$.
## b)
- $\left[\frac12\ln(x^2+4)\right]_0^1=\frac12(\ln5-\ln4)$.
= $\frac12\ln\frac54\approx0.1116$
! Olvidar el $\frac12$ de la primitiva.
%f 0 | x/(x^2+4) | | -7 7 -.4 .4
%f 1 | x/(x^2+4) | | -3 4 -.35 .35
# 13.8.4
Una caja de caramelos contiene 7 caramelos de menta y 10 de fresa. Se extrae al azar un caramelo y se sustituye por dos del otro sabor. A continuación se extrae un segundo caramelo. Hállese la probabilidad de que:
a) El segundo caramelo sea de fresa.
b) El segundo caramelo sea del mismo sabor que el primero.
~ Caramelos que se cambian por otros | condicionada sucesos
> Sale uno y entran dos: en la segunda extracción hay 18 caramelos.
## a)
- Si sale menta: 6 de menta y 12 de fresa. Si sale fresa: 9 y 9.
- $\frac7{17}*\frac{12}{18}+\frac{10}{17}*\frac9{18}=\frac{84+90}{306}$.
= $\frac{29}{51}\approx0.5686$
## b)
- $\frac7{17}*\frac6{18}+\frac{10}{17}*\frac9{18}=\frac{42+90}{306}$.
= $\frac{22}{51}\approx0.4314$
! Seguir contando 17 caramelos en la segunda.
# 13.8.5
Se considera una variable aleatoria con distribución normal de media $\mu$ y desviación típica igual a 210. Se toma una muestra aleatoria simple de 64 elementos.
a) Calcúlese la probabilidad de que el valor absoluto de la diferencia entre la media muestral y $\mu$ sea mayor o igual que 22.
b) Determínese un intervalo de confianza del 99 % para $\mu$, si la media muestral es igual a 1532.
~ Alejarse de la media | media-muestral intervalos
> «Mayor o igual que 22» en valor absoluto son las dos colas.
## a)
- $\frac{210}8=26.25$ y $\frac{22}{26.25}\approx0.84$.
- $2(1-0.7995)$.
= $0.4010$
## b)
- $E=2.575*26.25\approx67.59$.
= $(1464.41;\,1599.59)$
! Calcular solo una cola.
# 13.9.1
Hemos ido tres días seguidos al bar de la Universidad. El primer día tomamos 3 cafés, 2 refrescos de cola y 3 batidos de cacao, el precio fue de 7 euros. El segundo día tomamos 1 café, 2 refrescos de cola y 2 batidos de cacao, el precio total fue de 5 euros. Por último, el tercer día tomamos 2 cafés y un batido de cacao, el precio fue de 2 euros. Justifíquese razonadamente si con estos datos podemos determinar o no el precio de un café, de un refresco de cola y de un batido de cacao, suponiendo que estos precios no han variado en los tres días.
~ Tres cuentas que son dos | planteamiento discusion sistemas
> Lo del primer día menos lo del segundo es justo lo del tercero: la tercera cuenta no aporta nada.
- $x$, $y$, $z$: precios del café, el refresco y el batido. $3x+2y+3z=7$, $x+2y+2z=5$ y $2x+z=2$.
- $|A|=\D{3 2 3;1 2 2;2 0 1}=0$. Primera menos segunda: $2x+z=2$, que es la tercera.
- Quedan dos ecuaciones con tres incógnitas: hay infinitas soluciones.
= No se pueden determinar los precios: el sistema es compatible indeterminado.
! Contestar que los datos se contradicen: el sistema tiene soluciones, pero demasiadas.
# 13.9.2
Se considera la función real de variable real definida por
$$f(x)=\frac{x^2+3}{x+1}$$
a) Hállense sus asíntotas horizontales, verticales y oblicuas si es que existen.
b) Determínense los puntos de corte con los ejes de coordenadas y sus intervalos de crecimiento y decrecimiento.
~ Estudio de una racional | limites monotonia
> $x^2+3$ no se anula nunca: la gráfica no toca el eje $X$.
## a)
- En $-1$ el numerador vale 4. Al dividir, $f(x)=x-1+\frac4{x+1}$.
= Vertical $x=-1$ y oblicua $y=x-1$; no hay horizontales.
## b)
- $f(0)=3$. $f'(x)=\frac{x^2+2x-3}{(x+1)^2}=\frac{(x+3)(x-1)}{(x+1)^2}$.
= Corte $(0,3)$. Crece en $(-\infty,-3)$ y $(1,+\infty)$; decrece en $(-3,-1)$ y $(-1,1)$.
! Escribir que decrece en $(-3,1)$ sin quitar el $-1$.
%f 0 | (x^2+3)/(x+1) | x-1 | -9 8 -15 13
%f 1 | (x^2+3)/(x+1) | | -9 8 -15 13
# 13.9.3
Se considera la función real de variable real definida por $f(x)=\begin{cases}4x^3-30&\text{si }x<2\\3x^2+2x+b&\text{si }x>=2\end{cases}$
a) Determínese el valor de $b$ para que la función sea continua en $\mathbb{R}$.
b) Para $b=0$, calcúlese $\displaystyle\int_0^3f(x)\,dx$.
~ Unir en 2 y partir en 2 | continuidad definida
> Con $b=0$ la función tiene un salto en 2, pero la integral se calcula igual, por trozos.
## a)
- Por la izquierda, $32-30=2$. $f(2)=12+4+b=16+b$.
= $b=-14$
## b)
- $\int_0^2(4x^3-30)\,dx=16-60=-44$ e $\int_2^3(3x^2+2x)\,dx=36-12=24$.
= $-20$
! Usar en b) el valor de $b$ de a).
%f 0 | 4*x^3-30 ; -9 ; 2 & 3*x^2+2*x-14 ; 2 ; 9 | | -1 3.6 -40 30
# 13.9.4
Se consideran los sucesos $A$ y $B$ de un experimento aleatorio tal que
$$P(A)=\frac13,\quad P(B)=\frac23,\quad P(A\cap B)=\frac16$$
a) Determínese la probabilidad de que suceda $A$ si sabemos que ha sucedido $B$.
b) Determínese la probabilidad de que no suceda ni $A$ ni $B$.
~ Ni uno ni otro | condicionada sucesos
> $\frac13+\frac23=1$ parece dejar a nadie fuera, pero la parte común está contada dos veces.
## a)
- $\frac{1/6}{2/3}$.
= $\frac14$
## b)
- $P(A\cup B)=\frac13+\frac23-\frac16=\frac56$, y se pide lo contrario.
= $\frac16$
! Contestar 0 en b) por sumar $P(A)$ y $P(B)$.
# 13.9.5
La longitud alcanzada por un lanzador de disco se puede aproximar por una variable aleatoria normal con media $\mu$ desconocida y desviación típica igual a 2 metros. El lanzador hace 10 lanzamientos en una prueba atlética. Considérense esos 10 lanzamientos como una muestra aleatoria simple.
a) Calcúlese la probabilidad de que el valor absoluto de la diferencia entre la distancia media obtenida por el lanzador en los 10 intentos y $\mu$ sea menor que 0,75 metros.
b) Si la media de las distancias alcanzadas en los lanzamientos durante la prueba ha sido de 65 metros, determínese un intervalo de confianza con un nivel del 95 % para la distancia media $\mu$ de los lanzamientos de este atleta.
~ Lanzamiento de disco | media-muestral intervalos
> La media de 10 lanzamientos varía mucho menos que uno solo: 0,63 metros en vez de 2.
## a)
- $\frac2{\sqrt{10}}\approx0.6325$ y $\frac{0.75}{0.6325}\approx1.19$.
- $2*0.8830-1$.
= $0.7660$
## b)
- $E=1.96*0.6325\approx1.24$.
= $(63.76;\,66.24)$ metros
! Tipificar con 2 y no con $\frac2{\sqrt{10}}$.
# 13.10.1
Se considera el sistema de ecuaciones lineales
$$\begin{cases}2x-2ay+z=1\\x+(2+a)y+z=0\\3x+a^2y+2z=a\end{cases}$$
a) Discútase, en función del parámetro real $a$.
b) Resuélvase el sistema para $a=0$.
~ La tercera frente a la suma de las otras | discusion sistemas
> Primera más segunda: $3x+(2-a)y+2z=1$. Solo se diferencia de la tercera en la $y$ y en el término independiente.
## a)
- $|A|=\D{2 -2a 1;1 2+a 1;3 a^2 2}=-a^2-a+2=-(a+2)(a-1)$.
- Si $a=1$: la tercera es la suma de las otras dos, también a la derecha.
- Si $a=-2$: la suma da $3x+4y+2z=1$ y la tercera, $3x+4y+2z=-2$.
= Determinado si $a\neq1$ y $a\neq-2$; indeterminado si $a=1$; incompatible si $a=-2$.
## b)
- $2x+z=1$ y $3x+2z=0$: $x=2$, $z=-3$. De la segunda, $2y=1$.
= $x=2$, $y=\frac12$, $z=-3$
! Olvidar que el término independiente $a$ también cambia.
# 13.10.2
Se considera la matriz $A=\M{1 1;0 1}$
a) Calcúlese $A^2$, $A^3$, $A^{20}$.
b) Hállese la matriz $B$ tal que $A*B=\M{3 2;4 2}$
~ Una potencia que cuenta | potencias inversa ecmatriciales
> Cada vez que se multiplica por $A$ sube uno el número de arriba a la derecha.
## a)
- $A^2=\M{1 2;0 1}$ y $A^3=\M{1 3;0 1}$. En general, $A^n=\M{1 n;0 1}$.
= $A^2=\M{1 2;0 1}$, $A^3=\M{1 3;0 1}$, $A^{20}=\M{1 20;0 1}$
## b)
- $A^{-1}=\M{1 -1;0 1}$ y $B=\M{1 -1;0 1}\M{3 2;4 2}$.
= $B=\M{-1 0;4 2}$
! Multiplicar por la inversa a la derecha.
# 13.10.3
Se considera la función real de variable real $f(x)=2x^3-9x^2+12x$
a) Determínense los puntos de corte con los ejes de coordenadas así como sus límites cuando $x$ tiende a infinito y a menos infinito.
b) Determínense sus intervalos de crecimiento y decrecimiento, así como sus máximos y sus mínimos locales.
~ Estudio de un polinomio | limites monotonia
> Los dos extremos quedan por encima del eje, a alturas 5 y 4: por eso la curva solo lo corta una vez.
## a)
- $x(2x^2-9x+12)=0$: $x=0$. El otro factor tiene discriminante $81-96<0$.
= Solo corta a los ejes en $(0,0)$. $\displaystyle\lim_{x->+\infty}f(x)=+\infty$ y $\displaystyle\lim_{x->-\infty}f(x)=-\infty$.
## b)
- $f'(x)=6x^2-18x+12=6(x-1)(x-2)$. $f(1)=5$ y $f(2)=4$.
= Crece en $(-\infty,1)$ y $(2,+\infty)$; decrece en $(1,2)$. Máximo local en $(1,5)$ y mínimo local en $(2,4)$.
! Dividir la ecuación entre $x$ y perder el corte en el origen.
%f 1 | 2*x^3-9*x^2+12*x | | -.8 3.4 -6 12
# 13.10.4
En un avión viajan un 10 % de los pasajeros en primera clase. Del total de pasajeros del avión un 20 % son mujeres. Se sabe que los pasajeros que viajan en primera clase y además son mujeres, son el 2 % del total. Determínese la probabilidad de que:
a) Al escoger un pasajero de primera clase al azar sea mujer.
b) Al escoger un varón del avión al azar, no viaje en primera clase.
~ Primera clase | condicionada sucesos
> De cada 100 pasajeros: 10 en primera, de los que 2 son mujeres y 8, varones.
## a)
- $\frac{0.02}{0.10}$.
= $0.2$
## b)
- Varones: $0.80$. En primera, $0.10-0.02=0.08$; fuera de primera, $0.72$.
= $\frac{0.72}{0.80}=0.9$
! Contestar 0,02 en a): es sobre el total del avión.
# 13.10.5
El peso de las lubinas de un año producidas en una piscifactoría se puede aproximar por una distribución normal con media 600 gramos y desviación típica 100 gramos. Las lubinas de un año están en un recinto aislado.
a) Considérese una muestra aleatoria simple de 20 lubinas de un año en la piscifactoría, calcúlese la probabilidad de que su peso medio sea superior a 650 gramos.
b) Se toma una muestra aleatoria simple de 100 lubinas de un año. Hállese el nivel de confianza con el que se ha calculado el siguiente intervalo de confianza para la media: $(580.4;\,619.6)$.
~ Lubinas de piscifactoría | media-muestral intervalos
> En b) sale 1,96: el número más conocido de la tabla.
## a)
- $\frac{100}{\sqrt{20}}\approx22.36$ y $\frac{650-600}{22.36}\approx2.24$.
- $P(Z>2.24)=1-0.9875$.
= $0.0125$
## b)
- $E=\frac{619.6-580.4}2=19.6$ y $z=\frac{19.6}{100/10}=1.96$. $2*0.975-1$.
= Un 95 %
! Dar 0,975 como nivel de confianza.
`);
