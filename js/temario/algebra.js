/* Temario · Bloque de Álgebra (Matemáticas II y Matemáticas Aplicadas a las CCSS II).
   $...$ y $$...$$ se renderizan con KaTeX. <div data-w="nombre"></div> inserta un widget. */

TOPIC({
  id: 'matrices',
  title: 'Matrices: tipos y operaciones',
  sub: 'Qué es una matriz, los tipos que debes reconocer y cómo se suman, multiplican y trasponen sin caer en las trampas de la no conmutatividad',
  html: R`
<p>Una matriz es, en el fondo, una <b>tabla de números ordenada</b>. Sirve para guardar información de forma compacta (precios de varios productos en varias tiendas, coeficientes de un sistema, una transformación del plano…) y, sobre todo, para <b>operar con toda esa información a la vez</b>. Casi todo el bloque de Álgebra (determinantes, inversa, rango, sistemas) se apoya en lo que veas aquí, así que merece la pena dominar las operaciones con soltura y sin errores de cuentas.</p>

<h3>Definición y notación</h3>
<div class="box def"><b>Definición</b> Una <b>matriz de dimensión</b> $m\times n$ es una tabla de $m\cdot n$ números reales dispuestos en $m$ <b>filas</b> y $n$ <b>columnas</b>:
$$A=(a_{ij})=\begin{pmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}\end{pmatrix}$$
El elemento $a_{ij}$ está en la <b>fila $i$</b> y la <b>columna $j$</b> (primero fila, luego columna; como en «filas y columnas», por orden alfabético).</div>
<p>Dos matrices son <b>iguales</b> si tienen la misma dimensión y coinciden elemento a elemento. Por eso una igualdad matricial $2\times 2$ equivale a <b>cuatro ecuaciones</b> numéricas: es la herramienta básica para hallar parámetros.</p>
<div class="box ex"><b>Ejemplo</b> $\begin{pmatrix}x+y&2\\3&x-y\end{pmatrix}=\begin{pmatrix}5&2\\3&1\end{pmatrix}\iff x+y=5,\; x-y=1\iff x=3,\;y=2.$</div>

<h3>Tipos de matrices que debes reconocer</h3>
<div class="tw"><table class="t">
<tr><th>Tipo</th><th>Definición</th><th>Ejemplo</th></tr>
<tr><td>Fila</td><td>Una sola fila ($1\times n$)</td><td>$\begin{pmatrix}1&-2&4\end{pmatrix}$</td></tr>
<tr><td>Columna</td><td>Una sola columna ($m\times 1$)</td><td>$\begin{pmatrix}3\\0\\-1\end{pmatrix}$</td></tr>
<tr><td>Nula $O$</td><td>Todos sus elementos son 0</td><td>$\begin{pmatrix}0&0\\0&0\end{pmatrix}$</td></tr>
<tr><td>Cuadrada de orden $n$</td><td>Mismo nº de filas que de columnas. Su <b>diagonal principal</b> son los $a_{ii}$</td><td>$\begin{pmatrix}1&2\\3&4\end{pmatrix}$</td></tr>
<tr><td>Triangular superior / inferior</td><td>Cuadrada con ceros por debajo / por encima de la diagonal</td><td>$\begin{pmatrix}1&5&2\\0&3&-1\\0&0&2\end{pmatrix}$</td></tr>
<tr><td>Diagonal</td><td>Cuadrada con ceros fuera de la diagonal</td><td>$\begin{pmatrix}2&0\\0&-3\end{pmatrix}$</td></tr>
<tr><td>Escalar</td><td>Diagonal con todos los elementos de la diagonal iguales: $kI$</td><td>$\begin{pmatrix}5&0\\0&5\end{pmatrix}$</td></tr>
<tr><td>Identidad $I_n$</td><td>Diagonal con unos. Es el «1» de las matrices: $AI=IA=A$</td><td>$\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}$</td></tr>
<tr><td>Simétrica</td><td>$A^t=A$, es decir, $a_{ij}=a_{ji}$ (espejo respecto de la diagonal)</td><td>$\begin{pmatrix}1&4&0\\4&2&-3\\0&-3&5\end{pmatrix}$</td></tr>
<tr><td>Antisimétrica</td><td>$A^t=-A$: $a_{ij}=-a_{ji}$ y, por tanto, <b>diagonal nula</b></td><td>$\begin{pmatrix}0&2&-1\\-2&0&3\\1&-3&0\end{pmatrix}$</td></tr>
</table></div>
<div class="box tip"><b>Truco</b> Toda matriz cuadrada se descompone como suma de una simétrica y una antisimétrica: $A=\underbrace{\tfrac12(A+A^t)}_{\text{simétrica}}+\underbrace{\tfrac12(A-A^t)}_{\text{antisimétrica}}$. Por ejemplo, $\begin{pmatrix}1&4\\2&3\end{pmatrix}=\begin{pmatrix}1&3\\3&3\end{pmatrix}+\begin{pmatrix}0&1\\-1&0\end{pmatrix}$.</div>

<h3>Suma y producto por un número</h3>
<ul>
<li><b>Suma</b> (solo con la <b>misma dimensión</b>): se suman los elementos que ocupan la misma posición, $(A+B)_{ij}=a_{ij}+b_{ij}$.</li>
<li><b>Producto por un escalar</b> $k$: se multiplican <b>todos</b> los elementos por $k$, $(kA)_{ij}=k\,a_{ij}$.</li>
</ul>
<p>Estas operaciones se comportan como con números: la suma es conmutativa y asociativa, el neutro es $O$, el opuesto de $A$ es $-A$, y $k(A+B)=kA+kB$, $(k+h)A=kA+hA$, $k(hA)=(kh)A$.</p>
<div class="box ex"><b>Ejemplo</b> $2\begin{pmatrix}1&-1\\0&3\end{pmatrix}-3\begin{pmatrix}2&0\\1&1\end{pmatrix}=\begin{pmatrix}2-6&-2-0\\0-3&6-3\end{pmatrix}=\begin{pmatrix}-4&-2\\-3&3\end{pmatrix}$</div>

<h3>Producto de matrices</h3>
<div class="box def"><b>Definición</b> Si $A$ es $m\times n$ y $B$ es $n\times p$, el producto $C=AB$ es la matriz $m\times p$ con
$$c_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\dots+a_{in}b_{nj}=(\text{fila } i \text{ de } A)\cdot(\text{columna } j \text{ de } B).$$
Solo existe si el <b>nº de columnas de $A$ = nº de filas de $B$</b>: $\;(m\times \boxed{n})\cdot(\boxed{n}\times p)=m\times p$.</div>
<p>La idea es «<b>fila por columna</b>»: recorres la fila $i$ de $A$ y la columna $j$ de $B$ a la vez, multiplicas parejas y sumas. Mira la animación: cada casilla del resultado nace de una fila y una columna.</p>
<div data-w="producto"></div>
<div class="worked"><div class="wt">Ejemplo resuelto · producto en los dos órdenes</div>
<p>Sean $A=\begin{pmatrix}1&2&0\\-1&3&1\end{pmatrix}$ y $B=\begin{pmatrix}2&1\\0&-1\\3&4\end{pmatrix}$. Calcula, si es posible, $AB$ y $BA$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Dimensiones:</b> $A$ es $2\times 3$ y $B$ es $3\times 2$. $AB$: $(2\times3)(3\times2)$ ⇒ existe y es $2\times 2$. $BA$: $(3\times2)(2\times3)$ ⇒ existe y es $3\times 3$.</li>
<li><b>$AB$, fila 1:</b> $c_{11}=1\cdot2+2\cdot0+0\cdot3=2$; $\;c_{12}=1\cdot1+2\cdot(-1)+0\cdot4=-1$.</li>
<li><b>$AB$, fila 2:</b> $c_{21}=(-1)\cdot2+3\cdot0+1\cdot3=1$; $\;c_{22}=(-1)\cdot1+3\cdot(-1)+1\cdot4=0$.</li>
<li><b>$BA$:</b> fila 1 de $B$, $(2,1)$, por las columnas de $A$: $2-1=1$, $4+3=7$, $0+1=1$. Fila 2, $(0,-1)$: $1,\,-3,\,-1$. Fila 3, $(3,4)$: $3-4=-1$, $6+12=18$, $0+4=4$.</li>
</ol>
<p class="result">Resultado: $AB=\begin{pmatrix}2&-1\\1&0\end{pmatrix}$, $\quad BA=\begin{pmatrix}1&7&1\\1&-3&-1\\-1&18&4\end{pmatrix}$. ¡Ni siquiera tienen la misma dimensión!</p></details></div>

<h3>Propiedades del producto (y las que NO tiene)</h3>
<div class="tw"><table class="t">
<tr><th>Sí se cumple</th><th>NO se cumple en general</th></tr>
<tr><td>Asociativa: $(AB)C=A(BC)$</td><td>Conmutativa: $AB\neq BA$</td></tr>
<tr><td>Distributiva: $A(B+C)=AB+AC$, $(A+B)C=AC+BC$</td><td>$AB=O\Rightarrow A=O$ o $B=O$ (hay <b>divisores de cero</b>)</td></tr>
<tr><td>Elemento neutro: $AI=IA=A$</td><td>Simplificar: $AB=AC\not\Rightarrow B=C$</td></tr>
<tr><td>$k(AB)=(kA)B=A(kB)$</td><td>$(AB)^2=A^2B^2$</td></tr>
</table></div>
<div class="box ex"><b>No conmutatividad</b> Con $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, $B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$: $AB=\begin{pmatrix}2&1\\1&1\end{pmatrix}$ pero $BA=\begin{pmatrix}1&1\\1&2\end{pmatrix}$.</div>
<div class="box ex"><b>Divisores de cero</b> $\begin{pmatrix}1&1\\1&1\end{pmatrix}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}$ sin que ninguna de las dos sea nula. Por eso, en una ecuación matricial, de $AX=O$ no puedes deducir $X=O$ salvo que $A$ tenga inversa.</div>

<h3>Identidades notables con matrices</h3>
<p>Como el orden importa, al desarrollar hay que <b>mantener el orden de los factores</b>:</p>
$$(A+B)^2=(A+B)(A+B)=A^2+AB+BA+B^2$$
$$(A-B)^2=A^2-AB-BA+B^2,\qquad (A+B)(A-B)=A^2-AB+BA-B^2$$
<p>Solo si $AB=BA$ (las matrices <b>conmutan</b>) se recuperan las fórmulas de siempre: $(A+B)^2=A^2+2AB+B^2$ y $(A+B)(A-B)=A^2-B^2$. Un caso en que siempre conmutan: cuando una de ellas es $I$ o $kI$. Por eso $(A+I)^2=A^2+2A+I$ es <b>siempre</b> cierta.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Con $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ y $B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$, comprueba si $(A+B)^2=A^2+2AB+B^2$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Lado izquierdo:</b> $A+B=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, $\;(A+B)^2=\begin{pmatrix}4+1&2+2\\2+2&1+4\end{pmatrix}=\begin{pmatrix}5&4\\4&5\end{pmatrix}$.</li>
<li><b>Piezas:</b> $A^2=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, $B^2=\begin{pmatrix}1&0\\2&1\end{pmatrix}$, $AB=\begin{pmatrix}2&1\\1&1\end{pmatrix}$, $BA=\begin{pmatrix}1&1\\1&2\end{pmatrix}$.</li>
<li><b>Fórmula «de números»:</b> $A^2+2AB+B^2=\begin{pmatrix}1+4+1&2+2+0\\0+2+2&1+2+1\end{pmatrix}=\begin{pmatrix}6&4\\4&4\end{pmatrix}\neq(A+B)^2$.</li>
<li><b>Fórmula correcta:</b> $A^2+AB+BA+B^2=\begin{pmatrix}5&4\\4&5\end{pmatrix}$ ✓. La diferencia es $AB-BA=\begin{pmatrix}1&0\\0&-1\end{pmatrix}\neq O$.</li>
</ol>
<p class="result">Resultado: no se cumple, porque $AB\neq BA$. La identidad válida es $(A+B)^2=A^2+AB+BA+B^2$.</p></details></div>

<h3>Matriz traspuesta</h3>
<div class="box def"><b>Definición</b> La <b>traspuesta</b> $A^t$ se obtiene cambiando filas por columnas: $(A^t)_{ij}=a_{ji}$. Si $A$ es $m\times n$, $A^t$ es $n\times m$.</div>
<ul>
<li>$(A^t)^t=A$, $\quad (A+B)^t=A^t+B^t$, $\quad (kA)^t=kA^t$.</li>
<li>$\boxed{(AB)^t=B^tA^t}$: <b>se invierte el orden</b>. (Comprueba dimensiones: si $A$ es $2\times3$ y $B$ es $3\times4$, $A^tB^t$ ni siquiera existe.)</li>
<li>$AA^t$ y $A^tA$ son siempre <b>simétricas</b>: $(AA^t)^t=(A^t)^tA^t=AA^t$.</li>
</ul>
<div class="box warn"><b>Error típico</b> Escribir $(AB)^t=A^tB^t$. Es el mismo fallo que con la inversa: $(AB)^{-1}=B^{-1}A^{-1}$. «Calcetines y zapatos»: lo último que te pones es lo primero que te quitas.</div>

<h3>Matrices que conmutan con una dada</h3>
<p>Ejercicio clásico: «halla todas las matrices $X$ que conmutan con $A$», es decir, $AX=XA$. <b>Receta:</b> escribe $X=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, calcula los dos productos, iguala elemento a elemento y resuelve el sistema (suele quedar indeterminado).</p>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Halla todas las matrices $X$ de orden 2 tales que $AX=XA$, siendo $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Planteo:</b> $X=\begin{pmatrix}a&b\\c&d\end{pmatrix}$.</li>
<li><b>Productos:</b> $AX=\begin{pmatrix}a+c&b+d\\c&d\end{pmatrix}$, $\quad XA=\begin{pmatrix}a&a+b\\c&c+d\end{pmatrix}$.</li>
<li><b>Igualo:</b> $a+c=a\Rightarrow c=0$; $\;b+d=a+b\Rightarrow d=a$; $\;c=c$ (siempre); $\;d=c+d\Rightarrow c=0$.</li>
<li><b>Solución:</b> $c=0$, $d=a$, con $a,b$ libres.</li>
</ol>
<p class="result">Resultado: $X=\begin{pmatrix}a&b\\0&a\end{pmatrix}$, $a,b\in\mathbb{R}$. Por ejemplo, $\begin{pmatrix}2&-5\\0&2\end{pmatrix}$ conmuta con $A$.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · hallar parámetros</div>
<p>Sea $A=\begin{pmatrix}1&x\\y&0\end{pmatrix}$. Halla $x,y$ para que $A^2=\begin{pmatrix}7&2\\3&6\end{pmatrix}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Calculo $A^2$:</b> $\begin{pmatrix}1&x\\y&0\end{pmatrix}\begin{pmatrix}1&x\\y&0\end{pmatrix}=\begin{pmatrix}1+xy&x\\y&xy\end{pmatrix}$.</li>
<li><b>Igualo:</b> $x=2$, $y=3$; entonces $xy=6$, y se comprueban $1+xy=7$ ✓ y $xy=6$ ✓.</li>
</ol>
<p class="result">Resultado: $x=2,\ y=3$. (Si alguna ecuación no se cumpliera, el problema no tendría solución: ¡comprueba siempre las cuatro!)</p></details></div>

<div class="box tip"><b>En la PAU de Madrid</b> Las operaciones con matrices raramente son un ejercicio entero: aparecen como primer apartado (calcular un producto, hallar parámetros con una igualdad, matrices que conmutan) o dentro de ecuaciones matriciales y potencias. Puntúa la <b>corrección de las cuentas</b> y justificar por qué un producto existe (dimensiones). Escribe siempre los productos en el orden correcto.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Si $A$ es $3\times 2$ y $B$ es $2\times 4$, ¿existen $AB$ y $BA$? ¿Qué dimensión tienen?</p><details><summary>Ver solución</summary><p>$AB$ existe y es $3\times 4$. $BA$ sería $(2\times4)(3\times2)$: $4\neq3$, no existe.</p></details></div>
<div class="q"><p>2. ¿Es cierto que $(A-I)(A+I)=A^2-I$ para cualquier matriz cuadrada $A$?</p><details><summary>Ver solución</summary><p>Sí: $(A-I)(A+I)=A^2+A-A-I=A^2-I$, porque $AI=IA=A$ (la identidad conmuta con todas).</p></details></div>
<div class="q"><p>3. Calcula $(AB)^t$ con $A=\begin{pmatrix}1&0\\2&1\end{pmatrix}$, $B=\begin{pmatrix}3\\-1\end{pmatrix}$.</p><details><summary>Ver solución</summary><p>$AB=\begin{pmatrix}3\\5\end{pmatrix}$, luego $(AB)^t=\begin{pmatrix}3&5\end{pmatrix}$. Comprueba: $B^tA^t=\begin{pmatrix}3&-1\end{pmatrix}\begin{pmatrix}1&2\\0&1\end{pmatrix}=\begin{pmatrix}3&5\end{pmatrix}$ ✓.</p></details></div>
<div class="q"><p>4. Demuestra que si $A$ es cuadrada, $A+A^t$ es simétrica.</p><details><summary>Ver solución</summary><p>$(A+A^t)^t=A^t+(A^t)^t=A^t+A=A+A^t$. Como coincide con su traspuesta, es simétrica.</p></details></div>
</div>
`
});

TOPIC({
  id: 'potencias',
  title: 'Potencias de matrices',
  sub: 'Cómo calcular A^n sin hacer n productos: patrones cíclicos, nilpotentes, A² = λA, el binomio con I + N y la demostración por inducción',
  html: R`
<p>Calcular $A^{2025}$ multiplicando 2024 veces es imposible en un examen. La idea de este tema es <b>buscar un patrón</b>: calculas unas pocas potencias ($A^2$, $A^3$, quizá $A^4$), descubres una regularidad y la generalizas. Es uno de los ejercicios más agradecidos de la PAU porque, si reconoces el tipo, se resuelve en pocas líneas.</p>
<div class="box def"><b>Definición</b> Para $A$ cuadrada y $n\ge1$: $A^n=\underbrace{A\cdot A\cdots A}_{n}$, y por convenio $A^0=I$. Se cumplen $A^mA^n=A^{m+n}$ y $(A^m)^n=A^{mn}$, pero en general $(AB)^n\neq A^nB^n$.</div>

<h3>Método general</h3>
<ol>
<li>Calcula $A^2$ y $A^3$ (con mucho cuidado: un error aquí arruina todo).</li>
<li>Compara con $A$ e $I$. Pregúntate: ¿alguna potencia es $I$, $-I$ u $O$? ¿Es $A^2$ múltiplo de $A$? ¿Algún elemento crece de forma regular ($1,2,3\ldots$ o $2,4,8\ldots$)?</li>
<li>Conjetura la fórmula de $A^n$.</li>
<li>Si te lo piden (o para asegurarte), <b>demuéstrala por inducción</b>.</li>
<li>Aplica a la potencia concreta (p. ej. $n=2025$).</li>
</ol>

<h3>Tipo 1: potencias cíclicas ($A^k=I$ o $A^k=-I$)</h3>
<p>Si $A^k=I$, las potencias se repiten cada $k$: $A^{k+1}=A$, $A^{k+2}=A^2$… Por tanto $A^n=A^r$, donde $r$ es el <b>resto de dividir $n$ entre $k$</b>.</p>
<div class="box ex"><b>Ejemplo</b> $A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$: $A^2=\begin{pmatrix}-1&0\\0&-1\end{pmatrix}=-I$, $A^4=(A^2)^2=I$. Como $2025=4\cdot506+1$, $A^{2025}=A$.</div>
<p>Una permutación también es cíclica: $P=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}$ cumple $P^3=I$. Como $2025=3\cdot675$, $P^{2025}=I$.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Sea $B=\begin{pmatrix}0&-1\\1&1\end{pmatrix}$. Calcula $B^2$, $B^3$ y $B^{2025}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>$B^2$:</b> $\begin{pmatrix}0&-1\\1&1\end{pmatrix}\begin{pmatrix}0&-1\\1&1\end{pmatrix}=\begin{pmatrix}0-1&0-1\\0+1&-1+1\end{pmatrix}=\begin{pmatrix}-1&-1\\1&0\end{pmatrix}$.</li>
<li><b>$B^3=B^2B$:</b> $\begin{pmatrix}-1&-1\\1&0\end{pmatrix}\begin{pmatrix}0&-1\\1&1\end{pmatrix}=\begin{pmatrix}-1&1-1\\0&-1\end{pmatrix}=\begin{pmatrix}-1&0\\0&-1\end{pmatrix}=-I$.</li>
<li><b>Ciclo:</b> $B^6=(B^3)^2=(-I)^2=I$. El periodo es 6.</li>
<li><b>Divido:</b> $2025=6\cdot337+3$. Entonces $B^{2025}=(B^6)^{337}B^3=I\cdot(-I)=-I$.</li>
</ol>
<p class="result">Resultado: $B^{2025}=-I=\begin{pmatrix}-1&0\\0&-1\end{pmatrix}$. (También: $2025=3\cdot675$ y $B^{2025}=(B^3)^{675}=(-I)^{675}=-I$ por ser 675 impar.)</p></details></div>

<h3>Tipo 2: nilpotentes y matrices de la forma $I+N$</h3>
<div class="box def"><b>Definición</b> $N$ es <b>nilpotente</b> si alguna potencia es nula: $N^k=O$. Entonces $N^m=O$ para todo $m\ge k$. Las triangulares con diagonal de ceros son nilpotentes.</div>
<p>Si $A=I+N$ con $N$ nilpotente, como $I$ <b>conmuta con todo</b> se puede usar el <b>binomio de Newton</b>, y la suma se corta enseguida:</p>
$$N^2=O\ \Rightarrow\ A^n=I+nN,\qquad N^3=O\ \Rightarrow\ A^n=I+nN+\frac{n(n-1)}{2}N^2.$$
<div class="box ex"><b>Ejemplo</b> $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}=I+N$ con $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $N^2=O$. Luego $A^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$.</div>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Sea $A=\begin{pmatrix}1&1&2\\0&1&3\\0&0&1\end{pmatrix}$. Calcula $A^n$ y, en particular, $A^{2025}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Descompongo:</b> $A=I+N$ con $N=\begin{pmatrix}0&1&2\\0&0&3\\0&0&0\end{pmatrix}$.</li>
<li><b>Potencias de $N$:</b> $N^2=\begin{pmatrix}0&0&3\\0&0&0\\0&0&0\end{pmatrix}$ (solo sobrevive $1\cdot3$ en la esquina), $N^3=O$.</li>
<li><b>Binomio</b> (válido porque $IN=NI$): $A^n=I+nN+\frac{n(n-1)}{2}N^2$.</li>
<li><b>Elemento a elemento:</b> $a_{12}=n$, $a_{23}=3n$, $a_{13}=2n+\frac{3n(n-1)}{2}$.</li>
<li><b>Compruebo con $n=2$:</b> fórmula da $a_{13}=4+3=7$; directamente, $A^2$ tiene $a_{13}=1\cdot2+1\cdot3+2\cdot1=7$ ✓.</li>
<li><b>$n=2025$:</b> $a_{13}=4050+\frac{3\cdot2025\cdot2024}{2}=4050+6\,147\,900=6\,151\,950$; $a_{23}=6075$.</li>
</ol>
<p class="result">Resultado: $A^n=\begin{pmatrix}1&n&2n+\frac{3n(n-1)}{2}\\0&1&3n\\0&0&1\end{pmatrix}$, $\;A^{2025}=\begin{pmatrix}1&2025&6151950\\0&1&6075\\0&0&1\end{pmatrix}$.</p></details></div>
<div class="box warn"><b>Cuidado</b> El binomio de Newton solo vale si los dos sumandos <b>conmutan</b>. Con $I+N$ siempre funciona; con $B+N$ cualquiera, no.</div>

<h3>Tipo 3: $A^2=\lambda A$ (y su demostración por inducción)</h3>
<p>Si $A^2=\lambda A$, entonces $A^3=A^2A=\lambda A^2=\lambda^2A$, y en general $\boxed{A^n=\lambda^{n-1}A}$. Ocurre, por ejemplo, con las matrices de <b>rango 1</b> (todas las filas proporcionales).</p>
<div class="worked"><div class="wt">Ejemplo resuelto · inducción</div>
<p>Sea $A=\begin{pmatrix}1&1\\1&1\end{pmatrix}$. Demuestra que $A^n=2^{n-1}A$ para todo $n\ge1$ y calcula $A^{10}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Observo:</b> $A^2=\begin{pmatrix}2&2\\2&2\end{pmatrix}=2A$.</li>
<li><b>Caso base ($n=1$):</b> $2^0A=A$ ✓.</li>
<li><b>Hipótesis de inducción:</b> supongo cierto para $n$: $A^n=2^{n-1}A$.</li>
<li><b>Paso $n\to n+1$:</b> $A^{n+1}=A^nA=2^{n-1}A\cdot A=2^{n-1}A^2=2^{n-1}\cdot 2A=2^nA$, que es la fórmula para $n+1$ ✓.</li>
<li><b>Aplico:</b> $A^{10}=2^9A=512A$.</li>
</ol>
<p class="result">Resultado: $A^n=2^{n-1}A=\begin{pmatrix}2^{n-1}&2^{n-1}\\2^{n-1}&2^{n-1}\end{pmatrix}$; $\;A^{10}=\begin{pmatrix}512&512\\512&512\end{pmatrix}$.</p></details></div>
<div class="box tip"><b>Esquema de inducción</b> (1) Compruebas $n=1$. (2) Supones la fórmula para $n$. (3) Calculas $A^{n+1}=A^n\cdot A$ usando la hipótesis y llegas a la fórmula con $n+1$. Escribe las tres frases: es lo que puntúa.</div>

<h3>Idempotentes e involutivas</h3>
<ul>
<li><b>Idempotente:</b> $A^2=A$. Entonces $A^n=A$ para todo $n\ge1$. Ej.: $\begin{pmatrix}2&-1\\2&-1\end{pmatrix}^2=\begin{pmatrix}2&-1\\2&-1\end{pmatrix}$.</li>
<li><b>Involutiva:</b> $A^2=I$. Entonces $A^n=I$ si $n$ es par y $A^n=A$ si es impar; además $A^{-1}=A$. Ej.: $\begin{pmatrix}1&0\\2&-1\end{pmatrix}^2=I$.</li>
</ul>
<p>Si $A$ es idempotente, $I-A$ también lo es: $(I-A)^2=I-2A+A^2=I-2A+A=I-A$. Y si $A$ es idempotente, $B=2A-I$ es involutiva: $B^2=4A^2-4A+I=I$.</p>

<h3>Ecuaciones polinómicas en $A$: calcular $A^{-1}$ sin adjuntos</h3>
<p>Si sabes que $A$ cumple una relación como $A^2=2A-I$, puedes <b>sacar $A$ factor común</b> para encontrar su inversa:</p>
$$A^2-2A=-I\ \Rightarrow\ A(A-2I)=-I\ \Rightarrow\ A(2I-A)=I\ \Rightarrow\ A^{-1}=2I-A.$$
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Sea $A=\begin{pmatrix}2&0\\1&1\end{pmatrix}$. a) Comprueba que $A^2-3A+2I=O$. b) Deduce $A^{-1}$. c) Expresa $A^3$ como combinación de $A$ e $I$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>a)</b> $A^2=\begin{pmatrix}4&0\\2+1&1\end{pmatrix}=\begin{pmatrix}4&0\\3&1\end{pmatrix}$; $\;-3A+2I=\begin{pmatrix}-6+2&0\\-3&-3+2\end{pmatrix}=\begin{pmatrix}-4&0\\-3&-1\end{pmatrix}$. Sumando: $O$ ✓.</li>
<li><b>b)</b> $A^2-3A=-2I\Rightarrow A(A-3I)=-2I\Rightarrow A\cdot\frac{3I-A}{2}=I$. Luego $A^{-1}=\frac12(3I-A)=\frac12\begin{pmatrix}1&0\\-1&2\end{pmatrix}$.</li>
<li><b>Compruebo:</b> $A\cdot\frac12\begin{pmatrix}1&0\\-1&2\end{pmatrix}=\frac12\begin{pmatrix}2&0\\1-1&2\end{pmatrix}=I$ ✓.</li>
<li><b>c)</b> $A^3=A\cdot A^2=A(3A-2I)=3A^2-2A=3(3A-2I)-2A=7A-6I$.</li>
</ol>
<p class="result">Resultado: $A^{-1}=\begin{pmatrix}1/2&0\\-1/2&1\end{pmatrix}$ y $A^3=7A-6I=\begin{pmatrix}8&0\\7&1\end{pmatrix}$.</p></details></div>
<div class="box ex"><b>Otro caso típico</b> «$A^2=2A-I$, calcula $A^{-1}$»: $A(2I-A)=I\Rightarrow A^{-1}=2I-A$. Con $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$: $A^2=\begin{pmatrix}1&2\\0&1\end{pmatrix}=2A-I$ ✓ y $A^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}$. Fíjate en que $A^2=2A-I\iff (A-I)^2=O$: es el tipo $I+N$.</div>

<div class="box warn"><b>Errores típicos</b>
<ul><li>Calcular $A^3$ como «elevar cada elemento al cubo». ¡Las potencias son productos de matrices!</li>
<li>Equivocarse en $A^2$ y construir todo el patrón sobre un error. Comprueba la fórmula final con $n=2$ o $n=3$.</li>
<li>Fallar el resto de la división: $2025=4\cdot506+1$, $\;2025=3\cdot675$, $\;2025=6\cdot337+3$.</li>
<li>Usar $(A+B)^n$ con el binomio cuando $A$ y $B$ no conmutan.</li></ul></div>

<div class="box tip"><b>En la PAU de Madrid</b> Suele aparecer como un apartado de 1–1,5 puntos: «calcula $A^n$» o «calcula $A^{2025}$». Muestra $A^2$ y $A^3$ explícitamente, enuncia el patrón y, si te piden «justifica» o «demuestra», haz la inducción. Si el patrón es cíclico, escribe la división entera.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Si $A^3=I$, ¿cuánto vale $A^{100}$?</p><details><summary>Ver solución</summary><p>$100=3\cdot33+1$, luego $A^{100}=(A^3)^{33}A=A$.</p></details></div>
<div class="q"><p>2. Calcula $A^n$ para $A=\begin{pmatrix}1&0\\3&1\end{pmatrix}$.</p><details><summary>Ver solución</summary><p>$A=I+N$ con $N=\begin{pmatrix}0&0\\3&0\end{pmatrix}$, $N^2=O$. Luego $A^n=I+nN=\begin{pmatrix}1&0\\3n&1\end{pmatrix}$.</p></details></div>
<div class="q"><p>3. Si $A^2=A$, simplifica $(A+I)^2$.</p><details><summary>Ver solución</summary><p>$(A+I)^2=A^2+2A+I=A+2A+I=3A+I$ (aquí sí vale la fórmula porque $I$ conmuta con $A$).</p></details></div>
<div class="q"><p>4. Una matriz cumple $A^2+A=I$. ¿Es invertible? ¿Cuál es su inversa?</p><details><summary>Ver solución</summary><p>$A(A+I)=I$, luego sí es invertible y $A^{-1}=A+I$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'determinantes',
  title: 'Determinantes',
  sub: 'Calcular determinantes de orden 2, 3 y 4, dominar todas sus propiedades y entender qué significan geométricamente',
  html: R`
<p>El <b>determinante</b> es un número que se asocia a cada matriz cuadrada y que resume una información crucial: <b>si la matriz es invertible o no</b> (y, por tanto, si un sistema cuadrado tiene solución única). Geométricamente mide <b>cuánto amplía o reduce áreas</b> (en 2D) o <b>volúmenes</b> (en 3D) la transformación asociada a la matriz. Es la herramienta que más vas a usar en todo el bloque.</p>

<h3>Determinantes de orden 2 y 3</h3>
$$\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$$
<p>Para orden 3 se usa la <b>regla de Sarrus</b>: tres productos «en la dirección de la diagonal principal» con signo $+$ y tres «en la dirección de la secundaria» con signo $-$:</p>
$$\begin{vmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{vmatrix}=a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}-a_{13}a_{22}a_{31}-a_{11}a_{23}a_{32}-a_{12}a_{21}a_{33}$$
<div data-w="diagonales"></div>
<div class="box ex"><b>Ejemplo</b> $\begin{vmatrix}1&2&-1\\3&0&2\\1&1&4\end{vmatrix}=(0+4-3)-(0+2+24)=1-26=-25.$<br>Positivos: $1\cdot0\cdot4=0$, $2\cdot2\cdot1=4$, $(-1)\cdot3\cdot1=-3$. Negativos: $(-1)\cdot0\cdot1=0$, $1\cdot2\cdot1=2$, $2\cdot3\cdot4=24$.</div>
<div class="box tip"><b>Truco</b> Escribe primero los tres términos positivos, súmalos; luego los tres negativos entre paréntesis, súmalos, y resta. Así cometes muchos menos fallos de signo.</div>

<h3>Menor complementario, adjunto y desarrollo por una fila</h3>
<div class="box def"><b>Definición</b> El <b>menor complementario</b> $\alpha_{ij}$ es el determinante que queda al tachar la fila $i$ y la columna $j$. El <b>adjunto</b> es $A_{ij}=(-1)^{i+j}\alpha_{ij}$. Los signos $(-1)^{i+j}$ forman un tablero de ajedrez:
$$\begin{pmatrix}+&-&+\\-&+&-\\+&-&+\end{pmatrix}$$</div>
<p><b>Desarrollo de Laplace:</b> el determinante es la suma de los elementos de <b>una fila (o columna) cualquiera</b> multiplicados por sus adjuntos: $|A|=a_{i1}A_{i1}+a_{i2}A_{i2}+\dots+a_{in}A_{in}$. Conviene elegir la fila o columna con <b>más ceros</b>.</p>
<div class="box ex"><b>Ejemplo</b> El mismo determinante de antes, por la fila 2 (tiene un 0):
$$3\cdot(-1)\begin{vmatrix}2&-1\\1&4\end{vmatrix}+0+2\cdot(-1)\begin{vmatrix}1&2\\1&1\end{vmatrix}=-3\cdot9-2\cdot(-1)=-27+2=-25\ ✓$$</div>

<h3>Propiedades de los determinantes</h3>
<p>Todas se enuncian para filas, pero <b>valen igual para columnas</b> porque $|A^t|=|A|$. Son la base de los ejercicios «sabiendo que…» y de los cálculos rápidos.</p>
<div class="tw"><table class="t">
<tr><th>#</th><th>Propiedad</th><th>Ejemplo</th></tr>
<tr><td>1</td><td>$|A^t|=|A|$</td><td>$\begin{vmatrix}1&2\\3&4\end{vmatrix}=\begin{vmatrix}1&3\\2&4\end{vmatrix}=-2$</td></tr>
<tr><td>2</td><td>Si una fila es nula, $|A|=0$</td><td>$\begin{vmatrix}0&0\\5&7\end{vmatrix}=0$</td></tr>
<tr><td>3</td><td>Intercambiar dos filas <b>cambia el signo</b></td><td>$\begin{vmatrix}3&4\\1&2\end{vmatrix}=2=-\begin{vmatrix}1&2\\3&4\end{vmatrix}$</td></tr>
<tr><td>4</td><td>Dos filas iguales ⇒ $|A|=0$</td><td>$\begin{vmatrix}1&2&3\\1&2&3\\4&5&6\end{vmatrix}=0$</td></tr>
<tr><td>5</td><td>Multiplicar <b>una</b> fila por $k$ multiplica el determinante por $k$ (se puede «sacar factor común» de una fila)</td><td>$\begin{vmatrix}2&4\\3&4\end{vmatrix}=2\begin{vmatrix}1&2\\3&4\end{vmatrix}=-4$</td></tr>
<tr><td>6</td><td>Dos filas proporcionales ⇒ $|A|=0$</td><td>$\begin{vmatrix}1&2\\3&6\end{vmatrix}=0$</td></tr>
<tr><td>7</td><td>Si una fila es suma de dos, el determinante se descompone en suma de dos</td><td>$\begin{vmatrix}a+a'&b+b'\\c&d\end{vmatrix}=\begin{vmatrix}a&b\\c&d\end{vmatrix}+\begin{vmatrix}a'&b'\\c&d\end{vmatrix}$</td></tr>
<tr><td>8</td><td>Si una fila es combinación lineal de las demás, $|A|=0$</td><td>$\begin{vmatrix}1&0&1\\2&1&3\\3&1&4\end{vmatrix}=0$ ($F_3=F_1+F_2$)</td></tr>
<tr><td>9</td><td>Sumar a una fila una combinación lineal de <b>otras</b> <b>no cambia</b> el determinante</td><td>$F_2\to F_2-3F_1$: $\begin{vmatrix}1&2\\3&4\end{vmatrix}=\begin{vmatrix}1&2\\0&-2\end{vmatrix}$</td></tr>
<tr><td>10</td><td>Triangular (o diagonal): producto de la diagonal</td><td>$\begin{vmatrix}2&5&1\\0&3&7\\0&0&-1\end{vmatrix}=-6$</td></tr>
<tr><td>11</td><td>$|kA|=k^n|A|$ si $A$ es de orden $n$</td><td>Orden 3: $|2A|=8|A|$, $\;|-A|=-|A|$</td></tr>
<tr><td>12</td><td>$|AB|=|A|\,|B|$</td><td>$|A^n|=|A|^n$, $\;|A^{-1}|=\dfrac1{|A|}$</td></tr>
</table></div>
<div class="box warn"><b>Errores típicos</b>
<ul><li>$|A+B|\neq|A|+|B|$ en general. La propiedad 7 es sobre <b>una fila</b>, no sobre la matriz entera.</li>
<li>$|kA|=k|A|$ es FALSO: el $k$ sale una vez <b>por cada fila</b>, es decir, $k^n$.</li>
<li>Al hacer ceros, la fila que cambias no puede multiplicarse por un número sin compensar: $F_2\to 2F_2-F_1$ <b>multiplica el determinante por 2</b>. Lo seguro es $F_2\to F_2-\lambda F_1$.</li></ul></div>

<h3>Cálculo haciendo ceros (y determinantes de orden 4)</h3>
<p>Para orden 4 (o para orden 3 con parámetros) la receta es: <b>(1)</b> elige una fila o columna, preferiblemente con un 1 o con ceros; <b>(2)</b> con la propiedad 9 haz ceros en el resto de esa columna; <b>(3)</b> desarrolla por ella: queda un único determinante de orden menor.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · orden 4</div>
<p>Calcula $\begin{vmatrix}1&2&0&1\\2&3&1&0\\0&1&2&1\\1&0&1&3\end{vmatrix}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Ceros en la columna 1</b> usando el 1 de arriba: $F_2\to F_2-2F_1$ da $(0,-1,1,-2)$; $F_4\to F_4-F_1$ da $(0,-2,1,2)$. $F_3$ ya tiene un 0.</li>
<li><b>Queda:</b> $\begin{vmatrix}1&2&0&1\\0&-1&1&-2\\0&1&2&1\\0&-2&1&2\end{vmatrix}$, que vale lo mismo (propiedad 9).</li>
<li><b>Desarrollo por la columna 1:</b> $=1\cdot\begin{vmatrix}-1&1&-2\\1&2&1\\-2&1&2\end{vmatrix}$.</li>
<li><b>Sarrus:</b> positivos: $(-1)(2)(2)+(1)(1)(-2)+(-2)(1)(1)=-4-2-2=-8$. Negativos: $(-2)(2)(-2)+(-1)(1)(1)+(1)(1)(2)=8-1+2=9$.</li>
<li>$-8-9=-17$.</li>
</ol>
<p class="result">Resultado: el determinante vale $-17$.</p></details></div>
<div class="worked"><div class="wt">Ejemplo resuelto · determinante con parámetro</div>
<p>Calcula y factoriza $\begin{vmatrix}a&1&1\\1&a&1\\1&1&a\end{vmatrix}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Idea:</b> todas las columnas suman lo mismo. $F_1\to F_1+F_2+F_3$ (no cambia el determinante): la fila 1 queda $(a+2,\,a+2,\,a+2)$.</li>
<li><b>Saco factor común</b> $(a+2)$ de la fila 1: $(a+2)\begin{vmatrix}1&1&1\\1&a&1\\1&1&a\end{vmatrix}$.</li>
<li><b>Hago ceros:</b> $F_2\to F_2-F_1$, $F_3\to F_3-F_1$: $(a+2)\begin{vmatrix}1&1&1\\0&a-1&0\\0&0&a-1\end{vmatrix}$, triangular.</li>
</ol>
<p class="result">Resultado: $(a+2)(a-1)^2$. Se anula para $a=1$ y $a=-2$. ¡Factorizado es muchísimo más útil que desarrollado ($a^3-3a+2$)!</p></details></div>

<h3>Ejercicios «sabiendo que $|A|=k$, calcula…»</h3>
<p>Son fijos en la PAU. Se resuelven <b>solo con propiedades</b>, sin calcular nada. Escribe en cada paso qué propiedad usas.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Sabiendo que $\begin{vmatrix}a&b&c\\d&e&f\\g&h&i\end{vmatrix}=3$, calcula: (i) $\begin{vmatrix}a&b&c\\g&h&i\\d&e&f\end{vmatrix}$; (ii) $\begin{vmatrix}3a&3b&3c\\d&e&f\\2g&2h&2i\end{vmatrix}$; (iii) $\begin{vmatrix}a+2d&b+2e&c+2f\\d&e&f\\g&h&i\end{vmatrix}$; (iv) $\begin{vmatrix}a-d&b-e&c-f\\2g&2h&2i\\d&e&f\end{vmatrix}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>(i)</b> Se han intercambiado las filas 2 y 3: cambia el signo, $-3$.</li>
<li><b>(ii)</b> Sale un 3 de la fila 1 y un 2 de la fila 3: $3\cdot2\cdot3=18$.</li>
<li><b>(iii)</b> A la fila 1 se le ha sumado $2F_2$: no cambia, $3$. (O bien: por la propiedad 7 se separa en $3+2\begin{vmatrix}d&e&f\\d&e&f\\g&h&i\end{vmatrix}=3+0$.)</li>
<li><b>(iv)</b> Saco el 2 de la fila 2: $2\begin{vmatrix}a-d&b-e&c-f\\g&h&i\\d&e&f\end{vmatrix}$. Sumo $F_3$ a $F_1$ (no cambia): $2\begin{vmatrix}a&b&c\\g&h&i\\d&e&f\end{vmatrix}$. Intercambio $F_2$ y $F_3$: $2\cdot(-3)=-6$.</li>
</ol>
<p class="result">Resultado: (i) $-3$; (ii) $18$; (iii) $3$; (iv) $-6$.</p></details></div>
<div class="worked"><div class="wt">Ejemplo resuelto · determinante de productos</div>
<p>$A$ y $B$ son cuadradas de orden 3 con $|A|=2$ y $|B|=-1$. Calcula $|3A|$, $|A^{-1}|$, $|A^tB^2|$, $|2A^{-1}B|$ y $|(AB)^{-1}|$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li>$|3A|=3^3|A|=27\cdot2=54$.</li>
<li>$|A^{-1}|=1/|A|=1/2$.</li>
<li>$|A^tB^2|=|A^t|\,|B|^2=2\cdot1=2$.</li>
<li>$|2A^{-1}B|=2^3\cdot\frac12\cdot(-1)=-4$.</li>
<li>$|(AB)^{-1}|=\frac{1}{|A||B|}=\frac1{-2}=-\frac12$.</li>
</ol>
<p class="result">Resultado: $54,\ \tfrac12,\ 2,\ -4,\ -\tfrac12$.</p></details></div>

<h3>Interpretación geométrica</h3>
<p>Una matriz $2\times2$ transforma el plano: lleva el cuadrado unidad en un paralelogramo de lados las columnas de la matriz. El <b>valor absoluto del determinante es el área</b> de ese paralelogramo, es decir, el factor por el que se multiplican todas las áreas. El <b>signo</b> indica si se conserva la orientación (positivo) o se «da la vuelta» (negativo). Si $|A|=0$, el plano se aplasta sobre una recta o un punto: se pierde información y por eso <b>no hay inversa</b>. En 3D, $|\det|$ es el volumen del paralelepípedo formado por las tres columnas.</p>
<div data-w="paralelogramo"></div>
<div class="box tip"><b>Conexión</b> Esto explica la propiedad 12: aplicar $B$ y luego $A$ multiplica las áreas por $|B|$ y luego por $|A|$, así que $|AB|=|A||B|$. Y explica que $|A^{-1}|=1/|A|$: deshacer una ampliación de área ×2 reduce el área a la mitad.</div>

<div class="box tip"><b>En la PAU de Madrid</b> Los determinantes aparecen en casi todos los ejercicios de Álgebra (inversa, rango, Cramer, discusión). Además cae con frecuencia un ejercicio entero de propiedades: «sabiendo que… calcula» o «calcula $|kA^{-1}B^t|$». Cita la propiedad en cada paso. En determinantes con parámetro, <b>factoriza</b> haciendo ceros en lugar de desarrollar a lo bruto.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Si $A$ es de orden 4 y $|A|=-2$, ¿cuánto vale $|-A|$? ¿Y $|2A^2|$?</p><details><summary>Ver solución</summary><p>$|-A|=(-1)^4|A|=-2$. $\;|2A^2|=2^4|A|^2=16\cdot4=64$.</p></details></div>
<div class="q"><p>2. Sin desarrollar, justifica que $\begin{vmatrix}1&2&3\\4&5&6\\5&7&9\end{vmatrix}=0$.</p><details><summary>Ver solución</summary><p>$F_3=F_1+F_2$: una fila es combinación lineal de las otras, luego el determinante es 0.</p></details></div>
<div class="q"><p>3. Calcula $\begin{vmatrix}2&0&1\\1&3&0\\0&1&1\end{vmatrix}$.</p><details><summary>Ver solución</summary><p>Positivos: $6+0+1=7$. Negativos: $0+0+0=0$. Vale $7$.</p></details></div>
<div class="q"><p>4. ¿Puede existir una matriz $3\times3$ real con $A^2=-I$?</p><details><summary>Ver solución</summary><p>No: $|A|^2=|-I|=(-1)^3=-1$, imposible para un número real.</p></details></div>
<div class="q"><p>5. Si $|A|=5$ con $A$ de orden 2, ¿cuánto vale $\begin{vmatrix}a_{21}&a_{22}\\a_{11}&a_{12}\end{vmatrix}$?</p><details><summary>Ver solución</summary><p>Es $A$ con las filas intercambiadas: $-5$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'inversa',
  title: 'Matriz inversa',
  sub: 'Cuándo existe la inversa, cómo calcularla por adjuntos o por Gauss–Jordan sin fallar un signo, y para qué valores del parámetro es invertible una matriz',
  html: R`
<p>Con números, dividir entre $a$ es multiplicar por $a^{-1}$. Con matrices <b>no se puede dividir</b>, pero sí multiplicar por la <b>inversa</b>. Es la herramienta que permite «despejar» en ecuaciones matriciales ($AX=B\Rightarrow X=A^{-1}B$) y resolver sistemas cuadrados de un solo golpe.</p>

<h3>Definición y existencia</h3>
<div class="box def"><b>Definición</b> Una matriz cuadrada $A$ es <b>invertible</b> (o <b>regular</b>) si existe una matriz $A^{-1}$ del mismo orden tal que
$$AA^{-1}=A^{-1}A=I.$$
Si no existe, $A$ es <b>singular</b>. La inversa, si existe, es <b>única</b>.</div>
<div class="box def"><b>Teorema</b> $A$ es invertible $\iff |A|\neq0$.</div>
<p><b>Por qué:</b> si existe $A^{-1}$, $|A|\,|A^{-1}|=|I|=1$, así que $|A|\neq0$. Recíprocamente, si $|A|\neq0$, la fórmula de los adjuntos (abajo) construye la inversa. Las matrices no cuadradas <b>nunca</b> tienen inversa.</p>

<h3>Inversa 2×2 rápida</h3>
$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$
<p>Regla: <b>intercambia</b> los de la diagonal principal, <b>cambia el signo</b> a los de la secundaria y divide entre el determinante.</p>
<div class="box ex"><b>Ejemplo</b> $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$, $|A|=6-5=1$, $\;A^{-1}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$. Comprobación: $\begin{pmatrix}2&1\\5&3\end{pmatrix}\begin{pmatrix}3&-1\\-5&2\end{pmatrix}=\begin{pmatrix}6-5&-2+2\\15-15&-5+6\end{pmatrix}=I$ ✓.</div>

<h3>Cálculo por adjuntos (método estándar)</h3>
$$A^{-1}=\frac{1}{|A|}\,\big(\operatorname{Adj}A\big)^t$$
<ol>
<li>Calcula $|A|$. Si es 0, <b>no existe</b> la inversa: escríbelo y para.</li>
<li>Calcula los 9 adjuntos $A_{ij}=(-1)^{i+j}\alpha_{ij}$ con el tablero de signos $\begin{pmatrix}+&-&+\\-&+&-\\+&-&+\end{pmatrix}$.</li>
<li>Coloca cada adjunto en su sitio: matriz adjunta $\operatorname{Adj}A$.</li>
<li><b>Traspón</b> (o calcula primero la traspuesta y luego sus adjuntos: da lo mismo).</li>
<li>Divide entre $|A|$ y <b>comprueba</b> que $AA^{-1}=I$ (basta con una o dos casillas si vas justo de tiempo).</li>
</ol>
<div class="worked"><div class="wt">Ejemplo resuelto · inversa por adjuntos</div>
<p>Calcula la inversa de $A=\begin{pmatrix}1&2&0\\0&1&1\\1&0&1\end{pmatrix}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Determinante</b> (desarrollo por la fila 1): $1\cdot(1-0)-2\cdot(0-1)+0=1+2=3\neq0$ ⇒ existe $A^{-1}$.</li>
<li><b>Fila 1 de adjuntos:</b> $A_{11}=+\begin{vmatrix}1&1\\0&1\end{vmatrix}=1$, $\;A_{12}=-\begin{vmatrix}0&1\\1&1\end{vmatrix}=-(-1)=1$, $\;A_{13}=+\begin{vmatrix}0&1\\1&0\end{vmatrix}=-1$.</li>
<li><b>Fila 2:</b> $A_{21}=-\begin{vmatrix}2&0\\0&1\end{vmatrix}=-2$, $\;A_{22}=+\begin{vmatrix}1&0\\1&1\end{vmatrix}=1$, $\;A_{23}=-\begin{vmatrix}1&2\\1&0\end{vmatrix}=-(-2)=2$.</li>
<li><b>Fila 3:</b> $A_{31}=+\begin{vmatrix}2&0\\1&1\end{vmatrix}=2$, $\;A_{32}=-\begin{vmatrix}1&0\\0&1\end{vmatrix}=-1$, $\;A_{33}=+\begin{vmatrix}1&2\\0&1\end{vmatrix}=1$.</li>
<li><b>Adjunta y traspuesta:</b> $\operatorname{Adj}A=\begin{pmatrix}1&1&-1\\-2&1&2\\2&-1&1\end{pmatrix}$, $\;(\operatorname{Adj}A)^t=\begin{pmatrix}1&-2&2\\1&1&-1\\-1&2&1\end{pmatrix}$.</li>
<li><b>Comprobación</b> (fila 1 de $A$ por las columnas): $(1,2,0)\cdot(1,1,-1)=3$, $(1,2,0)\cdot(-2,1,2)=0$, $(1,2,0)\cdot(2,-1,1)=0$ → primera fila de $3I$ ✓.</li>
</ol>
<p class="result">Resultado: $A^{-1}=\dfrac13\begin{pmatrix}1&-2&2\\1&1&-1\\-1&2&1\end{pmatrix}$.</p></details></div>
<div class="box warn"><b>Errores típicos</b>
<ul><li>Olvidar los signos del tablero (sobre todo en $A_{12}$, $A_{21}$, $A_{23}$, $A_{32}$).</li>
<li>Olvidar trasponer. Si no traspones, la comprobación $AA^{-1}=I$ fallará (salvo que $A$ sea simétrica).</li>
<li>Dividir solo algunos elementos entre $|A|$: el factor $\frac1{|A|}$ multiplica a <b>toda</b> la matriz.</li>
<li>Calcular la inversa sin comprobar antes que $|A|\neq0$.</li></ul></div>

<h3>Cálculo por Gauss–Jordan</h3>
<p>Se escribe $(A\,|\,I)$ y, con operaciones elementales <b>por filas</b> (intercambiar filas, multiplicar una fila por un número no nulo, sumar a una fila un múltiplo de otra), se transforma la parte izquierda en $I$. Lo que queda a la derecha es $A^{-1}$: $\;(A\,|\,I)\longrightarrow(I\,|\,A^{-1})$. Si en algún momento aparece una fila de ceros a la izquierda, $A$ no es invertible.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · Gauss–Jordan</div>
<p>Calcula por Gauss–Jordan la inversa de $A=\begin{pmatrix}1&2&1\\0&1&0\\2&0&3\end{pmatrix}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Planteo:</b> $\left(\begin{array}{ccc|ccc}1&2&1&1&0&0\\0&1&0&0&1&0\\2&0&3&0&0&1\end{array}\right)$.</li>
<li><b>$F_3\to F_3-2F_1$:</b> $\left(\begin{array}{ccc|ccc}1&2&1&1&0&0\\0&1&0&0&1&0\\0&-4&1&-2&0&1\end{array}\right)$.</li>
<li><b>$F_3\to F_3+4F_2$:</b> la fila 3 queda $(0,0,1\,|\,-2,4,1)$. Ya es triangular.</li>
<li><b>Hacia arriba. $F_1\to F_1-2F_2$:</b> $(1,0,1\,|\,1,-2,0)$.</li>
<li><b>$F_1\to F_1-F_3$:</b> $(1,0,0\,|\,3,-6,-1)$. Queda $\left(\begin{array}{ccc|ccc}1&0&0&3&-6&-1\\0&1&0&0&1&0\\0&0&1&-2&4&1\end{array}\right)$.</li>
<li><b>Compruebo</b> la fila 1: $(1,2,1)\cdot(3,0,-2)=1$, $(1,2,1)\cdot(-6,1,4)=0$, $(1,2,1)\cdot(-1,0,1)=0$ ✓.</li>
</ol>
<p class="result">Resultado: $A^{-1}=\begin{pmatrix}3&-6&-1\\0&1&0\\-2&4&1\end{pmatrix}$ (aquí $|A|=1$, por eso sale entera).</p></details></div>
<div class="box tip"><b>¿Qué método elijo?</b> Adjuntos es el más «sistemático» y el que esperan los correctores; Gauss–Jordan es más rápido si la matriz tiene muchos ceros o unos. Cualquiera es válido si está bien explicado. Para 2×2 usa siempre la fórmula rápida.</div>

<h3>Propiedades de la inversa</h3>
<div class="tw"><table class="t">
<tr><th>Propiedad</th><th>Comentario</th></tr>
<tr><td>$(A^{-1})^{-1}=A$</td><td></td></tr>
<tr><td>$(AB)^{-1}=B^{-1}A^{-1}$</td><td>¡Se invierte el orden!</td></tr>
<tr><td>$(A^t)^{-1}=(A^{-1})^t$</td><td>Da igual trasponer y luego invertir que al revés</td></tr>
<tr><td>$(kA)^{-1}=\frac1k A^{-1}$ ($k\neq0$)</td><td>Ej.: $(2A)^{-1}=\frac12A^{-1}$</td></tr>
<tr><td>$(A^n)^{-1}=(A^{-1})^n$</td><td></td></tr>
<tr><td>$|A^{-1}|=\dfrac{1}{|A|}$</td><td>De $|A||A^{-1}|=|I|=1$</td></tr>
</table></div>
<div class="box warn"><b>Cuidado</b> $(A+B)^{-1}\neq A^{-1}+B^{-1}$. Y $A^{-1}$ no es «la matriz de los inversos $1/a_{ij}$».</div>

<div data-w="casa"></div>

<h3>Valores del parámetro para los que $A$ es invertible</h3>
<p><b>Receta:</b> calcula $|A|$ en función del parámetro, <b>factorízalo</b>, iguálalo a cero y resuelve. La matriz es invertible para todos los valores <b>excepto</b> esas raíces.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Sea $A=\begin{pmatrix}m&1&1\\1&m&1\\1&1&m\end{pmatrix}$. a) ¿Para qué valores de $m$ es invertible? b) Calcula $A^{-1}$ para $m=0$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Determinante:</b> sumando las tres filas a la primera y sacando factor común (ver tema de determinantes), $|A|=(m+2)(m-1)^2$.</li>
<li><b>Raíces:</b> $|A|=0\iff m=-2$ o $m=1$.</li>
<li><b>a)</b> $A$ es invertible $\iff m\neq1$ y $m\neq-2$.</li>
<li><b>b)</b> Para $m=0$: $A=\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$, $|A|=2\cdot1=2$. Adjuntos: diagonales $A_{11}=A_{22}=A_{33}=0-1=-1$; los demás, p. ej. $A_{12}=-\begin{vmatrix}1&1\\1&0\end{vmatrix}=1$, valen todos $1$. La adjunta es simétrica, así que trasponer no la cambia.</li>
<li><b>Compruebo:</b> fila 1 de $A$ por columna 1 de la adjunta: $(0,1,1)\cdot(-1,1,1)=2$; por la columna 2: $(0,1,1)\cdot(1,-1,1)=0$ ✓.</li>
</ol>
<p class="result">Resultado: invertible si $m\notin\{1,-2\}$; para $m=0$, $A^{-1}=\dfrac12\begin{pmatrix}-1&1&1\\1&-1&1\\1&1&-1\end{pmatrix}$.</p></details></div>

<h3>Comprobación y otras formas de obtener la inversa</h3>
<ul>
<li><b>Comprobar</b> $AA^{-1}=I$ es la mejor inversión de tiempo del examen: un signo mal detectado a tiempo salva el ejercicio entero (y los apartados que dependan de él).</li>
<li>Si te dan una relación como $A^2-3A+2I=O$, puedes obtener $A^{-1}$ sacando factor común: $A\cdot\frac12(3I-A)=I$ (ver el tema de potencias).</li>
<li>Si $A^k=I$, entonces $A^{-1}=A^{k-1}$.</li>
</ul>

<div class="box tip"><b>En la PAU de Madrid</b> La inversa es casi siempre un paso intermedio (resolver $AX=B$, comprobar una identidad) o un apartado del tipo «¿para qué valores de $m$ tiene inversa? Calcúlala para $m=\dots$». Escribe explícitamente «como $|A|\neq0$, existe $A^{-1}$», muestra los adjuntos con sus signos y la traspuesta, y comprueba.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Calcula la inversa de $\begin{pmatrix}3&2\\4&3\end{pmatrix}$.</p><details><summary>Ver solución</summary><p>$|A|=9-8=1$. $A^{-1}=\begin{pmatrix}3&-2\\-4&3\end{pmatrix}$.</p></details></div>
<div class="q"><p>2. ¿Para qué valores de $k$ es invertible $\begin{pmatrix}k&4\\1&k\end{pmatrix}$?</p><details><summary>Ver solución</summary><p>$|A|=k^2-4=0\iff k=\pm2$. Invertible si $k\neq2$ y $k\neq-2$.</p></details></div>
<div class="q"><p>3. Si $A$ y $B$ son invertibles, simplifica $(B^{-1}A^{-1})^{-1}$.</p><details><summary>Ver solución</summary><p>$(B^{-1}A^{-1})^{-1}=(A^{-1})^{-1}(B^{-1})^{-1}=AB$.</p></details></div>
<div class="q"><p>4. Si $A$ es de orden 3 y $|A|=4$, ¿cuánto vale $|(2A)^{-1}|$?</p><details><summary>Ver solución</summary><p>$|2A|=8\cdot4=32$, luego $|(2A)^{-1}|=\frac1{32}$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'ecmatriciales',
  title: 'Ecuaciones y sistemas matriciales',
  sub: 'Despejar la incógnita matricial respetando el lado por el que se multiplica, sacar factor común con I y qué hacer cuando no hay inversa',
  html: R`
<p>Una <b>ecuación matricial</b> es una igualdad en la que la incógnita es una matriz $X$. Se resuelven como las ecuaciones de primer grado, con dos diferencias fundamentales: <b>no se divide</b> (se multiplica por la inversa) y <b>el lado importa</b> (multiplicar por la izquierda no es lo mismo que por la derecha, porque el producto no es conmutativo).</p>

<h3>Las tres ecuaciones básicas</h3>
<div class="tw"><table class="t">
<tr><th>Ecuación</th><th>Qué haces</th><th>Solución</th></tr>
<tr><td>$AX=B$</td><td>Multiplicas por $A^{-1}$ <b>por la izquierda</b> en ambos miembros</td><td>$X=A^{-1}B$</td></tr>
<tr><td>$XA=B$</td><td>Multiplicas por $A^{-1}$ <b>por la derecha</b></td><td>$X=BA^{-1}$</td></tr>
<tr><td>$AXB=C$</td><td>$A^{-1}$ por la izquierda y $B^{-1}$ por la derecha</td><td>$X=A^{-1}CB^{-1}$</td></tr>
</table></div>
<p>En todos los casos hace falta que la matriz que «quitas» sea <b>invertible</b>: compruébalo con el determinante y escríbelo.</p>
<div class="box warn"><b>Error gravísimo</b> De $AX=B$ escribir $X=BA^{-1}$ o $X=\frac{B}{A}$. Fíjate en que $A^{-1}AX=A^{-1}B$ obliga a poner $A^{-1}$ <b>delante</b> de $B$ porque estaba delante de $X$. Además, comprueba que las dimensiones encajan: si $B$ es $3\times2$, $A^{-1}B$ existe pero $BA^{-1}$ no.</div>
<div class="worked"><div class="wt">Ejemplo resuelto · $AX=B$ y $XA=B$</div>
<p>Sean $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$ y $B=\begin{pmatrix}1&0\\2&1\end{pmatrix}$. Resuelve (a) $AX=B$; (b) $XA=B$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Inversa:</b> $|A|=1\neq0$; $A^{-1}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$.</li>
<li><b>(a)</b> $X=A^{-1}B=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}\begin{pmatrix}1&0\\2&1\end{pmatrix}=\begin{pmatrix}3-2&-1\\-5+4&2\end{pmatrix}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$.</li>
<li><b>Compruebo (a):</b> $AX=\begin{pmatrix}2-1&-2+2\\5-3&-5+6\end{pmatrix}=\begin{pmatrix}1&0\\2&1\end{pmatrix}=B$ ✓.</li>
<li><b>(b)</b> $X=BA^{-1}=\begin{pmatrix}1&0\\2&1\end{pmatrix}\begin{pmatrix}3&-1\\-5&2\end{pmatrix}=\begin{pmatrix}3&-1\\6-5&-2+2\end{pmatrix}=\begin{pmatrix}3&-1\\1&0\end{pmatrix}$.</li>
<li><b>Compruebo (b):</b> $XA=\begin{pmatrix}6-5&3-3\\2&1\end{pmatrix}=B$ ✓.</li>
</ol>
<p class="result">Resultado: (a) $X=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$; (b) $X=\begin{pmatrix}3&-1\\1&0\end{pmatrix}$. Soluciones distintas: el lado importa.</p></details></div>
<div class="worked"><div class="wt">Ejemplo resuelto · $AXB=C$</div>
<p>Resuelve $AXB=C$ con $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, $B=\begin{pmatrix}2&1\\1&1\end{pmatrix}$, $C=\begin{pmatrix}1&2\\0&1\end{pmatrix}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Invertibilidad:</b> $|A|=1$, $|B|=2-1=1$: ambas invertibles. $A^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}$, $B^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$.</li>
<li><b>Despejo:</b> $A^{-1}(AXB)B^{-1}=A^{-1}CB^{-1}\Rightarrow X=A^{-1}CB^{-1}$.</li>
<li><b>$A^{-1}C$:</b> $\begin{pmatrix}1&-1\\0&1\end{pmatrix}\begin{pmatrix}1&2\\0&1\end{pmatrix}=\begin{pmatrix}1&1\\0&1\end{pmatrix}$.</li>
<li><b>Por $B^{-1}$:</b> $\begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}1&-1\\-1&2\end{pmatrix}=\begin{pmatrix}0&1\\-1&2\end{pmatrix}$.</li>
<li><b>Compruebo:</b> $AX=\begin{pmatrix}-1&3\\-1&2\end{pmatrix}$ y $(AX)B=\begin{pmatrix}-2+3&-1+3\\-2+2&-1+2\end{pmatrix}=\begin{pmatrix}1&2\\0&1\end{pmatrix}=C$ ✓.</li>
</ol>
<p class="result">Resultado: $X=\begin{pmatrix}0&1\\-1&2\end{pmatrix}$.</p></details></div>

<h3>Ecuaciones con varios términos: agrupar y sacar factor común</h3>
<p>Cuando $X$ aparece varias veces (p. ej. $AX+B=CX$ o $AX=2X+B$), la receta es:</p>
<ol>
<li>Pasa todos los términos con $X$ a un miembro y el resto al otro: $AX-CX=-B$.</li>
<li>Saca $X$ factor común <b>por el mismo lado</b> en que está en todos los términos: $(A-C)X=-B$. Si $X$ está a la izquierda en unos y a la derecha en otros ($AX=XB$), <b>no se puede</b> sacar factor común.</li>
<li>Si aparece un número multiplicando a $X$, escríbelo como $kI$: $AX-2X=AX-2IX=(A-2I)X$. ¡Nunca escribas $(A-2)X$: no se puede restar un número a una matriz!</li>
<li>Comprueba que la matriz del paréntesis es invertible y despeja.</li>
</ol>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Sean $A=\begin{pmatrix}3&1\\1&2\end{pmatrix}$ y $B=\begin{pmatrix}1&2\\3&4\end{pmatrix}$. Resuelve $AX=2X+B$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Agrupo:</b> $AX-2X=B\Rightarrow (A-2I)X=B$.</li>
<li><b>Matriz del paréntesis:</b> $A-2I=\begin{pmatrix}1&1\\1&0\end{pmatrix}$, con determinante $0-1=-1\neq0$: es invertible.</li>
<li><b>Inversa:</b> $(A-2I)^{-1}=\frac{1}{-1}\begin{pmatrix}0&-1\\-1&1\end{pmatrix}=\begin{pmatrix}0&1\\1&-1\end{pmatrix}$.</li>
<li><b>Despejo:</b> $X=(A-2I)^{-1}B=\begin{pmatrix}0&1\\1&-1\end{pmatrix}\begin{pmatrix}1&2\\3&4\end{pmatrix}=\begin{pmatrix}3&4\\-2&-2\end{pmatrix}$.</li>
<li><b>Compruebo:</b> $AX=\begin{pmatrix}9-2&12-2\\3-4&4-4\end{pmatrix}=\begin{pmatrix}7&10\\-1&0\end{pmatrix}$; $\;2X+B=\begin{pmatrix}7&10\\-1&0\end{pmatrix}$ ✓.</li>
</ol>
<p class="result">Resultado: $X=\begin{pmatrix}3&4\\-2&-2\end{pmatrix}$.</p></details></div>
<div class="box ex"><b>Con $X$ a la izquierda</b> $XA+3I=2X$ con $A=\begin{pmatrix}3&1\\2&1\end{pmatrix}$: $XA-2X=-3I\Rightarrow X(A-2I)=-3I$. Como $A-2I=\begin{pmatrix}1&1\\2&-1\end{pmatrix}$ tiene determinante $-3$, $(A-2I)^{-1}=\frac{1}{3}\begin{pmatrix}1&1\\2&-1\end{pmatrix}$ y $X=-3I(A-2I)^{-1}=\begin{pmatrix}-1&-1\\-2&1\end{pmatrix}$. Comprobación: $X(A-2I)=\begin{pmatrix}-3&0\\0&-3\end{pmatrix}$ ✓.</div>
<div class="tw"><table class="t">
<tr><th>Ecuación</th><th>Agrupando</th><th>Solución</th></tr>
<tr><td>$AX+B=CX$</td><td>$(A-C)X=-B$</td><td>$X=(A-C)^{-1}(-B)$</td></tr>
<tr><td>$XA+B=X$</td><td>$X(A-I)=-B$</td><td>$X=-B(A-I)^{-1}$</td></tr>
<tr><td>$AX+X=B$</td><td>$(A+I)X=B$</td><td>$X=(A+I)^{-1}B$</td></tr>
<tr><td>$AXA^{-1}=B$</td><td>—</td><td>$X=A^{-1}BA$</td></tr>
<tr><td>$X^tA=B$</td><td>$X^t=BA^{-1}$</td><td>$X=(BA^{-1})^t=(A^{-1})^tB^t$</td></tr>
</table></div>

<h3>Cuando no se puede despejar: plantear incógnitas</h3>
<p>Si la matriz que habría que invertir tiene <b>determinante cero</b>, o si $X$ aparece a ambos lados ($AX=XA$), o con potencias ($X^2=\dots$), <b>no se despeja</b>. Entonces se escribe $X$ con incógnitas, $X=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, se operan ambos miembros y se igualan elemento a elemento. Suele salir un sistema con infinitas soluciones (o ninguna).</p>
<div class="worked"><div class="wt">Ejemplo resuelto · matriz no invertible</div>
<p>Halla todas las matrices $X$ de orden 2 tales que $AX=B$, con $A=\begin{pmatrix}1&1\\1&1\end{pmatrix}$ y $B=\begin{pmatrix}2&0\\2&0\end{pmatrix}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>¿Se puede despejar?</b> $|A|=0$: no existe $A^{-1}$. Planteo incógnitas.</li>
<li><b>Producto:</b> $AX=\begin{pmatrix}a+c&b+d\\a+c&b+d\end{pmatrix}$.</li>
<li><b>Igualo:</b> $a+c=2$, $b+d=0$ (las dos filas dan las mismas ecuaciones).</li>
<li><b>Resuelvo:</b> $c=2-a$, $d=-b$, con $a,b$ libres.</li>
</ol>
<p class="result">Resultado: infinitas soluciones, $X=\begin{pmatrix}a&b\\2-a&-b\end{pmatrix}$, $a,b\in\mathbb{R}$. (Si $B$ tuviera filas distintas, p. ej. $\begin{pmatrix}2&0\\1&0\end{pmatrix}$, no habría ninguna solución.)</p></details></div>

<h3>Sistemas de ecuaciones matriciales</h3>
<p>Si hay dos incógnitas matriciales, $X$ e $Y$, con coeficientes <b>numéricos</b>, se resuelven por <b>reducción o sustitución</b> exactamente como con números (los números conmutan con las matrices).</p>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Resuelve $\begin{cases}2X+3Y=\begin{pmatrix}2&3\\1&5\end{pmatrix}\\[2pt] X-Y=\begin{pmatrix}1&-1\\3&0\end{pmatrix}\end{cases}$</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Llamo</b> $M$ y $N$ a los segundos miembros. Multiplico la segunda ecuación por 3 y sumo: $5X=M+3N$.</li>
<li><b>$M+3N$</b> $=\begin{pmatrix}2+3&3-3\\1+9&5+0\end{pmatrix}=\begin{pmatrix}5&0\\10&5\end{pmatrix}\Rightarrow X=\begin{pmatrix}1&0\\2&1\end{pmatrix}$.</li>
<li><b>$Y=X-N$</b> $=\begin{pmatrix}1-1&0+1\\2-3&1-0\end{pmatrix}=\begin{pmatrix}0&1\\-1&1\end{pmatrix}$.</li>
<li><b>Compruebo</b> la primera: $2X+3Y=\begin{pmatrix}2&0\\4&2\end{pmatrix}+\begin{pmatrix}0&3\\-3&3\end{pmatrix}=\begin{pmatrix}2&3\\1&5\end{pmatrix}$ ✓.</li>
</ol>
<p class="result">Resultado: $X=\begin{pmatrix}1&0\\2&1\end{pmatrix}$, $\;Y=\begin{pmatrix}0&1\\-1&1\end{pmatrix}$.</p></details></div>
<div class="box warn"><b>Cuidado</b> Si los coeficientes son <b>matrices</b> ($AX+BY=C$), no se puede reducir como con números sin respetar el lado; en esos casos suele ser mejor despejar una incógnita (multiplicando por inversas por el lado correcto) y sustituir.</div>

<div class="box tip"><b>En la PAU de Madrid</b> Es un ejercicio muy frecuente: «despeja $X$ y calcúlala». Se puntúa por separado (1) el despeje correcto razonado, (2) la justificación de que la matriz es invertible y (3) las cuentas. Aunque te equivoques en una cuenta, un despeje bien hecho suma. Termina siempre comprobando la solución.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Despeja $X$ en $BXA=C$ (supón $A,B$ invertibles).</p><details><summary>Ver solución</summary><p>$X=B^{-1}CA^{-1}$.</p></details></div>
<div class="q"><p>2. Despeja $X$ en $XA-B=2X$.</p><details><summary>Ver solución</summary><p>$XA-2X=B\Rightarrow X(A-2I)=B\Rightarrow X=B(A-2I)^{-1}$, si $|A-2I|\neq0$.</p></details></div>
<div class="q"><p>3. ¿Qué está mal en «$AX=3X\Rightarrow (A-3)X=O\Rightarrow X=O$»?</p><details><summary>Ver solución</summary><p>Dos errores: debe ser $(A-3I)X=O$, y de ahí solo se deduce $X=O$ si $A-3I$ es invertible. Si $|A-3I|=0$ hay infinitas soluciones no nulas.</p></details></div>
<div class="q"><p>4. Resuelve $X+Y=I$, $X-Y=\begin{pmatrix}1&2\\0&1\end{pmatrix}$.</p><details><summary>Ver solución</summary><p>Sumando: $2X=\begin{pmatrix}2&2\\0&2\end{pmatrix}$, $X=\begin{pmatrix}1&1\\0&1\end{pmatrix}$; $Y=I-X=\begin{pmatrix}0&-1\\0&0\end{pmatrix}$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'rango',
  title: 'Rango de una matriz',
  sub: 'Qué mide el rango, cómo calcularlo por menores (orlado) o por Gauss y cómo estudiarlo cuando la matriz depende de un parámetro',
  html: R`
<p>El <b>rango</b> responde a la pregunta: ¿cuánta información <b>de verdad distinta</b> contiene una matriz? Si una fila es suma de otras dos, no aporta nada nuevo. El rango cuenta las filas (o columnas) que realmente son independientes. Es la pieza clave del teorema de Rouché–Frobenius, y por tanto de la discusión de sistemas.</p>

<h3>Dependencia lineal y definición de rango</h3>
<div class="box def"><b>Definición</b> Unas filas $F_1,\dots,F_k$ son <b>linealmente dependientes</b> si alguna se puede escribir como combinación lineal de las demás ($F_3=2F_1-F_2$, por ejemplo). Si no, son <b>linealmente independientes</b>.<br>El <b>rango</b> de $A$, $\operatorname{rg}(A)$, es el número máximo de filas linealmente independientes. <b>Coincide</b> con el número máximo de columnas linealmente independientes.</div>
<div class="box def"><b>Caracterización por menores</b> $\operatorname{rg}(A)$ es el orden del mayor menor (determinante de una submatriz cuadrada) <b>no nulo</b>. Es decir, $\operatorname{rg}(A)=r$ si hay un menor de orden $r$ distinto de cero y todos los de orden $r+1$ son nulos.</div>
<ul>
<li>$\operatorname{rg}(A)\le\min(m,n)$ si $A$ es $m\times n$. Solo la matriz nula tiene rango 0.</li>
<li>Si $A$ es cuadrada de orden $n$: $\operatorname{rg}(A)=n\iff|A|\neq0\iff A$ invertible.</li>
<li>Una fila nula, repetida o combinación de otras se puede <b>suprimir</b> sin cambiar el rango.</li>
</ul>
<div class="box ex"><b>Ejemplo</b> En $\begin{pmatrix}1&2&3\\2&4&6\\0&1&1\end{pmatrix}$, $F_2=2F_1$. Quitándola quedan dos filas no proporcionales: rango 2. Con menores: $\begin{vmatrix}1&2\\0&1\end{vmatrix}=1\neq0$ y el $3\times3$ es 0 (dos filas proporcionales) ⇒ rango 2.</div>

<h3>Cálculo por menores: el método del orlado</h3>
<ol>
<li>Busca un elemento no nulo: rango $\ge1$.</li>
<li>Busca un menor de orden 2 no nulo: rango $\ge2$.</li>
<li><b>Orla</b> ese menor: añádele una fila y una columna más de todas las formas posibles y calcula esos menores de orden 3. Si alguno es no nulo, rango $\ge3$, y sigues orlando ese. Si <b>todos</b> los que orlan son nulos, el rango es 2.</li>
</ol>
<p>La ventaja del orlado es que no hace falta calcular <b>todos</b> los menores de orden 3: solo los que contienen al menor no nulo que ya tienes. En una matriz $3\times4$ con un menor de orden 2 no nulo fijado, basta con 2 menores de orden 3 (los que añaden la fila que falta y cada una de las dos columnas restantes).</p>
<div class="worked"><div class="wt">Ejemplo resuelto · orlado sin parámetro</div>
<p>Calcula el rango de $M=\begin{pmatrix}1&2&0&1\\2&1&1&0\\3&3&1&1\end{pmatrix}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Menor de orden 2:</b> $\begin{vmatrix}1&2\\2&1\end{vmatrix}=1-4=-3\neq0$ (filas 1-2, columnas 1-2) ⇒ $\operatorname{rg}\ge2$.</li>
<li><b>Orlo con la fila 3 y la columna 3:</b> $\begin{vmatrix}1&2&0\\2&1&1\\3&3&1\end{vmatrix}=(1+6+0)-(0+3+4)=0$.</li>
<li><b>Orlo con la fila 3 y la columna 4:</b> $\begin{vmatrix}1&2&1\\2&1&0\\3&3&1\end{vmatrix}=(1+0+6)-(3+0+4)=0$.</li>
<li><b>Conclusión:</b> todos los menores que orlan son nulos (de hecho $F_3=F_1+F_2$).</li>
</ol>
<p class="result">Resultado: $\operatorname{rg}(M)=2$.</p></details></div>

<h3>Cálculo por Gauss</h3>
<p>Las operaciones elementales por filas <b>no cambian el rango</b>. Se escalona la matriz (ceros debajo de cada pivote) y el rango es el <b>número de filas no nulas</b> que quedan.</p>
<div class="box ex"><b>Ejemplo</b> La matriz $M$ anterior: $F_2\to F_2-2F_1$ da $(0,-3,1,-2)$; $F_3\to F_3-3F_1$ da $(0,-3,1,-2)$; $F_3\to F_3-F_2$ da $(0,0,0,0)$. Quedan 2 filas no nulas: rango 2 ✓.</div>
<div class="box tip"><b>¿Menores o Gauss?</b> Sin parámetros, Gauss suele ser más rápido. <b>Con parámetros</b>, los menores son más seguros: con Gauss es fácil dividir sin darte cuenta por una expresión que puede valer 0 (por ejemplo, usar $a-1$ como pivote sin separar el caso $a=1$).</div>

<h3>Rango con parámetro: la receta</h3>
<ol>
<li>Si la matriz es cuadrada, calcula su determinante y <b>factorízalo</b>. Si no es cuadrada, busca un menor del orden máximo que dependa del parámetro (o calcula los menores de orden máximo que orlan uno fijo).</li>
<li>Halla los valores que anulan ese determinante (o <b>todos</b> los menores de orden máximo a la vez).</li>
<li>Para los demás valores, el rango es el máximo.</li>
<li>Para cada valor crítico, <b>sustituye</b> el número en la matriz y calcula el rango de esa matriz numérica.</li>
<li>Resume en una tabla.</li>
</ol>
<div class="worked"><div class="wt">Ejemplo resuelto · 3×3 con parámetro</div>
<p>Estudia el rango de $A=\begin{pmatrix}1&2&1\\1&a&0\\2&4&a+1\end{pmatrix}$ según los valores de $a$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Determinante</b> (fila 1): $1\cdot\big(a(a+1)-0\big)-2\big((a+1)-0\big)+1\cdot(4-2a)=a^2+a-2a-2+4-2a=a^2-3a+2$.</li>
<li><b>Factorizo:</b> $a^2-3a+2=(a-1)(a-2)=0\iff a=1$ o $a=2$.</li>
<li><b>Si $a\neq1$ y $a\neq2$:</b> $|A|\neq0$ ⇒ $\operatorname{rg}(A)=3$.</li>
<li><b>Si $a=1$:</b> $A=\begin{pmatrix}1&2&1\\1&1&0\\2&4&2\end{pmatrix}$. $|A|=0$ y $\begin{vmatrix}1&2\\1&1\end{vmatrix}=-1\neq0$ ⇒ $\operatorname{rg}=2$. (Se ve que $F_3=2F_1$.)</li>
<li><b>Si $a=2$:</b> $A=\begin{pmatrix}1&2&1\\1&2&0\\2&4&3\end{pmatrix}$. $|A|=0$ y $\begin{vmatrix}2&1\\2&0\end{vmatrix}=-2\neq0$ ⇒ $\operatorname{rg}=2$. (Aquí $C_2=2C_1$.)</li>
</ol>
<p class="result">Resultado: $\operatorname{rg}(A)=3$ si $a\notin\{1,2\}$; $\operatorname{rg}(A)=2$ si $a=1$ o $a=2$.</p></details></div>
<div class="worked"><div class="wt">Ejemplo resuelto · 3×4 con parámetro</div>
<p>Estudia el rango de $M=\begin{pmatrix}1&2&1&3\\2&a&2&6\\1&2&a-1&3\end{pmatrix}$ según $a$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Observación:</b> la columna 4 es $3C_1$. Por tanto, cualquier menor que contenga $C_1$ y $C_4$ es nulo, y el rango de $M$ es el de sus tres primeras columnas (el menor $C_2C_3C_4$ es $3$ veces el $C_2C_3C_1$, que es el mismo salvo signo).</li>
<li><b>Menor de orden 3</b> (columnas 1, 2, 3): $\begin{vmatrix}1&2&1\\2&a&2\\1&2&a-1\end{vmatrix}=1\big(a(a-1)-4\big)-2\big(2(a-1)-2\big)+1(4-a)$.</li>
<li><b>Simplifico:</b> $a^2-a-4-4a+8+4-a=a^2-6a+8=(a-2)(a-4)$.</li>
<li><b>Si $a\neq2,4$:</b> hay un menor de orden 3 no nulo ⇒ $\operatorname{rg}(M)=3$ (no puede ser mayor: solo hay 3 filas).</li>
<li><b>Si $a=2$:</b> $M=\begin{pmatrix}1&2&1&3\\2&2&2&6\\1&2&1&3\end{pmatrix}$: $F_3=F_1$. Menor $\begin{vmatrix}1&2\\2&2\end{vmatrix}=-2\neq0$ ⇒ $\operatorname{rg}=2$.</li>
<li><b>Si $a=4$:</b> $M=\begin{pmatrix}1&2&1&3\\2&4&2&6\\1&2&3&3\end{pmatrix}$: $F_2=2F_1$. Menor (filas 1, 3; columnas 1, 3) $\begin{vmatrix}1&1\\1&3\end{vmatrix}=2\neq0$ ⇒ $\operatorname{rg}=2$.</li>
</ol>
<p class="result">Resultado: $\operatorname{rg}(M)=3$ si $a\notin\{2,4\}$; $\operatorname{rg}(M)=2$ si $a=2$ o $a=4$.</p></details></div>
<div class="box warn"><b>Errores típicos</b>
<ul><li>En una matriz no cuadrada, concluir «rango 2» porque <b>un</b> menor de orden 3 es nulo. Hay que comprobar que son nulos <b>todos</b> los que orlan a un menor de orden 2 no nulo.</li>
<li>Al estudiar un valor crítico, no sustituirlo en la matriz y «suponer» el rango.</li>
<li>Olvidar que el rango nunca supera el número de filas ni el de columnas.</li></ul></div>

<h3>Rango y dependencia lineal: para qué sirve</h3>
<ul>
<li><b>Vectores:</b> $k$ vectores son linealmente independientes $\iff$ la matriz que forman tiene rango $k$. Tres vectores de $\mathbb{R}^3$ son independientes $\iff$ su determinante es no nulo (forman una <b>base</b>).</li>
<li><b>Sistemas:</b> el teorema de Rouché compara $\operatorname{rg}(A)$ y $\operatorname{rg}(A^*)$ (ver tema de sistemas).</li>
<li><b>Geometría:</b> posiciones relativas de rectas y planos se deciden con rangos.</li>
</ul>

<div class="box tip"><b>En la PAU de Madrid</b> El rango con parámetro rara vez es un ejercicio aislado; casi siempre es la primera mitad de una discusión de sistema. Pero la técnica es la misma: determinante factorizado, valores críticos y estudio <b>caso por caso sustituyendo</b>. Indica siempre qué menor no nulo justifica cada rango.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. ¿Qué rango tiene $\begin{pmatrix}1&2&3\\2&4&6\\3&6&9\end{pmatrix}$?</p><details><summary>Ver solución</summary><p>Todas las filas son proporcionales a $(1,2,3)$: rango 1.</p></details></div>
<div class="q"><p>2. Una matriz $3\times5$, ¿puede tener rango 4?</p><details><summary>Ver solución</summary><p>No: el rango es como mucho $\min(3,5)=3$.</p></details></div>
<div class="q"><p>3. Estudia el rango de $\begin{pmatrix}1&1&1\\1&a&1\\1&1&a\end{pmatrix}$.</p><details><summary>Ver solución</summary><p>Haciendo ceros, el determinante es $(a-1)^2$. Si $a\neq1$, rango 3. Si $a=1$ todas las filas son $(1,1,1)$: rango 1.</p></details></div>
<div class="q"><p>4. ¿Son linealmente independientes $(1,0,2)$, $(0,1,1)$ y $(1,1,3)$?</p><details><summary>Ver solución</summary><p>No: $(1,1,3)=(1,0,2)+(0,1,1)$. El determinante que forman es 0 y el rango es 2.</p></details></div>
</div>
`
});

TOPIC({
  id: 'sistemas',
  title: 'Sistemas de ecuaciones lineales',
  sub: 'Expresión matricial, clasificación, el teorema de Rouché–Frobenius, los métodos de Gauss y Cramer y cómo interpretar las soluciones geométricamente',
  html: R`
<p>Un sistema de ecuaciones lineales modeliza cualquier situación con varias cantidades desconocidas ligadas por relaciones «de primer grado»: mezclas, precios, producción, intersección de rectas y planos… Este tema te da las herramientas para <b>saber cuántas soluciones tiene</b> un sistema sin resolverlo y para <b>resolverlo</b> eficazmente.</p>

<h3>Expresión matricial</h3>
<p>Un sistema de $m$ ecuaciones con $n$ incógnitas se escribe como $AX=B$:</p>
$$\begin{cases}x+y+z=6\\2x-y+z=3\\x+2y-z=2\end{cases}\iff\underbrace{\begin{pmatrix}1&1&1\\2&-1&1\\1&2&-1\end{pmatrix}}_{A}\underbrace{\begin{pmatrix}x\\y\\z\end{pmatrix}}_{X}=\underbrace{\begin{pmatrix}6\\3\\2\end{pmatrix}}_{B}$$
<p>$A$ es la <b>matriz de coeficientes</b> y $A^*=(A\,|\,B)$ la <b>matriz ampliada</b>: $\;A^*=\left(\begin{array}{ccc|c}1&1&1&6\\2&-1&1&3\\1&2&-1&2\end{array}\right)$.</p>
<p>Si $A$ es cuadrada e invertible, la solución es directamente $X=A^{-1}B$.</p>

<h3>Clasificación</h3>
<div class="tw"><table class="t">
<tr><th>Tipo</th><th>Soluciones</th><th>Sigla</th></tr>
<tr><td>Compatible determinado</td><td>Una única solución</td><td>S.C.D.</td></tr>
<tr><td>Compatible indeterminado</td><td>Infinitas soluciones (dependen de parámetros)</td><td>S.C.I.</td></tr>
<tr><td>Incompatible</td><td>Ninguna solución</td><td>S.I.</td></tr>
</table></div>
<p>Dos sistemas son <b>equivalentes</b> si tienen las mismas soluciones. Las operaciones de Gauss (intercambiar ecuaciones, multiplicar una por un número no nulo, sumarle a una un múltiplo de otra) transforman un sistema en otro equivalente.</p>

<h3>Teorema de Rouché–Frobenius</h3>
<div class="box def"><b>Teorema</b> Sea un sistema con $n$ incógnitas, matriz $A$ y ampliada $A^*$.
<ul><li>Si $\operatorname{rg}(A)\neq\operatorname{rg}(A^*)$: <b>incompatible</b>.</li>
<li>Si $\operatorname{rg}(A)=\operatorname{rg}(A^*)=n$: <b>compatible determinado</b>.</li>
<li>Si $\operatorname{rg}(A)=\operatorname{rg}(A^*)=r\lt n$: <b>compatible indeterminado</b> con $n-r$ parámetros (grados de libertad).</li></ul></div>
<p><b>Intuición:</b> el rango cuenta las ecuaciones que aportan información realmente distinta.</p>
<ul>
<li>Si al añadir la columna de términos independientes <b>sube el rango</b>, es que hay una ecuación que, en los coeficientes, es combinación de las otras pero <b>no en el resultado</b>: algo como «$x+y=3$ y $2x+2y=7$». Contradicción ⇒ sin solución.</li>
<li>Si los rangos coinciden, no hay contradicción. Si hay tantas ecuaciones útiles como incógnitas ($r=n$), la solución queda fijada. Si hay menos ($r\lt n$), sobran $n-r$ incógnitas que pueden tomar cualquier valor.</li>
</ul>
<div class="box tip"><b>Observa</b> $\operatorname{rg}(A)\le\operatorname{rg}(A^*)\le\operatorname{rg}(A)+1$ siempre, porque $A^*$ solo tiene una columna más.</div>

<h3>Método de Gauss</h3>
<p>Consiste en <b>escalonar</b> la matriz ampliada haciendo ceros debajo de la diagonal; luego se resuelve «de abajo arriba» (sustitución regresiva). Además de resolver, Gauss <b>clasifica</b>: una fila $(0\ 0\ 0\,|\,k)$ con $k\neq0$ indica incompatible; una fila entera de ceros indica que esa ecuación sobraba.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · Gauss</div>
<p>Resuelve $\begin{cases}x+y+z=6\\2x-y+z=3\\x+2y-z=2\end{cases}$</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Ampliada:</b> $\left(\begin{array}{ccc|c}1&1&1&6\\2&-1&1&3\\1&2&-1&2\end{array}\right)$.</li>
<li><b>$F_2\to F_2-2F_1$, $F_3\to F_3-F_1$:</b> $\left(\begin{array}{ccc|c}1&1&1&6\\0&-3&-1&-9\\0&1&-2&-4\end{array}\right)$.</li>
<li><b>$F_3\to 3F_3+F_2$:</b> $\left(\begin{array}{ccc|c}1&1&1&6\\0&-3&-1&-9\\0&0&-7&-21\end{array}\right)$. Tres pivotes: rangos $3=3=n$ ⇒ S.C.D.</li>
<li><b>Sustitución regresiva:</b> $-7z=-21\Rightarrow z=3$; $\;-3y-3=-9\Rightarrow y=2$; $\;x=6-2-3=1$.</li>
<li><b>Compruebo</b> en las tres ecuaciones originales: $1+2+3=6$ ✓, $2-2+3=3$ ✓, $1+4-3=2$ ✓.</li>
</ol>
<p class="result">Resultado: S.C.D., $(x,y,z)=(1,2,3)$.</p></details></div>
<p>Cambia los coeficientes y observa cómo los pivotes deciden el tipo de sistema.</p>
<div data-w="gauss"></div>

<h3>Regla de Cramer</h3>
<div class="box def"><b>Regla de Cramer</b> Si el sistema es <b>cuadrado</b> ($n$ ecuaciones, $n$ incógnitas) y $|A|\neq0$, es S.C.D. y
$$x=\frac{|A_x|}{|A|},\quad y=\frac{|A_y|}{|A|},\quad z=\frac{|A_z|}{|A|},$$
donde $A_x$ es la matriz $A$ con la columna de $x$ sustituida por la de términos independientes (análogo para $y$, $z$).</div>
<div class="worked"><div class="wt">Ejemplo resuelto · Cramer</div>
<p>Resuelve por Cramer el mismo sistema anterior.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li>$|A|=\begin{vmatrix}1&1&1\\2&-1&1\\1&2&-1\end{vmatrix}=1(1-2)-1(-2-1)+1(4+1)=-1+3+5=7$.</li>
<li>$|A_x|=\begin{vmatrix}6&1&1\\3&-1&1\\2&2&-1\end{vmatrix}=6(1-2)-1(-3-2)+1(6+2)=-6+5+8=7\Rightarrow x=1$.</li>
<li>$|A_y|=\begin{vmatrix}1&6&1\\2&3&1\\1&2&-1\end{vmatrix}=1(-3-2)-6(-2-1)+1(4-3)=-5+18+1=14\Rightarrow y=2$.</li>
<li>$|A_z|=\begin{vmatrix}1&1&6\\2&-1&3\\1&2&2\end{vmatrix}=1(-2-6)-1(4-3)+6(4+1)=-8-1+30=21\Rightarrow z=3$.</li>
</ol>
<p class="result">Resultado: $(1,2,3)$, igual que por Gauss.</p></details></div>
<div class="box tip"><b>Cramer también en S.C.I.</b> Si $\operatorname{rg}(A)=\operatorname{rg}(A^*)=r\lt n$: quédate con $r$ ecuaciones independientes (las del menor no nulo), pasa las $n-r$ incógnitas sobrantes al segundo miembro como parámetros y aplica Cramer al sistema $r\times r$ resultante.</div>

<h3>Sistemas compatibles indeterminados: cómo dar la solución</h3>
<div class="worked"><div class="wt">Ejemplo resuelto · S.C.I.</div>
<p>Resuelve $\begin{cases}x+y+z=2\\x-y+2z=1\\2x+3z=3\end{cases}$</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Observo</b> que $E_3=E_1+E_2$ (coeficientes y términos independientes). Con Gauss: $F_2\to F_2-F_1$ da $(0,-2,1\,|\,-1)$; $F_3\to F_3-2F_1$ da $(0,-2,1\,|\,-1)$; $F_3\to F_3-F_2$ da fila nula.</li>
<li><b>Rangos:</b> $\operatorname{rg}(A)=\operatorname{rg}(A^*)=2\lt3$ ⇒ S.C.I. con $3-2=1$ parámetro.</li>
<li><b>Parámetro:</b> $z=\lambda$. De $-2y+\lambda=-1$: $y=\frac{1+\lambda}{2}$. De la primera: $x=2-y-z=2-\frac{1+\lambda}2-\lambda=\frac{3-3\lambda}{2}$.</li>
<li><b>Compruebo</b> en $E_2$: $\frac{3-3\lambda}2-\frac{1+\lambda}2+2\lambda=\frac{2-4\lambda}{2}+2\lambda=1$ ✓.</li>
</ol>
<p class="result">Resultado: $(x,y,z)=\left(\frac{3-3\lambda}{2},\ \frac{1+\lambda}{2},\ \lambda\right)$, $\lambda\in\mathbb{R}$. Por ejemplo, $\lambda=1$ da $(0,1,1)$. Si cambiamos el último término independiente a 5, $E_3$ contradice a $E_1+E_2$ y el sistema pasa a ser incompatible.</p></details></div>
<div class="box warn"><b>Errores típicos con S.C.I.</b>
<ul><li>Decir «tiene infinitas soluciones» sin darlas: la PAU pide <b>la expresión general</b> con parámetros.</li>
<li>Elegir como parámetro una incógnita que está «fijada» (si de las ecuaciones sale $x=2$, $x$ no puede ser el parámetro).</li>
<li>No comprobar la solución en <b>todas</b> las ecuaciones originales, incluida la que se eliminó.</li></ul></div>

<h3>Sistemas homogéneos</h3>
<p>Un sistema es <b>homogéneo</b> si todos los términos independientes son 0: $AX=O$. Siempre es compatible (tiene al menos la <b>solución trivial</b> $x=y=z=0$), porque $\operatorname{rg}(A)=\operatorname{rg}(A^*)$ (la columna añadida es nula).</p>
<ul><li>Si $|A|\neq0$ (cuadrado): S.C.D., solo la solución trivial.</li>
<li>Si $|A|=0$: S.C.I., infinitas soluciones además de la trivial.</li></ul>
<div class="box ex"><b>Ejemplo</b> $\begin{cases}x+2y-z=0\\2x+y+z=0\\x-y+2z=0\end{cases}$: $|A|=1(2+1)-2(4-1)-1(-2-1)=3-6+3=0$ ⇒ S.C.I. Sumando las dos primeras, $3x+3y=0\Rightarrow y=-x$; de la primera, $z=x+2y=-x$. Soluciones: $(\lambda,-\lambda,-\lambda)$. Comprobación en la tercera: $\lambda+\lambda-2\lambda=0$ ✓.</div>

<h3>Interpretación geométrica</h3>
<p><b>En el plano</b> (2 incógnitas): cada ecuación es una recta. S.C.D. = rectas que se cortan en un punto; S.C.I. = rectas coincidentes; S.I. = rectas paralelas (o, con 3 rectas, que no pasan todas por un mismo punto). Haz ceros en la segunda ecuación: la recta gira, pero el punto de corte no se mueve.</p>
<div data-w="filas"></div>
<p><b>En el espacio</b> (3 incógnitas): cada ecuación es un plano. Con tres planos:</p>
<div class="tw"><table class="t">
<tr><th>$\operatorname{rg}A$</th><th>$\operatorname{rg}A^*$</th><th>Tipo</th><th>Posición de los tres planos</th></tr>
<tr><td>3</td><td>3</td><td>S.C.D.</td><td>Se cortan en un único punto</td></tr>
<tr><td>2</td><td>2</td><td>S.C.I. (1 parámetro)</td><td>Se cortan en una recta (haz de planos); dos pueden coincidir</td></tr>
<tr><td>1</td><td>1</td><td>S.C.I. (2 parámetros)</td><td>Los tres planos coinciden</td></tr>
<tr><td>2</td><td>3</td><td>S.I.</td><td>Se cortan dos a dos formando un «prisma», o dos son paralelos y el tercero los corta</td></tr>
<tr><td>1</td><td>2</td><td>S.I.</td><td>Planos paralelos (alguno puede coincidir con otro)</td></tr>
</table></div>
<div class="box tip"><b>Para distinguir</b> los casos de la tabla mira si hay ecuaciones con coeficientes proporcionales: dos planos con $(a,b,c)$ proporcionales son paralelos (o coincidentes si también lo es el término independiente).</div>

<div class="box tip"><b>En la PAU de Madrid</b> Resolver un sistema sin parámetros es solo una parte; lo habitual es la <b>discusión con parámetro</b> (tema siguiente). Usa Gauss o Cramer, pero justifica siempre la clasificación con Rouché (rangos) y <b>comprueba</b> la solución sustituyendo: se tarda un minuto y evita perder el apartado.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Un sistema de 3 ecuaciones y 4 incógnitas, ¿puede ser compatible determinado?</p><details><summary>Ver solución</summary><p>No: $\operatorname{rg}(A)\le3\lt4=n$. Será S.C.I. o S.I.</p></details></div>
<div class="q"><p>2. Tras escalonar se obtiene la fila $(0\ 0\ 0\,|\,5)$. ¿Qué tipo de sistema es?</p><details><summary>Ver solución</summary><p>Incompatible: esa fila significa $0=5$; en términos de rangos, $\operatorname{rg}(A^*)=\operatorname{rg}(A)+1$.</p></details></div>
<div class="q"><p>3. Un sistema homogéneo $3\times3$ con $|A|=4$, ¿cuántas soluciones tiene?</p><details><summary>Ver solución</summary><p>Solo una, la trivial $(0,0,0)$: es S.C.D.</p></details></div>
<div class="q"><p>4. Si $\operatorname{rg}(A)=\operatorname{rg}(A^*)=1$ con 3 incógnitas, ¿cuántos parámetros tiene la solución?</p><details><summary>Ver solución</summary><p>$3-1=2$ parámetros (los tres planos coinciden).</p></details></div>
</div>
`
});

TOPIC({
  id: 'discusion',
  title: 'Discusión de sistemas con parámetro',
  sub: 'El ejercicio estrella de la PAU: receta completa para clasificar y resolver un sistema según el valor del parámetro, con matriz cuadrada o no',
  html: R`
<p>«Discute el sistema según los valores de $a$ y resuélvelo cuando sea compatible» es, con diferencia, el ejercicio de Álgebra <b>más repetido</b> en la PAU de Madrid. La buena noticia: siempre se resuelve con la misma receta. Si la dominas, tienes 2–2,5 puntos casi asegurados.</p>
<p><b>Discutir</b> significa decir, para <b>cada</b> valor del parámetro, si el sistema es S.C.D., S.C.I. o S.I. <b>Resolver</b> significa dar las soluciones en los casos compatibles.</p>

<h3>La receta (matriz de coeficientes cuadrada)</h3>
<ol>
<li><b>Escribe</b> $A$ y $A^*$.</li>
<li><b>Calcula $|A|$</b> y <b>factorízalo</b> (haz ceros, saca factor común; evita desarrollar a lo bruto).</li>
<li><b>Valores críticos:</b> resuelve $|A|=0$. Supón que salen $a=a_1$ y $a=a_2$.</li>
<li><b>Caso general</b> $a\neq a_1,a_2$: $|A|\neq0\Rightarrow \operatorname{rg}(A)=3=\operatorname{rg}(A^*)=n$ ⇒ <b>S.C.D.</b> (no hace falta calcular más rangos: $A^*$ no puede tener rango mayor que 3).</li>
<li><b>Cada valor crítico por separado:</b> <b>sustituye</b> el valor en $A^*$ y calcula $\operatorname{rg}(A)$ (será $\le2$) y $\operatorname{rg}(A^*)$ (orlando con la columna de términos independientes). Clasifica con Rouché.</li>
<li><b>Resuelve</b> lo que te pidan: en el caso general, por Cramer (en función de $a$); en los S.C.I., por Gauss con parámetros.</li>
<li><b>Resume</b> en una tabla o lista final.</li>
</ol>
<div class="box warn"><b>Lo que más puntos hace perder</b>
<ul><li>Estudiar los valores críticos «a ojo» sin sustituir y sin calcular rangos.</li>
<li>Olvidar algún caso (por ejemplo, raíces dobles) o no dar la respuesta final ordenada.</li>
<li>En el caso S.C.D., hacer Gauss dividiendo por expresiones con $a$ sin justificar que no son 0.</li>
<li>Confundir «$\operatorname{rg}(A)=2$» con «S.C.I.»: hay que mirar también $\operatorname{rg}(A^*)$.</li></ul></div>

<div data-w="discute"></div>

<h3>Ejemplo 1: el clásico con parámetro en $A$ y en $B$</h3>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Discute según los valores de $a$ y resuelve cuando sea compatible: $\begin{cases}ax+y+z=1\\x+ay+z=a\\x+y+az=a^2\end{cases}$</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Matrices:</b> $A=\begin{pmatrix}a&1&1\\1&a&1\\1&1&a\end{pmatrix}$, $\;A^*=\left(\begin{array}{ccc|c}a&1&1&1\\1&a&1&a\\1&1&a&a^2\end{array}\right)$.</li>
<li><b>Determinante:</b> $F_1\to F_1+F_2+F_3$ y factor común: $|A|=(a+2)\begin{vmatrix}1&1&1\\1&a&1\\1&1&a\end{vmatrix}=(a+2)(a-1)^2$.</li>
<li><b>Valores críticos:</b> $a=1$ (doble) y $a=-2$.</li>
<li><b>Si $a\neq1$ y $a\neq-2$:</b> $\operatorname{rg}(A)=\operatorname{rg}(A^*)=3$ ⇒ <b>S.C.D.</b></li>
<li><b>Si $a=1$:</b> las tres ecuaciones son $x+y+z=1$. $\operatorname{rg}(A)=\operatorname{rg}(A^*)=1\lt3$ ⇒ <b>S.C.I. con 2 parámetros</b>.</li>
<li><b>Si $a=-2$:</b> $A^*=\left(\begin{array}{ccc|c}-2&1&1&1\\1&-2&1&-2\\1&1&-2&4\end{array}\right)$. $|A|=0$ y $\begin{vmatrix}-2&1\\1&-2\end{vmatrix}=3\neq0$ ⇒ $\operatorname{rg}(A)=2$. Orlo con la columna de términos: $\begin{vmatrix}-2&1&1\\1&-2&-2\\1&1&4\end{vmatrix}=-2(-8+2)-1(4+2)+1(1+2)=12-6+3=9\neq0$ ⇒ $\operatorname{rg}(A^*)=3$ ⇒ <b>S.I.</b></li>
<li><b>Resolución S.C.D. (Cramer):</b> $|A_x|=\begin{vmatrix}1&1&1\\a&a&1\\a^2&1&a\end{vmatrix}=-(a-1)^2(a+1)$, $\;|A_y|=\begin{vmatrix}a&1&1\\1&a&1\\1&a^2&a\end{vmatrix}=(a-1)^2$, $\;|A_z|=\begin{vmatrix}a&1&1\\1&a&a\\1&1&a^2\end{vmatrix}=(a-1)^2(a+1)^2$. Dividiendo entre $(a+2)(a-1)^2$ (se simplifica $(a-1)^2$, que no es 0 en este caso).</li>
<li><b>Resolución $a=1$:</b> $x=1-\lambda-\mu$, $y=\lambda$, $z=\mu$.</li>
<li><b>Comprobación</b> del S.C.D. con $a=0$: la fórmula da $(-\frac12,\frac12,\frac12)$; en el sistema $y+z=1$ ✓, $x+z=0$ ✓, $x+y=0$ ✓.</li>
</ol>
<p class="result">Resultado: si $a\notin\{1,-2\}$, S.C.D. con $x=-\dfrac{a+1}{a+2},\ y=\dfrac{1}{a+2},\ z=\dfrac{(a+1)^2}{a+2}$. Si $a=1$, S.C.I.: $(1-\lambda-\mu,\lambda,\mu)$. Si $a=-2$, S.I.</p></details></div>
<div class="box tip"><b>Truco</b> En el caso $a=-2$ el S.I. se ve también sumando las tres ecuaciones: los primeros miembros suman $0$ y los segundos $1-2+4=3$, es decir, $0=3$. Explicaciones así, además de los rangos, dejan muy buena impresión.</div>

<h3>Ejemplo 2: un valor da S.C.I. y otro S.I.</h3>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Discute y resuelve según $m$: $\begin{cases}x+y+z=2\\x+2y+mz=1\\x+my+2z=3\end{cases}$</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Determinante</b> (fila 1): $|A|=1(4-m^2)-1(2-m)+1(m-2)=4-m^2-2+m+m-2=-m^2+2m=-m(m-2)$.</li>
<li><b>Valores críticos:</b> $m=0$ y $m=2$.</li>
<li><b>Si $m\neq0,2$:</b> S.C.D.</li>
<li><b>Si $m=0$:</b> $A^*=\left(\begin{array}{ccc|c}1&1&1&2\\1&2&0&1\\1&0&2&3\end{array}\right)$. $\begin{vmatrix}1&1\\1&2\end{vmatrix}=1\neq0$ ⇒ $\operatorname{rg}(A)=2$. Orlando con la columna $B$: $\begin{vmatrix}1&1&2\\1&2&1\\1&0&3\end{vmatrix}=(6+1+0)-(4+0+3)=0$ ⇒ $\operatorname{rg}(A^*)=2$ ⇒ <b>S.C.I.</b> (De hecho $F_2+F_3=2F_1$ en $A^*$.)</li>
<li><b>Si $m=2$:</b> $A^*=\left(\begin{array}{ccc|c}1&1&1&2\\1&2&2&1\\1&2&2&3\end{array}\right)$. $\operatorname{rg}(A)=2$ (filas 2 y 3 iguales en $A$, menor $\begin{vmatrix}1&1\\1&2\end{vmatrix}\neq0$). Orlo: $\begin{vmatrix}1&1&2\\1&2&1\\1&2&3\end{vmatrix}=1(6-2)-1(3-1)+2(2-2)=2\neq0$ ⇒ $\operatorname{rg}(A^*)=3$ ⇒ <b>S.I.</b> (Las ecuaciones 2 y 3 dicen $x+2y+2z=1$ y $=3$ a la vez.)</li>
<li><b>Resolución S.C.D. por Cramer:</b> $|A_x|=\begin{vmatrix}2&1&1\\1&2&m\\3&m&2\end{vmatrix}=-2m(m-2)$, $\;|A_y|=\begin{vmatrix}1&2&1\\1&1&m\\1&3&2\end{vmatrix}=-m$, $\;|A_z|=\begin{vmatrix}1&1&2\\1&2&1\\1&m&3\end{vmatrix}=m$.</li>
<li><b>Divido</b> entre $-m(m-2)$: $x=2$, $\;y=\frac{1}{m-2}$, $\;z=-\frac{1}{m-2}$.</li>
<li><b>Resolución $m=0$:</b> uso las dos primeras ecuaciones (las del menor no nulo) con $z=\lambda$: $x+y=2-\lambda$, $x+2y=1$ ⇒ $y=\lambda-1$, $x=3-2\lambda$.</li>
<li><b>Compruebo</b> $m=0$ en la tercera: $x+2z=3-2\lambda+2\lambda=3$ ✓. Y el S.C.D. con $m=1$: $(2,-1,1)$ cumple $2-1+1=2$ ✓, $2-2+1=1$ ✓, $2-1+2=3$ ✓.</li>
</ol>
<p class="result">Resultado: $m\notin\{0,2\}$: S.C.D., $\left(2,\frac1{m-2},\frac{-1}{m-2}\right)$. $m=0$: S.C.I., $(3-2\lambda,\ \lambda-1,\ \lambda)$. $m=2$: S.I.</p></details></div>

<h3>Matriz no cuadrada: orlar la ampliada</h3>
<p>Si hay <b>más ecuaciones que incógnitas</b> (p. ej. 3 ecuaciones y 2 incógnitas), $A$ no tiene determinante, pero $A^*$ sí puede ser cuadrada. La receta cambia:</p>
<ol>
<li>Calcula $|A^*|$ y factorízalo.</li>
<li>Si $|A^*|\neq0$: $\operatorname{rg}(A^*)=3\gt2\ge\operatorname{rg}(A)$ ⇒ <b>S.I.</b></li>
<li>Para los valores que anulan $|A^*|$, sustituye y calcula $\operatorname{rg}(A)$ y $\operatorname{rg}(A^*)$.</li>
</ol>
<p>Si hay <b>menos ecuaciones que incógnitas</b> (p. ej. 2 ecuaciones y 3 incógnitas), nunca puede ser S.C.D.; estudia los menores de orden 2 de $A$ y de $A^*$.</p>

<h3>Ejemplo 3: más ecuaciones que incógnitas</h3>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Discute y resuelve según $a$: $\begin{cases}x+ay=1\\ax+y=1\\x+y=a\end{cases}$</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Matrices:</b> $A=\begin{pmatrix}1&a\\a&1\\1&1\end{pmatrix}$ ($3\times2$, $\operatorname{rg}\le2$) y $A^*=\left(\begin{array}{cc|c}1&a&1\\a&1&1\\1&1&a\end{array}\right)$, cuadrada.</li>
<li><b>$|A^*|$</b> $=1(a-1)-a(a^2-1)+1(a-1)=2(a-1)-a(a-1)(a+1)=(a-1)(2-a^2-a)=-(a-1)^2(a+2)$.</li>
<li><b>Si $a\neq1,-2$:</b> $\operatorname{rg}(A^*)=3$ y $\operatorname{rg}(A)\le2$ ⇒ <b>S.I.</b> (tres rectas que no pasan por un punto común).</li>
<li><b>Si $a=1$:</b> las tres ecuaciones son $x+y=1$: $\operatorname{rg}(A)=\operatorname{rg}(A^*)=1\lt2$ ⇒ <b>S.C.I.</b> con 1 parámetro: $(1-\lambda,\lambda)$.</li>
<li><b>Si $a=-2$:</b> $A=\begin{pmatrix}1&-2\\-2&1\\1&1\end{pmatrix}$, $\begin{vmatrix}1&-2\\-2&1\end{vmatrix}=-3\neq0$ ⇒ $\operatorname{rg}(A)=2=\operatorname{rg}(A^*)$ (pues $|A^*|=0$) $=n$ ⇒ <b>S.C.D.</b></li>
<li><b>Resuelvo $a=-2$</b> con las dos primeras: $x-2y=1$, $-2x+y=1$. De la primera $x=1+2y$; sustituyendo, $-2-4y+y=1\Rightarrow y=-1$, $x=-1$.</li>
<li><b>Compruebo</b> la tercera: $x+y=-2=a$ ✓.</li>
</ol>
<p class="result">Resultado: $a\notin\{1,-2\}$: S.I. $\;a=1$: S.C.I., $(1-\lambda,\lambda)$. $\;a=-2$: S.C.D., $(x,y)=(-1,-1)$.</p></details></div>

<h3>Cómo presentar la respuesta</h3>
<p>Termina siempre con un resumen claro como este (ejemplo 2):</p>
<div class="tw"><table class="t">
<tr><th>Valor</th><th>$\operatorname{rg}A$</th><th>$\operatorname{rg}A^*$</th><th>Tipo</th><th>Solución</th></tr>
<tr><td>$m\neq0,\,2$</td><td>3</td><td>3</td><td>S.C.D.</td><td>$\left(2,\frac1{m-2},\frac{-1}{m-2}\right)$</td></tr>
<tr><td>$m=0$</td><td>2</td><td>2</td><td>S.C.I.</td><td>$(3-2\lambda,\lambda-1,\lambda)$</td></tr>
<tr><td>$m=2$</td><td>2</td><td>3</td><td>S.I.</td><td>—</td></tr>
</table></div>
<div class="box tip"><b>Atajos que ahorran tiempo</b>
<ul><li>Si $|A|$ tiene una raíz doble que hace todas las filas iguales (como $a=1$ en el ejemplo 1), el rango es 1: dilo directamente.</li>
<li>En los valores críticos, mira primero si hay ecuaciones proporcionales: muchas veces se ve el tipo sin calcular nada (y luego lo confirmas con rangos).</li>
<li>Si solo te piden resolver «para $a=\dots$», sustituye y resuelve ese sistema numérico: no hace falta Cramer general.</li>
<li>Si el sistema es <b>homogéneo</b>, siempre es compatible: solo distingues S.C.D. ($|A|\neq0$) y S.C.I. ($|A|=0$).</li></ul></div>

<h3>Errores típicos</h3>
<div class="box warn"><b>Cuidado</b>
<ul><li>Hacer Gauss con el parámetro y dividir por $a-1$ sin separar el caso $a=1$: pierdes un caso.</li>
<li>Calcular mal $|A|$ y obtener valores críticos erróneos: <b>todo</b> lo demás se cae. Comprueba sustituyendo un valor (p. ej. $a=0$) en la matriz y en tu factorización.</li>
<li>En los S.C.I., no indicar el número de parámetros ni la solución general.</li>
<li>En el caso general, no simplificar las fracciones de Cramer (o simplificar un factor que podría ser 0).</li></ul></div>

<div class="box tip"><b>En la PAU de Madrid</b> El reparto habitual de puntos es: discusión (≈ 60%) y resolución de uno o dos casos (≈ 40%). Escribe frases completas: «Si $a\neq1$ y $a\neq-2$, $|A|\neq0$, luego $\operatorname{rg}(A)=\operatorname{rg}(A^*)=3=$ nº de incógnitas y, por el teorema de Rouché–Frobenius, el sistema es compatible determinado». Esa frase vale puntos.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Si $|A|=(a-3)(a+1)$, ¿qué tipo de sistema es para $a=5$?</p><details><summary>Ver solución</summary><p>$|A|=2\cdot6\neq0$ ⇒ S.C.D. (para cualquier $a\neq3,-1$).</p></details></div>
<div class="q"><p>2. En un valor crítico, $\operatorname{rg}(A)=2$ y el menor que orla con la columna de términos vale 0 (y es el único que orla). ¿Tipo?</p><details><summary>Ver solución</summary><p>$\operatorname{rg}(A^*)=2=\operatorname{rg}(A)\lt3$ ⇒ S.C.I. con un parámetro.</p></details></div>
<div class="q"><p>3. Un sistema homogéneo cuadrado tiene $|A|=a(a-2)$. Discútelo.</p><details><summary>Ver solución</summary><p>Siempre compatible. Si $a\neq0,2$: S.C.D. (solo la trivial). Si $a=0$ o $a=2$: S.C.I.</p></details></div>
<div class="q"><p>4. Sistema de 3 ecuaciones con 2 incógnitas con $|A^*|=a-4$. ¿Qué pasa si $a=7$?</p><details><summary>Ver solución</summary><p>$|A^*|\neq0$ ⇒ $\operatorname{rg}(A^*)=3\gt\operatorname{rg}(A)$ ⇒ S.I.</p></details></div>
</div>
`
});

TOPIC({
  id: 'planteamiento',
  title: 'Planteamiento de problemas con sistemas',
  sub: 'Traducir un enunciado (edades, mezclas, precios, producción) a un sistema lineal, resolverlo e interpretar si la solución tiene sentido',
  html: R`
<p>En la PAU (especialmente en Matemáticas CCSS, pero también en Matemáticas II) aparece casi cada año un problema «de enunciado» que se resuelve con un sistema de 3 ecuaciones y 3 incógnitas. La dificultad no está en las cuentas, sino en <b>traducir bien el texto</b>. Una ecuación mal planteada hace que todo el ejercicio valga muy poco, así que dedica tiempo a esta parte.</p>

<h3>Método en 5 pasos</h3>
<ol>
<li><b>Elige las incógnitas</b> y escríbelas explícitamente con sus unidades: «$x$ = número de kg de café A», no solo «$x$ = A».</li>
<li><b>Traduce cada frase</b> a una ecuación. Normalmente hay tantas condiciones como incógnitas.</li>
<li><b>Ordena</b> el sistema (incógnitas a la izquierda, números a la derecha).</li>
<li><b>Resuelve</b> (Gauss suele ser lo más rápido; si te piden discutir, Rouché).</li>
<li><b>Comprueba e interpreta:</b> sustituye en el enunciado (no en tus ecuaciones) y verifica que la solución <b>tiene sentido</b>: positiva, entera si son personas u objetos, dentro de los límites del problema. Responde con una frase.</li>
</ol>

<h3>Diccionario de traducción</h3>
<div class="tw"><table class="t">
<tr><th>Frase</th><th>Ecuación</th></tr>
<tr><td>«$x$ es el doble de $y$»</td><td>$x=2y$</td></tr>
<tr><td>«$x$ excede a $y$ en 5» / «$x$ tiene 5 más que $y$»</td><td>$x=y+5$</td></tr>
<tr><td>«$x$ es 3 unidades menor que el triple de $y$»</td><td>$x=3y-3$</td></tr>
<tr><td>«$x$ e $y$ suman tanto como $z$»</td><td>$x+y=z$</td></tr>
<tr><td>«$x$ es el 20% de $y$»</td><td>$x=0{,}2y$</td></tr>
<tr><td>«$x$ aumenta un 10%»</td><td>$1{,}1x$</td></tr>
<tr><td>«Con un descuento del 15%»</td><td>$0{,}85\cdot$precio</td></tr>
<tr><td>«La media de $x,y,z$ es 8»</td><td>$x+y+z=24$</td></tr>
<tr><td>«Hace 5 años» / «dentro de 5 años»</td><td>$x-5$ / $x+5$ (¡para <b>todas</b> las personas!)</td></tr>
<tr><td>«La proporción de $x$ a $y$ es 2 a 3»</td><td>$3x=2y$</td></tr>
</table></div>
<div class="box warn"><b>Errores típicos</b>
<ul><li>«$x$ es el doble de $y$» escrito como $2x=y$. Truco: prueba con números («si $y=3$, $x$ debería ser 6»).</li>
<li>En problemas de edades, sumar los años a una persona y no a la otra.</li>
<li>Mezclar unidades (euros y céntimos, horas y minutos, kg y g).</li>
<li>Dar como solución $x=12{,}5$ personas sin comentar que no tiene sentido.</li></ul></div>

<h3>Ejemplo 1: edades</h3>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Las edades de un padre, una madre y su hijo suman 90 años. La madre tiene 2 años menos que el padre. Dentro de 8 años, la edad de la madre será 6 años más que el doble de la que tendrá entonces el hijo. Calcula la edad actual de cada uno.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Incógnitas:</b> $p$, $m$, $h$ = edades actuales (en años) del padre, la madre y el hijo.</li>
<li><b>Traducción:</b> $p+m+h=90$; $\;m=p-2$; $\;m+8=2(h+8)+6\iff m-2h=14$.</li>
<li><b>Sistema:</b> $\begin{cases}p+m+h=90\\-p+m=-2\\m-2h=14\end{cases}$</li>
<li><b>Sustitución:</b> $p=m+2$ y $m=14+2h$. En la primera: $(16+2h)+(14+2h)+h=90\Rightarrow 5h=60\Rightarrow h=12$.</li>
<li><b>Resto:</b> $m=14+24=38$, $\;p=40$.</li>
<li><b>Compruebo en el enunciado:</b> $40+38+12=90$ ✓; la madre tiene 2 menos que el padre ✓; dentro de 8 años: madre 46, hijo 20, y $2\cdot20+6=46$ ✓.</li>
</ol>
<p class="result">Resultado: el padre tiene 40 años, la madre 38 y el hijo 12.</p></details></div>

<h3>Ejemplo 2: mezclas y precios</h3>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Un tostadero mezcla tres tipos de café, A, B y C, que cuestan 8, 10 y 12 €/kg respectivamente, para obtener 100 kg de mezcla que vende a 10,40 €/kg (sin ganar ni perder con la mezcla). La cantidad de café C es igual a la suma de las de A y B. ¿Cuántos kilos de cada tipo usa?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Incógnitas:</b> $a$, $b$, $c$ = kg de café A, B y C.</li>
<li><b>Traducción:</b> cantidad total $a+b+c=100$; coste total $8a+10b+12c=100\cdot10{,}40=1040$; condición $c=a+b$.</li>
<li><b>Sustituyo</b> la tercera en la primera: $2c=100\Rightarrow c=50$, y $a+b=50$.</li>
<li><b>En la segunda:</b> $8a+10b=1040-600=440$. Con $b=50-a$: $8a+500-10a=440\Rightarrow a=30$, $b=20$.</li>
<li><b>Compruebo:</b> $30+20+50=100$ ✓; $240+200+600=1040$ ✓, es decir, $10{,}40$ €/kg ✓; $50=30+20$ ✓.</li>
</ol>
<p class="result">Resultado: 30 kg de A, 20 kg de B y 50 kg de C.</p></details></div>
<div class="box tip"><b>Mezclas</b> La ecuación clave es siempre «coste de los ingredientes = coste de la mezcla»: $\sum(\text{cantidad}\cdot\text{precio})=\text{cantidad total}\cdot\text{precio de la mezcla}$. En problemas de porcentajes (aleaciones, disoluciones) es lo mismo con la concentración en lugar del precio.</div>

<h3>Ejemplo 3: soluciones con sentido (enteras y positivas) y parámetro</h3>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>En una hucha hay 20 monedas de 1 €, 2 € y 5 €, que suman 50 €. a) Plantea el sistema y justifica que, con estos datos, no se puede saber cuántas monedas hay de cada tipo. b) Halla todas las posibilidades. c) Si además hay tantas monedas de 1 € como de 5 €, ¿cuántas hay de cada clase? d) ¿Y si el número de monedas de 2 € fuese el triple que el de 5 €?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Incógnitas:</b> $x,y,z$ = nº de monedas de 1, 2 y 5 €. <b>Sistema:</b> $x+y+z=20$, $\;x+2y+5z=50$.</li>
<li><b>a)</b> Dos ecuaciones independientes (rango 2) y tres incógnitas: S.C.I. con un parámetro. Restando: $y+4z=30\Rightarrow y=30-4z$, y $x=20-y-z=3z-10$. Hay infinitas soluciones reales, así que con estos datos no se determina el reparto.</li>
<li><b>b) Sentido:</b> $x,y,z$ deben ser enteros $\ge0$. $x\ge0\Rightarrow z\ge\frac{10}{3}$, es decir, $z\ge4$; $\;y\ge0\Rightarrow z\le7{,}5$, es decir, $z\le7$. Entonces $z\in\{4,5,6,7\}$: $(2,14,4)$, $(5,10,5)$, $(8,6,6)$, $(11,2,7)$.</li>
<li><b>c)</b> $x=z\Rightarrow 3z-10=z\Rightarrow z=5$: $(5,10,5)$. Compruebo: $5+10+5=20$ ✓, $5+20+25=50$ ✓.</li>
<li><b>d)</b> $y=3z\Rightarrow 30-4z=3z\Rightarrow z=\frac{30}{7}$, que no es entero: <b>imposible</b>, aunque el sistema algebraico tenga solución.</li>
</ol>
<p class="result">Resultado: b) 4 posibilidades; c) 5 monedas de 1 €, 10 de 2 € y 5 de 5 €; d) no hay ninguna solución con sentido.</p></details></div>
<div class="box ex"><b>Parámetro en el enunciado</b> Si el apartado d) dijera «el nº de monedas de 2 € es $k$ veces el de 5 €», tendríamos $30-4z=kz\Rightarrow z=\frac{30}{k+4}$. Para que $z$ sea un entero entre 4 y 7 (y $k\ge0$): $z=5\Rightarrow k=2$; $z=6\Rightarrow k=1$; $z=4\Rightarrow k=3{,}5$; $z=7\Rightarrow k=\frac27$. Si $k$ debe ser entero, solo valen $k=1$ ($(8,6,6)$) y $k=2$ ($(5,10,5)$). Así se discute un problema con parámetro: álgebra + condiciones de sentido.</div>

<h3>Problemas de producción y de discusión con parámetro</h3>
<p>En los problemas de producción (una fábrica hace varios productos que consumen recursos), cada <b>recurso</b> da una ecuación: «horas usadas = horas disponibles». Es útil hacer una <b>tabla de datos</b> (filas: productos; columnas: recursos) antes de escribir el sistema. A veces el enunciado incluye un dato desconocido $k$ («si se dispusiera de $k$ horas…») y se pregunta para qué valores tiene solución: se discute con Rouché y después se exige que la solución sea no negativa.</p>
<div class="box ex"><b>Ejemplo breve</b> Un taller hace sillas ($x$) y mesas ($y$). Cada silla lleva 1 h de montaje y 1 h de pintura; cada mesa, 2 h de montaje y 3 h de pintura. Si se usan exactamente 14 h de montaje y 19 h de pintura: $x+2y=14$, $x+3y=19\Rightarrow y=5$, $x=4$. Si las horas de pintura fueran $k$: $y=k-14$, $x=42-2k$; para que tenga sentido, $14\le k\le21$.</div>

<div class="box tip"><b>En la PAU de Madrid</b> Suele valer 2 puntos: aproximadamente la mitad por el <b>planteamiento</b> (incógnitas definidas y ecuaciones correctas) y la otra mitad por la resolución e interpretación. Escribe qué representa cada incógnita, justifica cada ecuación con la frase del enunciado y termina con una respuesta en palabras («Hay 30 kg de…»).</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Traduce: «El precio de A es un 20% más caro que el de B».</p><details><summary>Ver solución</summary><p>$a=1{,}2\,b$.</p></details></div>
<div class="q"><p>2. Traduce: «Hace 3 años, la edad de Ana era el triple de la de Luis».</p><details><summary>Ver solución</summary><p>$a-3=3(l-3)\iff a-3l=-6$.</p></details></div>
<div class="q"><p>3. Un sistema de enunciado da $x=7{,}5$ alumnos. ¿Qué concluyes?</p><details><summary>Ver solución</summary><p>Que el problema, tal como está planteado, no tiene solución con sentido (o que hay un error de planteamiento: revísalo).</p></details></div>
<div class="q"><p>4. Tres números suman 12; el segundo es el doble del primero y el tercero es la suma de los otros dos. Hállalos.</p><details><summary>Ver solución</summary><p>$y=2x$, $z=x+y=3x$, $x+2x+3x=12\Rightarrow x=2$: los números son $2$, $4$, $6$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'pl',
  title: 'Programación lineal',
  sub: 'Inecuaciones y regiones factibles, función objetivo, teorema de los vértices y planteamiento completo de problemas de optimización con restricciones',
  html: R`
<p>La <b>programación lineal</b> resuelve problemas del tipo «¿cuánto produzco de cada cosa para <b>ganar lo máximo</b> (o gastar lo mínimo) sin superar los recursos disponibles?». Es el ejercicio de Álgebra más típico de <b>Matemáticas Aplicadas a las CCSS II</b> y tiene un esquema muy fijo: datos → restricciones → región factible → vértices → valor de la función objetivo → respuesta.</p>

<h3>Inecuaciones lineales y semiplanos</h3>
<p>Una inecuación lineal con dos incógnitas, como $2x+y\le80$, tiene como soluciones todos los puntos de un <b>semiplano</b>: uno de los dos lados de la recta $2x+y=80$ (incluida la recta si la desigualdad es $\le$ o $\ge$).</p>
<ol>
<li>Dibuja la recta $2x+y=80$ con dos puntos fáciles: cortes con los ejes $(0,80)$ y $(40,0)$.</li>
<li>Prueba con un punto que no esté en la recta, normalmente el <b>origen</b>: $2\cdot0+0=0\le80$ ✓. Entonces el semiplano solución es el que <b>contiene al origen</b>. Si no se cumpliera, sería el otro.</li>
</ol>
<div class="box tip"><b>Truco</b> Si la recta pasa por el origen (p. ej. $y\le2x$), prueba con otro punto como $(1,0)$: $0\le2$ ✓.</div>
<p>Un <b>sistema de inecuaciones</b> tiene como solución la <b>intersección</b> de los semiplanos: la <b>región factible</b>. Las restricciones $x\ge0$, $y\ge0$ (no negatividad) aparecen casi siempre y limitan la región al primer cuadrante.</p>

<h3>Elementos de un problema de programación lineal</h3>
<div class="box def"><b>Definiciones</b>
<ul><li><b>Variables de decisión</b> $x$, $y$: lo que decides (unidades producidas, kg comprados…).</li>
<li><b>Función objetivo</b> $z=ax+by$: lo que quieres maximizar (beneficio) o minimizar (coste).</li>
<li><b>Restricciones:</b> inecuaciones lineales que limitan $x$ e $y$.</li>
<li><b>Región factible:</b> conjunto de puntos que cumplen todas las restricciones. Puede ser <b>acotada</b> (un polígono) o <b>no acotada</b> (se extiende hasta el infinito).</li>
<li><b>Solución óptima:</b> punto de la región factible donde $z$ alcanza el máximo (o mínimo).</li></ul></div>
<div class="box def"><b>Teorema fundamental (de los vértices)</b> Si la región factible es <b>acotada</b>, la función objetivo alcanza su máximo y su mínimo, y lo hace en algún <b>vértice</b>. Si lo alcanza en dos vértices consecutivos, lo alcanza en <b>todos los puntos del lado</b> que los une (soluciones múltiples).</div>
<p><b>Por qué:</b> las <b>rectas de nivel</b> $ax+by=k$ son todas paralelas. Al aumentar $k$, la recta se desplaza; el último punto de la región que toca es el máximo, y ese último contacto siempre ocurre en un vértice (o a lo largo de un lado si la recta es paralela a él). Mueve la recta de nivel en el widget:</p>
<div data-w="region"></div>

<h3>Método: dos formas de encontrar el óptimo</h3>
<ol>
<li><b>Método analítico (de los vértices):</b> calcula todos los vértices (intersecciones de rectas frontera, resolviendo sistemas 2×2), evalúa $z$ en cada uno y elige el mayor/menor. Es el más seguro y el que mejor se puntúa.</li>
<li><b>Método gráfico (recta de nivel):</b> dibuja $ax+by=0$ y desplázala paralelamente en el sentido en que crece $z$. Útil para comprobar y para regiones no acotadas.</li>
</ol>
<div class="box warn"><b>Errores típicos</b>
<ul><li>Considerar como vértice una intersección de rectas que <b>no cumple todas las restricciones</b>. Comprueba cada vértice en todas las inecuaciones.</li>
<li>Equivocarse de semiplano (no probar con un punto).</li>
<li>En regiones no acotadas, afirmar que hay máximo «en el vértice más alto».</li>
<li>Olvidar las restricciones implícitas ($x,y\ge0$; enteros si son unidades).</li></ul></div>

<h3>Ejemplo 1: maximizar beneficio (región acotada)</h3>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Un taller fabrica mesas y estanterías. Cada mesa requiere 2 horas de carpintería y 1 hora de barnizado; cada estantería, 1 hora de carpintería y 1 de barnizado. Se dispone de 80 horas de carpintería y 50 de barnizado a la semana, y no se pueden vender más de 30 estanterías. El beneficio es de 40 € por mesa y 30 € por estantería. ¿Cuántas unidades de cada producto deben fabricarse para maximizar el beneficio? ¿Cuál es ese beneficio?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Variables:</b> $x$ = nº de mesas, $y$ = nº de estanterías (semanales).</li>
<li><b>Tabla de datos:</b>
<div class="tw"><table class="t"><tr><th></th><th>Carpintería (h)</th><th>Barnizado (h)</th><th>Beneficio (€)</th></tr><tr><td>Mesa ($x$)</td><td>2</td><td>1</td><td>40</td></tr><tr><td>Estantería ($y$)</td><td>1</td><td>1</td><td>30</td></tr><tr><td>Disponible</td><td>80</td><td>50</td><td></td></tr></table></div></li>
<li><b>Restricciones:</b> $2x+y\le80$; $\;x+y\le50$; $\;y\le30$; $\;x\ge0,\ y\ge0$. <b>Objetivo:</b> maximizar $z=40x+30y$.</li>
<li><b>Rectas frontera:</b> $2x+y=80$ pasa por $(40,0)$ y $(0,80)$; $x+y=50$ por $(50,0)$ y $(0,50)$; $y=30$ horizontal. El origen cumple todas: la región es la que contiene a $(0,0)$.</li>
<li><b>Vértices:</b> $O(0,0)$; $\;A(40,0)$ (eje $x$ con $2x+y=80$); $\;B$: $2x+y=80$, $x+y=50$ ⇒ restando, $x=30$, $y=20$: $B(30,20)$; $\;C$: $x+y=50$, $y=30$ ⇒ $C(20,30)$; $\;D(0,30)$.</li>
<li><b>Compruebo</b> vértices dudosos: $C(20,30)$: $2\cdot20+30=70\le80$ ✓. $A(40,0)$: $40\le50$ ✓.</li>
<li><b>Evalúo</b> $z=40x+30y$: $z(O)=0$; $z(A)=1600$; $z(B)=1200+600=1800$; $z(C)=800+900=1700$; $z(D)=900$.</li>
</ol>
<p class="result">Resultado: el máximo es $z=1800$ € en $B(30,20)$: 30 mesas y 20 estanterías. La región es acotada, así que el máximo existe (teorema de los vértices). Son valores enteros, válidos como unidades.</p></details></div>
<div class="box ex"><b>Soluciones múltiples</b> Si en el mismo problema el beneficio fuera de 40 € por cada producto, $z=40x+40y$: $z(B)=2000$ y $z(C)=2000$, $z(A)=1600$, $z(D)=1200$. El máximo se alcanza en todo el segmento $BC$ (contenido en $x+y=50$, paralelo a las rectas de nivel). Soluciones con sentido (enteras): $(30,20)$, $(29,21)$, …, $(20,30)$, 11 posibilidades.</div>

<h3>Ejemplo 2: minimizar coste (región no acotada)</h3>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Un ganadero mezcla dos piensos, P y Q. Cada kg de P aporta 2 unidades de proteínas y 1 de vitaminas; cada kg de Q, 1 unidad de proteínas y 2 de vitaminas. Necesita al menos 8 unidades de proteínas y 7 de vitaminas. El kg de P cuesta 3 € y el de Q 2 €. ¿Cuántos kg de cada pienso debe comprar para que el coste sea mínimo? ¿Se puede maximizar el coste?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Variables:</b> $x$ = kg de P, $y$ = kg de Q.</li>
<li><b>Restricciones:</b> proteínas $2x+y\ge8$; vitaminas $x+2y\ge7$; $x,y\ge0$. <b>Objetivo:</b> minimizar $C=3x+2y$.</li>
<li><b>Semiplanos:</b> el origen <b>no</b> cumple $2x+y\ge8$ ni $x+2y\ge7$: la región está «por encima» de ambas rectas. Es <b>no acotada</b>.</li>
<li><b>Vértices:</b> en el eje $y$ ($x=0$): $y\ge8$ e $y\ge3{,}5$ ⇒ $(0,8)$. En el eje $x$ ($y=0$): $x\ge4$ y $x\ge7$ ⇒ $(7,0)$. Intersección: $2x+y=8$, $x+2y=7$ ⇒ multiplicando la segunda por 2 y restando, $3y=6$, $y=2$, $x=3$ ⇒ $(3,2)$.</li>
<li><b>Evalúo:</b> $C(0,8)=16$; $C(3,2)=9+4=13$; $C(7,0)=21$.</li>
<li><b>¿Existe el mínimo?</b> En una región no acotada hay que justificarlo: los coeficientes de $C$ son positivos, así que al desplazar la recta de nivel $3x+2y=k$ hacia el origen ($k$ decreciente) el último punto de la región que toca es $(3,2)$. Hacia arriba, $C$ crece sin límite.</li>
</ol>
<p class="result">Resultado: coste mínimo de 13 € con 3 kg de P y 2 kg de Q. No existe coste máximo (la región no está acotada y $C$ crece indefinidamente).</p></details></div>
<div class="box warn"><b>Regiones no acotadas</b> El teorema de los vértices solo garantiza óptimo en regiones <b>acotadas</b>. Si la región es no acotada, puede que exista el mínimo y no el máximo (o al revés, o ninguno). Justifícalo siempre con la recta de nivel o probando un punto lejano: p. ej. $(100,100)$ da $C=500$, mayor que cualquier vértice.</div>

<h3>Ejemplo 3: restricciones con «al menos», «como máximo» y soluciones enteras</h3>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Una agencia organiza viajes de dos tipos. Cada viaje de tipo A necesita 2 guías y 3 autobuses; cada uno de tipo B, 3 guías y 1 autobús. Dispone de 12 guías y 9 autobuses. Cada viaje, sea del tipo que sea, deja el mismo beneficio. ¿Cuántos viajes de cada tipo debe organizar para obtener el máximo beneficio?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Variables:</b> $x$ = viajes de tipo A, $y$ = de tipo B (enteros $\ge0$). <b>Objetivo:</b> maximizar $z=x+y$ (beneficio proporcional al nº de viajes).</li>
<li><b>Restricciones:</b> guías $2x+3y\le12$; autobuses $3x+y\le9$; $x,y\ge0$.</li>
<li><b>Vértices:</b> $(0,0)$, $(3,0)$, $(0,4)$ y la intersección: de $3x+y=9$, $y=9-3x$; $2x+27-9x=12\Rightarrow x=\frac{15}{7}$, $y=9-\frac{45}7=\frac{18}{7}$.</li>
<li><b>Evalúo:</b> $z(3,0)=3$, $z(0,4)=4$, $z\left(\frac{15}7,\frac{18}7\right)=\frac{33}{7}\approx4{,}71$.</li>
<li><b>Soluciones enteras:</b> el óptimo continuo no es entero. Como $z\le4{,}71$, el máximo entero posible es $z=4$. Buscamos puntos enteros factibles con $x+y=4$: $(0,4)$: $12\le12$ ✓, $4\le9$ ✓; $(1,3)$: $11\le12$ ✓, $6\le9$ ✓; $(2,2)$: $10\le12$ ✓, $8\le9$ ✓; $(3,1)$: $9\le12$ ✓, $10\gt9$ ✗.</li>
</ol>
<p class="result">Resultado: como máximo 4 viajes: $(0,4)$, $(1,3)$ o $(2,2)$ (viajes A, B). Redondear el vértice $(2{,}14;\,2{,}57)$ «a lo bruto» a $(2,3)$ no vale: $2\cdot2+3\cdot3=13\gt12$.</p></details></div>
<div class="box tip"><b>Soluciones enteras</b> Si las variables son unidades indivisibles y el vértice óptimo no es entero, busca los puntos enteros de la región cercanos al óptimo y evalúa $z$ en ellos, comprobando todas las restricciones. No basta con redondear.</div>

<h3>Cómo presentar un problema de programación lineal</h3>
<ol>
<li>Define las variables (con unidades).</li>
<li>Tabla de datos (opcional pero muy recomendable).</li>
<li>Función objetivo indicando si se maximiza o minimiza.</li>
<li>Restricciones, incluidas las de no negatividad.</li>
<li>Dibujo de la región factible con las rectas etiquetadas y el semiplano sombreado.</li>
<li>Cálculo de <b>todos</b> los vértices (resolviendo los sistemas).</li>
<li>Tabla con el valor de $z$ en cada vértice.</li>
<li>Respuesta en palabras: «Deben fabricarse 30 mesas y 20 estanterías, con un beneficio máximo de 1800 €».</li>
</ol>

<div class="box tip"><b>En la PAU de Madrid</b> (Matemáticas CCSS) Es uno de los ejercicios más previsibles: casi siempre hay uno en alguna de las opciones. Se puntúa: planteamiento (≈ 40%), región y vértices (≈ 40%) y optimización e interpretación (≈ 20%). A veces piden solo «dibuja la región y calcula sus vértices» o «¿se alcanza el máximo en el punto…?». Haz el dibujo grande, con escala y etiquetas.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. ¿Qué semiplano representa $x-2y\ge4$?</p><details><summary>Ver solución</summary><p>El origen da $0\ge4$, falso: es el semiplano que <b>no</b> contiene al origen (por debajo de la recta $y=\frac{x-4}{2}$).</p></details></div>
<div class="q"><p>2. En una región acotada, $z$ vale 10 en el vértice $A$ y 10 en el vértice consecutivo $B$, y menos en los demás. ¿Dónde está el máximo?</p><details><summary>Ver solución</summary><p>En todos los puntos del segmento $AB$: soluciones múltiples.</p></details></div>
<div class="q"><p>3. Calcula el vértice determinado por $x+y=10$ y $x-y=2$.</p><details><summary>Ver solución</summary><p>Sumando: $2x=12$, $x=6$, $y=4$: $(6,4)$.</p></details></div>
<div class="q"><p>4. Región no acotada «hacia arriba y a la derecha» y $z=2x+5y$. ¿Tiene máximo?</p><details><summary>Ver solución</summary><p>No: al alejarse en la región, $z$ crece sin límite. Puede tener mínimo (en algún vértice).</p></details></div>
</div>
`
});

TOPIC({
  id: 'estrategia-alg',
  title: 'Estrategia de examen: Álgebra',
  sub: 'Qué tipos de ejercicio de Álgebra caen en la PAU de Madrid, cómo reconocerlos al instante, cómo justificar para no perder puntos y cómo comprobar en segundos',
  html: R`
<p>Saber la teoría no basta: en el examen hay que <b>reconocer el tipo de ejercicio en 30 segundos</b>, aplicar la receta adecuada, <b>justificar</b> lo que el corrector necesita ver y <b>comprobar</b> para no perder puntos tontos. Este tema recoge todo eso para el bloque de Álgebra.</p>

<h3>Tipos de ejercicio que caen en Madrid</h3>
<div class="tw"><table class="t">
<tr><th>Tipo</th><th>Cómo lo reconoces</th><th>Receta</th><th>Asignatura</th></tr>
<tr><td>Discusión de sistema con parámetro</td><td>«Discute según los valores de $a$», «resuelve para $a=\dots$»</td><td>$|A|$ factorizado → valores críticos → Rouché caso a caso → Cramer/Gauss</td><td>Mat. II y CCSS</td></tr>
<tr><td>Planteamiento de un sistema</td><td>Enunciado con edades, precios, mezclas, producción</td><td>Incógnitas con unidades → ecuaciones → Gauss → comprobar sentido</td><td>Sobre todo CCSS</td></tr>
<tr><td>Ecuación matricial</td><td>«Despeja $X$», «halla la matriz $X$ que verifica…»</td><td>Agrupar, factor común (con $I$), inversa por el lado correcto, comprobar</td><td>Ambas</td></tr>
<tr><td>Inversa con parámetro</td><td>«¿Para qué valores tiene inversa? Calcúlala para…»</td><td>$|A|\neq0$ → adjuntos → traspuesta → $\frac1{|A|}$ → comprobar</td><td>Ambas</td></tr>
<tr><td>Potencias</td><td>$A^n$, $A^{2025}$, «demuestra por inducción»</td><td>$A^2$, $A^3$ → patrón → inducción → aplicar</td><td>Ambas (más Mat. II)</td></tr>
<tr><td>Propiedades de determinantes</td><td>«Sabiendo que $|\dots|=k$…», $|2A^{-1}B^t|$</td><td>Propiedades, citando cada una; $|kA|=k^n|A|$</td><td>Mat. II</td></tr>
<tr><td>Rango con parámetro</td><td>«Estudia el rango de $M$ según $m$»</td><td>Menores de orden máximo → raíces → sustituir y orlar</td><td>Mat. II</td></tr>
<tr><td>Programación lineal</td><td>«Maximizar beneficio», «minimizar coste», inecuaciones</td><td>Variables → restricciones → región → vértices → tabla de $z$</td><td>CCSS</td></tr>
<tr><td>Operaciones y conmutación</td><td>«Halla $a,b$ tales que $A^2=\dots$», «matrices que conmutan con $A$»</td><td>Plantear $X$ con incógnitas e igualar elemento a elemento</td><td>Ambas</td></tr>
</table></div>

<h3>Checklist antes de entregar</h3>
<ul>
<li>¿He comprobado que el producto que escribo <b>existe</b> (dimensiones)?</li>
<li>¿He escrito «como $|A|\neq0$, existe $A^{-1}$» antes de usar una inversa?</li>
<li>¿He respetado el <b>lado</b> al despejar ($A^{-1}B$ vs. $BA^{-1}$)?</li>
<li>¿He <b>factorizado</b> el determinante y comprobado la factorización con un valor (p. ej. $a=0$)?</li>
<li>En la discusión, ¿he estudiado <b>todos</b> los valores críticos sustituyendo, con rangos de $A$ y de $A^*$?</li>
<li>¿He citado el <b>teorema de Rouché–Frobenius</b> al clasificar?</li>
<li>En los S.C.I., ¿he dado la <b>solución general</b> con parámetros?</li>
<li>¿He comprobado la solución sustituyendo en el sistema / la ecuación original?</li>
<li>En problemas de enunciado o PL, ¿he respondido con una <b>frase</b> y unidades, y comprobado que la solución tiene sentido?</li>
<li>En PL, ¿están <b>todos</b> los vértices, comprobados en todas las restricciones? ¿He justificado la existencia del óptimo si la región no es acotada?</li>
</ul>

<h3>Gestión del tiempo</h3>
<p>El examen de la PAU de Madrid dura 90 minutos y consta de varios ejercicios entre los que se elige; uno de Álgebra suele valer en torno a 2,5 puntos. Orientativamente:</p>
<div class="tw"><table class="t">
<tr><th>Fase</th><th>Tiempo</th></tr>
<tr><td>Leer el enunciado completo, identificar el tipo, anotar la receta</td><td>2 min</td></tr>
<tr><td>Cálculo clave (determinante, inversa, planteamiento)</td><td>8–10 min</td></tr>
<tr><td>Casos / resolución / vértices</td><td>8–10 min</td></tr>
<tr><td>Comprobación y respuesta final ordenada</td><td>2–3 min</td></tr>
</table></div>
<div class="box tip"><b>Consejos de tiempo</b>
<ul><li>Si te atascas en una cuenta, <b>deja indicado el método</b> y sigue: los apartados posteriores se puntúan aunque arrastres un error (si el procedimiento es coherente).</li>
<li>Haz el determinante con parámetro <b>una sola vez y bien</b>: es la base de todo. Mejor haciendo ceros que por Sarrus a lo bruto.</li>
<li>No calcules lo que no te piden (por ejemplo, Cramer general si solo piden resolver para un valor concreto).</li></ul></div>

<h3>Cómo justificar para no perder puntos</h3>
<p>Los correctores puntúan el <b>razonamiento</b>, no solo el resultado. Frases modelo que conviene escribir:</p>
<ul>
<li>«Como $|A|=(a-1)^2(a+2)$, si $a\neq1$ y $a\neq-2$ se tiene $\operatorname{rg}(A)=\operatorname{rg}(A^*)=3=n$, y por el teorema de Rouché–Frobenius el sistema es compatible determinado.»</li>
<li>«Para $a=-2$, el menor $\begin{vmatrix}-2&1\\1&-2\end{vmatrix}=3\neq0$ ⇒ $\operatorname{rg}(A)=2$; el menor de orden 3 de $A^*$ formado por las columnas 1, 2 y 4 vale $9\neq0$ ⇒ $\operatorname{rg}(A^*)=3$. Sistema incompatible.»</li>
<li>«Como $|A-2I|=-1\neq0$, la matriz $A-2I$ es invertible y, multiplicando por la izquierda por $(A-2I)^{-1}$, $X=(A-2I)^{-1}B$.»</li>
<li>«Por ser la región factible acotada, el máximo se alcanza en uno de sus vértices.»</li>
<li>En inducción: «Se cumple para $n=1$. Supongamos que se cumple para $n$; entonces $A^{n+1}=A^nA=\dots$, luego se cumple para $n+1$.»</li>
</ul>
<div class="box warn"><b>Lo que resta puntos aunque el resultado esté bien</b>
<ul><li>Clasificar un sistema sin mencionar rangos (decir solo «como $|A|=0$, es indeterminado» es <b>incorrecto</b>: podría ser incompatible).</li>
<li>Usar $A^{-1}$ sin justificar que existe.</li>
<li>Escribir $\frac{B}{A}$ o $(A-2)X$.</li>
<li>Dar resultados sin el desarrollo («con la calculadora sale…»).</li>
<li>Respuesta final desordenada o ausente en las discusiones.</li></ul></div>

<h3>Comprobaciones rápidas (30 segundos cada una)</h3>
<div class="tw"><table class="t">
<tr><th>Has calculado…</th><th>Compruébalo así</th></tr>
<tr><td>$A^{-1}$</td><td>Multiplica una fila de $A$ por las columnas de $A^{-1}$: debe salir una fila de $I$</td></tr>
<tr><td>$|A|$ con parámetro factorizado</td><td>Sustituye $a=0$ (o $a=1$) en la matriz y en tu fórmula: deben coincidir</td></tr>
<tr><td>Solución de un sistema</td><td>Sustituye en <b>todas</b> las ecuaciones originales</td></tr>
<tr><td>Solución general de un S.C.I.</td><td>Da un valor al parámetro ($\lambda=0$) y comprueba ese punto</td></tr>
<tr><td>$X$ de una ecuación matricial</td><td>Calcula el primer miembro con tu $X$ y compara</td></tr>
<tr><td>Fórmula de $A^n$</td><td>Compárala con $A^2$ o $A^3$ calculados directamente</td></tr>
<tr><td>Vértices en PL</td><td>Cada vértice debe cumplir <b>todas</b> las restricciones (y dos de ellas con igualdad)</td></tr>
<tr><td>Fórmulas de Cramer con parámetro</td><td>Sustituye un valor sencillo del parámetro en el sistema y en la solución</td></tr>
</table></div>

<h3>Mini-simulacro mental</h3>
<div class="worked"><div class="wt">Ejemplo resuelto · reconocer y planificar</div>
<p>Enunciado: «Dadas $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ y $B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$, a) calcula $A^{n}$; b) resuelve $AX-B=X$». ¿Qué haces?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Reconozco a):</b> $A=I+N$ con $N=\begin{pmatrix}0&2\\0&0\end{pmatrix}$, $N^2=O$ ⇒ $A^n=I+nN=\begin{pmatrix}1&2n\\0&1\end{pmatrix}$. Compruebo: $A^2=\begin{pmatrix}1&4\\0&1\end{pmatrix}$ ✓.</li>
<li><b>Reconozco b):</b> ecuación matricial con $X$ a la izquierda en todos los términos: $AX-X=B\Rightarrow(A-I)X=B$.</li>
<li><b>¡Alerta!</b> $A-I=\begin{pmatrix}0&2\\0&0\end{pmatrix}$ tiene determinante 0: <b>no se puede despejar</b>. Planteo $X=\begin{pmatrix}a&b\\c&d\end{pmatrix}$: $(A-I)X=\begin{pmatrix}2c&2d\\0&0\end{pmatrix}$.</li>
<li><b>Igualo</b> con $B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$: la segunda fila daría $0=1$. Imposible.</li>
</ol>
<p class="result">Resultado: a) $A^n=\begin{pmatrix}1&2n\\0&1\end{pmatrix}$; b) la ecuación no tiene solución. Detectar a tiempo que $|A-I|=0$ evita escribir una «inversa» inexistente.</p></details></div>

<div class="box tip"><b>En la PAU de Madrid</b> El Álgebra es el bloque más «mecánico» y, por eso, el más rentable: con las recetas de este bloque y disciplina en la justificación se puede aspirar a la nota completa del ejercicio. Entrena especialmente la discusión de sistemas (Mat. II y CCSS), las ecuaciones matriciales y, en CCSS, la programación lineal y el planteamiento de sistemas.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. «Como $|A|=0$ para $a=3$, el sistema es compatible indeterminado.» ¿Es correcta esta justificación?</p><details><summary>Ver solución</summary><p>No. $|A|=0$ solo dice que $\operatorname{rg}(A)\lt3$; hay que calcular $\operatorname{rg}(A^*)$: si es mayor, el sistema es incompatible.</p></details></div>
<div class="q"><p>2. ¿Cuál es la comprobación más rápida de una inversa $3\times3$?</p><details><summary>Ver solución</summary><p>Multiplicar una fila de $A$ por las tres columnas de $A^{-1}$ y ver que da $(1,0,0)$ (o la fila correspondiente de $I$).</p></details></div>
<div class="q"><p>3. Te piden «resuelve el sistema para $a=2$». ¿Necesitas discutirlo entero?</p><details><summary>Ver solución</summary><p>No: sustituye $a=2$ y resuelve el sistema numérico (clasificándolo con Rouché si es necesario).</p></details></div>
<div class="q"><p>4. En PL, ¿qué debes comprobar de cada vértice?</p><details><summary>Ver solución</summary><p>Que cumple todas las restricciones (si no, no pertenece a la región factible y no es un vértice).</p></details></div>
</div>
`
});
