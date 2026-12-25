PAU('cs', String.raw`
# 11.3.1
Se considera el sistema lineal de ecuaciones dependiente del parámetro real $a$:
$$\begin{cases}ax+y+z=a\\ay+z=1\\ax+y+az=a\end{cases}$$
a) Discútase el sistema según los diferentes valores de $a$.
b) Resuélvase el sistema en el caso de que tenga infinitas soluciones.
c) Resuélvase el sistema para $a=3$
~ Tercera menos primera | discusion sistemas
> La primera y la tercera solo se diferencian en la $z$: al restarlas queda $(a-1)z=0$.
## a)
- $|A|=\D{a 1 1;0 a 1;a 1 a}=a^2(a-1)$.
- Si $a=0$: $z=1$, y las otras dos piden $y=-1$ e $y=0$.
- Si $a=1$: la primera y la tercera son iguales.
= Determinado si $a\neq0$ y $a\neq1$; incompatible si $a=0$; indeterminado si $a=1$.
## b)
- $a=1$: $y+z=1$ y $x+y+z=1$, así que $x=0$.
= $x=0$, $y=1-\lambda$, $z=\lambda$
## c)
- $2z=0$: $z=0$. $3y=1$ y $3x=3-\frac13$.
= $x=\frac89$, $y=\frac13$, $z=0$
! Dividir entre $a$ sin mirar antes qué pasa con $a=0$.
# 11.3.2
Se considera la función real de variable real definida por: $f(x)=\dfrac{3x}{x^2-2}$
a) Especifíquese su dominio de definición y los puntos de corte de la gráfica con los ejes coordenados. Determínense las asíntotas de $f$.
b) Determínese la ecuación de la recta tangente a la gráfica de $f$ en el punto de abscisa $x=1$.
c) Calcúlese la integral definida $\displaystyle\int_2^3f(x)\,dx$
~ Dominio, tangente e integral | limites derivadas definida
> $3x$ es, salvo un número, la derivada de $x^2-2$: la integral es un logaritmo.
## a)
- $x^2-2=0$ en $\pm\sqrt2$, donde el numerador no se anula. En el infinito manda el denominador.
= Dominio $\mathbb{R}-\{-\sqrt2,\sqrt2\}$; corte en $(0,0)$; asíntotas $x=\sqrt2$, $x=-\sqrt2$ e $y=0$.
## b)
- $f(1)=-3$. $f'(x)=\frac{-3x^2-6}{(x^2-2)^2}$ y $f'(1)=-9$.
= $y=-9x+6$
## c)
- $\frac32\left[\ln(x^2-2)\right]_2^3=\frac32(\ln7-\ln2)$.
= $\frac32\ln\frac72\approx1.8791$
! Escribir la primitiva sin el $\frac32$.
%f 0 | 3*x/(x^2-2) | | -7 7 -9 9
%f 1 | 3*x/(x^2-2) | 6-9*x | -1.3 3.6 -12 12
%f 2 | 3*x/(x^2-2) ; 1.45 ; 60 | | -.6 5.4 -1 6
# 11.3.3
En un edificio inteligente dotado de sistemas de energía solar y eólica, se sabe que la energía suministrada cada día proviene de placas solares con probabilidad 0,4, de molinos eólicos con probabilidad 0,26 y de ambos tipos de instalaciones con probabilidad 0,12. Elegido un día al azar, calcúlese la probabilidad de que la energía sea suministrada al edificio:
a) por alguna de las dos instalaciones,
b) solamente por una de las dos.
~ Sol, viento o los dos | sucesos
> «Alguna» incluye los días con las dos; «solamente una», no.
## a)
- $0.4+0.26-0.12$.
= $0.54$
## b)
- A lo anterior se le quitan los días con las dos: $0.54-0.12$.
= $0.42$
! Restar 0,12 una sola vez para contestar b).
# 11.3.4
Se supone que el tiempo medio diario dedicado a ver TV en una cierta zona se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ y desviación típica 5 minutos. Se ha tomado una muestra aleatoria simple de 400 espectadores de TV en dicha zona, obteniéndose que el tiempo medio diario dedicado a ver TV es de 3 horas.
a) Determínese un intervalo de confianza para $\mu$ con un nivel de confianza del 95 %.
b) ¿Cuál ha de ser el tamaño mínimo de la muestra para que el error en la estimación de $\mu$ sea menor o igual que 3 minutos, con un nivel de confianza del 90 %?
~ Horas delante de la tele | intervalos tamano
> La media viene en horas y la desviación, en minutos: antes de nada, todo a minutos.
## a)
- 3 horas son 180 minutos. $E=1.96*\frac5{20}=0.49$.
= $(179.51;\,180.49)$ minutos
## b)
- $1.645*\frac5{\sqrt n}<=3$: $\sqrt n>=2.742$ y $n>=7.52$.
= 8 espectadores
! Escribir $3\pm0.49$: mezcla horas y minutos.
# 11.4.1
Se consideran las matrices
$$A=\M{-1 0 1;3 k 0;-k 1 4};\quad B=\M{3 1;0 3;2 0}$$
a) Calcúlense los valores de $k$ para los cuales la matriz $A$ no es invertible.
b) Para $k=0$, calcúlese la matriz inversa $A^{-1}$.
c) Para $k=0$, resuélvase la ecuación matricial $AX=B$.
~ Inversa y ecuación matricial | inversa ecmatriciales determinantes
> $A$ está a la izquierda de $X$: la inversa también se escribe a la izquierda de $B$.
## a)
- $|A|=k^2-4k+3=(k-1)(k-3)$.
= $k=1$ y $k=3$
## b)
- $|A|=3$. La traspuesta de los adjuntos es $\M{0 1 0;-12 -4 3;3 1 0}$.
= $A^{-1}=\M{0 1/3 0;-4 -4/3 1;1 1/3 0}$
## c)
- $X=A^{-1}B$.
= $X=\M{0 1;-10 -8;3 2}$
! Calcular $BA^{-1}$: ni siquiera encajan los tamaños.
# 11.4.2
Se considera la función real de variable real definida por:
$$f(x)=\begin{cases}\dfrac ax&\text{si }x<=-1\\\dfrac{x^2-b}4&\text{si }x>-1\end{cases}$$
a) Calcúlese $a$, $b$ para que $f$ sea continua y derivable en $x=-1$
b) Para $a=1$, $b=3$, represéntese gráficamente la función $f$.
c) Calcúlese el valor $b$ para que $\displaystyle\int_0^3f(x)\,dx=6$.
~ Una hipérbola y una parábola | continuidad derivabilidad representacion definida
> La derivada da $a$ sin contar con $b$: conviene empezar por ella.
## a)
- Derivadas laterales en $-1$: $-\frac a{x^2}=-a$ y $\frac x2=-\frac12$. $a=\frac12$.
- Continua: $-a=\frac{1-b}4$, es decir, $1-b=-2$.
= $a=\frac12$, $b=3$
## b)
- $\frac1x$ hasta $-1$, donde vale $-1$. $\frac{x^2-3}4$ desde $-1$, donde empieza en $-\frac12$: vértice $\left(0,-\frac34\right)$ y corte en $\sqrt3$.
= Una rama de hipérbola que baja hasta $(-1,-1)$, un salto y un arco de parábola.
## c)
- $\int_0^3\frac{x^2-b}4dx=\frac14(9-3b)=6$.
= $b=-5$
! Usar en b) el valor $a=\frac12$ de a): con $a=1$ hay un salto.
%f 1 | 1/x ; -60 ; -1 & (x^2-3)/4 ; -1 ; 60 | | -6 4.6 -2 4.6
# 11.4.3
En un cierto punto de una autopista está situado un radar que controla la velocidad de los vehículos que pasan por dicho punto. La probabilidad de que el vehículo que pase por el radar sea un coche es 0,5, de que sea un camión es 0,3 y de que sea una motocicleta es 0,2. La probabilidad de que cada uno de los tres tipos de vehículos supere al pasar por el radar la velocidad máxima permitida es 0,06 para un coche, 0,02 para un camión y 0,12 para una motocicleta. En un momento dado, un vehículo pasa por el radar.
a) Calcúlese la probabilidad de que este vehículo supere la velocidad máxima permitida.
b) Si el vehículo en cuestión ha superado la velocidad máxima permitida, ¿cuál es la probabilidad de que se trate de una motocicleta?
~ Un radar en la autopista | bayes condicionada
> De 1000 vehículos se pasan 30 coches, 6 camiones y 24 motos: 60 en total.
## a)
- $0.5*0.06+0.3*0.02+0.2*0.12$.
= $0.06$
## b)
- $\frac{0.024}{0.06}$.
= $0.4$
! Contestar 0,12 en b).
# 11.4.4
Se supone que el precio (en euros) de un refresco se puede aproximar mediante una variable aleatoria con distribución normal de media $\mu$ y desviación típica igual a 0,09. Se toma una muestra aleatoria simple del precio del refresco en 10 establecimientos y resulta:
$$1.50;\ 1.60;\ 1.10;\ 0.90;\ 1.00;\ 1.60;\ 1.40;\ 0.90;\ 1.30;\ 1.20$$
a) Determínese un intervalo de confianza al 95 % para $\mu$.
b) Calcúlese el tamaño mínimo que ha de tener la muestra elegida para que el valor absoluto de la diferencia entre la media muestral y $\mu$ sea menor o igual que 0,10 euros con probabilidad mayor o igual que 0,99.
~ El precio de un refresco | intervalos tamano
> La muestra solo sirve para la media: la desviación, 0,09, la da el enunciado.
## a)
- $\overline x=\frac{12.5}{10}=1.25$ y $E=1.96*\frac{0.09}{\sqrt{10}}\approx0.056$.
= $(1.194;\,1.306)$ euros
## b)
- Para 0,99, $z=2.575$. $\sqrt n>=\frac{2.575*0.09}{0.10}=2.3175$ y $n>=5.37$.
= 6 establecimientos
! Usar 1,96 en b): la confianza ha subido a 0,99.
# 11.1.1
Un estudiante ha gastado un total de 48 euros en la compra de una mochila, un bolígrafo y un libro. Si el precio de la mochila se redujera a la sexta parte, el del bolígrafo a la tercera parte y el del libro a la séptima parte de sus respectivos precios iniciales, el estudiante pagaría un total de 8 euros por ellos. Calcular el precio de la mochila, del bolígrafo y del libro, sabiendo que la mochila cuesta lo mismo que el total del bolígrafo y el libro.
~ Mochila, bolígrafo y libro | planteamiento sistemas
> Si la mochila cuesta lo mismo que lo demás junto, es la mitad del total: 24 euros.
- $x$, $y$, $z$: precios de mochila, bolígrafo y libro. $x+y+z=48$, $\frac x6+\frac y3+\frac z7=8$ y $x=y+z$.
- $x=24$ e $y+z=24$. En la segunda, $\frac y3+\frac z7=4$, o $7y+3z=84$. Con $z=24-y$, $4y=12$.
= La mochila, 24 €; el bolígrafo, 3 €; el libro, 21 €.
! Leer «se redujera a la sexta parte» como quitarle una sexta parte.
# 11.1.2
Se considera la función real de variable real definida por:
$$f(x)=2x^3+ax^2+bx-6$$
a) Calcúlense $a$ y $b$ para que la función $f$ tenga un máximo relativo en $x=1$ y un mínimo relativo en $x=2$
b) Para $a=b=0$, calcúlese el área del recinto plano acotado limitado por la gráfica de $f$ y la recta de ecuación $y=8x-6$.
~ Extremos dados y un área simétrica | derivadas monotonia areas
> Si la derivada se anula en 1 y en 2, es $6(x-1)(x-2)$: basta con comparar.
## a)
- $f'(x)=6x^2+2ax+b=6x^2-18x+12$.
- Es positiva antes de 1, negativa entre 1 y 2 y positiva después: máximo y mínimo donde se piden.
= $a=-9$, $b=12$
## b)
- $2x^3-6=8x-6$: $x=-2$, 0 y 2. Los dos recintos son iguales.
- $2\int_0^2(8x-2x^3)\,dx=2(16-8)$.
= $16$ u²
! Integrar de $-2$ a 2 de una vez: da 0.
%f 0 | 2*x^3-9*x^2+12*x-6 | | -.6 3.6 -8 6
%f 1 | 2*x^3-6 | 8*x-6 | -3 3 -30 18
# 11.1.3
Sean $A$ y $B$ dos sucesos de un experimento aleatorio tal que la probabilidad de que ambos ocurran simultáneamente es igual a $\frac16$ y la probabilidad de que no ocurra ninguno de los dos es igual a $\frac7{12}$. Se sabe además que $P(A|B)=\frac12$.
a) Calcúlese la probabilidad de que ocurra $A$ ó $B$.
b) Calcúlese la probabilidad de que ocurra $A$.
~ Ninguno, los dos o alguno | sucesos condicionada
> «Ninguno» es lo contrario de «alguno»: de ahí sale la unión sin más datos.
## a)
- $1-\frac7{12}$.
= $\frac5{12}$
## b)
- $P(B)=\frac{1/6}{1/2}=\frac13$. $\frac5{12}=P(A)+\frac13-\frac16$.
= $\frac14$
! Pensar que $P(A|B)=\frac12$ es la probabilidad de $A$.
# 11.1.4
Se supone que el nivel de glucosa en sangre de los individuos de la población (medido en miligramos por decilitro) se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica 35 mg/dl. ¿Cuál es el tamaño muestral mínimo que permite garantizar que el valor absoluto de la diferencia entre la media muestral y $\mu$ es menor que 20 mg/dl con una probabilidad mayor o igual a 0,98?
~ El nivel de glucosa | tamano
> Para el 98 % queda un 1 % en cada cola: se busca 0,99 en la tabla.
- $z=2.33$. $2.33*\frac{35}{\sqrt n}<20$: $\sqrt n>4.0775$ y $n>16.63$.
= 17 individuos
! Buscar 0,98 en la tabla y usar 2,05.
# 11.2.1
Se consideran las matrices
$$A=\M{a 1 1;-1 a 0;0 -6 -1};\quad B=\M{-2;1;-1}$$
a) Calcúlense los valores de $a$ para los cuales la matriz $A$ no tiene inversa.
b) Para $a=2$, calcúlese la matriz inversa $A^{-1}$.
c) Para $a=2$, calcúlese, si existe, la matriz $X$ que satisface $AX=B$.
~ Una inversa con determinante 1 | inversa ecmatriciales determinantes
> Con $a=2$ el determinante vale 1: la inversa es la traspuesta de los adjuntos, sin fracciones.
## a)
- $|A|=-a^2-1+6=5-a^2$.
= $a=\sqrt5$ y $a=-\sqrt5$
## b)
- $|A|=1$. Se calculan los nueve adjuntos y se trasponen.
= $A^{-1}=\M{-2 -5 -2;-1 -2 -1;6 12 5}$
## c)
- Como $A$ tiene inversa, $X=A^{-1}B$ existe y es única.
= $X=\M{1;1;-5}$
! Olvidar trasponer la matriz de los adjuntos.
# 11.2.2
Una empresa produce cable de fibra óptica, que vende a un precio de $x$ euros por metro. Se estima que la venta diaria de cable (en miles de metros) se expresa en términos del precio mediante la función:
$$D(x)=\frac6{x^2+1}$$
a) Obténgase la función $I(x)$ que determina los ingresos diarios de la empresa en función del precio $x$.
b) Calcúlese el precio $x$ que ha de fijarse para que el ingreso diario sea máximo y calcúlese dicho ingreso máximo.
c) Determínense las asíntotas de $I(x)$ y esbócese la gráfica de la función $I(x)$.
~ El precio que da más ingresos | economia optimizacion limites representacion
> Ingreso es precio por cantidad. Como la cantidad va en miles de metros, el ingreso sale en miles de euros.
## a)
- $I(x)=x*D(x)$, con $x>=0$.
= $I(x)=\frac{6x}{x^2+1}$ miles de euros
## b)
- $I'(x)=\frac{6(1-x^2)}{(x^2+1)^2}=0$ en $x=1$: positiva antes y negativa después. $I(1)=3$.
= A 1 euro por metro, con un ingreso de 3000 euros al día.
## c)
- $x^2+1$ nunca es 0: no hay verticales. En el infinito, $I(x)->0$.
= Horizontal $y=0$. Sale de $(0,0)$, sube hasta $(1,3)$ y baja acercándose al eje.
! Contestar 3 euros por olvidar que las ventas van en miles.
%f 2 | 6*x/(x^2+1) ; 0 ; 90 | | -1 11 -.6 3.8
# 11.2.3
En una cierta población, la probabilidad de que un habitante elegido al azar siga una dieta de adelgazamiento es igual a 0,2. Entre los habitantes que siguen una dieta de adelgazamiento, la probabilidad de que uno de ellos elegido al azar practique deporte regularmente es igual a 0,6. Entre los habitantes que no siguen dieta de adelgazamiento, la probabilidad de que uno de ellos elegido al azar practique deporte regularmente es igual a 0,3. Se elige al azar un habitante de la población.
a) Calcúlese la probabilidad de que practique deporte regularmente.
b) Si se sabe que dicho habitante practica deporte regularmente, ¿cuál es la probabilidad de que esté siguiendo una dieta de adelgazamiento?
~ Dieta y deporte | bayes condicionada
> Quien hace dieta practica el doble de deporte, pero hay cuatro veces más gente sin dieta.
## a)
- $0.2*0.6+0.8*0.3=0.12+0.24$.
= $0.36$
## b)
- $\frac{0.12}{0.36}$.
= $\frac13\approx0.3333$
! Sumar $0.6+0.3$ sin tener en cuenta el tamaño de cada grupo.
# 11.2.4
Se considera una variable aleatoria con distribución normal de desviación típica $\sigma=2$. Se toma una muestra aleatoria simple de tamaño 25 y se obtiene una media muestral igual a 12.
a) Determínese un intervalo de confianza al 90 % para estimar la media de la variable aleatoria.
b) Determínese el tamaño mínimo que ha de tener la muestra para que el valor absoluto de la diferencia entre la media de la población y la media muestral sea menor o igual que 0,1 con un nivel de confianza de al menos el 95 %.
~ Afinar mucho cuesta mucho | intervalos tamano
> Un error unas seis veces más pequeño y algo más de confianza piden una muestra sesenta veces mayor.
## a)
- $E=1.645*\frac25=0.658$.
= $(11.342;\,12.658)$
## b)
- $1.96*\frac2{\sqrt n}<=0.1$: $\sqrt n>=39.2$ y $n>=1536.64$.
= $n=1537$
! Redondear hacia abajo, a 1536.
# 11.5.1
Se considera la región $S$ acotada plana definida por las cinco condiciones siguientes:
$$x+2y<=4;\quad x-2y<=4;\quad2x-3y>=-6;\quad2x+3y>=-6;\quad x<=2$$
a) Dibújese $S$ y calcúlense las coordenadas de sus vértices.
b) Calcúlense los valores máximo y mínimo de la función $f(x,y)=2x+y$ en la región $S$ y especifíquense los puntos de $S$ en los cuales se alcanzan dichos valores máximo y mínimo.
~ Un pentágono simétrico | pl
> Al cambiar $y$ por $-y$ las condiciones se intercambian: la región es simétrica respecto al eje $X$.
## a)
- $x+2y=4$ y $2x-3y=-6$: $(0,2)$; por simetría, $(0,-2)$. $x=2$ con las dos primeras: $(2,1)$ y $(2,-1)$. $2x-3y=-6$ y $2x+3y=-6$: $(-3,0)$.
= Pentágono de vértices $(-3,0)$, $(0,2)$, $(2,1)$, $(2,-1)$ y $(0,-2)$.
## b)
- $f$ vale, en ese orden, $-6$, 2, 5, 3 y $-2$.
= Máximo 5, en $(2,1)$; mínimo $-6$, en $(-3,0)$.
! Tomar $(4,0)$ como vértice: no cumple $x<=2$.
%op 2,1 2*x+y
# 11.5.2
Se considera la función real de variable real definida por: $f(x)=\dfrac{(x+1)^2}{x^2+1}$
a) Determínense las asíntotas de $f$. Calcúlense los extremos relativos de $f$.
b) Represéntese gráficamente la función $f$.
c) Calcúlese el área del recinto plano acotado limitado por la gráfica de $f$, la recta horizontal $y=1$, la recta vertical $x=1$.
~ Una función que gira alrededor de su asíntota | limites monotonia representacion areas
> $f(x)=1+\frac{2x}{x^2+1}$: la distancia a la asíntota ya está escrita, y es lo que hay que integrar.
## a)
- $x^2+1$ no se anula. En el infinito, $f(x)->1$.
- $f'(x)=\frac{2(1-x^2)}{(x^2+1)^2}=0$ en $\pm1$.
= Horizontal $y=1$. Mínimo relativo en $(-1,0)$ y máximo relativo en $(1,2)$.
## b)
- Corta a los ejes en $(-1,0)$ y $(0,1)$, y a su asíntota en $(0,1)$.
= Por debajo de $y=1$ hasta $x=0$ y por encima después; toca el eje $X$ en $-1$.
## c)
- $\int_0^1\frac{2x}{x^2+1}\,dx=\left[\ln(x^2+1)\right]_0^1$.
= $\ln2\approx0.6931$ u²
! Integrar $f(x)$ sin restar 1.
%f 1 | (x+1)^2/(x^2+1) | 1 | -7 7 -.6 2.6
%f 2 | (x+1)^2/(x^2+1) | 1 | -2.4 3 -.5 2.5
%area 2 0 1 ln(2)
# 11.5.3
Se supone que la probabilidad de que nazca una niña es 0,49 y la probabilidad de que nazca un niño es 0,51. Una familia tiene dos hijos.
a) ¿Cuál es la probabilidad de que ambos sean niños, condicionada porque el segundo sea niño?
b) ¿Cuál es la probabilidad de que ambos sean niños, condicionada porque al menos uno sea niño?
~ Dos preguntas que parecen la misma | condicionada
> Saber cuál es niño informa más que saber que hay alguno: en b) caben más casos.
## a)
- $\frac{0.51^2}{0.51}$: solo queda por saber el primero.
= $0.51$
## b)
- Al menos uno: $1-0.49^2=0.7599$. $\frac{0.2601}{0.7599}$.
= $\approx0.3423$
! Contestar lo mismo en los dos apartados.
# 11.5.4
Se supone que la presión diastólica en una determinada población se puede aproximar por una variable aleatoria con distribución normal de media 98 mm y desviación típica 15 mm. Se toma una muestra aleatoria simple de tamaño 9.
a) Calcúlese la probabilidad de que la media muestral sea mayor que 100 mm.
b) Si se sabe que la media muestral es mayor que 100 mm, ¿cuál es la probabilidad de que sea también menor que 104 mm?
~ La presión de nueve personas | media-muestral condicionada
> b) es una condicionada: se divide entre lo que ya se sabe, el resultado de a).
## a)
- Desviación de la media: $\frac{15}3=5$. $P\left(Z>\frac{100-98}5\right)=P(Z>0.4)=1-0.6554$.
= $0.3446$
## b)
- $P(100<\overline X<104)=P(0.4<Z<1.2)=0.8849-0.6554=0.2295$. $\frac{0.2295}{0.3446}$.
= $\approx0.6660$
! Contestar 0,2295 en b) sin dividir.
# 11.6.1
Se consideran las matrices:
$$A=\M{0 0;1 1};\quad B=\M{1 a;1 b};\quad I=\M{1 0;0 1};\quad O=\M{0 0;0 0}$$
a) Calcúlense $a$, $b$ para que se verifique la igualdad $AB=BA$.
b) Calcúlense $c$, $d$ para que se verifique la igualdad $A^2+cA+dI=O$.
c) Calcúlense todas las soluciones del sistema lineal:
$$(A-I)\M{x;y}=\M{0;0}$$
~ Una matriz igual a su cuadrado | matrices potencias sistemas
> $A^2=A$: con eso, b) se resuelve de un vistazo.
## a)
- $AB=\M{0 0;2 a+b}$ y $BA=\M{a a;b b}$.
= $a=0$, $b=2$
## b)
- $A^2=A$: $(1+c)A+dI=O$.
= $c=-1$, $d=0$
## c)
- $\M{-1 0;1 0}\M{x;y}=\M{0;0}$ solo dice que $x=0$.
= $x=0$, $y=\lambda$
! Dar solo la solución $(0,0)$.
# 11.6.2
Se considera un rectángulo $R$ de lados $x$, $y$.
a) Si el perímetro de $R$ es igual a 12 m, calcúlense $x$, $y$ para que el área de $R$ sea máxima y calcúlese el valor de dicha área máxima.
b) Si el área de $R$ es igual a 36 m², calcúlense $x$, $y$ para que el perímetro de $R$ sea mínimo y calcúlese el valor de dicho perímetro mínimo.
~ El cuadrado gana dos veces | optimizacion
> A igual perímetro, el cuadrado encierra más; a igual área, gasta menos borde.
## a)
- $y=6-x$: $S(x)=6x-x^2$ y $S'(x)=6-2x=0$. $S''(x)=-2<0$.
= $x=y=3$ m, con un área de 9 m².
## b)
- $y=\frac{36}x$: $P(x)=2x+\frac{72}x$ y $P'(x)=2-\frac{72}{x^2}=0$, $x=6$. $P''(x)=\frac{144}{x^3}>0$.
= $x=y=6$ m, con un perímetro de 24 m.
! No comprobar con la segunda derivada si es máximo o mínimo.
%f 0 | 6*x-x^2 ; 0 ; 6 | | -1 7 -1.4 10.5
%f 1 | 2*x+72/x ; 0.5 ; 90 | | -1 19 -5 60
# 11.6.3
Se dispone de tres urnas, $A$, $B$ y $C$. La urna $A$ contiene 1 bola blanca y 2 bolas negras, la urna $B$ contiene 2 bolas blancas y 1 bola negra y la urna $C$ contiene 3 bolas blancas y 3 bolas negras. Se lanza un dado equilibrado y si sale 1, 2 o 3 se escoge la urna $A$, si sale el 4 se escoge la urna $B$ y si sale 5 o 6 se elige la urna $C$. A continuación, se extrae una bola de la urna elegida.
a) ¿Cuál es la probabilidad de que la bola extraída sea blanca?
b) Si se sabe que la bola extraída ha sido blanca, ¿cuál es la probabilidad de que la bola haya sido extraída de la urna $C$?
~ Un dado que elige la urna | bayes condicionada
> El dado no reparte por igual: $A$ tiene tres caras, $B$ una y $C$ dos.
## a)
- $\frac36*\frac13+\frac16*\frac23+\frac26*\frac36=\frac16+\frac19+\frac16$.
= $\frac49\approx0.4444$
## b)
- $\frac{1/6}{4/9}$.
= $\frac38=0.375$
! Dar a cada urna probabilidad $\frac13$.
# 11.6.4
Para determinar el coeficiente de inteligencia $\theta$ de una persona se le hace contestar un conjunto de test y se obtiene la media de sus puntuaciones. Se supone que la calificación de cada test se puede aproximar por una variable aleatoria con distribución normal de media $\theta$ y desviación típica 10.
a) Para una muestra aleatoria simple de 9 test, se ha obtenido una media muestral igual a 110. Determínese un intervalo de confianza para $\theta$ al 95 %.
b) ¿Cuál es el número mínimo de test que debería realizar la persona para que el valor absoluto del error en la estimación de su coeficiente de inteligencia sea menor o igual que 5, con el mismo nivel de confianza?
~ Cuántos test hacen falta | intervalos tamano
> Aquí la muestra no son personas: son los test que hace una sola.
## a)
- $E=1.96*\frac{10}3\approx6.53$.
= $(103.47;\,116.53)$
## b)
- $1.96*\frac{10}{\sqrt n}<=5$: $\sqrt n>=3.92$ y $n>=15.37$.
= 16 test
! Redondear a 15.
# 11.7.1
Se considera el siguiente sistema lineal de ecuaciones, dependiente del parámetro real $a$:
$$\begin{cases}4x+3y+5z=5\\x+y+3z=1\\2x+ay+(a^2-2)z=3\end{cases}$$
a) Escríbase el sistema en forma matricial.
b) Discútase el sistema según los diferentes valores de $a$.
c) Resuélvase el sistema en el caso en que tenga infinitas soluciones.
~ Buscar la combinación de dos ecuaciones | discusion sistemas matrices
> Primera menos dos veces la segunda: $2x+y-z=3$. Es la tercera cuando $a=1$.
## a)
- Los coeficientes en una matriz, las incógnitas en una columna y los términos independientes en otra.
= $\M{4 3 5;1 1 3;2 a a^2-2}\M{x;y;z}=\M{5;1;3}$
## b)
- $|A|=a^2-7a+6=(a-1)(a-6)$.
- Si $a=1$: la tercera sale de las otras dos.
- Si $a=6$: $18$ veces la segunda menos $4$ veces la primera da $2x+6y+34z=-2$, y la tercera pide 3.
= Determinado si $a\neq1$ y $a\neq6$; indeterminado si $a=1$; incompatible si $a=6$.
## c)
- $x+y+3z=1$ y $2x+y-z=3$: restadas, $x=2+4z$. $y=1-3z-x$.
= $x=2+4\lambda$, $y=-1-7\lambda$, $z=\lambda$
! Decir en b) que con $a=6$ también hay infinitas soluciones sin mirar el término independiente.
# 11.7.2
Se considera la función real de variable real definida por: $f(x)=2(x-1)^2(x+3)$
a) Determínense sus intervalos de crecimiento y decrecimiento. Calcúlense sus extremos relativos.
b) Calcúlense los puntos de corte de la gráfica de $f$ con el eje $OX$. Esbócese la gráfica de $f$.
c) Calcúlese el valor del área del recinto plano acotado limitado por la gráfica de $f$ y el eje $OX$.
~ Un polinomio ya factorizado | monotonia representacion areas
> El factor al cuadrado dice que en $x=1$ la gráfica toca el eje sin cruzarlo.
## a)
- $f'(x)=4(x-1)(x+3)+2(x-1)^2=2(x-1)(3x+5)$, que se anula en 1 y en $-\frac53$.
= Crece en $\left(-\infty,-\frac53\right)$ y $(1,+\infty)$; decrece en $\left(-\frac53,1\right)$. Máximo relativo en $\left(-\frac53,\frac{512}{27}\right)$ y mínimo relativo en $(1,0)$.
## b)
- $f(x)=0$ en $x=1$ y $x=-3$. Además, $f(0)=6$.
= Cortes $(-3,0)$ y $(1,0)$: cruza en $-3$, sube hasta casi 19 y baja a tocar el eje en 1.
## c)
- $f(x)=2x^3+2x^2-10x+6$, positiva entre $-3$ y 1.
- $\left[\frac{x^4}2+\frac{2x^3}3-5x^2+6x\right]_{-3}^1=\frac{13}6+\frac{81}2$.
= $\frac{128}3\approx42.67$ u²
! Desarrollar todo antes de derivar: con los factores, la derivada se anula a simple vista.
%f 1 | 2*(x-1)^2*(x+3) | | -4 2.8 -14 24
%f 2 | 2*(x-1)^2*(x+3) | | -4 2.8 -14 24
%area 2 -3 1 128/3
# 11.7.3
La probabilidad de que el jugador $A$ de baloncesto consiga una canasta de tres puntos es igual a $\frac79$, y la probabilidad de que otro jugador $B$ consiga una canasta de tres puntos es $\frac57$. Cada uno de estos jugadores realiza un lanzamiento de tres puntos.
a) Calcúlese la probabilidad de que solamente uno de los dos jugadores consiga un triple.
b) Calcúlese la probabilidad de que al menos uno de los dos jugadores consiga un triple.
~ Dos triples | sucesos
> «Al menos uno» es lo contrario de que fallen los dos: una sola multiplicación.
## a)
- Acierta $A$ y falla $B$, o al revés: $\frac79*\frac27+\frac29*\frac57=\frac{14+10}{63}$.
= $\frac8{21}\approx0.3810$
## b)
- $1-\frac29*\frac27=1-\frac4{63}$.
= $\frac{59}{63}\approx0.9365$
! Sumar $\frac79+\frac57$, que pasa de 1.
# 11.7.4
Se supone que la altura (en cm) que alcanza la espuma de un cierto detergente para lavadoras durante un lavado estándar se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ y desviación típica igual a 1,5 cm. Una muestra aleatoria simple de 10 lavados de ese tipo ha dado las siguientes alturas de espuma:
$$7;\ 4;\ 4;\ 5;\ 7;\ 6;\ 2;\ 8;\ 6;\ 1$$
a) Determínese un intervalo de confianza del 90 % para $\mu$.
b) ¿Qué tamaño mínimo debe tener la muestra para que el valor absoluto del error máximo en la estimación sea de 0,5 cm con el mismo nivel de confianza?
~ La espuma del detergente | intervalos tamano
> Los diez datos suman 50: la media es exacta, 5.
## a)
- $\overline x=5$ y $E=1.645*\frac{1.5}{\sqrt{10}}\approx0.78$.
= $(4.22;\,5.78)$ cm
## b)
- $1.645*\frac{1.5}{\sqrt n}<=0.5$: $\sqrt n>=4.935$ y $n>=24.35$.
= 25 lavados
! Calcular la desviación típica con los datos: la conocida es 1,5.
# 11.8.1
Se consideran las matrices:
$$A=\M{2 2 0;0 2 0;2 0 4};\quad B=\M{-3 4 -6;-2 1 -2;-11 3 -8}$$
a) Calcúlese $A^{-1}A^T$.
**Nota.** La notación $A^T$ representa a la matriz transpuesta de $A$.
b) Resuélvase la ecuación matricial: $\dfrac14A^2-AX=B$.
~ Despejar sin calcular el cuadrado | inversa ecmatriciales
> Al multiplicar por $A^{-1}$ a la izquierda, $\frac14A^2$ se queda en $\frac14A$: no hace falta calcular $A^2$.
## a)
- $|A|=16$ y $A^{-1}=\M{1/2 -1/2 0;0 1/2 0;-1/4 1/4 1/4}$.
= $A^{-1}A^T=\M{0 -1 1;1 1 0;0 1/2 1/2}$
## b)
- $X=A^{-1}\left(\frac14A^2-B\right)=\frac14A-A^{-1}B$.
- $\M{1/2 1/2 0;0 1/2 0;1/2 0 1}-\M{-1/2 3/2 -2;-1 1/2 -1;-5/2 0 -1}$.
= $X=\M{1 -1 2;1 0 1;3 0 2}$
! Cambiar el signo de $B$ al despejar y olvidar el de $X$.
# 11.8.2
Se considera la función real de variable real definida por:
$$f(x)=\begin{cases}ax^2&\text{si }x<=1/2\\bx+c&\text{si }x>1/2\end{cases}$$
Calcúlense los valores de $a$, $b$, $c$ para que $f$ satisfaga todas las condiciones siguientes:
* $a>0$
* La función $f$ es continua y derivable en $x=1/2$.
* El valor del área del recinto plano acotado limitado por la gráfica de $f$, el eje de abscisas y las rectas verticales $x=-2$, $x=0$, es igual a $32/3$.
~ Tres condiciones, tres letras | continuidad derivabilidad areas
> El recinto está entero a la izquierda de 0: solo interviene $a$, y hay que empezar por ahí.
- Área: $\int_{-2}^0ax^2dx=\frac{8a}3=\frac{32}3$, así que $a=4$.
- Derivable: $2a*\frac12=b$, así que $b=4$. Continua: $\frac a4=\frac b2+c$, es decir, $1=2+c$.
= $a=4$, $b=4$, $c=-1$
! Olvidar que $a>0$ es lo que permite escribir el área sin valor absoluto.
%f 0 | 4*x^2 ; -9 ; 0.5 & 4*x-1 ; 0.5 ; 9 | | -2.8 2.8 -3 18
# 11.8.3
Los datos de la tabla siguiente se han extraído de las estadísticas oficiales de la prueba de acceso a estudios universitarios (fase general) de la convocatoria del curso 2009/2010, en el Distrito único de Madrid:
[tabla ; Chico ; Chica | Apto ; 12109 ; 9863 | No apto ; 1717 ; 1223]
Se elige un alumno al azar de entre los que se presentaron a dicha prueba.
a) ¿Cuál es la probabilidad de que el alumno elegido sea chica o haya resultado apto?
b) Si el alumno elegido es chico, ¿cuál es la probabilidad de que haya resultado no apto?
~ Datos reales de una convocatoria | sucesos condicionada
> En a) solo queda fuera una casilla: los chicos no aptos. Es más corto restarla.
## a)
- Total: 24912. $\frac{24912-1717}{24912}=\frac{23195}{24912}$.
= $\approx0.9311$
## b)
- Chicos: $12109+1717=13826$. $\frac{1717}{13826}$.
= $\approx0.1242$
! Dividir en b) entre el total de alumnos.
# 11.8.4
Se supone que la estatura de los individuos de una cierta población se puede aproximar por una variable aleatoria $X$ con distribución normal de media 170 cm y desviación típica 4 cm.
a) Se extrae de dicha población una muestra aleatoria simple de 16 individuos. Calcúlese $P(\overline X<167)$.
b) Se extrae de dicha población una muestra aleatoria simple y resulta que $P(\overline X>172)=0.0062$. Determínese el tamaño de la muestra extraída.
~ Del tamaño a la probabilidad, y al revés | media-muestral tamano
> En b) se lee la tabla al revés: $1-0.0062=0.9938$ corresponde a $z=2.5$.
## a)
- Desviación de la media: $\frac44=1$. $P(Z<-3)=1-0.9987$.
= $0.0013$
## b)
- $\frac{172-170}{4/\sqrt n}=2.5$: $\sqrt n=5$.
= $n=25$
! Tipificar con 4 en a), como si fuera un solo individuo.
% revisado: la hoja escribe X en vez de la media muestral
`);
