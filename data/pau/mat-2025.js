PAU('mat', String.raw`
# 1.26.8
Responda a una de las dos preguntas siguientes, a o b:
a) (2,5 puntos) En una granja se crían conejos, gallinas y pavos. El coste diario de la comida por animal es de 1,50 euros si es conejo, de 4 céntimos de euro si es gallina, y de 30 céntimos de euro si se trata de un pavo. El coste diario en comida para estos animales en la granja asciende a 44 euros. Se sabe que hay tantas gallinas como cuatro veces el número de pavos más la cuarta parte de los conejos. Además el doble del número de gallinas es igual a la suma de conejos y pavos más diez veces el número de conejos. Se pide averiguar el número de animales de cada tipo en la granja.
b) Dadas las matrices reales $A=\M{0 1 2;1 3 a;a 0 0}$ y $B=\M{1 3 0;a 1 0;0 0 1}$, se pide:
b.1) (1,25 puntos) Estudiar para qué valores del parámetro real $a$ la matriz $AB$ tiene rango 3.
b.2) (1,25 puntos) Calcular la inversa de $B$ para los valores de $a$ en los que sea posible.
~ Sistema de la granja, y rango e inversa con parámetro | planteamiento sistemas rango inversa
> En a), dos de las tres frases no llevan dinero: con ellas, gallinas y pavos quedan en función de los conejos. En b), $|AB|=|A|\,|B|$ evita multiplicar.
## a)
- $x$ conejos, $y$ gallinas, $z$ pavos, y todo el dinero en euros: $1.5x+0.04y+0.3z=44$.
- Gallinas: $y=4z+\frac x4$. El doble de gallinas: $2y=x+z+10x=11x+z$.
- Se dobla la segunda y se iguala a la tercera: $8z+\frac x2=11x+z$, de donde $z=1.5x$. Entonces $y=6x+0.25x=6.25x$.
- En la del dinero: $1.5x+0.25x+0.45x=2.2x=44$, así que $x=20$.
= 20 conejos, 125 gallinas y 30 pavos.
## b.1)
- $|A|$, por la tercera fila: $a(a-6)$. $|B|=1-3a$.
- $|AB|=a(a-6)(1-3a)$. El rango es 3 cuando no se anula.
= Rango 3 si $a\neq0$, $a\neq6$ y $a\neq\frac13$.
## b.2)
- Hay inversa si $1-3a\neq0$.
- Adjuntos traspuestos y dividir entre el determinante.
= Si $a\neq\frac13$: $B^{-1}=\frac{1}{1-3a}\M{1 -3 0;-a 1 0;0 0 1-3a}$
! Mezclar euros y céntimos en la misma ecuación.
! Dividir también el 1 de la esquina de $B^{-1}$ entre $1-3a$: ahí queda un 1.
# 2.26.7
Responda a una de las dos preguntas siguientes, a o b:
a) Sean el punto $A(1,2,3)$, la recta $r\equiv\dfrac{x-1}2=\dfrac y0=\dfrac{z-2}1$ y el plano $\pi\equiv x+2y-2z=1$. Se pide:
a.1) (0,75 puntos) Calcular la distancia de la recta $r$ al plano $\pi$.
a.2) (0,75 puntos) Hallar la proyección ortogonal del punto $A$ sobre la recta $r$.
a.3) (1 punto) Calcular el volumen del tetraedro formado por el origen de coordenadas y los puntos de corte con los ejes coordenados de un plano que pasa por $A$ y es paralelo a $\pi$.
b) Sea $S$ el segmento de recta que une los puntos $A(0,1,0)$ y $B(1,0,1)$, se pide:
b.1) (1,5 puntos) Hallar un punto sobre $S$ que cumpla que su distancia al punto $A$ sea el doble que su distancia al punto $B$.
b.2) (1 punto) Hallar una ecuación del plano perpendicular a $S$ que pasa por el punto medio de $S$.
~ Distancia de recta a plano, proyección y puntos de un segmento | distancias proyecciones areas-volumenes planos
> Antes de medir la distancia de una recta a un plano hay que ver si son paralelos: si se cortan, es cero. En el segmento, un solo parámetro $t$ de 0 a 1 coloca cualquier punto.
## a.1)
- $r$ pasa por $P(1,0,2)$ con dirección $\vec v=(2,0,1)$; el normal de $\pi$ es $\vec n=(1,2,-2)$.
- $\vec v*\vec n=2-2=0$: la recta es paralela al plano, y vale la distancia desde $P$.
- $d=\frac{|1+0-4-1|}{\sqrt{1+4+4}}$.
= $d(r,\pi)=\frac43$
## a.2)
- Un punto de $r$: $Q(1+2t,0,2+t)$, con $\vec{AQ}=(2t,-2,t-1)$.
- Perpendicular a la recta: $\vec{AQ}*\vec v=4t+t-1=0$, $t=\frac15$.
= $\left(\frac75,0,\frac{11}5\right)$
## a.3)
- El plano paralelo cambia solo el término independiente: con $A$, $1+4-6=-1$, así que $x+2y-2z=-1$.
- Corta a los ejes en $(-1,0,0)$, $\left(0,-\frac12,0\right)$ y $\left(0,0,\frac12\right)$.
- El tetraedro es un sexto del producto de las tres longitudes: $\frac16*1*\frac12*\frac12$.
= $V=\frac1{24}$ u³
## b.1)
- Los puntos de $S$ son $P=A+t\vec{AB}=(t,1-t,t)$, con $0<=t<=1$.
- $d(P,A)=t|\vec{AB}|$ y $d(P,B)=(1-t)|\vec{AB}|$. Se pide $t=2(1-t)$, luego $t=\frac23$.
= $\left(\frac23,\frac13,\frac23\right)$
## b.2)
- Punto medio: $\left(\frac12,\frac12,\frac12\right)$. Normal del plano: $\vec{AB}=(1,-1,1)$.
- $x-y+z=\frac12-\frac12+\frac12$.
= $2x-2y+2z-1=0$
! Usar la fórmula de la distancia sin comprobar que la recta y el plano son paralelos.
! Poner longitudes negativas al calcular el volumen.
# 3.26.7
Responda a una de las dos preguntas siguientes, a o b:
a) Sean las funciones $f(x)=\dfrac{e}{e^x-e}$ y $g(x)=\dfrac1{x-1}$.
a.1) (1 punto) Calcule el límite $\displaystyle\lim_{x->1}(f(x)-g(x))$.
a.2) (0,75 puntos) Estudie el crecimiento y decrecimiento de $f(x)$ en su dominio.
a.3) (0,75 puntos) Estudie las asíntotas de la función $g(x)+g(-x)$.
b) Sea la parábola gráfica de la función $f(x)=-x^2+4$.
b.1) (1 punto) Halle el área de la región acotada delimitada por $y=0$ y la gráfica de la función $f(x)$.
b.2) (1,5 puntos) Halle las dimensiones del rectángulo de mayor área apoyado sobre el eje $OX$ que se puede inscribir en la parábola de manera que los lados sean paralelos dos a dos con los ejes de coordenadas. ¿Cuál es el área de dicho rectángulo?
~ Límite con L'Hôpital, asíntotas y rectángulo inscrito | limites monotonia areas optimizacion
> El límite es $\infty-\infty$: se resta con denominador común y sale $\frac00$. En el rectángulo, la simetría deja una sola variable: la mitad de la base.
## a.1)
- Denominador común: $\frac{e(x-1)-(e^x-e)}{(e^x-e)(x-1)}=\frac{ex-e^x}{(e^x-e)(x-1)}$, que en $x=1$ es $\frac00$.
- Se deriva arriba y abajo: $\frac{e-e^x}{e^x(x-1)+e^x-e}$, otra vez $\frac00$.
- Se repite: $\frac{-e^x}{e^x(x-1)+2e^x}$, que en $x=1$ vale $\frac{-e}{2e}$.
= $-\frac12$
## a.2)
- El dominio es $\mathbb{R}\setminus\{1\}$ y $f'(x)=\frac{-e\,e^x}{(e^x-e)^2}<0$.
= Decrece en $(-\infty,1)$ y en $(1,+\infty)$; no crece nunca.
## a.3)
- $g(x)+g(-x)=\frac1{x-1}-\frac1{x+1}=\frac2{x^2-1}$.
- El denominador se anula en $x=\pm1$ y el numerador no. Cuando $x->\pm\infty$ tiende a 0.
= Verticales $x=1$ y $x=-1$; horizontal $y=0$; no hay oblicuas.
## b.1)
- Corta al eje en $x=\pm2$ y entre medias es positiva.
- $\int_{-2}^2(4-x^2)\,dx=2\left[4x-\frac{x^3}3\right]_0^2=2\left(8-\frac83\right)$.
= Área $=\frac{32}3$ u²
## b.2)
- Vértices en $(\pm x,0)$ y $(\pm x,4-x^2)$, con $0<x<2$. Área: $A(x)=2x(4-x^2)=8x-2x^3$.
- $A'(x)=8-6x^2=0$, $x=\frac2{\sqrt3}$. $A''(x)=-12x<0$: es un máximo.
- Base $2x=\frac4{\sqrt3}$; altura $4-\frac43=\frac83$.
= Base $\frac{4\sqrt3}3$, altura $\frac83$ y área $\frac{32\sqrt3}9\approx6.16$ u²
! Aplicar L'Hôpital a $\infty-\infty$ sin convertirlo antes en un cociente.
! Tomar $x$ como base entera: la base es $2x$.
%f 0 | e/(exp(x)-e) | 1/(x-1) | -2 4 -6 6
%f 2 | 1/(x-1)-1/(x+1) | | -4 4 -6 6
%f 3 | 4-x^2 | | -2.8 2.8 -1 5
# 5.8.3
Una compañía ferroviaria tiene el siguiente compromiso de puntualidad en sus trenes de larga distancia: si un tren llega a destino con un retraso de entre 30 y 60 minutos devuelve la mitad del importe del billete a sus usuarios. Si el retraso es de más de una hora, devuelve el importe completo del billete. En los trayectos entre las ciudades $A$ y $B$, según la compañía, el 80 por ciento de los trenes llegan puntuales o con retraso inferior a la media hora, el 15 por ciento con retraso de entre 30 y 60 minutos y el resto con retraso superior a una hora.
a) (1 punto) Un usuario enfurecido escribe este post en una red social: «De los cuarenta trayectos que hice el año pasado entre $A$ y $B$, en diez trayectos llegué con retraso de más de una hora. Según mis cálculos, esto debería haber ocurrido con una probabilidad menor de una entre un millón». ¿Ha hecho bien los cálculos el usuario enfurecido?
b) (1.5 puntos) En enero de 2025 la compañía ha realizado seis trayectos entre $A$ y $B$ cada día. Asumiendo la veracidad de los datos de la compañía y aproximando por una normal, calcular la probabilidad de que como mucho en una sexta parte de los trayectos la compañía ferroviaria haya tenido que devolver dinero a los usuarios.
~ Retrasos de tren: binomial y normal | binomial aprox-normal
> Cada trayecto sale «con retraso» o «sin él», siempre con la misma probabilidad: binomial. En a) cuenta el retraso de más de una hora; en b), cualquier devolución.
## a)
- Más de una hora: $1-0.80-0.15=0.05$. $X\sim B(40;\,0.05)$.
- $P(X=10)=\binom{40}{10}*0.05^{10}*0.95^{30}\approx0.0000178$.
- Una entre un millón es $0.000001$: la probabilidad es unas 18 veces mayor. Y «diez o más» sería aún mayor.
= No. La probabilidad es de unas 18 entre un millón: muy pequeña, pero no tanto.
## b)
- Enero: $31*6=186$ trayectos; la sexta parte, 31.
- Se devuelve dinero con probabilidad $0.15+0.05=0.2$. $Y\sim B(186;\,0.2)$: $\mu=37.2$ y $\sigma=\sqrt{186*0.2*0.8}\approx5.455$.
- Con la corrección de continuidad: $P(Y<=31)\approx P\left(Z<=\frac{31.5-37.2}{5.455}\right)=P(Z<=-1.045)$.
= $\approx0.148$
! Contar solo los retrasos de más de una hora en b): con media hora ya hay devolución.
! Tomar 30 días para enero.
# 1.26.5
Sea el siguiente sistema de ecuaciones
$$\begin{cases}\lambda x-y+3z=2\\3x-2y-z=9\\5x-3y+\lambda z=11\end{cases}$$
a) (1.5 puntos) Decida en función de los valores del parámetro real $\lambda$ en qué casos el sistema es compatible determinado, compatible indeterminado o incompatible.
b) (1 punto) Resuelva el sistema en el caso $\lambda=2$.
~ Discusión de un sistema con parámetro | discusion sistemas
> El determinante dice para qué valores hay solución única. En los que lo anulan se mira si la tercera ecuación repite lo que dicen las otras o lo contradice.
## a)
- $\D{\lambda -1 3;3 -2 -1;5 -3 \lambda}=8-2\lambda^2$, que se anula en $\lambda=\pm2$.
- Si $\lambda\neq\pm2$, el rango es 3: solución única.
- Si $\lambda=2$, la tercera ecuación es la suma de las dos primeras, también en los términos independientes: $2+9=11$. Rango 2 en las dos matrices.
- Si $\lambda=-2$, el rango de $A$ es 2, pero $\D{-2 -1 2;3 -2 9;5 -3 11}=-20\neq0$: el de la ampliada es 3.
= Determinado si $\lambda\neq\pm2$; indeterminado si $\lambda=2$; incompatible si $\lambda=-2$.
## b)
- Sobra la tercera ecuación. De la primera, $y=2x+3z-2$.
- En la segunda: $3x-4x-6z+4-z=9$, así que $x=-5-7z$ y $y=-12-11z$.
= $(x,y,z)=(-5-7t,\,-12-11t,\,t)$, con $t\in\mathbb{R}$.
! Dar por incompatible cualquier valor que anule el determinante, sin mirar la ampliada.
# 1.26.6
Una matriz cuadrada se dice estocástica si todos sus elementos son no negativos y la suma de los elementos de cada columna de la matriz es igual a 1.
a) (1,5 puntos) Consideremos la matriz estocástica $A=\M{1/3 0 1/2;1/3 1/2 1/4;1/3 1/2 1/4}$. Calcule todas las matrices diagonales, $D=\M{x 0 0;0 y 0;0 0 z}$, tales que $DA$ sea una matriz estocástica.
b) (1 punto) Sea $B$ una matriz estocástica de orden 3. ¿Existe alguna matriz diagonal $D$, distinta de la identidad, de tal forma que $BD$ sea estocástica?
~ Matrices estocásticas y matrices diagonales | matrices sistemas
> Una diagonal a la izquierda multiplica las filas; a la derecha, las columnas. Esa diferencia lo decide todo.
## a)
- $DA=\M{\frac{x}{3} 0 \frac{x}{2};\frac{y}{3} \frac{y}{2} \frac{y}{4};\frac{z}{3} \frac{z}{2} \frac{z}{4}}$. Cada columna tiene que sumar 1.
- Primera: $x+y+z=3$. Segunda: $y+z=2$. De ahí, $x=1$.
- Tercera: $\frac x2+\frac{y+z}4=\frac12+\frac12=1$: se cumple sola.
- Además, nada puede ser negativo: $y>=0$ y $z=2-y>=0$.
= $D=\M{1 0 0;0 y 0;0 0 2-y}$, con $0<=y<=2$.
## b)
- $BD$ multiplica la primera columna de $B$ por $x$, la segunda por $y$ y la tercera por $z$.
- Las columnas de $B$ suman 1, así que las de $BD$ suman $x$, $y$ y $z$. Para ser estocástica, los tres valen 1.
= No: solo sirve la identidad.
! Olvidar la condición de que los elementos no sean negativos.
! Multiplicar en el orden contrario, $AD$ en vez de $DA$.
# 2.26.5
Sara está revisando una estructura de vigas metálicas. Para ello, utiliza un programa de cálculo estructural que lleva integrado un módulo de diseño asistido por ordenador. El programa trata las vigas como segmentos entre dos puntos. Cuando dos segmentos comparten algún punto, se fijan simulando una soldadura. Para introducir un segmento basta indicar las coordenadas de los extremos del mismo.
Sara se ha dado cuenta de que una parte de la estructura no es lo suficientemente resistente. En concreto, ha encontrado dos vigas, no soldadas entre sí, que deben reforzarse, por lo que decide añadir otra viga que, soldándola a ambas, solucione el problema. Las dos vigas en cuestión son $V_1$ cuyos extremos son los puntos $A(1,2,-3)$ y $B(1,6,1)$ y $V_2$ cuyos extremos son los puntos $C(-2,-8,7)$ y $D(10,-4,7)$.
a) (1,25 puntos) Como primera solución, Sara decide que la viga añadida esté soldada a los puntos medios de $V_1$ y $V_2$. Calcule las coordenadas de los extremos de la viga añadida y los cosenos de los ángulos que forman dicha viga con $V_1$ y con $V_2$.
b) (1.25 puntos) Haciendo un análisis más detallado, Sara encuentra que la resistencia es mayor si la viga añadida es perpendicular tanto a $V_1$ como a $V_2$. Calcule, en el caso de que sea posible, las coordenadas de los extremos de la viga añadida si se adopta esta solución.
~ Vigas en el espacio: punto medio, ángulo y perpendicular común | angulos proyecciones rectas
> La viga perpendicular a las dos se busca con un punto cualquiera en cada una y dos productos escalares iguales a cero. Al final hay que ver si esos puntos caen dentro de las vigas.
## a)
- Puntos medios: $M(1,4,-1)$ y $N(4,-6,7)$. $\vec{MN}=(3,-10,8)$, de módulo $\sqrt{173}$.
- Dirección de $V_1$: $(0,4,4)$, vale $(0,1,1)$. $\cos\alpha=\frac{|-10+8|}{\sqrt{173}\sqrt2}$.
- Dirección de $V_2$: $(12,4,0)$, vale $(3,1,0)$. $\cos\beta=\frac{|9-10|}{\sqrt{173}\sqrt{10}}$.
= Extremos $(1,4,-1)$ y $(4,-6,7)$. $\cos\alpha=\frac{2}{\sqrt{346}}\approx0.108$ y $\cos\beta=\frac1{\sqrt{1730}}\approx0.024$.
## b)
- Un punto de cada viga: $P(1,2+t,-3+t)$ y $Q(-2+3s,-8+s,7)$, con $t$ y $s$ entre 0 y 4.
- $\vec{PQ}=(3s-3,\,s-t-10,\,10-t)$.
- Perpendicular a $(0,1,1)$: $s-2t=0$. Perpendicular a $(3,1,0)$: $10s-t-19=0$.
- Con $s=2t$: $19t=19$, así que $t=1$ y $s=2$, los dos dentro de su viga.
= Es posible: de $(1,3,-2)$ a $(4,-6,7)$.
! No comprobar que los puntos caen dentro de las vigas: la recta es infinita, la viga no.
# 3.26.4
Para la función $f(x)=\sqrt{x^2+3x}$, se pide:
a) (0,75 puntos) Determinar su dominio y estudiar su paridad.
b) (1 punto) Calcular los límites: $\displaystyle\lim_{x->-\infty}\frac{f(x)}x$ y $\displaystyle\lim_{x->-\infty}(f(x)+x)$
c) (0,75 puntos) Determinar la ecuación de la recta tangente a la gráfica de $f(x)$ para $x=1$.
~ Dominio, límites en menos infinito y tangente de una raíz | funciones limites derivadas
> Cuando $x$ va a $-\infty$, la raíz de $x^2$ es $-x$, no $x$. Ese signo decide los dos límites.
## a)
- Hace falta $x^2+3x=x(x+3)>=0$: fuera del intervalo $(-3,0)$.
- Para ser par o impar, el dominio tendría que ser simétrico. No lo es: $f(1)=2$ existe y $f(-1)$ no.
= Dominio $(-\infty,-3]\cup[0,+\infty)$; no es par ni impar.
## b)
- Si $x<0$, $\sqrt{x^2+3x}=-x\sqrt{1+\frac3x}$. Por eso $\frac{f(x)}x=-\sqrt{1+\frac3x}->-1$.
- El segundo es $\infty-\infty$; con el conjugado, $\frac{x^2+3x-x^2}{\sqrt{x^2+3x}-x}=\frac{3x}{-x\left(\sqrt{1+\frac3x}+1\right)}->\frac3{-2}$.
= $-1$ y $-\frac32$
## c)
- $f(1)=2$. $f'(x)=\frac{2x+3}{2\sqrt{x^2+3x}}$, así que $f'(1)=\frac54$.
- $y-2=\frac54(x-1)$.
= $y=\frac54x+\frac34$
! Escribir $\sqrt{x^2}=x$ con $x$ negativo.
%f 0 | sqrt(x^2+3*x) | | -7 4 -1 5.5
%f 2 | sqrt(x^2+3*x) | 1.25*x+0.75 | -1 4 -.8 6
# 3.26.5
Se considera la función
$$f(x)=\frac{x^3-x^2}{x^2+9}.$$
Calcule la primitiva $F(x)$ de $f(x)$ tal que $F(0)=\ln3$.
~ Primitiva de una función racional con condición | tecnicas-integracion integrales
> El numerador tiene más grado: primero se divide. Lo que queda se reparte entre un logaritmo y un arcotangente.
- La división da $\frac{x^3-x^2}{x^2+9}=x-1+\frac{-9x+9}{x^2+9}$.
- El logaritmo: $\int\frac{-9x}{x^2+9}\,dx=-\frac92\ln(x^2+9)$.
- El arcotangente: $\int\frac{9}{x^2+9}\,dx=3\arctan\frac x3$.
- $F(x)=\frac{x^2}2-x-\frac92\ln(x^2+9)+3\arctan\frac x3+C$.
- $F(0)=-\frac92\ln9+C=-9\ln3+C$. Se iguala a $\ln3$: $C=10\ln3$.
= $F(x)=\frac{x^2}2-x-\frac92\ln(x^2+9)+3\arctan\frac x3+10\ln3$
! Integrar $\frac9{x^2+9}$ como $9\arctan x$: falta dividir entre 3 dentro y fuera.
! Olvidar que $\ln9=2\ln3$.
# 4.9.3
En una empresa tecnológica internacional el 70 % de los empleados son europeos, una tercera parte de los empleados no europeos se dedica al desarrollo de *software*, labor a la que se dedican también tres de cada siete de los empleados europeos. Por el cincuenta aniversario la empresa elige al azar un empleado que será agraciado con un importante paquete de acciones de la empresa. Con estos datos se pide:
a) (1 punto) Calcular la probabilidad de que el empleado agraciado sea uno de los europeos que no realiza desarrollo de *software* en la empresa.
b) (1.5 puntos) En un segundo sorteo se toman al azar 10 empleados distintos y recibirán el mismo paquete de acciones, a repartir, si como mucho 2 de ellos desarrollan *software* para la empresa. Calcular la probabilidad de que la empresa tenga que dar este segundo paquete de acciones.
~ Árbol de probabilidades y binomial | condicionada binomial
> Un árbol: primero europeo o no, luego *software* o no. La probabilidad total de *software* es la $p$ de la binomial.
## a)
- $E$: europeo; $S$: *software*. $P(E)=0.7$ y $P(S|E)=\frac37$, así que $P(\overline S|E)=\frac47$.
- $P(E\cap\overline S)=0.7*\frac47$.
= $0.4$
## b)
- $P(S)=0.7*\frac37+0.3*\frac13=0.3+0.1=0.4$.
- $X$: los que hacen *software*, de 10. $X\sim B(10;\,0.4)$, suponiendo una empresa grande: elegir a uno casi no cambia el reparto.
- $P(X<=2)=0.6^{10}+10*0.4*0.6^9+45*0.4^2*0.6^8\approx0.0060+0.0403+0.1209$.
= $\approx0.1673$
! Usar $\frac37$ como probabilidad de *software* de toda la empresa: es solo la de los europeos.
# 4.9.4
Sean $A$ y $B$ dos sucesos en un espacio muestral, $\overline A$ y $\overline B$ los correspondientes sucesos complementarios. Se sabe que $P(A)=0.7$, $P(\overline B)=0.2$ y $P(\overline A\cap\overline B)=0.1$.
a) (0,5 puntos) Razone si $\overline A$ y $\overline B$ son dos sucesos independientes.
b) (1 punto) Calcule $P(A\cap B)$.
c) (1 punto) Calcule $P(\overline A|B)$.
~ Sucesos contrarios, independencia y condicionada | sucesos condicionada
> «Ni $A$ ni $B$» es lo contrario de «$A$ o $B$»: así se pasa de los contrarios a la unión.
## a)
- $P(\overline A)=0.3$, y $P(\overline A)*P(\overline B)=0.3*0.2=0.06$.
- No coincide con $P(\overline A\cap\overline B)=0.1$.
= No son independientes.
## b)
- $P(A\cup B)=1-P(\overline A\cap\overline B)=0.9$ y $P(B)=0.8$.
- $P(A\cap B)=0.7+0.8-0.9$.
= $P(A\cap B)=0.6$
## c)
- $P(\overline A\cap B)=P(B)-P(A\cap B)=0.8-0.6=0.2$.
- $P(\overline A|B)=\frac{0.2}{0.8}$.
= $P(\overline A|B)=0.25$
! Tomar $P(\overline A\cap\overline B)$ como $1-P(A\cap B)$: eso es lo contrario de la intersección.
# 1.26.7
Responda a una de las dos preguntas siguientes, a o b:
a) Sea el siguiente sistema de ecuaciones lineales dependiente del parámetro real $k$: $\M{k 1 1;k+1 1 -k;1 k+1 0}\M{x;y;z}-\M{0;k;2k}=\M{0;0;0}$. Se pide:
a.1) (1,5 puntos) Discutir el sistema en función de los valores de $k$.
a.2) (1 punto) Resolver el sistema para $k=0$.
b) Dada la matriz $A=\M{1 5;-1 -3}$, se pide:
b.1) (1,5 puntos) Hallar las matrices simétricas $B$ que verifiquen $BA=(A+A^2)B$.
b.2) (1 punto) Con la matriz $A_1=A$, se consideran las matrices $A_2=A_1^2+A_1$, $A_3=A_2^2+A_2$, $A_4=A_3^2+A_3$ y así sucesivamente. Hallar $A_{2025}$.
# 2.26.6
Responda a una de las dos preguntas siguientes, a o b:
a) Sean los puntos $A(1,1,2)$, $B(2,-1,0)$, $C(-2,0,3)$ y $D(2,-3,-1)$ y la recta:
$$r\equiv\frac{x-1}2=y+1=\frac z{-1}$$
a.1) (0,5 puntos) Compruebe que los puntos no son coplanarios y calcule el volumen del tetraedro determinado por ellos.
a.2) (1 punto) Calcule el área de la cara del tetraedro $ABCD$ determinada por los puntos $A$, $B$ y $C$ y la longitud de la altura del tetraedro que parte del vértice $D$.
a.3) (1 punto) Calcule la distancia entre la recta $r$ y la recta determinada por los puntos $B$ y $D$.
b) Dados los puntos $A(0,0,1)$ y $B(1,0,1)$, se pide:
b.1) (1 punto) Hallar una ecuación del plano paralelo al eje $OZ$ y que pasa por los puntos $A$ y $B$.
b.2) (1,5 puntos) Hallar una ecuación de una recta perpendicular al plano $z=1$ que diste una unidad tanto del punto $A$ como del punto $B$.
# 3.26.6
Un agricultor dispone de 120 metros de valla para delimitar una parcela con forma de pentágono. Los vértices del pentágono se nombrarán consecutivamente como $A$, $B$, $C$, $D$ y $E$. Se sabe que $A$, $B$, $D$ y $E$ forman un rectángulo, y que el punto $C$ se encuentra en el exterior de este rectángulo, formando un triángulo equilátero con los puntos $B$ y $D$.
¿A qué distancia del vértice $A$ el agricultor debe ubicar los vértices $B$ y $E$ si quiere que la parcela tenga la mayor área posible?
# 4.9.5 5.8.2
Responda a una de las dos preguntas siguientes, a o b:
a) En base a un estudio de los datos antropométricos de la población laboral española en hombres se considera que la masa, en kilogramos, de un individuo de esta población es una variable normal de media 75,67 y desviación típica 11,05. Se pide:
a.1) (0,75 puntos) Calcular la probabilidad de que un hombre de esta población elegido al azar tenga masa entre 60 y 80 kilogramos.
a.2) (0,75 puntos) Calcular la probabilidad de que un hombre de esta población elegido al azar tenga masa superior a 100 kilogramos.
a.3) (1 punto) Elegidos diez hombres distintos al azar en esta población calcular la probabilidad de que no más de uno supere los 100 kilogramos.
b) La probabilidad de que un corredor sufra una caída en un día con lluvia es de 0,08 y en un día seco es de 0,004. La probabilidad de que llueva y se caiga es de 0,032. Hoy un corredor ha salido. Se pide:
b.1) (1,25 puntos) Calcular la probabilidad de que vuelva a casa sin haberse caído.
b.2) (1.25 puntos) Hallar la probabilidad de que, sabiendo que se ha caído, no esté lloviendo.
# 1.26.1
Sea $\lambda$ un número real y considérense las matrices $A=\M{\lambda 1 \lambda;0 \lambda -1}$ y $B=\M{1 \lambda;0 -1;1 -\lambda}$. Se pide:
a) (0,5 puntos) Estudiar si existe algún valor de $\lambda$ para el cual la matriz $AB$ no tenga inversa.
b) (1 punto) Estudiar el rango de la matriz $BA$ en función del parámetro $\lambda$.
c) (1 punto) Para $\lambda=1$, discutir el sistema $(A^tA)\M{x;y;z}=\M{a^2;a^2;2a}$, según los valores de $a$.
# 1.26.2
Se tienen garrafas de tres tamaños diferentes para llenar un aljibe. Con seis garrafas pequeñas y 2 L se llenan exactamente una garrafa mediana y una grande. Con dos garrafas grandes llenamos dos medianas, una pequeña y sobra 1 L. El aljibe se llena al completo bien con catorce garrafas pequeñas más seis medianas, bien con cinco medianas junto con cinco grandes. Se pide calcular la capacidad de cada tipo de garrafa y, una vez conocidas estas, la del aljibe.
# 2.26.1
Sean los puntos $A(0,0,0)$ y $B(1,1,1)$, y la recta $r\equiv(x,y,z)=(\lambda,\lambda,\lambda+1)$, $\lambda\in\mathbb{R}$.
a) (1 punto) Halle una ecuación del plano respecto del cual los puntos $A$ y $B$ son simétricos.
b) (1 punto) Halle una ecuación del plano que contiene a la recta $r$ y pasa por el punto $B$.
c) (0,5 puntos) Halle una ecuación de una recta que sea paralela a $r$ y pase por $A$.
# 2.26.2
Dados los tres planos $\pi_1:-2x-2y+z=0$; $\pi_2:-2x+y-2z=0$ y $\pi_3:x-2y-2z=0$, se pide:
a) (1 punto) Determinar el ángulo que forman los planos dos a dos. Determinar la intersección de los tres planos.
b) (1,5 puntos) Determinar el punto $P$ en el espacio del que se sabe que su proyección ortogonal sobre $\pi_1$ es el punto $Q_1(1/3,4/3,10/3)$ y que su proyección ortogonal sobre $\pi_2$ es el punto $Q_2(-1/3,8/3,5/3)$. Determinar la proyección ortogonal $Q_3$ del punto $P$ sobre el plano $\pi_3$.
# 3.26.1
Sea la función $f(x)=\begin{cases}x^2-6x+11&\text{si }x<2\\\sqrt{5x-1}&\text{si }x>=2\end{cases}$.
a) (0,5 puntos) Estudie la continuidad de la función en $\mathbb{R}$.
b) (1 punto) Estudie los extremos relativos de la función en el intervalo $(1,3)$.
c) (1 punto) Calcule el área encerrada por la función y el eje $OX$ entre $x=1$ y $x=3$.
# 3.26.2
% revisado: el original pone «(0,75 punto) (0.5 puntos)» en el a); para sumar 2,5 son 0,5
Dada la función $f(x)=\sin\left(\dfrac{\pi}{2}x\right)$, se pide:
a) (0,5 puntos) Estudiar la paridad de la función $g(x)=f(xf(x))$
b) (1 punto) Calcular $\displaystyle\lim_{x->0}\frac{\sqrt{4+3f(x)}-2}x$.
c) (1 punto) Calcular $\displaystyle\int_0^1xf(x)\,dx$.
# 5.8.1
Según los datos de la Comunidad de Madrid, en la temporada 2021-2022 la cobertura de la vacuna de la gripe entre mayores de 65 años fue de un 73,2 %.
a) (1,5 puntos) Ante una situación de brote epidémico, las autoridades deciden restringir aquellas reuniones en las que la probabilidad de que haya más de una persona no vacunada sea mayor de 0,5. Suponiendo que los asistentes a una reunión suponen una muestra aleatoria, ¿se deberían restringir las reuniones de 5 personas mayores de 65 años? ¿Y las reuniones de 7 personas mayores de 65 años?
b) (1 punto) Se toma una muestra aleatoria de 500 personas mayores de 65 años. Calcule, aproximando por la distribución normal adecuada, la probabilidad de que al menos 350 de ellos estén vacunados contra la gripe.
# 1.26.3
En el baloncesto existen canastas que valen un punto, otras que valen dos y otras que valen tres puntos. Calcule el número de lanzamientos de uno, de dos y de tres puntos que realizó un equipo en un partido sabiendo que:
* El equipo anotó 80 puntos con un acierto del 80 % en tiros de uno, del 50 % en tiros de dos y del 40 % en tiros de tres.
* La tercera parte del número de lanzamientos de dos fue igual a la quinta parte del resto de lanzamientos.
* El doble del número de lanzamientos de tres es menor en cinco unidades al resto de lanzamientos.
# 1.26.4
Sean la matriz $A=\M{4 1 0;2 3 0;3 2 2}$ e $I$ la matriz identidad de orden 3. Se pide:
a) (1,25 puntos) Calcular el polinomio $P(\lambda)=\det(A-\lambda I)$ y hallar las raíces reales del polinomio.
b) (1,25 puntos) Para $\lambda=5$, calcular un vector no nulo $\vec v=\M{x;y;z}$ que satisfaga que
$$(A-\lambda I)*\vec v=\vec 0$$
# 2.26.3
Dados la recta $r\equiv\dfrac{x-1}2=\dfrac y0=\dfrac{z-2}1$ y el plano $\pi\equiv x+2y-3z=1$, se pide:
a) (0,75 puntos) Hallar una ecuación del plano que contiene a $r$ y es perpendicular a $\pi$.
b) (0,75 puntos) Hallar una ecuación de la recta contenida en $\pi$ que corta perpendicularmente a $r$.
c) (1 punto) Calcular los puntos de la recta $r$ cuya distancia al plano $\pi$ es $\sqrt{14}$.
# 2.26.4
Sean el punto $P(0,1,1)$ y el plano $\pi:x+y=2$. Se pide:
a) (0,5 puntos) Hallar la distancia del punto $P$ al plano $\pi$.
b) (1 punto) Determinar el punto $Q$ del plano $\pi$ cuya distancia a $P$ es igual que la distancia de $P$ a $\pi$.
c) (1 punto) Hallar el área del triángulo formado por $P$ y los puntos de corte del plano $\pi$ con los ejes coordenados.
# 3.26.3
Un muro rectangular de la biblioteca pública del barrio se va a pintar con la ayuda de unos grafiteros. La dimensión del muro es de 3 metros de alto y 12 metros de largo. Colocando la esquina inferior izquierda del muro en el origen de coordenadas, se va a utilizar la curva $f(x)=\cos\left(\dfrac{\pi x}9\right)+2$ para diferenciar dos regiones del muro que serán pintadas con dos colores distintos. Se sabe que con un bote de spray se pueden pintar 3 metros cuadrados de superficie.
a) (0,75 puntos) Halle el valor máximo y el valor mínimo de la función $f(x)$ en el intervalo $[0,12]$. ¿Está la curva en este intervalo $[0,12]$ contenida completamente en el muro?
b) (1,25 puntos) Halle el área que tienen que pintar de cada color.
c) (0,5 puntos) ¿Cuántos botes de spray se tienen que comprar como mínimo para pintar toda el área bajo la curva $f(x)$?
# 4.9.1
Sea $E=\{2,3,5,7,11,13,17,19\}$ un espacio muestral y $P$ una medida de probabilidad en $E$ definida por: $P(7)=P(3)=\dfrac14$ y con el resto de sucesos elementales equiprobables.
Se consideran los sucesos $A=\{7,11,13,19\}$, $B=\{2,5,7,13,17\}$ y $C=\{3,5,7,11,13\}$. Se pide calcular:
a) (1,25 puntos) $P((\overline{A-C})\cap B)$.
b) (1,25 puntos) $P((A\cap B)|\overline C)$.
# 4.9.2
Entre los ciudadanos de 14 años o más de cierto país, el 20 % de la población tiene entre 14 y 24 años, el 50 % entre 25 y 64 y el resto más de 64 años. Según datos recogidos por el ministerio de cultura de ese país, el 74 % de sus ciudadanos de entre 14 y 24 es lector habitual, mientras que el porcentaje decrece hasta el 65,8 % entre los de 25 a 64 y al 53,7 % entre los mayores de 64. Elegido un ciudadano al azar del país en cuestión de 14 años o más, se pide:
a) (1,25 puntos) Calcular la probabilidad de que sea lector habitual.
b) (1,25 puntos) Si no es lector habitual, calcular la probabilidad de que tenga entre 25 y 64 años.
`);
