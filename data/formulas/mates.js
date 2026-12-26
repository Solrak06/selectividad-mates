/* Formulario de Matemáticas II y Matemáticas CCSS. El formato está en la cabecera de js/formulario.js. */
FORMULAS('mat', String.raw`
## Matrices y determinantes
# producto-matrices | Producto de matrices; multiplicar matrices; multiplicacion de matrices | matrices
$ (AB)_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\dots+a_{in}b_{nj}
> Fila por columna. Solo se puede si las columnas de la primera son tantas como las filas de la segunda, y el orden importa: $AB\neq BA$.
~ t:sistemas,matrices & e:sistema \$?ax
~ t:matrices,ecmatriciales,potencias & \b(ab|ba|a\^2|a\^\{2\}|b\^2|ax|xa|am|ma|mx|ap|pa|aa\^t|a\^ta|bc|cb|aba|bab)\b|producto|a\^2|a\^3
~~ matri(z|ces)|matriz & ecuacion matricial|producto|conmut|\ba ?[·∙*x]? ?b\b|\bb ?[·∙*]? ?a\b|\bax\b|\bxa\b|\bbx\b|comprueb|verifi|cumpl|satisf|calcul
# traspuesta | Propiedades de la traspuesta; matriz traspuesta; traspuesta de un producto | matrices
$ (A+B)^t=A^t+B^t,\qquad (AB)^t=B^tA^t,\qquad (A^{-1})^t=(A^t)^{-1}
> La traspuesta cambia filas por columnas. En un producto, además, se da la vuelta al orden. Simétrica es $A^t=A$, y antisimétrica, $A^t=-A$.
~ t:matrices,inversa,determinantes,ecmatriciales,potencias,rango & traspuesta|\^t\b|\^\{t\}|simetrica
~~ traspuest|transpuest|trasposta
# potencia-matriz | Potencia de una matriz; potencia n-esima de una matriz; matriz elevada a n | potencias
$ A^n=A^{n-1}\cdot A,\qquad A^k=I\ \Rightarrow\ A^n=A^r
- r = resto de dividir n entre k
> Se calculan $A^2$, $A^3$ y se busca qué se repite. Si alguna potencia da $I$, las demás salen por el resto.
~ t:potencias & \^\{?(n|\d)|potencia
~~ matri(z|ces)|matriz & potencia|\b[ambc] ?\^? ?(n|\d{2,4})\b
# binomio-matrices | Cuadrado de una suma de matrices; binomio de matrices | matrices
$ (A+B)^2=A^2+AB+BA+B^2
> El doble producto solo vale si las dos matrices conmutan, que es cuando $AB=BA$.
~ t:matrices,ecmatriciales,inversa,determinantes,potencias & \(a[+-]b\)\^\{?2|\(a[+-]b\)\(a[+-]b\)|conmuta
# det2 | Determinante de orden 2; determinante 2x2 | determinantes
$ \begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc
~ t:determinantes,inversa,ecmatriciales,rango,discusion,matrices & «2x2» & s:\|a\||\|b\||\|m\||vmatrix|determinante|invers|\^\{-1\}
~~ matri(z|ces)|matriz & orden 2|2 ?[x×] ?2
# det3 | Regla de Sarrus; determinante de orden 3; determinante 3x3 | determinantes
$ \begin{vmatrix}a&b&c\\d&e&f\\g&h&i\end{vmatrix}=aei+bfg+cdh-ceg-bdi-afh
> Tres diagonales suman y tres restan.
~ s:\|a\||\|m\||\|b\||vmatrix|determinante & «3x3»|e:cases & t:determinantes,inversa,rango,discusion,sistemas,ecmatriciales,matrices
~~ determinante
~~ \brango\b|invertible|inversible|regular|tiene inversa|matriz inversa|a ?[−-] ?1\b & matri(z|ces)|matriz
~~ sistema & discut|compatib|parametro|segun (los|el)
# prop-det | Propiedades de los determinantes; determinante de un producto; determinante de la inversa; determinante por un numero | determinantes
$ |AB|=|A|\,|B|,\qquad |A^t|=|A|,\qquad |A^{-1}|=\frac{1}{|A|},\qquad |kA|=k^n|A|
- n = orden de la matriz
> Con estas cuatro casi nunca hace falta multiplicar las matrices. Cambiar dos filas cambia el signo, y sumar a una fila un múltiplo de otra no cambia nada.
~ s:determinante de (un|el|la) (producto|inversa|traspuesta|potencia)|\|[a-z]{2}\||\|\d[a-z]\||\|a\^|\|a\|\^|\|a\|\s*\\cdot\s*\|b\||\|a\|\|b\||sac(a|an|ando) .{0,20}factor
~ t:determinantes & e:\|[a-z]\|=|determinante de [a-z] (es|vale)|\\det
~~ determinante de (la matriz )?(\d|la inversa|a ?[−-]|\d ?[a-z])|\bdet ?\(|\| ?[abm] ?\| ?=|propiedades de los determinantes
# inversa | Matriz inversa; formula de la inversa; inversa con adjuntos | inversa
$ A^{-1}=\frac{1}{|A|}\,(\operatorname{Adj}A)^t
> Hay inversa si $|A|\neq0$. Primero los adjuntos, con su signo, y luego se traspone.
~ t:inversa,ecmatriciales,matrices,determinantes & [a-z]\^\{-1\}|\)\^\{-1\}|\binversas?\b|invertible|inverti|e:regular
~~ inversa|invertible|inversible|ecuacion matricial & matri(z|ces)|matriz
# inversa2 | Inversa de una matriz 2x2; inversa de orden 2 | inversa
$ \begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}
> El atajo para dos por dos: se cambian de sitio los de la diagonal principal y de signo los otros dos.
~ «2x2» & \^\{-1\}|inversa
~~ inversa|invertible|ecuacion matricial & orden 2|2 ?[x×] ?2
# ec-matricial | Ecuación matricial; despejar X en una ecuacion matricial; como se despeja una matriz | ecmatriciales
$ AX=B\ \Rightarrow\ X=A^{-1}B
$ XA=B\ \Rightarrow\ X=BA^{-1}
$ AXB=C\ \Rightarrow\ X=A^{-1}CB^{-1}
> La inversa entra por el mismo lado por el que estaba la matriz.
~ t:ecmatriciales & \b(ax|xa|bx|xb|mx|xm|axb|x)\b\s*[=+-]|[=+]\s*(ax|xa|bx|xb|x)\b|despej|matriz \$?x
~~ ecuacion matricial
~~ matri(z|ces)|matriz x\b|matri(z|ces)[^.]{0,60}\bx\b & !funcion
# rango | Rango de una matriz; rango con menores | rango
$ \operatorname{rg}A=r\ \iff\ \text{hay un menor de orden } r \text{ distinto de } 0 \text{ y todos los de orden } r+1 \text{ son } 0
~ t:rango,discusion,matrices,determinantes & \brango|\brg
~~ \brango
## Sistemas de ecuaciones
# rouche | Teorema de Rouché-Fröbenius; teorema de rouche; discutir un sistema; tipos de sistemas | discusion
$ \operatorname{rg}A=\operatorname{rg}A^*=n\ \Rightarrow\ \text{una solución}
$ \operatorname{rg}A=\operatorname{rg}A^*\lt n\ \Rightarrow\ \text{infinitas}
$ \operatorname{rg}A\neq\operatorname{rg}A^*\ \Rightarrow\ \text{ninguna}
- n = número de incógnitas ; A^* = matriz ampliada
> Compatible determinado, compatible indeterminado e incompatible, en ese orden. Con infinitas soluciones hacen falta $n-\operatorname{rg}A$ parámetros.
~ t:discusion,sistemas & discut|compatible|determinado|infinitas soluciones|unica solucion|solucion unica|una solucion|no tiene solucion|mas de una solucion|segun (los|el) valor
~~ discut|compatib|incompatib & sistema|ecuaciones
~~ sistema & (segun|en funcion de)[^.]{0,40}(valor|parametro)
# cramer | Regla de Cramer; resolver por cramer | sistemas
$ x=\frac{|A_x|}{|A|},\qquad y=\frac{|A_y|}{|A|},\qquad z=\frac{|A_z|}{|A|}
- A_x = la matriz A con la columna de x cambiada por la de los términos independientes
> Solo si $|A|\neq0$.
~ cramer
~ t:discusion,sistemas & e:cases & e:resuelv|resolver|resolucion|resolverlo|solucion(alo|ar) & s:\\frac
~~ resuel|resolv|resolucion|solucion & sistema
# gauss | Método de Gauss; resolver un sistema por gauss; sistema escalonado | sistemas
$ \left(\begin{array}{ccc|c}*&*&*&*\\0&*&*&*\\0&0&*&*\end{array}\right)
> A cada fila se le resta un múltiplo de otra hasta dejar ceros debajo de la diagonal. Luego se resuelve de abajo arriba.
~ t:sistemas & !cramer & !vertice
~~ resuel|resolv|resolucion|solucion & sistema
# homogeneo | Sistema homogéneo; solucion trivial | sistemas
$ AX=0:\qquad |A|\neq0\Rightarrow\text{solo }(0,0,0),\qquad |A|=0\Rightarrow\text{infinitas soluciones}
> Un sistema homogéneo siempre tiene al menos la solución trivial.
~ t:discusion,sistemas,rango,determinantes & homogeneo|trivial|=0\s*\\\\[^$]*=0\s*\\\\[^$]*=0\s*\\end
~~ homogene
# porcentajes | Porcentajes en un problema; subir y bajar un porcentaje | planteamiento
$ p\,\%\text{ de }x=\frac{p}{100}\,x,\qquad \text{subir}:\ x\left(1+\frac{p}{100}\right),\qquad \text{bajar}:\ x\left(1-\frac{p}{100}\right)
~ t:planteamiento & e:\\?%|por ciento
~~ % & sistema|cuant[oa]s|precio|plantea & !probabil & !confianza
# cifras | Número de tres cifras; numero de tres cifras con incognitas | planteamiento
$ xyz\ \to\ 100x+10y+z
~ t:planteamiento & e:cifra
~~ tres cifras
## Vectores
# vector-ab | Vector que une dos puntos; vector ab | vectores
$ \overrightarrow{AB}=B-A=(b_1-a_1,\ b_2-a_2,\ b_3-a_3)
~ s:\\overrightarrow
~~ \bpuntos?\b|vertices & recta|plano|triangulo|paralelogramo|vector|tetraedro|cuadrado & !funcion|\bf ?\(|curva|parabola|grafica
# modulo | Módulo de un vector; longitud de un vector; vector unitario | vectores
$ |\vec u|=\sqrt{u_1^2+u_2^2+u_3^2},\qquad \text{unitario}:\ \frac{\vec u}{|\vec u|}
~ t:vectores,productos,angulos,distancias,areas-volumenes,proyecciones,rectas,planos & modulo|unitari|\|\\(vec|overrightarrow)
~~ modulo|unitari|equilater|isosceles|longitud de & vector|punto|triangulo & !funcion|\bf ?\(|curva|parabola|grafica
# punto-medio | Punto medio de un segmento; punto medio | vectores
$ M=\frac{A+B}{2}
~ t:vectores,rectas,planos,distancias,proyecciones,areas-volumenes,posiciones,productos & punto medio|puntos medios|mediador
~~ punto medio|mediatriz|mediador|simetric & punto & !funcion|\bf ?\(|curva|parabola|grafica
# escalar | Producto escalar | productos
$ \vec u\cdot\vec v=u_1v_1+u_2v_2+u_3v_3=|\vec u|\,|\vec v|\cos\alpha
> Da un número. Si vale 0, los vectores son perpendiculares.
~ t:productos,angulos,proyecciones,rectas,planos,posiciones,distancias & s:\\cdot\(|\\cdot\s*\\vec|\\cdot\s*\\overrightarrow|perpendicular|escalar|ortogonal|\\perp
~~ producto escalar
~~ ortogonal|perpendicular|angulo & vector|recta|plano & !funcion|\bf ?\(|curva|parabola|grafica
# vectorial | Producto vectorial | productos
$ \vec u\times\vec v=\begin{vmatrix}\vec\imath&\vec\jmath&\vec k\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix}
> Da un vector perpendicular a los dos. Su módulo es el área del paralelogramo que forman.
~ s:\\times\s*\(|\\times\s*\\vec|\\times\s*\\overrightarrow|\\times [a-z]|vectorial|\)\s*\\times
~~ producto vectorial
~~ area & triangulo|paralelogramo & punto|vertice|vector & !funcion|\bf ?\(|curva|parabola|grafica
~~ perpendicular a (los|las|dos|ambos|ambas) & !funcion|\bf ?\(|curva|parabola|grafica
# mixto | Producto mixto; coplanarios | productos
$ [\vec u,\vec v,\vec w]=\vec u\cdot(\vec v\times\vec w)=\begin{vmatrix}u_1&u_2&u_3\\v_1&v_2&v_3\\w_1&w_2&w_3\end{vmatrix}
> Si vale 0, los tres vectores están en un mismo plano.
~ mixto|coplanari|volumen|tetraedro
~ t:posiciones,productos,planos & s:vmatrix
~~ producto mixto|tetraedro|paralelepipedo|coplanari|mismo plano & !funcion|\bf ?\(|curva|parabola|grafica
## Rectas y planos
# recta | Ecuaciones de la recta; ecuacion de la recta en el espacio; ecuacion parametrica; ecuacion continua de la recta | rectas
$ (x,y,z)=(a_1,a_2,a_3)+\lambda(v_1,v_2,v_3)
$ \frac{x-a_1}{v_1}=\frac{y-a_2}{v_2}=\frac{z-a_3}{v_3}
- a = punto por el que pasa ; v = vector director
~ t:rectas,posiciones,proyecciones,distancias,angulos,planos & \brectas?\b
~~ ecuacion[^.]{0,40}\brecta|\brecta (que|perpendicular|paralela|determinada)|\brectas\b|\brecta [rst]\b & !funcion|\bf ?\(|curva|parabola|grafica
# recta-dos-planos | Vector director de una recta dada por dos planos; recta como corte de dos planos | rectas
$ \vec v_r=\vec n_1\times\vec n_2
> Cuando la recta viene como dos ecuaciones: los dos vectores normales, en producto vectorial, dan la dirección.
~ t:rectas,posiciones,proyecciones,distancias,angulos,planos & e:r\s*(:|\\equiv)[^$]*cases|s\s*(:|\\equiv)[^$]*cases|recta[^.]{0,60}cases
~~ interseccion[^.]{0,40}planos|planos[^.]{0,80}(se cortan|interseccion)|recta[^.]{0,20}interseccion
# plano | Ecuación del plano; plano que pasa por un punto; vector normal de un plano; ecuacion general del plano | planos
$ Ax+By+Cz+D=0,\qquad \vec n=(A,B,C)
$ A(x-x_0)+B(y-y_0)+C(z-z_0)=0
- (x_0,y_0,z_0) = punto del plano
~ t:planos,posiciones,proyecciones,distancias,angulos & \bplanos?\b
~~ \bplanos? (que|perpendicular|paralel|determinad|π|de ecuacion)|ecuacion[^.]{0,40}\bplano\b|\bplano\b[^.]{0,30}= ?\d & !funcion|\bf ?\(|curva|parabola|grafica
# plano-tres | Plano que pasa por tres puntos; plano por un punto y dos vectores | planos
$ \begin{vmatrix}x-a_1&y-a_2&z-a_3\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix}=0
- a = punto del plano ; u,\ v = dos direcciones del plano, como AB y AC
~ e:plano[^.]{0,60}(contiene|pasa por|determina)[^.]{0,60}(puntos|a[^.]{0,20}b|rectas|recta)|plano[^.]{0,80}tres puntos|tres puntos[^.]{0,80}plano
~~ plano[^.]{0,60}(puntos|a, b|a,b)|coplanari & punto & !funcion|\bf ?\(|curva|parabola|grafica
~~ plano[^.]{0,40}contien[^.]{0,40}recta & !funcion|\bf ?\(|curva|parabola|grafica
# haz | Haz de planos; planos que contienen una recta | planos
$ (Ax+By+Cz+D)+\lambda(A'x+B'y+C'z+D')=0
> Todos los planos que pasan por la recta donde se cortan esos dos.
~ t:planos,posiciones,rectas,proyecciones,distancias & haz de planos|\bhaz\b
~~ haz de planos
# posicion-recta-plano | Posición relativa de una recta y un plano | posiciones
$ \vec v\cdot\vec n\neq0\Rightarrow\text{se cortan},\qquad \vec v\cdot\vec n=0\Rightarrow\text{paralela o contenida}
> Si sale 0, se prueba un punto de la recta en el plano: si lo cumple, está contenida.
~ t:posiciones & e:recta & e:plano|\\pi
~~ posicion relativa[^.]{0,80}recta[^.]{0,60}\bplano|posicion relativa[^.]{0,40}\bplano[^.]{0,60}\brecta|recta[^.]{0,60}(contenida|paralela al)[^.]{0,30}plano|interseccion[^.]{0,40}(recta[^.]{0,30}plano|plano[^.]{0,30}recta)
# posicion-rectas | Posición relativa de dos rectas; se cruzan o se cortan | posiciones
$ \vec u\parallel\vec v:\ \text{paralelas o la misma}
$ \vec u\nparallel\vec v:\quad[\overrightarrow{PQ},\vec u,\vec v]=0\Rightarrow\text{se cortan},\qquad\neq0\Rightarrow\text{se cruzan}
- P = punto de una recta ; Q = punto de la otra
~ t:posiciones & e:rectas
~ se cruzan|se cortan
~~ posicion relativa[^.]{0,30}(rectas|\br y\b|de r|ambas)|rectas[^.]{0,120}(se cruz|se cort|posicion relativa)
# paralelo-perpendicular | Condiciones de paralelismo y perpendicularidad; rectas perpendiculares; planos perpendiculares | posiciones
$ r\parallel\pi\iff\vec v\cdot\vec n=0,\qquad r\perp\pi\iff\vec v\parallel\vec n
$ \pi_1\perp\pi_2\iff\vec n_1\cdot\vec n_2=0,\qquad \pi_1\parallel\pi_2\iff\vec n_1\parallel\vec n_2
~ t:planos,posiciones,rectas,proyecciones,angulos & e:paralel|perpendicular
~~ paralel|perpendicular|ortogonal & recta|plano & !tangente & !funcion|\bf ?\(|curva|parabola|grafica
## Ángulos y distancias
# angulo-rectas | Ángulo entre dos rectas; angulo entre dos vectores | angulos
$ \cos\alpha=\frac{|\vec u\cdot\vec v|}{|\vec u|\,|\vec v|}
> Entre vectores va sin el valor absoluto, y el ángulo puede ser obtuso.
~ e:angulo[^.]{0,50}(rectas|vectores|\$r\$|aristas|lados)|t:angulos & e:angulo & !e:angulo[^.]{0,50}plano
~~ angulo[^.]{0,60}(rectas|vectores|\br y\b)
# angulo-planos | Ángulo entre dos planos | angulos
$ \cos\alpha=\frac{|\vec n_1\cdot\vec n_2|}{|\vec n_1|\,|\vec n_2|}
~ e:angulo[^.]{0,60}planos
~~ angulo[^.]{0,60}planos
# angulo-recta-plano | Ángulo entre una recta y un plano | angulos
$ \sin\alpha=\frac{|\vec v\cdot\vec n|}{|\vec v|\,|\vec n|}
> Es el seno, no el coseno: la normal del plano es perpendicular al plano.
~ e:angulo[^.]{0,60}recta[^.]{0,40}plano|e:angulo[^.]{0,60}plano[^.]{0,40}recta
~~ angulo[^.]{0,60}recta[^.]{0,40}plano|angulo[^.]{0,60}\bplano\b[^.]{0,40}recta
# dist-puntos | Distancia entre dos puntos | distancias
$ d(A,B)=\sqrt{(b_1-a_1)^2+(b_2-a_2)^2+(b_3-a_3)^2}
~ t:distancias,areas-volumenes,vectores,proyecciones & s:\\sqrt & distan|equidista|longitud|lado
~~ distancia[^.]{0,20}(entre|de)[^.]{0,20}puntos|equidist|isosceles|equilater|\bdiste & punto & !funcion|\bf ?\(|curva|parabola|grafica
# dist-punto-plano | Distancia de un punto a un plano; distancia punto plano | distancias
$ d(P,\pi)=\frac{|A\,x_0+B\,y_0+C\,z_0+D|}{\sqrt{A^2+B^2+C^2}}
- (x_0,y_0,z_0) = el punto ; A,\,B,\,C,\,D = coeficientes del plano
~ e:dist[^.]{0,90}(plano|\\pi)|equidist[^.]{0,60}plano|e:(plano|\\pi)[^.]{0,80}dist
~~ distancia[^.]{0,60}\bplano\b|\bdiste[^.]{0,40}\bplano|\bplano\b[^.]{0,60}distancia & !funcion|\bf ?\(|curva|parabola|grafica
# dist-punto-recta | Distancia de un punto a una recta; distancia punto recta | distancias
$ d(P,r)=\frac{|\overrightarrow{AP}\times\vec v|}{|\vec v|}
- A = punto cualquiera de la recta ; v = su vector director
~ e:dist[^.]{0,60}(punto|\bp\b|origen|\ba\b)[^.]{0,60}(recta|\$r\$|\$s\$)
~~ distancia[^.]{0,40}punto[^.]{0,40}\brecta|distancia (de|del|desde) [a-z][^.]{0,20}recta & !funcion|\bf ?\(|curva|parabola|grafica
# dist-rectas | Distancia entre dos rectas que se cruzan; distancia entre rectas | distancias
$ d(r,s)=\frac{|[\overrightarrow{PQ},\vec u,\vec v]|}{|\vec u\times\vec v|}
- P = punto de r ; Q = punto de s
~ e:dist[^.]{0,40}(rectas|\$r\$[^.]{0,8}\$s\$)
~~ distancia[^.]{0,30}(las rectas|dos rectas|\br y\b|ambas)|rectas[^.]{0,160}distancia entre
# dist-planos | Distancia entre dos planos paralelos | distancias
$ d(\pi_1,\pi_2)=\frac{|D_1-D_2|}{\sqrt{A^2+B^2+C^2}}
> Con los mismos A, B y C en los dos planos.
~ e:dist[^.]{0,40}planos
~~ distancia[^.]{0,30}(los|dos|ambos) planos
# proyeccion-vector | Proyección de un vector sobre otro; proyeccion ortogonal de un vector | proyecciones
$ \operatorname{proy}_{\vec v}\vec u=\frac{\vec u\cdot\vec v}{|\vec v|^2}\,\vec v
~ proyeccion[^.]{0,30}vector|vector proyeccion|proyecci[^.]{0,20}(sobre|de) \$?\\vec
~~ proyeccion[^.]{0,40}vector
# proyeccion-punto | Proyección de un punto sobre un plano o una recta; pie de la perpendicular | proyecciones
$ r:\ P+\lambda\,\vec n,\qquad Q=r\cap\pi
> Se baja en perpendicular: la recta sale de P con la dirección normal del plano, y donde lo corta está la proyección.
~ e:proyeccion|pie de la perpendicular|simetrico
~~ proyeccion ortogonal|proyeccion de|punto[^.]{0,40}mas (proximo|cercano)|simetric & punto & !funcion|\bf ?\(|curva|parabola|grafica
# simetrico | Punto simétrico; simetrico de un punto respecto de un plano | proyecciones
$ P'=2Q-P
- Q = proyección de P: el punto medio entre P y su simétrico
~ simetrico
~~ simetric[^.]{0,60}(punto|recta|plano|respecto) & !funcion|\bf ?\(|curva|parabola|grafica
# perp-comun | Perpendicular común a dos rectas | proyecciones
$ \overrightarrow{RS}\cdot\vec u=0,\qquad \overrightarrow{RS}\cdot\vec v=0
- R = punto general de una recta ; S = punto general de la otra
~ perpendicular comun|e:perpendicular a (las dos|ambas|\$r\$ y)[^.]{0,30}cort
~~ perpendicular comun|corta[^.]{0,30}perpendicular[^.]{0,30}(ambas|rectas)|perpendicular[^.]{0,20}(a ambas|a las dos rectas)
# plano-mediador | Plano mediador; puntos que equidistan de dos puntos | areas-volumenes
$ d(X,A)=d(X,B)
> Pasa por el punto medio de AB y su normal es el vector AB.
~ mediador|equidista[^.]{0,30}(de los puntos|de \$?a\$? y|de \$?p\$? y)
~~ mediador|equidist[^.]{0,40}(puntos|\ba y)
# area-paralelogramo | Área del paralelogramo | areas-volumenes
$ S=|\overrightarrow{AB}\times\overrightarrow{AD}|
~ paralelogramo|e:area[^.]{0,30}(rectangulo|cuadrilatero|cuadrado) & t:areas-volumenes,productos,distancias
~~ paralelogramo
# area-triangulo | Área del triángulo con vectores; area de un triangulo en el espacio | areas-volumenes
$ S=\frac12\,|\overrightarrow{AB}\times\overrightarrow{AC}|
~ t:areas-volumenes,productos,vectores,rectas,planos,distancias & triangulo & area
~~ area[^.]{0,60}triangulo|triangulo[^.]{0,160}\barea & punto|vertice & !funcion|\bf ?\(|curva|parabola|grafica
# vol-tetraedro | Volumen del tetraedro; volumen de una piramide con vectores | areas-volumenes
$ V=\frac16\,\left|[\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}]\right|
~ tetraedro|piramide
~~ tetraedro
# vol-paralelepipedo | Volumen del paralelepípedo | areas-volumenes
$ V=\left|[\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}]\right|
~ paralelepipedo|prisma|cubo & t:areas-volumenes,productos
~~ paralelepipedo
# esfera-ecuacion | Ecuación de la esfera | areas-volumenes
$ (x-a)^2+(y-b)^2+(z-c)^2=R^2
- (a,b,c) = centro ; R = radio
~ t:areas-volumenes,distancias,planos & esfera
~~ \besfera
## Límites y continuidad
# indeterminadas | Indeterminaciones; tipos de indeterminacion | limites
$ \frac00,\quad\frac\infty\infty,\quad0\cdot\infty,\quad\infty-\infty,\quad1^\infty,\quad0^0,\quad\infty^0
> Al sustituir sale una de estas siete: hay que seguir trabajando. Las demás se leen directamente.
~ indeterminac|\\frac00|\\frac\{0\}\{0\}
~~ \blim\b|\blim ?[xn]|\blimites?\b
# lhopital | Regla de L’Hôpital; regla de lhopital; l'hopital | limites
$ \lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}
> Solo con $\frac00$ o $\frac\infty\infty$. Se deriva arriba y abajo por separado: no es la derivada de un cociente.
~ hopital
~~ \blim\b|\blim ?[xn]|\blimites?\b
# lim-e | Límites del número e; limite del tipo uno elevado a infinito; 1 elevado a infinito | limites
$ \lim f(x)^{g(x)}=e^{\,\lim g(x)\,(f(x)-1)}\qquad\text{si es }1^\infty
~ 1\^\{?\\infty|\be\^\{?\\lim|tipo \$e
~ t:limites & e:\\lim[^$]*\)\^\{?[^$]*x
# lim-grados | Límite de un cociente de polinomios en el infinito; limites en el infinito | limites
$ \lim_{x\to\infty}\frac{a\,x^m+\dots}{b\,x^n+\dots}=\begin{cases}0&m\lt n\\[2pt]\frac ab&m=n\\[2pt]\pm\infty&m\gt n\end{cases}
~ \\lim_\{x\\to\s*[+-]?\\infty\}[^$]*\\[dt]?frac|asintota[^$]*(horizontal|oblicua)|e:asintota|e:\\lim[^$]*\\infty[^$]*\\[dt]?frac
~~ asintota|(\blim\b|\blim ?x|\blimites?\b)[^.]{0,60}(∞|infinito)
# conjugado | Multiplicar por el conjugado | limites
$ \sqrt a-\sqrt b=\frac{a-b}{\sqrt a+\sqrt b}
~ conjugad
~~ (\blim\b|\blim ?x|\blimites?\b)[^.]{0,80}√
# continuidad | Condición de continuidad; continuidad en un punto; funcion continua | continuidad
$ \lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)
~ t:continuidad,derivabilidad & continu
~~ continu(a|idad) & funcion|\b[fgh] ?\(
# asint-vertical | Asíntota vertical | limites
$ \lim_{x\to a}f(x)=\pm\infty\ \Rightarrow\ x=a
~ asintota & !e:asintotas? (horizontal|oblicua)
~~ asintota
# asint-horizontal | Asíntota horizontal | limites
$ \lim_{x\to\pm\infty}f(x)=L\ \Rightarrow\ y=L
~ asintota & !e:asintotas? (vertical|oblicua)
~~ asintota
# asint-oblicua | Asíntota oblicua | limites
$ y=mx+n,\qquad m=\lim_{x\to\infty}\frac{f(x)}{x},\qquad n=\lim_{x\to\infty}\big(f(x)-mx\big)
~ oblicua|asintota[^.]{0,40}y=[^$]*x
~~ asintota
## Derivadas
# def-derivada | Definición de derivada; derivada en un punto; derivadas laterales | derivabilidad
$ f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}
> Si los dos límites laterales coinciden, la función es derivable en $a$.
~ t:derivabilidad
~ definicion de derivada
~~ derivab
# der-potencia | Derivada de una potencia; derivada de x elevado a n | derivadas
$ (x^n)'=n\,x^{n-1},\qquad (u^n)'=n\,u^{n-1}\,u'
~ s:[fgbchv]\'|derivad|f\'\' & x\^|t\^|\d*x\b & t:derivadas,derivabilidad,monotonia,optimizacion,representacion,curvatura,economia,limites,teoremas
~~ deriv|extremo|maxim|minim|crecimiento|creciente|tangente|curvatura|concav|convex|inflexion|monoton & funcion|\b[fgh] ?\( & !distribu[^.]{0,80}normal|sigue[^.]{0,60}normal|normal,? (de|con) media|normalmente|variable normal|\bn ?\( ?\d|normal n ?\(
# der-raiz | Derivada de una raíz; derivada de la raiz cuadrada | derivadas
$ (\sqrt u)'=\frac{u'}{2\sqrt u}
~ t:derivadas,derivabilidad,monotonia,optimizacion,representacion,curvatura,economia,limites & e:\\sqrt & s:'
# der-exp | Derivada de la exponencial; derivada de e elevado a x | derivadas
$ (e^u)'=u'\,e^u,\qquad (a^u)'=u'\,a^u\ln a
~ s:' & \be\^|\de\^|\d\^x & t:derivadas,derivabilidad,monotonia,optimizacion,representacion,curvatura,economia,limites,definida
~~ deriv|extremo|maxim|minim|crecimiento|creciente|tangente|curvatura|concav|convex|inflexion|monoton & (?:\b|\d|x)e ?[−-]? ?\d?x\b|exponencial
# der-ln | Derivada del logaritmo; derivada del logaritmo neperiano; derivada de logaritmo | derivadas
$ (\ln u)'=\frac{u'}{u},\qquad (\log_a u)'=\frac{u'}{u\,\ln a}
~ s:' & e:\\ln|\\log|\bln\b & t:derivadas,derivabilidad,monotonia,optimizacion,representacion,curvatura,economia,limites,definida
~~ deriv|extremo|maxim|minim|crecimiento|creciente|tangente|curvatura|concav|convex|inflexion|monoton & \bln|\blog|logaritm
# der-seno | Derivada del seno y del coseno; derivada del seno; derivada del coseno; derivadas trigonometricas | derivadas
$ (\sin u)'=u'\cos u,\qquad (\cos u)'=-u'\sin u
~ s:' & e:\\sin|\\cos|\bsen\b & t:derivadas,derivabilidad,monotonia,optimizacion,representacion,curvatura,limites,definida,teoremas
~~ deriv|extremo|maxim|minim|crecimiento|creciente|tangente|curvatura|concav|convex|inflexion|monoton & \bsen ?[(x\d]|\bseno|\bsin ?\(|\bcos ?[x(\d]
# der-tangente | Derivada de la tangente | derivadas
$ (\tan u)'=\frac{u'}{\cos^2u}=u'(1+\tan^2u)
~ s:' & e:\\tan
# der-arcos | Derivada del arco tangente; derivada del arco seno; derivada del arcoseno; derivada de arctan; derivada de las funciones arco | derivadas
$ (\arctan u)'=\frac{u'}{1+u^2},\qquad (\arcsin u)'=\frac{u'}{\sqrt{1-u^2}},\qquad (\arccos u)'=\frac{-u'}{\sqrt{1-u^2}}
~ arctan|arcsin|arccos|arcotangente|arcoseno & s:'
# der-producto | Derivada de un producto; derivada del producto; regla del producto | derivadas
$ (f\,g)'=f'g+f\,g'
~ s:' & e:x\^?\d?\s*(\\,)?e\^|\)\s*(\\,)?e\^|e\^\{[^}]*\}\s*(\\,)?\(|e\^\{[^}]*\}\s*(\\,)?x|x\^?\d?\s*(\\,)?\\ln|x\s*(\\,)?\\(sin|cos)|x\^?\d?\s*\\sqrt|\)\s*\\ln & t:derivadas,derivabilidad,monotonia,optimizacion,representacion,curvatura,economia,limites,definida
# der-cociente | Derivada de un cociente; regla del cociente; derivada del cociente | derivadas
$ \left(\frac fg\right)'=\frac{f'g-f\,g'}{g^2}
~ s:' & e:=\s*(\\displaystyle)?\s*\\[dt]?frac[^$]*x|\\[dt]?frac\s*\{[^$]*x[^$]*\}\s*\{[^$]*x|\\[dt]?frac\s*\{[^$]*\}\s*\{[^$]*x & t:derivadas,derivabilidad,monotonia,optimizacion,representacion,curvatura,economia,limites
~~ asintota|racional|cociente & deriv|extremo|maxim|minim|crecimiento|creciente|tangente|curvatura|concav|convex|inflexion|monoton
# cadena | Regla de la cadena; derivada de una funcion compuesta | derivadas
$ \big(f(g(x))\big)'=f'(g(x))\cdot g'(x)
~ t:derivadas,derivabilidad,limites,monotonia & regla de la cadena|f\(g\(|g\(f\(|f\s*\\circ|compuesta
~ t:derivadas,derivabilidad,monotonia,curvatura & s:\' & e:\)\^\{?\d|e\^\{[^}]*x\^|\\(sin|cos|ln|sqrt)[^$]{0,3}\{?\(?[^$)]*[+*^-]
~~ deriv|extremo|maxim|minim|crecimiento|creciente|tangente|curvatura|concav|convex|inflexion|monoton & \bln|\blog|\bsen ?[(x\d]|\bseno|\bsin ?\(|\bcos ?[x(\d]|√|exponencial
# der-inversa | Derivada de la función inversa | derivadas
$ (f^{-1})'(b)=\frac{1}{f'(a)},\qquad b=f(a)
~ funcion inversa|f\^\{-1\}
# tangente | Recta tangente; ecuacion de la recta tangente; tangente a una curva | derivadas
$ y-f(a)=f'(a)\,(x-a)
> La pendiente es la derivada. Paralela a otra recta: misma pendiente.
~ tangente & !e:tangente horizontal & t:derivadas,derivabilidad,monotonia,optimizacion,representacion,curvatura,economia,areas,definida,integrales,funciones,teoremas,limites,continuidad
~~ recta tangente|recta normal|tangente a|tangente en
# normal-curva | Recta normal a una curva; ecuacion de la recta normal | derivadas
$ y-f(a)=-\frac{1}{f'(a)}\,(x-a)
~ recta normal|normal a la (curva|grafica)
~~ recta normal|normal a la (curva|grafica|funcion)
## Estudio de funciones
# monotonia | Crecimiento y decrecimiento; intervalos de crecimiento; monotonia | monotonia
$ f'(x)\gt0\Rightarrow\text{crece},\qquad f'(x)\lt0\Rightarrow\text{decrece}
> El signo se mira entre los puntos donde $f'=0$ y los que quedan fuera del dominio.
~ crecimiento|decrec|crece|creciente|monoton
~~ crecimiento|decrecimiento|creciente|decreciente|monoton|\bcrece|\bdecrece
# extremos | Máximos y mínimos relativos; condicion de extremo; criterio de la segunda derivada | monotonia
$ f'(a)=0,\quad f''(a)\gt0\Rightarrow\text{mínimo},\qquad f'(a)=0,\quad f''(a)\lt0\Rightarrow\text{máximo}
~ t:monotonia,representacion,economia,optimizacion,curvatura,derivadas,teoremas,integrales & maxim|minim|extremo
~~ maxim|minim|extremo & funcion|\b[fgh] ?\( & !distribu[^.]{0,80}normal|sigue[^.]{0,60}normal|normal,? (de|con) media|normalmente|variable normal|\bn ?\( ?\d|normal n ?\( & !restric|inecuacion|region factible|confianza
# curvatura | Curvatura; concavidad y convexidad; punto de inflexion | curvatura
$ f''(x)\gt0:\ \cup,\qquad f''(x)\lt0:\ \cap,\qquad f''(a)=0\text{ y cambia de signo}\Rightarrow\text{inflexión}
> Los nombres cóncava y convexa cambian según el libro: dibuja la forma y no fallas.
~ inflexion|concav|convex|curvatura
~~ curvatura|concav|convex|inflexion
# simetria | Simetría de una función; funcion par e impar; funcion par; funcion impar | representacion
$ f(-x)=f(x):\ \text{par},\qquad f(-x)=-f(x):\ \text{impar}
~ t:representacion,funciones,limites,monotonia,derivadas,curvatura,continuidad,areas,definida & \bimpar\b|funcion (es )?par\b|simetria|simetrica
~~ simetria|simetric[^.]{0,40}(funcion|grafica|\beje|origen)|funcion (par|impar) & funcion|\b[fgh] ?\(
# bolzano | Teorema de Bolzano | teoremas
$ f\text{ continua en }[a,b],\quad f(a)\cdot f(b)\lt0\ \Rightarrow\ \text{hay }c\in(a,b)\text{ con }f(c)=0
~ bolzano
~ t:teoremas & e:raiz|raices|solucion|se anula|corta & !rolle
~~ bolzano|al menos una? (solucion|raiz)|(raiz|solucion|cero|raices|soluciones)[^.]{0,40}intervalo
# rolle | Teorema de Rolle | teoremas
$ f\text{ continua en }[a,b],\text{ derivable en }(a,b),\ f(a)=f(b)\ \Rightarrow\ \text{hay }c\text{ con }f'(c)=0
~ rolle
~~ rolle
# valor-medio | Teorema del valor medio; teorema de lagrange | teoremas
$ f'(c)=\frac{f(b)-f(a)}{b-a}
> Con $f$ continua en $[a,b]$ y derivable en $(a,b)$.
~ valor medio|lagrange
~~ teorema del valor medio|teorema de lagrange|valor medio del calculo
# weierstrass | Teorema de Weierstrass | teoremas
$ f\text{ continua en }[a,b]\ \Rightarrow\ f\text{ alcanza un máximo y un mínimo en }[a,b]
~ weierstrass|(maxim|minim)[a-z]* absolut
~~ weierstrass|absolutos? & funcion|\b[fgh] ?\(
# segundo-grado | Ecuación de segundo grado; formula de la ecuacion de segundo grado; formula cuadratica | funciones
$ x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}
- a = coeficiente de x² ; b = coeficiente de x ; c = término independiente
> Con $b^2-4ac$ negativo no hay soluciones reales.
~ s:[a-z]\^\{?2\}?[^$=]*[+-][^$=]*[a-z][^$=]*=\s*0|\\pm\s*\\sqrt
~~ (puntos? de )?corte[^.]{0,30}ejes
# logaritmos | Propiedades de los logaritmos; logaritmo de un producto | funciones
$ \ln(ab)=\ln a+\ln b,\qquad \ln\frac ab=\ln a-\ln b,\qquad \ln a^n=n\ln a,\qquad e^{\ln a}=a
~ s:\\ln\s*[^$=]{1,12}\s*[-+]\s*\\ln|\\ln\s*\\frac|\\ln\s*\(\s*\\frac|propiedad[^.]{0,20}logaritmo|logaritmos
~~ logaritm|\bln ?[(x]
# trigonometria | Identidades trigonométricas; relacion fundamental de la trigonometria; seno del angulo doble; coseno del angulo doble | funciones
$ \sin^2x+\cos^2x=1,\qquad \sin2x=2\sin x\cos x,\qquad \cos2x=\cos^2x-\sin^2x
$ \sin^2x=\frac{1-\cos2x}{2},\qquad \cos^2x=\frac{1+\cos2x}{2}
~ \\sin\^2|\\cos\^2|\\sin\^\{2\}|\\cos\^\{2\}|\\sin\^3|\\cos\^3|2\\sin x\\cos|\\sin\(?2|\\cos\(?2x|\(\\sin x\)\^|\(\\cos x\)\^
## Optimización
# opt-rectangulo | Área y perímetro del rectángulo; perimetro del rectangulo | optimizacion
$ A=x\,y,\qquad P=2x+2y
~ t:optimizacion & rectang|parcela|valla|cartel|folio|hoja|ventana|jardin|terreno & !e:cilindr
~~ rectangul|parcela|ventana|cartel|vallar|terreno & maxim|minim|optim|menor|mayor & !probabil & !triangulo rectangulo
# opt-circulo | Área del círculo; longitud de la circunferencia; area de un circulo | optimizacion
$ A=\pi r^2,\qquad L=2\pi r
~ t:optimizacion,areas & circul|circunf|semicir
~~ circul|semicirc|circunferencia & maxim|minim|optim|menor|mayor|area
# opt-triangulo | Área del triángulo; teorema de pitagoras; area de un triangulo | optimizacion
$ A=\frac{b\,h}{2},\qquad a^2=b^2+c^2\ \text{(Pitágoras)}
- a = hipotenusa ; b,\,c = catetos
~ t:optimizacion & triang|pitagoras|hipotenusa|cateto|diagonal|escalera|circunf
~~ triangul|hipotenusa|cateto & maxim|minim|optim & !vertices
# opt-prisma | Volumen y superficie de una caja; volumen del prisma; volumen del ortoedro | optimizacion
$ V=\text{base}\cdot h,\qquad S_{\text{total}}=2\,(xy+xh+yh)
- x,\,y = lados de la base ; h = altura
~ t:optimizacion & caja|deposito|prisma|ortoedro|envase|recipiente|contenedor|piscina|tetrabrik & !cilindr
~~ \bcaja\b|prisma|deposito|base cuadrada|ortoedro|piscina & maxim|minim|optim|menor|mayor & !probabil
# opt-cilindro | Volumen y superficie del cilindro; volumen del cilindro; area del cilindro | optimizacion
$ V=\pi r^2h,\qquad S_{\text{lateral}}=2\pi r\,h,\qquad S_{\text{total}}=2\pi r\,h+2\pi r^2
~ cilindr|\blata\b|\bbote\b
~~ cilindr|\blata\b & !probabil
# opt-cono | Volumen del cono; volumen de la piramide; volumen de la esfera | optimizacion
$ V_{\text{cono}}=\frac{\pi r^2h}{3},\qquad V_{\text{esfera}}=\frac{4\pi r^3}{3},\qquad S_{\text{esfera}}=4\pi r^2
~ t:optimizacion & \bconos?\b|esfera|piramide|semiesfer
~~ \bcono\b
## Integrales
# int-potencia | Integral de una potencia; integral de x elevado a n | integrales
$ \int x^n\,dx=\frac{x^{n+1}}{n+1}+C\qquad(n\neq-1)
~ \\int & t:integrales,tecnicas-integracion,definida,areas,estrategia-ana,teoremas,economia,optimizacion,representacion
~~ integral|primitiva|∫|\barea\b & integral|primitiva|∫|limitad|encerrad|delimitad|comprendid|recinto|region & funcion|\b[fgh] ?\(|∫|integral|curva|parabola
# int-ln | Integral de uno partido por x; integral logaritmica; integral de 1/x | integrales
$ \int\frac1x\,dx=\ln|x|+C,\qquad \int\frac{f'(x)}{f(x)}\,dx=\ln|f(x)|+C
~ s:\\int[^$]*\\ln|\\int[^$]*\$[^$]*\$[^$]*\\ln
~~ integral|primitiva|∫ & \bln|/ ?x|racional|1 ?x
# int-exp | Integral de la exponencial; integral de e elevado a x | integrales
$ \int e^x\,dx=e^x+C,\qquad \int f'(x)\,e^{f(x)}\,dx=e^{f(x)}+C,\qquad \int a^x\,dx=\frac{a^x}{\ln a}+C
~ \\int[^$]*(e\^|\d\^\{?x)
~~ integral|primitiva|∫|limitad|encerrad|recinto & (?:\b|\d|x)e ?[−-]? ?\d?x\b|exponencial
# int-trig | Integral del seno y del coseno; integral del seno; integral del coseno | integrales
$ \int\sin x\,dx=-\cos x+C,\qquad \int\cos x\,dx=\sin x+C
~ \\int[^$]*(\\sin|\\cos|\bsen\b)
~~ integral|primitiva|∫|limitad|encerrad|recinto & \bsen ?[(x\d]|\bseno|\bsin ?\(|\bcos ?[x(\d]
# int-tan | Integral que da una tangente; integral de 1 partido por coseno al cuadrado; integral de la tangente | integrales
$ \int\frac{1}{\cos^2x}\,dx=\tan x+C,\qquad \int\tan x\,dx=-\ln|\cos x|+C
~ \\int[^$]*(\\cos\^\{?2\}?\s*x\}|\\tan)
# int-arcos | Integral que da un arco tangente; integral del arco tangente; integral del arco seno | integrales
$ \int\frac{1}{1+x^2}\,dx=\arctan x+C,\qquad \int\frac{1}{\sqrt{1-x^2}}\,dx=\arcsin x+C
~ \\int & arctan|arcsin
~~ arctan|arctg|arcotangente|arco tangente
# int-compuesta | Integral de una potencia compuesta; integral casi inmediata | integrales
$ \int f'(x)\,f(x)^n\,dx=\frac{f(x)^{n+1}}{n+1}+C
~ \\int[^$]*\)\^\{?[\d-]|\\int[^$]*\\sqrt & s:\\int
# partes | Integración por partes; formula de la integral por partes; integral por partes | tecnicas-integracion
$ \int u\,dv=u\,v-\int v\,du
> Para elegir $u$, el orden ALPES: arcos, logaritmos, polinomios, exponenciales, senos y cosenos.
~ \\int|e:integral & por partes
~ \\int(?:(?!dx|=)[^$])*(x[\w{}^]{0,4}\s*(\\,)?\s*e\^|x\s*(\\,)?\s*\\(sin|cos|ln)|\\ln)
~~ por partes
~~ integral|primitiva|∫ & \bln|\bx ?\d? ?[·∙]? ?(e\b|e ?x|sen|cos)|logaritm
# cambio | Cambio de variable; integral por sustitucion; integracion por sustitucion | tecnicas-integracion
$ \int f(g(x))\,g'(x)\,dx=\int f(t)\,dt,\qquad t=g(x),\quad dt=g'(x)\,dx
> En una integral definida cambian también los límites.
~ cambio (de variable|\$)|sustitucion|dt=|du=
~~ cambio de variable
# racionales | Integral de una función racional; fracciones simples; integrales racionales; descomponer en fracciones simples | tecnicas-integracion
$ \frac{P(x)}{(x-a)(x-b)}=\frac{A}{x-a}+\frac{B}{x-b}
> Si el grado de arriba no es menor que el de abajo, antes se divide.
~ fracciones simples|\\frac\{?a\}?\{x
~ \\int\\[dt]?frac[^$]*\{[^{}]*x\^2[+-][^{}]*x[^{}]*\}\s*(\\,)?dx & s:\\ln
~~ integral|primitiva|∫ & racional|x ?2 ?[−-] ?\d
# barrow | Regla de Barrow; integral definida | definida
$ \int_a^bf(x)\,dx=F(b)-F(a),\qquad F'=f
~ \\int_|\\int\\limits|barrow|\]_
~ s:\\int & \barea
~~ integral definida|∫
~~ \barea\b & limitad|encerrad|delimitad|comprendid|recinto|region & funcion|\b[fgh] ?\(|curva|parabola
# prop-definida | Propiedades de la integral definida | definida
$ \int_a^bf=\int_a^cf+\int_c^bf,\qquad \int_a^bf=-\int_b^af
~ s:\\int_[^$]*\+\s*\\int_
# tfc | Teorema fundamental del cálculo; derivada de una integral | definida
$ F(x)=\int_a^xf(t)\,dt\ \Rightarrow\ F'(x)=f(x)
$ \left(\int_a^{g(x)}f(t)\,dt\right)'=f(g(x))\,g'(x)
~ teorema fundamental|\\int_\{?\w+\}?\^\{?[x\\][^$]*dt
~~ funcion integral|teorema fundamental|f ?\(x\) ?= ?∫
# valor-medio-integral | Valor medio de una función; teorema del valor medio del calculo integral | definida
$ f(c)=\frac{1}{b-a}\int_a^bf(x)\,dx
~ valor medio[^.]{0,40}integral|e:valor medio & \\int
~~ valor medio[^.]{0,30}(de la funcion|integral)
# area-eje | Área entre una curva y el eje; area bajo la curva; area con integrales | areas
$ A=\int_a^b|f(x)|\,dx
> Donde la curva va por debajo del eje, la integral sale negativa: se parte y se cambia el signo.
~ \\int|integra & \barea|recinto|region & e:\bejes?\b|y\s*=\s*0|ordenadas|abscisas|\\box
~~ \barea\b & limitad|encerrad|delimitad|comprendid|recinto|region & \beje|abscisas|\box\b & funcion|\b[fgh] ?\(|curva|parabola
# area-curvas | Área entre dos curvas; area entre dos funciones | areas
$ A=\int_a^b\big(f(x)-g(x)\big)\,dx\qquad f\geq g\text{ en }[a,b]
- a,\,b = puntos donde se cortan: f(x) = g(x)
~ \\int|integra & \barea|recinto|region & e:graficas? de|curvas|rectas? |g\(x\)|parabola|tangente|bisectriz|dos funciones|ambas
~~ \barea\b|recinto|region & graficas|curvas|parabola|las funciones|y la recta|las rectas & !probabil & !restric|inecuacion
# revolucion | Volumen de revolución; volumen de un cuerpo de revolucion | areas
$ V=\pi\int_a^bf(x)^2\,dx
~ revolucion|gira[^.]{0,30}eje|\bgirar\b
~~ revolucion|volumen[^.]{0,80}(girar|gira)
## Probabilidad
# laplace | Regla de Laplace; probabilidad de un suceso; casos favorables entre posibles | sucesos
$ P(A)=\frac{\text{casos favorables}}{\text{casos posibles}}
~ t:sucesos,condicionada,bayes & laplace|al azar|baraja|dado|urna|bola|carta|casos|misma probabilidad|equiprobable
~~ probabil & dado|carta|\bbola|urna|moneda|baraja|al azar|elig
# contrario | Probabilidad del suceso contrario; suceso contrario; probabilidad de al menos uno | sucesos
$ P(\overline A)=1-P(A),\qquad P(\text{al menos uno})=1-P(\text{ninguno})
~ t:sucesos,condicionada,bayes,binomial & s:=\s*1-|\b1-0|1-p|contrario|al menos un|ningun
~~ probabil & \bno\b|ningun|al menos|menos de
# union | Probabilidad de la unión; probabilidad de a o b | sucesos
$ P(A\cup B)=P(A)+P(B)-P(A\cap B)
~ \\cup
~ t:sucesos,condicionada & e:alguno|al menos un[oa]|o ambos|\bo (de|le|les|en|es|sea|tenga)\b
~~ probabil & al menos un|∪|union|algun[oa]?|\bo (el|la|una?|que|de)\b|p ?\(a ?\+
# diferencia | Probabilidad de la diferencia; solo a; probabilidad de a y no b | sucesos
$ P(A\cap\overline B)=P(A)-P(A\cap B)
~ t:sucesos,condicionada,bayes & \\cap\s*\\overline|\\overline\{?\w\}?\s*\\cap|\bsol[oa] (un|uno|una|le|en|a)\b|unicamente|pero no
~~ probabil & \bsolo (una?|el|la|en)\b|solamente un|unicamente un|pero no|exactamente un
# morgan | Leyes de De Morgan; leyes de morgan | sucesos
$ \overline{A\cup B}=\overline A\cap\overline B,\qquad \overline{A\cap B}=\overline A\cup\overline B
~ morgan|\\overline\s*\{?\\?a?\s*\\c[ua]p|\\overline\s*\{?\w\\c[ua]p|\\overline\{?a\}?\s*\\c[ua]p\s*\\overline\{?b|ninguno de los dos
~~ probabil & \bni\b|ningun|∪|complementari|contrario
# condicionada | Probabilidad condicionada; probabilidad de a sabiendo b | condicionada
$ P(A\mid B)=\frac{P(A\cap B)}{P(B)}
> «Sabiendo que…» es B: el total pasa a ser solo B.
~ t:condicionada,sucesos,bayes & \\mid|sabiendo|si se sabe|condicionad|/[abc]\)
~~ probabil & sabiendo|\bsabe|condicionad|\bsi (el|la|se|ha|un|una|al|es|no|resulta)|dado que|\/ ?[ab]|∣|\| & !distribu[^.]{0,80}normal|sigue[^.]{0,60}normal|normal,? (de|con) media|normalmente|variable normal|\bn ?\( ?\d|normal n ?\(
# interseccion | Probabilidad de la intersección; regla del producto en probabilidad; probabilidad de a y b | condicionada
$ P(A\cap B)=P(A)\cdot P(B\mid A)
~ t:condicionada,sucesos,bayes & \\cap|sin reemplazamiento|consecutiv|dos bolas|dos cartas|s:\\frac[^$]*\\cdot\s*\\frac
~~ probabil & \by\b[^.]{0,60}(ambos|ambas|las dos|los dos|a la vez|simultane)|∩|\bambos|\bambas|las dos|los dos|a la vez|\bdos\b
# independencia | Sucesos independientes; independencia de sucesos | condicionada
$ A\text{ y }B\text{ independientes}\iff P(A\cap B)=P(A)\cdot P(B)
~ independien & t:condicionada,sucesos,bayes
~~ independiente|incompatible & probabil|suceso
# total | Teorema de la probabilidad total; probabilidad total | bayes
$ P(B)=P(A_1)\,P(B\mid A_1)+P(A_2)\,P(B\mid A_2)+\dots
- A_i = los caminos posibles, que juntos suman 1 ; B = lo que se pregunta
~ t:bayes & s:\\cdot[^$]*\+[^$]*(\\cdot|\\frac)|total|s:\+[^$]*=\s*0
~~ % & que porcentaje|porcentaje (global|total) & \d ?%[^¿]*\d ?% & !distribu[^.]{0,80}normal|sigue[^.]{0,60}normal|normal,? (de|con) media|normalmente|variable normal|\bn ?\( ?\d|normal n ?\( & !confianza
~~ probabil & % & \d ?%[^¿]*\d ?%[^¿]*(\d ?%|resto) & !distribu[^.]{0,80}normal|sigue[^.]{0,60}normal|normal,? (de|con) media|normalmente|variable normal|\bn ?\( ?\d|normal n ?\( & !confianza
# bayes | Teorema de Bayes; formula de bayes | bayes
$ P(A_i\mid B)=\frac{P(A_i)\,P(B\mid A_i)}{P(B)}
> Arriba, el camino que interesa. Abajo, todos los que llegan a B.
~ t:bayes & s:\\frac|\\mid|\\approx & sabiendo|\\mid|bayes|si (se sabe|resulta|ha)|se sabe que|ha resultado|resulta (ser|que)|dado que|cual es la probabilidad de que (sea|proceda|haya|provenga|fuera|este|pertenezca)
~~ % & que porcentaje & \d ?%[^¿]*\d ?%[^¿]*\d ?% & !distribu[^.]{0,80}normal|sigue[^.]{0,60}normal|normal,? (de|con) media|normalmente|variable normal|\bn ?\( ?\d|normal n ?\( & !confianza
~~ probabil & % & \d ?%[^¿]*\d ?%[^¿]*(\d ?%|resto) & sabiendo|\bsabe|\bsi (el|la|se|ha|un|una|al|es|no|resulta)|haya sido|sea de|proceda|provenga & !distribu[^.]{0,80}normal|sigue[^.]{0,60}normal|normal,? (de|con) media|normalmente|variable normal|\bn ?\( ?\d|normal n ?\( & !confianza
# combinatoria | Números combinatorios; combinaciones; numero combinatorio; permutaciones; variaciones | binomial
$ \binom nk=\frac{n!}{k!\,(n-k)!},\qquad P_n=n!,\qquad V_{n,k}=\frac{n!}{(n-k)!}
> Combinaciones si el orden da igual; variaciones y permutaciones si importa.
~ \\binom|combinatori|combinaciones|permutac
~~ binomial|de cuantas (formas|maneras)|combinaciones
## Binomial y normal
# binomial | Distribución binomial; probabilidad de una binomial; formula de la binomial | binomial
$ X\sim B(n,p):\qquad P(X=k)=\binom nk\,p^k\,(1-p)^{n-k}
- n = veces que se repite ; p = probabilidad de éxito en cada una ; k = éxitos que se piden
~ t:binomial & b\(\s*\d|binomial|\\binom|p\(x\s*=|0\{?[,.]\}?\d+\^
~~ binomial
~~ probabil & exactamente|al menos|como mucho|menos de|mas de|a lo sumo & (\d+|dos|tres|cuatro|cinco|seis|siete|ocho|diez) (veces|preguntas|personas|alumn|estudiantes|lanzamientos|tiradas|piezas|pacientes|partid|disparos|individuos|clientes|jovenes|coches|bombillas|articulos|tornillos) & !distribu[^.]{0,80}normal|sigue[^.]{0,60}normal|normal,? (de|con) media|normalmente|variable normal|\bn ?\( ?\d|normal n ?\( & !confianza
# binomial-media | Media y desviación típica de la binomial; media de una binomial; varianza de una binomial | binomial
$ \mu=n\,p,\qquad \sigma=\sqrt{n\,p\,(1-p)}
~ t:binomial,aprox-normal & media|esperad|esperanza|desviacion tipica|varianza|\\mu|\\sigma|np\b
~~ binomial|numero esperado|valor esperado|esperanza
# discreta | Esperanza y varianza de una variable discreta; esperanza matematica; variable aleatoria discreta | binomial
$ \mu=\sum x_i\,p_i,\qquad \sigma^2=\sum x_i^2\,p_i-\mu^2
~ esperanza|valor esperado|variable aleatoria discreta
~~ esperanza|varianza & variable aleatoria|discreta|ganancia & !distribu[^.]{0,80}normal|sigue[^.]{0,60}normal|normal,? (de|con) media|normalmente|variable normal|\bn ?\( ?\d|normal n ?\( & !muestra
# tipificar | Tipificar una normal; tipificacion; formula de la normal | normal
$ Z=\frac{X-\mu}{\sigma}\sim N(0,1)
= Z=(X-mu)/sigma
- X = valor de la variable ; \mu = media ; \sigma = desviación típica ; Z = valor que se busca en la tabla
~ t:normal,aprox-normal,media-muestral & z\s*(\\le|\\ge|\\lt|\\gt|=)|tipific|\bn\([^$]*[,;]|tabla
~~ distribu[^.]{0,80}normal|sigue[^.]{0,60}normal|normal,? (de|con) media|normalmente|variable normal|\bn ?\( ?\d|normal n ?\(
# tabla-normal | Cómo leer la tabla de la normal; propiedades de la normal; simetria de la normal | normal
$ P(Z\geq a)=1-P(Z\leq a),\qquad P(Z\leq-a)=1-P(Z\leq a)
$ P(a\leq Z\leq b)=P(Z\leq b)-P(Z\leq a)
~ t:normal,aprox-normal,media-muestral & z\s*(\\le|\\ge|\\lt|\\gt|=)|tipific|tabla
~~ distribu[^.]{0,80}normal|sigue[^.]{0,60}normal|normal,? (de|con) media|normalmente|variable normal|\bn ?\( ?\d|normal n ?\(
# aprox-normal | Aproximación de la binomial por la normal; correccion de continuidad; correccion de yates | aprox-normal
$ B(n,p)\approx N\!\left(np,\ \sqrt{np(1-p)}\right)\qquad np\geq5,\ n(1-p)\geq5
$ P(X\leq k)\approx P(Y\leq k+0{,}5),\qquad P(X\geq k)\approx P(Y\geq k-0{,}5)
~ t:aprox-normal & aproxim|\\approx n|n\([^$]*[,;]|z\s*\\|0\{,\}5
~~ binomial & normal
`);

FORMULAS('cs', String.raw`
## Programación lineal
# pl | Programación lineal; optimo en los vertices; funcion objetivo | pl
$ F(x,y)=a\,x+b\,y\quad\text{alcanza su óptimo en un vértice de la región factible}
> Se dibujan las rectas de las restricciones, se hallan los vértices y se prueba $F$ en cada uno. Si dos vértices empatan, vale todo el segmento que los une.
~ t:pl & vertice|region|maxim|minim|optim|restric|valor(es)? (maximo|minimo)|represent
~~ programacion lineal|region factible|restriccion|funcion objetivo|inecuacion
~~ maxim|minim & beneficio|coste|ingreso|gasto|ganancia & como maximo|al menos|como minimo|no puede|dispone|disponible|no mas & !funcion|\bf ?\(
# pl-vertice | Vértice de la región factible | pl
$ \begin{cases}a_1x+b_1y=c_1\\a_2x+b_2y=c_2\end{cases}
> Cada esquina es el corte de dos de las rectas: un sistema de dos por dos.
~ t:pl & vertice|region|recinto
~~ programacion lineal|region factible|restriccion|funcion objetivo|inecuacion
~~ maxim|minim & beneficio|coste|ingreso|gasto|ganancia & como maximo|al menos|como minimo|no puede|dispone|disponible|no mas & !funcion|\bf ?\(
## Economía con funciones
# beneficio | Beneficio, ingreso y coste; funcion beneficio | economia
$ B(x)=I(x)-C(x),\qquad I(x)=p\cdot x
- p = precio de cada unidad ; x = unidades vendidas
~ t:economia,optimizacion,monotonia,integrales & benefici|ingres|coste
~~ benefici|ingreso & funcion|\b[bic] ?\( & !restric|inecuacion|programacion
# coste-medio | Coste medio; coste medio por unidad | economia
$ C_m(x)=\frac{C(x)}{x}
~ coste medio|costes? unitario|por unidad
~~ coste (medio|unitario)|medio por unidad
# marginal | Coste marginal; ingreso marginal; beneficio marginal | economia
$ C_{\text{marginal}}(x)=C'(x),\qquad C(x)=\int C'(x)\,dx
~ t:economia,integrales,derivadas,optimizacion & marginal
~~ marginal
## Inferencia
# media-muestral | Distribución de la media muestral; media muestral; distribucion de las medias | media-muestral
$ \overline X\sim N\!\left(\mu,\ \frac{\sigma}{\sqrt n}\right)
- \mu = media de la población ; \sigma = desviación típica de la población ; n = tamaño de la muestra
~ t:media-muestral & \\overline\s*\{?x|\\bar|media (muestral|de la muestra|sea|este|observada)|muestra
~~ media muestral|media de la muestra|muestra[^.]{0,200}(la|su) media[^.]{0,60}(sea|este|mayor|menor|entre) & distribu[^.]{0,80}normal|sigue[^.]{0,60}normal|normal,? (de|con) media|normalmente|variable normal|\bn ?\( ?\d|normal n ?\(|tipica
# proporcion-muestral | Distribución de la proporción muestral; proporcion muestral | media-muestral
$ \hat p\sim N\!\left(p,\ \sqrt{\frac{p\,(1-p)}{n}}\right)
~ t:media-muestral,proporcion & \\hat|proporcion muestral|proporcion de la muestra & !intervalo
~~ proporcion muestral|proporcion[^.]{0,100}muestra & distribucion|probabil
# ic-media | Intervalo de confianza para la media; formula del intervalo de confianza; intervalo de confianza | intervalos
$ \left(\bar x-z_{\alpha/2}\,\frac{\sigma}{\sqrt n},\ \ \bar x+z_{\alpha/2}\,\frac{\sigma}{\sqrt n}\right)
- \bar x = media de la muestra ; z_{\alpha/2} = valor crítico ; \sigma = desviación típica ; n = tamaño de la muestra
~ t:intervalos,tamano & intervalo|\\pm & !proporcion
~~ intervalo[^.]{0,20}confianza & media|medio|tipica & !proporcion
# valor-critico | Valor crítico; valores de z alfa medios; nivel de confianza | intervalos
$ P(Z\leq z_{\alpha/2})=1-\frac\alpha2
$ 90\,\%\to1{,}645,\qquad 95\,\%\to1{,}96,\qquad 99\,\%\to2{,}575
~ t:intervalos,tamano,proporcion & 1\{?[,.]\}?96|1\{?[,.]\}?6[45]|2\{?[,.]\}?5[78]|1\{?[,.]\}?28|2\{?[,.]\}?33|confianza|z_
~~ confianza|significacion
# error-media | Error máximo de la media; amplitud del intervalo; margen de error | tamano
$ E=z_{\alpha/2}\,\frac{\sigma}{\sqrt n},\qquad \text{amplitud}=2E
= E=z*sigma/sqrt(n)
- E = error máximo ; z = valor crítico ; \sigma = desviación típica ; n = tamaño de la muestra
~ t:tamano,intervalos & error|amplitud|longitud|difer|precision & !proporcion
~~ \berror & confianza|muestra & media|medio|tipica & !proporcion
# tamano | Tamaño de la muestra para la media; tamano muestral; formula del tamano de la muestra | tamano
$ n\geq\left(\frac{z_{\alpha/2}\,\sigma}{E}\right)^2
= n=(z*sigma/E)^2
- n = tamaño de la muestra ; z = valor crítico ; \sigma = desviación típica ; E = error máximo
> Se redondea siempre hacia arriba.
~ t:tamano & tamano|n\s*\\ge|n\s*=|\\sqrt\s*\{?n & !e:proporcion
~~ tamano[^.]{0,60}(minimo|muestra|muestral)|cuant[oa]s[^.]{0,60}(muestra|como minimo) & confianza|error|amplitud & !proporcion
# ic-proporcion | Intervalo de confianza para la proporción; intervalo de la proporcion | proporcion
$ \left(\hat p-z_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}{n}},\ \ \hat p+z_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}{n}}\right)
- \hat p = proporción en la muestra ; n = tamaño de la muestra
~ t:proporcion & intervalo|\\pm|confianza
~~ confianza & proporcion|porcentaje|% de (la|los|las) & !tipica
# tamano-proporcion | Tamaño de la muestra para la proporción; error de la proporcion | proporcion
$ E=z_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}{n}},\qquad n\geq\frac{z_{\alpha/2}^2\,\hat p(1-\hat p)}{E^2}
= n=z^2*p*(1-p)/E^2
- n = tamaño de la muestra ; z = valor crítico ; p = proporción en la muestra ; E = error máximo
> Si no se sabe la proporción, se toma 0,5, que es el peor caso.
~ t:proporcion & tamano|error|amplitud|cuant[ao]s
~~ tamano & muestra & proporcion & confianza|error
`);
