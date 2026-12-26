/* La gramática latina de la PAU en tablas. Los casos, en el orden nominativo, vocativo, acusativo, genitivo, dativo, ablativo. El formato está en la cabecera de js/formulas.js. */
FORMULAS('latin', String.raw`
## Nombres
# casos | Los casos y su función; casos latinos; funciones de los casos; para que sirve cada caso; caso ablativo | declinaciones
|| caso | función | se traduce
|| nominativo | sujeto y atributo | sin preposición
|| vocativo | llamar a alguien | ¡oh…!
|| acusativo | directo; con *ad, in, per*, lugar | nada, *a*
|| genitivo | complemento del nombre | *de*
|| dativo | indirecto | *a, para*
|| ablativo | circunstancial | *con, por, en, desde*
# primera | Primera declinación; 1ª declinacion latina; declinacion de rosa; rosa rosae | declinaciones
|| | singular | plural
|| nom., voc. | ros**a** | ros**ae**
|| acusativo | ros**am** | ros**as**
|| genitivo | ros**ae** | ros**arum**
|| dativo | ros**ae** | ros**is**
|| ablativo | ros**a** | ros**is**
> Casi todos femeninos. *Nauta, poeta, agricola* son masculinos.
# segunda | Segunda declinación; 2ª declinacion latina; declinacion de dominus; dominus domini | segunda-cuarta
|| | singular | plural
|| nominativo | domin**us** | domin**i**
|| vocativo | domin**e** | domin**i**
|| acusativo | domin**um** | domin**os**
|| genitivo | domin**i** | domin**orum**
|| dativo | domin**o** | domin**is**
|| ablativo | domin**o** | domin**is**
> Los en *-er* (*puer, ager, magister*) no llevan *-us* y su vocativo es igual que el nominativo.
# segunda-neutro | Segunda declinación, neutros; neutros de la segunda latina; declinacion de templum; templum templi | segunda-cuarta
|| | singular | plural
|| nom., voc., ac. | templ**um** | templ**a**
|| genitivo | templ**i** | templ**orum**
|| dat., abl. | templ**o** | templ**is**
> En todo neutro, nominativo, vocativo y acusativo son iguales, y en plural acaban en *-a*.
# tercera | Tercera declinación; 3ª declinacion latina; declinacion de consul; temas en consonante latin | tercera-latina
|| | singular | plural
|| nom., voc. | consul | consul**es**
|| acusativo | consul**em** | consul**es**
|| genitivo | consul**is** | consul**um**
|| dativo | consul**i** | consul**ibus**
|| ablativo | consul**e** | consul**ibus**
> La raíz sale del genitivo: *rex, reg-is*.
# tercera-i | Tercera declinación, temas en -i; temas en i latin; declinacion de civis; civis | tercera-latina
|| | singular | plural
|| nom., voc. | civ**is** | civ**es**
|| acusativo | civ**em** | civ**es**
|| genitivo | civ**is** | civ**ium**
|| dativo | civ**i** | civ**ibus**
|| ablativo | civ**e** | civ**ibus**
> Se reconocen por el genitivo plural en *-ium*.
# tercera-neutro | Tercera declinación, neutros; neutros de la tercera latina; declinacion de corpus; corpus corporis | tercera-latina
|| | singular | plural
|| nom., voc., ac. | corpus | corpor**a**
|| genitivo | corpor**is** | corpor**um**
|| dativo | corpor**i** | corpor**ibus**
|| ablativo | corpor**e** | corpor**ibus**
> *Mare* y otros en *-e, -al, -ar*: ablativo en *-i* y plural en *-ia, -ium*.
# cuarta | Cuarta declinación; 4ª declinacion latina; declinacion de manus; manus | segunda-cuarta
|| | singular | plural
|| nom., voc. | man**us** | man**us**
|| acusativo | man**um** | man**us**
|| genitivo | man**us** | man**uum**
|| dativo | man**ui** | man**ibus**
|| ablativo | man**u** | man**ibus**
# quinta | Quinta declinación; 5ª declinacion latina; declinacion de dies; dies diei; res rei | segunda-cuarta
|| | singular | plural
|| nom., voc. | di**es** | di**es**
|| acusativo | di**em** | di**es**
|| genitivo | di**ei** | di**erum**
|| dativo | di**ei** | di**ebus**
|| ablativo | di**e** | di**ebus**
# genitivos | Genitivo de cada declinación; a que declinacion pertenece un nombre latino; enunciado latino | tercera-latina
|| declinación | genitivo singular
|| 1.ª | **-ae**
|| 2.ª | **-i**
|| 3.ª | **-is**
|| 4.ª | **-us**
|| 5.ª | **-ei**
> Es la segunda forma que da el diccionario.
## Adjetivos y pronombres
# adjetivos | Adjetivos latinos; adjetivos de primera y segunda clase; bonus bona bonum; adjetivos en latin | adjetivos-latinos
| **1.ª clase**, *bonus, bona, bonum*: masculino como *dominus*, femenino como *rosa*, neutro como *templum*
| **2.ª clase**, *fortis, forte*: tercera declinación, con ablativo en **-i** y genitivo plural en **-ium**
# grados | Grados del adjetivo en latín; comparativo latino; superlativo latino; comparativo y superlativo en latin | adjetivos-latinos
| comparativo: raíz + **-ior, -ius** · *alt**ior** quam* + mismo caso, o ablativo sin *quam*
| superlativo: raíz + **-issimus, -a, -um** · en *-er*, **-errimus** · *facilis* → *fac**illimus***
|| positivo | comparativo | superlativo
|| *bonus* | *melior* | *optimus*
|| *malus* | *peior* | *pessimus*
|| *magnus* | *maior* | *maximus*
|| *parvus* | *minor* | *minimus*
|| *multus* | *plus* | *plurimus*
# personales | Pronombres personales latinos; pronombres personales en latin; ego tu se | adjetivos-latinos
|| | yo | tú | se | nosotros | vosotros
|| nominativo | *ego* | *tu* | – | *nos* | *vos*
|| acusativo | *me* | *te* | *se* | *nos* | *vos*
|| genitivo | *mei* | *tui* | *sui* | *nostri* | *vestri*
|| dativo | *mihi* | *tibi* | *sibi* | *nobis* | *vobis*
|| ablativo | *me* | *te* | *se* | *nobis* | *vobis*
# is-ea-id | Is, ea, id; pronombre is ea id; pronombre anaforico latino | adjetivos-latinos
|| | singular | plural
|| nominativo | *is, ea, id* | *ei, eae, ea*
|| acusativo | *eum, eam, id* | *eos, eas, ea*
|| genitivo | *eius* | *eorum, earum, eorum*
|| dativo | *ei* | *eis*
|| ablativo | *eo, ea, eo* | *eis*
> *Eius* es «su» cuando no se refiere al sujeto.
# hic-ille | Hic, haec, hoc e ille, illa, illud; demostrativos latinos; hic haec hoc; ille illa illud | adjetivos-latinos
|| | este | aquel
|| nom. sg. | *hic, haec, hoc* | *ille, illa, illud*
|| ac. sg. | *hunc, hanc, hoc* | *illum, illam, illud*
|| gen. sg. | *huius* | *illius*
|| dat. sg. | *huic* | *illi*
|| abl. sg. | *hoc, hac, hoc* | *illo, illa, illo*
|| nom. pl. | *hi, hae, haec* | *illi, illae, illa*
# qui | Qui, quae, quod; relativo latino; pronombre relativo latino; qui quae quod | sintaxis-latin
|| | singular | plural
|| nominativo | *qui, quae, quod* | *qui, quae, quae*
|| acusativo | *quem, quam, quod* | *quos, quas, quae*
|| genitivo | *cuius* | *quorum, quarum, quorum*
|| dativo | *cui* | *quibus*
|| ablativo | *quo, qua, quo* | *quibus*
> Género y número, los de su antecedente. Caso, el que pide su propia frase.
## Verbo
# desinencias | Desinencias personales latinas; terminaciones personales del verbo latino; desinencias verbales en latin | verbos-latin
|| persona | activa | pasiva | perfecto
|| yo | **-o, -m** | **-or, -r** | **-i**
|| tú | **-s** | **-ris** | **-isti**
|| él | **-t** | **-tur** | **-it**
|| nosotros | **-mus** | **-mur** | **-imus**
|| vosotros | **-tis** | **-mini** | **-istis**
|| ellos | **-nt** | **-ntur** | **-erunt**
# presente | Presente de indicativo latino; presente en latin; conjugaciones latinas; amo amas amat | verbos-latin
|| 1.ª *amare* | 2.ª *monere* | 3.ª *regere* | 4.ª *audire*
|| amo | moneo | rego | audio
|| ama**s** | mone**s** | reg**is** | audi**s**
|| ama**t** | mone**t** | reg**it** | audi**t**
|| ama**mus** | mone**mus** | reg**imus** | audi**mus**
|| ama**tis** | mone**tis** | reg**itis** | audi**tis**
|| ama**nt** | mone**nt** | reg**unt** | audi**unt**
# imperfecto | Imperfecto latino; preterito imperfecto en latin; amabam | verbos-latin
| tema de presente + **-ba-** + desinencia · *ama**ba**m, mone**ba**m, rege**ba**m, audie**ba**m*
# futuro | Futuro latino; futuro imperfecto en latin; amabo; regam | verbos-latin
| 1.ª y 2.ª: tema + **-bo, -bis, -bit, -bimus, -bitis, -bunt** · *ama**bit***
| 3.ª y 4.ª: tema + **-am, -es, -et, -emus, -etis, -ent** · *reg**et***
> *Reget*, regirá; *regit*, rige.
# perfecto | Tema de perfecto latino; perfecto en latin; pluscuamperfecto latino; preterito perfecto en latin; amavi | verbos-latin
| la raíz sale de la 3.ª forma del enunciado: *amo, -as, -are, **amav**i, amatum*
| perfecto: *amav**i***, amé, he amado · pluscuamperfecto: raíz + **-eram** · *amav**eram*** · futuro perfecto: raíz + **-ero** · *amav**ero***
# sum | Verbo sum; sum es est; verbo ser en latin; conjugacion de sum; possum | verbos-latin
|| tiempo | formas
|| presente | *sum, es, est, sumus, estis, sunt*
|| imperfecto | *eram, eras, erat, eramus, eratis, erant*
|| futuro | *ero, eris, erit, erimus, eritis, erunt*
|| perfecto | *fui, fuisti, fuit, fuimus, fuistis, fuerunt*
|| presente de subjuntivo | *sim, sis, sit, simus, sitis, sint*
|| imperfecto de subjuntivo | *essem, esses, esset, essemus, essetis, essent*
> *Possum*, poder: *pot-* delante de vocal y *pos-* delante de *s*: *potest, possunt*.
# pasiva | Voz pasiva latina; pasiva en latin; pasiva latina; amor amaris amatur | pasiva-latina
| tema de presente: con las desinencias pasivas · *ama**tur**, amaba**tur**, amabi**tur***
| tema de perfecto: **participio** + ***sum*** · *amatus **est***, fue amado · *amatus **erat***, había sido amado
| el agente, ***a, ab*** + ablativo; si es una cosa, ablativo solo
# deponentes | Verbos deponentes latinos; verbos deponentes; deponentes en latin | pasiva-latina
| forma **pasiva**, traducción **activa** · *sequor, sequi, secutus sum*, seguir · *loquitur*, habla · *locutus est*, habló
# subjuntivo | Subjuntivo latino; subjuntivo en latin; presente de subjuntivo latino; imperfecto de subjuntivo latino | subjuntivo-latino
|| tiempo | cómo se forma | ejemplo
|| presente | 1.ª, **-e-**; las demás, **-a-** | *am**e**t, mone**a**t, reg**a**t, audi**a**t*
|| imperfecto | infinitivo + desinencia | *amare**t**, regere**t***
|| perfecto | raíz de perfecto + **-erim** | *amav**erim***
|| pluscuamperfecto | raíz de perfecto + **-issem** | *amav**issem***
# infinitivos | Infinitivos latinos; infinitivo en latin; infinitivo de perfecto latino | infinitivo-participio
|| tiempo | activa | pasiva
|| presente | *ama**re*** | *ama**ri***; 3.ª, *reg**i***
|| perfecto | *amav**isse*** | *amatum **esse***
|| futuro | *amat**urum esse*** | *amatum **iri***
# participios | Participios latinos; participio en latin; participio de presente latino; participio de perfecto latino | infinitivo-participio
|| participio | forma | traducción
|| presente | *ama**ns**, ama**ntis*** | que ama, amando
|| perfecto | *amat**us**, -a, -um* | amado, habiendo sido amado
|| futuro | *amat**urus**, -a, -um* | que va a amar
|| gerundivo | *ama**ndus**, -a, -um* | que debe ser amado
## Construcciones
# acusativo-infinitivo | Oración de infinitivo en latín; acusativo con infinitivo; infinitivo concertado y no concertado; oraciones de infinitivo latinas | infinitivo-participio
| verbo de decir, pensar o ver + **acusativo** (sujeto) + **infinitivo**
| *Dicunt **Caesarem venisse***: dicen **que César ha venido**
> Presente, a la vez que el verbo principal; perfecto, antes; futuro, después.
# ablativo-absoluto | Ablativo absoluto; ablativo absoluto en latin | infinitivo-participio
| nombre en **ablativo** + **participio** en ablativo, sin relación con el resto
| ***Urbe capta**, hostes discesserunt*: **tomada la ciudad**, los enemigos se marcharon
> Con participio de presente, «mientras» o gerundio. Sin participio, *Cicerone consule*: siendo cónsul Cicerón.
# perifrastica | Perifrástica pasiva y activa; conjugacion perifrastica latina; delenda est carthago; gerundivo mas sum | infinitivo-participio
| pasiva: gerundivo en ***-ndus*** + ***sum*** · *Carthago **delenda est***: Cartago **debe ser destruida**
| activa: participio en ***-urus*** + ***sum***: ir a, estar a punto de
> En la pasiva, quien debe hacerlo va en dativo.
# cum | Valores de cum; cum historico; cum con subjuntivo; nexo cum en latin | nexos-latinos
| ***cum*** + ablativo: con
| ***cum*** + indicativo: cuando
| ***cum*** + imperfecto o pluscuamperfecto de **subjuntivo**: al, como, habiendo · ***Cum** Caesar **venisset***, al haber llegado César
| ***cum*** + subjuntivo: porque, aunque
# ut | Valores de ut; ut con subjuntivo; ut y ne; nexo ut en latin; oraciones finales latinas | nexos-latinos
| ***ut*** + indicativo: como, cuando
| ***ut*** + **subjuntivo**: que, para que, de modo que · en negativo, ***ne*** (final) o ***ut non*** (consecutiva)
> Si antes hay *tam, tantus, ita, sic*, es consecutiva: tan… que.
# nexos | Nexos latinos; subordinantes latinos; conjunciones latinas; si quod quia postquam en latin | nexos-latinos
|| nexo | valor
|| *et, -que, atque, ac* | y
|| *sed, at, autem* | pero
|| *nam, enim* | pues
|| *igitur, itaque, ergo* | por tanto
|| *quod, quia, quoniam* | porque
|| *si, nisi* | si, si no
|| *postquam, ubi* | después de que, cuando
|| *dum* | mientras, hasta que
|| *quamquam, etsi* | aunque
# lugar | Complementos de lugar en latín; ubi quo unde qua; preposiciones latinas; lugar en latin | sintaxis-latin
|| pregunta | construcción
|| *ubi?*, dónde | ***in*** + ablativo
|| *quo?*, adónde | ***in, ad*** + acusativo
|| *unde?*, de dónde | ***a, ab, e, ex, de*** + ablativo
|| *qua?*, por dónde | ***per*** + acusativo
> Con ciudades, sin preposición: *Romam*, a Roma; *Roma*, desde Roma; *Romae*, en Roma.
# concordancia | Orden para traducir una frase latina; metodo de traduccion latina; como se traduce latin; analizar una frase en latin | traduccion-guiada-latin
| **1.** El verbo: persona, número y tiempo. **2.** El sujeto, en nominativo, que concuerda con él.
| **3.** El directo, en acusativo. **4.** Los genitivos, pegados a su nombre. **5.** Dativos y ablativos.
| **6.** Los nexos separan las oraciones: una por cada verbo.
## Del latín al castellano
# vocales | Evolución de las vocales; evolucion de vocales latinas al castellano; diptongacion | evolucion-latin
|| latín | castellano | ejemplo
|| *ĕ* tónica | **ie** | *terra > tierra*
|| *ŏ* tónica | **ue** | *porta > puerta*
|| *ae* tónica | **ie** | *caelum > cielo*
|| *au* | **o** | *aurum > oro*
|| *-u, -um* finales | **o** | *lupum > lobo*
|| *-e* final tras *d, l, n, r, s* | se pierde | *solem > sol*
|| postónica interna | se pierde | *tabulam > tabla*
> Se parte del acusativo, sin la *-m*.
# consonantes | Evolución de las consonantes; evolucion de consonantes latinas al castellano; sonorizacion | evolucion-latin
|| latín | castellano | ejemplo
|| *-p-, -t-, -c-* entre vocales | **b, d, g** | *lupum > lobo, vitam > vida, amicum > amigo*
|| *-b-, -d-, -g-* entre vocales | suelen caer | *credere > creer*
|| *f-* inicial | **h** | *farinam > harina*
|| *-mn-, -nn-, -gn-, -ni-* | **ñ** | *autumnum > otoño, annum > año, lignum > leño*
|| *-ss-* | **s** | *ossum > hueso*
|| *-m* final | cae | *rosam > rosa*
# grupos | Grupos consonánticos latinos; evolucion de pl cl fl; ct ch; li j; grupos consonanticos del latin al castellano | grupos-latinos
|| latín | castellano | ejemplo
|| *pl-, cl-, fl-* iniciales | **ll** | *pluviam > lluvia, clavem > llave, flammam > llama*
|| *-ct-* | **ch** | *noctem > noche*
|| *-ult-* | **uch** | *multum > mucho*
|| *-li-, -c'l-* | **j** | *filium > hijo, oculum > ojo*
|| *-x-* | **j** | *dixi > dije*
|| *s-* + consonante inicial | **es-** | *scribere > escribir*
|| *-ti-, -te-, -ci-* + vocal | **z, c** | *fortiam > fuerza, puteum > pozo*
`);
