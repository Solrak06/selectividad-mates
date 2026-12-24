/* Ejercicios de Dibujo Artístico. El formato, en js/ejercicios.js. */
EJER('dibujoartistico', String.raw`
# dibujar-examen
caso: Dibujas una botella. Cuando llegas a la base te das cuenta de que se sale del papel.
r: ¿Qué paso te has saltado? | El encaje | El sombreado => Va después: no cambia el tamaño. | El contorno => Lo has hecho, y demasiado pronto.
s: Antes de dibujar la botella, dibuja la caja donde cabe.
s: Marca el eje, el alto y el ancho.
s: Compara con el lápiz: ¿cuántas veces cabe el ancho en el alto?
s: Luego formas simples, contorno y sombra.
clave: Primero la caja, después la botella.
caza: Medir | Para medir con el lápiz, el brazo va ((estirado)). Se mide [[en centímetros => comparando partes => Importa la proporción, no el número.]]. El espacio negativo es ((el hueco entre las cosas)). El acento más oscuro se pone [[al principio => al final => Si no, ya no puedes subir más.]].

# linea-composicion
caso: Tienes una taza y la colocas justo en el centro del papel. Queda quieta y aburrida.
r: ¿Qué cambias? | La llevo a un tercio del papel | La hago más pequeña en el mismo sitio => Seguiría en el centro, y con más vacío. | Le pongo un marco alrededor => Refuerza el centro.
s: Divide el papel en tres por cada lado.
s: Pon la taza cerca de donde se cruzan las líneas.
s: El hueco del otro lado también compone: equilibra.
s: Una sombra larga puede llenar ese vacío.
clave: El centro para. Los tercios mueven.
caza: Una línea que respira | Una línea más gruesa parece ((más cerca o con más peso)). Una línea igual todo el rato queda [[viva => mecánica => Le falta presión que cambie.]]. La *Liebre* es de ((Durero)). En ella el pelo se hace [[con una mancha => pelo a pelo => Siguiendo la dirección del cuerpo.]].

# texturas-dibujo
caso: Tu vaso de cristal parece de plástico gris: lo has sombreado con un degradado suave.
r: ¿Qué necesita el cristal? | Contrastes bruscos y brillos muy blancos | Un degradado aún más suave por todas partes => Es lo que hace la porcelana mate. | Un rayado cruzado muy oscuro por toda la superficie => Taparía la transparencia.
s: El cristal refleja la luz sin repartirla.
s: Aparecen blancos puros junto a grises oscuros, con borde duro.
s: Se ve lo que hay detrás, deformado.
s: Los brillos se reservan o se sacan con la goma.
clave: El material se nota en cómo pasa de la luz a la sombra.
caza: Rayar | La trama cruzada oscurece ((sumando capas)). El rayado que da volumen [[va recto siempre => sigue la curva del objeto => Así se ve redondo.]]. Con punteado se oscurece ((juntando los puntos)). La goma [[solo corrige => también dibuja => Saca luces de una mancha.]].

# lapices-papeles
caso: Vas a hacer una sombra muy negra y blanda con carboncillo.
r: ¿Qué papel eliges? | Uno con grano | Uno satinado => El carboncillo resbala y no se agarra. | Uno de calco => Es liso y fino: no lo sujeta.
s: El carboncillo es polvo: necesita huecos donde quedarse.
s: El grano se los da.
s: La tinta y el lápiz duro prefieren papel liso.
s: Al acabar, fijador.
clave: Polvo, grano. Línea fina, liso.
caza: Letras | H quiere decir ((duro)) y B, blando. Un 4B es más [[claro => oscuro => Cuanto más B, más negro.]] que un 2B. Para encajar va bien ((un HB)). El grafito brilla [[menos => más => El carboncillo es mate.]] que el carboncillo.

# luz-color
caso: En tu esfera, la sombra propia llega negra hasta el borde. Parece una moneda.
r: ¿Qué falta? | La luz reflejada | La sombra proyectada => Está en la mesa: ayuda, pero no arregla el borde. | El punto de brillo => Está en el lado de la luz.
s: La mesa devuelve algo de luz a la esfera.
s: Por eso, junto al borde, la sombra se aclara un poco.
s: Nunca tanto como el medio tono.
s: Orden: luz, medio tono, sombra propia, luz reflejada, sombra proyectada.
clave: La sombra más oscura no está en el borde.
caza: Grises | Una escala tonal de ((cinco grises)) basta para empezar. La clave alta usa sobre todo tonos [[oscuros => claros => Los oscuros son la clave baja.]]. Si la lámpara baja, la sombra proyectada se hace ((más larga)). La sombra propia está [[en la mesa => en el objeto => En la mesa está la proyectada.]].

# color-ojo
caso: Pintas tres montañas del mismo verde. La del fondo parece pegada a la de delante.
r: ¿Cómo la alejas? | Más clara, azulada y con menos contraste | Más oscura, más verde y con el borde muy marcado => Eso la acerca. | Del mismo color, pero con muchos más detalles => Lo que tiene detalle parece cerca.
s: Entre tú y la montaña hay aire.
s: El aire aclara, enfría y borra detalles.
s: Es la perspectiva atmosférica.
s: Leonardo la explicó y la usó.
clave: Lo lejano se aclara, se enfría y se borra.
caza: Tres colores en uno | El color propio de un limón es el ((local)). El que le llega de la pared de al lado es el [[tonal => ambiental => El tonal cambia con la luz y la sombra.]]. La sombra de un objeto amarillo tira al ((violeta)), su complementario. Un gris sobre negro parece [[más oscuro => más claro => Contraste simultáneo.]]. Bridget Riley hace ((arte óptico)).

# figura-espacio
caso: Dibujas a una persona de pie de seis cabezas de alto. Parece un niño.
r num: ¿Cuántas cabezas suele medir un adulto? | 7,5 | cabezas
s: Un adulto mide unas siete cabezas y media.
s: Los niños tienen menos: la cabeza es grande para su cuerpo.
s: La mitad cae a la altura del pubis.
s: Es una guía: cada persona es distinta. Mide con el lápiz.
clave: Menos cabezas, más niño.
caza: El peso | Al apoyarse en una pierna, la cadera de ese lado ((sube)). Los hombros se inclinan [[hacia el mismo lado que => al revés que => Así se equilibra.]] la cadera. Se llama ((contrapposto)). El canon de Policleto es de siete cabezas y el de Lisipo, de [[seis => ocho => Figuras más esbeltas.]].

# retrato-escorzo
caso: Pones los ojos en la parte de arriba de la cabeza y la frente queda diminuta.
r: ¿A qué altura van los ojos? | A la mitad de la cabeza | A un tercio, contando desde arriba => Ahí está más o menos el nacimiento del pelo y la frente. | Justo debajo del pelo => Dejarías sin frente a la persona.
s: Mide desde la barbilla hasta lo alto del cráneo, con pelo incluido.
s: La mitad es la línea de los ojos.
s: Entre los dos ojos cabe otro ojo.
s: De ojos a barbilla, a media altura, la base de la nariz.
clave: Los ojos van más abajo de lo que crees.
caza: Dibujar lo que se ve | Un brazo que apunta hacia ti se dibuja ((más corto)). Eso se llama [[contrapposto => escorzo => El contrapposto es el peso en una pierna.]]. En el escorzo se dibuja lo que [[sabes => ves => Si dibujas lo que sabes, sale un brazo largo.]]. Egon Schiele usa una línea ((angulosa y tensa)). Käthe Kollwitz dibuja ((el dolor y el cuidado)).

# espacio-encuadre
caso: Dibujas una habitación vista de frente. La pared del fondo es un rectángulo.
r: ¿Cuántos puntos de fuga hay? | Uno | Dos => Sería una vista de esquina: oblicua. | Tres => Sería mirando muy desde arriba o muy desde abajo.
s: La pared del fondo está paralela al papel.
s: Las líneas de suelo y techo van a un solo punto.
s: Ese punto está en el horizonte, a la altura de tus ojos.
s: Si te sientas, el horizonte baja contigo.
clave: Pared de frente, un punto. Esquina de frente, dos.
caza: Desde dónde miras | Mirar desde arriba es ((picado)). El contrapicado hace que la figura parezca [[pequeña => poderosa => Pequeña la hace el picado.]]. Degas corta las figuras con el borde, como ((una fotografía)). El horizonte está a la altura [[del techo => de los ojos => Suba o baje quien mira.]].

# dibujo-historia
caso: Un dibujo de tinta tiene miles de trazos cortos que giran en el cielo y se tumban en el campo.
r: ¿De quién es? | Van Gogh | Durero => Sus líneas son finas y describen cada detalle. | Degas => Trabaja con pastel y encuadres cortados.
s: El trazo se ve y tiene dirección.
s: Cada cosa tiene su manera: puntos, comas, remolinos.
s: Dibujaba con caña y tinta.
s: El trazo no copia el campo: transmite su fuerza.
clave: Cuando el trazo es el protagonista, Van Gogh.
caza: Para qué sirve dibujar | Durero dibuja para ((estudiar la naturaleza)). *Los desastres de la guerra* son ((grabados de Goya)). Goya con ellos [[celebra la victoria => denuncia la violencia => De todos los bandos.]]. Degas busca [[la pose perfecta => el instante => Bailarinas que se rascan o esperan.]].

# dibujo-abstracto
caso: Tienes que abstraer un árbol en tres pasos.
r: ¿Cuál es el orden? | Copiar, simplificar, quedarse con el ritmo | Quedarse con el ritmo, simplificar, copiar => Es el camino contrario: de la idea al objeto. | Copiar, añadir detalles, colorear => Eso lo hace más real, no más abstracto.
s: Primero, el árbol como lo ves.
s: Segundo, fuera hojas y corteza: solo ramas principales.
s: Tercero, solo líneas y huecos: el ritmo.
s: Es lo que hizo Mondrian entre 1908 y 1913.
clave: Abstraer es quitar hasta que quede lo que importa.
caza: Línea y aire | «Llevar una línea de paseo» es una idea de ((Paul Klee)). Klee enseñó en [[la Academia de París => la Bauhaus => En Alemania.]]. Calder dibuja con ((alambre)). Gego hace [[grabados en madera => redes de alambre en el espacio => Dibujo que se rodea.]].

# boceto-final
caso: Tienes delante una botella, una tela y una manzana. Empiezas directamente el dibujo grande.
r: ¿Qué te conviene hacer antes? | Dos o tres miniaturas para comparar | Un dibujo grande de prueba con todo el detalle => Gastarías casi todo el tiempo. | Sombrear la tela para calentar la mano => Aún no sabes dónde irá.
s: Una miniatura se hace en un minuto.
s: Prueba tres encuadres: entero, cortado, por planos.
s: Elige y haz el boceto con masas.
s: Después el encaje grande: ya sabes dónde va todo.
clave: Decide en pequeño y ejecuta en grande.
caza: Leer el modelo | Lo primero es mirar ((de dónde viene la luz)). El dibujo analítico busca [[expresar una emoción => describir con exactitud => La emoción es del interpretado.]]. En el interpretado hace falta ((una decisión)). Los acentos oscuros van [[al empezar => al acabar => Junto con las últimas luces.]].

# interpretar-modelo
caso: Te piden interpretar una botella «a la manera cubista».
r: ¿Qué haces? | Juntar en un dibujo varios puntos de vista | Pintarla con colores que no son los suyos => Eso es fauvismo. | Repetirla cuatro veces en colores planos => Eso es pop.
s: El cubismo rodea el objeto.
s: El cuerpo se ve de frente y la boca, desde arriba, como un círculo.
s: Los planos se cortan con rectas.
s: Colores apagados: ocres y grises.
clave: Varias miradas a la vez.
caza: Cuatro reglas | La línea quebrada y tensa es ((expresionista)). El color arbitrario es [[cubista => fauvista => Una cara verde de Matisse.]]. La repetición plana es ((pop)). Para aplanar el espacio, lo que está lejos se pone [[más pequeño => más arriba => Sin cambiar de tamaño.]].
`);
