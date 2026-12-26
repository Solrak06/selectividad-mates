/* Sesiones de Matemáticas, Álgebra: lo esencial de cada tema para Míralo, Practica, Ejercicios y Prueba. Formato en js/materias.js; los apuntes completos están en algebra.js. */
window.SESIONES = window.SESIONES || {};
window.leerTemas(String.raw`
# matrices | Matrices
idea: Una matriz es una tabla de números con filas y columnas. Se suma, se multiplica y se gira. Al multiplicar, el orden importa.
## Qué es una matriz
% matriz A = 1 2 3 ; 4 5 6 | filas Dos filas | cols Tres columnas | el 2 3 $a_{23}=6$
- Esto es la matriz $A$: números colocados en una tabla. ^0
- Tiene **2 filas**. Las filas van tumbadas, como los renglones. ^1
- Y **3 columnas**, que van de pie. Por eso decimos que es $2\times3$: primero filas, después columnas. ^2
- Cada número tiene su dirección. $a_{23}$ es el de la fila 2 y la columna 3: aquí, un 6. ^3
## Sumar y restar
% suma 1 2 ; 3 4 | 5 0 ; -1 2
- Para sumar dos matrices tienen que medir lo mismo. ^0
- Se suma cada casilla con la que ocupa su mismo sitio. ^1
- Con la resta pasa igual. ^3
## Multiplicar por un número y girar
% matriz A = 1 2 ; 3 4 ; 5 6 | por 2 $2A$ | traspone $A^t$
- $2A$ es multiplicar por 2 **todas** las casillas. ^1
- Trasponer es girar la tabla: la primera fila pasa a ser la primera columna. ^2
- Si $A$ era $3\times2$, su traspuesta $A^t$ es $2\times3$. ^2
## Multiplicar dos matrices
% producto 1 2 ; 0 1 | 3 1 ; 2 5
- Aquí no se va casilla con casilla. Cada resultado sale de una **fila de $A$** y una **columna de $B$**. ^0
- Primero por primero, segundo por segundo, y se suma. ^1
- Para la casilla de al lado, misma fila y columna siguiente. ^2
- Cuando se acaban las columnas, bajas de fila. ^4
## ¿Se pueden multiplicar?
% tam 2 3 | 3 4
- Escribe los dos tamaños juntos. ^1
- Los **números de dentro** tienen que coincidir: tantas columnas en la primera como filas en la segunda. ^2
- Los **de fuera** te dan el tamaño del resultado. ^3
## El orden importa
% orden 1 1 ; 0 1 | 1 0 ; 1 1
- Multiplicamos $A\cdot B$. ^0
- En general $AB\neq BA$. ^2
- Por eso $(A+B)^2=A^2+AB+BA+B^2$: los dos del medio no se pueden juntar. ^2
= Traspuesta de un producto: $(AB)^t=B^tA^t$
pre: Si ahora hacemos $B\cdot A$, ¿qué saldrá? | Otra matriz distinta => Fila por columna mezcla otros números. | La misma matriz => Con números sí pasaría; con matrices, casi nunca.
parejas: ¿Qué matriz es? | $A^t=A$ = simétrica ; $A^t=-A$ = antisimétrica ; $AI=A$ = I es la identidad ; ceros bajo la diagonal = triangular superior
guia: Multiplica $A=\begin{pmatrix}1&2\\3&0\end{pmatrix}$ por $B=\begin{pmatrix}2&1\\1&4\end{pmatrix}$.
ver: producto 1 2 ; 3 0 | 2 1 ; 1 4
paso num: Fila 1 por columna 1. ¿Qué número sale? | 4 | => $1\cdot2+2\cdot1=4$.
paso num: Fila 1 por columna 2. ¿Qué número sale? | 9 | => $1\cdot1+2\cdot4=9$.
paso num: Fila 2 por columna 1. ¿Qué número sale? | 6 | => $3\cdot2+0\cdot1=6$.
paso num: Fila 2 por columna 2. ¿Qué número sale? | 3 | => $3\cdot1+0\cdot4=3$.
fin: $AB=\begin{pmatrix}4&9\\6&3\end{pmatrix}$.
escribe: $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ y $B=\begin{pmatrix}1&0\\3&1\end{pmatrix}$. Calcula $AB$ y $BA$ y di qué demuestran. | $AB=\begin{pmatrix}7&2\\3&1\end{pmatrix}$ ; $BA=\begin{pmatrix}1&2\\3&7\end{pmatrix}$ ; No son iguales: el producto de matrices no es conmutativo ; Multiplicas filas de la primera por columnas de la segunda
* ¿Qué número es $a_{12}$ en esta matriz? | 5 => Fila 1, columna 2. | 3 => Ese es $a_{21}$: primero la fila. | 2 => Ese es $a_{11}$. | 7 => Ese es $a_{22}$.
ver: matriz A = 2 5 ; 3 7 | el 1 2 Fila 1, columna 2
* $A$ es $2\times3$ y $B$ es $3\times4$. ¿De qué tamaño es $AB$? | $2\times4$ => Quedan los números de fuera. | $3\times3$ => Esos son los de dentro. | $4\times2$ => Está al revés. | $6\times12$ => Los tamaños no se multiplican.
ver: tam 2 3 | 3 4 ^1
* ¿Qué matriz se puede sumar con una $2\times3$? | Otra $2\times3$ => Casilla con casilla: mismo tamaño. | Una $3\times2$ => Tendría filas y columnas cambiadas. | Una $3\times3$ => Le sobra una fila. | Cualquiera => Solo si mide lo mismo.
* ¿A qué es igual $(AB)^t$? | $B^tA^t$ => Al trasponer un producto, el orden se da la vuelta. | $A^tB^t$ => El orden cambia. | $AB$ => Solo si el producto es simétrico. | $BA$ => Falta trasponer cada una.
num: $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$. ¿Qué número hay en la fila 1 y columna 2 de $A^2$? | 4 | => $1\cdot2+2\cdot1=4$. Elevar al cuadrado es multiplicar $A\cdot A$, no elevar cada casilla.
ver: producto 1 2 ; 0 1 | 1 2 ; 0 1
? ¿Qué significa que una matriz sea $2\times3$? :: Que tiene 2 filas y 3 columnas. Siempre se dicen primero las filas.
? ¿Cuándo se pueden multiplicar dos matrices? :: Cuando las columnas de la primera son tantas como las filas de la segunda.
? $A$ es $m\times n$ y $B$ es $n\times p$. ¿Qué tamaño tiene $AB$? :: $m\times p$: los números de fuera.
? ¿Qué es la traspuesta de una matriz? :: La que resulta de cambiar filas por columnas. Se escribe $A^t$.
? Con matrices, ¿cuánto vale $(A+B)^2$? :: $A^2+AB+BA+B^2$. No se puede escribir $2AB$, porque $AB$ y $BA$ suelen ser distintas.
? ¿Qué es una matriz simétrica? :: La que es igual a su traspuesta: $A^t=A$.
! Escribir $(A+B)^2=A^2+2AB+B^2$: con matrices no vale.
! Elevar cada casilla al cuadrado para hacer $A^2$.
> Casi siempre es el primer paso de un ejercicio: operar, y después una potencia, una inversa o una ecuación.

# potencias | Potencias de matrices
idea: Nadie multiplica una matriz por sí misma cien veces. Se calculan dos o tres potencias y se busca qué se repite.
## Qué es elevar una matriz
% producto 1 2 ; 0 1 | 1 2 ; 0 1
- $A^2$ es $A\cdot A$: fila por columna, como cualquier producto. ^1
- Y $A^3$ es $A^2\cdot A$. Se va multiplicando de una en una. ^4
## Patrón 1: una casilla que crece
% resuelve A=\begin{pmatrix}1&2\\0&1\end{pmatrix} => A^2=\begin{pmatrix}1&4\\0&1\end{pmatrix} :: suma 2 => A^3=\begin{pmatrix}1&6\\0&1\end{pmatrix} :: suma 2 otra vez => A^n=\begin{pmatrix}1&2n\\0&1\end{pmatrix} :: 2, 4, 6… es 2n
- Escribe las primeras potencias una debajo de otra. ^1
- Mira qué cambia: esa casilla va de 2 en 2. ^2
- Ya puedes escribir la de cualquier exponente. ^3
## Patrón 2: da vueltas
% plano 0 -1 ; 1 0 :: $A$ gira 90° | -1 0 ; 0 -1 :: $A^2$: media vuelta, es $-I$ | 0 1 ; -1 0 :: $A^3$: tres cuartos | 1 0 ; 0 1 :: $A^4=I$: vuelve al principio
- Esta matriz gira el plano un cuarto de vuelta. ^1
- Dos veces es media vuelta: $A^2=-I$. ^2
- A la cuarta vuelve a su sitio: $A^4=I$. ^4
- Entonces solo importa **el resto** de dividir el exponente entre 4. ^4
pre: Con esa misma matriz, la del cuarto de vuelta, ¿cuánto vale $A^{50}$? | $-I$ => 50 entre 4 deja resto 2: media vuelta. | $I$ => Eso sería con resto 0. | $A$ => Eso sería con resto 1.
## Patrón 3: sale un múltiplo de ella misma
% resuelve A^2=3A => A^3=A^2\cdot A=3A\cdot A :: cambia A² por 3A => A^3=3A^2=9A :: otra vez => A^n=3^{n-1}A :: un 3 por cada producto
- A veces $A^2$ sale igual que $A$, pero multiplicada por un número. ^0
- Cada vez que multiplicas aparece otro 3. ^2
- Con exponente $n$ hay $n-1$ productos, así que hay $n-1$ treses. ^3
## Demostrar que el patrón es verdad
% dib 100 56 | linea 6 36 96 36 gris & poli azul 14,36 18,36 18,16 14,16 & poli gris 27,36 31,36 31,16 27,16 & poli gris 40,36 44,36 44,16 40,16 & poli gris 53,36 57,36 57,16 53,16 & poli gris 66,36 70,36 70,16 66,16 & poli gris 79,36 83,36 83,16 79,16 & flecha 5 18 12 18 verde & t 16 42 $n=1$ :: Se cumple con $n=1$: la primera ficha cae | ! linea 6 36 96 36 gris & poli gris 14,36 18,36 18,16 14,16 & poli gris 27,36 31,36 31,16 27,16 & poli gris 40,36 44,36 44,16 40,16 & poli ambar 53.4,34.3 57,36 65.5,17.9 61.8,16.2 & poli gris 66,36 70,36 70,16 66,16 & poli gris 79,36 83,36 83,16 79,16 & t 55 42 $n$ :: Si vale para $n$… | ! linea 6 36 96 36 gris & poli gris 14,36 18,36 18,16 14,16 & poli gris 27,36 31,36 31,16 27,16 & poli gris 40,36 44,36 44,16 40,16 & poli ambar 53.6,33.9 57,36 67.6,19 64.2,16.9 & poli azul 66.4,34.3 70,36 78.5,17.9 74.8,16.2 & poli gris 79,36 83,36 83,16 79,16 & t 55 42 $n$ & t 69 42 $n+1$ :: …vale para $n+1$: una empuja a la otra | ! linea 6 36 96 36 gris & poli azul 14.6,33.9 18,36 28.6,19 25.2,16.9 & poli azul 27.6,33.9 31,36 41.6,19 38.2,16.9 & poli azul 40.6,33.9 44,36 54.6,19 51.2,16.9 & poli azul 53.6,33.9 57,36 67.6,19 64.2,16.9 & poli azul 66.6,33.9 70,36 80.6,19 77.2,16.9 & poli azul 80.7,32.7 83,36 99.4,24.5 97.1,21.3 & t 52 48 caen todas :: Vale para todos
- Si te piden **demostrarlo**, se hace por inducción. Primero, compruebas que vale con $n=1$. ^0
- Supones que $A^n$ es la que dices. ^1
- Multiplicas una vez más por $A$: si sale la fórmula con $n+1$, cada número empuja al siguiente. ^2
- Y como el primero cayó, caen todos. ^3
guia: $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ es un giro de 90°. Calcula $A^{50}$.
ver: plano 0 -1 ; 1 0 | -1 0 ; 0 -1 | 0 1 ; -1 0 | 1 0 ; 0 1 ^1
paso: ¿Cuánto vale $A^2$? | $-I$ => Dos cuartos de vuelta son media vuelta. | $I$ => Eso pasa a la cuarta. | $A$ => Habría que girar una vuelta entera más.
paso num: ¿A qué exponente vuelve a salir $I$ por primera vez? | 4 | => Cuatro cuartos de vuelta: una vuelta completa.
paso num: ¿Qué resto deja 50 al dividirlo entre 4? | 2 | => $50=4\cdot12+2$.
paso: ¿Cuánto vale entonces $A^{50}$? | $-I$ => Es como $A^2$: las 12 vueltas enteras no cuentan. | $I$ => Eso sería con resto 0. | $A$ => Eso sería con resto 1.
fin: Exponente grande, resto pequeño.
escribe: $A=\begin{pmatrix}1&3\\0&1\end{pmatrix}$. Halla $A^n$ y justifícalo. | $A^2=\begin{pmatrix}1&6\\0&1\end{pmatrix}$ y $A^3=\begin{pmatrix}1&9\\0&1\end{pmatrix}$ ; $A^n=\begin{pmatrix}1&3n\\0&1\end{pmatrix}$ ; Lo compruebas multiplicando $A^n\cdot A$: sale $3n+3=3(n+1)$
* Si $A^2=3A$, ¿cuánto vale $A^4$? | $27A$ => $A^4=3^{3}A$: hay tres productos. | $81A$ => Hay un producto menos que el exponente. | $12A$ => Los treses se multiplican, no se suman. | $9A$ => Eso es $A^3$.
num: $A=\begin{pmatrix}1&3\\0&1\end{pmatrix}$. ¿Qué número hay arriba a la derecha en $A^{10}$? | 30 | => La casilla va de 3 en 3: 3, 6, 9… hasta $3\cdot10$.
ver: resuelve A=\begin{pmatrix}1&3\\0&1\end{pmatrix} => A^2=\begin{pmatrix}1&6\\0&1\end{pmatrix} => A^3=\begin{pmatrix}1&9\\0&1\end{pmatrix} => A^{10}=\begin{pmatrix}1&30\\0&1\end{pmatrix} ^1
* Si $A^3=I$, ¿cuánto vale $A^{31}$? | $A$ => $31=3\cdot10+1$: el resto es 1. | $I$ => Eso sería $A^{30}$. | $A^2$ => Eso sería con resto 2. | $31A$ => No es multiplicar por 31.
num: $D=\begin{pmatrix}2&0\\0&5\end{pmatrix}$ es diagonal. ¿Qué número hay arriba a la izquierda en $D^3$? | 8 | => En una diagonal sí se eleva cada número: $2^3=8$.
num: $A^4=I$. ¿A qué exponente, de 0 a 3, se reduce $A^{50}$? | 2 | => $50=4\cdot12+2$, así que $A^{50}=A^2$.
clasifica: ¿Qué patrón es? | Da vueltas: $A^2=I$, $A^4=I$ ; Múltiplo de ella misma: $A^2=5A$, $A^2=-2A$ ; Una casilla crece: $\begin{pmatrix}1&7\\0&1\end{pmatrix}$
? ¿Cómo se calcula una potencia de exponente muy grande? :: Se calculan $A^2$ y $A^3$, se busca el patrón y se escribe $A^n$.
? Si $A^3=I$, ¿qué miras para calcular $A^{2027}$? :: El resto de dividir 2027 entre 3.
? ¿Cuándo se puede elevar cada número de la matriz por separado? :: Cuando la matriz es diagonal. En las demás hay que multiplicar matrices.
? ¿Cómo se demuestra una fórmula de $A^n$? :: Por inducción: se comprueba con $n=1$ y se ve que, si vale para $n$, vale para $n+1$.
! Elevar cada número de la matriz al exponente: solo vale si es diagonal.
! Decir el patrón sin haber calculado al menos $A^2$ y $A^3$.
> Calcular $A^n$ o una potencia concreta muy grande, a veces con demostración.

# determinantes | Determinantes
idea: El determinante resume una matriz cuadrada en un número. Mide cuánto estira el espacio, y si vale cero es que lo ha aplastado.
## Qué mide
% plano 2 0 ; 0 1.5 :: El cuadrado pasa a tener área 3: determinante 3 | 1 1 ; 0 1 :: Se inclina, pero el área sigue siendo 1 | 1 2 ; 0.5 1 :: Se aplasta en una línea: determinante 0
- Coge un cuadrado de área 1 y aplícale la matriz. ^0
- El área que sale es su **determinante**, sin el signo. Aquí, 3. ^1
- Si solo se inclina, el área no cambia: vale 1. ^2
- Y si se queda en una línea, vale **0**. Esa matriz ha perdido información. ^3
## Orden 2
% det 2 3 ; 1 4
- Multiplica la diagonal que baja. ^1
- Réstale el producto de la que sube. ^2
- Lo que queda es el determinante. ^3
= Orden 2: $\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$
## Orden 3: Sarrus
% det 1 2 3 ; 0 4 5 ; 1 0 6
- Copia al lado las dos primeras columnas. ^1
- Las tres diagonales que **bajan** se suman. ^2
- Las tres que **suben** se restan. ^3
- La resta es el determinante. ^4
pre: En un Sarrus, las diagonales que bajan suman 14 y las que suben, 20. ¿Cuánto vale el determinante? | $-6$ => Se resta: $14-20$. | $6$ => El orden de la resta importa. | $34$ => Las que suben no se suman.
## Trucos que ahorran cuentas
% compara filas: Cambiar dos filas de sitio ; Multiplicar una fila por 5 ; Sumar a una fila otra multiplicada ; Trasponer | Qué le pasa al determinante: Cambia de signo ; Se multiplica por 5 ; Nada ; Nada
- Si cambias dos filas de sitio, el determinante cambia de signo. ^1
- Si multiplicas **una** fila por 5, se multiplica por 5. ^2
- Si a una fila le sumas otra, no cambia. Sirve para hacer ceros. ^3
- Trasponer tampoco lo cambia: lo que vale para filas vale para columnas. ^4
## Productos y múltiplos
% resuelve \det(AB)=\det A\cdot\det B => \det(A^{-1})=\dfrac{1}{\det A} :: porque A·A⁻¹ = I => \det(kA)=k^n\det A :: k sale una vez por cada fila
- El determinante de un producto es el producto de los determinantes. ^0
- El de la inversa es el inverso. ^1
- Y al multiplicar **toda** la matriz por $k$, el $k$ sale una vez por fila: $k^3$ si es de orden 3. ^2
guia: Calcula $\begin{vmatrix}1&2&0\\3&1&1\\2&0&4\end{vmatrix}$ con Sarrus.
ver: det 1 2 0 ; 3 1 1 ; 2 0 4
paso: ¿Qué columnas copias al lado? | Las dos primeras => Así salen tres diagonales completas. | Las dos últimas => Las diagonales empiezan por la izquierda. | La primera => Falta una.
paso num: Suma los productos de las que bajan. ¿Cuánto da? | 8 | => $1\cdot1\cdot4+2\cdot1\cdot2+0\cdot3\cdot0=4+4+0$.
paso num: Suma los productos de las que suben. ¿Cuánto da? | 24 | => $2\cdot1\cdot0+0\cdot1\cdot1+4\cdot3\cdot2=0+0+24$.
paso num: ¿Cuánto vale el determinante? | -16 | => $8-24=-16$.
fin: Las que bajan menos las que suben.
escribe: Halla el determinante de $\begin{pmatrix}1&2&0\\3&1&1\\0&2&1\end{pmatrix}$ y di si las filas dependen unas de otras. | Sarrus, con los productos positivos: $1+0+0=1$ ; Los negativos: $0+2+6=8$ ; El determinante vale $1-8=-7$ ; Como no es cero, las filas son independientes
num: ¿Cuánto vale $\begin{vmatrix}2&3\\4&6\end{vmatrix}$? | 0 | => $12-12=0$: la segunda fila es el doble de la primera.
ver: det 2 3 ; 4 6
num: $A$ es de orden 3 y $\det A=2$. ¿Cuánto vale $\det(3A)$? | 54 | => El 3 sale una vez por fila: $3^3\cdot2=54$.
* $\det A=5$. Cambias de sitio dos filas. ¿Cuánto vale ahora? | $-5$ => Cambia el signo y nada más. | $5$ => El signo cambia. | $0$ => No se anula por cambiar el orden. | $\frac15$ => Eso es el de la inversa.
* ¿Cuál de estas matrices tiene determinante cero seguro? | La que tiene dos filas iguales => El espacio queda aplastado. | La que tiene un cero en la diagonal => Puede no anularse. | La que tiene números negativos => No influye. | La que es simétrica => No influye.
num: $\det A=4$. ¿Cuánto vale $\det(A^{-1})$? | 1/4 | => Es el inverso: $\frac14=0{,}25$.
clasifica: ¿Vale cero seguro? | Sí: dos filas iguales, una fila de ceros, una fila doble de otra ; No siempre: un cero en la diagonal, números negativos, filas desordenadas
? ¿Cuánto vale $\begin{vmatrix}a&b\\c&d\end{vmatrix}$? :: $ad-bc$.
? ¿Qué significa que un determinante valga 0? :: Que alguna fila depende de las demás. La matriz no tiene inversa.
? $A$ es de orden $n$. ¿Cuánto vale $\det(kA)$? :: $k^n\det A$, porque $k$ sale de cada una de las $n$ filas.
? ¿Qué le pasa a un determinante si cambias dos filas de sitio? :: Cambia de signo.
? ¿Qué le pasa a un determinante si a una fila le sumas otra multiplicada por un número? :: Nada. Por eso sirve para hacer ceros.
? ¿Cuánto vale $\det(A^{-1})$? :: $\dfrac{1}{\det A}$.
! Sacar $k$ en vez de $k^3$ al calcular $\det(kA)$ con una matriz de orden 3.
! Creer que $\det(A+B)=\det A+\det B$: eso solo pasa con el producto.
> Suele ser el arranque: con él decides si hay inversa, qué rango hay o cuándo un sistema tiene solución única.

# inversa | Matriz inversa
idea: La inversa deshace lo que hace una matriz. Solo existe si el determinante no es cero.
## Qué hace la inversa
% plano 2 0 ; 0 1.5 :: $A$ estira el cuadrado | 1 0 ; 0 1 :: $A^{-1}$ lo devuelve a su sitio
- La matriz $A$ transforma el cuadrado. ^1
- Su inversa $A^{-1}$ lo deja como estaba. ^2
- Hacer y deshacer es no hacer nada: $A\cdot A^{-1}=I$. ^2
## Cuándo no existe
% plano 1 2 ; 0.5 1 :: Todo cae en una línea: no hay vuelta atrás
- Si el determinante es 0, el cuadrado queda aplastado. ^1
- De una línea no puedes recuperar un cuadrado: no hay inversa. ^1
= Hay inversa: $\det A\neq0$
## Orden 2: el atajo
% resuelve A=\begin{pmatrix}2&1\\5&3\end{pmatrix} => \det A=2\cdot3-1\cdot5=1 :: lo primero, el determinante => \begin{pmatrix}3&-1\\-5&2\end{pmatrix} :: el 2 y el 3 se cambian; los otros cambian de signo => A^{-1}=\tfrac11\begin{pmatrix}3&-1\\-5&2\end{pmatrix} :: divide entre el determinante
- Calcula el determinante. Si es 0, has terminado: no hay. ^1
- La diagonal **se intercambia**. Los otros dos **cambian de signo**. ^2
- Divide todo entre el determinante. ^3
pre: El determinante de $\begin{pmatrix}4&1\\7&2\end{pmatrix}$ es 1. ¿Cuál es su inversa? | $\begin{pmatrix}2&-1\\-7&4\end{pmatrix}$ => La diagonal se intercambia y los otros cambian de signo. | $\begin{pmatrix}-4&1\\7&-2\end{pmatrix}$ => Has cambiado el signo de la diagonal. | $\begin{pmatrix}2&1\\7&4\end{pmatrix}$ => Faltan los signos.
## Orden 3: adjuntos
% matriz A = 1 2 0 ; 0 1 1 ; 1 0 2 | menor 1 1 Tapa la fila y la columna | menor 1 2 Aquí el signo cambia | traspone Al final, filas por columnas
- Para cada casilla, tapa su fila y su columna. El determinante de lo que queda es su **menor**. ^1
- Ponle el signo del tablero: $+\,-\,+$, $-\,+\,-$, $+\,-\,+$. Ese es el **adjunto**. ^2
- Con los nueve adjuntos haces otra matriz, la traspones y la divides entre $\det A$. ^3
= Fórmula: $A^{-1}=\dfrac{1}{\det A}\,(\operatorname{Adj}A)^t$
## Comprobar siempre
% producto 2 1 ; 5 3 | 3 -1 ; -5 2
- Multiplica la original por la que te ha salido. ^0
- Tiene que dar la identidad: unos en la diagonal y ceros fuera. ^4
= Inversa de un producto: $(AB)^{-1}=B^{-1}A^{-1}$
guia: Halla la inversa de $A=\begin{pmatrix}4&1\\2&1\end{pmatrix}$.
paso num: ¿Cuánto vale su determinante? | 2 | => $4\cdot1-1\cdot2=2$. No es cero: hay inversa.
ver: det 4 1 ; 2 1
paso: ¿Cómo queda tras cambiar la diagonal y los signos? | $\begin{pmatrix}1&-1\\-2&4\end{pmatrix}$ => El 4 y el 1 se cambian; el 1 y el 2 se vuelven negativos. | $\begin{pmatrix}4&-1\\-2&1\end{pmatrix}$ => Falta intercambiar la diagonal. | $\begin{pmatrix}1&1\\2&4\end{pmatrix}$ => Faltan los signos.
paso: ¿Qué falta para terminar? | Dividir entre 2 => El determinante. | Multiplicar por 2 => Es al revés. | Trasponer => En el atajo de orden 2 ya está hecho.
fin: $A^{-1}=\begin{pmatrix}\frac12&-\frac12\\-1&2\end{pmatrix}$.
escribe: ¿Para qué valores de $m$ tiene inversa $\begin{pmatrix}m&2\\3&1\end{pmatrix}$? Hállala para $m=7$. | Tiene inversa si su determinante no es cero: $m-6\neq0$ ; Para todo $m\neq6$ ; Con $m=7$ el determinante es 1 ; $A^{-1}=\begin{pmatrix}1&-2\\-3&7\end{pmatrix}$, y compruebas que $A\cdot A^{-1}=I$
* ¿Para qué valores de $m$ no tiene inversa $\begin{pmatrix}m&2\\2&m\end{pmatrix}$? | $m=2$ y $m=-2$ => $m^2-4=0$ tiene dos soluciones. | Solo $m=2$ => Falta la solución negativa. | $m=0$ => El determinante sería $-4$. | $m=4$ => El determinante sería 12.
ver: det m 2 ; 2 m ^0
* ¿A qué es igual $(AB)^{-1}$? | $B^{-1}A^{-1}$ => Para deshacer, empiezas por lo último que hiciste. | $A^{-1}B^{-1}$ => El orden se invierte. | $\frac{1}{AB}$ => Las matrices no se dividen.
* ¿Qué comprueba que has calculado bien $A^{-1}$? | Que $A\cdot A^{-1}=I$ => Es la definición de inversa. | Que $A+A^{-1}=0$ => Eso sería la opuesta. | Que $\det A=\det A^{-1}$ => Son inversos, no iguales.
num: ¿Qué signo multiplica al menor de la fila 2 y columna 3? Escribe 1 o -1. | -1 | => Fila más columna: $2+3=5$, impar. Con impar, signo menos.
num: $A=\begin{pmatrix}3&5\\1&2\end{pmatrix}$. ¿Qué número hay arriba a la izquierda en $A^{-1}$? | 2 | => El determinante es 1 y los de la diagonal se cambian de sitio: $A^{-1}=\begin{pmatrix}2&-5\\-1&3\end{pmatrix}$.
orden: Calcular la inversa de orden 3 | Determinante > Adjuntos con su signo > Trasponer > Dividir entre el determinante > Comprobar
? ¿Cuándo tiene inversa una matriz cuadrada? :: Cuando su determinante no es cero.
? ¿Cuál es la inversa de $\begin{pmatrix}a&b\\c&d\end{pmatrix}$? :: $\dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.
? ¿Cuál es la fórmula de la inversa con adjuntos? :: $A^{-1}=\dfrac{1}{\det A}(\operatorname{Adj}A)^t$.
? ¿A qué es igual $(AB)^{-1}$? :: A $B^{-1}A^{-1}$: el orden se invierte.
? ¿Qué signo lleva el adjunto de la fila $i$ y la columna $j$? :: $(-1)^{i+j}$: más si $i+j$ es par, menos si es impar.
! Olvidar trasponer la matriz de adjuntos.
! Olvidar el signo menos en las casillas donde fila más columna es impar.
> Decir para qué valores de un parámetro hay inversa y calcularla para uno concreto.

# ecmatriciales | Ecuaciones matriciales
idea: Se despeja como siempre, con un cuidado: la inversa se pone en el mismo lado en los dos miembros.
## Despejar una X
% resuelve AX=B => A^{-1}AX=A^{-1}B :: la inversa, a la izquierda en los dos lados => IX=A^{-1}B :: A⁻¹A es la identidad => X=A^{-1}B
- La $A$ está pegada a la izquierda de la $X$. ^0
- Para quitarla, multiplica por $A^{-1}$ **por la izquierda** en los dos miembros. ^1
- $A^{-1}A$ es la identidad, que no hace nada. ^2
- Y ya está despejada. ^3
## Si la A está al otro lado
% cambia x $X$ / a $A$ / i $=$ / b $B$ => x $X$ / i $=$ / b $B$ / a $A^{-1}$ :: Estaba a la derecha y se queda a la derecha
- En $XA=B$ la $A$ está a la **derecha**. ^0
- Entonces la inversa también va a la derecha: $X=BA^{-1}$. ^1
## La X repetida
% resuelve AX-B=2X => AX-2X=B :: las X a un lado => (A-2I)X=B :: factor común: el 2 necesita la I => X=(A-2I)^{-1}B :: inversa por la izquierda
- Junta todas las $X$ a un lado. ^1
- Saca factor común. A una matriz no le puedes restar un número suelto, así que escribe $2I$. ^2
- Multiplica por la inversa, por su lado. ^3
pre: Te dan $AX-X=B$. ¿Qué queda delante de $X$ al sacar factor común? | $A-I$ => $X$ es lo mismo que $I\cdot X$. | $A-1$ => A una matriz no se le resta un número. | $A$ => Se te ha perdido la otra $X$.
## ¿Y si no hay inversa?
% resuelve \begin{pmatrix}1&1\\2&2\end{pmatrix}X=\begin{pmatrix}3\\6\end{pmatrix} => X=\begin{pmatrix}x\\y\end{pmatrix} :: pon incógnitas => x+y=3,\;\;2x+2y=6 :: multiplica => x+y=3 :: la segunda repite a la primera
- Si $\det A=0$ no puedes despejar con la inversa. ^0
- Escribe $X$ con letras y resuelve el sistema. ^1
- Puede haber infinitas soluciones, como aquí, o ninguna. ^3
guia: Resuelve $AX+X=B$, con $A=\begin{pmatrix}1&1\\0&2\end{pmatrix}$ y $B=\begin{pmatrix}4\\6\end{pmatrix}$.
paso: ¿Cómo sacas factor común? | $(A+I)X=B$ => La $X$ suelta es $IX$. | $(A+1)X=B$ => No se puede sumar un número a una matriz. | $X(A+I)=B$ => La $X$ está a la derecha de $A$.
paso num: $A+I=\begin{pmatrix}2&1\\0&3\end{pmatrix}$. ¿Cuánto vale su determinante? | 6 | => $2\cdot3-1\cdot0$. Hay inversa.
ver: det 2 1 ; 0 3
paso: ¿Cuál es su inversa? | $\frac16\begin{pmatrix}3&-1\\0&2\end{pmatrix}$ => Diagonal cambiada, signo en el 1 y dividir entre 6. | $\frac16\begin{pmatrix}2&-1\\0&3\end{pmatrix}$ => Falta intercambiar la diagonal. | $6\begin{pmatrix}3&-1\\0&2\end{pmatrix}$ => Se divide, no se multiplica.
paso: ¿Cuánto vale $X$? | $\begin{pmatrix}1\\2\end{pmatrix}$ => $\frac16(3\cdot4-6)=1$ y $\frac16(2\cdot6)=2$. | $\begin{pmatrix}2\\1\end{pmatrix}$ => Revisa el orden: fila por columna. | $\begin{pmatrix}6\\12\end{pmatrix}$ => Falta dividir entre 6.
fin: Comprueba: $AX+X=\begin{pmatrix}3\\4\end{pmatrix}+\begin{pmatrix}1\\2\end{pmatrix}=\begin{pmatrix}4\\6\end{pmatrix}$.
escribe: Despeja $X$ en $AX+B=C$ y di qué condición hace falta. | $AX=C-B$ ; Multiplicas por $A^{-1}$ por la izquierda en los dos lados ; $X=A^{-1}(C-B)$ ; Hace falta que $\det A\neq0$
* ¿Cómo se despeja $X$ en $XA=B$? | $X=BA^{-1}$ => La $A$ estaba a la derecha. | $X=A^{-1}B$ => Ese es el lado contrario. | $X=\frac{B}{A}$ => No existe dividir matrices. | $X=B-A$ => Estaba multiplicando, no sumando.
* ¿Cómo se despeja $X$ en $AXB=C$? | $X=A^{-1}CB^{-1}$ => Cada inversa por su lado. | $X=B^{-1}CA^{-1}$ => Están cambiadas de lado. | $X=A^{-1}B^{-1}C$ => La $B$ estaba a la derecha.
* En $AX=3X+B$, ¿qué factor multiplica a $X$ al juntarlas? | $A-3I$ => El 3 lleva la identidad. | $A-3$ => A una matriz no se le resta un número. | $A+3I$ => Al pasar el $3X$ cambia de signo.
* $\det A=0$ y te piden $X$ en $AX=B$. ¿Qué haces? | Poner incógnitas en $X$ => Sale un sistema normal. | Usar $A^t$ en vez de $A^{-1}$ => No deshace a $A$. | Decir que no hay solución => Puede haber infinitas.
num: $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, $B=\begin{pmatrix}5\\2\end{pmatrix}$ y $AX=B$. ¿Qué número hay arriba en $X$? | 3 | => La segunda fila dice $x_2=2$; la primera, $x_1+2=5$.
parejas: Une cada ecuación con su solución | $AX=B$ = $X=A^{-1}B$ ; $XA=B$ = $X=BA^{-1}$ ; $AXB=C$ = $X=A^{-1}CB^{-1}$ ; $A+X=B$ = $X=B-A$
? ¿Cómo se despeja $X$ en $AX=B$? :: $X=A^{-1}B$. La inversa va por la izquierda, donde estaba $A$.
? ¿Cómo se despeja $X$ en $XA=B$? :: $X=BA^{-1}$. La inversa va por la derecha, donde estaba $A$.
? ¿Cómo se saca factor común en $AX+5X$? :: $(A+5I)X$. El número necesita la identidad.
? Si $A$ no tiene inversa, ¿cómo se resuelve $AX=B$? :: Escribiendo $X$ con incógnitas y resolviendo el sistema. Puede tener infinitas soluciones o ninguna.
! Poner la inversa a la izquierda en un miembro y a la derecha en el otro.
! Escribir $A-2$ en vez de $A-2I$.
> Despejar, calcular la inversa y multiplicar. Se comprueba sustituyendo.

# rango | Rango
idea: El rango cuenta cuántas filas dicen algo nuevo.
## Filas que sobran
% matriz A = 1 2 3 ; 2 4 6 ; 1 0 1 | fila 1 Dice algo | fila 2 Es el doble de la primera | fila 3 Dice algo nuevo
- La primera fila aporta información. ^1
- La segunda es el doble de la primera: no añade nada. ^2
- La tercera sí es nueva. ^3
- Hay dos filas que cuentan, así que el rango es **2**. ^3
## Lo que se ve en el espacio
% esp 4 | vec 3 0 1 fila 1 | vec -2 0 2 fila 2 & plano 0 1 0 0 :: Dos flechas no paralelas marcan un plano | vec 1 0 3 fila 3 :: La tercera cae en ese plano: no añade dirección
- Dibuja cada fila como una flecha. ^1
- Dos flechas que no van en la misma dirección marcan un plano: rango 2. ^2
- Si la tercera cae en ese mismo plano, el rango **sigue siendo 2**. ^3
## Calcularlo con Gauss
% gauss 1 2 1 3 ; 2 4 3 7 ; 1 2 2 4 | F2-2F1 | F3-F1 | F3-F2 :: Una fila entera de ceros: esa sobraba
- Haz ceros debajo del primer número. ^1
- Sigue en escalera. ^2
- Las filas que no se han quedado a cero son el rango: aquí, 2. ^3
pre: Haces Gauss y solo queda una fila distinta de cero. ¿Qué eran las otras dos? | Múltiplos de ella => El rango es 1. | Filas de ceros => Podían no serlo antes de operar. | Filas independientes => Entonces habrían sobrevivido.
## Calcularlo con determinantes
% matriz A = 1 2 3 ; 2 4 6 ; 1 0 1 | todo Si el determinante grande no es 0, rango 3 | menor 2 2 Este trozo: $1\cdot1-3\cdot1=-2$ | menor 2 2 No es cero: rango 2
- Mira primero el determinante de toda la matriz. Aquí vale 0: rango 3 no es. ^1
- Busca un trozo $2\times2$ que no valga cero. ^2
- En cuanto encuentras uno, el rango es 2. ^3
guia: Halla el rango de $A=\begin{pmatrix}1&1&2\\0&1&1\\1&3&4\end{pmatrix}$.
ver: gauss 1 1 2 ; 0 1 1 ; 1 3 4 | F3-F1 | F3-2F2
paso: ¿Qué operación hace un cero en la tercera fila? | $F_3-F_1$ => $1-1=0$. | $F_3-F_2$ => Dejaría un 1 delante. | $F_3+F_1$ => Daría 2.
paso: La tercera fila es ahora $0\;\;2\;\;2$. ¿Qué haces? | $F_3-2F_2$ => Quita el 2 con el 1 de arriba. | $F_3-F_1$ => Volvería a estropear el cero. | $F_2-2F_3$ => Eso cambia la segunda.
paso num: Queda una fila de ceros. ¿Cuál es el rango? | 2 | => Dos filas con algo distinto de cero.
fin: Filas que quedan en pie: ese es el rango.
escribe: Estudia el rango de $\begin{pmatrix}1&2&1\\2&4&m\end{pmatrix}$ según $m$. | El menor de las dos primeras columnas es cero ; Con la primera y la tercera: $m-2$ ; Si $m\neq2$, rango 2 ; Si $m=2$, la segunda fila es el doble de la primera y el rango es 1
* Una matriz es $3\times5$. ¿Cuál es el rango más alto que puede tener? | 3 => No puede pasar del número de filas. | 5 => Solo hay 3 filas. | 8 => Ni filas ni columnas llegan a tanto. | 15 => Ese es el número de casillas.
num: ¿Cuál es el rango de $\begin{pmatrix}2&6\\1&3\end{pmatrix}$? | 1 | => La primera fila es el doble de la segunda.
* El determinante de una matriz $3\times3$ vale 7. ¿Cuál es su rango? | 3 => Con determinante distinto de cero, ninguna fila sobra. | 7 => El rango cuenta filas. | 2 => Eso sería con determinante 0.
* ¿Qué operación puede cambiar el rango? | Borrar una fila => Puede llevarse información. | Cambiar dos filas de sitio => La información es la misma. | Trasponer => El rango por filas y por columnas coincide. | Multiplicar una fila por 5 => Sigue diciendo lo mismo.
num: ¿Para qué valor de $m$ tiene rango 1 la matriz $\begin{pmatrix}1&3\\2&m\end{pmatrix}$? | 6 | => Con $m=6$ la segunda fila es el doble de la primera.
clasifica: ¿Cambia el rango? | No cambia: cambiar filas de sitio, trasponer, multiplicar una fila por 5 ; Puede cambiar: borrar una fila, multiplicar una fila por 0
? ¿Qué es el rango de una matriz? :: El mayor número de filas (o de columnas) que son independientes entre sí.
? ¿Cómo se ve el rango con Gauss? :: Es el número de filas que no se quedan enteras a cero.
? ¿Cómo se ve el rango con determinantes? :: Es el tamaño del mayor menor que no vale cero.
? Una matriz $3\times3$ tiene determinante 0. ¿Qué sabes de su rango? :: Que es menor que 3.
! Decir que el rango es 2 porque **un** menor de orden 3 vale cero, sin mirar los demás.
> Rango según un parámetro, casi siempre dentro de la discusión de un sistema.

# sistemas | Sistemas de ecuaciones
idea: Resolver un sistema de tres ecuaciones es buscar dónde se cruzan tres planos.
## Cada ecuación es un plano
% esp 4 | plano 0 0 1 1 :: Una ecuación: un plano | plano 1 0 0 1 :: Dos planos se cortan en una recta | plano 0 1 0 1 :: El tercero corta a la recta en un punto | punto 1 1 1 Solución
- Una ecuación con $x$, $y$, $z$ es un plano. ^1
- Dos planos se cortan en una recta. ^2
- El tercero corta esa recta en un punto: **una solución**. ^4
## Cuando hay infinitas
% esp 4 | plano 1 0 0 0 | plano 0 1 0 0 | plano 1 1 0 0 | recta 0 0 0 0 0 1 :: Todos los puntos de la recta son solución
- A veces el tercer plano pasa por la misma recta que los otros dos. ^3
- Entonces hay **infinitas** soluciones: toda la recta. ^4
## Cuando no hay ninguna
% esp 4 | plano 1 0 0 2 | plano 0 1 0 2 | plano 1 1 0 -1 :: Se cortan dos a dos, pero nunca los tres
- Aquí se cortan de dos en dos. ^2
- Pero no hay ningún punto que esté en los tres a la vez. **No hay solución**. ^3
pre: Tres planos forman un tubo triangular. ¿Qué rangos tienen $A$ y $A^*$? | 2 y 3 => Distintos: no hay solución. | 2 y 2 => Compartirían una recta. | 3 y 3 => Se cortarían en un punto.
## Resolver con Gauss
% gauss 1 1 1 6 ; 2 1 -1 1 ; 1 -1 1 2 | F2-2F1 :: Primer cero | F3-F1 :: Segundo cero | F3-2F2 :: La última fila ya dice $6z=18$
- Escribe solo los números. Tras la raya, los que no llevan letra. ^0
- Haz ceros debajo del primero. ^2
- Y uno más, hasta que quede en escalera. ^3
- La última fila te da $z=3$. Sube: $y=2$, $x=1$. ^3
## Rouché-Frobenius: contar rangos
% arbol ¿Rango de $A$ igual al de $A^*$? > No: Incompatible, ninguna solución ; Sí e igual a las incógnitas: Determinado, una solución ; Sí pero menor: Indeterminado, infinitas soluciones
- $A$ son los coeficientes. $A^*$ es la **ampliada**, con la columna de los términos independientes. ^0
- Si los rangos no coinciden, no hay solución. ^1
- Si coinciden y son tantos como incógnitas, hay una. ^2
- Si coinciden y son menos, hay infinitas. ^3
orden: Resolver con Gauss | Escribe la matriz ampliada > Haz ceros bajo el primer elemento > Haz cero bajo el segundo > Lee la última ecuación > Sustituye hacia arriba
guia: Resuelve $\;x+y+z=4$, $\;x+2y+z=5$, $\;2x+y-z=5$.
ver: gauss 1 1 1 4 ; 1 2 1 5 ; 2 1 -1 5 | F2-F1 | F3-2F1 | F3+F2
paso: ¿Qué operación hace un cero en la segunda fila? | $F_2-F_1$ => $1-1=0$, y queda $0\;1\;0\mid1$. | $F_2-2F_1$ => Dejaría $-1$ delante. | $F_2+F_1$ => Daría 2.
paso: ¿Y en la tercera? | $F_3-2F_1$ => $2-2\cdot1=0$. | $F_3-F_1$ => Dejaría un 1. | $2F_3-F_1$ => Daría 3.
paso: La tercera es $0\;-1\;-3\mid-3$. ¿Cómo quitas el $-1$? | $F_3+F_2$ => $-1+1=0$. | $F_3-F_2$ => Daría $-2$. | $F_3+F_1$ => Estropea el primer cero.
paso num: La última fila dice $-3z=-2$. ¿Cuánto vale $z$? | 2/3 | => $z=\frac{-2}{-3}=\frac23$.
fin: La segunda da $y=1$ y la primera, $x=4-1-\frac23=\frac73$.
escribe: Resuelve por Gauss $x+y+z=6$, $x-y+z=2$, $2x+y-z=1$ y comprueba. | Restas la primera a la segunda: $-2y=-4$, $y=2$ ; Quedan $x+z=4$ y $2x-z=-1$ ; Sumando: $3x=3$, $x=1$ y $z=3$ ; Sustituyes en las tres ecuaciones y se cumplen
* Tras Gauss, la última fila queda $0\;\;0\;\;0\mid5$. ¿Qué dice esa fila? | $0=5$ => Los tres coeficientes son cero: es imposible. | $z=5$ => El coeficiente de $z$ es 0. | $5z=0$ => El 5 es el término independiente.
* Tres incógnitas, rango de $A$ 2 y rango de $A^*$ 2. ¿Cuántas soluciones hay? | Infinitas => Coinciden, pero son menos que las incógnitas. | Una => Haría falta rango 3. | Ninguna => Los rangos coinciden.
* Rango de $A$ 2 y rango de $A^*$ 3. ¿Cuántas soluciones hay? | Ninguna => Los rangos no coinciden. | Una => El rango de $A$ tendría que ser 3. | Infinitas => Tendrían que coincidir.
num: Un sistema con 3 incógnitas tiene rangos 1 y 1. ¿Cuántos parámetros lleva la solución? | 2 | => Incógnitas menos rango: $3-1$.
num: Tras Gauss queda $x+y+z=6$, $y+z=5$ y $2z=4$. ¿Cuánto vale $y$? | 3 | => De abajo arriba: $z=2$, y entonces $y=5-2$.
parejas: Une cada sistema con su dibujo | Una solución = tres planos en un punto ; Infinitas = tres planos en una recta ; Ninguna = un prisma de tres caras
? ¿Qué dice el teorema de Rouché-Frobenius? :: Un sistema tiene solución si el rango de $A$ y el de la ampliada $A^*$ son iguales, y solo en ese caso.
? ¿Cuándo tiene un sistema una única solución? :: Cuando los dos rangos coinciden y son iguales al número de incógnitas.
? ¿Cuándo tiene un sistema infinitas soluciones? :: Cuando los dos rangos coinciden y son menores que el número de incógnitas.
? ¿Cuántos parámetros tiene la solución de un sistema indeterminado? :: El número de incógnitas menos el rango.
? ¿Cuándo se puede usar la regla de Cramer? :: Cuando el determinante de los coeficientes no es cero.
! Dar una sola solución cuando el sistema es indeterminado: hay que dejarla con parámetro.
> Resolver, clasificar e interpretar; o plantear un problema con palabras.

# discusion | Discutir un sistema con parámetro
idea: Discutir es decir cuántas soluciones hay según lo que valga el parámetro. Siempre son los mismos cuatro pasos.
## Qué cambia el parámetro
% graf -3 5 -2 6 | f r = 4-x & f s = 1+x/2 & p 2 una solución | f 4-x en -3 5 & p 0 4 infinitas :: Si la segunda recta coincide con la primera | f 1-x en -3 5 :: Si es paralela, ninguna
- Un parámetro es un número que todavía no sabes. Al moverlo, los planos (o las rectas) se mueven. ^0
- Normalmente se cortan en un punto. ^0
- Hay unos pocos valores en los que coinciden o quedan paralelos. Esos son los que buscas. ^2
## Los cuatro pasos
% cadena [calculator] Calcula $\det A$ > [equal] Iguálalo a 0 > [split] Un caso por cada valor > [pencil-line] Escribe la conclusión
- Calcula el determinante de los coeficientes. Saldrá con el parámetro dentro. ^0
- Iguálalo a cero: las soluciones son los **valores críticos**. ^1
- Si el parámetro no es ninguno de ellos, rango 3 y una solución. Y luego, cada crítico por separado. ^2
- Una línea por caso, con los dos rangos y el nombre. ^3
pre: El determinante sale $m^2+1$. ¿Cuántos casos tienes que estudiar? | Uno => Nunca es cero: siempre hay una solución. | Dos => Harían falta valores críticos, y no los hay. | Tres => $m^2=-1$ no tiene solución real.
## Un ejemplo entero
% arbol $\det A=(m-1)(m+2)$ > Ni 1 ni $-2$: rangos 3 y 3, una solución ; $m=1$: rangos 1 y 1, infinitas ; $m=-2$: rangos 2 y 3, ninguna
- El determinante se anula en $m=1$ y en $m=-2$. ^0
- Para cualquier otro valor: **compatible determinado**. ^1
- Con $m=1$ sustituyes y ves los rangos: **indeterminado**. ^2
- Con $m=-2$ los rangos no coinciden: **incompatible**. ^3
guia: Discute $\;x+y+z=1$, $\;x+my+z=1$, $\;x+y+mz=m$. Su determinante es $(m-1)^2$.
ver: arbol $\det A=(m-1)^2$ > $m\neq1$: rangos 3 y 3, una solución ; $m=1$: hay que mirarlo aparte
paso num: ¿Qué valor de $m$ anula el determinante? | 1 | => Solo ahí $(m-1)^2=0$.
paso: ¿Cómo es el sistema si $m\neq1$? | Compatible determinado => El determinante no es cero: rango 3. | Compatible indeterminado => Tendría rango menor que 3. | Incompatible => Con determinante distinto de cero siempre hay solución.
paso num: Con $m=1$ las tres ecuaciones quedan $x+y+z=1$. ¿Cuál es el rango? | 1 | => Las tres dicen lo mismo.
paso: ¿Cómo es el sistema si $m=1$? | Indeterminado con dos parámetros => $3-1=2$. | Indeterminado con un parámetro => El rango es 1, no 2. | Incompatible => Los rangos coinciden.
fin: Dos casos, dos líneas y una conclusión en cada una.
escribe: Discute según $m$ el sistema $x+y=2$, $x+my=m+1$. | El determinante de los coeficientes es $m-1$ ; Si $m\neq1$: compatible determinado ; Si $m=1$, las dos dicen $x+y=2$ ; En ese caso es compatible indeterminado; nunca es incompatible
* $\det A=m^2-9$. ¿Cuáles son los valores críticos? | $3$ y $-3$ => $m^2=9$ tiene dos soluciones. | Solo $3$ => Falta la negativa. | $9$ => Ahí el determinante vale 72. | $0$ => Ahí vale $-9$.
* Has comprobado que $\det A=0$ para $m=2$. ¿Qué miras ahora? | Los rangos de $A$ y de $A^*$ => Puede ser indeterminado o incompatible. | Nada, es incompatible => Puede tener infinitas soluciones. | Nada, es indeterminado => Puede no tener ninguna.
* ¿Qué línea está bien escrita en un examen? | «Si $m=1$, rg A = 2 y rg A* = 3: incompatible» => Caso, rangos y conclusión. | «Si $m=1$, no tiene solución porque $\det A=0$» => Con determinante 0 podría tener infinitas. | «Si $m=1$, el sistema es incompatible» => Falta justificarlo con los rangos.
num: Para $m=4$ los rangos son 2 y 2, con 3 incógnitas. ¿Cuántos parámetros lleva la solución? | 1 | => $3-2=1$.
num: ¿Para qué valor de $m$ es incompatible el sistema $x+y=1$, $2x+my=5$? | 2 | => Con $m=2$ la izquierda de la segunda es el doble de la primera, pero $2\cdot1\neq5$.
clasifica: Con tres incógnitas, ¿qué tipo es? | Determinado: rangos 3 y 3 ; Indeterminado: rangos 2 y 2, rangos 1 y 1 ; Incompatible: rangos 2 y 3, rangos 1 y 2
? ¿Qué es discutir un sistema? :: Decir cuántas soluciones tiene según el valor del parámetro.
? ¿Cómo se encuentran los valores críticos de un sistema con parámetro? :: Igualando a cero el determinante de los coeficientes.
? Si el parámetro no toma ningún valor crítico, ¿cómo es un sistema de tres ecuaciones con tres incógnitas? :: Compatible determinado: rango 3 en las dos matrices.
? Si $\det A=0$, ¿qué tipos de sistema son posibles? :: Indeterminado o incompatible. Se decide comparando los rangos de $A$ y $A^*$.
! Discutir bien y olvidar resolver el caso que piden después.
! Escribir solo «incompatible», sin los rangos que lo justifican.
> Es uno de los ejercicios más repetidos: discutir según el parámetro y resolver para un valor.

# planteamiento | Plantear problemas
idea: Lo difícil no es resolver: es decidir qué son $x$, $y$, $z$ y traducir cada frase.
## Primero, qué es cada letra
% cadena [search] Lee la pregunta > [tag] Pon nombre a las incógnitas > [languages] Traduce cada frase > [calculator] Resuelve > [message-circle] Responde con palabras
- Empieza por el final: qué te preguntan. Eso suelen ser las incógnitas. ^0
- Escríbelas con su unidad: «$x$ = número de billetes de 5 €». ^1
- Cada frase con un dato es una ecuación. Tres incógnitas, tres frases. ^2
- Y termina con una frase, no con una letra. ^4
## Traducir frase a frase
% frase {Hay 30 billetes:$x+y+z=30$} {que suman 355 €,:$5x+10y+20z=355$} {y hay el doble de 10 que de 5:$y=2x$}
- «Hay 30 billetes»: se suman las cantidades. ^1
- «Suman 355 €»: cada billete por lo que vale. ^2
- «El doble de 10 que de 5»: los de 10 son 2 veces los de 5. ^3
pre: «Hay el triple de adultos que de niños.» ¿Cómo se escribe? | $a=3n$ => Los adultos son más: tres veces los niños. | $3a=n$ => Es la trampa: habría más niños. | $a+3=n$ => El triple multiplica, no suma.
## Expresiones que confunden
% tabla Dice… ; Escribes… / El doble de $x$, menos 3 ; $2x-3$ / Un 20 % más que $x$ ; $1{,}2x$ / Un 20 % menos que $x$ ; $0{,}8x$ / $x$ es el triple que $y$ ; $x=3y$ / Dentro de 5 años ; $x+5$
- «Un 20 % más» es multiplicar por 1,2. ^2
- «Un 20 % menos», por 0,8. ^3
- «$x$ es el triple que $y$»: el grande es $x$. Comprueba con números fáciles. ^4
orden: De las palabras al sistema | Lee la pregunta final > Define las incógnitas con unidades > Una ecuación por frase > Resuelve > Comprueba y responde
guia: En una caja hay 30 billetes de 5, 10 y 20 €. Suman 355 €. Hay el doble de 10 que de 5.
ver: resuelve \text{billetes de 5, 10 y 20} => x+y+z=30 :: los cuentas => 5x+10y+20z=355 :: suman su valor => y=2x :: el doble de 10 que de 5 => x=7,\;y=14,\;z=9 ^0
paso: ¿Qué representa $x$? | El número de billetes de 5 € => Y así $y$, $z$ con los otros. | El valor de un billete => Ya lo sabes. | El dinero total => Te lo dan: 355 €.
paso: ¿Cómo se escribe «suman 355 €»? | $5x+10y+20z=355$ => Cantidad por valor. | $x+y+z=355$ => Eso cuenta billetes, y son 30. | $35(x+y+z)=355$ => No valen todos lo mismo.
paso: ¿Cómo se escribe «el doble de 10 que de 5»? | $y=2x$ => Si hay 1 de 5, hay 2 de 10. | $x=2y$ => Está al revés: prueba con $x=1$. | $y=x+2$ => Es el doble, no dos más.
paso num: Sustituye y resuelve. ¿Cuántos billetes de 5 € hay? | 7 | => Con $y=2x$ y $z=30-3x$: $5x+20x+600-60x=355$, así que $35x=245$.
fin: 7 de 5 €, 14 de 10 € y 9 de 20 €. Cuadra: $35+140+180=355$.
escribe: Tres entradas de adulto y dos de niño cuestan 38 €. Una de adulto y cuatro de niño, 26 €. Halla cada precio. | Defines: $x$, precio de adulto; $y$, precio de niño ; $3x+2y=38$ y $x+4y=26$ ; $x=10$ e $y=4$ ; Contestas con una frase y sus unidades, y compruebas
num: Un abrigo de 80 € sube un 25 %. ¿Cuánto cuesta ahora? | 100 | € => $80\cdot1{,}25=100$.
* Un precio sube un 10 % y luego baja un 10 %. ¿Cómo queda? | Un 1 % más barato => $1{,}1\cdot0{,}9=0{,}99$. | Igual que al principio => El segundo 10 % es de una cantidad mayor. | Un 1 % más caro => 0,99 es menos que 1.
* «Ana tiene 5 años más que Luis». Ana es $a$ y Luis es $l$. ¿Qué ecuación es? | $a=l+5$ => La mayor es Ana. | $l=a+5$ => Así Luis sería mayor. | $a+l=5$ => Eso es la suma de edades.
* La edad de un padre era hace 10 años el triple que la de su hijo. ¿Qué ecuación es? | $p-10=3(h-10)$ => Hace 10 años, los dos tenían 10 menos. | $p-10=3h$ => Al hijo también se le restan 10. | $p=3h-10$ => El 10 se le resta a cada edad.
num: Entre gallinas y conejos hay 10 cabezas y 28 patas. ¿Cuántos conejos hay? | 4 | => $g+c=10$ y $2g+4c=28$. Con diez gallinas habría 20 patas: sobran 8, dos por cada conejo.
? ¿Qué es lo primero que se escribe al plantear un problema? :: Qué representa cada incógnita y en qué unidad.
? ¿Por qué número se multiplica para subir un 20 %? :: Por 1,2.
? ¿Por qué número se multiplica para bajar un 20 %? :: Por 0,8.
? Un problema tiene tres incógnitas. ¿Cuántas ecuaciones necesitas para una solución única? :: Tres, y que ninguna repita a las otras.
! Responder «$x=7$» sin decir qué es $x$.
! Escribir «el doble» en el lado equivocado. Se comprueba con un número fácil.
> Un problema de precios, mezclas o edades que lleva a tres ecuaciones.

# pl | Programación lineal
idea: Dibujas todo lo que está permitido, y el mejor resultado está en una esquina.
## Una restricción es medio plano
% graf 0 9 0 9 | f y = 6-x en 0 6 :: La recta $x+y=6$ parte el plano en dos | area 0 6 cumplen $x+y\le6$ | p 1 1 :: Prueba el (0, 0): $0\le6$ es verdad, ese es el lado
- «Como máximo 6 en total» es $x+y\leq6$. Dibuja la recta. ^0
- Uno de los dos lados cumple la condición y el otro no. ^1
- Para saber cuál, prueba con un punto fácil: el $(0,0)$. ^2
## La región permitida
% region 0 8 0 8 | x>=0 & y>=0 :: Las cantidades no son negativas | x+y<=6 :: Como máximo 6 en total | x<=4 :: Como máximo 4 de $x$ | vertices :: Las esquinas de la región
- Cada restricción recorta un trozo. ^1
- Lo que queda después de todas es la **región factible**. ^3
- Sus esquinas son los **vértices**. Se hallan cruzando las rectas de dos en dos. ^4
## Dónde está el mejor punto
% region 0 8 0 8 | x>=0 & y>=0 & x+y<=6 & x<=4 :: La región | z 3 2 :: La recta $3x+2y=z$ se desliza hasta el último vértice que toca
- Quieres que $z=3x+2y$ sea lo más grande posible. ^1
- Desliza esa recta por la región: $z$ va creciendo. ^2
- Lo último que toca es una **esquina**. Por eso basta con probar los vértices. ^2
pre: Pruebas el coste en los cuatro vértices: 12, 30, 25 y 8. Quieres gastar lo mínimo. ¿Cuál es la respuesta? | El punto donde vale 8 => El mínimo también está en una esquina. | El punto donde vale 30 => Ese es el máximo. | Un punto del interior => Dentro nunca se mejora una esquina.
## La tabla de vértices
% dib 100 56 | linea 12 46 62 46 gris & linea 12 46 12 3 gris & poli cielo 12,46 44,46 44,33.4 12,8.2 & bola a 12 46 1.8 azul & bola b 44 46 1.8 azul & bola c 44 33.4 1.8 azul & bola d 12 8.2 1.8 azul & t 66 46 $x$ & t 17 4 $y$ & t 78 8 $z=3x+2y$ :: La región y sus cuatro vértices | t 20 42 (0, 0) & t 52 50.5 (4, 0) & t 78 18 (0, 0): sale 0 & t 78 25 (4, 0): sale 12 :: Sustituye uno a uno | t 54 31 (4, 2) & tinte c rojo & crece c 3 & T 78 33 (4, 2): sale 16 :: $3\cdot4+2\cdot2=16$ | t 22 8.2 (0, 6) & t 78 41 (0, 6): sale 12 :: El mayor: 16, con $x=4$ e $y=2$
- Los candidatos son las esquinas. ^0
- Sustituye cada vértice en la función. ^1
- El mayor es el máximo. ^2
- El menor, el mínimo. Si dos vértices vecinos empatan, vale todo el lado que los une. ^3
## Las palabras clave
% compara [arrow-up] Se escribe $\geq$: al menos ; como mínimo ; no menos de | [arrow-down] Se escribe $\leq$: como máximo ; a lo sumo ; no más de
- «Al menos» pide de esa cantidad para arriba. ^1
- «Como máximo», de ahí para abajo. ^2
- Y no olvides $x\geq0$, $y\geq0$. ^3
guia: Un taller hace $x$ mesas e $y$ sillas al día. Condiciones: $x+y\leq8$ y $2x+y\leq10$. Gana 30 € por mesa y 20 € por silla.
ver: region 0 10 0 11 | x>=0 & y>=0 | x+y<=8 | 2x+y<=10 | vertices | z 30 20 ^2
paso: ¿Qué función hay que hacer máxima? | $30x+20y$ => Lo que gana con cada una. | $x+y$ => Eso cuenta muebles. | $2x+y$ => Eso es una condición.
paso num: Las rectas $x+y=8$ y $2x+y=10$ se cortan. ¿Cuánto vale $x$ ahí? | 2 | => Restando una de otra: $x=2$, y entonces $y=6$.
paso num: ¿Cuánto gana en el vértice (2, 6)? | 180 | € => $30\cdot2+20\cdot6=180$.
paso: En (0, 8) gana 160 € y en (5, 0), 150 €. ¿Qué respondes? | 2 mesas y 6 sillas: 180 € => Cantidades y valor, con palabras. | 0 mesas y 8 sillas: 160 € => Se puede ganar más. | 5 mesas y 0 sillas: 150 € => Es el peor de los tres.
fin: Vértices, tabla y frase final.
escribe: Maximiza $z=3x+2y$ con $x+y\leq6$, $x\leq4$, $x\geq0$, $y\geq0$. | Dibujas la región: vértices $(0,0)$, $(4,0)$, $(4,2)$ y $(0,6)$ ; Evalúas $z$: 0, 12, 16 y 12 ; Máximo 16 en $(4,2)$ ; Justificas que el óptimo está en un vértice
* «Al menos 10 coches». ¿Cómo se escribe? | $x\geq10$ => De 10 para arriba. | $x\leq10$ => Eso es «como máximo 10». | $x=10$ => Pueden ser más.
* La región permitida es un polígono. ¿Dónde está el máximo de una función lineal? | En un vértice => O en todo un lado, si dos empatan. | En el centro => Siempre se puede mejorar yendo hacia un borde. | En el (0, 0) => Solo por casualidad.
* La función vale lo mismo, y es máxima, en dos vértices vecinos. ¿Dónde está el máximo? | En todo el lado que los une => Hay infinitas soluciones. | Solo en el primero => El otro da lo mismo. | En ninguno => Los dos valen.
* ¿Cómo sabes qué lado de una recta cumple la condición? | Probando un punto, como el (0, 0) => Si cumple, es su lado. | Cogiendo el que queda debajo => Depende del signo. | Cogiendo el que tiene más puntos => Los dos son infinitos.
num: Los vértices de la región son $(0,0)$, $(4,0)$, $(3,2)$ y $(0,3)$. ¿Cuánto vale el máximo de $z=2x+3y$? | 12 | => En los vértices sale 0, 8, 12 y 9.
? ¿Qué es la región factible? :: El conjunto de puntos que cumplen todas las restricciones a la vez.
? ¿Dónde se alcanza el óptimo en programación lineal? :: En un vértice de la región factible, o en todo un lado si dos vértices vecinos empatan.
? ¿Cómo se escribe «como máximo 20» con una inecuación? :: $x\leq20$.
? ¿Cómo se escribe «al menos 20» con una inecuación? :: $x\geq20$.
? En programación lineal, ¿puede no haber máximo? :: Sí, si la región no está acotada y la función crece hacia el lado abierto.
! Dar el vértice sin el valor, o el valor sin el vértice.
! Olvidar que las cantidades no pueden ser negativas.
> Un problema completo con enunciado: región dibujada, vértices, óptimo y respuesta con unidades.

# estrategia-alg | Estrategia: Álgebra
idea: Reconocer el tipo de ejercicio en diez segundos vale más que calcular deprisa.
## Qué te están pidiendo
% tabla Si lees… ; Haz… / «según los valores de» ; Discusión: determinante y rangos / «halla $X$ tal que» ; Despejar, con cuidado del lado / «calcula $A^{2027}$» ; Buscar el patrón / «plantea y resuelve» ; Definir incógnitas primero
- Antes de calcular, busca la frase que te dice el tipo. ^0
- Un parámetro casi siempre es una discusión. ^1
- Una $X$ mayúscula, una ecuación matricial. ^2
- Un exponente enorme, un patrón. ^3
- Y si hay una historia, lo primero son las incógnitas. ^4
## Comprobar en segundos
% cadena [rotate-ccw] La inversa: $A\cdot A^{-1}=I$ > [list-checks] El sistema: sustituye en las tres > [dices] El parámetro: prueba un valor fácil
- Multiplica la matriz por su inversa. Tiene que dar $I$. ^0
- Sustituye la solución en **las tres** ecuaciones, no solo en una. ^1
- Si hay parámetro, prueba con un valor sencillo. ^2
pre: Tu solución cumple las dos primeras ecuaciones y falla en la tercera. ¿Qué sabes? | Que está mal => Tiene que cumplir las tres. | Que casi está bien => Una solución cumple todas o no lo es. | Que el sistema no tiene solución => Puede tenerla: es tu cuenta la que falla.
## Puntuar aunque te atasques
% balanza [check] Suma puntos: Escribir los pasos ; Hacer el apartado b) solo ; Decir el método (2) | [x] No suma: Solo el resultado ; Dejarlo en blanco
- Los apartados casi siempre se pueden separar. Si no sale el a), haz el b). ^3
- Los pasos se corrigen, aunque la cuenta final falle. ^5
orden: Los minutos del ejercicio | Leer todos los apartados > Hacer el que sabes > Escribir la conclusión > Comprobar > Pasar al difícil
guia: Apartado a) «Discute el sistema según $m$». Apartado b) «Resuélvelo para $m=2$».
paso: No te sale el a). ¿Qué haces? | Pasar al b) y resolverlo => Sustituyes $m=2$: no necesitas el a). | Dejar el ejercicio entero => Regalas el b). | Inventar los rangos del a) => No puntúa.
paso: ¿Qué escribes en cada caso del a)? | Los rangos y el tipo de sistema => Es lo que se corrige. | Solo el tipo de sistema => Falta la justificación. | Solo el valor del determinante => No basta en los casos críticos.
fin: Separar apartados salva puntos.
escribe: $A$ es cuadrada y cumple $A^2=3A-2I$. Demuestra que tiene inversa y halla $A^{-1}$. | Pasas todo a un lado: $3A-A^2=2I$ ; Sacas factor común: $A(3I-A)=2I$ ; $A^{-1}=\frac12(3I-A)$ ; No hace falta conocer los números de $A$
* ¿Cuál es la forma más rápida de comprobar una inversa? | Multiplicarla por la original => Tiene que dar $I$. | Repetir los adjuntos => Repetirías el mismo fallo. | Mirar si los números son bonitos => No prueba nada.
* El enunciado dice «calcula $A^{100}$». ¿Por dónde empiezas? | Por $A^2$ y $A^3$ => Para ver el patrón. | Por el determinante => No dice cómo es la potencia. | Por la inversa => No hace falta.
* El enunciado dice «según los valores de $k$». ¿Qué tipo de ejercicio es? | Una discusión => Determinante, valores críticos y rangos. | Una ecuación matricial => Ahí aparece una $X$. | Un problema de planteamiento => Ahí hay una historia.
* Has hallado $x$, $y$ y $z$ en un sistema. ¿Cómo compruebas el resultado? | Sustituyendo los tres en todas las ecuaciones => Si falla una sola, hay un error. | Sustituyendo los tres en una ecuación cualquiera => Las otras podrían fallar. | Calculando otra vez el determinante de $A$ => Eso dice si hay solución única, no cuál es.
num: $A$ es $3\times3$ y $\det A=2$. ¿Cuánto vale $\det(2A)$? | 16 | => Se multiplican por 2 las tres filas: $2^3\cdot2$.
? ¿Cómo se comprueba la solución de un sistema? :: Sustituyéndola en todas las ecuaciones, no solo en una.
? En álgebra, ¿qué pide un enunciado que dice «según los valores de»? :: Una discusión: determinante, valores críticos y rangos.
? Si en el examen no te sale el primer apartado de un ejercicio, ¿qué haces? :: Intentar los siguientes: casi siempre se pueden hacer por separado.
! Dar solo el resultado final: sin pasos no se puede puntuar en parte.
> Un repaso de tipos de ejercicio, para el día antes.
`).forEach(t => { window.SESIONES[t.id] = t; });
