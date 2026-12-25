PAU('cs', String.raw`
# 18.7.1
Considérense las matrices $A=\M{0 1;1 0;0 1}$ y $B=\M{3;2;3}$.
a) Calcúlese la matriz $[(A*A^t)^2-2A*A^t]^{11}$.
b) Determínense el número de filas y columnas de la matriz $X$ que verifica que $X*A^t=B^t$. Justifíquese si $A^t$ es una matriz invertible y calcúlese la matriz $X$.
Nota: $M^t$ denota la matriz traspuesta de la matriz $M$.
~ Una potencia y una matriz fila | matrices potencias ecmatriciales
> La potencia 11 asusta menos cuando se ve qué hay dentro del corchete: casi todo son ceros.
## a)
- $AA^t=\M{1 0 1;0 1 0;1 0 1}$ y $(AA^t)^2=\M{2 0 2;0 1 0;2 0 2}$.
- $(AA^t)^2-2AA^t=\M{0 0 0;0 -1 0;0 0 0}$. Es diagonal: se eleva cada elemento, y $(-1)^{11}=-1$.
= $\M{0 0 0;0 -1 0;0 0 0}$
## b)
- $A^t$ es $2\times3$ y $B^t$, $1\times3$: $X$ es $1\times2$. $A^t$ no es cuadrada: no tiene inversa.
- Con $X=\M{x y}$: $\M{x y}\M{0 1 0;1 0 1}=\M{y x y}=\M{3 2 3}$.
= $X=\M{2 3}$
! Querer despejar con $(A^t)^{-1}$, que no existe.
# 18.7.2
Considérese la región del plano $S$ definida por:
$$S=\left\{(x,y)\in\mathbb{R}^2:\ x+2y>=4,\ x+2y<=12,\ x<=4,\ -x+2y<=12\right\}$$
a) Represéntese la región $S$ y calcúlense las coordenadas de sus vértices.
b) Determínense los puntos en los que la función $f(x,y)=3x-y$ alcanza sus valores máximo y mínimo en $S$, indicando el valor de $f$ en dichos puntos.
~ Una región entre dos paralelas | pl
> $x+2y=4$ y $x+2y=12$ son paralelas: entre ellas no hay vértice. Aquí $x$ puede ser negativa.
## a)
- $x=4$ corta a las paralelas en $(4,0)$ y $(4,4)$. $-x+2y=12$ las corta en $(-4,4)$ y $(0,6)$.
= Recinto de vértices $(4,0)$, $(4,4)$, $(0,6)$ y $(-4,4)$.
## b)
- $f(4,0)=12$, $f(4,4)=8$, $f(0,6)=-6$ y $f(-4,4)=-16$.
= Máximo 12, en $(4,0)$; mínimo $-16$, en $(-4,4)$.
! Añadir $x>=0$ por costumbre: el enunciado no lo pide y se pierde un vértice.
%op 4,0 3*x-y
# 18.7.3
Considérese la función real de variable real: $f(x)=\dfrac x{1-4x^2}$
a) Determínense los intervalos de crecimiento y decrecimiento de $f$.
b) Estúdiense las asíntotas de $f$.
~ Siempre creciente, pero a trozos | monotonia limites
> El numerador de la derivada es una suma de cuadrados: nunca es negativo ni cero.
## a)
- $f'(x)=\frac{1-4x^2+8x^2}{(1-4x^2)^2}=\frac{1+4x^2}{(1-4x^2)^2}>0$.
- El dominio se parte en $x=\pm\frac12$.
= Crece en $\left(-\infty,-\frac12\right)$, $\left(-\frac12,\frac12\right)$ y $\left(\frac12,+\infty\right)$; no decrece nunca.
## b)
- $1-4x^2=0$ en $x=\pm\frac12$. El grado de abajo es mayor: en el infinito tiende a 0.
= Verticales $x=\frac12$ y $x=-\frac12$; horizontal $y=0$.
! Decir que crece en todo $\mathbb{R}$: de una rama a la siguiente la función baja de golpe.
%f 1 | x/(1-4*x^2) | | -2.4 2.4 -3 3
# 18.7.4
Se va a celebrar una carrera popular. Entre los participantes, dos de cada tres hombres y tres de cada cuatro mujeres han entrenado para la carrera.
a) Se eligen al azar y de forma independiente un hombre y una mujer de entre los participantes. Calcúlese la probabilidad de que alguno de ellos haya entrenado para la carrera.
b) Si el 65 % de los participantes son hombres y el 35 % mujeres y se elige un participante al azar, calcúlese la probabilidad de que sea hombre sabiendo que ha entrenado para la carrera.
~ Entrenar para una carrera | sucesos bayes
> «Alguno» es lo contrario de «ninguno», y con independencia basta multiplicar los dos fallos.
## a)
- Ninguno: $\frac13*\frac14=\frac1{12}$.
= $\frac{11}{12}\approx0.9167$
## b)
- $P(E)=0.65*\frac23+0.35*\frac34\approx0.4333+0.2625=0.6958$.
- $\frac{0.4333}{0.6958}$.
= $\frac{104}{167}\approx0.6228$
! Sumar $\frac23+\frac34$ en a): da más de 1.
# 18.7.5
La distancia anual, en kilómetros (km), que recorren las furgonetas de una empresa de reparto, se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ km y desviación típica $\sigma=24000$ km.
a) Determínese el tamaño mínimo de una muestra aleatoria simple para que la amplitud del intervalo de confianza al 95 % para $\mu$ sea a lo sumo de 23550 km.
b) Se toma una muestra aleatoria simple de 25 furgonetas. Suponiendo que $\mu=150000$ km, calcúlese la probabilidad de que la distancia media anual observada, $\overline X$, esté entre 144240 km y 153840 km.
~ Furgonetas de reparto: tamaño y media muestral | tamano media-muestral
> La amplitud es el doble del error: $E<=11775$.
## a)
- $1.96*\frac{24000}{\sqrt n}<=11775$, así que $\sqrt n>=3.995$ y $n>=15.96$.
= 16 furgonetas
## b)
- $\overline X\sim N\left(150000;\,\frac{24000}5\right)=N(150000;\,4800)$.
- $P(-1.2<=Z<=0.8)=0.7881-(1-0.8849)$.
= $0.6730$
! Usar 23550 como error máximo: bastarían 4 furgonetas, y no es así.
# 18.8.1
Se considera el sistema de ecuaciones dependiente del parámetro $a\in\mathbb{R}$:
$$\begin{cases}x+3y+z=a\\2x+ay-6z=8\\x-3y-5z=4\end{cases}$$
a) Discútase el sistema en función de los valores del parámetro real $a$.
b) Resuélvase para $a=4$.
~ Discusión con parámetro | discusion sistemas
> En b), los términos 4, 8, 4 son justo los coeficientes de $x$ por 4: la solución se ve sin operar.
## a)
- $|A|=\D{1 3 1;2 a -6;1 -3 -5}=-6(a+2)$.
- Si $a=-2$: de la primera y la tercera, $x=1+2z$ e $y=-1-z$. En la segunda, $2x-2y-6z=4$, y tendría que ser 8.
= Determinado si $a\neq-2$; incompatible si $a=-2$.
## b)
- $(4,0,0)$ cumple las tres ecuaciones, y con $a=4$ la solución es única.
= $x=4$, $y=0$, $z=0$
! Olvidar que $a$ aparece dos veces: como coeficiente y como término independiente.
# 18.8.2
Los beneficios, en millones de euros, de una determinada inversión vienen dados por la función $f(x)=x^3-12x$, donde $x$ representa cierto índice que puede tomar cualquier valor real.
a) Determínese, en el caso de que exista, el valor del índice para el que el beneficio es mayor que el de todos los valores de un entorno suyo. ¿Cuál sería el beneficio para ese valor del índice?
b) Supóngase que el valor actual del índice es $x=4$ y que está previsto que este experimente un incremento positivo. Justifíquese si el beneficio aumentará o disminuirá.
~ Beneficio según un índice | economia monotonia
> «Mayor que todos los de su entorno» es la definición de máximo relativo.
## a)
- $f'(x)=3x^2-12=0$ en $x=\pm2$. $f''(x)=6x$: $f''(-2)=-12<0$.
- $f(-2)=-8+24$.
= $x=-2$, con un beneficio de 16 millones de euros.
## b)
- $f'(4)=48-12=36>0$, y $f'$ es positiva para todo $x>2$: a partir de 4 la función crece.
= El beneficio aumentará.
! Tomar $x=2$, que es el mínimo relativo.
%f 0 | x^3-12*x | | -4.4 5 -20 40
# 18.8.3
Se considera la función real de variable real definida por:
$$f(x)=\begin{cases}x^3+2e^x&\text{si }x<0\\\dfrac2{3+x}&\text{si }x>=0\end{cases}$$
a) Determínense el dominio de $f(x)$ y estúdiese su continuidad.
b) Calcúlese $\displaystyle\int_{-1}^0f(x)\,dx$.
~ Dominio, continuidad e integral a trozos | continuidad definida
> El denominador $3+x$ se anula en $-3$, pero ese trozo solo se usa si $x>=0$: no da problemas.
## a)
- Los dos trozos existen y son continuos en su zona.
- En $x=0$: $0+2=2$ por la izquierda y $\frac23$ por la derecha y en el punto.
= Dominio $\mathbb{R}$; continua en $\mathbb{R}-\{0\}$, con un salto finito en 0.
## b)
- $\left[\frac{x^4}4+2e^x\right]_{-1}^0=2-\frac14-\frac2e$.
= $\frac74-\frac2e\approx1.01$
! Quitar $-3$ del dominio sin mirar qué trozo manda ahí.
%f 1 | x^3+2*exp(x) ; -9 ; -.00001 & 2/(3+x) ; 0 ; 9 | | -1.8 2.4 -1.6 2.6
# 18.8.4
Sean $A$ y $B$ dos sucesos de un experimento aleatorio tales que $P(A)=0.4$, $P(B)=0.6$ y $P(A\cup B)=0.8$. Calcúlese:
a) $P(\overline A\cap B)$.
b) $P(\overline{A\cup B}|A)$.
Nota: $\overline S$ denota el suceso complementario del suceso $S$.
~ Una probabilidad que es cero | sucesos condicionada
> Antes de calcular b), conviene leerlo: si ha ocurrido $A$, ¿puede no haber ocurrido «$A$ o $B$»?
## a)
- $P(A\cap B)=0.4+0.6-0.8=0.2$. $P(\overline A\cap B)=P(B)-P(A\cap B)=0.6-0.2$.
= $0.4$
## b)
- Si ocurre $A$, ocurre $A\cup B$: los dos sucesos no pueden darse a la vez.
= $0$
! Dividir $\frac{0.2}{0.4}$ en b): $0.2$ es $P(\overline{A\cup B})$, no la intersección con $A$.
# 18.8.5
Una empresa quiere lanzar un producto al mercado. Por ello desea estimar la proporción de individuos, $P$, que estarían dispuestos a comprarlo.
a) Asumiendo que la proporción poblacional es $P=0.5$, determínese el tamaño mínimo necesario de una muestra de individuos para garantizar que, con una confianza del 95 %, el margen de error en la estimación no supere el 3 % (±3 %).
b) Se tomó una muestra aleatoria simple de 450 individuos de los cuales 90 afirmaron que comprarían el producto. Obténgase un intervalo de confianza del 90 % para la proporción de individuos que estarían dispuestos a comprar el producto.
~ Un producto nuevo: tamaño e intervalo | proporcion tamano intervalos
> Cambian dos cosas de un apartado a otro: la proporción que se usa y la confianza.
## a)
- $1.96*\sqrt{\frac{0.5*0.5}n}<=0.03$, así que $n>=\frac{1.96^2*0.25}{0.03^2}\approx1067.11$.
= 1068 individuos
## b)
- $\hat p=\frac{90}{450}=0.2$ y $E=1.645*\sqrt{\frac{0.2*0.8}{450}}\approx0.0310$.
= $(0.1690;\,0.2310)$
! Usar 1,96 también en b): al 90 % le corresponde 1,645.
# 18.3.1
Se consideran las matrices $A=\M{3 1;8 3}$ y $B=\M{3 -1;-8 3}$.
a) Compruébese que $B$ es la matriz inversa de $A$.
b) Calcúlese la matriz $X$ tal que $A*X=B$.
~ La inversa ya está dada | inversa ecmatriciales
> a) deja hecho b): si $A^{-1}=B$, entonces $X=A^{-1}B=B*B$.
## a)
- $AB=\M{9-8 -3+3;24-24 -8+9}=\M{1 0;0 1}$.
= $AB=I$, luego $B=A^{-1}$.
## b)
- $X=A^{-1}B=B^2=\M{3 -1;-8 3}\M{3 -1;-8 3}$.
= $X=\M{17 -6;-48 17}$
! Elevar al cuadrado cada elemento de $B$.
# 18.3.2
Sea $S$ la región del plano definida por:
$$x+y<=50,\quad2x+y<=80,\quad x>=0,\quad y>=0.$$
a) Represéntese la región $S$ y calcúlense las coordenadas de sus vértices.
b) Obténgase el valor máximo de la función $f(x,y)=5x+4y$ en la región $S$, indicando el punto en el cual se alcanza dicho valor máximo.
~ Una región con cuatro vértices | pl
> De cada par de cortes con un eje, vale el más cercano al origen.
## a)
- $x+y=50$ y $2x+y=80$: al restar, $x=30$ e $y=20$. En el eje $X$ manda $2x+y=80$; en el $Y$, $x+y=50$.
= Recinto de vértices $(0,0)$, $(40,0)$, $(30,20)$ y $(0,50)$.
## b)
- $f$ vale 0, 200, 230 y 200.
= Máximo 230, en $(30,20)$.
! Tomar $(50,0)$ como vértice: no cumple $2x+y<=80$.
%op 30,20 5*x+4*y
# 18.3.3
Dada la función real de variable real definida por:
$$f(x)=\begin{cases}\dfrac{x+2}{x-1}&\text{si }x<=2\\\dfrac{3x^2-2x}{x+2}&\text{si }x>2\end{cases}$$
a) Estúdiese si $f(x)$ es continua en $x=2$.
b) Calcúlese la función derivada de $f(x)$ para $x<2$.
~ Continuidad en un punto y derivada de un trozo | continuidad derivadas
> Para $x<2$ solo cuenta el primer trozo, y a ese trozo le falta un punto: $x=1$.
## a)
- $f(2)=\frac41=4$. Por la derecha, $\frac{12-4}4=2$.
= No es continua en $x=2$: tiene un salto finito.
## b)
- $f'(x)=\frac{(x-1)-(x+2)}{(x-1)^2}$.
= $f'(x)=-\frac3{(x-1)^2}$, si $x<2$ y $x\neq1$.
! No avisar de que en $x=1$ no hay función, y por tanto tampoco derivada.
%f 0 | (x+2)/(x-1) ; -40 ; 2 & (3*x^2-2*x)/(x+2) ; 2.0001 ; 40 | | -5 6 -6 11
# 18.3.4
En una agencia de viajes se ha observado que el 75 % de los clientes acude buscando un billete de transporte, el 80 % buscando una reserva de hotel. Se ha observado además que el 65 % busca las dos cosas. Elegido un cliente de dicha agencia al azar, calcúlese la probabilidad de que:
a) Acuda buscando un billete de transporte o una reserva de hotel.
b) Sabiendo que busca una reserva de hotel, también busque un billete de transporte.
~ Billete y hotel | sucesos condicionada
> Los tres datos bastan para la unión y para la condicionada, sin árbol ni tabla.
## a)
- $P(T\cup H)=0.75+0.80-0.65$.
= $0.90$
## b)
- $P(T|H)=\frac{0.65}{0.80}$.
= $0.8125$
! Dividir entre $0.75$: la condición es buscar hotel.
# 18.3.5
La empresa Dulce.SA produce sobres de azúcar cuyo peso en gramos se puede aproximar por una variable aleatoria $X$ con distribución normal con media $\mu$ gramos y desviación típica $\sigma=0.5$ gramos.
a) Determínese el tamaño mínimo que debe tener una muestra aleatoria simple para que el error máximo cometido en la estimación de la media sea como mucho de 0,25 gramos con un nivel de confianza del 95 %.
b) Calcúlese la probabilidad de que al tomar una muestra aleatoria simple de 25 sobres, la media muestral, $\overline X$, pese más de 12,25 gramos, sabiendo que $\mu=12$ gramos.
~ Sobres de azúcar: tamaño y media muestral | tamano media-muestral
> La media de 25 sobres varía cinco veces menos que un sobre suelto.
## a)
- $1.96*\frac{0.5}{\sqrt n}<=0.25$, así que $\sqrt n>=3.92$ y $n>=15.37$.
= 16 sobres
## b)
- $\overline X\sim N\left(12;\,\frac{0.5}5\right)=N(12;\,0.1)$.
- $P(\overline X>12.25)=P(Z>2.5)=1-0.9938$.
= $0.0062$
! Tipificar con $0.5$: saldría $z=0.5$ y una probabilidad mucho mayor.
# 18.4.1
Se considera el sistema de ecuaciones dependiente del parámetro real $a$:
$$\begin{cases}x+ay+z=1\\ax+y+(a-1)z=a\\x+y+z=a+1\end{cases}$$
a) Discútase en función de los valores del parámetro $a$.
b) Resuélvase para $a=3$.
~ Discusión con parámetro | discusion sistemas
> La primera y la tercera ecuación solo se diferencian en la $y$: restarlas la despeja.
## a)
- $|A|=\D{1 a 1;a 1 a-1;1 1 1}=1-a$.
- Si $a=1$: la primera es $x+y+z=1$ y la tercera, $x+y+z=2$.
= Determinado si $a\neq1$; incompatible si $a=1$.
## b)
- $x+3y+z=1$, $3x+y+2z=3$ y $x+y+z=4$. Primera menos tercera: $2y=-3$.
- $x+z=\frac{11}2$ y $3x+2z=\frac92$: $x=\frac92-11$.
= $x=-\frac{13}2$, $y=-\frac32$, $z=12$
! Sustituir $a=3$ solo en los coeficientes y no en los términos.
# 18.4.2
Se considera la función real de variable real:
$$f(x)=\frac{x^3}{(x+1)^2}$$
a) Calcúlense el dominio y las asíntotas de $f(x)$.
b) Determínense sus intervalos de crecimiento y decrecimiento.
~ Dominio, asíntotas y monotonía | funciones limites monotonia
> Un $(x+1)$ se simplifica en la derivada: queda al cubo abajo, y por eso el signo cambia en $-1$.
## a)
- $x+1=0$ en $x=-1$, donde el límite es $-\infty$ por los dos lados.
- $\frac{x^3}{(x+1)^2}=x-2+\frac{3x+2}{(x+1)^2}$, y la fracción tiende a 0.
= Dominio $\mathbb{R}-\{-1\}$; vertical $x=-1$; oblicua $y=x-2$; no hay horizontales.
## b)
- $f'(x)=\frac{3x^2(x+1)-2x^3}{(x+1)^3}=\frac{x^2(x+3)}{(x+1)^3}$. Cambia de signo en $-3$ y en $-1$; en 0 se anula sin cambiar.
= Crece en $(-\infty,-3)$ y $(-1,+\infty)$; decrece en $(-3,-1)$.
! Dar un extremo en $x=0$ porque la derivada se anula: no cambia de signo.
%f 0 | x^3/(x+1)^2 | x-2 | -9 7 -14 6
# 18.4.3
Se considera la función real de variable real
$$f(x)=2x^3-5x^2+3x$$
a) Calcúlese el área del recinto acotado limitado por la gráfica de la función $f(x)$ y el eje $OX$.
b) Hállese la ecuación de la recta tangente a la gráfica de $f(x)$ en el punto de abscisa $x=0$.
~ Área en dos trozos y recta tangente | areas derivadas
> La curva corta al eje en tres puntos: el recinto tiene una parte arriba y otra abajo.
## a)
- $f(x)=x(x-1)(2x-3)$: corta en 0, 1 y $\frac32$. Primitiva $F(x)=\frac{x^4}2-\frac{5x^3}3+\frac{3x^2}2$.
- $\int_0^1f=F(1)=\frac13$. $\int_1^{3/2}f=\frac9{32}-\frac13=-\frac5{96}$.
= $\frac13+\frac5{96}=\frac{37}{96}\approx0.385$ u²
## b)
- $f'(x)=6x^2-10x+3$: $f(0)=0$ y $f'(0)=3$.
= $y=3x$
! Integrar de una vez de 0 a $\frac32$: la parte de abajo restaría.
%f 0 | 2*x^3-5*x^2+3*x | | -.4 1.9 -.5 .9
%area 0 0 1 1/3
%area 0 1 3/2 -5/96
%f 1 | 2*x^3-5*x^2+3*x | 3*x | -.6 1.9 -1.6 2
# 18.4.4
En una comunidad de vecinos en el 70 % de los buzones aparece en primer lugar un nombre masculino y en el 30 % restante un nombre femenino. En dicha comunidad, la probabilidad de que un hombre trabaje es de 0,8 y la probabilidad de que lo haga una mujer es 0,7. Se elige un buzón al azar, calcúlese la probabilidad de que el primer nombre en el buzón corresponda a:
a) Una persona que trabaja.
b) Un hombre, sabiendo que es de una persona que trabaja.
~ Los buzones de una comunidad | bayes condicionada
> Como los hombres trabajan algo más, saber que la persona trabaja sube un poco el 70 % de partida.
## a)
- $0.7*0.8+0.3*0.7=0.56+0.21$.
= $0.77$
## b)
- $\frac{0.56}{0.77}$.
= $\frac8{11}\approx0.7273$
! Contestar $0.56$ en b): es la probabilidad de que sea hombre y trabaje.
# 18.4.5
El número de descargas por hora de cierta aplicación para móviles, se puede aproximar por una variable aleatoria de distribución normal de media $\mu$ descargas y desviación típica $\sigma=20$ descargas.
a) Se toma una muestra aleatoria simple de 40 horas, obteniéndose una media muestral de 99,5 descargas. Determínese un intervalo de confianza al 95 % para $\mu$.
b) Supóngase que $\mu=100$ descargas. Calcúlese la probabilidad de que al tomar una muestra aleatoria simple de 10 horas, la media muestral, $\overline X$, esté entre 100 y 110 descargas.
~ Descargas por hora: intervalo y media muestral | intervalos media-muestral
> 100 es la propia media: por debajo queda justo la mitad, 0,5.
## a)
- $E=1.96*\frac{20}{\sqrt{40}}\approx6.20$.
= $(93.30;\,105.70)$ descargas
## b)
- $\overline X\sim N\left(100;\,\frac{20}{\sqrt{10}}\right)=N(100;\,6.32)$.
- $P(0<=Z<=1.58)=0.9429-0.5$.
= $0.4429$
! Usar en b) las 40 horas de a).
# 18.5.1
Se consideran las matrices $A=\M{1 1 2;2 0 1;3 1 m}$ y $B=\M{2 4;3 1;2 1}$, donde $m$ es un parámetro real.
a) Determínense los valores de $m$ para los que la matriz $A$ es invertible.
b) Para $m=0$ considérese la ecuación matricial $A*X=B$. Exprésese $X$ en función de $A$ y $B$ y calcúlese $X$.
~ Inversa y ecuación matricial | inversa ecmatriciales
> $A$ es $3\times3$ y $B$, $3\times2$: $X$ tiene que ser $3\times2$.
## a)
- $|A|=-1-(2m-3)+4=6-2m$.
= Es invertible si $m\neq3$.
## b)
- $X=A^{-1}B$. Con $m=0$, $|A|=6$ y $A^{-1}=\frac16\M{-1 2 1;3 -6 3;2 2 -2}$.
- $A^{-1}B=\frac16\M{6 -1;-6 9;6 8}$.
= $X=A^{-1}B=\M{1 -1/6;-1 3/2;1 4/3}$
! Escribir $X=BA^{-1}$: ese producto ni siquiera se puede hacer.
# 18.5.2
Sea $S$ la región del plano definida por:
$$x+y<=6,\quad4x+y<=12,\quad x>=0,\quad y>=0.$$
a) Represéntese la región $S$ y calcúlense las coordenadas de sus vértices.
b) Obténganse los valores máximo y mínimo de la función $f(x,y)=\dfrac{8x+3y}5$ en $S$, indicando los puntos de la región en los cuales se alcanzan dichos valores máximo y mínimo.
~ Máximo y mínimo de una función con denominador | pl
> El 5 divide a todos los valores por igual: no cambia dónde están el máximo y el mínimo.
## a)
- $x+y=6$ y $4x+y=12$: al restar, $3x=6$, $x=2$ e $y=4$.
= Recinto de vértices $(0,0)$, $(3,0)$, $(2,4)$ y $(0,6)$.
## b)
- $f(0,0)=0$, $f(3,0)=\frac{24}5$, $f(2,4)=\frac{28}5$ y $f(0,6)=\frac{18}5$.
= Máximo $\frac{28}5=5.6$ en $(2,4)$ y mínimo 0 en $(0,0)$.
! Olvidar el origen al buscar el mínimo.
%op 2,4 (8*x+3*y)/5
# 18.5.3
Se considera la función real de variable real:
$$f(x)=\frac1{x+1}$$
a) Calcúlese la ecuación de la recta tangente a la gráfica de $f(x)$ en el punto de abscisa $x=0$.
b) Hállese el área de la región limitada por el eje de abscisas, las rectas $x=0$ y $x=1$ y la gráfica de $f'(x)$, siendo $f'$ la función derivada de $f$.
~ Tangente y área bajo la derivada | derivadas areas
> La primitiva de $f'$ es $f$: la integral de b) es una resta de dos valores de $f$.
## a)
- $f'(x)=-\frac1{(x+1)^2}$: $f(0)=1$ y $f'(0)=-1$.
= $y=-x+1$
## b)
- $f'$ es siempre negativa: el recinto está bajo el eje.
- $\int_0^1f'(x)\,dx=f(1)-f(0)=\frac12-1=-\frac12$.
= Área $=\frac12$ u²
! Calcular el área bajo $f$ en lugar de bajo $f'$.
%f 0 | 1/(x+1) | 1-x | -4 3 -4 4
%f 1 | -1/(x+1)^2 | | -.6 2 -2.4 .6
%area 1 0 1 -1/2
# 18.5.4
Se toma un coche al azar de la Comunidad de Madrid. Se sabe que la probabilidad de que tenga motor diésel es 0,4. La probabilidad de que tenga más de 8 años es 0,5. Finalmente, se sabe que la probabilidad de que tenga más de ocho años o motor diésel es 0,55. Calcúlese la probabilidad de que:
a) Tenga motor diésel sabiendo que tiene más de ocho años.
b) No tenga motor diésel ni tenga más de ocho años.
~ Coches diésel y antiguos | sucesos condicionada
> El «o» del enunciado es la unión: con ella sale la intersección, que es lo que falta.
## a)
- $P(D\cap A)=0.4+0.5-0.55=0.35$.
- $P(D|A)=\frac{0.35}{0.5}$.
= $0.7$
## b)
- Es el contrario de la unión: $1-0.55$.
= $0.45$
! Tomar $0.55$ como la probabilidad de las dos cosas a la vez.
# 18.5.5
El tiempo diario, medido en horas (h), que pasa una persona de 18 años viendo la televisión, se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ y desviación típica $\sigma=0.25$ h.
a) Se toma una muestra aleatoria simple de 15 individuos y se obtiene una media muestral $\overline X=2$ h. Calcúlese un intervalo de confianza al 95 % para $\mu$.
b) Supóngase que $\mu=2$ h. Calcúlese la probabilidad de que al tomar una muestra aleatoria simple de 20 individuos, el tiempo medio de visionado diario de televisión, $\overline X$, esté entre 1,85 y 2,15 horas.
~ Horas de televisión: intervalo y media muestral | intervalos media-muestral
> 1,85 y 2,15 están a la misma distancia de la media: basta con un valor de la tabla.
## a)
- $E=1.96*\frac{0.25}{\sqrt{15}}\approx0.1265$.
= $(1.8735;\,2.1265)$ horas
## b)
- $\overline X\sim N\left(2;\,\frac{0.25}{\sqrt{20}}\right)=N(2;\,0.0559)$.
- $P(-2.68<=Z<=2.68)=2*0.9963-1$.
= $0.9926$
! Escribir solo $0.9963$ y olvidar la cola de la izquierda.
# 18.6.1
Se considera el sistema de ecuaciones dependiente del parámetro real $a$:
$$\begin{cases}2x+y+z=1\\x+2y+z=2\\x-y+az=-1\end{cases}$$
a) Discútase en función de los valores del parámetro $a$.
b) Resuélvase para $a=0$.
~ Discusión con un solo valor especial | discusion sistemas
> Restar las dos primeras da $x-y=-1$: la tercera ecuación cuando $a=0$.
## a)
- $|A|=2(2a+1)-(a-1)-3=3a$.
- Si $a=0$, la tercera es la primera menos la segunda: rango 2 en las dos matrices.
= Determinado si $a\neq0$; indeterminado si $a=0$.
## b)
- $y=x+1$ y $z=1-2x-y=-3x$.
= $x=\lambda$, $y=1+\lambda$, $z=-3\lambda$
! Buscar una única solución en b), cuando se acaba de ver que hay infinitas.
# 18.6.2
Considérese la función real de variable real:
$$f(x)=\begin{cases}x+1&\text{si }x<0\\\dfrac{x^2-1}{x^2+1}&\text{si }x>=0\end{cases}$$
a) Determínese si $f(x)$ es una función continua en todo su dominio.
b) Calcúlense sus asíntotas horizontales y oblicuas, si las tuviese.
~ Continuidad y asíntotas de una función a trozos | continuidad limites
> Hacia cada infinito manda un trozo distinto: hay que estudiarlos por separado.
## a)
- $x^2+1$ no se anula: solo hay que mirar $x=0$. Por la izquierda, 1; por la derecha, $-1$.
= No: es discontinua en $x=0$, con un salto finito.
## b)
- Hacia $+\infty$: $\frac{x^2-1}{x^2+1}->1$.
- Hacia $-\infty$ la gráfica es la propia recta $y=x+1$: no se acerca a otra.
= Horizontal $y=1$, hacia $+\infty$. Hacia $-\infty$ la función coincide con la recta $y=x+1$, que se suele dar como oblicua.
! Decir que $y=1$ es asíntota por los dos lados.
%f 1 | x+1 ; -40 ; -.00001 & (x^2-1)/(x^2+1) ; 0 ; 60 | | -5 9 -4 2.4
# 18.6.3
Se considera la función real de variable real:
$$f(x)=2x^3+15x^2+36x$$
a) Determínense sus intervalos de crecimiento y decrecimiento.
b) Calcúlense sus máximos y mínimos locales, si los tuviese.
~ Monotonía y extremos de un polinomio | monotonia
> Se saca el 6 factor común en la derivada: queda una ecuación sencilla.
## a)
- $f'(x)=6x^2+30x+36=6(x+2)(x+3)$, que se anula en $-3$ y en $-2$.
= Crece en $(-\infty,-3)$ y $(-2,+\infty)$; decrece en $(-3,-2)$.
## b)
- $f(-3)=-54+135-108=-27$ y $f(-2)=-16+60-72=-28$.
= Máximo local en $(-3,-27)$ y mínimo local en $(-2,-28)$.
! Pensar que el máximo no puede ser negativo.
%f 1 | 2*x^3+15*x^2+36*x | | -4.4 -.8 -32 -22
# 18.6.4
Entre los músicos que ensayan en un determinado local de Madrid, un 30 % sabe tocar la batería, un 80 % sabe tocar la guitarra y un 20 % sabe tocar tanto la batería como la guitarra. Se elige uno de esos músicos al azar. Calcúlese la probabilidad de que:
a) No sepa tocar la batería si se conoce que sabe tocar la guitarra.
b) Conocido que no sabe tocar la guitarra, no sepa tocar la batería.
~ Batería y guitarra | sucesos condicionada
> De cada 100 músicos: 20 tocan las dos, 60 solo la guitarra, 10 solo la batería y 10 ninguna.
## a)
- De los 80 que tocan la guitarra, 60 no tocan la batería.
= $\frac{0.6}{0.8}=0.75$
## b)
- De los 20 que no tocan la guitarra, 10 tampoco tocan la batería.
= $\frac{0.1}{0.2}=0.5$
! Pensar que en b) la respuesta es $1-0.75$: la condición ha cambiado.
# 18.6.5
El peso en kilogramos (kg) del ejemplar de lubina de estero tras un mes de crianza, se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ kg y desviación típica $\sigma=0.2$ kg.
a) Determínese el tamaño mínimo que debe tener una muestra aleatoria simple para que el error máximo cometido en la estimación de $\mu$ sea menor que 0,05 kg, con un nivel de confianza del 95 %.
b) Calcúlese la probabilidad de que al tomar una muestra aleatoria simple de tamaño 20, la suma total de sus pesos sea mayor que 32 kg, sabiendo que $\mu=1.5$ kg.
~ Lubinas: tamaño de la muestra y peso total | tamano media-muestral
> Que 20 lubinas sumen más de 32 kg es lo mismo que decir que su media pasa de $\frac{32}{20}=1.6$ kg.
## a)
- $1.96*\frac{0.2}{\sqrt n}<0.05$, así que $\sqrt n>7.84$ y $n>61.47$.
= 62 ejemplares
## b)
- $\overline X\sim N\left(1.5;\,\frac{0.2}{\sqrt{20}}\right)=N(1.5;\,0.0447)$.
- $P(\overline X>1.6)=P(Z>2.24)=1-0.9875$.
= $0.0125$
! Comparar 32 con la media de una sola lubina.
# 18.1.1
Se considera la matriz $A=\M{0 a a;a 0 a;a a 0}$.
a) Determínese para qué valores de $a$ la matriz $A$ es invertible.
b) Para $a=1$, despéjese y determínese la matriz $X$ de la ecuación matricial $A*X=A+2Id$, donde $Id$ representa la matriz identidad de orden 3.
~ Una ecuación que se simplifica al despejar | inversa ecmatriciales
> Al repartir $A^{-1}$ en la suma, el primer término es la identidad: queda $X=Id+2A^{-1}$.
## a)
- $|A|=a^3+a^3=2a^3$.
= Es invertible si $a\neq0$.
## b)
- $X=A^{-1}(A+2Id)=Id+2A^{-1}$.
- Con $a=1$, $|A|=2$ y $A^{-1}=\frac12\M{-1 1 1;1 -1 1;1 1 -1}$.
= $X=\M{1 0 0;0 1 0;0 0 1}+\M{-1 1 1;1 -1 1;1 1 -1}=\M{0 1 1;1 0 1;1 1 0}$, que es la propia $A$.
! Escribir $A^{-1}*2Id=2$ en vez de $2A^{-1}$.
# 18.1.2
Una bodega desea fijar el precio de venta al público de las 250 botellas de vino blanco y de las 500 de vino tinto que tiene en stock. Para no incurrir en pérdidas saben que el precio de venta al público de la botella de vino blanco debe ser como mínimo de 3 euros, de la misma manera el precio de venta al público de la botella de vino tinto debe ser de, como mínimo, 4 euros. Además saben que, para ser competitivos con esos precios de venta al público, el coste de 2 botellas de vino blanco y una de tinto debería ser a lo sumo 15 euros. Por el mismo motivo, el coste total de una botella de vino blanco y una de tinto no debe sobrepasar los 10 euros. Determínense los respectivos precios de venta al público por unidad de las botellas de vino blanco y de las de vino tinto, para que el ingreso total al vender el stock de 250 botellas de vino blanco y 500 de vino tinto sea máximo.
~ El precio de dos vinos | pl
> Las incógnitas son los precios; las cantidades, 250 y 500, son fijas y van en la función objetivo.
- $x$: precio de la botella de blanco; $y$: de la de tinto. $x>=3$, $y>=4$, $2x+y<=15$, $x+y<=10$.
- $2x+y=15$ y $x+y=10$ se cortan en $(5,5)$. $y=4$ corta a $2x+y=15$ en $(5.5;\,4)$ y $x=3$ a $x+y=10$ en $(3,7)$.
- Recinto de vértices $(3,4)$, $(5.5;\,4)$, $(5,5)$ y $(3,7)$.
- $I(x,y)=250x+500y$: 2750, 3375, 3750 y 4250.
= Blanco a 3 € y tinto a 7 €, con un ingreso máximo de 4250 €.
! Tomar como incógnitas las botellas en vez de los precios.
%op 3,7 250*x+500*y
# 18.1.3
Se considera la función real de variable real
$$f(x)=4x^3-12x^2+16$$
a) Calcúlese la ecuación de la recta tangente a la gráfica de $f(x)$ en el punto de abscisa $x=1$.
b) Calcúlese el área de la región limitada por la gráfica de $f(x)$, el eje de abscisas y las rectas $x=-2$ y $x=3$.
~ Tangente y área con un cambio de signo | derivadas areas
> Antes de integrar se buscan los cortes con el eje: solo en $x=-1$ cambia de signo.
## a)
- $f'(x)=12x^2-24x$: $f(1)=8$ y $f'(1)=-12$. $y-8=-12(x-1)$.
= $y=-12x+20$
## b)
- $f(x)=4(x+1)(x-2)^2$: negativa hasta $-1$ y positiva o nula después. Primitiva $F(x)=x^4-4x^3+16x$.
- $\int_{-2}^{-1}f=F(-1)-F(-2)=-11-16=-27$. $\int_{-1}^3f=F(3)-F(-1)=21+11=32$.
= $27+32=59$ u²
! Partir también en $x=2$ y restar: ahí la curva toca el eje sin cruzarlo.
%f 0 | 4*x^3-12*x^2+16 | 20-12*x | -2.4 3.6 -30 40
%f 1 | 4*x^3-12*x^2+16 | | -2.4 3.6 -66 40
%area 1 -2 -1 -27
%area 1 -1 3 32
# 18.1.4
Se consideran los sucesos $A$ y $B$ de un experimento aleatorio tales que:
$$P(A)=0.4;\quad P(B)=0.5;\quad P(A|B)=0.7$$
Calcúlese:
a) $P(A\cup B)$.
b) $P(\overline A|B)$
Nota: $\overline S$ denota el suceso complementario de $S$.
~ Unión y condicionada contraria | sucesos condicionada
> Con la misma condición, un suceso y su contrario suman 1.
## a)
- $P(A\cap B)=0.7*0.5=0.35$. $P(A\cup B)=0.4+0.5-0.35$.
= $0.55$
## b)
- $1-P(A|B)=1-0.7$.
= $0.3$
! Multiplicar $0.4*0.5$ para la intersección: no son independientes, porque $0.7\neq0.4$.
# 18.1.5
Un determinado partido político desea estimar la proporción de votantes, $p$, que actualmente se decantaría por él.
a) Asumiendo que $p=0.5$, determínese el tamaño mínimo necesario de una muestra de votantes para garantizar que, con una confianza del 90 %, el margen de error en la estimación no supere el 2 % (±2 %).
b) Se tomó una muestra aleatoria simple de 1200 votantes de los cuales 240 afirmaron que votarían por el partido en cuestión. Obténgase un intervalo de confianza del 95 % para la proporción de votantes de ese partido en la población.
~ Una encuesta electoral | proporcion tamano intervalos
> Se empieza por traducir la confianza: 90 % es 1,645 y 95 %, 1,96.
## a)
- $1.645*\sqrt{\frac{0.5*0.5}n}<=0.02$, así que $n>=\frac{1.645^2*0.25}{0.02^2}\approx1691.27$.
= 1692 votantes
## b)
- $\hat p=\frac{240}{1200}=0.2$ y $E=1.96*\sqrt{\frac{0.2*0.8}{1200}}\approx0.0226$.
= $(0.1774;\,0.2226)$
! Redondear 1691,27 a 1691: con ese tamaño el error pasa del 2 %.
# 18.2.1
Se considera el sistema de ecuaciones dependiente del parámetro real $a$:
$$\begin{cases}x+y+z=3\\2x+y+z=2\\5x+3y+az=a+4\end{cases}$$
a) Discútase en función de los valores del parámetro $a$.
b) Resuélvase para $a=1$.
~ Discusión con un solo valor especial | discusion sistemas
> Restar la primera a la segunda da directamente $x=-1$, valga $a$ lo que valga.
## a)
- $|A|=(a-3)-(2a-5)+1=3-a$.
- Si $a=3$: la primera más el doble de la segunda es $5x+3y+3z=7$, que es la tercera.
= Determinado si $a\neq3$; indeterminado si $a=3$.
## b)
- $x=-1$ y $y+z=4$. En la tercera, $-5+3y+z=5$, es decir, $3y+z=10$: $2y=6$.
= $x=-1$, $y=3$, $z=1$
! No comprobar el término independiente cuando $a=3$: tiene que valer 7, y vale $a+4=7$.
# 18.2.2
Se considera la función real de variable real: $f(x)=\dfrac{3x^2+3}x$
a) Calcúlense el dominio y las asíntotas de $f(x)$.
b) Determínense sus intervalos de crecimiento y decrecimiento.
~ Dominio, asíntotas y monotonía | funciones limites monotonia
> Al dividir, $f(x)=3x+\frac3x$: la asíntota oblicua y la derivada se leen de ahí.
## a)
- El denominador se anula en $x=0$. $\frac3x->0$ en el infinito.
= Dominio $\mathbb{R}-\{0\}$; vertical $x=0$; oblicua $y=3x$; no hay horizontales.
## b)
- $f'(x)=3-\frac3{x^2}=\frac{3(x^2-1)}{x^2}$, que se anula en $\pm1$.
= Crece en $(-\infty,-1)$ y $(1,+\infty)$; decrece en $(-1,0)$ y $(0,1)$.
! Escribir que decrece en $(-1,1)$: el 0 no está en el dominio.
%f 0 | (3*x^2+3)/x | 3*x | -4.4 4.4 -16 16
# 18.2.3
El beneficio diario (en miles de euros) de una empresa productora de cemento viene dado por la función:
$$f(x)=-2x^2+14x-12$$
donde $x$ expresa las toneladas de cemento producidas al día. Se sabe que la producción diaria de cemento está entre 0 y 8 toneladas, es decir, $x\in[0,8]$.
a) Calcúlense $f(0)$ y $f(8)$ e interprétense los resultados en el contexto del problema. Hállense las toneladas de cemento que deben producirse diariamente para obtener el máximo beneficio posible.
b) Determínese entre qué valores debe estar la producción diaria de cemento para que la empresa no tenga pérdidas.
~ El beneficio de una cementera | economia optimizacion
> Un beneficio negativo es una pérdida. Producir de más también puede hacer perder dinero.
## a)
- $f(0)=-12$ y $f(8)=-128+112-12=-28$.
- $f'(x)=-4x+14=0$ en $x=3.5$, con $f''(x)=-4<0$. $f(3.5)=12.5$.
= Sin producir se pierden 12000 € al día; con 8 toneladas, 28000 €. El máximo beneficio, 12500 €, se logra con 3,5 toneladas.
## b)
- $-2x^2+14x-12>=0$ equivale a $x^2-7x+6<=0$, con raíces 1 y 6.
= Entre 1 y 6 toneladas.
! Olvidar que el resultado está en miles de euros.
%f 0 | -2*x^2+14*x-12 ; 0 ; 8 | | -.8 9 -31 17
# 18.2.4
Se consideran los sucesos $A$ y $B$ de un experimento aleatorio tales que:
$$P(A)=0.3;\quad P(B)=0.8;\quad P(A\cup B)=0.9$$
Calcúlese:
a) $P(\overline A|B)$
b) $P(A|\overline B)$
Nota: $\overline S$ denota el suceso complementario de $S$.
~ Dos condicionadas con contrarios | sucesos condicionada
> La unión da la intersección, y con ella salen los trozos «solo $A$» y «solo $B$».
## a)
- $P(A\cap B)=0.3+0.8-0.9=0.2$. $P(\overline A\cap B)=0.8-0.2=0.6$.
- $\frac{0.6}{0.8}$.
= $0.75$
## b)
- $P(A\cap\overline B)=0.3-0.2=0.1$ y $P(\overline B)=0.2$.
- $\frac{0.1}{0.2}$.
= $0.5$
! Dividir entre $P(B)$ en los dos apartados.
# 18.2.5
El peso, en kilogramos, de los niños de diez años en la Comunidad de Madrid se puede aproximar por una variable aleatoria con distribución normal de $\mu$ desconocida y desviación típica $\sigma=3$ kilogramos.
a) Calcúlese un intervalo de confianza al 95 % para $\mu$ si se ha tomado una muestra aleatoria simple de 9 niños de diez años y se han obtenido los siguientes pesos en kilogramos:
$$37,\ 40,\ 42,\ 39,\ 41,\ 40,\ 39,\ 42,\ 40$$
b) Determínese el tamaño mínimo que debe tener una muestra aleatoria simple para que el error máximo cometido en la estimación de la media muestral sea menor que 1 kilogramo con un nivel de confianza 98 %.
~ El peso de nueve niños | intervalos tamano
> La media de la muestra no viene dada: se calcula con los nueve pesos.
## a)
- $\overline x=\frac{360}9=40$. $E=1.96*\frac3{\sqrt9}=1.96$.
= $(38.04;\,41.96)$ kilogramos
## b)
- Al 98 % queda un 1 % en cada cola: se busca 0,99 y sale $z=2.33$.
- $2.33*\frac3{\sqrt n}<1$, así que $\sqrt n>6.99$ y $n>48.86$.
= 49 niños
! Calcular la desviación típica de los nueve datos: ya se conoce la de la población.
`);
