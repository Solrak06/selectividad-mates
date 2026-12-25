PAU('cs', String.raw`
# 23.9.1
Se consideran las matrices $A$ y $B$ dadas por
$$A=\M{5 2;2 1}\quad B=\M{1 0 1;0 1 1}$$
a) Determine la matriz $X$ tal que $A*X=B$.
b) Calcule $B*B^t*A^{-1}$, donde $B^t$ denota la matriz transpuesta de $B$ y $A^{-1}$ la matriz inversa de $A$.
~ Ecuación matricial con la inversa | ecmatriciales inversa
> La inversa de $A$ se usa en los dos apartados: a la izquierda en el primero y a la derecha en el segundo.
## a)
- $|A|=5-4=1$ y $A^{-1}=\M{1 -2;-2 5}$.
- $X=A^{-1}B$, con la inversa a la izquierda, como está $A$.
= $X=\M{1 -2 -1;-2 5 3}$
## b)
- $BB^t=\M{2 1;1 2}$.
- $\M{2 1;1 2}\M{1 -2;-2 5}$.
= $\M{0 1;-3 8}$
! Poner $X=BA^{-1}$: además de estar mal, los tamaños no encajan.
# 23.9.2
Una familia acaba de comprar una parcela y desea construir en ella una piscina rectangular. Tiene que decidir el largo y el ancho de la piscina sabiendo que el largo no puede ser más de 2 veces el ancho, y que 3 veces el ancho no puede sobrepasar a 2 veces el largo. Además, el perímetro debe tener 30 metros como máximo y quieren que la piscina tenga al menos 4 metros de ancho. ¿Qué dimensiones deben elegir si quieren una piscina lo más larga posible?
~ La piscina más larga | pl
> Lo que se maximiza es solo el largo: la función objetivo es $x$. Las cuatro condiciones dibujan un cuadrilátero.
- $x$ largo, $y$ ancho, en metros. Objetivo: $z=x$.
- $x<=2y$; $3y<=2x$; $2x+2y<=30$, es decir, $x+y<=15$; $y>=4$.
- Vértices: $(6,4)$, $(8,4)$, $(10,5)$ y $(9,6)$.
- El mayor largo es 10.
= 10 m de largo y 5 m de ancho.
! Buscar la piscina de mayor superficie: aquí solo importa el largo.
%op 10,5 x
# 23.9.3
Dada la siguiente función real de variable real
$$f(x)=\begin{cases}ax^2e^{x-3}&\text{si }x<=3\\\dfrac{x^2-x-6}{x^2-3x}&\text{si }x>3\end{cases}$$
a) Obtenga el valor del parámetro real $a$ para que la función sea continua en $x=3$.
b) Para $a=1$, determine los máximos y mínimos relativos de $f(x)$ en el intervalo $(-\infty,1)$.
~ Continuidad con parámetro y extremos | continuidad limites monotonia
> Por la derecha sale $\frac00$: los dos polinomios se anulan en 3, así que comparten el factor $x-3$.
## a)
- Por la derecha: $\frac{(x-3)(x+2)}{x(x-3)}=\frac{x+2}x->\frac53$.
- Por la izquierda y en el punto: $9a*e^0=9a$.
= $a=\frac5{27}$
## b)
- En $(-\infty,1)$ vale $x^2e^{x-3}$, con derivada $(x^2+2x)e^{x-3}=x(x+2)e^{x-3}$.
- Se anula en $x=-2$ y $x=0$. Signo: positivo, negativo y positivo.
= Máximo en $\left(-2,\,\frac4{e^5}\right)$ y mínimo en $(0,0)$.
! Dar por infinito un límite que es $\frac00$.
%f 0 | 5/27*x^2*exp(x-3) ; -9 ; 3 & (x^2-x-6)/(x^2-3*x) ; 3.0001 ; 20 | | -5 8 -.4 2.2
%f 1 | x^2*exp(x-3) ; -20 ; 1 | | -7 1.4 -.04 .16
# 23.9.4
Sean dos sucesos $A$ y $B$ tales que $P(A)=0.57$, $P(B)=0.46$ y $P(A\cap B)=0.28$. Calcule las siguientes probabilidades:
a) $P(A\cup B)$.
b) $P(B|\overline A)$ siendo $\overline A$ el suceso complementario de $A$.
~ Unión y condicionada al contrario | sucesos condicionada
> Un diagrama con dos círculos: 0,29 solo en $A$, 0,28 en medio y 0,18 solo en $B$.
## a)
- $0.57+0.46-0.28$.
= $0.75$
## b)
- $P(B\cap\overline A)=0.46-0.28=0.18$ y $P(\overline A)=0.43$.
- $\frac{0.18}{0.43}$.
= $\approx0.4186$
! Calcular $P(B|\overline A)$ como $1-P(B|A)$.
# 23.9.5
La longitud en metros de un coche se puede aproximar por una variable aleatoria normal de media $\mu$ y desviación típica $\sigma=0.2$ metros.
a) Determine el tamaño mínimo que debe tener una muestra aleatoria simple para que el error máximo cometido en la estimación de $\mu$ sea menor de 4 centímetros con un nivel de confianza del 95 %.
b) Suponga que $\mu=4$ metros. Calcule la probabilidad de que al tomar una muestra aleatoria simple de tamaño $n=36$ coches, la longitud media, $\overline X$, sea mayor de 4,04 metros.
~ Longitud de los coches | tamano media-muestral
> Hay metros y centímetros mezclados: 4 centímetros son 0,04 metros.
## a)
- $1.96*\frac{0.2}{\sqrt n}<0.04$: $\sqrt n>9.8$, $n>96.04$.
= 97 coches.
## b)
- $\overline X\sim N\left(4;\,\frac{0.2}{\sqrt{36}}\right)$, con desviación $\frac1{30}$.
- $P(\overline X>4.04)=P(Z>0.04*30)=P(Z>1.2)=1-0.8849$.
= $0.1151$
! Redondear 96,04 a 96.
# 23.10.1
Se considera el sistema de ecuaciones lineales dependiente del parámetro $a\in\mathbb{R}$:
$$\begin{cases}2ax+y+2z=2\\x-az=0\\3x-y-z=2a\end{cases}$$
a) Discuta el sistema para los diferentes valores de $a$.
b) Resuelva el sistema de ecuaciones para $a=1$.
~ Discusión de un sistema con parámetro | discusion sistemas
> Al sumar la primera y la tercera se va la $y$. Comparar esa suma con la segunda resuelve los casos especiales.
## a)
- $\D{2a 1 2;1 0 -a;3 -1 -1}=-(2a+1)(a+1)$.
- $a=-1$: la suma de la primera y la tercera es $x+z=0$, igual que la segunda. Sobra una.
- $a=-\frac12$: la suma es $2x+z=1$ y la segunda, multiplicada por 2, $2x+z=0$. Imposible.
= Determinado si $a\neq-1,-\frac12$; indeterminado si $a=-1$; incompatible si $a=-\frac12$.
## b)
- $x=z$. Quedan $4x+y=2$ y $2x-y=2$; al sumarlas, $6x=4$.
= $x=\frac23$, $y=-\frac23$, $z=\frac23$
! Pasar por alto que el término independiente $2a$ cambia con $a$.
# 23.10.2
Se considera la siguiente función real de variable real dependiente de un parámetro real $a$:
$$f(x)=-x^3+4ax^2-17x+5a$$
a) Calcule el valor de $a$ para que la pendiente de la recta tangente a la gráfica de la función $f(x)$ en el punto de abscisa $x=1$ sea la misma que la pendiente de la recta $g(x)=\sqrt3-4x$.
b) Para $a=0$, obtenga el área de la región acotada del plano delimitada por la gráfica de la función $f(x)$, el eje de abscisas y las rectas $x=0$ y $x=2$.
~ Pendiente de la tangente y área bajo el eje | derivadas areas
> La pendiente de $g$ es el número que multiplica a $x$, $-4$; $\sqrt3$ solo sube la recta.
## a)
- $f'(x)=-3x^2+8ax-17$ y $f'(1)=8a-20$.
- $8a-20=-4$.
= $a=2$
## b)
- $f(x)=-x^3-17x=-x(x^2+17)$, negativa en $(0,2)$.
- $\int_0^2(-x^3-17x)\,dx=\left[-\frac{x^4}4-\frac{17x^2}2\right]_0^2=-4-34=-38$.
= Área $=38$ u²
! Dejar el área en negativo.
%f 0 | -x^3+8*x^2-17*x+10 | | -.4 5.8 -5 11
%f 1 | -x^3-17*x | | -.8 2.6 -60 14
# 23.10.3
Se considera la siguiente función real de variable real:
$$f(x)=\frac{x^2+4x+3}x$$
a) Determine los intervalos de crecimiento y decrecimiento de la función.
b) Determine las asíntotas de la función.
~ Monotonía y asíntotas | monotonia limites
> Al repartir la fracción queda $x+4+\frac3x$: la derivada es inmediata y la asíntota oblicua se lee sola.
## a)
- $f'(x)=1-\frac3{x^2}=0$ en $x=\pm\sqrt3$. En $x=0$ no existe.
- Es positiva cuando $x^2>3$.
= Crece en $(-\infty,-\sqrt3)$ y $(\sqrt3,+\infty)$; decrece en $(-\sqrt3,0)$ y $(0,\sqrt3)$.
## b)
- En $x=0$ el numerador vale 3: el límite es infinito.
- $f(x)-(x+4)=\frac3x->0$.
= Vertical $x=0$ y oblicua $y=x+4$; no hay horizontal.
! Escribir $(-\sqrt3,\sqrt3)$ de una vez: en medio está el 0, que no es del dominio.
%f 0 | (x^2+4*x+3)/x | | -9 8 -9 14
# 23.10.4
Un restaurante de comida rápida sirve el 40 % de los menús para consumir en el local, el 35 % es transportado por motoristas a domicilio (delivery) y el resto de menús son recogidos por los clientes en el local (take-away). El restaurante tiene un menú vegetariano que es consumido por el 8 % de los clientes en el local, el 5 % de los pedidos a domicilio y el 12 % de los recogidos en el local por los propios clientes. Eligiendo un menú al azar, calcule la probabilidad de que:
a) Sea vegetariano.
b) Haya sido llevado a domicilio por un motorista, sabiendo que es vegetariano.
~ Menús: probabilidad total y Bayes | bayes condicionada
> Tres ramas: local, domicilio y recogida. «El resto» es el 25 %.
## a)
- $0.4*0.08+0.35*0.05+0.25*0.12=0.032+0.0175+0.03$.
= $0.0795$
## b)
- $\frac{0.0175}{0.0795}$.
= $\approx0.2201$
! Sumar 8, 5 y 12 sin tener en cuenta cuántos menús hay de cada clase.
# 23.10.5
La vida media de una persona medida en semanas se puede aproximar por una variable aleatoria normal de media $\mu$ y desviación típica $\sigma=300$ semanas.
a) Se toma una muestra aleatoria simple de 20 personas ya fallecidas, obteniéndose una media muestral de 4020 semanas. Determine un intervalo de confianza al 99 % para $\mu$.
b) ¿Qué tamaño de muestra sería necesario para que la longitud del intervalo anterior no sobrepase las 100 semanas?
~ Intervalo y longitud de un intervalo | intervalos tamano
> La longitud del intervalo es el doble del error: que no pase de 100 es que el error no pase de 50.
## a)
- 99 %: $z=2.575$. Error: $2.575*\frac{300}{\sqrt{20}}\approx172.74$.
= $(3847.26;\,4192.74)$ semanas
## b)
- $2.575*\frac{300}{\sqrt n}<=50$: $\sqrt n>=15.45$, $n>=238.7$.
= 239 personas.
! Igualar el error a 100 en vez de a 50.
# 23.5.1
Se considera la matriz $A$ dada por
$$A=\M{-1 1;-1 2}$$
a) Calcule $A^2-A$.
b) Estudie si la matriz $A$ es invertible y, en caso afirmativo, calcule su inversa.
~ Una igualdad que da la inversa | inversa matrices
> El resultado de a) es la identidad. Al sacar factor común $A$, la inversa aparece sin más cuentas.
## a)
- $A^2=\M{0 1;-1 3}$.
- $A^2-A=\M{0+1 1-1;-1+1 3-2}$.
= $A^2-A=\M{1 0;0 1}=I$
## b)
- $|A|=-2+1=-1\neq0$: tiene inversa.
- $A(A-I)=I$, así que $A^{-1}=A-I$.
= $A^{-1}=\M{-2 1;-1 1}$
! Restar $1$ a todos los elementos al hacer $A-I$: solo cambia la diagonal.
# 23.5.2
En una cooperativa se produce aceite de girasol y de oliva. Hay que producir al día como mínimo 10 litros de aceite de girasol y 24 litros de aceite de oliva. Además, los litros de aceite de oliva producidos deben ser al menos el doble de los litros de aceite de girasol y no hay capacidad para producir en total más de 75 litros al día. Sabiendo que un litro de aceite de girasol da un beneficio de 1 euro y que un litro de aceite de oliva da un beneficio de 3 euros, ¿cuántos litros de aceite de cada tipo habrá que producir para maximizar el beneficio? ¿Cuál será ese beneficio?
~ Aceite de girasol y de oliva | pl
> El de oliva deja el triple, así que se espera un máximo con el mínimo de girasol. Los vértices lo confirman.
- $x$ litros de girasol, $y$ de oliva. Beneficio: $B=x+3y$.
- $x>=10$, $y>=24$, $y>=2x$, $x+y<=75$.
- Vértices: $(10,24)$, $(12,24)$, $(25,50)$ y $(10,65)$.
- Beneficio: 82, 84, 175 y 205 euros.
= 10 litros de girasol y 65 de oliva: 205 euros.
! Escribir «el doble» al revés: $x>=2y$.
%op 10,65 x+3*y
# 23.5.3
Considere la función real de variable real
$$f(x)=ax^2+4x+5$$
a) Obtenga el valor del parámetro real $a$ para que la función $f(x)$ tenga un extremo relativo en el punto de abscisa $x=1$.
b) Para $a=1$ obtenga la ecuación de la recta tangente a la función $f(x)$ en el punto de abscisa $x=0$.
~ Extremo de una parábola y tangente | derivadas monotonia
> Extremo en $x=1$ es derivada cero en $x=1$.
## a)
- $f'(x)=2ax+4$ y $f'(1)=2a+4=0$.
- $f''(x)=2a=-4<0$: es un máximo.
= $a=-2$
## b)
- $f(x)=x^2+4x+5$: $f(0)=5$ y $f'(0)=4$.
= $y=4x+5$
! Igualar a cero $f(1)$ en vez de $f'(1)$.
%f 0 | -2*x^2+4*x+5 | | -1.6 3.6 -3 8.5
%f 1 | x^2+4*x+5 | 4*x+5 | -4.5 2 -3 12
# 23.5.4
El informe ALADINO es un estudio de la Agencia Española de Seguridad Alimentaria y Nutrición (AESAN) que se realiza a escolares de 6 a 9 años residentes en España. En el informe de 2019, el 50,2 % de los escolares encuestados tenían entre 6 y 7 años, los restantes tenían entre 8 y 9 años. Según los estándares de la Organización Mundial de la Salud (OMS), se observó que el 23 % de los escolares estudiados presentaban sobrepeso y que en el grupo de escolares con 6-7 años de edad el 78 % no tenía sobrepeso. Eligiendo un escolar al azar, calcule la probabilidad de que:
a) Tenga sobrepeso y pertenezca al grupo de escolares con 6-7 años de edad.
b) No tenga sobrepeso y pertenezca al grupo de escolares con 8-9 años de edad.
~ Una tabla de edades y sobrepeso | condicionada sucesos
> Se conoce el total con sobrepeso, el 23 %. Con una tabla de doble entrada, lo que falta sale restando.
## a)
- De 6-7 años, con sobrepeso el $100-78=22$ %.
- $0.502*0.22$.
= $\approx0.1104$
## b)
- Sin sobrepeso en total: $0.77$. De ellos, de 6-7 años: $0.502*0.78\approx0.3916$.
- $0.77-0.3916$.
= $\approx0.3784$
! Multiplicar $0.498*0.77$: el sobrepeso no es independiente de la edad.
# 23.5.5
Para estimar el porcentaje de países firmantes de la Agenda 2030 que cumplen en 2022 al menos la mitad de los objetivos de desarrollo sostenible se tomó una muestra de países al azar.
a) Sabiendo que la proporción poblacional es $P=0.20$, determine el tamaño mínimo necesario de la muestra de países para garantizar que, con una confianza del 95 %, el margen de error en la estimación no supere el 5 %.
b) Si la muestra aleatoria fue de 34 países, de los cuales 10 cumplían al menos la mitad de los objetivos de desarrollo sostenible, determine un intervalo de confianza al 95 % para la proporción de países firmantes que cumplen en 2022 al menos la mitad de los objetivos de desarrollo sostenible.
~ Proporción: tamaño de muestra e intervalo | proporcion tamano
> En a) se usa la proporción de la población, que se conoce; en b), la de la muestra.
## a)
- $n>=\left(\frac{1.96}{0.05}\right)^2*0.2*0.8\approx245.86$.
= 246 países.
## b)
- $\hat p=\frac{10}{34}\approx0.2941$.
- Error: $1.96\sqrt{\frac{0.2941*0.7059}{34}}\approx0.1532$.
= $(0.1410;\,0.4473)$
! Usar $0.20$ también en b).
# 23.6.1
Se considera el sistema de ecuaciones lineales dependiente del parámetro $a\in\mathbb{R}$:
$$\begin{cases}x+y-z=2\\2x+ay=1\\x-2y+z=-1\end{cases}$$
a) Discuta el sistema para los diferentes valores de $a$.
b) Resuelva el sistema de ecuaciones para $a=-1$.
~ Discusión de un sistema con parámetro | discusion sistemas
> La primera más la tercera da $2x-y=1$, que es la segunda cuando $a=-1$.
## a)
- $\D{1 1 -1;2 a 0;1 -2 1}=2a+2$, que se anula en $a=-1$.
- Con $a=-1$, la segunda ecuación es la suma de las otras dos, también en los números: $2-1=1$.
= Determinado si $a\neq-1$; indeterminado si $a=-1$.
## b)
- $y=2x-1$ y, de la primera, $z=x+y-2=3x-3$.
= $(x,y,z)=(t,\,2t-1,\,3t-3)$, con $t\in\mathbb{R}$.
! Llamar incompatible al sistema por tener determinante cero.
# 23.6.2
Considere la función real de variable real
$$f(x)=\begin{cases}e^{x^2}&\text{si }x<=0\\2x+a&\text{si }x>0\end{cases}$$
a) Obtenga el valor del parámetro real $a$ para que la función $f(x)$ sea continua en su dominio.
b) Para $a=1$, obtenga el área de la región acotada del plano delimitada por la gráfica de la función $f(x)$, el eje de abscisas y las rectas $x=1$ y $x=3$.
~ Continuidad con parámetro y área | continuidad areas
> El intervalo de b) está entero en la segunda rama: la de $e^{x^2}$ no hace falta integrarla.
## a)
- En $x=0$: por la izquierda, $e^0=1$; por la derecha, $a$.
= $a=1$
## b)
- $\int_1^3(2x+1)\,dx=\left[x^2+x\right]_1^3=12-2$.
= Área $=10$ u²
! Empezar la integral en 0 en vez de en 1.
%f 0 | exp(x^2) ; -3 ; 0 & 2*x+1 ; 0 ; 9 | | -1.7 4 -1 9
# 23.6.3
Considere la función real de variable real
$$f(x)=\frac{x+2}{x-3}$$
a) Halle el dominio de la función y determine sus asíntotas.
b) Determine los intervalos de crecimiento y decrecimiento de la función.
~ Una hipérbola: asíntotas y monotonía | limites monotonia
> Los dos polinomios tienen grado 1: la asíntota horizontal es el cociente de los números que van con la $x$.
## a)
- El denominador se anula en $x=3$, donde el numerador vale 5.
- $\lim_{x->\pm\infty}\frac{x+2}{x-3}=1$.
= Dominio $\mathbb{R}\setminus\{3\}$; vertical $x=3$ y horizontal $y=1$.
## b)
- $f'(x)=\frac{(x-3)-(x+2)}{(x-3)^2}=\frac{-5}{(x-3)^2}<0$.
= Decrece en $(-\infty,3)$ y en $(3,+\infty)$.
! Buscar una oblicua cuando ya hay horizontal en los dos sentidos.
%f 0 | (x+2)/(x-3) | | -8 13 -8 10
# 23.6.4
En un festival de música actúan varios grupos del panorama nacional e internacional reconocidos en la industria musical actual. Los artistas se agrupan por estilo musical en las siguientes categorías: el 25 % son bandas de música *indie*, el 35 % de *k-pop* y el resto de música *trap*. Además, se sabe que son nacionales el 75 % de los grupos *indie*, el 15 % de las agrupaciones de *k-pop* y el 60 % de los artistas *trap*. Eligiendo un grupo musical al azar, calcule la probabilidad de que:
a) Sea nacional.
b) Toque música *indie*, sabiendo que es nacional.
~ Festival: probabilidad total y Bayes | bayes condicionada
> Tres estilos, tres ramas. El *trap* es «el resto»: 40 %.
## a)
- $0.25*0.75+0.35*0.15+0.4*0.6=0.1875+0.0525+0.24$.
= $0.48$
## b)
- $\frac{0.1875}{0.48}$.
= $\approx0.3906$
! Contestar 0,75: esa es la probabilidad de ser nacional si es *indie*.
# 23.6.5
El porcentaje de agua en el cuerpo humano se puede aproximar por una variable aleatoria normal de media $\mu$ y desviación típica $\sigma=8$ puntos.
a) Se toma una muestra aleatoria simple de 20 personas, obteniéndose una media muestral de 65 puntos. Determine un intervalo de confianza al 99 % para $\mu$.
b) Suponga que $\mu=67$ puntos. Calcule la probabilidad de que al tomar una muestra aleatoria simple de 10 personas, la media muestral, $\overline X$, esté comprendida entre 65 y 69 puntos.
~ Intervalo y media muestral | intervalos media-muestral
> Cada apartado tiene su tamaño de muestra: 20 en el primero y 10 en el segundo.
## a)
- $z=2.575$. Error: $2.575*\frac8{\sqrt{20}}\approx4.61$.
= $(60.39;\,69.61)$
## b)
- $\overline X\sim N\left(67;\,\frac8{\sqrt{10}}\right)$, con desviación $2.53$.
- $P(65<=\overline X<=69)=P(-0.79<=Z<=0.79)=2*0.7852-1$.
= $\approx0.5704$
! Usar $n=20$ en los dos apartados.
# 23.7.1
Se considera la matriz $A$ dada por
$$A=\M{0 0 6;1/2 0 0;0 1/3 0}$$
a) Determine $A^3$ y $A^{2023}$.
b) Estudie si la matriz $A$ es invertible y, en caso afirmativo, calcule su inversa.
# 23.7.2
Considere la función real de variable real
$$f(x)=x^3+2x^2$$
a) Calcule la ecuación de la recta tangente a la gráfica de $f(x)$ en el punto de abscisa $x=1$.
b) Determine los extremos relativos de la función $f(x)$ indicando si son máximos o mínimos.
# 23.7.3
Considere la función real de variable real.
$$f(x)=\begin{cases}ax^2+3&\text{si }x<2\\e^x&\text{si }x>=2\end{cases}$$
a) Obtenga el valor del parámetro real $a$ para que la función $f(x)$ sea continua en su dominio.
b) Calcule el área de la región acotada del plano delimitada por la gráfica de $f(x)$, el eje de abscisas y las rectas $x=2$ y $x=3$.
# 23.7.4
Un estudio europeo sobre hábitos alimenticios y actividad física indica que el 27,4 % de mujeres españolas mayores de 16 años practica semanalmente alguna actividad física durante al menos 150 minutos, y que el 65,1 % consume de 1 a 4 porciones de fruta o verdura al día. Además, el 76,3 % de estas mujeres dedica semanalmente al menos 150 minutos a practicar alguna actividad física o consume de 1 a 4 porciones de fruta o verdura al día. Calcule la probabilidad de que eligiendo una mujer española mayor de 16 años al azar:
a) Dedique semanalmente al menos 150 minutos a practicar alguna actividad física y consuma de 1 a 4 porciones de fruta o verdura al día.
b) No dedique semanalmente al menos 150 minutos a practicar alguna actividad física, sabiendo que no consume de 1 a 4 porciones de fruta o verdura al día.
# 23.7.5
Para estimar la proporción de empresas que tuvieron pérdidas durante el primer año de la pandemia se tomó una muestra de empresas al azar.
a) Sabiendo que la proporción poblacional es $P=0.55$, determine el tamaño mínimo necesario de la muestra de empresas para garantizar que, con una confianza del 99,01 %, el margen de error en la estimación no supere el 10 %.
b) Si la muestra aleatoria fue de 100 empresas, de las cuales 70 tuvieron pérdidas, determine un intervalo de confianza al 95 % para la proporción de empresas que tuvieron pérdidas durante el primer año de pandemia.
# 23.8.1
Se considera el siguiente sistema de ecuaciones lineales dependiente del parámetro real $a$:
$$\begin{cases}ax+y+2z=1\\x+ay+2z=a\\x+2y+az=1\end{cases}$$
a) Discuta el sistema en función de los valores del parámetro $a$.
b) Resuelva el sistema de ecuaciones para $a=0$.
# 23.8.2
Una entrenadora personal debe diseñar una rutina para un cliente con una duración entre 45 y 60 minutos repartidos entre ejercicios de fuerza y cardiovasculares. El tiempo dedicado a los ejercicios de fuerza no puede superar al de los cardiovasculares, aunque el tiempo dedicado a los ejercicios de fuerza debe ser de al menos 20 minutos. La entrenadora considera que para su cliente el beneficio de un minuto cardiovascular es doble que un minuto de fuerza. ¿Qué duración de cada tipo de ejercicios resulta más beneficiosa para su cliente en la rutina programada? ¿Y la menos beneficiosa?
# 23.8.3
Considere la función real de variable real
$$f(x)=x+\frac2x$$
a) Halle el dominio de la función y determine sus asíntotas.
b) Determine los intervalos de crecimiento y decrecimiento de la función.
# 23.8.4
La Agencia Estatal de Investigación Española convoca regularmente el Programa Ramón y Cajal para la contratación de investigadores de trayectoria destacada en dos modalidades: general y jóvenes doctores. En la convocatoria 2021 se presentaron 2159 solicitudes en la modalidad general y 1316 en la modalidad de jóvenes doctores. El porcentaje de investigadores seleccionados en la modalidad general fue el 16,1 %, mientras que en la modalidad de jóvenes doctores fue del 21,1 %. Eligiendo un investigador al azar, entre los solicitantes, calcule la probabilidad de que:
a) Sea seleccionado para recibir una de las ayudas Ramón y Cajal.
b) La solicitud sea de la modalidad general, sabiendo que el investigador ha sido seleccionado.
# 23.1.3
Se pide:
a) Represente la gráfica de la función $f(x)=x^3-3x+1$ prestando especial atención a la determinación de sus intervalos de crecimiento y decrecimiento. Determine los valores de $x$ en los que $f$ alcanza máximos o mínimos relativos.
b) Represente la gráfica de $g(x)=f(x-3)+2$, donde $f$ es la función del apartado anterior.
# 23.8.5
La distancia diaria en kilómetros recorrida por un autobús urbano se puede aproximar por una variable aleatoria con distribución normal de media desconocida $\mu$ y desviación típica igual a 2 kilómetros.
a) Se toma una muestra aleatoria de tamaño 20 y se obtiene que su media muestral es de 50 kilómetros diarios. Determine un intervalo de confianza del 99 % para la distancia media recorrida diariamente por los autobuses urbanos.
b) Determine el tamaño mínimo de la muestra para que el error máximo cometido en la estimación de la media sea menor que 1 kilómetro, con un nivel de confianza del 90 %.
# 23.1.1
Considere la matriz $A=\M{1 -1 a;a 1 -a;1 1 1}$
a) Determine los valores de $a$ para los cuales la matriz $A$ es invertible.
b) Calcular $A^{-1}$ para $a=1$.
# 23.1.2
Una empresa de transportes ha comprado dos furgonetas, una grande y otra mediana. La normativa vigente solo permite circular un máximo de 400000 km a la grande, 250000 km a la mediana y un total de 600000 km entre ambas. Por las rutas que establece la empresa, por cada kilómetro que recorre la furgoneta grande, la mediana circula como máximo 2 km; y por cada kilómetro que recorre la furgoneta mediana, la grande hace un máximo de 4 km. Por cada kilómetro de circulación de la furgoneta grande se obtiene un beneficio de 10 céntimos y por cada kilómetro de circulación de la mediana un beneficio de 5 céntimos.
Determine el máximo beneficio posible y el número de kilómetros que debe recorrer cada una de las furgonetas para obtenerlo.
# 23.1.4
Considere el lanzamiento de un dado equilibrado. Sea $A$ el suceso el resultado es 1 o 2, $B$ el suceso el resultado es 2 o 3 y $C$ el resultado es par.
a) Verifique que $P(A|C)=P(B|C)=P(A\cap B|C)$.
b) Calcule $P(A\cup B|C)$.
# 23.1.5
Para una población en la que se observa una variable aleatoria $X$ con distribución normal, de media desconocida y desviación típica igual a 1,5, se tomó una muestra aleatoria simple para estimar la media poblacional y se obtuvo un intervalo de confianza cuyos extremos son 11,0703 y 12,9297.
a) Determine el valor de la media muestral.
b) Si el tamaño de la muestra fue 10, ¿cuál es el nivel de confianza del intervalo obtenido?
# 23.2.1
Se considera el sistema de ecuaciones lineales dependiente del parámetro $a\in\mathbb{R}$:
$$\begin{cases}x+ay=a\\ax+y+az=0\\z=1\end{cases}$$
a) Discuta la compatibilidad del sistema para los diferentes valores de $a$.
b) Resuelva el sistema para $a=2$.
# 23.2.2
Se pide:
a) Determine el área de la región acotada del plano limitada inferiormente por el eje de las $x$ y superiormente por la parábola $y=9x-x^2$.
b) Determine el área de la región acotada del plano limitada inferiormente por la parábola $y=9x-x^2$ y superiormente por las rectas tangentes a esa parábola en los puntos de corte con el eje de las $x$.
# 23.2.3
Una pastelería hace diariamente una cantidad fija de dulces cuya masa requiere de un tiempo de reposo, el cual tiene que ser de una a dos horas. La pastelería usa un ingrediente secreto. La cantidad necesaria de ingrediente secreto, medida en gramos, varía en función del tiempo de reposo de la masa según la siguiente función:
$$Q(t)=\frac12t^4-3t^2+5,\quad1<=t<=2$$
siendo $t$ el tiempo de reposo medido en horas.
a) La producción diaria de dulces tiene un coste fijo de 150 euros más el coste por el uso del ingrediente secreto, el cual cuesta 100 euros/gramo. Obtenga la función que representa el coste de producción diaria de estos dulces y encuentre el tiempo de reposo de la masa que minimiza dicho coste. Indique el valor del coste mínimo.
b) Obtenga el tiempo de reposo que maximiza el coste de producción e indique la cantidad de ingrediente secreto que se necesitaría en este caso.
# 23.2.4
Se tienen 7 sobres cerrados. Uno de ellos contiene un premio y el resto son sobres vacíos. Se lanza un dado y luego se descartan tantos sobres vacíos como el dado indique. Posteriormente, se escoge al azar uno de los sobres que restan.
a) ¿Cuál es la probabilidad de escoger el sobre premiado?
b) Si salió el premio, ¿cuál es la probabilidad de que el resultado del dado haya sido el 1?
# 23.2.5
Para estimar la proporción de estudiantes de una determinada facultad que utilizan la cafetería se toma una muestra de estudiantes al azar.
a) Sabiendo que la proporción poblacional es $P=0.55$, determine el tamaño mínimo necesario de la muestra de estudiantes para garantizar que, con una confianza del 98,02 %, el margen de error en la estimación no supera el 10 %.
b) Si la muestra aleatoria fue de 100 estudiantes, de los cuales 70 utilizaban la cafetería, determine un intervalo de confianza al 95 % para la proporción de estudiantes que utilizan la cafetería.
# 23.3.1
Se considera la matriz $A$ dada por
$$A=\M{1 -1 1;2 1 0;1 0 1}$$
a) Estudie si la matriz $A$ es invertible y, en caso afirmativo, calcule su inversa.
b) Determine la matriz $X$ tal que
$$A*X=\M{1;1;1}$$
# 23.3.2
Se considera la función real de variable real definida por la siguiente expresión:
$$f(x)=6x^2+ae^x-2,\quad a\in\mathbb{R}$$
a) Obtenga el valor del parámetro real $a$ sabiendo que $\displaystyle\int_0^1f(x)\,dx=e-1$.
b) Para $a=1$, obtenga la ecuación de la recta tangente a la gráfica de $f(x)$ en el punto de abscisa $x=0$.
# 23.3.3
Se considera la función real de variable real definida por la siguiente expresión:
$$f(x)=\begin{cases}\dfrac{-x^4}{x^2+1}&\text{si }x<=0\\\dfrac{x^2+1}{x+1}&\text{si }x>0\end{cases}$$
a) Indique el dominio de la función $f(x)$ y analice su continuidad, señalando el tipo de discontinuidad si la presenta.
b) Determine las asíntotas de la función anterior.
# 23.3.4
Sean dos sucesos $A$ y $B$ tales que $P(A)=0.55$ y $P(B)=0.1$. Además se sabe que $P(\overline B|A)=0.89$, donde $\overline B$ es el suceso complementario de $B$. Calcule las siguientes probabilidades:
a) $P(A\cap B)$.
b) $P(\overline A\cap\overline B)$, siendo $\overline A$ el suceso complementario de $A$.
# 23.3.5
La capacidad en mililitros de un bote de champú se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ y desviación típica igual a 10 ml.
a) Se toma una muestra aleatoria de tamaño 20 y se obtiene que su media muestral es de 200 ml. Determine un intervalo de confianza del 95 % para la capacidad media de los botes de champú.
b) Determine el tamaño mínimo de la muestra para que el error máximo cometido en la estimación de la media sea menor que 0,5 mililitros, con un nivel de confianza del 90 %.
# 23.4.1
Una pastelería tiene 220 buñuelos de chocolate, nata y crema. Hay el doble de buñuelos de nata que de crema. Además, el doble de la cantidad de los buñuelos de crema más el triple de los buñuelos de chocolate es igual al doble de la cantidad de los buñuelos de nata. Calcule la cantidad de buñuelos que hay de cada tipo.
# 23.4.2
Se desea producir pintura verde en dos tonalidades, VERDE1 y VERDE2, mezclando pintura azul y amarilla en distintas proporciones. Un litro de pintura VERDE1 necesita 0,3 litros de azul y 0,7 litros de amarillo, mientras que un litro de pintura VERDE2 necesita 0,5 litros de azul y 0,5 litros de amarillo. Actualmente se dispone de 20 l de azul y 28 de amarillo. El beneficio por litro de la pintura VERDE1 es de 1 euro, y por litro de pintura VERDE2 es de 1,2 euros. No se pueden producir más de 30 litros de pintura VERDE1. ¿Cuántos litros de pintura VERDE1 y VERDE2 debe producir para maximizar sus beneficios? ¿Cuál será el beneficio obtenido?
# 23.4.3
Se consideran las siguientes funciones reales de variable real:
$$f(x)=-x^3+2x^2+4x,\quad g(x)=4x$$
a) Determine los intervalos de crecimiento y decrecimiento de la función $f(x)$.
b) Calcule el área de la región acotada limitada por las gráficas de las funciones $f(x)$ y $g(x)$ en el primer cuadrante del plano cartesiano.
# 23.4.4
El Ministerio de Educación y Formación Profesional convoca regularmente unas ayudas al estudio. En el curso 2019-2020 las ayudas destinadas a las Enseñanzas Obligatorias representaron el 56,5 % del total, el 24 % correspondieron a Enseñanzas Universitarias, mientras que el 19,5 % restante fueron para Enseñanzas Postobligatorias No Universitarias. Las ayudas concedidas son financiadas o bien por el ministerio o bien por la Comunidad Autónoma a la que pertenece el estudiante. Concretamente, en el curso 2019-2020, las ayudas financiadas por el ministerio representaron el 13,8 % del total de ayudas de Enseñanzas Obligatorias, el 86,1 % de las Universitarias y el 80,3 % de las Postobligatorias No Universitarias. Eligiendo una ayuda al estudio al azar de las anteriormente descritas, calcule la probabilidad de que:
a) Sea financiada por el ministerio.
b) La ayuda sea de Enseñanza Obligatoria, sabiendo que ha sido financiada por el ministerio.
# 23.4.5
El 30 % de los individuos de una población tienen una titulación universitaria. Se escoge una muestra al azar de 120 individuos.
a) ¿Cuál es la distribución aproximada que sigue la proporción de individuos con titulación universitaria de la muestra?
b) Halle la probabilidad de que más del 35 % de los individuos de la muestra sean titulados universitarios.
`);
