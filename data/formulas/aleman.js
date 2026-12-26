/* Las estructuras del alemán de la PAU. El formato está en la cabecera de js/formulas.js. */
FORMULAS('aleman', String.raw`
## Casos
# artikel | Artículos y casos en alemán; der die das; declinacion del articulo en aleman; casos en aleman; kasus; genitivo en aleman; dativo en aleman; acusativo en aleman; nominativo en aleman | kasus
|| | masc. | fem. | neutro | plural
|| nominativo | **der** | **die** | **das** | **die**
|| acusativo | **den** | **die** | **das** | **die**
|| dativo | **dem** | **der** | **dem** | **den** *+ -n*
|| genitivo | **des** *+ -s* | **der** | **des** *+ -s* | **der**
> Solo el masculino cambia en acusativo.
# ein | Ein y kein; articulo indefinido en aleman; declinacion de ein | kasus
|| | masc. | fem. | neutro | plural (*kein*)
|| nominativo | **ein** | **eine** | **ein** | **keine**
|| acusativo | **einen** | **eine** | **ein** | **keine**
|| dativo | **einem** | **einer** | **einem** | **keinen**
|| genitivo | **eines** | **einer** | **eines** | **keiner**
> *Mein, dein, sein, ihr, unser, euer* van igual que *kein*.
# personalpronomen | Pronombres personales en alemán; personalpronomen; mich mir | kasus
|| nominativo | acusativo | dativo
|| ich | **mich** | **mir**
|| du | **dich** | **dir**
|| er | **ihn** | **ihm**
|| sie | **sie** | **ihr**
|| es | **es** | **ihm**
|| wir | **uns** | **uns**
|| ihr | **euch** | **euch**
|| sie, Sie | **sie, Sie** | **ihnen, Ihnen**
# adjektiv-bestimmt | Adjetivo tras der, die, das; declinacion del adjetivo en aleman; adjektivdeklination | kasus
|| | masc. | fem. | neutro | plural
|| nominativo | **-e** | **-e** | **-e** | **-en**
|| acusativo | **-en** | **-e** | **-e** | **-en**
|| dativo, genitivo | **-en** | **-en** | **-en** | **-en**
> *der alt**e** Mann, den alt**en** Mann, die alt**en** Männer*.
# adjektiv-unbestimmt | Adjetivo tras ein; adjetivo con ein en aleman | kasus
|| | masc. | fem. | neutro
|| nominativo | **-er** | **-e** | **-es**
|| acusativo | **-en** | **-e** | **-es**
|| dativo, genitivo | **-en** | **-en** | **-en**
> *ein alt**er** Mann, ein klein**es** Kind*. Con *keine, meine* en plural, **-en**.
# praep-fest | Preposiciones con acusativo y con dativo; preposiciones en aleman; praepositionen; preposiciones de dativo en aleman; preposiciones de acusativo en aleman | praepositionen
|| caso | preposiciones
|| acusativo | *durch, für, gegen, ohne, um, bis*
|| dativo | *aus, bei, mit, nach, seit, von, zu, gegenüber*
|| genitivo | *während, wegen, trotz, statt*
# wechsel | Wechselpräpositionen; preposiciones con dos casos en aleman; wohin y wo | praepositionen
| *in, an, auf, über, unter, vor, hinter, neben, zwischen*
| ***wohin?***, hay movimiento hacia: **acusativo** · *Ich gehe **in die** Schule.*
| ***wo?***, ya está ahí: **dativo** · *Ich bin **in der** Schule.*
## Verbos
# praesens | Präsens; presente en aleman | verben
| raíz + **-e, -st, -t, -en, -t, -en** · *ich mach**e**, du mach**st**, er mach**t***
| algunos cambian la vocal con *du* y *er* · *ich fahre, du f**ä**hrst · ich lese, du l**ie**st*
> *Sein*: bin, bist, ist, sind, seid, sind. *Haben*: habe, hast, hat, haben, habt, haben.
# perfekt | Perfekt; pasado en aleman; perfecto en aleman | verben
| ***haben*** o ***sein*** en presente + … + **participio** al final
| *Ich **habe** ein Buch **gelesen**. Wir **sind** nach Berlin **gefahren**.*
> *Sein* con movimiento o cambio (*gehen, fahren, kommen, werden, sterben*) y con *sein* y *bleiben*.
# partizip | Partizip II; participio en aleman; participio pasado en aleman | verben
| regular: ***ge-*** + raíz + ***-t*** · *ge**mach**t* · irregular: ***ge-*** + raíz + ***-en*** · *ge**schrieb**en*
| separable: prefijo + *ge* + raíz · *ein**ge**kauft* · sin *ge-*: *be-, ver-, er-, ent-* y los en *-ieren*
# praeteritum | Präteritum; preterito en aleman | verben
| regular: raíz + **-te, -test, -te, -ten, -tet, -ten** · *ich mach**te***
| irregular: cambia la raíz y *ich* y *er* no llevan nada · *ich **ging**, er **kam***
> *sein* → *war* · *haben* → *hatte* · *werden* → *wurde*. Es el tiempo de los textos escritos.
# plusquamperfekt | Plusquamperfekt; pluscuamperfecto en aleman | verben
| ***hatte*** o ***war*** + … + **participio** · ***Nachdem** ich gegessen **hatte**, ging ich aus.*
# futur | Futur I; futuro en aleman | verben
| ***werden*** en presente + … + **infinitivo** · *Ich **werde** dich **anrufen**.*
> *werde, wirst, wird, werden, werdet, werden*. Con una fecha, basta el presente.
# modalverben | Modalverben; verbos modales en aleman | verben
| modal conjugado + … + **infinitivo** al final · *Ich **muss** heute **lernen**.*
|| verbo | *ich, er* | *wir* | qué dice
|| können | **kann** | können | poder, saber
|| müssen | **muss** | müssen | tener que
|| dürfen | **darf** | dürfen | tener permiso
|| sollen | **soll** | sollen | deber, encargo
|| wollen | **will** | wollen | querer
|| mögen | **mag**, *möchte* | mögen | gustar, querría
> *nicht dürfen* es prohibido; *nicht müssen*, no hace falta.
# trennbar | Verbos separables; trennbare verben; verbos separables en aleman | verben
| verbo conjugado + … + **prefijo** al final · *Ich **stehe** um sieben **auf**.*
| en subordinada, juntos · *…, weil ich um sieben **aufstehe**.*
# passiv | Passiv; pasiva en aleman; voz pasiva en aleman; vorgangspassiv | passiv-konjunktiv
| ***werden*** + … + **participio** (+ ***von*** + dativo)
|| tiempo | forma
|| presente | *Das Haus **wird gebaut**.*
|| Präteritum | *Das Haus **wurde gebaut**.*
|| Perfekt | *Das Haus **ist gebaut worden**.*
|| con modal | *Das Haus **muss gebaut werden**.*
# konjunktiv | Konjunktiv II; condicional en aleman; subjuntivo en aleman; konjunktiv 2 | passiv-konjunktiv
| ***würde*** + … + **infinitivo** · *Ich **würde** gern **kommen**.*
| ***wäre, hätte, könnte, müsste, sollte*** · pasado: ***hätte / wäre*** + participio
| ***Wenn*** ich Zeit **hätte**, **würde** ich **kommen**.
## El orden de la frase
# wortstellung | Orden de la frase en alemán; el verbo en segunda posicion; satzbau; orden de las palabras en aleman | zeit-verneinung
| algo + **verbo** + sujeto + … + segundo verbo · ***Heute gehe** ich ins Kino.*
| en medio: cuándo, por qué, cómo, dónde · *Ich fahre **morgen mit dem Zug nach Köln**.*
> El verbo conjugado, siempre el segundo.
# nebensatz | Nebensatz; subordinadas en aleman; verbo al final en aleman; weil dass wenn obwohl | zweck-relativ
| …, ***weil / dass / wenn / obwohl / als / ob / damit*** + sujeto + … + **verbo** al final
| si va delante, el otro verbo la sigue · ***Weil** es **regnet**, **bleibe** ich hier.*
| *und, aber, oder, denn, sondern* no cambian el orden
> *Als*, una vez en el pasado; *wenn*, cada vez o en el futuro.
# deshalb | Deshalb, trotzdem y außerdem; conectores en aleman; konnektoren | schreiben
| ***deshalb / trotzdem / außerdem / dann*** + **verbo** + sujeto
| *Es regnet. **Trotzdem gehe** ich spazieren.*
# relativsatz | Relativsatz; oraciones de relativo en aleman; relativpronomen; pronombres relativos en aleman | zweck-relativ
| nombre, ***der / die / das*** + … + **verbo** al final
| género y número, los del nombre; caso, el de su frase · *Der Mann, **den** ich **kenne**.*
> Como el artículo, salvo dativo plural ***denen*** y genitivo ***dessen, deren***.
# infinitivsatz | Infinitivo con zu; um zu; ohne zu; infinitiv mit zu; damit y um zu | infinitiv
| …, ***zu*** + infinitivo · *Ich versuche, Deutsch **zu lernen**.*
| ***um … zu***: para · ***ohne … zu***: sin · ***statt … zu***: en vez de
| con otro sujeto, ***damit*** + … + verbo · *Ich erkläre es, **damit** du es **verstehst**.*
# indirekte-fragen | Preguntas indirectas en alemán; indirekte fragen; ob en aleman | zweck-relativ
| …, ***ob*** + … + **verbo**, para sí o no · …, ***wo / wann / warum*** + … + **verbo**
| *Weißt du, **ob** er heute **kommt**?*
# negation | Nicht y kein; negacion en aleman; verneinung | zeit-verneinung
| ***kein*** + nombre sin artículo o con *ein* · *Ich habe **keine** Zeit.*
| ***nicht*** para lo demás: al final, o delante de lo que niega · *Das ist **nicht** gut.*
## Comparar y escribir
# komparativ | Komparativ y Superlativ; comparativo en aleman; superlativo en aleman | vergleichen
| adjetivo + **-er** + ***als*** · *klein**er als*** · ***so*** + adjetivo + ***wie***: igual
| ***am*** + adjetivo + **-sten** · ***am** klein**sten***
| *gut, besser, am besten* · *viel, mehr, am meisten* · *gern, lieber, am liebsten* · *groß, größer, am größten*
# feste | Verbos con preposición; verbos con preposicion en aleman; warten auf | feste-praepositionen
| *warten **auf***, *denken **an***, *sich freuen **auf / über***, *sich interessieren **für***, *sich erinnern **an*** + acusativo
| *träumen **von***, *teilnehmen **an***, *Angst haben **vor*** + dativo
| con cosas: ***darauf, daran, darüber*** · para preguntar: ***worauf? woran?***
# aufsatz | Redacción en alemán; aufsatz; redemittel; frases para la redaccion en aleman | aufsatz
|| para | frases
|| empezar | *Heutzutage… , Das Thema ist aktuell, weil…*
|| opinar | *Meiner Meinung nach… , Ich bin der Meinung, dass…*
|| dos lados | *Einerseits… , andererseits…*
|| ejemplo | *Zum Beispiel…*
|| acabar | *Zusammenfassend kann man sagen, dass…*
# brief | Carta formal en alemán; brief; correo formal en aleman | schreiben
| ***Sehr geehrte Damen und Herren,*** … ***Mit freundlichen Grüßen***
| a un amigo: ***Liebe Anna, / Lieber Tom,*** … ***Viele Grüße***
`);
