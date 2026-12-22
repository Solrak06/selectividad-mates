/* Sesiones de Matemáticas: lo esencial de cada tema para Míralo, Tócalo, Hazlo y Así cayó. Mismo formato que js/temas (ver js/materias.js); los apuntes completos están en los otros archivos de esta carpeta. */
window.SESIONES = {};
window.leerTemas(String.raw`
# matrices | Matrices
idea: Una matriz es una tabla de números que se puede sumar, multiplicar y girar. Solo una regla sorprende: el orden importa.
## Multiplicar es fila por columna
El elemento de la fila 2 y la columna 1 sale de multiplicar la **fila 2** de la primera por la **columna 1** de la segunda.
= Un elemento del producto: $c_{21}=a_{21}b_{11}+a_{22}b_{21}$
flujo: mira los tamaños > columnas de la primera = filas de la segunda > el resultado toma los extremos > fila por columna
Una $2\times3$ por una $3\times4$ da una $2\times4$.
## El orden importa
En general $AB\neq BA$. Por eso $(A+B)^2=A^2+AB+BA+B^2$, y no lo que harías con números.
= Traspuesta de un producto: $(AB)^t=B^tA^t$
parejas: ¿Qué matriz es? | $A^t=A$ = simétrica ; $A^t=-A$ = antisimétrica ; $AI=A$ = I es la identidad ; ceros bajo la diagonal = triangular superior
guia: $A$ es $2\times3$ y $B$ es $3\times2$. ¿Qué puedes calcular?
paso: ¿Se puede hacer $AB$? | Sí, y sale $2\times2$ => Coinciden los 3 de dentro y quedan los de fuera. | No => Las columnas de A son 3 y las filas de B también. | Sí, y sale $3\times3$ => Ese es $BA$.
paso: ¿Y $A+B$? | No => Para sumar deben tener el mismo tamaño. | Sí => Una es $2\times3$ y la otra $3\times2$. | Solo si son cuadradas => Basta con que midan lo mismo.
paso: ¿Y $A+B^t$? | Sí => $B^t$ es $2\times3$. | No => Al trasponer, el tamaño se gira. | Solo si $A=B$ => No hace falta.
fin: Antes de calcular, escribe los tamaños.
* Si $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, ¿cuánto vale $A^2$? | $\begin{pmatrix}1&4\\0&1\end{pmatrix}$ => Primera fila por segunda columna: $1\cdot2+2\cdot1=4$. | $\begin{pmatrix}1&4\\0&2\end{pmatrix}$ => El último es $0\cdot2+1\cdot1=1$. | $\begin{pmatrix}1&2\\0&1\end{pmatrix}$ => Falta sumar el segundo producto. | $\begin{pmatrix}2&4\\0&2\end{pmatrix}$ => Eso es $2A$.
! Escribir $(A+B)^2=A^2+2AB+B^2$.
> Casi siempre como primer paso: operar, y luego una potencia, una inversa o una ecuación.

# potencias | Potencias de matrices
idea: Nadie multiplica una matriz por sí misma cien veces: se calculan dos o tres y se busca el patrón.
## Tres patrones
| Si al calcular… | Entonces… |
| $A^3=I$ | Se repite cada 3: divide el exponente entre 3 y mira el resto |
| $A^2=\lambda A$ | $A^n=\lambda^{n-1}A$ |
| $A=I+N$ con $N^2=0$ | $A^n=I+nN$ |
flujo: calcula $A^2$ y $A^3$ > busca el patrón > escribe $A^n$ > demuéstralo si lo piden > sustituye n
## Demostrar por inducción
Se cumple para $n=1$; si se cumple para $n$, compruebas que $A^{n+1}=A^n\cdot A$ también encaja.
guia: $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$. Calcula $A^{50}$.
paso: ¿Cuánto vale $A^2$? | $-I$ => Es un giro de 90°, dos veces: media vuelta. | $I$ => Eso es $A^4$. | $A$ => Multiplica otra vez.
paso: ¿Cada cuánto se repite? | Cada 4 => $A^4=(-I)^2=I$. | Cada 2 => $A^2$ es $-I$, no $I$. | No se repite => Cuatro giros de 90° son una vuelta.
paso: $50=4\cdot12+2$. ¿Entonces? | $A^{50}=A^2=-I$ => Solo cuenta el resto. | $A^{50}=I$ => El resto no es 0. | $A^{50}=A$ => El resto no es 1.
fin: Exponente grande, resto pequeño.
* Si $A^2=3A$, ¿cuánto vale $A^4$? | $27A$ => $A^3=3A^2=9A$ y $A^4=9A^2=27A$. | $81A$ => El exponente de 3 es $n-1=3$. | $12A$ => Se multiplica, no se suma.
clasifica: ¿Qué patrón es? | Cíclica: $A^2=I$, $A^4=I$ ; Crece con λ: $A^2=5A$ ; Suma: $(I+N)$ con $N^2=0$
! Elevar cada elemento de la matriz al exponente: solo vale si es diagonal.
> Calcular $A^n$ o una potencia concreta muy grande, a veces con demostración.

# determinantes | Determinantes
idea: Un determinante resume una matriz cuadrada en un número: si es cero, algo se ha aplastado.
## Calcularlo
= Orden 2: $\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$
En orden 3, **Sarrus**: tres productos hacia abajo suman y tres hacia arriba restan. En orden 4, haz ceros en una línea y desarrolla por ella.
## Propiedades que ahorran cuentas
| Si haces esto… | el determinante… |
| Cambiar dos filas | cambia de signo |
| Multiplicar una fila por $k$ | se multiplica por $k$ |
| Sumar a una fila un múltiplo de otra | no cambia |
| Trasponer | no cambia |
= En orden n: $\det(kA)=k^n\det A$
= Producto: $\det(AB)=\det A\cdot\det B$
guia: $A$ es de orden 3 y $\det A=2$. Halla $\det(3A^{-1})$.
paso: ¿Cuánto vale $\det A^{-1}$? | $\frac12$ => Es el inverso, porque $\det A\cdot\det A^{-1}=1$. | $-2$ => No cambia de signo. | $2$ => Solo si fuera 1.
paso: ¿Cómo sale el 3? | Como $3^3=27$ => Multiplica las tres filas. | Como 3 => Solo si multiplicaras una fila. | Como 9 => Sería de orden 2.
fin: $27\cdot\frac12=\frac{27}{2}$.
clasifica: ¿Vale cero? | Sí: dos filas iguales, una fila de ceros, una fila doble de otra ; No siempre: un cero en la diagonal, números muy pequeños
* $\begin{vmatrix}2&3\\4&6\end{vmatrix}$ vale… | 0 => La segunda fila es el doble de la primera. | 24 => Sería sumar los productos. | $-24$ => $12-12$.
! Sacar $k$ en vez de $k^n$ de $\det(kA)$.
> Suele ser el arranque: con él decides si hay inversa, qué rango hay o cuándo un sistema es compatible.

# inversa | Matriz inversa
idea: La inversa deshace lo que hace una matriz, y solo existe si su determinante no es cero.
## Cuándo existe
= Condición: $A$ invertible $\iff \det A\neq0$
Con parámetro: iguala el determinante a cero; para esos valores **no** hay inversa.
## Calcularla
flujo: determinante > adjuntos con su signo > traspón > divide entre el determinante > comprueba $A\cdot A^{-1}=I$
= Fórmula: $A^{-1}=\dfrac{1}{\det A}\,(\operatorname{Adj}A)^t$
= Orden 2: $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$
= Producto: $(AB)^{-1}=B^{-1}A^{-1}$
guia: Halla la inversa de $\begin{pmatrix}2&1\\5&3\end{pmatrix}$.
paso: ¿Determinante? | 1 => $2\cdot3-1\cdot5=1$. | 11 => Es una resta. | $-1$ => El orden es $ad-bc$.
paso: ¿Qué se hace con la diagonal? | Se intercambian el 2 y el 3 => Y los otros cambian de signo. | Cambian de signo => Eso les pasa al 1 y al 5. | Nada => Se intercambian.
paso: ¿Resultado? | $\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$ => Al dividir entre 1 no cambia. | $\begin{pmatrix}2&-1\\-5&3\end{pmatrix}$ => Falta intercambiar la diagonal. | $\begin{pmatrix}3&1\\5&2\end{pmatrix}$ => Faltan los signos.
fin: Multiplica por la original: tiene que salir la identidad.
* ¿Para qué valores no tiene inversa $\begin{pmatrix}m&2\\2&m\end{pmatrix}$? | $m=2$ y $m=-2$ => $m^2-4=0$. | Solo $m=2$ => El cuadrado tiene dos soluciones. | $m=0$ => El determinante sería $-4$.
! Olvidar trasponer la matriz de adjuntos, o el signo de los lugares impares.
> Discutir para qué valores hay inversa y calcularla para uno concreto.

# ecmatriciales | Ecuaciones matriciales
idea: Es despejar como siempre, con una condición: se multiplica por el mismo lado en los dos miembros.
## Las tres formas
| Ecuación | Solución |
| $AX=B$ | $X=A^{-1}B$ |
| $XA=B$ | $X=BA^{-1}$ |
| $AXB=C$ | $X=A^{-1}CB^{-1}$ |
## Sacar factor común
Si aparece $X$ suelta, es $IX$. Así, $AX+X=(A+I)X$: **I**, nunca un 1.
flujo: junta las X a un lado > factor común por su lado > comprueba que el determinante no es cero > multiplica por la inversa
guia: Despeja $X$ en $AX-B=2X$.
paso: ¿Qué juntas? | $AX-2X=B$ => Las X a un lado y lo demás al otro. | $AX=2X-B$ => Siguen separadas. | $X=2X+B$ => Has perdido A.
paso: ¿Factor común? | $(A-2I)X=B$ => El 2 necesita la identidad. | $(A-2)X=B$ => No se puede restar un número a una matriz. | $X(A-2I)=B$ => La X está a la derecha.
paso: ¿Y ahora? | $X=(A-2I)^{-1}B$ => La inversa, por la izquierda en los dos lados. | $X=B(A-2I)^{-1}$ => Es el lado contrario. | $X=\frac{B}{A-2I}$ => No existe la división de matrices.
fin: Junta, factor común con I, inversa por su lado.
* Si $A$ no tiene inversa, para resolver $AX=B$… | pones incógnitas en X y resuelves el sistema => Puede tener muchas soluciones o ninguna. | no hay solución nunca => Puede haberla. | usas la traspuesta => No sirve para despejar.
! Multiplicar por la inversa a la derecha en un miembro y a la izquierda en el otro.
> Despejar, calcular la inversa y multiplicar. Se comprueba sustituyendo.

# rango | Rango
idea: El rango cuenta cuántas filas dicen algo nuevo.
## Qué mide
Es el número de filas (o columnas, da lo mismo) **linealmente independientes**. Una fila que es suma de otras no cuenta.
## Dos métodos
**Menores**: el tamaño del mayor determinante distinto de cero. **Gauss**: haces ceros en escalera y cuentas las filas no nulas.
flujo: busca un menor de orden 2 no nulo > amplíalo con otra fila y columna > si alguno no es cero, rango 3 > si todos son cero, rango 2
guia: Rango de $A=\begin{pmatrix}1&2&3\\2&4&6\\1&0&1\end{pmatrix}$.
paso: ¿Ves alguna fila que sobre? | La segunda: es el doble de la primera => No aporta nada. | La tercera => No es múltiplo de la primera. | Ninguna => Compara la primera y la segunda.
paso: ¿Y las otras dos son independientes? | Sí: $\begin{vmatrix}1&2\\1&0\end{vmatrix}=-2$ => Hay un menor no nulo de orden 2. | No => No son proporcionales. | No se puede saber => Basta un menor.
fin: Rango 2.
clasifica: ¿Cambia el rango? | No cambia: cambiar filas de sitio, trasponer, multiplicar una fila por 5 ; Puede cambiar: borrar una fila, multiplicar una fila por 0
* Una matriz $3\times5$ puede tener rango… | como mucho 3 => No puede superar ni las filas ni las columnas. | como mucho 5 => Solo hay 3 filas. | 15 => Ese es el número de elementos.
! Decir que el rango es 2 con un solo menor de orden 3 nulo: hay que comprobar los demás.
> Rango según un parámetro, casi siempre como paso de una discusión de sistemas.

# sistemas | Sistemas de ecuaciones
idea: Resolver un sistema de tres ecuaciones es buscar dónde se cruzan tres planos.
## Tres finales posibles
| Tipo | Soluciones | En el espacio |
| Compatible determinado | Una | Un punto |
| Compatible indeterminado | Infinitas | Una recta o un plano |
| Incompatible | Ninguna | No hay punto común |
## Rouché-Frobenius
= Compatible: $\operatorname{rg}A=\operatorname{rg}A^*$
Si además coincide con el número de incógnitas, solución única. Si es menor, infinitas.
**Gauss** hace ceros en escalera. **Cramer**, si $\det A\neq0$, da cada incógnita como cociente de dos determinantes.
orden: Resolver con Gauss | Escribe la matriz ampliada > Haz ceros bajo el primer elemento > Haz cero bajo el segundo > Lee la última ecuación > Sustituye hacia arriba
guia: Tras Gauss, la última fila queda $0\;0\;0\mid 5$.
paso: ¿Qué ecuación es? | $0=5$ => Imposible. | $z=5$ => El coeficiente de z es 0. | $5z=0$ => El 5 es el término independiente.
paso: ¿Qué sistema es? | Incompatible => $\operatorname{rg}A=2$ y $\operatorname{rg}A^*=3$. | Indeterminado => Eso sería con $0=0$. | Determinado => No tiene solución.
fin: La última fila lo decide.
* Un sistema con tres incógnitas y rangos 2 y 2 tiene… | infinitas soluciones, con un parámetro => $3-2=1$ grado de libertad. | una solución => El rango tendría que ser 3. | ninguna => Los rangos coinciden.
! Dar una sola solución cuando el sistema es indeterminado.
> Resolver, clasificar e interpretar; o plantear un problema con palabras.

# discusion | Discutir un sistema con parámetro
idea: Una receta de cuatro pasos que siempre funciona: determinante, valores críticos, rangos y conclusión.
## La receta
flujo: calcula $\det A$ > iguálalo a cero > si el parámetro no es uno de esos valores: solución única > para cada valor crítico, estudia los dos rangos
## Cómo se escribe
Una línea por caso, con los rangos y el nombre: «Si $m\neq1$ y $m\neq-2$, $\operatorname{rg}A=\operatorname{rg}A^*=3$: compatible determinado».
guia: $x+y+z=1$, $\;x+my+z=1$, $\;x+y+mz=m$. Su determinante es $(m-1)^2$.
paso: ¿Cuál es el valor crítico? | $m=1$ => Solo ahí se anula. | $m=0$ => El determinante sería 1. | $m=1$ y $m=-1$ => El cuadrado es de $m-1$.
paso: Para $m\neq1$… | compatible determinado => Rango 3 igual al número de incógnitas. | incompatible => El determinante no es cero. | indeterminado => Tendría rango menor.
paso: Para $m=1$, las tres ecuaciones quedan… | iguales: $x+y+z=1$ => Rango 1 en las dos matrices. | contradictorias => Los términos también valen 1. | con dos distintas => Sustituye y compáralas.
paso: Entonces es… | indeterminado con dos parámetros => $3-1=2$. | indeterminado con uno => El rango es 1. | incompatible => Los rangos coinciden.
fin: Dos casos, dos líneas y una conclusión para cada uno.
clasifica: Con tres incógnitas | Determinado: rangos 3 y 3 ; Indeterminado: rangos 2 y 2, rangos 1 y 1 ; Incompatible: rangos 2 y 3, rangos 1 y 2
* Si $\det A=0$, el sistema es… | indeterminado o incompatible: hay que mirar el rango de la ampliada => No es determinado, pero falta decidir. | siempre incompatible => Puede tener infinitas. | siempre indeterminado => Puede no tener ninguna.
! Olvidar resolver el caso que piden, después de discutirlo.
> Es uno de los ejercicios más repetidos: discutir según el parámetro y resolver para un valor.

# planteamiento | Plantear problemas
idea: La parte difícil no es resolver: es elegir bien qué son x, y, z.
## Cinco pasos
orden: De las palabras al sistema | Lee la pregunta final > Define las incógnitas con unidades > Una ecuación por frase > Resuelve > Comprueba en el enunciado y responde
## Diccionario
| Dice… | Escribes… |
| El doble de x menos 3 | $2x-3$ |
| Un 20 % más que x | $1{,}2x$ |
| x es tres veces y | $x=3y$ |
| Dentro de 5 años | $x+5$ |
guia: En una caja hay 30 billetes de 5, 10 y 20 euros, y suman 355 €. Hay el doble de billetes de 10 que de 5.
paso: ¿Qué es x? | El número de billetes de 5 € => Y así y, z con los de 10 y 20. | El dinero en billetes de 5 € => Se puede, pero complica. | El valor del billete => Ya lo sabes.
paso: ¿Cómo escribes el dinero? | $5x+10y+20z=355$ => Cantidad por valor. | $x+y+z=355$ => Eso cuenta billetes: son 30. | $35(x+y+z)=355$ => No valen todos lo mismo.
paso: ¿Y la última frase? | $y=2x$ => Los de 10 son el doble. | $x=2y$ => Está al revés: comprueba con x = 1. | $y=x+2$ => Es el doble, no dos más.
fin: Sale $x=7$, $y=14$, $z=9$. Y cuadra: $35+140+180=355$.
* El precio sube un 10 % y luego baja un 10 %. Queda… | un 1 % más barato => $1{,}1\cdot0{,}9=0{,}99$. | igual => Los porcentajes no se aplican a la misma cantidad. | un 1 % más caro => 0,99 es menos que 1.
! Responder con x, y, z sin decir qué son ni sus unidades.
> Un problema de precios, mezclas o edades que lleva a tres ecuaciones.

# pl | Programación lineal
idea: Dibujas todo lo que está permitido, y el mejor resultado está en una esquina.
## De las palabras al dibujo
flujo: incógnitas > restricciones como inecuaciones > recta de cada una > prueba el (0, 0) para elegir lado > región factible > vértices > función objetivo en cada vértice
**Al menos** es $\geq$. **Como máximo** es $\leq$. No olvides $x\geq0$, $y\geq0$.
## Dónde está el óptimo
Si existe, está en un **vértice**; o en todo un lado si dos vértices vecinos empatan. Si la región no está acotada, puede no haber máximo.
guia: Con $x+y\leq6$, $x\leq4$, $x,y\geq0$, haz máxima $z=3x+2y$.
paso: ¿Cuáles son los vértices? | (0,0), (4,0), (4,2) y (0,6) => $x=4$ corta a $x+y=6$ en (4,2). | (0,0), (6,0) y (0,6) => El (6,0) incumple $x\leq4$. | (4,2) solo => Hay cuatro esquinas.
paso: ¿Cuánto vale z en (4,2)? | 16 => $12+4$. | 14 => $3\cdot4+2\cdot2$. | 12 => Ese es el valor en (4,0) y en (0,6).
paso: ¿Respuesta? | Máximo 16, con $x=4$, $y=2$ => Punto y valor, los dos. | Máximo 12 => Hay uno mayor. | No hay máximo => La región está acotada.
fin: Tabla de vértices, comparación y frase final.
clasifica: ¿Mayor o igual, o menor o igual? | $\geq$: al menos, como mínimo, no menos de ; $\leq$: como máximo, a lo sumo, no más de
* Si z vale lo mismo en dos vértices vecinos, y es el máximo… | el máximo está en todo el segmento que los une => Hay infinitas soluciones. | no hay máximo => Lo hay, repetido. | te has equivocado => Puede pasar.
! Dar el vértice sin el valor, o al revés.
> Problema completo con enunciado: región dibujada, vértices, óptimo y respuesta con unidades.

# estrategia-alg | Estrategia: Álgebra
idea: Reconocer el tipo de ejercicio en diez segundos vale más que calcular deprisa.
## Qué te están pidiendo
| Si lees… | Haz… |
| «según los valores de» | Discusión: determinante y rangos |
| «halla X tal que» | Despejar, con cuidado del lado |
| «calcula $A^{2027}$» | Patrón |
| «plantea y resuelve» | Definir incógnitas primero |
## Comprobar en segundos
Multiplica $A\cdot A^{-1}$; sustituye la solución en las tres ecuaciones; prueba un valor fácil del parámetro.
orden: Los minutos del ejercicio | Leer todos los apartados > Hacer el que sabes > Escribir la conclusión > Comprobar > Pasar al difícil
guia: Apartado a) «Discute el sistema»; b) «Resuélvelo para $m=2$».
paso: No te sale la a). ¿Qué haces? | La b), que se puede hacer sola => Sustituyes $m=2$ y resuelves. | Dejarlo todo => Regalas la b). | Inventar los rangos => No puntúa.
paso: ¿Qué debe llevar escrito cada caso? | Rangos, número de incógnitas y tipo => Es lo que se corrige. | Solo el tipo => Falta la justificación. | Solo el determinante => No basta en los casos críticos.
fin: Los apartados casi siempre se pueden separar.
* ¿Qué comprobación es más rápida para una inversa? | Multiplicar por la original => Tiene que dar I. | Repetir los adjuntos => Repetirías el fallo. | Mirar si los números son bonitos => No prueba nada.
! Dar solo el resultado final: sin pasos no se puede puntuar en parte.
> Un repaso de tipos, para el día antes.

# vectores | Vectores en el espacio
idea: Un vector es una instrucción de viaje: cuánto te mueves en cada dirección, salgas de donde salgas.
## Lo básico
= De A a B: $\vec{AB}=B-A$
= Módulo: $|\vec v|=\sqrt{v_1^2+v_2^2+v_3^2}$
= Punto medio: $M=\dfrac{A+B}{2}$
## Dependencia
Dos vectores son dependientes si son **proporcionales**. Tres, si están en un mismo plano: su determinante es cero. Tres independientes forman una **base**.
parejas: ¿Cómo se comprueba? | Tres puntos alineados = $\vec{AB}$ y $\vec{AC}$ proporcionales ; Cuatro puntos coplanarios = $\det(\vec{AB},\vec{AC},\vec{AD})=0$ ; Vector unitario = dividir entre su módulo
guia: ¿Están alineados $A(1,2,3)$, $B(3,3,5)$ y $C(7,5,9)$?
paso: $\vec{AB}$ es… | $(2,1,2)$ => Final menos inicial. | $(-2,-1,-2)$ => Ese es $\vec{BA}$. | $(4,5,8)$ => Has sumado.
paso: $\vec{AC}$ es… | $(6,3,6)$ => $C-A$. | $(4,2,4)$ => Ese es $\vec{BC}$. | $(8,7,12)$ => Has sumado.
paso: ¿Conclusión? | Alineados: $\vec{AC}=3\vec{AB}$ => Las tres coordenadas guardan la misma proporción. | No alineados => $6/2=3/1=6/2$. | Falta un punto => Con tres basta.
fin: Dos vectores con el mismo origen y una proporción.
* ¿Cuánto mide $(2,-1,2)$? | 3 => $\sqrt{4+1+4}$. | 5 => Has sumado sin elevar. | $\sqrt3$ => Se suman los cuadrados.
! Restar al revés: es **final menos inicial**.
> Aparece dentro de otros: puntos alineados, cuarto vértice de un paralelogramo, base.

# productos | Escalar, vectorial y mixto
idea: Tres productos, tres preguntas: qué ángulo, qué área, qué volumen.
## Los tres
| Producto | Da | Sirve para |
| Escalar $\vec u\cdot\vec v$ | Un número | Ángulos, perpendicularidad |
| Vectorial $\vec u\times\vec v$ | Un vector perpendicular a los dos | Áreas, vector normal |
| Mixto $[\vec u,\vec v,\vec w]$ | Un número | Volúmenes, coplanarios |
= Escalar: $\vec u\cdot\vec v=u_1v_1+u_2v_2+u_3v_3$
= Ángulo: $\cos\alpha=\dfrac{\vec u\cdot\vec v}{|\vec u|\,|\vec v|}$
clasifica: ¿Qué producto usas? | Escalar: ver si son perpendiculares, hallar un ángulo ; Vectorial: área de un paralelogramo, vector normal a un plano ; Mixto: volumen de un tetraedro, ver si son coplanarios
guia: $\vec u=(1,0,2)$, $\vec v=(0,1,1)$. Halla un vector perpendicular a los dos.
paso: ¿Qué calculas? | $\vec u\times\vec v$ => Siempre es perpendicular a ambos. | $\vec u\cdot\vec v$ => Da un número. | $\vec u+\vec v$ => Queda en su mismo plano.
paso: ¿Resultado? | $(-2,-1,1)$ => $(0\cdot1-2\cdot1,\;2\cdot0-1\cdot1,\;1\cdot1-0\cdot0)$. | $(-2,1,1)$ => La segunda coordenada cambia de signo. | $(0,0,2)$ => Has multiplicado coordenada a coordenada.
paso: ¿Cómo lo compruebas? | El escalar con cada uno da 0 => $-2+0+2=0$ y $0-1+1=0$. | Su módulo es 1 => No tiene por qué. | Mirando el dibujo => El cálculo es más seguro.
fin: Dos escalares iguales a cero: comprobado en cinco segundos.
* Si $\vec u\cdot\vec v=0$ y ninguno es nulo, son… | perpendiculares => El coseno es 0. | paralelos => Sería cero el vectorial. | iguales => No.
! Olvidar el cambio de signo de la segunda coordenada del vectorial.
> Condiciones de perpendicularidad, áreas y volúmenes, a veces con parámetro.

# rectas | Ecuaciones de la recta
idea: Un punto y una dirección: con eso tienes cualquier recta.
## Cuatro trajes para la misma recta
| Forma | Aspecto |
| Vectorial | $(x,y,z)=P+t\,\vec v$ |
| Paramétricas | $x=p_1+tv_1$, y lo mismo con y, z |
| Continua | $\frac{x-p_1}{v_1}=\frac{y-p_2}{v_2}=\frac{z-p_3}{v_3}$ |
| Implícitas | Dos planos que se cortan |
## De implícitas a paramétricas
flujo: llama t a una incógnita > despeja las otras dos en función de t > los números sueltos son el punto > los que acompañan a t, el vector
También: el vector es el **producto vectorial** de los normales de los dos planos.
guia: Recta por $A(1,0,2)$ y $B(3,1,2)$.
paso: ¿Vector director? | $(2,1,0)$ => $B-A$. | $(4,1,4)$ => Has sumado. | $(3,1,2)$ => Ese es el punto B.
paso: ¿Paramétricas? | $x=1+2t,\;y=t,\;z=2$ => La z no cambia. | $x=2+t,\;y=1,\;z=2t$ => Punto y vector están intercambiados. | $x=1+2t,\;y=t,\;z=2t$ => La tercera del vector es 0.
paso: ¿El punto $(5,2,2)$ está? | Sí, con $t=2$ => $1+4=5$, $y=2$, $z=2$. | No => Prueba $t=2$. | Falta un dato => Basta con sustituir.
fin: Un mismo t tiene que valer para las tres.
* En $\frac{x-1}{2}=\frac{y+3}{-1}=\frac{z}{4}$, el punto es… | $(1,-3,0)$ => Cambia el signo de lo que resta. | $(-1,3,0)$ => Los signos van al revés. | $(2,-1,4)$ => Ese es el vector.
! Confundir los números de arriba (punto) con los de abajo (vector).
> Es el lenguaje del resto del bloque: escribirla bien es medio ejercicio.

# planos | Ecuaciones del plano
idea: Para conocer un plano basta un punto y saber hacia dónde apunta su normal.
## El vector normal
En $ax+by+cz+d=0$, el normal es $(a,b,c)$: perpendicular al plano.
= Con punto y normal: $a(x-p_1)+b(y-p_2)+c(z-p_3)=0$
## ¿Qué te dan?
| Dato | Normal |
| Tres puntos | $\vec{AB}\times\vec{AC}$ |
| Perpendicular a una recta | El vector de la recta |
| Paralelo a otro plano | El mismo normal |
| Contiene a r y es paralelo a s | $\vec v_r\times\vec v_s$ |
guia: Plano por $P(1,2,-1)$ perpendicular a la recta de vector $(2,-1,3)$.
paso: ¿Normal? | $(2,-1,3)$ => La recta es perpendicular: su vector es el normal. | $(1,2,-1)$ => Ese es el punto. | Hay que hacer un producto vectorial => No hace falta.
paso: Falta d en $2x-y+3z+d=0$. | $d=3$ => $2-2-3+d=0$. | $d=-3$ => Al pasar cambia de signo. | $d=0$ => Entonces no pasaría por P.
fin: $2x-y+3z+3=0$. Sustituye P para comprobarlo.
clasifica: Respecto a $x+2y-z=1$ | Paralelo: $2x+4y-2z=7$ ; El mismo: $3x+6y-3z=3$ ; Perpendicular: $x-y-z=0$
* Un plano y una recta son perpendiculares si… | el vector de la recta es proporcional al normal => Van en la misma dirección. | su producto escalar es 0 => Entonces la recta es paralela al plano o está dentro. | se cortan => Pueden cortarse de lado.
! Creer que el normal está dentro del plano.
> Hallar un plano con condiciones; suele abrir el ejercicio de geometría.

# posiciones | Posiciones relativas
idea: Antes de calcular, pregunta: ¿se tocan?, ¿van en la misma dirección?
## Dos rectas
flujo: ¿vectores proporcionales? > sí: paralelas o la misma > no: determinante con $\vec{PQ}$ > si es 0 se cortan; si no, se cruzan
## Recta y plano
Multiplica el vector de la recta por el normal: si **no** es 0, se cortan. Si es 0, mira si un punto de la recta está en el plano: dentro o paralela.
## Tres planos
Es la discusión de un sistema: un punto, una recta, un plano o nada en común.
clasifica: Dos rectas en el espacio | Vectores proporcionales: paralelas, coincidentes ; Vectores no proporcionales: secantes, se cruzan
guia: $r$: punto $(0,0,0)$, vector $(1,1,0)$. $s$: punto $(0,0,1)$, vector $(1,-1,0)$.
paso: ¿Vectores proporcionales? | No => $1/1\neq1/(-1)$. | Sí => Comprueba la segunda coordenada. | Son iguales => Cambia un signo.
paso: El determinante de los dos vectores y $\vec{PQ}=(0,0,1)$ vale… | $-2$ => $1\cdot(-1)-1\cdot1=-2$, por 1. | 0 => Calcula el menor de orden 2. | 1 => Revisa los signos.
paso: Entonces… | se cruzan => Ni paralelas ni secantes. | se cortan => El determinante sería 0. | son paralelas => Los vectores no lo son.
fin: Una va por el suelo y la otra un metro más arriba.
* Si $\vec v\cdot\vec n=0$, la recta… | es paralela al plano o está en él => Falta mirar un punto. | es perpendicular al plano => Entonces serían proporcionales. | corta al plano en un punto => Sería con producto distinto de 0.
! Decir «se cruzan» cuando se cortan: cruzarse es no tocarse y no ser paralelas.
> Estudiar la posición, a menudo con un parámetro, y seguir con distancia o ángulo.

# angulos | Ángulos
idea: Todos los ángulos salen de dos flechas: elige bien cuáles.
## Qué dos vectores
| Entre… | Usas… | Función |
| Dos rectas | Sus vectores | Coseno |
| Dos planos | Sus normales | Coseno |
| Recta y plano | Vector y normal | **Seno** |
= Rectas o planos: $\cos\alpha=\dfrac{|\vec a\cdot\vec b|}{|\vec a|\,|\vec b|}$
= Recta y plano: $\operatorname{sen}\alpha=\dfrac{|\vec v\cdot\vec n|}{|\vec v|\,|\vec n|}$
El valor absoluto hace que salga siempre el ángulo agudo.
guia: Ángulo entre la recta de vector $(1,0,1)$ y el plano $z=0$.
paso: ¿Normal del plano? | $(0,0,1)$ => Solo aparece la z. | $(1,1,0)$ => Está dentro del plano. | $(0,0,0)$ => Un normal no puede ser nulo.
paso: ¿Qué función usas? | El seno => El normal mide desde la perpendicular. | El coseno => Te daría el ángulo con el normal. | La tangente => No es directa.
paso: $\operatorname{sen}\alpha=\frac{1}{\sqrt2}$, luego… | 45° => La recta sube lo mismo que avanza. | 90° => El seno sería 1. | 30° => El seno sería 0,5.
fin: Con el plano, seno.
* Dos planos son perpendiculares si… | sus normales tienen producto escalar 0 => Las flechas también lo son. | sus normales son proporcionales => Entonces son paralelos. | se cortan => Pueden cortarse con otro ángulo.
! Usar el coseno entre recta y plano.
> Un apartado corto dentro de un problema de rectas y planos.

# distancias | Distancias
idea: La distancia es siempre el camino más corto: el que llega en perpendicular.
## Fórmulas
= Punto a plano: $d=\dfrac{|ap_1+bp_2+cp_3+d_0|}{\sqrt{a^2+b^2+c^2}}$
= Punto a recta: $d=\dfrac{|\vec{AP}\times\vec v|}{|\vec v|}$
= Rectas que se cruzan: $d=\dfrac{|[\vec{PQ},\vec u,\vec v]|}{|\vec u\times\vec v|}$
Área entre base: así se recuerda la del punto a la recta. Volumen entre área de la base: la de dos rectas.
parejas: Se reduce a… | Dos planos paralelos = un punto de uno al otro plano ; Recta paralela a un plano = un punto de la recta al plano ; Dos rectas paralelas = un punto de una a la otra recta
guia: Distancia de $P(3,1,2)$ al plano $2x-2y+z+3=0$.
paso: ¿Numerador? | 9 => $|6-2+2+3|$. | 6 => Falta sumar el 3. | 13 => El $-2$ multiplica a 1.
paso: ¿Denominador? | 3 => $\sqrt{4+4+1}$. | 9 => Falta la raíz. | 1 => Suma los cuadrados.
fin: $d=\frac93=3$.
* La distancia de un punto a un plano sale 0. | El punto está en el plano => Cumple la ecuación. | Has fallado => Puede ser correcto. | El plano no existe => No.
clasifica: ¿Distancia 0? | Sí: se cortan, el punto pertenece ; No: rectas que se cruzan, planos paralelos distintos
! Aplicar la fórmula de los planos paralelos sin igualar antes los normales.
> Calcular una distancia o buscar los puntos que están a una dada: ahí salen dos soluciones por el valor absoluto.

# proyecciones | Proyecciones y simétricos
idea: Proyectar es dejar caer una plomada; el simétrico es seguir la misma distancia al otro lado.
## Proyectar un punto en un plano
flujo: recta por P con el normal como vector > córtala con el plano > ese punto M es la proyección > simétrico: $P'=2M-P$
## Proyectar un punto en una recta
Al revés: **plano** por P perpendicular a la recta, y se corta con ella.
orden: Simétrico de un punto respecto a un plano | Vector normal del plano > Recta perpendicular por P > Corte M con el plano > $P'=2M-P$
guia: Simétrico de $P(1,1,4)$ respecto al plano $z=1$.
paso: ¿Recta perpendicular? | $(1,1,4+t)$ => El normal es $(0,0,1)$. | $(1+t,1,4)$ => Ese vector está en el plano. | $(t,t,t)$ => No pasa por P.
paso: ¿M? | $(1,1,1)$ => $4+t=1$, $t=-3$. | $(1,1,0)$ => El plano es $z=1$. | $(0,0,1)$ => No está en la recta.
paso: ¿P'? | $(1,1,-2)$ => $2M-P=(2-1,\,2-1,\,2-4)$. | $(1,1,-4)$ => Eso sería respecto a $z=0$. | $(1,1,2{,}5)$ => Es un punto medio.
fin: M está justo en medio de P y P'.
* Para proyectar un punto sobre una **recta** usas… | un plano perpendicular a la recta que pase por el punto => Su corte es la proyección. | una recta paralela => No la toca. | el producto mixto => No hace falta.
! Dar la proyección cuando piden el simétrico.
> Proyección o simétrico, y en Matemáticas II la perpendicular común a dos rectas.

# areas-volumenes | Áreas y volúmenes
idea: El producto vectorial mide baldosas; el mixto, cajas.
## Fórmulas
= Paralelogramo: $S=|\vec u\times\vec v|$
= Triángulo: $S=\frac12|\vec{AB}\times\vec{AC}|$
= Paralelepípedo: $V=|[\vec u,\vec v,\vec w]|$
= Tetraedro: $V=\frac16|[\vec{AB},\vec{AC},\vec{AD}]|$
## Con parámetro
Al quitar el valor absoluto salen **dos** ecuaciones, y a menudo dos soluciones.
parejas: Fracción | Triángulo = un medio del paralelogramo ; Tetraedro = un sexto del paralelepípedo ; Pirámide de base paralelogramo = un tercio del paralelepípedo
guia: Área del triángulo $A(0,0,0)$, $B(2,0,0)$, $C(0,3,0)$.
paso: $\vec{AB}\times\vec{AC}$ es… | $(0,0,6)$ => Perpendicular al suelo. | $(6,0,0)$ => Los dos están en el plano XY. | 6 => Es un vector.
paso: ¿Área? | 3 => La mitad del módulo. | 6 => Es la del paralelogramo. | 1 => Dividir entre 6 es para el tetraedro.
fin: Triángulo rectángulo de catetos 2 y 3: también sale $\frac{2\cdot3}{2}$.
* El volumen de un tetraedro es 0. Los cuatro puntos… | están en un mismo plano => No hay altura. | son iguales => No hace falta. | están mal escritos => Es posible y correcto.
! Olvidar el $\frac12$ o el $\frac16$.
> Hallar un vértice para que el área o el volumen valga un número dado.

# estrategia-geo | Estrategia: Geometría
idea: Haz un dibujo feo. Te dirá qué fórmula usar.
## Elegir la ecuación
| Si vas a… | Escribe la recta en… |
| Cortarla con un plano | Paramétricas |
| Buscar un punto que cumple algo | Paramétricas, con t |
| Ver si contiene un punto | Continua o paramétricas |
| Hacer un haz de planos | Implícitas |
## Comprobar
Sustituye el punto en la ecuación; multiplica en escalar para ver perpendiculares.
clasifica: ¿Qué vector buscas? | Normal: plano perpendicular a una recta, distancia a un plano ; Director: recta paralela a otra, recta perpendicular a un plano
guia: «Halla los puntos de r que distan 3 del plano π».
paso: ¿Cómo escribes un punto cualquiera de r? | En función de t => $(1+t,\,2,\,-t)$, por ejemplo. | Como $(x,y,z)$ => Demasiadas incógnitas. | Elijo uno al azar => No cumplirá.
paso: ¿Qué ecuación sale? | $d(P_t,\pi)=3$, con valor absoluto => Una incógnita. | Un sistema de tres => Solo está t. | Un determinante => No hace falta.
paso: ¿Cuántas soluciones esperas? | Normalmente dos => Una a cada lado del plano. | Siempre una => El valor absoluto se abre en dos. | Infinitas => Solo si r es paralela y está a esa distancia.
fin: Punto con t, distancia, dos soluciones.
* ¿Qué escribes antes de calcular? | De dónde sale cada vector => «El normal es el vector de r porque son perpendiculares». | Nada => Pierdes la justificación. | El resultado => Aún no lo tienes.
! Empezar a calcular sin haber decidido qué punto y qué vector buscas.
> Un repaso de tipos, para el día antes.
`).forEach(t => { window.SESIONES[t.id] = t; });
window.leerTemas(String.raw`
# funciones | Funciones
idea: Una función es una máquina: entra x, sale y. El dominio es lo que la máquina acepta.
## Dominio en tres preguntas
| Si hay… | Exige… |
| Un denominador | Que no sea 0 |
| Una raíz de índice par | Que lo de dentro sea $\geq0$ |
| Un logaritmo | Que lo de dentro sea $>0$ |
## Mover una gráfica
$f(x)+2$ sube; $f(x-2)$ va a la **derecha**; $-f(x)$ se refleja en el eje X; $|f(x)|$ dobla hacia arriba lo negativo.
= Inversa: $f^{-1}(f(x))=x$, simétrica respecto a $y=x$
clasifica: Simetría | Par, $f(-x)=f(x)$: $x^2$, $\cos x$ ; Impar, $f(-x)=-f(x)$: $x^3$, $\operatorname{sen}x$ ; Ninguna: $x+1$, $e^x$
guia: Dominio de $f(x)=\dfrac{\ln(x+1)}{x-2}$.
paso: ¿Qué pide el logaritmo? | $x>-1$ => Lo de dentro, positivo. | $x\geq-1$ => $\ln0$ no existe. | $x>0$ => Mira $x+1$, no x.
paso: ¿Y el denominador? | $x\neq2$ => No se divide entre 0. | $x>2$ => Puede ser negativo. | $x\neq-2$ => Resuelve $x-2=0$.
paso: ¿Juntas? | $(-1,2)\cup(2,+\infty)$ => Cumple las dos. | $(-1,+\infty)$ => Falta quitar el 2. | $(2,+\infty)$ => Entre $-1$ y 2 también vale.
fin: Cada pieza pone su condición y se cumplen todas a la vez.
* $f(x)=x^2$ y $g(x)=x+1$. ¿$(f\circ g)(2)$? | 9 => Primero g: 3; luego f: 9. | 5 => Eso es $g(f(2))$. | 12 => No se multiplican.
! Creer que $f(x-2)$ se mueve a la izquierda.
> El dominio es el primer paso de casi cualquier ejercicio de Análisis.

# limites | Límites
idea: Un límite no pregunta cuánto vale la función en un punto, sino hacia dónde va.
## Sustituye primero
flujo: sustituye > ¿sale un número? ya está > ¿sale $\frac k0$? mira los laterales > ¿sale $\frac00$, $\frac\infty\infty$, $1^\infty$? indeterminación
| Indeterminación | Herramienta |
| $\frac00$ | Factorizar, conjugado o L'Hôpital |
| $\frac\infty\infty$ | Comparar grados o L'Hôpital |
| $\infty-\infty$ | Común denominador o conjugado |
| $1^\infty$ | $e^{\lim g\,(f-1)}$ |
## Quién gana en el infinito
Exponencial, luego potencia, luego logaritmo.
= L'Hôpital: $\lim\dfrac fg=\lim\dfrac{f'}{g'}$ si es $\frac00$ o $\frac\infty\infty$
guia: $\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}$
paso: ¿Qué sale al sustituir? | $\frac00$ => $1-1-0$ arriba. | $\frac10$ => $e^0=1$, y se resta 1. | 0 => Abajo también hay 0.
paso: Primera derivada arriba y abajo. | $\frac{e^x-1}{2x}$, otra vez $\frac00$ => Se repite. | $\frac{e^x}{2x}$ => La derivada de $-x$ es $-1$. | $\frac{e^x-1}{x}$ => La derivada de $x^2$ es $2x$.
paso: Segunda vez. | $\frac{e^0}{2}=\frac12$ => Ya se puede sustituir. | 1 => Abajo queda 2. | No existe => Sí existe.
fin: Mientras siga siendo $\frac00$, L'Hôpital se repite.
clasifica: ¿Indeterminación? | Sí: $\frac00$, $\infty-\infty$, $1^\infty$, $0\cdot\infty$ ; No: $\infty+\infty$, $\frac{k}{\infty}$, $0^{\infty}$
* $\displaystyle\lim_{x\to+\infty}\frac{3x^2-1}{x^2+5x}$ | 3 => Mismo grado: cociente de los coeficientes. | $+\infty$ => Los grados son iguales. | 0 => Sería si abajo mandara.
! Usar L'Hôpital sin comprobar que es $\frac00$ o $\frac\infty\infty$.
> Un límite suelto, o como parte de asíntotas y continuidad.

# continuidad | Continuidad
idea: Una función es continua si puedes dibujarla sin levantar el lápiz.
## Tres condiciones en un punto
flujo: existe $f(a)$ > existe el límite: los laterales coinciden > límite y $f(a)$ son iguales
## Cuando falla
| Tipo | Qué pasa |
| Evitable | Hay límite, pero no coincide con $f(a)$ o esta no existe |
| Salto finito | Laterales distintos |
| Salto infinito | Algún lateral es infinito |
clasifica: En $x=0$ | Evitable: $\frac{\operatorname{sen}x}{x}$ ; Salto finito: $\frac{|x|}{x}$ ; Infinito: $\frac1x$, $\frac{1}{x^2}$
guia: Halla a para que sea continua: $f(x)=x^2+a$ si $x\leq1$; $f(x)=3x-1$ si $x>1$.
paso: ¿Dónde puede fallar? | En $x=1$ => Cada trozo es un polinomio. | En $x=0$ => Ahí no cambia de fórmula. | En todo $\mathbb R$ => Los polinomios son continuos.
paso: ¿Laterales? | $1+a$ y 2 => Sustituye 1 en cada trozo. | $a$ y $-1$ => Has puesto 0. | $1+a$ y 3 => Falta restar 1.
paso: ¿a? | 1 => $1+a=2$. | 2 => Resta el 1. | $-1$ => Cuidado al despejar.
fin: Igualar laterales: una ecuación por cada punto de unión.
* Si $f$ no está definida en $x=2$, en ese punto… | no es continua => Falla la primera condición. | es continua si hay límite => Falta $f(2)$. | no se puede decir nada => Sí se puede.
! Estudiar solo la unión y olvidar los denominadores de dentro de un trozo.
> Función a trozos con uno o dos parámetros, seguida de derivabilidad.

# derivadas | Derivadas
idea: La derivada es la pendiente de la curva en un punto: cómo de deprisa cambia justo ahí.
## Las reglas que más usas
| Función | Derivada |
| $u^n$ | $n\,u^{n-1}u'$ |
| $e^u$ | $u'e^u$ |
| $\ln u$ | $\frac{u'}{u}$ |
| $\operatorname{sen}u$ | $u'\cos u$ |
= Producto: $(uv)'=u'v+uv'$
= Cociente: $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$
## Recta tangente
= En x = a: $y-f(a)=f'(a)(x-a)$
La normal tiene pendiente $-\dfrac{1}{f'(a)}$.
parejas: Derivada de… | $e^{2x}$ = $2e^{2x}$ ; $\ln(3x)$ = $\frac1x$ ; $(x^2+1)^3$ = $6x(x^2+1)^2$ ; $\operatorname{sen}(x^2)$ = $2x\cos(x^2)$
guia: Tangente a $f(x)=x^2-3x$ en $x=2$.
paso: ¿Punto? | $(2,-2)$ => $4-6$. | $(2,1)$ => Ese 1 es la derivada. | $(2,0)$ => Sustituye en f.
paso: ¿Pendiente? | 1 => $f'(x)=2x-3$ y $f'(2)=1$. | $-2$ => Ese es $f(2)$. | 4 => Falta restar 3.
paso: ¿Recta? | $y=x-4$ => $y+2=1(x-2)$. | $y=x-2$ => Falta el $-2$ del punto. | $y=-2x+1$ => Has cambiado punto y pendiente.
fin: Punto, pendiente y ecuación.
* La derivada de $x\,e^x$ es… | $(x+1)e^x$ => Producto: $1\cdot e^x+x\,e^x$. | $e^x$ => La derivada del producto no es el producto de derivadas. | $x\,e^x$ => Falta un sumando.
! Olvidar la derivada de dentro.
> Tangentes, parámetros y como paso de todo lo demás.

# derivabilidad | Derivabilidad
idea: Derivable es continua y además suave: sin esquinas.
## Orden obligatorio
flujo: ¿es continua? > si no, no es derivable > si sí, compara las derivadas laterales > iguales: derivable
Derivable implica continua. Al revés, no: $|x|$ es continua en 0 y tiene un pico.
## Dos parámetros, dos ecuaciones
Una sale de la continuidad y otra de igualar las derivadas.
guia: $f(x)=ax^2+b$ si $x\leq1$; $f(x)=4x-1$ si $x>1$. Halla a y b para que sea derivable.
paso: ¿Continuidad en 1? | $a+b=3$ => $4-1=3$. | $a+b=4$ => Falta restar 1. | $2a=4$ => Esa es la de las derivadas.
paso: ¿Derivadas? | $2a=4$ => $2ax$ en $x=1$. | $a=4$ => Falta el 2. | $2a+b=4$ => La derivada de b es 0.
paso: ¿Valores? | $a=2$, $b=1$ => $2+1=3$. | $a=2$, $b=3$ => Sustituye en la primera. | $a=4$, $b=-1$ => Revisa la segunda.
fin: Continuidad primero, derivadas después.
clasifica: En el punto señalado | Derivable: $x^3$ en 0, $e^x$ en 0 ; Continua pero no derivable: $|x|$ en 0, $|x-2|$ en 2 ; Ni continua: $\frac1x$ en 0
* $|x^2-4|$ no es derivable en… | $x=2$ y $x=-2$ => Ahí se dobla la parábola. | $x=0$ => Ahí es suave. | ningún punto => Hay dos picos.
! Igualar derivadas laterales sin haber comprobado la continuidad.
> «Halla a y b para que f sea derivable en todo su dominio».

# teoremas | Teoremas
idea: Son garantías: si se cumplen las condiciones, existe un punto, aunque no te digan cuál.
## Las garantías
| Teorema | Pide | Asegura |
| **Bolzano** | Continua en $[a,b]$ y signos opuestos en los extremos | Un $c$ con $f(c)=0$ |
| **Weierstrass** | Continua en $[a,b]$ | Máximo y mínimo |
| **Rolle** | Además derivable dentro y $f(a)=f(b)$ | Un $c$ con $f'(c)=0$ |
| **Valor medio** | Continua, y derivable dentro | Un $c$ con $f'(c)=\frac{f(b)-f(a)}{b-a}$ |
## Una sola solución
Bolzano da **al menos una**. Si además f crece siempre, no hay más.
guia: Demuestra que $x^3+x-1=0$ tiene una única solución real.
paso: ¿Función e intervalo? | $f(x)=x^3+x-1$ en $[0,1]$ => $f(0)=-1$ y $f(1)=1$. | En $[1,2]$ => Las dos imágenes son positivas. | En $[-1,0]$ => Las dos son negativas.
paso: ¿Qué teorema da la existencia? | Bolzano => Polinomio: continua. Signos opuestos. | Rolle => No hay imágenes iguales. | Weierstrass => Da máximos, no ceros.
paso: ¿Y que es única? | $f'(x)=3x^2+1>0$: siempre crece => No puede cortar dos veces. | Porque es de grado 3 => Podría tener tres. | Por Bolzano => Solo asegura una o más.
fin: Condiciones, teorema, conclusión. Y la monotonía para la unicidad.
clasifica: ¿Qué teorema? | Bolzano: probar que una ecuación tiene solución ; Rolle: probar que hay una tangente horizontal ; Weierstrass: asegurar que hay máximo absoluto
* ¿Se puede usar Bolzano con $\frac1x$ en $[-1,1]$? | No: no es continua en 0 => Cambia de signo sin pasar por 0. | Sí: hay cambio de signo => Falta la continuidad. | Sí, y $c=0$ => Ahí ni existe.
! Aplicar el teorema sin escribir que se cumplen sus condiciones.
> Demostrar que hay solución, y a veces que es única.

# monotonia | Monotonía y extremos
idea: El signo de la derivada te dice si subes o bajas; donde cambia, hay una cima o un valle.
## El método
flujo: dominio > $f'(x)=0$ > parte la recta por esos puntos y por los que no son del dominio > signo en cada trozo > conclusión
= Segunda derivada: si $f'(a)=0$: $f''(a)>0$ mínimo, $f''(a)<0$ máximo
En un intervalo cerrado, compara también los **extremos** del intervalo.
guia: Extremos de $f(x)=x^3-3x$.
paso: ¿Dónde se anula la derivada? | $x=1$ y $x=-1$ => $3x^2-3=0$. | Solo $x=1$ => El cuadrado da dos. | $x=0$ y $x=\pm\sqrt3$ => Esos son los cortes con el eje X.
paso: ¿Qué hace entre $-1$ y 1? | Decrece => $f'(0)=-3$. | Crece => Prueba $x=0$. | Es constante => La derivada no es 0.
paso: ¿Conclusión? | Máximo en $(-1,2)$ y mínimo en $(1,-2)$ => Sube, baja y sube. | Máximo en 1 => Antes baja y luego sube. | No hay => Hay dos cambios de signo.
fin: Da siempre el punto entero: x e y.
clasifica: ¿Qué indica? | Crece: $f'>0$ ; Decrece: $f'<0$ ; Candidato a extremo: $f'=0$, no hay derivada
* Si $f'(2)=0$, en $x=2$ hay… | quizá un extremo: falta ver si cambia el signo => $x^3$ en 0 no lo tiene. | siempre un máximo => Puede ser mínimo o nada. | un corte con el eje => Eso es $f(2)=0$.
! Poner en la tabla los puntos críticos y olvidar los que no están en el dominio.
> Intervalos de crecimiento y extremos, o hallar parámetros a partir de ellos.

# curvatura | Curvatura e inflexión
idea: La segunda derivada dice si la curva sonríe o se entristece.
## Leerla
$f''>0$: forma de **valle** ∪. $f''<0$: forma de **montaña** ∩. Donde cambia, **inflexión**. Los nombres cóncava y convexa varían según el libro: dibuja la forma y evitas líos.
## Las tres gráficas
| En f | En f′ | En f″ |
| Crece | Positiva | |
| Extremo | Corta el eje cambiando de signo | |
| Forma ∪ | Crece | Positiva |
| Inflexión | Extremo | Corta el eje cambiando de signo |
guia: Inflexión de $f(x)=x^3-6x^2+5$.
paso: ¿$f''$? | $6x-12$ => $f'=3x^2-12x$. | $3x^2-12x$ => Es la primera. | $6x$ => Falta el $-12$.
paso: ¿Dónde se anula? | $x=2$ => $6x=12$. | $x=0$ y 4 => Son los de $f'$. | $x=12$ => Divide entre 6.
paso: ¿Cambia de signo? | Sí: de ∩ a ∪ => Antes de 2 es negativa y después, positiva. | No => Prueba 0 y 3. | No importa => Es la condición.
fin: Inflexión en $(2,-11)$, porque $8-24+5=-11$.
clasifica: ¿Forma? | Valle ∪: $x^2$, $e^x$ ; Montaña ∩: $-x^2$, $\ln x$
* $f(x)=x^4$ tiene $f''(0)=0$. ¿Hay inflexión en 0? | No: $f''=12x^2$ no cambia de signo => Sigue siendo un valle. | Sí, porque se anula => Falta el cambio. | No existe $f''$ => Sí existe.
! Dar por inflexión todo punto con $f''=0$.
> Junto a la monotonía, o leyendo la gráfica de $f'$.

# optimizacion | Optimización
idea: Convierte la historia en una función de una sola variable y busca su punto más alto o más bajo.
## Seis pasos
orden: De la historia al resultado | Dibujo y letras > Función que hay que hacer máxima o mínima > Condición que une las letras > Una sola variable > Derivada igual a 0 > Justificar y responder
guia: Con 100 m de valla, haz el corral rectangular de mayor área.
paso: ¿Condición? | $2x+2y=100$ => El perímetro es la valla. | $xy=100$ => Eso sería el área. | $x+y=100$ => Son cuatro lados.
paso: ¿Función con una variable? | $A(x)=x(50-x)$ => Porque $y=50-x$. | $A(x)=x(100-x)$ => La mitad de 100. | $A=xy$ => Siguen dos letras.
paso: $A'(x)=50-2x=0$ da… | $x=25$, y entonces $y=25$ => Es un cuadrado. | $x=50$ => Daría $y=0$. | $x=100$ => No hay valla para tanto.
paso: ¿Cómo sabes que es máximo? | $A''=-2<0$ => Forma de montaña. | Porque es positivo => Eso no lo prueba. | Porque es el único => Podría ser un mínimo.
fin: Un cuadrado de 25 m de lado: 625 m².
parejas: Función y condición | Lata con menos metal = superficie, con volumen fijo ; Caja con más capacidad = volumen, con cartón fijo ; Punto más cercano a una curva = distancia, con el punto en la curva
* Para minimizar una distancia $\sqrt{g(x)}$ puedes… | minimizar $g(x)$ => La raíz crece: el mínimo está en el mismo sitio. | quitar la raíz y cambiar el signo => No cambia. | derivar solo la x => Hay que derivar todo.
! Dar solo la x cuando preguntan medidas, área o coste.
> Enunciado con geometría o con beneficio; justificar que es máximo o mínimo puntúa.

# representacion | Representar funciones
idea: Seis datos bien colocados y la gráfica se dibuja sola.
## El guion
orden: Estudio completo | Dominio > Simetría y cortes con los ejes > Asíntotas > Monotonía y extremos > Curvatura > Dibujo
## Asíntotas
| Tipo | Se busca |
| Vertical $x=a$ | Límite infinito al acercarse a a |
| Horizontal $y=L$ | Límite L en el infinito |
| Oblicua $y=mx+n$ | $m=\lim\frac{f(x)}{x}$, $n=\lim(f(x)-mx)$ |
Hacia un mismo lado no puede haber horizontal **y** oblicua.
guia: $f(x)=\dfrac{x^2}{x-1}$
paso: ¿Asíntota vertical? | $x=1$ => El denominador se anula y el numerador no. | $x=0$ => Ahí vale 0. | No hay => Mira el denominador.
paso: ¿Oblicua? | $y=x+1$ => $x^2=(x-1)(x+1)+1$. | $y=x$ => Falta n: $\lim(f-x)=1$. | No, hay horizontal => El grado de arriba es mayor.
paso: $f'(x)=\frac{x^2-2x}{(x-1)^2}$. ¿Extremos? | Máximo en $(0,0)$ y mínimo en $(2,4)$ => Con la vertical en medio, el mínimo queda más alto. | Solo en 2 => También se anula en 0. | Máximo en 2 => Mira el signo a los lados.
fin: Asíntotas, dos puntos y ya sabes cómo va cada rama.
clasifica: ¿Qué asíntota en $+\infty$? | Horizontal: $\frac{2x+1}{x}$, $e^{-x}$ ; Oblicua: $\frac{x^2+1}{x}$ ; Ninguna: $x^2$, $\ln x$
* ¿Puede una gráfica cortar su asíntota horizontal? | Sí => Solo importa lo que hace a lo lejos. | No, nunca => Eso le pasa a la vertical en su punto. | Solo si es una recta => No.
! Dibujar algo que contradice la tabla de signos.
> Estudio y dibujo, o reconocer una gráfica entre varias.

# integrales | Integrales inmediatas
idea: Integrar es derivar al revés: busca quién tiene esa derivada.
## La tabla útil
| Integral | Resultado |
| $\int u'u^n\,dx$ | $\frac{u^{n+1}}{n+1}+C$ |
| $\int \frac{u'}{u}\,dx$ | $\ln|u|+C$ |
| $\int u'e^u\,dx$ | $e^u+C$ |
| $\int u'\cos u\,dx$ | $\operatorname{sen}u+C$ |
## Ajustar constantes
Si falta un número, lo pones y lo compensas fuera. Una **x** no se puede añadir así.
= Ejemplo: $\displaystyle\int x\,e^{x^2}dx=\frac12\int 2x\,e^{x^2}dx=\frac12e^{x^2}+C$
guia: $\displaystyle\int\frac{x}{x^2+4}\,dx$
paso: ¿A qué se parece? | A $\frac{u'}{u}$, con $u=x^2+4$ => Arriba falta un 2. | A un arcotangente => Sería sin x arriba. | A una potencia => El denominador está elevado a 1.
paso: ¿Cómo ajustas? | $\frac12\int\frac{2x}{x^2+4}dx$ => Multiplicas y divides por 2. | Añades una x => Solo se añaden números. | Nada => Falta el 2.
paso: ¿Resultado? | $\frac12\ln(x^2+4)+C$ => Deriva y vuelves al principio. | $\ln(x^2+4)+C$ => Falta el $\frac12$. | $\frac{1}{x^2+4}+C$ => No es su primitiva.
fin: Derivar el resultado es la mejor comprobación.
parejas: Primitiva de… | $\frac1x$ = $\ln|x|$ ; $e^{3x}$ = $\frac{e^{3x}}{3}$ ; $\operatorname{sen}x$ = $-\cos x$ ; $\sqrt x$ = $\frac23x^{3/2}$
* ¿Para qué sirve la C? | Hay infinitas primitivas y se diferencian en una constante => Si te dan un punto, la hallas. | Es un adorno => Falta si no la pones. | Vale siempre 0 => Depende del dato.
! Aplicar la regla de la potencia a $x^{-1}$.
> Una primitiva que pasa por un punto, o el paso previo a un área.

# tecnicas-integracion | Métodos de integración
idea: Mira la forma: un producto raro pide partes; un cociente de polinomios, fracciones; una función dentro de otra, cambio.
## Partes
= Fórmula: $\displaystyle\int u\,dv=uv-\int v\,du$
Elige u en este orden: **A**rcos, **L**ogaritmos, **P**olinomios, **E**xponenciales, **S**enos.
## Racionales
Si arriba el grado es mayor o igual, **divide**. Después factoriza y descompón en fracciones simples.
## Cambio
Llama t a algo, cambia también dx y los límites, o deshaz el cambio al final.
clasifica: ¿Qué método? | Partes: $x\,e^x$, $\ln x$, $x\cos x$ ; Fracciones simples: $\frac{1}{x^2-1}$, $\frac{x+3}{x^2-4}$ ; Inmediata: $\frac{2x}{x^2+1}$, $\cos x\,e^{\operatorname{sen}x}$
guia: $\displaystyle\int x\,e^x\,dx$
paso: ¿u? | $u=x$ => Al derivarla desaparece. | $u=e^x$ => Se complica: sale $x^2$. | Las dos => Hay que repartir.
paso: Entonces… | $du=dx$, $v=e^x$ => $dv=e^x\,dx$. | $du=1$, $v=xe^x$ => dv no incluye la x. | $du=x$, $v=e^x$ => Deriva x.
paso: ¿Resultado? | $e^x(x-1)+C$ => $xe^x-\int e^x dx$. | $xe^x+e^x+C$ => El signo de la fórmula es menos. | $\frac{x^2}{2}e^x+C$ => No se integra factor a factor.
fin: Si la nueva integral es más fácil, elegiste bien.
* $\displaystyle\int\frac{1}{x^2-1}dx$ | $\frac12\ln\left|\frac{x-1}{x+1}\right|+C$ => $\frac{1/2}{x-1}-\frac{1/2}{x+1}$. | $\ln|x^2-1|+C$ => Arriba falta 2x. | $\operatorname{arctg}x+C$ => Eso es con $x^2+1$.
! No dividir cuando el numerador tiene grado igual o mayor.
> Una integral por partes o racional; en Ciencias Sociales, sobre todo inmediatas.

# definida | Integral definida
idea: Suma infinitos rectángulos muy finos y te da un número: lo acumulado entre a y b.
## Barrow
= Regla: $\displaystyle\int_a^b f(x)\,dx=F(b)-F(a)$
Si f es negativa, la integral sale negativa. Cambiar los límites cambia el signo.
## Teorema fundamental
= Si f es continua: $F(x)=\displaystyle\int_a^x f(t)\,dt\;\Rightarrow\;F'(x)=f(x)$
Con una función en el límite, regla de la cadena: $f(g(x))\cdot g'(x)$.
= Valor medio: $f(c)=\dfrac{1}{b-a}\displaystyle\int_a^b f(x)\,dx$
guia: $F(x)=\displaystyle\int_0^{x^2}\cos t\,dt$. Halla $F'(x)$.
paso: ¿Quién es $g(x)$? | $x^2$ => El límite superior. | $\cos t$ => Esa es f. | 0 => Es el límite fijo.
paso: ¿$f(g(x))$? | $\cos(x^2)$ => Sustituyes t por el límite. | $\cos x$ => El límite es $x^2$. | $\operatorname{sen}(x^2)$ => No se integra.
paso: ¿$F'(x)$? | $2x\cos(x^2)$ => Por la derivada de $x^2$. | $\cos(x^2)$ => Falta la cadena. | $-2x\operatorname{sen}(x^2)$ => Has derivado el coseno.
fin: Sustituir y multiplicar por la derivada del límite.
* $\displaystyle\int_0^2 3x^2\,dx$ | 8 => $x^3$ entre 0 y 2. | 12 => Has sustituido sin integrar. | 6 => $2^3=8$.
clasifica: Signo de la integral | Positiva: $\int_0^1x^2dx$, $\int_0^{\pi}\operatorname{sen}x\,dx$ ; Negativa: $\int_0^1(-x)dx$ ; Cero: $\int_{-1}^1x^3dx$
! Restar al revés: arriba menos abajo.
> Calcular una integral definida o derivar una función definida por una integral.

# areas | Áreas
idea: Dibuja primero. El área es siempre la de arriba menos la de abajo.
## Entre dos curvas
= Área: $A=\displaystyle\int_a^b(\text{arriba}-\text{abajo})\,dx$
flujo: iguala las funciones > puntos de corte > boceto > quién va arriba en cada trozo > integra trozo a trozo
Con el eje X: si la curva lo cruza, separa y suma valores absolutos.
guia: Área entre $y=x^2$ e $y=2x$.
paso: ¿Dónde se cortan? | $x=0$ y $x=2$ => $x^2=2x$. | Solo en 2 => No dividas entre x: pierdes el 0. | En 0 y 4 => 4 es la altura.
paso: ¿Quién va arriba en medio? | La recta => En $x=1$: 2 frente a 1. | La parábola => Prueba $x=1$. | Se turnan => No se cortan dentro.
paso: ¿Área? | $\frac43$ => $\left[x^2-\frac{x^3}{3}\right]_0^2=4-\frac83$. | $-\frac43$ => Un área no es negativa. | $\frac{20}{3}$ => Es una resta.
fin: $\frac43$ unidades cuadradas.
* El área entre $y=x^3$ y el eje X, de $-1$ a 1, es… | $\frac12$ => Dos trozos de $\frac14$. | 0 => Esa es la integral, no el área. | 2 => Integra cada trozo.
parejas: Pista y paso | La curva cruza el eje = partir en trozos ; Piden el valor de a = igualar el área a un número ; Hay tres curvas = dibujar antes de integrar
! Integrar de una vez aunque las curvas se crucen por el medio.
> Recinto entre dos curvas, con dibujo; a veces con un parámetro.

# economia | Aplicaciones a la economía
idea: Beneficio es ingreso menos coste. El resto es buscar máximos.
## Funciones
= Ingreso: $I(q)=p\cdot q$
= Beneficio: $B(q)=I(q)-C(q)$
= Coste medio: $C_m(q)=\dfrac{C(q)}{q}$
**Marginal** quiere decir derivada: lo que cuesta, más o menos, una unidad más. El beneficio es máximo donde **ingreso marginal = coste marginal**, si ahí hay un máximo.
parejas: Se traduce como… | Coste fijo = $C(0)$ ; Coste marginal = $C'(q)$ ; Umbral de rentabilidad = $B(q)=0$ ; Beneficio máximo = $B'(q)=0$ con $B''<0$
guia: $C(q)=q^2+20q+100$ y cada unidad se vende a 60 €.
paso: ¿Beneficio? | $B(q)=-q^2+40q-100$ => $60q$ menos todo el coste. | $B(q)=-q^2+40q+100$ => El 100 también se resta. | $B(q)=q^2-40q+100$ => Es coste menos ingreso.
paso: ¿Cuántas unidades? | 20 => $-2q+40=0$. | 40 => Falta dividir entre 2. | 60 => Es el precio.
paso: ¿Cuánto se gana? | 300 € => $-400+800-100$. | 400 € => Falta el coste fijo. | 1 200 € => Es el ingreso.
fin: Cantidad, beneficio y unidades.
* El coste medio de $C(q)=q^2+100$ es mínimo en… | $q=10$ => $q+\frac{100}{q}$, derivada $1-\frac{100}{q^2}$. | $q=0$ => No se divide entre 0. | $q=100$ => $q^2=100$.
clasifica: ¿Derivar o integrar? | Derivar: ritmo de cambio, coste marginal, máximo ; Integrar: total a partir del marginal, cantidad acumulada
! Olvidar que la cantidad no puede ser negativa ni salirse del intervalo del enunciado.
> Función a trozos o polinómica con enunciado: continuidad, máximo e interpretación.

# estrategia-ana | Estrategia: Análisis
idea: En Análisis casi todo empieza por el dominio y acaba en una frase con unidades.
## Qué te piden
| Si lees… | Haz… |
| «sea continua y derivable» | Laterales de f y de f′ |
| «extremos relativos» | $f'=0$ y tabla de signos |
| «área del recinto» | Cortes, dibujo, integral |
| «demuestra que existe» | Bolzano, con sus condiciones |
| «dimensiones para que sea máximo» | Optimización |
clasifica: ¿Qué derivada? | Primera: crece, máximo, tangente ; Segunda: forma, inflexión
orden: Si te sobra tiempo | Comprueba el dominio > Deriva la primitiva > Prueba un número en la tabla de signos > Relee la pregunta
guia: «f tiene un mínimo en $(1,3)$». $f(x)=x^2+bx+c$.
paso: ¿Cuántas ecuaciones hay ahí? | Dos: $f(1)=3$ y $f'(1)=0$ => Pasa por el punto y la tangente es horizontal. | Una => Hay dos datos. | Tres => Hay dos incógnitas y dos datos.
paso: ¿b? | $-2$ => $2+b=0$. | 2 => Cuidado con el signo. | 3 => Es la imagen.
paso: ¿c? | 4 => $1-2+c=3$. | 3 => Falta sustituir la x. | 2 => $3-1+2=4$.
fin: Cada dato del enunciado es una ecuación.
* ¿Qué frase justifica mejor un máximo? | «$f'$ pasa de positiva a negativa en $x=2$» => Es la razón. | «Se ve en el dibujo» => No es una prueba. | «$f'(2)=0$» => No basta.
! Escribir «es máximo» sin decir por qué.
> Un repaso de tipos, para el día antes.

# sucesos | Sucesos y probabilidad
idea: Probabilidad es la parte del total que te sirve. Lo difícil es contar bien el total.
## Operaciones
| Se dice | Se escribe |
| A o B | $A\cup B$ |
| A y B | $A\cap B$ |
| No A | $\overline A$ |
| Ni A ni B | $\overline{A\cup B}=\overline A\cap\overline B$ |
= Unión: $P(A\cup B)=P(A)+P(B)-P(A\cap B)$
= Contrario: $P(\overline A)=1-P(A)$
= Solo A: $P(A\cap\overline B)=P(A)-P(A\cap B)$
## Laplace
Favorables entre posibles, **si** todos los casos son igual de probables.
guia: El 60 % estudia inglés, el 30 % francés y el 20 % los dos.
paso: ¿Al menos un idioma? | 0,7 => $0{,}6+0{,}3-0{,}2$. | 0,9 => Has contado dos veces a quien estudia ambos. | 0,5 => Has restado de más.
paso: ¿Ninguno? | 0,3 => El contrario de «al menos uno». | 0,1 => Sería $1-0{,}9$. | 0,7 => Es el contrario.
paso: ¿Solo inglés? | 0,4 => $0{,}6-0{,}2$. | 0,6 => Incluye a quien hace los dos. | 0,2 => Son los dos.
fin: Un diagrama de Venn: 0,4 · 0,2 · 0,1 y 0,3 fuera.
clasifica: Al tirar un dado | Incompatibles: par y 5, menor que 3 y 6 ; Compatibles: par y mayor que 3, impar y 5
* Tiras dos monedas. $P(\text{al menos una cara})$ | $\frac34$ => $1-P(\text{dos cruces})$. | $\frac12$ => Escribe los cuatro casos. | $\frac23$ => Cara-cruz y cruz-cara son dos casos.
! Sumar probabilidades sin restar la intersección.
> Dan unas probabilidades y piden otras, con De Morgan de por medio.

# condicionada | Probabilidad condicionada
idea: Cuando ya sabes algo, el total se encoge.
## La fórmula
= Condicionada: $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$
= Producto: $P(A\cap B)=P(B)\cdot P(A\mid B)$
«Sabiendo que», «si», «de entre los que»: ahí está la condición.
## Independientes
= Condición: $P(A\cap B)=P(A)\cdot P(B)$
Que una cosa haya ocurrido no cambia la otra. No es lo mismo que **incompatibles**.
guia: De 100 personas, 40 llevan gafas; de ellas, 10 son zurdas. En total hay 15 zurdas.
paso: $P(\text{zurda}\mid\text{gafas})$ | $\frac{10}{40}=0{,}25$ => El total son quienes llevan gafas. | $\frac{10}{100}$ => Esa es la intersección. | $\frac{10}{15}$ => Es la contraria.
paso: $P(\text{gafas}\mid\text{zurda})$ | $\frac{10}{15}=\frac23$ => El total son las personas zurdas. | $\frac{10}{40}$ => Ya la has calculado. | $\frac{15}{40}$ => No todas llevan gafas.
paso: ¿Independientes? | No: $0{,}25\neq0{,}15$ => Llevar gafas cambia la probabilidad. | Sí => Compara con $P(\text{zurda})=0{,}15$. | Son incompatibles => Hay 10 que cumplen las dos.
fin: La misma casilla, dividida entre totales distintos.
clasifica: ¿Es condicionada? | Sí: si ha aprobado qué probabilidad hay de que sea de letras, de entre los fumadores ; No: aprobar y ser de letras
* Sacas dos cartas sin devolver. $P(\text{dos ases})$ con 40 cartas y 4 ases. | $\frac{4}{40}\cdot\frac{3}{39}$ => La segunda depende de la primera. | $\frac{4}{40}\cdot\frac{4}{40}$ => Sería devolviéndola. | $\frac{8}{40}$ => No se suma.
! Confundir $P(A\mid B)$ con $P(B\mid A)$.
> Tabla o árbol, con una pregunta directa y otra condicionada.

# bayes | Probabilidad total y Bayes
idea: Total: sumas todos los caminos que llegan. Bayes: ya has llegado y preguntas por qué camino.
## El árbol
Multiplica a lo largo de cada rama y suma las ramas que te sirven.
= Total: $P(B)=\sum P(A_i)\,P(B\mid A_i)$
= Bayes: $P(A_1\mid B)=\dfrac{P(A_1)\,P(B\mid A_1)}{P(B)}$
flujo: nombra los sucesos > dibuja el árbol > cada bifurcación suma 1 > multiplica ramas > suma para el total > divide para Bayes
guia: La máquina M1 hace el 70 % de las piezas y falla el 2 %. La M2 hace el 30 % y falla el 5 %.
paso: ¿$P(\text{defectuosa})$? | 0,029 => $0{,}7\cdot0{,}02+0{,}3\cdot0{,}05$. | 0,07 => Has sumado los porcentajes de fallo. | 0,035 => Es la media: no hacen las mismas piezas.
paso: Sale defectuosa. ¿Probabilidad de que sea de M2? | $\frac{0{,}015}{0{,}029}\approx0{,}517$ => Su rama entre el total. | 0,05 => Es la probabilidad de fallar si es de M2. | 0,3 => Esa era antes de saber que falla.
fin: Hace menos piezas, pero más de la mitad de las defectuosas son suyas.
clasifica: ¿Total o Bayes? | Total: probabilidad de que llueva, probabilidad de que sea defectuosa ; Bayes: si es defectuosa de qué máquina viene, si dio positivo está enfermo
* En un árbol, las ramas que salen de un mismo punto suman… | 1 => Son todas las posibilidades. | la probabilidad del punto => Se multiplican, no se reparten así. | 100 siempre => Solo si usas porcentajes.
! Dividir entre la probabilidad de la rama en vez de entre el total.
> Dos apartados: el total y Bayes. Con el árbol bien hecho, son dos cuentas.

# binomial | Binomial
idea: Repites lo mismo n veces, cada vez sí o no, y cuentas los síes.
## Cuándo
Mismo experimento n veces, **independientes**, dos resultados, la misma p.
= Probabilidad: $P(X=k)=\dbinom nk p^k(1-p)^{n-k}$
= Media y desviación: $\mu=np,\quad\sigma=\sqrt{np(1-p)}$
## Traducir
| Dice | Es |
| Al menos 1 | $1-P(X=0)$ |
| Como mucho 2 | $P(X\leq2)$ |
| Más de 3 | $P(X\geq4)$ |
guia: Un dado, 5 tiradas. X: número de seises.
paso: ¿Qué distribución? | $B(5,\frac16)$ => Cinco tiradas, un sexto cada una. | $B(6,\frac15)$ => n es el número de tiradas. | $N(5,\frac16)$ => Se cuentan éxitos: es discreta.
paso: $P(\text{al menos un seis})$ | $1-\left(\frac56\right)^5\approx0{,}598$ => El contrario es ninguno. | $\frac56$ => No se suman sextos. | $\left(\frac16\right)^5$ => Eso son cinco seises.
paso: ¿Media? | $\frac56$ => $5\cdot\frac16$: menos de un seis de media. | 5 => Es n. | $\frac16$ => Es p.
fin: Identifica n y p antes de tocar la fórmula.
clasifica: ¿Binomial? | Sí: 10 tiradas a canasta con la misma puntería, 20 piezas con un 2 % de fallo ; No: tirar hasta que salga un 6, sacar cartas sin devolver
* $\dbinom{5}{2}$ | 10 => $\frac{5\cdot4}{2}$. | 20 => Falta dividir entre 2. | 7 => No es una suma.
! Olvidar el número combinatorio: hay muchas maneras de acertar dos de cinco.
> Un cálculo exacto y otro con «al menos»; después, a veces, la aproximación normal.

# normal | Distribución normal
idea: Casi todo se amontona en el centro. Tipificar es medir a cuántas desviaciones estás de la media.
## Tipificar
= Cambio: $Z=\dfrac{X-\mu}{\sigma}$
La tabla da $P(Z\leq z)$ con z positivo.
| Quieres | Haces |
| $P(Z>z)$ | $1-P(Z\leq z)$ |
| $P(Z<-z)$ | $1-P(Z\leq z)$ |
| $P(a<Z<b)$ | $P(Z\leq b)-P(Z\leq a)$ |
Entre $\mu\pm\sigma$ está cerca del 68 %; entre $\mu\pm2\sigma$, del 95 %.
guia: Alturas $N(170,10)$. ¿Qué parte mide más de 185 cm?
paso: ¿z? | 1,5 => $\frac{185-170}{10}$. | 15 => Falta dividir entre $\sigma$. | $-1{,}5$ => 185 está por encima.
paso: La tabla da $P(Z\leq1{,}5)=0{,}9332$. ¿Y ahora? | $1-0{,}9332=0{,}0668$ => Piden la cola derecha. | 0,9332 => Son los que miden menos. | 0,4332 => Es del centro a 1,5.
fin: Alrededor del 6,7 %.
clasifica: ¿Qué haces con la tabla? | Leer directo: $P(Z\leq1{,}2)$, $P(Z\geq-1{,}2)$ ; Uno menos la tabla: $P(Z\geq1{,}2)$, $P(Z\leq-1{,}2)$
* ¿Qué valor deja por debajo el 97,5 %? | $z=1{,}96$ => Se busca 0,975 **dentro** de la tabla. | $z=0{,}975$ => Eso es la probabilidad. | $z=2{,}5$ => Míralo en la tabla.
! Dividir entre la varianza: en $N(\mu,\sigma)$ el segundo número es la desviación típica.
> Una probabilidad directa y otra al revés: te dan el porcentaje y buscas el valor.

# aprox-normal | De la binomial a la normal
idea: Con muchas repeticiones, las barras de la binomial dibujan una campana.
## Condición y cambio
= Se puede si: $np\geq5$ y $n(1-p)\geq5$
= Aproxima: $B(n,p)\approx N\left(np,\sqrt{np(1-p)}\right)$
## Medio punto de corrección
| Binomial | Normal |
| $P(X=k)$ | $P(k-0{,}5\leq X'\leq k+0{,}5)$ |
| $P(X\leq k)$ | $P(X'\leq k+0{,}5)$ |
| $P(X\geq k)$ | $P(X'\geq k-0{,}5)$ |
Cada barra ocupa de medio punto antes a medio punto después.
guia: 100 monedas. $P(X\geq60)$ caras.
paso: ¿Media y desviación? | 50 y 5 => $\sqrt{100\cdot0{,}5\cdot0{,}5}$. | 50 y 25 => 25 es la varianza. | 100 y 0,5 => Son n y p.
paso: ¿Corrección? | $P(X'\geq59{,}5)$ => La barra del 60 empieza ahí. | $P(X'\geq60{,}5)$ => Perderías el 60. | $P(X'\geq60)$ => Falta el medio punto.
paso: ¿Resultado? | $P(Z\geq1{,}9)=0{,}0287$ => $\frac{59{,}5-50}{5}=1{,}9$ y $1-0{,}9713$. | 0,9713 => Es la cola contraria. | 0,5 => Sería más de 50.
fin: Comprobar, media y desviación, medio punto, tipificar.
* $P(X>20)$ se convierte en… | $P(X'\geq20{,}5)$ => Más de 20 es desde 21, cuya barra empieza en 20,5. | $P(X'\geq19{,}5)$ => Incluiría el 20. | $P(X'\geq21{,}5)$ => Perdería el 21.
clasifica: ¿Se puede aproximar? | Sí: $B(100;\,0{,}5)$, $B(200;\,0{,}1)$ ; No: $B(20;\,0{,}1)$, $B(50;\,0{,}02)$
! No comprobar las condiciones.
> Apartado final de un ejercicio de binomial con n grande.

# estrategia-prob | Estrategia: Probabilidad
idea: Ponles nombre a los sucesos y la mitad del ejercicio está hecha.
## Elegir herramienta
| Si te dan… | Usa… |
| Porcentajes de dos características | Tabla |
| Una cosa y después otra | Árbol |
| Uniones e intersecciones | Venn |
| «n veces» | Binomial |
| Media y desviación típica | Normal |
clasifica: ¿Tabla o árbol? | Tabla: 40 % mujeres y 25 % del total mujeres deportistas ; Árbol: tres urnas y luego se saca una bola, dos extracciones seguidas
orden: Un ejercicio limpio | Nombrar sucesos > Escribir los datos con símbolos > Tabla o árbol > Fórmula > Cuenta > Frase
guia: «El 30 % de quienes fuman tose».
paso: ¿Qué probabilidad es? | $P(T\mid F)=0{,}3$ => El total son quienes fuman. | $P(T\cap F)=0{,}3$ => Sería el 30 % de todas las personas. | $P(F\mid T)=0{,}3$ => Está al revés.
paso: Y «el 30 % fuma y tose»… | $P(T\cap F)=0{,}3$ => Las dos a la vez, sobre el total. | $P(T\mid F)$ => No hay condición. | $P(T\cup F)$ => «Y» es intersección.
fin: «De quienes» marca la condición.
* Una probabilidad te sale 1,2. | Hay un error seguro => Va de 0 a 1. | Es muy probable => No puede pasar de 1. | Se redondea a 1 => No: revisa.
! Escribir números sin decir de qué suceso son.
> Un repaso de tipos, para el día antes.

# muestreo | Muestreo
idea: Para saber si la sopa está salada no te la bebes entera: pruebas una cucharada bien removida.
## Vocabulario
**Población**: todo el grupo. **Muestra**: la parte que miras. **Parámetro**: dato de la población ($\mu$, p). **Estadístico**: dato de la muestra ($\overline x$, $\hat p$).
## Maneras de elegir
| Muestreo | Cómo |
| Aleatorio simple | Sorteo: todos igual |
| Sistemático | Uno de cada k |
| Estratificado | Un sorteo dentro de cada grupo |
| Por conglomerados | Se sortean grupos enteros |
guia: Un instituto: 300 de ESO y 200 de Bachillerato. Muestra de 50, estratificada y proporcional.
paso: ¿Qué parte de cada grupo? | $\frac{50}{500}=0{,}1$ => Uno de cada diez. | La mitad => 50 es el total de la muestra. | 25 y 25 => No sería proporcional.
paso: ¿Cuántos de Bachillerato? | 20 => $200\cdot0{,}1$. | 25 => Sería a partes iguales. | 30 => Son los de ESO.
fin: 30 y 20: suman 50.
clasifica: ¿Parámetro o estadístico? | Parámetro: media de toda la población ; Estadístico: media de 100 encuestados, porcentaje en la muestra
* Una encuesta en la puerta de un gimnasio sobre deporte está… | sesgada => Quien pasa por ahí hace más deporte. | bien si es grande => El tamaño no arregla el sesgo. | bien siempre => No todos tienen la misma opción.
! Creer que una muestra grande siempre es buena.
> Una pregunta teórica corta o un reparto proporcional.

# media-muestral | La media muestral
idea: Las medias bailan menos que los datos: cuanto mayor es la muestra, más quietas.
## Distribución
= Media: $\overline X\sim N\left(\mu,\dfrac{\sigma}{\sqrt n}\right)$
Vale si la población es normal, o si n es grande (**Teorema Central del Límite**, suele pedirse $n\geq30$).
= Proporción: $\hat p\sim N\left(p,\sqrt{\dfrac{p(1-p)}{n}}\right)$
guia: Paquetes $N(500,20)$ gramos. Tomas 25. $P(\overline X<492)$
paso: ¿Desviación de la media? | 4 => $\frac{20}{\sqrt{25}}$. | 20 => Es la de un paquete. | 0,8 => Se divide entre la raíz.
paso: ¿z? | $-2$ => $\frac{492-500}{4}$. | $-0{,}4$ => Has usado 20. | 2 => 492 está por debajo.
paso: ¿Probabilidad? | 0,0228 => $1-0{,}9772$. | 0,9772 => Es la contraria. | 0,3446 => Sería para un solo paquete.
fin: Un paquete de 492 es normal; una media de 492 en 25, muy rara.
clasifica: ¿Qué desviación usas? | $\sigma$: un solo elemento elegido al azar ; $\frac{\sigma}{\sqrt n}$: la media de una muestra
* Si n pasa de 25 a 100, la desviación de la media… | se divide entre 2 => $\sqrt4=2$. | se divide entre 4 => Va con la raíz. | no cambia => Depende de n.
! Usar $\sigma$ en lugar de $\frac{\sigma}{\sqrt n}$.
> Probabilidad sobre la media de una muestra, junto a un intervalo.

# intervalos | Intervalo de confianza
idea: No sabes la media exacta, pero sí una red en la que casi seguro está.
## Construirlo
= Intervalo: $\left(\overline x-z_{\alpha/2}\dfrac{\sigma}{\sqrt n},\;\overline x+z_{\alpha/2}\dfrac{\sigma}{\sqrt n}\right)$
| Confianza | $z_{\alpha/2}$ |
| 90 % | 1,645 |
| 95 % | 1,96 |
| 99 % | 2,575 |
## Al revés
La media está en el **centro** y el error es la **mitad** de la amplitud.
guia: $\sigma=12$, $n=36$, $\overline x=80$, confianza del 95 %.
paso: ¿Error típico? | 2 => $\frac{12}{6}$. | 0,33 => Se divide entre la raíz de n. | 12 => Falta dividir.
paso: ¿Error máximo? | 3,92 => $1{,}96\cdot2$. | 1,96 => Falta multiplicar por 2. | 7,84 => Esa es la amplitud.
paso: ¿Intervalo? | $(76{,}08;\,83{,}92)$ => $80\pm3{,}92$. | $(78;\,82)$ => Falta el 1,96. | $(80;\,83{,}92)$ => Va a los dos lados.
fin: Centro, error, dos restas.
clasifica: El intervalo se hace… | Más ancho: más confianza, más desviación ; Más estrecho: muestra mayor
* «95 % de confianza» quiere decir que… | de cada 100 intervalos hechos así, unos 95 contienen la media => Habla del método. | la media tiene un 95 % de probabilidad de estar en este => La media es fija: está o no está. | el 95 % de los datos está dentro => Habla de la media, no de los datos.
! Buscar 0,95 en la tabla: hay que buscar **0,975**.
> Construir un intervalo, o deducir media, error o n a partir de él.

# tamano | Tamaño de la muestra
idea: Afinar el doble cuesta cuatro veces más.
## La fórmula
= Error: $E=z_{\alpha/2}\dfrac{\sigma}{\sqrt n}$
= Tamaño: $n\geq\left(\dfrac{z_{\alpha/2}\,\sigma}{E}\right)^2$
Siempre se redondea **hacia arriba**.
flujo: confianza > valor crítico > sustituye $\sigma$ y E > eleva al cuadrado > entero siguiente
guia: $\sigma=15$, confianza del 95 %, error menor que 3.
paso: ¿Qué hay dentro del paréntesis? | $\frac{1{,}96\cdot15}{3}=9{,}8$ => Falta el cuadrado. | $\frac{1{,}96\cdot3}{15}$ => El error divide. | $\frac{15}{3}$ => Falta el 1,96.
paso: ¿Cuadrado? | 96,04 => $9{,}8^2$. | 19,6 => Has multiplicado por 2. | 9,8 => Aún no has elevado.
paso: ¿n? | 97 => Con 96 el error pasaría de 3. | 96 => No llega. | 96,04 => No hay media persona.
fin: Hacia arriba, aunque sobre muy poco.
clasifica: ¿Qué pasa con n? | Sube: más confianza, menos error, más desviación ; Baja: aceptar más error
* Quieres el error a la tercera parte. La muestra debe ser… | 9 veces mayor => $3^2$. | 3 veces mayor => El error va con la raíz. | igual => El error depende de n.
! Redondear hacia abajo.
> Último apartado de un ejercicio de intervalos.

# proporcion | Intervalo para la proporción
idea: Lo mismo que con la media, pero contando síes.
## Intervalo
= Proporción: $\hat p\pm z_{\alpha/2}\sqrt{\dfrac{\hat p(1-\hat p)}{n}}$
= Tamaño: $n\geq\left(\dfrac{z_{\alpha/2}}{E}\right)^2\hat p(1-\hat p)$
Si no sabes nada de p, usa **0,5**: es el peor caso y te cubre siempre.
guia: De 400 personas, 160 dicen que sí. Confianza del 95 %.
paso: ¿$\hat p$? | 0,4 => $\frac{160}{400}$. | 0,6 => Son quienes no. | 160 => Es el número, no la proporción.
paso: ¿Raíz? | 0,0245 => $\sqrt{\frac{0{,}4\cdot0{,}6}{400}}$. | 0,24 => Falta dividir y la raíz. | 0,0006 => Falta la raíz.
paso: ¿Intervalo? | $(0{,}352;\,0{,}448)$ => $0{,}4\pm0{,}048$. | $(0{,}3755;\,0{,}4245)$ => Falta el 1,96. | $(0{,}16;\,0{,}64)$ => Revisa la raíz.
fin: Entre el 35,2 % y el 44,8 %.
* ¿Por qué 0,5 es el peor caso? | $p(1-p)$ es máximo ahí => Vale 0,25. | Porque es la mitad => La razón es el producto. | Porque da menos error => Da más.
clasifica: ¿Media o proporción? | Media: gasto en euros, horas de sueño ; Proporción: votará a un partido, tiene mascota
! Usar porcentajes dentro de la raíz: 40 en lugar de 0,4.
> Encuesta con intervalo y tamaño de la muestra.

# estrategia-est | Estrategia: Estadística
idea: Tres preguntas deciden el ejercicio: ¿media o proporción?, ¿intervalo o tamaño?, ¿qué confianza?
## Reconocer
| Dato que ves | Ejercicio |
| Una muestra y su media | Intervalo |
| Un error máximo | Tamaño |
| Un intervalo ya hecho | Problema al revés |
| $\mu$ y $\sigma$ conocidas | Probabilidad de $\overline X$ |
orden: Respuesta completa | Datos con sus letras > Valor crítico, explicando de dónde sale > Fórmula > Cuenta > Frase con unidades
guia: Un intervalo es $(24{,}02;\,25{,}98)$, con $\sigma=5$ y confianza del 95 %.
paso: ¿Media? | 25 => El centro. | 24,02 => Es un extremo. | 1,96 => Es la amplitud.
paso: ¿Error? | 0,98 => La mitad de 1,96. | 1,96 => Es la amplitud. | 5 => Es la desviación.
paso: ¿n? | 100 => $\left(\frac{1{,}96\cdot5}{0{,}98}\right)^2=10^2$. | 10 => Falta elevar. | 25 => Has usado la amplitud.
fin: Centro, mitad de la amplitud y despejar.
clasifica: ¿Qué te piden? | Intervalo: estimar con un 95 % de confianza ; Tamaño: cuántas personas hay que encuestar ; Probabilidad: que la media supere 30
* ¿Qué frase cierra bien un intervalo? | «Con un 95 % de confianza, la media está entre 24,02 y 25,98 minutos» => Confianza, parámetro y unidades. | «(24,02; 25,98)» => Falta interpretarlo. | «El 95 % tarda entre 24 y 26 minutos» => No habla de los datos.
! Mezclar $\sigma$ y $\sigma^2$: mira si el enunciado da la varianza.
> Un repaso de tipos, para el día antes.
`).forEach(t => { window.SESIONES[t.id] = t; });
