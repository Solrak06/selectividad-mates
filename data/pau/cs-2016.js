PAU('cs', String.raw`
# 16.3.1
Considérense las matrices
$$A=\M{3 2 2;1 7 4;4 5 2},\quad B=\M{2 1;5 3;0 1},\quad C=\M{2 4 8;0 1 1;0 0 1}$$
a) Calcúlese el determinante de la matriz $A*C*C^T*A^{-1}$.
b) Calcúlese la matriz $M=A*B$. ¿Existe $M^{-1}$?
Nota: $C^T$ denota la matriz traspuesta de la matriz $C$.
~ Un determinante sin multiplicar matrices | determinantes matrices inversa
> El determinante de un producto es el producto de los determinantes: $|A|$ y $|A^{-1}|$ se compensan.
## a)
- $|A|=-36\neq0$, así que existe $A^{-1}$ y $|A|*|A^{-1}|=1$.
- $C$ es triangular: $|C|=2*1*1=2$, y $|C^T|=|C|$.
= $|C|^2=4$
## b)
- $A$ es $3\times3$ y $B$, $3\times2$: el producto es $3\times2$.
= $M=\M{16 11;37 26;33 21}$. No tiene inversa, porque no es cuadrada.
! Calcular $A^{-1}$: no hace falta.
# 16.3.2
Sea $S$ la región del plano definida por:
$$y+x<=5;\quad y-x<=3;\quad\frac12x-y<=-2$$
a) Represéntese la región $S$ y calcúlense las coordenadas de sus vértices.
b) Obténganse los valores máximo y mínimo de la función $f(x,y)=2x+y$ en la región $S$ indicando los puntos de $S$ en los cuales se alcanzan dichos valores máximo y mínimo.
~ Un triángulo que entra en las $x$ negativas | pl
> Nadie dice que $x$ e $y$ sean positivas: la región puede pasar al otro lado del eje.
## a)
- $x+y=5$ e $y-x=3$: $(1,4)$. $x+y=5$ e $y=\frac x2+2$: $(2,3)$. $y=x+3$ e $y=\frac x2+2$: $(-2,1)$.
= Triángulo de vértices $(-2,1)$, $(2,3)$ y $(1,4)$.
## b)
- $f(-2,1)=-3$, $f(2,3)=7$ y $f(1,4)=6$.
= Máximo 7, en $(2,3)$; mínimo $-3$, en $(-2,1)$.
! Cortar la región con los ejes por costumbre.
%op 2,3 2*x+y
# 16.3.3
Se considera la función real de variable real:
$$f(x)=x^3+8$$
a) Determínese el área de la región acotada delimitada por la gráfica de $f(x)$, el eje de abscisas y por las rectas $x=-3$ y $x=-1$.
b) Calcúlese la ecuación de la recta tangente a la gráfica de la función $f(x)$ en el punto de abscisa $x=1$.
~ Área con un cambio de signo y tangente | areas derivadas
> $x^3+8=0$ en $x=-2$, justo entre $-3$ y $-1$: el área se parte ahí.
## a)
- $F(x)=\frac{x^4}4+8x$: $F(-3)=-\frac{15}4$, $F(-2)=-12$ y $F(-1)=-\frac{31}4$.
- $\int_{-3}^{-2}f=-\frac{33}4$ y $\int_{-2}^{-1}f=\frac{17}4$.
= $\frac{33}4+\frac{17}4=\frac{25}2$ u²
## b)
- $f(1)=9$ y $f'(1)=3$.
= $y=3x+6$
! Integrar de $-3$ a $-1$ de una vez: sale $-4$.
%f 0 | x^3+8 | | -3.7 1.4 -22 13
%f 1 | x^3+8 | 3*x+6 | -3.4 3 -14 26
%area 0 -3 -2 -33/4
%area 0 -2 -1 17/4
# 16.3.4
Una conocida orquesta sinfónica está compuesta por un 55 % de varones y un 45 % de mujeres. En la orquesta un 30 % de los instrumentos son de cuerda. Un 25 % de las mujeres de la orquesta interpreta un instrumento de cuerda. Calcúlese la probabilidad de que un intérprete de dicha orquesta elegido al azar:
a) Sea una mujer si se sabe que es intérprete de un instrumento de cuerda.
b) Sea intérprete de un instrumento de cuerda y sea varón.
~ Los instrumentos de cuerda | condicionada bayes
> El 30 % de cuerda se reparte entre mujeres y varones: calculada una parte, la otra es lo que falta.
## a)
- Mujer y cuerda: $0.45*0.25=0.1125$.
- $\frac{0.1125}{0.30}$.
= $0.375$
## b)
- $0.30-0.1125$.
= $0.1875$
! Calcular $0.55*0.30$ en b): entre los varones el porcentaje de cuerda no es el 30 %.
# 16.3.5
La producción diaria de leche, medida en litros, de una granja familiar de ganado vacuno se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica $\sigma=50$ litros.
a) Determínese el tamaño mínimo de una muestra aleatoria simple para que el correspondiente intervalo de confianza para $\mu$ al 95 % tenga una amplitud a lo sumo de 10 litros.
b) Se toman los datos de producción de 25 días escogidos al azar. Calcúlese la probabilidad de que la media de las producciones obtenidas, $\overline X$, sea menor o igual a 940 litros si sabemos que $\mu=950$ litros.
~ Litros de leche: tamaño y media muestral | tamano media-muestral
> La amplitud es el doble del error: 10 litros de amplitud son 5 de error.
## a)
- $1.96*\frac{50}{\sqrt n}<=5$, así que $\sqrt n>=19.6$ y $n>=384.16$.
= 385 días
## b)
- $\overline X\sim N\left(950;\,\frac{50}5\right)=N(950;\,10)$. $P(\overline X<=940)=P(Z<=-1)=1-0.8413$.
= $0.1587$
! Tipificar con 50: esa es la desviación de un solo día.
# 16.4.1
Se considera el sistema de ecuaciones lineales:
$$\begin{cases}x+2y+z=1\\x+2y+3z=0\\x+ay+2z=0\end{cases}$$
a) Discútase el sistema para los diferentes valores de $a\in\mathbb{R}$.
b) Resuélvase para $a=0$.
~ Discusión con un solo valor especial | discusion sistemas
> Segunda menos primera da $2z=-1$, sin parámetro.
## a)
- $|A|=\D{1 2 1;1 2 3;1 a 2}=4-2a$.
- Si $a=2$: $z=-\frac12$ y $x+2y=\frac32$ por la primera, pero la tercera da $x+2y=1$.
= Determinado si $a\neq2$; incompatible si $a=2$.
## b)
- $z=-\frac12$. La tercera, $x+2z=0$, da $x=1$. En la primera, $1+2y-\frac12=1$.
= $x=1$, $y=\frac14$, $z=-\frac12$
! Decir que con $a=2$ hay infinitas soluciones sin mirar los términos independientes.
# 16.4.2
Se considera la función real de variable real:
$$f(x)=\begin{cases}\dfrac{-x+b}{x-2}&\text{si }x<=-1\\\dfrac{x^2+6x+5}{x^2+4x+3}&\text{si }x>-1\end{cases}$$
a) Determínese para qué valores del parámetro $b$ la función $f(x)$ es continua en $x=-1$.
b) Calcúlense las asíntotas de $f(x)$.
~ Una fracción que se simplifica y sus asíntotas | continuidad limites
> El segundo trozo da $\frac00$ en $-1$: numerador y denominador tienen el factor $x+1$.
## a)
- $\frac{(x+1)(x+5)}{(x+1)(x+3)}=\frac{x+5}{x+3}->\frac42=2$.
- $f(-1)=\frac{1+b}{-3}=2$.
= $b=-7$
## b)
- Los denominadores se anulan en $2$, que no es menor que $-1$, y en $-3$, que no es mayor.
- Hacia $-\infty$ vale el primer trozo, que tiende a $-1$; hacia $+\infty$, el segundo, que tiende a 1.
= Horizontales $y=-1$ (hacia $-\infty$) e $y=1$ (hacia $+\infty$); no hay verticales.
! Poner asíntotas en $x=2$ y $x=-3$ sin mirar en qué trozo caen.
%f 0 | (-x-7)/(x-2) ; -30 ; -1 & (x+5)/(x+3) ; -1 ; 30 | | -16 14 -2 3
# 16.4.3
Sabiendo que la derivada de una función real de variable real es: $f'(x)=6x^2+4x-2$
a) Determínese la expresión de $f(x)$ sabiendo que $f(0)=5$.
b) Determínense los intervalos de crecimiento y decrecimiento de la función $f$ así como sus máximos y mínimos locales, si los tuviese.
~ De la derivada a la función y sus extremos | integrales monotonia
> $f(0)$ es directamente la constante de integración.
## a)
- $\int(6x^2+4x-2)\,dx=2x^3+2x^2-2x+C$ y $f(0)=C=5$.
= $f(x)=2x^3+2x^2-2x+5$
## b)
- $f'(x)=2(3x-1)(x+1)=0$ en $x=-1$ y $x=\frac13$.
- $f(-1)=7$ y $f\left(\frac13\right)=5-\frac{10}{27}=\frac{125}{27}$.
= Crece en $(-\infty,-1)$ y $\left(\frac13,+\infty\right)$; decrece en $\left(-1,\frac13\right)$. Máximo local en $(-1,7)$ y mínimo local en $\left(\frac13,\frac{125}{27}\right)$.
! Dejar la función con «$+C$» cuando dan un dato para hallarla.
%f 1 | 2*x^3+2*x^2-2*x+5 | | -2.6 1.8 -2 13
# 16.4.4
Tenemos dos urnas $A$ y $B$. La urna $A$ contiene 5 bolas: 3 rojas y 2 blancas. La urna $B$ contiene 6 bolas: 2 rojas y 4 blancas. Se extrae una bola al azar de la urna $A$ y se deposita en la urna $B$. Seguidamente se extrae una bola al azar de la urna $B$. Calcúlese la probabilidad de que:
a) La segunda bola extraída sea roja.
b) Las dos bolas extraídas sean blancas.
~ Una bola que cambia de urna | condicionada sucesos
> Al sacar la segunda bola, la urna $B$ tiene 7, y su contenido depende de la primera.
## a)
- Si pasa una roja, $B$ tiene 3 rojas de 7; si pasa una blanca, 2 de 7.
- $\frac35*\frac37+\frac25*\frac27=\frac{9+4}{35}$.
= $\frac{13}{35}\approx0.3714$
## b)
- Si pasa una blanca, $B$ tiene 5 blancas de 7: $\frac25*\frac57$.
= $\frac27\approx0.2857$
! Seguir contando 6 bolas en la urna $B$.
# 16.4.5
El peso por unidad, en gramos, de la gamba roja de Palamós, se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica $\sigma=5$ gramos.
a) Se ha tomado una muestra aleatoria simple de 25 gambas y la media de sus pesos ha sido $\overline X=70$ gramos. Calcúlese un intervalo de confianza al 95 % para $\mu$.
b) Si sabemos que $\mu=70$ gramos, y se consideran los pesos de las 12 gambas de una caja como una muestra aleatoria simple, calcúlese la probabilidad de que el peso total de esas 12 gambas sea mayor o igual que 855 gramos.
~ Gambas: intervalo y peso total de una caja | intervalos media-muestral
> El total de 855 g en 12 gambas es una media de 71,25 g.
## a)
- $E=1.96*\frac5{\sqrt{25}}=1.96$.
= $(68.04;\,71.96)$ gramos
## b)
- $\overline X\sim N\left(70;\,\frac5{\sqrt{12}}\right)=N(70;\,1.443)$.
- $P(\overline X>=71.25)=P(Z>=0.87)=1-0.8078$.
= $0.1922$
! Usar en b) la muestra de 25: ahora son 12.
# 16.5.1
Se considera el sistema de ecuaciones lineales dependiente de $a\in\mathbb{R}$:
$$\begin{cases}3x+y+az=a-2\\ax-y+z=a-2\\x+2y+z=0\end{cases}$$
a) Discútase el sistema para los diferentes valores de $a$.
b) Resuélvase para $a=0$.
~ Discusión con el parámetro en los dos lados | discusion sistemas
> Con $a=2$ todos los términos independientes son 0: el sistema es homogéneo y seguro que tiene solución.
## a)
- $|A|=\D{3 1 a;a -1 1;1 2 1}=2a^2-8=2(a-2)(a+2)$.
- Si $a=2$: homogéneo con determinante nulo, infinitas soluciones.
- Si $a=-2$: primera más segunda da $x-z=-8$; tercera más el doble de la segunda, $x-z=\frac83$.
= Determinado si $a\neq2$ y $a\neq-2$; indeterminado si $a=2$; incompatible si $a=-2$.
## b)
- $3x+y=-2$, $-y+z=-2$ y $x+2y+z=0$. $y=-2-3x$ y $z=-4-3x$.
- $x-4-6x-4-3x=0$: $x=-1$.
= $x=-1$, $y=1$, $z=-1$
! Olvidar que $a-2$ también vale 0 cuando $a=2$.
# 16.5.2
Se considera la función real de variable real:
$$f(x)=x^2+4$$
a) Escríbase la ecuación de la recta tangente a la gráfica de $f(x)$ en $x=2$.
b) Determínese el área del recinto plano limitado por la gráfica de $f(x)$, la recta $y=4x$ y el eje de ordenadas.
~ Una parábola y su tangente | derivadas areas
> La recta de b) es la tangente de a): toca a la parábola en $x=2$ y no la cruza.
## a)
- $f(2)=8$ y $f'(2)=4$. $y-8=4(x-2)$.
= $y=4x$
## b)
- El recinto va de $x=0$ (el eje de ordenadas) a $x=2$, con la parábola por encima.
- $\int_0^2(x^2-4x+4)\,dx=\left[\frac{(x-2)^3}3\right]_0^2$.
= $\frac83\approx2.67$ u²
! Buscar dos cortes entre la curva y la recta: solo hay uno, el otro límite lo da el eje.
%f 1 | x^2+4 | 4*x | -1.4 3.2 -2 13
%area 1 0 2 8/3
# 16.5.3
Dada la función real de variable real:
$$f(x)=\frac{(x-1)^2}{x+2}$$
a) Determínense las asíntotas de $f(x)$.
b) Determínense los máximos y los mínimos relativos de $f(x)$.
~ Asíntotas y extremos de una racional | limites monotonia
> Al dividir, $f(x)=x-4+\frac9{x+2}$: la asíntota oblicua está a la vista y la derivada es más corta.
## a)
- En $x=-2$ el numerador vale 9.
= Vertical $x=-2$; oblicua $y=x-4$; no hay horizontales.
## b)
- $f'(x)=1-\frac9{(x+2)^2}=0$ da $x+2=\pm3$: $x=1$ y $x=-5$.
- $f''(x)=\frac{18}{(x+2)^3}$: positiva en 1 y negativa en $-5$.
= Mínimo relativo en $(1,0)$ y máximo relativo en $(-5,-12)$.
! Extrañarse de que el máximo quede por debajo del mínimo: están en ramas distintas.
%f 1 | (x-1)^2/(x+2) | x-4 | -13 9 -26 12
# 16.5.4
Sean $A$ y $B$ dos sucesos independientes de un experimento aleatorio tales que $P(A)=0.5$ y $P(\overline B)=0.8$. Calcúlese:
a) $P(A\cap B)$ y $P(A\cup B)$.
b) $P(\overline A|\overline B)$.
Nota: $\overline S$ denota el suceso complementario del suceso $S$.
~ Sucesos independientes | sucesos condicionada
> Si dos sucesos son independientes, también lo son sus contrarios.
## a)
- $P(B)=0.2$. $P(A\cap B)=0.5*0.2=0.1$ y $P(A\cup B)=0.5+0.2-0.1$.
= $P(A\cap B)=0.1$ y $P(A\cup B)=0.6$
## b)
- La condición no cambia nada: $P(\overline A|\overline B)=P(\overline A)$.
= $0.5$
! Usar 0,8 como $P(B)$.
# 16.5.5
El peso en kilogramos (kg) de los recién nacidos en 2014 en cierta ciudad puede aproximarse por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica $\sigma=0.60$ kg.
a) Se toma una muestra aleatoria simple de tamaño 100 y se obtiene un peso medio para los recién nacidos de esa ciudad de $\overline X=3.250$ kg. Determínese un intervalo de confianza al 98 % para $\mu$.
b) Determínese el tamaño mínimo de la muestra aleatoria simple para que el error cometido en la estimación de $\mu$, con un nivel de confianza del 95 %, sea a lo sumo de 0,2 kg.
~ El peso de los recién nacidos | intervalos tamano
> Cada apartado lleva su confianza: 2,33 para el 98 % y 1,96 para el 95 %.
## a)
- $E=2.33*\frac{0.60}{10}=0.1398$.
= $(3.1102;\,3.3898)$ kg
## b)
- $1.96*\frac{0.60}{\sqrt n}<=0.2$, así que $\sqrt n>=5.88$ y $n>=34.57$.
= 35 recién nacidos
! Usar 2,33 en los dos apartados.
# 16.6.1
Se consideran las matrices
$$A=\M{a 2 2;1 a 2;a 1 1},\quad Id=\M{1 0 0;0 1 0;0 0 1}$$
siendo $a$ un número real.
a) Determínese $a$ para que la matriz $A$ admita inversa.
b) Para $a=1$, determínese la matriz $X$ que verifica $A*X+A=Id$.
~ Una ecuación con la identidad | inversa ecmatriciales
> $AX=Id-A$ da $X=A^{-1}-Id$: calculada la inversa, basta con restar 1 en la diagonal.
## a)
- $|A|=a(a-2)-2(1-2a)+2(1-a^2)=2a-a^2=a(2-a)$.
= Admite inversa si $a\neq0$ y $a\neq2$.
## b)
- Con $a=1$, $|A|=1$ y $A^{-1}=\M{-1 0 2;1 -1 0;0 1 -1}$.
- $X=A^{-1}(Id-A)=A^{-1}-Id$.
= $X=\M{-2 0 2;1 -2 0;0 1 -2}$
! Escribir $A^{-1}A=0$ al multiplicar.
# 16.6.2
Sea $S$ la región del plano definida por:
$$y+x<=5;\quad2x-y>=-2;\quad x>=0;\quad y>=1$$
a) Represéntese la región $S$ y calcúlense las coordenadas de sus vértices.
b) Obténganse los valores máximo y mínimo de la función $f(x,y)=2x-3y$ en la región $S$ indicando los puntos de $S$ en los cuales se alcanzan dichos valores máximo y mínimo.
~ Un cuadrilátero apoyado en $y=1$ | pl
> El suelo no es el eje, sino la recta $y=1$: el origen no entra.
## a)
- $y=1$ con $x=0$: $(0,1)$; con $x+y=5$: $(4,1)$. $x+y=5$ con $2x-y=-2$: $(1,4)$. $x=0$ con $2x-y=-2$: $(0,2)$.
= Recinto de vértices $(0,1)$, $(4,1)$, $(1,4)$ y $(0,2)$.
## b)
- $f(0,1)=-3$, $f(4,1)=5$, $f(1,4)=-10$ y $f(0,2)=-6$.
= Máximo 5, en $(4,1)$; mínimo $-10$, en $(1,4)$.
! Buscar el máximo donde $y$ es grande: aquí la $y$ resta.
%op 4,1 2*x-3*y
# 16.6.3
Se considera la función real de variable real
$$f(x)=x^3-2x^2+ax+b$$
a) Determínense los valores de los parámetros reales $a$ y $b$ si se sabe que la recta $y=x$ es tangente a la gráfica de $f(x)$ en el punto de abscisa $x=0$.
b) Para $a=1$ y $b=0$, calcúlese el área del recinto plano limitado por la gráfica de $f(x)$ y el eje $OX$.
~ Tangente en el origen y área | derivadas areas
> Que $y=x$ sea tangente en 0 da dos datos: la curva pasa por $(0,0)$ y allí tiene pendiente 1.
## a)
- $f(0)=b=0$. $f'(x)=3x^2-4x+a$ y $f'(0)=a=1$.
= $a=1$ y $b=0$
## b)
- $x^3-2x^2+x=x(x-1)^2=0$ en 0 y en 1, y es positiva entre ellos.
- $\left[\frac{x^4}4-\frac{2x^3}3+\frac{x^2}2\right]_0^1=\frac14-\frac23+\frac12$.
= $\frac1{12}\approx0.083$ u²
! Usar solo la pendiente y dejar $b$ sin determinar.
%f 1 | x^3-2*x^2+x | | -.4 1.7 -.15 .4
# 16.6.4
En cierta población animal tratada genéticamente, el número de hembras es el doble que el número de machos. Se observa que el 6 % de los machos de esa población padece albinismo, mientras que entre las hembras únicamente el 3 % padece albinismo. Calcúlese la probabilidad de que un individuo de esa población elegido al azar:
a) Padezca albinismo.
b) Sea hembra, en el supuesto de que padezca albinismo.
~ El doble de hembras | bayes condicionada
> Hay el doble de hembras, pero con la mitad de albinismo: entre los albinos habrá tantas como machos.
## a)
- Machos $\frac13$ y hembras $\frac23$: $\frac13*0.06+\frac23*0.03=0.02+0.02$.
= $0.04$
## b)
- $\frac{0.02}{0.04}$.
= $0.5$
! Tomar $\frac12$ y $\frac12$ para machos y hembras.
# 16.6.5
La distancia diaria recorrida, en kilómetros (km), por un taxi en una gran ciudad puede aproximarse por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica $\sigma=16$ km.
a) Se toma una muestra aleatoria simple de 81 taxis y se obtiene el intervalo de confianza $(159;\,165)$. Determínese el nivel de confianza con el que se obtuvo dicho intervalo.
b) Si la media de la distancia recorrida fuera $\mu=160$ km, y se toma una muestra aleatoria simple de 64 taxis, calcúlese la probabilidad de que la media de la muestra, $\overline X$, sea mayor que 156 km.
~ Los kilómetros de un taxi | intervalos media-muestral
> La amplitud es 6, el error 3 y de $3=z*\frac{16}9$ se despeja $z$.
## a)
- $z=\frac{3*9}{16}=1.6875\approx1.69$, con probabilidad acumulada 0,9545.
- $2*0.9545-1=0.9090$.
= Aproximadamente, el 90,9 %
## b)
- $\overline X\sim N\left(160;\,\frac{16}8\right)=N(160;\,2)$. $P(\overline X>156)=P(Z>-2)=0.9772$.
= $0.9772$
! Restar de 1 en b) sin pensar: 156 está por debajo de la media, la probabilidad tiene que ser alta.
# 16.1.1
Considérese la matriz $A=\M{1 3 1;a 0 8;-1 a -6}$
a) Determínese para qué valores de $a\in\mathbb{R}$ es invertible $A$.
b) Resuélvase para $a=0$ el sistema
$$A*\M{x;y;z}=\M{0;0;0}$$
~ Una matriz invertible y su sistema homogéneo | inversa sistemas determinantes
> Si $A$ es invertible, el sistema homogéneo solo tiene una solución y no hay que hacer cuentas.
## a)
- $|A|=-8a-3(-6a+8)+a^2=a^2+10a-24=(a-2)(a+12)$.
= Es invertible si $a\neq2$ y $a\neq-12$.
## b)
- Con $a=0$, $|A|=-24\neq0$: solución única, que es la nula.
= $x=y=z=0$
! Buscar infinitas soluciones porque a la derecha hay ceros.
# 16.1.2
Determínese la matriz $X$ que verifica
$$\M{3 1;-1 2}*X=\M{2 0;1 4}-\M{1 0;4 -1}*X$$
~ Agrupar las $X$ | ecmatriciales inversa
> Las dos matrices que multiplican a $X$ lo hacen por la izquierda: se pueden sacar factor común.
- $\left(\M{3 1;-1 2}+\M{1 0;4 -1}\right)X=\M{2 0;1 4}$, es decir, $\M{4 1;3 1}X=\M{2 0;1 4}$.
- El determinante es 1 y la inversa, $\M{1 -1;-3 4}$.
- $X=\M{1 -1;-3 4}\M{2 0;1 4}$.
= $X=\M{1 -4;-2 16}$
! Restar las matrices en vez de sumarlas al pasar el término al otro lado.
# 16.1.3
Se considera la función real de variable real:
$$f(x)=\frac{x^3}{1-x^2}$$
a) Estúdiense y determínense sus asíntotas.
b) Determínense sus intervalos de crecimiento y decrecimiento.
~ Asíntotas y monotonía de una racional | limites monotonia
> En la derivada sale $x^2(3-x^2)$: $x^2$ no cambia de signo, solo cuenta $3-x^2$.
## a)
- $1-x^2=0$ en $x=\pm1$, y ahí el numerador no se anula. $\frac{x^3}{1-x^2}=-x+\frac x{1-x^2}$.
= Verticales $x=1$ y $x=-1$; oblicua $y=-x$; no hay horizontales.
## b)
- $f'(x)=\frac{3x^2(1-x^2)+2x^4}{(1-x^2)^2}=\frac{x^2(3-x^2)}{(1-x^2)^2}$, positiva entre $-\sqrt3$ y $\sqrt3$.
= Crece en $(-\sqrt3,-1)$, $(-1,1)$ y $(1,\sqrt3)$; decrece en $(-\infty,-\sqrt3)$ y $(\sqrt3,+\infty)$.
! Escribir que crece en $(-\sqrt3,\sqrt3)$: hay que quitar $-1$ y 1.
%f 0 | x^3/(1-x^2) | -x | -4 4 -7 7
# 16.1.4
En un polígono industrial se almacenan 30000 latas de refresco procedentes de las fábricas $A$, $B$ y $C$ a partes iguales. Se sabe que en 2016 caducan 1800 latas de la fábrica $A$, 2400 procedentes de la $B$ y 3000 que proceden de la fábrica $C$.
a) Calcúlese la probabilidad de que una lata elegida al azar caduque en 2016.
b) Se ha elegido una lata de refresco aleatoriamente y caduca en 2016, ¿cuál es la probabilidad de que proceda de la fábrica $A$?
~ Latas que caducan | condicionada sucesos
> Con cantidades en vez de porcentajes no hace falta ninguna fórmula: se cuentan latas.
## a)
- Caducan $1800+2400+3000=7200$ de 30000.
= $0.24$
## b)
- Entre las 7200 que caducan, 1800 son de $A$.
= $\frac{1800}{7200}=0.25$
! Dividir 1800 entre 10000 en b): es la probabilidad de que caduque si es de $A$.
# 16.1.5
El tiempo diario que los adultos de una determinada ciudad dedican a actividades deportivas, expresado en minutos, se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica $\sigma=20$ minutos.
a) Para una muestra aleatoria simple de 250 habitantes de esa ciudad se ha obtenido un tiempo medio de dedicación a actividades deportivas de 90 minutos diarios. Calcúlese un intervalo de confianza al 90 % para $\mu$.
b) ¿Qué tamaño mínimo debe de tener una muestra aleatoria simple para que el error máximo cometido en la estimación de $\mu$ por la media muestral sea menor que 1 minuto con el mismo nivel de confianza del 90 %?
~ Minutos de deporte al día | intervalos tamano
> Con 250 personas el error es de unos 2 minutos; para la mitad hará falta unas cuatro veces más gente.
## a)
- $E=1.645*\frac{20}{\sqrt{250}}\approx2.08$.
= $(87.92;\,92.08)$ minutos
## b)
- $1.645*\frac{20}{\sqrt n}<1$, así que $\sqrt n>32.9$ y $n>1082.41$.
= 1083 habitantes
! Redondear a 1082: el error saldría algo mayor que 1.
# 16.2.1
Se considera el sistema lineal de ecuaciones, dependiente del parámetro real $a$:
$$\begin{cases}x+y-z=1\\2x+2y-3z=3\\3x+ay-2z=5\end{cases}$$
a) Discútase el sistema para los diferentes valores de $a$.
b) Resuélvase el sistema en el caso $a=2$.
~ Discusión con un solo valor especial | discusion sistemas
> Segunda menos dos veces la primera: $-z=1$. La $z$ no depende de $a$.
## a)
- $|A|=\D{1 1 -1;2 2 -3;3 a -2}=a-3$.
- Si $a=3$: $z=-1$ y $x+y=0$, pero la tercera pide $3(x+y)=3$.
= Determinado si $a\neq3$; incompatible si $a=3$.
## b)
- $z=-1$, $y=-x$ y $3x-2x+2=5$.
= $x=3$, $y=-3$, $z=-1$
! Olvidar el signo: de $-z=1$ sale $z=-1$.
# 16.2.2
Se considera la función real de variable real
$$f(x)=x^2-4x-5$$
a) Represéntese gráficamente la función $f$.
b) Calcúlese el área de la región acotada del plano delimitada por la gráfica de $f$ y el eje de abscisas.
~ Una parábola y su área | representacion areas
> El vértice está a mitad de camino entre los dos cortes con el eje.
## a)
- $f(x)=0$ en $x=-1$ y $x=5$. $f(0)=-5$. $f'(x)=2x-4=0$ en $x=2$, con $f(2)=-9$.
= Parábola con las ramas hacia arriba, vértice en $(2,-9)$ y cortes en $(-1,0)$, $(5,0)$ y $(0,-5)$.
## b)
- Entre $-1$ y 5 la función es negativa: $\int_{-1}^5(-x^2+4x+5)\,dx=\left[-\frac{x^3}3+2x^2+5x\right]_{-1}^5=\frac{100}3+\frac83$.
= $36$ u²
! Equivocarse de signo al sustituir $-1$ en la primitiva.
%f 0 | x^2-4*x-5 | | -3 7 -11 9
%f 1 | x^2-4*x-5 | | -2.4 6.4 -11 5
# 16.2.3
Dada la función real de variable real
$$f(x)=x^2e^{x^2}$$
a) Calcúlese su función derivada.
b) Determínense sus intervalos de concavidad $(\cap)$ y convexidad $(\cup)$.
~ Una función siempre convexa | derivadas curvatura
> La derivada de $e^{x^2}$ es $2xe^{x^2}$: la exponencial siempre se puede sacar factor común.
## a)
- $f'(x)=2xe^{x^2}+x^2*2xe^{x^2}$.
= $f'(x)=(2x+2x^3)e^{x^2}$
## b)
- $f''(x)=(2+6x^2)e^{x^2}+(2x+2x^3)2xe^{x^2}=(4x^4+10x^2+2)e^{x^2}$.
- Todos los sumandos son positivos o nulos y hay un 2: $f''(x)>0$ siempre.
= Convexa $(\cup)$ en todo $\mathbb{R}$; no hay intervalos de concavidad $(\cap)$.
! Derivar $e^{x^2}$ como $e^{2x}$.
%f 1 | x^2*exp(x^2) | | -1.5 1.5 -.8 7
# 16.2.4
Las probabilidades de que cinco jugadores de baloncesto encesten un lanzamiento de tiro libre son, respectivamente, de 0,8; 0,9; 0,7; 0,9; 0,93. Si cada jugador lanza un tiro libre siguiendo el orden anterior y considerando los resultados de los lanzamientos como sucesos independientes, calcúlese la probabilidad de que:
a) Todos los jugadores encesten su tiro libre.
b) Al menos uno de los tres primeros jugadores enceste.
~ Cinco tiros libres | sucesos
> «Al menos uno» se calcula con lo contrario: que fallen los tres.
## a)
- $0.8*0.9*0.7*0.9*0.93$.
= $\approx0.4218$
## b)
- Fallan los tres: $0.2*0.1*0.3=0.006$.
= $1-0.006=0.994$
! Sumar $0.8+0.9+0.7$: da más de 1.
# 16.2.5
El precio (en euros) del metro cuadrado de las viviendas de un determinado municipio se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica $\sigma=650$ euros.
a) Se toma una muestra aleatoria simple y se obtiene un intervalo de confianza $(2265.375;\,2424.625)$ para $\mu$, con un nivel de confianza del 95 %. Calcúlese la media muestral y el tamaño de la muestra elegida.
b) Tomamos una muestra aleatoria simple de tamaño 225. Calcúlese el error máximo cometido en la estimación de $\mu$ por la media muestral con un nivel de confianza del 99 %.
~ El precio del metro cuadrado | intervalos tamano
> El centro del intervalo es la media de la muestra; la mitad de su anchura, el error.
## a)
- $\overline x=\frac{2265.375+2424.625}2=2345$ y $E=2424.625-2345=79.625$.
- $1.96*\frac{650}{\sqrt n}=79.625$: $\sqrt n=\frac{1274}{79.625}=16$.
= Media muestral de 2345 € y tamaño $n=256$.
## b)
- $E=2.575*\frac{650}{15}$.
= $\approx111.58$ euros
! Tomar la anchura entera como error.
# 16.7.1
Se considera la matriz $A=\M{k -1 0;-7 k k;-1 -1 k}$
a) Estúdiese para qué valores del parámetro real $k$ la matriz $A$ tiene inversa.
b) Determínese, para $k=1$, la matriz $X$ tal que $XA=Id$.
Nota: $Id$ denota la matriz identidad de tamaño $3\times3$.
~ Tres valores sin inversa | inversa determinantes
> Al desarrollar el determinante sale $k$ factor común: ya se tiene una raíz.
## a)
- $|A|=k(k^2+k)+(-7k+k)=k^3+k^2-6k=k(k-2)(k+3)$.
= Tiene inversa si $k\neq0$, $k\neq2$ y $k\neq-3$.
## b)
- $X=A^{-1}$ con $A=\M{1 -1 0;-7 1 1;-1 -1 1}$ y $|A|=-4$.
= $X=-\frac14\M{2 1 -1;6 1 -1;8 2 -6}$
! Olvidar trasponer la matriz de adjuntos.
# 16.7.2
Sea $S$ la región del plano definida por:
$$2x-y>=1;\quad2x-3y<=6;\quad x+2y>=3;\quad x+y<=8;\quad y<=3$$
a) Represéntese la región $S$ y calcúlense las coordenadas de sus vértices.
b) Obténganse los valores máximo y mínimo de la función $f(x,y)=2x+y$ en la región $S$ indicando los puntos de $S$ en los cuales se alcanzan dichos valores máximo y mínimo.
~ Un pentágono | pl
> Con cinco rectas salen diez cortes; al recorrer el borde solo se usan los cinco de rectas vecinas.
## a)
- $2x-y=1$ con $x+2y=3$: $(1,1)$. $x+2y=3$ con $2x-3y=6$: $(3,0)$. $2x-3y=6$ con $x+y=8$: $(6,2)$. $x+y=8$ con $y=3$: $(5,3)$. $y=3$ con $2x-y=1$: $(2,3)$.
= Recinto de vértices $(1,1)$, $(3,0)$, $(6,2)$, $(5,3)$ y $(2,3)$.
## b)
- $f$ vale, en ese orden, 3, 6, 14, 13 y 7.
= Máximo 14, en $(6,2)$; mínimo 3, en $(1,1)$.
! Tomar $(5,3)$ como máximo por ser el más alto.
%op 6,2 2*x+y
% revisado: desigualdades no estrictas, porque b) pide los puntos donde se alcanzan los extremos
# 16.7.3
Dada la función real de variable real definida por
$$f(x)=\begin{cases}x^2+1&\text{si }x<1\\\dfrac{ax+b}x&\text{si }1<=x<=2\\\sqrt{x^3+1}&\text{si }x>2\end{cases}$$
a) Determínense los valores que deben tomar los parámetros $a$ y $b$ para que $f(x)$ sea continua en $x=1$ y $x=2$.
b) Calcúlese, para $a=4$ y $b=-2$, el área del recinto acotado por la gráfica de $f(x)$, el eje de abscisas y las rectas $x=1$ y $x=2$.
~ Dos parámetros, dos puntos de unión | continuidad areas
> Cada punto donde cambia la fórmula da una ecuación: dos puntos, dos incógnitas.
## a)
- En 1: $2=a+b$. En 2: $\frac{2a+b}2=\sqrt9=3$, es decir, $2a+b=6$.
= $a=4$ y $b=-2$
## b)
- $\frac{4x-2}x=4-\frac2x$, positiva entre 1 y 2. $\left[4x-2\ln x\right]_1^2=8-2\ln2-4$.
= $4-2\ln2\approx2.61$ u²
! Integrar $\frac{4x-2}x$ sin separar la fracción.
%f 0 | x^2+1 ; -9 ; 1 & 4-2/x ; 1 ; 2 & sqrt(x^3+1) ; 2 ; 9 | | -1.6 3.6 -.8 6
%f 1 | x^2+1 ; -9 ; 1 & 4-2/x ; 1 ; 2 & sqrt(x^3+1) ; 2 ; 9 | | -.6 3 -.8 5
%area 1 1 2 4-2*ln(2)
# 16.7.4
Sean $A$ y $B$ dos sucesos de un experimento aleatorio tales que $P(A)=3/4$, $P(A|B)=3/4$ y $P(B|A)=1/4$.
a) Demuéstrese que $A$ y $B$ son sucesos independientes pero no incompatibles.
b) Calcúlese $P(\overline A|\overline B)$.
Nota: $\overline S$ denota el suceso complementario del suceso $S$.
~ Independientes no es incompatibles | sucesos condicionada
> Independientes: saber que ocurre $B$ no cambia la probabilidad de $A$. Incompatibles: no pueden ocurrir a la vez.
## a)
- $P(A|B)=\frac34=P(A)$: son independientes.
- $P(A\cap B)=P(A)*P(B|A)=\frac34*\frac14=\frac3{16}\neq0$: no son incompatibles.
= Queda demostrado.
## b)
- Los contrarios también son independientes: $P(\overline A|\overline B)=P(\overline A)=1-\frac34$.
= $\frac14$
! Creer que independientes quiere decir sin elementos comunes.
# 16.7.5
El tiempo, en minutos, que los empleados de unos grandes almacenes tardan en llegar a su casa se puede aproximar por una variable aleatoria con distribución normal de media desconocida $\mu$ y desviación típica $\sigma=5$.
a) Se toma una muestra aleatoria simple de 64 empleados y su media muestral es $\overline X=30$ minutos. Determínese un intervalo de confianza al 95 % para $\mu$.
b) ¿Qué tamaño mínimo debe tener una muestra aleatoria simple para que el correspondiente intervalo de confianza para $\mu$ al 99 % tenga una amplitud a lo sumo de 10 minutos?
~ El camino a casa | intervalos tamano
> En b) la amplitud permitida es grande, así que bastará con muy pocos empleados.
## a)
- $E=1.96*\frac58=1.225$.
= $(28.775;\,31.225)$ minutos
## b)
- $E<=5$: $2.575*\frac5{\sqrt n}<=5$, así que $\sqrt n>=2.575$ y $n>=6.63$.
= 7 empleados
! Dudar del resultado por pequeño: el error permitido es igual a la desviación típica.
# 16.8.1
Se considera el sistema de ecuaciones dependientes del parámetro real $a$:
$$\begin{cases}(a-1)x+y+z=1\\x+(a-1)y+(a-1)z=1\\x+az=1\end{cases}$$
a) Discútase el sistema según los valores de $a$.
b) Resuélvase el sistema para $a=3$.
~ Discusión con $y+z$ en bloque | discusion sistemas
> En las dos primeras ecuaciones $y$ y $z$ siempre van juntas: $y+z$ se puede tratar como una sola incógnita.
## a)
- $|A|=\D{a-1 1 1;1 a-1 a-1;1 0 a}=a(a-1)^2-a=a^2(a-2)$.
- Si $a=0$: la primera es $-x+y+z=1$ y la segunda, $x-y-z=1$. Sumadas, $0=2$.
- Si $a=2$: las dos primeras son $x+y+z=1$, y queda $x+2z=1$.
= Determinado si $a\neq0$ y $a\neq2$; indeterminado si $a=2$; incompatible si $a=0$.
## b)
- $2x+(y+z)=1$ y $x+2(y+z)=1$: $x=\frac13$ e $y+z=\frac13$.
- $\frac13+3z=1$ da $z=\frac29$, y $y=\frac13-\frac29$.
= $x=\frac13$, $y=\frac19$, $z=\frac29$
! Perder la solución $a=0$ al dividir entre $a$.
# 16.8.2
Se considera la función real de variable real:
$$f(x)=\begin{cases}x^2+2x&\text{si }x<0\\-x^2+3x&\text{si }x>=0\end{cases}$$
a) Estúdiese la continuidad y derivabilidad de la función.
b) Determínense los valores de $a\in\mathbb{R}$ para los cuales la pendiente de la recta tangente a la gráfica de $f(x)$ en el punto de abscisa $x=a$ es $m=-2$. Calcúlese, para cada valor de $a$ obtenido, la recta tangente a la gráfica de $f(x)$ en el punto de abscisa $x=a$.
~ Dos parábolas y dos tangentes paralelas | derivabilidad derivadas
> Hay que buscar la pendiente $-2$ en cada trozo y comprobar que el valor cae en su zona.
## a)
- En 0 los dos trozos valen 0: continua. Derivadas laterales: 2 por la izquierda y 3 por la derecha.
= Continua en $\mathbb{R}$ y derivable en $\mathbb{R}-\{0\}$.
## b)
- $2a+2=-2$ da $a=-2$, que es negativo. $-2a+3=-2$ da $a=\frac52$, que es positivo.
- $f(-2)=0$ y $f\left(\frac52\right)=\frac54$.
= $a=-2$, con $y=-2x-4$; $a=\frac52$, con $y=-2x+\frac{25}4$
! Dar solo el valor del primer trozo.
%f 1 | x^2+2*x ; -9 ; 0 & 3*x-x^2 ; 0 ; 9 | | -3.4 4.2 -3.4 4
# 16.8.3
Se considera la función real de variable real
$$f(x)=\frac{x^2-3}{x^2-9}$$
a) Calcúlense sus asíntotas.
b) Determínense los intervalos de crecimiento y decrecimiento de la función.
~ Asíntotas y monotonía | limites monotonia
> $f(x)=1+\frac6{x^2-9}$: la función es par, así que lo de la izquierda es el reflejo de lo de la derecha.
## a)
- $x^2-9=0$ en $x=\pm3$, donde el numerador vale 6. En el infinito el cociente tiende a 1.
= Verticales $x=3$ y $x=-3$; horizontal $y=1$.
## b)
- $f'(x)=\frac{2x(x^2-9)-2x(x^2-3)}{(x^2-9)^2}=\frac{-12x}{(x^2-9)^2}$.
= Crece en $(-\infty,-3)$ y $(-3,0)$; decrece en $(0,3)$ y $(3,+\infty)$.
! Mirar solo el signo de $x$ y olvidar los puntos $\pm3$, donde no está definida.
%f 1 | (x^2-3)/(x^2-9) | | -8 8 -5 7
# 16.8.4
Para efectuar cierto diagnóstico, un hospital dispone de dos escáneres, a los que denotamos como $A$ y $B$. El 65 % de las pruebas de diagnóstico que se llevan a cabo en ese hospital se realizan usando el escáner $A$, el resto con el $B$. Se sabe además que el diagnóstico efectuado usando el escáner $A$ es erróneo en un 5 % de los casos, mientras que el diagnóstico efectuado usando el escáner $B$ es erróneo en un 8 % de los casos. Calcúlese la probabilidad de que:
a) El diagnóstico de esa prueba efectuado a un paciente en ese hospital sea erróneo.
b) El diagnóstico se haya efectuado usando el escáner $A$, sabiendo que ha resultado erróneo.
~ Dos escáneres | bayes condicionada
> El escáner $A$ falla menos, pero se usa más: aun así, más de la mitad de los errores son suyos.
## a)
- $0.65*0.05+0.35*0.08=0.0325+0.0280$.
= $0.0605$
## b)
- $\frac{0.0325}{0.0605}$.
= $\approx0.5372$
! Contestar $0.05$: es la probabilidad de error si se usa el $A$.
# 16.8.5
El tiempo, en meses, que una persona es socia de un club deportivo, se puede aproximar por una variable aleatoria con distribución normal de media desconocida $\mu$ y desviación típica $\sigma=9$.
a) Se toma una muestra aleatoria simple de 100 personas que han sido socias de ese club y se obtuvo una estancia media de $\overline X=8.1$ meses. Determínese un intervalo de confianza al 90 % para $\mu$.
b) Sabiendo que para una muestra aleatoria simple de 144 personas se ha obtenido un intervalo de confianza $(7.766;\,10.233)$ para $\mu$, determínese el nivel de confianza con el que se obtuvo dicho intervalo.
~ Socios de un club: intervalo y confianza | intervalos
> b) es a) al revés: del intervalo al error, del error a $z$ y de $z$ a la confianza.
## a)
- $E=1.645*\frac9{10}=1.4805$.
= $(6.6195;\,9.5805)$ meses
## b)
- $E=\frac{10.233-7.766}2=1.2335$ y $z=\frac{1.2335}{9/12}\approx1.645$.
- $2*0.95-1$.
= El 90 %
! Usar el centro del primer intervalo en b): es otra muestra.
`);
