PAU('mat', String.raw`
# 1.21.7
Sea $A$ una matriz de tamaño $3\times4$ tal que sus dos primeras filas son $(1,1,1,1)$ y $(1,2,3,4)$, y sin ningún cero en la tercera fila. En cada uno de los apartados siguientes, se pide poner un ejemplo de matriz $A$ que verifique la condición pedida, **justificándolo apropiadamente**:
a) (0,5 puntos) La tercera fila de $A$ es combinación lineal de las dos primeras.
b) (0,5 puntos) Las tres filas de $A$ son linealmente independientes.
c) (0,5 puntos) $A$ es la matriz ampliada de un sistema compatible determinado.
d) (0,5 puntos) $A$ es la matriz ampliada de un sistema compatible indeterminado.
e) (0,5 puntos) $A$ es la matriz ampliada de un sistema incompatible.
~ Inventar la tercera fila | rango discusion
> Hay muchas respuestas correctas. Lo que puntúa es decir por qué la fila elegida cumple lo pedido.
## a)
- Basta con sumar las dos primeras.
= Por ejemplo, tercera fila $(2,3,4,5)$
## b)
- Con $(1,1,1,2)$: $F_2-F_1=(0,1,2,3)$ y $F_3-F_1=(0,0,0,1)$. Queda escalonada con tres filas no nulas: rango 3.
= Por ejemplo, tercera fila $(1,1,1,2)$
## c)
- Con $(1,1,2,1)$, los coeficientes dan $\D{1 1 1;1 2 3;1 1 2}=1\neq0$: rango 3, igual que la ampliada y que el número de incógnitas.
= Por ejemplo, tercera fila $(1,1,2,1)$
## d)
- Vale la de a): la tercera ecuación es la suma de las otras dos y sobra. Rango 2 en las dos matrices, con 3 incógnitas.
= Por ejemplo, tercera fila $(2,3,4,5)$
## e)
- Vale la de b): la primera ecuación dice $x+y+z=1$ y la tercera, $x+y+z=2$. No pueden cumplirse a la vez.
= Por ejemplo, tercera fila $(1,1,1,2)$
! Poner un ejemplo sin justificar, o con algún cero en la tercera fila.
# 2.21.7
Dados el punto $P(3,3,0)$ y la recta $r\equiv\dfrac{x-2}{-1}=\dfrac y1=\dfrac{z+1}0$, se pide:
a) (0,75 puntos) Escribir la ecuación del plano que contiene al punto $P$ y a la recta $r$.
b) (1 punto) Calcular el punto simétrico de $P$ respecto de $r$.
c) (0,75 puntos) Hallar dos puntos $A$ y $B$ de $r$ tales que el triángulo $ABP$ sea rectángulo, tenga área $\dfrac3{\sqrt2}$ y el ángulo recto en $A$.
~ Punto y recta: plano, simétrico y triángulo | planos proyecciones areas-volumenes
> El pie de la perpendicular desde $P$ sirve dos veces: para el simétrico y como vértice $A$ del triángulo.
## a)
- $r$ pasa por $R(2,0,-1)$ con dirección $\vec v=(-1,1,0)$. $\vec{RP}=(1,3,1)$.
- $\vec v\times\vec{RP}=(1,1,-4)$.
= $x+y-4z=6$
## b)
- Punto de $r$: $(2-t,t,-1)$. El vector desde $P$ es $(-1-t,\,t-3,\,-1)$, y por $\vec v$ da $2t-2=0$: $t=1$.
- El pie es $M(1,1,-1)$ y el simétrico, $2M-P$.
= $P'(-1,-1,-2)$
## c)
- Si el ángulo recto está en $A$, $PA$ es perpendicular a $r$: $A=M(1,1,-1)$. $|\vec{PA}|=|(-2,-2,-1)|=3$.
- Área: $\frac{3*|AB|}2=\frac3{\sqrt2}$, luego $|AB|=\sqrt2$, justo el módulo de $\vec v$.
- $B=A\pm\vec v$.
= $A(1,1,-1)$ y $B(0,2,-1)$; también vale $B(2,0,-1)$.
! Olvidar el $\frac12$ del área del triángulo.
# 3.21.7
Dada la función $f(x)=\begin{cases}\dfrac{x-1}{x^2-1}&\text{si }x<1,\ x\neq-1\\\dfrac{x^2+1}{4x}&\text{si }x>=1\end{cases}$, se pide:
a) (0,5 puntos) Calcular $f(0)$ y $(f\circ f)(0)$.
b) (1,25 puntos) Estudiar la continuidad y derivabilidad de $f(x)$ en $x=1$ y determinar si en dicho punto existe un extremo relativo.
c) (0,75 puntos) Estudiar sus asíntotas.
~ Dos racionales unidas: extremo sin derivada | continuidad derivabilidad monotonia limites
> El primer trozo se simplifica a $\frac1{x+1}$. Con eso, todo lo demás es corto.
## a)
- $f(0)=\frac{-1}{-1}=1$ y $(f\circ f)(0)=f(1)=\frac24$.
= $f(0)=1$ y $(f\circ f)(0)=\frac12$
## b)
- Por la izquierda, $\frac1{x+1}->\frac12$, que es $f(1)$: continua.
- Derivadas: $-\frac1{(x+1)^2}->-\frac14$ por la izquierda y $\frac14-\frac1{4x^2}->0$ por la derecha. No coinciden.
- A la izquierda de 1, $f'<0$; a la derecha, $\frac14-\frac1{4x^2}>0$. Pasa de decrecer a crecer.
= Continua, no derivable, con un mínimo relativo en $\left(1,\frac12\right)$.
## c)
- En $x=-1$, $\frac1{x+1}$ tiende a infinito. En $x=0$ no pasa nada: ahí manda el primer trozo.
- Hacia $-\infty$, $\frac1{x+1}->0$. Hacia $+\infty$, $\frac{x^2+1}{4x}=\frac x4+\frac1{4x}$.
= Vertical $x=-1$; horizontal $y=0$ hacia $-\infty$; oblicua $y=\frac x4$ hacia $+\infty$.
! Descartar el extremo porque no hay derivada: se decide con el signo de $f'$ a cada lado.
%f 0 | 1/(x+1) ; -30 ; 1 & x/4+1/(4*x) ; 1 ; 60 | | -6 8 -4 4
# 4.4.4
Se tienen tres urnas $A$, $B$ y $C$. La urna $A$ contiene 4 bolas rojas y 2 negras, la urna $B$ contiene 3 bolas de cada color y la urna $C$ contiene 6 bolas negras. Se elige una urna al azar y se extraen de ella dos bolas de manera consecutiva y sin reemplazamiento. Se pide:
a) (1 punto) Calcular la probabilidad de que la primera bola extraída sea roja.
b) (1 punto) Calcular la probabilidad de que la primera bola extraída sea roja y la segunda sea negra.
c) (0,5 puntos) Sabiendo que la primera bola extraída es roja, calcular la probabilidad de que la segunda sea negra.
~ Tres urnas y dos bolas | bayes condicionada
> El árbol tiene tres pisos: la urna, la primera bola y la segunda. La urna $C$ no aporta ninguna roja.
## a)
- $\frac13*\frac46+\frac13*\frac36+\frac13*0$.
= $\frac7{18}\approx0.3889$
## b)
- $\frac13*\frac46*\frac25+\frac13*\frac36*\frac35=\frac13*\frac{17}{30}$.
= $\frac{17}{90}\approx0.1889$
## c)
- $\frac{P(R_1\cap N_2)}{P(R_1)}=\frac{17/90}{7/18}$.
= $\frac{17}{35}\approx0.4857$
! Volver a elegir urna para la segunda bola: las dos salen de la misma.
# 1.21.8
Sean las matrices $A=\M{0 -1 2;2 1 -1;1 0 1}$, $I=\M{1 0 0;0 1 0;0 0 1}$, $B=\M{2 -1;1 0;0 1}$. Se pide:
a) (1 punto) Calcular, si es posible, la inversa de la matriz $A$.
b) (0,5 puntos) Calcular la matriz $C=A^2-2I$.
c) (1 punto) Calcular el determinante de la matriz $D=ABB^t$ (donde $B^t$ denota la matriz traspuesta de $B$).
~ Inversa, cuadrado y un determinante sin cuentas | inversa matrices rango determinantes
> En c), $BB^t$ es $3\times3$ pero sale de una matriz con solo dos columnas: su rango no puede pasar de 2.
## a)
- $|A|=3-2=1\neq0$: tiene inversa.
- La traspuesta de los adjuntos, entre 1.
= $A^{-1}=\M{1 1 -1;-3 -2 4;-1 -1 2}$
## b)
- $A^2=\M{0 -1 3;1 -1 2;1 -1 3}$ y se resta 2 en la diagonal.
= $C=\M{-2 -1 3;1 -3 2;1 -1 1}$
## c)
- $|D|=|A|*|BB^t|$. El rango de $BB^t$ es como mucho 2, así que $|BB^t|=0$.
- Con las cuentas: $BB^t=\M{5 2 -1;2 1 0;-1 0 1}$, de determinante $5-4-1=0$.
= $|D|=0$
! Escribir $|D|=|A||B||B^t|$: $B$ no es cuadrada y no tiene determinante.
# 2.21.8
Del paralelogramo $ABCD$, se conocen los vértices consecutivos $A(1,0,-1)$, $B(2,1,0)$ y $C(4,3,-2)$. Se pide:
a) (1 punto) Calcular una ecuación de la recta que pasa por el punto medio del segmento $AC$ y es perpendicular a los segmentos $AC$ y $BC$.
b) (1 punto) Hallar las coordenadas del vértice $D$ y el área del paralelogramo resultante.
c) (0,5 puntos) Calcular el coseno del ángulo que forman los vectores $\vec{AB}$ y $\vec{AC}$.
~ Un paralelogramo en el espacio | vectores areas-volumenes rectas productos
> «Consecutivos» importa: $D$ está enfrente de $B$, no de $A$ ni de $C$.
## a)
- Punto medio: $\left(\frac52,\frac32,-\frac32\right)$. $\vec{AC}=(3,3,-1)$ y $\vec{BC}=(2,2,-2)$.
- $(3,3,-1)\times(1,1,-1)=(-2,2,0)$, dirección $(1,-1,0)$.
= $(x,y,z)=\left(\frac52+\lambda,\,\frac32-\lambda,\,-\frac32\right)$
## b)
- $D=A+C-B=(3,2,-3)$.
- $\vec{AB}\times\vec{BC}=(1,1,1)\times(2,2,-2)=(-4,4,0)$.
= $D(3,2,-3)$ y área $=4\sqrt2\approx5.66$ u²
## c)
- $\vec{AB}*\vec{AC}=3+3-1=5$, con módulos $\sqrt3$ y $\sqrt{19}$.
= $\cos\alpha=\frac5{\sqrt{57}}\approx0.662$
! Dividir entre 2 el producto vectorial: eso es el triángulo, no el paralelogramo.
# 4.4.1
Dados dos sucesos $A$ y $B$, se conocen las siguientes probabilidades: $P(A\cup B)=0.55$, $P(\overline A\cup\overline B)=0.90$ y $P(B|A)=0.25$. Se pide:
a) (2 puntos) Calcular $P(A\cap B)$, $P(A)$, $P(B)$ y $P(B|\overline A)$.
b) (0,5 puntos) Deducir de manera razonada si los sucesos $A$ y $B$ son independientes.
~ Cuatro probabilidades encadenadas | sucesos condicionada
> Cada dato abre el siguiente: de $\overline A\cup\overline B$ sale la intersección; con ella, $P(A)$; y con la unión, $P(B)$.
## a)
- $P(A\cap B)=1-0.90=0.10$.
- $P(A)=\frac{P(A\cap B)}{P(B|A)}=\frac{0.10}{0.25}=0.4$.
- $P(B)=0.55-0.4+0.10=0.25$.
- $P(B|\overline A)=\frac{P(B)-P(A\cap B)}{1-P(A)}=\frac{0.15}{0.6}$.
= $0.10$, $0.4$, $0.25$ y $0.25$, en ese orden.
## b)
- $P(B|A)=0.25=P(B)$: saber que ha pasado $A$ no cambia nada.
= Son independientes.
! Tomar $0.90$ como $1-P(A\cup B)$: es $1-P(A\cap B)$.
# 3.21.8
La potencia generada por una pila viene dada por la expresión $P(t)=25te^{-t^2/4}$, donde $t>0$ es el tiempo de funcionamiento.
a) (0,5 puntos) Calcular hacia qué valor tiende la potencia generada por la pila si se deja en funcionamiento indefinidamente.
b) (0,75 puntos) Determinar la potencia máxima que genera la pila y el instante en el que se alcanza.
c) (1,25 puntos) La energía total generada por la pila hasta el instante $t$, $E(t)$, se relaciona con la potencia mediante $E'(t)=P(t)$, con $E(0)=0$. Calcular la energía producida por la pila entre el instante $t=0$ y el instante $t=2$.
~ La potencia de una pila | limites optimizacion integrales
> La energía es la integral de la potencia, y esta tiene al lado casi la derivada del exponente.
## a)
- $\lim_{t->\infty}\frac{25t}{e^{t^2/4}}$ es $\frac\infty\infty$. L'Hôpital: $\lim\frac{25}{\frac t2e^{t^2/4}}=0$.
= Tiende a 0: la pila se agota.
## b)
- $P'(t)=25e^{-t^2/4}\left(1-\frac{t^2}2\right)=0$ da $t=\sqrt2$.
- Antes crece y después decrece: es un máximo. $P(\sqrt2)=25\sqrt2\,e^{-1/2}$.
= Máxima en $t=\sqrt2$, con potencia $\frac{25\sqrt2}{\sqrt e}\approx21.44$.
## c)
- $E(t)=\int25te^{-t^2/4}\,dt=-50e^{-t^2/4}+C$. Con $E(0)=0$, $C=50$.
- $E(2)=50-50e^{-1}$.
= $50\left(1-\frac1e\right)\approx31.61$
! Derivar solo la exponencial y olvidar que $P(t)$ es un producto.
%f 1 | 25*x*exp(-x^2/4) ; 0 ; 30 | | -.8 7 -3 25
# 5.3.4
En un experimento aleatorio hay dos sucesos independientes $X$, $Y$. Sabemos que $P(X)=0.4$ y que $P(X\cap\overline Y)=0.08$ (donde $\overline Y$ es el suceso complementario de $Y$). Se pide:
a) (1 punto) Calcular $P(Y)$.
b) (0,5 puntos) Calcular $P(X\cup Y)$.
c) (1 punto) Si $X$ es un resultado no deseado, de manera que consideramos que el experimento es un éxito cuando NO sucede $X$, y repetimos el experimento en 8 ocasiones, hallar la probabilidad de haber tenido éxito al menos 2 veces.
~ Independientes y repetidos | sucesos binomial
> Si $X$ e $Y$ son independientes, también lo son $X$ e $\overline Y$: la intersección es un producto.
## a)
- $P(X)*P(\overline Y)=0.08$, luego $P(\overline Y)=\frac{0.08}{0.4}=0.2$.
= $P(Y)=0.8$
## b)
- $1-P(\overline X)*P(\overline Y)=1-0.6*0.2$.
= $0.88$
## c)
- Éxitos $\sim B(8,\,0.6)$. Se quitan 0 y 1: $0.4^8+8*0.6*0.4^7\approx0.0007+0.0079$.
= $\approx0.9915$
! Usar $p=0.4$: esa es la probabilidad de fracaso.
# 1.21.1
Se quiere construir un invernadero para el cultivo de semillas con ambiente controlado de temperatura, humedad y composición del aire. El aire que hay que suministrar debe contener un 78 % de nitrógeno, un 21 % de oxígeno y un 1 % de argón.
a) (0,5 puntos) Si la capacidad del invernadero es 2000 litros, determine cuántos litros de nitrógeno, cuántos de oxígeno y cuántos de argón son necesarios.
b) (2 puntos) Para suministrar el aire se dispone de tres mezclas gaseosas $A$, $B$ y $C$, cuya composición se expresa en la tabla adjunta. Obtenga la cantidad que hay que utilizar de cada mezcla para llenar el invernadero de aire con la composición requerida.
[tabla Mezcla ; Nitrógeno ; Oxígeno ; Argón | A ; 80 % ; 20 % ; 0 % | B ; 70 % ; 20 % ; 10 % | C ; 60 % ; 40 % ; 0 %]
~ El aire de un invernadero | planteamiento sistemas
> Una ecuación por gas: lo que aporta cada mezcla tiene que sumar lo calculado en a). El argón solo está en $B$, así que se empieza por ahí.
## a)
- $0.78*2000$, $0.21*2000$ y $0.01*2000$.
= 1560 litros de nitrógeno, 420 de oxígeno y 20 de argón.
## b)
- $x$, $y$, $z$: litros de $A$, $B$ y $C$. Argón: $0.1y=20$, $y=200$.
- Nitrógeno: $0.8x+0.6z=1560-140=1420$. Oxígeno: $0.2x+0.4z=420-40=380$.
- De la segunda, $x=1900-2z$; en la primera, $1520-z=1420$ y $z=100$.
= 1700 litros de $A$, 200 de $B$ y 100 de $C$.
! Repartir los 2000 litros en partes iguales: los porcentajes son de cada mezcla, no del total.
# 2.21.1
Dadas las rectas $r_1:\begin{cases}x=z-1\\y=2-3z\end{cases}$ y $r_2:\begin{cases}x=4+5z\\y=4z-3\end{cases}$, se pide:
a) (1,5 puntos) Estudiar su posición relativa y hallar la distancia entre ellas.
b) (1 punto) Hallar el punto de corte entre la recta $r_2$ y el plano que contiene a $r_1$ y pasa por el origen de coordenadas.
~ Rectas que se cruzan y corte con un plano | posiciones distancias planos
> Las dos vienen casi en paramétricas: $z$ hace de parámetro.
## a)
- $r_1$: $P_1(-1,2,0)$ y $\vec u=(1,-3,1)$. $r_2$: $P_2(4,-3,0)$ y $\vec v=(5,4,1)$.
- $\vec{P_1P_2}=(5,-5,0)$ y $\D{1 -3 1;5 4 1;5 -5 0}=-55\neq0$: se cruzan.
- $\vec u\times\vec v=(-7,4,19)$, de módulo $\sqrt{426}$.
= Se cruzan, a distancia $\frac{55}{\sqrt{426}}\approx2.66$
## b)
- Normal: $\vec u\times\vec{OP_1}=(-2,-1,-1)$. El plano es $2x+y+z=0$.
- Con $r_2$: $2(4+5z)+(4z-3)+z=5+15z=0$, $z=-\frac13$.
= $\left(\frac73,\,-\frac{13}3,\,-\frac13\right)$
! Decir que son paralelas o se cortan sin mirar el determinante.
# 3.21.1
Dada la función $f(x)=e^{3x-2}$, se pide:
a) (1 punto) Determinar el punto en el que la tangente a la curva $y=f(x)$ tiene pendiente igual a $\dfrac3e$ y escribir la ecuación de esta recta tangente.
b) (0,5 puntos) Calcular $\displaystyle\lim_{x->2/3}\frac{1-f(x)}{6x-4}$.
c) (1 punto) Calcular el área de la superficie acotada por la curva $y=f(x)$ y las rectas $x=0$, $y=1$.
~ Una exponencial: tangente, límite y área | derivadas limites areas
> $e^{3x-2}$ vale 1 justo cuando $x=\frac23$: ese punto aparece en b) y en c).
## a)
- $f'(x)=3e^{3x-2}=3e^{-1}$, luego $3x-2=-1$ y $x=\frac13$. $f\left(\frac13\right)=\frac1e$.
- $y-\frac1e=\frac3e\left(x-\frac13\right)$.
= Punto $\left(\frac13,\frac1e\right)$ y recta $y=\frac3ex$.
## b)
- Es $\frac00$. L'Hôpital: $\lim\frac{-3e^{3x-2}}6=\frac{-3}6$.
= $-\frac12$
## c)
- La curva llega a $y=1$ en $x=\frac23$ y antes va por debajo.
- $\int_0^{2/3}(1-e^{3x-2})\,dx=\left[x-\frac{e^{3x-2}}3\right]_0^{2/3}=\frac23-\frac13+\frac{e^{-2}}3$.
= Área $=\frac{1+e^{-2}}3\approx0.378$ u²
! Integrar $f(x)$ en vez de $1-f(x)$: la región está entre la curva y la recta $y=1$.
%f 0 | exp(3*x-2) | 3*x/exp(1) | -.9 1.4 -.6 2.2
%f 2 | exp(3*x-2) | 1 | -.9 1.4 -.4 2.2
%area 2 0 2/3 -(1+exp(-2))/3
# 1.21.2
Dadas las matrices $A=\M{1 2+t;5 10+3t;-1 -2}$, $X=\M{x;y}$, $B=\M{3;9;3t+3}$, se pide:
a) (1 punto) Calcular el rango de la matriz $A$ en función del parámetro $t$.
b) (1,5 puntos) Resolver el sistema $AX=B$, para los valores de $t$ que lo hagan compatible y determinado.
~ Tres ecuaciones con dos incógnitas | rango discusion sistemas
> Hay más ecuaciones que incógnitas: para que haya solución, el determinante de la ampliada tiene que ser cero.
## a)
- Menores de orden 2: $\D{1 2+t;5 10+3t}=-2t$, $\D{1 2+t;-1 -2}=t$ y $\D{5 10+3t;-1 -2}=3t$.
= Rango 2 si $t\neq0$ y rango 1 si $t=0$.
## b)
- $|A|B|=\D{1 2+t 3;5 10+3t 9;-1 -2 3t+3}=-6t(t+1)$.
- Si $t=0$, $A$ tiene rango 1 y la ampliada, 2: incompatible. Si $t\neq0$ y $t\neq-1$, la ampliada tiene rango 3: incompatible.
- Con $t=-1$: $x+y=3$, $5x+7y=9$, $-x-2y=0$. De la última, $x=-2y$; en la primera, $y=-3$.
= Solo para $t=-1$: $x=6$, $y=-3$.
! Resolver con dos ecuaciones y no comprobar la tercera.
# 2.21.2
Dados los puntos $A(1,1,-2)$, $B(3,-1,4)$ y la recta $r:\begin{cases}x=1+3\lambda\\y=-2+5\lambda\\z=3\end{cases}$, se pide:
a) (1,5 puntos) Calcular el área del triángulo $OPQ$, siendo $O(0,0,0)$, $P$ el punto medio del segmento $AB$ y $Q$ la intersección de la recta que pasa por $A$ y $B$ y el plano $\pi:z=7$.
b) (0,5 puntos) Hallar la ecuación del plano que pasa por $A$ y es perpendicular a la recta $r$.
c) (0,5 puntos) Calcular el coseno del ángulo que forman la recta $r$ y la recta que pasa por $A$ y $B$.
~ Área de un triángulo, plano y ángulo | areas-volumenes planos angulos
> El origen es un vértice: los vectores del triángulo son las propias coordenadas de $P$ y $Q$.
## a)
- $P(2,0,1)$. La recta $AB$ es $(1+t,1-t,-2+3t)$ y $z=7$ da $t=3$: $Q(4,-2,7)$.
- $\vec{OP}\times\vec{OQ}=(2,-10,-4)$, de módulo $\sqrt{120}=2\sqrt{30}$.
= Área $=\sqrt{30}\approx5.48$ u²
## b)
- Normal $(3,5,0)$, pasa por $A$: $3+5=8$.
= $3x+5y-8=0$
## c)
- $(3,5,0)*(1,-1,3)=-2$, con módulos $\sqrt{34}$ y $\sqrt{11}$. Entre rectas se toma el valor absoluto.
= $\cos\alpha=\frac2{\sqrt{374}}\approx0.103$
! Dar un coseno negativo: el ángulo entre dos rectas es siempre agudo o recto.
# 3.21.2
Dada la función $f(x)=\dfrac3{x+1}$, se pide:
a) (1 punto) Calcular el área del triángulo formado por los ejes de coordenadas y la recta tangente a la curva $y=f(x)$ en $x=2$.
b) (0,75 puntos) Determinar las posibles asíntotas de la curva $y=f(x)$ y estudiar los intervalos de crecimiento y decrecimiento de $f(x)$.
c) (0,75 puntos) Calcular $\displaystyle\int_0^2xf(x)\,dx$.
~ Una hipérbola: tangente, asíntotas e integral | derivadas limites monotonia tecnicas-integracion
> El triángulo es rectángulo: sus catetos son los cortes de la tangente con los ejes.
## a)
- $f(2)=1$ y $f'(x)=-\frac3{(x+1)^2}$, $f'(2)=-\frac13$. Tangente: $y=-\frac x3+\frac53$.
- Corta a los ejes en $(5,0)$ y $\left(0,\frac53\right)$. Área: $\frac12*5*\frac53$.
= $\frac{25}6\approx4.17$ u²
## b)
- En $x=-1$ el denominador se anula. En el infinito, $f(x)->0$. $f'(x)<0$ siempre.
= Asíntotas $x=-1$ e $y=0$; decrece en $(-\infty,-1)$ y en $(-1,+\infty)$.
## c)
- $\frac{3x}{x+1}=3-\frac3{x+1}$. Integral: $\left[3x-3\ln|x+1|\right]_0^2$.
= $6-3\ln3\approx2.70$
! Decir que decrece en todo $\mathbb{R}$: hay que separar los dos trozos del dominio.
%f 0 | 3/(x+1) ; -1 ; 60 | -x/3+5/3 | -1.6 6.5 -1.2 5
# 5.3.1
En cierta ciudad se estima que la temperatura máxima de cada día, en el mes de junio, sigue una distribución normal de media 30 °C y varianza 25. Se pide:
a) (0,75 puntos) Calcular la probabilidad de que un día cualquiera del mes la temperatura máxima esté entre 28 °C y 32 °C.
b) (1 punto) Calcular el número esperado de días del mes con máxima superior a 36 °C.
c) (0,75 puntos) Determinar la temperatura máxima alcanzada el día 10 de junio, sabiendo que dicha temperatura fue superada exactamente el 50 % de los días del mes.
~ Las máximas de junio | normal binomial
> El dato es la varianza, 25: la desviación típica es 5.
## a)
- $P(28<X<32)=P(-0.4<Z<0.4)=2*0.6554-1$.
= $0.3108$
## b)
- $P(X>36)=P(Z>1.2)=1-0.8849=0.1151$.
- Junio tiene 30 días: el número esperado es $30*0.1151$.
= $\approx3.45$ días
## c)
- La normal es simétrica: el valor que deja la mitad por encima es la media.
= 30 °C
! Tipificar dividiendo entre 25.
# 1.21.3
Se considera el siguiente sistema de ecuaciones dependientes del parámetro real $a$:
$$\begin{cases}x+ay+z=a+1\\-ax+y-z=2a\\-y+z=a\end{cases}$$
Se pide:
a) (2 puntos) Discutir el sistema según los diferentes valores de $a$.
b) (0,5 puntos) Resolver el sistema para $a=0$.
~ Discusión con parámetro | discusion sistemas
> El determinante es $a(a+1)$. En cada valor que lo anula se sustituye y se miran las ecuaciones.
## a)
- $|A|=\D{1 a 1;-a 1 -1;0 -1 1}=a^2+a$.
- Si $a=0$: $x+z=1$, $y-z=0$ y $-y+z=0$. La tercera repite la segunda: rango 2 en las dos matrices.
- Si $a=-1$: $x-y+z=0$, $x+y-z=-2$ y $-y+z=-1$. Las dos primeras, sumadas, dan $x=-1$ y entonces $-y+z=1$. Se contradice con la tercera.
= Determinado si $a\neq0$ y $a\neq-1$; indeterminado si $a=0$; incompatible si $a=-1$.
## b)
- $y=z$ y $x=1-z$.
= $x=1-\lambda$, $y=\lambda$, $z=\lambda$
! Decir que con $a=0$ no hay solución porque el determinante es cero.
# 2.21.3
Dadas las rectas $r:\begin{cases}x-y=2\\3x-z=-1\end{cases}$ y $s:\begin{cases}x=-1+2\lambda\\y=-4-\lambda\\z=\lambda\end{cases}$, se pide:
a) (1 punto) Calcular la posición relativa de las rectas $r$ y $s$.
b) (0,5 puntos) Hallar la ecuación del plano perpendicular a la recta $r$ y que pasa por el punto $P(2,-1,5)$.
c) (1 punto) Encontrar la ecuación del plano paralelo a la recta $r$ que contiene a la recta $s$.
~ Dos rectas y dos planos | posiciones planos rectas
> El producto vectorial de las dos direcciones decide la posición en a) y es el normal del plano de c).
## a)
- $r$: $(t,\,t-2,\,3t+1)$, con $R(0,-2,1)$ y $\vec u=(1,1,3)$. $s$: $S(-1,-4,0)$ y $\vec v=(2,-1,1)$.
- $\vec u\times\vec v=(4,5,-3)$ y $\vec{RS}=(-1,-2,-1)$: el producto mixto es $-4-10+3=-11\neq0$.
= Se cruzan.
## b)
- Normal $(1,1,3)$; en $P$ vale $2-1+15=16$.
= $x+y+3z=16$
## c)
- Normal $(4,5,-3)$; pasa por $S$: $-4-20=-24$.
= $4x+5y-3z+24=0$
! En c), hacer pasar el plano por un punto de $r$: contiene a $s$, no a $r$.
# 3.21.3
Dadas las funciones $f(x)=x^3+3x^2-1$ y $g(x)=6x$, se pide:
a) (0,5 puntos) Justificar, usando el teorema adecuado, que existe algún punto en el intervalo $[1,10]$ en el que ambas funciones toman el mismo valor.
b) (1 punto) Calcular la ecuación de la recta tangente a la curva $y=f(x)$ con pendiente mínima.
c) (1 punto) Calcular $\displaystyle\int_1^2\frac{f(x)}{g(x)}\,dx$.
~ Bolzano, pendiente mínima e integral | teoremas derivadas optimizacion definida
> La pendiente es $f'(x)$: buscar la pendiente mínima es buscar el mínimo de la derivada.
## a)
- $h(x)=f(x)-g(x)=x^3+3x^2-6x-1$ es continua por ser un polinomio.
- $h(1)=-3<0$ y $h(10)=1239>0$: por el teorema de Bolzano se anula en algún punto de $(1,10)$.
= Existe $c\in(1,10)$ con $f(c)=g(c)$.
## b)
- $f'(x)=3x^2+6x$ es una parábola hacia arriba: su mínimo está donde $f''(x)=6x+6=0$, en $x=-1$.
- $f(-1)=1$ y $f'(-1)=-3$: $y-1=-3(x+1)$.
= $y=-3x-2$
## c)
- $\frac{f(x)}{g(x)}=\frac{x^2}6+\frac x2-\frac1{6x}$.
- $\left[\frac{x^3}{18}+\frac{x^2}4-\frac{\ln x}6\right]_1^2=\frac7{18}+\frac34-\frac{\ln2}6$.
= $\frac{41}{36}-\frac{\ln2}6\approx1.023$
! En b), igualar $f'(x)$ a 0: eso da pendiente nula, no la más pequeña.
%f 1 | x^3+3*x^2-1 | -3*x-2 | -4.2 2 -6 8
# 1.21.4
Según informa la Asociación Empresarial de Acuicultura de España, durante el año 2016 se comercializaron en España doradas, lubinas y rodaballos por un total de 275,8 millones de euros. En dicho informe figura que se comercializaron un total de 13740 toneladas de doradas y 23440 toneladas de lubinas. En cuanto a los rodaballos, se vendieron 7400 toneladas por un valor de 63,6 millones de euros. Sabiendo que el kilo de dorada fue 11 céntimos más caro que el kilo de lubina, se pide calcular el precio del kilo de cada uno de los tres tipos de pescado anteriores.
~ El precio del pescado | planteamiento sistemas
> Se trabaja en millones: 13740 toneladas son 13,74 millones de kilos, y así casan con los millones de euros.
- $x$, $y$, $z$: euros por kilo de dorada, lubina y rodaballo.
- Rodaballo: $7.4z=63.6$, $z\approx8.59$.
- Dorada y lubina: $13.74x+23.44y=275.8-63.6=212.2$, con $x=y+0.11$.
- $37.18y+1.5114=212.2$, luego $y=\frac{210.6886}{37.18}\approx5.67$.
= Dorada, 5,78 €; lubina, 5,67 €; rodaballo, 8,59 €.
! Escribir $x=y+11$: son 11 céntimos y los precios van en euros.
# 5.3.2
Un arquero aficionado dispone de 4 flechas y dispara a un globo colocado en el centro de una diana. La probabilidad de alcanzar el blanco en el primer tiro es del 30 %. En los lanzamientos sucesivos la puntería se va afinando, de manera que en el segundo es del 40 %, en el tercero del 50 % y en el cuarto del 60 %. Se pide:
a) (1 punto) Calcular la probabilidad de que el globo haya explotado sin necesidad de hacer el cuarto disparo.
b) (0,5 puntos) Calcular la probabilidad de que el globo siga intacto tras el cuarto disparo.
c) (1 punto) En una exhibición participan diez arqueros profesionales, que aciertan un 85 % de sus lanzamientos. Calcular la probabilidad de que entre los 10 hayan explotado exactamente 6 globos al primer disparo.
~ Un arquero que mejora | sucesos condicionada binomial
> En a) y b) la probabilidad cambia en cada tiro: no es una binomial. En c), sí.
## a)
- Es lo contrario de fallar los tres primeros: $1-0.7*0.6*0.5=1-0.21$.
= $0.79$
## b)
- Falla los cuatro: $0.21*0.4$.
= $0.084$
## c)
- $X\sim B(10,\,0.85)$: $P(X=6)=\binom{10}6*0.85^6*0.15^4=210*0.3771*0.000506$.
= $\approx0.0401$
! Sumar $0.3+0.4+0.5$: pasa de 1. Se acierta en el segundo solo si se ha fallado el primero.
# 2.21.4
Dados los puntos $P(-3,1,2)$ y $Q(-1,0,1)$ y el plano $\pi$ de ecuación $x+2y-3z=4$, se pide:
a) (1 punto) Hallar la proyección de $Q$ sobre $\pi$.
b) (0,5 puntos) Escribir la ecuación del plano paralelo a $\pi$ que pasa por el punto $P$.
c) (1 punto) Escribir la ecuación del plano perpendicular a $\pi$ que contiene a los puntos $P$ y $Q$.
~ Proyección, plano paralelo y plano perpendicular | proyecciones planos
> El normal de $\pi$, $(1,2,-3)$, se usa en los tres: como dirección, como normal y como vector contenido en el plano.
## a)
- Perpendicular desde $Q$: $(-1+t,\,2t,\,1-3t)$. En $\pi$: $-4+14t=4$, $t=\frac47$.
= $\left(-\frac37,\,\frac87,\,-\frac57\right)$
## b)
- $x+2y-3z=D$, con $D=-3+2-6$.
= $x+2y-3z+7=0$
## c)
- $\vec{PQ}=(2,-1,-1)$ y $\vec{PQ}\times(1,2,-3)=(5,5,5)$.
- Normal $(1,1,1)$; en $P$: $-3+1+2=0$.
= $x+y+z=0$
! En c), usar $(1,2,-3)$ como normal: saldría un plano paralelo a $\pi$.
# 3.21.4
Sea la función
$$f(x)=\begin{cases}(x-1)^2&\text{si }x<=1\\(x-1)^3&\text{si }x>1\end{cases}$$
a) (0,5 puntos) Estudie su continuidad en $[-4,4]$.
b) (1 punto) Analice su derivabilidad y crecimiento en $[-4,4]$.
c) (1 punto) Determine si la función $g(x)=f'(x)$ está definida, es continua y es derivable en $x=1$.
~ Una función derivable cuya derivada no lo es | continuidad derivabilidad monotonia
> Los tres apartados preguntan lo mismo en $x=1$, cada vez un escalón más arriba.
## a)
- Los dos trozos son polinomios y en $x=1$ los dos valen 0.
= Continua en todo $[-4,4]$.
## b)
- $f'(x)=2(x-1)$ si $x<1$ y $3(x-1)^2$ si $x>1$. En $x=1$ las dos tienden a 0.
- $f'<0$ a la izquierda de 1 y $f'>0$ a la derecha.
= Derivable en $(-4,4)$, con $f'(1)=0$; decrece en $(-4,1)$ y crece en $(1,4)$.
## c)
- $g(1)=0$ y los límites laterales son 0: está definida y es continua.
- Derivadas de $g$: 2 por la izquierda y $6(x-1)->0$ por la derecha.
= Está definida y es continua, pero no es derivable en $x=1$.
! Dar por hecho que la derivada de una función derivable también se puede derivar.
%f 1 | (x-1)^2 ; -9 ; 1 & (x-1)^3 ; 1 ; 9 | | -2 3.4 -1 9
# 4.4.2
Se consideran dos sucesos $A$ y $B$ tales que $P(A)=0.5$, $P(B)=0.25$ y $P(A\cap B)=0.125$. Responder de manera razonada o calcular lo que se pide en los siguientes casos:
a) (0,5 puntos) Sea $C$ otro suceso, incompatible con $A$ y con $B$. ¿Son compatibles los sucesos $C$ y $A\cup B$?
b) (0,5 puntos) ¿Son $A$ y $B$ independientes?
c) (0,75 puntos) Calcular la probabilidad $P(\overline A\cap\overline B)$ (donde $\overline A$ denota el suceso complementario al suceso $A$).
d) (0,75 puntos) Calcular la probabilidad $P(\overline B|A)$.
~ Compatibles, independientes y contrarios | sucesos condicionada
> Una vez visto que son independientes, los otros dos apartados son un producto.
## a)
- $C\cap(A\cup B)=(C\cap A)\cup(C\cap B)$, y los dos trozos son vacíos.
= No: $C$ y $A\cup B$ son incompatibles.
## b)
- $P(A)*P(B)=0.5*0.25=0.125=P(A\cap B)$.
= Sí, son independientes.
## c)
- $1-P(A\cup B)=1-(0.5+0.25-0.125)$.
= $0.375$
## d)
- Al ser independientes, $P(\overline B|A)=P(\overline B)$.
= $0.75$
! Mezclar incompatible con independiente: son ideas distintas.
# 1.21.5
Dado el siguiente sistema de ecuaciones lineales
$$\begin{cases}(k+1)x+3y+kz=1\\3x+(k+1)y+2z=k-1\\kx+2y+kz=2\end{cases}$$
se pide:
a) (2 puntos) Discutir el sistema en función de los valores del parámetro real $k$.
b) (0,5 puntos) Resolver el sistema para $k=-3$.
~ Discusión con parámetro en toda la matriz | discusion sistemas
> El determinante asusta, pero los cubos se van y queda $k^2-4$.
## a)
- $|A|=(k+1)(k^2+k-4)-3k+k(6-k^2-k)=k^2-4$.
- Si $k=2$: las dos primeras ecuaciones son iguales, $3x+3y+2z=1$, y la tercera es $2x+2y+2z=2$. Rango 2 en las dos matrices.
- Si $k=-2$: $-x+3y-2z=1$, $3x-y+2z=-3$ y $-2x+2y-2z=2$. La tercera es la mitad de la primera menos la segunda: sobra. Rango 2 en las dos.
= Determinado si $k\neq2$ y $k\neq-2$; indeterminado si $k=2$ o $k=-2$.
## b)
- $-2x+3y-3z=1$, $3x-2y+2z=-4$ y $-3x+2y-3z=2$. Las dos últimas, sumadas: $z=2$.
- $-2x+3y=7$ y $3x-2y=-8$.
= $x=-2$, $y=1$, $z=2$
! Olvidar que los términos independientes también llevan $k$.
# 2.21.5
Se consideran los puntos $A(0,-4,2)$, $B(3,-2,3)$ y $C(-1,-3,3)$. Se pide:
a) (0,75 puntos) Comprobar que el triángulo de vértices $A$, $B$ y $C$ es rectángulo, identificando los catetos y la hipotenusa.
b) (0,75 puntos) Determinar una ecuación del plano $\pi$ que contiene a los tres puntos.
c) (1 punto) Calcular el punto simétrico de $A$ respecto de la recta que pasa por los puntos $B$ y $C$.
~ Un triángulo rectángulo y un simétrico | productos planos proyecciones
> Un producto escalar igual a cero señala el ángulo recto.
## a)
- $\vec{AB}=(3,2,1)$ y $\vec{AC}=(-1,1,1)$: $-3+2+1=0$.
= El ángulo recto está en $A$: los catetos son $AB$ y $AC$ y la hipotenusa, $BC$.
## b)
- $\vec{AB}\times\vec{AC}=(1,-4,5)$; en $A$: $16+10=26$.
= $x-4y+5z=26$
## c)
- Recta $BC$: $(3+4t,\,-2+t,\,3)$. El vector desde $A$ es $(3+4t,\,2+t,\,1)$ y por $(4,1,0)$ da $14+17t=0$.
- $t=-\frac{14}{17}$: el pie es $M\left(-\frac5{17},-\frac{48}{17},3\right)$, y $A'=2M-A$.
= $A'\left(-\frac{10}{17},\,-\frac{28}{17},\,4\right)$
! Quedarse en el pie de la perpendicular: el simétrico está al doble.
# 3.21.5
Dada la función $f(x)=\dfrac12-\sin x+x\cos x$, se pide:
a) (1,25 puntos) Estudiar su crecimiento en el intervalo $\left[0,\dfrac\pi2\right]$. Justificar, usando el teorema adecuado, que la función se anula en algún punto de ese intervalo. Justificar razonadamente que ese punto es único.
b) (1,25 puntos) Calcular $\displaystyle\int_0^{\frac\pi2}f(x)\,dx$.
~ Una única raíz: Bolzano y monotonía | teoremas monotonia tecnicas-integracion definida
> Bolzano asegura que hay al menos un cero; que la función solo baje asegura que no hay más.
## a)
- $f'(x)=-\cos x+\cos x-x\sin x=-x\sin x$, negativa en $\left(0,\frac\pi2\right)$: decrece.
- $f$ es continua, $f(0)=\frac12>0$ y $f\left(\frac\pi2\right)=-\frac12<0$: por Bolzano, se anula en algún punto.
- Si se anulara en dos, no podría estar siempre bajando entre ellos.
= Decrece en todo el intervalo y se anula en un único punto.
## b)
- Por partes, $\int x\cos x\,dx=x\sin x+\cos x$. Una primitiva de $f$ es $\frac x2+2\cos x+x\sin x$.
- Entre 0 y $\frac\pi2$: $\left(\frac\pi4+\frac\pi2\right)-2$.
= $\frac{3\pi}4-2\approx0.356$
! Olvidar derivar $x\cos x$ como un producto.
%f 0 | .5-sin(x)+x*cos(x) ; 0 ; 1.5708 | | -.3 2 -.8 .9
# 4.4.3
De una bolsa con 20 fichas numeradas del 1 al 20 se extraen sucesivamente 2 fichas sin reemplazamiento. Se pide:
a) (0,5 puntos) Calcular la probabilidad de que ambos números sean múltiplos de 3.
b) (0,75 puntos) Calcular la probabilidad de que el primer número sea múltiplo de 6 y el segundo sea múltiplo de 3.
c) (0,75 puntos) Calcular la probabilidad de que ninguno de los dos números sea múltiplo de 2.
d) (0,5 puntos) Calcular la probabilidad de que la segunda ficha sea un número impar, sabiendo que la primera también lo ha sido.
~ Fichas numeradas | condicionada sucesos
> Antes de nada, se cuenta: 6 múltiplos de 3, 3 múltiplos de 6 y 10 impares. En la segunda ficha siempre quedan 19.
## a)
- $\frac6{20}*\frac5{19}$.
= $\frac3{38}\approx0.0789$
## b)
- Un múltiplo de 6 también lo es de 3: al sacarlo quedan 5 múltiplos de 3. $\frac3{20}*\frac5{19}$.
= $\frac3{76}\approx0.0395$
## c)
- Los dos impares: $\frac{10}{20}*\frac9{19}$.
= $\frac9{38}\approx0.2368$
## d)
- Quedan 19 fichas y 9 impares.
= $\frac9{19}\approx0.4737$
! En b), dejar 6 múltiplos de 3 para la segunda: el primero ya se ha llevado uno.
# 1.21.6
Sean $B=\M{0 1 1;1 0 1;1 1 0}$, $C=\M{1 0 0;0 2 0;0 0 3}$ y $A$ una matriz que verifica $AB=BC$. Se pide:
a) (0,5 puntos) Calcular el determinante de $A$.
b) (1 punto) Calcular $BCB^{-1}$.
c) (1 punto) Encontrar el vector $\M{x;y;z}$ tal que $BC\M{x;y;z}=\M{1;2;3}$.
~ $AB=BC$: determinante, producto y sistema | determinantes inversa ecmatriciales
> Al tomar determinantes en $AB=BC$, el de $B$ está a los dos lados y se va.
## a)
- $|A||B|=|B||C|$ con $|B|=2\neq0$: $|A|=|C|=1*2*3$.
= $|A|=6$
## b)
- $BC=\M{0 2 3;1 0 3;1 2 0}$ y $B^{-1}=\frac12\M{-1 1 1;1 -1 1;1 1 -1}$.
= $BCB^{-1}=\frac12\M{5 1 -1;2 4 -2;1 -1 3}$, que es la propia $A$.
## c)
- $2y+3z=1$, $x+3z=2$ y $x+2y=3$. Sumadas y entre dos: $x+2y+3z=3$.
- Restando cada una: $x=2$, $2y=1$ y $3z=0$.
= $x=2$, $y=\frac12$, $z=0$
! Simplificar $AB=BC$ a $A=C$: el producto de matrices no es conmutativo.
# 2.21.6
Dadas la recta $r:\begin{cases}x-z=0\\x+2y-z=4\end{cases}$ y la recta $s$ que pasa por $A\left(\dfrac14,\dfrac14,\dfrac12\right)$ y tiene dirección $(-1,1,0)$, se pide:
a) (0,5 puntos) Estudiar la posición relativa de ambas rectas.
b) (1 punto) Calcular la ecuación de un plano que contiene a la recta $r$ y a un vector perpendicular a $r$ y a $s$.
c) (1 punto) Encontrar una perpendicular común a $r$ y a $s$.
~ Perpendicular común paso a paso | posiciones planos proyecciones
> El plano de b) corta a $s$ en el punto por el que pasa la perpendicular común.
## a)
- $r$: $x=z$ e $y=2$, es decir, $(t,2,t)$: $R(0,2,0)$ y $\vec u=(1,0,1)$. $\vec v=(-1,1,0)$.
- $\vec u\times\vec v=(-1,-1,1)$ y $\vec{RA}=\left(\frac14,-\frac74,\frac12\right)$: producto mixto $-\frac14+\frac74+\frac12=2\neq0$.
= Se cruzan.
## b)
- $\vec w=(1,1,-1)$. Normal: $\vec u\times\vec w=(-1,2,1)$. Pasa por $R$: $2*2=4$.
= $x-2y-z+4=0$
## c)
- $s$ es $\left(\frac14-t,\frac14+t,\frac12\right)$. En el plano: $\frac{13}4-3t=0$, $t=\frac{13}{12}$.
- El punto es $\left(-\frac56,\frac43,\frac12\right)$ y la dirección, $\vec w$.
= $(x,y,z)=\left(-\frac56+\lambda,\,\frac43+\lambda,\,\frac12-\lambda\right)$
! No comprobar que la recta hallada corta también a $r$: lo hace con $\lambda=\frac23$, en $\left(-\frac16,2,-\frac16\right)$.
# 3.21.6
Disponemos de 10 metros de una barra metálica. Con ella queremos construir una estructura formada por un rectángulo que está rematado por arriba por un triángulo equilátero. La base del triángulo coincide con el lado superior del rectángulo, como se observa en la figura. Para construir la estructura, se cortan 6 trozos de la barra original de longitudes adecuadas y se sueldan para obtener la forma pedida.
[forma -.2 3.2 -.2 4.6 | 0,0 3,0 3,1.75 0,1.75 0,0 / 0,1.75 1.5,4.35 3,1.75 | 1.5,1.45 x | Un rectángulo con un triángulo encima; el lado común mide x]
Se pide:
a) (0,5 puntos) Si denotamos por $x$ la base del triángulo, calcular su altura en función de $x$.
b) (2 puntos) Determinar cómo debemos cortar la barra original para que la estructura resultante encierre un área total máxima.
~ Una estructura con diez metros de barra | optimizacion
> Los 10 metros atan la altura del rectángulo con $x$. El lado común también es un trozo de barra: cuenta.
## a)
- La altura parte la base en dos mitades: $\sqrt{x^2-\frac{x^2}4}$.
= $\frac{\sqrt3}2x$
## b)
- Cuatro trozos miden $x$ (base, lado común y dos del triángulo) y dos, $h$: $4x+2h=10$, $h=5-2x$.
- $A(x)=x(5-2x)+\frac{\sqrt3}4x^2$ y $A'(x)=5-4x+\frac{\sqrt3}2x=0$.
- $x=\frac{10}{8-\sqrt3}\approx1.595$. $A''(x)=-4+\frac{\sqrt3}2<0$: es un máximo. $h\approx1.809$.
= Cuatro trozos de 1,595 m y dos de 1,809 m, aproximadamente.
! Olvidar el lado común al repartir los 10 metros: son 6 trozos, no 5.
%f 1 | x*(5-2*x)+sqrt(3)/4*x^2 ; 0 ; 2.5 | | -.5 3 -.9 4.8
# 5.3.3
El peso de las crías recién nacidas de una especie de primates sigue una distribución normal $X$ de media $\mu=3353$ gramos. Sabiendo que $P(X>3693)=0.2$, se pide:
a) (1,5 puntos) Calcular la desviación típica, $\sigma$, de la distribución de pesos.
b) (1 punto) Calcular el valor $x_0$ tal que $P(X<x_0)=0.2$.
~ Hallar la desviación típica | normal
> La tabla se usa al revés: de la probabilidad al valor de $z$. En b) basta la simetría.
## a)
- $P\left(Z>\frac{3693-3353}\sigma\right)=0.2$, así que $P\left(Z<=\frac{340}\sigma\right)=0.8$.
- En la tabla, $0.8$ está en $z\approx0.84$: $\sigma=\frac{340}{0.84}$.
= $\sigma\approx404.76$ gramos
## b)
- 3693 deja un 20 % por encima, a 340 gramos de la media. El simétrico deja un 20 % por debajo.
= $x_0=3353-340=3013$ gramos
! Buscar 0,2 en la tabla, que empieza en 0,5.
`);
