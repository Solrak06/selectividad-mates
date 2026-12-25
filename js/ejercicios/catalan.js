/* Exercicis de Català. El format, a js/ejercicios.js. */
EJER('catalan', String.raw`
# comprensio-cat
caso: Un text explica que en un poble han tret els bancs de la plaça perquè els joves no hi seguin. L'autora creu que així els veïns es parlen menys.
r: Quina és la tesi? | Treure bancs trenca la convivència | Els bancs de la plaça => És el tema: una etiqueta, sense opinió. | En un poble han tret els bancs => És el fet que ho provoca, no el que en pensa.
s: El fet: han tret els bancs.
s: El tema: l'espai públic i la convivència.
s: La tesi: el que l'autora en pensa, amb un verb conjugat.
s: Si hi pots afegir «l'autora creu que…», és una tesi.
clave: El tema és un nom. La tesi és una frase.
caza: Un resum amb errors | Un resum ha de tenir ((un quart o un terç)) del text. Ha d'incloure [[la meva opinió => només el que diu el text => L'opinió va a la redacció.]]. S'escriu ((amb paraules pròpies)). Els exemples i les xifres [[es copien => normalment s'eliminen => Són detalls.]]. El tema es diu amb [[una frase llarga => poques paraules => És una etiqueta.]].

# connectors-ironia
caso: «Quina gran idea tancar la biblioteca en època d'exàmens. Segur que els estudiants ho agrairan».
r: Què fa l'autor? | Diu el contrari del que pensa | Felicita l'ajuntament => Mira el context: tancar-la perjudica els estudiants. | Explica un fet sense opinar => «Gran idea» ja és una valoració.
s: Les paraules són d'elogi.
s: La situació és dolenta per als estudiants.
s: Paraules i situació xoquen: és ironia.
s: En el comentari, digues què diu, què vol dir i per què ho fa així.
clave: Si l'elogi no encaixa amb els fets, és ironia.
caza: Senyals | «Tanmateix» anuncia ((un contrast)). «Atès que» anuncia [[un resultat => una causa => Vol dir perquè, ja que.]]. «Per tant» anuncia ((una conseqüència)). «El tren surt a les vuit» és [[una opinió => un fet => Es pot comprovar.]]. «És el millor tren» és ((una opinió)).

# ortografia-cat
caso: Vols escriure *comparació* i no saps si porta accent.
r: Per què en porta? | És aguda i acaba en vocal | És plana i acaba en vocal => La força és a l'última: comparaCIÓ. | És esdrúixola => Caldria que la força fos a l'antepenúltima.
s: Busca la síl·laba forta: *ció*, l'última. És aguda.
s: Les agudes porten accent si acaben en vocal, vocal i s, *-en* o *-in*.
s: Acaba en vocal: sí.
s: La o és tancada: accent agut, *ó*.
clave: Primer la força, després el final i per últim obert o tancat.
caza: Accents | *Música* és ((esdrúixola)). Les esdrúixoles porten accent [[a vegades => sempre => Sense excepció.]]. La a sempre porta accent [[agut => greu => *Català*, *germà*.]]. La i i la u, sempre ((agut)). *Pares* no porta accent perquè és plana acabada en ((vocal i s)). *Exàmens* és [[aguda => esdrúixola => La força és a l'antepenúltima.]].

# apostrof-dieresi
caso: Escriu bé: *la història, la universitat, la hora*.
r: Quina sèrie és correcta? | la història, la universitat, l'hora | l'història, l'universitat, l'hora => Davant de i o u àtones, *la* no s'apostrofa. | la història, la universitat, la hora => *Hora* comença per o: s'apostrofa.
s: *La* no s'apostrofa davant d'i o u sense força, amb h o sense.
s: *Història*: la força és a *tò*, la i és àtona. *La història*.
s: *Universitat*: u àtona. *La universitat*.
s: *Hora*: *l'hora*. *Illa*: i tònica, *l'illa*.
clave: I i u sense força: *la* es queda sencera.
caza: Un accent canvia la paraula | El ((sol)) escalfa. El [[sol => sòl => És el terra.]] és moll. [[Mes => Més => El *mes* té trenta dies.]] val tard que mai. La meva ((mà)) dreta. No sé [[que => què => És interrogatiu i tònic.]] vols. A *llengües* la dièresi serveix perquè ((soni la u)).

# verbs-cat
caso: Avui al matí has esmorzat fora. Ahir també.
r: Com ho dius? | Avui he esmorzat fora; ahir vaig esmorzar fora | Avui vaig esmorzar fora; ahir he esmorzat fora => És al revés: amb *avui*, perfet. | Avui he esmorzat fora; ahir he esmorzat fora => Amb *ahir*, el passat ha de ser perifràstic o simple.
s: El dia encara no s'ha acabat: *he esmorzat*.
s: *Ahir* ja és tancat: *vaig esmorzar*.
s: *Vaig* no vol dir que hi vagis: és l'auxiliar del passat.
s: Per dir el futur: *esmorzaré* o *he d'esmorzar*.
clave: Avui, *he*. Ahir, *vaig*.
caza: Ser o estar | La Maria [[està => és => On és una persona: *ser*.]] a casa. La Maria ((està cansada)). El llibre ((és)) damunt la taula. [[Estic => Soc => Professió: *ser*.]] metge. [[Vaig a comprar => Compraré => En futur no es fa servir *vaig a*.]] el pa demà.

# subjuntiu-participi
caso: *Vull que tu ___ (venir) a la festa.*
r hueco: Vull que tu [vinguis] a la festa.
s: *Vull que* demana subjuntiu.
s: *Venir* fa la primera persona *vinc*: el subjuntiu porta g.
s: *Vingui, vinguis, vingui, vinguem, vingueu, vinguin.*
s: Igual: *tingui, pugui, vulgui*.
clave: Si la primera persona acaba en -c, el subjuntiu porta g.
caza: Participi i gerundi | He ((escrit)) la carta. He [[venut => vingut => *Venut* és de vendre.]] caminant. Les cartes, les he ((escrites)) jo. El lladre va fugir, [[sent detingut => i va ser detingut => El gerundi no pot dir el que passa després.]] l'endemà. Va arribar ((corrent)). He [[obrit => obert => Participi irregular.]] la porta.

# pronoms-cat
caso: *Compres pa?* Respon que sí, amb un pronom.
r hueco: Sí, [en] compro.
s: *Pa* va sense article: una quantitat indeterminada.
s: Aquest complement directe se substitueix per *en*.
s: *Compres el pa?* seria *Sí, el compro*.
s: *Compres això?* seria *Sí, ho compro*.
clave: Amb article, *el*. Sense article, *en*. Una idea, *ho*.
caza: Quatre preguntes | Veus la Laura? Sí, ((la veig)). Has dit que vindries? Sí, [[el => ho => Substitueix tota una oració.]] he dit. Dones el llibre a en Pau? Sí, [[el => li => A qui: complement indirecte.]] dono el llibre. És cansat? Sí que [[el => ho => És l'atribut.]] és. Vols tres pomes? Sí, ((en vull tres)).

# hi-en-combinacions
caso: *Dono el llibre a la Marta.* Substitueix-ho tot.
r hueco: [L'hi] dono.
s: *El llibre*: *el*.
s: *A la Marta*: *li*.
s: Junts, *el* i *li* fan *l'hi*.
s: Amb *la carta*: *la hi dono*. En plural: *els el dono*; col·loquialment, *els hi dono*.
clave: *Li* es converteix en *hi* quan s'ajunta amb *el, la, els, les*.
caza: Anar i venir | Vas a Girona? Sí, ((hi vaig)). Vens de Girona? Sí, [[hi => en => D'on: *en*.]] vinc. Parles de política? No, no [[ho => en => *Parlar de*.]] parlo mai. Penses en les vacances? Sí, ((hi penso)). Vull [[el veure => veure'l => Amb infinitiu, el pronom va darrere.]]. No ((ho facis)).

# haver-de-relatius
caso: *Tinc que estudiar.*
r: Com s'ha de dir? | He d'estudiar | Haig que estudiar => *Haver* no va amb *que*. | Tinc d'estudiar => No existeix amb aquest sentit.
s: L'obligació es diu amb *haver de*.
s: Davant de vocal, *d'*: *he d'estudiar*.
s: *Tenir que* és un castellanisme.
s: També: *cal estudiar*, *cal que estudiïs*.
clave: Obligació: *haver de* o *caldre*.
caza: Relatius | ((Per què)) no vens? No vinc [[per què => perquè => Respon: tot junt.]] estic malalt. La casa [[a on => on => Sense *a*.]] visc és petita. L'amic amb ((qui)) parlo és en Pol. L'eina amb [[que => què => Amb preposició i cosa, porta accent.]] treballo és vella. Confio [[en que => que => Davant de *que* la preposició cau.]] vindràs.

# sintaxi-cat
caso: *Quan va arribar, la mare ens va dir que soparíem fora.*
r: Quantes oracions hi ha? | Tres | Dues => Compta els verbs: va arribar, va dir, soparíem. | Quatre => *Va arribar* i *va dir* són un sol verb cadascun.
s: Verbs: *va arribar*, *va dir*, *soparíem*. Tres oracions.
s: Principal: *la mare ens va dir*.
s: *Que soparíem fora*: es canvia per *això*. Substantiva, complement directe.
s: *Quan va arribar*: diu quan. Adverbial de temps.
clave: Un verb conjugat, una oració.
caza: Funcions i comes | A «La professora explica la lliçó», «la lliçó» és ((complement directe)). A «Als alumnes els agrada», «als alumnes» és [[subjecte => complement indirecte => Subjecte és el que agrada.]]. «El noi que riu» conté una oració ((adjectiva)). Entre subjecte i verb [[va => no va => Mai se separen.]] coma. «Els alumnes, que van estudiar, van aprovar» diu que van aprovar [[alguns => tots => Amb comes és una explicació.]].

# lexic-cat
caso: *Aquest noi té bastants calers i li mola el teu cotxe.*
r: En quin registre està escrita la frase? | Col·loquial | Estàndard => Diria: té diners i li agrada. | Científic => Faria servir termes precisos.
s: *Calers*, *molar*: paraules de carrer.
s: Estàndard: *té bastants diners i li agrada el teu cotxe*.
s: Cap registre és dolent: depèn de qui escolta.
s: En un examen, estàndard.
clave: La mateixa idea amb un altre vestit.
caza: Peces i castellanismes | *Paraigua* és una paraula ((composta)). *Florista* és [[composta => derivada => Flor i un sufix.]]. *Moble* és l'hiperònim de ((cadira)). Es diu [[bocadillo => entrepà => *Bocadillo* és castellà.]]. Es diu [[despedir-se => acomiadar-se => De comiat.]]. Es diu ((segell)), no *sello*.

# dialectes-societat
caso: En un poble tothom sap dues llengües. Una serveix per parlar a casa, i l'altra, per al banc, el jutge i la televisió.
r: Com es diu això? | Diglòssia | Bilingüisme => Diu que saben dues llengües, no com es reparteixen. | Normalització => Seria fer-la servir en tots els àmbits.
s: *Bilingüisme*: el que saps.
s: *Diglòssia*: una llengua té els usos de prestigi i l'altra, els de casa.
s: Si dura, els pares deixen de transmetre-la: substitució.
s: La normalització intenta que torni a servir per a tot.
clave: Bilingüe és la persona. Diglòssica, la societat.
caza: Un mapa de parlars | El català central és un dialecte ((oriental)). El valencià és [[oriental => occidental => Com el nord-occidental.]]. La vocal neutra és pròpia dels ((orientals)). *Sa casa* és article [[personal => salat => Propi de les Balears.]]. Les *Normes ortogràfiques* són de [[1859 => 1913 => El 1859 es restauren els Jocs Florals.]]. La gramàtica la va fer ((Pompeu Fabra)).

# literatura-cat
caso: Un pastor baixa de la muntanya per casar-se. Descobreix que l'amo l'ha enganyat i crida: «He mort el llop».
r: Quina obra és? | *Terra baixa* | *Solitud* => Hi ha un pastor, però la protagonista és la Mila. | *La plaça del Diamant* => Passa a Barcelona, amb la Colometa.
s: És d'Àngel Guimerà, estrenada en català el 1897.
s: En Manelic ve de la terra alta: pura i lliure.
s: En Sebastià és l'amo de la terra baixa: el poder i la mentida.
s: El llop de l'inici anuncia el final.
clave: Dalt, la llibertat. Baix, l'abús.
caza: De Llull a la Renaixença | Ramon Llull va escriure en català [[al segle XIX => al segle XIII => El primer gran prosista.]]. *L'espill* és de ((Jaume Roig)). La Renaixença vol ((recuperar la llengua literària)). *L'Atlàntida* i *Canigó* són de [[Guimerà => Verdaguer => Guimerà és el del teatre.]]. Quim Monzó és autor de ((contes actuals)).

# modernisme-noucentisme
caso: Dues dones en dos llibres. Una se'n va sola muntanya avall per ser ella mateixa. L'altra passeja per un jardí ordenat, serena.
r: De quins moviments són? | Modernisme i Noucentisme | Noucentisme i Modernisme => La rebel·lia i la natura salvatge són modernistes. | Renaixença i avantguarda => La Renaixença recupera el passat, i l'avantguarda trenca la forma.
s: La primera és la Mila de *Solitud*, de Víctor Català.
s: Víctor Català és el pseudònim de Caterina Albert.
s: El Noucentisme vol ordre, ciutat i feina ben feta.
s: Una es rebel·la; l'altra busca la calma.
clave: Modernisme, muntanya. Noucentisme, jardí.
caza: Noms | El terme Noucentisme és d'((Eugeni d'Ors)). El poeta noucentista més conegut és ((Josep Carner)). Joan Maragall és [[noucentista => modernista => *La vaca cega*.]]. El Modernisme va contra [[la natura => la vida grisa i burgesa => La natura és el seu refugi.]].

# avantguarda-postguerra
caso: Una dona perd el nom quan es casa: el marit li diu Colometa. Omple la casa de coloms. Anys després crida a la plaça.
r: Què representen els coloms? | La vida que l'ofega | La llibertat de volar => Aquí són una feina que no ha triat i que ho omple tot. | La pau després de la guerra => Els coloms són d'abans.
s: És *La plaça del Diamant*, de Mercè Rodoreda, de 1962.
s: Es diu Natàlia. El nom que li posen li treu la identitat.
s: Els coloms envaeixen la casa, com en Quimet la seva vida.
s: El crit final és quan torna a ser ella.
clave: Un símbol es llegeix pel que fa a la història, no pel que vol dir sempre.
caza: El poema es mira | Un poema que dibuixa una forma és ((un cal·ligrama)). *El poema de la rosa als llavis* és de ((Salvat-Papasseit)). J. V. Foix escriu entre la tradició i [[el Modernisme => l'avantguarda => «M'exalta el nou i m'enamora el vell».]]. *La pell de brau* és de ((Salvador Espriu)). Sepharad hi representa [[Catalunya => Espanya => I demana diàleg entre els pobles.]].
`);
