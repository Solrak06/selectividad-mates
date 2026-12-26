/* Sesiones de Matemáticas, Geometría. Formato en js/materias.js; los apuntes completos están en geometria.js. */
window.SESIONES = window.SESIONES || {};
window.leerTemas(String.raw`
# vectores | Vectores en el espacio
idea: Un vector es una instrucción de viaje: cuánto te mueves en cada dirección, salgas de donde salgas.
## Tres números, tres movimientos
% esp 4 | vec 3 0 0 avanza 3 | vec 0 2 0 3 0 0 a un lado, 2 | vec 0 0 3 3 2 0 sube 3 | vec 3 2 3 $\vec v=(3,2,3)$
- Para llegar a cualquier punto del espacio haces tres movimientos. Primero, en la dirección de $x$. ^1
- Después, en la de $y$. ^2
- Y por último subes en $z$. ^3
- El vector es el atajo: va directo del principio al final. ^4
## De un punto a otro
% esp 4 | punto 1 1 0 $A(1,1,0)$ | punto 3 2 3 $B(3,2,3)$ | vec 2 1 3 1 1 0 $\overrightarrow{AB}$ :: Final menos inicial: $(3-1,\;2-1,\;3-0)=(2,1,3)$
- Tienes un punto de salida $A$ y uno de llegada $B$. ^2
- El vector $\overrightarrow{AB}$ se calcula restando: **final menos inicial**. ^3
= De A a B: $\overrightarrow{AB}=B-A$
## Cuánto mide
% resuelve \vec v=(2,-1,2) => |\vec v|=\sqrt{2^2+(-1)^2+2^2} :: eleva cada número al cuadrado y suma => |\vec v|=\sqrt{9} => |\vec v|=3
- Es Pitágoras con tres números. ^0
- Cada uno al cuadrado: el signo menos desaparece. ^1
- Suma y saca la raíz. Eso es su **módulo**. ^3
## El punto medio
% esp 4 | punto -2 0 1 $A$ & punto 2 2 3 $B$ | une -2 0 1 2 2 3 | punto 0 1 2 $M$ :: La media de cada coordenada: $\left(\frac{-2+2}{2},\frac{0+2}{2},\frac{1+3}{2}\right)=(0,1,2)$
- El punto que está justo en medio de $A$ y $B$ es su media. ^2
- Coordenada a coordenada: suma y divide entre 2. ^3
= Punto medio: $M=\dfrac{A+B}{2}$
pre: ¿Cuál es el punto medio de $(2,0,4)$ y $(6,2,0)$? | $(4,1,2)$ => Sumas y divides entre 2, coordenada a coordenada. | $(8,2,4)$ => Falta dividir entre 2. | $(4,2,-4)$ => Es el vector que va de uno a otro.
## ¿Van en la misma dirección?
% esp 4 | vec 1 1 1 0 0 0 $\vec u$ | vec 2 2 2 0 -2 -1 $2\vec u$ :: Proporcionales: misma dirección | vec 2 -2 1 $\vec w$ :: No es múltiplo de $\vec u$: otra dirección
- Si un vector es otro multiplicado por un número, van en la misma dirección: son **proporcionales** o dependientes. ^2
- Si no lo es, apuntan a sitios distintos: son independientes. ^3
## Tres vectores y una base
% esp 4 | vec 3 0 0 $\vec u$ & vec 0 3 0 $\vec v$ & plano 0 0 1 0 :: Dos direcciones marcan un plano | vec 2 2 0 $\vec w$ :: Si el tercero cae en el plano, determinante 0 | ! vec 3 0 0 $\vec u$ & vec 0 3 0 $\vec v$ & vec 0 0 3 $\vec w$ :: Si sale del plano, forman una base
- Con dos vectores independientes solo te mueves por un plano. ^1
- Si el tercero está en ese plano, no aporta nada: el determinante de los tres es 0. ^2
- Si se sale, ya puedes llegar a cualquier sitio. Eso es una **base**. ^3
parejas: ¿Cómo se comprueba? | Tres puntos alineados = $\overrightarrow{AB}$ y $\overrightarrow{AC}$ proporcionales ; Cuatro puntos en un plano = $\det(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD})=0$ ; Tres vectores forman base = su determinante no es 0 ; Vector de módulo 1 = se divide entre su módulo
guia: ¿Están alineados $A(1,1,0)$, $B(2,2,1)$ y $C(4,4,3)$?
ver: esp 5 | punto 1 1 0 $A$ & punto 2 2 1 $B$ & punto 4 4 3 $C$ | vec 1 1 1 1 1 0 $\overrightarrow{AB}$ | vec 3 3 3 1 1 0 $\overrightarrow{AC}$ | recta 1 1 0 1 1 1 ^1
paso: ¿Cuánto vale $\overrightarrow{AB}$? | $(1,1,1)$ => Final menos inicial: $B-A$. | $(-1,-1,-1)$ => Ese es $\overrightarrow{BA}$. | $(3,3,1)$ => Has sumado en vez de restar.
paso: ¿Cuánto vale $\overrightarrow{AC}$? | $(3,3,3)$ => $C-A$. | $(2,2,2)$ => Ese es $\overrightarrow{BC}$. | $(5,5,3)$ => Has sumado en vez de restar.
paso num: ¿Por qué número hay que multiplicar $\overrightarrow{AB}$ para que salga $\overrightarrow{AC}$? | 3 | => Las tres coordenadas se multiplican por lo mismo.
fin: Son proporcionales y salen del mismo punto: están alineados.
escribe: ¿Son linealmente independientes $\vec u=(1,0,1)$, $\vec v=(0,1,1)$ y $\vec w=(1,1,0)$? | Pones los tres como filas de un determinante ; Vale $-2$ ; Como no es cero, son independientes ; Forman una base del espacio
num: ¿Cuánto mide $\vec v=(2,3,6)$? | 7 | => $\sqrt{4+9+36}=\sqrt{49}=7$.
* $A(4,1,2)$ y $B(1,3,2)$. ¿Cuánto vale $\overrightarrow{AB}$? | $(-3,2,0)$ => Final menos inicial. | $(3,-2,0)$ => Ese es $\overrightarrow{BA}$. | $(5,4,4)$ => Has sumado. | $(4,3,4)$ => Has multiplicado.
* ¿Qué vector es proporcional a $(1,-2,3)$? | $(-2,4,-6)$ => Todo multiplicado por $-2$. | $(2,-4,3)$ => El último no se ha multiplicado. | $(1,2,3)$ => Cambia un solo signo. | $(3,-2,1)$ => Está en otro orden.
* El determinante de tres vectores es 0. ¿Qué sabes de ellos? | Están en un mismo plano => Son dependientes. | Son perpendiculares => Eso lo dice el producto escalar. | Forman una base => Haría falta que no fuera 0. | Miden 0 => Pueden medir cualquier cosa.
* Conoces $A$ y el punto medio $M$. ¿Cómo hallas $B$? | $B=2M-A$ => Se despeja de $M=\frac{A+B}{2}$. | $B=\frac{A+M}{2}$ => Ese está entre $A$ y $M$. | $B=M-A$ => Ese es el vector $\overrightarrow{AM}$.
? ¿Cómo se calcula el vector que va de $A$ a $B$? :: Restando: $\overrightarrow{AB}=B-A$, final menos inicial.
? ¿Cómo se calcula el módulo de $\vec v=(a,b,c)$? :: $|\vec v|=\sqrt{a^2+b^2+c^2}$.
? ¿Cómo se comprueba que tres puntos $A$, $B$ y $C$ están alineados? :: Viendo que $\overrightarrow{AB}$ y $\overrightarrow{AC}$ son proporcionales.
? ¿Cómo se comprueba que cuatro puntos están en un mismo plano? :: Con tres vectores que salgan de uno de ellos: su determinante tiene que ser 0.
? ¿Cuándo forman una base tres vectores del espacio? :: Cuando su determinante no es 0.
? ¿Cómo se consigue un vector unitario con la misma dirección que $\vec v$? :: Dividiendo $\vec v$ entre su módulo.
! Restar al revés: es **final menos inicial**.
> Aparece dentro de otros ejercicios: puntos alineados, cuarto vértice de un paralelogramo, base.

# productos | Escalar, vectorial y mixto
idea: Tres productos, tres preguntas: qué ángulo forman, qué área encierran y qué volumen ocupan.
## Escalar: el ángulo
% esp 4 | vec 3 0 0 $\vec u$ & vec 2 0 2 $\vec v$ & ang 3 0 0 2 0 2 :: Ángulo agudo: $\vec u\cdot\vec v=6$, positivo | ! vec 3 0 0 $\vec u$ & vec 0 0 3 $\vec v$ & ang 3 0 0 0 0 3 $90^\circ$ :: Perpendiculares: $\vec u\cdot\vec v=0$ | ! vec 3 0 0 $\vec u$ & vec -2 0 2 $\vec v$ & ang 3 0 0 -2 0 2 :: Ángulo obtuso: $\vec u\cdot\vec v=-6$, negativo
- El producto escalar da **un número**. Si es positivo, los vectores apuntan hacia el mismo lado. ^1
- Si es **0**, son perpendiculares. Es lo que más se usa. ^2
- Si es negativo, se separan más de 90°. ^3
## Cómo se calcula el escalar
% resuelve \vec u=(1,2,3),\;\vec v=(4,0,-1) => \vec u\cdot\vec v=1\cdot4+2\cdot0+3\cdot(-1) :: primero con primero, segundo con segundo… => \vec u\cdot\vec v=1 => \cos\alpha=\dfrac{\vec u\cdot\vec v}{|\vec u|\,|\vec v|} :: y con esto, el ángulo
- Multiplica los números que ocupan el mismo sitio y suma. ^1
- Para el ángulo, divide entre los dos módulos. ^3
## Vectorial: un perpendicular
% esp 4 | vec 3 0 0 $\vec u$ & vec 0 2 0 $\vec v$ | vec 0 0 3 $\vec u\times\vec v$ & ang 3 0 0 0 0 3 :: Perpendicular a los dos a la vez | para 3 0 0 0 2 0 área :: Su longitud es el área del paralelogramo
- El producto vectorial da **otro vector**. ^1
- Es perpendicular a los dos: por eso sirve para hallar normales. ^2
- Y su módulo es el área que encierran. ^3
pre: $\vec u\times\vec v$ mide 10. ¿Cuánto mide el triángulo que forman los dos vectores? | $5$ => Es medio paralelogramo. | $10$ => Es el paralelogramo entero. | $20$ => El triángulo es la mitad, no el doble.
## Cómo se calcula el vectorial
% matriz 1 0 2 ; 0 1 1 | todo $\vec u=(1,0,2)$ y $\vec v=(0,1,1)$, uno encima del otro | col 1 Tapa la primera: $0\cdot1-2\cdot1=-2$ | col 2 Tapa la segunda y cambia el signo: $-(1\cdot1-2\cdot0)=-1$ | col 3 Tapa la tercera: $1\cdot1-0\cdot0=1$
- Escribe un vector debajo del otro. ^1
- Para la primera coordenada, tapa la primera columna y haz el determinante de lo que queda. ^2
- Para la segunda, igual, pero **cambiando el signo**. ^3
- La tercera, sin cambiarlo. Sale $(-2,-1,1)$. ^4
## Mixto: el volumen
% esp 4 | vec 3 0 0 $\vec u$ & vec 0 2 0 $\vec v$ & vec 1 0 3 $\vec w$ | caja 3 0 0 0 2 0 1 0 3 volumen :: El determinante de los tres, sin signo
- Tres vectores forman una caja inclinada. ^1
- El producto mixto, que es el determinante de los tres, mide su **volumen**. ^2
- Si da 0, la caja es plana: los tres están en un mismo plano. ^2
clasifica: ¿Qué producto usas? | Escalar: ver si son perpendiculares, hallar un ángulo ; Vectorial: área de un paralelogramo, vector normal a un plano ; Mixto: volumen de un tetraedro, ver si están en un plano
guia: Halla un vector perpendicular a $\vec u=(2,1,0)$ y a $\vec v=(1,0,1)$.
ver: esp 3 | vec 2 1 0 $\vec u$ & vec 1 0 1 $\vec v$ | vec 1 -2 -1 $\vec u\times\vec v$ ^1
paso: ¿Qué producto calculas? | El vectorial $\vec u\times\vec v$ => Siempre es perpendicular a los dos. | El escalar $\vec u\cdot\vec v$ => Da un número, no un vector. | La suma $\vec u+\vec v$ => Queda en su mismo plano.
paso num: ¿Cuál es su primera coordenada? | 1 | => $1\cdot1-0\cdot0=1$.
paso num: ¿Y la segunda? Recuerda el cambio de signo. | -2 | => $-(2\cdot1-0\cdot1)=-2$.
paso num: ¿Y la tercera? | -1 | => $2\cdot0-1\cdot1=-1$.
fin: $(1,-2,-1)$. Se comprueba con el escalar: $2-2+0=0$ y $1+0-1=0$.
escribe: $\vec u=(1,2,0)$ y $\vec v=(0,1,1)$. Halla un vector perpendicular a los dos y el área del paralelogramo. | $\vec u\times\vec v=(2,-1,1)$ ; Compruebas que el escalar con $\vec u$ y con $\vec v$ da 0 ; Área: $|\vec u\times\vec v|=\sqrt6$ ; Un triángulo sería la mitad
num: ¿Cuánto vale $(1,2,-1)\cdot(3,0,4)$? | -1 | => $3+0-4=-1$.
* $\vec u\cdot\vec v=0$ y ninguno es nulo. ¿Cómo son? | Perpendiculares => El coseno del ángulo es 0. | Paralelos => Entonces sería 0 el vectorial. | Iguales => El escalar sería el módulo al cuadrado.
* ¿Qué da el producto vectorial de dos vectores? | Otro vector => Perpendicular a los dos. | Un número => Eso lo da el escalar. | Un punto => Los productos no dan puntos.
num: ¿Para qué valor de $m$ son perpendiculares $(1,m,2)$ y $(4,1,-3)$? | 2 | => $4+m-6=0$.
num: $\vec u=(1,2,3)$ y $\vec v=(4,5,6)$. ¿Cuánto vale la primera coordenada de $\vec u\times\vec v$? | -3 | => $2\cdot6-3\cdot5$.
? ¿Para qué sirve el producto escalar? :: Para hallar ángulos y ver si dos vectores son perpendiculares (da 0).
? ¿Qué da el producto vectorial $\vec u\times\vec v$? :: Un vector perpendicular a los dos, cuyo módulo es el área del paralelogramo que forman.
? ¿Qué mide el producto mixto de tres vectores? :: El volumen de la caja que forman, en valor absoluto.
? ¿Cuál es la fórmula del ángulo entre dos vectores? :: $\cos\alpha=\dfrac{\vec u\cdot\vec v}{|\vec u|\,|\vec v|}$.
? ¿Cómo se comprueba en segundos un producto vectorial? :: Su producto escalar con cada uno de los dos vectores tiene que dar 0.
! Olvidar el cambio de signo de la segunda coordenada del vectorial.
> Condiciones de perpendicularidad, áreas y volúmenes, a veces con parámetro.

# rectas | Ecuaciones de la recta
idea: Un punto y una dirección. Con eso tienes cualquier recta del espacio.
## Un punto y una dirección
% esp 4 | punto -1 0 1 $P$ | vec 2 1 1 -1 0 1 $\vec v$ | recta -1 0 1 2 1 1 $r$
- Empiezas en un punto $P$. ^1
- Eliges hacia dónde vas: el **vector director**. ^2
- Si sigues siempre en esa dirección, dibujas la recta. ^3
## El número t te mueve
% esp 4 | recta 1 0 2 1 1 -1 | punto 1 0 2 $t=0$ | punto 2 1 1 $t=1$ | punto 3 2 0 $t=2$ | punto 0 -1 3 $t=-1$
- Un punto cualquiera de la recta es $P+t\,\vec v$. Con $t=0$ estás en $P$. ^2
- Con $t=1$ has dado un paso; con $t=2$, dos. ^4
- Con $t$ negativo, vas hacia atrás. ^5
## Las tres formas de escribirla
% resuelve (x,y,z)=(1,0,2)+t\,(2,1,3) :: vectorial: punto más t por el vector => x=1+2t,\;\;y=t,\;\;z=2+3t :: paramétricas: una para cada letra => \dfrac{x-1}{2}=\dfrac{y}{1}=\dfrac{z-2}{3} :: continua: despeja t en las tres e iguala
- La **vectorial** dice el punto y el vector tal cual. ^0
- Las **paramétricas** la separan en tres. Son las más útiles para calcular. ^1
- La **continua** sale de despejar $t$: arriba el punto con el signo cambiado, abajo el vector. ^2
pre: Una recta es $x=1+2t,\;y=3,\;z=-t$. ¿Qué vector la dirige? | $(2,0,-1)$ => Son los números que van con $t$. | $(1,3,0)$ => Es un punto de la recta. | $(2,3,-1)$ => En $y$ no hay ninguna $t$.
## Una recta como corte de dos planos
% esp 4 | plano 0 0 1 1 | plano 1 1 0 1 | recta 1 0 1 1 -1 0 las implícitas
- También te la pueden dar como dos ecuaciones de plano: las **implícitas**. ^2
- La recta es el sitio donde se cortan. ^3
## Pasar de implícitas a paramétricas
% resuelve x+y+z=3,\;\;x-y=1 => y=t :: llama t a una letra => x=1+t :: despeja x en la segunda => z=2-2t :: sustituye en la primera
- Llama $t$ a una de las tres letras. ^1
- Despeja las otras dos en función de $t$. ^3
- Los números sueltos son el punto $(1,0,2)$. Los que acompañan a $t$, el vector $(1,1,-2)$. ^3
guia: Escribe la recta que pasa por $A(1,0,2)$ y $B(3,1,2)$.
ver: esp 4 | punto 1 0 2 $A$ & punto 3 1 2 $B$ | vec 2 1 0 1 0 2 $\overrightarrow{AB}$ | recta 1 0 2 2 1 0 | punto -1 -1 2 $t=-1$ ^0
paso: ¿Qué vector director usas? | $(2,1,0)$ => $B-A$. | $(4,1,4)$ => Has sumado los puntos. | $(3,1,2)$ => Ese es el punto $B$.
paso: ¿Cuáles son sus paramétricas? | $x=1+2t,\;y=t,\;z=2$ => El punto suelto y el vector con $t$. | $x=2+t,\;y=1,\;z=2t$ => Están intercambiados punto y vector. | $x=1+2t,\;y=t,\;z=2t$ => La tercera coordenada del vector es 0.
paso num: ¿Qué valor de $t$ te lleva al punto $(-1,-1,2)$? | -1 | => $1+2t=-1$ da $t=-1$, y encaja en las otras dos.
fin: Un mismo $t$ tiene que valer para las tres ecuaciones.
escribe: Escribe la recta que pasa por $A(1,2,3)$ y $B(3,2,4)$ en paramétricas y mira si $C(5,2,5)$ está en ella. | Vector $\overrightarrow{AB}=(2,0,1)$ ; $x=1+2t$, $y=2$, $z=3+t$ ; Con $t=2$ sale $(5,2,5)$ ; $C$ está en la recta: los tres están alineados
* En $\frac{x-1}{2}=\frac{y+3}{-1}=\frac{z}{4}$, ¿qué punto se lee? | $(1,-3,0)$ => Cambia el signo de lo que acompaña a cada letra. | $(-1,3,0)$ => Los signos van al revés. | $(2,-1,4)$ => Ese es el vector.
* En $\frac{x-1}{2}=\frac{y+3}{-1}=\frac{z}{4}$, ¿qué vector se lee? | $(2,-1,4)$ => Los números de abajo. | $(1,-3,0)$ => Ese es el punto. | $(2,1,4)$ => El signo de abajo cuenta.
* ¿Qué recta pasa por el origen? | $x=2t,\;y=t,\;z=-t$ => Con $t=0$ sale $(0,0,0)$. | $x=1+t,\;y=t,\;z=t$ => Para que $x$ sea 0 hace falta $t=-1$, y entonces $y$ no es 0. | $x=t,\;y=2,\;z=t$ => La $y$ siempre vale 2.
num: Recta $x=2-t$, $y=1+3t$, $z=4$. ¿Cuánto vale $y$ cuando $x=0$? | 7 | => $2-t=0$ da $t=2$, y entonces $y=1+6$.
num: Recta $x=1+2t$, $y=3-t$, $z=t$. ¿Qué $t$ da el punto $(7,0,3)$? | 3 | => $1+2t=7$, y con $t=3$ también salen $y=0$ y $z=3$.
orden: De implícitas a paramétricas | Llama t a una incógnita > Despeja las otras dos > Lee el punto en los números sueltos > Lee el vector en los que llevan t
? ¿Qué dos cosas hacen falta para escribir una recta en el espacio? :: Un punto y un vector director.
? ¿Cómo son las ecuaciones paramétricas de una recta de punto $P$ y vector $\vec v$? :: $x=p_1+tv_1$, $\;y=p_2+tv_2$, $\;z=p_3+tv_3$.
? En la ecuación continua de una recta, ¿dónde se lee el vector director? :: En los denominadores.
? ¿Qué son las ecuaciones implícitas de una recta? :: Las de dos planos que se cortan en ella.
? ¿Cómo se comprueba que un punto está en una recta? :: Sustituyéndolo en las paramétricas: tiene que salir el mismo $t$ en las tres.
! Confundir los números del punto con los del vector.
> Es el lenguaje del resto del bloque: escribirla bien es medio ejercicio.

# planos | Ecuaciones del plano
idea: Para conocer un plano basta un punto y saber hacia dónde apunta su flecha perpendicular, la normal.
## La flecha que lo define
% esp 4 | plano 1 0 2 2 $x+2z=2$ | vec 1 0 2 0 0 1 $\vec n=(1,0,2)$ & ang 1 0 2 2 0 -1 0 0 1 :: Los números que acompañan a $x$, $y$, $z$
- Un plano se escribe $ax+by+cz+d=0$. ^1
- Los números $(a,b,c)$ forman el **vector normal**: una flecha perpendicular al plano. ^2
- Con esa flecha y un punto, el plano queda fijo. ^2
## Con un punto y la normal
% resuelve \vec n=(2,-1,3),\;\;P(1,2,-1) => 2x-y+3z+d=0 :: la normal pone los coeficientes => 2\cdot1-2+3\cdot(-1)+d=0 :: P está en el plano: sustituye => d=3 => 2x-y+3z+3=0
- La normal te da los tres primeros números. ^1
- Para hallar $d$, sustituye el punto. ^2
- Despeja y ya lo tienes. ^4
## Con tres puntos
% esp 4 | punto 3 0 0 $A$ & punto 0 3 0 $B$ & punto 0 0 3 $C$ | vec -3 3 0 3 0 0 $\overrightarrow{AB}$ & vec -3 0 3 3 0 0 $\overrightarrow{AC}$ | plano 1 1 1 3 | vec 1.5 1.5 1.5 1 1 1 $\vec n$ :: $\vec n=\overrightarrow{AB}\times\overrightarrow{AC}$
- Con tres puntos haces dos vectores que están **dentro** del plano. ^2
- Su producto vectorial es perpendicular a los dos: ya tienes la normal. ^4
pre: Tres puntos están en la misma recta. ¿Qué te sale al buscar la normal? | El vector cero => Con ellos no hay un único plano. | Un vector cualquiera => El producto vectorial de dos paralelos es 0. | El vector de la recta => La normal nunca sale así.
## Qué normal usar según lo que te den
% esp 4 | plano 1 1 1 3 & vec -3 3 0 3 0 0 $\overrightarrow{AB}$ & vec -3 0 3 3 0 0 $\overrightarrow{AC}$ & vec 1.6 1.6 1.6 1.4 0.2 1.4 $\vec n$ :: Tres puntos: $\vec n=\overrightarrow{AB}\times\overrightarrow{AC}$ | ! recta 0 0 0 0 0 1 $r$ & plano 0 0 1 0 & vec 0 0 2.6 $\vec n$ :: Perpendicular a $r$: $\vec n$ es el vector de $r$ | ! plano 0 0 1 -1.5 & plano 0 0 1 1.5 & vec 0 0 2 0 0 1.5 $\vec n$ & vec 0 0 2 0 0 -1.5 $\vec n$ :: Paralelo a otro plano: la misma normal | ! plano 0 0 1 0 & recta 0 -1.5 0 1 0 0 $r$ & recta 0 0 2.6 0 1 0 $s$ & vec 0 0 2 0 -1.5 0 $\vec n$ :: Contiene a $r$ y es paralelo a $s$: $\vec v_r\times\vec v_s$
- Todo el ejercicio está en encontrar la normal. ^0
- Con tres puntos, haz dos vectores y multiplícalos. ^1
- Si una recta es perpendicular al plano, su vector **ya es** la normal. ^2
- Si es paralelo a otro plano, se copia. ^3
- Si tienes dos direcciones del plano, producto vectorial. ^4
## Paralelos y perpendiculares
% esp 4 | plano 1 0 1 3 & vec 1 0 1 1.5 0 1.5 | plano 1 0 1 -2 & vec 1 0 1 -1 0 -1 :: Normales proporcionales: planos paralelos | ! plano 1 0 1 0 & vec 1.6 0 1.6 $\vec n_1$ & plano 1 0 -1 0 & vec 1.6 0 -1.6 $\vec n_2$ :: $\vec n_1\cdot\vec n_2=0$: planos perpendiculares
- Planos paralelos: sus flechas van en la misma dirección. ^2
- Planos perpendiculares: sus flechas también lo son, y su producto escalar es 0. ^3
guia: Halla el plano que pasa por $A(1,0,0)$, $B(0,2,0)$ y $C(0,0,1)$.
ver: esp 3 | punto 1 0 0 $A$ & punto 0 2 0 $B$ & punto 0 0 1 $C$ | vec -1 2 0 1 0 0 & vec -1 0 1 1 0 0 | vec 2 1 2 0.3 0.6 0.4 $\vec n$ | plano 2 1 2 2 ^1
paso: ¿Qué dos vectores del plano usas? | $\overrightarrow{AB}=(-1,2,0)$ y $\overrightarrow{AC}=(-1,0,1)$ => Final menos inicial, los dos desde $A$. | $A=(1,0,0)$ y $B=(0,2,0)$ => Son puntos, no vectores del plano. | $\overrightarrow{AB}=(1,2,0)$ y $\overrightarrow{AC}=(1,0,1)$ => Has sumado en vez de restar.
paso: ¿Cuánto vale $\overrightarrow{AB}\times\overrightarrow{AC}$? | $(2,1,2)$ => $(2\cdot1-0,\;-(-1\cdot1-0),\;0+2)$. | $(2,-1,2)$ => Falta cambiar el signo de la segunda. | $(1,0,0)$ => Has multiplicado coordenada a coordenada.
paso num: El plano es $2x+y+2z+d=0$. Sustituye $A$. ¿Cuánto vale $d$? | -2 | => $2+0+0+d=0$.
fin: $2x+y+2z-2=0$. Los otros dos puntos también lo cumplen.
escribe: Halla el plano que pasa por $A(1,0,0)$, $B(0,2,0)$ y $C(0,0,3)$. | $\overrightarrow{AB}=(-1,2,0)$ y $\overrightarrow{AC}=(-1,0,3)$ ; Normal: $\overrightarrow{AB}\times\overrightarrow{AC}=(6,3,2)$ ; $6x+3y+2z=6$ ; Compruebas que los tres puntos lo cumplen
* ¿Cuál es la normal del plano $3x-z+5=0$? | $(3,0,-1)$ => Falta la $y$: su coeficiente es 0. | $(3,-1,5)$ => El 5 no forma parte. | $(3,-1,0)$ => El $-1$ acompaña a la $z$.
* ¿Qué plano es paralelo a $x+2y-z=1$? | $2x+4y-2z=7$ => Los coeficientes son el doble. | $x-2y+z=1$ => Cambian dos signos: otra normal. | $x+2y+z=1$ => La $z$ cambia de signo.
* Una recta tiene vector $(1,2,-1)$. ¿Qué plano le es perpendicular? | $x+2y-z=4$ => Su normal es el vector de la recta. | $x-y-z=4$ => $1-2+1=0$: ese es paralelo a la recta. | $2x-y=4$ => $2-2=0$: ese también es paralelo.
num: El plano $2x+y-z+d=0$ pasa por $(1,1,1)$. ¿Cuánto vale $d$? | -2 | => $2+1-1+d=0$.
num: ¿En qué $x$ corta al eje X el plano $2x+3y-z=8$? | 4 | => En el eje X, $y=0$ y $z=0$: queda $2x=8$.
clasifica: Respecto al plano $x+2y-z=1$ | Paralelo: $2x+4y-2z=7$, $x+2y-z=0$ ; El mismo: $3x+6y-3z=3$ ; Perpendicular: $x-y-z=0$
? ¿Qué vector se lee en $ax+by+cz+d=0$? :: El normal, $(a,b,c)$, perpendicular al plano.
? ¿Cómo se halla el plano que pasa por tres puntos? :: Con $\overrightarrow{AB}\times\overrightarrow{AC}$ como normal y uno de los puntos para hallar $d$.
? Un plano es perpendicular a una recta. ¿Cuál es su vector normal? :: El vector director de la recta.
? ¿Cuándo son paralelos dos planos? :: Cuando sus normales son proporcionales y los términos independientes no guardan la misma proporción.
? ¿Cuándo son perpendiculares dos planos? :: Cuando el producto escalar de sus normales es 0.
! Creer que el vector normal está dentro del plano: es perpendicular.
> Hallar un plano con condiciones; suele abrir el ejercicio de geometría.

# posiciones | Posiciones relativas
idea: Antes de calcular, dos preguntas: ¿van en la misma dirección? y ¿se tocan?
## Dos rectas: las cuatro posibilidades
% esp 4 | recta -2 0 1 1 1 0 $r$ & recta 1 0 1 1 1 0 $s$ :: Misma dirección y no se tocan: **paralelas** | ! recta 0 0 1 1 1 0 $r$ & recta 0 0 1 1 -1 0 $s$ & punto 0 0 1 :: Distinta dirección y un punto común: **secantes** | ! recta 0 0 0 1 1 0 $r$ & recta 0 0 2 1 -1 0 $s$ :: Distinta dirección y no se tocan: **se cruzan**
- Si van en la misma dirección, son paralelas, o la misma recta si comparten un punto. ^1
- Si no, pueden cortarse en un punto. ^2
- O pasar una por encima de la otra sin tocarse, como dos carreteras a distinta altura. ^3
## Cómo decidirlo
% arbol ¿Vectores proporcionales? > Sí: Paralelas, o la misma si comparten un punto ; No, y determinante 0: Se cortan ; No, y determinante distinto de 0: Se cruzan
- Compara los dos vectores directores. ^0
- Si son proporcionales, mira si un punto de una está en la otra. ^1
- Si no, une un punto de cada una y haz el determinante de los tres vectores. Si es 0, están en un plano y se cortan. ^2
- Si no es 0, se cruzan. ^3
## Recta y plano
% esp 4 | plano 0 0 1 0 & vec 0 0 2 $\vec n$ | recta -1 0 -1 1 1 1 & punto 0 1 0 :: $\vec v\cdot\vec n\neq0$: se cortan en un punto | ! plano 0 0 1 0 & vec 0 0 2 $\vec n$ & recta 0 0 2.5 1 1 0 :: $\vec v\cdot\vec n=0$ y ningún punto dentro: paralela | ! plano 0 0 1 0 & vec 0 0 2 $\vec n$ & recta 0 0 0 1 1 0 :: $\vec v\cdot\vec n=0$ y un punto dentro: contenida
- Multiplica en escalar el vector de la recta por la normal. ^1
- Si no es 0, la recta atraviesa el plano. ^2
- Si es 0, va paralela. ^3
- Falta mirar un punto: si está en el plano, la recta entera está dentro. ^4
pre: $\vec v\cdot\vec n=0$, y un punto de la recta no cumple la ecuación del plano. ¿Cómo están? | Paralelos y separados => La recta va al lado, sin tocarlo. | Uno dentro del otro => El punto tendría que cumplirla. | Cortándose => El producto no saldría 0.
## Tres planos
% esp 4 | plano 1 0 0 1 & plano 0 1 0 1 & plano 0 0 1 1 & punto 1 1 1 :: Un punto: sistema determinado | ! plano 1 0 0 0 & plano 0 1 0 0 & plano 1 1 0 0 & recta 0 0 0 0 0 1 :: Una recta: indeterminado | ! plano 1 0 0 2 & plano 0 1 0 2 & plano 1 1 0 -1 :: Ningún punto común: incompatible
- Estudiar tres planos es discutir el sistema de sus tres ecuaciones. ^1
- Rango 3: se cortan en un punto. Con rangos 2 y 2, en una recta. ^2
- Si los rangos no coinciden, no hay punto común. ^3
clasifica: Dos rectas en el espacio | Vectores proporcionales: paralelas, coincidentes ; Vectores no proporcionales: secantes, se cruzan
guia: $r$ pasa por $(0,0,0)$ con vector $(1,1,0)$. $s$ pasa por $(0,0,2)$ con vector $(1,-1,0)$.
ver: esp 4 | recta 0 0 0 1 1 0 $r$ & recta 0 0 2 1 -1 0 $s$ | vec 1.5 1.5 0 & vec 1.5 -1.5 0 0 0 2 | vec 0 0 2 $\overrightarrow{PQ}$ | plano 0 0 1 0 & plano 0 0 1 2 ^1
paso: ¿Cómo son sus vectores directores? | Independientes => $\frac11\neq\frac{1}{-1}$: no son proporcionales. | Proporcionales => Compara la segunda coordenada. | Iguales => Cambia un signo.
paso num: El determinante de $(1,1,0)$, $(1,-1,0)$ y $\overrightarrow{PQ}=(0,0,2)$. ¿Cuánto vale? | -4 | => $2\cdot(1\cdot(-1)-1\cdot1)=-4$.
paso: ¿Cuál es la posición de $r$ y $s$? | Se cruzan => Ni paralelas ni en un mismo plano. | Se cortan => El determinante sería 0. | Son paralelas => Sus vectores no lo son.
fin: Una va por el suelo y la otra, dos metros más arriba.
escribe: Estudia la posición de la recta $x=1+t$, $y=2t$, $z=3$ y el plano $2x-y+z=5$. | Vector de la recta $(1,2,0)$ y normal $(2,-1,1)$ ; Su producto escalar es 0: paralela o contenida ; El punto $(1,0,3)$ cumple $2+3=5$ ; La recta está contenida en el plano
* $\vec v\cdot\vec n=0$ para una recta y un plano. ¿Qué falta por mirar? | Si un punto de la recta está en el plano => Decide entre contenida y paralela. | Si los vectores son proporcionales => Eso sería perpendicular al plano. | Cuánto mide el vector => La longitud no influye.
* Dos rectas no son paralelas y no se tocan. ¿Cómo se llaman? | Se cruzan => Van a distinta altura. | Secantes => Esas se cortan en un punto. | Coincidentes => Esas son la misma.
* Tres planos tienen rango 2 en las dos matrices. ¿Qué tienen en común? | Una recta => Queda un parámetro libre. | Un punto => Haría falta rango 3. | Nada => Los rangos coinciden.
* El vector de una recta es $(2,-4,6)$ y la normal de un plano es $(1,-2,3)$. ¿Cómo están? | Perpendiculares => El vector de la recta sigue a la normal. | Paralelos => El producto escalar no es 0. | La recta está dentro => Tendría que ser perpendicular a la normal.
num: La recta $x=t$, $y=1$, $z=2t$ corta al plano $x+y+z=7$. ¿Qué $t$ da el punto de corte? | 2 | => $t+1+2t=7$.
? ¿Cuáles son las cuatro posiciones de dos rectas en el espacio? :: Paralelas, coincidentes, secantes (se cortan) y que se cruzan.
? Dos rectas no tienen vectores proporcionales. ¿Cómo se sabe si se cortan o se cruzan? :: Con el determinante de los dos vectores y $\overrightarrow{PQ}$: si es 0 se cortan; si no, se cruzan.
? ¿Qué significa que $\vec v\cdot\vec n=0$ para una recta y un plano? :: Que la recta es paralela al plano o está dentro de él.
? ¿Cuándo es perpendicular una recta a un plano? :: Cuando el vector de la recta y la normal del plano son proporcionales.
! Decir «se cruzan» cuando se cortan: cruzarse es no tocarse y no ser paralelas.
> Estudiar la posición, a menudo con un parámetro, y seguir con una distancia o un ángulo.

# angulos | Ángulos
idea: Todos los ángulos salen de dos flechas. Lo importante es elegir bien cuáles.
## Entre dos rectas
% esp 4 | recta 0 0 0 1 0 0 $r$ & recta 0 0 0 1 0 1 $s$ | vec 3 0 0 & vec 2 0 2 & ang 3 0 0 2 0 2 $45^\circ$ :: Las flechas son los vectores directores
- El ángulo entre dos rectas es el de sus vectores directores. ^2
- Se usa el **coseno**, con valor absoluto para que salga el ángulo pequeño. ^2
= Rectas o planos: $\cos\alpha=\dfrac{|\vec a\cdot\vec b|}{|\vec a|\,|\vec b|}$
## Entre dos planos
% esp 4 | plano 0 0 1 0 & plano 1 0 1 0 | vec 0 0 3 $\vec n_1$ & vec 2 0 2 $\vec n_2$ & ang 0 0 3 2 0 2 :: El ángulo de los planos es el de sus normales
- Dos planos abiertos como un libro forman un ángulo. ^1
- Es el mismo que forman sus dos normales. También coseno. ^2
## Entre una recta y un plano
% esp 4 | plano 0 0 1 0 & recta 0 0 0 1 0 1 | ang 1 0 0 1 0 1 $\alpha$ :: El que buscas: de la recta al suelo | vec 0 0 3 $\vec n$ & ang 0 0 3 1 0 1 $\beta$ :: El que te da el coseno: de la recta a la normal. Suman 90°
- Quieres el ángulo de la recta con el suelo. ^2
- Pero la normal apunta hacia arriba: con ella sale el otro, el que falta hasta 90°. ^3
- Por eso aquí se usa el **seno** en vez del coseno. ^3
= Recta y plano: $\operatorname{sen}\alpha=\dfrac{|\vec v\cdot\vec n|}{|\vec v|\,|\vec n|}$
pre: El vector de una recta es paralelo a la normal del plano. ¿Qué ángulo forma con el plano? | $90^\circ$ => La recta cae a plomo. | $0^\circ$ => Ese es el ángulo con la normal. | $45^\circ$ => Saldría si estuviera a medio camino.
## Resumen
% tabla Entre… ; Usas… ; Función / Dos rectas ; Sus vectores ; Coseno / Dos planos ; Sus normales ; Coseno / Recta y plano ; Vector y normal ; Seno
- Dos rectas: vector con vector. ^1
- Dos planos: normal con normal. ^2
- Mezclados: vector con normal, y cambias a seno. ^3
guia: Halla el ángulo entre la recta de vector $(1,0,1)$ y el plano $z=0$.
ver: esp 3 | plano 0 0 1 0 & recta 0 0 0 1 0 1 | vec 0 0 2 $\vec n$ | ang 1 0 0 1 0 1 $\alpha$ ^1
paso: ¿Cuál es la normal del plano $z=0$? | $(0,0,1)$ => Solo aparece la $z$. | $(1,1,0)$ => Ese vector está dentro del plano. | $(1,0,1)$ => Ese es el de la recta.
paso: ¿Qué función usas? | El seno => Recta y plano: seno. | El coseno => Daría el ángulo con la normal. | La tangente => No sale del producto escalar.
paso num: $\operatorname{sen}\alpha=\frac{1}{\sqrt2}$. ¿Cuántos grados son? | 45 | grados => La recta sube lo mismo que avanza.
fin: Con un plano y una recta, seno.
escribe: Halla el ángulo entre el plano $x+z=1$ y la recta de vector $(1,0,0)$. | Normal $(1,0,1)$ ; Con la recta y la normal se usa el seno: $\operatorname{sen}\alpha=\frac{|1|}{\sqrt2\cdot1}$ ; $\alpha=45^\circ$ ; El valor absoluto da siempre el ángulo menor, entre 0° y 90°
* ¿Qué vectores usas para el ángulo entre dos planos? | Sus normales => El ángulo de los planos es el de sus normales. | Dos vectores contenidos en ellos => Depende de cuáles elijas. | El corte de los dos => Esa es una recta.
* $\vec n_1\cdot\vec n_2=0$. ¿Qué ángulo forman los dos planos? | $90^\circ$ => Normales perpendiculares, planos perpendiculares. | $0^\circ$ => Eso es con normales proporcionales. | $45^\circ$ => El coseno sería $0{,}71$.
num: Dos rectas tienen vectores $(1,1,0)$ y $(1,0,0)$. ¿Cuántos grados forman? | 45 | grados => $\cos\alpha=\frac{1}{\sqrt2\cdot1}$.
* ¿Por qué se pone valor absoluto en el numerador? | Para que salga el ángulo agudo => Dos rectas forman dos ángulos y se da el menor. | Para que no salga 0 => Puede salir 0: son perpendiculares. | Porque los módulos son positivos => Eso es el denominador.
num: El vector de una recta y la normal de un plano forman $30^\circ$. ¿Cuántos grados forman la recta y el plano? | 60 | grados => El ángulo con el plano es lo que falta hasta $90^\circ$.
? ¿Con qué vectores se calcula el ángulo entre dos planos? :: Con sus normales.
? ¿Qué función trigonométrica se usa para el ángulo entre una recta y un plano? :: El seno, con el vector de la recta y la normal del plano.
? ¿Qué función trigonométrica se usa para el ángulo entre dos rectas? :: El coseno, con sus vectores directores.
? ¿Cuál es la fórmula del ángulo entre una recta y un plano? :: $\operatorname{sen}\alpha=\dfrac{|\vec v\cdot\vec n|}{|\vec v|\,|\vec n|}$.
! Usar el coseno entre recta y plano.
> Un apartado corto dentro de un problema de rectas y planos.

# distancias | Distancias
idea: La distancia es siempre el camino más corto: el que llega en perpendicular.
## De un punto a un plano
% esp 4 | plano 0 0 1 0 & punto 1 1 3 $P$ | une 1 1 3 -2 0 0 por aquí es más largo | ! plano 0 0 1 0 & punto 1 1 3 $P$ & une 1 1 3 1 1 0 $d$ & ang 0 0 1 1 0 0 1 1 0 :: El más corto llega en perpendicular
- De un punto a un plano hay muchos caminos. ^2
- El más corto baja recto, siguiendo la normal. ^3
= Punto a plano: $d=\dfrac{|ap_1+bp_2+cp_3+d_0|}{\sqrt{a^2+b^2+c^2}}$
## Usar la fórmula
% resuelve P(3,1,2),\;\;2x-2y+z+3=0 => |2\cdot3-2\cdot1+2+3|=9 :: arriba: mete el punto en el plano => \sqrt{2^2+(-2)^2+1^2}=3 :: abajo: el módulo de la normal => d=\dfrac93=3
- Arriba, sustituye el punto en la ecuación, sin signo. ^1
- Abajo, el módulo de la normal. ^2
- Divide. ^3
## De un punto a una recta
% esp 4 | recta 0 0 0 1 0 0 $r$ & punto 2 0 3 $P$ & punto -1 0 0 $A$ | vec 3 0 3 -1 0 0 $\overrightarrow{AP}$ & vec 2.5 0 0 -1 0 0 $\vec v$ :: Forman un paralelogramo | une 2 0 3 2 0 0 $d$ & ang 0 0 1 1 0 0 2 0 0 :: Su altura es la distancia: área entre base
- Coge un punto $A$ de la recta y forma $\overrightarrow{AP}$. ^2
- Con el vector $\vec v$ hace un paralelogramo. Su **altura** es la distancia. ^3
- Altura es área entre base. ^3
= Punto a recta: $d=\dfrac{|\overrightarrow{AP}\times\vec v|}{|\vec v|}$
pre: El paralelogramo de $\overrightarrow{AP}$ y $\vec v$ tiene área 12, y $\vec v$ mide 3. ¿A qué distancia está $P$ de la recta? | $4$ => Altura es área entre base. | $36$ => No se multiplica. | $6$ => Es la mitad del área, y aquí no hace falta.
## Entre dos rectas que se cruzan
% esp 4 | recta 0 0 0 1 1 0 $r$ & recta 0 0 3 1 -1 0 $s$ | une 0 0 0 0 0 3 $d$ & ang 0 0 1 1 1 0 0 0 0 :: Hay un único segmento perpendicular a las dos
- Una pasa por encima de la otra. ^1
- La distancia es el segmento perpendicular a **las dos**. ^2
- Es la altura de una caja: volumen entre área de la base. ^2
= Rectas que se cruzan: $d=\dfrac{|[\overrightarrow{PQ},\vec u,\vec v]|}{|\vec u\times\vec v|}$
## Los demás casos se reducen a estos
% esp 4 | plano 0 0 1 2 & plano 0 0 1 -1 & punto 1 1 2 $P$ & une 1 1 2 1 1 -1 $d$ :: Dos planos paralelos: de un punto de uno al otro plano | ! plano 0 0 1 0 & recta 0 1 2.6 1 0 0 $r$ & punto 1 1 2.6 $P$ & une 1 1 2.6 1 1 0 $d$ :: Recta paralela a un plano: de un punto de $r$ al plano | ! recta 0 -1.5 0 1 0 0 $r$ & recta 0 1 2.5 1 0 0 $s$ & punto 0 1 2.5 $P$ & une 0 1 2.5 0 -1.5 0 $d$ :: Dos rectas paralelas: de un punto de $s$ a $r$
- Si son paralelos, da igual el punto que elijas. ^0
- Coge uno fácil. ^1
- Aplica la fórmula de punto a plano… ^2
- …o la de punto a recta. ^3
guia: Halla la distancia de $P(1,2,3)$ al plano $x+2y+2z+1=0$.
paso num: Sustituye $P$ en la ecuación. ¿Cuánto da? | 12 | => $1+4+6+1=12$.
paso num: ¿Cuánto mide la normal $(1,2,2)$? | 3 | => $\sqrt{1+4+4}=3$.
paso num: ¿Cuál es la distancia? | 4 | => $\frac{12}{3}=4$.
fin: Punto dentro de la ecuación, entre el módulo de la normal.
ver: resuelve P(1,2,3),\;\;x+2y+2z+1=0 => |1+4+6+1|=12 => \sqrt{1+4+4}=3 => d=\dfrac{12}{3}=4 ^0
escribe: Halla la distancia de $P(1,2,3)$ al plano $2x-y+2z=0$ y explica cómo harías la de un punto a una recta. | Sustituyes en $\frac{|2-2+6|}{\sqrt{4+1+4}}$ ; $d=\frac63=2$ ; A una recta: $\frac{|\overrightarrow{AP}\times\vec v|}{|\vec v|}$ ; Es el área del paralelogramo entre la base
* La distancia de un punto a un plano sale 0. ¿Qué significa? | Que el punto está en el plano => Cumple su ecuación. | Que la normal vale 0 => Una normal nunca es nula. | Que la recta es paralela => Aquí no hay ninguna recta.
* ¿Qué mides para hallar la distancia entre dos planos paralelos? | De un punto de uno al otro plano => Sirve cualquier punto. | De una normal a la otra => Son vectores: no tienen sitio. | De un término independiente al otro => Solo si las normales son iguales y de módulo 1.
* Buscas los puntos de una recta a distancia 2 de un plano. ¿Cuántos esperas normalmente? | Dos => Uno a cada lado del plano. | Uno => El valor absoluto da dos ecuaciones. | Infinitos => Solo si la recta fuera paralela y estuviera a esa distancia.
num: ¿A qué distancia está el origen del plano $2x+y-2z=9$? | 3 | => $\frac{|{-9}|}{\sqrt{4+1+4}}=\frac93$.
num: ¿Qué distancia hay entre los planos $2x+2y+z=3$ y $2x+2y+z=9$? | 2 | => $\frac{|9-3|}{\sqrt{4+4+1}}=\frac63$.
clasifica: ¿Qué distancia tienen? | Cero: se cortan, el punto está en el plano, recta contenida en el plano ; Mayor que cero: rectas que se cruzan, planos paralelos distintos
? ¿Cuál es la fórmula de la distancia de un punto a un plano? :: $d=\dfrac{|ap_1+bp_2+cp_3+d_0|}{\sqrt{a^2+b^2+c^2}}$.
? ¿Cuál es la fórmula de la distancia de un punto $P$ a una recta de punto $A$ y vector $\vec v$? :: $d=\dfrac{|\overrightarrow{AP}\times\vec v|}{|\vec v|}$: área entre base.
? ¿Cuál es la distancia entre dos rectas que se cortan? :: Cero.
? ¿Cómo se calcula la distancia entre dos rectas paralelas? :: Con un punto de una y la distancia de ese punto a la otra recta.
? ¿Cómo se calcula la distancia entre dos rectas que se cruzan? :: $d=\dfrac{|[\overrightarrow{PQ},\vec u,\vec v]|}{|\vec u\times\vec v|}$: volumen entre área de la base.
! Olvidar el valor absoluto, y perder una de las dos soluciones cuando hay una incógnita.
> Calcular una distancia o buscar los puntos que están a una dada.

# proyecciones | Proyecciones y simétricos
idea: Proyectar es dejar caer una plomada. El simétrico es seguir la misma distancia al otro lado.
## Proyectar un punto en un plano
% esp 4 | plano 0 0 1 0 & punto 1 1 3 $P$ | recta 1 1 3 0 0 1 :: Recta por $P$ con la normal como vector | punto 1 1 0 $M$ :: Donde corta al plano: la proyección
- Quieres la «sombra» de $P$ en el plano. ^1
- Traza la recta que pasa por $P$ y sigue la **normal** del plano. ^2
- Donde corta al plano está la proyección, $M$. ^3
## El simétrico
% esp 4 | plano 0 0 1 0 & punto 1 1 3 $P$ | une 1 1 3 1 1 0 & punto 1 1 0 $M$ | une 1 1 0 1 1 -3 & punto 1 1 -3 $P'$ :: $M$ queda justo en medio: $P'=2M-P$
- Es como la imagen en un espejo. ^1
- Primero hallas $M$, la proyección. ^2
- Sigues la misma distancia al otro lado: $P'=2M-P$. ^3
## Proyectar un punto en una recta
% esp 4 | recta 0 0 0 1 1 0 $r$ & punto 2 2 3 $Q$ | plano 1 1 0 4 :: Plano por $Q$ perpendicular a la recta | punto 2 2 0 $M$ & une 2 2 3 2 2 0 :: Donde la corta: la proyección de $Q$
- Con una recta se hace al revés: usas un **plano**. ^1
- El que pasa por el punto y tiene como normal el vector de la recta. ^2
- Donde corta a la recta está la proyección. ^3
pre: Proyectas $P(1,0,0)$ en una recta de vector $(1,2,3)$. ¿Qué plano usas? | $x+2y+3z=1$ => Normal: el vector de la recta. Y pasa por $P$. | $x+2y+3z=0$ => No pasa por $P$. | $x=1$ => Su normal no es el vector de la recta.
## Las cuentas, paso a paso
% resuelve P(1,1,4),\;\;\pi:\;z=1 => (1,\,1,\,4+t) :: recta por P con la normal (0,0,1) => 4+t=1\;\Rightarrow\;t=-3 :: métela en el plano => M=(1,1,1) => P'=2M-P=(1,1,-2)
- Escribe la recta en paramétricas. ^1
- Sustitúyela en el plano y despeja $t$. ^2
- Con ese $t$ tienes $M$, y con $M$, el simétrico. ^4
orden: Simétrico de un punto respecto a un plano | Vector normal del plano > Recta por P con ese vector > Corte M con el plano > $P'=2M-P$
guia: Halla el simétrico de $P(2,0,1)$ respecto al plano $x+z=1$.
ver: esp 3 | plano 1 0 1 1 & punto 2 0 1 $P$ | recta 2 0 1 1 0 1 | punto 1 0 0 $M$ | punto 0 0 -1 $P'$ ^1
paso: ¿Qué vector sigue la recta perpendicular? | $(1,0,1)$ => La normal del plano. | $(2,0,1)$ => Ese es el punto. | $(1,0,-1)$ => Ese está dentro del plano.
paso num: La recta es $(2+t,\,0,\,1+t)$. ¿Qué $t$ la lleva al plano? | -1 | => $2+t+1+t=1$ da $2t=-2$.
paso: ¿Cuál es el punto $M$? | $(1,0,0)$ => $2-1$, $0$, $1-1$. | $(3,0,2)$ => Eso es con $t=1$. | $(2,0,1)$ => Ese es $P$, con $t=0$.
paso: ¿Cuál es el simétrico $P'$? | $(0,0,-1)$ => $2M-P=(2-2,\,0,\,0-1)$. | $(1,0,0)$ => Ese es $M$, la proyección. | $(3,0,1)$ => Has sumado $M+P$.
fin: $M$ está justo en medio de $P$ y $P'$.
escribe: Halla el simétrico de $P(3,0,1)$ respecto al plano $x+z=0$. | Recta perpendicular: $(3+t,\,0,\,1+t)$ ; Corta al plano: $4+2t=0$, $t=-2$; proyección $M(1,0,-1)$ ; $M$ es el punto medio: $P'=2M-P$ ; $P'=(-1,0,-3)$
* ¿Qué usas para proyectar un punto sobre una **recta**? | Un plano perpendicular a la recta => Pasa por el punto y corta a la recta en la proyección. | Una recta paralela => No la toca. | Una recta perpendicular cualquiera => Hay infinitas y casi ninguna la corta.
* $M(1,2,0)$ es la proyección de $P(3,2,4)$. ¿Cuál es el simétrico? | $(-1,2,-4)$ => $2M-P$. | $(2,2,2)$ => Ese es el punto medio de $P$ y $M$. | $(4,4,4)$ => Has sumado $P+M$.
* La proyección de $P$ sobre un plano es el propio $P$. ¿Dónde está $P$? | En el plano => Ya está en el suelo: no cae. | En el origen => No hace falta. | Lejos del plano => Entonces la proyección sería otro punto.
num: Bajas de $P(4,0,0)$ al plano $x+y+z=1$ por la recta $(4+t,\,t,\,t)$. ¿Qué $t$ da la proyección? | -1 | => $4+3t=1$.
* ¿Qué recta usas para proyectar un punto sobre un **plano**? | La que pasa por él con el vector normal del plano => Baja derecha hasta el plano. | La que pasa por él y es paralela al plano => Esa nunca llega a tocarlo. | Cualquiera que pase por él y corte al plano => Solo la perpendicular da el punto más cercano.
? ¿Cómo se proyecta un punto sobre un plano? :: Con la recta que pasa por el punto y sigue la normal. Donde corta al plano está la proyección.
? ¿Cómo se proyecta un punto sobre una recta? :: Con el plano que pasa por el punto y es perpendicular a la recta. Donde la corta está la proyección.
? Si $M$ es la proyección de $P$, ¿cuál es su simétrico? :: $P'=2M-P$.
? ¿Qué punto es siempre el punto medio entre $P$ y su simétrico? :: Su proyección $M$.
! Dar la proyección cuando piden el simétrico.
! Buscar «la» recta perpendicular a otra: por cada punto pasan infinitas. Es más fácil con el plano perpendicular.
> Proyección o simétrico de un punto, y la perpendicular común a dos rectas.

# areas-volumenes | Áreas y volúmenes
idea: El producto vectorial mide baldosas y el mixto mide cajas.
## El paralelogramo
% esp 4 | vec 3 0 0 $\vec u$ & vec 1 0 3 $\vec v$ | para 3 0 0 1 0 3 $|\vec u\times\vec v|$ :: El módulo del producto vectorial
- Dos vectores que salen del mismo punto encierran un paralelogramo. ^1
- Su área es el **módulo** del producto vectorial. ^2
## El triángulo es la mitad
% esp 4 | para 3 0 0 1 0 3 | ! tri 0 0 0 3 0 0 1 0 3 la mitad & vec 3 0 0 $\overrightarrow{AB}$ & vec 1 0 3 $\overrightarrow{AC}$ :: $S=\frac12\,|\overrightarrow{AB}\times\overrightarrow{AC}|$
- Corta el paralelogramo por la diagonal: quedan dos triángulos iguales. ^1
- Así que el triángulo es **la mitad**. ^2
## La caja
% esp 4 | vec 3 0 0 $\vec u$ & vec 0 2 0 $\vec v$ & vec 1 1 3 $\vec w$ | caja 3 0 0 0 2 0 1 1 3 :: Volumen: el determinante de los tres, sin signo
- Tres vectores forman un **paralelepípedo**, una caja inclinada. ^1
- Su volumen es el producto mixto en valor absoluto. ^2
pre: El producto mixto te sale $-8$. ¿Cuánto mide la caja? | $8$ => El volumen va en valor absoluto. | $-8$ => Un volumen no es negativo. | $\frac{8}{6}$ => Eso es el tetraedro.
## El tetraedro es la sexta parte
% esp 4 | caja 3 0 0 0 3 0 0 0 3 | ! tetra 0 0 0 3 0 0 0 3 0 0 0 3 un sexto :: $V=\frac16\,|\det(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD})|$
- Un tetraedro es una pirámide de base triangular. ^2
- En la caja caben **seis** iguales de volumen. ^2
## Con una incógnita
% resuelve \tfrac16|6m|=2 => |6m|=12 => 6m=12\;\text{ o }\;6m=-12 :: el valor absoluto se abre en dos => m=2\;\text{ o }\;m=-2
- Si te dan el volumen y falta un número, plantea la ecuación. ^0
- Al quitar el valor absoluto salen **dos** posibilidades. ^2
- Da las dos, salvo que el enunciado descarte una. ^3
guia: Halla el área del triángulo $A(0,0,0)$, $B(2,0,0)$, $C(0,3,0)$.
ver: esp 3 | punto 0 0 0 $A$ & punto 2 0 0 $B$ & punto 0 3 0 $C$ | vec 2 0 0 & vec 0 3 0 | tri 0 0 0 2 0 0 0 3 0 ^1
paso: ¿Cuánto vale $\overrightarrow{AB}\times\overrightarrow{AC}$? | $(0,0,6)$ => Perpendicular al suelo. | $(6,0,0)$ => Los dos vectores están en el suelo. | $(2,3,0)$ => Has sumado.
paso num: ¿Cuánto mide ese vector? | 6 | => Es el área del paralelogramo.
paso num: ¿Cuál es el área del triángulo? | 3 | => La mitad.
fin: Es un triángulo rectángulo de catetos 2 y 3: también sale $\frac{2\cdot3}{2}$.
escribe: Halla el volumen del tetraedro de vértices $O(0,0,0)$, $A(2,0,0)$, $B(0,3,0)$ y $C(0,0,4)$. | Producto mixto de $\vec{OA}$, $\vec{OB}$ y $\vec{OC}$: 24 ; Es el volumen del paralelepípedo ; El tetraedro es la sexta parte: 4 ; Dices unidades cúbicas
num: $\det(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD})=-30$. ¿Cuánto vale el volumen del tetraedro? | 5 | => $\frac16\cdot|-30|=5$.
* El volumen de un tetraedro sale 0. ¿Qué pasa con los cuatro puntos? | Están en un mismo plano => No hay altura. | Son el mismo punto => No hace falta tanto. | Están alineados siempre => Basta con que estén en un plano.
* ¿Qué calculas para el área de un paralelogramo de lados $\vec u$ y $\vec v$? | $|\vec u\times\vec v|$ => El módulo del vectorial. | $|\vec u\cdot\vec v|$ => El escalar mide el ángulo. | $|\vec u|\cdot|\vec v|$ => Solo si son perpendiculares.
* El área pedida es 3 y te queda $|m-1|=3$. ¿Cuánto vale $m$? | $4$ o $-2$ => $m-1=3$ y $m-1=-3$. | Solo $4$ => Falta el caso negativo. | $4$ o $-4$ => Hay que despejar en cada caso.
num: $|\overrightarrow{AB}\times\overrightarrow{AC}|=10$. ¿Cuánto vale el área del triángulo $ABC$? | 5 | => El triángulo es la mitad del paralelogramo.
parejas: ¿Qué parte es? | Triángulo = un medio del paralelogramo ; Tetraedro = un sexto de la caja ; Pirámide con base de paralelogramo = un tercio de la caja
? ¿Cómo se calcula el área de un triángulo $ABC$ en el espacio? :: $S=\frac12\,|\overrightarrow{AB}\times\overrightarrow{AC}|$.
? ¿Cómo se calcula el volumen de un tetraedro $ABCD$? :: $V=\frac16\,|\det(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD})|$.
? ¿Cómo se calcula el volumen de un paralelepípedo? :: Con el valor absoluto del producto mixto de sus tres aristas.
? Un problema da el área y pide un parámetro. ¿Por qué suelen salir dos soluciones? :: Porque el valor absoluto se abre en dos ecuaciones.
! Olvidar el $\frac12$ del triángulo o el $\frac16$ del tetraedro.
> Hallar un vértice para que el área o el volumen valga un número dado.

# estrategia-geo | Estrategia: Geometría
idea: Haz un dibujo feo. Te dirá qué fórmula usar.
## Traduce la frase a un vector
% tabla Si dice… ; Usa… / Recta perpendicular a un plano ; Su normal como vector / Plano perpendicular a una recta ; El vector de la recta como normal / Recta paralela a otra ; El mismo vector / Plano que contiene dos direcciones ; Su producto vectorial
- Casi todos los ejercicios se resuelven encontrando **un punto y un vector**. ^0
- «Perpendicular» entre recta y plano: el vector de la recta es la normal del plano. ^2
- «Paralelo»: se copia el vector. ^3
- Dos direcciones: producto vectorial. ^4
## Qué ecuación de la recta te conviene
% tabla Si vas a… ; Escríbela en… / Cortarla con un plano ; Paramétricas / Buscar un punto que cumple algo ; Paramétricas / Ver si contiene un punto ; Continua
- Con paramétricas, un punto cualquiera tiene una sola incógnita, $t$. ^1
- Por eso son la mejor opción casi siempre. ^2
pre: ¿Dónde corta $x=1+t,\;y=2t,\;z=3$ al plano $x+y+z=10$? | En $(3,4,3)$ => $4+3t=10$, así que $t=2$. | En $(2,2,2)$ => Has puesto $t$ en las tres. | En $(1,0,3)$ => Es el punto con $t=0$.
## El truco del punto con t
% esp 4 | plano 0 0 1 0 & recta -1 0 -1 1 0 1 $r$ | punto 2 0 2 $t=3$ & une 2 0 2 2 0 0 $d$ | punto -2 0 -2 $t=-1$ & une -2 0 -2 -2 0 0 $d$ :: Dos puntos a la misma distancia, uno a cada lado
- «Halla los puntos de $r$ que están a distancia 2 del plano.» ^1
- Escribe el punto con $t$, pon la distancia y despeja. ^2
- Suelen salir **dos**, uno a cada lado. ^3
clasifica: ¿Qué vector buscas? | El normal de un plano: plano perpendicular a una recta, distancia a un plano ; El director de una recta: recta paralela a otra, recta perpendicular a un plano
guia: «Halla los puntos de $r$ que están a distancia 3 del plano $\pi$».
paso: ¿Cómo escribes un punto cualquiera de $r$? | Con $t$: $(1+t,\,2,\,-t)$ => Una sola incógnita. | Como $(x,y,z)$ => Son tres incógnitas. | Con un punto que elijas => No tiene por qué cumplirlo.
paso: ¿Qué ecuación planteas? | $d(P_t,\pi)=3$ => Queda un valor absoluto con $t$. | $P_t\in\pi$ => Eso es distancia 0. | $\vec v\cdot\vec n=3$ => Eso no mide distancias.
paso num: ¿Cuántas soluciones esperas normalmente? | 2 | => Una a cada lado del plano.
fin: Punto con $t$, distancia y dos soluciones.
escribe: Halla la recta que pasa por $P(1,1,1)$ y es paralela a los planos $x+y=0$ e $y+z=2$. | Su vector es perpendicular a las dos normales ; $(1,1,0)\times(0,1,1)=(1,-1,1)$ ; $x=1+t$, $y=1-t$, $z=1+t$ ; Compruebas que el vector da 0 con cada normal
* Buscas el plano perpendicular a una recta. ¿Qué normal le pones? | El vector de la recta => La recta ya va en perpendicular. | Un vector perpendicular al de la recta => Ese estaría dentro del plano. | El punto de la recta => Un punto no es una dirección.
* Vas a cortar una recta con un plano. ¿En qué forma la escribes? | Paramétricas => La sustituyes en el plano y despejas $t$. | Continua => Tendrías que despejar igualmente. | Implícitas => Te quedaría un sistema de tres ecuaciones.
* ¿Qué se escribe junto a cada vector en el examen? | De dónde sale => «La normal es el vector de $r$ porque son perpendiculares». | Cuánto mide => Solo si lo piden. | En qué unidades está => Los vectores no llevan unidades aquí.
* Buscas el plano que contiene a una recta y pasa por un punto de fuera. ¿Qué dos vectores del plano tienes ya? | El de la recta y el que va de ella al punto => Con dos vectores y un punto sale el plano. | El de la recta y el normal del plano => El normal es justo lo que falta. | El de la recta y otro perpendicular a ella => Hay infinitos perpendiculares, y casi ninguno está en el plano.
num: Un punto de la recta es $(t,\,2t,\,1)$ y está en el plano $x+y=6$. ¿Cuánto vale $t$? | 2 | => $t+2t=6$.
? ¿Qué dos cosas se buscan en casi cualquier ejercicio de rectas y planos? :: Un punto y un vector.
? ¿Qué forma de la recta conviene para cortarla con un plano? :: Las paramétricas: se sustituyen en el plano y se despeja $t$.
? ¿Cómo se escribe un punto cualquiera de una recta con una sola incógnita? :: Con las paramétricas, en función de $t$.
! Empezar a calcular sin haber decidido qué punto y qué vector buscas.
> Un repaso de tipos de ejercicio, para el día antes.
`).forEach(t => { window.SESIONES[t.id] = t; });
