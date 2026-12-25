PAU('cs', String.raw`
# 12.3.1
Se considera el sistema lineal de ecuaciones, dependiente del parámetro real $a$:
$$\begin{cases}x+ay-7z=4a-1\\x+(1+a)y-(a+6)z=3a+1\\ay-6z=3a-2\end{cases}$$
a) Discútase el sistema según los diferentes valores de $a$.
b) Resuélvase el sistema en el caso en el que tiene infinitas soluciones.
c) Resuélvase el sistema en el caso $a=-3$.
~ Restar dos ecuaciones casi iguales | discusion sistemas
> Segunda menos primera quita la $x$: $y+(1-a)z=2-a$. Se compara con la tercera.
## a)
- $|A|=\D{1 a -7;1 1+a -a-6;0 a -6}=a^2-a-6=(a-3)(a+2)$.
- Si $a=3$: $y-2z=-1$ y $3y-6z=7$ se contradicen.
- Si $a=-2$: $y+3z=4$ y $-2y-6z=-8$ son la misma.
= Determinado si $a\neq3$ y $a\neq-2$; incompatible si $a=3$; indeterminado si $a=-2$.
## b)
- $a=-2$: $y=4-3z$ y $x=-9+2y+7z=-1+z$.
= $x=-1+\lambda$, $y=4-3\lambda$, $z=\lambda$
## c)
- $a=-3$: $y+4z=5$ y $-3y-6z=-11$. De ahí $z=\frac23$, $y=\frac73$ y $x=-13+3y+7z$.
= $x=-\frac43$, $y=\frac73$, $z=\frac23$
! Olvidar que los términos independientes también dependen de $a$.
# 12.3.2
Una empresa vinícola tiene plantadas 1200 cepas de vid en una finca, produciendo cada cepa una media de 16 kg de uva. Existe un estudio previo que garantiza que por cada cepa que se añade a la finca, las cepas producen de media 0,01 kg menos de uva cada una. Determínese el número de cepas que se deben añadir a las existentes para que la producción de uvas de la finca sea máxima.
~ Más cepas, menos uva por cepa | optimizacion economia
> La producción es cepas por kilos de cada una, y las dos cantidades cambian con las cepas añadidas.
- $x$: cepas añadidas. $P(x)=(1200+x)(16-0.01x)=19200+4x-0.01x^2$.
- $P'(x)=4-0.02x=0$: $x=200$, y $P''(x)=-0.02<0$.
= 200 cepas más. Con 1400 cepas de 14 kg, la producción es de 19600 kg.
! Restar 0,01 kg solo a las cepas nuevas: baja la media de todas.
%f 0 | (1200+x)*(16-.01*x) ; 0 ; 500 | | -40 460 18400 20000
# 12.3.3
En un tribunal de la prueba de acceso a las enseñanzas universitarias oficiales de grado se han examinado 80 alumnos del colegio $A$, 70 alumnos del colegio $B$ y 50 alumnos del colegio $C$. La prueba ha sido superada por el 80 % de los alumnos del colegio $A$, el 90 % de los del colegio $B$ y por el 82 % de los del colegio $C$.
a) ¿Cuál es la probabilidad de que un alumno elegido al azar haya superado la prueba?
b) Un alumno elegido al azar no ha superado la prueba, ¿cuál es la probabilidad de que pertenezca al colegio $B$?
~ Tres colegios en un tribunal | bayes condicionada
> Los porcentajes dan números enteros de alumnos: se puede contar en vez de operar con decimales.
## a)
- Superan: $64+63+41=168$ de 200.
= $0.84$
## b)
- No superan: $16+7+9=32$, y 7 son de $B$.
= $\frac7{32}\approx0.2188$
! Dar 0,10 en b): es la probabilidad de suspender siendo de $B$.
# 12.3.4
Se supone que el peso en kilogramos de los alumnos de un colegio de Educación Primaria el primer día del curso se puede aproximar por una variable aleatoria con distribución normal de desviación típica igual a 2,8 kg. Una muestra aleatoria simple de 8 alumnos de ese colegio proporciona los siguientes resultados (en kg):
$$26\quad27.5\quad31\quad28\quad25.5\quad30.5\quad32\quad31.5$$
a) Determínese un intervalo de confianza con un nivel del 90 % para el peso medio de los alumnos de ese colegio el primer día de curso.
b) Determínese el tamaño muestral mínimo necesario para que el valor absoluto de la diferencia entre la media muestral y la media poblacional sea menor o igual que 0,9 kg con un nivel de confianza del 97 %.
~ El peso el primer día de curso | intervalos tamano
> La desviación típica es la de la población, 2,8: no se calcula con los ocho datos.
## a)
- $\overline x=\frac{232}8=29$ y $E=1.645*\frac{2.8}{\sqrt8}\approx1.63$.
= $(27.37;\,30.63)$ kg
## b)
- Para el 97 %, $z=2.17$. $\sqrt n>=\frac{2.17*2.8}{0.9}\approx6.751$ y $n>=45.58$.
= 46 alumnos
! Buscar 0,97 en la tabla en lugar de 0,985.
# 12.4.1
Un estadio de fútbol con capacidad para 72000 espectadores está lleno durante la celebración de un partido entre los equipos $A$ y $B$. Unos espectadores son socios del equipo $A$, otros lo son del equipo $B$, y el resto no son socios de ninguno de los equipos que están jugando. A través de la venta de localidades sabemos lo siguiente:
* No hay espectadores que sean socios de ambos equipos simultáneamente.
* Por cada 13 socios de alguno de los dos equipos hay 3 espectadores que no son socios.
* Los socios del equipo $B$ superan en 6500 a los socios del equipo $A$.
¿Cuántos socios de cada equipo hay en el estadio viendo el partido?
~ Socios en un estadio lleno | planteamiento sistemas
> «Por cada 13 socios, 3 que no lo son»: de cada 16 espectadores, 13 son socios.
- $x$: socios de $A$; $y$: socios de $B$. $x+y=\frac{13}{16}*72000=58500$ e $y=x+6500$.
- $2x+6500=58500$.
= 26000 socios de $A$ y 32500 de $B$ (y 13500 que no son socios).
! Calcular los socios como $\frac{3}{13}$ o $\frac{10}{13}$ del total.
# 12.4.2
Se considera la función real de variable real definida por:
$$f(x)=\begin{cases}x^2-4x+3&\text{si }x<=1\\-x^2+4x-3&\text{si }x>1\end{cases}$$
a) Estúdiese la continuidad y la derivabilidad de la función $f$.
b) Represéntese gráficamente la función $f$.
c) Calcúlese el área del recinto plano acotado limitado por la gráfica de $f$, el eje $OX$, el eje $OY$, y la recta $x=2$.
~ Una parábola que se da la vuelta | continuidad derivabilidad representacion areas
> El segundo trozo es el primero cambiado de signo: en el cero común, $x=1$, la gráfica hace un pico.
## a)
- Los dos trozos valen 0 en 1. Derivadas laterales: $2-4=-2$ y $-2+4=2$.
= Continua en $\mathbb{R}$; derivable en todos los puntos menos en $x=1$.
## b)
- Primer trozo: decrece desde arriba y pasa por $(0,3)$ y $(1,0)$. Segundo: vértice en $(2,1)$ y corte en $(3,0)$.
= Baja hasta $(1,0)$, sube hasta $(2,1)$ y vuelve a bajar.
## c)
- La función no es negativa en $[0,2]$. $\int_0^1(x^2-4x+3)\,dx=\frac43$ e $\int_1^2(-x^2+4x-3)\,dx=\frac23$.
= $2$ u²
! Integrar un solo trozo de 0 a 2.
%f 1 | x^2-4*x+3 ; -9 ; 1 & -x^2+4*x-3 ; 1 ; 9 | | -1.2 4.6 -3.4 5
%f 2 | x^2-4*x+3 ; -9 ; 1 & -x^2+4*x-3 ; 1 ; 9 | | -1.2 3.8 -1.6 4
%area 2 0 2 2
# 12.4.4
Se supone que el gasto que hacen los individuos de una determinada población en regalos de Navidad se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ y desviación típica igual a 45 euros.
a) Se toma una muestra aleatoria simple y se obtiene el intervalo de confianza $(251.6;\,271.2)$ para $\mu$, con un nivel de confianza del 95 %. Calcúlese la media muestral y el tamaño de la muestra elegida.
b) Se toma una muestra aleatoria simple de tamaño 64 para estimar $\mu$. Calcúlese el error máximo cometido por esa estimación con un nivel de confianza del 90 %.
~ Regalos de Navidad | intervalos tamano
> El centro del intervalo es la media muestral, y la mitad de su anchura, el error.
## a)
- $\overline x=\frac{251.6+271.2}2$ y $E=\frac{271.2-251.6}2=9.8$.
- $\sqrt n=\frac{1.96*45}{9.8}=9$.
= $\overline x=261.4$ euros y $n=81$
## b)
- $1.645*\frac{45}8$.
= $\approx9.25$ euros
! Tomar 19,6 como error.
# 12.4.3
Sean $A$ y $B$ dos sucesos de un experimento aleatorio tal que:
$$P(A\cap B)=0.1\quad P(\overline A\cap\overline B)=0.6\quad P(A|B)=0.5$$
Calcúlense:
a) $P(B)$.
b) $P(A\cup B)$.
c) $P(A)$.
d) $P(\overline B|\overline A)$.
Nota: $\overline S$ denota el suceso complementario del suceso $S$. $P(S|T)$ denota la probabilidad del suceso $S$ condicionada al suceso $T$.
~ Cuatro probabilidades en cadena | sucesos condicionada
> Que no ocurra ninguno es lo contrario de que ocurra alguno: $P(\overline A\cap\overline B)=1-P(A\cup B)$.
## a)
- $0.5=\frac{0.1}{P(B)}$.
= $0.2$
## b)
- $1-0.6$.
= $0.4$
## c)
- $0.4=P(A)+0.2-0.1$.
= $0.3$
## d)
- $\frac{P(\overline A\cap\overline B)}{P(\overline A)}=\frac{0.6}{0.7}$.
= $\frac67\approx0.8571$
! Escribir $P(\overline B|\overline A)=1-P(B|A)$.
# 12.5.1
Dadas las matrices $A=\M{1 0 1;2 2 2;3 -1 k}$, $X=\M{x;y;z}$ y $B=\M{0;2;1}$, se pide:
a) Para $k=4$, calcúlese el determinante de la matriz $3A^2$.
b) Para $k=2$, calcúlese (si existe) la matriz inversa $A^{-1}$.
c) Discútase la existencia de solución del sistema lineal $AX=B$ según los diferentes valores del parámetro $k$.
~ Un determinante para tres preguntas | determinantes inversa discusion
> $|A|=2k-6$ sirve en los tres apartados: conviene calcularlo una vez, con $k$.
## a)
- $|A|=2$ con $k=4$. Al ser de orden 3, $|3A^2|=3^3*|A|^2=27*4$.
= $108$
## b)
- $|A|=-2$. La traspuesta de los adjuntos es $\M{6 -1 -2;2 -1 0;-8 1 2}$.
= $A^{-1}=\M{-3 1/2 1;-1 1/2 0;4 -1/2 -1}$
## c)
- Si $k=3$: la primera es $x+z=0$. La segunda da $y=1$ y la tercera, $-y=1$.
= Si $k\neq3$, solución única; si $k=3$, no tiene solución.
! Escribir $|3A^2|=3|A|^2$: el 3 sale de cada una de las tres filas.
# 12.5.2
Se considera la función real de variable real $f(x)=\dfrac{4-2x}{x^2}$.
a) Determínense los máximos y mínimos locales y los intervalos de crecimiento y decrecimiento de la función $f$.
b) Hállense los puntos de inflexión y los intervalos de concavidad y convexidad de $f$.
c) Determínense las asíntotas y los puntos de corte con los ejes. Esbócese la gráfica de $f$.
~ Estudio completo de una racional | monotonia curvatura limites representacion
> Escrita como $4x^{-2}-2x^{-1}$, se deriva dos veces sin usar la regla del cociente.
## a)
- $f'(x)=-\frac8{x^3}+\frac2{x^2}=\frac{2x-8}{x^3}=0$ en $x=4$. $f(4)=-\frac14$.
= Crece en $(-\infty,0)$ y $(4,+\infty)$; decrece en $(0,4)$. Mínimo local en $\left(4,-\frac14\right)$; no hay máximos.
## b)
- $f''(x)=\frac{24-4x}{x^4}=0$ en $x=6$. $f(6)=-\frac29$.
= Forma $\cup$ en $(-\infty,0)$ y $(0,6)$; forma $\cap$ en $(6,+\infty)$. Inflexión en $\left(6,-\frac29\right)$.
## c)
- En 0 el numerador vale 4 y el denominador es positivo a los dos lados: $+\infty$. En el infinito tiende a 0.
= Vertical $x=0$ y horizontal $y=0$. Solo corta en $(2,0)$: no corta al eje $OY$.
! Poner un máximo en $x=0$ porque pasa de crecer a decrecer: ahí la función no existe.
%f 2 | (4-2*x)/x^2 | | -8 14 -1.2 5
# 12.5.3
Una ferretería tiene en su almacén bombillas de bajo consumo: 500 bombillas de 20 W, 300 de 15 W y 200 de 12 W. Los controles de calidad realizados por la empresa que fabrica las bombillas han permitido determinar las probabilidades de fallo de cada tipo de producto durante la primera hora de encendido, siendo de 0,03 para las bombillas de 20 W, de 0,02 para las de 15 W y de 0,01 para las bombillas de 12 W.
a) Se elige al azar una bombilla del almacén, ¿cuál es la probabilidad de que se produzca un fallo durante la primera hora de encendido?
b) Se somete al control de calidad una bombilla del almacén elegida al azar y falla en su primera hora de encendido, ¿cuál es la probabilidad de que sea una bombilla de 20 W?
~ Bombillas de tres potencias | bayes condicionada
> De 1000 bombillas fallarían 15 de 20 W, 6 de 15 W y 2 de 12 W: 23 en total.
## a)
- $0.5*0.03+0.3*0.02+0.2*0.01$.
= $0.023$
## b)
- $\frac{0.015}{0.023}$.
= $\frac{15}{23}\approx0.6522$
! Usar las potencias, 20, 15 y 12, como si fueran cantidades.
# 12.5.4
El consumo anual de carne en un cierto país se puede aproximar por una variable aleatoria con distribución normal con desviación típica 16 kg.
a) Se toma una muestra aleatoria simple de 64 residentes y se obtiene un consumo medio de 42 kg de carne al año. Determínese un intervalo de confianza con un nivel del 90 % para el consumo anual medio de carne en dicho país.
b) ¿Qué tamaño mínimo debería tener la muestra para garantizar, con el mismo nivel de confianza, que el error de la estimación del consumo anual medio sea menor que 1 kg?
~ El consumo de carne de un país | intervalos tamano
> Para bajar el error de 3,29 a 1 hace falta una muestra casi once veces mayor.
## a)
- $E=1.645*\frac{16}8=3.29$.
= $(38.71;\,45.29)$ kg
## b)
- $1.645*\frac{16}{\sqrt n}<1$: $\sqrt n>26.32$ y $n>692.74$.
= 693 residentes
! Olvidar elevar al cuadrado y contestar 27.
# 12.6.1
Una compañía aérea oferta hasta un máximo de 60 plazas en sus vuelos diarios entre Madrid y Lisboa. Las plazas de clase turista se ofrecen a 40 euros, mientras que las de primera clase tienen un precio de venta de 75 euros. Por normativa internacional, el número de plazas ofertadas de primera clase debe ser inferior o igual al doble de las plazas de clase turista y superior o igual a la mitad de las plazas de dicha clase turista. Además, por motivos de estrategia empresarial, la compañía tiene que ofrecer como mínimo 10 plazas de clase turista.
¿Qué número de plazas de cada clase se deben ofertar diariamente con el objetivo de maximizar los ingresos de la aerolínea? Determínese dicho ingreso máximo.
~ Plazas de un vuelo a Lisboa | pl planteamiento
> Primera clase es más cara: conviene llevar al límite la condición de «el doble de las de turista».
- $x$: plazas de turista; $y$: de primera. $x+y<=60$, $\frac x2<=y<=2x$, $x>=10$. Ingresos: $40x+75y$.
- Recinto de vértices $(10,5)$, $(40,20)$, $(20,40)$ y $(10,20)$.
- Los ingresos son, en ese orden, 775, 3100, 3800 y 1900.
= 20 plazas de turista y 40 de primera clase, con un ingreso de 3800 €.
! Escribir al revés «$y$ es como mucho el doble de $x$».
%op 20,40 40*x+75*y
# 12.6.2
Se considera la función real de variable real definida por
$$f(x)=ax^2-\frac bx$$
a) Hállense los valores de $a$ y $b$ para que la recta tangente a la gráfica de $f$ en $x=1$ tenga como ecuación $y=3x-2$.
b) Hállense los valores de $a$ y $b$ para que la función $f$ tenga en $(1,0)$ un punto de inflexión.
c) Hállense los valores de $a$ y $b$ de manera que $f$ no tenga asíntotas y $\displaystyle\int_0^1f(x)\,dx=1$.
~ Tres condiciones sobre la misma función | derivadas curvatura limites definida
> Cada frase se traduce en ecuaciones: tangente, dos; inflexión en un punto dado, otras dos; sin asíntotas, una.
## a)
- $f(1)=3-2=1$: $a-b=1$. $f'(x)=2ax+\frac b{x^2}$ y $f'(1)=2a+b=3$.
= $a=\frac43$, $b=\frac13$
## b)
- $f(1)=a-b=0$. $f''(x)=2a-\frac{2b}{x^3}$ y $f''(1)=2a-2b=0$: es la misma condición.
- Con $a=b$, $f''(x)=2a\left(1-\frac1{x^3}\right)$ cambia de signo en 1 si $a\neq0$.
= $a=b$, con cualquier valor distinto de 0.
## c)
- Si $b\neq0$ hay una vertical en $x=0$: $b=0$. $\int_0^1ax^2dx=\frac a3=1$.
= $a=3$, $b=0$
! Pensar que en b) falta un dato: las dos ecuaciones son iguales y hay infinitas soluciones.
%f 0 | (4/3)*x^2-1/(3*x) | 3*x-2 | -2.4 2.8 -5 8
# 12.6.3
Los 30 alumnos de una Escuela de Idiomas estudian obligatoriamente Inglés y Francés. En las pruebas finales de estas materias se han obtenido los siguientes resultados: 18 han aprobado Inglés, 14 han aprobado Francés y 6 han aprobado los dos idiomas.
a) Se elige un estudiante al azar, ¿cuál es la probabilidad de que no haya aprobado ni Inglés ni Francés?
b) Se elige un estudiante al azar de entre los aprobados de Francés, ¿cuál es la probabilidad de que también haya aprobado Inglés?
~ Aprobados en dos idiomas | sucesos condicionada
> «De entre los aprobados de Francés» cambia el total: ya no son 30, son 14.
## a)
- Aprueban alguno: $18+14-6=26$. No aprueban ninguno: 4 de 30.
= $\frac2{15}\approx0.1333$
## b)
- 6 de 14.
= $\frac37\approx0.4286$
! Sumar $18+14=32$, más que los alumnos que hay.
# 12.6.4
Se considera una variable aleatoria con distribución normal de media $\mu$ y desviación típica $\sigma$. Sea $\overline X$ la media en una muestra aleatoria simple de tamaño 100 elementos.
a) Determínese el valor de $\sigma$ sabiendo que $I=(125.2;\,144.8)$ es un intervalo de confianza con un nivel del 95 % para la media poblacional $\mu$.
b) Si $\sigma=20$, calcúlese la probabilidad $P(1<\mu-\overline X<4)$.
~ La desviación escondida en un intervalo | intervalos media-muestral
> $\mu-\overline X$ sigue una normal de media 0: no hace falta saber cuánto vale $\mu$.
## a)
- $E=\frac{144.8-125.2}2=9.8$ y $1.96*\frac\sigma{10}=9.8$.
= $\sigma=50$
## b)
- La desviación de la media es $\frac{20}{10}=2$: $P(0.5<Z<2)=0.9772-0.6915$.
= $0.2857$
! Usar en b) la $\sigma$ de a).
# 12.1.1
Se considera el siguiente sistema lineal de ecuaciones dependiente del parámetro real $k$
$$\begin{cases}x+ky+kz=k\\x+y+z=k\\ky+2z=k\end{cases}$$
a) Discútase el sistema según los diferentes valores de $k$.
b) Resuélvase el sistema en el caso en que tenga infinitas soluciones.
c) Resuélvase el sistema para $k=4$.
~ Un parámetro en todas partes | discusion sistemas
> Primera menos segunda: $(k-1)(y+z)=0$. De ahí sale casi todo.
## a)
- $|A|=\D{1 k k;1 1 1;0 k 2}=k^2-3k+2=(k-1)(k-2)$.
- Si $k=1$: las dos primeras son la misma ecuación.
- Si $k=2$: la resta da $y+z=0$, y la tercera, $y+z=1$.
= Determinado si $k\neq1$ y $k\neq2$; indeterminado si $k=1$; incompatible si $k=2$.
## b)
- $k=1$: $y=1-2z$ y $x=1-y-z=z$.
= $x=\lambda$, $y=1-2\lambda$, $z=\lambda$
## c)
- $k=4$: $y+z=0$, y con la tercera, $4y-2y=4$. $y=2$, $z=-2$ y $x=4-0$.
= $x=4$, $y=2$, $z=-2$
! Dividir entre $k-1$ antes de estudiar el caso $k=1$.
# 12.1.2
Una empresa de productos de limpieza fabrica cajas de cartón con tapa, para comercializar un determinado tipo de detergente. Las cajas son prismas rectos de 9000 cm³ de volumen y base rectangular de largo igual al doble de su anchura. Calcúlense las dimensiones en centímetros (largo, anchura, altura) que ha de tener cada caja para que la superficie de cartón empleada en su fabricación sea mínima.
~ La caja que gasta menos cartón | optimizacion
> El volumen fijo permite quitar una letra: la altura se escribe con la anchura.
- $x$: anchura; $2x$: largo; $h$: altura. $2x^2h=9000$, $h=\frac{4500}{x^2}$.
- Con tapa: $S=2*2x^2+2xh+2*2xh=4x^2+6xh=4x^2+\frac{27000}x$.
- $S'(x)=8x-\frac{27000}{x^2}=0$: $x^3=3375$, $x=15$. $S''(x)=8+\frac{54000}{x^3}>0$.
= 30 cm de largo, 15 cm de anchura y 20 cm de altura (2700 cm² de cartón).
! Olvidar la tapa y contar la base una sola vez.
%f 0 | 4*x^2+27000/x ; 1 ; 60 | | -2 36 -600 7000
# 12.1.3
Una bolsa contiene dos monedas equilibradas. Una de las monedas tiene cara y cruz y la otra tiene dos caras. Se elige al azar una moneda de la bolsa y se lanza dos veces consecutivas con independencia, observándose dos caras. ¿Cuál es la probabilidad de que la moneda elegida sea la moneda de dos caras?
~ La moneda trucada | bayes condicionada
> La moneda normal también puede dar dos caras, pero solo una de cada cuatro veces.
- $P(\text{dos caras})=\frac12*\frac14+\frac12*1=\frac58$.
- $\frac{1/2}{5/8}$.
= $\frac45=0.8$
! Contestar $\frac12$ sin usar lo que se ha observado.
# 12.1.4
Se supone que la concentración de CO₂ en el aire de una determinada región, medida en partes por millón (ppm), se puede aproximar por una variable aleatoria con distribución normal de desviación típica igual a 20 ppm.
a) Calcúlese el número mínimo de observaciones necesarias para que el valor absoluto de la diferencia entre la media de la población y la media muestral sea menor o igual que 2 ppm con un nivel de confianza mayor o igual que el 95 %.
b) Determínese un intervalo de confianza del 95 % para la concentración media de CO₂ en el aire de la región si la muestra elegida contiene 121 observaciones y la concentración media muestral es igual a 350 ppm.
~ El CO₂ del aire | tamano intervalos
> Con 121 observaciones el error pasa de 3 ppm: para bajar a 2 hace falta más del triple.
## a)
- $1.96*\frac{20}{\sqrt n}<=2$: $\sqrt n>=19.6$ y $n>=384.16$.
= 385 observaciones
## b)
- $E=1.96*\frac{20}{11}\approx3.56$.
= $(346.44;\,353.56)$ ppm
! Redondear 384,16 a 384.
# 12.2.1
Se considera la matriz $A=\M{a 1;3 a}$
a) Calcúlense los valores de $a$ para los cuales no existe la matriz inversa $A^{-1}$.
b) Para $a=2$, calcúlese la matriz $B=\left(A^{-1}A^T\right)^2$.
c) Para $a=2$, calcúlese la matriz $X$ que satisface la ecuación matricial:
$$AX-A^2=A^T$$
**Nota.** $A^T$ representa a la matriz traspuesta de $A$.
~ Reaprovechar un producto | inversa potencias ecmatriciales
> Al despejar en c) sale $X=A+A^{-1}A^T$, y ese producto ya se ha calculado en b).
## a)
- $|A|=a^2-3=0$.
= $a=\sqrt3$ y $a=-\sqrt3$
## b)
- $|A|=1$ y $A^{-1}=\M{2 -1;-3 2}$. $A^{-1}A^T=\M{2 -1;-3 2}\M{2 3;1 2}=\M{3 4;-4 -5}$.
= $B=\M{-7 -8;8 9}$
## c)
- $X=A^{-1}(A^2+A^T)=A+A^{-1}A^T=\M{2 1;3 2}+\M{3 4;-4 -5}$.
= $X=\M{5 5;-1 -3}$
! Elevar al cuadrado cada número en b).
# 12.2.2
Se considera la función real de variable real definida por:
$$f(x)=\begin{cases}2x+2&\text{si }x<0\\ax^2+bx+c&\text{si }0<=x<=3\\3-x&\text{si }x>3\end{cases}$$
a) Calcúlense $a$, $b$ y $c$, para que la función $f$ sea continua en todos los puntos y derivable en $x=0$.
b) Para $a=0$, calcúlense $b$, $c$, para que la función $f$ sea continua en todos los puntos y calcúlese el área del recinto plano acotado limitado por la gráfica de $f$ y el eje $OX$.
c) Para $a=b=1$, $c=2$, calcúlese la integral definida $\displaystyle\int_{-1}^3f(x)\,dx$.
~ Un tramo que une dos rectas | continuidad derivabilidad areas definida
> El trozo de en medio tiene que salir a la altura 2 en $x=0$ y llegar a la altura 0 en $x=3$.
## a)
- En 0: $c=2$, y con las derivadas, $b=2$. En 3: $9a+3b+c=0$, así que $9a=-8$.
= $a=-\frac89$, $b=2$, $c=2$
## b)
- $c=2$ y $3b+2=0$. El recinto es un triángulo de base 4, de $-1$ a 3, y altura 2.
= $b=-\frac23$, $c=2$; el área es 4 u².
## c)
- $\int_{-1}^0(2x+2)\,dx=1$ e $\int_0^3(x^2+x+2)\,dx=9+\frac92+6=\frac{39}2$.
= $\frac{41}2$
! Exigir en a) que sea derivable también en 3: no se pide.
%f 0 | 2*x+2 ; -9 ; 0 & -8*x^2/9+2*x+2 ; 0 ; 3 & 3-x ; 3 ; 9 | | -3 5.4 -4 4.4
%f 1 | 2*x+2 ; -9 ; 0 & 2-2*x/3 ; 0 ; 3 & 3-x ; 3 ; 9 | | -2.4 4.8 -2 3.2
%area 1 -1 3 4
# 12.2.3
Una escuela de natación ofrece cursos de iniciación y perfeccionamiento en las categorías pre-benjamín (7-8 años), benjamín (9-10 años) y alevín (11-12 años). La siguiente tabla contiene la información con el número de nadadores matriculados en cada curso:
[tabla ; Pre-benjamín ; Benjamín ; Alevín ; Total | Iniciación ; 120 ; 70 ; 10 ; 200 | Perfeccionamiento ; 40 ; 90 ; 150 ; 280 | Total ; 160 ; 160 ; 160 ; 480]
Se elige al azar un nadador de la escuela.
a) ¿Cuál es la probabilidad de que esté en el curso de iniciación?
b) ¿Cuál es la probabilidad de que esté en el curso de perfeccionamiento o bien sea alevín?
c) Si el nadador elegido es un benjamín, ¿cuál es la probabilidad de que esté en el curso de perfeccionamiento?
d) Si el nadador elegido está en el curso de iniciación, ¿cuál es la probabilidad de que sea benjamín?
~ Leer una tabla de nadadores | sucesos condicionada
> En c) y d) el «si» cambia el total: se divide entre la columna o entre la fila, no entre 480.
## a)
- 200 de 480.
= $\frac5{12}\approx0.4167$
## b)
- Los 280 de perfeccionamiento más los 10 alevines de iniciación: 290 de 480.
= $\frac{29}{48}\approx0.6042$
## c)
- 90 de los 160 benjamines.
= $\frac9{16}=0.5625$
## d)
- 70 de los 200 de iniciación.
= $0.35$
! Sumar $280+160$ en b): los 150 alevines de perfeccionamiento se contarían dos veces.
# 12.2.4
Se supone que la tensión de un tipo de línea eléctrica se puede aproximar por una variable aleatoria con distribución normal de media $\mu=100$ V y desviación típica $\sigma=10$ V. ¿Cuál es la distribución de la tensión media de cuatro líneas eléctricas de ese tipo, tomadas al azar y con independencia?
~ La media de cuatro líneas | media-muestral
> Al hacer la media de cuatro, el centro no cambia y la desviación se divide entre $\sqrt4$.
- La media de una muestra de una normal también es normal, con media $\mu$ y desviación típica $\frac\sigma{\sqrt n}=\frac{10}{\sqrt4}$.
= Normal de media 100 V y desviación típica 5 V.
! Dividir entre 4 en lugar de entre $\sqrt4$.
# 12.7.1
Un pintor dispone de dos tipos de pintura para realizar su trabajo. El primer tipo de pintura tiene un rendimiento de 3 m² por litro, con un coste de 1 euro por litro. El segundo tipo de pintura tiene un rendimiento de 4 m² por litro, con un coste de 1,2 euros por litro. Con ambos tipos de pintura se puede pintar a un ritmo de 1 litro cada 10 minutos. El pintor dispone de un presupuesto de 480 euros y no puede pintar durante más de 75 horas. Además, debe utilizar al menos 120 litros de cada tipo de pintura. Determínese la cantidad de pintura que debe utilizar de cada tipo si su objetivo es pintar la máxima superficie posible. Indíquese cuál es esa superficie máxima.
~ Dinero, horas y litros de pintura | pl planteamiento
> Las horas hay que pasarlas a litros: a 6 litros por hora, 75 horas son 450 litros.
- $x$ e $y$: litros del primer y del segundo tipo. $x+1.2y<=480$, $x+y<=450$, $x>=120$, $y>=120$. Superficie: $3x+4y$.
- Recinto de vértices $(120,120)$, $(330,120)$, $(300,150)$ y $(120,300)$.
- La superficie es, en ese orden, 840, 1470, 1500 y 1560.
= 120 litros del primer tipo y 300 del segundo: 1560 m².
! Mezclar minutos y horas en la restricción del tiempo.
%op 120,300 3*x+4*y
# 12.7.2
Se considera la función real de variable real definida por: $f(x)=\dfrac{x(2x-1)}{x-1}$.
a) Determínense las asíntotas de $f$. Calcúlense los extremos relativos de $f$.
b) Represéntese gráficamente la función $f$.
c) Calcúlese $\displaystyle\int_2^5\frac{f(x)}{x^2}\,dx$.
~ Dividir antes de estudiar | limites monotonia representacion definida
> $f(x)=2x+1+\frac1{x-1}$: se ve la oblicua y la derivada se calcula en una línea.
## a)
- En 1 el numerador vale 1. $\frac1{x-1}->0$ en el infinito.
- $f'(x)=2-\frac1{(x-1)^2}=0$: $x-1=\pm\frac{\sqrt2}2$.
= Vertical $x=1$ y oblicua $y=2x+1$. Máximo relativo en $\left(1-\frac{\sqrt2}2,\,3-2\sqrt2\right)$ y mínimo relativo en $\left(1+\frac{\sqrt2}2,\,3+2\sqrt2\right)$.
## b)
- Cortes con los ejes: $(0,0)$ y $\left(\frac12,0\right)$. Máximo en $(0.29;\,0.17)$ y mínimo en $(1.71;\,5.83)$.
= Dos ramas, una a cada lado de $x=1$, que se pegan a $y=2x+1$.
## c)
- $\frac{f(x)}{x^2}=\frac{2x-1}{x^2-x}$, y el numerador es la derivada del denominador: $\left[\ln(x^2-x)\right]_2^5=\ln20-\ln2$.
= $\ln10\approx2.3026$
! Integrar $f(x)$ y dividir después entre $x^2$.
%f 1 | x*(2*x-1)/(x-1) | 2*x+1 | -4 6 -9 17
# 12.7.3
Se dispone de cinco cajas opacas. Una contiene una bola blanca, dos contienen una bola negra y las otras dos están vacías. Un juego consiste en ir seleccionando al azar y secuencialmente una caja no seleccionada previamente hasta obtener una que contenga una bola. Si la bola de la caja seleccionada es blanca, el jugador gana; si es negra, el jugador pierde.
a) Calcúlese la probabilidad de que el jugador gane.
b) Si el jugador ha perdido, ¿cuál es la probabilidad de que haya seleccionado una sola caja?
~ Cajas con premio, sin premio y vacías | condicionada sucesos
> Las cajas vacías solo retrasan el final: lo que decide es cuál de las tres bolas aparece primero.
## a)
- Gana a la primera, a la segunda o a la tercera: $\frac15+\frac25*\frac14+\frac25*\frac14*\frac13=\frac15+\frac1{10}+\frac1{30}$.
= $\frac13$
## b)
- Perder con una sola caja es sacar negra a la primera, $\frac25$. Perder, $1-\frac13=\frac23$.
= $\frac{2/5}{2/3}=\frac35$
! Contestar $\frac15$ en a) por no contar los casos con cajas vacías delante.
# 12.7.4
La duración en kilómetros de los neumáticos de una cierta marca se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica igual a 3000 kilómetros.
a) Se toma una muestra aleatoria simple de 100 neumáticos y se obtiene una media muestral de 48000 kilómetros. Determínese un intervalo de confianza con un nivel del 90 % para $\mu$.
b) Calcúlese el tamaño mínimo que debe tener la muestra para que el valor absoluto de la diferencia entre la media de la muestra y $\mu$ sea menor o igual a 1000 kilómetros con probabilidad mayor o igual que 0,95.
~ Cuánto dura un neumático | intervalos tamano
> «Con probabilidad mayor o igual que 0,95» es otra forma de dar el nivel de confianza.
## a)
- $E=1.645*\frac{3000}{10}=493.5$.
= $(47506.5;\,48493.5)$ km
## b)
- $1.96*\frac{3000}{\sqrt n}<=1000$: $\sqrt n>=5.88$ y $n>=34.57$.
= 35 neumáticos
! Usar 1,645 también en b).
# 12.8.1
Se considera el siguiente sistema de ecuaciones, dependiente del parámetro real $k$:
$$\begin{cases}x+y+z=2\\x+ky+2z=5\\kx+y+z=1\end{cases}$$
a) Discútase el sistema según los diferentes valores de $k$.
b) Resuélvase el sistema para $k=0$.
c) Resuélvase el sistema para $k=2$.
~ La primera y la tercera se parecen | discusion sistemas
> Tercera menos primera: $(k-1)x=-1$. Con $k=1$ es imposible, y con otro valor da $x$ directamente.
## a)
- $|A|=\D{1 1 1;1 k 2;k 1 1}=-k^2+3k-2=-(k-1)(k-2)$.
- Si $k=1$: la resta da $0=-1$.
- Si $k=2$: $x=-1$, y las dos primeras dan las dos $y+z=3$.
= Determinado si $k\neq1$ y $k\neq2$; incompatible si $k=1$; indeterminado si $k=2$.
## b)
- $-x=-1$: $x=1$. De la segunda, $z=2$, y de la primera, $y=-1$.
= $x=1$, $y=-1$, $z=2$
## c)
- $x=-1$ e $y=3-z$.
= $x=-1$, $y=3-\lambda$, $z=\lambda$
! Dar por incompatibles los dos valores que anulan el determinante.
# 12.8.2
Se considera la función real de variable real definida por:
$$f(x)=\begin{cases}ax+b&\text{si }x<=1\\x^3-x^2+1&\text{si }x>1\end{cases}$$
a) Calcúlense los valores de $a$ y $b$ para los que la función $f$ es continua y derivable.
b) Para $a=0$ y $b=1$, hállese la ecuación de la recta tangente a la gráfica de $f$ en los puntos en los que dicha tangente es paralela a la recta $y-8x=1$.
c) Sea $g$ la función real de variable real definida por $g(x)=1-2x^2$. Para $a=1$ y $b=0$, calcúlese el área de la región plana acotada limitada por la gráfica de $f$ y la gráfica de $g$.
~ Recta y curva: unir, tocar y encerrar | derivabilidad derivadas areas
> Con trozos, cada solución se comprueba: solo vale si cae en la zona de su fórmula.
## a)
- Continua en 1: $a+b=1$. Derivable: $a=3-2=1$.
= $a=1$, $b=0$
## b)
- Pendiente 8: $3x^2-2x=8$ da $x=2$ y $x=-\frac43$, que no es mayor que 1. $f(2)=5$. El primer trozo es horizontal.
= $y=8x-11$
## c)
- $x=1-2x^2$: $x=-1$ y $x=\frac12$. Para $x>1$, $x^3+x^2=0$ no tiene solución.
- $\int_{-1}^{1/2}(1-2x^2-x)\,dx=\frac7{24}+\frac56$.
= $\frac98$ u²
! Dar en b) una segunda tangente en $x=-\frac43$.
%f 1 | 1 ; -9 ; 1 & x^3-x^2+1 ; 1 ; 9 | 8*x-11 | -2 3.4 -4 12
%f 2 | 1-2*x^2 | x | -2 1 -3 2
%area 2 -1 0.5 9/8
# 12.8.3
Se consideran dos sucesos $A$ y $B$ tal que:
$$P(A)=\frac13\quad P(B|A)=\frac14\quad P(A\cup B)=\frac12$$
Calcúlese razonadamente:
a) $P(A\cap B)$.
b) $P(B)$.
c) $P(\overline B|A)$.
d) $P(\overline A|\overline B)$.
Nota: $\overline S$ denota el suceso complementario del suceso $S$. $P(S|T)$ denota la probabilidad del suceso $S$ condicionada al suceso $T$.
~ De una condicionada a todas las demás | sucesos condicionada
> $P(B)$ sale igual que $P(B|A)$: los sucesos son independientes, y eso sirve para comprobar el final.
## a)
- $P(A)*P(B|A)=\frac13*\frac14$.
= $\frac1{12}$
## b)
- $\frac12=\frac13+P(B)-\frac1{12}$.
= $\frac14$
## c)
- $1-P(B|A)$.
= $\frac34$
## d)
- $\frac{1-P(A\cup B)}{1-P(B)}=\frac{1/2}{3/4}$.
= $\frac23$, que coincide con $P(\overline A)$
! Calcular d) como $1-P(A|B)$: cambia también la condición.
# 12.8.4
El tiempo de espera para ser atendido en un cierto establecimiento se puede aproximar por una variable aleatoria con distribución normal de media $\mu$ desconocida y desviación típica igual a 3 minutos. Se toma una muestra aleatoria simple de tamaño 121.
a) Calcúlese la probabilidad de que el valor absoluto de la diferencia entre la media de la muestra y $\mu$ sea mayor que 0,5 minutos.
b) Determínese un intervalo de confianza con un nivel del 95 % para $\mu$, si la media de la muestra es igual a 7 minutos.
~ El tiempo de espera | media-muestral intervalos
> Es poco probable alejarse más de medio minuto, y por eso el intervalo de b) mide solo un minuto.
## a)
- $\frac3{11}\approx0.2727$ y $\frac{0.5}{0.2727}\approx1.83$.
- $2(1-0.9664)$.
= $0.0672$
## b)
- $E=1.96*\frac3{11}\approx0.53$.
= $(6.47;\,7.53)$ minutos
! Quedarse con una sola cola en a).
`);
