PAU('mat', String.raw`
# 1.27.5
Sea $S$ el conjunto formado por todas las matrices reales $2\times2$ triangulares superiores para las que el elemento que ocupa el lugar $(2,2)$ de la matriz es la suma de los elementos de su primera fila, es decir,
$$S=\left\{\M{a b;0 a+b}\ \text{con } a,b\in\mathbb{R}\right\}$$
a) (1 punto) Pruebe que si $A$ y $B$ son dos matrices cualesquiera del conjunto $S$, $AB$ está en $S$.
b) (1 punto) Responda solo a uno de los dos apartados siguientes:
b.1) Determine para qué valores de $a$ y $b$ las matrices de $S$ son invertibles. Pruebe que si una matriz de $S$ tiene inversa, esta es también una matriz de $S$.
b.2) Calcule todas las matrices $A$ de $S$ tales que $A^2=A$.
~ Un conjunto de matrices que se conserva al multiplicar e invertir | matrices inversa
> Estar en $S$ son dos cosas: un cero abajo a la izquierda y que el último número sea la suma de la primera fila. En cada apartado se hace la cuenta y se miran esas dos.
## a)
- Se toman dos matrices con letras distintas: $A=\M{a b;0 a+b}$ y $B=\M{c d;0 c+d}$.
- $AB=\M{ac ad+b(c+d);0 (a+b)(c+d)}$: el cero sigue en su sitio.
- La primera fila suma $ac+ad+bc+bd=(a+b)(c+d)$, justo el elemento $(2,2)$.
= $AB\in S$.
## b.1)
- $|A|=a(a+b)$, así que hay inversa cuando $a\neq0$ y $b\neq-a$.
- $A^{-1}=\frac{1}{a(a+b)}\M{a+b -b;0 a}=\M{\frac1a \frac{-b}{a(a+b)};0 \frac{1}{a+b}}$.
- Su primera fila suma $\frac{a+b-b}{a(a+b)}=\frac{1}{a+b}$, que es el elemento $(2,2)$.
= Invertibles si $a\neq0$ y $a+b\neq0$; la inversa también está en $S$.
## b.2)
- $A^2=\M{a^2 b(2a+b);0 (a+b)^2}$. Se iguala a $A$ elemento a elemento.
- $a^2=a$ da $a=0$ o $a=1$.
- Con $a=0$: $b^2=b$, luego $b=0$ o $b=1$. Con $a=1$: $b(2+b)=b$, luego $b=0$ o $b=-1$.
- La tercera igualdad, $(a+b)^2=a+b$, se cumple en los cuatro casos.
= $\M{0 0;0 0}$, $\M{0 1;0 1}$, $\M{1 0;0 1}$ y $\M{1 -1;0 0}$.
! Usar las mismas letras $a$ y $b$ para las dos matrices: solo se probaría para $A\cdot A$.
! Simplificar $a^2=a$ dividiendo entre $a$ y perder la solución $a=0$.
# 2.27.5
Responda a una de las dos preguntas siguientes, a o b:
a) Sean la recta $r\equiv(x,y,z)=(1+t,1+t,1+t)$, $t\in\mathbb{R}$, y el plano $\pi\equiv x+y+z=0$.
a.1) (1 punto) Determine la posición relativa de la recta $r$ y el plano $\pi$.
a.2) (1 punto) Halle los puntos de la recta $r$ que se encuentran a distancia $\sqrt3$ del plano $\pi$.
b) Sea la recta $r\equiv(x,y,z)=(t,1,t)$, $t\in\mathbb{R}$. Se pide:
b.1) (1 punto) Hallar dos planos que se corten en la recta $r$, que formen entre sí un ángulo de $90^\circ$ y uno de ellos pase por el punto $(0,0,1)$.
b.2) (1 punto) Justificar que todas las rectas contenidas en los dos planos obtenidos en el apartado anterior que no tienen puntos en común con la recta $r$ son necesariamente paralelas entre sí.
~ Recta y plano: posición, distancia y planos perpendiculares | posiciones distancias planos
> Todo sale de dos vectores: la dirección de la recta y el normal del plano. En b), el segundo plano tiene por normal un vector perpendicular a la recta y al primer normal.
## a.1)
- Dirección de $r$: $\vec v=(1,1,1)$. Normal de $\pi$: $\vec n=(1,1,1)$. Son el mismo vector.
- Una recta con la dirección del normal corta al plano perpendicularmente.
- El corte: $3(1+t)=0$, $t=-1$.
= $r$ corta a $\pi$, perpendicularmente, en $(0,0,0)$.
## a.2)
- Un punto de $r$ es $P(1+t,1+t,1+t)$ y $d(P,\pi)=\frac{|3+3t|}{\sqrt3}=\sqrt3\,|1+t|$.
- $\sqrt3\,|1+t|=\sqrt3$ obliga a $1+t=1$ o $1+t=-1$: $t=0$ y $t=-2$.
= $(1,1,1)$ y $(-1,-1,-1)$.
## b.1)
- $r$ pasa por $A(0,1,0)$ con dirección $\vec v=(1,0,1)$. El primer plano contiene a $r$ y a $B(0,0,1)$, con $\vec{AB}=(0,-1,1)$.
- Normal: $\vec n_1=\vec v\times\vec{AB}=(1,-1,-1)$. Pasa por $A$: $\pi_1\equiv x-y-z+1=0$.
- El segundo también contiene a $r$ y es perpendicular a $\pi_1$: $\vec n_2=\vec v\times\vec n_1=(1,2,-1)$.
= $\pi_1\equiv x-y-z+1=0$ y $\pi_2\equiv x+2y-z-2=0$.
## b.2)
- Una recta $s$ contenida en $\pi_1$ está en el mismo plano que $r$, porque $r$ también está en $\pi_1$. Igual con $\pi_2$.
- Dos rectas del mismo plano que no se tocan son paralelas: $s$ es paralela a $r$.
- Todas esas rectas tienen entonces la dirección de $r$, $(1,0,1)$.
= Son paralelas a $r$ y, por tanto, entre sí.
! Quitar el valor absoluto de la distancia y quedarse con un solo punto.
! Buscar $\pi_2$ perpendicular a $\pi_1$ sin comprobar que contiene a $r$.
# 3.27.9
La potencia instantánea en el momento $t$, $P(t)$, es la derivada de la energía producida hasta el momento $t$. Una instalación fotovoltaica doméstica en un día despejado genera una potencia en kilowatios (kW) que se modeliza por la siguiente función con respecto a la hora del día $t\in[0,24)$:
$$P(t)=\begin{cases}0&\text{si }0<=t<8\\3+3\sin\left(\frac{\pi}{8}(t-12)\right)&\text{si }8<=t<=20\\0&\text{si }20<t<24\end{cases}$$
a) (1 punto) Determine cuándo esa potencia aumenta y cuándo disminuye. ¿Cuál es el momento del día en que la instalación entrega su potencia máxima?
b) (1 punto) Halle la energía producida a lo largo del día en kilowatios hora (kWh).
~ Potencia y energía: derivada e integral de una función a trozos | monotonia definida
> La potencia es la derivada de la energía; al revés, la energía es la integral de la potencia. Solo hay que trabajar entre las 8 y las 20.
## a)
- Entre las 8 y las 20: $P'(t)=\frac{3\pi}{8}\cos\left(\frac{\pi}{8}(t-12)\right)$.
- El ángulo va de $-\frac\pi2$ (a las 8) a $\pi$ (a las 20). El coseno se anula dentro cuando vale $\frac\pi2$: $t-12=4$, $t=16$.
- $P'>0$ en $(8,16)$ y $P'<0$ en $(16,20)$. El resto del día la potencia es 0.
- $P(16)=3+3\sin\frac\pi2=6$, mayor que en los extremos: $P(8)=0$ y $P(20)=3$.
= Aumenta de 8 a 16 h y disminuye de 16 a 20 h. El máximo es a las 16 h, con 6 kW.
## b)
- $E=\int_8^{20}\left(3+3\sin\left(\frac\pi8(t-12)\right)\right)dt$.
- Una primitiva es $3t-\frac{24}{\pi}\cos\left(\frac\pi8(t-12)\right)$.
- En 20: $60-\frac{24}\pi\cos\pi=60+\frac{24}\pi$. En 8: $24-\frac{24}\pi\cos\left(-\frac\pi2\right)=24$.
= $E=36+\frac{24}{\pi}\approx43.64$ kWh.
! Olvidar el factor $\frac8\pi$ al integrar el seno.
! Dar el máximo sin compararlo con los extremos del intervalo.
%f 0 | 0 ; 0 ; 8 & 3+3*sin(pi*(x-12)/8) ; 8 ; 20 & 0 ; 20.001 ; 24 | | -1.5 25 -1 7
# 3.27.10
Responda a una de las dos preguntas siguientes, a o b:
a) (2 puntos) Sea la función $f(x)=\dfrac{x^2-1}{3x-a}$, donde $a$ es un parámetro real.
a.1) (1 punto) Halle el valor de $a$ para que la gráfica de $f(x)$ presente una asíntota vertical en $x=2$. Para dicho valor, estudie el resto de asíntotas de la gráfica.
a.2) (1 punto) Obtenga los valores de $a$ para los cuales la gráfica de la función no presenta asíntotas verticales.
b) (2 puntos) Para la función $f(x)=\sin(\pi|x^2-1|)$, calcule
$$\int_0^2 xf(x)\,dx$$
~ Asíntotas con parámetro e integral con valor absoluto | limites definida
> En a), una asíntota vertical pide denominador cero y numerador distinto de cero. En b), $x\,dx$ es casi la derivada de $x^2-1$: cambio de variable.
## a.1)
- El denominador se anula en $x=2$ si $6-a=0$: $a=6$. Allí el numerador vale 3, así que el límite es infinito.
- No hay horizontal, porque el numerador tiene un grado más. Oblicua: $m=\lim_{x->\infty}\frac{x^2-1}{x(3x-6)}=\frac13$.
- $n=\lim_{x->\infty}\left(\frac{x^2-1}{3x-6}-\frac x3\right)=\lim_{x->\infty}\frac{2x-1}{3x-6}=\frac23$.
= $a=6$. Además de $x=2$, tiene la oblicua $y=\frac x3+\frac23$.
## a.2)
- El denominador se anula en $x=\frac a3$. No hay asíntota si ahí también se anula el numerador: $\frac{a^2}{9}-1=0$, $a=\pm3$.
- Con $a=3$: $f(x)=\frac{(x-1)(x+1)}{3(x-1)}=\frac{x+1}3$ si $x\neq1$: un hueco, no una asíntota. Con $a=-3$ pasa igual en $x=-1$.
= $a=3$ y $a=-3$.
## b)
- Cambio $u=x^2-1$, $du=2x\,dx$. Si $x=0$, $u=-1$; si $x=2$, $u=3$: $\frac12\int_{-1}^3\sin(\pi|u|)\,du$.
- Se parte en $u=0$. De $-1$ a $0$ vale lo mismo que de $0$ a $1$, por simetría: $\int_0^1\sin(\pi u)\,du=\left[-\frac{\cos\pi u}{\pi}\right]_0^1=\frac2\pi$.
- $\int_0^3\sin(\pi u)\,du=\frac{1-\cos3\pi}{\pi}=\frac2\pi$.
- Total: $\frac12\left(\frac2\pi+\frac2\pi\right)$.
= $\dfrac2\pi$
! Dar por hecho que todo cero del denominador es una asíntota.
! Cambiar de variable y dejar los límites de integración antiguos.
%f 0 | (x^2-1)/(3*x-6) | | -6 9 -5 6
%f 1 | (x^2-1)/(3*x-3) | | -4 4 -2 3
%f 2 | x*sin(pi*abs(x^2-1)) ; 0 ; 2 | | -.2 2.2 -2 2
%area 2 0 2 2/pi
# 4.10.4
Un virus estomacal presenta como síntomas diarreas y fiebres en un 95 % de los infectados. En un momento de presión asistencial en la Comunidad de Madrid, 40 de cada mil habitantes están infectados por dicho virus. Por otro lado, un 0,5 % de la población no infectada por el virus presenta los mismos síntomas por otras causas.
a) (1 punto) Una persona tiene los síntomas. ¿Cuál es la probabilidad de que esté infectado por el virus estomacal?
b) (1 punto) Dadas dos personas que tienen los síntomas, ¿cuál es la probabilidad de que al menos una de ellas tenga el virus?
~ Probabilidad total y Bayes con una prueba médica | bayes condicionada
> Se conoce la probabilidad de los síntomas según se tenga o no el virus, y se pregunta al revés: Bayes. En b), «al menos una» es lo contrario de «ninguna».
## a)
- $V$: tener el virus; $S$: tener síntomas. $P(V)=0.04$, $P(S|V)=0.95$ y $P(S|\overline V)=0.005$.
- $P(S)=0.04*0.95+0.96*0.005=0.038+0.0048=0.0428$.
- $P(V|S)=\frac{0.038}{0.0428}$.
= $P(V|S)\approx0.8879$
## b)
- Con síntomas y sin virus: $P(\overline V|S)=1-0.8879=0.1121$.
- Las dos personas son independientes: que ninguna lo tenga, $0.1121^2\approx0.0126$.
= $1-0.0126=0.9874$
! Leer «40 de cada mil» como 0,4 en vez de 0,04.
! Usar en b) la probabilidad de tener el virus de cualquiera, 0,04, y no la de quien ya tiene síntomas.
# 2.27.3
Sea $r$ la recta que pasa por $A(1,2,-5)$ y $B(2,4,-11)$, sea $s$ la recta dada por la intersección de los planos $x-2y+3z=3$, $x-y=0$, y sea $t$ la recta paralela a $s$ que pasa por $C(1,0,0)$.
a) (1 punto) Determine la posición relativa de $r$ y $s$.
b) (1 punto) Responda solo a uno de los dos apartados siguientes:
b.1) Halle la distancia entre $s$ y $t$.
b.2) Halle el coseno del ángulo que forman $r$ y $s$.
~ Posición de dos rectas, distancia entre paralelas y ángulo | posiciones distancias angulos
> Primero, un punto y una dirección de cada recta. Con eso, el determinante dice si están en el mismo plano.
## a)
- $r$: punto $A(1,2,-5)$ y dirección $\vec{AB}=(1,2,-6)$.
- $s$: con $x=y$ queda $-x+3z=3$, es decir, $x=3z-3$. Punto $P(-3,-3,0)$ y dirección $\vec v=(3,3,1)$.
- Las direcciones no son proporcionales. Con $\vec{AP}=(-4,-5,5)$: $\D{1 2 -6;3 3 1;-4 -5 5}=20-38+18=0$. Están en el mismo plano.
- Un punto de $r$, $(1+\lambda,2+2\lambda,-5-6\lambda)$, cumple $x=y$ con $\lambda=-1$: $(0,0,1)$, que también cumple el otro plano.
= Se cortan en $(0,0,1)$.
## b.1)
- Como $s$ y $t$ son paralelas, basta la distancia de $C$ a $s$.
- $\vec{PC}=(4,3,0)$ y $\vec{PC}\times\vec v=(3,-4,3)$, de módulo $\sqrt{34}$. Y $|\vec v|=\sqrt{19}$.
= $d(s,t)=\sqrt{\frac{34}{19}}\approx1.34$
## b.2)
- $(1,2,-6)*(3,3,1)=3+6-6=3$.
- Módulos: $\sqrt{41}$ y $\sqrt{19}$.
= $\cos\alpha=\frac{3}{\sqrt{779}}\approx0.107$
! Decir que se cruzan porque las direcciones no son proporcionales, sin mirar el determinante.
# 1.27.3
La NFL es la principal liga profesional de fútbol americano de los Estados Unidos. En un partido de la NFL se pueden anotar puntos de diversas formas, siendo las más comunes las siguientes: *touchdown*, *field goal* y *extra point*, al que solo se puede optar después de anotar un *touchdown*. Según la normativa de la liga, un *touchdown* vale 6 puntos, un *field goal* 3 puntos y un *extra point* 1 punto.
De uno de los dos equipos de un partido finalizado de la NFL se sabe que solo ha conseguido puntos mediante *touchdown*, *field goal* y *extra point*. Además se sabe que:
* Ha anotado 63 puntos.
* El doble de *field goal* anotados coincidió con el número de *touchdown* conseguidos.
* La suma del número de *touchdown* y *field goal* anotados fue cuatro veces el número de *extra point* conseguidos.
Halle el número de *touchdown*, *field goal* y *extra point* anotados por el equipo.
~ Planteamiento de un sistema de tres ecuaciones | planteamiento sistemas
> Tres frases, tres ecuaciones. La segunda ya deja una incógnita en función de otra: se empieza por ella.
- $x$: *touchdown*; $y$: *field goal*; $z$: *extra point*.
- Puntos: $6x+3y+z=63$. Segunda frase: $x=2y$. Tercera: $x+y=4z$.
- Con $x=2y$, la tercera da $3y=4z$, es decir, $z=\frac34y$.
- En la primera: $12y+3y+\frac34y=63$, $\frac{63}4y=63$, $y=4$.
- Entonces $x=8$ y $z=3$. Comprobación: $48+12+3=63$.
= 8 *touchdown*, 4 *field goal* y 3 *extra point*.
! Traducir la segunda frase al revés, $2x=y$: el doble es de los *field goal*.
# 3.27.5
Dada la función real de variable real $f(x)=|x^2-6x+5|$, se pide:
a) (1 punto) Hallar dónde se alcanzan los máximos y mínimos relativos de $f(x)$, así como sus correspondientes valores.
b) (1 punto) Calcular el área del recinto delimitado por la gráfica de la función, el eje de abscisas y las rectas $x=3$ y $x=6$.
~ Extremos y área de una parábola en valor absoluto | monotonia areas
> El valor absoluto dobla hacia arriba el trozo de parábola que quedaba bajo el eje. Ahí nacen dos picos, que son mínimos sin derivada.
## a)
- $x^2-6x+5=(x-1)(x-5)$, negativa entre 1 y 5. Por eso $f(x)=-x^2+6x-5$ en $(1,5)$ y $f(x)=x^2-6x+5$ fuera.
- En $(1,5)$: $f'(x)=-2x+6=0$ en $x=3$, y $f''=-2<0$: máximo, con $f(3)=4$.
- En $x=1$ y $x=5$ la función vale 0 y no puede bajar de ahí. No es derivable, pero pasa de decrecer a crecer.
= Máximo relativo en $(3,4)$; mínimos relativos en $(1,0)$ y $(5,0)$.
## b)
- De 3 a 5 se usa $-x^2+6x-5$; de 5 a 6, $x^2-6x+5$.
- $\int_3^5(-x^2+6x-5)\,dx=\left[-\frac{x^3}3+3x^2-5x\right]_3^5=\frac{25}3-3=\frac{16}3$.
- $\int_5^6(x^2-6x+5)\,dx=\left[\frac{x^3}3-3x^2+5x\right]_5^6=-6+\frac{25}3=\frac73$.
= Área $=\frac{16}3+\frac73=\frac{23}3\approx7.67$ u²
! Buscar extremos solo donde $f'=0$ y perder los mínimos en los picos.
! Integrar $x^2-6x+5$ de 3 a 6 sin partir en $x=5$.
%f 0 | abs(x^2-6*x+5) | | -.8 7 -1 8
%area 1 3 6 23/3
# 3.27.6
Responda a una de las dos preguntas siguientes:
a) (2 puntos) Sea la función $f(x)=x^2+bx$.
a.1) (1 punto) Determine los valores de $b$ para que la recta $y=x-1$ sea tangente a la gráfica de la función $f(x)$.
a.2) (1 punto) ¿Es cierto que para cualquier valor de $b$ existe una recta tangente a la gráfica de la función $f(x)$ que sea paralela a la recta $y=x-1$? Justifique la respuesta.
b) (2 puntos) Calcule los siguientes límites:
b.1) (1 punto) $\displaystyle\lim_{x->+\infty}\left(\sqrt{x^2+3x}-x\right)$
b.2) (1 punto) $\displaystyle\lim_{x->0}\frac{e^{3x}-1}{\ln(1+2x)}$
~ Recta tangente con parámetro y dos límites | derivadas limites
> Una recta es tangente a una parábola cuando la toca en un solo punto: discriminante cero. Los límites son $\infty-\infty$, con el conjugado, y $\frac00$, con L'Hôpital.
## a.1)
- Puntos comunes: $x^2+bx=x-1$, es decir, $x^2+(b-1)x+1=0$.
- Un solo punto: $(b-1)^2-4=0$, luego $b-1=\pm2$.
= $b=3$ y $b=-1$.
## a.2)
- Una paralela a $y=x-1$ tiene pendiente 1. Hace falta $f'(x)=2x+b=1$.
- Esa ecuación tiene siempre solución: $x=\frac{1-b}2$.
= Sí: en $x=\frac{1-b}2$ la tangente tiene pendiente 1 para cualquier $b$. Con $b=3$ y $b=-1$ es la propia recta $y=x-1$.
## b.1)
- Es $\infty-\infty$. Se multiplica y divide por el conjugado: $\frac{x^2+3x-x^2}{\sqrt{x^2+3x}+x}=\frac{3x}{\sqrt{x^2+3x}+x}$.
- Se divide arriba y abajo entre $x$: $\frac{3}{\sqrt{1+\frac3x}+1}->\frac3{1+1}$.
= $\frac32$
## b.2)
- Es $\frac00$. Se deriva arriba y abajo: $\lim_{x->0}\frac{3e^{3x}}{\frac{2}{1+2x}}=\frac{3}{2}$.
= $\frac32$
! Decir que $\infty-\infty$ es 0.
! En L'Hôpital, derivar el cociente entero en vez de arriba y abajo por separado.
%f 0 | x^2+3*x | x-1 | -3.6 1.4 -4.5 3
%f 2 | sqrt(x^2+3*x)-x ; 0 ; 60 | | -1 14 -.4 2
%f 3 | (exp(3*x)-1)/ln(1+2*x) ; -.45 ; 3 | | -.6 .8 -.3 4
# 4.10.2
Responda a una de las dos preguntas siguientes:
a) (2 puntos) Se consideran los sucesos $A$ y $B$ de un experimento aleatorio que verifican $P(\overline A)=0.6$, $P(A\cup B)=0.75$ y $P(B|A)=0.375$. Se pide:
a.1) (1 punto) Calcular $P(B)$.
a.2) (1 punto) Calcular $P(\overline A|B)$.
b) (2 puntos) En los barrios de Tokio se considera el reciclaje y la clasificación de la basura una obligación ciudadana. Si no se clasifican los residuos de forma correcta para que sean retirados por la empresa de recogida de basuras, estos no son recogidos y el barrio puede ser penalizado por el ayuntamiento. En el barrio de Ueno, el 82,5 % de los hogares realizan esta tarea de forma adecuada.
b.1) (1 punto) Se analizan los residuos de diez hogares de este barrio. Calcule la probabilidad de que a lo sumo uno de ellos no clasifique correctamente sus residuos.
b.2) (1 punto) El ayuntamiento selecciona una muestra aleatoria de 200 hogares en este barrio y si el porcentaje de familias que comete errores en la clasificación de sus residuos es superior o igual al 10 %, el barrio es penalizado. Calcule, aproximando por una distribución normal adecuada, la probabilidad de que los vecinos de Ueno no sean sancionados.
~ Sucesos condicionados; binomial y su aproximación normal | condicionada binomial
> En a), la intersección sale de la condicionada y con ella se completa todo. En b), se cuentan los hogares que fallan: binomial con $p=0.175$.
## a.1)
- $P(A)=1-0.6=0.4$ y $P(A\cap B)=P(A)*P(B|A)=0.4*0.375=0.15$.
- $P(A\cup B)=P(A)+P(B)-P(A\cap B)$: $0.75=0.4+P(B)-0.15$.
= $P(B)=0.5$
## a.2)
- $P(\overline A\cap B)=P(B)-P(A\cap B)=0.5-0.15=0.35$.
- $P(\overline A|B)=\frac{0.35}{0.5}$.
= $P(\overline A|B)=0.7$
## b.1)
- $X$: hogares que clasifican mal, de 10. $X\sim B(10;\,0.175)$.
- $P(X<=1)=0.825^{10}+10*0.175*0.825^9\approx0.1461+0.3098$.
= $P(X<=1)\approx0.4559$
## b.2)
- El 10 % de 200 son 20 hogares: no hay sanción si fallan 19 o menos.
- $X\sim B(200;\,0.175)$: $\mu=35$ y $\sigma=\sqrt{200*0.175*0.825}\approx5.37$. Se aproxima por $N(35;\,5.37)$.
- Con la corrección de continuidad: $P(X<=19.5)=P\left(Z<=\frac{19.5-35}{5.37}\right)=P(Z<=-2.89)=1-0.9981$.
= $\approx0.0019$: casi seguro que los sancionan.
! Tomar $p=0.825$ y contar hogares que lo hacen bien cuando se pregunta por los que fallan.
! Olvidar la corrección de continuidad al pasar a la normal.
# 1.27.4
Se consideran las matrices: $A=\M{1 0 1;0 1 0;0 2 1}$, $B=\M{2 -1;1 0;-1 -2}$, $C=\M{1 0 0;-1 1 0;0 -1 1}$.
a) (1 punto) Resuelva la ecuación matricial: $AX+X=B$.
b) (1 punto) Responda solo a uno de los dos apartados siguientes:
b.1) Calcule el determinante de la matriz $(2C)^{100}$ aplicando propiedades de los determinantes.
b.2) Justifique si las matrices $A$ y $AB$ son invertibles.
# 2.27.4
Responda a una de las dos preguntas siguientes, a o b:
a) Sean las rectas $r_1\equiv(x,y,z)=(1+t,1,0)$ y $r_2\equiv(x,y,z)=(1+s,s,0)$, $t,s\in\mathbb{R}$.
a.1) (1 punto) Estudie la posición relativa de las rectas $r_1$ y $r_2$.
a.2) (1 punto) Halle una recta $r_3$ tal que las intersecciones de $r_1$, $r_2$ y $r_3$ formen un triángulo rectángulo, cuya hipotenusa está contenida en $r_2$ y tenga longitud $\sqrt2$.
b) Se consideran el punto $P(1,2,1)$ y el plano de ecuación $2x-2y+z=1$. Se traza un cubo con una cara en el plano y un vértice en el punto $P$.
b.1) (1 punto) Determine la longitud del lado de dicho cubo y su volumen.
b.2) (1 punto) Halle otro vértice del cubo.
# 3.27.7
Un diseñador gráfico propone una bandera usando los colores verde, blanco y rojo. Para ello considera un rectángulo de base 8 y altura 2, toma como origen de coordenadas el extremo inferior izquierdo del rectángulo y los lados izquierdo e inferior están sobre los ejes coordenados $OY$ y $OX$, respectivamente. En el rectángulo descrito traza la curva de ecuación $y=2-\sqrt[3]{x}$ que va del vértice superior izquierdo del rectángulo al vértice inferior derecho. El diseñador quiere que la parte del rectángulo que queda por encima de la curva dada sea blanca. Para la parte que queda por debajo de la curva, toma un nuevo rectángulo con el vértice inferior izquierdo en el origen de coordenadas y el superior derecho en la curva. Ese rectángulo será verde y lo que queda será rojo. Calcule el área que ocupa cada color en esta bandera si el diseñador quiere que el área roja sea la menor posible.
# 3.27.8
Responda a una de las dos preguntas siguientes, a o b:
a) (2 puntos) Sea la función
$$f(x)=\frac x{\ln x}$$
Halle el dominio, los intervalos de crecimiento y decrecimiento, los extremos relativos con sus correspondientes valores.
b) (2 puntos) Halle el valor real $a$ tal que
$$\int_0^{\frac{\pi}{3}}(x-a)\sin(3x)\,dx=\frac{2\pi}{9}$$
# 4.10.3
El 85 % de los alumnos de un instituto viven en la misma localidad en la que se sitúa el centro educativo y el resto en pueblos de alrededor. El 75 % de los alumnos que acuden al instituto desde fuera de la localidad llega puntual a clase por la mañana y el 5 % de los alumnos que viven en la misma localidad que el centro llega tarde a primera hora.
a) (1 punto) Calcule el porcentaje de alumnos del instituto que llegan tarde a primera hora.
b) (1 punto) Se elige un alumno del centro al azar. Halle la probabilidad de que sea de un pueblo de alrededor si se sabe que ha llegado puntual a clase por la mañana.
# 1.27.1
Responda a uno de los dos apartados siguientes, a o b:
a) (2 puntos) Sean $a\in\mathbb{R}$, $A=\M{2a -2;a 1}$ y $B=\M{1 2;-1 2}$. Se pide:
a.1) (1 punto) Calcular, si existen, los valores de $a$ tales que la matriz $AA^t$ sea una matriz diagonal.
a.2) (1 punto) Calcular, si existen, los valores de $a$ tales que $(A-B)(A+B)=A^2-B^2$.
b) (2 puntos) Sea el sistema de ecuaciones $\begin{cases}x+2y-z=2\\2x+\lambda y+z=7\\x+2y+\lambda z=2\end{cases}$. Se pide:
b.1) (1 punto) Discutir el sistema en función del parámetro real $\lambda$.
b.2) (1 punto) Resolver el sistema si $\lambda=-1$.
# 2.27.1
Un equipo de ingenieros está trabajando en un nuevo modelo de dron para tomar fotografías del estado del tráfico. Elegido un sistema de coordenadas, el dron tiene $A(1,0,2)$ como punto de partida y un cierto tramo de autopista está contenido en el plano $\pi:x+y+2z+1=0$. Las fotografías se deben tomar perpendicularmente al plano $\pi$. Se toma el punto $C(0,-3,1)$ de $\pi$ para calibrar el dron.
a) (1 punto) Determine la distancia del dron en el punto de partida $A$ al plano $\pi$ y halle una ecuación del plano en el que el dron vuela manteniendo en todo momento la misma distancia al plano $\pi$. Este plano recibe el nombre de plano de vuelo.
b) (1 punto) Responda solo a uno de los dos apartados siguientes:
b.1) El dron se mueve en línea recta en el plano de vuelo desde el punto de partida $A$ al punto más cercano a $C$. Halle una ecuación de la recta que contiene la trayectoria lineal que recorre el dron para fotografiar $C$.
b.2) La fotografía obtenida de $C$ a esa distancia no tiene buena definición. Se decide acercar el dron desde el punto de partida $A$ descendiendo perpendicularmente al plano $\pi$ para situarse en $A'$, a la mitad de la distancia original. Calcule el ángulo formado por el plano $\pi$ y la recta que pasa por $C$ y $A'$.
# 3.27.1
Dada $f(x)=\dfrac{x^2+1}{|x|+1}$, se pide:
a) (1 punto) Analizar la paridad y los extremos relativos de $f(x)$.
b) (1 punto) Hallar $\displaystyle\int_{-1}^0f(x)\,dx$.
# 3.27.2
Responda a uno de los dos apartados siguientes, a o b:
a) Sea la función
$$f(x)=\begin{cases}\dfrac12(-8+\cos x)&\text{si }0<=x<\dfrac{\pi}{2}\\a\sin x+4&\text{si }\dfrac{\pi}{2}<=x<\pi\\2\sin(2x)+b&\text{si }\pi<=x<2\pi\end{cases}$$
a.1) (1 punto) Halle los valores de $a$ y $b$ para que se verifiquen las hipótesis del Teorema de Bolzano en $[0,2\pi]$.
a.2) (1 punto) Justifique razonadamente que la función $f(x)$ tiene una única raíz en el intervalo $(0,2\pi)$ y calcule dicha raíz.
b) Se considera la función $f(x)=\begin{cases}\dfrac{\ln(x^2+1)}{x}&\text{si }x\neq0\\0&\text{si }x=0\end{cases}$. Se pide:
b.1) (1 punto) Determinar si $f(x)$ es continua en todo $\mathbb{R}$.
b.2) (1 punto) Determinar si $f(x)$ es derivable en el punto $x=0$ y, si existe, calcular la ecuación de la recta tangente a la gráfica de $f(x)$ para $x=0$.
# 5.9.1
Una envasadora de aceitunas comercializa bolsas con 12 aceitunas. La cosecha de este año ha sido atacada por el hongo *Sphaeropsis dalmatica* y una de cada veinte aceitunas presenta la enfermedad escudete. Se pide:
a) (1 punto) Calcular la probabilidad de que una bolsa no tenga aceitunas con la enfermedad.
b) (1 punto) Los controles sanitarios han fallado y se han distribuido 100 bolsas de aceitunas de esta cosecha. Calcular, aproximando por una distribución normal adecuada, la probabilidad de que al menos el 60 % de las bolsas distribuidas tenga alguna aceituna con escudete.
# 1.27.2
Dada la matriz real $A=\M{1 \lambda-2 \lambda;0 1 \lambda-1;1 0 1}$, se pide:
a) (1 punto) Discutir el rango de $A$ en función del parámetro $\lambda$.
b) (1 punto) Para el caso $\lambda=2$, resolver la ecuación matricial $A^2-AX=I$, donde $I$ es la matriz identidad de orden 3.
# 2.27.2
Dados el plano $\pi:2x+2y-z=13$ y la recta
$$r\equiv\frac{x-2}1=\frac y1=\frac z4$$
a) (1 punto) Halle el punto simétrico del punto $P(2,0,0)$ respecto al plano $\pi$.
b) (1 punto) Responda solo a uno de los dos apartados siguientes:
b.1) Halle la distancia entre el plano $\pi$ y la recta $r$.
b.2) Halle una ecuación del plano que contiene a la recta $r$ y es ortogonal al plano $\pi$.
# 3.27.3
Se quiere enlosar un jardín con forma de triángulo rectángulo de catetos 42 m y 56 m. Dentro del jardín se va a diferenciar un espacio rectangular techado de forma que dos de sus lados sean paralelos a los catetos del triángulo, un vértice coincida con el vértice del ángulo recto del triángulo y el vértice opuesto esté sobre su hipotenusa.
Alicatar la parte cubierta cuesta 30 €/m² y la parte no techada, 50 €/m² pues las baldosas llevan un tratamiento especial resistente al agua. Calcule las dimensiones de la parte techada que hacen que el coste de instalar el suelo en el jardín sea mínimo.
# 3.27.4
Responda a una de las dos preguntas siguientes, a o b:
a) (2 puntos) Sea $f(x)=\ln(x)$. Halle el área de la región acotada por la gráfica de $f(x)$, el eje de abscisas y la recta $x=e$.
b) (2 puntos) Sea la función $f(x)=\begin{cases}3x^2-\sin(ax)+b&\text{si }x<0\\\dfrac{2e^x}{1+x^2}&\text{si }x>=0\end{cases}$
b.1) (1 punto) Calcule los valores de $a$ y $b$ para que la función sea continua y derivable en $x=0$.
b.2) (1 punto) Halle la ecuación de la recta tangente a la gráfica de la función en el punto de abscisa $x=2$.
# 4.10.1
Responda a una de las dos preguntas siguientes, a o b:
a) (2 puntos) El proveedor de una fábrica de móviles proporciona baterías cuya duración sigue una distribución normal con media $\mu=24$ horas y desviación típica $\sigma=3$ horas. A efectos de control de calidad, se considera que una batería es defectuosa si su duración es inferior a 21 horas.
a.1) (1 punto) Se elige un teléfono al azar de la línea de producción. Calcule la probabilidad de que su batería sea considerada defectuosa.
a.2) (1 punto) Un distribuidor recibe un lote de 10 teléfonos. Suponiendo independencia entre ellos, ¿cuál es la probabilidad de que en ese lote haya al menos 9 teléfonos con la batería no defectuosa?
b) (2 puntos) Sabiendo que: $P(B)=0.4$, $P(\overline{A\cup B})=0.4$ y $P(B|A)=0.2$, calcule las siguientes probabilidades:
b.1) (1 punto) $P(\overline A)$ y $P(A\cap B)$.
b.2) (1 punto) $P(A\cap B|A\cup B)$.
`);
