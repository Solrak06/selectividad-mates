/* Ejercicios de Dibujo Técnico aplicado a las Artes. El formato, en js/ejercicios.js. */
EJER('dibujoaplicado', String.raw`
# aplicado
caso: Tienes que redondear la esquina de una mesa con un arco de radio 5 cm. La esquina es de 90°.
r: ¿Dónde están los puntos de tangencia? | A 5 cm de la esquina, en cada borde | En la propia esquina de la mesa => La esquina desaparece: se corta. | Donde el arco cruza la bisectriz => Ahí el arco no toca ningún borde.
s: El centro está a 5 cm de los dos bordes: es el radio.
s: Traza una paralela a cada borde a 5 cm: se cortan en el centro.
s: Desde el centro, perpendicular a cada borde: cae a 5 cm de la esquina, y ahí empieza y acaba el arco.
s: En esos puntos el radio y el borde forman 90°.
clave: Primero el centro, después los puntos de tangencia y al final el arco.
caza: Tocar sin cortar | Una recta tangente toca a la circunferencia en ((un punto)). El radio en ese punto es [[paralelo => perpendicular => Siempre 90°.]] a la tangente. En un enlace suave, las dos curvas comparten ((la tangente)). El centro de un arco que toca dos rectas está en [[la mediatriz => la bisectriz => Equidista de las dos rectas.]].

# ovalo-espiral
caso: Un lavabo parece una elipse, pero su plano está hecho con cuatro arcos de compás.
r: ¿Qué curva es? | Un óvalo | Una elipse => Su curvatura cambia en cada punto: no se hace con arcos. | Un ovoide => Solo tiene un eje de simetría: es un huevo.
s: Cuatro arcos de dos radios distintos.
s: Dos ejes de simetría.
s: Los centros de los arcos que se unen y el punto de unión están alineados.
s: Es más fácil de fabricar que una elipse.
clave: Arcos de circunferencia, óvalo. Dos focos, elipse.
caza: Espirales y vistas | En la espiral de dos centros, el compás se clava ((alternando los dos centros)). El radio crece en cada media vuelta [[la mitad de => lo mismo que => Al cambiar de centro sumas esa distancia.]] la distancia entre centros. Un mueble en perspectiva sirve ((para imaginarlo)). Las vistas sirven [[para decorar => para fabricarlo => Llevan las medidas reales.]].

# trazado-examen
caso: Un arco de radio 10 mm enlaza por fuera una circunferencia de radio 12 mm con una recta.
r num: ¿A qué distancia del centro de la circunferencia está el centro del arco? | 22 | mm
s: Por fuera, los radios se suman: $12 + 10 = 22$.
s: El centro del arco está a su propio radio de la recta: 10.
s: Traza una paralela a 10 mm y un arco de radio 22: donde se cortan está el centro.
s: Une centros: el punto de tangencia está en esa línea.
clave: Por fuera, suma. Por dentro, resta.
gen: tangentes-distancia
caza: Antes del compás | Primero se dibujan ((los ejes de simetría)). Los centros de los enlaces [[se dan siempre => hay que hallarlos => Casi nunca vienen en el enunciado.]]. El ovoide tiene [[dos ejes => un eje => Con dos sería un óvalo.]] de simetría. Los puntos de tangencia ((se marcan)) antes de pasar a limpio.

# poligonos-escala
caso: Dibujas con compás un hexágono regular de 4 cm de lado, pero a escala 3:2.
r num: ¿Qué radio pones en el compás? | 6 | cm
s: En el hexágono, el lado es igual al radio.
s: Con ese radio llevas seis arcos sobre la circunferencia y vuelves al principio.
s: Escala 3:2: multiplica por $\frac32$. $4 \cdot 1{,}5 = 6$ cm.
s: Uniendo vértices alternos sale un triángulo equilátero.
clave: Hexágono: el mismo compás, seis veces.
gen: escala-dibujo
vf: Lo que se entrega
+ Las líneas de construcción se dejan, finas => Enseñan cómo lo has hecho.
- Todas las líneas llevan el mismo grosor => El resultado va más grueso que la construcción.
- Para ampliar con Tales hace falta medir cada lado => Basta la razón y trazar paralelas.

# modulos
caso: Quieres embaldosar un suelo con una sola pieza regular, sin huecos.
r: ¿Cuál no sirve? | El pentágono regular | El hexágono regular => Su ángulo es 120°, y tres suman 360°. | El triángulo equilátero => Su ángulo es 60°, y seis suman 360°.
s: Alrededor de un punto los ángulos tienen que sumar 360°.
s: Pentágono: $\frac{(5-2)\cdot 180}{5} = 108$.
s: $360 : 108$ no es un número entero: quedan huecos.
s: Cuadrado: 90°, cuatro. Triángulo: 60°, seis. Hexágono: 120°, tres.
clave: Divide 360 entre el ángulo: si no es entero, no encaja.
caza: Repetir | Mover la pieza sin girarla es ((traslación)). Volverla sobre una recta, como en un espejo, es ((simetría axial)). Trasladar y reflejar a la vez es [[un giro => un deslizamiento => Como las huellas al andar.]]. En las piezas de Escher, lo que quitas de un lado [[lo tiras => lo pones en otro => Así el área no cambia.]].

# red-modular
caso: El hueso de la Alhambra sale de un cuadrado: cortas un trozo de dos lados y lo pegas en los otros dos.
r: ¿Qué área tiene el hueso? | La misma que el cuadrado | Menor que la del cuadrado => Lo que cortas no se tira: se pega. | Mayor que la del cuadrado => No añades nada nuevo.
s: Cada trozo cortado se gira y se coloca en otro lado.
s: No sobra ni falta superficie.
s: Por eso los huesos encajan sin huecos.
s: Dos posiciones giradas 90° llenan el plano.
clave: Cortar y pegar cambia la forma, no el área.
caza: Redes e ilusiones | Una red modular necesita una pieza y ((una regla de movimiento)). El triángulo de Penrose [[se puede construir en madera => no puede existir entero => Cada esquina es posible, pero no las tres juntas.]]. El arte de los efectos ópticos es el ((op art)). Un cuarto de círculo en cada azulejo permite hacer [[una sola figura => muchos dibujos => Según cómo los gires.]].

# espacio-luces
caso: Tienes que enseñar a una clienta cómo se sentirá al entrar en su salón.
r: ¿Qué perspectiva eliges? | Cónica | Isométrica => Enseña medidas, pero nadie ve así. | Vistas diédricas => Son para quien lo fabrica.
s: La cónica imita lo que ve un ojo: lo lejano se hace pequeño.
s: La línea del horizonte se pone a la altura de sus ojos.
s: Para fabricar el mueble, en cambio, isométrica o vistas.
s: La elección depende de para quién dibujas.
clave: Para medir, isométrica. Para entrar, cónica.
caza: Líneas y círculos | En isométrica los tres ejes forman ((120°)). En caballera, la cara frontal se ve [[deformada => en verdadera magnitud => Se deforma la profundidad.]]. El horizonte está a la altura de ((los ojos)). Un círculo en isométrica se dibuja como [[un círculo => un óvalo => Dentro de un rombo.]].

# poliedros-sombras
caso: En cada vértice de un poliedro regular se juntan tres pentágonos.
r: ¿Cuál es? | El dodecaedro | El icosaedro => Tiene triángulos, y en cada vértice se juntan cinco. | El cubo => Tiene cuadrados.
s: Tres pentágonos: $3 \cdot 108 = 324$, menos de 360: se puede plegar.
s: Con cuatro pasaría de 360: imposible.
s: *Dodeca* es doce en griego: doce caras.
s: Solo hay cinco: tetraedro, cubo, octaedro, dodecaedro e icosaedro.
clave: En un vértice hacen falta tres caras y menos de 360°.
caza: Cúpulas y sombras | Las cúpulas geodésicas son de ((Buckminster Fuller)). Salen de dividir ((un icosaedro)). Los rayos del sol se dibujan [[abiertos en abanico => paralelos => Está tan lejos que llegan así.]]. Los de una bombilla salen ((de un punto)). La sombra llega hasta donde el rayo toca [[el objeto => el suelo o la pared => Ahí acaba.]].

# conica-sombra
caso: Un poste de 3 m está en el fondo del dibujo. En el papel mide menos que otro igual que está delante.
r: ¿Dónde se mide su altura real? | En la línea de tierra, y se lleva hacia el punto de fuga | Directamente en el sitio donde está el poste => Ahí ya está reducida: no se puede medir con la regla. | En la línea del horizonte, contando hacia abajo => El horizonte marca la altura de los ojos, no la de las cosas.
s: Las alturas solo están en verdadera magnitud en el plano del cuadro.
s: Marca ahí los 3 m.
s: Une ese punto con la fuga.
s: Sube desde la base del poste hasta esa línea.
clave: Se mide delante y se lleva hacia el fondo.
caza: Líneas de partida | La línea de horizonte marca ((la altura de los ojos)). La cónica frontal tiene [[dos puntos de fuga => un punto de fuga => Dos son en la oblicua.]]. En la oblicua los dos están sobre ((el horizonte)). La sombra necesita dos rectas: la dirección en el suelo y [[el borde del papel => el rayo de luz => Donde se cortan está la punta.]].

# iso-vistas
caso: Una pieza cabe en una caja de 3 × 3 × 3 cubos. Le faltan los tres cubos de la arista superior de delante.
r num: ¿Cuántos cubos tiene? | 24 | cubos
s: Caja entera: $3 \cdot 3 \cdot 3 = 27$.
s: Quitas una fila de tres: $27 - 3 = 24$.
s: En el alzado, visto de frente, no se nota el hueco: solo aparece una línea.
s: En el perfil sí se ve el escalón.
clave: Empieza por la caja entera y resta.
caza: Colocar las vistas | En el sistema europeo la planta va ((debajo del alzado)). El perfil izquierdo va [[a la izquierda => a la derecha => Miras desde la izquierda y dibujas al otro lado.]] del alzado. Lo que no se ve se dibuja ((a trazos)). Una medida se acota [[en todas las vistas => una sola vez => Repetir confunde.]].

# proyecto-aplicado
caso: Un tarro tiene paredes gruesas y un hueco dentro que no se ve desde fuera.
r: ¿Cómo lo enseñas con claridad? | Con un corte | Con más cotas => Dirían cuánto, pero no cómo es. | Con otra vista desde fuera => Por fuera se sigue viendo liso.
s: Imagina que un plano parte el tarro.
s: Quitas la mitad de delante y dibujas lo que queda.
s: El material cortado se raya con líneas finas a 45°.
s: El hueco se deja en blanco.
clave: Rayado, material. Blanco, hueco.
caza: Medidas que mandan | La cota indica la medida ((real)), [[a la escala del dibujo => sea cual sea la escala => El número no se reduce.]]. Un cilindro necesita ((dos vistas)) como mucho. Se dibujan [[siempre seis vistas => solo las necesarias => Las justas para que no haya dudas.]]. El alzado se ve ((de frente)).

# escala-formatos
caso: Un cartel mide 60 cm de alto. Lo dibujas a escala 1:4.
r num: ¿Cuánto mide en el papel? | 15 | cm
s: 1:4 quiere decir que cada centímetro del papel son cuatro reales.
s: Al ser una reducción, el papel mide menos: divide.
s: $60 : 4 = 15$ cm.
clave: Reducir, divide. Ampliar, multiplica.
caso: Has dibujado un logotipo para una tarjeta y ahora lo piden para una valla de seis metros.
r: ¿Qué formato te salva? | Vectorial | Mapa de bits pequeño => Al ampliar se ven los cuadros. | Fotografía del dibujo => También es un mapa de bits.
s: Vectorial: guarda puntos y curvas, no píxeles.
s: Se recalcula a cualquier tamaño sin perder.
clave: Para ampliar, vectorial. Para fotos, mapa de bits.
gen: escala-dibujo
vf: Escala y formatos
+ 1:2 es una reducción => El dibujo mide la mitad que el objeto.
- 5:1 es una reducción => Es una ampliación: cinco veces mayor.
- Un archivo para imprimir en 3D puede ser una foto => Hace falta un volumen cerrado.
`);
