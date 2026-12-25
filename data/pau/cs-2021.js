PAU('cs', String.raw`
# 21.7.1
Se consideran las matrices:
$$A=\M{a 1 1;-1 2 0;0 -a -1},\quad B=\M{-2;1;-1}$$
a) Calcule los valores del parámetro real $a$ para los cuales la matriz $A$ tiene inversa.
b) Para $a=2$, calcule, si existe, la matriz $X$ que satisface $AX=B$.
~ Inversa con parámetro y ecuación matricial | inversa determinantes ecmatriciales
> $AX=B$ es un sistema de tres ecuaciones: si solo se pide $X$, resolverlo es más corto que calcular la inversa.
## a)
- $|A|=a(-2)-1*(1)+1*(a)=-a-1$.
= Tiene inversa si $a\neq-1$.
## b)
- $a=2$ no es $-1$, así que $X$ existe y es única.
- $2x+y+z=-2$, $-x+2y=1$ y $-2y-z=-1$. De las dos últimas, $x=2y-1$ y $z=1-2y$.
- En la primera: $4y-2+y+1-2y=-2$, $3y=-1$ e $y=-\frac13$.
= $X=\M{-5/3;-1/3;5/3}$
! Hacer $X=BA^{-1}$: $A$ está a la izquierda, así que su inversa también, $X=A^{-1}B$.
# 21.7.2
Una empresa tecnológica se plantea la producción y lanzamiento de dos nuevos cables de fibra óptica, el modelo A2020 y el modelo B2020. El coste de producir un metro del modelo A2020 es igual a 2 euros, mientras que el coste de producir un metro del modelo B2020 es igual a 0,5 euros. Para realizar el lanzamiento comercial se necesitan al menos 6000 metros de cable, aunque del modelo B2020 no podrán fabricarse más de 5000 metros y debido al coste de producción no es posible fabricar más de 8000 metros entre los dos modelos. Además se desea fabricar una cantidad de metros del modelo B2020 mayor o igual a la de metros del modelo A2020.
a) Represente la región factible y calcule las coordenadas de sus vértices.
b) Determine el número de metros que deben producirse de cada uno de los modelos para minimizar el coste.
~ Dos cables de fibra: coste mínimo | pl
> El modelo A cuesta cuatro veces más: el mínimo estará donde haya menos A, siempre que se llegue a los 6000 metros.
## a)
- $x$: metros de A2020; $y$: metros de B2020. $x+y>=6000$, $x+y<=8000$, $y<=5000$, $y>=x$, $x>=0$.
- $x+y=6000$ corta a $y=5000$ en $(1000,5000)$ y a $y=x$ en $(3000,3000)$.
- $x+y=8000$ corta a $y=5000$ en $(3000,5000)$ y a $y=x$ en $(4000,4000)$.
= Vértices $(1000,5000)$, $(3000,3000)$, $(4000,4000)$ y $(3000,5000)$.
## b)
- $C(x,y)=2x+0.5y$: $C(1000,5000)=4500$, $C(3000,3000)=7500$, $C(4000,4000)=10000$ y $C(3000,5000)=8500$.
= 1000 m de A2020 y 5000 m de B2020, con un coste de 4500 €.
! Escribir $x>=y$: es el modelo B el que tiene que igualar o superar al A.
%op 1000,5000 -2*x-0.5*y
# 21.7.3
Dada la función real de variable real definida por:
$$f(x)=\begin{cases}x^2-x-1&\text{si }x<=3\\\dfrac{3a}x&\text{si }x>3\end{cases}$$
a) Determine el valor del parámetro real $a$ para que la función $f(x)$ sea continua en todo su dominio. ¿Para ese valor de $a$ es $f(x)$ derivable?
b) Para $a=1$, calcule la ecuación de la recta tangente a la gráfica de la función en el punto de abscisa $x=1$.
~ Continuidad con parámetro y recta tangente | continuidad derivabilidad derivadas
> Cada trozo es continuo donde manda. Todo se decide en $x=3$, comparando los dos lados.
## a)
- Por la izquierda, $f(3)=9-3-1=5$. Por la derecha, $\frac{3a}3=a$.
- Continua si $a=5$.
- Derivadas laterales: $2x-1->5$ y $-\frac{15}{x^2}->-\frac{15}9=-\frac53$. No coinciden.
= $a=5$; con ese valor es derivable en todos los puntos menos en $x=3$.
## b)
- $x=1$ está en el primer trozo: $f(1)=-1$ y $f'(1)=2-1=1$.
- $y+1=1*(x-1)$.
= $y=x-2$
! Usar el trozo $\frac{3a}x$ en $x=1$ porque aparece la $a$: ahí manda el primero.
%f 0 | x^2-x-1 ; -9 ; 3 & 15/x ; 3 ; 30 | | -2.5 9 -2 7
%f 1 | x^2-x-1 ; -9 ; 3 & 3/x ; 3.0001 ; 30 | x-2 | -2.5 6 -3.5 5.5
# 21.7.4
Sean $A$ y $B$ dos sucesos de un experimento aleatorio, tales que $P(A)=0.5$, $P(\overline B)=0.8$, $P(\overline A\cup\overline B)=0.9$.
a) Estudie si los sucesos $A$ y $B$ son independientes.
b) Calcule $P(\overline A|\overline B)$.
~ Sucesos y leyes de De Morgan | sucesos condicionada
> $\overline A\cup\overline B$ es lo contrario de $A\cap B$. Con eso aparece la intersección, que es lo que hace falta.
## a)
- $P(A\cap B)=1-P(\overline A\cup\overline B)=1-0.9=0.1$.
- $P(B)=1-0.8=0.2$ y $P(A)*P(B)=0.5*0.2=0.1$.
= Son independientes.
## b)
- Si $A$ y $B$ son independientes, sus contrarios también: $P(\overline A|\overline B)=P(\overline A)$.
= $0.5$
! Tomar $\overline A\cup\overline B$ como el contrario de $A\cup B$: el contrario de una unión es una intersección.
# 21.7.5
El peso de los huevos producidos en una granja avícola se puede aproximar por una variable aleatoria de distribución normal de media $\mu$ y desviación típica $\sigma=8$ gramos.
a) Se toma una muestra aleatoria simple de 20 huevos, obteniéndose una media muestral de 60 gramos. Determine un intervalo de confianza al 95 % para $\mu$.
b) Suponga que $\mu=59$ gramos. Calcule la probabilidad de que al tomar una muestra aleatoria simple de 10 huevos, la media muestral, $\overline X$, esté comprendida entre 57 y 61 gramos.
~ Peso de los huevos: intervalo y media muestral | intervalos media-muestral
> La media de una muestra varía menos que un huevo suelto: su desviación típica es $\frac\sigma{\sqrt n}$.
## a)
- Al 95 %, $z=1.96$. Error: $E=1.96*\frac8{\sqrt{20}}\approx3.51$.
= $(56.49;\,63.51)$ gramos
## b)
- $\overline X\sim N\left(59;\,\frac8{\sqrt{10}}\right)=N(59;\,2.53)$.
- $P(57<\overline X<61)=P(-0.79<Z<0.79)=2*0.7852-1$.
= $0.5704$
! Tipificar con $\sigma=8$ en b): ahí se trabaja con la media de 10 huevos.
# 21.8.1
Se considera el sistema de ecuaciones dependiente del parámetro real $a$:
$$\begin{cases}x+2ay+z=0\\-x-ay=1\\-y-z=-a\end{cases}$$
a) Discuta el sistema en función de los valores del parámetro real $a$.
b) Resuelva el sistema para $a=3$.
~ Discusión con parámetro | discusion sistemas
> Al sumar las tres ecuaciones se van $x$ y $z$: queda $(a-1)y=1-a$, que lo dice todo.
## a)
- $|A|=\D{1 2a 1;-1 -a 0;0 -1 -1}=1-a$.
- Si $a\neq1$, el rango es 3.
- Si $a=1$: la suma de las tres ecuaciones da $0=0$. Una sobra: rango 2 en $A$ y en la ampliada.
= Determinado si $a\neq1$; indeterminado si $a=1$.
## b)
- Sumando las tres: $2y=-2$, $y=-1$.
- $-x+3=1$ da $x=2$; $1-z=-3$ da $z=4$.
= $x=2$, $y=-1$, $z=4$
! Al simplificar $(a-1)y=1-a$, dividir entre $a-1$ sin apartar antes el caso $a=1$.
# 21.8.2
Se considera la función real de variable real
$$f(x)=\frac{x^3-2x^2}{(x-1)^2}$$
a) Calcule el dominio y las asíntotas de $f(x)$.
b) Determine sus intervalos de crecimiento y decrecimiento.
~ Asíntotas y monotonía de una racional | funciones limites monotonia
> El numerador tiene un grado más que el denominador: no hay horizontal, sino oblicua.
## a)
- El denominador se anula en $x=1$ y el numerador vale $-1$ ahí: el límite es $-\infty$ por los dos lados.
- $m=\lim\frac{f(x)}x=1$ y $n=\lim(f(x)-x)=\lim\frac{-x}{(x-1)^2}=0$.
= Dominio $\mathbb{R}-\{1\}$; asíntotas $x=1$ (vertical) e $y=x$ (oblicua).
## b)
- $f'(x)=\frac{(3x^2-4x)(x-1)-2(x^3-2x^2)}{(x-1)^3}=\frac{x(x^2-3x+4)}{(x-1)^3}$.
- $x^2-3x+4$ no tiene raíces y es siempre positivo: el signo lo dan $x$ y $(x-1)^3$.
= Crece en $(-\infty,0)$ y en $(1,+\infty)$; decrece en $(0,1)$.
! Olvidar $x=1$ al partir la recta: no está en el dominio, pero ahí cambia el signo de la derivada.
%f 0 | (x^3-2*x^2)/(x-1)^2 | x | -5 6 -7 6
# 21.8.3
Se sabe que la derivada de una función real $f(x)$ es:
$$f'(x)=3x^2+8x$$
a) Determine la expresión de $f(x)$ sabiendo que $f(1)=11$.
b) Determine los máximos y mínimos locales de $f(x)$, si los hubiera.
~ De la derivada a la función | integrales monotonia
> Integrar devuelve la función salvo una constante; el dato $f(1)=11$ la fija.
## a)
- $f(x)=\int(3x^2+8x)\,dx=x^3+4x^2+C$.
- $f(1)=5+C=11$, luego $C=6$.
= $f(x)=x^3+4x^2+6$
## b)
- $f'(x)=x(3x+8)=0$ en $x=0$ y $x=-\frac83$.
- $f''(x)=6x+8$: $f''(0)=8>0$ y $f''\left(-\frac83\right)=-8<0$.
- $f(0)=6$ y $f\left(-\frac83\right)=\frac{256}{27}+6=\frac{418}{27}$.
= Máximo local en $\left(-\frac83,\frac{418}{27}\right)$ y mínimo local en $(0,6)$.
! Olvidar la constante de integración: sin ella no se puede cumplir $f(1)=11$.
%f 1 | x^3+4*x^2+6 | | -5.6 2.4 -4 22
# 21.8.4
Un colegio tiene alumnos matriculados que residen en dos municipios distintos, $A$ y $B$, siendo el número de alumnos matriculados residentes en el municipio $A$ el doble de los del municipio $B$. Se sabe que la probabilidad de fracaso escolar si se habita en el municipio $A$ es de 0,02, mientras que esa probabilidad si se habita en el municipio $B$ es de 0,06. Calcule la probabilidad de que un alumno de dicho colegio elegido al azar:
a) No sufra fracaso escolar.
b) Sea del municipio $A$ si se sabe que ha sufrido fracaso escolar.
~ Dos municipios: probabilidad total y Bayes | bayes condicionada
> «El doble» da las probabilidades de partida: de cada tres alumnos, dos son de $A$ y uno de $B$.
## a)
- $P(A)=\frac23$ y $P(B)=\frac13$. $F$: sufre fracaso escolar.
- $P(F)=\frac23*0.02+\frac13*0.06=\frac{0.04+0.06}3=\frac1{30}$.
= $P(\overline F)=\frac{29}{30}\approx0.9667$
## b)
- $P(A|F)=\frac{\frac23*0.02}{\frac1{30}}=\frac{0.04/3}{0.1/3}$.
= $0.4$
! Usar $P(A)=0.5$ porque hay dos municipios: no tienen el mismo número de alumnos.
# 21.8.5
El tiempo necesario para cumplimentar un test psicotécnico se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ minutos y desviación típica $\sigma=3$ minutos.
a) Determine el tamaño mínimo que debe tener una muestra aleatoria simple para que el error máximo cometido en la estimación de $\mu$ sea menor de 1 minuto con un nivel de confianza del 95 %.
b) Suponga que $\mu=32$ minutos. Calcule la probabilidad de que al tomar una muestra aleatoria simple de tamaño $n=16$ pruebas, el tiempo medio empleado en su realización, $\overline X$, sea menor que 30,5 minutos.
~ Un test psicotécnico: tamaño y media muestral | tamano media-muestral
> El tamaño se despeja de la fórmula del error y se redondea siempre hacia arriba.
## a)
- $1.96*\frac3{\sqrt n}<1$, así que $\sqrt n>5.88$ y $n>34.57$.
= 35 pruebas
## b)
- $\overline X\sim N\left(32;\,\frac34\right)=N(32;\,0.75)$.
- $P(\overline X<30.5)=P(Z<-2)=1-0.9772$.
= $0.0228$
! Redondear 34,57 a 34: con 34 el error todavía pasa de 1 minuto.
# 21.3.1
Se considera la matriz $A$
$$A=\M{a 0 1;0 b 0;1 0 a}$$
a) Determine los valores de los parámetros reales $a$ y $b$ para los que $A=A^{-1}$.
b) Para $a=b=2$, calcule la matriz inversa de $A$.
~ Una matriz igual a su inversa | inversa matrices
> Decir $A=A^{-1}$ es decir $A^2=I$: se multiplica y se compara elemento a elemento.
## a)
- $A^2=\M{a^2+1 0 2a;0 b^2 0;2a 0 a^2+1}$.
- Para que sea $I$: $2a=0$, $a^2+1=1$ y $b^2=1$.
= $a=0$ y $b=1$, o $a=0$ y $b=-1$.
## b)
- $|A|=2*(4-1)=6$.
- Matriz de adjuntos: $\M{4 0 -2;0 3 0;-2 0 4}$, que es simétrica.
= $A^{-1}=\frac16\M{4 0 -2;0 3 0;-2 0 4}=\M{2/3 0 -1/3;0 1/2 0;-1/3 0 2/3}$
! Dar solo $b=1$: $b^2=1$ tiene dos soluciones.
# 21.3.2
Se considera la función real de variable real
$$f(x)=\frac{x^3+4}{x^2-1}$$
a) Determine el dominio de $f(x)$ y calcule sus asíntotas.
b) Calcule la ecuación de la recta tangente a la gráfica de $f(x)$ en el punto de abscisa $x=0$.
~ Dominio, asíntotas y recta tangente | funciones limites derivadas
> El grado de arriba supera en uno al de abajo: hay oblicua, y sale dividiendo los polinomios.
## a)
- $x^2-1=0$ en $x=\pm1$. El numerador vale 5 en $x=1$ y 3 en $x=-1$: los límites son infinitos.
- División: $\frac{x^3+4}{x^2-1}=x+\frac{x+4}{x^2-1}$, y la fracción tiende a 0.
= Dominio $\mathbb{R}-\{-1,1\}$; asíntotas verticales $x=-1$ y $x=1$, y oblicua $y=x$.
## b)
- $f'(x)=\frac{3x^2(x^2-1)-2x(x^3+4)}{(x^2-1)^2}$, con $f'(0)=0$. Además, $f(0)=-4$.
= $y=-4$
! Decir que no hay recta tangente porque la derivada vale 0: la hay, y es horizontal.
%f 0 | (x^3+4)/(x^2-1) | x | -6 6 -12 12
%f 1 | (x^3+4)/(x^2-1) | -4 | -6 6 -12 12
# 21.3.3
Se considera la función real de variable real definida por:
$$f(x)=\begin{cases}x^2-ax&\text{si }x<=1\\\ln x&\text{si }x>1\end{cases}$$
denotando por $\ln$ la función logaritmo neperiano.
a) Determine para qué valores de $a\in\mathbb{R}$ la función $f(x)$ es continua en $\mathbb{R}$.
b) Para $a=1$, halle el área de la región acotada delimitada por la función $f(x)$, el eje de abscisas y las rectas $x=-1$, $x=0$.
~ Continuidad con parámetro y área | continuidad areas
> El área se pide entre $-1$ y 0: solo interviene el primer trozo.
## a)
- Los dos trozos son continuos donde mandan. En $x=1$: $1-a$ por la izquierda y $\ln1=0$ por la derecha.
= $a=1$
## b)
- En $[-1,0]$, $f(x)=x^2-x=x(x-1)>=0$, porque los dos factores son negativos o nulos.
- $\int_{-1}^0(x^2-x)\,dx=\left[\frac{x^3}3-\frac{x^2}2\right]_{-1}^0=\frac13+\frac12$.
= Área $=\frac56\approx0.83$ u²
! Integrar $\ln x$ en algún tramo: el logaritmo no aparece hasta $x>1$.
%f 1 | x^2-x ; -9 ; 1 & ln(x) ; 1 ; 30 | | -1.8 3.4 -.8 2.6
%area 1 -1 0 5/6
# 21.3.4
El 60 % de los empleados de una multinacional teletrabaja desde que se declaró la situación de emergencia sanitaria por Covid-19. De estos, el 30 % padece trastornos del sueño, mientras que este porcentaje se eleva al 80 % para aquellos empleados que no teletrabajan. Seleccionado un empleado al azar, calcule la probabilidad de que:
a) No tenga trastornos del sueño y teletrabaje.
b) No teletrabaje, sabiendo que no tiene trastornos del sueño.
~ Teletrabajo y sueño | bayes condicionada
> El «y» de a) es una intersección; el «sabiendo que» de b), una condicionada que se apoya en ella.
## a)
- $T$: teletrabaja; $S$: tiene trastornos del sueño. $P(T)=0.6$ y $P(\overline S|T)=0.7$.
= $P(\overline S\cap T)=0.6*0.7=0.42$
## b)
- $P(\overline S)=0.42+0.4*0.2=0.42+0.08=0.5$.
- $P(\overline T|\overline S)=\frac{0.08}{0.5}$.
= $0.16$
! Responder $0.2$ en b): eso es $P(\overline S|\overline T)$, la condicionada al revés.
# 21.3.5
Se quiere evaluar el uso de las redes sociales por parte de los menores de 14 años.
a) Se toma una muestra de 500 menores de 14 años, de los cuales 320 tienen cuenta en alguna red social. Calcule el intervalo de confianza al 96 % para estimar la proporción de menores de 14 años que tienen cuenta en alguna red social.
b) Suponiendo que la proporción poblacional es $P=0.5$, determine el tamaño mínimo necesario de una muestra de menores de 14 años para garantizar que, con una confianza del 95 %, el margen de error en la estimación no supere el 5 %.
~ Menores y redes sociales: proporción | proporcion intervalos tamano
> El error de una proporción es $z\sqrt{\frac{pq}n}$: en a) se calcula y en b) se despeja $n$.
## a)
- $\hat p=\frac{320}{500}=0.64$ y $\hat q=0.36$. Al 96 %, $z=2.055$.
- $E=2.055*\sqrt{\frac{0.64*0.36}{500}}\approx0.0441$.
= $(0.5959;\,0.6841)$
## b)
- $1.96*\sqrt{\frac{0.5*0.5}n}<=0.05$, así que $n>=\frac{1.96^2*0.25}{0.05^2}=384.16$.
= 385 menores
! Usar 1,96 en los dos apartados: el nivel de confianza cambia de uno a otro.
# 21.4.1
Se considera el sistema de ecuaciones lineales dependiente del parámetro real $a$:
$$\begin{cases}x+y-z=-1\\x-y+a^2z=3\\2x-y+z=4\end{cases}$$
a) Discuta el sistema en función de los valores del parámetro $a$.
b) Resuelva el sistema para $a=1$.
~ Discusión con el parámetro al cuadrado | discusion sistemas
> La primera y la tercera ecuación no llevan $a$ y, sumadas, dan $x$ de golpe.
## a)
- $|A|=\D{1 1 -1;1 -1 a^2;2 -1 1}=3a^2-3$: se anula en $a=1$ y $a=-1$.
- En los dos casos $a^2=1$ y el sistema es el mismo. Sumando la primera ecuación y la tercera, $3x=3$: $x=1$.
- Con $x=1$, la primera da $y-z=-2$ y la segunda, $-y+z=2$: es la misma. Rango 2 en las dos matrices.
= Determinado si $a\neq1$ y $a\neq-1$; indeterminado si $a=1$ o $a=-1$.
## b)
- $x=1$ e $y=z-2$.
= $x=1$, $y=\lambda-2$, $z=\lambda$
! Sacar solo $a=1$ de $a^2=1$ y dejarse el $-1$.
# 21.4.2
Un almacén de frutos secos tiene un saco de 50 kg de almendras y otro de 25 kg de avellanas. Quiere mezclarlos para preparar bolsas mixtas para su venta. La cantidad de almendras de la mezcla ha de ser como mínimo 1,5 veces la cantidad de avellanas. Además, para que le sea rentable la preparación, deberá vender al menos 60 kg entre ambos tipos de frutos secos. Por otra parte, no puede vender más de 70 kg entre ambos. Represente la región factible. Calcule la cantidad de cada fruto seco que ha de contener la mezcla para obtener el máximo beneficio si un kg de almendras le deja un beneficio de 1 € y un kg de avellanas de 2 €, y obtenga el beneficio que se obtiene con la venta de esta mezcla.
~ Bolsas de frutos secos: beneficio máximo | pl
> La avellana deja el doble: el máximo estará con todas las avellanas que se pueda y el resto, almendras.
- $x$: kilos de almendras; $y$: kilos de avellanas. $x<=50$, $y<=25$, $x>=1.5y$, $60<=x+y<=70$, $x,y>=0$.
- $x+y=60$ corta a $x=50$ en $(50,10)$ y a $x=1.5y$ en $(36,24)$.
- $x=1.5y$ corta a $y=25$ en $(37.5;\,25)$. $x+y=70$ corta a $y=25$ en $(45,25)$ y a $x=50$ en $(50,20)$.
- $B(x,y)=x+2y$: $B(50,10)=70$, $B(36,24)=84$, $B(37.5;\,25)=87.5$, $B(45,25)=95$ y $B(50,20)=90$.
= 45 kg de almendras y 25 kg de avellanas, con un beneficio de 95 €.
! Escribir $y>=1.5x$: las almendras son las que tienen que ser más.
%op 45,25 x+2*y
# 21.4.3
Se considera la función real de variable real, definida por $f(x)=(x^2-3)e^x$.
a) Obtenga los intervalos de crecimiento y decrecimiento de $f(x)$ y determine sus extremos relativos indicando si corresponden a máximos o mínimos.
b) Calcule
$$\int_1^2e^{-x}f(x)\,dx$$
~ Polinomio por exponencial | monotonia definida
> La exponencial nunca se anula: el signo de $f'$ lo pone un polinomio de segundo grado. Y en b), $e^{-x}$ la hace desaparecer.
## a)
- $f'(x)=2xe^x+(x^2-3)e^x=(x^2+2x-3)e^x=(x-1)(x+3)e^x$.
- Signo de $f'$: positivo si $x<-3$, negativo entre $-3$ y 1, positivo si $x>1$.
- $f(-3)=6e^{-3}\approx0.30$ y $f(1)=-2e\approx-5.44$.
= Crece en $(-\infty,-3)$ y $(1,+\infty)$; decrece en $(-3,1)$. Máximo relativo en $(-3,6e^{-3})$ y mínimo relativo en $(1,-2e)$.
## b)
- $e^{-x}*(x^2-3)e^x=x^2-3$.
- $\left[\frac{x^3}3-3x\right]_1^2=\left(\frac83-6\right)-\left(\frac13-3\right)$.
= $-\frac23$
! Integrar por partes sin simplificar antes: las dos exponenciales se cancelan.
%f 0 | (x^2-3)*exp(x) | | -7 2.4 -7 4
# 21.4.4
Se consideran los sucesos $A$ y $B$ de un experimento aleatorio tales que:
$$P(A)=0.5\quad P(\overline B|A)=0.4\quad P(A\cup B)=0.9$$
a) Calcule $P(B|\overline A)$.
b) Determine si son dependientes o independientes los sucesos $A$ y $B$. Justifique la respuesta.
~ Unión y condicionadas | sucesos condicionada
> La unión se parte en dos trozos sin nada en común: $A$, y lo de $B$ que queda fuera de $A$.
## a)
- $P(B\cap\overline A)=P(A\cup B)-P(A)=0.9-0.5=0.4$.
- $P(B|\overline A)=\frac{0.4}{0.5}$.
= $0.8$
## b)
- $P(B|A)=1-P(\overline B|A)=0.6$, distinta de $P(B|\overline A)=0.8$.
- Que ocurra $A$ cambia la probabilidad de $B$.
= Son dependientes.
! Restar $1-0.4$ y llamarlo $P(B)$: es $P(B|A)$.
# 21.4.5
El consumo diario de pan de un estudiante de secundaria sigue una distribución normal de media $\mu$ y desviación típica 20 gramos.
a) Se toma una muestra aleatoria simple de tamaño 36. Calcule la probabilidad de que la media muestral $\overline X$ no supere los 125 gramos si $\mu=120$ gramos.
b) Sabiendo que para una muestra aleatoria simple de 81 estudiantes de secundaria se ha obtenido el intervalo de confianza $(117.3444;\,124.6556)$ para $\mu$, determine el nivel de confianza con el que se obtuvo dicho intervalo.
~ Consumo de pan: media muestral y nivel de confianza | media-muestral intervalos
> En b) se va hacia atrás: del intervalo sale el error, del error sale $z$ y de $z$, la confianza.
## a)
- $\overline X\sim N\left(120;\,\frac{20}6\right)=N(120;\,3.33)$.
- $P(\overline X<=125)=P(Z<=1.5)$.
= $0.9332$
## b)
- El error es la mitad de la anchura: $E=\frac{124.6556-117.3444}2=3.6556$.
- $z*\frac{20}9=3.6556$, así que $z=1.645$.
- $P(Z<=1.645)=0.95$: quedan 0,05 en cada cola.
= Un 90 %
! Responder 95 %: hay que descontar las dos colas, no una.
# 21.5.1
Se consideran las matrices:
$$A=\M{a 2 6;2 a 4;2 a 6},\quad B=\M{3;4;2}$$
a) Determine los valores del parámetro real $a$ para los que la matriz $A$ no es invertible.
b) Para $a=1$, calcule la matriz inversa $A^{-1}$ y obtenga la matriz $X$ tal que $AX=B$.
~ Inversa y ecuación matricial | inversa determinantes ecmatriciales
> Las filas segunda y tercera casi coinciden: al restarlas, el determinante sale solo.
## a)
- Tercera menos segunda: $(0,0,2)$. Entonces $|A|=2(a^2-4)$.
= No es invertible si $a=2$ o $a=-2$.
## b)
- $A=\M{1 2 6;2 1 4;2 1 6}$, con $|A|=-6$.
- Traspuesta de los adjuntos: $\M{2 -6 2;-4 -6 8;0 3 -3}$. Se divide entre $-6$.
- $X=A^{-1}B$: $-\frac16\M{6-24+4;-12-24+16;12-6}=-\frac16\M{-14;-20;6}$.
= $A^{-1}=\M{-1/3 1 -1/3;2/3 1 -4/3;0 -1/2 1/2}$ y $X=\M{7/3;10/3;-1}$
! Olvidar trasponer los adjuntos o dividir entre el determinante.
# 21.5.2
Se considera la función real de variable real
$$f(x)=\frac{x^3}{(1-x)^2}$$
a) Calcule las asíntotas de $f(x)$.
b) Determine los intervalos de crecimiento y de decrecimiento de $f(x)$.
~ Asíntota oblicua y monotonía | limites monotonia
> Al derivar un cociente con un cuadrado abajo, simplifica un factor antes de estudiar el signo.
## a)
- En $x=1$ el denominador se anula y el numerador vale 1: el límite es $+\infty$ por los dos lados.
- $m=\lim\frac{x^3}{x(1-x)^2}=1$ y $n=\lim\left(\frac{x^3}{(1-x)^2}-x\right)=\lim\frac{2x^2-x}{(1-x)^2}=2$.
= Vertical $x=1$ y oblicua $y=x+2$.
## b)
- $f'(x)=\frac{3x^2(1-x)+2x^3}{(1-x)^3}=\frac{x^2(3-x)}{(1-x)^3}$.
- Se anula en $x=0$, donde no cambia de signo, y en $x=3$. En $x=1$ cambia el signo del denominador.
= Crece en $(-\infty,1)$ y en $(3,+\infty)$; decrece en $(1,3)$.
! Olvidar el signo menos al derivar $(1-x)^2$, que es $-2(1-x)$.
%f 0 | x^3/(1-x)^2 | x+2 | -7 9 -7 14
# 21.5.3
Sea $f(x)=x^2+ax$ donde $a$ es un parámetro real.
a) Determine el valor de $a$ para que la función $f(x)$ tenga una primitiva $F(x)$ que verifique $F(0)=3$ y $F(2)=9$.
b) Para $a=-2$, calcule el área de la región acotada del plano delimitada por la gráfica de $f(x)$, el eje de abscisas y las rectas $x=0$, $x=3$.
~ Primitiva con condiciones y área | integrales areas
> En a) hay dos incógnitas, $a$ y la constante, y dos datos. En b), la función cambia de signo en $x=2$.
## a)
- $F(x)=\frac{x^3}3+\frac{ax^2}2+C$. $F(0)=C=3$.
- $F(2)=\frac83+2a+3=9$, luego $2a=\frac{10}3$.
= $a=\frac53$
## b)
- $f(x)=x^2-2x=x(x-2)$: negativa en $(0,2)$ y positiva en $(2,3)$.
- $\int_0^2(2x-x^2)\,dx=\frac43$ y $\int_2^3(x^2-2x)\,dx=\frac43$.
= Área $=\frac83\approx2.67$ u²
! Integrar de 0 a 3 de una vez: los dos trozos se compensan y sale 0.
%f 1 | x^2-2*x | | -1 3.8 -1.8 4
%area 1 0 2 -4/3
%area 1 2 3 4/3
# 21.5.4
Una urna contiene 9 bolas blancas y 3 negras. Se seleccionan al azar consecutivamente y sin reemplazamiento dos bolas. Calcule la probabilidad de que
a) La segunda bola seleccionada sea negra.
b) Ambas bolas seleccionadas sean negras, dado que la segunda bola seleccionada es negra.
~ Dos bolas sin devolver | bayes condicionada
> La segunda puede ser negra por dos caminos: después de una blanca o después de otra negra.
## a)
- $\frac9{12}*\frac3{11}+\frac3{12}*\frac2{11}=\frac{27+6}{132}$.
= $\frac14$
## b)
- $P(N_1\cap N_2)=\frac6{132}=\frac1{22}$.
- $\frac{1/22}{1/4}$.
= $\frac2{11}\approx0.1818$
! Mantener el 12 en la segunda extracción: ya solo quedan 11 bolas.
# 21.5.5
Una máquina de empaquetar mantequilla la corta en barras. El peso de una barra de mantequilla se puede aproximar por una distribución normal de media $\mu$ y desviación típica 4 gramos.
a) Se analiza el peso de 15 barras. La media muestral resulta ser 254 gramos. Determine un intervalo de confianza con un nivel del 95 % para la media poblacional.
b) Para una muestra de 25 barras, se sabe que la media poblacional del peso de una barra de mantequilla es 250 gramos. Calcule la probabilidad de que la media muestral no sea menor que 248 gramos.
~ Barras de mantequilla: intervalo y media muestral | intervalos media-muestral
> «No sea menor que 248» quiere decir 248 o más.
## a)
- $E=1.96*\frac4{\sqrt{15}}\approx2.02$.
= $(251.98;\,256.02)$ gramos
## b)
- $\overline X\sim N\left(250;\,\frac45\right)=N(250;\,0.8)$.
- $P(\overline X>=248)=P(Z>=-2.5)=P(Z<=2.5)$.
= $0.9938$
! Tipificar con $\sigma=4$: para la media de 25 barras es $0.8$.
# 21.6.1
Se pide:
a) Represente la región $S$ del plano delimitada por las inecuaciones
$$-2x+y<=1,\quad 0<=y<=2,\quad x+y<=3,\quad x>=0$$
y calcule las coordenadas de sus vértices.
b) Determine el máximo y el mínimo de la función $f(x,y)=x+y$ sobre la región $S$.
~ Región con cinco vértices y un lado óptimo | pl
> La función $x+y$ es paralela a uno de los lados, $x+y=3$: el máximo no está en un punto, sino en un lado entero.
## a)
- $-2x+y=1$ corta a $x=0$ en $(0,1)$ y a $y=2$ en $\left(\frac12,2\right)$.
- $x+y=3$ corta a $y=2$ en $(1,2)$ y a $y=0$ en $(3,0)$.
= Vértices $(0,0)$, $(3,0)$, $(1,2)$, $\left(\frac12,2\right)$ y $(0,1)$.
## b)
- $f(0,0)=0$, $f(3,0)=3$, $f(1,2)=3$, $f\left(\frac12,2\right)=\frac52$ y $f(0,1)=1$.
= Mínimo 0 en $(0,0)$; máximo 3 en todos los puntos del segmento que une $(3,0)$ y $(1,2)$.
! Dar un solo punto de máximo cuando dos vértices empatan.
# 21.6.2
Se desea rellenar una piñata para un cumpleaños con juguetes de 1, 2 y 5 euros. Por cada cinco juguetes de 5 euros debe haber un juguete de 2 euros, por cada dos juguetes de 2 euros debe haber tres de 1 euro. Si para rellenar la piñata se compran juguetes por valor de 228 euros, ¿cuántos juguetes de 1, 2 y 5 euros habría que comprar para introducir en la piñata?
~ Rellenar una piñata | planteamiento sistemas
> «Por cada cinco de 5 euros, uno de 2» quiere decir que los de 5 son cinco veces más.
- $x$, $y$, $z$: juguetes de 1, 2 y 5 euros. $x+2y+5z=228$.
- $z=5y$ y $\frac x3=\frac y2$, es decir, $x=1.5y$.
- $1.5y+2y+25y=28.5y=228$, luego $y=8$.
= 12 juguetes de 1 €, 8 de 2 € y 40 de 5 €.
! Escribir $y=5z$: se comprueba con un caso, cinco de 5 euros y uno de 2.
# 21.6.3
Se considera la función real de variable real definida por
$$f(x)=ax^2+\frac bx+2x$$
donde $a$ y $b$ son parámetros reales.
a) Calcule $a$, $b$ para que la recta tangente a la gráfica de $f(x)$ en el punto $(1,2)$ sea paralela a la recta $y=-4x$.
b) Determine todos los valores de $a$ y $b$ para que $f(x)$ tenga un punto de inflexión en el punto $(1,2)$.
~ Dos parámetros: tangente e inflexión | derivadas curvatura
> Que pase por $(1,2)$ da la misma ecuación en los dos apartados; lo que cambia es la segunda condición.
## a)
- $f(1)=a+b+2=2$, así que $b=-a$.
- $f'(x)=2ax-\frac b{x^2}+2$ y $f'(1)=2a-b+2=-4$. Con $b=-a$: $3a=-6$.
= $a=-2$ y $b=2$
## b)
- $f''(x)=2a+\frac{2b}{x^3}$ y $f''(1)=2a+2b=0$: otra vez $b=-a$.
- Entonces $f''(x)=2a\left(1-\frac1{x^3}\right)$, que cambia de signo en $x=1$ si $a\neq0$. Si $a=0$, $f(x)=2x$ es una recta y no hay inflexión.
= $b=-a$ con cualquier $a\neq0$.
! Dar por bueno $a=0$: la segunda derivada se anula, pero no cambia de signo.
%f 0 | -2*x^2+2/x+2*x | 6-4*x | -3 3 -8 9
# 21.6.4
Sean $A$ y $B$ dos sucesos con $P(A)=\frac25$, $P(B)=\frac12$, $P(A|\overline B)=\frac45$.
a) Calcule $P(A\cap\overline B)$.
b) ¿Son $A$ y $B$ incompatibles? Justifique la respuesta.
Nota: $\overline S$ denota al suceso complementario del suceso $S$.
~ ¿Son incompatibles? | sucesos condicionada
> Incompatibles quiere decir que no pueden ocurrir a la vez: $P(A\cap B)=0$.
## a)
- $P(\overline B)=\frac12$ y $P(A\cap\overline B)=P(A|\overline B)*P(\overline B)=\frac45*\frac12$.
= $\frac25$
## b)
- $P(A\cap B)=P(A)-P(A\cap\overline B)=\frac25-\frac25=0$.
= Son incompatibles.
! Confundir incompatibles con independientes: aquí $P(A)*P(B)=\frac15$, así que no son independientes.
# 21.6.5
Para que una determinada marca de chocolate estudie entre sus clientes la demanda de sus cajas de bombones, se desea estimar la proporción de cajas grandes en relación al número de cajas de bombones vendidas, $P$.
a) Sabiendo que la proporción poblacional de la demanda es $P=0.2$, determine el tamaño mínimo necesario de una muestra de ventas de cajas de bombones para garantizar que, con una confianza del 99 %, el margen de error en la estimación no supera el 8 %.
b) Tomada al azar una muestra de 200 cajas de bombones vendidas, se encontró que 25 habían sido cajas grandes. Determine un intervalo de confianza al 95 % para la proporción de cajas grandes en relación a la venta total de cajas de bombones.
~ Cajas de bombones: tamaño e intervalo | proporcion tamano intervalos
> Cada apartado lleva su confianza: 2,575 para el 99 % y 1,96 para el 95 %.
## a)
- $2.575*\sqrt{\frac{0.2*0.8}n}<=0.08$, así que $n>=\frac{2.575^2*0.16}{0.08^2}\approx165.77$.
= 166 cajas
## b)
- $\hat p=\frac{25}{200}=0.125$ y $\hat q=0.875$.
- $E=1.96*\sqrt{\frac{0.125*0.875}{200}}\approx0.0458$.
= $(0.0792;\,0.1708)$
! Olvidar la raíz al calcular el error, o elevar mal al cuadrado al despejar $n$.
# 21.1.1
Se consideran las matrices $A$ y $B$ dadas por
$$A=\M{1 0 0;a 1 0;b c 1},\quad B=\M{0 0 0;1 0 0;1 1 0}$$
a) Determine los valores de los parámetros reales $a$, $b$ y $c$ para que se verifique $A^2=A-B$.
b) Para $a=b=c=2$, estudie si la matriz $A$ es invertible y, en caso afirmativo, calcule su inversa.
~ Una ecuación con $A^2$ y una inversa | matrices inversa
> Se calculan los dos miembros por separado y se igualan elemento a elemento.
## a)
- $A^2=\M{1 0 0;2a 1 0;2b+ac 2c 1}$ y $A-B=\M{1 0 0;a-1 1 0;b-1 c-1 1}$.
- $2a=a-1$ da $a=-1$; $2c=c-1$ da $c=-1$.
- $2b+ac=b-1$: con $ac=1$, $b=-2$.
= $a=-1$, $b=-2$ y $c=-1$
## b)
- $A$ es triangular con unos en la diagonal: $|A|=1\neq0$, es invertible.
- Traspuesta de los adjuntos, entre 1.
= $A^{-1}=\M{1 0 0;-2 1 0;2 -2 1}$
! Elevar cada elemento al cuadrado: $A^2$ es $A*A$, filas por columnas.
# 21.1.2
Se considera la función real de variable real $f(x)$ definida por
$$f(x)=ax^2+bx+c$$
a) Obtenga los coeficientes reales $a$, $b$ y $c$, de $f(x)$ sabiendo que la función tiene un extremo relativo en el punto de abscisa $x=-3$ y que la ecuación de la recta tangente a la gráfica de $f(x)$ en el punto de abscisa $x=0$ es $y=6x+8$.
b) Para $a=2$, $b=1$ y $c=1$, calcule la integral $\displaystyle\int_1^e\frac{f(x)}x\,dx$.
~ Hallar una parábola y una integral | derivadas monotonia definida
> Una recta tangente da dos datos a la vez: el punto y la pendiente.
## a)
- En $x=0$ la recta vale 8 y tiene pendiente 6: $f(0)=c=8$ y $f'(0)=b=6$.
- Extremo en $x=-3$: $f'(-3)=-6a+6=0$.
= $a=1$, $b=6$ y $c=8$
## b)
- $\frac{2x^2+x+1}x=2x+1+\frac1x$.
- $\left[x^2+x+\ln x\right]_1^e=(e^2+e+1)-(1+1+0)$.
= $e^2+e-1\approx9.11$
! Integrar numerador y denominador por separado: primero se divide cada término entre $x$.
%f 0 | x^2+6*x+8 | 6*x+8 | -7 2 -3 12
# 21.1.3
Dada la función $f(x)=x+\dfrac4{x^2}$
a) Halle el dominio de la función y sus asíntotas.
b) Determine los intervalos de crecimiento y decrecimiento de la función y, si los hubiera, sus extremos relativos.
~ Una función que ya enseña su asíntota | funciones limites monotonia
> Escrita como $x$ más algo que tiende a 0, la oblicua se lee sola: $y=x$.
## a)
- Solo falla $x=0$, donde el límite es $+\infty$ por los dos lados.
- $f(x)-x=\frac4{x^2}->0$ cuando $x->\pm\infty$.
= Dominio $\mathbb{R}-\{0\}$; asíntotas $x=0$ (vertical) e $y=x$ (oblicua).
## b)
- $f'(x)=1-\frac8{x^3}=\frac{x^3-8}{x^3}$, que se anula en $x=2$.
- Signo: positivo si $x<0$, negativo entre 0 y 2, positivo si $x>2$. $f(2)=3$.
= Crece en $(-\infty,0)$ y $(2,+\infty)$; decrece en $(0,2)$. Mínimo relativo en $(2,3)$.
! Anunciar un máximo en $x=0$: ahí la función no existe.
%f 0 | x+4/x^2 | x | -5 7 -5 11
# 21.1.4
En un mercado agropecuario el 70 % de las verduras que se comercializan son de proximidad y el resto no. El 30 % de las verduras de proximidad son ecológicas, mientras que de las que no son de proximidad, solo son ecológicas el 10 %. Si un cliente elegido al azar ha realizado una compra de una verdura, calcule las siguientes probabilidades:
a) Probabilidad de que la verdura comprada no sea ecológica.
b) Probabilidad de que la verdura sea de proximidad o ecológica.
~ Verduras de proximidad y ecológicas | bayes sucesos
> El «o» de b) es una unión. Lo más corto es quitar a 1 lo único que no vale: ni de proximidad ni ecológica.
## a)
- $C$: de proximidad; $E$: ecológica. $P(\overline E)=0.7*0.7+0.3*0.9=0.49+0.27$.
= $0.76$
## b)
- Ni una cosa ni la otra: $P(\overline C\cap\overline E)=0.3*0.9=0.27$.
- $P(C\cup E)=1-0.27$.
= $0.73$
! Sumar $P(C)+P(E)$ sin restar las que cumplen las dos cosas.
# 21.1.5
El número de kilómetros que un corredor entrena a la semana mientras prepara una carrera popular se puede aproximar por una variable aleatoria de distribución normal de media $\mu$ kilómetros y desviación típica $\sigma=10$ kilómetros.
a) Se toma una muestra aleatoria simple de 20 atletas, obteniéndose una media muestral de 30 kilómetros. Determine un intervalo de confianza al 95 % para $\mu$.
b) Suponga que $\mu=28$ kilómetros. Calcule la probabilidad de que al tomar una muestra aleatoria simple de 10 atletas, la media muestral, $\overline X$, esté entre 28 y 30 kilómetros.
~ Kilómetros de entrenamiento: intervalo y media muestral | intervalos media-muestral
> En b), un extremo del intervalo es la propia media: su probabilidad acumulada es 0,5.
## a)
- $E=1.96*\frac{10}{\sqrt{20}}\approx4.38$.
= $(25.62;\,34.38)$ kilómetros
## b)
- $\overline X\sim N\left(28;\,\frac{10}{\sqrt{10}}\right)=N(28;\,3.16)$.
- $P(28<\overline X<30)=P(0<Z<0.63)=0.7357-0.5$.
= $0.2357$
! Dividir entre 10 en vez de entre $\sqrt{10}$.
# 21.2.1
Un agricultor dispone de 5 hectáreas, como máximo, de terreno para dedicar a la plantación de trigo y cebada. Cada hectárea dedicada al trigo le supone un beneficio de 200 euros, mientras que cada hectárea dedicada a la cebada le supone un beneficio de 60 euros. Entre ambos cultivos es obligatorio plantar como mínimo una hectárea, y la normativa autonómica le obliga a que el cultivo de trigo ocupe como mucho una hectárea más que el de cebada. Represente la región factible, determine las hectáreas que debería dedicar a cada cultivo para maximizar sus beneficios y obtenga el valor del beneficio máximo.
~ Trigo y cebada: beneficio máximo | pl
> El trigo da más, pero la normativa le pone tope: $x<=y+1$.
- $x$: hectáreas de trigo; $y$: de cebada. $x+y<=5$, $x+y>=1$, $x-y<=1$, $x,y>=0$.
- $x-y=1$ corta a $x+y=1$ en $(1,0)$ y a $x+y=5$ en $(3,2)$. Con $x=0$: $(0,1)$ y $(0,5)$.
- $B(x,y)=200x+60y$: $B(1,0)=200$, $B(3,2)=720$, $B(0,5)=300$ y $B(0,1)=60$.
= 3 hectáreas de trigo y 2 de cebada, con un beneficio de 720 €.
! Escribir $y<=x+1$: es el trigo el que puede pasarse como mucho en una hectárea.
%op 3,2 200*x+60*y
# 21.2.2
Se considera el siguiente sistema de ecuaciones lineales dependiente del parámetro real $a$:
$$\begin{cases}x+y+z=2a-1\\2x+y+az=1\\x+ay+z=1\end{cases}$$
a) Discuta el sistema en función de los valores del parámetro $a$.
b) Resuelva el sistema de ecuaciones para $a=0$.
~ Discusión con dos valores especiales | discusion sistemas
> Dos valores anulan el determinante y cada uno acaba de una manera: hay que mirarlos por separado.
## a)
- $|A|=\D{1 1 1;2 1 a;1 a 1}=-a^2+3a-2=-(a-1)(a-2)$.
- Si $a=1$: la primera y la tercera ecuación son $x+y+z=1$ y la segunda, $2x+y+z=1$. Rango 2 en las dos matrices.
- Si $a=2$: $x+y+z=3$, $2x+y+2z=1$, $x+2y+z=1$. Tercera menos primera, $y=-2$; segunda menos el doble de la primera, $y=5$. Se contradicen.
= Determinado si $a\neq1$ y $a\neq2$; indeterminado si $a=1$; incompatible si $a=2$.
## b)
- $x+y+z=-1$, $2x+y=1$ y $x+z=1$. Primera menos tercera: $y=-2$.
- $2x=3$ y $z=1-x$.
= $x=\frac32$, $y=-2$, $z=-\frac12$
! Con $a=2$, mirar solo la matriz de coeficientes: es el término independiente el que lo hace incompatible.
# 21.2.3
Se considera la función real de variable real definida por
$$f(x)=\begin{cases}x^2+ax-\dfrac19&\text{si }x<=0\\\dfrac{x+1}{x^2-9}&\text{si }x>0\end{cases}$$
a) Determine el dominio de $f(x)$ y calcule el valor del parámetro $a\in\mathbb{R}$ para que $f(x)$ sea derivable en todo su dominio.
b) Para $a=0$ determine, si existen, las asíntotas de $f(x)$.
~ Derivable con parámetro y asíntotas | derivabilidad funciones limites
> El denominador se anula en $\pm3$, pero $-3$ no cuenta: ese trozo solo vale para $x>0$.
## a)
- Dominio: solo hay que quitar $x=3$.
- En $x=0$ los dos trozos valen $-\frac19$: es continua con cualquier $a$.
- Derivadas laterales en 0: $2x+a->a$ y $\frac{(x^2-9)-2x(x+1)}{(x^2-9)^2}->-\frac9{81}=-\frac19$.
= Dominio $\mathbb{R}-\{3\}$ y $a=-\frac19$
## b)
- En $x=3$ el numerador vale 4 y el denominador se anula: hay asíntota vertical.
- $\lim_{x->+\infty}\frac{x+1}{x^2-9}=0$. Hacia $-\infty$ manda $x^2-\frac19$, una parábola, que no tiene.
= Vertical $x=3$ y horizontal $y=0$ solo cuando $x->+\infty$.
! Dar también $x=-3$ como asíntota o quitarlo del dominio: ahí manda el polinomio.
%f 1 | x^2-1/9 ; -30 ; 0 & (x+1)/(x^2-9) ; 0 ; 60 | | -4 9 -5 6
# 21.2.4
Sean $C$ y $D$ dos sucesos de un experimento aleatorio tales que $P(C)=0.4$, $P(D)=0.6$ y $P(C\cup D)=0.8$. Calcule:
a) $P(C|D)$.
b) $P(\overline{C\cap D}|C)$.
~ Dos sucesos y sus condicionadas | sucesos condicionada
> Dentro de $C$, no estar en $C\cap D$ es, sencillamente, no estar en $D$.
## a)
- $P(C\cap D)=0.4+0.6-0.8=0.2$.
- $P(C|D)=\frac{0.2}{0.6}$.
= $\frac13\approx0.3333$
## b)
- $P(\overline{C\cap D}\cap C)=P(C)-P(C\cap D)=0.4-0.2=0.2$.
- $\frac{0.2}{0.4}$.
= $0.5$
! Dividir en a) entre $P(C)$: el suceso que se sabe es $D$.
# 21.2.5
Las calorías consumidas por un atleta durante una carrera popular se pueden aproximar por una variable aleatoria con distribución normal de media $\mu$ calorías y desviación típica $\sigma=300$ calorías.
a) Determine el tamaño mínimo que debe tener una muestra aleatoria simple para que el error máximo cometido en la estimación de $\mu$ sea menor de 100 calorías con un nivel de confianza del 95 %.
b) Suponga que $\mu=3000$ calorías. Calcule la probabilidad de que al tomar una muestra aleatoria simple de tamaño $n=50$ atletas, la media de las calorías consumidas durante la carrera por los 50 atletas sea mayor que 2700 calorías.
~ Calorías de una carrera: tamaño y media muestral | tamano media-muestral
> Con 50 atletas la media casi no se mueve: 2700 queda a siete desviaciones típicas.
## a)
- $1.96*\frac{300}{\sqrt n}<100$, así que $\sqrt n>5.88$ y $n>34.57$.
= 35 atletas
## b)
- $\overline X\sim N\left(3000;\,\frac{300}{\sqrt{50}}\right)=N(3000;\,42.43)$.
- $P(\overline X>2700)=P(Z>-7.07)=P(Z<7.07)$, fuera de la tabla.
= Prácticamente 1
! Creer que hay un error porque $-7.07$ no está en la tabla: solo dice que es casi seguro.
`);
