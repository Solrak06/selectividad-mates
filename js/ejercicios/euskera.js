/* Ejercicios de Euskera, explicados en castellano. El formato, en js/ejercicios.js. */
EJER('euskera', String.raw`
# testua
caso: *Testuak mugikorrei buruz hitz egiten du. Egilearen ustez, eskolan ez dira behar.*
r: ¿Cuál es la *iritzia*, la opinión? | En clase no hacen falta los móviles | Los móviles => Es *gaia*, el tema: una etiqueta. | El texto habla de móviles => Dice de qué trata, no qué piensa.
s: *Mugikorrei buruz*: sobre los móviles. *Buruz* es sobre y marca el tema.
s: *Egilearen ustez*: según quien escribe. Marca la opinión.
s: *Eskolan*: en la escuela. *Ez dira behar*: no hacen falta.
s: Así que el tema va con *buruz* y la opinión, con *ustez*.
clave: *Buruz*, el tema. *Ustez*, la opinión.
caza: Palabras del enunciado | *Gaia* es ((el tema)). *Laburpena* es [[la opinión => el resumen => *Labur* es corto.]]. *Egitura* es ((la estructura)). *Azalpena* es ((la explicación)). Un *testu argudiatzailea* quiere [[contar una historia => convencer => Contar es *narratiboa*.]].

# lokailuak
caso: *Euria ari du. ___, mendira joango gara.* Llueve y aun así vais al monte.
r hueco: Euria ari du. [Hala ere], mendira joango gara.
s: Las dos ideas chocan: sin embargo.
s: Hay dos frases separadas por un punto: *hala ere*.
s: *Baina* iría dentro de la misma frase: *Euria ari du, baina mendira joango gara*.
s: *Beraz* sería por eso: diría lo contrario.
clave: Tras un punto, *hala ere*. Tras una coma, *baina*.
caza: Señales | *Beraz* quiere decir ((por tanto)). *Gainera* quiere decir [[al final => además => Al final es *azkenik*.]]. *Sarrera* es ((la introducción)). *Ondorioa* es [[el desarrollo => la conclusión => El desarrollo es *garapena*.]]. En euskera el verbo suele ir ((al final)).

# idazlana
caso: Escribes a la directora de tu instituto para pedir información.
r: ¿Cómo te despides? | Adeitasunez | Musu bat => Es un beso: para amigos. | Gero arte => Es hasta luego.
s: Correo formal: saludo respetuoso, petición y despedida.
s: *Jakin nahi nuke*: me gustaría saber. Es más suave que *jakin nahi dut*.
s: *Kaixo* es para la gente cercana.
s: *Adeitasunez* equivale a atentamente.
clave: Decide el registro antes de saludar.
caza: Fórmulas | Para empezar: ((gaur egun)), hoy en día. Para opinar: ((nire ustez)). Para dos lados: *alde batetik*… [[azkenik => bestetik => De un lado y de otro.]]. Para poner un ejemplo: ((adibidez)). Para cerrar: [[hala ere => laburbilduz => *Hala ere* es sin embargo.]].

# deklinabidea
caso: *Etxe* es casa. Quieres decir: voy a casa.
r hueco: [Etxera] noa.
s: Hacia un lugar: *-ra*.
s: *Etxe* y *-ra*: *etxera*.
s: Dentro: *etxean*. Saliendo: *etxetik*. De la casa: *etxeko*.
s: La terminación hace el trabajo de la preposición.
clave: *-an* estoy, *-ra* voy, *-tik* vengo.
caza: Lugares y personas | *Mendian* quiere decir ((en el monte)). *Mendira* quiere decir [[desde el monte => al monte => Desde es *-tik*.]]. *Bilbotik* es ((desde Bilbao)). *Amari* es [[con mamá => a mamá => Con mamá es *amarekin*.]]. *Amaren etxea* es ((la casa de mamá)).

# ergatiboa
caso: *Mikel___ liburua irakurri du.*
r hueco: [Mikelek] liburua irakurri du.
s: Alguien hace algo a algo: Mikel lee un libro.
s: Quien lo hace lleva *-k*.
s: *Mikel* acaba en consonante: se añade *-ek*.
s: *Ane* acaba en vocal: *Anek*. En *Mikel etorri da* no hay *-k*: nadie hace nada a nada.
clave: Si hay un qué, quien actúa lleva *-k*.
caza: Con *-k* o sin ella | [[Ane => Anek => Come algo.]] sagarra jan du. ((Ane)) etorri da. [[Mutilak => Mutilek => Varios que hacen algo: *-ek*.]] pilota ekarri dute. ((Mutilak)) etorri dira. En *Mutilak pilota ekarri du*, quien la trae es ((uno solo)).

# aditza
caso: *Nik liburuak ___ (erosi).* Yo he comprado los libros.
r hueco: Nik liburuak erosi [ditut].
s: Quién lo hace: *nik*, yo. Tipo *nor-nork*.
s: Qué: *liburuak*, varios.
s: Con uno: *dut*. Con varios: *ditut*.
s: El auxiliar cuenta cuántas cosas hay.
clave: *Dut*, una. *Ditut*, varias.
caza: Elegir el auxiliar | Ni etorri [[dut => naiz => No hay ningún qué: *nor*.]]. Nik sagarra jan ((dut)). Gu etorri ((gara)). Zuk filma ikusi [[duzue => duzu => *Duzue* es para vosotros.]]. En *dizut*, la *-t* final es ((yo)) y *zu* es [[él => a ti => Yo te lo.]].

# aldiak
caso: *Bihar Donostiara ___ (joan) naiz.*
r hueco: Bihar Donostiara [joango] naiz.
s: *Bihar* es mañana: futuro.
s: El futuro se hace con el participio y *-ko* o *-go*.
s: *Joan* acaba en n: *-go*. *Joango*.
s: *Ikusi* haría *ikusiko*. Costumbre: *joaten naiz*.
clave: Tras n, *-go*. Tras vocal, *-ko*.
caza: Raíz, terminación y auxiliar | *Egunero irakurtzen dut* habla de ((una costumbre)). *Gaur irakurri dut* habla de [[mañana => algo ya hecho => *Gaur* es hoy.]]. *Atzo ikusi* [[dut => nuen => Con *atzo*, ayer, el auxiliar va en pasado.]]. *Bihar ikusiko* ((dut)).

# nori
caso: *Niri liburuak gustatzen ___.* Me gustan los libros.
r hueco: Niri liburuak gustatzen [zaizkit].
s: Lo que gusta es el sujeto: *liburuak*, varios.
s: A quién: *niri*, a mí.
s: Con uno: *zait*. Con varios: *zaizkit*.
s: La pieza *-zki-* avisa de que son varios.
clave: *Zait* con uno; *-zki-* con varios.
caza: Dar y gustar | *Dizut* es ((yo te lo)). *Didazu* es [[yo te lo => tú me lo => Al revés que *dizut*.]]. *Diot* es ((yo se lo)). Aneri musika gustatzen [[zait => zaio => A ella.]]. Kafea ((gustatzen zait)).

# perpausak
caso: Pasa a negativa: *Nik kafea edan dut.*
r hueco: Nik [ez dut] kafea edan.
s: En la negativa, el auxiliar salta delante del participio.
s: Va pegado a *ez*: *ez dut*.
s: El participio se queda al final: *edan*.
s: Es uno de los errores más comunes al escribir.
clave: *Ez* tira del auxiliar.
caza: Una cola para cada idea | *Uste dut* etorriko [[den => dela => «Que», después de creer: *-la*.]]. *Ez dakit* etorriko ((den)). Euria egiten ((duelako)) geratu naiz. *Nor etorri da?* — [[Etorri da Ane => Ane etorri da => La respuesta va justo delante del verbo.]].

# baldintza-helburua
caso: *Denbora badut, etorriko naiz.*
r: ¿Qué quiere decir? | Si tengo tiempo, vendré | Tengo tiempo y vendré => *Ba-* aquí es la condición. | Aunque tenga tiempo, no vendré => Aunque se hace con *arren* o *nahiz eta*.
s: *Badut*: *ba-* delante del auxiliar *dut*. Si tengo.
s: *Etorriko naiz*: futuro, vendré.
s: La condición va pegada al verbo, no suelta como en castellano.
clave: Busca *ba-* al principio del verbo.
caza: Para, que, aunque | *Ikasteko* quiere decir ((para aprender)). *Ikusi dudan filma* es [[cuando vi la película => la película que he visto => La *-n* es el que.]]. *Euria egin arren* es ((aunque llueva)). *Liburua erosteko* es [[al comprar el libro => para comprar el libro => *-teko*, para.]].

# konparatu
caso: *Ane Mikel ___ altuagoa da.*
r hueco: Ane Mikel [baino] altuagoa da.
s: Comparación de desigualdad: *baino* y *-ago*.
s: *Baino* va detrás de la persona con quien comparas: *Mikel baino*.
s: Para igualdad: *Mikel bezain altua*.
s: El más alto: *altuena*. Demasiado: *altuegia*.
clave: *Baino* con *-ago*; *bezain* sin nada.
caza: Poder, querer, mandar | *Behar dut* es ((necesito)). *Nahi dut* es [[puedo => quiero => Puedo va con *ahal*.]]. *Ezin naiz etorri* es [[no quiero venir => no puedo venir => *Ezin* es no poder.]]. *Ez dago dirurik*: la terminación *-rik* sale ((en la negativa)).

# hitzak
caso: *Liburu* es libro. *-tegi* es lugar.
r: ¿Qué es *liburutegi*? | Biblioteca | Librero => Una persona llevaría *-zale* o *-saltzaile*. | Librito => El diminutivo es *liburuxka*.
s: Separa las piezas: *liburu* y *-tegi*.
s: *-tegi*, lugar: donde están los libros.
s: *-tasun* hace nombres: *askatasun*, libertad.
s: *-garri*: que produce. *Ikusgarri*, espectacular.
clave: Dos piezas conocidas dan una palabra nueva.
caza: Temas de examen | *Klima-aldaketa* es ((el cambio climático)). *Kutsadura* es [[el reciclaje => la contaminación => Reciclar es *birziklatu*.]]. *Pasahitza* es ((la contraseña)). *Azterketa gainditu dut* es [[he suspendido => he aprobado el examen => *Gainditu* es superar.]]. *Hanka sartu* es ((meter la pata)).

# hizkuntza-gizartea
caso: *Eliza*, *liburu* y *gaztelu* se parecen a palabras latinas o romances. La frase, en cambio, se construye con *-k*, *-ri* y *-ko*.
r: ¿Qué demuestra eso? | Tomó palabras, no la gramática | El euskera viene del latín => Su gramática no se parece y ya se hablaba antes. | El latín viene del euskera => No hay ningún dato que lo apoye.
s: Las palabras se prestan con facilidad: *eliza*, *liburu*.
s: La gramática casi nunca se presta.
s: La del euskera no tiene parientes conocidos.
s: Se cree que es la continuación de la lengua de los aquitanos.
clave: Para saber de dónde viene una lengua se mira la gramática.
caza: Una isla | El castellano es una lengua ((indoeuropea)). El euskera es [[romance => una lengua aislada => Sin familia conocida.]]. El primer libro impreso en euskera es de ((Bernat Etxepare)), de [[1968 => 1545 => En 1968 nace el batua.]].

# batua
caso: En 1968 un grupo se reúne en Arantzazu y acuerda una forma común para escribir.
r: ¿Qué nace ahí? | El euskara batua | Euskaltzaindia => La Academia es de 1919. | El Estatuto => Es de 1979.
s: Cada dialecto escribía a su manera.
s: La Academia encarga la propuesta a Koldo Mitxelena.
s: Sirve para la escuela, los medios y la administración.
s: Los euskalkiak, los dialectos, siguen vivos.
clave: El batua une la escritura; no borra los dialectos.
caza: Saber no es usar | La Academia es de ((1919)). El dialecto de Bizkaia es el ((occidental)). Saber euskera y hablarlo son [[lo mismo => cosas distintas => Conocimiento y uso.]]. La ley de normalización es de [[1968 => 1982 => Después del Estatuto.]].

# literatura-eus
caso: *«Nire aitaren etxea defendituko dut».* El poeta dice que perderá las manos y los brazos, y seguirá.
r: ¿Qué es la casa? | Todo lo que recibe y defiende: su lengua y su pueblo | Una vivienda que quiere vender su familia => Nadie se deja la vida por una venta: es un símbolo. | La cárcel donde está encerrado el autor => No aparece ninguna cárcel.
s: Es de Gabriel Aresti, de *Harri eta herri*, de 1964.
s: Contra los lobos, la sequía, la usura, la justicia: enumeración.
s: Pierde las armas, las manos, los brazos: gradación.
s: El final: él morirá y la casa seguirá en pie.
clave: Cada pérdida hace más fuerte la casa.
caza: De Etxepare a Aresti | *Linguae Vasconum Primitiae* es de ((Etxepare)). *Gero*, de 1643, es de [[Lizardi => Axular => Contra dejarlo todo para luego.]]. Lizardi y Lauaxeta escriben ((poesía lírica)) antes de la guerra. Aresti es [[un autor religioso => un poeta social => De los años sesenta.]].

# narrativa-eus
caso: Una persona sube a un escenario. Le dan un tema y una melodía. Segundos después canta unos versos rimados que nadie había oído.
r: ¿Qué es? | Bertsolaritza | Teatro leído => No hay ningún texto escrito. | Un recital => En un recital el poema ya existe.
s: Quien improvisa es *bertsolari*.
s: Tiene que respetar medida, rima y melodía.
s: Piensa primero el final, que es lo más fuerte, y construye hacia él.
s: Es literatura oral, y sigue llenando pabellones.
clave: Se empieza a pensar por el final.
caza: Novela | *Leturiaren egunkari ezkutua* es de ((Txillardegi)). *Obabakoak* es de [[Saizarbitoria => Bernardo Atxaga => De 1988.]]. *Obabakoak* quiere decir ((los de Obaba)). *Bilbao-New York-Bilbao* es de ((Kirmen Uribe)). Mariasun Landa es conocida por [[el bertso => la literatura infantil => Y juvenil.]].
`);
