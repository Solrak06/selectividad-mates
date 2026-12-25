PAU('cs', String.raw`
# 26.5.1
Susana dejó su trabajo como CEO de una multinacional cosmética que utiliza productos químicos por discrepancias con el director general de la empresa. Empleó su indemnización para montar una pequeña empresa de fabricación y distribución de cosmética 100 % natural.
a) (1,5 puntos) Para hacer un preparado de crema hidratante necesita hacer un pedido de aceite de argán, usado en cosmética por sus propiedades hidratantes. Susana trabaja con dos distribuidoras de materia primas, *Saviah* y *Naturaelis*. *Saviah* puede suministrarle como máximo 9 litros de aceite de argán y *Naturaelis* un máximo de 5 litros. Además, ha firmado un acuerdo con *Saviah* por el que se compromete a comprar, en cada pedido, como mínimo 2 litros más de aceite que los que compre a *Naturaelis*. Se ha comprometido a comprar a *Naturaelis* como mínimo 1 litro de aceite de argán en cada pedido. Susana tiene aceite de argán de un pedido anterior por lo que, en este momento, solo puede comprar como máximo 13 litros de aceite de argán para poder conservarlo en óptimas condiciones. En cada pedido, *Saviah* le regala 3 litros de agua destilada por cada litro de aceite de argán que compre y *Naturaelis* 2 litros por cada litro de aceite de argán que compre. Determine la cantidad de aceite de argán que debe comprar a cada una de las distribuidoras de materias primas naturales para obtener como regalo la mayor cantidad de agua destilada.
b) (1 punto) Además de aceite de argán necesita un total de 18 litros de aceite de rosa mosqueta, entre el que tiene almacenado y el que comprará a *Saviah* y *Naturaelis*. A *Naturaelis* compra el doble de aceite de rosa mosqueta del que tiene almacenado. El aceite que compra a *Saviah* es tanto como el que tiene almacenado más el que compra a *Naturaelis*. Determine la cantidad de aceite de rosa mosqueta que compra a cada una de las distribuidoras de materias primas, así como la cantidad que tiene almacenada.
~ Un pedido de aceite: programación lineal y sistema | pl planteamiento sistemas
> En a) hay topes y se busca lo máximo: programación lineal. En b) todo son igualdades: un sistema.
## a)
- $x$ litros a *Saviah*, $y$ a *Naturaelis*. Agua de regalo: $z=3x+2y$.
- Restricciones: $x<=9$, $1<=y<=5$, $x>=y+2$ y $x+y<=13$.
- Vértices de la región: $(3,1)$, $(9,1)$, $(9,4)$, $(8,5)$ y $(7,5)$.
- El agua en cada uno: 11, 29, 35, 34 y 31 litros.
= 9 litros a *Saviah* y 4 a *Naturaelis*: 35 litros de agua.
## b)
- $x$ compra a *Saviah*, $y$ a *Naturaelis*, $z$ tiene almacenados: $x+y+z=18$, $y=2z$, $x=z+y$.
- Todo en función de $z$: $x=3z$, luego $3z+2z+z=18$ y $z=3$.
= 9 litros a *Saviah*, 6 a *Naturaelis* y 3 almacenados.
! Escribir al revés «2 litros más que a *Naturaelis*»: es $x>=y+2$, no $y>=x+2$.
%op 9,4 3*x+2*y
# 26.5.2
Responda únicamente a una de las dos preguntas siguientes, a o b:
a) Se considera la función real de variable real definida por la siguiente expresión:
$$f(x)=\begin{cases}\dfrac{x^2+x}{x-a}&\text{si }x<=3\\2x^2+1&\text{si }x>3\end{cases}$$
a.1) (1,5 puntos) Para $a=1$ calcule el dominio y las asíntotas de la función.
a.2) (1 punto) Para $a=2$ obtenga la ecuación de la recta tangente a la gráfica $f(x)$ en el punto de abscisa $x=0$.
b) (2,5 puntos) Se considera la función real de variable real dada por la siguiente expresión:
$$f(x)=-2x^3+9x^2-12x+a$$
b.1) (1 punto) Determine el valor del parámetro real $a$ para que la función $f(x)$ tenga una primitiva, $F(x)$, que verifique $F(0)=0$ y $F(2)=4$.
b.2) (1,5 puntos) Para $a=9$ determine los cortes con los ejes de coordenadas, así como los intervalos de crecimiento y decrecimiento y los máximos y mínimos relativos de la función $f(x)$.
~ Asíntotas, tangente, primitiva y monotonía | limites derivadas integrales monotonia
> La función está partida en $x=3$: en $-\infty$ manda la fracción y en $+\infty$, la parábola. Las asíntotas se miran por separado.
## a.1)
- El denominador se anula en $x=1$, que está en la rama $x<=3$. Dominio: $\mathbb{R}\setminus\{1\}$.
- En $x=1$ el numerador vale 2: el límite es infinito.
- En $-\infty$: $\frac{x^2+x}{x-1}=x+2+\frac2{x-1}$, y el último sumando tiende a 0.
- En $+\infty$ la función es $2x^2+1$: crece sin asíntota.
= Vertical $x=1$ y oblicua $y=x+2$ solo cuando $x->-\infty$.
## a.2)
- $x=0$ está en la primera rama: $f(x)=\frac{x^2+x}{x-2}$ y $f(0)=0$.
- $f'(x)=\frac{(2x+1)(x-2)-(x^2+x)}{(x-2)^2}$, así que $f'(0)=\frac{-2}4$.
= $y=-\frac12x$
## b.1)
- $F(x)=-\frac{x^4}2+3x^3-6x^2+ax+C$. Con $F(0)=0$, $C=0$.
- $F(2)=-8+24-24+2a=4$.
= $a=6$
## b.2)
- Eje $OY$: $f(0)=9$. Eje $OX$: $x=3$ es raíz, $f(x)=(x-3)(-2x^2+3x-3)$, y el otro factor no tiene raíces reales.
- $f'(x)=-6x^2+18x-12=-6(x-1)(x-2)$: positiva solo entre 1 y 2.
- $f(1)=4$ y $f(2)=5$.
= Cortes $(0,9)$ y $(3,0)$. Decrece en $(-\infty,1)$ y $(2,+\infty)$, crece en $(1,2)$. Mínimo $(1,4)$ y máximo $(2,5)$.
! Buscar la asíntota oblicua en $+\infty$ con la fórmula de la primera rama.
%f 0 | (x^2+x)/(x-1) ; -30 ; 3 & 2*x^2+1 ; 3.0001 ; 9 | | -8 5 -12 40
%f 1 | (x^2+x)/(x-2) ; -9 ; 1.9 | -0.5*x | -3 1.8 -3 2
%f 2 | -2*x^3+9*x^2-12*x+6 | | -.4 3.4 -3 7
%f 3 | -2*x^3+9*x^2-12*x+9 | | -.6 3.6 -2 10
# 26.5.3
Responda únicamente a una de las dos preguntas siguientes, a o b:
a) De dos sucesos $A$ y $B$ se sabe que $P(A)=0.5$, $P(A|B)=\dfrac13$ y $P(A\cup B)=0.9$. Resuelva las siguientes preguntas:
a.1) (1 punto) Obtenga la probabilidad de que ocurra el suceso $B$.
a.2) (1 punto) Calcule la probabilidad de que ocurra el suceso $B$ pero no el suceso $A$.
a.3) (0,5 puntos) Determine razonadamente si los sucesos $A$ y $B$ son independientes. Justifique si son incompatibles.
b) Susana tiene dos cuentas en una red social: una personal y la otra de su marca de cosmética natural. Solo el 20 % de las publicaciones las hace en su cuenta personal. En la cuenta de la marca de cosmética solo el 50 % de las publicaciones recibe más de 100 *likes*, mientras que este porcentaje es del 70 % en su cuenta personal.
b.1) (1,3 puntos) Una clínica estética se ha puesto en contacto con ella para ofrecerle una promoción por el porcentaje de sus publicaciones que obtienen más de 100 *likes*. Determine cuál es dicho porcentaje.
b.2) (1,2 puntos) Obtenga la probabilidad de que una publicación que no haya recibido más de 100 *likes* hubiera sido publicada en su cuenta personal.
~ Sucesos con condicionada; dos cuentas de una red social | sucesos condicionada bayes
> En a), la intersección es la tercera parte de $P(B)$: queda una ecuación con una incógnita. En b), un árbol de dos ramas.
## a.1)
- $P(A\cap B)=\frac13P(B)$. En la unión: $0.9=0.5+P(B)-\frac13P(B)$.
- $\frac23P(B)=0.4$.
= $P(B)=0.6$
## a.2)
- $P(A\cap B)=0.2$. $P(B\cap\overline A)=0.6-0.2$.
= $0.4$
## a.3)
- $P(A)*P(B)=0.3\neq0.2$. Y $P(A\cap B)=0.2\neq0$: pueden ocurrir a la vez.
= Ni independientes ni incompatibles.
## b.1)
- Personal: $0.2*0.7=0.14$. Marca: $0.8*0.5=0.4$.
= El 54 %.
## b.2)
- Sin llegar a más de 100: $1-0.54=0.46$. De la cuenta personal: $0.2*0.3=0.06$.
- $P=\frac{0.06}{0.46}$.
= $\approx0.130$
! Confundir independientes con incompatibles: son cosas distintas.
# 26.5.4
La cosmética natural se sitúa como un segmento relevante y en expansión en el mercado cosmético español. Una investigación realizada por Susana sugiere que el 83 % de los clientes de una plataforma de comercio electrónico especializada en productos cosméticos manifiestan preferencia por productos de cosmética natural.
Responda únicamente a una de las dos preguntas siguientes, a o b:
a.1) (1,2 puntos) Determine el número mínimo de clientes de la plataforma que Susana debería seleccionar en una muestra aleatoria simple para estimar esta proporción, de manera que, con un nivel de confianza del 98,8 %, el margen de error en la estimación no supere el 4 %.
a.2) (1,3 puntos) Se selecciona una muestra aleatoria de 100 clientes de la plataforma de comercio electrónico para estudiar sus hábitos de compra. Asumiendo que la proporción poblacional es $p=0.8$, y utilizando la aproximación por la distribución normal, calcule la probabilidad de que al menos el 70 %, pero menos de $3/4$ de los clientes seleccionados en dicha muestra tengan preferencia en sus compras por productos de cosmética natural.
b) (2,5 puntos) La plataforma de comercio electrónico especializada en productos cosméticos que ha investigado Susana sabe que el gasto anual de sus clientes se puede aproximar por una distribución normal de media $\mu$ euros y desviación típica $\sigma=25$ euros.
b.1) (1,3 puntos) Se toma una muestra aleatoria simple de 81 clientes de la plataforma resultando ser su gasto medio mensual de 310 euros. Obtenga un intervalo de confianza para estimar el gasto medio de todos los clientes con un nivel de confianza del 99,4 %.
b.2) (1,2 puntos) Suponiendo que el verdadero valor del parámetro es $\mu=300$ euros, calcule la probabilidad de que, elegido al azar un cliente de la plataforma, su gasto mensual esté comprendido entre 260 y 330 euros (ambos incluidos).
~ Proporción e intervalo para la media | proporcion tamano intervalos normal
> En a) se estima una proporción; en b), una media. Y b.2) habla de un solo cliente: ahí no se divide entre $\sqrt n$.
## a.1)
- Confianza 98,8 %: queda un 0,6 % en cada cola y $z=2.51$.
- $n>=\left(\frac{2.51}{0.04}\right)^2*0.83*0.17\approx555.6$.
= 556 clientes.
## a.2)
- La proporción de la muestra sigue $N\left(0.8;\,\sqrt{\frac{0.8*0.2}{100}}\right)=N(0.8;\,0.04)$.
- $P(0.70<=\hat p<0.75)=P(-2.5<=Z<-1.25)=0.9938-0.8944$.
= $\approx0.0994$
## b.1)
- Confianza 99,4 %: $z=2.75$. Error: $2.75*\frac{25}{\sqrt{81}}\approx7.64$.
= $(302.36;\,317.64)$ euros
## b.2)
- $X\sim N(300;\,25)$: $P(260<=X<=330)=P(-1.6<=Z<=1.2)=0.8849-0.0548$.
= $0.8301$
! Redondear 555,6 a la baja: con 555 el error se pasa.
! Dividir la desviación entre $\sqrt{81}$ en b.2).
# 26.3.1
Una empresa textil fabrica dos tipos de pantalones: premium y básicos. La dirección necesita optimizar la producción para maximizar los beneficios del próximo mes. Cada pantalón premium requiere 1,5 kg de algodón y 40 minutos de mano de obra, generando un beneficio de 25 euros. Cada pantalón básico requiere 1 kg de algodón y 10 minutos de mano de obra para generar un beneficio de 10 euros. La producción debe someterse a las siguientes restricciones:
* Disponibilidad de algodón: 600 kg.
* Tiempo de trabajo disponible: 12000 minutos.
* Por contrato con un cliente mayorista, deben producir al menos 100 pantalones premium.
* La demanda de pantalones básicos es limitada: no más de 360 unidades.
a) (1,2 puntos) Defina las variables de decisión y plantee la función objetivo que representa el beneficio total. Plantee también todas las restricciones del problema. Represente gráficamente la región factible.
b) (1,3 puntos) Determine cuántos pantalones de cada tipo debe producir la empresa para maximizar el beneficio. ¿Cuál es el beneficio máximo?
~ Producción de pantalones | pl
> Dos recursos que se gastan, un mínimo y un tope: cuatro rectas. El máximo está en un vértice.
## a)
- $x$ pantalones premium, $y$ básicos. Beneficio: $B(x,y)=25x+10y$.
- Algodón: $1.5x+y<=600$. Tiempo: $40x+10y<=12000$, es decir, $4x+y<=1200$. Además, $x>=100$ y $0<=y<=360$.
- Algodón y tiempo se cortan en $2.5x=600$: $(240,240)$. El algodón corta a $y=360$ en $x=160$.
= Región de vértices $(100,0)$, $(300,0)$, $(240,240)$, $(160,360)$ y $(100,360)$.
## b)
- Beneficio en cada vértice: 2500, 7500, 8400, 7600 y 6100 euros.
= 240 pantalones premium y 240 básicos: 8400 euros.
! Olvidar $y>=0$: no se pueden fabricar menos de cero.
%op 240,240 25*x+10*y
# 26.3.2
Responda únicamente a una de las dos preguntas siguientes, a o b:
a) Tenemos una baraja de dorso azul que contiene 60 cartas de diamantes y 40 cartas de tréboles y otra baraja de dorso verde que contiene 30 cartas de diamantes y 70 cartas de tréboles. Además, tenemos una bolsa con 2 bolas azules y 4 bolas verdes. Se saca una bola de la bolsa. Si la bola es azul, se saca una carta al azar de la baraja azul. Si la bola es verde, se saca una carta al azar de la baraja de dorso verde.
a.1) (1,5 puntos) Calcule la probabilidad de que se saque una carta de diamantes.
a.2) (1 punto) Si la carta extraída es de tréboles, ¿cuál es la probabilidad de que su dorso sea verde?
b) Sean $A$ y $B$ dos sucesos de un experimento aleatorio, siendo $P(A)=\dfrac23$, $P(B)=\dfrac13$ y $P(\overline A\cap\overline B)=\dfrac16$. Calcule, razonadamente e indicando qué resultados matemáticos se usan, las probabilidades pedidas a continuación:
b.1) (0,5 puntos) $P(A\cup B)$
b.2) (0,5 puntos) $P(A\cap B)$
b.3) (0,5 puntos) $P(\overline B|A)$
b.4) (0,5 puntos) $P(\overline A|A\cap B)$
b.5) (0,5 puntos) $P(\overline A|\overline B)$
*Nota:* $\overline A$ denota al suceso contrario (o complementario) del suceso $A$.
~ Barajas y bolas; sucesos contrarios | bayes condicionada sucesos
> La bola decide la baraja: ese es el primer paso del árbol. En b), todo sale de la unión, que es lo contrario de «ninguno».
## a.1)
- Bola azul: $\frac26=\frac13$; verde: $\frac23$. Diamantes: $0.6$ en la azul y $0.3$ en la verde.
- $\frac13*0.6+\frac23*0.3=0.2+0.2$.
= $0.4$
## a.2)
- Tréboles: $1-0.4=0.6$. Con dorso verde: $\frac23*0.7=\frac7{15}$.
- $\frac{7/15}{0.6}$.
= $\frac79\approx0.778$
## b.1)
- Ley de De Morgan: $\overline A\cap\overline B$ es lo contrario de $A\cup B$.
= $1-\frac16=\frac56$
## b.2)
- Probabilidad de la unión: $\frac56=\frac23+\frac13-P(A\cap B)$.
= $\frac16$
## b.3)
- Definición de condicionada: $\frac{P(A)-P(A\cap B)}{P(A)}=\frac{1/2}{2/3}$.
= $\frac34$
## b.4)
- Si ha ocurrido $A\cap B$, ha ocurrido $A$: no puede darse $\overline A$.
= $0$
## b.5)
- $\frac{P(\overline A\cap\overline B)}{P(\overline B)}=\frac{1/6}{2/3}$.
= $\frac14$
! Calcular $P(\overline A|\overline B)$ como $1-P(A|B)$: cambia también lo que se sabe.
# 26.3.3
Responda únicamente a una de las dos preguntas siguientes, a o b:
a) Consideremos la función
$$f(x)=\begin{cases}e^{2x+3}&\text{si }x<=1\\\dfrac{x^2+5x+2}{2x+3}&\text{si }x>1\end{cases}$$
a.1) (1 punto) Calcule el área limitada por la función dada y el eje de abscisas en el intervalo $[-1,1]$.
a.2) (0,5 puntos) Estudie la continuidad de la función.
a.3) (1 punto) Estudie el crecimiento y decrecimiento de la función en el intervalo $(1,\infty)$.
b) Dada la función $g(x)=x^3+bx^2-9x+d$ ($b$ y $d$ son números reales).
b.1) (1 punto) Calcule qué valores deben tomar $b$ y $d$ para que $g(x)$ tenga un extremo relativo en $x=3$ y la gráfica de $g(x)$ pase por el punto $(2,10)$.
b.2) (1,5 puntos) Para $b=3$ y $d=0$, calcule los máximos y mínimos, relativos y absolutos, de la función en el intervalo cerrado $[-4,2]$.
~ Función a trozos, área y extremos absolutos | areas continuidad monotonia
> En un intervalo cerrado, los extremos absolutos pueden estar en las puntas: hay que calcular también ahí.
## a.1)
- En $[-1,1]$ manda $e^{2x+3}$, siempre positiva. Primitiva: $\frac{e^{2x+3}}2$.
= $\frac{e^5-e}2\approx72.85$ u²
## a.2)
- Cada rama es continua: el denominador se anula en $-\frac32$, fuera de $x>1$.
- En $x=1$: por la izquierda, $e^5\approx148.4$; por la derecha, $\frac85$.
= Continua en $\mathbb{R}\setminus\{1\}$; en $x=1$, salto finito.
## a.3)
- $f'(x)=\frac{(2x+5)(2x+3)-2(x^2+5x+2)}{(2x+3)^2}=\frac{2x^2+6x+11}{(2x+3)^2}$.
- Con $x>1$, todos los sumandos de arriba son positivos.
= Creciente en todo $(1,+\infty)$.
## b.1)
- $g'(x)=3x^2+2bx-9$. $g'(3)=18+6b=0$, luego $b=-3$.
- $g(2)=8-12-18+d=10$, luego $d=32$. Y $g''(3)=12\neq0$: es un extremo de verdad, un mínimo.
= $b=-3$ y $d=32$
## b.2)
- $g(x)=x^3+3x^2-9x$ y $g'(x)=3(x+3)(x-1)$: ceros en $-3$ y $1$, los dos dentro.
- $g(-4)=20$, $g(-3)=27$, $g(1)=-5$ y $g(2)=2$.
= Máximo relativo y absoluto en $(-3,27)$; mínimo relativo y absoluto en $(1,-5)$.
! Dar los extremos absolutos sin mirar qué valen en $-4$ y $2$.
%f 0 | exp(2*x+3) ; -9 ; 1 & (x^2+5*x+2)/(2*x+3) ; 1.0001 ; 30 | | -1.8 2.6 -15 160
%f 2 | (x^2+5*x+2)/(2*x+3) ; 1 ; 30 | | -.5 9 -.6 7
%f 3 | x^3-3*x^2-9*x+32 | | -3.4 5.4 -5 42
%f 4 | x^3+3*x^2-9*x | | -4.6 2.6 -9 31
%area 0 -1 1 (e**5-e)/2
# 26.3.4
Responda únicamente a una de las dos preguntas siguientes, a o b:
a) Una cadena de gimnasios quiere estudiar el perfil de sus clientes. Se asume que la edad de sus clientes sigue una distribución normal con media $\mu=35$ años y desviación típica $\sigma=12$ años.
a.1) (1 punto) Calcule la probabilidad de que un cliente elegido al azar tenga entre 30 y 45 años, ambos inclusive.
a.2) (1,5 puntos) Se ha tomado una muestra aleatoria de 150 clientes y se ha observado que, para dicha muestra, la edad media es de 36,5 años. Calcule el intervalo de confianza al 92 % para la edad media de los clientes del gimnasio. Si el nivel de confianza para la edad media de los clientes del gimnasio fuera del 98 % justifique si la amplitud del intervalo sería mayor o menor.
b) El peso de los paquetes de pipas de girasol que produce una determinada empresa sigue una distribución normal con media $\mu=250$ gramos y desviación típica $\sigma=8$ gramos.
b.1) (1 punto) ¿Qué porcentaje de paquetes tienen un peso comprendido entre 240 y 255 gramos?
b.2) (1,5 puntos) La empresa quiere establecer un control de calidad rechazando aquellos paquetes cuyo peso se desvíe excesivamente del peso medio. Si decide rechazar el 5 % de los paquetes (el 2,5 % de los más ligeros y el 2,5 % de los más pesados), ¿entre qué valores debe estar el peso de un paquete para ser aceptado?
~ Edades y pesos normales; intervalo de confianza | normal intervalos
> Para un solo cliente o un solo paquete se tipifica con $\sigma$. Para la media de una muestra, con $\frac\sigma{\sqrt n}$.
## a.1)
- $X\sim N(35;\,12)$. $\frac{45-35}{12}\approx0.83$ y $\frac{30-35}{12}\approx-0.42$.
- $P(Z<=0.83)-P(Z<=-0.42)=0.7967-(1-0.6628)$.
= $\approx0.4595$
## a.2)
- 92 %: $z=1.75$. Error: $1.75*\frac{12}{\sqrt{150}}\approx1.71$.
- Con un 98 %, $z=2.33$: el error crece y, con él, la amplitud.
= $(34.79;\,38.21)$ años. Al 98 % sería mayor: más seguridad pide un intervalo más ancho.
## b.1)
- $\frac{255-250}8=0.625$ y $\frac{240-250}8=-1.25$.
- $0.7340-0.1056=0.6284$.
= El 62,84 %, aproximadamente.
## b.2)
- Se deja un 2,5 % en cada cola: $z=\pm1.96$.
- $250\pm1.96*8=250\pm15.68$.
= Entre 234,32 y 265,68 gramos.
! Buscar en la tabla 0,95 en vez de 0,975 al dejar un 5 % repartido en dos colas.
# 26.4.1
Responda los dos apartados.
Se está realizando un estudio sobre las ventas de mochilas de una marca deportiva en los pequeños establecimientos de una gran ciudad. Esta marca tiene dos tipos de mochilas, unas realizadas con material impermeable, que están indicadas preferentemente para deportes acuáticos, y otras fabricadas en lona no impermeable.
a) (1,3 puntos) Se supone que el precio de las mochilas sigue una distribución normal con desviación típica de 25 euros. Si se ha seleccionado una muestra de 50 comercios y se ha obtenido que el precio medio de venta de estas mochilas es de 43,55 euros, obtenga un intervalo de confianza al 97,8 % para la media de la distribución.
b) (1,2 puntos) Si se desea saber cuál es la proporción de clientes que prefieren las mochilas realizadas con material impermeable, ¿cuál es el número de comercios necesario para que dicha proporción tenga un error de muestreo inferior al 5 %? Utilice un nivel de confianza del 95 %. Considere el caso más conservador en el que $p=q=0.5$.
# 26.4.2
Responda únicamente a una de las dos preguntas siguientes: a) o b).
a) (2,5 puntos) Dadas las matrices:
$$A=\M{1 3 1;2 0 1},\quad B=\M{1 0;1 1;0 1},\quad C=\M{5 0;0 -1}$$
a.1) (1 punto) Calcule, si existe, la matriz $D=(AB+I)^{-1}$, donde $M^{-1}$ significa la matriz inversa de $M$ e $I$ es la matriz identidad.
a.2) (1,5 puntos) Obtenga, si existe, el valor de $k$ para que se verifique $AA^t-kB^tB=C$, donde $M^t$ representa la matriz transpuesta de la matriz $M$.
b) (2,5 puntos) Se considera el siguiente sistema de ecuaciones dependiente del parámetro real $a$.
$$\begin{cases}3x+ay=1\\2x-y+az=1\\x-3y+2z=1\end{cases}$$
b.1) (1,5 puntos) Discuta la solución del sistema para los diferentes valores de $a$.
b.2) (1 punto) Resuelva el sistema para el valor $a=3$.
# 26.4.3
Responda únicamente a una de las dos preguntas siguientes: a) o b).
a) Se está realizando un estudio sobre la utilización de IA por parte de los estudiantes universitarios en la elaboración de trabajos académicos. En dicho estudio participan un 30 % de estudiantes de Humanidades, un 45 % de estudiantes de Ciencias y un 25 % de estudiantes de Derecho. Además, por estudios anteriores, se estima que, en Humanidades el 15 % de los estudiantes utilizan la IA, en Ciencias el 5 % y en Derecho el 25 %.
a.1) (0,9 puntos) Obtenga la probabilidad de que, elegido un trabajo al azar, haya sido realizado con la IA.
a.2) (0,8 puntos) Si se selecciona un trabajo que no ha sido realizado con la IA, obtenga la probabilidad de que pertenezca a un estudiante de Derecho.
a.3) (0,8 puntos) En la Facultad de Derecho, el detector de IA utilizado para este estudio tiene un 90 % de probabilidad de detectar los trabajos que realmente fueron realizados con IA, mientras que en un 8 % de las ocasiones clasifica los trabajos como realizados con la IA cuando realmente no se han realizado con dicha herramienta. Si al pasar un trabajo de un estudiante de Derecho por el detector este señala que se ha realizado con la IA, ¿cuál es la probabilidad de que efectivamente se haya realizado con la IA?
b) Se consideran dos sucesos $A$ y $B$ tales que
$$P(A\cap B)=0.1\qquad P(\overline A\cap\overline B)=0.7\qquad P(A|B)=0.4$$
Resuelva las siguientes preguntas:
b.1) (0,5 puntos) $P(B)$
b.2) (0,5 puntos) $P(A\cup B)$
b.3) (0,5 puntos) $P(A)$
b.4) (0,5 puntos) $P(\overline A|\overline B)$
b.5) (0,5 puntos) ¿Son independientes los sucesos $A$ y $B$? Justifique la respuesta
*Nota:* $\overline S$ denota el suceso complementario (contrario) del suceso $S$.
# 26.4.4
Responda únicamente a una de las dos preguntas siguientes: a) o b).
a) Sea la función real de variable real definida por
$$f(x)=\begin{cases}e^{-3x+2}&\text{si }x<0\\\dfrac{x^2-4x+2}{x+1}&\text{si }x>=0\end{cases}$$
a.1) (0,5 puntos) Determine razonadamente el dominio de la función.
a.2) (1 punto) Estudie la continuidad de la función en $x=0$.
a.3) (1 punto) Determine los intervalos de crecimiento y decrecimiento de la función. ¿Existe algún extremo de esta función?
b) (2,5 puntos) Considera la función real de variable real
$$f(x)=x^3+3x^2+ax+b$$
b.1) (1 punto) Obtenga los valores de $a$ y $b$ para que la recta tangente a la función en el punto $(1,2)$ sea horizontal.
b.2) (1,5 puntos) Si $a=-10$ y $b=0$, calcule el área delimitada por la función, el eje horizontal y las rectas $x=1$ y $x=3$.
# 26.1.1
Responda los dos apartados.
En la Comunidad Autónoma de Aragón se encuentra la única Denominación de Origen Protegida (DOP) de melocotón, el *Melocotón de Calanda*, que celebró su 26.º aniversario en 2025. El Departamento de Agricultura de Aragón registró comercialmente para la DOP tres variedades tradicionales de este producto, *Jesca, Calante y Evaisa*. La DOP exige unas características que deben cumplir sus frutos en cuanto a su aspecto, coloración, calibre, dureza, contenido en azúcar, etc.
a) (1 punto) La información recogida durante estos años permite indicar que el peso de los melocotones de la variedad Jesca puede ser aproximado por una distribución normal con desviación típica 50 gramos. Determine el número mínimo de melocotones que sería necesario seleccionar en una muestra aleatoria simple para estimar el peso medio de los melocotones de esta variedad de manera que, con un nivel de confianza del 96,8 %, el margen de error en la estimación no supere los 15 gramos.
b) (1,5 puntos) Durante los dos últimos meses de crecimiento, los melocotones de la DOP *Melocotón de Calanda* permanecen embolsados uno a uno en el propio árbol mediante bolsas protectoras que garantizan su pureza y evitan el contacto con productos fitosanitarios. Se calcula que en la última campaña se embolsaron unos 250 millones de melocotones. Pese a ello, las tormentas de verano con granizo pueden dañar un 5 % de los frutos. En una cooperativa de las empresas certificadas se reciben melocotones para su comercialización como DOP y se inspecciona una muestra aleatoria simple de 400 melocotones. Obtenga el número esperado de melocotones no dañados y calcule, aproximando por la distribución normal adecuada, la probabilidad de que al menos 375 melocotones no estén dañados.
# 26.1.2
Responda únicamente a una de las dos preguntas siguientes: a) o b).
a) Se consideran las matrices $A$ y $B$ dadas por:
$$A=\M{-1 -1;4 5}\quad B=\M{1 -1 1}$$
a.1) (1,5 puntos) Calcule la matriz $C$ tal que $(I+2C^t)^{-1}=A$, donde $I$ es la matriz identidad de orden dos.
a.2) (1 punto) Calcule, si es posible, la matriz $D$ tal que $D^t=\dfrac{B^tB}{|BB^t|}$.
*Nota:* para cualquier matriz $M$, $M^t$ indica su matriz traspuesta.
b) El azafrán ecológico es una especia culinaria muy apreciada y costosa. Una empresa lo envasa y comercializa en distintos formatos: sobres de papel reciclado, cajas de plástico y cajas de metal. Cada uno de ellos se envasa en una línea de envasado diferente. Se sabe que el total del azafrán pendiente de envasar a última hora de un día determinado se podría distribuir bien en 15 sobres de papel y 4 cajas de plástico, o bien en 4 cajas de plástico y 3 cajas de metal. Por otra parte, el contenido de un sobre de papel más el de una caja de plástico es 5 gramos inferior que el de una caja de metal. Además, si al total del contenido de 5 cajas de plástico se le añade un gramo más de azafrán, se dobla la capacidad conjunta de los otros dos envases. Indique cuántos gramos de azafrán contiene cada uno de los envases en que puede comercializarse el azafrán.
# 26.1.3
Responda únicamente a una de las dos preguntas siguientes: a) o b).
a) Dada la función real de variable real definida por la siguiente expresión:
$$f(x)=\begin{cases}\dfrac{x-1}{3-x}&\text{si }x<1\\\dfrac{2-x}{3+x}&\text{si }x>=1\end{cases}$$
a.1) (1,3 puntos) Estudie la continuidad de $f(x)$ en el punto $x=1$ y determine sus asíntotas.
a.2) (1,2 puntos) Calcule el área de la región acotada del plano delimitada por la gráfica de la función $g(x)=(3x^2+9x)f(x)$, el eje de abscisas y las rectas $x=1$ y $x=3$.
b) Dada la función real de variable real $f(x)=\dfrac{2x^2-3x}a$ donde $a>0$ es un parámetro real.
b.1) (1,2 puntos) Determine los cortes con los ejes de coordenadas, así como los intervalos de crecimiento y decrecimiento de la función.
b.2) (1,3 puntos) Determine el valor de $a$ para que la función $f(x)$ tenga una primitiva, $F(x)$, que verifique $F(0)=2$ y $F(3)=7$.
# 26.1.4
Responda únicamente a una de las dos preguntas siguientes: a) o b).
a) De dos sucesos $A$ y $B$ sabemos que: $P(B)=0.5$, $P(A|B)=0.2$ y $P(A\cup B)=0.8$.
a.1) (0,8 puntos) Obtenga la probabilidad de que no ocurra ninguno de los dos sucesos.
a.2) (0,7 puntos) Calcule la probabilidad de que ocurra el suceso $B$ pero no el suceso $A$.
a.3) (1 punto) Justifique razonadamente si los sucesos $A$ y $B$ son independientes.
b) En una comunidad de vecinos se ha realizado una votación para analizar la conveniencia de instalar placas solares como medida de ahorro energético. El 26 % de los propietarios votaron en blanco y el resto se repartieron por igual entre los favorables a esta medida y los que votaron en contra. Un 10 % de los que votaron en blanco son propietarios que tienen la vivienda alquilada. Entre los propietarios favorables a esta medida, un 18 % también la tienen alquilada y sólo un 5 % la tienen alquilada entre los propietarios que votaron en contra. Como no hay voluntarios, el presidente de la Comunidad para el próximo año se elegirá por sorteo entre los propietarios de todas las viviendas.
b.1) (1 punto) ¿Cuál es la probabilidad de que el futuro presidente de la comunidad de vecinos tenga la vivienda alquilada?
b.2) (1,5 puntos) Una vez realizado el sorteo, se comprueba que el nuevo presidente no tiene su vivienda alquilada. ¿Cuál es la probabilidad de que estuviera a favor de la instalación de placas solares en la votación realizada?
# 26.2.1
Responda los dos apartados.
El barómetro de octubre de 2025 del Centro de Investigaciones Sociológicas (CIS) recoge las entrevistas realizadas a una muestra de 4029 personas. La Pregunta 10R plantea al entrevistado: «¿Cuál es, a su juicio, el principal problema que existe actualmente en España? ¿Y el segundo? ¿Y el tercero?». De los 333 entrevistados entre 18 y 24 años, un 35,5 % mencionan como alguno de los tres problemas «la vivienda», un 26,7 % «la inmigración» y un 25,1 % «los problemas relacionados con la calidad del empleo». En los barómetros de septiembre y julio de 2025, «la vivienda» fue mencionada como respuesta a la Pregunta 10R por el 31,9 % y el 29,3 % de los jóvenes en la misma franja de edad, respectivamente.
a) (1,5 puntos) Calcule el intervalo de confianza al 95 % para la proporción de jóvenes de 18 a 24 años que consideran la vivienda como uno de los tres principales problemas de España en octubre de 2025.
b) (1 punto) Para el barómetro de noviembre se desea volver a estimar la proporción de jóvenes de 18 a 24 años que consideran la vivienda como uno de los tres principales problemas de España. Se quiere que esta estimación tenga un margen de error de cinco puntos porcentuales y un nivel de confianza del 97 %. Calcule el tamaño de muestra que sería necesario asumiendo que la proporción es $p=0.355$.
# 26.2.2
Responda únicamente a una de las dos preguntas siguientes: a) o b).
a) (2,5 puntos) Considera la función real de variable real $f(x)=x(1-x^2)+e^{-\lambda x}$, donde $\lambda$ es un parámetro real sin especificar.
a.1) (1 punto) Calcule $F(x)$, la primitiva de $f(x)$, tal que $F(0)=1$.
a.2) (1 punto) Obtenga el área entre la curva de $f(x)$ y el eje horizontal en el intervalo $[0,1]$.
a.3) (0,5 puntos) ¿Para qué valores de $\lambda$ es $f'(0)$ positiva?
b) Sea la función real de variable real definida por
$$f(x)=\begin{cases}\dfrac{x+2}{(x-2)^2}&\text{si }x<0\\\dfrac{x^2+x^3}{x^2+1}&\text{si }x>=0\end{cases}$$
b.1) (0,5 puntos) Determine razonadamente el dominio de $f(x)$.
b.2) (0,5 puntos) Estudie la continuidad de $f(x)$ en $x=0$.
b.3) (0,5 puntos) Calcule la asíntota de $f(x)$ cuando $x->-\infty$.
b.4) (1 punto) Calcule las asíntotas de $f(x)$ cuando $x->+\infty$.
# 26.2.3
Responda únicamente a una de las dos preguntas siguientes: a) o b).
a) (2,5 puntos) Considere las siguientes matrices: $A=\M{1/2 1 3/2;1 1/2 1;3/2 1 1/2}$ y $B=\M{1 0 0;0 1/2 0;0 0 1/4}$
a.1) (1,5 puntos) Calcule la matriz $X$ en la ecuación matricial $AXB=A+B$.
a.2) (1 punto) Calcule el determinante $|C^2B|$, siendo $C=2(A^{-1})^t$.
*Nota:* $M^t$ denota la matriz traspuesta de la matriz $M$.
b) (2,5 puntos) Considere la región $S$ del plano delimitada por las siguientes restricciones:
$$x<=6,\quad3y-2x<=10,\quad3y>=2-2x,\quad x<=10-y,\quad y>=x-6.$$
b.1) (2 puntos) Calcule las coordenadas de los vértices de $S$ y represente gráficamente la región $S$.
b.2) (0,5 puntos) Se desea minimizar el triple de $y$ menos la mitad de $x$ en $S$. Indique el valor mínimo y el punto de la región en el cual se alcanza.
# 26.2.4
Responda únicamente a una de las dos preguntas siguientes: a) o b).
a) Sean $A$, $B$ y $C$ tres sucesos de los que se conoce la siguiente información:
$P(A)=0.4$, $P(B)=0.6$, $P(C)=0.5$
$P(A|C)=0.6$, $P(B|C)=0.8$
$P(A\cap B|C)=P(A|C)P(B|C)$, $P(A\cap B|\overline C)=0.08$
a.1) (1 punto) Determine si $A$ y $B$ son independientes.
a.2) (1,5 puntos) Determine la probabilidad de que $C$ ocurra sabiendo que $A$ y $B$ ocurrieron.
*Nota:* $\overline S$ denota el suceso complementario (contrario) del suceso $S$.
b) En un laboratorio farmacéutico se realiza un test de control de calidad para detectar productos defectuosos antes de su distribución. Se conoce la siguiente información:
* El 3 % de los productos presenta un defecto grave, el 7 % un defecto leve y el resto no presenta defectos.
* Si el defecto es grave, el test da positivo el 98 % de las veces.
* Si el defecto es leve, el test da positivo el 80 % de las veces.
* Si el producto no tiene defectos, el test da positivo el 5 % de las veces.
b.1) (1,2 puntos) Calcule la probabilidad de que el test de un producto seleccionado al azar dé negativo.
b.2) (1,3 puntos) Si el test de un producto ha dado positivo, calcule la probabilidad de que el defecto sea grave.
`);
