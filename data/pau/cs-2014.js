PAU('cs', String.raw`
# 14.3.1
Sean las matrices $A=\M{2 1;-1 0;1 -2}$ y $B=\M{3 1;0 2;-1 0}$.
a) Calcúlese $(A^tB)^{-1}$, donde $A^t$ denota a la traspuesta de la matriz $A$.
b) Resuélvase la ecuación matricial $A*\M{x;y}=\M{0;-1;5}$.
~ Un producto con inversa y tres ecuaciones | matrices inversa sistemas
> En b), la segunda fila de $A$ solo tiene $x$: da su valor directamente.
## a)
- $A^tB=\M{2 -1 1;1 0 -2}\M{3 1;0 2;-1 0}=\M{5 0;5 1}$, de determinante 5.
= $(A^tB)^{-1}=\M{1/5 0;-1 1}$
## b)
- $2x+y=0$, $-x=-1$ y $x-2y=5$. De la segunda, $x=1$; de la primera, $y=-2$. La tercera se cumple.
= $x=1$, $y=-2$
! No comprobar la tercera ecuación: hay más ecuaciones que incógnitas.
# 14.3.2
Se consideran la función $f(x,y)=5x-2y$ y la región del plano $S$ definida por el siguiente conjunto de restricciones:
$$x-2y<=0,\quad x+y<=6,\quad x>=0,\quad y<=3$$
a) Represéntese la región $S$.
b) Calcúlense las coordenadas de los vértices de la región $S$ y obténganse los valores máximo y mínimo de la función $f$ en $S$ indicando los puntos donde se alcanzan.
~ Máximo y mínimo en un cuadrilátero | pl
> $x-2y<=0$ es la zona por encima de la recta $y=\frac x2$: basta probar con el punto $(0,1)$.
## a)
- Rectas $x=2y$, $x+y=6$ e $y=3$, a la derecha del eje $Y$.
= Un cuadrilátero con un vértice en el origen.
## b)
- $x=2y$ y $x+y=6$: $(4,2)$. $x+y=6$ e $y=3$: $(3,3)$.
- Recinto de vértices $(0,0)$, $(4,2)$, $(3,3)$ y $(0,3)$.
- $f$ vale, en ese orden, 0, 16, 9 y $-6$.
= Máximo 16, en $(4,2)$; mínimo $-6$, en $(0,3)$.
! Sombrear el lado contrario de $x-2y<=0$.
%op 4,2 5*x-2*y
# 14.3.3
Se considera la función real de variable real definida por $f(x)=\begin{cases}x+a&\text{si }x<1\\x^2-2&\text{si }1<=x<=3\\x+b&\text{si }x>3\end{cases}$
a) Determínense $a$ y $b$ para que $f$ sea continua en todo $\mathbb{R}$.
b) Calcúlese $\displaystyle\int_1^3f(x)\,dx$.
~ Dos uniones y una integral | continuidad definida
> El trozo del medio no tiene letras: sus valores en 1 y en 3 fijan $a$ y $b$.
## a)
- En 1: $1+a=1-2$. En 3: $3+b=9-2$.
= $a=-2$ y $b=4$
## b)
- $\left[\frac{x^3}3-2x\right]_1^3=(9-6)-\left(\frac13-2\right)$.
= $\frac{14}3$
! Usar en la integral los trozos con $a$ y $b$: entre 1 y 3 solo está $x^2-2$.
%f 0 | x-2 ; -30 ; 1 & x^2-2 ; 1 ; 3 & x+4 ; 3 ; 30 | | -3 6 -5 10
# 14.3.4
Sean $A$ y $B$ dos sucesos de un espacio muestral tal que: $P(A)=0.4$; $P(A\cup B)=0.5$; $P(B|A)=0.5$. Calcúlense:
a) $P(B)$.
b) $P(A|\overline B)$.
Nota: $\overline S$ denota al suceso complementario del suceso $S$.
~ De la condicionada a la intersección | condicionada sucesos
> $P(B|A)$ y $P(A)$ dan la intersección, y con ella se sabe todo lo demás.
## a)
- $P(A\cap B)=0.4*0.5=0.2$ y $P(B)=0.5-0.4+0.2$.
= $0.3$
## b)
- $\frac{P(A)-P(A\cap B)}{1-P(B)}=\frac{0.2}{0.7}$.
= $\frac27\approx0.2857$
! Restar $P(B)$ entero a $P(A)$: solo se quita la parte común.
# 14.3.5
La longitud, en milímetros (mm), de los individuos de una determinada colonia de gusanos de seda se puede aproximar por una variable aleatoria con distribución normal de media desconocida $\mu$ y desviación típica igual a 3 mm.
a) Se toma una muestra aleatoria simple de 48 gusanos de seda y se obtiene una media muestral igual a 36 mm. Determínese un intervalo de confianza para la media poblacional de la longitud de los gusanos de seda con un nivel de confianza del 95 %.
b) Determínese el tamaño muestral mínimo necesario para que el error máximo cometido en la estimación de $\mu$ por la media muestral sea menor o igual que 1 mm con un nivel de confianza del 90 %.
~ Gusanos de seda | intervalos tamano
> Cambia el nivel de confianza de un apartado a otro: 1,96 en el primero y 1,645 en el segundo.
## a)
- $E=1.96*\frac3{\sqrt{48}}\approx0.85$.
= $(35.15;\,36.85)$ mm
## b)
- $1.645*\frac3{\sqrt n}<=1$, así que $\sqrt n>=4.935$ y $n>=24.35$.
= 25 gusanos
! Redondear 24,35 a 24.
# 14.4.1
Se considera el sistema de ecuaciones dependiente del parámetro real $a$:
$$\begin{cases}x+y+az=2\\3x+4y+2z=a\\2x+3y-z=1\end{cases}$$
a) Discútase el sistema según los diferentes valores de $a$.
b) Resuélvase el sistema en el caso $a=-1$.
~ Discusión con un solo valor especial | discusion sistemas
> Con $a=3$, la segunda menos la primera es justo la tercera, también a la derecha.
## a)
- $|A|=\D{1 1 a;3 4 2;2 3 -1}=a-3$.
- Si $a=3$: segunda menos primera da $2x+3y-z=1$, que es la tercera.
= Determinado si $a\neq3$; indeterminado si $a=3$.
## b)
- Tercera menos primera: $x+2y=-1$. Segunda más el doble de la primera: $5x+6y=3$.
- $x=3$, $y=-2$ y, en la primera, $z=-1$.
= $x=3$, $y=-2$, $z=-1$
! Dar $a=3$ como incompatible sin mirar los términos independientes.
# 14.4.2
Dada la función real de variable real $f(x)=4x^3-3x^2-2x$.
a) Determínese la ecuación de la recta tangente a la gráfica de $f$ en el punto de abscisa $x=1$.
b) Calcúlese $\displaystyle\int_2^3f(x)\,dx$.
~ Tangente e integral de un polinomio | derivadas definida
> La primitiva sale con coeficientes enteros: $x^4-x^3-x^2$.
## a)
- $f(1)=-1$. $f'(x)=12x^2-6x-2$ y $f'(1)=4$.
= $y=4x-5$
## b)
- $\left[x^4-x^3-x^2\right]_2^3=45-4$.
= $41$
! Escribir la tangente con $f(1)=1$: el valor es negativo.
%f 0 | 4*x^3-3*x^2-2*x | 4*x-5 | -1.4 2.2 -8 8
# 14.4.3
Se considera la función real de variable real definida por
$$f(x)=\frac{x^2}{x-2}$$
a) Determínense sus asíntotas.
b) Determínense el dominio y los intervalos de crecimiento y decrecimiento de $f$.
~ Asíntota oblicua y crecimiento | limites monotonia
> Al dividir, $\frac{x^2}{x-2}=x+2+\frac4{x-2}$: la recta es lo que queda sin la fracción.
## a)
- En 2 el numerador vale 4 y el denominador, 0. En el infinito, $\frac4{x-2}->0$.
= Vertical $x=2$ y oblicua $y=x+2$. No hay horizontal.
## b)
- $f'(x)=\frac{2x(x-2)-x^2}{(x-2)^2}=\frac{x(x-4)}{(x-2)^2}$.
= Dominio $\mathbb{R}-\{2\}$. Crece en $(-\infty,0)$ y $(4,+\infty)$; decrece en $(0,2)$ y $(2,4)$.
! Escribir que decrece en $(0,4)$: el 2 no está en el dominio.
%f 0 | x^2/(x-2) | x+2 | -7 11 -10 18
%f 1 | x^2/(x-2) | | -7 11 -10 18
# 14.4.4
Se dispone de un dado cúbico equilibrado y dos urnas $A$ y $B$. La urna $A$ contiene 3 bolas rojas y 2 negras; la urna $B$ contiene 2 rojas y 3 negras. Lanzamos el dado: si el número obtenido es 1 o 2 extraemos una bola de la urna $A$; en caso contrario extraemos una bola de la urna $B$.
a) ¿Cuál es la probabilidad de extraer una bola roja?
b) Si la bola extraída es roja, ¿cuál es la probabilidad de que sea de la urna $A$?
~ Un dado que elige la urna | bayes condicionada
> El dado no reparte por igual: la urna $B$ sale el doble de veces que la $A$.
## a)
- $\frac13*\frac35+\frac23*\frac25=\frac3{15}+\frac4{15}$.
= $\frac7{15}\approx0.4667$
## b)
- $\frac{3/15}{7/15}$.
= $\frac37\approx0.4286$
! Dar $\frac12$ a cada urna.
# 14.4.5
El consumo mensual de leche (en litros) de los alumnos de un determinado colegio se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ y desviación típica $\sigma=3$ litros.
a) Se toma una muestra aleatoria simple y se obtiene el intervalo de confianza $(16.33;\,19.27)$ para estimar $\mu$, con un nivel de confianza del 95 %. Calcúlese la media muestral y el tamaño de la muestra elegida.
b) Se toma una muestra aleatoria simple de tamaño 64. Calcúlese el error máximo cometido en la estimación de $\mu$ mediante la media muestral con un nivel de confianza del 95 %.
~ El consumo de leche | intervalos tamano
> El centro del intervalo es la media y la mitad de su amplitud, el error.
## a)
- $\overline x=\frac{16.33+19.27}2=17.8$ y $E=1.47$.
- $1.96*\frac3{\sqrt n}=1.47$: $\sqrt n=4$.
= Media de 17,8 litros y $n=16$
## b)
- $E=1.96*\frac38$.
= 0,735 litros
! Contestar $n=4$: falta elevar al cuadrado.
# 14.5.1
Considérese la matriz $A=\M{0 1 1;1 0 1;1 1 0}$
a) Calcúlese $A^{-1}$.
b) Determínese la matriz $X$ tal que $AX=A^{-1}$
~ El cuadrado de una inversa | inversa ecmatriciales
> Al despejar, $X=A^{-1}A^{-1}$: lo calculado en a) se usa dos veces.
## a)
- $|A|=2$. Los adjuntos valen $-1$ en la diagonal y 1 fuera.
= $A^{-1}=\frac12\M{-1 1 1;1 -1 1;1 1 -1}$
## b)
- $X=(A^{-1})^2=\frac14\M{-1 1 1;1 -1 1;1 1 -1}^2$.
= $X=\frac14\M{3 -1 -1;-1 3 -1;-1 -1 3}$
! Elevar al cuadrado y dejar el $\frac12$ de fuera sin elevar.
# 14.5.2
Sea $S$ la región del plano definida por:
$$x-2y<=0;\quad x-y<=1;\quad x+y<=5;\quad x>=0;\quad y>=0$$
a) Represéntese la región $S$ y calcúlense las coordenadas de sus vértices.
b) Obténganse los valores máximo y mínimo de la función $f(x,y)=x-y$ en la región $S$ indicando los puntos de $S$ en los cuales se alcanzan dichos valores máximo y mínimo.
~ Un máximo en todo un lado | pl
> $x-y<=1$ es una de las restricciones: el máximo de $f$ no puede pasar de 1, y se alcanza en todo ese lado.
## a)
- $x=2y$ y $x-y=1$: $(2,1)$. $x-y=1$ y $x+y=5$: $(3,2)$. Sobre el eje $Y$: $(0,0)$ y $(0,5)$.
= Recinto de vértices $(0,0)$, $(2,1)$, $(3,2)$ y $(0,5)$.
## b)
- $f$ vale, en ese orden, 0, 1, 1 y $-5$.
= Máximo 1, en todos los puntos del segmento entre $(2,1)$ y $(3,2)$; mínimo $-5$, en $(0,5)$.
! Dar solo uno de los dos vértices en los que se alcanza el máximo.
% revisado: la hoja trae desigualdades estrictas; con ellas no habría máximo ni mínimo
# 14.5.3
Se considera la función real de variable real definida por:
$$f(x)=\frac{x^3}{x^2+1}$$
a) Hállense sus asíntotas horizontales y oblicuas, si es que existen.
b) Determínense sus intervalos de crecimiento y decrecimiento.
~ Una racional que siempre crece | limites monotonia
> El numerador tiene un grado más que el denominador: hay oblicua y, por eso, no hay horizontal.
## a)
- $\frac{x^3}{x^2+1}=x-\frac x{x^2+1}$, y la fracción tiende a 0.
= Oblicua $y=x$; no hay horizontales.
## b)
- $f'(x)=\frac{3x^2(x^2+1)-2x^4}{(x^2+1)^2}=\frac{x^2(x^2+3)}{(x^2+1)^2}>=0$, y solo se anula en 0.
= Crece en todo $\mathbb{R}$; no decrece en ningún intervalo.
! Dar un extremo en $x=0$: la derivada se anula, pero no cambia de signo.
%f 0 | x^3/(x^2+1) | x | -5 5 -5 5
%f 1 | x^3/(x^2+1) | | -5 5 -5 5
# 14.5.4
Todos los trabajadores de una determinada empresa tienen como mínimo conocimientos de inglés o de alemán. El 75 % de los empleados tienen conocimientos de inglés y el 46 % conocimientos de alemán. Calcúlese la probabilidad de que un empleado elegido al azar:
a) Tenga conocimientos de inglés y de alemán.
b) Tenga conocimientos de inglés si sabemos que tiene conocimientos de alemán.
~ Inglés o alemán | sucesos condicionada
> Como todos saben alguno, los porcentajes suman más de 100 justo por quienes saben los dos.
## a)
- $0.75+0.46-1$.
= $0.21$
## b)
- $\frac{0.21}{0.46}$.
= $\approx0.4565$
! Multiplicar $0.75*0.46$: no se dice que sean independientes.
# 14.5.5
La cantidad de azúcar, en gramos, del contenido de las botellas de un litro de una conocida bebida refrescante se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ y desviación típica igual a 2 gramos.
a) Se ha realizado un análisis de control de los contenidos de una muestra aleatoria simple de 100 de esas botellas y se ha obtenido una cantidad media de azúcar igual a 70 gramos. Obténgase un intervalo de confianza al 95 % para $\mu$.
b) ¿Cuál debe ser el tamaño mínimo de la muestra para que el correspondiente intervalo de confianza para $\mu$, al 90 %, tenga de amplitud a lo sumo 2 gramos?
~ El azúcar de un refresco | intervalos tamano
> Amplitud 2 significa error 1.
## a)
- $E=1.96*\frac2{10}=0.392$.
= $(69.608;\,70.392)$ gramos
## b)
- $1.645*\frac2{\sqrt n}<=1$, así que $\sqrt n>=3.29$ y $n>=10.82$.
= 11 botellas
! Igualar el error a 2.
# 14.6.1
Se considera el sistema de ecuaciones dependiente del parámetro real $a$:
$$\begin{cases}ax+2y+z=2\\2x+4y=1\\x+2y+3z=5\end{cases}$$
a) Discútase para los diferentes valores de $a\in\mathbb{R}$.
b) Resuélvase para $a=2$.
~ Una z que sale sola | discusion sistemas
> La segunda dice $x+2y=\frac12$: llevada a la tercera da $z=\frac32$ sea cual sea $a$.
## a)
- $|A|=\D{a 2 1;2 4 0;1 2 3}=12a-12$.
- Si $a=1$: la primera dice $\frac12+z=2$, es decir, $z=\frac32$, lo mismo que la tercera.
= Determinado si $a\neq1$; indeterminado si $a=1$.
## b)
- $z=\frac32$. Quedan $2x+2y=\frac12$ y $x+2y=\frac12$: restando, $x=0$.
= $x=0$, $y=\frac14$, $z=\frac32$
! Olvidar el 0 de la $z$ en la segunda ecuación.
# 14.6.2
Se considera la función real de variable real
$$f(x)=\begin{cases}x^2+2&\text{si }x>0\\\dfrac{mx-6}{x-3}&\text{si }x<=0\end{cases}$$
a) Determínese para qué valores del parámetro $m$ la función $f$ es continua en $x=0$.
b) Calcúlese la recta tangente a la gráfica de $f$ en $x=5$.
~ Continua sea cual sea m | continuidad derivadas
> En $x=0$, el término $mx$ vale 0: el parámetro desaparece.
## a)
- $f(0)=\frac{-6}{-3}=2$ y $\lim_{x->0^+}(x^2+2)=2$.
= Es continua para cualquier valor de $m$.
## b)
- $f(5)=27$ y $f'(5)=2*5=10$: $y-27=10(x-5)$.
= $y=10x-23$
! Buscar un valor de $m$ a toda costa.
%f 1 | x^2+2 ; 0 ; 30 | 10*x-23 | 0 8 -5 55
# 14.6.3
Para la función real de variable real $f(x)=\dfrac{(5x+7)^{10}}2$
a) Calcúlese su función derivada.
b) Calcúlese $\displaystyle\int f(x)\,dx$.
~ Una potencia de una recta | derivadas integrales
> El 5 de dentro multiplica al derivar y divide al integrar.
## a)
- $\frac{10(5x+7)^9*5}2$.
= $f'(x)=25(5x+7)^9$
## b)
- $\frac12*\frac{(5x+7)^{11}}{11*5}$.
= $\frac{(5x+7)^{11}}{110}+C$
! Multiplicar por 5 también al integrar.
# 14.6.4
En un estudio de arquitectura de Madrid trabajan personas de diferentes nacionalidades. El 80 % de las personas que trabajan en el estudio son españolas. El 40 % de los empleados del estudio son mujeres, de las cuales un 90 % son españolas. Calcúlese la probabilidad de que tomando a un empleado del estudio de arquitectura al azar:
a) Sea mujer y extranjera.
b) Sea español sabiendo que no es mujer.
~ Un estudio de arquitectura | condicionada sucesos
> De cada 100: 36 españolas, 4 extranjeras, 44 españoles y 16 extranjeros.
## a)
- $0.40*0.10$.
= $0.04$
## b)
- Hombres españoles: $0.80-0.40*0.90=0.44$. Hombres: $0.60$.
= $\frac{0.44}{0.60}\approx0.7333$
! Usar 0,80 como probabilidad entre los hombres: es la de todo el estudio.
# 14.6.5
El peso, en gramos, del contenido de las cajas de una conocida marca de cereales se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica 10 gramos.
a) Se ha tomado una muestra aleatoria simple de 20 de esas cajas de cereales para realizar un estudio y la media de los pesos de sus contenidos ha sido $\overline x=500$. Calcúlese un intervalo de confianza del 95 % para $\mu$.
b) Si sabemos que $\mu=500$, calcúlese la probabilidad de que la media muestral de los pesos de una muestra aleatoria simple de 20 cajas sea inferior a 495 gramos.
~ Cajas de cereales | intervalos media-muestral
> 5 gramos parecen poco, pero la media de 20 cajas solo se desvía unos 2,24 gramos.
## a)
- $\frac{10}{\sqrt{20}}\approx2.236$ y $E=1.96*2.236\approx4.38$.
= $(495.62;\,504.38)$ gramos
## b)
- $P\left(Z<\frac{495-500}{2.236}\right)=P(Z<-2.24)=1-0.9875$.
= $0.0125$
! Dar 0,9875: la probabilidad de quedar por debajo de 495 tiene que ser pequeña.
# 14.1.1
Dadas las matrices $A=\M{3 0;a -1}$, $B=\M{-2 b;0 1}$ y $C=\M{-5 4;1 -2}$
a) Hállense los valores de $a$ y $b$ para los que se cumple $A+B+AB=C$.
b) Para el caso en el que $a=1$ y $b=2$, determínese la matriz $X$ que verifica $BX-A=I$; donde $I$ es la matriz identidad.
~ Igualar matrices elemento a elemento | matrices ecmatriciales
> Una igualdad entre matrices $2\times2$ son cuatro ecuaciones: dos dan $a$ y $b$, y las otras dos sirven para comprobar.
## a)
- $A+B+AB=\M{1 b;a 0}+\M{-6 3b;-2a ab-1}=\M{-5 4b;-a ab-1}$.
- $4b=4$, $-a=1$ y $ab-1=-2$, que se cumple.
= $a=-1$, $b=1$
## b)
- $X=B^{-1}(A+I)=\M{-1/2 1;0 1}\M{4 0;1 0}$.
= $X=\M{-1 0;1 0}$
! Usar en b) los valores de a).
# 14.1.2
Un astillero recibe un encargo para reparar barcos de la flota de un armador, compuesta por pesqueros de 500 toneladas y yates de 100 toneladas. Cada pesquero se tarda en reparar 100 horas y cada yate 50 horas. El astillero dispone de 1600 horas para hacer las reparaciones. Por política de empresa, el astillero no acepta encargos de más de 12 pesqueros ni más de 16 yates. Las reparaciones se pagan a 100 euros la tonelada, independientemente del tipo de barco. ¿Cuántos barcos de cada clase debe reparar el astillero para maximizar el ingreso con este encargo? ¿Cuál es dicho ingreso máximo?
~ El astillero | pl
> Se cobra por tonelada: un pesquero deja 50000 € y un yate, 10000 €.
- $x$, $y$: pesqueros y yates. $100x+50y<=1600$, es decir, $2x+y<=32$; $0<=x<=12$; $0<=y<=16$. Ingreso: $I=50000x+10000y$.
- Recinto de vértices $(0,0)$, $(12,0)$, $(12,8)$, $(8,16)$ y $(0,16)$.
- $I$ vale, en ese orden, 0, 600000, 680000, 560000 y 160000.
= 12 pesqueros y 8 yates, con un ingreso de 680000 €.
! Maximizar $100x+100y$, sin contar las toneladas de cada barco.
%op 12,8 5*x+y
# 14.1.3
Se considera la función real de variable real
$$f(x)=\begin{cases}\dfrac{-4}{x+2}-1&\text{si }x<=0\\\dfrac1{x+1}&\text{si }x>0\end{cases}$$
a) Determínense las asíntotas de la función y los puntos de corte con los ejes.
b) Calcúlese $\displaystyle\int_{-1}^1f(x)\,dx$
~ Una asíntota distinta a cada lado | limites definida
> $x=-1$ anula el segundo denominador, pero ese trozo empieza en 0: ahí no hay asíntota.
## a)
- $x=-2$ sí está en el primer trozo. Hacia $-\infty$ queda $-1$ y hacia $+\infty$, 0.
- $\frac{-4}{x+2}=1$ en $x=-6$, y $f(0)=-3$. Para $x>0$ no se anula.
= Vertical $x=-2$; horizontales $y=-1$ hacia $-\infty$ e $y=0$ hacia $+\infty$. Cortes: $(-6,0)$ y $(0,-3)$.
## b)
- $\int_{-1}^0\left(\frac{-4}{x+2}-1\right)dx=\left[-4\ln(x+2)-x\right]_{-1}^0=-4\ln2-1$.
- $\int_0^1\frac{dx}{x+1}=\ln2$.
= $-3\ln2-1\approx-3.0794$
! Integrar un solo trozo de $-1$ a 1.
%f 0 | -4/(x+2)-1 ; -60 ; 0 & 1/(x+1) ; 0 ; 60 | | -11 7 -9 8
# 14.1.4
Sean $A$ y $B$ dos sucesos de un experimento aleatorio, tal que la probabilidad de que no ocurra $B$ es 0,6. Si el suceso $B$ ocurre, entonces la probabilidad de que el suceso $A$ ocurra es de 0,4 y si el suceso $A$ ocurre, la probabilidad de que el suceso $B$ ocurra es 0,25. Calcúlense:
a) $P(B)$
b) $P(A\cap B)$
c) $P(A)$
d) $P(A\cup B)$
~ La misma intersección, de dos maneras | condicionada sucesos
> $P(A\cap B)=P(B)*P(A|B)=P(A)*P(B|A)$: la primera igualdad la calcula y la segunda da $P(A)$.
## a)
- $1-0.6$.
= $0.4$
## b)
- $P(B)*P(A|B)=0.4*0.4$.
= $0.16$
## c)
- $0.16=P(A)*0.25$.
= $0.64$
## d)
- $0.64+0.4-0.16$.
= $0.88$
! Leer «si $B$ ocurre, la probabilidad de $A$ es 0,4» como $P(A\cap B)=0.4$.
# 14.1.5
El contenido en alquitrán de una determinada marca de cigarrillos se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica 4 mg.
a) Se toma una muestra aleatoria de tamaño 20 y se obtiene que su media muestral es de 22 mg. Determínese un intervalo de confianza al 90 % para el contenido medio de alquitrán en un cigarrillo de la citada marca.
b) Determínese el tamaño mínimo de la muestra para que el error máximo cometido en la estimación de la media sea menor que 0,5 mg, con un nivel de confianza del 90 %.
~ El alquitrán de un cigarrillo | intervalos tamano
> El mismo nivel en los dos apartados: 1,645 sirve para ambos.
## a)
- $E=1.645*\frac4{\sqrt{20}}\approx1.47$.
= $(20.53;\,23.47)$ mg
## b)
- $1.645*\frac4{\sqrt n}<0.5$, así que $\sqrt n>13.16$ y $n>173.19$.
= 174 cigarrillos
! Redondear 173,19 a 173.
# 14.2.1
Se considera el sistema lineal de ecuaciones dependiente del parámetro real $a$:
$$\begin{cases}x+3y+z=1\\2x+6y+z=0\\-x+ay+4z=1\end{cases}$$
a) Discútase en función de los valores del parámetro $a\in\mathbb{R}$.
b) Resuélvase para $a=0$.
~ La z sale de las dos primeras | discusion sistemas
> El doble de la primera menos la segunda da $z=2$, y con ella $x+3y=-1$.
## a)
- $|A|=\D{1 3 1;2 6 1;-1 a 4}=a+3$.
- Si $a=-3$: la tercera dice $-(x+3y)+4z=1$, pero con lo anterior vale $1+8=9$.
= Determinado si $a\neq-3$; incompatible si $a=-3$.
## b)
- $z=2$. La tercera es $-x+8=1$: $x=7$. De $x+3y=-1$, $y=-\frac83$.
= $x=7$, $y=-\frac83$, $z=2$
! Restar las dos primeras y pensar que queda una $y$: también desaparece.
# 14.2.2
La figura representa la gráfica de una función $f:[-6;\,5]->\mathbb{R}$. Contéstese razonadamente a las preguntas planteadas.
[curva -6.5 5.5 -2.5 2.5 | -6,-2,1.5 -2,1,0 / -2,1,0 1,-1.25,-1.5 / 1,-1.25,0 5,2,1.625 | Gráfica entre x = -6 y x = 5. Sube desde el punto (-6, -2) hasta (-2, 1), baja pasando por el origen hasta un pico en x = 1, a la altura -1,25, y vuelve a subir hasta (5, 2), cortando al eje cerca de 3,5]
a) ¿Para qué valores de $x$ es $f'(x)>0$?
b) ¿En qué puntos del intervalo $[-6,5]$ $f$ alcanza sus extremos relativos?
c) ¿Cuál es el signo de $\displaystyle\int_2^4f(x)\,dx$?
d) ¿En qué valores de $(-6;\,5)$ $f$ no es derivable?
~ Leer una gráfica | monotonia definida derivabilidad
> Derivada positiva es que la gráfica sube; integral negativa, que pesa más lo que hay bajo el eje.
## a)
- La gráfica sube de $-6$ a $-2$ y de 1 a 5.
= $(-6,-2)\cup(1,5)$
## b)
- En $-2$ pasa de subir a bajar; en 1, de bajar a subir.
= Máximo relativo en $x=-2$ y mínimo relativo en $x=1$.
## c)
- Entre 2 y 3,5, más o menos, está bajo el eje, con valores de hasta $-1$; entre 3,5 y 4 está por encima, en un tramo más corto y con menos altura.
= Negativo.
## d)
- En $x=1$ hay un pico: llega bajando con pendiente y sale casi horizontal. En el resto es suave.
= $x=1$
! Decir que en $x=-2$ no es derivable: ahí la gráfica es suave, con tangente horizontal.
# 14.2.3
Sea
$$f(x)=\begin{cases}2x^2-ax+1&\text{si }x<=1\\-x^2+3x-b&\text{si }x>1\end{cases}$$
a) Determínense los valores de $a$ y $b$ que hacen que $f$ sea continua en $x=1$ y que $f\left(\frac32\right)=\frac14$.
b) Para el caso en el que $a=1$ y $b=4$, hállese la ecuación de la recta tangente a la gráfica de $f$ en $x=3$.
~ Un valor conocido y una unión | continuidad derivadas
> $\frac32$ está en el segundo trozo, que solo tiene $b$: se empieza por ahí.
## a)
- $-\frac94+\frac92-b=\frac14$: $b=2$.
- En 1: $3-a=2-b=0$.
= $a=3$, $b=2$
## b)
- $f(3)=-9+9-4=-4$ y $f'(3)=-6+3=-3$: $y+4=-3(x-3)$.
= $y=-3x+5$
! Meter $\frac32$ en el primer trozo.
%f 0 | 2*x^2-3*x+1 ; -9 ; 1 & -x^2+3*x-2 ; 1 ; 9 | | -1.4 4 -4 6
%f 1 | 2*x^2-x+1 ; -9 ; 1 & -x^2+3*x-4 ; 1 ; 9 | 5-3*x | -1.4 5 -10 7
# 14.2.4
En una determinada población, el 30 % de las personas que deciden iniciar una dieta de adelgazamiento utilizan algún tipo de supervisión médica mientras que el 40 % de todas las personas que inician una dieta de adelgazamiento continúan con ella al menos un mes. En esa población, el 80 % de las personas que inician la dieta sin supervisión abandona antes del primer mes.
a) Se escoge al azar a un individuo de esa población del que sabemos que ha iniciado una dieta. ¿Cuál es la probabilidad de que abandonara antes del primer mes y no hubiera tenido supervisión médica?
b) ¿Qué porcentaje de las personas que inician una dieta con supervisión médica abandona antes del primer mes?
~ Dietas y supervisión | condicionada sucesos
> De cada 100 abandonan 60: si 56 iban sin supervisión, solo 4 la tenían.
## a)
- $0.70*0.80$.
= $0.56$
## b)
- Abandonan: $1-0.40=0.60$. Con supervisión: $0.60-0.56=0.04$, de un total de $0.30$.
= $\frac{0.04}{0.30}\approx0.1333$: un 13,33 %
! Contestar un 4 %: es la parte sobre el total, no sobre quienes tienen supervisión.
# 14.2.5
El número de kilómetros recorridos en un día determinado por un conductor de una empresa de transportes se puede aproximar por una variable aleatoria $X$ con una distribución normal de media $\mu$.
a) Se obtuvo una muestra aleatoria simple, con los siguientes resultados:
$$40\quad28\quad41\quad102\quad95\quad33\quad108\quad20\quad64$$
Determínese un intervalo de confianza al 95 % para $\mu$ si la variable aleatoria $X$ tiene una desviación típica igual a 30 km.
b) ¿Cuál sería el error de estimación de $\mu$ usando un intervalo de confianza con un nivel del 90 %, construido a partir de una muestra de tamaño 4, si la desviación típica de la variable aleatoria $X$ fuera de 50 km?
~ Kilómetros al día | intervalos
> Hay nueve datos: $\sqrt9=3$ deja la cuenta muy limpia.
## a)
- $\overline x=\frac{531}9=59$ y $E=1.96*\frac{30}3=19.6$.
= $(39.4;\,78.6)$ km
## b)
- $E=1.645*\frac{50}2$.
= 41,125 km
! Contar mal los datos: son nueve, no diez.
# 14.7.1
Considérese el siguiente sistema de ecuaciones dependiente del parámetro real $\lambda$:
$$\begin{cases}2x-\lambda y+z=-\lambda\\4x-2\lambda y+2z=\lambda-3\end{cases}$$
a) Determínense los valores del parámetro real $\lambda$ que hacen que el sistema sea incompatible.
b) Resuélvase el sistema para $\lambda=1$.
~ Dos ecuaciones con el mismo lado izquierdo | discusion sistemas
> El lado izquierdo de la segunda es siempre el doble del de la primera: falta ver si el derecho también.
## a)
- El doble del derecho de la primera es $-2\lambda$. Coincide con $\lambda-3$ solo si $\lambda=1$.
= Incompatible para todo $\lambda\neq1$.
## b)
- Queda una sola ecuación: $2x-y+z=-1$. Se dejan libres $x$ y $z$.
= $x=s$, $y=1+2s+t$, $z=t$
! Dar una solución con un solo parámetro: con una ecuación y tres incógnitas hacen falta dos.
# 14.7.2
Se considera la función real de variable real definida por:
$$f(x)=\frac{(x-3)^2}{x(x-2)}$$
a) Determínense las asíntotas de $f$.
b) Estúdiese si la función $f$ es creciente o decreciente en un entorno de $x=4$.
~ Crecer cerca de un punto | limites monotonia
> Para b) basta el signo de $f'(4)$: no hace falta estudiar toda la función.
## a)
- El denominador se anula en 0 y en 2, y el numerador ahí no. Grados iguales: el límite en el infinito es 1.
= Verticales $x=0$ y $x=2$; horizontal $y=1$.
## b)
- $f'(x)=\frac{(x-3)(4x-6)}{x^2(x-2)^2}$ y $f'(4)=\frac{10}{64}>0$.
= Creciente en un entorno de $x=4$.
! Comparar $f(4)$ con otro valor lejano en lugar de mirar la derivada.
%f 0 | (x-3)^2/(x*(x-2)) | | -7 10 -12 12
%f 1 | (x-3)^2/(x*(x-2)) | | 2.1 9 -.4 1.4
# 14.7.3
Se considera la función real de variable real definida por $f(x)=2e^{x+1}$.
a) Esbócese la gráfica de la función $f$.
b) Calcúlese el área del recinto plano acotado limitado por la gráfica de la función, el eje de abscisas y las rectas $x=0$ y $x=1$.
~ Una exponencial y su área | representacion areas
> Es la gráfica de $e^x$ movida una unidad a la izquierda y con el doble de altura.
## a)
- Siempre es positiva y crece. $f(-1)=2$ y $f(0)=2e\approx5.44$. Hacia $-\infty$ tiende a 0.
= Curva creciente por encima del eje $X$, con asíntota horizontal $y=0$ hacia $-\infty$.
## b)
- $\int_0^12e^{x+1}dx=\left[2e^{x+1}\right]_0^1$.
= $2e^2-2e\approx9.34$ u²
! Escribir la primitiva como $\frac{2e^{x+2}}{x+2}$, igual que si fuera una potencia.
%f 0 | 2*exp(x+1) | | -5 1.6 -2 17
%f 1 | 2*exp(x+1) | | -1.4 1.7 -2 17
%area 1 0 1 2*exp(2)-2*exp(1)
# 14.7.4
En la representación de Navidad de los alumnos de 3.º de primaria de un colegio hay tres tipos de papeles: 7 son de animales, 3 de personas y 12 de árboles. Los papeles se asignan al azar, los alumnos escogen por orden alfabético sobres cerrados en los que está escrito el papel que les ha correspondido.
a) Calcúlese la probabilidad de que a los dos primeros alumnos les toque el mismo tipo de papel.
b) Calcúlese la probabilidad de que el primer papel de persona le toque al tercer alumno de la lista.
~ Papeles de una función | sucesos condicionada
> Los sobres no se devuelven: de 22 se pasa a 21 y a 20.
## a)
- $\frac{7*6+3*2+12*11}{22*21}=\frac{180}{462}$.
= $\frac{30}{77}\approx0.3896$
## b)
- Los dos primeros, otro papel (hay 19), y el tercero, persona: $\frac{19}{22}*\frac{18}{21}*\frac3{20}$.
= $\frac{171}{1540}\approx0.1110$
! Contestar $\frac3{22}$: eso es que al tercero le toque persona, aunque antes haya salido otra.
# 14.7.5
La estatura en centímetros (cm) de los varones mayores de edad de una determinada población se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ y desviación típica $\sigma=16$ cm.
a) Se tomó una muestra aleatoria simple de 625 individuos obteniéndose una media muestral $\overline x=169$ cm. Hállese un intervalo de confianza al 98 % para $\mu$.
b) ¿Cuál es el mínimo tamaño muestral necesario para que el error máximo cometido en la estimación de $\mu$ por la media muestral sea menor que 4 cm, con un nivel de confianza del 90 %?
~ La estatura de una población | intervalos tamano
> Con 625 personas el intervalo sale muy estrecho, aunque la confianza sea del 98 %.
## a)
- $E=2.33*\frac{16}{25}\approx1.49$.
= $(167.51;\,170.49)$ cm
## b)
- $1.645*\frac{16}{\sqrt n}<4$, así que $\sqrt n>6.58$ y $n>43.30$.
= 44 personas
! Dividir entre 625 y no entre su raíz.
# 14.8.1
Considérese la matriz
$$A=\M{1 0;0 0;0 1}$$
a) Calcúlese $(A*A^T)^{200}$.
b) Calcúlese $(A*A^T-3I)^{-1}$.
Nota: $A^T$ denota a la traspuesta de la matriz $A$. $I$ es la matriz identidad de orden 3.
~ Potencia e inversa de una matriz diagonal | potencias inversa
> En una matriz diagonal todo se hace número a número: potencias, restas e inversa.
## a)
- $AA^T=\M{1 0 0;0 0 0;0 0 1}$, y $1^{200}=1$, $0^{200}=0$.
= $\M{1 0 0;0 0 0;0 0 1}$
## b)
- $AA^T-3I=\M{-2 0 0;0 -3 0;0 0 -2}$: se invierte cada número de la diagonal.
= $\M{-1/2 0 0;0 -1/3 0;0 0 -1/2}$
! Calcular $A^TA$, que es de orden 2.
# 14.8.2
Sea $S$ la región del plano definida por
$$y>=2x-4;\quad y<=x-1;\quad 2y>=x;\quad x>=0;\quad y>=0$$
a) Represéntese la región $S$ y calcúlense las coordenadas de sus vértices.
b) Obténganse los valores máximo y mínimo de la función $f(x,y)=x-3y$ en $S$ indicando los puntos de $S$ en los cuales se alcanzan dichos valores máximo y mínimo.
~ Un triángulo pequeño | pl
> $x>=0$ e $y>=0$ no recortan nada: las otras tres rectas ya forman un triángulo en el primer cuadrante.
## a)
- $2x-4=x-1$: $(3,2)$. $2x-4=\frac x2$: $\left(\frac83,\frac43\right)$. $x-1=\frac x2$: $(2,1)$.
= Triángulo de vértices $(3,2)$, $\left(\frac83,\frac43\right)$ y $(2,1)$.
## b)
- $f$ vale, en ese orden, $-3$, $-\frac43$ y $-1$.
= Máximo $-1$, en $(2,1)$; mínimo $-3$, en $(3,2)$.
! Añadir el origen como vértice: no cumple $y<=x-1$.
%op 2,1 x-3*y
# 14.8.3
Función real de variable real definida por
$$f(x)=\frac{\lambda x}{4+x^2}$$
a) Calcúlese el valor del parámetro real $\lambda$ para que la recta tangente a la gráfica de $f$ en $x=-1$ sea paralela a la recta $y=2x-3$.
b) Calcúlese $\displaystyle\int_0^2f(x)\,dx$ para $\lambda=1$.
~ Tangente paralela y logaritmo | derivadas definida
> Paralela es la misma pendiente: $f'(-1)=2$. El $-3$ de la recta no se usa.
## a)
- $f'(x)=\frac{\lambda(4+x^2)-2\lambda x^2}{(4+x^2)^2}=\frac{\lambda(4-x^2)}{(4+x^2)^2}$ y $f'(-1)=\frac{3\lambda}{25}=2$.
= $\lambda=\frac{50}3$
## b)
- $\frac12\int_0^2\frac{2x}{4+x^2}\,dx=\left[\frac12\ln(4+x^2)\right]_0^2=\frac12(\ln8-\ln4)$.
= $\frac{\ln2}2\approx0.3466$
! Pedir que la tangente sea la propia recta $y=2x-3$.
%f 1 | x/(4+x^2) | | -5 5 -.35 .35
%area 1 0 2 ln(2)/2
# 14.8.4
Al 80 % de los trabajadores en educación ($E$) que se jubilan sus compañeros les hacen una fiesta de despedida ($FD$), también al 60 % de los trabajadores de justicia ($J$) y al 30 % de los de sanidad ($S$). En el último año se jubilaron el mismo número de trabajadores en educación que en sanidad, y el doble en educación que en justicia.
a) Calcúlese la probabilidad de que a un trabajador de estos sectores, que se jubiló, le hicieran una fiesta.
b) Sabemos que a un trabajador jubilado elegido al azar de entre estos sectores, no le hicieron fiesta. Calcúlese la probabilidad de que fuera de sanidad.
~ Fiestas de jubilación | bayes condicionada
> Las proporciones son 2, 1 y 2: educación $\frac25$, justicia $\frac15$ y sanidad $\frac25$.
## a)
- $0.4*0.8+0.2*0.6+0.4*0.3=0.32+0.12+0.12$.
= $0.56$
## b)
- Sin fiesta: $0.44$. De sanidad y sin fiesta: $0.4*0.7=0.28$.
= $\frac{0.28}{0.44}\approx0.6364$
! Repartir un tercio a cada sector.
# 14.8.5
El mínimo tamaño muestral necesario para estimar la media de una determinada característica de una población que puede aproximarse por una variable aleatoria con distribución normal de desviación típica $\sigma$, con un error máximo de 3,290 y un nivel de confianza del 90 %, supera en 7500 unidades al que se necesitaría si el nivel de confianza fuera del 95 % y el error máximo fuera de 7,840.
Exprésense los tamaños muestrales en función de la desviación típica $\sigma$ y calcúlense la desviación típica de la población y los tamaños muestrales respectivos.
Nota: Utilícese $z_{0,05}=1.645$.
~ Dos tamaños que se restan | tamano
> Los números están elegidos: 3,29 es el doble de 1,645, y 7,84, cuatro veces 1,96.
- $n_1=\left(\frac{1.645\sigma}{3.29}\right)^2=\frac{\sigma^2}4$ y $n_2=\left(\frac{1.96\sigma}{7.84}\right)^2=\frac{\sigma^2}{16}$.
- $\frac{\sigma^2}4-\frac{\sigma^2}{16}=\frac{3\sigma^2}{16}=7500$: $\sigma^2=40000$.
= $\sigma=200$, $n_1=10000$ y $n_2=2500$
! Restar los tamaños sin elevar al cuadrado.
# 14.9.1
Dadas las matrices $A=\M{\frac12 \frac{\sqrt3}2;-\frac{\sqrt3}2 \frac12}$ y $B=\M{2 2;-1 -1}$
a) Calcúlese $B^{31}$.
b) Calcúlese el determinante de la matriz $A^{-1}*B$.
~ Una matriz igual a su cuadrado | potencias determinantes
> Las dos filas de $B$ son proporcionales: su determinante es 0, y el del producto también.
## a)
- $B^2=\M{4-2 4-2;-2+1 -2+1}=B$: multiplicar otra vez por $B$ no cambia nada.
= $B^{31}=B=\M{2 2;-1 -1}$
## b)
- $|A|=\frac14+\frac34=1$ y $|B|=-2+2=0$. $|A^{-1}B|=\frac{|B|}{|A|}$.
= $0$
! Calcular la inversa de $A$: no hace falta.
# 14.9.2
Una industria química elabora plásticos de dos calidades diferentes. Para ello tiene 2 máquinas, $A$ y $B$. Es necesario que fabrique un mínimo de 20 toneladas de plástico superior y 13 de plástico medio. Cada hora que trabaja la máquina $A$, fabrica 7 toneladas de plástico superior y 2 de plástico medio, mientras que la máquina $B$ produce 2 y 3 toneladas, respectivamente. Además, la máquina $A$ no puede trabajar más de 9 horas, ni más de 10 horas la máquina $B$. El coste de funcionamiento de las máquinas es de 800 euros/hora para $A$ y de 600 euros/hora para $B$. Calcúlese cuántas horas debe funcionar cada máquina para que el coste total de funcionamiento sea mínimo y cuál es ese coste mínimo.
~ Dos máquinas al menor coste | pl
> Las incógnitas son las horas, no las toneladas.
- $x$, $y$: horas de $A$ y de $B$. $7x+2y>=20$, $2x+3y>=13$, $0<=x<=9$, $0<=y<=10$. Coste: $C=800x+600y$.
- Recinto de vértices $(2,3)$, $\left(\frac{13}2,0\right)$, $(9,0)$, $(9,10)$ y $(0,10)$.
- $C$ vale, en ese orden, 3400, 5200, 7200, 13200 y 6000.
= 2 horas la máquina $A$ y 3 horas la $B$, con un coste de 3400 €.
! Mezclar las filas: las 7 y las 2 toneladas de plástico superior van en la misma desigualdad.
%op 2,3 -4*x-3*y
# 14.9.3
Se considera la función real de variable real:
$$f(x)=\begin{cases}\dfrac{3x^2-2x-1}{x-1}&\text{si }x<1\\(x-1)^3+a&\text{si }x>=1\end{cases}$$
a) Determínese el valor de la constante $a$ para que sea una función continua en todo su dominio.
b) Para $a=0$, calcúlese el valor de la integral $\displaystyle\int_1^5f(x)\,dx$.
~ Una fracción que en realidad es una recta | continuidad definida
> $3x^2-2x-1$ se anula en 1: tiene el factor $x-1$, y al simplificar queda $3x+1$.
## a)
- $\frac{(x-1)(3x+1)}{x-1}=3x+1->4$, y $f(1)=a$.
= $a=4$
## b)
- $\int_1^5(x-1)^3dx=\left[\frac{(x-1)^4}4\right]_1^5=\frac{256}4$.
= $64$
! Usar $a=4$ en b).
%f 0 | 3*x+1 ; -30 ; 1 & (x-1)^3+4 ; 1 ; 30 | | -2.4 3.4 -6 16
# 14.9.4
Sean $A$ y $B$ dos sucesos de un experimento aleatorio, tal que $P(A)=P(A|B)=0.25$ y $P(B|A)=0.5$.
a) Estúdiese si los sucesos son independientes.
b) Calcúlese $P(A\cup B)$
~ Que ocurra B no cambia A | sucesos condicionada
> $P(A)=P(A|B)$ es la definición de independencia: el enunciado ya da la respuesta de a).
## a)
- Saber que ha ocurrido $B$ no cambia la probabilidad de $A$.
= Sí, son independientes.
## b)
- Por ser independientes, $P(B)=P(B|A)=0.5$ y $P(A\cap B)=0.125$.
- $0.25+0.5-0.125$.
= $0.625$
! Confundir independientes con incompatibles y sumar sin restar.
# 14.9.5
La capacidad vital forzada es una medida para calcular el volumen de los pulmones de las personas adultas que se puede aproximar por una variable aleatoria $X$ con una distribución normal de media desconocida $\mu$ y desviación típica 1 litro.
a) Se tomó una muestra aleatoria simple de 144 personas adultas que dieron una media de capacidad vital forzada de 4 litros. Determínese un intervalo de confianza al 95 % para $\mu$.
b) ¿Cuál es el error máximo cometido en la estimación de $\mu$ por la media muestral obtenido a partir de una muestra de tamaño 81, con un nivel de confianza del 99 %?
~ La capacidad de los pulmones | intervalos
> Con desviación 1, el error es la $z$ entre la raíz del tamaño.
## a)
- $E=1.96*\frac1{12}\approx0.1633$.
= $(3.8367;\,4.1633)$ litros
## b)
- $E=2.575*\frac19$.
= $\approx0.2861$ litros
! Usar 1,96 con el 99 %.
# 14.10.1
Considérese el siguiente sistema de ecuaciones dependiente del parámetro $a$:
$$\begin{cases}x+y=8\\2x-ay=4\end{cases}$$
a) Discútase en función de los valores del parámetro $a\in\mathbb{R}$.
b) Resuélvase para $a=1$.
~ Dos rectas que pueden ser paralelas | discusion sistemas
> Son dos rectas del plano: si no son paralelas, se cortan en un punto.
## a)
- $|A|=\D{1 1;2 -a}=-a-2$.
- Si $a=-2$: $2x+2y=4$, pero la primera pide $2x+2y=16$.
= Determinado si $a\neq-2$; incompatible si $a=-2$.
## b)
- Sumando $x+y=8$ y $2x-y=4$: $3x=12$.
= $x=4$, $y=4$
! Dar $a=2$ como valor especial por no mirar el signo.
# 14.10.2
Se considera la función real de variable real definida por $f(x)=\dfrac{x+1}{x-2}$, contéstese razonadamente a las preguntas:
a) Calcúlense su dominio de definición, los puntos de corte con los ejes, y los intervalos de crecimiento y decrecimiento.
b) Hállense las asíntotas, si las tuviere, y esbócese la gráfica de la función $f$.
~ Estudio de una hipérbola | monotonia limites representacion
> $f(x)=1+\frac3{x-2}$: es la gráfica de $\frac3x$ movida dos a la derecha y una hacia arriba.
## a)
- $f(x)=0$ en $x=-1$ y $f(0)=-\frac12$. $f'(x)=\frac{-3}{(x-2)^2}<0$.
= Dominio $\mathbb{R}-\{2\}$; cortes $(-1,0)$ y $\left(0,-\frac12\right)$; decrece en $(-\infty,2)$ y $(2,+\infty)$.
## b)
- En 2 el denominador se anula y el numerador vale 3. En el infinito, $\frac3{x-2}->0$.
= Vertical $x=2$ y horizontal $y=1$: una hipérbola con dos ramas decrecientes.
! Decir que decrece en todo $\mathbb{R}$: al pasar por $x=2$ salta hacia arriba.
%f 1 | (x+1)/(x-2) | | -7 10 -7 9
# 14.10.3
Se considera la función real de variable real $f(x)=x^3-ax+1$
a) Determínese el valor de $a$ para que la función tenga un máximo local en $x=-2$ y un mínimo local en $x=2$.
b) Para el caso en el que $a=48$, hállese la ecuación de la recta tangente a la gráfica de $f$ en $x=5$.
~ Dos extremos simétricos | monotonia derivadas
> $f'(x)=3x^2-a$ se anula en dos puntos opuestos: una sola condición sirve para los dos extremos.
## a)
- $f'(\pm2)=12-a=0$. $f''(x)=6x$: $f''(-2)<0$ y $f''(2)>0$.
= $a=12$
## b)
- $f(5)=125-240+1=-114$ y $f'(5)=75-48=27$: $y+114=27(x-5)$.
= $y=27x-249$
! No comprobar cuál es el máximo y cuál el mínimo.
%f 0 | x^3-12*x+1 | | -4.4 4.4 -20 22
# 14.10.4
Se ha cometido un delito. La probabilidad de que lo haya cometido un varón es el doble de que lo haya cometido una mujer. Por otra parte, la probabilidad de que al examinar un área determinada de la huella dactilar de un varón se encuentren 15 crestas es 0,26, mientras que en una mujer es 0,04.
a) Calcúlese la probabilidad de que una huella encontrada en la escena del delito tenga 15 crestas en el recuento de dicha área.
b) Se ha encontrado en la escena del delito una huella dactilar con 15 crestas en esa área determinada. ¿Cuál es la probabilidad de que dicha huella pertenezca a un varón?
~ Una huella dactilar | bayes condicionada
> «El doble» reparte el total en tres partes: $\frac23$ y $\frac13$.
## a)
- $\frac23*0.26+\frac13*0.04=\frac{0.56}3$.
= $\approx0.1867$
## b)
- $\frac{0.52/3}{0.56/3}=\frac{52}{56}$.
= $\frac{13}{14}\approx0.9286$
! Tomar 0,5 y 0,5: el enunciado dice que no son iguales.
# 14.10.5
El peso en kilogramos de la cabeza humana en adultos se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica 0,75 kilogramos.
a) Una muestra aleatoria simple de 16 individuos a los que se les ha realizado una densitometría, prueba diagnóstica que permite medir el peso de la cabeza, proporcionó una media muestral de 5,137 kilogramos. Determínese un intervalo de confianza al 98 % para $\mu$.
b) ¿Cuántas densitometrías como mínimo deben realizarse para que el error máximo cometido en la estimación de $\mu$ por la media muestral sea menor que 100 gramos, con el mismo nivel de confianza del 98 %?
~ El peso de la cabeza | intervalos tamano
> Los 100 gramos son 0,1 kg: las unidades tienen que ser las mismas que las de la desviación.
## a)
- $E=2.33*\frac{0.75}4\approx0.437$.
= $(4.700;\,5.574)$ kg
## b)
- $2.33*\frac{0.75}{\sqrt n}<0.1$, así que $\sqrt n>17.475$ y $n>305.38$.
= 306 densitometrías
! Poner 100 en la fórmula con la desviación en kilogramos.
`);
