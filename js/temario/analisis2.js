/* Temario · Análisis II: aplicaciones de la derivada, integrales y economía.
   Lo usan Matemáticas II y Matemáticas Aplicadas a las CCSS II. */

TOPIC({
  id: 'monotonia',
  title: 'Monotonía y extremos relativos',
  sub: 'Cómo saber dónde crece o decrece una función y localizar sus máximos y mínimos con la derivada',
  html: R`
<p>La derivada $f'(x)$ mide la <b>pendiente</b> de la recta tangente. Si la pendiente es positiva, al avanzar hacia la derecha la gráfica sube; si es negativa, baja. Esta idea tan sencilla permite estudiar el <b>crecimiento</b> de cualquier función derivable y localizar sus <b>máximos y mínimos</b>, que es la base de la representación gráfica, de los problemas de optimización y de casi todos los problemas de economía de CCSS.</p>

<h3>Crecimiento, decrecimiento y extremos: definiciones</h3>
<div class="box def"><b>Definiciones</b>
<ul>
<li>$f$ es <b>estrictamente creciente</b> en un intervalo $I$ si para $x_1\lt x_2$ de $I$ se cumple $f(x_1)\lt f(x_2)$. <b>Decreciente</b> si $f(x_1)\gt f(x_2)$.</li>
<li>$f$ tiene un <b>máximo relativo</b> (o local) en $x_0$ si $f(x_0)\ge f(x)$ para todos los $x$ de un entorno de $x_0$. <b>Mínimo relativo</b> si $f(x_0)\le f(x)$ en un entorno.</li>
<li>$f$ tiene un <b>máximo absoluto</b> en $x_0$ si $f(x_0)\ge f(x)$ para <b>todo</b> $x$ del dominio (o del intervalo que se estudia). Análogo para el mínimo absoluto.</li>
<li>Los extremos se dan como <b>puntos</b>: «máximo relativo en $(1,5)$» significa que se alcanza en $x=1$ y vale $5$.</li>
</ul></div>
<div class="box def"><b>Relación con la derivada</b>
Si $f$ es derivable en un intervalo abierto $I$:
<ul><li>$f'(x)\gt 0$ en todo $I$ $\Rightarrow$ $f$ es estrictamente <b>creciente</b> en $I$.</li>
<li>$f'(x)\lt 0$ en todo $I$ $\Rightarrow$ $f$ es estrictamente <b>decreciente</b> en $I$.</li>
<li><b>Condición necesaria de extremo</b>: si $f$ es derivable en $x_0$ y tiene en él un extremo relativo, entonces $f'(x_0)=0$.</li></ul></div>
<div class="box warn"><b>La condición necesaria no es suficiente</b>
$f'(x_0)=0$ no garantiza extremo. Ejemplo: $f(x)=x^3$ tiene $f'(0)=0$ pero es creciente en todo $\mathbb{R}$ (en $x=0$ hay un punto de inflexión con tangente horizontal). Siempre hay que <b>comprobar</b> con el signo de $f'$ o con $f''$.</div>

<h3>Puntos críticos (incluidos los que no tienen derivada)</h3>
<p>Los únicos candidatos a extremo relativo de una función continua son:</p>
<ol>
<li>Los puntos donde $f'(x)=0$ (<b>puntos singulares</b> o estacionarios: tangente horizontal).</li>
<li>Los puntos del dominio donde $f$ <b>no es derivable</b> (picos, puntos de unión de una función a trozos, puntos con tangente vertical, valores absolutos).</li>
<li>Si se estudia un intervalo cerrado $[a,b]$, también los <b>extremos del intervalo</b> $a$ y $b$.</li>
</ol>
<div class="box ex"><b>Ejemplo: extremo sin derivada</b>
$f(x)=\sqrt[3]{x^2}=x^{2/3}$. Su derivada es $f'(x)=\dfrac{2}{3\sqrt[3]{x}}$, que <b>no existe</b> en $x=0$. Para $x\lt 0$, $f'\lt 0$ (decrece) y para $x\gt 0$, $f'\gt 0$ (crece). Luego en $(0,0)$ hay un <b>mínimo relativo</b> (de hecho absoluto), aunque $f'(0)$ no existe: la gráfica tiene allí un pico con tangente vertical.<br>
Lo mismo ocurre con $f(x)=|x-2|$: mínimo en $(2,0)$ sin derivada.</div>
<div class="box warn"><b>Los puntos fuera del dominio no son extremos</b>
En $f(x)=\dfrac{1}{x^2}$, la derivada cambia de signo en $x=0$, pero ese punto <b>no pertenece al dominio</b>: no hay extremo, hay una asíntota vertical. Sin embargo, sí hay que incluir esos puntos en la tabla de signos como «separadores», porque el signo de $f'$ puede cambiar al atravesarlos.</div>

<h3>Método 1: criterio de la primera derivada (tabla de signos)</h3>
<div class="box tip"><b>Receta paso a paso</b>
<ol>
<li>Calcula el <b>dominio</b> de $f$.</li>
<li>Calcula $f'(x)$ y <b>simplifícala y factorízala</b> todo lo posible (saca factor común, $e^{x}$ fuera, etc.).</li>
<li>Halla los puntos con $f'(x)=0$ y los puntos donde $f'$ no existe.</li>
<li>Coloca en la recta real esos puntos <b>y los puntos que no son del dominio</b>. Quedan varios intervalos.</li>
<li>Estudia el signo de $f'$ en cada intervalo (tomando un valor de prueba o analizando el signo de cada factor).</li>
<li>Concluye: $+$ creciente ↗, $-$ decreciente ↘. Si pasa de ↗ a ↘ en un punto del dominio donde $f$ es continua: <b>máximo</b>; de ↘ a ↗: <b>mínimo</b>; si no cambia: no hay extremo.</li>
<li>Calcula la ordenada $f(x_0)$ de cada extremo.</li>
</ol></div>
<p>La animación siguiente construye la tabla de signos de $f'$ y la traduce a flechas de crecimiento. Cambia la función para practicar:</p>
<div data-w="signChart" data-o='{"f":"x^3-6x^2+9x+1"}'></div>
<div class="box tip"><b>Factores que no cambian de signo</b>
$e^{x}\gt 0$ siempre; $x^2+1\gt 0$ siempre; los cuadrados $(x-a)^2\ge 0$ y los denominadores al cuadrado $(x-1)^2$ son positivos fuera de su raíz. Esos factores <b>no influyen</b> en el signo: estudia solo el resto. Por eso conviene dejar $f'$ factorizada.</div>

<h3>Método 2: criterio de la segunda derivada</h3>
<div class="box def"><b>Criterio de la segunda derivada</b>
Sea $f'(x_0)=0$:
<ul><li>Si $f''(x_0)\lt 0$ $\Rightarrow$ <b>máximo relativo</b> en $x_0$ (la curva es ∩, «se dobla hacia abajo»).</li>
<li>Si $f''(x_0)\gt 0$ $\Rightarrow$ <b>mínimo relativo</b> en $x_0$ (la curva es ∪).</li>
<li>Si $f''(x_0)=0$, el criterio <b>no decide</b>: usa la tabla de signos o derivadas sucesivas (si la primera derivada no nula en $x_0$ es de orden par, hay extremo; si es de orden impar, hay punto de inflexión).</li></ul></div>
<p>El criterio de $f''$ es muy rápido cuando solo te piden «clasificar» los puntos críticos, pero <b>no da los intervalos de monotonía</b>. Si el enunciado pide «intervalos de crecimiento y decrecimiento», necesitas la tabla de signos.</p>
<div class="box ex"><b>Ejemplo de caso dudoso</b>
$f(x)=x^4$: $f'(0)=0$ y $f''(0)=0$. Las derivadas siguientes: $f'''(x)=24x$, $f'''(0)=0$; $f^{(4)}(0)=24\gt 0$, orden par y positiva ⇒ mínimo en $(0,0)$. Con la tabla es inmediato: $f'(x)=4x^3$ es negativa para $x\lt 0$ y positiva para $x\gt 0$.</div>

<h3>Extremos absolutos en un intervalo cerrado</h3>
<p>Si $f$ es <b>continua en $[a,b]$</b>, el teorema de Weierstrass asegura que alcanza un máximo y un mínimo absolutos en ese intervalo. Para encontrarlos:</p>
<ol>
<li>Halla los puntos críticos de $f$ que estén <b>dentro</b> de $(a,b)$ (con $f'=0$ o sin derivada).</li>
<li>Calcula $f$ en esos puntos y en los <b>extremos</b> $a$ y $b$.</li>
<li>El mayor valor es el máximo absoluto y el menor, el mínimo absoluto. No hace falta clasificar con $f''$.</li>
</ol>
<div class="box ex"><b>Ejemplo</b>
$f(x)=x^3-3x$ en $[-3,2]$. $f'(x)=3x^2-3=3(x-1)(x+1)=0\Rightarrow x=\pm 1$, ambos en el intervalo.<br>
$f(-3)=-27+9=-18$, $\;f(-1)=-1+3=2$, $\;f(1)=1-3=-2$, $\;f(2)=8-6=2$.<br>
<b>Máximo absoluto</b> $2$, alcanzado en $x=-1$ y en $x=2$. <b>Mínimo absoluto</b> $-18$ en $x=-3$ (¡en un extremo del intervalo, donde $f'\neq 0$!).</div>
<div class="box warn"><b>Error típico</b>
Olvidar evaluar en los extremos del intervalo. En los problemas de optimización y en los de economía con «$0\le t\le 10$» el máximo absoluto puede estar en un borde.</div>

<h3>Problemas inversos: hallar parámetros</h3>
<p>Son muy habituales: «halla $a$, $b$, $c$ para que $f$ tenga un máximo en…». Cada dato del enunciado se traduce en una <b>ecuación</b>:</p>
<div class="tw"><table class="t">
<tr><th>El enunciado dice…</th><th>Ecuación</th></tr>
<tr><td>La gráfica pasa por $(x_0,y_0)$</td><td>$f(x_0)=y_0$</td></tr>
<tr><td>Tiene un extremo relativo (máximo o mínimo) en $x=x_0$</td><td>$f'(x_0)=0$</td></tr>
<tr><td>Tiene un extremo en el punto $(x_0,y_0)$</td><td>$f'(x_0)=0$ y $f(x_0)=y_0$ (¡dos ecuaciones!)</td></tr>
<tr><td>Tangente horizontal en $x_0$</td><td>$f'(x_0)=0$</td></tr>
<tr><td>La tangente en $x_0$ tiene pendiente $m$ (o es paralela a $y=mx+n$)</td><td>$f'(x_0)=m$</td></tr>
<tr><td>Punto de inflexión en $x=x_0$</td><td>$f''(x_0)=0$</td></tr>
</table></div>
<p>Necesitas tantas ecuaciones como incógnitas. Al final, <b>comprueba</b> que en $x_0$ hay realmente un máximo (y no un mínimo) usando $f''(x_0)$: es parte de la puntuación.</p>

<h3>Ejemplos resueltos</h3>
<div class="worked"><div class="wt">Ejemplo resuelto 1 · polinómica (Mat II y CCSS)</div>
<p>Estudia los intervalos de crecimiento y decrecimiento y los extremos relativos de $f(x)=x^3-6x^2+9x+1$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Dominio:</b> es un polinomio, $\mathrm{Dom}\,f=\mathbb{R}$.</li>
<li><b>Derivada factorizada:</b> $f'(x)=3x^2-12x+9=3(x^2-4x+3)=3(x-1)(x-3)$.</li>
<li><b>Puntos críticos:</b> $f'(x)=0\iff x=1$ o $x=3$.</li>
<li><b>Tabla de signos:</b> en $(-\infty,1)$, por ejemplo $x=0$: $f'(0)=9\gt 0$. En $(1,3)$, $x=2$: $f'(2)=3\cdot 1\cdot(-1)=-3\lt 0$. En $(3,\infty)$, $x=4$: $f'(4)=9\gt 0$.
<div class="tw"><table class="t"><tr><th>$x$</th><th>$(-\infty,1)$</th><th>$1$</th><th>$(1,3)$</th><th>$3$</th><th>$(3,\infty)$</th></tr>
<tr><td>$f'$</td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td></tr>
<tr><td>$f$</td><td>↗</td><td>máx</td><td>↘</td><td>mín</td><td>↗</td></tr></table></div></li>
<li><b>Ordenadas:</b> $f(1)=1-6+9+1=5$; $\;f(3)=27-54+27+1=1$.</li>
<li><b>Comprobación con $f''$:</b> $f''(x)=6x-12$; $f''(1)=-6\lt 0$ (máximo), $f''(3)=6\gt 0$ (mínimo). Coincide.</li>
</ol>
<p class="result">Resultado: creciente en $(-\infty,1)\cup(3,+\infty)$, decreciente en $(1,3)$; máximo relativo en $(1,5)$ y mínimo relativo en $(3,1)$.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto 2 · con exponencial (tipo PAU)</div>
<p>Halla los intervalos de monotonía y los extremos relativos de $f(x)=x^2e^{-x}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Dominio:</b> $\mathbb{R}$ (producto de funciones definidas en todo $\mathbb{R}$).</li>
<li><b>Derivada (producto):</b> $f'(x)=2x\,e^{-x}+x^2\cdot(-e^{-x})=e^{-x}(2x-x^2)=x(2-x)\,e^{-x}$.</li>
<li><b>Puntos críticos:</b> $e^{-x}\gt 0$ nunca se anula, luego $f'(x)=0\iff x=0$ o $x=2$.</li>
<li><b>Signo:</b> como $e^{-x}\gt 0$, el signo es el de $x(2-x)$: negativo en $(-\infty,0)$, positivo en $(0,2)$, negativo en $(2,\infty)$.</li>
<li><b>Conclusión:</b> ↘ en $(-\infty,0)$, ↗ en $(0,2)$, ↘ en $(2,\infty)$. Mínimo en $x=0$, $f(0)=0$; máximo en $x=2$, $f(2)=4e^{-2}=\dfrac{4}{e^2}\approx 0{,}54$.</li>
</ol>
<p class="result">Resultado: decreciente en $(-\infty,0)\cup(2,\infty)$, creciente en $(0,2)$; mínimo relativo $(0,0)$ y máximo relativo $\left(2,\frac{4}{e^2}\right)$.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto 3 · problema inverso (tipo PAU)</div>
<p>Determina $a$, $b$ y $c$ para que la función $f(x)=x^3+ax^2+bx+c$ tenga extremos relativos en $x=-1$ y en $x=3$ y su gráfica corte al eje $OY$ en $y=4$. Clasifica los extremos.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Traducción a ecuaciones:</b> $f'(x)=3x^2+2ax+b$. Extremo en $x=-1$: $f'(-1)=3-2a+b=0$. Extremo en $x=3$: $f'(3)=27+6a+b=0$. Corte con $OY$ en $4$: $f(0)=c=4$.</li>
<li><b>Resolver:</b> restando la primera ecuación a la segunda: $24+8a=0\Rightarrow a=-3$. Entonces $b=2a-3=-9$.</li>
<li><b>Función:</b> $f(x)=x^3-3x^2-9x+4$.</li>
<li><b>Comprobación y clasificación:</b> $f''(x)=6x-6$; $f''(-1)=-12\lt 0$ ⇒ máximo; $f''(3)=12\gt 0$ ⇒ mínimo. Ordenadas: $f(-1)=-1-3+9+4=9$; $f(3)=27-27-27+4=-23$.</li>
</ol>
<p class="result">Resultado: $a=-3$, $b=-9$, $c=4$; máximo relativo en $(-1,9)$ y mínimo relativo en $(3,-23)$.</p></details></div>

<div class="box warn"><b>Errores frecuentes</b>
<ul><li>Dar los extremos solo con la abscisa: escribe el <b>punto</b> $(x_0,f(x_0))$.</li>
<li>Escribir los intervalos con corchetes en puntos que no son del dominio, o unir con «∪» intervalos separados por una asíntota diciendo «decreciente en $(-\infty,1)\cup(1,\infty)$» sin precisar: es correcto decir que es decreciente en cada uno de ellos, pero no que $f(x_1)\gt f(x_2)$ para $x_1$ y $x_2$ de intervalos distintos.</li>
<li>Olvidar los puntos donde $f$ no es derivable (valor absoluto, función a trozos).</li>
<li>Equivocarse con el signo en $f'$ por no factorizar; con $e^{-x}$ la derivada lleva un signo menos.</li></ul></div>
<div class="box tip"><b>En la PAU de Madrid</b>
La monotonía aparece dentro de casi todos los ejercicios de funciones: «estudia la monotonía y los extremos», «calcula los parámetros para que tenga un mínimo en…», o como apartado de una representación gráfica. Se puntúa: derivada correcta, puntos críticos, <b>tabla o criterio justificado</b> y conclusión expresada con intervalos y puntos. En CCSS es frecuente con funciones polinómicas y racionales sencillas, y en contexto («¿en qué momento es máximo el número de…?»).</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. ¿Tiene $f(x)=x^3+3x$ extremos relativos?</p><details><summary>Ver solución</summary><p>$f'(x)=3x^2+3\gt 0$ para todo $x$: $f$ es siempre creciente y no tiene extremos relativos.</p></details></div>
<div class="q"><p>2. Estudia la monotonía de $f(x)=\dfrac{x}{x^2+1}$.</p><details><summary>Ver solución</summary><p>$f'(x)=\dfrac{(x^2+1)-2x^2}{(x^2+1)^2}=\dfrac{1-x^2}{(x^2+1)^2}$. Se anula en $x=\pm1$. Decreciente en $(-\infty,-1)\cup(1,\infty)$, creciente en $(-1,1)$. Mínimo $\left(-1,-\frac12\right)$, máximo $\left(1,\frac12\right)$.</p></details></div>
<div class="q"><p>3. Halla $k$ para que $f(x)=x^2+kx+3$ tenga un mínimo relativo en $x=2$.</p><details><summary>Ver solución</summary><p>$f'(2)=4+k=0\Rightarrow k=-4$. Como $f''(x)=2\gt 0$, es un mínimo: $(2,-1)$.</p></details></div>
<div class="q"><p>4. Calcula los extremos absolutos de $f(x)=x^2-4x$ en $[0,5]$.</p><details><summary>Ver solución</summary><p>$f'(x)=2x-4=0\Rightarrow x=2$. $f(0)=0$, $f(2)=-4$, $f(5)=5$. Mínimo absoluto $-4$ en $x=2$; máximo absoluto $5$ en $x=5$.</p></details></div>
<div class="q"><p>5. ¿Tiene $f(x)=|x^2-1|$ un extremo en $x=1$? ¿Es derivable allí?</p><details><summary>Ver solución</summary><p>$f(1)=0$ y $f\ge 0$, luego hay un mínimo (absoluto) en $(1,0)$. No es derivable: las derivadas laterales son $-2$ y $2$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'curvatura',
  title: 'Curvatura y puntos de inflexión',
  sub: 'Concavidad, convexidad y puntos de inflexión con la segunda derivada, y cómo leer las gráficas de f′ y f″',
  html: R`
<p>Saber dónde crece una función no basta para dibujarla bien: dos curvas pueden crecer las dos y, sin embargo, una «curvarse hacia arriba» como $y=e^x$ y otra «hacia abajo» como $y=\ln x$. La <b>curvatura</b> describe hacia dónde se dobla la gráfica, y se estudia con la <b>segunda derivada</b>, que mide cómo cambia la pendiente.</p>

<h3>Convexidad y concavidad: aclarar el convenio</h3>
<div class="box def"><b>Definición (convenio más extendido, el que usa la PAU)</b>
<ul><li>$f$ es <b>convexa</b> en un intervalo, forma <b>∪</b>, si en él la gráfica queda <b>por encima</b> de sus rectas tangentes (y el segmento que une dos puntos de la gráfica queda por encima de ella). Las pendientes van <b>aumentando</b>.</li>
<li>$f$ es <b>cóncava</b> en un intervalo, forma <b>∩</b>, si la gráfica queda <b>por debajo</b> de sus rectas tangentes. Las pendientes van <b>disminuyendo</b>.</li></ul></div>
<div class="box warn"><b>¡Cuidado con los convenios!</b>
Algunos libros (sobre todo antiguos) usan los nombres al revés: llaman «cóncava» a la forma ∪ («cóncava hacia arriba», vista desde abajo) y «convexa» a la ∩. Otros dicen «cóncava hacia arriba» / «cóncava hacia abajo». Para que tu respuesta sea inequívoca en el examen, <b>escribe siempre el símbolo</b>: «convexa (∪) en $(1,\infty)$», «cóncava (∩) en $(-1,1)$». Así el corrector no puede dudar.</div>

<h3>Criterio de la segunda derivada para la curvatura</h3>
<div class="box def"><b>Criterio</b>
Si $f$ es dos veces derivable en un intervalo abierto $I$:
<ul><li>$f''(x)\gt 0$ en $I$ $\Rightarrow$ $f'$ crece $\Rightarrow$ $f$ es <b>convexa (∪)</b> en $I$.</li>
<li>$f''(x)\lt 0$ en $I$ $\Rightarrow$ $f'$ decrece $\Rightarrow$ $f$ es <b>cóncava (∩)</b> en $I$.</li></ul></div>
<p>Regla mnemotécnica: <b>$f''\gt 0$ «sonríe» ∪</b>, $f''\lt 0$ «está triste» ∩. Es el mismo criterio que para los extremos: en un mínimo la curva es ∪ ($f''\gt0$) y en un máximo es ∩ ($f''\lt 0$).</p>
<div class="box tip"><b>Receta para estudiar la curvatura</b>
<ol><li>Dominio.</li>
<li>Calcula $f''(x)$ y <b>factorízala</b>.</li>
<li>Halla los puntos con $f''(x)=0$, donde $f''$ no existe y los puntos fuera del dominio.</li>
<li>Haz la tabla de signos de $f''$.</li>
<li>Concluye: $+$ ∪, $-$ ∩. Donde cambia la curvatura (y la función está definida y es continua) hay <b>punto de inflexión</b>.</li></ol></div>

<h3>Puntos de inflexión</h3>
<div class="box def"><b>Definición</b>
Un <b>punto de inflexión</b> es un punto $(x_0,f(x_0))$ de la gráfica, con $f$ continua en $x_0$, en el que la función <b>cambia de curvatura</b> (de ∪ a ∩ o al revés). En él la tangente «atraviesa» la curva.<br>
<b>Condición necesaria</b>: si $f$ tiene un punto de inflexión en $x_0$ y existe $f''(x_0)$, entonces $f''(x_0)=0$.</div>
<div class="box def"><b>Criterio de la tercera derivada</b>
Si $f''(x_0)=0$ y $f'''(x_0)\neq 0$, entonces $f$ tiene un <b>punto de inflexión</b> en $x_0$.<br>
Si también $f'''(x_0)=0$, se sigue derivando: si la primera derivada no nula en $x_0$ (a partir de la segunda) es de orden <b>impar</b>, hay inflexión; si es de orden <b>par</b>, no la hay (hay extremo si además $f'(x_0)=0$).</div>
<div class="box warn"><b>$f''(x_0)=0$ no basta</b>
$f(x)=x^4$: $f''(x)=12x^2$, $f''(0)=0$, pero $f''\ge 0$ a ambos lados: la función es ∪ en todo $\mathbb{R}$ y en $x=0$ hay un mínimo, <b>no</b> un punto de inflexión. Siempre comprueba el <b>cambio de signo</b> de $f''$ o usa $f'''$.</div>
<div class="box ex"><b>Inflexión con tangente horizontal</b>
$f(x)=x^3$: $f'(0)=0$, $f''(x)=6x$ cambia de signo en $0$ y $f'''(0)=6\neq 0$. En $(0,0)$ hay un <b>punto de inflexión de tangente horizontal</b> (punto «silla»): no es máximo ni mínimo.</div>

<h3>Ejemplos resueltos</h3>
<div class="worked"><div class="wt">Ejemplo resuelto 1 · polinómica</div>
<p>Estudia la curvatura y los puntos de inflexión de $f(x)=x^4-6x^2$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Derivadas:</b> $f'(x)=4x^3-12x$, $\;f''(x)=12x^2-12=12(x-1)(x+1)$.</li>
<li><b>Ceros de $f''$:</b> $x=-1$ y $x=1$.</li>
<li><b>Signo de $f''$:</b> positivo en $(-\infty,-1)$, negativo en $(-1,1)$ (por ejemplo $f''(0)=-12$), positivo en $(1,\infty)$.</li>
<li><b>Puntos de inflexión:</b> hay cambio de signo en $x=\pm1$. $f(\pm 1)=1-6=-5$. Comprobación: $f'''(x)=24x$, $f'''(\pm1)=\pm 24\neq 0$.</li>
</ol>
<p class="result">Resultado: convexa (∪) en $(-\infty,-1)\cup(1,\infty)$, cóncava (∩) en $(-1,1)$; puntos de inflexión $(-1,-5)$ y $(1,-5)$.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto 2 · campana de Gauss (Mat II)</div>
<p>Estudia la curvatura de $f(x)=e^{-x^2}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Primera derivada:</b> $f'(x)=-2x\,e^{-x^2}$ (máximo en $(0,1)$).</li>
<li><b>Segunda derivada (producto):</b> $f''(x)=-2e^{-x^2}+(-2x)(-2x)e^{-x^2}=(4x^2-2)\,e^{-x^2}$.</li>
<li><b>Ceros:</b> $e^{-x^2}\gt 0$, así que $4x^2-2=0\iff x=\pm\dfrac{1}{\sqrt2}=\pm\dfrac{\sqrt2}{2}\approx\pm0{,}71$.</li>
<li><b>Signo:</b> $4x^2-2\gt 0$ si $|x|\gt \frac{\sqrt2}{2}$ y $\lt 0$ si $|x|\lt\frac{\sqrt2}{2}$.</li>
<li><b>Ordenada:</b> $f\left(\pm\frac{\sqrt2}{2}\right)=e^{-1/2}=\dfrac{1}{\sqrt e}\approx 0{,}61$.</li>
</ol>
<p class="result">Resultado: ∪ en $\left(-\infty,-\frac{\sqrt2}{2}\right)\cup\left(\frac{\sqrt2}{2},\infty\right)$, ∩ en $\left(-\frac{\sqrt2}{2},\frac{\sqrt2}{2}\right)$; inflexión en $\left(\pm\frac{\sqrt2}{2},\frac{1}{\sqrt e}\right)$.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto 3 · parámetros (tipo PAU)</div>
<p>Halla $a$ y $b$ para que $f(x)=x^3+ax^2+bx$ tenga un punto de inflexión en $x=1$ con tangente horizontal.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Ecuaciones:</b> $f'(x)=3x^2+2ax+b$, $f''(x)=6x+2a$. Inflexión en $x=1$: $f''(1)=6+2a=0\Rightarrow a=-3$. Tangente horizontal: $f'(1)=3+2a+b=0\Rightarrow b=3$.</li>
<li><b>Función:</b> $f(x)=x^3-3x^2+3x=(x-1)^3+1$.</li>
<li><b>Comprobación:</b> $f'''(1)=6\neq0$, así que sí es punto de inflexión. $f(1)=1$.</li>
</ol>
<p class="result">Resultado: $a=-3$, $b=3$; punto de inflexión de tangente horizontal en $(1,1)$.</p></details></div>

<div class="box ex"><b>Ejemplo rápido con logaritmo</b>
$f(x)=\ln(x^2+1)$: $f'(x)=\dfrac{2x}{x^2+1}$, $f''(x)=\dfrac{2(x^2+1)-2x\cdot 2x}{(x^2+1)^2}=\dfrac{2(1-x^2)}{(x^2+1)^2}$. ∩ si $|x|\gt1$, ∪ si $|x|\lt 1$; inflexión en $(\pm1,\ln 2)$.</div>

<h3>Relación entre las gráficas de f, f′ y f″</h3>
<p>Un tipo de pregunta muy de examen te da <b>la gráfica de $f'$</b> (no la de $f$) y te pide deducir cosas de $f$. Hay que tener muy clara esta tabla:</p>
<div class="tw"><table class="t">
<tr><th>Si en la gráfica de $f'$ ves…</th><th>…entonces $f$…</th></tr>
<tr><td>$f'$ por encima del eje $OX$ ($f'\gt 0$)</td><td>es creciente</td></tr>
<tr><td>$f'$ por debajo del eje $OX$ ($f'\lt 0$)</td><td>es decreciente</td></tr>
<tr><td>$f'$ corta al eje pasando de $+$ a $-$</td><td>tiene un máximo relativo</td></tr>
<tr><td>$f'$ corta al eje pasando de $-$ a $+$</td><td>tiene un mínimo relativo</td></tr>
<tr><td>$f'$ toca el eje sin atravesarlo</td><td>tangente horizontal sin extremo (inflexión)</td></tr>
<tr><td>$f'$ creciente ($f''\gt0$)</td><td>es convexa ∪</td></tr>
<tr><td>$f'$ decreciente ($f''\lt0$)</td><td>es cóncava ∩</td></tr>
<tr><td>$f'$ tiene un máximo o un mínimo relativo</td><td>tiene un punto de inflexión</td></tr>
</table></div>
<div class="box warn"><b>No confundas</b>
Los <b>ceros</b> de $f'$ dan extremos de $f$; los <b>extremos</b> de $f'$ dan inflexiones de $f$. Y la gráfica de $f'$ no dice nada sobre la <b>altura</b> de $f$ (si $f$ es positiva, dónde corta al eje…): $f$ y $f+5$ tienen la misma derivada.</div>
<div class="worked"><div class="wt">Ejemplo resuelto 4 · leer la gráfica de f′ (tipo PAU)</div>
<p>La gráfica de la derivada $f'$ de una función $f$ es una parábola que corta al eje $OX$ en $x=-1$ y $x=2$, con las ramas hacia arriba y vértice en $x=\frac12$. Deduce la monotonía, los extremos y la curvatura de $f$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Signo de $f'$:</b> parábola hacia arriba con raíces $-1$ y $2$: $f'\gt 0$ en $(-\infty,-1)\cup(2,\infty)$ y $f'\lt 0$ en $(-1,2)$.</li>
<li><b>Monotonía y extremos de $f$:</b> crece en $(-\infty,-1)$, decrece en $(-1,2)$, crece en $(2,\infty)$. Máximo relativo en $x=-1$ (de $+$ a $-$), mínimo relativo en $x=2$.</li>
<li><b>Curvatura:</b> $f'$ decrece en $\left(-\infty,\frac12\right)$ y crece en $\left(\frac12,\infty\right)$, así que $f''\lt0$ y luego $f''\gt 0$: $f$ es ∩ en $\left(-\infty,\frac12\right)$ y ∪ en $\left(\frac12,\infty\right)$. Inflexión en $x=\frac12$ (vértice de $f'$).</li>
<li><b>Comprobación con fórmula:</b> por ejemplo $f'(x)=(x+1)(x-2)=x^2-x-2$ da $f(x)=\frac{x^3}{3}-\frac{x^2}{2}-2x+C$, que cumple todo lo anterior.</li>
</ol>
<p class="result">Resultado: máximo en $x=-1$, mínimo en $x=2$, ∩ en $(-\infty,\frac12)$, ∪ en $(\frac12,\infty)$, inflexión en $x=\frac12$. No se pueden dar las ordenadas.</p></details></div>
<p>Explora con el siguiente widget las tres gráficas a la vez: observa cómo los ceros de $f'$ coinciden con los extremos de $f$ y los ceros de $f''$ con las inflexiones.</p>
<div data-w="funcExplorer" data-o='{"f":"x^4-6x^2"}'></div>

<div class="box tip"><b>En la PAU de Madrid</b>
La curvatura suele pedirse junto con la monotonía en un ejercicio de estudio de funciones o como condición en un problema de parámetros («tiene un punto de inflexión en $x=1$»). Usa siempre ∪/∩ junto con la palabra, justifica con el signo de $f''$ y da los puntos de inflexión con sus dos coordenadas.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Estudia la curvatura de $f(x)=x^3-3x^2+2$.</p><details><summary>Ver solución</summary><p>$f''(x)=6x-6$. ∩ en $(-\infty,1)$, ∪ en $(1,\infty)$; inflexión en $(1,0)$ porque $f(1)=1-3+2=0$.</p></details></div>
<div class="q"><p>2. ¿Tiene $f(x)=\dfrac{1}{x}$ punto de inflexión?</p><details><summary>Ver solución</summary><p>$f''(x)=\dfrac{2}{x^3}$: ∩ en $(-\infty,0)$ y ∪ en $(0,\infty)$, pero $x=0$ no es del dominio: <b>no</b> hay punto de inflexión.</p></details></div>
<div class="q"><p>3. Si $f''(x)=(x-2)^2$, ¿hay inflexión en $x=2$?</p><details><summary>Ver solución</summary><p>No: $f''\ge 0$ a ambos lados de $2$, no cambia de signo. $f$ es ∪ en todo $\mathbb{R}$.</p></details></div>
<div class="q"><p>4. La gráfica de $f'$ es una recta decreciente que corta al eje en $x=3$. ¿Qué tiene $f$ en $x=3$? ¿Cómo es su curvatura?</p><details><summary>Ver solución</summary><p>$f'$ pasa de positiva a negativa: máximo relativo en $x=3$. Como $f'$ decrece, $f''\lt0$: $f$ es ∩ en todo $\mathbb{R}$, sin inflexiones.</p></details></div>
<div class="q"><p>5. Estudia la curvatura de $f(x)=x\,e^{x}$.</p><details><summary>Ver solución</summary><p>$f'(x)=(x+1)e^x$, $f''(x)=(x+2)e^x$. ∩ en $(-\infty,-2)$, ∪ en $(-2,\infty)$; inflexión en $\left(-2,-\frac{2}{e^2}\right)$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'optimizacion',
  title: 'Problemas de optimización',
  sub: 'Traducir un enunciado a una función de una variable y encontrar su máximo o mínimo justificándolo',
  html: R`
<p>Optimizar es encontrar <b>la mejor opción</b>: la caja de mayor volumen, la lata que gasta menos material, el precio que da más beneficio, el punto de una carretera más cercano a un pueblo… Matemáticamente siempre es lo mismo: <b>hallar el máximo o el mínimo absoluto de una función de una variable en un intervalo</b>. La dificultad no está en derivar, sino en <b>plantear</b> bien la función.</p>

<h3>El método completo, paso a paso</h3>
<div class="box tip"><b>Receta (apréndela de memoria)</b>
<ol>
<li><b>Dibuja</b> la situación y nombra las variables ($x$, $y$, $r$, $h$…) con sus unidades.</li>
<li><b>Función objetivo:</b> escribe la magnitud que hay que maximizar o minimizar en función de las variables. Ej.: $V=x\cdot y\cdot z$, $S=2\pi r^2+2\pi r h$, $B=I-C$.</li>
<li><b>Ligadura (condición):</b> escribe la relación entre las variables que da el enunciado («el volumen es 1 litro», «el perímetro es 40», «el punto está en la curva»).</li>
<li><b>Una sola variable:</b> despeja una variable en la ligadura y sustitúyela en la función objetivo.</li>
<li><b>Dominio:</b> indica los valores de la variable con sentido físico (longitudes positivas, $x\lt 6$ si no se puede cortar más de la mitad de una lámina, etc.).</li>
<li><b>Derivar e igualar a cero:</b> resuelve $f'(x)=0$ y quédate con las soluciones del dominio.</li>
<li><b>Justificar</b> que es máximo o mínimo: con $f''$, con la tabla de signos de $f'$ o comparando con los extremos del intervalo.</li>
<li><b>Responder a la pregunta</b> con todas las magnitudes pedidas y sus unidades («las dimensiones son…», «el beneficio máximo es…»).</li>
</ol></div>
<div class="box warn"><b>Donde se pierden puntos</b>
<ul><li>No justificar que el punto crítico es un máximo (o mínimo). <b>Siempre</b> hay que justificarlo.</li>
<li>Dar solo $x$ cuando piden «las dimensiones» o «el valor máximo».</li>
<li>No descartar soluciones sin sentido (longitudes negativas, $x=6$ que da una caja de volumen $0$).</li>
<li>Minimizar la distancia con raíz: es más cómodo minimizar $d^2$, que tiene el mínimo en el mismo punto (la raíz es creciente).</li></ul></div>
<div class="box tip"><b>Justificar en un intervalo abierto</b>
Si en el dominio $(a,b)$ solo hay <b>un</b> punto crítico y $f'$ pasa de $+$ a $-$, es el máximo <b>absoluto</b> en ese intervalo (no solo relativo). Merece la pena decirlo: «como es el único punto crítico y $f$ crece antes y decrece después, es el máximo absoluto».</div>

<h3>Ejemplo 1: la caja sin tapa</h3>
<div class="worked"><div class="wt">Ejemplo resuelto 1 · geometría</div>
<p>De una lámina cuadrada de cartón de 12 dm de lado se cortan cuatro cuadrados iguales en las esquinas y se doblan los bordes para formar una caja sin tapa. ¿Cuánto debe medir el lado del cuadrado cortado para que el volumen sea máximo? ¿Cuál es ese volumen?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Variables:</b> $x$ = lado del cuadrado cortado (altura de la caja). La base es un cuadrado de lado $12-2x$.</li>
<li><b>Función objetivo:</b> $V(x)=x(12-2x)^2=4x^3-48x^2+144x$. (Aquí la ligadura ya está incluida al escribir la base como $12-2x$.)</li>
<li><b>Dominio:</b> $x\gt 0$ y $12-2x\gt 0$, es decir, $x\in(0,6)$.</li>
<li><b>Derivada:</b> $V'(x)=12x^2-96x+144=12(x^2-8x+12)=12(x-2)(x-6)$. Se anula en $x=2$ y $x=6$; solo $x=2$ está en el dominio.</li>
<li><b>Justificación:</b> $V''(x)=24x-96$, $V''(2)=-48\lt 0$ ⇒ máximo. (Además $V'\gt0$ en $(0,2)$ y $V'\lt0$ en $(2,6)$: es el máximo absoluto.)</li>
<li><b>Valor:</b> $V(2)=2\cdot 8^2=128$ dm³.</li>
</ol>
<p class="result">Resultado: hay que cortar cuadrados de 2 dm de lado; la caja mide $8\times 8\times 2$ dm y su volumen máximo es 128 dm³ (128 litros).</p></details></div>
<div data-w="optimization"></div>

<h3>Ejemplo 2: la lata cilíndrica</h3>
<div class="worked"><div class="wt">Ejemplo resuelto 2 · geometría (tipo PAU)</div>
<p>Se quiere fabricar una lata cilíndrica cerrada de 1 litro (1000 cm³) de capacidad usando la menor cantidad posible de chapa. Halla el radio y la altura.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Variables:</b> $r$ = radio de la base, $h$ = altura (en cm).</li>
<li><b>Función objetivo:</b> superficie total (dos tapas + lateral) $S=2\pi r^2+2\pi r h$.</li>
<li><b>Ligadura:</b> $\pi r^2h=1000\Rightarrow h=\dfrac{1000}{\pi r^2}$.</li>
<li><b>Una variable:</b> $S(r)=2\pi r^2+2\pi r\cdot\dfrac{1000}{\pi r^2}=2\pi r^2+\dfrac{2000}{r}$, con dominio $r\gt 0$.</li>
<li><b>Derivada:</b> $S'(r)=4\pi r-\dfrac{2000}{r^2}=0\Rightarrow 4\pi r^3=2000\Rightarrow r^3=\dfrac{500}{\pi}\Rightarrow r=\sqrt[3]{\dfrac{500}{\pi}}\approx 5{,}42$ cm.</li>
<li><b>Justificación:</b> $S''(r)=4\pi+\dfrac{4000}{r^3}\gt 0$ para todo $r\gt0$ ⇒ mínimo (absoluto, por ser el único punto crítico y $S$ convexa).</li>
<li><b>Altura:</b> $h=\dfrac{1000}{\pi r^2}$. Como $\pi r^3=500$, $\pi r^2=\dfrac{500}{r}$ y $h=\dfrac{1000r}{500}=2r\approx 10{,}84$ cm.</li>
</ol>
<p class="result">Resultado: $r=\sqrt[3]{500/\pi}\approx 5{,}42$ cm y $h=2r\approx 10{,}84$ cm: la lata óptima tiene la altura igual al diámetro.</p></details></div>

<h3>Ejemplo 3: rectángulo inscrito</h3>
<div class="worked"><div class="wt">Ejemplo resuelto 3 · geometría con una curva</div>
<p>Se inscribe un rectángulo en el recinto limitado por la parábola $y=12-x^2$ y el eje $OX$, con un lado sobre el eje $OX$ y los otros dos vértices sobre la parábola. Halla las dimensiones del rectángulo de área máxima.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Dibujo y variables:</b> por simetría, los vértices son $(-x,0)$, $(x,0)$, $(x,12-x^2)$ y $(-x,12-x^2)$ con $x\gt0$. Base $2x$, altura $12-x^2$.</li>
<li><b>Función objetivo:</b> $A(x)=2x(12-x^2)=24x-2x^3$.</li>
<li><b>Dominio:</b> altura positiva ⇒ $x^2\lt 12$ ⇒ $x\in(0,\sqrt{12})=(0,2\sqrt3)$.</li>
<li><b>Derivada:</b> $A'(x)=24-6x^2=0\Rightarrow x^2=4\Rightarrow x=2$ (descartamos $x=-2$).</li>
<li><b>Justificación:</b> $A''(x)=-12x$, $A''(2)=-24\lt 0$ ⇒ máximo.</li>
<li><b>Dimensiones:</b> base $2x=4$, altura $12-4=8$; área $A(2)=32$.</li>
</ol>
<p class="result">Resultado: el rectángulo de área máxima mide 4 de base por 8 de altura, con área 32 u².</p></details></div>

<h3>Ejemplo 4: distancia mínima de un punto a una curva</h3>
<div class="worked"><div class="wt">Ejemplo resuelto 4 · distancia (Mat II)</div>
<p>Halla el punto de la curva $y=\sqrt{x}$ más cercano al punto $A(4,0)$ y calcula esa distancia mínima.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Punto genérico:</b> $P=(x,\sqrt x)$ con $x\ge 0$.</li>
<li><b>Función objetivo:</b> $d(x)=\sqrt{(x-4)^2+(\sqrt x-0)^2}$. Minimizamos su cuadrado: $D(x)=d^2=(x-4)^2+x=x^2-7x+16$.</li>
<li><b>Derivada:</b> $D'(x)=2x-7=0\Rightarrow x=\dfrac72$.</li>
<li><b>Justificación:</b> $D''(x)=2\gt 0$ ⇒ mínimo. En el extremo del dominio $x=0$, $D(0)=16$, mayor que el valor que vamos a obtener.</li>
<li><b>Valor:</b> $D\left(\frac72\right)=\frac{49}{4}-\frac{49}{2}+16=\frac{49-98+64}{4}=\frac{15}{4}$, luego $d=\sqrt{\frac{15}{4}}=\frac{\sqrt{15}}{2}\approx1{,}94$.</li>
</ol>
<p class="result">Resultado: el punto más cercano es $P\left(\frac72,\sqrt{\frac72}\right)\approx(3{,}5;\,1{,}87)$ y la distancia mínima es $\frac{\sqrt{15}}{2}$ u.</p></details></div>

<h3>Ejemplo 5: beneficio máximo (economía)</h3>
<div class="worked"><div class="wt">Ejemplo resuelto 5 · economía (CCSS y Mat II)</div>
<p>Una empresa vende cada unidad de su producto a $p=100-x$ euros, donde $x$ es el número de unidades producidas y vendidas al día ($0\le x\le 100$). El coste diario es $C(x)=x^2+20x+300$ euros. ¿Cuántas unidades debe producir para obtener el máximo beneficio? ¿A qué precio vende y cuál es ese beneficio?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Ingreso:</b> $I(x)=p\cdot x=(100-x)x=100x-x^2$.</li>
<li><b>Beneficio:</b> $B(x)=I(x)-C(x)=100x-x^2-x^2-20x-300=-2x^2+80x-300$.</li>
<li><b>Derivada:</b> $B'(x)=-4x+80=0\Rightarrow x=20$, que está en $[0,100]$.</li>
<li><b>Justificación:</b> $B''(x)=-4\lt 0$ ⇒ máximo. Comparando con los extremos: $B(0)=-300$, $B(100)=-20000+8000-300=-12300$, ambos menores.</li>
<li><b>Valores:</b> $B(20)=-800+1600-300=500$ €; precio $p=100-20=80$ €.</li>
</ol>
<p class="result">Resultado: debe producir 20 unidades diarias, venderlas a 80 € y obtiene un beneficio máximo de 500 € al día.</p></details></div>

<h3>Planteamientos típicos (función objetivo y ligadura)</h3>
<div class="tw"><table class="t">
<tr><th>Situación</th><th>Objetivo</th><th>Ligadura</th></tr>
<tr><td>Dos números de suma $S$ con producto máximo</td><td>$P=xy$</td><td>$x+y=S$</td></tr>
<tr><td>Rectángulo de perímetro fijo $p$ y área máxima</td><td>$A=xy$</td><td>$2x+2y=p$</td></tr>
<tr><td>Cercar un terreno junto a un río (solo 3 lados)</td><td>$A=xy$</td><td>$2x+y=L$</td></tr>
<tr><td>Depósito de base cuadrada sin tapa, volumen fijo, coste mínimo</td><td>$S=x^2+4xh$ (o coste $=k_1x^2+k_2\cdot4xh$)</td><td>$x^2h=V$</td></tr>
<tr><td>Punto de una curva a distancia mínima de $A$</td><td>$d^2=(x-a_1)^2+(f(x)-a_2)^2$</td><td>$y=f(x)$</td></tr>
<tr><td>Triángulo/rectángulo con vértice en una curva</td><td>área en función de $x$</td><td>$y=f(x)$</td></tr>
<tr><td>Beneficio de una empresa</td><td>$B=I-C$</td><td>precio–demanda</td></tr>
</table></div>
<div class="box tip"><b>Truco: comprobar el resultado</b>
Tras obtener el óptimo, prueba un valor algo mayor y otro algo menor: en un máximo la función debe dar valores más pequeños. Y piensa si el resultado es razonable (una lata de 1 litro con radio 5,4 cm lo es).</div>
<div class="box tip"><b>En la PAU de Madrid</b>
En Matemáticas II la optimización aparece como ejercicio completo de geometría (figuras, distancias, áreas) y en CCSS como problema de beneficio, coste o ingresos. Se puntúa por separado el <b>planteamiento</b> (función y dominio), el <b>cálculo</b> del punto crítico, la <b>justificación</b> del máximo/mínimo y la <b>respuesta</b> final con unidades.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Dos números positivos suman 20. ¿Cuáles hacen máximo su producto?</p><details><summary>Ver solución</summary><p>$P(x)=x(20-x)$, $P'(x)=20-2x=0\Rightarrow x=10$, $P''=-2\lt0$. Los números son $10$ y $10$, producto $100$.</p></details></div>
<div class="q"><p>2. ¿Qué número positivo hace mínima la suma de él mismo y su inverso?</p><details><summary>Ver solución</summary><p>$f(x)=x+\frac1x$, $f'(x)=1-\frac{1}{x^2}=0\Rightarrow x=1$, $f''(1)=2\gt0$: mínimo; la suma mínima es $2$.</p></details></div>
<div class="q"><p>3. Con 40 m de valla se cerca un terreno rectangular junto a un río (el lado del río no se valla). ¿Área máxima?</p><details><summary>Ver solución</summary><p>$2x+y=40$, $A=x(40-2x)$, $A'=40-4x=0\Rightarrow x=10$, $y=20$. Área máxima $200$ m² ($A''=-4\lt0$).</p></details></div>
<div class="q"><p>4. ¿Por qué se puede minimizar $d^2$ en vez de $d$?</p><details><summary>Ver solución</summary><p>Porque $d\ge0$ y la función $t\mapsto t^2$ es creciente para $t\ge0$: $d$ y $d^2$ alcanzan su mínimo en el mismo punto, y $d^2$ no tiene raíz, así que es más fácil de derivar.</p></details></div>
</div>
`
});

TOPIC({
  id: 'representacion',
  title: 'Representación gráfica de funciones',
  sub: 'Guion completo de estudio: dominio, simetrías, cortes, asíntotas, monotonía y curvatura para dibujar cualquier función',
  html: R`
<p>Representar una función es reunir <b>todo</b> lo aprendido en Análisis: límites para las asíntotas, derivadas para el crecimiento y la curvatura, y un poco de álgebra para los cortes y el signo. El objetivo no es un dibujo perfecto, sino un <b>esbozo correcto</b> coherente con todos los datos calculados.</p>

<h3>Guion de estudio</h3>
<div class="box tip"><b>Los pasos, en orden</b>
<ol>
<li><b>Dominio</b>: quita ceros de denominadores, radicandos negativos (raíces de índice par) y argumentos $\le 0$ de logaritmos.</li>
<li><b>Simetrías</b>: <b>par</b> si $f(-x)=f(x)$ (simétrica respecto al eje $OY$); <b>impar</b> si $f(-x)=-f(x)$ (simétrica respecto al origen). Si hay simetría, basta estudiar $x\ge0$.</li>
<li><b>Periodicidad</b>: solo en funciones trigonométricas ($f(x+T)=f(x)$).</li>
<li><b>Cortes con los ejes</b>: con $OY$, $(0,f(0))$ si $0\in\mathrm{Dom}$; con $OX$, resuelve $f(x)=0$.</li>
<li><b>Signo</b> de $f$: tabla con los ceros y los puntos fuera del dominio. Indica en qué zonas la gráfica va por encima o por debajo del eje.</li>
<li><b>Asíntotas</b> verticales, horizontales y oblicuas (con la posición de la curva respecto a ellas).</li>
<li><b>Ramas</b> infinitas: comportamiento cuando $x\to\pm\infty$ si no hay asíntota (ramas parabólicas).</li>
<li><b>Monotonía y extremos</b> con $f'$.</li>
<li><b>Curvatura y puntos de inflexión</b> con $f''$ (si no se complica en exceso o si te la piden).</li>
<li><b>Tabla de valores</b> con algunos puntos auxiliares y <b>dibujo</b>: primero asíntotas (en discontinuo), luego puntos notables, luego la curva.</li>
</ol></div>

<h3>Asíntotas: cálculo detallado</h3>
<div class="box def"><b>Asíntota vertical (AV)</b>
La recta $x=a$ es AV si $\displaystyle\lim_{x\to a^-}f(x)=\pm\infty$ o $\displaystyle\lim_{x\to a^+}f(x)=\pm\infty$. Candidatos: puntos que anulan el denominador (y no el numerador, o que tras simplificar siguen anulándolo) y bordes del dominio de logaritmos ($\ln x$ tiene AV $x=0$).<br>
<b>Calcula siempre los dos límites laterales</b> y su signo: te dicen si la curva sube o baja junto a la asíntota.</div>
<div class="box def"><b>Asíntota horizontal (AH)</b>
$y=L$ es AH si $\displaystyle\lim_{x\to+\infty}f(x)=L$ o $\displaystyle\lim_{x\to-\infty}f(x)=L$ (con $L$ finito). Estudia los dos lados por separado cuando haya exponenciales: $y=\frac{e^x}{x+1}$ tiene AH $y=0$ solo por la izquierda.</div>
<div class="box def"><b>Asíntota oblicua (AO)</b>
$y=mx+n$ (con $m\neq0$) es AO si existen y son finitos
$$m=\lim_{x\to\pm\infty}\frac{f(x)}{x},\qquad n=\lim_{x\to\pm\infty}\big(f(x)-mx\big).$$
En una <b>racional</b> hay AO cuando el grado del numerador es exactamente <b>uno más</b> que el del denominador; entonces se obtiene directamente <b>dividiendo</b>: el cociente es la asíntota.<br>
Por un mismo lado ($+\infty$ o $-\infty$) no puede haber a la vez AH y AO.</div>
<div class="tw"><table class="t">
<tr><th>Racional $\frac{P(x)}{Q(x)}$</th><th>Asíntota en $\pm\infty$</th></tr>
<tr><td>$\mathrm{gr}\,P\lt\mathrm{gr}\,Q$</td><td>AH $y=0$</td></tr>
<tr><td>$\mathrm{gr}\,P=\mathrm{gr}\,Q$</td><td>AH $y=\frac{\text{coef. principal de }P}{\text{coef. principal de }Q}$</td></tr>
<tr><td>$\mathrm{gr}\,P=\mathrm{gr}\,Q+1$</td><td>AO: el cociente de la división</td></tr>
<tr><td>$\mathrm{gr}\,P\ge\mathrm{gr}\,Q+2$</td><td>ninguna: ramas parabólicas</td></tr>
</table></div>
<div class="box tip"><b>Posición respecto a la asíntota</b>
Estudia el signo de $f(x)-(mx+n)$ (o de $f(x)-L$) para $x$ muy grande y muy negativo: si es positivo, la curva va <b>por encima</b>. En una racional, es el signo del resto entre el divisor.</div>
<p>Practica con distintas funciones racionales y exponenciales:</p>
<div data-w="asymptotes"></div>
<div class="box warn"><b>Errores frecuentes con asíntotas</b>
<ul><li>Decir que todo cero del denominador es AV: en $f(x)=\frac{x^2-1}{x-1}$, $x=1$ es una discontinuidad <b>evitable</b> (la función es $x+1$ con un agujero en $(1,2)$).</li>
<li>Olvidar estudiar $-\infty$ y $+\infty$ por separado con exponenciales, logaritmos o raíces.</li>
<li>Pensar que la curva nunca puede cortar a una asíntota horizontal u oblicua: sí puede (lo que no hace es cortar a una vertical).</li></ul></div>

<h3>Ejemplo completo 1: función racional</h3>
<div class="worked"><div class="wt">Ejemplo resuelto 1 · racional con asíntota oblicua (tipo PAU)</div>
<p>Representa gráficamente $f(x)=\dfrac{x^2}{x-1}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Dominio:</b> $x-1=0\iff x=1$. $\mathrm{Dom}\,f=\mathbb{R}\setminus\{1\}$.</li>
<li><b>Simetrías:</b> $f(-x)=\frac{x^2}{-x-1}$, que no es $f(x)$ ni $-f(x)$: ni par ni impar.</li>
<li><b>Cortes:</b> $f(0)=0$; $f(x)=0\iff x^2=0\iff x=0$. Único corte: el origen $(0,0)$.</li>
<li><b>Signo:</b> el numerador $x^2\ge 0$, así que el signo es el de $x-1$: $f\lt 0$ en $(-\infty,0)\cup(0,1)$ y $f\gt0$ en $(1,\infty)$.</li>
<li><b>AV $x=1$:</b> $\displaystyle\lim_{x\to1^-}\frac{x^2}{x-1}=\frac{1}{0^-}=-\infty$, $\;\displaystyle\lim_{x\to1^+}\frac{x^2}{x-1}=\frac{1}{0^+}=+\infty$.</li>
<li><b>AH:</b> no hay, porque $\displaystyle\lim_{x\to\pm\infty}f(x)=\pm\infty$ (grado del numerador mayor).</li>
<li><b>AO:</b> $m=\displaystyle\lim_{x\to\infty}\frac{x^2}{x^2-x}=1$, $\;n=\displaystyle\lim_{x\to\infty}\left(\frac{x^2}{x-1}-x\right)=\lim_{x\to\infty}\frac{x}{x-1}=1$. AO: $y=x+1$ (en $\pm\infty$). Con la división: $x^2=(x-1)(x+1)+1$, así que $f(x)=x+1+\frac{1}{x-1}$.</li>
<li><b>Posición:</b> $f(x)-(x+1)=\frac{1}{x-1}$: positivo si $x\to+\infty$ (curva <b>encima</b> de la asíntota) y negativo si $x\to-\infty$ (<b>debajo</b>).</li>
<li><b>Monotonía:</b> $f'(x)=\dfrac{2x(x-1)-x^2}{(x-1)^2}=\dfrac{x^2-2x}{(x-1)^2}=\dfrac{x(x-2)}{(x-1)^2}$. Ceros: $x=0$, $x=2$; además $x=1$ fuera del dominio. Signo: $+$ en $(-\infty,0)$, $-$ en $(0,1)$ y en $(1,2)$, $+$ en $(2,\infty)$. Máximo relativo $(0,0)$, mínimo relativo $(2,4)$ pues $f(2)=\frac{4}{1}=4$.</li>
<li><b>Curvatura:</b> derivando $f(x)=x+1+(x-1)^{-1}$: $f'(x)=1-(x-1)^{-2}$, $f''(x)=\dfrac{2}{(x-1)^3}$. ∩ en $(-\infty,1)$, ∪ en $(1,\infty)$. Sin inflexión ($x=1$ no es del dominio).</li>
<li><b>Tabla de valores:</b> $f(-1)=-\frac12$, $f\left(\frac12\right)=-\frac12$, $f\left(\frac32\right)=\frac92$, $f(3)=\frac92$.</li>
<li><b>Dibujo:</b> traza en discontinuo $x=1$ e $y=x+1$. A la izquierda de $x=1$ la curva viene de $-\infty$ por debajo de la oblicua, sube hasta el máximo $(0,0)$ y cae a $-\infty$ junto a la AV (forma ∩). A la derecha baja desde $+\infty$ hasta el mínimo $(2,4)$ y luego sube acercándose a $y=x+1$ por encima (forma ∪).</li>
</ol>
<p class="result">Resultado: $\mathrm{Dom}=\mathbb{R}\setminus\{1\}$; AV $x=1$; AO $y=x+1$; máximo $(0,0)$, mínimo $(2,4)$; ∩ en $(-\infty,1)$, ∪ en $(1,\infty)$.</p></details></div>
<p>Comprueba el resultado en el explorador (mira cómo los ceros de $f'$ coinciden con los extremos):</p>
<div data-w="funcExplorer" data-o='{"f":"x^2/(x-1)"}'></div>

<h3>Ejemplo completo 2: función con logaritmo</h3>
<div class="worked"><div class="wt">Ejemplo resuelto 2 · logarítmica (Mat II)</div>
<p>Representa gráficamente $f(x)=\dfrac{\ln x}{x}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Dominio:</b> $\ln x$ exige $x\gt0$ y el denominador no se anula allí: $\mathrm{Dom}\,f=(0,+\infty)$.</li>
<li><b>Simetrías:</b> el dominio no es simétrico: ni par ni impar. No es periódica.</li>
<li><b>Cortes:</b> con $OY$ no hay ($0\notin\mathrm{Dom}$). Con $OX$: $\ln x=0\iff x=1$, punto $(1,0)$.</li>
<li><b>Signo:</b> $x\gt0$, así que el signo es el de $\ln x$: negativa en $(0,1)$, positiva en $(1,\infty)$.</li>
<li><b>AV:</b> $\displaystyle\lim_{x\to0^+}\frac{\ln x}{x}=\frac{-\infty}{0^+}=-\infty$. AV $x=0$ (por la derecha, hacia abajo).</li>
<li><b>AH:</b> $\displaystyle\lim_{x\to+\infty}\frac{\ln x}{x}=\left[\frac{\infty}{\infty}\right]\overset{\text{L'H}}{=}\lim_{x\to+\infty}\frac{1/x}{1}=0$. AH $y=0$ en $+\infty$; como $f\gt0$ para $x\gt1$, la curva se acerca <b>por encima</b>. No hay AO.</li>
<li><b>Monotonía:</b> $f'(x)=\dfrac{\frac1x\cdot x-\ln x}{x^2}=\dfrac{1-\ln x}{x^2}$. Se anula si $\ln x=1\iff x=e$. Creciente en $(0,e)$, decreciente en $(e,\infty)$. Máximo $\left(e,\frac1e\right)\approx(2{,}72;\,0{,}37)$.</li>
<li><b>Curvatura:</b> $f''(x)=\dfrac{-\frac1x\cdot x^2-(1-\ln x)\cdot 2x}{x^4}=\dfrac{-x-2x+2x\ln x}{x^4}=\dfrac{2\ln x-3}{x^3}$. Se anula en $x=e^{3/2}\approx4{,}48$. ∩ en $(0,e^{3/2})$, ∪ en $(e^{3/2},\infty)$. Inflexión en $\left(e^{3/2},\frac{3}{2e^{3/2}}\right)\approx(4{,}48;\,0{,}33)$.</li>
<li><b>Tabla de valores:</b> $f(0{,}5)=\frac{\ln 0{,}5}{0{,}5}\approx-1{,}39$, $f(1)=0$, $f(e)\approx0{,}37$, $f(10)=\frac{\ln10}{10}\approx0{,}23$.</li>
<li><b>Dibujo:</b> la curva sale de $-\infty$ pegada al eje $OY$, corta al eje $OX$ en $(1,0)$, sube hasta el máximo $(e,1/e)$, baja cambiando a ∪ en $x\approx4{,}48$ y se acerca a $y=0$ por arriba sin llegar a tocarlo.</li>
</ol>
<p class="result">Resultado: $\mathrm{Dom}=(0,\infty)$; corte $(1,0)$; AV $x=0$; AH $y=0$ en $+\infty$; máximo $(e,1/e)$; inflexión $(e^{3/2},\frac{3}{2}e^{-3/2})$.</p></details></div>

<div class="box ex"><b>Esquema rápido de otra función con exponencial</b>
$f(x)=x\,e^{-x}$: dominio $\mathbb{R}$; corte $(0,0)$; $f\lt 0$ si $x\lt 0$; AH $y=0$ en $+\infty$ (pues $\lim x/e^x=0$), rama $-\infty$ en $-\infty$; $f'=(1-x)e^{-x}$: máximo $(1,1/e)$; $f''=(x-2)e^{-x}$: inflexión $(2,2/e^2)$.</div>

<h3>Ramas parabólicas y otras situaciones</h3>
<ul>
<li>Si $\lim_{x\to\infty}f(x)=\infty$ y $\lim f(x)/x=\pm\infty$ (por ejemplo, polinomios de grado $\ge 2$, $e^x$), hay <b>rama parabólica</b> en la dirección del eje $OY$.</li>
<li>Si $\lim f(x)/x=0$ pero $f\to\infty$ (como $\sqrt x$ o $\ln x$), rama parabólica en la dirección del eje $OX$.</li>
<li>En funciones definidas <b>a trozos</b>, estudia cada trozo en su intervalo y la continuidad en los puntos de unión.</li>
<li>En funciones con <b>valor absoluto</b>, escríbela a trozos primero.</li>
</ul>
<div class="box warn"><b>Coherencia del dibujo</b>
Antes de entregar, revisa que el dibujo respeta todo: signo (por encima/debajo del eje), extremos en su sitio, asíntotas con la posición calculada. Un dibujo que contradice tus cálculos resta más que un dibujo incompleto.</div>
<div class="box tip"><b>En la PAU de Madrid</b>
En Matemáticas II suelen pedir apartados concretos (asíntotas, extremos, esbozo) de funciones racionales, exponenciales o logarítmicas. En CCSS las funciones son más sencillas (polinómicas o racionales de grado bajo), a menudo con la pregunta «representa la función usando la información anterior». No se exige precisión milimétrica, pero sí que estén las asíntotas y los puntos calculados.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Asíntotas de $f(x)=\dfrac{2x+1}{x-3}$.</p><details><summary>Ver solución</summary><p>AV $x=3$ ($-\infty$ por la izquierda, $+\infty$ por la derecha); AH $y=2$ en $\pm\infty$ (mismo grado, cociente de coeficientes principales).</p></details></div>
<div class="q"><p>2. Asíntota oblicua de $f(x)=\dfrac{x^2+1}{x-1}$.</p><details><summary>Ver solución</summary><p>$x^2+1=(x-1)(x+1)+2$, luego $f(x)=x+1+\frac{2}{x-1}$: AO $y=x+1$.</p></details></div>
<div class="q"><p>3. ¿Es par o impar $f(x)=\dfrac{x^3}{x^2+1}$?</p><details><summary>Ver solución</summary><p>$f(-x)=\frac{-x^3}{x^2+1}=-f(x)$: impar, simétrica respecto al origen.</p></details></div>
<div class="q"><p>4. Asíntotas de $f(x)=e^{x}-x$.</p><details><summary>Ver solución</summary><p>No hay AV. En $-\infty$: $e^x\to0$, $f(x)-(-x)=e^x\to 0$: AO $y=-x$. En $+\infty$: $f\to\infty$ y $f/x\to\infty$: rama parabólica.</p></details></div>
</div>
`
});

TOPIC({
  id: 'integrales',
  title: 'Integral indefinida e integrales inmediatas',
  sub: 'Primitivas, propiedades y la tabla de integrales inmediatas en forma compuesta, con los ajustes de constantes',
  html: R`
<p>Integrar es el proceso <b>inverso de derivar</b>: si conoces la velocidad de un coche y quieres saber la posición, si conoces el coste marginal y quieres el coste total, o si quieres calcular un área, necesitas «deshacer» una derivada. Por eso, para integrar bien hay que <b>derivar muy bien</b>: cada regla de integración es una regla de derivación leída al revés.</p>

<h3>Primitiva e integral indefinida</h3>
<div class="box def"><b>Definición</b>
$F$ es una <b>primitiva</b> de $f$ en un intervalo si $F'(x)=f(x)$ para todo $x$ del intervalo.<br>
Si $F$ es una primitiva, todas las demás son $F(x)+C$, con $C\in\mathbb{R}$ constante. El conjunto de todas ellas es la <b>integral indefinida</b>:
$$\int f(x)\,dx=F(x)+C.$$</div>
<div class="box ex"><b>Ejemplo</b>
$F(x)=x^3$, $G(x)=x^3+7$ y $H(x)=x^3-\pi$ son primitivas de $f(x)=3x^2$, porque las tres tienen derivada $3x^2$. Por tanto $\int 3x^2\,dx=x^3+C$.</div>
<div class="box warn"><b>No olvides la $+C$</b>
En una integral indefinida, la constante de integración forma parte del resultado. Escribirla es gratis; olvidarla puede costar décimas.</div>

<h3>Propiedades</h3>
<ul>
<li><b>Linealidad:</b> $\int\big(f(x)\pm g(x)\big)dx=\int f(x)\,dx\pm\int g(x)\,dx$ y $\int k\,f(x)\,dx=k\int f(x)\,dx$ ($k$ constante).</li>
<li>$\dfrac{d}{dx}\displaystyle\int f(x)\,dx=f(x)$ y $\displaystyle\int f'(x)\,dx=f(x)+C$.</li>
</ul>
<div class="box warn"><b>Lo que NO se puede hacer</b>
La integral de un producto <b>no</b> es el producto de las integrales: $\int x\,e^x\,dx\neq\int x\,dx\cdot\int e^x\,dx$. Lo mismo con cocientes: $\int\frac{1}{x^2+1}dx\neq\frac{1}{\int(x^2+1)dx}$. Para productos y cocientes hay que buscar una forma inmediata o usar un método (partes, racionales, cambio de variable).</div>

<h3>Tabla de integrales inmediatas (forma simple y compuesta)</h3>
<p>La forma <b>compuesta</b> es la importante: donde aparece $f(x)$ («lo de dentro») debe aparecer también multiplicando su derivada $f'(x)$. Es la regla de la cadena al revés.</p>
<div class="tw"><table class="t">
<tr><th>Tipo</th><th>Forma simple</th><th>Forma compuesta</th></tr>
<tr><td>Potencia ($n\neq-1$)</td><td>$\int x^n dx=\dfrac{x^{n+1}}{n+1}+C$</td><td>$\int f^n\,f'\,dx=\dfrac{f^{n+1}}{n+1}+C$</td></tr>
<tr><td>Logaritmo ($n=-1$)</td><td>$\int\dfrac{1}{x}dx=\ln|x|+C$</td><td>$\int\dfrac{f'}{f}dx=\ln|f|+C$</td></tr>
<tr><td>Raíz (caso de potencia)</td><td>$\int\dfrac{1}{\sqrt x}dx=2\sqrt x+C$</td><td>$\int\dfrac{f'}{\sqrt f}dx=2\sqrt f+C$</td></tr>
<tr><td>Exponencial $e$</td><td>$\int e^x dx=e^x+C$</td><td>$\int e^{f}f'\,dx=e^{f}+C$</td></tr>
<tr><td>Exponencial base $a$</td><td>$\int a^x dx=\dfrac{a^x}{\ln a}+C$</td><td>$\int a^{f}f'\,dx=\dfrac{a^{f}}{\ln a}+C$</td></tr>
<tr><td>Coseno</td><td>$\int\cos x\,dx=\mathrm{sen}\,x+C$</td><td>$\int\cos f\cdot f'\,dx=\mathrm{sen}\,f+C$</td></tr>
<tr><td>Seno</td><td>$\int\mathrm{sen}\,x\,dx=-\cos x+C$</td><td>$\int\mathrm{sen}\,f\cdot f'\,dx=-\cos f+C$</td></tr>
<tr><td>Tangente</td><td>$\int\dfrac{1}{\cos^2x}dx=\int(1+\mathrm{tg}^2x)dx=\mathrm{tg}\,x+C$</td><td>$\int\dfrac{f'}{\cos^2 f}dx=\mathrm{tg}\,f+C$</td></tr>
<tr><td>Arco seno</td><td>$\int\dfrac{1}{\sqrt{1-x^2}}dx=\mathrm{arcsen}\,x+C$</td><td>$\int\dfrac{f'}{\sqrt{1-f^2}}dx=\mathrm{arcsen}\,f+C$</td></tr>
<tr><td>Arco tangente</td><td>$\int\dfrac{1}{1+x^2}dx=\mathrm{arctg}\,x+C$</td><td>$\int\dfrac{f'}{1+f^2}dx=\mathrm{arctg}\,f+C$</td></tr>
</table></div>
<p>Dos útiles que salen de la tabla: $\int\mathrm{tg}\,x\,dx=-\ln|\cos x|+C$ (es $-\int\frac{-\mathrm{sen}\,x}{\cos x}dx$) y $\int\dfrac{dx}{a^2+x^2}=\dfrac1a\,\mathrm{arctg}\dfrac{x}{a}+C$.</p>
<div class="box tip"><b>Nota CCSS</b>
En Matemáticas Aplicadas a las CCSS II se trabajan sobre todo las inmediatas de potencias, logaritmos ($\frac{f'}{f}$) y exponenciales. Las trigonométricas inversas (arcsen, arctg) y la mayoría de trigonométricas son <b>solo de Matemáticas II</b>.</div>

<h3>Ajuste de constantes</h3>
<p>Muchas veces falta un número para tener exactamente $f'$. Como las constantes salen fuera de la integral, se <b>multiplica y divide</b> por el número que falte:</p>
$$\int x\,e^{x^2}dx=\frac12\int 2x\,e^{x^2}dx=\frac12e^{x^2}+C.$$
<div class="box warn"><b>Solo se pueden ajustar constantes</b>
Se puede multiplicar y dividir por un <b>número</b>, nunca por una expresión con $x$: $\int e^{x^2}dx$ <b>no</b> es $\frac{1}{2x}e^{x^2}$ (de hecho, esa integral no tiene primitiva elemental). Si falta una $x$, la integral no es inmediata.</div>

<h3>Ejemplos de inmediatas</h3>
<div class="tw"><table class="t">
<tr><th>Integral</th><th>Idea</th><th>Resultado</th></tr>
<tr><td>$\int(3x^2-4x+5)\,dx$</td><td>linealidad y potencias</td><td>$x^3-2x^2+5x+C$</td></tr>
<tr><td>$\int\left(\sqrt x+\dfrac{2}{x^3}\right)dx$</td><td>$x^{1/2}+2x^{-3}$</td><td>$\frac23x^{3/2}-\frac{1}{x^2}+C$</td></tr>
<tr><td>$\int\dfrac{x^2+1}{x}\,dx$</td><td>separar: $x+\frac1x$</td><td>$\frac{x^2}{2}+\ln|x|+C$</td></tr>
<tr><td>$\int(2x+1)^5dx$</td><td>potencia; $f'=2$</td><td>$\frac{(2x+1)^6}{12}+C$</td></tr>
<tr><td>$\int\dfrac{dx}{(x-3)^2}$</td><td>$(x-3)^{-2}$</td><td>$-\frac{1}{x-3}+C$</td></tr>
<tr><td>$\int x\sqrt{x^2+4}\,dx$</td><td>$\frac12\int 2x(x^2+4)^{1/2}$</td><td>$\frac13(x^2+4)^{3/2}+C$</td></tr>
<tr><td>$\int\dfrac{x}{x^2+1}\,dx$</td><td>$\frac12\frac{f'}{f}$</td><td>$\frac12\ln(x^2+1)+C$</td></tr>
<tr><td>$\int\dfrac{3}{2x-5}\,dx$</td><td>$\frac32\frac{2}{2x-5}$</td><td>$\frac32\ln|2x-5|+C$</td></tr>
<tr><td>$\int\dfrac{\ln x}{x}\,dx$</td><td>$f=\ln x$, $f'=\frac1x$</td><td>$\frac{(\ln x)^2}{2}+C$</td></tr>
<tr><td>$\int\dfrac{dx}{x\ln x}$</td><td>$\frac{f'}{f}$ con $f=\ln x$</td><td>$\ln|\ln x|+C$</td></tr>
<tr><td>$\int e^{3x}dx$</td><td>$\frac13\int3e^{3x}$</td><td>$\frac13e^{3x}+C$</td></tr>
<tr><td>$\int x\,e^{x^2}dx$</td><td>$\frac12\int 2x e^{x^2}$</td><td>$\frac12e^{x^2}+C$</td></tr>
<tr><td>$\int\dfrac{e^x}{e^x+1}\,dx$</td><td>$\frac{f'}{f}$</td><td>$\ln(e^x+1)+C$</td></tr>
<tr><td>$\int 2^x\,dx$</td><td>base $a$</td><td>$\frac{2^x}{\ln 2}+C$</td></tr>
<tr><td>$\int\mathrm{sen}(3x)\,dx$</td><td>$\frac13\int3\,\mathrm{sen}(3x)$</td><td>$-\frac13\cos(3x)+C$</td></tr>
<tr><td>$\int\cos x\,\mathrm{sen}^3x\,dx$</td><td>potencia de $\mathrm{sen}\,x$</td><td>$\frac{\mathrm{sen}^4x}{4}+C$</td></tr>
<tr><td>$\int\mathrm{tg}\,x\,dx$</td><td>$-\frac{-\mathrm{sen}\,x}{\cos x}$</td><td>$-\ln|\cos x|+C$</td></tr>
<tr><td>$\int\dfrac{dx}{1+4x^2}$</td><td>$\frac12\frac{2}{1+(2x)^2}$</td><td>$\frac12\mathrm{arctg}(2x)+C$</td></tr>
<tr><td>$\int\dfrac{dx}{x^2+9}$</td><td>$\frac19\frac{1}{1+(x/3)^2}$</td><td>$\frac13\mathrm{arctg}\frac{x}{3}+C$</td></tr>
<tr><td>$\int\dfrac{x}{\sqrt{1-x^4}}\,dx$</td><td>$\frac12\frac{2x}{\sqrt{1-(x^2)^2}}$</td><td>$\frac12\mathrm{arcsen}(x^2)+C$</td></tr>
</table></div>
<div class="box tip"><b>Cómo reconocer la inmediata</b>
<ol><li>¿Hay una función «dentro» de otra (un paréntesis elevado, una exponencial de algo, un logaritmo)? Llámala $f$.</li>
<li>Deriva mentalmente $f$. ¿Aparece $f'$ multiplicando (salvo constantes)? Entonces es inmediata.</li>
<li>¿Es un cociente cuyo numerador es (casi) la derivada del denominador? Es un logaritmo.</li>
<li>¿Un cociente con $1+(\ldots)^2$ abajo y la derivada de lo de dentro arriba? Arcotangente.</li></ol></div>

<div data-w="primitiva"></div>

<h3>Primitiva que pasa por un punto</h3>
<p>Entre todas las primitivas $F(x)+C$, solo una pasa por un punto dado $(x_0,y_0)$. Se impone $F(x_0)+C=y_0$ y se despeja $C$.</p>
<div class="worked"><div class="wt">Ejemplo resuelto 1 · primitiva por un punto (CCSS y Mat II)</div>
<p>Halla la primitiva de $f(x)=3x^2-2x$ cuya gráfica pasa por el punto $(1,4)$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Primitivas:</b> $F(x)=\int(3x^2-2x)\,dx=x^3-x^2+C$.</li>
<li><b>Condición:</b> $F(1)=1-1+C=4\Rightarrow C=4$.</li>
<li><b>Comprobación:</b> $F'(x)=3x^2-2x$ ✓ y $F(1)=4$ ✓.</li>
</ol>
<p class="result">Resultado: $F(x)=x^3-x^2+4$.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto 2 · logaritmo (tipo PAU)</div>
<p>Halla $f$ sabiendo que $f'(x)=\dfrac{2x}{x^2+1}+e^{-x}$ y que $f(0)=3$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Integrar:</b> $\int\frac{2x}{x^2+1}dx=\ln(x^2+1)$ (forma $\frac{f'}{f}$; no hace falta valor absoluto porque $x^2+1\gt0$). $\int e^{-x}dx=-\int(-1)e^{-x}dx=-e^{-x}$.</li>
<li>$f(x)=\ln(x^2+1)-e^{-x}+C$.</li>
<li><b>Condición:</b> $f(0)=\ln 1-e^{0}+C=0-1+C=3\Rightarrow C=4$.</li>
</ol>
<p class="result">Resultado: $f(x)=\ln(x^2+1)-e^{-x}+4$.</p></details></div>

<h3>Primitiva con condiciones sobre la derivada</h3>
<p>Si te dan $f''$, hay que integrar <b>dos veces</b> y aparecen <b>dos constantes</b>, así que necesitas dos condiciones. Típicas: «la tangente en $x_0$ es horizontal» ($f'(x_0)=0$), «la tangente en $x_0$ tiene pendiente $m$» ($f'(x_0)=m$), «tiene un extremo en $x_0$», «pasa por el punto…».</p>
<div class="worked"><div class="wt">Ejemplo resuelto 3 · dos constantes (tipo PAU)</div>
<p>Halla la función $f$ tal que $f''(x)=6x-2$, su gráfica tiene tangente horizontal en $x=1$ y pasa por el punto $(1,3)$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Primera integración:</b> $f'(x)=\int(6x-2)dx=3x^2-2x+C_1$.</li>
<li><b>Tangente horizontal en $x=1$:</b> $f'(1)=3-2+C_1=0\Rightarrow C_1=-1$. Así $f'(x)=3x^2-2x-1$.</li>
<li><b>Segunda integración:</b> $f(x)=x^3-x^2-x+C_2$.</li>
<li><b>Pasa por $(1,3)$:</b> $f(1)=1-1-1+C_2=3\Rightarrow C_2=4$.</li>
<li><b>Comprobación:</b> $f''(x)=6x-2$ ✓; $f'(1)=0$ ✓; $f(1)=3$ ✓.</li>
</ol>
<p class="result">Resultado: $f(x)=x^3-x^2-x+4$.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto 4 · datos coherentes</div>
<p>De una función $f$ se sabe que $f'(x)=x\,e^{x^2}$. (a) ¿Puede ser $y=\frac12x+2$ la recta tangente a su gráfica en $x=0$? (b) Halla $f$ sabiendo que su gráfica pasa por $(0,2)$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>(a) Compatibilidad:</b> la pendiente de la tangente en $x=0$ debería ser $f'(0)=0\cdot e^0=0$, pero la recta dada tiene pendiente $\frac12$. <b>No es posible</b>: hay que revisar siempre que los datos sean coherentes.</li>
<li><b>(b) Primitivas:</b> $f(x)=\int x\,e^{x^2}dx=\frac12e^{x^2}+C$.</li>
<li>$f(0)=\frac12+C=2\Rightarrow C=\frac32$.</li>
</ol>
<p class="result">Resultado: (a) no; (b) $f(x)=\frac12e^{x^2}+\frac32$ (su tangente en $x=0$ es $y=2$).</p></details></div>

<div class="box warn"><b>Errores frecuentes</b>
<ul><li>$\int\frac{1}{x^2}dx=\ln x^2$ ✗. Es una potencia: $\int x^{-2}dx=-x^{-1}=-\frac1x$ ✓.</li>
<li>$\int\frac{1}{2x+1}dx=\ln|2x+1|$ ✗. Falta ajustar: $\frac12\ln|2x+1|$ ✓.</li>
<li>$\int e^{-x}dx=e^{-x}$ ✗. Es $-e^{-x}$ ✓.</li>
<li>$\int\mathrm{sen}\,x\,dx=\cos x$ ✗. Es $-\cos x$ ✓.</li>
<li>Olvidar el valor absoluto del logaritmo cuando el argumento puede ser negativo.</li></ul></div>
<div class="box tip"><b>Comprobación infalible</b>
Deriva tu resultado: debe dar exactamente el integrando. Lleva 30 segundos y detecta casi todos los errores de constantes y signos.</div>
<div class="box tip"><b>En la PAU de Madrid</b>
Las inmediatas aparecen como apartado propio («calcula la primitiva que pasa por…») y dentro de cualquier integral definida o cálculo de áreas. En Matemáticas II se combinan con los métodos del tema siguiente; en CCSS suelen ser polinómicas, $\frac{f'}{f}$ y exponenciales.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. $\displaystyle\int\frac{4x^3}{x^4+5}\,dx$</p><details><summary>Ver solución</summary><p>Es $\frac{f'}{f}$ con $f=x^4+5$: $\ln(x^4+5)+C$.</p></details></div>
<div class="q"><p>2. $\displaystyle\int\frac{2}{\sqrt{4x+1}}\,dx$</p><details><summary>Ver solución</summary><p>$\frac12\int\frac{4}{\sqrt{4x+1}}dx=\frac12\cdot2\sqrt{4x+1}=\sqrt{4x+1}+C$.</p></details></div>
<div class="q"><p>3. $\displaystyle\int x^2e^{x^3}\,dx$</p><details><summary>Ver solución</summary><p>$\frac13\int3x^2e^{x^3}dx=\frac13e^{x^3}+C$.</p></details></div>
<div class="q"><p>4. Halla la primitiva de $f(x)=\frac{1}{x}$ (con $x\gt0$) que pasa por $(e,5)$.</p><details><summary>Ver solución</summary><p>$F(x)=\ln x+C$, $F(e)=1+C=5\Rightarrow C=4$: $F(x)=\ln x+4$.</p></details></div>
<div class="q"><p>5. (Mat II) $\displaystyle\int\frac{\cos x}{1+\mathrm{sen}^2x}\,dx$</p><details><summary>Ver solución</summary><p>Arcotangente con $f=\mathrm{sen}\,x$: $\mathrm{arctg}(\mathrm{sen}\,x)+C$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'tecnicas-integracion',
  title: 'Métodos de integración',
  sub: 'Integración por partes, integrales racionales y cambio de variable, y cómo decidir qué método usar',
  html: R`
<p>Cuando una integral no es inmediata hay que <b>transformarla</b> hasta que lo sea. En 2º de Bachillerato se usan tres herramientas: integración <b>por partes</b> (para productos), descomposición de <b>funciones racionales</b> (cocientes de polinomios) y <b>cambio de variable</b>. Este tema es fundamentalmente de <b>Matemáticas II</b>; en CCSS solo se piden, como mucho, racionales muy sencillas que se reducen a logaritmos.</p>
<div class="box tip"><b>Nota CCSS</b>
La integración por partes, las racionales con raíces complejas o múltiples y el cambio de variable son <b>solo de Matemáticas II</b>. En CCSS basta con dominar las inmediatas y, como mucho, dividir polinomios antes de integrar.</div>

<h3>Integración por partes</h3>
<div class="box def"><b>Fórmula</b>
Procede de la derivada del producto, $(uv)'=u'v+uv'$:
$$\int u\,dv=u\,v-\int v\,du.$$
Se elige una parte $u$ (que se <b>deriva</b>: $du=u'\,dx$) y el resto $dv$ (que se <b>integra</b>: $v=\int dv$). Regla nemotécnica: «<b>un día vi una vaca vestida de uniforme</b>».</div>
<div class="box tip"><b>Regla ALPES para elegir $u$</b>
Se toma como $u$ la función que aparece <b>antes</b> en la lista:
<b>A</b>rco (arcsen, arctg) · <b>L</b>ogaritmos · <b>P</b>olinomios · <b>E</b>xponenciales · <b>S</b>enos y cosenos.<br>
La idea: $u$ debe simplificarse al derivar (un polinomio baja de grado, un logaritmo se convierte en una fracción) y $dv$ debe poder integrarse fácilmente.</div>

<div class="worked"><div class="wt">Ejemplo resuelto 1 · $\int x\,e^{x}\,dx$</div>
<p>Calcula $\displaystyle\int x\,e^{x}\,dx$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Elección (ALPES):</b> polinomio antes que exponencial: $u=x\Rightarrow du=dx$; $dv=e^x dx\Rightarrow v=e^x$.</li>
<li><b>Fórmula:</b> $\int x e^x dx=x e^x-\int e^x dx=x e^x-e^x+C$.</li>
<li><b>Comprobación:</b> $\big(e^x(x-1)\big)'=e^x(x-1)+e^x=x e^x$ ✓.</li>
</ol>
<p class="result">Resultado: $\int x e^x dx=e^x(x-1)+C$.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto 2 · $\int x\ln x\,dx$</div>
<p>Calcula $\displaystyle\int x\ln x\,dx$ ($x\gt0$).</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Elección:</b> logaritmo antes que polinomio: $u=\ln x\Rightarrow du=\frac1x dx$; $dv=x\,dx\Rightarrow v=\frac{x^2}{2}$.</li>
<li><b>Fórmula:</b> $\int x\ln x\,dx=\frac{x^2}{2}\ln x-\int\frac{x^2}{2}\cdot\frac1x\,dx=\frac{x^2}{2}\ln x-\int\frac{x}{2}dx=\frac{x^2}{2}\ln x-\frac{x^2}{4}+C$.</li>
<li><b>Comprobación:</b> $\left(\frac{x^2}{2}\ln x-\frac{x^2}{4}\right)'=x\ln x+\frac{x}{2}-\frac{x}{2}=x\ln x$ ✓.</li>
</ol>
<p class="result">Resultado: $\int x\ln x\,dx=\frac{x^2}{2}\ln x-\frac{x^2}{4}+C$.</p></details></div>
<div class="box ex"><b>Casos con «un solo factor»</b>
$\int\ln x\,dx$: $u=\ln x$, $dv=dx$, $v=x$: $x\ln x-\int x\cdot\frac1x dx=x\ln x-x+C$.<br>
$\int\mathrm{arctg}\,x\,dx$: $u=\mathrm{arctg}\,x$, $dv=dx$: $x\,\mathrm{arctg}\,x-\int\frac{x}{1+x^2}dx=x\,\mathrm{arctg}\,x-\frac12\ln(1+x^2)+C$.</div>

<div class="worked"><div class="wt">Ejemplo resuelto 3 · partes dos veces: $\int x^2\,\mathrm{sen}\,x\,dx$</div>
<p>Calcula $\displaystyle\int x^2\,\mathrm{sen}\,x\,dx$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Primera vez:</b> $u=x^2$, $du=2x\,dx$; $dv=\mathrm{sen}\,x\,dx$, $v=-\cos x$. $\;\int x^2\mathrm{sen}\,x\,dx=-x^2\cos x+\int 2x\cos x\,dx$.</li>
<li><b>Segunda vez</b> (el polinomio ha bajado de grado): $u=2x$, $du=2\,dx$; $dv=\cos x\,dx$, $v=\mathrm{sen}\,x$. $\;\int2x\cos x\,dx=2x\,\mathrm{sen}\,x-\int2\,\mathrm{sen}\,x\,dx=2x\,\mathrm{sen}\,x+2\cos x$.</li>
<li><b>Juntando:</b> $-x^2\cos x+2x\,\mathrm{sen}\,x+2\cos x+C$.</li>
<li><b>Comprobación:</b> derivando el resultado: $-2x\cos x+x^2\mathrm{sen}\,x+2\,\mathrm{sen}\,x+2x\cos x-2\,\mathrm{sen}\,x=x^2\mathrm{sen}\,x$ ✓.</li>
</ol>
<p class="result">Resultado: $\int x^2\mathrm{sen}\,x\,dx=(2-x^2)\cos x+2x\,\mathrm{sen}\,x+C$.</p></details></div>
<div class="box tip"><b>Regla práctica</b>
Con un polinomio de grado $n$ por una exponencial o un seno/coseno, hay que aplicar partes $n$ veces.</div>

<div class="worked"><div class="wt">Ejemplo resuelto 4 · integral cíclica: $\int e^{x}\cos x\,dx$</div>
<p>Calcula $I=\displaystyle\int e^{x}\cos x\,dx$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Primera vez:</b> $u=e^x$, $du=e^x dx$; $dv=\cos x\,dx$, $v=\mathrm{sen}\,x$. $\;I=e^x\mathrm{sen}\,x-\int e^x\mathrm{sen}\,x\,dx$.</li>
<li><b>Segunda vez</b> (manteniendo $u=e^x$, ¡no cambies el criterio!): $dv=\mathrm{sen}\,x\,dx$, $v=-\cos x$. $\;\int e^x\mathrm{sen}\,x\,dx=-e^x\cos x+\int e^x\cos x\,dx=-e^x\cos x+I$.</li>
<li><b>Ecuación en $I$:</b> $I=e^x\mathrm{sen}\,x-(-e^x\cos x+I)=e^x\mathrm{sen}\,x+e^x\cos x-I$.</li>
<li><b>Despejar:</b> $2I=e^x(\mathrm{sen}\,x+\cos x)\Rightarrow I=\dfrac{e^x(\mathrm{sen}\,x+\cos x)}{2}$.</li>
</ol>
<p class="result">Resultado: $\int e^x\cos x\,dx=\frac{e^x(\mathrm{sen}\,x+\cos x)}{2}+C$.</p></details></div>
<div class="box warn"><b>Errores típicos en partes</b>
<ul><li>Elegir mal $u$: con $u=e^x$ y $dv=x\,dx$ en $\int xe^x dx$ la integral se complica ($\frac{x^2}{2}e^x$…).</li>
<li>Olvidar el signo menos de la fórmula o el de $\int\mathrm{sen}\,x=-\cos x$.</li>
<li>En las cíclicas, cambiar el papel de $u$ en la segunda aplicación: se vuelve a la integral de partida con $0=0$.</li></ul></div>

<h3>Integrales racionales (cociente de polinomios)</h3>
<p>Para $\displaystyle\int\frac{P(x)}{Q(x)}dx$:</p>
<div class="box tip"><b>Receta</b>
<ol><li>Si $\mathrm{gr}\,P\ge\mathrm{gr}\,Q$, <b>divide</b>: $\frac{P}{Q}=C(x)+\frac{R(x)}{Q(x)}$ con $\mathrm{gr}\,R\lt\mathrm{gr}\,Q$. El cociente $C(x)$ se integra directamente.</li>
<li>Mira si el numerador es (salvo constante) la derivada del denominador: entonces es un <b>logaritmo</b> inmediato.</li>
<li>Si no, <b>factoriza</b> el denominador y descompón en <b>fracciones simples</b> según el tipo de raíces.</li></ol></div>
<div class="tw"><table class="t">
<tr><th>Raíces del denominador</th><th>Descomposición</th><th>Integra como</th></tr>
<tr><td>Reales simples: $(x-a)(x-b)$</td><td>$\frac{A}{x-a}+\frac{B}{x-b}$</td><td>logaritmos</td></tr>
<tr><td>Real múltiple: $(x-a)^2$</td><td>$\frac{A}{x-a}+\frac{B}{(x-a)^2}$</td><td>logaritmo + potencia</td></tr>
<tr><td>Sin raíces reales: $x^2+px+q$ con $p^2-4q\lt0$</td><td>$\frac{Mx+N}{x^2+px+q}$</td><td>logaritmo + arcotangente</td></tr>
</table></div>
<p>Para calcular los coeficientes: se iguala el numerador a la suma tras quitar denominadores y se dan a $x$ los valores de las raíces (y otros valores o se igualan coeficientes si hace falta).</p>

<div class="worked"><div class="wt">Ejemplo resuelto 5 · división previa (también CCSS)</div>
<p>Calcula $\displaystyle\int\frac{x^2+1}{x-1}\,dx$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Dividir</b> (grado 2 ≥ grado 1): $x^2+1=(x-1)(x+1)+2$, así que $\frac{x^2+1}{x-1}=x+1+\frac{2}{x-1}$.</li>
<li><b>Integrar:</b> $\int\left(x+1+\frac{2}{x-1}\right)dx=\frac{x^2}{2}+x+2\ln|x-1|+C$.</li>
</ol>
<p class="result">Resultado: $\frac{x^2}{2}+x+2\ln|x-1|+C$.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto 6 · raíces reales simples</div>
<p>Calcula $\displaystyle\int\frac{x+5}{x^2+x-2}\,dx$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Factorizar:</b> $x^2+x-2=0\Rightarrow x=\frac{-1\pm3}{2}$, $x=1$ y $x=-2$: $x^2+x-2=(x-1)(x+2)$.</li>
<li><b>Descomponer:</b> $\frac{x+5}{(x-1)(x+2)}=\frac{A}{x-1}+\frac{B}{x+2}\Rightarrow x+5=A(x+2)+B(x-1)$.</li>
<li><b>Coeficientes:</b> $x=1$: $6=3A\Rightarrow A=2$. $\;x=-2$: $3=-3B\Rightarrow B=-1$.</li>
<li><b>Integrar:</b> $\int\frac{2}{x-1}dx-\int\frac{1}{x+2}dx=2\ln|x-1|-\ln|x+2|+C$.</li>
</ol>
<p class="result">Resultado: $2\ln|x-1|-\ln|x+2|+C=\ln\dfrac{(x-1)^2}{|x+2|}+C$.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto 7 · raíz múltiple (Mat II)</div>
<p>Calcula $\displaystyle\int\frac{x^2+1}{x(x-1)^2}\,dx$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Descomponer:</b> $\frac{x^2+1}{x(x-1)^2}=\frac{A}{x}+\frac{B}{x-1}+\frac{C}{(x-1)^2}$, es decir, $x^2+1=A(x-1)^2+Bx(x-1)+Cx$.</li>
<li><b>Coeficientes:</b> $x=0$: $1=A$. $\;x=1$: $2=C$. Coeficiente de $x^2$: $1=A+B\Rightarrow B=0$.</li>
<li><b>Integrar:</b> $\int\frac{1}{x}dx+\int\frac{2}{(x-1)^2}dx=\ln|x|+2\cdot\frac{(x-1)^{-1}}{-1}=\ln|x|-\frac{2}{x-1}+C$.</li>
<li><b>Comprobación numérica</b> de la descomposición en $x=2$: $\frac{5}{2\cdot1}=2{,}5$ y $\frac12+0+\frac21=2{,}5$ ✓.</li>
</ol>
<p class="result">Resultado: $\ln|x|-\dfrac{2}{x-1}+C$.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto 8 · sin raíces reales: ln + arctg (Mat II)</div>
<p>Calcula $\displaystyle\int\frac{2x+3}{x^2+2x+5}\,dx$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Raíces:</b> $\Delta=4-20=-16\lt0$: no hay raíces reales. Completamos cuadrados: $x^2+2x+5=(x+1)^2+4$.</li>
<li><b>Buscar la derivada del denominador</b> ($2x+2$) en el numerador: $2x+3=(2x+2)+1$.</li>
<li><b>Separar:</b> $\int\frac{2x+2}{x^2+2x+5}dx+\int\frac{1}{(x+1)^2+4}dx$.</li>
<li><b>Primera:</b> $\frac{f'}{f}$: $\ln(x^2+2x+5)$ (argumento siempre positivo).</li>
<li><b>Segunda:</b> sacamos el 4: $\frac14\int\frac{1}{1+\left(\frac{x+1}{2}\right)^2}dx=\frac14\cdot2\int\frac{1/2}{1+\left(\frac{x+1}{2}\right)^2}dx=\frac12\,\mathrm{arctg}\frac{x+1}{2}$.</li>
</ol>
<p class="result">Resultado: $\ln(x^2+2x+5)+\frac12\,\mathrm{arctg}\dfrac{x+1}{2}+C$.</p></details></div>
<div class="box warn"><b>Errores típicos en racionales</b>
<ul><li>Descomponer sin dividir antes cuando el grado del numerador no es menor.</li>
<li>Con raíz doble, poner solo $\frac{B}{(x-a)^2}$ y olvidar el término $\frac{A}{x-a}$.</li>
<li>$\int\frac{B}{(x-a)^2}dx$ <b>no</b> es un logaritmo: es $-\frac{B}{x-a}$.</li></ul></div>

<h3>Cambio de variable (Mat II)</h3>
<div class="box def"><b>Método</b>
Se sustituye una expresión por una nueva variable, $t=g(x)$, se calcula $dt=g'(x)\,dx$ y se reescribe <b>toda</b> la integral en función de $t$ (sin que quede ninguna $x$). Se integra en $t$ y al final se <b>deshace el cambio</b>. En una integral definida se pueden cambiar también los límites y no deshacerlo.</div>
<div class="tw"><table class="t">
<tr><th>Si aparece…</th><th>Cambio típico</th></tr>
<tr><td>$\sqrt{ax+b}$ o $(ax+b)^n$ con otra $x$ fuera</td><td>$t=ax+b$ o $t=\sqrt{ax+b}$</td></tr>
<tr><td>Función de $e^x$ (cocientes con $e^x$, $e^{2x}$)</td><td>$t=e^x$, $dx=\frac{dt}{t}$</td></tr>
<tr><td>Función de $\ln x$ por $\frac1x$</td><td>$t=\ln x$</td></tr>
<tr><td>$\sqrt x$ mezclado con $x$</td><td>$t=\sqrt x$, $x=t^2$, $dx=2t\,dt$</td></tr>
</table></div>
<div class="worked"><div class="wt">Ejemplo resuelto 9 · $\int x\sqrt{x+1}\,dx$</div>
<p>Calcula $\displaystyle\int x\sqrt{x+1}\,dx$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Cambio:</b> $t=x+1\Rightarrow x=t-1$, $dx=dt$.</li>
<li><b>Reescribir:</b> $\int(t-1)\sqrt t\,dt=\int\left(t^{3/2}-t^{1/2}\right)dt=\frac25t^{5/2}-\frac23t^{3/2}+C$.</li>
<li><b>Deshacer:</b> $\frac25(x+1)^{5/2}-\frac23(x+1)^{3/2}+C$.</li>
</ol>
<p class="result">Resultado: $\frac25(x+1)^{5/2}-\frac23(x+1)^{3/2}+C$.</p></details></div>
<div class="worked"><div class="wt">Ejemplo resuelto 10 · cambio exponencial</div>
<p>Calcula $\displaystyle\int\frac{e^x}{e^{2x}+3e^x+2}\,dx$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Cambio:</b> $t=e^x\Rightarrow dt=e^x dx$. La integral queda $\int\frac{dt}{t^2+3t+2}$.</li>
<li><b>Racional:</b> $t^2+3t+2=(t+1)(t+2)$; $\frac{1}{(t+1)(t+2)}=\frac{1}{t+1}-\frac{1}{t+2}$ (con $t=-1$: $A=1$; con $t=-2$: $B=-1$).</li>
<li><b>Integrar:</b> $\ln|t+1|-\ln|t+2|=\ln\frac{t+1}{t+2}$ (positivos, pues $t=e^x\gt0$).</li>
</ol>
<p class="result">Resultado: $\ln\dfrac{e^x+1}{e^x+2}+C$.</p></details></div>
<div class="box ex"><b>Otro clásico</b>
$\displaystyle\int\frac{dx}{\sqrt x\,(1+x)}$: con $t=\sqrt x$, $x=t^2$, $dx=2t\,dt$: $\int\frac{2t\,dt}{t(1+t^2)}=2\,\mathrm{arctg}\,t=2\,\mathrm{arctg}\sqrt x+C$.</div>

<h3>Cómo elegir el método</h3>
<div class="box tip"><b>Árbol de decisión</b>
<ol>
<li>¿Es <b>inmediata</b> (o casi, ajustando constantes)? Hazla así. Prueba siempre esto primero.</li>
<li>¿Es un <b>cociente de polinomios</b>? Racional: divide si hace falta, busca $\frac{f'}{f}$ y si no, descompón.</li>
<li>¿Es un <b>producto</b> de funciones de distinto tipo (polinomio·exponencial, polinomio·trigonométrica, logaritmo·polinomio, exponencial·trigonométrica) o un $\ln x$ o $\mathrm{arctg}\,x$ solo? <b>Partes</b> con ALPES.</li>
<li>¿Hay raíces de expresiones lineales, exponenciales $e^x$ por todas partes o $\ln x$ con $\frac1x$? <b>Cambio de variable</b> (a menudo lleva a una racional).</li>
</ol></div>
<div class="tw"><table class="t">
<tr><th>Integral</th><th>Método</th></tr>
<tr><td>$\int x\cos(x^2)\,dx$</td><td>inmediata: $\frac12\mathrm{sen}(x^2)$</td></tr>
<tr><td>$\int x\cos x\,dx$</td><td>partes: $x\,\mathrm{sen}\,x+\cos x$</td></tr>
<tr><td>$\int\frac{2x}{x^2-1}dx$</td><td>inmediata (ln): $\ln|x^2-1|$</td></tr>
<tr><td>$\int\frac{2}{x^2-1}dx$</td><td>racional: $\ln|x-1|-\ln|x+1|$</td></tr>
<tr><td>$\int\frac{1}{x^2+1}dx$</td><td>inmediata: $\mathrm{arctg}\,x$</td></tr>
<tr><td>$\int x^3\ln x\,dx$</td><td>partes: $\frac{x^4}{4}\ln x-\frac{x^4}{16}$</td></tr>
</table></div>
<div class="box tip"><b>En la PAU de Madrid</b>
En Matemáticas II es muy habitual un apartado de integral por partes (a menudo definida) o racional, ya sea suelto o dentro de un cálculo de área. Muestra los pasos: elección de $u$ y $dv$, descomposición con los coeficientes, y <b>comprueba derivando</b> si te sobra tiempo.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. $\displaystyle\int x\,e^{2x}\,dx$</p><details><summary>Ver solución</summary><p>$u=x$, $dv=e^{2x}dx$, $v=\frac12e^{2x}$: $\frac{x}{2}e^{2x}-\frac14e^{2x}+C=\frac{e^{2x}(2x-1)}{4}+C$.</p></details></div>
<div class="q"><p>2. $\displaystyle\int\frac{dx}{x^2-4}$</p><details><summary>Ver solución</summary><p>$\frac{1}{(x-2)(x+2)}=\frac{1/4}{x-2}-\frac{1/4}{x+2}$: $\frac14\ln\left|\frac{x-2}{x+2}\right|+C$.</p></details></div>
<div class="q"><p>3. $\displaystyle\int\frac{3}{x^2+9}\,dx$</p><details><summary>Ver solución</summary><p>$3\cdot\frac13\mathrm{arctg}\frac x3=\mathrm{arctg}\frac{x}{3}+C$.</p></details></div>
<div class="q"><p>4. ¿Qué $u$ elegirías en $\int x^2\ln x\,dx$? Calcúlala.</p><details><summary>Ver solución</summary><p>$u=\ln x$ (L antes que P), $v=\frac{x^3}{3}$: $\frac{x^3}{3}\ln x-\int\frac{x^2}{3}dx=\frac{x^3}{3}\ln x-\frac{x^3}{9}+C$.</p></details></div>
<div class="q"><p>5. $\displaystyle\int\frac{\ln x}{x(1+\ln x)}\,dx$ (cambio $t=\ln x$).</p><details><summary>Ver solución</summary><p>$dt=\frac{dx}{x}$: $\int\frac{t}{1+t}dt=\int\left(1-\frac{1}{1+t}\right)dt=t-\ln|1+t|$, es decir $\ln x-\ln|1+\ln x|+C$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'definida',
  title: 'Integral definida y teorema fundamental',
  sub: 'Sumas de Riemann, regla de Barrow, teoremas del valor medio y fundamental del cálculo, y funciones definidas por integrales',
  html: R`
<p>La integral indefinida es una familia de funciones; la <b>integral definida</b> $\int_a^b f(x)\,dx$ es un <b>número</b>. Nació para calcular áreas de figuras curvas: se aproxima la región por rectángulos cada vez más finos y se pasa al límite. El gran descubrimiento de Newton y Leibniz es que ese límite se calcula con una <b>primitiva</b>: la integral definida y la derivada son operaciones inversas.</p>

<h3>Idea: sumas de Riemann</h3>
<p>Sea $f$ continua en $[a,b]$. Dividimos $[a,b]$ en $n$ subintervalos de anchura $\Delta x=\frac{b-a}{n}$ y en cada uno levantamos un rectángulo de altura $f(x_i)$ (con $x_i$ un punto del subintervalo). La suma de las áreas con signo es la <b>suma de Riemann</b>:
$$S_n=\sum_{i=1}^{n}f(x_i)\,\Delta x.$$
Cuando $n\to\infty$ las sumas se acercan a un mismo número, que es la integral definida:</p>
$$\int_a^b f(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^{n}f(x_i)\,\Delta x.$$
<div data-w="riemann"></div>
<div class="box def"><b>Interpretación geométrica</b>
Si $f\ge0$ en $[a,b]$, $\int_a^b f(x)\,dx$ es el <b>área</b> del recinto limitado por la gráfica, el eje $OX$ y las rectas $x=a$, $x=b$.<br>
Si $f$ toma valores negativos, las zonas bajo el eje <b>cuentan en negativo</b>: la integral es un «área con signo». (Por eso para calcular áreas hay que partir la integral, ver el tema de áreas.)</div>

<h3>Propiedades de la integral definida</h3>
<ul>
<li>$\int_a^a f(x)\,dx=0$ y $\int_b^a f(x)\,dx=-\int_a^b f(x)\,dx$.</li>
<li><b>Linealidad:</b> $\int_a^b(\alpha f+\beta g)=\alpha\int_a^b f+\beta\int_a^b g$.</li>
<li><b>Aditividad respecto al intervalo:</b> si $c\in[a,b]$, $\int_a^b f=\int_a^c f+\int_c^b f$. (Se usa con funciones a trozos.)</li>
<li><b>Monotonía:</b> si $f\le g$ en $[a,b]$, entonces $\int_a^b f\le\int_a^b g$. En particular, si $f\ge0$, $\int_a^b f\ge0$.</li>
<li><b>Simetría:</b> si $f$ es impar, $\int_{-a}^{a}f=0$; si es par, $\int_{-a}^{a}f=2\int_0^a f$.</li>
</ul>

<h3>Regla de Barrow</h3>
<div class="box def"><b>Regla de Barrow</b>
Si $f$ es continua en $[a,b]$ y $F$ es <b>cualquier</b> primitiva de $f$, entonces
$$\int_a^b f(x)\,dx=\big[F(x)\big]_a^b=F(b)-F(a).$$
(La constante $C$ se cancela, por eso no se escribe.)</div>
<div class="box ex"><b>Ejemplos</b>
$\displaystyle\int_0^2(3x^2-2x+1)\,dx=\big[x^3-x^2+x\big]_0^2=(8-4+2)-0=6$.<br>
$\displaystyle\int_0^{\pi}\mathrm{sen}\,x\,dx=\big[-\cos x\big]_0^{\pi}=-(-1)-(-1)=2$.<br>
$\displaystyle\int_0^1\frac{x}{x^2+1}\,dx=\left[\tfrac12\ln(x^2+1)\right]_0^1=\tfrac12\ln2$.</div>
<div class="worked"><div class="wt">Ejemplo resuelto 1 · Barrow con partes (Mat II)</div>
<p>Calcula $\displaystyle\int_0^1x\,e^{x}\,dx$ y $\displaystyle\int_1^e\ln x\,dx$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Primitiva de $xe^x$</b> (partes, $u=x$, $dv=e^xdx$): $e^x(x-1)$.</li>
<li><b>Barrow:</b> $\big[e^x(x-1)\big]_0^1=e\cdot0-e^0\cdot(-1)=0+1=1$.</li>
<li><b>Primitiva de $\ln x$</b> (partes, $u=\ln x$, $dv=dx$): $x\ln x-x$.</li>
<li><b>Barrow:</b> $\big[x\ln x-x\big]_1^e=(e\cdot1-e)-(1\cdot0-1)=0+1=1$.</li>
</ol>
<p class="result">Resultado: ambas integrales valen $1$.</p></details></div>
<div class="box warn"><b>Errores típicos con Barrow</b>
<ul><li>Restar al revés: es $F(b)-F(a)$, <b>arriba menos abajo</b>.</li>
<li>Olvidar el paréntesis al restar: $F(a)$ completo va con signo menos.</li>
<li>Aplicar Barrow si $f$ no es continua en $[a,b]$: $\int_{-1}^{1}\frac{dx}{x^2}$ <b>no</b> es $\big[-\frac1x\big]_{-1}^1=-2$ (¡sale negativa siendo $f\gt0$!): la función no está definida en $x=0$.</li>
<li>En un cambio de variable, o se cambian los límites o se deshace el cambio, pero no mezclar.</li></ul></div>

<h3>Teorema del valor medio del cálculo integral</h3>
<div class="box def"><b>Teorema</b>
Si $f$ es continua en $[a,b]$, existe al menos un $c\in[a,b]$ tal que
$$\int_a^b f(x)\,dx=f(c)\,(b-a).$$
El número $f(c)=\dfrac{1}{b-a}\displaystyle\int_a^b f(x)\,dx$ es el <b>valor medio</b> de $f$ en $[a,b]$: la altura del rectángulo con la misma base y la misma área.</div>
<div class="box ex"><b>Ejemplo</b>
$f(x)=x^2$ en $[0,3]$: $\int_0^3x^2dx=9$, así que el valor medio es $\frac{9}{3}=3$ y se alcanza cuando $c^2=3$, $c=\sqrt3\approx1{,}73\in[0,3]$.</div>

<h3>Teorema fundamental del cálculo y funciones integrales</h3>
<p>Fijado $a$, la <b>función integral</b> (o función área) asocia a cada $x$ el valor de la integral desde $a$ hasta $x$:
$$F(x)=\int_a^x f(t)\,dt.$$
Usamos $t$ como variable de integración para no confundirla con el extremo $x$.</p>
<div class="box def"><b>Teorema fundamental del cálculo</b>
Si $f$ es continua en $[a,b]$, la función $F(x)=\int_a^x f(t)\,dt$ es derivable en $(a,b)$ y
$$F'(x)=f(x).$$
Es decir, $F$ es una primitiva de $f$. (De aquí se deduce la regla de Barrow.)</div>
<div data-w="accumulate"></div>
<div class="box def"><b>Límites variables (regla de la cadena)</b>
Si $G(x)=\displaystyle\int_{h(x)}^{g(x)}f(t)\,dt$ con $f$ continua y $g$, $h$ derivables:
$$G'(x)=f\big(g(x)\big)\,g'(x)-f\big(h(x)\big)\,h'(x).$$</div>
<div class="tw"><table class="t">
<tr><th>Función</th><th>Derivada</th></tr>
<tr><td>$F(x)=\int_0^x e^{-t^2}dt$</td><td>$F'(x)=e^{-x^2}$</td></tr>
<tr><td>$F(x)=\int_0^{x^2}e^{-t^2}dt$</td><td>$F'(x)=e^{-x^4}\cdot2x$</td></tr>
<tr><td>$F(x)=\int_x^{3}\cos(t^2)\,dt$</td><td>$F'(x)=-\cos(x^2)$</td></tr>
<tr><td>$G(x)=\int_x^{x^2}\ln t\,dt$ ($x\gt0$)</td><td>$G'(x)=\ln(x^2)\cdot2x-\ln x=4x\ln x-\ln x$</td></tr>
</table></div>
<div class="box tip"><b>¿Por qué es útil?</b>
Permite estudiar funciones como $F(x)=\int_0^xe^{-t^2}dt$, cuya primitiva no se puede escribir con funciones elementales: aun así sabemos su derivada, su monotonía, sus extremos y su curvatura.</div>

<div class="worked"><div class="wt">Ejemplo resuelto 2 · extremos de una función integral (Mat II)</div>
<p>Sea $F(x)=\displaystyle\int_0^x(t^2-4t+3)\,dt$. Halla sus intervalos de monotonía y sus extremos relativos.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Teorema fundamental:</b> el integrando es continuo, luego $F'(x)=x^2-4x+3=(x-1)(x-3)$.</li>
<li><b>Signo:</b> $F'\gt0$ en $(-\infty,1)\cup(3,\infty)$ y $F'\lt0$ en $(1,3)$.</li>
<li><b>Clasificación:</b> $F''(x)=2x-4$; $F''(1)=-2\lt0$ (máximo), $F''(3)=2\gt0$ (mínimo).</li>
<li><b>Valores</b> (con Barrow): $F(x)=\frac{x^3}{3}-2x^2+3x$. $F(1)=\frac13-2+3=\frac43$; $F(3)=9-18+9=0$.</li>
</ol>
<p class="result">Resultado: $F$ crece en $(-\infty,1)\cup(3,\infty)$ y decrece en $(1,3)$; máximo $\left(1,\frac43\right)$, mínimo $(3,0)$.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto 3 · límite con función integral (Mat II, tipo PAU)</div>
<p>Calcula $\displaystyle\lim_{x\to0}\frac{\int_0^x\mathrm{sen}(t^2)\,dt}{x^3}$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Indeterminación:</b> numerador y denominador tienden a $0$ ($\int_0^0=0$): $\left[\frac00\right]$.</li>
<li><b>L'Hôpital + TFC:</b> la derivada del numerador es $\mathrm{sen}(x^2)$; la del denominador, $3x^2$. Queda $\displaystyle\lim_{x\to0}\frac{\mathrm{sen}(x^2)}{3x^2}$.</li>
<li><b>Infinitésimos:</b> $\mathrm{sen}(x^2)\sim x^2$, luego el límite es $\frac{x^2}{3x^2}=\frac13$.</li>
</ol>
<p class="result">Resultado: el límite vale $\frac13$.</p></details></div>

<h3>Integrales con parámetro</h3>
<p>Se calcula la integral con Barrow dejando el parámetro como si fuera un número; resulta una <b>ecuación</b> en el parámetro. No olvides descartar soluciones que no cumplan las condiciones del enunciado ($a\gt0$, etc.).</p>
<div class="worked"><div class="wt">Ejemplo resuelto 4 · halla a (CCSS y Mat II)</div>
<p>(a) Halla $a\gt0$ tal que $\displaystyle\int_0^a(2x+1)\,dx=6$. (b) Halla $k$ para que $\displaystyle\int_0^1(kx^2+x)\,dx=2$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>(a) Barrow:</b> $\big[x^2+x\big]_0^a=a^2+a=6\Rightarrow a^2+a-6=0\Rightarrow a=2$ o $a=-3$.</li>
<li>Como se pide $a\gt0$, $a=2$. (Comprobación: $4+2=6$ ✓.)</li>
<li><b>(b) Barrow:</b> $\left[\frac{kx^3}{3}+\frac{x^2}{2}\right]_0^1=\frac k3+\frac12=2\Rightarrow\frac k3=\frac32\Rightarrow k=\frac92$.</li>
</ol>
<p class="result">Resultado: (a) $a=2$; (b) $k=\frac92$.</p></details></div>
<div class="box warn"><b>Cuidado</b>
Que una integral valga $0$ no significa que el área sea $0$: $\int_{-1}^{1}x^3dx=0$ porque las dos zonas se compensan. Si el enunciado habla de <b>área</b>, mira el signo de la función.</div>
<div class="box tip"><b>En la PAU de Madrid</b>
En Matemáticas II aparecen integrales definidas sueltas (con partes o racionales), funciones integrales $F(x)=\int_a^x f$ (derivarlas, extremos, límites con L'Hôpital) y problemas con parámetros. En CCSS lo más habitual es la regla de Barrow con polinomios, logaritmos o exponenciales, a menudo para hallar un parámetro o un área.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. $\displaystyle\int_1^2\frac{1}{x^2}\,dx$</p><details><summary>Ver solución</summary><p>$\left[-\frac1x\right]_1^2=-\frac12+1=\frac12$.</p></details></div>
<div class="q"><p>2. $\displaystyle\int_0^{\ln2}e^{x}\,dx$</p><details><summary>Ver solución</summary><p>$e^{\ln2}-e^0=2-1=1$.</p></details></div>
<div class="q"><p>3. Deriva $F(x)=\displaystyle\int_1^{x^3}\frac{dt}{1+t^2}$.</p><details><summary>Ver solución</summary><p>$F'(x)=\frac{3x^2}{1+x^6}$.</p></details></div>
<div class="q"><p>4. ¿Cuál es el valor medio de $f(x)=2x$ en $[1,4]$?</p><details><summary>Ver solución</summary><p>$\frac{1}{3}\int_1^4 2x\,dx=\frac{16-1}{3}=5$, que se alcanza en $c=\frac52$.</p></details></div>
<div class="q"><p>5. Sin calcular primitivas, ¿cuánto vale $\displaystyle\int_{-2}^{2}x^5\cos x\,dx$?</p><details><summary>Ver solución</summary><p>El integrando es impar (impar por par) y el intervalo es simétrico: vale $0$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'areas',
  title: 'Cálculo de áreas con integrales',
  sub: 'Área bajo una curva, entre dos curvas y de recintos limitados por varias curvas y rectas, incluso con parámetros',
  html: R`
<p>La aplicación estrella de la integral definida en la PAU es el <b>cálculo de áreas</b> de recintos planos. La clave no es integrar (eso ya sabes hacerlo), sino <b>entender el recinto</b>: qué curvas lo limitan, dónde se cortan y cuál queda por encima. Un buen dibujo es la mitad del ejercicio.</p>

<h3>Área bajo una curva (con el eje OX)</h3>
<div class="box def"><b>Fórmula</b>
El área del recinto limitado por $y=f(x)$, el eje $OX$ y las rectas $x=a$, $x=b$ es
$$A=\int_a^b|f(x)|\,dx.$$
En la práctica: si $f\ge0$ es $\int_a^bf$; si $f\le0$ es $-\int_a^b f=\left|\int_a^bf\right|$; si cambia de signo, <b>se parte</b> en los puntos de corte con el eje.</div>
<div class="box tip"><b>Receta</b>
<ol><li>Halla los <b>cortes con el eje</b> $OX$: $f(x)=0$. Quédate con los que están en $[a,b]$.</li>
<li>Divide $[a,b]$ por esos puntos.</li>
<li>Calcula la integral en cada trozo y toma su <b>valor absoluto</b>.</li>
<li>Suma.</li></ol></div>
<div class="worked"><div class="wt">Ejemplo resuelto 1 · función que cambia de signo</div>
<p>Calcula el área del recinto limitado por $f(x)=x^2-2x$, el eje $OX$ y las rectas $x=0$ y $x=3$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Dibujo:</b> parábola con ramas hacia arriba, vértice en $(1,-1)$, corta al eje en $x=0$ y $x=2$. Entre $0$ y $2$ está <b>por debajo</b> del eje; entre $2$ y $3$, por encima.</li>
<li><b>Primitiva:</b> $F(x)=\frac{x^3}{3}-x^2$.</li>
<li><b>Trozo $[0,2]$:</b> $F(2)-F(0)=\frac83-4=-\frac43$. Área $\frac43$.</li>
<li><b>Trozo $[2,3]$:</b> $F(3)-F(2)=(9-9)-\left(-\frac43\right)=\frac43$. Área $\frac43$.</li>
<li><b>Suma:</b> $\frac43+\frac43=\frac83$.</li>
</ol>
<p class="result">Resultado: $A=\frac83\approx2{,}67$ u². (Ojo: $\int_0^3(x^2-2x)\,dx=0$, ¡que no es el área!)</p></details></div>

<h3>Área entre dos curvas</h3>
<div class="box def"><b>Fórmula</b>
Si $f(x)\ge g(x)$ en $[a,b]$, el área entre las gráficas es
$$A=\int_a^b\big(f(x)-g(x)\big)\,dx\qquad(\text{«la de arriba menos la de abajo»}).$$
No importa que estén por encima o por debajo del eje $OX$: solo cuenta cuál está encima. Si se cruzan dentro del intervalo, se parte por los puntos de corte.</div>
<div class="box tip"><b>Receta</b>
<ol><li>Puntos de corte: resuelve $f(x)=g(x)$.</li>
<li>En cada intervalo entre cortes, decide cuál va encima (evalúa en un punto intermedio).</li>
<li>Integra «arriba − abajo» en cada intervalo (o integra $f-g$ y toma valor absoluto en cada trozo).</li>
<li>Suma.</li></ol></div>
<div data-w="areaBetween" data-o='{"f":"4-x^2","g":"x+2"}'></div>
<div class="worked"><div class="wt">Ejemplo resuelto 2 · parábola y recta (CCSS y Mat II)</div>
<p>Calcula el área del recinto limitado por la parábola $y=4-x^2$ y la recta $y=x+2$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Dibujo descrito:</b> parábola con vértice $(0,4)$, ramas hacia abajo, cortes con $OX$ en $\pm2$. Recta de pendiente $1$ que pasa por $(-2,0)$ y $(0,2)$. El recinto es la «lente» entre ambas.</li>
<li><b>Cortes:</b> $4-x^2=x+2\iff x^2+x-2=0\iff x=-2$ o $x=1$. Puntos $(-2,0)$ y $(1,3)$.</li>
<li><b>¿Cuál va encima?</b> En $x=0$: parábola $4$, recta $2$: la parábola está encima.</li>
<li><b>Integral:</b> $A=\displaystyle\int_{-2}^{1}\big[(4-x^2)-(x+2)\big]dx=\int_{-2}^{1}(2-x-x^2)\,dx=\left[2x-\frac{x^2}{2}-\frac{x^3}{3}\right]_{-2}^{1}$.</li>
<li><b>Barrow:</b> en $1$: $2-\frac12-\frac13=\frac76$. En $-2$: $-4-2+\frac83=-\frac{10}{3}$. $A=\frac76+\frac{10}{3}=\frac{7+20}{6}=\frac{27}{6}=\frac92$.</li>
</ol>
<p class="result">Resultado: $A=\frac92=4{,}5$ u².</p></details></div>
<div class="box tip"><b>Atajo para comprobar (parábola y recta)</b>
El área entre una parábola $y=ax^2+\ldots$ y una recta que la corta en $x_1\lt x_2$ es $\frac{|a|\,(x_2-x_1)^3}{6}$. Aquí: $\frac{1\cdot3^3}{6}=\frac92$ ✓. Úsalo solo para comprobar; en el examen haz la integral.</div>

<h3>Recintos limitados por varias curvas y rectas</h3>
<p>Cuando el recinto lo limitan tres o más líneas (dos curvas y el eje, una curva y dos rectas…), la curva «de arriba» o «de abajo» <b>cambia</b> a lo largo del recinto. Hay que dividirlo en franjas verticales donde arriba y abajo sean siempre las mismas.</p>
<div class="worked"><div class="wt">Ejemplo resuelto 3 · tres fronteras (tipo PAU)</div>
<p>Calcula el área del recinto del primer cuadrante limitado por la parábola $y=x^2$, la recta $y=2-x$ y el eje $OX$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Cortes:</b> parábola y recta: $x^2=2-x\iff x^2+x-2=0\iff x=1$ (en el primer cuadrante), punto $(1,1)$. Parábola y eje: $(0,0)$. Recta y eje: $(2,0)$.</li>
<li><b>Dibujo descrito:</b> el recinto es un «triángulo curvo» con vértices $(0,0)$, $(1,1)$ y $(2,0)$. El techo es la parábola entre $x=0$ y $x=1$ y la recta entre $x=1$ y $x=2$; el suelo es siempre el eje $OX$.</li>
<li><b>Primera franja:</b> $\int_0^1x^2dx=\frac13$.</li>
<li><b>Segunda franja:</b> $\int_1^2(2-x)\,dx=\left[2x-\frac{x^2}{2}\right]_1^2=2-\frac32=\frac12$ (es un triángulo de base 1 y altura 1 ✓).</li>
<li><b>Suma:</b> $\frac13+\frac12=\frac56$.</li>
</ol>
<p class="result">Resultado: $A=\frac56$ u².</p></details></div>
<div class="box ex"><b>Curva, tangente y eje</b>
Recinto limitado por $y=x^2$, su tangente en $x=1$ y el eje $OY$. La tangente es $y=2x-1$ (pues $f(1)=1$, $f'(1)=2$). La parábola está siempre por encima de su tangente, así que $A=\int_0^1\big(x^2-(2x-1)\big)dx=\int_0^1(x-1)^2dx=\left[\frac{(x-1)^3}{3}\right]_0^1=\frac13$ u².</div>

<h3>Recintos con parámetro</h3>
<div class="worked"><div class="wt">Ejemplo resuelto 4 · halla el parámetro (tipo PAU)</div>
<p>Halla $a\gt0$ para que el área del recinto limitado por la parábola $y=x^2$ y la recta $y=ax$ sea $36$ u².</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Cortes:</b> $x^2=ax\iff x(x-a)=0\iff x=0$ o $x=a$.</li>
<li><b>¿Cuál va encima?</b> En $x=\frac a2$: recta $\frac{a^2}{2}$, parábola $\frac{a^2}{4}$: la recta va encima.</li>
<li><b>Área en función de $a$:</b> $A(a)=\displaystyle\int_0^a(ax-x^2)\,dx=\left[\frac{ax^2}{2}-\frac{x^3}{3}\right]_0^a=\frac{a^3}{2}-\frac{a^3}{3}=\frac{a^3}{6}$.</li>
<li><b>Ecuación:</b> $\frac{a^3}{6}=36\Rightarrow a^3=216\Rightarrow a=6$.</li>
</ol>
<p class="result">Resultado: $a=6$.</p></details></div>

<div class="box warn"><b>Errores frecuentes</b>
<ul><li>Integrar de $a$ a $b$ una función que cambia de signo sin partir: las áreas se compensan.</li>
<li>Restar «abajo − arriba»: sale negativo. Un área <b>nunca</b> es negativa; si te sale, revisa.</li>
<li>No calcular los puntos de corte y usar límites que no corresponden al recinto.</li>
<li>Olvidar las unidades: el resultado va en u² (unidades cuadradas).</li>
<li>En recintos con tres fronteras, usar una única integral cuando el «techo» cambia.</li></ul></div>
<div class="box tip"><b>En la PAU de Madrid</b>
Es un ejercicio casi fijo en ambas asignaturas: «calcula el área del recinto limitado por…», a veces precedido de «dibuja el recinto» o de hallar una recta tangente que forma parte de la frontera. Se puntúa: puntos de corte, planteamiento correcto de la(s) integral(es) (con el orden arriba−abajo), primitiva y Barrow, y resultado con unidades. Un esbozo del recinto ayuda mucho a que el corrector siga tu razonamiento.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Área limitada por $y=\ln x$, el eje $OX$ y la recta $x=e$.</p><details><summary>Ver solución</summary><p>$\ln x\ge0$ en $[1,e]$: $\int_1^e\ln x\,dx=\big[x\ln x-x\big]_1^e=1$ u².</p></details></div>
<div class="q"><p>2. Área entre $y=x^2$ e $y=x$.</p><details><summary>Ver solución</summary><p>Cortes $0$ y $1$; la recta va encima: $\int_0^1(x-x^2)dx=\frac12-\frac13=\frac16$ u².</p></details></div>
<div class="q"><p>3. Área entre $y=x^3$ y el eje $OX$ en $[-1,1]$.</p><details><summary>Ver solución</summary><p>Por simetría, $2\int_0^1x^3dx=2\cdot\frac14=\frac12$ u² (la integral sin partir daría $0$).</p></details></div>
<div class="q"><p>4. Área entre $y=4-x^2$ y el eje $OX$.</p><details><summary>Ver solución</summary><p>$\int_{-2}^{2}(4-x^2)dx=\left[4x-\frac{x^3}{3}\right]_{-2}^{2}=\frac{16}{3}+\frac{16}{3}=\frac{32}{3}$ u².</p></details></div>
</div>
`
});

TOPIC({
  id: 'economia',
  title: 'Aplicaciones a la economía y problemas en contexto',
  sub: 'Coste, ingreso y beneficio, coste medio y marginal, oferta y demanda y funciones a trozos con enunciado tipo PAU de CCSS',
  html: R`
<p>En Matemáticas Aplicadas a las CCSS II, las funciones casi siempre <b>significan algo</b>: el beneficio de una empresa, el número de visitantes de un museo, la concentración de un fármaco, la temperatura a lo largo del día… Las herramientas son las mismas (continuidad, derivadas, extremos, integrales), pero hay que <b>interpretar</b> cada resultado con las unidades del problema. Este tema también es útil en Matemáticas II, donde a veces aparecen problemas de optimización económica.</p>

<h3>Coste, ingreso y beneficio</h3>
<div class="box def"><b>Funciones básicas</b> (con $x$ = número de unidades producidas y vendidas)
<ul>
<li><b>Coste total</b>: $C(x)=C_F+C_V(x)$, suma del coste fijo $C_F=C(0)$ (alquiler, maquinaria) y el coste variable $C_V(x)$ (materias primas…).</li>
<li><b>Ingreso</b>: $I(x)=p\cdot x$, precio por cantidad. Si el precio depende de la demanda, $p=p(x)$ e $I(x)=p(x)\cdot x$.</li>
<li><b>Beneficio</b>: $B(x)=I(x)-C(x)$. Hay ganancias cuando $B(x)\gt0$; el <b>umbral de rentabilidad</b> es la $x$ con $B(x)=0$.</li>
</ul></div>
<div class="box def"><b>Coste medio y coste marginal</b>
<ul>
<li><b>Coste medio</b> (por unidad): $\overline{C}(x)=\dfrac{C(x)}{x}$.</li>
<li><b>Coste marginal</b>: $C_{Mg}(x)=C'(x)$. Aproxima el coste de producir <b>una unidad más</b>: $C(x+1)-C(x)\approx C'(x)$.</li>
<li>Análogamente, <b>ingreso marginal</b> $I'(x)$ y <b>beneficio marginal</b> $B'(x)$.</li>
<li>Propiedad: el coste medio es <b>mínimo</b> donde coincide con el coste marginal, $\overline C(x)=C'(x)$.</li>
<li>El beneficio es máximo donde $B'(x)=0$, es decir, donde <b>ingreso marginal = coste marginal</b>.</li>
</ul></div>

<h3>La derivada como tasa de cambio</h3>
<div class="box def"><b>Tasa de variación media e instantánea</b>
<ul><li><b>Tasa de variación media</b> (TVM) de $f$ en $[a,b]$: $\mathrm{TVM}=\dfrac{f(b)-f(a)}{b-a}$. Es la variación <b>media</b> por unidad de $x$ (pendiente de la recta secante).</li>
<li><b>Tasa de variación instantánea</b> en $x=a$: $f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}$. Es la velocidad de cambio <b>en ese instante</b>.</li></ul>
Las unidades de la derivada son <b>unidades de $f$ por unidad de $x$</b>: euros por unidad, miles de personas por hora, grados por minuto…</div>
<div class="box ex"><b>Interpretación</b>
Si $P(t)$ es la población de una ciudad (en miles) $t$ años después de 2020 y $P'(3)=1{,}5$, significa que en 2023 la población crecía a un ritmo de unos <b>1500 habitantes por año</b>. Si $P'(t)\lt0$, la población disminuye.</div>

<h3>Oferta y demanda</h3>
<p>La <b>función de demanda</b> $D(p)$ da la cantidad que los consumidores compran a precio $p$ (suele ser decreciente); la <b>función de oferta</b> $O(p)$, la cantidad que los productores ofrecen (suele ser creciente). El <b>precio de equilibrio</b> es el que iguala oferta y demanda: $O(p)=D(p)$.</p>
<div class="box ex"><b>Ejemplo</b>
$O(p)=2p-10$ y $D(p)=50-p$ (miles de unidades, $p$ en euros). Equilibrio: $2p-10=50-p\Rightarrow p=20$ €, con una cantidad de $30$ mil unidades. Si $p\gt20$ hay exceso de oferta; si $p\lt20$, exceso de demanda.</div>

<h3>Ejemplo 1: coste medio mínimo</h3>
<div class="worked"><div class="wt">Ejemplo resuelto 1 · coste medio y marginal</div>
<p>El coste de fabricar $x$ unidades de un producto es $C(x)=x^2+10x+400$ euros. (a) Halla el coste fijo y el coste marginal para $x=20$. (b) ¿Cuántas unidades hay que fabricar para que el coste medio por unidad sea mínimo? ¿Cuál es ese coste medio?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>(a) Coste fijo:</b> $C(0)=400$ €. <b>Coste marginal:</b> $C'(x)=2x+10$, $C'(20)=50$ €: fabricar la unidad 21 cuesta aproximadamente 50 €. (Exacto: $C(21)-C(20)=1051-1000=51$ €.)</li>
<li><b>(b) Coste medio:</b> $\overline C(x)=\dfrac{x^2+10x+400}{x}=x+10+\dfrac{400}{x}$, con $x\gt0$.</li>
<li><b>Derivada:</b> $\overline C'(x)=1-\dfrac{400}{x^2}=0\Rightarrow x^2=400\Rightarrow x=20$ (la solución negativa no tiene sentido).</li>
<li><b>Justificación:</b> $\overline C''(x)=\dfrac{800}{x^3}\gt0$ ⇒ mínimo.</li>
<li><b>Valor:</b> $\overline C(20)=20+10+20=50$ €/unidad. Observa que coincide con $C'(20)=50$: en el mínimo, coste medio = coste marginal.</li>
</ol>
<p class="result">Resultado: coste fijo 400 €; $C'(20)=50$ €; el coste medio es mínimo con 20 unidades y vale 50 € por unidad.</p></details></div>

<div data-w="beneficio"></div>

<h3>Ejemplo 2: beneficio máximo con precio variable</h3>
<div class="worked"><div class="wt">Ejemplo resuelto 2 · beneficio (tipo PAU CCSS)</div>
<p>Una empresa estima que si vende cada artículo a $p$ euros venderá $x=100-p$ artículos al mes ($0\le p\le100$). Cada artículo le cuesta 20 € y tiene unos costes fijos de 1200 € mensuales. (a) Expresa el beneficio mensual en función de $p$. (b) ¿A qué precio debe vender para que el beneficio sea máximo? ¿Cuál es ese beneficio? (c) ¿Entre qué precios tiene beneficios?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>(a)</b> Ingreso $I=p(100-p)$; coste $C=20(100-p)+1200$. Beneficio: $B(p)=p(100-p)-20(100-p)-1200=(p-20)(100-p)-1200=-p^2+120p-3200$.</li>
<li><b>(b) Derivada:</b> $B'(p)=-2p+120=0\Rightarrow p=60$ €. $B''(p)=-2\lt0$ ⇒ máximo. Además en los extremos $B(0)=-3200$ y $B(100)=-1200$, menores.</li>
<li><b>Valor:</b> $B(60)=-3600+7200-3200=400$ €. Se venden $100-60=40$ artículos.</li>
<li><b>(c)</b> $B(p)\gt0\iff p^2-120p+3200\lt0$. Raíces: $p=\frac{120\pm\sqrt{14400-12800}}{2}=\frac{120\pm40}{2}$, es decir, $p=40$ y $p=80$. Como la parábola $B$ tiene las ramas hacia abajo, $B\gt0$ entre ellas.</li>
</ol>
<p class="result">Resultado: $B(p)=-p^2+120p-3200$; beneficio máximo de 400 € al mes vendiendo a 60 €; hay beneficios si $40\lt p\lt80$ €.</p></details></div>

<h3>Funciones a trozos en contexto</h3>
<p>Es el ejercicio más típico de CCSS: una magnitud que evoluciona en el tiempo con una fórmula distinta en cada tramo. Preguntas habituales:</p>
<div class="tw"><table class="t">
<tr><th>Pregunta</th><th>Qué hay que hacer</th></tr>
<tr><td>«Halla $k$ para que la función sea continua» / «para que no haya saltos»</td><td>Igualar los límites laterales (o los valores) en los puntos de unión</td></tr>
<tr><td>«¿En qué momento se alcanza el máximo? ¿Cuánto vale?»</td><td>Derivar en cada trozo, puntos críticos <b>de cada trozo dentro de su intervalo</b>, puntos de unión y extremos del dominio; comparar valores</td></tr>
<tr><td>«¿Cuándo crece / decrece?»</td><td>Signo de la derivada en cada trozo</td></tr>
<tr><td>«Tasa de variación media entre $t=a$ y $t=b$»</td><td>$\frac{f(b)-f(a)}{b-a}$ usando el trozo correspondiente para cada valor</td></tr>
<tr><td>«¿Cuándo supera el valor $M$?»</td><td>Resolver $f(t)=M$ en cada trozo y estudiar el signo</td></tr>
<tr><td>«Representa la función»</td><td>Dibujar cada trozo solo en su intervalo</td></tr>
</table></div>
<div class="worked"><div class="wt">Ejemplo resuelto 3 · evolución temporal (tipo PAU CCSS)</div>
<p>El número de visitantes (en miles) de una feria, $t$ horas después de su apertura, viene dado por
$$V(t)=\begin{cases}-t^2+10t, &amp; 0\le t\le 6\\ k-6t, &amp; 6\lt t\le 10\end{cases}$$
(a) Halla $k$ para que $V$ sea continua. (b) ¿En qué intervalos aumenta y disminuye el número de visitantes? ¿Cuándo hay más visitantes y cuántos? (c) Calcula la tasa de variación media entre $t=2$ y $t=8$ e interprétala. (d) ¿Durante cuánto tiempo hay al menos 16 000 visitantes?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>(a) Continuidad en $t=6$:</b> cada trozo es un polinomio, continuo en su intervalo. $\lim_{t\to6^-}V(t)=-36+60=24$; $\lim_{t\to6^+}V(t)=k-36$. Igualando: $k-36=24\Rightarrow k=60$.</li>
<li><b>(b) Derivadas:</b> en $(0,6)$, $V'(t)=-2t+10$, que se anula en $t=5$: $V'\gt0$ en $(0,5)$ y $V'\lt0$ en $(5,6)$. En $(6,10)$, $V'(t)=-6\lt0$.</li>
<li><b>Monotonía:</b> aumenta en $(0,5)$ y disminuye en $(5,10)$. El máximo se alcanza en $t=5$: $V(5)=-25+50=25$ mil visitantes. (Comparación: $V(0)=0$, $V(6)=24$, $V(10)=60-60=0$.)</li>
<li><b>(c) TVM:</b> $V(2)=-4+20=16$; $V(8)=60-48=12$. $\mathrm{TVM}=\frac{12-16}{8-2}=-\frac46=-\frac23\approx-0{,}67$ miles de visitantes por hora. Entre las 2 y las 8 horas el número de visitantes bajó en promedio unas 667 personas por hora.</li>
<li><b>(d) $V(t)\ge16$:</b> primer trozo: $-t^2+10t=16\iff t^2-10t+16=0\iff t=2$ o $t=8$; en $[0,6]$ solo vale $t=2$, y $V\ge16$ en $[2,6]$. Segundo trozo: $60-6t\ge16\iff t\le\frac{44}{6}=\frac{22}{3}\approx7{,}33$. Así $V\ge16$ en $\left[2,\frac{22}{3}\right]$.</li>
<li><b>Duración:</b> $\frac{22}{3}-2=\frac{16}{3}\approx5{,}33$ horas, es decir, 5 horas y 20 minutos.</li>
</ol>
<p class="result">Resultado: $k=60$; crece en $(0,5)$ y decrece en $(5,10)$; máximo de 25 000 visitantes a las 5 horas; TVM $=-\frac23$ miles/hora; hay al menos 16 000 visitantes durante 5 h 20 min (de $t=2$ a $t=\frac{22}{3}$).</p></details></div>
<div class="box warn"><b>Errores frecuentes en problemas en contexto</b>
<ul><li>Dar un punto crítico que <b>no pertenece</b> al intervalo del trozo (como $t=8$ en el primer trozo).</li>
<li>Olvidar comparar con los puntos de unión y los extremos del dominio al buscar el máximo absoluto.</li>
<li>No interpretar: «$V'(3)=4$» debe acompañarse de «a las 3 horas el número de visitantes aumenta a un ritmo de 4000 por hora».</li>
<li>Responder sin unidades o confundir las unidades (miles, horas, euros).</li></ul></div>

<h3>De lo marginal a lo total: integrar</h3>
<p>Si se conoce el coste marginal, el coste total se obtiene <b>integrando</b> y fijando la constante con el coste fijo. Y la integral definida de una tasa da la <b>variación acumulada</b>:</p>
<div class="box ex"><b>Ejemplo</b>
Si $C'(x)=2x+10$ y los costes fijos son $400$ €, $C(x)=x^2+10x+400$. El aumento de coste al pasar de producir 10 a 20 unidades es $\int_{10}^{20}(2x+10)\,dx=\big[x^2+10x\big]_{10}^{20}=600-200=400$ €.</div>
<div class="box tip"><b>En la PAU de Madrid</b>
En CCSS es muy habitual un ejercicio con una función (a menudo a trozos) que describe una situación real: se piden parámetros para la continuidad, intervalos de crecimiento, máximos y mínimos con su interpretación, alguna tasa de variación y, a veces, una representación o un área. Responde siempre con una <b>frase en el contexto</b> y con unidades: es parte de la nota.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Si $B(x)=-x^2+40x-300$ (en euros), ¿cuántas unidades dan beneficio máximo y cuál es?</p><details><summary>Ver solución</summary><p>$B'(x)=-2x+40=0\Rightarrow x=20$, $B''=-2\lt0$. $B(20)=-400+800-300=100$ €.</p></details></div>
<div class="q"><p>2. ¿Cuál es el umbral de rentabilidad del ejercicio anterior?</p><details><summary>Ver solución</summary><p>$B(x)=0\iff x^2-40x+300=0\iff x=10$ o $x=30$. Hay beneficios entre 10 y 30 unidades; el umbral es 10 unidades.</p></details></div>
<div class="q"><p>3. Interpreta $T'(14)=-2$ si $T(t)$ es la temperatura en ºC a las $t$ horas.</p><details><summary>Ver solución</summary><p>A las 14:00 la temperatura está bajando a un ritmo de 2 ºC por hora.</p></details></div>
<div class="q"><p>4. Halla $a$ para que $f(t)=\begin{cases}at+2,&amp;0\le t\le3\\ t^2-1,&amp;3\lt t\le5\end{cases}$ sea continua.</p><details><summary>Ver solución</summary><p>$3a+2=9-1=8\Rightarrow a=2$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'estrategia-ana',
  title: 'Estrategia de examen: Análisis',
  sub: 'Tipos de ejercicio de Análisis en la PAU de Madrid, checklist por tipo, frases para justificar y cómo comprobar resultados',
  html: R`
<p>El bloque de Análisis (funciones, límites, derivadas e integrales) es el que más peso tiene en la PAU de Madrid, tanto en Matemáticas II como en Matemáticas Aplicadas a las CCSS II. Los ejercicios son muy <b>repetitivos en su estructura</b>: si conoces los tipos y lo que se puntúa en cada uno, puedes ganar muchos puntos con método y orden.</p>

<h3>Tipos de ejercicio más frecuentes</h3>
<div class="tw"><table class="t">
<tr><th>Tipo</th><th>Matemáticas II</th><th>CCSS II</th></tr>
<tr><td>Continuidad y derivabilidad con parámetros (función a trozos)</td><td>Muy frecuente</td><td>Frecuente (continuidad, sobre todo)</td></tr>
<tr><td>Límites e indeterminaciones (L'Hôpital, $1^\infty$)</td><td>Frecuente</td><td>Ocasional (asíntotas)</td></tr>
<tr><td>Teoremas (Bolzano, Rolle, valor medio)</td><td>Frecuente</td><td>Raro (Bolzano en algún caso)</td></tr>
<tr><td>Estudio y representación (asíntotas, monotonía, curvatura)</td><td>Muy frecuente</td><td>Frecuente, funciones sencillas</td></tr>
<tr><td>Recta tangente</td><td>Frecuente</td><td>Frecuente</td></tr>
<tr><td>Parámetros con condiciones (pasa por, extremo en, inflexión en)</td><td>Frecuente</td><td>Muy frecuente</td></tr>
<tr><td>Optimización</td><td>Frecuente (geometría)</td><td>Frecuente (economía)</td></tr>
<tr><td>Integrales (inmediatas, partes, racionales)</td><td>Muy frecuente</td><td>Inmediatas</td></tr>
<tr><td>Áreas de recintos</td><td>Muy frecuente</td><td>Muy frecuente</td></tr>
<tr><td>Funciones integrales $\int_a^xf(t)\,dt$</td><td>Ocasional</td><td>No</td></tr>
<tr><td>Problemas en contexto (funciones a trozos, economía)</td><td>Raro</td><td>Muy frecuente</td></tr>
</table></div>
<p>Esta tabla es orientativa: el modelo de examen puede variar de un año a otro, así que repasa siempre los modelos oficiales del curso.</p>

<h3>Checklist por tipo de ejercicio</h3>
<div class="box tip"><b>Continuidad / derivabilidad a trozos</b>
<ol><li>Cada trozo es continuo/derivable en su intervalo abierto (dilo).</li>
<li>En el punto de unión: $f(a)$, límites laterales; igualar ⇒ ecuación.</li>
<li>Derivabilidad: <b>primero</b> continuidad; luego derivadas laterales iguales.</li>
<li>Resolver el sistema de parámetros y comprobar.</li></ol></div>
<div class="box tip"><b>Monotonía, extremos, curvatura</b>
<ol><li>Dominio.</li><li>$f'$ factorizada; ceros y puntos sin derivada.</li><li>Tabla de signos con todos los puntos (incluidos los que no son del dominio).</li><li>Conclusión con intervalos y <b>puntos</b> $(x_0,f(x_0))$.</li><li>Lo mismo con $f''$ para la curvatura (∪/∩).</li></ol></div>
<div class="box tip"><b>Representación gráfica</b>
Dominio → simetrías → cortes → signo → asíntotas (con límites laterales y posición) → monotonía → curvatura → tabla de valores → dibujo coherente con todo.</div>
<div class="box tip"><b>Optimización</b>
Variables → función objetivo → ligadura → una variable → <b>dominio</b> → derivar → <b>justificar</b> (f″ o tabla, extremos del intervalo) → responder a lo que se pregunta con unidades.</div>
<div class="box tip"><b>Integrales y áreas</b>
<ol><li>Identifica el método (inmediata, partes, racional, cambio).</li>
<li>Muestra los pasos intermedios (elección de $u$, descomposición).</li>
<li>Para áreas: puntos de corte, quién va arriba, partir donde cambie, Barrow, u².</li>
<li>Comprueba la primitiva derivando.</li></ol></div>
<div class="box tip"><b>Problemas en contexto (CCSS)</b>
Lee las unidades; traduce cada pregunta a un cálculo; responde con una <b>frase</b> en el contexto («el beneficio máximo es de 400 € y se obtiene vendiendo a 60 €»).</div>

<h3>Frases para justificar</h3>
<p>El corrector necesita ver que <b>sabes por qué</b> haces cada cosa. Estas frases cortas valen oro:</p>
<ul>
<li>«$f$ es continua en $\mathbb{R}\setminus\{1\}$ por ser cociente de polinomios con denominador no nulo».</li>
<li>«Como $f'(x)\gt0$ en $(a,b)$, $f$ es estrictamente creciente en $(a,b)$».</li>
<li>«$f'(2)=0$ y $f''(2)\lt0$, luego $f$ tiene un máximo relativo en $x=2$».</li>
<li>«Como $x=2$ es el único punto crítico en $(0,6)$ y $f$ crece antes y decrece después, es el máximo absoluto».</li>
<li>«$f$ es continua en $[a,b]$ y $f(a)\cdot f(b)\lt0$; por el teorema de Bolzano existe $c\in(a,b)$ con $f(c)=0$».</li>
<li>«$e^{x}\gt0$ para todo $x$, así que el signo de $f'$ es el de $(x-1)$».</li>
<li>«Como $\lim_{x\to1^+}f(x)=+\infty$, la recta $x=1$ es asíntota vertical».</li>
<li>«En $(0,2)$ la gráfica de $f$ está por encima de la de $g$, luego el área es $\int_0^2(f-g)\,dx$».</li>
<li>«Por el teorema fundamental del cálculo, al ser $f$ continua, $F'(x)=f(x)$».</li>
</ul>

<h3>Cómo comprobar resultados</h3>
<div class="tw"><table class="t">
<tr><th>Has calculado…</th><th>Comprueba así</th></tr>
<tr><td>Una primitiva</td><td>Derívala: debe dar el integrando</td></tr>
<tr><td>Una descomposición en fracciones simples</td><td>Evalúa ambos lados en un valor de $x$ (por ejemplo $x=2$)</td></tr>
<tr><td>Un área</td><td>Debe ser positiva; compárala con un rectángulo o triángulo que la contenga</td></tr>
<tr><td>Parámetros</td><td>Sustitúyelos y comprueba todas las condiciones del enunciado</td></tr>
<tr><td>Un extremo</td><td>Evalúa $f$ en un punto algo a la izquierda y a la derecha</td></tr>
<tr><td>Una asíntota oblicua</td><td>Haz la división del polinomio</td></tr>
<tr><td>Una recta tangente</td><td>Debe pasar por $(a,f(a))$ y tener pendiente $f'(a)$</td></tr>
<tr><td>Una optimización</td><td>¿Es razonable el resultado? ¿Está en el dominio?</td></tr>
</table></div>
<div class="box tip"><b>Usa la calculadora con cabeza</b>
La calculadora científica permitida sirve para comprobar el valor de una integral definida, evaluar la función en puntos de prueba o verificar raíces. Pero la nota la da el <b>procedimiento escrito</b>: un resultado sin justificación apenas puntúa.</div>

<h3>Errores típicos del bloque</h3>
<div class="box warn"><b>Los que más se repiten</b>
<ul>
<li><b>Derivadas:</b> la regla de la cadena (olvidar multiplicar por la derivada de dentro), el signo de $\cos'=-\mathrm{sen}$, el cociente (orden de la resta).</li>
<li><b>Derivabilidad:</b> estudiar las derivadas laterales sin comprobar antes la continuidad.</li>
<li><b>Extremos:</b> confundir $f'(x_0)=0$ con «hay extremo»; no dar la ordenada.</li>
<li><b>Asíntotas:</b> no calcular los límites laterales; olvidar estudiar $-\infty$ y $+\infty$ por separado con exponenciales.</li>
<li><b>Optimización:</b> no justificar el máximo; no responder a lo que se pregunta.</li>
<li><b>Integrales:</b> olvidar la $+C$; no ajustar constantes; $\int\frac{1}{x^2}=\ln x^2$.</li>
<li><b>Áreas:</b> integrar sin partir donde cambia el signo; restar abajo − arriba.</li>
<li><b>Contexto:</b> puntos críticos fuera del intervalo; sin unidades ni interpretación.</li>
</ul></div>

<h3>Gestión del tiempo y presentación</h3>
<ul>
<li>Lee todo el examen al principio y empieza por el ejercicio que mejor domines.</li>
<li>Si un apartado depende de otro que no sabes hacer, <b>supón un resultado razonable</b> y continúa indicándolo («si $k$ fuera 2…»): los apartados siguientes también puntúan.</li>
<li>Escribe con orden: numera los apartados, recuadra los resultados.</li>
<li>No borres con tachones largos: una línea limpia y sigue.</li>
<li>Reserva los últimos minutos para comprobar primitivas, signos y unidades.</li>
</ul>
<div class="box tip"><b>En la PAU de Madrid</b>
Los criterios de corrección suelen repartir la puntuación de cada apartado entre <b>planteamiento</b>, <b>desarrollo</b> y <b>resultado</b>. Un error de cálculo aislado se penaliza poco si el planteamiento es correcto y lo que sigue es coherente con él. Por eso, aunque te equivoques en una cuenta, <b>termina el ejercicio</b>.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>1. Te piden estudiar la derivabilidad de una función a trozos con parámetros. ¿Qué compruebas primero?</p><details><summary>Ver solución</summary><p>La continuidad en el punto de unión: si no es continua, no es derivable. Después, que las derivadas laterales coincidan.</p></details></div>
<div class="q"><p>2. Has obtenido $\int\frac{dx}{x^2-1}=\frac12\ln\left|\frac{x-1}{x+1}\right|+C$. ¿Cómo lo compruebas?</p><details><summary>Ver solución</summary><p>Derivando: $\frac12\left(\frac{1}{x-1}-\frac{1}{x+1}\right)=\frac12\cdot\frac{2}{x^2-1}=\frac{1}{x^2-1}$ ✓.</p></details></div>
<div class="q"><p>3. En un problema de optimización con dominio $[0,10]$ obtienes un único punto crítico $x=4$ con $f''(4)\gt0$, y te piden el máximo. ¿Qué haces?</p><details><summary>Ver solución</summary><p>$x=4$ es un mínimo; el máximo absoluto estará en un extremo del intervalo: calcula $f(0)$ y $f(10)$ y quédate con el mayor.</p></details></div>
<div class="q"><p>4. ¿Qué frase usarías para justificar que $x=3$ es asíntota vertical de $f$?</p><details><summary>Ver solución</summary><p>«Como $\lim_{x\to3^-}f(x)=-\infty$ y $\lim_{x\to3^+}f(x)=+\infty$, la recta $x=3$ es asíntota vertical».</p></details></div>
</div>
`
});
