PAU('cs', String.raw`
# 25.5.1
El famoso youtuber Pepe Fogones ha decidido emprender una nueva aventura empresarial y se ha unido con su amigo Cocinauta para lanzar al mercado una exclusiva variedad de té *matcha* ecológico. Ambos han invertido parte de sus ahorros en una plantación de té y están analizando los costes de recolección, procesamiento y envasado del té para su distribución. El grupo de asesores contratado por Pepe Fogones y Cocinauta ha logrado modelar los costes marginales mensuales, en euros, mediante la siguiente función:
$$c(x)=\frac{x+10}{50},\quad0<x<100$$
siendo $x$ la cantidad mensual, en kilos, de té *matcha* envasado. Los asesores contratados por Pepe Fogones y su socio han hecho, además, un estudio de los beneficios que obtiene con sus redes sociales, representados en euros mediante la siguiente función de beneficios:
$$B(t)=\frac{800000}{(t-1)^2+2},\quad t>=0$$
siendo $t$ el tiempo transcurrido a partir del momento en que han hecho el estudio.
a) (1 punto) Calcule el coste de envasar $x$ kilos de té *matcha* sabiendo que el coste de envasar el primer kilo es de 121,21 euros. Tenga en cuenta que la función de costes marginales es la derivada de la función de costes.
b) (1,5 puntos) Analice si, con el transcurso del tiempo, el beneficio que obtiene Pepe Fogones con sus redes sociales crece o no, cuál es el máximo beneficio y en qué momento se alcanza. Estudie qué pasaría con el beneficio a largo plazo.
~ Coste marginal y beneficio en el tiempo | integrales economia monotonia limites
> El coste marginal es la derivada del coste: para volver al coste, se integra. La constante sale del dato del primer kilo.
## a)
- $C(x)=\int\frac{x+10}{50}\,dx=\frac{x^2}{100}+\frac x5+k$.
- $C(1)=0.01+0.2+k=121.21$, luego $k=121$.
= $C(x)=\frac{x^2}{100}+\frac x5+121$ euros
## b)
- $B'(t)=\frac{-1600000(t-1)}{\left((t-1)^2+2\right)^2}$: tiene el signo contrario a $t-1$.
- $B(1)=\frac{800000}2=400000$.
- Cuando $t->+\infty$, el denominador crece sin fin.
= Crece hasta $t=1$ y después decrece. Máximo, 400 000 € en $t=1$. A largo plazo tiende a 0.
! Olvidar la constante al integrar: sin ella, envasar 0 kilos no costaría nada.
# 25.5.2
Responda únicamente a una de las dos preguntas siguientes, a o b:
a) Se consideran las matrices $A$ y $B$ dadas por:
$$A=\M{1 -1;0 -1}\quad\text{y}\quad B=\M{1 -1 1;-1 1 -1}$$
a.1) (1,25 puntos) Calcule las matrices $A^{20}$ y $A^{21}$.
a.2) (1,25 puntos) Calcule la matriz $X$ que verifique la igualdad $XA=BB^tA^{-1}$, donde $B^t$ indica la matriz traspuesta de $B$.
b) Se considera el siguiente sistema de ecuaciones lineales dependiente del parámetro real $a$:
$$\begin{cases}ax+y=a+1\\ay+z=-2a\\-ax+az=-2\end{cases}$$
b.1) (1,5 puntos) Discuta el sistema en función de los valores del parámetro $a$.
b.2) (1 punto) Resuelva el sistema de ecuaciones para $a=-1$.
~ Potencia, ecuación matricial y discusión de un sistema | potencias ecmatriciales discusion
> $A^2$ da la identidad, y eso resuelve a) entero: las potencias y también la inversa, porque $A^{-1}=A$.
## a.1)
- $A^2=\M{1 0;0 1}=I$. Las potencias pares son $I$ y las impares, $A$.
= $A^{20}=\M{1 0;0 1}$ y $A^{21}=\M{1 -1;0 -1}$
## a.2)
- Se multiplica por $A^{-1}$ a la derecha: $X=BB^t(A^{-1})^2$.
- Como $A^2=I$, también $(A^{-1})^2=I$. Queda $X=BB^t$.
= $X=\M{3 -3;-3 3}$
## b.1)
- $\D{a 1 0;0 a 1;-a 0 a}=a^3-a=a(a-1)(a+1)$.
- $a=0$: la tercera ecuación es $0=-2$. Imposible.
- $a=1$: la primera más la tercera dan $y+z=0$, y la segunda pide $y+z=-2$. Imposible.
- $a=-1$: $-x+y=0$, $-y+z=2$, $x-z=-2$. Las tres suman $0=0$: sobra una.
= Determinado si $a\neq0$, $a\neq1$ y $a\neq-1$; incompatible si $a=0$ o $a=1$; indeterminado si $a=-1$.
## b.2)
- De la primera, $y=x$. De la segunda, $z=y+2$.
= $(x,y,z)=(t,\,t,\,t+2)$, con $t\in\mathbb{R}$.
! Multiplicar por la inversa en el lado izquierdo cuando $A$ está a la derecha de $X$.
# 25.5.3
Una organización no gubernamental (ONG) quiere saber qué cantidad de dinero dedican las familias a actividades de interés social y en qué tipo de actividades están interesadas. Para ello se selecciona un municipio al azar. Responda únicamente a una de las dos preguntas siguientes, a o b:
a) La cantidad anual donada por familia a actividades de interés social se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ euros y desviación típica de 40 euros.
a.1) (1,25 puntos) Para una muestra aleatoria de 64 familias resultó que la donación media fue de 360 euros. Obtenga un intervalo de confianza del 90 % para estimar la cantidad media donada por familia a actividades de interés social.
a.2) (1,25 puntos) Determine el tamaño mínimo necesario de una muestra de familias del municipio para garantizar, con un nivel de confianza del 95 %, que el margen de error en la estimación de la cantidad media donada por familia no supere los 10 euros.
b) Se sabe que el 70 % de las familias del municipio destina una parte de su presupuesto a actividades de interés social. Si se seleccionan 200 familias al azar:
b.1) (1 punto) Indique la distribución de la variable aleatoria $X$ = «número de familias que no destinan ninguna cantidad a actividades de interés social». Determine el número esperado de familias con esta propiedad.
b.2) (1,5 puntos) Mediante la aproximación por una distribución normal, calcule la probabilidad de que el número de familias de la muestra que destinan una parte de su presupuesto a actividades de interés social esté comprendido entre 138 y 145 familias, ambas incluidas.
~ Intervalo, tamaño de muestra y binomial | intervalos tamano binomial aprox-normal
> En b), cuidado con qué se cuenta: b.1) habla de las familias que no donan, y b.2), de las que sí.
## a.1)
- 90 %: $z=1.645$. Error: $1.645*\frac{40}{\sqrt{64}}=8.225$.
= $(351.775;\,368.225)$ euros
## a.2)
- 95 %: $z=1.96$. $1.96*\frac{40}{\sqrt n}<=10$ da $n>=7.84^2\approx61.47$.
= 62 familias.
## b.1)
- No donan el 30 %.
= $X\sim B(200;\,0.3)$; se esperan $200*0.3=60$ familias.
## b.2)
- $Y\sim B(200;\,0.7)$: $\mu=140$ y $\sigma=\sqrt{42}\approx6.48$.
- $P(138<=Y<=145)\approx P\left(\frac{137.5-140}{6.48}<=Z<=\frac{145.5-140}{6.48}\right)=P(-0.39<=Z<=0.85)$.
- $0.8023-(1-0.6517)$.
= $\approx0.454$
! Olvidar la corrección de continuidad: 138 y 145 entran.
# 25.5.4
Responda únicamente a una de las dos preguntas siguientes, a o b:
a) Sean $A$ y $B$ dos sucesos resultado de un experimento aleatorio tales que: $P(A)=0.5$, $P(\overline B)=0.4$ y $P(A\cup B)=0.8$, siendo $\overline B$ el suceso complementario de $B$.
a.1) (1 punto) Calcule $P(B|\overline A)$, siendo $\overline A$ el suceso complementario de $A$.
a.2) (0,75 puntos) Calcule $P(\overline A\cap\overline B)$.
a.3) (0,75 puntos) Justifique si los sucesos $A$ y $B$ son independientes o no.
b) Un ayuntamiento ha sacado a concurso una convocatoria para la construcción de un Centro de Salud de Atención Primaria. Al concurso se han presentado tres constructoras, Horizon, Vértice XXI y CuadraNova, que tienen una probabilidad de conseguir el contrato de 0,5; 0,3 y 0,2 respectivamente. La probabilidad de que el Centro de Salud esté terminado en la fecha prevista es de 0,6 si la obra se le encarga a Horizon, 0,2 si se le adjudica a Vértice XXI y 0,9 si la realiza CuadraNova.
b.1) (1,25 puntos) Calcule la probabilidad de que el Centro de Salud esté terminado en la fecha prevista.
b.2) (1,25 puntos) Transcurrido el plazo previsto para la ejecución de la obra se constató que el Centro de Salud de Atención Primaria no estaba terminado. Obtenga la probabilidad de que la obra hubiera sido adjudicada a Vértice XXI.
~ Sucesos e independencia; tres constructoras | sucesos condicionada bayes
> En a), lo primero es la intersección. En b), un árbol con tres ramas, una por empresa.
## a.1)
- $P(B)=0.6$ y $P(A\cap B)=0.5+0.6-0.8=0.3$.
- $P(B|\overline A)=\frac{P(B)-P(A\cap B)}{P(\overline A)}=\frac{0.3}{0.5}$.
= $0.6$
## a.2)
- «Ni $A$ ni $B$» es lo contrario de la unión: $1-0.8$.
= $0.2$
## a.3)
- $P(A)*P(B)=0.5*0.6=0.3$, igual que $P(A\cap B)$.
= Son independientes.
## b.1)
- $0.5*0.6+0.3*0.2+0.2*0.9=0.30+0.06+0.18$.
= $0.54$
## b.2)
- No terminado: $1-0.54=0.46$. Con Vértice XXI: $0.3*0.8=0.24$.
- $\frac{0.24}{0.46}$.
= $\approx0.522$
! En b.2), usar 0,2 en vez de 0,8: se sabe que no estaba terminado.
# 25.3.1
Un taller de carpintería especializado en muebles de comedor fabrica sillas y mesas. Para ampliar el negocio la dueña se está planteando fabricar otros muebles, como estanterías, pero esta ampliación aún no se ha efectuado y antes de considerarlo quiere utilizar sus recursos de la mejor manera posible.
a) (1,5 puntos) Se sabe que cada silla necesita 1 hora de trabajo especializado y cada mesa 4 horas de trabajo especializado. El taller solo tiene dos trabajadores especializados, que pueden dedicar un máximo de 24 horas semanales entre los dos a este tipo de trabajo. Además, por cada mesa hay que fabricar al menos 2 sillas, y entre sillas y mesas no se pueden fabricar cada semana más de 15 unidades. Si por cada silla obtiene un beneficio neto de 40 euros y por cada mesa de 100 euros, ¿cuántas sillas y mesas debe fabricar a la semana para obtener el máximo beneficio? ¿Cuál será el beneficio semanal obtenido?
b) (1 punto) Supongamos que además de sillas y mesas decide fabricar estanterías. Ahora se plantea nuevas condiciones: entre los tres productos quiere fabricar exactamente 100 a la semana; por cada mesa debe fabricar exactamente 4 sillas; y los trabajadores le piden que 5 veces el número de mesas más el número de estanterías sea de exactamente 90 unidades. ¿Podría decirle a la dueña del taller, de forma justificada, si es posible fabricar en una semana un número de sillas, mesas y estanterías que cumpla los requerimientos anteriores?
~ Sillas y mesas: programación lineal y un sistema imposible | pl sistemas planteamiento
> En a) hay máximos y mínimos: programación lineal. En b) todo es «exactamente»: tres ecuaciones que pueden contradecirse.
## a)
- $x$ sillas, $y$ mesas. Beneficio: $B=40x+100y$.
- Horas: $x+4y<=24$. Dos sillas por mesa: $x>=2y$. Unidades: $x+y<=15$. Con $x,y>=0$.
- Vértices: $(0,0)$, $(15,0)$, $(12,3)$ y $(8,4)$.
- Beneficio: 0, 600, 780 y 720 euros.
= 12 sillas y 3 mesas: 780 euros a la semana.
## b)
- $x+y+z=100$, $x=4y$ y $5y+z=90$, con $z$ estanterías.
- Al poner $x=4y$ en la primera sale $5y+z=100$. La tercera dice que esa misma suma vale 90.
= No es posible: el sistema es incompatible.
! Escribir «al menos 2 sillas por mesa» como $y>=2x$: son más sillas que mesas.
%op 12,3 40*x+100*y
# 25.3.2
Responda únicamente a una de las dos preguntas siguientes, a o b:
a) Se considera la función real de variable real definida por
$$f(x)=\frac{x^2-x-a}2,\quad a\in\mathbb{R}$$
a.1) (1 punto) Calcule el valor del parámetro $a$ para que $\displaystyle\int_2^3f(x)\,dx=\frac5{12}$
a.2) (1 punto) ¿Es $f(x)$ continua en su dominio para cualquier valor de $a\in\mathbb{R}$? Para $a=1$ escriba la ecuación de la recta tangente a la gráfica de $f(x)$ en el punto de abscisa $x=2$.
a.3) (0,5 puntos) Calcule el siguiente límite: $\displaystyle\lim_{x->\infty}\frac{f(x)}{5x^3}$.
b) Se considera la función real de variable real definida por
$$f(x)=\frac{x^3}{(x-1)^2}$$
b.1) (1,25 puntos) Determine el dominio y las asíntotas de la función.
b.2) (1,25 puntos) Determine los intervalos de crecimiento y decrecimiento. ¿La función $f(x)$ alcanza un máximo en el punto de abscisa $x=0$? Justifique la respuesta.
~ Integral con parámetro, tangente y función racional | definida derivadas limites monotonia
> En b.2), que la derivada valga cero en $x=0$ no basta: hay que ver si cambia de signo.
## a.1)
- $\int_2^3(x^2-x-a)\,dx=\left[\frac{x^3}3-\frac{x^2}2-ax\right]_2^3=\frac{19}3-\frac52-a=\frac{23}6-a$.
- La mitad vale $\frac5{12}$: $\frac{23}6-a=\frac56$.
= $a=3$
## a.2)
- Para cada $a$, $f$ es un polinomio.
- Con $a=1$: $f(2)=\frac12$, $f'(x)=\frac{2x-1}2$ y $f'(2)=\frac32$.
= Siempre es continua. Tangente: $y=\frac32x-\frac52$
## a.3)
- El numerador tiene grado 2 y el denominador, 3.
= $0$
## b.1)
- El denominador se anula en $x=1$, donde el numerador vale 1: asíntota vertical.
- $\frac{x^3}{(x-1)^2}=x+2+\frac{3x-2}{(x-1)^2}$, y la fracción tiende a 0.
= Dominio $\mathbb{R}\setminus\{1\}$; vertical $x=1$ y oblicua $y=x+2$.
## b.2)
- $f'(x)=\frac{3x^2(x-1)-2x^3}{(x-1)^3}=\frac{x^2(x-3)}{(x-1)^3}$.
- Signo: positivo si $x<1$, negativo entre 1 y 3, positivo si $x>3$.
- En $x=0$ se anula, pero es positiva a los dos lados.
= Crece en $(-\infty,1)$ y $(3,+\infty)$; decrece en $(1,3)$. En $x=0$ no hay máximo: la función sigue creciendo.
! Llamar extremo a cualquier punto con derivada cero.
%f 0 | (x^2-x-3)/2 | | -2.6 4 -2.5 5
%f 1 | (x^2-x-1)/2 | 1.5*x-2.5 | -2 4 -3 4
%f 3 | x^3/(x-1)^2 | | -8 10 -10 14
# 25.3.3
En cierta provincia española se sabe que la altura de las estudiantes de segundo de Bachillerato se puede aproximar por una distribución normal de media $\mu$ centímetros y desviación típica $\sigma=10$ centímetros. Responda únicamente a una de las dos preguntas siguientes, a o b:
a.1) (1,25 puntos) Se toma una muestra aleatoria simple de 100 chicas de segundo de Bachillerato de la provincia y la altura media resulta ser de 165 centímetros. Obtenga un intervalo de confianza para la altura media de las estudiantes de segundo de Bachillerato de la provincia con un nivel de confianza del 97 %.
a.2) (1,25 puntos) ¿Cuál debería ser el tamaño mínimo de la muestra para que el error cometido al estimar la media $\mu$ con un nivel de confianza del 95 % no sea mayor de 1 centímetro?
b.1) (1,25 puntos) Se toma una muestra aleatoria de chicas de segundo de Bachillerato de la provincia y se obtiene su altura media. Calculado el correspondiente intervalo de confianza para $\mu$, este resulta $(168.825;\,171.175)$ a un nivel de confianza del 90 %. ¿Cuál ha sido en este caso el tamaño muestral elegido?
b.2) (1,25 puntos) Supuesto que el verdadero valor del parámetro es $\mu=168$ centímetros, calcule la probabilidad de que elegida al azar una chica de segundo de Bachillerato de la provincia mida entre 165 y 170 centímetros (ambos incluidos).
~ Alturas: intervalo, tamaño de muestra y normal | intervalos tamano normal
> El error es $z*\frac\sigma{\sqrt n}$. Según lo que falte, esa misma igualdad da el intervalo o el tamaño.
## a.1)
- 97 %: $z=2.17$. Error: $2.17*\frac{10}{\sqrt{100}}=2.17$.
= $(162.83;\,167.17)$ cm
## a.2)
- $1.96*\frac{10}{\sqrt n}<=1$: $n>=19.6^2=384.16$.
= 385 chicas.
## b.1)
- El error es la mitad de la amplitud: $\frac{171.175-168.825}2=1.175$.
- $1.645*\frac{10}{\sqrt n}=1.175$, $\sqrt n=14$.
= $n=196$
## b.2)
- $X\sim N(168;\,10)$: $P(165<=X<=170)=P(-0.3<=Z<=0.2)=0.5793-0.3821$.
= $0.1972$
! Tomar toda la amplitud como error: el error es la mitad.
# 25.3.4
Responda únicamente a una de las dos preguntas siguientes, a o b:
a) De los 400 estudiantes de segundo de Bachillerato de un instituto a 150 les gusta jugar al fútbol, a 200 les gusta jugar al voleibol y a 100 les gusta jugar a ambos deportes. Elegido un estudiante al azar:
a.1) (0,75 puntos) ¿Cuál es la probabilidad de que no le guste jugar a ninguno de los dos deportes?
a.2) (1 punto) Calcule la probabilidad de que le guste jugar solo a uno de los dos deportes.
a.3) (0,75 puntos) Sabiendo que no le gusta jugar al fútbol, ¿cuál es la probabilidad de que le guste jugar al voleibol?
b) Los clientes potenciales de un comercio local, *Mitienda*, vienen de alguno de los municipios $M1$, $M2$ o $M3$. En $M1$ el 20 % de la población compra en *Mitienda*, siendo estos porcentajes del 10 % en $M2$ y del 8 % en $M3$. Además se sabe que el 50 % de la población vive en $M1$, el 30 % en $M2$ y el 20 % en $M3$.
b.1) (1,25 puntos) Se elige al azar un habitante de uno de los tres municipios. Calcule la probabilidad de que compre en *Mitienda*.
b.2) (1,25 puntos) Se elige al azar un individuo que ha comprado en *Mitienda*. Obtenga la probabilidad de que sea de los municipios $M2$ o $M3$.
~ Deportes con diagrama de Venn; clientes de tres municipios | sucesos condicionada bayes
> En a) se puede contar personas. Dos círculos: 100 en medio, 50 solo de fútbol, 100 solo de voleibol y 150 fuera.
## a.1)
- Les gusta alguno: $150+200-100=250$. Ninguno: $400-250=150$.
= $\frac{150}{400}=0.375$
## a.2)
- Solo fútbol, $150-100=50$; solo voleibol, $200-100=100$.
= $\frac{150}{400}=0.375$
## a.3)
- Sin fútbol hay $400-150=250$, y a 100 de ellos les gusta el voleibol.
= $\frac{100}{250}=0.4$
## b.1)
- $0.5*0.2+0.3*0.1+0.2*0.08=0.1+0.03+0.016$.
= $0.146$
## b.2)
- De $M2$ o $M3$ y compra: $0.03+0.016=0.046$.
- $\frac{0.046}{0.146}$.
= $\approx0.315$
! En a.3), dividir entre 400: ya se sabe que no le gusta el fútbol.
# 25.4.1
Responda los dos apartados.
La empresa tecnológica *«Pear»* acaba de lanzar la nueva versión para 2025 de su smartphone insignia, el P25. En la red social *Rettiwt* se ha generado una alta expectación y los primeros compradores del P25 han comenzado a publicar fotos con sus dispositivos y sus opiniones. La mayoría de estas opiniones son positivas, pero hay una minoría de usuarios que reporta un calentamiento excesivo del P25 que genera en pantalla el mensaje de aviso «El P25 necesita enfriarse para poder usarlo». Con el objetivo de recabar más información para su próximo vídeo, el youtuber @solo_reviews ha abierto un hilo para solicitar a los compradores verificados del P25 que reporten si han experimentado o no sobrecalentamiento repentino en sus smartphones, entendiendo este como el que origina el aviso en condiciones normales de uso. Un total de 288 compradores verificados responden en el hilo, de los cuales 20 reportan haber visto el mensaje de enfriamiento necesario en condiciones de uso normales. Dado el perfil de los seguidores de @solo_reviews, se asume que esta es una muestra aleatoria simple.
Ante el ruido generado en las redes sociales, la empresa *«Pear»* lanza el siguiente comunicado en *Rettiwt*:
*En «Pear» aclaramos: no hay problemas generalizados en nuestro nuevo P25. El sobrecalentamiento afecta al 2 % de dispositivos al estar exclusivamente limitado a un lote defectuoso de un proveedor. Estamos contactando a los clientes afectados para ofrecer una solución inmediata. #PearSupport #P25*
a) (1,25 puntos) Asumiendo que el comunicado de *«Pear»* es cierto, calcule, aproximando por la distribución normal adecuada, la probabilidad de que el número de smartphones defectuosos reportados en el hilo de @solo_reviews hubiese sido superior o igual a 11.
b) (1,25 puntos) Obtenga un intervalo del 99 % de confianza para la proporción de smartphones defectuosos a partir del hilo de @solo_reviews. ¿Es cuestionable la veracidad del comunicado de *«Pear»*?
# 25.4.2
Responda únicamente a una de las dos preguntas siguientes: a) o b).
a) (2,5 puntos) Se considera el sistema de ecuaciones dependiente del parámetro real $a$:
$$\begin{cases}x+y+z=2\\2x-y+z=3\\(a+1)x+az=5\end{cases}$$
a.1) (1,25 puntos) Discuta el sistema en función de los valores del parámetro real $a$.
a.2) (1,25 puntos) Resuelva el sistema para $a=2$.
b) (2,5 puntos) Sean $x$ e $y$ dos números reales tales que
$$x>=-6,\quad y>=0,\quad-x+y<=8,\quad x+4y<=12,\quad x+y<=6$$
b.1) (2 puntos) Represente gráficamente la región $S$ determinada por las restricciones y calcule las coordenadas de sus vértices.
b.2) (0,5 puntos) Se desea maximizar el doble de $y$ menos el triple de $x$ en $S$. Indique el valor máximo y el punto de la región en el cual se alcanza.
# 25.4.3
Responda únicamente a una de las dos preguntas siguientes: a) o b).
a) (2,5 puntos) Considere la función real de variable real $f(x)=x(x^2+a)$, donde $a>0$ es un parámetro real.
a.1) (1 punto) Calcule el valor de $a$ para que la primitiva de $f(x)$, $F(x)$, cumpla que $F(0)=0$ y $F(1)=1$.
a.2) (0,5 puntos) Para $a=\dfrac32$, obtenga el área del recinto delimitado por $f(x)$, el eje horizontal y las rectas verticales $x=0$ y $x=2$.
a.3) (1 punto) Halle los valores de $a$ que hacen que la pendiente de la recta tangente a $f(x)$ en el punto $x=1$ sea 1.
b) (2,5 puntos) Se considera la función real de variable real definida por
$$f(x)=\begin{cases}\dfrac x{2x-1}&\text{si }x<0\\\dfrac{4x^3+x^2}{x^2-9}&\text{si }x>=0\end{cases}$$
b.1) (0,5 puntos) Determine el dominio de $f(x)$.
b.2) (0,5 puntos) Estudie la continuidad de $f(x)$ en $x=0$.
b.3) (1,5 puntos) Calcule las asíntotas de $f(x)$.
# 25.4.4
Responda únicamente a una de las dos preguntas siguientes: a) o b).
a) (2,5 puntos) Sean $A$, $B$ y $C$ tres sucesos. Se sabe que $A$ y $B$ son independientes. Además, se conoce la siguiente información: $P(A)=0.4$, $P(\overline B)=0.7$, $P(C)=0.5$ y $P(A\cap B|C)=0.2$ donde $\overline B$ denota el suceso complementario de $B$.
a.1) (0,75 puntos) Calcule la probabilidad de que no ocurra $A$ o no ocurra $B$.
a.2) (0,75 puntos) Determine la probabilidad de que $A$ y $\overline B$ ocurran simultáneamente.
a.3) (1 punto) Obtenga $P(C|A\cap B)$.
b) (2,5 puntos) En una clínica veterinaria se utiliza una prueba médica para detectar la insuficiencia renal en gatos adultos. Se sabe lo siguiente:
* El porcentaje de gatos adultos con insuficiencia renal es del 5 %.
* Si el gato adulto tiene insuficiencia renal, la prueba da positivo el 90 % de las veces.
* Si el gato adulto no tiene insuficiencia renal, la prueba da positivo el 10 % de las veces.
b.1) (1,25 puntos) Calcule la probabilidad de que un gato adulto seleccionado al azar dé un resultado negativo en la prueba.
b.2) (1,25 puntos) La prueba en un gato adulto ha resultado positiva. ¿Cuál es la probabilidad de que tenga insuficiencia renal?
# 25.1.1
Responda los tres apartados.
HidroBio es una marca de un preparado en polvo para elaborar suero bebible que se utiliza para rehidratar a pacientes con gastroenteritis. El suero se prepara disolviendo un sobre de HidroBio en un litro de agua. La marca comercializa tres tipos de sobres, de sabor a naranja, fresa o limón. El contenido de cada sobre reacciona químicamente con el agua produciéndose en esa reacción un determinado principio activo, en cantidad variable en función del tiempo, de manera que la tasa de variación instantánea de la cantidad de principio activo, medida en mg/hora, viene dada por la función
$$c(t)=\frac32\left(t-\frac{t^2}2\right)$$
siendo $t$ el tiempo transcurrido, en horas, desde la elaboración del preparado hasta pasadas tres horas. La cantidad de principio activo presente en la disolución potencia además el sabor del preparado, de forma que a más cantidad de principio más intenso es el sabor.
a) (1 punto) Indique la cantidad de principio activo al cabo de 60 minutos de haber sido preparado el suero.
b) (0,75 puntos) ¿Va aumentando la cantidad de principio activo a lo largo de las 3 primeras horas? ¿Por qué?
c) (0,75 puntos) Se ha observado que para conseguir que los menores de 5 años ingieran el suero más fácilmente, lo mejor es disolver un sobre con sabor a fresa y darles el primer vaso en el momento en que el sabor de la disolución sea más intenso. ¿Cuándo le daría el primer vaso de suero a una niña de 4 años? Determine cuál será la cantidad de principio activo en el litro de suero en ese momento.
# 25.1.2
Responda únicamente a una de las dos preguntas siguientes: a) o b).
a) Se consideran las matrices $A$ y $B$ dadas por:
$$A=\M{2 3;0 -1}\quad B=\M{1 -100;-1 1}$$
a.1) (1,25 puntos) Calcule la matriz $D$ tal que $B(D^t+A^{-1})B^{-1}=2I$, donde $I$ es la matriz identidad de tamaño $2\times2$.
a.2) (1,25 puntos) La matriz $A$ verifica la igualdad $A^2=A+2I$. Calcule $A^4$.
b) Se considera el siguiente sistema de ecuaciones lineales dependiente del parámetro real $a$:
$$\begin{cases}x-y+z=-1\\ax+(-a+2)y=2\\2x-(a+3)y+(a+2)z=-5\end{cases}$$
b.1) (1,5 puntos) Discuta el sistema en función de los valores del parámetro $a$.
b.2) (1 punto) Resuelva el sistema de ecuaciones para $a=1$.
# 25.1.3
Responda únicamente a una de las dos preguntas siguientes: a) o b).
Una comunidad autónoma española quiere evaluar el nivel de compromiso con el reciclaje de sus ciudadanos y ciudadanas. Para ello, se realiza un estudio en dos municipios seleccionados al azar.
a) En el primer municipio, la proporción de personas comprometidas con el reciclaje es de $p=0.7$. Se toma una muestra aleatoria simple de 600 personas de dicho municipio:
a.1) (1 punto) Determine el número esperado de personas en la muestra elegida que no estarán comprometidas con prácticas de reciclaje.
a.2) (1,5 puntos) Mediante la aproximación por una normal, calcule la probabilidad de que el número de personas comprometidas con el reciclaje esté entre 408 y 432, ambos inclusive.
b) En el segundo municipio:
b.1) (1,25 puntos) Se tomó una muestra aleatoria simple de 450 personas de las cuales 351 se declaran comprometidas con prácticas de reciclaje. Obtenga un intervalo de confianza del 90 % para la proporción de personas del segundo municipio comprometidas con prácticas de reciclaje.
b.2) (1,25 puntos) Asumiendo que la proporción poblacional de los comprometidos con el reciclaje en este segundo municipio es $p=0.8$, determine el tamaño mínimo necesario de una muestra de personas para garantizar, con un nivel de confianza del 95 %, que el margen de error en la estimación no supere el 3 % ($\pm3\,\%$).
# 25.1.4
Responda únicamente a una de las dos preguntas siguientes: a) o b).
a) De dos sucesos $A$ y $B$ sabemos que: $P(A\cup B)=1$, $P(B)=0.8$ y $P(\overline A)=0.55$, donde $\overline A$ es el suceso complementario de $A$.
a.1) (1 punto) Calcule $P(A|B)$
a.2) (1 punto) Calcule $P(\overline B|A)$ siendo $\overline B$ el suceso complementario de $B$.
a.3) (0,5 puntos) Calcule $P(\overline A\cap B)$.
b) En los premios Grammy Latino, se sabe que el 40 % de los artistas nominados en la categoría de Mejor Álbum del Año son dúos, el 30 % son grupos musicales (más de dos artistas) y el 30 % son solistas. Además, se ha observado que el 20 % de los dúos, el 15 % de los grupos musicales y el 25 % de los solistas nominados han ganado el premio de Mejor Álbum del Año. Eligiendo al azar un artista nominado al Mejor Álbum del Año, y sabiendo que en este concurso los artistas sólo pueden presentarse por una de las tres categorías musicales, calcule la probabilidad de que:
b.1) (1,25 puntos) Haya ganado el Grammy Latino en dicha categoría.
b.2) (1,25 puntos) Dicho artista sea solista, sabiendo que ha ganado el Grammy Latino en dicha categoría.
# 25.2.1
Responda los dos apartados.
El dueño de una frutería quiere alquilar una cámara frigorífica para la campaña de sandías del verano. Entre las diferentes cámaras que puede alquilar cercanas a su frutería, la que más le convence es una que tiene capacidad para guardar 2700 kilos de sandía que es, según sus datos de años anteriores, la cantidad de kilos que vende cualquier semana de la campaña. Las sandías que vende son de tres variedades: sandía verde rayada, sandía negra sin pepitas y sandía negra con pepitas. La sandía rayada es la menos apreciada por su clientela, por ello decide ponerle el precio más bajo y la venderá a 1,25 euros el kilo. Las sandías negras son las más demandadas entre su clientela, pero entre estas dos variedades es más fácil vender la variedad sin pepitas. Por esta razón, determina que el precio de la sandía negra sin pepitas sea de 2,75 euros el kilo y el precio con pepitas de 2,25 euros el kilo.
El dueño de la frutería quiere que, en cualquier circunstancia, el número de kilos de sandía negra con pepitas vendidos sea un tercio del total de kilos de sandías sin pepitas y sandías rayadas.
a) (1,25 puntos) El frutero considera que para poder pagar el alquiler y obtener beneficio, debe recaudar de la venta 5400 euros cualquier semana de la campaña. Si se venden todas las sandías almacenadas para la semana, ¿cuántos kilos debería vender de cada variedad para recaudar exactamente ese importe?
b) (1,25 puntos) Con la idea de simplificar el etiquetado, el frutero necesita saber si es posible poner el mismo precio a todas las variedades de sandías y seguir recaudando 5400 euros a la semana vendiendo los 2700 kilos. Si fuera posible, ¿cuál sería el precio de venta del kilo de sandía?, ¿cuál sería la cantidad de kilos de cada variedad que debería vender? Justifique si dichas cantidades serían únicas.
# 25.2.2
Responda únicamente a una de las dos preguntas siguientes: a) o b).
a) Se considera la función real de variable real definida por la siguiente expresión:
$$f(x)=\begin{cases}\dfrac{x^2+1}{x-1}&\text{si }x<=0\\\dfrac{x+a}{x+1}&\text{si }x>0\end{cases}$$
a.1) (1 punto) Determine el valor del parámetro real $a$ para que la función sea continua en $x=0$.
a.2) (1,5 puntos) Calcule las asíntotas de $f(x)$.
b) Se considera la función real de variable real dada por la siguiente expresión: $f(x)=e^x(-x^2+3)$
b.1) (1,25 puntos) Determine los intervalos de crecimiento y decrecimiento de la función y clasifique, si procede, sus extremos relativos.
b.2) (1,25 puntos) Halle el valor de la integral definida
$$\int_1^2\frac{f(x)}{xe^x}\,dx$$
# 25.2.3
Responda únicamente a una de las dos preguntas siguientes: a) o b).
Para poder participar en el concurso «Mejor Jabón Artesano del año» es necesario pasar un control de calidad muy exigente.
a) Un maestro jabonero sabe que el 90 % de sus pastillas de jabón hechas a mano pasarían sin problemas este control de calidad.
a.1) (1 punto) La empresa organizadora del concurso elegirá en el taller de cada participante una muestra aleatoria simple de pastillas de jabón para obtener una estimación de la proporción de ellas que superan el control de calidad. Suponiendo cierta la creencia del maestro jabonero sobre la calidad de sus pastillas, determine el tamaño mínimo necesario de la muestra de pastillas de jabón que la empresa organizadora debe tomar en el taller de este artesano para garantizar, con un nivel de confianza del 95 %, que el margen de error en la estimación sea inferior al 5 %.
a.2) (1,5 puntos) Si finalmente la organización decide seleccionar una muestra aleatoria simple de 140 pastillas de jabón de este artesano, calcule, aproximando por la distribución normal adecuada, la probabilidad de que al menos 120 pastillas de jabón superen el control de calidad.
b) El peso de las pastillas de jabón de este artesano se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ gramos y desviación típica 30 gramos.
b.1) (1,25 puntos) La empresa organizadora del concurso seleccionó 140 pastillas de jabón de este artesano y obtuvo que el peso total fue de 17500 gramos. Obtenga un intervalo de confianza del 99 % para estimar el peso medio $\mu$ de las pastillas de jabón de este artesano.
b.2) (1,25 puntos) Si el verdadero valor de $\mu$ fuera igual a 100 gramos, ¿cuál sería la probabilidad de que el peso medio de 64 pastillas de jabón de una muestra aleatoria simple fuera superior a 110 gramos?
# 25.2.4
Responda únicamente a una de las dos preguntas siguientes: a) o b).
a) En un concesionario el 50 % de sus ventas son de automóviles microhíbridos, el 35 % híbridos y el resto eléctricos enchufables. El acabado más alto de gama se vende en el 80 % de los eléctricos enchufables, el 60 % de los híbridos y el 45 % de los microhíbridos. Se selecciona una operación de venta al azar.
a.1) (1,25 puntos) Calcule la probabilidad de que el coche vendido en esa operación no tenga el acabado más alto de la gama.
a.2) (1,25 puntos) Si el coche correspondiente a la operación de venta seleccionada tiene el acabado más alto de la gama, determine la probabilidad de que sea eléctrico enchufable.
b) De tres sucesos $A$, $B$ y $C$ se sabe que $A$ y $C$ son sucesos disjuntos, $A$ y $B$ son independientes y se tienen las siguientes probabilidades: $P(A)=0.25$, $P(B)=0.2$ y $P(B\cap C)=0.05$
b.1) (1 punto) Calcule la probabilidad de que ocurra al menos uno de los sucesos $A$ o $B$.
b.2) (1 punto) Calcule $P(\overline B\cup\overline C)$.
b.3) (0,5 puntos) ¿Pueden ser independientes los sucesos $A$ y $C$?
`);
