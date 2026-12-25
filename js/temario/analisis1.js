/* Temario · Análisis I (funciones, límites, continuidad, derivadas, derivabilidad, teoremas)
   Común a Matemáticas II y Matemáticas Aplicadas a las CCSS II. */

TOPIC({
  id: 'funciones',
  title: 'Repaso de funciones',
  sub: 'Dominio, recorrido, funciones a trozos y con valor absoluto, composición, inversa, simetrías y las funciones elementales que necesitas dominar',
  html: R`
<p>Casi todos los ejercicios de Análisis de la PAU empiezan igual: «estudia el dominio», «escribe la función a trozos», «calcula los puntos de corte»... Si esta base falla, fallan los límites, las derivadas y las integrales. En este tema repasamos todo lo que se da por sabido en 2º de Bachillerato, con el enfoque de examen: <b>cómo se calcula</b> y <b>dónde están las trampas</b>.</p>

<div class="box def"><b>Función real de variable real</b>Una función $f:D\subseteq\mathbb{R}\to\mathbb{R}$ asigna a cada $x$ de un conjunto $D$ <b>un único</b> valor $f(x)$. El conjunto $D$ es el <b>dominio</b> $\text{Dom}(f)$ y el conjunto de valores que toma la función es el <b>recorrido</b> o imagen $\text{Im}(f)$.</div>

<h3>Dominio: receta según el tipo de función</h3>
<p>El dominio son los $x$ para los que la expresión «tiene sentido». Solo hay unas pocas operaciones problemáticas, así que basta con buscarlas:</p>
<div class="tw"><table class="t"><tr><th>Tipo</th><th>Ejemplo</th><th>Condición</th><th>Dominio del ejemplo</th></tr>
<tr><td>Polinómica</td><td>$x^3-2x+1$</td><td>Ninguna</td><td>$\mathbb{R}$</td></tr>
<tr><td>Racional</td><td>$\dfrac{x+1}{x^2-4}$</td><td>Denominador $\neq0$</td><td>$\mathbb{R}\setminus\{-2,2\}$</td></tr>
<tr><td>Irracional de índice par</td><td>$\sqrt{6-2x}$</td><td>Radicando $\ge0$</td><td>$(-\infty,3]$</td></tr>
<tr><td>Irracional de índice impar</td><td>$\sqrt[3]{x-5}$</td><td>Ninguna (la del radicando)</td><td>$\mathbb{R}$</td></tr>
<tr><td>Exponencial</td><td>$e^{1/x}$</td><td>La del exponente</td><td>$\mathbb{R}\setminus\{0\}$</td></tr>
<tr><td>Logarítmica</td><td>$\ln(x^2-5x+6)$</td><td>Argumento $\gt0$ (estricto)</td><td>$(-\infty,2)\cup(3,+\infty)$</td></tr>
<tr><td>Trigonométrica</td><td>$\tan x$</td><td>$\cos x\neq0$</td><td>$\mathbb{R}\setminus\{\frac{\pi}{2}+k\pi\}$</td></tr>
</table></div>
<p>Cuando hay varias operaciones a la vez se imponen <b>todas</b> las condiciones y se intersecan. Las inecuaciones se resuelven con una <b>tabla de signos</b>: se factoriza, se marcan las raíces en la recta y se estudia el signo en cada intervalo.</p>
<div class="box warn"><b>Cuidado con las desigualdades</b>Raíz de índice par: $\ge0$ (el 0 sí vale). Logaritmo: $\gt0$ (el 0 no vale). Si hay una raíz en el denominador, $\sqrt{g(x)}$ abajo exige $g(x)\gt0$ estricto. Y nunca simplifiques antes de calcular el dominio: $\frac{x^2-1}{x-1}$ no está definida en $x=1$ aunque «se parezca» a $x+1$.</div>

<div class="worked"><div class="wt">Ejemplo resuelto · dominio con raíz y cociente</div>
<p>Calcula el dominio de $f(x)=\sqrt{\dfrac{x+1}{x-2}}$ y de $g(x)=\dfrac{\ln(4-x)}{x^2-9}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li><b>Condición de $f$:</b> $\frac{x+1}{x-2}\ge0$ con $x\neq2$. Las raíces de numerador y denominador son $-1$ y $2$.</li>
<li><b>Tabla de signos:</b> en $(-\infty,-1)$ ambos factores negativos → cociente $+$; en $(-1,2)$ numerador $+$, denominador $-$ → $-$; en $(2,+\infty)$ ambos $+$ → $+$. En $x=-1$ el cociente vale $0$ (sirve); en $x=2$ no existe.</li>
<li>$\text{Dom}(f)=(-\infty,-1]\cup(2,+\infty)$.</li>
<li><b>Condiciones de $g$:</b> logaritmo: $4-x\gt0\iff x\lt4$. Denominador: $x^2-9\neq0\iff x\neq\pm3$.</li>
<li>Intersecando: $\text{Dom}(g)=(-\infty,4)\setminus\{-3,3\}$.</li></ol>
<p class="result">Resultado: $\text{Dom}(f)=(-\infty,-1]\cup(2,+\infty)$; $\ \text{Dom}(g)=(-\infty,-3)\cup(-3,3)\cup(3,4)$.</p></details></div>

<h3>Recorrido</h3>
<p>El recorrido es más difícil que el dominio porque no hay una receta única. Tres estrategias:</p>
<ol><li><b>Despejar $x$</b> en $y=f(x)$: los $y$ para los que se puede despejar forman el recorrido. Ejemplo: $y=\frac{2x+1}{x-3}\Rightarrow x=\frac{3y+1}{y-2}$, luego $\text{Im}(f)=\mathbb{R}\setminus\{2\}$.</li>
<li><b>Completar cuadrados</b> en cuadráticas: $x^2-4x+5=(x-2)^2+1\ge1$, así que el recorrido es $[1,+\infty)$.</li>
<li><b>Estudio completo</b> (monotonía, extremos, límites): es el método general y se aplica tras el tema de aplicaciones de la derivada. Por ejemplo, $e^x\gt0$ y toma todos los positivos: $\text{Im}=(0,+\infty)$.</li></ol>

<h3>Funciones a trozos y con valor absoluto</h3>
<div class="box def"><b>Valor absoluto</b>$$|u|=\begin{cases}u & \text{si } u\ge0\\ -u & \text{si } u\lt0\end{cases}$$ Geométricamente, $|a-b|$ es la distancia entre $a$ y $b$. La gráfica de $|f(x)|$ se obtiene reflejando hacia arriba las partes de la gráfica de $f$ que quedan por debajo del eje $OX$.</div>
<p><b>Método para reescribir una función con valor absoluto a trozos:</b></p>
<ol><li>Iguala a cero lo que hay dentro de cada valor absoluto y halla las raíces.</li>
<li>Esas raíces dividen la recta en intervalos; estudia el signo de cada expresión interior en cada intervalo.</li>
<li>Donde el interior es positivo, quita las barras; donde es negativo, cambia el signo de todo el interior.</li>
<li>Simplifica cada trozo y decide a qué trozo asignas los puntos frontera (en el valor absoluto da igual: la función es continua).</li></ol>

<div class="worked"><div class="wt">Ejemplo resuelto · valor absoluto a trozos</div>
<p>Escribe a trozos $f(x)=|x^2-4|$ y $g(x)=|x-1|+|x+2|$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li><b>$f$:</b> $x^2-4=0\iff x=\pm2$. El interior es positivo fuera de $[-2,2]$ y negativo dentro.</li>
<li>$f(x)=\begin{cases}x^2-4 & x\le-2\\ 4-x^2 & -2\lt x\lt2\\ x^2-4 & x\ge2\end{cases}$</li>
<li><b>$g$:</b> raíces $x=1$ y $x=-2$. Tres intervalos.</li>
<li>Si $x\lt-2$: ambos interiores negativos: $-(x-1)-(x+2)=-2x-1$.</li>
<li>Si $-2\le x\lt1$: $x-1\lt0$, $x+2\ge0$: $-(x-1)+(x+2)=3$.</li>
<li>Si $x\ge1$: ambos positivos: $(x-1)+(x+2)=2x+1$.</li>
<li><b>Comprobación</b> en las fronteras: en $x=-2$: $-2(-2)-1=3$ ✓; en $x=1$: $2+1=3$ ✓ (los trozos empalman).</li></ol>
<p class="result">Resultado: $g(x)=\begin{cases}-2x-1 & x\lt-2\\ 3 & -2\le x\lt1\\ 2x+1 & x\ge1\end{cases}$ (una «bañera» con fondo plano en $y=3$).</p></details></div>

<div class="box tip"><b>Truco</b>Comprueba siempre que los trozos de un valor absoluto coinciden en los puntos frontera: si no coinciden, te has equivocado de signo en algún trozo.</div>

<h3>Composición y función inversa</h3>
<div class="box def"><b>Composición</b>$(g\circ f)(x)=g\big(f(x)\big)$: primero se aplica $f$ y al resultado se le aplica $g$. Su dominio son los $x\in\text{Dom}(f)$ tales que $f(x)\in\text{Dom}(g)$. En general $g\circ f\neq f\circ g$.</div>
<div class="box ex"><b>Ejemplo</b>$f(x)=x^2+1$, $g(x)=\sqrt{x-1}$. Entonces $(f\circ g)(x)=(\sqrt{x-1})^2+1=x$, pero solo para $x\ge1$; y $(g\circ f)(x)=\sqrt{x^2+1-1}=\sqrt{x^2}=|x|$ para todo $x$. ¡Ojo: $\sqrt{x^2}=|x|$, no $x$!</div>
<div class="box def"><b>Función inversa</b>Si $f$ es <b>inyectiva</b> (cada valor se alcanza una sola vez), existe $f^{-1}$ con $f^{-1}(f(x))=x$ y $f(f^{-1}(y))=y$. Se cumple $\text{Dom}(f^{-1})=\text{Im}(f)$ y las gráficas de $f$ y $f^{-1}$ son <b>simétricas respecto de la recta $y=x$</b>.</div>
<p><b>Método:</b> (1) escribe $y=f(x)$; (2) despeja $x$ en función de $y$; (3) intercambia los nombres de las variables; (4) comprueba con un valor.</p>

<div class="worked"><div class="wt">Ejemplo resuelto · inversa</div>
<p>Halla la inversa de $f(x)=\dfrac{2x+1}{x-3}$ y de $h(x)=e^{2x-1}+3$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li><b>$f$:</b> $y(x-3)=2x+1\Rightarrow yx-3y=2x+1\Rightarrow x(y-2)=3y+1\Rightarrow x=\frac{3y+1}{y-2}$.</li>
<li>Intercambiando: $f^{-1}(x)=\frac{3x+1}{x-2}$. Comprobación: $f(0)=-\frac13$ y $f^{-1}(-\frac13)=\frac{-1+1}{-\frac13-2}=0$ ✓.</li>
<li><b>$h$:</b> $y-3=e^{2x-1}\Rightarrow\ln(y-3)=2x-1\Rightarrow x=\frac{1+\ln(y-3)}{2}$ (requiere $y\gt3$).</li>
<li>$h^{-1}(x)=\frac{1+\ln(x-3)}{2}$, con dominio $(3,+\infty)=\text{Im}(h)$.</li></ol>
<p class="result">Resultado: $f^{-1}(x)=\dfrac{3x+1}{x-2}$, $\ h^{-1}(x)=\dfrac{1+\ln(x-3)}{2}$.</p></details></div>

<h3>Simetrías</h3>
<ul><li><b>Par</b> (simétrica respecto del eje $OY$): $f(-x)=f(x)$ para todo $x$ del dominio. Ejemplos: $x^2$, $\cos x$, $|x|$, $\frac{x^2}{x^2+1}$.</li>
<li><b>Impar</b> (simétrica respecto del origen): $f(-x)=-f(x)$. Ejemplos: $x^3-x$, $\sin x$, $\frac{1}{x}$, $\tan x$.</li></ul>
<p>Para comprobarlo se calcula $f(-x)$ y se compara. El dominio tiene que ser simétrico: $\sqrt{x}$ no es par ni impar. Una función puede no ser ni par ni impar (p. ej. $x^2+x$). Utilidad: si $f$ es par o impar solo hay que estudiarla para $x\ge0$, y en integrales simétricas $\int_{-a}^{a}f=0$ si $f$ es impar.</p>

<div data-w="mueve"></div>

<h3>Funciones elementales y sus gráficas</h3>
<div class="tw"><table class="t"><tr><th>Función</th><th>Gráfica y propiedades clave</th></tr>
<tr><td>Recta $y=mx+n$</td><td>Pendiente $m$, ordenada en el origen $n$.</td></tr>
<tr><td>Parábola $y=ax^2+bx+c$</td><td>Vértice en $x_v=-\frac{b}{2a}$; hacia arriba si $a\gt0$, hacia abajo si $a\lt0$.</td></tr>
<tr><td>Hipérbola $y=\frac{k}{x-a}+b$</td><td>Asíntotas $x=a$ e $y=b$.</td></tr>
<tr><td>$y=\sqrt{x}$</td><td>Media parábola tumbada, dominio $[0,+\infty)$, creciente.</td></tr>
<tr><td>$y=a^x$ ($a\gt1$)</td><td>Pasa por $(0,1)$, siempre positiva, creciente, asíntota $y=0$ por la izquierda. Si $0\lt a\lt1$ es decreciente.</td></tr>
<tr><td>$y=\log_a x$ ($a\gt1$)</td><td>Pasa por $(1,0)$, dominio $(0,+\infty)$, creciente, asíntota vertical $x=0$. Inversa de $a^x$.</td></tr>
<tr><td>$y=\sin x$, $y=\cos x$</td><td>Periodo $2\pi$, recorrido $[-1,1]$. $\sin$ es impar, $\cos$ es par.</td></tr>
<tr><td>$y=\tan x$</td><td>Periodo $\pi$, asíntotas verticales en $x=\frac\pi2+k\pi$, recorrido $\mathbb{R}$.</td></tr>
</table></div>
<p><i>Nota: las funciones trigonométricas aparecen sobre todo en Matemáticas II; en CCSS II casi todo son polinómicas, racionales, irracionales, exponenciales y logarítmicas.</i></p>
<p><b>Transformaciones:</b> $f(x)+k$ sube $k$; $f(x-k)$ desplaza $k$ a la derecha; $-f(x)$ refleja respecto de $OX$; $f(-x)$ refleja respecto de $OY$; $k\,f(x)$ estira verticalmente.</p>

<h3>Exponenciales y logaritmos útiles en la PAU</h3>
<div class="tw"><table class="t"><tr><th>Exponenciales</th><th>Logaritmos ($a\gt0,\ a\neq1$)</th></tr>
<tr><td>$a^x a^y=a^{x+y}$</td><td>$\log_a(xy)=\log_a x+\log_a y$</td></tr>
<tr><td>$\dfrac{a^x}{a^y}=a^{x-y}$</td><td>$\log_a\dfrac{x}{y}=\log_a x-\log_a y$</td></tr>
<tr><td>$(a^x)^y=a^{xy}$</td><td>$\log_a x^n=n\log_a x$</td></tr>
<tr><td>$a^0=1$, $a^{-x}=\frac{1}{a^x}$</td><td>$\log_a 1=0$, $\log_a a=1$</td></tr>
<tr><td>$e^{\ln x}=x$ ($x\gt0$)</td><td>$\ln e^x=x$; cambio de base $\log_a x=\dfrac{\ln x}{\ln a}$</td></tr>
</table></div>
<div class="box warn"><b>Errores típicos</b>$\ln(x+y)\neq\ln x+\ln y$; $\ (\ln x)^2\neq\ln x^2=2\ln x$; $\ e^{x+y}\neq e^x+e^y$; $\ \ln x\gt0\iff x\gt1$ (no $x\gt0$). Al resolver ecuaciones logarítmicas, <b>comprueba</b> las soluciones en la ecuación original: alguna puede salirse del dominio.</div>

<div class="worked"><div class="wt">Ejemplo resuelto · ecuaciones exponenciales y logarítmicas</div>
<p>Resuelve (a) $2^{x+1}+2^{x}=12$; (b) $\log x+\log(x-3)=1$ (logaritmo decimal).</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li><b>(a)</b> Sacamos factor común $2^x$: $2^x(2+1)=12\Rightarrow 2^x=4\Rightarrow x=2$.</li>
<li><b>(b)</b> Propiedad del producto: $\log[x(x-3)]=1=\log 10\Rightarrow x^2-3x-10=0$.</li>
<li>Soluciones: $x=\frac{3\pm\sqrt{9+40}}{2}=\frac{3\pm7}{2}$, es decir $x=5$ o $x=-2$.</li>
<li><b>Comprobación:</b> $x=-2$ no vale ($\log(-2)$ no existe). $x=5$: $\log5+\log2=\log10=1$ ✓.</li></ol>
<p class="result">Resultado: (a) $x=2$; (b) $x=5$.</p></details></div>

<div class="box tip"><b>En la PAU de Madrid</b>Este tema no suele preguntarse aislado, pero aparece en todos los ejercicios de Análisis: el dominio es el primer paso del estudio de una función, el valor absoluto hay que pasarlo a trozos antes de estudiar continuidad o derivabilidad, y las propiedades de los logaritmos permiten simplificar antes de derivar. Un error aquí arrastra todo el ejercicio.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>¿Cuál es el dominio de $f(x)=\dfrac{1}{\sqrt{9-x^2}}$?</p><details><summary>Ver solución</summary><p>La raíz está en el denominador: $9-x^2\gt0$ (estricto) $\iff -3\lt x\lt3$. Dominio $(-3,3)$.</p></details></div>
<div class="q"><p>Escribe a trozos $f(x)=x|x-2|$.</p><details><summary>Ver solución</summary><p>Si $x\ge2$: $x(x-2)=x^2-2x$. Si $x\lt2$: $x(2-x)=2x-x^2$. Ambos trozos valen $0$ en $x=2$.</p></details></div>
<div class="q"><p>¿Es par, impar o ninguna $f(x)=\dfrac{x}{x^2+1}$?</p><details><summary>Ver solución</summary><p>$f(-x)=\frac{-x}{x^2+1}=-f(x)$: es impar (simétrica respecto del origen).</p></details></div>
<div class="q"><p>Halla la inversa de $f(x)=\ln(x+2)-1$ y su dominio.</p><details><summary>Ver solución</summary><p>$y+1=\ln(x+2)\Rightarrow x=e^{y+1}-2$. Luego $f^{-1}(x)=e^{x+1}-2$, definida en todo $\mathbb{R}$ (que es el recorrido de $f$).</p></details></div>
<div class="q"><p>Simplifica $\ln\dfrac{e^3\sqrt{x}}{x^2}$.</p><details><summary>Ver solución</summary><p>$3+\frac12\ln x-2\ln x=3-\frac32\ln x$ (para $x\gt0$).</p></details></div>
</div>
`
});

TOPIC({
  id: 'limites',
  title: 'Límites de funciones',
  sub: 'Límites laterales y en el infinito, aritmética con infinitos, todas las indeterminaciones con su técnica, L\'Hôpital y límites con parámetros',
  html: R`
<p>El límite es la herramienta que permite estudiar qué hace una función <b>cerca</b> de un punto o cuando $x$ se hace muy grande, aunque en ese punto la función no esté definida. Con límites se definen la continuidad, la derivada, las asíntotas y la integral: es el corazón del Análisis.</p>

<h3>Idea intuitiva y límites laterales</h3>
<div class="box def"><b>Límite en un punto</b>$\displaystyle\lim_{x\to a}f(x)=L$ significa que $f(x)$ se acerca tanto como queramos a $L$ cuando $x$ se acerca suficientemente a $a$ (con $x\neq a$). <b>Lo que valga $f(a)$ no importa</b>: puede ni existir.</div>
<p>Podemos acercarnos a $a$ por la izquierda ($x\to a^-$, valores menores que $a$) o por la derecha ($x\to a^+$). Son los <b>límites laterales</b>.</p>
<div class="box def"><b>Existencia del límite</b>$$\lim_{x\to a}f(x)=L\iff\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L$$ Si los laterales son distintos (o alguno no existe), el límite <b>no existe</b>.</div>
<div class="box ex"><b>Ejemplo</b>$f(x)=\frac{|x|}{x}$ vale $-1$ si $x\lt0$ y $1$ si $x\gt0$. Así, $\lim_{x\to0^-}f=-1$ y $\lim_{x\to0^+}f=1$: no existe $\lim_{x\to0}f(x)$.</div>
<p>Los laterales son imprescindibles en: funciones a trozos (en los puntos de unión), funciones con valor absoluto, cocientes del tipo $\frac{k}{0}$ y extremos del dominio (por ejemplo $\sqrt{x}$ en $0$ solo admite límite por la derecha).</p>
<div data-w="limite"></div>

<h3>Límites en el infinito y álgebra de límites</h3>
<p>$\lim_{x\to+\infty}f(x)=L$ significa que $f(x)$ se acerca a $L$ cuando $x$ crece sin parar (asíntota horizontal $y=L$). $\lim_{x\to a}f(x)=+\infty$ significa que $f(x)$ crece sin límite cerca de $a$ (asíntota vertical $x=a$).</p>
<p><b>Álgebra de límites:</b> si $\lim f=L$ y $\lim g=M$ (finitos), entonces $\lim(f\pm g)=L\pm M$, $\lim(f\cdot g)=LM$, $\lim\frac fg=\frac LM$ (si $M\neq0$), $\lim f^g=L^M$ (si $L\gt0$). En la práctica: <b>primero se sustituye</b>; solo si sale una indeterminación hay que hacer algo más.</p>
<div class="tw"><table class="t"><tr><th>Operación</th><th>Resultado</th><th>Operación</th><th>Resultado</th></tr>
<tr><td>$\infty+\infty$</td><td>$\infty$</td><td>$k\pm\infty$</td><td>$\pm\infty$</td></tr>
<tr><td>$\infty\cdot\infty$</td><td>$\infty$</td><td>$k\cdot\infty$ ($k\neq0$)</td><td>$\pm\infty$ (regla de signos)</td></tr>
<tr><td>$\frac{k}{\infty}$</td><td>$0$</td><td>$\frac{\infty}{k}$</td><td>$\pm\infty$</td></tr>
<tr><td>$\frac{k}{0}$ ($k\neq0$)</td><td>$\pm\infty$ (laterales)</td><td>$\frac{0}{\infty}$</td><td>$0$</td></tr>
<tr><td>$k^{+\infty}$, $k\gt1$</td><td>$+\infty$</td><td>$k^{+\infty}$, $0\le k\lt1$</td><td>$0$</td></tr>
<tr><td>$k^{-\infty}$, $k\gt1$</td><td>$0$</td><td>$\infty^{k}$, $k\gt0$ / $k\lt0$</td><td>$\infty$ / $0$</td></tr>
</table></div>
<p>Las <b>siete indeterminaciones</b> son: $\frac00,\ \frac\infty\infty,\ \infty-\infty,\ 0\cdot\infty,\ 1^\infty,\ 0^0,\ \infty^0$. «Indeterminado» no significa que el límite no exista: significa que hay que trabajar más para saber cuánto vale.</p>
<div class="box warn"><b>Ojo</b>$\frac{k}{0}$ con $k\neq0$ <b>no</b> es indeterminación: el resultado es infinito y solo falta decidir el signo con los laterales. Y $1^\infty$ <b>sí</b> lo es: $1^\infty\neq1$.</div>

<h3>Indeterminaciones cociente: $\frac{k}{0}$, $\frac00$ y $\frac\infty\infty$</h3>
<p><b>$\frac{k}{0}$ → estudia los laterales.</b> Mira el signo del denominador a cada lado del punto.</p>
<div class="box ex"><b>Ejemplo $\frac{k}{0}$</b>$\lim_{x\to2}\frac{x+1}{x-2}$: sustituyendo, $\frac30$. Por la izquierda $x-2\to0^-$: $\frac{3}{0^-}=-\infty$. Por la derecha: $\frac{3}{0^+}=+\infty$. El límite no existe (hay una asíntota vertical $x=2$). En cambio, $\lim_{x\to2}\frac{1}{(x-2)^2}=+\infty$ porque el denominador es positivo a ambos lados.</div>
<p><b>$\frac00$ con polinomios → factoriza (Ruffini) y simplifica.</b> Si numerador y denominador se anulan en $a$, ambos son divisibles por $(x-a)$.</p>
<div class="box ex"><b>Ejemplo $\frac00$ (factorización)</b>$$\lim_{x\to1}\frac{x^3-1}{x^2-1}=\lim_{x\to1}\frac{(x-1)(x^2+x+1)}{(x-1)(x+1)}=\lim_{x\to1}\frac{x^2+x+1}{x+1}=\frac32$$</div>
<p><b>$\frac00$ con raíces → multiplica y divide por el conjugado.</b> Usa $(\sqrt A-B)(\sqrt A+B)=A-B^2$.</p>
<div class="box ex"><b>Ejemplo $\frac00$ (conjugado)</b>$$\lim_{x\to0}\frac{\sqrt{x+4}-2}{x}=\lim_{x\to0}\frac{(x+4)-4}{x(\sqrt{x+4}+2)}=\lim_{x\to0}\frac{1}{\sqrt{x+4}+2}=\frac14$$</div>
<p><b>$\frac\infty\infty$ → compara grados u órdenes de infinito.</b> Para cocientes de polinomios cuando $x\to\pm\infty$:</p>
<ul><li>grado numerador $\gt$ grado denominador → $\pm\infty$ (signo según coeficientes principales y el signo de $x$);</li>
<li>grados iguales → cociente de coeficientes principales: $\lim_{x\to\infty}\frac{3x^2-x}{5x^2+2}=\frac35$;</li>
<li>grado numerador $\lt$ grado denominador → $0$: $\lim_{x\to\infty}\frac{2x+1}{x^2+3}=0$.</li></ul>
<p>Con raíces, el «grado» de $\sqrt{x^n}$ es $\frac n2$. Cuando $x\to-\infty$ cuidado: $\sqrt{x^2}=|x|=-x$.</p>
<div class="box ex"><b>Ejemplo con raíz y $x\to-\infty$</b>$\lim_{x\to+\infty}\frac{\sqrt{4x^2+1}}{x+3}=\frac21=2$, pero $\lim_{x\to-\infty}\frac{\sqrt{4x^2+1}}{x+3}=-2$, porque para $x$ negativo $\sqrt{4x^2}=2|x|=-2x$ (el numerador es positivo y el denominador negativo).</div>
<div class="box def"><b>Órdenes de infinito (cuando $x\to+\infty$)</b>$$\ln x\ \ll\ x^p\ (p\gt0)\ \ll\ a^x\ (a\gt1)$$ La de la derecha «gana»: $\lim\frac{\ln x}{x}=0$, $\lim\frac{x^{10}}{e^x}=0$, $\lim\frac{e^x}{x^3}=+\infty$. Entre potencias gana la de mayor exponente y entre exponenciales la de mayor base.</div>

<h3>Indeterminaciones $\infty-\infty$ y $0\cdot\infty$</h3>
<p><b>$\infty-\infty$ con fracciones → común denominador.</b> <b>Con raíces → conjugado.</b> El objetivo es transformarlo en un cociente.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · $\infty-\infty$</div>
<p>Calcula (a) $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+3x}-x\right)$; (b) $\displaystyle\lim_{x\to1}\left(\frac{1}{x-1}-\frac{2}{x^2-1}\right)$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li><b>(a)</b> Sustituyendo, $\infty-\infty$. Multiplicamos y dividimos por el conjugado: $\frac{(x^2+3x)-x^2}{\sqrt{x^2+3x}+x}=\frac{3x}{\sqrt{x^2+3x}+x}$.</li>
<li>Ahora es $\frac\infty\infty$ con «grado» 1 arriba y abajo. Dividiendo entre $x$: $\frac{3}{\sqrt{1+3/x}+1}\to\frac{3}{2}$.</li>
<li><b>(b)</b> Común denominador $x^2-1=(x-1)(x+1)$: $\frac{(x+1)-2}{(x-1)(x+1)}=\frac{x-1}{(x-1)(x+1)}=\frac{1}{x+1}$.</li>
<li>Sustituyendo $x=1$: $\frac12$.</li></ol>
<p class="result">Resultado: (a) $\frac32$; (b) $\frac12$.</p></details></div>
<p><b>$0\cdot\infty$ → reescríbelo como cociente</b> ($f\cdot g=\frac{f}{1/g}$) para obtener $\frac00$ o $\frac\infty\infty$ y aplicar L'Hôpital.</p>
<div class="box ex"><b>Ejemplo $0\cdot\infty$</b>$$\lim_{x\to0^+}x\ln x=\lim_{x\to0^+}\frac{\ln x}{1/x}\overset{L'H}{=}\lim_{x\to0^+}\frac{1/x}{-1/x^2}=\lim_{x\to0^+}(-x)=0$$</div>

<h3>Indeterminaciones potenciales: $1^\infty$, $0^0$, $\infty^0$</h3>
<div class="box def"><b>Fórmula del número $e$ para $1^\infty$</b>Si $\lim f(x)=1$ y $\lim g(x)=\infty$, entonces $$\lim f(x)^{g(x)}=e^{\lim g(x)\,[f(x)-1]}$$ Viene de $\lim_{t\to\infty}\left(1+\frac1t\right)^t=e$.</div>
<div class="worked"><div class="wt">Ejemplo resuelto · $1^\infty$</div>
<p>Calcula (a) $\displaystyle\lim_{x\to+\infty}\left(\frac{x+3}{x-1}\right)^{2x}$; (b) $\displaystyle\lim_{x\to0}(1+3x)^{1/x}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li><b>(a)</b> La base tiende a $1$ y el exponente a $\infty$: $1^\infty$.</li>
<li>$f-1=\frac{x+3}{x-1}-1=\frac{x+3-x+1}{x-1}=\frac{4}{x-1}$.</li>
<li>$\lim g(f-1)=\lim_{x\to\infty}2x\cdot\frac{4}{x-1}=\lim\frac{8x}{x-1}=8$.</li>
<li>El límite vale $e^8$.</li>
<li><b>(b)</b> $1^\infty$; $f-1=3x$, $g(f-1)=\frac1x\cdot3x=3$. El límite vale $e^3$.</li></ol>
<p class="result">Resultado: (a) $e^8$; (b) $e^3$.</p></details></div>
<p><b>$0^0$ y $\infty^0$ → toma logaritmos.</b> Si $L=\lim f^g$, entonces $\ln L=\lim g\ln f$, que es un $0\cdot\infty$. Al final $L=e^{\ln L}$. (Este método también sirve para $1^\infty$.)</p>
<div class="box ex"><b>Ejemplos $0^0$ e $\infty^0$</b>$\lim_{x\to0^+}x^x$: $\ln L=\lim_{x\to0^+}x\ln x=0$ (calculado arriba), luego $L=e^0=1$.<br>$\lim_{x\to+\infty}x^{1/x}$: $\ln L=\lim\frac{\ln x}{x}=0$ (órdenes de infinito), luego $L=1$.</div>

<h3>Regla de L'Hôpital</h3>
<div class="box def"><b>Regla de L'Hôpital</b>Sean $f$ y $g$ derivables cerca de $a$ (salvo quizá en $a$) con $g'(x)\neq0$. Si $\lim_{x\to a}\frac{f(x)}{g(x)}$ es $\frac00$ o $\frac{\infty}{\infty}$ y existe $\lim_{x\to a}\frac{f'(x)}{g'(x)}$, entonces $$\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}$$ Vale también para $x\to\pm\infty$ y para límites laterales.</div>
<p><b>Cómo se aplica:</b> (1) comprueba que hay $\frac00$ o $\frac\infty\infty$; (2) deriva numerador y denominador <b>por separado</b>; (3) vuelve a sustituir; (4) si sigue indeterminado, repite. Las demás indeterminaciones se transforman antes en cociente.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · L'Hôpital repetido</div>
<p>Calcula (a) $\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}$; (b) $\displaystyle\lim_{x\to0}\frac{x-\sin x}{x^3}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li><b>(a)</b> $\frac{1-1-0}{0}=\frac00$. L'Hôpital: $\lim\frac{e^x-1}{2x}$, de nuevo $\frac00$.</li>
<li>Otra vez: $\lim\frac{e^x}{2}=\frac12$.</li>
<li><b>(b)</b> $\frac00$. L'Hôpital: $\lim\frac{1-\cos x}{3x^2}$ → $\frac00$.</li>
<li>Otra vez: $\lim\frac{\sin x}{6x}$ → $\frac00$. Otra vez: $\lim\frac{\cos x}{6}=\frac16$.</li></ol>
<p class="result">Resultado: (a) $\frac12$; (b) $\frac16$.</p></details></div>
<div class="box warn"><b>Errores típicos con L'Hôpital</b><ul><li>Derivar el cociente con la regla del cociente: ¡no! Se deriva arriba y abajo por separado.</li>
<li>Aplicarlo sin indeterminación: $\lim_{x\to0}\frac{x+1}{x+2}=\frac12$, pero «por L'Hôpital» saldría $1$, que es falso.</li>
<li>Concluir que el límite no existe porque no existe el de $\frac{f'}{g'}$: $\lim_{x\to\infty}\frac{x+\sin x}{x}=1$ (divide entre $x$), aunque $\frac{1+\cos x}{1}$ no tiene límite.</li>
<li>Olvidar escribir en el examen que la indeterminación es $\frac00$ antes de aplicarlo: los correctores lo piden.</li></ul></div>
<div class="box tip"><b>Truco</b>Antes de derivar, simplifica: saca factores que no tienden a $0$ ni a $\infty$ (por ejemplo $e^x\to1$ en $x\to0$) y sustitúyelos por su límite. Las derivadas se quedarán más cortas.</div>

<h3>Límites con parámetros</h3>
<p>Un tipo muy frecuente: «halla $a$ para que el límite valga 3». Método: calcula el límite <b>dejando el parámetro como letra</b>, iguala el resultado al valor pedido y resuelve. Si para que el límite sea finito hace falta una indeterminación $\frac00$, impón primero que el numerador se anule.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>(a) Halla $a$ para que $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+ax}-x\right)=3$. (b) Halla $a$ y $b$ para que $\displaystyle\lim_{x\to1}\frac{x^2+ax+b}{x-1}=3$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li><b>(a)</b> Conjugado: $\frac{ax}{\sqrt{x^2+ax}+x}$. Dividiendo entre $x$: $\frac{a}{\sqrt{1+a/x}+1}\to\frac{a}{2}$.</li>
<li>$\frac a2=3\Rightarrow a=6$.</li>
<li><b>(b)</b> El denominador tiende a $0$. Si el numerador no tendiera a $0$, el límite sería infinito. Por tanto, $1+a+b=0$.</li>
<li>Entonces $x=1$ es raíz del numerador y, por Ruffini, $x^2+ax+b=(x-1)(x+1+a)$.</li>
<li>El límite queda $\lim_{x\to1}(x+1+a)=2+a=3\Rightarrow a=1$, y $b=-1-a=-2$.</li>
<li><b>Comprobación:</b> $\frac{x^2+x-2}{x-1}=\frac{(x-1)(x+2)}{x-1}=x+2\to3$ ✓.</li></ol>
<p class="result">Resultado: (a) $a=6$; (b) $a=1$, $b=-2$.</p></details></div>

<div class="box tip"><b>En la PAU de Madrid</b>Los límites aparecen como apartado propio (1–1,5 puntos: «calcula los siguientes límites») o dentro de otros ejercicios (asíntotas, continuidad, parámetros). Se valora indicar el tipo de indeterminación, justificar la técnica y no perder signos en los laterales. En CCSS II predominan los cocientes de polinomios, las raíces y $1^\infty$; en Matemáticas II es habitual L'Hôpital con exponenciales, logaritmos y trigonométricas.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>Calcula $\displaystyle\lim_{x\to3}\frac{x^2-9}{x^2-5x+6}$.</p><details><summary>Ver solución</summary><p>$\frac00$. Factorizando: $\frac{(x-3)(x+3)}{(x-3)(x-2)}=\frac{x+3}{x-2}\to\frac61=6$.</p></details></div>
<div class="q"><p>Calcula $\displaystyle\lim_{x\to+\infty}\frac{x^2+\ln x}{e^x}$.</p><details><summary>Ver solución</summary><p>$\frac\infty\infty$. La exponencial es un infinito de orden superior a cualquier potencia y al logaritmo: el límite es $0$ (también por L'Hôpital dos veces).</p></details></div>
<div class="q"><p>Calcula $\displaystyle\lim_{x\to0}(\cos x)^{1/x^2}$ (Matemáticas II).</p><details><summary>Ver solución</summary><p>$1^\infty$: $e^{\lim\frac{\cos x-1}{x^2}}$. Por L'Hôpital, $\lim\frac{-\sin x}{2x}=-\frac12$. El límite es $e^{-1/2}=\frac{1}{\sqrt e}$.</p></details></div>
<div class="q"><p>Halla $a$ para que $\displaystyle\lim_{x\to+\infty}\left(\frac{x+a}{x-1}\right)^{x}=e^3$.</p><details><summary>Ver solución</summary><p>$1^\infty$: $f-1=\frac{a+1}{x-1}$, $\lim x\cdot\frac{a+1}{x-1}=a+1$. Luego $e^{a+1}=e^3\Rightarrow a=2$.</p></details></div>
<div class="q"><p>¿Por qué no se puede aplicar L'Hôpital a $\displaystyle\lim_{x\to0}\frac{\cos x}{x+1}$?</p><details><summary>Ver solución</summary><p>Porque no hay indeterminación: sustituyendo sale $\frac11=1$. Aplicar L'Hôpital daría $\frac{-\sin 0}{1}=0$, que es incorrecto.</p></details></div>
</div>
`
});

TOPIC({
  id: 'continuidad',
  title: 'Continuidad',
  sub: 'Las tres condiciones de continuidad, tipos de discontinuidad y cómo estudiar funciones a trozos, con parámetros y con valor absoluto',
  html: R`
<p>Intuitivamente, una función es continua si su gráfica se puede dibujar <b>sin levantar el lápiz</b>. Esta idea tan sencilla tiene consecuencias enormes: los teoremas de Bolzano y Weierstrass, la existencia de raíces, de máximos y mínimos... y es requisito previo para la derivabilidad. En la PAU, el ejercicio estrella es <b>estudiar la continuidad de una función a trozos con parámetros</b>.</p>

<h3>Continuidad en un punto: las tres condiciones</h3>
<div class="box def"><b>Definición</b>$f$ es continua en $x=a$ si se cumplen las tres condiciones:
<ol><li>Existe $f(a)$ (es decir, $a\in\text{Dom}(f)$).</li>
<li>Existe $\lim_{x\to a}f(x)$ (finito): los dos laterales existen y coinciden.</li>
<li>Son iguales: $\lim_{x\to a}f(x)=f(a)$.</li></ol></div>
<p>Si falla cualquiera de las tres, $f$ es <b>discontinua</b> en $a$. En el examen conviene escribir las tres condiciones explícitamente: es lo que se puntúa.</p>

<h3>Continuidad lateral y en un intervalo</h3>
<ul><li>$f$ es <b>continua por la izquierda</b> en $a$ si $\lim_{x\to a^-}f(x)=f(a)$, y <b>por la derecha</b> si $\lim_{x\to a^+}f(x)=f(a)$. Es continua en $a$ si lo es por ambos lados.</li>
<li>$f$ es continua en un intervalo abierto $(a,b)$ si lo es en todos sus puntos.</li>
<li>$f$ es continua en un intervalo cerrado $[a,b]$ si es continua en $(a,b)$, continua por la derecha en $a$ y por la izquierda en $b$. Esta es la hipótesis que piden Bolzano y Weierstrass.</li></ul>
<div class="box ex"><b>Ejemplo</b>$f(x)=\sqrt{x}$ es continua en $[0,+\infty)$: en $x=0$ solo se exige continuidad por la derecha, porque a la izquierda no hay dominio.</div>

<h3>Tipos de discontinuidad</h3>
<div class="tw"><table class="t"><tr><th>Tipo</th><th>Qué pasa con los límites</th><th>Cómo es la gráfica</th><th>Ejemplo</th></tr>
<tr><td><b>Evitable</b></td><td>Existe $\lim_{x\to a}f(x)=L$ finito, pero $f(a)$ no existe o $f(a)\neq L$</td><td>Un «agujero» en la curva (o un punto suelto fuera de ella)</td><td>$\frac{x^2-1}{x-1}$ en $x=1$</td></tr>
<tr><td><b>Salto finito</b></td><td>Laterales finitos pero distintos. Salto $=|L^+-L^-|$</td><td>La curva «salta» de un nivel a otro, como un escalón</td><td>$\frac{|x|}{x}$ en $x=0$ (salto 2)</td></tr>
<tr><td><b>Salto infinito (asintótica)</b></td><td>Algún lateral es $\pm\infty$</td><td>La curva se dispara junto a una asíntota vertical</td><td>$\frac1x$ en $x=0$</td></tr>
<tr><td><b>Esencial</b></td><td>Algún lateral no existe (ni finito ni infinito)</td><td>La curva oscila sin parar al acercarse</td><td>$\sin\frac1x$ en $x=0$ (Matemáticas II)</td></tr>
</table></div>
<p>La discontinuidad evitable se llama así porque se «arregla» redefiniendo $f(a)=L$. Las de salto (finito o infinito) y la esencial son <b>no evitables</b>: ningún valor de $f(a)$ las arregla. En la PAU basta con nombrar el tipo y justificarlo con los límites.</p>

<div class="worked"><div class="wt">Ejemplo resuelto · clasificar discontinuidades</div>
<p>Estudia la continuidad de $f(x)=\dfrac{x^2-1}{x^2-3x+2}$ y clasifica sus discontinuidades.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li><b>Dominio:</b> $x^2-3x+2=(x-1)(x-2)=0\iff x=1,\ x=2$. $f$ es racional, luego continua en $\mathbb{R}\setminus\{1,2\}$.</li>
<li><b>En $x=1$:</b> $f(1)$ no existe. $\lim_{x\to1}\frac{(x-1)(x+1)}{(x-1)(x-2)}=\lim_{x\to1}\frac{x+1}{x-2}=\frac{2}{-1}=-2$. Límite finito: <b>discontinuidad evitable</b> (agujero en $(1,-2)$).</li>
<li><b>En $x=2$:</b> $\lim_{x\to2}\frac{x+1}{x-2}=\frac30$. Laterales: $x\to2^-$: $\frac{3}{0^-}=-\infty$; $x\to2^+$: $\frac{3}{0^+}=+\infty$. <b>Salto infinito</b>: asíntota vertical $x=2$.</li></ol>
<p class="result">Resultado: continua en $\mathbb{R}\setminus\{1,2\}$; evitable en $x=1$ (se evitaría con $f(1)=-2$), de salto infinito en $x=2$.</p></details></div>

<h3>Continuidad de las funciones elementales</h3>
<p>Todas las funciones elementales son <b>continuas en su dominio</b>: polinomios (en todo $\mathbb{R}$), racionales (salvo donde se anula el denominador), raíces, exponenciales, logaritmos y trigonométricas. Además, la suma, el producto, el cociente (si el denominador no se anula) y la composición de funciones continuas son continuas.</p>
<div class="box tip"><b>Consecuencia práctica</b>Para estudiar la continuidad de una función a trozos, <b>no hace falta estudiar punto por punto</b>: cada trozo es continuo en su intervalo abierto si es una función elemental bien definida allí. Solo hay que estudiar (1) los puntos donde algún trozo no está definido y (2) los <b>puntos de unión</b> entre trozos.</div>

<h3>Funciones a trozos y con parámetros</h3>
<p><b>Receta:</b></p>
<ol><li>Estudia cada trozo en su intervalo abierto (¿se anula algún denominador?, ¿alguna raíz o logaritmo fuera de dominio dentro de ese intervalo?).</li>
<li>En cada punto de unión $x=a$: calcula $f(a)$ con el trozo que incluye el igual, el límite por la izquierda con el trozo de la izquierda y el de la derecha con el de la derecha.</li>
<li>Impón que coincidan: cada punto de unión da <b>una ecuación</b>. Con dos parámetros y dos puntos de unión sale un sistema.</li>
<li>Concluye: para qué valores es continua y, para los demás, qué tipo de discontinuidad hay.</li></ol>
<div data-w="repara"></div>

<div class="worked"><div class="wt">Ejemplo resuelto · un parámetro</div>
<p>Estudia, según los valores de $a$, la continuidad de $f(x)=\begin{cases}x^2-a & \text{si } x\lt2\\ ax+1 & \text{si } x\ge2\end{cases}$</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li><b>Trozos:</b> ambos son polinomios, continuos en $(-\infty,2)$ y $(2,+\infty)$ para cualquier $a$.</li>
<li><b>En $x=2$:</b> $f(2)=2a+1$; $\lim_{x\to2^-}(x^2-a)=4-a$; $\lim_{x\to2^+}(ax+1)=2a+1$.</li>
<li>Continuidad: $4-a=2a+1\iff 3a=3\iff a=1$.</li>
<li>Si $a=1$: los tres valores valen $3$ → continua en $x=2$.</li>
<li>Si $a\neq1$: laterales finitos y distintos → discontinuidad de salto finito, con salto $|(2a+1)-(4-a)|=|3a-3|$.</li></ol>
<p class="result">Resultado: si $a=1$, $f$ es continua en $\mathbb{R}$; si $a\neq1$, es continua en $\mathbb{R}\setminus\{2\}$ con salto finito en $x=2$.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU, dos parámetros</div>
<p>Halla $a$ y $b$ para que sea continua en $\mathbb{R}$: $f(x)=\begin{cases}2x+a & \text{si } x\lt0\\ x^2+b & \text{si } 0\le x\lt2\\ ax+1 & \text{si } x\ge2\end{cases}$</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li><b>Trozos:</b> los tres son polinomios, continuos en sus intervalos abiertos. Quedan $x=0$ y $x=2$.</li>
<li><b>En $x=0$:</b> $\lim_{x\to0^-}(2x+a)=a$; $\lim_{x\to0^+}(x^2+b)=b=f(0)$. Condición: $a=b$.</li>
<li><b>En $x=2$:</b> $\lim_{x\to2^-}(x^2+b)=4+b$; $\lim_{x\to2^+}(ax+1)=2a+1=f(2)$. Condición: $4+b=2a+1$.</li>
<li><b>Sistema:</b> sustituyendo $b=a$: $4+a=2a+1\Rightarrow a=3$, $b=3$.</li>
<li><b>Comprobación:</b> en $x=0$ ambos laterales valen $3$; en $x=2$, $4+3=7$ y $6+1=7$ ✓.</li></ol>
<p class="result">Resultado: $a=3$, $b=3$.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · parámetro con un límite indeterminado</div>
<p>Halla $k$ para que $f(x)=\begin{cases}\dfrac{e^x-1}{x} & \text{si } x\neq0\\ k & \text{si } x=0\end{cases}$ sea continua en $x=0$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li>Para $x\neq0$ es cociente de funciones continuas con denominador no nulo: continua.</li>
<li>$\lim_{x\to0}\frac{e^x-1}{x}$ es $\frac00$. Por L'Hôpital: $\lim_{x\to0}\frac{e^x}{1}=1$.</li>
<li>Continuidad: $f(0)=k=1$.</li></ol>
<p class="result">Resultado: $k=1$. Para $k\neq1$ habría una discontinuidad evitable.</p></details></div>

<h3>Funciones con valor absoluto</h3>
<p>El valor absoluto de una función continua es continuo: si $f$ es continua, $|f|$ también. Por eso $|x^2-4|$ o $|x-1|+|x+2|$ son continuas en todo $\mathbb{R}$. Donde sí hay que estudiar es cuando el valor absoluto aparece en un denominador o combinado con un cociente: se reescribe a trozos y se estudian los puntos frontera.</p>
<div class="box ex"><b>Ejemplo</b>$f(x)=\frac{|x-3|}{x-3}$: si $x\gt3$ vale $1$; si $x\lt3$ vale $-1$; en $x=3$ no existe. Laterales $-1$ y $1$: discontinuidad de salto finito (salto 2) en $x=3$.</div>
<div class="box warn"><b>Errores frecuentes</b><ul><li>Calcular solo los límites laterales y olvidar comprobar que coinciden con $f(a)$ (tercera condición).</li>
<li>Usar el trozo equivocado: el límite por la izquierda se calcula con el trozo de la izquierda, aunque el «$\le$» esté en el otro.</li>
<li>Olvidar estudiar dentro de cada trozo: en $\frac{1}{x-1}$ definido para $x\lt3$ hay una discontinuidad en $x=1$ además del punto de unión.</li>
<li>Decir «no es continua porque no existe $f(a)$» sin clasificar la discontinuidad cuando el enunciado lo pide.</li></ul></div>

<div class="box tip"><b>En la PAU de Madrid</b>La continuidad aparece casi siempre unida a la derivabilidad («estudia la continuidad y derivabilidad de...») o como paso previo a Bolzano. Se puntúa: estudiar los trozos, calcular los laterales y el valor en el punto, y concluir con frase. Si hay parámetros, termina discutiendo todos los casos.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>¿Qué tipo de discontinuidad tiene $f(x)=\dfrac{x^2-4}{x-2}$ en $x=2$?</p><details><summary>Ver solución</summary><p>Evitable: $f(2)$ no existe, pero $\lim_{x\to2}(x+2)=4$ es finito.</p></details></div>
<div class="q"><p>Halla $m$ para que $f(x)=\begin{cases}mx+2 & x\le1\\ x^2+m & x\gt1\end{cases}$ sea continua.</p><details><summary>Ver solución</summary><p>En $x=1$: $m+2=1+m$, que da $2=1$: imposible. No existe ningún $m$; siempre hay salto finito de valor $1$.</p></details></div>
<div class="q"><p>Estudia la continuidad de $f(x)=\ln(x^2-1)$.</p><details><summary>Ver solución</summary><p>Es continua en su dominio, $x^2-1\gt0\iff x\in(-\infty,-1)\cup(1,+\infty)$. En $[-1,1]$ no está definida.</p></details></div>
<div class="q"><p>¿Es continua $f(x)=|x^2-5x+4|$ en $x=1$?</p><details><summary>Ver solución</summary><p>Sí: es el valor absoluto de un polinomio, que es continuo, así que es continua en todo $\mathbb{R}$ (aunque en $x=1$ y $x=4$ tendrá puntos angulosos).</p></details></div>
</div>
`
});

TOPIC({
  id: 'derivadas',
  title: 'Derivadas: concepto y cálculo',
  sub: 'De la tasa de variación a la derivada, recta tangente y normal en todos sus casos, tabla completa con regla de la cadena y derivación logarítmica',
  html: R`
<p>La derivada mide <b>cómo de rápido cambia</b> una magnitud respecto de otra: la velocidad es la derivada de la posición, el coste marginal es la derivada del coste, la pendiente de una curva es la derivada de la función. En la PAU se usa para calcular tangentes, estudiar crecimiento, extremos, curvatura y resolver problemas de optimización. Dominar el <b>cálculo de derivadas sin errores</b> es imprescindible.</p>

<h3>Tasa de variación media e instantánea</h3>
<div class="box def"><b>Tasa de variación media (TVM)</b>En el intervalo $[a,b]$: $$TVM[a,b]=\frac{f(b)-f(a)}{b-a}$$ Es la pendiente de la <b>recta secante</b> que une $(a,f(a))$ y $(b,f(b))$: el ritmo de cambio «promedio».</div>
<div class="box ex"><b>Ejemplo</b>Para $f(x)=x^2$: $TVM[1,3]=\frac{9-1}{3-1}=4$; $TVM[1,2]=\frac{4-1}{1}=3$; $TVM[1;1{,}1]=\frac{1{,}21-1}{0{,}1}=2{,}1$. Al acercar $b$ a $1$, la TVM se aproxima a $2$: esa es la tasa instantánea en $x=1$.</div>
<p>La <b>tasa de variación instantánea</b> es el límite de la TVM cuando el intervalo se hace infinitamente pequeño. Eso es la derivada.</p>

<div data-w="tangente"></div>

<h3>Definición de derivada e interpretación geométrica</h3>
<div class="box def"><b>Derivada en un punto</b>$$f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$$ si este límite existe y es finito. En ese caso se dice que $f$ es <b>derivable</b> en $a$.</div>
<p><b>Interpretación geométrica:</b> las secantes que pasan por $(a,f(a))$ y $(a+h,f(a+h))$ tienden, cuando $h\to0$, a la <b>recta tangente</b>. Por eso $f'(a)$ es la <b>pendiente de la recta tangente</b> a la gráfica en $x=a$. Si $f'(a)\gt0$ la función crece cerca de $a$; si $f'(a)\lt0$, decrece; si $f'(a)=0$, la tangente es horizontal.</p>
<p>La <b>función derivada</b> $f'(x)$ asocia a cada $x$ la pendiente en ese punto. Prueba a mover el punto en el explorador: la recta tangente gira y su pendiente es el valor de $f'$.</p>
<div data-w="funcExplorer" data-o='{"f":"x^3-3x"}'></div>

<div class="worked"><div class="wt">Ejemplo resuelto · derivada por la definición</div>
<p>Calcula, aplicando la definición, $f'(2)$ para $f(x)=x^2+3x$ y la función derivada de $g(x)=\frac1x$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li>$f(2)=4+6=10$; $\ f(2+h)=(2+h)^2+3(2+h)=4+4h+h^2+6+3h=10+7h+h^2$.</li>
<li>$\frac{f(2+h)-f(2)}{h}=\frac{7h+h^2}{h}=7+h$ (simplificamos porque $h\neq0$).</li>
<li>$f'(2)=\lim_{h\to0}(7+h)=7$. (Con la tabla: $f'(x)=2x+3$, $f'(2)=7$ ✓.)</li>
<li><b>$g$:</b> $\frac{g(x+h)-g(x)}{h}=\frac{\frac{1}{x+h}-\frac1x}{h}=\frac{x-(x+h)}{h\,x(x+h)}=\frac{-1}{x(x+h)}$.</li>
<li>$g'(x)=\lim_{h\to0}\frac{-1}{x(x+h)}=-\frac{1}{x^2}$.</li></ol>
<p class="result">Resultado: $f'(2)=7$; $\ g'(x)=-\dfrac{1}{x^2}$.</p></details></div>

<h3>Recta tangente y recta normal</h3>
<div class="box def"><b>Ecuaciones</b>Tangente a $y=f(x)$ en $x=a$: $$y-f(a)=f'(a)(x-a)$$ Normal (perpendicular a la tangente en el mismo punto), si $f'(a)\neq0$: $$y-f(a)=-\frac{1}{f'(a)}(x-a)$$ Si $f'(a)=0$, la tangente es horizontal $y=f(a)$ y la normal es vertical $x=a$.</div>
<p>Hay tres tipos de problemas. La clave es siempre la misma: <b>encontrar el punto de tangencia $a$</b>; luego se aplica la fórmula.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · tangente en un punto dado</div>
<p>Halla la recta tangente y la normal a $f(x)=x^3-3x$ en $x=2$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li>Punto: $f(2)=8-6=2$, es decir $(2,2)$.</li>
<li>Pendiente: $f'(x)=3x^2-3$, $f'(2)=12-3=9$.</li>
<li>Tangente: $y-2=9(x-2)\iff y=9x-16$.</li>
<li>Normal: pendiente $-\frac19$: $y-2=-\frac19(x-2)\iff y=-\frac{x}{9}+\frac{20}{9}$.</li></ol>
<p class="result">Resultado: tangente $y=9x-16$; normal $x+9y-20=0$.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · tangente paralela a una recta</div>
<p>Halla la recta tangente a $f(x)=x^2-4x+1$ que es paralela a $y=2x+5$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li>Paralela ⇒ misma pendiente: $f'(a)=2$.</li>
<li>$f'(x)=2x-4=2\iff x=3$. Punto de tangencia: $f(3)=9-12+1=-2$.</li>
<li>Tangente: $y+2=2(x-3)\iff y=2x-8$.</li></ol>
<p class="result">Resultado: $y=2x-8$, tangente en $(3,-2)$. (Si piden perpendicular a una recta de pendiente $m$, se impone $f'(a)=-\frac1m$.)</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · tangente desde un punto exterior</div>
<p>Halla las rectas tangentes a $f(x)=x^2$ que pasan por el punto $P(1,-3)$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li>$P$ no está en la gráfica ($f(1)=1\neq-3$), así que el punto de tangencia $a$ es desconocido.</li>
<li>Tangente genérica en $x=a$: $y-a^2=2a(x-a)\iff y=2ax-a^2$.</li>
<li>Imponemos que pase por $P$: $-3=2a\cdot1-a^2\iff a^2-2a-3=0\iff a=3$ o $a=-1$.</li>
<li>$a=3$: $y=6x-9$. $\ a=-1$: $y=-2x-1$.</li>
<li><b>Comprobación</b> en $P$: $6-9=-3$ ✓; $-2-1=-3$ ✓.</li></ol>
<p class="result">Resultado: dos tangentes, $y=6x-9$ (tangente en $(3,9)$) e $y=-2x-1$ (tangente en $(-1,1)$).</p></details></div>
<div class="box warn"><b>Error típico</b>En el problema del punto exterior, usar $P$ como punto de tangencia y calcular $f'(1)$. ¡El punto de tangencia está en la curva, $P$ no! Comprueba siempre si el punto dado pertenece a la gráfica.</div>

<h3>Reglas de derivación y tabla completa</h3>
<div class="tw"><table class="t"><tr><th>Regla</th><th>Fórmula</th></tr>
<tr><td>Suma y constante</td><td>$(f\pm g)'=f'\pm g'$, $\ (k f)'=k f'$</td></tr>
<tr><td>Producto</td><td>$(f\cdot g)'=f'g+fg'$</td></tr>
<tr><td>Cociente</td><td>$\left(\dfrac fg\right)'=\dfrac{f'g-fg'}{g^2}$</td></tr>
<tr><td>Regla de la cadena</td><td>$\big(g(f(x))\big)'=g'(f(x))\cdot f'(x)$</td></tr>
</table></div>
<p>En la tabla, $u=u(x)$ es cualquier función y $u'$ su derivada (regla de la cadena incorporada). Si $u=x$, entonces $u'=1$.</p>
<div class="tw"><table class="t"><tr><th>Función</th><th>Derivada</th><th>Función</th><th>Derivada</th></tr>
<tr><td>$k$</td><td>$0$</td><td>$x$</td><td>$1$</td></tr>
<tr><td>$u^n$</td><td>$n\,u^{n-1}u'$</td><td>$\dfrac{1}{u}$</td><td>$-\dfrac{u'}{u^2}$</td></tr>
<tr><td>$\sqrt u$</td><td>$\dfrac{u'}{2\sqrt u}$</td><td>$\sqrt[n]{u}$</td><td>$\dfrac{u'}{n\sqrt[n]{u^{n-1}}}$</td></tr>
<tr><td>$e^u$</td><td>$e^u\,u'$</td><td>$a^u$</td><td>$a^u\ln a\cdot u'$</td></tr>
<tr><td>$\ln u$</td><td>$\dfrac{u'}{u}$</td><td>$\log_a u$</td><td>$\dfrac{u'}{u\ln a}$</td></tr>
<tr><td>$\sin u$</td><td>$\cos u\cdot u'$</td><td>$\cos u$</td><td>$-\sin u\cdot u'$</td></tr>
<tr><td>$\tan u$</td><td>$\dfrac{u'}{\cos^2u}=(1+\tan^2u)\,u'$</td><td>$\cot u$</td><td>$-\dfrac{u'}{\sin^2 u}$</td></tr>
<tr><td>$\arcsin u$</td><td>$\dfrac{u'}{\sqrt{1-u^2}}$</td><td>$\arccos u$</td><td>$-\dfrac{u'}{\sqrt{1-u^2}}$</td></tr>
<tr><td>$\arctan u$</td><td>$\dfrac{u'}{1+u^2}$</td><td>$u^v$</td><td>derivación logarítmica</td></tr>
</table></div>
<p><i>Nota: las trigonométricas y sus inversas, así como la derivación logarítmica, son de Matemáticas II. En CCSS II basta con potencias, raíces, exponenciales y logaritmos.</i></p>
<div class="worked"><div class="wt">Ejemplo resuelto · regla de la cadena</div>
<p>Deriva: (a) $(x^2+1)^5$; (b) $e^{x^2}$; (c) $\sqrt{1+x^2}$; (d) $\dfrac{x^2}{x-1}$; (e) $\ln\dfrac{x^2+1}{x-1}$; (f) $\sin^2(3x)$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li>(a) $5(x^2+1)^4\cdot2x=10x(x^2+1)^4$.</li>
<li>(b) $e^{x^2}\cdot2x=2x\,e^{x^2}$.</li>
<li>(c) $\frac{2x}{2\sqrt{1+x^2}}=\frac{x}{\sqrt{1+x^2}}$.</li>
<li>(d) Cociente: $\frac{2x(x-1)-x^2\cdot1}{(x-1)^2}=\frac{x^2-2x}{(x-1)^2}$.</li>
<li>(e) Mejor simplificar primero con las propiedades del logaritmo: $\ln(x^2+1)-\ln(x-1)$. Derivada: $\frac{2x}{x^2+1}-\frac{1}{x-1}$.</li>
<li>(f) Tres capas (potencia, seno, $3x$): $2\sin(3x)\cdot\cos(3x)\cdot3=6\sin3x\cos3x=3\sin6x$.</li></ol>
<p class="result">Resultado: ver cada paso. Fíjate en que en (e) desarrollar el logaritmo ahorra la regla del cociente.</p></details></div>
<div class="box warn"><b>Errores frecuentes</b><ul><li>Olvidar multiplicar por $u'$ (la derivada «de dentro»): $(e^{3x})'=3e^{3x}$, no $e^{3x}$.</li>
<li>$(\ln 5)'=\frac15$: falso, $\ln5$ es una constante y su derivada es $0$.</li>
<li>Confundir $(x^e)'=e\,x^{e-1}$ con $(e^x)'=e^x$.</li>
<li>Equivocar el signo de la regla del cociente: arriba va «derivada del numerador por el denominador <b>menos</b>...».</li></ul></div>

<h3>Derivación logarítmica (Matemáticas II)</h3>
<p>Se usa para funciones de la forma $y=f(x)^{g(x)}$ (base y exponente variables), donde no sirve ni la regla de la potencia ni la de la exponencial. <b>Método:</b> (1) toma logaritmos: $\ln y=g(x)\ln f(x)$; (2) deriva ambos miembros: $\frac{y'}{y}=g'\ln f+g\frac{f'}{f}$; (3) despeja $y'$ multiplicando por $y$.</p>
<div class="box ex"><b>Ejemplos</b>$y=x^x$: $\ln y=x\ln x\Rightarrow\frac{y'}{y}=\ln x+1\Rightarrow y'=x^x(\ln x+1)$.<br>$y=(\sin x)^x$: $\ln y=x\ln\sin x\Rightarrow\frac{y'}{y}=\ln\sin x+x\frac{\cos x}{\sin x}\Rightarrow y'=(\sin x)^x\left(\ln\sin x+\frac{x}{\tan x}\right)$.</div>

<h3>Derivadas sucesivas</h3>
<p>La derivada de $f'$ es la <b>segunda derivada</b> $f''$, y así sucesivamente: $f''',\ f^{(4)},\dots,f^{(n)}$. La segunda derivada mide la curvatura (concavidad) y se usa para clasificar extremos; en Física, si $s(t)$ es la posición, $s'(t)$ es la velocidad y $s''(t)$ la aceleración.</p>
<div class="box ex"><b>Ejemplos</b>$f(x)=x\,e^x$: $f'=(1+x)e^x$, $f''=(2+x)e^x$, $f'''=(3+x)e^x$; en general $f^{(n)}(x)=(n+x)e^x$.<br>$f(x)=\sin x$: $f'=\cos x$, $f''=-\sin x$, $f'''=-\cos x$, $f^{(4)}=\sin x$: se repite cada 4.</div>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Halla $a$ y $b$ para que la recta tangente a $f(x)=ax^2+bx$ en $x=1$ sea $y=3x-2$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li>El punto de tangencia está en la recta: $y(1)=3-2=1$, luego $f(1)=a+b=1$.</li>
<li>La pendiente de la tangente es $3$: $f'(x)=2ax+b$, $f'(1)=2a+b=3$.</li>
<li>Restando: $a=2$, y $b=1-2=-1$.</li>
<li><b>Comprobación:</b> $f(x)=2x^2-x$: $f(1)=1$ ✓, $f'(x)=4x-1$, $f'(1)=3$ ✓.</li></ol>
<p class="result">Resultado: $a=2$, $b=-1$.</p></details></div>

<div class="box tip"><b>En la PAU de Madrid</b>La recta tangente es uno de los apartados más repetidos (0,5–1 punto), en sus tres versiones. Los fallos que más cuestan puntos son de cálculo: deriva con calma, simplifica al final y comprueba el punto de tangencia sustituyendo. La derivada por definición aparece poco, pero conviene saber hacerla, sobre todo en funciones a trozos.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>Deriva $f(x)=\ln(x^2+4x)$.</p><details><summary>Ver solución</summary><p>$f'(x)=\frac{2x+4}{x^2+4x}$.</p></details></div>
<div class="q"><p>Deriva $f(x)=x^2e^{-x}$ y simplifica.</p><details><summary>Ver solución</summary><p>Producto: $2xe^{-x}+x^2e^{-x}(-1)=e^{-x}(2x-x^2)=x(2-x)e^{-x}$.</p></details></div>
<div class="q"><p>Halla la tangente a $f(x)=e^{x}$ en $x=0$.</p><details><summary>Ver solución</summary><p>$f(0)=1$, $f'(0)=1$: $y-1=x\iff y=x+1$.</p></details></div>
<div class="q"><p>¿En qué punto de $f(x)=x^3$ la tangente es paralela a $y=12x$, con abscisa positiva?</p><details><summary>Ver solución</summary><p>$3a^2=12\Rightarrow a=\pm2$; con $a=2$: punto $(2,8)$, tangente $y=12x-16$.</p></details></div>
<div class="q"><p>Calcula $f''(x)$ para $f(x)=\dfrac{1}{x+1}$.</p><details><summary>Ver solución</summary><p>$f'(x)=-(x+1)^{-2}$, $f''(x)=2(x+1)^{-3}=\frac{2}{(x+1)^3}$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'derivabilidad',
  title: 'Derivabilidad',
  sub: 'Derivadas laterales, puntos angulosos y de tangente vertical, funciones a trozos y con valor absoluto, y el clásico «halla a y b para que f sea derivable»',
  html: R`
<p>Una función es derivable en un punto si su gráfica tiene allí una <b>tangente bien definida y no vertical</b>: la curva es «suave», sin picos. Los picos (puntos angulosos) y las tangentes verticales son los dos casos de funciones continuas que no son derivables. En la PAU, este tema se concentra en un ejercicio clásico: estudiar la derivabilidad de una función a trozos o con valor absoluto, a menudo con parámetros.</p>

<h3>Derivabilidad y continuidad</h3>
<div class="box def"><b>Teorema</b>Si $f$ es derivable en $x=a$, entonces $f$ es continua en $x=a$.</div>
<p><b>El recíproco es falso:</b> $f(x)=|x|$ es continua en $0$ pero no derivable (tiene un pico). Consecuencias prácticas:</p>
<ul><li>Si $f$ <b>no es continua</b> en $a$, ya sabemos que <b>no es derivable</b> en $a$ (no hace falta calcular nada más).</li>
<li>Si es continua, hay que estudiar las derivadas laterales.</li></ul>
<p>Esquema: derivable ⇒ continua; no continua ⇒ no derivable; continua ⇏ derivable.</p>

<h3>Derivadas laterales</h3>
<div class="box def"><b>Derivadas laterales</b>$$f'(a^-)=\lim_{h\to0^-}\frac{f(a+h)-f(a)}{h},\qquad f'(a^+)=\lim_{h\to0^+}\frac{f(a+h)-f(a)}{h}$$ $f$ es derivable en $a$ si y solo si ambas existen, son <b>finitas</b> y <b>coinciden</b>. Entonces $f'(a)$ es ese valor común.</div>
<div class="box tip"><b>Atajo práctico</b>Si $f$ es <b>continua en $a$</b> y los trozos son derivables, la derivada lateral coincide con el límite lateral de la derivada de cada trozo: $f'(a^-)=\lim_{x\to a^-}f_1'(x)$ y $f'(a^+)=\lim_{x\to a^+}f_2'(x)$. Así no hace falta aplicar la definición: se derivan los trozos y se sustituye. <b>Este atajo exige comprobar antes la continuidad</b>, y que esos dos límites existan.</div>

<h3>Puntos angulosos y de tangente vertical</h3>
<div class="tw"><table class="t"><tr><th>Situación (con $f$ continua en $a$)</th><th>Nombre</th><th>Ejemplo</th></tr>
<tr><td>$f'(a^-)$ y $f'(a^+)$ finitas y distintas</td><td><b>Punto anguloso</b>: dos semitangentes distintas, la gráfica forma un pico</td><td>$|x|$ en $0$: $f'(0^-)=-1$, $f'(0^+)=1$</td></tr>
<tr><td>$f'(a^-)=f'(a^+)=\pm\infty$ (mismo signo)</td><td><b>Tangente vertical</b> (punto de inflexión vertical)</td><td>$\sqrt[3]{x}$ en $0$: $f'(x)=\frac{1}{3\sqrt[3]{x^2}}\to+\infty$</td></tr>
<tr><td>$f'(a^-)=-\infty$, $f'(a^+)=+\infty$ (o al revés)</td><td><b>Punto de retroceso</b> (cúspide), tangente vertical</td><td>$\sqrt[3]{x^2}$ en $0$</td></tr>
</table></div>
<p>En los tres casos la función es continua pero <b>no derivable</b> en $a$.</p>

<div data-w="empalme"></div>

<h3>Funciones a trozos: receta completa</h3>
<ol><li><b>Continuidad</b> en los puntos de unión (y dentro de cada trozo). Donde no sea continua, no es derivable.</li>
<li><b>Deriva cada trozo</b> en su intervalo <b>abierto</b> (con desigualdades estrictas).</li>
<li>En cada punto de unión donde sea continua, <b>calcula las derivadas laterales</b> sustituyendo en las derivadas de los trozos.</li>
<li>Si coinciden, es derivable y $f'(a)$ es ese valor. Si no, es un punto anguloso.</li>
<li>Escribe la <b>función derivada</b> a trozos, incluyendo los puntos de unión donde sea derivable.</li></ol>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU (halla $a$ y $b$)</div>
<p>Calcula $a$ y $b$ para que sea derivable en todo $\mathbb{R}$: $f(x)=\begin{cases}ax^2+3x & \text{si } x\le2\\ x^2-bx-4 & \text{si } x\gt2\end{cases}$</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li><b>Trozos:</b> polinomios, derivables en $(-\infty,2)$ y $(2,+\infty)$. Solo hay que estudiar $x=2$.</li>
<li><b>Continuidad en $x=2$</b> (necesaria): $f(2)=\lim_{x\to2^-}f=4a+6$; $\lim_{x\to2^+}f=4-2b-4=-2b$. Condición: $4a+6=-2b$.</li>
<li><b>Derivadas de los trozos:</b> $f'(x)=2ax+3$ si $x\lt2$; $f'(x)=2x-b$ si $x\gt2$.</li>
<li><b>Derivadas laterales:</b> $f'(2^-)=4a+3$; $f'(2^+)=4-b$. Condición: $4a+3=4-b\Rightarrow b=1-4a$.</li>
<li><b>Sistema:</b> $4a+6=-2(1-4a)=-2+8a\Rightarrow 8=4a\Rightarrow a=2$, $b=1-8=-7$.</li>
<li><b>Comprobación:</b> $f(2)=8+6=14$ y $4+14-4=14$ ✓; $f'(2^-)=8+3=11$ y $f'(2^+)=4+7=11$ ✓.</li></ol>
<p class="result">Resultado: $a=2$, $b=-7$, y entonces $f'(x)=\begin{cases}4x+3 & x\le2\\ 2x+7 & x\gt2\end{cases}$</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU con exponencial y logaritmo</div>
<p>Halla $a$ y $b$ para que $f(x)=\begin{cases}a\,e^{x}+bx & \text{si } x\le0\\ \ln(1+x)+2 & \text{si } x\gt0\end{cases}$ sea derivable en $x=0$. Para esos valores, escribe $f'(x)$ y estudia si existe $f''(0)$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li><b>Continuidad en $0$:</b> $f(0)=a\,e^0+0=a$; $\lim_{x\to0^+}(\ln(1+x)+2)=\ln1+2=2$. Condición: $a=2$.</li>
<li><b>Derivadas de los trozos:</b> $a\,e^x+b$ si $x\lt0$; $\frac{1}{1+x}$ si $x\gt0$ (el logaritmo está bien definido para $x\gt0$).</li>
<li><b>Laterales:</b> $f'(0^-)=a+b=2+b$; $f'(0^+)=\frac11=1$. Condición: $2+b=1\Rightarrow b=-1$.</li>
<li><b>Función derivada:</b> $f'(x)=\begin{cases}2e^x-1 & x\le0\\ \dfrac{1}{1+x} & x\gt0\end{cases}$ (en $x=0$ vale $1$ por ambos trozos).</li>
<li><b>Segunda derivada en $0$:</b> $f'$ es continua en $0$; derivando sus trozos: $2e^x\to2$ por la izquierda y $-\frac{1}{(1+x)^2}\to-1$ por la derecha. Como $2\neq-1$, no existe $f''(0)$.</li></ol>
<p class="result">Resultado: $a=2$, $b=-1$. $f$ es derivable en $\mathbb{R}$ pero no es dos veces derivable en $x=0$.</p></details></div>

<div class="box warn"><b>Error clásico: saltarse la continuidad</b>Sea $f(x)=\begin{cases}x^2 & x\lt1\\ x^2+1 & x\ge1\end{cases}$. Las derivadas de los trozos son $2x$ en ambos lados, que en $x=1$ dan $2$ y $2$. Pero $f$ <b>no es derivable</b> en $x=1$: ni siquiera es continua ($1\neq2$). El atajo de sustituir en las derivadas de los trozos solo vale si antes has comprobado la continuidad.</div>

<h3>Funciones con valor absoluto</h3>
<p>Se reescriben a trozos y se aplica la receta. Regla útil: si $g$ es derivable y $g(a)=0$ con $g'(a)\neq0$, entonces $|g(x)|$ tiene un <b>punto anguloso</b> en $x=a$ (las derivadas laterales son $-g'(a)$ y $g'(a)$). Si $g'(a)=0$, $|g|$ sí es derivable en $a$, y su derivada vale 0.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · valor absoluto</div>
<p>Estudia la derivabilidad de $f(x)=|x^2-4x+3|$ y de $g(x)=x|x|$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li><b>$f$:</b> $x^2-4x+3=(x-1)(x-3)$, negativo en $(1,3)$. A trozos: $x^2-4x+3$ si $x\le1$ o $x\ge3$; $-x^2+4x-3$ si $1\lt x\lt3$. Es continua (valor absoluto de un polinomio).</li>
<li>Derivadas: $2x-4$ fuera de $[1,3]$; $-2x+4$ dentro.</li>
<li>En $x=1$: $f'(1^-)=-2$, $f'(1^+)=2$ → punto anguloso. En $x=3$: $f'(3^-)=-2$, $f'(3^+)=2$ → punto anguloso.</li>
<li><b>$g$:</b> $g(x)=x^2$ si $x\ge0$; $-x^2$ si $x\lt0$. Continua en $0$ ($0=0$).</li>
<li>Derivadas laterales: $g'(0^-)=\lim(-2x)=0$; $g'(0^+)=\lim 2x=0$. Coinciden: derivable, $g'(0)=0$, y $g'(x)=2|x|$.</li></ol>
<p class="result">Resultado: $f$ es derivable en $\mathbb{R}\setminus\{1,3\}$ (puntos angulosos en $x=1$ y $x=3$); $g$ es derivable en todo $\mathbb{R}$.</p></details></div>

<h3>La función derivada de una función a trozos</h3>
<p>Al escribir $f'$ a trozos:</p>
<ul><li>En los intervalos abiertos se pone la derivada de cada trozo.</li>
<li>En un punto de unión donde $f$ es derivable, se incluye ese punto en uno de los trozos (con $\le$) o se escribe aparte $f'(a)=\dots$</li>
<li>En un punto de unión donde $f$ <b>no</b> es derivable, ese punto <b>no</b> aparece en el dominio de $f'$: se usan desigualdades estrictas a ambos lados.</li></ul>
<div class="box ex"><b>Ejemplo</b>Para $f(x)=|x^2-4x+3|$: $f'(x)=\begin{cases}2x-4 & x\lt1\\ -2x+4 & 1\lt x\lt3\\ 2x-4 & x\gt3\end{cases}$, con $\text{Dom}(f')=\mathbb{R}\setminus\{1,3\}$.</div>
<p>La función derivada se usa después para estudiar la monotonía y los extremos: un punto anguloso puede ser un máximo o un mínimo aunque en él no exista $f'$ (en $|x^2-4x+3|$, los puntos $x=1$ y $x=3$ son mínimos absolutos con $f=0$).</p>

<div class="box tip"><b>En la PAU de Madrid</b>El enunciado típico es «estudia la continuidad y la derivabilidad de $f$» o «halla $a$ y $b$ para que $f$ sea derivable». Se reparte la puntuación entre continuidad (una ecuación) y derivabilidad (otra ecuación). Escribe siempre: «Como $f$ es derivable en $x=a$, en particular es continua, luego...». Y al final comprueba los valores obtenidos en ambas condiciones.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>¿Es derivable $f(x)=|x-5|$ en $x=5$?</p><details><summary>Ver solución</summary><p>No: es continua, pero $f'(5^-)=-1$ y $f'(5^+)=1$. Punto anguloso.</p></details></div>
<div class="q"><p>Si $f$ es derivable en $x=2$ y $f(2)=3$, ¿cuánto vale $\lim_{x\to2}f(x)$?</p><details><summary>Ver solución</summary><p>$3$: derivable implica continua.</p></details></div>
<div class="q"><p>Halla $a$ y $b$ para que $f(x)=\begin{cases}x^2+ax & x\lt1\\ bx+2 & x\ge1\end{cases}$ sea derivable.</p><details><summary>Ver solución</summary><p>Continuidad: $1+a=b+2$. Derivadas: $2+a=b$. Sustituyendo: $1+a=2+a+2$, que da $1=4$: imposible. No existen $a$ y $b$ con esa propiedad.</p></details></div>
<div class="q"><p>¿Es derivable $f(x)=\sqrt[3]{x-1}$ en $x=1$? ¿Qué tipo de punto es?</p><details><summary>Ver solución</summary><p>Es continua, pero $f'(x)=\frac{1}{3\sqrt[3]{(x-1)^2}}\to+\infty$ por ambos lados: tangente vertical $x=1$, no derivable.</p></details></div>
</div>
`
});

TOPIC({
  id: 'teoremas',
  title: 'Teoremas de continuidad y derivabilidad',
  sub: 'Bolzano, valores intermedios, Weierstrass, Rolle y Valor Medio: enunciados, interpretación, existencia y unicidad de raíces y cómo redactarlos en el examen',
  html: R`
<p>Los teoremas de este tema garantizan que <b>algo existe</b> (una raíz, un máximo, un punto con tangente horizontal...) sin necesidad de calcularlo. Son muy agradecidos en la PAU: si se comprueban bien las hipótesis y se redacta la conclusión con cuidado, el apartado está asegurado. La clave está en la <b>justificación</b>, no en las cuentas.</p>
<p><i>Nota: Bolzano aparece en ambas asignaturas; Weierstrass, Rolle y el Valor Medio son, sobre todo, de Matemáticas II.</i></p>

<h3>Teorema de Bolzano</h3>
<div class="box def"><b>Teorema de Bolzano</b>Si $f$ es <b>continua en $[a,b]$</b> y $f(a)$ y $f(b)$ tienen <b>signos opuestos</b> ($f(a)\cdot f(b)\lt0$), entonces existe al menos un $c\in(a,b)$ tal que $f(c)=0$.</div>
<p><b>Interpretación:</b> si una curva continua empieza por debajo del eje $OX$ y termina por encima (o al revés), tiene que cruzar el eje al menos una vez. El teorema garantiza la <b>existencia</b>, pero no dice cuántas raíces hay ni dónde están exactamente. Mueve los extremos del intervalo para ver cuándo se cumple:</p>
<div data-w="raiz"></div>
<div class="box warn"><b>Hipótesis imprescindibles</b>Sin continuidad falla: $f(x)=\frac1x$ cumple $f(-1)\lt0\lt f(1)$ y nunca vale $0$. Y el teorema no es un «si y solo si»: $x^2-1$ en $[-2,2]$ tiene dos raíces aunque $f(-2)$ y $f(2)$ tengan el mismo signo.</div>

<div class="worked"><div class="wt">Ejemplo resuelto · existencia de una raíz</div>
<p>Demuestra que la ecuación $x^3+x-1=0$ tiene al menos una solución en $(0,1)$ y localízala en un intervalo de amplitud $0{,}25$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li>Sea $f(x)=x^3+x-1$. Es un polinomio, luego <b>continua en $\mathbb{R}$</b> y, en particular, en $[0,1]$.</li>
<li>$f(0)=-1\lt0$ y $f(1)=1+1-1=1\gt0$: signos opuestos.</li>
<li>Por el <b>teorema de Bolzano</b>, existe $c\in(0,1)$ con $f(c)=0$, es decir, una solución de la ecuación.</li>
<li><b>Bisección:</b> $f(0{,}5)=0{,}125+0{,}5-1=-0{,}375\lt0$ → la raíz está en $(0{,}5;\,1)$.</li>
<li>$f(0{,}75)=0{,}421875+0{,}75-1=0{,}171875\gt0$ → la raíz está en $(0{,}5;\,0{,}75)$.</li></ol>
<p class="result">Resultado: hay una raíz en $(0{,}5;\ 0{,}75)$ (de hecho $c\approx0{,}68$).</p></details></div>

<h3>Aplicación: «dos funciones se cortan» y valores intermedios</h3>
<p>Para probar que las gráficas de $f$ y $g$ se cortan, o que la ecuación $f(x)=g(x)$ tiene solución, se aplica Bolzano a la <b>función diferencia</b> $h(x)=f(x)-g(x)$: un cero de $h$ es un punto donde $f=g$.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Prueba que las gráficas de $f(x)=e^{-x}$ y $g(x)=x$ se cortan en algún punto de $(0,1)$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li>Definimos $h(x)=e^{-x}-x$, continua en $\mathbb{R}$ por ser diferencia de funciones continuas; en particular, en $[0,1]$.</li>
<li>$h(0)=1-0=1\gt0$; $\ h(1)=e^{-1}-1=\frac1e-1\approx-0{,}63\lt0$.</li>
<li>Por Bolzano existe $c\in(0,1)$ con $h(c)=0$, es decir, $e^{-c}=c$: las gráficas se cortan en $x=c$.</li></ol>
<p class="result">Resultado: se cortan en un punto de abscisa $c\in(0,1)$ (aproximadamente $c\approx0{,}567$).</p></details></div>
<div class="box def"><b>Teorema de los valores intermedios (corolario de Bolzano)</b>Si $f$ es continua en $[a,b]$, entonces $f$ toma <b>todos</b> los valores comprendidos entre $f(a)$ y $f(b)$. Es decir, para cada $k$ entre $f(a)$ y $f(b)$ existe $c\in[a,b]$ con $f(c)=k$. Se demuestra aplicando Bolzano a $h(x)=f(x)-k$.</div>
<div class="box ex"><b>Ejemplo</b>¿Toma $f(x)=x^3-2x$ el valor $5$ en $[1,3]$? Es continua, $f(1)=-1$ y $f(3)=27-6=21$. Como $-1\lt5\lt21$, sí: existe $c\in(1,3)$ con $f(c)=5$.</div>

<h3>Teorema de Weierstrass</h3>
<div class="box def"><b>Teorema de Weierstrass</b>Si $f$ es <b>continua en un intervalo cerrado y acotado $[a,b]$</b>, entonces $f$ alcanza en $[a,b]$ un <b>máximo absoluto</b> y un <b>mínimo absoluto</b>.</div>
<p>Garantiza que los extremos absolutos existen; para encontrarlos se comparan los valores de $f$ en: (1) los extremos del intervalo, (2) los puntos críticos ($f'=0$) interiores y (3) los puntos interiores donde $f$ no es derivable.</p>
<div class="box ex"><b>Ejemplo</b>$f(x)=x^3-3x$ en $[0,2]$: $f'(x)=3x^2-3=0\Rightarrow x=1$ (el $-1$ está fuera). Valores: $f(0)=0$, $f(1)=-2$, $f(2)=2$. Máximo absoluto $2$ en $x=2$; mínimo absoluto $-2$ en $x=1$.</div>
<div class="box warn"><b>Si el intervalo no es cerrado o falta continuidad, puede fallar</b>$f(x)=\frac1x$ en $(0,1]$ no tiene máximo (crece sin límite junto a $0$); $f(x)=x$ en $(0,1)$ no alcanza ni máximo ni mínimo.</div>

<h3>Teorema de Rolle</h3>
<div class="box def"><b>Teorema de Rolle</b>Si $f$ es <b>continua en $[a,b]$</b>, <b>derivable en $(a,b)$</b> y $f(a)=f(b)$, entonces existe al menos un $c\in(a,b)$ tal que $f'(c)=0$.</div>
<p><b>Interpretación:</b> si una curva suave sale y llega a la misma altura, en algún punto intermedio tiene <b>tangente horizontal</b> (un máximo o un mínimo relativo, por ejemplo).</p>
<div class="box ex"><b>Ejemplo</b>$f(x)=x^2-4x+1$ en $[0,4]$: polinomio (continuo y derivable), $f(0)=1=f(4)$. Rolle asegura un $c\in(0,4)$ con $f'(c)=0$: $2c-4=0\Rightarrow c=2$.</div>
<div class="box warn"><b>No se cumple sin derivabilidad</b>$f(x)=|x|$ en $[-1,1]$: continua y $f(-1)=f(1)=1$, pero $f'$ vale $\pm1$ y nunca $0$. Falla la hipótesis de derivabilidad en $x=0$.</div>

<h3>Teorema del Valor Medio (Lagrange)</h3>
<div class="box def"><b>Teorema del Valor Medio</b>Si $f$ es <b>continua en $[a,b]$</b> y <b>derivable en $(a,b)$</b>, existe al menos un $c\in(a,b)$ tal que $$f'(c)=\frac{f(b)-f(a)}{b-a}$$</div>
<p><b>Interpretación geométrica:</b> hay un punto donde la <b>tangente es paralela a la secante</b> que une los extremos $(a,f(a))$ y $(b,f(b))$. Interpretación física: si recorres 120 km en 1 hora, en algún instante tu velocímetro marcó exactamente 120 km/h. Rolle es el caso particular $f(a)=f(b)$ (secante horizontal).</p>
<div data-w="cuerda"></div>
<div class="worked"><div class="wt">Ejemplo resuelto · valor medio</div>
<p>Comprueba que $f(x)=x^3$ cumple las hipótesis del teorema del valor medio en $[0,3]$ y halla el punto $c$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li>$f$ es un polinomio: continua en $[0,3]$ y derivable en $(0,3)$. Se cumplen las hipótesis.</li>
<li>Pendiente de la secante: $\frac{f(3)-f(0)}{3-0}=\frac{27}{3}=9$.</li>
<li>$f'(c)=3c^2=9\Rightarrow c^2=3\Rightarrow c=\pm\sqrt3$. Solo $c=\sqrt3\approx1{,}73$ está en $(0,3)$.</li></ol>
<p class="result">Resultado: $c=\sqrt3$. En $x=\sqrt3$ la tangente es paralela a la recta que une $(0,0)$ y $(3,27)$.</p></details></div>
<p><b>Consecuencias importantes:</b> si $f'(x)=0$ en todo un intervalo, $f$ es constante en él; si $f'\gt0$, $f$ es estrictamente creciente. También sirve para acotar: como $|\cos x|\le1$, el valor medio aplicado a $\sin x$ da $|\sin a-\sin b|\le|a-b|$.</p>

<h3>Unicidad de raíces: Bolzano + monotonía o Rolle</h3>
<p>Bolzano da <b>existencia</b>. Para probar que la raíz es <b>única</b> hay dos caminos:</p>
<ol><li><b>Monotonía:</b> si $f'(x)\gt0$ (o $\lt0$) en todo el intervalo, $f$ es estrictamente monótona y solo puede cortar al eje una vez.</li>
<li><b>Rolle por reducción al absurdo:</b> suponemos que hay dos raíces $x_1\lt x_2$. Entonces $f(x_1)=f(x_2)=0$ y, por Rolle, existiría $c\in(x_1,x_2)$ con $f'(c)=0$. Si probamos que $f'$ no se anula nunca, llegamos a una contradicción: no puede haber dos raíces.</li></ol>
<p>Generalización: si $f'$ se anula en $n$ puntos como mucho, $f$ tiene como mucho $n+1$ raíces reales.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU (existencia y unicidad)</div>
<p>Demuestra que la ecuación $x^3+3x-5=0$ tiene exactamente una solución real.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper"><li><b>Existencia.</b> $f(x)=x^3+3x-5$ es un polinomio, continuo y derivable en $\mathbb{R}$. $f(1)=1+3-5=-1\lt0$ y $f(2)=8+6-5=9\gt0$. Por Bolzano, existe $c\in(1,2)$ con $f(c)=0$.</li>
<li><b>Unicidad (por Rolle, reducción al absurdo).</b> Supongamos que hubiera dos soluciones $x_1\lt x_2$. Como $f$ es continua en $[x_1,x_2]$, derivable en $(x_1,x_2)$ y $f(x_1)=f(x_2)=0$, por Rolle existiría $d\in(x_1,x_2)$ con $f'(d)=0$.</li>
<li>Pero $f'(x)=3x^2+3\ge3\gt0$ para todo $x$: nunca se anula. Contradicción.</li>
<li>(Alternativa: como $f'\gt0$, $f$ es estrictamente creciente y corta el eje una sola vez.)</li></ol>
<p class="result">Resultado: la ecuación tiene exactamente una solución real, situada en $(1,2)$.</p></details></div>

<h3>L'Hôpital como teorema y cómo redactar en el examen</h3>
<div class="box def"><b>Regla de L'Hôpital (enunciado como teorema)</b>Sean $f,g$ derivables cerca de $x_0$, salvo quizá en el propio $x_0$, con $g'(x)\neq0$ en esos puntos. Si $\lim_{x\to x_0}f(x)=\lim_{x\to x_0}g(x)=0$ (o ambos $\pm\infty$) y existe $\lim_{x\to x_0}\frac{f'(x)}{g'(x)}=L$, entonces $\lim_{x\to x_0}\frac{f(x)}{g(x)}=L$. Se demuestra con el teorema del valor medio generalizado de Cauchy, que es una extensión del de Lagrange a dos funciones.</div>
<div class="box tip"><b>Plantilla de redacción (vale para todos los teoremas)</b><ol><li>Define la función a la que aplicas el teorema (por ejemplo $h=f-g$).</li>
<li>Comprueba <b>cada hipótesis</b> con su razón: «$h$ es continua en $[0,1]$ por ser suma de funciones continuas»; «$h$ es derivable en $(0,1)$ por...».</li>
<li>Calcula los valores necesarios ($h(a)$, $h(b)$) y di qué se cumple («tienen signos opuestos»).</li>
<li><b>Nombra el teorema</b>: «Por el teorema de Bolzano...».</li>
<li>Escribe la conclusión <b>en el lenguaje del enunciado</b>: «luego la ecuación tiene al menos una solución en $(0,1)$».</li></ol></div>
<div class="tw"><table class="t"><tr><th>Teorema</th><th>Hipótesis</th><th>Conclusión</th></tr>
<tr><td>Bolzano</td><td>Continua en $[a,b]$, $f(a)f(b)\lt0$</td><td>$\exists c\in(a,b):\ f(c)=0$</td></tr>
<tr><td>Valores intermedios</td><td>Continua en $[a,b]$</td><td>Toma todo valor entre $f(a)$ y $f(b)$</td></tr>
<tr><td>Weierstrass</td><td>Continua en $[a,b]$</td><td>Alcanza máximo y mínimo absolutos</td></tr>
<tr><td>Rolle</td><td>Continua en $[a,b]$, derivable en $(a,b)$, $f(a)=f(b)$</td><td>$\exists c\in(a,b):\ f'(c)=0$</td></tr>
<tr><td>Valor Medio</td><td>Continua en $[a,b]$, derivable en $(a,b)$</td><td>$\exists c\in(a,b):\ f'(c)=\frac{f(b)-f(a)}{b-a}$</td></tr>
</table></div>
<div class="box warn"><b>Errores que cuestan puntos</b><ul><li>No mencionar la continuidad (o decir solo «es continua» sin decir en qué intervalo y por qué).</li>
<li>Aplicar Bolzano en un intervalo que contiene un punto fuera del dominio (por ejemplo $\frac{1}{x}$ o $\ln x$ en un intervalo que contiene el $0$).</li>
<li>Decir que Bolzano demuestra que la raíz es única: solo da existencia.</li>
<li>En Rolle con funciones a trozos, olvidar comprobar la derivabilidad en el punto de unión.</li>
<li>En el valor medio, dar valores de $c$ que no están en el intervalo abierto $(a,b)$.</li></ul></div>

<div class="box tip"><b>En la PAU de Madrid</b>Bolzano es fijo en muchos exámenes, a menudo como «prueba que la ecuación tiene al menos una/exactamente una solución en...» o «prueba que las gráficas se cortan». En Matemáticas II también se pide comprobar si una función a trozos cumple Rolle o el Valor Medio (estudiando continuidad y derivabilidad) y hallar el punto $c$. La puntuación va a la comprobación de las hipótesis y a la conclusión bien redactada.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>¿Se puede aplicar Bolzano a $f(x)=\tan x$ en $\left[\frac\pi4,\frac{3\pi}{4}\right]$?</p><details><summary>Ver solución</summary><p>No: aunque $f(\frac\pi4)=1$ y $f(\frac{3\pi}4)=-1$, $f$ no es continua en $x=\frac\pi2$, que está dentro del intervalo. De hecho, $\tan x$ no se anula en ese intervalo.</p></details></div>
<div class="q"><p>Prueba que $x^5+x-3=0$ tiene una solución en $(1,2)$.</p><details><summary>Ver solución</summary><p>Polinomio continuo; $f(1)=-1\lt0$, $f(2)=32+2-3=31\gt0$. Por Bolzano hay una raíz en $(1,2)$; además $f'(x)=5x^4+1\gt0$, así que es única.</p></details></div>
<div class="q"><p>¿Cumple $f(x)=x^2-2x$ las hipótesis de Rolle en $[0,2]$? Halla $c$.</p><details><summary>Ver solución</summary><p>Sí: polinomio, $f(0)=0=f(2)$. $f'(c)=2c-2=0\Rightarrow c=1\in(0,2)$.</p></details></div>
<div class="q"><p>Halla el punto del valor medio de $f(x)=x^2+2x$ en $[1,4]$.</p><details><summary>Ver solución</summary><p>Secante: $\frac{f(4)-f(1)}{3}=\frac{24-3}{3}=7$. $f'(c)=2c+2=7\Rightarrow c=\frac52\in(1,4)$.</p></details></div>
<div class="q"><p>Si $f$ es continua en $[0,4]$, $f(0)=2$ y $f(4)=10$, ¿puede asegurarse que existe $c$ con $f(c)=7$?</p><details><summary>Ver solución</summary><p>Sí, por el teorema de los valores intermedios (Bolzano aplicado a $f(x)-7$, que vale $-5$ en $0$ y $3$ en $4$).</p></details></div>
</div>
`
});
