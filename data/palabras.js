/* De dónde vienen las palabras, para «Preguntar»: «etimología de democracia», «qué significa filo- en griego», «palabras con la raíz bio», «qué quiere decir casus belli». Lo lee js/cerebro.js.
   ETIMOS: formas, separadas por comas (con guion delante, solo al final; con guion detrás, solo al principio) | g o l (griego o latín) | la palabra original | qué significa | ejemplos
   LATINISMOS: expresión; otra forma | qué significa | un ejemplo */
window.PALABRAS = { ETIMOS: String.raw`
a-, an- | g | ἀ-, ἀν- | sin, falta de | afónico, analfabeto, anónimo, anemia, ateo, apatía, anarquía, amorfo
ana- | g | ἀνά | hacia arriba, de nuevo | anagrama, análisis, anatomía
anfi- | g | ἀμφί | a los dos lados, alrededor | anfibio, anfiteatro
anti- | g | ἀντί | contra | antídoto, antipatía, antibiótico, antítesis
apo- | g | ἀπό | lejos de, desde | apogeo, apócrifo, apóstol
archi-, arqui-, arci-, arz- | g | ἀρχι- | el primero, el que manda | archipiélago, arquitecto, arcipreste, arzobispo
auto- | g | αὐτός | uno mismo | autógrafo, autonomía, autobiografía, autodidacta, automóvil
cata- | g | κατά | hacia abajo | catálogo, catástrofe, catarata
dia- | g | διά | a través de | diámetro, diálogo, diagonal, diáfano
di- | g | δι- | dos | dilema, díptero, dipolo, dióxido
dis- | g | δυσ- | mal, con dificultad | dislexia, dispepsia, disnea
endo- | g | ἔνδον | dentro | endoscopia, endogamia, endocrino
ecto- | g | ἐκτός | fuera | ectoplasma, ectoparásito
exo- | g | ἔξω | fuera | éxodo, exotérmico, exótico
epi- | g | ἐπί | encima | epidermis, epitafio, epidemia, epicentro
eu-, ev- | g | εὖ | bien | eufonía, eutanasia, euforia, evangelio, eufemismo
hemi- | g | ἡμι- | medio | hemisferio, hemiciclo
hiper- | g | ὑπέρ | por encima, demasiado | hipertensión, hipérbole, hipermercado
hipo- | g | ὑπό | debajo, poco | hipotensión, hipótesis, hipodérmico, hipotermia, hipocresía
macro- | g | μακρός | grande, largo | macrocosmos, macroeconomía
mega-, megalo- | g | μέγας | grande | megáfono, megalomanía, megalito, megalópolis
meta- | g | μετά | más allá, cambio | metáfora, metamorfosis, metafísica
micro- | g | μικρός | pequeño | microscopio, microbio, micrófono
mono-, mon- | g | μόνος | uno solo | monólogo, monarquía, monopolio, monoteísmo
neo- | g | νέος | nuevo | neologismo, neolítico, neófito
oligo-, olig- | g | ὀλίγος | poco, pocos | oligarquía, oligopolio, oligoelemento
paleo- | g | παλαιός | antiguo | paleolítico, paleontología, paleografía
pan-, panto-, pant- | g | πᾶς, παντός | todo | panorama, panteón, pantomima, pandemia, panteísmo
para- | g | παρά | al lado de, contra | paralelo, parásito, paradoja, parafarmacia
peri- | g | περί | alrededor | perímetro, periscopio, periferia, pericardio
poli- | g | πολύς | muchos | polígono, politeísmo, poliglota, polisemia, polifonía, polígamo, polinomio
pro- | g | πρό | delante, antes | prólogo, pronóstico, programa
proto- | g | πρῶτος | primero | prototipo, protagonista, protozoo
seudo-, pseudo- | g | ψευδής | falso | seudónimo, seudópodo
sin-, sim- | g | σύν | con, juntos | sinfonía, simpatía, síntesis, sincronía, sinónimo, simbiosis
tele- | g | τῆλε | lejos | teléfono, telescopio, telepatía, telegrama, televisión
hemero- | g | ἡμέρα | día | hemeroteca
tri- | g | τρεῖς, τρι- | tres | triángulo, trilogía, trípode
tetra- | g | τέτταρες | cuatro | tetraedro, tetralogía, tetrápodo
penta- | g | πέντε | cinco | pentágono, pentagrama
hexa- | g | ἕξ | seis | hexágono, hexámetro, hexaedro
hepta- | g | ἑπτά | siete | heptágono, heptasílabo
octo-, octa- | g | ὀκτώ | ocho | octógono, octosílabo, octaedro
deca- | g | δέκα | diez | década, decálogo, decaedro, decálitro
kilo- | g | χίλιοι | mil | kilómetro, kilogramo
acro | g | ἄκρος | alto, en el extremo | acrópolis, acróbata, acrofobia, acrónimo
aero | g | ἀήρ | aire | aeropuerto, aeronave, aeróbic, aerofagia
agogia, agogo, agog | g | ἄγω | conducir, guiar | pedagogo, demagogo, pedagogía, demagogia
algia, alg | g | ἄλγος | dolor | nostalgia, neuralgia, analgésico, lumbalgia
andro, andr | g | ἀνήρ, ἀνδρός | hombre, varón | andrógino, androide, poliandria
antropo, antrop | g | ἄνθρωπος | ser humano | antropología, filántropo, misántropo, antropófago
arqueo | g | ἀρχαῖος | antiguo | arqueología, arqueólogo
arquia, arca, arqu | g | ἀρχή | mando, principio | monarquía, oligarquía, anarquía, patriarca, monarca, jerarquía
astro, aster | g | ἄστρον | estrella | astronomía, astronauta, asterisco, astrología, asteroide
biblio | g | βιβλίον | libro | biblioteca, bibliografía, bibliófilo
bio, bios, bi | g | βίος | vida | biología, biografía, microbio, anfibio, biosfera, simbiosis
caco | g | κακός | malo | cacofonía, cacografía
cali | g | κάλλος | belleza | caligrafía
cardio, cardi | g | καρδία | corazón | cardiología, taquicardia, electrocardiograma, cardiólogo
cefalo, cefal | g | κεφαλή | cabeza | cefalea, encéfalo, bicéfalo, cefalópodo
ciclo, cicl | g | κύκλος | círculo, rueda | bicicleta, hemiciclo, ciclón, triciclo
cinemato, cinema, cine, cinet | g | κίνημα, κινέω | movimiento | cinematógrafo, cinética, cinemática
cito, cit | g | κύτος | hueco, célula | citología, citoplasma, leucocito
cosmo, cosm | g | κόσμος | orden, mundo | cosmología, cosmonauta, cosmopolita, microcosmos, cosmos
cracia, crata, crat | g | κράτος | poder, gobierno | democracia, aristocracia, burocracia, autócrata, demócrata, teocracia, plutocracia, tecnocracia
cripto, cript | g | κρυπτός | escondido | criptografía, cripta, criptograma
cromo, cromat, croma, crom | g | χρῶμα | color | cromático, monocromo, cromosoma, policromía
crono, cron | g | χρόνος | tiempo | cronología, cronómetro, sincronía, crónica, anacronismo, diacronía
dactilo, dactil | g | δάκτυλος | dedo | dactilar, pterodáctilo, dactilografía
demo, dem | g | δῆμος | pueblo | democracia, demografía, epidemia, demagogia, pandemia, endemia
dermato, dermat, dermis, derm | g | δέρμα | piel | dermatología, epidermis, dermatitis, dermatólogo
dinamo, dinam | g | δύναμις | fuerza | dinámica, dinamita, dinamo, aerodinámica
didact | g | διδάσκω | enseñar | didáctica, autodidacta
doxo, doxa, dox, doja | g | δόξα | opinión | ortodoxo, heterodoxo, paradoja, ortodoxia
eco | g | οἶκος | casa | ecología, economía, ecosistema
edro, edr | g | ἕδρα | asiento, cara | poliedro, tetraedro, hexaedro
etno | g | ἔθνος | pueblo, raza | etnología, etnografía
etim | g | ἔτυμος | verdadero | etimología
fago, fagia, fag | g | φαγεῖν | comer | antropófago, bacteriófago, esófago, sarcófago, disfagia
filo, filia, fil | g | φίλος | amigo, que ama | filosofía, bibliófilo, filántropo, filología, cinéfilo, filarmónico
fobia, fobo, fob | g | φόβος | miedo | claustrofobia, xenofobia, agorafobia, hidrofobia, xenófobo, acrofobia
fono, fonia, fon | g | φωνή | voz, sonido | teléfono, sinfonía, micrófono, fonética, eufonía, polifonía, afonía, fonema
foto, fot | g | φῶς, φωτός | luz | fotografía, fotosíntesis, fotón, fotofobia
fisio, fisi, fis | g | φύσις | naturaleza | fisiología, física, fisioterapia, metafísica
gamia, gamo, gam | g | γάμος | matrimonio, unión | poligamia, monógamo, bigamia, endogamia, polígamo
gastro, gastr | g | γαστήρ | estómago, vientre | gastronomía, gastritis, gastroenteritis
geno, genesis, genes, gene, gen, genia | g | γένος, γίγνομαι | origen, nacer | genética, génesis, genealogía, patógeno, hidrógeno, oxígeno
geo | g | γῆ | tierra | geografía, geología, geometría, apogeo, geólogo
geronto, geri | g | γέρων, γῆρας | anciano, vejez | gerontología, geriatría
gineco, gin | g | γυνή, γυναικός | mujer | ginecología, misógino, andrógino, ginecólogo
glosa, gloto, glota | g | γλῶσσα, γλῶττα | lengua | poliglota, glosario, epiglotis
gono, gonia, gon | g | γωνία | ángulo | polígono, hexágono, diagonal, trigonometría, pentágono
grafo, grafia, graf, grama | g | γράφω | escribir, dibujar | geografía, autógrafo, telegrama, ortografía, biografía, programa, caligrafía, fotografía, pentagrama
helio | g | ἥλιος | sol | heliocéntrico, helio, heliotropo
hemato, hemo, emia | g | αἷμα | sangre | hematología, hemorragia, hemoglobina, anemia, leucemia, hematoma
hetero | g | ἕτερος | otro, distinto | heterogéneo, heterosexual, heterodoxo
hidro, hidr | g | ὕδωρ | agua | hidrógeno, hidroavión, deshidratar, hidráulica, hidrofobia
hipno | g | ὕπνος | sueño | hipnosis, hipnotizar
hipo | g | ἵππος | caballo | hipopótamo, hipódromo, hípica
homo, homeo | g | ὁμός | igual | homogéneo, homónimo, homosexual, homólogo
iatria, iatra, iatr | g | ἰατρός | médico | pediatra, psiquiatra, geriatría, pediatría, psiquiatría
icono | g | εἰκών | imagen | iconografía, iconoclasta, icono
iso | g | ἴσος | igual | isósceles, isotermo, isótopo, isobara
-itis | g | -ῖτις | inflamación | gastritis, otitis, artritis, dermatitis, bronquitis
latria, latra | g | λατρεία | adoración | idolatría, idólatra, egolatría
leuco, leuc | g | λευκός | blanco | leucocito, leucemia
lito, litico, lit | g | λίθος | piedra | neolítico, monolito, litografía, paleolítico, litosfera, megalito
logo, logia, log | g | λόγος | palabra, razón, estudio | biología, diálogo, monólogo, psicólogo, catálogo, lógica, prólogo, geología, etimología
mancia | g | μαντεία | adivinación | quiromancia, nigromancia, cartomancia
mania, mano | g | μανία | locura | megalomanía, melómano, cleptomanía, pirómano
melo, mel | g | μέλος | canto | melodía, melómano, melodrama
metro, metria, metr | g | μέτρον | medida | termómetro, geometría, perímetro, simetría, diámetro, cronómetro, trigonometría
miso, mis | g | μῖσος | odio | misógino, misántropo, misoginia
mito | g | μῦθος | relato | mitología, mitómano
morfo, morfosis, morf | g | μορφή | forma | morfología, metamorfosis, amorfo, polimorfo
nauta, nautic | g | ναύτης | marinero | astronauta, náutica, cosmonauta, argonauta
necro | g | νεκρός | muerto | necrópolis, necrología, necrófago
neuro, neur | g | νεῦρον | nervio | neurología, neurona, neuralgia, neurólogo
nomo, nomia, nom | g | νόμος | ley, norma | economía, astronomía, autónomo, autonomía, gastronomía, astrónomo
odonto, odont | g | ὀδούς, ὀδόντος | diente | odontología, odontólogo, ortodoncia
odo | g | ὁδός | camino | éxodo, método, periodo
oftalmo, oftalm | g | ὀφθαλμός | ojo | oftalmología, oftalmólogo
onimo, onim, onomat, onomast | g | ὄνομα | nombre | sinónimo, anónimo, seudónimo, topónimo, onomatopeya, antónimo, homónimo, onomástica
orto | g | ὀρθός | recto, correcto | ortografía, ortodoxo, ortopedia, ortodoncia, ortogonal
osteo | g | ὀστέον | hueso | osteoporosis, osteópata
oto, ot | g | οὖς, ὠτός | oído | otitis, otorrino
paido, pedo, pedi, ped, pedia | g | παῖς, παιδός | niño | pedagogo, pediatra, pedagogía, ortopedia, enciclopedia, pediatría
pato, patia, pat | g | πάθος | sentimiento, enfermedad | simpatía, patología, telepatía, apatía, psicópata, antipatía, patógeno
piro | g | πῦρ | fuego | pirotecnia, pirómano
podo, pod, pode | g | πούς, ποδός | pie | trípode, cefalópodo, podólogo, antípoda, podología
polis, polita, poli | g | πόλις | ciudad | acrópolis, metrópoli, necrópolis, política, policía, cosmopolita
psico, psiqu | g | ψυχή | alma, mente | psicología, psiquiatra, psicólogo, psicópata, psiquiatría
potamo, potam | g | ποταμός | río | hipopótamo, Mesopotamia
ptero, pter | g | πτερόν | ala | helicóptero, pterodáctilo, díptero
quiro | g | χείρ | mano | quiromancia, quirófano, quiropráctico
rino, rin | g | ῥίς, ῥινός | nariz | rinoceronte, rinitis, otorrino
scopio, scopia, scop | g | σκοπέω | mirar | telescopio, microscopio, endoscopia, periscopio
sema, semia, sem | g | σῆμα | señal, significado | semáforo, semántica, polisemia
sofia, sofo, sof | g | σοφία | sabiduría | filosofía, filósofo, sofista
soma, somat | g | σῶμα | cuerpo | cromosoma, somático
taqui | g | ταχύς | rápido | taquicardia, taquigrafía
tafio, taf | g | τάφος | tumba | epitafio, cenotafio
tanato, tanas | g | θάνατος | muerte | eutanasia, tanatorio
teatro | g | θέατρον | lugar para mirar | teatro, anfiteatro
teca | g | θήκη | caja, depósito | biblioteca, discoteca, hemeroteca, pinacoteca
tecno, tecnia, tecn | g | τέχνη | arte, oficio | tecnología, pirotecnia, politécnico, técnica, tecnocracia
teo, teis, te | g | θεός | dios | teología, ateo, politeísmo, monoteísmo, panteón, teocracia, panteísmo
terapia, terapeut | g | θεραπεία | cuidado | fisioterapia, terapeuta, quimioterapia
termo, termia, term | g | θερμός | caliente | termómetro, hipotermia, isotermo, exotérmico, termas
tesis | g | θέσις | acción de poner | síntesis, hipótesis, antítesis, fotosíntesis, tesis
tipo, tip | g | τύπος | golpe, huella, modelo | prototipo, tipografía, arquetipo
tomo, tomia, tom | g | τομή | corte | átomo, anatomía, dicotomía
topo, topia, top | g | τόπος | lugar | topografía, topónimo, utopía, isótopo
tropo, trop | g | τρόπος | giro, vuelta | heliotropo, trópico, filántropo
xeno | g | ξένος | extranjero | xenofobia, xenófobo
xilo | g | ξύλον | madera | xilófono, xilografía
zoo, zo | g | ζῷον | animal | zoología, protozoo, zoológico
aristo | g | ἄριστος | el mejor | aristocracia, aristócrata
pluto | g | πλοῦτος | riqueza | plutocracia
pinaco | g | πίναξ | cuadro, tabla | pinacoteca
claustro | l | *claustrum* | cierre, lugar cerrado | claustrofobia, claustro
agora | g | ἀγορά | plaza pública | agorafobia
ambi- | l | *ambo* | los dos | ambidiestro, ambivalente
bi-, bis- | l | *bis* | dos, dos veces | bicicleta, bilingüe, bisnieto, bípedo, bimotor
centi- | l | *centum* | cien, centésima parte | centímetro, centígrado
circun-, circum- | l | *circum* | alrededor | circunferencia, circunvalación
con-, com-, co- | l | *cum* | con, juntos | convivir, compadre, cooperar
equi- | l | *aequus* | igual | equilibrio, equidistante, equivalente
ex- | l | *ex* | fuera, que ya no es | exportar, excavar, extraer
extra- | l | *extra* | fuera de | extraterrestre, extraordinario
infra- | l | *infra* | debajo | infrarrojo, infraestructura, infrahumano
inter- | l | *inter* | entre | internacional, intercambio, intercostal
intra-, intro- | l | *intra* | dentro | intravenoso, introducir, introvertido
multi- | l | *multus* | muchos | multitud, multimillonario, multinacional
omni- | l | *omnis* | todo | omnívoro, omnipotente, omnipresente
pluri- | l | *plus, pluris* | varios | pluriempleo, plurilingüe
post-, pos- | l | *post* | después | posguerra, posponer, postdata
pre- | l | *prae* | delante, antes | prehistoria, prefijo, prever
retro- | l | *retro* | hacia atrás | retrovisor, retroceder, retrógrado
semi- | l | *semi-* | medio | semicírculo, semidiós, semifinal
sub- | l | *sub* | debajo | submarino, subterráneo, subsuelo
super-, supra-, sobre- | l | *super, supra* | encima | superponer, supranacional, superficie
trans-, tras- | l | *trans* | al otro lado, a través | transatlántico, transportar, trasladar
ultra- | l | *ultra* | más allá | ultramar, ultravioleta
uni- | l | *unus* | uno | uniforme, unicornio, unilateral, universo
vice-, viz- | l | *vice* | en lugar de | vicepresidente, vizconde, virrey
agri | l | *ager, agri* | campo | agricultura, agrícola
acue, acui, acua | l | *aqua* | agua | acueducto, acuífero, acuático
api | l | *apis* | abeja | apicultura, apicultor
cida, cidio | l | *caedo* | matar | homicida, insecticida, suicidio, herbicida, genocidio
cola | l | *colo* | cultivar, habitar | agrícola, vinícola, arborícola
cornio | l | *cornu* | cuerno | unicornio
cultura, cultor | l | *colo, cultum* | cultivar | agricultura, apicultura, viticultura
ducto, ducir, duct | l | *duco* | conducir | acueducto, conducir, viaducto, oleoducto
fero, fera, ferencia, ferir | l | *fero* | llevar | mamífero, acuífero, circunferencia, transferir
forme, form | l | *forma* | forma | uniforme, cuneiforme, deforme
frater, fratri | l | *frater* | hermano | fraterno, fratricida, fraternidad
fugo, fuga | l | *fugio* | huir | centrífugo, prófugo, ignífugo
igni | l | *ignis* | fuego | ignífugo, ígneo
homi | l | *homo, hominis* | hombre | homicida, homínido
loco, loc | l | *locus* | lugar | local, localidad, dislocar
matri, mater | l | *mater, matris* | madre | matriarcado, materno, matrimonio
patri, pater | l | *pater, patris* | padre | patria, paterno, patrimonio
ocul | l | *oculus* | ojo | oculista, ocular, monóculo
-paro, -para | l | *pario* | parir, producir | ovíparo, vivíparo, primípara
pedo, pede, pedes | l | *pes, pedis* | pie | bípedo, cuadrúpedo, pedestre
petr | l | *petra* | piedra (del griego πέτρα) | petróleo, petrificar
pisci | l | *piscis* | pez | piscina, piscifactoría
puer, pueri | l | *puer* | niño | pueril, puericultura
rupt | l | *rumpo* | romper | erupción, ruptura, interrupción
sono, son | l | *sonus* | sonido | sonoro, unísono, resonar
terr | l | *terra* | tierra | subterráneo, extraterrestre, terrestre
urb | l | *urbs* | ciudad | urbano, urbanismo, suburbio
vid, vis | l | *video* | ver | televisión, visible, evidente
vivi, viv | l | *vivus* | vivo | vivíparo, vivisección, revivir
voro, vor | l | *voro* | devorar, comer | carnívoro, herbívoro, omnívoro, insectívoro
`, LATINISMOS: String.raw`
a posteriori | después de la experiencia, una vez visto el resultado | El precio se ajustó *a posteriori*.
a priori | antes de la experiencia, de entrada | *A priori*, parece buena idea.
ab ovo | desde el huevo: desde el principio del todo | Lo contó *ab ovo*.
ad hoc | para esto: hecho para un caso concreto | Crearon una comisión *ad hoc*.
ad hominem | contra la persona: el argumento que ataca a quien habla y no a lo que dice | Es un argumento *ad hominem*.
ad infinitum | hasta el infinito, sin fin | Podríamos seguir *ad infinitum*.
ad libitum | a gusto de cada uno; en música, con libertad | El solo es *ad libitum*.
alea iacta est; alea jacta est | la suerte está echada: ya no hay vuelta atrás. Se atribuye a César al cruzar el Rubicón | He entregado el examen: *alea iacta est*.
alias | de otro modo: por otro nombre | Doménikos Theotokópoulos, *alias* el Greco.
alma mater | madre que alimenta: la universidad donde se ha estudiado | Volvió a su *alma mater* como profesora.
alter ego | otro yo: la persona en quien se confía del todo, o el personaje en el que se retrata un autor | Es el *alter ego* de la novelista.
ante meridiem; a. m. | antes del mediodía | El tren sale a las 7 a. m.
aurea mediocritas | dorada medianía: contentarse con lo justo, sin excesos. Es un tópico de Horacio | La oda alaba la *aurea mediocritas*.
bis | dos veces: otra vez | El público pidió un *bis*.
carpe diem | coge el día: aprovecha el momento, porque pasa. Es de Horacio | El soneto trata el *carpe diem*.
casus belli | motivo de guerra | El atentado de Sarajevo fue el *casus belli*.
cogito ergo sum; cogito, ergo sum | pienso, luego existo. Es de Descartes | Descartes parte del *cogito ergo sum*.
conditio sine qua non; condicio sine qua non; sine qua non | condición sin la cual no: algo imprescindible | Aprobar es *conditio sine qua non*.
corpus | cuerpo: conjunto de textos o de datos | El *corpus* de la tesis son cien cartas.
curriculum vitae; currículum | carrera de la vida: los estudios y trabajos de una persona | Envía tu *curriculum vitae*.
de facto | de hecho, aunque la ley no lo diga. Lo contrario es *de iure* | Gobernaba *de facto*.
de iure | de derecho, según la ley | *De iure*, el cargo era de otra persona.
deficit; déficit | falta: cuando los gastos superan a los ingresos | El *déficit* bajó.
do ut des | doy para que des: un favor a cambio de otro | La política como *do ut des*.
dura lex sed lex; dura lex, sed lex | la ley es dura, pero es la ley | Había que cumplirla: *dura lex, sed lex*.
ecce homo | he aquí el hombre: las palabras de Pilatos al enseñar a Jesús. También, la imagen de Cristo herido | Un *ecce homo* de Morales.
ergo | luego, por tanto | Llueve, *ergo* me mojo.
errare humanum est | equivocarse es humano | No pasa nada: *errare humanum est*.
et alii; et al. | y otros: se pone tras el primer autor cuando hay varios | García *et al.*, 2020.
et cetera; etcétera; etc. | y lo demás | Lápiz, goma, etc.
ex abrupto | de golpe, sin preparación. De ahí, «exabrupto» | Empezó *ex abrupto*.
ex aequo | con el mismo mérito: cuando dos comparten un premio | Premio *ex aequo*.
ex cathedra | desde la cátedra: con tono de quien no admite réplica | Habla siempre *ex cathedra*.
ex libris | de los libros de: la marca que dice de quién es un libro | Un *ex libris* con su nombre.
ex nihilo | de la nada | Nada sale *ex nihilo*.
ex profeso | a propósito, con esa intención | Vino *ex profeso*.
excelsior | más alto |
exempli gratia; e. g. | por ejemplo |
fiat lux | hágase la luz. Son palabras del Génesis |
grosso modo | a grandes rasgos, sin detalles. Se dice sin «a» delante | *Grosso modo*, son mil.
habeas corpus | que tengas tu cuerpo: el derecho de quien está detenido a que un juez vea pronto si la detención es legal | Pidió el *habeas corpus*.
hic et nunc | aquí y ahora |
homo homini lupus | el hombre es un lobo para el hombre. Es de Plauto, y la usó Hobbes |
homo sapiens | hombre sabio: el nombre científico de nuestra especie |
honoris causa | por razón de honor: el doctorado que se da como homenaje | Doctora *honoris causa*.
horror vacui | miedo al vacío: llenar de adornos toda la superficie | El *horror vacui* del Barroco.
ibidem; ibídem | en el mismo lugar: en las citas, la misma obra que la anterior |
id est; i. e. | esto es, es decir |
idem; ídem | lo mismo |
imprimatur | imprímase: el permiso para publicar |
in albis | en blanco: sin entender o sin saber nada | Me quedé *in albis*.
in articulo mortis | en el momento de la muerte | Se casaron *in articulo mortis*.
in dubio pro reo | en la duda, a favor del acusado |
in extremis | en el último momento | Empataron *in extremis*.
in fraganti; in flagranti | en el momento mismo de cometer la falta | Lo pillaron *in fraganti*.
in illo tempore | en aquel tiempo: hace mucho |
in medias res | en medio del asunto: empezar a contar por la mitad de la historia | La *Ilíada* empieza *in medias res*.
in memoriam | en recuerdo de |
in situ | en el sitio mismo | Lo analizaron *in situ*.
in vino veritas | en el vino está la verdad |
in vitro | en el vidrio: hecho en el laboratorio | Fecundación *in vitro*.
in vivo | en el ser vivo |
incipit; íncipit | empieza: las primeras palabras de un texto |
inter nos | entre nosotros |
ipso facto | por el hecho mismo: en el acto | Lo echaron *ipso facto*.
lapsus | resbalón: un despiste | Fue un *lapsus*.
lapsus linguae | un error al hablar |
lapsus calami | un error al escribir |
locus amoenus | lugar agradable: el tópico del prado con sombra, agua y pájaros |
magna cum laude; cum laude | con alabanza: la nota más alta de una tesis | Sobresaliente *cum laude*.
magister dixit | lo ha dicho el maestro: argumento que solo se apoya en quién lo dice |
manu militari | con mano militar: por la fuerza |
mare magnum; maremágnum | mar grande: confusión, mucha cosa revuelta |
mea culpa | por mi culpa: reconocer un error | Entonó el *mea culpa*.
memento mori | recuerda que vas a morir |
mens sana in corpore sano | mente sana en cuerpo sano. Es de Juvenal |
modus operandi | manera de actuar | El ladrón repetía su *modus operandi*.
modus vivendi | manera de vivir, o acuerdo para convivir |
motu proprio | por propia iniciativa. Se dice sin «de» delante | Lo hizo *motu proprio*.
mutatis mutandis | cambiando lo que haya que cambiar |
nihil obstat | nada se opone |
non grata; persona non grata | no bien recibida: la persona a la que un país o una ciudad rechaza |
non plus ultra | no más allá: lo mejor que hay |
nota bene; N. B. | fíjate bien |
o tempora, o mores; o tempora o mores | ¡qué tiempos, qué costumbres! Es de Cicerón |
odi et amo | odio y amo. Es de Catulo |
omnia vincit amor | el amor lo vence todo. Es de Virgilio |
opera prima | primera obra de un autor | Su *opera prima* ganó un Goya.
panem et circenses | pan y circo: lo que se da al pueblo para que no proteste. Es de Juvenal |
pater familias | el padre de familia, con autoridad sobre toda la casa |
pax romana | la paz de unos dos siglos que empieza con Augusto |
peccata minuta | faltas pequeñas: algo sin importancia |
per capita; per cápita | por cabeza: por persona | Renta *per cápita*.
per se | por sí mismo | No es malo *per se*.
post data; posdata; P. D. | después de la fecha: lo que se añade al acabar una carta |
post meridiem; p. m. | después del mediodía |
post mortem | después de la muerte |
primus inter pares | el primero entre iguales |
pro domo sua | en su propio beneficio |
quid pro quo | una cosa por otra: confusión, o intercambio de favores |
quorum; quórum | de los cuales: el número de asistentes que hace falta para votar | No hubo *quórum*.
quo vadis | ¿adónde vas? |
rara avis | ave rara: persona o cosa poco común | Es una *rara avis*.
referendum; referéndum | lo que ha de consultarse: votación sobre una ley o una decisión |
requiem; réquiem | descanso: la misa y la música por los difuntos |
rigor mortis | la rigidez de la muerte |
sic | así: se pone entre paréntesis cuando se copia algo tal cual, con su error |
sine die | sin día: sin fecha fijada | Se aplaza *sine die*.
sit tibi terra levis; S. T. T. L. | que la tierra te sea leve: se ponía en las tumbas romanas |
statu quo | en el estado en que: la situación tal como está ahora | Defendía el *statu quo*.
stricto sensu | en sentido estricto. Lo contrario es *lato sensu* |
sub iudice | bajo el juez: pendiente de que un juez decida | El caso está *sub iudice*.
sui generis | de su propio género: muy particular | Una comedia *sui generis*.
summum | lo más alto | Es el *summum* de la elegancia.
superavit; superávit | sobró: cuando los ingresos superan a los gastos |
tabula rasa | tabla borrada: empezar de cero, o la mente sin nada escrito | Hizo *tabula rasa*.
tempus fugit | el tiempo huye. Sale de un verso de Virgilio |
ubi sunt | ¿dónde están?: el tópico que pregunta por los que ya murieron | Las *Coplas* de Manrique usan el *ubi sunt*.
ultimatum; ultimátum | última propuesta, con amenaza si no se acepta |
urbi et orbi | a la ciudad y al mundo: a todas partes. Es la bendición del papa |
vade retro | vete atrás: expresa rechazo |
veni, vidi, vici; veni vidi vici | llegué, vi, vencí. Es de César |
verbi gratia; v. g. | por ejemplo |
versus | contra. En latín quería decir «hacia» |
veto | prohíbo |
via crucis; viacrucis | camino de la cruz: sufrimiento largo |
vice versa; viceversa | al revés |
vox populi | la voz del pueblo: lo que todo el mundo sabe | Es *vox populi* que se van.
` };
