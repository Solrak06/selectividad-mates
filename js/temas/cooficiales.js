/* Lenguas cooficiales. Formato: ver js/materias.js */
TEMARIO_DE('catalan', String.raw`
# comprensio-cat | Comprensió i comentari de text | El text
idea: Abans d'opinar, demostra que has entès què diu el text i com ho diu.
## Un text, tres preguntes
% hoja # La botiga de la cantonada / {a:Ha tancat la ferreteria del barri.} {b:Hi compràvem un cargol i ens enduíem un consell.} / {c:Ara comprem més de pressa, però ja no ens coneix ningú.} | m a azul el fet | m b verde què s'hi perd | m c ambar què en pensa
- *Què passa?* Un **fet**: tanca una botiga. ^1
- *Per què importa?* Allà s'hi comprava i s'hi **parlava**. ^2
- *Què en pensa qui escriu?* Que hi hem **sortit perdent**. ^3
## El tema és una etiqueta
% cambia a Ha tancat / b la ferreteria del barri => a La pèrdua / b de la vida de barri
- Això és el que **passa** en el text. ^0
- El tema puja un graó: és més **general** i no porta verb conjugat. ^1
## Tema i tesi
% compara filas: Respon ; Exemple | [tag] Tema: de què tracta? ; la vida de barri | [flag] Tesi: què en defensa? ; comprar de pressa ens aïlla
- El **tema** és un assumpte. Dos textos contraris poden tenir el mateix. ^1
- La **tesi** és la postura de qui escriu davant d'aquell tema. ^2
! Confondre tema (de què tracta) amb tesi (què en defensa).
## El resum, a escala
% barras línies | Text 20 ; *Resum 6
- Si no et diuen res més, entre **un quart i un terç** del text. ^1
- Amb les teves paraules, en tercera persona i sense opinar.
## Quina mena de text és?
% compara filas: Què busca ; Pista | [book-open] Narratiu: explicar fets ; verbs en passat | [image] Descriptiu: mostrar com és ; adjectius | [info] Expositiu: informar ; dades i definicions | [megaphone] Argumentatiu: convèncer ; tesi i raons
- Mira primer què vol **de tu** qui escriu. ^1
- Després busca la **pista** que ho demostra. ^2
## Els connectors són senyals
% red [signpost] El text gira | [undo-2] Contrast => tanmateix, però, en canvi ; [arrow-left] Causa => atès que, ja que, perquè ; [arrow-right] Conseqüència => per tant, així que ; [plus] Addició => a més a més, també
- ***Tanmateix***: ve una idea que **xoca** amb l'anterior. ^1
- ***Atès que***: ve la **causa**. ^2
- ***Per tant***: ve el **resultat**. ^3
parejas: Connectors | tanmateix = contrast ; per tant = conseqüència ; atès que = causa ; a més a més = addició ; és a dir = aclariment
## Fet o opinió
% hoja {a:La llei es va aprovar el 1983.} / {b:És una llei massa tímida.} | m a azul es pot comprovar | m b ambar és un judici
- Un **fet** es pot comprovar en un arxiu. ^1
- *Massa tímida* no es pot mesurar: és una **opinió**. ^2
clasifica: Fet o opinió? | Fet: la llei es va aprovar el 1983, el text té tres paràgrafs, segons l'enquesta ; Opinió: és una llei massa tímida, malauradament, una decisió absurda
## Quan diu el contrari del que pensa
% dib 100 56 | ico 26 13 10 gris cloud-rain-wind & fig 26 38 24 azul persona & t 26 54 plou a bots i barrals | t 66 20 «Quin dia per anar a la platja!» | t 66 34 què diu: fa bon temps | t 66 44 què vol dir: fa mal temps
- Plou, i algú contempla el cel. ^0
- Diu: «Quin dia per anar a la platja!» ^1
- Les paraules diuen una cosa i la situació en diu una altra: és **ironia**. ^3
## La teva opinió, en cinc passos
% cadena [flag] Tesi => què defenses > [circle-check] Raó 1 => la més clara > [circle-check] Raó 2 => amb exemple > [undo-2] Objecció => què et dirien > [door-closed] Tancament => torna a la tesi
- Comença amb la **tesi** en una sola frase. ^0
- Dues raons ben explicades valen més que cinc d'apuntades. ^2
- Respon a una **objecció** i tanca. ^4
orden: Comentar un text | tema > resum > estructura > lèxic i recursos > opinió
> Preguntes de comprensió, resum i una redacció argumentativa. Mira el model de la teva comunitat.
? Què és la coherència d'un text? :: Que les idees tinguin sentit i ordre.
? Què és la cohesió d'un text? :: Que les frases estiguin ben lligades: connectors, pronoms i sinònims.
? Quina diferència hi ha entre el tema i la tesi d'un text? :: El tema és de què tracta; la tesi, què en defensa qui l'escriu.
? Quant ha d'ocupar un resum si l'examen no ho diu? :: Entre un quart i un terç del text original.
? Què és la ironia? :: Dir una cosa per fer entendre la contrària.
? Què indica el connector «atès que»? :: Causa: vol dir *perquè* o *ja que*.
? Quin tipus de text vol convèncer? :: L'argumentatiu: defensa una tesi amb raons.
guia: «Diuen que el mòbil ens uneix. Potser sí: units per la mateixa solitud.»
ver: hoja {a:Diuen que el mòbil ens uneix.} {b:Potser sí:} {c:units per la mateixa solitud}. | m a azul el que es diu | m b ambar sembla que ho accepta & m c rojo hi dona la volta ^1
paso: Quin recurs hi ha? | una ironia => Sembla que ho accepta i hi dona la volta. | una comparació => No hi ha cap *com*. | una al·literació => No es repeteix cap so.
paso: Quina és la tesi? | el mòbil no ens fa estar menys sols => S'ha de deduir. | el mòbil és una eina molt útil => És la idea que critica. | la solitud ens fa més lliures => No ho diu enlloc.
fin: Recurs, efecte i idea: així es comenta una frase.
* «Han obert tres biblioteques noves aquest any.» Què és? | un fet => Es pot comprovar. | una opinió => No valora res. | una ironia => No hi ha doble sentit.
ver: hoja {a:Han obert tres biblioteques noves aquest any.} | m a azul es pot comprovar ^0
* «Cada cop llegim més titulars i menys notícies.» Quin n'és el tema? | la lectura superficial => Breu, general i sense opinió. | llegim més titulars => És una frase del text. | llegir poc és un desastre => És una opinió.
* «Va ploure tot el dia; tanmateix, vam sortir.» Què indica *tanmateix*? | un contrast => Plovia, però van sortir igualment. | una causa => Seria *atès que*. | un exemple => Seria *per exemple*.
ver: cadena [cloud-rain] Va ploure > [undo-2] tanmateix > [footprints] vam sortir ^2
* Què sobra sempre en un resum? | la teva opinió => Va en un altre apartat. | la idea principal => És el que no hi pot faltar. | la tercera persona => És la persona que s'hi fa servir.

# ortografia-cat | Fonètica i ortografia | Llengua
idea: Si saps com sona, saps com s'escriu: vuit vocals per a cinc lletres.
## Vuit vocals per a cinc lletres
% dib 100 56 | bola 16 9 5 azul i & bola 84 9 5 azul u & bola 50 47 5 rojo a | bola 27 21 5 verde é & bola 38 34 5 verde è | bola 73 21 5 ambar ó & bola 62 34 5 ambar ò | bola 50 19 6 lila ə & t 50 9 neutra
- Dalt, la boca gairebé tancada: *i*, *u*. Baix, ben oberta: *a*. ^0
- L'*e* en són dues: **tancada** com a *més* i **oberta** com a *què*. ^1
- L'*o*, també: **tancada** com a *món* i **oberta** com a *això*. ^2
- I al mig, la **neutra**: l'última *a* de *casa*. Només surt en síl·labes sense força. ^3
## Sense força, la vocal canvia
% tabla Lletra ; Amb força ; Sense força ; Sona / a ; casa ; caseta ; neutra / e ; terra ; terrestre ; neutra / o ; porta ; porteta ; u | fila 1 | fila 2 | fila 3
- *Casa*, amb *a* clara. A *caseta*, la primera *a* ja és **neutra**. ^1
- L'*e* fa el mateix. ^2
- L'*o* sense força sona ***u***, però s'escriu *o*. ^3
- El català **occidental** no fa aquest canvi: hi sents la *a*, la *e* i la *o*.
## On cau la força?
% palabra mú-si-ca / fà-cil / ca-fè | parte | 1.1 rojo esdrúixola | 2.1 ambar plana | 3.2 verde aguda
- Parteix la paraula en síl·labes. ^1
- La força cau a l'**antepenúltima**: esdrúixola. ^2
- A la **penúltima**: plana. ^3
- A l'**última**: aguda. ^4
## Quan porta accent
% tabla Paraula ; Porta accent si acaba… ; Exemples / Aguda ; en vocal, vocal + s, -en, -in ; cafè, francès, entén / Plana ; d'una altra manera ; fàcil, telèfon, exàmens / Esdrúixola ; sempre en porta ; música, història | fila 1 | fila 2 | fila 3
- Les **agudes** miren aquesta llista de finals. ^1
- Les **planes** fan just el contrari. ^2
- Les **esdrúixoles**, sempre. ^3
## Obert o tancat
% dib 100 56 | forma rojo 14,20 28,12 42,20 28,34 & T 28 46 à è ò | forma azul 58,22 72,19 86,22 72,26 & T 72 46 é í ó ú
- Boca oberta, accent **greu**: *à, è, ò*. ^0
- Boca tancada, accent **agut**: *é, í, ó, ú*. ^1
- La *a* sempre va oberta; la *i* i la *u*, sempre tancades. Només dubtes amb la *e* i la *o*.
## Quinze parelles que només separa l'accent
% dib 100 56 | ico 24 18 9 ambar sun & T 24 38 sol | ico 74 18 9 tierra shovel & T 74 38 sòl | t 24 48 el del cel & t 74 48 on trepitges
- Sense accent, el **sol** del cel. ^0
- Amb accent, el **sòl** que trepitges. ^1
- Són els **diacrítics**, i en queden quinze: *bé, déu, és, mà, més, món, pèl, què, sé, sí, sòl, són, té, ús, vós*. ^2
parejas: Què vol dir | bé = correctament ; be = xai ; mà = part del cos ; ma = la meva ; més = major quantitat ; mes = part de l'any
! Escriure *més* i *mes*, *són* i *son* sense pensar en el sentit.
## L'apòstrof i la «la»
% tabla Article + nom ; Escriu ; Per què / la + escola ; l'escola ; comença en vocal / la + hora ; l'hora ; la h no sona / la + illa ; l'illa ; i amb força / la + història ; la història ; i sense força / la + unitat ; la unitat ; u sense força | fila 1 | fila 2 | fila 3 | fila 4 | fila 5
- Davant de vocal, *la* s'apostrofa. ^1
- La **h** no compta. ^2
- Excepció: davant de ***i*** o ***u*** **sense força** es queda sencera. ^4
clasifica: S'apostrofa? | Amb apòstrof: l'escola, l'illa, l'única, l'hora ; Sense apòstrof: la universitat, la inflació, la història
## Dos punts que separen
% palabra ra-ïm / llen-gües | parte | 1.2 rojo una altra síl·laba | 2.2 verde la u sona
- *Raïm* són **dues** síl·labes. Sense la dièresi, *ai* aniria en una de sola. ^2
- A *llengües*, els punts fan **sonar la u**. Com *pingüí*. ^3
- També *veïna*.
## Escrius una cosa i en sona una altra
% cambia a els / b nens => a els / c amics => a elz / c amics :: La s toca una vocal i vibra
- *Els nens*, *els amics*: s'escriu igual. ^1
- Però davant de vocal la *s* sona com una ***z***. És una **sonorització**. ^2
> Dictat de sons, accentuació o justificació de grafies.
? Quins dos accents hi ha en català? :: Obert o greu (à, è, ò) i tancat o agut (é, í, ó, ú).
? Què és una sonorització? :: Una consonant sorda que sona sonora perquè la segueix un so sonor: *els amics* sona amb *z*.
? Quants sons de vocal té el català central? :: Vuit: set amb força i la vocal neutra.
? Com sona una *o* sense força en català central? :: Com una *u*: *porteta*.
? Quan porta accent una paraula aguda en català? :: Quan acaba en vocal, vocal + s, -en o -in.
? Per què *illa* s'apostrofa i *inflació* no? :: Perquè la *i* d'*illa* té força i la d'*inflació* no en té.
? Quins són els accents diacrítics del català? :: Quinze: *bé, déu, és, mà, més, món, pèl, què, sé, sí, sòl, són, té, ús, vós*.
? Què fa la dièresi a *raïm*? :: Marca que la *a* i la *i* són de síl·labes diferents.
guia: Posa els accents: *musica, examens, cafe*.
ver: palabra mu-si-ca / e-xa-mens / ca-fe | parte | 1.1 rojo esdrúixola | 2.2 ambar plana | 3.2 verde aguda ^1
paso: Com s'escriu *musica*? | música => Esdrúixola: sempre amb accent. | musíca => La força no és a *si*. | musica => Les esdrúixoles sempre en porten.
paso: Com s'escriu *examens*? | exàmens => Plana, i *-ens* no és a la llista de les agudes. | examéns => La força és a *xa*. | examens => Les planes en *-ens* sí que en porten.
paso: Com s'escriu *cafe* en català central? | cafè => Aguda acabada en vocal, amb *e* oberta. | café => És la forma valenciana. | cafe => Li falta l'accent.
fin: Busca la síl·laba forta, mira el final i tria obert o tancat.
* Per què *la història* no s'apostrofa? | perquè la *i* no té força => Davant d'*i* o *u* àtones, *la* es manté. | perquè comença amb *h* => La *h* no compta: *l'hora*. | perquè és un nom molt llarg => La llargada no hi té res a veure.
ver: tabla Article + nom ; Escriu / la + hora ; l'hora / la + illa ; l'illa / la + història ; la història | fila 3 ^0
* Quina està ben escrita? | telèfon => Plana acabada en *-on*: porta accent, i la *e* és oberta. | telefón => La força no és al final. | teléfon => En català la *e* és oberta.
* A *porteta*, com sona la *o* en català central? | com una *u* => No té força. | com una *o* oberta => Això passa a *porta*. | com la neutra => Aquesta és per a la *a* i la *e*.
num: Quants accents diacrítics té avui el català? | 15 | => De *bé* a *vós*.
hueco: Escriu l'article i el nom junts: la + aigua = [l'aigua] => Comença en vocal i no és *i* ni *u* àtona.

# pronoms-cat | Pronoms febles i sintaxi | Llengua
idea: Quatre preguntes al verb i el pronom surt sol.
## Per no repetir el nom
% cambia a Compro / b el pa => b El / a compro
- *Compro el pa.* ^0
- Si ja saps de què parlem, un mot petit ocupa el seu lloc i salta **davant** del verb: ***el** compro*. ^1
## Quatre preguntes al verb
% cadena [box] Què? => el, la, els, les > [layers] Quina quantitat? => en > [user] A qui? => li, els > [map-pin] On? => hi
- *Compro… què?* ^0
- *Compro… quants?* ^1
- *Parlo… a qui?* ^2
- *Vaig… on?* ^3
## El pa o pa
% compara filas: Frase ; Pronom | [target] Aquell concret: Compro **el pa** ; **El** compro | [layers] Una quantitat: Compro **pa** ; **En** compro
- Si el nom porta *el, la, els, les*, el pronom és el mateix. ^2
- Si no porta article, o porta un número, el pronom és ***en***: *en compro tres*. ^2
## HO: tota una idea
% cambia a Sé / b que vindrà => b Ho / a sé => a És / b alta => b Ho / a és
- *Que vindrà* no és ni masculí ni femení: és una **idea**. Per això, ***ho***. ^1
- També per a un **atribut**: *és alta*, ***ho** és*. ^3
## LI: a una persona
% cambia a Parlo / b a la Rita => b Li / a parlo => a Parlo / b als nens => b Els / a parlo
- Una persona: ***li***. Serveix per a ell i per a ella. ^1
- Més d'una: ***els***. ^3
## HI hi vaig, EN en vinc
% dib 100 56 | fig p 22 30 22 azul persona & ico 78 28 10 ambar house & t 78 45 Reus & flecha 34 30 64 30 verde & t 49 22 vaig a Reus: hi vaig | ! fig p 62 30 22 azul persona & ico 78 28 10 ambar house & t 78 45 Reus & mueve p 22 30 & flecha 64 30 36 30 rojo & t 49 22 vinc de Reus: en vinc
- Cap a un lloc, o dins d'un lloc: ***hi***. *Hi vaig, hi visc*. ^0
- Sortint d'un lloc: ***en***. *En vinc*. ^1
## La preposició decideix
% tabla Preposició ; Pronom ; Exemple / de ; en ; Parlo de cinema → En parlo / a, en, amb, per ; hi ; Penso en tu → Hi penso | fila 1 | fila 2
- Hi ha ***de***? Posa ***en***. ^1
- N'hi ha una altra? Posa ***hi***. ^2
clasifica: En o hi? | En: parlo de cinema, tinc tres gats, vinc del metge ; Hi: penso en l'examen, jugo a escacs, viuen a Vic
## Dos pronoms es fonen
% cambia a Dono / b el llibre / c a la Maria => b El / c li / a dono => b L'hi / a dono :: el + li = l'hi
- *El llibre*, ***el***. *A la Maria*, ***li***. ^1
- Junts, en català central, fan ***l'hi***. ^2
- En valencià l'ordre és un altre: *li'l done*.
## Davant o darrere
% tabla Verb ; On va ; Exemple / conjugat ; davant ; el compro / infinitiu ; darrere ; comprar-lo / gerundi ; darrere ; comprant-lo / imperatiu ; darrere ; compra'l | fila 1 | fila 2 | fila 3 | fila 4
- Verb **conjugat**: davant i separat. ^1
- **Infinitiu**, **gerundi** i **imperatiu**: darrere i enganxat. ^4
## L'obligació
% cambia a Tinc que / b marxar => a He de / b marxar
- *Tenir que* és un calc del castellà. ^0
- En català, **haver de**: *he de marxar*, *hem d'estudiar*. ^1
! Escriure *tinc que* en una redacció.
## Per què i perquè
% dialogo catalan Júlia: Per què rius? / lengua Nil: Perquè m'has fet gràcia.
- Separat, **pregunta**. ^0
- Junt, **respon**, i també diu la finalitat: *t'ho dic perquè ho sàpigues*. ^1
## La preposició que cau
% cambia a Confio / b en / c tu => a Confio / d que vindràs
- *Confio **en** tu*. ^0
- Davant de ***que***, la preposició desapareix: *confio que vindràs*. ^1
## Qui, què, on
% tabla Parles de… ; Relatiu ; Exemple / una persona ; qui ; la noia amb qui parlo / una cosa ; què ; el llibre de què parlava / un lloc ; on ; la casa on visc | fila 1 | fila 2 | fila 3
- Amb preposició, ***qui*** per a persones. ^1
- ***Què***, amb accent, per a coses. ^2
- ***On*** per a llocs. ^3
> Substituir complements per pronoms i analitzar oracions.
? Posa el pronom feble: «No tinc diners». :: No en tinc.
? Què pot substituir el pronom «ho»? :: Una idea sencera (*això*, una oració) o un atribut.
? Quin pronom feble substitueix «a la Rita» a «Parlo a la Rita»? :: *Li*: li parlo.
? Què surt en català central en ajuntar *el* i *li*? :: *L'hi*: l'hi dono.
? On va el pronom feble amb un infinitiu? :: Darrere i enganxat: *comprar-lo*.
? Com es diu en català «tengo que estudiar»? :: *He d'estudiar*.
? Quan s'escriu *per què* separat? :: Quan pregunta: *Per què rius?*
? Què li passa a la preposició davant de la conjunció *que*? :: Que cau: *confio que vindràs*.
guia: *Dono el llibre a la Maria.* Canvia els dos complements per pronoms.
ver: cambia a Dono / b el llibre / c a la Maria => b El / a dono / c a la Maria => b El / c li / a dono => b L'hi / a dono ^0
paso: Quin pronom substitueix *el llibre*? | el => Porta article: és un llibre concret. | en => Seria per a *dono llibres*. | ho => És per a una idea.
paso: Quin pronom substitueix *a la Maria*? | li => Respon a *a qui?*. | la => Respondria a *què?*. | hi => Seria per a un lloc.
paso: Com queden tots dos junts en català central? | l'hi dono => *El* i *li* fan *l'hi*. | li'l dono => És el model valencià. | li el dono => No es fonen així.
fin: L'hi dono. Primer cada pronom per separat; després, la fusió.
* «Penso en l'examen.» Com queda amb pronom? | hi penso => La preposició és *en*, no *de*. | en penso => *En* és per a la preposició *de*. | el penso => L'examen no és el que respon a *què?*.
* «No sé què farà.» Com queda amb pronom? | no ho sé => *Què farà* és tota una idea. | no el sé => No és un nom masculí. | no en sé => No hi ha quantitat ni *de*.
ver: cambia a No / b sé / c què farà => a No / c ho / b sé ^0
* «Vinc del metge.» Com queda amb pronom? | en vinc => Surts d'un lloc. | hi vinc => Seria anar cap al lloc. | el vinc => *Venir* no respon a *què?*.
* Quina frase és correcta? | he de marxar => L'obligació es fa amb *haver de*. | tinc que marxar => És un calc del castellà. | hi ha que marxar => També ho és.
hueco: «Compro tres llibres» amb pronom: [En/N'] compro tres => Hi ha un número: és quantitat.

# lexic-cat | Lèxic, varietats i llengua en societat | Llengua
idea: Una llengua viva canvia de poble en poble i de boca en boca, i continua sent una sola llengua.
## Una paraula feta de peces
% palabra flor-ista / trenca-closques | parte | 1.1 azul arrel & 1.2 verde sufix: ofici | 2.1 rojo verb & 2.2 ambar nom
- **Derivació**: una arrel i un afix. *Flor*, *florista*. ^2
- **Composició**: dues arrels. *Trencaclosques*, *paraigua*. ^3
## La família et diu com s'escriu
% cambia a p / b o / c rta => a p / b o / c rteta :: Sona u, però ve de porta
- A *porta*, la *o* se sent clara. ^0
- A *porteta* sona *u*. La família et recorda que és una **o**. ^1
## Una dins de l'altra
% anida vehicle > cotxe > descapotable
- *Vehicle* és l'**hiperònim**: les abraça totes. ^0
- *Cotxe* és un **hipònim** de *vehicle*. ^1
parejas: Relacions | Alt i baix = antònims ; Cotxe i vehicle = hipònim i hiperònim ; Bonic i maco = sinònims ; Banc de seure i banc de diners = polisèmia
## Un mapa de parlars
% atlas prov@37.7,-2.6,43.3,5.4 | z azul Gerona, Barcelona, Tarragona, Baleares = oriental & e 42.75,2.9 rossellonès & e 40.7,4.6 i l'Alguer | z ambar Lérida, Castellón, Valencia, Alicante = occidental :: Aproximat, per províncies: les Terres de l'Ebre també són occidentals
- **Oriental**: central, balear, rossellonès i alguerès. Fan la **vocal neutra**. ^0
- **Occidental**: nord-occidental i valencià. Distingeixen *a* i *e* sense força. ^1
clasifica: A quin bloc va? | Oriental: central, balear, rossellonès, alguerès ; Occidental: nord-occidental, valencià
## Sa lluna i es mar
% cambia a El / b mar => a Es / b mar => a La / b lluna => a Sa / b lluna
- A les Balears, *el mar* pot ser ***es** mar*. ^1
- I *la lluna*, ***sa** lluna*. És l'**article salat**. ^3
## La mateixa idea, un altre vestit
% cambia a Ei, / b passa'm / c això => a Bon dia, / b em podria donar / c el document?
- Amb una amiga: registre **col·loquial**. ^0
- A la finestreta: registre **estàndard**, formal. ^1
- També hi ha el **literari** i el **científic**. Cap no és millor: depèn de la situació.
## Castellanismes que passen desapercebuts
% tabla Sentit ; Escriu / buzón ; bústia / sello ; segell / sombrero ; barret | col 2
- Es colen perquè les **sentim** cada dia. ^0
- El català ja en tenia una paraula **pròpia**. ^1
clasifica: Castellanisme o forma correcta? | Correcta: bústia, segell, barret ; Castellanisme: buzón, sello, sombrero
## Dues llengües, dos repartiments
% compara filas: Què és ; Exemple | [users] Bilingüisme: saber dues llengües ; les fas servir amb tothom | [scale] Diglòssia: una té més prestigi ; una al jutjat, l'altra a casa
- El **bilingüisme** parla de què **saps**. ^1
- La **diglòssia**, de quin **lloc** ocupa cada llengua. ^2
## La cadena que es trenca
% cadena [user] Àvia => parla català > [user] Mare => català i castellà > [baby] Filla => només castellà
- L'àvia el parla amb tothom. ^0
- La mare en sap dues, però ja no el fa servir amb la filla. ^1
- En tres generacions, **substitució lingüística**: una llengua ocupa el lloc de l'altra. ^2
## Fabra posa ordre
% tiempo 1907 [landmark] neix l'IEC ; 1913 [pencil] Normes ortogràfiques ; 1918 [book-open] Gramàtica ; 1932 [book] Diccionari
- L'**Institut d'Estudis Catalans** neix el 1907. ^0
- **Pompeu Fabra** hi impulsa les ***Normes ortogràfiques***. ^1
- Després, la gramàtica i el diccionari: el català modern ja té regles comunes. ^3
! Dir que un dialecte és «parlar malament»: tothom en parla algun.
> Pregunta breu de sociolingüística o de lèxic en context.
? Què és la normalització lingüística? :: El procés perquè una llengua recuperi tots els usos.
? Quan es publiquen les *Normes ortogràfiques* del català? :: El 1913, impulsades per Fabra des de l'Institut d'Estudis Catalans.
? Què és la diglòssia? :: Que una llengua es reservi per a l'ús formal i l'altra per a casa.
? Quins dos blocs de dialectes té el català? :: L'oriental i l'occidental.
? Què és l'article salat? :: L'article *es, sa* que conserva el balear: *es mar, sa lluna*.
? Què és un hiperònim? :: Una paraula general que n'inclou d'altres: *vehicle* inclou *cotxe*.
? Què és la substitució lingüística? :: Que una comunitat abandona la seva llengua per una altra.
? Quina diferència hi ha entre derivació i composició? :: La derivació afegeix un afix (*florista*); la composició uneix dues arrels (*trencaclosques*).
guia: En una llar es parla català amb l'àvia i castellà amb la filla.
ver: cadena [user] Àvia => català > [user] Mare => totes dues > [baby] Filla => castellà ^1
paso: Com se'n diu? | interrupció de la transmissió => La llengua deixa de passar d'una generació a l'altra. | normalització de la llengua => És el procés contrari. | varietat dialectal => No parla de territori.
paso: Què la podria frenar? | que la filla hi trobi jocs, amics i sèries => Prestigi i ús. | que hi hagi més exàmens de gramàtica => Saber-ne no és fer-la servir. | que l'àvia parli també castellà => Així es perd abans.
fin: Una llengua es perd quan es deixa de parlar amb les criatures.
* Una comunitat deixa la seva llengua i n'adopta una altra. Com se'n diu? | substitució => Passa a poc a poc, en poques generacions. | normalització => És recuperar els usos. | derivació => És una manera de formar paraules.
* «Tothom sap català i castellà, però al jutjat només se'n sent un.» Quin concepte és? | diglòssia => Els usos estan repartits per prestigi. | derivació => És formar paraules noves. | dialecte => És una varietat del territori.
* Quin tret és propi del català occidental? | distingir *a* i *e* sense força => No fa vocal neutra. | fer la *o* sense força com una *u* => És del bloc oriental. | dir *sa lluna* i *es mar* => És l'article salat del balear.
* Quina relació hi ha entre *poma* i *fruita*? | la segona inclou la primera => *Fruita* és l'hiperònim. | volen dir el mateix => Això són sinònims. | volen dir el contrari => Això són antònims.
ver: anida fruita > poma ^0

# literatura-cat | Literatura: del segle XIX a avui | Literatura
idea: Una literatura que va renéixer, va callar per força i va tornar amb la Colometa cridant a la plaça del Diamant.
## La línia del temps
% tiempo 1833 [feather] Renaixença ; 1905 [mountain] Modernisme ; 1906 [trees] Noucentisme ; 1919 [zap] Avantguarda ; 1939 [luggage] exili ; 1962 [bird] postguerra
- Un poema obre la **Renaixença**. ^0
- El **Modernisme** i el **Noucentisme** se succeeixen de pressa. ^2
- Les **avantguardes** trenquen el vers. ^3
- El 1939, la llengua surt de l'escola i dels diaris, i molts autors, del país. ^4
- Els anys seixanta porten les grans obres de la **postguerra**. ^5
orden: Moviments | Renaixença: Aribau, Verdaguer, Guimerà > Modernisme: Maragall, Víctor Català, Rusiñol > Noucentisme: Eugeni d'Ors, Josep Carner > Avantguardes: Salvat-Papasseit, J. V. Foix > Exili i postguerra: Rodoreda, Espriu, Calders > Des dels setanta: Montserrat Roig, Quim Monzó
## Renaixença: tornar a escriure
% libros [feather] La pàtria / B. C. Aribau / 1833 => l'oda que l'obre ; [waves] L'Atlàntida / Jacint Verdaguer / 1877 => un continent enfonsat ; [mountain] Terra baixa / Àngel Guimerà / 1897 => el pastor i l'amo
- Volen recuperar la **llengua** i la **història**. ^0
- Verdaguer demostra que en català es pot escriure una gran **epopeia**. ^1
- Guimerà la porta al **teatre**. ^2
## Terra baixa, en escena
% teatro Terra baixa | fondo noche & e Manelic 25 azul | e Marta 50 rojo | e Sebastià 78 gris & d Sebastià Aquí mano jo | d Manelic He mort el llop!
- **Manelic**, pastor, baixa de la muntanya per casar-s'hi. ^1
- **Marta** depèn de l'amo des de petita. ^2
- **Sebastià** és el poder: tot és seu, també la gent. ^3
- El **llop** era ell. La terra alta és la puresa; la baixa, l'abús. ^4
## Modernisme: contra la grisor
% obra batllo | m 6 12 86 16 azul baranes com onades | m 2 80 96 18 ambar columnes com ossos
- L'artista se sent **sol** davant d'una societat que només compta diners. ^0
- Tria la **natura** i la **rebel·lia**. Mira la façana de Gaudí: ni una línia recta. ^2
- Maragall ho fa amb versos; Rusiñol, amb teatre i pintura.
## Solitud
% cadena [mountain] Puja => la Mila, a l'ermita > [user-x] Es veu sola => el marit no hi és > [leaf] El pastor => li ensenya a mirar > [footprints] Baixa => sola, i ho ha triat
- La **Mila** puja a viure a una ermita. ^0
- La muntanya és el mirall del que **sent**. ^1
- Al final baixa sola: ha decidit **qui vol ser**. ^3
## Noucentisme: ordre
% compara filas: Paisatge ; Actitud ; Lloc | [mountain] Modernisme: natura salvatge ; rebel·lia ; la muntanya | [trees] Noucentisme: un jardí ; mesura ; la ciutat
- El bosc es torna **jardí**. ^1
- El geni rebel, **feina ben feta** i institucions. ^2
- **Eugeni d'Ors** en fa la teoria; **Josep Carner**, els versos: *Els fruits saborosos* (1906). ^3
clasifica: Modernisme o Noucentisme? | Modernisme: natura salvatge, rebel·lia, llum i ombra ; Noucentisme: jardí, ordre, institucions
## Avantguarda: el poema es mira
% dib 100 56 | t 14 34 el & t 24 26 mar & t 36 20 puja | t 50 26 i & t 60 34 baixa & t 74 38 i torna & t 88 28 a pujar | t 50 50 exemple propi: les paraules fan l'onada
- Llegeix-ho… i mira-ho. ^1
- En un **cal·ligrama**, les paraules dibuixen el que diuen. ^2
- **Joan Salvat-Papasseit** en va escriure; **J. V. Foix** va acostar la poesia al somni.
## La Colometa
% dib 100 56 | fig c 50 26 44 tierra casa & fig n 50 44 16 rojo mujer | ico 22 14 5 gris bird & ico 80 16 5 gris bird | ico 30 30 5 gris bird & ico 72 32 5 gris bird & ico 16 38 5 gris bird & ico 86 42 5 gris bird & ico 38 10 5 gris bird & ico 64 8 5 gris bird | ! fig n 50 34 26 rojo mujer & T 50 10 aaah & t 50 53 el crit a la plaça
- La **Natàlia** es casa amb en Quimet, que li posa un altre nom: Colometa. ^0
- Ell porta coloms a casa. ^1
- Cada cop n'hi ha més. Ella hi treballa i s'**ofega**. ^2
- Passa la guerra. Molts anys després, crida: ho treu tot. ^3
- Ho explica ella mateixa, amb la llengua de cada dia. És *La plaça del Diamant* (1962), de **Mercè Rodoreda**.
## La pell de brau
% atlas es | T madrid Sepharad :: La península, com una pell de brau estesa
- Mira la península: sembla la pell d'un brau estesa a terra. ^0
- **Salvador Espriu** en diu ***Sepharad*** i hi demana diàleg en plena dictadura: *La pell de brau* (1960). ^1
## Abans i després
% libros [heart] Poesies / Ausiàs March / s. XV => l'amor per dins ; [sword] Tirant lo Blanc / Joanot Martorell / 1490 => un cavaller de carn i ossos ; [clock] L'hora violeta / Montserrat Roig / 1980 => les dones i la història ; [smile] El perquè de tot plegat / Quim Monzó / 1993 => contes d'humor sec
- Abans de tot, **Ramon Llull**, que ja escriu filosofia en català al segle XIII.
- El segle XV és el **segle d'or**. ^1
- Des dels setanta, veus noves: **Roig**, **Monzó**. ^3
parejas: Obra i autoria | Solitud = Víctor Català ; La plaça del Diamant = Mercè Rodoreda ; La pell de brau = Salvador Espriu ; Terra baixa = Àngel Guimerà ; L'Atlàntida = Jacint Verdaguer
! Explicar l'argument sense relacionar-lo amb el tema.
> Preguntes sobre les lectures obligatòries, que canvien cada curs: consulta la llista de la teva comunitat.
? Qui escriu *Mirall trencat*? :: Mercè Rodoreda, el 1974.
? Quina oda inicia la Renaixença catalana? :: *La pàtria*, de Bonaventura Carles Aribau, el 1833.
? Què busca la Renaixença catalana? :: Recuperar la llengua i la història pròpies.
? Què diferencia el Noucentisme del Modernisme català? :: El Noucentisme vol ordre, ciutat i mesura; el Modernisme, natura, llibertat i rebel·lia.
? Què és un cal·ligrama? :: Un poema en què les paraules dibuixen el que diuen.
? Què simbolitzen els coloms a *La plaça del Diamant*? :: L'ofec d'una vida que la Natàlia no ha triat.
? A què es refereix Espriu amb el nom de *Sepharad*? :: A la península Ibèrica, a Espanya: és el nom que li donaven els jueus.
? Què representa el llop a *Terra baixa*? :: El poder de l'amo, Sebastià, que abusa de la gent.
guia: A *La plaça del Diamant*, la casa de la Natàlia s'omple de coloms.
ver: dib 100 56 | fig c 50 26 44 tierra casa & fig n 50 44 16 rojo mujer | ico 22 14 5 gris bird & ico 80 16 5 gris bird & ico 30 30 5 gris bird & ico 72 32 5 gris bird | ico 16 38 5 gris bird & ico 86 42 5 gris bird & ico 38 10 5 gris bird & ico 64 8 5 gris bird ^1
paso: Què simbolitzen? | l'ofec d'una vida no triada => Ho diu tot sense dir-ho. | la pau després de la guerra => Aquí el símbol es capgira. | la riquesa de la família => No porten diners.
paso: Qui explica la història? | ella, en primera persona => Una veu oral que sembla parlar-te. | un narrador que ho sap tot => Només en sabem el que ella veu. | en Quimet, el seu marit => És un personatge, no la veu.
fin: Símbol, veu i context: tres idees per a qualsevol pregunta.
* Per què Caterina Albert signava com a Víctor Català? | per escriure sense que la jutgessin per ser dona => L'escàndol va arribar amb *La infanticida*. | per dissimular que era un autor molt conegut => Era una autora jove. | perquè el seu editor es deia Víctor Català => És un nom inventat.
* Un poema compara la ciutat amb un jardí ben endreçat. A quin moviment s'acosta? | Noucentisme => Ordre, mesura i ciutat. | Modernisme => Hi hauria natura salvatge. | Avantguarda => Hi hauria joc i ruptura.
* Quina obra retrata una dona que puja a viure a una ermita? | *Solitud* => De Víctor Català, el 1905. | *Terra baixa* => És el drama d'en Manelic. | *Mirall trencat* => És la història d'una família.
ver: cadena [mountain] Puja => a l'ermita > [user-x] Es veu sola > [footprints] Baixa => i ha triat ^0
* Què demana Espriu a *La pell de brau*? | diàleg entre els pobles => En plena dictadura. | tornar a l'edat mitjana => No és nostàlgia. | una guerra per la llengua => Demana el contrari.
`);
TEMARIO_DE('valenciano', String.raw`
# comentari-val | Comentari i comprensió de text | El text
idea: Primer què diu, després com ho diu i, al final, què en penses.
## Tres passos
% cadena [book-open] Comprendre => tema, resum i parts > [search] Analitzar => tipus, registre, recursos > [pencil] Escriure => la teua opinió
- **Què diu**: tema, resum i estructura. ^0
- **Com ho diu**: quin tipus de text és i quines marques deixa qui escriu. ^1
- **Què en penses**: un text propi, amb tesi i arguments. ^2
## Un tema ben dit
% cambia a Han talat / b els arbres de l'avinguda => a La destrucció / b de l'arbratge urbà
- Això és el que **ha passat**. ^0
- El tema és curt i **general**, i no diu si està bé o mal. ^1
## El resum, a escala
% barras línies | Text 24 ; *Resum 7
- Un quart o un terç del text, no la mitat. ^1
- Amb les teues paraules i sense opinar.
! Fer un resum més llarg que mig text.
## On està la tesi?
% dib 100 56 | caja 20 14 24 6 rojo & caja 20 24 24 6 gris & caja 20 34 24 6 gris & t 20 46 al principi | caja 50 14 24 6 gris & caja 50 24 24 6 gris & caja 50 34 24 6 rojo & t 50 46 al final | caja 80 14 24 6 rojo & caja 80 24 24 6 gris & caja 80 34 24 6 rojo & t 80 46 als dos llocs
- De vegades la idea ve primer i després s'explica. ^0
- De vegades primer hi ha exemples i s'acaba amb la idea. ^1
- I de vegades **obri i tanca** el text. ^2
## Qui parla deixa marques
% hoja {a:Malauradament}, han talat {b:trenta plataners}. / {c:Crec que} és {d:una decisió lamentable}. / {e:Qui no ho pensaria?} | m b azul una dada | m a ambar valora | m c verde primera persona | m d ambar adjectiu que jutja | m e rojo pregunta sense resposta
- *Trenta plataners* es pot comptar: és **objectiu**. ^1
- *Malauradament* ja et diu què sent. ^2
- *Crec que*: qui escriu es fa **present**. ^3
- *Lamentable* **jutja**. ^4
- La **pregunta retòrica** no espera resposta: et busca a tu. ^5
- Totes estes marques juntes es diuen **modalització**.
clasifica: Subjectiu o objectiu? | Subjectiu: malauradament, crec que, un èxit increïble ; Objectiu: el 40 %, segons l'informe, trenta plataners
## Quan vol dir el contrari
% dib 100 56 | fig 22 32 26 azul persona & ico 22 11 7 ambar clock & t 22 52 una hora esperant l'autobús | t 68 18 «Quina sort la nostra!» | t 68 32 què diu: estem contents | t 68 42 què vol dir: estem farts
- Fa una hora que espera. ^0
- I diu: «Quina sort la nostra!» ^1
- Les paraules van per un costat i la situació per un altre: és **ironia**. ^3
## Els connectors, com a senyals
% red [signpost] El text gira | [undo-2] Contrast => no obstant això, però ; [arrow-left] Causa => ja que, perquè, com que ; [arrow-right] Conseqüència => per consegüent, per tant ; [flag] Conclusió => en definitiva
- ***No obstant això***: ara ve una idea que **xoca**. ^1
- ***Com que***, ***ja que***: ara ve la **causa**. ^2
- ***Per consegüent***: ara ve el **resultat**. ^3
parejas: Connectors | no obstant això = contrast ; per consegüent = conseqüència ; ja que = causa ; a més = addició ; en definitiva = conclusió
## El registre depén de qui escolta
% cambia a Xe, / b em deixes / c els apunts? => a Bon dia, / b em podria deixar / c els apunts?
- Amb una amiga, **col·loquial**. ^0
- Amb una professora que no coneixes, **formal**. ^1
- Cap dels dos és millor: el registre ha d'**encaixar** amb la situació.
> Comprensió, anàlisi de recursos i redacció. Consulta el model d'examen vigent.
? Què és la modalització d'un text? :: Les marques que mostren l'actitud de qui parla.
? Què és el registre? :: El grau de formalitat adequat a la situació.
? Què és una pregunta retòrica? :: La que no espera resposta: servix per a implicar qui llig.
? Quins tres passos té un comentari de text? :: Comprendre què diu, analitzar com ho diu i escriure què en penses.
? Què indica el connector «no obstant això»? :: Contrast.
? Què no ha de portar mai un resum? :: La teua opinió.
? Posa un exemple de marca subjectiva en un text. :: *Malauradament*, *crec que* o un adjectiu valoratiu com *lamentable*.
guia: «L'ajuntament ha tornat a talar els arbres. Com que feien ombra, molestaven.»
ver: hoja {a:L'ajuntament ha tornat a talar els arbres.} / {b:Com que feien ombra, molestaven.} | m a azul un fet | m b ambar de veres molesta l'ombra? ^1
paso: Què hi ha en la segona frase? | una ironia => L'ombra és justament el que convé. | una dada => Ningú ha mesurat res. | una metàfora => No es compara res.
paso: Quina és la postura de qui escriu? | està en contra de la tala => La ironia li fa d'argument. | està a favor de la tala => Llig el to. | és neutral davant de la tala => Es posiciona, però de gairó.
fin: Anomena el recurs i explica quin efecte fa.
* Quin tema està ben formulat? | la destrucció de l'arbratge urbà => Curt, general i sense opinió. | talar els arbres està molt mal fet => És una opinió. | han talat trenta arbres => És un fet concret.
* «Segons l'informe, el 40 % dels arbres està malalt.» Com és esta frase? | objectiva => Dona una dada i diu d'on ix. | subjectiva => No valora res. | irònica => No diu el contrari del que pensa.
* «Plovia. No obstant això, eixírem.» Què indica *no obstant això*? | un contrast => Plovia, però eixiren igualment. | una causa => Seria *com que*. | un exemple => Seria *per exemple*.
ver: cadena [cloud-rain] Plovia > [undo-2] no obstant això > [footprints] eixírem ^2
* «Qui no voldria una avinguda amb ombra?» Quin recurs és? | una pregunta retòrica => No espera que li contestes. | una dada objectiva => No hi ha cap xifra. | una comparació => No hi ha dos coses comparades.

# llengua-val | Fonètica, accents i pronoms en valencià | Llengua
idea: La mateixa llengua amb solucions pròpies: *cante*, *este*, *seua* i un accent que mira cap avall.
## Set vocals amb força, cinc sense
% dib 100 56 | bola 16 10 5 azul i & bola 84 10 5 azul u & bola 50 47 5 rojo a & bola e 27 22 5 verde é & bola o 73 22 5 ambar ó & bola b 38 35 5 verde è & bola c 62 35 5 ambar ò & t 50 14 amb força: set | ! bola 16 10 5 azul i & bola 84 10 5 azul u & bola 50 47 5 rojo a & bola 32 28 5 verde e & bola 68 28 5 ambar o & t 50 14 sense força: cinc
- Amb força, la *e* i la *o* poden ser obertes o tancades: **set** sons. ^0
- Sense força, en queden **cinc**. No hi ha vocal neutra. ^1
## Com sona ací i allà
% tabla Escrius ; València ; Barcelona / caseta ; *a* clara ; neutra / porteta ; *o* ; *u* / cantar ; se sent la -r ; no se sent | col 2 | col 3
- El valencià separa la ***a*** de la *e* i la ***o*** de la *u*, encara que no tinguen força. ^1
- I en la major part del territori se sent la ***-r*** final. ^1
- En català central no passa cap d'estes tres coses. ^2
## L'accent que canvia de costat
% tabla En general ; En valencià / cafè ; café / francès ; francés / comprèn ; comprén / conèixer ; conéixer | col 2
- Les regles són les mateixes. El que canvia és que ací moltes ***e*** són **tancades**. ^1
- Continuen obertes *què, perquè, València, cinquè*.
## Jo cante
% declina cant | e rojo València: jo cante => i també: *que jo cante* | o azul Barcelona: jo canto => i després: *que jo canti* | ara rojo València: si jo cantara => abans de *cantaria* | és azul Barcelona: si jo cantés => la mateixa idea
- La primera persona acaba en ***-e***. ^1
- L'imperfet de subjuntiu fa ***-ara***: *si jo cantara*. ^3
## Este, eixe, aquell
% dib 100 56 | fig 14 30 26 azul persona & t 14 49 jo & ico 30 34 5 rojo book & t 30 45 este | fig 62 30 26 verde persona & t 62 49 tu & ico 48 34 5 ambar book & t 48 45 eixe | ico 90 34 5 lila book & t 90 45 aquell
- El que tinc **jo** a prop: ***este***. ^0
- El que tens **tu** a prop: ***eixe***. ^1
- El que està lluny de tots dos: ***aquell***. ^2
## Les formes pròpies
% tabla Valencià ; Altres varietats / meua, teua, seua ; meva, teva, seva / huit ; vuit / eixir ; sortir / xiquet ; nen | col 1
- Totes són **normatives**: cap és més correcta que una altra. ^1
- Tria un model i mantin-lo fins al final del text.
! Mesclar *este* i *aquest* en la mateixa redacció.
## Quatre preguntes al verb
% cadena [box] Què? => el, la, els, les > [layers] Quina quantitat? => en > [user] A qui? => li, els > [map-pin] On? => hi
- *Compre… què?* ^0
- *Compre… quants?* ^1
- *Escric… a qui?* ^2
- *Vaig… on?* ^3
## El pa, pa i això
% tabla Frase ; Pronom ; Per què / Vull el pa ; El vull ; és un de concret / Vull pa ; En vull ; és una quantitat / No sé què passarà ; No ho sé ; és una idea / És simpàtica ; Ho és ; és un atribut | fila 1 | fila 2 | fila 3 | fila 4
- Amb article: ***el, la, els, les***. ^1
- Sense article: ***en***. ^2
- Per a tota una **idea** o un **atribut**: ***ho***. ^4
clasifica: Quin pronom? | en: vull pa, parle de futbol, tinc dos germans ; ho: no sé què passarà, és simpàtica ; li: escric a l'àvia
## Cap a Alcoi i des d'Alcoi
% dib 100 56 | fig p 22 30 22 azul persona & ico 78 28 10 ambar house & t 78 45 Alcoi & flecha 34 30 64 30 verde & t 49 22 vaig a Alcoi: hi vaig | ! fig p 62 30 22 azul persona & ico 78 28 10 ambar house & t 78 45 Alcoi & mueve p 22 30 & flecha 64 30 36 30 rojo & t 49 22 vinc d'Alcoi: en vinc
- Cap a un lloc: ***hi***. ^0
- Des d'un lloc: ***en***. ^1
## Dos pronoms: primer a qui
% cambia a Compre / b els llibres / c a ma mare => b Els / a compre / c a ma mare => c Li / b 'ls / a compre :: primer a qui, després què
- *Els llibres*, ***els***. ^1
- *A ma mare*, ***li***. I passa davant: ***li'ls** compre*. ^2
- En singular, *li'l compre*.
## L'obligació
% cambia a Tinc que / b estudiar => a He d' / b estudiar
- *Tinc que* és un castellanisme. ^0
- En valencià, **haver de**: *he d'estudiar*, *has de vindre*. ^1
> Transformar, justificar accents o substituir per pronoms.
? Quina és la primera persona del present de *perdre* en valencià? :: *Jo perd*.
? Posa el pronom feble: «Vaig a Alcoi». :: Hi vaig.
? Quantes vocals sense força té el valencià? :: Cinc: *a, e, i, o, u*. No té vocal neutra.
? Com s'escriu en valencià *cafè* i *francès*? :: *Café* i *francés*, amb accent tancat.
? Quina diferència hi ha entre *este* i *eixe*? :: *Este* és a prop de qui parla; *eixe*, a prop de qui escolta.
? Com es diu en valencià «vint-i-vuit»? :: *Vint-i-huit*.
? En valencià, què va primer: *li* o *els*? :: *Li*: li'ls compre.
? Com es diu en valencià «tengo que venir»? :: *He de vindre*.
guia: *Compre els llibres a ma mare.* Canvia els dos complements per pronoms.
ver: cambia a Compre / b els llibres / c a ma mare => b Els / a compre / c a ma mare => b Els / c li / a compre => c Li / b 'ls / a compre ^0
paso: Quin pronom substituïx *els llibres*? | els => Són uns de concrets, masculí plural. | en => Seria per a *compre llibres*. | ho => És per a una idea.
paso: Quin pronom substituïx *a ma mare*? | li => Respon a *a qui?*. | la => Respondria a *què?*. | hi => Seria per a un lloc.
paso: Com queden junts en valencià? | li'ls compre => Primer a qui, després què. | els li compre => L'orde és el contrari. | els hi compre => No és la forma valenciana.
fin: Li'ls compre.
* Quina frase és correcta? | he d'estudiar => L'obligació es fa amb *haver de*. | tinc que estudiar => És un castellanisme. | hi ha que estudiar => També ho és.
* Quina redacció manté un sol model? | *este matí cante amb ma germana* => *Este* i *cante* van junts. | *aquest matí cante amb ma germana* => *Aquest* és d'un altre model. | *este matí canto amb ma germana* => *Canto* és d'un altre model.
* «No sé què passarà.» Com queda amb pronom? | no ho sé => És tota una idea. | no el sé => No és un nom concret. | no en sé => No és cap quantitat.
ver: cambia a No / b sé / c què passarà => a No / c ho / b sé ^0
* Quina paraula manté l'accent obert en valencià? | perquè => Com *què* i *València*. | café => En valencià, tancat. | francés => En valencià, tancat.
hueco: Present de *cantar*, model valencià: jo [cante] => La primera persona fa *-e*.

# societat-val | Lèxic, varietats i sociolingüística | Llengua
idea: Saber d'on ve la teua manera de parlar és la millor defensa contra qui diu que no val.
## Una fulla que ja no és d'arbre
% dib 100 56 | ico 24 24 10 verde leaf & t 24 42 fulla d'arbre | flecha 38 24 60 24 rojo & t 49 16 s'hi assembla & ico 75 24 10 azul file & t 75 42 fulla de paper
- Prima i plana, com la d'un arbre. ^0
- Per la **semblança**, el paper pren el nom. És una **metàfora**. ^1
## Beure un got sense mossegar el vidre
% dib 100 56 | ico 28 24 12 cian glass-water & t 28 46 «beure un got» | t 72 18 el que dius: el got & t 72 30 el que beus: l'aigua
- Ningú es beu el vidre. ^0
- Dius el **recipient** i entenem el **contingut**: estan junts. És una **metonímia**. ^1
## Paraules que amortixen
% cambia a Va / b morir => a Va / b traspassar
- Hi ha paraules que fan mal. ^0
- Un **eufemisme** les suavitza. ^1
## La mateixa cosa, un altre nom
% tabla València ; Catalunya / fraula ; maduixa / espill ; mirall / xiquet ; nen / eixir ; sortir | col 1 | col 2
- Són **sinònims geogràfics**. ^1
- Els entenen als dos costats, i els dos són **correctes**. ^2
parejas: Relacions | Taronja i fruita = hipònim i hiperònim ; Eixir i entrar = antònims ; Fraula i maduixa = sinònims geogràfics ; Traspassar i morir = eufemisme i paraula directa
## Una llengua, diversos noms
% atlas prov@37.7,-2.6,43.3,5.4 | z ambar Castellón, Valencia, Alicante = valencià | z azul Gerona, Barcelona, Tarragona, Lérida, Baleares = català :: Aproximat, per províncies: també hi ha comarques de parla castellana
- El **valencià** és la varietat occidental que es parla en bona part del territori valencià. ^0
- La filologia i l'**AVL** diuen el mateix: és la llengua que en altres llocs s'anomena **català**. ^1
! Dir en un text acadèmic que valencià i català són dos llengües diferents.
## Quatre maneres de parlar valencià
% atlas prov@37.7,-1.8,40.9,1 | z ambar Castellón, Valencia, Alicante & e 40.2,-.1 septentrional | e 39.55,-.5 apitxat | e 38.95,-.45 meridional | e 38.35,-.65 alacantí :: Situació aproximada
- Al nord, el **septentrional**. ^0
- A València i l'Horta, l'**apitxat** o central. ^1
- Més avall, el **meridional** i l'**alacantí**. ^3
## L'apitxat fa les consonants sordes
% cambia a j / b ove => a tx / b ove :: Així sona, no així s'escriu
- S'escriu *jove* a tot arreu. ^0
- En apitxat, la *j* perd la vibració i sona *tx*. ^1
## Tres dates que fan norma
% tiempo 1932 [handshake] Normes de Castelló ; 1983 [school] Llei d'ús ; 1998 [landmark] naix l'AVL
- Les **Normes de Castelló** adopten l'ortografia de Fabra. ^0
- La **Llei d'ús i ensenyament del valencià** el porta a l'escola. ^1
- L'**Acadèmia Valenciana de la Llengua** n'és la institució normativa. ^2
clasifica: Terme correcte? | Valencià: bústia, llavadora, ordinador ; Castellanisme: buzón, lavadora, ordenador
## Una llengua per a casa i una altra per al banc
% compara filas: On ; Quina llengua | [house] De portes endins: casa, festes, amics ; valencià | [landmark] De portes enfora: banc, metge, contracte ; castellà
- Les mateixes persones parlen les dos. ^1
- Però cada una té el seu lloc, i un té més **prestigi**. És **diglòssia**. ^2
## Que servisca per a tot
% cadena [school] Escola > [tv] Televisió > [stethoscope] Metge > [briefcase] Faena
- **Normalitzar** és omplir els buits: també el metge i la faena. ^2
- Una llengua es normalitza quan servix per a **tot**. ^3
## Un prejuí es desmunta amb una pregunta
% dialogo valenciano Toni: El valencià és una llengua aspra. / lengua Neus: Quina regla ho diu? / valenciano Toni: Cap. És el que he sentit sempre.
- Un **prejuí lingüístic** jutja sense base. ^0
- Pregunta en què es basa. ^1
- No hi ha llengües aspres ni dolces: hi ha **costums**. ^2
> Pregunta teòrica curta, de vegades a partir d'un text.
? Què són les Normes de Castelló? :: L'acord ortogràfic de 1932 que unifica la manera d'escriure valencià.
? Què és l'apitxat? :: El subdialecte de València i comarques pròximes, que fa sordes consonants com la *j* de *jove*.
? Què és l'AVL? :: L'Acadèmia Valenciana de la Llengua, la institució que fixa la norma del valencià, creada el 1998.
? Què és una metonímia? :: Dir una cosa pel nom d'una altra que hi està en contacte: *beure un got*.
? Què és un eufemisme? :: Una paraula que en suavitza una altra: *traspassar* per *morir*.
? Què és un prejuí lingüístic? :: Un juí sense base sobre una llengua o sobre qui la parla.
? De quin any és la Llei d'ús i ensenyament del valencià? :: De 1983.
? Quan es diu que una llengua està normalitzada? :: Quan servix per a tots els usos: casa, escola, administració, mitjans.
guia: En un poble, el valencià es parla a casa i en festes, però al banc i al metge es fa servir el castellà.
ver: compara filas: Quina llengua | [house] Casa i festes: valencià | [landmark] Banc i metge: castellà ^1
paso: Com es diu esta situació? | diglòssia => Els usos estan mal repartits. | bilingüisme equilibrat => Els usos no són iguals. | monolingüisme => Hi ha dos llengües.
paso: Quina mesura és de normalització? | que el banc atenga en valencià => Ompli un buit d'ús. | que hi haja un concurs de paraules rares => És divertit, però no canvia usos. | que les festes siguen en castellà => Lleva un ús que ja tenia.
fin: Una llengua es normalitza quan servix per a tot.
* «El valencià és aspre.» Què és esta frase? | un prejuí lingüístic => Jutja sense cap base. | una regla de gramàtica => No diu com s'escriu res. | un tret dialectal => No descriu cap so.
* El *ratolí* de l'ordinador es diu així perquè és menut i té cua. Què és? | una metàfora => El nom ve de la semblança. | una metonímia => No està en contacte amb cap animal. | un eufemisme => No suavitza res.
ver: dib 100 56 | ico 26 24 10 gris rat & t 26 42 ratolí | flecha 40 24 60 24 rojo & ico 74 24 10 azul mouse & t 74 42 ratolí ^0
* Quina norma ortogràfica adopten les Normes de Castelló? | la de Pompeu Fabra => El 1932. | la de Joan Fuster => Era assagista, i més jove. | la de l'AVL => Naix molt després.
* *Fraula* i *maduixa* són… | sinònims geogràfics => La mateixa fruita en dos territoris. | hipònim i hiperònim => Cap inclou l'altra. | antònims graduals => No són contràries.

# literatura-val | Literatura contemporània | Literatura
idea: De Fuster pensant el país a Estellés cantant l'amor entre la fam i la dictadura.
## Una mirada llarga
% tiempo 1459 [heart] mor March ; 1490 [sword] Tirant ; 1859 [feather] Renaixença ; 1962 [help-circle] Fuster ; 1971 [flame] Estellés ; 1978 [theater] Sirera
- Al segle XV, el **segle d'or**. ^1
- Al XIX, la **Renaixença** torna a escriure en la llengua. ^2
- En la dictadura, **Fuster** pensa i **Estellés** canta. ^4
- Amb la democràcia, teatre i novel·la nova. ^5
orden: Una mirada llarga | Ausiàs March: segle XV > Renaixença: Teodor Llorente > Postguerra: Estellés i Fuster > Democràcia: Sirera, Simó
## El segle d'or
% libros [heart] Poesies / Ausiàs March / s. XV => l'amor per dins ; [sword] Tirant lo Blanc / Joanot Martorell / 1490 => un cavaller de carn i ossos ; [church] Vita Christi / Isabel de Villena / 1497 => la vida de Crist, des de les dones
- **March** deixa el provençal i escriu en la llengua del carrer. ^0
- **Martorell** fa un cavaller que menja, dubta i s'enamora. ^1
- **Villena**, abadessa, conta els Evangelis des de les dones. ^2
## Fuster: pensar és dubtar
% red [lightbulb] L'assaig de Fuster | [help-circle] Dubte => res per segur ; [smile] Ironia => riu i fa pensar ; [scissors] Frase curta => talla i avança
- **Joan Fuster** no dona lliçons: **pregunta**. ^1
- Desmunta un tòpic amb una **ironia**. ^2
- I ho fa en poques paraules. ^3
- *Nosaltres, els valencians* (1962): qui som i d'on venim. *Diccionari per a ociosos*: idees per orde alfabètic.
## Estellés: l'amor en una ciutat trista
% dib 100 56 | poli negro 4,4 96,4 96,50 4,50 & caja 16 34 16 32 gris & caja 36 38 14 24 gris & caja 66 36 14 28 gris & caja 86 32 14 36 gris & t 50 10 València, postguerra | fig 46 38 20 rojo mujer & fig 55 38 20 azul persona | ico 50 21 6 rosa heart & t 50 54 la mateixa ciutat, una altra llum
- Una ciutat fosca: **fam**, por i silenci. ^0
- Enmig, dos persones que s'estimen. ^1
- **Vicent Andrés Estellés** canta l'amor de cada dia contra tot allò: *Llibre de meravelles* (1971). ^2
## Paraules de cada dia dins del vers
% poema {a:No hi havia a València} / {b:dos amants} {c:com nosaltres} | m a azul un lloc de veres | m b rojo un amor | m c ambar i una mica de fanfarronada
- Comença com si contara una **notícia**. ^1
- Tot seguit, l'**amor**. ^2
- I un to **col·loquial i solemne** alhora: ho diu amb paraules planes, però ho diu en gran. ^3
## Enric Valor: del foc al llibre
% cadena [flame] Vora el foc => algú conta > [ear] Enric Valor => escolta i apunta > [book-open] Rondalles => i es poden llegir
- Els contes anaven de boca en boca. ^0
- **Valor** els arreplega i els torna a escriure. ^1
- Són les ***Rondalles valencianes***. ^2
- També és novel·lista: *Sense la terra promesa*.
## Matèria de Bretanya
% cadena [baby] Una xiqueta => juga a Altea > [hourglass] Els anys => passen > [pencil] L'escriptora => ho recorda a trossos
- **Carmelina Sánchez-Cutillas** torna a la seua infantesa vora la mar. ^0
- No és una autobiografia ordenada: són **records solts**, amb la mirada de la xiqueta. ^2
- Es publica el 1976.
## La plaça del Diamant
% dib 100 56 | fig 50 26 44 tierra casa & fig 50 44 16 rojo mujer | ico 22 14 5 gris bird & ico 80 16 5 gris bird & ico 30 30 5 gris bird & ico 72 32 5 gris bird & ico 16 38 5 gris bird & ico 86 42 5 gris bird
- La **Natàlia** viu una vida que ha triat un altre. ^0
- Els coloms omplin la casa: l'**ofeguen**. ^1
- La novel·la de **Mercè Rodoreda** (1962) també sol entrar en les lectures. Comprova la llista d'enguany.
## El verí del teatre
% teatro El verí del teatre | fondo salon & e Marqués 72 gris | e Actor 30 azul & d Marqués Beva, beva | d Marqués Ara voldria una mort de veres
- Un **marqués** convida un **actor** a sa casa. ^1
- Li fa beure una copa. ^2
- I li demana que no represente la mort: que **la visca**. ^3
- El va escriure **Rodolf Sirera** el 1978. Pregunta fins on pot arribar l'art.
## Veus de la postguerra i la democràcia
% libros [user] La dona forta / Maria Beneyto / 1967 => dones que volen decidir ; [factory] Júlia / Isabel-Clara Simó / 1983 => una treballadora d'Alcoi
- **Maria Beneyto**: poesia i novel·la en plena dictadura. ^0
- **Isabel-Clara Simó**: narrativa que arriba a molts lectors. ^1
parejas: De qui és? | Llibre de meravelles = Vicent Andrés Estellés ; Nosaltres, els valencians = Joan Fuster ; Vita Christi = Isabel de Villena ; Tirant lo Blanc = Joanot Martorell ; El verí del teatre = Rodolf Sirera
clasifica: Gènere? | Assaig: Joan Fuster ; Poesia: Vicent Andrés Estellés, Ausiàs March ; Rondalla: Enric Valor ; Teatre: Rodolf Sirera
! Recitar la biografia i oblidar-se de l'obra.
> Exposició sobre autors i obres. La llista oficial pot canviar cada curs: comprova-la.
? Què són les *Rondalles valencianes*? :: Contes tradicionals arreplegats i recreats per Enric Valor.
? Quin període abraça la literatura valenciana «de postguerra»? :: Des de 1939, amb la llengua perseguida en l'espai públic, fins als anys seixanta aproximadament.
? Qui va escriure *Nosaltres, els valencians*? :: Joan Fuster, el 1962.
? Quin és el tema central del *Llibre de meravelles*? :: L'amor i la vida de cada dia en la València de la postguerra.
? Quins trets té l'assaig de Joan Fuster? :: Ironia, dubte i frases curtes que fan pensar.
? De què parla *Matèria de Bretanya*? :: De la infantesa de Carmelina Sánchez-Cutillas a Altea, a base de records.
? Què demana el marqués a *El verí del teatre*? :: Que l'actor visca una mort de veritat, en compte de representar-la.
? Quins tres noms del segle d'or valencià has de saber? :: Ausiàs March, Joanot Martorell i Isabel de Villena.
guia: Estellés escriu: «No hi havia a València dos amants com nosaltres».
ver: poema {a:No hi havia a València} / {b:dos amants} {c:com nosaltres} | m b rojo de què parla? | m a azul com si ho contara a un veí & m c ambar i en gran ^1
paso: Quin tema obri? | l'amor quotidià en una ciutat trista => Eros contra la postguerra. | la guerra i els seus combats => N'és el fons, no el tema. | el paisatge de l'horta valenciana => Parla d'una ciutat.
paso: Quin to té? | col·loquial i solemne alhora => Paraules de cada dia dins del vers. | científic i molt objectiu => Parla en primera persona. | burlesc de principi a fi => Té humor, però va de veres.
fin: Tema, to i context en tres línies.
* Què caracteritza l'assaig de Fuster? | ironia, dubte i frases curtes => Escèptic i clar. | versos rimats i solemnes => L'assaig és prosa. | aventures de cavallers => Això és el *Tirant*.
* Un llibre arreplega contes que la gent es contava vora el foc. De qui podria ser? | d'Enric Valor => Són les *Rondalles valencianes*. | de Joan Fuster => Escriu assaig. | de Rodolf Sirera => Escriu teatre.
ver: cadena [flame] Vora el foc => algú conta > [ear] Algú escolta > [book-open] Un llibre ^2
* Quin fons històric té el *Llibre de meravelles*? | la postguerra => Fam, por i silenci. | la conquesta de Jaume I => És del segle XIII. | la Transició => Es publica abans.
* Què fa diferent el *Tirant lo Blanc* d'altres llibres de cavalleries? | un cavaller humà i creïble => Menja, dorm, dubta i fa testament. | dracs i mags a cada pàgina => És el que evita. | versos dedicats a Déu => És prosa, i de cavalleries.
`);
TEMARIO_DE('gallego', String.raw`
# comentario-gal | Comprensión e comentario de texto | O texto
idea: Primeiro entende, despois explica e só ao final opina.
## Un texto, tres preguntas
% hoja # A escola do val / {a:Pechou a escola do val.} {b:Quedaban catro nenos e unha mestra que os coñecía polo nome.} / {c:Agora van nun autobús que non sabe o nome de ninguén.} | m a azul o feito | m b verde o que se perde | m c ambar o que pensa
- *Que pasou?* Un **feito**: pecha unha escola. ^1
- *Por que importa?* Alí **coñecían** a cada quen. ^2
- *Que pensa quen escribe?* Que saímos **perdendo**. ^3
## O tema é unha etiqueta
% cambia a Pechou / b a escola do val => a O abandono / b do mundo rural
- Isto é o que **pasa** no texto. ^0
- O tema sobe un chanzo: é curto, **xeral** e sen opinión. ^1
## Tema e tese
% compara filas: Responde ; Exemplo | [tag] Tema: de que trata? ; a vida na aldea | [flag] Tese: que defende? ; pechar escolas baleira a aldea
- Dous textos contrarios poden ter o mesmo **tema**. ^1
- A **tese** é a postura de quen escribe. ^2
## O resumo, a escala
% barras liñas | Texto 20 ; *Resumo 6
- Se non che din outra cousa, entre un cuarto e un terzo do texto. ^1
- Coas túas palabras e sen opinar.
! Copiar frases do texto no resumo.
## Que tipo de texto é?
% compara filas: Que busca ; Pista | [book-open] Narrativo: contar feitos ; verbos en pasado | [image] Descritivo: amosar como é ; adxectivos | [info] Expositivo: informar ; datos | [megaphone] Argumentativo: convencer ; tese e razóns
- Mira primeiro que quere **de ti** quen escribe. ^1
- Despois busca a **pista** que o demostra. ^2
clasifica: Que tipo de texto? | Argumentativo: editorial, columna de opinión ; Expositivo: enciclopedia, artigo científico ; Narrativo: conto, crónica dunha viaxe
## Os conectores son sinais
% red [signpost] O texto xira | [undo-2] Contraste => porén, mais, non obstante ; [arrow-left] Causa => posto que, xa que, porque ; [arrow-right] Consecuencia => xa que logo, polo tanto ; [plus] Adición => ademais, tamén
- ***Porén***: vén unha idea que **choca**. ^1
- ***Posto que***: vén a **causa**. ^2
- ***Xa que logo***: vén o **resultado**. ^3
parejas: Conectores | porén = contraste ; xa que logo = consecuencia ; posto que = causa ; ademais = adición ; é dicir = aclaración
## Cando di o contrario do que pensa
% dib 100 56 | ico 26 12 9 gris cloud-rain-wind & fig 26 37 24 azul persona & t 26 53 leva chovendo un mes | t 68 20 «Outro día de praia!» | t 68 34 o que di: vai sol | t 68 44 o que quere dicir: que farta estou
- Leva chovendo un mes. ^0
- E di: «Outro día de praia!» ^1
- As palabras van por un lado e a situación por outro: é **ironía**. ^3
## O teu texto, en cinco pasos
% cadena [flag] Tese => que defendes > [circle-check] Razón 1 => a máis clara > [circle-check] Razón 2 => con exemplo > [undo-2] Obxección => que che dirían > [door-closed] Peche => volve á tese
- Empeza pola **tese**, nunha soa frase. ^0
- Dúas razóns ben explicadas valen máis ca cinco apuntadas. ^2
- Responde a unha **obxección** e pecha. ^4
orden: Comentar un texto | tema > resumo > estrutura > recursos > texto propio
> Preguntas de comprensión, resumo e texto argumentativo. Consulta o modelo da CIUG.
? Que é a cohesión dun texto? :: A unión entre frases: conectores, pronomes e sinónimos.
? Que é a adecuación dun texto? :: Que encaixe coa situación e coa persoa que le.
? Que é a tese dun texto argumentativo? :: A idea que defende quen escribe.
? Que indica o conector «porén»? :: Contraste: vale por *mais* ou *non obstante*.
? Que indica o conector «xa que logo»? :: Consecuencia: vale por *polo tanto*.
? Que é a ironía? :: Dicir unha cousa para dar a entender a contraria.
? Canto debe ocupar un resumo se o exame non o di? :: Entre un cuarto e un terzo do texto.
guia: «Din que a aldea morre. Curioso: cada domingo hai máis coches ca vacas.»
ver: hoja {a:Din que a aldea morre.} {b:Curioso:} {c:cada domingo hai máis coches ca vacas}. | m a azul o que se di | m b ambar curioso de verdade? & m c rojo quen vén, e a que ^1
paso: Que recurso hai? | unha ironía => O contraste entre coches e vacas fai pensar. | unha hipérbole => Non esaxera, contrapón. | unha aliteración => Non se repiten sons.
paso: Que critica? | que a aldea só se use os domingos => É unha crítica ao abandono do rural. | que haxa demasiadas vacas => Di que hai poucas. | que os coches contaminen => Son só o exemplo.
fin: Recurso, efecto e idea.
* Que enunciado é un tema? | o abandono do mundo rural => Breve, xeral e sen opinión. | a aldea morre e dá pena => Leva unha opinión. | pechou a escola do val => É un feito concreto.
* «Choveu todo o día; porén, saímos.» Que indica *porén*? | un contraste => Chovía, mais saíron igual. | unha causa => Sería *posto que*. | un exemplo => Sería *por exemplo*.
ver: cadena [cloud-rain] Choveu > [undo-2] porén > [footprints] saímos ^2
* «A lei aprobouse en 1983.» Que é? | un feito => Pódese comprobar. | unha opinión => Non valora nada. | unha ironía => Non ten dobre sentido.
* Que sobra sempre nun resumo? | a túa opinión => Vai noutro apartado. | a idea principal => É o que non pode faltar. | as túas palabras => Xusto hai que usalas.

# gramatica-gal | Acentos, contraccións e colocación do pronome | Lingua
idea: Tres costumes que delatan quen escribe en galego e quen traduce do castelán.
## Onde cae a forza?
% palabra mú-si-ca / mó-bil / ir-mán | parte | 1.1 rojo esdrúxula | 2.1 ambar grave | 3.2 verde aguda
- Parte a palabra en sílabas. ^1
- Na **antepenúltima**: esdrúxula. ^2
- Na **penúltima**: grave. ^3
- Na **última**: aguda. ^4
## Cando leva til
% tabla Palabra ; Leva til se remata… ; Exemplos / Aguda ; en vogal, ou vogal + n, s, ns ; avó, irmán, inglés / Grave ; doutro xeito ; móbil, túnel / Esdrúxula ; sempre a leva ; música | fila 1 | fila 2 | fila 3
- As **agudas** miran esta lista. ^1
- As **graves** fan o contrario. ^2
- As **esdrúxulas**, sempre. ^3
## Cantei non leva til
% palabra can-tei / a-zuis | parte | 1.2 rojo ditongo | 2.2 rojo ditongo
- En *cantei* a forza vai ao final, coma en *avó*. ^1
- Pero remata en **ditongo decrecente**: *ei*. Por iso, **sen til**. ^2
- O mesmo en *azuis*. ^3
## A til que separa dúas palabras
% dib 100 56 | ico 24 18 9 ambar bone & T 24 38 óso & t 24 48 o do can | fig 74 20 24 tierra leon & T 74 38 oso & t 74 48 o do monte
- *Óso*, con til: o do **esqueleto**. ^0
- *Oso*, sen til: o **animal**. ^1
- Tamén *é/e, só/so, máis/mais, pé/pe, dá/da, vén/ven*.
parejas: Que quere dicir | máis = cantidade ; mais = pero ; é = verbo ser ; e = conxunción ; vén = verbo vir ; ven = verbo ver
## Dúas palabras que se funden
% tabla Prep. ; o ; a ; un ; unha / en ; no ; na ; nun ; nunha / de ; do ; da ; dun ; dunha / con ; co ; coa ; cun ; cunha / por ; polo ; pola ; por un ; por unha / a ; ao, ó ; á ; a un ; a unha | fila 1 | fila 2 | fila 3 | fila 4 | fila 5
- *En + o*, ***no***: *no carro* é *dentro do carro*. ^1
- *De + unha*, ***dunha***. ^2
- *Con + a*, ***coa***. ^3
- *Por + os*, ***polos***. ^4
- *A + o*, ***ao*** ou ***ó***. ^5
## O pronome vai detrás
% cambia a Me / b chamo / c Uxía => b Chámo / a me / c Uxía
- En castelán empeza a frase. ^0
- En galego, **nunca**: vai detrás e pegado ao verbo. *Chámome Uxía*. ^1
! Empezar a frase con *me, te, se*: é o castelanismo que máis resta.
## E cando salta diante
% cambia a Chámo / b me / c así => d Non / b me / a chamo / c así => d Tamén / b me / a chamo / c así
- Sen nada diante, detrás. ^0
- Unha **negación** tira del cara a diante. ^1
- Tamén o fan *xa, tamén, sempre, só*, as preguntas e as subordinadas: *quero que **mo** digas*. ^2
clasifica: Detrás ou diante? | Detrás: vinte onte, déronmo, gústame ; Diante: non te vin, quen cho dixo, quero que mo digas
## TE ou CHE
% compara filas: Responde ; Exemplo | [eye] te: a quen vin? ; Vin**te** onte | [gift] che: a quen lle dei algo? ; Dei**che** un libro
- ***Te***, complemento **directo**: ti es o que se ve. ^2
- ***Che***, complemento **indirecto**: ti recibes algo. ^2
## O CHE que che fai cómplice
% dialogo gallego Uxía: Isto che é vida! / lengua Brais: Pero a min non me deches nada. / gallego Uxía: Non. Só quero que o vivas comigo.
- Ninguén lle dá nada a ninguén. ^1
- É o **dativo de solidariedade**: mete na escena a quen escoita. ^2
> Colocar til e pronomes ou corrixir un texto.
? Cal é a contracción de *en + aquel* en galego? :: *Naquel*.
? Cal é o feminino de *irmán*? :: *Irmá*.
? Por que *cantei* non leva til? :: Porque remata en ditongo decrecente.
? Onde vai o pronome átono nunha oración galega simple e afirmativa? :: Detrás do verbo e unido: *chámome*.
? Que palabras fan que o pronome galego salte diante do verbo? :: As negacións, os interrogativos, os nexos das subordinadas e adverbios como *xa, tamén, sempre, só*.
? En que se diferencian *te* e *che*? :: *Te* é complemento directo (*vinte*); *che*, indirecto (*deiche un libro*).
? Que é o dativo de solidariedade? :: Un pronome que mete na escena a quen escoita: *Isto che é vida*.
? En que se diferencian *máis* e *mais*? :: *Máis* é cantidade; *mais* significa *pero*.
guia: Corrixe: *Me gusta moito e non sei si virei.*
ver: hoja {a:Me gusta} moito e non sei {b:si} virei. | m a rojo algo falla | c a Gústame & m b rojo e aquí tamén | c b se ^1
paso: Como se escribe *me gusta*? | gústame => Nunca se empeza por un pronome átono. | gusta me => Vai unido ao verbo. | me gusta => É a orde do castelán.
paso: Como se escribe a conxunción de *non sei… virei*? | se => A conxunción é *se*. | si => É a afirmación, o contrario de *non*. | sé => En galego, o verbo é *sei*.
fin: Gústame moito e non sei se virei.
* Que frase está ben escrita? | Chámome Brais => O pronome, detrás. | Me chamo Brais => É a orde do castelán. | Chamo me Brais => Vai unido.
* «Non ___ vin na festa.» Que encaixa? | te => Ti es o que se ve: complemento directo. | che => Sería para *non che dei nada*. | ti => É a forma tónica.
* Por que *azuis* non leva til? | remata en ditongo decrecente => Coma *cantei*. | é unha palabra grave => A forza vai ao final. | leva a letra *z* => As consoantes non deciden.
ver: palabra a-zuis | parte | 2 rojo ditongo ^1
hueco: Contrae: *vou* (con + a) [coa] miña irmá => *Con* máis *a*.

# verbo-gal | Infinitivo conxugado, perífrases e sintaxe | Lingua
idea: O galego conxuga ata o infinitivo e resolve o tempo sen verbos compostos.
## Un só pasado
% verbal Pasado ; Agora ; Futuro | h -20 rojo Hoxe cantei | h -70 azul Onte cantei
- *Hoy he cantado* dise ***hoxe cantei***. ^1
- *Ayer canté*, ***onte cantei***. O mesmo tempo. ^2
- O galego **non ten** tempos compostos con *haber*.
## O pasado do pasado
% verbal Pasado ; Agora ; Futuro | h -40 azul cheguei | h -80 rojo xa marchara
- *Cheguei*: un pasado. ^1
- Antes diso, el ***marchara***: en castelán, *había marchado*. ^2
- Chámase **antepretérito**.
## Teño visto non é he visto
% verbal Pasado ; Agora ; Futuro | r -85 -15 5 verde téñoa visto moito
- *Teño* + participio existe, pero quere dicir outra cousa. ^0
- Unha vez e outra vez: **repetición**. ^1
## Tres formas que se confunden
% declina canta | ra azul antepretérito => *Xa **cantara** cando cheguei*: había cantado | se verde subxuntivo => *Se **cantase** mellor*: se cantase | ría naranja condicional => ***Cantaría** contigo*: se puidese
- ***-ra***: pasado do pasado. ^1
- ***-se***: algo que non é real, ou que se desexa. ^2
- ***-ría***: o que pasaría. ^3
## O infinitivo tamén se conxuga
% declina fala | r gris eu, el, ela => *para falar eu* | res rojo ti => *para falares ti* | rmos azul nós => *para falarmos nós* | rdes verde vós => *para falardes vós* | ren naranja eles, elas => *para falaren eles*
- *Eu* e *el*, sen terminación. ^1
- *Ti*, ***-es***. *Nós*, ***-mos***. *Vós*, ***-des***. *Eles*, ***-en***. ^5
- Así sabes quen fai a acción sen dicir o nome.
## Cando se usa
% cambia a É mellor / b ir => a É mellor / b irmos / c nós
- *É mellor ir*: vale para calquera. ^0
- *É mellor **irmos***: vale para **nós**. Ten suxeito propio. ^1
## Nunha perífrase, non
% cambia a Queremos / b irmos => a Queremos / b ir
- *Queremos* xa di quen: **nós**. ^0
- O infinitivo queda quieto: *queremos ir*. ^1
! Conxugar o infinitivo dentro dunha perífrase: *podemos irmos* é incorrecto.
## Dous verbos, unha idea
% tabla Perífrase ; Que engade / Hei ir ; intención / Teño que ir ; obriga / Vou ir ; futuro próximo / Acabo de ir ; hai un momento / Dei feito ; conseguilo con esforzo | fila 1 | fila 2 | fila 3 | fila 4 | fila 5
- *Hei ir* é unha promesa. ^1
- *Dei feito o traballo*: custou, pero está. ^5
parejas: Que significan | Hei ir = intención de futuro ; Teño que ir = obriga ; Dei feito o traballo = conseguilo con esforzo ; Vou ir = futuro próximo ; Acabo de ir = hai un momento
## Unha oración dentro doutra
% oracion Quero que veñas á festa | v 1 | n 2 | b 2-5 azul complemento directo | s 2-5 isto
- O verbo principal: ***quero***. ^1
- O nexo ***que*** abre outra oración. ^2
- Se a cambias por *isto* e funciona, é **substantiva**. ^4
## Substantiva, adxectiva, adverbial
% tabla Tipo ; Proba ; Exemplo / Substantiva ; cambia por *isto* ; quero que veñas / Adxectiva ; cambia por un adxectivo ; o libro que lin / Adverbial ; di cando, como, por que ; cando chegues | fila 1 | fila 2 | fila 3
- Cada tipo ten a súa **proba**. ^1
- *Que lin* di **cal** libro: adxectiva. ^2
- *Cando chegues* di o **momento**: adverbial. ^3
clasifica: Subordinadas | Substantiva: quero que veñas, di que chove ; Adxectiva: o libro que lin, a casa que mercaron ; Adverbial: cando chegues, porque chove
> Análise sintáctica e valores do *que* e do *se*.
? Que valor ten «cantara» en galego? :: Antepretérito de indicativo: *había cantado*.
? Pon un exemplo de infinitivo conxugado. :: *Para chegares a tempo, sae xa*.
? Como se di en galego «he comido»? :: *Comín*: non hai tempos compostos.
? Que quere dicir «téñoa visto moito»? :: Que a vin moitas veces: é repetición.
? Que terminación leva o infinitivo conxugado con *nós*? :: *-mos*: *falarmos*.
? Como queda o infinitivo galego dentro dunha perífrase? :: Sen conxugar: *queremos ir*, non *queremos irmos*.
? Que significa a perífrase «dei feito o traballo»? :: Que o conseguín, con esforzo.
? Con que palabra probas unha subordinada substantiva en galego? :: Con *isto*: *quero que veñas*, *quero isto*.
guia: Completa: *Antes de ___ (saír, nós), apagamos a luz.*
ver: cambia a Antes de / b ___ / c apagamos a luz => a Antes de / b nós ___ / c apagamos a luz => a Antes de / b saírmos / c apagamos a luz ^0
paso: Quen vai saír? | nós => Dío a paréntese, e *apagamos*. | eles => Sería *antes de saíren*. | vós => Sería *antes de saírdes*.
paso: Que forma do infinitivo encaixa? | saírmos => Terminación *-mos*. | saímos => É presente ou pretérito, non infinitivo. | saírdes => É de *vós*.
fin: Antes de saírmos, apagamos a luz.
* «Cando cheguei, el xa ___.» Que encaixa? | marchara => O pasado do pasado. | había marchado => É calco do castelán. | marchase => É subxuntivo.
ver: verbal Pasado ; Agora ; Futuro | h -40 azul cheguei | h -80 rojo ¿? ^2
* «Onte ___ a Uxía.» Que encaixa? | vin => O galego non ten tempos compostos. | he visto => Non existe en galego. | teño visto => Quere dicir repetición.
* Que frase é correcta? | podemos ir xuntos => Nunha perífrase, o infinitivo non se conxuga. | podemos irmos xuntos => *Podemos* xa di quen. | podemos irdes xuntos => Mestura *nós* e *vós*.
* «O libro que lin é longo.» Que tipo de subordinada é *que lin*? | adxectiva => Di cal libro. | substantiva => Non cambia por *isto*. | adverbial => Non di cando nin como.
hueco: Infinitivo conxugado: *para* [chegares] (chegar, ti) *a tempo* => Terminación *-es*.

# sociolinguistica-gal | A lingua na sociedade | Sociolingüística
idea: Unha lingua que foi de reis e de poetas, calou tres séculos na escrita e volveu.
## Unha lingua que naceu xunta
% atlas prov@36.7,-10.4,44.1,-4 | z azul Galicia, Portugal norte = galego-portugués | f 41.55,-8.42 > lisboa verde cara ao sur | ! z azul Galicia = galego & z verde Portugal = portugués :: Dúas linguas que foron unha
- Na Idade Media, a unha beira e á outra do Miño falábase **o mesmo**. ^0
- Coa conquista, baixa cara ao **sur**. ^1
- Cando Portugal é reino, as dúas ramas **sepáranse** pouco a pouco. ^2
## Lingua de reis e trobadores
% obra cantigas | m 3 4 94 92 ambar músicos na corte de Afonso X
- Entre os séculos XIII e XIV, poetas de toda a Península **cantan** en galego-portugués.
- Tamén un rei de Castela: **Afonso X**, nas *Cantigas de Santa María*.
- Cantigas de **amor**, de **amigo** e de **escarnio**.
## Tres séculos calada, menos na boca
% dib 100 56 | caja 22 28 26 40 blanco & t 22 28 castelán & t 22 53 no papel | fig 56 36 20 azul mujer & fig 72 36 20 verde persona & fig 86 40 14 ambar nino & t 71 14 galego & t 71 53 na casa
- Do XVI ao XVIII, o **papel** queda en castelán: son os **Séculos Escuros**. ^0
- Pero a xente **séguea falando**. Por iso non morreu. ^1
## O regreso
% tiempo 1863 [feather] Rosalía ; 1906 [landmark] RAG ; 1916 [users] Irmandades ; 1936 [volume-x] silencio ; 1981 [scroll-text] Estatuto ; 1983 [school] lei
- ***Cantares gallegos*** abre o **Rexurdimento**. ^0
- As **Irmandades da Fala** úsana en público. ^2
- A ditadura bótaa da vida pública. ^3
- O **Estatuto** faina oficial e a **lei de normalización** lévaa á escola. ^5
orden: O galego no tempo | Galego-portugués: cantigas medievais > Séculos Escuros: XVI ao XVIII, case sen escrita > Rexurdimento: século XIX > Irmandades da Fala: 1916 > Ditadura: fóra da vida pública > Estatuto de 1981 e Lei de normalización de 1983
## Catro palabras que se confunden
% compara filas: Que é ; Exemplo | [users] Bilingüismo: usar dúas linguas ; falas as dúas con todos | [scale] Diglosia: unha ten máis prestixio ; unha no xulgado, outra na casa
- O **bilingüismo** fala de cantas **sabes**. ^1
- A **diglosia**, de que **lugar** ocupa cada unha. ^2
- Cando unha lle gaña terreo á outra, hai **conflito lingüístico**.
## Normalizar ou normativizar
% compara filas: Pregunta ; Exemplo | [tv] Normalizar: úsase en todo? ; series, médico, xogos | [spell-check] Normativizar: hai unha norma? ; dicionario, ortografía
- **Normalizar** é dar **uso**. ^1
- **Normativizar** é dar **regras**. ^2
clasifica: Normalizar ou normativizar? | Normalizar: series en galego, atención no centro de saúde ; Normativizar: dicionario, normas ortográficas
## A cadea que se rompe
% cadena [user] Avoa => fala galego > [user] Nai => galego e castelán > [baby] Neta => só castelán
- A avoa fálao con todos. ^0
- A nai sabe os dous, pero á filla fálalle en castelán. ^1
- Rómpese a **transmisión interxeracional**. É o que sostén unha lingua. ^2
## Tres bloques e dous trazos
% atlas prov@41.7,-9.6,43.95,-6.5 | z papel Galicia & a azul 43.22,-8.6 43,-9.1 42.55,-8.95 42.1,-8.75 42.15,-8.5 42.7,-8.5 43.1,-8.42 : occidental | a verde 43.55,-7.9 43.2,-8.2 42.6,-8.28 42.12,-8.1 42.08,-7.6 42.6,-7.5 43.45,-7.55 : central | a ambar 43.4,-7.32 42.7,-7.32 42.12,-7.3 42.12,-7.02 42.7,-6.98 43.35,-7.12 : oriental :: Límites aproximados
- **Occidental**, **central** e **oriental**. ^2
- Na metade occidental oes a **gheada**: *ghato* por *gato*. ^0
- E na costa, o **seseo**: *sapato*. Son trazos do dialecto, **non erros**.
## A un prexuízo respóndeselle
% dialogo gallego Uxía: O galego non serve para a ciencia. / lengua Brais: Hai teses e revistas científicas en galego. / gallego Uxía: Pois diso non sabía nada.
- Un **prexuízo** xulga sen datos. ^0
- Respóndelle cun **dato**. ^1
parejas: Prexuízos e resposta | «Non serve para a ciencia» = hai teses e revistas en galego ; «É de vellos» = depende de que se transmita ; «Cada un fálao dunha maneira» = pasa en todas as linguas
## Cambiar de lingua por cortesía
% dialogo gallego Uxía: Bo día. A que hora abren? / lengua Señor: A las diez. / gallego Uxía: Ah, gracias. Hasta luego.
- Empeza en galego. ^0
- Contéstanlle en castelán… ^1
- …e cambia. É **converxencia cara á lingua dominante**: parece cortesía, pero vaille quitando usos ao galego. ^2
! Dicir «dialecto» para falar do galego: é unha lingua.
> Pregunta aberta de sociolingüística, moitas veces cun gráfico.
? Que son os Séculos Escuros da lingua galega? :: O período do XVI ao XVIII no que o galego case desaparece da escrita.
? Quen elabora a norma do galego? :: A Real Academia Galega, co Instituto da Lingua Galega.
? Que é a diglosia? :: Que unha lingua se use para o formal e outra para a casa.
? En que se diferencian normalizar e normativizar unha lingua? :: Normalizar é estender o seu uso; normativizar, fixar as súas regras.
? Que é a gheada? :: Un trazo dialectal do occidente galego: dicir *ghato* por *gato*. Non é un erro.
? Que é a transmisión interxeracional dunha lingua? :: Que os pais lla falen aos fillos.
? De que ano é a Lei de normalización lingüística de Galicia? :: De 1983.
? En que lingua escribe Afonso X as *Cantigas de Santa María*? :: En galego-portugués.
guia: Un gráfico (con datos inventados para practicar) amosa que os avós falan galego e os netos, castelán.
ver: barras % | Avós 60 ; Pais 40 ; Netos 15 ^3
paso: Que está a fallar? | a transmisión de pais a fillos => É o que sostén unha lingua. | a ortografía dos máis novos => Non depende dela. | a variedade dialectal da zona => Non é o problema.
paso: Que medida ataca esa causa? | lecer e redes en galego => Dá motivos para usala. | máis exames de gramática => Saber non é usar. | cambiar as regras do acento => Iso é normativizar.
fin: Dato, concepto, causa e proposta.
* Cambias de lingua porque a outra persoa che fala en castelán. Como se chama? | converxencia => Vas cara á lingua dominante. | normativización => É fixar regras. | seseo => É un trazo fonético.
* «Na aldea todos falan galego, pero os contratos asínanos en castelán.» Que é? | diglosia => Os usos están repartidos por prestixio. | seseo => É un xeito de pronunciar. | normalización => Sería o contrario.
* Que medida é de normalización? | dobrar series ao galego => Dálle un uso novo. | publicar un dicionario => É fixar a norma. | cambiar unha regra da til => É fixar a norma.
* Que lles pasou aos textos galegos nos Séculos Escuros? | case deixaron de escribirse => A lingua seguiu na boca da xente. | multiplicáronse en Castela => Iso foi na época das cantigas. | traducíronse todos ao portugués => Non houbo ese proceso.

# literatura-gal | Literatura: do Rexurdimento a hoxe | Literatura
idea: De Rosalía negándose a calar á narrativa actual, pasando por un barco de papel nunha botella.
## Liña do tempo
% tiempo 1863 [feather] Rosalía ; 1916 [users] Irmandades ; 1920 [book] Nós ; 1928 [ship] vangarda ; 1950 [library] Galaxia ; 1962 [brick-wall] Celso Emilio
- ***Cantares gallegos*** abre o **Rexurdimento**. ^0
- As **Irmandades** e o **Grupo Nós** queren unha cultura europea en galego. ^2
- A **vangarda** embarca. ^3
- Na posguerra, a editorial **Galaxia** volve publicar. ^4
orden: Etapas | Cantares gallegos: Rosalía, 1863 > Irmandades da Fala: 1916 > Grupo Nós: 1920 > Vangardas: De catro a catro, 1928 > Posguerra: Galaxia, 1950 > Longa noite de pedra: 1962 > Literatura actual
## Rexurdimento: tres voces
% libros [feather] Follas novas / Rosalía de Castro / 1880 => a dor por dentro ; [flame] Aires da miña terra / Curros Enríquez / 1880 => contra a inxustiza ; [trees] Queixumes dos pinos / Eduardo Pondal / 1886 => un pasado celta e heroico
- **Rosalía**, a intimidade. ^0
- **Curros**, a denuncia. ^1
- **Pondal**, a épica. Del é a letra do himno galego. ^2
## Rosalía, do pobo cara a dentro
% compara filas: Voz ; Tema ; Ton | [users] Cantares gallegos: a do pobo ; festas, traballo, emigración ; vivo | [moon] Follas novas: a dela ; soidade, dúbida, morte ; escuro
- ***Cantares gallegos*** parte de cantigas populares. ^1
- ***Follas novas*** mira cara a dentro. ^2
- As dúas falan de quen **marcha** e de quen **queda**. ^3
## A negra sombra
% dib 100 56 | fig p 42 36 26 azul mujer | fig 70 28 42 negro persona & t 70 53 sempre volve | ico 16 12 7 ambar sun | ico 16 34 6 cielo moon
- Unha persoa. ^0
- E unha **sombra** que non marcha. ^1
- Está no sol… ^2
- …e na noite. ^3
- Rosalía non di que é. Pode ser a dor, a morte, o medo: é un **símbolo** aberto.
## Grupo Nós: ollar para Europa
% libros [glasses] Cousas / Castelao / 1926 => debuxo e relato breve ; [compass] Arredor de si / Otero Pedrayo / 1930 => volver á terra ; [scroll-text] Sempre en Galiza / Castelao / 1944 => ensaio político
- **Castelao**: unha historia mínima e un debuxo. ^0
- **Otero Pedrayo**: un home viaxa por Europa e atópase en Galicia. ^1
- **Risco** é o teórico do grupo.
## De catro a catro
% dib 100 56 | curva azul 2,44 20,41 36,45 54,41 72,45 98,41 & fig b 24 34 18 tierra barco | mueve b 50 34 & t 50 10 follas dun diario de a bordo | mueve b 76 34 & ico 50 18 6 cielo moon
- **Manuel Antonio** era mariñeiro. O libro é a garda dun barco: de catro a catro. ^0
- Escribe coma nun **diario de a bordo**: sen rima, con ocos na páxina. ^1
- O mar é a **soidade**. Imaxes novas: é **vangarda**. ^2
- **Amado Carballo**, en *Proel* (1927), anima a paisaxe: as cousas teñen vida.
## Longa noite de pedra
% dib 100 56 | fig 50 34 22 azul persona | caja 50 6 92 8 gris o teito & caja 50 50 92 8 gris o chan | caja 8 28 8 36 gris & caja 92 28 8 36 gris | T 50 18 de pedra
- Un home só. ^0
- O teito é de pedra. O chan é de pedra. ^1
- As paredes tamén. ^2
- É a **ditadura**: un cárcere que o cobre todo. **Celso Emilio Ferreiro**, 1962. ^3
## Posguerra: tres camiños
% libros [wand] Merlín e familia / Álvaro Cunqueiro / 1955 => maxia na aldea ; [wine] A esmorga / Eduardo Blanco Amor / 1959 => vinte e catro horas de caída ; [brick-wall] Longa noite de pedra / Celso Emilio Ferreiro / 1962 => poesía social
- **Cunqueiro** leva o mago Merlín a vivir a Galicia. ^0
- **Blanco Amor** segue tres homes de taberna en taberna ata a desgraza. ^1
- **Celso Emilio** denuncia. ^2
clasifica: Que corrente? | Vangarda: Manuel Antonio, Amado Carballo ; Grupo Nós: Otero Pedrayo, Risco, Castelao ; Poesía social: Celso Emilio Ferreiro
## Desde os sesenta
% red [pen-tool] Voces novas | [shuffle] Nova Narrativa => Méndez Ferrín, Queizán ; [anchor] Xohana Torres => Penélope navega ; [heart] Manuel Rivas => Que me queres, amor?
- A **Nova Narrativa** trae técnicas europeas: monólogo, tempo roto. ^1
- **Xohana Torres** cambia o mito: Penélope non agarda, **tamén navega**. ^2
- **Rivas** chega ao cinema: *A lingua das bolboretas*. ^3
## O 17 de maio
% cadena [feather] 1863 => Cantares gallegos > [hourglass] Cen anos > [calendar] 1963 => primeiro Día das Letras
- *Cantares gallegos* leva a data do **17 de maio**. ^0
- Cen anos despois, a Real Academia Galega crea o **Día das Letras Galegas**. ^2
- Cada ano dedícase a unha persoa.
parejas: De quen é? | Follas novas = Rosalía de Castro ; Sempre en Galiza = Castelao ; A esmorga = Eduardo Blanco Amor ; Merlín e familia = Álvaro Cunqueiro ; De catro a catro = Manuel Antonio
! Confundir as Irmandades da Fala (1916) co Grupo Nós (1920), aínda que compartan xente.
> Tema de literatura e relación cun fragmento. O temario concreto publícao a CIUG.
? Que é a Nova Narrativa Galega? :: A renovación dos anos cincuenta e sesenta, con técnicas europeas: Méndez Ferrín, María Xosé Queizán, Gonzalo R. Mourullo.
? Que revista dá nome ao Grupo Nós? :: A revista *Nós*, fundada en 1920.
? Que obra abre o Rexurdimento galego? :: *Cantares gallegos*, de Rosalía de Castro, en 1863.
? Que simboliza a «longa noite de pedra» de Celso Emilio Ferreiro? :: A ditadura, vista coma un cárcere.
? Quen escribiu *De catro a catro*? :: Manuel Antonio, en 1928.
? Por que se celebra o Día das Letras Galegas o 17 de maio? :: Pola data de *Cantares gallegos*, de 1863.
? Que tres poetas forman o Rexurdimento galego? :: Rosalía de Castro, Curros Enríquez e Eduardo Pondal.
? Que conta *A esmorga*? :: As vinte e catro horas de tres homes que beben e destrúen ata a desgraza.
guia: Compara *Cantares gallegos* e *Follas novas*.
ver: compara filas: Voz ; Tema | [users] Cantares gallegos: a do pobo ; festa e denuncia | [moon] Follas novas: a dela ; soidade e dor ^0
paso: Que voz ten *Cantares gallegos*? | a voz popular => Parte de cantigas do pobo. | a voz dun mariñeiro => Iso é Manuel Antonio. | a voz dun narrador => É poesía.
paso: Que ton ten *Follas novas*? | íntimo e doído => A «negra sombra». | cómico e festivo => Non é o seu ton. | épico e guerreiro => Iso é Pondal.
fin: Do colectivo ao íntimo: a mesma voz.
* Un poema fala dun teito, un chan e unhas paredes de pedra. Que quere dicir? | que vive sen liberdade => É a ditadura. | que visita unha igrexa => A pedra é unha metáfora. | que lle gusta a montaña => A pedra pecha, non abre.
ver: dib 100 56 | fig 50 34 22 azul persona & caja 50 6 92 8 gris & caja 50 50 92 8 gris & caja 8 28 8 36 gris & caja 92 28 8 36 gris ^0
* Versos sen rima, ocos na páxina e un barco. A que corrente se achegan? | vangarda => É o mundo de *De catro a catro*. | Rexurdimento => Busca a voz popular ou épica. | poesía social => Denuncia a inxustiza.
* Que fai Penélope no poema de Xohana Torres? | navega ela tamén => Dálle a volta ao mito. | tece e agarda => É a versión antiga. | morre no mar => O poema é unha saída.
* Que une a Castelao, Risco e Otero Pedrayo? | o Grupo Nós => Galicia mirando a Europa. | a Nova Narrativa => É dos cincuenta e sesenta. | o Rexurdimento => É do século XIX.
`);
TEMARIO_DE('euskera', String.raw`
# testua | Testu-iruzkina: comprender y comentar | Testua
idea: Lehenengo ulertu, gero azaldu, eta azkenik iritzia eman: primero entender, después explicar y al final opinar.
## Cuatro palabras para empezar
% cadena [tag] Gaia => el tema > [list] Laburpena => el resumen > [layers] Egitura => la estructura > [message-circle] Iritzia => la opinión
- ***Gaia***: de qué trata, en una frase corta. ^0
- ***Laburpena***: las ideas principales, con tus palabras y sin opinar. ^1
- ***Egitura***: las partes. ^2
- ***Iritzia***: ahora sí, lo que piensas tú. ^3
## Un texto por dentro
% hoja {a:Azken urteotan} asko hitz egiten da {b:mugikorrari buruz}. / {c:Nire ustez}, tresna ona da, {d:baina} arduraz erabili behar da. | m a azul en los últimos años | m b verde sobre el móvil | m c ambar en mi opinión | m d rojo pero
- *Azken urteotan* abre el texto. ^1
- *Mugikorrari **buruz***: «**sobre** el móvil». Ahí está el tema. ^2
- *Nire ustez* avisa de que llega la **opinión**. ^3
- Y *baina* la matiza: es una buena herramienta, **pero** hay que usarla con cuidado. ^4
## Laburpena, por piezas
% palabra labur-pen-a / azal-pen-a | parte | 1.1 azul corto & 1.2 verde resultado & 1.3 ambar el, la | 2.1 azul explicar & 2.2 verde resultado & 2.3 ambar el, la
- *Labur* es **corto**. Con *-pen*, lo que resulta de acortar: el **resumen**. ^2
- *Azaldu* es explicar. ***Azalpena***, la **explicación**. ^3
- La *-a* final es el artículo: *el*, *la*.
## Testu motak: qué busca cada texto
% tabla Testu mota ; Qué busca ; Pista / Narrazioa ; contar ; verbos en pasado / Deskribapena ; mostrar cómo es ; adjetivos / Azalpena ; informar ; datos / Argudiatzailea ; convencer ; opinión y razones | fila 1 | fila 2 | fila 3 | fila 4
- Mira primero qué quiere **de ti** quien escribe. ^1
- *Argudio* es argumento: si hay razones para convencer, es ***argudiatzailea***. ^4
## Lokailuak: los conectores son señales
% red [signpost] El texto gira | [undo-2] Contraste => hala ere, baina, aldiz ; [arrow-right] Consecuencia => beraz, horregatik ; [plus] Añadir => gainera, ere bai ; [flag] Cerrar => azkenik, laburbilduz
- ***Hala ere***: sin embargo. ^1
- ***Beraz***: por tanto. ^2
- ***Gainera***: además. ^3
- ***Azkenik***: por último. ^4
parejas: Lokailuak (conectores) | hala ere = sin embargo ; beraz = por tanto ; gainera = además ; adibidez = por ejemplo ; azkenik = por último ; hau da = es decir
clasifica: ¿Para qué sirve? | Contraste: hala ere, baina, aldiz ; Consecuencia: beraz, horregatik ; Orden: lehenik, ondoren, azkenik
## Baina y hala ere no van en el mismo sitio
% cambia a Euria ari du, / b baina / c irten gara => a Euria ari du. / b Hala ere, / c irten gara
- *Baina* une **dos oraciones**: «llueve, pero hemos salido». ^0
- *Hala ere* suele abrir **otra frase**, detrás de un punto. ^1
## Una redacción en tres partes
% cadena [door-open] Sarrera => Azken urteotan… > [list] Garapena => Alde batetik… Bestetik… > [door-closed] Ondorioa => Laburbilduz…
- ***Sarrera***: presentas el tema. ^0
- ***Garapena***: *por un lado… por otro…* ^1
- ***Ondorioa***: *resumiendo…* ^2
## El orden no es el del castellano
% cambia a He leído / b el libro => b Liburua / a irakurri dut
- En castellano, primero el verbo. ^0
- En euskera, el verbo suele ir **al final**. ^1
! Traducir del castellano palabra por palabra: el orden del euskera es otro.
> Comprensión de un texto y redacción. El modelo lo publica la universidad de tu comunidad.
? ¿Cómo se dice «en mi opinión» en euskera? :: *Nire ustez* o *nire iritziz*.
? ¿Qué diferencia *baina* de *hala ere*? :: *Baina* une dos oraciones; *hala ere* suele abrir una nueva, detrás de un punto.
? ¿Qué significa *laburpena*? :: Resumen. Viene de *labur*, corto.
? ¿Qué significa *gaia* en un comentario de texto en euskera? :: El tema.
? ¿Cómo se llaman en euskera las tres partes de una redacción? :: *Sarrera*, *garapena* y *ondorioa*.
? ¿Qué significa *beraz*? :: Por tanto.
? ¿Con qué palabra empiezas en euskera una conclusión? :: *Laburbilduz* (resumiendo) o *azkenik* (por último).
? ¿Qué significa *mugikorrari buruz*? :: Sobre el móvil: *-ri buruz* es «acerca de».
guia: Vas a escribir en euskera sobre el uso del móvil en clase.
ver: cadena [door-open] Empiezas => ¿? > [message-circle] Opinas => ¿? > [door-closed] Acabas => ¿? ^0
paso: ¿Con qué palabras presentas el tema? | Azken urteotan… => «En los últimos años». | Azkenik… => Es «por último». | Beraz… => Es «por tanto».
paso: ¿Con cuáles introduces tu opinión? | Nire ustez… => «En mi opinión». | Adibidez… => Es para poner un ejemplo. | Hau da… => Es para aclarar.
paso: ¿Con cuál cierras? | Laburbilduz… => «Resumiendo». | Lehenik… => Es «en primer lugar». | Gainera… => Añade otra idea.
fin: Tema, opinión, argumentos y cierre, cada uno con su conector.
* ¿Qué es *laburpena*? | el resumen => De *labur*, corto. | el tema => Es *gaia*. | la opinión => Es *iritzia*.
ver: palabra labur-pen-a | parte | 1 azul corto ^2
* «Euria ari du. ___, irten gara.» («Llueve. Sin embargo, hemos salido».) ¿Qué conector falta? | Hala ere => Contraste, detrás de un punto. | Beraz => Sería «por tanto». | Adibidez => Sería «por ejemplo».
* Un texto da razones para que votes a favor de un parque. ¿De qué tipo es? | argudiatzailea => Quiere convencerte. | narrazioa => Contaría una historia. | deskribapena => Diría cómo es el parque.
* Quieres decir «además». ¿Qué conector usas? | gainera => Añade otra idea. | aldiz => Es «en cambio». | azkenik => Es «por último».

# deklinabidea | Los casos: deklinabidea | Gramatika
idea: Lo que el castellano dice con preposiciones, el euskera lo pega al final.
## Delante o detrás
% cambia a en / b casa => b etxe / a -an
- El castellano pone una palabra **delante**: *en casa*. ^0
- El euskera la pega **detrás**: *etxe**an***. ^1
## Una casa, cuatro terminaciones
% dib 100 56 | fig 50 28 38 tierra casa & t 50 52 etxea: la casa | fig 50 40 14 azul persona & t 50 5 etxean: en casa | flecha 6 38 28 38 verde & t 15 46 etxera: a casa | flecha 72 38 94 38 rojo & t 85 46 etxetik: desde casa | ico 85 14 6 ambar key & t 85 25 etxeko: de casa
- **Dentro**: *etxe**an***. ^1
- **Hacia** ella: *etxe**ra***. ^2
- **Saliendo**: *etxe**tik***. ^3
- La llave **de** casa: *etxe**ko** giltza*. ^4
parejas: Traduce | etxetik = desde casa ; etxera = a casa ; etxean = en casa ; etxeko = de casa ; etxearekin = con la casa
## Una persona, cinco terminaciones
% declina lagun | a gris nor: quién => *Laguna etorri da*: ha venido | ak rojo nork: quién hace algo => *Lagunak ogia erosi du*: ha comprado pan | ari verde nori: a quién => *Lagunari eman diot*: se lo he dado | aren lila noren: de quién => *Lagunaren etxea*: la casa de mi amiga | arekin naranja norekin: con quién => *Lagunarekin noa*: voy con mi amiga
- *Lagun* es amigo o amiga. La raíz no se mueve. ^1
- Cada pregunta tiene su **terminación**. ^3
- *Nori?* ¿A quién? Es el **dativo**. ^3
## Con la -k, alguien hace algo a algo
% dib 100 56 | fig p 12 30 24 azul persona & mueve p 42 30 & t 50 9 Laguna etorri da & t 50 50 ha venido | ! fig 26 30 24 rojo persona & flecha 36 30 63 30 rojo & ico 74 30 8 ambar book & t 50 9 Lagunak liburua erosi du & t 50 50 ha comprado el libro
- Viene, y ya está: **sin -k**. ^0
- Compra **algo**: con ***-k***. Es el **ergativo**. ^1
clasifica: ¿Con ergativo o sin él? | Nork (con -k): jan du, ikusi du, erosi du ; Nor (sin -k): etorri da, joan da, erori da
! Olvidar la -k del sujeto con *du*.
## La -k en los nombres propios
% tabla Nombre ; Acaba en ; Nork / Ane ; vocal ; Anek / Miren ; consonante ; Mirenek / Jon ; consonante ; Jonek | fila 1 | fila 2 | fila 3
- Tras **vocal**, solo *-k*. ^1
- Tras **consonante**, *-ek*. ^3
## Uno o varios
% tabla Pregunta ; Uno ; Varios / nor ; laguna ; lagunak / nork ; lagunak ; lagunek / nori ; lagunari ; lagunei / noren ; lagunaren ; lagunen / norekin ; lagunarekin ; lagunekin / non ; etxean ; etxeetan / nora ; etxera ; etxeetara / nondik ; etxetik ; etxeetatik | col 2 | col 3
- En singular manda la **a**. ^1
- En plural, la **e**. ^2
- Ojo a la primera y la segunda fila: ***lagunak*** sale dos veces.
## Lagunak: ¿uno o varios?
% tabla Frase ; Mira el verbo ; Quién / Lagunak ogia erosi du ; du ; una persona / Lagunak etorri dira ; dira ; varias / Lagunek ogia erosi dute ; dute ; varias, con -ek | fila 1 | fila 2 | fila 3
- Con ***du***: es una persona, y la -k marca que hace algo. ^1
- Con ***dira***: son varias. ^2
- Si varias hacen algo: ***lagunek***. ^3
> Completar o corregir frases con la terminación correcta.
? ¿Cómo sabes si *lagunak* es una persona o varias? :: Por el verbo: *lagunak erosi **du*** (una); *lagunak etorri **dira*** (varias).
? ¿Qué caso del euskera responde a *nori*? :: El dativo: a quién.
? ¿Cuándo lleva -k el sujeto en euskera? :: Cuando hace algo sobre otra cosa: *lagunak ogia erosi du*. Es el ergativo.
? ¿Cómo se dice «desde casa» en euskera? :: *Etxetik*.
? ¿Cómo se dice «con mi amigo» en euskera? :: *Lagunarekin*.
? ¿Qué diferencia *etxean* de *etxera*? :: *Etxean* es «en casa»; *etxera*, «a casa».
? ¿Cómo queda *Miren* con ergativo? :: *Mirenek*: acaba en consonante.
? ¿Qué vocal marca el plural en la declinación vasca? :: La *e*: *lagunei*, *lagunekin*, *etxeetan*.
guia: Completa: *___ (Miren) ___ (liburu, singular) irakurri du.* «Miren ha leído el libro».
ver: cambia a ¿Miren? / b ¿liburu? / c irakurri du => a Mirenek / b ¿liburu? / c irakurri du => a Mirenek / b liburua / c irakurri du ^0
paso: ¿Cómo queda *Miren*? | Mirenek => Lee algo: ergativo. Tras consonante, *-ek*. | Miren => Sería con *etorri da*. | Mireni => Es «a Miren».
paso: ¿Cómo queda *liburu*? | liburua => Es una sola cosa. | liburuak => Es plural, y pediría *ditu*. | liburuan => Es «en el libro».
fin: Mirenek liburua irakurri du.
* *Lagunak etorri dira.* ¿Quién ha venido? | los amigos => El plural lo da *dira*. | el amigo => Sería *laguna etorri da*. | la amiga => Sería *laguna etorri da*.
* Quieres decir «voy a casa». ¿Qué forma eliges? | etxera noa => *-ra*: hacia. | etxean noa => *-an* es «en». | etxetik noa => *-tik* es «desde».
ver: dib 100 56 | fig 60 28 38 tierra casa & fig p 14 38 16 azul persona & flecha 22 38 38 38 verde ^0
* *___ ogia erosi du.* ¿Cuál encaja, si ha sido Jon? | Jonek => Compra algo, y *Jon* acaba en consonante. | Jon => Sería con *etorri da*. | Joni => Es «a Jon».
* ¿Cómo dices «la casa de mi amigo»? | lagunaren etxea => *Noren*: de quién. | lagunari etxea => *Nori* es a quién. | lagunarekin etxea => *Norekin* es con quién.
hueco: «En casa»: [etxean] => *Etxe* + *-an*.

# aditza | El verbo: nor, nork, nori | Gramatika
idea: El auxiliar vasco lleva dentro quién, a quién y cuántas cosas.
## Un auxiliar, por dentro
% palabra d-i-zu-t / d-izki-zu-t | parte | 1.4 rojo yo | 1.3 verde a ti | 2.2 ambar varias cosas
- *Eman **dizut***: te lo he dado. ^0
- La ***-t*** final soy **yo**. ^2
- *-**zu**-* eres **tú**, que lo recibes. ^3
- Y si te doy **varias** cosas, entra *-**izki**-*: *dizkizut*. ^4
## Cuatro tipos según quién participa
% dib 100 56 | fig 13 22 18 azul persona & t 13 40 nor & t 13 48 joan naiz | fig 33 22 18 azul persona & ico 43 24 4 rojo apple & t 38 40 nor-nork & t 38 48 jan dut | ico 57 24 4 rosa music & fig 67 22 18 verde persona & t 62 40 nor-nori & t 62 48 gustatzen zait | fig 81 22 18 azul persona & ico 88 12 4 ambar gift & fig 95 22 18 verde persona & t 87 40 nori-nork & t 87 48 eman diot
- Alguien va: ***nor***. ^0
- Alguien come algo: ***nor-nork***. ^1
- Algo le gusta a alguien: ***nor-nori***. ^2
- Alguien da algo a alguien: los tres, ***nor-nori-nork***. ^3
clasifica: ¿Qué auxiliar? | Nor: joan naiz, etorri da ; Nor-nork: jan dut, ikusi du ; Nor-nori: gustatzen zait ; Nor-nori-nork: eman diot
## La tabla que más se usa
% tabla Persona ; Nor ; Una cosa ; Varias / ni, nik ; naiz ; dut ; ditut / zu, zuk ; zara ; duzu ; dituzu / hura, hark ; da ; du ; ditu / gu, guk ; gara ; dugu ; ditugu / zuek ; zarete ; duzue ; dituzue / haiek ; dira ; dute ; dituzte | col 2 | col 3 | col 4
- Ir, venir, ser: *joan **naiz***. ^1
- Ver **una** cosa: *ikusi **dut***. ^2
- Ver **varias**: *ikusi **ditut***. ^3
## Una película, dos películas
% cambia a Film bat / b ikusi / c dut => a Bi film / b ikusi / c ditut
- *Bat* es uno: ***dut***. ^0
- *Bi* es dos: ***ditut***. El auxiliar cuenta los objetos. ^1
! Usar *dut* con objeto plural.
## La misma raíz, tres momentos
% declina ikus | i rojo ya está hecho => *Ikusi dut*: he visto | ten azul costumbre => *Ikusten dut*: veo, suelo ver | iko verde futuro => *Ikusiko dut*: veré
- El auxiliar no cambia: cambia la **terminación** del verbo. ^1
- ***-ten***, costumbre. ^2
- ***-ko***, futuro. ^3
## Dónde cae cada uno
% verbal Pasado ; Ahora ; Futuro | h -12 rojo ikusi dut | r -60 40 6 azul ikusten dut | h 75 verde ikusiko dut | h -85 lila ikusi nuen
- *Ikusi dut*: hace **poco**. ^1
- *Ikusten dut*: **una y otra vez**. ^2
- *Ikusiko dut*: aún **no**. ^3
- *Ikusi **nuen***: «vi», y queda lejos. Aquí sí cambia el auxiliar. ^4
## Me gusta el libro
% cambia a Me / b gusta / c el libro => c Liburua / b gustatzen / a zait => c Liburuak / b gustatzen / a zaizkit
- El libro es el **sujeto**, como en castellano. ^0
- ***Zait*** ya lleva dentro el «me». ^1
- Si son varios libros, ***zaizkit***. ^2
## A quién le gusta
% tabla A quién ; Una cosa ; Varias / niri ; zait ; zaizkit / zuri ; zaizu ; zaizkizu / hari ; zaio ; zaizkio / guri ; zaigu ; zaizkigu / zuei ; zaizue ; zaizkizue / haiei ; zaie ; zaizkie | col 2 | col 3
- *Niri*, a mí. *Zuri*, a ti. *Hari*, a él o a ella. ^1
- La marca de plural es siempre la misma: *-**zki**-*. ^2
## Te lo doy, me lo das
% dib 100 56 | fig 20 30 24 azul persona & t 20 50 ni & fig 80 30 24 verde persona & t 80 50 zu & ico g 34 26 6 ambar gift & mueve g 64 26 & t 50 9 eman dizut: te lo he dado | mueve g 36 26 & t 50 16 eman didazu: me lo has dado
- De mí a ti: *eman **dizut***. ^0
- De ti a mí: *eman **didazu***. ^1
- A él o a ella: *eman **diot***.
> Transformar tiempos o personas y completar auxiliares.
? Pasa a futuro en euskera: «Joaten naiz». :: *Joango naiz*.
? ¿Qué quiere decir «eman dizut»? :: Te lo he dado: yo, a ti, una cosa.
? ¿Qué auxiliar llevan en euskera verbos como *joan* o *etorri*? :: El de tipo nor: *naiz, zara, da, gara, zarete, dira*.
? ¿Qué diferencia *dut* de *ditut*? :: *Dut* es para una cosa; *ditut*, para varias.
? ¿Cómo se dice «me gusta» en euskera? :: *Gustatzen zait*. Si son varias cosas, *gustatzen zaizkit*.
? ¿Qué terminación marca el futuro en el verbo vasco? :: *-ko* o *-go*: *ikusiko dut*, *joango naiz*.
? ¿Qué diferencia *ikusi dut* de *ikusten dut*? :: *Ikusi dut* es «he visto»; *ikusten dut*, «veo» o «suelo ver».
? ¿Cómo se dice «vi» en euskera? :: *Ikusi nuen*.
guia: Quieres decir «Me gustan los libros».
ver: cambia a Me / b gustan / c los libros => c Liburuak / b gustatzen / a ¿? => c Liburuak / b gustatzen / a zaizkit ^0
paso: ¿Quién es el sujeto en euskera? | los libros => *Liburuak*: son ellos los que gustan. | yo => «A mí» es *niri*: dativo. | tú => No aparece en la frase.
paso: ¿Qué auxiliar encaja? | zaizkit => A mí, y varias cosas. | zait => Es para un solo libro. | ditut => Es para ver o comprar varias cosas.
fin: (Niri) liburuak gustatzen zaizkit.
* *Bi film ikusi ___.* («He visto dos películas».) ¿Qué auxiliar falta? | ditut => Dos películas: objeto plural. | dut => Es para una. | naiz => *Ikusi* no es de tipo nor.
* *Bihar etorri___ naiz.* («Mañana vendré».) ¿Qué terminación falta? | -ko => Es la del futuro. | -tzen => Marca costumbre. | -ta => No forma el futuro.
* ¿Cuál significa «se lo he dado»? | eman diot => A él o a ella. | eman dizut => A ti. | eman didazu => Tú, a mí.
ver: dib 100 56 | fig 20 30 24 azul persona & t 20 50 ni & fig 80 30 24 verde persona & t 80 50 hura & ico g 34 26 6 ambar gift & mueve g 64 26 ^0
* *Kalera joan ___.* («He ido a la calle».) ¿Qué auxiliar falta? | naiz => *Joan* es de tipo nor. | dut => Es para hacer algo a una cosa. | zait => Es para «me gusta».

# perpausak | Oraciones y orden de palabras | Gramatika
idea: En euskera lo importante va pegado delante del verbo.
## Galdegaia: el sitio de la respuesta
% cambia a Nork / b ekarri du / c ogia? => a Anek / b ekarri du / c ogia :: ¿Quién lo ha traído? Ane => a Anek / c ogia / b ekarri du :: ¿Qué ha traído Ane? Pan
- *Nork ekarri du ogia?* ¿Quién ha traído el pan? ^0
- La respuesta, *Anek*, va pegada **delante del verbo**. ^1
- Si preguntan **qué**, el pan ocupa ese sitio. Es el ***galdegaia***. ^2
## En la negativa, el auxiliar salta
% cambia a Filma / b ikusi / c dut => d Ez / c dut / a filma / b ikusi
- *Filma ikusi dut*: he visto la película. ^0
- Con ***ez***, el auxiliar se va con él al principio: ***ez dut** filma ikusi*. ^1
! Dejar el auxiliar al final en una negativa: se dice *ez dut ikusi*, no *ikusi ez dut*.
## Una cola para cada idea
% declina de | la azul que => *Etorriko **dela** esan du*: ha dicho que vendrá | n verde si, en una duda => *Ez dakit etorriko **den***: no sé si vendrá | lako naranja porque => *Berandu **delako** noa*: me voy porque es tarde | nean lila cuando => *Gaua **denean***: cuando es de noche
- El verbo es *da*. Al subordinarlo, le pegas una **cola**. ^0
- ***-la***: que. ^1
- ***-n***: una duda. ^2
- ***-lako***: la causa. ^3
- ***-nean***: el momento. ^4
clasifica: ¿Qué marca pide? | -(e)la: uste dut, esan du ; -(e)n: ez dakit, galdetu du
## Si…, y va delante
% cambia a etortzen / b da => a etortzen / c ba / b da
- *Etortzen da*: viene. ^0
- Con ***ba-*** pegado delante del auxiliar: *etortzen **ba**da*, **si** viene. ^1
- *Nahi **ba**duzu*: si quieres.
## Para aprender, para escribir
% palabra ikas-teko / idaz-teko | parte | 1.1 azul aprender & 1.2 verde para | 2.1 azul escribir & 2.2 verde para
- *Ikas**teko***: **para** aprender. ^2
- *Idaz**teko***: **para** escribir. La finalidad es ***-t(z)eko***. ^3
parejas: ¿Qué expresa? | dagoelako = causa ; ikasteko = finalidad ; etortzen bada = condición ; iristen naizenean = tiempo ; euria egin arren = concesión
## La película que he visto
% cambia a la película / b que he visto => b ikusi dudan / a filma
- En castellano, el «que» va **detrás** del nombre. ^0
- En euskera, toda la oración va **delante**: *ikusi duda**n** filma*. ^1
## Aunque llueva
% cambia a Aunque / b ha llovido, / c salimos => b Euria egin / a arren, / c irten gara
- *Aunque* abre la frase en castellano. ^0
- ***Arren*** la cierra en euskera. ^1
- También puedes empezar con *nahiz eta*.
> Unir oraciones y colocar el galdegaia.
? ¿Cómo se dice «creo que vendrá» en euskera? :: *Etorriko dela uste dut*.
? ¿Cómo se dice «si quieres» en euskera? :: *Nahi baduzu*.
? ¿Dónde se coloca en euskera la información importante de una frase? :: Justo delante del verbo: es el *galdegaia*.
? ¿Qué le pasa al auxiliar vasco en una frase negativa? :: Salta detrás de *ez*: *ez dut filma ikusi*.
? ¿Para qué sirve en euskera la terminación *-(e)lako*? :: Para decir la causa: *berandu delako*, porque es tarde.
? ¿Cómo se dice «para aprender» en euskera? :: *Ikasteko*.
? ¿Cómo se dice «la película que he visto» en euskera? :: *Ikusi dudan filma*: la oración va delante del nombre.
? ¿Qué diferencia *dela* de *den* en una subordinada vasca? :: *Dela* afirma (esan du); *den* va con una duda (ez dakit).
guia: Une con una causal: *Etxean geratu naiz. Euria ari du.* (Me he quedado en casa. Llueve.)
ver: cambia a Etxean geratu naiz. / b Euria ari du. => a Etxean geratu naiz, / b euria ari du ¿? => a Etxean geratu naiz, / b euria ari duelako ^0
paso: ¿Qué frase es la causa? | euria ari du => Explica por qué me quedo. | etxean geratu naiz => Es la consecuencia. | las dos a la vez => Una explica a la otra.
paso: ¿En qué se convierte *du*? | duelako => *Du* más *-elako*. | duela => Es para «que». | duenean => Es para «cuando».
fin: Etxean geratu naiz, euria ari duelako.
* *Nork idatzi du liburua?* ¿Qué respuesta es natural? | Mirenek idatzi du => El foco va delante del verbo. | Idatzi du Mirenek => El foco queda fuera de sitio. | Liburua idatzi du => No contesta a quién.
* ¿Cómo dices «no he visto la película»? | ez dut filma ikusi => El auxiliar salta detrás de *ez*. | filma ikusi ez dut => El auxiliar se ha quedado atrás. | filma ez ikusi dut => *Ez* y *dut* van juntos.
* *Ez dakit etorriko ___.* («No sé si vendrá».) ¿Qué forma falta? | den => Es una duda. | dela => Va con *esan du* o *uste dut*. | delako => Es «porque».
* ¿Qué significa *etortzen bada*? | si viene => *Ba-* es la condición. | porque viene => Sería *etortzen delako*. | cuando viene => Sería *etortzen denean*.
hueco: «Para aprender»: [ikasteko] => *Ikas* + *-teko*.

# hizkuntza-gizartea | La lengua: historia, dialectos y batua | Soziolinguistika
idea: Una lengua sin parientes conocidos que se puso de acuerdo para escribirse hace poco más de medio siglo.
## Una isla entre familias
% atlas eu | z naranja España, Portugal, Francia, Italia, Rumanía & e 46.7,2.6 románicas | z azul Reino Unido, Alemania, Países Bajos, Suecia, Noruega, Dinamarca, Austria = germánicas | z verde Polonia, Ucrania, Bulgaria, Serbia, Croacia, Eslovaquia = eslavas | i 43,-2 star rojo euskera :: Mapa simplificado: solo la lengua mayoritaria
- El castellano y el francés son **hermanos**: vienen del latín. ^1
- Casi todas las lenguas de Europa son de la familia **indoeuropea**. ^3
- El **euskera** no. Y no se le conoce familia segura. ^4
## Ya estaba aquí
% cadena [mountain] Antes de Roma => ya se habla > [landmark] Época romana => nombres en piedra > [book-open] 1545 => primer libro impreso
- Estaba antes de que llegaran los **romanos**. ^0
- En lápidas de época romana hay nombres **aquitanos** que se le parecen mucho. ^1
- El primer libro impreso es de **Bernat Etxepare**. ^2
## Tomó palabras, no la gramática
% tabla Latín ; Euskera ; Castellano / librum ; liburu ; libro / pacem ; bake ; paz / ecclesiam ; eliza ; iglesia | col 1 | col 2
- Con los romanos llegaron **palabras** nuevas. ^1
- El euskera las hizo suyas. Pero *etxe*, *ur* o *mendi* son de casa, y la **gramática** es otra. ^2
! Decir que el euskera viene del latín: ha tomado palabras, pero su gramática es otra.
## Euskalkiak: cinco dialectos
% atlas prov@42.0,-3.5,43.75,-0.5 | z ambar Vizcaya, Álava, Guipúzcoa, Navarra & e 43.22,-2.85 occidental | e 43.08,-2.2 central | e 42.85,-1.6 navarro | e 43.38,-1.3 navarro-labortano | e 43.08,-.85 suletino :: Clasificación de Koldo Zuazo. Situación aproximada
- Dos en el oeste: **occidental** y **central**. ^1
- El **navarro**. ^2
- Y al otro lado del Pirineo, el **navarro-labortano** y el **suletino**. ^4
## Batua: una forma para todos
% red [book-open] Euskara batua | [school] Escuela => libros comunes ; [newspaper] Prensa => un solo texto ; [landmark] Administración => un mismo impreso ; [house] En casa => cada dialecto sigue
- Con cinco dialectos, ¿cómo escribes **un** libro de texto? ^1
- El **batua** es el estándar común para escribir. ^3
- Los dialectos **siguen vivos**. ^4
## El camino hasta aquí
% tiempo 1545 [book] Etxepare ; 1919 [landmark] Euskaltzaindia ; 1936 [volume-x] silencio ; 1968 [handshake] Arantzazu ; 1979 [scroll-text] Estatuto ; 1982 [school] ley
- **Euskaltzaindia** es la academia de la lengua vasca. ^1
- La dictadura la echa de la vida pública. ^2
- En **Arantzazu** se acuerdan las bases del batua, con la propuesta de **Koldo Mitxelena**. ^3
- Con el **Estatuto** es oficial; con la **ley** de 1982, entra en la escuela. ^5
orden: Camino hacia el batua | Primer libro impreso: Etxepare, 1545 > Se crea Euskaltzaindia: 1919 > Dictadura: fuera de la vida pública > Congreso de Arantzazu: 1968 > Oficial junto al castellano: Estatuto de 1979 > Ley de normalización del uso: 1982
## Saber no es usar
% compara filas: Qué haces ; Lengua | [school] En clase: un examen ; euskera | [volleyball] En el recreo: un partido ; castellano
- La escuela da **conocimiento**. ^1
- La calle decide el **uso**. ^2
clasifica: ¿Uso o conocimiento? | Conocimiento: aprobar un examen de nivel, entender un artículo ; Uso: hablarlo en el recreo, chatear con amigos
parejas: Conceptos | Elebitasuna = bilingüismo ; Diglosia = una lengua para lo formal y otra para casa ; Normalizazioa = recuperar todos los usos ; Euskaltzaindia = academia de la lengua vasca
> Pregunta de historia de la lengua o sociolingüística.
? ¿Quién publicó el primer libro impreso en euskera? :: Bernat Etxepare, *Linguae Vasconum Primitiae*, en 1545.
? ¿Qué se acordó en Arantzazu en 1968? :: Las bases del euskara batua, el estándar común para escribir.
? ¿A qué familia de lenguas pertenece el euskera? :: A ninguna conocida: no es indoeuropeo.
? ¿Qué es el euskara batua? :: La forma estándar del euskera, común para escribir. Los dialectos siguen vivos.
? ¿Qué es Euskaltzaindia? :: La academia de la lengua vasca, creada en 1919.
? ¿Qué cinco dialectos del euskera distingue Koldo Zuazo? :: Occidental, central, navarro, navarro-labortano y suletino.
? ¿Qué significa *elebitasuna*? :: Bilingüismo.
? ¿Qué son los nombres aquitanos? :: Nombres de persona en lápidas de época romana, emparentados con el euskera.
guia: Un gráfico muestra que cada vez más jóvenes saben euskera, pero su uso en la calle crece mucho menos.
ver: compara filas: Qué pasa | [school] Saben euskera: cada vez más | [message-circle] Lo usan en la calle: casi igual ^1
paso: ¿Qué contraste hay? | entre saber y usar => La escuela enseña; la calle decide. | entre campo y ciudad => No es lo que dice el dato. | entre dialectos => El gráfico no los nombra.
paso: ¿Qué medida ataca el problema? | ocio y redes en euskera => Da motivos para usarlo. | más deberes de gramática => Sube el saber, no el uso. | un examen más difícil => Mide lo que ya saben.
fin: Dato, concepto, causa y propuesta.
* ¿Para qué nació el batua? | para tener una forma escrita común => Escuela, prensa y administración. | para acabar con los dialectos => Conviven con él. | para traducir la Biblia entera => Eso es de 1571, por Leizarraga.
* *Liburu* viene del latín. ¿Qué demuestra? | que el euskera tomó palabras => Como todas las lenguas vecinas. | que el euskera viene del latín => La gramática es otra. | que el latín viene del euskera => El préstamo va al revés.
ver: tabla Latín ; Euskera / librum ; liburu / pacem ; bake ^0
* ¿Quién redactó la propuesta del batua? | Koldo Mitxelena => En 1968. | Bernat Etxepare => Es del siglo XVI. | Gabriel Aresti => Es poeta.
* ¿Dónde se habla el dialecto suletino? | en el lado francés => Al norte del Pirineo. | en la costa de Bizkaia => Ahí está el occidental. | en el centro de Gipuzkoa => Ahí está el central.

# literatura-eus | Literatura vasca | Literatura
idea: De un cura que escribía versos de amor a un pueblo inventado llamado Obaba.
## Línea del tiempo
% tiempo 1545 [book] Etxepare ; 1643 [hourglass] Axular ; 1932 [heart] Lizardi ; 1964 [house] Aresti ; 1969 [clock] Saizarbitoria ; 1988 [map-pin] Atxaga
- Al principio, sobre todo **religión**. ^1
- Antes de la guerra, una **lírica** nueva. ^2
- En la dictadura, **poesía social** y novela moderna. ^4
- Después, **Obaba**. ^5
orden: Obras que marcan época | Linguae Vasconum Primitiae: Etxepare, 1545 > Gero: Axular, 1643 > Biotz-begietan: Lizardi, 1932 > Harri eta Herri: Aresti, 1964 > Egunero hasten delako: Saizarbitoria, 1969 > Obabakoak: Atxaga, 1988
## Etxepare: sal a la calle
% poema {a:Euskara}, / {b:jalgi hadi} {c:kanpora} | m a azul le habla a la lengua | m b ambar sal | m c verde fuera
- Le habla al **euskera** como a una persona. ^1
- Y le dice: **sal fuera**, que te vea el mundo. ^3
- Era cura, y en el mismo libro hay versos religiosos y versos de **amor**.
## Axular: ya lo haré luego
% cadena [calendar] Hoy => gero > [calendar] Mañana => gero > [hourglass] Siempre => y no llega
- ***Gero*** significa **después**. ^0
- El libro habla de quien lo deja todo **para luego**. ^2
- Es la prosa más cuidada de los clásicos vascos.
## Lizardi: en el corazón y en los ojos
% dib 100 56 | ico 24 22 11 verde eye & t 24 42 lo que ve | ico 76 22 11 rosa heart & t 76 42 lo que siente | flecha 38 22 62 22 k & t 50 14 y | t 50 52 biotz-begietan
- Mira un paisaje. ^0
- Y encuentra ahí lo que **siente**. ^2
- El título une las dos cosas: *biotz*, corazón; *begi*, ojo. ^3
- **Lauaxeta** renueva también la poesía: *Bide barrijak* (1931), «caminos nuevos».
## Aresti: la casa de mi padre
% dib 100 56 | fig 64 28 38 tierra casa & fig p 28 34 24 azul persona & t 50 53 defenderé la casa de mi padre | ico 12 14 6 rojo swords | tinte p gris & t 28 12 lo pierde todo | quita p & t 64 6 y la casa sigue en pie
- Promete **defender** la casa de su padre. ^0
- Perderá las manos, los brazos, la vida. ^2
- Y la casa **seguirá en pie**. Es la lengua, la identidad de un pueblo. ^3
- **Gabriel Aresti**, *Harri eta Herri* (1964): «piedra y pueblo». Es **poesía social**.
## Una novela nueva
% libros [notebook-pen] Leturiaren egunkari ezkutua / Txillardegi / 1957 => un diario lleno de dudas ; [clock] Egunero hasten delako / R. Saizarbitoria / 1969 => dos voces que se cruzan ; [message-square] Zergatik panpox / A. Urretabizkaia / 1979 => el pensamiento de una mujer, por dentro
- **Txillardegi** abre la novela moderna: **existencialismo**. ^0
- **Saizarbitoria** rompe la forma de contar. ^1
- **Arantxa Urretabizkaia** escribe un **monólogo interior**: un día de una mujer sola con su hijo. ^2
## Obabakoak, por piezas
% palabra Obaba-ko-ak | parte | 1 azul un pueblo inventado | 2 verde de & 3 rojo los
- *Obaba* no está en ningún mapa. ^1
- *-ko-ak*: «**los de**» Obaba. ^2
- **Bernardo Atxaga** une muchas historias en ese lugar. Premio Nacional de Narrativa en 1989.
## Bertsolaritza: improvisar cantando
% cadena [megaphone] Tema => te lo dan ahora > [music] Doinua => eliges melodía > [flag] Final => el último verso > [mic] Bertsoa => cantas hacia él
- Un ***bertsolari*** improvisa versos **cantados** ante el público. ^0
- Con rima y con una melodía fija. ^1
- El truco: piensa primero el **final**. ^2
- Y canta hasta llegar a él. ^3
## Hoy
% libros [plane] Bilbao-New York-Bilbao / Kirmen Uribe / 2008 => una familia en un vuelo ; [baby] Amek ez dute / Katixa Agirre / 2018 => maternidad y crimen
- **Kirmen Uribe** cuenta tres generaciones durante un viaje en avión. ^0
- **Katixa Agirre** mezcla ensayo y novela negra. ^1
- **Mariasun Landa** es la gran voz de la literatura infantil.
parejas: ¿De quién es? | Harri eta Herri = Gabriel Aresti ; Obabakoak = Bernardo Atxaga ; Gero = Axular ; Zergatik panpox = Arantxa Urretabizkaia ; Biotz-begietan = Lizardi
clasifica: ¿Género? | Narrativa: Obabakoak, Egunero hasten delako, Zergatik panpox ; Poesía: Harri eta Herri, Biotz-begietan
! Citar obras sin decir qué aportaron.
> Pregunta de autor o época; las lecturas cambian cada curso: compruébalas.
? ¿Qué es un *bertsolari*? :: Quien improvisa versos cantados ante el público.
? ¿Qué novela suele citarse como primera moderna en euskera? :: *Leturiaren egunkari ezkutua*, de Txillardegi, de 1957.
? ¿Qué significa el título *Gero*, de Axular? :: Después: el libro habla de quien lo deja todo para luego.
? ¿Qué simboliza la casa del padre en el poema de Gabriel Aresti? :: La lengua y la identidad de un pueblo.
? ¿Qué es Obaba? :: El pueblo imaginario donde Bernardo Atxaga sitúa *Obabakoak*.
? ¿Quién escribió *Biotz-begietan* y cuándo? :: Lizardi, en 1932.
? ¿Qué técnica usa Arantxa Urretabizkaia en *Zergatik panpox*? :: El monólogo interior.
? ¿Qué le dice Etxepare al euskera en su libro de 1545? :: Que salga fuera, al mundo: *jalgi hadi kanpora*.
guia: Aresti escribe un poema en el que promete defender la casa de su padre aunque pierda las manos, los brazos y la vida.
ver: dib 100 56 | fig 64 28 38 tierra casa & fig p 28 34 24 azul persona | tinte p gris | quita p & t 64 6 sigue en pie ^0
paso: ¿Qué es la casa? | la lengua y la identidad de un pueblo => *Nire aitaren etxea*: es un símbolo. | una herencia que hay que repartir => No hay ningún pleito. | un piso que va a comprar en Bilbao => Va mucho más allá.
paso: ¿Qué corriente es? | poesía social => Clara, comprometida y para todo el mundo. | poesía barroca => No tiene su adorno. | poesía infantil => Habla de perderlo todo.
fin: Símbolo, tono y contexto de dictadura.
* ¿Qué es *Obabakoak*? | historias unidas por un lugar => Obaba, un pueblo imaginario. | un diccionario de dialectos => Es ficción. | un ensayo de historia vasca => Es ficción.
ver: palabra Obaba-ko-ak | parte | 1 azul un pueblo ^1
* Alguien canta en un escenario versos que acaba de inventar. ¿Qué es? | bertsolaritza => Rima, melodía y público. | prosa clásica => Se escribe, no se canta. | poesía social => Se escribe y se publica.
* ¿De qué habla *Gero*? | de dejarlo todo para luego => *Gero* es «después». | de un viaje en avión a Nueva York => Es de Kirmen Uribe. | de un pueblo inventado => Es *Obabakoak*.
* ¿Qué une el título *Biotz-begietan*? | corazón y ojos => Lo que siente y lo que ve. | piedra y pueblo => Es *Harri eta Herri*. | noche y día => No aparecen en el título.
`);
