PAU('cs', String.raw`
# 9.3.1
Se considera el siguiente sistema lineal de ecuaciones, dependiente del parámetro real $k$:
$$\begin{cases}x+y+kz=4\\2x-y+2z=5\\-x+3y-z=0\end{cases}$$
a) Discútase el sistema para los distintos valores del parámetro $k$.
b) Resuélvase el sistema para el caso en que tenga infinitas soluciones.
c) Resuélvase el sistema para $k=0$.
~ La segunda y la tercera mandan | discusion sistemas
> El doble de la tercera más la segunda da $5y=5$: la $y$ vale 1 con cualquier $k$.
## a)
- $|A|=\D{1 1 k;2 -1 2;-1 3 -1}=5k-5$.
- Si $k=1$: la primera y la tercera suman $4y=4$, que no contradice a $y=1$. Rango 2.
= Determinado si $k\neq1$; indeterminado si $k=1$.
## b)
- $k=1$: $y=1$ y $x+z=3$.
= $x=3-\lambda$, $y=1$, $z=\lambda$
## c)
- $k=0$: $y=1$, $x=4-y$ y $z=3y-x$.
= $x=3$, $y=1$, $z=0$
! Poner también la $y$ en función de $\lambda$ en b).
# 9.3.2
Se considera la función real de variable real definida por:
$$f(x)=(x^2-1)^2$$
a) Determínense los extremos relativos de $f$.
b) Hállese la ecuación de la recta tangente a la gráfica de $f$ en el punto de abscisa $x=3$.
c) Calcúlese el área del recinto plano acotado limitado por las gráficas de $f$ y el eje $OX$.
~ Un cuadrado que nunca baja de cero | monotonia derivadas areas
> Es un cuadrado: vale 0 en $\pm1$ y es positiva en lo demás, así que esos dos puntos son mínimos.
## a)
- $f'(x)=4x(x^2-1)=0$ en $-1$, 0 y 1. El signo cambia así: negativo, positivo, negativo, positivo.
= Mínimos en $(-1,0)$ y $(1,0)$; máximo en $(0,1)$.
## b)
- $f(3)=64$ y $f'(3)=12*8=96$.
= $y=96x-224$
## c)
- $\int_{-1}^1(x^4-2x^2+1)\,dx=2\left(\frac15-\frac23+1\right)$.
= $\frac{16}{15}\approx1.0667$ u²
! Derivar $(x^2-1)^2$ como $2(x^2-1)$ y olvidar el $2x$.
%f 2 | (x^2-1)^2 | | -2 2 -.5 2.6
%area 2 -1 1 16/15
# 9.3.3
Se consideran tres sucesos $A$, $B$ y $C$ de un experimento aleatorio tal que:
$$P(A)=\frac12;\quad P(B)=\frac13;\quad P(C)=\frac14;$$
$$P(A\cup B\cup C)=\frac23;\quad P(A\cap B\cap C)=0;\quad P(A|B)=P(C|A)=\frac12$$
a) Calcúlese $P(C\cap B)$.
b) Calcúlese $P(\overline A\cup\overline B\cup\overline C)$. La notación $\overline A$ representa al suceso complementario de $A$.
~ La unión de tres sucesos | sucesos condicionada
> En la unión de tres se suman los sucesos, se restan las tres parejas y se suma el trío.
## a)
- $P(A\cap B)=\frac12*\frac13=\frac16$ y $P(A\cap C)=\frac12*\frac12=\frac14$.
- $\frac23=\frac12+\frac13+\frac14-\frac16-\frac14-P(C\cap B)+0=\frac23-P(C\cap B)$.
= $P(C\cap B)=0$
## b)
- Es lo contrario de que ocurran los tres: $1-P(A\cap B\cap C)=1-0$.
= $1$
! Calcular $P(A\cap C)$ con $P(C)$: la condición de $P(C|A)$ es $A$.
# 9.3.4
Se supone que el gasto mensual dedicado al ocio por una determinada familia de un determinado país se puede aproximar por una variable aleatoria con distribución normal de desviación típica igual a 55 euros. Se ha elegido una muestra aleatoria de 81 familias, obteniéndose un gasto medio de 320 euros.
a) ¿Se puede asegurar que el valor absoluto del error de la estimación del gasto medio por familia mediante la media de la muestra es menor que 10 euros con un grado de confianza del 95 %?
b) ¿Cuál es el tamaño muestral mínimo que debe tomarse para poder asegurarlo?
~ Cuánto se gasta en ocio | tamano intervalos
> Se calcula el error que da la muestra y se compara con 10: la media de 320 € no interviene.
## a)
- $E=1.96*\frac{55}9\approx11.98$ €, mayor que 10.
= No se puede asegurar.
## b)
- $1.96*\frac{55}{\sqrt n}<10$: $\sqrt n>10.78$ y $n>116.21$.
= 117 familias
! Redondear a 116: el error pasaría de 10 €.
# 9.4.1
Una refinería utiliza dos tipos de petróleo, $A$ y $B$, que compra a un precio de 350 euros y 400 euros por tonelada, respectivamente. Por cada tonelada de tipo $A$ que refina, obtiene 0,10 toneladas de gasolina y 0,35 toneladas de fuel-oil. Por cada tonelada de tipo $B$ que refina, obtiene 0,05 toneladas de gasolina y 0,55 toneladas de fuel-oil. Para cubrir sus necesidades necesita obtener al menos 10 toneladas de gasolina y al menos 50 toneladas de fuel-oil. Por cuestiones de capacidad, no puede comprar más de 100 toneladas de cada tipo de petróleo. ¿Cuántas toneladas de petróleo de cada tipo debe comprar la refinería para cubrir sus necesidades a mínimo coste? Determinar dicho coste mínimo.
~ Petróleo al menor coste | pl planteamiento
> Las necesidades son mínimos («al menos») y la capacidad, un máximo: las desigualdades van en los dos sentidos.
- $x$, $y$: toneladas de $A$ y de $B$. $0.10x+0.05y>=10$, $0.35x+0.55y>=50$, $0<=x<=100$, $0<=y<=100$. Coste: $350x+400y$.
- Sin decimales: $2x+y>=200$ y $7x+11y>=1000$. Las dos rectas se cortan en $(80,40)$.
- Recinto de vértices $(50,100)$, $(80,40)$, $(100,27.27)$ y $(100,100)$.
- El coste es, en ese orden, 57500, 44000, 45909 y 75000.
= 80 toneladas de $A$ y 40 de $B$, con un coste de 44000 €.
! Comprar solo del tipo más barato: con 100 toneladas de $A$ falta fuel-oil.
%op 80,40 0-350*x-400*y
# 9.4.2
Se considera la función real de variable real definida por:
$$f(x)=\frac{2x-1}{x^2-x-a}$$
a) Determínense las asíntotas de $f$, especificando los valores del parámetro real $a$ para los cuales $f$ tiene una asíntota vertical, dos asíntotas verticales, o bien no tiene asíntotas verticales.
b) Para $a=-1$, calcúlense los valores reales de $b$ para los cuales se verifica que $\displaystyle\int_0^bf(x)\,dx=0$
~ Contar asíntotas con un discriminante | limites definida
> El numerador es la derivada del denominador: por eso la integral es un logaritmo.
## a)
- $x^2-x-a=0$ tiene discriminante $1+4a$. El numerador solo se anula en $\frac12$.
- Si $a=-\frac14$, el denominador es $\left(x-\frac12\right)^2$ y $f(x)=\frac2{x-\frac12}$: sigue habiendo asíntota.
= Horizontal $y=0$ siempre. Verticales: dos si $a>-\frac14$, $x=\frac{1\pm\sqrt{1+4a}}2$; una si $a=-\frac14$, $x=\frac12$; ninguna si $a<-\frac14$.
## b)
- $\int_0^b\frac{2x-1}{x^2-x+1}\,dx=\ln(b^2-b+1)-\ln1=0$: $b^2-b+1=1$.
= $b=0$ y $b=1$
! Olvidar $b=0$: una integral entre 0 y 0 también vale 0.
%f 1 | (2*x-1)/(x^2-x+1) | | -3.6 4.6 -1.7 1.7
# 9.4.3
Para la construcción de un luminoso de feria se dispone de un contenedor con 200 bombillas blancas, 120 bombillas azules y 80 bombillas rojas. La probabilidad de que una bombilla del contenedor no funcione es igual a 0,01 si la bombilla es blanca, es igual a 0,02 si la bombilla es azul y 0,03 si la bombilla es roja. Se elige al azar una bombilla del contenedor.
a) Calcúlese la probabilidad de que la bombilla elegida no funcione.
b) Sabiendo que la bombilla elegida no funciona, calcúlese la probabilidad de que dicha bombilla sea de color azul
~ Bombillas de feria | bayes condicionada
> Hay 400 bombillas: la mitad blancas, un 30 % azules y un 20 % rojas.
## a)
- $0.5*0.01+0.3*0.02+0.2*0.03=0.005+0.006+0.006$.
= $0.017$
## b)
- $\frac{0.006}{0.017}$.
= $\frac6{17}\approx0.3529$
! Sumar 0,01, 0,02 y 0,03 sin tener en cuenta cuántas hay de cada color.
# 9.1.3
Calcúlese la probabilidad de cada uno de los sucesos siguientes:
a) Obtener dos caras y una cruz en el lanzamiento de tres monedas equilibradas e indistinguibles.
b) Obtener una suma de puntos igual a seis o siete en el lanzamiento de dos dados de seis caras equilibrados e indistinguibles.
~ Monedas y dados iguales | sucesos
> Que no se distingan a la vista no cambia nada: para contar casos igual de probables, se ordenan.
## a)
- 8 resultados ordenados. La cruz puede estar en la primera, la segunda o la tercera moneda.
= $\frac38=0.375$
## b)
- 36 resultados. Suman 6 cinco de ellos y suman 7 seis.
= $\frac{11}{36}\approx0.3056$
! Contar (2, 4) y (4, 2) como un solo caso.
# 9.4.4
Se supone que la cantidad de agua (en litros) recogida cada día en una estación meteorológica se puede aproximar por una variable aleatoria con distribución normal de desviación típica 2 litros. Se elige una muestra aleatoria simple y se obtienen las siguientes cantidades de agua recogidas cada día (en litros):
$$9.1;\quad4.9;\quad7.3;\quad2.8;\quad5.5;\quad6.0;\quad3.7;\quad8.6;\quad4.5;\quad7.6$$
a) Determínese un intervalo de confianza para la cantidad media de agua recogida cada día en dicha estación, con un grado de confianza del 95 %.
b) Calcúlese el tamaño muestral mínimo necesario para que al estimar la media del agua recogida cada día en la estación meteorológica mediante dicha muestra, la diferencia en valor absoluto entre ambos valores sea inferior a 1 litro, con un grado de confianza del 98 %.
~ El agua de diez días | intervalos tamano
> La media de la muestra no la dan: primero se suma y se divide entre 10.
## a)
- $\overline x=\frac{60}{10}=6$. $E=1.96*\frac2{\sqrt{10}}\approx1.24$.
= $(4.76;\,7.24)$ litros
## b)
- Para el 98 %, $z=2.33$. $2.33*\frac2{\sqrt n}<1$: $\sqrt n>4.66$ y $n>21.72$.
= 22 días
! Usar 1,96 en b): la confianza ha cambiado.
# 9.1.1
Se considera la matriz dependiente del parámetro real $k$:
$$A=\M{-1 1 0;1 1 k;k 1 k}$$
a) Determínese los valores de $k$ para los cuales $A$ tiene inversa.
b) Para $k=2$, calcúlese (si existe) $A^{-1}$.
c) Para $k=1$, calcúlese $(A-2A^T)^2$.
**Nota.** La notación $A^T$ representa a la matriz transpuesta de $A$.
~ Inversa, traspuesta y cuadrado | inversa determinantes matrices
> En c) no hace falta la inversa, que con $k=1$ no existe: solo restar y multiplicar.
## a)
- $|A|=k^2-k=k(k-1)$.
= Todos menos $k=0$ y $k=1$.
## b)
- $|A|=2$. La traspuesta de los adjuntos, entre 2.
= $A^{-1}=\frac12\M{0 -2 2;2 -2 2;-1 3 -2}$
## c)
- $A-2A^T=\M{1 -1 -2;-1 -1 -1;1 -1 -1}$, y se multiplica por sí misma.
= $\M{0 2 1;-1 3 4;1 1 0}$
! Elevar al cuadrado cada elemento por separado.
# 9.1.2
Se considera la función real de variable real definida por:
$$f(x)=x^3+ax^2+bx;\quad a,b\in\mathbb{R}$$
a) ¿Qué valores deben tomar $a$ y $b$ para que $f$ tenga un máximo relativo en el punto $P(1,4)$?
b) Para $a=-2$, $b=-8$, determínense los puntos de corte de la gráfica de $f$ con los ejes de coordenadas y determínense los puntos de inflexión de dicha gráfica.
c) Para $a=-2$, $b=-8$, calcúlese el área del recinto plano acotado limitado por la gráfica de $f$ y el eje $OX$.
~ Un trozo por encima y otro por debajo | derivadas curvatura areas
> Entre $-2$ y 0 la curva va por encima del eje y entre 0 y 4, por debajo: el área son dos integrales.
## a)
- $f(1)=1+a+b=4$ y $f'(1)=3+2a+b=0$. $f''(1)=6+2a=-6<0$: es un máximo.
= $a=-6$, $b=9$
## b)
- $x(x^2-2x-8)=x(x+2)(x-4)$. $f''(x)=6x-4=0$ en $\frac23$, donde cambia de signo.
= Cortes $(-2,0)$, $(0,0)$ y $(4,0)$; inflexión en $\left(\frac23,-\frac{160}{27}\right)$.
## c)
- $\int_{-2}^0f=\frac{20}3$ e $\int_0^4f=-\frac{128}3$.
= $\frac{20}3+\frac{128}3=\frac{148}3\approx49.33$ u²
! Integrar de $-2$ a 4 de una vez: los signos se restan.
%f 0 | x^3-6*x^2+9*x | | -.9 4.7 -3 6
%f 2 | x^3-2*x^2-8*x | | -3.2 5.2 -20 9
# 9.1.4
Se supone que el peso de los niños recién nacidos en una cierta región es una variable aleatoria con distribución normal de media 3,25 kg y desviación típica 0,8 kg. Se elige aleatoriamente una muestra de 64 niños recién nacidos en esa región. Sea $\overline X$ la media muestral de los pesos observados.
a) ¿Cuáles son la media y la desviación típica de $\overline X$?
b) ¿Cuál es la probabilidad de que el peso medio de la muestra esté comprendido entre 3,3 kg y 3,5 kg?
~ El peso medio de 64 bebés | media-muestral
> La media de 64 pesos varía ocho veces menos que un peso suelto.
## a)
- $\frac{0.8}{\sqrt{64}}=\frac{0.8}8$.
= Media 3,25 kg y desviación típica 0,1 kg.
## b)
- $P(0.5<Z<2.5)=0.9938-0.6915$.
= $0.3023$
! Tipificar con 0,8.
# 9.2.1
Un hotel adquirió un total de 200 unidades entre almohadas, mantas y edredones, gastando para ello un total de 7500 euros. El precio de una almohada es de 16 euros, el de una manta 50 euros y el de un edredón 80 euros. Además, el número de almohadas compradas es igual al número de mantas más el número de edredones. ¿Cuántas almohadas, mantas y edredones ha comprado el hotel?
~ La ropa de cama del hotel | planteamiento sistemas
> Si las almohadas son tantas como lo demás junto, son la mitad de 200.
- $x$, $y$, $z$: almohadas, mantas y edredones. $x+y+z=200$, $16x+50y+80z=7500$, $x=y+z$.
- $2x=200$: $x=100$. Queda $y+z=100$ y $50y+80z=5900$, es decir, $30z=900$.
= 100 almohadas, 70 mantas y 30 edredones
! Restar 1600 € a las unidades en lugar de al gasto.
# 9.2.2
Se considera la función real de variable real definida por:
$$f(x)=\begin{cases}x^2&\text{si }x<2\\x+a&\text{si }2<=x<=5\\-x^2+5x+b&\text{si }x>5\end{cases}\qquad(a,b\in\mathbb{R})$$
a) Calcúlense los valores de $a$ y $b$ para que la $f$ sea continua en $x=2$ y en $x=5$.
b) Para $a=1$ y $b=6$, calcúlense las derivadas $f'(1)$ y $f'(7)$.
c) Para $a=1$ y $b=6$, calcúlese la integral definida $\displaystyle\int_3^6f(x)\,dx$
~ Cada cosa en su trozo | continuidad derivadas definida
> Antes de derivar o integrar se mira en qué trozo está cada número.
## a)
- En 2: $4=2+a$. En 5: $5+a=-25+25+b$.
= $a=2$, $b=7$
## b)
- 1 está en el primer trozo: $f'(x)=2x$. 7 está en el tercero: $f'(x)=-2x+5$.
= $f'(1)=2$ y $f'(7)=-9$
## c)
- $\int_3^5(x+1)\,dx=10$ e $\int_5^6(-x^2+5x+6)\,dx=-\frac{91}3+\frac{55}2+6=\frac{19}6$.
= $\frac{79}6\approx13.17$
! Usar un solo trozo de 3 a 6.
%f 2 | x^2 ; -9 ; 1.998 & x+1 ; 2 ; 5 & -x^2+5*x+6 ; 5 ; 60 | | -2 7.4 -2 8
%area 2 3 6 79/6
# 9.2.3
La probabilidad de que un vehículo de una cierta compañía de coches tenga un accidente es igual a 0,2. Si uno de los vehículos sufre un accidente, la probabilidad de que necesite la asistencia de una grúa es igual a 0,85. Por otra parte, la probabilidad de que uno de los vehículos necesite la asistencia de una grúa sin haber tenido un accidente es igual a 0,1.
a) Se elige al azar un vehículo de dicha compañía, ¿cuál es la probabilidad de que necesite la asistencia de una grúa?
b) Si el vehículo elegido ha necesitado la asistencia de una grúa, ¿cuál es la probabilidad de que no haya sido por causa de un accidente?
~ Llamar a la grúa | bayes condicionada
> El 0,1 se lee como el 0,85: es la probabilidad de necesitar grúa entre los coches que no han tenido accidente.
## a)
- $0.2*0.85+0.8*0.1=0.17+0.08$.
= $0.25$
## b)
- $\frac{0.08}{0.25}$.
= $0.32$
! Contestar 0,1 en b): esa es la condicionada del revés.
# 9.2.4
Se han elegido al azar 10 televisores de un taller de electrónica y se ha anotado el número de horas que se han necesitado para su reparación. Los resultados han sido:
$$7,\quad5,\quad8,\quad2,\quad4,\quad7,\quad4,\quad1,\quad6,\quad6$$
Se supone que el número de horas de reparación de este tipo de televisores es una variable aleatoria con distribución normal de desviación típica 1,5 horas.
a) Determínese un intervalo de confianza del 90 % para el tiempo medio de reparación.
b) ¿Qué tamaño debe tener la muestra para que el error máximo de la estimación sea 0,5 horas con el mismo nivel de confianza?
~ Diez televisores en el taller | intervalos tamano
> Primero la media de los diez datos; después, el error de siempre con $z=1.645$.
## a)
- $\overline x=\frac{50}{10}=5$. $E=1.645*\frac{1.5}{\sqrt{10}}\approx0.78$.
= $(4.22;\,5.78)$ horas
## b)
- $1.645*\frac{1.5}{\sqrt n}<=0.5$: $\sqrt n>=4.935$ y $n>=24.35$.
= 25 televisores
! Calcular la desviación típica de los datos: ya la dan, 1,5.
# 9.5.1
Una carpintería vende paneles de contrachapado de dos tipos $A$ y $B$. Cada m² de panel del tipo $A$ requiere 0,3 horas de trabajo para su fabricación y 0,2 horas para su barnizado, proporcionando un beneficio de 4 euros. Cada m² de panel del tipo $B$ requiere 0,2 horas de trabajo para su fabricación y 0,2 horas para su barnizado, proporcionando su venta un beneficio de 3 euros. Sabiendo que en una semana se trabaja un máximo de 240 horas de taller de fabricación y 200 horas en el taller de barnizado, calcular los m² de cada tipo de panel que debe vender semanalmente la carpintería para obtener el máximo beneficio. Calcular dicho beneficio máximo.
~ Paneles de contrachapado | pl planteamiento
> Barnizar cuesta lo mismo en los dos tipos: esa restricción es solo $x+y<=1000$.
- $x$, $y$: m² de $A$ y de $B$. $0.3x+0.2y<=240$, $0.2x+0.2y<=200$, $x>=0$, $y>=0$. Beneficio: $4x+3y$.
- Recinto de vértices $(0,0)$, $(800,0)$, $(400,600)$ y $(0,1000)$.
- El beneficio es, en ese orden, 0, 3200, 3400 y 3000.
= 400 m² de $A$ y 600 m² de $B$, con un beneficio de 3400 €.
! Hacer solo paneles $A$ porque dejan más por m²: también gastan más horas.
%op 400,600 4*x+3*y
# 9.5.2
Se considera la función real de variable real definida por:
$$f(x)=\begin{cases}2x+24&\text{si }x<=-3\\x^2+9&\text{si }-3<x<=2\\-x+15&\text{si }x>2\end{cases}$$
a) Represéntese gráficamente la función $f$.
b) Hállese la ecuación de la recta tangente a la gráfica de $f$ en el punto de abscisa $x=1$.
c) Calcúlese el área del recinto plano acotado limitado por la gráfica de $f$ y el eje $OX$.
~ Dos rectas y una parábola | representacion derivadas areas
> Los dos trozos rectos forman triángulos con el eje: solo hay que integrar la parábola.
## a)
- Recta por $(-12,0)$ y $(-3,18)$; parábola con vértice en $(0,9)$, de $(-3,18)$ a $(2,13)$; recta por $(2,13)$ y $(15,0)$.
= Los trozos se unen sin saltos en $(-3,18)$ y $(2,13)$.
## b)
- $f(1)=10$ y $f'(1)=2*1=2$.
= $y=2x+8$
## c)
- Triángulos: $\frac{9*18}2=81$ y $\frac{13*13}2=\frac{169}2$.
- $\int_{-3}^2(x^2+9)\,dx=\frac{35}3+45=\frac{170}3$.
= $\frac{1333}6\approx222.17$ u²
! Buscar cortes de la parábola con el eje: $x^2+9$ nunca vale 0.
%f 0 | 2*x+24 ; -40 ; -3 & x^2+9 ; -3 ; 2 & -x+15 ; 2 ; 60 | | -14 17 -3 21
%f 2 | 2*x+24 ; -40 ; -3 & x^2+9 ; -3 ; 2 & -x+15 ; 2 ; 60 | | -14 17 -3 21
%area 2 -12 15 1333/6
# 9.5.3
En un cierto banco el 30 % de los créditos concedidos son para vivienda, el 50 % se destinan a las empresas y el 20 % son para consumo. Se sabe además que de los créditos concedidos a vivienda, el 10 % resultan impagados, de los créditos concedidos a empresas son impagados el 20 % y de los créditos concedidos para consumo resultan impagados el 10 %.
a) Calcúlese la probabilidad de que un crédito elegido al azar sea pagado.
b) ¿Cuál es la probabilidad de que un crédito elegido al azar se haya destinado a consumo, sabiendo que se ha pagado?
~ Créditos que se pagan | bayes condicionada
> Los datos son de impagados y las preguntas, de pagados: se trabaja con el 90 %, el 80 % y el 90 %.
## a)
- $0.3*0.9+0.5*0.8+0.2*0.9=0.27+0.40+0.18$.
= $0.85$
## b)
- $\frac{0.18}{0.85}$.
= $\frac{18}{85}\approx0.2118$
! Usar en b) el 10 % de impagados.
# 9.5.4
Se supone que el tiempo de una conversación en un teléfono móvil se puede aproximar por una variable aleatoria con distribución normal de desviación típica igual a 1,32 minutos. Se desea estimar la media del tiempo de las conversaciones mantenidas con un error inferior o igual en valor absoluto a 0,5 minutos y con un grado de confianza del 95 %.
a) Calcúlese el tamaño mínimo de la muestra que es necesario observar para llevar a cabo dicha estimación mediante la media muestral.
b) Si se supone que la media del tiempo de las conversaciones es de 4,36 minutos y se elige una muestra aleatoria simple de 16 usuarios, ¿cuál es la probabilidad de que el tiempo medio de las conversaciones de la muestra esté comprendido entre 4 y 5 minutos?
~ Llamadas de móvil | tamano media-muestral
> En b) el intervalo no está centrado en la media: cada extremo se tipifica por su lado.
## a)
- $1.96*\frac{1.32}{\sqrt n}<=0.5$: $\sqrt n>=5.1744$ y $n>=26.77$.
= 27 conversaciones
## b)
- $\frac{1.32}4=0.33$. $\frac{4-4.36}{0.33}\approx-1.09$ y $\frac{5-4.36}{0.33}\approx1.94$.
- $0.9738-(1-0.8621)$.
= $0.8359$
! Restar $0.9738-0.8621$: el primer extremo es negativo.
# 9.6.1
Se considera el siguiente sistema lineal de ecuaciones, dependientes del parámetro real $k$:
$$\begin{cases}x+y+z=3\\x+ky+z=3\\kx-3z=6\end{cases}$$
a) Discútase el sistema según los diferentes valores de $k$.
b) Resuélvase el sistema en el caso en que tenga infinitas soluciones.
c) Resuélvase el sistema para $k=3$.
~ Segunda menos primera | discusion sistemas
> La resta es $(k-1)y=0$: si $k\neq1$, la $y$ es 0 y queda un sistema de dos incógnitas.
## a)
- $|A|=\D{1 1 1;1 k 1;k 0 -3}=-k^2-2k+3=-(k-1)(k+3)$.
- Si $k=1$: la primera y la segunda son iguales.
- Si $k=-3$: $y=0$, así que $x+z=3$, pero la tercera dice $x+z=-2$.
= Determinado si $k\neq1$ y $k\neq-3$; indeterminado si $k=1$; incompatible si $k=-3$.
## b)
- $k=1$: $x=6+3z$ e $y=3-x-z=-3-4z$.
= $x=6+3\lambda$, $y=-3-4\lambda$, $z=\lambda$
## c)
- $k=3$: $y=0$, $x+z=3$ y $x-z=2$.
= $x=\frac52$, $y=0$, $z=\frac12$
! Decir que con $k=-3$ hay infinitas soluciones sin mirar la tercera ecuación.
# 9.6.3
La probabilidad de que a un habitante de cierto pueblo de la Comunidad de Madrid le guste la música moderna es igual a 0,55; la probabilidad de que le guste la música clásica es igual a 0,40 y la probabilidad de que no le guste ninguna de las dos es igual a 0,25. Se elige al azar un habitante de dicho pueblo. Calcúlese la probabilidad de que le guste:
a) al menos uno de los dos tipos de música.
b) la música clásica y también la moderna.
c) sólo la música clásica.
d) sólo la música moderna.
~ Clásica, moderna o ninguna | sucesos
> De cada 100 personas, 25 fuera; las otras 75 se reparten entre los dos gustos y los que tienen ambos.
## a)
- $1-0.25$.
= $0.75$
## b)
- $0.55+0.40-0.75$.
= $0.20$
## c)
- $0.40-0.20$.
= $0.20$
## d)
- $0.55-0.20$.
= $0.35$
! Multiplicar $0.55*0.40$ en b): nadie dice que sean independientes.
# 9.6.2
El beneficio semanal (en miles de euros) que obtiene una central lechera por la producción de leche desnatada está determinado por la función:
$$B(x)=-x^2+7x-10$$
en la que $x$ representa los hectolitros de leche desnatada producidos en una semana.
a) Represéntese gráficamente la función $B(x)$ con $x>=0$.
b) Calcúlense los hectolitros de leche desnatada que debe producir cada semana la central lechera para maximizar su beneficio. Calcúlese dicho beneficio máximo.
c) Calcúlense las cantidades mínima y máxima de hectolitros de leche desnatada que debe producir la central lechera cada semana para no incurrir en pérdidas (es decir, beneficio negativo).
~ Producir ni poco ni mucho | economia optimizacion representacion
> Los cortes con el eje son las producciones con beneficio 0, y el máximo está justo en medio.
## a)
- $-x^2+7x-10=0$ en 2 y 5. Corta al eje $Y$ en $-10$.
= Parábola hacia abajo por $(0,-10)$, $(2,0)$ y $(5,0)$, con vértice en $(3.5;\,2.25)$.
## b)
- $B'(x)=-2x+7=0$: $x=3.5$. $B''=-2<0$. $B(3.5)=2.25$ miles de euros.
= 3,5 hectolitros, con un beneficio de 2250 €.
## c)
- $B(x)>=0$ entre las dos raíces.
= Mínimo 2 hectolitros y máximo 5.
! Dar 2,25 € de beneficio: la función está en miles de euros.
%f 0 | -x^2+7*x-10 ; 0 ; 60 | | -.8 7.6 -12 4
# 9.6.4
Se supone que la estancia (en días) de un cierto hospital se puede aproximar por una variable aleatoria con distribución normal de desviación típica igual a 9 días. De una muestra aleatoria simple formada por 20 pacientes, se ha obtenido una media muestral igual a 8 días.
a) Determínese un intervalo de confianza del 95 % para la estancia media de un paciente en dicho hospital.
b) ¿Cuál debe ser el tamaño muestral mínimo que ha de observarse para que dicho intervalo de confianza tenga una longitud total inferior o igual a 4 días?
~ Días de hospital | intervalos tamano
> Una longitud de 4 días es un error de 2 a cada lado.
## a)
- $E=1.96*\frac9{\sqrt{20}}\approx3.94$.
= $(4.06;\,11.94)$ días
## b)
- $1.96*\frac9{\sqrt n}<=2$: $\sqrt n>=8.82$ y $n>=77.79$.
= 78 pacientes
! Poner 4 días como error máximo.
`);
