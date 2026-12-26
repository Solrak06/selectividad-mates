/* Ejercicios de Biología. El formato, en js/ejercicios.js. */
EJER('biologia', String.raw`
# biomoleculas
caso: Echas sal sobre unas rodajas de berenjena. Al rato están cubiertas de gotas de agua y más blandas.
r: ¿Qué le ha pasado a sus células? | Han perdido agua por ósmosis | Han ganado agua por ósmosis => Entonces estarían más firmes, no más blandas. | La sal ha entrado y ha roto las paredes => La sal se queda fuera: lo que cruza la membrana es el agua.
s: Fuera de las células, el agua de la superficie disuelve la sal: queda una disolución muy concentrada, hipertónica.
s: El agua cruza la membrana hacia donde hay más sales. Es la ósmosis: sale de las células.
s: La vacuola se vacía y la membrana se separa de la pared. Eso es la plasmólisis.
s: La célula deja de empujar contra su pared, ya no está turgente, y la rodaja se ablanda.
clave: El agua va hacia donde hay más soluto. Pregúntate siempre en qué lado hay más sales.
caza: La molécula de agua | La molécula de agua es ((polar)): el oxígeno tiene una carga parcial [[positiva => negativa => Atrae más los electrones que los hidrógenos.]]. Entre dos moléculas de agua se forma ((un enlace de hidrógeno)). Por eso el agua [[se calienta muy deprisa => tarda en calentarse => Parte del calor se gasta en soltar esas uniones: tiene un calor específico alto.]]. El aceite no se disuelve en agua porque sus moléculas son [[polares => apolares => El agua se agarra a otras polares o con carga, y deja fuera a las apolares.]].

# glucidos-lipidos
caso: Una vaca vive de comer hierba, que es sobre todo celulosa. Tú también puedes masticar celulosa, pero no te alimenta.
r: ¿Por qué no puedes aprovecharla? | No tienes enzimas para romper el enlace β | La celulosa no está hecha de glucosa => Lo está: es una cadena de glucosas, como el almidón. | La celulosa es un lípido => Es un glúcido, un polisacárido.
s: Almidón y celulosa son cadenas de la misma pieza: glucosa.
s: Cambia cómo se enganchan. En el almidón el enlace es α y en la celulosa, β.
s: Tus enzimas encajan en el enlace α. En el β no encajan, así que la celulosa pasa entera: es la fibra.
s: La vaca tampoco puede sola: lo hacen los microbios que viven en su estómago.
clave: Un detalle de forma decide si una molécula es comida o pared.
caza: Grasas y membranas | Una grasa está hecha de ((glicerina y ácidos grasos)), unidos por un enlace [[peptídico => éster => El peptídico une aminoácidos.]]. Los ácidos grasos insaturados tienen [[solo enlaces simples => algún enlace doble => Ese doble enlace tuerce la cadena y por eso el aceite es líquido.]]. En un fosfolípido la cabeza ((es afín al agua)) y las colas, no. En la bicapa las colas miran [[hacia fuera => hacia dentro => Se esconden del agua que hay a los dos lados.]].

# proteinas
caso: Al freír un huevo, la clara pasa de líquida y transparente a blanca y sólida. Al enfriarse no vuelve a ser líquida.
r: ¿Qué ha cambiado en sus proteínas? | Su forma en el espacio | El orden de sus aminoácidos => La estructura primaria aguanta: el calor de la sartén no rompe los enlaces peptídicos. | Su composición química => Son las mismas moléculas, desplegadas y enredadas.
s: La proteína está plegada y se sujeta con uniones débiles, como los enlaces de hidrógeno.
s: El calor agita la molécula y suelta esas uniones: se despliega. Se ha desnaturalizado.
s: Las cadenas abiertas se enredan unas con otras, forman una red y la clara cuaja.
s: Los enlaces peptídicos siguen ahí: por eso el huevo cocinado alimenta igual.
clave: Desnaturalizar es perder la forma, y con ella la función. La cadena sigue entera.
vf: Los cuatro niveles
+ La estructura primaria es el orden de los aminoácidos => De ese orden depende cómo se pliega después.
- La hélice α es una estructura terciaria => Es secundaria, como la lámina β. La terciaria es el pliegue completo de la cadena.
- Todas las proteínas tienen estructura cuaternaria => Solo las que juntan varias cadenas, como la hemoglobina, que lleva cuatro.
+ Un solo aminoácido cambiado puede estropear una proteína => En la anemia falciforme cambia uno de la hemoglobina y el glóbulo rojo se deforma.

# enzimas
caso: Una enzima trabaja menos cuando se añade un fármaco. Si se echa mucho más sustrato, vuelve a trabajar a tope.
r: ¿Qué tipo de inhibidor es el fármaco? | Competitivo | No competitivo => Ese se une a otro sitio y cambia la forma de la enzima: añadir sustrato no lo arregla. | Irreversible => Entonces la enzima quedaría inutilizada y más sustrato no ayudaría.
s: La enzima tiene un hueco, el centro activo, donde encaja el sustrato.
s: Un inhibidor competitivo se parece al sustrato y ocupa ese hueco.
s: Los dos se disputan el sitio. Con mucho más sustrato, casi siempre llega él antes.
s: Por eso la velocidad máxima se recupera. Con uno no competitivo no se recuperaría.
clave: La prueba es añadir sustrato: si se arregla, competían por el mismo hueco.
caza: Una pieza que encaja | Una enzima ((baja la energía de activación)). Al acabar la reacción la enzima [[se ha gastado => queda como estaba => Puede repetir miles de veces por segundo.]]. Cada enzima actúa [[sobre cualquier sustrato => sobre un sustrato concreto => El centro activo solo admite una forma.]]. Si se calienta demasiado ((pierde su forma)) y deja de funcionar. Muchas vitaminas actúan como [[sustratos => cofactores o coenzimas => Ayudan a la enzima. Por eso hacen falta en cantidades pequeñas.]].

# celula
caso: Se marca con una sustancia radiactiva un aminoácido y se sigue por dentro de una célula del páncreas que fabrica una enzima digestiva.
r: ¿En qué orden aparece la marca? | Retículo rugoso, Golgi, vesícula | Golgi, retículo rugoso, vesícula => El Golgi recibe lo que ya ha fabricado el retículo. | Núcleo, Golgi, retículo rugoso => En el núcleo no se fabrican proteínas: de allí sale el mensaje.
s: Las proteínas se fabrican en los ribosomas. Las que van a salir de la célula, en los del retículo rugoso.
s: Del retículo pasan en vesículas al aparato de Golgi, que las termina, las clasifica y las empaqueta.
s: Del Golgi sale otra vesícula que se funde con la membrana y suelta la enzima fuera.
clave: Fabricar, retocar, enviar: retículo rugoso, Golgi, vesícula.
caza: Cada uno a lo suyo | El ADN de la célula está sobre todo en ((el núcleo)). La mayor parte del ATP se obtiene en [[los ribosomas => las mitocondrias => Los ribosomas fabrican proteínas, y gastan energía.]]. El retículo liso fabrica [[proteínas => lípidos => No tiene ribosomas pegados: por eso es liso.]]. La digestión dentro de la célula ocurre en ((los lisosomas)). Los ribosomas se montan en [[el Golgi => el nucléolo => Es la zona densa que se ve dentro del núcleo.]].

# tipos-celula
caso: Ves una célula al microscopio electrónico. Tiene pared, ribosomas y un ADN circular suelto en el citoplasma. No tiene núcleo ni mitocondrias.
r: ¿Qué es? | Una bacteria | Una célula vegetal => Tiene pared, pero también núcleo y mitocondrias. | Una célula animal => No tiene pared, y sí núcleo.
s: La pared no decide: la tienen las plantas, los hongos y las bacterias.
s: Sin núcleo: es procariota. El ADN está suelto, en el nucleoide.
s: Tampoco hay orgánulos con membrana. Los ribosomas no cuentan: no tienen membrana y están en todas las células.
clave: Lo primero que se mira es si hay núcleo. Después, la pared y los cloroplastos.
vf: Una bacteria que se quedó a vivir
+ Las mitocondrias tienen su propio ADN => Es circular, como el de las bacterias. Es una de las pruebas de la teoría endosimbiótica.
- Las células vegetales no tienen mitocondrias porque tienen cloroplastos => Tienen las dos cosas. El cloroplasto fabrica azúcar y la mitocondria lo quema.
- Con un microscopio óptico se ven los ribosomas => Son demasiado pequeños: hace falta el electrónico.
+ Un plásmido es un ADN pequeño aparte del principal => Las bacterias se los pasan unas a otras.

# membrana
caso: Dentro de una neurona hay poco sodio y fuera, mucho. Aun así, la célula sigue sacando sodio.
r: ¿Cómo lo consigue? | Con una bomba que gasta ATP | Por difusión simple => Los iones no cruzan la bicapa solos, y además irían hacia dentro. | Por difusión facilitada => También va de donde hay más a donde hay menos: el sodio entraría.
s: Compara: fuera hay más. Lo que ocurriría solo es que el sodio entrase.
s: La célula lo mueve en contra, de donde hay menos a donde hay más. Eso nunca sale gratis.
s: Es transporte activo: la bomba de sodio y potasio saca tres iones de sodio y mete dos de potasio por cada ATP.
clave: A favor, pasivo. En contra, activo y con ATP.
caza: Quién pasa | La membrana es una ((doble capa de fosfolípidos)) con proteínas que [[están fijas => se mueven por ella => Por eso se llama mosaico fluido.]]. El oxígeno la cruza por [[transporte activo => difusión simple => Es pequeño y apolar: se cuela entre los fosfolípidos sin gastar energía.]]. La glucosa entra por ((una proteína transportadora)). Cuando un glóbulo blanco engulle una bacteria hace una [[exocitosis => endocitosis => Exo es sacar; endo, meter.]].

# division
caso: Una célula humana tiene 46 cromosomas. Acaba de copiar su ADN y va a dividirse por mitosis.
r num: ¿Cuántas cromátidas hay en la metafase? | 92 | cromátidas
s: Al copiar el ADN en la fase S, cada cromosoma pasa a tener dos copias unidas: dos cromátidas.
s: El número de cromosomas no cambia. Se cuentan por centrómeros: siguen siendo 46.
s: Cromátidas: $46\cdot2=92$.
s: En la anafase se separan, y cada célula hija recibe 46.
clave: Para contar cromosomas, cuenta centrómeros. Para las cromátidas, mira si el ADN ya se copió.
caza: Repartir sin perder nada | El ADN se copia en ((la interfase)), antes de la mitosis. En la profase el ADN [[se desenrolla => se enrolla en cromosomas => Enrollado se puede repartir sin que se rompa.]]. En la metafase los cromosomas se colocan ((en el centro)). En la anafase se separan [[los cromosomas homólogos => las cromátidas => Los homólogos se separan en la meiosis I.]]. Al final hay dos células ((iguales entre sí)). Un tumor aparece cuando [[se paran las divisiones => fallan los puntos de control => La célula se divide aunque no deba.]].

# meiosis
caso: Un animal tiene 12 cromosomas en cada célula de su cuerpo. Una de sus células hace la meiosis.
r: ¿Cuántas células salen y con cuántos cromosomas? | Cuatro, con 6 | Dos, con 12 => Eso es la mitosis. | Cuatro, con 12 => Al unirse dos gametos saldría un hijo con 24.
s: 12 cromosomas son 6 parejas de homólogos: $2n=12$.
s: En la meiosis I se separan las parejas: dos células con 6 cromosomas, cada uno con dos cromátidas.
s: En la meiosis II se separan las cromátidas: cuatro células con 6 cromosomas de una sola cromátida.
s: Al unirse un óvulo y un espermatozoide, $6+6=12$: el número se mantiene.
clave: Primero se separan parejas y después, copias. La mitad se consigue en la primera.
vf: Por qué no eres igual que tu hermano
+ En la profase I los homólogos se cambian trozos => Es el entrecruzamiento: salen cromosomas con mezcla del padre y de la madre.
- El entrecruzamiento ocurre entre cromátidas hermanas => Ocurre entre cromátidas de cromosomas homólogos. Las hermanas son iguales: cambiarlas no serviría de nada.
+ El reparto de cada pareja de homólogos es al azar => En una persona da más de ocho millones de combinaciones, sin contar el entrecruzamiento.
- Las células de la piel se dividen por meiosis => La meiosis solo fabrica gametos.

# metabolismo
caso: Una molécula de glucosa entra en una célula y termina la glucólisis.
r: ¿Qué se ha obtenido y dónde? | 2 piruvatos, 2 ATP y 2 NADH, en el citosol | 2 piruvatos y 2 ATP, en la mitocondria => La glucólisis ocurre fuera de la mitocondria: por eso también la hacen las bacterias. | 6 $\mathrm{CO_2}$ y 32 ATP, en el citosol => Eso es la cuenta de la respiración entera.
s: La glucosa tiene 6 carbonos y se parte en dos piruvatos de 3.
s: Para empezar se gastan 2 ATP y después se forman 4: quedan 2.
s: Además se cargan 2 NADH con electrones.
s: Todo ocurre en el citosol y sin oxígeno.
clave: La mayor parte de la energía sigue dentro del piruvato. Aún falta la mitocondria.
caza: Energía en monedas pequeñas | La célula paga sus gastos con ((ATP)). Al gastarlo se convierte en [[NADH => ADP => Pierde un fosfato: de tres quedan dos.]]. Romper moléculas para sacar energía es [[anabolismo => catabolismo => El anabolismo construye, y gasta energía.]]. El ciclo de Krebs ocurre en ((la matriz de la mitocondria)) y suelta [[oxígeno => dióxido de carbono => Son los carbonos de la glucosa. Los echas al respirar.]]. Sus electrones se cargan en ((NADH y FADH₂)).

# respiracion
caso: En un esprint largo, tus músculos gastan más oxígeno del que llega. Siguen moviéndose, pero cada vez peor.
r: ¿De dónde sacan el ATP que les falta? | De la fermentación láctica | Del ciclo de Krebs => Necesita que la cadena respiratoria vacíe sus NADH, y eso requiere oxígeno. | De la fermentación alcohólica => Esa la hacen las levaduras, no tus músculos.
s: Sin oxígeno, la cadena respiratoria se para y los NADH se quedan cargados.
s: La glucólisis necesita NAD⁺ vacío. Si no se recupera, también se pararía.
s: El piruvato coge los electrones del NADH y se convierte en ácido láctico. El NAD⁺ queda libre.
s: Así la glucólisis sigue y da 2 ATP por glucosa, frente a los 30-32 de la respiración completa.
clave: Fermentar no da ATP por sí mismo: vacía el NADH para que la glucólisis no se pare.
caza: La central hidroeléctrica | La cadena respiratoria está en ((la membrana interna de la mitocondria)). Los electrones, al pasar, bombean [[oxígeno => protones => Se acumulan en el espacio entre las dos membranas.]] hacia fuera de la matriz. Al volver, los protones cruzan ((la ATP sintasa)), que fabrica ATP. Al final los electrones los recoge [[el dióxido de carbono => el oxígeno => Por eso necesitas respirar.]] y se forma ((agua)). La mayor parte del ATP de la respiración sale de [[la glucólisis => la cadena respiratoria => La glucólisis solo aporta 2.]].

# fotosintesis
caso: A una planta se le da agua con un oxígeno marcado ($\mathrm{H_2{}^{18}O}$) y dióxido de carbono normal.
r: ¿Dónde aparece el oxígeno marcado? | En el oxígeno que suelta | En la glucosa => El oxígeno de la glucosa viene del dióxido de carbono. | En los dos sitios por igual => El experimento muestra que cada uno viene de un lado.
s: En la fase luminosa la luz rompe moléculas de agua: es la fotólisis.
s: Del agua salen electrones, protones y oxígeno. El oxígeno se va como gas.
s: La glucosa se fabrica después, en el ciclo de Calvin, con el carbono y el oxígeno del $\mathrm{CO_2}$.
s: Por tanto la marca del agua acaba en el gas.
clave: El oxígeno que respiras fue agua, no dióxido de carbono.
vf: Luz y azúcar
+ La fase luminosa ocurre en los tilacoides => Ahí está la clorofila.
- El ciclo de Calvin ocurre solo de noche => No usa la luz directamente, pero necesita el ATP y el NADPH que se fabrican con ella: ocurre de día.
- La fase luminosa fabrica glucosa => Fabrica ATP y NADPH. La glucosa llega en el ciclo de Calvin.
+ La RuBisCO une el $\mathrm{CO_2}$ a otra molécula => Es la que mete el carbono del aire en la materia viva.

# genetica-molecular
gen: chargaff
caso: Una hebra de ADN tiene la secuencia 5′-ATGCCA-3′.
r: ¿Cuál es la hebra que tiene enfrente? | 3′-TACGGT-5′ | 5′-TACGGT-3′ => Las bases son correctas, pero las dos hebras van en sentidos opuestos. | 3′-UACGGU-5′ => El uracilo es del ARN. En el ADN, frente a la A va la T.
s: Empareja letra a letra: A con T, C con G.
s: ATGCCA queda TACGGT.
s: Las hebras son antiparalelas: si una empieza en 5′, la de enfrente empieza en 3′.
clave: Escribe siempre los extremos. Sin 5′ y 3′ la respuesta queda a medias.
caza: Copiar el ADN | La helicasa ((abre las dos hebras)). La ADN polimerasa añade nucleótidos en sentido [[3′ → 5′ => 5′ → 3′ => Solo sabe pegar por el extremo 3′ de la hebra nueva.]]. Para empezar necesita ((un cebador)). Una de las hebras se copia a trozos, llamados fragmentos de ((Okazaki)), y los une [[la helicasa => la ligasa => La helicasa abre; la ligasa pega.]]. Cada molécula hija tiene [[dos hebras nuevas => una hebra vieja y una nueva => Por eso se dice que la copia es semiconservativa.]].

# expresion
caso: La hebra molde de un gen es 3′-TACGGCATT-5′. En el código, AUG es metionina, CCG es prolina y UAA es fin.
r: ¿Qué se fabrica? | Metionina y prolina | Metionina, prolina y un tercer aminoácido => UAA no pone ningún aminoácido: indica que se acabe. | Solo metionina => Falta leer el segundo codón.
s: Transcribe: frente a cada letra del ADN, la suya de ARN. T con A, A con U, C con G. Sale 5′-AUGCCGUAA-3′.
s: Parte el ARN en grupos de tres: AUG, CCG, UAA.
s: Lee cada codón: metionina, prolina y fin.
clave: Primero transcribir y después leer de tres en tres, sin saltarte ninguna letra.
caza: Del gen a la proteína | Copiar un gen a ARN se llama ((transcripción)) y la hace [[la ADN polimerasa => la ARN polimerasa => La ADN polimerasa copia ADN.]]. En las células con núcleo hay que quitar [[los exones => los intrones => Los exones son los que se quedan.]] del ARN. La traducción ocurre en ((los ribosomas)). Cada codón tiene [[dos => tres => Con dos solo habría 16 combinaciones, y hay 20 aminoácidos.]] nucleótidos, y encaja con el anticodón ((del ARN transferente)).

# codigo-genetico
gen: codones
caso: En un gen, un codón GAA cambia a GAG. Los dos significan ácido glutámico.
r: ¿Qué le pasa a la proteína? | Nada: queda igual | Se acorta => Eso ocurriría si el nuevo codón fuera de fin. | Cambia un aminoácido => El codón es distinto, pero pide el mismo.
s: La mutación existe: el ADN ha cambiado en una letra.
s: Varios codones pueden pedir el mismo aminoácido: el código es degenerado.
s: La proteína sale idéntica. Es una mutación silenciosa.
clave: Mutación en el ADN no siempre es cambio en la proteína.
vf: El código y sus interruptores
+ El código genético es casi el mismo en todos los seres vivos => Por eso una bacteria puede leer un gen humano.
- Un codón puede significar dos aminoácidos distintos => Cada codón significa uno solo. Lo que sí pasa es que un aminoácido tenga varios codones.
- En el operón *lac*, los genes se encienden cuando no hay lactosa => Se encienden cuando la hay: la lactosa quita el represor que los tapaba.

# mutaciones-evolucion
caso: Una frase de tres letras por palabra: LOS DOS VEN SOL. Se borra la primera O y se vuelve a leer de tres en tres.
r: ¿A qué se parece este fallo? | A quitar un nucleótido en un gen | A cambiar un nucleótido por otro => Cambiaría una sola palabra y las demás seguirían igual. | A repetir un cromosoma => Eso no cambia el texto, sino el número de copias.
s: Quita la O y lee: LSD OSV ENS OL. A partir de ahí no se entiende nada.
s: En un gen se lee de tres en tres. Si falta una letra, todos los codones siguientes cambian.
s: Por eso quitar o añadir un nucleótido suele ser peor que cambiarlo.
s: Si se quita un triplete entero, en cambio, solo falta un aminoácido.
clave: Lo grave no es la letra que falta, sino que se mueve la pauta de lectura.
caza: Errores de tres tamaños | Una mutación génica cambia ((uno o pocos nucleótidos)). Si un trozo de cromosoma se repite es una [[inversión => duplicación => En la inversión el trozo se da la vuelta.]]. Tener tres cromosomas 21 es una mutación [[cromosómica => genómica => Cambia el número de cromosomas, no su estructura.]]. La luz ultravioleta es ((un mutágeno)). Una mutación en una célula de la piel [[la heredan los hijos => no la heredan los hijos => Solo pasan las que están en los gametos.]].

# evolucion
caso: Un antibiótico mata al 99,9 % de las bacterias de una herida. Dejas el tratamiento a medias y la infección vuelve. Ahora ese antibiótico ya no funciona.
r: ¿Qué ha pasado? | Las pocas resistentes se han multiplicado | El antibiótico ha hecho resistentes a las bacterias => Ya había alguna resistente por una mutación al azar. El antibiótico eligió, no creó. | Las bacterias se han acostumbrado => Una bacteria no aprende: o tiene el gen de resistencia o muere.
s: Entre millones de bacterias, alguna ya llevaba por azar una mutación que la protege.
s: El antibiótico mata a las demás. La resistente sobrevive y se queda sin competencia.
s: Se divide y sus hijas heredan la resistencia. En poco tiempo son casi todas.
s: Es selección natural, vista en días.
clave: Primero la variación, al azar. Después la selección. Nunca al revés.
vf: Genomas
- Tus neuronas y tus células de la piel tienen genes distintos => Tienen el mismo ADN. Cambia qué genes están encendidos.
+ El ADN de las células con núcleo está enrollado en histonas => Así caben unos dos metros de ADN en un núcleo diminuto.
- Evolucionar es cambiar durante la vida de un individuo => Cambian las poblaciones, de generación en generación.

# herencia
caso: Una planta de guisantes amarillos se cruza con una de guisantes verdes. Nacen 52 amarillas y 48 verdes. El amarillo domina.
r: ¿Cuál es el genotipo de la planta amarilla? | Aa | AA => Todas las hijas habrían salido amarillas. | aa => Entonces sería verde.
s: La verde muestra el rasgo recesivo: solo puede ser aa. Aporta siempre una a.
s: Las hijas verdes son aa: una a les viene de la planta amarilla.
s: Así que la amarilla lleva una a, y es Aa.
s: El cruce Aa × aa da mitad Aa y mitad aa. Concuerda con 52 y 48.
clave: Cruzar con el recesivo descubre el genotipo: es el cruzamiento prueba.
caza: Las leyes de Mendel | El genotipo son ((los alelos que tienes)) y el fenotipo, ((lo que se ve)). Al cruzar dos razas puras distintas, los hijos son [[mitad y mitad => todos iguales => Es la primera ley, la de la uniformidad.]]. Si se cruzan entre sí dos Aa, la proporción de fenotipos es [[1 : 1 => 3 : 1 => Un cuarto sale aa, y los otros tres cuartos muestran el dominante.]]. Dos padres con el rasgo recesivo tienen hijos [[con cualquier rasgo => todos recesivos => Los dos son aa: no tienen otra cosa que dar.]].

# herencia-especial
gen: mendel-dos
caso: Una madre es del grupo A y un padre, del grupo B. Su primer hijo es del grupo O.
r: ¿De qué grupos pueden ser sus próximos hijos? | De A, de B, de AB o de O | Solo de A, de B o de O => También pueden recibir el alelo A de uno y el B del otro. | Solo de O => Ese es uno de los cuatro casos posibles.
s: El grupo O es recesivo: el hijo es *ii*, y recibió una *i* de cada uno.
s: Entonces la madre es $I^Ai$ y el padre, $I^Bi$.
s: Combina: $I^AI^B$ (AB), $I^Ai$ (A), $I^Bi$ (B) e $ii$ (O). Un cuarto cada uno.
s: A y B aparecen a la vez en el grupo AB porque son codominantes.
clave: Un hijo O descubre que los dos padres llevan una *i* escondida.
vf: Cuando ninguno manda
+ En la herencia intermedia, una flor roja y una blanca dan flores rosas => El heterocigoto muestra una mezcla.
- En la codominancia el heterocigoto muestra un rasgo intermedio => Muestra los dos rasgos a la vez, sin mezclarse. Es el caso del grupo AB.
- La tercera ley se cumple siempre => Falla cuando los dos genes están cerca en el mismo cromosoma: se heredan juntos.

# ligada-sexo
caso: Una mujer ve bien, pero su padre es daltónico. Tiene hijos con un hombre que ve bien.
r: ¿Qué parte de sus hijos varones será daltónica? | La mitad | Ninguno => La madre lleva el alelo aunque no se le note. | Todos => Solo si ella tuviera el alelo en sus dos cromosomas X.
s: El padre de la mujer es $X^dY$ y a sus hijas les da siempre su X. Ella es $X^DX^d$: portadora.
s: Un hijo varón recibe la Y de su padre y la X de su madre.
s: La mitad de las veces le toca $X^D$ y ve bien. La otra mitad, $X^d$, y es daltónico.
s: Las hijas reciben del padre una $X^D$: ninguna será daltónica, aunque la mitad serán portadoras.
clave: Un varón tiene un solo X: lo que lleve ese X se nota.
caza: Leer un árbol | Si dos padres sanos tienen un hijo enfermo, el rasgo es [[dominante => recesivo => Los padres lo llevan escondido.]]. Si dos padres enfermos tienen un hijo sano, el rasgo es ((dominante)). La hemofilia está en ((el cromosoma X)). Un hombre hemofílico la transmite a [[sus hijos varones => sus hijas => A los varones les da la Y.]]. Si una hija tiene un rasgo recesivo y su padre está sano, el gen [[está en el X => es autosómico => Si estuviera en el X, el padre tendría que mostrarlo.]].

# microbiologia
caso: Un virus infecta una bacteria. Durante semanas la bacteria vive y se divide con normalidad. Un día, tras darle luz ultravioleta, revienta y salen cientos de virus.
r: ¿Qué estaba haciendo el virus al principio? | Un ciclo lisogénico | Un ciclo lítico => En el ciclo lítico la bacteria revienta en minutos. | Reproducirse fuera de la bacteria => Un virus no hace nada fuera de una célula.
s: El virus entró y metió su ADN en el cromosoma de la bacteria. No fabricó copias.
s: Cada vez que la bacteria se dividía, copiaba también el ADN del virus.
s: La luz ultravioleta dañó la célula y el virus se despertó: pasó al ciclo lítico.
s: Fabricó sus piezas, las montó y rompió la bacteria para salir.
clave: Lisogénico es esconderse. Lítico, reventar. Se puede pasar de uno a otro.
caza: Vivos o no | Un virus tiene ((material genético y una cápsida)). Se reproduce [[por bipartición => dentro de una célula => No tiene ribosomas: usa los de la célula.]]. Un virus que infecta bacterias es un ((bacteriófago)). El VIH guarda su información en [[ADN => ARN => Es un retrovirus.]] y la pasa a ADN con ((la transcriptasa inversa)). Un antibiótico [[cura => no sirve contra => Los antibióticos atacan piezas de las bacterias que un virus no tiene.]] una gripe.

# bacterias
gen: bacterias-crecen
caso: Una bacteria inofensiva está en un tubo con restos de bacterias muertas que causan neumonía. Al día siguiente, ella y sus hijas causan neumonía.
r: ¿Cómo ha conseguido los genes? | Por transformación | Por conjugación => Para eso hacen falta dos bacterias vivas unidas por un puente. | Por transducción => Ahí el ADN lo lleva un virus de una a otra.
s: Las otras bacterias estaban muertas: no pudo haber contacto entre dos vivas.
s: Tampoco hay ningún virus en el tubo.
s: Queda una posibilidad: ha recogido ADN suelto del medio. Es la transformación.
s: Así se empezó a ver, en 1928, que los genes están en una molécula que puede pasar de una a otra.
clave: Mira quién trae el ADN: el medio, otra bacteria o un virus.
vf: Trabajan para nosotros
+ El yogur se hace con bacterias que fermentan la lactosa => El ácido láctico cuaja la leche.
- La bipartición mezcla genes de dos bacterias => Una bacteria se copia y se parte en dos iguales. La mezcla llega por conjugación, transformación o transducción.
+ Algunas bacterias limpian vertidos de petróleo => Se alimentan de él. Es la biorremediación.

# biotecnologia
caso: En una PCR hay una sola molécula de ADN al empezar. La máquina hace 10 ciclos.
r num: ¿Cuántas moléculas hay al final? | 1024 | moléculas
s: En cada ciclo se calienta para separar las hebras, se enfría para que se peguen los cebadores y la polimerasa Taq copia cada una.
s: Cada molécula da dos: el número se duplica en cada ciclo.
s: Tras 10 ciclos: $2^{10}=1024$.
s: Con 30 ciclos serían más de mil millones.
clave: La polimerasa Taq viene de una bacteria de aguas termales: aguanta el calor de cada ciclo.
caza: Fabricar insulina | El gen humano se corta con ((una enzima de restricción)). Se pega a un plásmido con [[la helicasa => la ligasa => La helicasa separa hebras; la ligasa une fragmentos.]]. Ese plásmido se llama ADN ((recombinante)). La bacteria que lo recibe fabrica insulina ((humana)). Un organismo con un gen de otra especie es [[un clon => transgénico => Un clon es una copia genética de otro individuo.]]. CRISPR sirve para [[copiar ADN millones de veces => cortar el ADN en un sitio elegido => Copiar es la PCR.]].

# inmunologia
caso: Te clavas una astilla. En una hora el dedo está rojo, caliente e hinchado.
r: ¿Qué está pasando? | Una inflamación: llegan fagocitos | La respuesta de los anticuerpos => Tarda días en fabricarlos la primera vez. | La memoria inmunitaria => Actúa contra algo que ya habías tenido, y no se nota así.
s: Las células dañadas sueltan señales, como la histamina.
s: Los vasos se ensanchan: llega más sangre, y por eso el dedo está rojo y caliente.
s: Los vasos dejan salir líquido y glóbulos blancos: se hincha.
s: Los fagocitos engullen lo que haya entrado. Es defensa innata: rápida e igual para cualquier intruso.
clave: Rápida y sin distinguir, innata. Lenta y a medida, adaptativa.
caza: Dar la alarma | La piel y las mucosas son ((la primera barrera)). Un macrófago engulle al intruso y enseña ((un trozo suyo, el antígeno)). Quien lo reconoce y da la alarma es [[el glóbulo rojo => el linfocito T colaborador => Activa a los linfocitos B y a los T citotóxicos.]]. El interferón avisa a las células vecinas de que hay [[un hongo => un virus => Las células infectadas lo sueltan y las vecinas se protegen.]]. En el periodo de incubación el enfermo [[tiene más fiebre => aún no tiene síntomas => El microbio se está multiplicando sin que se note.]].

# anticuerpos
caso: Un virus ya está dentro de las células de tu garganta. Los anticuerpos circulan por la sangre.
r: ¿Quién acaba con las células infectadas? | Los linfocitos T citotóxicos | Los anticuerpos => No entran en las células: actúan contra lo que está fuera. | Las células plasmáticas => Fabrican anticuerpos.
s: Los anticuerpos se pegan a los virus que están fuera, en la sangre y las mucosas.
s: Una célula infectada enseña en su superficie trozos del virus.
s: El linfocito T citotóxico los reconoce, se acopla y destruye la célula entera, con los virus dentro.
s: Es la respuesta celular. La de los anticuerpos se llama humoral.
clave: Fuera de las células, anticuerpos. Dentro, linfocitos T.
vf: Un anticuerpo de cerca
+ Cada anticuerpo encaja con un antígeno concreto => Lo hace por las puntas de la Y, su zona variable.
- Los anticuerpos matan a las bacterias engulléndolas => Las marcan y las agrupan. Quienes engullen son los fagocitos.
- Los anticuerpos los fabrican los linfocitos T => Los fabrican los linfocitos B, convertidos en células plasmáticas.
+ Los anticuerpos son proteínas => Se llaman también inmunoglobulinas.

# vacunas
caso: A una persona la muerde una serpiente venenosa. En el hospital le ponen suero, no una vacuna.
r: ¿Por qué? | Necesita anticuerpos ya hechos | Porque las vacunas no sirven contra sustancias => Sí las hay contra toxinas, como la del tétanos. El problema es el tiempo. | Porque el suero dura más => Al contrario: se gasta en unas semanas y no deja memoria.
s: Una vacuna enseña al cuerpo a fabricar anticuerpos, y eso tarda días o semanas.
s: El veneno actúa en horas: no hay tiempo.
s: El suero lleva los anticuerpos ya fabricados. Actúan al momento.
s: No los ha hecho su cuerpo: es inmunidad pasiva, y dura poco.
clave: Vacuna, para prevenir. Suero, para curar deprisa.
caza: Cuando la defensa falla | Tras una infección quedan ((células de memoria)). La segunda vez la respuesta es [[más lenta => más rápida y más fuerte => Esas células ya conocen al intruso.]]. Una alergia es una defensa exagerada contra ((algo inofensivo)). En una enfermedad autoinmune el cuerpo ataca [[a los virus => a sus propias células => Las confunde con extrañas.]]. El VIH destruye [[los glóbulos rojos => los linfocitos T colaboradores => Sin ellos nadie da la alarma.]]. Un trasplante se rechaza porque ((sus células se reconocen como ajenas)).
`);
