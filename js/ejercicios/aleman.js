/* Ejercicios de Alemán. El formato, en js/ejercicios.js. */
EJER('aleman', String.raw`
# lesen
caso: *Den Hund sieht das Kind.*
r: ¿Quién ve a quién? | El niño ve al perro | El perro ve al niño => *Den* es acusativo: el perro es a quien se ve. | No se puede saber => El artículo lo dice.
s: Verbo en segundo lugar: *sieht*.
s: *Den Hund*: *den* es acusativo masculino. Es el objeto.
s: *Das Kind*: queda como sujeto.
s: En alemán el objeto puede ir delante para destacarlo.
clave: El orden no dice quién hace qué. Lo dice el artículo.
caza: Der Satz | El verbo conjugado va en ((segundo lugar)). En *Ich rufe dich an*, el verbo es [[rufen => anrufen => El prefijo está al final.]] y quiere decir ((llamar por teléfono)). *Bekommen* es [[convertirse => recibir => Convertirse es *werden*.]]. Al traducir al español el orden ((puede cambiar)).

# lange-woerter
caso: *Krankenhausparkplatz.*
r: ¿Qué es? | El aparcamiento del hospital | El hospital del parque => La última pieza es *Platz*, sitio. | El enfermo del aparcamiento => *Krankenhaus* es una sola idea: hospital.
s: Lee desde atrás: *Platz*, sitio.
s: *Parkplatz*: sitio para aparcar.
s: *Krankenhaus*: casa de enfermos, hospital.
s: La última palabra dice qué es y da el género: *der Platz*, luego *der Krankenhausparkplatz*.
clave: La última pieza manda; las de delante explican.
caza: Konnektoren | *Trotzdem* quiere decir ((sin embargo)). *Deshalb* anuncia [[una causa => una consecuencia => La causa va con *weil* o *denn*.]]. Con *denn* el verbo [[va al final => no cambia de sitio => El que lo manda al final es *weil*.]]. *Obwohl* es ((aunque)).

# kasus
caso: *Ich gebe ___ Mann das Buch.*
r hueco: Ich gebe [dem] Mann das Buch.
s: Quién da: *ich*. Nominativ.
s: Qué doy: *das Buch*. Akkusativ.
s: A quién: *Mann*. Dativ.
s: Dativ masculino: *der* pasa a *dem*.
clave: Quién, *der*. Qué, *den*. A quién, *dem*.
caza: Wer, wen, wem | Ich sehe [[der => den => Acusativo masculino.]] Mann. Die Frau ((ist)) nett. Ich helfe [[die => der => *Helfen* pide dativo: *der Frau*.]] Frau. Ich kaufe ((das)) Buch. Das ist das Auto ((des)) Vaters. Ich habe [[ein => einen => *Hund* es masculino y va en acusativo.]] Hund.

# praepositionen
caso: *Die Lampe hängt über ___ Tisch.* La lámpara está ahí, quieta.
r hueco: Die Lampe hängt über [dem] Tisch.
s: *Über* puede llevar acusativo o dativo.
s: Pregunta: ¿se mueve hacia allí o está? Está: dativo.
s: *Der Tisch*, en dativo, *dem Tisch*.
s: Si la cuelgas tú: *Ich hänge die Lampe über den Tisch*.
clave: Movimiento, acusativo. Quieto, dativo.
caza: Immer ein Kasus | Das Geschenk ist für [[dir => dich => *Für* pide acusativo.]]. Ich fahre mit [[den => dem => *Mit* pide dativo.]] Bus. Er kommt aus ((der)) Schweiz. Ich gehe in ((die)) Schule. Das ist ein [[gut => guter => Con *ein* el adjetivo enseña el género: *der Film*.]] Film.

# vergleichen
caso: *Mein Bruder ist ___ (alt) ___ ich.* Tiene 20 y tú 17.
r hueco: Mein Bruder ist [älter als] ich.
s: Comparativo: -er. *Alt* es corto y añade diéresis: *älter*.
s: Diferencia: *als*.
s: Si fuera igual: *so alt wie ich*.
s: *Mehr alt* no existe.
clave: Distinto, *als*. Igual, *so… wie*.
caza: Genus und Vergleich | Las palabras en -ung son ((femeninas)). Las que acaban en -chen son [[femeninas => neutras => *Das Mädchen*.]]. *Gut, besser*, ((am besten)). Er läuft schneller [[wie => als => Hay diferencia.]] ich. Sie ist so groß [[als => wie => Es una igualdad.]] ihre Mutter. Este coche es más caro: das Auto ist ((teurer)).

# zeit-verneinung
caso: Dices que no tienes coche.
r hueco: Ich habe [kein] Auto.
s: Hay un nombre sin artículo o con *ein*: se niega con *kein*.
s: *Das Auto* es neutro: *kein*, sin terminación.
s: Con un masculino: *keinen Hund*.
s: *Nicht* niega verbos y adjetivos: *Das Auto ist nicht teuer*.
clave: Si en positivo dirías *ein*, en negativo *kein*.
caza: Wann? | ((Um)) acht Uhr. [[Im => Am => Con los días, *am*.]] Montag. ((Im)) Sommer. Ich wohne [[vor => seit => Sigue: *seit* y presente.]] drei Jahren hier. ((Vor)) zwei Jahren war ich in Berlin. Ich komme [[nach => in => Dentro de.]] zehn Minuten.

# verben
caso: *Gestern ___ wir nach Köln ___ (fahren).*
r: ¿Qué falta? | sind / gefahren | haben / gefahren => *Fahren* indica cambio de lugar: *sein*. | sind / gefahrt => Es irregular: *gefahren*.
s: Perfekt: auxiliar en segundo lugar y participio al final.
s: Ir de un sitio a otro lleva *sein*: *sind*.
s: *Fahren* es fuerte: ge- y -en, *gefahren*.
s: Un verbo regular: *machen, gemacht*.
clave: Si vas de A a B, *sein*. Casi todo lo demás, *haben*.
caza: Gestern | Ich [[bin => habe => *Essen* lleva *haben*.]] Pizza gegessen. Er ((ist)) nach Hause gegangen. Wir haben viel [[gelernen => gelernt => Es regular.]]. Gestern ((war)) ich krank. Ich [[hatte => habe => Perfekt: *haben* en presente.]] heute gut geschlafen. Sie ((hatte)) keine Zeit.

# passiv-konjunktiv
caso: Pasa a pasiva: *Der Arzt untersucht den Patienten.*
r hueco: Der Patient [wird] vom Arzt untersucht.
s: *Den Patienten*, acusativo, pasa a sujeto: *der Patient*.
s: *Werden* en presente, tercera: *wird*.
s: El participio va al final: *untersucht*.
s: Quien lo hace: *von* y dativo, *vom Arzt*.
clave: *Werden* en segundo lugar y participio al final.
caza: Drei Aufgaben | *Ich werde Arzt* quiere decir ((voy a ser médico, me hago médico)). *Ich werde arbeiten* es [[pasiva => futuro => Lleva infinitivo al final.]]. Wenn ich Zeit [[habe => hätte => Es irreal: Konjunktiv II.]], würde ich reisen. Ich ((würde)) gern mehr schlafen. Das Haus wird [[bauen => gebaut => La pasiva lleva participio.]].

# infinitiv
caso: *Hier ___ man nicht rauchen.* Está prohibido.
r hueco: Hier [darf] man nicht rauchen.
s: *Dürfen* es tener permiso.
s: *Nicht dürfen*: prohibido.
s: *Nicht müssen* quiere decir que no hace falta.
s: Con *man*, tercera del singular: *darf*.
clave: *Darf nicht*, prohibido. *Muss nicht*, no es necesario.
caza: Mit oder ohne zu | Ich will Deutsch [[zu lernen => lernen => Con modal, sin *zu*.]]. Ich versuche, Deutsch ((zu lernen)). Heute [[ich gehe => gehe ich => El verbo se queda en segundo lugar.]] ins Kino. ((Ich möchte)) einen Kaffee. Es ist wichtig, viel [[lesen => zu lesen => Tras *es ist wichtig*, con *zu*.]].

# feste-praepositionen
caso: Dices que tienes ganas de que lleguen las vacaciones.
r hueco: Ich freue mich [auf] die Ferien.
s: *Sich freuen auf*: algo que aún no ha llegado.
s: *Sich freuen über*: algo que ya tienes. *Ich freue mich über das Geschenk*.
s: La preposición se aprende pegada al verbo.
clave: *Auf* mira hacia delante; *über*, a lo que ya está aquí.
caza: Verb und Präposition | Ich warte [[für => auf => No es como en inglés.]] den Bus. Ich denke ((an)) dich. Ich träume [[mit => von => Soñar con.]] der Reise. Er wäscht ((sich)). Ich wasche [[mich => mir => Hay otro objeto, las manos: dativo.]] die Hände.

# schreiben
caso: Une con *weil*: *Ich bleibe zu Hause. Ich bin krank.*
r hueco: Ich bleibe zu Hause, weil [ich krank bin].
s: *Weil* manda el verbo al final.
s: *Bin* viaja desde el segundo sitio hasta el último.
s: Con *denn* no se movería: *denn ich bin krank*.
s: Delante de *weil* va siempre una coma.
clave: *Weil, dass, obwohl, wenn, ob*: el verbo, al fondo.
caza: Wo steht das Verb? | Ich glaube, dass er [[kommt morgen => morgen kommt => Con *dass*, al final.]]. Es regnet, deshalb [[ich bleibe => bleibe ich => *Deshalb* ocupa el primer sitio.]] hier. Ich weiß nicht, ((ob)) sie Zeit hat. Er ist müde, ((aber)) er arbeitet. Er fragt, wo [[wohne ich => ich wohne => Es una pregunta contada.]].

# zweck-relativ
caso: *Ich lerne Deutsch, ___ in Berlin ___ arbeiten.*
r: ¿Qué falta? | um / zu | damit / zu => *Damit* lleva sujeto y verbo conjugado. | für / zu => *Für* va con un nombre.
s: El sujeto es el mismo: yo aprendo y yo trabajaré.
s: Mismo sujeto: *um… zu* con infinitivo.
s: Distinto sujeto: *damit*. *Ich spreche langsam, damit du mich verstehst*.
clave: Uno solo, *um… zu*. Dos, *damit*.
caza: Als, wenn, der, dem | [[Wenn => Als => Una sola vez en el pasado.]] ich klein war, lebte ich in Rom. ((Wenn)) es regnet, bleibe ich hier. Der Mann, ((der)) dort steht, ist mein Lehrer. Der Mann, mit [[der => dem => *Mit* pide dativo.]] ich spreche, ist nett. Das Buch, [[die => das => *Buch* es neutro.]] ich lese, ist gut.

# wortschatz
caso: *Ich verstehe nur Bahnhof.*
r: ¿Qué quiere decir? | No entiendo nada | Solo conozco la estación => Es la traducción palabra por palabra. | Quiero ir a la estación => No habla de viajar.
s: Palabra a palabra: solo entiendo estación.
s: Es una frase hecha.
s: Otras: *Schwein haben*, tener suerte; *die Daumen drücken*, cruzar los dedos.
clave: Si no tiene sentido literal, es una expresión.
caza: Wörter bauen | Quien enseña, de *lehren*, es ((der Lehrer)). Lo que se puede leer es [[lesung => lesbar => -bar es que se puede.]]. De *wohnen* sale ((die Wohnung)). Lo contrario de *glücklich* es ((unglücklich)). *Wer* quiere decir [[dónde => quién => Dónde es *wo*.]]. *Also* quiere decir [[también => así que => También es *auch*.]].

# themen
caso: *Sie hat das Abitur bestanden.*
r: ¿Qué le ha pasado? | Ha aprobado el bachillerato | Ha suspendido el bachillerato => Suspender es *durchfallen*. | Ha dejado el instituto => No dice que se vaya.
s: *Das Abitur* es el examen final del instituto.
s: *Bestehen* es aprobar.
s: *Das Gymnasium* es un instituto, no un gimnasio.
clave: *Gymnasium* es para estudiar. El gimnasio es *das Fitnessstudio*.
caza: Umwelt und Medien | El cambio climático es ((der Klimawandel)). Separar la basura es Müll [[sammeln => trennen => *Sammeln* es recoger.]]. El móvil es [[das Mobil => das Handy => Parece inglés y no lo es.]]. Descargar es ((herunterladen)). Unas prácticas son [[die Praktik => das Praktikum => Neutro.]].

# aufsatz
caso: Escribes a tu amiga Lena para contarle un viaje.
r: ¿Cómo la tratas? | De *du* | De *Sie* => Es para desconocidos y para el trabajo. | De *ihr* => Es para varias personas.
s: A una amiga, *du*: *Liebe Lena, wie geht es dir?*
s: A una empresa, *Sie*: *Sehr geehrte Damen und Herren*.
s: No se mezclan en un mismo texto.
clave: Decide el tratamiento antes de la primera línea.
caza: Vier Blöcke | El orden es Einleitung, Vorteile, ((Nachteile)), Schluss. *Einerseits* va con ((andererseits)). La conclusión empieza con [[zuerst => zum Schluss => *Zuerst* es primero.]]. *Ich finde, dass Handys* [[sind nützlich => nützlich sind => Con *dass* el verbo cierra la frase.]].

# korrigieren
caso: *Gestern ich habe mit mein freund gespielt.*
r: ¿Cuál es la frase corregida? | Gestern habe ich mit meinem Freund gespielt | Gestern ich habe mit meinem Freund gespielt => El verbo tiene que ir en segundo lugar. | Gestern habe ich mit mein Freund gespielt => *Mit* pide dativo: *meinem*.
s: Verbo: *gestern* ocupa el primer sitio, así que *habe* va segundo.
s: Caso: *mit* pide dativo, *meinem*.
s: Mayúscula: *Freund* es un nombre.
s: Participio al final: bien.
clave: Cuatro lupas: verbo, caso, mayúsculas y comas.
caza: Fertige Formeln | ((Heutzutage)) haben alle ein Handy. Ich bin der Meinung, dass das [[ist gut => gut ist => Verbo al final.]]. ((Außerdem)) ist es billig. ((Zusammenfassend)) kann man sagen, dass es Vorteile gibt. Die [[schule => Schule => Los nombres llevan mayúscula.]] ist groß.
`);
