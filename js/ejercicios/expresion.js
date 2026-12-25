/* Ejercicios de Técnicas de Expresión Gráfico-Plástica. El formato, en js/ejercicios.js. */
EJER('expresion', String.raw`
# tecnicas
caso: Mezclas polvo azul con goma arábiga y lo diluyes en agua.
r: ¿Qué has fabricado? | Acuarela | Óleo => Llevaría aceite de linaza. | Acrílico => Llevaría una resina.
s: Pigmento: el polvo azul, el color.
s: Aglutinante: la goma arábiga, lo que lo pega al papel.
s: Disolvente: el agua, que lo hace fluido y se evapora.
s: El mismo azul con aceite sería óleo.
clave: El pigmento da el color. El aglutinante da el nombre.
caza: Tres piezas | El aglutinante del óleo es ((el aceite)). El del temple clásico es [[la cera => la yema de huevo => La cera es de la encáustica.]]. El acrílico seca ((en minutos)). El óleo seca porque [[se evapora el aceite => el aceite se endurece con el aire => Se oxida, no se evapora.]]. El *gouache* es ((opaco)).

# elegir-tecnica
caso: En acuarela quieres que una nube quede blanca y brillante.
r: ¿Cómo lo haces? | Dejando el papel sin pintar | Pintándola encima de blanco => La acuarela es transparente: no taparía. | Pintando la nube y borrando => La acuarela tiñe el papel.
s: En acuarela la luz es el papel.
s: Se trabaja de claro a oscuro.
s: Lo blanco se reserva desde el principio.
s: Puedes proteger la zona con goma de enmascarar.
clave: En acuarela el blanco no se pinta: se guarda.
caza: Graso sobre magro | En el óleo, las primeras capas llevan ((menos aceite)). Si pones graso debajo, la capa de arriba [[brilla más => se cuartea => La de abajo tarda más en secar y se mueve.]]. La imprimación [[da color => prepara el soporte => Evita que se beba la pintura.]]. El soporte es ((donde se pinta)).

# pigmentos-soportes
caso: Un lienzo se comba y pide volver a tensarse. ¿Qué pieza lo sujeta por detrás?
r: ¿Cómo se llama? | Bastidor | Caballete => Sujeta el cuadro mientras se pinta. | Marco => Va por delante y al final.
s: El lienzo es la tela.
s: El bastidor es el armazón de madera donde se clava.
s: Lleva cuñas en las esquinas para tensarlo.
s: Encima va la imprimación.
clave: Bastidor detrás, caballete debajo, marco delante.
caza: De qué está hecho | El ocre es un pigmento ((inorgánico)). El carmín de cochinilla es [[inorgánico => orgánico => Viene de un insecto.]]. El aceite de linaza es del ((óleo)). El gramaje mide [[el tamaño => el peso por metro cuadrado => Un papel de 300 g se ondula menos.]] del papel.

# dibujo-tecnicas
caso: Vas a encajar un retrato y no quieres dejar marcas que luego no se borren.
r: ¿Qué lápiz usas? | Un HB, con poca presión | Un 6B, apretando => Mancha mucho y cuesta borrarlo. | Un 6H, apretando => Es claro, pero hunde el papel y deja surco.
s: H es duro y claro: raya el papel si aprietas.
s: B es blando y oscuro: para sombras.
s: HB está en medio: para encajar.
s: La presión importa tanto como la letra.
clave: Encaja en medio y oscurece con los B.
caza: Barras secas | La sanguina es ((rojiza)). El carboncillo se fija con [[agua => fijador => El agua lo arrastraría.]]. El difumino sirve para ((fundir los tonos)). Seurat dibujaba con lápiz [[de color => conté => Sobre papel rugoso, casi sin líneas.]]. El pastel es ((pigmento con muy poco aglutinante)).

# tinta-cera
caso: Dibujas estrellas con cera blanca y luego pasas acuarela azul por encima.
r: ¿Qué ocurre? | Las estrellas quedan blancas | El azul cubre las estrellas => La cera repele el agua. | La cera se disuelve => El agua no disuelve la cera.
s: La cera es grasa y la acuarela es agua.
s: Se rechazan: el azul resbala.
s: Has hecho una reserva.
s: Es el mismo principio de la litografía.
clave: Agua y grasa no se mezclan: úsalo a tu favor.
caza: Sin marcha atrás | La plumilla hace la línea más gruesa ((al apretar)). La aguada es tinta ((diluida en agua)). Sobre papel gris, la barra blanca sirve para [[las sombras => las luces => El gris del papel ya es el medio tono.]]. Un error con tinta [[se borra => se integra => No hay vuelta atrás.]].

# palabras-dibujo
caso: Pones un papel encima de una moneda y frotas con un lápiz.
r: ¿Cómo se llama? | *Frottage* | Esgrafiado => Es rascar una capa para que salga la de abajo. | *Collage* => Es pegar trozos.
s: *Frotter* es frotar en francés.
s: El relieve de abajo sale en el papel.
s: Lo usó Max Ernst con tablas de madera.
s: Es una textura visual sacada de una táctil.
clave: Frotas, *frottage*. Rascas, esgrafiado.
caza: Rayas y agua | Rayado son líneas ((en una dirección)). Trama es [[una mancha => líneas que se cruzan => Cuantas más capas, más oscuro.]]. La goma de enmascarar ((protege el blanco)). Los lápices acuarelables se funden con [[aguarrás => agua => De ahí el nombre.]]. Una textura que se puede tocar es ((táctil)).

# pintura-tecnicas
caso: En una pared se ven las juntas de trozos que se pintaron en días distintos.
r: ¿Qué técnica es? | Fresco | Temple sobre tabla => Se puede pintar por partes sin dejar juntas. | Encáustica => Usa cera caliente, sin yeso húmedo.
s: En el fresco se pinta sobre cal húmeda.
s: Al secar, la cal atrapa el pigmento: queda dentro de la pared.
s: Solo da tiempo a pintar un trozo al día: una jornada.
s: Por eso se ven las juntas.
clave: Cada junta, un día de trabajo.
caza: Yema y cera | En el fresco, un error [[se retoca al día siguiente => obliga a picar y repetir => El retoque en seco dura menos.]]. El techo de la Sixtina es ((un fresco)). El temple al huevo seca ((muy rápido)). Los retratos de El Fayum son [[acuarelas => encáusticas => Y también temple, en Egipto romano.]].

# oleo
caso: En un cuadro de Van Eyck el rojo de un manto parece iluminado desde dentro.
r: ¿Cómo se consigue? | Con capas finas y transparentes | Con una capa muy gruesa => Eso es empaste, y refleja en la superficie. | Con rojo mezclado con blanco => Daría rosa y mate.
s: Se llama veladura.
s: La luz atraviesa las capas, llega al fondo claro y vuelve.
s: Cada capa espera a que la anterior esté seca.
s: Por eso un cuadro llevaba meses.
clave: Veladura, luz de dentro. Empaste, relieve de fuera.
caza: Capas | El empaste deja [[la superficie lisa => la huella del pincel => Mira a Van Gogh.]]. Pintar *alla prima* es ((acabar en una sesión)). Se empieza por capas ((magras)) y se acaba con [[acuarela => capas más grasas => Graso sobre magro.]]. El barniz va ((al final)).

# grabado
caso: Quieres imprimir la palabra AMOR con un sello de linóleo.
r: ¿Cómo la tallas? | Al revés, como en un espejo | Del derecho, igual que se lee => Saldría invertida al estampar. | Boca abajo, sin invertirla => Girar el sello no lo arregla: seguiría al revés.
s: La plancha toca el papel cara a cara.
s: Todo sale invertido.
s: Hay que dejar las letras en relieve y vaciar el resto.
s: La tinta va en lo que sobresale.
clave: En relieve entinta lo alto y sale del revés.
caza: Como un sello | La xilografía se talla en ((madera)). El linograbado se talla en [[metal => linóleo => Más blando que la madera.]]. El *Rinoceronte* de Durero es ((una xilografía)). Durero [[lo dibujó del natural => nunca vio al animal => Trabajó con una descripción y un dibujo ajeno.]].

# hueco
caso: Una artista cubre una plancha con barniz, dibuja con una punta y mete la plancha en ácido.
r: ¿Qué técnica es? | Aguafuerte | Punta seca => Rayas el metal directamente, sin ácido. | Buril => También es directo: corta el metal con la mano.
s: El barniz protege el metal.
s: Donde la punta lo quita, el ácido muerde.
s: Cuanto más tiempo, más honda la línea y más negra.
s: Después se limpia, se entinta, y la tinta se queda en los surcos.
clave: Si muerde el ácido, técnica indirecta.
caza: La tinta se esconde | En el hueco, la tinta queda ((dentro de los surcos)). Para sacarla hace falta ((un tórculo)). La aguatinta da [[líneas finas => manchas de gris => Con resina que deja puntos diminutos.]]. Goya une aguafuerte y ((aguatinta)). El papel se usa [[seco => húmedo => Así entra en los surcos.]].

# plano-tamiz
caso: En el margen de una estampa pone *7/50*.
r: ¿Qué quiere decir? | Es la séptima de cincuenta copias | Quedan siete copias de cincuenta => No es un inventario. | Se hizo el 7 de un mes de 1950 => La fecha va aparte.
s: El segundo número es la tirada total: 50.
s: El primero, el orden de esta copia.
s: Todas son originales: obra original múltiple.
s: *P. A.* es prueba de artista: fuera de la numeración.
clave: Número de copia partido por tirada.
caza: Agua, grasa y malla | La litografía funciona porque ((el agua y la grasa se rechazan)). Se dibuja sobre [[cobre => piedra => O una plancha preparada.]]. En la serigrafía la tinta pasa ((por una malla)). Las Marilyn de Warhol son ((serigrafías)). Un monotipo da [[cien copias iguales => una sola copia buena => *Mono* es uno.]].

# taller
caso: Has terminado de pintar al óleo y te sobra aguarrás sucio en un bote.
r: ¿Qué haces con él? | Lo cierro y lo llevo al punto limpio | Lo tiro por el fregadero con mucha agua => Contamina y es inflamable. | Lo dejo abierto para que se evapore solo => Respirarías los vapores.
s: Es inflamable y tóxico.
s: Bote cerrado, con etiqueta.
s: Punto limpio.
s: Los trapos con aceite pueden arder solos: extiéndelos o guárdalos en un bote metálico cerrado.
clave: Ventila, cierra y lleva al punto limpio.
caza: Que dure | La luz directa ((apaga los colores)). La humedad ondula el papel y trae ((hongos)). Un papel sin ácido [[amarillea antes => dura más => Lo que lo pone amarillo es la acidez.]]. El paspartú separa la obra [[del marco => del cristal => Así no se pega ni se condensa.]].

# memoria-derechos
caso: Haces un cuadro que copia la composición de *Las meninas* con tus amigos y lo dices en la memoria.
r: ¿Es correcto? | Sí: es una cita declarada | No: toda copia es un robo => Reinterpretar con aviso es una tradición. | Sí, aunque no lo dijera => Callarlo sería engañar.
s: La obra de Velázquez es de dominio público.
s: Cambias personas y sentido: hay aportación.
s: Dices de dónde viene.
s: Picasso partió de ella para una serie de 58 cuadros.
clave: La diferencia entre citar y copiar es decirlo.
caza: Lo tuyo es tuyo | Que pongan tu nombre es un derecho ((moral)). Cobrar por reproducir tu obra es un derecho [[moral => de explotación => Se puede vender.]]. Los derechos morales [[se venden => no se pueden vender => Siguen siendo tuyos siempre.]]. En la memoria se explica ((la idea y el proceso)).

# serie-examen
caso: Tu serie: una silla en técnica húmeda, una ventana en seca y un perro en mixta. Colores distintos y tamaños distintos.
r: ¿Qué le falta para ser una serie? | Algo que se repita | Un cuarto dibujo => Con tres basta si hay hilo. | Más color => El color no une si no se repite.
s: Una serie necesita algo que permanezca y algo que cambie.
s: Mantén el motivo: la misma silla.
s: Cambia una cosa: la hora del día.
s: Ahora la técnica tiene sentido: húmeda para el amanecer, seca para el mediodía, mixta para la noche.
clave: Uno permanece, otro cambia.
caza: Una hora | Se empieza por lo que ((tiene que secar)). El boceto se hace con [[detalles => masas => Rectángulos y manchas, nada más.]]. La técnica húmeda va bien para ((fundir)). La seca va bien para ((el detalle)). La mixta es [[una técnica cualquiera => la que necesita las dos => Que se note para qué está cada una.]].

# justificar-explicar
caso: Escribes: *«He usado azul en el fondo y rojo en la figura».*
r: ¿Qué falta? | Para qué lo has hecho | Qué marca de pintura es => No importa para el sentido. | Qué tamaño tiene el papel => Es un dato, no una razón.
s: Eso describe: cualquiera lo ve.
s: Justificar es dar el motivo.
s: *«El azul frío aleja el fondo y el rojo empuja la figura hacia delante, porque quería que pareciera sola».*
s: Decisión, efecto e idea en una frase.
clave: Si cualquiera puede verlo, aún no has justificado.
caza: Explicar una técnica | Se dice qué es, cómo se hace, ((qué efecto da)) y ((un ejemplo)). Una definición empieza por [[el ejemplo => la clase => «Es una técnica de estampación…».]]. «El aguafuerte es muy bonito» [[define => opina => No dice qué es.]].
`);
