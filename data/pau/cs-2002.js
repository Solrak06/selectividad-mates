PAU('cs', String.raw`
# 2.3.1
Dadas las matrices
$$A=\M{2 1 -1},\quad B=\M{3;-2;1},\quad X=\M{x;y;z},\quad C=\M{4;-2;0}$$
a) Calcular las matrices $M=AB$ y $N=BA$.
b) Calcular $P^{-1}$, siendo $P=(N-I)$, donde $I$ representa la matriz identidad.
c) Resolver el sistema $PX=C$.
~ Fila por columna y columna por fila | matrices inversa sistemas
> $AB$ es un solo número y $BA$ una matriz $3\times3$: el orden lo cambia todo.
## a)
- $AB=2*3+1*(-2)+(-1)*1$. En $BA$, cada fila es $A$ multiplicada por un número de $B$.
= $M=(3)$ y $N=\M{6 3 -3;-4 -2 2;2 1 -1}$
## b)
- $P=\M{5 3 -3;-4 -3 2;2 1 -2}$ y $|P|=2$. La traspuesta de los adjuntos, entre 2.
= $P^{-1}=\frac12\M{4 3 -3;-4 -4 2;2 1 -3}$
## c)
- $X=P^{-1}C=\frac12\M{4*4+3*(-2);-4*4-4*(-2);2*4+1*(-2)}$.
= $x=5$, $y=-4$, $z=3$
! Restar 1 a todos los elementos de $N$, y no solo a la diagonal.
# 2.3.2
a) Hallar las coordenadas del mínimo de la curva $y=x^2-4x-5$.
b) Calcular el área del triángulo limitado por el eje $OX$ y las tangentes a la curva dada en los puntos de intersección de dicha curva con el eje $OX$.
~ Un triángulo de tangentes | derivadas areas
> La parábola es simétrica: las dos tangentes se cortan justo debajo del mínimo.
## a)
- $y'=2x-4=0$: $x=2$, $y=4-8-5$.
= $(2,-9)$
## b)
- Cortes con el eje: $x=-1$ y $x=5$, con pendientes $-6$ y 6. Tangentes: $y=-6x-6$ e $y=6x-30$.
- Se cortan en $(2,-18)$. Base 6 y altura 18: $\frac{6*18}2$.
= 54 u²
! Usar $-9$, el mínimo de la parábola, como altura del triángulo.
%f 0 | x^2-4*x-5 | | -2.4 6.4 -12 9
# 2.3.3
Se tienen tres cajas iguales. La primera contiene 3 bolas blancas y 4 negras; la segunda contiene 5 bolas negras y, la tercera, 4 blancas y 3 negras.
a) Se elige una caja al azar, y luego se extrae una bola, ¿cuál es la probabilidad de que la bola extraída sea negra?
b) Si se extrae una bola negra de una de las cajas, ¿cuál es la probabilidad de que proceda de la segunda caja?
~ Tres cajas | bayes condicionada
> La segunda caja solo tiene bolas negras: de ella sale negra seguro.
## a)
- $\frac13*\frac47+\frac13*1+\frac13*\frac37=\frac13*2$.
= $\frac23\approx0.6667$
## b)
- $\frac{1/3}{2/3}$.
= $\frac12$
! Juntar las bolas de las tres cajas, $\frac{12}{19}$.
# 2.3.4
Se quiere comprobar si una máquina destinada al llenado de envases de agua mineral ha sufrido desajuste. Una muestra aleatoria de diez envases de esta máquina ha proporcionado los siguientes resultados:
$$0.49\quad0.52\quad0.51\quad0.48\quad0.53\quad0.55\quad0.49\quad0.50\quad0.52\quad0.49$$
Suponiendo que la cantidad de agua mineral que este tipo de máquinas deposita en cada envase sigue una distribución normal de media 0,5 litros y una desviación típica de 0,02 litros, se desea contrastar si el contenido medio de los envases de esta máquina es de 0,5 litros, con un nivel de significación del 5 %.
a) Plantear la hipótesis nula y la alternativa de contraste.
b) Determinar la región crítica del contraste.
c) Realizar el contraste.
~ ¿Está desajustada la máquina? | intervalos media-muestral
> Se supone que la máquina está bien y se mira si la media de la muestra cae demasiado lejos de 0,5.
## a)
- Un desajuste puede ser por llenar de más o de menos: la alternativa es «distinto».
= $H_0:\mu=0.5$ y $H_1:\mu\neq0.5$
## b)
- Significación del 5 %, dos colas: $z=1.96$. $E=1.96*\frac{0.02}{\sqrt{10}}\approx0.0124$.
= Se rechaza $H_0$ si la media de la muestra es menor que 0,4876 o mayor que 0,5124.
## c)
- $\overline x=\frac{5.08}{10}=0.508$, que está entre 0,4876 y 0,5124.
= No se rechaza $H_0$: con esta muestra no hay motivos para decir que la máquina esté desajustada.
! Decir que está desajustada porque 0,508 no es 0,5.
# 2.4.1
Un proyecto de asfaltado puede llevarse a cabo por dos grupos diferentes de una misma empresa: $G1$ y $G2$. Se trata de asfaltar tres zonas: $A$, $B$ y $C$. En una semana, el grupo $G1$ es capaz de asfaltar 3 unidades en la zona $A$, 2 en la zona $B$ y 2 en la zona $C$. El grupo $G2$ es capaz de asfaltar semanalmente 2 unidades en la zona $A$, 3 en la zona $B$ y 2 en la zona $C$. El coste semanal se estima en 33000 euros para $G1$ y en 35000 euros para $G2$. Se necesita asfaltar un mínimo de 6 unidades en la zona $A$, 12 en la zona $B$ y 10 en la zona $C$. ¿Cuántas semanas deberá trabajar cada grupo para finalizar el proyecto con el mínimo coste?
~ Semanas de asfalto | pl planteamiento
> Son mínimos: el recinto queda por encima de las rectas y no está cerrado, pero el coste sí tiene un mínimo.
- $x$, $y$: semanas de $G1$ y de $G2$. $3x+2y>=6$, $2x+3y>=12$, $2x+2y>=10$, $x>=0$, $y>=0$. Coste: $33000x+35000y$.
- La primera se cumple sola si se cumplen las otras. Recinto de vértices $(0,5)$, $(3,2)$ y $(6,0)$.
- El coste es, en ese orden, 175000, 169000 y 198000.
= 3 semanas $G1$ y 2 semanas $G2$, con un coste de 169000 €.
! Elegir solo $G1$ porque cobra menos por semana.
%op 3,2 0-33*x-35*y
# 2.4.2
Se considera la curva de ecuación
$$y=x^3-4x$$
a) Hallar las coordenadas de sus puntos de intersección con los ejes coordenados y de sus máximos y mínimos relativos, si existen.
b) Representar gráficamente la curva.
c) Calcular el área del recinto plano acotado limitado por la curva y el eje $OX$.
~ Una cúbica simétrica | monotonia representacion areas
> Todo se repite, girado, a los dos lados del origen: basta con estudiar una mitad.
## a)
- $x(x^2-4)=0$. $y'=3x^2-4=0$: $x=\pm\frac{2\sqrt3}3\approx\pm1.15$. $y''=6x$.
= Cortes $(-2,0)$, $(0,0)$ y $(2,0)$; máximo en $\left(-\frac{2\sqrt3}3,\frac{16\sqrt3}9\right)$ y mínimo en $\left(\frac{2\sqrt3}3,-\frac{16\sqrt3}9\right)$.
## b)
- $\frac{16\sqrt3}9\approx3.08$. Tiene una inflexión en el origen.
= Sube hasta el máximo, baja pasando por el origen hasta el mínimo y vuelve a subir.
## c)
- $\int_{-2}^0(x^3-4x)\,dx=4$, y el otro recinto mide lo mismo.
= 8 u²
! Integrar de $-2$ a 2 y dar 0.
%f 1 | x^3-4*x | | -3 3 -5 5
%f 2 | x^3-4*x | | -3 3 -5 5
# 2.4.3
Se lanzan dos dados equilibrados de seis caras tres veces consecutivas.
a) Calcular la probabilidad de que en los tres lanzamientos salga el seis doble.
b) Calcular la probabilidad de que en los tres lanzamientos salga un doble distinto del seis doble.
~ Tres veces dos dados | sucesos condicionada
> Con dos dados hay 36 resultados: un seis doble y cinco dobles más.
## a)
- $\left(\frac1{36}\right)^3$.
= $\frac1{46656}\approx0.00002$
## b)
- $\left(\frac5{36}\right)^3$.
= $\frac{125}{46656}\approx0.0027$
! Multiplicar por 3 en lugar de elevar al cubo.
# 2.4.4
La duración de las llamadas de teléfono, en una oficina comercial, sigue una distribución normal con desviación típica 10 segundos. Se hace una encuesta entre 50 llamadas y la media de duración obtenida en esa muestra es de 35 segundos. Calcular un intervalo de confianza al 95 % para la duración media de las llamadas.
~ Llamadas de oficina | intervalos
> Tres datos y una fórmula: media 35, $\sigma=10$ y $n=50$.
- $E=1.96*\frac{10}{\sqrt{50}}\approx2.77$.
= $(32.23;\,37.77)$ segundos
! Dividir 10 entre 50 sin hacer la raíz.
# 2.1.1
Dado el siguiente sistema de ecuaciones lineales:
$$\begin{cases}2x-4y-az=-2\\y-z=0\\ax+2z=2\end{cases}$$
a) Discutir el sistema en función de los valores de $a$.
b) Resolver el sistema para el valor $a=2$.
~ La segunda ecuación ahorra una letra | discusion sistemas
> $y=z$: se cambia en la primera y queda un sistema de dos ecuaciones con $x$ y $z$.
## a)
- $|A|=a^2+4a+4=(a+2)^2$.
- $a=-2$: con $y=z$, la primera es $2x-2z=-2$ y la tercera, $-2x+2z=2$: la misma.
= Determinado si $a\neq-2$; indeterminado si $a=-2$.
## b)
- $a=2$: $2x-6z=-2$ y $2x+2z=2$. Restando, $8z=4$.
= $x=\frac12$, $y=\frac12$, $z=\frac12$
! Perder el signo al cambiar $a$ por $-2$ en $-az$.
# 2.1.2
Un fabricante de productos químicos vende fertilizantes, $A$ y $B$, a razón de 40 y 20 euros el kilogramo, respectivamente. Su producción máxima es de una tonelada de cada fertilizante y su mínimo operativo es de 100 kilogramos de cada fertilizante. Si su producción total es de 1700 kilogramos, ¿cuál es la producción que maximiza sus ingresos? Calcular dichos ingresos máximos.
~ Un recinto que es un segmento | pl planteamiento
> El total está fijado: los puntos posibles forman un segmento, y el máximo está en uno de sus extremos.
- $x$, $y$: kilos de $A$ y de $B$. $100<=x<=1000$, $100<=y<=1000$, $x+y=1700$. Ingresos: $40x+20y$.
- De la igualdad, $y=1700-x$: como $y<=1000$, $x$ va de 700 a 1000.
- En $(700,1000)$ se ingresan 48000 €, y en $(1000,700)$, 54000 €.
= 1000 kg de $A$ y 700 kg de $B$, con unos ingresos de 54000 €.
! Fabricar 1000 kg de los dos: el total sería 2000.
# 2.1.3
Un proveedor suministra lotes de materia prima y el 5 % de ellos resulta defectuoso. Seleccionando al azar 3 lotes
a) ¿Cuál es la probabilidad de que al menos 2 sean defectuosos?
b) ¿Cuál es la probabilidad de que el máximo de lotes defectuosos sea 2?
~ Tres lotes | binomial sucesos
> Es una binomial de 3 pruebas con probabilidad 0,05 cada una.
## a)
- Dos: $3*0.05^2*0.95=0.007125$. Tres: $0.05^3=0.000125$.
= $0.00725$
## b)
- Como mucho 2 es todo menos 3: $1-0.000125$.
= $0.999875$
! Olvidar el 3 en «dos defectuosos»: el bueno puede ser cualquiera de los tres.
# 2.1.4
El peso de individuos de cierta especie se distribuye como una variable aleatoria normal con media 50 y desviación típica 4.
a) Calcular la probabilidad de que la media muestral obtenida con los valores de 16 individuos seleccionados aleatoriamente, esté entre 48 y 50.
b) Se seleccionan aleatoriamente 4 individuos, ¿cuál es la probabilidad de que la media de la muestra supere el valor 54?
~ Dos muestras de distinto tamaño | media-muestral
> La desviación típica de la media cambia con el tamaño: 1 con 16 individuos y 2 con 4.
## a)
- $\frac4{\sqrt{16}}=1$: $P(-2<Z<0)=0.9772-0.5$.
= $0.4772$
## b)
- $\frac4{\sqrt4}=2$: $P(Z>2)=1-0.9772$.
= $0.0228$
! Usar la misma desviación en los dos apartados.
# 2.2.1
a) Dibujar el recinto limitado por las gráficas de las siguientes curvas:
$$f(x)=x^2+2\qquad g(x)=x+2\qquad\text{siendo }0<=x<=2$$
b) Calcular el área del recinto anterior.
~ Se cruzan a mitad de camino | areas representacion
> Entre 0 y 2 las gráficas se cortan en $x=1$: antes va por encima la recta y después, la parábola.
## a)
- $x^2+2=x+2$ en $x=0$ y $x=1$. En $x=2$, $f(2)=6$ y $g(2)=4$.
= Dos trozos: uno entre $(0,2)$ y $(1,3)$, con la recta arriba, y otro de $x=1$ a $x=2$, con la parábola arriba.
## b)
- $\int_0^1(x-x^2)\,dx=\frac16$ e $\int_1^2(x^2-x)\,dx=\frac73-\frac32=\frac56$.
= 1 u²
! Integrar de 0 a 2 de una vez: sale $\frac23$.
%f 0 | x^2+2 | x+2 | -.6 2.4 -.8 7
%f 1 | x^2+2 | x+2 | -.6 2.4 -.8 7
# 2.2.2
Considerar el siguiente problema de programación lineal:
Minimizar $z=-3x-2y$
Sujeto a
$$\begin{cases}-2x+y<=2\\x-2y<=2\\x>=0,\;y>=0\end{cases}$$
a) Mediante la resolución gráfica del problema, discutir si existen soluciones factibles y si existe solución óptima.
b) Si se añade la restricción: $x+y>=10$, discutir si existe solución óptima y en caso afirmativo calcularla.
~ Un recinto abierto | pl
> En un recinto que no está cerrado puede no haber óptimo: depende de hacia dónde mejora la función.
## a)
- El recinto tiene vértices $(0,0)$, $(2,0)$ y $(0,2)$ y está abierto hacia arriba y a la derecha.
- En los puntos $(t,t)$, que están todos dentro, $z=-5t$ baja sin límite.
= Hay infinitas soluciones factibles, pero no hay solución óptima.
## b)
- La nueva condición quita los puntos cercanos al origen, y los puntos $(t,t)$ con $t>=5$ siguen dentro: $z=-5t$ sigue bajando.
= Tampoco existe solución óptima. (La habría con $x+y<=10$: el recinto se cerraría y el mínimo estaría en $\left(\frac{22}3,\frac83\right)$.)
! Dar el vértice con menor $z$ sin comprobar que el recinto esté cerrado.
# 2.2.3
Una investigación sobre el servicio post-venta para clientes que adquirieron cierta marca de automóviles, presenta los siguientes datos sobre una muestra de 608 clientes: 371 están muy satisfechos frente a los 45 que se declaran muy insatisfechos.
a) A nivel de significación del 5 %, ¿se puede concluir que la proporción de clientes muy satisfechos es superior al 60 %?
b) Explicar el error de Tipo I de este contraste. ¿Con qué probabilidad se comete el error?
~ Un poco más del 60 % no basta | proporcion
> En la muestra es un 61 %: la pregunta es si esa diferencia puede deberse al azar.
## a)
- $H_0:p<=0.6$ y $H_1:p>0.6$, una sola cola: $z=1.645$.
- $\hat p=\frac{371}{608}\approx0.6102$. $\frac{0.6102-0.6}{\sqrt{0.6*0.4/608}}\approx0.51$, menor que 1,645.
= No: con estos datos no se puede concluir que sea superior al 60 %.
## b)
- El error de tipo I es rechazar $H_0$ cuando es verdadera.
= Sería decir que los muy satisfechos pasan del 60 % sin ser cierto; se comete, como mucho, con probabilidad 0,05.
! Contestar que sí porque 0,6102 es mayor que 0,6.
# 2.2.4
Una prueba para determinar cierta contaminación del agua presenta los siguientes resultados en probabilidad: 0,05 de falsos positivos, esto es, casos en los que el agua libre de contaminación, el test dice que el agua se encuentra contaminada. Si el agua está contaminada, el test lo detecta con probabilidad 0,99. El agua está libre de contaminación con probabilidad 0,99. Si se realizara una nueva prueba y el test indica que hay contaminación, calcular la probabilidad de que el agua esté libre de contaminación.
~ Un aviso que suele ser falso | bayes condicionada
> Casi toda el agua está limpia: un 5 % de muchísimo es más que un 99 % de muy poco.
- El test avisa: $0.99*0.05+0.01*0.99=0.0495+0.0099=0.0594$.
- $P(\text{limpia}|\text{avisa})=\frac{0.0495}{0.0594}$.
= $\frac56\approx0.8333$
! Confundir los falsos positivos, 0,05, con lo que se pregunta.
# 2.5.1
Encontrar todas las matrices $X$ tal que $AX=XA$, siendo
$$A=\M{1 0;4 2}$$
~ Dos letras mandan | matrices sistemas
> Con $X=\M{a b;c d}$, la igualdad da un sistema en el que sobran ecuaciones: quedan letras libres.
- $AX=\M{a b;4a+2c 4b+2d}$ y $XA=\M{a+4b 2b;c+4d 2d}$.
- $a=a+4b$ da $b=0$. $4a+2c=c+4d$ da $c=4d-4a$.
= $X=\M{a 0;4(d-a) d}$, con $a$ y $d$ cualesquiera
! Olvidar que $I$ y $A$ también tienen que salir: con $a=1$, $d=2$ sale $A$.
# 2.5.2
Para cada valor de $a$ se considera la función
$$f(x)=\frac{3x^2-ax}{x+2}$$
a) Calcular el valor de $a$ para que $f(x)$ tenga un mínimo relativo en $x=2$.
b) Hallar las asíntotas de la curva $y=f(x)$ para $a=3$
~ Un mínimo y una oblicua | derivadas monotonia limites
> El grado de arriba es uno más que el de abajo: habrá asíntota oblicua, y sale dividiendo.
## a)
- $f'(x)=\frac{3x^2+12x-2a}{(x+2)^2}$ y $f'(2)=0$: $36-2a=0$.
- Con $a=18$, el numerador es $3(x-2)(x+6)$: negativo antes de 2 y positivo después.
= $a=18$
## b)
- $f(x)=\frac{3x^2-3x}{x+2}=3x-9+\frac{18}{x+2}$.
= Vertical $x=-2$ y oblicua $y=3x-9$.
! Dar solo la asíntota vertical.
%f 1 | (3*x^2-3*x)/(x+2) | 3*x-9 | -12 10 -60 40
# 2.5.3
Una persona desea jugar en una atracción de feria, donde regalan un peluche, si al tirar un dardo se acierta en el blanco. Si sólo se permite tirar tres dardos y la probabilidad de acertar en cada tirada es 0,3.
a) ¿Cuál es la probabilidad de llevarse el peluche?
b) ¿Cuál es la probabilidad de llevarse el peluche exactamente en el tercer intento?, ¿y de llevárselo exactamente en el segundo?
~ Tres dardos y un peluche | sucesos condicionada
> Basta con acertar una vez: lo contrario es fallar los tres dardos.
## a)
- $1-0.7^3=1-0.343$.
= $0.657$
## b)
- En el tercero: falla, falla y acierta, $0.7^2*0.3$. En el segundo: falla y acierta, $0.7*0.3$.
= $0.147$ y $0.21$
! Sumar $0.3+0.3+0.3$.
# 2.5.4
Los depósitos mensuales, en euros, de una entidad bancaria, siguen una distribución normal de media $\mu$ y desviación típica $\sigma=5.1$. Con el fin de contrastar si la media de los depósitos mensuales es 20 euros, se toma una muestra de tamaño 16, resultando ser la media muestral de 22,4 euros. ¿Se puede aceptar la hipótesis de que la media es 20 a un nivel de significación del 5 %?
~ Por poco, pero se acepta | intervalos media-muestral
> Se mira si 22,4 está dentro de lo normal cuando la media de verdad es 20.
- $H_0:\mu=20$ y $H_1:\mu\neq20$. $\frac{5.1}{\sqrt{16}}=1.275$ y $1.96*1.275\approx2.50$.
- Se acepta $H_0$ si la media de la muestra está entre 17,50 y 22,50. 22,4 está dentro.
= Sí, se puede aceptar que la media es 20 euros.
! Usar 1,645: la alternativa es «distinto de 20», con dos colas.
# 2.6.1
Determinar los valores máximo y mínimo de la función $z=3x+4y$ sujeta a las restricciones:
$$\begin{cases}3x+y>=3\\x+y<=5\\x>=-2\\y<=10\\y>=0\end{cases}$$
~ Restricciones que no molestan | pl
> Cinco condiciones y solo un triángulo: $x>=-2$ e $y<=10$ no recortan nada. Aquí $x$ puede ser negativa.
- $3x+y=3$ y $x+y=5$ se cortan en $(-1,6)$.
- Recinto de vértices $(1,0)$, $(5,0)$ y $(-1,6)$.
- $z$ vale, en ese orden, 3, 15 y 21.
= Máximo 21 en $(-1,6)$ y mínimo 3 en $(1,0)$.
! Añadir $x>=0$, que no está en el enunciado.
%op -1,6 3*x+4*y
# 2.6.2
Calcular el valor de $a>0$ en los siguientes casos:
a) $\displaystyle\int_0^3\frac1{x+1}\,dx=a$
b) $\displaystyle\int_0^a\frac1{x+1}\,dx=3$
c) $\displaystyle\int_0^3\frac1{x+a}\,dx=5$
~ La misma primitiva, tres incógnitas | definida integrales
> La primitiva siempre es un logaritmo; lo que cambia es dónde está la $a$.
## a)
- $\left[\ln(x+1)\right]_0^3=\ln4-\ln1$.
= $a=\ln4\approx1.386$
## b)
- $\ln(a+1)=3$: $a+1=e^3$.
= $a=e^3-1\approx19.09$
## c)
- $\ln(3+a)-\ln a=\ln\frac{3+a}a=5$: $3+a=ae^5$.
= $a=\frac3{e^5-1}\approx0.0204$
! Restar mal los logaritmos: $\ln(3+a)-\ln a$ no es $\ln3$.
# 2.6.3
Un día determinado, en una tienda de ropa joven, se han realizado 400 ventas pagadas con la tarjeta de crédito $V$ y 350 ventas pagadas con la tarjeta $MC$. Las ventas restantes del día han sido abonadas en metálico. Se comprueba que 150 de las ventas pagadas con la tarjeta de crédito $V$ superan los 150 euros, mientras que 300 de las ventas pagadas con $MC$ superan esa cantidad. Se extrae al azar un comprobante de las ventas del día pagadas con tarjeta de crédito.
a) ¿Cuál es la probabilidad de que corresponda a una compra superior a 150 euros?
b) Si la compra es inferior a 150 euros, ¿cuál es la probabilidad de que haya sido pagada con la tarjeta $MC$?
~ Tickets de dos tarjetas | condicionada sucesos
> El comprobante es de tarjeta: las ventas en metálico no cuentan, y el total es $400+350=750$.
## a)
- Superiores: $150+300=450$ de 750.
= $0.6$
## b)
- Inferiores: 250 con $V$ y 50 con $MC$, 300 en total.
= $\frac{50}{300}=\frac16\approx0.1667$
! Dividir entre 750 en b).
# 2.6.4
De una población con distribución normal de media 50 y desviación típica 6, se extrae una muestra aleatoria de tamaño $n$ y se calcula su media muestral.
a) ¿Qué valor debe de tener $n$ para que se cumpla la desigualdad $|\overline X-\mu|<2$, con una probabilidad de 0,95?
b) Resolver el apartado anterior con una probabilidad de 0,90. Comparar ambos resultados.
~ Más seguridad, más muestra | tamano
> $|\overline X-\mu|$ es el error: se pide el tamaño para que no llegue a 2.
## a)
- $1.96*\frac6{\sqrt n}<2$: $\sqrt n>5.88$ y $n>34.57$.
= $n=35$ como mínimo
## b)
- $1.645*\frac6{\sqrt n}<2$: $\sqrt n>4.935$ y $n>24.35$.
= $n=25$ como mínimo: con menos exigencia de seguridad basta una muestra más pequeña, con el mismo error.
! Pensar que la media, 50, cambia el resultado.
`);
