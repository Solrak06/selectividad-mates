PAU('mat', String.raw`
# 1.24.9
Se consideran las matrices $A=\M{a 2;2 4}$, $B=\M{1 2;b+c 2}$ y $C=\M{c 2a+4;4b+4c+2 11}$. Determine los valores de $a$, $b$ y $c$ sabiendo que dichas matrices verifican simultáneamente estas tres condiciones:
* la matriz $AB$ es simétrica, es decir, coincide con su traspuesta.
* la matriz $A+B$ no tiene inversa.
* la matriz $AB-C$ es igual a la matriz identidad.
~ Tres condiciones sobre matrices | matrices determinantes sistemas
> Cada condición se convierte en una ecuación. Como $b$ y $c$ salen casi siempre sumados, conviene llamar $s=b+c$.
- $AB=\M{a+2s 2a+4;2+4s 12}$. Simétrica: $2a+4=2+4s$, es decir, $a=2s-1$.
- $A+B=\M{a+1 4;2+s 6}$. Sin inversa: $6(a+1)-4(2+s)=0$, es decir, $3a-1=2s$.
- Se juntan: $a=3a-2$, luego $a=1$ y $s=1$.
- $AB-C=I$, elemento $(1,1)$: $a+2s-c=1$, así que $c=2$ y $b=1-2=-1$.
- Los demás elementos se cumplen: $12-11=1$ y los otros dos se anulan.
= $a=1$, $b=-1$ y $c=2$.
! Olvidar comprobar los otros tres elementos de $AB-C$.
# 2.24.9
Consideremos las rectas
$$r\equiv\frac x1=\frac{y-1}{-1}=\frac{z-2}1;\quad s\equiv\begin{cases}x+2z=1\\y-z=1\end{cases}$$
a) (1 punto) Determine la posición relativa de las rectas $r$ y $s$, y calcule su intersección si existe.
b) (1 punto) Calcule una ecuación del plano que contiene a $r$ y $s$.
c) (0,5 puntos) Indique el ángulo que forman las rectas $r$ y $s$.
~ Dos rectas que se cortan: punto, plano y ángulo | posiciones planos angulos
> Si las rectas se cortan, un punto de $r$ con parámetro tiene que cumplir las dos ecuaciones de $s$.
## a)
- $r$: $(t,1-t,2+t)$, dirección $(1,-1,1)$. $s$: con $z=\mu$, $(1-2\mu,1+\mu,\mu)$, dirección $(-2,1,1)$. No son paralelas.
- El punto de $r$ en $x+2z=1$: $3t+4=1$, $t=-1$. Sale $(-1,2,1)$, que cumple también $y-z=1$.
= Se cortan en $(-1,2,1)$.
## b)
- Normal: $(1,-1,1)\times(-2,1,1)=(-2,-3,-1)$, que vale como $(2,3,1)$.
- Por $(-1,2,1)$: $-2+6+1=5$.
= $2x+3y+z=5$
## c)
- $\cos\alpha=\frac{|-2-1+1|}{\sqrt3\sqrt6}=\frac2{\sqrt{18}}=\frac{\sqrt2}3$.
= $\alpha\approx61.87^\circ$
! Dejar el coseno negativo: daría el ángulo obtuso, y el de dos rectas es el agudo.
# 3.24.9
Se quiere construir un depósito de barro cilíndrico de volumen $432\pi$ dm³ para elaborar un vino artesanal usando técnicas antiguas. El depósito se sitúa verticalmente, apoyado sobre su base circular. Se sabe que al utilizar ese material poroso se produce, con el tiempo, una pérdida de líquido a través de la superficie que está en contacto con el vino. Dicha pérdida a través de la pared lateral es de 10 cl por dm² y a través del suelo de 20 cl por dm². Calcular las dimensiones que debe tener el depósito para que la filtración de vino sea mínima.
~ Optimización de un depósito cilíndrico | optimizacion
> Lo que se hace mínimo es la pérdida: pared por 10 más suelo por 20. El volumen sirve para quitar la altura.
- $r$ radio y $h$ altura, en dm. Volumen: $\pi r^2h=432\pi$, así que $h=\frac{432}{r^2}$.
- Pérdida: $10*2\pi rh+20*\pi r^2=20\pi\left(\frac{432}r+r^2\right)$.
- Derivada: $20\pi\left(-\frac{432}{r^2}+2r\right)=0$, luego $r^3=216$ y $r=6$.
- La segunda derivada, $20\pi\left(\frac{864}{r^3}+2\right)$, es positiva: es un mínimo.
- $h=\frac{432}{36}=12$.
= Radio 6 dm y altura 12 dm.
! Contar también una tapa: el líquido solo toca la pared y el suelo.
%f 0 | 20*pi*(432/x+x^2) ; .5 ; 40 | | -1 16 -900 16000
# 4.7.5
Se tiene un dado de nueve caras numeradas con los números del 2 al 10, cada uno con igual probabilidad de salir al lanzar el dado.
a) (0,5 puntos) Si se lanza una vez el dado, calcule la probabilidad del suceso «el resultado es un número primo».
b) (1 punto) Se lanza el dado dos veces consecutivas y se suman los resultados. Calcule la probabilidad de que la suma sea par.
c) (1 punto) Se lanza el dado dos veces consecutivas y la suma de los dos resultados es impar. Calcule la probabilidad de que el resultado del primer lanzamiento haya sido primo.
~ Un dado de nueve caras: contar casos y condicionar | sucesos condicionada
> Entre 2 y 10 hay cinco pares y cuatro impares. Y el 2 es primo y par: en el apartado c) hay que tratarlo aparte.
## a)
- Primos: 2, 3, 5 y 7. Son 4 de 9.
= $\frac49$
## b)
- La suma es par si los dos son pares o los dos impares: $\frac59*\frac59+\frac49*\frac49=\frac{25+16}{81}$.
= $\frac{41}{81}\approx0.506$
## c)
- Suma impar: $1-\frac{41}{81}=\frac{40}{81}$.
- Primero un 2 y después un impar: $1*4=4$ casos. Primero 3, 5 o 7 y después un par: $3*5=15$ casos.
- $\frac{19/81}{40/81}$.
= $\frac{19}{40}=0.475$
! Contar el 9 como primo o dejar fuera el 2.
# 1.24.10
Una empresa conservera fabrica latas de macedonia de frutas (melocotón, pera y piña) de 1 kg. Las latas contienen 750 gramos de fruta y el resto es agua y azúcar. Si la empresa utiliza la misma cantidad de todas las frutas, el coste en fruta por lata para la conservera es de 1,8 euros y, si utiliza 0,25 kg de melocotón y 100 gramos más de piña que de pera, el coste en fruta por lata es de 1,9 euros. Si la empresa paga 18000 euros por un lote compuesto de 3000 kg de melocotón, 3000 kg de pera y 2000 kg de piña, calcule el coste para la empresa de cada kg de melocotón, de pera y de piña.
~ Precios de la fruta con un sistema | planteamiento sistemas
> Antes de las ecuaciones hay que saber los kilos de cada fruta en cada lata. Todo en kilos y euros.
- $x$, $y$, $z$: euros por kilo de melocotón, pera y piña.
- Partes iguales: 0,25 kg de cada una. $0.25(x+y+z)=1.8$, es decir, $x+y+z=7.2$.
- Segunda lata: quedan 0,5 kg entre pera y piña, con 0,1 más de piña: 0,2 y 0,3. $0.25x+0.2y+0.3z=1.9$.
- El lote, dividido entre 1000: $3x+3y+2z=18$.
- El triple de la primera menos la tercera: $z=21.6-18=3.6$. Queda $x+y=3.6$.
- En la segunda: $0.25x+0.2(3.6-x)=1.9-1.08$, $0.05x=0.1$, $x=2$, $y=1.6$.
= Melocotón, 2 €/kg; pera, 1,60 €/kg; piña, 3,60 €/kg.
! Mezclar gramos y kilos en la misma ecuación.
# 2.24.10
Dada la recta $r\equiv\begin{cases}x+y+z=2\\x-z=4\end{cases}$ y el punto $A(4,-3,4)$, se pide:
a) (1,25 puntos) Calcular la distancia del punto $A$ a la recta $r$. ¿En qué punto de la recta se alcanza?
b) (1,25 puntos) Calcular el volumen del tetraedro determinado por los planos $x=0$, $y=0$, $z=0$ y el plano perpendicular a $r$ que pasa por el punto $A$.
~ Distancia de punto a recta y tetraedro con los ejes | distancias areas-volumenes planos
> Se pregunta también en qué punto se alcanza la distancia, así que conviene buscar primero ese punto y medir después.
## a)
- Con $z=t$: $x=4+t$ e $y=-2-2t$. Dirección $\vec v=(1,-2,1)$.
- $\vec{AQ}=(t,1-2t,t-4)$. Perpendicular a la recta: $t-2+4t+t-4=0$, $t=1$.
- $Q(5,-4,1)$ y $\vec{AQ}=(1,-1,-3)$.
= $d=\sqrt{11}\approx3.32$, en el punto $(5,-4,1)$.
## b)
- El plano tiene normal $(1,-2,1)$ y pasa por $A$: $x-2y+z=14$.
- Corta a los ejes en $(14,0,0)$, $(0,-7,0)$ y $(0,0,14)$.
- $V=\frac16*14*7*14$.
= $V=\frac{686}3\approx228.67$ u³
! Dar un volumen negativo por usar $-7$ en vez de la longitud 7.
# 3.24.10
Sea la función $f(x)=x^4-4x-1$.
a) (0,5 puntos) Estudie los máximos y los mínimos relativos de $f$.
b) (0,5 puntos) Justifique que la función $f$ se anula en un punto del intervalo $[0,2]$.
c) (0,75 puntos) Justifique que la ecuación $x^4-4x-1=0$ solo tiene dos raíces reales.
d) (0,75 puntos) Halle el área comprendida entre la gráfica de la función $f$ y la recta $y=-4x$.
~ Extremos, Bolzano, número de raíces y área | monotonia teoremas areas
> La monotonía dice cuántas raíces puede haber como mucho; Bolzano, que de verdad están. Hacen falta las dos cosas.
## a)
- $f'(x)=4x^3-4=4(x^3-1)$, que solo se anula en $x=1$. Es negativa antes y positiva después.
= Mínimo en $(1,-4)$; no hay máximos.
## b)
- $f$ es un polinomio, continuo en $[0,2]$. $f(0)=-1<0$ y $f(2)=16-8-1=7>0$.
= Por el teorema de Bolzano, se anula en algún punto de $(0,2)$.
## c)
- En $(-\infty,1)$ $f$ solo decrece y en $(1,+\infty)$ solo crece: una raíz como mucho en cada lado.
- $f(-1)=4>0$ y $f(0)=-1<0$: hay una en $(-1,0)$. $f(1)=-4<0$ y $f(2)=7>0$: hay otra en $(1,2)$.
= Tiene exactamente dos raíces reales.
## d)
- Cortes: $x^4-4x-1=-4x$, $x^4=1$, $x=\pm1$. Entre ellos, la recta va por encima.
- $\int_{-1}^1(1-x^4)\,dx=2\left(1-\frac15\right)$.
= Área $=\frac85$ u²
! En c), usar solo Bolzano: dice que hay raíces, no que no haya más.
%f 0 | x^4-4*x-1 | | -1.6 2.1 -5 7
%f 3 | x^4-4*x-1 | -4*x | -1.5 1.5 -6 6.5
# 5.6.5
Un determinado jugador de baloncesto tiene un porcentaje de éxito del 85 % en tiros libres y del 20 % en tiros desde el centro del campo.
a) (1,5 puntos) Para finalizar el calentamiento antes de cada partido el citado jugador lanza cuatro tiros libres y cuatro tiros desde el centro del campo. ¿Cuál es la probabilidad de que acierte tres de los cuatro tiros libres? ¿Cuál es la probabilidad de que acierte tres de los cuatro tiros desde el centro del campo? ¿Y la de que acierte tres tiros libres y tres desde el centro del campo de los ocho lanzados?
b) (1 punto) Calcule, mediante la aproximación por una normal, la probabilidad de que el citado jugador falle al menos el 20 % de los tiros libres de una serie de 200 tiros libres.
~ Tiros libres: binomial y normal | binomial aprox-normal
> Son dos binomiales distintas, y unos tiros no influyen en los otros. En b) se cuentan fallos.
## a)
- Libres: $X\sim B(4;\,0.85)$. $P(X=3)=4*0.85^3*0.15$.
- Desde el centro: $Y\sim B(4;\,0.2)$. $P(Y=3)=4*0.2^3*0.8$.
- Las dos a la vez, por ser independientes: el producto, $0.3685*0.0256$.
= $0.3685$; $0.0256$; y las dos cosas, $\approx0.0094$.
## b)
- Fallos: $F\sim B(200;\,0.15)$. $\mu=30$ y $\sigma=\sqrt{25.5}\approx5.05$. El 20 % son 40 tiros.
- $P(F>=40)\approx P\left(Z>=\frac{39.5-30}{5.05}\right)=P(Z>=1.88)=1-0.9699$.
= $\approx0.0301$
! En «tres de cuatro», olvidar el 4 de las formas de elegir cuál falla.
# 1.24.5
Dada la matriz real $A=\M{2a 1 1;a 3 -6;a+1 1 a}$, se pide:
a) (1 punto) Estudiar el rango de la matriz $A$ en función del parámetro $a$.
b) (1 punto) Calcular, en el caso de que exista, la inversa de $A$ para $a=0$.
c) (0,5 puntos) Resolver el sistema $A\M{x;y;z}=\M{0;0;0}$ para el caso $a=1$.
~ Rango, inversa y sistema homogéneo | rango inversa sistemas
> Las columnas segunda y tercera dan un menor sin $a$ que no se anula: el rango nunca baja de 2.
## a)
- $|A|=5a^2+4a-9=(a-1)(5a+9)$.
- El menor $\D{1 1;3 -6}=-9\neq0$ asegura rango 2 como poco.
= Rango 3 si $a\neq1$ y $a\neq-\frac95$; rango 2 en esos dos valores.
## b)
- Con $a=0$, $A=\M{0 1 1;0 3 -6;1 1 0}$ y $|A|=-9$: hay inversa.
- Adjuntos, traspuesta y dividir entre $-9$.
= $A^{-1}=-\frac19\M{6 1 -9;-6 -1 0;-3 1 0}$
## c)
- Con $a=1$, la tercera fila repite la primera. Quedan $2x+y+z=0$ y $x+3y-6z=0$.
- $x=6z-3y$; en la otra, $13z-5y=0$, $y=\frac{13}5z$ y $x=-\frac95z$.
= $(x,y,z)=(-9t,\,13t,\,5t)$, con $t\in\mathbb{R}$.
! Dar solo la solución nula en c): con rango 2 y tres incógnitas hay infinitas.
# 2.24.5
Sean los planos $\pi_1:y=x$, $\pi_2:y=x+1$, $\pi_3:z=-1$ y $\pi_4:z=1$.
a) (0,5 puntos) Compruebe que son paralelos los planos $\pi_1$ y $\pi_2$, y que son paralelos los planos $\pi_3$ y $\pi_4$.
b) (0,5 puntos) Compruebe que los planos $\pi_1$ y $\pi_2$ son perpendiculares a los planos $\pi_3$ y $\pi_4$.
c) (0,5 puntos) Halle una recta que sea paralela a los cuatro planos y pase por el punto $(1,0,2)$.
d) (1 punto) Halle dos planos perpendiculares a $\pi_1$, $\pi_2$, $\pi_3$ y $\pi_4$, que cumplan que el volumen del paralelepípedo comprendido entre los seis planos sea 1.
~ Cuatro planos y un ortoedro | planos posiciones areas-volumenes
> Dos normales lo dicen todo: $(1,-1,0)$ para los dos primeros y $(0,0,1)$ para los otros dos.
## a)
- $x-y=0$ y $x-y=-1$ tienen el mismo normal y distinto término independiente. Igual $z=-1$ y $z=1$.
= Son paralelos y distintos, dos a dos.
## b)
- $(1,-1,0)*(0,0,1)=0$.
= Los normales son perpendiculares y los planos, también.
## c)
- La dirección tiene que ser perpendicular a los dos normales: $(1,1,0)$.
= $(x,y,z)=(1+t,\,t,\,2)$
## d)
- El normal de los nuevos planos es $(1,1,0)$: son $x+y=p$ y $x+y=q$.
- Las aristas son las distancias entre planos paralelos: $\frac1{\sqrt2}$, $2$ y $\frac{|p-q|}{\sqrt2}$.
- Volumen: $\frac1{\sqrt2}*2*\frac{|p-q|}{\sqrt2}=|p-q|=1$.
= Por ejemplo, $x+y=0$ y $x+y=1$.
! Tomar 1 como distancia entre $y=x$ y $y=x+1$: se mide en perpendicular y vale $\frac1{\sqrt2}$.
# 3.24.5
Dada la función $f(x)=x^3+x^2+x$, se pide:
a) (1,25 puntos) Calcular la ecuación de la recta tangente a la gráfica de $f(x)$ con mínima pendiente.
b) (1,25 puntos) Calcular el área de la región acotada comprendida entre la gráfica $f(x)$ y la recta $y=x$.
~ Tangente de pendiente mínima y área | derivadas optimizacion areas
> La pendiente es $f'(x)$. Hacerla mínima es buscar el mínimo de $f'$, no de $f$.
## a)
- $f'(x)=3x^2+2x+1$: una parábola con las ramas hacia arriba. Su mínimo: $f''(x)=6x+2=0$, $x=-\frac13$.
- Pendiente: $f'\left(-\frac13\right)=\frac13-\frac23+1=\frac23$. Punto: $f\left(-\frac13\right)=-\frac7{27}$.
- $y+\frac7{27}=\frac23\left(x+\frac13\right)$.
= $y=\frac23x-\frac1{27}$
## b)
- Cortes: $x^3+x^2+x=x$, $x^2(x+1)=0$, $x=-1$ y $x=0$.
- $\int_{-1}^0(x^3+x^2)\,dx=\left[\frac{x^4}4+\frac{x^3}3\right]_{-1}^0=-\frac14+\frac13$.
= Área $=\frac1{12}$ u²
! Igualar $f'(x)=0$: aquí no se busca pendiente cero, sino la menor.
%f 0 | x^3+x^2+x | 2*x/3-1/27 | -1.8 1 -2.5 2.5
%f 1 | x^3+x^2+x | x | -1.3 .5 -1.3 .9
# 5.6.3
En los juegos de rol, cada vez que se lanza un ataque este puede resultar en golpe crítico o no.
a) (1,25 puntos) En cierto juego de rol, para determinar si un ataque es crítico o no, se tira una moneda a cara o cruz. Si se obtiene una cruz, el ataque no será crítico. Por contra, si se obtiene una cara, entonces se lanza un dado de 10 caras numeradas del 1 al 10. Solo en caso de que también se obtenga una puntuación mayor o igual a 9 en el dado el ataque es crítico; en caso contrario el ataque no será crítico. Calcule la probabilidad de que, de entre 5 ataques lanzados, se obtengan 3 o menos golpes críticos.
b) (1,25 puntos) En otro juego de rol se sabe que la probabilidad de ataque crítico es del 20 %. Aproximando mediante una distribución normal, calcule la probabilidad de que, de entre 100 ataques, se obtengan no menos de 15 y no más de 25 golpes críticos.
~ Golpes críticos: binomial y normal | binomial aprox-normal
> Primero, la probabilidad de un solo ataque. Y «3 o menos» de 5 es más corto por el contrario: 4 o 5.
## a)
- Un ataque es crítico si sale cara y después 9 o 10: $\frac12*\frac2{10}=0.1$.
- $X\sim B(5;\,0.1)$. $P(X=4)=5*0.1^4*0.9=0.00045$ y $P(X=5)=0.1^5=0.00001$.
= $P(X<=3)=1-0.00046=0.99954$
## b)
- $Y\sim B(100;\,0.2)$, que se aproxima por $N(20;\,4)$.
- $P(15<=Y<=25)\approx P\left(\frac{14.5-20}4<=Z<=\frac{25.5-20}4\right)=P(-1.375<=Z<=1.375)$.
- $2*0.9154-1$.
= $\approx0.831$
! Olvidar que el 15 y el 25 entran: la corrección abre el intervalo, de 14,5 a 25,5.
# 1.24.6
Un dietista veterinario ha establecido la alimentación diaria (en términos de grasas, carbohidratos y proteínas) de un quebrantahuesos pirenaico que se ha recogido en el hogar de recuperación de fauna en el que trabaja. Se sabe que el quebrantahuesos necesita 500 g de alimento al día y que necesita 2500 Kcal. También se sabe que cada gramo de grasa proporciona 9 Kcal, cada gramo de carbohidratos 4 Kcal y cada gramo de proteínas 4 Kcal. Debido a que el ave ha llegado en un estado de debilidad, el veterinario estima que el consumo de carbohidratos debe ser 40 g más del doble de proteínas. Determine la cantidad de kilocalorías diaria que obtendrá el quebrantahuesos procedentes de grasas, de carbohidratos y de proteínas.
~ La dieta de un quebrantahuesos | planteamiento sistemas
> Las incógnitas cómodas son los gramos. Al final se pasan a kilocalorías, que es lo que se pregunta.
- $x$, $y$, $z$: gramos de grasas, carbohidratos y proteínas.
- $x+y+z=500$; $9x+4y+4z=2500$; $y=2z+40$.
- La segunda menos cuatro veces la primera: $5x=500$, $x=100$.
- $y+z=400$ con $y=2z+40$: $3z=360$, $z=120$, $y=280$.
- En kilocalorías: $100*9$, $280*4$ y $120*4$, que suman 2500.
= Grasas, 900 Kcal; carbohidratos, 1120 Kcal; proteínas, 480 Kcal.
! Contestar con los gramos: se piden kilocalorías.
# 2.24.6
Dadas la recta $r\equiv\dfrac{x-1}3=\dfrac y1=\dfrac{z+2}{-1}$ y los planos $\pi\equiv x+2y+2z-1=0$ y $\pi'\equiv2x+2y+z+4=0$, se pide:
a) (0,75 puntos) Comprobar que los planos $\pi$ y $\pi'$ se cortan. Hallar el ángulo que forman.
b) (0,75 puntos) Estudiar la posición relativa de $r$ y $\pi$. Hallar, si es posible, el punto de corte.
c) (1 punto) Hallar los puntos de la recta $r$ que equidistan de los planos $\pi$ y $\pi'$.
~ Ángulo entre planos, corte y puntos equidistantes | angulos posiciones distancias
> Un punto cualquiera de la recta, $(1+3t,t,-2-t)$, sirve para los apartados b) y c).
## a)
- Normales $(1,2,2)$ y $(2,2,1)$: no son proporcionales, así que los planos se cortan.
- $\cos\alpha=\frac{2+4+2}{3*3}=\frac89$.
= Se cortan, con un ángulo de $27.27^\circ$.
## b)
- $(3,1,-1)*(1,2,2)=3\neq0$: la recta corta al plano.
- $1+3t+2t-4-2t-1=3t-4=0$, $t=\frac43$.
= Se cortan en $\left(5,\frac43,-\frac{10}3\right)$.
## c)
- Los dos normales miden 3, así que basta igualar $|3t-4|$ y $|2(1+3t)+2t-2-t+4|=|7t+4|$.
- $3t-4=7t+4$ da $t=-2$. $3t-4=-(7t+4)$ da $t=0$.
= $(-5,-2,0)$ y $(1,0,-2)$.
! Quitar los valores absolutos y perder uno de los dos puntos.
# 3.24.6
Dada la función $f(x)=\dfrac{|x^2-x-2|}{x^2+2x+1}$, se pide:
a) (1 punto) Hallar, si existen, las asíntotas de la gráfica de $f$.
b) (1,5 puntos) Estudiar los intervalos de crecimiento y de decrecimiento y calcular, si existen, sus extremos relativos.
~ Función racional con valor absoluto | limites monotonia
> Al factorizar se va un factor y queda $f(x)=\left|\frac{x-2}{x+1}\right|$, mucho más cómoda.
## a)
- $x^2-x-2=(x-2)(x+1)$ y $x^2+2x+1=(x+1)^2$. Fuera de $x=-1$, $f(x)=\frac{|x-2|}{|x+1|}$.
- En $x=-1$ el numerador vale 3 y el denominador tiende a 0: $f->+\infty$ por los dos lados.
- Cuando $x->\pm\infty$, el cociente tiende a 1.
= Vertical $x=-1$ y horizontal $y=1$ en los dos sentidos; no hay oblicuas.
## b)
- $\left(\frac{x-2}{x+1}\right)'=\frac3{(x+1)^2}>0$.
- $\frac{x-2}{x+1}$ es positivo si $x<-1$ o $x>2$: ahí $f$ crece. En $(-1,2)$ es negativo; al cambiarle el signo, $f$ decrece.
- En $x=2$ pasa de decrecer a crecer y $f(2)=0$, aunque no es derivable.
= Crece en $(-\infty,-1)$ y $(2,+\infty)$; decrece en $(-1,2)$. Mínimo en $(2,0)$; no hay máximos.
! Buscar extremos solo donde la derivada es cero: el mínimo está en un pico.
%f 0 | abs(x^2-x-2)/(x^2+2*x+1) | | -12 12 -1.5 9
# 4.7.3
Siete de cada veinte personas que entran en cierta joyería acaban comprando algún artículo. El 75 % de las personas que se marchan sin comprar nada tienen menos de 50 años y el 80 % de las personas que realizan alguna compra tienen al menos 50 años. Entra un cliente en la joyería. Se pide:
a) (1,25 puntos) Calcular la probabilidad de que sea menor de 50 años.
b) (1,25 puntos) Sabiendo que tiene como mínimo 50 años, hallar la probabilidad de que salga de la tienda sin haber comprado nada.
~ Clientes de una joyería: probabilidad total y Bayes | bayes condicionada
> El árbol empieza por comprar o no comprar, que es de lo que se conocen los porcentajes de edad.
## a)
- $P(C)=\frac7{20}=0.35$ y $P(\overline C)=0.65$. Menor de 50: $0.2$ de los que compran y $0.75$ de los que no.
- $P(M)=0.35*0.2+0.65*0.75=0.07+0.4875$.
= $0.5575$
## b)
- 50 años o más: $1-0.5575=0.4425$. De ellos, sin comprar: $0.65*0.25=0.1625$.
- $P(\overline C|\overline M)=\frac{0.1625}{0.4425}$.
= $\approx0.367$
! Aplicar el 80 % a los menores de 50: es el de los que tienen 50 o más.
# 1.24.7
Dadas las matrices $A=\M{2 1 0;-1 0 2}$ y $B=\M{b 0;1 b}$, se pide:
a) (0,5 puntos) Calcular el determinante de $A^tA$.
b) (0,5 puntos) Calcular el rango de $BA$ en función de $b$.
c) (0,75 puntos) Calcular $B^{-1}$ para $b=2$.
d) (0,75 puntos) Para $b=1$, calcular $B^5$.
# 2.24.7
Sean el plano $\pi:z=1$, los puntos $P(1,1,1)$ y $Q(0,0,1)$ y la recta $r$ que pasa por los puntos $P$ y $Q$.
a) (0,25 puntos) Verifique que los puntos $P$ y $Q$ pertenecen al plano $\pi$.
b) (1 punto) Halle una recta paralela a $r$ contenida en el plano $z=0$.
c) (1,25 puntos) Halle una recta que pase por $P$ y tal que su proyección ortogonal sobre el plano $\pi$ sea la recta $r$, con la cual forme un ángulo $\dfrac{\pi}{4}$ radianes.
# 4.7.4
Sabiendo que $P(A)=0.5$, $P(A|B)=0.625$ y $P(A\cup B)=0.65$, se pide calcular:
a) (1,5 puntos) $P(B)$ y $P(A\cap B)$.
b) (1 punto) $P(A|A\cup B)$ y $P(A\cap B|A\cup B)$.
# 3.24.7
Un equipo de ingenieros realiza pruebas de consumo de un nuevo vehículo híbrido. El gasto en litros de combustible por cada 100 kilómetros en función de la velocidad, medida en decenas de kilómetros por hora, es
$$c(v)=\begin{cases}\dfrac{5v}3&\text{si }0<=v<3\\14-4v+\dfrac{v^2}3&\text{si }v>=3\end{cases}$$
a) (1 punto) Si en una primera prueba el vehículo tiene que circular a más de 3 decenas de kilómetros por hora, ¿a qué velocidad debe ir el vehículo para obtener un consumo mínimo?
b) (1,5 puntos) Si en otra prueba el vehículo debe circular a una velocidad $v$ tal que $1<=v<=8$, ¿cuáles serán el máximo y el mínimo consumo posibles del vehículo?
# 1.24.8
Dado el sistema $\begin{cases}-2x+y+kz=1\\kx-y-z=0\\-y+(k-1)z=3\end{cases}$, se pide:
a) (1,25 puntos) Discutirlo en función del parámetro $k$.
b) (0,5 puntos) Resolverlo para $k=3$.
c) (0,75 puntos) Resolverlo para $k=3/2$ y especificar, si es posible, una solución particular con $x=2$.
# 2.24.8
Dados el plano $\pi:x+3y+2z+14=0$ y la recta $r\equiv\begin{cases}x=2\\z=5\end{cases}$, se pide:
a) (0,5 puntos) Hallar el punto del plano $\pi$ más próximo al origen de coordenadas.
b) (1 punto) Calcular la proyección ortogonal del eje $OZ$ sobre el plano $\pi$.
c) (1 punto) Hallar la recta con dirección perpendicular a $r$, que esté contenida en $\pi$, y que corte al eje $OZ$.
# 3.24.8
Dadas las funciones
$$f(x)=2+2x-2x^2\ \text{ y }\ g(x)=2-6x+4x^2+2x^3,$$
se pide:
a) (1 punto) Estudiar la derivabilidad de $h(x)=|f(x)|$
b) (1,5 puntos) Hallar el área de la región acotada por las curvas $y=f(x)$, $y=g(x)$, $x=0$ y $x=2$.
# 5.6.4
El 65 % de los universitarios de 18 años que intentan superar el examen práctico de conducir lo consigue a la primera. Se escogen al azar 10 universitarios de 18 años que ya han superado el examen práctico de conducir. Se pide:
a) (0,75 puntos) Calcular la probabilidad de que exactamente 3 de ellos necesitaran más de un intento para superar el examen práctico de conducir.
b) (0,75 puntos) Calcular la probabilidad de que alguno de ellos haya necesitado más de un intento para superar el examen práctico de conducir.
c) (1 punto) Aproximando por una distribución normal, determinar la probabilidad de que, dados 60 de estos universitarios, como mínimo la mitad superase el examen práctico de conducir a la primera.
# 1.24.1
En la liga de fútbol profesional de Libertonia compiten veinte equipos. Cada equipo debe tener exactamente veinticinco jugadores de los que tres, y no más, han de ser porteros. Se sabe que la tercera parte del número de defensas coincide con la diferencia entre el número de centrocampistas y el número de delanteros. Por otro lado, la suma de la mitad del número de centrocampistas y el doble del número de delanteros excede en 25 unidades al número de defensas. Calcule el número de defensas, el número de centrocampistas y el número de delanteros que juegan en la liga.
# 2.24.1
Un depósito en forma de paralelepípedo, de base cuadrada $ABCD$, apoya completamente su base sobre una rampa en un local, quedando una arista superior pegada al techo. Se considera un sistema de ejes, con los semiejes positivos en un rincón del local. La arista inferior paralela a la que se apoya en el techo y no en su misma cara, tiene vértices de coordenadas $A(1,1,1)$ y $B(1,3,1)$. La ecuación del plano que contiene a la rampa es $4x-3z=1$ y el vértice sobre el punto $A$ es $A'(1,1,6)$. Se pide:
a) (0,5 puntos) Calcular una ecuación del plano que contiene a las aristas $AB$ y $AA'$.
b) (1 punto) Calcular los otros dos vértices, $C$ y $D$, de la base.
c) (1 punto) Calcular el volumen del depósito.
# 3.24.1
Para la función $f(x)=\begin{cases}\dfrac{xe-e}{e^x-e}&\text{si }x<1\\\dfrac1{4x-3}&\text{si }x>=1\end{cases}$, se pide:
a) (1 punto) Estudiar su continuidad y determinar, en el caso de que existan, las ecuaciones de sus asíntotas.
b) (0,5 puntos) Para la función $g(x)=(e^x-e)f(x)$, calcular el valor de $g'(0)$.
c) (1 punto) Calcular $\displaystyle\int_1^5\sqrt{f(x)}\,dx$
# 5.6.1
Una empresa complementa el sueldo de sus empleados según la consecución de ciertos objetivos valorados en función de una puntuación que sigue una distribución normal $N(100;35)$. Se pide:
a) (0,75 puntos) Calcular el porcentaje de empleados con una puntuación comprendida entre 100 y 140.
b) (0,75 puntos) Hallar la probabilidad de que un trabajador obtenga una puntuación inferior a 95 puntos.
c) (1 punto) Determinar la puntuación mínima necesaria para cobrar los objetivos si el 75,17 % de la plantilla ha recibido dicho incentivo.
# 1.24.2
Dadas las matrices: $A=\M{m -1 1;-2 0 m}$, $B=\M{2m -1;1 0}$ y $C=\M{0 -1;-2 1;3 -1}$.
Se pide:
a) (0,75 puntos) Calcular, si existe, el valor de $m$ para el cual se verifica que $A^tB=C$.
b) (1 punto) Calcular, si existen, los valores de $m$ para los que existe la inversa de $AC$ y calcular para $m=0$ la inversa de $AC$.
c) (0,75 puntos) Calcular, si existe, el valor de $m$ para el cual se cumple que $B^2=B-I$, siendo $I$ la matriz identidad de orden 2.
# 2.24.2
Se consideran las siguientes rectas:
* $r$, la recta que pasa por el punto $P(1,1,2)$ y tiene como vector director $\vec u=(0,1,2)$;
* $s$, la recta de ecuaciones $s\equiv\begin{cases}x+y-4=0\\x-2z+2=0\end{cases}$;
* $t$, la recta paralela a $s$ que contiene al punto $P$.
a) (0,75 puntos) Estudie la posición relativa de $r$ y $s$.
b) (0,75 puntos) Calcule el ángulo que forman las rectas $r$ y $t$.
c) (1 punto) Calcule la proyección ortogonal del punto $P$ sobre la recta $s$.
# 4.7.1
Sabiendo que $P(A\cup B)=\dfrac45$, $P(\overline A)=\dfrac9{20}$ y $P(\overline B)=\dfrac7{20}$, se pide:
a) (0,75 puntos) Calcular razonadamente $P(\overline A\cap\overline B)$
b) (0,75 puntos) Calcular razonadamente $P(\overline A\cup\overline B)$
c) (0,5 puntos) Calcular razonadamente $P(A-B)$
d) (0,5 puntos) Determinar si $A$ y $B$ son sucesos independientes.
# 3.24.2
Un ayuntamiento ha dividido en parcelas parte del terreno municipal no urbanizable y lo ha cedido a los vecinos para su cultivo. Uno de los vecinos ha decidido que en su parcela asignada utilizará como huerto una zona rectangular de 72 metros cuadrados, dejando el resto para plantar frutales e instalar una caseta donde guardar las herramientas necesarias. La zona de huerto estará dividida en dos partes: la parte dedicada al cultivo de hortalizas será un rectángulo interior separado de los lados que delimitan el huerto. La separación será de medio metro entre cada uno de los lados de mayor longitud y un metro entre cada uno de los lados de menor longitud. La franja que delimita la zona de hortalizas la dedicará al cultivo de flores y plantas aromáticas.
a) (2 puntos) Calcule las dimensiones del huerto para que el área de la zona para el cultivo de hortalizas sea máxima.
b) (0,5 puntos) Calcule el área de la zona de cultivo de hortalizas.
# 1.24.3
En una obra, para transportar la tierra extraída para la construcción de los cimientos de un edificio, se usan tres tipos de camiones diferentes: $A$, $B$ y $C$. Los camiones de tipo $A$ tienen una capacidad de 14 toneladas, los de tipo $B$, de 24 toneladas y los de tipo $C$, de 28 toneladas. Habría que traer un camión más de tipo $A$ para igualar al número de camiones restantes. El 10 % de la capacidad de todos los camiones tipo $B$ supone un séptimo de la de los de mayor tonelaje. Hoy, realizando un único viaje cada camión a máxima capacidad, se han extraído de la obra 302 toneladas de tierra. ¿Cuánta tierra ha sido transportada hoy por los camiones de cada tipo?
# 2.24.3
Sean los puntos $A(1,-2,3)$, $B(0,2,-1)$ y $C(2,1,0)$. Se pide:
a) (1,25 puntos) Comprobar que forman un triángulo $T$ y hallar una ecuación del plano que los contiene.
b) (0,75 puntos) Calcular el corte de la recta que pasa por los puntos $A$ y $B$ con el plano $z=1$.
c) (0,5 puntos) Calcular el perímetro de triángulo $T$.
# 3.24.3
Dada la función $f(x)=\sqrt[3]{(x^2-1)^2}$, se pide:
a) (0,25 puntos) Estudiar si es par o impar.
b) (0,75 puntos) Estudiar su derivabilidad en el punto $x=1$.
c) (1,5 puntos) Estudiar sus extremos relativos y absolutos.
# 4.7.2
Se tiene un suceso $A$ de probabilidad $P(A)=0.3$.
a) (0,75 puntos) Un suceso $B$ de probabilidad $P(B)=0.5$ es independiente de $A$. Calcule $P(A\cup B)$.
b) (0,75 puntos) Otro suceso $C$ cumple $P(C|A)=0.5$. Determine $P(A\cap\overline C)$.
c) (1 punto) Si se tiene un suceso $D$ tal que $P(\overline A|D)=0.2$ y $P(D|A)=0.5$, calcule $P(D)$.
# 1.24.4
Dado el sistema $\begin{cases}(a+1)x+4y=0\\(a-1)y+z=3\\4x+2ay+z=3\end{cases}$, se pide:
a) (1,25 puntos) Discutirlo en función del parámetro $a$
b) (0,5 puntos) Resolverlo para $a=3$
c) (0,75 puntos) Resolverlo para $a=5$.
# 2.24.4
Dada la recta $r\equiv\dfrac{x-1}2=\dfrac y1=\dfrac{z+1}{-2}$, el plano $\pi\equiv x-z=2$ y el punto $A(1,1,1)$, se pide:
a) (0,75 puntos) Estudiar la posición relativa de $r$ y $\pi$ y calcular su intersección, si existe.
b) (0,75 puntos) Calcular la proyección ortogonal del punto $A$ sobre el plano $\pi$.
c) (1 punto) Calcular el punto simétrico del punto $A$ respecto a la recta $r$.
# 3.24.4
Dada la función real de variable real definida sobre su dominio como $f(x)=\begin{cases}\dfrac{x^2}{2+x^2}&\text{si }x<=-1\\\dfrac{2x^2}{3-3x}&\text{si }x>-1\end{cases}$, se pide:
a) (0,75 puntos) Estudiar la continuidad de la función en $\mathbb{R}$
b) (0,75 puntos) Calcular el siguiente límite $\displaystyle\lim_{x->-\infty}f(x)^{2x^2-1}$
c) (1 punto) Calcular la siguiente integral $\displaystyle\int_{-1}^0f(x)\,dx$
# 5.6.2
La longitud de la sardina del Pacífico (*Sardinops sagax*) se puede considerar que es una variable aleatoria con distribución normal de media 175 mm y desviación típica 25,75 mm.
a) (1 punto) Una empresa envasadora de esta variedad de sardinas solo admite como sardinas de calidad aquellas con una longitud superior a 16 cm. ¿Qué porcentaje de las sardinas capturadas por un buque pesquero serán de la calidad que espera la empresa envasadora?
b) (0,5 puntos) Hallar una longitud $t<175$ mm tal que entre $t$ y 175 mm están el 18 % de las sardinas capturadas.
c) (1 punto) En altamar se procesan las sardinas en lotes de 10. Posteriormente se devuelven al mar las sardinas de cada lote que son menores de 15 cm por considerarlas pequeñas. ¿Cuál es la probabilidad de que en un lote haya al menos una sardina devuelta por pequeña?
`);
