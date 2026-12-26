PAU('mat', String.raw`
# 1.20.9
Dado el sistema de ecuaciones
$$\begin{cases}kx+(k+1)y+z=0\\-x+ky-z=0\\(k-1)x-y=-(k+1)\end{cases}$$
se pide:
a) (2 puntos) Discutir el sistema según los valores del parámetro real $k$.
b) (0,5 puntos) Resolver el sistema para $k=-1$.
~ Discusión con parámetro | discusion sistemas
> Sumar las dos primeras ecuaciones quita la $z$ y deja una condición fácil de comparar con la tercera.
## a)
- $|A|=\D{k k+1 1;-1 k -1;k-1 -1 0}=-2k^2+2$: se anula en $k=\pm1$.
- Si $k=1$: la tercera da $y=2$, pero la suma de las otras dos es $3y=0$. Se contradicen.
- Si $k=-1$: todos los términos son 0. La suma de las dos primeras es $-2x-y=0$, igual que la tercera: rango 2.
= Determinado si $k\neq1$ y $k\neq-1$; incompatible si $k=1$; indeterminado si $k=-1$.
## b)
- $-x+z=0$ y $-2x-y=0$.
= $x=\lambda$, $y=-2\lambda$, $z=\lambda$
! Pasar por alto que el término de la tercera ecuación, $-(k+1)$, también se anula en $k=-1$.
# 2.20.9
Dados los puntos $A(1,1,1)$, $B(1,3,-3)$ y $C(-3,-1,1)$, se pide:
a) (1 punto) Determinar la ecuación del plano que contiene a los tres puntos.
b) (0,5 puntos) Obtener un punto $D$ (distinto de $A$, $B$ y $C$) tal que los vectores $\vec{AB}$, $\vec{AC}$ y $\vec{AD}$ sean linealmente dependientes.
c) (1 punto) Encontrar un punto $P$ del eje $OX$, de modo que el volumen del tetraedro de vértices $A$, $B$, $C$ y $P$ sea igual a 1.
~ Plano por tres puntos y volumen | planos vectores areas-volumenes
> Vectores dependientes que salen de $A$: eso es estar en el mismo plano. Cualquier otro punto del plano sirve en b).
## a)
- $\vec{AB}=(0,2,-4)$ y $\vec{AC}=(-4,-2,0)$. $\vec{AB}\times\vec{AC}=(-8,16,8)$, proporcional a $(1,-2,-1)$.
= $x-2y-z+2=0$
## b)
- Por ejemplo, $D=A+\vec{AB}+\vec{AC}$.
= Por ejemplo, $D(-3,1,-3)$
## c)
- $P(p,0,0)$ y $\vec{AP}=(p-1,-1,-1)$. Producto mixto: $(-8,16,8)*(p-1,-1,-1)=-8p-16$.
- $\frac{|8p+16|}6=1$, así que $|p+2|=\frac34$.
= $P\left(-\frac54,0,0\right)$ o $P\left(-\frac{11}4,0,0\right)$
! Dividir entre 2 o entre 3: el volumen del tetraedro es un sexto del producto mixto.
# 3.20.9
a) (1,25 puntos) Sean $f$ y $g$ dos funciones derivables de las que se conocen los siguientes datos: $f(1)=1$, $f'(1)=2$, $g(1)=3$, $g'(1)=4$. Dada $h(x)=f((x+1)^2)$, use la regla de la cadena para calcular $h'(0)$. Dada $k(x)=\dfrac{f(x)}{g(x)}$, calcule $k'(1)$.
b) (1,25 puntos) Calcule la integral $\displaystyle\int(\sin x)^4(\cos x)^3\,dx$. (Se puede usar el cambio de variables $t=\sin x$.)
~ Regla de la cadena y un cambio de variable | derivadas tecnicas-integracion
> No hace falta conocer $f$ ni $g$: solo sus valores en 1. En la integral, se reserva un coseno para el cambio.
## a)
- $h'(x)=f'((x+1)^2)*2(x+1)$. En 0: $f'(1)*2=4$.
- $k'(1)=\frac{f'(1)g(1)-f(1)g'(1)}{g(1)^2}=\frac{6-4}9$.
= $h'(0)=4$ y $k'(1)=\frac29$
## b)
- $\cos^3x\,dx=(1-\sin^2x)\cos x\,dx$. Con $t=\sin x$, $dt=\cos x\,dx$.
- $\int t^4(1-t^2)\,dt=\frac{t^5}5-\frac{t^7}7+C$.
= $\frac{\sin^5x}5-\frac{\sin^7x}7+C$
! Evaluar $f'$ en 0 en vez de en $(0+1)^2=1$.
# 5.2.4
Una empresa ha llevado a cabo un proceso de selección de personal.
a) (1,25 puntos) Se sabe que el 40 % del total de aspirantes han sido seleccionados en el proceso. Si entre los aspirantes había un grupo de 8 amigos, calcule la probabilidad de que al menos 2 de ellos hayan sido seleccionados.
b) (1,25 puntos) Las puntuaciones obtenidas por los aspirantes en el proceso de selección siguen una distribución normal, $X$, de media 5,6 y desviación típica $\sigma$. Sabiendo que la probabilidad de obtener una puntuación $X<=8.2$ es 0,67, calcule $\sigma$.
~ Selección de personal: binomial y normal | binomial normal
> «Al menos 2» deja fuera solo dos casos, 0 y 1: es más corto restarlos.
## a)
- $X\sim B(8,\,0.4)$. $P(X=0)=0.6^8\approx0.0168$ y $P(X=1)=8*0.4*0.6^7\approx0.0896$.
= $1-0.0168-0.0896=0.8936$
## b)
- $P\left(Z<=\frac{8.2-5.6}\sigma\right)=0.67$ y en la tabla $0.67$ está en $z=0.44$.
- $\frac{2.6}\sigma=0.44$.
= $\sigma\approx5.91$
! Buscar 0,67 en el margen de la tabla, como si fuera $z$: hay que buscarlo dentro.
# 1.20.10
Dadas las matrices $A=\M{1-a 1;1 1+a}$ e $I=\M{1 0;0 1}$, se pide:
a) (1 punto) Calcular para qué valores $a\in\mathbb{R}$ se verifica $A^2-I=2A$.
b) (0,75 puntos) Calcular los números reales $a$ para los que la matriz $A$ admite inversa y calcularla, cuando sea posible, en función del parámetro $a$.
c) (0,75 puntos) Calcular, en función de $a$, el determinante de la matriz $(AA^t)^2$, donde $A^t$ denota la matriz traspuesta de $A$.
~ Una igualdad, una inversa y un determinante | matrices inversa determinantes
> En c) no se multiplica nada: el determinante de un producto es el producto de los determinantes.
## a)
- $A^2=\M{(1-a)^2+1 2;2 1+(1+a)^2}$ y $A^2-I=\M{(1-a)^2 2;2 (1+a)^2}$.
- $(1-a)^2=2(1-a)$ da $a=1$ o $a=-1$. $(1+a)^2=2(1+a)$ da los mismos.
= $a=1$ y $a=-1$
## b)
- $|A|=(1-a)(1+a)-1=-a^2$.
= Tiene inversa si $a\neq0$, y es $A^{-1}=-\frac1{a^2}\M{1+a -1;-1 1-a}$.
## c)
- $|A^t|=|A|$, así que $|(AA^t)^2|=(|A|*|A|)^2=|A|^4=(-a^2)^4$.
= $a^8$
! Simplificar $(1-a)^2=2(1-a)$ dividiendo entre $1-a$: se pierde $a=1$.
# 2.20.10
Dados el plano $\pi:2x+3y-z=4$ y las rectas $r:\begin{cases}x+y-z=0\\x+y+z=2\end{cases}$ y $s:(x,y,z)=(1,2,3)+\lambda(1,0,1)$, con $\lambda\in\mathbb{R}$, se pide:
a) (1 punto) Calcular el punto simétrico de $P(1,2,3)$ respecto de $\pi$.
b) (1 punto) Hallar la ecuación de la recta perpendicular al plano $\pi$, que pasa por el punto intersección de las rectas $r$ y $s$.
c) (0,5 puntos) Calcular el ángulo que forman entre sí las rectas $r$ y $s$.
~ Simétrico, corte de rectas y ángulo | proyecciones rectas angulos
> Al sumar y restar las ecuaciones de $r$ salen $x+y=1$ y $z=1$: así se trabaja mucho mejor.
## a)
- Perpendicular: $(1+2t,\,2+3t,\,3-t)$. En $\pi$: $5+14t=4$, $t=-\frac1{14}$. El simétrico está con el doble, $t=-\frac17$.
= $P'\left(\frac57,\,\frac{11}7,\,\frac{22}7\right)$
## b)
- $s$ es $(1+\lambda,2,3+\lambda)$. $z=1$ da $\lambda=-2$: $(-1,2,1)$, que cumple $x+y=1$.
- La dirección es el normal de $\pi$.
= $(x,y,z)=(-1,2,1)+\mu(2,3,-1)$
## c)
- Direcciones $(1,-1,0)$ y $(1,0,1)$: $\cos\alpha=\frac1{\sqrt2\sqrt2}=\frac12$.
= $60^\circ$
! Quedarse en el pie de la perpendicular en a).
# 3.20.10
Un brote de una enfermedad se propaga a lo largo de unos días. El número de enfermos $t$ días después de iniciarse el brote viene dado por una función $F(t)$ tal que $F'(t)=t^2(10-t)$.
a) (1 punto) Sabiendo que inicialmente había 6 personas afectadas, calcule la función $F(t)$.
b) (1 punto) Calcule cuántos días después de iniciarse el brote se alcanza el número máximo de enfermos y cuál es ese número.
c) (0,5 puntos) Calcule, usando el teorema de Bolzano, cuántos días dura el brote.
~ Un brote: integrar, maximizar y Bolzano | integrales optimizacion teoremas
> El brote acaba cuando $F(t)$ vuelve a ser 0. No hace falta el instante exacto: basta con ver entre qué dos días ocurre.
## a)
- $F(t)=\int(10t^2-t^3)\,dt=\frac{10t^3}3-\frac{t^4}4+C$, con $F(0)=C=6$.
= $F(t)=\frac{10}3t^3-\frac14t^4+6$
## b)
- $F'(t)=0$ en $t=10$: antes crece y después decrece. $F(10)=\frac{10000}3-2500+6\approx839.3$.
= A los 10 días, con unos 839 enfermos.
## c)
- $F$ es continua, $F(13)\approx189.1>0$ y $F(14)\approx-451.3<0$: por Bolzano se anula entre los dos.
- Desde $t=10$ solo decrece, así que ese cero es único.
= El brote dura algo más de 13 días: termina a lo largo del día 14.
! Olvidar la constante: con $C=0$ no habría enfermos al empezar.
%f 1 | 10/3*x^3-x^4/4+6 ; 0 ; 13.4 | | -1.5 15 -110 950
# 4.3.4
Un concesionario dispone de vehículos de baja y alta gama, siendo los de alta gama 1/3 de las existencias. Entre los de baja gama, la probabilidad de tener un defecto de fabricación que obligue a revisarlos durante el rodaje es del 1,6 %, mientras que para los de alta gama es del 0,9 %. En un control de calidad preventa, se elige al azar un vehículo para examinarlo.
a) (1 punto) Calcule la probabilidad de que el vehículo elegido resulte defectuoso.
b) (1,5 puntos) Si se comprueba que el vehículo elegido es defectuoso, calcule la probabilidad de que sea de gama baja.
~ Vehículos defectuosos | bayes condicionada
> Los de baja gama son más, $\frac23$, y además fallan más: la respuesta de b) tiene que ser alta.
## a)
- $\frac23*0.016+\frac13*0.009=\frac{0.032+0.009}3=\frac{0.041}3$.
= $\approx0.0137$
## b)
- $\frac{0.032/3}{0.041/3}=\frac{32}{41}$.
= $\approx0.7805$
! Escribir 1,6 % como 0,16: es 0,016.
# 1.20.1
Para cada uno de los siguientes apartados, proponga un ejemplo de matriz cuadrada $A$, de dimensión $3\times3$, con todos sus números distintos de cero y con sus tres filas y columnas diferentes, que cumpla la condición pedida.
a) (0,5 puntos) El determinante de $A$ vale 0.
b) (0,5 puntos) El determinante de $A$ vale 1.
c) (0,5 puntos) La matriz $A$ coincide con su traspuesta.
d) (1 punto) Para una cierta matriz cuadrada $C$, distinta de la matriz nula y de la identidad, se verifica que $A*C=C*A$. (Debe proponer ejemplos concretos para las dos matrices $A$ y $C$.)
~ Inventar matrices con condiciones | matrices determinantes
> Una sola matriz bien elegida resuelve b), c) y d). La del triángulo de Pascal tiene determinante 1 y es simétrica.
## a)
- $F_2=\frac{F_1+F_3}2$: las filas son dependientes.
= $A=\M{1 2 3;4 5 6;7 8 9}$
## b)
- $|A|=1*(12-9)-1*(6-3)+1*(3-2)=3-3+1=1$.
= $A=\M{1 1 1;1 2 3;1 3 6}$
## c)
- La de b) es simétrica: el elemento de fila $i$ y columna $j$ es igual al de fila $j$ y columna $i$.
= $A=\M{1 1 1;1 2 3;1 3 6}$
## d)
- Un múltiplo de la identidad conmuta con todas: $A*2I=2A=2I*A$.
= La misma $A$ y $C=\M{2 0 0;0 2 0;0 0 2}$
! Poner ceros en $A$ para que las cuentas salgan solas: el enunciado los prohíbe en $A$, aunque no en $C$.
# 2.20.1
Dados los puntos $A(1,2,-3)$, $B(1,5,0)$, $C(5,6,-1)$ y $D(4,-1,3)$, se pide:
a) (1,5 puntos) Calcular el plano $\pi$ que contiene a los puntos $A$, $B$, $C$ y la distancia del punto $D$ a dicho plano.
b) (0,5 puntos) Calcular el volumen del tetraedro definido por los cuatro puntos dados.
c) (0,5 puntos) Calcular el área del triángulo definido por $A$, $B$ y $C$.
~ Plano, distancia, volumen y área | planos distancias areas-volumenes
> Área y distancia dan el volumen: es un tercio de la base por la altura.
## a)
- $\vec{AB}=(0,3,3)$ y $\vec{AC}=(4,4,2)$: $\vec{AB}\times\vec{AC}=(-6,12,-12)$, proporcional a $(1,-2,2)$.
- Con $A$: $1-4-6=-9$. Distancia de $D$: $\frac{|4+2+6+9|}3=\frac{21}3$.
= $x-2y+2z+9=0$ y distancia 7
## b)
- Producto mixto con $\vec{AD}=(3,-3,6)$: $-18-36-72=-126$. Se divide entre 6.
= $21$ u³
## c)
- $\frac12|(-6,12,-12)|=\frac12*18$.
= $9$ u²
! Usar el normal simplificado $(1,-2,2)$ para el área: ahí hace falta el producto vectorial sin simplificar.
# 3.20.1
La contaminación por dióxido de nitrógeno, NO₂, en cierta estación de medición de una ciudad, durante el pasado mes de abril, se puede modelar por la función $c(t)=80-6t+\dfrac{23t^2}{20}-\dfrac{t^3}{30}$ mg/m³, donde $t\in[0,30]$ representa el tiempo, **expresado en días**, transcurrido desde las 0 horas del día 1 de abril.
a) (0,5 puntos) ¿Qué nivel de NO₂ había a las 12 horas del día 10 de abril?
b) (1,25 puntos) ¿En qué momento se alcanzó el máximo nivel de NO₂? ¿Cuál fue ese nivel máximo?
c) (0,75 puntos) Calcule, mediante $\displaystyle\frac1{30}\int_0^{30}c(t)\,dt$, el nivel promedio del mes.
~ Contaminación en abril | optimizacion definida
> El reloj empieza a las 0 horas del día 1: al mediodía del día 10 han pasado 9 días y medio, no 10.
## a)
- $c(9.5)=80-57+\frac{23*90.25}{20}-\frac{857.375}{30}=23+103.79-28.58$.
= $\approx98.21$ mg/m³
## b)
- $c'(t)=-6+\frac{23t}{10}-\frac{t^2}{10}=0$, es decir, $t^2-23t+60=0$: $t=3$ y $t=20$.
- $c(0)=80$, $c(3)\approx71.45$, $c(20)=\frac{460}3\approx153.33$ y $c(30)=35$.
= Al cumplirse 20 días, a las 24 horas del día 20 de abril, con 153,33 mg/m³.
## c)
- $\frac1{30}\left[80t-3t^2+\frac{23t^3}{60}-\frac{t^4}{120}\right]_0^{30}=80-90+345-225$.
= $110$ mg/m³
! No comparar con los extremos del intervalo: en un intervalo cerrado el máximo puede estar ahí.
%f 1 | 80-6*x+23*x^2/20-x^3/30 ; 0 ; 30 | | -3 33 -20 175
# 5.2.1
El examen de oposición a la Administración Local de cierta ciudad consta de 300 preguntas, con respuesta verdadero o falso. Un opositor responde al azar todas las preguntas. Se considera la variable aleatoria $X$ («número de respuestas acertadas») y se pide:
a) (1,5 puntos) Justificar que la variable $X$ se puede aproximar por una normal y obtener los parámetros correspondientes.
b) (1 punto) Utilizando la aproximación por la normal, hallar la probabilidad de que el opositor acierte a lo sumo 130 preguntas y la probabilidad de que acierte exactamente 160 preguntas.
~ Un examen al azar: binomial y normal | binomial aprox-normal
> Al pasar de una variable que cuenta a una continua, cada número se ensancha medio punto a cada lado.
## a)
- $X\sim B(300,\,0.5)$. $np=150$ y $nq=150$ son mayores que 5: la aproximación es buena.
- $\mu=150$ y $\sigma=\sqrt{300*0.5*0.5}=\sqrt{75}\approx8.66$.
= $X$ se aproxima por $Y\sim N(150;\,8.66)$
## b)
- $P(X<=130)\approx P(Y<=130.5)=P(Z<=-2.25)=1-0.9878$.
- $P(X=160)\approx P(159.5<=Y<=160.5)=P(1.10<=Z<=1.21)=0.8869-0.8643$.
= $\approx0.0122$ y $\approx0.0226$
! Hacer $P(Y=160)$ sin corregir: sale 0.
# 1.20.2
Dado el sistema de ecuaciones
$$\begin{cases}x-my-z=0\\mx-4y+(6-2m)z=-8m\\-x+2y+z=6\end{cases}$$
se pide:
a) (2 puntos) Discutir el sistema en función de los valores del parámetro $m$.
b) (0,5 puntos) Resolver el sistema en el caso $m=6$.
~ Discusión con parámetro | discusion sistemas
> La primera y la tercera ecuación tienen $x-z$ cambiado de signo: sumarlas da $(2-m)y=6$.
## a)
- $|A|=-m^2+8m-12=-(m-2)(m-6)$.
- Si $m=2$: la suma de la primera y la tercera es $0=6$. Imposible.
- Si $m=6$: de esa suma, $y=-\frac32$ y $x-z=-9$. La segunda, $6(x-z)-4y=-48$, queda $-54+6=-48$: se cumple. Rango 2 en las dos matrices.
= Determinado si $m\neq2$ y $m\neq6$; incompatible si $m=2$; indeterminado si $m=6$.
## b)
- $y=-\frac32$ y $x=z-9$.
= $x=-9+\lambda$, $y=-\frac32$, $z=\lambda$
! Olvidar que el coeficiente $6-2m$ y el término $-8m$ también cambian al sustituir.
# 2.20.2
Dadas las rectas $r:\begin{cases}x=2+\lambda\\y=3+\lambda\\z=1-\lambda\end{cases}$ y $s:\begin{cases}x-y=2\\y+z=1\end{cases}$, se pide:
a) (1 punto) Determinar la posición relativa de $r$ y $s$.
b) (1 punto) Obtener un plano que contenga a las dos rectas.
c) (0,5 puntos) Dado el punto $A(3,1,0)$, de la recta $s$, obtener un punto $B$, de la recta $r$, de modo que el vector $\vec{AB}$ sea perpendicular a la recta $r$.
~ Rectas paralelas y el plano que las une | posiciones planos rectas
> Con dos paralelas, el plano lo dan su dirección común y un vector que vaya de una a otra.
## a)
- $s$: $(2+\mu,\,\mu,\,1-\mu)$, con dirección $(1,1,-1)$, la misma que $r$.
- $(2,3,1)$, de $r$, no cumple $x-y=2$.
= Son paralelas.
## b)
- De $(2,0,1)$ a $(2,3,1)$: $(0,3,0)$. $(1,1,-1)\times(0,1,0)=(1,0,1)$.
= $x+z=3$
## c)
- $\vec{AB}=(\lambda-1,\,\lambda+2,\,1-\lambda)$ y $\vec{AB}*(1,1,-1)=3\lambda=0$.
= $B(2,3,1)$
! Multiplicar vectorialmente las dos direcciones para hallar el plano: al ser paralelas, da cero.
# 3.20.2
a) (1 punto) A partir de la siguiente gráfica de la función $f$, determine los valores de: $f'(-1)$, $\displaystyle\lim_{x->-2^+}f(x)$, $\displaystyle\lim_{x->-2^-}f(x)$ y $\displaystyle\lim_{x->0}f(x)$.
[curva -3 3 -3 3 | -3,1.6,-0.4 -2.5,1.2,-1.6 -2.3,0.667,-4.44 -2.2,0,-10 -2.13,-1.077,-23.7 -2.08,-3,-62.5 / -2,1,-2 -1,0,0 0,1,1.7 1,2,0 2,1.05,-1.8 2.7,-0.6,-2.8 | A la izquierda de x = −2 la curva baja sin límite pegada a esa recta; a la derecha arranca en (−2, 1), baja a tocar el eje en (−1, 0), pasa por (0, 1), sube hasta (1, 2) y vuelve a bajar]
b) (1,5 puntos) Calcule $\displaystyle\int_{-3}^\pi g(x)\,dx$, donde $g(x)=\begin{cases}x^2+2x+1&\text{si }-3<=x<=0\\1+\sin x&\text{si }0<x<=4\end{cases}$
~ Leer una gráfica e integrar a trozos | limites derivadas definida
> En la gráfica, la derivada es la inclinación de la curva y el límite, la altura a la que se acerca.
## a)
- En $x=-1$ la curva toca el eje y se da la vuelta: su tangente es horizontal.
- Junto a $x=-2$, por la derecha llega a la altura 1; por la izquierda cae sin fin. En $x=0$ pasa por la altura 1.
= $f'(-1)=0$, $\displaystyle\lim_{x->-2^+}f(x)=1$, $\displaystyle\lim_{x->-2^-}f(x)=-\infty$ y $\displaystyle\lim_{x->0}f(x)=1$.
## b)
- $\int_{-3}^0(x+1)^2\,dx=\left[\frac{(x+1)^3}3\right]_{-3}^0=\frac13+\frac83=3$.
- $\int_0^\pi(1+\sin x)\,dx=[x-\cos x]_0^\pi=\pi+2$.
= $5+\pi\approx8.14$
! Integrar el segundo trozo hasta 4: la integral acaba en $\pi$.
%f 1 | (x+1)^2 ; -3 ; 0 & 1+sin(x) ; 0 ; 4 | | -3.6 4.6 -.7 4.6
%area 1 -3 0 3
%area 1 0 pi pi+2
# 4.3.1
El grupo de WhatsApp, formado por los alumnos de una escuela de idiomas, está compuesto por un 60 % de mujeres y el resto varones. Se sabe que el 30 % del grupo estudia alemán y que la cuarta parte de las mujeres estudia alemán. Se recibe un mensaje en el grupo. Se pide:
a) (1,25 puntos) Calcular la probabilidad de que lo haya enviado una mujer, si se sabe que el o la remitente estudia alemán.
b) (1,25 puntos) Si en el mensaje no hay ninguna información sobre el sexo y estudios del remitente, calcular la probabilidad de que sea varón y estudie alemán.
~ Un grupo de WhatsApp | condicionada sucesos
> El 30 % es de todo el grupo; la cuarta parte, solo de las mujeres.
## a)
- $P(M\cap A)=0.6*0.25=0.15$.
- $P(M|A)=\frac{0.15}{0.30}$.
= $0.5$
## b)
- El resto de quienes estudian alemán son varones: $0.30-0.15$.
= $0.15$
! Calcular $0.4*0.3$ en b): no se dice que ser varón y estudiar alemán sean independientes.
# 1.20.3
Dadas las matrices $A=\M{1 3 4 1;1 a 2 2-a;-1 2 a a-2}$ y $M=\M{1 0 0;0 1 0;0 0 0;0 0 1}$, se pide:
a) (1,5 puntos) Estudiar el rango de $A$ en función del parámetro real $a$.
b) (1 punto) Calcular, si es posible, la inversa de la matriz $AM$ para el caso $a=0$.
~ Rango con parámetro e inversa de un producto | rango inversa
> $AM$ no es más que $A$ sin su tercera columna: $M$ la borra.
## a)
- Con las tres primeras columnas: $\D{1 3 4;1 a 2;-1 2 a}=a^2+a-2=(a-1)(a+2)$.
- Si $a=1$, la cuarta columna es igual a la primera y no aporta nada: rango 2.
- Si $a=-2$, la tercera fila es la segunda cambiada de signo: rango 2.
= Rango 3 si $a\neq1$ y $a\neq-2$; rango 2 si $a=1$ o $a=-2$.
## b)
- $AM=\M{1 3 1;1 0 2;-1 2 -2}$, de determinante $-2$: tiene inversa.
- Traspuesta de los adjuntos: $\M{-4 8 6;0 -1 -1;2 -5 -3}$, entre $-2$.
= $(AM)^{-1}=\M{2 -4 -3;0 1/2 1/2;-1 5/2 3/2}$
! Concluir que el rango es 2 con un solo menor nulo, sin mirar la cuarta columna.
# 2.20.3
Dadas la recta $r\equiv\dfrac{x-1}2=\dfrac{y-3}{-2}=z$ y la recta $s$ que pasa por el punto $(2,-5,1)$ y tiene dirección $(-1,0,-1)$, se pide:
a) (1 punto) Estudiar la posición relativa de las dos rectas.
b) (1 punto) Calcular un plano que sea paralelo a $r$ y contenga a $s$.
c) (0,5 puntos) Calcular un plano perpendicular a la recta $r$ y que pase por el origen de coordenadas.
~ Rectas que se cruzan y dos planos | posiciones planos rectas
> El producto vectorial de las dos direcciones se aprovecha dos veces: en el producto mixto y como normal.
## a)
- $R(1,3,0)$, $\vec u=(2,-2,1)$; $S(2,-5,1)$, $\vec v=(-1,0,-1)$. $\vec u\times\vec v=(2,1,-2)$.
- $\vec{RS}=(1,-8,1)$: producto mixto $2-8-2=-8\neq0$.
= Se cruzan.
## b)
- Normal $(2,1,-2)$, pasa por $S$: $4-5-2=-3$.
= $2x+y-2z+3=0$
## c)
- La dirección de $r$ es el normal.
= $2x-2y+z=0$
! En b), hacer pasar el plano por un punto de $r$.
# 3.20.3
Dada $f(x)=\dfrac{\ln(x)}x$, donde $\ln$ denota el logaritmo neperiano, definida para $x>0$, se pide:
a) (0,5 puntos) Calcular, en caso de que exista, una asíntota horizontal de la curva $y=f(x)$.
b) (1 punto) Encontrar un punto de la curva $y=f(x)$ en el que la recta tangente a dicha curva sea horizontal y analizar si dicho punto es un extremo relativo.
c) (1 punto) Calcular el área del recinto acotado limitado por la curva $y=f(x)$ y las rectas $y=0$ y $x=e$.
~ Logaritmo entre $x$ | limites monotonia areas
> $\frac{\ln x}x$ es $\ln x$ por su propia derivada: la integral es inmediata.
## a)
- $\lim_{x->+\infty}\frac{\ln x}x$ es $\frac\infty\infty$. L'Hôpital: $\lim\frac{1/x}1=0$.
= $y=0$
## b)
- $f'(x)=\frac{1-\ln x}{x^2}=0$ da $\ln x=1$, $x=e$.
- Antes de $e$, $f'>0$; después, $f'<0$.
= $\left(e,\frac1e\right)$, que es un máximo relativo.
## c)
- La curva corta al eje en $x=1$ y entre 1 y $e$ es positiva.
- $\int_1^e\frac{\ln x}x\,dx=\left[\frac{(\ln x)^2}2\right]_1^e$.
= $\frac12$ u²
! Empezar a integrar en 0: el recinto acotado empieza donde la curva corta al eje.
%f 1 | ln(x)/x | 1/exp(1) | -.5 9 -1.4 .9
%f 2 | ln(x)/x | | -.3 4.2 -1 .7
%area 2 1 exp(1) .5
# 5.2.2
La probabilidad de que un pez de una determinada especie sobreviva más de 5 años es del 10 %. Se pide:
a) (1 punto) Si en un acuario tenemos 10 peces de esta especie nacidos este año, hallar la probabilidad de que al menos dos de ellos sigan vivos dentro de 5 años.
b) (1,5 puntos) Si en un tanque de una piscifactoría hay 200 peces de esta especie nacidos este mismo año, usando una aproximación mediante la distribución normal correspondiente, hallar la probabilidad de que al cabo de 5 años hayan sobrevivido al menos 10 de ellos.
~ Peces que sobreviven: binomial y normal | binomial aprox-normal
> Con 10 peces la binomial se calcula a mano; con 200 se cambia por una normal.
## a)
- $X\sim B(10,\,0.1)$. $1-0.9^{10}-10*0.1*0.9^9=1-0.3487-0.3874$.
= $0.2639$
## b)
- $X\sim B(200,\,0.1)$: $\mu=20$ y $\sigma=\sqrt{18}\approx4.24$. Se aproxima por $Y\sim N(20;\,4.24)$.
- $P(X>=10)\approx P(Y>=9.5)=P(Z>=-2.47)=P(Z<=2.47)$.
= $0.9932$
! Corregir hacia el lado equivocado: «al menos 10» incluye el 10, así que se empieza en 9,5.
# 1.20.4
Una estudiante pidió en la cafetería 3 bocadillos, 2 refrescos y 2 bolsas de patatas y pagó un total de 19 euros. Al mirar la cuenta comprobó que le habían cobrado un bocadillo y una bolsa de patatas de más. Reclamó y le devolvieron 4 euros. Para compensar el error, el vendedor le ofreció llevarse un bocadillo y un refresco por solo 3 euros, lo que suponía un descuento del 40 % respecto a sus precios originales. ¿Cuáles eran los respectivos precios sin descuento de un bocadillo, de un refresco y de una bolsa de patatas?
~ La cuenta de la cafetería | planteamiento sistemas
> Los 19 euros incluyen lo cobrado de más: lo que de verdad pidió vale $19-4=15$.
- $x$, $y$, $z$: precio del bocadillo, del refresco y de la bolsa. Pedido real: $3x+2y+2z=15$.
- Lo devuelto: $x+z=4$.
- Con un 40 % de descuento se paga el 60 %: $0.6(x+y)=3$, así que $x+y=5$.
- $z=4-x$ e $y=5-x$: $3x+10-2x+8-2x=18-x=15$ y $x=3$.
= Bocadillo, 3 €; refresco, 2 €; bolsa de patatas, 1 €.
! Escribir $0.4(x+y)=3$: el 40 % es lo que se ahorra, no lo que se paga.
# 2.20.4
Dados el punto $A(2,1,0)$ y el plano $\pi\equiv2x+3y+4z=36$, se pide:
a) (0,75 puntos) Determinar la distancia del punto $A$ al plano $\pi$.
b) (1 punto) Hallar las coordenadas del punto del plano $\pi$ más próximo al punto $A$.
c) (0,75 puntos) Hallar el punto simétrico de $A$ respecto al plano $\pi$.
~ Distancia, proyección y simétrico | distancias proyecciones
> El punto más próximo es el pie de la perpendicular; el simétrico está al doble de camino.
## a)
- $\frac{|4+3-36|}{\sqrt{4+9+16}}=\frac{29}{\sqrt{29}}$.
= $\sqrt{29}\approx5.39$
## b)
- $(2+2t,\,1+3t,\,4t)$ en $\pi$: $7+29t=36$, $t=1$.
= $(4,4,4)$
## c)
- Con $t=2$.
= $A'(6,7,8)$
! Tomar el simétrico respecto del punto medio al revés: el pie es el punto medio, no el extremo.
# 3.20.4
Dada la función $f(x)=\sqrt{4x^2-x^4}$, se pide:
a) (0,5 puntos) Determinar su dominio.
b) (1,5 puntos) Determinar sus intervalos de crecimiento y de decrecimiento.
c) (0,5 puntos) Calcular los límites laterales $\displaystyle\lim_{x->0^-}\frac{f(x)}x$ y $\displaystyle\lim_{x->0^+}\frac{f(x)}x$.
~ Una raíz con pico en el origen | funciones monotonia limites
> $\sqrt{x^2}$ no es $x$, sino $|x|$: $f(x)=|x|\sqrt{4-x^2}$. De ahí salen los dos límites distintos.
## a)
- $4x^2-x^4=x^2(4-x^2)>=0$ si $x^2<=4$.
= $[-2,2]$
## b)
- $f'(x)=\frac{8x-4x^3}{2\sqrt{4x^2-x^4}}=\frac{2x(2-x^2)}{\sqrt{4x^2-x^4}}$. El signo lo da $x(2-x^2)$, que cambia en $0$ y en $\pm\sqrt2$.
= Crece en $(-2,-\sqrt2)$ y $(0,\sqrt2)$; decrece en $(-\sqrt2,0)$ y $(\sqrt2,2)$.
## c)
- $\frac{f(x)}x=\frac{|x|}x\sqrt{4-x^2}$, y $\frac{|x|}x$ vale $-1$ a la izquierda y 1 a la derecha.
= $-2$ por la izquierda y $2$ por la derecha.
! Simplificar $\frac{\sqrt{x^2}}x=1$ también cuando $x$ es negativo.
%f 1 | abs(x)*sqrt(4-x^2) ; -2 ; 2 | | -2.6 2.6 -.6 2.6
# 4.3.2
Una compañía farmacéutica vende un medicamento que alivia la dermatitis atópica en un 80 % de los casos. Si un enfermo es tratado con un placebo, la probabilidad de mejoría espontánea es del 10 %. En un estudio experimental, la mitad de los pacientes han sido tratados con el medicamento y la otra mitad con un placebo.
a) (1 punto) Determinar cuál es la probabilidad de que un paciente elegido al azar haya mejorado.
b) (1,5 puntos) Si un paciente elegido al azar ha mejorado, hallar la probabilidad de que haya sido tratado con el medicamento.
~ Medicamento o placebo | bayes condicionada
> Dos ramas del mismo tamaño: la probabilidad de mejorar queda en medio de 0,8 y 0,1.
## a)
- $0.5*0.8+0.5*0.1$.
= $0.45$
## b)
- $\frac{0.5*0.8}{0.45}=\frac{0.40}{0.45}$.
= $\frac89\approx0.8889$
! Responder $0.8$: es la probabilidad de mejorar si se tomó el medicamento.
# 1.20.5
La aerolínea «Air», para uno de sus vuelos, ha puesto a la venta 12 plazas de Clase Preferente ($P$), a 250 euros cada una, 36 plazas de Clase Turista ($T$), a 150 euros cada una, y 72 plazas de Clase Económica ($E$), a 100 euros cada una. Se sabe que ha vendido el 90 % del total de las plazas, recaudando un importe de 13800 euros.
a) (0,25 puntos) Determine el número total de plazas vendidas.
b) (2,25 puntos) Sabiendo que se han vendido el triple de plazas de clase ($T$) que de clase ($P$), obtenga el número de billetes vendidos de cada clase y cuánto dinero se ha recaudado de cada clase.
~ Billetes de avión | planteamiento sistemas
> El 90 % es del total de plazas, no de cada clase: el reparto es lo que hay que hallar.
## a)
- $0.9*(12+36+72)=0.9*120$.
= 108 plazas
## b)
- $P+T+E=108$, $250P+150T+100E=13800$ y $T=3P$.
- $4P+E=108$ y $700P+100E=13800$. Con $E=108-4P$: $300P=3000$.
= 10 de Preferente (2500 €), 30 de Turista (4500 €) y 68 de Económica (6800 €).
! No comprobar que caben: 10, 30 y 68 están por debajo de 12, 36 y 72.
# 2.20.5
Dados los vectores $\vec v=(1,0,-1)$ y $\vec w=(1,1,0)$, se pide:
a) (1 punto) Calcular un vector que sea ortogonal (perpendicular) a $\vec v$ y a $\vec w$, que tenga módulo $\dfrac{\sqrt3}2$, y cuya tercera coordenada sea negativa.
b) (0,5 puntos) Calcular un vector $\vec u$ ortogonal a $\vec v$ y tal que $\vec u$, $\vec v$ y $\vec w$ sean linealmente independientes.
c) (1 punto) Hallar la proyección del punto $P(5,1,-1)$ sobre el plano que pasa por el origen de coordenadas y contiene a los vectores $\vec v$ y $\vec w$.
~ Vectores perpendiculares y una proyección | vectores productos proyecciones
> El producto vectorial da la dirección; después se ajustan el tamaño y el sentido.
## a)
- $\vec v\times\vec w=(1,-1,1)$, de módulo $\sqrt3$. Para el módulo pedido, la mitad; para la tercera coordenada, cambiado de signo.
= $\left(-\frac12,\,\frac12,\,-\frac12\right)$
## b)
- $\vec u=(0,1,0)$ cumple $\vec u*\vec v=0$, y $\D{0 1 0;1 0 -1;1 1 0}=-1\neq0$.
= Por ejemplo, $\vec u=(0,1,0)$. También vale el de a).
## c)
- Plano: $x-y+z=0$. Perpendicular: $(5+t,\,1-t,\,-1+t)$, que da $3+3t=0$ y $t=-1$.
= $(4,2,-2)$
! Proyectar solo sobre uno de los dos vectores: se pide sobre el plano.
# 3.20.5
Dada la función $f(x)=\begin{cases}2\sin\left(\dfrac{\pi x^2}2\right)&\text{si }x<=1\\\dfrac{x-1}{\sqrt x-1}&\text{si }x>1\end{cases}$, se pide:
a) (0,75 puntos) Estudiar la continuidad de $f(x)$ en $x=1$.
b) (0,75 puntos) Determinar, si existe, $f'(1)$.
c) (1 punto) Calcular el valor de $\displaystyle\int_0^1xf(x)\,dx$.
~ Seno y raíz unidos en 1 | continuidad derivabilidad tecnicas-integracion definida
> $x-1$ es una diferencia de cuadrados, $(\sqrt x-1)(\sqrt x+1)$: el segundo trozo es, sin más, $\sqrt x+1$.
## a)
- $f(1)=2\sin\frac\pi2=2$. Por la derecha, $\sqrt x+1->2$.
= Es continua en $x=1$.
## b)
- Por la izquierda, $f'(x)=2\pi x\cos\frac{\pi x^2}2->2\pi*0=0$. Por la derecha, $\frac1{2\sqrt x}->\frac12$.
= No existe $f'(1)$.
## c)
- $\int2x\sin\frac{\pi x^2}2\,dx=-\frac2\pi\cos\frac{\pi x^2}2$, porque $\pi x$ es la derivada de lo de dentro.
- Entre 0 y 1: $-\frac2\pi(0-1)$.
= $\frac2\pi\approx0.637$
! Olvidar la $x$ que multiplica: es la que hace que la integral sea inmediata.
%f 0 | 2*sin(pi*x^2/2) ; -1.6 ; 1 & sqrt(x)+1 ; 1 ; 30 | | -1.7 4 -2.3 3.3
# 4.3.3
Dados dos sucesos aleatorios $A$ y $B$, con probabilidades respectivas $P(A)=0.4$ y $P(B)=0.5$, se denota por $\overline A$ y $\overline B$ a los sucesos complementarios de $A$ y $B$. Se pide:
a) (1 punto) Suponiendo que $A$ y $B$ son independientes, calcular $P((A\cap B)\cup(\overline A\cap\overline B))$.
b) (1 punto) Suponiendo que $A$ y $B$ son incompatibles, calcular $P((A\cap B)\cup(\overline A\cap\overline B))$.
c) (0,5 puntos) Si $P(A\cup B)=0.9$, ¿son $A$ y $B$ independientes?
~ O los dos o ninguno | sucesos condicionada
> El suceso pedido es «ocurren los dos o no ocurre ninguno». Las dos partes no se solapan: se suman.
## a)
- $0.4*0.5+0.6*0.5=0.2+0.3$.
= $0.5$
## b)
- $P(A\cap B)=0$ y $P(\overline A\cap\overline B)=1-P(A\cup B)=1-0.9$.
= $0.1$
## c)
- $P(A\cap B)=0.4+0.5-0.9=0$, distinto de $0.4*0.5=0.2$.
= No: son incompatibles.
! Usar en b) la regla del producto de a): la hipótesis ha cambiado.
# 1.20.6
Sean las matrices $A=\M{1 1 1;1 0 -2;1 1 -1}$ y $B=\M{0 0 4;1 m 2;m 2 1}$. Se pide:
a) (0,5 puntos) Calcular los valores de $m\in\mathbb{R}$ para los cuales $B$ no tiene inversa.
b) (1 punto) Para $m=1$, calcular la inversa de la matriz $B$.
c) (1 punto) Para $m=2$, calcular la matriz producto $A^tB$ (donde $A^t$ denota la matriz traspuesta de $A$) y el determinante de la matriz $A^2B$.
~ Inversa, producto y determinante | inversa matrices determinantes
> La primera fila de $B$ tiene dos ceros: por ella el determinante es una sola cuenta.
## a)
- $|B|=4(2-m^2)$.
= $m=\sqrt2$ y $m=-\sqrt2$
## b)
- $B=\M{0 0 4;1 1 2;1 2 1}$, con $|B|=4$. La traspuesta de los adjuntos, entre 4.
= $B^{-1}=\frac14\M{-3 8 -4;1 -4 4;1 0 0}$
## c)
- $A^tB=\M{1 1 1;1 0 1;1 -2 -1}\M{0 0 4;1 2 2;2 2 1}$.
- $|A|=2$ y $|B|=4(2-4)=-8$: $|A^2B|=|A|^2|B|=4*(-8)$.
= $A^tB=\M{3 4 7;2 2 5;-4 -6 -1}$ y $|A^2B|=-32$
! Calcular $A^2B$ entera para su determinante: no hace falta.
# 2.20.6
Dadas las rectas $r\equiv\begin{cases}x-y=5\\y+z=1\end{cases}$ y $s\equiv\begin{cases}x+z=3\\y+z=4\end{cases}$, se pide:
a) (1,25 puntos) Escribir unas ecuaciones paramétricas de cada una de las dos rectas y determinar la posición relativa de ambas.
b) (1,25 puntos) Dado el punto $P(5,0,1)$, de la recta $r$, obtener un punto $Q$, de la recta $s$, de modo que el triángulo $OPQ$ sea rectángulo, con ángulo recto en $O(0,0,0)$, y calcular las longitudes de los tres lados de dicho triángulo.
~ Paralelas y un triángulo rectángulo | rectas posiciones productos
> Ángulo recto en el origen: los vectores $\vec{OP}$ y $\vec{OQ}$ tienen producto escalar cero.
## a)
- $r$: con $y=\lambda$, $(5+\lambda,\,\lambda,\,1-\lambda)$. $s$: con $z=\mu$, $(3-\mu,\,4-\mu,\,\mu)$.
- Direcciones $(1,1,-1)$ y $(-1,-1,1)$: proporcionales. $(5,0,1)$ no cumple $x+z=3$.
= Son paralelas.
## b)
- $\vec{OP}*\vec{OQ}=5(3-\mu)+\mu=15-4\mu=0$, $\mu=\frac{15}4$.
- $|OP|=\sqrt{26}$, $|OQ|=\frac{\sqrt{235}}4$ y, por Pitágoras, $|PQ|=\sqrt{26+\frac{235}{16}}$.
= $Q\left(-\frac34,\frac14,\frac{15}4\right)$; lados $\sqrt{26}\approx5.10$, $\frac{\sqrt{235}}4\approx3.83$ y $\frac{\sqrt{651}}4\approx6.38$.
! Usar el mismo parámetro para las dos rectas.
# 3.20.6
Dada la función $f(x)=\dfrac1{2(x-1)}$, se pide:
a) (1,25 puntos) Determinar las asíntotas de la curva $y=f(x)$ y estudiar los intervalos de crecimiento y de decrecimiento de $f(x)$.
b) (1,25 puntos) Calcular el área del recinto acotado limitado por la curva $y=f(x)$ y la recta $2x+4y=7$.
~ Área entre una hipérbola y una recta | limites monotonia areas
> Se despeja $y$ en la recta y se igualan: los dos cortes son los límites de la integral.
## a)
- El denominador se anula en $x=1$; en el infinito, $f(x)->0$. $f'(x)=-\frac1{2(x-1)^2}<0$.
= Asíntotas $x=1$ e $y=0$; decrece en $(-\infty,1)$ y en $(1,+\infty)$.
## b)
- $\frac1{2(x-1)}=\frac{7-2x}4$ da $2x^2-9x+9=0$: $x=\frac32$ y $x=3$. En $x=2$, la recta vale $\frac34$ y la curva, $\frac12$.
- $\int_{3/2}^3\left(\frac74-\frac x2-\frac1{2(x-1)}\right)dx=\left[\frac{7x}4-\frac{x^2}4-\frac{\ln(x-1)}2\right]_{3/2}^3=\frac{15}{16}-\frac{\ln4}2$.
= $\frac{15}{16}-\ln2\approx0.244$ u²
! Olvidar el $\frac12$ delante del logaritmo.
%f 1 | 7/4-x/2 | 1/(2*(x-1)) | -.6 4.6 -1.2 2.6
%area 1 3/2 3 15/16-ln(2)
# 5.2.3
Una compañía de mensajería tiene una probabilidad del 2 % de dañar cada uno de sus envíos. Asumimos que las probabilidades de que varios envíos distintos resulten dañados son independientes entre sí. Se pide:
a) (0,5 puntos) Hallar la probabilidad de que en un lote de 10 paquetes hayan llegado con desperfectos exactamente 2 envíos.
b) (0,5 puntos) Hallar la probabilidad de que en un lote de 10 paquetes hayan llegado con desperfectos 2 o más envíos.
c) (1,5 puntos) Usando la aproximación por la normal adecuada, hallar la probabilidad de que en un lote de 2000 paquetes hayan llegado exactamente 30 paquetes defectuosos.
~ Envíos dañados: binomial y normal | binomial aprox-normal
> Un valor exacto de la binomial es, en la normal, un intervalo de anchura 1.
## a)
- $X\sim B(10,\,0.02)$: $P(X=2)=45*0.02^2*0.98^8$.
= $\approx0.0153$
## b)
- $1-0.98^{10}-10*0.02*0.98^9=1-0.8171-0.1667$.
= $\approx0.0162$
## c)
- $B(2000,\,0.02)$: $\mu=40$ y $\sigma=\sqrt{39.2}\approx6.26$.
- $P(29.5<=Y<=30.5)=P(-1.68<=Z<=-1.52)=0.9535-0.9357$.
= $\approx0.0178$
! Poner $\sigma=39.2$: eso es la varianza.
# 1.20.7
Se da la matriz $A=\M{1 0 a;-2 a+1 2;-3 a-1 a}$, que depende del parámetro real $a$, y una matriz cuadrada $B$ de orden 3 tal que $B^2=\frac13I-2B$, siendo $I$ la matriz identidad de orden 3.
**Obtener razonadamente, escribiendo todos los pasos del razonamiento utilizado:**
a) (4 puntos) El rango de la matriz $A$ en función del parámetro $a$ y el determinante de la matriz $2A^{-1}$ cuando $a=1$.
b) (3 puntos) Todas las soluciones del sistema de ecuaciones $A\M{x;y;z}=\M{-1;2;0}$ cuando $a=-1$.
c) (3 puntos) La comprobación de que $B$ es invertible, encontrando $m$ y $n$ tales que $B^{-1}=mB+nI$.
~ Rango, sistema y una inversa sin conocer la matriz | rango sistemas inversa determinantes
> En c) no se sabe cuánto vale $B$, pero la igualdad basta: se saca $B$ factor común hasta que quede $B*(\ldots)=I$.
## a)
- $|A|=a^2-a+2+a(a+5)=2(a+1)^2$. Con $a=-1$, las filas primera y segunda son proporcionales: rango 2.
- Si $a=1$, $|A|=8$ y $|2A^{-1}|=2^3*\frac18$.
= Rango 3 si $a\neq-1$ y rango 2 si $a=-1$; $|2A^{-1}|=1$.
## b)
- $x-z=-1$, $-2x+2z=2$ (la misma) y $-3x-2y-z=0$.
- $x=z-1$ y $2y=-3(z-1)-z=3-4z$.
= $x=-1+\lambda$, $y=\frac32-2\lambda$, $z=\lambda$
## c)
- $B^2+2B=\frac13I$. Al multiplicar por 3: $3B^2+6B=I$, es decir, $B(3B+6I)=I$.
= $B$ es invertible y $B^{-1}=3B+6I$: $m=3$ y $n=6$.
! Escribir $|2A^{-1}|=2*\frac18$: el 2 sale al cubo porque la matriz es de orden 3.
# 2.20.7
Consideramos en el espacio las rectas $r:\begin{cases}x-y+3=0\\2x-z+3=0\end{cases}$ y $s:x=y+1=\dfrac{z-2}2$.
**Obtener razonadamente, escribiendo todos los pasos del razonamiento utilizado:**
a) (3 puntos) La ecuación del plano que contiene las rectas $r$ y $s$.
b) (4 puntos) La recta que pasa por $P(0,-1,2)$ y corta perpendicularmente a la recta $r$.
c) (3 puntos) El valor que deben tener los parámetros reales $a$ y $b$ para que la recta $s$ esté contenida en el plano $\pi:x-2y+az=b$.
~ Paralelas, perpendicular y recta contenida | planos rectas posiciones
> Las dos rectas tienen la misma dirección, $(1,1,2)$: son paralelas y hay un plano que las une.
## a)
- $r$: $(t,\,3+t,\,3+2t)$. $s$: $(t,\,-1+t,\,2+2t)$. De una a otra: $(0,4,1)$.
- $(1,1,2)\times(0,4,1)=(-7,-1,4)$.
= $7x+y-4z+9=0$
## b)
- Vector de $P$ a un punto de $r$: $(t,\,4+t,\,1+2t)$. Por $(1,1,2)$: $6+6t=0$, $t=-1$.
- El vector queda $(-1,3,-1)$ y el corte con $r$, $(-1,2,1)$.
= $(x,y,z)=(-\lambda,\,-1+3\lambda,\,2-\lambda)$
## c)
- Dirección contenida: $(1,1,2)*(1,-2,a)=-1+2a=0$, $a=\frac12$.
- El punto $(0,-1,2)$ también: $2+2a=b$.
= $a=\frac12$ y $b=3$
! En c), imponer solo la dirección: la recta podría ser paralela y quedar fuera del plano.
# 3.20.7
Se considera la función $f(x)=xe^{-x^2}$.
**Obtener razonadamente, escribiendo todos los pasos del razonamiento utilizado:**
a) Las asíntotas, los intervalos de crecimiento y de decrecimiento, así como los máximos y mínimos relativos de la función $f(x)$.
b) La representación gráfica de la curva $y=f(x)$.
c) El valor del parámetro $a$ para que se pueda aplicar el teorema de Rolle en el intervalo $[0,1]$ a la función $g(x)=f(x)+ax$.
d) El valor de las integrales indefinidas $\displaystyle\int f(x)\,dx$ y $\displaystyle\int xe^{-x}\,dx$.
~ Estudio completo de una función con exponencial | representacion monotonia teoremas tecnicas-integracion
> Las dos integrales se parecen y no se hacen igual: con $x^2$ en el exponente es inmediata; con $x$, por partes.
## a)
- No hay verticales. $\lim_{x->\pm\infty}\frac x{e^{x^2}}=0$.
- $f'(x)=(1-2x^2)e^{-x^2}=0$ en $x=\pm\frac{\sqrt2}2$. $f\left(\frac{\sqrt2}2\right)=\frac1{\sqrt{2e}}\approx0.43$.
= Horizontal $y=0$. Crece en $\left(-\frac{\sqrt2}2,\frac{\sqrt2}2\right)$ y decrece fuera. Mínimo en $\left(-\frac{\sqrt2}2,-\frac1{\sqrt{2e}}\right)$ y máximo en $\left(\frac{\sqrt2}2,\frac1{\sqrt{2e}}\right)$.
## b)
- Es impar y pasa por el origen: basta con dibujar la derecha y girarla.
= Sube desde el mínimo hasta el máximo pasando por $(0,0)$ y por los dos lados se pega al eje.
## c)
- $g$ es continua y derivable. Falta $g(0)=g(1)$: $0=\frac1e+a$.
= $a=-\frac1e$
## d)
- $\int xe^{-x^2}\,dx=-\frac12\int(-2x)e^{-x^2}\,dx$.
- Por partes, con $u=x$: $\int xe^{-x}\,dx=-xe^{-x}+\int e^{-x}\,dx$.
= $-\frac12e^{-x^2}+C$ y $-(x+1)e^{-x}+C$
! Integrar $xe^{-x}$ como si fuera inmediata.
%f 1 | x*exp(-x^2) | | -3 3 -.7 .7
# 1.20.8
Se da el sistema
$$\begin{cases}x+y+z=4\\3x+4y+5z=5\\7x+9y+11z=\alpha\end{cases}$$
donde $\alpha$ es un parámetro real.
**Obtener razonadamente, escribiendo todos los pasos del razonamiento utilizado:**
a) (4 puntos) Los valores de $\alpha$ para los que el sistema es compatible y los valores de $\alpha$ para los que el sistema es incompatible.
b) (4 puntos) Todas las soluciones del sistema cuando sea compatible.
c) (2 puntos) La discusión de la compatibilidad y determinación del nuevo sistema deducido del anterior al cambiar el coeficiente 11 por cualquier otro número diferente.
~ Una ecuación que es combinación de las otras | discusion sistemas
> $(7,9,11)=(1,1,1)+2(3,4,5)$: la tercera ecuación solo cabe si $\alpha$ sigue la misma cuenta.
## a)
- Para que se cumpla $E_3=E_1+2E_2$, el término tiene que ser $4+2*5=14$.
= Compatible si $\alpha=14$; incompatible si $\alpha\neq14$.
## b)
- Con $\alpha=14$ sobra la tercera. Segunda menos tres veces la primera: $y+2z=-7$.
- $y=-7-2z$ y $x=4-y-z=11+z$.
= $x=11+\lambda$, $y=-7-2\lambda$, $z=\lambda$
## c)
- Con $k$ en lugar de 11, el determinante es $k-11$, distinto de cero si $k\neq11$.
= Compatible determinado, sea cual sea $\alpha$.
! Pensar que en c) sigue importando el valor de $\alpha$: con determinante no nulo siempre hay una única solución.
# 2.20.8
Sea $\pi$ el plano de ecuación $9x+12y+20z=180$.
**Obtener razonadamente, escribiendo todos los pasos del razonamiento utilizado:**
a) (4 puntos) Las ecuaciones de los dos planos paralelos a $\pi$ que distan 4 unidades de $\pi$.
b) (4 puntos) Los puntos $A$, $B$ y $C$ intersección del plano $\pi$ con los ejes $OX$, $OY$ y $OZ$ y el ángulo que forman los vectores $\vec{AB}$ y $\vec{AC}$.
c) (2 puntos) El volumen del tetraedro cuyos vértices son el origen $O$ de coordenadas y los puntos $A$, $B$ y $C$.
~ Un plano y sus cortes con los ejes | planos distancias angulos areas-volumenes
> El módulo del normal es exacto: $\sqrt{81+144+400}=25$.
## a)
- $9x+12y+20z=D$, con $\frac{|D-180|}{25}=4$: $D-180=\pm100$.
= $9x+12y+20z=280$ y $9x+12y+20z=80$
## b)
- $A(20,0,0)$, $B(0,15,0)$ y $C(0,0,9)$. $\vec{AB}=(-20,15,0)$ y $\vec{AC}=(-20,0,9)$.
- $\cos\alpha=\frac{400}{25\sqrt{481}}=\frac{16}{\sqrt{481}}\approx0.7295$.
= $\alpha\approx43.15^\circ$
## c)
- Tres aristas perpendiculares en $O$: $\frac16*20*15*9$.
= $450$ u³
! Olvidar el módulo del normal y escribir $D=180\pm4$.
# 3.20.8
Las coordenadas iniciales de los móviles $A$ y $B$ son $(0,0)$ y $(250,0)$, respectivamente, siendo 1 km la distancia del origen de coordenadas a cada uno de los puntos $(1,0)$ y $(0,1)$. El móvil $A$ se desplaza sobre el eje $OY$ desde su posición inicial hasta el punto $\left(0,\dfrac{375}2\right)$ con velocidad de 30 km/h y, simultáneamente, el móvil $B$ se desplaza sobre el eje $OX$ desde su posición inicial hasta el origen de coordenadas con velocidad de 40 km/h.
**Obtener razonadamente, escribiendo todos los pasos del razonamiento utilizado:**
a) (2 puntos) La distancia $f(t)$ entre los móviles $A$ y $B$ durante el desplazamiento, en función del tiempo $t$ en horas desde que comenzaron a desplazarse.
b) (4 puntos) El tiempo $T$ que tardan los móviles en desplazarse desde su posición inicial a su posición final, y los intervalos de crecimiento y de decrecimiento de la función $f$ a lo largo del trayecto.
c) (4 puntos) Los valores de $t$ para los que la distancia de los móviles es máxima y mínima durante su desplazamiento y dichas distancias máxima y mínima.
~ Dos móviles que se acercan y se alejan | optimizacion monotonia
> Se dibujan las dos posiciones y la distancia es la hipotenusa de un triángulo rectángulo.
## a)
- A las $t$ horas, $A(0,30t)$ y $B(250-40t,0)$.
- $\sqrt{(250-40t)^2+(30t)^2}=\sqrt{2500t^2-20000t+62500}$.
= $f(t)=50\sqrt{t^2-8t+25}$ km
## b)
- $\frac{187.5}{30}=6.25$ y $\frac{250}{40}=6.25$: llegan a la vez.
- $f'(t)=\frac{50(t-4)}{\sqrt{t^2-8t+25}}$: cambia de signo en $t=4$.
= $T=6.25$ horas; decrece en $(0,4)$ y crece en $(4;\,6.25)$.
## c)
- $f(4)=50*3=150$. En los extremos, $f(0)=250$ y $f(6.25)=187.5$.
= Mínima a las 4 horas, 150 km; máxima al empezar, 250 km.
! Buscar el máximo con la derivada: está en un extremo del intervalo.
%f 1 | 50*sqrt(x^2-8*x+25) ; 0 ; 6.25 | | -.8 7.4 -30 280
`);
