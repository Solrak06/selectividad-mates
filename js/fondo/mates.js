FONDO('mates', String.raw`
# matrices
## Qué es una matriz
La dirección se lee siempre igual: primero la fila, después la columna. Si tiene las mismas filas que columnas es **cuadrada**, y su diagonal principal son las casillas $a_{11}$, $a_{22}$, $a_{33}$.
ej: En $\begin{pmatrix}7&0\\-1&4\end{pmatrix}$, $a_{21}=-1$ y $a_{12}=0$. No son la misma casilla.
## Sumar y restar
Si los tamaños no coinciden, la suma no existe: no es que valga 0, es que no se puede hacer. Lo demás es como con números: el orden da igual y puedes agrupar como quieras.
ej: $\begin{pmatrix}1&5\\2&0\end{pmatrix}-\begin{pmatrix}4&1\\2&3\end{pmatrix}=\begin{pmatrix}-3&4\\0&-3\end{pmatrix}$.
## Multiplicar por un número y girar
Trasponer dos veces te devuelve la matriz del principio. Al trasponer un producto se cambia el orden: $(AB)^t=B^tA^t$. Si $A^t=A$, la matriz es **simétrica**: se ve igual a los dos lados de la diagonal.
ej: La traspuesta de $\begin{pmatrix}1&2&3\end{pmatrix}$, que es $1\times3$, es una columna de tres números, $3\times1$.
## Multiplicar dos matrices
Cada casilla lleva su propia cuenta: la de la fila 2 y la columna 1 usa solo la fila 2 de la primera matriz y la columna 1 de la segunda. Señala las dos con los dedos y no te perderás.
ej: Fila $(2,3)$ por columna $(4,-1)$: $2\cdot4+3\cdot(-1)=5$. Ese 5 es una sola casilla.
## ¿Se pueden multiplicar?
Que $AB$ exista no quiere decir que exista $BA$. Solo con matrices cuadradas del mismo tamaño puedes hacer siempre los dos productos y salen del mismo tamaño.
ej: Una $2\times3$ por una $3\times4$ da una $2\times4$. Al revés no se puede: 4 y 2 no coinciden.
## El orden importa
Cuando sí sale lo mismo se dice que las matrices **conmutan**. Pasa siempre con la identidad y con la inversa: $AI=IA$ y $AA^{-1}=A^{-1}A$. Fuera de esos casos, no lo des por hecho.
ej: Con $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ y $B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$, $AB=\begin{pmatrix}2&1\\1&1\end{pmatrix}$ y $BA=\begin{pmatrix}1&1\\1&2\end{pmatrix}$.

# potencias
## Qué es elevar una matriz
No se eleva cada casilla por su cuenta: es un producto, fila por columna. Solo se pueden elevar matrices cuadradas, porque las columnas de una tienen que encajar con las filas de la otra.
ej: Con $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, $A^2=\begin{pmatrix}1&2\\0&1\end{pmatrix}$. Casilla a casilla habría salido otra vez $A$.
## Patrón 1: una casilla que crece
Apunta qué casillas se quedan quietas y cuál se mueve. La que se mueve suele ser una cuenta sencilla con $n$: $2n$, $3n$, $n+1$. Comprueba tu fórmula con $n=1$, que tiene que dar $A$.
ej: Si la casilla vale 5, 10 y 15 en las tres primeras potencias, en $A^{20}$ vale $5\cdot20=100$.
## Patrón 2: da vueltas
La pista es que aparezca $I$ o $-I$ en las primeras potencias. Desde ahí todo se repite, y un exponente enorme se cambia por el resto de la división.
ej: Si $A^3=I$, para $A^{100}$ divide: $100=3\cdot33+1$. El resto es 1, así que $A^{100}=A$.
## Patrón 3: sale un múltiplo de ella misma
Pasa con matrices de filas repetidas o proporcionales. Si $A^2=kA$, entonces $A^n=k^{n-1}A$. El exponente es uno menos porque la primera $A$ no ha multiplicado a nadie.
ej: La matriz $2\times2$ llena de unos cumple $A^2=2A$. Entonces $A^6=2^5A=32A$.
## Demostrar que el patrón es verdad
Ver que funciona con tres casos no demuestra que funcione siempre. La inducción tiene dos partes: comprobar el primer caso y ver que cada uno obliga al siguiente. Escribe las dos.
ej: Si $A^n=\begin{pmatrix}1&2n\\0&1\end{pmatrix}$, al multiplicar por $\begin{pmatrix}1&2\\0&1\end{pmatrix}$ la casilla pasa a $2n+2=2(n+1)$.

# determinantes
## Qué mide
El signo también dice algo: si sale negativo, la figura ha quedado del revés, como en un espejo. Cuánto se ha estirado lo dice el número sin el signo.
ej: $\begin{pmatrix}2&0\\0&3\end{pmatrix}$ dobla el ancho y triplica el alto: el cuadrado de área 1 pasa a tener área 6.
## Orden 2
Es la cuenta que más vas a repetir: está dentro de los adjuntos y del producto vectorial. Vigila el doble signo cuando la diagonal que sube lleva un negativo.
ej: $\begin{vmatrix}3&-2\\4&5\end{vmatrix}=15-(-8)=23$.
## Orden 3: Sarrus
Solo sirve para $3\times3$. Si una fila o una columna tiene dos ceros, es más rápido desarrollar por ella: queda un solo determinante de orden 2.
ej: Si la primera fila es $(2,0,0)$, el determinante es 2 por el $2\times2$ que queda al tapar la primera fila y la primera columna.
## Trucos que ahorran cuentas
El que más se usa es sumarle a una fila un múltiplo de otra: no cambia el resultado y deja ceros. Si ves dos filas iguales o proporcionales, el determinante es 0 sin hacer cuentas.
ej: $\begin{vmatrix}1&2\\3&6\end{vmatrix}=0$: la segunda fila es el triple de la primera.
## Productos y múltiplos
Sirven para contestar sin conocer la matriz: te dan $|A|$ y piden el de una expresión. Ojo: el determinante de una suma **no** es la suma de los determinantes.
ej: Si $A$ es de orden 3 y $|A|=2$, entonces $|2A|=2^3\cdot2=16$ y $|A^{-1}|=\frac12$.

# inversa
## Qué hace la inversa
Es como el botón de deshacer. Las matrices no se dividen: donde con números dividirías entre $A$, aquí multiplicas por $A^{-1}$.
ej: Si $A$ triplica el ancho y dobla el alto, $A^{-1}$ los divide entre 3 y entre 2: $\begin{pmatrix}\frac13&0\\0&\frac12\end{pmatrix}$.
## Cuándo no existe
Si preguntan para qué valores de $m$ tiene inversa, no calcules ninguna: haz el determinante, iguálalo a 0 y quita esos valores. Los demás sirven todos.
ej: $\begin{pmatrix}m&2\\3&1\end{pmatrix}$ tiene determinante $m-6$. Tiene inversa para todo $m\neq6$.
## Orden 2: el atajo
Es el método de los adjuntos, ya hecho. Si el determinante no es 1, deja la fracción fuera de la matriz: se ve más limpio y evita errores al operar después.
ej: $A=\begin{pmatrix}3&1\\4&2\end{pmatrix}$, con $|A|=2$: $A^{-1}=\frac12\begin{pmatrix}2&-1\\-4&3\end{pmatrix}$.
## Orden 3: adjuntos
Son nueve determinantes pequeños, y casi todos los fallos son de signo o de olvidar la traspuesta. Escribe el tablero de signos al lado antes de empezar. También puedes trasponer al principio: da lo mismo.
ej: El adjunto de la casilla $a_{23}$ lleva signo menos, porque $2+3=5$ es impar.
## Comprobar siempre
Con mirar una fila ya cazas casi todos los errores. Si algo no cuadra, revisa primero los signos de los adjuntos y después el determinante.
ej: $\begin{pmatrix}2&1\\5&3\end{pmatrix}\begin{pmatrix}3&-1\\-5&2\end{pmatrix}=\begin{pmatrix}1&0\\0&1\end{pmatrix}$. Está bien.

# ecmatriciales
## Despejar una X
Nunca escribas $\frac BA$: no dice por qué lado multiplicas. Y antes de usar $A^{-1}$, comprueba que $|A|\neq0$ y escríbelo.
ej: En $AX+C=B$ primero restas, $AX=B-C$, y después despejas: $X=A^{-1}(B-C)$.
## Si la A está al otro lado
Cuando la $X$ está en medio, $AXB=C$, se quita cada una por su lado: $X=A^{-1}CB^{-1}$. El orden de las letras no se cambia nunca.
ej: Si de $XA=B$ escribes $X=A^{-1}B$, casi siempre saldrá otra matriz. Se nota al multiplicar $X\cdot A$: no da $B$.
## La X repetida
El factor común sale por el lado en el que está la $X$. Si unas la llevan a la derecha y otras a la izquierda, no se puede sacar: toca ponerle letras a $X$.
ej: $AX+3X=B$ se convierte en $(A+3I)X=B$, y $X=(A+3I)^{-1}B$.
## ¿Y si no hay inversa?
Ponle letras a $X$, multiplica e iguala casilla con casilla. Es lo mismo que se hace para hallar todas las matrices que conmutan con una dada.
ej: Con $A=\begin{pmatrix}1&1\\1&1\end{pmatrix}$, $AX=\begin{pmatrix}2\\2\end{pmatrix}$ da $x+y=2$ dos veces: infinitas soluciones.

# rango
## Filas que sobran
El rango contado por filas y contado por columnas es el mismo número. Por eso una matriz $2\times5$ tiene como mucho rango 2, por muchas columnas que tenga.
ej: $(1,2)$, $(3,6)$ y $(0,1)$: la segunda es el triple de la primera. El rango es 2.
## Lo que se ve en el espacio
Rango 1 es una recta, rango 2 un plano y rango 3 todo el espacio. El determinante dice lo mismo: si es 0, la caja que forman las tres flechas no tiene volumen.
ej: $(1,0,0)$, $(0,1,0)$ y $(2,5,0)$ están las tres en el suelo. Son tres, pero el rango es 2.
## Calcularlo con Gauss
Puedes cambiar filas de sitio, multiplicarlas por un número que no sea 0 y sumarle a una un múltiplo de otra. Nada de eso cambia el rango.
ej: Con $(1,2,3)$ y $(2,5,7)$, a la segunda le restas dos veces la primera: queda $(0,1,1)$. Rango 2.
## Calcularlo con determinantes
Es el método cómodo cuando hay un parámetro. El rango es el tamaño del mayor determinante que no vale 0. Para bajar un escalón tienen que valer 0 **todos** los de ese tamaño.
ej: Si $|A|=m-4$, para $m\neq4$ el rango es 3. Con $m=4$, sustituye y busca un $2\times2$ que no valga 0.

# sistemas
## Cada ecuación es un plano
Con dos incógnitas pasa lo mismo en el papel: cada ecuación es una recta y la solución es el punto donde se cortan. Con tres, el dibujo es en el espacio.
ej: $x+y=5$ y $x-y=1$ son dos rectas que se cortan en $(3,2)$. Esa es la solución.
## Cuando hay infinitas
Infinitas no quiere decir cualquiera. Las soluciones son los puntos de una recta, o de un plano, y se escriben con parámetros, uno para la recta y dos para el plano: esas letras quedan libres y las demás dependen de ellas.
ej: $x+y+z=3$ y $z=1$ tienen infinitas soluciones: $(t,\;2-t,\;1)$ para cualquier $t$.
## Cuando no hay ninguna
En las cuentas se nota porque sale algo imposible, como $0=5$. También pasa con dos planos paralelos: ya no importa dónde esté el tercero.
ej: $x+y+z=1$ y $x+y+z=4$ son paralelos: no hay tres números que sumen 1 y 4 a la vez.
## Resolver con Gauss
Elige como primera fila la que empiece por 1: las cuentas salen sin fracciones. Escribe al lado qué operación haces, por ejemplo $F_2-2F_1$, para poder repasarla.
ej: Si la última fila queda $0\;\;0\;\;4\;|\;8$, entonces $4z=8$ y $z=2$. Con eso subes a la segunda.
## Rouché-Frobenius: contar rangos
El rango de la ampliada nunca es menor que el de $A$, y como mucho es uno más. Los nombres: **determinado**, una solución; **indeterminado**, infinitas; **incompatible**, ninguna.
ej: Tres incógnitas y los dos rangos valen 2: compatible indeterminado, con $3-2=1$ letra libre.

# discusion
## Qué cambia el parámetro
El parámetro no es una incógnita: no se resuelve, se estudia. La respuesta no es un número, sino una lista de casos.
ej: En $mx=4$, si $m\neq0$ hay una solución, $x=\frac4m$. Si $m=0$ queda $0=4$ y no hay ninguna.
## Los cuatro pasos
En el caso general no hace falta mirar la ampliada: si $A$ ya tiene rango 3, la ampliada también. En los críticos sí: sustituye y busca un determinante que use la última columna.
ej: Si $|A|=(m-1)(m-3)$ hay tres casos: $m$ distinto de 1 y de 3, $m=1$ y $m=3$.
## Un ejemplo entero
Deja una línea para cada caso aunque te parezca repetitivo: ahí es donde se ven los dos rangos y el nombre. Si después piden resolver, te dirán para qué valor.
ej: Una línea completa: «Si $m=1$, $\text{rg}(A)=\text{rg}(A^*)=2$, menor que 3: compatible indeterminado».

# planteamiento
## Primero, qué es cada letra
Una letra es siempre una cantidad: «$x$ = café» no vale, «$x$ = kilos de café» sí. Si no sabes qué elegir, ponle una letra a cada cosa que pide la pregunta del final.
ej: «¿Cuántas entradas de cada tipo se vendieron?» $x$, $y$, $z$ son números de entradas, no euros.
## Traducir frase a frase
No mezcles cantidades con dinero en la misma ecuación: una suma cosas y la otra, euros. Si todos los términos llevan la misma unidad, la ecuación tiene sentido.
ej: «Con 4 cafés y 2 zumos pagué 10 €» es $4c+2z=10$, donde $c$ y $z$ son precios.
## Expresiones que confunden
Prueba con números que cumplan la frase y mira si la ecuación también los cumple. Los porcentajes se escriben multiplicando: subir un 5 % es por 1,05, y pagar con un 30 % de descuento, por 0,7.
ej: «A tiene 5 años más que B»: con 20 y 15, $a=b+5$ se cumple y $a+5=b$ no.

# pl
## Una restricción es medio plano
Si el $(0,0)$ está justo sobre la recta, prueba con otro punto, como el $(1,0)$. Cuando el signo lleva el igual, la recta también forma parte de la región.
ej: En $2x+y\geq4$, el $(0,0)$ da $0\geq4$, que es falso. La región está al otro lado.
## La región permitida
Los vértices que cuentan son los que cumplen **todas** las restricciones. Dos rectas pueden cortarse en un punto que otra condición deja fuera: ese no es un vértice.
ej: $x+y=6$ y $x=2$ se cortan en $(2,4)$. Si además $y\leq3$, ese punto queda fuera.
## Dónde está el mejor punto
La recta no cambia de inclinación, solo se desplaza: por eso lo último que toca es una punta. Si la región está abierta por un lado, puede que no haya máximo: se mira en el dibujo.
ej: Con $z=3x+2y$, el vértice $(4,0)$ da 12 y el $(2,4)$ da 14. Gana el segundo.
## La tabla de vértices
La tabla es la forma de justificar la respuesta: el vértice, la cuenta y el valor. Al final di el punto y también cuánto vale la función, con sus unidades.
ej: Con $z=4x+4y$, $(0,5)$ y $(5,0)$ dan 20. Si es el máximo, también vale $(1,4)$ y todo el segmento que los une.
## Las palabras clave
Cambia la frase por una con «mayor» o «menor» antes de escribir el signo. «No más de» y «a lo sumo» son $\leq$; «no menos de» y «como mínimo», $\geq$.
ej: «Por cada camisa, al menos dos pantalones»: $p\geq2c$. Con 3 camisas, 6 pantalones o más.

# estrategia-alg
## Qué te están pidiendo
Lee el ejercicio entero antes de empezar. El apartado b) suele usar lo del a), y muchas veces te dice qué camino esperan.
ej: «Estudie según los valores de $a$ y resuelva para $a=2$»: primero la discusión, después un sistema con números.
## Comprobar en segundos
Hazlo en un lado de la hoja. Si no cuadra, empieza a buscar por el último paso que hiciste deprisa: casi siempre es un signo.
ej: Te sale $(1,2,0)$ y una ecuación es $2x+y-z=4$: $2+2-0=4$. Cumple. Falta mirar las otras dos.
## Puntuar aunque te atasques
Si el b) necesita un resultado que no te ha salido, ponle un nombre, dilo y sigue con él. El planteamiento queda escrito aunque falte la cuenta.
ej: «No he podido hallar $A^{-1}$. La llamo $M$: entonces $X=M\cdot B$».

# funciones
## Entra x, sale y
La prueba rápida es pasar una línea vertical por el dibujo: si en algún sitio lo corta dos veces, no es una función. Una circunferencia no lo es.
ej: Con $f(x)=x^2-1$, $f(3)=8$ y $f(-3)=8$. Dos $x$ pueden dar la misma altura; una $x$ no puede dar dos.
## El dominio: qué se puede meter
Si hay varias condiciones a la vez, tienen que cumplirse todas. Una raíz en el denominador junta dos: lo de dentro tiene que ser mayor que 0, sin el igual.
ej: En $\frac{1}{\sqrt{x-3}}$ hace falta $x-3>0$: el dominio es $(3,+\infty)$.
## Verlo en la gráfica
El dominio se lee de lado a lado, en el eje $x$: qué números tienen algo de dibujo encima o debajo. El recorrido se lee de abajo arriba, en el eje $y$.
ej: $\ln(x-2)$ empieza pegada al muro $x=2$ y sigue hacia la derecha. Su dominio es $(2,+\infty)$.
## Mover una gráfica
Lo de fuera cambia las alturas y hace lo que parece. Lo de dentro cambia la $x$ y hace lo contrario de lo que parece. Multiplicar fuera por un número mayor que 1 la estira hacia arriba.
ej: $(x+3)^2-1$ es la parábola $x^2$ llevada 3 a la izquierda y 1 hacia abajo. Vértice en $(-3,-1)$.
## Una detrás de otra: composición
Escribe la de fuera con un hueco en lugar de la $x$ y mete la otra entera dentro, entre paréntesis. Así no se te olvida ninguna $x$.
ej: Si $f(x)=x^2+1$ y $g(x)=3x$, entonces $f(g(x))=(3x)^2+1=9x^2+1$.
## La inversa deshace
Escribe $y=f(x)$, despeja la $x$ y cambia los nombres. Solo existe si cada altura sale de una única $x$. No la confundas con $\frac{1}{f(x)}$.
ej: De $y=2x+6$ sale $x=\frac{y-6}{2}$. La inversa es $f^{-1}(x)=\frac{x-6}{2}$.

# limites
## Acercarse sin llegar
El límite no pregunta cuánto vale la función en el punto, sino hacia dónde va. Por eso puede existir aunque la función no esté definida ahí, o aunque valga otra cosa.
ej: Cerca de $x=2$ una función vale 4,9, 4,99 y 4,999. El límite es 5, valga lo que valga $f(2)$.
## Si los lados no coinciden
Los laterales se escriben con un signo: $2^-$ es por la izquierda y $2^+$, por la derecha. Hacen falta en las funciones a trozos y cuando se divide entre algo que tiende a 0.
ej: $\frac{|x|}{x}$ vale $-1$ a la izquierda de 0 y 1 a la derecha. En 0 no tiene límite.
## Primero, sustituye
Las formas que no dicen nada todavía son, entre otras, $\frac00$, $\frac\infty\infty$, $\infty-\infty$ y $1^\infty$. Si no te sale una de esas, ya has terminado.
ej: $\lim_{x\to2}\frac{x+1}{x^2}=\frac34$: se sustituye y ya está. Usar aquí L'Hôpital daría otro número, y estaría mal.
## Cuando sale 0/0
Si un polinomio se anula en $a$, se puede dividir entre $(x-a)$. Si hay raíces, el truco es multiplicar arriba y abajo por la misma expresión con el signo de en medio cambiado.
ej: $\frac{x^2-9}{x-3}=\frac{(x-3)(x+3)}{x-3}=x+3$. Cuando $x\to3$, el límite es 6.
## El atajo: L'Hôpital
Escribe qué forma sale antes de usarlo: es la condición, y sin ella no vale. Si sale $0\cdot\infty$, pasa uno de los dos al denominador y tendrás un cociente.
ej: $\lim_{x\to0}\frac{\operatorname{sen}3x}{x}$ es $\frac00$. Derivando arriba y abajo, $\frac{3\cos3x}{1}\to3$.
## Quién gana en el infinito
El orden es siempre el mismo: logaritmo, potencias, exponencial. Da igual el exponente: $e^x$ acaba ganando a $x^{100}$, aunque tarde.
ej: $\frac{x^3}{e^x}\to0$ cuando $x\to+\infty$, porque la exponencial está abajo. En cambio, $\frac{x}{\ln x}\to+\infty$.
## Cocientes de polinomios
Muy lejos solo cuenta el término de mayor grado: los demás se quedan pequeños a su lado. Si sale infinito, el signo lo ponen esos dos términos.
ej: Cuando $x\to+\infty$: $\frac{6x^2-x}{2x^2+5}\to3$, $\frac{6x}{2x^2+5}\to0$ y $\frac{6x^3}{2x^2+5}\to+\infty$.

# continuidad
## Sin levantar el lápiz
Los polinomios, la exponencial, el seno y el coseno son continuos en todas partes. Los cocientes, las raíces y los logaritmos, en su dominio. Así que solo hay que mirar puntos sueltos.
ej: $\frac{x}{x-4}$ solo puede fallar en $x=4$. En todo lo demás es continua, y basta con decirlo.
## Tres maneras de romperse
Para ponerle nombre, calcula los dos laterales. Iguales y finitos: **evitable**. Finitos y distintos: **de salto finito**. Si alguno es infinito, hay una asíntota vertical.
ej: $\frac{x^2-1}{x-1}$ en $x=1$ es evitable: el límite vale 2. Si defines $f(1)=2$, queda arreglada.
## Funciones a trozos
Comprueba también que cada trozo sea continuo por dentro: un denominador puede anularse en mitad de su trozo. En la unión, escribe los tres valores: los dos laterales y $f(a)$.
ej: Con $x+a$ hasta $x=2$ y $x^2$ después, tiene que cumplirse $2+a=4$: sale $a=2$.

# derivadas
## La pendiente de una curva
La derivada en un punto es un número, y la función derivada te da ese número en cualquier punto. Se lee como una velocidad: cuánto cambia $y$ por cada paso de $x$.
ej: En $y=x^2$, entre 3 y 3,1 la pendiente es $\frac{9{,}61-9}{0{,}1}=6{,}1$. Acercándote más, sale 6.
## Qué cuenta su signo
No confundas la altura con la pendiente: una función puede ser negativa y estar subiendo. El signo de $f$ dice si está sobre el eje; el de $f'$, si sube.
ej: $f(x)=x^2-10$ en $x=1$ vale $-9$, pero $f'(1)=2$: está bajo el eje y sube.
## Las reglas que más usas
Las raíces y algunos cocientes también son potencias: $\sqrt x=x^{1/2}$ y $\frac{1}{x^2}=x^{-2}$. Un número que multiplica se queda; un número que suma desaparece.
ej: La derivada de $5x^3-2x+7$ es $15x^2-2$. La de $\sqrt x$, $\frac{1}{2\sqrt x}$.
## Producto y cociente
Antes de usar la regla del cociente, mira si puedes simplificar. Y si abajo solo hay un número, no hace falta: es multiplicar por una fracción.
ej: $\left(\frac{x}{x+1}\right)'=\frac{1\cdot(x+1)-x\cdot1}{(x+1)^2}=\frac{1}{(x+1)^2}$.
## Una dentro de otra: la cadena
Piensa en una cebolla: derivas la capa de fuera y vas multiplicando por la derivada de cada capa de dentro. Si hay tres capas, hay tres factores.
ej: $\left(e^{x^2}\right)'=e^{x^2}\cdot2x$. Y $\left(\ln(3x+1)\right)'=\frac{3}{3x+1}$.
## La recta tangente
La fórmula es $y-f(a)=f'(a)(x-a)$. La **normal** es la perpendicular, con pendiente $-\frac{1}{f'(a)}$. Si dicen que la tangente es paralela a una recta, tiene su misma pendiente.
ej: $f(x)=x^2$ en $x=3$: punto $(3,9)$ y pendiente 6. La tangente es $y=6x-9$.

# derivabilidad
## Una esquina no tiene pendiente
También falla donde la tangente se pone vertical, porque su pendiente sería infinita. Una función derivable no tiene picos, saltos ni puntos en vertical.
ej: $\sqrt[3]{x}$ es continua en 0, pero su tangente ahí es vertical: en 0 no es derivable.
## Primero continua, después suave
Para las pendientes de cada lado, deriva cada trozo y acércate al punto. Ese atajo solo vale si antes has comprobado que es continua: escribe las dos cosas, en ese orden.
ej: $x^2$ hasta 1 y $2x-1$ después. Las dos valen 1 en $x=1$, y las dos pendientes son 2: es derivable.
## Dos parámetros, dos ecuaciones
Empieza por la ecuación que tenga una sola letra, que suele ser la de las derivadas: la resuelves y metes el resultado en la otra.
ej: $ax^2$ hasta 1 y $4x+b$ después. Pendientes: $2a=4$, así que $a=2$. Se tocan: $2=4+b$, y $b=-2$.
## Un valor absoluto se dobla
Para estudiarla, quita el valor absoluto escribiendo la función a trozos: deja igual lo positivo y cambia de signo lo negativo. Si $f$ solo roza el eje sin cruzarlo, no aparece ningún pico.
ej: $|x^2-4|$ tiene picos en $x=-2$ y en $x=2$. Entre ellos vale $4-x^2$.

# teoremas
## Bolzano: tienes que cruzar
Te dice que hay un corte, no dónde está. Si te dan una ecuación, pásalo todo a un lado y llama $f$ a lo que queda. Después busca un intervalo con signos distintos en los extremos.
ej: $x^3+x-1=0$: $f(0)=-1$ y $f(1)=1$, y es un polinomio. Hay una solución entre 0 y 1.
## Por qué pide que sea continua
Un teorema es un trato: si cumples lo que pide, te asegura lo que promete. Si falla una condición puede pasar cualquier cosa, y no sirve para concluir nada.
ej: La frase que hace falta: «$f$ es continua en $[0,1]$ por ser un polinomio, y $f(0)$ y $f(1)$ tienen distinto signo».
## Rolle: si acabas a la misma altura
Pide tres cosas: continua en el intervalo cerrado, derivable en el abierto y la misma altura en los extremos. Se usa mucho al revés: si $f'$ no se anula nunca, $f$ no puede repetir altura.
ej: $f(x)=x^2-4x$ vale 0 en 0 y en 4. Su derivada, $2x-4$, se anula en $x=2$, entre los dos.
## Valor medio: tu velocidad media
Es Rolle con la recta inclinada: si los extremos están a la misma altura, la pendiente media es 0. La fórmula es $f'(c)=\frac{f(b)-f(a)}{b-a}$.
ej: $f(x)=x^2$ en $[0,4]$: pendiente media $\frac{16}{4}=4$. Con $2c=4$ sale $c=2$.
## Una sola solución
Son dos pasos: Bolzano dice que existe, y el crecimiento, que no hay otra. Si la función siempre baja, sirve igual: tampoco puede cruzar dos veces.
ej: $f(x)=x^3+x-1$ tiene $f'(x)=3x^2+1$, siempre positiva. Su solución entre 0 y 1 es la única.

# monotonia
## La función y su derivada, a la vez
Si te dan la gráfica de $f'$, no busques dónde sube: busca dónde está **por encima del eje**. Ahí es donde sube $f$.
ej: Si $f'$ es positiva hasta $x=3$ y negativa después, $f$ sube hasta 3 y luego baja: máximo en $x=3$.
## La tabla de signos
Añade a la recta los puntos donde la función no existe: el signo puede cambiar al otro lado de una asíntota. Después di dónde crece y dónde decrece, intervalo por intervalo.
ej: $f'(x)=3(x-1)(x+1)$: positiva antes de $-1$, negativa hasta 1 y positiva después. Máximo en $-1$, mínimo en 1.
## Que se anule no basta
$f'(a)=0$ solo dice que la tangente está tumbada. Puede ser una cima, un valle o un descanso en mitad de la cuesta. Lo decide el signo a los dos lados.
ej: $f(x)=(x-2)^3$ tiene $f'(2)=0$, pero $f'$ es positiva a los dos lados: ni máximo ni mínimo.
## El atajo de la segunda derivada
Si $f''(a)$ también vale 0, el atajo no decide: vuelve a la tabla de signos. Y el punto se da con sus dos coordenadas: la altura sale de $f$, no de $f'$.
ej: $f(x)=x^3-3x$: $f'(1)=0$ y $f''(1)=6$, positiva. Mínimo en $(1,-2)$.
## En un intervalo cerrado
Una función continua en un intervalo cerrado siempre tiene un máximo y un mínimo absolutos: es el teorema de Weierstrass. Solo hay que comparar una lista corta de alturas.
ej: $x^2-2x$ en $[0,4]$: $f(0)=0$, $f(1)=-1$ y $f(4)=8$. El máximo está en el borde, en $x=4$.

# curvatura
## Cuenco o montaña
En un cuenco la pendiente va aumentando; en una montaña, disminuye. La recta tangente queda por debajo del cuenco y por encima de la montaña.
ej: $f(x)=x^3$ tiene $f''(x)=6x$: montaña para $x$ negativa y cuenco para $x$ positiva.
## El punto de inflexión
Es donde la curva deja de frenar y empieza a acelerar, o al contrario. En ese punto la tangente atraviesa la curva en vez de quedarse a un lado.
ej: $f(x)=x^3-3x^2$: $f''(x)=6x-6$ se anula y cambia de signo en $x=1$. Inflexión en $(1,-2)$.
## Que se anule no basta
Es lo mismo que pasaba con $f'$ y los extremos: el cero es un candidato, y el cambio de signo lo confirma. Si $f'''(a)$ no es 0, también queda confirmado.
ej: $f''(x)=(x-1)^2$ se anula en 1, pero nunca es negativa: ahí no hay inflexión.
## Leer una gráfica en las otras
Cada vez que derivas, un extremo se convierte en un corte con el eje. Dibújalas una debajo de otra, con la misma escala, y traza líneas verticales.
ej: Si la gráfica de $f'$ tiene un máximo en $x=2$, $f$ tiene una inflexión en $x=2$.

# optimizacion
## Lo que cambia y lo que no
Haz dos o tres casos con números antes de derivar: te dicen por dónde anda la respuesta y te sirven para comprobarla después.
ej: Con 100 m de valla, lados de 10 y 40 dan 400 m²; de 20 y 30, 600 m². El mejor está cerca.
## De la historia a la función
Despeja la letra que salga más fácil, sin raíces ni fracciones si puedes. Y apunta entre qué valores tiene sentido: una longitud no puede ser negativa.
ej: Dos números que suman 12 y cuyo producto sea máximo: $y=12-x$, y queda $P(x)=12x-x^2$.
## Encontrar la cima
Si la función es una raíz, puedes hacer máximo lo de dentro: el punto es el mismo y la derivada, más sencilla. Di siempre por qué es un máximo y no un mínimo.
ej: $B(x)=80x-4x^2$: $B'(x)=80-8x=0$ en $x=10$. $B''=-8$, negativa: es un máximo, y vale 400.
## Los clásicos
La lata de volumen fijo con menos chapa, la caja sin tapa, el punto de una curva más cercano a otro. En todos, una fórmula es la que derivas y la otra te sirve para despejar.
ej: «Caja de base cuadrada y 32 dm³ con el mínimo cartón»: lo fijo es $x^2h=32$; lo mínimo, la superficie.

# representacion
## El guion
Cada paso comprueba al anterior: si has hallado un máximo y después no baja, algo está mal. Si la función es par, basta con dibujar la mitad y reflejarla.
ej: $x^3-3x$ corta el eje en 0 y en $\pm\sqrt3$, con máximo en $(-1,2)$ y mínimo en $(1,-2)$. Ya se puede dibujar.
## Asíntotas: rectas a las que te acercas
Que el denominador se anule no basta para que haya vertical: si arriba también se anula, puede ser un agujero. La curva puede cruzar una horizontal; una vertical, nunca.
ej: $\frac{2x+1}{x-3}$: vertical en $x=3$ y horizontal en $y=2$.
## La oblicua
En un cociente de polinomios aparece cuando el grado de arriba es justo uno más que el de abajo. Hay un atajo: divide, y el cociente es la recta.
ej: $\frac{x^2+1}{x}=x+\frac1x$. El segundo trozo se va a 0 y la oblicua es $y=x$.
## Montar el dibujo
Dibuja las asíntotas a trazos y marca los puntos antes de unir nada. Entre dos puntos marcados no puede haber cimas ni valles que no hayas encontrado.
ej: Si a la derecha del muro viene de $+\infty$ y la horizontal es $y=2$, la curva baja desde arriba y acaba pegada a 2.

# integrales
## El camino de vuelta
Derivar tiene reglas para todo; integrar, no. Por eso se trabaja con una tabla corta y buen ojo para reconocer formas. Una suma se integra término a término; un producto, no.
ej: $\int(3x^2+4)\,dx=x^3+4x+C$. Al derivar vuelve a salir $3x^2+4$.
## Por qué aparece la C
Sin la $C$, una integral indefinida está incompleta. En una definida no hace falta, porque se va al restar.
ej: $F'(x)=2x$ y $F(1)=5$: $F(x)=x^2+C$, con $1+C=5$. Entonces $F(x)=x^2+4$.
## La tabla útil
Antes de integrar, escribe las raíces y las fracciones como potencias: $\sqrt x=x^{1/2}$, $\frac{1}{x^3}=x^{-3}$. Con $\frac1x$, el logaritmo lleva valor absoluto: $\ln|x|$.
ej: $\int\sqrt x\,dx=\frac{x^{3/2}}{3/2}+C=\frac23\sqrt{x^3}+C$.
## Cuando lo de dentro tiene su derivada al lado
Es la regla de la cadena al revés. Las tres formas que más salen son $u'\,e^u$, $\frac{u'}{u}$ y $u'\,u^n$. Reconocerlas te ahorra un cambio de variable.
ej: En $\int x\,e^{x^2}dx$ falta un 2: $\frac12\int2x\,e^{x^2}dx=\frac12e^{x^2}+C$.
## Comprobar es gratis
Casi todos los fallos son un signo o un número que falta, y los dos se ven al derivar. Hazlo mentalmente antes de seguir con la cuenta.
ej: ¿$\int\operatorname{sen}x\,dx=\cos x$? Su derivada es $-\operatorname{sen}x$: falta un menos. Es $-\cos x+C$.

# tecnicas-integracion
## Qué método toca
Dos preguntas resuelven casi todo: ¿está la derivada al lado?, ¿es un producto de dos funciones de distinta familia? Mira antes de escribir.
ej: $\int\frac{2x}{x^2+1}dx$ parece de fracciones, pero arriba está la derivada de abajo: $\ln(x^2+1)+C$.
## Por partes
La fórmula es $\int u\,dv=uv-\int v\,du$. Si la integral nueva es más difícil que la primera, has elegido $u$ al revés. Con $x^2e^x$ o $x^2\cos x$ hay que aplicarla dos veces.
ej: $\int x\cos x\,dx$ con $u=x$ y $dv=\cos x\,dx$: $x\operatorname{sen}x-\int\operatorname{sen}x\,dx=x\operatorname{sen}x+\cos x+C$.
## Cómo elegir u
El logaritmo es $u$ porque sabes derivarlo, pero no integrarlo de memoria. El polinomio es $u$ frente a la exponencial porque al derivarlo se hace más pequeño.
ej: $\int\ln x\,dx$ tiene truco: $u=\ln x$ y $dv=dx$. Sale $x\ln x-x+C$.
## Fracciones simples
Para hallar los números, sustituye $x$ por las raíces del denominador: cada una borra un término. Una raíz doble lleva dos fracciones: una con $(x-a)$ y otra con $(x-a)^2$.
ej: $\frac{4}{(x-1)(x+3)}=\frac{A}{x-1}+\frac{B}{x+3}$. Con $x=1$, $4=4A$ y $A=1$. Con $x=-3$, $4=-4B$ y $B=-1$.
## Cambio de variable
Si $t=g(x)$, entonces $dt=g'(x)\,dx$. No puede quedar ninguna $x$ suelta. En una integral definida, cambia también los límites y no hace falta volver a $x$.
ej: $\int_0^4\frac{dx}{1+\sqrt x}$ con $t=\sqrt x$: $dx=2t\,dt$, y los límites pasan a ser 0 y 2.

# definida
## Rectángulos cada vez más finos
El signo de la integral es una S estirada, de «suma», y $dx$ es el ancho de cada rectángulo. Por eso $f(x)\,dx$ es un área: altura por ancho.
ej: Bajo $y=x$ entre 0 y 4 hay un triángulo de área 8. Con cuatro rectángulos de alturas 0, 1, 2 y 3 sale 6.
## La regla de Barrow
Pon un paréntesis en cada sustitución, sobre todo en la del límite de abajo: el signo menos afecta a todo lo que hay dentro.
ej: $\int_1^3(2x+1)\,dx=\left[x^2+x\right]_1^3=(9+3)-(1+1)=10$.
## Con signo
Integral y área no son lo mismo. La integral es un balance: suma lo de arriba y resta lo de abajo. Si preguntan el área, nada puede restar.
ej: $\int_{-1}^{2}x\,dx=2-\frac12=1{,}5$. El área, en cambio, es $2+\frac12=2{,}5$.
## Una función hecha con una integral
Piensa en un depósito: $f$ es el caudal y $F$, el agua acumulada. Lo que crece el depósito en cada instante es justo el caudal.
ej: Si $F(x)=\int_0^x(t^2-4)\,dt$, entonces $F'(x)=x^2-4$. Pasa de negativa a positiva en $x=2$: ahí $F$ tiene un mínimo.
## Si el límite es otra función
No hace falta calcular la integral: el teorema da la derivada directamente. Si también hay una función en el límite de abajo, se resta lo mismo hecho con ella.
ej: $F(x)=\int_0^{x^2}e^t\,dt$: $F'(x)=e^{x^2}\cdot2x$.

# areas
## Entre dos curvas
Haz un dibujo aunque sea malo: solo necesitas saber cuál va arriba y dónde se cortan. Si se cortan en tres puntos hay dos trozos, y puede cambiar la de arriba.
ej: $y=x$ e $y=x^2$ se cortan en 0 y en 1. Con $x=0{,}5$ salen 0,5 y 0,25: arriba va la recta.
## Las cuentas
No importa si las curvas están sobre el eje o debajo: arriba menos abajo ya da la altura del trozo. Simplifica la resta antes de integrar.
ej: Entre $y=4$ e $y=x^2$: $\int_{-2}^{2}(4-x^2)\,dx=\left[4x-\frac{x^3}{3}\right]_{-2}^{2}=\frac{32}{3}$.
## Si cruza el eje, parte
Halla primero los cortes que caen dentro del intervalo: los de fuera no importan. Si la figura es simétrica, calcula una mitad y dobla.
ej: $y=x^3$ entre $-1$ y 1: la integral da 0. El área es $\frac14+\frac14=\frac12$.
## Tres curvas
Halla los cortes de dos en dos y quédate con los que están en el borde de la figura. Cuando cambia el techo o el suelo, empieza otra integral.
ej: Sobre el eje y bajo $y=x$ e $y=2-x$: de 0 a 1 el techo es $x$; de 1 a 2, $2-x$. Área, 1.

# economia
## Ingreso, coste y beneficio
Si el precio depende de lo que vendes, el ingreso ya no es una recta. El coste fijo es $C(0)$: el alquiler se paga aunque no abras.
ej: Con precio $50-q$, $I(q)=50q-q^2$. Si $C(q)=100+10q$, el beneficio es $B(q)=-q^2+40q-100$.
## Dónde ganas más
Vender más no siempre es ganar más: pasado el máximo, cada unidad extra cuesta más de lo que trae. Comprueba que $B''$ es negativa y di también cuánto se gana.
ej: $B(q)=-q^2+40q-100$: $B'(q)=-2q+40=0$ en $q=20$, y el beneficio es 300.
## Marginal quiere decir derivada
Es la pendiente de la curva en ese punto. No es el coste de todas las unidades ni el coste medio: es, más o menos, el de la siguiente.
ej: $C(q)=q^2+100$: $C'(10)=20$. La unidad 11 cuesta de verdad $C(11)-C(10)=221-200=21$.
## Coste medio
En el punto más bajo, el coste medio coincide con el marginal: mientras la siguiente unidad salga más barata que la media, la media baja.
ej: $C(q)=q^2+100$: el medio es $q+\frac{100}{q}$, con derivada $1-\frac{100}{q^2}$. Mínimo en $q=10$: 20 € por unidad.

# estrategia-ana
## Qué te están pidiendo
Si hay letras además de $x$, casi siempre es continuidad, derivabilidad o hallar una función. Si solo hay una $f(x)$ y muchas preguntas cortas, es un estudio completo.
ej: «Calcule $a$ para que $f$ sea continua»: iguala los laterales en la unión. No hay que dibujar nada.
## Cada dato es una ecuación
Cuenta las incógnitas y busca el mismo número de datos. Con $f(x)=ax^3+bx^2+cx+d$ hacen falta cuatro. Escribe antes $f'$ y $f''$ con las letras.
ej: «Pasa por $(0,2)$ y ahí su tangente es horizontal»: $d=2$ y $c=0$. Dos letras de un vistazo.
## Comprobar rápido
Un límite se comprueba metiendo un número muy cercano al punto, si te dejan calculadora. Una derivada, mirando si su signo cuadra con el dibujo.
ej: En $\frac{e^x-1}{x}$, con $x=0{,}001$ sale 1,0005. El límite en 0 es 1.

# vectores
## Tres números, tres movimientos
Un vector dice cuánto te mueves, no dónde estás: el mismo puede empezar en cualquier sitio. Un punto, en cambio, es un lugar. Se escriben parecido, pero no son lo mismo.
ej: $(2,-1,3)$: dos pasos en $x$, uno hacia atrás en $y$ y tres hacia arriba.
## De un punto a otro
Si los restas al revés sale el vector contrario, que va de $B$ a $A$. Para la dirección de una recta da igual; para llegar a un punto, no.
ej: $A(1,2,0)$ y $B(4,0,5)$: $\overrightarrow{AB}=(3,-2,5)$. Para comprobarlo, súmaselo a $A$: sale $B$.
## Cuánto mide
La distancia entre dos puntos es el módulo del vector que los une. Un vector de módulo 1 se llama **unitario**, y se consigue dividiendo entre el módulo.
ej: $|(1,-2,2)|=\sqrt{1+4+4}=3$. El unitario es $\left(\frac13,-\frac23,\frac23\right)$.
## El punto medio
También sirve al revés: si conoces un extremo y el centro, el otro es el doble del centro menos el que tienes. Es lo que se hace para hallar un simétrico.
ej: Entre $A(1,0,4)$ y $B(3,6,-2)$, el medio es $M(2,3,1)$. Al revés, $2M-A=(3,6,-2)$.
## ¿Van en la misma dirección?
Divide coordenada entre coordenada: si sale siempre lo mismo, son proporcionales. Un cero solo puede ir con otro cero.
ej: $(2,-4,6)$ y $(-1,2,-3)$: los tres cocientes dan $-2$. Misma dirección, sentido contrario.
## Tres vectores y una base
En una base, cualquier vector se escribe de una sola manera sumando múltiplos de esos tres. Los números que hacen falta salen de resolver un sistema.
ej: $(1,0,0)$, $(1,1,0)$ y $(1,1,1)$ tienen determinante 1, así que son una base.

# productos
## Escalar: el ángulo
«¿Para qué valor son perpendiculares?» es siempre la misma cuenta: producto escalar igual a 0 y despejar. No hace falta hallar ningún ángulo.
ej: $(1,2,m)$ y $(3,-1,1)$: $3-2+m=0$. Son perpendiculares con $m=-1$.
## Cómo se calcula el escalar
El ángulo sale de $\cos\alpha=\frac{\vec u\cdot\vec v}{|\vec u|\,|\vec v|}$. El módulo también está aquí: un vector por sí mismo da su módulo al cuadrado.
ej: $(1,1,0)\cdot(0,1,1)=1$, y los dos módulos son $\sqrt2$. $\cos\alpha=\frac12$: son 60°.
## Vectorial: un perpendicular
El orden cambia el sentido: $\vec u\times\vec v=-(\vec v\times\vec u)$. Si sale $(0,0,0)$, los dos vectores iban en la misma dirección.
ej: $(1,0,0)\times(0,1,0)=(0,0,1)$: dos flechas en el suelo y la que sale, de pie.
## Cómo se calcula el vectorial
Compruébalo con el producto escalar: con cada uno de los dos vectores tiene que dar 0. Si no da 0, mira primero el signo de la segunda coordenada.
ej: $(1,2,0)\times(0,1,1)=(2,-1,1)$. Comprobación: $2-2+0=0$ y $0-1+1=0$.
## Mixto: el volumen
Es el escalar de uno con el vectorial de los otros dos: área de la base por altura. También sirve para saber si cuatro puntos están en un mismo plano.
ej: $(1,0,0)$, $(0,2,0)$ y $(0,0,3)$: el determinante es 6, y la caja mide $1\times2\times3$.

# rectas
## Un punto y una dirección
La misma recta tiene infinitas ecuaciones: puedes elegir cualquier punto suyo y cualquier vector proporcional. Que la tuya no coincida con la solución no quiere decir que esté mal.
ej: Por $A(1,0,2)$ y $B(3,1,2)$: punto $A$ y dirección $\overrightarrow{AB}=(2,1,0)$.
## El número t te mueve
Para saber si un punto está en la recta, iguala las tres coordenadas: si sale el mismo $t$ en las tres, está. Si alguna da otro, no.
ej: ¿$(5,1,0)$ está en $(1+2t,\;3-t,\;t)$? La primera da $t=2$; la tercera, $t=0$. No está.
## Las tres formas de escribirla
En la continua, un 0 abajo no es una división: quiere decir que esa coordenada no cambia. Y si un número acompaña a la $x$, divide antes de leer el vector.
ej: $\frac{x-1}{2}=\frac{y+3}{4}=\frac{z}{-1}$: punto $(1,-3,0)$ y vector $(2,4,-1)$.
## Una recta como corte de dos planos
El vector director es perpendicular a las dos normales, así que es su producto vectorial. Es el camino corto si solo necesitas la dirección.
ej: $z=0$ e $y=0$ se cortan en el eje $x$: $(0,0,1)\times(0,1,0)=(-1,0,0)$.
## Pasar de implícitas a paramétricas
Elige como $t$ la letra que deje las otras dos más fáciles de despejar. Si con una no puedes, prueba con otra: alguna de las tres sirve siempre.
ej: $x+y=3$, $y-z=1$. Con $y=t$: $x=3-t$, $z=t-1$. Punto $(3,0,-1)$ y vector $(-1,1,1)$.

# planos
## La flecha que lo define
Si multiplicas toda la ecuación por un número, el plano es el mismo. Por eso puedes cambiar la normal por otra proporcional más cómoda. Si falta una letra, su número es 0.
ej: $2x-y+3z=5$ tiene normal $(2,-1,3)$. La de $x+z=1$ es $(1,0,1)$.
## Con un punto y la normal
El número $d$ solo desplaza el plano; la inclinación la pone la normal. Comprueba siempre que el punto cumple la ecuación final.
ej: Normal $(1,2,-1)$ y punto $(3,0,1)$: $3+0-1+d=0$, y $d=-2$. Plano: $x+2y-z-2=0$.
## Con tres puntos
Los tres no pueden estar en línea: si lo están, el producto vectorial sale $(0,0,0)$ y hay infinitos planos. Al final, prueba los tres puntos en la ecuación.
ej: $(1,0,0)$, $(0,1,0)$ y $(0,0,1)$: sale $x+y+z=1$, y los tres la cumplen.
## Qué normal usar según lo que te den
Traduce el enunciado a flechas antes de calcular nada. «Contiene a la recta» te da dos cosas: un punto y una dirección del plano.
ej: Perpendicular a una recta de vector $(2,1,-1)$ y por el origen: $2x+y-z=0$, sin más cuentas.
## Paralelos y perpendiculares
Si las normales son proporcionales, falta ver si es el mismo plano: mira si **toda** la ecuación es proporcional, también el número suelto.
ej: $x+y-z=1$ y $2x+2y-2z=5$: las normales lo son, pero 5 no es el doble de 1. Son paralelos.

# posiciones
## Dos rectas: las cuatro posibilidades
Las que se cortan o son paralelas caben en un mismo plano; las que se cruzan, no. Por eso decide el determinante: mide si los tres vectores caben en un plano.
ej: En una habitación, una arista del suelo y otra vertical que no la toca: ni se cortan ni son paralelas. Se cruzan.
## Cómo decidirlo
Escribe en orden: vectores, punto y determinante. Si los vectores son proporcionales no hagas el determinante: da siempre 0 y no distingue nada.
ej: Vectores $(1,1,0)$ y $(0,1,1)$, y $\overrightarrow{PQ}=(1,0,0)$: el determinante vale 1. Se cruzan.
## Recta y plano
También puedes meter la recta en paramétricas dentro del plano. Si sale un $t$, se cortan; si sale algo falso, son paralelos; si sale $0=0$, la recta está dentro.
ej: $(t,\;t,\;1)$ en $x-y+z=1$: queda $1=1$. Toda la recta está en el plano.
## Tres planos
Mira antes si hay dos paralelos, que se ve en las normales. Si no los hay y los rangos son 2 y 3, forman un prisma: se cortan de dos en dos.
ej: $x=1$, $y=2$ y $z=3$ se cortan en un solo punto, el $(1,2,3)$.

# angulos
## Entre dos rectas
Vale también para rectas que se cruzan: se mide el ángulo entre sus direcciones, aunque no se toquen. Sin el valor absoluto podría salirte el de más de 90°.
ej: Vectores $(1,0,0)$ y $(1,1,0)$: $\cos\alpha=\frac{1}{\sqrt2}$. El ángulo es de 45°.
## Entre dos planos
Mira primero los casos rápidos: con normales proporcionales, los planos son paralelos y el ángulo es 0; con producto escalar 0, son perpendiculares.
ej: $x+y=2$ y $x-y=0$: normales $(1,1,0)$ y $(1,-1,0)$, con producto escalar 0. Son 90°.
## Entre una recta y un plano
Dibuja la recta, el plano y la normal: el ángulo que buscas y el que da el coseno suman 90°. Por eso el coseno de uno es el seno del otro.
ej: Vector $(0,1,1)$ y plano $z=0$, de normal $(0,0,1)$: $\operatorname{sen}\alpha=\frac{1}{\sqrt2}$, 45°.
## Resumen
La cuenta es siempre la misma: producto escalar, sin signo, entre los dos módulos. Lo único que cambia es si al final usas el arco coseno o el arco seno.
ej: Si la cuenta da 0,5: entre dos rectas son 60°; entre una recta y un plano, 30°.

# distancias
## De un punto a un plano
La distancia es siempre el camino más corto, y el más corto es el perpendicular. Si el punto cumple la ecuación del plano, está en él y la distancia es 0.
ej: De $(4,7,3)$ al suelo, $z=0$, hay 3 unidades: lo que marca la altura.
## Usar la fórmula
Pasa todo a un lado antes de sustituir: arriba va $ax+by+cz+d$, con $d$ incluido. Si el plano viene igualado a un número, ese número cambia de signo al pasar.
ej: De $(1,1,1)$ a $2x-y+2z=9$: $\frac{|2-1+2-9|}{\sqrt{4+1+4}}=\frac63=2$.
## De un punto a una recta
La fórmula es $\frac{|\overrightarrow{AP}\times\vec v|}{|\vec v|}$. El punto $A$ puede ser cualquiera de la recta: el resultado no cambia.
ej: De $P(0,3,4)$ al eje $x$: $(0,3,4)\times(1,0,0)=(0,4,-3)$, que mide 5. La distancia es 5.
## Entre dos rectas que se cruzan
El volumen es el producto mixto de los dos vectores directores y el que une un punto de cada recta. El área de la base, el módulo del vectorial de los dos directores.
ej: El eje $x$ y la recta paralela al eje $y$ que pasa por $(0,0,3)$ están a 3 unidades.
## Los demás casos se reducen a estos
Estudia antes la posición: si dos planos se cortan, la distancia es 0 y no hay nada que calcular. Solo hay cuenta entre cosas que no se tocan.
ej: De $x+2y+2z=0$ a $x+2y+2z=6$: coge $(0,0,0)$ del primero. $\frac{|-6|}{3}=2$.

# proyecciones
## Proyectar un punto en un plano
La recta que usas es perpendicular al plano, así que su vector director es la normal. Es el cambio de papeles de siempre: la flecha del plano pasa a ser la de la recta.
ej: Proyectar $(2,5,4)$ en $z=0$ es bajarlo en vertical: $(2,5,0)$.
## El simétrico
$M$ es el punto medio entre $P$ y $P'$. Si das $M$ como respuesta te has quedado a mitad de camino: falta seguir otro tanto al otro lado.
ej: $P(2,5,4)$ y $M(2,5,0)$: $P'=2M-P=(2,5,-4)$. El plano queda justo en medio.
## Proyectar un punto en una recta
El plano corta a la recta en perpendicular, y ahí está el punto más cercano a $P$. De paso, la distancia de $P$ a la recta es la de $P$ a $M$.
ej: $P(3,1,2)$ y el eje $x$: el plano es $x=3$, y la proyección, $M(3,0,0)$.
## Las cuentas, paso a paso
Con $t=0$ estás en $P$, con el $t$ que has hallado estás en $M$ y con el doble de ese $t$ llegas al simétrico. Te ahorra una cuenta.
ej: $P(1,1,1)$ y $x+y+z=9$: $3(1+t)=9$, así que $t=2$ y $M(3,3,3)$. Con $t=4$, $P'(5,5,5)$.

# areas-volumenes
## El paralelogramo
Si te dan tres vértices seguidos, $A$, $B$ y $C$, el cuarto es $D=A+C-B$. Para el área, dos vectores que salgan del mismo vértice.
ej: $(3,0,0)$ y $(0,2,0)$: el vectorial es $(0,0,6)$ y el área, 6. Es un rectángulo de $3\times2$.
## El triángulo es la mitad
Da igual desde qué vértice saques los dos vectores: el área es la misma. Si sale 0, los tres puntos están en línea y no hay triángulo.
ej: $A(0,0,0)$, $B(4,0,0)$ y $C(0,3,0)$: $\frac12|(0,0,12)|=6$. Es el triángulo de catetos 4 y 3.
## La caja
Las tres flechas tienen que salir del mismo vértice. El signo del determinante solo depende del orden en que las pongas, y por eso se quita.
ej: $(2,0,0)$, $(1,3,0)$ y $(0,0,4)$: volumen 24. Está inclinada, pero le cabe lo mismo que a una de $2\times3\times4$.
## El tetraedro es la sexta parte
Con cuatro puntos, elige uno y únelo con los otros tres. El sexto sale de dos pasos: la base es medio paralelogramo, y una pirámide es un tercio de su caja.
ej: $(0,0,0)$, $(3,0,0)$, $(0,2,0)$ y $(0,0,5)$: $\frac16\cdot30=5$.
## Con una incógnita
El valor absoluto se quita con dos ecuaciones: lo de dentro puede valer el número o su contrario. Si el punto está «en el eje» o «en una recta», tiene una sola letra.
ej: Si el volumen es $\frac{|6a|}{6}=4$, entonces $|a|=4$: $a=4$ o $a=-4$.

# estrategia-geo
## Traduce la frase a un vector
Antes de calcular, haz una lista con dos columnas: qué puntos tengo y qué flechas tengo. Lo que falte es lo que hay que buscar.
ej: «Recta que pasa por $P$ y corta en perpendicular a $r$»: el punto es $P$; el vector sale de proyectar $P$ en $r$.
## Qué ecuación de la recta te conviene
Si te la dan en implícitas o en continua, pásala a paramétricas nada más empezar. Para leer un punto y un vector basta la continua; para calcular, las paramétricas.
ej: «Punto de $r$ que está en el plano»: sustituyes $(1+t,\;2,\;3-t)$ y queda una ecuación con una sola letra.
## El truco del punto con t
Sirve para cualquier condición: estar a cierta distancia, formar un triángulo de un área dada o ser perpendicular a algo. El punto con $t$ convierte la frase en una ecuación.
ej: Punto de $(t,0,0)$ a distancia 2 del plano $x=5$: $|t-5|=2$. Salen $t=7$ y $t=3$.

# sucesos
## Contar casos
Con dos dados, el 3 y el 5 no es la misma casilla que el 5 y el 3. Si las cuentas como una, los casos dejan de ser igual de probables y la regla falla.
ej: Que sumen 4: $(1,3)$, $(2,2)$ y $(3,1)$. Son 3 de 36, es decir, $\frac{1}{12}$.
## Dos sucesos en un dibujo
En probabilidad, «o» incluye que pasen los dos a la vez. Si el enunciado quiere solo uno, dirá «solo» o «exactamente uno», y entonces el centro no cuenta.
ej: «Estudia inglés o francés» incluye a quien estudia los dos. «Solo uno de los dos», no.
## Sumar sin contar dos veces
La fórmula es $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. Si los dos no pueden pasar a la vez, lo que se resta es 0 y basta con sumar.
ej: $P(A)=0{,}5$, $P(B)=0{,}4$ y $P(A\cap B)=0{,}2$: la unión es 0,7.
## El contrario
Las leyes de De Morgan dicen lo mismo con símbolos: lo contrario de «A o B» es «ni A ni B». $P(\bar A\cap\bar B)=1-P(A\cup B)$.
ej: Si la unión de dos sucesos vale 0,7, que no pase ninguno de los dos vale 0,3.
## Rellenar las cuatro zonas
Si no te dan el centro, sácalo de la fórmula de la unión. Con personas funciona igual que con porcentajes: las cuatro zonas suman el total del grupo.
ej: 60 % inglés, 30 % francés, 20 % los dos: solo inglés, 40 %; solo francés, 10 %; ninguno, 30 %.

# condicionada
## El total cambia
La información nueva recorta el grupo: lo que no la cumple desaparece, y vuelves a contar. Por eso $P(A\mid B)$ y $P(B\mid A)$ suelen ser distintas.
ej: De 20 coches rojos, 5 son eléctricos. Sabiendo que es rojo, la probabilidad de que sea eléctrico es $\frac{5}{20}$.
## La fórmula dice lo mismo
Dada la vuelta sirve para la intersección: $P(A\cap B)=P(B)\cdot P(A\mid B)$. Es justo lo que haces al multiplicar a lo largo de un árbol.
ej: $P(A\cap B)=0{,}12$ y $P(B)=0{,}3$: $P(A\mid B)=\frac{0{,}12}{0{,}3}=0{,}4$.
## Reconocerla en el enunciado
Pregúntate sobre quién se calcula el porcentaje. Si es sobre todo el grupo, no hay condición; si es sobre una parte, esa parte va detrás de la barra.
ej: «El 8 % son chicas que juegan al ajedrez» es una intersección. «El 8 % de las chicas juega», una condicionada.
## Una tabla lo ordena
Si te dan porcentajes, imagina 100 o 1000 personas y rellena con números enteros. Las filas y las columnas tienen que sumar: la propia tabla te corrige.
ej: Van en bici 15 de 60 chicas y 20 de 40 chicos. Si alguien va en bici, es chica con probabilidad $\frac{15}{35}$.
## Independientes: saberlo no cambia nada
No confundas independientes con incompatibles. **Incompatibles** es que no pueden pasar a la vez: si pasa uno, el otro es imposible, así que se influyen mucho.
ej: $P(A)=0{,}5$, $P(B)=0{,}4$ y $P(A\cap B)=0{,}2$: como $0{,}5\cdot0{,}4=0{,}2$, son independientes.
## Sin devolver, la urna cambia
Si se devuelve la bola, la segunda extracción es igual que la primera. «Se sacan dos a la vez» es lo mismo que sacarlas seguidas sin devolver.
ej: Dos ases seguidos en una baraja de 40, sin devolver: $\frac{4}{40}\cdot\frac{3}{39}=\frac{1}{130}$.

# bayes
## Dibuja el árbol
El primer piso es lo que reparte el grupo: la máquina, la urna, el tipo de persona. El segundo, lo que se mide después. Si lo pones al revés, los datos no encajan en las ramas.
ej: «El 70 % son adultos, y de ellos fuma el 20 %»: el camino vale $0{,}7\cdot0{,}2=0{,}14$.
## Probabilidad total: suma los caminos
Es una media con pesos: el resultado siempre queda entre la rama que más y la que menos. Si te sale fuera de ahí, hay un error.
ej: El 70 % son adultos y fuma el 20 %; del 30 % joven, el 10 %. Total: $0{,}14+0{,}03=0{,}17$, entre 0,1 y 0,2.
## Bayes: ¿por qué camino ha venido?
Sabes el final y preguntan por el principio: un camino dividido entre la suma de todos los que acaban igual. Si en el apartado a) te pidieron la total, el denominador ya está hecho.
ej: A «fuma» llegan 0,14 por los adultos y 0,03 por los jóvenes. Si fuma, es adulto con probabilidad $\frac{0{,}14}{0{,}17}\approx0{,}82$.
## Verlo con 1000 piezas
Un fallo pequeño en un grupo muy grande puede pesar más que uno grande en un grupo pequeño. Contar personas o piezas lo hace visible.
ej: De 1000 personas, un test da positivo en 9 de las 10 enfermas y en 50 de las 990 sanas. De 59 positivos, solo 9 lo son de verdad.

# binomial
## Cuándo es una binomial
Se escribe $B(n,p)$: primero cuántas veces, después la probabilidad de acierto. «Acierto» es lo que cuentas, aunque sea malo: puede ser una pieza defectuosa.
ej: Sacar 5 cartas sin devolverlas no es binomial, porque la probabilidad cambia en cada una. Tirar 5 dados, sí.
## Todas las barras
Traduce la frase a números antes de calcular: «más de 3» empieza en 4; «al menos 3» incluye el 3. Y elige el lado que tenga menos barras.
ej: Con $n=10$, «al menos 9» son dos barras: $P(X=9)+P(X=10)$.
## De dónde sale la fórmula
$P(X=k)=\binom nk p^k(1-p)^{n-k}$: cuántos órdenes hay, por la probabilidad de cada uno. Los dos exponentes siempre suman $n$.
ej: Dos caras en tres monedas: $\binom32\cdot0{,}5^2\cdot0{,}5=3\cdot0{,}125=0{,}375$.
## El número combinatorio
Es simétrico: elegir 2 de 5 es lo mismo que descartar 3, así que $\binom52=\binom53$. Úsalo para trabajar con el número pequeño.
ej: $\binom{10}{8}=\binom{10}{2}=\frac{10\cdot9}{2}=45$.
## Al menos uno: por el contrario
La fórmula queda $1-(1-p)^n$. Si preguntan cuántos intentos hacen falta para llegar a cierta probabilidad, se despeja $n$ con logaritmos.
ej: Con $p=0{,}2$ y 4 intentos: $1-0{,}8^4=1-0{,}4096=0{,}5904$.
## Media y desviación
Las fórmulas son $\mu=np$ y $\sigma=\sqrt{np(1-p)}$. La media es lo que sale a la larga: no tiene por qué ser un resultado posible.
ej: 100 monedas al aire: media $100\cdot0{,}5=50$ caras y desviación $\sqrt{25}=5$.

# normal
## La campana sale sola
Aparece cuando algo es la suma de muchas cosas pequeñas e independientes. La estatura depende de muchos genes y de la alimentación: por eso hay pocas personas muy altas y pocas muy bajas.
ej: Con 10 rebotes, ir siempre a la derecha tiene probabilidad $\left(\frac12\right)^{10}=\frac{1}{1024}$.
## Media y desviación
Cambiar la media desplaza la campana; cambiar la desviación la ensancha o la estrecha sin cambiar el área. Un valor exacto tiene probabilidad 0: solo hay área entre dos valores.
ej: Con notas $N(6,1)$, unas dos de cada tres están entre 5 y 7.
## Tipificar
La fórmula es $z=\frac{x-\mu}{\sigma}$. El número $z$ no tiene unidades, y por eso sirve para comparar cosas distintas: quién destaca más en su grupo.
ej: En una $N(100,15)$, el 130 está a $z=2$ y el 85, a $z=-1$.
## Leer la tabla
La tabla da $P(Z\leq z)$. Si tu $z$ tiene tres decimales, redondea a dos. Para valores mayores que los de la tabla, el área es prácticamente 1.
ej: $z=1{,}25$: fila 1,2 y columna 0,05. El área es 0,8944.
## Las tres colas
Dibuja la campana y pinta lo que te piden: el dibujo te dice si hay que restar. Con «menor» o «menor o igual» sale lo mismo, porque un valor suelto no tiene área.
ej: $P(Z\leq1)=0{,}8413$. Entonces $P(Z>1)=0{,}1587$, y $P(Z\leq-1)$ también vale 0,1587.
## Al revés: te dan el porcentaje
Si el área que queda por debajo es menor que 0,5, el valor está a la izquierda de la media y su $z$ es negativa: busca lo que falta hasta 1 y ponle el menos.
ej: En una $N(50,10)$, por debajo del valor que buscas está el 90 %: $z=1{,}28$ y $x=50+12{,}8=62{,}8$.

# aprox-normal
## Las barras se vuelven campana
Los parámetros de la normal no se inventan: son la media y la desviación de la binomial, $np$ y $\sqrt{np(1-p)}$. Calcúlalos antes que nada.
ej: $B(100;\;0{,}2)$ se parece a $N(20,4)$, porque $\sqrt{100\cdot0{,}2\cdot0{,}8}=4$.
## Cuándo se puede
Escribe la comprobación: son dos cuentas y una frase. Con $p$ cerca de 0,5 bastan pocos intentos; con $p$ muy pequeña hacen falta muchos.
ej: Con $p=0{,}02$ y $n=100$, $np=2$ y no llega a 5. Con $n=400$, $np=8$ y ya se puede.
## El medio punto
La binomial va a saltos y la normal es continua: el medio punto arregla esa diferencia. Se llama corrección de continuidad, o de Yates.
ej: «Justo 12» es la barra entera: de 11,5 a 12,5.
## Qué lado toca
Pinta la barra del número y decide si es tuya. No hay que aprenderse cuatro reglas: basta con mirar si ese número entra o no.
ej: «12 o menos» llega hasta 12,5. «Menos de 12», hasta 11,5. «Más de 12» empieza en 12,5.

# estrategia-prob
## Elegir herramienta
Si dudas entre tabla y árbol, mira los datos: si te dan intersecciones o totales, tabla; si te dan condicionadas, árbol.
ej: «El 60 % aprueba teoría y, de ellos, el 80 % aprueba práctica»: el 80 % es una condicionada. Árbol.
## Traducir la frase
Ponle una letra a cada suceso y escríbelo: «$F$: la persona fuma». Después traduce cada dato a símbolos antes de calcular nada.
ej: «Uno de cada cinco coches es eléctrico, y la mitad de ellos son blancos»: $P(E)=0{,}2$ y $P(B\mid E)=0{,}5$.
## Comprobar rápido
Una intersección nunca es mayor que ninguno de los dos sucesos, y una unión nunca es menor. Con eso cazas muchos fallos.
ej: Si $P(A)=0{,}3$ y te sale $P(A\cap B)=0{,}45$, es imposible. Seguramente has sumado en vez de multiplicar.

# muestreo
## El todo y la cucharada
Es como probar la sopa: basta una cucharada si la has removido, y remover es elegir al azar. Preguntar a toda la población se llama **censo**, y es caro y lento.
ej: Para saber la altura media en un instituto de 900 personas, mides a 60. Población, 900; muestra, 60.
## El dato de verdad y el que mides
Se usan letras distintas para no mezclarlos: $\mu$, $\sigma$ y $p$ son de la población; $\bar x$, $s$ y $\hat p$, de la muestra.
ej: Mides a 60 de 900 personas y su media es 168 cm: ese es el estadístico. La media de las 900 no la sabes.
## Cuatro maneras de elegir
En el estratificado coges **algunas personas de todos** los grupos; en el de conglomerados, **todas las personas de algunos** grupos.
ej: En una ciudad con 12 barrios: 20 personas de cada barrio es estratificado; 3 barrios enteros, por conglomerados.
## Repartir en proporción
La fracción es la misma para todos los grupos: tamaño de la muestra entre tamaño de la población. Si salen decimales, redondea y comprueba que la suma sigue siendo la que querías.
ej: Muestra de 40 entre 800 personas: 1 de cada 20. De un grupo de 320 salen 16.
## Una muestra grande no arregla una mala
Un sesgo no se ve en las cuentas: el resultado parecerá muy preciso y estará en el sitio equivocado. Se arregla antes, al elegir a quién preguntas.
ej: Una encuesta por internet sobre el uso del móvil deja fuera a quien no se conecta, contesten 100 o 100 000.

# media-muestral
## Un dato suelto y una media
La media de una muestra también es un número al azar: cambia con cada muestra. Por eso tiene su propia campana, con el mismo centro y más estrecha.
ej: Una persona de 190 cm no sorprende. Que 25 personas al azar midan 190 cm de media, sí.
## Cuánto se estrecha
Si la población es $N(\mu,\sigma)$, la media de la muestra es $N\left(\mu,\frac{\sigma}{\sqrt n}\right)$. Para dividir la desviación entre 3 necesitas 9 veces más datos.
ej: Con $\sigma=12$ y $n=36$, la desviación de la media es $\frac{12}{6}=2$.
## Aunque los datos no sean normales
Escribe por qué puedes usar la normal: porque la población lo es, o porque la muestra tiene 30 datos o más. Es una frase, y forma parte de la respuesta.
ej: El tiempo de espera en una cola no suele ser normal, pero la media de 50 esperas sí lo es, casi.
## La misma pregunta, dos respuestas
Mira si el enunciado habla de una persona o de la media de un grupo: es lo que decide si divides entre $\sqrt n$.
ej: Alturas $N(170,10)$. Una persona de 180 está a $z=1$. Un grupo de 4 con media 180, a $z=\frac{10}{10/2}=2$.

# intervalos
## Lanzar una red
El intervalo es $\bar x\pm E$. No dice dónde están los datos de las personas: dice dónde puede estar la **media** de toda la población.
ej: Con $\bar x=50$ y error 3, el intervalo es $(47,\;53)$, y mide 6 de ancho.
## Qué quiere decir 95 %
El 95 % es del método, no de tu intervalo. La media de verdad es un número fijo: o está dentro o no está, aunque tú no lo sepas.
ej: De 200 intervalos hechos con un 95 % de confianza, se espera que unos 10 no contengan la media.
## Cuánto se abre
La fórmula es $E=z_{\alpha/2}\cdot\frac{\sigma}{\sqrt n}$. Para estrecharlo solo hay dos caminos: pedir menos confianza o preguntar a más gente.
ej: Con $\sigma=10$, $n=100$ y el 95 %: $E=1{,}96\cdot\frac{10}{10}=1{,}96$.
## De dónde sale el 1,96
Si la confianza es $1-\alpha$, dentro de la tabla se busca $1-\frac\alpha2$. Escríbelo así, aunque te sepas el número de memoria.
ej: Para el 98 % sobra un 2 %, un 1 % a cada lado. Se busca 0,99 y sale $z=2{,}33$.
## Los tres valores de siempre
Los números del 90 % y del 99 % caen entre dos casillas de la tabla: por eso verás escrito 1,64 o 1,645, y 2,57 o 2,575. Usa el que dé tu tabla y no lo cambies a mitad de ejercicio.
ej: Con la misma muestra, pasar del 90 % al 99 % ensancha el intervalo: $\frac{2{,}575}{1{,}645}\approx1{,}57$ veces.
## Al revés
El centro es la suma de los extremos entre 2, y el error, la resta entre 2. Con el error puedes despejar lo que falte: $n$, $\sigma$ o la confianza.
ej: El intervalo $(18,\;26)$ tiene centro 22 y error 4.

# tamano
## Más gente, menos error
Si la población es grande, su tamaño casi no importa: lo que decide es cuántas personas hay en la muestra. Por eso una encuesta sobre un país entero no necesita a millones de personas.
ej: Si con 100 personas el error es 4, con 400 es 2 y con 1600, 1.
## Despejar n
Queda $n=\left(\frac{z_{\alpha/2}\cdot\sigma}{E}\right)^2$. Haz primero la división de dentro y eleva al final.
ej: $\sigma=12$, confianza del 95 % y error 2: $\frac{1{,}96\cdot12}{2}=11{,}76$, y al cuadrado, 138,3.
## Siempre hacia arriba
Se pide un error menor que un número, así que hay que pasarse, nunca quedarse corto. Redondea solo al final: si redondeas antes, puede cambiar el resultado.
ej: Si sale 138,3, hacen falta 139 personas. Si sale 138,9, también 139.

# proporcion
## De la muestra a la proporción
Se usa cuando la pregunta es de sí o no: vota, tiene móvil, aprueba. Si lo que mides es un número, como la altura, el intervalo es el de la media.
ej: 45 de 150 personas llevan gafas: $\hat p=\frac{45}{150}=0{,}3$.
## Cuánto baila una proporción
La fórmula es $E=z_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}{n}}$. Trabaja con decimales, no con porcentajes, y pasa a tanto por ciento al final.
ej: Con $\hat p=0{,}3$ y $n=150$: $\sqrt{\frac{0{,}21}{150}}\approx0{,}0374$. Por 1,96, el error es 0,073.
## El intervalo
Di de qué proporción hablas y con qué confianza. Si el 50 % cae dentro del intervalo, no puedes asegurar que haya mayoría.
ej: Con $\hat p=0{,}3$ y error 0,073, el intervalo es $(0{,}227;\;0{,}373)$: entre el 22,7 % y el 37,3 %.
## Si no sabes nada, usa 0,5
Si el enunciado da la proporción de un estudio anterior, usa esa: saldrá una muestra más pequeña. El 0,5 es para cuando no hay ninguna pista.
ej: Con el 95 % y error 0,05: $n=\frac{1{,}96^2\cdot0{,}25}{0{,}05^2}=384{,}16$. Hacen falta 385.

# estrategia-est
## Qué ejercicio es
Subraya los números y ponles su letra: $\mu$, $\sigma$, $n$, $\bar x$, $E$. La letra que quede sin número es lo que te piden.
ej: «Desviación 8, 64 personas, media 31. Dé un intervalo al 95 %»: $\sigma=8$, $n=64$, $\bar x=31$. Falta $E$.
## Ojo con la varianza
La desviación tiene las mismas unidades que los datos; la varianza, esas unidades al cuadrado. Si el número parece enorme al lado de la media, sospecha.
ej: Con varianza 36, la desviación es 6. Y con $n=9$, la de la media es $\frac63=2$.
## La frase final
Lleva cuatro piezas: confianza, qué parámetro, entre qué valores y en qué unidades. No digas que «el 95 % de las personas» está dentro: habla de la media, no de las personas.
ej: «Con un 95 % de confianza, la media de horas de sueño de la población está entre 6,8 y 7,4 horas».
`);
