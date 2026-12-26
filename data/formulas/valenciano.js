/* La gramàtica valenciana de la PAU en esquemes. El format és a la capçalera de js/formulas.js. */
FORMULAS('valenciano', String.raw`
## Ortografia
# accents | Accentuació; regles d'accentuacio; reglas de acentuacion en valenciano | formes-propies
|| paraula | porta accent si acaba en
|| aguda | **vocal, vocal + s, -en, -in**
|| plana | qualsevol altra cosa
|| esdrúixola | sempre
> En valencià, *café, francés, conéixer* amb accent tancat.
# apostrof | Apostrofació i contraccions; apostrof; contraccions; apostrofo en valenciano | formes-propies
| ***el, la, de, em, et, es, en*** + vocal o *h* → ***l', d', m', t', s', n'***
| ***la*** no s'apostrofa davant *i, u* **àtones**: *la història, la universitat*
| *a* + *el* = ***al*** · *de* + *el* = ***del*** · *per* + *el* = ***pel***
# formes | Formes pròpies del valencià; formes valencianes; este i aquest; meua teua; huit | formes-propies
|| tipus | formes
|| demostratius | ***este, eixe, aquell***
|| possessius | ***meua, teua, seua***
|| numerals | ***huit, dèsset, díhuit, vint-i-huit***
|| lèxic | ***xic, eixir, vesprada, espill***
> *Aquest* i *aqueix* també són normatius, més formals.
## Verbs
# present | Present d'indicatiu; present en valencia; jo cante; verbs incoatius | verbs-val
|| persona | *cantar* | *servir* (incoatiu)
|| jo | cant**e** | serv**isc**
|| tu | cant**es** | serv**eixes**, -**ixes**
|| ell, ella | cant**a** | serv**eix**, -**ix**
|| nosaltres | cant**em** | serv**im**
|| vosaltres | cant**eu** | serv**iu**
|| ells, elles | cant**en** | serv**eixen**, -**ixen**
# perfets | Passat perifràstic i perfet; passat perifrastic; pasado en valenciano | verbs-val
| perifràstic: ***vaig, vas, va, vam, vau, van*** + infinitiu · *Ahir **vaig anar** al cine.*
| perfet: ***he, has, ha, hem, heu, han*** + participi · *Hui **he anat** al cine.*
# subjuntiu | Present i imperfet de subjuntiu; subjuntiu; subjuntivo en valenciano | verbs-val
|| persona | present | imperfet
|| jo | cant**e** | cant**ara**
|| tu | cant**es** | cant**ares**
|| ell, ella | cant**e** | cant**ara**
|| nosaltres | cant**em** | cant**àrem**
|| vosaltres | cant**eu** | cant**àreu**
|| ells, elles | cant**en** | cant**aren**
> *Cantés, cantesses* també són correctes.
# haver-de | Obligació: haver de; haver de; tener que en valenciano | verbs-val
| ***haver de*** + infinitiu · *He **d'**estudiar.* · impersonal: ***cal*** + infinitiu, ***cal que*** + subjuntiu
> *Tindre que* i *hi ha que* són incorrectes.
## Pronoms febles
# pronoms-febles | Pronoms febles: quin toca; pronoms febles; pronombres debiles en valenciano; pronoms en hi ho | pronoms-val
|| funció | pronom
|| CD amb article, possessiu o demostratiu | ***el, la, els, les***
|| CD sense determinant o amb quantitat | ***en***
|| CD *això, allò* o una oració | ***ho***
|| CI | ***li, els***
|| CRV i CC amb *de* | ***en***
|| CRV i CC amb una altra preposició | ***hi***
|| atribut | ***ho***
# combinacions | Combinacions de pronoms; combinacio de pronoms febles; li'l li la li ho | pronoms-val
|| CI + CD | un sol receptor | més d'un
|| *el* | ***li'l*** | ***els el***
|| *la* | ***li la*** | ***els la***
|| *els* | ***li'ls*** | ***els els***
|| *les* | ***li les*** | ***els les***
|| *ho* | ***li ho*** | ***els ho***
|| *en* | ***li'n*** | ***els en***
## Escriure
# registre | Marques de registre; registre formal i col·loquial; varietats funcionals | marques-registre
|| registre | marques
|| formal | lèxic precís, frases completes, 3a persona, connectors
|| col·loquial | frases fetes, diminutius, exclamacions, 2a persona
# modalitzacio | Marques de modalització; modalitzacio; impersonalitat; modalizacion en valenciano | marques-registre
| hi ha **modalització** si veus la 1a persona, adjectius valoratius, verbs d'opinió, ironia o preguntes retòriques
| hi ha **impersonalitat** si veus la 3a persona, *es* + verb, *cal*, subjectes generals
# connectors | Connectors textuals; connectors; conectores en valenciano; redaccio en valencia | escriure-val
|| per a | connectors
|| començar | *En primer lloc, D'entrada*
|| afegir | *A més, També*
|| contrast | *No obstant això, En canvi, Tanmateix*
|| causa | *Ja que, Atés que, Perquè*
|| conseqüència | *Per tant, Així doncs*
|| acabar | *En definitiva, Per a concloure*
`);
