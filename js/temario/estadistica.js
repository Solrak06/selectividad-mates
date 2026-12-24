/* Temario · Bloque Estadística (inferencia) — Matemáticas Aplicadas a las CCSS II, PAU Madrid */

TOPIC({
  id: 'muestreo',
  title: 'Población, muestra y técnicas de muestreo',
  sub: 'Por qué se estudian muestras, cómo se eligen bien y qué diferencia hay entre parámetro y estadístico',
  html: R`
<p>Queremos conocer algo de un colectivo enorme: la estatura media de los jóvenes madrileños, el porcentaje de votantes de un partido, la duración media de las bombillas de una fábrica… Preguntar o medir a <b>todos</b> es caro, lento y a veces imposible (para saber cuánto dura una bombilla hay que fundirla). La <b>inferencia estadística</b> resuelve esto: estudia una parte pequeña, bien elegida, y a partir de ella saca conclusiones sobre el todo, <b>midiendo además cuánto se puede equivocar</b>.</p>

<h3>Población, muestra e individuos</h3>
<div class="box def"><b>Definiciones</b>
<ul>
<li><b>Población</b>: conjunto completo de individuos sobre los que queremos estudiar una característica. Su tamaño se denota $N$.</li>
<li><b>Individuo</b> o unidad estadística: cada elemento de la población (personas, piezas, familias, empresas…).</li>
<li><b>Muestra</b>: subconjunto de la población que se estudia realmente. Su tamaño se denota $n$.</li>
<li><b>Censo</b>: estudio de toda la población (sin muestreo).</li>
<li><b>Variable estadística</b>: característica que se mide (cuantitativa: peso, tiempo; cualitativa: opinión, sí/no).</li>
</ul></div>
<p>¿Por qué muestrear en lugar de hacer un censo?</p>
<ul>
<li><b>Coste y tiempo</b>: encuestar a 1000 personas es asumible; a 6 millones, no.</li>
<li><b>Pruebas destructivas</b>: control de calidad de bombillas, latas, airbags… si se prueban todas, no queda nada que vender.</li>
<li><b>Poblaciones infinitas o inaccesibles</b>: todas las piezas que fabricará una máquina, todos los peces de un lago.</li>
<li><b>Precisión suficiente</b>: una muestra bien elegida da resultados muy fiables y con un error que se puede <b>cuantificar</b> (lo veremos en los intervalos de confianza).</li>
</ul>

<h3>Parámetros y estadísticos</h3>
<div class="box def"><b>Parámetro frente a estadístico</b>
<ul>
<li>Un <b>parámetro</b> es un valor numérico que describe a la <b>población</b>. Es fijo pero normalmente <b>desconocido</b>: media poblacional $\mu$, desviación típica poblacional $\sigma$, proporción poblacional $p$.</li>
<li>Un <b>estadístico</b> es un valor calculado a partir de la <b>muestra</b>. Se conoce, pero <b>cambia de una muestra a otra</b>: media muestral $\bar x$, desviación típica muestral $s$, proporción muestral $\hat p$.</li>
</ul></div>
<div class="tw"><table class="t">
<tr><th>Medida</th><th>Población (parámetro)</th><th>Muestra (estadístico)</th></tr>
<tr><td>Media</td><td>$\mu$</td><td>$\bar x$</td></tr>
<tr><td>Desviación típica</td><td>$\sigma$</td><td>$s$</td></tr>
<tr><td>Proporción</td><td>$p$</td><td>$\hat p$</td></tr>
<tr><td>Tamaño</td><td>$N$</td><td>$n$</td></tr>
</table></div>
<p>Cuando un estadístico se usa para aproximar un parámetro se le llama <b>estimador</b>: $\bar x$ estima $\mu$ y $\hat p$ estima $p$. Como el estadístico depende de la muestra que salga al azar, es una <b>variable aleatoria</b> con su propia distribución (la <i>distribución muestral</i>), que estudiaremos en el siguiente tema.</p>

<h3>Muestreo aleatorio simple</h3>
<p>Para poder aplicar la teoría de la probabilidad, la muestra debe ser <b>aleatoria</b>: los individuos se eligen al azar, no a conveniencia.</p>
<div class="box def"><b>Muestreo aleatorio simple (m.a.s.)</b>Todos los individuos de la población tienen la <b>misma probabilidad</b> de ser elegidos y cada muestra posible de tamaño $n$ tiene la misma probabilidad de salir. Se numeran los individuos de $1$ a $N$ y se sortean $n$ números (bombo, tabla de números aleatorios, ordenador).</div>
<p>Es el más sencillo y el que se supone en todas las fórmulas de inferencia de este bloque. Su inconveniente: con poblaciones muy grandes es pesado numerar a todos, y puede salir una muestra «desequilibrada» por puro azar.</p>

<h3>Muestreo sistemático</h3>
<div class="box def"><b>Muestreo sistemático</b>Con los individuos ordenados en una lista, se calcula el <b>coeficiente de elevación</b> $k=\dfrac{N}{n}$ (redondeado a entero). Se elige al azar un número de arranque $a$ entre $1$ y $k$ y se toman los individuos $a,\ a+k,\ a+2k,\ \ldots,\ a+(n-1)k$.</div>
<div class="box ex"><b>Ejemplo</b>Una empresa tiene $N=840$ empleados y queremos una muestra de $n=35$. $k=840/35=24$. Si al azar sale $a=7$, la muestra la forman los empleados número $7,\,31,\,55,\,79,\ldots$ hasta el $7+34\cdot 24=823$.</div>
<div class="box warn"><b>Cuidado con la periodicidad</b>Si la lista tiene un patrón que se repite con el mismo periodo $k$ (por ejemplo, viviendas en las que cada 24 hay una de esquina, o turnos de trabajo que se repiten), el muestreo sistemático puede salir muy sesgado.</div>

<h3>Muestreo estratificado y afijación proporcional</h3>
<p>Cuando la población está formada por grupos claramente distintos respecto a lo que estudiamos (edades, cursos, zonas, sexos…), conviene asegurar que todos estén representados.</p>
<div class="box def"><b>Muestreo estratificado</b>Se divide la población en <b>estratos</b>: grupos <b>homogéneos por dentro</b> y distintos entre sí, que no se solapan y cubren toda la población. Después se toma una muestra aleatoria <b>dentro de cada estrato</b>.</div>
<p>¿Cuántos individuos tomar de cada estrato? Eso es la <b>afijación</b>. En la PAU casi siempre se pide la <b>afijación proporcional</b>: cada estrato aporta a la muestra la misma proporción que tiene en la población.</p>
$$n_i=n\cdot\frac{N_i}{N}\qquad\Longleftrightarrow\qquad \frac{n_1}{N_1}=\frac{n_2}{N_2}=\cdots=\frac{n}{N}$$
<p>donde $N_i$ es el tamaño del estrato $i$ y $n_i$ los individuos que se toman de él. (Otras afijaciones: <i>uniforme</i>, el mismo número en cada estrato; <i>óptima</i>, teniendo en cuenta también la variabilidad de cada estrato.)</p>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Un instituto tiene 1200 alumnos: 300 de 1º ESO, 280 de 2º ESO, 260 de 3º ESO, 200 de 4º ESO y 160 de Bachillerato. Se quiere seleccionar una muestra de 60 alumnos mediante muestreo aleatorio estratificado con afijación proporcional. ¿Cuántos alumnos hay que elegir de cada curso?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Fracción de muestreo:</b> $\dfrac{n}{N}=\dfrac{60}{1200}=0{,}05$. Es decir, se elige el $5\,\%$ de cada estrato.</li>
<li><b>Aplicar a cada estrato:</b> $300\cdot0{,}05=15$; $\;280\cdot0{,}05=14$; $\;260\cdot0{,}05=13$; $\;200\cdot0{,}05=10$; $\;160\cdot0{,}05=8$.</li>
<li><b>Comprobación:</b> $15+14+13+10+8=60$ ✓.</li>
<li><b>Selección:</b> dentro de cada curso se eligen los alumnos por muestreo aleatorio simple.</li>
</ol>
<p class="result">Resultado: 15, 14, 13, 10 y 8 alumnos respectivamente.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · estrato desconocido</div>
<p>En una ciudad hay tres barrios. En una muestra estratificada con afijación proporcional se han elegido 51 personas del barrio A, 39 del B y 30 del C. Si el barrio A tiene 850 habitantes, ¿cuántos habitantes tienen B y C y cuál es la población total?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Fracción de muestreo con el estrato conocido:</b> $\dfrac{n_A}{N_A}=\dfrac{51}{850}=0{,}06$.</li>
<li><b>La misma proporción en todos los estratos:</b> $N_B=\dfrac{39}{0{,}06}=650$, $\;N_C=\dfrac{30}{0{,}06}=500$.</li>
<li><b>Total:</b> $N=850+650+500=2000$, y la muestra es $n=51+39+30=120$; comprobamos $120/2000=0{,}06$ ✓.</li>
</ol>
<p class="result">Resultado: B tiene 650 habitantes, C tiene 500; la población total es de 2000.</p></details></div>

<div class="box tip"><b>Si no sale entero</b>Si $n_i$ no es entero, se redondea al entero más próximo y se comprueba que la suma sea $n$. Si no cuadra (por ejemplo, salen $26$; $15{,}5$; $8{,}5$ con $n=50$), se ajusta el estrato cuya parte decimal sea más dudosa y se explica brevemente en el examen.</div>

<div data-w="muestra"></div>

<h3>Muestreo por conglomerados y muestreos no aleatorios</h3>
<div class="box def"><b>Muestreo por conglomerados</b>La población está dividida de forma natural en grupos llamados <b>conglomerados</b> (aulas, manzanas de casas, municipios), cada uno parecido a una «mini-población» (heterogéneo por dentro). Se eligen al azar <b>algunos conglomerados completos</b> y se estudian todos sus individuos.</div>
<div class="tw"><table class="t">
<tr><th></th><th>Estratos</th><th>Conglomerados</th></tr>
<tr><td>Por dentro</td><td>Homogéneos</td><td>Heterogéneos (como la población)</td></tr>
<tr><td>¿Qué se sortea?</td><td>Individuos dentro de <b>todos</b> los estratos</td><td><b>Algunos</b> grupos enteros</td></tr>
<tr><td>Ventaja</td><td>Representa a todos los grupos; más precisión</td><td>Barato y cómodo (no hace falta lista de toda la población)</td></tr>
</table></div>
<p>Los muestreos <b>no aleatorios</b> (por conveniencia, «los que pasan por la calle», voluntarios que responden a una encuesta en internet, por cuotas elegidas a dedo) no permiten aplicar la teoría de probabilidad y suelen estar sesgados.</p>

<h3>Sesgo y representatividad</h3>
<div class="box def"><b>Sesgo</b>Una muestra está <b>sesgada</b> cuando el método de selección favorece sistemáticamente a una parte de la población, de modo que el resultado se desvía siempre en el mismo sentido. El sesgo <b>no se arregla aumentando $n$</b>: una muestra enorme pero mal elegida sigue siendo mala.</div>
<ul>
<li><b>Sesgo de selección</b>: preguntar por el uso del transporte público solo en una estación de metro.</li>
<li><b>Sesgo de no respuesta</b>: solo contestan los más interesados en el tema.</li>
<li><b>Sesgo de autoselección</b>: encuestas voluntarias en redes sociales.</li>
<li><b>Sesgo de medida</b>: preguntas mal formuladas o que inducen la respuesta.</li>
</ul>
<div class="box warn"><b>Error típico de examen</b>Confundir estratos con conglomerados, o justificar un tipo de muestreo con frases vagas. Di siempre <b>qué se sortea</b> y <b>por qué</b> ese método representa bien a la población.</div>

<div class="box tip"><b>En la PAU de Madrid</b>Lo habitual es un apartado corto: calcular el reparto de una muestra estratificada con afijación proporcional (o deducir el tamaño de un estrato a partir del reparto), o explicar si un procedimiento de muestreo es adecuado. Muestra siempre la fracción $n/N$ y comprueba que la suma de los $n_i$ es $n$.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>¿Es $\bar x$ un parámetro o un estadístico? ¿Y $\mu$?</p><details><summary>Ver solución</summary><p>$\bar x$ es un estadístico: se calcula con la muestra y cambia de una muestra a otra. $\mu$ es un parámetro: describe a la población, es fijo y normalmente desconocido.</p></details></div>
<div class="q"><p>Una población de 5000 personas tiene tres estratos de 2500, 1500 y 1000. Reparte una muestra de 200 con afijación proporcional.</p><details><summary>Ver solución</summary><p>$n/N=200/5000=0{,}04$. Estratos: $2500\cdot0{,}04=100$, $1500\cdot0{,}04=60$, $1000\cdot0{,}04=40$. Suma: $200$ ✓.</p></details></div>
<div class="q"><p>Una lista tiene 600 nombres y se quiere una muestra sistemática de 40. Si el arranque es el 9, ¿cuáles son los tres primeros elegidos y el último?</p><details><summary>Ver solución</summary><p>$k=600/40=15$. Elegidos: $9, 24, 39,\ldots$ y el último es $9+39\cdot15=594$.</p></details></div>
<div class="q"><p>Un periódico hace una encuesta en su web con 20000 respuestas. ¿Es mejor que una encuesta aleatoria de 1000 personas?</p><details><summary>Ver solución</summary><p>No necesariamente: la encuesta web tiene sesgo de autoselección (solo responden lectores de ese periódico interesados en el tema). Un tamaño grande no corrige el sesgo; la muestra aleatoria de 1000 es más fiable.</p></details></div>
</div>
`
});

TOPIC({
  id: 'media-muestral',
  title: 'Distribución de la media y de la proporción muestral',
  sub: 'Cómo se comporta X̄ al variar la muestra, el Teorema Central del Límite y cómo calcular probabilidades sobre medias y proporciones',
  html: R`
<p>Si tomamos muchas muestras distintas de la misma población, cada una dará una media $\bar x$ diferente. Esas medias no salen «de cualquier manera»: se agrupan alrededor de la media verdadera $\mu$, y cuanto mayor es la muestra, más apretadas están. Entender esta distribución es la clave de todo el bloque: con ella calcularemos probabilidades sobre medias y, después, construiremos los intervalos de confianza.</p>

<h3>La media muestral como variable aleatoria</h3>
<div class="box def"><b>Media muestral</b>Dada una muestra aleatoria simple $X_1,X_2,\ldots,X_n$ de una población con media $\mu$ y desviación típica $\sigma$, la <b>media muestral</b> es
$$\bar X=\frac{X_1+X_2+\cdots+X_n}{n}.$$
Es una variable aleatoria (depende de la muestra) que cumple
$$E(\bar X)=\mu\qquad\qquad \sigma(\bar X)=\frac{\sigma}{\sqrt n}.$$</div>
<p>Interpretación:</p>
<ul>
<li>$E(\bar X)=\mu$: en promedio, la media muestral «acierta». No tiene tendencia a pasarse ni a quedarse corta (es un estimador <b>insesgado</b>).</li>
<li>$\sigma/\sqrt n$, llamado <b>error típico</b> o <b>error estándar</b>, mide cuánto varían las medias de una muestra a otra. Es <b>menor</b> que $\sigma$: las medias varían menos que los datos individuales. Para reducirlo a la mitad hay que <b>cuadruplicar</b> $n$.</li>
</ul>

<h3>Población normal y Teorema Central del Límite</h3>
<div class="box def"><b>Distribución de $\bar X$</b>
<ul>
<li>Si la población es <b>normal</b>, $X\sim N(\mu,\sigma)$, entonces para <b>cualquier</b> $n$:
$$\bar X\sim N\!\left(\mu,\ \frac{\sigma}{\sqrt n}\right).$$</li>
<li><b>Teorema Central del Límite (TCL)</b>: si la población <b>no es normal</b> (o no sabemos cómo es) pero tiene media $\mu$ y desviación $\sigma$, y la muestra es grande ($n\ge30$), entonces <b>aproximadamente</b>
$$\bar X\approx N\!\left(\mu,\ \frac{\sigma}{\sqrt n}\right).$$</li>
</ul></div>
<p>El TCL es sorprendente: da igual que la población sea asimétrica, uniforme o rara; al promediar muchos datos, la media acaba teniendo forma de campana. Juega con la simulación: elige la forma de la población y el tamaño $n$ y observa cómo el histograma de las medias se vuelve normal y se estrecha.</p>
<div data-w="sampling"></div>
<div class="box warn"><b>Justifica siempre la normalidad</b>En el examen escribe por qué usas la normal: «como la población es normal…» o «como $n=64\ge30$, por el Teorema Central del Límite…». Si la población no es normal y $n\lt 30$, no se puede aplicar.</div>

<h3>Método: probabilidades sobre la media muestral</h3>
<ol>
<li>Identifica $\mu$, $\sigma$ y $n$. Justifica la normalidad (población normal o TCL).</li>
<li>Escribe la distribución: $\bar X\sim N(\mu,\sigma/\sqrt n)$ y calcula el error típico $\sigma/\sqrt n$.</li>
<li>Tipifica <b>con el error típico</b>: $Z=\dfrac{\bar X-\mu}{\sigma/\sqrt n}\sim N(0,1)$.</li>
<li>Usa la tabla de la $N(0,1)$ con las reglas habituales: $P(Z\gt a)=1-P(Z\le a)$; $P(Z\le -a)=1-P(Z\le a)$; $P(a\lt Z\lt b)=P(Z\le b)-P(Z\le a)$.</li>
</ol>

<div class="worked"><div class="wt">Ejemplo resuelto · P(X̄ &gt; k)</div>
<p>La estatura de los jóvenes de una ciudad sigue una distribución $N(170,\,10)$ cm. Se toma una muestra aleatoria de 25 jóvenes. ¿Cuál es la probabilidad de que su estatura media supere los 173 cm? Compárala con la probabilidad de que <b>un</b> joven supere los 173 cm.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Distribución de la media:</b> la población es normal, luego $\bar X\sim N\!\left(170,\ \frac{10}{\sqrt{25}}\right)=N(170,\ 2)$.</li>
<li><b>Tipificar:</b> $P(\bar X\gt 173)=P\!\left(Z\gt \dfrac{173-170}{2}\right)=P(Z\gt 1{,}5)$.</li>
<li><b>Tabla:</b> $P(Z\gt1{,}5)=1-P(Z\le 1{,}5)=1-0{,}9332=0{,}0668$.</li>
<li><b>Un solo joven:</b> $P(X\gt173)=P\!\left(Z\gt\frac{3}{10}\right)=P(Z\gt0{,}3)=1-0{,}6179=0{,}3821$.</li>
</ol>
<p class="result">Resultado: $P(\bar X\gt173)=0{,}0668$, mucho menor que $P(X\gt 173)=0{,}3821$: es fácil que una persona mida más de 173 cm, pero difícil que lo haga la media de 25.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · P(a &lt; X̄ &lt; b) con el TCL</div>
<p>El peso de los paquetes de una envasadora tiene media 500 g y desviación típica 40 g (no se sabe si es normal). Se toman muestras de 64 paquetes. Calcula la probabilidad de que el peso medio de una muestra esté entre 490 g y 510 g.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Justificación:</b> no sabemos si la población es normal, pero $n=64\ge30$, así que por el TCL $\bar X\approx N\!\left(500,\ \frac{40}{\sqrt{64}}\right)=N(500,\ 5)$.</li>
<li><b>Tipificar:</b> $P(490\lt\bar X\lt510)=P\!\left(\frac{490-500}{5}\lt Z\lt\frac{510-500}{5}\right)=P(-2\lt Z\lt 2)$.</li>
<li><b>Simetría:</b> $P(-2\lt Z\lt2)=2P(Z\le2)-1=2\cdot0{,}9772-1=0{,}9544$.</li>
</ol>
<p class="result">Resultado: $0{,}9544$; en el $95{,}44\,\%$ de las muestras la media estará entre 490 y 510 g.</p></details></div>

<h3>Problemas con la suma de n valores</h3>
<p>Muchos enunciados hablan de la <b>suma</b> o el <b>total</b> (peso total de un ascensor, gasto total de un grupo). Basta pasar a la media dividiendo por $n$:</p>
$$X_1+\cdots+X_n\gt T\iff \bar X\gt\frac{T}{n}.$$
<p>(Equivalentemente, la suma sigue una $N(n\mu,\ \sigma\sqrt n)$, pero pasar a la media es más cómodo y menos propenso a errores.)</p>

<div class="worked"><div class="wt">Ejemplo resuelto · suma de n valores</div>
<p>El peso de los usuarios de un ascensor sigue una distribución $N(75,\,12)$ kg. El ascensor admite una carga máxima de 1280 kg. Si suben 16 personas elegidas al azar, ¿cuál es la probabilidad de que se supere la carga máxima?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Pasar a la media:</b> la suma supera 1280 si y solo si $\bar X\gt \frac{1280}{16}=80$ kg.</li>
<li><b>Distribución:</b> población normal ⇒ $\bar X\sim N\!\left(75,\ \frac{12}{\sqrt{16}}\right)=N(75,\ 3)$.</li>
<li><b>Tipificar:</b> $P(\bar X\gt80)=P\!\left(Z\gt\frac{80-75}{3}\right)=P(Z\gt1{,}67)$ (redondeando $1{,}666\ldots$ a dos decimales).</li>
<li><b>Tabla:</b> $1-P(Z\le1{,}67)=1-0{,}9525=0{,}0475$.</li>
</ol>
<p class="result">Resultado: la probabilidad de sobrecarga es aproximadamente $0{,}0475$ (un $4{,}75\,\%$).</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · problema inverso</div>
<p>Con los datos del primer ejemplo ($\bar X\sim N(170,\,2)$), halla el valor $k$ tal que la media de una muestra de 25 jóvenes sea inferior a $k$ con probabilidad $0{,}95$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Planteamiento:</b> $P(\bar X\lt k)=P\!\left(Z\lt\frac{k-170}{2}\right)=0{,}95$.</li>
<li><b>Tabla al revés:</b> $0{,}95$ está justo entre $0{,}9495$ ($z=1{,}64$) y $0{,}9505$ ($z=1{,}65$), así que $z=1{,}645$.</li>
<li><b>Despejar:</b> $\frac{k-170}{2}=1{,}645\Rightarrow k=170+1{,}645\cdot2=173{,}29$ cm.</li>
</ol>
<p class="result">Resultado: $k=173{,}29$ cm.</p></details></div>

<h3>Distribución de la proporción muestral</h3>
<p>Si lo que nos interesa es una característica cualitativa (sí/no, fuma/no fuma, defectuosa/correcta), en la población hay una proporción $p$ de individuos con esa característica. En una muestra de tamaño $n$ observamos la <b>proporción muestral</b> $\hat p=\dfrac{\text{nº de éxitos}}{n}$.</p>
<div class="box def"><b>Distribución de $\hat p$</b>Para muestras grandes (en la práctica $n\ge30$ y además $np\ge5$, $n(1-p)\ge5$):
$$\hat p\approx N\!\left(p,\ \sqrt{\frac{p(1-p)}{n}}\right).$$
Es la misma idea que con la media: $\hat p$ es una media de ceros y unos, y el TCL hace que sea aproximadamente normal.</div>

<div class="worked"><div class="wt">Ejemplo resuelto · proporción muestral</div>
<p>El $30\,\%$ de los estudiantes de una universidad utiliza la bicicleta para ir a clase. Se elige una muestra aleatoria de 200 estudiantes. ¿Cuál es la probabilidad de que la proporción de usuarios de bicicleta en la muestra sea mayor que el $35\,\%$?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Distribución:</b> $p=0{,}3$, $n=200$ (grande) ⇒ $\hat p\approx N\!\left(0{,}3,\ \sqrt{\frac{0{,}3\cdot0{,}7}{200}}\right)=N(0{,}3,\ 0{,}0324)$.</li>
<li><b>Tipificar:</b> $P(\hat p\gt0{,}35)=P\!\left(Z\gt\frac{0{,}35-0{,}3}{0{,}0324}\right)=P(Z\gt1{,}54)$.</li>
<li><b>Tabla:</b> $1-0{,}9382=0{,}0618$.</li>
</ol>
<p class="result">Resultado: aproximadamente $0{,}0618$.</p></details></div>

<div class="box warn"><b>Errores frecuentes</b>
<ul>
<li>Tipificar con $\sigma$ en lugar de con $\sigma/\sqrt n$. Si preguntan por <b>un individuo</b> se usa $\sigma$; si preguntan por <b>la media de la muestra</b>, $\sigma/\sqrt n$.</li>
<li>Confundir $N(\mu,\sigma)$ con varianza: en España la normal se escribe con la <b>desviación típica</b>, no con la varianza.</li>
<li>Olvidar pasar de la suma a la media (o hacerlo dividiendo solo un lado).</li>
<li>Restar mal en la tabla: $P(Z\gt a)=1-P(Z\le a)$, nunca $P(Z\le -a)$ sin pensar.</li>
</ul></div>

<div class="box tip"><b>En la PAU de Madrid</b>Suele aparecer como primer apartado de un ejercicio de inferencia: «calcule la probabilidad de que la media de una muestra de tamaño $n$ sea mayor/menor/esté entre…». Puntúa: escribir la distribución de $\bar X$ con sus parámetros, justificar (normal o TCL), tipificar correctamente y leer bien la tabla.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>Una población $N(50,\,8)$. ¿Qué distribución tiene la media de muestras de tamaño 16?</p><details><summary>Ver solución</summary><p>$\bar X\sim N\!\left(50,\ \frac{8}{\sqrt{16}}\right)=N(50,\ 2)$.</p></details></div>
<div class="q"><p>Con $\bar X\sim N(50,\,2)$, calcula $P(\bar X\lt 47)$.</p><details><summary>Ver solución</summary><p>$P\!\left(Z\lt\frac{47-50}{2}\right)=P(Z\lt-1{,}5)=1-P(Z\le1{,}5)=1-0{,}9332=0{,}0668$.</p></details></div>
<div class="q"><p>¿Por cuánto hay que multiplicar $n$ para que el error típico $\sigma/\sqrt n$ se divida entre 3?</p><details><summary>Ver solución</summary><p>Por $9$, porque $\sqrt{9n}=3\sqrt n$.</p></details></div>
<div class="q"><p>Población de media 20 y desviación 6, de forma desconocida, muestras de tamaño 36. Calcula $P(18\lt\bar X\lt 22)$.</p><details><summary>Ver solución</summary><p>Como $n=36\ge30$, por el TCL $\bar X\approx N(20,\ 1)$. $P(-2\lt Z\lt2)=2\cdot0{,}9772-1=0{,}9544$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'intervalos',
  title: 'Intervalo de confianza para la media',
  sub: 'Construir, interpretar y manipular el intervalo x̄ ± z·σ/√n, incluidos los niveles de confianza poco habituales y los ejercicios inversos',
  html: R`
<p>Hemos tomado una muestra y su media es $\bar x=42$. ¿Cuánto vale la media de toda la población? No podemos dar un valor exacto, pero sí un <b>intervalo</b> de valores razonables y decir <b>con qué confianza</b> contiene a $\mu$. Esto es una <b>estimación por intervalo</b>, y es el ejercicio estrella de la estadística en la PAU.</p>

<h3>Idea y deducción de la fórmula</h3>
<p>Partimos de que $\bar X\sim N\!\left(\mu,\ \frac{\sigma}{\sqrt n}\right)$ (población normal o $n\ge30$). Tipificando, $Z=\dfrac{\bar X-\mu}{\sigma/\sqrt n}\sim N(0,1)$. Buscamos un valor $z_{\alpha/2}$ que deje en el centro de la campana una probabilidad $1-\alpha$ (por ejemplo $0{,}95$):</p>
$$P\!\left(-z_{\alpha/2}\lt\frac{\bar X-\mu}{\sigma/\sqrt n}\lt z_{\alpha/2}\right)=1-\alpha.$$
<p>Despejando $\mu$ de la doble desigualdad:</p>
$$P\!\left(\bar X-z_{\alpha/2}\frac{\sigma}{\sqrt n}\lt\mu\lt \bar X+z_{\alpha/2}\frac{\sigma}{\sqrt n}\right)=1-\alpha.$$
<div class="box def"><b>Intervalo de confianza para $\mu$ ($\sigma$ conocida)</b>
$$IC_{1-\alpha}(\mu)=\left(\bar x-z_{\alpha/2}\frac{\sigma}{\sqrt n}\ ,\ \bar x+z_{\alpha/2}\frac{\sigma}{\sqrt n}\right)$$
<ul>
<li>$1-\alpha$: <b>nivel de confianza</b> (0,90; 0,95; 0,99…).</li>
<li>$\alpha$: <b>nivel de significación</b>, probabilidad de que el método falle.</li>
<li>$z_{\alpha/2}$: <b>valor crítico</b>, cumple $P(Z\le z_{\alpha/2})=1-\frac{\alpha}{2}$.</li>
<li>$E=z_{\alpha/2}\dfrac{\sigma}{\sqrt n}$: <b>error máximo admisible</b> (radio del intervalo). La <b>amplitud</b> es $2E$.</li>
</ul>
Requisitos: población normal con $\sigma$ conocida, o bien $n\ge30$ (TCL; si $\sigma$ es desconocida, con $n$ grande se usa en su lugar la desviación de la muestra).</div>

<h3>Cómo obtener el valor crítico de la tabla</h3>
<p>El valor $z_{\alpha/2}$ deja un área $\alpha/2$ en <b>cada</b> cola, por tanto a su izquierda queda $1-\alpha/2$. Receta:</p>
<ol>
<li>Del nivel de confianza saca $\alpha$: $1-\alpha=0{,}95\Rightarrow\alpha=0{,}05$.</li>
<li>Calcula $1-\frac{\alpha}{2}$: $1-0{,}025=0{,}975$.</li>
<li>Busca $0{,}975$ <b>dentro</b> de la tabla y lee el $z$ correspondiente: $z_{\alpha/2}=1{,}96$.</li>
</ol>
<div class="tw"><table class="t">
<tr><th>Confianza $1-\alpha$</th><th>$\alpha$</th><th>$1-\alpha/2$ (buscar en la tabla)</th><th>$z_{\alpha/2}$</th></tr>
<tr><td>80 %</td><td>0,20</td><td>0,9000</td><td>1,28</td></tr>
<tr><td>90 %</td><td>0,10</td><td>0,9500</td><td>1,645 (entre 0,9495 y 0,9505)</td></tr>
<tr><td>93 %</td><td>0,07</td><td>0,9650</td><td>1,81 (0,9649 es el más próximo)</td></tr>
<tr><td>95 %</td><td>0,05</td><td>0,9750</td><td>1,96</td></tr>
<tr><td>97 %</td><td>0,03</td><td>0,9850</td><td>2,17</td></tr>
<tr><td>98 %</td><td>0,02</td><td>0,9900</td><td>2,33 (0,9901)</td></tr>
<tr><td>99 %</td><td>0,01</td><td>0,9950</td><td>2,575 (entre 0,9949 y 0,9951)</td></tr>
</table></div>
<div class="box tip"><b>Niveles raros (93 %, 97 %…)</b>No te los sabes de memoria y no hace falta: aplica la receta. Para el $93\,\%$: $\alpha=0{,}07$, $1-\alpha/2=0{,}965$; en la tabla aparecen $0{,}9649$ ($z=1{,}81$) y $0{,}9656$ ($z=1{,}82$); el más próximo es $0{,}9649$, luego $z_{\alpha/2}=1{,}81$. Si el valor cae justo en medio, toma el punto medio (como $1{,}645$ o $2{,}575$; para el $99\,\%$ también se acepta $2{,}58$).</div>
<div class="box warn"><b>No uses $z_\alpha$</b>El error más típico: buscar $1-\alpha=0{,}95$ en la tabla (sale $1{,}645$) para un intervalo al $95\,\%$. El intervalo es bilateral: el $\alpha$ se reparte entre las dos colas, así que se busca $1-\alpha/2$.</div>

<h3>Método: calcular un intervalo</h3>
<ol>
<li>Datos: $\bar x$, $\sigma$, $n$, nivel de confianza. Justifica la normalidad de $\bar X$.</li>
<li>Valor crítico $z_{\alpha/2}$.</li>
<li>Error máximo $E=z_{\alpha/2}\cdot\sigma/\sqrt n$.</li>
<li>Intervalo $(\bar x-E,\ \bar x+E)$, con unidades y una frase de interpretación.</li>
</ol>

<div class="worked"><div class="wt">Ejemplo resuelto 1 · tipo PAU (95 %)</div>
<p>El tiempo, en minutos, que los clientes de un banco esperan para ser atendidos sigue una distribución normal con desviación típica 6 minutos. Una muestra de 36 clientes da un tiempo medio de espera de 42 minutos. Determina un intervalo de confianza al $95\,\%$ para el tiempo medio de espera.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Datos:</b> $\bar x=42$, $\sigma=6$, $n=36$, $1-\alpha=0{,}95$. La población es normal ⇒ $\bar X\sim N(\mu,\ 6/\sqrt{36})=N(\mu,\ 1)$.</li>
<li><b>Valor crítico:</b> $\alpha=0{,}05$, $1-\alpha/2=0{,}975\Rightarrow z_{\alpha/2}=1{,}96$.</li>
<li><b>Error:</b> $E=1{,}96\cdot\dfrac{6}{\sqrt{36}}=1{,}96\cdot1=1{,}96$ min.</li>
<li><b>Intervalo:</b> $(42-1{,}96,\ 42+1{,}96)=(40{,}04,\ 43{,}96)$.</li>
</ol>
<p class="result">Resultado: $IC_{95\%}(\mu)=(40{,}04;\ 43{,}96)$ minutos.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto 2 · al 99 %</div>
<p>El cociente intelectual de una población sigue una distribución normal con $\sigma=15$. En una muestra de 100 personas la media ha sido 120. Calcula el intervalo de confianza al $99\,\%$ para la media poblacional.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Valor crítico:</b> $\alpha=0{,}01$, $1-\alpha/2=0{,}995\Rightarrow z_{\alpha/2}=2{,}575$.</li>
<li><b>Error típico:</b> $\sigma/\sqrt n=15/10=1{,}5$.</li>
<li><b>Error:</b> $E=2{,}575\cdot1{,}5=3{,}8625$.</li>
<li><b>Intervalo:</b> $(120-3{,}8625,\ 120+3{,}8625)=(116{,}1375,\ 123{,}8625)$.</li>
</ol>
<p class="result">Resultado: $IC_{99\%}(\mu)\approx(116{,}14;\ 123{,}86)$.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto 3 · nivel de confianza raro (93 %)</div>
<p>El peso de las manzanas de una cosecha es normal con desviación típica 0,5 (en hectogramos). Una muestra de 50 manzanas pesa por término medio 3,2 hg. Halla el intervalo de confianza al $93\,\%$ para el peso medio.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Valor crítico:</b> $\alpha=0{,}07$, $1-\alpha/2=0{,}965$. En la tabla: $P(Z\le1{,}81)=0{,}9649$ y $P(Z\le1{,}82)=0{,}9656$; el más cercano es $1{,}81$.</li>
<li><b>Error:</b> $E=1{,}81\cdot\dfrac{0{,}5}{\sqrt{50}}=1{,}81\cdot0{,}0707=0{,}128$.</li>
<li><b>Intervalo:</b> $(3{,}2-0{,}128,\ 3{,}2+0{,}128)=(3{,}072,\ 3{,}328)$.</li>
</ol>
<p class="result">Resultado: $IC_{93\%}(\mu)\approx(3{,}072;\ 3{,}328)$ hg.</p></details></div>

<h3>Ejercicios inversos: del intervalo a los datos</h3>
<p>Si nos dan el intervalo $(a,b)$, como es simétrico respecto a $\bar x$:</p>
$$\bar x=\frac{a+b}{2}\qquad\qquad E=\frac{b-a}{2}.$$
<p>Y de $E=z_{\alpha/2}\dfrac{\sigma}{\sqrt n}$ se despeja lo que falte:</p>
<ul>
<li><b>Nivel de confianza:</b> $z_{\alpha/2}=\dfrac{E\sqrt n}{\sigma}$, se busca $P(Z\le z_{\alpha/2})=1-\alpha/2$ y se despeja $1-\alpha$.</li>
<li><b>Tamaño:</b> $\sqrt n=\dfrac{z_{\alpha/2}\,\sigma}{E}$.</li>
<li><b>Desviación:</b> $\sigma=\dfrac{E\sqrt n}{z_{\alpha/2}}$.</li>
</ul>

<div class="worked"><div class="wt">Ejemplo resuelto 4 · ejercicio inverso</div>
<p>Una variable sigue una normal con $\sigma=4$. Con una muestra de 64 individuos se ha obtenido el intervalo de confianza $(20{,}2;\ 22{,}6)$ para la media.<br>a) ¿Cuál fue la media muestral y el error máximo?<br>b) ¿Con qué nivel de confianza se construyó?<br>c) Con el mismo error y $95\,\%$ de confianza, ¿qué tamaño muestral sería necesario?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>a)</b> $\bar x=\dfrac{20{,}2+22{,}6}{2}=21{,}4$; $\;E=\dfrac{22{,}6-20{,}2}{2}=1{,}2$.</li>
<li><b>b) Valor crítico:</b> $z_{\alpha/2}=\dfrac{E\sqrt n}{\sigma}=\dfrac{1{,}2\cdot8}{4}=2{,}4$.</li>
<li><b>b) Tabla:</b> $P(Z\le2{,}4)=0{,}9918=1-\frac{\alpha}{2}\Rightarrow\frac{\alpha}{2}=0{,}0082\Rightarrow\alpha=0{,}0164$.</li>
<li><b>b) Confianza:</b> $1-\alpha=0{,}9836$, es decir, un $98{,}36\,\%$.</li>
<li><b>c)</b> $\sqrt n=\dfrac{1{,}96\cdot4}{1{,}2}=6{,}5\overline{3}\Rightarrow n=42{,}68\ldots\Rightarrow n=43$ (redondeo hacia arriba).</li>
</ol>
<p class="result">Resultado: $\bar x=21{,}4$, $E=1{,}2$; confianza $98{,}36\,\%$; harían falta 43 individuos.</p></details></div>

<div class="box ex"><b>Otro inverso rápido</b>Al $95\,\%$, con $\sigma=5$, se obtuvo el intervalo $(11{,}02;\ 12{,}98)$. Entonces $E=0{,}98$ y $\sqrt n=\frac{1{,}96\cdot5}{0{,}98}=10\Rightarrow n=100$.</div>

<h3>Interpretación correcta</h3>
<div class="box def"><b>Qué significa «95 % de confianza»</b>Si repitiéramos el muestreo muchísimas veces y con cada muestra construyéramos su intervalo, aproximadamente el $95\,\%$ de esos intervalos contendrían a la verdadera $\mu$. La confianza es una propiedad del <b>método</b>, no de un intervalo concreto.</div>
<div class="box warn"><b>Frases incorrectas</b>
<ul>
<li>«La probabilidad de que $\mu$ esté en $(40{,}04;\ 43{,}96)$ es $0{,}95$». Una vez calculado, el intervalo es fijo y $\mu$ también: o está o no está.</li>
<li>«El $95\,\%$ de los datos está en el intervalo». ¡No! El intervalo es para la <b>media</b>, no para los individuos.</li>
</ul>
Frase segura para el examen: «Con un nivel de confianza del $95\,\%$, la media poblacional está entre 40,04 y 43,96 minutos».</div>
<p>En la simulación cada barra es un intervalo construido con una muestra distinta; las que no cortan la línea de $\mu$ son los «fallos». Cambia el nivel de confianza y $n$ y observa qué ocurre con la amplitud y con el porcentaje de aciertos.</p>
<div data-w="confidence"></div>

<h3>Efecto de n y de la confianza en la amplitud</h3>
<div class="tw"><table class="t">
<tr><th>Si…</th><th>entonces $E=z_{\alpha/2}\,\sigma/\sqrt n$…</th><th>Intervalo</th></tr>
<tr><td>Aumenta el nivel de confianza</td><td>aumenta $z_{\alpha/2}$ ⇒ aumenta $E$</td><td>Más ancho (más seguro, menos preciso)</td></tr>
<tr><td>Aumenta $n$</td><td>aumenta $\sqrt n$ ⇒ disminuye $E$</td><td>Más estrecho</td></tr>
<tr><td>Aumenta $\sigma$</td><td>aumenta $E$</td><td>Más ancho</td></tr>
<tr><td>Cambia $\bar x$</td><td>$E$ no cambia</td><td>Se desplaza, misma amplitud</td></tr>
</table></div>
<p>Hay un compromiso entre <b>confianza</b> y <b>precisión</b>: con $n$ fijo, para ganar confianza hay que perder precisión. La única forma de ganar las dos cosas es aumentar el tamaño de la muestra.</p>

<div class="box tip"><b>En la PAU de Madrid</b>Es raro el examen sin un intervalo para la media. Suele pedirse: (a) calcular el intervalo; (b) un ejercicio inverso (confianza o tamaño a partir de un error o un intervalo dado) o razonar qué pasa si cambia $n$. Puntúa escribir la fórmula, el valor crítico con su justificación, el error y el intervalo con unidades. Redondea al final, no en los pasos intermedios.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>Halla el valor crítico $z_{\alpha/2}$ para una confianza del $97\,\%$.</p><details><summary>Ver solución</summary><p>$\alpha=0{,}03$, $1-\alpha/2=0{,}985$; en la tabla $P(Z\le2{,}17)=0{,}9850$, luego $z_{\alpha/2}=2{,}17$.</p></details></div>
<div class="q"><p>Con $\bar x=80$, $\sigma=10$, $n=25$, calcula el intervalo al $90\,\%$.</p><details><summary>Ver solución</summary><p>$E=1{,}645\cdot\frac{10}{5}=3{,}29$; $IC=(76{,}71;\ 83{,}29)$.</p></details></div>
<div class="q"><p>Un intervalo para la media es $(14{,}3;\ 15{,}9)$. ¿Cuánto valen $\bar x$ y $E$?</p><details><summary>Ver solución</summary><p>$\bar x=\frac{14{,}3+15{,}9}{2}=15{,}1$ y $E=\frac{15{,}9-14{,}3}{2}=0{,}8$.</p></details></div>
<div class="q"><p>Si se cuadruplica el tamaño de la muestra manteniendo la confianza, ¿qué le pasa a la amplitud del intervalo?</p><details><summary>Ver solución</summary><p>Se reduce a la mitad, porque $\sqrt{4n}=2\sqrt n$ y $E$ es inversamente proporcional a $\sqrt n$.</p></details></div>
<div class="q"><p>¿Es correcto decir «hay una probabilidad de 0,95 de que $\mu$ esté en el intervalo obtenido»?</p><details><summary>Ver solución</summary><p>No estrictamente: el intervalo calculado es fijo. Lo correcto es que el 95 % de los intervalos construidos así contienen a $\mu$; se dice «con una confianza del 95 %».</p></details></div>
</div>
`
});

TOPIC({
  id: 'tamano',
  title: 'Tamaño muestral y error máximo',
  sub: 'Cuántos datos necesito para no equivocarme más de E: la fórmula n ≥ (z·σ/E)², el redondeo y las relaciones entre E, n, σ y la confianza',
  html: R`
<p>Antes de hacer un estudio hay que decidir <b>cuántos individuos</b> entrevistar o medir. Pocos datos dan un intervalo demasiado ancho (inútil); demasiados cuestan dinero. El tamaño muestral se elige para que el <b>error máximo</b> no supere una cantidad fijada de antemano, con una confianza dada.</p>

<h3>Deducción de la fórmula</h3>
<p>El error máximo al estimar la media es $E=z_{\alpha/2}\dfrac{\sigma}{\sqrt n}$. Queremos que no pase de un valor $E$ dado:</p>
$$z_{\alpha/2}\frac{\sigma}{\sqrt n}\le E\iff \sqrt n\ge\frac{z_{\alpha/2}\,\sigma}{E}\iff n\ge\left(\frac{z_{\alpha/2}\,\sigma}{E}\right)^2.$$
<div class="box def"><b>Tamaño muestral mínimo (media)</b>
$$n\ge\left(\frac{z_{\alpha/2}\cdot\sigma}{E}\right)^2$$
y $n$ es el <b>menor entero</b> que cumple la desigualdad.</div>
<div class="box warn"><b>Redondeo SIEMPRE hacia arriba</b>Si sale $n\ge138{,}2976$, la respuesta es $n=139$, aunque los decimales sean pequeños. Con $138$ el error superaría el máximo permitido. Solo si sale exactamente entero (por ejemplo $100$) se deja tal cual.</div>

<h3>Método paso a paso</h3>
<ol>
<li>Identifica $\sigma$, el error máximo $E$ (cuidado: si dan la <b>amplitud</b> del intervalo, $E$ es la mitad) y el nivel de confianza.</li>
<li>Obtén $z_{\alpha/2}$ de la tabla.</li>
<li>Calcula $\left(\frac{z_{\alpha/2}\sigma}{E}\right)^2$ sin redondear antes de elevar al cuadrado.</li>
<li>Redondea al entero superior y responde con una frase.</li>
</ol>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>El gasto mensual en ocio de los jóvenes de una ciudad es normal con desviación típica 12 euros. ¿Qué tamaño mínimo debe tener una muestra para estimar el gasto medio con un error máximo de 2 euros y una confianza del $95\,\%$?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Datos:</b> $\sigma=12$, $E=2$, $1-\alpha=0{,}95\Rightarrow z_{\alpha/2}=1{,}96$.</li>
<li><b>Fórmula:</b> $n\ge\left(\dfrac{1{,}96\cdot12}{2}\right)^2=(11{,}76)^2=138{,}2976$.</li>
<li><b>Redondeo:</b> el menor entero que lo cumple es $139$.</li>
</ol>
<p class="result">Resultado: se necesitan al menos 139 jóvenes.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · dato dado como amplitud</div>
<p>La longitud de unas piezas es normal con $\sigma=0{,}8$ mm. Se quiere que el intervalo de confianza al $99\,\%$ para la longitud media tenga una amplitud de 0,2 mm como máximo. ¿Cuántas piezas hay que medir?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Error máximo:</b> la amplitud es $2E=0{,}2\Rightarrow E=0{,}1$ mm.</li>
<li><b>Valor crítico:</b> $99\,\%\Rightarrow z_{\alpha/2}=2{,}575$.</li>
<li><b>Fórmula:</b> $n\ge\left(\dfrac{2{,}575\cdot0{,}8}{0{,}1}\right)^2=(20{,}6)^2=424{,}36$.</li>
<li><b>Redondeo:</b> $n=425$.</li>
</ol>
<p class="result">Resultado: al menos 425 piezas. (Si se usara $z=2{,}58$ saldría $n\ge 426{,}01$, es decir, $427$; ambos procedimientos se aceptan si se indica el valor usado.)</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · al 90 %</div>
<p>Las calificaciones de un test tienen desviación típica 25 puntos. Calcula el tamaño mínimo de la muestra para estimar la media con un error menor que 5 puntos al $90\,\%$ de confianza.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Valor crítico:</b> $90\,\%\Rightarrow 1-\alpha/2=0{,}95\Rightarrow z_{\alpha/2}=1{,}645$.</li>
<li><b>Fórmula:</b> $n\ge\left(\dfrac{1{,}645\cdot25}{5}\right)^2=(8{,}225)^2=67{,}65$.</li>
<li><b>Redondeo:</b> $n=68$. (Al ser $n\ge30$, además, el TCL garantiza la normalidad de $\bar X$ aunque la población no fuera normal.)</li>
</ol>
<p class="result">Resultado: 68 personas como mínimo.</p></details></div>

<h3>¿Cuántas veces hay que aumentar n?</h3>
<p>Como $E=\dfrac{z\sigma}{\sqrt n}$, el error es inversamente proporcional a la <b>raíz</b> de $n$. Si queremos dividir el error entre $k$, hay que multiplicar $n$ por $k^2$:</p>
$$E'=\frac{E}{k}\iff\frac{z\sigma}{\sqrt{n'}}=\frac{z\sigma}{k\sqrt n}\iff \sqrt{n'}=k\sqrt n\iff n'=k^2\,n.$$
<div class="worked"><div class="wt">Ejemplo resuelto · reducir el error a la mitad</div>
<p>Con una muestra de 100 personas se ha obtenido un intervalo de confianza al $95\,\%$ con error máximo $E$. ¿Cuántas personas habría que encuestar para, con la misma confianza, reducir el error a la mitad? ¿Y para reducirlo a la tercera parte?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Planteamiento:</b> $\dfrac{z\sigma}{\sqrt{n'}}=\dfrac12\cdot\dfrac{z\sigma}{\sqrt{100}}=\dfrac{z\sigma}{20}$.</li>
<li><b>Despejar:</b> $\sqrt{n'}=20\Rightarrow n'=400$. Es decir, hay que <b>cuadruplicar</b> la muestra (no duplicarla).</li>
<li><b>Tercera parte:</b> $\sqrt{n'}=3\cdot10=30\Rightarrow n'=900$: multiplicar por $9$.</li>
</ol>
<p class="result">Resultado: 400 personas (4 veces más) para la mitad de error; 900 (9 veces más) para la tercera parte.</p></details></div>
<div class="box warn"><b>Error clásico</b>«Para reducir el error a la mitad, duplico la muestra.» Falso: duplicar $n$ solo divide el error por $\sqrt2\approx1{,}41$.</div>

<div data-w="tamano"></div>

<h3>Relación entre E, n, σ y confianza</h3>
<div class="tw"><table class="t">
<tr><th>Cambio</th><th>Efecto en $E$ (con lo demás fijo)</th><th>Efecto en el $n$ necesario (con $E$ fijo)</th></tr>
<tr><td>Más confianza</td><td>$E$ aumenta</td><td>$n$ aumenta</td></tr>
<tr><td>Mayor $\sigma$ (población más dispersa)</td><td>$E$ aumenta proporcionalmente</td><td>$n$ aumenta con $\sigma^2$</td></tr>
<tr><td>Mayor $n$</td><td>$E$ disminuye como $1/\sqrt n$</td><td>—</td></tr>
<tr><td>Error exigido menor</td><td>—</td><td>$n$ aumenta con $1/E^2$</td></tr>
</table></div>
<div class="box ex"><b>Ejemplo de razonamiento</b>Si con $n$ fijo se pasa del $95\,\%$ al $99\,\%$, el error se multiplica por $\frac{2{,}575}{1{,}96}\approx1{,}31$: aumenta un $31\,\%$ aproximadamente. Para mantener el mismo error habría que multiplicar $n$ por $\left(\frac{2{,}575}{1{,}96}\right)^2\approx1{,}73$.</div>
<div class="box tip"><b>Truco de cálculo</b>Para despejar el nivel de confianza conocidos $n$, $\sigma$ y $E$: $z_{\alpha/2}=\frac{E\sqrt n}{\sigma}$. Para despejar $\sigma$: $\sigma=\frac{E\sqrt n}{z_{\alpha/2}}$. Son la misma fórmula leída de otra manera; no hace falta memorizar más.</div>

<div class="box tip"><b>En la PAU de Madrid</b>El tamaño muestral aparece casi siempre como apartado b) de un ejercicio de intervalos. Escribe la desigualdad $n\ge(\ldots)^2$, sustituye, calcula y <b>redondea hacia arriba</b> justificándolo («el menor entero que cumple…»). Si te dan la amplitud, divide entre 2 antes de nada.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>Con $\sigma=10$, $E=1$ y confianza del $95\,\%$, ¿cuál es el tamaño mínimo?</p><details><summary>Ver solución</summary><p>$n\ge(1{,}96\cdot10/1)^2=384{,}16\Rightarrow n=385$.</p></details></div>
<div class="q"><p>Sale $n\ge 56{,}02$. ¿Qué tamaño muestral das?</p><details><summary>Ver solución</summary><p>$n=57$: siempre el entero inmediatamente superior.</p></details></div>
<div class="q"><p>Si se exige un error 5 veces menor, ¿por cuánto se multiplica $n$?</p><details><summary>Ver solución</summary><p>Por $5^2=25$.</p></details></div>
<div class="q"><p>Al $98\,\%$ de confianza, $\sigma=3$, se quiere un intervalo de amplitud máxima 1. Calcula $n$.</p><details><summary>Ver solución</summary><p>$E=0{,}5$, $z_{\alpha/2}=2{,}33$ (porque $1-\alpha/2=0{,}99$). $n\ge(2{,}33\cdot3/0{,}5)^2=(13{,}98)^2=195{,}44\Rightarrow n=196$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'proporcion',
  title: 'Intervalo de confianza para la proporción',
  sub: 'Estimar un porcentaje poblacional a partir de una encuesta: p̂ ± z·√(p̂(1−p̂)/n), error y tamaño muestral para proporciones',
  html: R`
<p>Encuestas electorales, porcentaje de piezas defectuosas, proporción de clientes satisfechos… Cuando la variable es del tipo «sí/no», lo que queremos estimar no es una media sino una <b>proporción</b> $p$. La lógica es idéntica a la del intervalo para la media; solo cambia el error típico.</p>

<h3>La proporción muestral</h3>
<div class="box def"><b>Proporción muestral</b>En una muestra de tamaño $n$ en la que $x$ individuos tienen la característica, $\hat p=\dfrac{x}{n}$. Para $n$ grande ($n\ge30$, $n\hat p\ge5$, $n(1-\hat p)\ge5$):
$$\hat p\approx N\!\left(p,\ \sqrt{\frac{p(1-p)}{n}}\right).$$</div>
<p>Como $p$ es desconocida (¡es lo que queremos estimar!), en el error típico se sustituye por la estimación $\hat p$.</p>

<h3>Intervalo de confianza para p</h3>
<div class="box def"><b>Intervalo de confianza para la proporción</b>
$$IC_{1-\alpha}(p)=\left(\hat p-z_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}{n}}\ ,\ \hat p+z_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}{n}}\right)$$
Error máximo: $E=z_{\alpha/2}\sqrt{\dfrac{\hat p(1-\hat p)}{n}}$. Los valores críticos $z_{\alpha/2}$ son los mismos que para la media (1,645; 1,96; 2,575…).</div>
<div class="tw"><table class="t">
<tr><th></th><th>Media</th><th>Proporción</th></tr>
<tr><td>Estimador</td><td>$\bar x$</td><td>$\hat p=x/n$</td></tr>
<tr><td>Error típico</td><td>$\sigma/\sqrt n$</td><td>$\sqrt{\hat p(1-\hat p)/n}$</td></tr>
<tr><td>Error máximo</td><td>$z_{\alpha/2}\,\sigma/\sqrt n$</td><td>$z_{\alpha/2}\sqrt{\hat p(1-\hat p)/n}$</td></tr>
<tr><td>Tamaño muestral</td><td>$n\ge\left(\frac{z\sigma}{E}\right)^2$</td><td>$n\ge\frac{z^2\,\hat p(1-\hat p)}{E^2}$</td></tr>
</table></div>
<div class="box warn"><b>Proporciones en tanto por uno</b>Trabaja siempre con $\hat p$ en tanto por uno ($0{,}3$, no $30$). Si dan el error en porcentaje («error del 3 %»), $E=0{,}03$. Al final puedes expresar el intervalo en porcentaje.</div>

<h3>Método paso a paso</h3>
<ol>
<li>Calcula $\hat p=x/n$ y comprueba que la muestra es grande.</li>
<li>Obtén $z_{\alpha/2}$.</li>
<li>Calcula el error típico $\sqrt{\hat p(1-\hat p)/n}$ y el error $E$.</li>
<li>Intervalo $(\hat p-E,\ \hat p+E)$ e interpretación en porcentajes.</li>
</ol>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>En una encuesta a 400 personas elegidas al azar, 120 declaran que utilizan habitualmente el transporte público. Calcula un intervalo de confianza al $95\,\%$ para la proporción de usuarios del transporte público en la población.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Proporción muestral:</b> $\hat p=\dfrac{120}{400}=0{,}3$. $n=400$ es grande ⇒ aproximación normal válida.</li>
<li><b>Valor crítico:</b> $95\,\%\Rightarrow z_{\alpha/2}=1{,}96$.</li>
<li><b>Error típico:</b> $\sqrt{\dfrac{0{,}3\cdot0{,}7}{400}}=\sqrt{0{,}000525}=0{,}0229$.</li>
<li><b>Error:</b> $E=1{,}96\cdot0{,}0229=0{,}0449$.</li>
<li><b>Intervalo:</b> $(0{,}3-0{,}0449,\ 0{,}3+0{,}0449)=(0{,}2551,\ 0{,}3449)$.</li>
</ol>
<p class="result">Resultado: con un $95\,\%$ de confianza, entre el $25{,}51\,\%$ y el $34{,}49\,\%$ de la población usa el transporte público.</p></details></div>

<h3>Tamaño muestral para proporciones</h3>
<p>De $z_{\alpha/2}\sqrt{\frac{p(1-p)}{n}}\le E$ se obtiene:</p>
$$n\ge\frac{z_{\alpha/2}^2\;p(1-p)}{E^2}.$$
<ul>
<li>Si se conoce una estimación previa $\hat p$ (de un estudio piloto o del enunciado), se usa esa.</li>
<li>Si no se sabe nada de $p$, se usa el <b>caso más desfavorable</b> $p=0{,}5$, porque el producto $p(1-p)$ alcanza su máximo, $0{,}25$, en $p=0{,}5$. Así el tamaño obtenido sirve para cualquier valor de $p$.</li>
</ul>
$$\text{Caso más desfavorable:}\qquad n\ge\frac{z_{\alpha/2}^2\cdot0{,}25}{E^2}=\left(\frac{z_{\alpha/2}}{2E}\right)^2.$$

<div class="worked"><div class="wt">Ejemplo resuelto · caso más desfavorable</div>
<p>Una empresa de sondeos quiere estimar la proporción de votantes de un partido con un error máximo del $3\,\%$ y una confianza del $95\,\%$. No dispone de información previa. ¿A cuántas personas debe encuestar como mínimo?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Datos:</b> $E=0{,}03$, $z_{\alpha/2}=1{,}96$. Sin información previa ⇒ $p=0{,}5$ (caso más desfavorable).</li>
<li><b>Fórmula:</b> $n\ge\dfrac{1{,}96^2\cdot0{,}5\cdot0{,}5}{0{,}03^2}=\dfrac{3{,}8416\cdot0{,}25}{0{,}0009}=1067{,}11$.</li>
<li><b>Redondeo hacia arriba:</b> $n=1068$.</li>
</ol>
<p class="result">Resultado: al menos 1068 personas.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · con estimación previa</div>
<p>En un estudio piloto se observó que el $20\,\%$ de las piezas de una máquina eran defectuosas. ¿Cuántas piezas hay que examinar para estimar la proporción de defectuosas con un error menor que $0{,}04$ al $99\,\%$ de confianza?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Datos:</b> $\hat p=0{,}2$, $E=0{,}04$, $z_{\alpha/2}=2{,}575$.</li>
<li><b>Fórmula:</b> $n\ge\dfrac{2{,}575^2\cdot0{,}2\cdot0{,}8}{0{,}04^2}=\dfrac{6{,}6306\cdot0{,}16}{0{,}0016}=663{,}06$.</li>
<li><b>Redondeo:</b> $n=664$.</li>
<li><b>Comparación:</b> con $p=0{,}5$ habrían salido $\frac{6{,}6306\cdot0{,}25}{0{,}0016}=1036{,}04\Rightarrow1037$ piezas. Conocer $\hat p$ ahorra muestra.</li>
</ol>
<p class="result">Resultado: 664 piezas como mínimo.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · inverso: nivel de confianza</div>
<p>En una muestra de 600 personas, el intervalo de confianza obtenido para la proporción de lectores de prensa digital es $(0{,}42;\ 0{,}50)$. ¿Cuál era la proporción muestral y con qué nivel de confianza se construyó?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Centro y radio:</b> $\hat p=\dfrac{0{,}42+0{,}50}{2}=0{,}46$; $\;E=\dfrac{0{,}50-0{,}42}{2}=0{,}04$.</li>
<li><b>Error típico:</b> $\sqrt{\dfrac{0{,}46\cdot0{,}54}{600}}=\sqrt{0{,}000414}=0{,}0203$.</li>
<li><b>Valor crítico:</b> $z_{\alpha/2}=\dfrac{0{,}04}{0{,}0203}=1{,}97$ (redondeado a dos decimales).</li>
<li><b>Tabla:</b> $P(Z\le1{,}97)=0{,}9756=1-\frac\alpha2\Rightarrow\frac\alpha2=0{,}0244\Rightarrow\alpha=0{,}0488$.</li>
</ol>
<p class="result">Resultado: $\hat p=0{,}46$ y el nivel de confianza es $1-\alpha=0{,}9512$, aproximadamente un $95\,\%$.</p></details></div>

<div class="box warn"><b>Errores frecuentes</b>
<ul>
<li>Olvidar la raíz cuadrada en el error típico o poner $\hat p(1-\hat p)$ sin dividir por $n$.</li>
<li>Usar porcentajes (30) en lugar de tanto por uno (0,3) dentro de la fórmula.</li>
<li>Usar $p=0{,}5$ cuando el enunciado sí da una estimación previa (o al revés).</li>
<li>No redondear hacia arriba el tamaño muestral.</li>
</ul></div>

<div class="box tip"><b>En la PAU de Madrid</b>El intervalo para la proporción aparece con frecuencia, alternándose con el de la media. Indica siempre $\hat p$ con su cálculo, el valor crítico y el error; expresa el resultado también en porcentaje. En tamaño muestral, di explícitamente si tomas $\hat p$ del enunciado o el caso más desfavorable $p=q=0{,}5$.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>De 250 encuestados, 50 prefieren el producto A. Calcula $\hat p$ y el error típico.</p><details><summary>Ver solución</summary><p>$\hat p=0{,}2$; error típico $\sqrt{0{,}2\cdot0{,}8/250}=\sqrt{0{,}00064}=0{,}0253$.</p></details></div>
<div class="q"><p>Con los datos anteriores, intervalo al $90\,\%$.</p><details><summary>Ver solución</summary><p>$E=1{,}645\cdot0{,}0253=0{,}0416$; $IC=(0{,}1584;\ 0{,}2416)$.</p></details></div>
<div class="q"><p>¿Por qué se usa $p=0{,}5$ cuando no hay información previa?</p><details><summary>Ver solución</summary><p>Porque $p(1-p)$ es máximo ($0{,}25$) en $p=0{,}5$: da el tamaño muestral más grande posible, que garantiza el error pedido sea cual sea el verdadero $p$.</p></details></div>
<div class="q"><p>Tamaño mínimo para un error del $5\,\%$ al $95\,\%$ sin información previa.</p><details><summary>Ver solución</summary><p>$n\ge\frac{1{,}96^2\cdot0{,}25}{0{,}05^2}=384{,}16\Rightarrow n=385$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'estrategia-est',
  title: 'Estrategia de examen: Estadística',
  sub: 'Cómo reconocer cada tipo de ejercicio de inferencia en la PAU de Madrid, plantilla de respuesta, errores que restan puntos y checklist final',
  html: R`
<p>Los ejercicios de inferencia son de los más «agradecidos» del examen: el abanico de preguntas es pequeño y las fórmulas son siempre las mismas. La diferencia entre un 1,5 y un 2 sobre 2 está en <b>identificar bien qué piden</b>, justificar las hipótesis y no cometer los cuatro errores de siempre.</p>

<h3>Tipos de ejercicio</h3>
<div class="tw"><table class="t">
<tr><th>Tipo</th><th>Palabras clave del enunciado</th><th>Herramienta</th></tr>
<tr><td>Muestreo estratificado</td><td>«afijación proporcional», «estratos», «¿cuántos de cada grupo?»</td><td>$n_i=n\cdot N_i/N$</td></tr>
<tr><td>Probabilidad sobre la media</td><td>«probabilidad de que la <b>media</b> de una muestra…», «peso total de $n$…»</td><td>$\bar X\sim N(\mu,\sigma/\sqrt n)$ y tipificar</td></tr>
<tr><td>Probabilidad sobre la proporción</td><td>«probabilidad de que la <b>proporción</b> en la muestra…»</td><td>$\hat p\approx N(p,\sqrt{p(1-p)/n})$</td></tr>
<tr><td>Intervalo para la media</td><td>«intervalo de confianza para la media», «tiempo/peso/gasto medio»</td><td>$\bar x\pm z_{\alpha/2}\sigma/\sqrt n$</td></tr>
<tr><td>Intervalo para la proporción</td><td>«porcentaje», «proporción», «de cada $n$, $x$ dicen…»</td><td>$\hat p\pm z_{\alpha/2}\sqrt{\hat p(1-\hat p)/n}$</td></tr>
<tr><td>Tamaño muestral</td><td>«tamaño mínimo», «cuántos… como mínimo», «error no superior a»</td><td>$n\ge(z\sigma/E)^2$ o $n\ge z^2p(1-p)/E^2$</td></tr>
<tr><td>Ejercicio inverso</td><td>«se obtuvo el intervalo $(a,b)$», «¿con qué nivel de confianza?»</td><td>$\bar x=\frac{a+b}2$, $E=\frac{b-a}2$, despejar</td></tr>
<tr><td>Razonamiento cualitativo</td><td>«¿qué ocurre con la amplitud si…?», «razone»</td><td>$E=z\sigma/\sqrt n$</td></tr>
</table></div>

<h3>Cómo identificar qué te piden</h3>
<ol>
<li><b>¿Media o proporción?</b> Si hay una variable numérica con $\mu$ y $\sigma$ (horas, euros, kg), es media. Si hay un recuento «$x$ de $n$» o un porcentaje, es proporción.</li>
<li><b>¿Probabilidad o intervalo?</b> Si conoces $\mu$ (o $p$) y te preguntan por la muestra ⇒ <b>probabilidad</b> (de la población a la muestra). Si conoces la muestra y te preguntan por $\mu$ (o $p$) ⇒ <b>intervalo</b> (de la muestra a la población).</li>
<li><b>¿Un individuo o la media?</b> «Un empleado elegido al azar» ⇒ $X\sim N(\mu,\sigma)$. «La media de 25 empleados» ⇒ $\bar X\sim N(\mu,\sigma/\sqrt{25})$.</li>
<li><b>¿Error o amplitud?</b> Amplitud $=2E$. «Error máximo», «precisión», «no se equivoque en más de» ⇒ $E$.</li>
</ol>

<h3>Plantilla de respuesta</h3>
<div class="box def"><b>Intervalo de confianza (media)</b>
<ol>
<li>«Sea $X$ = (variable con unidades). $X\sim N(\mu,\sigma=\ldots)$.»</li>
<li>«Datos: $n=\ldots$, $\bar x=\ldots$, $1-\alpha=\ldots$.»</li>
<li>«Como la población es normal (o $n\ge30$, TCL), $\bar X\sim N(\mu,\sigma/\sqrt n)$.»</li>
<li>«$1-\alpha/2=\ldots\Rightarrow z_{\alpha/2}=\ldots$.»</li>
<li>«$E=z_{\alpha/2}\sigma/\sqrt n=\ldots$.»</li>
<li>«$IC=(\bar x-E,\ \bar x+E)=(\ldots,\ \ldots)$ unidades.»</li>
<li>Frase final de interpretación.</li>
</ol></div>
<div class="box def"><b>Probabilidad sobre la media</b>
<ol>
<li>Distribución de $\bar X$ con su justificación.</li>
<li>Escribir la probabilidad pedida: $P(\bar X\gt k)$.</li>
<li>Tipificar: $P\!\left(Z\gt\frac{k-\mu}{\sigma/\sqrt n}\right)$.</li>
<li>Pasos con la tabla y resultado con 4 decimales.</li>
</ol></div>
<div class="box def"><b>Tamaño muestral</b>
<ol>
<li>$E$, $\sigma$ (o $\hat p$ / caso $p=0{,}5$) y $z_{\alpha/2}$.</li>
<li>Desigualdad $n\ge\ldots$ y cálculo.</li>
<li>«El menor entero que verifica la desigualdad es $n=\ldots$.»</li>
</ol></div>

<div class="worked"><div class="wt">Ejemplo resuelto · ejercicio completo tipo PAU</div>
<p>El tiempo diario que los adolescentes dedican a las redes sociales sigue una distribución normal con desviación típica 30 minutos. a) Para una muestra de 36 adolescentes, calcula la probabilidad de que la media sea superior a 130 minutos si la media poblacional es 120 minutos. b) Otra muestra de 100 adolescentes dio una media de 125 minutos; calcula el intervalo de confianza al $95\,\%$ para $\mu$. c) ¿Qué tamaño muestral haría falta para que el error fuese como mucho de 5 minutos al $95\,\%$?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>a)</b> Población normal ⇒ $\bar X\sim N\!\left(120,\ \frac{30}{6}\right)=N(120,\ 5)$. $P(\bar X\gt130)=P(Z\gt2)=1-0{,}9772=0{,}0228$.</li>
<li><b>b)</b> $z_{\alpha/2}=1{,}96$; $E=1{,}96\cdot\frac{30}{10}=5{,}88$; $IC=(119{,}12;\ 130{,}88)$ minutos.</li>
<li><b>c)</b> $n\ge\left(\frac{1{,}96\cdot30}{5}\right)^2=(11{,}76)^2=138{,}2976\Rightarrow n=139$.</li>
</ol>
<p class="result">Resultado: a) $0{,}0228$; b) $(119{,}12;\ 130{,}88)$ min; c) 139 adolescentes.</p></details></div>

<h3>Errores típicos que restan puntos</h3>
<div class="box warn"><b>Los cuatro clásicos</b>
<ul>
<li><b>Confundir $\sigma$ con $\sigma/\sqrt n$.</b> Para probabilidades sobre la media y en el error del intervalo va siempre $\sigma/\sqrt n$. Para un individuo, $\sigma$.</li>
<li><b>No redondear $n$ hacia arriba.</b> $n\ge 138{,}3$ ⇒ $139$, nunca $138$.</li>
<li><b>Usar $z_\alpha$ en vez de $z_{\alpha/2}$.</b> Al $95\,\%$ el valor es $1{,}96$, no $1{,}645$. Busca en la tabla $1-\alpha/2$.</li>
<li><b>No justificar la normalidad.</b> Una línea: «población normal» o «$n\ge30$, TCL».</li>
</ul>
Otros: dar la amplitud cuando piden el error (o al revés); usar porcentajes en la fórmula de la proporción; redondear demasiado pronto (redondea solo el resultado final); interpretar el intervalo como «el 95 % de los individuos».</div>

<div class="box tip"><b>Gestión del tiempo</b>Un ejercicio de inferencia bien entrenado se resuelve en 12–15 minutos. Llévate memorizados $1{,}645$, $1{,}96$ y $2{,}575$, pero ten claro el procedimiento con la tabla para cualquier otro nivel (93 %, 97 %, 98 %…). Si un apartado depende de otro que no te sale, usa un valor razonable y sigue: se puntúa el procedimiento.</div>

<h3>Checklist final</h3>
<ul>
<li>¿He definido la variable con sus unidades y su distribución?</li>
<li>¿He justificado la normalidad de $\bar X$ o de $\hat p$?</li>
<li>¿He usado $\sigma/\sqrt n$ (o $\sqrt{\hat p(1-\hat p)/n}$) y no $\sigma$?</li>
<li>¿El valor crítico corresponde a $1-\alpha/2$?</li>
<li>¿Error o amplitud? ¿He dividido entre 2 si hacía falta?</li>
<li>¿El tamaño muestral está redondeado hacia arriba?</li>
<li>¿Las probabilidades están entre 0 y 1 y tienen sentido (una media lejos de $\mu$ debe tener probabilidad pequeña)?</li>
<li>¿El intervalo contiene a $\bar x$ (o $\hat p$) en su centro?</li>
<li>¿He escrito una frase de conclusión en el contexto del problema?</li>
</ul>

<div class="box tip"><b>En la PAU de Madrid</b>En Matemáticas Aplicadas a las CCSS II suele haber un ejercicio de inferencia (alrededor de 2 puntos) con dos o tres apartados que combinan: probabilidad sobre la media muestral, intervalo de confianza (media o proporción) y tamaño muestral o ejercicio inverso. Se valora el planteamiento: escribir las fórmulas y la distribución antes de sustituir garantiza buena parte de la nota aunque falle una cuenta.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>«El 15 % de los envases presenta defectos. En una muestra de 100…» ¿Qué tipo de ejercicio es?</p><details><summary>Ver solución</summary><p>Probabilidad sobre la proporción muestral: se conoce $p=0{,}15$ y se pregunta por la muestra, $\hat p\approx N(0{,}15,\ \sqrt{0{,}15\cdot0{,}85/100})=N(0{,}15;\ 0{,}0357)$.</p></details></div>
<div class="q"><p>Un compañero calcula un intervalo al $95\,\%$ con $E=1{,}645\cdot\sigma/\sqrt n$. ¿Qué ha hecho mal?</p><details><summary>Ver solución</summary><p>Ha usado $z_\alpha$ en lugar de $z_{\alpha/2}$. El valor correcto es $1{,}96$ (se busca $0{,}975$ en la tabla).</p></details></div>
<div class="q"><p>«¿Cuál es la probabilidad de que un trabajador elegido al azar gane más de 1500 €?» ¿Se usa $\sigma$ o $\sigma/\sqrt n$?</p><details><summary>Ver solución</summary><p>$\sigma$: se pregunta por un individuo, no por una media.</p></details></div>
<div class="q"><p>En un ejercicio sale $n\ge 96{,}04$. ¿Qué respondes?</p><details><summary>Ver solución</summary><p>$n=97$, el menor entero que cumple la desigualdad.</p></details></div>
</div>
`
});
