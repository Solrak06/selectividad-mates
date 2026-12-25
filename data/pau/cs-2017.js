PAU('cs', String.raw`
# 17.1.1
Considérense las matrices
$$A=\M{1 2 -k;1 -2 1;k 2 -1}\quad\text{y}\quad B=\M{1 1 1;0 2 2;0 0 3}$$
a) Discútase para qué valores del parámetro real $k$ la matriz $A$ tiene matriz inversa.
b) Determínese para $k=0$ la matriz $X$ que verifica la ecuación $A*X=B$.
~ Inversa y ecuación matricial | inversa determinantes ecmatriciales
> $A$ está a la izquierda de $X$: su inversa se pone a la izquierda de $B$.
## a)
- $|A|=1*(2-2)-2(-1-k)-k(2+2k)=2-2k^2$.
= Tiene inversa si $k\neq1$ y $k\neq-1$.
## b)
- Con $k=0$, $|A|=2$ y $A^{-1}=\frac12\M{0 2 2;1 -1 -1;2 -2 -4}$.
- $X=A^{-1}B=\frac12\M{0 4 10;1 -1 -4;2 -2 -14}$.
= $X=\M{0 2 5;1/2 -1/2 -2;1 -1 -7}$
! Multiplicar $BA^{-1}$.
# 17.1.2
Considérese la región del plano $S$ definida por:
$$S=\left\{(x,y)\in\mathbb{R}^2:x+6y>=6;\ 5x-2y>=-2;\ x+3y<=20;\ 2x-y<=12\right\}$$
a) Represéntese gráficamente la región $S$ y calcúlense las coordenadas de sus vértices.
b) Determínense los puntos en los que la función $f(x,y)=4x-3y$ alcanza sus valores máximo y mínimo en $S$, indicando el valor de $f(x,y)$ en dichos puntos.
~ Un cuadrilátero sin ejes | pl
> Con cuatro rectas hay más de cuatro cortes: valen los que cumplen también las otras dos condiciones.
## a)
- $x+6y=6$ con $5x-2y=-2$: $(0,1)$. $5x-2y=-2$ con $x+3y=20$: $(2,6)$.
- $x+3y=20$ con $2x-y=12$: $(8,4)$. $2x-y=12$ con $x+6y=6$: $(6,0)$.
= Recinto de vértices $(0,1)$, $(6,0)$, $(8,4)$ y $(2,6)$.
## b)
- $f(0,1)=-3$, $f(6,0)=24$, $f(8,4)=20$ y $f(2,6)=-10$.
= Máximo 24, en $(6,0)$; mínimo $-10$, en $(2,6)$.
! Suponer que el mayor valor está en el vértice más alejado del origen.
%op 6,0 4*x-3*y
# 17.1.3
a) Determínese el valor de la derivada de la función $f(x)=\dfrac{e^x}{1+x}$ en el punto de abscisa $x=0$.
b) Estúdiense las asíntotas de la función $f(x)=\dfrac{x^3}{1-x^2}$.
~ Una derivada y unas asíntotas | derivadas limites
> En b) el denominador lleva $-x^2$: la asíntota oblicua tendrá pendiente negativa.
## a)
- $f'(x)=\frac{e^x(1+x)-e^x}{(1+x)^2}=\frac{xe^x}{(1+x)^2}$.
= $f'(0)=0$
## b)
- $1-x^2=0$ en $x=\pm1$, donde el numerador no se anula.
- $\frac{x^3}{1-x^2}=-x+\frac x{1-x^2}$, y la fracción tiende a 0.
= Verticales $x=1$ y $x=-1$; oblicua $y=-x$; no hay horizontales.
! Escribir $y=x$ por no mirar el signo de $x^2$.
%f 1 | x^3/(1-x^2) | -x | -4 4 -7 7
# 17.1.4
Una empresa de reparto de paquetería clasifica sus furgonetas en función de su antigüedad. El 25 % de sus furgonetas tiene menos de dos años de antigüedad, el 40 % tiene una antigüedad entre dos y cuatro años y el resto tiene una antigüedad superior a cuatro años. La probabilidad de que una furgoneta se estropee es 0,01 si tiene una antigüedad inferior a dos años; 0,05 si tiene una antigüedad entre dos y cuatro años y 0,12 si tiene una antigüedad superior a cuatro años. Se escoge una furgoneta al azar de esta empresa. Calcúlese la probabilidad de que la furgoneta escogida:
a) Se estropee.
b) Tenga una antigüedad superior a cuatro años sabiendo que no se ha estropeado.
~ Furgonetas por antigüedad | bayes condicionada
> Las de más de cuatro años son el 35 %. Como casi ninguna se estropea, saber que no lo ha hecho apenas cambia ese número.
## a)
- $0.25*0.01+0.40*0.05+0.35*0.12=0.0025+0.0200+0.0420$.
= $0.0645$
## b)
- Más de cuatro años y sin averías: $0.35*0.88=0.308$. Sin averías: $1-0.0645=0.9355$.
= $\approx0.3292$
! Usar $0.12$ en b): la condición es que no se ha estropeado.
# 17.1.5
El peso en canal, en kilogramos (kg), de una raza de corderos a las seis semanas de su nacimiento se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ y desviación típica igual a 0,9 kg.
a) Se tomó una muestra aleatoria simple de 324 corderos y el peso medio observado fue $\overline x=7.8$ kg. Obténgase un intervalo de confianza con un nivel del 99,2 % para $\mu$.
b) Determínese el tamaño mínimo que debería tener una muestra aleatoria simple de la variable para que el correspondiente intervalo de confianza para $\mu$ al 95 % tenga una amplitud a lo sumo de 0,2 kg.
~ El peso de los corderos | intervalos tamano
> Con una confianza del 99,2 % queda un 0,4 % en cada cola: se busca 0,996 en la tabla.
## a)
- $z=2.65$ y $E=2.65*\frac{0.9}{\sqrt{324}}=2.65*0.05=0.1325$.
= $(7.6675;\,7.9325)$ kg
## b)
- Amplitud 0,2 es error 0,1: $1.96*\frac{0.9}{\sqrt n}<=0.1$, así que $\sqrt n>=17.64$ y $n>=311.17$.
= 312 corderos
! Poner 0,2 como error: la amplitud va de un extremo al otro.
# 17.2.1
Considérese el sistema de ecuaciones dependiente del parámetro real $a$:
$$\begin{cases}x-ay+2z=0\\ax-4y-4z=0\\(2-a)x+3y-2z=0\end{cases}$$
a) Discútase en función de los valores del parámetro $a$.
b) Resuélvase para $a=3$.
~ Un sistema homogéneo con parámetro | discusion sistemas
> Todos los términos son 0: el sistema nunca es incompatible. Solo hay que ver si tiene una solución o infinitas.
## a)
- $|A|=\D{1 -a 2;a -4 -4;2-a 3 -2}=-6a^2+6a+36=-6(a-3)(a+2)$.
= Determinado, con solución $(0,0,0)$, si $a\neq3$ y $a\neq-2$; indeterminado si $a=3$ o $a=-2$.
## b)
- La tercera ecuación es la primera cambiada de signo. $x=3y-2z$ y $3x-4y-4z=0$.
- $9y-6z-4y-4z=0$: $5y=10z$, $y=2z$ y $x=4z$.
= $x=4\lambda$, $y=2\lambda$, $z=\lambda$
! Dar solo la solución $(0,0,0)$ en b).
# 17.2.2
Considérese la función real de variable real: $f(x)=x^3-3x$
a) Calcúlense $\displaystyle\lim_{x->-\infty}\frac{f(x)}{1-x^3}$ y $\displaystyle\lim_{x->0}\frac{f(x)}x$.
b) Estúdiense los intervalos de crecimiento y decrecimiento de $f(x)$.
~ Dos límites y la monotonía | limites monotonia
> En el infinito cuentan los términos de mayor grado; en 0, se simplifica la $x$.
## a)
- $\lim_{x->-\infty}\frac{x^3-3x}{1-x^3}$: mismo grado, coeficientes 1 y $-1$.
- $\frac{x^3-3x}x=x^2-3$.
= $-1$ y $-3$
## b)
- $f'(x)=3x^2-3=3(x-1)(x+1)$.
= Crece en $(-\infty,-1)$ y $(1,+\infty)$; decrece en $(-1,1)$.
! Dar 1 en el primer límite por no mirar el signo de $-x^3$.
%f 1 | x^3-3*x | | -2.6 2.6 -4 4
# 17.2.3
Se considera la función real de variable real:
$$f(x)=\begin{cases}\dfrac2{x+2}&\text{si }x<=0\\x+2&\text{si }x>0\end{cases}$$
a) Estúdiese la continuidad de $f(x)$ en $\mathbb{R}$.
b) Calcúlese $\displaystyle\int_{-1}^0f(x)\,dx$.
~ Dos discontinuidades y una integral | continuidad definida
> Hay dos sitios que mirar: donde cambia la fórmula y donde se anula el denominador, que sí está en su trozo.
## a)
- En $x=-2$ no está definida, y el límite es infinito.
- En $x=0$: 1 por la izquierda y 2 por la derecha.
= Continua en $\mathbb{R}-\{-2,0\}$. En $-2$ tiene un salto infinito y en 0, uno finito.
## b)
- $\left[2\ln(x+2)\right]_{-1}^0=2\ln2-2\ln1$.
= $2\ln2\approx1.39$
! Mirar solo el cambio de fórmula y olvidar $x=-2$.
%f 1 | 2/(x+2) ; -40 ; 0 & x+2 ; .0001 ; 40 | | -5 3 -5 5
# 17.2.4
El 30 % de los individuos de una determinada población son jóvenes. Si una persona es joven, la probabilidad de que lea prensa al menos una vez por semana es 0,20. Si una persona lee prensa al menos una vez por semana, la probabilidad de que no sea joven es 0,9. Se escoge una persona al azar. Calcúlese la probabilidad de que esa persona:
a) No lea prensa al menos una vez por semana.
b) No lea prensa al menos una vez por semana o no sea joven.
~ Jóvenes que leen prensa | condicionada sucesos
> La intersección se puede escribir de dos maneras; al igualarlas sale $P(L)$.
## a)
- $P(J\cap L)=0.3*0.2=0.06$.
- Entre quienes leen, el 10 % son jóvenes: $0.1*P(L)=0.06$ y $P(L)=0.6$.
= $P(\overline L)=0.4$
## b)
- Es lo contrario de «leer y ser joven»: $1-0.06$.
= $0.94$
! Sumar $0.4+0.7$ sin quitar la parte común: da más de 1.
# 17.2.5
El peso en toneladas (T) de los contenedores de un barco de carga se puede aproximar por una variable aleatoria normal de media $\mu$ y desviación típica $\sigma=3$ T. Se toma una muestra aleatoria simple de 484 contenedores.
a) Si la media de la muestra es $\overline x=25.9$ T, obténgase un intervalo de confianza con un nivel del 90 % para $\mu$.
b) Supóngase ahora que $\mu=23$ T. Calcúlese la probabilidad de que puedan transportarse en un barco cuya capacidad máxima es de 11000 T.
~ Contenedores: intervalo y peso total | intervalos media-muestral
> El peso total cabe si la media de los 484 no pasa de $\frac{11000}{484}$ toneladas.
## a)
- $E=1.645*\frac3{\sqrt{484}}=1.645*\frac3{22}\approx0.2243$.
= $(25.6757;\,26.1243)$ T
## b)
- $\frac{11000}{484}\approx22.727$ y $\overline X\sim N\left(23;\,\frac3{22}\right)$.
- $\frac{22.727-23}{3/22}=-2$: $P(Z<=-2)=1-0.9772$.
= $0.0228$
! Comparar 11000 con 23 directamente: uno es un total y el otro, una media.
# 17.3.1
Considérense las matrices
$$A=\M{1 2 0;3 5 1}\quad\text{y}\quad B=\M{2 3;1 4}$$
a) Calcúlese la matriz $D=A^T*B$. ¿Existe la matriz $F=A*B$?
b) Calcúlese la matriz $M=B^{-1}$.
Nota: $A^T$ denota la matriz traspuesta de la matriz $A$.
~ ¿Qué productos se pueden hacer? | matrices inversa
> Dos matrices se pueden multiplicar si las columnas de la primera son tantas como las filas de la segunda.
## a)
- $A^T$ es $3\times2$ y $B$, $2\times2$: sí. $\M{1 3;2 5;0 1}\M{2 3;1 4}$.
- $A$ es $2\times3$ y $B$, $2\times2$: 3 columnas y 2 filas no encajan.
= $D=\M{5 15;9 26;1 4}$; $F$ no existe.
## b)
- $|B|=8-3=5$.
= $M=B^{-1}=\frac15\M{4 -3;-1 2}$
! Cambiar de signo la diagonal principal en la inversa $2\times2$: se intercambia; el signo cambia en la otra.
# 17.3.2
Sea $S$ la región del plano definida por:
$$x+y>=2;\quad2x-y<=4;\quad2y-x<=4;\quad x>=0;\quad y>=0$$
a) Represéntese la región $S$ y calcúlense las coordenadas de sus vértices.
b) Obténganse los valores máximo y mínimo de la función $f(x,y)=-5x+3y$ en la región $S$ indicando los puntos de $S$ en los cuales se alcanzan dichos valores máximo y mínimo.
~ Un triángulo que toca los ejes | pl
> En $(2,0)$ y en $(0,2)$ se cortan tres rectas a la vez: por eso, con cinco condiciones, solo hay tres vértices.
## a)
- $2x-y=4$ y $2y-x=4$ se cortan en $(4,4)$. $x+y=2$ corta a los ejes en $(2,0)$ y $(0,2)$, por donde también pasan las otras dos.
= Recinto de vértices $(2,0)$, $(4,4)$ y $(0,2)$.
## b)
- $f(2,0)=-10$, $f(4,4)=-8$ y $f(0,2)=6$.
= Máximo 6, en $(0,2)$; mínimo $-10$, en $(2,0)$.
! Dar $-8$ como mínimo: $-10$ es menor.
%op 0,2 3*y-5*x
# 17.3.3
Se considera la función real de variable real:
$$f(x)=x^3-4x^2+3x$$
a) Calcúlese el área de la región acotada delimitada por la gráfica de $f(x)$, el eje de abscisas y por las rectas $x=0$ y $x=3$.
b) Determínense los intervalos de crecimiento y decrecimiento de $f(x)$.
~ Área en dos trozos y monotonía | areas monotonia
> $f(x)=x(x-1)(x-3)$: entre 0 y 3 hay un cambio de signo en 1.
## a)
- Primitiva: $F(x)=\frac{x^4}4-\frac{4x^3}3+\frac{3x^2}2$. $F(1)=\frac5{12}$ y $F(3)=-\frac94$.
- $\int_0^1f=\frac5{12}$ y $\int_1^3f=-\frac94-\frac5{12}=-\frac83$.
= $\frac5{12}+\frac83=\frac{37}{12}\approx3.08$ u²
## b)
- $f'(x)=3x^2-8x+3=0$ en $x=\frac{4\pm\sqrt7}3$, que son 0,45 y 2,22.
= Crece en $\left(-\infty,\frac{4-\sqrt7}3\right)$ y $\left(\frac{4+\sqrt7}3,+\infty\right)$; decrece entre los dos.
! Integrar de 0 a 3 sin partir: sale $-\frac94$.
%f 0 | x^3-4*x^2+3*x | | -.6 3.8 -3 2.4
%area 0 0 1 5/12
%area 0 1 3 -8/3
# 17.3.4
El profesorado de cierta Facultad de Cc. Económicas y Empresariales está compuesto por profesores de Economía y de Empresa. El 60 % son de Economía y el 40 % de Empresa. Además el 55 % del profesorado de esa facultad son mujeres. De ellas, el 52 % son de Empresa. Calcúlese la probabilidad de que un miembro del profesorado de dicha Facultad de Cc. Económicas y Empresariales elegido al azar:
a) Sea una mujer si se sabe que es de Empresa.
b) Sea de Economía y sea mujer.
~ El profesorado de una facultad | condicionada bayes
> «De ellas» quiere decir entre las mujeres: el 52 % se aplica al 55 %.
## a)
- $P(M\cap Emp)=0.55*0.52=0.286$.
- $\frac{0.286}{0.40}$.
= $0.715$
## b)
- El 48 % de las mujeres es de Economía: $0.55*0.48$.
= $0.264$
! Calcular $0.60*0.55$ en b): supone que son independientes, y no lo son.
# 17.3.5
La producción diaria de cemento, medida en toneladas, de una factoría cementera se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica $\sigma=9$ toneladas.
a) Determínese el tamaño mínimo de una muestra aleatoria simple para que el correspondiente intervalo de confianza para $\mu$ al 95 % tenga una amplitud a lo sumo de 2 toneladas.
b) Se toman los datos de producción de 16 días escogidos al azar. Calcúlese la probabilidad de que la media de las producciones obtenidas, $\overline X$, sea menor o igual a 197,5 toneladas si sabemos que $\mu=202$ toneladas.
~ Producción de cemento: tamaño y media muestral | tamano media-muestral
> Amplitud de 2 toneladas es un error de 1.
## a)
- $1.96*\frac9{\sqrt n}<=1$, así que $\sqrt n>=17.64$ y $n>=311.17$.
= 312 días
## b)
- $\overline X\sim N\left(202;\,\frac94\right)$ y $\frac{197.5-202}{2.25}=-2$.
- $P(Z<=-2)=1-0.9772$.
= $0.0228$
! Tipificar con 9 en vez de con 2,25.
# 17.4.1
Se considera el sistema de ecuaciones lineales:
$$\begin{cases}-x+3y+3z=0\\-x+3y+z=1\\-x+ay+2z=0\end{cases}$$
a) Discútase el sistema para los diferentes valores del parámetro $a\in\mathbb{R}$.
b) Resuélvase para $a=1$.
~ Discusión con un solo valor especial | discusion sistemas
> Restar las dos primeras ecuaciones da $z$ sin que intervenga el parámetro.
## a)
- $|A|=\D{-1 3 3;-1 3 1;-1 a 2}=6-2a$.
- Si $a=3$: primera menos segunda da $z=-\frac12$, y primera menos tercera, $z=0$.
= Determinado si $a\neq3$; incompatible si $a=3$.
## b)
- $2z=-1$, $z=-\frac12$. Quedan $-x+3y=\frac32$ y $-x+y=1$: $2y=\frac12$.
= $x=-\frac34$, $y=\frac14$, $z=-\frac12$
! Perder el signo de la $x$ al despejar al final.
# 17.4.2
Se considera la función real de variable real
$$f(x)=\begin{cases}5x+1&\text{si }x<=0\\x^2+5x+1&\text{si }x>0\end{cases}$$
a) Determínese si la función $f(x)$ es derivable en $x=0$.
b) Calcúlese la ecuación de la recta tangente a la gráfica de la función $f(x)$ en el punto de abscisa $x=3$.
~ Una recta que se convierte en parábola | derivabilidad derivadas
> Primero se comprueba que es continua; sin eso, comparar las derivadas no sirve.
## a)
- $f(0)=1$ y por la derecha el límite es 1: continua.
- Derivada por la izquierda, 5; por la derecha, $2*0+5=5$.
= Es derivable en $x=0$, con $f'(0)=5$.
## b)
- $f(3)=9+15+1=25$ y $f'(3)=6+5=11$. $y-25=11(x-3)$.
= $y=11x-8$
! Usar el primer trozo en $x=3$.
%f 0 | 5*x+1 ; -9 ; 0 & x^2+5*x+1 ; 0 ; 9 | | -1.6 2 -8 14
%f 1 | 5*x+1 ; -9 ; 0 & x^2+5*x+1 ; 0 ; 9 | 11*x-8 | -1.4 4.6 -14 46
# 17.4.3
Sabiendo que la derivada de una función real de variable real es: $f'(x)=x^2+8x+15$
a) Determínese la expresión de $f(x)$ sabiendo que $f(1)=1/3$.
b) Determínense los máximos y los mínimos locales de $f(x)$, si los tuviese.
~ De la derivada a la función | integrales monotonia
> Para b) no hace falta $f$ al buscar las abscisas, pero sí para dar los valores.
## a)
- $f(x)=\frac{x^3}3+4x^2+15x+C$. $f(1)=\frac13+19+C=\frac13$ da $C=-19$.
= $f(x)=\frac{x^3}3+4x^2+15x-19$
## b)
- $f'(x)=(x+3)(x+5)$ y $f''(x)=2x+8$: $f''(-5)=-2$ y $f''(-3)=2$.
- $f(-5)=-\frac{125}3+100-75-19=-\frac{107}3$ y $f(-3)=-9+36-45-19=-37$.
= Máximo local en $\left(-5,-\frac{107}3\right)$ y mínimo local en $(-3,-37)$.
! Sustituir en $f'$ para hallar la ordenada: saldría 0.
%f 1 | x^3/3+4*x^2+15*x-19 | | -7.4 -.8 -42 -31
# 17.4.4
Una máquina tiene dos chips de control $A$ y $B$. Se sabe que al encender la máquina la probabilidad de que falle el chip $A$ es de 0,2, la probabilidad de que falle el $B$ es de 0,3 y la probabilidad de que fallen los dos es de 0,015. Calcúlese la probabilidad de que al encender la máquina:
a) Haya fallado el chip $A$ si se sabe que ha fallado el $B$.
b) No falle ninguno de los dos chips.
~ Dos chips de control | sucesos condicionada
> «Ninguno» es lo contrario de «alguno», es decir, de la unión.
## a)
- $\frac{0.015}{0.3}$.
= $0.05$
## b)
- $P(A\cup B)=0.2+0.3-0.015=0.485$.
= $1-0.485=0.515$
! Multiplicar $0.8*0.7$: los fallos no son independientes.
# 17.4.5
El peso, en gramos (g), de la bandeja de salmón crudo que se vende en una gran superficie, se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica $\sigma=25$ g. Se ha tomado una muestra aleatoria simple de 10 bandejas.
a) Si la media muestral de los pesos ha sido $\overline X=505$ g, calcúlese un intervalo de confianza al 99 % para $\mu$.
b) Supóngase ahora que $\mu=500$ g. Calcúlese la probabilidad de que el peso total de esas 10 bandejas sea mayor o igual a 5030 g.
~ Bandejas de salmón: intervalo y peso total | intervalos media-muestral
> Un total de 5030 g en 10 bandejas es una media de 503 g.
## a)
- $E=2.575*\frac{25}{\sqrt{10}}\approx20.36$.
= $(484.64;\,525.36)$ g
## b)
- $\overline X\sim N(500;\,7.91)$. $P(\overline X>=503)=P(Z>=0.38)=1-0.6480$.
= $0.3520$
! Usar $\sigma=25$ para la suma de 10 bandejas.
# 17.5.1
Se considera el sistema lineal de ecuaciones dependiente del parámetro real $a$:
$$\begin{cases}x-2y-z=-2\\-2x-az=2\\y+az=-2\end{cases}$$
a) Discútase en función de los valores del parámetro $a$.
b) Resuélvase para $a=4$.
~ Discusión con un valor fraccionario | discusion sistemas
> La segunda ecuación da $x$ y la tercera, $y$, las dos en función de $z$: se sustituyen en la primera.
## a)
- $|A|=\D{1 -2 -1;-2 0 -a;0 1 a}=a-4a+2=2-3a$.
- Si $a=\frac23$: $x=-1-\frac z3$ e $y=-2-\frac{2z}3$. En la primera, $x-2y-z=3$, y tendría que ser $-2$.
= Determinado si $a\neq\frac23$; incompatible si $a=\frac23$.
## b)
- $x=-1-2z$ e $y=-2-4z$. En la primera: $3+5z=-2$, $z=-1$.
= $x=1$, $y=2$, $z=-1$
! Redondear $\frac23$ a 0,67 al estudiar el caso especial.
# 17.5.2
Se considera la región del plano $S$ definida por:
$$1<=x<=5;\quad2<=y<=6;\quad x-y>=-4;\quad3x-y<=10.$$
a) Represéntese gráficamente la región $S$ y calcúlense las coordenadas de sus vértices.
b) Calcúlense los valores máximo y mínimo de la función $f(x,y)=-200x+600y$ en la región $S$ y obténganse los puntos de $S$ donde se alcanzan dichos valores.
~ Un rectángulo con dos esquinas cortadas | pl
> Las cuatro primeras condiciones dan un rectángulo; las otras dos le quitan dos esquinas opuestas.
## a)
- $x-y=-4$ corta a $x=1$ en $(1,5)$ y a $y=6$ en $(2,6)$. $3x-y=10$ corta a $y=2$ en $(4,2)$ y a $x=5$ en $(5,5)$.
= Recinto de vértices $(1,2)$, $(4,2)$, $(5,5)$, $(5,6)$, $(2,6)$ y $(1,5)$.
## b)
- $f$ vale, en ese orden, 1000, 400, 2000, 2600, 3200 y 2800.
= Máximo 3200, en $(2,6)$; mínimo 400, en $(4,2)$.
! Contar $(1,6)$ y $(5,2)$ como vértices: están fuera.
%op 2,6 600*y-200*x
# 17.5.3
Se considera la función real de variable real:
$$f(x)=\begin{cases}ax+1&\text{si }x<-1\\x^2+x-2&\text{si }x>=-1\end{cases}$$
a) Calcúlese el valor del parámetro real $a$ para que $f(x)$ sea una función continua en todo su dominio.
b) Para $a=2$, calcúlense los puntos de corte de la gráfica de la función con los ejes cartesianos. Determínense sus intervalos de crecimiento y decrecimiento.
~ Continuidad, cortes y monotonía por trozos | continuidad funciones monotonia
> Cada solución solo vale si cae en la zona de su trozo.
## a)
- Por la izquierda, $-a+1$; por la derecha, $1-1-2=-2$.
= $a=3$
## b)
- $2x+1=0$ da $x=-\frac12$, que no es menor que $-1$. $x^2+x-2=0$ da 1 y $-2$; solo vale 1. $f(0)=-2$.
- $2x+1$ crece siempre. En el otro trozo, $f'(x)=2x+1$ se anula en $-\frac12$.
= Corta en $(1,0)$ y $(0,-2)$. Crece en $(-\infty,-1)$ y $\left(-\frac12,+\infty\right)$; decrece en $\left(-1,-\frac12\right)$.
! Dar los tres ceros como cortes sin comprobar la zona.
%f 1 | 2*x+1 ; -9 ; -1.0001 & x^2+x-2 ; -1 ; 9 | | -3.4 2.6 -5 5
# 17.5.4
Una empresa fabrica dos modelos de ordenadores portátiles $A$ y $B$, siendo la producción del modelo $A$ el doble que la del modelo $B$. Se sabe que la probabilidad de que un ordenador portátil del modelo $A$ salga defectuoso es de 0,02, mientras que esa probabilidad en el modelo $B$ es de 0,06. Calcúlese la probabilidad de que un ordenador fabricado por dicha empresa elegido al azar:
a) No salga defectuoso.
b) Sea del modelo $A$, si se sabe que ha salido defectuoso.
~ Dos modelos de portátil | bayes condicionada
> «El doble» son dos partes de tres: $\frac23$ del modelo $A$ y $\frac13$ del $B$.
## a)
- Defectuoso: $\frac23*0.02+\frac13*0.06=\frac{0.10}3\approx0.0333$.
= $1-0.0333=0.9667$
## b)
- $\frac{0.04/3}{0.10/3}$.
= $0.4$
! Tomar 0,5 y 0,25: tienen que sumar 1.
# 17.5.5
El tiempo, en horas, que tarda cierta compañía telefónica en hacer efectiva la portabilidad de un número de teléfono se puede aproximar por una variable aleatoria con distribución normal de media $\mu$, y desviación típica $\sigma=24$ horas. Se toma una muestra aleatoria simple de tamaño 16. Calcúlese:
a) La probabilidad de que la media muestral del tiempo, $\overline X$, supere las 48 horas, si $\mu=36$ horas.
b) El nivel de confianza con el que se ha calculado el intervalo $(24.24;\,47.76)$ para $\mu$.
~ Portabilidad: media muestral y nivel de confianza | media-muestral intervalos
> El intervalo cuenta su propia historia: la mitad de su amplitud es el error, y del error sale $z$.
## a)
- $\overline X\sim N\left(36;\,\frac{24}4\right)=N(36;\,6)$. $P(\overline X>48)=P(Z>2)=1-0.9772$.
= $0.0228$
## b)
- $E=\frac{47.76-24.24}2=11.76$ y $z*6=11.76$: $z=1.96$.
- $P(-1.96<=Z<=1.96)=2*0.975-1$.
= El 95 %
! Dar 97,5 %: es la probabilidad acumulada hasta 1,96, no la del intervalo.
# 17.6.1
Considérense las matrices
$$A=\M{1 -2;-1 1},\quad B=\M{1 3;2 -1}\quad\text{y}\quad C=\M{-1 0;3 1}$$
a) Determínese la matriz $C^{40}$.
b) Calcúlese la matriz $X$ que verifica $X*A+3B=C$.
~ Una potencia que se repite y una ecuación | potencias ecmatriciales inversa
> Con exponentes grandes, se calculan las primeras potencias y se busca la que da la identidad.
## a)
- $C^2=\M{1 0;-3+3 1}=I$.
- $C^{40}=(C^2)^{20}=I^{20}$.
= $C^{40}=\M{1 0;0 1}$
## b)
- $XA=C-3B=\M{-4 -9;-3 4}$ y $X=(C-3B)A^{-1}$.
- $|A|=-1$ y $A^{-1}=\M{-1 -2;-1 -1}$.
= $X=\M{13 17;-1 2}$
! Poner $A^{-1}$ a la izquierda: $A$ multiplica a $X$ por la derecha.
# 17.6.2
Se considera la función real de variable real
$$f(x)=\frac{x^2-1}{3x-2}$$
a) Estúdiense sus asíntotas.
b) Determínense los intervalos de crecimiento y decrecimiento de la función.
~ Una función sin extremos | limites monotonia
> Si la derivada no se anula nunca, no cambia de signo más que, quizá, donde falta la función.
## a)
- $3x-2=0$ en $x=\frac23$, donde el numerador vale $-\frac59$.
- $m=\lim\frac{x^2-1}{3x^2-2x}=\frac13$ y $n=\lim\left(\frac{x^2-1}{3x-2}-\frac x3\right)=\lim\frac{2x-3}{9x-6}=\frac29$.
= Vertical $x=\frac23$; oblicua $y=\frac13x+\frac29$; no hay horizontales.
## b)
- $f'(x)=\frac{2x(3x-2)-3(x^2-1)}{(3x-2)^2}=\frac{3x^2-4x+3}{(3x-2)^2}$. $16-36<0$: el numerador no se anula y es positivo.
= Crece en $\left(-\infty,\frac23\right)$ y en $\left(\frac23,+\infty\right)$.
! Olvidar $n$ y dar $y=\frac13x$.
%f 0 | (x^2-1)/(3*x-2) | x/3+2/9 | -4 5 -3 3.4
# 17.6.3
Se considera la función real de variable real
$$f(x)=x^2+ax$$
a) Calcúlese el valor del parámetro real $a$ para que la función $f(x)$ tenga un extremo relativo en $x=2$. Determínese si se trata de un máximo o un mínimo local.
b) Para $a=-2$, hállese el área del recinto acotado por la gráfica de $f(x)$, el eje de abscisas y las rectas $x=0$ y $x=2$.
~ Extremo con parámetro y área | monotonia areas
> En b) el parámetro es otro: no se arrastra el valor de a).
## a)
- $f'(x)=2x+a$ y $f'(2)=4+a=0$. $f''(x)=2>0$.
= $a=-4$; es un mínimo local.
## b)
- $x^2-2x=x(x-2)$ es negativa entre 0 y 2.
- $\int_0^2(2x-x^2)\,dx=4-\frac83$.
= $\frac43\approx1.33$ u²
! Dar un área negativa.
%f 1 | x^2-2*x | | -.8 2.8 -1.6 2.2
%area 1 0 2 -4/3
# 17.6.4
La probabilidad de que cierto río esté contaminado por nitratos es 0,6, por sulfatos es 0,4, y por ambos es 0,2. Calcúlese la probabilidad de que dicho río:
a) No esté contaminado por nitratos, si se sabe que está contaminado por sulfatos.
b) No esté contaminado ni por nitratos ni por sulfatos.
~ Un río contaminado | sucesos condicionada
> Se reparte el total: solo nitratos 0,4, solo sulfatos 0,2, ambos 0,2 y ninguno 0,2.
## a)
- $\frac{0.2}{0.4}$: solo sulfatos entre todos los de sulfatos.
= $0.5$
## b)
- $1-(0.6+0.4-0.2)$.
= $0.2$
! Contestar $0.4$ en a) porque $1-0.6=0.4$: la condición cambia el total.
# 17.6.5
La longitud auricular de la oreja en varones jóvenes, medida en centímetros (cm), se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ y desviación típica $\sigma=0.6$ cm.
a) Una muestra aleatoria simple de 100 individuos proporcionó una media muestral $\overline X=7$ cm. Calcúlese un intervalo de confianza al 98 % para $\mu$.
b) ¿Qué tamaño mínimo debe tener una muestra aleatoria simple para que el error máximo cometido en la estimación de $\mu$ por la media muestral sea a lo sumo de 0,1 cm, con un nivel de confianza del 98 %?
~ La longitud de la oreja | intervalos tamano
> Al 98 % se busca 0,99 en la tabla. Está entre 2,32 y 2,33; aquí se usa 2,33.
## a)
- $E=2.33*\frac{0.6}{10}\approx0.1398$.
= $(6.8602;\,7.1398)$ cm
## b)
- $2.33*\frac{0.6}{\sqrt n}<=0.1$, así que $\sqrt n>=13.98$ y $n>=195.44$.
= 196 varones (con el valor intermedio 2,325 bastarían 195)
! Buscar 0,98 en la tabla: hay que dejar un 1 % en cada cola.
# 17.7.1
Se considera la matriz $A=\M{a 1 1+a;a a a;1 0 a}$.
a) Estúdiese para qué valores del parámetro real $a$ la matriz $A$ tiene inversa.
b) Determínese, para $a=1$, la matriz $X$ tal que $A*X=Id$, siendo $Id$ la matriz identidad de tamaño $3\times3$.
~ La matriz inversa con otro nombre | inversa determinantes
> $AX=Id$ es la definición de inversa: b) solo pide $A^{-1}$.
## a)
- Por la tercera fila: $|A|=a-a(1+a)+a(a^2-a)=a^3-2a^2=a^2(a-2)$.
= Tiene inversa si $a\neq0$ y $a\neq2$.
## b)
- $A=\M{1 1 2;1 1 1;1 0 1}$, con $|A|=-1$. La traspuesta de los adjuntos, entre $-1$.
= $X=A^{-1}=\M{-1 1 1;0 1 -1;1 -1 0}$
! Olvidar el valor $a=0$, que sale del factor $a^2$.
# 17.7.2
Sea $S$ la región del plano definida por:
$$2x+y<=16;\quad x+y<=11;\quad x+2y>=6;\quad x>=0;\quad y>=0.$$
a) Represéntese la región $S$ y calcúlense las coordenadas de sus vértices. ¿Pertenece el punto $(4,4)$ a $S$?
b) Obténganse los valores máximo y mínimo de la función $f(x,y)=3x+y$ en la región $S$, indicando los puntos en los cuales se alcanzan dichos valores máximo y mínimo.
~ Cinco vértices y un punto de prueba | pl
> Un punto pertenece a la región si cumple todas las condiciones: con que falle una, está fuera.
## a)
- $2x+y=16$ y $x+y=11$: $(5,6)$. En el eje $X$, $(6,0)$ y $(8,0)$; en el $Y$, $(0,3)$ y $(0,11)$.
- $(4,4)$: $12<=16$, $8<=11$ y $12>=6$.
= El punto dado sí pertenece a $S$. Recinto de vértices $(6,0)$, $(8,0)$, $(5,6)$, $(0,11)$ y $(0,3)$.
## b)
- $f$ vale 18, 24, 21, 11 y 3.
= Máximo 24, en $(8,0)$; mínimo 3, en $(0,3)$.
! Contar el origen como vértice: no cumple $x+2y>=6$.
%op 8,0 3*x+y
# 17.7.3
Dada la función real de variable real definida por
$$f(x)=\begin{cases}x^2-2x&\text{si }x<-1\\x&\text{si }-1<=x<1\\-x^2+2x&\text{si }x>=1\end{cases}$$
a) Estúdiese la continuidad de $f(x)$ en $\mathbb{R}$.
b) Determínese el área del recinto acotado por la gráfica de $f(x)$, el eje de abscisas y las rectas $x=0$ y $x=2$.
~ Tres trozos: continuidad y área | continuidad areas
> Entre 0 y 2 la función cambia de fórmula en 1: la integral se parte ahí.
## a)
- En $-1$: 3 por la izquierda y $-1$ por la derecha. En 1: 1 por los dos lados.
= Continua en $\mathbb{R}-\{-1\}$, con un salto finito en $-1$.
## b)
- Los dos trozos son positivos o nulos entre 0 y 2.
- $\int_0^1x\,dx+\int_1^2(-x^2+2x)\,dx=\frac12+\left(-\frac73+3\right)=\frac12+\frac23$.
= $\frac76\approx1.17$ u²
! Usar $-x^2+2x$ desde 0.
%f 1 | x^2-2*x ; -9 ; -1.0001 & x ; -1 ; 1 & 2*x-x^2 ; 1 ; 9 | | -2.4 3.2 -3.4 5
%area 1 0 1 1/2
%area 1 1 2 2/3
# 17.7.4
En un centro de danza el 60 % de los alumnos recibe clases de ballet. Por otro lado, entre quienes reciben clases de ballet, el 65 % también recibe clase de flamenco. Además solo el 30 % de quienes no reciben clases de ballet recibe clases de flamenco. Calcúlese la probabilidad de que un alumno de dicho centro elegido al azar:
a) Reciba clases de flamenco.
b) Reciba clases de ballet si no recibe clases de flamenco.
~ Ballet y flamenco | bayes condicionada
> De cada 100 alumnos: 39 hacen las dos cosas, 21 solo ballet, 12 solo flamenco y 28 ninguna.
## a)
- $0.6*0.65+0.4*0.3=0.39+0.12$.
= $0.51$
## b)
- Ballet sin flamenco: $0.6*0.35=0.21$. Sin flamenco: $0.49$.
= $\frac{0.21}{0.49}=\frac37\approx0.4286$
! Poner $0.51$ en el denominador de b).
# 17.7.5
El precio, en euros, de un cierto producto en las diferentes tiendas de una determinada ciudad se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ y desviación típica $\sigma=15$ euros.
a) Se ha tomado una muestra aleatoria simple de diez tiendas de esa ciudad y se ha anotado el precio del producto en cada una de ellas. Estos precios son los siguientes:
$$140;\ 125;\ 140;\ 175;\ 135;\ 165;\ 175;\ 110;\ 150;\ 130.$$
Determínese un intervalo de confianza con un nivel del 95 % para $\mu$.
b) Calcúlese el mínimo tamaño muestral necesario para que el error máximo cometido al estimar $\mu$ por la media muestral sea a lo sumo de 8 euros, con un nivel de confianza del 95 %.
~ El precio en diez tiendas | intervalos tamano
> Con los datos sueltos, lo primero es su media.
## a)
- $\overline x=\frac{1445}{10}=144.5$. $E=1.96*\frac{15}{\sqrt{10}}\approx9.30$.
= $(135.20;\,153.80)$ euros
## b)
- $1.96*\frac{15}{\sqrt n}<=8$, así que $\sqrt n>=3.675$ y $n>=13.51$.
= 14 tiendas
! Dividir entre 9 en vez de entre 10 al hacer la media: son diez datos.
# 17.8.1
Se considera el sistema lineal de ecuaciones, dependiente del parámetro real $a$:
$$\begin{cases}-x+ay+z=3\\2y+2z=0\\x+3y+2z=-3\end{cases}$$
a) Discútase el sistema según los diferentes valores de $a$.
b) Resuélvase el sistema en el caso $a=0$.
~ Discusión con un solo valor especial | discusion sistemas
> La segunda ecuación es $z=-y$: con ella las otras dos se quedan en dos incógnitas.
## a)
- $|A|=\D{-1 a 1;0 2 2;1 3 2}=2+2a-2=2a$.
- Si $a=0$, con $z=-y$: la primera es $-x-y=3$ y la tercera, $x+y=-3$. Son la misma.
= Determinado si $a\neq0$; indeterminado si $a=0$.
## b)
- $x=-3-y$ y $z=-y$.
= $x=-3-\lambda$, $y=\lambda$, $z=-\lambda$
! Dar por incompatible el caso $a=0$ porque una tiene un 3 y la otra un $-3$.
# 17.8.2
Se considera la función real de variable real
$$f(x)=(3x^2-2x)^2$$
a) Calcúlese $\displaystyle\int_{-1}^1f(x)\,dx$.
b) Determínese la ecuación de la recta tangente a la gráfica de $f(x)$ en el punto de abscisa $x=2$.
~ Integral y tangente de un cuadrado | definida derivadas
> Para integrar se desarrolla el cuadrado; para derivar, mejor la regla de la cadena.
## a)
- $f(x)=9x^4-12x^3+4x^2$. $\left[\frac{9x^5}5-3x^4+\frac{4x^3}3\right]_{-1}^1=\frac{18}5+\frac83$.
= $\frac{94}{15}\approx6.27$
## b)
- $f'(x)=2(3x^2-2x)(6x-2)$: $f(2)=8^2=64$ y $f'(2)=2*8*10=160$.
= $y=160x-256$
! Integrar el cuadrado como $\frac{(3x^2-2x)^3}3$: falta la derivada de lo de dentro.
%f 0 | (3*x^2-2*x)^2 | | -1.2 1.4 -2 14
# 17.8.3
La función de beneficio (en euros) de una empresa que fabrica cables de electricidad viene dada por la función
$$b(x)=-x^2+120x-3200$$
donde $x$ representa la cantidad de metros de cable elaborados diariamente.
a) ¿Cuántos metros de cable deben fabricarse para que la empresa no tenga ganancias ni pérdidas?
b) ¿Cuántos metros de cable deben fabricarse para que se obtenga el máximo beneficio?
*(Observación: valores negativos de* $b(x)$ *implican que la empresa tiene pérdidas, mientras que valores positivos implican ganancias)*
~ El beneficio de los cables | economia optimizacion
> El máximo de una parábola está justo en medio de sus dos cortes con el eje.
## a)
- $x^2-120x+3200=0$: $x=\frac{120\pm40}2$.
= 40 metros u 80 metros
## b)
- $b'(x)=-2x+120=0$ en $x=60$, con $b''(x)=-2<0$. $b(60)=400$.
= 60 metros, con un beneficio de 400 €.
! Dar solo una de las dos soluciones en a).
%f 1 | -x^2+120*x-3200 ; 0 ; 130 | | 28 92 -500 620
# 17.8.4
Sean $A$ y $B$ dos sucesos tales que $P(A)=0.5$, $P(A|B)=0.375$ y $P(B\cap A)=0.3$. Calcúlese la probabilidad de que:
a) Ocurra $B$.
b) Ocurra $B$ pero no $A$.
~ Despejar en la condicionada | condicionada sucesos
> En $P(A|B)=\frac{P(A\cap B)}{P(B)}$ se conocen dos de los tres números.
## a)
- $P(B)=\frac{0.3}{0.375}$.
= $0.8$
## b)
- $P(B\cap\overline A)=0.8-0.3$.
= $0.5$
! Multiplicar $0.3*0.375$ en lugar de dividir.
# 17.8.5
El consumo de combustible, en litros cada 100 kilómetros (l/100 km), de los vehículos nuevos matriculados en España se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica $\sigma=1.2$ l/100 km. Se toma una muestra aleatoria simple de tamaño 49.
a) Calcúlese el nivel de confianza con el que se ha obtenido el intervalo de confianza $(4.528;\,5.2)$ para $\mu$.
b) Supóngase ahora que $\mu=4.8$ l/100 km. Calcúlese la probabilidad de que la media de la muestra, $\overline X$, esté comprendida entre 4,5 y 5,1 l/100 km.
~ Consumo de los coches: nivel de confianza y media | intervalos media-muestral
> Del intervalo se saca el error, del error $z$ y de $z$ la confianza: el camino de siempre, al revés.
## a)
- $E=\frac{5.2-4.528}2=0.336$. $z=\frac{0.336}{1.2/7}=1.96$.
- $2*0.975-1$.
= El 95 %
## b)
- $\overline X\sim N\left(4.8;\,\frac{1.2}7\right)$ y $\frac{0.3}{1.2/7}=1.75$.
- $P(-1.75<=Z<=1.75)=2*0.9599-1$.
= $0.9198$
! Olvidar dividir la amplitud entre 2 en a).
`);
