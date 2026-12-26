/* Ejercicios de Matemáticas II y Matemáticas CCSS. El formato, en js/ejercicios.js; los de números nuevos, en gen-mates.js. */
EJER('mates', String.raw`
# matrices
gen: m-producto
caso: $A$ es de tamaño $2\times3$, $B$ es $3\times2$ y $C$ es $2\times2$.
r: ¿Cuál de estas operaciones se puede hacer? | $AB+C$ | $BA+C$ => $BA$ es $3\times3$: no se suma con una $2\times2$. | $A+B$ => No tienen el mismo tamaño. | $CB$ => $C$ tiene 2 columnas y $B$, 3 filas.
s: Para multiplicar, las columnas de la primera tienen que ser las filas de la segunda.
s: $AB$: $(2\times3)(3\times2)$. Los de dentro coinciden y quedan los de fuera: $2\times2$.
s: $C$ también es $2\times2$: se pueden sumar.
s: $BA$ existe, pero es $3\times3$.
clave: Escribe los tamaños encima de cada letra antes de operar.
caza: Una cuenta corregida | $(A+B)^2$ es siempre [[$A^2+2AB+B^2$ => $A^2+AB+BA+B^2$ => $AB$ y $BA$ no tienen por qué coincidir.]]. $(AB)^t$ es ((igual a $B^tA^t$)). Si $AB=0$, entonces [[una de las dos es cero => no se puede asegurar nada => Dos matrices no nulas pueden dar cero.]]. $A\cdot I$ es ((igual a $A$)).

# potencias
gen: m-potencia
gen: m-ciclo
caso: $A=\begin{pmatrix}1&1\\1&1\end{pmatrix}$.
r: ¿Cuánto vale $A^5$? | $16A$ | $32A$ => $2^5$ sería con un producto más: $A^2=2A$ ya lleva un solo 2. | $5A$ => Eso sería sumarla cinco veces. | $A$ => Solo pasaría si $A^2=A$.
s: $A^2=\begin{pmatrix}2&2\\2&2\end{pmatrix}=2A$.
s: $A^3=A^2\cdot A=2A\cdot A=2A^2=4A$.
s: Cada paso multiplica por 2: $A^n=2^{n-1}A$.
s: $A^5=2^4A=16A$.
clave: Si $A^2=kA$, entonces $A^n=k^{n-1}A$: un exponente menos.

# determinantes
gen: m-sarrus
gen: m-det-reglas
caza: Propiedades | Si cambias dos filas de sitio, el determinante ((cambia de signo)). $\det(A+B)$ es [[siempre $\det A+\det B$ => distinto, en general, de $\det A+\det B$ => La regla vale para el producto, no para la suma.]]. $\det(AB)$ es ((igual a $\det A\cdot\det B$)). Si a una fila le sumas el doble de otra, el determinante [[se duplica => no cambia => Por eso sirve Gauss.]]. $\det(A^t)$ es [[$-\det A$ => $\det A$ => Al girar la matriz no cambia nada.]].

# inversa
gen: m-inversa
gen: m-sin-inversa
caso: $A$ cumple $A^2-3A+I=0$.
r: ¿Cuál es su inversa? | $3I-A$ | $A-3I$ => Al despejar $I$ cambia el signo. | $3A-I$ => Eso es $A^2$. | $A^2$ => Para eso haría falta $A^3=I$.
s: Deja sola la identidad: $I=3A-A^2$.
s: Saca factor común $A$: $I=A(3I-A)$.
s: Lo que multiplica a $A$ y da $I$ es la inversa: $A^{-1}=3I-A$.
s: Al sacar factor común, el 3 se queda como $3I$, no como 3.
clave: Si te dan una ecuación con $A$, aísla $I$ y saca factor común.

# ecmatriciales
gen: m-ecuacion
caso: $AX+B=2X$, y $A-2I$ tiene inversa.
r: ¿Cuánto vale $X$? | $-(A-2I)^{-1}B$ | $-B(A-2I)^{-1}$ => La inversa tiene que entrar por la izquierda. | $(A-2)^{-1}B$ => A una matriz no se le resta un número, y falta el signo. | $(A-2I)^{-1}B$ => $B$ cambia de signo al pasar.
s: Junta las $X$ a un lado: $AX-2X=-B$.
s: Saca factor común por la derecha: $(A-2I)X=-B$. El 2 lleva la identidad.
s: Multiplica por la inversa por la izquierda: $X=(A-2I)^{-1}(-B)$.
s: Sale $X=-(A-2I)^{-1}B$.
clave: Tres pasos: juntar, sacar factor común con $I$ y multiplicar por el lado bueno.
caza: Despejar | De $AX=B$ sale $X=$ [[$BA^{-1}$ => $A^{-1}B$ => $A$ estaba a la izquierda.]]. En $XA=B$ se despeja ((multiplicando por $A^{-1}$ por la derecha)). De $AX+X=B$ sale [[$(A+1)X=B$ => $(A+I)X=B$ => La $X$ sola es $I\cdot X$.]]. Si $\det A=0$, la ecuación $AX=B$ ((puede tener solución)).

# rango
gen: m-rango
caso: $A=\begin{pmatrix}1&2&3\\2&4&6\\0&1&1\end{pmatrix}$.
r num: ¿Cuál es su rango? | 2
s: La segunda fila es el doble de la primera: sobra.
s: Quedan $(1,2,3)$ y $(0,1,1)$, que no son proporcionales.
s: Con determinantes: $\det A=0$, y el menor $\begin{vmatrix}1&3\\0&1\end{vmatrix}=1\neq0$.
s: El rango es 2.
clave: Antes de calcular nada, busca filas repetidas o múltiplos.
caza: Rango y filas | El rango cuenta ((las filas independientes)). El rango por filas y por columnas [[puede ser distinto => es siempre el mismo => Por eso puedes mirar lo que sea más corto.]]. Una matriz $2\times5$ puede tener rango [[5 => 2 como mucho => No puede pasar del número de filas.]]. Si el determinante $3\times3$ es distinto de 0, el rango es ((3)).

# sistemas
gen: m-sistema
caso: Un sistema de tres ecuaciones y tres incógnitas queda, tras Gauss, así: $x+y-z=2$, $y+2z=3$, $0=0$.
r: ¿Cómo es la solución? | $z=t$, $y=3-2t$, $x=3t-1$ | $z=0$, $y=3$, $x=-1$ => Es una de las infinitas, no todas. | $z=t$, $y=3+2t$, $x=-1-t$ => Al pasar $2z$ cambia de signo. | No tiene solución => $0=0$ se cumple siempre.
s: $0=0$ no molesta: sobra una ecuación. Quedan dos para tres incógnitas.
s: Un parámetro: $z=t$.
s: $y=3-2t$.
s: $x=2-y+z=2-(3-2t)+t=3t-1$.
s: Comprueba con $t=0$: $(-1,3,0)$ cumple las dos.
clave: Con $0=5$ no hay solución. Con $0=0$ sobra una ecuación: si quedan menos ecuaciones que incógnitas, hay infinitas.
caza: Rouché-Frobenius | Con rangos iguales y 3 incógnitas: si son 3, hay ((una sola solución)). Si son 2, hay [[dos soluciones => infinitas soluciones => Con un parámetro.]]. Si los rangos no coinciden, el sistema es [[indeterminado => incompatible => No hay ningún punto común.]]. Un sistema homogéneo ((siempre tiene solución)): la $(0,0,0)$.

# discusion
gen: m-incompatible
caso: $\begin{cases}x+y+z=1\\x+my+z=m\\x+y+mz=1\end{cases}$ tiene determinante $(m-1)^2$.
r: ¿Qué pasa con $m=1$? | Hay infinitas soluciones con dos parámetros | Hay infinitas soluciones con un parámetro => El rango es 1, no 2: $3-1=2$. | No tiene ninguna solución => Las tres ecuaciones dicen lo mismo. | Tiene una sola solución => El determinante es 0.
s: El determinante se anula solo con $m=1$. Con cualquier otro valor hay una única solución.
s: Con $m=1$ las tres ecuaciones son $x+y+z=1$: la misma tres veces.
s: Rango de $A$, 1. Rango de $A^*$, 1. Coinciden.
s: Parámetros: $3-1=2$. Es un plano entero de soluciones.
clave: Sustituye el valor crítico y mira el sistema antes de calcular rangos.
caza: Una discusión | Primero se calcula ((el determinante de $A$)). Los valores que lo anulan son [[las soluciones => los valores críticos => Hay que estudiarlos uno a uno.]]. Si $\det A\neq0$, el sistema es ((compatible determinado)). Si $\det A=0$, el sistema es [[siempre incompatible => indeterminado o incompatible => Falta comparar rangos.]].

# planteamiento
gen: m-planteo
caso: «El triple de la edad de Marta menos la de su hermano es 28. Entre los dos suman 24».
r num: ¿Cuántos años tiene Marta? | 13 | años
s: $m$, edad de Marta. $h$, edad de su hermano.
s: Primera frase: $3m-h=28$.
s: Segunda frase: $m+h=24$.
s: Sumando las dos se va $h$: $4m=52$, y $m=13$. Su hermano tiene 11.
s: Comprueba: $39-11=28$.
clave: Lee la frase despacio y escribe en el mismo orden.
caza: Traducir | «$x$ es el doble de $y$» es [[$2x=y$ => $x=2y$ => El que está doblado es $y$.]]. «Un 20 % menos que $x$» es ((igual a $0{,}8x$)). «Hay tres veces más sillas que mesas» se escribe [[$m=3s$ => $s=3m$ => Las sillas son más.]]. «La diferencia entre $a$ y $b$ es 5» se escribe ((como $a-b=5$)).

# pl
gen: m-pl
caso: Un taller hace mesas y sillas. Una mesa lleva 3 h de trabajo y una silla, 1 h. Hay 30 h. Hay que hacer al menos el doble de sillas que de mesas. $x$ son mesas e $y$, sillas.
r: ¿Cuáles son las restricciones? | $3x+y\leq30$, $y\geq2x$, $x\geq0$, $y\geq0$ | $3x+y\leq30$, $x\geq2y$, $x\geq0$, $y\geq0$ => Así habría el doble de mesas. | $3x+y\geq30$, $y\geq2x$, $x\geq0$, $y\geq0$ => 30 h es lo máximo que hay, no lo mínimo.
s: Horas: 3 por mesa y 1 por silla. No pueden pasar de 30: $3x+y\leq30$.
s: Al menos el doble de sillas que de mesas: $y\geq2x$.
s: No se hacen mesas negativas: $x\geq0$, $y\geq0$.
s: Comprueba con números: 5 mesas y 12 sillas gastan 27 h, y 12 es más de 10. Vale.
clave: Prueba cada desigualdad con un caso que entiendas.
vf: Vértices y lados
+ El máximo puede estar en todo un lado => Pasa cuando dos vértices vecinos empatan.
- «Como máximo 8» se escribe $x\geq8$ => Es $x\leq8$.
- El óptimo puede estar en el centro de la región => En una función lineal, siempre en el borde.

# estrategia-alg
gen: m-det-inversa
caso: Un enunciado dice: «Calcula, si existe, la matriz $X$ que cumple $XA=B+X$».
r: ¿Cuál es el primer paso? | Juntar las $X$ y sacar factor común | Calcular la inversa de $A$ => La que hace falta es la de $A-I$. | Dar valores a $X$ => Es una matriz: serían cuatro o más incógnitas.
s: $XA-X=B$.
s: $X(A-I)=B$. La $X$ sale por la izquierda.
s: Comprueba que $\det(A-I)\neq0$: así existe la inversa y la solución es única. Por eso dice «si existe».
s: $X=B(A-I)^{-1}$.
clave: Antes de calcular, despeja con letras.
caza: Puntuar siempre | Si te atascas, conviene [[borrarlo todo => dejar escrito el planteamiento => El planteamiento puntúa.]]. Una solución de un sistema se comprueba ((sustituyendo)). Al final de una discusión se escribe ((una frase por cada caso)). «Halla los valores de $k$ para que tenga inversa» pide [[resolver un sistema => un determinante distinto de cero => Y despejar $k$.]].

# funciones
gen: m-compuesta
gen: m-dominio
caso: $f(x)=\dfrac{3x+1}{x-2}$.
r: ¿Cuál es su inversa? | $\dfrac{2x+1}{x-3}$ | $\dfrac{x-2}{3x+1}$ => Eso es darle la vuelta a la fracción: $\frac1f$, no $f^{-1}$. | $\dfrac{2x-1}{x+3}$ => Revisa los signos al pasar términos.
s: Cambia los papeles: $x=\dfrac{3y+1}{y-2}$.
s: Quita el denominador: $xy-2x=3y+1$.
s: Junta las $y$: $xy-3y=2x+1$, es decir, $y(x-3)=2x+1$.
s: $f^{-1}(x)=\dfrac{2x+1}{x-3}$. Comprueba: $f(3)=10$ y $f^{-1}(10)=\frac{21}{7}=3$.
clave: Intercambia $x$ e $y$, y despeja.

# limites
gen: m-lim-factor
gen: m-lim-infinito
gen: m-hopital
caso: $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+6x}-x\right)$.
r num: ¿Cuánto vale? | 3
s: Sale $\infty-\infty$: no se sabe a simple vista.
s: Hay una raíz: multiplica y divide por el conjugado, $\sqrt{x^2+6x}+x$.
s: Arriba queda $(x^2+6x)-x^2=6x$.
s: $\dfrac{6x}{\sqrt{x^2+6x}+x}$: abajo se parece a $x+x=2x$. El límite es $\frac{6}{2}=3$.
clave: Con raíces que se restan, conjugado.

# continuidad
gen: m-continua
caso: $f(x)=\dfrac{x^2-x-2}{x-2}$ si $x\neq2$, y $f(2)=5$.
r: ¿Qué pasa en $x=2$? | Discontinuidad evitable: el límite es 3 | Es continua: $f(2)=5$ existe => Falta que coincida con el límite. | Discontinuidad de salto infinito => Arriba también se anula: se simplifica.
s: Factoriza: $x^2-x-2=(x-2)(x+1)$.
s: Cerca de 2 la función es $x+1$, y el límite es 3.
s: Pero $f(2)=5$. No coincide.
s: Se arregla cambiando un solo punto: evitable.
clave: Hay límite, pero el punto está en otro sitio: evitable.
caza: Tres condiciones | Para ser continua en $a$: que exista $f(a)$, que exista ((el límite)) y que [[los dos sean cero => los dos coincidan => Da igual cuánto valgan.]]. Si los laterales son 2 y 7, la discontinuidad es [[evitable => de salto finito => El salto mide 5.]]. Si un lateral es infinito, hay ((una asíntota vertical)).

# derivadas
gen: m-derivada
gen: m-tangente
caza: Derivar sin despistes | La derivada de $\operatorname{sen}(3x)$ es [[$\cos(3x)$ => $3\cos(3x)$ => Falta la derivada de dentro.]]. La de $x^2e^x$ es ((igual a $(x^2+2x)e^x$)). La de $\sqrt x$ es [[$2\sqrt x$ => $\frac{1}{2\sqrt x}$ => Exponente $\frac12$, que baja a $-\frac12$.]]. La de $\frac{1}{x}$ es ((igual a $-\frac{1}{x^2}$)). La de $\pi^2$ es [[$2\pi$ => $0$ => Es un número: no cambia.]].

# derivabilidad
gen: m-derivable
caso: $f(x)=|x-2|\cdot x$.
r: ¿Cuánto valen las derivadas laterales en $x=2$? | $-2$ y $2$ | $2$ y $2$ => Por la izquierda, $x-2$ es negativo y cambia el signo. | $0$ y $0$ => Eso vale la función, no la pendiente.
s: Quita el valor absoluto: si $x<2$, $f(x)=-x^2+2x$; si $x\geq2$, $f(x)=x^2-2x$.
s: Derivadas: $-2x+2$ y $2x-2$.
s: En $x=2$: $-2$ por la izquierda y $2$ por la derecha.
s: No coinciden: hay un pico. Es continua y no es derivable.
clave: Un valor absoluto se abre en dos trozos antes de derivar.
caza: Orden de trabajo | Primero se comprueba ((la continuidad)). Si es continua, entonces [[es derivable => puede no ser derivable => El pico de $|x|$ es continuo.]]. Si es derivable, entonces ((es continua)). Con dos parámetros hacen falta [[una ecuación => dos ecuaciones => Alturas iguales y pendientes iguales.]].

# teoremas
gen: m-valor-medio
caso: Demuestra que $x^3+3x-1=0$ tiene una sola solución real.
r: ¿Qué dos herramientas necesitas? | Bolzano para que exista y la derivada para que sea única | Bolzano dos veces, en intervalos distintos => Así demostrarías dos soluciones. | La derivada igualada a cero, y su segunda derivada => Eso busca máximos y mínimos.
s: $f$ es continua. $f(0)=-1<0$ y $f(1)=3>0$: por Bolzano hay al menos una entre 0 y 1.
s: $f'(x)=3x^2+3$ es siempre positiva: $f$ crece siempre.
s: Una función que siempre crece solo puede cruzar el eje una vez.
s: También con Rolle: si hubiera dos, $f'$ se anularía entre ellas, y no se anula nunca.
clave: Existe, Bolzano. Es única, derivada con signo fijo.
vf: Hipótesis
+ Bolzano pide que la función sea continua en el intervalo cerrado => Si hay un salto, puede cambiar de signo sin pasar por cero.
- Si $f(a)$ y $f(b)$ tienen el mismo signo, no hay soluciones => Puede haberlas: el teorema no dice nada.
- Rolle pide $f(a)=0$ y $f(b)=0$ => Basta con que valgan lo mismo.

# monotonia
gen: m-extremo
caso: $f(x)=x^4-2x^2$ en el intervalo $[0,\,2]$.
r num: ¿Cuánto vale su máximo absoluto? | 8
s: $f'(x)=4x^3-4x=4x(x-1)(x+1)$. Dentro del intervalo se anula en $x=1$, y en el extremo $x=0$.
s: Candidatos: $f(0)=0$, $f(1)=-1$, $f(2)=16-8=8$.
s: El mayor es 8, en $x=2$. Ahí la derivada no es cero.
s: El menor es $-1$, en $x=1$.
clave: En un intervalo cerrado, compara también los extremos.
caza: Leer la derivada | Si $f'>0$ en un tramo, $f$ ((crece)). Si $f'(3)=0$, en 3 hay [[un máximo o un mínimo => una tangente horizontal => En $x^3$ se anula en 0 y no hay extremo.]]. Si $f'$ pasa de positiva a negativa, hay ((un máximo)). La función es máxima donde $f'$ es [[máxima => cero, con cambio de signo => Donde $f'$ es máxima, $f$ sube más deprisa.]].

# curvatura
gen: m-inflexion
caso: $f(x)=x\,e^{-x}$.
r num: ¿En qué $x$ tiene la inflexión? | 2
s: $f'(x)=e^{-x}-x\,e^{-x}=(1-x)e^{-x}$.
s: $f''(x)=-e^{-x}-(1-x)e^{-x}=(x-2)e^{-x}$.
s: $e^{-x}$ nunca es cero: solo cuenta $x-2$. Se anula en $x=2$.
s: Antes es negativa (∩) y después positiva (∪). Hay inflexión.
clave: Con exponenciales, saca factor común: el signo lo decide el otro factor.
caza: Cuenco o montaña | Si $f''>0$, la gráfica es ((un cuenco ∪)). En una inflexión cambia [[el signo de $f'$ => el signo de $f''$ => Con $f'$ cambiaría la subida.]]. Si $f''(1)=0$, en 1 [[hay inflexión => puede haber inflexión => Hay que ver si cambia de signo.]]. Donde $f'$ tiene un máximo, $f$ tiene ((una inflexión)).

# optimizacion
gen: m-corral
caso: Una caja sin tapa, de base cuadrada, tiene que tener 32 dm³. Quieres gastar el mínimo cartón.
r num: ¿Cuánto mide el lado de la base? | 4 | dm
s: Lado $x$, altura $h$. Condición: $x^2h=32$, así que $h=\frac{32}{x^2}$.
s: Cartón: base y cuatro caras. $S=x^2+4xh=x^2+\frac{128}{x}$.
s: $S'(x)=2x-\frac{128}{x^2}=0$ da $x^3=64$, y $x=4$.
s: $S''(x)=2+\frac{256}{x^3}>0$: es un mínimo.
s: La altura es $h=2$ dm y el cartón, 48 dm².
clave: Condición para despejar, función para derivar, segunda derivada para asegurar.
caza: El guion | Primero se pone nombre a ((las medidas)). La condición sirve para [[derivarla => dejar una sola letra => Se deriva lo que quieres optimizar.]]. Después se iguala a cero ((la derivada)). Al final se responde con [[el valor de $x$ => lo que pregunta el enunciado => Con sus unidades.]].

# representacion
gen: m-asintota-oblicua
caso: $f(x)=\dfrac{x^2}{x^2-4}$.
r: ¿Qué asíntotas tiene? | $x=2$, $x=-2$ e $y=1$ | $x=4$ e $y=1$ => El denominador se anula con $x^2=4$. | $x=2$, $x=-2$ e $y=0$ => Tienen el mismo grado: el límite es 1. | $x=2$, $x=-2$ y una oblicua => Si hay horizontal, no hay oblicua por ese lado.
s: Verticales: $x^2-4=0$ da $x=2$ y $x=-2$. Arriba no se anula: sí son asíntotas.
s: Horizontal: mismo grado, $\frac11=1$. $y=1$.
s: Es par: $f(-x)=f(x)$. Basta dibujar un lado.
s: Pasa por $(0,0)$, y ahí tiene un máximo relativo.
clave: Verticales, donde se anula abajo. Horizontal, el límite en el infinito.
caza: Antes de dibujar | El dominio de una fracción quita ((lo que anula el denominador)). El corte con el eje Y se halla con [[$y=0$ => $x=0$ => Con $y=0$ salen los cortes con X.]]. Si el grado de arriba es uno más que el de abajo, hay ((asíntota oblicua)). Si $f(-x)=f(x)$, la gráfica es simétrica [[respecto al origen => respecto al eje Y => Al origen es cuando sale $-f(x)$.]].

# integrales
gen: m-primitiva
caso: $\displaystyle\int\frac{x}{x^2+3}\,dx$.
r: ¿Cuánto vale? | $\frac12\ln(x^2+3)+C$ | $\ln(x^2+3)+C$ => Al derivar saldría $2x$ arriba: sobra un 2. | $2\ln(x^2+3)+C$ => El 2 tiene que dividir. | $\frac{x^2}{2}\ln(x^2+3)+C$ => No es un producto de primitivas.
s: Abajo está $x^2+3$ y su derivada es $2x$. Arriba hay $x$: casi.
s: Pon el 2 y compénsalo: $\frac12\int\frac{2x}{x^2+3}\,dx$.
s: Derivada entre función: logaritmo. $\frac12\ln(x^2+3)+C$.
s: No hace falta valor absoluto: $x^2+3$ es siempre positivo.
clave: Si la derivada de dentro casi está, pon el número que falta y compénsalo fuera.
caza: Comprobar derivando | $\int\cos x\,dx$ es [[$-\operatorname{sen}x+C$ => $\operatorname{sen}x+C$ => La derivada del seno es el coseno.]]. $\int e^{2x}\,dx$ es ((igual a $\frac12e^{2x}+C$)). $\int\frac{1}{x^2}\,dx$ es [[$\ln x^2+C$ => $-\frac1x+C$ => Es una potencia: exponente $-2$.]]. $\int 5\,dx$ es ((igual a $5x+C$)).

# tecnicas-integracion
gen: m-fracciones
caso: $\displaystyle\int x\,e^{2x}\,dx$.
r: ¿Cuánto vale? | $\frac{x}{2}e^{2x}-\frac14e^{2x}+C$ | $\frac{x^2}{2}\cdot\frac{e^{2x}}{2}+C$ => Un producto no se integra factor a factor. | $\frac{x}{2}e^{2x}+\frac14e^{2x}+C$ => El segundo término se resta. | $x\,e^{2x}-e^{2x}+C$ => Falta dividir entre 2 al integrar.
s: Producto de polinomio y exponencial: por partes, con $u=x$ y $dv=e^{2x}dx$.
s: $du=dx$ y $v=\frac12e^{2x}$.
s: $uv-\int v\,du=\frac{x}{2}e^{2x}-\frac12\int e^{2x}\,dx$.
s: Sale $\frac{x}{2}e^{2x}-\frac14e^{2x}+C$. Deriva para comprobarlo.
clave: En $u$, lo que se hace más sencillo al derivar.
caza: Qué método | $\int x\operatorname{sen}x\,dx$ va ((por partes)). $\int\frac{1}{x^2-1}\,dx$ va [[por partes => por fracciones simples => $x^2-1=(x-1)(x+1)$.]]. $\int2x\,e^{x^2}\,dx$ es ((casi inmediata)). En $\int\frac{x^2}{x-1}\,dx$ lo primero es [[buscar $A$ y $B$ => dividir => El grado de arriba es mayor.]].

# definida
gen: m-barrow
caso: $F(x)=\displaystyle\int_1^{x^2}\ln t\,dt$, con $x>0$.
r: ¿Cuánto vale $F'(x)$? | $4x\ln x$ | $\ln x^2$ => Falta la derivada del límite, $2x$. | $\frac{1}{x^2}\cdot2x$ => Se sustituye, no se deriva, lo de dentro. | $2x\ln x$ => $\ln x^2$ es $2\ln x$: falta un 2.
s: Teorema fundamental: se sustituye $t$ por el límite de arriba. $\ln(x^2)$.
s: El límite es otra función: multiplica por su derivada, $2x$.
s: $F'(x)=2x\ln(x^2)$.
s: Como $\ln(x^2)=2\ln x$, queda $4x\ln x$.
clave: Sustituye arriba y multiplica por la derivada de arriba.
caza: Con signo | Si la función está bajo el eje, la integral sale ((negativa)). $\int_a^af(x)\,dx$ vale [[$f(a)$ => $0$ => No hay anchura.]]. $\int_{-3}^{3}x^3\,dx$ vale ((0, por simetría)). La constante $C$ en Barrow [[hay que calcularla => se anula al restar => Sale arriba y abajo.]].

# areas
gen: m-area-curvas
caso: Área entre $y=x^2-4$ y el eje X, desde $x=0$ hasta $x=3$.
r num: ¿Cuánto vale, con dos decimales? | 7,67 | u²
s: La curva corta al eje en $x=2$: hay que partir ahí.
s: De 0 a 2 está por debajo: $\int_0^2(x^2-4)\,dx=\frac83-8=-\frac{16}{3}$. El área es $\frac{16}{3}$.
s: De 2 a 3 está por encima: $\int_2^3(x^2-4)\,dx=(9-12)-\left(\frac83-8\right)=\frac73$.
s: Total: $\frac{16}{3}+\frac73=\frac{23}{3}\approx7{,}67$ u². Sin partir saldría $-3$.
clave: Busca siempre los cortes antes de integrar.
caza: Pasos | Los límites salen de ((igualar las dos curvas)). Se integra [[abajo menos arriba => arriba menos abajo => Al revés sale negativo.]]. Para saber cuál va arriba, ((prueba un número de en medio)). Si las curvas se cruzan dentro, [[basta una integral => hay que partir => En cada trozo manda una.]].

# economia
gen: m-beneficio
caso: El coste de hacer $x$ sillas es $C(x)=x^2+10x+400$ €.
r num: ¿Para cuántas sillas es mínimo el coste medio? | 20 | sillas
s: Coste medio: coste entre unidades. $\bar C(x)=x+10+\frac{400}{x}$.
s: $\bar C'(x)=1-\frac{400}{x^2}=0$ da $x^2=400$.
s: $x=20$, porque las unidades son positivas.
s: $\bar C''(x)=\frac{800}{x^3}>0$: es un mínimo. Vale $20+10+20=50$ € por silla.
clave: Coste medio: primero divide y después deriva.
caza: Palabras | El beneficio es ((ingreso menos coste)). El ingreso marginal es [[el ingreso medio => la derivada del ingreso => Lo que añade una unidad más.]]. El beneficio es máximo cuando el ingreso marginal es ((igual al coste marginal)). Los costes fijos [[cambian => no cambian => Su derivada es cero.]] el número de unidades que más te conviene.

# estrategia-ana
gen: m-parametros
caso: «$f(x)=x^3+ax^2+bx+c$ pasa por $(0,2)$, y su tangente en ese punto es $y=5x+2$».
r: ¿Qué datos salen de ahí? | $c=2$ y $b=5$ | $c=2$ y $a=5$ => La pendiente en 0 es $f'(0)=b$. | $c=5$ y $b=2$ => 5 es la pendiente y 2, la altura.
s: Pasa por $(0,2)$: $f(0)=c=2$.
s: La tangente tiene pendiente 5: $f'(0)=5$.
s: $f'(x)=3x^2+2ax+b$, así que $f'(0)=b=5$.
s: Para $a$ falta otro dato.
clave: Cuenta incógnitas y cuenta datos: tienen que ser los mismos.
caza: Frase y ecuación | «Tiene un extremo en $x=1$» es ((igual a $f'(1)=0$)). «Tiene una inflexión en $x=2$» es [[$f'(2)=0$ => $f''(2)=0$ => La inflexión mira la segunda derivada.]]. «Pasa por $(3,1)$» es [[$f(1)=3$ => $f(3)=1$ => Primero la $x$.]]. «La tangente es paralela a $y=2x$» es ((pendiente 2)).

# muestreo
gen: m-estratos
caso: Quieres saber qué opina un instituto del comedor. Preguntas a los 60 primeros que entran a comer.
r: ¿Qué le pasa a la muestra? | Está sesgada: falta gente | Es demasiado pequeña => Con 6000 iguales el fallo sería el mismo. | Es una muestra estratificada => Habría que repartir por grupos y elegir al azar.
s: Quien no come allí no puede salir elegido.
s: Y quizá no come allí porque no le gusta.
s: Por eso está sesgada, tenga el tamaño que tenga.
s: Arreglo: una lista de todo el centro y elegir al azar.
clave: Todos tienen que poder salir.
caza: Palabras | La media de toda la población es ((un parámetro)). La media de la muestra es [[un parámetro => un estadístico => Cambia de una muestra a otra.]]. Elegir uno de cada diez en una lista es muestreo ((sistemático)). Sortear clases enteras y preguntar a todos es [[estratificado => por conglomerados => En el estratificado eliges algunos de cada grupo.]].

# media-muestral
gen: m-media-muestral
caso: Los paquetes de arroz pesan $N(1000,\,20)$ gramos. Coges 100 y haces la media. En la tabla, $P(Z\leq1)=0{,}8413$.
r num: ¿Qué probabilidad hay de que la media pase de 1002 g? | 0,1587
s: La media de 100 paquetes es $N\left(1000,\,\frac{20}{\sqrt{100}}\right)=N(1000,\,2)$.
s: Tipifica con esa desviación: $z=\frac{1002-1000}{2}=1$.
s: Piden la derecha: $1-0{,}8413=0{,}1587$.
s: Con un solo paquete sería $z=0{,}1$: mucho más fácil pasarse.
clave: Un paquete, $\sigma$. La media de $n$, $\frac{\sigma}{\sqrt n}$.
vf: Cuánto baila
+ Con muestras grandes la media es casi normal aunque los datos no lo sean => Es el teorema central del límite.
- Con el doble de datos la desviación se reduce a la mitad => Hacen falta cuatro veces más.
- La media de las medias muestrales es menor que la de la población => Es la misma.

# intervalos
gen: m-intervalo
caso: Con la misma muestra calculas un intervalo del 90 % y otro del 99 %.
r: ¿Cuál es más ancho? | El del 99 % | El del 90 % => Con menos confianza, la red puede ser más pequeña. | Miden lo mismo => Solo si tienen la misma $z$.
s: El 90 % usa $z=1{,}645$ y el 99 %, $2{,}575$.
s: El error es $z\cdot\frac{\sigma}{\sqrt n}$: crece con $z$.
s: Para estar más seguro de pescar la media, hace falta una red más ancha.
s: Para estrecharlo sin perder confianza: más datos.
clave: Más confianza, más ancho. Más datos, más estrecho.
caza: Qué quiere decir | Un 95 % quiere decir que, de cada 100 intervalos así, unos ((95 contienen la media)). El centro del intervalo es [[la media de la población => la media de la muestra => La de la población no la conoces.]]. Si el intervalo es $(20,\,30)$, el error máximo es [[10 => 5 => Es la mitad de la anchura.]]. Para el 95 %, $z$ vale ((1,96)).

# tamano
gen: m-tamano
caso: Con 100 personas el error máximo es 6. Quieres que sea 2, con la misma confianza.
r num: ¿Cuántas personas necesitas? | 900 | personas
s: El error se divide entre $\sqrt n$.
s: Lo quieres 3 veces menor: $\sqrt n$ tiene que ser 3 veces mayor.
s: Entonces $n$ es $3^2=9$ veces mayor.
s: $100\cdot9=900$.
clave: Un tercio de error cuesta nueve veces más gente.
caza: Despejar | $n$ es ((el cuadrado de $\frac{z\sigma}{E}$)). Si sale 61,2, necesitas [[61 => 62 => Con 61 no llegas a la precisión pedida.]]. Si la confianza sube, $n$ ((sube)). Si $\sigma$ es menor, $n$ [[sube => baja => Los datos se parecen más entre sí.]].

# proporcion
gen: m-proporcion
caso: Quieres estimar una proporción con error máximo 0,03 y confianza del 95 %. No tienes datos previos.
r num: ¿A cuántas personas preguntas como mínimo? | 1068 | personas
s: Sin datos, usa $\hat p=0{,}5$: es el caso peor.
s: $n=\left(\frac{1{,}96}{0{,}03}\right)^2\cdot0{,}5\cdot0{,}5$.
s: Sale $1067{,}1$.
s: Hacia arriba: 1068.
clave: Con 0,5 nunca te quedas corto.
caza: De la muestra a la proporción | Si 30 de 120 dicen que sí, $\hat p$ es ((0,25)). El producto $\hat p(1-\hat p)$ es mayor cuando $\hat p$ vale [[1 => 0,5 => Con 1 daría cero.]]. El intervalo se centra en ((la proporción de la muestra)). Para la proporción hace falta [[que te den $\sigma$ => solo $\hat p$ y $n$ => La desviación sale de $\hat p$.]].

# estrategia-est
gen: m-intervalo
caso: «El tiempo de espera es normal con varianza 25. En 100 clientes la media es 12 minutos. Halla el intervalo del 95 %».
r: ¿Qué $\sigma$ usas? | 5 | 25 => Es la varianza: falta la raíz. | 0,5 => Es $\frac{\sigma}{\sqrt n}$: viene después. | 12 => Es la media de la muestra.
s: Varianza 25: $\sigma=\sqrt{25}=5$.
s: $\frac{\sigma}{\sqrt n}=\frac{5}{10}=0{,}5$.
s: $E=1{,}96\cdot0{,}5=0{,}98$.
s: Intervalo: $(11{,}02;\,12{,}98)$ minutos.
clave: Subraya si pone varianza o desviación típica.
caza: La frase final | «Con una confianza del 95 %, la media ((de la población)) está entre 11,02 y 12,98 minutos». Decir «el 95 % de los clientes espera entre 11,02 y 12,98» es [[lo mismo => un error => El intervalo habla de la media, no de cada cliente.]]. Con 400 clientes en vez de 100, el intervalo sería ((la mitad de ancho)). Si piden el tamaño, se redondea [[al más cercano => hacia arriba => Siempre.]].

# vectores
gen: m-punto-medio
gen: m-modulo
caso: $A(1,2,0)$, $B(3,5,1)$ y $C(7,11,k)$.
r num: ¿Para qué valor de $k$ están alineados? | 3
s: Alineados quiere decir que $\overrightarrow{AB}$ y $\overrightarrow{AC}$ van en la misma dirección.
s: $\overrightarrow{AB}=(2,3,1)$ y $\overrightarrow{AC}=(6,9,k)$.
s: $6=3\cdot2$ y $9=3\cdot3$: el segundo es el triple.
s: $k=3\cdot1=3$.
clave: Misma dirección: el mismo número multiplica las tres coordenadas.

# productos
gen: m-perpendicular
gen: m-vectorial
caza: Tres productos | El escalar da ((un número)). El vectorial da [[un número => un vector => Perpendicular a los dos.]]. $\vec u\times\vec v$ es [[igual a $\vec v\times\vec u$ => el opuesto de $\vec v\times\vec u$ => Al cambiar el orden cambia el signo.]]. Si el producto mixto es 0, los tres vectores ((están en un mismo plano)). Si el escalar es 0, los vectores son [[paralelos => perpendiculares => Paralelos es cuando se anula el vectorial.]].

# rectas
gen: m-parametrica
caso: Una recta es el corte de $x+y-z=0$ y $2x-y+z=3$.
r: ¿Cuál es un vector director? | $(0,\,-3,\,-3)$ | $(1,\,1,\,-1)$ => Es la normal del primer plano. | $(3,\,0,\,0)$ => Eso es sumar las normales.
s: La recta está en los dos planos: es perpendicular a las dos normales.
s: Normales: $(1,1,-1)$ y $(2,-1,1)$.
s: Producto vectorial: $(1\cdot1-(-1)\cdot(-1),\;-(1\cdot1-(-1)\cdot2),\;1\cdot(-1)-1\cdot2)=(0,-3,-3)$.
s: Se puede simplificar: $(0,1,1)$ da la misma dirección.
clave: Dos planos: director, el producto vectorial de las normales.
caza: Formas | De $\frac{x-1}{2}=\frac{y+3}{4}=z$, un punto es ((el $(1,-3,0)$)). El director es [[$(2,4,0)$ => $(2,4,1)$ => $z$ es $\frac{z}{1}$.]]. Una recta tiene [[un solo director => infinitos directores => Todos proporcionales.]]. En paramétricas, con $t=0$ sale ((el punto de partida)).

# planos
gen: m-plano-punto
caso: Un plano pasa por $A(1,0,0)$, $B(0,2,0)$ y $C(0,0,3)$.
r: ¿Cuál es su ecuación? | $6x+3y+2z=6$ | $x+2y+3z=6$ => En $A$ daría 1, no 6. | $6x+3y+2z=0$ => Pasaría por el origen, no por $A$.
s: Dos vectores: $\overrightarrow{AB}=(-1,2,0)$ y $\overrightarrow{AC}=(-1,0,3)$.
s: Normal: su producto vectorial, $(6,3,2)$.
s: $6x+3y+2z+D=0$ y pasa por $A$: $6+D=0$, $D=-6$.
s: Comprueba con $B$: $3\cdot2=6$, y con $C$: $2\cdot3=6$.
clave: Tres puntos, dos vectores, una normal.
caza: Qué normal | La normal de $2x-z=5$ es [[$(2,-1,5)$ => $(2,0,-1)$ => Falta la $y$, y el 5 no cuenta.]]. Dos planos paralelos tienen ((normales proporcionales)). Un plano perpendicular a una recta tiene por normal ((el director de la recta)). Si un plano contiene a una recta, su normal y el director son [[paralelos => perpendiculares => La recta está tumbada en el plano.]].

# posiciones
gen: m-corte
caso: $r$ pasa por $(0,0,0)$ con director $(1,1,0)$. $s$ pasa por $(0,0,2)$ con director $(1,-1,0)$.
r: ¿Cómo están? | Se cruzan | Se cortan => El determinante con el vector que une los puntos no es 0. | Son paralelas => Los directores no son proporcionales. | Coinciden => No comparten ni la dirección.
s: $(1,1,0)$ y $(1,-1,0)$ no son proporcionales: ni paralelas ni coincidentes.
s: Vector de un punto a otro: $(0,0,2)$.
s: $\begin{vmatrix}1&1&0\\1&-1&0\\0&0&2\end{vmatrix}=-4\neq0$.
s: No están en un mismo plano: se cruzan.
clave: Direcciones distintas: determinante cero, se cortan; distinto de cero, se cruzan.
caza: Recta y plano | Si $\vec d\cdot\vec n\neq0$, la recta y el plano ((se cortan)). Si es 0, la recta es [[perpendicular => paralela o está contenida => Mira si un punto suyo está en el plano.]]. Tres planos con rangos 2 y 3 [[se cortan en una recta => no tienen puntos comunes => Los rangos no coinciden.]]. Tres planos con rango 3 se cortan ((en un punto)).

# angulos
gen: m-angulo
caso: Recta con director $(1,0,1)$ y plano $x=5$.
r num: ¿Qué ángulo forman? | 45 | °
s: Recta con plano: se usa el seno, con el director y la normal.
s: La normal de $x=5$ es $(1,0,0)$.
s: $\operatorname{sen}\alpha=\frac{|1\cdot1+0+0|}{\sqrt2\cdot1}=\frac{1}{\sqrt2}$.
s: $\alpha=45°$.
clave: Si aparece una recta y un plano, seno.
caza: Coseno o seno | Entre dos rectas se usa ((el coseno)). Entre dos planos, con ((las normales)), [[el seno => el coseno => Las dos son normales: misma cosa.]]. El valor absoluto hace que salga [[el ángulo grande => el ángulo pequeño => Entre 0° y 90°.]]. Si $\cos\alpha=0$, son ((perpendiculares)).

# distancias
gen: m-distancia-plano
caso: Punto $P(1,2,2)$ y recta que pasa por el origen con director $(1,0,0)$.
r num: ¿A qué distancia están, con dos decimales? | 2,83
s: Distancia de punto a recta: $\frac{|\overrightarrow{AP}\times\vec d|}{|\vec d|}$, con $A$ en la recta.
s: $\overrightarrow{AP}=(1,2,2)$. Producto vectorial con $(1,0,0)$: $(0,2,-2)$.
s: Módulo: $\sqrt{0+4+4}=\sqrt8$. Divide entre $|\vec d|=1$.
s: $\sqrt8\approx2{,}83$. Tiene sentido: es lo que se aparta del eje X.
clave: Paralelogramo entre su base: la altura.
caza: Reducir a lo conocido | La distancia entre dos planos paralelos es la de ((un punto de uno al otro)). Si dos rectas se cortan, su distancia es ((0)). Entre rectas que se cruzan se usa [[el producto escalar => el producto mixto => Volumen entre el área de la base.]]. De un punto a un plano se divide entre [[el módulo del punto => el módulo de la normal => $\sqrt{A^2+B^2+C^2}$.]].

# proyecciones
gen: m-simetrico
caso: Proyecta $P(3,1,4)$ sobre la recta que pasa por el origen con director $(0,0,1)$.
r: ¿Qué punto sale? | $(0,0,4)$ | $(3,1,0)$ => Es la proyección sobre el plano $z=0$. | $(0,0,0)$ => Ese punto no está a la altura de $P$.
s: Un punto de la recta es $(0,0,t)$.
s: El vector de ahí a $P$ es $(3,1,4-t)$, y tiene que ser perpendicular a la recta.
s: $(3,1,4-t)\cdot(0,0,1)=4-t=0$, así que $t=4$.
s: La proyección es $(0,0,4)$.
clave: Punto genérico, vector hasta $P$ y producto escalar cero.
caza: Espejo | Para proyectar en un plano se baja por ((la normal)). Para proyectar en una recta se usa [[un plano paralelo => un plano perpendicular => Que pase por $P$.]]. El simétrico es [[$M-P$ => $2M-P$ => $M$ es el punto medio.]]. La distancia de $P$ al plano es la misma que la de ((su simétrico)).

# areas-volumenes
gen: m-triangulo
gen: m-tetraedro
caso: $A(1,0,0)$, $B(0,2,0)$, $C(0,0,1)$ y $D(k,k,k)$, con $k>1$. El tetraedro tiene volumen 1.
r: ¿Qué ecuación da $k$? | $|5k-2|=6$ | $|5k-2|=1$ => Falta el 6: el tetraedro es la sexta parte. | $5k-2=0$ => Eso daría volumen cero: los cuatro en un plano.
s: Vectores desde $A$: $(-1,2,0)$, $(-1,0,1)$ y $(k-1,k,k)$.
s: Determinante: $\begin{vmatrix}-1&2&0\\-1&0&1\\k-1&k&k\end{vmatrix}=5k-2$.
s: $\frac{|5k-2|}{6}=1$, así que $|5k-2|=6$.
s: Sale $k=\frac85$ o $k=-\frac45$. Con $k>1$, $k=\frac85$.
clave: Un valor absoluto con incógnita abre dos casos: resuelve los dos.

# estrategia-geo
gen: m-corte
caso: «Halla el plano que contiene a la recta $r$ y es perpendicular al plano $\pi$».
r: ¿Qué normal usas? | $\vec d_r\times\vec n_\pi$ | $\vec n_\pi$ => Saldría un plano paralelo a $\pi$. | $\vec d_r$ => Saldría un plano perpendicular a $r$, que no la contiene. | $\vec d_r\cdot\vec n_\pi$ => Es un número, no un vector.
s: Contiene a $r$: su director está tumbado en el plano.
s: Es perpendicular a $\pi$: la normal de $\pi$ también está tumbada en él.
s: La normal del plano es perpendicular a las dos: producto vectorial.
s: El punto lo pone la recta.
clave: Busca dos vectores que estén dentro del plano y multiplícalos.
caza: Traducir | «Perpendicular al plano» quiere decir director igual a ((la normal)). «Paralela a dos planos» quiere decir director igual a [[la suma de las normales => el producto vectorial de las normales => Tiene que ser perpendicular a las dos.]]. «El punto de la recta más cercano a $P$» es ((una proyección)). «Equidista de $A$ y $B$» describe [[una recta => un plano => En el espacio, el plano mediador.]].

# sucesos
gen: m-union
caso: Tiras dos dados y sumas.
r num: ¿Qué probabilidad hay de que la suma sea 5? Escribe una fracción o un decimal. | 1/9
s: Casos posibles: $6\cdot6=36$, contando cuál es cada dado.
s: Suman 5: $(1,4)$, $(2,3)$, $(3,2)$ y $(4,1)$. Cuatro.
s: $\frac{4}{36}=\frac19\approx0{,}11$.
s: Si cuentas solo «1 y 4» y «2 y 3», te dejas la mitad.
clave: Imagina los dados de dos colores: $(1,4)$ y $(4,1)$ son distintos.
caza: Zonas | $P(A\cup B)$ es [[$P(A)+P(B)$ => $P(A)+P(B)-P(A\cap B)$ => Lo de en medio se contaba dos veces.]]. $P(\overline A)$ es ((igual a $1-P(A)$)). «Ni $A$ ni $B$» es [[$\overline{A\cap B}$ => $\overline{A\cup B}$ => Fuera de los dos círculos.]]. Si $A$ y $B$ no pueden pasar a la vez, son ((incompatibles)).

# condicionada
gen: m-condicionada
caso: $P(A)=0{,}5$, $P(B)=0{,}4$ y $P(A\cap B)=0{,}2$.
r: ¿Cómo son $A$ y $B$? | Independientes | Incompatibles => Entonces $P(A\cap B)$ sería 0. | Dependientes => Saber que pasa $B$ no cambia $A$: $\frac{0{,}2}{0{,}4}=0{,}5$.
s: Compara $P(A\cap B)$ con $P(A)\cdot P(B)$.
s: $0{,}5\cdot0{,}4=0{,}2$. Coinciden.
s: También: $P(A\mid B)=\frac{0{,}2}{0{,}4}=0{,}5=P(A)$.
s: Saber que ha pasado $B$ no cambia nada.
clave: Independientes: la intersección es el producto.
caza: Qué va abajo | $P(A\mid B)$ se lee «$A$ ((sabiendo $B$))». Se calcula dividiendo entre [[$P(A)$ => $P(B)$ => Abajo va lo que ya sabes.]]. Sin devolver la bola, la segunda extracción es ((dependiente)). «De los que aprueban, qué parte estudia» es [[$P(\text{aprueba}\mid\text{estudia})$ => $P(\text{estudia}\mid\text{aprueba})$ => El total son los que aprueban.]].

# bayes
gen: m-bayes
caso: Una prueba acierta el 99 % de las veces, con personas enfermas y con sanas. La enfermedad la tiene 1 de cada 1000 personas. Te sale positiva.
r: ¿Qué es más probable? | Que no tengas la enfermedad | Que la tengas, con un 99 % => Ese es $P(\text{positivo}\mid\text{enfermo})$, al revés. | Las dos cosas por igual => Haz la cuenta con 100 000 personas.
s: Imagina 100 000 personas: 100 enfermas y 99 900 sanas.
s: Positivos entre las enfermas: 99.
s: Positivos falsos entre las sanas: el 1 % de 99 900, 999.
s: $\frac{99}{99+999}\approx0{,}09$. Un positivo de cada once es verdadero: por eso se repite la prueba.
clave: Si algo es mucho más raro que los fallos de la prueba, casi todos los avisos son falsas alarmas.
caza: Dos preguntas | «¿Qué probabilidad hay de que salga defectuosa?» pide ((probabilidad total)). «Ha salido defectuosa: ¿de qué máquina es?» pide ((Bayes)). En un árbol, a lo largo de un camino se [[suma => multiplica => Se suman los caminos entre sí.]]. Las ramas que salen de un mismo punto suman [[0,5 => 1 => Alguna de ellas tiene que pasar.]].

# binomial
gen: m-binomial
gen: m-al-menos
caza: Reconocerla | Sacar 5 cartas ((devolviéndolas)) y contar los ases es binomial. Sacarlas sin devolver [[también lo es => no lo es => La probabilidad cambia en cada carta.]]. Tirar un dado hasta que salga un 6 [[es binomial => no es binomial => El número de tiradas no está fijado.]]. La media es ((igual a $np$)) y la desviación, ((la raíz de $npq$)).

# normal
gen: m-tipificar
caso: Las alturas son $N(170,\,8)$. En la tabla, $P(Z\leq1{,}28)=0{,}9$.
r num: ¿A partir de qué altura está el 10 % más alto? | 180,24 | cm
s: El 10 % más alto deja un 90 % por debajo.
s: Busca 0,9 dentro de la tabla: $z=1{,}28$.
s: Deshaz la tipificación: $x=\mu+z\sigma=170+1{,}28\cdot8$.
s: $x=180{,}24$ cm.
clave: Si te dan el porcentaje, la tabla se lee al revés.
caza: La campana | $P(Z>1)$ es [[$P(Z\leq1)$ => $1-P(Z\leq1)$ => La tabla da la izquierda.]]. $P(Z\leq-1)$ es ((igual a $P(Z\geq1)$)). $P(X=170)$ en una normal vale [[0,5 => 0 => Un punto no tiene área.]]. Al tipificar se resta ((la media)) y se divide entre [[la varianza => la desviación típica => La raíz de la varianza.]].

# aprox-normal
gen: m-aprox
caso: $X$ es una binomial y quieres $P(X\geq60)$ con la normal $X'$.
r: ¿Qué escribes? | $P(X'\geq59{,}5)$ | $P(X'\geq60{,}5)$ => Dejaría fuera la barra del 60. | $P(X'\geq60)$ => Cortaría la barra por la mitad.
s: En la binomial, el 60 es una barra que va de 59,5 a 60,5.
s: «Mayor o igual» incluye esa barra.
s: Para que entre entera, empieza en 59,5.
s: «Mayor que 60», en cambio, empezaría en 60,5.
clave: Dibuja la barra y decide si entra o no.
caza: Cuándo se puede | Se cambia si $np$ y $nq$ ((llegan a 5)). Con $n=20$ y $p=0{,}1$ [[se puede => no se puede => $np=2$.]]. La normal tiene media ((igual a $np$)). $P(X=40)$ se escribe [[$P(X'=40)$ => $P(39{,}5\leq X'\leq40{,}5)$ => Un punto suelto valdría cero.]].

# estrategia-prob
gen: m-bayes
caso: «Un examen tiene 10 preguntas con 4 opciones. Contestas al azar. ¿Qué probabilidad hay de acertar 3?».
r: ¿Qué herramienta usas? | Binomial | Bayes => No sabes un resultado y buscas la causa. | Normal => Con $n=10$, $np=2{,}5$: no se puede aproximar.
s: Se repite lo mismo 10 veces.
s: Solo hay dos resultados: aciertas o fallas.
s: La probabilidad es siempre $\frac14$.
s: $B(10;\,0{,}25)$, y $P(X=3)=\binom{10}{3}\cdot0{,}25^3\cdot0{,}75^7\approx0{,}25$.
clave: Repetir, dos resultados, misma probabilidad: binomial.
caza: Pistas | «Al menos uno» se hace por ((el contrario)). «Sabiendo que» anuncia [[una unión => una condicionada => El total cambia.]]. «Se elige una caja y luego una bola» pide ((un árbol)). Una probabilidad de 1,2 es [[muy alta => imposible => Nunca pasa de 1.]].
`);
