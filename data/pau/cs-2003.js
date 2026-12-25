PAU('cs', String.raw`
# 3.1.1
Estudiar y resolver el siguiente sistema lineal de ecuaciones:
$$\begin{cases}x+2y+z=0\\-x-y=1\\-y-z=-1\end{cases}$$
~ Una ecuación que sobra | sistemas discusion
> La suma de las dos primeras es $y+z=1$: justo la tercera, cambiada de signo.
- La tercera no añade nada: quedan dos ecuaciones para tres incógnitas.
- De la tercera, $y=1-z$. De la segunda, $x=-1-y$.
= Compatible indeterminado: $x=-2+\lambda$, $y=1-\lambda$, $z=\lambda$
! Calcular el determinante, ver que es 0 y decir que no tiene solución.
# 3.1.2
Sean las funciones $f(x)=x^2-9$ y $g(x)=x^2-x-6$.
Calcular:
a) $\displaystyle\lim_{x->3}\frac{f(x)}{g(x)}$
b) Los extremos relativos de $g(x)$, si existen.
c) El área del recinto limitado por la gráfica de la función $f(x)$, el eje $OX$ y las rectas $x=3$, $x=6$.
~ Dos parábolas y tres preguntas | limites monotonia areas
> Las dos funciones se anulan en $x=3$: comparten el factor $x-3$.
## a)
- $\frac{(x-3)(x+3)}{(x-3)(x+2)}=\frac{x+3}{x+2}$, y en 3 vale $\frac65$.
= $\frac65$
## b)
- $g'(x)=2x-1=0$: $x=\frac12$. $g''(x)=2>0$. $g\left(\frac12\right)=\frac14-\frac12-6$.
= Mínimo relativo en $\left(\frac12,-\frac{25}4\right)$; no tiene máximos.
## c)
- Entre 3 y 6, $f(x)>=0$. $\int_3^6(x^2-9)\,dx=\left[\frac{x^3}3-9x\right]_3^6=18-(-18)$.
= 36 u²
! Perder el signo menos al restar $F(3)=-18$.
%f 1 | x^2-x-6 | | -3.5 4.5 -8 6
%f 2 | x^2-9 | | -1 7 -12 32
%area 2 3 6 36
# 3.1.3
El 45 % del censo de cierta ciudad vota al candidato $A$, el 35 % al candidato $B$ y el resto se abstiene. Se elige al azar tres personas del censo. Calcular la probabilidad de los siguientes sucesos:
a) Las tres personas votan al candidato $A$.
b) Dos personas votan al candidato $A$ y la otra al candidato $B$.
c) Al menos una de las tres personas se abstiene.
~ Tres personas del censo | sucesos condicionada
> El censo es grande: sacar a una persona no cambia los porcentajes, y las probabilidades se multiplican.
## a)
- $0.45^3$.
= $0.0911$
## b)
- El que vota a $B$ puede ser cualquiera de los tres: $3*0.45^2*0.35$.
= $0.2126$
## c)
- Se abstiene el 20 %. Que no se abstenga nadie: $0.8^3=0.512$.
= $1-0.512=0.488$
! Olvidar el 3 en b).
# 3.1.4
Se estima que el tiempo de reacción de un conductor ante un obstáculo imprevisto tiene una distribución normal con desviación típica 0,05 segundos. Si se quiere conseguir que el error de estimación de la media no supere 0,01 segundos con un nivel de confianza del 99 %, ¿qué tamaño mínimo ha de tener la muestra de tiempos de reacción?
~ Tiempo de reacción | tamano
> Para el 99 %, $z=2.575$: hay que buscar 0,995 en la tabla.
- $2.575*\frac{0.05}{\sqrt n}<=0.01$: $\sqrt n>=12.875$ y $n>=165.77$.
= 166
! Usar 1,96, que es del 95 %.
# 3.2.1
Un vendedor quiere dar salida a 400 kg de garbanzos, 300 kg de lentejas y 250 kg de judías. Para ello hace dos tipos de paquetes. Los de tipo $A$ contienen 2 kg de garbanzos, 2 kg de lentejas y 1 kg de judías y los de tipo $B$ contienen 3 kg de garbanzos, 1 kg de lentejas y 2 kg de judías. El precio de venta de cada paquete es de 25 euros para los del tipo $A$ y de 35 euros para los del tipo $B$. ¿Cuántos paquetes de cada tipo debe vender para obtener el máximo beneficio y a cuánto asciende éste?
~ Paquetes de legumbres | pl planteamiento
> Una restricción por legumbre: tres rectas, y el recinto tiene cinco vértices.
- $x$, $y$: paquetes $A$ y $B$. $2x+3y<=400$, $2x+y<=300$, $x+2y<=250$, $x>=0$, $y>=0$. Ventas: $25x+35y$.
- Recinto de vértices $(0,0)$, $(150,0)$, $(125,50)$, $(50,100)$ y $(0,125)$.
- Las ventas son, en ese orden, 0, 3750, 4875, 4750 y 4375.
= 125 paquetes $A$ y 50 paquetes $B$, con 4875 €.
! Tomar como vértice el corte de lentejas y judías: ahí faltan garbanzos.
%op 125,50 25*x+35*y
# 3.2.2
Dada la función $f(x)=\dfrac x{1-x^2}$
a) Determinar los intervalos de crecimiento y decrecimiento.
b) Calcular sus asíntotas.
c) Hallar la ecuación de la recta tangente a la gráfica de $f(x)$ en $x=0$.
~ Siempre sube, pero a trozos | monotonia limites derivadas
> El denominador se anula en $\pm1$: la gráfica tiene tres ramas, y se estudia cada una.
## a)
- $f'(x)=\frac{1+x^2}{(1-x^2)^2}>0$ en todo el dominio.
= Crece en $(-\infty,-1)$, en $(-1,1)$ y en $(1,+\infty)$; no decrece nunca.
## b)
- En $\pm1$ el numerador no es 0. En el infinito gana el denominador.
= Verticales $x=1$ y $x=-1$; horizontal $y=0$.
## c)
- $f(0)=0$ y $f'(0)=1$.
= $y=x$
! Decir que crece en todo $\mathbb R$: entre rama y rama salta de $+\infty$ a $-\infty$.
%f 1 | x/(1-x^2) | | -5 5 -6 6
%f 2 | x/(1-x^2) | x | -3 3 -4 4
# 3.2.3
De una baraja española de cuarenta cartas se extraen sucesivamente tres cartas al azar. Determinar la probabilidad de obtener:
a) Tres reyes.
b) Una figura con la primera carta, un cinco con la segunda y un seis con la tercera.
c) Un as, un tres y un seis, en cualquier orden.
~ Tres cartas seguidas | condicionada sucesos
> Las cartas no se devuelven: quedan 40, 39 y 38. Hay 4 cartas de cada número y 12 figuras.
## a)
- $\frac4{40}*\frac3{39}*\frac2{38}=\frac{24}{59280}$.
= $\frac1{2470}\approx0.0004$
## b)
- $\frac{12}{40}*\frac4{39}*\frac4{38}=\frac{192}{59280}$.
= $\frac4{1235}\approx0.0032$
## c)
- En un orden fijo, $\frac{4*4*4}{59280}$. Hay $3!=6$ órdenes.
= $\frac{384}{59280}=\frac8{1235}\approx0.0065$
! No multiplicar por 6 en c).
# 3.2.4
Se probaron 10 automóviles, escogidos aleatoriamente de una misma marca y modelo, por conductores con la misma forma de conducir y en carreteras similares. Se obtuvo que el consumo medio de gasolina, en litros, por cada 100 kilómetros fue de 6,5. Estudios previos indican que el consumo de gasolina tiene una distribución normal de desviación típica 2 litros. Determinar un intervalo de confianza al 95 % para la media del consumo de gasolina de estos automóviles.
~ El consumo de diez coches | intervalos
> Se separa lo que sirve, $n=10$, media 6,5 y $\sigma=2$, de lo que solo describe la prueba.
- $E=1.96*\frac2{\sqrt{10}}\approx1.24$.
= $(5.26;\,7.74)$ litros por cada 100 km
! Tomar $n=100$ por los kilómetros.
# 3.3.1
Calcular los valores de $a$ para los cuales la inversa de la matriz
$$A=\frac15\M{a 4;-4 a}$$
coincide con su transpuesta.
~ Sin calcular la inversa | inversa matrices
> Que $A^{-1}=A^T$ quiere decir que $AA^T=I$: basta con un producto.
- $AA^T=\frac1{25}\M{a 4;-4 a}\M{a -4;4 a}=\frac1{25}\M{a^2+16 0;0 a^2+16}$.
- $a^2+16=25$: $a^2=9$.
= $a=3$ y $a=-3$
! Olvidar que $\frac15$ también se multiplica por sí mismo.
# 3.3.2
Se considera la función $f(x)=xe^{x^2}$.
a) Hallar la ecuación de la recta tangente a la gráfica de $f(x)$ en el punto de abscisa $x=1$.
b) Calcular el área del recinto plano acotado limitado por la gráfica de $f(x)$ para $x>=0$, el eje $OX$ y la recta $x=2$.
~ Una exponencial casi inmediata | derivadas areas
> La $x$ que multiplica es la mitad de la derivada del exponente: la integral sale sola.
## a)
- $f'(x)=(1+2x^2)e^{x^2}$: $f(1)=e$ y $f'(1)=3e$.
= $y=3ex-2e$
## b)
- $\int_0^2xe^{x^2}\,dx=\left[\frac12e^{x^2}\right]_0^2$.
= $\frac{e^4-1}2\approx26.80$ u²
! Derivar solo la exponencial y olvidar el producto.
%f 0 | x*exp(x^2) | 3*2.7182818*x-2*2.7182818 | -.8 1.6 -8 14
%f 1 | x*exp(x^2) ; -.3 ; 2.05 | | -.6 2.6 -20 130
# 3.3.3
El test para detectar una sustancia contaminante en agua, presenta los siguientes resultados: si el agua no está contaminada, suceso que ocurre con una probabilidad igual a 0,99, el resultado del test es que el agua está contaminada con una probabilidad igual a 0,05. Cuando el agua está contaminada, el test lo detecta con una probabilidad igual a 0,99. Se ha realizado una prueba y el test indica que hay contaminación. Calcular la probabilidad de que el agua no esté realmente contaminada. Interpretar el valor numérico obtenido.
~ Falsas alarmas | bayes condicionada
> El agua contaminada es muy rara: aunque el test falle poco, falla sobre muchísimas aguas limpias.
- El test avisa: $0.99*0.05+0.01*0.99=0.0495+0.0099=0.0594$.
- $P(\text{limpia}|\text{avisa})=\frac{0.0495}{0.0594}$.
= $\frac56\approx0.8333$: de cada 6 avisos, 5 son falsas alarmas. Un aviso no basta para decir que el agua está contaminada; hay que repetir la prueba.
! Contestar 0,05, que es la probabilidad de avisar cuando el agua está limpia.
# 3.3.4
El tiempo de conexión a Internet de los alumnos de cierta universidad, sigue una distribución normal con desviación típica 15 minutos. Para estimar la media del tiempo de conexión, se quiere calcular un intervalo de confianza que tenga una amplitud menor o igual que 6 minutos, con un nivel de confianza del 95 %. Determinar cuál es el tamaño mínimo de la muestra que es necesario observar.
~ Un intervalo de seis minutos | tamano intervalos
> La amplitud es el ancho entero del intervalo: el error máximo es la mitad, 3 minutos.
- $1.96*\frac{15}{\sqrt n}<=3$: $\sqrt n>=9.8$ y $n>=96.04$.
= 97 alumnos
! Poner 6 como error: saldrían 25.
# 3.4.1
Determinar los valores máximos y mínimos de la función $z=5x+3y$ sujeta a las restricciones
$$\begin{cases}3x+y>=4\\x+y<=6\\0<=x<=5\\0<=y<=5\end{cases}$$
~ Seis vértices | pl
> El recinto es un cuadrado al que dos rectas le cortan dos esquinas opuestas.
- Recinto de vértices $\left(\frac43,0\right)$, $(5,0)$, $(5,1)$, $(1,5)$, $(0,5)$ y $(0,4)$.
- $z$ vale, en ese orden, $\frac{20}3$, 25, 28, 20, 15 y 12.
= Máximo 28 en $(5,1)$ y mínimo $\frac{20}3\approx6.67$ en $\left(\frac43,0\right)$.
! Dar el mínimo en $(0,4)$ por no mirar $\left(\frac43,0\right)$.
%op 5,1 5*x+3*y
# 3.4.2
Sea la función $f(x)=\dfrac{-x^2+1}{2x^2+2x-12}$
Se pide:
a) Especificar su dominio de definición.
b) Estudiar su continuidad.
c) Calcular sus asíntotas si las hubiera.
~ Donde se rompe una fracción | funciones continuidad limites
> Los tres apartados dependen de dónde se anula el denominador: $2(x-2)(x+3)$.
## a)
- $2x^2+2x-12=0$: $x=2$ y $x=-3$.
= $\mathbb R-\{-3,2\}$
## b)
- Es un cociente de polinomios: continua donde existe. En $-3$ y 2 el numerador vale $-8$ y $-3$: los límites son infinitos.
= Continua en $\mathbb R-\{-3,2\}$; en $x=-3$ y $x=2$ hay discontinuidades de salto infinito.
## c)
- En el infinito, $\frac{-x^2}{2x^2}=-\frac12$.
= Verticales $x=-3$ y $x=2$; horizontal $y=-\frac12$.
! Olvidar el 2 que multiplica al denominador y dar $y=-1$.
%f 2 | (1-x^2)/(2*x^2+2*x-12) | -1/2 | -9 9 -5 5
# 3.4.3
Se elige un número natural entre el 1 y el 20 de manera que todos tengan la misma probabilidad de ser escogidos. ¿Cuál es la probabilidad de que el número escogido sea divisible por 2 o por 3? ¿Cuál es la probabilidad de que sea divisible por 3 y no por 6?
~ Contar múltiplos | sucesos
> Los múltiplos de 6 lo son de 2 y de 3: si se suman las dos listas, se cuentan dos veces.
- De 2 hay 10; de 3 hay 6 (3, 6, 9, 12, 15 y 18); de los dos, 3 (6, 12 y 18). De 2 o de 3: $10+6-3=13$.
- De 3 y no de 6: 3, 9 y 15.
= $\frac{13}{20}=0.65$ y $\frac3{20}=0.15$
! Sumar $10+6$ sin restar los repetidos.
# 3.4.4
Se ha extraído una muestra de 150 familias de residentes en un barrio obteniéndose que la renta familiar media de la misma asciende a 20000 euros. Se supone que la renta familiar de los residentes en el barrio sigue una distribución normal de desviación típica 150 euros.
a) A partir de estos datos, calcular un intervalo de confianza para la renta familiar media con un nivel de confianza del 95 %.
b) ¿Qué tamaño muestral mínimo es necesario para conseguir, con un nivel de confianza del 90 %, un error en la estimación de la renta familiar media no superior a $\pm142$ euros?
~ Un tamaño muy pequeño | intervalos tamano
> El error que se permite en b) es casi tan grande como la desviación típica: bastan unas pocas familias.
## a)
- $E=1.96*\frac{150}{\sqrt{150}}\approx24.00$.
= $(19976;\,20024)$ euros
## b)
- $1.645*\frac{150}{\sqrt n}<=142$: $\sqrt n>=1.7377$ y $n>=3.02$.
= 4 familias
! Pensar que está mal porque sale pequeño, o redondear a 3.
`);
