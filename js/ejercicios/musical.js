/* Ejercicios de Análisis Musical. El formato, en js/ejercicios.js. */
EJER('musical', String.raw`
# analisis
caso: Escuchas una pieza. Vuelve cuatro veces la misma melodía, y entre una vuelta y otra hay algo distinto cada vez.
r: ¿Qué forma es? | Rondó | Ternaria ABA => Solo vuelve una vez. | Tema con variaciones => El tema no volvería igual: cambiaría de traje.
s: Pon una letra a cada parte: A, B, A, C, A, D, A.
s: La A vuelve igual: es el estribillo.
s: Lo de en medio son coplas o episodios.
s: Es la forma ABACADA, un rondó más largo que ABACA.
clave: Cuenta cuántas veces vuelve A sin cambiar.
caza: Escuchar con letras | Dos partes distintas son la forma ((AB)). ABA es [[binaria => ternaria => Son tres partes, aunque dos sean iguales.]]. Un compositor puede repetir, contrastar o ((variar)). Si la melodía vuelve con más adornos, eso es [[contraste => variación => Se reconoce, pero ha cambiado.]].

# variaciones-fuga
caso: Una voz empieza sola. Entra otra con la misma melodía, más aguda. Luego una tercera, y las tres siguen a la vez.
r: ¿Qué forma es? | Fuga | Rondó => Tiene un estribillo que vuelve entre partes distintas. | Sonata => Presenta dos temas en tonos distintos.
s: La primera entrada es el sujeto.
s: La segunda, en otro tono, es la respuesta.
s: Mientras, la primera hace el contrasujeto.
s: Cuando las entradas se pisan unas a otras, es el estrecho.
clave: Un tema que se persigue a sí mismo.
caza: Mapa de tonos | En la forma sonata, la exposición presenta ((dos temas)). En la reexposición los dos van [[en tonos distintos => en el tono principal => Los dos en casa.]]. En medio está ((el desarrollo)). La cadencia auténtica es [[tónica a dominante => dominante a tónica => Al revés es una semicadencia.]].

# parametros
caso: Una melodía baja de sol a do pasando por fa, mi y re.
r: ¿Cómo se mueve? | Por grados conjuntos | Por saltos => Se saltaría alguna nota de la escala. | Por arpegio => Solo tocaría sol, mi y do.
s: Sol, fa, mi, re, do: ninguna nota saltada.
s: Va escalón a escalón: grados conjuntos.
s: El ámbito es una quinta: de do a sol.
s: Al acabar en do, suena a cierre.
clave: Escalones, conjuntos. Si saltas uno, disjuntos.
caza: Pregunta y respuesta | El antecedente [[cierra => queda abierto => Es la pregunta.]]. El consecuente ((responde y cierra)). El ámbito es la distancia entre la nota más grave y ((la más aguda)). Una melodía con muchos saltos es más [[fácil => difícil => De cantar y de recordar.]] que una por grados conjuntos.

# ritmo
caso: Los golpes fuertes caen cada tres pulsos. La canción empieza con una nota suelta antes del primer golpe.
r: ¿Cómo se llama esa nota? | Anacrusa | Síncopa => Es una nota que empieza en parte débil y se alarga sobre la fuerte. | Hemiolia => Es sentir dos donde había tres.
s: Compás ternario: un golpe cada tres.
s: La nota va antes del primer tiempo fuerte.
s: Es impulso: anacrusa.
s: Pasa en *Cumpleaños feliz*: «cum-ple» va antes del «a» fuerte.
clave: Antes del uno, anacrusa.
caza: Contar | Un vals va a ((tres)). Una marcha va a [[tres => dos => O a cuatro: izquierda, derecha.]]. La síncopa cae ((entre los pulsos fuertes)). La hemiolia cambia la cuenta de [[cuatro a cinco => tres a dos => Seis pulsos: dos grupos de tres o tres de dos.]].

# textura
caso: Una guitarra hace acordes y una voz canta encima. La guitarra nunca lleva la melodía.
r: ¿Qué textura es? | Melodía acompañada | Contrapunto => Las dos líneas serían melodías propias. | Monofonía => Habría una sola línea, sin acordes.
s: Pregunta cuántas líneas hay: dos planos.
s: Pregunta si mandan igual: no, una acompaña.
s: Es melodía acompañada, la más común en la canción.
s: Si la voz cantara sola, monofonía.
clave: Cuenta planos y mira quién manda.
caza: Cuántas y cómo | El gregoriano es ((monofónico)). Un coral donde todas las voces cambian de nota a la vez es [[contrapuntístico => homofónico => Mismo ritmo.]]. Una fuga es ((contrapuntística)). Mil personas cantando lo mismo hacen [[polifonía => monofonía => Muchas voces, una sola línea.]].

# escalas-acordes
caso: Un acorde tiene do, mi bemol y sol.
r: ¿Qué acorde es? | Do menor | Do mayor => Llevaría mi natural. | Do disminuido => Llevaría sol bemol.
s: De do a mi bemol hay tres semitonos: tercera menor.
s: De do a sol hay siete: quinta justa.
s: Tercera menor y quinta justa: acorde menor.
s: En cifrado americano, Cm.
clave: La tercera decide si es mayor o menor.
caso: Tocas un do en el piano y quieres construir encima un acorde mayor.
r num: ¿Cuántos semitonos cuentas hasta la tercera? | 4 | semitonos
s: Un acorde mayor lleva tercera mayor: do y mi.
s: Cuenta todas las teclas, blancas y negras, sin contar el do.
s: Do sostenido, 1. Re, 2. Re sostenido, 3. Mi, 4.
clave: Mayor, cuatro. Menor, tres.
caza: Cifrar | En cifrado americano, la es ((A)) y si es [[H => B => H se usa en alemán.]]. G7 es sol con ((séptima menor)). La escala que huele a flamenco es [[la pentatónica => la frigia => La pentatónica tiene cinco notas.]]. El tritono mide ((seis semitonos)).

# cadencias
caso: En do mayor suena sol séptima. Esperas do mayor, y suena la menor.
r: ¿Qué cadencia es? | Cadencia rota | Cadencia auténtica => Habría acabado en do. | Cadencia plagal => Va de fa a do.
s: Sol séptima es la dominante: pide do.
s: En su lugar llega la menor, el sexto grado.
s: Comparten do y mi: suena parecido, pero no cierra.
s: Son los puntos suspensivos de la música.
clave: Te prometen casa y te dejan en la puerta.
caza: Signos de puntuación | La auténtica es como ((un punto final)). Parar en la dominante es [[una cadencia plagal => una semicadencia => Como una coma.]]. El «amén» es ((plagal)). El relativo menor de do mayor es [[do menor => la menor => Comparten armadura.]]. Cambiar de tono es ((modular)).

# generos-musicales
caso: Un violín solista dialoga con toda una orquesta en tres movimientos.
r: ¿Qué género es? | Concierto | Sinfonía => La toca la orquesta, sin solista. | Sonata => Es para uno o dos instrumentos.
s: Hay un solista frente a un grupo.
s: Tres movimientos: rápido, lento, rápido.
s: Suele tener una *cadenza*: el solista se queda solo.
s: Es música instrumental.
clave: Uno contra todos: concierto.
caza: Contar a la gente | Un cuarteto de cuerda tiene dos violines, ((viola)) y [[contrabajo => violonchelo => El contrabajo no está en el cuarteto clásico.]]. La zarzuela mezcla ((canto y texto hablado)). En la ópera casi todo se [[habla => canta => Incluso el recitativo.]]. La música de cámara no necesita [[instrumentos => director => Son pocos y se miran.]].

# instrumentos
caso: Una clarinetista y un violinista tocan el mismo la, igual de fuerte y de largo. Con los ojos cerrados los distingues.
r: ¿Qué parámetro cambia? | El timbre | La altura => Es la misma nota. | La intensidad => Tocan igual de fuerte.
s: Misma altura, misma intensidad, misma duración.
s: Cambia la mezcla de armónicos.
s: Esa mezcla es la huella: el timbre.
s: Por eso reconoces una voz por teléfono.
clave: Lo que queda cuando todo lo demás es igual es el timbre.
caza: Familias y fechas | La flauta travesera es de viento ((madera)), aunque sea metálica. El saxofón es de viento [[metal => madera => Suena por una lengüeta de caña.]]. Lo inventa Adolphe Sax ((hacia 1840)). Si suena un saxofón, la obra [[puede ser del Barroco => no es del Barroco => Aún no existía.]]. El timbal es de ((percusión)).

# urbana-jazz
caso: Una canción repite un verso dos veces y lo remata con otro distinto. Dura doce compases y usa tres acordes.
r: ¿Qué es? | Blues | Flamenco por bulerías => Cuenta a doce tiempos, no doce compases. | Jazz modal => Se queda mucho tiempo en un solo acorde.
s: Tres versos de cuatro compases: AAB.
s: Doce compases en total.
s: Acordes de I, IV y V.
s: De ahí salen el rock and roll y buena parte del jazz.
clave: Doce compases, tres acordes y un remate.
caza: Estudio y escenario | En el jazz se toca el tema y luego ((se improvisa)). En el rock, la caja suena en [[el uno y el tres => el dos y el cuatro => El bombo va en el uno.]]. Un trozo repetido en bucle es ((un loop)). Coger un trozo de otra grabación es [[mezclar => samplear => Y pide permiso.]]. Soleá y bulerías son ((palos)).

# epocas-oido
caso: Suena un clave. El ritmo no se detiene ni un momento y el volumen cambia de golpe, como escalones.
r: ¿De qué época es? | Barroco | Clasicismo => Tendría frases simétricas y crescendos graduales. | Romanticismo => Tendría rubato y una orquesta mucho mayor.
s: El clave es típico del Barroco.
s: Pulso constante: motor rítmico.
s: Volumen en escalones: dinámica de terrazas.
s: Debajo suele haber un bajo continuo.
clave: Clave, motor y escalones: Barroco.
caza: De oído | Voces que se imitan sin instrumentos: ((Renacimiento)). Frases de cuatro y cuatro compases, muy claras: [[Romanticismo => Clasicismo => Simetría y ligereza.]]. Orquesta enorme y tempo elástico: ((Romanticismo)). Repite una célula muchas veces y cambia despacio: [[impresionismo => minimalismo => El impresionismo flota.]].

# comentario-musical
caso: Escribes: *«Es una música triste».*
r: ¿Cómo lo conviertes en argumento? | Nombrando qué la hace triste | Diciendo que es muy triste => Insistir no explica. | Contando un recuerdo tuyo => No está en la música.
s: Pregunta por qué.
s: Se oye: modo menor, tempo lento, melodía que baja.
s: Frase: *«El modo menor y la melodía descendente, a tempo lento, le dan un carácter triste».*
s: Primero el dato y después la interpretación.
clave: Impresión más causa: argumento.
caza: Se oye o se interpreta | «Hay un oboe solista» es ((un dato)). «Representa la soledad» es [[un dato => una interpretación => Y necesita apoyo.]]. En la primera escucha se busca ((lo general)). Conviene [[escribir desde el primer segundo => ordenar las notas antes de escribir => Ahorra tachones.]].

# derechos-musica
caso: Quieres poner en tu vídeo una sinfonía de Mozart grabada en 2015 por una orquesta.
r: ¿Puedes usarla libremente? | No: la obra es libre, pero la grabación no | Sí: Mozart murió hace más de setenta años => Eso libera la partitura, no el disco de 2015. | No: la obra de Mozart sigue protegida => Murió en 1791: es de dominio público.
s: Hay dos derechos: el de la obra y el de la grabación.
s: La obra: de dominio público hace mucho.
s: La grabación: es de los intérpretes y del productor.
s: Solución: una grabación con licencia libre, o tocarla tú.
clave: Mira dos cosas: la obra y la grabación.
caza: Cuándo queda libre | En general, una obra se libera ((setenta años)) después de [[su publicación => la muerte del autor => Se cuenta desde el año siguiente.]]. En España, para autores muertos antes del 7 de diciembre de 1987 son ((ochenta)). Una licencia Creative Commons [[permite cualquier uso => dice qué usos se permiten => Hay varias: lee la tuya.]].
`);
