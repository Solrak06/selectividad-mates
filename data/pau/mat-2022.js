PAU('mat', String.raw`
# 1.23.9
Sean las matrices $A=\M{a b 0;b a 0;0 0 a}$ y $B=\M{-1 0 0;0 -1 0;0 0 -2}$. Se pide:
a) (0,5 puntos) Para $b=a^2$, determinar los valores de $a$ para que la matriz $A$ tenga inversa.
b) (1 punto) Para $b=4$ y $a=-2$, calcular $A^{-1}*(B+2A)-(A^{-1}+B^t)*B$.
c) (1 punto) Para $b=1$, discutir el rango de la matriz $A+B$ en función del parámetro $a$.
~ Inversa, simplificar una expresión y rango | inversa ecmatriciales rango
> En b) no hace falta calcular $A^{-1}$: al quitar paréntesis, los dos términos que la llevan se van.
## a)
- $|A|=a(a^2-b^2)$. Con $b=a^2$: $a(a^2-a^4)=a^3(1-a^2)$.
= Hay inversa si $a\neq0$, $a\neq1$ y $a\neq-1$.
## b)
- Con esos valores $|A|=24\neq0$: la inversa existe.
- $A^{-1}B+2A^{-1}A-A^{-1}B-B^tB=2I-B^tB$.
- $B$ es diagonal: $B^t=B$ y $B^tB=\M{1 0 0;0 1 0;0 0 4}$.
= $\M{1 0 0;0 1 0;0 0 -2}$
## c)
- $A+B=\M{a-1 1 0;1 a-1 0;0 0 a-2}$ y su determinante es $(a-2)\left((a-1)^2-1\right)=a(a-2)^2$.
- $a=0$: las dos primeras filas son proporcionales y la tercera, no: rango 2.
- $a=2$: $\M{1 1 0;1 1 0;0 0 0}$, rango 1.
= Rango 3 si $a\neq0$ y $a\neq2$; rango 2 si $a=0$; rango 1 si $a=2$.
! Dar rango 2 siempre que el determinante es 0: con $a=2$ baja a 1.
# 2.23.9
Un tetraedro tiene por vértices los puntos $O(0,0,0)$, $A(1,0,0)$, $B(0,2,0)$ y $C(0,0,3)$.
a) (0,75 puntos) Calcule el área de la cara dada por el triángulo de vértices $A$, $B$ y $C$.
b) (0,75 puntos) Calcule el volumen del tetraedro.
c) (1 punto) Calcule una ecuación del plano $\pi$ que pasa por los puntos $A$, $B$ y $C$. Determine el punto simétrico respecto de $\pi$ del punto $O$.
~ Tetraedro con los ejes: área, volumen y simétrico | areas-volumenes proyecciones planos
> El producto vectorial de dos aristas da el área de la cara y también el normal del plano: una cuenta, dos usos.
## a)
- $\vec{AB}=(-1,2,0)$ y $\vec{AC}=(-1,0,3)$. $\vec{AB}\times\vec{AC}=(6,3,2)$, de módulo 7.
= Área $=\frac72$ u²
## b)
- Las aristas $OA$, $OB$ y $OC$ miden 1, 2 y 3 y son perpendiculares: $V=\frac16*1*2*3$.
= $V=1$ u³
## c)
- Normal $(6,3,2)$ y paso por $A$: $6x+3y+2z=6$.
- La perpendicular por $O$ es $(6\lambda,3\lambda,2\lambda)$; corta al plano en $49\lambda=6$. El simétrico, con el doble: $\lambda=\frac{12}{49}$.
= $6x+3y+2z-6=0$ y $O'\left(\frac{72}{49},\frac{36}{49},\frac{24}{49}\right)$.
! Quedarse en el punto de corte, que es el punto medio.
# 3.23.9
Sea la función $f(x)=x^3+\cos(\pi x)$. Se pide:
a) (1,25 puntos) Calcular la recta tangente a la gráfica de $f(x)$ en $x=1$ y probar, utilizando el Teorema de Bolzano, que dicha recta tangente corta a la gráfica de $f(x)$ en algún punto entre $x=-3$ y $x=-2$.
b) (1,25 puntos) Calcular $\displaystyle\int xf(x)\,dx$.
~ Tangente, Bolzano e integración por partes | derivadas teoremas tecnicas-integracion
> Que la recta corte a la curva es que su resta valga cero. Bolzano se aplica a esa resta.
## a)
- $f(1)=1-1=0$. $f'(x)=3x^2-\pi\sin(\pi x)$ y $f'(1)=3$. Tangente: $y=3x-3$.
- $g(x)=f(x)-(3x-3)$ es continua. $g(-3)=-27-1+12=-16<0$ y $g(-2)=-8+1+9=2>0$.
= $y=3x-3$. Por Bolzano, $g$ se anula entre $-3$ y $-2$: ahí se cortan.
## b)
- $\int(x^4+x\cos(\pi x))\,dx$. El segundo, por partes con $u=x$ y $dv=\cos(\pi x)\,dx$.
- $\int x\cos(\pi x)\,dx=\frac{x\sin(\pi x)}\pi-\int\frac{\sin(\pi x)}\pi\,dx=\frac{x\sin(\pi x)}\pi+\frac{\cos(\pi x)}{\pi^2}$.
= $\frac{x^5}5+\frac{x\sin(\pi x)}\pi+\frac{\cos(\pi x)}{\pi^2}+C$
! Aplicar Bolzano a $f$ en vez de a la diferencia con la recta.
%f 0 | x^3+cos(pi*x) | 3*x-3 | -3.2 2.2 -30 10
# 4.6.6
El 60 % de los habitantes de una ciudad utiliza para trabajar un móvil, el 30 % utiliza un ordenador portátil y el 25 % no usa ninguno de los dos dispositivos.
a) (0,5 puntos) Calcule la probabilidad de que un individuo elegido al azar utilice ambos dispositivos para trabajar.
b) (0,5 puntos) En esa ciudad, ¿es independiente el uso del móvil y del ordenador portátil para trabajar? Justifique la respuesta.
c) (0,5 puntos) Calcule la probabilidad de que un individuo elegido al azar utilice exclusivamente el ordenador portátil para trabajar.
d) (1 punto) Si elegimos al azar 10 individuos, calcule la probabilidad de que exactamente 8 de ellos utilicen para trabajar un móvil.
~ Móvil y portátil: sucesos y binomial | sucesos condicionada binomial
> El 25 % que no usa ninguno da la unión: usa alguno el 75 %.
## a)
- $P(M\cup O)=1-0.25=0.75$, así que $P(M\cap O)=0.6+0.3-0.75$.
= $0.15$
## b)
- $P(M)*P(O)=0.6*0.3=0.18$, distinto de $0.15$.
= No son independientes.
## c)
- Portátil pero no móvil: $P(O)-P(M\cap O)=0.3-0.15$.
= $0.15$
## d)
- $X\sim B(10;\,0.6)$. $P(X=8)=\binom{10}8*0.6^8*0.4^2=45*0.0168*0.16$.
= $\approx0.1209$
! Sumar $0.6+0.3$ y dar por hecho que nadie usa los dos.
# 1.23.10
Los precios de las entradas para un musical son 8 euros para los asistentes menores de 18 años, 25 euros para los adultos de menos de 60 años, y 10 euros para aquellos de al menos 60 años. Tras el concierto, se sabe que se han vendido tantas entradas de 25 euros como de las otras dos categorías juntas; y también que ha habido 9 asistentes menores de edad por cada uno de aquellos de al menos 60 años. Si la recaudación final fue de 8300 euros, calcule el número de asistentes de cada rango de edad.
~ Entradas de un musical | planteamiento sistemas
> Todo se puede poner en función de los mayores de 60: por cada uno hay 9 menores y, por tanto, 10 adultos.
- $x$ menores, $y$ adultos, $z$ de 60 o más.
- $y=x+z$; $x=9z$; $8x+25y+10z=8300$.
- Con las dos primeras, $y=10z$. En la tercera: $72z+250z+10z=332z=8300$, $z=25$.
= 225 menores de edad, 250 adultos y 25 personas de 60 años o más.
! Escribir $z=9x$: hay más menores que mayores.
# 3.23.10
Sea $f(x)=xe^x-e^x$.
a) (0,5 puntos) Estudie su continuidad y derivabilidad en $\mathbb{R}$.
b) (1 punto) Determine los intervalos de crecimiento y de decrecimiento de $f(x)$ y clasifique sus extremos relativos.
c) (1 punto) Sea $g(x)=-e^x$. Calcule el área del recinto acotado que está limitado por las gráficas de las funciones $f(x)$ y $g(x)$ en el intervalo $[0,1]$.
~ Monotonía y área con exponenciales | monotonia areas tecnicas-integracion
> En la derivada se va casi todo y queda $xe^x$, que además es lo que hay que integrar en c).
## a)
- Es suma y producto de $x$ y $e^x$, continuas y derivables en todo $\mathbb{R}$.
= Continua y derivable en $\mathbb{R}$.
## b)
- $f'(x)=e^x+xe^x-e^x=xe^x$. Como $e^x>0$, tiene el signo de $x$.
- $f(0)=-1$.
= Decrece en $(-\infty,0)$ y crece en $(0,+\infty)$; mínimo en $(0,-1)$.
## c)
- $f(x)-g(x)=xe^x$, que en $[0,1]$ no es negativo.
- $\int_0^1xe^x\,dx=\left[(x-1)e^x\right]_0^1=0-(-1)$.
= Área $=1$ u²
! Derivar $xe^x$ como $e^x$: es un producto.
%f 0 | (x-1)*exp(x) | | -5 1.8 -1.6 3
%f 2 | (x-1)*exp(x) | -exp(x) | -1.5 1.4 -3.4 1.4
# 2.23.10
Se consideran la recta $r$ y los planos $\pi_1$, $\pi_2$, de ecuaciones
$$r\equiv\begin{cases}x=2-\lambda\\y=2\lambda\\z=2+\lambda\end{cases},\ \lambda\in\mathbb{R},\quad\pi_1\equiv y+z=-1,\quad\pi_2\equiv2x-y+z=-3$$
Sea $s$ la recta determinada por la intersección de los planos $\pi_1$ y $\pi_2$.
a) (0,5 puntos) Halle el ángulo que forman los planos $\pi_1$ y $\pi_2$.
b) (1,5 puntos) Determine la posición relativa de las rectas $r$ y $s$.
c) (0,5 puntos) Encuentre una ecuación del plano perpendicular a $s$ que corta a la recta $r$ en el punto con segunda coordenada nula.
~ Ángulo de planos, posición de rectas y plano perpendicular | angulos posiciones planos
> La dirección de $s$, producto vectorial de los normales, sirve en b) para la posición y en c) como normal del plano.
## a)
- $(0,1,1)*(2,-1,1)=-1+1=0$.
= $90^\circ$: son perpendiculares.
## b)
- $s$: dirección $(0,1,1)\times(2,-1,1)=(2,2,-2)$, vale $(1,1,-1)$. Con $x=0$, el punto $(0,1,-2)$.
- $r$: punto $(2,0,2)$ y dirección $(-1,2,1)$. El vector entre los puntos es $(-2,1,-4)$.
- $\D{-2 1 -4;-1 2 1;1 1 -1}=18\neq0$.
= Se cruzan.
## c)
- Segunda coordenada nula: $\lambda=0$, el punto $(2,0,2)$.
- Normal $(1,1,-1)$: $x+y-z=2+0-2$.
= $x+y-z=0$
! Tomar como normal la dirección de $r$: el plano es perpendicular a $s$.
# 4.6.7
Sabiendo que $P(A|B)=\dfrac13$, $P(B|A)=\dfrac1{14}$ y $P(\overline A\cap\overline B)=\dfrac7{15}$, se pide:
a) (1,5 puntos) Probar razonadamente que $P(A\cap B)=\dfrac1{30}$
b) (1 punto) Calcular $P(A)$ y $P(B)$.
~ De las condicionadas a la intersección | condicionada sucesos
> Las dos condicionadas permiten escribir $P(A)$ y $P(B)$ con una sola incógnita: la intersección.
## a)
- Se llama $p=P(A\cap B)$. De $\frac p{P(B)}=\frac13$, $P(B)=3p$. De $\frac p{P(A)}=\frac1{14}$, $P(A)=14p$.
- $P(A\cup B)=1-\frac7{15}=\frac8{15}$.
- $14p+3p-p=16p=\frac8{15}$, $p=\frac8{240}$.
= $P(A\cap B)=\frac1{30}$
## b)
- $P(A)=\frac{14}{30}$ y $P(B)=\frac3{30}$.
= $P(A)=\frac7{15}$ y $P(B)=\frac1{10}$
! Usar $\frac1{30}$ para probar que vale $\frac1{30}$: hay que llegar a él.
# 1.23.5
Dado el siguiente sistema de ecuaciones lineales dependientes del parámetro real $m$:
$$\begin{cases}2x+y-z=0\\mx+(m+1)y-z=m-1\\-x-2y+(2m-1)z=1-m\end{cases}$$
a) (2 puntos) Discuta el sistema en función de los valores de $m$.
b) (0,5 puntos) Resuelva el sistema para el valor $m=1$.
~ Discusión de un sistema con parámetro | discusion sistemas
> Con $m=1$ todos los términos independientes son cero: el sistema es homogéneo y siempre tiene solución.
## a)
- $|A|=2m^2+4m-6=2(m-1)(m+3)$.
- $m\neq1$ y $m\neq-3$: rango 3, solución única.
- $m=1$: homogéneo, con rango 2. Infinitas soluciones.
- $m=-3$: $\D{2 1 0;-3 -2 -4;-1 -2 4}=-16\neq0$. La ampliada tiene rango 3 y $A$ rango 2.
= Determinado si $m\neq1,-3$; indeterminado si $m=1$; incompatible si $m=-3$.
## b)
- Quedan $2x+y-z=0$ y $x+2y-z=0$. Al restarlas, $x=y$; entonces $z=3x$.
= $(x,y,z)=(t,t,3t)$, con $t\in\mathbb{R}$.
! Dar solo la solución $(0,0,0)$ con $m=1$.
# 2.23.5
Sea la recta $r\equiv\begin{cases}x=\lambda\\y=\lambda\\z=0\end{cases}$, $\lambda\in\mathbb{R}$, y el punto $P(1,1,0)$.
a) (1 punto) Halle los puntos pertenecientes a la recta $r$ que distan de $P$ una unidad.
b) (1,5 puntos) Halle unas ecuaciones de las rectas que pasan por $P$, son perpendiculares a $r$ y forman un ángulo $\dfrac\pi3$ radianes con la normal al plano $x=0$.
~ Puntos a distancia fija y rectas con un ángulo dado | distancias angulos rectas
> En b) se busca una dirección $(a,b,c)$ con dos condiciones: un producto escalar cero y otro que da el coseno.
## a)
- $Q(\lambda,\lambda,0)$ y $d(P,Q)=\sqrt{2(\lambda-1)^2}=1$.
- $(\lambda-1)^2=\frac12$, $\lambda=1\pm\frac{\sqrt2}2$.
= $\left(1+\frac{\sqrt2}2,1+\frac{\sqrt2}2,0\right)$ y $\left(1-\frac{\sqrt2}2,1-\frac{\sqrt2}2,0\right)$
## b)
- Perpendicular a $(1,1,0)$: $a+b=0$. La dirección es $(a,-a,c)$.
- La normal a $x=0$ es $(1,0,0)$: $\frac{|a|}{\sqrt{2a^2+c^2}}=\cos\frac\pi3=\frac12$.
- $4a^2=2a^2+c^2$, $c=\pm\sqrt2\,a$. Con $a=1$ salen dos direcciones.
= $(1+t,\,1-t,\,\sqrt2\,t)$ y $(1+t,\,1-t,\,-\sqrt2\,t)$
! Quedarse con una sola recta: el signo de $c$ da dos.
# 3.23.5
Sea la función $f(x)=1+\dfrac1x$.
a) (1 punto) Determine el dominio y los intervalos de crecimiento y de decrecimiento de la función $f(x)$.
b) (1,5 puntos) Dada la función $g(x)=\dfrac{5-x}2$, halle el área de la región acotada por las gráficas de las funciones $f(x)$ y $g(x)$.
~ Hipérbola y recta: monotonía y área | funciones monotonia areas
> Los cortes salen de una ecuación de segundo grado. Entre ellos hay que ver cuál va por encima.
## a)
- El denominador se anula en $x=0$. $f'(x)=-\frac1{x^2}<0$.
= Dominio $\mathbb{R}\setminus\{0\}$. Decrece en $(-\infty,0)$ y en $(0,+\infty)$.
## b)
- $1+\frac1x=\frac{5-x}2$ da $x^2-3x+2=0$: $x=1$ y $x=2$.
- En $x=1.5$, $f=1.67$ y $g=1.75$: la recta va por encima.
- $\int_1^2\left(\frac{5-x}2-1-\frac1x\right)dx=\left[\frac{3x}2-\frac{x^2}4-\ln x\right]_1^2=2-\ln2-\frac54$.
= Área $=\frac34-\ln2\approx0.057$ u²
! Decir que decrece «en todo su dominio» de una vez: son dos intervalos separados.
%f 0 | 1+1/x | | -5 5 -4 6
%f 1 | 1+1/x | (5-x)/2 | .4 2.8 .9 2.6
# 5.5.2
En una tienda se hace un estudio sobre la venta de dos productos $A$ y $B$ a lo largo de un mes. La probabilidad de que un cliente compre el producto $A$ es de un 62 % y la de que compre el producto $B$ es de un 40 %. Se observa, además, que el 12 % de los clientes compran al mismo tiempo el producto $A$ y el producto $B$. Se pide:
a) (0,75 puntos) Calcular la probabilidad de que un cliente haya comprado el producto $A$ sabiendo que no ha adquirido el producto $B$.
b) (0,75 puntos) Calcular la probabilidad de que un cliente no compre ni el producto $A$ ni el producto $B$.
c) (1 punto) Sabiendo que a lo largo de un mes visitan la tienda 3000 personas, calcular, utilizando la aproximación de la distribución binomial mediante la distribución normal, cuál es la probabilidad de que compren el producto $B$ más de 1250 personas.
~ Dos productos: condicionada y aproximación normal | condicionada aprox-normal
> Los que compran $A$ y no $B$ son el 62 % menos el 12 % común. Con ese dato salen a) y b).
## a)
- $P(A\cap\overline B)=0.62-0.12=0.5$ y $P(\overline B)=0.6$.
- $P(A|\overline B)=\frac{0.5}{0.6}$.
= $\frac56\approx0.833$
## b)
- $P(A\cup B)=0.62+0.4-0.12=0.9$.
= $1-0.9=0.1$
## c)
- $X\sim B(3000;\,0.4)$: $\mu=1200$ y $\sigma=\sqrt{720}\approx26.83$.
- «Más de 1250» es 1251 o más. $P(X>=1251)\approx P\left(Z>=\frac{1250.5-1200}{26.83}\right)=P(Z>=1.88)=1-0.9699$.
= $\approx0.030$
! Usar el 62 % en c): se pregunta por el producto $B$.
# 1.23.6
Sean las matrices $A=\M{c 8;1 b+c}$, $B=\M{1 2 3;2 a+c 4}$ y $C=\M{a+2 1;3 2;1 1}$.
a) (1 punto) Calcular el valor de $a$ para que el sistema de ecuaciones $C\M{x;y}=\M{1;1;1}$ sea compatible.
b) (1,5 puntos) Calcular los valores de $a$, $b$ y $c$ para que la multiplicación de dos de las matrices sea igual a la restante.
~ Compatibilidad y producto de matrices por tamaños | sistemas matrices
> En b), los tamaños deciden: $A$ es $2\times2$, $B$ es $2\times3$ y $C$ es $3\times2$. Solo $BC$ sale $2\times2$, como $A$.
## a)
- Tres ecuaciones y dos incógnitas. $C$ tiene rango 2 por el menor $\D{3 2;1 1}=1$.
- La ampliada no puede llegar a rango 3: $\D{a+2 1 1;3 2 1;1 1 1}=a+1=0$.
= $a=-1$
## b)
- Los otros productos no encajan: $AB$ es $2\times3$ y $CA$ es $3\times2$, al revés que la matriz que quedaría; $CB$ es $3\times3$.
- $BC=\M{a+11 8;5a+3c+8 2a+2c+6}=A$.
- $c=a+11$ y $5a+3c+8=1$: $8a+41=1$, $a=-5$ y $c=6$.
- $b+c=2a+2c+6=8$, así que $b=2$.
= $a=-5$, $b=2$ y $c=6$, con $BC=A$.
! Probar solo $AB=C$ sin mirar los tamaños.
# 2.23.6
a) (0,5 puntos) Calcule el ángulo formado por los vectores $\vec u=(0,0,1)$ y $\vec v=(0,1,\sqrt3)$.
b) (1 punto) Sea $O$ el origen de coordenadas, y los puntos $A(2,0,0)$, $B(0,3,0)$ y $C(0,2,2\sqrt3)$. Calcule el volumen del paralelepípedo determinado por las tres aristas concurrentes $\overline{OA}$, $\overline{OB}$ y $\overline{OC}$.
c) (1 punto) Calcule una ecuación de la recta perpendicular común a las rectas $r$ y $s$, siendo $r$ la recta que pasa por $O$ y por $C$ y $s$ la recta de ecuaciones $y-3=0$, $z=0$.
~ Ángulo, volumen y perpendicular común | productos areas-volumenes proyecciones
> La perpendicular común se busca con un punto cualquiera de cada recta y dos productos escalares iguales a cero.
## a)
- $\cos\alpha=\frac{\sqrt3}{1*2}$.
= $\alpha=30^\circ$
## b)
- $\D{2 0 0;0 3 0;0 2 2\sqrt3}=2*3*2\sqrt3$.
= $V=12\sqrt3\approx20.78$ u³
## c)
- $r$: $P(0,t,\sqrt3\,t)$, dirección $(0,1,\sqrt3)$. $s$: $Q(\mu,3,0)$, dirección $(1,0,0)$.
- $\vec{PQ}=(\mu,3-t,-\sqrt3\,t)$. Perpendicular a $s$: $\mu=0$. Perpendicular a $r$: $3-t-3t=0$, $t=\frac34$.
- $\vec{PQ}=\left(0,\frac94,-\frac{3\sqrt3}4\right)$, proporcional a $(0,\sqrt3,-1)$. Pasa por $Q(0,3,0)$.
= $(x,y,z)=(0,\,3+\sqrt3\,\lambda,\,-\lambda)$
! Dar una recta con la dirección correcta que no corta a las dos.
# 3.23.6
Sea $f(x)$ una función continua y derivable en todo $\mathbb{R}$ tal que $f(1)=2$, $f(2)=1$, $f'(1)=1$ y $f'(2)=2$. Se consideran, además, las funciones $g(x)=(f(x))^2$ y $h(x)=(f\circ f)(x)$. Se pide:
a) (0,5 puntos) Calcular $g(2)$ y $g'(2)$.
b) (1 punto) Calcular la ecuación de la recta tangente a la gráfica de $h(x)$ en el punto $x=1$.
c) (1 punto) Probar, utilizando el Teorema del Valor Medio, que existe un punto en el intervalo $(1,2)$ en el que el valor de la derivada de $f(x)$ es $-1$.
~ Regla de la cadena y teorema del valor medio | derivadas teoremas
> No se conoce la fórmula de $f$ y no hace falta: basta la regla de la cadena con los cuatro datos.
## a)
- $g(2)=f(2)^2=1$. $g'(x)=2f(x)f'(x)$, así que $g'(2)=2*1*2$.
= $g(2)=1$ y $g'(2)=4$
## b)
- $h(1)=f(f(1))=f(2)=1$.
- $h'(x)=f'(f(x))\,f'(x)$: $h'(1)=f'(2)*f'(1)=2$.
- $y-1=2(x-1)$.
= $y=2x-1$
## c)
- $f$ es continua en $[1,2]$ y derivable en $(1,2)$: se puede aplicar el teorema.
- Hay un $c\in(1,2)$ con $f'(c)=\frac{f(2)-f(1)}{2-1}=\frac{1-2}1$.
= Existe $c\in(1,2)$ con $f'(c)=-1$.
! Calcular $h'(1)$ como $f'(1)*f'(1)$: la primera derivada va en $f(1)=2$.
# 4.6.4
Una *influencer* famosa publica en su Instagram un 20 % de fotografías dedicadas a viajes, un 50 % referentes a temas de moda y el resto sobre maternidad. El 5 % de las publicaciones de viajes reciben menos de 20 000 *Me gusta* y lo mismo ocurre con el 20 % de las de moda y con el 35 % de las que tratan asuntos de maternidad. Elegida una fotografía al azar, se pide:
a) (1,25 puntos) Determinar la probabilidad de que tenga más de 20 000 *Me gusta*.
b) (1,25 puntos) Si tiene menos de 20 000 *Me gusta*, calcular la probabilidad de que el tema tratado en ella haya sido sobre viajes.
~ Fotos por temas: probabilidad total y Bayes | bayes condicionada
> El árbol se abre por temas. Los datos hablan de «menos de 20 000», así que se calcula eso y luego el contrario.
## a)
- Menos de 20 000: $0.2*0.05+0.5*0.2+0.3*0.35=0.01+0.1+0.105=0.215$.
= $1-0.215=0.785$
## b)
- $P(V|M)=\frac{0.01}{0.215}$.
= $\approx0.0465$
! Dejar a la maternidad sin su 30 %: es «el resto».
# 1.23.7
En una estantería de una biblioteca hay ensayos, novelas y biografías. Tres de cada dieciséis libros de la estantería son ensayos. Las biografías junto con la tercera parte de los ensayos exceden en dos a las novelas. Si retiráramos la mitad de los ensayos y la quinta parte de las novelas quedarían ciento cinco libros. Calcule el número de libros de cada clase que hay en la estantería.
# 2.23.7
Sean el plano $\pi\equiv z=x$ y los puntos $A(0,-1,0)$ y $B(0,1,0)$ pertenecientes al plano $\pi$.
a) (1,25 puntos) Si los puntos $A$ y $B$ son vértices contiguos del cuadrado con vértices $\{A,B,C,D\}$ que se encuentra en el plano $\pi$, encuentre los posibles puntos $C$ y $D$.
b) (1,25 puntos) Si los puntos $A$ y $B$ son vértices opuestos de un cuadrado con vértices $\{A,B,C,D\}$ que se encuentra en el plano $\pi$, encuentre los puntos $C$ y $D$.
# 3.23.7
Sea la función
$$f(x)=\begin{cases}\dfrac{2x+1}x&\text{si }x<0\\x^2-4x+3&\text{si }x>=0\end{cases}$$
a) (0,75 puntos) Estudie la continuidad de $f(x)$ en $\mathbb{R}$.
b) (0,25 puntos) ¿Es $f(x)$ derivable en $x=0$? Justifique la respuesta.
c) (0,75 puntos) Calcule, si existen, las ecuaciones de sus asíntotas horizontales y verticales.
d) (0,75 puntos) Determine para $x\in(0,\infty)$ el punto de la gráfica de $f(x)$ en el que la pendiente de la recta tangente es nula y obtenga la ecuación de la recta tangente en dicho punto. En el punto obtenido, ¿alcanza $f(x)$ algún extremo relativo? En caso afirmativo, clasifíquelo.
# 5.5.3
En una comunidad autónoma tres de cada cinco alumnos de segundo de bachillerato están matriculados en la asignatura de Matemáticas II. Se eligen 6 alumnos al azar de entre todos los alumnos de segundo de bachillerato. Se pide:
a) (0,75 puntos) Calcular la probabilidad de que exactamente cuatro de ellos estén matriculados en Matemáticas II.
b) (0,75 puntos) Calcular la probabilidad de que alguno de ellos esté matriculado en Matemáticas II.
c) (1 punto) Si en un instituto hay matriculados en segundo de bachillerato 120 alumnos, calcular, aproximando la distribución binomial mediante una distribución normal, la probabilidad de que más de 60 de estos alumnos estén matriculados en Matemáticas II.
# 1.23.8
Se consideran las matrices reales
$$A=\M{1 -1 k;k 1 -1},\quad B=\M{1 1;1 -1;1 0}$$
a) (1 punto) Calcule para qué valores del parámetro $k$ tiene inversa la matriz $AB$. Calcule la matriz inversa de $AB$ para $k=1$.
b) (1 punto) Calcule $BA$ y discuta su rango en función del valor del parámetro real $k$.
c) (0,5 puntos) En el caso $k=1$, escriba un sistema incompatible de tres ecuaciones lineales con tres incógnitas cuya matriz de coeficientes sea $BA$.
# 2.23.8
Sean las rectas
$$r\equiv\begin{cases}x+y+2=0\\y-2z+1=0\end{cases},\quad s\equiv\begin{cases}x=2-2t\\y=5+2t\\z=t\end{cases}\ t\in\mathbb{R}$$
a) (1,5 puntos) Estudie la posición relativa de las rectas dadas y calcule la distancia entre ellas.
b) (0,5 puntos) Determine una ecuación del plano $\pi$ que contiene a las rectas $r$ y $s$.
c) (0,5 puntos) Sean $P$ y $Q$ los puntos de las rectas $r$ y $s$, respectivamente, que están contenidos en el plano de ecuación $z=0$. Calcular una ecuación de la recta que pasa por los puntos $P$ y $Q$.
# 3.23.8
Sea la función
$$f(x)=\begin{cases}x&\text{si }x<=0\\x\ln x&\text{si }x>0\end{cases}$$
a) (0,5 puntos) Estudie la continuidad y la derivabilidad de $f(x)$ en $x=0$.
b) (1 punto) Estudie los intervalos de crecimiento y de decrecimiento de $f(x)$, así como los máximos y mínimos relativos.
c) (1 punto) Calcule $\displaystyle\int_1^2f(x)\,dx$
# 4.6.5
Una empresa comercializa tres tipos de productos $A$, $B$ y $C$. Cuatro de cada siete productos son de tipo $A$, dos de cada siete productos son de tipo $B$ y el resto lo son de tipo $C$. A la exportación se destina un 40 % de los productos tipo $A$, un 60 % de los productos tipo $B$ y un 20 % de los productos tipo $C$. Elegido un producto al azar, se pide:
a) (1,25 puntos) Calcular la probabilidad de que el producto sea destinado a la exportación.
b) (1,25 puntos) Calcular la probabilidad de que sea del tipo $C$ sabiendo que el producto es destinado a la exportación.
# 1.23.1
En una academia de idiomas se imparten clases de inglés, francés y alemán. Cada alumno está matriculado en un único idioma. El número de alumnos matriculados en inglés representa el 60 % del total de alumnos de la academia. Si diez alumnos de francés se hubiesen matriculado en alemán, ambos idiomas tendrían el mismo número de alumnos. Además, la cuarta parte de los alumnos de inglés excede en ocho al doble de la diferencia entre los alumnos matriculados en francés y alemán. Calcule el número de alumnos matriculados en cada idioma.
# 1.23.2
Sean las matrices $A=\M{0 1 a;1 0 a;a 1 0}$ y $B=\M{3;-1;-2}$. Se pide:
a) (0,5 puntos) Calcular los valores de $a$ para los que la matriz $A$ no tiene inversa.
b) (1 punto) Para $a=1$, calcular la inversa de la matriz $A$.
c) (1 punto) Para $a=2$, resolver el sistema $A\M{x;y;z}=B$.
# 2.23.1
Una sonda planetaria se lanza desde el punto $P(1,0,2)$ y sigue una trayectoria rectilínea que pasa por el punto $Q(3,1,0)$ antes de impactar en una zona plana de la superficie del planeta, que tiene por ecuación $\pi\equiv2x-y+2z+5=0$. Se pide:
a) (1,5 puntos) Calcular las coordenadas del punto de impacto y el coseno del ángulo entre la trayectoria de la sonda y el vector normal al plano $\pi$.
b) (1 punto) Sabiendo que la alarma de proximidad se dispara antes de llegar a la superficie cuando la distancia al planeta es 1, determinar en qué punto estará la sonda al sonar la alarma.
# 3.23.1
Sea la función
$$f(x)=\begin{cases}1-\dfrac{\sin x}x&\text{si }x<0\\xe^{4-x^2}&\text{si }x>=0\end{cases}$$
a) (0,75 puntos) Estudie la continuidad y la derivabilidad de $f$ en $x=0$.
b) (1 punto) Determine los extremos relativos de $f(x)$ en $(0,\infty)$.
c) (0,75 puntos) Calcule $\displaystyle\int_0^2f(x)\,dx$
# 4.6.1
Una urna contiene 7 bolas blancas y 12 bolas negras. Se extrae al azar una bola de la urna y se sustituye por dos del otro color. A continuación, se extrae una segunda bola de la urna. Se pide:
a) (1 punto) Calcular la probabilidad de que la segunda bola extraída sea blanca.
b) (0,75 puntos) Calcular la probabilidad de que la segunda bola extraída sea de distinto color que la primera.
c) (0,75 puntos) Calcular la probabilidad de que la primera bola extraída haya sido negra, sabiendo que la segunda bola fue blanca.
# 2.23.2
Dados los planos $\pi_1\equiv x-2y+3z=6$ y $\pi_2\equiv3x-z=2$ y el punto $A(1,7,1)$, se pide:
a) (0,5 puntos) Comprobar que $\pi_1$ y $\pi_2$ son perpendiculares.
b) (1 punto) Calcular el volumen de un cubo que tenga una cara en el plano $\pi_1$, otra cara en el plano $\pi_2$, y un vértice en el punto $A$.
c) (1 punto) Calcular el punto simétrico de $A$ respecto de $\pi_1$.
# 3.23.2
Sea $f(x)=x+x^2$, se pide:
a) (1 punto) Hallar el área de la región acotada que está limitada por la gráfica de $f$ y la recta $y=2x$.
b) (1,5 puntos) Una partícula en movimiento parte del origen y sigue la trayectoria determinada por la gráfica de $f$. En el punto $(1,f(1))$ la partícula sale despedida en la dirección de la recta tangente. Determinar en qué punto choca con la recta vertical $x=2$.
# 4.6.2
Dos características genéticas $A$ y $B$ aparecen en una especie animal con probabilidades respectivas de 0,2 y 0,3. Sabiendo que la aparición de una de ellas es independiente de la aparición de la otra, se pide calcular:
a) (0,5 puntos) La probabilidad de que un individuo elegido al azar presente ambas características.
b) (0,5 puntos) La probabilidad de que no presente ninguna de ellas.
c) (0,75 puntos) La probabilidad de que presente solamente una de ellas.
d) (0,75 puntos) La probabilidad de que, si elegimos al azar 10 individuos, exactamente 3 de ellos presenten la característica $A$.
# 1.23.3
Dado el siguiente sistema de ecuaciones lineales dependientes del parámetro real $m$:
$$\begin{cases}x-2my+z=1\\mx+2y-z=-1\\x-y+z=1\end{cases}$$
a) (2 puntos) Discuta el sistema en función de los valores de $m$.
b) (0,5 puntos) Resuelva el sistema para $m=\dfrac12$.
# 2.23.3
Con un dispositivo láser situado en el punto $P(1,1,1)$ se ha podido seguir la trayectoria de una partícula que se desplaza sobre la recta de ecuaciones $r\equiv\begin{cases}2x-y=10\\x-z=-90\end{cases}$
a) (0,5 puntos) Calcule un vector director de $r$ y la posición de la partícula cuando su trayectoria incide con el plano $z=0$.
b) (1,25 puntos) Calcule la posición más próxima de la partícula al dispositivo láser.
c) (0,75 puntos) Determine el ángulo entre el plano de ecuación $x+y=2$ y la recta $r$.
# 3.23.3
Sea la función
$$f(x)=\begin{cases}x^3e^{-1/x^2}&\text{si }x\neq0\\0&\text{si }x=0\end{cases}$$
a) (1 punto) Estudie la continuidad y derivabilidad de $f(x)$ en $x=0$.
b) (0,5 puntos) Estudie si $f(x)$ presenta algún tipo de simetría par o impar.
c) (1 punto) Calcule la siguiente integral: $\displaystyle\int_1^2\frac{f(x)}{x^6}\,dx$.
# 5.5.1
Según el Instituto Nacional de Estadística, durante el último trimestre de 2020, el porcentaje de mujeres que pertenecía al conjunto de Consejos de Administración de las empresas que componen el Ibex-35 fue del 27,7 %.
Se reunieron 10 de estos consejeros.
a) (0,75 puntos) Halle la probabilidad de que la mitad fueran mujeres.
b) (0,75 puntos) Calcule la probabilidad de que hubiese al menos un hombre.
c) (1 punto) Determine, aproximando mediante una distribución normal, la probabilidad de que en un congreso de doscientos consejeros de estas empresas hubiera como mínimo un 35 % de representación femenina.
# 1.23.4
Tres primos, Pablo, Alejandro y Alicia, se van a repartir un premio de 9450 euros de forma directamente proporcional a sus edades. La suma de las edades de Pablo y Alejandro excede en tres años al doble de la edad de Alicia. Además, la edad de los tres primos juntos es de 45 años. Sabiendo que en el reparto del premio la diferencia entre lo que recibe Pablo y lo que recibe Alicia es de 420 euros, calcule las edades de los tres primos y el dinero que recibe cada uno por el premio.
# 2.23.4
Sean el plano $\pi\equiv x+y+z=1$, la recta $r_1\equiv\begin{cases}x=1+\lambda\\y=1-\lambda\\z=-1\end{cases},\ \lambda\in\mathbb{R}$ y el punto $P(0,1,0)$.
a) (0,5 puntos) Verifique que la recta $r_1$ está contenida en el plano $\pi$ y que el punto $P$ pertenece al mismo plano.
b) (0,75 puntos) Halle una ecuación de la recta contenida en el plano $\pi$ que pase por $P$ y sea perpendicular a $r_1$.
c) (1,25 puntos) Calcule una ecuación de la recta, $r_2$, que pase por $P$ y sea paralela a $r_1$. Halle el área de un cuadrado que tenga dos de sus lados sobre las rectas $r_1$ y $r_2$.
# 3.23.4
Sea
$$f(x)=\frac x{x^2+1}$$
a) (0,5 puntos) Compruebe si $f(x)$ verifica las hipótesis del Teorema de Bolzano en el intervalo $[-1,1]$.
b) (1 punto) Calcule y clasifique los extremos relativos de $f(x)$ en $\mathbb{R}$.
c) (1 punto) Determine el área comprendida entre la gráfica de la función $f(x)$ y el eje $OX$ en el intervalo $[-1,1]$.
# 4.6.3
De una cesta con 6 sombreros blancos y 3 negros se elige uno al azar. Si el sombrero es blanco, se toma, al azar, un pañuelo de un cajón que contiene 2 blancos, 2 negros y 5 con cuadros blancos y negros. Si el sombrero es negro, se elige, al azar, un pañuelo de otro cajón que contiene 2 pañuelos blancos, 4 negros y 4 con cuadros blancos y negros. Se pide:
a) (1 punto) Calcular la probabilidad de que en el pañuelo aparezca algún color que no sea el del sombrero.
b) (0,5 puntos) Calcular la probabilidad de que en al menos uno de los complementos (sombrero o pañuelo) aparezca el color negro.
c) (1 punto) Calcular la probabilidad de que el sombrero haya sido negro, sabiendo que el pañuelo ha sido de cuadros.
`);
