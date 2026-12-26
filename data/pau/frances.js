/* Francés: exámenes de la PAU de Madrid. Las preguntas son las oficiales; del texto, que es de una revista, van solo unas frases y el enlace al examen. Las soluciones son propias (formato en la cabecera de js/pau.js). */
PAU.examen('frances', '26o', 2026, 'Ordinaria', 'https://www.ucm.es/file/franc%C3%89s-lea-14', String.raw`
# 1 | 1,5 | Lire | Vrai ou faux : la tour Saint-Jacques
| **Quelle est l'histoire de la tour Saint-Jacques à Paris ?**
| […] La tour Saint-Jacques est l'unique vestige de l'église Saint-Jacques-de-la-Boucherie, un édifice dont l'existence est attestée dès le XIIe siècle. […] En 1509, la construction du clocher gothique débute dans le style flamboyant et s'achève en 1523. Mais à la Révolution française, Saint-Jacques-de-la-Boucherie est transformée en bien national. […]
| *(D'après la rédaction de Caminteresse.fr, septembre 2025. Fragmento.)*
[pdf Lire le texte complet dans l'examen officiel]
Dites si c'est vrai ou faux, d'après le texte, et recopiez la phrase (ou la partie de la phrase) qui justifie votre réponse :
a) (0,5 puntos) Au XIIe siècle, la tour Saint-Jacques faisait partie de l'église Saint-Jacques-de-la-Boucherie.
b) (0,5 puntos) La construction du clocher de la tour Saint-Jacques a pris fin au XVIIe siècle.
c) (0,5 puntos) Après la Révolution, la tour et son entourage sont devenus des biens appartenant à la nation.
~ Trouver la réponse dans le texte | lecture mots-pieges
%s hoja La tour est {a:l'unique vestige de l'église}, un édifice attesté {x:dès le XIIe siècle}. La construction du clocher débute en 1509 et {b:s'achève en 1523}. À la Révolution, elle est transformée {c:en bien national}. | m a verde ce qui reste & m x azul la date :: a) Vrai | m b rojo a pris fin = s'achève :: b) Faux: 1523 es el siglo XVI | m c verde à la nation :: c) Vrai
> Cada afirmación cambia las palabras del texto. Busca la **fecha** o el **nombre propio**: eso no lo pueden cambiar.
## a)
- *Vestige* es lo que queda de algo. La torre es lo único que queda de la iglesia, documentada desde el siglo XII. ^1
- **Vrai.** *«La tour Saint-Jacques est l'unique vestige de l'église Saint-Jacques-de-la-Boucherie, un édifice dont l'existence est attestée dès le XIIe siècle.»*
+ 0.5 | Vrai, con la frase que empieza por «La tour Saint-Jacques est l'unique vestige» | vrai, unique vestige
## b)
- *A pris fin* y *s'achève* dicen lo mismo: terminó. ¿Cuándo? En **1523**, que es el siglo **XVI**. ^2
- **Faux.** *«En 1509, la construction du clocher gothique débute dans le style flamboyant et s'achève en 1523.»*
+ 0.5 | Faux, con la frase «… et s'achève en 1523» | faux, 1523
## c)
- *Bien national* es *un bien appartenant à la nation*. ^3
- **Vrai.** *«Mais à la Révolution française, Saint-Jacques-de-la-Boucherie est transformée en bien national.»*
+ 0.5 | Vrai, con la frase «… est transformée en bien national» | vrai, bien national
! Contar mal los siglos: 1523 es el **XVIe**. Suma uno a las dos primeras cifras.
! Contestar sin copiar la frase. Sin justificación, el apartado vale **cero**.

# 2 | 1,5 | Lire | Questions à choix multiple
[pdf Lire le texte complet dans l'examen officiel]
À partir du texte proposé, sélectionnez pour chacune des trois questions la réponse correcte :
1. Quelle est l'origine du nom de l'église Saint-Jacques-de-la-Boucherie ?
2. Pourquoi le clocher de la tour Saint-Jacques a-t-il échappé à la destruction pendant la Révolution française ?
3. Que découvre Pascal en faisant son expérience à la tour Saint-Jacques ?
~ Trouver la réponse dans le texte | lecture
%s dib 100 56 | poli tierra 42,50 42,14 44,14 44,10 47,10 47,14 53,14 53,10 56,10 56,14 58,14 58,50 & poli cielo 47,20 53,20 53,32 47,32 & linea 8 50 92 50 gris & t 26 46 en bas & t 26 14 en haut :: Pascal sube con su tubo de mercurio | caja t1 74 40 4 20 #d9dde6 & +caja m1 74 42 4 16 rojo & t 87 42 76 cm :: Abajo: el mercurio marca más | caja t2 74 14 4 20 #d9dde6 & +caja m2 74 17.5 4 13 rojo & t 88 16 un peu moins :: Arriba hay menos aire encima, y baja un poco
> Descarta. En cada pregunta hay una opción **inventada**, una **exagerada** y una que mezcla palabras del texto.
: 1. L'origine du nom | *Saint Jacques et le quartier des bouchers ; Un miracle de saint Jacques dans l'église ; Une confrérie de pêcheurs ; Des reliques de saint Jacques | 0.5
: 2. Le clocher est sauvé parce que… | des religieux y habitaient ; il était caché derrière un mur ; *il servait de point de repère dans la ville ; un particulier le défendait avec des gardes | 0.5
: 3. Pascal découvre que… | l'air est plus chaud en altitude ; *la pression change avec l'altitude ; le poids des objets varie avec l'altitude ; l'eau bout toujours à la même température | 0.5
- **1.** El texto dice que el nombre viene de la *corporation des bouchers*, vecina de la iglesia. *Pêcheurs* está puesto para confundir con *bouchers*.
- **2.** *Point de repère utile et remarquable*: un punto de referencia para orientarse.
- **3.** *Cette pression varie selon l'altitude.* Cuanto más arriba, menos aire encima y menos presión. ^2
! Marcar la opción que repite más palabras del texto. La buena suele decirlo **con otras**.

# 3 | 1 | Lire | Expliquer une phrase avec ses mots
Expliquez, en deux ou trois lignes et avec vos propres mots, le sens de la phrase suivante sans recopier le texte :
| « À première vue, cette tour gothique paraît presque absurde, plantée là, au milieu d'une place verdoyante, entourée par les boutiques et la circulation dense de la rue de Rivoli. »
~ Dire avec d'autres mots | lecture lexique
%s cambia a À première vue, / b elle paraît absurde, / c dans une place verdoyante, / d entourée par les boutiques => a Quand on la découvre, / b elle surprend, / c car elle est dans un jardin / d avec des magasins autour
> Cuatro ideas en la frase: **primera impresión**, **rara**, **jardín**, **tiendas y coches**. Cambia las cuatro.
- *À première vue* pasa a *quand on la découvre*; *absurde*, a *surprenante*. ^1
- *Place verdoyante* es un sitio con verde: *un petit parc*. *La circulation dense*, *beaucoup de voitures*. ^1
- **Modèle :** *Quand on découvre cette tour, on est surpris : elle est très ancienne et elle se trouve seule dans un petit parc, avec des magasins et beaucoup de voitures autour. On dirait qu'elle n'est pas à sa place.*
+ 0.5 | Las ideas: sorprende, está sola en un jardín, ruido y tiendas alrededor | surprend/surpris/surprenante/étonne/étonnante/étonnant/bizarre/étrange, magasins/voitures/parc/jardin
+ 0.5 | Frases tuyas, completas y correctas
! Copiar *plantée là* o *place verdoyante*. Piden **tus** palabras.
! Traducir *à première vue* como «con buena vista». Es «a primera vista».

# 4 | 1 | Vocabulaire | Synonymes, contraires et définitions
*(Bloque II, preguntas 1 y 2)* Cherchez, dans le texte :
[pdf Lire le texte complet dans l'examen officiel]
* un synonyme de « important, essentiel »
* le contraire de « monter »
* Personne qui prépare et vend de la viande pour la consommation.
* Construction en forme de tour qui surmonte une église.
* Ouvrage en pierre, en bois, en métal… représentant un personnage.
~ Familles de mots | lexique
%s dib 100 56 | poli tierra 12,46 12,24 24,24 24,46 & poli rojo 10,24 18,10 26,24 & t 18 51 le clocher :: Corona una iglesia | ico b 50 24 8 rosa store & t 50 38 le boucher :: Vende carne | poli gris 74,46 90,46 90,41 74,41 & fig e 82 32 18 claro persona & t 82 51 la statue :: De piedra o de metal
> Fíjate en la **clase de palabra**: te piden un adjetivo, un verbo y tres nombres.
: important, essentiel | capitale/capital | 0.2
: contraire de « monter » | baisser/baisse | 0.2
: il vend de la viande | boucher/bouchers | 0.2
: la tour d'une église | clocher | 0.2
: une œuvre qui représente un personnage | statue | 0.2
- *Une expérience **capitale***: adjetivo que significa muy importante. No es la capital de un país.
- *Le niveau du mercure **baisse***: baja. El contrario de *monter*.
- ***Boucher***, de ahí *la Boucherie* del nombre. ^1
- ***Clocher***: donde están las campanas, *les cloches*. ^0
- ***Statue***: la de Pascal, al pie de la torre. ^2
! Contestar *descendre*. Es correcto en francés, pero **no está en el texto**.

# 5 | 2 | Grammaire | Accords, futur et pronoms | mejores 2
*(Bloque II, pregunta 3)* Répondez à DEUX de ces trois questions :
a) (1 punto) Complétez les phrases en faisant l'accord des adjectifs proposés :
* Ces fenêtres … (ANCIEN) offrent une vue magnifique sur la ville de Paris.
* À côté de la tour, il y a une place … (TRANQUILLE) qui permet aux visiteurs de se reposer.
* Il est agréable de se promener dans les rues … (ANIMÉ) proches de la tour.
* La tour attire les curieux et les passionnés d'histoire … (MÉDIÉVAL).
* On entend souvent les guides raconter de … (VIEUX) histoires sur la construction de la tour.
b) (1 punto) Complétez les phrases suivantes avec le verbe au futur simple :
* L'année prochaine, la ville … (ORGANISER) des expositions sur la tour.
* Demain, les touristes … (VISITER) la tour pour découvrir ses escaliers étroits.
* Nous … (DEVOIR) observer les gravures de la tour afin de rédiger un petit texte.
* Ce soir, vous … (ESSAYER) de capturer la lumière du coucher de soleil sur la façade.
* Tu … (DÉCOUVRIR) de nombreux détails intéressants en montant jusqu'au sommet de la tour.
c) (1 punto) Complétez les phrases suivantes avec le pronom qui convient (en, les, ceux, moi, y) :
* Prends une photo de la tour et envoie-la- … .
* Vous pensez … aller la semaine prochaine ?
* … qui aiment l'architecture admireront les sculptures gothiques.
* Les élèves ont pris des photos et ils … ont choisi quelques-unes pour … poster sur Internet.
~ Accorder, conjuguer, remplacer | accords futur-condition pronoms-ecrit
%s palabra ancien / ancien-ne / ancien-ne-s | parte | 2.2 rosa femenino: se dobla la n | 3.3 azul plural
> Elige las dos que domines. Cada hueco son dos décimas: **a** y **b** son las más seguras si repasas las reglas.
## a)
: Ces fenêtres … (ancien) | anciennes | 0.2
: une place … (tranquille) | tranquille | 0.2
: les rues … (animé) | animées | 0.2
: l'histoire … (médiéval) | médiévale | 0.2
: de … histoires (vieux) | vieilles | 0.2
- Busca el **nombre** y pregunta dos cosas: ¿masculino o femenino?, ¿uno o varios?
- *Fenêtres*: femenino plural. *Ancien* dobla la n: *ancie**nn**es*. ^2
- *Tranquille* ya acaba en -e: no cambia. *Animé* añade -e y -s: *animées*.
- *Histoire* está en singular: *médiévale*. *Vieux* es irregular: *vieille, vieilles*.
## b)
%a palabra organiser-a / visiter-ont / devr-ons | parte | 1.1 azul infinitivo entero | 2.2 rojo ils, elles | 3.1 ambar devoir: raíz nueva
: la ville … (organiser) | organisera | 0.2
: les touristes … (visiter) | visiteront | 0.2
: nous … (devoir) | devrons | 0.2
: vous … (essayer) | essaierez/essayerez | 0.2
: tu … (découvrir) | découvriras | 0.2
- **Infinitivo + terminación de *avoir*:** *-ai, -as, -a, -ons, -ez, -ont*. ^3
- *Devoir* cambia la raíz: ***devr**ons*. ^4
- *Essayer* admite dos formas: *essaierez* y *essayerez*.
## c)
%a cambia a Les élèves / b ont pris / c des photos => a Ils / c en / b ont choisi quelques-unes
: envoie-la-… | moi | 0.2
: Vous pensez … aller ? | y | 0.2
: … qui aiment l'architecture | ceux | 0.2
: ils … ont choisi quelques-unes | en | 0.2
: pour … poster sur Internet | les | 0.2
- Con imperativo afirmativo, *me* pasa a **moi**: *envoie-la-moi*.
- *Aller* necesita un lugar: **y**.
- **Ceux qui**: los que. Va delante de *qui*.
- Una cantidad de algo ya dicho lleva **en**. Aquí, *quelques-unes* de las fotos. ^1
- Todas las elegidas, en plural y sin cantidad: **les**.
! Responder a las tres. Solo corrigen las dos primeras.
! Escribir *vieuses* o *médiévals*. Los adjetivos irregulares hay que saberlos.

# 6A | 3 | Rédaction | Faire le chemin de Saint-Jacques
*(Bloque III, opción a)* Répondez entre 120 et 150 mots : Aimeriez-vous faire le chemin de Saint-Jacques-de-Compostelle ? Justifiez votre réponse.
~ Un texte d'opinion | rediger grands-themes relier
%s dib 100 56 | curva tierra 4,52 22,46 40,48 58,38 76,38 94,26 & fig p 8 44 12 azul persona & t 10 32 oui :: Respuesta clara desde la primera línea | ico a 26 35 5 verde footprints & t 26 25 d'abord :: Primera razón | ico b 46 32 5 ambar users & t 46 22 ensuite :: Segunda razón, con un ejemplo | ico c 67 26 5 rojo cloud-rain & t 67 16 cependant :: Una pega, y tu respuesta | ico d 89 17 5 rosa flag & t 87 7 je partirais :: Cierre en condicional
> La pregunta está en condicional, *aimeriez-vous*. Contesta en **condicional** al menos una vez.
- **Réponse.** *Oui, j'aimerais beaucoup faire le chemin de Saint-Jacques, mais pas pour des raisons religieuses.* ^0
- **D'abord.** *D'abord, j'aime marcher. En ville, je passe mes journées devant un écran et je manque d'air. Marcher vingt kilomètres par jour me permettrait de me vider la tête.* ^1
- **Ensuite.** *Ensuite, ce voyage est une occasion de faire des rencontres. Ma tante l'a fait il y a deux ans : elle a partagé ses repas avec des gens du monde entier et elle leur écrit encore.* ^2
- **Certes… cependant.** *Certes, ce n'est pas facile. Il faut porter son sac, dormir dans des dortoirs et supporter la pluie. Cependant, je crois que les difficultés font partie de l'aventure.* ^3
- **Conclusion.** *Si je pouvais choisir, je partirais en juin, après les examens, avec ma meilleure amie. Nous ferions les cent derniers kilomètres à pied, sans nous presser.* ^4
- **Lo que sube nota:** *me permettrait*, *si je pouvais… je partirais*, *elle leur écrit*.
+ 1 | Respuesta clara, dos razones y un ejemplo | parce/car/exemple/raison/raisons/puisque
+ 1 | Conectores y párrafos | abord/ensuite/cependant/enfin/certes/conclusion/pourtant
+ 1 | Condicional, concordancias y vocabulario variado | aimerais/voudrais/serait/ferais/partirais/pourrais
! Contar la historia de la torre. La respuesta que se sale del tema vale **cero**.
! Escribir *si je pourrais*. Después de *si* va el **imparfait**: *si je pouvais*.

# 6B | 3 | Rédaction | Des conseils pour un ami
*(Bloque III, opción b)* Répondez entre 120 et 150 mots : Donnez des conseils à un ami ou à une amie qui va faire le pèlerinage.
~ Écrire une lettre | relecture rediger futur-condition
%s hoja {a:Chère Lucie,} / {b:Entraîne-toi} avant de partir. {c:N'achète pas} de chaussures neuves. / {d:À ta place, je tiendrais} un carnet. / {e:Bon chemin,} Inès | m a azul saludo, con coma | m b verde impératif & m c rojo con ne… pas :: Dos imperativos: uno anima y otro frena | m d ambar condicional :: Otra manera de aconsejar | m e azul despedida
> Son consejos: necesitas el **impératif** y alguna otra manera de aconsejar. *Tu devrais, il vaut mieux, à ta place*.
- **Salutation.** *Chère Lucie,* ^0
- *J'ai appris que tu pars bientôt sur le chemin de Saint-Jacques. Voici quelques conseils.*
- **Avant.** *Avant de partir, entraîne-toi : marche une heure par jour, avec les chaussures que tu porteras là-bas. N'achète surtout pas de chaussures neuves la veille, tu aurais des ampoules dès le premier jour. Prépare un sac léger : il ne doit pas dépasser sept kilos.* ^2
- **Pendant.** *Pendant le voyage, lève-toi tôt pour éviter la chaleur et bois beaucoup d'eau. Si tu as mal aux pieds, arrête-toi : il vaut mieux perdre une journée que d'abandonner. Réserve aussi ton lit à l'avance, surtout en été, et garde toujours un peu d'argent sur toi.*
- **Pour finir.** *Enfin, parle avec les autres marcheurs. À ta place, je tiendrais aussi un carnet : dans dix ans, tu seras contente de le relire.* ^3
- *Bon chemin,* y la firma: *Inès*. ^4
- **Lo que sube nota:** *entraîne-toi*, con el pronombre detrás; *n'achète pas*, con la negación a los dos lados; tres formas distintas de aconsejar.
+ 1 | Consejos útiles y ordenados: antes, durante y después | avant/pendant/enfin/abord/ensuite/après
+ 1 | Imperativo y otras formas de aconsejar | devrais/vaut/place/faut/conseille/n'oublie/évite/prends/pense
+ 1 | Formato de carta, concordancias y vocabulario | cher/chère/salut/bises/amitiés/bientôt/coucou/amicalement
! Pasar de *tu* a *vous* a mitad de la carta. Elige uno: con un amigo, **tu**.
! Escribir *tu dois* en todas las frases. Es correcto, pero pobre.
`);
PAU.examen('frances', '26e', 2026, 'Extraordinaria', 'https://www.ucm.es/file/franc%C3%89s-21', String.raw`
# 1 | 1,5 | Lire | Vrai ou faux : le vélo, un truc de riches ?
| **Le vélo est-il devenu un truc de riches ?**
| […] En Belgique, le Service Public Fédéral (SPF) Mobilité et Transports confirme la tendance. Toutes les catégories de revenus roulent environ une fois sur dix à vélo… sauf les ménages à plus de 5 000 € mensuels, qui doublent la moyenne […]. Or, on sait que les inégalités sociales pèsent lourd là-dessus. […] Mais il peut redevenir un outil populaire et accessible à toutes et tous. […]
| *(D'après Camille Vernin, lesoir.be, septembre 2025. Fragmento.)*
[pdf Lire le texte complet dans l'examen officiel]
Dites si c'est vrai ou faux, d'après le texte, et recopiez la phrase (ou la partie de la phrase) qui justifie votre réponse :
a) (0,5 puntos) Les foyers aisés roulent deux fois plus à vélo que les familles précaires.
b) (0,5 puntos) Les inégalités sociales n'ont aucun impact sur l'usage du vélo.
c) (0,5 puntos) Le vélo est et restera un moyen de transport pour les riches.
~ Trouver la réponse dans le texte | lecture mots-pieges
%s hoja Les ménages {x:à plus de 5 000 €} mensuels {a:doublent la moyenne}. On sait que les inégalités sociales {b:pèsent lourd} là-dessus. Mais il {c:peut redevenir un outil populaire} et accessible à toutes et tous. | m a verde deux fois plus & m x azul les foyers aisés :: a) Vrai | m b rojo sí influyen, y mucho :: b) Faux: «aucun impact» dice lo contrario | m c rojo puede cambiar :: c) Faux: «restera» lo da por hecho
> Subraya en cada afirmación la palabra **que decide**: *deux fois plus*, *aucun*, *restera*. Es la que puede ser falsa.
## a)
- *Un foyer aisé* es un hogar con dinero: en el texto, *les ménages à plus de 5 000 €*. ^1
- *Doubler* es multiplicar por dos: *deux fois plus*.
- **Vrai.** *«… les ménages à plus de 5 000 € mensuels, qui doublent la moyenne…»*
+ 0.5 | Vrai, con la frase «les ménages à plus de 5 000 €… qui doublent la moyenne» | vrai, doublent la moyenne
## b)
- *Peser lourd* es pesar mucho, influir mucho. La afirmación dice *aucun impact*, ninguno. ^2
- **Faux.** *«… on sait que les inégalités sociales pèsent lourd là-dessus.»*
+ 0.5 | Faux, con la frase «les inégalités sociales pèsent lourd» | faux, pèsent lourd
## c)
- *Restera* es futuro: seguirá siendo. El texto cree que puede dejar de serlo. ^3
- **Faux.** *«… il peut redevenir un outil populaire et accessible à toutes et tous.»*
+ 0.5 | Faux, con la frase «il peut redevenir un outil populaire» | faux, outil populaire
! Contestar **vrai** en la c) porque el título habla de ricos. Lee hasta el último párrafo: el autor cambia de tono.
! Contestar sin copiar la frase. Sin justificación, el apartado vale **cero**.

# 2 | 1,5 | Lire | Questions à choix multiple
[pdf Lire le texte complet dans l'examen officiel]
À partir du texte proposé, sélectionnez pour chacune des trois questions la réponse correcte :
1. Selon la Fédération française des Usagers de la Bicyclette, que constate-t-on dans les quartiers populaires ?
2. Quelle est la conclusion de l'enquête réalisée en Belgique concernant l'usage du vélo ?
3. Selon les enquêtes réalisées en France et en Belgique, quelle serait la raison pour laquelle la pratique du vélo est plutôt un truc de riches ?
~ Trouver la réponse dans le texte | lecture
%s dib 100 56 | linea 10 46 92 46 gris & caja a 30 41 16 10 azul 10 % & t 30 51 les autres :: Uno de cada diez trayectos, en bici | caja b 68 35 16 22 ambar 22 % & t 68 51 plus de 5 000 € :: Más del doble en los hogares con más ingresos | punt 38 36 60 36 & t 49 31 x 2 :: «Doublent la moyenne»: con este número contestas la 2
> El texto da **datos** al principio y **causas** después. Las preguntas 1 y 2 están en los datos; la 3, en las causas.
: 1. Dans les quartiers populaires… | on utilise de plus en plus le vélo, par économie ; les trajets à vélo sont plus fréquents ; on roule surtout le week-end ; *les trajets quotidiens à vélo sont beaucoup moins nombreux | 0.5
: 2. En Belgique… | la situation est très différente de la France ; *les ménages aisés roulent plus que les précaires ; les vélos électriques remplacent les autres ; plus de la moitié des riches vont au travail à vélo | 0.5
: 3. La raison serait que… | les riches font leurs courses à vélo ; *dans les quartiers aisés, les logements sont plus spacieux ; les riches aiment montrer qu'ils savent rouler ; il y a plus de vélos-écoles chez eux | 0.5
- **1.** *Deux fois moins de trajets du quotidien se font à vélo.* Dos veces menos.
- **2.** *Confirme la tendance*: en Bélgica pasa lo mismo que en Francia. ^2
- **3.** *Il faut avoir de la place chez soi pour le ranger, chose rare dans les petits logements.* Quien tiene casa grande puede guardarla.
! Marcar *plus de la moitié* porque sale un porcentaje. El dato es **22 %** de los trayectos, muy lejos de la mitad.

# 3 | 1 | Lire | Expliquer une phrase avec ses mots
Expliquez, en deux ou trois lignes et avec vos propres mots, le sens de la phrase suivante sans recopier le texte :
| « Dans les pubs, le cycliste ressemble rarement à un livreur Deliveroo : plutôt un cadre mince, looké, juché sur un vélo carbone à 3 000 €. »
~ Dire avec d'autres mots | lecture lexique
%s cambia a Dans les pubs, / b un cadre / c mince, looké, / d juché sur un vélo à 3 000 € => a Dans la publicité, / b un homme qui gagne bien sa vie, / c sportif et bien habillé, / d avec un vélo très cher
> Tres ideas: **dónde** (los anuncios), **a quién no enseñan** (un repartidor) y **a quién sí** (alguien con dinero).
- *Pubs* no son bares: es *publicités*. *Un livreur* reparte comida. *Un cadre* es un directivo, y te lo explica la nota del texto. ^0
- *Mince, looké*: delgado y a la moda. *Juché*: subido, como en un trono. ^1
- **Modèle :** *La publicité ne montre presque jamais des gens qui utilisent le vélo pour travailler. Elle montre plutôt des personnes riches, sportives et bien habillées, avec un vélo très cher. Les autres peuvent penser que ce n'est pas pour eux.*
+ 0.5 | Las ideas: la publicidad enseña a gente con dinero y no a trabajadores | publicité/publicités/annonces, riche/riches/argent/cher/chers/chère/aisé/aisée/aisées/économique
+ 0.5 | Frases tuyas, completas y correctas
! Traducir *pubs* por «pubs» y *cadre* por «cuadro». Son *publicités* y un directivo.
! Copiar *juché* o *looké*. Piden **tus** palabras.

# 4 | 1 | Vocabulaire | Synonymes, contraires et définitions
*(Bloque II, preguntas 1 y 2)* Cherchez, dans le texte :
[pdf Lire le texte complet dans l'examen officiel]
* un synonyme de « espace »
* le contraire de « premier »
* Image ou énoncé à valeur évocatrice.
* Partie d'une ville ayant une certaine unité.
* Expansion soudaine et spectaculaire.
~ Familles de mots | lexique
%s dib 100 56 | caja c 18 24 24 20 azul & +ico b 18 24 7 k bike & t 18 41 la place :: Sitio para guardar la bici en casa | caja d 42 28 8 12 verde & caja e 51 25 8 18 ambar & caja f 60 29 8 10 rosa & t 51 41 le quartier :: Una parte de la ciudad | ico g 84 24 8 rojo zap & t 84 41 l'explosion :: Crece de golpe
> Mira la **clase de palabra**: te piden cuatro nombres y un adjetivo. Y que esté escrita **tal cual** en el texto.
: synonyme de « espace » | place | 0.2
: contraire de « premier » | dernier/dernière | 0.2
: image à valeur évocatrice | symbole | 0.2
: partie d'une ville | quartier/quartiers | 0.2
: expansion soudaine | explosion | 0.2
- *Avoir de la **place** chez soi*: tener sitio en casa. No es una plaza. ^0
- *La **dernière** enquête*: la última encuesta. Está en femenino porque va con *enquête*.
- *Un **symbole** de la mobilité ouvrière*: un símbolo.
- *Les **quartiers** populaires*: los barrios. ^1
- *L'**explosion** du vélo électrique*: el aumento de golpe. ^2
! Buscar «place» solo como plaza. En francés es también **sitio**: *il n'y a pas de place*.

# 5 | 2 | Grammaire | Relatifs, prépositions et temps verbaux | mejores 2
*(Bloque II, pregunta 3)* Répondez à DEUX de ces trois questions :
a) (1 punto) Complétez les phrases avec les pronoms relatifs suivants (qui, que, dont, où) :
* Le vélo, … ne consomme pas d'énergie fossile, est un moyen de transport écologique.
* La piste cyclable … la ville a fait construire permet de se déplacer en toute sécurité.
* Les cyclistes … je t'ai parlé participent à une course pour promouvoir la mobilité durable.
* La ville … je vis encourage les habitants à utiliser le vélo pour leurs trajets quotidiens.
* Le vélo est un mode de transport … améliore la santé et réduit la pollution.
b) (1 punto) Complétez les phrases avec la préposition correcte (en, pour, à, sur, de) :
* Rouler à vélo … pleine ville est parfois assez dangereux.
* Quand je suis … mon vélo, je ressens une agréable sensation de liberté.
* Le vélo est excellent … la santé et le bien-être mental.
* Faire du vélo régulièrement permet … prévenir les maladies cardiovasculaires.
* … Paris à vélo on dépasse les autos !
c) (1 punto) Complétez les phrases suivantes en conjuguant les verbes entre parenthèses au temps qui convient (présent de l'indicatif, passé composé, futur simple, conditionnel présent, imparfait de l'indicatif) :
* Demain, je … (PRENDRE) mon vélo pour faire une longue promenade.
* À présent, elle … (FAIRE) du vélo tous les matins pour aller à l'école.
* Il … (ACHETER) un vélo électrique s'il avait plus d'argent.
* Hier, nous … (PARCOURIR) un peu plus de vingt kilomètres à vélo.
* Quand ils … (ÊTRE) petits, mes enfants roulaient souvent dans le parc en face de chez nous.
~ Relier, situer, conjuguer | pronoms-ecrit futur-condition verbes comparer-situer
%s cambia a J'ai parlé / b des cyclistes. / c Ils participent. => b Les cyclistes / d dont / a j'ai parlé / c participent.
> Para el relativo, mira **qué viene detrás**. Un verbo: *qui*. Un sujeto: *que*. Un verbo que pide *de*: *dont*. Un lugar: *où*.
## a)
: Le vélo, … ne consomme pas | qui | 0.2
: La piste … la ville a fait construire | que | 0.2
: Les cyclistes … je t'ai parlé | dont | 0.2
: La ville … je vis | où | 0.2
: un transport … améliore la santé | qui | 0.2
- **Qui** hace de sujeto. Detrás va el verbo: *qui consomme*, *qui améliore*.
- **Que** hace de complemento. Detrás va otro sujeto: *que la ville a fait construire*.
- **Dont** recoge el *de*: *parler **de** quelqu'un*. ^1
- **Où** es un lugar o un momento: *la ville où je vis*. Con acento: *ou* sin él es «o».
## b)
%a dib 100 56 | caja r 50 40 88 8 #55555f & ico v 24 28 7 ambar bike & t 24 14 sur mon vélo :: Encima: sur | ico c 52 28 7 azul building & t 52 14 en pleine ville :: En medio de, sin artículo: en | ico p 80 28 7 rosa map-pin & t 80 14 à Paris :: Con el nombre de una ciudad: à
: … pleine ville | en | 0.2
: je suis … mon vélo | sur | 0.2
: excellent … la santé | pour | 0.2
: permet … prévenir | de | 0.2
: … Paris à vélo | à | 0.2
- **En pleine ville**: expresión fija, sin artículo. ^1
- **Sur** mon vélo: encima. Pero el medio de transporte es *à vélo*. ^0
- **Pour** la santé: bueno para.
- **Permettre de** + infinitivo. Apréndelo junto.
- **À** Paris: ciudades con *à*, países femeninos con *en*. ^2
## c)
%a dib 100 56 | linea 6 30 94 30 gris & bola n 50 30 3 ambar & t 50 41 à présent :: Hoy, costumbre: présent | bola h 26 30 3 rojo & t 26 41 hier :: Hecho terminado: passé composé | caja i 10 30 12 5 verde & t 11 20 petits :: Cómo eran las cosas: imparfait | bola m 78 30 3 azul & t 78 41 demain :: Todavía no ha pasado: futur
: Demain, je … (prendre) | prendrai | 0.2
: À présent, elle … (faire) | fait | 0.2
: Il … (acheter) s'il avait plus d'argent | achèterait | 0.2
: Hier, nous … (parcourir) | avons parcouru | 0.2
: Quand ils … (être) petits | étaient | 0.2
- *Demain*: **futur**. *Prendre* pierde la -e: *je prendrai*. ^3
- *À présent… tous les matins*: **présent**, *elle fait*. ^0
- *S'il avait…*: **si + imparfait**, así que la otra parte va en **conditionnel**: *il achèterait*, con acento grave.
- *Hier*: **passé composé** con *avoir*. El participio es *parcouru*, como *couru*. ^1
- *Quand ils étaient petits*: descripción en el pasado, **imparfait**. ^2
! Responder a las tres. Solo corrigen las dos primeras.
! Escribir *nous sommes parcourus*. *Parcourir* lleva **avoir**.

# 6A | 3 | Rédaction | Aller au travail à vélo
*(Bloque III, opción a)* Répondez entre 120 et 150 mots : À votre avis, quelles mesures devraient être prises par les différents acteurs de la société (administrations, employeurs…) pour que plus de personnes se rendent à leur travail à bicyclette ?
~ Un texte d'opinion | rediger grands-themes but-opposition relier
%s dib 100 56 | ico v 50 12 7 ambar bike & t 50 24 aller au travail :: Una pregunta, y tres que pueden hacer algo | ico a 16 38 6 azul landmark & t 16 50 la ville & linea 43 14 20 32 gris :: El ayuntamiento: carriles seguros | ico b 50 38 6 verde briefcase & t 50 50 l'entreprise & linea 50 27 50 32 gris :: La empresa: aparcamiento y duchas | ico c 84 38 6 rosa school & t 84 50 l'école & linea 57 14 80 32 gris :: El colegio: enseñar a circular
> La pregunta te da el esquema: **actores** y **medidas**. Un párrafo para cada uno: quién y qué debería hacer.
- **Introduction.** *Beaucoup de gens voudraient aller au travail à vélo, mais ils ont peur des voitures ou ne savent pas où laisser leur vélo.* ^0
- **La ville.** *D'abord, les mairies devraient construire des pistes cyclables séparées de la route. Dans ma ville, il y en a une, mais elle s'arrête au milieu d'une avenue : c'est dangereux.* ^1
- **L'entreprise.** *Ensuite, les employeurs pourraient installer un parking fermé et des douches pour que personne n'arrive en sueur à une réunion. Ils pourraient aussi payer une partie du vélo.* ^2
- **L'école.** *Enfin, il faudrait que l'on apprenne à circuler à vélo dès l'école, comme on apprend à nager.* ^3
- **Conclusion.** *Bien sûr, tout cela coûte de l'argent. Cependant, une ville avec moins de voitures est plus calme et plus propre. Si le trajet était sûr, je serais la première à laisser le bus.*
- **Lo que sube nota:** *devraient*, *pour que* + subjuntivo, *il faudrait que l'on apprenne*, *si… était… je serais*.
+ 1 | Dos o tres medidas, y quién las toma | mairie/mairies/ville/villes/gouvernement/administration/administrations/état/entreprise/entreprises/employeurs/employeur/école
+ 1 | Conectores y párrafos | abord/ensuite/cependant/enfin/conclusion/pourtant/aussi
+ 1 | Condicional, *pour que* y vocabulario variado | devrait/devraient/pourrait/pourraient/faudrait/serait/que
! Escribir sobre las ventajas de la bici en general. Preguntan por **medidas**.
! Copiar frases del texto, como *des pistes cyclables sûres*. Los fragmentos copiados valen **cero**.

# 6B | 3 | Rédaction | Des conseils pour un cycliste
*(Bloque III, opción b)* Répondez entre 120 et 150 mots : *Le vélo de Ghislain Lambert* : cette comédie franco-belge raconte l'histoire d'un jeune homme qui rêve de devenir champion de cyclisme mais qui est très médiocre. Au début de chaque course, il se fait lâcher… Donnez-lui quelques conseils afin qu'il puisse améliorer ses performances et, peut-être, réaliser son rêve…
~ Écrire des conseils | futur-condition relecture rediger
%s hoja {a:Cher Ghislain,} / {b:Entraîne-toi} avec un groupe. {c:Ne pars pas} trop vite. / {d:Tu devrais} dormir davantage. / {e:Si tu progresses,} tu finiras la course. | m a azul saludo, con coma | m b verde impératif & m c rojo con ne… pas :: Dos imperativos | m d ambar condicional :: Otra manera de aconsejar | m e lila si + présent, futur :: La condición y su resultado
> *Se faire lâcher* es quedarse atrás. Hay humor en el tema: puedes ser amable y un poco gracioso.
- **Salutation.** *Cher Ghislain,* ^0
- *J'ai vu ta dernière course. Enfin, j'ai vu les dix premières minutes, parce qu'après tu n'étais plus là.*
- **Le corps.** *D'abord, entraîne-toi avec un groupe plus fort que toi, trois fois par semaine. Tu devrais aussi dormir davantage et manger des pâtes la veille, pas une pizza une heure avant.* ^2
- **La tête.** *Ensuite, ne pars pas trop vite. Reste derrière les autres : ils te protègent du vent et tu gardes tes forces pour la fin.* ^1
- **Le rêve.** *Enfin, fixe-toi un petit objectif. Dimanche, ne cherche pas à gagner : essaie de finir. Si tu progresses un peu chaque mois, tu arriveras un jour avec les meilleurs.* ^3
- *Et si tu ne deviens pas champion, tu auras quand même passé des années à faire ce que tu aimes.*
- *Courage,* y la firma: *Inès*.
- **Lo que sube nota:** *entraîne-toi*, *ne pars pas*, *si tu progresses… tu arriveras*, *tu auras passé*.
+ 1 | Consejos concretos y ordenados | abord/ensuite/enfin/avant/pendant/après/puis
+ 1 | Imperativo y otras formas de aconsejar | devrais/vaut/place/faut/conseille/n'oublie/évite/essaie/entraîne/mange/dors/reste
+ 1 | Tono adecuado, concordancias y vocabulario | cher/salut/courage/bientôt/amitiés/champion/course/courses/vélo
! Contar la película. Piden **consejos** para el personaje.
! Mezclar *tu* y *vous*. Elige uno y mantenlo hasta la firma.
`);
