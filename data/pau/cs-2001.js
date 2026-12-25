PAU('cs', String.raw`
# 1.3.1
Considérese el sistema de ecuaciones dependientes del parámetro real $a$:
$$\begin{cases}ax+y+z=1\\x+ay+z=a\\x+y+az=a^2\end{cases}$$
a) Discútase el sistema según los valores de $a$
b) Resuélvase el sistema para $a=-1$
~ Sumar las tres | discusion sistemas
> La suma de las tres ecuaciones es $(a+2)(x+y+z)=1+a+a^2$: enseña qué pasa con $a=-2$.
## a)
- $|A|=(a-1)^2(a+2)$.
- $a=1$: las tres son $x+y+z=1$. $a=-2$: la suma da $0=3$.
= Determinado si $a\neq1$ y $a\neq-2$; indeterminado si $a=1$; incompatible si $a=-2$.
## b)
- $-x+y+z=1$, $x-y+z=-1$ y $x+y-z=1$. Sumando de dos en dos: $2z=0$, $2y=2$ y $2x=0$.
= $x=0$, $y=1$, $z=0$
! Escribir $a^2=-1$ para $a=-1$.
# 1.3.2
Una empresa fabrica cajas de latón sin tapa de volumen 500 cm³, para almacenar un líquido colorante. Las cajas tienen base cuadrada. Hállense la altura y el lado de la base de cada caja para que la cantidad de latón empleada en fabricarlas sea la mínima posible.
~ Una caja sin tapa | optimizacion
> El volumen está fijado y sirve para quitar la altura; lo que se hace mínimo es la superficie: una base y cuatro lados.
- $x$, lado de la base; $h$, altura. $x^2h=500$ y $S=x^2+4xh=x^2+\frac{2000}x$.
- $S'(x)=2x-\frac{2000}{x^2}=0$: $x^3=1000$, $x=10$. $S''(x)=2+\frac{4000}{x^3}>0$: mínimo.
- $h=\frac{500}{100}=5$.
= Lado de la base 10 cm y altura 5 cm
! Contar dos bases: la caja no tiene tapa.
%f 0 | x^2+2000/x ; 1 ; 90 | | -3 30 -120 1000
# 1.3.3
Una fábrica produce tres modelos de coche: $A$, $B$ y $C$. Cada uno de los modelos puede tener motor de gasolina o diésel. Sabemos que el 60 % de los modelos son del tipo $A$ y el 30 % del tipo $B$. El 30 % de los coches fabricados tienen motor diésel, el 30 % de los coches de modelo $A$ son de tipo diésel y el 20 % de los coches del modelo $B$ tienen motor diésel. Se elige un coche al azar. Se piden las probabilidades de los siguientes sucesos:
a) El coche es del modelo $C$.
b) El coche es del modelo $A$, sabiendo que tiene motor diésel.
c) El coche tiene motor diésel, sabiendo que es del modelo $C$.
~ El dato que falta sale restando | bayes condicionada
> Se sabe cuántos diésel hay en total: los del modelo $C$ son los que no son de $A$ ni de $B$.
## a)
- $1-0.6-0.3$.
= $0.1$
## b)
- $\frac{0.6*0.3}{0.3}=\frac{0.18}{0.3}$.
= $0.6$
## c)
- Diésel de $C$: $0.3-0.18-0.3*0.2=0.06$. $\frac{0.06}{0.1}$.
= $0.6$
! Tomar el 30 % de diésel de la fábrica como dato del modelo $C$.
# 1.3.4
Un establecimiento vende paquetes de carbón para barbacoa de peso teórico 10 kg. Se supone que el peso de los paquetes sigue una distribución normal con desviación típica 1 kg. Para contrastar la citada hipótesis, frente a que el peso teórico sea distinto de 10 kg, se escogen al azar 4 paquetes que pesan en kilogramos, respectivamente:
$$8\quad10\quad9\quad8$$
Se desea que la probabilidad de aceptar la hipótesis nula, cuando esta es cierta, sea 0,95. Se pide:
a) La región crítica de contraste.
b) ¿Se debe rechazar la hipótesis nula?
~ ¿Pesan 10 kg los paquetes? | intervalos media-muestral
> Aceptar con probabilidad 0,95 cuando es cierta es lo mismo que un nivel de significación del 5 %.
## a)
- $H_0:\mu=10$ y $H_1:\mu\neq10$. $E=1.96*\frac1{\sqrt4}=0.98$.
= Se rechaza si la media de la muestra es menor que 9,02 o mayor que 10,98.
## b)
- $\overline x=\frac{35}4=8.75$, menor que 9,02.
= Sí: hay motivos para decir que el peso medio no es de 10 kg.
! Mirar los paquetes de uno en uno, en lugar de su media.
# 1.4.1
En un depósito se almacenan bidones de petróleo y de gasolina. Para poder atender la demanda se han de tener almacenados un mínimo de 10 bidones de petróleo y 20 de gasolina. Siempre debe haber más bidones de gasolina que de petróleo, siendo la capacidad del depósito de 200 bidones. Por razones comerciales, deben mantenerse en inventario al menos 50 bidones. El gasto de almacenaje de un bidón de petróleo es de 20 céntimos y el de uno de gasolina es de 30 céntimos. Se desea saber cuántos bidones de cada clase han de almacenarse para que el gasto de almacenaje sea mínimo.
a) Exprésense la función objetivo y las restricciones del problema.
b) Represéntese gráficamente la región factible y calcúlense los vértices de la misma.
c) Resuélvase el problema
~ Bidones en el almacén | pl planteamiento
> El petróleo es más barato de guardar, pero no puede haber más que gasolina: el mínimo está en el reparto a medias.
## a)
- $x$, $y$: bidones de petróleo y de gasolina.
= Hacer mínima $0.2x+0.3y$ (euros), con $x>=10$, $y>=20$, $y>=x$, $x+y<=200$ y $x+y>=50$
## b)
- $y>=20$ se cumple sola. Recinto de vértices $(10,40)$, $(25,25)$, $(100,100)$ y $(10,190)$.
= El cuadrilátero con esos cuatro vértices.
## c)
- El gasto es, en ese orden, 14, 12,50, 50 y 59.
= 25 bidones de petróleo y 25 de gasolina, con un gasto de 12,50 €. (Si «más» excluye que haya los mismos, 24 y 26, con 12,60 €.)
! Escribir $x>=y$.
%op 25,25 0-0.2*x-0.3*y
# 1.4.2
Dada la función
$$f(x)=\frac13x^3+\frac12x^2-2x+1$$
a) Determínense sus máximos y mínimos relativos.
b) Calcúlense sus puntos de inflexión.
c) Esbócese su gráfica.
~ Dibujar con cuatro puntos | monotonia curvatura representacion
> Con el máximo, el mínimo, la inflexión y el corte con $OY$ la gráfica ya se puede trazar.
## a)
- $f'(x)=x^2+x-2=0$: $x=-2$ y $x=1$. $f''(x)=2x+1$: $-3$ y 3.
= Máximo relativo en $\left(-2,\frac{13}3\right)$ y mínimo relativo en $\left(1,-\frac16\right)$.
## b)
- $2x+1=0$: $x=-\frac12$.
= $\left(-\frac12,\frac{25}{12}\right)$
## c)
- Corta al eje $OY$ en $(0,1)$.
= Sube hasta el máximo, baja hasta el mínimo, un poco por debajo del eje, y vuelve a subir.
! Olvidar que el mínimo es negativo: la curva corta al eje $OX$ tres veces.
%f 2 | x^3/3+x^2/2-2*x+1 | | -4.4 3.4 -4 6
# 1.4.3
Tres máquinas $A$, $B$ y $C$ fabrican tornillos. En una hora, la máquina $A$ fabrica 600 tornillos, la $B$ 300 y la $C$ 100. Las probabilidades de que las máquinas produzcan tornillos defectuosos son, respectivamente, de 0,01 para $A$, de 0,02 para $B$ y de 0,03 para $C$. Al finalizar una hora se juntan todos los tornillos producidos y se elige uno al azar.
a) ¿Cuál es la probabilidad de que no sea defectuoso?
b) ¿Cuál es la probabilidad de que lo haya fabricado la máquina $A$, sabiendo que no es defectuoso?
~ Mil tornillos | bayes condicionada
> Son 1000 tornillos: 600, 300 y 100 son las probabilidades 0,6, 0,3 y 0,1.
## a)
- $0.6*0.99+0.3*0.98+0.1*0.97=0.594+0.294+0.097$.
= $0.985$
## b)
- $\frac{0.594}{0.985}$.
= $0.6030$
! Dar la misma probabilidad a las tres máquinas.
# 1.4.4
Se supone que el peso de las sandías de cierta variedad sigue una distribución normal con desviación típica de 1 kg. Se toma una muestra aleatoria de 100 sandías y se observa que el peso medio es de 6 kg.
a) Calcúlese un intervalo de confianza al 95 % para el peso medio de esa variedad de sandía.
b) ¿Puede aceptarse la hipótesis de que el verdadero peso medio de las sandías es de 5 kg, frente a que sea diferente, con un nivel de significación de 0,05?
~ Cien sandías | intervalos media-muestral
> 95 % de confianza y 0,05 de significación son lo mismo: b) se contesta mirando si 5 está en el intervalo de a).
## a)
- $E=1.96*\frac1{\sqrt{100}}=0.196$.
= $(5.804;\,6.196)$ kg
## b)
- Si la media fuera 5, la de la muestra estaría entre 4,804 y 5,196, y es 6.
= No: se rechaza que el peso medio sea de 5 kg.
! Pensar que una diferencia de 1 kg es poca: con 100 sandías es enorme.
# 1.1.1
Sean las matrices $A=\M{2 1;3 2}$ y $B=\M{2 -1;-3 2}$
a) Compruébese que $B$ es la inversa de $A$.
b) Calcúlese la matriz $(A-2I)^2$.
c) Calcúlese la matriz $X$ tal que $AX=B$.
~ Aprovechar la inversa que dan | inversa matrices ecmatriciales
> a) ahorra el trabajo de c): $A^{-1}$ ya es $B$.
## a)
- $AB=\M{4-3 -2+2;6-6 -3+4}$.
= $AB=\M{1 0;0 1}$, así que $B=A^{-1}$.
## b)
- $A-2I=\M{0 1;3 0}$, por sí misma.
= $\M{3 0;0 3}$
## c)
- $X=A^{-1}B=B*B$.
= $X=\M{7 -4;-12 7}$
! Restar 2 a los cuatro elementos de $A$ en b).
# 1.1.2
El número total de bacterias (en miles) presentes en un cultivo después de $t$ horas viene dado por $N(t)=2t(t-10)^2+50$.
a) Calcúlense la función derivada $N'(t)$.
b) Durante las 10 primeras horas, ¿en qué instantes se alcanzan la población máxima y mínima?
c) Esbócese la gráfica de $N(t)$ en el intervalo $[0,10]$.
~ Bacterias durante diez horas | derivadas monotonia representacion
> En un intervalo cerrado se comparan los puntos de derivada 0 con los dos extremos.
## a)
- $N'(t)=2(t-10)^2+4t(t-10)=(t-10)(6t-20)$.
= $N'(t)=6t^2-80t+200$
## b)
- $N'(t)=0$ en $t=\frac{10}3$ y $t=10$. $N(0)=50$, $N\left(\frac{10}3\right)\approx346.3$ y $N(10)=50$.
= Máxima en $t=\frac{10}3$, a las 3 horas y 20 minutos, con unas 346300 bacterias; mínima al empezar y a las 10 horas, con 50000.
## c)
- Sube hasta $t=\frac{10}3$ y después baja, cada vez más despacio.
= Una montaña que sale de $(0,50)$, llega a $\left(\frac{10}3;\,346.3\right)$ y termina, casi plana, en $(10,50)$.
! Leer $\frac{10}3$ horas como 3 horas y 33 minutos.
%f 2 | 2*x*(x-10)^2+50 ; 0 ; 10 | | -1.5 11.5 -50 400
# 1.1.3
En una ciudad, la probabilidad de que uno de sus habitantes censados vote al partido $A$ es 0,4; la probabilidad de vote al partido $B$ es 0,35 y la probabilidad de que vote al partido $C$ es 0,25. Por otro lado, las probabilidades de que un votante de cada partido lea diariamente algún periódico son, respectivamente, 0,4; 0,4 y 0,6. Se elige una persona de la ciudad al azar:
a) Calcúlese la probabilidad de que lea algún periódico.
b) La persona elegida lee algún periódico, ¿cuál es la probabilidad de que sea votante del partido $B$?
~ Votar y leer el periódico | bayes condicionada
> Los tres partidos suman 1: cada persona está en uno solo, y las lecturas se suman por partidos.
## a)
- $0.4*0.4+0.35*0.4+0.25*0.6=0.16+0.14+0.15$.
= $0.45$
## b)
- $\frac{0.14}{0.45}$.
= $\frac{14}{45}\approx0.3111$
! Sumar 0,4, 0,4 y 0,6 sin tener en cuenta cuánta gente vota a cada uno.
# 1.1.4
Un investigador afirma que las horas de vuelo de cierto tipo de aviones comerciales se distribuye normalmente, con una media de 200000 horas y una desviación típica de 20000 horas. Para comprobar la veracidad de sus hipótesis, obtuvo una muestra aleatoria de 4 aviones de distintas compañías aéreas, fuera ya de servicio, y anotó el número de horas de vuelo de cada uno, resultando los siguientes datos (en miles de horas):
$$150\quad320\quad270\quad140$$
a) Plantéese cuáles son la hipótesis nula y la alternativa de contraste.
b) Realícese el contraste con un nivel de significación del 5 %.
~ Rechazar por cuatrocientas horas | intervalos media-muestral
> Todo en miles de horas: media 200, desviación típica 20 y datos 150, 320, 270 y 140.
## a)
- Lo que se afirma va en la hipótesis nula.
= $H_0:\mu=200000$ y $H_1:\mu\neq200000$
## b)
- $E=1.96*\frac{20}{\sqrt4}=19.6$: se acepta $H_0$ entre 180,4 y 219,6 miles de horas.
- $\overline x=\frac{880}4=220$, que queda fuera por muy poco.
= Se rechaza $H_0$: con esta muestra no se puede sostener que la media sea de 200000 horas.
! Dividir 20 entre 4.
# 1.2.1
Se considera el siguiente sistema lineal:
$$\begin{cases}mx+my=6\\x+(m-1)y=3\end{cases}$$
a) Discútase el sistema según los distintos valores del parámetro real $m$.
b) Resuélvase dicho sistema para $m=2$.
~ Dos rectas con una letra | discusion sistemas
> Son dos rectas: se cortan, son la misma o no hay ningún punto que cumpla las dos.
## a)
- $|A|=m(m-1)-m=m(m-2)$.
- $m=0$: la primera es $0=6$. $m=2$: $2x+2y=6$ y $x+y=3$, la misma.
= Determinado si $m\neq0$ y $m\neq2$; incompatible si $m=0$; indeterminado si $m=2$.
## b)
- Queda $x+y=3$.
= $x=3-\lambda$, $y=\lambda$
! Dividir la primera entre $m$ sin mirar qué pasa con $m=0$.
# 1.2.2
La gráfica de la función $f(x)=ax^3+bx+c$ satisface las siguientes propiedades:
* Pasa por $(0,0)$
* Tiene mínimo local en $(1,-1)$
a) Obténgase el valor de los coeficientes $a$, $b$ y $c$.
b) Hállese el área de la región plana acotada limitada por la gráfica de $g(x)=x^3-4x$, el eje de abscisas y las rectas $x=3$ y $x=4$.
~ Tres coeficientes y un área aparte | derivadas areas
> El mínimo en $(1,-1)$ da dos ecuaciones: que pasa por el punto y que la derivada es 0.
## a)
- $f(0)=c=0$. $f(1)=a+b=-1$ y $f'(1)=3a+b=0$: $2a=1$.
- $f''(1)=6a=3>0$: es un mínimo.
= $a=\frac12$, $b=-\frac32$, $c=0$
## b)
- $g$ se anula en $-2$, 0 y 2: entre 3 y 4 es positiva.
- $\int_3^4(x^3-4x)\,dx=\left[\frac{x^4}4-2x^2\right]_3^4=32-\frac94$.
= $\frac{119}4=29.75$ u²
! Usar $f$ en b): el área es de otra función.
%f 0 | x^3/2-3*x/2 | | -2.4 2.4 -3 3
%f 1 | x^3-4*x | | -1 5 -8 54
%area 1 3 4 119/4
# 1.2.3
Una urna contiene 7 bolas blancas, 3 bolas rojas y 2 bolas negras. Se considera el experimento aleatorio consistente en extraer tres bolas de la urna, de forma sucesiva y sin reemplazamiento. Sean los sucesos $B_1$ = {La primera bola es blanca}, $B_2$ = {La segunda bola es blanca} y $B_3$ = {La tercera bola es blanca}.
a) Exprésese con ellos el suceso {Las bolas extraídas en primer y tercer lugar son blancas, y la extraída en segundo lugar no}.
b) Calcúlese la probabilidad del suceso {Las tres bolas son del mismo color}.
~ Tres bolas del mismo color | sucesos condicionada
> Negras solo hay dos: tres del mismo color solo pueden ser blancas o rojas.
## a)
- «Y» es intersección y «no», el suceso contrario.
= $B_1\cap\overline{B_2}\cap B_3$
## b)
- Blancas: $\frac7{12}*\frac6{11}*\frac5{10}=\frac{210}{1320}$. Rojas: $\frac3{12}*\frac2{11}*\frac1{10}=\frac6{1320}$.
= $\frac{216}{1320}=\frac9{55}\approx0.1636$
! Dejar 12 bolas en las tres extracciones.
# 1.2.4
El tiempo de vida de una clase de depuradoras de agua utilizadas en una planta industrial se distribuye normalmente, con una desviación típica de 2000 horas. En un ensayo realizado con una muestra aleatoria de 9 depuradoras, se obtuvieron los siguientes tiempos de vida en miles de horas
$$9.5\quad10\quad7.5\quad10.5\quad16.5\quad10\quad12\quad32\quad18$$
a) Hállese un intervalo de confianza al 99 % para la vida media de las depuradoras.
b) Calcúlese el tamaño mínimo que debería tener la muestra, en el caso de admitir un error máximo de 500 horas, con un grado de confianza del 95 %.
~ Depuradoras en miles de horas | intervalos tamano
> La desviación típica va en horas y los datos, en miles: se pasa todo a horas.
## a)
- $\overline x=\frac{126}9=14$ mil horas. $E=2.575*\frac{2000}3\approx1717$.
= $(12283;\,15717)$ horas
## b)
- $1.96*\frac{2000}{\sqrt n}<=500$: $\sqrt n>=7.84$ y $n>=61.47$.
= 62 depuradoras
! Mezclar 14 con 2000 en la misma cuenta.
# 1.5.1
Sean las matrices
$$A=\M{4 -3 -3;5 -4 -4;-1 1 0}\quad B=\M{3 2 -1;1 1 1;1 0 -3}$$
a) Determínese si $A$ y $B$ son invertibles y, en su caso, calcúlese la matriz inversa.
b) Resuélvase la ecuación matricial $XA-B=2I$, siendo $I$ la matriz identidad de orden tres.
c) Calcúlese $A^{86}$
~ Una potencia que da la vuelta | inversa ecmatriciales potencias
> $A^3=I$: las potencias se repiten de tres en tres, y solo importa el resto de dividir 86 entre 3.
## a)
- $|A|=1$ y $|B|=0$. Para $A$, la traspuesta de los adjuntos.
= $B$ no tiene inversa. $A^{-1}=\M{4 -3 0;4 -3 1;1 -1 -1}$.
## b)
- $XA=B+2I$ y $X=(B+2I)A^{-1}$, con $B+2I=\M{5 2 -1;1 3 1;1 0 -1}$.
= $X=\M{27 -20 3;17 -13 2;3 -2 1}$
## c)
- $A^2=\M{4 -3 0;4 -3 1;1 -1 -1}=A^{-1}$, así que $A^3=I$. $86=3*28+2$.
= $A^{86}=A^2=\M{4 -3 0;4 -3 1;1 -1 -1}$
! Poner $A^{-1}$ por la izquierda en b).
# 1.5.2
Sean las funciones $f(x)=x^2+ax+b$, $g(x)=-x^2+c$.
a) Determínense $a$, $b$ y $c$, sabiendo que las gráficas de ambas funciones se cortan en los puntos $(-2,-3)$ y $(1,0)$.
b) Hállese la ecuación de la recta tangente a la gráfica de $g(x)$ en el punto $(-2,-3)$.
c) Calcúlese el área de la región limitada por las gráficas de $f(x)$ y $g(x)$.
~ Dos parábolas y dos puntos | funciones derivadas areas
> Los dos puntos están en las dos gráficas: se sustituyen en cada función.
## a)
- $f$: $4-2a+b=-3$ y $1+a+b=0$: restando, $a=2$ y $b=-3$. $g$: $-1+c=0$, y $-4+1=-3$ se cumple.
= $a=2$, $b=-3$, $c=1$
## b)
- $g'(x)=-2x$ y $g'(-2)=4$: $y+3=4(x+2)$.
= $y=4x+5$
## c)
- Entre $-2$ y 1, $g$ va por encima: $g(x)-f(x)=4-2x-2x^2$.
- $\int_{-2}^1(4-2x-2x^2)\,dx=\left[4x-x^2-\frac{2x^3}3\right]_{-2}^1=\frac73+\frac{20}3$.
= 9 u²
! Restar al revés y dar un área negativa.
%f 1 | 1-x^2 | 4*x+5 | -3.6 2.6 -9 7
%f 2 | 1-x^2 | x^2+2*x-3 | -3.4 2.4 -5.5 3.5
%area 2 -2 1 9
# 1.5.3
El peso de los perros adultos de cierta raza es una variable aleatoria que se distribuye normalmente con desviación típica 0,6 kg. Una muestra aleatoria de 30 animales ha dado un peso medio de 7,4 kg.
a) Calcúlese un intervalo de confianza al 99 % para el peso medio de los perros adultos de esta raza.
b) ¿Qué tamaño mínimo debe tener la muestra para tener una confianza del 95 % de que la media muestral no se diferencie en más de 0,3 kg de la media de la población?
~ El peso de treinta perros | intervalos tamano
> «No se diferencie en más de 0,3» es el error máximo, dicho de otra manera.
## a)
- $E=2.575*\frac{0.6}{\sqrt{30}}\approx0.28$.
= $(7.12;\,7.68)$ kg
## b)
- $1.96*\frac{0.6}{\sqrt n}<=0.3$: $\sqrt n>=3.92$ y $n>=15.37$.
= 16 perros
! Usar 2,575 en b): el nivel ha cambiado.
# 1.5.4
En un videoclub quedan 8 copias de la película $A$, 9 de la $B$ y 5 de la $C$. Entran tres clientes consecutivos. Calcúlese la probabilidad de que:
a) Los tres escojan la misma película.
b) Dos escojan la película $A$ y el otro la $C$.
~ Tres clientes y 22 copias | condicionada sucesos
> Se supone que cada cliente se lleva una copia cualquiera: quedan 22, 21 y 20, como bolas de una urna.
## a)
- $\frac{8*7*6+9*8*7+5*4*3}{22*21*20}=\frac{336+504+60}{9240}$.
= $\frac{900}{9240}=\frac{15}{154}\approx0.0974$
## b)
- El que escoge $C$ puede ser cualquiera de los tres: $3*\frac{8*7*5}{9240}$.
= $\frac{840}{9240}=\frac1{11}\approx0.0909$
! Dar a cada película probabilidad $\frac13$: no hay las mismas copias.
# 1.6.1
Un hipermercado inicia una campaña de ofertas. En la primera de ellas descuenta un 4 % en un cierto producto $A$, un 6 % en el producto $B$ y un 5 % en el producto $C$. A las dos semanas pone en marcha la segunda oferta descontando un 8 % sobre el precio inicial de $A$, un 10 % sobre el precio inicial de $B$ y un 6 % sobre el precio inicial de $C$.
Se sabe que si un cliente compra durante la primera oferta un producto $A$, dos $B$ y tres $C$, se ahorra 16 euros respecto del precio inicial. Si compra tres productos $A$, uno $B$ y cinco $C$ en la segunda oferta, el ahorro es de 29 euros. Si compra un producto $A$, uno $B$ y uno $C$, sin ningún tipo de descuento, debe abonar 135 euros.
Calcúlese el precio de cada producto antes de las ofertas.
~ Ecuaciones con lo que se ahorra | planteamiento sistemas
> Las dos primeras ecuaciones son del ahorro, no del precio: solo cuentan los porcentajes de descuento.
- $x$, $y$, $z$: precios de $A$, $B$ y $C$. $0.04x+0.12y+0.15z=16$, $0.24x+0.10y+0.30z=29$, $x+y+z=135$.
- Con $x=135-y-z$: $8y+11z=1060$ y $7y-3z=170$.
- $z=60$ e $y=50$.
= $A$, 25 €; $B$, 50 €; $C$, 60 €
! Poner 0,96, 0,94 y 0,95: eso es lo que se paga, no lo que se ahorra.
# 1.6.4
Con el objetivo de recaudar fondos para un viaje, los alumnos de un instituto realizan una rifa con 500 números. Un alumno compra dos números.
a) Si sólo hay un premio, ¿qué probabilidad tiene el alumno de que le toque a él?
b) Si hay dos premios, ¿qué probabilidad tiene el alumno de que le toque al menos uno de ellos?
~ Dos números de quinientos | sucesos condicionada
> «Al menos uno» es lo contrario de «ninguno»: los dos premios caen en números de otros.
## a)
- $\frac2{500}$.
= $0.004$
## b)
- Ninguno: $\frac{498}{500}*\frac{497}{499}\approx0.9920$.
= $1-0.9920=0.0080$
! Usar $\frac{498}{500}$ dos veces: el primer número premiado ya no entra en el segundo sorteo.
# 1.6.2
Sea la función
$$f(x)=2x^2-\frac13x^3$$
Calcúlese
a) Los intervalos donde es creciente y decreciente.
b) Las coordenadas de sus máximos y mínimos relativos.
c) El valor de $x$ para el que es máxima la pendiente de la recta tangente a la gráfica de $f(x)$.
~ La cuesta más empinada | monotonia derivadas optimizacion
> La pendiente de la tangente es $f'(x)$: en c) la función que se hace máxima es la derivada.
## a)
- $f'(x)=4x-x^2=x(4-x)$: positiva entre 0 y 4.
= Creciente en $(0,4)$; decreciente en $(-\infty,0)$ y en $(4,+\infty)$.
## b)
- $f(0)=0$ y $f(4)=32-\frac{64}3$.
= Mínimo relativo en $(0,0)$ y máximo relativo en $\left(4,\frac{32}3\right)$.
## c)
- $f''(x)=4-2x=0$: $x=2$, donde $f'$ pasa de crecer a decrecer. Pendiente: $f'(2)=4$.
= $x=2$
! Contestar $x=4$, donde es máxima la función y no su pendiente.
%f 1 | 2*x^2-x^3/3 | | -2.6 7 -5 14
%f 2 | 2*x^2-x^3/3 | 4*x-8/3 | -2.6 7 -5 14
# 1.6.3
En un laboratorio se obtuvieron seis determinaciones del PH de una solución, con los resultados siguientes:
$$7.91\quad7.94\quad7.90\quad7.93\quad7.89\quad7.91$$
Se supone que la población de todas las determinaciones de PH de la solución tiene una distribución normal de media desconocida con una desviación típica igual a 0,02.
a) Determínese un intervalo de confianza al 98 % para la media de todas las determinaciones del PH de la misma solución obtenidas con el mismo método.
b) Con el mismo nivel de confianza anterior, ¿cuál debe ser el tamaño mínimo de la muestra para que la amplitud del intervalo de confianza sea a lo sumo 0,02?
~ Medir el pH seis veces | intervalos tamano
> Los números son muy parecidos: conviene guardar tres o cuatro decimales hasta el final.
## a)
- $\overline x=\frac{47.48}6\approx7.913$. $E=2.33*\frac{0.02}{\sqrt6}\approx0.019$.
= $(7.894;\,7.932)$
## b)
- Amplitud 0,02: error máximo 0,01. $2.33*\frac{0.02}{\sqrt n}<=0.01$: $\sqrt n>=4.66$ y $n>=21.72$.
= 22 determinaciones
! Tomar 0,02 como error en b).
`);
