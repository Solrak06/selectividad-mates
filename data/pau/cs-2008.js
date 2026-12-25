PAU('cs', String.raw`
# 8.3.1
Un agricultor tiene repartidas sus 10 hectáreas de terreno de barbecho, cultivo de trigo y cultivo de cebada. La superficie dedicada al trigo ocupa 2 hectáreas más que la dedicada a la cebada, mientras que en barbecho tiene 6 hectáreas menos que la superficie total dedicada al cultivo de trigo y cebada. ¿Cuántas hectáreas tiene dedicadas a cada uno de los cultivos y cuántas están en barbecho?
~ Trigo, cebada y barbecho | planteamiento sistemas
> Lo cultivado y el barbecho suman 10 y se llevan 6: con eso ya sale el barbecho.
- $x$, $y$, $z$: hectáreas de trigo, cebada y barbecho. $x+y+z=10$, $x=y+2$, $z=x+y-6$.
- De la primera y la tercera, $2z=4$: $z=2$ y $x+y=8$. Con $x=y+2$, $2y=6$.
= 5 ha de trigo, 3 ha de cebada y 2 ha en barbecho
! Escribir $x+y=z-6$: el que tiene 6 menos es el barbecho.
# 8.3.2
Calcúlese el área de la región plana acotada limitada por las gráficas de las funciones reales de variable real
$$f(x)=x^2-x,\quad g(x)=1-x^2$$
~ Entre dos parábolas | areas
> Una se abre hacia arriba y la otra hacia abajo: entre los dos cortes, $g$ va por encima.
- Cortes: $x^2-x=1-x^2$, es decir, $2x^2-x-1=0$: $x=-\frac12$ y $x=1$.
- $\int_{-1/2}^1(1+x-2x^2)\,dx=\left[x+\frac{x^2}2-\frac{2x^3}3\right]_{-1/2}^1=\frac56+\frac7{24}$.
= $\frac98=1.125$ u²
! Equivocar los signos al sustituir $-\frac12$ en el cubo.
%f 0 | 1-x^2 | x^2-x | -1.7 2.1 -1.6 2.2
%area 0 -0.5 1 9/8
# 8.3.3
En un juego consistente en lanzar dos monedas indistinguibles y equilibradas y un dado de seis caras equilibrado, un jugador gana si obtiene dos caras y un número par en el dado, o bien exactamente una cara y un número mayor o igual a cinco en el dado.
a) Calcúlese la probabilidad de que un jugador gane.
b) Se sabe que una persona ha ganado. ¿Cuál es la probabilidad de que obtuviera dos caras al lanzar las monedas?
~ Dos maneras de ganar | bayes sucesos
> Las dos formas de ganar no pueden darse a la vez: sus probabilidades se suman.
## a)
- Dos caras y par: $\frac14*\frac12=\frac18$. Una cara y 5 o 6: $\frac12*\frac13=\frac16$.
= $\frac18+\frac16=\frac7{24}\approx0.2917$
## b)
- $\frac{1/8}{7/24}$.
= $\frac37\approx0.4286$
! Dar $\frac13$ a «exactamente una cara»: puede salir en la primera moneda o en la segunda.
# 8.3.4
El tiempo en minutos dedicado cada día a escuchar música por los estudiantes de secundaria de una cierta ciudad se supone que es una variable aleatoria con distribución normal de desviación típica igual a 15 minutos. Se toma una muestra aleatoria simple de 10 estudiantes y se obtienen los siguientes tiempos (en minutos):
$$91;\quad68;\quad39;\quad82;\quad55;\quad70;\quad72;\quad62;\quad54;\quad67$$
a) Determínese un intervalo de confianza al 90 % para el tiempo medio dedicado a escuchar música por un estudiante.
b) Calcúlese el tamaño muestral mínimo necesario para conseguir una estimación de la media del tiempo diario dedicado a escuchar música con un error menor que 5 minutos, con un nivel de confianza del 95 %.
~ Minutos de música | intervalos tamano
> Cada apartado lleva su confianza: 1,645 en a) y 1,96 en b).
## a)
- $\overline x=\frac{660}{10}=66$. $E=1.645*\frac{15}{\sqrt{10}}\approx7.80$.
= $(58.20;\,73.80)$ minutos
## b)
- $1.96*\frac{15}{\sqrt n}<5$: $\sqrt n>5.88$ y $n>34.57$.
= 35 estudiantes
! Usar el mismo $z$ en los dos apartados.
# 8.4.1
Un distribuidor de aceite de oliva compra la materia prima a dos almazaras, $A$ y $B$. Las almazaras $A$ y $B$ venden el aceite a 2000 y 3000 euros por tonelada, respectivamente. Cada almazara le vende un mínimo de 2 toneladas y un máximo de 7 y para atender a su demanda, el distribuidor debe comprar en total un mínimo de 6 toneladas. El distribuidor debe comprar como máximo a la almazara $A$ el doble de aceite que a la almazara $B$. ¿Qué cantidad de aceite debe comprar el distribuidor a cada almazara para obtener el mínimo coste? Determínese dicho coste mínimo.
~ Aceite de dos almazaras | pl planteamiento
> Se compra lo justo, 6 toneladas, y lo más posible de la barata: el tope es el doble que de la otra.
- $x$, $y$: toneladas de $A$ y de $B$. $2<=x<=7$, $2<=y<=7$, $x+y>=6$, $x<=2y$. Coste: $2000x+3000y$.
- Recinto de vértices $(4,2)$, $(7,3.5)$, $(7,7)$, $(2,7)$ y $(2,4)$.
- El coste es, en ese orden, 14000, 24500, 35000, 25000 y 16000.
= 4 toneladas de $A$ y 2 de $B$, con un coste de 14000 €.
! Escribir $2x<=y$: el doble es de lo que se compra a $B$.
%op 4,2 0-2000*x-3000*y
# 8.4.2
Se considera la función real de variable real definida por:
$$f(x)=\frac{x^2+x+2}x,\quad x\neq0$$
a) Determínense las asíntotas de $f$.
b) Calcúlense sus máximos y mínimos relativos y determínense sus intervalos de crecimiento.
c) Calcúlese la integral definida $\displaystyle\int_1^2f(x)\,dx$.
~ Repartir el denominador | limites monotonia definida
> $f(x)=x+1+\frac2x$: escrita así, la asíntota, la derivada y la integral se ven directamente.
## a)
- En 0 el numerador vale 2. En el infinito, $\frac2x->0$.
= Vertical $x=0$ y oblicua $y=x+1$.
## b)
- $f'(x)=1-\frac2{x^2}=0$: $x=\pm\sqrt2$. Es positiva fuera de $\left[-\sqrt2,\sqrt2\right]$.
= Crece en $\left(-\infty,-\sqrt2\right)$ y $\left(\sqrt2,+\infty\right)$; decrece en $\left(-\sqrt2,0\right)$ y $\left(0,\sqrt2\right)$. Máximo en $\left(-\sqrt2,1-2\sqrt2\right)$ y mínimo en $\left(\sqrt2,1+2\sqrt2\right)$.
## c)
- $\left[\frac{x^2}2+x+2\ln x\right]_1^2=\frac32+1+2\ln2$.
= $\frac52+2\ln2\approx3.8863$
! Decir que decrece en $\left(-\sqrt2,\sqrt2\right)$: en 0 no hay función.
%f 1 | x+1+2/x | x+1 | -6 6 -7 9
%f 2 | x+1+2/x ; 0.1 ; 60 | | -.6 4 -1 7
%area 2 1 2 5/2+2*ln(2)
# 8.4.3
Se consideran dos sucesos $A$ y $B$ de un experimento aleatorio, tal que:
$$P(A)=\frac14,\quad P(B)=\frac13,\quad P(A\cup B)=\frac12$$
a) ¿Son $A$ y $B$ sucesos independientes? Razónese.
b) Calcúlese $P(\overline A|\overline B)$.
**Nota.** La notación $\overline A$ representa al suceso complementario de $A$.
~ Independencia que ahorra una cuenta | condicionada sucesos
> Si $A$ y $B$ son independientes, sus contrarios también: b) se contesta casi sin calcular.
## a)
- $P(A\cap B)=\frac14+\frac13-\frac12=\frac1{12}$, y $P(A)*P(B)=\frac14*\frac13=\frac1{12}$.
= Sí, son independientes.
## b)
- $\frac{P(\overline A\cap\overline B)}{P(\overline B)}=\frac{1-1/2}{2/3}=\frac34$, que es $P(\overline A)$.
= $\frac34$
! Decir que son independientes porque la intersección no es vacía.
# 8.4.4
El rendimiento por hectárea de las plantaciones de trigo en cierta región, se supone que es una variable aleatoria con una distribución normal con una desviación típica de 1 tonelada por hectárea. Se ha tomado una muestra aleatoria simple de 64 parcelas con una superficie igual a una hectárea cada una, obteniéndose un rendimiento medio de 6 toneladas.
a) ¿Puede asegurarse que el error de estimación del rendimiento medio por hectárea es menor de 0,5 toneladas, con un nivel de confianza del 98 %? Razónese.
b) ¿Qué tamaño mínimo muestral debe tomarse para que el error de estimación sea menor que 0,5 toneladas con un nivel de confianza del 95 %
~ Toneladas por hectárea | tamano intervalos
> En a) se calcula el error con 64 parcelas; en b), las parcelas para un error dado.
## a)
- Para el 98 %, $z=2.33$. $E=2.33*\frac18\approx0.29$, menor que 0,5.
= Sí, se puede asegurar.
## b)
- $1.96*\frac1{\sqrt n}<0.5$: $\sqrt n>3.92$ y $n>15.37$.
= 16 parcelas
! Usar 1,96 en a): la confianza pedida es del 98 %.
# 8.1.4
La edad de la población que vive en residencias de mayores en Madrid sigue una distribución normal de desviación típica 7,3 años. Se toma una muestra aleatoria simple de tamaño 50. ¿Se puede asegurar que la edad media de la población difiere en menos de 2 años de la media de la muestra con un nivel de confianza del 95 %?
~ Por dos personas | tamano intervalos
> El error sale por muy poco mayor que 2: conviene no redondear antes de comparar.
- $E=1.96*\frac{7.3}{\sqrt{50}}\approx2.02$ años, mayor que 2.
- Para conseguirlo, $\sqrt n>\frac{1.96*7.3}2=7.154$: harían falta 52 personas.
= No se puede asegurar.
! Redondear 2,02 a 2 y contestar que sí.
# 8.1.1
Dadas las matrices $A=\M{1 2 1;1 n 1;0 1 1}$, $X=\M{x;y;z}$ y $B=\M{1;0;0}$
a) Hallar los valores de $n$ para los que la matriz $A$ tiene inversa.
b) Resolver la ecuación matricial $A*X=B$ para $n=3$
~ Una ecuación matricial que es un sistema | inversa ecmatriciales sistemas
> $A*X=B$ es un sistema de tres ecuaciones: resolverlo así cuesta menos que calcular la inversa.
## a)
- $|A|=n-2$.
= Todos menos $n=2$.
## b)
- $x+2y+z=1$, $x+3y+z=0$ e $y+z=0$. Segunda menos primera: $y=-1$. Entonces $z=1$ y $x=1-2y-z$.
= $X=\M{2;-1;1}$
! Multiplicar $B$ por la inversa en el orden contrario: $B*A^{-1}$ no se puede hacer.
# 8.1.2
Dada la función real de variable real definida por
$$f(x)=\frac{3x^2}{x^2-4}$$
a) Calcular sus asíntotas y esbozar su gráfica.
b) Hallar la ecuación de la recta tangente a la gráfica de $f$ en $x=0$.
~ Tres asíntotas | limites representacion derivadas
> Es una función par: con dibujar la parte derecha, la izquierda sale por simetría.
## a)
- El denominador se anula en $\pm2$ y el numerador no. En el infinito, $\frac{3x^2}{x^2}=3$.
- $f'(x)=\frac{-24x}{(x^2-4)^2}$: crece antes de 0 y decrece después.
= Verticales $x=2$ y $x=-2$; horizontal $y=3$. Entre $-2$ y 2, una rama hacia abajo con máximo en $(0,0)$; fuera, dos ramas por encima de $y=3$.
## b)
- $f(0)=0$ y $f'(0)=0$.
= $y=0$
! Olvidar la asíntota $x=-2$.
%f 0 | 3*x^2/(x^2-4) | 3 | -7 7 -8 13
# 8.1.3
Un instituto tiene dos grupos de 2º de Bachillerato. El grupo $A$ está formado por 18 alumnas, de las cuales 5 juegan al baloncesto, y 12 alumnos, 7 de los cuales juegan al mismo deporte. El grupo $B$ está formado por 12 alumnas, 4 de ellas jugadoras de baloncesto, y 13 alumnos, 7 de los cuales practican baloncesto.
a) Si se elige un alumno de 2º de bachillerato al azar, calcular la probabilidad de que sea mujer.
b) ¿En qué grupo es más probable elegir al azar un estudiante que juegue al baloncesto?
~ Baloncesto en dos grupos | sucesos condicionada
> En $A$ hay más jugadores, pero también más gente: lo que se compara es la proporción.
## a)
- $18+12=30$ alumnas entre $30+25=55$ estudiantes.
= $\frac{30}{55}=\frac6{11}\approx0.5455$
## b)
- En $A$, $\frac{12}{30}=0.4$. En $B$, $\frac{11}{25}=0.44$.
= En el grupo $B$.
! Comparar 12 jugadores con 11.
# 8.2.1
a) Representar la región del plano definida por el siguiente sistema de inecuaciones:
$$\begin{cases}-x+y<=60\\x+y>=-40\\11x+3y<=40\end{cases}$$
b) Maximizar la función $f(x,y)=10x-y$ en la región obtenida.
c) Minimizar la función $g(x,y)=x-10y$.
~ Un triángulo y dos funciones | pl
> Aquí no se pide que $x$ e $y$ sean positivas: la región pasa por varios cuadrantes.
## a)
- Las rectas se cortan de dos en dos: $y=x+60$, $y=-x-40$ y $11x+3y=40$.
- Recinto de vértices $(-50,10)$, $(20,-60)$ y $(-10,50)$.
= El triángulo con esos tres vértices, con los lados incluidos.
## b)
- $f$ vale, en ese orden, $-510$, 260 y $-150$.
= Máximo 260, en $(20,-60)$.
## c)
- $g$ vale, en ese orden, $-150$, 620 y $-510$.
= Mínimo $-510$, en $(-10,50)$.
! Añadir $x>=0$, $y>=0$ por costumbre.
%op 20,-60 10*x-y
# 8.2.2
Dada la función real de variable real definida por $f(x)=x^3-6x^2+9x$, se pide determinar:
a) Los puntos en los que la gráfica de $f$ corta a los ejes de coordenadas.
b) Los intervalos de crecimiento y decrecimiento de $f$.
c) El área del recinto plano acotado limitado por la gráfica de la función y el eje $OX$.
~ Tocar el eje sin cruzarlo | monotonia areas
> $f(x)=x(x-3)^2$: en 3 hay una raíz doble y la curva toca el eje y vuelve a subir.
## a)
- $x(x-3)^2=0$.
= $(0,0)$ y $(3,0)$
## b)
- $f'(x)=3x^2-12x+9=3(x-1)(x-3)$.
= Crece en $(-\infty,1)$ y $(3,+\infty)$; decrece en $(1,3)$.
## c)
- $\int_0^3(x^3-6x^2+9x)\,dx=\frac{81}4-54+\frac{81}2$.
= $\frac{27}4=6.75$ u²
! Buscar un recinto a la derecha de 3: la curva ya no vuelve al eje.
%f 2 | x^3-6*x^2+9*x | | -.9 4.7 -2 6
%area 2 0 3 27/4
# 8.2.3
La orquesta musiquera está formada por tres tipos de instrumentos, 30 de madera, 15 de viento y 5 de percusión. La víspera de un concierto se ponen enfermos dos músicos. Calcular la probabilidad de que:
a) Ambos toquen instrumentos de viento.
b) Ambos toquen el mismo tipo de instrumento.
~ Dos músicos enfermos | condicionada sucesos
> El segundo enfermo se elige entre 49, no entre 50.
## a)
- $\frac{15}{50}*\frac{14}{49}$.
= $\frac3{35}\approx0.0857$
## b)
- $\frac{30*29+15*14+5*4}{50*49}=\frac{1100}{2450}$.
= $\frac{22}{49}\approx0.4490$
! Elevar $\frac{15}{50}$ al cuadrado: el mismo músico no enferma dos veces.
# 8.2.4
Para conocer la producción media de sus olivos, un olivarero escoge al azar 10 de ellos, pesa su producción de aceitunas, y obtiene los siguientes valores, expresados en kg:
$$175,\quad180,\quad210,\quad215,\quad186,\quad213,\quad190,\quad213,\quad184,\quad195$$
Sabemos que la producción sigue una distribución normal con desviación típica igual a 15,3.
Se pide estimar la producción media del olivar con un nivel de confianza del 95 %.
~ Los kilos de diez olivos | intervalos
> «Estimar con un nivel de confianza» quiere decir dar un intervalo.
- $\overline x=\frac{1961}{10}=196.1$. $E=1.96*\frac{15.3}{\sqrt{10}}\approx9.48$.
= $(186.62;\,205.58)$ kg
! Contestar solo 196,1 kg.
# 8.5.1
Una empresa instala casas prefabricadas de tres tipos $A$, $B$ y $C$. Cada casa de tipo $A$ necesita 10 horas de albañilería, 2 de fontanería y 2 de electricista. Cada casa de tipo $B$ necesita 15 horas de albañilería, 4 de fontanería y 3 de electricista. Cada casa de tipo $C$ necesita 20 horas de albañilería, 6 de fontanería y 5 de electricista. La empresa emplea exactamente 270 horas de trabajo al mes de albañilería, 68 de fontanería y 58 de electricista. ¿Cuántas casas de cada tipo instala la empresa en un mes?
~ Casas prefabricadas | planteamiento sistemas
> La ecuación de albañilería, dividida entre 5, empieza igual que la de electricista: al restarlas queda solo $z$.
- $x$, $y$, $z$: casas de $A$, $B$ y $C$. $10x+15y+20z=270$, $2x+4y+6z=68$, $2x+3y+5z=58$.
- La primera entre 5: $2x+3y+4z=54$. Restada de la tercera, $z=4$.
- $2x+4y=44$ y $2x+3y=38$: $y=6$ y $x=10$.
= 10 casas de tipo $A$, 6 de tipo $B$ y 4 de tipo $C$
! Escribir una ecuación por casa: cada ecuación es un oficio.
# 8.5.2
Se desea fabricar un acuario con base cuadrada y sin tapa, de capacidad 500 dm³. La base y las paredes del acuario han de estar realizadas en cristal. ¿Cuáles deben ser sus medidas para minimizar la superficie total del cristal empleado?
~ Un acuario con poco cristal | optimizacion economia
> Sin tapa hay cinco piezas: la base y cuatro paredes.
- $x$: lado de la base; $h$: altura. $x^2h=500$, así que $h=\frac{500}{x^2}$.
- $S=x^2+4xh=x^2+\frac{2000}x$. $S'(x)=2x-\frac{2000}{x^2}=0$: $x^3=1000$. $S''>0$.
= Base de 10 dm de lado y 5 dm de altura (300 dm² de cristal).
! Contar dos bases: no lleva tapa.
%f 0 | x^2+2000/x ; 1 ; 60 | | -3 26 -90 900
# 8.5.3
Se consideran dos actividades de ocio: $A$ = ver televisión y $B$ = visitar centros comerciales. En una ciudad, la probabilidad de que un adulto practique $A$ es igual a 0,46; la probabilidad de que practique $B$ es igual a 0,33 y la probabilidad de que practique $A$ y $B$ es igual a 0,15.
a) Se selecciona al azar un adulto de dicha ciudad. ¿Cuál es la probabilidad de que no practique ninguna de las dos actividades anteriores?
b) Se elige al azar un individuo de entre los que practican alguna de las dos actividades. ¿Cuál es la probabilidad de que practique las dos actividades?
~ Televisión y centros comerciales | sucesos condicionada
> «De entre los que practican alguna» cambia el total: ya no son todos, son el 64 %.
## a)
- $P(A\cup B)=0.46+0.33-0.15=0.64$.
= $1-0.64=0.36$
## b)
- $\frac{P(A\cap B)}{P(A\cup B)}=\frac{0.15}{0.64}$.
= $\frac{15}{64}\approx0.2344$
! Contestar 0,15 en b).
# 8.5.4
Se supone que la calificación en Matemáticas obtenida por los alumnos de una cierta clase es una variable aleatoria con distribución normal de desviación típica 1,5 puntos. Se elige una muestra aleatoria simple de tamaño 10 y se obtiene una suma de sus calificaciones igual a 59,5 puntos.
a) Determínese un intervalo de confianza al 95 % para la calificación media de la clase.
b) ¿Qué tamaño ha de tener la muestra para que el error máximo de la estimación sea de 0,5 puntos, con el nivel de confianza del 95 %.
~ La nota media de la clase | intervalos tamano
> Dan la suma de las diez notas, no la media: hay que dividir.
## a)
- $\overline x=\frac{59.5}{10}=5.95$. $E=1.96*\frac{1.5}{\sqrt{10}}\approx0.93$.
= $(5.02;\,6.88)$ puntos
## b)
- $1.96*\frac{1.5}{\sqrt n}<=0.5$: $\sqrt n>=5.88$ y $n>=34.57$.
= 35 alumnos
! Centrar el intervalo en 59,5.
# 8.6.1
Se desea invertir una cantidad de dinero menor o igual que 125000 euros, distribuidos entre acciones del tipo $A$ y del tipo $B$. Las acciones del tipo $A$ garantizan una ganancia del 10 % anual, siendo obligatorio invertir en ellas un mínimo de 30000 euros y un máximo de 81000 euros. Las del tipo $B$ garantizan una ganancia del 5 % anual, siendo obligatorio invertir en ellas un mínimo de 25000 euros. La cantidad invertida en acciones del tipo $B$ no puede superar el triple de la cantidad invertida en acciones del tipo $A$. ¿Cuál debe ser la distribución de la inversión para maximizar la ganancia anual? Determínese dicha ganancia máxima.
~ Acciones de dos tipos | pl planteamiento
> Las de tipo $A$ rinden el doble: se compran hasta su tope y el resto va a $B$.
- En miles de euros, $x$ en $A$ e $y$ en $B$: $x+y<=125$, $30<=x<=81$, $y>=25$, $y<=3x$. Ganancia: $0.1x+0.05y$.
- Recinto de vértices $(30,25)$, $(81,25)$, $(81,44)$, $(31.25,93.75)$ y $(30,90)$.
- La ganancia es, en ese orden, 4,25, 9,35, 10,3, 7,8125 y 7,5 miles de euros.
= 81 mil euros (81000 €) en $A$ y 44 mil (44000 €) en $B$, con una ganancia anual de 10300 €.
! Escribir $x<=3y$: el triple es de lo invertido en $A$.
%op 81,44 0.1*x+0.05*y
# 8.6.2
Se considera la función real de variable real definida por:
$$f(x)=\frac{x^2+2}{x^2-4},\quad x\neq\pm2$$
a) Determínense las asíntotas de $f$.
b) Calcúlense sus máximos y mínimos relativos y determínense sus intervalos de crecimiento.
c) Calcúlese la integral definida $\displaystyle\int_3^5(x^2-4)f(x)\,dx$.
~ Una integral que se simplifica | limites monotonia definida
> En c), $(x^2-4)f(x)$ es solo $x^2+2$: el denominador desaparece.
## a)
- El denominador se anula en $\pm2$, donde el numerador vale 6. En el infinito, $\frac{x^2}{x^2}=1$.
= Verticales $x=2$ y $x=-2$; horizontal $y=1$.
## b)
- $f'(x)=\frac{-12x}{(x^2-4)^2}$: positiva si $x<0$ y negativa si $x>0$.
= Crece en $(-\infty,-2)$ y $(-2,0)$; decrece en $(0,2)$ y $(2,+\infty)$. Máximo relativo en $\left(0,-\frac12\right)$; no hay mínimos.
## c)
- $\int_3^5(x^2+2)\,dx=\frac{125-27}3+4$.
= $\frac{110}3\approx36.67$
! Integrar $f$ en vez del producto.
%f 1 | (x^2+2)/(x^2-4) | 1 | -7 7 -6 8
# 8.6.3
Se supone que las señales que emite un determinado telégrafo son *punto* y *raya* y que el telégrafo envía un *punto* con probabilidad $\dfrac37$ y una *raya* con probabilidad $\dfrac47$. Los errores en la transmisión pueden hacer que cuando se envíe un *punto* se reciba una *raya* con probabilidad $\dfrac14$ y que cuando se envíe una *raya* se reciba un *punto* con probabilidad $\dfrac13$.
$$P(raya|punto)=\frac14,\quad P(punto|raya)=\frac13$$
a) Si se recibe una *raya*, ¿cuál es la probabilidad de que se hubiera enviado realmente una *raya*?
b) Suponiendo que las señales se envían con independencia, ¿cuál es la probabilidad de que si se recibe *punto – punto* se hubiera enviado *raya – raya*
~ Un telégrafo con errores | bayes condicionada
> Lo que se envía y lo que se recibe son cosas distintas: cuatro casos, dos con error y dos sin él.
## a)
- Se recibe raya: $\frac37*\frac14+\frac47*\frac23=\frac{41}{84}$. De ahí, $\frac47*\frac23=\frac{32}{84}$ eran rayas.
= $\frac{32}{41}\approx0.7805$
## b)
- Con una señal: $P(\text{enviada raya}|\text{recibido punto})=\frac{16/84}{43/84}=\frac{16}{43}$. Con dos independientes, el cuadrado.
= $\left(\frac{16}{43}\right)^2=\frac{256}{1849}\approx0.1385$
! Multiplicar $\frac13*\frac13$ en b): esa es la probabilidad de recibir los puntos, no de haber enviado las rayas.
# 8.6.4
La duración de la vida de una determinada especie de tortuga se supone que es una variable aleatoria, con distribución normal de desviación típica igual a 10 años. Se toma una muestra aleatoria simple de 10 tortugas y se obtienen las siguientes duraciones, en años:
$$46,\quad38,\quad59,\quad29,\quad34,\quad32,\quad38,\quad21,\quad44,\quad34$$
a) Determínese un intervalo de confianza al 95 % para la vida media de dicha especie de tortugas.
b) ¿Cuál debe ser el tamaño de la muestra observada para que el error de la estimación de la vida media no sea superior a 5 años, con un nivel de confianza del 90 %
~ La vida de las tortugas | intervalos tamano
> Bajar la confianza al 90 % hace que baste con una muestra pequeña.
## a)
- $\overline x=\frac{375}{10}=37.5$. $E=1.96*\frac{10}{\sqrt{10}}\approx6.20$.
= $(31.30;\,43.70)$ años
## b)
- $1.645*\frac{10}{\sqrt n}<=5$: $\sqrt n>=3.29$ y $n>=10.82$.
= 11 tortugas
! Usar 1,96 también en b).
`);
