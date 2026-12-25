PAU('cs', String.raw`
# 15.3.1
Se considera el sistema de ecuaciones dependiente del parámetro real $a$:
$$\begin{cases}3x+y-z=8\\2x+az=3\\x+y+z=2\end{cases}$$
a) Discútase en función de los valores del parámetro $a$.
b) Resuélvase para $a=1$.
~ Discusión con un solo valor especial | discusion sistemas
> Primera menos tercera da $2x-2z=6$: se parece a la segunda y descubre el valor problemático.
## a)
- $|A|=\D{3 1 -1;2 0 a;1 1 1}=-2a-4$.
- Si $a=-2$: la segunda dice $2x-2z=3$ y la resta de las otras, $2x-2z=6$.
= Determinado si $a\neq-2$; incompatible si $a=-2$.
## b)
- $2x-2z=6$ y $2x+z=3$. Restando, $3z=-3$: $z=-1$ y $x=2$. Por la tercera, $y=1$.
= $x=2$, $y=1$, $z=-1$
! Olvidar el 0 de la $y$ en la segunda fila de la matriz.
# 15.3.2
Sabiendo que la derivada de una función real de variable real $f$ es
$$f'(x)=3x^2+2x$$
a) Calcúlese la expresión de $f(x)$ sabiendo que su gráfica pasa por el punto $(1,4)$.
b) Calcúlese la ecuación de la recta tangente a la gráfica de la función $f$ en el punto $(1,4)$.
~ De la derivada a la función | integrales derivadas
> La pendiente de b) ya la da el enunciado: $f'(1)$, sin derivar nada.
## a)
- $f(x)=x^3+x^2+C$ y $f(1)=2+C=4$.
= $f(x)=x^3+x^2+2$
## b)
- $f'(1)=5$: $y-4=5(x-1)$.
= $y=5x-1$
! Dejar la $C$ sin calcular.
%f 1 | x^3+x^2+2 | 5*x-1 | -2.4 2.2 -7 11
# 15.3.3
Sean las funciones reales de variable real
$$f(x)=x^2-6x,\quad g(x)=x-10$$
a) Represéntense gráficamente las funciones $f$ y $g$.
b) Calcúlese el área del recinto plano acotado por las gráficas de las funciones $f$ y $g$.
~ Una parábola y una recta | representacion areas
> Los puntos de corte sirven para los dos apartados: conviene calcularlos primero.
## a)
- $f$: cortes con el eje en 0 y 6, y vértice en $(3,-9)$. $g$: pasa por $(0,-10)$ y $(10,0)$.
- Se cortan si $x^2-7x+10=0$: $x=2$ y $x=5$.
= Parábola con las ramas hacia arriba y recta creciente, que se cortan en $(2,-8)$ y $(5,-5)$.
## b)
- Entre 2 y 5 la recta va por encima (en $x=3$, $-7>-9$).
- $\int_2^5(-x^2+7x-10)\,dx=\left[-\frac{x^3}3+\frac{7x^2}2-10x\right]_2^5=-\frac{25}6+\frac{26}3$.
= $\frac92$ u²
! Partir el área en trozos porque está bajo el eje $X$: entre dos curvas solo cuenta cuál va por encima.
%f 1 | x-10 | x^2-6*x | -1 7.4 -12 4
# 15.3.4
En una bolsa hay cuatro bolas rojas y una verde. Se extraen de forma consecutiva y sin reemplazamiento dos bolas. Calcúlese la probabilidad de que:
a) Las dos bolas sean del mismo color.
b) La primera bola haya sido verde si la segunda bola extraída es roja.
~ Cuatro rojas y una verde | condicionada bayes
> Solo hay una verde: «del mismo color» solo puede ser rojas.
## a)
- $\frac45*\frac34$.
= $\frac35$
## b)
- Segunda roja: $\frac45*\frac34+\frac15*1=\frac45$.
- Verde y roja: $\frac15*1=\frac15$.
= $\frac{1/5}{4/5}=\frac14$
! Seguir contando cinco bolas en la segunda extracción.
# 15.3.5
El tiempo de reacción ante un obstáculo imprevisto de los conductores de automóviles de un país, en milisegundos (ms), se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica $\sigma=250$ ms.
a) Se toma una muestra aleatoria simple y se obtiene un intervalo de confianza $(701;\,799)$, expresado en ms, para $\mu$ con un nivel del 95 %. Calcúlese la media muestral y el tamaño de la muestra elegida.
b) Se toma una muestra aleatoria simple de tamaño 25. Calcúlese el error máximo cometido en la estimación de $\mu$ mediante la media muestral con un nivel de confianza del 80 %.
~ El tiempo de reacción | intervalos tamano
> El intervalo está centrado en la media muestral, y el error es lo que hay del centro al extremo.
## a)
- $\overline x=\frac{701+799}2=750$ y $E=49$.
- $1.96*\frac{250}{\sqrt n}=49$: $\sqrt n=10$.
= Media de 750 ms y $n=100$
## b)
- Al 80 % queda un 10 % en cada cola: $z=1.28$. $E=1.28*\frac{250}5$.
= 64 ms
! Buscar 0,80 en la tabla en lugar de 0,90.
# 15.4.1
Una fábrica de piensos para animales produce diariamente como mucho seis toneladas de pienso del tipo $A$ y como máximo cuatro toneladas de pienso del tipo $B$. Además, la producción diaria de pienso del tipo $B$ no puede superar el doble de la del tipo $A$ y, por último, el doble de la fabricación de pienso del tipo $A$ sumada con la del tipo $B$ debe ser como poco cuatro toneladas diarias. Teniendo en cuenta que el coste de fabricación de una tonelada de pienso del tipo $A$ es de 1000 euros y el de una tonelada del tipo $B$ de 2000 euros, ¿cuál es la producción diaria para que la fábrica cumpla con sus obligaciones con un coste mínimo? Calcúlese dicho coste diario mínimo.
~ El pienso más barato | pl
> Cada frase es una desigualdad. «No puede superar el doble» es $y<=2x$ y «como poco cuatro», $>=4$.
- $x$, $y$: toneladas de $A$ y de $B$. $x<=6$, $0<=y<=4$, $y<=2x$ y $2x+y>=4$. Coste: $C=1000x+2000y$.
- Recinto de vértices $(2,0)$, $(6,0)$, $(6,4)$, $(2,4)$ y $(1,2)$.
- $C$ vale, en ese orden, 2000, 6000, 14000, 10000 y 5000.
= 2 toneladas de $A$ y 0 de $B$, con un coste de 2000 €.
! Escribir $x<=2y$ en vez de $y<=2x$.
%op 2,0 -x-2*y
# 15.4.2
Sea la matriz
$$A=\M{2 2 0;0 3 2;-1 k 2}$$
a) Estúdiese el rango de $A$ según los valores del parámetro real $k$.
b) Calcúlese, si existe, la matriz inversa de $A$ para $k=3$.
~ Rango e inversa | rango inversa
> El determinante contesta a los dos apartados: dónde baja el rango y si hay inversa.
## a)
- $|A|=2(6-2k)-2(0+2)=8-4k$.
- Si $k=2$, $\D{2 2;0 3}=6\neq0$.
= Rango 3 si $k\neq2$; rango 2 si $k=2$.
## b)
- Con $k=3$, $|A|=-4\neq0$: existe. La traspuesta de los adjuntos, entre $-4$.
= $A^{-1}=\frac14\M{0 4 -4;2 -4 4;-3 8 -6}$
! Perder el signo menos del determinante al repartirlo.
# 15.4.3
Se considera la función real de variable real definida por $f(x)=\begin{cases}\dfrac{x^2-4}{x^2-5x+6}&\text{si }x<2\\3x+m&\text{si }x>=2\end{cases}$
a) Calcúlese el valor del parámetro real $m$ para que la función $f$ sea continua en $x=2$.
b) Calcúlese $\displaystyle\lim_{x->-\infty}f(x)$ y $\displaystyle\lim_{x->+\infty}f(x)$.
~ Una fracción que se simplifica | continuidad limites
> En 2 el primer trozo da $\frac00$: numerador y denominador comparten el factor $x-2$.
## a)
- $\frac{(x-2)(x+2)}{(x-2)(x-3)}=\frac{x+2}{x-3}->-4$.
- $f(2)=6+m=-4$.
= $m=-10$
## b)
- Hacia $-\infty$ se usa el primer trozo, de grados iguales; hacia $+\infty$, la recta.
= $1$ y $+\infty$
! Usar el mismo trozo en los dos límites.
%f 0 | (x+2)/(x-3) ; -30 ; 2 & 3*x-10 ; 2 ; 30 | | -8 6 -6 7
# 15.4.4
Sean $A$ y $B$ sucesos de un experimento aleatorio tales que $P(A\cap B)=0.3$; $P(A\cap\overline B)=0.2$; $P(B)=0.7$. Calcúlense:
a) $P(A\cup B)$.
b) $P(B|\overline A)$.
Nota: $\overline S$ denota al suceso complementario del suceso $S$.
~ Las cuatro zonas de dos sucesos | sucesos condicionada
> Se reparte el total: los dos 0,3; solo $A$ 0,2; solo $B$ 0,4; ninguno 0,1.
## a)
- $0.3+0.2+0.4$.
= $0.9$
## b)
- $P(\overline A)=1-0.5=0.5$ y $P(B\cap\overline A)=0.7-0.3=0.4$.
= $\frac{0.4}{0.5}=0.8$
! Tomar 0,2 como $P(A)$: es solo la parte de $A$ que queda fuera de $B$.
# 15.4.5
La duración de cierto componente electrónico, en horas (h), se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica igual a 1000 h.
a) Se ha tomado una muestra aleatoria simple de esos componentes electrónicos de tamaño 81 y la media muestral de su duración ha sido $\overline x=8000$ h. Calcúlese un intervalo de confianza al 99 % para $\mu$.
b) ¿Cuál es la probabilidad de que la media muestral esté comprendida entre 7904 y 8296 horas para una muestra aleatoria simple de tamaño 100 si sabemos que $\mu=8100$ h?
~ La duración de un componente | intervalos media-muestral
> En b), 7904 y 8296 están a la misma distancia de 8100: el intervalo es simétrico.
## a)
- $E=2.575*\frac{1000}9\approx286.11$.
= $(7713.89;\,8286.11)$ horas
## b)
- $\overline X\sim N(8100;\,100)$ y $\frac{196}{100}=1.96$.
- $P(-1.96<=Z<=1.96)=2*0.975-1$.
= $0.95$
! Usar en b) la muestra de 81.
# 15.5.1
Se considera el sistema de ecuaciones dependiente del parámetro real $a$:
$$\begin{cases}x+y+z=a\\ax+y+z=1\\x+ay+2z=1\end{cases}$$
a) Discútase para los diferentes valores de $a\in\mathbb{R}$.
b) Resuélvase para $a=1$.
~ Discusión con dos valores especiales | discusion sistemas
> Con $a=1$ las dos primeras ecuaciones son la misma, también a la derecha.
## a)
- $|A|=\D{1 1 1;a 1 1;1 a 2}=a^2-3a+2=(a-1)(a-2)$.
- Si $a=1$: quedan dos ecuaciones distintas.
- Si $a=2$: segunda más tercera da $3(x+y+z)=2$, y la primera pide $x+y+z=2$.
= Determinado si $a\neq1$ y $a\neq2$; indeterminado si $a=1$; incompatible si $a=2$.
## b)
- $x+y+z=1$ y $x+y+2z=1$: $z=0$ y $x+y=1$.
= $x=1-\lambda$, $y=\lambda$, $z=0$
! Dejar $z$ libre: aquí vale 0.
# 15.5.2
Se considera la función real de variable real definida por:
$$f(x)=\frac{x^2+a}{x-1}$$
a) Calcúlese el valor del parámetro real $a$, sabiendo que la función alcanza un extremo relativo en $x=-1$. Compruébese que se trata de un máximo.
b) Para $a=1$, calcúlese $\displaystyle\int_{-1}^0(x-1)f(x)\,dx$.
~ Un extremo con parámetro y una integral fácil | monotonia definida
> En b), $(x-1)f(x)$ quita el denominador: queda un polinomio.
## a)
- $f'(x)=\frac{2x(x-1)-(x^2+a)}{(x-1)^2}=\frac{x^2-2x-a}{(x-1)^2}$. $f'(-1)=0$: $3-a=0$.
- Con $a=3$, el numerador es $(x+1)(x-3)$: positivo antes de $-1$ y negativo después.
= $a=3$, y es un máximo relativo.
## b)
- $\int_{-1}^0(x^2+1)\,dx=\left[\frac{x^3}3+x\right]_{-1}^0=\frac13+1$.
= $\frac43$
! Usar en b) el valor $a=3$.
%f 0 | (x^2+3)/(x-1) | | -8 10 -13 17
# 15.5.3
Se sabe que la derivada de cierta función real de variable real $f$ es $f'(x)=x^2(x^2-2x-15)$
a) Determínense los intervalos de crecimiento y de decrecimiento de $f$.
b) Determínense los extremos relativos de $f$, indicando si se trata de máximos o mínimos relativos.
~ Estudiar una función por su derivada | monotonia
> $x^2$ se anula en 0, pero no cambia de signo: en 0 no hay extremo.
## a)
- $f'(x)=x^2(x-5)(x+3)$. Signos: positivo, negativo entre $-3$ y 5, y positivo.
= Crece en $(-\infty,-3)$ y $(5,+\infty)$; decrece en $(-3,5)$.
## b)
- Cambia de signo en $-3$ y en 5; en 0 es negativa a los dos lados.
= Máximo relativo en $x=-3$ y mínimo relativo en $x=5$. En $x=0$ no hay extremo.
! Contar $x=0$ como extremo porque la derivada vale 0.
# 15.5.4
En cierto ensayo clínico, se trata al 60 % de pacientes afectados de hepatitis C con interferón, y al 40 % restante con ribavirina más interferón. Al cabo de ocho semanas se observa una respuesta favorable al tratamiento en el 43 % de los pacientes tratados únicamente con interferón y en el 71 % de los pacientes tratados con ribavirina más interferón. Se toma al azar un paciente del ensayo. Determínese la probabilidad de que:
a) Haya respondido favorablemente al tratamiento que está recibiendo.
b) Si ha respondido favorablemente al tratamiento, haya sido tratado únicamente con interferón.
~ Un ensayo clínico | bayes condicionada
> El segundo tratamiento funciona mejor: entre quienes responden bien, el primero pesará menos que su 60 %.
## a)
- $0.6*0.43+0.4*0.71=0.258+0.284$.
= $0.542$
## b)
- $\frac{0.258}{0.542}$.
= $\approx0.4760$
! Sumar $0.43+0.71$.
# 15.5.5
El consumo de agua, medido en litros, en una ducha puede aproximarse por una variable aleatoria con distribución normal de media desconocida $\mu$ y desviación típica $\sigma=10$ litros.
a) Se toma una muestra aleatoria simple de 25 duchas, obteniéndose una media muestral $\overline x=100$ litros. Determínese un intervalo de confianza al 95 % para $\mu$.
b) Determínese el tamaño muestral mínimo necesario para que al estimar $\mu$ mediante la media muestral, el error cometido sea menor que 2 litros, con un nivel de confianza del 99 %.
~ El agua de una ducha | intervalos tamano
> Pedir menos error y más confianza a la vez sale caro: hacen falta muchas más duchas.
## a)
- $E=1.96*\frac{10}5=3.92$.
= $(96.08;\,103.92)$ litros
## b)
- $2.575*\frac{10}{\sqrt n}<2$, así que $\sqrt n>12.875$ y $n>165.77$.
= 166 duchas
! Mantener 1,96 con una confianza del 99 %.
# 15.6.1
Se consideran las matrices dependientes del parámetro real $a$
$$A=\M{a 0 1;2 2 0}\quad\text{y}\quad B=\M{a 0;2 1;0 1}$$
a) Determínense los valores de $a$ para los que la matriz $A*B$ admite inversa.
b) Para $a=0$, resuélvase la ecuación matricial $(A*B)*X=\M{1 1;2 2}$
~ La inversa de un producto | inversa ecmatriciales matrices
> $A$ y $B$ no son cuadradas y no tienen determinante, pero $AB$ sí: es $2\times2$.
## a)
- $AB=\M{a^2 1;2a+4 2}$ y $|AB|=2a^2-2a-4=2(a-2)(a+1)$.
= Admite inversa si $a\neq2$ y $a\neq-1$.
## b)
- $AB=\M{0 1;4 2}$, de determinante $-4$ e inversa $\M{-1/2 1/4;1 0}$.
- $X=\M{-1/2 1/4;1 0}\M{1 1;2 2}$.
= $X=\M{0 0;1 1}$
! Escribir $|AB|=|A|*|B|$: esos determinantes no existen.
# 15.6.2
Un banco oferta dos productos financieros, $A$ y $B$. El banco garantiza para el producto $A$ un beneficio anual del 5 % de la cantidad invertida, y para el producto $B$ un beneficio del 2 % anual de la cantidad invertida. Una persona desea invertir en ambos productos a lo sumo 10000 euros, con la condición de que la cantidad invertida en el producto $A$ no supere el triple de la cantidad invertida en el producto $B$ y que la inversión en el producto $B$ sea de 6000 euros como máximo. Determínese qué cantidad debe invertir en cada producto para obtener, al cabo de un año, un beneficio máximo y obténgase este beneficio máximo.
~ Repartir una inversión | pl
> El producto $A$ da más: interesa invertir en él todo lo que deje la condición del triple.
- $x$, $y$: euros en $A$ y en $B$. $x+y<=10000$, $x<=3y$, $y<=6000$, $x>=0$, $y>=0$. Beneficio: $B=0.05x+0.02y$.
- Recinto de vértices $(0,0)$, $(7500,2500)$, $(4000,6000)$ y $(0,6000)$.
- $B$ vale, en ese orden, 0, 425, 320 y 120.
= 7500 € en $A$ y 2500 € en $B$, con un beneficio de 425 €.
! Escribir $3x<=y$.
%op 7500,2500 .05*x+.02*y
# 15.6.3
Se considera la función real de variable real definida como
$$f(x)=\begin{cases}\dfrac{x+1}{x-1}&\text{si }x<=0\\x^2+a&\text{si }0<x<2\\bx+1&\text{si }x>=2\end{cases}$$
a) Determínense los valores que deben tomar los parámetros reales $a$ y $b$ para que $f$ sea continua en toda la recta real.
b) Determínese la ecuación de la recta tangente a la gráfica de $f$ en el punto de abscisa $x=-1$.
~ Dos uniones y una tangente | continuidad derivadas
> Primero se resuelve la unión en 0, que solo tiene $a$; con ella, la de 2 da $b$.
## a)
- En 0: $f(0)=-1$ y por la derecha $a$. En 2: $4+a=2b+1$, es decir, $3=2b+1$.
- $x=1$ anula el denominador, pero no está en el primer trozo.
= $a=-1$ y $b=1$
## b)
- $f(-1)=0$. $f'(x)=\frac{(x-1)-(x+1)}{(x-1)^2}=\frac{-2}{(x-1)^2}$ y $f'(-1)=-\frac12$.
= $y=-\frac12x-\frac12$
! Derivar el segundo trozo para la tangente: $-1$ está en el primero.
%f 0 | (x+1)/(x-1) ; -30 ; 0 & x^2-1 ; 0 ; 2 & x+1 ; 2 ; 30 | | -6 5 -2.4 6
%f 1 | (x+1)/(x-1) ; -30 ; 0 & x^2-1 ; 0 ; 2 & x+1 ; 2 ; 30 | -x/2-1/2 | -6 4 -3 5
# 15.6.4
Sean $A$ y $B$ dos sucesos de un espacio muestral tales que $P(A)=0.8$; $P(\overline A\cup\overline B)=0.8$ y $P(A\cup B)=0.9$.
a) ¿Son independientes los sucesos $A$ y $B$?
b) Calcúlese $P(B|\overline A)$.
Nota: $\overline S$ denota el suceso complementario del suceso $S$.
~ Morgan para empezar | sucesos condicionada
> $\overline A\cup\overline B$ es todo menos la intersección: de ahí sale $P(A\cap B)$.
## a)
- $P(A\cap B)=1-0.8=0.2$ y $P(B)=0.9-0.8+0.2=0.3$.
- $P(A)*P(B)=0.24\neq0.2$.
= No son independientes.
## b)
- $P(B\cap\overline A)=0.3-0.2=0.1$ y $P(\overline A)=0.2$.
= $\frac{0.1}{0.2}=0.5$
! Leer $P(\overline A\cup\overline B)$ como lo contrario de la unión: es lo contrario de la intersección.
# 15.6.5
El nivel de colesterol total en sangre en adultos de 50 años, medido en miligramos por decilitro (mg/dl), se puede aproximar por una variable aleatoria con distribución normal de media desconocida $\mu$ y desviación típica $\sigma=20$ mg/dl.
a) A partir de una muestra aleatoria simple se obtiene el intervalo de confianza $(191.2;\,210.8)$, expresado en mg/dl, para estimar $\mu$ con un nivel de confianza del 95 %. Calcúlese la media muestral y el tamaño de la muestra considerada.
b) Se toma una muestra aleatoria simple de tamaño 100. Calcúlese la amplitud del intervalo de confianza al 98 % para $\mu$.
~ El colesterol: del intervalo a la muestra | intervalos tamano
> Con el intervalo se conocen la media y el error; de la fórmula del error se despeja $n$.
## a)
- $\overline x=\frac{191.2+210.8}2=201$ y $E=9.8$.
- $1.96*\frac{20}{\sqrt n}=9.8$: $\sqrt n=4$.
= Media de 201 mg/dl y $n=16$
## b)
- $E=2.33*\frac{20}{10}=4.66$ y la amplitud es el doble.
= 9,32 mg/dl
! Dar el error, 4,66, como amplitud.
# 15.1.1
Una empresa láctea se plantea la producción de dos nuevas bebidas $A$ y $B$. Producir un litro de la bebida $A$ cuesta 2 euros, mientras que producir un litro de bebida $B$ cuesta 0,5 euros. Para realizar el lanzamiento comercial se necesitan al menos 6 millones de litros de bebida, aunque del tipo $B$ no podrán producirse (por limitaciones técnicas) más de 5 millones y debido al coste de producción no es posible elaborar más de 8 millones de litros en total de ambas bebidas. Además, se desea producir una cantidad de bebida $B$ mayor o igual que la de bebida $A$. ¿Cuántos litros habrá que producir de cada tipo de bebida para que el coste de producción sea mínimo? Calcúlese dicho coste. Justifíquense las respuestas.
~ Dos bebidas al menor coste | pl
> Trabajar en millones de litros evita arrastrar ceros.
- $x$, $y$: millones de litros de $A$ y de $B$. $6<=x+y<=8$, $y<=5$, $y>=x$, $x>=0$. Coste: $C=2x+0.5y$ millones de euros.
- Recinto de vértices $(1,5)$, $(3,3)$, $(4,4)$ y $(3,5)$.
- $C$ vale, en ese orden, 4,5, 7,5, 10 y 8,5.
= 1 millón de litros de $A$ y 5 millones de $B$, con un coste de 4,5 millones de euros.
! Contestar 1 litro y 5 litros: las unidades son millones.
%op 1,5 -2*x-.5*y
# 15.1.2
Se considera $A=\M{1 3;2 4}$
a) Calcúlese $A^{-1}$.
b) Calcúlese $A^T*A$.
Nota: $A^T$ denota la traspuesta de la matriz $A$.
~ Inversa y traspuesta | inversa matrices
> $A^TA$ siempre sale simétrica: sirve para comprobar la cuenta.
## a)
- $|A|=4-6=-2$ y $A^{-1}=-\frac12\M{4 -3;-2 1}$.
= $A^{-1}=\M{-2 3/2;1 -1/2}$
## b)
- $\M{1 2;3 4}\M{1 3;2 4}$.
= $\M{5 11;11 25}$
! Calcular $A*A^T$, que da otra matriz.
# 15.1.3
a) Dibújese, de manera esquemática, la región acotada del plano limitada por las gráficas de las curvas
$$y=\sqrt{6x};\quad y=\frac{x^2}6$$
b) Calcúlese el área de la región descrita en el apartado anterior.
~ Entre una raíz y una parábola | areas representacion
> Las dos curvas son la misma parábola girada: una es la inversa de la otra y se cortan en la diagonal.
## a)
- $\sqrt{6x}=\frac{x^2}6$: $6x=\frac{x^4}{36}$, $x(x^3-216)=0$, así que $x=0$ y $x=6$.
- En $x=1$, $\sqrt6>\frac16$: la raíz va por encima.
= Una región en forma de hoja entre $(0,0)$ y $(6,6)$.
## b)
- $\int_0^6\left(\sqrt{6x}-\frac{x^2}6\right)dx=\left[\frac{2\sqrt6}3x^{3/2}-\frac{x^3}{18}\right]_0^6=24-12$.
= $12$ u²
! Elevar al cuadrado y olvidar la solución $x=0$.
%f 0 | sqrt(6*x) ; 0 ; 90 | x^2/6 | -1.4 8 -1 8
%f 1 | sqrt(6*x) ; 0 ; 90 | x^2/6 | -1.4 8 -1 8
# 15.1.4
Se consideran los sucesos incompatibles $A$ y $B$ de un experimento aleatorio tales que $P(A)=0.4$, $P(B)=0.3$. Calcúlese:
a) $P(\overline A\cap\overline B)$
b) $P(B\cap\overline A)$
Nota: $\overline S$ denota al suceso complementario del suceso $S$.
~ Dos sucesos que no pueden ocurrir juntos | sucesos
> Incompatibles: $P(A\cap B)=0$. Dibujados, son dos círculos que no se tocan.
## a)
- $P(A\cup B)=0.4+0.3=0.7$ y se pide lo contrario.
= $0.3$
## b)
- Todo $B$ está fuera de $A$: $P(B\cap\overline A)=P(B)$.
= $0.3$
! Calcular $P(A\cap B)=0.4*0.3$: eso es para sucesos independientes.
# 15.1.5
El consumo familiar diario de electricidad (en kW) en cierta ciudad se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ y desviación típica 1,2 kW. Se toma una muestra aleatoria simple de tamaño 50. Calcúlese:
a) La probabilidad de que la media muestral esté comprendida entre 6 kW y 6,6 kW, si $\mu=6.3$ kW.
b) El nivel de confianza con el que se ha calculado el intervalo de confianza $(6.1;\,6.9)$ para la media del consumo familiar diario.
~ El consumo de electricidad | media-muestral intervalos
> Los dos apartados son la misma cuenta: cuántas desviaciones de la media muestral caben a cada lado.
## a)
- Desviación de la media muestral: $\frac{1.2}{\sqrt{50}}\approx0.1697$. $\frac{0.3}{0.1697}\approx1.77$.
- $2*0.9616-1$.
= $0.9232$
## b)
- $E=\frac{6.9-6.1}2=0.4$ y $z=\frac{0.4}{0.1697}\approx2.36$. $2*0.9909-1$.
= Aproximadamente, el 98,2 %
! Usar 1,2 sin dividir entre $\sqrt{50}$.
# 15.2.1
Se considera el sistema lineal de ecuaciones, dependiente del parámetro real $a$:
$$\begin{cases}x+2y+z=1\\x+ay+az=1\\x+4ay+z=2a\end{cases}$$
a) Discútase el sistema según los diferentes valores de $a$.
b) Resuélvase el sistema en el caso $a=-1$.
~ Discusión con dos valores especiales | discusion sistemas
> La primera y la tercera solo se diferencian en la $y$: restadas dan $(4a-2)y=2a-1$.
## a)
- $|A|=\D{1 2 1;1 a a;1 4a 1}=-4a^2+6a-2=-2(2a-1)(a-1)$.
- Si $a=\frac12$: la tercera ecuación es la primera.
- Si $a=1$: segunda y primera dan $y=0$; tercera y primera, $2y=1$.
= Determinado si $a\neq1$ y $a\neq\frac12$; indeterminado si $a=\frac12$; incompatible si $a=1$.
## b)
- $-6y=-3$, $y=\frac12$. Quedan $x+z=0$ y $x-z=\frac32$.
= $x=\frac34$, $y=\frac12$, $z=-\frac34$
! Olvidar que $2a$, a la derecha, también cambia.
# 15.2.2
Se considera la función real de variable real definida por:
$$f(x)=24x-15x^2+2x^3+2$$
a) Determínense sus intervalos de crecimiento y decrecimiento.
b) Hállense sus extremos relativos y sus puntos de inflexión.
~ Estudio de un polinomio de tercer grado | monotonia curvatura
> En un polinomio de grado 3 el punto de inflexión está justo en medio de los dos extremos: sirve de comprobación.
## a)
- $f'(x)=6x^2-30x+24=6(x-1)(x-4)$.
= Crece en $(-\infty,1)$ y $(4,+\infty)$; decrece en $(1,4)$.
## b)
- $f(1)=13$ y $f(4)=-14$.
- $f''(x)=12x-30=0$ en $x=\frac52$, donde cambia de signo; $f\left(\frac52\right)=-\frac12$.
= Máximo relativo en $(1,13)$, mínimo relativo en $(4,-14)$ y punto de inflexión en $\left(\frac52,-\frac12\right)$.
! Derivar sin ordenar el polinomio y confundir coeficientes.
%f 1 | 2*x^3-15*x^2+24*x+2 | | -1 6.4 -20 20
# 15.2.3
Se considera la función real de variable real definida por
$$f(x)=\frac{3x^2}{x^2-2x-3}$$
a) Determínense sus asíntotas.
b) Determínese la ecuación de la recta tangente a la gráfica de $f$ en el punto de abscisa $x=-1.5$.
~ Asíntotas y tangente de una racional | limites derivadas
> Con $x=-\frac32$ las fracciones salen mejor que con decimales.
## a)
- $x^2-2x-3=(x-3)(x+1)$, y el numerador no se anula ahí. Grados iguales: el límite en el infinito es 3.
= Verticales $x=3$ y $x=-1$; horizontal $y=3$.
## b)
- $f'(x)=\frac{6x(x^2-2x-3)-3x^2(2x-2)}{(x^2-2x-3)^2}=\frac{-6x^2-18x}{(x^2-2x-3)^2}$.
- En $-\frac32$ el denominador de $f$ vale $\frac94$: $f=3$ y $f'=\frac{27/2}{81/16}=\frac83$.
= $y=\frac83x+7$
! Olvidar elevar al cuadrado el denominador en la derivada.
%f 0 | 3*x^2/(x^2-2*x-3) | | -9 11 -9 14
%f 1 | 3*x^2/(x^2-2*x-3) | 8*x/3+7 | -6 2 -7 14
# 15.2.4
Una urna contiene 5 bolas blancas y 4 negras, y otra urna contiene 3 bolas blancas y dos negras. Se toma al azar una bola de la primera urna y, sin mirarla, se introduce en la segunda urna. A continuación extraemos consecutivamente, con reemplazamiento, dos bolas de la segunda urna. Hállese la probabilidad de que las dos últimas bolas extraídas sean:
a) Del mismo color.
b) De distinto color.
~ Una bola que pasa a la otra urna | condicionada sucesos
> Con reemplazamiento, las dos extracciones de la segunda urna se hacen con las mismas 6 bolas.
## a)
- Si pasa una blanca ($\frac59$), hay 4 blancas y 2 negras: $\left(\frac46\right)^2+\left(\frac26\right)^2=\frac59$.
- Si pasa una negra ($\frac49$), hay 3 y 3: $\frac12$.
- $\frac59*\frac59+\frac49*\frac12=\frac{25}{81}+\frac{18}{81}$.
= $\frac{43}{81}\approx0.5309$
## b)
- Es lo contrario.
= $\frac{38}{81}\approx0.4691$
! Quitar una bola para la segunda extracción: se devuelve.
# 15.2.5
Se ha tomado una muestra aleatoria simple de diez pacientes y se ha anotado el número de días que han recibido tratamiento para los trastornos del sueño que sufren. Los resultados han sido:
$$290\quad275\quad290\quad325\quad285\quad365\quad375\quad310\quad290\quad300$$
Se sabe que la duración, en días, del tratamiento se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica 34,5 días.
a) Determínese un intervalo de confianza con un nivel del 95 % para $\mu$.
b) ¿Qué tamaño mínimo debe tener la muestra para que el error máximo cometido en la estimación de la media sea menor de 10 días, con un nivel de confianza del 95 %?
~ Diez pacientes | intervalos tamano
> Con los datos en la mano, el primer paso es siempre su media.
## a)
- $\overline x=\frac{3105}{10}=310.5$ y $E=1.96*\frac{34.5}{\sqrt{10}}\approx21.38$.
= $(289.12;\,331.88)$ días
## b)
- $1.96*\frac{34.5}{\sqrt n}<10$, así que $\sqrt n>6.762$ y $n>45.72$.
= 46 pacientes
! Calcular la desviación típica con los diez datos: el enunciado ya la da.
# 15.7.1
Se consideran las matrices
$$A=\M{3 1;-6 -2}\quad\text{y}\quad B=\M{1 -3;-1 2}$$
a) Calcúlese $A^{15}$ e indíquese si la matriz $A$ tiene inversa.
b) Calcúlese el determinante de la matriz $(B*A^t*B^{-1}-2*Id)^3$.
Nota: $A^t$ denota la matriz traspuesta de $A$. $Id$ es la matriz identidad de orden 2.
~ Una matriz igual a su cuadrado | potencias determinantes inversa
> $2Id=B(2Id)B^{-1}$: así $B$ y $B^{-1}$ salen a los lados y sus determinantes se compensan.
## a)
- $A^2=\M{9-6 3-2;-18+12 -6+4}=A$: todas las potencias son $A$. $|A|=-6+6=0$.
= $A^{15}=A$; no tiene inversa.
## b)
- $BA^tB^{-1}-2Id=B(A^t-2Id)B^{-1}$, de determinante $|A^t-2Id|=\D{1 -6;1 -4}=2$.
= $2^3=8$
! Sacar el 2 como factor del determinante: está restando, no multiplicando.
# 15.7.2
Un distribuidor de aceite acude a una almazara para comprar dos tipos de aceite, $A$ y $B$. La cantidad máxima que puede comprar es de 12000 litros en total. El aceite de tipo $A$ cuesta 3 euros/litro y el de tipo $B$ cuesta 2 euros/litro. Necesita adquirir al menos 2000 litros de cada tipo de aceite. Por otra parte, el coste total por compra de aceite no debe ser superior a 30000 euros. El beneficio que se conseguirá con la venta del aceite será de un 25 % sobre el precio que ha pagado por el aceite de tipo $A$ y de un 30 % sobre el precio que ha pagado por el aceite de tipo $B$. ¿Cuántos litros de cada tipo de aceite se deberían adquirir para maximizar el beneficio? Obténgase el valor del beneficio máximo.
~ La compra de aceite | pl
> El beneficio por litro no es el porcentaje: es el 25 % de 3 € y el 30 % de 2 €.
- $x$, $y$: litros de $A$ y de $B$. $x+y<=12000$, $x>=2000$, $y>=2000$ y $3x+2y<=30000$.
- Beneficio: $B=0.25*3x+0.30*2y=0.75x+0.6y$.
- Recinto de vértices $(2000,2000)$, $\left(\frac{26000}3,2000\right)$, $(6000,6000)$ y $(2000,10000)$.
- $B$ vale, en ese orden, 2700, 7700, 8100 y 7500.
= 6000 litros de cada tipo, con un beneficio de 8100 €.
! Maximizar $0.25x+0.30y$.
%op 6000,6000 .75*x+.6*y
# 15.7.3
Se considera la función real de variable real definida por $f(x)=4x^3-ax^2-ax+2$, $a\in\mathbb{R}$.
a) Determínese el valor del parámetro real $a$ para que la función alcance un extremo relativo en $x=1/2$. Compruébese que se trata de un mínimo.
b) Para $a=2$, calcúlese el valor de $\displaystyle\int_{-1}^1f(x)\,dx$.
~ Extremo con parámetro e integral | monotonia definida
> De $-1$ a 1, los términos de grado impar se anulan solos: solo cuentan $-2x^2$ y 2.
## a)
- $f'(x)=12x^2-2ax-a$ y $f'\left(\frac12\right)=3-2a=0$.
- $f''(x)=24x-2a$ y $f''\left(\frac12\right)=12-3=9>0$.
= $a=\frac32$, y es un mínimo.
## b)
- $\int_{-1}^1(4x^3-2x^2-2x+2)\,dx=\left[x^4-\frac{2x^3}3-x^2+2x\right]_{-1}^1=\frac43+\frac43$.
= $\frac83$
! Usar en b) el valor de $a$ de a).
%f 0 | 4*x^3-1.5*x^2-1.5*x+2 | | -1.1 1.4 -2 5
# 15.7.4
Se consideran los sucesos $A$, $B$ y $C$ de un experimento aleatorio tales que: $P(A)=0.09$; $P(B)=0.07$ y $P(\overline A\cup\overline B)=0.97$. Además los sucesos $A$ y $C$ son incompatibles.
a) Estúdiese si los sucesos $A$ y $B$ son independientes.
b) Calcúlese $P(A\cap B|C)$.
Nota: $\overline S$ denota al suceso complementario del suceso $S$.
~ Independientes e incompatibles | sucesos condicionada
> Si $A$ y $C$ no pueden ocurrir a la vez, sabiendo que ha ocurrido $C$ ya no puede ocurrir nada que incluya a $A$.
## a)
- $P(A\cap B)=1-0.97=0.03$ y $P(A)*P(B)=0.0063$.
= No son independientes.
## b)
- $A\cap B\cap C$ es imposible, porque lo es $A\cap C$.
= $0$
! Buscar $P(C)$: no hace falta.
# 15.7.5
La cantidad de fruta, medida en gramos, que contienen los botes de mermelada de una cooperativa con producción artesanal se puede aproximar mediante una variable aleatoria con distribución normal de media $\mu$ y desviación típica de 10 gramos.
a) Se seleccionó una muestra aleatoria simple de 100 botes de mermelada, y la cantidad total de fruta que contenían fue de 16000 gramos. Determínese un intervalo de confianza al 95 % para la media $\mu$.
b) A partir de una muestra aleatoria simple de 64 botes de mermelada se ha obtenido un intervalo de confianza para la media $\mu$ con un error de estimación de 2,35 gramos. Determínese el nivel de confianza utilizado para construir el intervalo.
~ Botes de mermelada | intervalos
> Dan el total de la muestra: hay que dividir entre 100 para tener la media.
## a)
- $\overline x=160$ y $E=1.96*\frac{10}{10}=1.96$.
= $(158.04;\,161.96)$ gramos
## b)
- $z*\frac{10}8=2.35$: $z=1.88$. $2*0.9699-1=0.9398$.
= Aproximadamente, el 94 %
! Dar 0,9699 como nivel de confianza.
# 15.8.1
Considérese el sistema de ecuaciones dependiente del parámetro real $a$:
$$\begin{cases}x+y+az=a+1\\ax+y+z=1\\x+ay+az=a\end{cases}$$
a) Discútase el sistema en función de los valores de $a$.
b) Resuélvase el sistema para $a=2$.
~ Discusión con un valor doble | discusion sistemas
> La primera y la tercera se parecen mucho: restadas dan $(1-a)y=1$.
## a)
- $|A|=\D{1 1 a;a 1 1;1 a a}=(a-1)^2(a+1)$.
- Si $a=1$: la primera pide $x+y+z=2$ y la segunda, $x+y+z=1$.
- Si $a=-1$: la tercera es la segunda cambiada de signo.
= Determinado si $a\neq1$ y $a\neq-1$; incompatible si $a=1$; indeterminado si $a=-1$.
## b)
- Tercera menos primera: $y=-1$. Quedan $x+2z=4$ y $2x+z=2$: $z=2$ y $x=0$.
= $x=0$, $y=-1$, $z=2$
! Suponer que en $a=1$ hay infinitas soluciones porque las tres filas son iguales.
# 15.8.2
Se considera la función real de variable real
$$f(x)=-8x^2+24x-10$$
a) Calcúlense los máximos y mínimos locales de $f$ y represéntese gráficamente la función.
b) Determínese el área del recinto cerrado comprendido entre la gráfica de la función $f$ y las rectas $x=1$, $x=2$ e $y=4$.
~ Una parábola y una recta horizontal | monotonia representacion areas
> El suelo del recinto es la recta $y=4$, no el eje: se integra $f(x)-4$.
## a)
- $f'(x)=-16x+24=0$ en $x=\frac32$, con $f''(x)=-16<0$ y $f\left(\frac32\right)=8$.
- Cortes con el eje: $4x^2-12x+5=0$ da $x=\frac12$ y $x=\frac52$. $f(0)=-10$.
= Máximo local en $\left(\frac32,8\right)$; no hay mínimos. Es una parábola con las ramas hacia abajo.
## b)
- $f(1)=f(2)=6$: entre 1 y 2 la curva está por encima de 4.
- $\int_1^2(-8x^2+24x-14)\,dx=\left[-\frac{8x^3}3+12x^2-14x\right]_1^2=-\frac{56}3+36-14$.
= $\frac{10}3\approx3.33$ u²
! Integrar $f$ sin restar 4.
%f 0 | -8*x^2+24*x-10 | | -.6 3.6 -11 10
%f 1 | -8*x^2+24*x-10 | 4 | -.4 3.4 -4 10
%area 1 1 2 10/3
# 15.8.3
Considérese la función real de variable real
$$f(x)=\begin{cases}e^x&\text{si }x<0\\\dfrac{x^3}{(x-2)^2}+1&\text{si }x>=0\end{cases}$$
a) Estúdiese la continuidad de esta función.
b) Determínense las asíntotas de esta función.
~ Una asíntota distinta a cada lado | continuidad limites
> A la izquierda manda $e^x$ y a la derecha, el cociente: cada infinito se estudia con su trozo.
## a)
- En 0: $e^0=1$ y $0+1=1$. En 2 el denominador se anula y el límite es $+\infty$.
= Continua en $\mathbb{R}-\{2\}$.
## b)
- Hacia $-\infty$, $e^x->0$.
- Hacia $+\infty$: al dividir, $\frac{x^3}{(x-2)^2}=x+4+\frac{12x-16}{(x-2)^2}$, y la fracción tiende a 0.
= Vertical $x=2$; horizontal $y=0$ hacia $-\infty$; oblicua $y=x+5$ hacia $+\infty$.
! Dar $y=x+4$: falta el $+1$ de la función.
%f 1 | exp(x) ; -30 ; 0 & x^3/(x-2)^2+1 ; 0 ; 60 | x+5 | -7 13 -3 24
# 15.8.4
La probabilidad de que un trabajador llegue puntual a su puesto de trabajo es 3/4. Entre los trabajadores que llegan tarde, la mitad va en transporte público. Calcúlese la probabilidad de que:
a) Un trabajador elegido al azar llegue tarde al trabajo y vaya en transporte público.
b) Si se eligen tres trabajadores al azar, al menos uno de ellos llegue puntual. Supóngase que la puntualidad de cada uno de ellos es independiente de la del resto.
~ Llegar puntual | sucesos condicionada
> «Al menos uno» se resuelve con lo contrario: que los tres lleguen tarde.
## a)
- $\frac14*\frac12$.
= $\frac18$
## b)
- Los tres tarde: $\left(\frac14\right)^3=\frac1{64}$.
= $1-\frac1{64}=\frac{63}{64}\approx0.9844$
! Multiplicar $3*\frac34$: da más de 1.
# 15.8.5
En cierta región, el gasto familiar realizado en gas natural, medido en euros, durante un mes determinado se puede aproximar mediante una variable aleatoria con distribución normal de media $\mu$ y desviación típica 75 euros.
a) Determínese el mínimo tamaño muestral necesario para que al estimar la media del gasto familiar en gas natural, $\mu$, mediante un intervalo de confianza al 95 %, el error máximo cometido sea inferior a 15 euros.
b) Si la media del gasto familiar en gas natural, $\mu$, es de 250 euros y se toma una muestra aleatoria simple de 81 familias, ¿cuál es la probabilidad de que la media muestral, $\overline X$, sea superior a 230 euros?
~ El gasto en gas | tamano media-muestral
> 230 está por debajo de la media: la probabilidad de superarlo tiene que pasar de la mitad.
## a)
- $1.96*\frac{75}{\sqrt n}<15$, así que $\sqrt n>9.8$ y $n>96.04$.
= 97 familias
## b)
- $\overline X\sim N\left(250;\,\frac{75}9\right)$ y $\frac{230-250}{75/9}=-2.4$.
- $P(Z>-2.4)=P(Z<2.4)$.
= $0.9918$
! Dar $1-0.9918$.
# 15.9.1
Considérense las matrices
$$A=\M{1 2;1 5},\quad B=\M{3 2;2 3},\quad C=\M{5 7;5 4}$$
a) Calcúlese el determinante de la matriz $A^{-1}*B*C^{-1}$.
b) Determínese la matriz $X$ tal que $B*A*X=C$.
~ Determinantes y una ecuación | determinantes ecmatriciales inversa
> En a) no hace falta ninguna inversa: $|A^{-1}|=\frac1{|A|}$.
## a)
- $|A|=3$, $|B|=5$ y $|C|=20-35=-15$. $\frac13*5*\frac1{-15}$.
= $-\frac19$
## b)
- $X=(BA)^{-1}C$, con $BA=\M{5 16;5 19}$, de determinante 15.
- $X=\frac1{15}\M{19 -16;-5 5}\M{5 7;5 4}=\frac1{15}\M{15 69;0 -15}$.
= $X=\M{1 23/5;0 -1}$
! Multiplicar $AB$ en vez de $BA$.
# 15.9.2
Sea $S$ la región del plano definida por:
$$y+2x>=7;\quad y-2x>=-1;\quad y<=5$$
a) Represéntese la región $S$ y calcúlense las coordenadas de sus vértices.
b) Obténganse los valores máximo y mínimo de la función $f(x,y)=-5x-5y$ en la región $S$ indicando los puntos de $S$ en los cuales se alcanzan dichos valores máximo y mínimo.
~ Un triángulo y una función negativa | pl
> $f=-5(x+y)$: es máxima donde $x+y$ es menor.
## a)
- $2x+y=7$ e $y=2x-1$: $(2,3)$. Con $y=5$: $(1,5)$ y $(3,5)$.
= Triángulo de vértices $(2,3)$, $(3,5)$ y $(1,5)$.
## b)
- $f(2,3)=-25$, $f(3,5)=-40$ y $f(1,5)=-30$.
= Máximo $-25$, en $(2,3)$; mínimo $-40$, en $(3,5)$.
! Dar $-40$ como máximo por ser el número más grande sin el signo.
%op 2,3 -5*x-5*y
# 15.9.3
Se considera la función real de variable real: $f(x)=e^{x^2}$
a) Determínense sus intervalos de crecimiento y decrecimiento.
b) Determínense sus intervalos de concavidad $(\cup)$ y convexidad $(\cap)$.
~ Una exponencial con mínimo | monotonia curvatura
> La exponencial siempre es positiva: el signo de las derivadas lo da lo que la multiplica.
## a)
- $f'(x)=2xe^{x^2}$, con el signo de $x$.
= Decrece en $(-\infty,0)$ y crece en $(0,+\infty)$.
## b)
- $f''(x)=2e^{x^2}+4x^2e^{x^2}=(2+4x^2)e^{x^2}>0$.
= Tiene forma $\cup$ en todo $\mathbb{R}$; en ningún intervalo tiene forma $\cap$.
! Fijarse en la palabra y no en el dibujo: aquí «concavidad» es $\cup$, y en otros exámenes, al revés.
%f 1 | exp(x^2) | | -1.6 1.6 -.6 7
# 15.9.4
Todos los estudiantes de una facultad de Madrid afirman haber comido en el último mes en alguna de las dos cafeterías de esa facultad, la grande y la pequeña. Un 60 % declara haber comido en la grande mientras que un 55 % declara haber comido en la pequeña. Calcúlese la probabilidad de que un estudiante de dicha facultad elegido al azar:
a) Haya comido en el último mes en la cafetería grande y en la pequeña.
b) Haya comido en el último mes en la cafetería pequeña si se sabe que nunca ha comido en la grande.
~ Dos cafeterías | sucesos condicionada
> «Todos en alguna» es $P(G\cup Q)=1$: ese dato está escondido en la primera frase.
## a)
- $P(G\cap Q)=0.60+0.55-1$.
= $0.15$
## b)
- Quien no ha ido a la grande tiene que haber ido a la pequeña.
- $\frac{0.55-0.15}{0.40}$.
= $1$
! Pensar que una probabilidad 1 es un error: es un suceso seguro.
# 15.9.5
La producción por hectárea, medida en kg/ha (kilogramos por hectárea) del olivar de alta densidad en cultivo intensivo de Córdoba se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica igual a 1000 kg/ha.
a) A partir de una muestra aleatoria simple de 400 parcelas de una hectárea se ha obtenido $(9917.75;\,10082.25)$ como intervalo de confianza para la media $\mu$, expresado en kg/ha. Determínese la media de la muestra y el nivel de confianza utilizado para construir el intervalo.
b) Determínese el tamaño mínimo de una muestra aleatoria simple para que el correspondiente intervalo de confianza para $\mu$ al 98 % tenga de amplitud a lo sumo 50 kg/ha.
~ La producción del olivar | intervalos tamano
> 1,645 es el valor de la tabla para el 90 %: si aparece, la cuenta va bien.
## a)
- $\overline x=\frac{9917.75+10082.25}2=10000$ y $E=82.25$.
- $z=\frac{82.25}{1000/20}=1.645$: $2*0.95-1$.
= Media de 10000 kg/ha y confianza del 90 %
## b)
- $E<=25$: $2.33*\frac{1000}{\sqrt n}<=25$, así que $\sqrt n>=93.2$ y $n>=8686.24$.
= 8687 parcelas (tomando $z=2.33$)
! Usar 50 como error.
# 15.10.1
Se considera el sistema de ecuaciones lineales
$$\begin{cases}x+2y+z=2\\2x+5y-z=3\\x+3y-2z=a\end{cases}$$
a) Discútase para los diferentes valores del parámetro $a\in\mathbb{R}$.
b) Resuélvase para $a=1$.
~ El parámetro, solo a la derecha | discusion sistemas
> El determinante no tiene $a$: vale 0 siempre, y todo depende del término independiente.
## a)
- $|A|=\D{1 2 1;2 5 -1;1 3 -2}=0$. Segunda menos primera: $x+3y-2z=1$, con el mismo lado izquierdo que la tercera.
= Indeterminado si $a=1$; incompatible si $a\neq1$.
## b)
- Segunda menos el doble de la primera: $y-3z=-1$. $x=2-2y-z$.
= $x=4-7\lambda$, $y=-1+3\lambda$, $z=\lambda$
! Escribir que es determinado para casi todos los valores: aquí no lo es nunca.
# 15.10.2
Se considera la función real de variable real
$$f(x)=\begin{cases}x^2+6&\text{si }x<=0\\\ln(x+1)+m&\text{si }x>0\end{cases}$$
Nota: $\ln$ denota el logaritmo neperiano.
a) Determínese para qué valores del parámetro $m$ la función $f$ es continua en $x=0$.
b) Determínese la ecuación de la recta tangente a la gráfica de $f(x)$ en $x=-2$.
~ Continuidad y tangente | continuidad derivadas
> $\ln1=0$: en la unión, del segundo trozo solo queda $m$.
## a)
- $f(0)=6$ y $\lim_{x->0^+}(\ln(x+1)+m)=m$.
= $m=6$
## b)
- $f(-2)=10$ y $f'(x)=2x$, así que $f'(-2)=-4$. $y-10=-4(x+2)$.
= $y=-4x+2$
! Derivar el logaritmo: $-2$ está en el primer trozo.
%f 0 | x^2+6 ; -9 ; 0 & ln(x+1)+6 ; 0 ; 30 | | -3 6 -2 14
%f 1 | x^2+6 ; -9 ; 0 & ln(x+1)+6 ; 0 ; 30 | 2-4*x | -3.6 3 -3 18
# 15.10.3
Dada la función real de variable real $f(x)=(2x+3)^5+e^{2x}$
a) Calcúlese su función derivada.
b) Calcúlese $\displaystyle\int f(x)\,dx$.
~ Derivar e integrar lo mismo | derivadas integrales
> Con $2x$ dentro, al derivar aparece un 2 multiplicando y al integrar, dividiendo.
## a)
- $5(2x+3)^4*2+2e^{2x}$.
= $f'(x)=10(2x+3)^4+2e^{2x}$
## b)
- $\frac{(2x+3)^6}{6*2}+\frac{e^{2x}}2$.
= $\frac{(2x+3)^6}{12}+\frac{e^{2x}}2+C$
! Desarrollar la quinta potencia.
# 15.10.4
En una universidad de Madrid el 65 % del profesorado es funcionario. Por otro lado, el 60 % del profesorado son mujeres de las cuales el 70 % son funcionarias. Calcúlese la probabilidad de que un miembro del profesorado tomado al azar:
a) Sea funcionario y hombre.
b) Sea mujer sabiendo que no es funcionario.
~ Profesorado y funcionarios | condicionada sucesos
> De cada 100: 42 mujeres funcionarias, 18 no; 23 hombres funcionarios y 17 no.
## a)
- Mujeres funcionarias: $0.60*0.70=0.42$. Los demás funcionarios son hombres: $0.65-0.42$.
= $0.23$
## b)
- Mujeres no funcionarias: $0.60-0.42=0.18$. No funcionarios: $0.35$.
= $\frac{0.18}{0.35}\approx0.5143$
! Aplicar el 70 % a todo el profesorado.
# 15.10.5
El peso, en gramos, del contenido de las bolsas de patatas fritas de una cierta marca se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica 10 gramos.
a) Se ha tomado una muestra aleatoria simple de 50 de esas bolsas de patatas y la media de pesos de sus contenidos ha sido de $\overline X=100$ gramos. Calcúlese un intervalo de confianza al 90 % para $\mu$.
b) Si sabemos que $\mu=100$ gramos, calcúlese la probabilidad de que el total de los pesos de los contenidos de una muestra aleatoria simple de 25 bolsas sea menor o igual que 2625 gramos.
~ Bolsas de patatas | intervalos media-muestral
> 2625 gramos en 25 bolsas son 105 de media.
## a)
- $E=1.645*\frac{10}{\sqrt{50}}\approx2.33$.
= $(97.67;\,102.33)$ gramos
## b)
- $\overline X\sim N\left(100;\,\frac{10}5\right)=N(100;\,2)$. $P(\overline X<=105)=P(Z<=2.5)$.
= $0.9938$
! Tipificar 2625 con media 100.
`);
