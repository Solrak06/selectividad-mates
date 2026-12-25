/* Exercicis de Valencià. El format, en js/ejercicios.js. */
EJER('valenciano', String.raw`
# comentari-val
caso: Un article conta que en una escola han canviat les pantalles per llibres. L'autor pensa que s'ha fet massa de pressa.
r: Quin és el tema? | El paper de les pantalles a l'escola | Han canviat les pantalles per llibres => És el que ha passat, no el tema. | L'autor pensa que s'ha fet massa de pressa => És la tesi: la seua opinió.
s: El fet: el canvi en una escola.
s: El tema: l'assumpte general, en poques paraules i sense verb conjugat.
s: La tesi: el que l'autor en pensa.
clave: Tema, una etiqueta. Tesi, una frase.
caza: L'estructura | Si la tesi va al principi, l'estructura és ((deductiva)). Si va al final, és [[circular => inductiva => Circular és quan està al principi i al final.]]. El resum s'escriu ((sense opinar)). Els exemples del text [[s'han de copiar => solen quedar fora => Són detalls.]]. El comentari contesta què diu, com ho diu i ((què en penses)).

# marques-registre
caso: «Fins quan hem d'aguantar esta situació?», escriu una columnista.
r: Què és? | Una pregunta retòrica | Una petició d'informació => No espera que li diguen una data. | Una cita d'autoritat => No porta la veu de cap expert.
s: No vol resposta: la resposta és «ja n'hi ha prou».
s: Implica el lector amb *hem*.
s: És una marca de modalització: es veu qui parla i què pensa.
s: En el comentari digues la marca i per a què servix.
clave: La marca sense la intenció no val punts.
caza: Senyals | «No obstant això» indica ((un xoc d'idees)). «Com que» indica [[una conseqüència => una causa => Va davant.]]. «Per consegüent» indica ((un resultat)). «Quin èxit de festa, només hem vingut tres» és [[una lloança => ironia => Diu el contrari del que pensa.]]. Amb una directora es fa servir el registre ((formal)).

# escriure-val
caso: Tesi: «Cal ampliar l'horari de la biblioteca». Raó: «Perquè és important».
r: Què li falta a la raó? | Una dada o un exemple | Més adjectius => «Molt important» tampoc demostra res. | Una altra tesi => Una n'hi ha prou.
s: «Important» no explica per què.
s: Amb una dada: «en època d'exàmens es queden fora més de cent estudiants».
s: Amb un exemple: «el meu germà estudia al bar».
s: Amb una veu experta o amb causa i conseqüència també val.
clave: Una raó es pot comprovar. Una opinió, només repetir.
caza: Contestar abans | L'objecció és el que diria ((qui no pensa com tu)). Primer s'admet i després ((es contesta)). «És cert que costa diners; [[per tant => ara bé => Cal un contrast.]], és una inversió». Una tesi ha de tindre ((un verb conjugat)). «Els mòbils a classe» és [[una tesi => un tema => No diu què en penses.]].

# text-revisio
caso: «Hi ha moltes coses i problemes importants en este tema tan important».
r: Què falla? | No diu res concret | Té faltes d'ortografia => Està ben escrita. | És massa llarga => El problema no és la llargària.
s: *Coses*, *problemes*, *tema*: paraules que valen per a tot.
s: *Important* apareix dos voltes.
s: Millor: «El transport escolar falla en dos aspectes: l'horari i el preu».
s: Ara el lector sap de què parles.
clave: Canvia *cosa* pel seu nom.
vf: L'última lectura
+ Convé llegir una vegada només per a l'ortografia => Mirar-ho tot alhora fa que se t'escapen faltes.
- Un paràgraf ha de tindre tres idees => Una idea per paràgraf.
- Els connectors es poden repetir sense problema => Varia: *a més*, *també*, *d'altra banda*.

# llengua-val
caso: Compares *anglès* i *anglés*, *cafè* i *café*.
r: Quines són les formes valencianes? | anglés, café | anglès, cafè => Són les del català oriental, on la e sona oberta. | anglés, cafè => Les dos tenen la e tancada en valencià.
s: En valencià eixa e sona tancada.
s: Vocal tancada, accent agut: *é*.
s: Passa igual en *francés*, *depén*, *aprén*.
s: Les dos grafies són normatives, cadascuna en el seu parlar.
clave: L'accent dibuixa com sona la vocal.
caza: Vocals i finals | Amb força, el valencià té ((set)) vocals. Sense força, [[tres => cinc => Tres en té el català central.]]. La -r de *cantar* en la majoria de parlars valencians ((sona)). *Casa* acaba en [[vocal neutra => a => La neutra és dels parlars orientals.]].

# formes-propies
caso: Escriu en valencià: jo canto, aquest llibre, la meva casa.
r: Quina sèrie és? | jo cante, este llibre, la meua casa | jo canto, este llibre, la meva casa => La primera persona valenciana acaba en -e. | jo cante, eixe llibre, la meua casa => *Eixe* és el que està a prop teu, no a prop meu.
s: Primera persona: *-e*. *Jo cante, jo parle*.
s: A prop meu: *este*. A prop teu: *eixe*. Lluny: *aquell*.
s: Possessiu: *meua, teua, seua*.
s: Totes són formes correctes i normatives.
clave: No són faltes: són les formes pròpies.
caza: Normatives | Si jo ((cantara)). *Vesprada* és ((correcta)). *Aquest* en valencià [[és incorrecte => també és correcte => *Este* i *aquest* són normatius.]]. *Xiquet* és [[un castellanisme => una paraula pròpia => Equival a nen.]]. *Eixe* està a prop [[de mi => de tu => De mi és *este*.]].

# verbs-val
caso: *Vol que jo ___ (vindre) demà.*
r hueco: Vol que jo [vinga] demà.
s: *Vol que* demana subjuntiu.
s: *Vindre* fa *vinc*: subjuntiu amb g, *vinga*.
s: En passat: *volia que jo vinguera*.
s: Igual: *tinga, tinguera; puga, poguera*.
clave: -c en primera persona, -g en subjuntiu.
caza: Ordres i obligacions | [[No canta => No cantes => L'ordre negativa va en subjuntiu.]] tan fort. ((Canta)) més baixet. [[Tens que => Has de => *Tindre que* és un castellanisme.]] vindre. En la plaça ((hi ha)) dos bancs. En la plaça [[estan => hi ha => Per a dir que existixen.]] molts xiquets. Ahir ((vaig dir)) la veritat. Este verb [[servisc => servix => Ell servix; jo servisc.]] per a tot.

# pronoms-val
caso: *Compres els llibres a la teua germana?* Respon-ho tot amb pronoms.
r hueco: Sí, [li'ls] compre.
s: *A la teua germana*: *li*.
s: *Els llibres*: *els*.
s: En valencià, primer a qui: *li* i després *els*.
s: Junts: *li'ls compre*. Amb un llibre, *li'l compre*.
clave: Primer la persona, després la cosa.
caza: Quatre preguntes | Vols pa? Sí, ((en vull)). Vols el pa? Sí, [[en => el => Porta article.]] vull. Vas a Alcoi? Sí, ((hi vaig)). Vens d'Alcoi? Sí, [[hi => en => D'on: *en*.]] vinc. Saps que plourà? Sí, [[el => ho => Substituïx una idea sencera.]] sé.

# societat-val
caso: «M'he begut dos gots».
r: Què és *gots* ací? | Una metonímia | Una metàfora => No es diu per semblança. | Un eufemisme => No amaga res desagradable.
s: No et beus el vidre: et beus el que hi ha dins.
s: Es diu el recipient pel contingut.
s: La relació és de contacte, no de semblança.
s: En «la fulla del llibre» sí que hi ha semblança: metàfora.
clave: Es pareix, metàfora. Està en contacte, metonímia.
caza: Paraules que canvien | «Ens ha deixat» per «ha mort» és ((un eufemisme)). *Creïlla* i *patata* són [[antònims => sinònims geogràfics => Diuen el mateix en llocs diferents.]]. Les dos són ((correctes)). «El cor de la ciutat» és [[metonímia => metàfora => Està al mig, com el cor.]].

# parlars-valencians
caso: Un parlant diu *caça* i *casa* igual, amb esse sorda en les dos.
r: Quin parlar és? | Apitxat | Alacantí => El seu tret més conegut és un altre: la caiguda de la -d- entre vocals. | Septentrional => Diferencia les dos esses.
s: En la majoria del valencià, la s de *casa* és sonora i la de *caça*, sorda.
s: L'apitxat les fa totes dos sordes.
s: És propi de València i la seua comarca.
s: És un parlar tan digne com els altres, però en registres formals es recomana diferenciar-les.
clave: Apitxat: les sonores es tornen sordes.
caza: Tres dates | Les Normes de Castelló són de ((1932)). La Llei d'ús i ensenyament és de [[1932 => 1983 => Ja en democràcia.]]. L'AVL és ((l'Acadèmia Valenciana de la Llengua)). Segons l'AVL, valencià i català són [[dos llengües => dos noms de la mateixa llengua => Amb formes pròpies.]].

# diglossia-prejuis
caso: «El valencià és molt bonic per a les festes, però per a la medicina no servix».
r: Què és esta frase? | Un prejuí lingüístic | Una dada científica => Es fan tesis i articles de medicina en valencià. | Una norma gramatical => No parla de cap regla.
s: Reduïx la llengua a la festa.
s: Pregunta: quina paraula falta? Cap. Les llengües creen les que necessiten.
s: Darrere hi ha la diglòssia: una llengua per a cada ús.
s: Normalitzar és que servisca per a tot.
clave: Un prejuí es desmunta amb una pregunta i una dada.
vf: Usos i costums
+ La diglòssia repartix les llengües per prestigi => Una per a l'administració i l'altra per a casa.
- Ser bilingüe és un problema per a aprendre => Els estudis no ho confirmen, i saber dos llengües ajuda a aprendre'n una tercera.
- Normalitzar una llengua és corregir-ne l'ortografia => Això és normativitzar. Normalitzar és estendre'n l'ús.

# literatura-val
caso: «Veles e vents han mos desigs complir». Un home vol tornar per mar fins a la dona que estima i tem la mar i l'amor.
r: De qui és? | D'Ausiàs March | De Joanot Martorell => Va escriure una novel·la, *Tirant lo Blanc*. | D'Estellés => És del segle XX i parla de la València de la postguerra.
s: És del segle XV, el segle d'or valencià.
s: La mar en tempesta és el que sent per dins.
s: Trenca amb els trobadors: no és un joc, és dolor.
s: Raimon la va cantar al segle XX.
clave: March no canta l'amor: el patix.
caza: Veus | *Tirant lo Blanc* és de ((Joanot Martorell)). *Vita Christi* és d'((Isabel de Villena)), que era [[reina => abadessa => De la Trinitat, a València.]]. El segle d'or valencià és el [[XVII => XV => El XVII és el del castellà.]]. Isabel-Clara Simó va escriure sobretot [[poesia medieval => narrativa i articles => Al segle XX i XXI.]].

# fuster-estelles
caso: «No hi havia a València dos amants com nosaltres».
r: Què fa Estellés en este vers? | Dona grandesa a gent corrent | Conta la vida d'uns reis => Són dos jóvens pobres de la postguerra. | Es burla dels enamorats => Els defén en una ciutat trista.
s: És d'*Els amants*, del *Llibre de meravelles*.
s: Barreja paraules de carrer i to solemne.
s: L'amor és la resposta a la fam i la por.
s: Els seus herois són veïns.
clave: Paraules de cada dia amb música de gran poema.
caza: Pensar és dubtar | Joan Fuster va escriure ((*Nosaltres, els valencians*)). El seu gènere principal és [[el teatre => l'assaig => Text curt que pensa en veu alta.]]. Fa servir molt ((la ironia)). Un aforisme és [[un poema llarg => una frase breu amb una idea => En va fer molts.]]. Els dos escriuen durant ((la dictadura)).

# narrativa-teatre
caso: Un marqués convida un actor a sa casa i li demana que interprete una mort. L'actor descobrix que ha begut verí de veritat.
r: Quina obra és? | *El verí del teatre* | *La plaça del Diamant* => És una novel·la sobre una dona de Barcelona. | *Matèria de Bretanya* => Són records d'infantesa.
s: És de Rodolf Sirera, de 1978.
s: El marqués vol veure una mort autèntica, no representada.
s: Pregunta on acaba el teatre i on comença la vida.
s: També parla del poder: qui mana i qui obeïx.
clave: Qui paga vol que l'actor deixe de fingir.
caza: Del foc al llibre | Les *Rondalles valencianes* són d'((Enric Valor)). Les va [[inventar del tot => recollir i reescriure => De la gent dels pobles.]]. *Matèria de Bretanya* és de ((Carmelina Sánchez-Cutillas)). La Colometa es diu en realitat [[Mercè => Natàlia => Mercè és l'autora.]].
`);
