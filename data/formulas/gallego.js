/* A gramática galega da PAU en esquemas. O formato está na cabeceira de js/formulas.js. */
FORMULAS('gallego', String.raw`
## Palabras pequenas
# contraccions | Contraccións da preposición e o artigo; contraccions; contracciones en gallego; do no co polo | contraccions-pronomes
|| | *o* | *a* | *os* | *as* | *un*
|| *a* | ao | á | aos | ás | –
|| *de* | do | da | dos | das | dun
|| *en* | no | na | nos | nas | nun
|| *con* | co | coa | cos | coas | cun
|| *por* | polo | pola | polos | polas | –
# segunda-forma | Segunda forma do artigo; come-lo; articulo en gallego | contraccions-pronomes
| verbo en *-r* ou *-s* + ***-lo, -la, -los, -las*** · *come**r o** pan* → *come**-lo** pan*
> Só é obrigatorio escribila con *por* (*polo*) e con *u* (*u-lo?*). Cos verbos podes escribir *comer o pan* e ler *come-lo pan*.
# te-che | Te e che; te ou che; te y che en gallego | contraccions-pronomes
| ***te***, complemento **directo** · *Vin**te** onte.* · ***che***, complemento **indirecto** · *Dei**che** o libro.*
> Se podes poñer *lle* no seu sitio, é *che*.
# pronome-lugar | Colocación do pronome; colocacion del pronombre en gallego; enclise e proclise | contraccions-pronomes
| detrás do verbo, o normal · *Chámo**me** Uxía.*
| diante, con **negación**, subordinada, interrogativo, exclamativo ou adverbios como *xa, tamén, sempre, aínda* · *Non **me** chamo Uxía.*
# cd-formas | O, lo e no; formas do pronome directo; comprouno; pronombre lo en gallego | contraccions-pronomes
| tras vogal: ***-o, -a*** · *come**o***
| tras *-r, -s*, que caen: ***-lo, -la*** · *mercar + o* → *merca**lo***
| tras ditongo: ***-no, -na*** · *mercou**no***
| con *che, lle*: ***cho, llo, mo*** · *Dei**llo**.*
# plural | Plural; formacion do plural; plural en gallego | gramatica-gal
|| acaba en | plural | exemplo
|| vogal, ditongo, *-n* | **-s** | *can, cans*
|| *-r, -z, -s* aguda | **-es** | *mar, mares*
|| *-l*, unha sílaba | **-es** | *sol, soles*
|| *-l*, aguda | **-is** | *animal, animais*
|| *-l*, grave | **-es** | *fácil, fáciles*
## Verbos
# preterito | Pretérito e antepretérito; preterito en gallego; antepreterito; tempos compostos en galego | verbo-gal
|| persoa | pretérito | antepretérito
|| eu | cant**ei** | cant**ara**
|| ti | cant**aches** | cant**aras**
|| el, ela | cant**ou** | cant**ara**
|| nós | cant**amos** | cant**aramos**
|| vós | cant**astes** | cant**arades**
|| eles, elas | cant**aron** | cant**aran**
> Non hai tempos compostos: «he cantado» é *cantei*; «había cantado», *cantara*.
# infinitivo | Infinitivo conxugado; infinitivo conjugado en gallego | infinitivo-conxugado
| infinitivo + **–, -es, –, -mos, -des, -en**
| *É mellor **irmos** xa. Trouxen o libro para o **leres**.*
> Cando o infinitivo ten suxeito propio, distinto do verbo principal.
# perifrases | Perífrases verbais; perifrases; perifrasis en gallego | verbo-gal
|| valor | perífrase
|| futuro | ***ir*** + infinitivo, ***haber (de)*** + infinitivo
|| obriga | ***ter que, haber que, deber*** + infinitivo
|| en curso | ***estar a*** + infinitivo, ***andar a*** + infinitivo
|| rematada | ***acabar de*** + infinitivo, ***ter*** + participio
|| ser capaz | ***dar*** + participio · *Non **dou feito** o exercicio.*
> *Vou facer*, sen *a*.
## Oracións e texto
# subordinadas | Tipos de subordinadas; subordinadas; subordinadas en gallego | subordinadas-gal
|| tipo | cámbiase por | nexos
|| substantiva | *isto* | *que, se,* infinitivo
|| de relativo | un adxectivo | *que, quen, onde, cuxo, o cal*
|| adverbial | *entón, así, por iso* | *cando, porque, se, aínda que, para que*
# conectores | Conectores; conectores en gallego; redaccion en gallego | argumentar-gal
|| para | conectores
|| comezar | *En primeiro lugar, Para comezar*
|| engadir | *Ademais, Tamén, Así mesmo*
|| contraste | *Porén, Non obstante, Pola contra*
|| causa | *Xa que, Posto que, Porque*
|| consecuencia | *Polo tanto, Daquela, Por iso*
|| rematar | *En definitiva, En conclusión*
`);
