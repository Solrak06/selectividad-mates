PAU('mat', String.raw`
# 1.25.9
Se considera el siguiente sistema de ecuaciones lineales dependientes de un parámetro real $a$:
$$\begin{cases}2x-y+az=-a\\x+2y+3z=-2\\ax+ay+2z=-8\end{cases}$$
a) (2 puntos) Discuta el sistema en función del parámetro $a$.
b) (0,5 puntos) Resuelva el sistema para $a=-10$.
~ Discusión de un sistema con parámetro | discusion sistemas
> El determinante de los coeficientes señala los dos valores delicados. En cada uno, otro determinante con la columna de los términos independientes decide.
## a)
- $\D{2 -1 a;1 2 3;a a 2}=-a^2-9a+10=-(a-1)(a+10)$.
- Si $a\neq1$ y $a\neq-10$, el rango es 3: una sola solución.
- $a=1$: $\D{2 -1 -1;1 2 -2;1 1 -8}=-33\neq0$. La ampliada tiene rango 3 y $A$ rango 2.
- $a=-10$: $\D{2 -1 10;1 2 -2;-10 -10 -8}=0$. Las dos matrices tienen rango 2.
= Determinado si $a\neq1,-10$; incompatible si $a=1$; indeterminado si $a=-10$.
## b)
- Quedan $2x-y-10z=10$ y $x+2y+3z=-2$.
- De la segunda, $x=-2-2y-3z$. En la primera: $-4-5y-16z=10$, así que $y=-\frac{14+16z}5$.
- Entonces $x=\frac{18+17z}5$.
= $\left(\frac{18+17t}5,\,-\frac{14+16t}5,\,t\right)$, con $t\in\mathbb{R}$.
! Olvidar que $a$ aparece también en los términos independientes.
# 2.25.9
Los vértices de un triángulo son $A(-1,0,1)$, $B(0,1,0)$ y un punto $C$ situado sobre la recta
$$r\equiv\begin{cases}2x-y=0\\x+z=-1\end{cases}$$
a) (1,5 puntos) Calcule las posibles coordenadas de $C$ sabiendo que el área del triángulo es $\dfrac{\sqrt2}2$.
b) (1 punto) Determine una ecuación de la recta que pasa por $P(2,1,-1)$ y es paralela a la recta dada $r$.
~ Triángulo con un vértice sobre una recta | areas-volumenes rectas
> Con la recta en paramétricas, $C$ depende de un solo número. El área, mitad del módulo de un producto vectorial, da la ecuación para hallarlo.
## a)
- Con $x=t$: $y=2t$ y $z=-1-t$. Así $C(t,2t,-1-t)$.
- $\vec{AB}=(1,1,-1)$ y $\vec{AC}=(t+1,2t,-2-t)$. Su producto vectorial es $(t-2,\,1,\,t-1)$.
- $\frac12\sqrt{(t-2)^2+1+(t-1)^2}=\frac{\sqrt2}2$, es decir, $2t^2-6t+6=2$.
- $t^2-3t+2=0$: $t=1$ y $t=2$.
= $C(1,2,-2)$ o $C(2,4,-3)$.
## b)
- La dirección de $r$ es $(1,2,-1)$: lo que multiplica a $t$.
= $\dfrac{x-2}1=\dfrac{y-1}2=\dfrac{z+1}{-1}$
! Olvidar el $\frac12$ del triángulo: el módulo del producto vectorial es el área del paralelogramo.
# 3.25.9
Se considera la función
$$f(x)=\begin{cases}xe^x&\text{si }x<1\\e+\dfrac{x\ln x}{x^2+1}&\text{si }x>=1\end{cases}$$
y se pide:
a) (1 punto) Estudiar la continuidad y derivabilidad de $f$ en $x=1$.
b) (0,75 puntos) Calcular: $\displaystyle\lim_{x->+\infty}f(x)$
c) (0,75 puntos) Calcular: $\displaystyle\int_0^1f(x)\,dx$
~ Función a trozos: continuidad, derivabilidad, límite e integral | continuidad derivabilidad limites tecnicas-integracion
> En $x=1$ se comparan los dos lados: primero los valores, después las pendientes.
## a)
- Por la izquierda, $1*e^1=e$. Por la derecha y en el punto, $e+\frac{\ln1}2=e$. Es continua.
- Pendiente por la izquierda: $(x+1)e^x$, que en 1 vale $2e$.
- Por la derecha: $\frac{(\ln x+1)(x^2+1)-2x^2\ln x}{(x^2+1)^2}$, que en 1 vale $\frac24=\frac12$.
= Continua en $x=1$, pero no derivable: $2e\neq\frac12$.
## b)
- $\frac{x\ln x}{x^2+1}=\frac{x^2}{x^2+1}*\frac{\ln x}x$. El primer factor tiende a 1 y el segundo a 0.
= $\displaystyle\lim_{x->+\infty}f(x)=e$
## c)
- Entre 0 y 1 se usa $xe^x$. Por partes, con $u=x$ y $dv=e^x\,dx$: la primitiva es $(x-1)e^x$.
- En 1 vale 0; en 0 vale $-1$.
= $1$
! Decir que es derivable porque es continua.
! Usar en la integral la rama de $x>=1$.
%f 0 | x*exp(x) ; -9 ; 1 & e+x*ln(x)/(x^2+1) ; 1 ; 40 | | -4 8 -.8 4
# 4.8.8
En un espacio muestral se consideran tres sucesos $A$, $B$ y $C$, tales que $P(A\cup B\cup C)=1$. Sabiendo que los sucesos $B$ y $C$ son independientes y que $P(A)=0.5$, $P(\overline C)=0.3$, $P(B\cup C)=0.73$, $P(A\cap C)=0.21$ y $P(A\cap B\cap C)=0.06$, se pide:
a) (1 punto) Estudiar si los sucesos $A$ y $B\cup C$ son independientes.
b) (1,5 puntos) Calcular $P(B)$ y $P(C\cap(A\cup B))$.
~ Tres sucesos: unión, intersección e independencia | sucesos condicionada
> $B\cup C$ se trata como un solo suceso. Así la fórmula de la unión de dos basta para todo.
## a)
- $1=P(A)+P(B\cup C)-P(A\cap(B\cup C))$, así que $P(A\cap(B\cup C))=0.5+0.73-1=0.23$.
- Si fueran independientes valdría $0.5*0.73=0.365$.
= No son independientes.
## b)
- $P(C)=0.7$. Como $B$ y $C$ son independientes, $0.73=P(B)+0.7-0.7\,P(B)$.
- $0.3\,P(B)=0.03$, luego $P(B)=0.1$ y $P(B\cap C)=0.07$.
- $C\cap(A\cup B)$ reúne $A\cap C$ y $B\cap C$, que comparten $A\cap B\cap C$: $0.21+0.07-0.06$.
= $P(B)=0.1$ y $P(C\cap(A\cup B))=0.22$
! Sumar $P(A\cap C)$ y $P(B\cap C)$ sin quitar la parte común.
# 1.25.10
Halle un número natural de tres cifras del que se conoce que: sus cifras suman 13; si al número dado se le resta el doble del número que resulta de intercambiar las cifras de las centenas y de las unidades, el resultado es 437; además, la cifra de las decenas excede en una unidad a la media aritmética de las otras dos cifras.
~ Un número de tres cifras con un sistema | planteamiento sistemas
> El número no es $xyz$, sino $100x+10y+z$. Con eso, cada frase es una ecuación.
- $x$ centenas, $y$ decenas, $z$ unidades: $x+y+z=13$.
- La resta: $100x+10y+z-2(100z+10y+x)=437$, es decir, $98x-10y-199z=437$.
- Las decenas: $y=\frac{x+z}2+1$, es decir, $x+z=2y-2$.
- En la primera: $3y-2=13$, $y=5$, y entonces $x+z=8$.
- En la segunda: $98(8-z)-199z=487$, $297z=297$, $z=1$ y $x=7$.
- Comprobación: $751-2*157=437$.
= El número es 751.
! Escribir el número como $x+y+z$ o como el producto de sus cifras.
# 2.25.10
Sea la recta $r\equiv\begin{cases}x+2y+z=2\\x+y+2z=2\end{cases}$
a) (0,5 puntos) Calcule el ángulo que forma la recta $r$ con el vector normal al plano $z=0$.
b) (1,25 puntos) Sean $\pi_1$ y $\pi_2$ dos planos que se cortan en la recta $r$. Calcule unas ecuaciones de ambos planos sabiendo que $\pi_1$ pasa por el punto $P(1,2,3)$ y que $\pi_2$ no corta al eje $OZ$.
c) (0,75 puntos) Estudie la posición relativa de la recta $r$ y la recta $s$ de ecuación $\dfrac{x+2}1=\dfrac{y-1}{-2}=\dfrac{z-1}3$.
~ Haz de planos, ángulo y posición de dos rectas | angulos planos posiciones
> Todos los planos que contienen a $r$ se escriben juntando sus dos ecuaciones con un número $\lambda$. Cada condición fija ese número.
## a)
- Dirección de $r$: $(1,2,1)\times(1,1,2)=(3,-1,-1)$. Normal de $z=0$: $(0,0,1)$.
- $\cos\alpha=\frac{|-1|}{\sqrt{11}*1}$.
= $\alpha=\arccos\frac1{\sqrt{11}}\approx72.45^\circ$
## b)
- Haz de planos: $x+2y+z-2+\lambda(x+y+2z-2)=0$.
- Por $P$: $6+7\lambda=0$, $\lambda=-\frac67$. Al multiplicar por 7: $x+8y-5z-2=0$.
- No cortar al eje $OZ$ es ser paralelo a él: el coeficiente de $z$ es cero. $1+2\lambda=0$, $\lambda=-\frac12$: $x+3y-2=0$.
= $\pi_1\equiv x+8y-5z-2=0$ y $\pi_2\equiv x+3y-2=0$.
## c)
- $r$ pasa por $(2,0,0)$ y $s$ por $(-2,1,1)$; el vector que los une es $(-4,1,1)$.
- $\D{-4 1 1;3 -1 -1;1 -2 3}=5\neq0$: no están en un mismo plano.
= $r$ y $s$ se cruzan.
! Confundir el ángulo con el vector normal y el ángulo con el plano: suman $90^\circ$.
# 3.25.10
a) (0,5 puntos) Escriba un ejemplo de una función polinómica de grado 3 cuya gráfica corte al eje de las abscisas en $x=0$, $x=1$ y $x=2$. Escriba también un ejemplo de una función polinómica de grado 3 cuya gráfica corte al eje de las abscisas solo en los puntos $x=1$ y $x=0$.
b) (1 punto) Escriba un ejemplo de una función polinómica de grado 3 que tenga un máximo relativo en el punto $(0,0)$ y un mínimo relativo en el punto $(1,-1)$.
c) (1 punto) Justifique si la gráfica de una función polinómica de grado 3 puede no cortar al eje de las abscisas.
~ Construir polinomios de grado 3 y teorema de Bolzano | funciones monotonia teoremas
> Un polinomio que se anula en $x=a$ lleva el factor $(x-a)$. Para los extremos, cuatro condiciones para cuatro coeficientes.
## a)
- Tres cortes, tres factores: $x(x-1)(x-2)$.
- Con solo dos cortes hacen falta igualmente tres factores: uno se repite.
= $f(x)=x(x-1)(x-2)$ y $g(x)=x^2(x-1)$.
## b)
- $f(x)=ax^3+bx^2+cx+d$. Por $(0,0)$, $d=0$; $f'(0)=0$ da $c=0$.
- $f(1)=-1$: $a+b=-1$. $f'(1)=0$: $3a+2b=0$. Salen $a=2$ y $b=-3$.
- $f''(x)=12x-6$: $f''(0)=-6<0$, máximo; $f''(1)=6>0$, mínimo.
= $f(x)=2x^3-3x^2$
## c)
- Si el coeficiente de $x^3$ es positivo, la función va de $-\infty$ a $+\infty$; si es negativo, al revés. Toma valores de los dos signos.
- Un polinomio es continuo: por el teorema de Bolzano, entre un valor negativo y uno positivo hay un cero.
= No puede: siempre corta al eje al menos una vez.
! Dar un ejemplo en b) sin comprobar cuál es el máximo y cuál el mínimo.
%f 0 | x*(x-1)*(x-2) | | -.7 2.7 -1.6 1.6
%f 1 | 2*x^3-3*x^2 | | -1 2 -2 1.6
# 1.25.5
Tras una gran cosecha de sandías en una comarca, la producción se mete en cajas cúbicas de 1 m de lado que se amontonan en una gran pila compacta en forma de ortoedro. Al doble del largo de este ortoedro le faltan 2 m para llegar a ser la suma del ancho y el alto. Pero el largo supera en 8 m al ancho menos el alto. El perímetro de la base es 54 m. ¿Cuántas cajas de sandías ha producido esta cosecha?
~ Las medidas de una pila con un sistema | planteamiento sistemas
> Cada caja ocupa 1 m³, así que el número de cajas es el volumen. Primero, las tres medidas.
- $x$ largo, $y$ ancho, $z$ alto.
- «Le faltan 2 para llegar»: $2x+2=y+z$. «Supera en 8»: $x=y-z+8$. Perímetro: $2x+2y=54$.
- $y=27-x$, y con la primera, $z=2x+2-y=3x-25$.
- En la segunda: $x=27-x-3x+25+8=60-4x$, $x=12$.
- $y=15$ y $z=11$. Volumen: $12*15*11$.
= 1980 cajas.
! Escribir $2x-2=y+z$: si le faltan 2, hay que sumárselos.
# 5.7.2
Entre los procesadores que utiliza cierta marca de ordenadores portátiles para un modelo, un 30 % son de una nueva tecnología que promete una mayor efectividad. Se utilizan todos los procesadores, se empaquetan los ordenadores fabricados en palés de 10 portátiles y se envían 20 palés a cada una de sus tiendas. Se pide:
a) (1,5 puntos) Determinar la distribución, la media y la desviación típica de la variable «número de portátiles con los procesadores de la nueva tecnología en un palé». Calcular la probabilidad de que en un palé haya exactamente dos portátiles con la nueva tecnología.
b) (1 punto) Calcular, aproximando por la distribución normal adecuada, la probabilidad de que al menos el 75 % de los portátiles recibidos en una tienda no lleven los procesadores de la nueva tecnología.
~ Binomial de un palé y normal de una tienda | binomial aprox-normal
> Un palé son 10 portátiles; una tienda, 200. En b) se cuentan los que no llevan la nueva tecnología, con $p=0.7$.
## a)
- $X\sim B(10;\,0.3)$. Media $10*0.3=3$; desviación $\sqrt{10*0.3*0.7}=\sqrt{2.1}\approx1.449$.
- $P(X=2)=\binom{10}2*0.3^2*0.7^8=45*0.09*0.0576$.
= $B(10;\,0.3)$, $\mu=3$, $\sigma\approx1.449$ y $P(X=2)\approx0.2335$.
## b)
- $Y\sim B(200;\,0.7)$: $\mu=140$ y $\sigma=\sqrt{42}\approx6.481$. El 75 % son 150 portátiles.
- $P(Y>=150)\approx P\left(Z>=\frac{149.5-140}{6.481}\right)=P(Z>=1.47)=1-0.9292$.
= $\approx0.071$
! Trabajar en b) con un palé de 10 en vez de con los 200 de la tienda.
# 2.25.5
Dados el punto $P(-1,2,6)$, el plano $\pi:3x-2y+z-5=0$ y la recta $s:\dfrac{x+1}2=\dfrac{y-2}1=\dfrac{z-0}{-1}$.
a) (1,5 puntos) Halle una ecuación de la recta que pasa por $P$, es secante a $s$ y paralela al plano $\pi$.
b) (1 punto) Halle el simétrico del punto $P$ respecto al plano $\pi$.
~ Recta con dos condiciones y simétrico respecto a un plano | rectas proyecciones
> La recta buscada une $P$ con un punto de $s$. Se deja ese punto con un parámetro y se le pide que la dirección sea paralela al plano.
## a)
- Punto de $s$: $Q(-1+2t,2+t,-t)$. Dirección: $\vec{PQ}=(2t,t,-t-6)$.
- Paralela a $\pi$: $\vec{PQ}*(3,-2,1)=6t-2t-t-6=0$, $t=2$.
- $\vec{PQ}=(4,2,-8)$, que vale como $(2,1,-4)$.
= $\dfrac{x+1}2=\dfrac{y-2}1=\dfrac{z-6}{-4}$
## b)
- La perpendicular a $\pi$ por $P$: $(-1+3\lambda,2-2\lambda,6+\lambda)$.
- Corta al plano cuando $14\lambda-6=0$, $\lambda=\frac37$. Ese es el punto medio entre $P$ y su simétrico.
- El simétrico está al doble: $\lambda=\frac67$.
= $P'\left(\frac{11}7,\frac27,\frac{48}7\right)$
! Dar como simétrico el pie de la perpendicular: ese es solo el punto medio.
# 3.25.5
Dada la función $f(x)=\dfrac{x^3-1}{x^2-1}$, se pide:
a) (1,25 puntos) Hallar su dominio y estudiar las asíntotas de su gráfica.
b) (0,75 puntos) Calcular la recta tangente a la gráfica de $f$ en el punto $(2,7/3)$.
c) (0,5 puntos) Encontrar, si es posible, algún punto $x_0$ tal que la pendiente de la recta tangente a la gráfica de $f$ en el punto $(x_0,f(x_0))$ sea 1.
~ Función racional: dominio, asíntotas y tangente | funciones limites derivadas
> Numerador y denominador comparten el factor $x-1$. Al simplificar, uno de los dos puntos prohibidos deja de ser asíntota.
## a)
- $x^2-1=0$ en $x=\pm1$: el dominio es $\mathbb{R}\setminus\{-1,1\}$.
- Fuera de $x=1$: $f(x)=\frac{(x-1)(x^2+x+1)}{(x-1)(x+1)}=\frac{x^2+x+1}{x+1}=x+\frac1{x+1}$.
- En $x=1$ el límite es $\frac32$: un hueco. En $x=-1$ el límite es infinito.
- $f(x)-x=\frac1{x+1}->0$: la oblicua es $y=x$.
= Vertical $x=-1$ y oblicua $y=x$; no hay horizontal.
## b)
- $f'(x)=1-\frac1{(x+1)^2}$, así que $f'(2)=\frac89$.
- $y-\frac73=\frac89(x-2)$.
= $y=\frac89x+\frac59$
## c)
- $1-\frac1{(x+1)^2}=1$ pediría $\frac1{(x+1)^2}=0$, y una fracción con numerador 1 nunca es cero.
= No existe ningún punto así.
! Dar $x=1$ como asíntota vertical sin calcular el límite.
%f 0 | (x^3-1)/(x^2-1) | | -5 5 -8 7
%f 1 | (x^3-1)/(x^2-1) | 8*x/9+5/9 | -.6 4.5 -1 6
# 5.7.1
Para conocer la opinión de los usuarios sobre su servicio, la empresa de transporte público de una ciudad ha realizado una encuesta. De esa encuesta se desprende que la nota global otorgada al servicio por sus usuarios se puede considerar una normal de media 6,7 y de desviación típica 1,25. Si un usuario da una nota menor que 5 se considera que ve como insatisfactorio el servicio; si la nota está entre 5 y 7,5, que para el usuario el servicio es satisfactorio; y si la nota es mayor que 7,5, que el servicio es excelente.
a) (0,75 puntos) Elegido un usuario al azar, ¿qué probabilidad hay de que crea que el servicio de la empresa de transportes es excelente?
b) (1 punto) Elegido un usuario al azar, ¿qué probabilidad hay de que crea que el servicio de la empresa de transportes es satisfactorio?
c) (0,75 puntos) Para conocer de forma más directa la opinión de sus usuarios, de entre todos ellos la empresa convoca a 25 elegidos al azar. ¿Cuál es la probabilidad de que al menos dos de entre los convocados consideren el servicio insatisfactorio?
~ Notas normales y binomial con la probabilidad obtenida | normal binomial
> Las notas siguen una normal: se tipifica. En c) se cuentan personas de un grupo de 25: binomial, con la $p$ de «insatisfactorio».
## a)
- $X\sim N(6.7;\,1.25)$. $P(X>7.5)=P\left(Z>\frac{0.8}{1.25}\right)=P(Z>0.64)=1-0.7389$.
= $0.2611$
## b)
- $\frac{5-6.7}{1.25}=-1.36$ y $P(Z<-1.36)=1-0.9131=0.0869$.
- $P(5<X<7.5)=0.7389-0.0869$.
= $0.6520$
## c)
- $Y\sim B(25;\,0.0869)$. «Al menos dos» es lo contrario de ninguno o uno.
- $P(Y=0)=0.9131^{25}\approx0.1030$. $P(Y=1)=25*0.0869*0.9131^{24}\approx0.2451$.
= $1-0.1030-0.2451\approx0.652$
! Restar solo $P(Y=0)$: eso da «al menos uno».
# 1.25.6
Sean $X$ e $Y$ dos matrices reales y cuadradas de orden dos tales que $5X-3Y=A$ y $3X+6Y=B$, con $A=\M{0 -1;1 0}$ y $B=\M{39 2;-15 13}$. Se pide:
a) (1,5 puntos) Hallar $X$, $Y$ y $X^{-1}$.
b) (1 punto) Calcular $A^{127}$.
~ Sistema matricial y potencia de una matriz | ecmatriciales inversa potencias
> Se resuelve como un sistema normal, por reducción: solo se suman matrices y se multiplican por números. Para la potencia, se busca cuándo se repite.
## a)
- El doble de la primera más la segunda quita la $Y$: $13X=2A+B=\M{39 0;-13 13}$.
- $X=\M{3 0;-1 1}$.
- $3Y=5X-A=\M{15 1;-6 5}$.
- $|X|=3$ y $X^{-1}=\frac13\M{1 0;1 3}$.
= $X=\M{3 0;-1 1}$, $Y=\M{5 1/3;-2 5/3}$, $X^{-1}=\M{1/3 0;1/3 1}$
## b)
- $A^2=\M{-1 0;0 -1}=-I$, así que $A^3=-A$ y $A^4=I$: se repite de cuatro en cuatro.
- $127=4*31+3$, luego $A^{127}=A^3=-A$.
= $A^{127}=\M{0 1;-1 0}$
! Quedarse con el cociente y no con el resto de dividir 127 entre 4.
# 2.25.6
En el punto $A(1,0,-1)$ se encuentra un emisor láser que dispara un rayo de luz (unidimensional) apuntando hacia el punto $B(3,1,0)$. Dicho rayo incide en un punto $P$ del plano $\pi:\begin{cases}x=2-\alpha\\y=2+2\beta\\z=\alpha-2\beta\end{cases}$, $\alpha,\beta\in\mathbb{R}$. Llamamos al punto $P$ el punto de incidencia del rayo de luz sobre el plano $\pi$. Se pide:
a) (1,25 puntos) Calcular una ecuación del plano de incidencia, es decir, el plano perpendicular a $\pi$ que contiene al rayo de luz.
b) (0,75 puntos) Calcular la distancia que recorre el rayo de luz desde el emisor hasta el punto $P$.
c) (0,5 puntos) Calcular el ángulo que debería girar el emisor para que la distancia entre él y el nuevo punto de incidencia sobre $\pi$ sea mínima.
~ Un láser y un plano: perpendicularidad, distancia y ángulo | planos distancias angulos
> Sumando las tres ecuaciones desaparecen los parámetros y queda $x+y+z=4$. Con el normal $(1,1,1)$ sale todo.
## a)
- El plano buscado contiene la dirección del rayo, $\vec{AB}=(2,1,1)$, y la del normal de $\pi$, $(1,1,1)$.
- Su normal es $(2,1,1)\times(1,1,1)=(0,-1,1)$. Pasa por $A$: $-y+(z+1)=0$.
= $y-z-1=0$
## b)
- El rayo: $(1+2t,t,-1+t)$. En $\pi$: $4t=4$, $t=1$. El punto de incidencia es $P(3,1,0)$, el propio $B$.
- $|\vec{AP}|=\sqrt{4+1+1}$.
= $\sqrt6\approx2.45$ u
## c)
- La distancia mínima es la perpendicular: el emisor debe apuntar según $(1,1,1)$.
- $\cos\theta=\frac{(2,1,1)*(1,1,1)}{\sqrt6\sqrt3}=\frac4{\sqrt{18}}=\frac{2\sqrt2}3$.
= $\theta\approx19.47^\circ$
! Restar ese ángulo de $90^\circ$: aquí se pide el que forma con el normal, no con el plano.
# 3.25.6
Dada la función $f(x)=\dfrac{|x|}{x^2+1}$, se pide:
a) (1,5 puntos) Analice la monotonía y los extremos relativos de $f(x)$.
b) (1 punto) Halle el área de la región acotada delimitada por la recta $y=\dfrac12$ y la gráfica de $f(x)$.
~ Monotonía y área con valor absoluto | monotonia areas
> La función es par: basta estudiar $x>0$ y reflejar. En $x=0$ hay un pico, y ahí no hay derivada.
## a)
- Para $x>0$: $f'(x)=\frac{x^2+1-2x^2}{(x^2+1)^2}=\frac{1-x^2}{(x^2+1)^2}$: positiva hasta $x=1$ y negativa después.
- Por simetría, a la izquierda crece hasta $x=-1$ y decrece hasta 0.
- $f(\pm1)=\frac12$. En $x=0$ no es derivable, pero $f(0)=0$ y el resto es positivo: mínimo.
= Crece en $(-\infty,-1)$ y $(0,1)$; decrece en $(-1,0)$ y $(1,+\infty)$. Máximos en $\left(\pm1,\frac12\right)$ y mínimo en $(0,0)$.
## b)
- La recta $y=\frac12$ toca a la gráfica en sus dos máximos, $x=\pm1$. La región queda entre ellos, con la recta por encima.
- Por simetría: $2\int_0^1\left(\frac12-\frac x{x^2+1}\right)dx=2\left[\frac x2-\frac12\ln(x^2+1)\right]_0^1$.
= Área $=1-\ln2\approx0.307$ u²
! Buscar los cortes con la recta sin ver que en ellos solo hay contacto.
%f 0 | abs(x)/(x^2+1) | | -5 5 -.15 .7
%f 1 | abs(x)/(x^2+1) | 0.5 | -2 2 -.15 .75
%area 1 -1 1 ln(2)-1
# 4.8.5
En la sección de idiomas de una biblioteca municipal se tienen libros, en francés o inglés, de tres categorías: el 50 % son cuentos infantiles, el 30 %, novelas históricas y el resto, manuales técnicos. Uno de cada cinco de los cuentos está en francés y una de cada tres de las novelas, en inglés. Por otra parte, uno de cada siete de los libros en francés es un manual técnico. Se toma un libro al azar y se pide:
a) (1,25 puntos) Calcular la probabilidad de que esté en francés si no es un manual técnico.
b) (1,25 puntos) Calcular la probabilidad de que esté escrito en francés, y la probabilidad de que si está en inglés sea una novela histórica.
~ Libros en dos idiomas: tabla de probabilidades | condicionada bayes
> Ojo al último dato: habla de los libros en francés, no de los manuales. Una tabla con idiomas y categorías lo ordena todo.
## a)
- Cuentos en francés: $0.5*\frac15=0.1$. Novelas en francés: $0.3*\frac23=0.2$.
- No ser manual: $0.8$. De ellos, en francés $0.1+0.2=0.3$.
- $P(F|\overline M)=\frac{0.3}{0.8}$.
= $0.375$
## b)
- Los manuales son $\frac17$ de los libros en francés; cuentos y novelas, los otros $\frac67$: $\frac67P(F)=0.3$, luego $P(F)=0.35$.
- En inglés: $0.65$. Novelas en inglés: $0.3*\frac13=0.1$.
- $P(N|I)=\frac{0.1}{0.65}=\frac2{13}$.
= $P(F)=0.35$ y $P(N|I)\approx0.154$
! Leer «uno de cada siete de los libros en francés» como uno de cada siete manuales.
# 1.25.7
Dado el siguiente sistema de ecuaciones lineales dependiente del parámetro $\lambda$, $\M{0 1 1;\lambda-1 1 1;1 \lambda-1 1}\M{x;y;z}-\M{1;\lambda;0}=\M{0;0;0}$,
Se pide:
a) (1,5 puntos) Discutir el sistema en función de los valores de $\lambda$.
b) (1 punto) Resolver el sistema en el caso $\lambda=1$ y encontrar, si es posible, una solución con $x=5$.
# 2.25.7
Sean los puntos $P(1,-1,3)$ y $Q(2,1,-1)$:
a) (1 punto) Determine una ecuación del plano respecto del cual ambos puntos son simétricos.
b) (1,5 puntos) El segmento $PQ$ es uno de los tres lados del triángulo cuya suma de los cuadrados de las longitudes de sus lados es 34 y el tercer vértice se encuentra en la recta $r\equiv x-2=y=z$. Calcule las coordenadas del tercer vértice sabiendo que ninguna de sus coordenadas es nula.
# 3.25.7
a) (1 punto) Proponga un ejemplo de función polinómica de grado 2 cuya gráfica sea tangente a la recta $y=x$ en el punto $(0,0)$.
b) (1 punto) Proponga un ejemplo de función polinómica de grado 2 que tenga un máximo relativo en el punto $(1,1)$.
c) (0,5 puntos) Justifique si una función polinómica de grado 2 puede tener dos extremos relativos en $\mathbb{R}$.
# 4.8.6
En un espacio muestral se tienen dos sucesos incompatibles, $A_1$ y $A_2$, de igual probabilidad 0,4 y se considera $A_3=\overline{A_1\cup A_2}$ (por tanto, la probabilidad de $A_3$ es 0,2). De cierto suceso $B$ se sabe que $P(B|A_1)=P(B|A_2)$ y $P(B|A_3)=2P(B|A_1)$. Y de un suceso $C$ independiente de $A_1$ se sabe que $P(C|A_2)=0.3$ y $P(C|A_3)=0.6$. Con estos datos se pide:
a) (1 punto) Calcular la probabilidad de $B$ si $P(B|A_1)=0.25$.
b) (1,5 puntos) Calcular la probabilidad de $C$ y determinar si $C$ es independiente de $A_2$.
# 1.25.8
Como es bien sabido, la siguiente igualdad de determinantes
$$\det(A+B)=\det A+\det B$$
no es cierta en general.
a) (0,75 puntos) Si $A$ y $B$ son dos matrices para las que $\det(A+B)=\det A+\det B$, pruebe que entonces
$$\det((A+B)^2)=\det(A^2)+\det(B^2)+2\det(AB).$$
b) (1 punto) Dadas las matrices
$$C=\M{1 0 -1;\alpha 1 0;2 -1 \alpha},\quad D=\M{1 0 1;2 1 2;-1 2 1}$$
determine el único valor de $\alpha$ con el que sí se cumple la igualdad $\det(C+D)=\det C+\det D$.
c) (0,75 puntos) Para el valor $\alpha=-1$, resuelva el sistema homogéneo de ecuaciones lineales que tiene a $C$ como matriz de coeficientes.
# 2.25.8
Dado el punto $P(5,-1,2)$ y las rectas:
$$r\equiv\frac{x-2}3=\frac{y+1}{-1}=\frac{z-0}1,\quad s\equiv\begin{cases}x-y=5\\x+z=3\end{cases}$$
se pide:
a) (1 punto) Estudiar la posición relativa de ambas rectas y hallar la distancia entre ellas.
b) (1,5 puntos) Determinar una ecuación de la recta que pasa por $P$ y corta perpendicularmente a la recta $r$.
# 3.25.8
Dada la función $f(x)=x^3-3x$, se pide:
a) (0,75 puntos) Estudiar si es par o impar y calcular sus intervalos de crecimiento y de decrecimiento.
b) (1,75 puntos) Calcular el área de la región acotada delimitada por las gráficas de $f(x)$ y de $g(x)=x(x-3)$.
# 4.8.7
Antonio y Benito, compañeros de piso, lanzan alternadamente un dardo cinco veces a una diana para decidir quién friega. Friega quien menos veces acierte el centro de la diana. En caso de empate, friegan juntos. Si Antonio acierta el centro de la diana en el 25 % de sus lanzamientos y Benito en el 30 %, se pide:
a) (1 punto) Calcular la probabilidad de que no haga falta llegar al cuarto lanzamiento para decidir quién friega.
b) (1,5 puntos) Aproximando por una normal, calcular la probabilidad de que Antonio falle el centro de la diana en al menos dos terceras partes de 60 lanzamientos.
# 1.25.1
La primera interpretación en EE.UU. de la octava sinfonía de Mahler tuvo lugar en Filadelfia en 1916 con la participación de una orquesta, dos coros con el mismo número de miembros, un tercer coro infantil y, además, ocho cantantes solistas invitados especialmente y que no pertenecían a ninguno de los coros. La décima parte del número total de intérpretes de los tres coros era menor en 15 unidades al de miembros de la orquesta. Los miembros de cada uno de los dos coros no infantiles superaban en 140 unidades a la suma de componentes del coro infantil y los de la orquesta. El número de miembros de la orquesta excedía en 21 unidades a la doceava parte del total de intérpretes. ¿Cuántos intérpretes tenían la orquesta y cada uno de los coros? ¿Cuántos intérpretes había en total?
# 2.25.1
Sea la recta $r:\begin{cases}x=\lambda\\y=0\\z=0\end{cases}$ y el plano $\pi:z=0$.
a) (1 punto) Halle una ecuación de la recta paralela al plano $\pi$ cuya dirección sea perpendicular a $r$ y que pase por el punto $(1,1,1)$.
b) (1,5 puntos) Halle una ecuación de una recta que forme un ángulo de $\dfrac{\pi}{4}$ radianes con la recta $r$, que esté contenida en el plano $\pi$ y pase por el punto $(0,0,0)$.
# 3.25.1
Sea la función $f(x)=x\sqrt[3]{(x^2-1)^2}$.
a) (0,75 puntos) Halle $\displaystyle\lim_{x->1}\frac{f(x)}{(x-1)^{2/3}}$.
b) (1,75 puntos) Halle el área, en el primer cuadrante, comprendida entre la recta $y=x$ y la gráfica de la función $f(x)$.
# 4.8.1
La selección española competirá en la Copa Mundial Femenina de Fútbol 2023. En los dos primeros partidos de la fase de grupos, que consta de tres partidos, la probabilidad de ganar cada uno de ellos es del 80 %. Sin embargo, debido al aumento en la moral de las jugadoras, si ganan los dos primeros partidos la probabilidad de ganar el tercero asciende al 90 %. En caso contrario, la probabilidad de ganar el tercer partido se mantendrá en el 80 %. Se pide:
a) (0,5 puntos) Determinar la probabilidad de que la selección española no gane ningún partido durante la fase de grupos.
b) (1 punto) Calcular la probabilidad de que la selección gane el tercer partido de la fase de grupos.
c) (1 punto) Si sabemos que la selección ha ganado el tercer partido, determinar la probabilidad de que no haya ganado alguno de los dos encuentros anteriores.
# 1.25.2
Consideremos las matrices reales $A=\M{m 1 1;0 m 3}$ y $B=\M{1 m;0 m;0 1}$. Se pide:
a) (0,75 puntos) Estudiar si existe algún valor de $m$ para el cual la matriz $BA$ tiene inversa.
b) (0,75 puntos) Estudiar el rango de la matriz $AB$ en función del parámetro $m$.
c) (1 punto) Para $m=1$, discutir el sistema $(A^tA)\M{x;y;z}=\M{a;a;a^2}$, según los valores de $a$.
# 2.25.2
Dados los puntos $A(0,0,1)$, $B(1,1,0)$, $C(1,0,-1)$, $D(1,1,2)$, se pide:
a) (0,75 puntos) Comprobar que los puntos $A$, $B$, $C$ y $D$ no son coplanarios y hallar el volumen del tetraedro que forman.
b) (0,75 puntos) Hallar el área del triángulo que forman los puntos $B$, $C$ y $D$ y el ángulo $\widehat B$ del mismo.
c) (1 punto) Hallar uno de los puntos $E$ del plano determinado por $A$, $B$ y $C$ tales que el cuadrilátero $ABCE$ sea un paralelogramo. Hallar el área de dicho paralelogramo.
# 3.25.2
Dada la función real de variable real $f(x)=x-\dfrac4{(x-1)^2}$, se pide:
a) (0,75 puntos) Hallar el dominio de definición de $f(x)$ y determinar, en el caso de que existan, las ecuaciones de las asíntotas de su gráfica.
b) (1 punto) Determinar los extremos relativos de la función, así como sus intervalos de crecimiento y de decrecimiento.
c) (0,75 puntos) Calcular la ecuación de una recta tangente a la gráfica de $f(x)$ que sea paralela a la recta de ecuación $9x-8y=6$.
# 4.8.2
En un espacio muestral se tienen dos sucesos incompatibles, $A_1$ de probabilidad 0,5 y $A_2$ de probabilidad 0,3 y se considera $A_3=\overline{A_1\cup A_2}$. De cierto suceso $B$ de probabilidad 0,4 se sabe que es independiente de $A_1$ y que la probabilidad del suceso $A_3\cap B$ es 0,1. Con estos datos se pide:
a) (1 punto) Calcular la probabilidad de $A_3$.
b) (1,5 puntos) Decidir si $B$ y $A_2$ son independientes.
# 1.25.3
Se tienen listones de madera de tres longitudes diferentes: largos, intermedios y cortos. Puestos uno tras otro, tanto con dos listones largos y cuatro intermedios como con tres intermedios y quince cortos se consigue la misma longitud total. Un listón largo supera en 17 cm la medida de uno intermedio más uno corto. Y con nueve listones cortos hemos de añadir 7 cm para igualar la longitud de uno intermedio seguido por uno largo. Se pide calcular la longitud de cada tipo de listón.
# 2.25.3
Dados los puntos $A(0,0,1)$ y $B(1,1,0)$, se pide:
a) (1 punto) Hallar una ecuación del plano que pasa por los puntos $A$ y $B$ y es perpendicular al plano $z=0$.
b) (1,5 puntos) Hallar ecuaciones de dos rectas paralelas, $r_1$ y $r_2$, que pasen por los puntos $A$ y $B$ respectivamente, estén en el plano $x+z=1$ y tales que la distancia entre ellas sea 1.
# 3.25.3
Para la función $f(x)=x^4+\pi x^3+\pi^2x^2+\pi^3x+\pi^4$, se pide:
a) (0,5 puntos) Calcular la ecuación de la recta tangente a la gráfica de $f(x)$ en $x=\pi$.
b) (1 punto) Probar que $f(x)$ tiene, al menos, un punto con derivada nula en el intervalo $(-\pi,0)$ utilizando justificadamente el teorema de Rolle. Probar de nuevo la misma afirmación utilizando adecuadamente, esta vez, el teorema de Bolzano.
c) (1 punto) Si $g(x)=f(-x)$, calcular el área entre las gráficas de $f(x)$ y $g(x)$ en el intervalo $[0,\pi]$.
# 4.8.3
Sabiendo que: $P(\overline A)=\dfrac{11}{20}$, $P(A|B)-P(B|A)=\dfrac1{24}$ y $P(A\cap\overline B)=\dfrac3{10}$, se pide:
a) (1,5 puntos) Calcular $P(A\cap B)$ y $P(B)$.
b) (1 punto) Calcular $P(C)$, siendo $C$ otro suceso del espacio muestral, independiente de $A$ y que verifica que $P(A\cup C)=\dfrac{14}{25}$.
# 1.25.4
Consideremos las matrices reales $A=\M{3 -1 1;1 1 1;1 -1 3}$, $B=\M{b 2b b;2b 3b b;b b b}$ y $C=\M{2 0 0;0 2 0;0 0 3}$ con $b\neq0$. Se pide:
a) (1,25 puntos) Encontrar todos los valores de $b$ para los que se verifica $BCB^{-1}=A$.
b) (0,75 puntos) Calcular el determinante de la matriz $AA^t$.
c) (0,5 puntos) Resolver el sistema $B\M{x;y;z}=\M{3;-1;1}$ para $b=1$.
# 2.25.4
Al ordenador de una impresora 3D se le suministraron ayer las coordenadas de los cuatro vértices $P_1$, $P_2$, $P_3$ y $P_4$ de un tetraedro sólido, el cual construyó al momento. Se sabe que $P_1(1,1,1)$, $P_2(2,1,0)$ y $P_3(1,3,2)$, pero del cuarto punto $P_4(3,a,3)$ hoy no estamos seguros del valor de su segunda coordenada.
a) (1,5 puntos) A partir de la cantidad de material utilizado por la impresora sabemos que el volumen del tetraedro es $V=1$. También sabemos que la longitud de ninguna de sus aristas supera la altura de la impresora, que es de 10. Determine los posibles valores de $a$.
b) (1 punto) Dado el punto $Q(3,3,3)$, se quiere imprimir ahora el paralelepípedo que tiene a los segmentos $P_1P_2$, $P_1P_3$ y $P_1Q$ como aristas. ¿Cuáles serían los valores de las coordenadas de los ocho vértices del paralelepípedo que habría que suministrar al ordenador?
# 3.25.4
Calcule:
a) (1,25 puntos) $\displaystyle\int_1^e(x+2)\ln x\,dx$
b) (1,25 puntos) Halle $\displaystyle\lim_{x->\frac{\pi}{2}}\left(\tan\frac x2\right)^{\left(\frac1{\cos x}\right)}$.
# 4.8.4
Tenemos dos dados no trucados de seis caras, uno azul y uno rojo. Las caras están numeradas del 1 al 6. En un determinado juego, lanzamos los dos dados. Para calcular la puntuación obtenida, se sigue el siguiente procedimiento: si el número obtenido en el dado azul es par, se le suma el doble del número obtenido en el dado rojo; si el número obtenido en el dado azul es impar, se le suma el número obtenido en el dado rojo. Se pide:
a) (1 punto) Calcular la probabilidad de obtener una puntuación de 10. Calcular la probabilidad de obtener una puntuación impar.
b) (1,5 puntos) Calcular la probabilidad de haber obtenido un número par en el dado azul sabiendo que la puntuación final ha sido 8. Calcular la probabilidad de haber obtenido un número impar en el dado rojo sabiendo que la puntuación final ha sido un número par.
`);
