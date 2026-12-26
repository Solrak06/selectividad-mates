/* La gramática del euskera de la PAU en esquemas, explicada en castellano. El formato está en la cabecera de js/formulas.js. */
FORMULAS('euskera', String.raw`
## Deklinabidea
# kasuak | Casos de la declinación; deklinabidea; declinacion en euskera; kasuak; nor nork nori | deklinabidea
|| pregunta | singular | plural | qué dice
|| *nor* | -**a** | -**ak** | sujeto sin objeto, u objeto
|| *nork* | -**ak** | -**ek** | sujeto con objeto
|| *nori* | -**ari** | -**ei** | a quién
|| *noren* | -**aren** | -**en** | de quién
|| *norentzat* | -**arentzat** | -**entzat** | para quién
|| *norekin* | -**arekin** | -**ekin** | con quién
|| *zerez, zertaz* | -**az** | -**ez** | de qué, con qué
> *-a* se une a la palabra: *mendi**a***, *etxe**a***; si acaba en *-a*, no se dobla: *neska*.
# leku-kasuak | Casos de lugar; leku kasuak; non nora nondik; donde adonde desde donde en euskera | deklinabidea
|| pregunta | singular | plural | nombres propios
|| *non*, dónde | -**an** | -**etan** | -**(e)n** · *Bilbon*
|| *nora*, adónde | -**ra** | -**etara** | -**(e)ra** · *Bilbora*
|| *nondik*, de dónde | -**tik** | -**etatik** | -**(e)tik** · *Bilbotik*
|| *nongo*, de qué sitio | -**ko** | -**etako** | -**(e)ko** · *Bilboko*
# partitiboa | Partitivo; partitiboa; rik en euskera | deklinabidea
| *-**ik***, tras consonante · *-**rik***, tras vocal · *Ez dut diru**rik**.*
> En negativas, preguntas y con el superlativo: *munduko mendirik altuena*.
# ergatiboa | Ergativo; nork; ergatiboa; k de sujeto en euskera | ergatiboa
| con ***dut, zuen, diot***…, el sujeto lleva **-k** · *Ane**k** ogia jan **du**.*
| con ***naiz, da, zait***…, el sujeto va sin nada · *Ane etorri **da**.*
> Si hay objeto, hay *-k*, aunque el objeto no se diga.
## Aditza
# nor | Nor; auxiliar nor; naiz zara da; verbo izan | aditza
|| persona | presente | pasado
|| ni | naiz | nintzen
|| zu | zara | zinen
|| hura | da | zen
|| gu | gara | ginen
|| zuek | zarete | zineten
|| haiek | dira | ziren
# nor-nork | Nor-nork; auxiliar nor nork; dut duzu du; verbo ukan | aditza
|| quién | una cosa | varias | pasado, una | pasado, varias
|| nik | dut | ditut | nuen | nituen
|| zuk | duzu | dituzu | zenuen | zenituen
|| hark | du | ditu | zuen | zituen
|| guk | dugu | ditugu | genuen | genituen
|| zuek | duzue | dituzue | zenuten | zenituzten
|| haiek | dute | dituzte | zuten | zituzten
# nor-nori | Nor-nori; auxiliar nor nori; zait zaizu zaio; gustatzen zait | nori
|| a quién | una cosa | varias
|| niri | zait | zaizkit
|| zuri | zaizu | zaizkizu
|| hari | zaio | zaizkio
|| guri | zaigu | zaizkigu
|| zuei | zaizue | zaizkizue
|| haiei | zaie | zaizkie
| *Musika gusta**tzen zait**.*
# nor-nori-nork | Nor-nori-nork; auxiliar nor nori nork; diot diozu dio; dit | nori
|| quién | a él, una cosa | a él, varias
|| nik | diot | dizkiot
|| zuk | diozu | dizkiozu
|| hark | dio | dizkio
|| guk | diogu | dizkiogu
|| zuek | diozue | dizkiozue
|| haiek | diote | dizkiote
| a mí: ***dit***, él; ***didazu***, tú; ***didate***, ellos
# aspektua | Aspecto y tiempo; aldiak; tiempos verbales en euskera; tu ten ko | aldiak
|| forma | cuándo | ejemplo
|| *-**tu**, -**i**, -**n*** | acabado | *ikus**i** dut*, he visto
|| *-**t(z)en*** | costumbre o ahora | *ikus**ten** dut*, veo
|| *-**ko**, -**go*** | futuro | *ikusi**ko** dut*, veré
|| *-**t(z)en ari*** + *izan* | en marcha | *ikasten **ari naiz***, estoy estudiando
> Con el auxiliar en pasado: *ikusi **nuen***, vi; *ikusten **nuen***, veía.
# ahalera | Poder y tener que; ahal izan; behar izan; nahi izan; ahalera | aldiak
| verbo + ***behar dut***: tengo que · verbo + ***nahi dut***: quiero · verbo + ***ahal dut / naiz***: puedo
| *Ikasi **behar dut**. Etorri **nahi dut**.*
## Perpausak
# perpausak | Subordinadas en euskera; perpausak; menpeko perpausak; subordinadas; lako nean la | perpausak
|| marca en el verbo | qué dice | ejemplo
|| *-**(e)la*** | que | *Etorriko de**la** esan du.*
|| *-**(e)n*** | relativo, pregunta indirecta | *ikusi du**dan** filma*
|| *-**(e)nean*** | cuando | *iristen de**nean***
|| *-**(e)lako*** | porque | *gaixorik dago**elako***
|| *ba-* | si | ***ba**dator*
|| *-**t(z)eko*** | para | *ikas**teko***
|| ***arren***, ***nahiz eta*** … *-**(e)n*** | aunque | *euria egin **arren***
# baldintza | Condicional; baldintza; condicional en euskera; banu nuke; balitz | baldintza-helburua
|| tipo | *ba-* | la otra mitad
|| real | ***badut, bada*** | presente o futuro
|| irreal | ***banu, balitz*** | *-ko* + ***nuke, litzateke***
|| imposible | *izan* + ***banu, balitz*** | *-ko* + ***nukeen, zatekeen***
| *Dirua **banu**, etxea eros**iko nuke**.*
# helburua | Finalidad; helburua; para que en euskera; teko; dadin | baldintza-helburua
| mismo sujeto, *-**t(z)eko*** · *Ikas**teko** etorri naiz.*
| otro sujeto, ***dadin, dezan***… · *Uler **dezan** azaldu diot.*
# konparatu | Comparar; konparatu; comparativo en euskera; superlativo en euskera; baino bezain | konparatu
| más que: ***baino*** + adjetivo-***ago*** · *Ane **baino** altu**ago***
| igual que: ***bezain*** + adjetivo · *Ane **bezain** altua* · con nombres, ***adina, beste***
| el más: adjetivo-***en*** · *altu**en**a* · demasiado: adjetivo-***egi*** · *altu**egi**a*
# galdegaia | Orden de la frase; galdegaia; hitz ordena; orden de la frase en euskera; foco | perpausak
| lo que se destaca, justo **delante del verbo** · *Ogia **ANEK** jan du*: ha sido Ane
| en negativo, ***ez*** + auxiliar + … + verbo · *Anek **ez du** ogia jan.*
## Idatzi
# lokailuak | Conectores; lokailuak; conectores en euskera; redaccion en euskera; idazlana | lokailuak
|| para | lokailuak
|| empezar | *Hasteko, Lehenik eta behin*
|| añadir | *Gainera, Bestalde, Halaber*
|| contraste | *Hala ere, Baina, Aldiz, Ordea*
|| causa | *izan ere, -(e)lako, -(e)nez*
|| consecuencia | *Beraz, Horregatik, Hortaz*
|| ejemplo | *Adibidez, Esaterako*
|| opinar | *Nire ustez, Nire iritziz*
|| acabar | *Azkenik, Laburbilduz, Bukatzeko*
`);
