PAU('cs', String.raw`
# 6.3.1
Una papelería quiere liquidar hasta 78 kg de papel reciclado y hasta 138 kg de papel normal. Para ello hace dos tipos de lotes, $A$ y $B$. Los lotes $A$ están formados por 1 kg de papel reciclado y 3 kg de papel normal, y los lotes $B$ por 2 kg de papel de cada clase. El precio de venta de cada lote $A$ es de 0,9 euros y el de cada lote $B$ es de 1 euro. ¿Cuántos lotes $A$ y $B$ debe vender para maximizar sus ingresos? ¿A cuánto ascienden estos ingresos máximos?
~ Lotes de papel | pl planteamiento
> Hay una restricción por clase de papel: los kilos que gastan los lotes no pueden pasar de los que hay.
- $x$, $y$: lotes $A$ y $B$. Reciclado: $x+2y<=78$. Normal: $3x+2y<=138$. $x>=0$, $y>=0$. Ingresos: $0.9x+y$.
- Recinto de vértices $(0,0)$, $(46,0)$, $(30,24)$ y $(0,39)$.
- Los ingresos son, en ese orden, 0, 41,4, 51 y 39.
= 30 lotes $A$ y 24 lotes $B$, con unos ingresos de 51 €.
! Vender solo lotes $B$ porque son los más caros.
%op 30,24 0.9*x+y
# 6.3.2
Se considera la función real de variable real definida por:
$$f(x)=x^3-9x$$
Se pide:
a) Calcular sus máximos y mínimos relativos, si existen.
b) Calcular el área del recinto plano acotado limitado por la gráfica de $f$ y el eje $OX$.
~ Dos recintos iguales | monotonia areas
> La función es impar: lo que pasa a la izquierda de 0 se repite, girado, a la derecha.
## a)
- $f'(x)=3x^2-9=0$: $x=\pm\sqrt3$. $f''(x)=6x$, negativa en $-\sqrt3$ y positiva en $\sqrt3$.
= Máximo en $\left(-\sqrt3,6\sqrt3\right)$ y mínimo en $\left(\sqrt3,-6\sqrt3\right)$.
## b)
- Cortes: $x(x^2-9)=0$ en $-3$, 0 y 3. $\int_{-3}^0(x^3-9x)\,dx=\frac{81}4$, y el otro recinto es igual.
= $\frac{81}2=40.5$ u²
! Integrar de $-3$ a 3: da 0.
%f 1 | x^3-9*x | | -4 4 -14 14
# 6.3.3
Una persona cuida de su jardín pero es bastante distraída y se olvida de regarlo a veces. La probabilidad de que se olvide de regar el jardín es 2/3. El jardín no está en muy buenas condiciones, así que si se le riega tiene la misma probabilidad de progresar que de estropearse, pero la probabilidad de que progrese si no se le riega es de 0,25.
Si el jardín se ha estropeado, ¿cuál es la probabilidad de que la persona olvidara regarlo?
~ El jardín olvidado | bayes condicionada
> «La misma probabilidad de progresar que de estropearse» quiere decir 0,5 y 0,5.
- Se estropea: $\frac13*\frac12+\frac23*\frac34=\frac16+\frac12=\frac23$.
- De ahí, sin regar: $\frac{1/2}{2/3}$.
= $\frac34=0.75$
! Usar 0,25, que es la probabilidad de que progrese.
# 6.3.4
En cierta población humana, la media muestral $\overline X$ de una característica se distribuye mediante una distribución normal. La probabilidad de que $\overline X$ sea menor o igual a 75 es 0,58 y la de que $\overline X$ sea mayor que 80 es 0,04. Hallar la media y la desviación típica de $\overline X$. (Tamaño muestral $n=100$).
~ La tabla al revés | media-muestral
> Cada probabilidad, buscada en la tabla, da una ecuación; las incógnitas son $\mu$ y la desviación típica $s$ de $\overline X$.
- $P(Z<=z)=0.58$ en $z=0.20$: $75-\mu=0.20s$.
- $P(Z<=z)=0.96$ en $z=1.75$: $80-\mu=1.75s$.
- Restando, $5=1.55s$: $s\approx3.23$ y $\mu=75-0.20s$.
= Media 74,35 y desviación típica 3,23
! Dividir otra vez entre $\sqrt{100}$: piden la desviación típica de $\overline X$, que es la que ha salido.
# 6.4.1
Encontrar todas las matrices $X$ cuadradas $2\times2$ que satisfacen la igualdad
$$XA=AX$$
en cada uno de los casos siguientes:
a) $A=\M{1 0;0 3}$
b) $A=\M{0 1;3 0}$
~ Las que conmutan con $A$ | matrices sistemas
> Se escribe $X=\M{a b;c d}$ y se comparan los dos productos elemento a elemento.
## a)
- $XA=\M{a 3b;c 3d}$ y $AX=\M{a b;3c 3d}$: $3b=b$ y $c=3c$.
= $X=\M{a 0;0 d}$, con $a$ y $d$ cualesquiera
## b)
- $XA=\M{3b a;3d c}$ y $AX=\M{c d;3a 3b}$: $c=3b$ y $d=a$.
= $X=\M{a b;3b a}$, con $a$ y $b$ cualesquiera
! Pensar que solo conmutan la identidad y la propia $A$.
# 6.4.2
Se considera la curva de ecuación cartesiana:
$$y=x^2+8x$$
Se pide:
a) Calcular las coordenadas del punto en el que la recta tangente a la curva es paralela a la recta $y=2x$
b) Calcular el área del recinto plano acotado limitado por las gráficas de la curva dada y de la recta de ecuación cartesiana $y=x+8$
~ Una paralela y un recinto | derivadas areas
> Paralela quiere decir misma pendiente: la derivada tiene que valer 2.
## a)
- $2x+8=2$: $x=-3$ e $y=9-24$.
= $(-3,-15)$
## b)
- Cortes: $x^2+7x-8=0$: $x=-8$ y $x=1$. La recta va por encima.
- $\int_{-8}^1(8-7x-x^2)\,dx=\left[8x-\frac{7x^2}2-\frac{x^3}3\right]_{-8}^1=\frac{25}6+\frac{352}3$.
= $\frac{243}2=121.5$ u²
! Dar solo $x=-3$ en a): piden las dos coordenadas.
%f 0 | x^2+8*x | 2*x-9 | -10 3 -20 14
%f 1 | x+8 | x^2+8*x | -10 3 -20 14
%area 1 -8 1 243/2
# 6.4.3
Se considera el experimento consistente en lanzar una moneda equilibrada y un dado. Se pide:
a) Describir el espacio muestral de este experimento.
b) Determinar la probabilidad del suceso: «obtener una cara en la moneda y un número par en el dado».
~ Una moneda y un dado | sucesos
> Cada resultado es una pareja: lo que sale en la moneda y lo que sale en el dado.
## a)
- 2 opciones en la moneda por 6 en el dado: 12 parejas igual de probables.
= $\{C1,C2,C3,C4,C5,C6,X1,X2,X3,X4,X5,X6\}$, con $C$ de cara y $X$ de cruz
## b)
- $C2$, $C4$ y $C6$: 3 de 12.
= $\frac14=0.25$
! Contar 8 resultados, sumando $2+6$.
# 6.4.4
El tiempo de espera en minutos en una ventanilla se supone aproximado mediante una distribución $N(\mu,\sigma)$ con $\sigma=3$ minutos. Se lleva a cabo un muestreo aleatorio simple de 10 individuos y se obtiene que la media muestral del tiempo de espera es de 5 minutos. Determinar un intervalo de confianza al 95 % para $\mu$.
~ Esperar en la ventanilla | intervalos
> Todos los datos están en el enunciado: es la fórmula del intervalo tal cual.
- $E=1.96*\frac3{\sqrt{10}}\approx1.86$.
= $(3.14;\,6.86)$ minutos
! Usar $\frac3{10}$ en lugar de $\frac3{\sqrt{10}}$.
# 6.1.1
Sea el sistema de ecuaciones lineales dependientes del parámetro $a$
$$\begin{cases}x+y+(a+1)z=9\\3x-2y+z=20a\\x+y+2az=9\end{cases}$$
a) Discutir el sistema para los diferentes valores del parámetro $a$.
b) Resolver el sistema en el caso de que tenga infinitas soluciones.
c) Resolver el sistema para $a=2$.
~ Tercera menos primera | discusion sistemas
> La resta es $(a-1)z=0$: si $a\neq1$, la $z$ es 0 y lo demás es un sistema de dos ecuaciones.
## a)
- $|A|=5-5a$.
- Si $a=1$: la primera y la tercera son iguales.
= Determinado si $a\neq1$; indeterminado si $a=1$.
## b)
- $a=1$: $x+y=9-2z$ y $3x-2y=20-z$. El doble de la primera más la segunda: $5x=38-5z$.
= $x=\frac{38}5-\lambda$, $y=\frac75-\lambda$, $z=\lambda$
## c)
- $a=2$: $z=0$, $x+y=9$ y $3x-2y=40$. $5x=58$.
= $x=\frac{58}5$, $y=-\frac{13}5$, $z=0$
! Olvidar que $20a$ cambia con el parámetro.
# 6.1.2
Calcular el área del recinto acotado limitado por la gráfica de la función
$$f(x)=x^3+5x^2+2x-8$$
y el eje $OX$.
~ Dos recintos y una cúbica | areas
> Una raíz se encuentra probando con los divisores de 8; las otras dos, dividiendo.
- $f(1)=0$ y $f(x)=(x-1)(x+2)(x+4)$: cortes en $-4$, $-2$ y 1.
- $F(x)=\frac{x^4}4+\frac{5x^3}3+x^2-8x$: $F(-4)=\frac{16}3$, $F(-2)=\frac{32}3$ y $F(1)=-\frac{61}{12}$.
- De $-4$ a $-2$: $\frac{16}3$. De $-2$ a 1: $-\frac{63}4$, por debajo del eje.
= $\frac{16}3+\frac{63}4=\frac{253}{12}\approx21.08$ u²
! Sumar las dos integrales con su signo.
%f 0 | x^3+5*x^2+2*x-8 | | -5.2 2 -11 8
# 6.1.3
Se dispone de la siguiente información relativa a los sucesos $A$ y $B$:
$$P(A)=0.6\quad P(B)=0.2\quad P(A\cap B)=0.12$$
a) Calcular las probabilidades de los sucesos $(A\cup B)$ y $(A|(A\cup B))$
b) ¿Son incompatibles? ¿Son independientes?
~ Incompatibles no es independientes | sucesos condicionada
> Incompatibles: no pueden darse a la vez. Independientes: que se dé uno no cambia la probabilidad del otro.
## a)
- $P(A\cup B)=0.6+0.2-0.12=0.68$.
- $A$ está dentro de $A\cup B$: $P(A|(A\cup B))=\frac{0.6}{0.68}$.
= $0.68$ y $\frac{15}{17}\approx0.8824$
## b)
- $P(A\cap B)=0.12\neq0$, y $0.6*0.2=0.12$.
= No son incompatibles; sí son independientes.
! Poner $P(A\cap B)$ en el numerador de la condicionada.
# 6.1.4
El tiempo de conexión a Internet de los clientes de un cibercafé tiene una distribución normal de media $\mu$ y desviación típica 1,2 horas. Una muestra de 40 clientes ha dado como resultado una media de tiempo de conexión de 2,85 horas. Se pide:
a) Determinar un intervalo de confianza al 95 % para $\mu$.
b) Calcular el tamaño mínimo que debería tener la muestra para estimar la media de tiempo diario de conexión a Internet de los clientes de ese cibercafé, con un error menor o igual que 0,25 horas y una probabilidad de 0,95.
~ Horas en el cibercafé | intervalos tamano
> Con 40 clientes el error pasa de un tercio de hora; para dejarlo en un cuarto hacen falta más del doble.
## a)
- $E=1.96*\frac{1.2}{\sqrt{40}}\approx0.37$.
= $(2.48;\,3.22)$ horas
## b)
- $1.96*\frac{1.2}{\sqrt n}<=0.25$: $\sqrt n>=9.408$ y $n>=88.51$.
= 89 clientes
! Confundir 0,25 horas con 25 minutos.
# 6.2.1
Un taller dedicado a la confección de prendas de punto fabrica dos tipos de prendas: $A$ y $B$. Para la confección de la prenda de tipo $A$ se necesitan 30 minutos de trabajo manual y 45 minutos de máquina. Para la de tipo $B$, 60 minutos de trabajo manual y 20 minutos de máquina. El taller dispone al mes como máximo de 85 horas para el trabajo manual y de 75 horas para el trabajo de máquina y debe de confeccionar al menos 100 prendas. Si los beneficios son de 20 euros por cada prenda de tipo $A$ y de 17 euros por cada prenda de tipo $B$, ¿cuántas prendas de cada tipo debe de fabricar al mes, para obtener el máximo beneficio y a cuánto asciende éste?
~ Prendas de punto | pl planteamiento
> Los tiempos por prenda van en minutos y los del mes, en horas: se pasa todo a minutos.
- $x$, $y$: prendas $A$ y $B$. $30x+60y<=5100$, $45x+20y<=4500$, $x+y>=100$, $x>=0$, $y>=0$. Beneficio: $20x+17y$.
- Simplificadas: $x+2y<=170$ y $9x+4y<=900$.
- Recinto de vértices $(100,0)$, $(80,45)$ y $(30,70)$.
- El beneficio es, en ese orden, 2000, 2365 y 1790.
= 80 prendas de $A$ y 45 de $B$, con un beneficio de 2365 €.
! Comparar 30 minutos con 85 horas.
%op 80,45 20*x+17*y
# 6.2.2
Calcular el valor de $a>0$ para que el área de la región plana acotada limitada por las gráficas de las curvas $y=x^3$, $y=ax$, sea igual a 4.
~ Buscar la recta que da el área | areas
> El área sale en función de $a$; después se iguala a 4.
- Cortes: $x^3=ax$ en $x=0$ y $x=\pm\sqrt a$. Son dos recintos iguales.
- $2\int_0^{\sqrt a}(ax-x^3)\,dx=2\left(\frac{a^2}2-\frac{a^2}4\right)=\frac{a^2}2=4$.
= $a=\sqrt8=2\sqrt2\approx2.83$
! Contar un solo recinto.
%f 0 | 2.828427*x | x^3 | -2.3 2.3 -6 6
# 6.2.3
Una urna contiene dos bolas. La urna se llenó tirando una moneda equilibrada al aire dos veces y poniendo una bola blanca por cada cara y una negra por cada cruz. Se extrae una bola de la urna y resulta ser blanca. Hallar la probabilidad de que la otra bola de la urna sea también blanca.
~ Lo que esconde la urna | bayes condicionada
> Que la otra sea blanca es lo mismo que decir que la urna tenía dos blancas.
- Urnas posibles: dos blancas, $\frac14$; una de cada, $\frac12$; dos negras, $\frac14$.
- Sale blanca: $\frac14*1+\frac12*\frac12+\frac14*0=\frac12$.
- $P(\text{dos blancas}|\text{sale blanca})=\frac{1/4}{1/2}$.
= $\frac12$
! Dar la misma probabilidad a las tres urnas.
# 6.2.4
Un fabricante de automóviles afirma que los coches de un cierto modelo tienen un consumo por cada 100 kilómetros que se puede aproximar por una distribución normal con desviación típica 0,68 litros. Se observa una muestra aleatoria simple de 20 coches del citado modelo y se obtiene una media de consumo de 6,8 litros. Determinar un intervalo de confianza al 95 % para la media de consumo de ese modelo de vehículos.
~ El consumo de veinte coches | intervalos
> Los 100 kilómetros solo dicen en qué unidad se mide: no entran en la cuenta.
- $E=1.96*\frac{0.68}{\sqrt{20}}\approx0.30$.
= $(6.50;\,7.10)$ litros
! Tomar $n=100$.
# 6.5.1
Una empresa fabrica láminas de aluminio de dos grosores, finas y gruesas, y dispone cada mes de 400 kg de aluminio y 450 horas de trabajo para fabricarlas. Cada m² de lámina fina necesita 5 kg de aluminio y 10 horas de trabajo, y deja una ganancia de 45 euros. Cada m² de lámina gruesa necesita 20 kg y 15 horas de trabajo, y deja una ganancia de 80 euros. ¿Cuántos m² de cada lámina debe fabricar la empresa al mes para que la ganancia sea máxima, y a cuánto asciende ésta?
~ Láminas finas y gruesas | pl planteamiento
> Las finas gastan poco aluminio y muchas horas; las gruesas, al revés: lo mejor es mezclar.
- $x$, $y$: m² de lámina fina y de gruesa. $5x+20y<=400$, $10x+15y<=450$, $x>=0$, $y>=0$. Ganancia: $45x+80y$.
- Simplificadas: $x+4y<=80$ y $2x+3y<=90$.
- Recinto de vértices $(0,0)$, $(45,0)$, $(24,14)$ y $(0,20)$.
- La ganancia es, en ese orden, 0, 2025, 2200 y 1600.
= 24 m² de lámina fina y 14 m² de gruesa, con una ganancia de 2200 €.
! Fabricar solo gruesas porque dejan más por m².
%op 24,14 45*x+80*y
# 6.5.2
Dada la función real de variable real definida por:
$$f(x)=\frac{x^2-16}{x^2-4}$$
Se pide:
a) Encontrar las asíntotas de la función.
b) Especificar el signo de la función en las distintas regiones en las que está definida.
~ El signo, tramo a tramo | limites representacion
> El signo solo puede cambiar donde se anula el numerador o el denominador: en cuatro puntos.
## a)
- El denominador es 0 en $\pm2$, donde el numerador vale $-12$. En el infinito, $\frac{x^2}{x^2}=1$.
= Verticales $x=2$ y $x=-2$; horizontal $y=1$.
## b)
- El numerador es 0 en $\pm4$. Se prueba un número de cada tramo: por ejemplo, $f(0)=4$ y $f(3)=-\frac75$.
= Positiva en $(-\infty,-4)$, $(-2,2)$ y $(4,+\infty)$; negativa en $(-4,-2)$ y $(2,4)$.
! Olvidar los puntos donde se anula el denominador.
%f 1 | (x^2-16)/(x^2-4) | 1 | -9 9 -8 12
# 6.5.3
Los tigres de cierto país proceden de tres reservas: el 30 % de la primera, el 25 % de la segunda y el 45 % de la tercera. La proporción de tigres albinos de la primera reserva es 0,2 %, mientras que dicha proporción es 0,5 % en la segunda, y 0,1 % en la tercera. ¿Cuál es la probabilidad de que un tigre de ese país sea albino?
~ Tigres albinos | condicionada
> 0,2 % es 0,002: con porcentajes tan pequeños, el error está en la coma.
- $0.30*0.002+0.25*0.005+0.45*0.001=0.0006+0.00125+0.00045$.
= $0.0023$, un 0,23 %
! Escribir 0,2 % como 0,02.
# 6.5.4
La duración de la batería de cierto teléfono móvil se puede aproximar por una distribución normal con una desviación típica de 5 meses. Se toma una muestra aleatoria simple de 10 baterías y se obtienen las siguientes duraciones (en meses):
$$33\quad34\quad26\quad37\quad30\quad39\quad26\quad31\quad36\quad19$$
Hallar un intervalo de confianza al 95 % para la duración media de este modelo de baterías.
~ Baterías de móvil | intervalos
> Con los diez datos se calcula la media; la desviación típica ya la dan.
- $\overline x=\frac{311}{10}=31.1$. $E=1.96*\frac5{\sqrt{10}}\approx3.10$.
= $(28.00;\,34.20)$ meses
! Calcular la desviación típica de la muestra y usarla en lugar de 5.
# 6.6.1
Se considera el sistema de ecuaciones lineales, dependiente del parámetro real $a$:
$$\begin{cases}x+y+2z=2\\-2x+3y+z=1\\-x+ay+3z=3\end{cases}$$
a) Discutir el sistema para los distintos valores de $a$.
b) Resolver el sistema para $a=2$.
~ La suma de las dos primeras | discusion sistemas
> La suma es $-x+4y+3z=3$: es la tercera ecuación cuando $a=4$.
## a)
- $|A|=\D{1 1 2;-2 3 1;-1 a 3}=20-5a$.
- Si $a=4$, la tercera ecuación es la suma de las otras dos.
= Determinado si $a\neq4$; indeterminado si $a=4$.
## b)
- $a=2$: la suma de las dos primeras menos la tercera da $2y=0$. Queda $x+2z=2$ y $-2x+z=1$.
= $x=0$, $y=0$, $z=1$
! Decir que con $a=4$ es incompatible sin mirar los términos independientes.
# 6.6.2
Representar gráficamente la región acotada limitada por las gráficas de las funciones
$$f(x)=9-x^2,\quad g(x)=3+x$$
y obtener su área.
~ Parábola y recta | areas representacion
> La parábola se abre hacia abajo: entre los dos cortes va por encima de la recta.
- Cortes: $9-x^2=3+x$, es decir, $x^2+x-6=0$: $(-3,0)$ y $(2,5)$. El vértice de la parábola es $(0,9)$.
- $\int_{-3}^2(6-x-x^2)\,dx=\left[6x-\frac{x^2}2-\frac{x^3}3\right]_{-3}^2=\frac{22}3+\frac{27}2$.
= $\frac{125}6\approx20.83$ u²
! Integrar hasta 3, donde la parábola corta al eje.
%f 0 | 9-x^2 | 3+x | -4.4 4.4 -3 11
%area 0 -3 2 125/6
# 6.6.3
Una urna contiene 10 bolas blancas y 5 negras. Se extraen dos bolas al azar sin reemplazamiento. ¿Cuál es la probabilidad de que sean del mismo color?
~ Dos bolas iguales | condicionada sucesos
> Del mismo color hay dos maneras: las dos blancas o las dos negras.
- Blancas: $\frac{10}{15}*\frac9{14}=\frac37$. Negras: $\frac5{15}*\frac4{14}=\frac2{21}$.
= $\frac{11}{21}\approx0.5238$
! Dejar 15 bolas en la segunda extracción.
# 6.6.4
El peso en kg de los estudiantes universitarios de una gran ciudad se supone aproximado por una distribución normal con media 60 kg y desviación típica 8 kg. Se toman 100 muestras aleatorias simples de 64 estudiantes cada una. Se pide:
a) La media y la desviación típica de la distribución de la media muestral
b) ¿En cuántas de las 100 muestras cabe esperar una media entre 59 y 61 kg?
~ Cien muestras de 64 | media-muestral
> 64 es el tamaño de cada muestra; 100, el número de muestras: hacen papeles distintos.
## a)
- $\frac8{\sqrt{64}}=1$.
= Media 60 kg y desviación típica 1 kg.
## b)
- $P(-1<Z<1)=2*0.8413-1=0.6826$. $100*0.6826=68.26$.
= En unas 68 muestras.
! Dividir la desviación entre $\sqrt{100}$.
`);
