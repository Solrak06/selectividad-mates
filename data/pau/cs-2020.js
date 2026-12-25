PAU('cs', String.raw`
# 20.3.1
Se considera el sistema de ecuaciones lineales dependiente del parámetro real $a$:
$$\begin{cases}x+ay=0\\x+2z=0\\x+ay+(a+1)z=a\end{cases}$$
Se pide:
a) Discuta el sistema en función de los valores del parámetro $a$.
b) Resuelva el sistema para $a=0$.
~ Discusión con parámetro | discusion sistemas
> La primera y la tercera ecuación empiezan igual: al restarlas queda $(a+1)z=a$.
## a)
- $|A|=\D{1 a 0;1 0 2;1 a a+1}=-a(a+1)$.
- Si $a=0$: $x=0$, $x+2z=0$ y $x+z=0$. Se cumplen con $x=z=0$ y cualquier $y$: rango 2 en las dos matrices.
- Si $a=-1$: $x-y=0$ y $x-y=-1$. Se contradicen.
= Determinado si $a\neq0$ y $a\neq-1$; indeterminado si $a=0$; incompatible si $a=-1$.
## b)
- $x=0$ y $z=0$; la $y$ no aparece en ninguna ecuación.
= $x=0$, $y=\lambda$, $z=0$
! Responder $x=y=z=0$: esa es solo una de las soluciones.
# 20.3.2
Se considera la función real de variable real definida por
$$f(x)=\frac{4x-x^3}{3x+x^2}+4$$
a) Calcule el dominio de la función y obtenga el valor que hay que asignar a $f(x)$ en $x=0$ para que la función anterior sea continua en este punto.
b) Obtenga las asíntotas de esta función en caso de que existan.
~ Una discontinuidad que se arregla y una asíntota oblicua | funciones continuidad limites
> Sacando $x$ factor común arriba y abajo, el problema de $x=0$ desaparece.
## a)
- $3x+x^2=x(3+x)$ se anula en 0 y en $-3$.
- Para $x\neq0$, $f(x)=\frac{4-x^2}{x+3}+4$, que en 0 tiende a $\frac43+4$.
= Dominio $\mathbb{R}-\{-3,0\}$; hay que asignar $f(0)=\frac{16}3$.
## b)
- En $x=-3$, $\frac{4-x^2}{x+3}$ tiene numerador $-5$ y denominador 0: límite infinito.
- División: $\frac{4-x^2}{x+3}=-x+3-\frac5{x+3}$. Con el 4 que se suma, $f(x)=-x+7-\frac5{x+3}$.
= Vertical $x=-3$ y oblicua $y=-x+7$.
! Dar $x=0$ como asíntota vertical: ahí el límite es un número.
%f 1 | (4-x^2)/(x+3)+4 | 7-x | -13 8 -12 32
# 20.3.3
Se considera la función real de variable real
$$f(x)=-x^4+x^3+2x^2$$
a) Determine la ecuación de la recta tangente a $f(x)$ en el punto de abscisa $x=-1$.
b) Obtenga el área del recinto acotado delimitado por la función $f(x)$ y el eje de abscisas para valores de $x>0$.
~ Tangente y área de un polinomio | derivadas areas
> Factorizar da los cortes con el eje, que son los límites de la integral.
## a)
- $f(-1)=-1-1+2=0$. $f'(x)=-4x^3+3x^2+4x$ y $f'(-1)=4+3-4=3$.
= $y=3x+3$
## b)
- $f(x)=-x^2(x^2-x-2)=-x^2(x-2)(x+1)$. Con $x>0$ solo corta en $x=2$, y entre 0 y 2 es positiva.
- $\int_0^2(-x^4+x^3+2x^2)\,dx=-\frac{32}5+4+\frac{16}3$.
= Área $=\frac{44}{15}\approx2.93$ u²
! Integrar desde $-1$: el enunciado pide solo la parte con $x>0$.
%f 0 | -x^4+x^3+2*x^2 | 3*x+3 | -2 2.6 -3 7
%f 1 | -x^4+x^3+2*x^2 | | -1.6 2.5 -1.4 3.6
%area 1 0 2 44/15
# 20.3.4
Una asociación de senderismo ha programado tres excursiones para el mismo fin de semana. El 40 % de los socios irá al nacimiento del río Cuervo, el 35 % a las Hoces del río Duratón y el resto al Cañón del río Lobos. La probabilidad de lluvia en cada una de estas zonas se estima en 0,5, 0,6 y 0,45, respectivamente. Elegido un socio al azar:
a) Calcule la probabilidad de que en su excursión no llueva.
b) Si en la excursión realizada por este socio ha llovido, ¿cuál es la probabilidad de que este socio haya ido al nacimiento del río Cuervo?
~ Tres excursiones y la lluvia | bayes condicionada
> «El resto» es el 25 %. Con la probabilidad total de lluvia salen los dos apartados.
## a)
- $P(\text{lluvia})=0.4*0.5+0.35*0.6+0.25*0.45=0.2+0.21+0.1125=0.5225$.
= $1-0.5225=0.4775$
## b)
- $\frac{0.4*0.5}{0.5225}=\frac{0.2}{0.5225}$.
= $\approx0.3828$
! Responder $0.5$ en b): es la probabilidad de lluvia si va al Cuervo, no al revés.
# 20.3.5
La publicidad de una marca de bolígrafos afirma que escriben 2 km. Para realizar un control de calidad, se considera que la longitud de escritura de estos bolígrafos puede aproximarse por una variable aleatoria con distribución normal de media $\mu$ km y desviación típica 0,5 km.
a) Obtenga el número mínimo de bolígrafos que deberían seleccionarse en una muestra aleatoria simple para que el error máximo cometido en la estimación de $\mu$ por la media muestral, sea como mucho 0,05 km con un nivel de confianza del 95,44 %.
b) Si la longitud media de escritura, $\mu$, es la anunciada en la publicidad, calcule la probabilidad de que, con una muestra de 16 bolígrafos elegidos al azar, se puedan escribir más de 30 km.
~ Control de calidad de bolígrafos | tamano media-muestral
> Escribir más de 30 km con 16 bolígrafos es que la media pase de $\frac{30}{16}=1.875$ km.
## a)
- $\frac{1+0.9544}2=0.9772$, que en la tabla es $z=2$.
- $2*\frac{0.5}{\sqrt n}<=0.05$, así que $\sqrt n>=20$.
= 400 bolígrafos
## b)
- $\overline X\sim N\left(2;\,\frac{0.5}4\right)=N(2;\,0.125)$.
- $P(\overline X>1.875)=P(Z>-1)=P(Z<1)$.
= $0.8413$
! Usar $z=1.96$: el nivel de confianza no es el 95 %, sino el 95,44 %.
# 20.4.1
Se considera la matriz $A$ dada por $A=\M{3 1 2;0 m 0;1 -1 2}$
a) Calcule el valor del parámetro real $m$ para que $A^2-5A=-4I$, siendo $I$ la matriz identidad.
b) Para $m=1$, indique si la matriz $A$ es invertible y, en caso afirmativo, calcule su inversa.
~ Una igualdad con $A^2$ y una inversa | matrices inversa
> Cada elemento da una condición para $m$, y el valor tiene que cumplirlas todas.
## a)
- $A^2=\M{11 m+1 10;0 m^2 0;5 -m-1 6}$ y $A^2-5A=\M{-4 m-4 0;0 m^2-5m 0;0 4-m -4}$.
- $m-4=0$ da $m=4$, y entonces $m^2-5m=16-20=-4$: se cumplen todas.
= $m=4$
## b)
- Por la segunda fila, $|A|=1*(6-2)=4\neq0$: es invertible.
= $A^{-1}=\frac14\M{2 -4 -2;0 4 0;-1 4 3}$
! Resolver solo $m^2-5m=-4$, que también da $m=1$: ese valor no cumple $m-4=0$.
# 20.4.2
La región del plano $S$ está definida por las siguientes expresiones:
$$x>=3,\quad0<=y<=15,\quad y-5+\frac x2>=0,\quad y-x<=10,\quad y+20>=2x$$
a) Determine las coordenadas de sus vértices y represente en el plano la región $S$.
b) Obtenga el valor máximo y el valor mínimo de la función $f(x,y)=x+y$ en esta región, indicando los puntos en los cuales se alcanzan estos valores.
~ Región con cinco vértices | pl
> Hay que cortar las rectas de dos en dos y quedarse solo con los puntos que cumplen todas las condiciones.
## a)
- $x=3$ corta a $y=5-\frac x2$ en $\left(3,\frac72\right)$ y a $y=x+10$ en $(3,13)$.
- $y=15$ corta a $y=x+10$ en $(5,15)$ y a $y=2x-20$ en $\left(\frac{35}2,15\right)$.
- $y=5-\frac x2$ y $y=2x-20$ se cortan justo en el eje, en $(10,0)$.
= Vértices $\left(3,\frac72\right)$, $(10,0)$, $\left(\frac{35}2,15\right)$, $(5,15)$ y $(3,13)$.
## b)
- $f\left(3,\frac72\right)=6.5$, $f(10,0)=10$, $f\left(\frac{35}2,15\right)=32.5$, $f(5,15)=20$ y $f(3,13)=16$.
= Máximo 32,5 en $\left(\frac{35}2,15\right)$ y mínimo 6,5 en $\left(3,\frac72\right)$.
! Dar como vértices cortes que quedan fuera, como $(0,5)$.
%op 17.5,15 x+y
# 20.4.3
Se considera la función real de variable real dada por la siguiente expresión:
$$f(x)=3(x+k)e^{-\frac x2}$$
a) Indique el dominio de la función y obtenga razonadamente el valor del parámetro real $k$ para que la tangente a la función en el punto de abscisa $x=1$ sea horizontal. Determine también la ecuación de la recta tangente a la función en dicho punto.
b) Para $k=1$, señale los intervalos de crecimiento y decrecimiento de $f(x)$.
~ Tangente horizontal con parámetro | derivadas monotonia funciones
> Tangente horizontal quiere decir $f'(1)=0$. La exponencial no se anula: decide el otro factor.
## a)
- No hay denominadores ni raíces: el dominio es $\mathbb{R}$.
- $f'(x)=3e^{-x/2}\left(1-\frac{x+k}2\right)$. En $x=1$: $1-\frac{1+k}2=0$, $k=1$.
- $f(1)=3*2*e^{-1/2}=\frac6{\sqrt e}$.
= Dominio $\mathbb{R}$, $k=1$ y tangente $y=\frac6{\sqrt e}\approx3.64$.
## b)
- $f'(x)=\frac32(1-x)e^{-x/2}$: positiva si $x<1$ y negativa si $x>1$.
= Crece en $(-\infty,1)$ y decrece en $(1,+\infty)$.
! Olvidar el $-\frac12$ al derivar $e^{-x/2}$.
%f 0 | 3*(x+1)*exp(-x/2) | 6/sqrt(exp(1)) | -2 9 -4 5
# 20.4.4
Un estudio sobre la obsolescencia programada en una marca de electrodomésticos reveló que la probabilidad de que un microondas se estropee durante el período de garantía es 0,02. Esta probabilidad se eleva a 0,05 para sus hornos eléctricos y se sabe que estos sucesos son independientes. Cuando el microondas se ha estropeado en el período de garantía, la marca amplía esta por dos años más. El 40 % de los clientes con garantía ampliada no conserva la factura de compra durante los dos años de ampliación.
a) Un cliente compra un horno y un microondas de esta marca. Obtenga la probabilidad de que se estropee al menos uno de ellos durante el período de garantía.
b) Un cliente ha comprado un microondas. Calcule la probabilidad de que se le estropee durante el período de garantía y conserve la factura durante los dos años de ampliación.
~ Averías y garantías | sucesos condicionada
> «Al menos uno» es lo contrario de «ninguno», y al ser independientes se multiplica.
## a)
- Ninguno se estropea: $0.98*0.95=0.931$.
= $1-0.931=0.069$
## b)
- De los que tienen garantía ampliada, conserva la factura el 60 %: $0.02*0.6$.
= $0.012$
! Sumar $0.02+0.05=0.07$: se cuenta dos veces que se estropeen los dos.
# 20.4.5
Determinado modelo de lavadora tiene un programa de lavado con un consumo de agua que puede aproximarse por una variable aleatoria con distribución normal cuya desviación típica es de 7 litros.
a) En una muestra aleatoria simple de 10 lavadoras los consumos de agua en un lavado con este programa fueron los siguientes: 40, 45, 38, 44, 41, 40, 35, 50, 40 y 37. Construya el intervalo de confianza al 90 % para estimar el consumo medio de agua de este modelo de lavadoras con dicho programa de lavado.
b) A partir de una muestra de 64 lavadoras elegidas al azar, se obtuvo un intervalo de confianza para la media con una longitud de 5 litros. Obtenga el nivel de confianza utilizado para construir el intervalo.
~ Consumo de agua: intervalo y nivel de confianza | intervalos
> La longitud del intervalo es el doble del error: 5 litros de longitud son 2,5 de error.
## a)
- $\overline x=\frac{410}{10}=41$. Al 90 %, $z=1.645$: $E=1.645*\frac7{\sqrt{10}}\approx3.64$.
= $(37.36;\,44.64)$ litros
## b)
- $z*\frac7{\sqrt{64}}=2.5$, luego $z=\frac{20}7\approx2.86$.
- $P(Z<=2.86)=0.9979$ y $2*0.9979-1=0.9958$.
= Un 99,58 %
! Igualar el error a 5: es la longitud entera.
# 20.5.1
Considere la matriz
$$A=\M{1 2 0;0 -1 0;0 0 2}$$
a) Calcule $A^2$ y $A^{10}$.
b) Calcule $(AA-3I)^{-1}$, donde $I$ es la matriz identidad de orden 3.
~ Potencias que se vuelven diagonales | potencias inversa matrices
> $A^2$ sale diagonal, y una matriz diagonal se eleva y se invierte elemento a elemento.
## a)
- $A^2=\M{1 0 0;0 1 0;0 0 4}$ y $A^{10}=(A^2)^5$, con $4^5=1024$.
= $A^2=\M{1 0 0;0 1 0;0 0 4}$ y $A^{10}=\M{1 0 0;0 1 0;0 0 1024}$
## b)
- $A^2-3I=\M{-2 0 0;0 -2 0;0 0 1}$: se invierte cada elemento de la diagonal.
= $\M{-1/2 0 0;0 -1/2 0;0 0 1}$
! Elevar $A$ a 10 elemento a elemento: solo vale con las diagonales, y $A$ no lo es.
# 20.5.2
Considere la región del plano $S$ definida por
$$x-y>=0,\quad y+2x<=8,\quad0<=y<=2$$
a) Represente la región $S$ y calcule las coordenadas de sus vértices.
b) Obtenga el valor máximo y el valor mínimo de la función $f(x,y)=4x-y$ en la región $S$, indicando los puntos en los cuales se alcanzan dichos valores.
~ Región y óptimos | pl
> La región es un trapecio: dos lados horizontales, $y=0$ e $y=2$, y dos rectas inclinadas.
## a)
- Con $y=0$: $x=0$ y $x=4$. Con $y=2$: $x=2$ y $x=3$.
= Vértices $(0,0)$, $(4,0)$, $(3,2)$ y $(2,2)$.
## b)
- $f(0,0)=0$, $f(4,0)=16$, $f(3,2)=10$ y $f(2,2)=6$.
= Máximo 16 en $(4,0)$ y mínimo 0 en $(0,0)$.
! Tomar $x-y>=0$ como la zona por encima de la recta: es la de debajo.
%op 4,0 4*x-y
# 20.5.3
Considere la función real de variable real
$$f(x)=2x^3+ax^2-1$$
a) Determine el valor del parámetro real $a$ para que el punto de abscisa $x=-1$ de la función $f(x)$ sea un máximo relativo.
b) Calcule los intervalos de crecimiento y decrecimiento de la función $f(x)$ para $a=1$.
~ Un máximo con parámetro | monotonia derivadas
> Que $f'(-1)=0$ no basta: hay que comprobar con $f''$ que es un máximo.
## a)
- $f'(x)=6x^2+2ax$ y $f'(-1)=6-2a=0$: $a=3$.
- $f''(x)=12x+6$ y $f''(-1)=-6<0$: es un máximo.
= $a=3$
## b)
- $f'(x)=6x^2+2x=2x(3x+1)$, que se anula en $x=-\frac13$ y $x=0$.
= Crece en $\left(-\infty,-\frac13\right)$ y $(0,+\infty)$; decrece en $\left(-\frac13,0\right)$.
! Usar $a=3$ en b): el apartado cambia el valor.
%f 0 | 2*x^3+3*x^2-1 | | -2.2 1.4 -3 3
# 20.5.4
En un festival de circo de verano el 70 % de los espectáculos son gratuitos y el resto de pago. El 60 % de los espectáculos gratuitos se realizan en las calles, mientras que de los de pago solo se realizan en la calle el 20 %. Si un visitante del festival, elegido al azar, decide ir a un espectáculo, calcule la probabilidad de que:
a) El espectáculo sea gratuito y no se realice en la calle.
b) El espectáculo se realice en la calle.
~ Un festival de circo | bayes condicionada
> Dos ramas, gratuito y de pago, y en cada una la calle.
## a)
- $0.7*0.4$.
= $0.28$
## b)
- $0.7*0.6+0.3*0.2=0.42+0.06$.
= $0.48$
! Sumar $0.6+0.2$ sin pesar cada grupo por su tamaño.
# 20.5.5
El salario medio bruto mensual en España en 2019 se puede aproximar por una distribución normal con $\sigma=900$ euros.
a) Determine el tamaño mínimo que debe tener una muestra aleatoria simple para que el error máximo cometido en la estimación de $\mu$ por la media muestral, $\overline X$, sea a lo sumo de 200 euros, con un nivel de confianza del 95 %.
b) Suponga que $\mu=1889$ euros. Calcule la probabilidad de que al tomar una muestra aleatoria simple de 64 individuos, la media muestral, $\overline X$, sea mayor que 1900 euros.
~ Salario medio: tamaño y media muestral | tamano media-muestral
> 11 euros son poca cosa al lado de la desviación de la media, 112,5: la probabilidad queda cerca de la mitad.
## a)
- $1.96*\frac{900}{\sqrt n}<=200$, así que $\sqrt n>=8.82$ y $n>=77.79$.
= 78 personas
## b)
- $\overline X\sim N\left(1889;\,\frac{900}8\right)=N(1889;\,112.5)$.
- $P(\overline X>1900)=P(Z>0.10)=1-0.5398$.
= $0.4602$
! Redondear 77,79 a 77: el tamaño se redondea siempre hacia arriba.
# 20.6.1
Considere el sistema de ecuaciones lineales dependiente del parámetro $a\in\mathbb{R}$:
$$\begin{cases}3x+2y+z=2a\\2x+ay+2z=3\\-x-y-z=2\end{cases}$$
a) Discuta el sistema para los diferentes valores de $a$.
b) Resuelva el sistema para $a=0$.
~ Discusión con parámetro | discusion sistemas
> En el valor que anula el determinante, compara la segunda ecuación con la tercera.
## a)
- $|A|=\D{3 2 1;2 a 2;-1 -1 -1}=4-2a$.
- Si $a=2$: la segunda dice $x+y+z=\frac32$ y la tercera, $x+y+z=-2$. Se contradicen.
= Determinado si $a\neq2$; incompatible si $a=2$.
## b)
- $2x+2z=3$, así que $x+z=\frac32$; en la tercera, $y=-2-\frac32=-\frac72$.
- $3x+z=7$. Al restar $x+z=\frac32$: $2x=\frac{11}2$.
= $x=\frac{11}4$, $y=-\frac72$, $z=-\frac54$
! Decir que con $a=2$ es indeterminado sin mirar los términos independientes.
# 20.6.2
Dada la función real de variable real:
$$f(x)=ax^3-x^2-x+a$$
a) Determine el valor del parámetro real $a$ para que haya un punto de inflexión en $x=1$.
b) Para $a=2$, calcule el área del recinto acotado por la gráfica de $f(x)$, el eje de abscisas y las rectas $x=0$ y $x=1$.
~ Inflexión con parámetro y área | curvatura areas
> Antes de integrar hay que asegurarse de que la función no corta al eje entre 0 y 1.
## a)
- $f''(x)=6ax-2$ y $f''(1)=6a-2=0$.
- Con $a=\frac13$, $f''(x)=2x-2$, que cambia de signo en $x=1$.
= $a=\frac13$
## b)
- $f(x)=2x^3-x^2-x+2$. En $[0,1]$, $x^2+x<=2$ y $2x^3>=0$: $f(x)>=0$, y no toca el eje.
- $\int_0^1f(x)\,dx=\frac12-\frac13-\frac12+2$.
= Área $=\frac53\approx1.67$ u²
! Olvidar el término $a$ del final, que también vale 2.
%f 1 | 2*x^3-x^2-x+2 | | -1.3 1.7 -.7 4
%area 1 0 1 5/3
# 20.6.3
Considere la función real de variable real definida por:
$$f(x)=\begin{cases}\dfrac{x^2-4x+3}{x^2-1}&\text{si }x>1\\-x^2&\text{si }x<=1\end{cases}$$
a) Calcule $\displaystyle\lim_{x->1}f(x)$. ¿Es la función $f(x)$ continua en todo su dominio?
b) Calcule las asíntotas de $f(x)$.
~ Continuidad y asíntotas de una función a trozos | continuidad limites
> Los ceros del denominador, $\pm1$, no dan asíntota: uno se simplifica y el otro queda fuera del trozo.
## a)
- Por la derecha, $\frac{(x-1)(x-3)}{(x-1)(x+1)}=\frac{x-3}{x+1}->-1$. Por la izquierda, $-x^2->-1$.
- $f(1)=-1$. Para $x>1$ el denominador no se anula.
= El límite es $-1$ y $f$ es continua en todo $\mathbb{R}$.
## b)
- Hacia $+\infty$, $\frac{x-3}{x+1}->1$. Hacia $-\infty$, $-x^2$ es una parábola y no tiene.
= Solo la horizontal $y=1$, cuando $x->+\infty$.
! Dar $x=1$ como asíntota vertical porque anula el denominador.
%f 0 | -x^2 ; -9 ; 1 & (x-3)/(x+1) ; 1 ; 60 | | -2.4 9 -5 2
# 20.6.4
En un kiosco de prensa del aeropuerto de Madrid el 40 % de las ventas son periódicos y el resto revistas. Un 90 % de las publicaciones están en castellano. Además se sabe que un 8 % del total de las publicaciones son revistas en otro idioma. Calcule la probabilidad de que una publicación elegida al azar:
a) Sea un periódico, dado que está publicado en otro idioma distinto del castellano.
b) Sea un periódico o esté publicado en otro idioma distinto del castellano.
~ Un kiosco: tabla de doble entrada | sucesos condicionada
> Todos los datos son partes del total: caben en una tabla con periódicos y revistas en las filas y los idiomas en las columnas.
## a)
- En otro idioma está el 10 %. De ese 10 %, el 8 % son revistas y el 2 % restante, periódicos.
- $\frac{0.02}{0.10}$.
= $0.2$
## b)
- $0.40+0.10-0.02$.
= $0.48$
! Leer «un 8 % del total son revistas en otro idioma» como una condicionada: es una intersección.
# 20.6.5
Se estima que el coste medio anual de la cesta de la compra de una familia tipo se puede aproximar por una distribución normal de media $\mu$ y desviación típica $\sigma=500$.
a) Se ha analizado el consumo de 100 familias tipo, obteniéndose un coste medio estimado de 5100 euros anuales. Calcule un intervalo de confianza al 90 % para la media $\mu$.
b) A partir de una muestra de 36 familias tipo, se ha obtenido un intervalo de confianza para $\mu$ con un error de estimación de 160 euros. Determine el nivel de confianza utilizado para construir el intervalo.
~ Cesta de la compra: intervalo y nivel de confianza | intervalos
> En b) la incógnita es $z$: se despeja del error y se busca en la tabla.
## a)
- $E=1.645*\frac{500}{10}=82.25$.
= $(5017.75;\,5182.25)$ euros
## b)
- $z*\frac{500}6=160$, luego $z=1.92$.
- $P(Z<=1.92)=0.9726$ y $2*0.9726-1=0.9452$.
= Un 94,52 %
! Responder 97,26 %: falta quitar la otra cola.
# 20.1.1
Se consideran las matrices
$$A=\M{a 1;b 2},\quad I=\M{1 0;0 1},\quad B=\M{1 1;1 1}$$
a) Calcule los valores de $a$ y de $b$ para que se verifique $A^2=2I$.
b) Para $a=0$ y $b=2$, determine la matriz $X$ tal que $XA=B-X$.
~ Una ecuación con $A^2$ y otra con $X$ | matrices ecmatriciales
> En b), al juntar las $X$ aparece $X(A+I)$: la identidad no se puede olvidar.
## a)
- $A^2=\M{a^2+b a+2;ab+2b b+4}$, que tiene que ser $\M{2 0;0 2}$.
- $a+2=0$ da $a=-2$ y $b+4=2$ da $b=-2$. Comprobación: $4-2=2$ y $4-4=0$.
= $a=-2$ y $b=-2$
## b)
- $XA+X=B$, es decir, $X(A+I)=B$ y $X=B(A+I)^{-1}$.
- $A+I=\M{1 1;2 3}$ y su inversa es $\M{3 -1;-2 1}$.
= $X=\M{1 0;1 0}$
! Escribir $X(A+1)$, o poner la inversa a la izquierda de $B$.
# 20.1.2
Se considera la función real de variable real $f(x)$ definida por
$$f(x)=\begin{cases}-x+a&\text{si }x<-8\\\sqrt[3]x&\text{si }-8<=x<1\\\ln x&\text{si }x>=1\end{cases}$$
donde $\ln$ denota el logaritmo neperiano y $a\in\mathbb{R}$. Se pide:
a) Proporcionar el valor del parámetro $a$ para que la función anterior sea continua en el punto de abscisa $x=-8$ y analizar la continuidad de la función en el resto de los puntos de su dominio.
b) Obtener la recta tangente a la función en el punto $x=e$ y estudiar el crecimiento/decrecimiento de esta recta. Justifique su respuesta.
~ Tres trozos: continuidad y tangente | continuidad derivadas
> Hay dos uniones, en $-8$ y en 1, y el parámetro solo puede arreglar la primera.
## a)
- En $x=-8$: $8+a$ por la izquierda y $\sqrt[3]{-8}=-2$ por la derecha. $a=-10$.
- En $x=1$: $\sqrt[3]1=1$ por la izquierda y $\ln1=0$ por la derecha: hay un salto.
= $a=-10$; con ese valor es continua en $\mathbb{R}-\{1\}$, y en $x=1$ tiene un salto finito.
## b)
- $x=e$ está en el tercer trozo: $f(e)=1$ y $f'(e)=\frac1e$.
- $y-1=\frac1e(x-e)$.
= $y=\frac xe$, creciente en todo $\mathbb{R}$ porque su pendiente $\frac1e$ es positiva.
! Decir que $\sqrt[3]{-8}$ no existe: con índice impar, sí.
%f 0 | -x-10 ; -20 ; -8 & cbrt(x) ; -8 ; .9999 & ln(x) ; 1 ; 60 | | -13 7 -4 4
%f 1 | cbrt(x) ; -8 ; .9999 & ln(x) ; 1 ; 60 | x/exp(1) | -2 7 -2 3
# 20.1.4
En una tienda en periodo de rebajas, el 80 % de las ventas son de ropa y el 20 % restante son complementos de moda. De las ventas que se realizan en la campaña, el 20 % de las ventas de ropa son devueltas, mientras que solo se devuelven el 10 % de los complementos. Si una de las ventas es elegida al azar, calcule la probabilidad de que la venta:
a) Sea una prenda de ropa y sea devuelta.
b) Sea devuelta.
~ Devoluciones en rebajas | bayes condicionada
> a) es una de las dos ramas de b).
## a)
- $0.8*0.2$.
= $0.16$
## b)
- $0.16+0.2*0.1=0.16+0.02$.
= $0.18$
! Hacer la media de 20 % y 10 %: se vende mucha más ropa que complementos.
# 20.1.3
Dada la curva
$$f(x)=x^2+4x-5$$
a) Halle el punto en el que la recta tangente a la curva es paralela a la recta $y-6x+1=0$, indicando su abscisa y ordenada.
b) Calcule el área del recinto acotado del plano limitado por las gráficas de $f(x)$ y $g(x)=-x^2+4x+3$.
~ Tangente paralela y área entre parábolas | derivadas areas
> Paralela quiere decir de la misma pendiente. Primero hay que despejar $y$ en la recta para verla.
## a)
- $y=6x-1$ tiene pendiente 6. $f'(x)=2x+4=6$ da $x=1$, y $f(1)=0$.
= $(1,0)$
## b)
- $x^2+4x-5=-x^2+4x+3$ da $2x^2=8$, $x=\pm2$. En $x=0$, $g(0)=3>f(0)=-5$.
- $\int_{-2}^2(8-2x^2)\,dx=2\left(16-\frac{16}3\right)$.
= Área $=\frac{64}3\approx21.33$ u²
! Restar $f-g$: sale negativo, porque $g$ está por encima.
%f 1 | -x^2+4*x+3 | x^2+4*x-5 | -4.2 4.2 -10 9
%area 1 -2 2 64/3
# 20.1.5
La cantidad de principio activo en las pastillas de una determinada marca de detergente puede aproximarse por una variable aleatoria con distribución normal de media $\mu$ mg y varianza 0,09 mg².
a) Si una muestra aleatoria simple de 400 pastillas proporcionó una cantidad media de principio activo de 13 mg, halle un intervalo de confianza al 99 % para la media poblacional.
b) Determine el tamaño muestral mínimo para que el error máximo cometido en la estimación de $\mu$ por la media muestral sea menor de 0,05 mg con un nivel de confianza del 98 %.
~ Pastillas de detergente: intervalo y tamaño | intervalos tamano
> El dato es la varianza: $\sigma=\sqrt{0.09}=0.3$.
## a)
- Al 99 %, $z=2.575$: $E=2.575*\frac{0.3}{20}\approx0.0386$.
= $(12.9614;\,13.0386)$ mg
## b)
- Al 98 %, $z=2.33$: $2.33*\frac{0.3}{\sqrt n}<0.05$, así que $\sqrt n>13.98$ y $n>195.44$.
- Con un valor más fino, $z=2.326$, saldrían 195: depende de los decimales que se tomen de la tabla.
= 196 pastillas
! Usar 0,09 como desviación típica.
# 20.2.1
Dadas las matrices
$$A=\M{1 0 2;0 2 1},\quad B=\M{1 0 m;0 1 1;m-1 0 1},\quad C=\M{3 1;0 2;4 3}$$
a) Proporcione el valor de $m$ para que $A*B=C^t$.
b) Para $m=0$ calcule $B^{-1}$.
~ Producto, traspuesta e inversa | matrices inversa
> $C$ es $3\times2$ y $AB$ es $2\times3$: por eso hace falta la traspuesta.
## a)
- $AB=\M{2m-1 0 m+2;m-1 2 3}$ y $C^t=\M{3 0 4;1 2 3}$.
- $2m-1=3$, $m+2=4$ y $m-1=1$ dan las tres $m=2$.
= $m=2$
## b)
- $B=\M{1 0 0;0 1 1;-1 0 1}$, con $|B|=1$. Traspuesta de los adjuntos, entre 1.
= $B^{-1}=\M{1 0 0;-1 1 -1;1 0 1}$
! Quedarse con el valor de una sola igualdad sin comprobar las demás.
# 20.2.2
Dado el sistema de ecuaciones
$$\begin{cases}x+ay+z=6\\2x-y+z=a-1\\-x+y+z=2\end{cases}$$
a) Discuta el sistema para los distintos valores de $a\in\mathbb{R}$.
b) Resuelva el sistema de ecuaciones para $a=2$.
~ Discusión con un valor fraccionario | discusion sistemas
> El valor delicado es $-\frac13$: no hay que asustarse por la fracción, se sustituye igual.
## a)
- $|A|=\D{1 a 1;2 -1 1;-1 1 1}=-3a-1$.
- Si $a=-\frac13$, con las columnas de $x$, de $y$ y de los términos: $\D{1 -1/3 6;2 -1 -4/3;-1 1 2}=\frac{56}9\neq0$. La ampliada tiene rango 3 y $A$, rango 2.
= Determinado si $a\neq-\frac13$; incompatible si $a=-\frac13$.
## b)
- $x+2y+z=6$, $2x-y+z=1$ y $-x+y+z=2$. Restando la tercera a las otras: $2x+y=4$ y $3x-2y=-1$.
- $y=4-2x$ y $7x=7$.
= $x=1$, $y=2$, $z=1$
! Olvidar que el término independiente de la segunda ecuación también cambia con $a$.
# 20.2.3
Se considera la función real de variable real definida por:
$$f(x)=\sqrt2\,xe^{-x^2}$$
a) Determine los intervalos de crecimiento y decrecimiento de la función y calcule $\displaystyle\lim_{x->-\infty}f(x)$.
b) Halle el área del recinto acotado del plano delimitado por la gráfica de la función, el eje de abscisas y las rectas $x=-1$ y $x=1$.
~ Una función impar: monotonía y área | monotonia limites areas
> $f(-x)=-f(x)$: la mitad izquierda está bajo el eje y la derecha, encima. Son dos áreas iguales.
## a)
- $f'(x)=\sqrt2\,e^{-x^2}(1-2x^2)$, que se anula en $x=\pm\frac{\sqrt2}2$.
- En $-\infty$, $e^{x^2}$ crece mucho más que $x$: el límite de $\frac{\sqrt2\,x}{e^{x^2}}$ es 0.
= Crece en $\left(-\frac{\sqrt2}2,\frac{\sqrt2}2\right)$ y decrece en $\left(-\infty,-\frac{\sqrt2}2\right)$ y $\left(\frac{\sqrt2}2,+\infty\right)$; el límite es 0.
## b)
- $\int_0^1\sqrt2\,xe^{-x^2}\,dx=\left[-\frac{\sqrt2}2e^{-x^2}\right]_0^1=\frac{\sqrt2}2\left(1-\frac1e\right)$.
- El área es el doble.
= $\sqrt2\left(1-\frac1e\right)\approx0.894$ u²
! Integrar de $-1$ a 1 de una vez: da 0.
%f 0 | sqrt(2)*x*exp(-x^2) | | -3 3 -1 1
%f 1 | sqrt(2)*x*exp(-x^2) | | -2 2 -1 1
%area 1 -1 0 -sqrt(2)/2*(1-exp(-1))
%area 1 0 1 sqrt(2)/2*(1-exp(-1))
# 20.2.4
Se lanza un dado para decidir el número de veces que se lanza una moneda.
a) Obtenga la probabilidad de no observar ninguna cruz.
b) Dado que no se observó ninguna cruz, ¿cuál es la probabilidad de haber lanzado la moneda 2 veces?
~ Un dado que decide las monedas | bayes condicionada
> Si el dado saca $k$, no ver ninguna cruz es sacar $k$ caras: $\left(\frac12\right)^k$. Son seis ramas.
## a)
- $\frac16\left(\frac12+\frac14+\frac18+\frac1{16}+\frac1{32}+\frac1{64}\right)=\frac16*\frac{63}{64}$.
= $\frac{21}{128}\approx0.1641$
## b)
- $\frac{\frac16*\frac14}{\frac{21}{128}}=\frac1{24}*\frac{128}{21}$.
= $\frac{16}{63}\approx0.2540$
! Responder $\frac16$ en b): haber visto solo caras hace más probables los lanzamientos cortos.
# 20.2.5
En verano, en Madrid, se instalan puestos callejeros de venta de melones y sandías. Se sabe que el peso de las sandías puede aproximarse por una variable con distribución normal de media $\mu$ y desviación típica $\sigma=450$ g.
a) Si se toma una muestra de 25 sandías y se obtiene una media muestral de $\overline X=2700$ g, calcule un intervalo de confianza al 95 % para la media poblacional.
b) Si el peso medio de las sandías es $\mu=3000$ g, calcule la probabilidad de que el peso medio de una muestra de cuatro sandías escogidas al azar esté entre 3000 g y 3450 g.
~ Peso de las sandías: intervalo y media muestral | intervalos media-muestral
> Con cuatro sandías la desviación de la media es la mitad: $\frac{450}2=225$.
## a)
- $E=1.96*\frac{450}5=176.4$.
= $(2523.6;\,2876.4)$ g
## b)
- $\overline X\sim N(3000;\,225)$: $P(0<Z<2)=0.9772-0.5$.
= $0.4772$
! Tipificar con 450: 3450 quedaría a una desviación en vez de a dos.
# 20.7.1
Dada la matriz $A=\M{2 5a;a 3}$ con $a\in\mathbb{R}$.
a) Determine los valores del parámetro $a$ para los que se verifica la igualdad $A^2-5A=-I$, donde $I$ es la matriz identidad.
b) Calcule $A^{-1}$ para $a=-1$.
~ Una igualdad matricial y la inversa que esconde | matrices inversa
> Si $A^2-5A=-I$, entonces $A(5I-A)=I$: la inversa es $5I-A$, sin más cuentas.
## a)
- $A^2=\M{4+5a^2 25a;5a 5a^2+9}$ y $A^2-5A=\M{5a^2-6 0;0 5a^2-6}$.
- $5a^2-6=-1$, luego $a^2=1$.
= $a=1$ y $a=-1$
## b)
- $a=-1$ cumple a): $A^{-1}=5I-A=\M{5 0;0 5}-\M{2 -5;-1 3}$.
= $A^{-1}=\M{3 5;1 2}$
! Dejarse $a=-1$ al sacar la raíz de $a^2=1$.
# 20.7.2
Un vivero elabora dos tipos de sustratos. Para elaborar 1 m³ del tipo $A$ necesita 60 kg de tierra vegetal y 30 horas de trabajo. Para elaborar 1 m³ del tipo $B$ necesita 50 kg de tierra vegetal y 50 horas de trabajo. El vivero dispone como máximo de 21000 kg de tierra vegetal y 15000 horas de trabajo. Además, la cantidad de metros cúbicos que elabora de tipo $A$ debe ser como mucho cinco veces la cantidad de tipo $B$. Por la venta de cada metro cúbico de tipo $A$ obtiene un beneficio de 50 € y 60 € por cada metro cúbico de tipo $B$.
a) Represente la región del plano determinada por las restricciones anteriores y determine las coordenadas de sus vértices.
b) Determine cuántos metros cúbicos de cada tipo deben elaborarse para, respetando las restricciones anteriores, maximizar el beneficio. Obtenga el valor del beneficio máximo.
~ Sustratos de un vivero: beneficio máximo | pl
> Conviene simplificar antes de dibujar: $6x+5y<=2100$ y $3x+5y<=1500$.
## a)
- $x$, $y$: metros cúbicos de $A$ y de $B$. $60x+50y<=21000$, $30x+50y<=15000$, $x<=5y$, $x,y>=0$.
- Tierra y trabajo: $3x=600$, $(200,180)$. Tierra y $x=5y$: $35y=2100$, $(300,60)$. Con $x=0$: $(0,0)$ y $(0,300)$.
= Vértices $(0,0)$, $(300,60)$, $(200,180)$ y $(0,300)$.
## b)
- $B(x,y)=50x+60y$: $0$, $18600$, $20800$ y $18000$.
= 200 m³ de $A$ y 180 m³ de $B$, con un beneficio de 20800 €.
! Escribir $y<=5x$: es $A$ la que puede llegar a cinco veces $B$.
%op 200,180 50*x+60*y
# 20.7.3
Se considera la función real de variable real
$$f(x)=\begin{cases}\dfrac{6x}{2x^2+1}&\text{si }x<1\\2m+\ln x&\text{si }x>=1\end{cases}$$
a) Estudie los valores del parámetro $m\in\mathbb{R}$ para que $f(x)$ sea continua en $x=1$ y calcule la derivada de la función para $x<1$.
b) Halle el área de la región del plano limitada por la curva $y=f(x)$, las rectas $x=-1$ y $x=0$ y el eje $OX$.
~ Continuidad, derivada y un área con logaritmo | continuidad derivadas areas
> Arriba está casi la derivada de abajo: $4x$ y $6x$ solo se diferencian en un número.
## a)
- Por la izquierda, $\frac63=2$; por la derecha, $2m+0$. $m=1$.
- $f'(x)=\frac{6(2x^2+1)-6x*4x}{(2x^2+1)^2}$.
= $m=1$ y $f'(x)=\frac{6-12x^2}{(2x^2+1)^2}$ para $x<1$.
## b)
- $\int\frac{6x}{2x^2+1}\,dx=\frac32\ln(2x^2+1)$. Entre $-1$ y 0 la función es negativa.
- $\left|0-\frac32\ln3\right|$.
= Área $=\frac32\ln3\approx1.648$ u²
! Dar un área negativa por no tomar el valor absoluto.
%f 1 | 6*x/(2*x^2+1) ; -30 ; 1 & 2+ln(x) ; 1 ; 60 | | -3 4 -2.8 4
%area 1 -1 0 -1.5*ln(3)
# 20.7.4
Sean $A$ y $B$ sucesos de un experimento aleatorio tales que: $P(A|B)=\frac14$, $P(B)=\frac16$ y $P(A)=\frac23$. Calcule:
a) $P(A\cup\overline B)$.
b) $P((\overline A\cap B)\cup(\overline B\cap A))$.
Nota: $\overline S$ denota el suceso complementario del suceso $S$.
~ Sucesos con contrarios | sucesos condicionada
> Un dibujo con dos círculos ayuda: b) es «que ocurra uno solo de los dos».
## a)
- $P(A\cap B)=\frac14*\frac16=\frac1{24}$.
- Lo contrario de $A\cup\overline B$ es $\overline A\cap B$, con probabilidad $\frac16-\frac1{24}=\frac18$.
= $\frac78$
## b)
- $\overline A\cap B$ y $\overline B\cap A$ no se solapan: $\frac18+\left(\frac23-\frac1{24}\right)=\frac18+\frac58$.
= $\frac34$
! Calcular $P(\overline A\cap B)$ como $P(\overline A)*P(B)$: no son independientes.
# 20.7.5
El peso de una patata, en gramos (g), de una remesa que llega a un mercado se puede aproximar por una variable aleatoria $X$ con distribución normal de media $\mu$ y desviación típica $\sigma=60$ g.
a) Determine el tamaño mínimo que debe tener una muestra aleatoria simple para que el error máximo cometido en la estimación de $\mu$ sea menor que 20 g, con un nivel de confianza del 95 %.
b) Suponiendo que se selecciona una muestra aleatoria simple de tamaño $n=100$, calcule el valor de la media $\mu$ para que $P(\overline X<=220)=0.9940$.
~ Peso de las patatas: tamaño y media desconocida | tamano media-muestral
> En b) la tabla se lee al revés: se busca 0,9940 dentro y se saca $z$.
## a)
- $1.96*\frac{60}{\sqrt n}<20$, así que $\sqrt n>5.88$ y $n>34.57$.
= 35 patatas
## b)
- $\overline X\sim N\left(\mu;\,\frac{60}{10}\right)=N(\mu;\,6)$ y $P(Z<=2.51)=0.9940$.
- $\frac{220-\mu}6=2.51$, luego $\mu=220-15.06$.
= $\mu=204.94$ g
! Sumar en vez de restar: si casi todas quedan por debajo de 220, la media es menor.
# 20.8.1
Se considera el sistema de ecuaciones lineales dependiente del parámetro $a\in\mathbb{R}$:
$$\begin{cases}x-ay=1\\ax-4y-z=2\\2x+ay-z=a-4\end{cases}$$
a) Discuta el sistema para los diferentes valores de $a$.
b) Resuelva el sistema para $a=3$.
~ Discusión con dos valores especiales | discusion sistemas
> Restar la segunda y la tercera ecuación quita la $z$ y deja una comparación directa con la primera.
## a)
- $|A|=\D{1 -a 0;a -4 -1;2 a -1}=-a^2+3a+4=-(a-4)(a+1)$.
- Si $a=4$: segunda menos tercera, $2x-8y=2$, que es el doble de la primera. Rango 2 en las dos matrices.
- Si $a=-1$: tercera menos segunda, $3x+3y=-7$, y la primera es $x+y=1$. Se contradicen.
= Determinado si $a\neq4$ y $a\neq-1$; indeterminado si $a=4$; incompatible si $a=-1$.
## b)
- $x-3y=1$, $3x-4y-z=2$ y $2x+3y-z=-1$. Segunda menos tercera: $x-7y=3$.
- Al restar, $4y=-2$ e $y=-\frac12$. Después, $x=-\frac12$ y $z=3x-4y-2$.
= $x=-\frac12$, $y=-\frac12$, $z=-\frac32$
! Equivocar los signos de $-a^2+3a+4=0$ y dar las raíces cambiadas.
# 20.8.2
Se considera la función real de variable real definida por
$$f(x)=\frac{ax^2-3}{x^2-5}$$
a) Calcule el valor del parámetro $a\in\mathbb{R}$ para que $f(x)$ tenga una asíntota horizontal en $y=-1$.
b) Para $a=1$, halle los intervalos de crecimiento y decrecimiento de $f(x)$ y los extremos relativos, si existen.
~ Asíntota con parámetro y monotonía | limites monotonia
> Con el mismo grado arriba y abajo, la horizontal es el cociente de los coeficientes principales.
## a)
- $\lim_{x->\infty}\frac{ax^2-3}{x^2-5}=a$.
= $a=-1$
## b)
- El dominio no incluye $\pm\sqrt5$. $f'(x)=\frac{2x(x^2-5)-2x(x^2-3)}{(x^2-5)^2}=\frac{-4x}{(x^2-5)^2}$.
- Es positiva si $x<0$ y negativa si $x>0$. $f(0)=\frac35$.
= Crece en $(-\infty,-\sqrt5)$ y $(-\sqrt5,0)$; decrece en $(0,\sqrt5)$ y $(\sqrt5,+\infty)$. Máximo relativo en $\left(0,\frac35\right)$.
! Decir que crece en $(-\infty,0)$ entero, saltándose $-\sqrt5$.
%f 1 | (x^2-3)/(x^2-5) | 1 | -7 7 -6 7
# 20.8.3
Dada la función real de variable real
$$f(x)=e^{2x}+x$$
a) Determine la ecuación de la recta tangente a $f(x)$ en $x=0$.
b) Calcule
$$\int_0^1f(x)\,dx$$
~ Tangente e integral de una exponencial | derivadas definida
> Al derivar $e^{2x}$ aparece un 2; al integrarla, se divide entre 2.
## a)
- $f(0)=1$ y $f'(x)=2e^{2x}+1$, con $f'(0)=3$.
= $y=3x+1$
## b)
- $\left[\frac{e^{2x}}2+\frac{x^2}2\right]_0^1=\frac{e^2}2+\frac12-\frac12$.
= $\frac{e^2}2\approx3.69$
! Olvidar restar el valor en 0: $e^0=1$, no 0.
%f 0 | exp(2*x)+x | 3*x+1 | -2 1.2 -3 9
# 20.8.4
En un instituto se decide que los alumnos y alumnas solo pueden utilizar un único color (azul o negro) al realizar los exámenes. Dos de cada tres exámenes están escritos en azul. La probabilidad de que un examen escrito en azul sea de una alumna es de 0,7. La probabilidad de que un examen esté escrito en negro y sea de un alumno es 0,2. Se elige un examen al azar. Determine la probabilidad de que
a) Sea el examen de un alumno.
b) Sabiendo que está escrito en negro, sea de un alumno.
~ Exámenes en azul y en negro | condicionada bayes
> De los dos datos, el 0,7 es una condicionada y el 0,2 ya es una intersección: no se multiplica otra vez.
## a)
- En azul y de un alumno: $\frac23*0.3=0.2$. En negro y de un alumno: $0.2$.
= $0.4$
## b)
- $\frac{0.2}{1/3}$.
= $0.6$
! Multiplicar $\frac13*0.2$: el 0,2 ya incluye que está en negro.
# 20.8.5
Una persona se ha propuesto salir a caminar todos los días realizando el mismo recorrido y cronometrando el tiempo que tarda en completarlo. El tiempo que está caminando por este recorrido puede aproximarse por una variable aleatoria con distribución normal cuya desviación típica es 10 minutos.
a) Utilizando la información de una muestra aleatoria simple, se ha obtenido el intervalo de confianza $(26.9;\,37.1)$, expresado en minutos, para estimar el tiempo medio que tarda en realizar el recorrido, $\mu$, con un nivel de confianza del 98,92 %. Obtenga el tamaño de la muestra elegida y el valor de la media muestral.
b) Si el tiempo medio para completar el recorrido es $\mu=30$ minutos, calcule la probabilidad de que, en una muestra de 16 días elegidos al azar, esta persona tarde entre 25 y 35 minutos de media para completar el recorrido.
~ Un paseo diario: del intervalo a la muestra | intervalos tamano media-muestral
> El centro del intervalo es la media muestral y la mitad de su anchura, el error.
## a)
- $\overline x=\frac{26.9+37.1}2=32$ y $E=\frac{37.1-26.9}2=5.1$.
- $\frac{1+0.9892}2=0.9946$, que corresponde a $z=2.55$. $2.55*\frac{10}{\sqrt n}=5.1$ da $\sqrt n=5$.
= 25 días, con una media de 32 minutos.
## b)
- $\overline X\sim N\left(30;\,\frac{10}4\right)=N(30;\,2.5)$.
- $P(-2<Z<2)=2*0.9772-1$.
= $0.9544$
! Buscar 0,9892 directamente en la tabla: hay que repartir el 1,08 % entre las dos colas.
`);
