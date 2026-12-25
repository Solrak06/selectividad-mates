PAU('cs', String.raw`
# 4.3.1
Un producto se compone de la mezcla de otros dos $A$ y $B$. Se tienen 500 kg de $A$ y 500 kg de $B$. En la mezcla, el peso de $B$ debe ser menor o igual que 1,5 veces el de $A$. Para satisfacer la demanda, la producción debe ser mayor o igual a 600 kg. Sabiendo que cada kg de $A$ cuesta 5 euros y cada kg de $B$ cuesta 4 euros, calcular los kg de $A$ y $B$ que deben emplearse para hacer una mezcla de coste mínimo, que cumpla los requisitos anteriores. Obtener dicho coste mínimo.
~ Mezclar gastando poco | pl planteamiento
> $B$ es más barato: se pone todo el que deja la proporción, y se fabrica lo mínimo.
- $x$, $y$: kilos de $A$ y de $B$. $x<=500$, $y<=500$, $y<=1.5x$, $x+y>=600$, $x>=0$, $y>=0$. Coste: $5x+4y$.
- Recinto de vértices $(240,360)$, $(500,100)$, $(500,500)$ y $(333.33,500)$.
- El coste es, en ese orden, 2640, 2900, 4500 y unos 3667.
= 240 kg de $A$ y 360 kg de $B$, con un coste de 2640 €.
! Escribir la proporción al revés, $x<=1.5y$.
%op 240,360 0-5*x-4*y
# 4.3.2
Calcular la integral definida
$$\int_{-1}^1(|x|+x+1)\,dx$$
**Nota.** La notación $|x|$ representa el valor absoluto de $x$.
~ Abrir el valor absoluto | definida
> Antes de 0, $|x|=-x$ y se va con la $x$; después de 0, $|x|=x$ y se suman.
- Si $x<0$, la función es $-x+x+1=1$. Si $x>=0$, es $2x+1$.
- $\int_{-1}^01\,dx=1$ e $\int_0^1(2x+1)\,dx=\left[x^2+x\right]_0^1=2$.
= 3
! Integrar $|x|$ como si fuera $x$ en los dos trozos.
%f 0 | abs(x)+x+1 | | -1.6 1.6 -.5 4
# 4.3.3
Dos expertos, $E_1$ y $E_2$, realizan peritaciones para una cierta compañía de seguros. La probabilidad de que una peritación haya sido realizada por $E_1$ es 0,55 y por $E_2$ es 0,45. Si una peritación ha sido realizada por $E_1$, la probabilidad de que dé lugar a indemnización es 0,98 y si ha sido realizada por $E_2$, la probabilidad de que dé lugar al pago de una indemnización es 0,90. Un siniestro ha supuesto a la compañía el pago de una indemnización. Hallar la probabilidad de que la peritación haya sido realizada por $E_2$.
~ Dos peritos | bayes condicionada
> El pago ya se sabe: primero cuánto se paga en total y luego qué parte viene de $E_2$.
- Se paga: $0.55*0.98+0.45*0.90=0.539+0.405=0.944$.
- $P(E_2|\text{se paga})=\frac{0.405}{0.944}$.
= $0.4290$
! Contestar 0,405, que es la probabilidad de las dos cosas a la vez.
# 4.3.4
En un servicio de atención al cliente, el tiempo de espera hasta recibir atención es una variable normal de media 10 minutos y desviación típica 2 minutos. Se toman muestras aleatorias del tiempo de espera de los clientes que llegan en un día concreto. Se pide:
a) ¿Cuál es la probabilidad de que el tiempo medio de espera de una muestra de 25 clientes no supere los 9 minutos?
b) ¿Cuál es la distribución de la media muestral, si se toman muestras aleatorias de 64 clientes? Especificar sus parámetros.
~ Esperar menos de nueve minutos | media-muestral
> La media de 25 esperas se mueve cinco veces menos que una sola espera.
## a)
- $\frac2{\sqrt{25}}=0.4$ y $\frac{9-10}{0.4}=-2.5$. $1-0.9938$.
= $0.0062$
## b)
- $\frac2{\sqrt{64}}=0.25$.
= Normal de media 10 minutos y desviación típica 0,25 minutos: $N(10;\,0.25)$
! Tipificar con 2, como si fuera un solo cliente.
# 4.4.1
Hallar todas las matrices
$$X=\M{a 0;b c};\quad a,b,c\in\mathbb R$$
que satisfacen la ecuación matricial
$$X^2=2X$$
~ Cuatro casos que mirar | matrices ecmatriciales
> Se iguala elemento a elemento: la diagonal da $a$ y $c$, y la esquina dice qué pasa con $b$.
- $X^2=\M{a^2 0;b(a+c) c^2}$ y $2X=\M{2a 0;2b 2c}$.
- $a^2=2a$ y $c^2=2c$: cada una vale 0 o 2. Y $b(a+c-2)=0$.
- Si $a=c$, $a+c$ es 0 o 4, y $b=0$. Si $a\neq c$, $a+c=2$ y $b$ es libre.
= $\M{0 0;0 0}$, $\M{2 0;0 2}$, $\M{2 0;b 0}$ y $\M{0 0;b 2}$, con $b$ cualquiera
! Dividir entre $X$ y quedarse solo con $X=2I$.
# 4.4.2
Se considera la función real de variable real definida por
$$f(x)=\sqrt{\frac{x^2-4}{x^2-1}}$$
a) Determinar su dominio de definición.
b) Obtener sus asíntotas.
~ Una raíz con huecos | funciones limites
> Hace falta que el cociente no sea negativo, y que el denominador no sea 0.
## a)
- El numerador se anula en $\pm2$ y el denominador en $\pm1$. El cociente es positivo si $|x|>2$ o $|x|<1$, y negativo entre 1 y 2.
= $(-\infty,-2]\cup(-1,1)\cup[2,+\infty)$
## b)
- $\lim_{x->1^-}f(x)=+\infty$ y $\lim_{x->-1^+}f(x)=+\infty$. Por el otro lado la función no existe.
- En el infinito, el cociente tiende a 1.
= Verticales $x=1$ y $x=-1$; horizontal $y=1$.
! Pedir numerador y denominador positivos: también valen los dos negativos.
%f 1 | sqrt((x^2-4)/(x^2-1)) ; -9 ; -2 & sqrt((x^2-4)/(x^2-1)) ; -0.995 ; 0.995 & sqrt((x^2-4)/(x^2-1)) ; 2 ; 9 | 1 | -7 7 -.8 7
# 4.4.3
En una empresa se producen dos tipos de bombillas: halógenas y de bajo consumo, en una proporción de 3 a 4, respectivamente. La probabilidad de que una bombilla halógena sea defectuosa es 0,02 y de que una de bajo consumo sea defectuosa es 0,09. Se escoge al azar una bombilla y resulta no defectuosa, ¿cuál es la probabilidad de que sea halógena?
~ De 3 a 4 no es 3 de 4 | bayes condicionada
> De cada 7 bombillas, 3 son halógenas y 4 de bajo consumo.
- No defectuosa: $\frac37*0.98+\frac47*0.91=\frac{2.94+3.64}7=0.94$.
- $P(\text{halógena}|\text{no defectuosa})=\frac{2.94}{6.58}$.
= $\frac{21}{47}\approx0.4468$
! Usar $\frac34$ y $\frac14$.
# 4.4.4
El precio de ciertos electrodomésticos puede considerarse como una variable aleatoria con distribución normal de desviación típica 100 euros. Los precios en euros correspondientes a una muestra de 9 de estos electrodomésticos son
$$255\quad85\quad120\quad290\quad80\quad80\quad275\quad290\quad135$$
a) Construir un intervalo de confianza al 98 % para la media poblacional.
b) Hallar el tamaño mínimo que debe tener la muestra, para que con un nivel de confianza del 99 %, el error de estimación del precio no supere los 50 euros
~ Nueve precios | intervalos tamano
> El nivel cambia de un apartado a otro: 2,33 para el 98 % y 2,575 para el 99 %.
## a)
- $\overline x=\frac{1610}9\approx178.89$. $E=2.33*\frac{100}3\approx77.67$.
= $(101.22;\,256.56)$ euros
## b)
- $2.575*\frac{100}{\sqrt n}<=50$: $\sqrt n>=5.15$ y $n>=26.52$.
= 27 electrodomésticos
! Usar 2,33 también en b).
# 4.1.1
Se considera el siguiente sistema lineal de ecuaciones, dependiente del parámetro $m$:
$$\begin{cases}2x+y-z=2\\x+y+2z=5\\-x+(m+2)z=3\end{cases}$$
a) Discutir el sistema para los distintos valores de $m$.
b) Resolver el sistema para $m=3$.
~ Quitar la $y$ restando | discusion sistemas
> La tercera ecuación no lleva $y$: si se restan las dos primeras, queda otra que tampoco la lleva.
## a)
- $|A|=m-1$.
- $m=1$: primera menos segunda, $x-3z=-3$; la tercera es $-x+3z=3$, la misma cambiada de signo.
= Determinado si $m\neq1$; indeterminado si $m=1$.
## b)
- $m=3$: $x-3z=-3$ y $-x+5z=3$. Sumando, $2z=0$.
= $x=-3$, $y=8$, $z=0$
! Escribir la tercera ecuación con una $y$ que no tiene.
# 4.1.2
Se considera la función real de variable real definida por
$$f(x)=x+\frac1x\quad x\neq0$$
a) Hallar las coordenadas de sus máximos y mínimos relativos.
b) Determinar los intervalos de concavidad y convexidad.
c) Esbozar la gráfica de $f(x)$.
~ El mínimo está más alto que el máximo | monotonia curvatura representacion
> Son dos ramas separadas por $x=0$: cada una tiene su extremo.
## a)
- $f'(x)=1-\frac1{x^2}=0$ en $\pm1$. $f''(x)=\frac2{x^3}$, positiva en 1 y negativa en $-1$.
= Mínimo relativo en $(1,2)$ y máximo relativo en $(-1,-2)$.
## b)
- $f''$ tiene el signo de $x$ y nunca es 0.
= Curvada hacia abajo en $(-\infty,0)$ y hacia arriba en $(0,+\infty)$.
## c)
- Asíntotas: $x=0$ y la oblicua $y=x$. No corta a los ejes.
= Dos ramas simétricas respecto al origen: una por encima de $y=x$, a la derecha, y otra por debajo, a la izquierda.
! Poner un punto de inflexión en $x=0$, donde no hay función.
%f 2 | x+1/x | x | -5 5 -6 6
# 4.1.3
Un rosal no está en buen estado y, por tanto, si se riega tiene la misma probabilidad de mantenerse que de secarse. La probabilidad de que se mantenga si no se riega es de 0,25. La probabilidad de no regar el rosal es de 2/3. Si el rosal se ha secado, ¿cuál es la probabilidad de no haberlo regado?
~ El rosal seco | bayes condicionada
> Dan la probabilidad de que se mantenga; la pregunta es sobre un rosal seco: hay que pasar a la contraria.
- Se seca: $\frac13*0.5+\frac23*0.75=\frac16+\frac12=\frac23$.
- $P(\text{no regado}|\text{seco})=\frac{1/2}{2/3}$.
= $\frac34=0.75$
! Usar 0,25 con el rosal seco.
# 4.1.4
Se supone que los ingresos diarios en una empresa siguen una distribución normal con media 400 euros y desviación típica 250 euros.
a) ¿Cómo se distribuye la media muestral, para muestras de tamaño $n$?
b) Se dispone de una muestra aleatoria de 25 observaciones. Calcular la probabilidad de que el promedio de ingresos esté entre 350 y 450 euros.
~ El promedio de 25 días | media-muestral
> a) es la regla general; b) la aplica con $n=25$.
## a)
- La media es la misma y la desviación se divide entre $\sqrt n$.
= $N\left(400;\,\frac{250}{\sqrt n}\right)$
## b)
- $\frac{250}5=50$: $P(-1<Z<1)=2*0.8413-1$.
= $0.6826$
! Dividir 250 entre 25.
# 4.2.1
Un centro dedicado a la enseñanza personalizada de idiomas tiene dos cursos, uno básico y otro avanzado, para los que dedica distintos recursos. Esta planificación hace que pueda atender entre 20 y 65 estudiantes del curso básico y entre 20 y 40 estudiantes del curso avanzado. El número máximo de estudiantes que en total puede atender es 100. Los beneficios que obtiene por cada estudiante en el curso básico se estiman en 145 euros y en 150 euros por cada estudiante del curso avanzado. Hallar qué número de estudiantes de cada curso proporciona el máximo beneficio.
~ Curso básico y avanzado | pl planteamiento
> No caben los dos máximos a la vez, $65+40=105$: hay que elegir a quién se deja fuera.
- $x$, $y$: estudiantes del básico y del avanzado. $20<=x<=65$, $20<=y<=40$, $x+y<=100$. Beneficio: $145x+150y$.
- Recinto de vértices $(20,20)$, $(65,20)$, $(65,35)$, $(60,40)$ y $(20,40)$.
- El beneficio es, en ese orden, 5900, 12425, 14675, 14700 y 8900.
= 60 estudiantes del básico y 40 del avanzado (beneficio de 14700 €).
! Mirar solo $(65,35)$, que gana casi lo mismo.
%op 60,40 145*x+150*y
# 4.2.2
Para cada valor de $a$ se considera la función
$$f(x)=2x+ax^2-4\ln x$$
a) Calcular el valor del parámetro real $a$ sabiendo que la función tiene un extremo relativo en el punto de abscisa $x=1$. Clasificar el extremo.
b) Estudiar los intervalos de crecimiento y decrecimiento para $a=3$.
c) Hallar las asíntotas.
**Observación.** La notación $\ln$ representa logaritmo neperiano.
~ Un extremo que fija la letra | derivadas monotonia limites
> El logaritmo obliga a que $x>0$: ni en los intervalos ni en los límites hay nada a la izquierda de 0.
## a)
- $f'(x)=2+2ax-\frac4x$ y $f'(1)=2a-2=0$. $f''(1)=2a+4=6>0$.
= $a=1$; es un mínimo.
## b)
- $f'(x)=\frac{6x^2+2x-4}x=0$: $x=\frac23$ (la otra, $x=-1$, no está en el dominio).
= Decrece en $\left(0,\frac23\right)$ y crece en $\left(\frac23,+\infty\right)$.
## c)
- $\lim_{x->0^+}f(x)=+\infty$, porque $-4\ln x->+\infty$.
- $\frac{f(x)}x$ tiende a infinito si $a\neq0$; si $a=0$, tiende a 2, pero $f(x)-2x=-4\ln x$ no tiene límite finito.
= Solo la vertical $x=0$, para cualquier $a$.
! Dar un intervalo que empiece en $-\infty$.
%f 1 | 2*x+3*x^2-4*ln(x) ; 0.02 ; 9 | | -.4 2.6 -2 16
# 4.2.3
Sobre los sucesos $A$ y $B$ se conocen las siguientes probabilidades:
$$P(A)=0.7,\quad P(B)=0.5\quad P(A\cap B)=0.45$$
Calcular:
a) $P(B|A)$
b) $P(A^c\cap B^c)$
**Nota.** $A^c$ representa el suceso complementario de $A$.
~ Ni uno ni otro | condicionada sucesos
> «Ni $A$ ni $B$» es lo contrario de «alguno de los dos».
## a)
- $\frac{0.45}{0.7}$.
= $\frac9{14}\approx0.6429$
## b)
- $P(A\cup B)=0.7+0.5-0.45=0.75$.
= $1-0.75=0.25$
! Multiplicar $0.3*0.5$: no son independientes.
# 4.2.4
El salario de los trabajadores de una ciudad sigue una distribución normal con desviación típica 15 euros. Se quiere calcular un intervalo de confianza para el salario medio, con un nivel de confianza del 95 %. Determinar cuál es el tamaño mínimo de la muestra que se necesitaría recoger para que el intervalo de confianza tenga una amplitud de 6 euros.
~ La amplitud es el doble | tamano intervalos
> El intervalo va de $\overline x-E$ a $\overline x+E$: mide $2E$, así que $E=3$.
- $1.96*\frac{15}{\sqrt n}<=3$: $\sqrt n>=9.8$ y $n>=96.04$.
= 97 trabajadores
! Poner 6 como error.
# 4.5.1
Se considera el sistema lineal de ecuaciones dependiente del parámetro real $m$:
$$\begin{cases}mx+y-3z=5\\-x+y+z=-4\\x+my-mz=1\end{cases}$$
a) Discútase el sistema según los diferentes valores del parámetro $m$.
b) Resuélvase el sistema para $m=2$.
~ Resolver el caso especial | discusion sistemas
> El valor de b) es uno de los que anulan el determinante: habrá infinitas soluciones, no una.
## a)
- $|A|=-2m^2+2m+4=-2(m-2)(m+1)$.
- $m=2$: la tercera es la suma de las otras dos.
- $m=-1$: segunda más tercera, $2z=-3$; primera más tercera, $-2z=6$.
= Determinado si $m\neq2$ y $m\neq-1$; indeterminado si $m=2$; incompatible si $m=-1$.
## b)
- Primera menos segunda: $3x-4z=9$. Con $z=3\lambda$, $x=3+4\lambda$, e $y=x-z-4$.
= $x=3+4\lambda$, $y=-1+\lambda$, $z=3\lambda$
! Dar una sola solución en b).
# 4.5.2
Se considera la función real de variable real definida por
$$f(x)=\frac{x^3}a-ax^2+5x+10,\quad a\neq0$$
a) Obtener los valores de $a$ para los cuales la función $f(x)$ tiene un máximo en $x=1$.
b) Calcular los extremos relativos de $f(x)$ para $a=3$ y representar la función.
~ Dos valores y los dos valen | derivadas monotonia representacion
> $f'(1)=0$ da los candidatos; la segunda derivada dice si de verdad son máximos.
## a)
- $f'(x)=\frac{3x^2}a-2ax+5$ y $f'(1)=0$: $2a^2-5a-3=0$, $a=3$ o $a=-\frac12$.
- $f''(1)=\frac6a-2a$: $-4$ si $a=3$ y $-11$ si $a=-\frac12$. En los dos hay máximo.
= $a=3$ y $a=-\frac12$
## b)
- $f'(x)=x^2-6x+5=0$ en 1 y 5. $f(1)=\frac{37}3$ y $f(5)=\frac53$.
- Corta al eje $OY$ en $(0,10)$ y tiene una inflexión en $(3,7)$.
= Máximo relativo en $\left(1,\frac{37}3\right)$ y mínimo relativo en $\left(5,\frac53\right)$: sube, baja entre 1 y 5 y vuelve a subir.
! Descartar $a=-\frac12$ por ser negativo.
%f 1 | x^3/3-3*x^2+5*x+10 | | -2.5 8 -4 17
# 4.5.3
Una cierta instalación de seguridad tiene instalados dos indicadores. Ante una emergencia los indicadores se activan de forma independiente. La probabilidad de que se active el primer indicador es 0,95 y de que se active el segundo es 0,90.
a) Hallar la probabilidad de que ante una emergencia se active sólo uno de los indicadores.
b) Hallar la probabilidad de que ante una emergencia se active al menos uno de los indicadores.
~ Dos alarmas independientes | sucesos condicionada
> «Solo uno» son dos caminos; «al menos uno», todo menos que fallen los dos.
## a)
- $0.95*0.10+0.05*0.90=0.095+0.045$.
= $0.14$
## b)
- Fallan los dos: $0.05*0.10=0.005$.
= $1-0.005=0.995$
! Contar en a) solo el caso del primer indicador.
# 4.5.4
Una muestra aleatoria de 9 tarrinas de helado proporciona los siguientes pesos en gramos 88, 90, 90, 86, 87, 88, 91, 92, 89.
Hallar un intervalo de confianza al 95 % para la media de la población, sabiendo que el peso de las tarrinas tiene una distribución normal con una desviación típica de 1,8 gramos.
~ Nueve tarrinas de helado | intervalos
> Se suman las diferencias con 90: $-2,0,0,-4,-3,-2,1,2,-1$ dan $-9$, y la media es 89.
- $\overline x=89$. $E=1.96*\frac{1.8}3=1.176$.
= $(87.82;\,90.18)$ gramos
! Dividir 1,8 entre 9.
# 4.6.1
Un establecimiento de prendas deportivas tiene almacenados 1600 bañadores, 1000 gafas de baño y 800 gorros de baño. Se quiere incentivar la compra de estos productos mediante la oferta de dos tipos de lotes: el lote $A$, que produce un beneficio de 8 euros, formado por un bañador, un gorro y unas gafas, y el lote $B$ que produce un beneficio de 10 euros y está formado por dos bañadores y unas gafas. Sabiendo que la publicidad de esta oferta tendrá un coste de 1500 euros a deducir de los beneficios, se pide calcular el número de lotes $A$ y $B$ que harán máximo el beneficio y a cuánto asciende éste.
~ Lotes de playa | pl planteamiento
> Los 1500 € se pagan igual, se vendan los lotes que se vendan: no cambian dónde está el máximo.
- $x$, $y$: lotes $A$ y $B$. Bañadores: $x+2y<=1600$. Gafas: $x+y<=1000$. Gorros: $x<=800$. $x>=0$, $y>=0$. Beneficio: $8x+10y-1500$.
- Recinto de vértices $(0,0)$, $(800,0)$, $(800,200)$, $(400,600)$ y $(0,800)$.
- El beneficio es, en ese orden, $-1500$, 4900, 6900, 7700 y 6500.
= 400 lotes $A$ y 600 lotes $B$, con un beneficio de 7700 €.
! Dar 9200 € sin restar la publicidad.
%op 400,600 8*x+10*y-1500
# 4.6.2
Sean las funciones
$$f(x)=x^2-2x-8;\quad g(x)=-\frac{x^2}2+x+4$$
a) Calcular $\displaystyle\lim_{x->4}\frac{f(x)}{g(x)}$
b) Calcular el área del recinto acotado limitado por las curvas $f(x)$ y $g(x)$.
~ Una es la otra, dada la vuelta | limites areas
> $g(x)=-\frac12f(x)$: se ve sacando factor común, y resuelve casi todo el problema.
## a)
- Es $\frac00$. $f(x)=(x-4)(x+2)$ y $g(x)=-\frac12(x-4)(x+2)$: se simplifica.
= $-2$
## b)
- Se cortan donde las dos son 0: $x=-2$ y $x=4$. $g$ va por encima.
- $\int_{-2}^4\left(12+3x-\frac{3x^2}2\right)dx=\left[12x+\frac{3x^2}2-\frac{x^3}2\right]_{-2}^4=40+14$.
= 54 u²
! Decir que $\frac00$ vale 1.
%f 1 | 4+x-x^2/2 | x^2-2*x-8 | -4 6 -10 7
%area 1 -2 4 54
# 4.6.3
En una población, el 40 % son hombres y el 60 % mujeres. En esa población el 80 % de los hombres y el 20 % de las mujeres son aficionados al fútbol.
a) Calcular la probabilidad de que una persona elegida al azar sea aficionada al fútbol.
b) Elegida al azar una persona resulta ser aficionada al fútbol, ¿cuál es la probabilidad de que sea mujer?
~ Afición al fútbol | bayes condicionada
> De cada 100 personas, 32 son hombres aficionados y 12 son mujeres aficionadas.
## a)
- $0.4*0.8+0.6*0.2=0.32+0.12$.
= $0.44$
## b)
- $\frac{0.12}{0.44}$.
= $\frac3{11}\approx0.2727$
! Contestar 0,2 en b).
# 4.6.4
Calcular el tamaño mínimo que debe de tener una muestra aleatoria para garantizar que, en la estimación de la media de una población normal con varianza igual a 60, al 90 % de confianza, el error de estimación cometido no sea superior a 3 unidades.
~ Varianza no es desviación | tamano
> La varianza es el cuadrado de la desviación típica: $\sigma^2=60$ y $\sigma=\sqrt{60}$.
- $1.645*\frac{\sqrt{60}}{\sqrt n}<=3$: $n>=\frac{1.645^2*60}9\approx18.04$.
= 19
! Usar $\sigma=60$, o redondear a 18.
`);
