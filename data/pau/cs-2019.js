PAU('cs', String.raw`
# 19.7.1
Sean las matrices
$$A=\M{a 4 2;1 a 0;1 2 1},\quad B=\M{9;1;3}$$
a) Calcúlense los valores de $a$ para los cuales la matriz $A$ no tiene matriz inversa.
b) Para $a=3$, calcúlese la matriz inversa de $A$ y resuélvase la ecuación matricial $AX=B$.
~ Inversa y ecuación matricial | inversa determinantes ecmatriciales
> Como $A$ multiplica por la izquierda, su inversa también va a la izquierda: $X=A^{-1}B$.
## a)
- $|A|=a^2-4+2(2-a)=a^2-2a=a(a-2)$.
= No tiene inversa si $a=0$ o $a=2$.
## b)
- Con $a=3$, $|A|=3$. La traspuesta de los adjuntos, entre 3.
- $X=\frac13\M{27-18;-9+1+6;-9-2+15}=\frac13\M{9;-2;4}$.
= $A^{-1}=\frac13\M{3 0 -6;-1 1 2;-1 -2 5}$ y $X=\M{3;-2/3;4/3}$
! Olvidar el cambio de signo en los adjuntos de las posiciones impares.
# 19.7.2
Se considera la función real de variable real $f(x)=2x^3-8x$.
a) Determínese en qué puntos la tangente a la curva $y=f(x)$ es horizontal.
b) Calcúlese el área de la región acotada del plano delimitada por la gráfica de $f$, el eje de abscisas y las rectas $x=0$, $x=2$.
~ Tangentes horizontales y área | derivadas areas
> Piden puntos: después de hallar la $x$ hay que calcular la $y$.
## a)
- $f'(x)=6x^2-8=0$ da $x^2=\frac43$, $x=\pm\frac{2\sqrt3}3$.
- $f(x)=x(2x^2-8)=x\left(\frac83-8\right)=-\frac{16}3x$ en esos puntos.
= $\left(\frac{2\sqrt3}3,-\frac{32\sqrt3}9\right)$ y $\left(-\frac{2\sqrt3}3,\frac{32\sqrt3}9\right)$
## b)
- $f(x)=2x(x-2)(x+2)$ es negativa entre 0 y 2.
- $\int_0^2(8x-2x^3)\,dx=16-8$.
= Área $=8$ u²
! Dar $-8$ como área: la región está bajo el eje.
%f 1 | 2*x^3-8*x | | -2.6 2.6 -8 8
%area 1 0 2 -8
# 19.7.3
Se considera la función real de variable real
$$f(x)=\begin{cases}\dfrac{x^3}{x^2-9}&\text{si }x<3\\x^2-4&\text{si }x>=3\end{cases}$$
a) Estúdiese la continuidad de $f$.
b) Determínese si $f$ tiene asíntotas horizontales, verticales u oblicuas.
~ Discontinuidades y asíntotas por un solo lado | continuidad limites
> El denominador se anula en $-3$ y en 3. En 3 el primer trozo ya no manda, pero se acerca: la asíntota existe por la izquierda.
## a)
- En $x=-3$ no está definida y el límite es infinito.
- En $x=3$, por la izquierda, $\frac{27}{0^-}=-\infty$; $f(3)=5$.
= Continua en $\mathbb{R}-\{-3,3\}$, con saltos infinitos en $-3$ y en 3.
## b)
- Hacia $-\infty$: $\frac{x^3}{x^2-9}=x+\frac{9x}{x^2-9}$, y la fracción tiende a 0.
- Hacia $+\infty$ manda $x^2-4$, que no tiene.
= Verticales $x=-3$ y $x=3$ (esta, solo por la izquierda); oblicua $y=x$ hacia $-\infty$; horizontales, ninguna.
! Descartar $x=3$ porque $f(3)$ existe: lo que cuenta es el límite.
%f 1 | x^3/(x^2-9) ; -60 ; 2.9999 & x^2-4 ; 3 ; 30 | | -11 6 -18 16
# 19.7.4
Los escolares de un cierto colegio de Madrid fueron encuestados acerca de su alimentación y de su ejercicio físico. Una proporción de 2/5 hacían ejercicio regularmente y 2/3 siempre desayunaban. Además, entre los que siempre desayunan, una proporción de 9/25 hacían ejercicio regularmente. Se elige al azar un escolar de ese colegio
a) ¿Es independiente que siempre desayune y que haga ejercicio regularmente?
b) Calcúlese la probabilidad de que no siempre desayune y no haga ejercicio regularmente.
~ Desayuno y ejercicio | sucesos condicionada
> Para la independencia basta comparar la proporción que hace ejercicio en general con la de los que desayunan.
## a)
- $P(E)=\frac25=\frac{10}{25}$ y $P(E|D)=\frac9{25}$. No coinciden.
= No son independientes.
## b)
- $P(E\cap D)=\frac23*\frac9{25}=\frac6{25}$ y $P(E\cup D)=\frac25+\frac23-\frac6{25}=\frac{62}{75}$.
- $P(\overline E\cap\overline D)=1-\frac{62}{75}$.
= $\frac{13}{75}\approx0.1733$
! Multiplicar $\frac35*\frac13$: solo valdría si fueran independientes.
# 19.7.5
Una máquina rellena paquetes de harina. El peso de la harina en cada paquete se puede aproximar por una distribución normal de media $\mu$ y desviación típica 25 gramos.
a) Se analiza el peso del contenido de 15 paquetes. La media muestral de estos pesos resulta ser 560 gramos. Determínese un intervalo de confianza con un nivel del 95 % para la media poblacional.
b) Se sabe que la media poblacional del peso de la harina de un paquete es 560 gramos. Calcúlese la probabilidad de que la media muestral no sea menor que 565 gramos para una muestra de 50 paquetes.
~ Paquetes de harina: intervalo y media muestral | intervalos media-muestral
> Los dos apartados usan 560, pero en a) es la media de una muestra y en b), la de todos los paquetes.
## a)
- $E=1.96*\frac{25}{\sqrt{15}}\approx12.65$.
= $(547.35;\,572.65)$ gramos
## b)
- $\overline X\sim N\left(560;\,\frac{25}{\sqrt{50}}\right)=N(560;\,3.54)$.
- $P(\overline X>=565)=P(Z>=1.41)=1-0.9207$.
= $0.0793$
! Leer «no sea menor» como «sea menor».
# 19.8.1
Un alcalde quiere instalar un estanque rectangular en un parque de la ciudad con las siguientes características. El estanque deberá tener al menos 2 metros de ancho y al menos 5 metros de largo. Además su largo debe ser al menos 2 veces su ancho pero no más de tres veces su ancho. Cada metro del ancho del estanque cuesta 1000 euros y cada metro de largo 500 euros. Y se cuenta con un presupuesto de 9000 euros.
a) Determínese la región del plano delimitada por las restricciones anteriores sobre las dimensiones del estanque.
b) Si se desea que el estanque respetando esas características tenga el mayor ancho posible, determínense el largo del estanque y su coste.
~ Un estanque con presupuesto | pl
> Aquí no se maximiza un beneficio, sino una de las dos variables: se busca el vértice más a la derecha.
## a)
- $x$: ancho; $y$: largo. $x>=2$, $y>=5$, $2x<=y<=3x$ y $1000x+500y<=9000$, es decir, $2x+y<=18$.
- $2x+y=18$ corta a $y=2x$ en $(4.5;\,9)$ y a $y=3x$ en $(3.6;\,10.8)$. $x=2$ corta a $y=3x$ en $(2,6)$ y a $y=5$ en $(2,5)$. $y=5$ corta a $y=2x$ en $(2.5;\,5)$.
= Recinto de vértices $(2,5)$, $(2.5;\,5)$, $(4.5;\,9)$, $(3.6;\,10.8)$ y $(2,6)$.
## b)
- El mayor valor de $x$ está en $(4.5;\,9)$. Coste: $4500+4500$.
= 4,5 m de ancho, 9 m de largo y 9000 €.
! Escribir $x>=2y$: es el largo el que dobla al ancho.
%op 4.5,9 x
# 19.8.2
Se considera la matriz
$$A=\M{3 8 10;2 1 2;4 3 6}$$
y la matriz $B$ es tal que
$$(AB)^{-1}=\frac12\M{0 3 -1;0 -1 1;2 -3 -3}$$
a) Calcúlese $A^{-1}$.
b) Calcúlese $B^{-1}$.
~ La inversa de un producto | inversa matrices
> $(AB)^{-1}=B^{-1}A^{-1}$: el orden se invierte. Para dejar sola $B^{-1}$ se multiplica por $A$ a la derecha.
## a)
- $|A|=0-32+20=-12$. La traspuesta de los adjuntos, entre $-12$.
= $A^{-1}=-\frac1{12}\M{0 -18 6;-4 -22 14;2 23 -13}$
## b)
- $B^{-1}=(AB)^{-1}A=\frac12\M{0 3 -1;0 -1 1;2 -3 -3}\M{3 8 10;2 1 2;4 3 6}=\frac12\M{2 0 0;2 2 4;-12 4 -4}$.
= $B^{-1}=\M{1 0 0;1 1 2;-6 2 -2}$
! Escribir $(AB)^{-1}=A^{-1}B^{-1}$.
# 19.8.3
Se considera la función real de variable real definida por $f(x)=x^3+x^2-5x+3$.
a) Determínense los puntos de corte con los ejes de coordenadas así como los límites de la función cuando $x$ tiende a infinito y a menos infinito.
b) Determínense los valores de $x$ en los que la pendiente de la recta tangente a la función es igual a 3.
~ Cortes, límites y pendiente dada | funciones limites derivadas
> Para factorizar un polinomio de tercer grado se prueba con los divisores del término independiente: $\pm1$ y $\pm3$.
## a)
- $f(1)=0$. Al dividir entre $x-1$: $x^2+2x-3=(x-1)(x+3)$, y queda $f(x)=(x-1)^2(x+3)$.
- En los límites manda $x^3$.
= Corta en $(1,0)$, $(-3,0)$ y $(0,3)$; tiende a $+\infty$ y a $-\infty$, respectivamente.
## b)
- $3x^2+2x-5=3$, es decir, $3x^2+2x-8=0$: $x=\frac{-2\pm10}6$.
= $x=\frac43$ y $x=-2$
! Igualar $f(x)$ a 3 en vez de $f'(x)$.
%f 0 | x^3+x^2-5*x+3 | | -4 2.8 -4 11
# 19.8.4
Sean $A$ y $B$ dos sucesos con $P(A)=0.3$, $P(B|A)=0.4$, $P(B|\overline A)=0.6$. Calcúlese:
a) $P(A|B)$.
b) $P(\overline A|\overline B)$.
Nota: $\overline S$ denota el suceso complementario del suceso $S$.
~ Darle la vuelta a la condición | bayes condicionada
> Con un árbol que empiece en $A$ y $\overline A$ salen las cuatro intersecciones, y con ellas todo lo demás.
## a)
- $P(A\cap B)=0.3*0.4=0.12$ y $P(\overline A\cap B)=0.7*0.6=0.42$: $P(B)=0.54$.
- $P(A|B)=\frac{0.12}{0.54}$.
= $\frac29\approx0.2222$
## b)
- $P(\overline A\cap\overline B)=0.7*0.4=0.28$ y $P(\overline B)=0.46$.
= $\frac{0.28}{0.46}\approx0.6087$
! Suponer que $P(\overline A|\overline B)=1-P(A|B)$: no son contrarias, la condición cambia.
# 19.8.5
Para estudiar el absentismo laboral injustificado, se desea estimar la proporción de trabajadores, $P$, que no acuden a su puesto de trabajo sin justificación al menos un día al año.
a) Sabiendo que la proporción poblacional de absentismo laboral injustificado es $P=0.22$, determínese el tamaño mínimo necesario de una muestra de trabajadores para garantizar que, con una confianza del 99 %, el margen de error en la estimación no supera el 4 %.
b) Tomada al azar una muestra de 1000 trabajadores, se encontró que 250 habían faltado injustificadamente a su puesto de trabajo al menos una vez al año. Determínese un intervalo de confianza al 95 % para la proporción de individuos que se ausentan en el trabajo al menos una vez al año sin ninguna justificación.
~ Absentismo: tamaño e intervalo de una proporción | proporcion tamano intervalos
> Cada apartado tiene su confianza y su proporción: en a) se da la de la población y en b) sale de la muestra.
## a)
- $2.575*\sqrt{\frac{0.22*0.78}n}<=0.04$, así que $n>=\frac{2.575^2*0.1716}{0.04^2}\approx711.13$.
= 712 trabajadores
## b)
- $\hat p=\frac{250}{1000}=0.25$. $E=1.96*\sqrt{\frac{0.25*0.75}{1000}}\approx0.0268$.
= $(0.2232;\,0.2768)$
! Escribir el error como 4 en lugar de 0,04.
# 19.9.1
Se consideran las siguientes matrices
$$A=\M{-1 -1 1;2 2 -1;2 1 -1},\quad B=\M{1 3 1;x -2 -2;2+x 2 -1}$$
a) Calcúlese $A*B$ y determínense los valores de $x$ para los cuales $A*B$ es invertible.
b) Calcúlese la inversa de $A*B$ cuando $x=1$.
~ Producto con parámetro e inversa | matrices inversa determinantes
> Casi todas las $x$ se van al multiplicar: el producto es mucho más sencillo que los factores.
## a)
- Primera fila: $(-1-x+2+x,\,-3+2+2,\,-1+2-1)=(1,1,0)$. Las otras, igual.
- $|AB|=1*(0+2)-1*(x-0)=2-x$.
= $AB=\M{1 1 0;x 0 -1;0 2 1}$, invertible si $x\neq2$.
## b)
- Con $x=1$ el determinante vale 1: la inversa es la traspuesta de los adjuntos.
= $(AB)^{-1}=\M{2 -1 -1;-1 1 1;2 -2 -1}$
! Calcular $BA$: el orden importa.
# 19.9.2
Sea $S$ la región del plano definida por:
$$3x-y>=5,\quad3y-x>=1,\quad y+x<=7$$
a) Represéntese $S$ y calcúlense las coordenadas de sus vértices.
b) Determínese el valor máximo de la función $f(x,y)=x+4y$ en $S$, indicando el punto en el cual se alcanza dicho valor.
~ Un triángulo y su máximo | pl
> Tres rectas, tres vértices: se cortan de dos en dos.
## a)
- $3x-y=5$ y $3y-x=1$: $(2,1)$. $3x-y=5$ y $x+y=7$: $(3,4)$. $3y-x=1$ y $x+y=7$: $(5,2)$.
= Vértices $(2,1)$, $(3,4)$ y $(5,2)$.
## b)
- $f(2,1)=6$, $f(3,4)=19$ y $f(5,2)=13$.
= Máximo 19, en $(3,4)$.
! No comprobar con un punto de qué lado de cada recta está la región. Vale $(3,2)$.
%op 3,4 x+4*y
# 19.9.3
Se considera la función real de variable real
$$f(x)=\frac{x+1}{x^2-4}$$
a) Determínense las asíntotas verticales y horizontales de $f$, si las hubiese.
b) Calcúlese la derivada de $f(x)$, para los valores de $x$ en donde $f$ es derivable y determínese la pendiente de la recta tangente a la gráfica en el punto $x=1$.
~ Asíntotas y derivada de una racional | limites derivadas
> La pendiente de la tangente es la derivada en ese punto: no hace falta la ecuación de la recta.
## a)
- $x^2-4=0$ en $\pm2$, donde el numerador vale 3 y $-1$: los límites son infinitos.
- El grado de abajo es mayor: en el infinito tiende a 0.
= Verticales $x=2$ y $x=-2$; horizontal $y=0$.
## b)
- $f'(x)=\frac{(x^2-4)-2x(x+1)}{(x^2-4)^2}=-\frac{x^2+2x+4}{(x^2-4)^2}$ si $x\neq\pm2$.
- $f'(1)=-\frac7{(-3)^2}$.
= Pendiente $-\frac79$
! Equivocar el signo al quitar el paréntesis de $-2x(x+1)$.
%f 0 | (x+1)/(x^2-4) | | -7 7 -5 5
# 19.9.4
Una única carta, escogida al azar, es eliminada, sin ser vista, de una baraja española de 40 cartas, 10 cartas de cada palo (espadas, copas, oros y bastos). Una vez eliminada, se escoge al azar otra carta, entre las que quedan en el mazo, y se observa.
a) Calcúlese la probabilidad de que la carta observada sea del palo de espadas.
b) Si la carta observada no es del palo de espadas, calcúlese la probabilidad de que la carta eliminada tampoco lo haya sido.
~ Una carta que nadie ha visto | bayes condicionada
> Quitar una carta sin mirarla no da ninguna información: la segunda tiene la misma probabilidad que si fuera la primera.
## a)
- $\frac14*\frac9{39}+\frac34*\frac{10}{39}=\frac{9+30}{156}$.
= $\frac14$
## b)
- Ninguna de las dos es de espadas: $\frac34*\frac{29}{39}$. La observada no lo es: $\frac34$.
= $\frac{29}{39}\approx0.7436$
! Responder $\frac34$ en b): saber que la observada no es de espadas cambia un poco la cuenta.
# 19.9.5
En las especificaciones de una máquina tragaperras se establece que la proporción $P$ de veces que la máquina devuelve algo a quien la use es 1/4.
a) Utilice la aproximación por la distribución normal para calcular la probabilidad de obtener al menos 20 devoluciones de 100 veces que se juega.
b) Sin tomar en cuenta las especificaciones, si en 100 juegos la máquina devolvió algo al jugador solo en 15 ocasiones, calcúlese un intervalo de confianza del 99 % para la proporción $P$.
~ Una tragaperras: aproximación e intervalo | aprox-normal proporcion intervalos
> En a) la proporción es la de las especificaciones; en b), la que se ha observado.
## a)
- $X\sim B\left(100,\,\frac14\right)$: $\mu=25$ y $\sigma=\sqrt{18.75}\approx4.33$.
- $P(X>=20)\approx P(Y>=19.5)=P(Z>=-1.27)=P(Z<=1.27)$.
= $\approx0.8980$ (sin la corrección de medio punto saldría $0.8749$)
## b)
- $\hat p=0.15$ y $E=2.575*\sqrt{\frac{0.15*0.85}{100}}\approx0.0919$.
= $(0.0581;\,0.2419)$
! Usar $\frac14$ en b): se pide sin tener en cuenta las especificaciones.
# 19.10.1
Se considera el sistema de ecuaciones dependiente del parámetro real $a$:
$$\begin{cases}x+y=1\\ax-z=3\\2y+z=2\end{cases}$$
a) Discútase la unicidad de la solución del sistema en función del valor de $a$.
b) Resuélvase el sistema para $a=1$.
~ ¿Cuándo hay una única solución? | discusion sistemas
> Hay solución única cuando el determinante no es cero. En el otro caso se mira qué pasa.
## a)
- $|A|=\D{1 1 0;a 0 -1;0 2 1}=2-a$.
- Si $a=2$: segunda más tercera, $2x+2y=5$, y la primera, por 2, es $2x+2y=2$. Se contradicen.
= Solución única si $a\neq2$; si $a=2$ no hay ninguna.
## b)
- $x=3+z$ y $y=1-x=-2-z$. En la tercera, $-4-2z+z=2$: $z=-6$.
= $x=-3$, $y=4$, $z=-6$
! Decir que con $a=2$ hay infinitas soluciones sin comprobarlo.
# 19.10.2
Considérese la función de variable real
$$f(x)=\begin{cases}x^2-x&\text{si }x<0\\a+e^{-5x}&\text{si }x>=0\end{cases}$$
a) Determínese el valor de $a$ para que la función sea continua en $x=0$.
b) Para $a=1/5$, calcúlese el área de la región limitada por el eje de abscisas, las rectas $x=0$ y $x=1/5$, y la gráfica de $f(x)$.
~ Continuidad y área con una exponencial | continuidad areas
> El área está toda a la derecha del cero: solo interviene el segundo trozo, que es positivo.
## a)
- Por la izquierda, 0; por la derecha, $a+e^0=a+1$.
= $a=-1$
## b)
- $\int_0^{1/5}\left(\frac15+e^{-5x}\right)dx=\left[\frac x5-\frac{e^{-5x}}5\right]_0^{1/5}=\frac1{25}-\frac{e^{-1}}5+\frac15$.
= $\frac6{25}-\frac1{5e}\approx0.166$ u²
! Integrar $e^{-5x}$ como $-5e^{-5x}$: se divide entre $-5$, no se multiplica.
%f 0 | x^2-x ; -9 ; 0 & exp(-5*x)-1 ; 0 ; 9 | | -1.6 2 -1.4 4
%f 1 | x^2-x ; -9 ; -.0001 & exp(-5*x)+1/5 ; 0 ; 9 | | -.5 .9 -.2 1.4
%area 1 0 1/5 6/25-exp(-1)/5
# 19.10.3
Se considera la función de variable real
$$f(x)=\frac{x-3}{x^2-2x}$$
a) Determínense las asíntotas verticales y horizontales, si las hubiese.
b) Determínense sus intervalos de crecimiento y decrecimiento.
~ Asíntotas y monotonía con raíces feas | limites monotonia
> Los cambios de signo de $f'$ están en $3\pm\sqrt3$: conviene saber que son 1,27 y 4,73 para ordenarlos con las asíntotas.
## a)
- $x^2-2x=x(x-2)$ se anula en 0 y en 2, y el numerador no.
= Verticales $x=0$ y $x=2$; horizontal $y=0$.
## b)
- $f'(x)=\frac{x^2-2x-(x-3)(2x-2)}{(x^2-2x)^2}=\frac{-x^2+6x-6}{(x^2-2x)^2}$, que se anula en $x=3\pm\sqrt3$.
- Es positiva entre esas dos raíces y negativa fuera. $x=2$ queda en medio.
= Crece en $(3-\sqrt3,2)$ y $(2,3+\sqrt3)$; decrece en $(-\infty,0)$, $(0,3-\sqrt3)$ y $(3+\sqrt3,+\infty)$.
! Unir los dos intervalos de crecimiento a través de $x=2$, que no está en el dominio.
%f 0 | (x-3)/(x^2-2*x) | | -4 9 -5 6
# 19.10.4
Se lanza un dado para decidir si se va al cine o al teatro. Si sale 1 o 6 se va al teatro, en caso contrario se va al cine. Luego, se escoge una función al azar, de cine o teatro, según lo que haya indicado el dado. El 50 % de funciones de teatro son comedias mientras que solo 112 de las 448 funciones de cine lo son.
a) Calcúlese la probabilidad de ver una comedia.
b) Si el resultado fue no ver comedia, calcúlese la probabilidad de que haya sido en el teatro.
~ ¿Cine o teatro? | bayes condicionada
> Primero se traducen los datos: teatro, $\frac26$; comedia en el cine, $\frac{112}{448}=\frac14$.
## a)
- $\frac13*\frac12+\frac23*\frac14=\frac16+\frac16$.
= $\frac13$
## b)
- No comedia en el teatro: $\frac13*\frac12=\frac16$. No comedia: $\frac23$.
= $\frac{1/6}{2/3}=\frac14$
! Sumar todas las funciones y contar comedias: el dado decide antes, así que las ramas no pesan igual.
# 19.10.5
La factura, en euros, de una cena para una persona, reservando en pucherodelujo.com, se puede aproximar por una variable aleatoria normal de media $\mu=25$ y desviación típica $\sigma=5$.
a) Calcúlese la probabilidad de que el coste medio por comensal, de 9 personas escogidas al azar que reserven en la página, no sea mayor que 30 euros.
b) Determínese el número mínimo de comensales que debería tener una muestra aleatoria simple para que el coste medio por comensal no exceda los 30 euros con probabilidad no inferior a 0,95.
~ La cuenta de la cena: media muestral y tamaño | media-muestral tamano
> En b) no hay intervalo de confianza: solo una cola, así que el valor de la tabla es 1,645.
## a)
- $\overline X\sim N\left(25;\,\frac53\right)$ y $P(\overline X<=30)=P\left(Z<=\frac5{5/3}\right)=P(Z<=3)$.
= $0.9987$
## b)
- $P\left(Z<=\frac{30-25}{5/\sqrt n}\right)=P(Z<=\sqrt n)>=0.95$, así que $\sqrt n>=1.645$ y $n>=2.71$.
= 3 comensales
! Usar 1,96: ese valor reparte el 5 % entre las dos colas.
# 19.3.1
Se consideran las matrices
$$A=\M{k 1 2;1 4 3;0 0 7},\quad B=\M{1 0 1;0 1 0;4 0 3}\quad\text{y}\quad C=\M{1 1;0 -1;1 0}$$
a) Obténgase el valor de la constante $k$ para que el determinante de la matriz $A-2B$ sea nulo.
b) Determínese si las matrices $C$ y $(C^t*C)$, donde $C^t$ denota la matriz traspuesta de $C$, son invertibles. En caso afirmativo, calcúlense las inversas.
~ Un determinante nulo y una matriz no cuadrada | determinantes inversa matrices
> Solo las matrices cuadradas pueden tener inversa. $C$ no lo es, pero $C^tC$ sí.
## a)
- $A-2B=\M{k-2 1 0;1 2 3;-8 0 1}$ y $|A-2B|=2(k-2)-(1+24)=2k-29$.
= $k=\frac{29}2$
## b)
- $C$ es $3\times2$: no tiene inversa.
- $C^tC=\M{1 0 1;1 -1 0}\M{1 1;0 -1;1 0}=\M{2 1;1 2}$, de determinante 3.
= Solo es invertible $C^tC$, con $(C^tC)^{-1}=\frac13\M{2 -1;-1 2}$.
! Multiplicar $CC^t$, que es $3\times3$ y no tiene inversa.
# 19.3.2
Una voluntaria quiere preparar helado artesano y horchata de auténtica chufa para un rastrillo solidario. La elaboración de cada litro de helado lleva 1 hora de trabajo y la elaboración de un litro de horchata 2 horas. Como la horchata no necesita leche, sabe que puede preparar hasta 15 litros de helado con la leche que tiene. Para que haya suficiente para todos los asistentes, tiene que preparar al menos 10 litros entre helado y horchata, en un máximo de 20 horas.
a) Represéntese la región del plano determinada por las restricciones anteriores.
b) Si el beneficio por litro es de 25 euros para el helado y 12 euros para la horchata, obténgase la cantidad de cada producto que se deberá preparar para maximizar el beneficio y calcúlese el beneficio máximo que podría obtenerse.
~ Helado y horchata solidarios | pl
> El helado da más y tarda menos: el óptimo gasta toda la leche y las horas que sobren van a la horchata.
## a)
- $x$: litros de helado; $y$: litros de horchata. $x+2y<=20$, $x<=15$, $x+y>=10$, $x,y>=0$.
- $x+2y=20$ y $x+y=10$ se cortan en $(0,10)$. $x=15$ corta a $x+2y=20$ en $(15;\,2.5)$.
= Recinto de vértices $(10,0)$, $(15,0)$, $(15;\,2.5)$ y $(0,10)$.
## b)
- $B(x,y)=25x+12y$: 250, 375, 405 y 120.
= 15 litros de helado y 2,5 de horchata, con un beneficio de 405 €.
! Olvidar que hay un mínimo de 10 litros y dar $(0,0)$ como vértice.
%op 15,2.5 25*x+12*y
# 19.3.3
La derivada de una función real de variable real, $f(x)$, viene dada por la expresión:
$$f'(x)=2x^2-4x-6$$
a) Obténgase la expresión de la función $f(x)$ sabiendo que pasa por el punto $(0,3)$.
b) Determínense los extremos relativos de la función $f(x)$ indicando si corresponden a máximos o mínimos relativos y estúdiese la concavidad ($\cup$) y convexidad ($\cap$) de esta función.
~ De la derivada a la función y su forma | integrales monotonia curvatura
> $f'$ da los extremos y $f''$, la curvatura. La función solo hace falta para las ordenadas.
## a)
- $f(x)=\frac23x^3-2x^2-6x+C$, con $f(0)=C=3$.
= $f(x)=\frac23x^3-2x^2-6x+3$
## b)
- $f'(x)=2(x-3)(x+1)=0$ en $x=-1$ y $x=3$. $f''(x)=4x-4$: $f''(-1)=-8$ y $f''(3)=8$.
- $f(-1)=\frac{19}3$ y $f(3)=-15$. $f''$ cambia de signo en $x=1$.
= Máximo relativo en $\left(-1,\frac{19}3\right)$ y mínimo relativo en $(3,-15)$. Forma $\cap$ en $(-\infty,1)$ y $\cup$ en $(1,+\infty)$.
! Olvidar la constante de integración.
%f 1 | 2/3*x^3-2*x^2-6*x+3 | | -4 6 -17 11
# 19.3.4
Sean $A$ y $B$ dos sucesos de un experimento aleatorio tales que $P(A)=0.6$, $P(B)=0.8$ y $P(A\cap\overline B)=0.1$.
a) Calcúlese la probabilidad de que ocurra el suceso $A$ si no ha ocurrido el suceso $B$ y determínese si los sucesos $A$ y $\overline B$ son independientes. $\overline B$ denota el complementario del suceso $B$.
b) Obténgase la probabilidad de que ocurra alguno de los dos sucesos, $A$ o $B$.
~ Condicionada, independencia y unión | sucesos condicionada
> «$A$ o $B$» es $B$ más lo que hay de $A$ fuera de $B$, y ese trozo es justo el dato.
## a)
- $P(A|\overline B)=\frac{0.1}{0.2}=0.5$.
- No coincide con $P(A)=0.6$.
= $0.5$; no son independientes.
## b)
- $P(A\cup B)=P(B)+P(A\cap\overline B)=0.8+0.1$.
= $0.9$
! Usar $0.1$ como si fuera $P(A\cap B)$.
# 19.3.5
El precio mensual de las clases de Pilates en una región se puede aproximar mediante una variable aleatoria con distribución normal de media $\mu$ euros y varianza 49 euros².
a) Seleccionada una muestra aleatoria simple de 64 centros en los que se imparte este tipo de clases, el precio medio mensual observado fue de 34 euros. Obténgase un intervalo de confianza al 99,2 % para estimar el precio medio mensual, $\mu$, de las clases de Pilates.
b) Determínese el tamaño muestral mínimo que debería tener una muestra aleatoria simple para que el error máximo cometido en la estimación de la media sea como mucho de 3 euros, con una confianza del 95 %.
~ Clases de Pilates: intervalo y tamaño | intervalos tamano
> La varianza es 49, así que $\sigma=7$. Un 99,2 % de confianza deja un 0,4 % en cada cola.
## a)
- Se busca 0,996 en la tabla: $z=2.65$. $E=2.65*\frac78\approx2.32$.
= $(31.68;\,36.32)$ euros
## b)
- $1.96*\frac7{\sqrt n}<=3$, así que $\sqrt n>=4.573$ y $n>=20.92$.
= 21 centros
! Usar $\sigma=49$.
# 19.4.1
Se considera el sistema de ecuaciones dependiente de un parámetro real $m$:
$$\begin{cases}-x+y+z=0\\x+my-z=0\\x-y-mz=0\end{cases}$$
a) Determínense los valores del parámetro real $m$ para que el sistema tenga soluciones diferentes a la solución trivial $x=y=z=0$.
b) Resuélvase para $m=1$.
~ Un sistema homogéneo | sistemas discusion
> Un sistema homogéneo siempre tiene la solución $(0,0,0)$. Para que haya más, el determinante tiene que ser cero.
## a)
- $|A|=\D{-1 1 1;1 m -1;1 -1 -m}=m^2-1$.
= $m=1$ y $m=-1$
## b)
- $-x+y+z=0$, $x+y-z=0$ y $x-y-z=0$. Las dos primeras, sumadas: $2y=0$. Entonces $x=z$.
= $x=\lambda$, $y=0$, $z=\lambda$
! Responder que nunca hay otras porque todos los términos son 0.
# 19.4.2
Se considera la función real de variable real:
$$f(x)=\frac8{x^2+4}$$
a) Determínense los intervalos de crecimiento y decrecimiento de $f(x)$ y obténganse sus asíntotas verticales y horizontales, si las tuviese.
b) Obténgase la ecuación de la recta tangente a la gráfica en el punto de abscisa $x=2$.
~ Una campana: monotonía, asíntotas y tangente | monotonia limites derivadas
> $x^2+4$ nunca vale 0: no hay asíntotas verticales ni huecos en el dominio.
## a)
- $f'(x)=-\frac{16x}{(x^2+4)^2}$: positiva si $x<0$ y negativa si $x>0$.
- En el infinito, $f(x)->0$.
= Crece en $(-\infty,0)$ y decrece en $(0,+\infty)$. Horizontal $y=0$; verticales, ninguna.
## b)
- $f(2)=1$ y $f'(2)=-\frac{32}{64}=-\frac12$: $y-1=-\frac12(x-2)$.
= $y=-\frac12x+2$
! Resolver $x^2+4=0$ como $x=\pm2$.
%f 1 | 8/(x^2+4) | 2-x/2 | -5 6 -.8 3.4
# 19.4.3
La función real de variable real, $f(x)$, se define según la siguiente expresión:
$$f(x)=\begin{cases}e^x+k&\text{si }x<=0\\1-x^2&\text{si }0<x<=3\\\dfrac1{x-3}&\text{si }x>3\end{cases}$$
a) Analícese la continuidad de la función en todo su dominio según los valores de $k$.
b) Considerando $k=0$, obténgase el área del recinto acotado delimitado por la función $f(x)$, el eje de abscisas y las rectas $x=-1$ y $x=1$.
~ Tres trozos: continuidad y área | continuidad areas
> El parámetro solo puede arreglar la unión en $x=0$. En $x=3$ la función salta, valga $k$ lo que valga.
## a)
- En $x=0$: $1+k$ por la izquierda y 1 por la derecha. Coinciden si $k=0$.
- En $x=3$: $1-9=-8$ por la izquierda y $+\infty$ por la derecha.
= Si $k=0$, continua en $\mathbb{R}-\{3\}$; si $k\neq0$, en $\mathbb{R}-\{0,3\}$.
## b)
- Los dos trozos son positivos o nulos entre $-1$ y 1.
- $\int_{-1}^0e^x\,dx+\int_0^1(1-x^2)\,dx=\left(1-\frac1e\right)+\frac23$.
= $\frac53-\frac1e\approx1.30$ u²
! Integrar con una sola fórmula de $-1$ a 1.
%f 1 | exp(x) ; -30 ; 0 & 1-x^2 ; 0 ; 3 & 1/(x-3) ; 3.0001 ; 60 | | -2.6 7 -8.6 4
%area 1 -1 0 1-exp(-1)
%area 1 0 1 2/3
# 19.4.4
De un estudio realizado en una región, se deduce que la probabilidad de que un niño de primaria juegue con consolas de videojuegos más tiempo del recomendado por los especialistas es 0,60. Entre estos niños, la probabilidad de fracaso escolar se eleva a 0,30 mientras que, si no juegan más tiempo del recomendado, la probabilidad de fracaso escolar es 0,15. Seleccionado un niño al azar de esta región.
a) Obténgase la probabilidad de que tenga fracaso escolar.
b) Si tiene fracaso escolar, determínese cuál es la probabilidad de que no juegue con estas consolas más tiempo del recomendado.
~ Consolas y fracaso escolar | bayes condicionada
> Un árbol de dos ramas: juega de más, 0,6, o no, 0,4.
## a)
- $0.6*0.30+0.4*0.15=0.18+0.06$.
= $0.24$
## b)
- $\frac{0.06}{0.24}$.
= $0.25$
! Dar $0.75$: es la probabilidad de que sí juegue más de lo recomendado.
# 19.4.5
El peso de las mochilas escolares de los niños de 5.º y 6.º de primaria, medido en kilogramos, puede aproximarse por una variable aleatoria con distribución normal de media $\mu$ kilogramos y desviación típica $\sigma=1.5$ kilogramos.
a) En un estudio se tomó una muestra aleatoria simple de dichas mochilas escolares y se estimó el peso medio utilizando un intervalo de confianza del 95 %. La amplitud de este intervalo resultó ser 0,49 kilogramos. Obténgase el número de mochilas seleccionadas en la muestra.
b) Supóngase que $\mu=6$ kilogramos. Seleccionada una muestra aleatoria simple de 225 mochilas escolares, calcúlese la probabilidad de que el peso medio muestral supere los 5,75 kilogramos, que es la cantidad máxima recomendada para los escolares de estos cursos.
~ El peso de las mochilas | intervalos tamano media-muestral
> La amplitud es el doble del error: $E=0.245$.
## a)
- $1.96*\frac{1.5}{\sqrt n}=0.245$, luego $\sqrt n=\frac{2.94}{0.245}=12$.
= 144 mochilas
## b)
- $\overline X\sim N\left(6;\,\frac{1.5}{15}\right)=N(6;\,0.1)$.
- $P(\overline X>5.75)=P(Z>-2.5)=P(Z<2.5)$.
= $0.9938$
! Tomar 0,49 como error: saldrían 36 mochilas.
# 19.5.1
Se considera el sistema de ecuaciones lineales dependiente del parámetro $a\in\mathbb{R}$:
$$\begin{cases}x+2y+(a+2)z=1\\x+y+az=0\\(a-1)x+2z=a+1\end{cases}$$
a) Discútase el sistema para los diferentes valores de $a$.
b) Resuélvase para $a=2$.
~ Discusión con parámetro | discusion sistemas
> La primera menos el doble de la segunda quita la $y$, y la tercera tampoco la tiene: se comparan.
## a)
- $|A|=\D{1 2 a+2;1 1 a;a-1 0 2}=a^2-3a=a(a-3)$.
- Si $a=0$: $E_1-2E_2$ da $-x+2z=1$, igual que la tercera. Rango 2 en las dos matrices.
- Si $a=3$: $E_1-2E_2$ da $-x-z=1$, y la tercera es $2x+2z=4$. Se contradicen.
= Determinado si $a\neq0$ y $a\neq3$; indeterminado si $a=0$; incompatible si $a=3$.
## b)
- $x+2y+4z=1$, $x+y+2z=0$ y $x+2z=3$. $E_1-2E_2$ da $-x=1$.
- $z=\frac{3-x}2=2$ e $y=-x-2z$.
= $x=-1$, $y=-3$, $z=2$
! Olvidar que el término de la tercera, $a+1$, cambia con $a$.
# 19.5.2
Se consideran las funciones reales de variable real
$$f(x)=\frac{x^4}4+5x+20;\quad g(x)=\frac{ax}{x^2+1}+\frac1{(1+x)^2}$$
a) Hállese el punto en el que la recta tangente a la gráfica de $f(x)$ tiene pendiente $-3$ y determínese la ecuación de esta recta tangente.
b) Calcúlese el valor de $a\in\mathbb{R}$, $a>0$, para que el área de la región acotada del plano delimitada por la gráfica de $g$, las rectas $x=0$ y $x=1$ y el eje $OX$ sea igual a 2 u².
~ Tangente de pendiente dada y área con parámetro | derivadas areas
> Con $a>0$, la función $g$ es positiva entre 0 y 1: el área es la integral, sin cambios de signo.
## a)
- $f'(x)=x^3+5=-3$ da $x^3=-8$, $x=-2$. $f(-2)=4-10+20=14$.
- $y-14=-3(x+2)$.
= Punto $(-2,14)$ y recta $y=-3x+8$.
## b)
- $\int_0^1g(x)\,dx=\left[\frac a2\ln(x^2+1)-\frac1{1+x}\right]_0^1=\frac a2\ln2+\frac12$.
- $\frac a2\ln2+\frac12=2$.
= $a=\frac3{\ln2}\approx4.33$
! Integrar $\frac1{(1+x)^2}$ como un logaritmo.
%f 0 | x^4/4+5*x+20 | 8-3*x | -4.4 2 -4 42
# 19.5.3
Dada la función real de variable real:
$$f(x)=\frac{x^2}{x^2-4x+3}$$
a) Determínense el dominio y las asíntotas de $f(x)$.
b) Obténganse los intervalos de crecimiento y decrecimiento de la función.
~ Dominio, asíntotas y monotonía | funciones limites monotonia
> Al estudiar el signo de $f'$ hay que partir la recta por cuatro puntos: los dos ceros de la derivada y los dos que no están en el dominio.
## a)
- $x^2-4x+3=(x-1)(x-3)$.
- Mismo grado arriba y abajo, con coeficientes 1 y 1.
= Dominio $\mathbb{R}-\{1,3\}$; verticales $x=1$ y $x=3$; horizontal $y=1$.
## b)
- $f'(x)=\frac{2x(x^2-4x+3)-x^2(2x-4)}{(x^2-4x+3)^2}=\frac{2x(3-2x)}{(x^2-4x+3)^2}$: se anula en 0 y en $\frac32$.
= Crece en $(0,1)$ y $\left(1,\frac32\right)$; decrece en $(-\infty,0)$, $\left(\frac32,3\right)$ y $(3,+\infty)$.
! Olvidar partir en 1 y en 3.
%f 0 | x^2/(x^2-4*x+3) | 1 | -5 9 -9 10
# 19.5.4
En una panadería se elabora pan de dos tipos: blanco y cereales. Uno de cada tres panes es de cereales. Un pan blanco tiene la misma probabilidad de estar elaborado con masa congelada que con masa fresca, mientras que la probabilidad de que un pan de cereales se elabore con masa fresca es de 0,6. Se elige un pan al azar. Determínese la probabilidad de que:
a) Esté elaborado con masa fresca.
b) Sea de cereales sabiendo que está elaborado con masa congelada.
~ Pan blanco y de cereales | bayes condicionada
> «La misma probabilidad» quiere decir 0,5 y 0,5.
## a)
- $\frac23*0.5+\frac13*0.6=\frac{1+0.6}3$.
= $\frac8{15}\approx0.5333$
## b)
- Congelada: $1-\frac8{15}=\frac7{15}$. Cereales y congelada: $\frac13*0.4=\frac2{15}$.
= $\frac27\approx0.2857$
! Usar en b) la probabilidad de masa fresca en el denominador.
# 19.5.5
El tiempo que dura una sesión de rehabilitación de hombro, en minutos (min), se puede aproximar por una variable aleatoria $X$ con distribución normal de media $\mu$ y desviación típica $\sigma=10$ min.
a) Determínese el tamaño mínimo que debe tener una muestra aleatoria simple para que el error máximo cometido en la estimación de $\mu$ sea menor que 5 min, con un nivel de confianza del 95 %.
b) Supóngase que $\mu=40$ min. Calcúlese el tamaño que debe tener una muestra aleatoria simple para que $P(\overline X<=38)=0.1587$.
~ Rehabilitación: dos tamaños de muestra | tamano media-muestral
> $0.1587$ no está en la tabla porque es menor que 0,5: se busca $1-0.1587=0.8413$ y se cambia el signo de $z$.
## a)
- $1.96*\frac{10}{\sqrt n}<5$, así que $\sqrt n>3.92$ y $n>15.37$.
= 16 sesiones
## b)
- $0.8413$ corresponde a $z=1$: $\frac{38-40}{10/\sqrt n}=-1$, luego $\sqrt n=5$.
= 25 sesiones
! Olvidar el signo menos y llegar a una raíz negativa.
# 19.6.1
Considérense las matrices $A$, $B$ y $C$ siguientes, donde $a,b,c\in\mathbb{R}$.
$$A=\M{-3 -3;2 2},\quad B=\M{0 0;0 -1}\quad\text{y}\quad C=\M{-2 a;b c}$$
a) Determínense los valores de $a$, $b$ y $c$ para que se verifique $C*A=B*C$ y $|C|=2$. Nota: $|C|$ es el determinante de la matriz $C$.
b) Calcúlese, para los valores $a=b=c=1$, $C^{-1}*B*C$ y $B^{100}$.
~ Condiciones sobre una matriz y una potencia | matrices inversa potencias
> La igualdad da dos condiciones y el determinante, la tercera. En b), una matriz diagonal se eleva elemento a elemento.
## a)
- $CA=\M{6+2a 6+2a;2c-3b 2c-3b}$ y $BC=\M{0 0;-b -c}$.
- $6+2a=0$ da $a=-3$. $2c-3b=-b$ da $c=b$, y $2c-3b=-c$ da lo mismo.
- $|C|=-2c-ab=-2b+3b=b=2$.
= $a=-3$, $b=2$ y $c=2$
## b)
- $C=\M{-2 1;1 1}$, $|C|=-3$ y $C^{-1}=-\frac13\M{1 -1;-1 -2}$. $BC=\M{0 0;-1 -1}$.
- $(-1)^{100}=1$.
= $C^{-1}BC=-\frac13\M{1 1;2 2}$ y $B^{100}=\M{0 0;0 1}$
! Cancelar $C^{-1}$ con $C$ y responder $B$: están separadas por $B$ y no conmutan.
# 19.6.3
Se considera la función real de variable real definida por
$$f(x)=\frac{x^3}{x^2-a}$$
a) Calcúlese el valor del parámetro $a\in\mathbb{R}$ para que $f(x)$ tenga tangente horizontal en $x=3$.
b) Hállense las asíntotas de $f(x)$ para $a=4$.
~ Tangente horizontal con parámetro y asíntotas | derivadas limites
> Una fracción es cero cuando lo es su numerador: solo hay que igualar a 0 el de la derivada.
## a)
- $f'(x)=\frac{3x^2(x^2-a)-2x^4}{(x^2-a)^2}=\frac{x^4-3ax^2}{(x^2-a)^2}$.
- En $x=3$: $81-27a=0$.
= $a=3$
## b)
- $x^2-4=0$ en $\pm2$. $\frac{x^3}{x^2-4}=x+\frac{4x}{x^2-4}$, y la fracción tiende a 0.
= Verticales $x=2$ y $x=-2$; oblicua $y=x$.
! Buscar una horizontal: el numerador tiene un grado más.
%f 1 | x^3/(x^2-4) | x | -7 7 -13 13
# 19.6.2
Para el mantenimiento de las piscinas de cierto hotel se quiere utilizar cloro de disolución lenta (CL) y cloro estabilizado (CE). El hotel quiere que la cantidad de cloro que se use en la temporada de verano, sea como mucho 500 kg y la cantidad de cloro de disolución lenta sea mayor que la cantidad de cloro estabilizado al menos en 100 kg. No podrán utilizarse más de 350 kg de cloro de disolución lenta ni menos de 100 kg de cloro estabilizado. Cada kg de cloro de disolución lenta cuesta 30 euros, mientras que cada kg de cloro estabilizado cuesta el doble.
a) Represéntese la región del plano determinada por las restricciones anteriores.
b) Se desea que el gasto, respetando las características anteriores, sea el mínimo posible. Determínense las cantidades de cloro de cada tipo que deben usarse para minimizar los costes. Obténgase el valor del coste mínimo.
~ El cloro de la piscina: coste mínimo | pl
> «Mayor al menos en 100 kg» se escribe $x>=y+100$.
## a)
- $x$: kilos de CL; $y$: kilos de CE. $x+y<=500$, $x>=y+100$, $x<=350$, $y>=100$.
- $x=y+100$ corta a $y=100$ en $(200,100)$ y a $x+y=500$ en $(300,200)$. $x=350$ corta a $y=100$ en $(350,100)$ y a $x+y=500$ en $(350,150)$.
= Recinto de vértices $(200,100)$, $(350,100)$, $(350,150)$ y $(300,200)$.
## b)
- $C(x,y)=30x+60y$: 12000, 16500, 19500 y 21000.
= 200 kg de disolución lenta y 100 kg de estabilizado, con un coste de 12000 €.
! Buscar el máximo por costumbre: aquí se pide el mínimo.
%op 200,100 -30*x-60*y
# 19.6.4
Sean $A$ y $B$ sucesos de un experimento aleatorio tales que: $P(A|B)=\frac14$, $P(B|A)=\frac16$ y $P(A)=\frac23$. Calcúlese:
a) $P(\overline B\cup\overline A)$
b) $P(\overline A\cap B)$
Nota: $\overline S$ denota el suceso complementario del suceso $S$.
~ Dos condicionadas cruzadas | sucesos condicionada
> Las dos condicionadas comparten la misma intersección: con una se calcula y con la otra se saca $P(B)$.
## a)
- $P(A\cap B)=\frac16*\frac23=\frac19$.
- $\overline B\cup\overline A$ es el contrario de $A\cap B$.
= $\frac89$
## b)
- $P(B)=\frac{P(A\cap B)}{P(A|B)}=\frac{1/9}{1/4}=\frac49$.
- $P(\overline A\cap B)=\frac49-\frac19$.
= $\frac13$
! Tomar $\overline B\cup\overline A$ como el contrario de $A\cup B$.
# 19.6.5
En la zona centro de una ciudad, el alquiler mensual de los locales comerciales se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ euros y desviación típica $\sigma$ euros.
a) Suponiendo $\mu=3000$ euros, determínese $\sigma$ para que al elegir una muestra aleatoria simple de tamaño 49, la probabilidad de que el alquiler medio mensual de la muestra supere los 3125 euros sea 0,20.
b) Suponiendo una desviación típica poblacional igual a 1000 euros y el valor de $\mu$ desconocido, determínese un intervalo de confianza al 95 % para $\mu$, basado en la información de una muestra aleatoria simple de 100 locales comerciales en la que se observó un alquiler mensual medio de 3300 euros.
~ Alquileres: desviación desconocida e intervalo | media-muestral intervalos
> Si por encima queda el 20 %, por debajo queda el 80 %: ese es el valor que se busca en la tabla.
## a)
- $P\left(Z<=\frac{3125-3000}{\sigma/7}\right)=0.80$, que corresponde a $z\approx0.84$.
- $\frac{125*7}\sigma=0.84$.
= $\sigma\approx1041.67$ euros
## b)
- $E=1.96*\frac{1000}{10}=196$.
= $(3104;\,3496)$ euros
! Olvidar dividir $\sigma$ entre $\sqrt{49}=7$.
# 19.1.1
Se consideran las matrices
$$A=\M{2 3 5;1 3 6;3 3 m}\quad\text{y}\quad B=\M{1 1 0;1 0 1;0 0 1}$$
donde $m$ es un parámetro real.
a) Determínese para qué valores de $m$ la matriz $A$ es invertible.
b) Considérese la ecuación matricial $A*X=A*B+B$. Para $m=5$, exprésese $X$ en función de $A$ y $B$ y calcúlese la matriz $X$.
~ Una ecuación matricial que se simplifica | inversa ecmatriciales
> Al multiplicar por $A^{-1}$, el primer sumando se queda en $B$: solo hay que calcular $A^{-1}B$.
## a)
- $|A|=2(3m-18)-3(m-18)+5(3-9)=3m-12$.
= Es invertible si $m\neq4$.
## b)
- $X=A^{-1}(AB+B)=B+A^{-1}B$.
- Con $m=5$, $|A|=3$ y $A^{-1}=\frac13\M{-3 0 3;13 -5 -7;-6 3 3}$. $A^{-1}B=\frac13\M{-3 -3 3;8 13 -12;-3 -6 6}$.
= $X=B+A^{-1}B=\M{0 0 1;11/3 13/3 -3;-1 -2 3}$
! Escribir $X=B+BA^{-1}$: $A^{-1}$ entra por la izquierda.
# 19.1.2
Sea $S$ la región del plano definida por:
$$-2x+3y<=4;\quad2x+y>=4;\quad2x-y<=4$$
a) Represéntese la región $S$ y calcúlense las coordenadas de sus vértices.
b) Obténganse los valores máximo y mínimo de la función $f(x,y)=0.5x+\frac13y$ en $S$, indicando los puntos de la región en los cuales se alcanzan dichos valores máximo y mínimo.
~ Un triángulo: máximo y mínimo | pl
> Tres rectas que se cortan de dos en dos: la región es un triángulo.
## a)
- Las dos primeras: $(1,2)$. La segunda y la tercera: $(2,0)$. La primera y la tercera: $(4,4)$.
= Vértices $(1,2)$, $(2,0)$ y $(4,4)$.
## b)
- $f(1,2)=\frac12+\frac23=\frac76$, $f(2,0)=1$ y $f(4,4)=2+\frac43=\frac{10}3$.
= Máximo $\frac{10}3$ en $(4,4)$ y mínimo 1 en $(2,0)$.
! Redondear $\frac13$ a 0,3 antes de comparar.
%op 4,4 0.5*x+y/3
# 19.1.3
Se considera la función real de variable real
$$f(x)=\frac{x^2-1}{x^2+x-2}$$
a) Calcúlese la ecuación de la recta tangente a la gráfica de $f(x)$ en el punto de abscisa $x=0$.
b) Calcúlense sus asíntotas verticales y horizontales, si las tuviese.
~ Un factor que se simplifica | derivadas limites
> Arriba y abajo está $(x-1)$: al simplificar queda $\frac{x+1}{x+2}$, con un hueco en $x=1$.
## a)
- $f(0)=\frac12$. $f'(x)=\frac{(x+2)-(x+1)}{(x+2)^2}=\frac1{(x+2)^2}$ y $f'(0)=\frac14$.
= $y=\frac14x+\frac12$
## b)
- El denominador es $(x-1)(x+2)$. En $x=1$ el límite es $\frac23$: no hay asíntota. En $x=-2$ es infinito.
- En el infinito, $\frac{x+1}{x+2}->1$.
= Vertical $x=-2$ y horizontal $y=1$.
! Dar $x=1$ como asíntota porque anula el denominador.
%f 0 | (x+1)/(x+2) | x/4+1/2 | -8 6 -5 6
%f 1 | (x+1)/(x+2) | 1 | -8 6 -5 7
# 19.1.4
En una determinada sede de la EvAU hay un 45 % de alumnos de la modalidad de Ciencias y un 40 % de Ciencias Sociales. Todos los alumnos de Ciencias Sociales hacen el examen de Matemáticas Aplicadas a las Ciencias Sociales II (MACCSS II). De los alumnos de Ciencias de esa sede, un 5 % va a realizar el examen de MACCSS II. En esa sede ningún alumno del resto de modalidades se examina de MACCSS II. Se toma a un alumno al azar de esa sede. Calcúlese la probabilidad de que:
a) Se examine de MACCSS II.
b) Sabiendo que se examina de MACCSS II sea un alumno de la modalidad de Ciencias.
~ Quién se examina de esta asignatura | bayes condicionada
> «Todos» es probabilidad 1 y «ninguno», 0. El resto de modalidades es un 15 %, pero no suma nada.
## a)
- $0.45*0.05+0.40*1+0.15*0=0.0225+0.40$.
= $0.4225$
## b)
- $\frac{0.0225}{0.4225}$.
= $\approx0.0533$
! Repartir el 100 % solo entre Ciencias y Ciencias Sociales: falta un 15 %.
# 19.1.5
Una plataforma de televisión quiere lanzar un nuevo paquete de contenidos de pago. Por ello desea estimar la proporción de clientes, $P$, que estarían dispuestos a contratarlo.
a) Asumiendo que la proporción poblacional es $P=0.5$, determínese el tamaño mínimo necesario de una muestra de individuos para garantizar que, con una confianza del 95 %, el margen de error en la estimación no supere el 2 % (±2 %).
b) Se tomó una muestra aleatoria simple de 500 clientes de los cuales 85 afirmaron que contratarían el paquete. Obténgase un intervalo de confianza del 90 % para la proporción de individuos que estarían dispuestos a contratar el paquete.
~ Un paquete de televisión: tamaño e intervalo | proporcion tamano intervalos
> Reducir el margen de error sale caro: la muestra crece con su cuadrado.
## a)
- $1.96*\sqrt{\frac{0.5*0.5}n}<=0.02$, así que $n>=\frac{1.96^2*0.25}{0.02^2}=2401$.
= 2401 clientes
## b)
- $\hat p=\frac{85}{500}=0.17$ y $E=1.645*\sqrt{\frac{0.17*0.83}{500}}\approx0.0276$.
= $(0.1424;\,0.1976)$
! Subir a 2402 en a): 2401 es exacto y el margen «no supera» el 2 %.
# 19.2.1
Se considera el sistema de ecuaciones dependiente del parámetro real $a$:
$$\begin{cases}6x+2y+z=1\\x+3y+z=2\\5x-y+az=-1\end{cases}$$
a) Discútase en función de los valores del parámetro $a$.
b) Resuélvase para $a=0$.
~ Discusión con un solo valor especial | discusion sistemas
> Restar las dos primeras ecuaciones da $5x-y=-1$: la tercera, cuando $a=0$.
## a)
- $|A|=6(3a+1)-2(a-5)+(-1-15)=16a$.
- Si $a=0$, la tercera ecuación es la primera menos la segunda: rango 2 en las dos matrices.
= Determinado si $a\neq0$; indeterminado si $a=0$.
## b)
- $y=5x+1$ y $z=1-6x-2y=-1-16x$.
= $x=\lambda$, $y=1+5\lambda$, $z=-1-16\lambda$
! Dar por incompatible el caso $a=0$ sin comparar los términos independientes.
# 19.2.2
Considérese la función real de variable real:
$$f(x)=\begin{cases}2x+a&\text{si }x<-1\\e^{2x+2}&\text{si }x>=-1\end{cases}$$
a) Determínese el valor del parámetro $a\in\mathbb{R}$ para el cual $f(x)$ es una función continua en $x=-1$.
b) Hállese el área de la región limitada por el eje de abscisas, las rectas $x=0$ y $x=1$ y la gráfica de $f(x)$.
~ Continuidad y área con exponencial | continuidad areas
> Entre 0 y 1 manda la exponencial, que siempre es positiva.
## a)
- Por la izquierda, $-2+a$; por la derecha, $e^0=1$.
= $a=3$
## b)
- $\int_0^1e^{2x+2}\,dx=\left[\frac{e^{2x+2}}2\right]_0^1$.
= $\frac{e^4-e^2}2\approx23.60$ u²
! Evaluar en 0 como si $e^{2x+2}$ valiera 1: vale $e^2$.
%f 0 | 2*x+3 ; -9 ; -1 & exp(2*x+2) ; -1 ; 9 | | -3 .6 -3.5 9
%f 1 | 2*x+3 ; -9 ; -1 & exp(2*x+2) ; -1 ; 9 | | -1.4 1.3 -8 60
%area 1 0 1 (exp(4)-exp(2))/2
# 19.2.3
Se considera la función real de variable real:
$$f(x)=\frac{x-1}{x^2+1}$$
a) Determínense sus intervalos de crecimiento y decrecimiento.
b) Calcúlense sus máximos y mínimos locales, si los tuviese.
~ Monotonía y extremos con raíces | monotonia
> El denominador nunca se anula: no hay más cortes que los ceros de la derivada.
## a)
- $f'(x)=\frac{(x^2+1)-2x(x-1)}{(x^2+1)^2}=\frac{-x^2+2x+1}{(x^2+1)^2}$, que se anula en $x=1\pm\sqrt2$.
= Crece en $(1-\sqrt2,1+\sqrt2)$; decrece en $(-\infty,1-\sqrt2)$ y $(1+\sqrt2,+\infty)$.
## b)
- $f(1+\sqrt2)=\frac{\sqrt2}{4+2\sqrt2}=\frac{\sqrt2-1}2$ y $f(1-\sqrt2)=\frac{-\sqrt2}{4-2\sqrt2}=-\frac{\sqrt2+1}2$.
= Máximo local en $\left(1+\sqrt2,\frac{\sqrt2-1}2\right)$ y mínimo local en $\left(1-\sqrt2,-\frac{\sqrt2+1}2\right)$.
! Dejar los puntos solo con la abscisa.
%f 1 | (x-1)/(x^2+1) | | -5 8 -1.5 .7
# 19.2.4
Se escoge al azar un cliente de un determinado hotel de la costa española. Se sabe que la probabilidad de que sea español es 0,2. La probabilidad de que siendo extranjero sea hombre es 0,45. Finalmente la probabilidad de que sea una mujer española es 0,1. Calcúlese la probabilidad de que:
a) Conocido que es español, sea un hombre.
b) Sea una mujer.
~ Los clientes de un hotel | condicionada sucesos
> «Que siendo extranjero sea hombre» es una condicionada; «mujer española», una intersección.
## a)
- Español y hombre: $0.2-0.1=0.1$. Entre los españoles, $\frac{0.1}{0.2}$.
= $0.5$
## b)
- Mujer extranjera: $0.8*0.55=0.44$. Se suma la mujer española, $0.1$.
= $0.54$
! Sumar $0.55+0.1$: el 0,55 es solo entre los extranjeros.
# 19.2.5
El contenido en azúcares, medido en kilogramos (kg), de los botes de 1 kg de miel natural del Valle de Valdeón se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ kg y desviación típica $\sigma=0.1$ kg.
a) Determínese el tamaño mínimo que debe tener una muestra aleatoria simple para que el error máximo cometido en la estimación de $\mu$ sea menor que 0,025 kg, con un nivel de confianza del 95 %.
b) Sabiendo que $\mu=0.7$ kg, calcúlese la probabilidad de que al tomar una muestra aleatoria simple de tamaño 20, la media del contenido en azúcares de esos botes sea menor que 0,65 kg.
~ Miel del Valle de Valdeón: tamaño y media muestral | tamano media-muestral
> 0,65 queda por debajo de la media: la probabilidad tiene que salir pequeña.
## a)
- $1.96*\frac{0.1}{\sqrt n}<0.025$, así que $\sqrt n>7.84$ y $n>61.47$.
= 62 botes
## b)
- $\overline X\sim N\left(0.7;\,\frac{0.1}{\sqrt{20}}\right)=N(0.7;\,0.0224)$.
- $P(\overline X<0.65)=P(Z<-2.24)=1-0.9875$.
= $0.0125$
! Dar $0.9875$ por olvidar que $z$ es negativo.
`);
