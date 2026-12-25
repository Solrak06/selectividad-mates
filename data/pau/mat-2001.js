PAU('mat', String.raw`
# 1.2.7
Sea el siguiente sistema de ecuaciones lineales:
$$\begin{cases}ax+y+4z=1\\-x+ay-2z=1\\y+z=a\end{cases}$$
a) (1 punto) Discutir el sistema según los valores del parámetro $a$.
b) (1 punto) Resolver el sistema para $a=2$.
c) (1 punto) Resolver el sistema para $a=1$.
~ Discutir y resolver dos veces | discusion sistemas
> $a=2$ es un valor normal y $a=1$, uno de los especiales: en b) hay una solución y en c), infinitas.
## a)
- $|A|=a^2+2a-3=(a-1)(a+3)$.
- $a=1$: la primera más la segunda es el doble de la tercera.
- $a=-3$: la primera menos el triple de la segunda da $y+z=-\frac15$, y la tercera, $y+z=-3$.
= Determinado si $a\neq1$ y $a\neq-3$; indeterminado si $a=1$; incompatible si $a=-3$.
## b)
- Primera más el doble de la segunda: $5y=3$. Entonces $z=2-y$ y $x=2y-2z-1$.
= $x=-\frac{13}5$, $y=\frac35$, $z=\frac75$
## c)
- $y=1-z$ y, de la segunda, $x=y-2z-1$.
= $x=-3\lambda$, $y=1-\lambda$, $z=\lambda$
! Olvidar que $a$ también es el término independiente de la tercera.
# 2.2.6
Determinar la ecuación cartesiana de los puntos del lugar geométrico de los puntos del plano tales que la suma de los cuadrados de sus distancias a los puntos $(0,0)$ y $(1,1)$ es igual a 9. Si se trata de una curva cerrada, calcular el área que encierra.
~ Una suma de cuadrados que da un círculo | distancias
> Con las distancias al cuadrado no hay raíces: queda una ecuación de segundo grado con $x^2$ e $y^2$ iguales.
- $x^2+y^2+(x-1)^2+(y-1)^2=9$: $x^2+y^2-x-y=\frac72$.
- Completando cuadrados: $\left(x-\frac12\right)^2+\left(y-\frac12\right)^2=4$.
= Circunferencia de centro $\left(\frac12,\frac12\right)$ y radio 2; encierra un área de $4\pi\approx12.57$ u²
! Tomar 4 como radio.
# 2.2.7
Sean $A$, $B$ y $C$ tres puntos del espacio tridimensional que verifican la relación
$$\overrightarrow{CB}=-3\overrightarrow{CA}$$
a) (1 punto) Calcular el valor que toma $k$ en la expresión $\overrightarrow{AC}=k\overrightarrow{AB}$
b) (1 punto) Si $A(1,2,-1)$ y $B(3,6,9)$, hallar las coordenadas del punto $C$ que cumple la relación de partida.
~ Un punto a la cuarta parte | vectores
> El signo menos dice que $A$ y $B$ están a lados distintos de $C$: $C$ está entre los dos.
## a)
- $\overrightarrow{CB}=-3\overrightarrow{CA}=3\overrightarrow{AC}$. $\overrightarrow{AB}=\overrightarrow{AC}+\overrightarrow{CB}=4\overrightarrow{AC}$.
= $k=\frac14$
## b)
- $\overrightarrow{AB}=(2,4,10)$. $C=A+\frac14(2,4,10)$.
= $C\left(\frac32,3,\frac32\right)$
! Contestar $k=\frac13$: 3 es la proporción entre los dos trozos, no con el total.
# 3.2.6
Se consideran las funciones $f(x)=x^2-2x+3$, $g(x)=ax^2+b$
a) (1 punto) Calcular $a$ y $b$ para que las gráficas de $f$ y $g$ sean tangentes en el punto de abscisa $x=2$.
b) (1 punto) Para los valores de $a$ y $b$ calculados en el apartado anterior, dibujar las gráficas de ambas funciones y hallar la ecuación de la recta tangente común.
c) (1 punto) Para los mismos valores de $a$ y $b$, hallar el área limitada por las gráficas de las funciones y el eje vertical.
~ Dos parábolas que se rozan | derivadas representacion areas
> Ser tangentes en un punto son dos condiciones: mismo valor y misma derivada.
## a)
- $f(2)=3$ y $f'(2)=2$. $g(2)=4a+b=3$ y $g'(2)=4a=2$.
= $a=\frac12$, $b=1$
## b)
- $f(x)=(x-1)^2+2$, con vértice $(1,2)$; $g(x)=\frac{x^2}2+1$, con vértice $(0,1)$. Se tocan en $(2,3)$.
- $y-3=2(x-2)$.
= $y=2x-1$
## c)
- $f(x)-g(x)=\frac{x^2}2-2x+2=\frac12(x-2)^2$, que nunca es negativa.
- $\int_0^2\frac12(x-2)^2\,dx=\left[\frac{(x-2)^3}6\right]_0^2=\frac86$.
= $\frac43\approx1.333$ u²
! Igualar solo los valores: las parábolas se cortarían sin ser tangentes.
%f 1 | x^2-2*x+3 | x^2/2+1 | -1.6 4 -.8 8
%f 2 | x^2-2*x+3 | x^2/2+1 | -1 3.4 -.6 6
%area 2 0 2 4/3
# 1.2.8
Dada la matriz $A=\M{0 3 4;1 -4 -5;-1 3 4}$ se pide:
a) (1 punto) Comprobar que verifica la igualdad $A^3+I=O$, siendo $I$ la matriz identidad y $O$ la matriz nula.
b) (1 punto) Justificar que $A$ tiene inversa y obtener $A^{-1}$.
c) (1 punto) Calcular $A^{100}$.
~ Cada tres pasos cambia el signo | potencias inversa
> $A^3=-I$: de ahí salen la inversa y cualquier potencia, sin más cuentas.
## a)
- $A^2=\M{-1 0 1;1 4 4;-1 -3 -3}$ y $A^3=A^2A=\M{-1 0 0;0 -1 0;0 0 -1}$.
= $A^3=-I$, así que $A^3+I=O$.
## b)
- $A*(-A^2)=-A^3=I$: hay una matriz que por $A$ da $I$.
= $A^{-1}=-A^2=\M{1 0 -1;-1 -4 -4;1 3 3}$
## c)
- $100=3*33+1$: $A^{100}=(A^3)^{33}A=(-I)^{33}A=-A$.
= $A^{100}=\M{0 -3 -4;-1 4 5;1 -3 -4}$
! Olvidar el signo: $(-I)^{33}=-I$, porque 33 es impar.
# 2.2.8
Se considera el tetraedro cuyos vértices son $A(1,0,0)$, $B(1,1,1)$, $C(-2,1,0)$ y $D(0,1,3)$.
a) (1 punto) Hallar el área del triángulo $ABC$ y el volumen del tetraedro $ABCD$.
b) (1 punto) Calcular la distancia de $D$ al plano determinado por los puntos $A$, $B$ y $C$.
c) (1 punto) Hallar la distancia entre las rectas $AC$ y $BD$.
~ Medidas de un tetraedro | areas-volumenes distancias
> $\overrightarrow{AB}\times\overrightarrow{AC}$ sirve para el área, para el volumen y para la distancia al plano.
## a)
- $\overrightarrow{AB}=(0,1,1)$ y $\overrightarrow{AC}=(-3,1,0)$: producto vectorial $(-1,-3,3)$, de módulo $\sqrt{19}$.
- Por $\overrightarrow{AD}=(-1,1,3)$: $1-3+9=7$.
= Área $\frac{\sqrt{19}}2\approx2.18$ u² y volumen $\frac76\approx1.17$ u³
## b)
- El producto mixto entre el módulo del vectorial: $\frac7{\sqrt{19}}$.
= $\frac{7\sqrt{19}}{19}\approx1.61$ u
## c)
- $\overrightarrow{AC}\times\overrightarrow{BD}=(-3,1,0)\times(-1,0,2)=(2,6,1)$, de módulo $\sqrt{41}$. Por $\overrightarrow{AB}$: 7.
= $\frac{7\sqrt{41}}{41}\approx1.09$ u
! Confundir la mitad del área del triángulo con la sexta parte del volumen.
# 3.2.7
Sea la función $f(t)=\dfrac1{1+e^t}$
a) (1 punto) Calcular $\displaystyle\int f(t)\,dt$
b) (1 punto) Se define $g(x)=\displaystyle\int_0^xf(t)\,dt$. Calcular $\displaystyle\lim_{x->0}\frac{g(x)}x$
~ Sumar y restar lo que falta | tecnicas-integracion definida limites
> Arriba falta la derivada del denominador: se suma y se resta $e^t$ para que aparezca.
## a)
- $\frac1{1+e^t}=\frac{1+e^t-e^t}{1+e^t}=1-\frac{e^t}{1+e^t}$.
= $t-\ln(1+e^t)+C$
## b)
- $g(0)=0$: es $\frac00$. Por L'Hôpital y el teorema fundamental, $\lim_{x->0}\frac{f(x)}1=f(0)$.
= $\frac12$
! Sustituir en b) la integral de a) y perderse en la cuenta: con la derivada basta.
%f 1 | 1/(1+exp(x)) | | -5 5 -.25 1.25
# 3.2.8
Sea $P(x)$ un polinomio de grado 4 tal que:
* $P(x)$ es una función par.
* Dos de sus raíces son $x=1$ y $x=\sqrt5$.
* $P(0)=5$.
Se pide:
a) (1 punto) Hallar sus puntos de inflexión.
b) (1 punto) Dibujar su gráfica.
~ La simetría regala dos raíces | funciones curvatura representacion
> Si es par, donde vale $x$ vale también $-x$: las cuatro raíces ya están.
## a)
- $P(x)=k(x^2-1)(x^2-5)$ y $P(0)=5k=5$: $P(x)=x^4-6x^2+5$.
- $P''(x)=12x^2-12=0$ en $\pm1$, con cambio de signo.
= $(-1,0)$ y $(1,0)$
## b)
- $P'(x)=4x(x^2-3)=0$: máximo relativo en $(0,5)$ y mínimos en $\left(\pm\sqrt3,-4\right)$.
= Una W simétrica respecto al eje $OY$, que corta al eje $OX$ en $\pm1$ y $\pm\sqrt5$.
! Escribir $P(x)=(x-1)(x-\sqrt5)$ y olvidar las otras dos raíces.
%f 1 | x^4-6*x^2+5 | | -3 3 -6 9
# 1.2.1
Comprobar que las siguientes matrices tienen el mismo determinante
$$A=\M{1+a 1 1 1;1 1-a 1 1;1 1 1+b 1;1 1 1 1-b}$$
$$B=\begin{pmatrix}\begin{vmatrix}1+a&1\\1&1-a\end{vmatrix}&\begin{vmatrix}1&1\\1&1\end{vmatrix}\\[3ex]\begin{vmatrix}1&1\\1&1\end{vmatrix}&\begin{vmatrix}1+b&1\\1&1-b\end{vmatrix}\end{pmatrix}$$
~ Determinantes dentro de un determinante | determinantes
> $B$ es una matriz $2\times2$ cuyos elementos son números: se calculan primero esos cuatro.
- $B=\M{-a^2 0;0 -b^2}$, porque $(1+a)(1-a)-1=-a^2$. $|B|=a^2b^2$.
- En $A$, primera fila menos segunda, $(a,a,0,0)$, y tercera menos cuarta, $(0,0,b,b)$. Se sacan $a$ y $b$.
- $|A|=ab\D{1 1 0 0;1 1-a 1 1;0 0 1 1;1 1 1 1-b}$. A la segunda y a la cuarta fila se les restan la primera y la tercera.
- $|A|=ab\D{1 1 0 0;0 -a 0 0;0 0 1 1;0 0 0 -b}=ab*ab$.
= $|A|=|B|=a^2b^2$
! Desarrollar $A$ sin hacer ceros antes.
# 1.2.2
Sea la matriz $A=\M{1 3;1 4}$
a) Calcular $A^{-1}$
b) Resolver el sistema $A*\left[\M{5;-1}+\M{x;y}\right]=\M{21;24}$
~ Primero quitar la $A$ | inversa sistemas
> Con $A^{-1}$ por la izquierda desaparece $A$, y solo queda restar.
## a)
- $|A|=4-3=1$.
= $A^{-1}=\M{4 -3;-1 1}$
## b)
- $\M{5+x;y-1}=A^{-1}\M{21;24}=\M{12;3}$.
= $x=7$, $y=4$
! Multiplicar por la inversa solo uno de los dos lados.
# 2.2.1
Sea la parábola $x^2=4y$. Sean $u$ y $v$ las rectas tangentes a la parábola en los puntos $P$ de abscisa $a$ y $Q$ de abscisa $b$ ($a\neq b$; $a\neq0$; $b\neq0$).
a) (1,5 puntos) Hallar las coordenadas del punto $R$ de intersección de $u$ y $v$.
b) (1 punto) Hallar la relación entre $a$ y $b$ para que las rectas $u$ y $v$ sean perpendiculares.
c) (0,5 puntos) Probar que en el caso del apartado anterior, el punto $R$ está en la directriz de la parábola.
~ Tangentes que se citan en la directriz | rectas angulos
> La parábola es $y=\frac{x^2}4$: la pendiente de la tangente es la mitad de la abscisa.
## a)
- $u$: $y=\frac a2x-\frac{a^2}4$. $v$: $y=\frac b2x-\frac{b^2}4$. Restando: $\frac{a-b}2x=\frac{a^2-b^2}4$.
= $R\left(\frac{a+b}2,\frac{ab}4\right)$
## b)
- El producto de las pendientes tiene que ser $-1$: $\frac a2*\frac b2=-1$.
= $ab=-4$
## c)
- $x^2=4y$ es $x^2=2py$ con $p=2$: foco $(0,1)$ y directriz $y=-1$.
= La ordenada de $R$ es $\frac{ab}4=-1$: $R$ está en la directriz.
! Tomar $a$ y $b$ como pendientes.
% revisado: la hoja traía mal escritas las condiciones a≠b, a≠0 y b≠0
# 3.2.1
Se considera la función
$$f(x)=\frac1{4-x^2}$$
a) (1 punto) Indicar el dominio de definición de la función $f$ y hallar sus asíntotas.
b) (1 punto) Hallar los extremos relativos de la función $f$ y sus intervalos de concavidad y convexidad.
c) (1 punto) Dibujar la gráfica de $f$ y hallar su máximo y su mínimo absolutos en el intervalo $[-1,1]$.
~ Tres ramas y un intervalo | limites monotonia curvatura representacion
> En $[-1,1]$ no hay asíntotas: ahí la función es continua y tiene máximo y mínimo.
## a)
- $4-x^2=0$ en $\pm2$. En el infinito, $f->0$.
= Dominio $\mathbb R-\{-2,2\}$; asíntotas $x=2$, $x=-2$ e $y=0$.
## b)
- $f'(x)=\frac{2x}{(4-x^2)^2}=0$ en 0. $f''(x)=\frac{6x^2+8}{(4-x^2)^3}$, con el signo de $4-x^2$.
= Mínimo relativo en $\left(0,\frac14\right)$. Curvada hacia arriba en $(-2,2)$ y hacia abajo en $(-\infty,-2)$ y $(2,+\infty)$.
## c)
- $f(0)=\frac14$ y $f(\pm1)=\frac13$.
= Una rama en forma de U entre las asíntotas y dos por debajo del eje. En $[-1,1]$: máximo $\frac13$ en $x=\pm1$ y mínimo $\frac14$ en $x=0$.
! Buscar el máximo absoluto solo donde la derivada es 0, sin mirar los bordes.
%f 2 | 1/(4-x^2) | | -6 6 -2.5 2.5
# 1.2.3
a) (1,5 puntos) Discutir en función de los valores de $k$ y resolver cuando tenga más de una solución, el sistema
$$\begin{cases}x+y+2z=3\\2x-y+kz=9\\x-y-6z=5\end{cases}$$
b) (1,5 puntos) Si el rango de la matriz $A=\M{1 1 2 3;2 -1 k 9;1 -1 -6 5}$ es 2, determinar una combinación lineal nula de los vectores fila $\overrightarrow{F_1}$, $\overrightarrow{F_2}$ y $\overrightarrow{F_3}$, así como una combinación lineal nula de los vectores columna $\overrightarrow{C_1}$, $\overrightarrow{C_2}$, $\overrightarrow{C_3}$ y $\overrightarrow{C_4}$.
~ Filas y columnas que se anulan | discusion rango sistemas
> $A$ es la matriz ampliada de a): las soluciones del sistema dicen cómo se combinan sus columnas.
## a)
- El determinante de los coeficientes es $2k+16$. Con $k=-8$, primera más tercera: $x-2z=4$, y la segunda se cumple.
= Determinado si $k\neq-8$. Si $k=-8$, indeterminado: $x=4+2\lambda$, $y=-1-4\lambda$, $z=\lambda$.
## b)
- El rango es 2 si $k=-8$. $\overrightarrow{F_2}=\alpha\overrightarrow{F_1}+\beta\overrightarrow{F_3}$: $\alpha+\beta=2$ y $\alpha-\beta=-1$, $\alpha=\frac12$, $\beta=\frac32$.
- Con $\lambda=1$, la solución $(6,-5,1)$ quiere decir $6\overrightarrow{C_1}-5\overrightarrow{C_2}+\overrightarrow{C_3}=\overrightarrow{C_4}$.
= $\overrightarrow{F_1}-2\overrightarrow{F_2}+3\overrightarrow{F_3}=\overrightarrow0$ y $6\overrightarrow{C_1}-5\overrightarrow{C_2}+\overrightarrow{C_3}-\overrightarrow{C_4}=\overrightarrow0$ (en las columnas hay más combinaciones válidas)
! Dar la combinación con todos los coeficientes 0.
# 2.2.2
Los vértices de un triángulo son $A(-2,-1)$, $B(7,5)$ y $C(x,y)$.
a) Calcular el área del triángulo en función de $x$ e $y$.
b) Encontrar el lugar geométrico de los puntos $(x,y)$ tales que la anterior área es 36.
~ Todos los triángulos de área 36 | areas-volumenes distancias
> La base $AB$ está fija: para que el área no cambie, $C$ tiene que estar siempre a la misma distancia de la recta $AB$.
## a)
- $\overrightarrow{AB}=(9,6)$ y $\overrightarrow{AC}=(x+2,y+1)$: $S=\frac12|9(y+1)-6(x+2)|=\frac12|9y-6x-3|$.
= $S=\frac32|2x-3y+1|$
## b)
- $\frac32|2x-3y+1|=36$: $2x-3y+1=\pm24$.
= Dos rectas paralelas a $AB$: $2x-3y-23=0$ y $2x-3y+25=0$
! Quitar el valor absoluto y quedarse con una sola recta.
# 2.2.3
Sean $A(1,1)$ y $B(-1,1)$ dos puntos del plano.
a) Determinar las ecuaciones de todas las circunferencias que pasan por los puntos $A$ y $B$ razonando dónde están situados sus centros.
b) De entre las circunferencias del apartado anterior hallar el centro y el radio de la que es tangente a la recta $y=x$.
~ Una familia de circunferencias | distancias rectas
> El centro está a la misma distancia de $A$ que de $B$: en la mediatriz del segmento.
## a)
- La mediatriz de $AB$ es el eje $OY$: centro $(0,k)$. Radio al cuadrado: $1+(1-k)^2$.
= $x^2+(y-k)^2=1+(1-k)^2$, para cualquier $k$; los centros están en la recta $x=0$.
## b)
- Distancia de $(0,k)$ a $x-y=0$ igual al radio: $\frac{k^2}2=k^2-2k+2$, $k^2-4k+4=0$, $k=2$.
= Centro $(0,2)$ y radio $\sqrt2$
! Suponer que el centro está en el punto medio de $AB$: es solo uno de los posibles.
# 3.2.2
a) (1,5 puntos) Hallar el valor de la integral definida
$$\int_{-10}^{-1}\frac{e^x\,dx}{\sqrt{1-e^x}}$$
b) (1,5 puntos) Calcular la integral indefinida de la función
$$f(x)=\frac1{1-e^x}$$
mediante un cambio de variable.
~ Dos integrales con $1-e^x$ | definida tecnicas-integracion
> En a) la derivada de $1-e^x$ ya está arriba, con el signo cambiado; en b) no, y hace falta el cambio $u=e^x$.
## a)
- $\left[-2\sqrt{1-e^x}\right]_{-10}^{-1}$.
= $2\sqrt{1-e^{-10}}-2\sqrt{1-e^{-1}}\approx0.4098$
## b)
- $u=e^x$, $dx=\frac{du}u$: $\int\frac{du}{u(1-u)}=\int\left(\frac1u+\frac1{1-u}\right)du=\ln|u|-\ln|1-u|+C$.
= $x-\ln|1-e^x|+C$
! Olvidar el signo menos al integrar $\frac1{1-u}$.
# 1.2.4
Dado el sistema de ecuaciones:
$$\begin{cases}x+y+2z=2\\2x-y+3z=2\\5x-y+az=6\end{cases}$$
a) (1 punto) Discutirlo según los valores del parámetro $a$.
b) (1 punto) Resolverlo cuando tenga infinitas soluciones.
~ La tercera sale de las otras dos | discusion sistemas
> La primera más el doble de la segunda es $5x-y+8z=6$: solo cambia el coeficiente de $z$.
## a)
- $|A|=24-3a$.
= Determinado si $a\neq8$; indeterminado si $a=8$.
## b)
- $a=8$: primera más segunda, $3x+5z=4$. Con $z=3\lambda$, $x=\frac43-5\lambda$, e $y=2-x-2z$.
= $x=\frac43-5\lambda$, $y=\frac23-\lambda$, $z=3\lambda$
! No comprobar el término independiente: por eso no es incompatible.
# 1.2.5
Sea $k$ un número natural y sean las matrices:
$$A=\M{1 1 1;0 1 0;0 0 1},\quad B=\M{0;1;-1},\quad C=\M{1 1 2}.$$
a) (1 punto) Calcular $A^k$.
b) (1 punto) Hallar la matriz $X$ que verifica la ecuación $A^kX=BC$.
~ La potencia que solo suma | potencias ecmatriciales
> Al multiplicar por $A$, los dos números de arriba suben de 1 en 1.
## a)
- $A^2=\M{1 2 2;0 1 0;0 0 1}$ y $A^3=\M{1 3 3;0 1 0;0 0 1}$.
= $A^k=\M{1 k k;0 1 0;0 0 1}$
## b)
- $BC=\M{0 0 0;1 1 2;-1 -1 -2}$ y $(A^k)^{-1}=\M{1 -k -k;0 1 0;0 0 1}$.
- En la primera fila de $X$, $-k$ por la segunda y $-k$ por la tercera se anulan.
= $X=\M{0 0 0;1 1 2;-1 -1 -2}$, para cualquier $k$
! Calcular $CB$, que es un número.
# 2.2.4
Dado el plano $\pi:x+y+z=1$, la recta $r:(x,y,z)=(1,0,0)+\lambda(0,1,1)$, y el punto $P(1,1,0)$, se pide:
a) (1 punto) Hallar la ecuación de la recta $s$ que sea perpendicular a $r$ y pase por $P$.
b) (1 punto) Hallar el punto $P'$, simétrico de $P$ respecto de $r$.
c) (1 punto) Hallar el punto $P''$, simétrico de $P$ respecto de $\pi$.
~ Dos simétricos del mismo punto | proyecciones rectas
> Primero el pie de la perpendicular; el simétrico está al doble de distancia.
## a)
- Punto de $r$: $Q(1,\lambda,\lambda)$. $\overrightarrow{PQ}=(0,\lambda-1,\lambda)$ por $(0,1,1)$: $2\lambda-1=0$. $Q\left(1,\frac12,\frac12\right)$.
- $\overrightarrow{PQ}$ es proporcional a $(0,-1,1)$.
= $x=1$, $y=1-\mu$, $z=\mu$ (la que además corta a $r$)
## b)
- $P'=2Q-P$.
= $P'(1,0,1)$
## c)
- $(1+t,\,1+t,\,t)$ en $\pi$: $3t+2=1$, $t=-\frac13$. El simétrico, con $t=-\frac23$.
= $P''\left(\frac13,\frac13,-\frac23\right)$
! Dar $Q$ como simétrico.
# 3.2.3
Sea la función $f(x)=\sin x$
a) (0,5 puntos) Calcular $a>0$ tal que el área encerrada por la gráfica de $f$, el eje $y=0$, y la recta $x=a$, sea $\dfrac12$.
b) (1 punto) Calcular la ecuación de la tangente a la gráfica de $f$ en el punto de abscisa $x=\dfrac\pi4$
c) (1,5 puntos) Calcular el área de la superficie encerrada por la tangente anterior, la gráfica de la función $f$ y las rectas $x=\dfrac\pi4$, $x=\dfrac{3\pi}4$.
~ El seno y su tangente | areas derivadas definida
> Entre 0 y $\pi$ el seno se curva hacia abajo: la tangente va siempre por encima.
## a)
- $\int_0^a\sin x\,dx=1-\cos a=\frac12$: $\cos a=\frac12$.
= $a=\frac\pi3$
## b)
- $f\left(\frac\pi4\right)=f'\left(\frac\pi4\right)=\frac{\sqrt2}2$.
= $y=\frac{\sqrt2}2\left(x-\frac\pi4+1\right)$
## c)
- La recta, con base $\frac\pi2$: $\frac{\sqrt2}2\left(\frac\pi2+\frac{\pi^2}8\right)$. El seno: $\left[-\cos x\right]_{\pi/4}^{3\pi/4}=\sqrt2$.
= $\frac{\sqrt2}{16}(\pi^2+4\pi-16)\approx0.5689$ u²
! Tomar grados en la calculadora: aquí todo va en radianes.
%f 2 | 0.70710678*(x-0.78539816+1) | sin(x) | -.4 3.4 -.6 2.2
%area 2 0.78539816 2.35619449 0.5689
# 1.2.6
Se considera el sistema de ecuaciones
$$\M{1 1 1;1 1 \lambda;1 \lambda 1;\lambda 1 1}\M{x;y;z}=\M{\lambda;1;1;1}$$
a) (1 punto) Discutirlo según los valores del parámetro real $\lambda$.
b) (1 punto) Resolverlo para $\lambda=-3$.
c) (1 punto) Resolverlo para $\lambda=1$.
~ Cuatro ecuaciones para tres letras | discusion sistemas
> Sumando las tres últimas queda $(\lambda+2)(x+y+z)=3$, y la primera dice cuánto vale $x+y+z$.
## a)
- $(\lambda+2)\lambda=3$: $\lambda^2+2\lambda-3=0$, $\lambda=1$ o $\lambda=-3$. Con cualquier otro valor no hay solución.
- $\lambda=1$: las cuatro ecuaciones son la misma. $\lambda=-3$: los coeficientes tienen rango 3.
= Incompatible si $\lambda\neq1$ y $\lambda\neq-3$; determinado si $\lambda=-3$; indeterminado si $\lambda=1$.
## b)
- $x+y+z=-3$. Restándola a cada una de las otras: $-4z=4$, $-4y=4$, $-4x=4$.
= $x=-1$, $y=-1$, $z=-1$
## c)
- Solo queda $x+y+z=1$: dos letras libres.
= $x=1-\alpha-\beta$, $y=\alpha$, $z=\beta$
! Poner un solo parámetro en c).
# 2.2.5
Sean las rectas
$$r:x-2=\frac{y-1}k=\frac{z+1}{-2}\qquad s:\begin{cases}x=1+\lambda\\y=2-\lambda\\z=2\lambda\end{cases}$$
a) (1 punto) Hallar $k$ para que $r$ y $s$ sean coplanarias.
b) (1 punto) Para el valor anterior de $k$, hallar la ecuación del plano que contiene a ambas rectas.
c) (1 punto) Para el valor anterior de $k$, hallar la ecuación de la recta perpendicular común a las rectas dadas.
~ Dos rectas en el mismo plano | posiciones planos rectas
> No pueden ser paralelas, por el $-2$ y el 2: si son coplanarias, se cortan, y la perpendicular común pasa por ese punto.
## a)
- De $(2,1,-1)$ a $(1,2,0)$: $(-1,1,1)$. $\D{-1 1 1;1 k -2;1 -1 2}=-3k-3=0$.
= $k=-1$
## b)
- $(1,-1,-2)\times(1,-1,2)=(-4,-4,0)$, o $(1,1,0)$. Pasa por $(1,2,0)$.
= $x+y=3$
## c)
- $r$ y $s$ se cortan: $2+p=1+\lambda$ y $-1-2p=2\lambda$ dan $\lambda=\frac14$, en $\left(\frac54,\frac74,\frac12\right)$.
= $(x,y,z)=\left(\frac54,\frac74,\frac12\right)+t(1,1,0)$
! Buscar el pie en cada recta como si se cruzaran.
# 3.2.4
Sea la función real de variable real definida por
$$f(x)=\begin{cases}(2-x)^3&\text{si }x<=1\\x^2&\text{si }x>1\end{cases}$$
a) (0,5 puntos) Razonar si la función es continua en toda la recta real.
b) (0,5 puntos) Razonar si $f$ es derivable en toda la recta real.
c) (1 punto) Determinar el área encerrada por la gráfica de $f$ y por las tres rectas $y=8$, $x=0$, $x=2$.
~ Un pico en el fondo | continuidad derivabilidad areas
> Cada trozo es un polinomio: la única duda está en $x=1$.
## a)
- $(2-1)^3=1$ y $1^2=1$.
= Sí, es continua en todo $\mathbb R$.
## b)
- Por la izquierda, $-3(2-x)^2=-3$. Por la derecha, $2x=2$.
= No: en $x=1$ no es derivable; en los demás puntos, sí.
## c)
- La recta $y=8$ queda por encima. $\int_0^1\left(8-(2-x)^3\right)dx=8-\frac{15}4$ e $\int_1^2(8-x^2)\,dx=8-\frac73$.
= $\frac{17}4+\frac{17}3=\frac{119}{12}\approx9.917$ u²
! Calcular el área debajo de la curva, que es otra.
%f 2 | 8 | (2-x)^3 ; -9 ; 1 & x^2 ; 1 ; 9 | -.6 3 -1 9.4
# 3.2.5
a) (1 punto) Determinar los extremos relativos de la función $f(x)=x^2-4x+2$. Dibujar su gráfica
b) (1 punto) Hallar las ecuaciones de las dos rectas tangentes a la gráfica de $f$ que pasan por el punto $P(3,-5)$.
~ Tangentes desde fuera | derivadas monotonia representacion
> $P$ no está en la parábola: el punto de tangencia es la incógnita.
## a)
- $f'(x)=2x-4=0$: $x=2$, y $f''(x)=2>0$. Corta a los ejes en $(0,2)$ y $\left(2\pm\sqrt2,0\right)$.
= Mínimo en $(2,-2)$: una parábola abierta hacia arriba con ese vértice.
## b)
- Tangente en $x=a$: $y=(2a-4)(x-a)+a^2-4a+2$. Pasa por $(3,-5)$: $a^2-6a+5=0$, $a=1$ o $a=5$.
- En 1: pendiente $-2$ y punto $(1,-1)$. En 5: pendiente 6 y punto $(5,7)$.
= $y=-2x+1$ e $y=6x-23$
! Calcular $f'(3)$, como si $P$ fuera el punto de tangencia.
%f 0 | x^2-4*x+2 | | -1.4 5.4 -4 8
`);
