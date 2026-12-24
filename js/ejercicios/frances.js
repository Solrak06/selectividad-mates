/* Ejercicios de Francés. El formato, en js/ejercicios.js. */
EJER('frances', String.raw`
# lecture
caso: Texte : « Les jeunes sortent moins qu'avant. Pourtant, ils voient plus souvent leurs amis en ligne. » Affirmation : *Les jeunes ne voient plus leurs amis.*
r: Vrai ou faux ? | Faux : « ils voient plus souvent leurs amis en ligne » | Vrai : « Les jeunes sortent moins qu'avant » => Salir menos no es dejar de verse. | Faux : « Les jeunes sortent moins qu'avant » => Es falsa, pero esa frase no lo demuestra.
s: *Ne… plus* quiere decir ya no.
s: Busca *voient* y *amis* en el texto: segunda frase.
s: *Pourtant* avisa de un giro: dice lo contrario de lo que esperabas.
s: Copia solo la parte que lo prueba, entre comillas.
clave: Detrás de *pourtant* suele estar la respuesta.
vf: Répondre
+ Conviene leer las preguntas antes que el texto => Así sabes qué buscas.
- «Car» anuncia una consecuencia => Anuncia una causa: porque.
- «Justifiez» pide tu opinión => Pide la frase del texto que lo demuestra.

# mots-pieges
caso: *J'attends le bus.*
r: ¿Qué hace esta persona? | Espera el autobús | Atiende al autobús => Atender es *s'occuper de*. | Oye el autobús => Oír es *entendre*.
s: *Attendre* es esperar.
s: *Entendre* es oír.
s: Se parecen a atender y entender, y no son lo mismo.
s: Otros: *salir* es ensuciar; *subir*, sufrir.
clave: Si una palabra se parece mucho al español y la frase queda rara, desconfía.
caza: Non, rien, jamais | Je [[veux pas => ne veux pas => Por escrito hacen falta los dos trozos.]] de café. Il ((ne mange rien)). Elle ne vient [[pas jamais => jamais => *Jamais* ocupa el sitio de *pas*.]]. *Je ne fume plus* quiere decir ((ya no fumo)). Il n'y a [[pas personne => personne => *Personne* tampoco lleva *pas*.]] ici.

# verbes
caso: *Il pleuvait quand nous ___ (arriver).* Habla un grupo de chicas.
r hueco: Il pleuvait quand nous [sommes arrivées].
s: *Il pleuvait*: la escena, imparfait. Llegar es el golpe: passé composé.
s: *Arriver* lleva *être*: *sommes*.
s: Con *être* el participio concuerda con el sujeto: ellas, *arrivées*.
s: Si hubiera un chico en el grupo, *arrivés*.
clave: ¿Escena o golpe? ¿Avoir o être? ¿Con quién concuerda? Tres preguntas, en ese orden.
caza: Un week-end | Samedi, je [[suis mangé => ai mangé => *Manger* lleva *avoir*.]] chez Léa. Elle ((est venue)) me chercher. Nous [[avons allés => sommes allés => *Aller* lleva *être*.]] au cinéma. Il ((faisait)) froid. Les photos que j'ai [[pris => prises => El complemento, *les photos*, va delante: concuerda.]] sont belles.

# futur-condition
caso: *Si j'avais le temps, je ___ (apprendre) le chinois.*
r hueco: Si j'avais le temps, j'[apprendrais] le chinois.
s: *Avais* es imparfait: es algo irreal ahora.
s: La otra parte va en conditionnel.
s: Infinitivo sin la -e, *apprendr-*, y las terminaciones del imparfait: *-ais*.
s: *Si j'aurais* es el error más conocido del francés.
clave: Detrás de *si*, nunca condicional ni futuro.
caza: Si, que et demain | S'il [[pleuvra => pleut => Detrás de *si*, presente.]], nous resterons ici. Il faut que tu [[fais => fasses => *Il faut que* pide subjonctif.]] tes devoirs. Je pense qu'il ((est)) malade. Demain, je [[serai aller => serai => Futuro de *être* y ya está.]] à Lyon. Je veux que tu ((viennes)).

# pronoms-ecrit
caso: Une: *C'est un film. On parle beaucoup de ce film.*
r hueco: C'est un film [dont] on parle beaucoup.
s: El verbo es *parler de*: hay un *de* escondido.
s: *Dont* lleva ese *de* dentro.
s: *Que on parle* sería un error: *parler* no va sin *de*.
s: Otros con *de*: *avoir besoin de*, *se souvenir de*.
clave: Si el verbo pide *de*, el relativo es *dont*.
caza: Petits mots | La fille [[que => qui => Es el sujeto: detrás va el verbo.]] chante est ma sœur. Le livre ((que)) je lis est long. Tu vas à Paris ? Oui, j'[[en => y => Es un lugar al que voy.]] vais. Tu veux du pain ? Oui, j'((en)) veux. Je [[lui le => le lui => Con él o ella, primero *le*.]] donne.

# passif-discours
caso: Pasa a pasiva: *Le maire a inauguré la bibliothèque.*
r hueco: La bibliothèque [a été inaugurée] par le maire.
s: El objeto pasa delante: *la bibliothèque*.
s: El verbo está en passé composé: *être* también, *a été*.
s: El participio concuerda con el nuevo sujeto, femenino: *inaugurée*.
s: Quien lo hace va con *par*.
clave: *Être* copia el tiempo y el participio copia el género.
caza: On et rien | *On m'a volé mon sac* se traduce por ((me han robado el bolso)). *On* lleva el verbo en [[plural => tercera del singular => *On parle*.]]. Personne [[n'est pas => n'est => *Personne* ya niega.]] venu. Le pont ((sera construit)) l'an prochain. Je n'ai [[vu personne pas => vu personne => *Personne* va detrás del participio.]].

# discours-indirect
caso: Il a demandé : « Est-ce que tu viendras demain ? »
r hueco: Il m'a demandé [si je viendrais] le lendemain.
s: *Est-ce que* desaparece y entra *si*.
s: *Tu* eras tú: *je*.
s: El futuro, contado en pasado, pasa a conditionnel: *viendrais*.
s: *Demain* pasa a *le lendemain*.
clave: *Si* aquí es «si» de pregunta, y sí admite condicional.
caza: Raconter | Il a dit qu'il [[est => était => Un paso atrás.]] fatigué. Elle a dit qu'elle ((avait perdu)) ses clés. Il demande [[qu'est-ce que => ce que => En indirecto se pierde la pregunta.]] tu fais. Elle veut savoir [[où habites-tu => où tu habites => Se deshace la inversión.]]. Il a dit que tout ((irait)) bien.

# relier
caso: Llegaste a tiempo porque una amiga te llevó en coche.
r hueco: Je suis arrivé à l'heure [grâce à] mon amie.
s: El resultado es bueno: *grâce à*.
s: Si fuera malo: *à cause de la pluie*.
s: Los dos van con un nombre, no con un verbo.
s: Con verbo: *parce qu'elle m'a emmené*.
clave: Gracias a, *grâce à*. Por culpa de, *à cause de*.
caza: Cause ou conséquence | [[Parce que => Comme => Al principio de la frase se usa *comme*.]] il pleuvait, nous sommes rentrés. Il est malade, ((donc)) il ne vient pas. Je reste [[à cause que => parce que => *À cause que* no existe.]] je suis fatigué. Il a plu ; ((c'est pourquoi)) la route est fermée.

# but-opposition
caso: *Je te le répète pour que tu le ___ (savoir).*
r hueco: Je te le répète pour que tu le [saches].
s: *Pour que* pide subjonctif.
s: Hay dos sujetos: yo repito, tú sabes. Por eso no vale *pour savoir*.
s: Subjonctif de *savoir*: *que tu saches*.
clave: Mismo sujeto, *pour* e infinitivo. Distinto, *pour que* y subjonctif.
caza: Malgré tout | ((Bien qu'))il soit tard, il travaille. Bien qu'il [[pleut => pleuve => *Bien que* pide subjonctif.]], je sors. Même s'il ((pleut)), je sors. Malgré [[il pleut => la pluie => *Malgré* va con nombre.]], je sors. Il apprend le français [[en écoute => en écoutant => Gérondif: *en* y -ant.]] des chansons.

# accords
caso: *Elle porte une ___ (vieux) robe et des chaussures ___ (blanc).*
r: ¿Cuál es la pareja correcta? | vieille / blanches | vieux / blancs => *Robe* y *chaussures* son femeninos. | vieille / blanchs => El femenino de *blanc* es *blanche*.
s: *Vieux* va delante del nombre: *une vieille robe*.
s: Los colores, detrás: *des chaussures blanches*.
s: *Blanc* no añade solo una -e: *blanche*.
s: Otros: *beau, belle; heureux, heureuse; actif, active*.
clave: Dos cosas por adjetivo: dónde va y cómo cambia.
caza: Du pain | Je mange [[du => de la => *Salade* es femenino.]] salade. Il n'y a pas [[du => de => Tras una negación, *de*.]] lait. ((C'est)) une bonne idée. [[C'est => Il est => Con la profesión sola se usa *il est*.]] médecin. ((Mon)) amie Julie arrive ce soir. ((Cet)) homme est mon voisin.

# comparer-situer
caso: Sigues estudiando francés. Empezaste hace tres años.
r hueco: J'étudie le français [depuis] trois ans.
s: Sigue: *depuis*, con el verbo en presente.
s: *Pendant trois ans* querría decir que ya se acabó.
s: *Il y a trois ans* dice cuándo empezó: *J'ai commencé il y a trois ans*.
s: *Dans trois ans* mira al futuro.
clave: Si sigue, presente y *depuis*.
caza: Où et comment | J'habite [[à => en => Los países femeninos van con *en*.]] France. Il va ((au)) Maroc. Elle travaille ((à)) Paris. Ce vin est [[plus bon => meilleur => *Bon* cambia: *meilleur*.]] que l'autre. Elle chante [[meilleur => mieux => Con un verbo se usa *mieux*.]] que moi. Il est ((aussi grand que)) son père.

# lexique
caso: *Je l'ai attendu une heure : il m'a posé un lapin.*
r: ¿Qué pasó? | No se presentó | Le regaló un conejo => Es una frase hecha, no se traduce palabra por palabra. | Llegó con una mascota => No hay ningún animal.
s: Palabra a palabra: me puso un conejo.
s: Quiere decir dejar plantado.
s: La primera parte te da la pista: lo esperé una hora.
s: Otras: *avoir le cafard*, estar triste; *coûter les yeux de la tête*, costar un ojo de la cara.
clave: Si la traducción literal es absurda, es una expresión. Mira lo que hay alrededor.
caza: Familles | Le nom de *beau* est ((la beauté)). Le contraire de *possible* est ((impossible)). Le contraire d'*heureux* est [[inheureux => malheureux => Lleva *mal-*.]]. Le nom de *partir* est [[le partage => le départ => *Partage* viene de repartir.]]. Les noms en -tion sont [[masculins => féminins => *La nation, la solution*.]].

# grands-themes
caso: *J'ai passé mon permis, mais je l'ai raté.*
r: ¿Qué quiere decir? | Hizo el examen y suspendió | Aprobó y perdió el carné => *Passer* es presentarse, no aprobar. | No fue al examen => Se presentó.
s: *Passer un examen* es hacerlo.
s: *Réussir* es aprobar. *Rater* o *échouer à* es suspender.
s: Es de los falsos amigos que más fallan.
clave: *Passer* no dice cómo te fue.
caza: Planète, écrans, travail | El calentamiento global es ((le réchauffement climatique)). Separar la basura es [[jeter => trier => *Jeter* es tirar.]] les déchets. Descargar es ((télécharger)). Unas prácticas son [[une pratique => un stage => *Stage* es masculino.]]. J'ai mal [[à le => au => *À* y *le* se juntan.]] dos. Una receta médica es ((une ordonnance)).

# rediger
caso: Te piden 120 palabras sobre si el móvil debe estar prohibido en el instituto. Escribes: *«Je suis contre parce que je suis contre.»*
r: ¿Qué falta? | Una razón y un ejemplo | Más conectores => Un conector no crea una razón. | La opinión contraria => Puede ayudar, pero antes va la tuya.
s: Idea: *Je suis contre l'interdiction.*
s: Razón: *parce que le portable peut aider à apprendre.*
s: Ejemplo: *Par exemple, nous l'utilisons comme dictionnaire en cours.*
s: Repite el esquema con un segundo argumento y cierra.
clave: Idea, razón, ejemplo. Dos veces.
caza: Un plan | D'une part va con ((d'autre part)). La conclusion commence par [[d'abord => en conclusion => *D'abord* abre.]]. En 120 mots, le développement occupe [[la même place que => plus de place que => Unas ochenta de las 120.]] l'introduction. *À mon avis* sirve para ((dar tu opinión)).

# relecture
caso: Relis : *«Les filles est arrivé hier et ils sont contents.»*
r: ¿Cuál es la versión corregida? | Les filles sont arrivées hier et elles sont contentes | Les filles est arrivées hier et ils sont contentes => *Est* es singular, y *ils* es masculino. | Les filles ont arrivé hier et elles sont contentes => *Arriver* lleva *être*.
s: Verbo: plural, *sont*.
s: Con *être*: participio femenino plural, *arrivées*.
s: Pronombre: *elles*. Adjetivo: *contentes*.
s: Un solo error de género arrastra tres más.
clave: Repasa con lupa: sujeto y verbo, participio, pronombre, adjetivo.
caza: Lettre formelle | [[Salut => Madame, Monsieur, => *Salut* es para amigos.]] je vous écris pour un stage. Je [[veux => voudrais => Más educado.]] des informations. ((Pourriez-vous)) me répondre ((avant lundi)) ? Veuillez agréer [[bisous => mes salutations distinguées => *Bisous* es muy familiar.]].
`);
