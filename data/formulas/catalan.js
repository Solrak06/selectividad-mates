/* La gramàtica catalana de la PAU en esquemes. El format és a la capçalera de js/formulas.js. */
FORMULAS('catalan', String.raw`
## Ortografia
# accents | Accentuació; regles d'accentuacio; reglas de acentuacion en catalan; on va l'accent | ortografia-cat
|| paraula | porta accent si acaba en
|| aguda | **vocal, vocal + s, -en, -in**
|| plana | qualsevol altra cosa
|| esdrúixola | sempre
> La *à* sempre obert; la *í* i la *ú* sempre tancat; la *e* i la *o*, segons com sonen: *cafè, també, això, cançó*.
# diacritics | Accents diacrítics; diacritics; acentos diacriticos en catalan | ortografia-cat
| *bé* / *be* · *déu* / *deu* · *és* / *es* · *mà* / *ma* · *més* / *mes* · *món* / *mon* · *pèl* / *pel* · *què* / *que* · *sé* / *se* · *sí* / *si* · *sòl* / *sol* · *són* / *son* · *té* / *te* · *ús* / *us* · *vós* / *vos*
> Són els quinze que manté l'Institut d'Estudis Catalans.
# apostrof | Apostrofació; apostrof; quan s'apostrofa; apostrofo en catalan | apostrof-dieresi
| ***el, la, de, em, et, es, en*** + vocal o *h* → ***l', d', m', t', s', n'***
| ***la*** no s'apostrofa davant *i, u* **àtones** (*la història, la universitat*), ni a *la una, la ira, la Haia*
# contraccions | Contraccions; contracciones en catalan; al del pel | apostrof-dieresi
| *a* + *el* = ***al*** · *de* + *el* = ***del*** · *per* + *el* = ***pel*** · plural: ***als, dels, pels***
> No es contreu si l'article s'apostrofa: *de l'arbre*.
# dieresi | Dièresi; dieresis en catalan | apostrof-dieresi
| *ü* que sona: ***qüe, qüi, güe, güi*** · hiat: ***raïm, països, reüll***
> No en porten l'infinitiu, el gerundi, el futur i el condicional (*agrair, agraint*), ni els sufixos *-isme, -ista*.
## Verbs
# perfets | Passat perifràstic i perfet; passat perifrastic; pasado en catalan; perfet d'indicatiu | verbs-cat
| perifràstic: ***vaig, vas, va, vam, vau, van*** + infinitiu · *Ahir **vaig anar** al cinema.*
| perfet: ***he, has, ha, hem, heu, han*** + participi · *Avui **he anat** al cinema.*
> *Vaig a anar* no existeix com a futur: *hi aniré*.
# subjuntiu | Present i imperfet de subjuntiu; subjuntiu; subjuntivo en catalan | subjuntiu-participi
|| persona | present | imperfet
|| jo | cant**i** | cant**és**
|| tu | cant**is** | cant**essis**
|| ell, ella | cant**i** | cant**és**
|| nosaltres | cant**em** | cant**éssim**
|| vosaltres | cant**eu** | cant**éssiu**
|| ells, elles | cant**in** | cant**essin**
# haver-de | Obligació: haver de; haver de; tener que en catalan; perifrasi d'obligacio | haver-de-relatius
| ***haver de*** + infinitiu · *He **d'**estudiar.* · impersonal: ***cal*** + infinitiu, ***cal que*** + subjuntiu
> *Tenir que* i *hi ha que* són incorrectes.
## Pronoms febles
# pronoms-febles | Pronoms febles: quin toca; pronoms febles; pronombres debiles en catalan; pronoms en hi ho | pronoms-cat
|| funció | pronom
|| CD amb article, possessiu o demostratiu | ***el, la, els, les***
|| CD sense determinant o amb quantitat | ***en***
|| CD *això, allò* o una oració | ***ho***
|| CI | ***li, els***
|| CRV i CC amb *de* | ***en***
|| CRV i CC amb una altra preposició | ***hi***
|| atribut | ***ho***
|| complement predicatiu | ***hi***
# combinacions | Combinacions de pronoms; combinacio de pronoms febles; l'hi la hi els hi | hi-en-combinacions
|| CI + CD | un sol receptor | més d'un
|| *el* | ***l'hi*** | ***els el***
|| *la* | ***la hi*** | ***els la***
|| *els* | ***els hi*** | ***els els***
|| *les* | ***les hi*** | ***els les***
|| *ho* | ***l'hi*** | ***els ho***
|| *en* | ***li'n*** | ***els en***
# formes-pronom | Formes del pronom feble; em me m' 'm; posicio dels pronoms febles | pronoms-cat
| davant del verb: ***em, et, es, el, en*** · davant de vocal: ***m', t', s', l', n'***
| darrere de consonant: ***-me, -te, -se, -lo, -ne*** · darrere de vocal: ***'m, 't, 's, 'l, 'n***
> Van darrere amb infinitiu, gerundi i imperatiu afirmatiu: *dona-**me'l***.
## Sintaxi
# relatius | Pronoms relatius; relatius; relativos en catalan; que qui on el qual | haver-de-relatius
|| relatiu | quan
|| ***que*** (àton) | subjecte, CD o temps
|| preposició + ***què*** | coses
|| preposició + ***qui*** | persones
|| ***on*** | lloc
|| ***el qual, la qual, els quals, les quals*** | amb preposició o entre comes
> *La noia **amb qui** surto*, no *la noia que surto amb ella*. *Cuyo* és ***el … del qual***.
# preposicions | Canvi i caiguda de preposicions; caiguda de preposicions; preposicions en catala | sintaxi-cat
| davant de la conjunció ***que***, la preposició **cau** · *Confio **que** vindràs.*
| davant d'infinitiu, *en* i *amb* passen a ***a*** o ***de*** · *Pensa **a** trucar.*
| el CD de persona, sense *a* · *He vist la Maria.*
# subordinades | Oracions subordinades; subordinades substantives adjectives i adverbials; tipus de subordinades; subordinadas en catalan | sintaxi-cat
|| tipus | se substitueix per | nexes
|| substantiva | *això* | *que, si,* infinitiu, *qui, on*
|| de relatiu | un adjectiu | *que, qui, què, on, el qual*
|| adverbial | *així, llavors, per això* | *quan, perquè, si, encara que, com*
# connectors | Connectors textuals; connectors; conectores en catalan; redaccio en catala | connectors-ironia
|| per a | connectors
|| començar | *D'entrada, En primer lloc*
|| afegir | *A més, També, A banda d'això*
|| contrast | *Tanmateix, No obstant això, En canvi*
|| causa | *Ja que, Atès que, Perquè*
|| conseqüència | *Per tant, Així doncs, En conseqüència*
|| exemple | *Per exemple, Com ara*
|| acabar | *En definitiva, Per acabar*
> *Doncs* no és de causa: per a això, *perquè* o *ja que*.
`);
