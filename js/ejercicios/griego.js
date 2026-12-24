/* Ejercicios de Griego. El formato, en js/ejercicios.js. */
EJER('griego', String.raw`
# alfabeto-declinaciones
caso: Lees en una pared de Atenas: ΦΙΛΟΣΟΦΙΑ.
r: ¿Qué pone? | Filosofía | Pilosopia => La Φ es f, no p. La p griega es Π. | Fisiología => No hay letra para g ni otra i en ese sitio.
s: Letra a letra: Φ, f. Ι, i. Λ, l. Ο, o. Σ, s. Ο, o. Φ, f. Ι, i. Α, a.
s: En minúscula: φιλοσοφία.
s: φίλος, amigo, y σοφία, sabiduría: amor por la sabiduría.
clave: Cambia letra por letra y muchas veces aparece una palabra que ya conoces.
caza: Letras que engañan | La ρ suena ((r)). La ν suena [[u => n => La u griega es ου.]]. La η es ((una e larga)). La ω es [[una u => una o larga => La o corta es ο.]]. El espíritu áspero se pronuncia como ((una h aspirada)). La sigma al final de palabra se escribe [[σ => ς => La σ va al principio y en medio.]].

# articulo-griego
caso: Lees τοῦ ἀνθρώπου.
r: ¿Qué quiere decir? | Del hombre | Al hombre, como objeto directo => Sería τὸν ἄνθρωπον. | Los hombres => Sería οἱ ἄνθρωποι.
s: El artículo τοῦ es genitivo singular, masculino o neutro.
s: La terminación -ου lo confirma.
s: Genitivo: de. Del hombre.
s: Aunque no supieras declinar el nombre, el artículo te lo habría dicho.
clave: Mira el artículo antes que el nombre.
caza: Cuatro trabajos | El griego [[tiene => no tiene => Su trabajo lo hacen el genitivo y el dativo.]] ablativo. τόν es ((acusativo)) singular masculino. τῶν es [[acusativo => genitivo => De los, de las.]] plural en los tres géneros. ἡ es el artículo ((femenino)). τοῖς es [[genitivo => dativo => A los, para los.]] plural.

# primera-segunda
caso: τὰ ζῷα τρέχει.
r: ¿Qué quiere decir? | Los animales corren | El animal corre => τά y -α son de plural. El singular es τὸ ζῷον. | Corre a los animales => ζῷα es el sujeto: correr no lleva objeto.
s: τὰ ζῷα: neutro plural, los animales.
s: τρέχει: tercera del singular, corre.
s: En griego un neutro plural lleva el verbo en singular.
s: En castellano se traduce en plural: los animales corren.
clave: Neutro plural y verbo en singular: no es un error, es la regla.
caza: Dos declinaciones | λόγον es ((acusativo)) singular. λόγῳ es [[genitivo => dativo => La iota de debajo lo dice.]]. ἡμέρας puede ser genitivo singular o ((acusativo plural)). λόγοι es [[acusativo => nominativo => El acusativo es λόγους.]] plural. δῶρα, los regalos, es ((neutro)).

# tercera-griega
caso: Encuentras νύκτα en el texto y no aparece en el diccionario.
r: ¿Qué buscas? | νύξ, νυκτός | νύκτη => No existe: νύκτα no es de la primera. | νύκτον => Tampoco: no es un neutro de la segunda.
s: La raíz es νυκτ-. La -α es acusativo singular de la tercera.
s: El nominativo añade -ς: νυκτ-ς. La τ cae y κ con ς se escribe ξ.
s: Queda νύξ, noche.
s: En el diccionario viene con el genitivo, νυκτός, que enseña la raíz.
clave: Si ves una ξ o una ψ al final, detrás hay una consonante y una sigma.
caza: La tercera entera | El genitivo singular acaba en ((-ος)). El dativo singular, en [[-ῳ => -ι => La iota sola. -ῳ es de la segunda.]]. φύλακες es ((los guardianes)). El acusativo singular suele acabar en [[-ος => -α => -ος es del genitivo.]]. σῶμα, σώματος, el cuerpo, es [[femenino => neutro => Como todos los acabados en -μα, -ματος.]].

# verbo-griego
caso: Tres formas: λύει, ἔλυε, λύσει.
r: ¿Qué quieren decir? | Desata, desataba, desatará | Desataba, desata, desatará => El pasado es el que lleva ἐ- delante: ἔλυε. | Desata, desatará, desataba => La σ en medio es de futuro: λύσει.
s: λύει: raíz y terminación. Presente.
s: ἔλυε: aumento ἐ- delante y raíz de presente. Imperfecto.
s: λύσει: σ sin aumento. Futuro.
s: Con las dos cosas, ἔλυσε: aoristo, desató.
clave: ἐ- es pasado. σ sola es futuro. Las dos juntas, aoristo.
caza: Seis finales | λύω es ((desato)). λύομεν es [[desatan => desatamos => Desatan es λύουσι.]]. λύεις es ((desatas)). El aumento indica [[futuro => pasado => Y solo en indicativo.]]. ἐλύσαμεν es [[desataremos => desatamos, en pasado => Lleva aumento y sigma: aoristo.]].

# perfecto-aoristos
caso: En el texto lees εἶδε. En el diccionario buscas εἴδω y no aparece.
r: ¿De qué verbo es? | De ὁράω, ver | De εἰμί, ser => Su pasado es ἦν. | De λύω, desatar => Su aoristo es ἔλυσε.
s: Algunos verbos usan raíces distintas para cada tiempo, como ir y fui.
s: ὁράω, veo; ὄψομαι, veré; εἶδον, vi.
s: εἶδε es aoristo, tercera del singular: vio.
s: No lleva sigma: es un aoristo segundo. Estos se aprenden de memoria.
clave: Pocos verbos y muy usados: ver, decir, venir, coger, tener.
caza: Línea, punto y huella | El imperfecto es ((una acción que dura)). El aoristo, [[una huella => un punto => La huella es el perfecto.]]. El perfecto indica ((un resultado que sigue)). Se reconoce porque repite la primera [[vocal => consonante => λέλυκα.]]. El aoristo de γράφω es ἔγραψα, porque φ y σ dan ((ψ)). El de διώκω es ἐδίωξα, porque κ y σ dan [[ψ => ξ => ψ sale de π, β, φ.]].

# medios-participios
caso: λούω es lavo. λούομαι puede ser otra cosa.
r: ¿Qué quiere decir en voz media? | Me lavo | Lavo a otro => Es la activa: λούω. | Lavaré => El futuro llevaría sigma.
s: La voz media dice que la acción vuelve a quien la hace.
s: En presente tiene la misma forma que la pasiva: me lavo o soy lavado.
s: Lo decide el contexto: si hay ὑπό y genitivo, es pasiva.
clave: Activa, lavo. Media, me lavo. Pasiva, me lavan.
caza: Ser y participios | ἐστί quiere decir ((es)). ἦν es [[será => era => Será es ἔσται.]]. λύων, λύοντος quiere decir ((que desata)). λύσας es [[que desatará => después de desatar => Es participio de aoristo: antes.]]. Un participio en -μενος es [[activo => medio o pasivo => El activo acaba en -ων.]]. εἰσί es ((son)).

# analisis-griego
caso: Analiza ἔλυσαν.
r: ¿Qué escribes? | 3.ª plural, aoristo, indicativo, activa | 3.ª plural, imperfecto, indicativo, activa => El imperfecto no lleva sigma: ἔλυον. | 1.ª singular, aoristo, indicativo, activa => Sería ἔλυσα.
s: ἐ-: aumento, pasado de indicativo.
s: -σα-: aoristo.
s: -ν: ellos. Voz activa.
s: De λύω, desatar: desataron.
clave: Un verbo pide seis datos: persona, número, tiempo, modo, voz y de qué verbo.
caza: Un nombre, un verbo | Un nombre se analiza con caso, número, género y ((de qué palabra viene)). τοῖς πολίταις es [[genitivo => dativo => A los ciudadanos.]] plural. λύειν es [[participio => infinitivo => Desatar.]] de presente. En una frase se busca primero ((el verbo)). El atributo de εἰμί va en [[acusativo => nominativo => Igual que el sujeto.]].

# sintaxis-griega
caso: γνῶθι σεαυτόν.
r: ¿Qué es γνῶθι? | Un imperativo: conoce | Un nombre: conocimiento => Sería γνῶσις. | Un infinitivo: conocer => Sería γνῶναι.
s: Es la frase del templo de Delfos.
s: γνῶθι es imperativo de aoristo, segunda del singular.
s: σεαυτόν es acusativo: a ti mismo.
s: Conócete a ti mismo. Sócrates la hizo suya.
clave: Incluso en tres palabras el orden es verbo, y después a quién.
caza: Por dónde se empieza | Los artículos ayudan a ((encontrar los casos)). Lo que queda entre el artículo y su nombre [[va aparte => lo acompaña => ἡ τοῦ ἀνδρὸς οἰκία, la casa del hombre.]]. En ὁ σοφὸς λέγει, el adjetivo con artículo hace de ((nombre)): el sabio. Si no hay verbo a la vista, puede faltar [[λύω => ἐστί => El verbo ser se omite a menudo.]].

# participios-griegos
caso: τοῦ ἡλίου ἀνατέλλοντος, οἱ στρατιῶται πορεύονται.
r: ¿Qué quiere decir? | Al salir el sol, los soldados marchan | Los soldados del sol marchan al salir => τοῦ ἡλίου no va con στρατιῶται: va con el participio. | El sol hace salir a los soldados => τοῦ ἡλίου es genitivo, no sujeto.
s: Verbo principal: πορεύονται, marchan. Sujeto: οἱ στρατιῶται.
s: τοῦ ἡλίου ἀνατέλλοντος: nombre y participio, los dos en genitivo, sueltos.
s: Es un genitivo absoluto. Su sujeto es el sol, distinto del principal.
s: Se traduce con al, cuando o mientras.
clave: Lo que en latín es ablativo absoluto, en griego es genitivo.
vf: Concertado o absoluto
+ Un participio con artículo se traduce por el que => ὁ λέγων, el que habla.
- El genitivo absoluto comparte sujeto con la principal => Va por libre: tiene el suyo.
- Un participio de aoristo indica algo que va a pasar => Suele indicar algo anterior: después de.

# subordinadas-griegas
caso: λέγουσι τὸν Σωκράτη σοφὸν εἶναι.
r: ¿Qué quiere decir? | Dicen que Sócrates es sabio | Sócrates dice que es sabio => λέγουσι es plural: ellos dicen. | Dicen a Sócrates cosas sabias => εἶναι es ser: lo que dicen es una oración.
s: λέγουσι: dicen, sin sujeto claro. La gente.
s: εἶναι: ser, infinitivo.
s: Su sujeto va en acusativo: τὸν Σωκράτη. Y su atributo también: σοφόν.
s: En castellano se añade que: dicen que Sócrates es sabio.
clave: Verbo de decir, acusativo e infinitivo: traduce con que.
caza: Para que y no | ἵνα con subjuntivo es ((para que)). La negación de los hechos es ((οὐ)). La de los deseos y órdenes es [[οὐκ => μή => οὐκ es οὐ delante de vocal.]]. ὅτι quiere decir [[para que => que o porque => Va con indicativo.]]. εἰ es [[y => si => Y es καί.]].

# particulas-griegas
caso: ὁ μὲν γελᾷ, ὁ δὲ κλαίει.
r: ¿Qué quiere decir? | Uno ríe y el otro llora | El hombre ríe y llora => Hay dos sujetos: ὁ μέν y ὁ δέ. | Si uno ríe, el otro llora => No hay ninguna condición.
s: μέν y δέ van en pareja: ponen dos cosas frente a frente.
s: Con el artículo: uno y otro.
s: γελᾷ, ríe. κλαίει, llora.
s: Heródoto y Tucídides usan esta pareja todo el rato.
clave: Si ves μέν, busca su δέ: la frase tiene dos mitades.
caza: Dentro, hacia, desde | ἐν con dativo es ((dentro de)). εἰς con acusativo es [[desde => hacia => Desde dentro es ἐκ.]]. διά con genitivo es ((a través de)) y con acusativo es [[hacia => a causa de => El caso cambia el sentido.]]. μετά con genitivo es ((con)) y con acusativo, [[contra => después de => Como en metafísica.]].

# traduccion-griega
caso: Δαρείου καὶ Παρυσάτιδος γίγνονται παῖδες δύο.
r: ¿Quién es el sujeto? | παῖδες δύο | Δαρείου => Es genitivo: de Darío. | Παρυσάτιδος => Es genitivo: de Parisátide.
s: Verbo: γίγνονται, nacen, en plural.
s: Nominativo plural: παῖδες δύο, dos hijos.
s: Los dos primeros nombres están en genitivo: de Darío y Parisátide.
s: De Darío y Parisátide nacen dos hijos. Así empieza la *Anábasis*.
clave: Una frase puede empezar por el genitivo. El caso manda, no el orden.
caza: El mayor y el menor | πρεσβύτερος es [[el más joven => el mayor => El menor es νεώτερος.]]. La terminación -τερος es de ((comparativo)). El autor de la *Anábasis* es ((Jenofonte)). El hermano menor se llama ((Ciro)), y luchó contra su hermano [[Darío => Artajerjes => Darío era el padre.]]. El dual se usa para [[tres o más => dos => Los dos ojos, los dos hijos.]].

# etimologias
caso: Un cartel del hospital dice «Taquicardia».
r: ¿Qué es? | Corazón que va deprisa | Corazón que va despacio => Sería bradicardia. | Corazón muy grande => Sería cardiomegalia.
s: ταχύς, rápido: taqui-.
s: καρδία, corazón: -cardia.
s: Se monta como un tren: rápido y corazón.
s: Con la misma pieza: taquigrafía, escribir deprisa; taquímetro.
clave: Parte la palabra en piezas y traduce cada una.
caza: Cómo cambian las letras | La φ pasa a ((f)). La θ, a ((t)). El diptongo αι pasa a [[ai => e => παιδαγωγός, pedagogo.]]. La υ pasa a [[u => i => μῦθος es mito.]]. La χ pasa a [[x => c o qu => χρόνος, cronómetro.]]. φῶς, φωτός da ((fotografía)).

# raices-griegas
caso: Te piden una palabra castellana con χείρ y otra con πούς, ποδός.
r: ¿Cuáles valen? | Cirugía y podólogo | Química y pódium => Química no viene de mano. Pódium sí es de pie, pero falla la primera. | Quiosco y pediatra => Pediatra viene de παῖς, niño.
s: χείρ, mano: cirugía es trabajo hecho con las manos.
s: πούς, ποδός, pie: podólogo, trípode, antípoda.
s: παῖς, παιδός, niño: pediatra, pedagogo.
s: Ojo: pie en latín es *pes, pedis*: pedal, peatón.
clave: ped- puede ser niño, en griego, o pie, en latín.
caza: Cuerpo y ciudad | Encéfalo viene de ((κεφαλή, cabeza)). Oftalmólogo, de [[oído => ojo => El oído es οὖς, ὠτός: otitis.]]. Gastritis, de ((γαστήρ, estómago)). Democracia es [[gobierno de los mejores => gobierno del pueblo => El de los mejores es aristocracia.]]. Hidrógeno viene de ὕδωρ, ((agua)). Pirómano, de πῦρ, [[locura => fuego => La locura es -mano, de μανία.]].

# prefijos-griegos
caso: Un médico escribe «hipoglucemia».
r: ¿Qué le pasa al paciente? | Tiene poco azúcar en sangre | Tiene mucho azúcar en sangre => Sería hiperglucemia. | No tiene sangre => Faltaría el prefijo a- o an-.
s: ὑπό, debajo: hipo-.
s: γλυκύς, dulce: gluc-. αἷμα, sangre: -emia.
s: Por debajo de lo normal, azúcar en la sangre.
s: Una sola letra cambia el tratamiento: hiper- es por encima.
clave: Hipo, debajo. Hiper, encima. Los dos suenan parecido y son contrarios.
caza: Sin, bien, mal | Anónimo es ((sin nombre)). Eufonía es [[sonido fuerte => buen sonido => εὐ- es bien.]]. Dislexia lleva δυσ-, ((dificultad)). Otitis es [[dolor => inflamación => Dolor es -algia: otalgia.]] del oído. Televisión es un ((híbrido)): griego y [[árabe => latín => τῆλε, lejos, y *visio*.]]. Perímetro es la medida [[de dentro => de alrededor => περί, alrededor.]].

# literatura-griega
caso: Un poema empieza así: «Canta, oh diosa, la cólera de Aquiles».
r: ¿Cómo termina ese poema? | Con el entierro de Héctor | Con la caída de Troya => El caballo se cuenta en la *Odisea* y en la *Eneida*. | Con la muerte de Aquiles => Se anuncia, pero no llega a ocurrir en el poema.
s: Es la *Ilíada*. Cuenta unos cincuenta días del último año de guerra.
s: Aquiles se retira por una ofensa de Agamenón. Muere Patroclo y vuelve para vengarlo.
s: Mata a Héctor y maltrata su cuerpo.
s: Príamo va a pedírselo. Lloran juntos. El poema acaba con el funeral.
clave: Empieza con la ira y acaba con la compasión.
caza: Cantar de memoria | El verso de Homero es ((el hexámetro)). «Aquiles, el de los pies ligeros» es [[una metáfora => un epíteto => Una fórmula que se repite y ayuda a recordar.]]. El amigo al que Aquiles venga es ((Patroclo)). El rey que ofende a Aquiles es [[Príamo => Agamenón => Príamo es el rey de Troya.]]. La lírica se cantaba con ((una lira)).

# odisea-lirica
caso: Un marinero se ata al mástil y tapa con cera los oídos de los demás.
r: ¿Para qué? | Para oír a las sirenas sin morir | Para no marearse => El peligro no es el mar. | Para que no lo reconozcan => Eso lo hace en Ítaca, vestido de mendigo.
s: Las sirenas atraen con su canto y los barcos se estrellan.
s: Ulises quiere saber y también vivir: se hace atar.
s: Así vence siempre: con astucia y no con fuerza.
s: El episodio es de la *Odisea*, que cuenta diez años de vuelta.
clave: Aquiles gana con el brazo. Ulises, con la cabeza.
caza: De los dioses al yo | El origen de los dioses lo cuenta ((la *Teogonía*, de Hesíodo)). *Trabajos y días* habla de [[batallas => el campo y la justicia => Son consejos a su hermano.]]. La poeta de Lesbos es ((Safo)). Al cíclope Ulises le dice que se llama [[Aquiles => Nadie => Y así nadie acude a ayudarlo.]]. Las victorias en los juegos las cantó [[Arquíloco => Píndaro => Arquíloco se burla incluso de sí mismo.]].

# prosa-griega
caso: Dos historiadores. Uno viaja, pregunta y cuenta también lo que le parece increíble. El otro solo escribe lo que puede comprobar y busca las causas.
r: ¿Quiénes son? | Heródoto y Tucídides | Tucídides y Heródoto => El de los viajes y las anécdotas es Heródoto. | Jenofonte y Esopo => Esopo no es historiador: se le atribuyen fábulas.
s: Heródoto: guerras médicas. Lo llamaron padre de la historia.
s: Tucídides: guerra del Peloponeso, que vivió como general.
s: Uno quiere que no se olvide; el otro, que se entienda.
clave: Heródoto cuenta. Tucídides explica.
caza: Soldados, tortugas y discursos | La *Anábasis* cuenta la retirada de ((diez mil)) mercenarios. Al ver el mar gritaron [[«¡victoria!» => «¡el mar, el mar!» => θάλαττα, θάλαττα.]]. Las fábulas se atribuyen a ((Esopo)). Las *Filípicas* son de [[Lisias => Demóstenes => Contra Filipo de Macedonia.]]. Una moraleja es [[un personaje => una enseñanza => Va al final de la fábula.]].

# teatro-griego
caso: En una tragedia, todo está perdido. De pronto baja un dios con una grúa y lo arregla.
r: ¿Cómo se llama? | *Deus ex machina* | Catarsis => Es lo que siente el público: se limpia de miedo y compasión. | Hybris => Es la soberbia del héroe.
s: La grúa se llamaba μηχανή, máquina.
s: Eurípides la usó mucho.
s: Hoy se llama así a cualquier solución que cae del cielo en una película o novela.
s: Aristóteles la criticó: el final debe salir de la propia historia.
clave: Si la solución no viene de los personajes, es un dios colgado de una grúa.
caza: Una ladera llena de gente | El público se sentaba en ((el koilon)). El coro cantaba y bailaba en [[la escena => la orquestra => La escena es el edificio del fondo.]]. Las obras se hacían en honor de ((Dioniso)). Los actores eran como mucho [[diez => tres => Con máscaras hacían varios papeles.]] y eran todos ((hombres)). El canto de entrada del coro es [[el éxodo => el párodos => El éxodo es la salida.]].

# tragicos
caso: Un rey promete encontrar al asesino que ha traído la peste a la ciudad. El público sabe que es él.
r: ¿Cómo se llama ese recurso? | Ironía trágica | Coro => Es el grupo que canta y comenta. | Prólogo => Es la parte de antes de que entre el coro.
s: Es *Edipo rey*, de Sófocles.
s: Cada paso que da para saber lo acerca a su ruina.
s: Quien mira sabe más que quien actúa: por eso duele.
s: Al final se quita los ojos: cuando ve la verdad, deja de ver.
clave: La tragedia no está en lo que pasa, sino en que él no lo sabe y tú sí.
caza: Tres miradas | *La Orestíada* es de ((Esquilo)). *Medea* es de [[Sófocles => Eurípides => El que más se fija en lo que sienten las mujeres.]]. Antígona entierra a ((su hermano)) contra la ley de [[Edipo => Creonte => El rey de Tebas y tío de ella.]]. La soberbia del héroe es ((hybris)). La idea de catarsis la explica [[Platón => Aristóteles => En la *Poética*.]].

# comedia-griega
caso: Las mujeres de toda Grecia se niegan a acostarse con sus maridos hasta que firmen la paz.
r: ¿Qué obra es? | *Lisístrata* | *Las nubes* => Se burla de Sócrates y de los sofistas. | *Las ranas* => Dioniso baja al infierno a buscar un buen poeta.
s: Es de Aristófanes, de 411 a. C.
s: Atenas llevaba veinte años en guerra con Esparta.
s: Se ríe, pero pide la paz con nombres y situaciones reales.
s: Es comedia antigua: habla de política y ataca a personas vivas.
clave: Aristófanes hace reír para que la ciudad se mire.
vf: De la plaza al salón
+ Menandro escribe sobre enamorados, padres e hijos perdidos => Es la comedia nueva, ya sin política.
- La comedia nueva se burla de los políticos por su nombre => Lo hacía la antigua. En tiempos de Menandro ya no hay esa libertad.
+ Plauto y Terencio se inspiraron en Menandro => La comedia romana adapta la nueva.

# grecia
caso: En la Atenas de Pericles viven unas 300 000 personas. Votan unas 40 000.
r: ¿Quién no podía votar? | Mujeres, metecos y esclavos | Esclavos y nadie más => Tampoco las mujeres ni los extranjeros. | Los ciudadanos pobres => Los ciudadanos pobres sí votaban, y se les pagaba por asistir.
s: Ciudadano era el varón adulto, hijo de padres atenienses.
s: Los metecos, extranjeros libres, pagaban impuestos y luchaban, pero no votaban.
s: Las leyes las votaban ellos mismos en la asamblea: democracia directa.
s: Casi todos los cargos se repartían por sorteo.
clave: Más directa que la nuestra y mucho más pequeña.
caza: Dos ciudades | La primera reforma democrática es de ((Clístenes)). En Esparta la vida se centraba en [[el comercio => la guerra => Los niños iban al cuartel a los siete años.]]. Una colonia era [[un barrio de Atenas => una ciudad nueva e independiente => Unida a la de origen por la religión.]]. Ampurias, en Cataluña, fue ((una colonia griega)). La época de Pericles es la [[arcaica => clásica => El siglo V a. C.]].

# guerras-griegas
caso: En 480 a. C. la flota persa, mucho mayor, entra en un estrecho. Los barcos chocan entre sí y los griegos los hunden.
r: ¿Qué batalla es? | Salamina | Maratón => Fue en tierra, diez años antes. | Termópilas => Fue en un paso de montaña, y ganaron los persas.
s: La idea fue de Temístocles: llevarlos a un sitio estrecho.
s: En un espacio pequeño, el número estorba.
s: Es la segunda guerra médica, contra Jerjes.
s: Tras la victoria, Atenas se convirtió en la gran potencia del mar.
clave: Quien es menos elige el terreno.
caza: Y luego, entre ellos | La guerra del Peloponeso fue entre Atenas y ((Esparta)). La ganó [[Atenas => Esparta => En 404 a. C.]]. La contó ((Tucídides)). Alejandro era de [[Atenas => Macedonia => Hijo de Filipo.]] y tuvo como maestro a ((Aristóteles)). Su imperio llegó hasta [[China => la India => Al río Indo.]].

# mitos-griegos
caso: En un cuadro de Rubens, un viejo muerde a un niño.
r: ¿Quién es? | Crono | Zeus => Es el hijo que se salvó. | Hades => Es el dios de los muertos.
s: Le habían anunciado que un hijo lo quitaría del poder.
s: Se los fue tragando según nacían.
s: Rea le dio una piedra envuelta en lugar de Zeus.
s: Zeus creció, lo venció y le hizo devolver a sus hermanos. En Roma se llama Saturno.
clave: Lo que haces para evitar tu destino es lo que lo cumple.
caza: Héroes con un problema | Atenea nació de ((la cabeza de Zeus)). Prometeo robó [[el vino => el fuego => Y un águila le comía el hígado.]] a los dioses. Aracne acabó convertida en ((araña)). El Minotauro lo mató [[Heracles => Teseo => Con el hilo de Ariadna.]]. En la caja de Pandora quedó dentro [[la guerra => la esperanza => Los males salieron.]]. Los doce trabajos son de ((Heracles)).

# legado-griego
caso: En un solo día lees las palabras teatro, democracia, física, matemáticas y olimpiada.
r: ¿Qué tienen en común? | Son inventos griegos | Son inventos romanos => Llegaron a veces a través del latín, pero nacieron en griego. | Son inventos árabes => El árabe dejó otras: álgebra, algodón, alcalde.
s: Los griegos inventaron la palabra porque inventaron lo que nombra.
s: Teatro: lugar para mirar. Democracia: poder del pueblo.
s: Los Juegos se hacían en Olimpia cada cuatro años, desde 776 a. C.
s: También el alfabeto: tomaron el fenicio y le añadieron las vocales.
clave: Una lengua deja palabras donde dejó ideas.
caza: Un templo y mucho más | El Partenón está dedicado a ((Atenea)). Se construyó en tiempos de [[Alejandro => Pericles => Entre 447 y 432 a. C.]]. Está en [[el ágora => la Acrópolis => La parte alta. El ágora es la plaza.]] de Atenas. Las esculturas las dirigió ((Fidias)), y buena parte está hoy en [[Roma => Londres => En el Museo Británico. Grecia las reclama.]].
`);
