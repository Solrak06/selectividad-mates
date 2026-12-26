PAU('mat', String.raw`
# 1.19.7
Dadas las matrices $A=\M{14 0 10;0 7 5;3 4 5\alpha}$, $X=\M{x;y;z}$ y $B=\M{2;37/2;11}$, se pide:
a) (1,25 puntos) Discutir el rango de la matriz $A$, en función de los valores del parámetro $\alpha$.
b) (0,75 puntos) Para $\alpha=0$, calcular, si es posible, $A^{-1}$.
c) (0,5 puntos) Resolver, si es posible, el sistema $AX=B$, en el caso $\alpha=1$.
~ Rango, inversa y un sistema con infinitas soluciones | rango inversa sistemas
> Las dos primeras filas no son proporcionales: el rango nunca baja de 2.
## a)
- $|A|=14(35\alpha-20)+10(0-21)=490\alpha-490$.
= Rango 3 si $\alpha\neq1$ y rango 2 si $\alpha=1$.
## b)
- Con $\alpha=0$, $|A|=-490\neq0$: tiene inversa. La traspuesta de los adjuntos, entre $-490$.
= $A^{-1}=\frac1{490}\M{20 -40 70;-15 30 70;21 56 -98}$
## c)
- De las dos primeras filas, $14x+10z=2$ y $7y+5z=\frac{37}2$.
- La tercera se cumple: $3x+4y+5z=\frac{3-15z+74-20z}7+5z=11$.
= $x=\frac{1-5\lambda}7$, $y=\frac{37-10\lambda}{14}$, $z=\lambda$
! Dar el sistema por imposible porque el determinante es 0: hay que comprobar la tercera ecuación.
# 2.19.7
Se consideran los vectores $\vec u=(-1,2,3)$, $\vec v=(2,0,-1)$ y el punto $A(-4,4,7)$. Se pide:
a) (1 punto) Determinar un vector $\vec{w_1}$ que sea ortogonal a $\vec u$ y $\vec v$, unitario y con tercera coordenada negativa.
b) (0,75 puntos) Hallar un vector no nulo $\vec{w_2}$ que sea combinación lineal de $\vec u$ y $\vec v$ y ortogonal a $\vec v$.
c) (0,75 puntos) Determinar los vértices del paralelogramo cuyos lados tienen las direcciones de los vectores $\vec u$ y $\vec v$ y una de sus diagonales es el segmento $\overline{OA}$.
~ Vectores ortogonales y un paralelogramo | vectores productos
> La diagonal que sale de $O$ es la suma de los dos lados: basta con escribir $A$ como combinación de $\vec u$ y $\vec v$.
## a)
- $\vec u\times\vec v=(-2,5,-4)$, de módulo $\sqrt{45}=3\sqrt5$. La tercera coordenada ya es negativa.
= $\vec{w_1}=\frac1{3\sqrt5}(-2,5,-4)$
## b)
- $\vec{w_2}=a\vec u+b\vec v$. $\vec{w_2}*\vec v=-5a+5b=0$ da $a=b$. Con $a=b=1$:
= $\vec{w_2}=(1,2,2)$, o cualquier múltiplo
## c)
- $(-4,4,7)=a(-1,2,3)+b(2,0,-1)$: $2a=4$, $a=2$; $-2+2b=-4$, $b=-1$. La tercera, $6+1=7$, se cumple.
- Los otros dos vértices son $2\vec u$ y $-\vec v$.
= $O(0,0,0)$, $(-2,4,6)$, $A(-4,4,7)$ y $(-2,0,1)$
! Tomar $\vec u$ y $\vec v$ como lados: solo dan la dirección, no la longitud.
# 3.19.7
Dada la función
$$f(x)=\begin{cases}8e^{2x-4}&\text{si }x<=2\\\dfrac{x^3-4x}{x-2}&\text{si }x>2\end{cases}$$
se pide:
a) (0,75 puntos) Estudiar la continuidad de $f$ en $x=2$.
b) (1 punto) Calcular las asíntotas horizontales de $f(x)$. ¿Hay alguna asíntota vertical?
c) (0,75 puntos) Calcular $\displaystyle\int_0^2f(x)\,dx$.
~ Un denominador que se simplifica | continuidad limites definida
> $x^3-4x=x(x-2)(x+2)$: el segundo trozo es, en realidad, $x^2+2x$.
## a)
- $f(2)=8e^0=8$. Por la derecha, $x(x+2)->8$.
= Es continua en $x=2$.
## b)
- $\lim_{x->-\infty}8e^{2x-4}=0$ y $\lim_{x->+\infty}(x^2+2x)=+\infty$.
- El único punto dudoso era $x=2$, y ahí el límite es 8.
= Horizontal $y=0$, solo hacia $-\infty$. No hay verticales.
## c)
- $\int_0^28e^{2x-4}\,dx=\left[4e^{2x-4}\right]_0^2$.
= $4-4e^{-4}\approx3.93$
! Decir que $x=2$ es asíntota vertical porque anula el denominador.
%f 1 | 8*exp(2*x-4) ; -90 ; 2 & x*(x+2) ; 2 ; 90 | | -3 4 -2 18
# 4.2.5
Según los datos de la Fundación para la Diabetes, el 13,8 % de los españoles mayores de 18 años tiene diabetes, aunque el 43 % de ellos no sabe que la tiene. Se elige al azar un español mayor de 18 años.
a) (1 punto) ¿Cuál es la probabilidad de que sea diabético y lo sepa?, ¿cuál la de que no sea diabético o no sepa que lo es?
b) (1,5 puntos) Cierto test diagnostica correctamente el 96 % de los casos positivos de diabetes, pero da un 2 % de falsos positivos. Si un español mayor de 18 años da positivo en el test, ¿cuál es la probabilidad de que realmente sea diabético?
~ Un test de diabetes | bayes condicionada
> Las dos preguntas de a) son contrarias: «ser diabético y saberlo» frente a «no serlo o no saberlo».
## a)
- $0.138*0.57\approx0.0787$. El contrario: $1-0.0787$.
= $0.0787$ y $0.9213$
## b)
- $P(+)=0.138*0.96+0.862*0.02=0.13248+0.01724=0.14972$.
- $P(D|+)=\frac{0.13248}{0.14972}$.
= $\approx0.8849$
! Dar 0,96 como respuesta: es la probabilidad de dar positivo si se tiene diabetes.
# 1.19.8
Un grupo de estudiantes ha realizado un viaje por tres países (Francia, Alemania y Suiza). En los hoteles cada estudiante ha pagado: 20 euros diarios en Francia, 25 euros diarios en Alemania y 30 euros diarios en Suiza. En comidas cada uno ha gastado: 20 euros diarios en Francia, 15 euros diarios en Alemania y 25 euros diarios en Suiza. Además, el transportista les ha cobrado 8 euros diarios a cada uno. Sabiendo que el gasto total del viaje ha sido 765 euros por persona, que ha durado 15 días y que han estado en Francia el doble de días que en Suiza, obtenga el número de días que han estado en cada uno de los tres países.
~ Un viaje por tres países | planteamiento sistemas
> Se junta todo lo que cuesta un día en cada país: 48 € en Francia, 48 € en Alemania y 63 € en Suiza.
- $x$, $y$, $z$: días en Francia, Alemania y Suiza. $x+y+z=15$ y $x=2z$.
- $48x+48y+63z=765$, es decir, $48*15+15z=765$, así que $15z=45$ y $z=3$.
- $x=6$ e $y=15-6-3$.
= 6 días en Francia, 6 en Alemania y 3 en Suiza.
! Olvidar los 8 euros diarios del transporte.
# 2.19.8
Dados el punto $P(0,-1,1)$ y la recta $r$, que pasa por el punto $Q(1,0,1)$ y tiene como vector director $\vec v=(0,1,2)$, se pide:
a) (0,5 puntos) Hallar la ecuación implícita del plano que contiene a $r$ y pasa por $P$.
b) (0,5 puntos) Encontrar el punto $S$ contenido en $r$ tal que el vector $\vec{SP}$ sea perpendicular a la recta $r$.
c) (1,5 puntos) Hallar el área del triángulo cuyos vértices son el punto $P$ y dos puntos $T_1$, $T_2$, contenidos en la recta $r$, que están a distancia $\sqrt5$ de $P$.
~ Un triángulo isósceles sobre una recta | planos rectas areas-volumenes distancias
> $T_1$ y $T_2$ están a la misma distancia de $P$: la altura del triángulo es $\vec{SP}$, que sale en b).
## a)
- $\vec{PQ}=(1,1,0)$. $\vec v\times\vec{PQ}=(-2,2,-1)$. Se cambia de signo, $(2,-2,1)$, y con $P$ da $2+1=3$.
= $2x-2y+z-3=0$
## b)
- $S(1,t,1+2t)$ y $\vec{SP}=(-1,-1-t,-2t)$. $\vec{SP}*\vec v=-1-5t=0$.
= $S\left(1,-\frac15,\frac35\right)$
## c)
- $1+(1+t)^2+4t^2=5$, es decir, $5t^2+2t-3=0$: $t=\frac35$ y $t=-1$. $T_1\left(1,\frac35,\frac{11}5\right)$ y $T_2(1,-1,-1)$.
- Base: $|T_1T_2|=\frac85\sqrt5$. Altura: $|SP|=\sqrt{1+\frac{16}{25}+\frac4{25}}=\frac3{\sqrt5}$.
= $\frac12*\frac{8\sqrt5}5*\frac3{\sqrt5}=\frac{12}5$ u²
! Tomar $\sqrt5$ como altura: es la longitud de los lados iguales.
# 5.1.3
La variable aleatoria $X$ sigue una distribución normal de media $\mu=8.5$ y desviación típica $\sigma=2.5$. Se pide:
a) (1,25 puntos) Calcular el valor $a$ tal que $P(X<=a)=0.05$.
b) (1,25 puntos) Calcular la probabilidad de que la variable tome un valor comprendido entre 8 y 9,3.
~ Una normal en los dos sentidos | normal
> Una probabilidad menor que 0,5 deja el valor a la izquierda de la media: $a$ tiene que ser menor que 8,5.
## a)
- $0.05$ no está en la tabla: $1-0.05=0.95$ da $1.645$, y se cambia el signo.
- $\frac{a-8.5}{2.5}=-1.645$.
= $a=4.3875$
## b)
- $P(-0.2<=Z<=0.32)=0.6255-(1-0.5793)$.
= $0.2048$
! Usar $z=1.645$ en positivo: saldría un valor por encima de la media.
# 3.19.8
El dibujo adjunto muestra la gráfica de una función $y=f(x)$. Usando la información de la figura, se pide:
[curva -3 3 -2 2 32 | -3,-1,1 -1,1,1 / -1,1,-1 0,0,-1 / 0,1,-2 1,0,0 2.4,1.96,2.8 / p 0,0 / o 0,1 | De (−3, −1) sube en línea recta por (−2, 0) hasta (−1, 1) y baja recta hasta (0, 0), que es un punto lleno; desde el punto hueco (0, 1) baja en curva hasta tocar el eje en (1, 0) y vuelve a subir]
a) (0,5 puntos) Indicar los valores de $f(-1)$ y $f'(1)$.
b) (1 punto) Justificar, usando límites laterales, si $f$ es continua en los puntos $x=-1$ y $x=0$.
c) (0,5 puntos) Indicar razonadamente si $f$ es derivable en los puntos $x=-1$ y $x=0$.
d) (0,5 puntos) Determinar el valor de $\displaystyle\int_{-2}^0f(x)\,dx$.
~ Leer una gráfica: continuidad, derivada e integral | continuidad derivabilidad definida
> La derivada es la inclinación; un pico no tiene una sola inclinación y un salto rompe la continuidad.
## a)
- La curva pasa por $(-1,1)$. En $x=1$ hay un mínimo suave: tangente horizontal.
= $f(-1)=1$ y $f'(1)=0$
## b)
- En $x=-1$, los dos límites laterales y el valor son 1.
- En $x=0$, por la izquierda el límite es 0 y por la derecha es 1.
= Continua en $x=-1$; no lo es en $x=0$.
## c)
- En $x=-1$ las pendientes son 1 a la izquierda y $-1$ a la derecha.
- En $x=0$ no es continua, así que tampoco derivable.
= No es derivable en ninguno de los dos.
## d)
- Es el área de un triángulo de base 2 y altura 1.
= $1$
! Leer $f(0)=1$: el punto hueco indica que ese valor no se toma.
# 1.19.1
Dadas las matrices $A=\M{0 1 1;0 3 0;0 -1 3}$ e $I=\M{1 0 0;0 1 0;0 0 1}$, se pide:
a) (1,5 puntos) Obtener los valores de $m$ para los que la matriz $A-mI$ admite inversa.
b) (1 punto) Calcular la matriz inversa de $A-2I$.
~ La matriz $A-mI$ y su inversa | inversa determinantes
> Restar $mI$ solo cambia la diagonal. La primera columna queda con dos ceros: se desarrolla por ella.
## a)
- $|A-mI|=\D{-m 1 1;0 3-m 0;0 -1 3-m}=-m(3-m)^2$.
= Admite inversa si $m\neq0$ y $m\neq3$.
## b)
- $A-2I=\M{-2 1 1;0 1 0;0 -1 1}$, de determinante $-2$.
= $(A-2I)^{-1}=\M{-1/2 1 1/2;0 1 0;0 1 1}$
! Restar 2 a todos los elementos de $A$ en lugar de a la diagonal.
# 2.19.1
Dados los planos $\pi_1\equiv3x+y+2z-1=0$, $\pi_2\equiv2x-y+3z-1=0$ y la recta $r\equiv\begin{cases}x=1-2t\\y=-1+t\\z=1+t\end{cases}$, se pide:
a) (1,5 puntos) Hallar los puntos de la recta $r$ equidistantes de $\pi_1$ y $\pi_2$.
b) (1 punto) Hallar el área del triángulo que forma el punto $P(-2,3,2)$ con los puntos de intersección de $r$ con $\pi_1$ y $\pi_2$.
~ Puntos equidistantes de dos planos | distancias areas-volumenes
> Los dos normales tienen módulo $\sqrt{14}$: el denominador se va y solo queda igualar dos valores absolutos.
## a)
- Al sustituir el punto de $r$: $3-3t$ en $\pi_1$ y $5-2t$ en $\pi_2$. Hay que resolver $|3-3t|=|5-2t|$.
- $3-3t=5-2t$ da $t=-2$. $3-3t=-5+2t$ da $t=\frac85$.
= $(5,-3,-1)$ y $\left(-\frac{11}5,\frac35,\frac{13}5\right)$
## b)
- $3-3t=0$ da $M(-1,0,2)$ y $5-2t=0$ da $N\left(-4,\frac32,\frac72\right)$.
- $\vec{PM}\times\vec{PN}=(1,-3,0)\times\left(-2,-\frac32,\frac32\right)=-\frac32(3,1,5)$.
= $\frac12*\frac32\sqrt{35}=\frac{3\sqrt{35}}4\approx4.44$ u²
! Olvidar la segunda opción del valor absoluto.
# 3.19.1
Dada la función $f(x)=2\cos(x)+|x-1|$, se pide:
a) (0,5 puntos) Determinar el valor de $f'(0)$.
b) (1 punto) Calcular la ecuación de la recta tangente a la curva $y=f(x)$ en el punto de abscisa $x=\pi$.
c) (1 punto) Hallar el área del recinto plano limitado por la curva $y=f(x)$, el eje $OX$ y las rectas $x=\pi$ y $x=2\pi$.
~ Coseno y valor absoluto | derivadas areas
> Se quita el valor absoluto en cada zona: cerca de 0 vale $1-x$; a partir de 1, $x-1$.
## a)
- Cerca de 0, $f(x)=2\cos x+1-x$ y $f'(x)=-2\sin x-1$.
= $f'(0)=-1$
## b)
- Si $x>1$, $f(x)=2\cos x+x-1$ y $f'(x)=-2\sin x+1$. $f(\pi)=\pi-3$ y $f'(\pi)=1$.
- $y-(\pi-3)=x-\pi$.
= $y=x-3$
## c)
- $f(\pi)=\pi-3>0$ y entre $\pi$ y $2\pi$ el seno es negativo, así que $f'>0$: la función es positiva.
- $\int_\pi^{2\pi}(2\cos x+x-1)\,dx=\left[2\sin x+\frac{x^2}2-x\right]_\pi^{2\pi}=2\pi^2-2\pi-\frac{\pi^2}2+\pi$.
= $\frac{3\pi^2}2-\pi\approx11.66$ u²
! Usar $x-1$ también en $x=0$: el signo de la pendiente cambia.
%f 1 | 2*cos(x)+abs(x-1) | x-3 | -1 7 -4.5 8
%f 2 | 2*cos(x)+abs(x-1) | | -1 7.4 -1.5 8.5
%area 2 pi 2*pi 3*pi^2/2-pi
# 5.1.1
Sabiendo que el peso de los estudiantes varones de segundo de bachillerato se puede aproximar por una variable aleatoria con distribución normal, de media 74 kg y desviación típica 6 kg, se pide:
a) (1 punto) Determinar el porcentaje de estudiantes varones cuyo peso está comprendido entre los 68 y 80 kg.
b) (0,5 puntos) Estimar cuántos de los 1500 estudiantes varones, que se han presentado a las pruebas de la EvAU en una cierta universidad, pesan más de 80 kg.
c) (1 punto) Si se sabe que uno de estos estudiantes pesa más de 76 kg, ¿cuál es la probabilidad de que pese más de 86 kg?
~ El peso de los estudiantes | normal condicionada
> 68 y 80 están a una desviación típica de la media. En c), pesar más de 86 ya incluye pesar más de 76.
## a)
- $P(-1<=Z<=1)=2*0.8413-1=0.6826$.
= El 68,26 %
## b)
- $P(X>80)=P(Z>1)=0.1587$. $1500*0.1587=238.05$.
= Unos 238 estudiantes
## c)
- $\frac{P(X>86)}{P(X>76)}=\frac{P(Z>2)}{P(Z>0.33)}=\frac{0.0228}{0.3707}$.
= $\approx0.0615$
! Contestar en c) $P(X>86)=0.0228$: el dato de que pesa más de 76 aumenta la probabilidad.
# 1.19.2
Dada la matriz $A$ y los vectores $X$ y $B$ siguientes:
$$A=\M{1 1 1;m 1 m+1;1 m m},\quad X=\M{x;y;z},\quad B=\M{1;1;2+m}$$
se pide:
a) (2 puntos) Discutir el sistema lineal $AX=B$ en función de los valores del parámetro $m$.
b) (0,5 puntos) Resolver el sistema lineal $AX=B$ cuando $m=-1$.
~ Discusión con parámetro | discusion sistemas
> En los dos valores especiales salta a la vista la contradicción: hay ecuaciones con la misma parte izquierda.
## a)
- $|A|=-m^2+m=m(1-m)$.
- Si $m=0$: la segunda, $y+z=1$, deja $x=0$ en la primera; la tercera dice $x=2$.
- Si $m=1$: la primera es $x+y+z=1$ y la tercera, $x+y+z=3$.
= Determinado si $m\neq0$ y $m\neq1$; incompatible si $m=0$ o $m=1$.
## b)
- $x+y+z=1$, $-x+y=1$ y $x-y-z=1$. Primera más tercera: $2x=2$.
- $x=1$, $y=1+x=2$ y $z=1-x-y$.
= $x=1$, $y=2$, $z=-2$
! Suponer que con determinante 0 siempre hay infinitas soluciones.
# 2.19.2
Dados los planos $\pi_1\equiv x+y=0$, $\pi_2\equiv x=0$ y el punto $B(-1,1,1)$, se pide:
a) (1 punto) Determinar el punto $B'$, simétrico de $B$ respecto del plano $\pi_2$.
b) (1 punto) Obtener una ecuación de la recta $r$, contenida en el plano $\pi_1$, paralela al plano $\pi_2$ y que pasa por el punto $B$.
c) (0,5 puntos) Hallar el ángulo que forman los planos $\pi_1$ y $\pi_2$.
~ Simétrico, recta y ángulo con planos sencillos | proyecciones rectas angulos
> El plano $x=0$ es un espejo: el simétrico solo cambia de signo la $x$.
## a)
- Perpendicular a $\pi_2$: $(-1+t,1,1)$, que corta en $t=1$. El simétrico, con $t=2$.
= $B'(1,1,1)$
## b)
- La dirección es perpendicular a los dos normales: $(1,1,0)\times(1,0,0)=(0,0,-1)$. $B$ está en $\pi_1$.
= $(x,y,z)=(-1,1,1+\lambda)$
## c)
- $\cos\alpha=\frac{|(1,1,0)*(1,0,0)|}{\sqrt2*1}=\frac1{\sqrt2}$.
= $45^\circ$
! No comprobar que $B$ pertenece a $\pi_1$: si no, la recta no podría estar contenida en él.
# 3.19.2
El dibujo adjunto muestra la gráfica de la función
$$f(x)=(6-x)e^{\frac{x-4}3}-1$$
[curva -16 8 -2 1.5 16 60 5 0.5 | -16,-0.972,0.0081 -12,-0.9131,0.0241 -8,-0.7436,0.0672 -4,-0.3052,0.1621 -2,0.0827,0.2256 0,0.5816,0.2636 2,1.0537,0.1711 3,1.1496,0 4,1,-0.3333 5,0.3956,-0.9304 6,-1,-1.9477 6.4,-1.8902,-2.522 / s 2 4 | A la izquierda la curva se pega a la recta y = −1; sube, cruza el eje cerca de x = −2,3, alcanza un máximo en x = 3 y cae deprisa. Está sombreada la zona entre la curva y el eje desde x = 2 hasta x = 4]
se pide:
a) (1 punto) Calcular el área de la región sombreada (entre la curva y el eje, de $x=2$ a $x=4$).
b) (1 punto) Determinar la abscisa del punto de la gráfica donde la recta tangente tiene pendiente máxima.
c) (0,5 puntos) Efectuando los cálculos necesarios, obtener la ecuación de la asíntota a la que se acerca la gráfica por la izquierda.
~ Área, pendiente máxima y asíntota | areas curvatura limites tecnicas-integracion
> La pendiente es $f'$: para hacerla máxima se deriva otra vez y se iguala a 0.
## a)
- Por partes, con $u=6-x$: $\int(6-x)e^{\frac{x-4}3}\,dx=3(6-x)e^{\frac{x-4}3}+9e^{\frac{x-4}3}=(27-3x)e^{\frac{x-4}3}$.
- $\int_2^4f(x)\,dx=\left[(27-3x)e^{\frac{x-4}3}-x\right]_2^4=(15-4)-\left(21e^{-2/3}-2\right)$.
= $13-21e^{-2/3}\approx2.22$ u²
## b)
- $f'(x)=\left(1-\frac x3\right)e^{\frac{x-4}3}$ y $f''(x)=-\frac x9e^{\frac{x-4}3}$.
- $f''$ se anula en $x=0$ y pasa de positiva a negativa: $f'$ tiene ahí su máximo.
= $x=0$
## c)
- $\lim_{x->-\infty}\frac{6-x}{e^{(4-x)/3}}$ es $\frac\infty\infty$: L'Hôpital da $\lim\frac{-1}{-\frac13e^{(4-x)/3}}=0$. Queda $0-1$.
= $y=-1$
! Confundir pendiente máxima con máximo de la función, que está en $x=3$.
%f 0 | (6-x)*exp((x-4)/3)-1 | | -8 7 -2.4 2
%area 0 2 4 13-21*exp(-2/3)
# 4.2.1
En una bolsa hay 10 caramelos de fresa, 15 de menta y 5 de limón. Se extraen sucesivamente de la bolsa dos caramelos. Se pide:
a) (1 punto) Determinar la probabilidad de que el segundo de ellos sea de fresa.
b) (0,5 puntos) Determinar la probabilidad de que los dos sean de fresa.
c) (1 punto) Sabiendo que el segundo ha sido de fresa, calcular la probabilidad de que lo haya sido también el primero.
~ Dos caramelos sin devolver | condicionada bayes
> Para la fresa solo importan dos grupos: 10 de fresa y 20 que no lo son.
## a)
- $\frac{10}{30}*\frac9{29}+\frac{20}{30}*\frac{10}{29}=\frac{290}{870}$.
= $\frac13$
## b)
- $\frac{10}{30}*\frac9{29}$.
= $\frac3{29}\approx0.1034$
## c)
- $\frac{3/29}{1/3}$.
= $\frac9{29}\approx0.3103$
! Usar 30 en el denominador de la segunda extracción: ya solo quedan 29.
# 1.19.3
Dado el sistema de ecuaciones
$$\begin{cases}x+my=1\\-2x-(m+1)y+z=-1\\x+(2m-1)y+(m+2)z=2+2m\end{cases}$$
se pide:
a) (2 puntos) Discutir el sistema en función del parámetro $m$.
b) (0,5 puntos) Resolver el sistema en el caso $m=0$.
~ Discusión con parámetro | discusion sistemas
> En los casos especiales, se despejan $x$ y $z$ en función de $y$ con las dos primeras y se prueba en la tercera.
## a)
- $|A|=\D{1 m 0;-2 -m-1 1;1 2m-1 m+2}=m^2-1$.
- Si $m=1$: $x=1-y$ y $z=1$. La tercera, $x+y+3z=4$, se cumple.
- Si $m=-1$: $x=1+y$ y $z=1+2y$. La tercera, $x-3y+z=0$, da $2=0$.
= Determinado si $m\neq1$ y $m\neq-1$; indeterminado si $m=1$; incompatible si $m=-1$.
## b)
- $x=1$ y $z=1+y$. En la tercera, $1-y+2+2y=2$.
= $x=1$, $y=-1$, $z=0$
! Olvidar cambiar también el término independiente $2+2m$.
# 2.19.3
Dados los planos $\pi_1\equiv4x+6y-12z+1=0$, $\pi_2\equiv-2x-3y+6z-5=0$, se pide:
a) (1 punto) Calcular el volumen de un cubo que tenga dos de sus caras en dichos planos.
b) (1,5 puntos) Para el cuadrado de vértices consecutivos $ABCD$, con $A(2,1,3)$ y $B(1,2,3)$, calcular los vértices $C$ y $D$, sabiendo que $C$ pertenece a los planos $\pi_2$ y $\pi_3\equiv x-y+z=2$.
~ Un cubo entre dos planos y un cuadrado | distancias planos vectores
> Los planos son paralelos: la arista del cubo es la distancia entre ellos.
## a)
- $\pi_2$ por $-2$: $4x+6y-12z+10=0$. Distancia: $\frac{|10-1|}{\sqrt{16+36+144}}=\frac9{14}$.
= $\left(\frac9{14}\right)^3=\frac{729}{2744}\approx0.27$ u³
## b)
- $\vec{AB}=(-1,1,0)$ y $\vec{BC}*\vec{AB}=0$: con $C(x,y,z)$, $-(x-1)+(y-2)=0$, $y=x+1$.
- En $\pi_3$, $z=2-x+y=3$. En $\pi_2$, $-2x-3(x+1)+18-5=0$: $x=2$ y $C(2,3,3)$. $|\vec{BC}|=\sqrt2=|\vec{AB}|$.
- $D=A+\vec{BC}=(2,1,3)+(1,1,0)$.
= $C(2,3,3)$ y $D(3,2,3)$
! Restar los términos independientes sin igualar antes los coeficientes de los dos planos.
# 3.19.3
a) (1,5 puntos) En un experimento en un laboratorio se han realizado 5 medidas del mismo objeto, que han dado los resultados siguientes: $m_1=0.92$; $m_2=0.94$; $m_3=0.89$; $m_4=0.90$; $m_5=0.91$. Se tomará como resultado el valor de $x$ tal que la suma de los cuadrados de los errores sea mínima. Es decir, el valor para el que la función $E(x)=(x-m_1)^2+(x-m_2)^2+\cdots+(x-m_5)^2$ alcanza el mínimo. Calcule dicho valor $x$.
b) (1 punto) Aplique el método de integración por partes para calcular la integral $\displaystyle\int_1^2x^2\ln(x)\,dx$, donde $\ln$ significa logaritmo neperiano.
~ El mejor valor de cinco medidas y una integral por partes | optimizacion tecnicas-integracion definida
> El valor que menos se equivoca, en este sentido, resulta ser la media de las cinco medidas.
## a)
- $E'(x)=2(x-m_1)+\cdots+2(x-m_5)=10x-2*4.56=0$. $E''(x)=10>0$: es un mínimo.
= $x=0.912$
## b)
- $u=\ln x$ y $dv=x^2\,dx$: $\int x^2\ln x\,dx=\frac{x^3}3\ln x-\int\frac{x^2}3\,dx=\frac{x^3}3\ln x-\frac{x^3}9$.
- Entre 1 y 2: $\frac83\ln2-\frac89+\frac19$.
= $\frac83\ln2-\frac79\approx1.07$
! Elegir $u=x^2$: queda la integral del logaritmo, que complica la cuenta.
# 4.2.2
El 60 % de las ventas en unos grandes almacenes corresponden a artículos con precios rebajados. Los clientes devuelven el 15 % de los artículos que compran rebajados, porcentaje que disminuye al 8 % si los artículos han sido adquiridos sin rebajas.
a) (1,25 puntos) Determine el porcentaje global de artículos devueltos.
b) (1,25 puntos) ¿Qué porcentaje de artículos devueltos fueron adquiridos con precios rebajados?
~ Artículos rebajados y devueltos | bayes condicionada
> El global tiene que quedar entre el 8 % y el 15 %, más cerca del 15 % porque hay más ventas rebajadas.
## a)
- $0.6*0.15+0.4*0.08=0.09+0.032=0.122$.
= El 12,2 %
## b)
- $\frac{0.09}{0.122}\approx0.7377$.
= El 73,77 %
! Hacer la media de 15 % y 8 % sin tener en cuenta cuántas ventas hay de cada tipo.
# 1.19.4
Dadas las matrices $A=\M{m 0 2;-2 4 m;0 1 -1}$ y $B=\M{-2;0;0}$, se pide:
a) (1 punto) Obtener los valores del parámetro $m$ para los que la matriz $A$ admite inversa.
b) (1 punto) Para $m=0$, calcular $A*B$ y $A^{-1}*B$.
c) (0,5 puntos) Calcular $B*B^t$ y $B^t*B$, donde $B^t$ denota la matriz traspuesta de $B$.
~ Inversa y productos con una columna | inversa matrices
> $A^{-1}B$ es la solución del sistema $AX=B$: resolverlo ahorra calcular la inversa.
## a)
- $|A|=m(-4-m)+2(-2)=-(m+2)^2$.
= Admite inversa si $m\neq-2$.
## b)
- $A=\M{0 0 2;-2 4 0;0 1 -1}$. $AX=B$: $2z=-2$, $-2x+4y=0$ y $y=z$. Sale $z=-1$, $y=-1$ y $x=-2$.
= $AB=\M{0;4;0}$ y $A^{-1}B=\M{-2;-1;-1}$
## c)
- $B$ es $3\times1$: un producto es $3\times3$ y el otro, un número.
= $BB^t=\M{4 0 0;0 0 0;0 0 0}$ y $B^tB=(4)$
! Pensar que los dos productos de c) dan lo mismo.
# 2.19.4
Dados el punto $P(1,1,1)$ y las rectas $r\equiv\begin{cases}2x+y=2\\5x+z=6\end{cases}$, $s\equiv\dfrac{x-2}{-1}=\dfrac{y+1}1=\dfrac{z-1}{1/3}$, se pide:
a) (1 punto) Hallar la distancia del punto $P$ a la recta $r$.
b) (1 punto) Estudiar la posición relativa de las rectas $r$ y $s$.
c) (0,5 puntos) Hallar el plano perpendicular a la recta $s$ y que pasa por el punto $P$.
~ Distancia a una recta y posición relativa | distancias posiciones planos
> Con $x=t$, $r$ es $(t,2-2t,6-5t)$. La dirección de $s$ se multiplica por 3 para quitar la fracción.
## a)
- $R(1,0,1)$ y $\vec u=(1,-2,-5)$. $\vec{RP}=(0,1,0)$ y $\vec{RP}\times\vec u=(-5,0,-1)$.
- $\frac{\sqrt{26}}{\sqrt{30}}$.
= $\sqrt{\frac{13}{15}}\approx0.93$
## b)
- $\vec v=(-3,3,1)$, no proporcional a $\vec u$. Con $S(2,-1,1)$, $\vec{RS}=(1,-1,0)$: $\D{1 -2 -5;-3 3 1;1 -1 0}=-1\neq0$.
= Se cruzan.
## c)
- Normal $(-3,3,1)$ y, con $P$, $-3+3+1=1$.
= $3x-3y-z+1=0$
! Tomar $(-1,1,3)$ como dirección de $s$: el denominador es $\frac13$, no 3.
# 3.19.4
Dada la función
$$f(x)=\frac{|x|}{\sqrt{x^2+9}}$$
se pide:
a) (0,5 puntos) Determinar, si existen, las asíntotas horizontales de $f(x)$.
b) (0,75 puntos) Calcular $f'(4)$.
c) (1,25 puntos) Hallar el área del recinto limitado por la curva $y=f(x)$, el eje $OX$ y las rectas $x=-1$ y $x=1$.
~ Una función par con valor absoluto | limites derivadas areas
> $f(-x)=f(x)$: la gráfica es simétrica. Se trabaja con $x>0$, donde $|x|=x$, y se dobla el área.
## a)
- $\lim_{x->+\infty}\frac x{\sqrt{x^2+9}}=1$ y, por simetría, lo mismo hacia $-\infty$.
= $y=1$
## b)
- Si $x>0$: $f'(x)=\frac{\sqrt{x^2+9}-\frac{x^2}{\sqrt{x^2+9}}}{x^2+9}=\frac9{(x^2+9)^{3/2}}$. En 4, $\frac9{25^{3/2}}$.
= $f'(4)=\frac9{125}$
## c)
- $2\int_0^1\frac x{\sqrt{x^2+9}}\,dx=2\left[\sqrt{x^2+9}\right]_0^1$.
= $2\sqrt{10}-6\approx0.32$ u²
! Integrar sin el valor absoluto de $-1$ a 1: daría 0.
%f 0 | abs(x)/sqrt(x^2+9) | 1 | -14 14 -.4 1.6
%f 2 | abs(x)/sqrt(x^2+9) | | -2.4 2.4 -.3 1
%area 2 -1 1 2*sqrt(10)-6
# 5.1.2
En una fábrica se elaboran dos tipos de productos: $A$ y $B$. El 75 % de los productos fabricados son de tipo $A$ y el 25 % de tipo $B$. Los productos de tipo $B$ salen defectuosos un 5 % de las veces, mientras que los de tipo $A$ salen defectuosos un 2,5 % de las veces.
a) (1 punto) Si se fabrican 5000 productos en un mes, ¿cuántos de ellos se espera que sean defectuosos?
b) (1,5 puntos) Un mes, por motivos logísticos, se cambió la producción, de modo que se fabricaron exclusivamente productos de tipo $A$. Sabiendo que se fabricaron 6000 unidades, determinar, aproximando la distribución por una normal, la probabilidad de que haya más de 160 unidades defectuosas.
~ Productos defectuosos: total y normal | condicionada aprox-normal
> «Más de 160» empieza en 161: con la corrección, desde 160,5.
## a)
- $0.75*0.025+0.25*0.05=0.03125$. $5000*0.03125=156.25$.
= Unos 156 productos
## b)
- $B(6000,\,0.025)$: $\mu=150$ y $\sigma=\sqrt{146.25}\approx12.09$.
- $P(X>160)\approx P(Y>=160.5)=P(Z>=0.87)=1-0.8078$.
= $\approx0.1922$
! Seguir usando en b) la probabilidad de a): ahora solo hay productos de tipo $A$.
# 1.19.5
Dadas las matrices $A=\M{1/3 -2/3 -2/3;-2/3 1/3 -2/3;2/3 2/3 -1/3}$ y $B=\M{2 0 0;0 2 0;0 0 2}$, se pide:
a) (0,5 puntos) Calcular $A^tA$ y $AA^t$, donde $A^t$ denota la matriz traspuesta de $A$.
b) (1,25 puntos) Hallar $A^{-1}$ y resolver el sistema lineal $A\M{x;y;z}=\M{1;1;1}$.
c) (0,75 puntos) Calcular $C^2$, donde $C=ABA^t$.
~ Una matriz cuya inversa es su traspuesta | inversa matrices sistemas
> El apartado a) regala la inversa: si $AA^t=I$, entonces $A^{-1}=A^t$.
## a)
- $\frac19\M{1 -2 2;-2 1 2;-2 -2 -1}\M{1 -2 -2;-2 1 -2;2 2 -1}=\frac19\M{9 0 0;0 9 0;0 0 9}$, y lo mismo al revés.
= $A^tA=AA^t=I$
## b)
- $\M{x;y;z}=A^t\M{1;1;1}$: se suman las filas de $A^t$.
= $A^{-1}=A^t=\frac13\M{1 -2 2;-2 1 2;-2 -2 -1}$; $x=\frac13$, $y=\frac13$, $z=-\frac53$
## c)
- $B=2I$: $C=A(2I)A^t=2AA^t=2I$.
= $C^2=4I=\M{4 0 0;0 4 0;0 0 4}$
! Calcular la inversa por adjuntos: sale, pero es mucho trabajo de más.
# 2.19.5
Se consideran los puntos $P(1,1,1)$, $Q(1,0,1)$, $R(0,0,1)$ y la recta $r$ que pasa por los puntos $A(0,0,-1)$ y $B(0,1,0)$. Se pide:
a) (1 punto) Encontrar el punto de intersección de $r$ con el plano que contiene a $P$, $Q$ y $R$.
b) (0,75 puntos) Hallar un punto $T$ de $r$, tal que los vectores $\vec{PQ}$, $\vec{PR}$, $\vec{PT}$ sean linealmente dependientes.
c) (0,75 puntos) Calcular el volumen del tetraedro cuyos vértices son $O(0,0,0)$ y los puntos $P$, $Q$, $R$.
~ Un plano horizontal | planos rectas areas-volumenes
> $P$, $Q$ y $R$ tienen los tres $z=1$: ese es el plano, sin hacer ninguna cuenta.
## a)
- $r$: $(0,t,-1+t)$. $-1+t=1$ da $t=2$.
= $(0,2,1)$
## b)
- Que sean dependientes quiere decir que $T$ esté en el plano de $P$, $Q$ y $R$. Es el punto de a).
= $T(0,2,1)$
## c)
- $\D{1 1 1;1 0 1;0 0 1}=-1$. Se divide entre 6.
= $\frac16$ u³
! Volver a hacer b) con un determinante: es la misma pregunta que a).
# 3.19.5
Dada la función $f(x)=3x^2e^{-x}$, se pide:
a) (1 punto) Hallar los extremos relativos y los intervalos de crecimiento y decrecimiento de $f(x)$.
b) (0,75 puntos) Calcular $\displaystyle\int_0^1\frac{f(x)}x\,dx$.
c) (0,75 puntos) Calcular los límites: $\displaystyle\lim_{x->-\infty}f(x)$ y $\displaystyle\lim_{x->+\infty}f(x)$.
~ Estudio de $3x^2e^{-x}$ | monotonia tecnicas-integracion limites
> $e^{-x}$ nunca se anula: el signo de la derivada lo da el polinomio.
## a)
- $f'(x)=(6x-3x^2)e^{-x}=3x(2-x)e^{-x}$, que se anula en 0 y en 2.
= Crece en $(0,2)$ y decrece en $(-\infty,0)$ y $(2,+\infty)$. Mínimo relativo en $(0,0)$ y máximo relativo en $\left(2,\frac{12}{e^2}\right)$.
## b)
- $\int3xe^{-x}\,dx=-3xe^{-x}+\int3e^{-x}\,dx=-3(x+1)e^{-x}$. Entre 0 y 1: $-\frac6e+3$.
= $3-\frac6e\approx0.79$
## c)
- Hacia $-\infty$, $x^2$ y $e^{-x}$ crecen sin límite. Hacia $+\infty$, $\frac{3x^2}{e^x}$: L'Hôpital dos veces, $\frac6{e^x}->0$.
= $+\infty$ y $0$
! Decir que $\infty*0$ es 0 sin más: es una indeterminación.
%f 0 | 3*x^2*exp(-x) | | -1.2 8 -.6 5
# 4.2.3
La directiva de un club de cine ha hecho un estudio sobre los gustos cinematográficos de sus socios. De los 300 socios del club, hay 150 a los que les gustan las películas de acción, 135 a los que les gustan las películas de suspense y 75 a los que no les gusta ninguno de esos géneros cinematográficos. Si se elige un socio cualquiera, calcular las probabilidades de que:
a) (0,25 puntos) No le gusten las películas de acción.
b) (0,75 puntos) Le guste al menos uno de los dos géneros mencionados.
c) (0,75 puntos) Le guste el cine de acción y el de suspense.
d) (0,75 puntos) Le gusten las películas de acción, pero no las de suspense.
~ Un club de cine | sucesos
> Se puede contar socios en lugar de trabajar con probabilidades: $300-75=225$ tienen al menos un gusto.
## a)
- $\frac{300-150}{300}$.
= $0.5$
## b)
- $\frac{225}{300}$.
= $0.75$
## c)
- $150+135-225=60$ socios: $\frac{60}{300}$.
= $0.2$
## d)
- $150-60=90$ socios: $\frac{90}{300}$.
= $0.3$
! Sumar $150+135$ y pensar que son todos distintos: hay 60 contados dos veces.
# 1.19.6
Dado el sistema de ecuaciones lineales
$$\begin{cases}10x-20y-10z=8\alpha+44\\2x-5y+3z=4\alpha+4\\3x-7y+2z=5\alpha+9\end{cases}$$
se pide:
a) (2 puntos) Discutir el sistema en función de los valores del parámetro real $\alpha$.
b) (0,5 puntos) Resolver el sistema para $\alpha=-3$.
~ Un parámetro solo en los términos | discusion sistemas
> El parámetro no está en los coeficientes: el determinante es un número. Si es 0, nunca hay solución única.
## a)
- $|A|=0$, y hay dos filas no proporcionales: el rango de $A$ es 2.
- Tercera menos segunda: $x-2y-z=\alpha+5$. La primera, entre 10: $x-2y-z=\frac{4\alpha+22}5$.
- Solo son compatibles si $4\alpha+22=5\alpha+25$, es decir, $\alpha=-3$.
= Indeterminado si $\alpha=-3$; incompatible si $\alpha\neq-3$.
## b)
- $x-2y-z=2$ y $2x-5y+3z=-8$. Segunda menos dos veces la primera: $-y+5z=-12$.
= $x=26+11\lambda$, $y=12+5\lambda$, $z=\lambda$
! Buscar valores de $\alpha$ que anulen el determinante: siempre es 0.
# 2.19.6
Dadas las rectas $r\equiv\begin{cases}x=-2\\y=-3+2\lambda\\z=-\lambda\end{cases}$, $s\equiv\begin{cases}-x+y+2z+4=0\\-x+2y+3z+5=0\end{cases}$ y el punto $P(-1,2,-1)$, se pide:
a) (1 punto) Determinar la posición relativa de las rectas $r$ y $s$.
b) (0,75 puntos) Hallar la ecuación implícita del plano que pasa por $P$ y es paralelo a $r$ y a $s$.
c) (0,75 puntos) Calcular el área del triángulo que tiene por vértices el origen de coordenadas, el punto $P$ y el punto $P'$ proyección de $P$ sobre el plano $z=0$.
~ Rectas que se cruzan y un plano paralelo a las dos | posiciones planos areas-volumenes
> El producto vectorial de las direcciones sirve en a) para el producto mixto y en b) como normal.
## a)
- Restando las ecuaciones de $s$: $y=-1-z$ y $x=3+z$. Dirección $(1,-1,1)$ y punto $S(3,-1,0)$.
- $(0,2,-1)\times(1,-1,1)=(1,-1,-2)$. Con $R(-2,-3,0)$, $\vec{RS}=(5,2,0)$ y el producto mixto es $3\neq0$.
= Se cruzan.
## b)
- Normal $(1,-1,-2)$ y, con $P$, $-1-2+2=-1$.
= $x-y-2z+1=0$
## c)
- $P'(-1,2,0)$. $\vec{OP}\times\vec{OP'}=(2,1,0)$, de módulo $\sqrt5$.
= $\frac{\sqrt5}2\approx1.12$ u²
! Cambiar de signo la $z$ para proyectar: eso es el simétrico.
# 3.19.6
Una firma de alta perfumería pretende sacar al mercado un frasco de un perfume exclusivo que contenga 12 ml de esencia pura más una cantidad variable, $x$, de alcohol. El precio de la esencia pura es de 48 euros el mililitro. Al añadir alcohol a la esencia, el precio de la mezcla resultante disminuye. Sabiendo que por cada mililitro de alcohol añadido el precio del mililitro de mezcla se reduce 3 euros, se pide:
a) (0,25 puntos) Determinar el precio del frasco de perfume en el caso $x=0$ (el frasco solo contiene los 12 ml de esencia).
b) (0,5 puntos) Expresar en función de $x$ el precio del frasco que contiene $(12+x)$ ml de mezcla.
c) (0,5 puntos) Deducir con qué valor de $x$ el precio de la mezcla se hace cero.
d) (1,25 puntos) Sin tener en cuenta otros costes, determinar el valor de $x$ para el que se obtiene el frasco de perfume (mezcla) de precio máximo. Indicar en este caso la capacidad del frasco y el precio resultante.
~ El precio de un perfume | optimizacion funciones
> Precio del frasco = mililitros por precio de cada mililitro. Al añadir alcohol, lo primero sube y lo segundo baja.
## a)
- $12*48$.
= $576$ €
## b)
- Hay $12+x$ ml y cada uno vale $48-3x$ euros.
= $P(x)=(12+x)(48-3x)=576+12x-3x^2$
## c)
- $48-3x=0$.
= $x=16$ ml
## d)
- $P'(x)=12-6x=0$ da $x=2$. $P''(x)=-6<0$: es un máximo. $P(2)=14*42$.
= $x=2$ ml: un frasco de 14 ml que cuesta 588 €.
! Descontar los 3 euros al precio del frasco y no al de cada mililitro.
%f 3 | 576+12*x-3*x^2 ; 0 ; 16 | | -1.5 18 -60 690
# 4.2.4
Sean $A$ y $B$ dos sucesos independientes de un experimento aleatorio, cuyas probabilidades son $P(A)=0.6$ y $P(B)=0.2$. Calcule las siguientes probabilidades:
$$P(A\cup B),\quad P(\overline A\cup\overline B),\quad P(\overline A\cap\overline B),\quad P(\overline A\cap B),\quad P(\overline A|B)$$
Nota: $\overline S$ denota el suceso complementario de $S$.
~ Cinco probabilidades con sucesos independientes | sucesos condicionada
> Si $A$ y $B$ son independientes, también lo son sus contrarios: se puede multiplicar en todos los casos.
- $P(A\cap B)=0.6*0.2=0.12$.
- $P(A\cup B)=0.6+0.2-0.12$ y $P(\overline A\cup\overline B)=1-P(A\cap B)$.
- $P(\overline A\cap\overline B)=0.4*0.8$ y $P(\overline A\cap B)=0.4*0.2$.
- $P(\overline A|B)=P(\overline A)$, porque $B$ no influye.
= $0.68$, $0.88$, $0.32$, $0.08$ y $0.4$
! Tomar $\overline A\cup\overline B$ como el contrario de $A\cup B$.
`);
