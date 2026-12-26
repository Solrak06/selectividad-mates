PAU('mat', String.raw`
# 1.10.7
Dada la matriz:
$$M=\M{m 1 2m;m 1 2;0 1 1};$$
a) (1,25 puntos) Determinar los valores del parámetro $m$ para los cuales la matriz $M$ es invertible.
b) (0,5 puntos) Determinar los valores del parámetro $m$ para los cuales la matriz $M^{25}$ es invertible.
c) (1,25 puntos) Para $m=-1$ calcular, si es posible, la matriz inversa $M^{-1}$ de $M$.
~ Cuándo hay inversa | inversa determinantes potencias
> $|M^{25}|=|M|^{25}$: es 0 justo cuando lo es $|M|$, así que b) se contesta con a).
## a)
- Restando la segunda fila a la primera queda $(0,0,2m-2)$: $|M|=(2m-2)*m=2m(m-1)$.
= Todos menos $m=0$ y $m=1$.
## b)
- $|M^{25}|=\left(2m(m-1)\right)^{25}$.
= Los mismos: $m\neq0$ y $m\neq1$.
## c)
- $|M|=4$. La traspuesta de los adjuntos, entre 4.
= $M^{-1}=\frac14\M{-1 -3 4;1 -1 4;-1 1 0}$
! Intentar calcular $M^{25}$ en b).
# 2.10.5
Dadas las rectas:
$$r:\frac x1=\frac y2=\frac za,\quad s:\frac{x-3}b=\frac y1=\frac{z-3}{-1},$$
determinar los valores de los parámetros $a$, $b$ para los cuales las rectas $r$, $s$ se cortan perpendicularmente.
~ Cortarse y ser perpendiculares | posiciones productos rectas
> Son dos condiciones: producto escalar 0 y determinante 0. Dos ecuaciones para dos letras.
- Perpendiculares: $(1,2,a)*(b,1,-1)=b+2-a=0$.
- Se cortan: $\D{3 0 3;1 2 a;b 1 -1}=-3a-6b-3=0$, es decir, $a+2b=-1$.
- Con $a=b+2$: $3b=-3$.
= $a=1$, $b=-1$
! Pedir solo que sean perpendiculares: podrían cruzarse.
# 2.10.6
Dado el plano $\pi:2x-y+2z+1=0$ hallar las ecuaciones de los planos paralelos a $\pi$ que se encuentran a 3 unidades de $\pi$.
~ Dos planos paralelos | distancias planos
> Un plano paralelo solo cambia en el término independiente, y hay uno a cada lado.
- $2x-y+2z+D=0$. Distancia: $\frac{|D-1|}{\sqrt{4+1+4}}=3$, así que $|D-1|=9$.
= $2x-y+2z+10=0$ y $2x-y+2z-8=0$
! Dar solo un plano.
# 3.10.7
Dada la función:
$$f(x)=\begin{cases}\dfrac{\ln(1+ax)-bx}{x^2}&\text{si }1+ax>0\text{ y }x\neq0\\-\dfrac12&\text{si }x=0\end{cases}$$
Se pide:
a) (1,5 puntos) Hallar los valores de los parámetros $a$, $b$ para los cuales la función $f$ es continua en $x=0$.
b) (1,5 puntos) Para $a=b=1$, estudiar si la función $f$ es derivable en $x=0$ aplicando la definición de derivada.
~ L'Hôpital con parámetros | continuidad derivabilidad limites
> En la primera vuelta de L'Hôpital el numerador tiene que valer 0, o el límite sería infinito: eso obliga a que $a=b$.
## a)
- L'Hôpital: $\frac{\frac a{1+ax}-b}{2x}$. El numerador tiende a $a-b$: tiene que ser 0.
- Con $b=a$, otra vez: $\frac{-a^2/(1+ax)^2}2->-\frac{a^2}2=-\frac12$.
= $a=b=1$ o $a=b=-1$
## b)
- $\frac{f(h)-f(0)}h=\frac{\ln(1+h)-h+\frac{h^2}2}{h^3}$.
- L'Hôpital: $\frac{\frac1{1+h}-1+h}{3h^2}=\frac{h^2}{3h^2(1+h)}->\frac13$.
= Es derivable, con $f'(0)=\frac13$.
! Quedarse solo con $a=1$: $a^2=1$ tiene dos soluciones.
# 1.10.8
Dado el sistema:
$$\begin{cases}\lambda x+2y+z=0\\\lambda x-y+2z=0\\x-\lambda y+2z=0\end{cases}$$
se pide:
a) (1 punto) Obtener los valores del parámetro $\lambda$ para los cuales el sistema tiene soluciones distintas de: $x=y=z=0$
b) (1 punto) Resolver el sistema para $\lambda=5$.
~ Cuándo hay algo más que el cero | discusion sistemas
> En un sistema homogéneo, «soluciones distintas de 0» quiere decir determinante 0.
## a)
- $|A|=\D{\lambda 2 1;\lambda -1 2;1 -\lambda 2}=\lambda^2-6\lambda+5$.
= $\lambda=1$ y $\lambda=5$
## b)
- Primera menos segunda: $3y-z=0$, $z=3y$. En la primera, $5x+5y=0$.
= $x=-\mu$, $y=\mu$, $z=3\mu$
! Dar como solución única $x=y=z=0$.
# 1.10.9
Dadas las matrices:
$$A=\M{4 -2;1 1},\quad B=\M{4 -2;-3 1},$$
obtener una matriz cuadrada $X$ de orden 2 que verifique la ecuación matricial $AXB=A+B$
~ Una ecuación que se simplifica | ecmatriciales inversa
> $X=A^{-1}(A+B)B^{-1}=B^{-1}+A^{-1}$: basta con sumar las dos inversas.
- $|A|=6$ y $A^{-1}=\frac16\M{1 2;-1 4}$. $|B|=-2$ y $B^{-1}=-\frac12\M{1 2;3 4}$.
- Se suman: por ejemplo, el primer elemento es $\frac16-\frac12=-\frac13$.
= $X=\M{-1/3 -2/3;-5/3 -4/3}$
! Poner las dos inversas al mismo lado.
# 2.10.7
Dada la recta:
$$r:\frac{x-1}1=\frac y{-1}=\frac z1$$
y el plano $\pi:x+y-2z+1=0$, hallar la ecuación de la recta $s$ simétrica de la recta $r$ respecto del plano $\pi$.
~ La recta reflejada | proyecciones rectas planos
> El punto donde $r$ corta al plano no se mueve: solo hay que reflejar otro punto.
- $r\cap\pi$: $(1+t,-t,t)$ da $2-2t=0$, $t=1$: $(2,-1,1)$.
- Simétrico de $(1,0,0)$: $(1+u,\,u,\,-2u)$ corta a $\pi$ en $u=-\frac13$; con el doble, $\left(\frac13,-\frac23,\frac43\right)$.
- Dirección: $\left(\frac53,-\frac13,-\frac13\right)$, o $(5,-1,-1)$.
= $s:\frac{x-2}5=\frac{y+1}{-1}=\frac{z-1}{-1}$
! Usar la proyección del punto, con $u=-\frac13$, en vez de su simétrico.
# 1.10.1
Dado el sistema de ecuaciones:
$$\begin{cases}x-y=3\\2x-3y=2k\\3x-5y=k\end{cases}$$
a) (1 punto) Discutirlo según los distintos valores del parámetro $k$.
b) (1 punto) Resolverlo en los casos en que sea posible.
~ Tres ecuaciones y dos incógnitas | discusion sistemas
> Con más ecuaciones que incógnitas, se mira el determinante de la ampliada: solo hay solución si vale 0.
## a)
- $\D{1 -1;2 -3}=-1\neq0$: rango de $A$, 2. $|A^*|=\D{1 -1 3;2 -3 2k;3 -5 k}=3k-3$.
= Compatible determinado si $k=1$; incompatible si $k\neq1$.
## b)
- $k=1$: $x-y=3$ y $2x-3y=2$. El doble de la primera menos la segunda: $y=4$.
= Si $k=1$: $x=7$, $y=4$
! Escribir la solución en función de $k$ con las dos primeras ecuaciones y olvidar la tercera.
# 3.10.8
a) (1 punto) Dada la función: $f(x)=\dfrac x{1-x^2}$, hallar el punto o los puntos de la gráfica de $f(x)$ en los que la pendiente de la recta tangente sea 1.
b) (0,5 puntos) Hallar la ecuación de la recta tangente a la gráfica de $f(x)$ en el punto $x=0$.
c) (1,5 puntos) Sea $g$ una función derivable con derivada continua en toda la recta real, y tal que $g(0)=0$, $g(2)=2$. Demostrar que existe al menos un punto $c$ en el intervalo $(0,2)$ tal que $g'(c)=1$.
~ Pendiente 1 | derivadas teoremas
> El teorema del valor medio dice que en algún punto la pendiente es la de la cuerda, y aquí la cuerda sube 2 en 2.
## a)
- $f'(x)=\frac{1+x^2}{(1-x^2)^2}=1$: $1+x^2=1-2x^2+x^4$, es decir, $x^2(x^2-3)=0$.
= $(0,0)$, $\left(\sqrt3,-\frac{\sqrt3}2\right)$ y $\left(-\sqrt3,\frac{\sqrt3}2\right)$
## b)
- $f(0)=0$ y $f'(0)=1$.
= $y=x$
## c)
- $g$ es continua en $[0,2]$ y derivable en $(0,2)$. Por el teorema del valor medio existe $c$ en $(0,2)$ con $g'(c)=\frac{g(2)-g(0)}{2-0}=\frac22$.
= Existe $c$ en $(0,2)$ con $g'(c)=1$.
! Suponer que $g(x)=x$: la demostración tiene que valer para cualquier $g$.
%f 1 | x/(1-x^2) | x | -4 4 -5 5
# 1.10.2
Resolver la ecuación:
$$\D{2(x^2-1) x+1 (x+1)^2;x-1 x+1 x+1;(x-1)^2 x-1 x^2-1}=0$$
~ Sacar factores antes de desarrollar | determinantes
> En cada fila y cada columna hay factores $x-1$ o $x+1$ repetidos: fuera, el determinante queda pequeño.
- De la primera columna sale $x-1$ y de la tercera, $x+1$. Después, de la primera fila sale $x+1$ y de la tercera, $x-1$.
- Queda $(x-1)^2(x+1)^2\D{2 1 1;1 x+1 1;1 1 1}=(x-1)^2(x+1)^2*x$.
= $x=0$, $x=1$ y $x=-1$
! Dividir entre $x-1$ y $x+1$ y perder esas dos soluciones.
# 2.10.1
Dados el plano $\pi:x+2y-z=2$, la recta:
$$r:\frac{x-3}2=\frac{y-2}1=\frac{z-5}4$$
y el punto $P(-2,3,2)$, perteneciente al plano $\pi$, se pide:
a) (0,5 puntos) Determinar la posición relativa de $\pi$ y $r$.
b) (1 punto) Calcular la ecuación de la recta $t$ contenida en $\pi$, que pasa por el punto $P$ y que corta perpendicularmente a $r$.
c) (1,5 puntos) Sea $Q$ el punto intersección de $r$ y $t$. Si $s$ es la recta perpendicular al plano $\pi$ y que contiene a $P$, y $R$ es un punto cualquiera de $s$, probar que la recta determinada por $R$ y $Q$ es perpendicular a $r$.
~ El teorema de las tres perpendiculares | posiciones rectas productos
> Como $r$ está en el plano, cualquier vector normal al plano es perpendicular a $r$: es lo que hace falta en c).
## a)
- $(2,1,4)*(1,2,-1)=0$, y el punto $(3,2,5)$ cumple $3+4-5=2$.
= $r$ está contenida en $\pi$.
## b)
- $Q(3+2k,\,2+k,\,5+4k)$. $\overrightarrow{PQ}*(2,1,4)=21+21k=0$: $k=-1$, $Q(1,1,1)$ y $\overrightarrow{PQ}=(3,-2,-1)$.
= $t$: $(x,y,z)=(-2+3\lambda,\,3-2\lambda,\,2-\lambda)$
## c)
- $R=P+\mu(1,2,-1)$, así que $\overrightarrow{RQ}=\overrightarrow{PQ}-\mu(1,2,-1)$.
- Por $(2,1,4)$: $\overrightarrow{PQ}*(2,1,4)=0$ por b) y $(1,2,-1)*(2,1,4)=0$ por a).
= $\overrightarrow{RQ}*(2,1,4)=0$ para cualquier $R$: son perpendiculares.
! Comprobarlo solo con un punto $R$ concreto.
# 3.10.1
Sea:
$$f(x)=\begin{cases}1-\dfrac{x^2}4&\text{si }x<\frac32\\\dfrac7{12}\left(1-(x-2)^2\right)&\text{si }x>=\frac32\end{cases}$$
a) (1 punto) Estudiar la continuidad y la derivabilidad de $f(x)$.
b) (1 punto) Hallar los máximos y mínimos locales de $f(x)$
c) (1 punto) Dibujar la gráfica de $f(x)$.
~ Un mínimo donde no hay derivada | continuidad derivabilidad monotonia representacion
> En el punto de unión la función deja de bajar y empieza a subir: es un mínimo aunque no exista la derivada.
## a)
- En $\frac32$: $1-\frac9{16}=\frac7{16}$ y $\frac7{12}*\frac34=\frac7{16}$. Derivadas laterales: $-\frac34$ y $\frac7{12}$.
= Continua en $\mathbb{R}$; derivable en todos los puntos menos en $x=\frac32$.
## b)
- $-\frac x2=0$ en $x=0$. $-\frac76(x-2)=0$ en $x=2$. En $\frac32$ pasa de decrecer a crecer.
= Máximos en $(0,1)$ y $\left(2,\frac7{12}\right)$; mínimo en $\left(\frac32,\frac7{16}\right)$.
## c)
- Cortes con el eje $X$: $-2$ en el primer trozo y 3 en el segundo.
= Dos arcos de parábola hacia abajo que se unen en $\left(\frac32,\frac7{16}\right)$ con un pico hacia abajo.
! Buscar extremos solo donde la derivada es 0.
%f 2 | 1-x^2/4 ; -9 ; 1.5 & 7/12*(1-(x-2)^2) ; 1.5 ; 9 | | -3 4 -1.5 1.6
# 1.10.3
Si $A=(C_1,C_2,C_3)$ es una matriz cuadrada de orden 3 con columnas $C_1$, $C_2$, $C_3$, y se sabe que $\det(A)=4$, se pide:
a) (1 punto) Calcular $\det(A^3)$ y $\det(3A)$.
b) (2 puntos) Calcular $\det(B)$ y $\det(B^{-1})$, siendo $B=(2C_3,\,C_1-C_2,\,5C_1)$ la matriz cuyas columnas son: $2C_3$, $C_1-C_2$, $5C_1$
~ Propiedades de los determinantes | determinantes
> Al multiplicar una matriz de orden 3 por un número, ese número sale tres veces.
## a)
- $\det(A^3)=4^3$ y $\det(3A)=3^3*4$.
= $64$ y $108$
## b)
- Salen el 2 y el 5: $10\det(C_3,C_1-C_2,C_1)$. El $C_1$ del medio se puede quitar: $-10\det(C_3,C_2,C_1)$.
- Cambiar la primera y la tercera cambia el signo: $10\det(C_1,C_2,C_3)=10*4$.
= $\det(B)=40$ y $\det(B^{-1})=\frac1{40}$
! Escribir $\det(3A)=3\det(A)$.
# 2.10.2
Dados el punto $P(1,-1,2)$ y el plano $\pi:2x-y+z=11$, se pide:
a) (1,5 puntos) Determinar el punto $Q$ de intersección del plano $\pi$ con la recta perpendicular a $\pi$ que pasa por $P$. Hallar el punto simétrico del punto $P$ respecto del plano $\pi$.
b) (1,5 puntos) Obtener la ecuación del plano paralelo al plano $\pi$ que contiene al punto $H$ que se encuentra a $5\sqrt6$ unidades del punto $P$ en el sentido del vector $\overrightarrow{PQ}$.
~ Avanzar por la perpendicular | proyecciones planos distancias
> $\overrightarrow{PQ}$ mide $\sqrt6$: ir a $5\sqrt6$ unidades es dar cinco pasos iguales a ese vector.
## a)
- $(1+2t,\,-1-t,\,2+t)$ en $\pi$: $5+6t=11$, $t=1$. El simétrico está en $t=2$.
= $Q(3,-2,3)$ y $P'(5,-3,4)$
## b)
- $\overrightarrow{PQ}=(2,-1,1)$. $H=P+5\overrightarrow{PQ}=(11,-6,7)$. $2*11+6+7=35$.
= $2x-y+z=35$
! Contar los cinco pasos desde $Q$ en vez de desde $P$.
# 3.10.2
Sea:
$$f(x)=\frac{|x|}{x^2+1}$$
a) (1 punto) Estudiar la continuidad y la derivabilidad de $f$ en $x=0$.
b) (1 punto) Estudiar cuándo se verifica que $f'(x)=0$. Puesto que $f(1)=f(-1)$, ¿existe contradicción con el teorema de Rolle en el intervalo $[-1,1]$?
~ Cuando falla una hipótesis de Rolle | continuidad derivabilidad teoremas
> El teorema de Rolle pide que la función sea derivable en todo el intervalo abierto: con un pico, no promete nada.
## a)
- $\lim_{x->0}f(x)=0=f(0)$. Derivadas laterales: $\frac{f(h)}h=\frac{|h|}{h(h^2+1)}$ tiende a $-1$ por la izquierda y a 1 por la derecha.
= Continua en $x=0$, pero no derivable.
## b)
- Si $x>0$, $f'(x)=\frac{1-x^2}{(x^2+1)^2}$; si $x<0$, la misma con signo contrario. Se anulan en 1 y $-1$, que no están dentro de $(-1,1)$.
= $f'(x)=0$ solo en $x=1$ y $x=-1$. No hay contradicción: $f$ no es derivable en 0, y el teorema no se puede aplicar.
! Decir que el teorema de Rolle es falso en este caso.
%f 1 | abs(x)/(x^2+1) | | -5 5 -.4 .9
# 3.10.3
Sea
$$f(x)=\begin{cases}(x-1)^2&\text{si }x<=1\\\ln x&\text{si }x>1\end{cases}$$
donde $\ln x$ significa logaritmo neperiano de $x$. Hallar el área de la región acotada limitada por la gráfica de $f(x)$, y por la recta $y=1$.
~ Bajo una recta y sobre dos curvas | areas tecnicas-integracion
> La recta es el techo; el suelo cambia de curva en $x=1$.
- Cortes con $y=1$: $(x-1)^2=1$ da $x=0$ (2 no vale) y $\ln x=1$ da $x=e$.
- $\int_0^1\left(1-(x-1)^2\right)dx=1-\frac13=\frac23$.
- $\int_1^e(1-\ln x)\,dx=\left[2x-x\ln x\right]_1^e=e-2$.
= $e-\frac43\approx1.3849$ u²
! Tomar $x=2$ como corte del primer trozo.
%f 0 | (x-1)^2 ; -9 ; 1 & ln(x) ; 1 ; 60 | 1 | -.8 4 -.5 2.2
# 1.10.4
Dado el sistema:
$$\begin{cases}4x+4\lambda y+2z=2\lambda\\\lambda x+y-\lambda z=\lambda\\4\lambda x+4\lambda y+\lambda z=9\end{cases}$$
Se pide:
a) (2 puntos) Discutir el sistema según los valores del parámetro $\lambda$.
b) (1 punto) Resolver el sistema para $\lambda=-1$.
~ Tres valores y ninguno con solución | discusion sistemas
> El 9 de la tercera ecuación no depende de $\lambda$: por eso ninguno de los casos especiales encaja.
## a)
- $|A|=-20\lambda^3+24\lambda^2-4\lambda=-4\lambda(\lambda-1)(5\lambda-1)$.
- Si $\lambda=0$: la tercera es $0=9$.
- Si $\lambda=1$: la primera y la segunda dan $z=-\frac13$; la segunda y la tercera, $z=1$.
- Si $\lambda=\frac15$: la primera, por 5, menos $30$ veces la tercera más $20$ veces la segunda da $0=-264$.
= Determinado si $\lambda$ no es 0, 1 ni $\frac15$; incompatible en esos tres valores.
## b)
- Primera más cuatro veces la segunda: $6z=-6$. De la segunda, $y=x$, y de la tercera, $-8x=8$.
= $x=-1$, $y=-1$, $z=-1$
! Olvidar $\lambda=0$ al resolver $|A|=0$.
# 2.10.3
Dado el plano $\pi:x+3y+z=4$, se pide:
a) (1 punto) Calcular el punto simétrico $P$ del punto $O(0,0,0)$ respecto del plano $\pi$.
b) (1 punto) Calcular el coseno del ángulo $\alpha$ que forman el plano $\pi$ y el plano $z=0$.
c) (1 punto) Calcular el volumen del tetraedro $T$ determinado por el plano $\pi$, y los planos $x=0$, $y=0$, $z=0$.
~ Simétrico, ángulo y volumen | proyecciones angulos areas-volumenes
> El ángulo entre dos planos es el de sus normales.
## a)
- $(t,3t,t)$ en $\pi$: $11t=4$. El simétrico, en $t=\frac8{11}$.
= $P\left(\frac8{11},\frac{24}{11},\frac8{11}\right)$
## b)
- $\frac{|(1,3,1)*(0,0,1)|}{\sqrt{11}*1}$.
= $\frac1{\sqrt{11}}\approx0.3015$
## c)
- Cortes con los ejes: 4, $\frac43$ y 4. $\frac16*4*\frac43*4$.
= $\frac{32}9\approx3.56$ u³
! Dar en a) el pie de la perpendicular, con $t=\frac4{11}$.
# 3.10.4
Calcular el siguiente límite:
$$\lim_{x->+\infty}\left(1+\frac1{\alpha x^2+4x+8}\right)^{x+1}$$
según los valores del parámetro $\alpha$
~ Un límite con dos respuestas | limites
> Todo depende del grado del denominador: 2 si $\alpha\neq0$, 1 si $\alpha=0$.
- Es del tipo $1^\infty$: vale $e^L$, con $L=\lim\frac{x+1}{\alpha x^2+4x+8}$.
- Si $\alpha\neq0$, $L=0$. Si $\alpha=0$, $L=\frac14$.
= $1$ si $\alpha\neq0$; $e^{1/4}$ si $\alpha=0$
! Contestar solo el caso general.
# 3.10.5
Calcular la integral:
$$F(x)=\int_0^xt^2e^{-t}\,dt$$
~ Por partes, dos veces | tecnicas-integracion definida
> Cada vuelta por partes baja un grado a $t^2$: hacen falta dos.
- $\int t^2e^{-t}dt=-t^2e^{-t}+2\int te^{-t}dt=-e^{-t}(t^2+2t+2)$.
- Se evalúa entre 0 y $x$: en 0 vale $-2$.
= $F(x)=2-e^{-x}(x^2+2x+2)$
! Olvidar el valor en 0, que no es nulo.
# 1.10.5
Dado el sistema:
$$\begin{cases}2x-y=\lambda\\\lambda x-2y=4\\3x-y=2\end{cases}$$
a) (1,5 puntos) Discutir el sistema según los valores del parámetro $\lambda$
b) (0,5 punto) Resolver el sistema cuando sea posible
~ Dos valores con solución | discusion sistemas
> La primera y la tercera ecuación dan siempre $x$ e $y$; la segunda decide si valen.
## a)
- $\D{2 -1;3 -1}=1\neq0$: rango de $A$, 2. $|A^*|=\D{2 -1 \lambda;\lambda -2 4;3 -1 2}=-(\lambda-2)(\lambda-6)$.
= Compatible determinado si $\lambda=2$ o $\lambda=6$; incompatible en los demás casos.
## b)
- Tercera menos primera: $x=2-\lambda$ e $y=2x-\lambda=4-3\lambda$.
= Si $\lambda=2$: $x=0$, $y=-2$. Si $\lambda=6$: $x=-4$, $y=-14$
! Dar $x=2-\lambda$, $y=4-3\lambda$ como solución para cualquier $\lambda$.
# 1.10.6
Dada la matriz:
$$A=\M{a 1 1;1 a 1;1 1 a}$$
se pide:
a) (1 punto) Estudiar el rango de $A$ según los distintos valores del parámetro $a$.
b) (1 punto) Obtener la matriz inversa de $A$ para $a=-1$
~ La matriz más simétrica | rango inversa
> Con $a=1$ las tres filas son iguales: el rango baja hasta 1, no hasta 2.
## a)
- $|A|=a^3-3a+2=(a-1)^2(a+2)$. En $a=-2$, $\D{-2 1;1 -2}=3\neq0$.
= Rango 3 si $a\neq1$ y $a\neq-2$; rango 2 si $a=-2$; rango 1 si $a=1$.
## b)
- $|A|=4$. Los adjuntos valen 0 en la diagonal y 2 fuera.
= $A^{-1}=\frac12\M{0 1 1;1 0 1;1 1 0}$
! Decir que el rango es 2 en los dos casos.
# 2.10.4
Dadas las rectas:
$$r:\frac{x-1}2=\frac{y-2}3=\frac z1,\quad s:\frac{x+2}2=\frac y1=\frac{z-2}1,$$
se pide:
a) (1 punto) Hallar la ecuación del plano $\pi$ que contiene a $r$ y es paralelo a $s$.
b) (1 punto) Determinar la distancia entre las rectas $r$ y $s$.
c) (1 punto) Estudiar si la recta $t$ paralela a $r$ y que pasa por $O(0,0,0)$ corta a la recta $s$.
~ Un plano que da la distancia | planos distancias posiciones
> La distancia entre dos rectas que se cruzan es la de cualquier punto de $s$ al plano de a).
## a)
- $(2,3,1)\times(2,1,1)=(2,0,-4)$, o $(1,0,-2)$. Pasa por $(1,2,0)$.
= $x-2z-1=0$
## b)
- De $(-2,0,2)$ a $\pi$: $\frac{|-2-4-1|}{\sqrt5}$.
= $\frac{7\sqrt5}5\approx3.13$ u
## c)
- $t$: $(2\lambda,3\lambda,\lambda)$. $s$: $(-2+2\mu,\,\mu,\,2+\mu)$. Las dos primeras coordenadas dan $\lambda=\frac12$, $\mu=\frac32$; la tercera, $\frac12=\frac72$.
= No se cortan.
! Usar la misma letra en las dos rectas de c).
# 3.10.6
Si la derivada de la función $f(x)$ es:
$$f'(x)=(x-1)^3(x-5)$$
Obtener:
a) (1 punto) Los intervalos de crecimiento y decrecimiento de $f$.
b) (1 punto) Los valores de $x$ en los cuales $f$ tiene máximos relativos, mínimos relativos, o puntos de inflexión.
c) (1 punto) La función $f$ sabiendo que $f(0)=0$
~ De la derivada a la función | monotonia curvatura tecnicas-integracion
> $(x-1)^3$ cambia de signo en 1; $(x-1)^2$, no. Esa diferencia decide qué es máximo y qué no es inflexión.
## a)
- $f'$ es positiva antes de 1, negativa entre 1 y 5 y positiva después.
= Crece en $(-\infty,1)$ y $(5,+\infty)$; decrece en $(1,5)$.
## b)
- $f''(x)=3(x-1)^2(x-5)+(x-1)^3=4(x-1)^2(x-4)$: solo cambia de signo en 4.
= Máximo relativo en $x=1$, mínimo relativo en $x=5$ e inflexión en $x=4$.
## c)
- Con $u=x-1$: $\int u^3(u-4)\,du=\frac{u^5}5-u^4+C$. $f(0)=-\frac15-1+C=0$.
= $f(x)=\frac{(x-1)^5}5-(x-1)^4+\frac65$
! Dar $x=1$ como punto de inflexión porque ahí $f''$ vale 0.
%f 2 | (x-1)^5/5-(x-1)^4+6/5 | | -1.4 6.8 -58 24
# 1.10.10
Dado el sistema:
$$\begin{cases}2x-y=\sqrt3\\3x+2z=2\sqrt5\end{cases}$$
se pide:
a) (1 punto) Añadir, de forma razonada, una tercera ecuación para que el sistema resultante sea compatible determinado.
b) (1 punto) Añadir, de forma razonada, una tercera ecuación para que el sistema resultante sea compatible indeterminado.
~ Una ecuación que decide | sistemas discusion
> Para no cambiar las soluciones se añade una combinación de las que ya hay; para fijar una sola, una independiente.
## a)
- Por ejemplo, $x=0$: $\D{2 -1 0;3 0 2;1 0 0}=-2\neq0$, rango 3.
= $x=0$ (la solución es $x=0$, $y=-\sqrt3$, $z=\sqrt5$)
## b)
- La suma de las dos ecuaciones no aporta nada: el rango sigue siendo 2, con tres incógnitas.
= Por ejemplo, $5x-y+2z=\sqrt3+2\sqrt5$
! Sumar en b) solo la parte izquierda: el sistema sería incompatible.
# 1.10.11
Dadas las matrices:
$$A=\M{1 2 -1;1 1 2;1 0 5},\quad B=\M{1 -1 2;0 2 1;1 0 2}$$
Hallar una matriz $X$ que verifique la ecuación matricial $XB=A+B$
~ La inversa va a la derecha | ecmatriciales inversa
> $X=(A+B)B^{-1}=AB^{-1}+I$: se multiplica una vez y se suma 1 en la diagonal.
- $|B|=-1$ y $B^{-1}=\M{-4 -2 5;-1 0 1;2 1 -2}$.
- $AB^{-1}=\M{-8 -3 9;-1 0 2;6 3 -5}$.
= $X=\M{-7 -3 9;-1 1 2;6 3 -4}$
! Multiplicar por $B^{-1}$ a la izquierda.
# 2.10.8
Dadas las rectas:
$$r:\frac{x-1}2=\frac{y+2}3=\frac{z-2}1,\quad s:\frac{x+2}1=\frac{y-1}2=\frac{z-\lambda}2$$
se pide:
a) (1 punto) Determinar para qué valor, o valores, del parámetro $\lambda$ las rectas $r$, $s$ se cortan en un punto.
b) (1 punto) Para $\lambda=23$ calcular las coordenadas del punto $P$ intersección de las rectas $r$, $s$.
c) (1 punto) Para $\lambda=23$ hallar la ecuación general del plano $\pi$ determinado por las rectas $r$ y $s$.
~ Hacer que se corten | posiciones rectas planos
> $\lambda$ solo está en la tercera coordenada: las dos primeras dicen dónde podrían cortarse.
## a)
- $1+2t=-2+u$ y $-2+3t=1+2u$: $t=-9$, $u=-15$. Tercera: $2-9=\lambda-30$.
= $\lambda=23$
## b)
- $t=-9$ en $r$.
= $P(-17,-29,-7)$
## c)
- $(2,3,1)\times(1,2,2)=(4,-3,1)$. Pasa por $(1,-2,2)$: $4+6+2=12$.
= $4x-3y+z-12=0$
! Usar el mismo parámetro en las dos rectas.
# 3.10.9
Calcular las derivadas de las siguientes funciones:
a) (1 punto) $f(x)=(2x)^{3x}$.
b) (1 punto) $g(x)=\cos\dfrac\pi8$.
c) (1 punto) $h(x)=\displaystyle\int_{5\pi}^{6\pi}e^{\cos t}\,dt$.
~ Dos de las tres son números | derivadas
> En $g$ y en $h$ no aparece la $x$: son constantes, por complicadas que parezcan.
## a)
- $\ln f(x)=3x\ln(2x)$. Derivando: $\frac{f'(x)}{f(x)}=3\ln(2x)+3x*\frac1x$.
= $f'(x)=3(2x)^{3x}\left(\ln(2x)+1\right)$
## b)
- $\cos\frac\pi8$ es un número.
= $g'(x)=0$
## c)
- Los dos límites de la integral son números: el resultado también.
= $h'(x)=0$
! Contestar $-\sin\frac\pi8$ en b) o $e^{\cos x}$ en c).
# 1.10.12
Dado el sistema:
$$\begin{cases}(m+1)x+y+z=0\\x+(m+1)y+z=m\\x+y+(m+1)z=m^2\end{cases}$$
se pide:
a) (2 puntos) Discutir el sistema según los valores del parámetro $m$.
b) (1 punto) Resolver el sistema para $m=0$.
~ Sumar las tres | discusion sistemas
> La suma es $(m+3)(x+y+z)=m+m^2$: el caso $m=-3$ se ve sin calcular nada más.
## a)
- $|A|=m^2(m+3)$.
- Si $m=0$: las tres ecuaciones son $x+y+z=0$.
- Si $m=-3$: la suma da $0=6$.
= Determinado si $m\neq0$ y $m\neq-3$; indeterminado si $m=0$; incompatible si $m=-3$.
## b)
- Una sola ecuación y tres incógnitas: dos parámetros.
= $x=-\lambda-\mu$, $y=\lambda$, $z=\mu$
! Poner un solo parámetro en b).
# 2.10.9
Se pide:
a) (1 punto) Demostrar que si tres vectores $\vec v_1$, $\vec v_2$ y $\vec v_3$ son perpendiculares entre sí entonces se verifica que: $|\vec v_1+\vec v_2+\vec v_3|^2=|\vec v_1|^2+|\vec v_2|^2+|\vec v_3|^2$, donde $|\vec w|$ denota módulo del vector $\vec w$
b) (1 punto) Dados los vectores $\vec v_1=(1,1,-1)$, $\vec v_2=(1,0,1)$ hallar un vector $\vec v_3$ tal que: $|\vec v_1+\vec v_2+\vec v_3|^2=|\vec v_1|^2+|\vec v_2|^2+|\vec v_3|^2$.
c) (1 punto) Dado el vector $\vec v=(1,2,3)$, hallar los vectores $\vec v_1$ y $\vec v_2$ que cumplan las tres condiciones siguientes: $\vec v_1$ tiene sus tres coordenadas iguales y no nulas; $\vec v_1$ es perpendicular a $\vec v_2$; $\vec v=\vec v_1+\vec v_2$.
~ Pitágoras en el espacio | vectores productos
> El cuadrado del módulo es el producto escalar del vector por sí mismo.
## a)
- $(\vec v_1+\vec v_2+\vec v_3)*(\vec v_1+\vec v_2+\vec v_3)$ da los tres cuadrados y los dobles productos $2\vec v_i*\vec v_j$, que son 0 por ser perpendiculares.
= Solo quedan $|\vec v_1|^2+|\vec v_2|^2+|\vec v_3|^2$.
## b)
- $\vec v_1*\vec v_2=1+0-1=0$. Basta con un $\vec v_3$ perpendicular a los dos: su producto vectorial.
= $\vec v_3=(1,-2,-1)$, por ejemplo
## c)
- $\vec v_1=(a,a,a)$ y $\vec v_2=(1-a,2-a,3-a)$. $\vec v_1*\vec v_2=a(6-3a)=0$, con $a\neq0$: $a=2$.
= $\vec v_1=(2,2,2)$ y $\vec v_2=(-1,0,1)$
! Demostrar a) con un ejemplo de tres vectores.
# 3.10.10
Sabiendo que el volumen de un cubo de lado $a$ es $V(a)=a^3$ centímetros cúbicos, calcular el valor mínimo de $V(x)+V(y)$ si $x+y=5$.
~ Dos cubos que se reparten una longitud | optimizacion
> Al sumar los dos cubos, los términos en $x^3$ se van: queda una parábola.
- $S(x)=x^3+(5-x)^3=15x^2-75x+125$.
- $S'(x)=30x-75=0$: $x=\frac52$. $S''(x)=30>0$.
= El mínimo es $\frac{125}4=31.25$ cm³, con $x=y=\frac52$ cm.
! Dar el lado y no el valor mínimo, que es lo que se pide.
%f 0 | 15*x^2-75*x+125 ; 0 ; 5 | | -.7 5.8 -15 145
# 3.10.11
Calcular las siguientes integrales:
a) (1 punto) $\displaystyle\int(2x+1)^3\,dx$, $\displaystyle\int x^3e^{x^4}\,dx$
b) (1 punto) $\displaystyle\int2^x\,dx$, $\displaystyle\int\frac{1+x+x^4}{x^3}\,dx$
~ Cuatro inmediatas | tecnicas-integracion
> En todas se busca la derivada de lo de dentro; en la última, basta con repartir el denominador.
## a)
- $\frac12\int2(2x+1)^3dx$ y $\frac14\int4x^3e^{x^4}dx$.
= $\frac{(2x+1)^4}8+C$ y $\frac{e^{x^4}}4+C$
## b)
- La derivada de $2^x$ es $2^x\ln2$. La otra es $\int(x^{-3}+x^{-2}+x)\,dx$.
= $\frac{2^x}{\ln2}+C$ y $-\frac1{2x^2}-\frac1x+\frac{x^2}2+C$
! Tratar $2^x$ como una potencia de $x$.
`);
