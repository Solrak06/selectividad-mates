PAU('mat', String.raw`
# 1.1.5
Considerar el sistema de ecuaciones
$$\begin{cases}y+z=1\\(\lambda-1)x+y+z=\lambda\\x+(\lambda-1)y-z=0\end{cases}$$
a) (1 punto) Discutirlo según los valores del parámetro $\lambda$.
b) (1 punto) Resolverlo para $\lambda=0$.
c) (1 punto) Resolverlo para $\lambda=3$.
~ Restar las dos primeras | discusion sistemas
> La segunda menos la primera es $(\lambda-1)x=\lambda-1$: si $\lambda\neq1$, $x=1$.
## a)
- $|A|=\lambda^2-\lambda=\lambda(\lambda-1)$.
- $\lambda=0$: la segunda es $-x+y+z=0$ y la tercera, la misma con el signo cambiado. $\lambda=1$: las dos primeras son iguales.
= Determinado si $\lambda\neq0$ y $\lambda\neq1$; indeterminado si $\lambda=0$ o $\lambda=1$. Siempre tiene solución.
## b)
- $x=1$, y queda $y+z=1$.
= $x=1$, $y=1-\mu$, $z=\mu$
## c)
- $x=1$ y $z=1-y$. En la tercera, $1+2y-1+y=0$.
= $x=1$, $y=0$, $z=1$
! Dividir entre $\lambda-1$ y olvidar el caso $\lambda=1$.
# 2.1.7
Sea la superficie esférica de ecuación $x^2+y^2+z^2-6x-6y-8z+9=0$.
a) (0,5 puntos) Determinar su centro y su radio.
b) (0,5 puntos) Hallar la ecuación de la recta que contiene al diámetro paralelo al eje $OY$.
c) (1 punto) Obtener el centro y el radio de la circunferencia que resulta al cortar dicha esfera con el plano $z=0$.
d) (1 punto) Hallar la ecuación del plano tangente a la esfera en su punto del eje $OX$.
~ Una esfera cortada y tocada | distancias planos rectas
> Con el centro y el radio sale todo: un corte plano es una circunferencia, y el plano tangente es perpendicular al radio.
## a)
- $(x-3)^2+(y-3)^2+(z-4)^2=9+9+16-9=25$.
= Centro $C(3,3,4)$ y radio 5
## b)
- Pasa por el centro con la dirección de $OY$, $(0,1,0)$.
= $(x,y,z)=(3,3,4)+t(0,1,0)$, es decir, $x=3$, $z=4$
## c)
- Con $z=0$: $(x-3)^2+(y-3)^2=25-16=9$.
= Centro $(3,3,0)$ y radio 3
## d)
- En $OX$, $y=z=0$: $x^2-6x+9=0$, $x=3$. Un solo punto, $T(3,0,0)$.
- Normal: $\overrightarrow{TC}=(0,3,4)$. El plano pasa por $T$.
= $3y+4z=0$
! Tomar como centro $(-3,-3,-4)$, o 25 como radio.
# 3.1.7
Sea la función $f(x)=2x+\sin2x$
a) (1 punto) Determinar si tiene asíntotas de algún tipo.
b) (1 punto) Estudiar su monotonía y la existencia de extremos relativos.
~ Sube sin parar y sin asíntota | limites monotonia
> La gráfica serpentea alrededor de la recta $y=2x$: no se separa de ella, pero tampoco se le acerca cada vez más.
## a)
- Es continua en $\mathbb R$: no hay verticales. Cuando $x->\pm\infty$, $f->\pm\infty$: no hay horizontales.
- Oblicua: $m=\lim\frac{f(x)}x=2$, pero $\lim(f(x)-2x)=\lim\sin2x$ no existe.
= No tiene asíntotas de ningún tipo.
## b)
- $f'(x)=2+2\cos2x=4\cos^2x>=0$. Solo vale 0 en $x=\frac\pi2+k\pi$, y ahí no cambia de signo.
= Es creciente en todo $\mathbb R$ y no tiene extremos relativos.
! Dar por extremo cualquier punto con derivada 0.
%f 1 | 2*x+sin(2*x) | 2*x | -4 4 -9 9
# 3.1.8
Dados tres números reales cualesquiera $r_1$, $r_2$ y $r_3$, hallar el número real $x$ que minimiza la función
$$D(x)=(r_1-x)^2+(r_2-x)^2+(r_3-x)^2$$
~ El número más cercano a tres | optimizacion derivadas
> $D(x)$ es una parábola abierta hacia arriba: el mínimo está donde la derivada es 0.
- $D'(x)=-2(r_1-x)-2(r_2-x)-2(r_3-x)=6x-2(r_1+r_2+r_3)$.
- $D'(x)=0$: $x=\frac{r_1+r_2+r_3}3$. $D''(x)=6>0$: es un mínimo.
= $x=\frac{r_1+r_2+r_3}3$, la media de los tres números
! Olvidar el signo menos al derivar $(r-x)^2$.
# 1.1.6
a) (2 puntos) Discutir en función de los valores de $k$ y resolver el sistema
$$\begin{cases}x+y+5z=0\\2x-kz=0\\x-y+z=0\end{cases}$$
b) (1 punto) Discutir en función de los valores de $\lambda$ y resolver en los casos de compatibilidad del sistema
$$\begin{cases}x+y+5z=0\\2x-3z=0\\x-y+z=0\\x+2y+2\lambda z=\lambda\end{cases}$$
~ El segundo sistema contiene al primero | discusion sistemas
> Las tres primeras ecuaciones de b) son las de a) con $k=3$: ya se sabe qué solución tienen.
## a)
- $|A|=-2k-12$. Es homogéneo: siempre tiene, al menos, la solución nula.
- $k=-6$: $2x+6z=0$ da $x=-3z$, y de la primera, $y=-2z$.
= Si $k\neq-6$, solo $x=y=z=0$. Si $k=-6$, indeterminado: $x=-3\mu$, $y=-2\mu$, $z=\mu$.
## b)
- $k=3$ no es $-6$: las tres primeras obligan a $x=y=z=0$. En la cuarta queda $0=\lambda$.
= Incompatible si $\lambda\neq0$. Si $\lambda=0$, determinado, con $x=y=z=0$.
! Buscar en b) un determinante $4\times4$ sin aprovechar a).
# 2.1.8
Se consideran los puntos $A(1,a,0)$, $B(1,1,a-2)$ y $C(1,-1,a)$.
a) (1 punto) Comprobar que no están alineados, cualquiera que sea el valor que tome el parámetro $a$.
b) (1 punto) Hallar el área del triángulo que determinan los tres puntos.
~ El área no depende de $a$ | areas-volumenes productos
> Los puntos se mueven con $a$, pero el producto vectorial de dos lados no cambia.
## a)
- $\overrightarrow{AB}=(0,1-a,a-2)$ y $\overrightarrow{AC}=(0,-1-a,a)$.
- $\overrightarrow{AB}\times\overrightarrow{AC}=(a(1-a)+(a-2)(1+a),\,0,\,0)=(-2,0,0)$.
= El producto vectorial nunca es el vector nulo: no están alineados.
## b)
- La mitad del módulo: $\frac22$.
= 1 u², para cualquier $a$
! Probar solo con un par de valores de $a$.
# 2.1.9
Sean la recta
$$r:\frac{x-1}m=\frac y4=\frac{z-1}2$$
y el plano
$$\pi:2x-y+kz=0$$
a) (1 punto) Calcular $m$ y $k$ para que la recta sea perpendicular al plano.
b) (1 punto) Calcular $m$ y $k$ para que la recta esté contenida en el plano.
~ Una recta y un plano con dos letras | posiciones
> Se comparan la dirección de la recta, $(m,4,2)$, y la normal del plano, $(2,-1,k)$: proporcionales en a) y perpendiculares en b).
## a)
- $\frac m2=\frac4{-1}=\frac2k$.
= $m=-8$, $k=-\frac12$
## b)
- El punto $(1,0,1)$ tiene que estar en el plano: $2+k=0$, $k=-2$.
- $(m,4,2)*(2,-1,-2)=2m-8=0$.
= $m=4$, $k=-2$
! Pedir en b) solo que la recta sea paralela, sin comprobar un punto.
# 3.1.9
Sea la función $f(x)=x^4-4x^3+x^2+6x$.
a) (1,5 puntos) Determinar los puntos de corte de su gráfica con los ejes y los intervalos de crecimiento y decrecimiento.
b) (0,5 puntos) Esbozar la gráfica de la función.
c) (1 punto) Calcular el área determinada por la gráfica de $f$, el eje horizontal y las rectas $x=-1$ y $x=2$.
~ Cuatro raíces enteras | monotonia representacion areas
> $f(x)=x(x+1)(x-2)(x-3)$: las raíces dan los cortes y también dónde cambia el signo para el área.
## a)
- Raíces: $-1$, 0, 2 y 3. $f'(x)=4x^3-12x^2+2x+6=2(x-1)(2x^2-4x-3)$.
- $f'(x)=0$ en $1$ y en $1\pm\frac{\sqrt{10}}2$, aproximadamente $-0.58$ y $2.58$.
= Cortes: $(-1,0)$, $(0,0)$, $(2,0)$ y $(3,0)$. Decrece en $(-\infty;\,-0.58)$ y en $(1;\,2.58)$; crece en $(-0.58;\,1)$ y en $(2.58;\,+\infty)$.
## b)
- Mínimos de valor $-\frac94$ y máximo relativo en $(1,4)$.
= Una W simétrica respecto a la recta $x=1$.
## c)
- $F(x)=\frac{x^5}5-x^4+\frac{x^3}3+3x^2$. Entre $-1$ y 0 la función es negativa: $\int_{-1}^0f=-\frac{22}{15}$. Entre 0 y 2, $\int_0^2f=\frac{76}{15}$.
= $\frac{22}{15}+\frac{76}{15}=\frac{98}{15}\approx6.533$ u²
! Integrar de $-1$ a 2 de una vez: una parte se resta.
%f 1 | x^4-4*x^3+x^2+6*x | | -1.7 3.7 -3.5 7
%f 2 | x^4-4*x^3+x^2+6*x | | -1.6 2.6 -3.4 5
%area 2 -1 0 -22/15
%area 2 0 2 76/15
# 1.1.1
Sea el sistema
$$\begin{cases}-x+\lambda y+2z=\lambda\\2x+\lambda y-z=2\\\lambda x-y+2z=\lambda\end{cases}$$
a) (1 punto) Discutir la compatibilidad del sistema según los diversos valores de $\lambda$.
b) (1 punto) Resolver el sistema para $\lambda=-1$.
c) (1 punto) Resolver el sistema para $\lambda=2$.
~ Un solo valor especial | discusion sistemas
> El determinante es un cuadrado: solo se anula en $\lambda=-1$.
## a)
- $|A|=-3\lambda^2-6\lambda-3=-3(\lambda+1)^2$.
- $\lambda=-1$: la primera y la tercera son la misma.
= Determinado si $\lambda\neq-1$; indeterminado si $\lambda=-1$.
## b)
- $x+y-2z=1$ y $2x-y-z=2$. Sumando: $x-z=1$.
= $x=1+\mu$, $y=\mu$, $z=\mu$
## c)
- La segunda menos la tercera: $3y-3z=0$, $y=z$. Quedan $-x+4y=2$ y $2x+y=2$.
= $x=y=z=\frac23$
! Dar dos valores especiales por ver un polinomio de segundo grado.
# 2.1.1
Dados los vectores $\vec u=(a,1+a,2a)$, $\vec v=(a,1,a)$ y $\vec w=(1,a,1)$, se pide:
a) (1 punto) Determinar los valores de $a$ para que los vectores $\vec u$, $\vec v$ y $\vec w$ sean linealmente dependientes.
b) (0,5 puntos) Estudiar si el vector $\vec c=(3,3,0)$ depende linealmente de los vectores $\vec u$, $\vec v$ y $\vec w$ para el caso $a=2$. Justificar la respuesta.
c) (0,5 puntos) Justificar razonadamente si para $a=0$ se cumple la igualdad
$$\vec u*(\vec v\wedge\vec w)=0$$
**Nota.** El símbolo $\wedge$ significa producto vectorial.
~ Un determinante para tres preguntas | vectores productos
> El determinante de los tres vectores es también su producto mixto: con a) están contestadas b) y c).
## a)
- $\D{a 1+a 2a;a 1 a;1 a 1}=a^3-a=a(a-1)(a+1)$.
= $a=0$, $a=1$ y $a=-1$
## b)
- Con $a=2$ el determinante vale 6: son una base, y cualquier vector del espacio depende de ellos.
- Resolviendo $\alpha\vec u+\beta\vec v+\gamma\vec w=\vec c$: $\alpha=-\frac32$, $\beta=\frac32$, $\gamma=3$.
= Sí: $\vec c=-\frac32\vec u+\frac32\vec v+3\vec w$
## c)
- $\vec u*(\vec v\wedge\vec w)$ es el determinante de a), que en $a=0$ vale 0.
= Sí, se cumple: los tres vectores están en un mismo plano.
! Calcular el producto vectorial en c) sin ver que ya está hecho.
# 2.1.2
a) Hallar la ecuación del lugar geométrico de los puntos del plano tales que su distancia al punto $A(4,0)$ es el doble de su distancia a la recta $x=1$.
b) Comprobar que el anterior lugar geométrico es una cónica. Indicar el tipo de cónica que es y hallar sus focos.
~ El doble de lejos | distancias
> Las dos distancias se elevan al cuadrado, y la ecuación que queda dice qué cónica es.
## a)
- $\sqrt{(x-4)^2+y^2}=2|x-1|$: $x^2-8x+16+y^2=4x^2-8x+4$.
= $3x^2-y^2=12$
## b)
- $\frac{x^2}4-\frac{y^2}{12}=1$, con $a^2=4$ y $b^2=12$. $c^2=4+12=16$.
= Es una hipérbola, con focos $(4,0)$ y $(-4,0)$.
! Restar $a^2$ y $b^2$ para hallar $c$: eso es en la elipse.
# 3.1.1
Sea
$$f(x)=\begin{cases}\dfrac{\sin x}x+2&\text{si }x\neq0\\[2ex]k&\text{si }x=0\end{cases}$$
a) (1 punto) ¿Hay algún valor de $k$ para el cual $f(x)$ sea continua en $x=0$?
b) (1 punto) ¿Hay algún valor de $k$ para el cual $f(x)$ sea derivable en $x=0$?
c) (1 punto) Determinar sus asíntotas.
~ Rellenar el hueco del cero | continuidad derivabilidad limites
> Para ser derivable antes tiene que ser continua: en b) solo hay que probar el valor de a).
## a)
- $\lim_{x->0}\frac{\sin x}x=1$, así que $\lim_{x->0}f(x)=3$.
= Sí, $k=3$.
## b)
- $f'(0)=\lim_{x->0}\frac{\frac{\sin x}x+2-3}x=\lim_{x->0}\frac{\sin x-x}{x^2}$. Por L'Hôpital, $\lim\frac{\cos x-1}{2x}=\lim\frac{-\sin x}2=0$.
= Sí, $k=3$, y $f'(0)=0$.
## c)
- Cuando $x->\pm\infty$, $\frac{\sin x}x->0$, porque el seno no pasa de 1. En $x=0$ el límite es finito.
= Solo una horizontal, $y=2$.
! Poner una asíntota vertical en $x=0$ porque hay un denominador.
%f 2 | sin(x)/x+2 ; -16 ; -.001 & sin(x)/x+2 ; .001 ; 16 | 2 | -16 16 1.4 3.4
# 1.1.2
a) (1 punto) Encontrar los valores de $\lambda$ para los que la matriz
$$A=\M{\lambda-1 1 -1;0 \lambda-2 1;\lambda 0 2}$$
es invertible.
b) (1 punto) Para $\lambda=2$, hallar la inversa de $A$ y comprobar el resultado.
c) (1 punto) Resolver el sistema
$$A\M{x;y;z}=\M{0;0;0}$$
para $\lambda=1$
~ Cuándo hay inversa | inversa sistemas
> $\lambda=1$ es uno de los valores sin inversa: por eso el sistema de c) tiene más soluciones que la nula.
## a)
- $|A|=3\lambda^2-7\lambda+4=(\lambda-1)(3\lambda-4)$.
= Es invertible si $\lambda\neq1$ y $\lambda\neq\frac43$.
## b)
- $A=\M{1 1 -1;0 0 1;2 0 2}$ y $|A|=2$. Traspuesta de los adjuntos, entre 2.
- Comprobación: $AA^{-1}=\frac12\M{2 0 0;0 2 0;0 0 2}=I$.
= $A^{-1}=\frac12\M{0 -2 1;2 4 -1;0 2 0}$
## c)
- $y-z=0$, $-y+z=0$ y $x+2z=0$.
= $x=-2\mu$, $y=\mu$, $z=\mu$
! Contestar en c) que la única solución es la nula.
# 2.1.3
a) (1 punto) Encontrar la distancia del punto $P(1,-1,3)$ a la recta que pasa por los puntos $Q(1,2,1)$ y $R(1,0,-1)$.
b) (1 punto) Hallar el área del triángulo cuyos vértices son los puntos $P$, $Q$ y $R$.
c) (1 punto) Encontrar todos los puntos $S$ del plano determinado por $P$, $Q$ y $R$ de manera que el cuadrilátero de vértices $P$, $Q$, $R$ y $S$ sea un paralelogramo.
~ Tres paralelogramos con el mismo triángulo | distancias areas-volumenes
> $S$ puede quedar enfrente de $P$, de $Q$ o de $R$: hay tres soluciones.
## a)
- $\overrightarrow{QR}=(0,-2,-2)$ y $\overrightarrow{QP}=(0,-3,2)$: $|\overrightarrow{QP}\times\overrightarrow{QR}|=10$. Entre $|\overrightarrow{QR}|=2\sqrt2$.
= $\frac{5\sqrt2}2\approx3.54$ u
## b)
- La mitad del módulo del producto vectorial.
= 5 u²
## c)
- El vértice de enfrente es la suma de los otros dos menos el que queda enfrente: $P+Q-R$, $P+R-Q$ y $Q+R-P$.
= $S_1(1,1,5)$, $S_2(1,-3,1)$ y $S_3(1,3,-3)$
! Dar un solo punto: el enunciado pide todos.
# 3.1.2
De una función derivable $f(x)$ se conoce que pasa por el punto $A(-1,-4)$ y que su derivada es
$$f'(x)=\begin{cases}2-x&\text{si }x<=1\\[1ex]\dfrac1x&\text{si }x>1\end{cases}$$
a) Hallar la expresión de $f(x)$.
b) Obtener la ecuación de la recta tangente a $f(x)$ en $x=2$.
~ De la derivada a la función | integrales continuidad derivadas
> Cada trozo tiene su constante: una la da el punto $A$ y la otra, que la función sea continua en 1.
## a)
- $x<=1$: $2x-\frac{x^2}2+C$, y $-2-\frac12+C=-4$ da $C=-\frac32$. En 1 vale $2-\frac12-\frac32=0$.
- $x>1$: $\ln x+D$, y en 1 tiene que valer 0: $D=0$.
= $f(x)=\begin{cases}2x-\frac{x^2}2-\frac32&\text{si }x<=1\\\ln x&\text{si }x>1\end{cases}$
## b)
- $f(2)=\ln2$ y $f'(2)=\frac12$.
= $y=\frac12x-1+\ln2$
! Usar la misma constante en los dos trozos.
%f 1 | 2*x-x^2/2-1.5 ; -2.4 ; 1 & ln(x) ; 1 ; 5 | x/2-1+0.69314718 | -2.4 5 -6 2.6
# 3.1.3
Se consideran las curvas $y=x^2$ e $y=a$ donde $a$ es un número real comprendido entre 0 y 1 ($0<a<1$). Ambas curvas se cortan en un punto $(x_0,y_0)$ con abscisa positiva. Hallar $a$ sabiendo que el área encerrada entre ambas curvas desde $x=0$ hasta $x=x_0$ es igual a la encerrada entre ellas desde $x=x_0$ hasta $x=1$.
~ Dos áreas iguales | areas definida
> Si las dos áreas son iguales, con signo se anulan: la integral de $a-x^2$ de 0 a 1 tiene que ser 0.
- Se cortan en $x_0=\sqrt a$. Antes, la recta va por encima; después, la parábola.
- $\int_0^{\sqrt a}(a-x^2)\,dx=\int_{\sqrt a}^1(x^2-a)\,dx$ equivale a $\int_0^1(a-x^2)\,dx=0$.
- $a-\frac13=0$.
= $a=\frac13$
! Calcular las dos áreas con el mismo orden de resta: una sale negativa.
%f 0 | 1/3 | x^2 | -.3 1.3 -.25 1.5
# 1.1.3
Para una matriz cuadrada, se define su traza como la suma de los elementos de la diagonal principal. En lo que sigue, $A$ y $B$ son matrices cuadradas $2\times2$.
a) (0,5 puntos) Comprobar que se verifica: $\text{Traza}(A+B)=\text{Traza}(A)+\text{Traza}(B)$
b) (1 punto) Comprobar que $\text{Traza}(A*B)=\text{Traza}(B*A)$
c) (1 punto) Utilizando los resultados anteriores, demostrar que es imposible tener $AB-BA=I$, donde $I$ denota la matriz identidad.
d) (0,5 puntos) Encontrar dos matrices $A$ y $B$ para las que: $\text{Traza}(AB)\neq\text{Traza}(A)*\text{Traza}(B)$
~ La suma de la diagonal | matrices
> En c) no hay que resolver nada: si $AB-BA=I$, las dos matrices tendrían la misma traza, y no la tienen.
## a)
- $A=\M{a b;c d}$ y $B=\M{e f;g h}$. La diagonal de $A+B$ es $a+e$ y $d+h$.
= $(a+e)+(d+h)=(a+d)+(e+h)$
## b)
- Diagonal de $AB$: $ae+bg$ y $cf+dh$. Diagonal de $BA$: $ea+fc$ y $gb+hd$.
= Las dos suman $ae+bg+cf+dh$.
## c)
- $\text{Traza}(AB-BA)=\text{Traza}(AB)-\text{Traza}(BA)=0$, y $\text{Traza}(I)=2$.
= Como $0\neq2$, no puede ser $AB-BA=I$.
## d)
- $A=B=I$: $\text{Traza}(I*I)=2$ y $\text{Traza}(I)*\text{Traza}(I)=4$.
= Por ejemplo, $A=B=\M{1 0;0 1}$.
! Demostrar a) y b) con un ejemplo de números: eso solo vale para d).
# 2.1.4
Resolver la siguiente ecuación vectorial:
$$\vec x\wedge(2,1,-1)=(1,3,5)$$
sabiendo que $|\vec x|=\sqrt6$, donde $\wedge$ significa «producto vectorial».
~ Buscar un vector por su producto | productos vectores
> El producto vectorial solo da dos ecuaciones distintas: la que falta es el módulo.
- $\vec x=(x,y,z)$: $-y-z=1$, $x+2z=3$, $x-2y=5$. De la primera y la tercera, $z=-1-y$ y $x=5+2y$; la segunda se cumple sola.
- Módulo: $(5+2y)^2+y^2+(1+y)^2=6$, $3y^2+11y+10=0$: $y=-2$ o $y=-\frac53$.
= $\vec x=(1,-2,1)$ o $\vec x=\left(\frac53,-\frac53,\frac23\right)$
! Quedarse con una sola solución.
# 2.1.5
a) Determinar el centro y el radio de la esfera:
$$x^2+y^2+z^2-2x+4y+8z-4=0$$
b) Determinar el centro y el radio de la circunferencia intersección de la esfera del apartado anterior con el plano $z=0$.
~ Completar cuadrados | distancias
> El centro de la circunferencia es la proyección del centro de la esfera sobre el plano.
## a)
- $(x-1)^2+(y+2)^2+(z+4)^2=4+1+4+16=25$.
= Centro $(1,-2,-4)$ y radio 5
## b)
- Con $z=0$: $(x-1)^2+(y+2)^2=25-16=9$.
= Centro $(1,-2,0)$ y radio 3
! Restar la distancia al plano del radio, $5-4$: se restan los cuadrados.
# 3.1.4
Sea $f(x)=ax^3+bx^2+cx+d$ un polinomio que cumple $f(1)=0$, $f'(0)=2$, y tiene dos extremos relativos para $x=1$ y $x=2$.
a) (2 puntos) Determinar $a$, $b$, $c$ y $d$.
b) (1 punto) ¿Son máximos o mínimos los extremos relativos?
~ Cuatro condiciones, cuatro letras | derivadas monotonia
> Que haya extremos en 1 y en 2 quiere decir que $f'(1)=0$ y $f'(2)=0$.
## a)
- $f'(x)=3ax^2+2bx+c$: $c=2$, $3a+2b+2=0$ y $12a+4b+2=0$. Salen $a=\frac13$ y $b=-\frac32$.
- $f(1)=\frac13-\frac32+2+d=0$.
= $a=\frac13$, $b=-\frac32$, $c=2$, $d=-\frac56$
## b)
- $f''(x)=2x-3$: $f''(1)=-1$ y $f''(2)=1$.
= Máximo relativo en $x=1$ y mínimo relativo en $x=2$.
! Escribir $f(2)=0$: en 2 se anula la derivada, no la función.
%f 1 | x^3/3-3*x^2/2+2*x-5/6 | | -.4 3.4 -1.6 1.6
# 1.1.4
Se considera el sistema de ecuaciones
$$\begin{cases}ax+y+z=(a-1)(a+2)\\x+ay+z=(a-1)^2(a+2)\\x+y+az=(a-1)^3(a+2)\end{cases}$$
a) (1 punto) Comprobar que es compatible para todo valor de $a$.
b) (1 punto) Describir en términos geométricos el conjunto de soluciones para $a=1$ y para $a=-2$.
c) (1 punto) Resolverlo para $a=-2$.
~ Siempre hay solución | discusion sistemas posiciones
> En los dos valores problemáticos, los términos independientes son todos 0.
## a)
- $|A|=(a-1)^2(a+2)$: si $a\neq1$ y $a\neq-2$, hay una sola solución.
- Si $a=1$ o $a=-2$, el sistema es homogéneo y tiene, al menos, la solución nula.
= Es compatible para cualquier $a$.
## b)
- $a=1$: las tres ecuaciones son $x+y+z=0$. $a=-2$: tres planos distintos que pasan por el origen, con rango 2.
= Para $a=1$, un plano que pasa por el origen. Para $a=-2$, una recta que pasa por el origen.
## c)
- $-2x+y+z=0$ y $x-2y+z=0$. Restando: $-3x+3y=0$, $x=y$, y entonces $z=x$.
= $x=y=z=\mu$
! Desarrollar los productos de la derecha: factorizados se ve dónde valen 0.
# 2.1.6
Sean los puntos $P(8,13,8)$ y $Q(-4,-11,-8)$. Se considera el plano $\pi$, perpendicular al segmento $PQ$ por su punto medio.
a) (1 punto) Obtener la ecuación del plano $\pi$.
b) (1 punto) Calcular la proyección ortogonal del punto $O(0,0,0)$ sobre $\pi$.
c) (1 punto) Hallar el volumen del tetraedro determinado por los puntos en los que el plano $\pi$ corta a los ejes coordenados y en el origen de coordenadas.
~ El plano mediador | planos proyecciones areas-volumenes
> $\overrightarrow{PQ}$ es la normal del plano: se simplifica para trabajar con $(3,6,4)$.
## a)
- Punto medio $M(2,1,0)$. $\overrightarrow{PQ}=(-12,-24,-16)$, proporcional a $(3,6,4)$: $3x+6y+4z=6+6$.
= $3x+6y+4z=12$
## b)
- Recta $(3t,6t,4t)$ en el plano: $61t=12$.
= $\left(\frac{36}{61},\frac{72}{61},\frac{48}{61}\right)$
## c)
- Cortes: $(4,0,0)$, $(0,2,0)$ y $(0,0,3)$. $\frac{4*2*3}6$.
= 4 u³
! Hacer pasar el plano por $P$ en lugar de por el punto medio.
# 3.1.5
Sean las funciones:
$$f(x)=x^2\quad\text{y}\quad g(x)=x^3$$
Determinar el área encerrada por las gráficas de ambas funciones y la recta $x=2$.
~ Las curvas se cruzan en 1 | areas
> Entre 0 y 1 el cuadrado va por encima; entre 1 y 2, el cubo. Son dos trozos.
- $x^2=x^3$ en $x=0$ y $x=1$.
- $\int_0^1(x^2-x^3)\,dx=\frac13-\frac14=\frac1{12}$. $\int_1^2(x^3-x^2)\,dx=\frac{15}4-\frac73=\frac{17}{12}$.
= $\frac1{12}+\frac{17}{12}=\frac32$ u²
! Integrar de 0 a 2 de una vez: el primer trozo se restaría.
%f 0 | x^2 | x^3 | -.4 2.3 -1 9
%area 0 0 1 1/12
%area 0 1 2 -17/12
# 3.1.6
a) (1 punto) Si es posible, dibujar de forma clara la gráfica de una función continua en el intervalo $[0,4]$ que tenga al menos un máximo relativo en el punto $(2,3)$ y un mínimo relativo en el punto $(3,4)$.
b) (1 punto) Si la función fuera polinómica, ¿cuál ha de ser como mínimo su grado?
~ Un mínimo más alto que un máximo | representacion teoremas derivadas
> «Relativo» es solo en los alrededores: un mínimo relativo puede estar por encima de un máximo relativo.
## a)
- Después de $(2,3)$ la función baja, y a $(3,4)$ llega bajando desde más arriba. Entre 2 y 3 tiene que bajar, subir por encima de 4 y volver a bajar.
= Sí es posible: entre los dos puntos hay, al menos, otro mínimo y otro máximo.
## b)
- Hay al menos cuatro extremos, y en cada uno se anula la derivada: $f'$ tiene cuatro raíces y grado 4 como poco.
= Grado 5
! Contestar que no es posible porque el máximo tiene que ser mayor que el mínimo.
%f 0 | 3-(x-2)^2/2 ; 0 ; 2 & 2.75+.25*cos(pi*(x-2)/.3) ; 2 ; 2.3 & 3.55-1.05*cos(pi*(x-2.3)/.4) ; 2.3 ; 2.7 & 4.3+.3*cos(pi*(x-2.7)/.3) ; 2.7 ; 3 & 4+(x-3)^2/2 ; 3 ; 4 | | -.4 4.4 -.5 5.4
`);
