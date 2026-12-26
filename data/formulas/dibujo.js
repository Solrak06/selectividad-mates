/* Formulario de Dibujo Técnico. El formato está en la cabecera de js/formulas.js. */
FORMULAS('dibujo', String.raw`
## Geometría plana
# potencia | Potencia de un punto; potencia de un punto respecto de una circunferencia; formula de la potencia de un punto | potencia
$ PA\cdot PB=PT^2=d^2-r^2
= p=d^2-r^2
- p = potencia [mm²] ; d = distancia del punto al centro [mm] ; r = radio [mm]
> Positiva fuera, 0 en la circunferencia y negativa dentro. T es el punto de tangencia.
~ potencia
# media | Media proporcional; teorema de la altura; teorema del cateto | potencia
$ h^2=m\,n,\qquad b^2=m\,a
= h=sqrt(m*n)
- h = altura sobre la hipotenusa [mm] ; m = un trozo de la hipotenusa [mm] ; n = el otro trozo [mm]
~ media proporcional|altura|cateto
# aurea | Número áureo; segmento aureo; proporcion aurea | potencia
$ \varphi=\frac{1+\sqrt5}{2}\approx1{,}618
= L=1.618034*s
- L = segmento entero [mm] ; s = su parte áurea [mm]
~ aure
# arco-capaz | Arco capaz; angulo central e inscrito | tangencias
$ \text{central}=2\cdot\text{inscrito}
= c=2*i
- c = ángulo central [°] ; i = ángulo inscrito [°]
> El arco capaz de 90° es la semicircunferencia.
~ arco capaz|inscrito|angulo
# tangencia | Distancia entre centros en una tangencia; condicion de tangencia entre circunferencias | tangencias
$ \text{por fuera: }d=R+r,\qquad \text{por dentro: }d=R-r
= d=R+r
- d = distancia entre centros [mm] ; R = radio mayor [mm] ; r = radio menor [mm]
> El centro y los dos puntos de tangencia van siempre en línea recta.
~ tangen|enlace
# poligono | Ángulos de un polígono regular; angulo central de un poligono; angulo interior de un poligono | tangencias
$ \text{central}=\frac{360°}{n},\qquad \text{interior}=180°-\frac{360°}{n}
= i=180-360/n
- i = ángulo interior [°] ; n = número de lados
~ poligono|hexagono|pentagono
## Cónicas
# elipse | Elipse; formula de la elipse; relacion entre a b y c en la elipse; semiejes y focal | conicas
$ PF+PF'=2a,\qquad a^2=b^2+c^2
= a^2=b^2+c^2
- a = mitad del eje mayor [mm] ; b = mitad del eje menor [mm] ; c = mitad de la distancia focal [mm]
> Desde un extremo del eje menor, con radio $a$, se cortan los focos en el eje mayor.
~ elipse
# hiperbola | Hipérbola; formula de la hiperbola; relacion entre a b y c en la hiperbola | hiperbola-parabola
$ |PF-PF'|=2a,\qquad c^2=a^2+b^2
= c^2=a^2+b^2
- c = mitad de la distancia focal [mm] ; a = mitad del eje real [mm] ; b = mitad del eje imaginario [mm]
~ hiperbola
# parabola | Parábola; formula de la parabola; foco y directriz | hiperbola-parabola
$ PF=\text{distancia de }P\text{ a la directriz}
> El vértice está a mitad de camino entre el foco y la directriz.
~ parabola
# excentricidad | Excentricidad de una cónica | conicas
$ e=\frac ca:\quad \text{elipse }\lt1,\ \text{parábola }=1,\ \text{hipérbola }\gt1
= e=c/a
- e = excentricidad ; c = mitad de la distancia focal [mm] ; a = mitad del eje mayor o real [mm]
~ excentricidad
## Transformaciones
# homotecia | Homotecia; razon de homotecia | casos-limite
$ OA'=k\cdot OA
= B=k*A
- B = distancia del centro al punto transformado [mm] ; k = razón ; A = distancia del centro al punto [mm]
> Las áreas se multiplican por $k^2$. Con $k$ negativa, queda al otro lado del centro.
~ homotecia|semejanza
# inversion | Inversión; razon de inversion | potencia
$ OA\cdot OA'=k
= A*B=k
- A = distancia del centro al punto [mm] ; B = distancia del centro a su inverso [mm] ; k = razón de inversión [mm²]
~ inversion
# afinidad | Razón de afinidad; afinidad | afinidad
$ k=\frac{\text{distancia de }A'\text{ al eje}}{\text{distancia de }A\text{ al eje}}
~ afinidad
## Medir en el espacio
# verdadera-magnitud | Verdadera magnitud de un segmento; longitud real de un segmento en diedrico; triangulo de verdadera magnitud | medir-diedrico
$ L=\sqrt{h^2+\Delta z^2}
= L=sqrt(h^2+z^2)
- L = longitud real [mm] ; h = longitud de la proyección horizontal [mm] ; z = diferencia de cota entre los extremos [mm]
~ verdadera magnitud|longitud real
# isometrico | Coeficiente de reducción isométrico; reduccion isometrica | axonometrico
$ 0{,}816=\sqrt{\tfrac23}
= P=0.8165*R
- P = medida en el papel [mm] ; R = medida real [mm]
> Si el enunciado dice «sin coeficiente», se dibuja la medida tal cual.
~ isometric|reduccion|coeficiente
# caballera | Coeficiente de reducción de la caballera; perspectiva caballera reduccion | axonometrico
$ y_{\text{papel}}=\mu\,y,\qquad \mu=\tfrac12,\ \tfrac23\ \text{o}\ \tfrac34
> Solo se reduce el eje que se aleja; los otros dos van a su medida.
~ caballera
# euler | Fórmula de Euler; caras vertices y aristas | solidos
$ C+V=A+2
= C+V=A+2
- C = caras ; V = vértices ; A = aristas
~ euler|poliedro|aristas
# poliedros | Poliedros regulares; tabla de los poliedros regulares | solidos
$ \begin{array}{lccc}&C&V&A\\\text{tetraedro}&4&4&6\\\text{cubo}&6&8&12\\\text{octaedro}&8&6&12\\\text{dodecaedro}&12&20&30\\\text{icosaedro}&20&12&30\end{array}
~ poliedro|tetraedro|octaedro|icosaedro|dodecaedro
# tetraedro | Altura del tetraedro; medidas del tetraedro y del octaedro | solidos
$ h=a\sqrt{\tfrac23},\qquad \text{diagonal del octaedro}=a\sqrt2,\qquad \text{diagonal del cubo}=a\sqrt3
= h=a*sqrt(2/3)
- h = altura del tetraedro [mm] ; a = arista [mm]
~ tetraedro|octaedro|cubo
# cono | Desarrollo del cono; angulo del desarrollo de un cono | desarrollos
$ \alpha=\frac{360°\cdot r}{g}
= alpha=360*r/g
- \alpha = ángulo del sector [°] ; r = radio de la base [mm] ; g = generatriz [mm]
> $g=\sqrt{r^2+h^2}$, con $h$ la altura.
~ cono|desarrollo
# cilindro | Desarrollo del cilindro | desarrollos
$ \text{largo}=2\pi r
= L=2*pi*r
- L = largo del rectángulo [mm] ; r = radio [mm]
~ cilindro|desarrollo
## Acotados y escalas
# pendiente | Pendiente e intervalo; intervalo de una recta; pendiente en planos acotados; modulo de una recta | acotados
$ p=\frac hd,\qquad i=\frac1p
= p=h/d
- p = pendiente ; h = diferencia de cota [m] ; d = distancia en horizontal [m]
> Si la pendiente es 2/3, el intervalo es 3/2: a cada unidad de cota, 1,5 en horizontal.
~ pendiente|intervalo|acotad|talud
# escala | Escala; formula de la escala; escala de un dibujo | acotar
$ E=\frac{\text{dibujo}}{\text{realidad}}
= E=D/R
- E = escala ; D = medida en el dibujo [mm] ; R = medida real [mm]
> 1:2 reduce, 2:1 amplía.
~ escala
# escala-grafica | Escala intermedia; pasar de una escala a otra; escala volante | acotar
$ \text{medida nueva}=\text{medida vieja}\cdot\frac{E_2}{E_1}
= N=V*F/E
- N = medida en la escala nueva [mm] ; V = medida en la vieja [mm] ; F = escala nueva ; E = escala vieja
~ escala
# formatos | Formatos de papel; tamaños a4 a3; medidas de los formatos a | normalizacion
$ \text{A0}=841\times1189,\quad \text{A3}=297\times420,\quad \text{A4}=210\times297\ \text{mm}
> Cada uno es la mitad del anterior, y sus lados están en proporción $1:\sqrt2$.
~ formato|a[34]\b
`);
