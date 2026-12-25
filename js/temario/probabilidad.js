/* Temario: Probabilidad (Matemáticas II y Matemáticas Aplicadas a las CCSS II) */

TOPIC({
  id: 'sucesos',
  title: 'Experimentos aleatorios, sucesos y probabilidad',
  sub: 'Espacio muestral, álgebra de sucesos, axiomas de la probabilidad, Laplace y recuento',
  html: R`
<p>La probabilidad es la herramienta matemática para medir la incertidumbre. Antes de calcular nada hay que saber <b>describir</b> qué puede pasar (el espacio muestral), <b>nombrar</b> los sucesos que nos interesan y <b>combinarlos</b> con operaciones como la unión o la intersección. Casi todos los ejercicios de la PAU, por complicados que parezcan, se reducen a traducir el enunciado a este lenguaje y aplicar dos o tres fórmulas básicas.</p>

<h3>Experimentos aleatorios y espacio muestral</h3>
<div class="box def"><b>Experimento aleatorio</b> Es aquel que, repetido en las mismas condiciones, puede dar resultados distintos y no se puede predecir cuál saldrá (lanzar un dado, extraer una carta, elegir una persona al azar). Si el resultado se conoce de antemano, el experimento es <i>determinista</i>.</div>
<div class="box def"><b>Espacio muestral</b> Es el conjunto $\Omega$ (o $E$) de todos los resultados posibles. Cada resultado individual es un <b>suceso elemental</b>. Un <b>suceso</b> es cualquier subconjunto de $\Omega$.</div>
<ul>
<li>Lanzar un dado: $\Omega=\{1,2,3,4,5,6\}$. El suceso «salir par» es $A=\{2,4,6\}$.</li>
<li>Lanzar dos monedas: $\Omega=\{CC,CX,XC,XX\}$ (4 resultados, no 3: $CX$ y $XC$ son distintos).</li>
<li>Lanzar dos dados: $\Omega$ tiene $6\cdot 6=36$ pares ordenados $(a,b)$.</li>
</ul>
<p><b>Tipos de sucesos:</b></p>
<ul>
<li><b>Suceso seguro</b>: $\Omega$, ocurre siempre.</li>
<li><b>Suceso imposible</b>: $\emptyset$, no ocurre nunca.</li>
<li><b>Suceso contrario</b> de $A$: $\bar A$ (o $A^c$), ocurre cuando no ocurre $A$.</li>
<li><b>Sucesos incompatibles</b>: $A\cap B=\emptyset$, no pueden ocurrir a la vez. Por ejemplo, $A$ y $\bar A$ siempre lo son.</li>
<li>$A\subset B$: «$A$ implica $B$», siempre que ocurre $A$ ocurre $B$.</li>
</ul>

<h3>Operaciones con sucesos y leyes de De Morgan</h3>
<div class="tw"><table class="t">
<tr><th>Operación</th><th>Notación</th><th>Significado en lenguaje natural</th></tr>
<tr><td>Unión</td><td>$A\cup B$</td><td>Ocurre $A$ <b>o</b> $B$ (al menos uno de los dos)</td></tr>
<tr><td>Intersección</td><td>$A\cap B$</td><td>Ocurren $A$ <b>y</b> $B$ a la vez (ambos)</td></tr>
<tr><td>Contrario</td><td>$\bar A$</td><td><b>No</b> ocurre $A$</td></tr>
<tr><td>Diferencia</td><td>$A-B=A\cap\bar B$</td><td>Ocurre $A$ pero <b>no</b> $B$ («solo $A$»)</td></tr>
<tr><td>Ninguno</td><td>$\bar A\cap\bar B$</td><td>No ocurre ni $A$ ni $B$</td></tr>
<tr><td>Exactamente uno</td><td>$(A\cap\bar B)\cup(\bar A\cap B)$</td><td>Ocurre uno y solo uno</td></tr>
</table></div>
<div class="box def"><b>Leyes de De Morgan</b>
$$\overline{A\cup B}=\bar A\cap\bar B\qquad\qquad \overline{A\cap B}=\bar A\cup\bar B$$
En palabras: «no ocurre ninguno» es lo contrario de «ocurre al menos uno»; y «no ocurren ambos» equivale a «falla al menos uno».</div>
<p>Las operaciones se visualizan muy bien con diagramas de Venn. Prueba a mover las probabilidades en la animación y observa cómo cambia cada región:</p>
<div data-w="sucesos"></div>

<h3>Definición axiomática y propiedades de la probabilidad</h3>
<div class="box def"><b>Axiomas de Kolmogórov</b> Una probabilidad es una función $P$ que asigna a cada suceso un número real de modo que:
<ol><li>$P(A)\ge 0$ para todo suceso $A$.</li>
<li>$P(\Omega)=1$.</li>
<li>Si $A$ y $B$ son incompatibles, $P(A\cup B)=P(A)+P(B)$.</li></ol></div>
<p>De los axiomas se deducen todas las propiedades que usarás en los ejercicios:</p>
<ul>
<li>$P(\bar A)=1-P(A)$ y $P(\emptyset)=0$.</li>
<li>$0\le P(A)\le 1$. Si $A\subset B$, entonces $P(A)\le P(B)$.</li>
<li><b>Unión de dos sucesos</b>: $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ (se resta la intersección porque se ha contado dos veces).</li>
<li><b>Diferencia</b>: $P(A\cap\bar B)=P(A)-P(A\cap B)$.</li>
<li><b>Ninguno</b>: $P(\bar A\cap\bar B)=P(\overline{A\cup B})=1-P(A\cup B)$.</li>
<li><b>No ambos</b>: $P(\bar A\cup\bar B)=P(\overline{A\cap B})=1-P(A\cap B)$.</li>
<li>Exactamente uno: $P(A)+P(B)-2P(A\cap B)$.</li>
<li>Tres sucesos: $P(A\cup B\cup C)=P(A)+P(B)+P(C)-P(A\cap B)-P(A\cap C)-P(B\cap C)+P(A\cap B\cap C)$.</li>
</ul>
<div class="box tip"><b>El truco de las cuatro regiones</b> Con dos sucesos, $\Omega$ queda partido en 4 trozos disjuntos: $A\cap B$, $A\cap\bar B$, $\bar A\cap B$ y $\bar A\cap\bar B$, que suman 1. Si conoces tres datos independientes (por ejemplo $P(A)$, $P(B)$ y $P(A\cup B)$), calcula primero $P(A\cap B)$ y rellena las cuatro regiones: cualquier pregunta sale sumando trozos.</div>

<h3>Regla de Laplace</h3>
<div class="box def"><b>Regla de Laplace</b> Si el espacio muestral es finito y todos los sucesos elementales son <b>equiprobables</b>:
$$P(A)=\frac{\text{número de casos favorables a }A}{\text{número de casos posibles}}$$</div>
<div class="box warn"><b>Cuidado con la equiprobabilidad</b> Al lanzar dos dados, la suma puede valer 2, 3, …, 12 (11 valores), pero <b>no</b> son equiprobables: hay que contar sobre los 36 pares ordenados. Sumar 7 tiene probabilidad $6/36$, mientras que sumar 2 tiene probabilidad $1/36$.</div>
<div class="box ex"><b>Ejemplo</b> Se lanzan dos dados. Casos posibles: 36. «Suma 7»: $(1,6)$, $(2,5)$, $(3,4)$, $(4,3)$, $(5,2)$, $(6,1)$, luego $P=6/36=1/6$. «Al menos un seis»: lo contrario es «ningún seis», con $5\cdot5=25$ casos, así que $P=1-25/36=11/36$.</div>

<h3>Técnicas de recuento</h3>
<p>Cuando hay muchos casos, en lugar de enumerarlos se cuentan con combinatoria. La pregunta clave es: <b>¿importa el orden?</b> y <b>¿se pueden repetir elementos?</b></p>
<div class="tw"><table class="t">
<tr><th>Tipo</th><th>¿Orden?</th><th>¿Repetición?</th><th>Fórmula</th><th>Ejemplo</th></tr>
<tr><td>Variaciones con repetición</td><td>Sí</td><td>Sí</td><td>$VR_{n,k}=n^k$</td><td>Claves de 4 cifras: $10^4$</td></tr>
<tr><td>Variaciones sin repetición</td><td>Sí</td><td>No</td><td>$V_{n,k}=\dfrac{n!}{(n-k)!}$</td><td>Oro, plata y bronce entre 8: $8\cdot7\cdot6=336$</td></tr>
<tr><td>Permutaciones</td><td>Sí (todos)</td><td>No</td><td>$P_n=n!$</td><td>Ordenar 5 libros: $120$</td></tr>
<tr><td>Combinaciones</td><td>No</td><td>No</td><td>$C_{n,k}=\dbinom nk=\dfrac{n!}{k!\,(n-k)!}$</td><td>Comité de 3 entre 9: $84$</td></tr>
</table></div>
<div class="box def"><b>Números combinatorios</b> $\dbinom nk$ («$n$ sobre $k$») cuenta los subconjuntos de $k$ elementos de un conjunto de $n$. Propiedades: $\dbinom n0=\dbinom nn=1$, $\dbinom n1=n$, $\dbinom nk=\dbinom n{n-k}$. Por ejemplo $\dbinom{9}{3}=\dfrac{9\cdot8\cdot7}{3\cdot2\cdot1}=84$.</div>
<div class="worked"><div class="wt">Ejemplo resuelto · recuento y Laplace</div>
<p>En un grupo hay 5 chicos y 4 chicas. Se eligen al azar 3 personas para formar un comité. Calcula la probabilidad de que el comité tenga exactamente 2 chicas y la de que tenga al menos una chica.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Casos posibles:</b> el orden no importa y no hay repetición: $\dbinom 93=84$.</li>
<li><b>Exactamente 2 chicas:</b> se eligen 2 de las 4 chicas y 1 de los 5 chicos: $\dbinom42\dbinom51=6\cdot5=30$. Por Laplace, $P=\dfrac{30}{84}=\dfrac{5}{14}\approx0{,}3571$.</li>
<li><b>Al menos una chica:</b> pasamos al contrario, «ninguna chica» = los 3 son chicos: $\dbinom53=10$ casos. $P=1-\dfrac{10}{84}=\dfrac{74}{84}=\dfrac{37}{42}\approx0{,}8810$.</li>
</ol>
<p class="result">Resultado: $P(\text{2 chicas})=5/14\approx0{,}3571$; $P(\text{al menos una chica})=37/42\approx0{,}8810$.</p></details></div>

<h3>Ejercicios típicos: dadas algunas probabilidades, calcula otras</h3>
<p><b>Método:</b> (1) escribe los datos con notación; (2) traduce cada pregunta a una expresión con $\cup,\cap$ y contrarios; (3) calcula $P(A\cap B)$ si no te la dan, con la fórmula de la unión; (4) usa De Morgan y la diferencia.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Sean $A$ y $B$ dos sucesos con $P(A)=0{,}5$, $P(B)=0{,}4$ y $P(A\cup B)=0{,}7$. Calcula: a) $P(A\cap B)$; b) $P(\bar A\cap\bar B)$; c) $P(A\cap\bar B)$; d) $P(\bar A\cup\bar B)$; e) la probabilidad de que ocurra exactamente uno de los dos.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>a)</b> De la fórmula de la unión: $P(A\cap B)=P(A)+P(B)-P(A\cup B)=0{,}5+0{,}4-0{,}7=0{,}2$.</li>
<li><b>b)</b> Por De Morgan: $P(\bar A\cap\bar B)=1-P(A\cup B)=1-0{,}7=0{,}3$.</li>
<li><b>c)</b> «Solo $A$»: $P(A\cap\bar B)=P(A)-P(A\cap B)=0{,}5-0{,}2=0{,}3$.</li>
<li><b>d)</b> Por De Morgan: $P(\bar A\cup\bar B)=1-P(A\cap B)=1-0{,}2=0{,}8$.</li>
<li><b>e)</b> Exactamente uno: $P(A\cap\bar B)+P(\bar A\cap B)=0{,}3+(0{,}4-0{,}2)=0{,}5$. Comprobación: las cuatro regiones son $0{,}2+0{,}3+0{,}2+0{,}3=1$. ✓</li>
</ol>
<p class="result">Resultado: a) 0,2 · b) 0,3 · c) 0,3 · d) 0,8 · e) 0,5.</p></details></div>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Se sabe que $P(\bar A)=0{,}6$, $P(B)=0{,}3$ y $P(\bar A\cap\bar B)=0{,}42$. a) Calcula $P(A\cup B)$ y $P(A\cap B)$. b) ¿Son $A$ y $B$ incompatibles? c) Calcula $P(\bar A\cap B)$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Dato oculto:</b> $P(A)=1-P(\bar A)=1-0{,}6=0{,}4$.</li>
<li><b>a)</b> $P(A\cup B)=1-P(\overline{A\cup B})=1-P(\bar A\cap\bar B)=1-0{,}42=0{,}58$. Entonces $P(A\cap B)=0{,}4+0{,}3-0{,}58=0{,}12$.</li>
<li><b>b)</b> No son incompatibles, porque $P(A\cap B)=0{,}12\ne0$: pueden ocurrir a la vez. (Además $P(A)P(B)=0{,}4\cdot0{,}3=0{,}12$, así que son independientes; lo veremos en el tema siguiente.)</li>
<li><b>c)</b> $P(\bar A\cap B)=P(B)-P(A\cap B)=0{,}3-0{,}12=0{,}18$.</li>
</ol>
<p class="result">Resultado: $P(A\cup B)=0{,}58$, $P(A\cap B)=0{,}12$; no incompatibles; $P(\bar A\cap B)=0{,}18$.</p></details></div>
<div class="worked"><div class="wt">Ejemplo resuelto · porcentajes</div>
<p>En una ciudad, el 45 % de los habitantes lee el periódico A, el 30 % lee el periódico B y el 15 % lee ambos. Elegida una persona al azar, calcula la probabilidad de que: a) lea algún periódico; b) no lea ninguno; c) lea solo uno.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Sucesos:</b> $A$ = «lee A», $B$ = «lee B». Datos: $P(A)=0{,}45$, $P(B)=0{,}30$, $P(A\cap B)=0{,}15$.</li>
<li><b>a)</b> $P(A\cup B)=0{,}45+0{,}30-0{,}15=0{,}60$.</li>
<li><b>b)</b> $P(\bar A\cap\bar B)=1-0{,}60=0{,}40$.</li>
<li><b>c)</b> Solo uno: $P(A\cup B)-P(A\cap B)=0{,}60-0{,}15=0{,}45$.</li>
</ol>
<p class="result">Resultado: a) 0,60 · b) 0,40 · c) 0,45.</p></details></div>

<h3>Errores frecuentes</h3>
<div class="box warn"><b>No confundas</b>
<ul>
<li>$P(A\cup B)=P(A)+P(B)$ <b>solo</b> si $A$ y $B$ son incompatibles.</li>
<li>$\overline{A\cap B}$ (no ambos) es distinto de $\bar A\cap\bar B$ (ninguno).</li>
<li>Una probabilidad nunca es negativa ni mayor que 1: si te sale $P(A\cap B)=-0{,}1$, los datos o la cuenta están mal.</li>
<li>Incompatibles no es lo mismo que contrarios: $A$ y $\bar A$ son incompatibles <i>y además</i> su unión es $\Omega$.</li>
</ul></div>
<div class="box tip"><b>En la PAU de Madrid</b> Es frecuente un apartado inicial «dadas $P(A)$, $P(B)$ y algún dato más, calcula…». Escribe siempre la fórmula usada (unión, De Morgan, diferencia) antes de sustituir: el corrector puntúa el planteamiento. Comprueba al final que las cuatro regiones del Venn suman 1.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>Si $P(A)=0{,}6$, $P(B)=0{,}5$ y $P(A\cap B)=0{,}3$, ¿cuánto vale $P(\bar A\cap\bar B)$?</p><details><summary>Ver solución</summary><p>$P(A\cup B)=0{,}6+0{,}5-0{,}3=0{,}8$, luego $P(\bar A\cap\bar B)=1-0{,}8=0{,}2$.</p></details></div>
<div class="q"><p>¿Pueden ser incompatibles dos sucesos con $P(A)=0{,}7$ y $P(B)=0{,}5$?</p><details><summary>Ver solución</summary><p>No. Si lo fueran, $P(A\cup B)=0{,}7+0{,}5=1{,}2\gt1$, imposible. Necesariamente $P(A\cap B)\ge0{,}2$.</p></details></div>
<div class="q"><p>Escribe con operaciones el suceso «ocurre $B$ pero no $A$» y su probabilidad.</p><details><summary>Ver solución</summary><p>$\bar A\cap B=B-A$; $P(\bar A\cap B)=P(B)-P(A\cap B)$.</p></details></div>
<div class="q"><p>Se lanzan tres monedas. ¿Probabilidad de obtener al menos una cara?</p><details><summary>Ver solución</summary><p>Hay $2^3=8$ casos; el contrario «ninguna cara» es solo $XXX$. $P=1-1/8=7/8$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'condicionada',
  title: 'Probabilidad condicionada e independencia',
  sub: 'Reducir el espacio muestral, regla del producto, independencia, tablas de contingencia y árboles',
  html: R`
<p>Muchas veces disponemos de <b>información parcial</b>: sabemos que algo ya ha ocurrido. Esa información cambia las probabilidades. Si sabemos que el dado ha salido par, la probabilidad de que sea un 6 ya no es $1/6$, sino $1/3$, porque solo quedan tres resultados posibles. Esa es la idea de la probabilidad condicionada: <b>reducir el espacio muestral</b> a lo que sabemos que ha ocurrido.</p>

<h3>Definición e intuición</h3>
<div class="box def"><b>Probabilidad condicionada</b> Si $P(B)\gt0$, la probabilidad de $A$ condicionada a $B$ («de $A$ sabiendo que ha ocurrido $B$») es
$$P(A|B)=\frac{P(A\cap B)}{P(B)}$$</div>
<p>Interpretación: $B$ pasa a ser el nuevo espacio muestral, y de él solo nos interesa la parte que también está en $A$, es decir, $A\cap B$. Con casos equiprobables:
$$P(A|B)=\frac{\text{casos de }A\cap B}{\text{casos de }B}$$</p>
<div class="box ex"><b>Ejemplo</b> Se lanza un dado. $A$ = «sale 6», $B$ = «sale par». $P(A|B)=\dfrac{P(\{6\})}{P(\{2,4,6\})}=\dfrac{1/6}{3/6}=\dfrac13$. En cambio, $P(B|A)=1$: si ha salido un 6, seguro que es par.</div>
<div class="box warn"><b>$P(A|B)$ no es $P(B|A)$</b> La probabilidad de que una persona con fiebre tenga gripe no es la misma que la de que una persona con gripe tenga fiebre. Lo que va <b>detrás de la barra</b> es lo que se sabe (el nuevo total).</div>
<p>La probabilidad condicionada cumple todas las propiedades de una probabilidad; en particular $P(\bar A|B)=1-P(A|B)$. Pero, ojo, $P(A|\bar B)\ne1-P(A|B)$ en general.</p>

<h3>Regla del producto</h3>
<div class="box def"><b>Regla del producto (probabilidad compuesta)</b> Despejando de la definición:
$$P(A\cap B)=P(B)\,P(A|B)=P(A)\,P(B|A)$$
Para tres sucesos: $P(A\cap B\cap C)=P(A)\,P(B|A)\,P(C|A\cap B)$.</div>
<p>Es la fórmula que se usa al recorrer una rama de un diagrama de árbol: se multiplican las probabilidades de las ramas, cada una condicionada a lo que ha pasado antes.</p>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Sean $A$ y $B$ sucesos con $P(A)=0{,}3$, $P(B)=0{,}5$ y $P(A|B)=0{,}4$. Calcula $P(A\cap B)$, $P(A\cup B)$, $P(B|A)$ y $P(A|\bar B)$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Intersección</b> (regla del producto): $P(A\cap B)=P(B)P(A|B)=0{,}5\cdot0{,}4=0{,}2$.</li>
<li><b>Unión:</b> $P(A\cup B)=0{,}3+0{,}5-0{,}2=0{,}6$.</li>
<li><b>$P(B|A)$:</b> $\dfrac{P(A\cap B)}{P(A)}=\dfrac{0{,}2}{0{,}3}=\dfrac23\approx0{,}6667$.</li>
<li><b>$P(A|\bar B)$:</b> $\dfrac{P(A\cap\bar B)}{P(\bar B)}=\dfrac{P(A)-P(A\cap B)}{1-P(B)}=\dfrac{0{,}3-0{,}2}{0{,}5}=0{,}2$.</li>
</ol>
<p class="result">Resultado: $P(A\cap B)=0{,}2$; $P(A\cup B)=0{,}6$; $P(B|A)=2/3$; $P(A|\bar B)=0{,}2$.</p></details></div>

<h3>Sucesos independientes</h3>
<div class="box def"><b>Independencia</b> $A$ y $B$ son <b>independientes</b> si la ocurrencia de uno no modifica la probabilidad del otro: $P(A|B)=P(A)$. Equivalentemente (y es la condición que se comprueba):
$$P(A\cap B)=P(A)\cdot P(B)$$</div>
<p><b>Propiedad:</b> si $A$ y $B$ son independientes, también lo son $A$ y $\bar B$, $\bar A$ y $B$, y $\bar A$ y $\bar B$. Demostración del primero: $P(A\cap\bar B)=P(A)-P(A\cap B)=P(A)-P(A)P(B)=P(A)\,(1-P(B))=P(A)P(\bar B)$.</p>
<p>Consecuencia muy útil: con $A,B$ independientes, $P(A\cup B)=1-P(\bar A)P(\bar B)$.</p>
<div class="tw"><table class="t">
<tr><th></th><th>Incompatibles</th><th>Independientes</th></tr>
<tr><td>Definición</td><td>$A\cap B=\emptyset$, $P(A\cap B)=0$</td><td>$P(A\cap B)=P(A)P(B)$</td></tr>
<tr><td>Idea</td><td>No pueden ocurrir a la vez</td><td>Uno no influye en el otro</td></tr>
<tr><td>Unión</td><td>$P(A)+P(B)$</td><td>$P(A)+P(B)-P(A)P(B)$</td></tr>
<tr><td>Ejemplo</td><td>«Sale 1» y «sale 2» en un dado</td><td>«Cara en la moneda» y «6 en el dado»</td></tr>
</table></div>
<div class="box warn"><b>Incompatibles ≠ independientes</b> Si $P(A)\gt0$ y $P(B)\gt0$, dos sucesos incompatibles <b>nunca</b> son independientes: saber que ha ocurrido $A$ hace que $B$ sea imposible, así que influye totalmente ($P(A\cap B)=0\ne P(A)P(B)$).</div>
<div class="box ex"><b>Ejemplo</b> $A$ y $B$ independientes con $P(A)=0{,}3$ y $P(B)=0{,}5$: $P(A\cap B)=0{,}15$, $P(A\cup B)=0{,}3+0{,}5-0{,}15=0{,}65$. Comprobación con contrarios: $1-0{,}7\cdot0{,}5=1-0{,}35=0{,}65$. ✓</div>

<div data-w="condicion"></div>

<h3>Tablas de contingencia</h3>
<p>Cuando la población se clasifica según <b>dos características</b> con dos (o más) opciones cada una, una tabla de doble entrada lo organiza todo. Se trabaja con porcentajes o probabilidades y se completa con los totales.</p>
<p><b>Cómo construirla a partir de porcentajes:</b></p>
<ol>
<li>Pon una característica en filas ($A$, $\bar A$) y la otra en columnas ($B$, $\bar B$), con fila y columna de totales; la esquina vale 1 (o 100 %).</li>
<li>Coloca los datos «absolutos» (marginales o intersecciones) directamente.</li>
<li>Los datos del tipo «el 40 % <b>de los</b> $A$ cumple $B$» son condicionadas: $P(B|A)=0{,}4$. Conviértelos en intersecciones con la regla del producto: $P(A\cap B)=P(A)\cdot0{,}4$.</li>
<li>Completa el resto restando: cada fila y cada columna deben sumar su total.</li>
<li>Las condicionadas se leen dividiendo una casilla por el total de su fila o columna.</li>
</ol>
<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>En un instituto el 60 % del alumnado son chicas. Practican deporte el 40 % de las chicas y el 30 % de los chicos. Se elige un estudiante al azar. a) ¿Probabilidad de que practique deporte? b) Si practica deporte, ¿probabilidad de que sea chica? c) ¿Son independientes «ser chica» y «practicar deporte»?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Sucesos:</b> $M$ = «es chica», $H=\bar M$ = «es chico», $D$ = «practica deporte». Datos: $P(M)=0{,}6$, $P(D|M)=0{,}4$, $P(D|H)=0{,}3$.</li>
<li><b>Intersecciones:</b> $P(M\cap D)=0{,}6\cdot0{,}4=0{,}24$; $P(H\cap D)=0{,}4\cdot0{,}3=0{,}12$.</li>
<li><b>Tabla completa:</b>
<div class="tw"><table class="t"><tr><th></th><th>$D$</th><th>$\bar D$</th><th>Total</th></tr>
<tr><td>$M$</td><td>0,24</td><td>0,36</td><td>0,60</td></tr>
<tr><td>$H$</td><td>0,12</td><td>0,28</td><td>0,40</td></tr>
<tr><td>Total</td><td>0,36</td><td>0,64</td><td>1</td></tr></table></div></li>
<li><b>a)</b> $P(D)=0{,}36$ (total de la columna).</li>
<li><b>b)</b> $P(M|D)=\dfrac{P(M\cap D)}{P(D)}=\dfrac{0{,}24}{0{,}36}=\dfrac23\approx0{,}6667$.</li>
<li><b>c)</b> $P(M)P(D)=0{,}6\cdot0{,}36=0{,}216\ne0{,}24=P(M\cap D)$. No son independientes (también se ve en que $P(D|M)=0{,}4\ne P(D)=0{,}36$).</li>
</ol>
<p class="result">Resultado: a) 0,36 · b) 2/3 ≈ 0,6667 · c) No son independientes.</p></details></div>

<h3>Experimentos compuestos: con y sin reemplazamiento</h3>
<p>Un experimento compuesto encadena varias etapas (sacar dos bolas, dos cartas, lanzar dado y moneda…).</p>
<ul>
<li><b>Con reemplazamiento</b>: se devuelve lo extraído; la composición no cambia y las extracciones son <b>independientes</b>. Se multiplican probabilidades simples.</li>
<li><b>Sin reemplazamiento</b>: la segunda extracción depende de la primera; se usan probabilidades <b>condicionadas</b> (cambia el número de bolas o cartas).</li>
</ul>
<div class="worked"><div class="wt">Ejemplo resuelto · urna</div>
<p>Una urna contiene 5 bolas rojas y 3 azules. Se extraen dos bolas. Calcula la probabilidad de que ambas sean rojas y de que sean de distinto color: a) sin reemplazamiento; b) con reemplazamiento.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Notación:</b> $R_1$ = «roja en la 1.ª», $R_2$ = «roja en la 2.ª», análogamente $A_1$, $A_2$.</li>
<li><b>a) Sin reemplazamiento:</b> $P(R_1\cap R_2)=P(R_1)P(R_2|R_1)=\dfrac58\cdot\dfrac47=\dfrac{20}{56}=\dfrac5{14}\approx0{,}3571$.</li>
<li>Distinto color: $P(R_1\cap A_2)+P(A_1\cap R_2)=\dfrac58\cdot\dfrac37+\dfrac38\cdot\dfrac57=\dfrac{30}{56}=\dfrac{15}{28}\approx0{,}5357$.</li>
<li><b>b) Con reemplazamiento:</b> $P(R_1\cap R_2)=\dfrac58\cdot\dfrac58=\dfrac{25}{64}\approx0{,}3906$; distinto color: $2\cdot\dfrac58\cdot\dfrac38=\dfrac{30}{64}=\dfrac{15}{32}\approx0{,}4688$.</li>
</ol>
<p class="result">Resultado: sin reemplazamiento 5/14 y 15/28; con reemplazamiento 25/64 y 15/32.</p></details></div>
<div class="worked"><div class="wt">Ejemplo resuelto · cartas</div>
<p>De una baraja española (40 cartas, 10 de cada palo) se extraen dos cartas sin devolución. ¿Probabilidad de obtener al menos un oro?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Contrario:</b> «al menos un oro» es lo contrario de «ningún oro».</li>
<li><b>Ningún oro:</b> $P(\bar O_1\cap\bar O_2)=\dfrac{30}{40}\cdot\dfrac{29}{39}=\dfrac{870}{1560}=\dfrac{29}{52}$.</li>
<li><b>Resultado:</b> $P=1-\dfrac{29}{52}=\dfrac{23}{52}\approx0{,}4423$.</li>
</ol>
<p class="result">Resultado: $23/52\approx0{,}4423$.</p></details></div>

<h3>Diagramas de árbol</h3>
<p>El árbol representa un experimento por etapas. Reglas:</p>
<ol>
<li>De cada nudo salen ramas con todos los resultados posibles de esa etapa; sus probabilidades <b>suman 1</b>.</li>
<li>Las probabilidades de las ramas de la segunda etapa son <b>condicionadas</b> al camino recorrido.</li>
<li>La probabilidad de un camino completo es el <b>producto</b> de sus ramas (regla del producto).</li>
<li>La probabilidad de un suceso que se alcanza por varios caminos es la <b>suma</b> de esos caminos.</li>
</ol>
<div class="box tip"><b>¿Tabla o árbol?</b> Si hay dos características que se cruzan en una población (sexo y deporte, edad y opinión) suele ser más cómoda la tabla. Si el experimento ocurre en etapas sucesivas (primero se elige urna, luego bola) o hay más de dos etapas, el árbol es más natural. Ambos métodos dan lo mismo.</div>
<div class="box warn"><b>Errores frecuentes</b>
<ul>
<li>Escribir $P(A\cap B)=P(A)P(B)$ sin saber que son independientes.</li>
<li>Confundir «el 40 % de las chicas practica deporte» ($P(D|M)$) con «el 40 % son chicas que practican deporte» ($P(M\cap D)$).</li>
<li>En extracciones sin reemplazamiento, olvidar restar 1 al total en la segunda extracción.</li>
<li>Dividir por el total equivocado al calcular una condicionada en la tabla.</li>
</ul></div>
<div class="box tip"><b>En la PAU de Madrid</b> Suele pedirse justificar si dos sucesos son independientes: escribe explícitamente $P(A\cap B)$ y $P(A)P(B)$, compáralos y concluye con una frase. Si te piden «¿son incompatibles?», comprueba si $P(A\cap B)=0$.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>Si $P(A)=0{,}5$, $P(B)=0{,}4$ y $A$, $B$ son independientes, calcula $P(\bar A\cap\bar B)$.</p><details><summary>Ver solución</summary><p>Los contrarios también son independientes: $P(\bar A\cap\bar B)=0{,}5\cdot0{,}6=0{,}3$.</p></details></div>
<div class="q"><p>Dos sucesos con $P(A)=0{,}2$, $P(B)=0{,}3$ son incompatibles. ¿Son independientes?</p><details><summary>Ver solución</summary><p>No: $P(A\cap B)=0$, pero $P(A)P(B)=0{,}06\ne0$.</p></details></div>
<div class="q"><p>Con $P(B)=0{,}25$ y $P(A\cap B)=0{,}1$, calcula $P(A|B)$.</p><details><summary>Ver solución</summary><p>$P(A|B)=0{,}1/0{,}25=0{,}4$.</p></details></div>
<div class="q"><p>Una urna tiene 4 bolas blancas y 2 negras. Se sacan dos sin reemplazamiento. ¿Probabilidad de que ambas sean negras?</p><details><summary>Ver solución</summary><p>$\dfrac26\cdot\dfrac15=\dfrac2{30}=\dfrac1{15}\approx0{,}0667$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'bayes',
  title: 'Probabilidad total y teorema de Bayes',
  sub: 'Sistemas completos de sucesos, probabilidad total, probabilidades a posteriori y cómo reconocer cada pregunta',
  html: R`
<p>Imagina que un producto puede venir de varias fábricas, cada una con su tasa de defectos. Dos preguntas aparecen siempre: «¿qué probabilidad hay de que un producto sea defectuoso?» (<b>probabilidad total</b>: se suman todas las vías por las que puede ocurrir) y «si ha salido defectuoso, ¿de qué fábrica es más probable que venga?» (<b>Bayes</b>: se razona hacia atrás, de los efectos a las causas). Es el ejercicio de probabilidad más típico de la PAU.</p>

<h3>Sistema completo de sucesos</h3>
<div class="box def"><b>Sistema completo de sucesos</b> Los sucesos $A_1,A_2,\ldots,A_n$ forman un sistema completo si:
<ul><li>son incompatibles dos a dos: $A_i\cap A_j=\emptyset$ si $i\ne j$;</li>
<li>su unión es todo el espacio: $A_1\cup A_2\cup\dots\cup A_n=\Omega$.</li></ul>
Es decir, en cada realización ocurre <b>uno y solo uno</b> de ellos. En consecuencia $P(A_1)+\dots+P(A_n)=1$.</div>
<p>Ejemplos: las fábricas de procedencia de una pieza; «estar enfermo» y «estar sano»; las urnas posibles; los partidos a los que vota un encuestado. Siempre, $A$ y $\bar A$ forman un sistema completo.</p>

<h3>Teorema de la probabilidad total</h3>
<div class="box def"><b>Probabilidad total</b> Si $A_1,\ldots,A_n$ es un sistema completo y $B$ es cualquier suceso:
$$P(B)=P(A_1)P(B|A_1)+P(A_2)P(B|A_2)+\dots+P(A_n)P(B|A_n)$$</div>
<p><b>Por qué funciona:</b> $B$ se parte en trozos disjuntos $B\cap A_1,\ldots,B\cap A_n$; cada trozo vale $P(A_i)P(B|A_i)$ por la regla del producto, y se suman. En el árbol: <b>se suman todos los caminos que acaban en $B$</b>.</p>

<h3>Teorema de Bayes</h3>
<div class="box def"><b>Teorema de Bayes</b> En las mismas condiciones, si $P(B)\gt0$:
$$P(A_i|B)=\frac{P(A_i)\,P(B|A_i)}{P(B)}=\frac{P(A_i)\,P(B|A_i)}{\sum_j P(A_j)P(B|A_j)}$$</div>
<p><b>Interpretación:</b> $P(A_i)$ son las probabilidades <b>a priori</b> (antes de saber nada), $P(B|A_i)$ las <b>verosimilitudes</b> y $P(A_i|B)$ las probabilidades <b>a posteriori</b>: cómo cambia nuestra creencia sobre la causa $A_i$ después de observar el efecto $B$. En el árbol: <b>camino que nos interesa dividido entre la suma de todos los caminos que llevan a $B$</b>.</p>
<p>Juega con la animación: cambia las probabilidades a priori y las condicionadas y observa cómo varía la probabilidad a posteriori.</p>
<div data-w="prueba"></div>

<h3>Cómo reconocer cada tipo de pregunta</h3>
<div class="tw"><table class="t">
<tr><th>Si el enunciado dice…</th><th>Se calcula</th><th>Herramienta</th></tr>
<tr><td>«¿Probabilidad de que sea defectuoso / dé positivo / salga blanca?» (sin más información)</td><td>$P(B)$</td><td>Probabilidad total</td></tr>
<tr><td>«¿Probabilidad de que venga de A <b>y</b> sea defectuoso?»</td><td>$P(A\cap B)$</td><td>Un solo camino del árbol</td></tr>
<tr><td>«<b>Sabiendo que</b> es defectuoso, ¿probabilidad de que venga de A?», «si ha dado positivo…», «se ha extraído una bola blanca, ¿de qué urna…?»</td><td>$P(A|B)$</td><td>Bayes</td></tr>
<tr><td>«De las piezas de la fábrica A, ¿qué proporción es defectuosa?»</td><td>$P(B|A)$</td><td>Dato directo (rama del árbol)</td></tr>
</table></div>
<div class="box tip"><b>Receta en 5 pasos</b>
<ol><li>Define los sucesos del sistema completo ($A_1,\ldots,A_n$) y el suceso observado ($B$).</li>
<li>Escribe los datos: a priori $P(A_i)$ y condicionadas $P(B|A_i)$ (y sus contrarias $P(\bar B|A_i)=1-P(B|A_i)$).</li>
<li>Dibuja el árbol: primero las causas, luego el efecto.</li>
<li>Calcula $P(B)$ con la probabilidad total.</li>
<li>Para la pregunta «sabiendo que…», aplica Bayes reutilizando $P(B)$. Si lo observado es $\bar B$, usa $P(\bar B)=1-P(B)$.</li></ol></div>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU (fábricas)</div>
<p>Una empresa fabrica piezas en tres máquinas: la máquina A produce el 50 %, la B el 30 % y la C el 20 %. El porcentaje de piezas defectuosas es del 2 % en A, del 3 % en B y del 5 % en C. a) ¿Probabilidad de que una pieza elegida al azar sea defectuosa? b) Si una pieza es defectuosa, ¿qué máquina es la más probable? c) Si una pieza no es defectuosa, ¿probabilidad de que proceda de A?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Sucesos:</b> $A,B,C$ = «procede de esa máquina» (sistema completo), $D$ = «es defectuosa». $P(A)=0{,}5$, $P(B)=0{,}3$, $P(C)=0{,}2$; $P(D|A)=0{,}02$, $P(D|B)=0{,}03$, $P(D|C)=0{,}05$.</li>
<li><b>a) Probabilidad total:</b> $P(D)=0{,}5\cdot0{,}02+0{,}3\cdot0{,}03+0{,}2\cdot0{,}05=0{,}010+0{,}009+0{,}010=0{,}029$.</li>
<li><b>b) Bayes:</b> $P(A|D)=\dfrac{0{,}010}{0{,}029}\approx0{,}3448$; $P(B|D)=\dfrac{0{,}009}{0{,}029}\approx0{,}3103$; $P(C|D)=\dfrac{0{,}010}{0{,}029}\approx0{,}3448$. Las tres suman 1. A y C empatan como las más probables: C fabrica poco pero tiene muchos defectos.</li>
<li><b>c)</b> $P(\bar D)=1-0{,}029=0{,}971$ y $P(A\cap\bar D)=0{,}5\cdot0{,}98=0{,}49$. $P(A|\bar D)=\dfrac{0{,}49}{0{,}971}\approx0{,}5046$.</li>
</ol>
<p class="result">Resultado: a) 0,029 · b) A y C, con 0,3448 cada una (B: 0,3103) · c) ≈ 0,5046.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU (test diagnóstico)</div>
<p>Una enfermedad afecta al 1 % de la población. Un test la detecta en el 95 % de los enfermos y da positivo (falso positivo) en el 10 % de los sanos. a) ¿Probabilidad de que el test dé positivo? b) Si una persona da positivo, ¿probabilidad de que esté enferma? c) Si da negativo, ¿probabilidad de que esté sana?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Sucesos:</b> $E$ = «enfermo», $\bar E$ = «sano», $+$ = «test positivo». $P(E)=0{,}01$, $P(+|E)=0{,}95$, $P(+|\bar E)=0{,}10$.</li>
<li><b>a)</b> $P(+)=0{,}01\cdot0{,}95+0{,}99\cdot0{,}10=0{,}0095+0{,}099=0{,}1085$.</li>
<li><b>b)</b> $P(E|+)=\dfrac{0{,}0095}{0{,}1085}\approx0{,}0876$. ¡Solo un 8,76 %! Como la enfermedad es rara, la mayoría de positivos son falsos positivos de la enorme masa de sanos.</li>
<li><b>c)</b> $P(-)=1-0{,}1085=0{,}8915$; $P(\bar E\cap -)=0{,}99\cdot0{,}90=0{,}891$. $P(\bar E|-)=\dfrac{0{,}891}{0{,}8915}\approx0{,}9994$.</li>
</ol>
<p class="result">Resultado: a) 0,1085 · b) ≈ 0,0876 · c) ≈ 0,9994.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU (urnas y dado)</div>
<p>Se lanza un dado: si sale 1 o 2 se extrae una bola de la urna I (3 blancas y 2 negras); en otro caso se extrae de la urna II (1 blanca y 4 negras). a) ¿Probabilidad de que la bola sea blanca? b) Si la bola ha sido blanca, ¿probabilidad de que proceda de la urna I?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Sucesos:</b> $U_1$ = «se usa la urna I», con $P(U_1)=\dfrac26=\dfrac13$; $U_2$, con $P(U_2)=\dfrac23$. $B$ = «bola blanca»: $P(B|U_1)=\dfrac35$, $P(B|U_2)=\dfrac15$.</li>
<li><b>a)</b> $P(B)=\dfrac13\cdot\dfrac35+\dfrac23\cdot\dfrac15=\dfrac15+\dfrac2{15}=\dfrac5{15}=\dfrac13$.</li>
<li><b>b)</b> $P(U_1|B)=\dfrac{1/5}{1/3}=\dfrac35=0{,}6$.</li>
</ol>
<p class="result">Resultado: a) $1/3$ · b) $3/5$.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU (encuesta)</div>
<p>En unas elecciones, el 40 % de los votantes apoya al partido A, el 35 % al B y el 25 % al C. Están a favor de cierta ley el 60 % de los votantes de A, el 30 % de los de B y el 50 % de los de C. Se elige un votante al azar. a) ¿Probabilidad de que esté a favor de la ley? b) Si está a favor, ¿probabilidad de que vote a A? c) Si está en contra, ¿probabilidad de que vote a B?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Sucesos:</b> $A,B,C$ (partido) y $F$ = «a favor». $P(F|A)=0{,}6$, $P(F|B)=0{,}3$, $P(F|C)=0{,}5$.</li>
<li><b>a)</b> $P(F)=0{,}4\cdot0{,}6+0{,}35\cdot0{,}3+0{,}25\cdot0{,}5=0{,}24+0{,}105+0{,}125=0{,}47$.</li>
<li><b>b)</b> $P(A|F)=\dfrac{0{,}24}{0{,}47}\approx0{,}5106$.</li>
<li><b>c)</b> $P(\bar F)=0{,}53$; $P(B\cap\bar F)=0{,}35\cdot0{,}7=0{,}245$; $P(B|\bar F)=\dfrac{0{,}245}{0{,}53}\approx0{,}4623$.</li>
</ol>
<p class="result">Resultado: a) 0,47 · b) ≈ 0,5106 · c) ≈ 0,4623.</p></details></div>

<h3>Errores frecuentes</h3>
<div class="box warn"><b>Cuidado</b>
<ul>
<li>Confundir $P(A\cap D)$ (procede de A <i>y</i> es defectuosa) con $P(A|D)$ (sabiendo que es defectuosa).</li>
<li>Usar en el denominador de Bayes $P(A_i)$ en lugar de $P(B)$.</li>
<li>Olvidar que, si se observa el contrario $\bar B$, hay que usar las ramas $P(\bar B|A_i)=1-P(B|A_i)$.</li>
<li>Comprobación rápida: las probabilidades a posteriori $P(A_1|B),\ldots,P(A_n|B)$ deben sumar 1.</li>
</ul></div>
<div class="box tip"><b>En la PAU de Madrid</b> Es casi fijo un problema de árbol + probabilidad total + Bayes. Define los sucesos con palabras, dibuja el árbol con todas sus probabilidades, escribe las fórmulas generales y luego sustituye. Da el resultado con 4 decimales o como fracción.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>¿Qué condiciones debe cumplir un sistema completo de sucesos?</p><details><summary>Ver solución</summary><p>Ser incompatibles dos a dos y que su unión sea el espacio muestral (ocurre exactamente uno).</p></details></div>
<div class="q"><p>El 70 % de las piezas es de A (defectos 1 %) y el 30 % de B (defectos 4 %). Calcula $P(D)$.</p><details><summary>Ver solución</summary><p>$P(D)=0{,}7\cdot0{,}01+0{,}3\cdot0{,}04=0{,}007+0{,}012=0{,}019$.</p></details></div>
<div class="q"><p>Con los datos anteriores, ¿probabilidad de que una pieza defectuosa sea de B?</p><details><summary>Ver solución</summary><p>$P(B|D)=0{,}012/0{,}019\approx0{,}6316$.</p></details></div>
<div class="q"><p>¿Por qué en el test diagnóstico $P(E|+)$ es tan pequeña?</p><details><summary>Ver solución</summary><p>Porque la probabilidad a priori de estar enfermo es muy baja (1 %): aunque solo el 10 % de los sanos dé positivo, al ser tantos aportan muchos más positivos (0,099) que los enfermos (0,0095).</p></details></div>
</div>
`
});

TOPIC({
  id: 'binomial',
  title: 'Variable aleatoria discreta y distribución binomial',
  sub: 'Función de probabilidad, media y varianza; condiciones, fórmula y cálculos con la binomial',
  html: R`
<p>Muchas veces no interesa el resultado concreto de un experimento sino un <b>número</b> asociado: cuántas caras salen, cuántas piezas son defectuosas, cuánto dinero se gana. Ese número es una <b>variable aleatoria</b>. La distribución binomial es el modelo más importante para contar <b>éxitos</b> en una serie de pruebas repetidas.</p>

<h3>Variable aleatoria discreta</h3>
<div class="box def"><b>Variable aleatoria</b> Es una función $X$ que asigna un número real a cada resultado de un experimento aleatorio. Es <b>discreta</b> si toma un número finito (o numerable) de valores $x_1,x_2,\ldots$, y <b>continua</b> si puede tomar cualquier valor de un intervalo.</div>
<div class="box def"><b>Función de probabilidad</b> Para una variable discreta, $p_i=P(X=x_i)$. Cumple $p_i\ge0$ y $\sum p_i=1$. La <b>función de distribución</b> es $F(x)=P(X\le x)$.</div>
<div class="box def"><b>Media, varianza y desviación típica</b>
$$\mu=E[X]=\sum x_i\,p_i\qquad \sigma^2=\sum x_i^2\,p_i-\mu^2\qquad \sigma=\sqrt{\sigma^2}$$
La media es el valor esperado «a la larga»; $\sigma$ mide la dispersión alrededor de la media.</div>
<div class="worked"><div class="wt">Ejemplo resuelto · juego</div>
<p>Un juego consiste en lanzar un dado: si sale 6 se ganan 3 €, y en otro caso se pierde 1 €. Sea $X$ la ganancia. Halla su función de probabilidad, su media y su desviación típica. ¿Es un juego justo?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Valores:</b> $X=3$ con probabilidad $1/6$; $X=-1$ con probabilidad $5/6$. Suman 1. ✓</li>
<li><b>Media:</b> $\mu=3\cdot\dfrac16+(-1)\cdot\dfrac56=\dfrac{3-5}{6}=-\dfrac13\approx-0{,}33$ €.</li>
<li><b>Varianza:</b> $\sum x_i^2p_i=9\cdot\dfrac16+1\cdot\dfrac56=\dfrac{14}{6}=\dfrac73$; $\sigma^2=\dfrac73-\dfrac19=\dfrac{20}{9}$; $\sigma=\dfrac{\sqrt{20}}{3}\approx1{,}4907$ €.</li>
<li><b>Conclusión:</b> no es justo (un juego es justo si $\mu=0$); a la larga se pierden unos 33 céntimos por partida.</li>
</ol>
<p class="result">Resultado: $\mu=-1/3$ €, $\sigma\approx1{,}4907$ €; juego desfavorable.</p></details></div>

<h3>La distribución binomial: cuándo se aplica</h3>
<div class="box def"><b>Experimento binomial</b> Un experimento es binomial si:
<ol><li>Se repite una prueba un número <b>fijo</b> $n$ de veces.</li>
<li>En cada prueba solo hay dos resultados: <b>éxito</b> o <b>fracaso</b>.</li>
<li>La probabilidad de éxito $p$ es la <b>misma</b> en todas las pruebas ($q=1-p$).</li>
<li>Las pruebas son <b>independientes</b>.</li></ol>
La variable $X$ = «número de éxitos en las $n$ pruebas» sigue una binomial: $X\sim B(n,p)$, con valores $0,1,\ldots,n$.</div>
<div class="box warn"><b>¿Es realmente binomial?</b> Extraer sin reemplazamiento de una urna pequeña <b>no</b> es binomial (la probabilidad cambia). Sí se acepta como binomial elegir pocas personas de una población muy grande, o extraer con reemplazamiento. En la PAU se suele pedir justificar las cuatro condiciones.</div>

<h3>Fórmula, media y desviación típica</h3>
<div class="box def"><b>Función de probabilidad de la binomial</b>
$$P(X=k)=\binom nk\,p^k\,q^{\,n-k},\qquad k=0,1,\ldots,n$$
$$\mu=np\qquad \sigma^2=npq\qquad \sigma=\sqrt{npq}$$</div>
<p><b>¿De dónde sale?</b> Una secuencia concreta con $k$ éxitos y $n-k$ fracasos tiene probabilidad $p^kq^{n-k}$ (independencia); hay $\binom nk$ formas de elegir en qué pruebas están los éxitos.</p>
<p>Recuerda: $\binom nk=\dfrac{n!}{k!(n-k)!}$; por ejemplo $\binom{10}{2}=\dfrac{10\cdot9}{2}=45$, $\binom53=10$.</p>
<p>Existen tablas de la binomial que dan $P(X=k)$ para valores de $n$ y $p$ habituales ($p\le0{,}5$). Si $p\gt0{,}5$, se cuentan los fracasos: si $X\sim B(n,p)$, entonces $Y=n-X\sim B(n,q)$. En la PAU suele bastar con la calculadora.</p>
<div data-w="aciertos"></div>

<h3>Cálculos típicos: «al menos», «como mucho», «más de»</h3>
<div class="tw"><table class="t">
<tr><th>Expresión</th><th>Traducción</th><th>Cómo calcular</th></tr>
<tr><td>Exactamente $k$</td><td>$P(X=k)$</td><td>Fórmula directa</td></tr>
<tr><td>Como mucho $k$ / a lo sumo $k$</td><td>$P(X\le k)$</td><td>$P(0)+P(1)+\dots+P(k)$</td></tr>
<tr><td>Menos de $k$</td><td>$P(X\lt k)=P(X\le k-1)$</td><td>Suma hasta $k-1$</td></tr>
<tr><td>Al menos $k$ / $k$ o más</td><td>$P(X\ge k)$</td><td>$1-P(X\le k-1)$ si es más corto</td></tr>
<tr><td>Más de $k$</td><td>$P(X\gt k)=P(X\ge k+1)$</td><td>$1-P(X\le k)$</td></tr>
<tr><td>Al menos uno</td><td>$P(X\ge1)$</td><td>$1-P(X=0)=1-q^n$</td></tr>
</table></div>
<div class="box warn"><b>Discreta: $\le$ no es $\lt$</b> En la binomial $P(X\lt3)\ne P(X\le3)$: la diferencia es $P(X=3)$. Traduce con cuidado «menos de», «como máximo», «más de», «por lo menos».</div>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>El 20 % de las piezas que produce una máquina son defectuosas. Se toman 10 piezas al azar. a) Justifica que el número de defectuosas sigue una binomial. b) Probabilidad de que haya exactamente 2 defectuosas. c) De que haya al menos una. d) De que haya como mucho 2. e) Media y desviación típica.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>a)</b> Se observan $n=10$ piezas; cada una es defectuosa (éxito) o no; la probabilidad es $p=0{,}2$ en todas y unas piezas no influyen en otras (producción grande). $X\sim B(10;\,0{,}2)$, $q=0{,}8$.</li>
<li><b>b)</b> $P(X=2)=\dbinom{10}{2}0{,}2^2\,0{,}8^8=45\cdot0{,}04\cdot0{,}16777\approx0{,}3020$.</li>
<li><b>c)</b> $P(X=0)=0{,}8^{10}\approx0{,}1074$, luego $P(X\ge1)=1-0{,}1074=0{,}8926$.</li>
<li><b>d)</b> $P(X=1)=10\cdot0{,}2\cdot0{,}8^9\approx0{,}2684$. $P(X\le2)=0{,}1074+0{,}2684+0{,}3020=0{,}6778$.</li>
<li><b>e)</b> $\mu=np=10\cdot0{,}2=2$ piezas; $\sigma=\sqrt{npq}=\sqrt{1{,}6}\approx1{,}2649$.</li>
</ol>
<p class="result">Resultado: b) 0,3020 · c) 0,8926 · d) 0,6778 · e) $\mu=2$, $\sigma\approx1{,}2649$.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · examen tipo test</div>
<p>Un examen tiene 5 preguntas con 4 opciones cada una, de las que solo una es correcta. Un alumno contesta todas al azar. ¿Probabilidad de que acierte al menos 3? ¿Cuántas acertará en promedio?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Modelo:</b> $X$ = «número de aciertos» $\sim B(5;\,0{,}25)$, $q=0{,}75$.</li>
<li>$P(X=3)=\dbinom53 0{,}25^3\,0{,}75^2=10\cdot0{,}015625\cdot0{,}5625\approx0{,}0879$.</li>
<li>$P(X=4)=5\cdot0{,}25^4\cdot0{,}75\approx0{,}0146$; $P(X=5)=0{,}25^5\approx0{,}0010$.</li>
<li>$P(X\ge3)=0{,}0879+0{,}0146+0{,}0010\approx0{,}1035$ (valor exacto 0,103515625).</li>
<li><b>Media:</b> $\mu=5\cdot0{,}25=1{,}25$ aciertos.</li>
</ol>
<p class="result">Resultado: $P(X\ge3)\approx0{,}1035$; $\mu=1{,}25$.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · hallar n</div>
<p>La probabilidad de que un cliente compre al entrar en una tienda es 0,1. ¿Cuántos clientes deben entrar como mínimo para que la probabilidad de que al menos uno compre sea mayor o igual que 0,95?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Planteamiento:</b> $X\sim B(n;\,0{,}1)$; $P(X\ge1)=1-0{,}9^n\ge0{,}95\iff0{,}9^n\le0{,}05$.</li>
<li><b>Logaritmos:</b> $n\ln0{,}9\le\ln0{,}05$. Como $\ln0{,}9\lt0$, al dividir cambia el sentido: $n\ge\dfrac{\ln0{,}05}{\ln0{,}9}\approx28{,}43$.</li>
<li><b>Comprobación:</b> $0{,}9^{28}\approx0{,}0523\gt0{,}05$ y $0{,}9^{29}\approx0{,}0471\le0{,}05$.</li>
</ol>
<p class="result">Resultado: al menos 29 clientes.</p></details></div>

<div class="box tip"><b>En la PAU de Madrid</b> Escribe el modelo ($X\sim B(n,p)$) diciendo qué es éxito, justifica brevemente las condiciones y traduce cada pregunta a $P(X\ldots)$ antes de calcular. Para «al menos uno» usa siempre el contrario. Si $n$ es grande y piden algo como $P(X\ge40)$, piensa en la aproximación normal.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>Si $X\sim B(8;\,0{,}5)$, calcula $P(X=4)$.</p><details><summary>Ver solución</summary><p>$\binom84 0{,}5^8=70/256\approx0{,}2734$.</p></details></div>
<div class="q"><p>¿Es binomial sacar 3 cartas sin devolución de una baraja y contar los oros?</p><details><summary>Ver solución</summary><p>No: sin devolución la probabilidad de oro cambia en cada extracción y las pruebas no son independientes.</p></details></div>
<div class="q"><p>Una binomial tiene $\mu=6$ y $\sigma^2=4{,}2$. Halla $n$ y $p$.</p><details><summary>Ver solución</summary><p>$q=\sigma^2/\mu=0{,}7$, luego $p=0{,}3$ y $n=6/0{,}3=20$.</p></details></div>
<div class="q"><p>Traduce «más de 2 éxitos» usando el contrario.</p><details><summary>Ver solución</summary><p>$P(X\gt2)=1-P(X\le2)=1-[P(0)+P(1)+P(2)]$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'normal',
  title: 'Distribución normal',
  sub: 'La campana de Gauss, tipificación, uso de la tabla N(0,1) en todos los casos y problemas inversos',
  html: R`
<p>Las estaturas, los pesos, las notas de un examen masivo o los errores de medida se distribuyen siguiendo una curva en forma de campana: muchos valores cerca de la media y pocos en los extremos. Es la <b>distribución normal</b>, la más importante de la estadística. Con una única tabla, la de la $N(0,1)$, se calculan probabilidades de cualquier normal.</p>

<h3>Variables continuas y función de densidad</h3>
<div class="box def"><b>Variable aleatoria continua</b> Puede tomar cualquier valor de un intervalo. Su comportamiento lo describe una <b>función de densidad</b> $f(x)\ge0$ tal que el área total bajo la curva es 1, y
$$P(a\le X\le b)=\text{área bajo }f\text{ entre }a\text{ y }b$$</div>
<p>Consecuencia clave: en una continua $P(X=a)=0$ (el área de un segmento es nula). Por eso <b>da igual</b> poner $\le$ o $\lt$: $P(X\le a)=P(X\lt a)$. Esto no pasa en la binomial.</p>

<h3>La normal N(μ, σ) y sus propiedades</h3>
<div class="box def"><b>Distribución normal</b> $X\sim N(\mu,\sigma)$ tiene densidad $f(x)=\dfrac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac{(x-\mu)^2}{2\sigma^2}}$. Sus parámetros son la media $\mu$ y la desviación típica $\sigma$.</div>
<ul>
<li>Es <b>simétrica</b> respecto de $x=\mu$; media, mediana y moda coinciden en $\mu$.</li>
<li>Tiene un máximo en $x=\mu$ y puntos de inflexión en $\mu\pm\sigma$.</li>
<li>El eje $OX$ es asíntota horizontal; el área total es 1 y cada mitad vale 0,5.</li>
<li>Si $\sigma$ crece la campana es más ancha y baja; si $\sigma$ decrece, más estrecha y alta.</li>
</ul>
<div class="box def"><b>Regla 68–95–99,7</b> Aproximadamente:
$P(\mu-\sigma\le X\le\mu+\sigma)\approx0{,}68$; $P(\mu-2\sigma\le X\le\mu+2\sigma)\approx0{,}95$; $P(\mu-3\sigma\le X\le\mu+3\sigma)\approx0{,}997$. Sirve para estimar y para comprobar que un resultado es razonable.</div>
<div data-w="estaturas"></div>

<h3>La normal estándar N(0,1) y su tabla</h3>
<p>La $N(0,1)$ se denota $Z$. Su tabla da $\Phi(z)=P(Z\le z)$ para $z\ge0$ (área a la izquierda de $z$), con dos decimales: la fila da la unidad y la primera cifra decimal, la columna la segunda cifra. Por ejemplo, $P(Z\le1{,}25)$: fila 1,2 y columna 0,05: $0{,}8944$.</p>
<div class="tw"><table class="t">
<tr><th>$z$</th><th>0,50</th><th>1,00</th><th>1,25</th><th>1,28</th><th>1,50</th><th>1,645</th><th>1,96</th><th>2,00</th><th>2,33</th><th>2,58</th></tr>
<tr><td>$\Phi(z)$</td><td>0,6915</td><td>0,8413</td><td>0,8944</td><td>0,8997</td><td>0,9332</td><td>0,95</td><td>0,9750</td><td>0,9772</td><td>0,9901</td><td>0,9951</td></tr>
</table></div>

<h3>Tipificación</h3>
<div class="box def"><b>Tipificar</b> Si $X\sim N(\mu,\sigma)$, entonces
$$Z=\frac{X-\mu}{\sigma}\sim N(0,1)$$
Así, $P(X\le a)=P\!\left(Z\le\dfrac{a-\mu}{\sigma}\right)$. El valor $z$ indica a cuántas desviaciones típicas está $a$ de la media.</div>

<h3>Todos los casos de cálculo con la tabla</h3>
<p>Sea $a\gt0$. Usamos la simetría y que el área total es 1:</p>
<div class="tw"><table class="t">
<tr><th>Caso</th><th>Fórmula</th><th>Ejemplo</th></tr>
<tr><td>$P(Z\le a)$</td><td>Directo de la tabla</td><td>$P(Z\le1{,}25)=0{,}8944$</td></tr>
<tr><td>$P(Z\ge a)$</td><td>$1-P(Z\le a)$</td><td>$P(Z\ge1{,}25)=0{,}1056$</td></tr>
<tr><td>$P(Z\le -a)$</td><td>$P(Z\ge a)=1-P(Z\le a)$</td><td>$P(Z\le-1{,}25)=0{,}1056$</td></tr>
<tr><td>$P(Z\ge -a)$</td><td>$P(Z\le a)$</td><td>$P(Z\ge-1{,}25)=0{,}8944$</td></tr>
<tr><td>$P(a\le Z\le b)$, $0\lt a\lt b$</td><td>$P(Z\le b)-P(Z\le a)$</td><td>$P(0{,}5\le Z\le1{,}5)=0{,}9332-0{,}6915=0{,}2417$</td></tr>
<tr><td>$P(-a\le Z\le b)$</td><td>$P(Z\le b)-[1-P(Z\le a)]$</td><td>$P(-1\le Z\le2)=0{,}9772-0{,}1587=0{,}8185$</td></tr>
<tr><td>$P(-b\le Z\le -a)$</td><td>$P(a\le Z\le b)$ (simetría)</td><td>$P(-1{,}5\le Z\le-0{,}5)=0{,}2417$</td></tr>
<tr><td>Simétrico $P(-a\le Z\le a)$</td><td>$2P(Z\le a)-1$</td><td>$P(-1{,}96\le Z\le1{,}96)=2\cdot0{,}975-1=0{,}95$</td></tr>
</table></div>
<div class="box tip"><b>Dibuja siempre la campana</b> Un esbozo con la zona sombreada evita el 90 % de los errores de signo. Comprueba: si el área sombreada es más de media campana, la probabilidad debe ser mayor que 0,5.</div>

<h3>Problemas inversos</h3>
<p>Ahora se conoce la probabilidad y se busca el valor. Se busca la probabilidad <b>dentro</b> de la tabla y se lee $z$ (si no aparece exacta, se toma la más próxima o se interpola).</p>
<ul>
<li>$P(Z\le k)=0{,}9$: entre $0{,}8997$ ($z=1{,}28$) y $0{,}9015$ ($z=1{,}29$), la más cercana es $0{,}8997$: $k\approx1{,}28$.</li>
<li>$P(Z\ge k)=0{,}05$: equivale a $P(Z\le k)=0{,}95$, que está entre $0{,}9495$ y $0{,}9505$: $k\approx1{,}645$.</li>
<li>$P(Z\le k)=0{,}1$: como $0{,}1\lt0{,}5$, $k$ es negativo. $P(Z\le-k)=0{,}9\Rightarrow -k=1{,}28$, $k=-1{,}28$.</li>
<li>$P(-k\le Z\le k)=0{,}9$: $2\Phi(k)-1=0{,}9\Rightarrow\Phi(k)=0{,}95\Rightarrow k\approx1{,}645$.</li>
</ul>
<p>Después se <b>destipifica</b>: $x=\mu+z\,\sigma$.</p>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>La estatura de los adultos de una población sigue una $N(170,8)$ en cm. a) ¿Qué porcentaje mide más de 180 cm? b) ¿Y entre 160 y 174 cm? c) ¿A partir de qué estatura se encuentra el 10 % más alto?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>a)</b> $P(X\gt180)=P\!\left(Z\gt\dfrac{180-170}{8}\right)=P(Z\gt1{,}25)=1-0{,}8944=0{,}1056$, un 10,56 %.</li>
<li><b>b)</b> Tipificamos los extremos: $\dfrac{160-170}{8}=-1{,}25$ y $\dfrac{174-170}{8}=0{,}5$. $P(-1{,}25\le Z\le0{,}5)=P(Z\le0{,}5)-P(Z\le-1{,}25)=0{,}6915-0{,}1056=0{,}5859$, un 58,59 %.</li>
<li><b>c)</b> Buscamos $k$ con $P(X\ge k)=0{,}10$, es decir, $P\!\left(Z\le\dfrac{k-170}{8}\right)=0{,}90$. De la tabla, $\dfrac{k-170}{8}=1{,}28$, luego $k=170+1{,}28\cdot8=180{,}24$ cm.</li>
</ol>
<p class="result">Resultado: a) 10,56 % · b) 58,59 % · c) a partir de 180,24 cm.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · hallar σ</div>
<p>El tiempo (en minutos) que tarda un autobús en hacer su recorrido sigue una $N(50,\sigma)$. Se sabe que el 93,32 % de los viajes duran como mucho 60 minutos. Halla $\sigma$.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Planteamiento:</b> $P(X\le60)=P\!\left(Z\le\dfrac{10}{\sigma}\right)=0{,}9332$.</li>
<li><b>Tabla:</b> $0{,}9332$ corresponde a $z=1{,}5$, luego $\dfrac{10}{\sigma}=1{,}5$.</li>
<li><b>Despeje:</b> $\sigma=\dfrac{10}{1{,}5}\approx6{,}67$ minutos.</li>
</ol>
<p class="result">Resultado: $\sigma\approx6{,}67$ min.</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · hallar μ y σ</div>
<p>Las puntuaciones de un test siguen una normal. El 15,87 % de los alumnos obtiene 40 puntos o menos y el 97,72 % obtiene 70 puntos o menos. Calcula la media y la desviación típica.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Primera condición:</b> $P(Z\le z_1)=0{,}1587$. Como es menor que 0,5, $z_1\lt0$: $P(Z\le-z_1)=0{,}8413\Rightarrow z_1=-1$. Así $\dfrac{40-\mu}{\sigma}=-1$.</li>
<li><b>Segunda condición:</b> $P(Z\le z_2)=0{,}9772\Rightarrow z_2=2$: $\dfrac{70-\mu}{\sigma}=2$.</li>
<li><b>Sistema:</b> $\mu-\sigma=40$, $\mu+2\sigma=70$. Restando: $3\sigma=30$, $\sigma=10$, $\mu=50$.</li>
</ol>
<p class="result">Resultado: $\mu=50$, $\sigma=10$, es decir, $X\sim N(50,10)$.</p></details></div>

<h3>Errores frecuentes</h3>
<div class="box warn"><b>Cuidado</b>
<ul>
<li>Tipificar dividiendo por la varianza en vez de por la desviación típica. En $N(\mu,\sigma)$ el segundo parámetro es $\sigma$ (en algunos libros se escribe $N(\mu,\sigma^2)$: lee bien el enunciado).</li>
<li>Buscar en la tabla un $z$ negativo: la tabla solo tiene $z\ge0$; usa la simetría.</li>
<li>En problemas inversos, olvidar que si la probabilidad es menor que 0,5 el $z$ es negativo.</li>
<li>Dar una probabilidad mayor que 1 o negativa al restar mal.</li>
</ul></div>
<div class="box tip"><b>En la PAU de Madrid</b> En CCSS es habitual un problema de normal con contexto (pesos, tiempos, notas) con un apartado directo y otro inverso. Escribe la tipificación completa, el valor buscado en la tabla y la conclusión en el contexto (porcentaje o valor con unidades).</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>Calcula $P(Z\ge-0{,}5)$.</p><details><summary>Ver solución</summary><p>Por simetría $P(Z\ge-0{,}5)=P(Z\le0{,}5)=0{,}6915$.</p></details></div>
<div class="q"><p>Si $X\sim N(20,4)$, calcula $P(X\le16)$.</p><details><summary>Ver solución</summary><p>$z=(16-20)/4=-1$; $P(Z\le-1)=1-0{,}8413=0{,}1587$.</p></details></div>
<div class="q"><p>Halla $k$ tal que $P(-k\le Z\le k)=0{,}95$.</p><details><summary>Ver solución</summary><p>$2\Phi(k)-1=0{,}95\Rightarrow\Phi(k)=0{,}975\Rightarrow k=1{,}96$.</p></details></div>
<div class="q"><p>En una $N(100,15)$, ¿qué porcentaje aproximado de valores está entre 70 y 130?</p><details><summary>Ver solución</summary><p>Es $\mu\pm2\sigma$: aproximadamente el 95 % (exactamente $2\cdot0{,}9772-1=0{,}9544$).</p></details></div>
</div>
`
});

TOPIC({
  id: 'aprox-normal',
  title: 'Aproximación de la binomial por la normal',
  sub: 'Cuándo se puede aproximar, corrección de continuidad en todos los casos y comparación con el valor exacto',
  html: R`
<p>Calcular $P(X\le25)$ en una $B(100;\,0{,}3)$ con la fórmula exige sumar 26 términos con números combinatorios enormes. Cuando $n$ es grande, el histograma de la binomial tiene forma de campana y se puede aproximar por una normal con la misma media y la misma desviación típica. Es un recurso muy frecuente en la PAU.</p>

<h3>Cuándo se puede aproximar</h3>
<div class="box def"><b>Teorema de De Moivre–Laplace</b> Si $X\sim B(n,p)$ con $n$ grande y $p$ no demasiado próximo a 0 ni a 1, entonces
$$X\approx X'\sim N\!\left(np,\ \sqrt{npq}\right)$$
Criterio práctico habitual: $np\gt5$ y $nq\gt5$ (algunos libros usan $np\ge5$ y $nq\ge5$; otros piden $n\ge30$). En el examen basta con comprobar y citar el criterio.</div>
<div class="box ex"><b>Ejemplo</b> $B(100;\,0{,}3)$: $np=30\gt5$ y $nq=70\gt5$, se puede aproximar por $N(30,\sqrt{21})=N(30;\,4{,}5826)$. En cambio $B(40;\,0{,}05)$ tiene $np=2$: <b>no</b> se debe aproximar por la normal.</div>

<div data-w="campana"></div>

<h3>La corrección de continuidad</h3>
<p>La binomial solo toma valores enteros y la normal es continua. Cada valor entero $k$ se representa por el intervalo $[k-0{,}5,\ k+0{,}5]$ (la barra del histograma). Por eso, al pasar a la normal, se suma o resta 0,5 según se incluya o no el valor frontera.</p>
<div class="tw"><table class="t">
<tr><th>Binomial $X$</th><th>Equivale a (enteros)</th><th>Normal $X'$ con corrección</th></tr>
<tr><td>$P(X=k)$</td><td>$k$</td><td>$P(k-0{,}5\le X'\le k+0{,}5)$</td></tr>
<tr><td>$P(X\le k)$</td><td>$0,\ldots,k$</td><td>$P(X'\le k+0{,}5)$</td></tr>
<tr><td>$P(X\lt k)$</td><td>$P(X\le k-1)$</td><td>$P(X'\le k-0{,}5)$</td></tr>
<tr><td>$P(X\ge k)$</td><td>$k,k+1,\ldots$</td><td>$P(X'\ge k-0{,}5)$</td></tr>
<tr><td>$P(X\gt k)$</td><td>$P(X\ge k+1)$</td><td>$P(X'\ge k+0{,}5)$</td></tr>
<tr><td>$P(a\le X\le b)$</td><td>$a,\ldots,b$</td><td>$P(a-0{,}5\le X'\le b+0{,}5)$</td></tr>
<tr><td>$P(a\lt X\lt b)$</td><td>$a+1,\ldots,b-1$</td><td>$P(a+0{,}5\le X'\le b-0{,}5)$</td></tr>
</table></div>
<div class="box tip"><b>Regla mnemotécnica</b> Escribe primero qué enteros entran. Luego ensancha medio punto por cada extremo para <b>incluir</b> entera la barra de cada entero que entra. Si el valor frontera entra, te alejas de él hacia fuera; si no entra, te alejas hacia dentro.</div>
<div class="box warn"><b>Sin corrección, $P(X=k)$ sería 0</b> En la normal, la probabilidad de un punto es 0. Por eso la corrección es imprescindible en $P(X=k)$, y mejora mucho el resultado en los demás casos.</div>

<h3>Método paso a paso</h3>
<ol>
<li>Identifica la binomial $X\sim B(n,p)$ y justifica las condiciones.</li>
<li>Comprueba $np\gt5$ y $nq\gt5$.</li>
<li>Calcula $\mu=np$ y $\sigma=\sqrt{npq}$.</li>
<li>Traduce la pregunta y aplica la corrección de continuidad.</li>
<li>Tipifica $Z=\dfrac{X'-\mu}{\sigma}$, redondea $z$ a dos decimales y usa la tabla.</li>
</ol>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>El 30 % de los usuarios de una biblioteca la visita los fines de semana. Se eligen 100 usuarios al azar. Calcula, aproximando por la normal, la probabilidad de que como mucho 25 la visiten los fines de semana, y compárala con el valor exacto.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Modelo:</b> $X$ = «número de usuarios que van en fin de semana» $\sim B(100;\,0{,}3)$.</li>
<li><b>Condiciones:</b> $np=30\gt5$, $nq=70\gt5$. $\mu=30$, $\sigma=\sqrt{100\cdot0{,}3\cdot0{,}7}=\sqrt{21}\approx4{,}5826$. $X'\sim N(30;\,4{,}5826)$.</li>
<li><b>Corrección:</b> $P(X\le25)\approx P(X'\le25{,}5)$.</li>
<li><b>Tipificación:</b> $z=\dfrac{25{,}5-30}{4{,}5826}\approx-0{,}98$. $P(Z\le-0{,}98)=1-P(Z\le0{,}98)=1-0{,}8365=0{,}1635$.</li>
<li><b>Comparación:</b> el valor exacto de la binomial (sumando con ordenador) es $0{,}1631$. Error de solo 0,0004. Sin corrección, $P(X'\le25)$ daría $z=-1{,}09$ y $0{,}1379$: mucho peor.</li>
</ol>
<p class="result">Resultado: $P(X\le25)\approx0{,}1635$ (exacto: 0,1631).</p></details></div>

<div class="worked"><div class="wt">Ejemplo resuelto · tipo PAU</div>
<p>Se lanza 50 veces un experimento con probabilidad de éxito 0,4. Sea $X$ el número de éxitos. Aproximando por la normal, calcula: a) $P(X=20)$; b) $P(X\gt25)$; c) $P(18\le X\le22)$. Compara a) y b) con los valores exactos.</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Modelo:</b> $X\sim B(50;\,0{,}4)$; $np=20\gt5$, $nq=30\gt5$. $\mu=20$, $\sigma=\sqrt{12}\approx3{,}4641$.</li>
<li><b>a)</b> $P(X=20)\approx P(19{,}5\le X'\le20{,}5)=P(-0{,}14\le Z\le0{,}14)=2\cdot0{,}5557-1=0{,}1114$. Exacto: $\binom{50}{20}0{,}4^{20}0{,}6^{30}\approx0{,}1146$.</li>
<li><b>b)</b> «Más de 25» = $X\ge26$: $P(X'\ge25{,}5)$. $z=\dfrac{5{,}5}{3{,}4641}\approx1{,}59$. $P(Z\ge1{,}59)=1-0{,}9441=0{,}0559$. Exacto: $0{,}0573$.</li>
<li><b>c)</b> $P(17{,}5\le X'\le22{,}5)$: $z=\pm\dfrac{2{,}5}{3{,}4641}\approx\pm0{,}72$. $\Phi(0{,}72)=0{,}7642$, así que $P=2\cdot0{,}7642-1=0{,}5284$.</li>
</ol>
<p class="result">Resultado: a) ≈ 0,1114 (exacto 0,1146) · b) ≈ 0,0559 (exacto 0,0573) · c) ≈ 0,5284.</p></details></div>

<div class="box warn"><b>Errores frecuentes</b>
<ul>
<li>Usar $\sigma=npq$ (la varianza) en lugar de $\sqrt{npq}$.</li>
<li>Aplicar la corrección al revés: en $P(X\gt k)$ es $k+0{,}5$, no $k-0{,}5$.</li>
<li>Aproximar sin comprobar $np\gt5$ y $nq\gt5$.</li>
<li>Olvidar la corrección en $P(X=k)$ y obtener 0.</li>
</ul></div>
<div class="box tip"><b>En la PAU de Madrid</b> Indica explícitamente «como $np=\ldots\gt5$ y $nq=\ldots\gt5$, aproximamos $B(n,p)$ por $N(np,\sqrt{npq})$» y escribe la corrección de continuidad. Es un paso que se puntúa aparte.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>¿Se puede aproximar $B(60;\,0{,}05)$ por una normal?</p><details><summary>Ver solución</summary><p>No: $np=3\lt5$.</p></details></div>
<div class="q"><p>Escribe la corrección de $P(X\lt30)$.</p><details><summary>Ver solución</summary><p>$P(X\lt30)=P(X\le29)\approx P(X'\le29{,}5)$.</p></details></div>
<div class="q"><p>Escribe la corrección de $P(10\lt X\le15)$.</p><details><summary>Ver solución</summary><p>Entran $11,\ldots,15$: $P(10{,}5\le X'\le15{,}5)$.</p></details></div>
<div class="q"><p>Para $B(400;\,0{,}5)$, ¿qué normal se usa?</p><details><summary>Ver solución</summary><p>$\mu=200$, $\sigma=\sqrt{100}=10$: $N(200,10)$.</p></details></div>
</div>
`
});

TOPIC({
  id: 'estrategia-prob',
  title: 'Estrategia de examen: Probabilidad',
  sub: 'Traducir enunciados, nombrar sucesos, elegir tabla o árbol, justificar y evitar los errores típicos',
  html: R`
<p>En probabilidad las cuentas suelen ser sencillas; lo difícil es <b>entender qué se pregunta</b>. La mayoría de los puntos se pierden por traducir mal una frase, confundir una intersección con una condicionada o no justificar. Este tema reúne un método de trabajo para afrontar cualquier ejercicio de la PAU.</p>

<h3>Paso 1: nombrar los sucesos</h3>
<ul>
<li>Escribe una lista: «$A$ = la pieza procede de la máquina A», «$D$ = la pieza es defectuosa». Usa letras con sentido (iniciales).</li>
<li>Elige sucesos «positivos» y usa los contrarios para lo demás ($\bar D$ = no defectuosa).</li>
<li>Identifica si hay un <b>sistema completo</b> (procedencias, grupos, urnas): será la primera etapa del árbol.</li>
</ul>

<h3>Paso 2: traducir el enunciado</h3>
<div class="tw"><table class="t">
<tr><th>Frase del enunciado</th><th>Traducción</th></tr>
<tr><td>«El 30 % de los alumnos son de Ciencias»</td><td>$P(C)=0{,}3$</td></tr>
<tr><td>«El 30 % <b>de los que</b> son de Ciencias aprueba»</td><td>$P(A|C)=0{,}3$</td></tr>
<tr><td>«El 30 % de los alumnos son de Ciencias <b>y</b> aprueban»</td><td>$P(C\cap A)=0{,}3$</td></tr>
<tr><td>«<b>De los</b> aprobados, el 30 % es de Ciencias»</td><td>$P(C|A)=0{,}3$</td></tr>
<tr><td>«Si / sabiendo que / dado que / entre los que…»</td><td>Condicionada: lo sabido va detrás de la barra</td></tr>
<tr><td>«Al menos uno», «alguno»</td><td>$1-P(\text{ninguno})$</td></tr>
<tr><td>«Ninguno de los dos»</td><td>$P(\bar A\cap\bar B)=1-P(A\cup B)$</td></tr>
<tr><td>«Solo uno», «exactamente uno»</td><td>$P(A\cap\bar B)+P(\bar A\cap B)$</td></tr>
<tr><td>«Como mucho $k$» / «más de $k$»</td><td>$P(X\le k)$ / $P(X\gt k)=1-P(X\le k)$</td></tr>
</table></div>
<div class="box warn"><b>La palabra clave es «de los»</b> «El 20 % <b>de los</b> fumadores…» describe una proporción dentro de un grupo: es una condicionada respecto a ese grupo. Si el porcentaje se refiere a toda la población, es una intersección o una marginal.</div>

<h3>Paso 3: elegir la herramienta</h3>
<div class="tw"><table class="t">
<tr><th>Situación</th><th>Herramienta</th></tr>
<tr><td>Dos sucesos con $P(A)$, $P(B)$, $P(A\cup B)$ o $P(A\cap B)$</td><td>Fórmulas de la unión y De Morgan; Venn de 4 regiones</td></tr>
<tr><td>Población clasificada por dos características</td><td>Tabla de contingencia</td></tr>
<tr><td>Experimento en etapas, causas → efecto</td><td>Árbol + probabilidad total + Bayes</td></tr>
<tr><td>Extracciones sucesivas</td><td>Árbol (con o sin reemplazamiento)</td></tr>
<tr><td>Contar éxitos en $n$ pruebas iguales e independientes</td><td>Binomial</td></tr>
<tr><td>Medidas continuas (pesos, tiempos, alturas)</td><td>Normal y tipificación</td></tr>
<tr><td>Binomial con $n$ grande, $np\gt5$, $nq\gt5$</td><td>Aproximación normal con corrección</td></tr>
</table></div>

<h3>Paso 4: frases de justificación</h3>
<p>Copia estas fórmulas de redacción; muestran al corrector que sabes lo que haces:</p>
<ul>
<li>«Por la fórmula de la probabilidad de la unión, $P(A\cap B)=P(A)+P(B)-P(A\cup B)=\ldots$»</li>
<li>«Por las leyes de De Morgan, $P(\bar A\cap\bar B)=1-P(A\cup B)=\ldots$»</li>
<li>«Como $P(A\cap B)=\ldots$ y $P(A)P(B)=\ldots$ son distintos, $A$ y $B$ <b>no</b> son independientes.»</li>
<li>«Como $P(A\cap B)\ne0$, los sucesos no son incompatibles.»</li>
<li>«Los sucesos $A_1,A_2,A_3$ forman un sistema completo; por el teorema de la probabilidad total, $P(D)=\ldots$»</li>
<li>«Aplicando el teorema de Bayes, $P(A|D)=\dfrac{P(A)P(D|A)}{P(D)}=\ldots$»</li>
<li>«$X$ = número de … sigue una $B(n,p)$ porque se repite $n$ veces una prueba con dos resultados, de probabilidad constante e independientes.»</li>
<li>«Como $np\gt5$ y $nq\gt5$, aproximamos por $N(np,\sqrt{npq})$ con corrección de continuidad.»</li>
</ul>

<h3>Errores típicos</h3>
<div class="box warn"><b>Los diez errores que más puntos cuestan</b>
<ol>
<li>Confundir $P(A|B)$ con $P(B|A)$ o con $P(A\cap B)$.</li>
<li>Sumar probabilidades de sucesos que no son incompatibles.</li>
<li>Multiplicar probabilidades de sucesos que no son independientes.</li>
<li>Confundir incompatibles con independientes.</li>
<li>Pensar que $\overline{A\cap B}=\bar A\cap\bar B$.</li>
<li>En árboles, olvidar que las ramas de un nudo suman 1, o no condicionar la segunda etapa.</li>
<li>En Bayes, poner en el denominador la probabilidad de la causa en vez de $P(B)$.</li>
<li>En la binomial, confundir $\lt$ con $\le$.</li>
<li>En la normal, dividir por la varianza o usar mal la simetría.</li>
<li>Dar resultados absurdos (negativos o mayores que 1) sin darse cuenta.</li>
</ol></div>

<div class="worked"><div class="wt">Ejemplo resuelto · traducción del enunciado</div>
<p>En un centro, el 25 % del alumnado estudia Bachillerato de Ciencias. De los alumnos de Ciencias, el 80 % aprueba Matemáticas; del resto, aprueba el 60 %. a) ¿Qué porcentaje aprueba Matemáticas? b) Entre los que aprueban, ¿qué porcentaje es de Ciencias? c) ¿Son independientes «ser de Ciencias» y «aprobar»?</p>
<details class="steps"><summary>Ver resolución paso a paso</summary>
<ol class="stepper">
<li><b>Sucesos y datos:</b> $C$ = «es de Ciencias», $A$ = «aprueba». $P(C)=0{,}25$, $P(A|C)=0{,}8$ («de los alumnos de Ciencias»), $P(A|\bar C)=0{,}6$ («del resto»).</li>
<li><b>a) Probabilidad total:</b> $P(A)=0{,}25\cdot0{,}8+0{,}75\cdot0{,}6=0{,}2+0{,}45=0{,}65$, el 65 %.</li>
<li><b>b) Bayes</b> («entre los que aprueban»): $P(C|A)=\dfrac{0{,}2}{0{,}65}\approx0{,}3077$, un 30,77 %.</li>
<li><b>c)</b> $P(C\cap A)=0{,}2$ y $P(C)P(A)=0{,}25\cdot0{,}65=0{,}1625$. Como son distintos, no son independientes.</li>
</ol>
<p class="result">Resultado: a) 65 % · b) ≈ 30,77 % · c) No son independientes.</p></details></div>

<h3>Checklist final</h3>
<div class="box tip"><b>Antes de entregar</b>
<ul>
<li>¿He definido todos los sucesos o la variable aleatoria con palabras?</li>
<li>¿He escrito la fórmula general antes de sustituir?</li>
<li>¿Las ramas de cada nudo suman 1? ¿Las cuatro casillas de la tabla suman 1?</li>
<li>¿Las probabilidades obtenidas están entre 0 y 1? ¿Las a posteriori suman 1?</li>
<li>¿He justificado independencia, incompatibilidad, binomial o aproximación normal cuando lo piden?</li>
<li>¿He contestado en el contexto (porcentaje, número de personas, valor con unidades)?</li>
<li>¿He redondeado con 4 decimales o dejado la fracción?</li>
</ul></div>
<div class="box tip"><b>En la PAU de Madrid</b> Los problemas de probabilidad suelen valer 2 puntos repartidos en 2 o 3 apartados independientes: si te atascas en uno, sigue con el siguiente. Un árbol o una tabla bien hechos casi siempre dan ya parte de la nota aunque falle una cuenta.</div>

<div class="quiz"><h3>Autoevaluación</h3>
<div class="q"><p>Traduce: «el 15 % de los clientes que compran pan también compran leche».</p><details><summary>Ver solución</summary><p>$P(L|P)=0{,}15$, siendo $P$ = «compra pan» y $L$ = «compra leche».</p></details></div>
<div class="q"><p>Traduce: «el 15 % de los clientes compra pan y leche».</p><details><summary>Ver solución</summary><p>$P(P\cap L)=0{,}15$.</p></details></div>
<div class="q"><p>¿Qué herramienta usarías para «la duración de una batería sigue una normal de media 500 h…»?</p><details><summary>Ver solución</summary><p>Distribución normal con tipificación y tabla de la $N(0,1)$.</p></details></div>
<div class="q"><p>Te sale $P(A|D)=1{,}2$. ¿Qué ha pasado probablemente?</p><details><summary>Ver solución</summary><p>Un error: quizá se dividió por $P(A)$ en vez de por $P(D)$, o se calculó mal $P(D)$. Una probabilidad no puede superar 1.</p></details></div>
</div>
`
});
