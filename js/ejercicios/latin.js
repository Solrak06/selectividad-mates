/* Ejercicios de Latín. El formato, en js/ejercicios.js. */
EJER('latin', String.raw`
# declinaciones
caso: *Puella rosam nautae dat.*
r: ¿Qué quiere decir? | La niña da una rosa al marinero | El marinero da una rosa a la niña => *Puella* está en nominativo: es ella quien da. | La niña da al marinero a la rosa => *Rosam* es acusativo: es lo que se da.
s: Verbo: *dat*, da. Tercera persona del singular.
s: Quién da: el nominativo, *puella*.
s: Qué da: el acusativo, *rosam*. La -m lo dice.
s: A quién: *nautae*. Puede ser genitivo o dativo; con el verbo dar, dativo.
clave: No leas en orden. Busca el verbo, después quién, después qué.
caza: Seis trabajos | El sujeto va en ((nominativo)). El complemento directo, en [[ablativo => acusativo => El ablativo da lugar, medio o compañía.]]. «De la rosa» se dice en [[dativo => genitivo => El dativo es para la rosa.]]. Para llamar a alguien se usa ((el vocativo)). *Rosarum* es genitivo [[singular => plural => De las rosas. El singular es *rosae*.]]. *Rosis* puede ser ((dativo o ablativo)) plural.

# segunda-cuarta
caso: *Dominus servos vocat.*
r: ¿Quién llama a quién? | El señor a los esclavos | Los esclavos al señor => *Servos* acaba en -os: acusativo plural. | El señor al esclavo => Sería *servum*, en singular.
s: *Vocat*, llama: uno solo.
s: *Dominus*, en -us: nominativo singular. El señor.
s: *Servos*, en -os: acusativo plural. A los esclavos.
s: De ese acusativo viene nuestro plural en -os.
clave: -us llama, -os recibe.
caza: Neutros y vecinas | En los neutros, nominativo y acusativo son ((iguales)). Su plural acaba en [[-os => -a => *Templum, templa*.]]. *Bella* puede querer decir ((guerras)). *Manus, manus* es de la [[segunda => cuarta => El genitivo es -us, no -i.]]. *Dies, diei* es de la ((quinta)). El vocativo de *dominus* es [[dominus => domine => Solo los nombres en -us de la segunda lo distinguen del nominativo.]].

# tercera-latina
caso: En el diccionario lees *rex, regis*. En el texto encuentras *regem*.
r: ¿Qué caso es? | Acusativo singular | Genitivo singular => Sería *regis*. | Nominativo plural => Sería *reges*.
s: Quita la terminación del genitivo: *reg-is* da la raíz *reg-*.
s: Todos los casos menos el nominativo se forman sobre ella.
s: *reg-em*: -em es acusativo singular de la tercera.
s: Por eso en el diccionario se busca siempre pensando en el genitivo.
clave: El nominativo esconde la raíz. El genitivo la enseña.
caza: ¿De qué declinación? | La declinación se sabe por ((el genitivo singular)). -ae es de la primera, -i de la [[tercera => segunda => La tercera hace -is.]], -is de la tercera, -us de la ((cuarta)) y -ei de la quinta. *Corpus, corporis* es de la [[segunda => tercera => Acaba en -us, pero su genitivo es -is.]] y es ((neutro)). *Homines* puede ser nominativo o [[dativo => acusativo => En plural acaban igual: el contexto decide.]] plural.

# adjetivos-latinos
caso: *Homo sapiens* e *hominem sapientem*. ¿Y si quieres decir «a los hombres sabios», como complemento directo?
r: ¿Cuál es? | *Homines sapientes* | *Hominibus sapientibus* => Es dativo o ablativo plural. | *Hominum sapientium* => Es genitivo plural: de los hombres sabios.
s: Complemento directo en plural: acusativo plural.
s: *Homo, hominis*, tercera: *homines*.
s: *Sapiens, sapientis*, también tercera: *sapientes*.
s: Con *bonus* sería *homines bonos*: mismo caso, distinto final.
clave: El adjetivo copia caso, número y género, no las letras.
caza: Este y el más alto | *Hic, haec, hoc* quiere decir ((este, esta, esto)). El que está lejos de los dos es [[iste => ille => *Iste* está cerca de quien escucha.]]. De *ille* viene nuestro ((el)). *Altior* quiere decir [[altísimo => más alto => Altísimo es *altissimus*.]]. *Altior quam arbor* es ((más alto que el árbol)). En *nauta bonus*, los finales son distintos porque [[está mal escrito => *nauta* es masculino de la primera => Concuerdan en caso, número y género.]].

# verbos-latin
caso: Tienes tres formas: *amat*, *amabat*, *amabit*.
r: ¿Qué quieren decir? | Ama, amaba, amará | Ama, amará, amaba => La -ba- es de imperfecto y la -bi-, de futuro. | Amaba, ama, amará => *Amat* no lleva nada en medio: es presente.
s: El final es el mismo: -t, él o ella.
s: Lo que cambia está en medio.
s: Sin nada, presente. -ba-, imperfecto. -bi-, futuro de la primera y la segunda.
clave: El final dice quién. El centro dice cuándo.
caza: Quién y cuándo | *Amamus* quiere decir ((amamos)). *Audis* es [[él oye => tú oyes => La -s es de la segunda persona.]]. *Legunt* es ((ellos leen)). *Leget* es [[lee => leerá => En la tercera y la cuarta el futuro lleva -e-.]]. *Moneo, monere* es de la [[tercera => segunda => Tiene -ē- larga: *monēre*.]] conjugación. *Capio, capere* es de la ((mixta)).

# temas-latinos
caso: Enunciado: *mitto, mittere, misi, missum*. En el texto lees *miserat*.
r: ¿Qué quiere decir? | Había enviado | Envía => Sería *mittit*, con el tema de presente. | Enviará => Sería *mittet*.
s: *mis-* es el tema de perfecto, sacado de *misi*.
s: *-era-* con ese tema: pluscuamperfecto.
s: *-t*: él o ella. Había enviado.
s: *Missum* da el participio: *missus*, enviado.
clave: Primero el tema, después el trozo de en medio y al final la persona.
caza: El verbo ser | *Sum* quiere decir ((soy o estoy)). *Est* es ((es)). *Erat* es [[será => era => Será es *erit*.]]. *Fuit* es ((fue)). *Possum* es [[pongo => puedo => Pongo es *pono*.]]. *Amaverunt* quiere decir [[amaban => amaron => Amaban es *amabant*, con el tema de presente.]].

# pasiva-latina
caso: *Epistula a puero scribitur.*
r: ¿Qué quiere decir? | La carta es escrita por el niño | La carta escribe al niño => El verbo acaba en -tur: es pasiva. | El niño fue escrito por la carta => El nominativo es *epistula*, y el tiempo es presente.
s: *Scribitur*: -tur, pasiva, tercera del singular. Es escrita.
s: *Epistula*, nominativo: el sujeto que recibe la acción.
s: *A puero*, a con ablativo: quien lo hace, el complemento agente.
s: En castellano suena mejor en activa: el niño escribe la carta.
clave: Si ves -tur, busca quién lo hace con a o ab.
caza: Disfraces | Un verbo deponente tiene forma ((pasiva)) y significado [[pasivo => activo => *Loquitur* quiere decir habla.]]. *Sequor* es ((sigo)). *Amatus est* quiere decir [[es amado => fue amado => En latín, participio y *est* forman el perfecto pasivo.]]. Si el agente es una cosa, va en ablativo [[con ab => sin preposición => *Gladio necatur*, es muerto con la espada.]].

# subjuntivo-latino
caso: *Carthago delenda est.*
r: ¿Qué quiere decir? | Cartago debe ser destruida | Cartago fue destruida => Sería *deleta est*, con el participio de perfecto. | Cartago destruye => Sería *delet*, en activa.
s: *Delenda* viene de *deleo*, destruir. Lleva -nd-: gerundivo.
s: El gerundivo con *sum* indica obligación: hay que.
s: Concuerda con *Carthago*, femenino.
s: Catón acababa así todos sus discursos, según se cuenta.
clave: -nd- con ser: hay que hacerlo. Agenda, lo que hay que hacer.
caza: Vocales y participios | El presente de subjuntivo de *amo* es ((*amem*)). El de *lego* es [[*legem* => *legam* => En la primera cambia a -e-; en las demás, a -a-.]]. *Amans, amantis* quiere decir ((que ama)). *Amatus*, [[que ama => amado => Es pasivo y pasado.]]. *Morituri te salutant* es: [[los muertos => los que van a morir => -urus es participio de futuro.]] te saludan. El imperfecto de subjuntivo se hace con ((el infinitivo y la persona)): *amare-m*.

# sintaxis-latin
caso: *Gallia est omnis divisa in partes tres.*
r: ¿Cuál es el sujeto? | *Gallia omnis* | *Partes tres* => Va con *in* y acusativo: en tres partes. | *Divisa* => Es el participio que forma el verbo con *est*.
s: Verbos: *est divisa*, está dividida. Una sola oración.
s: Nominativo: *Gallia*. *Omnis* concuerda con ella, aunque esté separado.
s: *In partes tres*: *in* con acusativo, en tres partes.
s: Toda la Galia está dividida en tres partes.
clave: Las palabras que van juntas no siempre están juntas: las une el caso.
caza: El orden de trabajo | Lo primero que se busca es ((el verbo)). Hay tantas oraciones como [[sustantivos => verbos conjugados => Cada verbo personal tiene la suya.]]. Después se marcan ((los nexos)). El diccionario se abre [[lo primero => al final => Cuando ya sabes qué función tiene la palabra.]]. En el diccionario, los verbos se buscan por la primera persona, como [[*amare* => *amo* => En castellano se busca por el infinitivo; en latín, no.]].

# infinitivo-participio
caso: *Urbe capta, hostes fugerunt.*
r: ¿Qué quiere decir? | Tomada la ciudad, los enemigos huyeron | Los enemigos tomaron la ciudad y huyeron => *Urbe capta* va suelto: no dice que lo hicieran los enemigos. | La ciudad tomó a los enemigos fugados => *Urbe* es ablativo: no puede ser sujeto.
s: *Fugerunt*, huyeron. Sujeto: *hostes*, los enemigos.
s: *Urbe capta*: nombre y participio en ablativo, separados del resto por una coma.
s: Es un ablativo absoluto: después de tomada la ciudad, cuando tomaron la ciudad.
s: *Urbe* no hace ningún papel en la frase de *fugerunt*: ni sujeto ni complemento. Por eso va aparte.
clave: Dos ablativos sueltos, uno de ellos participio: ablativo absoluto.
caza: Dicen que | En *dicunt Marcum venire*, el sujeto de *venire* es ((*Marcum*)). Está en [[nominativo => acusativo => El sujeto del infinitivo va en acusativo.]]. Se traduce con ((que)): dicen que Marco viene. Con *venisse* sería dicen que Marco [[vendrá => ha venido => Es infinitivo de perfecto. El de futuro es *venturum esse*.]]. Un participio que concuerda con el sujeto es [[absoluto => concertado => El absoluto va por libre, en ablativo.]].

# nexos-latinos
caso: Tres frases: *cum amicis venit*; *cum Caesar venit, omnes tacent*; *cum id audivisset, discessit*.
r: ¿Cómo se traduce *cum* en cada una? | Con, cuando, como | Cuando, con, como => En la primera hay un ablativo, *amicis*: con. | Con, como, cuando => En la segunda hay indicativo: cuando.
s: *Cum* y ablativo: con. Viene con los amigos.
s: *Cum* e indicativo: cuando. Cuando César viene, todos callan.
s: *Cum* y subjuntivo: como, al. Como oyó eso, se marchó.
s: No mires *cum*: mira lo que lleva detrás.
clave: Ablativo, con. Indicativo, cuando. Subjuntivo, como.
caza: Una palabra, dos caminos | *Ut* con indicativo es ((como)). *Ut* con subjuntivo es ((para que)). *Venit ne videretur* es: vino [[para verlo => para que no lo vieran => *Ne* es el para que negativo.]]. *Roma venio* es [[voy a Roma => vengo de Roma => Voy a Roma es *Romam eo*.]]. *In urbem* indica ((hacia dentro)), por el acusativo. *Qui* introduce ((una oración de relativo)).

# traduccion-guiada-latin
caso: *Romulus, urbe condita, multos viros invitavit.*
r: ¿Cuál es la mejor traducción? | Tras fundar la ciudad, Rómulo invitó a muchos hombres | Rómulo invitó a la ciudad fundada a muchos hombres => *Urbe condita* no es adónde: es un ablativo absoluto. | Muchos hombres invitaron a Rómulo a la ciudad => *Multos viros* es acusativo: ellos son los invitados.
s: Verbo: *invitavit*, invitó.
s: Sujeto: *Romulus*. Complemento directo: *multos viros*.
s: *Urbe condita*: fundada la ciudad.
s: En castellano queda mejor: tras fundar la ciudad.
clave: Primero literal y después natural, sin añadir nada que no esté.
vf: Pulir una traducción
+ Antes de traducir conviene leer el texto entero => Te da el tema y los nombres propios.
- Una traducción buena respeta siempre el orden del latín => Tiene que respetar el sentido y sonar a castellano.
- Si no entiendes una palabra, puedes inventar un detalle que encaje => No se añade nada que no esté en el texto.

# analisis-latin
caso: Analiza *milites* en la frase *Caesar milites laudat*.
r: ¿Qué escribes? | Acusativo plural masculino | Nominativo plural masculino => El sujeto es *Caesar*, y el verbo está en singular. | Genitivo singular masculino => Sería *militis*.
s: *Milites* puede ser nominativo o acusativo plural.
s: El verbo, *laudat*, está en singular: su sujeto no puede ser *milites*.
s: *Caesar* es el nominativo. Queda acusativo: complemento directo.
s: Se escribe: acusativo plural masculino de *miles, militis*, tercera declinación, soldado.
clave: Si una forma es ambigua, decide el verbo.
caza: El molde | Un nombre se analiza con caso, ((número y género)). Un verbo, con persona, número, tiempo, modo y [[género => voz => Activa o pasiva.]]. *Amabatur* es imperfecto de indicativo, voz [[activa => pasiva => Lo dice -tur.]]. *Regis* puede ser de *rex* o de ((*rego*)): del rey, o tú gobiernas. En sintaxis se empieza por ((cuántas oraciones hay)).

# evolucion-latin
caso: Lleva *petram* hasta el castellano.
r: ¿Qué sale? | Piedra | Pedra => Falta el diptongo de la e breve tónica. Así se dice en gallego y en catalán. | Pietra => Falta que la t entre vocal y r se haga d. Así se dice en italiano.
s: Se cae la -m final: *petra*.
s: La e es tónica y breve: se parte en ie. *Pietra*.
s: La t entre vocal y r se ablanda: d. Piedra.
s: El cultismo pétreo guarda la forma antigua.
clave: Primero los finales, después la vocal tónica y luego las consonantes de en medio.
caza: De la rueda al fuego | Las lenguas que vienen del latín son las ((romances)). Vienen del caso [[nominativo => acusativo => Por eso los plurales acaban en -s.]]. La o breve tónica da ((ue)): *focum*, fuego. La -t- entre vocales da [[-z- => -d- => *Rotam*, rueda.]]. El diptongo au da [[u => o => *Aurum*, oro.]]. La p entre vocales da ((b)): *lupum*, lobo.

# grupos-latinos
caso: Lleva *lactem* al castellano.
r: ¿Qué sale? | Leche | Lacte => No ha cambiado nada más que la -m. | Lleche => La l inicial sola no da ll: hacen falta cl-, pl- o fl-.
s: Se cae la -m: *lacte*.
s: El grupo -ct- da ch, y la a se cierra en e: leche.
s: Igual que *noctem*, noche, y *octo*, ocho.
s: El cultismo láctico conserva el grupo.
clave: Donde el latín dice -ct-, el castellano dice ch.
caza: Haches y elles | La f- inicial da ((h-)): *filium*, hijo. El grupo -li- con vocal da [[ll => j => *Filium*, hijo. *Mulierem*, mujer.]]. *Clavem* da ((llave)). *Pluviam* da [[pluvia => lluvia => Pluvial es el cultismo.]]. *Factum* da ((hecho)). *Oculum* da [[ollo => ojo => Ollo es gallego. El grupo -c'l- da j.]].

# dobletes
caso: *Delicatum* ha dado dos palabras: delgado y delicado.
r: ¿Cuál es el cultismo? | Delicado | Delgado => Ha perdido una vocal y cambiado la c y la t: es la patrimonial. | Las dos lo son => Una ha cambiado mucho y la otra casi nada.
s: Un doblete son dos palabras de un mismo origen.
s: La patrimonial se dijo de boca en boca durante siglos y cambió.
s: El cultismo se tomó de los libros, siglos después, casi intacto.
s: Otros: *integrum*, entero e íntegro; *operam*, obra y ópera.
clave: La que más se parece al latín es la que llegó más tarde.
caza: Piezas y latinismos | Sub- quiere decir ((debajo)). Un insecticida [[lleva => mata => Lo que lleva es -fero, como en mamífero.]] insectos. *A priori* significa ((antes de comprobarlo)). *Currículum vítae* es [[carrera corta => carrera de la vida => *Vitae* es genitivo.]]. *Grosso modo* se dice [[«a grosso modo» => sin la a delante => El ablativo ya lleva la preposición dentro.]]. *Ex aequo* es ((empatados)).

# literatura-latina
caso: Un héroe deja a la reina que ama porque los dioses le han encargado fundar un pueblo.
r: ¿Quién es? | Eneas | Ulises => También se va de los brazos de Calipso, pero para volver a casa. | Aquiles => No deja Troya: muere allí.
s: Es la *Eneida*, de Virgilio. La reina es Dido, de Cartago.
s: Su virtud es la *pietas*: el deber con los dioses, la familia y la patria.
s: Ulises es astuto y Aquiles, fuerte. Eneas es, sobre todo, cumplidor.
s: Augusto quería ese modelo: su familia decía venir de Eneas.
clave: Con Virgilio el héroe no elige lo que quiere, sino lo que debe.
caza: Géneros y siglos | La *Eneida* tiene ((doce)) libros. Los seis primeros se parecen a la [[*Ilíada* => *Odisea* => Son viajes. Los seis últimos son guerra, como en la *Ilíada*.]]. El único género que los romanos decían suyo es ((la sátira)). La edad de oro es la de [[Nerón => Augusto => Y Cicerón, un poco antes. Con Nerón estamos en la de plata.]]. El sacerdote que avisa del caballo es ((Laocoonte)).

# lirica-latina
caso: Un anuncio dice: «Vive hoy. Mañana ya se verá».
r: ¿Qué tópico es? | *Carpe diem* | *Beatus ille* => Alaba la vida tranquila en el campo. | *Tempus fugit* => Solo dice que el tiempo se va, no qué hacer con él.
s: *Carpe diem* es de Horacio: atrapa el día.
s: No invita a hacer locuras: invita a no fiarlo todo al mañana.
s: *Collige, virgo, rosas* es el mismo consejo a una joven: disfruta antes de que se marchite.
s: *Tempus fugit* es la causa; *carpe diem*, la respuesta.
clave: Un tópico es una idea que se repite durante siglos. Busca la idea, no las palabras.
caza: Tres poetas | «Odio y amo» es de ((Catulo)), que llama a su amada [[Dido => Lesbia => En recuerdo de Safo, la poeta de Lesbos.]]. Las *Odas* son de ((Horacio)). *Las metamorfosis* son de [[Virgilio => Ovidio => Cuentan unas 250 transformaciones.]]. Dafne se convierte en ((laurel)). Ovidio murió [[en Roma => en el destierro => Augusto lo envió al mar Negro.]].

# prosa-latina
caso: Un autor cuenta sus propias campañas en tercera persona: «César ordenó cruzar el río».
r: ¿Por qué lo hace así? | Para parecer objetivo | Porque lo escribió otro => El autor es el propio César. | Porque en latín no había primera persona => La había: *amo, amas, amat*.
s: Es *La guerra de las Galias*, de Julio César.
s: Al decir «César», parece un informe neutral.
s: En realidad es propaganda: el Senado y el pueblo lo leían en Roma.
s: Estilo: frases claras y pocas palabras distintas. Por eso cae tanto en los exámenes.
clave: Pregunta siempre quién cuenta la historia y a quién quiere convencer.
caza: Historiadores y oradores | Tito Livio escribió la historia de Roma ((desde su fundación)). Tácito escribe con [[admiración por => desconfianza hacia => Muestra sus crímenes con frases cortas.]] los emperadores. «¿Hasta cuándo, Catilina, abusarás de nuestra paciencia?» es de ((Cicerón)). Séneca nació en [[Roma => Córdoba => Como su sobrino Lucano.]]. Quintiliano, de Calahorra, escribió sobre [[agricultura => cómo formar a un orador => Fue el primer profesor pagado por el Estado.]].

# comedia-latina
caso: Un joven enamorado no tiene dinero. Su esclavo engaña al padre avaro, consigue la bolsa y todos acaban contentos.
r: ¿De qué autor es típico? | De Plauto | De Séneca => Escribió tragedias, con crímenes y venganzas. | De Virgilio => No escribió teatro.
s: El esclavo listo que mueve la trama es la marca de Plauto.
s: Su humor es popular: golpes, insultos, equívocos.
s: Terencio es más fino: piensa más en los caracteres y menos en la risa.
s: La herencia llega al gracioso del Siglo de Oro y a Molière.
clave: En Plauto manda el que menos poder tiene.
caza: Corto y con veneno | Un poema breve con sorpresa al final es ((un epigrama)). Los más famosos son de ((Marcial)), nacido en [[Roma => Bílbilis => Cerca de Calatayud.]]. «Pan y circo» es de [[Horacio => Juvenal => De sus sátiras.]]. Las fábulas en verso son de ((Fedro)). *El soldado fanfarrón* es de [[Terencio => Plauto => *Miles gloriosus*.]].

# literatura-latina-examen
caso: Te piden: «La épica latina». Un alumno escribe media página sobre quién era Homero y dos líneas sobre Virgilio.
r: ¿Qué falla? | Habla poco de Roma | Nombra a Homero => Nombrarlo está bien: es el modelo. Media página, no. | Es muy corta => La longitud no es el problema: es a qué la dedica.
s: Define: poema largo, en hexámetros, sobre hazañas.
s: Autores: Ennio, Virgilio, Lucano.
s: Obra central: la *Eneida*. Qué toma de Homero y qué cambia: la *pietas*, el destino de Roma.
s: Huella: Dante lo elige de guía en la *Divina comedia*.
clave: Definir, autores, obra y huella. Cuatro piezas, siempre.
caza: Frases que no valen | «Tuvo mucha influencia posterior» [[da un punto => no dice nada => Hay que decir en quién y en qué obra.]]. «Molière tomó de Plauto *El avaro*» ((sí vale)). De Salustio se cita ((*La conjuración de Catilina*)). *Las metamorfosis* son [[una novela => un poema largo => En hexámetros.]]. Tácito escribió los ((*Anales*)).

# roma
caso: Un joven romano ambicioso quiere llegar a lo más alto de la República.
r: ¿En qué orden ocupa los cargos? | Cuestor, edil, pretor, cónsul | Cónsul, pretor, edil, cuestor => Es el orden contrario: el consulado es la cima. | Edil, cuestor, cónsul, pretor => El pretor va antes que el cónsul.
s: Se llama *cursus honorum*, la carrera de los honores.
s: Cuestor: el dinero. Edil: la ciudad y los juegos. Pretor: la justicia. Cónsul: el gobierno y el ejército.
s: Hay una edad mínima para cada uno, y duran un año.
s: Los cónsules son dos: cada uno puede vetar al otro.
clave: Dos y un año: la República teme a un rey.
caza: De reyes a emperadores | Roma fue primero ((una monarquía)). La República empieza en [[27 a. C. => 509 a. C. => En 27 a. C. empieza el Imperio.]]. Los que defendían a la plebe eran ((los tribunos)). El primer emperador fue [[Julio César => Augusto => César fue dictador, y lo mataron en 44 a. C.]]. Augusto dijo que [[era rey => devolvía la República => Guardó las formas y se quedó con el poder.]].

# hispania
caso: En dos siglos, los pueblos de Hispania dejan sus lenguas, hablan latín, usan la moneda y las leyes de Roma y dan emperadores.
r: ¿Cómo se llama el proceso? | Romanización | Reconquista => Es de la Edad Media. | Colonización griega => Fue antes y solo en algunos puntos de la costa, como Ampurias.
s: Entraron en 218 a. C., en la guerra contra Aníbal. Terminaron en 19 a. C., en el norte.
s: Medios: soldados que se quedan a vivir, ciudades, calzadas, escuelas.
s: Resultado: Trajano y Adriano nacieron o venían de Itálica, junto a Sevilla.
s: El euskera es la única lengua anterior que ha sobrevivido.
clave: Conquistar lleva doscientos años; romanizar es lo que dura.
caza: Tres provincias | Con Augusto las provincias fueron Bética, ((Lusitania)) y Tarraconense. La capital de la Lusitania era [[Córdoba => Mérida => Córdoba era la de la Bética.]]. La Tarraconense tenía su capital en ((Tarragona)). La gran rival de Roma en el Mediterráneo fue [[Atenas => Cartago => Con Aníbal.]]. El Imperio alcanzó su mayor tamaño con [[Augusto => Trajano => En 117.]].

# sociedad-romana
caso: Un hombre se llama Marco Tulio Cicerón.
r: ¿Cuál de los tres nombres comparte con toda su gente? | Tulio | Marco => Es el nombre propio. Había muy pocos: unos veinte. | Cicerón => Es el apodo de su rama. Quiere decir garbanzo.
s: *Praenomen*, el propio: Marco.
s: *Nomen*, el de la familia grande o *gens*: Tulio.
s: *Cognomen*, el de su rama, que nació como mote: Cicerón.
s: Su hija se llamaba solo Tulia: las mujeres llevaban el *nomen* en femenino.
clave: Propio, familia, mote.
caza: Quién vive dónde | Un esclavo liberado era ((un liberto)). Las familias más antiguas eran las de [[los plebeyos => los patricios => Los plebeyos eran el resto de ciudadanos.]]. En la domus, el patio de entrada con un hueco en el techo es ((el atrio)). El comedor es [[el tablino => el triclinio => El tablino es el despacho.]]. La mayoría de la gente de Roma vivía en [[domus => insulae => Bloques de pisos de alquiler.]].

# edificios-romanos
caso: Vas a tres espectáculos: una comedia, una lucha de gladiadores y una carrera de cuadrigas.
r: ¿A qué edificios? | Teatro, anfiteatro y circo | Anfiteatro, teatro y circo => La comedia es en el teatro: medio círculo con escenario. | Teatro, circo y anfiteatro => Las cuadrigas necesitan una pista larga: el circo.
s: Teatro: medio círculo. Como el de Mérida.
s: Anfiteatro: dos teatros unidos, un óvalo. Como el Coliseo.
s: Circo: larguísimo, con una espina en medio.
s: *Amphi* quiere decir a los dos lados.
clave: Medio círculo, óvalo, pista larga.
caza: Agua, leyes y calles | Un acueducto funciona por ((la pendiente)). El agua va por un canal [[a presión => cuesta abajo => Baja muy poco a poco, durante kilómetros.]]. La primera ley escrita de Roma fue la de ((las XII Tablas)). Una calzada tenía [[una sola capa => varias capas => Piedra gruesa, grava y losas.]]. Las calles principales de una ciudad romana son el cardo y ((el decumano)).
`);
