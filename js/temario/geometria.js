/* ===================== GEOMETRÍA (Matemáticas II · PAU Madrid) ===================== */

TOPIC({
  id: 'vectores',
  title: 'Vectores en el espacio',
  sub: 'Coordenadas, operaciones, módulo, dependencia lineal, bases y aplicaciones a puntos: punto medio, baricentro, alineación y coplanariedad',
  html: R`
<p>Toda la geometría del espacio de la PAU se apoya en una idea muy simple: <b>las rectas y los planos se describen con puntos y vectores</b>. Un punto dice <i>dónde</i> está algo; un vector dice <i>hacia dónde</i> va. Si dominas las operaciones con vectores y sabes decidir cuándo son paralelos o coplanarios, el resto del bloque (ecuaciones, posiciones, ángulos, distancias) se reduce a aplicar recetas.</p>

<h3>Puntos, vectores y coordenadas</h3>
<p>Fijamos un sistema de referencia $\{O;\vec i,\vec j,\vec k\}$: un origen $O$ y tres vectores unitarios perpendiculares entre sí en la dirección de los ejes $OX$, $OY$, $OZ$. Cada punto $P$ queda determinado por su <b>vector de posición</b> $\overrightarrow{OP}=x\vec i+y\vec j+z\vec k$, y escribimos $P(x,y,z)$.</p>
<div class="box def"><b>Vector fijo y vector libre</b>Un <b>vector fijo</b> $\overrightarrow{AB}$ tiene origen $A$ y extremo $B$. Todos los vectores fijos con el mismo <b>módulo</b> (longitud), <b>dirección</b> (recta sobre la que se apoyan, o paralelas) y <b>sentido</b> representan el mismo <b>vector libre</b>. En la práctica trabajamos siempre con vectores libres dados por sus coordenadas $\vec u=(u_1,u_2,u_3)$.</div>
<div class="box def"><b>Vector entre dos puntos</b>Si $A(a_1,a_2,a_3)$ y $B(b_1,b_2,b_3)$, entonces
$$\overrightarrow{AB}=B-A=(b_1-a_1,\ b_2-a_2,\ b_3-a_3).$$
Se resta <b>extremo menos origen</b>. Además $\overrightarrow{BA}=-\overrightarrow{AB}$.</div>
<div class="box warn"><b>Cuidado con el orden</b>$\overrightarrow{AB}$ y $\overrightarrow{BA}$ son opuestos. Para la dirección de una recta da igual cuál uses, pero no para calcular un punto como $B=A+\overrightarrow{AB}$ ni para un simétrico.</div>

<h3>Operaciones: suma, producto por un escalar y módulo</h3>
<p>Con $\vec u=(u_1,u_2,u_3)$, $\vec v=(v_1,v_2,v_3)$ y $k\in\mathbb{R}$:</p>
<ul>
<li><b>Suma</b>: $\vec u+\vec v=(u_1+v_1,\ u_2+v_2,\ u_3+v_3)$. Geométricamente, regla del paralelogramo (o colocar uno a continuación del otro).</li>
<li><b>Producto por un número</b>: $k\vec u=(ku_1,ku_2,ku_3)$. Mantiene la dirección; si $k\gt 0$ conserva el sentido y si $k\lt 0$ lo invierte; multiplica el módulo por $|k|$.</li>
<li><b>Módulo</b>: $|\vec u|=\sqrt{u_1^2+u_2^2+u_3^2}$. La <b>distancia entre dos puntos</b> es $d(A,B)=|\overrightarrow{AB}|$.</li>
<li><b>Vector unitario</b> (módulo 1) en la dirección y sentido de $\vec u\neq\vec 0$: $\ \hat u=\dfrac{\vec u}{|\vec u|}$. Si piden un vector de módulo $m$ con la dirección de $\vec u$: $\ \pm\, m\dfrac{\vec u}{|\vec u|}$ (dos soluciones, una por sentido).</li>
</ul>
<div class="worked"><div class="wt">Ejemplo resuelto · operaciones básicas</div>
<p>Dados $A(1,2,-1)$ y $B(3,0,2)$, calcula $\overrightarrow{AB}$, la distancia $d(A,B)$, el punto medio de $AB$ y un vector de módulo 2 paralelo a $\overrightarrow{AB}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Vector:</b> $\overrightarrow{AB}=(3-1,\ 0-2,\ 2-(-1))=(2,-2,3)$.</li>
<li><b>Distancia:</b> $d(A,B)=\sqrt{2^2+(-2)^2+3^2}=\sqrt{4+4+9}=\sqrt{17}$.</li>
<li><b>Punto medio:</b> $M=\left(\dfrac{1+3}{2},\dfrac{2+0}{2},\dfrac{-1+2}{2}\right)=\left(2,1,\tfrac12\right)$.</li>
<li><b>Vector de módulo 2:</b> unitario $\dfrac{1}{\sqrt{17}}(2,-2,3)$; multiplicado por $\pm2$: $\pm\dfrac{2}{\sqrt{17}}(2,-2,3)=\pm\left(\dfrac{4}{\sqrt{17}},\dfrac{-4}{\sqrt{17}},\dfrac{6}{\sqrt{17}}\right)$.</li>
</ol>
<p class="result">Resultado: $\overrightarrow{AB}=(2,-2,3)$, $d=\sqrt{17}$, $M(2,1,\frac12)$, vectores $\pm\frac{2}{\sqrt{17}}(2,-2,3)$.</p></details></div>

<h3>Combinación lineal y dependencia lineal</h3>
<div class="box def"><b>Combinación lineal</b>$\vec w$ es combinación lineal de $\vec u$ y $\vec v$ si existen números $\alpha,\beta$ tales que $\vec w=\alpha\vec u+\beta\vec v$.</div>
<div class="box def"><b>Dependencia lineal</b>Un conjunto de vectores es <b>linealmente dependiente</b> (LD) si alguno se puede escribir como combinación lineal de los demás; en caso contrario es <b>linealmente independiente</b> (LI). Equivalentemente: son LI si la única combinación $\alpha_1\vec u_1+\dots+\alpha_k\vec u_k=\vec 0$ es la trivial $\alpha_1=\dots=\alpha_k=0$.</div>
<p>Interpretación geométrica en el espacio:</p>
<ul>
<li><b>Dos vectores</b> son LD $\iff$ son <b>paralelos</b> (proporcionales): $\dfrac{u_1}{v_1}=\dfrac{u_2}{v_2}=\dfrac{u_3}{v_3}$ (si un denominador es 0, el numerador correspondiente también debe serlo).</li>
<li><b>Tres vectores</b> son LD $\iff$ son <b>coplanarios</b> (caben en un mismo plano) $\iff\ \det(\vec u,\vec v,\vec w)=0$.</li>
<li><b>Cuatro o más vectores</b> del espacio son <b>siempre</b> LD (el rango máximo es 3).</li>
</ul>
<p>En general, el número máximo de vectores LI de un conjunto es el <b>rango</b> de la matriz que forman sus coordenadas (por filas o por columnas).</p>
<div class="box tip"><b>Receta: ¿son LI?</b>Escribe la matriz con los vectores como filas y calcula su rango. Con tres vectores basta el determinante 3×3: $\neq0$ ⇒ LI (base); $=0$ ⇒ LD (coplanarios).</div>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>a) Comprueba si $\vec u=(1,2,3)$, $\vec v=(2,-1,1)$ y $\vec w=(4,3,7)$ son linealmente independientes. Si no lo son, expresa $\vec w$ como combinación de $\vec u$ y $\vec v$.<br>b) Halla los valores de $a$ para los que $\vec p=(1,1,a)$, $\vec q=(a,1,1)$, $\vec r=(1,a,1)$ <b>no</b> forman una base.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>a) Determinante:</b> $\begin{vmatrix}1&2&3\\2&-1&1\\4&3&7\end{vmatrix}=1(-7-3)-2(14-4)+3(6+4)=-10-20+30=0.$ Son LD (coplanarios).</li>
<li><b>Combinación:</b> buscamos $\vec w=\alpha\vec u+\beta\vec v$: $\ \alpha+2\beta=4,\ 2\alpha-\beta=3,\ 3\alpha+\beta=7$. De las dos primeras: $\alpha=2,\ \beta=1$. Comprobamos la tercera: $6+1=7$ ✓.</li>
<li><b>b) Determinante con parámetro:</b> $\begin{vmatrix}1&1&a\\a&1&1\\1&a&1\end{vmatrix}=1(1-a)-1(a-1)+a(a^2-1)=(a-1)(a^2+a-2)=(a-1)^2(a+2)$.</li>
<li><b>Conclusión:</b> se anula si $a=1$ o $a=-2$. Para esos valores los vectores son coplanarios y no forman base.</li>
</ol>
<p class="result">Resultado: a) LD, $\vec w=2\vec u+\vec v$. b) No son base para $a=1$ y $a=-2$; para cualquier otro $a$ sí lo son.</p></details></div>

<div data-w="combina"></div>

<h3>Bases y coordenadas en una base</h3>
<div class="box def"><b>Base</b>Tres vectores LI del espacio forman una <b>base</b>: cualquier vector $\vec x$ se escribe de forma <b>única</b> como $\vec x=\alpha\vec u+\beta\vec v+\gamma\vec w$; los números $(\alpha,\beta,\gamma)$ son las coordenadas de $\vec x$ en esa base. La base $\{\vec i,\vec j,\vec k\}$ es la <b>canónica</b>, que además es <b>ortonormal</b> (vectores unitarios y perpendiculares dos a dos).</div>
<p>Para hallar las coordenadas de un vector en otra base se plantea un sistema 3×3 compatible determinado (su matriz de coeficientes tiene determinante distinto de 0 precisamente porque los vectores son base).</p>

<h3>Aplicaciones a puntos: punto medio, baricentro y división de un segmento</h3>
<ul>
<li><b>Punto medio</b> de $A$ y $B$: $M=\dfrac{A+B}{2}$.</li>
<li><b>Simétrico</b> de $A$ respecto de un punto $M$: como $M$ es el punto medio de $A$ y $A'$, $\ A'=2M-A$.</li>
<li><b>Baricentro</b> del triángulo $ABC$ (corte de las medianas): $G=\dfrac{A+B+C}{3}$. Del tetraedro $ABCD$: $\dfrac{A+B+C+D}{4}$.</li>
<li><b>Dividir $AB$ en $n$ partes iguales</b>: los puntos son $P_k=A+\dfrac{k}{n}\overrightarrow{AB}$, con $k=1,\dots,n-1$.</li>
<li><b>Punto que divide $AB$ en razón $m:n$</b> (es decir, $\overrightarrow{AP}=\frac{m}{m+n}\overrightarrow{AB}$): $P=A+\dfrac{m}{m+n}\overrightarrow{AB}$.</li>
</ul>
<div class="worked"><div class="wt">Ejemplo resuelto · división de un segmento y baricentro</div>
<p>a) Divide el segmento de extremos $A(1,-2,3)$ y $B(4,4,0)$ en tres partes iguales.<br>b) Halla el baricentro del triángulo de vértices $A(1,0,2)$, $B(3,-1,1)$, $C(2,4,0)$.<br>c) Sabiendo que $M(2,1,0)$ es el punto medio de $PQ$ y $P(5,-1,3)$, halla $Q$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>a)</b> $\overrightarrow{AB}=(3,6,-3)$, y un tercio es $(1,2,-1)$. Entonces $P_1=A+(1,2,-1)=(2,0,2)$ y $P_2=P_1+(1,2,-1)=(3,2,1)$. Comprobación: $P_2+(1,2,-1)=(4,4,0)=B$ ✓.</li>
<li><b>b)</b> $G=\left(\dfrac{1+3+2}{3},\dfrac{0-1+4}{3},\dfrac{2+1+0}{3}\right)=(2,1,1)$.</li>
<li><b>c)</b> $Q=2M-P=(4-5,\ 2+1,\ 0-3)=(-1,3,-3)$.</li>
</ol>
<p class="result">Resultado: a) $(2,0,2)$ y $(3,2,1)$; b) $G(2,1,1)$; c) $Q(-1,3,-3)$.</p></details></div>

<h3>Puntos alineados y puntos coplanarios</h3>
<ul>
<li>Tres puntos $A,B,C$ están <b>alineados</b> $\iff$ $\overrightarrow{AB}$ y $\overrightarrow{AC}$ son proporcionales $\iff \text{rg}(\overrightarrow{AB},\overrightarrow{AC})=1$.</li>
<li>Cuatro puntos $A,B,C,D$ son <b>coplanarios</b> $\iff\ \det(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD})=0$.</li>
<li>Si tres puntos <b>no</b> están alineados, determinan un plano (y un triángulo).</li>
</ul>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>a) ¿Están alineados $A(1,0,2)$, $B(2,1,0)$ y $C(4,3,-4)$?<br>b) ¿Son coplanarios $A(1,0,0)$, $B(0,1,0)$, $C(0,0,1)$ y $D(1,1,-1)$?<br>c) Halla $m$ para que $A(1,0,0)$, $B(0,1,0)$, $C(0,0,1)$ y $E(m,2,1)$ sean coplanarios.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>a)</b> $\overrightarrow{AB}=(1,1,-2)$, $\overrightarrow{AC}=(3,3,-6)=3\overrightarrow{AB}$. Proporcionales ⇒ alineados.</li>
<li><b>b)</b> $\overrightarrow{AB}=(-1,1,0)$, $\overrightarrow{AC}=(-1,0,1)$, $\overrightarrow{AD}=(0,1,-1)$. $\begin{vmatrix}-1&1&0\\-1&0&1\\0&1&-1\end{vmatrix}=-1(0-1)-1(1-0)+0=1-1=0$ ⇒ coplanarios. (De hecho están en el plano $x+y+z=1$: $1+1-1=1$ ✓.)</li>
<li><b>c)</b> $\overrightarrow{AE}=(m-1,2,1)$. $\begin{vmatrix}-1&1&0\\-1&0&1\\m-1&2&1\end{vmatrix}=-1(0-2)-1(-1-(m-1))+0=2+m=0$ ⇒ $m=-2$. Comprobación: $E(-2,2,1)$ cumple $-2+2+1=1$ ✓.</li>
</ol>
<p class="result">Resultado: a) sí, alineados; b) sí, coplanarios; c) $m=-2$.</p></details></div>
<div class="box warn"><b>Errores frecuentes</b><ul>
<li>Restar origen menos extremo al calcular $\overrightarrow{AB}$.</li>
<li>Usar los <b>puntos</b> en el determinante en lugar de los <b>vectores</b> $\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}$: el determinante de las coordenadas de los cuatro puntos no tiene sentido (ni siquiera es cuadrado).</li>
<li>Olvidar el $\pm$ cuando piden un vector de módulo dado: hay dos sentidos.</li>
<li>Ver que dos vectores del espacio son independientes, porque no son proporcionales, y decir que forman una base. Una base del espacio necesita <b>tres</b>.</li>
</ul></div>
<div class="box tip"><b>En la PAU de Madrid</b>Este tema rara vez es un ejercicio entero, pero aparece en casi todos: el punto medio en el plano mediador, el simétrico como $2M-P$, la coplanariedad con un determinante con parámetro… Escribe siempre el vector que usas y justifica con la palabra clave («como el determinante es distinto de cero, los vectores son linealmente independientes»).</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Halla un vector unitario con la dirección de $\vec u=(2,-1,2)$.</p><details><summary>Ver solución</summary><p>$|\vec u|=\sqrt{4+1+4}=3$, luego $\pm\left(\frac23,-\frac13,\frac23\right)$.</p></details></div>
<div class="q"><p>2. ¿Para qué valor de $k$ son paralelos $(2,k,-4)$ y $(-1,3,2)$?</p><details><summary>Ver solución</summary><p>La razón entre primeras y terceras coordenadas es $-2$; luego $k=-2\cdot3=-6$.</p></details></div>
<div class="q"><p>3. ¿Forman base $(1,0,1)$, $(0,1,1)$ y $(1,1,0)$?</p><details><summary>Ver solución</summary><p>$\det=1(0-1)-0+1(0-1)=-2\neq0$ ⇒ son LI, forman base.</p></details></div>
<div class="q"><p>4. Si $G(1,1,1)$ es el baricentro del triángulo $ABC$ con $A(0,0,0)$ y $B(2,1,0)$, ¿cuál es $C$?</p><details><summary>Ver solución</summary><p>$C=3G-A-B=(3-0-2,\ 3-0-1,\ 3-0-0)=(1,2,3)$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'productos',
  title: 'Productos escalar, vectorial y mixto',
  sub: 'Las tres herramientas de cálculo de la geometría: ángulos y proyecciones, perpendiculares y áreas, volúmenes y coplanariedad',
  html: R`
<p>Con sumas y productos por números solo podemos hablar de paralelismo. Para medir <b>ángulos, longitudes, áreas y volúmenes</b> necesitamos tres productos. Resumen de una línea: el <b>escalar</b> da un número y detecta perpendicularidad; el <b>vectorial</b> da un vector perpendicular a dos dados y mide áreas; el <b>mixto</b> da un número y mide volúmenes.</p>

<h3>Producto escalar</h3>
<div class="box def"><b>Definición</b>$\vec u\cdot\vec v=|\vec u|\,|\vec v|\cos\alpha$, donde $\alpha\in[0^\circ,180^\circ]$ es el ángulo que forman. En una base ortonormal su <b>expresión analítica</b> es
$$\vec u\cdot\vec v=u_1v_1+u_2v_2+u_3v_3.$$</div>
<p><b>Propiedades</b>:</p>
<ul>
<li>Conmutativa: $\vec u\cdot\vec v=\vec v\cdot\vec u$. Distributiva: $\vec u\cdot(\vec v+\vec w)=\vec u\cdot\vec v+\vec u\cdot\vec w$. $(k\vec u)\cdot\vec v=k(\vec u\cdot\vec v)$.</li>
<li>$\vec u\cdot\vec u=|\vec u|^2\ge0$, y solo vale 0 si $\vec u=\vec 0$. Por eso $|\vec u|=\sqrt{\vec u\cdot\vec u}$.</li>
<li><b>Perpendicularidad</b>: $\vec u\perp\vec v\iff\vec u\cdot\vec v=0$ (para vectores no nulos).</li>
<li>El signo indica el tipo de ángulo: $\gt0$ agudo, $=0$ recto, $\lt0$ obtuso.</li>
</ul>
<p><b>Ángulo entre dos vectores</b>: $\ \cos\alpha=\dfrac{\vec u\cdot\vec v}{|\vec u|\,|\vec v|}$.</p>
<div class="box def"><b>Interpretación: proyección</b>La <b>proyección escalar</b> de $\vec u$ sobre $\vec v$ es la longitud (con signo) de la «sombra» de $\vec u$ sobre la dirección de $\vec v$:
$$\text{proy}_{\vec v}\vec u=\frac{\vec u\cdot\vec v}{|\vec v|},\qquad \text{vector proyección}=\frac{\vec u\cdot\vec v}{|\vec v|^2}\,\vec v.$$
Así, $\vec u\cdot\vec v=|\vec v|\cdot\text{proy}_{\vec v}\vec u$: el producto escalar es «módulo de uno por la proyección del otro».</div>

<h3>Producto vectorial</h3>
<div class="box def"><b>Definición</b>$\vec u\times\vec v$ (también $\vec u\wedge\vec v$) es el vector que cumple:
<ul><li><b>Módulo</b>: $|\vec u\times\vec v|=|\vec u|\,|\vec v|\sin\alpha$.</li>
<li><b>Dirección</b>: perpendicular a $\vec u$ y a $\vec v$.</li>
<li><b>Sentido</b>: el de avance de un sacacorchos que gira de $\vec u$ a $\vec v$ (regla de la mano derecha).</li></ul>
Expresión analítica (se desarrolla por la primera fila):
$$\vec u\times\vec v=\begin{vmatrix}\vec i&\vec j&\vec k\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix}=\left(\begin{vmatrix}u_2&u_3\\v_2&v_3\end{vmatrix},\ -\begin{vmatrix}u_1&u_3\\v_1&v_3\end{vmatrix},\ \begin{vmatrix}u_1&u_2\\v_1&v_2\end{vmatrix}\right).$$</div>
<p><b>Propiedades</b>:</p>
<ul>
<li><b>Anticonmutativo</b>: $\vec v\times\vec u=-(\vec u\times\vec v)$. ¡No es conmutativo!</li>
<li>$\vec u\times\vec v=\vec 0\iff\vec u\parallel\vec v$ (en particular $\vec u\times\vec u=\vec 0$).</li>
<li>Distributivo respecto a la suma y $(k\vec u)\times\vec v=k(\vec u\times\vec v)$. <b>No</b> es asociativo.</li>
<li>$\vec i\times\vec j=\vec k,\ \vec j\times\vec k=\vec i,\ \vec k\times\vec i=\vec j$.</li>
</ul>
<div class="box def"><b>Interpretación geométrica: áreas</b>$|\vec u\times\vec v|$ es el <b>área del paralelogramo</b> de lados $\vec u$ y $\vec v$ (base $|\vec u|$, altura $|\vec v|\sin\alpha$). El área del triángulo $ABC$ es
$$S=\frac12\left|\overrightarrow{AB}\times\overrightarrow{AC}\right|.$$</div>
<p>Gira la escena para ver que $\vec u\times\vec v$ es perpendicular al paralelogramo y que su longitud coincide con el área:</p>
<div data-w="space3d" data-o='{"mode":"cross"}'></div>
<div class="box tip"><b>Vector perpendicular a dos dados</b>Es la aplicación estrella: el <b>vector normal</b> de un plano que contiene a $\vec u$ y $\vec v$, el <b>director</b> de una recta perpendicular a otras dos, el director de una recta dada como corte de dos planos ($\vec n_1\times\vec n_2$)… Siempre $\vec u\times\vec v$. Comprueba el resultado haciendo los dos productos escalares: deben dar 0.</div>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Sean $\vec u=(1,2,-1)$ y $\vec v=(2,0,1)$. a) Calcula $\vec u\cdot\vec v$ y el ángulo que forman. b) Calcula $\vec u\times\vec v$ y el área del paralelogramo que determinan. c) Halla los vectores de módulo 3 perpendiculares a $\vec u$ y a $\vec v$. d) Halla la proyección de $\vec u$ sobre $\vec v$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>a)</b> $\vec u\cdot\vec v=2+0-1=1$. $|\vec u|=\sqrt6$, $|\vec v|=\sqrt5$. $\cos\alpha=\dfrac{1}{\sqrt{30}}\approx0{,}1826$ ⇒ $\alpha\approx79{,}48^\circ$.</li>
<li><b>b)</b> $\vec u\times\vec v=\begin{vmatrix}\vec i&\vec j&\vec k\\1&2&-1\\2&0&1\end{vmatrix}=\vec i(2\cdot1-(-1)\cdot0)-\vec j(1\cdot1-(-1)\cdot2)+\vec k(1\cdot0-2\cdot2)=(2,-3,-4).$</li>
<li><b>Comprobación:</b> $(2,-3,-4)\cdot(1,2,-1)=2-6+4=0$ ✓ y $(2,-3,-4)\cdot(2,0,1)=4+0-4=0$ ✓. Área $=|(2,-3,-4)|=\sqrt{4+9+16}=\sqrt{29}$ u².</li>
<li><b>c)</b> Unitario: $\dfrac{1}{\sqrt{29}}(2,-3,-4)$; los de módulo 3: $\pm\dfrac{3}{\sqrt{29}}(2,-3,-4)$.</li>
<li><b>d)</b> Proyección escalar $\dfrac{\vec u\cdot\vec v}{|\vec v|}=\dfrac{1}{\sqrt5}$; vector proyección $\dfrac{1}{5}(2,0,1)=\left(\tfrac25,0,\tfrac15\right)$.</li>
</ol>
<p class="result">Resultado: $\vec u\cdot\vec v=1$, $\alpha\approx79{,}48^\circ$; $\vec u\times\vec v=(2,-3,-4)$, área $\sqrt{29}$; vectores $\pm\frac{3}{\sqrt{29}}(2,-3,-4)$; proyección $\frac{1}{\sqrt5}$.</p></details></div>

<h3>Producto mixto</h3>
<div class="box def"><b>Definición</b>$[\vec u,\vec v,\vec w]=\vec u\cdot(\vec v\times\vec w)$, que resulta ser el determinante
$$[\vec u,\vec v,\vec w]=\begin{vmatrix}u_1&u_2&u_3\\v_1&v_2&v_3\\w_1&w_2&w_3\end{vmatrix}.$$</div>
<p><b>Propiedades</b> (las de los determinantes):</p>
<ul>
<li>Permutaciones cíclicas no cambian el valor: $[\vec u,\vec v,\vec w]=[\vec v,\vec w,\vec u]=[\vec w,\vec u,\vec v]$.</li>
<li>Intercambiar dos vectores cambia el signo.</li>
<li>$[\vec u,\vec v,\vec w]=0\iff$ los tres vectores son <b>coplanarios</b> (LD).</li>
</ul>
<div class="box def"><b>Interpretación geométrica: volúmenes</b>$\left|[\vec u,\vec v,\vec w]\right|$ es el <b>volumen del paralelepípedo</b> de aristas $\vec u,\vec v,\vec w$ (área de la base $|\vec v\times\vec w|$ por la altura, que es la proyección de $\vec u$ sobre la normal). El <b>tetraedro</b> $ABCD$ tiene volumen
$$V=\frac16\left|\left[\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}\right]\right|.$$</div>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Considera $A(1,0,0)$, $B(0,2,0)$ y $C(0,0,3)$. a) Calcula el área del triángulo $ABC$. b) Calcula el volumen del tetraedro $OABC$, con $O$ el origen. c) Deduce la distancia de $O$ al plano $ABC$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Vectores:</b> $\overrightarrow{AB}=(-1,2,0)$, $\overrightarrow{AC}=(-1,0,3)$.</li>
<li><b>a)</b> $\overrightarrow{AB}\times\overrightarrow{AC}=\vec i(6-0)-\vec j(-3-0)+\vec k(0+2)=(6,3,2)$, módulo $\sqrt{36+9+4}=7$. Área $=\frac72$ u².</li>
<li><b>b)</b> Con vértice en $O$: $[\overrightarrow{OA},\overrightarrow{OB},\overrightarrow{OC}]=\begin{vmatrix}1&0&0\\0&2&0\\0&0&3\end{vmatrix}=6$, luego $V=\frac66=1$ u³.</li>
<li><b>c)</b> $V=\frac13\cdot S_{base}\cdot h$ ⇒ $h=\dfrac{3V}{S}=\dfrac{3}{7/2}=\dfrac67$ u.</li>
</ol>
<p class="result">Resultado: área $\frac72$ u², volumen $1$ u³, $d(O,\text{plano }ABC)=\frac67$ u.</p></details></div>

<h3>Problemas con parámetro y coplanariedad</h3>
<ul>
<li>«Halla $a$ para que $\vec u\perp\vec v$»: impón $\vec u\cdot\vec v=0$.</li>
<li>«Halla $a$ para que $\vec u\parallel\vec v$»: impón $\vec u\times\vec v=\vec 0$ o proporcionalidad.</li>
<li>«Halla $a$ para que sean coplanarios»: impón $[\vec u,\vec v,\vec w]=0$.</li>
<li>«Halla $a$ para que el área/volumen valga $k$»: plantea la fórmula y resuelve; suelen salir <b>dos</b> soluciones por el valor absoluto.</li>
</ul>
<div class="worked"><div class="wt">Ejemplo resuelto · parámetros</div>
<p>a) Halla $a$ para que $\vec u=(a,1,2)$ y $\vec v=(1,a,-3)$ sean perpendiculares. b) Halla $b$ para que $(1,b,0)$, $(0,1,1)$ y $(2,0,b)$ sean coplanarios.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>a)</b> $\vec u\cdot\vec v=a+a-6=2a-6=0$ ⇒ $a=3$.</li>
<li><b>b)</b> $\begin{vmatrix}1&b&0\\0&1&1\\2&0&b\end{vmatrix}=1(b-0)-b(0-2)+0=3b=0$ ⇒ $b=0$.</li>
</ol>
<p class="result">Resultado: a) $a=3$; b) $b=0$.</p></details></div>

<div class="tw"><table class="t"><tr><th>Producto</th><th>Resultado</th><th>Fórmula</th><th>Sirve para</th></tr>
<tr><td>Escalar $\vec u\cdot\vec v$</td><td>Número</td><td>$u_1v_1+u_2v_2+u_3v_3$</td><td>Ángulos, perpendicularidad, módulos, proyecciones</td></tr>
<tr><td>Vectorial $\vec u\times\vec v$</td><td>Vector</td><td>Determinante con $\vec i,\vec j,\vec k$</td><td>Vector perpendicular a dos, áreas, paralelismo, distancia punto–recta</td></tr>
<tr><td>Mixto $[\vec u,\vec v,\vec w]$</td><td>Número</td><td>Determinante 3×3</td><td>Volúmenes, coplanariedad, posición de dos rectas, distancia entre rectas que se cruzan</td></tr></table></div>
<div class="box warn"><b>Errores frecuentes</b><ul>
<li>Olvidar el signo menos de la componente $\vec j$ al desarrollar el producto vectorial. Comprueba siempre con dos productos escalares.</li>
<li>Confundir área del paralelogramo con la del triángulo (falta el $\frac12$) o volumen del paralelepípedo con el del tetraedro (falta el $\frac16$).</li>
<li>Dejar un volumen negativo: el producto mixto puede ser negativo; el volumen es su <b>valor absoluto</b>.</li>
<li>Escribir $\vec u\cdot\vec v$ como vector, o $\vec u\times\vec v$ como número.</li>
</ul></div>
<div class="box tip"><b>En la PAU de Madrid</b>Los productos aparecen en todos los ejercicios de geometría: áreas de triángulos, volúmenes de tetraedros con un vértice variable, normales de planos… Un producto vectorial bien hecho y comprobado ahorra media nota de errores en cadena.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Calcula $(1,0,2)\times(0,1,1)$.</p><details><summary>Ver solución</summary><p>$\vec i(0-2)-\vec j(1-0)+\vec k(1-0)=(-2,-1,1)$. Comprobación: $(-2,-1,1)\cdot(1,0,2)=0$ y $\cdot(0,1,1)=0$ ✓.</p></details></div>
<div class="q"><p>2. ¿Qué ángulo forman $(1,1,0)$ y $(0,1,1)$?</p><details><summary>Ver solución</summary><p>$\cos\alpha=\dfrac{1}{\sqrt2\sqrt2}=\dfrac12$ ⇒ $\alpha=60^\circ$.</p></details></div>
<div class="q"><p>3. Volumen del paralelepípedo de aristas $(1,0,0)$, $(1,2,0)$, $(1,1,3)$.</p><details><summary>Ver solución</summary><p>La matriz es triangular: $\begin{vmatrix}1&0&0\\1&2&0\\1&1&3\end{vmatrix}=1\cdot2\cdot3=6$, volumen 6 u³.</p></details></div>
<div class="q"><p>4. Si $\vec u\times\vec v=(2,-1,3)$, ¿cuánto vale $\vec v\times\vec u$? ¿Y $(2\vec u)\times\vec v$?</p><details><summary>Ver solución</summary><p>$\vec v\times\vec u=(-2,1,-3)$ (anticonmutativo); $(2\vec u)\times\vec v=(4,-2,6)$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'rectas',
  title: 'Ecuaciones de la recta',
  sub: 'Vectorial, paramétricas, continua e implícitas: cómo escribirlas, cómo pasar de una a otra y cómo sacar punto y vector de cualquiera',
  html: R`
<p>Una recta del espacio queda determinada por <b>un punto</b> $P(p_1,p_2,p_3)$ y <b>un vector director</b> $\vec v=(v_1,v_2,v_3)\neq\vec 0$ que marca su dirección. Todas las ecuaciones de la recta son formas distintas de decir: «$X$ está en la recta si $\overrightarrow{PX}$ es paralelo a $\vec v$». Saber pasar rápidamente de una forma a otra es imprescindible, porque cada problema se resuelve mejor en una forma concreta.</p>

<h3>Las cuatro formas de la ecuación de la recta</h3>
<div class="tw"><table class="t"><tr><th>Forma</th><th>Ecuación</th><th>Cuándo es útil</th></tr>
<tr><td><b>Vectorial</b></td><td>$(x,y,z)=(p_1,p_2,p_3)+\lambda(v_1,v_2,v_3)$</td><td>Expresa la idea; se pasa directamente a paramétricas.</td></tr>
<tr><td><b>Paramétricas</b></td><td>$\begin{cases}x=p_1+\lambda v_1\\y=p_2+\lambda v_2\\z=p_3+\lambda v_3\end{cases}$</td><td><b>La más útil</b>: punto genérico, cortes con planos, puntos a una distancia…</td></tr>
<tr><td><b>Continua</b></td><td>$\dfrac{x-p_1}{v_1}=\dfrac{y-p_2}{v_2}=\dfrac{z-p_3}{v_3}$</td><td>Se lee punto y vector de un vistazo; paso intermedio a implícitas.</td></tr>
<tr><td><b>Implícitas</b> (cartesianas)</td><td>$\begin{cases}A_1x+B_1y+C_1z+D_1=0\\A_2x+B_2y+C_2z+D_2=0\end{cases}$</td><td>La recta como <b>intersección de dos planos</b>. Cómoda para rangos y haces de planos.</td></tr></table></div>
<p>Cada valor del <b>parámetro</b> $\lambda\in\mathbb{R}$ da un punto de la recta: $\lambda=0$ da $P$, $\lambda=1$ da $P+\vec v$, etc. Una misma recta tiene infinitas ecuaciones: puedes cambiar el punto por cualquier otro de la recta y el vector por cualquier múltiplo no nulo.</p>
<div class="box def"><b>Punto genérico</b>El punto $X_\lambda=(p_1+\lambda v_1,\ p_2+\lambda v_2,\ p_3+\lambda v_3)$ representa a <b>todos</b> los puntos de la recta a la vez. Es la herramienta clave para proyecciones, perpendiculares comunes y puntos que cumplen una condición: escribes el punto genérico, impones la condición y despejas $\lambda$.</div>

<div data-w="parametro"></div>

<h3>Recta que pasa por dos puntos</h3>
<p>Si pasa por $A$ y $B$, toma $P=A$ y $\vec v=\overrightarrow{AB}$.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · todas las formas</div>
<p>Escribe todas las ecuaciones de la recta $r$ que pasa por $A(1,2,-1)$ y $B(3,1,2)$. ¿Pertenece $C(5,0,5)$ a $r$?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Vector director:</b> $\vec v=\overrightarrow{AB}=(2,-1,3)$.</li>
<li><b>Vectorial:</b> $(x,y,z)=(1,2,-1)+\lambda(2,-1,3)$.</li>
<li><b>Paramétricas:</b> $x=1+2\lambda,\ y=2-\lambda,\ z=-1+3\lambda$.</li>
<li><b>Continua:</b> $\dfrac{x-1}{2}=\dfrac{y-2}{-1}=\dfrac{z+1}{3}$.</li>
<li><b>Implícitas:</b> igualamos la 1.ª con la 2.ª: $-(x-1)=2(y-2)$ ⇒ $x+2y-5=0$. La 2.ª con la 3.ª: $3(y-2)=-(z+1)$ ⇒ $3y+z-5=0$.</li>
<li><b>Comprobación con $B$:</b> $3+2-5=0$ ✓, $3+2-5=0$ ✓.</li>
<li><b>¿$C\in r$?</b> $\dfrac{5-1}{2}=2,\ \dfrac{0-2}{-1}=2,\ \dfrac{5+1}{3}=2$. Las tres razones coinciden (es el punto con $\lambda=2$) ⇒ sí pertenece.</li>
</ol>
<p class="result">Resultado: $r:\ \begin{cases}x+2y-5=0\\3y+z-5=0\end{cases}$, y $C\in r$ (con $\lambda=2$).</p></details></div>

<h3>Paso entre formas</h3>
<ul>
<li><b>Vectorial ↔ paramétricas</b>: igualar componente a componente.</li>
<li><b>Paramétricas → continua</b>: despejar $\lambda$ en cada ecuación e igualar.</li>
<li><b>Continua → implícitas</b>: igualar dos parejas de fracciones (1.ª=2.ª y 1.ª=3.ª, o 2.ª=3.ª) y quitar denominadores.</li>
<li><b>Implícitas → paramétricas</b>: <b>resolver el sistema</b> (compatible indeterminado con un grado de libertad) llamando $\lambda$ a una incógnita; o bien sacar un punto y el vector $\vec n_1\times\vec n_2$.</li>
</ul>
<div class="box warn"><b>Denominador cero en la continua</b>Si alguna componente del vector es 0, por ejemplo $\vec v=(2,0,3)$, se escribe a veces $\dfrac{x-1}{2}=\dfrac{y+1}{0}=\dfrac{z}{3}$. ¡No significa dividir por cero! Significa que $y$ es constante: $y=-1$. Las implícitas son $\ y+1=0,\ 3(x-1)=2z$. En el examen es más seguro escribir directamente paramétricas.</div>

<h3>Cómo obtener punto y vector de una recta en implícitas</h3>
<p>Es la operación que más se repite en la PAU, porque muchas rectas se dan como corte de dos planos.</p>
<div class="box tip"><b>Receta</b><ol>
<li><b>Vector director</b>: $\vec v=\vec n_1\times\vec n_2$, el producto vectorial de los normales de los dos planos (es perpendicular a ambos normales, luego paralelo a los dos planos).</li>
<li><b>Punto</b>: da un valor cómodo a una incógnita (por ejemplo $z=0$) y resuelve el sistema 2×2 que queda. Si el sistema resulta incompatible, prueba con otra incógnita.</li>
<li><b>Alternativa</b>: resuelve el sistema completo por Gauss tomando una incógnita como parámetro: obtienes las paramétricas directamente.</li>
</ol></div>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Halla un punto, un vector director y las paramétricas de $r:\ \begin{cases}x-y+z=1\\2x+y-z=2\end{cases}$</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Normales:</b> $\vec n_1=(1,-1,1)$, $\vec n_2=(2,1,-1)$.</li>
<li><b>Director:</b> $\vec n_1\times\vec n_2=\begin{vmatrix}\vec i&\vec j&\vec k\\1&-1&1\\2&1&-1\end{vmatrix}=\vec i(1-1)-\vec j(-1-2)+\vec k(1+2)=(0,3,3)$. Tomamos $\vec v=(0,1,1)$.</li>
<li><b>Punto:</b> con $z=0$: $x-y=1$, $2x+y=2$; sumando, $3x=3$ ⇒ $x=1$, $y=0$. $P(1,0,0)$. Comprobación: $1-0+0=1$ ✓, $2+0-0=2$ ✓.</li>
<li><b>Por Gauss (otra vía):</b> sumando las ecuaciones $3x=3$, $x=1$; sustituyendo, $-y+z=0$ ⇒ $y=z$. Con $z=\lambda$: $x=1,\ y=\lambda,\ z=\lambda$. Mismo resultado.</li>
</ol>
<p class="result">Resultado: $r:\ x=1,\ y=\lambda,\ z=\lambda$; punto $(1,0,0)$, director $(0,1,1)$.</p></details></div>

<h3>Rectas paralelas a los ejes y casos especiales</h3>
<div class="tw"><table class="t"><tr><th>Recta</th><th>Director</th><th>Implícitas</th></tr>
<tr><td>Eje $OX$</td><td>$(1,0,0)$</td><td>$y=0,\ z=0$</td></tr>
<tr><td>Eje $OY$</td><td>$(0,1,0)$</td><td>$x=0,\ z=0$</td></tr>
<tr><td>Eje $OZ$</td><td>$(0,0,1)$</td><td>$x=0,\ y=0$</td></tr>
<tr><td>Paralela a $OZ$ por $(a,b,c)$</td><td>$(0,0,1)$</td><td>$x=a,\ y=b$</td></tr>
<tr><td>Paralela a $OX$ por $(a,b,c)$</td><td>$(1,0,0)$</td><td>$y=b,\ z=c$</td></tr></table></div>
<p>Observa que una recta como $\{x=2,\ y=3\}$ no tiene $z$ en sus ecuaciones: precisamente $z$ es libre y la recta es «vertical».</p>
<ul>
<li><b>Recta paralela a otra por un punto</b>: mismo director, nuevo punto.</li>
<li><b>Recta perpendicular a un plano por un punto</b>: director = normal del plano (lo verás en el tema de planos).</li>
<li><b>Recta perpendicular a dos rectas por un punto</b>: director = $\vec u\times\vec v$.</li>
</ul>
<div class="worked"><div class="wt">Ejemplo resuelto · recta perpendicular a dos</div>
<p>Halla la recta que pasa por $Q(0,1,-2)$ y es perpendicular a las rectas $r$ (director $(1,2,-1)$) y $s:\ \begin{cases}x=2+2t\\y=1\\z=t\end{cases}$</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Directores:</b> $\vec u=(1,2,-1)$, $\vec v=(2,0,1)$ (en $s$, $y$ no depende de $t$).</li>
<li><b>Producto vectorial:</b> $\vec u\times\vec v=(2,-3,-4)$ (calculado en el tema anterior). Comprobación: $2-6+4=0$, $4+0-4=0$ ✓.</li>
<li><b>Recta:</b> $\dfrac{x}{2}=\dfrac{y-1}{-3}=\dfrac{z+2}{-4}$.</li>
</ol>
<p class="result">Resultado: $x=2\lambda,\ y=1-3\lambda,\ z=-2-4\lambda$.</p></details></div>
<div class="box warn"><b>Errores frecuentes</b><ul>
<li>Leer mal el punto en la continua: en $\dfrac{x+3}{2}$ la coordenada es $-3$, no $3$.</li>
<li>Leer como director de una recta en implícitas los coeficientes de uno de los planos: eso es un <b>normal</b>, no un director.</li>
<li>Coeficientes de $\lambda$ en paramétricas desordenados: si en $y$ no aparece $\lambda$, la componente es 0.</li>
<li>Escribir $\dfrac{x-1}{2}=\dfrac{y}{-1}$ y pensar que eso es ya una recta del espacio: con una sola ecuación tienes un <b>plano</b>.</li>
</ul></div>
<div class="box tip"><b>En la PAU de Madrid</b>Lo habitual es que te den una recta en implícitas y otra en continua o paramétricas. Primer paso de casi todos los ejercicios: <b>pasar ambas a paramétricas</b> y anotar $P,\vec u$ y $Q,\vec v$ en un recuadro. Te ordena el resto del problema.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Da un punto y un vector de $\dfrac{x+2}{3}=\dfrac{1-y}{2}=z$.</p><details><summary>Ver solución</summary><p>Ojo con $1-y=-(y-1)$: $\dfrac{y-1}{-2}$. Punto $(-2,1,0)$, vector $(3,-2,1)$.</p></details></div>
<div class="q"><p>2. Paramétricas de la recta $\{x+y=3,\ z=2\}$.</p><details><summary>Ver solución</summary><p>$z=2$ fijo; con $x=\lambda$: $y=3-\lambda$. Recta $(\lambda,3-\lambda,2)$, director $(1,-1,0)$.</p></details></div>
<div class="q"><p>3. ¿Está $(3,0,4)$ en $x=1+\lambda,\ y=2-\lambda,\ z=2\lambda$?</p><details><summary>Ver solución</summary><p>De $x$: $\lambda=2$; de $y$: $\lambda=2$; de $z$: $\lambda=2$. Sí, con $\lambda=2$.</p></details></div>
<div class="q"><p>4. Recta paralela al eje $OY$ por $(1,-1,5)$ en implícitas.</p><details><summary>Ver solución</summary><p>$x=1,\ z=5$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'planos',
  title: 'Ecuaciones del plano',
  sub: 'Vectorial, paramétricas y general; el vector normal y todas las construcciones típicas: por tres puntos, que contiene una recta, paralelo, perpendicular y haz de planos',
  html: R`
<p>Un plano queda determinado por <b>un punto y dos vectores no paralelos</b> contenidos en él, o, de forma más económica, por <b>un punto y un vector perpendicular</b> (el <b>vector normal</b>). En la PAU casi siempre conviene llegar a la ecuación general $Ax+By+Cz+D=0$, porque en ella se lee el normal, se comprueba al instante si un punto pertenece al plano y se aplican directamente las fórmulas de ángulos y distancias.</p>

<h3>Ecuaciones vectorial, paramétricas y general</h3>
<p>Sea $P(p_1,p_2,p_3)$ un punto del plano y $\vec u,\vec v$ dos vectores directores (no paralelos).</p>
<ul>
<li><b>Vectorial</b>: $(x,y,z)=P+\lambda\vec u+\mu\vec v$, con $\lambda,\mu\in\mathbb{R}$ (dos parámetros: un plano tiene «dos grados de libertad»).</li>
<li><b>Paramétricas</b>: $x=p_1+\lambda u_1+\mu v_1,\ y=p_2+\lambda u_2+\mu v_2,\ z=p_3+\lambda u_3+\mu v_3$.</li>
<li><b>General</b> (implícita): $X(x,y,z)$ está en el plano $\iff\overrightarrow{PX},\vec u,\vec v$ son coplanarios $\iff$
$$\begin{vmatrix}x-p_1&y-p_2&z-p_3\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix}=0,$$
que al desarrollar da $Ax+By+Cz+D=0$.</li>
</ul>
<div class="box def"><b>Vector normal</b>En $\pi:\ Ax+By+Cz+D=0$, el vector $\vec n=(A,B,C)$ es <b>perpendicular al plano</b>. Coincide (salvo múltiplo) con $\vec u\times\vec v$. Por eso, conocido un punto $P$ y el normal $\vec n$:
$$\pi:\ A(x-p_1)+B(y-p_2)+C(z-p_3)=0.$$</div>
<div class="box ex"><b>Paramétricas → general</b>$\pi:\ x=1+\lambda+\mu,\ y=2-\lambda,\ z=\mu$. Punto $(1,2,0)$, directores $(1,-1,0)$ y $(1,0,1)$. Normal: $(1,-1,0)\times(1,0,1)=(-1,-1,1)$. Plano: $-(x-1)-(y-2)+z=0$, es decir, $x+y-z-3=0$. Comprobación con $\lambda=\mu=1$: $(3,1,1)$, $3+1-1-3=0$ ✓.</div>
<div class="box tip"><b>Planos especiales</b><ul>
<li>Planos coordenados: $z=0$ ($XY$), $y=0$ ($XZ$), $x=0$ ($YZ$).</li>
<li>Si falta una variable, el plano es paralelo a ese eje: $x+y=2$ es paralelo al eje $OZ$ (su normal $(1,1,0)$ es perpendicular a $\vec k$).</li>
<li>Si $D=0$, pasa por el origen.</li>
<li>Forma segmentaria: $\dfrac{x}{a}+\dfrac{y}{b}+\dfrac{z}{c}=1$ corta a los ejes en $(a,0,0)$, $(0,b,0)$, $(0,0,c)$.</li>
</ul></div>

<div data-w="plano"></div>

<h3>Plano por tres puntos</h3>
<p>Si $A,B,C$ no están alineados: punto $A$ y vectores $\overrightarrow{AB}$, $\overrightarrow{AC}$; normal $\vec n=\overrightarrow{AB}\times\overrightarrow{AC}$.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Halla la ecuación general del plano que pasa por $A(1,0,1)$, $B(2,1,0)$ y $C(0,1,2)$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Vectores:</b> $\overrightarrow{AB}=(1,1,-1)$, $\overrightarrow{AC}=(-1,1,1)$ (no proporcionales ⇒ no alineados).</li>
<li><b>Normal:</b> $\overrightarrow{AB}\times\overrightarrow{AC}=\vec i(1+1)-\vec j(1-1)+\vec k(1+1)=(2,0,2)$; tomamos $\vec n=(1,0,1)$.</li>
<li><b>Plano:</b> $x+z+D=0$; con $A$: $1+1+D=0$ ⇒ $D=-2$.</li>
<li><b>Comprobación:</b> $B$: $2+0=2$ ✓; $C$: $0+2=2$ ✓.</li>
</ol>
<p class="result">Resultado: $\pi:\ x+z-2=0$ (es paralelo al eje $OY$).</p></details></div>

<h3>Plano que contiene una recta y un punto, o dos rectas</h3>
<div class="box tip"><b>Recetas</b><ul>
<li><b>Recta $r(P,\vec v)$ y punto $Q\notin r$</b>: punto $P$, vectores $\vec v$ y $\overrightarrow{PQ}$.</li>
<li><b>Dos rectas secantes</b> $r(P,\vec u)$, $s(Q,\vec v)$: punto $P$, vectores $\vec u$ y $\vec v$.</li>
<li><b>Dos rectas paralelas</b> ($\vec u\parallel\vec v$): punto $P$, vectores $\vec u$ y $\overrightarrow{PQ}$ (¡$\vec u$ y $\vec v$ no sirven juntos, son paralelos!).</li>
<li>Dos rectas que <b>se cruzan</b> no están en ningún plano.</li>
</ul></div>
<div class="worked"><div class="wt">Ejemplo resuelto · recta y punto</div>
<p>Halla el plano que contiene a $r:\ \dfrac{x-1}{2}=\dfrac{y}{1}=\dfrac{z+1}{-1}$ y pasa por $Q(2,1,3)$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Datos de $r$:</b> $P(1,0,-1)$, $\vec v=(2,1,-1)$. Además $\overrightarrow{PQ}=(1,1,4)$.</li>
<li><b>Normal:</b> $\vec v\times\overrightarrow{PQ}=\begin{vmatrix}\vec i&\vec j&\vec k\\2&1&-1\\1&1&4\end{vmatrix}=\vec i(4+1)-\vec j(8+1)+\vec k(2-1)=(5,-9,1)$.</li>
<li><b>Plano:</b> $5(x-1)-9y+(z+1)=0$ ⇒ $5x-9y+z-4=0$.</li>
<li><b>Comprobación:</b> $Q$: $10-9+3-4=0$ ✓; además $\vec n\cdot\vec v=10-9-1=0$ ✓ (el plano contiene la dirección de $r$).</li>
</ol>
<p class="result">Resultado: $\pi:\ 5x-9y+z-4=0$.</p></details></div>
<div class="worked"><div class="wt">Ejemplo resuelto · dos rectas</div>
<p>a) Halla el plano que contiene a las rectas paralelas $r:\ (1,0,0)+\lambda(1,1,1)$ y $s:\ (0,2,1)+\mu(1,1,1)$.<br>b) Halla el plano que contiene a las rectas secantes $r:\ (1+\lambda,\ \lambda,\ 2-\lambda)$ y $s:\ (\mu,\ 1+2\mu,\ 7+\mu)$, que se cortan en $(-2,-3,5)$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>a)</b> $P(1,0,0)$, $Q(0,2,1)$, $\overrightarrow{PQ}=(-1,2,1)$, $\vec u=(1,1,1)$. Normal: $\vec u\times\overrightarrow{PQ}=\vec i(1-2)-\vec j(1+1)+\vec k(2+1)=(-1,-2,3)$.</li>
<li>Plano: $-(x-1)-2y+3z=0$ ⇒ $x+2y-3z-1=0$. Comprobación con $Q$: $0+4-3-1=0$ ✓.</li>
<li><b>b)</b> $\vec u=(1,1,-1)$, $\vec v=(1,2,1)$. Normal: $\vec u\times\vec v=\vec i(1+2)-\vec j(1+1)+\vec k(2-1)=(3,-2,1)$.</li>
<li>Plano por $P(1,0,2)$: $3(x-1)-2y+(z-2)=0$ ⇒ $3x-2y+z-5=0$. Comprobación con $Q(0,1,7)$: $0-2+7-5=0$ ✓ y con el punto de corte: $-6+6+5-5=0$ ✓.</li>
</ol>
<p class="result">Resultado: a) $x+2y-3z-1=0$; b) $3x-2y+z-5=0$.</p></details></div>

<h3>Plano paralelo a otro y plano perpendicular a una recta</h3>
<ul>
<li><b>Paralelo a $\pi:\ Ax+By+Cz+D=0$ por $Q$</b>: mismo normal, $Ax+By+Cz+D'=0$, y se calcula $D'$ imponiendo $Q$. Ej.: paralelo a $3x-y+2z=5$ por $(1,1,1)$: $3-1+2=4$ ⇒ $3x-y+2z=4$.</li>
<li><b>Perpendicular a una recta $r$ por $Q$</b>: el normal es el director de $r$. Ej.: por $Q(1,-2,3)$ y perpendicular a una recta de director $(2,-1,4)$: $2x-y+4z+D=0$, con $2+2+12+D=0$ ⇒ $D=-16$: $\ 2x-y+4z-16=0$.</li>
<li><b>Perpendicular a otro plano $\pi'$ y que contiene una recta $r$</b>: vectores $\vec v_r$ y $\vec n_{\pi'}$ (el normal de $\pi'$ es paralelo al plano buscado).</li>
<li><b>Por un punto y paralelo a dos rectas</b>: normal $\vec u\times\vec v$.</li>
</ul>

<h3>Plano que contiene una recta y es paralelo a otra</h3>
<p>Clave en el problema de rectas que se cruzan (distancia y perpendicular común). Si contiene a $r(P,\vec u)$ y es paralelo a $s(\cdot,\vec v)$: punto $P$, normal $\vec u\times\vec v$.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Halla el plano que contiene a $r:\ (1,2,0)+\lambda(1,-1,2)$ y es paralelo a $s:\ \dfrac{x}{2}=y-3=z+1$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Directores:</b> $\vec u=(1,-1,2)$; en $s$ los denominadores son $2,1,1$: $\vec v=(2,1,1)$.</li>
<li><b>Normal:</b> $\vec u\times\vec v=\vec i(-1-2)-\vec j(1-4)+\vec k(1+2)=(-3,3,3)\parallel(1,-1,-1)$.</li>
<li><b>Plano por $P(1,2,0)$:</b> $(x-1)-(y-2)-z=0$ ⇒ $x-y-z+1=0$.</li>
<li><b>Comprobación:</b> $(1,-1,-1)\cdot(2,1,1)=2-1-1=0$ ✓ (paralelo a $s$). Además $s$ no está contenida: su punto $(0,3,-1)$ da $0-3+1+1=-1\neq0$.</li>
</ol>
<p class="result">Resultado: $\pi:\ x-y-z+1=0$.</p></details></div>

<h3>Haz de planos</h3>
<div class="box def"><b>Haz de planos de arista $r$</b>Si $r:\ \begin{cases}\pi_1:\ A_1x+B_1y+C_1z+D_1=0\\\pi_2:\ A_2x+B_2y+C_2z+D_2=0\end{cases}$, todos los planos que contienen a $r$ son
$$\alpha(A_1x+B_1y+C_1z+D_1)+\beta(A_2x+B_2y+C_2z+D_2)=0,\quad(\alpha,\beta)\neq(0,0).$$
Es muy rápido cuando la recta viene en implícitas: se impone la condición extra (pasar por un punto, ser paralelo a algo…) y se obtiene la relación entre $\alpha$ y $\beta$.</div>
<p>Otro haz útil: <b>haz de planos paralelos</b> a $Ax+By+Cz+D=0$: $Ax+By+Cz+k=0$, $k\in\mathbb{R}$.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · haz de planos</div>
<p>Halla el plano que contiene a $r:\ \begin{cases}x+y-z-1=0\\x-2y+3=0\end{cases}$ y pasa por el origen.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Haz:</b> $\alpha(x+y-z-1)+\beta(x-2y+3)=0$.</li>
<li><b>Imponer $O(0,0,0)$:</b> $\alpha(-1)+\beta(3)=0$ ⇒ $\alpha=3\beta$. Tomamos $\beta=1$, $\alpha=3$.</li>
<li><b>Plano:</b> $3x+3y-3z-3+x-2y+3=0$ ⇒ $4x+y-3z=0$.</li>
<li><b>Comprobación:</b> un punto de $r$: con $y=0$, $x=-3$ y $z=x-1=-4$: $(-3,0,-4)$; en el plano: $-12+0+12=0$ ✓.</li>
</ol>
<p class="result">Resultado: $\pi:\ 4x+y-3z=0$.</p></details></div>
<div class="box warn"><b>Errores frecuentes</b><ul>
<li>Usar como normal un vector director del plano. El normal es <b>perpendicular</b> a todo vector del plano.</li>
<li>En un plano que contiene dos rectas paralelas, tomar los dos directores (paralelos) como vectores del plano: el producto vectorial sale $\vec 0$.</li>
<li>Olvidar comprobar: sustituye siempre los puntos dados en la ecuación final. Cuesta 20 segundos y detecta casi todos los fallos.</li>
<li>En el haz, poner solo $\pi_1+\lambda\pi_2$ y perder el plano $\pi_2$ (el caso $\alpha=0$). Si te sale una contradicción, revisa si la solución era $\pi_2$.</li>
</ul></div>
<div class="box tip"><b>En la PAU de Madrid</b>Los enunciados piden con mucha frecuencia «el plano que contiene a $r$ y es paralelo/perpendicular a…». La pregunta mental es siempre la misma: <b>¿qué punto y qué dos vectores tiene el plano?</b> o <b>¿qué normal?</b> Escríbelo antes de calcular.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Plano que pasa por $(1,2,3)$ con normal $(2,0,-1)$.</p><details><summary>Ver solución</summary><p>$2(x-1)-(z-3)=0$ ⇒ $2x-z+1=0$.</p></details></div>
<div class="q"><p>2. Plano por el origen paralelo a los vectores $(1,0,1)$ y $(0,1,1)$.</p><details><summary>Ver solución</summary><p>Normal $(1,0,1)\times(0,1,1)=(-1,-1,1)$: $x+y-z=0$.</p></details></div>
<div class="q"><p>3. ¿Qué plano del haz $\alpha(x-y)+\beta(z-1)=0$ pasa por $(2,1,3)$?</p><details><summary>Ver solución</summary><p>$\alpha(1)+\beta(2)=0$ ⇒ $\alpha=-2\beta$; con $\beta=1$: $-2x+2y+z-1=0$.</p></details></div>
<div class="q"><p>4. Puntos de corte de $2x+y+3z=6$ con los ejes.</p><details><summary>Ver solución</summary><p>$(3,0,0)$, $(0,6,0)$, $(0,0,2)$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'posiciones',
  title: 'Posiciones relativas de rectas y planos',
  sub: 'El tema central: recta–recta, recta–plano, dos y tres planos, con rangos y con vectores, y problemas con parámetro',
  html: R`
<p>Estudiar la posición relativa de dos o tres objetos es preguntarse <b>cuántos puntos tienen en común</b>: ninguno, uno, infinitos (una recta) o todos (coinciden). Hay dos formas de hacerlo, y conviene dominar las dos:</p>
<ul>
<li><b>Método vectorial</b>: comparar directores, normales y el vector que une un punto de cada objeto. Rápido cuando las rectas están en paramétricas o continua.</li>
<li><b>Método de rangos (Rouché–Frobenius)</b>: juntar todas las ecuaciones implícitas en un sistema y estudiar $\text{rg}\,M$ y $\text{rg}\,M^*$. Natural cuando todo está en implícitas y con parámetros.</li>
</ul>
<p>Los dos dan, claro, el mismo resultado. Recuerda: sistema compatible determinado = un punto común; compatible indeterminado = infinitos; incompatible = ninguno.</p>

<h3>Dos rectas: método vectorial</h3>
<p>Sean $r$ (punto $P$, director $\vec u$) y $s$ (punto $Q$, director $\vec v$). Se estudian $\text{rg}(\vec u,\vec v)$ y $\text{rg}(\vec u,\vec v,\overrightarrow{PQ})$:</p>
<div class="tw"><table class="t"><tr><th>$\text{rg}(\vec u,\vec v)$</th><th>$\text{rg}(\vec u,\vec v,\overrightarrow{PQ})$</th><th>Posición</th><th>Criterio práctico</th></tr>
<tr><td>1</td><td>1</td><td><b>Coincidentes</b></td><td>$\vec u\parallel\vec v$ y $Q\in r$</td></tr>
<tr><td>1</td><td>2</td><td><b>Paralelas</b></td><td>$\vec u\parallel\vec v$ y $Q\notin r$</td></tr>
<tr><td>2</td><td>2</td><td><b>Secantes</b> (se cortan en un punto)</td><td>$\vec u\nparallel\vec v$ y $[\vec u,\vec v,\overrightarrow{PQ}]=0$</td></tr>
<tr><td>2</td><td>3</td><td><b>Se cruzan</b></td><td>$[\vec u,\vec v,\overrightarrow{PQ}]\neq0$</td></tr></table></div>
<div class="box def"><b>Rectas que se cruzan</b>Son rectas que <b>ni se cortan ni son paralelas</b>; no existe ningún plano que las contenga a las dos. Solo pueden darse en el espacio (en el plano no existen). El producto mixto $[\vec u,\vec v,\overrightarrow{PQ}]\neq0$ dice precisamente que los tres vectores no son coplanarios.</div>
<div class="box tip"><b>Receta rápida</b><ol><li>¿Son $\vec u$ y $\vec v$ proporcionales? Si sí: mira si $Q\in r$ (coincidentes) o no (paralelas).</li><li>Si no: calcula $\det(\vec u,\vec v,\overrightarrow{PQ})$. Si es 0, se cortan (halla el punto igualando paramétricas); si no, se cruzan.</li></ol></div>
<p>Mueve las rectas y observa cuándo se cortan, son paralelas o se cruzan (y la distancia entre ellas):</p>
<div data-w="space3d" data-o='{"mode":"lines"}'></div>

<div class="box ex"><b>Rectas paralelas</b>$r:\ \dfrac{x-1}{2}=\dfrac{y}{-1}=\dfrac{z+2}{4}$ y $s:\ x=3+4t,\ y=1-2t,\ z=8t$. Directores $(2,-1,4)$ y $(4,-2,8)=2(2,-1,4)$: paralelos. $\overrightarrow{PQ}=(3,1,0)-(1,0,-2)=(2,1,2)$, no proporcional a $(2,-1,4)$ ⇒ $Q\notin r$ ⇒ <b>paralelas</b>.</div>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU (parámetro)</div>
<p>Dadas $r:\ \begin{cases}x=1+\lambda\\y=\lambda\\z=2-\lambda\end{cases}$ y $s:\ \begin{cases}x=\mu\\y=1+2\mu\\z=a+\mu\end{cases}$, estudia su posición relativa según $a$. Para el valor en que se cortan, halla el punto de corte.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Datos:</b> $P(1,0,2)$, $\vec u=(1,1,-1)$; $Q(0,1,a)$, $\vec v=(1,2,1)$; $\overrightarrow{PQ}=(-1,1,a-2)$.</li>
<li><b>Directores:</b> $(1,1,-1)$ y $(1,2,1)$ no son proporcionales ⇒ $\text{rg}(\vec u,\vec v)=2$: nunca son paralelas ni coincidentes.</li>
<li><b>Producto mixto:</b> $\begin{vmatrix}1&1&-1\\1&2&1\\-1&1&a-2\end{vmatrix}=1\big(2(a-2)-1\big)-1\big((a-2)+1\big)-1(1+2)=(2a-5)-(a-1)-3=a-7.$</li>
<li><b>Discusión:</b> si $a\neq7$, el determinante es no nulo ⇒ $\text{rg}=3$ ⇒ <b>se cruzan</b>. Si $a=7$, $\text{rg}=2$ ⇒ <b>secantes</b>.</li>
<li><b>Punto de corte ($a=7$):</b> igualamos: $1+\lambda=\mu$, $\lambda=1+2\mu$, $2-\lambda=7+\mu$. De las dos primeras: $\lambda=1+2(1+\lambda)$ ⇒ $\lambda=-3$, $\mu=-2$. Tercera: $2+3=5$ y $7-2=5$ ✓.</li>
<li><b>Punto:</b> $\lambda=-3$ en $r$: $(-2,-3,5)$; con $\mu=-2$ en $s$: $(-2,-3,5)$ ✓.</li>
</ol>
<p class="result">Resultado: si $a\neq7$ se cruzan; si $a=7$ se cortan en $(-2,-3,5)$.</p></details></div>

<h3>Dos rectas en implícitas: método de rangos</h3>
<p>Si $r$ y $s$ vienen dadas por dos planos cada una, se forma un sistema de <b>4 ecuaciones y 3 incógnitas</b>, con matriz $M$ (4×3) y ampliada $M^*$ (4×4):</p>
<div class="tw"><table class="t"><tr><th>$\text{rg}\,M$</th><th>$\text{rg}\,M^*$</th><th>Posición</th></tr>
<tr><td>2</td><td>2</td><td>Coincidentes</td></tr>
<tr><td>2</td><td>3</td><td>Paralelas</td></tr>
<tr><td>3</td><td>3</td><td>Secantes</td></tr>
<tr><td>3</td><td>4</td><td>Se cruzan ($\det M^*\neq0$)</td></tr></table></div>
<div class="worked"><div class="wt">Ejemplo resuelto · rangos</div>
<p>Estudia la posición de $r:\ \begin{cases}x-y+z=1\\2x+y-z=2\end{cases}$ y $s:\ \begin{cases}x+y=3\\z=1\end{cases}$</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Matriz ampliada:</b> $M^*=\left(\begin{array}{ccc|c}1&-1&1&1\\2&1&-1&2\\1&1&0&3\\0&0&1&1\end{array}\right)$.</li>
<li><b>Rango de $M$:</b> el menor de las tres primeras filas $\begin{vmatrix}1&-1&1\\2&1&-1\\1&1&0\end{vmatrix}=1(0+1)+1(0+1)+1(2-1)=3\neq0$ ⇒ $\text{rg}\,M=3$.</li>
<li><b>Determinante de $M^*$:</b> hacemos ceros en la primera columna ($F_2-2F_1$ y $F_3-F_1$): $\begin{vmatrix}1&-1&1&1\\0&3&-3&0\\0&2&-1&2\\0&0&1&1\end{vmatrix}$ y desarrollamos por la primera columna: $\begin{vmatrix}3&-3&0\\2&-1&2\\0&1&1\end{vmatrix}=3(-1-2)+3(2-0)+0=-9+6=-3\neq0$ ⇒ $\text{rg}\,M^*=4$.</li>
<li><b>Conclusión:</b> $\text{rg}\,M=3$, $\text{rg}\,M^*=4$ ⇒ <b>se cruzan</b>.</li>
<li><b>Comprobación vectorial:</b> $r$: $P(1,0,0)$, $\vec u=(0,1,1)$; $s$: $\vec v=(1,1,0)\times(0,0,1)=(1,-1,0)$, $Q(3,0,1)$. $\overrightarrow{PQ}=(2,0,1)$ y $\begin{vmatrix}0&1&1\\1&-1&0\\2&0&1\end{vmatrix}=0-1(1-0)+1(0+2)=1\neq0$ ✓ se cruzan.</li>
</ol>
<p class="result">Resultado: las rectas se cruzan.</p></details></div>

<h3>Recta y plano</h3>
<p>Sea $r$ con punto $P$ y director $\vec v$, y $\pi:\ Ax+By+Cz+D=0$ con normal $\vec n$.</p>
<div class="tw"><table class="t"><tr><th>Condición</th><th>Posición</th><th>Rangos ($r$ en implícitas + $\pi$)</th></tr>
<tr><td>$\vec n\cdot\vec v\neq0$</td><td><b>Secantes</b>: se cortan en un punto</td><td>$\text{rg}\,M=\text{rg}\,M^*=3$</td></tr>
<tr><td>$\vec n\cdot\vec v=0$ y $P\notin\pi$</td><td><b>Paralelos</b></td><td>$\text{rg}\,M=2$, $\text{rg}\,M^*=3$</td></tr>
<tr><td>$\vec n\cdot\vec v=0$ y $P\in\pi$</td><td><b>Recta contenida</b> en el plano</td><td>$\text{rg}\,M=\text{rg}\,M^*=2$</td></tr></table></div>
<p>Para hallar el <b>punto de corte</b>, sustituye las paramétricas de $r$ en la ecuación de $\pi$, despeja $\lambda$ y vuelve a $r$.</p>
<div data-w="space3d" data-o='{"mode":"plane"}'></div>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>a) Halla el punto de corte de $r:\ (1+\lambda,\ 2-\lambda,\ 2\lambda)$ con $\pi:\ 2x+y-z=1$.<br>b) Estudia, según $a$ y $b$, la posición de $s:\ (1+2\lambda,\ -1+\lambda,\ 3\lambda)$ y $\sigma:\ x+y+az=b$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>a)</b> $\vec n\cdot\vec v=(2,1,-1)\cdot(1,-1,2)=2-1-2=-1\neq0$ ⇒ secantes. Sustituimos: $2(1+\lambda)+(2-\lambda)-2\lambda=1$ ⇒ $4-\lambda=1$ ⇒ $\lambda=3$. Punto $(4,-1,6)$. Comprobación: $8-1-6=1$ ✓.</li>
<li><b>b)</b> $\vec v=(2,1,3)$, $\vec n=(1,1,a)$: $\vec n\cdot\vec v=2+1+3a=3+3a$.</li>
<li>Si $a\neq-1$: $\vec n\cdot\vec v\neq0$ ⇒ <b>secantes</b> (para cualquier $b$).</li>
<li>Si $a=-1$: la recta es paralela al plano o está contenida. Miramos $P(1,-1,0)$: $1-1-0=0$. Si $b=0$, $P\in\sigma$ ⇒ <b>contenida</b>; si $b\neq0$ ⇒ <b>paralela</b>.</li>
</ol>
<p class="result">Resultado: a) $(4,-1,6)$. b) $a\neq-1$: secantes; $a=-1,\ b=0$: contenida; $a=-1,\ b\neq0$: paralelas.</p></details></div>

<h3>Dos planos</h3>
<p>$\pi_1:\ A_1x+B_1y+C_1z+D_1=0$ y $\pi_2:\ A_2x+B_2y+C_2z+D_2=0$:</p>
<div class="tw"><table class="t"><tr><th>Condición</th><th>Rangos</th><th>Posición</th></tr>
<tr><td>$\dfrac{A_1}{A_2}=\dfrac{B_1}{B_2}=\dfrac{C_1}{C_2}=\dfrac{D_1}{D_2}$</td><td>$\text{rg}\,M=\text{rg}\,M^*=1$</td><td><b>Coincidentes</b></td></tr>
<tr><td>$\dfrac{A_1}{A_2}=\dfrac{B_1}{B_2}=\dfrac{C_1}{C_2}\neq\dfrac{D_1}{D_2}$</td><td>$\text{rg}\,M=1,\ \text{rg}\,M^*=2$</td><td><b>Paralelos</b></td></tr>
<tr><td>Normales no proporcionales</td><td>$\text{rg}\,M=\text{rg}\,M^*=2$</td><td><b>Secantes</b>: se cortan en una recta</td></tr></table></div>
<div class="box ex"><b>Con parámetro</b>$\pi_1:\ x+2y-z=3$, $\pi_2:\ 2x+ay-2z=b$. Si $a\neq4$, normales no proporcionales ⇒ secantes. Si $a=4$: $(2,4,-2)=2(1,2,-1)$; si además $b=6$, coincidentes; si $b\neq6$, paralelos.</div>
<div data-w="space3d" data-o='{"mode":"planes"}'></div>

<h3>Tres planos</h3>
<p>Con $M$ (3×3) y $M^*$ (3×4) del sistema formado por los tres planos:</p>
<div class="tw"><table class="t"><tr><th>$\text{rg}\,M$</th><th>$\text{rg}\,M^*$</th><th>Subcaso</th><th>Posición (dibujo)</th></tr>
<tr><td>3</td><td>3</td><td>—</td><td><b>Se cortan en un punto</b> (como las tres paredes de una esquina).</td></tr>
<tr><td>2</td><td>3</td><td>Ningún par de normales proporcionales</td><td><b>Se cortan dos a dos</b> en tres rectas paralelas: forman un <b>prisma triangular</b> (tienda de campaña sin suelo).</td></tr>
<tr><td>2</td><td>3</td><td>Dos normales proporcionales</td><td><b>Dos planos paralelos y el tercero los corta</b> (dos rectas paralelas, como una estantería cortada por un tabique).</td></tr>
<tr><td>2</td><td>2</td><td>Los tres distintos</td><td><b>Se cortan en una recta</b>: planos de un mismo haz (páginas de un libro abierto).</td></tr>
<tr><td>2</td><td>2</td><td>Dos coincidentes</td><td>Dos planos coinciden y el tercero los corta en una recta.</td></tr>
<tr><td>1</td><td>2</td><td>Tres distintos</td><td><b>Tres planos paralelos</b> (pisos de un edificio).</td></tr>
<tr><td>1</td><td>2</td><td>Dos coincidentes</td><td>Dos coincidentes y el tercero paralelo a ellos.</td></tr>
<tr><td>1</td><td>1</td><td>—</td><td><b>Tres planos coincidentes</b>.</td></tr></table></div>
<div class="box tip"><b>Cómo distinguir los subcasos</b>Cuando el rango no basta, compara los normales de dos en dos (y, si son proporcionales, también los términos independientes). Así distingues prisma de «dos paralelos + uno secante», y haz de «dos coincidentes + uno secante».</div>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Estudia, según $a$ y $b$, la posición de $\pi_1:\ x+y+z=1$, $\pi_2:\ x+2y+az=2$, $\pi_3:\ 2x+3y+3z=b$. Halla la recta común cuando exista y el punto común para $a=1,\ b=3$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Determinante de $M$:</b> $\begin{vmatrix}1&1&1\\1&2&a\\2&3&3\end{vmatrix}=1(6-3a)-1(3-2a)+1(3-4)=2-a$.</li>
<li><b>Si $a\neq2$:</b> $\text{rg}\,M=\text{rg}\,M^*=3$ ⇒ los tres planos se cortan en <b>un punto</b> (cualquier $b$).</li>
<li><b>Si $a=2$:</b> $M=\begin{pmatrix}1&1&1\\1&2&2\\2&3&3\end{pmatrix}$, fila 3 = fila 1 + fila 2, y $\begin{vmatrix}1&1\\1&2\end{vmatrix}=1\neq0$ ⇒ $\text{rg}\,M=2$. En la ampliada, la misma relación exige $b=1+2=3$.</li>
<li><b>$a=2,\ b=3$:</b> $\text{rg}\,M^*=2$ ⇒ <b>se cortan en una recta</b>. Resolvemos $x+y+z=1$, $x+2y+2z=2$: restando, $y+z=1$ y entonces $x=0$. Con $z=\lambda$: recta $(0,\ 1-\lambda,\ \lambda)$. Comprobación en $\pi_3$: $0+3-3\lambda+3\lambda=3$ ✓.</li>
<li><b>$a=2,\ b\neq3$:</b> el menor $\begin{vmatrix}1&1&1\\1&2&2\\2&3&b\end{vmatrix}=1(2b-6)-1(b-4)+1(3-4)=b-3\neq0$ ⇒ $\text{rg}\,M^*=3$. Normales $(1,1,1)$, $(1,2,2)$, $(2,3,3)$: ninguna pareja proporcional ⇒ <b>se cortan dos a dos</b> (prisma).</li>
<li><b>Punto para $a=1,\ b=3$:</b> $x+y+z=1$, $x+2y+z=2$, $2x+3y+3z=3$. Restando las dos primeras: $y=1$. Queda $x+z=0$ y $2x+3z=0$ ⇒ $x=z=0$. Punto $(0,1,0)$; comprobación: $0+3+0=3$ ✓.</li>
</ol>
<p class="result">Resultado: $a\neq2$: un punto ($(0,1,0)$ si $a=1,\ b=3$); $a=2,\ b=3$: recta $(0,1-\lambda,\lambda)$; $a=2,\ b\neq3$: prisma (se cortan dos a dos).</p></details></div>
<div class="box warn"><b>Errores frecuentes</b><ul>
<li>Decir «paralelas» a dos rectas solo porque no se cortan: pueden <b>cruzarse</b>. Hay que mirar los directores.</li>
<li>Para recta–plano, comparar el director de la recta con el normal buscando <b>proporcionalidad</b>: eso significa que la recta es <b>perpendicular</b> al plano (caso particular de secante), no paralela.</li>
<li>Con tres planos y $\text{rg}\,M=2,\ \text{rg}\,M^*=3$, no comprobar si hay dos paralelos.</li>
<li>En el valor de $a$ que anula el determinante, no distinguir según $b$: aquí, $b=3$ por un lado y $b\neq3$ por otro.</li>
</ul></div>
<div class="box tip"><b>En la PAU de Madrid</b>Es el tipo de ejercicio más repetido de geometría: «estudia la posición relativa según el parámetro y, en el caso…, halla el punto/la recta/el plano». Puntúa la <b>discusión completa</b> (todos los casos, con su justificación por rangos o vectores) y luego el cálculo final. Termina con una frase clara para cada caso.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. $r$: $(t,\ 1+t,\ 2t)$; $s$: $(1+2\mu,\ 2+2\mu,\ 2+4\mu)$. ¿Posición?</p><details><summary>Ver solución</summary><p>Directores $(1,1,2)$ y $(2,2,4)$ paralelos. $Q(1,2,2)$: en $r$ con $t=1$: $(1,2,2)$ ✓. Coincidentes.</p></details></div>
<div class="q"><p>2. ¿Posición de $x-y+z=2$ y $-2x+2y-2z=1$?</p><details><summary>Ver solución</summary><p>Normales proporcionales ($-2$), pero $2\cdot(-2)=-4\neq1$ ⇒ paralelos.</p></details></div>
<div class="q"><p>3. Recta $(1,0,0)+\lambda(1,1,1)$ y plano $x-y=1$.</p><details><summary>Ver solución</summary><p>$\vec n\cdot\vec v=1-1+0=0$ y $P$: $1-0=1$ ✓ ⇒ la recta está contenida.</p></details></div>
<div class="q"><p>4. Si en tres planos $\text{rg}\,M=1$ y $\text{rg}\,M^*=2$, ¿pueden cortarse?</p><details><summary>Ver solución</summary><p>No: sistema incompatible y normales todos proporcionales ⇒ paralelos (quizá dos coincidentes).</p></details></div>
</div>
`
});

TOPIC({
  id: 'angulos',
  title: 'Ángulos entre rectas y planos',
  sub: 'Ángulo entre dos rectas, entre dos planos y entre recta y plano; condiciones de paralelismo y perpendicularidad',
  html: R`
<p>Todos los ángulos de la geometría del espacio se calculan con el <b>producto escalar</b> de dos vectores bien elegidos: directores para las rectas y normales para los planos. La única sutileza es que el ángulo entre dos rectas o dos planos se toma siempre <b>entre 0° y 90°</b> (por eso aparece un valor absoluto), y que entre recta y plano se usa el <b>seno</b>.</p>

<h3>Ángulo entre dos rectas</h3>
<div class="box def"><b>Definición</b>El ángulo entre dos rectas $r$ y $s$ (secantes o que se cruzan) es el menor ángulo que forman sus directores, $\alpha\in[0^\circ,90^\circ]$:
$$\cos\alpha=\frac{|\vec u\cdot\vec v|}{|\vec u|\,|\vec v|}.$$
Si se cruzan, es el ángulo que forman al trasladar una de ellas paralelamente hasta que corte a la otra.</div>
<div class="box ex"><b>Ejemplo</b>$\vec u=(1,1,0)$, $\vec v=(1,0,1)$: $\cos\alpha=\dfrac{1}{\sqrt2\sqrt2}=\dfrac12$ ⇒ $\alpha=60^\circ$.</div>

<div data-w="angulo"></div>

<h3>Ángulo entre dos planos</h3>
<p>Dos planos secantes forman cuatro ángulos diedros iguales dos a dos; se toma el agudo, que coincide con el que forman sus <b>normales</b>:</p>
$$\cos\alpha=\frac{|\vec n_1\cdot\vec n_2|}{|\vec n_1|\,|\vec n_2|}.$$
<div class="box ex"><b>Ejemplo</b>$\pi_1:\ x+y+z=1$, $\pi_2:\ 2x-y+z=0$. $\vec n_1\cdot\vec n_2=2-1+1=2$, $|\vec n_1|=\sqrt3$, $|\vec n_2|=\sqrt6$: $\cos\alpha=\dfrac{2}{\sqrt{18}}=\dfrac{\sqrt2}{3}\approx0{,}4714$ ⇒ $\alpha\approx61{,}87^\circ$.</div>

<h3>Ángulo entre recta y plano</h3>
<div class="box def"><b>Definición y fórmula</b>Es el ángulo $\alpha$ que forma la recta con su <b>proyección</b> ortogonal sobre el plano. Como el normal $\vec n$ forma con la recta el ángulo complementario $90^\circ-\alpha$:
$$\sin\alpha=\frac{|\vec v\cdot\vec n|}{|\vec v|\,|\vec n|}.$$</div>
<div class="box warn"><b>¡Seno, no coseno!</b>Es el error más típico del tema. Si usas el coseno obtienes el ángulo entre la recta y el <b>normal</b>, es decir, $90^\circ-\alpha$. Comprobación de sentido común: si la recta es perpendicular al plano ($\vec v\parallel\vec n$), la fórmula da $\sin\alpha=1$, $\alpha=90^\circ$ ✓; si es paralela ($\vec v\cdot\vec n=0$), da $0^\circ$ ✓.</div>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>a) Halla el ángulo entre la recta $r$ de director $\vec v=(1,2,2)$ y el plano $\pi:\ 2x-y+2z=0$.<br>b) Halla el ángulo que forma $s:\ \begin{cases}x+y=0\\z=2\end{cases}$ con el plano $\sigma:\ x+z=3$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>a)</b> $\vec n=(2,-1,2)$. $\vec v\cdot\vec n=2-2+4=4$; $|\vec v|=3$, $|\vec n|=3$. $\sin\alpha=\dfrac49\approx0{,}4444$ ⇒ $\alpha\approx26{,}39^\circ$.</li>
<li><b>b) Director de $s$:</b> $(1,1,0)\times(0,0,1)=\vec i(1-0)-\vec j(1-0)+\vec k(0)=(1,-1,0)$.</li>
<li><b>Ángulo:</b> $\vec n=(1,0,1)$, $\vec v\cdot\vec n=1$, $|\vec v|=|\vec n|=\sqrt2$: $\sin\alpha=\dfrac12$ ⇒ $\alpha=30^\circ$.</li>
</ol>
<p class="result">Resultado: a) $\alpha=\arcsin\frac49\approx26{,}39^\circ$; b) $30^\circ$.</p></details></div>

<h3>Paralelismo y perpendicularidad</h3>
<div class="tw"><table class="t"><tr><th>Elementos</th><th>Paralelos</th><th>Perpendiculares</th></tr>
<tr><td>Recta–recta</td><td>$\vec u\parallel\vec v$ (proporcionales)</td><td>$\vec u\cdot\vec v=0$</td></tr>
<tr><td>Recta–plano</td><td>$\vec v\cdot\vec n=0$ (y punto fuera del plano)</td><td>$\vec v\parallel\vec n$</td></tr>
<tr><td>Plano–plano</td><td>$\vec n_1\parallel\vec n_2$</td><td>$\vec n_1\cdot\vec n_2=0$</td></tr></table></div>
<div class="box tip"><b>Truco para recordarlo</b>En la tabla, recta–plano va «al revés» que las otras dos filas: paralelo ⇔ producto escalar nulo; perpendicular ⇔ proporcionales. Se debe a que el normal es perpendicular al plano.</div>
<div class="box warn"><b>Rectas perpendiculares</b>Dos rectas pueden ser perpendiculares sin cortarse (si se cruzan). Si el enunciado dice «perpendicular <b>y que corte</b> a $r$», hay que imponer las dos condiciones.</div>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU (parámetros)</div>
<p>a) Halla $a$ para que las rectas de directores $\vec u=(1,0,1)$ y $\vec v=(1,a,0)$ formen $60^\circ$.<br>b) Dada $r:\ \dfrac{x-1}{m}=\dfrac{y}{2}=\dfrac{z}{1}$ y $\pi:\ 2x+4y+2z=0$, halla $m$ para que $r$ sea perpendicular a $\pi$ y para que sea paralela a $\pi$.<br>c) Halla $k$ para que $\pi_1:\ kx+y-z=0$ y $\pi_2:\ x+2y+3z=1$ sean perpendiculares.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>a)</b> $\cos60^\circ=\dfrac12=\dfrac{|1|}{\sqrt2\sqrt{1+a^2}}$ ⇒ $\sqrt2\sqrt{1+a^2}=2$ ⇒ $1+a^2=2$ ⇒ $a=\pm1$.</li>
<li><b>b) Perpendicular:</b> $(m,2,1)\parallel(2,4,2)=2(1,2,1)$ ⇒ $m=1$.</li>
<li><b>b) Paralela:</b> $(m,2,1)\cdot(2,4,2)=2m+8+2=0$ ⇒ $m=-5$. Además el punto $(1,0,0)$ de $r$ da $2+0+0=2\neq0$ ⇒ no está contenida: es paralela ✓.</li>
<li><b>c)</b> $(k,1,-1)\cdot(1,2,3)=k+2-3=0$ ⇒ $k=1$.</li>
</ol>
<p class="result">Resultado: a) $a=\pm1$; b) perpendicular si $m=1$, paralela si $m=-5$; c) $k=1$.</p></details></div>

<h3>Construcciones con ángulos y perpendicularidad</h3>
<ul>
<li><b>Recta por $P$ perpendicular a $\pi$</b>: director $\vec n$.</li>
<li><b>Plano por $P$ perpendicular a $r$</b>: normal $\vec v$.</li>
<li><b>Plano que contiene a $r$ y es perpendicular a $\pi$</b>: vectores $\vec v$ y $\vec n$; normal $\vec v\times\vec n$.</li>
<li><b>Recta por $P$, perpendicular a $r$ y que la corta</b>: halla la proyección $H$ de $P$ sobre $r$ y toma la recta $PH$ (tema de proyecciones).</li>
<li><b>Recta por $P$ paralela a dos planos</b>: director $\vec n_1\times\vec n_2$.</li>
</ul>
<div class="worked"><div class="wt">Ejemplo resuelto · plano perpendicular que contiene una recta</div>
<p>Halla el plano que contiene a $r:\ (1+\lambda,\ 2-\lambda,\ 2\lambda)$ y es perpendicular a $\pi:\ 2x+y-z=1$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Vectores del plano buscado:</b> $\vec v=(1,-1,2)$ y $\vec n_\pi=(2,1,-1)$.</li>
<li><b>Normal:</b> $\vec v\times\vec n_\pi=\vec i(1-2)-\vec j(-1-4)+\vec k(1+2)=(-1,5,3)$.</li>
<li><b>Plano por $(1,2,0)$:</b> $-(x-1)+5(y-2)+3z=0$ ⇒ $-x+5y+3z-9=0$, o bien $x-5y-3z+9=0$.</li>
<li><b>Comprobación:</b> $(1,-5,-3)\cdot(2,1,-1)=2-5+3=0$ ✓ (perpendiculares) y el punto $(1,2,0)$: $1-10-0+9=0$ ✓.</li>
</ol>
<p class="result">Resultado: $x-5y-3z+9=0$.</p></details></div>
<div class="box warn"><b>Errores frecuentes</b><ul>
<li>Olvidar el valor absoluto y obtener un ángulo obtuso entre dos rectas o planos.</li>
<li>Usar coseno en recta–plano.</li>
<li>Usar un normal cuando la recta viene en implícitas: el director es $\vec n_1\times\vec n_2$.</li>
<li>Dar el ángulo solo con calculadora sin dejar la expresión exacta ($\arccos\frac{\sqrt2}{3}$): pon ambos.</li>
</ul></div>
<div class="box tip"><b>En la PAU de Madrid</b>Los ángulos suelen ser un apartado corto (0,5–1 punto) dentro de un ejercicio mayor. Escribe la fórmula, sustituye y da el resultado en grados. Si piden un parámetro para que el ángulo sea dado, eleva al cuadrado con cuidado y comprueba las soluciones.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Ángulo entre los planos $z=0$ y $x+z=0$.</p><details><summary>Ver solución</summary><p>$\cos\alpha=\dfrac{|(0,0,1)\cdot(1,0,1)|}{1\cdot\sqrt2}=\dfrac{1}{\sqrt2}$ ⇒ $45^\circ$.</p></details></div>
<div class="q"><p>2. Ángulo entre el eje $OZ$ y el plano $x+y+z=0$.</p><details><summary>Ver solución</summary><p>$\sin\alpha=\dfrac{1}{1\cdot\sqrt3}$ ⇒ $\alpha=\arcsin\frac{1}{\sqrt3}\approx35{,}26^\circ$.</p></details></div>
<div class="q"><p>3. ¿Son perpendiculares las rectas de directores $(2,1,-1)$ y $(1,1,3)$?</p><details><summary>Ver solución</summary><p>$2+1-3=0$ ⇒ sí (aunque podrían cruzarse).</p></details></div>
<div class="q"><p>4. Recta por $(1,1,1)$ perpendicular a $x-2y+3z=4$.</p><details><summary>Ver solución</summary><p>$(1+\lambda,\ 1-2\lambda,\ 1+3\lambda)$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'distancias',
  title: 'Distancias',
  sub: 'Punto–punto, punto–plano, punto–recta, entre rectas y entre planos, y puntos a una distancia dada: fórmulas, deducciones y métodos alternativos',
  html: R`
<p>La <b>distancia</b> entre dos figuras es la <b>menor</b> de las distancias entre un punto de una y un punto de la otra. Se alcanza siempre en la dirección <b>perpendicular</b>: por eso todas las fórmulas que verás son, en el fondo, una proyección sobre un normal o una altura de un paralelogramo o paralelepípedo. Si dos figuras se cortan, su distancia es 0.</p>

<h3>Distancia entre dos puntos</h3>
<p>$d(A,B)=|\overrightarrow{AB}|=\sqrt{(b_1-a_1)^2+(b_2-a_2)^2+(b_3-a_3)^2}$.</p>

<h3>Distancia de un punto a un plano</h3>
<div class="box def"><b>Fórmula</b>Si $P(p_1,p_2,p_3)$ y $\pi:\ Ax+By+Cz+D=0$:
$$d(P,\pi)=\frac{|Ap_1+Bp_2+Cp_3+D|}{\sqrt{A^2+B^2+C^2}}.$$</div>
<p><b>Deducción.</b> Sea $A$ un punto cualquiera de $\pi$ y $\vec n=(A,B,C)$. La distancia es la longitud de la proyección de $\overrightarrow{AP}$ sobre la dirección normal:
$$d=\frac{|\overrightarrow{AP}\cdot\vec n|}{|\vec n|}=\frac{|A(p_1-a_1)+B(p_2-a_2)+C(p_3-a_3)|}{|\vec n|}=\frac{|Ap_1+Bp_2+Cp_3-(Aa_1+Ba_2+Ca_3)|}{|\vec n|},$$
y como $A\in\pi$, $Aa_1+Ba_2+Ca_3=-D$. Queda la fórmula.</p>
<div data-w="space3d" data-o='{"mode":"dist"}'></div>
<div class="box ex"><b>Ejemplo</b>$P(1,2,3)$, $\pi:\ 2x-y+2z+1=0$: $d=\dfrac{|2-2+6+1|}{\sqrt{4+1+4}}=\dfrac73$ u.</div>

<h3>Distancia de un punto a una recta (dos métodos)</h3>
<p>Sea $r$ con punto $A$ y director $\vec v$.</p>
<ul>
<li><b>Método 1 (fórmula)</b>: $\ d(P,r)=\dfrac{|\overrightarrow{AP}\times\vec v|}{|\vec v|}$. Es la altura del paralelogramo de lados $\overrightarrow{AP}$ y $\vec v$ (área / base).</li>
<li><b>Método 2 (proyección)</b>: plano $\sigma$ por $P$ perpendicular a $r$ (normal $\vec v$); su corte con $r$ es el pie $H$; $d=|\overrightarrow{PH}|$. Equivalente: punto genérico $X_\lambda$ de $r$ con $\overrightarrow{PX_\lambda}\cdot\vec v=0$. Más largo, pero da además el punto $H$ (útil si luego piden simétrico).</li>
</ul>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Calcula la distancia de $P(3,1,1)$ a la recta $r:\ \dfrac{x-1}{1}=\dfrac{y}{2}=\dfrac{z+1}{2}$ por los dos métodos.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Datos:</b> $A(1,0,-1)$, $\vec v=(1,2,2)$, $|\vec v|=3$, $\overrightarrow{AP}=(2,1,2)$.</li>
<li><b>Método 1:</b> $\overrightarrow{AP}\times\vec v=\begin{vmatrix}\vec i&\vec j&\vec k\\2&1&2\\1&2&2\end{vmatrix}=\vec i(2-4)-\vec j(4-2)+\vec k(4-1)=(-2,-2,3)$, módulo $\sqrt{17}$. $d=\dfrac{\sqrt{17}}{3}$.</li>
<li><b>Método 2:</b> plano por $P$ con normal $(1,2,2)$: $x+2y+2z=3+2+2=7$. Sustituyendo $r$: $(1+\lambda)+2(2\lambda)+2(-1+2\lambda)=7$ ⇒ $9\lambda-1=7$ ⇒ $\lambda=\frac89$.</li>
<li><b>Pie:</b> $H=\left(\frac{17}{9},\frac{16}{9},\frac79\right)$, $\overrightarrow{PH}=\left(-\frac{10}{9},\frac79,-\frac29\right)$, $|\overrightarrow{PH}|=\dfrac{\sqrt{100+49+4}}{9}=\dfrac{\sqrt{153}}{9}=\dfrac{3\sqrt{17}}{9}=\dfrac{\sqrt{17}}{3}$ ✓.</li>
</ol>
<p class="result">Resultado: $d(P,r)=\dfrac{\sqrt{17}}{3}\approx1{,}37$ u.</p></details></div>

<h3>Distancia entre dos rectas</h3>
<ul>
<li><b>Secantes o coincidentes</b>: $d=0$.</li>
<li><b>Paralelas</b>: $d(r,s)=d(Q,r)$ para cualquier $Q\in s$ (distancia punto–recta).</li>
<li><b>Que se cruzan</b>: es la altura del paralelepípedo de aristas $\vec u,\vec v,\overrightarrow{PQ}$ sobre la base $\vec u,\vec v$:
$$d(r,s)=\frac{\left|[\overrightarrow{PQ},\vec u,\vec v]\right|}{|\vec u\times\vec v|}.$$
Otra forma: el plano $\pi$ que contiene a $r$ y es paralelo a $s$; entonces $d(r,s)=d(Q,\pi)$.</li>
</ul>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Comprueba que $r:\ (1+\lambda,\ \lambda,\ 2-\lambda)$ y $s:\ (\mu,\ 1+2\mu,\ \mu)$ se cruzan y calcula su distancia por los dos procedimientos.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Datos:</b> $P(1,0,2)$, $\vec u=(1,1,-1)$; $Q(0,1,0)$, $\vec v=(1,2,1)$; $\overrightarrow{PQ}=(-1,1,-2)$.</li>
<li><b>Producto mixto:</b> $\begin{vmatrix}-1&1&-2\\1&1&-1\\1&2&1\end{vmatrix}=-1(1+2)-1(1+1)-2(2-1)=-3-2-2=-7\neq0$ ⇒ se cruzan.</li>
<li><b>Producto vectorial:</b> $\vec u\times\vec v=(3,-2,1)$, $|\vec u\times\vec v|=\sqrt{14}$.</li>
<li><b>Fórmula:</b> $d=\dfrac{7}{\sqrt{14}}=\dfrac{\sqrt{14}}{2}\approx1{,}87$ u.</li>
<li><b>Con el plano:</b> plano que contiene a $r$ y es paralelo a $s$: normal $(3,-2,1)$ por $P$: $3x-2y+z-5=0$. $d(Q,\pi)=\dfrac{|0-2+0-5|}{\sqrt{14}}=\dfrac{7}{\sqrt{14}}$ ✓.</li>
</ol>
<p class="result">Resultado: se cruzan y $d(r,s)=\dfrac{\sqrt{14}}{2}$ u.</p></details></div>
<div class="box ex"><b>Rectas paralelas</b>$r:\ (1,0,-2)+\lambda(2,-1,4)$, $s:\ (3,1,0)+\mu(4,-2,8)$. $\overrightarrow{PQ}=(2,1,2)$, $\overrightarrow{PQ}\times\vec u=(6,-4,-4)$, módulo $\sqrt{68}=2\sqrt{17}$; $|\vec u|=\sqrt{21}$. $d=\dfrac{2\sqrt{17}}{\sqrt{21}}\approx1{,}80$ u.</div>

<h3>Distancia recta–plano y plano–plano</h3>
<ul>
<li><b>Recta–plano</b>: si se cortan, 0. Si $r\parallel\pi$, $d(r,\pi)=d(P,\pi)$ con $P\in r$. Ej.: $r:\ (1+2\lambda,\ -1+\lambda,\ 3\lambda)$ y $\pi:\ x+y-z=2$ son paralelos ($\vec n\cdot\vec v=2+1-3=0$, y $P(1,-1,0)$ da $0\neq2$); $d=\dfrac{|1-1-0-2|}{\sqrt3}=\dfrac{2}{\sqrt3}$.</li>
<li><b>Planos paralelos</b>: escríbelos con el <b>mismo</b> normal, $Ax+By+Cz+D_1=0$ y $Ax+By+Cz+D_2=0$; entonces
$$d(\pi_1,\pi_2)=\frac{|D_1-D_2|}{\sqrt{A^2+B^2+C^2}}.$$
O bien, distancia de un punto cualquiera de uno al otro.</li>
</ul>
<div class="box ex"><b>Ejemplo</b>$\pi_1:\ 2x-y+2z-1=0$ y $\pi_2:\ 4x-2y+4z+7=0$. Dividiendo $\pi_2$ por 2: $2x-y+2z+\frac72=0$. $d=\dfrac{|-1-\frac72|}{3}=\dfrac{9/2}{3}=\dfrac32$ u.</div>
<div class="box warn"><b>Cuidado</b>La fórmula $\frac{|D_1-D_2|}{|\vec n|}$ solo vale si los dos planos tienen <b>exactamente los mismos</b> $A,B,C$. Con $2x-y+2z-1=0$ y $4x-2y+4z+7=0$ sin simplificar obtendrías un resultado falso.</div>

<h3>Puntos de una recta a una distancia dada de un plano</h3>
<div class="box tip"><b>Receta</b>Escribe el <b>punto genérico</b> de la recta, sustitúyelo en la fórmula de distancia punto–plano, iguala al valor pedido y resuelve la ecuación con valor absoluto ($|E|=k\iff E=k$ o $E=-k$): normalmente hay <b>dos soluciones</b>, una a cada lado del plano.</div>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Halla los puntos de $r:\ (1+\lambda,\ 2\lambda,\ -\lambda)$ que están a distancia 3 del plano $\pi:\ 2x-y+2z+1=0$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Punto genérico:</b> $X_\lambda=(1+\lambda,\ 2\lambda,\ -\lambda)$.</li>
<li><b>Distancia:</b> $d(X_\lambda,\pi)=\dfrac{|2(1+\lambda)-2\lambda-2\lambda+1|}{3}=\dfrac{|3-2\lambda|}{3}$.</li>
<li><b>Ecuación:</b> $|3-2\lambda|=9$ ⇒ $3-2\lambda=9$ ($\lambda=-3$) o $3-2\lambda=-9$ ($\lambda=6$).</li>
<li><b>Puntos:</b> $\lambda=-3$: $(-2,-6,3)$; $\lambda=6$: $(7,12,-6)$.</li>
<li><b>Comprobación:</b> $\dfrac{|-4+6+6+1|}{3}=3$ ✓ y $\dfrac{|14-12-12+1|}{3}=3$ ✓.</li>
</ol>
<p class="result">Resultado: $(-2,-6,3)$ y $(7,12,-6)$.</p></details></div>
<div class="box warn"><b>Errores frecuentes</b><ul>
<li>Olvidar el valor absoluto y perder una de las dos soluciones.</li>
<li>No pasar la ecuación del plano a la forma general (con todo a un lado, «$=0$») antes de sustituir: el término $D$ cambia de signo.</li>
<li>Usar la fórmula de rectas que se cruzan con rectas paralelas: $\vec u\times\vec v=\vec 0$ y divides por cero.</li>
<li>Calcular la distancia entre dos rectas tomando la distancia entre dos puntos cualesquiera de ellas: no es la mínima.</li>
</ul></div>
<div class="box tip"><b>En la PAU de Madrid</b>Las distancias aparecen en casi todos los exámenes: punto–plano y rectas que se cruzan son las más frecuentes. Escribe primero <b>qué tipo de distancia</b> es (y por qué: «como las rectas se cruzan…»), después la fórmula y, por último, el número con unidades.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Distancia del origen al plano $x+2y+2z=6$.</p><details><summary>Ver solución</summary><p>$\dfrac{|-6|}{3}=2$ u.</p></details></div>
<div class="q"><p>2. Distancia de $P(0,0,0)$ a la recta $(1,0,0)+\lambda(0,1,0)$.</p><details><summary>Ver solución</summary><p>$\overrightarrow{AP}=(-1,0,0)$, $\overrightarrow{AP}\times(0,1,0)=(0,0,-1)$: $d=1$.</p></details></div>
<div class="q"><p>3. Distancia entre $x+y+z=1$ y $x+y+z=4$.</p><details><summary>Ver solución</summary><p>$\dfrac{|-1+4|}{\sqrt3}=\sqrt3$ u.</p></details></div>
<div class="q"><p>4. ¿Cuántos puntos de una recta secante a un plano están a distancia 5 de él? ¿Y si la recta es paralela?</p><details><summary>Ver solución</summary><p>Secante: dos (uno a cada lado). Paralela: ninguno o todos, según la distancia de la recta al plano.</p></details></div>
</div>
`
});

TOPIC({
  id: 'proyecciones',
  title: 'Proyecciones, simétricos y perpendicular común',
  sub: 'Proyección ortogonal de puntos y rectas, simétricos respecto de punto, recta y plano, perpendicular común y recta que corta a otras dos',
  html: R`
<p>Este tema reúne las <b>construcciones</b> clásicas de la geometría del espacio. Todas siguen el mismo esquema: <b>trazar una recta o un plano auxiliar perpendicular</b> y cortarlo con el objeto dado. No hay fórmulas que memorizar, sino recetas que, una vez entendidas, se aplican siempre igual. Un esquema a mano alzada antes de empezar te dirá qué elemento auxiliar necesitas.</p>

<h3>Proyección ortogonal de un punto sobre un plano</h3>
<div class="box tip"><b>Receta</b><ol>
<li>Recta $t$ que pasa por $P$ y es perpendicular a $\pi$: director $\vec n$. Paramétricas: $P+\lambda\vec n$.</li>
<li>Sustituye $t$ en $\pi$ y despeja $\lambda$.</li>
<li>El punto obtenido es la <b>proyección</b> $P'$ (pie de la perpendicular).</li>
</ol></div>
<h3>Simétricos: respecto de un punto, un plano y una recta</h3>
<p>En los tres casos la idea es la misma: el elemento de simetría da un punto <b>medio</b> $M$ entre $P$ y su simétrico $P''$, de modo que
$$P''=2M-P.$$</p>
<ul>
<li><b>Respecto de un punto $M$</b>: directamente $P''=2M-P$.</li>
<li><b>Respecto de un plano $\pi$</b>: $M$ = proyección de $P$ sobre $\pi$.</li>
<li><b>Respecto de una recta $r$</b>: $M$ = proyección de $P$ sobre $r$.</li>
</ul>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Halla la proyección ortogonal de $P(5,-1,4)$ sobre $\pi:\ 2x-y+z=3$ y el simétrico de $P$ respecto de $\pi$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Recta perpendicular:</b> $t:\ (5+2\lambda,\ -1-\lambda,\ 4+\lambda)$.</li>
<li><b>Corte con $\pi$:</b> $2(5+2\lambda)-(-1-\lambda)+(4+\lambda)=3$ ⇒ $15+6\lambda=3$ ⇒ $\lambda=-2$.</li>
<li><b>Proyección:</b> $P'=(1,1,2)$. Comprobación: $2-1+2=3$ ✓.</li>
<li><b>Simétrico:</b> $P''=2P'-P=(2-5,\ 2+1,\ 4-4)=(-3,3,0)$.</li>
<li><b>Comprobación:</b> $d(P,\pi)=\dfrac{|10+1+4-3|}{\sqrt6}=\dfrac{12}{\sqrt6}$ y $d(P'',\pi)=\dfrac{|-6-3+0-3|}{\sqrt6}=\dfrac{12}{\sqrt6}$ ✓ (iguales y a lados opuestos, pues los signos difieren).</li>
</ol>
<p class="result">Resultado: proyección $(1,1,2)$; simétrico $(-3,3,0)$.</p></details></div>
<p>Puedes ver el pie de la perpendicular y el simétrico de un punto respecto de un plano en el visor 3D del tema de distancias.</p>

<h3>Proyección ortogonal de un punto sobre una recta</h3>
<div class="box tip"><b>Dos recetas equivalentes</b><ul>
<li><b>Plano auxiliar</b>: plano $\sigma$ por $P$ perpendicular a $r$ (normal $\vec v$); $H=r\cap\sigma$.</li>
<li><b>Punto genérico</b>: $X_\lambda\in r$ e impón $\overrightarrow{PX_\lambda}\cdot\vec v=0$.</li>
</ul></div>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Halla la proyección de $P(2,3,1)$ sobre $r:\ (\lambda,\ 1+\lambda,\ 2\lambda)$, el simétrico de $P$ respecto de $r$ y la distancia $d(P,r)$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Punto genérico:</b> $X_\lambda=(\lambda,1+\lambda,2\lambda)$, $\overrightarrow{PX_\lambda}=(\lambda-2,\ \lambda-2,\ 2\lambda-1)$, $\vec v=(1,1,2)$.</li>
<li><b>Perpendicularidad:</b> $(\lambda-2)+(\lambda-2)+2(2\lambda-1)=6\lambda-6=0$ ⇒ $\lambda=1$.</li>
<li><b>Proyección:</b> $H=(1,2,2)$. Comprobación: $\overrightarrow{PH}=(-1,-1,1)$, $\overrightarrow{PH}\cdot\vec v=-1-1+2=0$ ✓.</li>
<li><b>Simétrico:</b> $P''=2H-P=(2-2,\ 4-3,\ 4-1)=(0,1,3)$. Comprobación: el punto medio de $P$ y $P''$ es $(1,2,2)=H$ ✓.</li>
<li><b>Distancia:</b> $d(P,r)=|\overrightarrow{PH}|=\sqrt3$.</li>
</ol>
<p class="result">Resultado: $H(1,2,2)$, simétrico $(0,1,3)$, $d(P,r)=\sqrt3$ u.</p></details></div>

<div data-w="simetrico"></div>

<h3>Proyección de una recta sobre un plano</h3>
<p>Si $r$ no es perpendicular a $\pi$, su proyección es una recta $r'$. Dos métodos:</p>
<ul>
<li><b>Plano proyectante</b>: plano $\sigma$ que contiene a $r$ y es perpendicular a $\pi$ (normal $\vec v\times\vec n$). Entonces $r'=\pi\cap\sigma$, en implícitas.</li>
<li><b>Proyectar dos puntos</b>: proyecta dos puntos de $r$ sobre $\pi$ y une. Si $r$ corta a $\pi$, uno de ellos puede ser el punto de corte (que se proyecta en sí mismo).</li>
</ul>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Halla la proyección ortogonal de $r:\ (1+\lambda,\ 2\lambda,\ 2+\lambda)$ sobre $\pi:\ x+y+z=0$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Datos:</b> $P(1,0,2)$, $\vec v=(1,2,1)$, $\vec n=(1,1,1)$. $\vec v\cdot\vec n=4\neq0$: $r$ corta a $\pi$ y no es perpendicular (no son proporcionales).</li>
<li><b>Normal del plano proyectante:</b> $\vec v\times\vec n=\vec i(2-1)-\vec j(1-1)+\vec k(1-2)=(1,0,-1)$.</li>
<li><b>Plano proyectante por $P$:</b> $(x-1)-(z-2)=0$ ⇒ $x-z+1=0$.</li>
<li><b>Proyección:</b> $r':\ \begin{cases}x+y+z=0\\x-z+1=0\end{cases}$. Con $z=t$: $x=t-1$, $y=-x-z=1-2t$: $r':\ (-1+t,\ 1-2t,\ t)$.</li>
<li><b>Comprobación:</b> director $(1,-2,1)$, que es perpendicular a $\vec n$ ($1-2+1=0$) ✓. El corte de $r$ con $\pi$: $3+4\lambda=0$, $\lambda=-\frac34$, punto $\left(\frac14,-\frac32,\frac54\right)$, que está en $r'$ con $t=\frac54$ ✓.</li>
</ol>
<p class="result">Resultado: $r':\ x=-1+t,\ y=1-2t,\ z=t$.</p></details></div>

<h3>Recta perpendicular común a dos rectas que se cruzan</h3>
<p>Dadas dos rectas $r(P,\vec u)$ y $s(Q,\vec v)$ que se cruzan, existe una única recta que las <b>corta perpendicularmente a las dos</b>. Su director es $\vec w=\vec u\times\vec v$ y la longitud del segmento que determina es $d(r,s)$.</p>
<div class="box tip"><b>Método 1: punto genérico</b><ol>
<li>Puntos genéricos $R_\lambda\in r$ y $S_\mu\in s$.</li>
<li>Impón $\overrightarrow{R_\lambda S_\mu}\cdot\vec u=0$ y $\overrightarrow{R_\lambda S_\mu}\cdot\vec v=0$ (sistema 2×2 en $\lambda,\mu$).</li>
<li>Los puntos $R$ y $S$ obtenidos son los pies; la perpendicular común es la recta $RS$, y $d(r,s)=|\overrightarrow{RS}|$.</li>
</ol></div>
<div class="box tip"><b>Método 2: dos planos</b><ol>
<li>$\vec w=\vec u\times\vec v$.</li>
<li>Plano $\pi_1$ que contiene a $r$ y a $\vec w$ (normal $\vec u\times\vec w$).</li>
<li>Plano $\pi_2$ que contiene a $s$ y a $\vec w$ (normal $\vec v\times\vec w$).</li>
<li>La perpendicular común es $\pi_1\cap\pi_2$ (en implícitas).</li>
</ol></div>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU (los dos métodos)</div>
<p>Halla la perpendicular común a $r:\ (1+\lambda,\ \lambda,\ 2-\lambda)$ y $s:\ (\mu,\ 1+2\mu,\ \mu)$ (que se cruzan, como vimos en distancias).</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Punto genérico:</b> $R=(1+\lambda,\lambda,2-\lambda)$, $S=(\mu,1+2\mu,\mu)$, $\overrightarrow{RS}=(\mu-1-\lambda,\ 1+2\mu-\lambda,\ \mu-2+\lambda)$.</li>
<li><b>Con $\vec u=(1,1,-1)$:</b> $(\mu-1-\lambda)+(1+2\mu-\lambda)-(\mu-2+\lambda)=2\mu-3\lambda+2=0$.</li>
<li><b>Con $\vec v=(1,2,1)$:</b> $(\mu-1-\lambda)+2(1+2\mu-\lambda)+(\mu-2+\lambda)=6\mu-2\lambda-1=0$.</li>
<li><b>Sistema:</b> de la segunda, $\lambda=3\mu-\frac12$; en la primera: $2\mu-9\mu+\frac32+2=0$ ⇒ $\mu=\frac12$, $\lambda=1$.</li>
<li><b>Pies:</b> $R=(2,1,1)$, $S=\left(\frac12,2,\frac12\right)$; $\overrightarrow{RS}=\left(-\frac32,1,-\frac12\right)\parallel(3,-2,1)=\vec u\times\vec v$ ✓. $|\overrightarrow{RS}|=\sqrt{\frac94+1+\frac14}=\dfrac{\sqrt{14}}{2}=d(r,s)$ ✓.</li>
<li><b>Recta:</b> $(2,1,1)+t(3,-2,1)$.</li>
<li><b>Método 2:</b> $\vec w=(3,-2,1)$. $\vec u\times\vec w=\vec i(1-2)-\vec j(1+3)+\vec k(-2-3)=(-1,-4,-5)$, $\pi_1:\ x+4y+5z-11=0$ (por $P(1,0,2)$). $\vec v\times\vec w=\vec i(2+2)-\vec j(1-3)+\vec k(-2-6)=(4,2,-8)$, $\pi_2:\ 2x+y-4z-1=0$ (por $Q(0,1,0)$). Comprobación: $R(2,1,1)$ cumple $2+4+5-11=0$ y $4+1-4-1=0$ ✓.</li>
</ol>
<p class="result">Resultado: perpendicular común $(2+3t,\ 1-2t,\ 1+t)$, o bien $\begin{cases}x+4y+5z-11=0\\2x+y-4z-1=0\end{cases}$; pies $R(2,1,1)$ y $S(\frac12,2,\frac12)$.</p></details></div>

<h3>Recta que pasa por un punto y corta a dos rectas</h3>
<div class="box tip"><b>Receta</b>Dadas $r$, $s$ y un punto $A$ (que no está en ellas):<ol>
<li>Plano $\pi_1$ que contiene a $A$ y a $r$.</li>
<li>Plano $\pi_2$ que contiene a $A$ y a $s$.</li>
<li>La recta buscada es $t=\pi_1\cap\pi_2$. Comprueba que no es paralela a $r$ ni a $s$ (si lo fuera, no habría solución).</li>
</ol>
Variante: «recta que corta a $r$ y $s$ y es paralela a $\vec w$» → planos que contienen a $r$ (resp. $s$) y son paralelos a $\vec w$.</div>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Halla la recta que pasa por el origen y corta a $r:\ (1+\lambda,\ \lambda,\ 2-\lambda)$ y a $s:\ (\mu,\ 1+2\mu,\ \mu)$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Plano por $O$ que contiene a $r$:</b> vectores $\vec u=(1,1,-1)$ y $\overrightarrow{OP}=(1,0,2)$; normal $\vec i(2-0)-\vec j(2+1)+\vec k(0-1)=(2,-3,-1)$: $\pi_1:\ 2x-3y-z=0$.</li>
<li><b>Plano por $O$ que contiene a $s$:</b> vectores $\vec v=(1,2,1)$ y $\overrightarrow{OQ}=(0,1,0)$; normal $\vec i(0-1)-\vec j(0-0)+\vec k(1-0)=(-1,0,1)$: $\pi_2:\ x-z=0$.</li>
<li><b>Recta:</b> director $(2,-3,-1)\times(-1,0,1)=(-3,-1,-3)\parallel(3,1,3)$; $t:\ (3k,\ k,\ 3k)$.</li>
<li><b>Comprobación:</b> con $r$: $1+\lambda=3k$, $\lambda=k$ ⇒ $k=\frac12$, y $2-\frac12=\frac32=3k$ ✓: punto $\left(\frac32,\frac12,\frac32\right)$. Con $s$: $\mu=3k$, $1+2\mu=k$ ⇒ $k=-\frac15$: punto $\left(-\frac35,-\frac15,-\frac35\right)$ ✓.</li>
</ol>
<p class="result">Resultado: $t:\ x=3k,\ y=k,\ z=3k$.</p></details></div>
<div class="box warn"><b>Errores frecuentes</b><ul>
<li>Calcular el simétrico como $P'+P$ o $P'-P$: es $2P'-P$.</li>
<li>Usar en el punto genérico el mismo parámetro para las dos rectas: necesitas $\lambda$ y $\mu$ distintos.</li>
<li>Dar como perpendicular común la recta con director $\vec u\times\vec v$ por un punto cualquiera: debe <b>cortar</b> a las dos rectas.</li>
<li>Proyectar una recta proyectando solo un punto.</li>
</ul></div>
<div class="box tip"><b>En la PAU de Madrid</b>Simétrico respecto de un plano y perpendicular común son clásicos que valen 2 puntos enteros o un apartado grande. Comprueba siempre al final: el punto medio debe estar en el plano/recta, y el segmento debe ser perpendicular.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Simétrico de $(1,2,3)$ respecto de $(0,1,1)$.</p><details><summary>Ver solución</summary><p>$2(0,1,1)-(1,2,3)=(-1,0,-1)$.</p></details></div>
<div class="q"><p>2. Proyección de $(1,2,3)$ sobre el plano $z=0$.</p><details><summary>Ver solución</summary><p>$(1,2,0)$; el simétrico es $(1,2,-3)$.</p></details></div>
<div class="q"><p>3. Proyección de $(0,0,0)$ sobre $x+y+z=3$.</p><details><summary>Ver solución</summary><p>Recta $(\lambda,\lambda,\lambda)$: $3\lambda=3$, $\lambda=1$: $(1,1,1)$.</p></details></div>
<div class="q"><p>4. ¿Qué director tiene la perpendicular común a dos rectas de directores $(1,0,0)$ y $(0,1,0)$?</p><details><summary>Ver solución</summary><p>$(1,0,0)\times(0,1,0)=(0,0,1)$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'areas-volumenes',
  title: 'Áreas, volúmenes y lugares geométricos',
  sub: 'Área de triángulos y paralelogramos, volumen de tetraedros y paralelepípedos, alturas, problemas con parámetro y planos mediador y bisectores',
  html: R`
<p>Los problemas métricos de áreas y volúmenes son la recompensa de saber hacer bien los productos vectorial y mixto: casi todo se reduce a <b>un producto vectorial (área)</b> o <b>un determinante (volumen)</b>. Además, combinando estas fórmulas con las de distancias se obtienen alturas y se resuelven problemas de «hallar un vértice para que el volumen valga…», muy habituales en la PAU.</p>

<h3>Áreas de triángulos y paralelogramos</h3>
<div class="tw"><table class="t"><tr><th>Figura</th><th>Fórmula</th></tr>
<tr><td>Paralelogramo de lados $\overrightarrow{AB}$, $\overrightarrow{AD}$</td><td>$S=\left|\overrightarrow{AB}\times\overrightarrow{AD}\right|$</td></tr>
<tr><td>Triángulo $ABC$</td><td>$S=\dfrac12\left|\overrightarrow{AB}\times\overrightarrow{AC}\right|$</td></tr>
<tr><td>Altura de $ABC$ sobre el lado $AB$</td><td>$h_C=\dfrac{2S}{|\overrightarrow{AB}|}=d(C,\text{recta }AB)$</td></tr></table></div>
<div class="box tip"><b>Cuarto vértice de un paralelogramo</b>Si $ABCD$ es un paralelogramo (vértices en ese orden), $\overrightarrow{AB}=\overrightarrow{DC}$, luego $D=A+C-B$. Ojo: con otro orden de vértices sale otro punto.</div>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Dados $A(1,1,0)$, $B(3,2,1)$, $C(0,3,2)$: a) calcula el área del triángulo $ABC$; b) la altura sobre el lado $AB$; c) el vértice $D$ del paralelogramo $ABCD$ y su área.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Vectores:</b> $\overrightarrow{AB}=(2,1,1)$, $\overrightarrow{AC}=(-1,2,2)$.</li>
<li><b>Producto vectorial:</b> $\begin{vmatrix}\vec i&\vec j&\vec k\\2&1&1\\-1&2&2\end{vmatrix}=\vec i(2-2)-\vec j(4+1)+\vec k(4+1)=(0,-5,5)$, módulo $5\sqrt2$.</li>
<li><b>a)</b> $S=\dfrac{5\sqrt2}{2}\approx3{,}54$ u².</li>
<li><b>b)</b> $|\overrightarrow{AB}|=\sqrt6$; $h=\dfrac{2S}{\sqrt6}=\dfrac{5\sqrt2}{\sqrt6}=\dfrac{5}{\sqrt3}=\dfrac{5\sqrt3}{3}$ u.</li>
<li><b>c)</b> $D=A+C-B=(1+0-3,\ 1+3-2,\ 0+2-1)=(-2,2,1)$. Área del paralelogramo $=2S=5\sqrt2$ u².</li>
</ol>
<p class="result">Resultado: $S=\frac{5\sqrt2}{2}$ u², $h=\frac{5\sqrt3}{3}$ u, $D(-2,2,1)$, área $5\sqrt2$ u².</p></details></div>

<h3>Volúmenes de tetraedros y paralelepípedos</h3>
<div class="tw"><table class="t"><tr><th>Cuerpo</th><th>Volumen</th></tr>
<tr><td>Paralelepípedo de aristas $\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}$</td><td>$V=\left|[\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}]\right|$</td></tr>
<tr><td>Tetraedro $ABCD$</td><td>$V=\dfrac16\left|[\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}]\right|$</td></tr>
<tr><td>Tetraedro = pirámide</td><td>$V=\dfrac13\,S_{ABC}\cdot h_D$, con $h_D=d(D,\pi_{ABC})$</td></tr></table></div>
<div class="box ex"><b>Tetraedro formado por un plano y los ejes</b>El plano $2x+y+3z=6$ corta a los ejes en $(3,0,0)$, $(0,6,0)$, $(0,0,2)$. Con el origen forma un tetraedro de volumen $\dfrac{3\cdot6\cdot2}{6}=6$ u³.</div>
<div class="box tip"><b>Altura de un tetraedro</b>Igualando las dos fórmulas del volumen: $\ h_D=\dfrac{3V}{S_{ABC}}=\dfrac{|[\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}]|}{|\overrightarrow{AB}\times\overrightarrow{AC}|}$. También puedes calcular el plano $ABC$ y hacer $d(D,\pi)$; las dos vías deben coincidir (es una buena comprobación).</div>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU (parámetro)</div>
<p>Sean $A(1,0,1)$, $B(2,1,0)$, $C(0,1,2)$ y $D(a,1,a)$. a) Halla $a$ para que los cuatro puntos sean coplanarios. b) Halla $a$ para que el tetraedro $ABCD$ tenga volumen 2. c) Para $a=4$, calcula la altura del tetraedro desde $D$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Vectores:</b> $\overrightarrow{AB}=(1,1,-1)$, $\overrightarrow{AC}=(-1,1,1)$, $\overrightarrow{AD}=(a-1,1,a-1)$.</li>
<li><b>Producto mixto:</b> $\begin{vmatrix}1&1&-1\\-1&1&1\\a-1&1&a-1\end{vmatrix}=1\big((a-1)-1\big)-1\big(-(a-1)-(a-1)\big)-1\big(-1-(a-1)\big)=(a-2)+2(a-1)+a=4a-4.$</li>
<li><b>a)</b> Coplanarios ⇔ $4a-4=0$ ⇔ $a=1$. (En efecto, $ABC$ está en el plano $x+z=2$ y $D(1,1,1)$ lo cumple.)</li>
<li><b>b)</b> $V=\dfrac{|4a-4|}{6}=2$ ⇒ $|a-1|=3$ ⇒ $a=4$ o $a=-2$.</li>
<li><b>c)</b> $S_{ABC}=\frac12|(2,0,2)|=\sqrt2$ y $V=2$: $h=\dfrac{3\cdot2}{\sqrt2}=3\sqrt2$. Comprobación: $d\big((4,1,4),\ x+z-2=0\big)=\dfrac{|4+4-2|}{\sqrt2}=\dfrac{6}{\sqrt2}=3\sqrt2$ ✓.</li>
</ol>
<p class="result">Resultado: a) $a=1$; b) $a=4$ o $a=-2$; c) $h=3\sqrt2$ u.</p></details></div>
<div class="box warn"><b>Cuidado con el valor absoluto</b>Al imponer «volumen = 2» hay que resolver $|\det|=12$, es decir, $\det=12$ <b>y</b> $\det=-12$. Olvidar el caso negativo es perder la mitad de las soluciones (aquí, $a=-2$).</div>

<div data-w="volumen"></div>

<h3>Problemas de área con parámetro y de vértices sobre una recta</h3>
<p>Mismo esquema: escribe el vértice desconocido como punto genérico de la recta indicada, calcula el área o el volumen en función del parámetro e iguala.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Halla los puntos $P$ de la recta $r:\ (\lambda,\ 0,\ 0)$ (el eje $OX$) tales que el triángulo de vértices $P$, $B(0,2,0)$ y $C(0,0,2)$ tenga área $\sqrt6$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Vectores:</b> $\overrightarrow{PB}=(-\lambda,2,0)$, $\overrightarrow{PC}=(-\lambda,0,2)$.</li>
<li><b>Producto vectorial:</b> $\vec i(4-0)-\vec j(-2\lambda-0)+\vec k(0+2\lambda)=(4,2\lambda,2\lambda)$.</li>
<li><b>Área:</b> $\frac12\sqrt{16+8\lambda^2}=\sqrt{4+2\lambda^2}$. Igualando: $4+2\lambda^2=6$ ⇒ $\lambda=\pm1$.</li>
</ol>
<p class="result">Resultado: $P(1,0,0)$ y $P(-1,0,0)$.</p></details></div>

<h3>Lugares geométricos sencillos</h3>
<p>Un <b>lugar geométrico</b> es el conjunto de puntos $X(x,y,z)$ que cumplen una condición. Se resuelve escribiendo la condición con un punto genérico $X(x,y,z)$ y simplificando.</p>
<ul>
<li><b>Plano mediador</b> del segmento $AB$: puntos que equidistan de $A$ y $B$, $d(X,A)=d(X,B)$. Es el plano perpendicular a $AB$ por su punto medio: normal $\overrightarrow{AB}$, pasa por $M$.</li>
<li><b>Planos bisectores</b> de $\pi_1$ y $\pi_2$ secantes: puntos que equidistan de ambos, $d(X,\pi_1)=d(X,\pi_2)$. Son <b>dos</b> planos, perpendiculares entre sí:
$$\frac{A_1x+B_1y+C_1z+D_1}{|\vec n_1|}=\pm\frac{A_2x+B_2y+C_2z+D_2}{|\vec n_2|}.$$</li>
<li><b>Puntos a distancia $k$ de un plano</b>: dos planos paralelos a él, uno a cada lado.</li>
</ul>
<div class="worked"><div class="wt">Ejemplo resuelto · plano mediador y bisectores</div>
<p>a) Halla el plano mediador del segmento de extremos $A(1,2,0)$ y $B(3,0,4)$.<br>b) Halla los planos bisectores de $\pi_1:\ x+2y-2z=1$ y $\pi_2:\ 2x-y+2z=0$.<br>c) Halla los planos que distan 2 de $\pi:\ 2x-y+2z=1$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>a) Con la definición:</b> $(x-1)^2+(y-2)^2+z^2=(x-3)^2+y^2+(z-4)^2$. Los cuadrados se cancelan: $-2x+1-4y+4=-6x+9-8z+16$ ⇒ $4x-4y+8z-20=0$ ⇒ $x-y+2z-5=0$.</li>
<li><b>a) Comprobación:</b> normal $(1,-1,2)\parallel\overrightarrow{AB}=(2,-2,4)$ ✓; punto medio $M(2,1,2)$: $2-1+4-5=0$ ✓.</li>
<li><b>b)</b> $|\vec n_1|=|\vec n_2|=3$, así que $x+2y-2z-1=\pm(2x-y+2z)$.</li>
<li>Signo $+$: $-x+3y-4z-1=0$ ⇒ $x-3y+4z+1=0$. Signo $-$: $3x+y-1=0$.</li>
<li><b>Comprobación:</b> $(1,-3,4)\cdot(3,1,0)=3-3+0=0$ ✓ (los bisectores son perpendiculares).</li>
<li><b>c)</b> $\dfrac{|2x-y+2z-1|}{3}=2$ ⇒ $2x-y+2z-1=\pm6$: $2x-y+2z-7=0$ y $2x-y+2z+5=0$.</li>
</ol>
<p class="result">Resultado: a) $x-y+2z=5$; b) $x-3y+4z+1=0$ y $3x+y-1=0$; c) $2x-y+2z-7=0$ y $2x-y+2z+5=0$.</p></details></div>
<div class="box warn"><b>Errores frecuentes</b><ul>
<li>Olvidar el $\frac12$ (triángulo) o el $\frac16$ (tetraedro).</li>
<li>Tomar vectores que no salen del mismo vértice: $\overrightarrow{AB}$, $\overrightarrow{BC}$, $\overrightarrow{CD}$ también sirven para el volumen, pero mezclar al azar suele llevar a errores. Usa siempre $\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}$.</li>
<li>Dar un solo plano bisector, o una sola solución en «volumen = k».</li>
<li>No indicar las unidades (u² y u³).</li>
</ul></div>
<div class="box tip"><b>En la PAU de Madrid</b>Es muy típico un ejercicio con cuatro puntos, uno con parámetro: «estudia si son coplanarios», «halla el volumen del tetraedro», «halla el punto para que el volumen sea…», «calcula la altura». Todo sale de <b>un único producto mixto</b> con parámetro: calcúlalo una vez, con cuidado, y reutilízalo.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Área del triángulo de vértices $(0,0,0)$, $(2,0,0)$, $(0,3,0)$.</p><details><summary>Ver solución</summary><p>$\frac12|(2,0,0)\times(0,3,0)|=\frac12|(0,0,6)|=3$ u².</p></details></div>
<div class="q"><p>2. Volumen del tetraedro $O$, $(1,0,0)$, $(0,1,0)$, $(0,0,1)$.</p><details><summary>Ver solución</summary><p>$\frac16\cdot1=\frac16$ u³.</p></details></div>
<div class="q"><p>3. Plano mediador de $A(0,0,0)$ y $B(2,2,0)$.</p><details><summary>Ver solución</summary><p>Normal $(1,1,0)$ por $M(1,1,0)$: $x+y-2=0$.</p></details></div>
<div class="q"><p>4. Si el producto mixto vale $3a-6$, ¿para qué $a$ el tetraedro tiene volumen 1?</p><details><summary>Ver solución</summary><p>$|3a-6|=6$ ⇒ $a=4$ o $a=0$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'estrategia-geo',
  title: 'Estrategia de examen: Geometría',
  sub: 'Qué tipos de ejercicio caen en Madrid, cómo atacarlos, qué ecuación elegir, cómo justificar y qué errores evitar',
  html: R`
<p>El ejercicio de geometría de la PAU de Madrid es, para muchos estudiantes, el más «mecánico» del examen: los tipos se repiten mucho y las recetas son siempre las mismas. La diferencia entre un 1,2 y un 2,5 sobre 2,5 suele estar en <b>no cometer errores de cálculo</b>, <b>justificar cada afirmación</b> y <b>comprobar</b>. Este tema recoge todo eso.</p>

<h3>Tipos de ejercicio más frecuentes</h3>
<div class="tw"><table class="t"><tr><th>Tipo</th><th>Lo que piden</th><th>Herramienta clave</th></tr>
<tr><td>Posición relativa con parámetro</td><td>Discutir según $a$ dos rectas, recta–plano o tres planos; hallar el punto o la recta de corte</td><td>Rangos / producto mixto / $\vec n\cdot\vec v$</td></tr>
<tr><td>Construcción de planos</td><td>Plano que contiene a $r$ y es paralelo/perpendicular a…</td><td>Punto + dos vectores, o normal $=\vec u\times\vec v$</td></tr>
<tr><td>Distancias</td><td>Punto–plano, punto–recta, rectas que se cruzan</td><td>Fórmulas y producto mixto</td></tr>
<tr><td>Proyecciones y simétricos</td><td>Pie de la perpendicular, simétrico de un punto</td><td>Recta o plano auxiliar perpendicular; $P''=2M-P$</td></tr>
<tr><td>Perpendicular común</td><td>Recta que corta perpendicularmente a dos que se cruzan</td><td>Puntos genéricos $R_\lambda,S_\mu$</td></tr>
<tr><td>Áreas y volúmenes</td><td>Área de un triángulo, volumen de un tetraedro con vértice variable</td><td>$\frac12|\times|$, $\frac16|[\ ]|$</td></tr>
<tr><td>Puntos que cumplen una condición</td><td>Puntos de $r$ a distancia $k$ de $\pi$, que equidistan de $A$ y $B$…</td><td>Punto genérico + ecuación (con $\pm$)</td></tr></table></div>

<h3>Cómo elegir la ecuación adecuada</h3>
<ul>
<li><b>Rectas</b>: pásalas casi siempre a <b>paramétricas</b>. Te dan punto y director, el punto genérico, y se sustituyen directamente en un plano.</li>
<li>Usa <b>implícitas</b> de la recta solo si vas a hacer un haz de planos o una discusión por rangos con todo en implícitas.</li>
<li><b>Planos</b>: trabaja con la <b>ecuación general</b>: se lee el normal, se comprueba si un punto pertenece y se aplican las fórmulas de ángulos y distancias.</li>
<li>Si el resultado final es una recta como corte de dos planos, puedes dejarla en implícitas (es una respuesta válida), pero si luego tienes que usarla, pásala a paramétricas.</li>
</ul>
<div class="box tip"><b>El «recuadro de datos»</b>Antes de calcular nada, escribe en una esquina: $r:\ P=\dots,\ \vec u=\dots$; $s:\ Q=\dots,\ \vec v=\dots$; $\pi:\ \vec n=\dots$. Así no tienes que releer el enunciado y evitas leer mal un signo.</div>

<h3>Dibuja un esquema</h3>
<p>No hace falta un dibujo en perspectiva bonito: basta un boceto con la recta, el plano, el punto y la recta o plano auxiliar que vas a construir. El esquema te responde a la pregunta clave: <b>¿qué vector necesito y de dónde lo saco?</b></p>
<ul>
<li>¿Perpendicular a un plano? → el normal.</li>
<li>¿Perpendicular a dos direcciones? → producto vectorial.</li>
<li>¿Contiene una recta? → su punto y su director.</li>
<li>¿Paralelo a algo? → comparte vector.</li>
<li>¿Simétrico? → primero la proyección, luego $2M-P$.</li>
</ul>

<h3>Checklist antes de entregar</h3>
<ol>
<li>¿He comprobado cada <b>producto vectorial</b> con dos productos escalares nulos?</li>
<li>¿He sustituido los <b>puntos dados</b> en el plano o la recta final?</li>
<li>En una discusión con parámetro, ¿he tratado <b>todos los casos</b> y he escrito una conclusión para cada uno?</li>
<li>¿He puesto el <b>valor absoluto</b> en distancias, áreas y volúmenes, y considerado el <b>±</b> al despejar?</li>
<li>Ángulo recta–plano: ¿<b>seno</b>?</li>
<li>¿He escrito las <b>unidades</b> (u, u², u³) y el ángulo en grados?</li>
<li>¿Responde mi resultado <b>exactamente</b> a lo que se pide (ecuación de la recta, no solo su director; el punto, no solo el valor de $\lambda$)?</li>
</ol>

<h3>Errores típicos de cálculo</h3>
<div class="box warn"><b>Los que más puntos cuestan</b><ul>
<li>El <b>signo menos</b> de la componente $\vec j$ en el producto vectorial.</li>
<li>Leer mal el punto de una continua: $\frac{x+2}{3}$ es $x_0=-2$.</li>
<li>No pasar a la forma $Ax+By+Cz+D=0$ antes de aplicar la fórmula de distancia.</li>
<li>Restar mal $\overrightarrow{PQ}=Q-P$ cuando hay coordenadas negativas: pon paréntesis.</li>
<li>Usar el mismo parámetro para dos rectas distintas al igualarlas.</li>
<li>Confundir «paralela al plano» ($\vec v\cdot\vec n=0$) con «perpendicular al plano» ($\vec v\parallel\vec n$).</li>
<li>Simplificar el director o el normal dividiendo por un número y luego usar el vector sin simplificar en el módulo: sé coherente.</li>
</ul></div>

<h3>Cómo justificar</h3>
<p>El corrector necesita ver <b>por qué</b> concluyes algo. Frases tipo que puedes usar:</p>
<ul>
<li>«Como los vectores directores no son proporcionales, las rectas no son paralelas. Además $[\vec u,\vec v,\overrightarrow{PQ}]=-7\neq0$, luego los tres vectores no son coplanarios y las rectas <b>se cruzan</b>.»</li>
<li>«$\vec n\cdot\vec v=0$, así que la recta es paralela al plano o está contenida en él; como $P\in r$ no verifica la ecuación de $\pi$, la recta es <b>paralela</b>.»</li>
<li>«$\text{rg}\,M=2\neq\text{rg}\,M^*=3$: el sistema es incompatible y los planos no tienen ningún punto común; como ninguna pareja de normales es proporcional, se cortan dos a dos formando un <b>prisma</b>.»</li>
<li>«El plano buscado contiene a $r$, luego contiene a su punto $P$ y a su director $\vec u$; al ser perpendicular a $\pi$, contiene también la dirección de $\vec n_\pi$.»</li>
</ul>

<div class="worked"><div class="wt">Ejemplo resuelto · ejercicio completo tipo PAU</div>
<p>Dados $A(1,0,1)$, $B(2,1,0)$ y $C(0,1,2)$: a) halla el plano $\pi$ que los contiene; b) calcula el área del triángulo $ABC$; c) halla los puntos $D$ de la recta perpendicular a $\pi$ por el baricentro $G$ de $ABC$ tales que el tetraedro $ABCD$ tenga volumen 2.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>a)</b> $\overrightarrow{AB}=(1,1,-1)$, $\overrightarrow{AC}=(-1,1,1)$, $\overrightarrow{AB}\times\overrightarrow{AC}=(2,0,2)$ ⇒ $\vec n=(1,0,1)$, $\pi:\ x+z-2=0$. Comprobación con $B$ y $C$ ✓.</li>
<li><b>b)</b> $S=\frac12|(2,0,2)|=\frac12\cdot2\sqrt2=\sqrt2$ u².</li>
<li><b>c) Baricentro:</b> $G=\left(\frac{3}{3},\frac{2}{3},\frac{3}{3}\right)=\left(1,\frac23,1\right)$. Recta perpendicular: $D_t=\left(1+t,\ \frac23,\ 1+t\right)$.</li>
<li><b>Altura:</b> $d(D_t,\pi)=\dfrac{|1+t+1+t-2|}{\sqrt2}=\dfrac{2|t|}{\sqrt2}=\sqrt2\,|t|$.</li>
<li><b>Volumen:</b> $V=\frac13\cdot\sqrt2\cdot\sqrt2|t|=\frac{2|t|}{3}=2$ ⇒ $|t|=3$ ⇒ $t=\pm3$.</li>
<li><b>Comprobación con el producto mixto:</b> $\overrightarrow{AD_t}=(t,\frac23,t)$; $\begin{vmatrix}1&1&-1\\-1&1&1\\t&\frac23&t\end{vmatrix}=\left(t-\tfrac23\right)+2t+\left(\tfrac23+t\right)=4t$, $V=\frac{|4t|}{6}=\frac{2|t|}{3}$ ✓.</li>
</ol>
<p class="result">Resultado: a) $x+z-2=0$; b) $\sqrt2$ u²; c) $D\left(4,\frac23,4\right)$ y $D\left(-2,\frac23,-2\right)$.</p></details></div>

<h3>Gestión del tiempo</h3>
<ul>
<li>Un ejercicio de geometría de 2,5 puntos debería llevarte unos <b>20–25 minutos</b>. Si te atascas en un apartado, deja el hueco y sigue: los apartados suelen ser parcialmente independientes, y a veces puedes usar un resultado que no has obtenido («si el plano fuera…»).</li>
<li>No repitas cálculos: un producto vectorial o un producto mixto con parámetro sirve para varios apartados.</li>
<li>Reserva 2 minutos al final para la checklist.</li>
</ul>
<div class="box tip"><b>En la PAU de Madrid</b>Suele haber uno o dos ejercicios de geometría entre los que puedes elegir. Si dudas, elige el que tenga más apartados «de receta» (plano por tres puntos, distancia, simétrico, volumen): son puntos seguros. Escribe limpio, con los datos en un recuadro, y termina cada apartado con una frase de conclusión.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Te piden el plano que contiene a $r$ y es perpendicular a $\pi$. ¿Qué dos vectores usas?</p><details><summary>Ver solución</summary><p>El director de $r$ y el normal de $\pi$; normal del plano buscado: $\vec v_r\times\vec n_\pi$.</p></details></div>
<div class="q"><p>2. ¿Qué método usas para decidir si dos rectas en paramétricas se cortan o se cruzan?</p><details><summary>Ver solución</summary><p>Si los directores no son proporcionales, el producto mixto $[\vec u,\vec v,\overrightarrow{PQ}]$: 0 ⇒ se cortan; $\neq0$ ⇒ se cruzan.</p></details></div>
<div class="q"><p>3. Has obtenido $|2t-1|=5$. ¿Cuántas soluciones hay y cuáles?</p><details><summary>Ver solución</summary><p>Dos: $2t-1=5$ ⇒ $t=3$; $2t-1=-5$ ⇒ $t=-2$.</p></details></div>
<div class="q"><p>4. ¿Cómo compruebas rápidamente que $\vec u\times\vec v$ está bien calculado?</p><details><summary>Ver solución</summary><p>Haciendo su producto escalar con $\vec u$ y con $\vec v$: ambos deben ser 0.</p></details></div>
</div>
`
});
