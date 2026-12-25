PAU('cs', String.raw`
# 24.5.1
Se considera la matriz $A$ dada por:
$$A=\M{a -1;4 b}$$
a) Determine todos los valores de los parámetros $a,b\in\mathbb{R}$ para los que se verifica que $A^2=O$, donde $O$ denota la matriz nula de tamaño $2\times2$.
b) Sea $a=2$ y $b=-2$. Sabiendo que $B=A+I$, donde $I$ denota la matriz identidad de tamaño $2\times2$, calcule $B^2$ y $B^{10}$.
~ Una matriz de cuadrado nulo y sus potencias | potencias matrices
> Si $A^2$ es cero, al elevar $A+I$ casi todos los términos desaparecen: solo quedan $I$ y un múltiplo de $A$.
## a)
- $A^2=\M{a^2-4 -a-b;4a+4b b^2-4}$.
- $a^2=4$, $b^2=4$ y $a+b=0$: $b$ es el opuesto de $a$.
= $a=2$, $b=-2$; o bien $a=-2$, $b=2$.
## b)
- Con esos valores $A^2=O$. $B^2=A^2+2A+I=2A+I$.
- $B^3=(2A+I)(A+I)=3A+I$: cada vez se suma una $A$. Así, $B^n=nA+I$.
- $B^{10}=10A+I$.
= $B^2=\M{5 -2;8 -3}$ y $B^{10}=\M{21 -10;40 -19}$
! Elevar a 10 cada elemento de la matriz.
# 24.5.2
Se considera la función real de variable real definida por la siguiente expresión:
$$f(x)=ax+\sqrt{x^2+2}$$
a) Obtenga el valor del parámetro real $a$ para que la derivada de la función $f(x)$ en el punto de abscisa $x=1$ tome el valor $1+\dfrac1{\sqrt3}$
b) Para $a=1$, calcule $\displaystyle\lim_{x->-\infty}f(x)$
~ Derivada con parámetro y límite con el conjugado | derivadas limites
> En b), $x$ va a $-\infty$ y la raíz a $+\infty$: es $\infty-\infty$ y pide el conjugado.
## a)
- $f'(x)=a+\frac x{\sqrt{x^2+2}}$ y $f'(1)=a+\frac1{\sqrt3}$.
= $a=1$
## b)
- $x+\sqrt{x^2+2}=\frac{(x^2+2)-x^2}{\sqrt{x^2+2}-x}=\frac2{\sqrt{x^2+2}-x}$.
- Cuando $x->-\infty$, el denominador suma dos cantidades que crecen sin fin.
= $0$
! Decir que el límite es $-\infty$ mirando solo la $x$.
%f 0 | x+sqrt(x^2+2) | | -8 3 -1 7
# 24.5.4
Se considera la siguiente función real de variable real:
$$f(x)=\frac{2x^2-6}{x^2+3}$$
a) Determine el dominio y los intervalos de crecimiento y decrecimiento de esta función.
b) Obtenga la ecuación de la recta tangente a la función en el punto de abscisa $x=1$.
~ Monotonía y tangente de una función racional | monotonia derivadas
> El denominador nunca se anula, así que no hay puntos prohibidos: manda el signo de la derivada.
## a)
- $x^2+3>0$ siempre.
- $f'(x)=\frac{4x(x^2+3)-2x(2x^2-6)}{(x^2+3)^2}=\frac{24x}{(x^2+3)^2}$, con el signo de $x$.
= Dominio $\mathbb{R}$. Decrece en $(-\infty,0)$ y crece en $(0,+\infty)$.
## b)
- $f(1)=\frac{-4}4=-1$ y $f'(1)=\frac{24}{16}=\frac32$.
- $y+1=\frac32(x-1)$.
= $y=\frac32x-\frac52$
! Restar en otro orden al derivar el cociente: cambia el signo de toda la derivada.
%f 0 | (2*x^2-6)/(x^2+3) | | -7 7 -3 3
%f 1 | (2*x^2-6)/(x^2+3) | 1.5*x-2.5 | -3 4 -5 3
# 24.5.3
Se considera la función real de variable real definida por la siguiente expresión:
$$f(x)=\begin{cases}e^x&\text{si }x<0\\k&\text{si }0<=x<2\\-2x^2+x+6&\text{si }x>=2\end{cases}$$
a) Determine, si es posible, el valor del parámetro real $k$ para que esta función sea continua en todo su dominio.
b) Considerando $k=1$, calcule el área de la región acotada del plano delimitada por la gráfica de la función anterior, el eje de abscisas y las rectas $x=-1$ y $x=1$.
~ Continuidad con parámetro y área a trozos | continuidad areas
> El valor $k$ tiene que empalmar por los dos lados: uno en $x=0$ y otro en $x=2$. Un solo número tiene que cumplir las dos cosas.
## a)
- En $x=0$: por la izquierda, $e^0=1$. Hace falta $k=1$.
- En $x=2$: por la derecha, $-8+2+6=0$. Hace falta $k=0$.
= No es posible: $k$ no puede valer 1 y 0 a la vez.
## b)
- De $-1$ a $0$, $e^x$; de $0$ a $1$, la constante 1. Las dos son positivas.
- $\int_{-1}^0e^x\,dx+\int_0^11\,dx=\left(1-\frac1e\right)+1$.
= Área $=2-\frac1e\approx1.632$ u²
! Comprobar solo $x=0$ y contestar $k=1$.
%f 0 | exp(x) ; -9 ; 0 & 1 ; 0 ; 1.9999 & -2*x^2+x+6 ; 2 ; 9 | | -3 3.4 -6 2.6
%area 1 -1 1 2-1/e
# 24.5.5
Una fábrica de piensos produce 2 tipos de pienso para ganado, $P1$ y $P2$. Cada kg de $P1$ contiene 500 gramos de cereales, 300 de leguminosas y 200 de otros componentes adicionales. Cada kg de $P2$ contiene 600 gramos de cereales, 200 de leguminosas y 200 de otros componentes. Se dispone de 30 kg de cereales y 12 kg de leguminosas. Los componentes adicionales no están restringidos. Un kg de pienso $P1$ le da un beneficio de 1 euro y un kg de pienso $P2$ de 2 euros. ¿Cuántos kg de pienso de cada tipo debe fabricar para maximizar sus beneficios? ¿Cuál es el beneficio máximo obtenido?
~ Dos piensos | pl
> Solo limitan los cereales y las leguminosas. Se ponen los gramos en kilos y salen dos rectas.
- $x$ kg de $P1$, $y$ kg de $P2$. Beneficio: $B=x+2y$.
- Cereales: $0.5x+0.6y<=30$, es decir, $5x+6y<=300$. Leguminosas: $0.3x+0.2y<=12$, es decir, $3x+2y<=120$. Con $x,y>=0$.
- Las dos rectas se cortan en $(15,\,37.5)$.
- Vértices y beneficio: $(0,0)$, 0; $(40,0)$, 40; $(15,\,37.5)$, 90; $(0,50)$, 100.
= 0 kg de $P1$ y 50 kg de $P2$: 100 euros.
! Dar por hecho que el máximo está donde se cortan las rectas.
%op 0,50 x+2*y
# 24.5.6
De cada 100 libros prestados en una biblioteca, 90 son novelas, biografías y libros de autoayuda. Además, se observa que los libros de autoayuda prestados son la mitad de las novelas y el número de las biografías es 5 unidades menor que el de las novelas. Plantee el sistema de ecuaciones y calcule el porcentaje de libros prestados de cada tipo.
~ Libros prestados | planteamiento sistemas
> Todo se compara con las novelas: es la incógnita que conviene dejar. Y como son «de cada 100», las cantidades ya son porcentajes.
- $x$ novelas, $y$ biografías, $z$ de autoayuda: $x+y+z=90$, $z=\frac x2$, $y=x-5$.
- $x+x-5+\frac x2=90$, $2.5x=95$, $x=38$.
- $y=33$ y $z=19$. Suman 90.
= Novelas, 38 %; biografías, 33 %; autoayuda, 19 %.
! Hacer que los tres tipos sumen 100: hay otros 10 libros que no son de estos.
# 24.5.7
Se considera el sistema de ecuaciones lineales dependiente del parámetro $a\in\mathbb{R}$:
$$\begin{cases}x-2y+(a+1)z=1\\2x-az=2\\(a+2)x-ay=4\end{cases}$$
a) Discuta el sistema en función de los valores del parámetro $a$.
b) Resuelva el sistema de ecuaciones para $a=-1$.
~ Discusión de un sistema con parámetro | discusion sistemas
> Con $a=0$ las ecuaciones se vuelven tan simples que la contradicción se ve sin más determinantes.
## a)
- $\D{1 -2 a+1;2 0 -a;a+2 -a 0}=2a-a^2=a(2-a)$.
- $a=0$: la segunda dice $2x=2$ y la tercera, $2x=4$. Se contradicen.
- $a=2$: $x-2y+3z=1$, $2x-2z=2$ y $4x-2y=4$. La tercera es la primera más una vez y media la segunda: sobra.
= Determinado si $a\neq0$ y $a\neq2$; incompatible si $a=0$; indeterminado si $a=2$.
## b)
- Queda $x-2y=1$, $2x+z=2$ y $x+y=4$.
- La tercera menos la primera: $3y=3$, $y=1$. Entonces $x=3$ y $z=2-6$.
= $x=3$, $y=1$, $z=-4$
! Dividir entre $a$ para simplificar el determinante y perder el caso $a=0$.
# 24.5.8
El 80 % de las prendas producidas por una cadena de ropa se fabrican en Asia y, desafortunadamente, el 35 % de las prendas producidas por esa cadena se han fabricado usando mano de obra infantil. Además, el 70 % de las prendas analizadas se fabrican en Asia o se han fabricado usando mano de obra infantil. Eligiendo una prenda de esa cadena al azar, calcule la probabilidad de que:
a) Se haya fabricado en Asia y se haya fabricado usando mano de obra infantil.
b) No se haya fabricado en Asia, sabiendo que no se ha fabricado usando mano de obra infantil.
~ Unión e intersección, con unos datos que no cuadran | sucesos condicionada
> El método es el de siempre: de la unión a la intersección. Pero estos datos no pueden ser ciertos a la vez, y conviene verlo.
## a)
- $P(A)=0.8$, $P(I)=0.35$ y $P(A\cup I)=0.7$.
- $P(A\cap I)=0.8+0.35-0.7=0.45$.
- Aviso: «Asia o mano de obra infantil» incluye todo lo de Asia, así que no puede bajar del 80 %. Y $0.45$ es más que $P(I)=0.35$.
= La fórmula da $0.45$, que es lo que se esperaba en el examen, aunque el enunciado tiene un dato imposible.
## b)
- $P(\overline A\cap\overline I)=1-P(A\cup I)=0.3$ y $P(\overline I)=0.65$.
- $P(\overline A|\overline I)=\frac{0.3}{0.65}$.
= $\approx0.4615$ con los datos del enunciado
! No comprobar que una intersección sale menor que cada uno de los sucesos.
# 24.5.9
Un supermercado ha determinado que el tiempo que pasa un cliente en su establecimiento se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ y desviación típica $\sigma=3$ minutos.
a) Determine el tamaño mínimo que debe tener una muestra aleatoria simple para que el error máximo cometido en la estimación de $\mu$ sea menor de 1 minuto con un nivel de confianza del 95 %.
b) Suponga que $\mu=32$. Calcule la probabilidad de que al tomar una muestra aleatoria simple de tamaño $n=16$ clientes el tiempo medio que han pasado en su establecimiento, $\overline X$, sea menor de 30,5 minutos.
~ Tamaño de muestra y media muestral | tamano media-muestral
> La media de 16 clientes varía menos que un cliente suelto: su desviación es $\frac3{\sqrt{16}}$.
## a)
- 95 %: $z=1.96$. $1.96*\frac3{\sqrt n}<1$ da $n>5.88^2\approx34.57$.
= 35 clientes.
## b)
- $\overline X\sim N\left(32;\,\frac3{\sqrt{16}}\right)=N(32;\,0.75)$.
- $P(\overline X<30.5)=P\left(Z<\frac{-1.5}{0.75}\right)=P(Z<-2)=1-0.9772$.
= $0.0228$
! Usar $\sigma=3$ en b) como si fuera un solo cliente.
# 24.5.10
En un estudio sobre desarrollo sostenible de la OCDE se ha observado que el 20 % de los países son desarrollados. Si el país es desarrollado tiene una probabilidad del 5 % de tener una esperanza de vida inferior a 70 años, del 50 % de tener una esperanza de vida de 70 a 75 años y un 45 % de que la esperanza de vida sea superior a los 75 años. Si el país no pertenece al grupo de los países desarrollados, esas probabilidades son 50 %, 40 % y 10 %, respectivamente. Eligiendo al azar un país, calcule la probabilidad de que:
a) La esperanza de vida sea inferior a 70 años.
b) Sabiendo que la esperanza de vida es inferior a 70 años, el país no pertenezca al grupo de los países desarrollados.
~ Esperanza de vida: probabilidad total y Bayes | bayes condicionada
> De todos los porcentajes solo hacen falta los de «menos de 70 años»: uno por cada tipo de país.
## a)
- Desarrollado: $0.2*0.05=0.01$. No desarrollado: $0.8*0.5=0.4$.
= $0.41$
## b)
- $\frac{0.4}{0.41}$.
= $\approx0.9756$
! Contestar 0,5: esa es la probabilidad de vivir menos si el país no es desarrollado, la condición al revés.
# 24.3.1
Se consideran las matrices $A$ y $B$ dadas por
$$A=\M{1 -2 -1;-1 0 -1;-2 2 0}\quad B=\M{1;0;-1}$$
a) Calcule $A*B$ y $A^3*B$.
b) Determine el valor del determinante de la matriz $A-2I$, donde $I$ denota la matriz identidad de tamaño $3\times3$.
~ Multiplicar sin elevar al cubo | matrices potencias determinantes
> Al calcular $AB$ sale el doble de $B$. Con eso, cada nueva $A$ solo vuelve a multiplicar por 2.
## a)
- $AB=\M{1+1;-1+1;-2}=\M{2;0;-2}=2B$.
- $A^3B=A^2(2B)=2A(AB)=2A(2B)=4*2B=8B$.
= $AB=\M{2;0;-2}$ y $A^3B=\M{8;0;-8}$
## b)
- $A-2I=\M{-1 -2 -1;-1 -2 -1;-2 2 -2}$: las dos primeras filas son iguales.
= $|A-2I|=0$
! Calcular $A^3$ entera: es correcto, pero muy largo y fácil de equivocar.
# 24.3.2
La siguiente derivada de una función real de variable real representa la tasa de variación instantánea de una sustancia disuelta en agua:
$$f'(t)=\frac32\left(t-\frac12t^2\right),$$
siendo $t>=0$ el tiempo en horas desde que se prepara la disolución.
a) Encuentre la función que proporciona la cantidad de sustancia disuelta en función del tiempo, sabiendo que en $t=0$ la cantidad disuelta es nula.
b) Determine el instante de tiempo en el que la sustancia disuelta es máxima.
~ De la tasa de variación a la cantidad | integrales monotonia
> Ya dan la derivada: para la cantidad se integra y para el máximo basta con mirar su signo.
## a)
- $f(t)=\frac32\left(\frac{t^2}2-\frac{t^3}6\right)+C$. Como $f(0)=0$, $C=0$.
= $f(t)=\frac34t^2-\frac14t^3$
## b)
- $f'(t)=\frac32t\left(1-\frac t2\right)=0$ en $t=0$ y $t=2$.
- Es positiva entre 0 y 2 y negativa después: en $t=2$ hay un máximo.
= A las 2 horas.
! Derivar otra vez la función dada en vez de integrarla.
%f 0 | 0.75*x^2-0.25*x^3 ; 0 ; 3 | | -.4 3.4 -.25 1.25
# 24.3.3
Se considera la función real de variable real definida por la siguiente expresión:
$$f(x)=\begin{cases}e^{x-1}&\text{si }x<=1\\\dfrac{-x^2}{x-2}&\text{si }x>1\end{cases}$$
a) Determine el dominio de $f(x)$ y estudie la continuidad en el punto $x=1$.
b) Analice los intervalos de crecimiento y decrecimiento de $f(x)$.
~ Función a trozos: dominio, continuidad y monotonía | continuidad monotonia
> El denominador se anula en $x=2$, que sí cae en su rama: ese punto queda fuera y parte los intervalos.
## a)
- $x-2=0$ en $x=2$, dentro de $x>1$.
- En $x=1$: por la izquierda, $e^0=1$; por la derecha, $\frac{-1}{-1}=1$; y $f(1)=1$.
= Dominio $\mathbb{R}\setminus\{2\}$. Es continua en $x=1$.
## b)
- Si $x<1$, $f'(x)=e^{x-1}>0$.
- Si $x>1$, $f'(x)=\frac{-2x(x-2)+x^2}{(x-2)^2}=\frac{x(4-x)}{(x-2)^2}$: positiva hasta $x=4$ y negativa después.
= Crece en $(-\infty,2)$ y en $(2,4)$; decrece en $(4,+\infty)$.
! Juntar $(-\infty,2)$ y $(2,4)$ en un solo intervalo: en $x=2$ hay una asíntota.
%f 0 | exp(x-1) ; -9 ; 1 & -x^2/(x-2) ; 1 ; 30 | | -3 12 -26 16
# 24.3.4
Se considera la siguiente función real de variable real:
$$f(x)=\frac{x^5-1}{x^4-16}$$
a) Determine las asíntotas de la función.
b) Obtenga la ecuación de la recta tangente a la función en el punto de abscisa $x=0$.
~ Asíntotas y tangente horizontal | limites derivadas
> El numerador tiene un grado más que el denominador: no hay horizontal, pero sí oblicua.
## a)
- $x^4=16$ en $x=\pm2$. Allí el numerador vale 31 y $-33$: no se anula.
- $f(x)-x=\frac{x^5-1-x^5+16x}{x^4-16}=\frac{16x-1}{x^4-16}->0$.
= Verticales $x=2$ y $x=-2$; oblicua $y=x$.
## b)
- $f(0)=\frac1{16}$.
- $f'(x)=\frac{5x^4(x^4-16)-4x^3(x^5-1)}{(x^4-16)^2}$, y todos los sumandos de arriba llevan $x$: $f'(0)=0$.
= $y=\frac1{16}$
! Resolver $x^4=16$ y quedarse solo con $x=2$.
%f 0 | (x^5-1)/(x^4-16) | | -6 6 -8 8
# 24.3.5
Se desea vender limonada y naranjada caseras en una verbena popular. Además de agua, de la que disponemos sin limitaciones, cada litro de limonada necesita 4 limones y 80 gramos de azúcar. Cada litro de naranjada necesita 6 naranjas, 1 limón y 50 gramos de azúcar. Se dispone de 80 limones, 72 naranjas y 1720 gramos de azúcar para la elaboración. Cada litro de limonada se venderá a 2 euros y cada litro de naranjada a 2,5 euros. Determine los litros que se deben elaborar de cada una de las dos bebidas para maximizar los ingresos de la venta.
~ Limonada y naranjada | pl
> Tres ingredientes con tope, tres rectas. Ojo: la naranjada también gasta limones.
- $x$ litros de limonada, $y$ de naranjada. Ingresos: $I=2x+2.5y$.
- Limones: $4x+y<=80$. Naranjas: $6y<=72$, es decir, $y<=12$. Azúcar: $80x+50y<=1720$, es decir, $8x+5y<=172$. Con $x,y>=0$.
- Vértices: $(0,0)$, $(20,0)$, $(19,4)$, $(14,12)$ y $(0,12)$.
- Ingresos: 0, 40, 48, 58 y 30 euros.
= 14 litros de limonada y 12 de naranjada: 58 euros.
! Olvidar el limón que lleva cada litro de naranjada.
%op 14,12 2*x+2.5*y
# 24.3.6
Alba, Benito y Charo son socios de una empresa de reformas. Por un trabajo realizado recibieron 6200 euros que se repartieron en función del tiempo dedicado. La cantidad percibida por Alba excede en 200 euros al total recibido conjuntamente por los otros dos socios. Por otra parte, se sabe que para que Alba y Benito percibieran lo mismo Alba debería entregar a Benito 600 euros. Plantee un sistema de ecuaciones y determine la cantidad percibida por cada socio.
~ Reparto entre tres socios | planteamiento sistemas
> Si Alba da 600 a Benito, ella tiene 600 menos y él, 600 más: la diferencia entre los dos era de 1200.
- $x$, $y$, $z$: euros de Alba, Benito y Charo.
- $x+y+z=6200$; $x=y+z+200$; $x-600=y+600$.
- De las dos primeras, $y+z=6200-x$ y $x=6400-x$: $x=3200$.
- $y=3200-1200=2000$ y $z=1000$.
= Alba, 3200 €; Benito, 2000 €; Charo, 1000 €.
! Escribir $x-600=y$: Benito también recibe los 600.
# 24.3.7
Se considera el siguiente sistema de ecuaciones lineales dependiente del parámetro real $a$:
$$\begin{cases}x+y+az=2\\x+y+z=a\\-2x+2ay+8z=-13\end{cases}$$
a) Discuta el sistema en función de los valores del parámetro $a$.
b) Resuelva el sistema de ecuaciones para $a=0$.
~ Discusión de un sistema con parámetro | discusion sistemas
> Las dos primeras ecuaciones se parecen mucho: en los casos especiales, compararlas da la respuesta.
## a)
- $\D{1 1 a;1 1 1;-2 2a 8}=2a^2-2$, que se anula en $a=\pm1$.
- $a=1$: las dos primeras dicen $x+y+z=2$ y $x+y+z=1$. Imposible.
- $a=-1$: de las dos primeras, $z=-\frac32$ y $x+y=\frac12$. La tercera: $-2(x+y)+8z=-1-12=-13$, que se cumple sola.
= Determinado si $a\neq\pm1$; incompatible si $a=1$; indeterminado si $a=-1$.
## b)
- $x+y=2$, $x+y+z=0$ y $-2x+8z=-13$.
- Restando las dos primeras, $z=-2$. En la tercera, $-2x=3$.
= $x=-\frac32$, $y=\frac72$, $z=-2$
! Suponer que $a=-1$ es incompatible porque lo es $a=1$.
# 24.3.8
Sean $A$ y $B$ dos sucesos tales que $P(A)=0.7$ y $P(B)=0.15$. Además, se sabe que $P(\overline B|A)=0.8$ donde $\overline B$ es el suceso complementario de $B$. Calcule:
a) $P(A\cup B)$.
b) $P(\overline A\cup\overline B)$.
~ Unión y sucesos contrarios | sucesos condicionada
> De $P(\overline B|A)$ se pasa a $P(B|A)$ restando de 1, porque la condición es la misma. Y de ahí, a la intersección.
## a)
- $P(B|A)=1-0.8=0.2$, así que $P(A\cap B)=0.7*0.2=0.14$.
- $P(A\cup B)=0.7+0.15-0.14$.
= $0.71$
## b)
- $\overline A\cup\overline B$ es lo contrario de $A\cap B$.
= $1-0.14=0.86$
! Confundir $\overline A\cup\overline B$ con lo contrario de la unión.
# 24.3.9
El tiempo que las películas permanecen en cartelera se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ y desviación típica $\sigma=2$ semanas.
a) Determine el tamaño mínimo que debe tener una muestra aleatoria simple de películas para que el error máximo cometido en la estimación de $\mu$ sea menor de una semana con un nivel de confianza del 95 %.
b) Suponga que $\mu=5$ semanas. Calcule la probabilidad de que al tomar una muestra aleatoria simple de tamaño $n=16$ películas el tiempo medio que han permanecido en cartelera, $\overline X$, sea mayor de 6 semanas.
~ Películas en cartelera | tamano media-muestral
> Una pregunta es sobre el tamaño de la muestra y la otra sobre su media. En las dos aparece $\frac\sigma{\sqrt n}$.
## a)
- $1.96*\frac2{\sqrt n}<1$: $n>3.92^2\approx15.37$.
= 16 películas.
## b)
- $\overline X\sim N\left(5;\,\frac2{\sqrt{16}}\right)=N(5;\,0.5)$.
- $P(\overline X>6)=P(Z>2)=1-0.9772$.
= $0.0228$
! Redondear 15,37 a 15: no llegaría al 95 %.
# 24.3.10
En la base de datos de Spotify el 80 % de las canciones incluidas son de artistas procedentes de EEUU. El 30 % de las canciones de artistas procedentes de EEUU incluidas pueden clasificarse como electrónica, el 20 % como música urbana y el 50 % restante como pertenecientes a otros estilos musicales. Si el artista no procede de EEUU esas probabilidades son de 10 %, 50 % y 40 % respectivamente. Eligiendo al azar una canción de la base de Spotify, calcule la probabilidad de que:
a) La canción pueda clasificarse como música urbana.
b) Sabiendo que la canción puede clasificarse como música urbana, sea de un artista no procedente de EEUU.
~ Canciones por origen y estilo | bayes condicionada
> El árbol se abre por el origen del artista. De los estilos, solo interesa la música urbana.
## a)
- De EEUU: $0.8*0.2=0.16$. De fuera: $0.2*0.5=0.1$.
= $0.26$
## b)
- $\frac{0.1}{0.26}$.
= $\approx0.385$
! Contestar 0,5: esa es la parte de urbana entre los de fuera, no al revés.
# 24.4.1
Se consideran las matrices $M$, $P$ y $N$ dadas por:
$$M=\M{a b;c 1}\quad P=\M{-1;-3}\quad N=\M{-1;2}$$
a) Determine los valores de los parámetros $a,b,c\in\mathbb{R}$ para los que se verifica:
$$M*N=2N\ \text{ y }\ (N^t*M)^t+M*P=N$$
b) Para $a=0$, $b=-1$ y $c=-2$, compruebe que $M^2=M+2I$, donde $I$ denota la matriz identidad de tamaño $2\times2$, y utilice dicha igualdad para calcular $M^{-1}$ y $M^3$.
# 24.4.2
a) Encuentre el valor del parámetro real $a$ tal que
$$\int_0^1(\sqrt x-a)\,dx=\frac23$$
b) Sea $f(x)=\begin{cases}x^2-b&\text{si }x<0\\3x+2&\text{si }x>=0\end{cases}$ Determine para qué valores del parámetro $b\in\mathbb{R}$ se tiene que $f(x)$ es una función continua en su dominio. Estudie la derivabilidad de la función para esos valores del parámetro $b$.
# 24.4.3
Sea $f(x)$ una función real de variable real cuya derivada viene dada por la siguiente expresión:
$$f'(x)=\frac{-1}{x^2}+a$$
a) Obtenga el valor del parámetro real $a$ para que la función $f(x)$ pase por los puntos $(1,3)$ y $(2,7/2)$. Escriba la expresión de la función $f(x)$.
b) Para $a=1$, determine los intervalos de crecimiento y decrecimiento de la función $f(x)$, clasificando sus extremos relativos, si procede.
# 24.4.4
Se considera la siguiente función real de variable real:
$$f(x)=\frac{x^2+4}{x^2-4}$$
a) Determine las asíntotas de la función.
b) Obtenga la ecuación de la recta tangente a la función en el punto de abscisa $x=1$.
# 24.4.5
De entre todos los números reales no negativos y menores o iguales que 10 se buscan dos números tales que el doble del primero menos el segundo no pase de 10 y que el triple del primero más el doble del segundo sea al menos 12. Además, se desea que su suma sea lo menor posible. ¿Cuáles son estos números? ¿Cuál es la suma mínima obtenida?
# 24.4.6
En una tienda de música se tienen 70 instrumentos distribuidos en tres tipos: guitarras, pianos y violines. Se sabe que la cantidad de pianos más la cantidad de violines es igual a la cantidad de guitarras. Si tuviéramos el mismo número de violines, pero el doble de pianos y cuatro veces el de guitarras, el total de instrumentos en la tienda sería de 180. Plantee un sistema de ecuaciones y determine el número de instrumentos de cada tipo en la tienda.
# 24.4.7
Se considera el sistema de ecuaciones lineales dependiente del parámetro $a\in\mathbb{R}$:
$$\begin{cases}2x+y+3z=2\\3x+y+z=0\\8x+ay+5z=2\end{cases}$$
a) Discuta el sistema en función de los valores del parámetro $a$.
b) Resuelva el sistema de ecuaciones para $a=3$.
# 24.4.8
La observación meteorológica para los días de otoño en Madrid establece que el día está nublado en un 50 % de las ocasiones y que la temperatura baja de los 10 grados un 7 % de los días. Además, el 35 % de los días son nublados o la temperatura baja de los 10 grados. Escogiendo un día de otoño al azar, calcule la probabilidad de que:
a) Esté nublado y la temperatura baje de los 10 grados.
b) No esté nublado, sabiendo que la temperatura no baja de los 10 grados.
# 24.4.9
El porcentaje de aprobados en asignaturas de primer año en la universidad española se puede aproximar por una variable aleatoria normal de media $\mu$ y desviación típica $\sigma=8$ puntos porcentuales.
a) Se toma una muestra aleatoria simple de 20 asignaturas de primer año y se obtiene que el porcentaje medio de aprobados en la muestra es de 65 puntos porcentuales. Determine un intervalo de confianza al 99 % para $\mu$.
b) Suponga que $\mu=67$ puntos porcentuales. Calcule la probabilidad de que al tomar una muestra aleatoria simple de 10 asignaturas la media muestral, $\overline X$, esté comprendida entre 65 y 69 puntos porcentuales.
# 24.4.10
Según los datos del INE, el 45,68 % de las familias españolas tienen una renta mensual de 1500 a 3000 euros y el 23,98 % de las familias tienen una renta mensual superior a 3000 euros. Entre las familias con menos de 1500 euros mensuales solo el 10 % viaja por vacaciones, si el ingreso es de 1500 a 3000 euros mensuales viajan el 40 % y si el ingreso es mayor de 3000 euros mensuales viajan el 85 %.
Eligiendo al azar una familia española, calcule la probabilidad de que:
a) Viaje por vacaciones.
b) Sabiendo que viaja por vacaciones, su ingreso mensual sea mayor de 1500 euros.
# 24.1.1
Se consideran las matrices $A$ y $B$ dadas por
$$A=\M{a 2 1;2 a 1;1 4 c}\quad B=\M{1;1;c}$$
a) Determine los valores de los parámetros $a,c\in\mathbb{R}$ para los que se verifica
$$A*B=6B$$
b) Para $a=1$ y $c=-1$, calcule $B^t*A*B$, donde $B^t$ denota la matriz transpuesta de $B$.
# 24.1.2
Se considera la función real de variable real definida por la siguiente expresión:
$$f(x)=x^3+x^2-x-a,\quad a\in\mathbb{R}$$
a) Obtenga el valor del parámetro real $a$ para que la función $f(x)$ tenga una primitiva que pase por los puntos $(0,1)$ y $(-1,1/4)$. Señale la expresión de esta primitiva.
b) Para $a=1$, determine los intervalos de crecimiento y decrecimiento de la función clasificando, si procede, los extremos relativos de la función.
# 24.1.3
Se considera la función real de variable real definida por la siguiente expresión:
$$f(x)=\begin{cases}\dfrac{x^2-1}{x-1}&\text{si }x<1\\x^2+2x+1&\text{si }x>=1\end{cases}$$
a) Estudie la continuidad de la función $f(x)$ e indique el tipo de discontinuidad si procede.
b) Calcule el área de la región acotada del plano delimitada por la gráfica de la función anterior, el eje de abscisas y las rectas $x=1$ y $x=2$.
# 24.1.4
Se considera la siguiente función real de variable real:
$$f(x)=\frac{x^3+4x}{x^2-4}$$
a) Determine las asíntotas de la función.
b) Obtenga la ecuación de la recta tangente a la función en el punto de abscisa $x=-1$.
# 24.1.5
Se desea vender batido de chocolate y batido de fresa en una fiesta escolar para recaudar fondos para el viaje de fin de curso. Con la leche de la que se dispone se pueden elaborar 35 litros de batido, y hay cacao en polvo para 30 litros de batido de chocolate como máximo. Se necesitan 15 minutos de preparación por litro de batido de chocolate y 20 minutos por litro de batido de fresa para que tengan la textura correcta. Los batidos tienen que estar listos en 10 horas. Solo hay una batidora y el beneficio que se obtendrá por litro de batido de chocolate es de 10 euros, y por litro de batido de fresa de 11 euros. ¿Cuántos litros de cada tipo de batido se deben producir para maximizar los beneficios? ¿Cuál es el beneficio máximo?
# 24.1.6
Una caja de Lego contiene un total de 50 piezas de tres tipos diferentes ($A$, $B$, $C$). La cantidad de piezas del tipo $A$ más la del tipo $B$ es igual a cuatro veces la cantidad del tipo $C$. Si a las piezas del tipo $A$ le sumamos el doble de las piezas del tipo $B$ y cuatro veces las del tipo $C$, el total de piezas de la caja sería de 100. Plantee un sistema de ecuaciones para saber la cantidad de piezas de cada tipo que contendrá la caja.
# 24.1.7
Se considera el siguiente sistema de ecuaciones lineales dependiente del parámetro real $a$:
$$\begin{cases}a^2x-ay=a\\a^3x-y=1\end{cases}$$
a) Discuta el sistema en función de los valores del parámetro $a$.
b) Resuelva el sistema de ecuaciones para $a=2$.
# 24.1.8
Un estudio europeo sobre hábitos de uso de internet indica que el 62 % de los hombres españoles mayores de 16 años participa en redes sociales y que el 81 % lee noticias en internet. Además, el 95 % de los hombres de este estudio participa en redes sociales o lee noticias en internet. Eligiendo un hombre español mayor de 16 años al azar, calcule la probabilidad de que:
a) Participe en redes sociales y lea noticias en internet.
b) No participe en redes sociales, sabiendo que no lee noticias en internet.
# 24.1.9
Se sabe que la proporción de hogares españoles con dos o más ordenadores es $p=0.75$. Se toma una muestra aleatoria simple de tamaño $n=140$ hogares. Determine:
a) El número esperado de hogares que no tendrán dos o más ordenadores en la muestra elegida.
b) La probabilidad de que, en la muestra de 140 hogares, el número de ellos con dos o más ordenadores sea entre 98 y 112 hogares.
# 24.1.10
Durante el adiestramiento de un perro para encontrar trufas, se le deja libre una vez al día en una zona de monte apropiada para encontrar este preciado hongo. En cada operación de búsqueda del animal se ha observado que este se dirige siempre hacia una de tres zonas de monte diferentes, denominadas $A$, $B$ y $C$. En dos de cada diez operaciones de búsqueda se dirige hacia $A$, en cinco de cada diez hacia $B$ y el resto hacia $C$. El perro detecta trufas en $A$ un 35 % de las veces, un 15 % en $B$ y un 40 % en $C$. Eligiendo al azar un perro en adiestramiento, calcule la probabilidad de que:
a) Detecte una trufa en una operación de búsqueda.
b) Sabiendo que ha encontrado una trufa, esta haya sido encontrada en la zona $B$.
# 24.2.1
Se considera la matriz $A$ dada por:
$$A=\M{1-a -2 -1;1 a 1;2 -2 a}$$
a) Determine los valores del parámetro $a\in\mathbb{R}$ para los que exista la inversa de $A$.
b) Para $a=-2$ calcule $A^{-1}$.
# 24.2.2
Sea $f(x)$ una función real de variable real cuya derivada viene dada por la siguiente expresión:
$$f'(x)=x^2+x-2$$
a) Obtenga la expresión de la función $f(x)$ sabiendo que pasa por el punto $(0,2)$.
b) Determine los intervalos de crecimiento y decrecimiento de la función $f(x)$, clasificando sus extremos relativos, si procede.
# 24.2.3
Se considera la función real de variable real definida por la siguiente expresión:
$$f(x)=\begin{cases}x^2-x+e^2&\text{si }x<1\\ae^{2x}&\text{si }x>=1\end{cases}$$
a) Halle el valor del parámetro $a\in\mathbb{R}$ para que $f(x)$ sea continua en todo su dominio.
b) Para $a=1$, calcule el área de la región acotada del plano delimitada por la gráfica de la función anterior, el eje de abscisas y las rectas $x=1$ y $x=2$.
# 24.2.4
Se considera la siguiente función real de variable real:
$$f(x)=\frac{x-2}{x^2-9}$$
a) Determine las asíntotas de la función.
b) Obtenga la ecuación de la recta tangente a la función en el punto de abscisa $x=0$.
# 24.2.5
Se dispone de 60 gramos de ácido acetilsalicílico para elaborar tabletas en dos formatos, de 4 gramos y de 3 gramos respectivamente. Se necesitan al menos tres tabletas de 4 gramos, al menos ocho tabletas de 3 gramos y al menos el doble de tabletas de 3 gramos que de 4 gramos. Cada tableta de 4 gramos proporciona un beneficio de 1,5 euros y cada tableta de 3 gramos proporciona un beneficio de 1 euro. ¿Cuántas tabletas deberían fabricarse de cada tipo para maximizar el beneficio? ¿Cuál es el beneficio máximo?
# 24.2.6
Un equipo de baloncesto regional ha vendido tres tipos de entradas para su último partido. Las entradas generales se han vendido a 10 euros, las entradas para estudiantes a 8 euros y las entradas infantiles a 5 euros. El equipo ha conseguido vender 600 entradas y ganar 4900 euros. Además, se sabe que ha vendido el doble de entradas generales que de entradas infantiles. Plantee el sistema de ecuaciones y resuelva para calcular el número de entradas vendidas de cada tipo.
# 24.2.7
Se considera el sistema de ecuaciones lineales dependiente del parámetro $a\in\mathbb{R}$:
$$\begin{cases}2x+y+z=a\\x+ay+z=a+1\\x+y+az=2\end{cases}$$
a) Discuta el sistema en función de los valores del parámetro $a$.
b) Resuelva el sistema de ecuaciones para $a=1$.
# 24.2.8
En un festival de música con 200 asistentes se observa que a 90 personas les gusta el pop, a 70 el techno y a 30 les gustan ambos géneros. Eligiendo al azar a un asistente del festival, calcule la probabilidad de que:
a) Le guste al menos uno de los dos géneros musicales.
b) Le guste el techno pero no el pop.
# 24.2.9
La cantidad de agua absorbida por un tipo particular de planta acuática se puede modelar con una variable aleatoria con distribución normal de media $\mu$ y desviación típica $\sigma=8$ ml.
a) Se selecciona aleatoriamente una muestra de 25 plantas acuáticas y se determina que la cantidad media de agua absorbida es de 120 ml. Calcule un intervalo de confianza del 95 % para la media de la cantidad de agua absorbida por este tipo de planta acuática.
b) Determine el tamaño mínimo de la muestra necesario para que el error máximo, en la estimación de la media de la cantidad de agua absorbida, sea menor que 1 ml, con un nivel de confianza del 90 %.
# 24.2.10
En tres tanques, $A$, $B$ y $C$, de una piscifactoría se crían, respectivamente, el 35 %, el 20 % y el 45 % de los alevines de salmón noruego. Se sabe que el 15 % de los alevines criados en el tanque $A$, el 30 % de los alevines criados en el tanque $B$ y el 25 % de los alevines criados en el tanque $C$ miden más de 35 mm. Eligiendo al azar un alevín de salmón noruego, calcule la probabilidad de que:
a) Mida más de 35 mm.
b) Sabiendo que no mide más de 35 mm, proceda del tanque $C$.
`);
