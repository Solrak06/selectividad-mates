/* La gramática griega de la PAU en tablas. El formato está en la cabecera de js/formulas.js. */
FORMULAS('griego', String.raw`
## Leer y nombrar
# transcripcion | Transcripción del griego; como se transcribe el griego; transcribir nombres griegos; transliteracion griega | alfabeto-declinaciones
|| griego | castellano | ejemplo
|| αι, οι | **e** | Αἴγυπτος, *Egipto*; Φοῖνιξ, *Fénix*
|| ει | **i** | Εἰρήνη, *Irene*
|| ου | **u** | Οὐρανός, *Urano*
|| υ | **i** | Ὄλυμπος, *Olimpo*
|| κ, χ | **c, qu** | Κύκλωψ, *Cíclope*; Ἀχιλλεύς, *Aquiles*
|| φ, θ | **f, t** | Φίλιππος, *Filipo*; Θῆβαι, *Tebas*
|| γγ, γκ, γχ | **ng, nc, nqu** | Σφίγξ, *Esfinge*; Ἀγχίσης, *Anquises*
|| espíritu áspero | **h** | Ἑλένη, *Helena*
> Los en -ος suelen acabar en *-o*; los en -ης, en *-es* o *-as*.
# casos | Los casos griegos y su función; casos en griego; funciones de los casos griegos | alfabeto-declinaciones
|| caso | función | se traduce
|| nominativo | sujeto y atributo | sin preposición
|| vocativo | llamar a alguien | ¡oh…!
|| acusativo | directo; extensión | nada, *a*
|| genitivo | complemento del nombre; origen | *de*
|| dativo | indirecto; instrumento, lugar, tiempo | *a, para, con, en*
## Artículo y nombres
# articulo | Artículo griego; declinacion del articulo griego; ho he to | articulo-griego
|| | masc. | fem. | neutro
|| nom. sg. | ὁ | ἡ | τό
|| ac. sg. | τόν | τήν | τό
|| gen. sg. | τοῦ | τῆς | τοῦ
|| dat. sg. | τῷ | τῇ | τῷ
|| nom. pl. | οἱ | αἱ | τά
|| ac. pl. | τούς | τάς | τά
|| gen. pl. | τῶν | τῶν | τῶν
|| dat. pl. | τοῖς | ταῖς | τοῖς
> Dice el género, el número y el caso del nombre que va detrás.
# primera | Primera declinación griega; 1ª declinacion griega; declinacion de hemera; κεφαλή; ἡμέρα | primera-segunda
|| | en -α | en -η
|| nom. sg. | ἡμέρ**α** | κεφαλ**ή**
|| ac. sg. | ἡμέρ**αν** | κεφαλ**ήν**
|| gen. sg. | ἡμέρ**ας** | κεφαλ**ῆς**
|| dat. sg. | ἡμέρ**ᾳ** | κεφαλ**ῇ**
|| nom. pl. | ἡμέρ**αι** | κεφαλ**αί**
|| ac. pl. | ἡμέρ**ας** | κεφαλ**άς**
|| gen. pl. | ἡμερ**ῶν** | κεφαλ**ῶν**
|| dat. pl. | ἡμέρ**αις** | κεφαλ**αῖς**
> Se queda en -α detrás de ε, ι, ρ. Los masculinos (πολίτης, νεανίας) hacen el genitivo en -ου.
# segunda | Segunda declinación griega; 2ª declinacion griega; declinacion de logos; λόγος; δῶρον | primera-segunda
|| | masc. | neutro
|| nom. sg. | λόγ**ος** | δῶρ**ον**
|| voc. sg. | λόγ**ε** | δῶρ**ον**
|| ac. sg. | λόγ**ον** | δῶρ**ον**
|| gen. sg. | λόγ**ου** | δώρ**ου**
|| dat. sg. | λόγ**ῳ** | δώρ**ῳ**
|| nom. pl. | λόγ**οι** | δῶρ**α**
|| ac. pl. | λόγ**ους** | δῶρ**α**
|| gen. pl. | λόγ**ων** | δώρ**ων**
|| dat. pl. | λόγ**οις** | δώρ**οις**
> El neutro repite forma en nominativo, vocativo y acusativo, y lleva el verbo en singular: τὰ ζῷα τρέχει.
# tercera | Tercera declinación griega; 3ª declinacion griega; declinacion de phylax; φύλαξ; σῶμα; temas en consonante en griego | tercera-griega
|| | masc., fem. | neutro
|| nom. sg. | φύλαξ | σῶμα
|| ac. sg. | φύλακ**α** | σῶμα
|| gen. sg. | φύλακ**ος** | σώματ**ος**
|| dat. sg. | φύλακ**ι** | σώματ**ι**
|| nom. pl. | φύλακ**ες** | σώματ**α**
|| ac. pl. | φύλακ**ας** | σώματ**α**
|| gen. pl. | φυλάκ**ων** | σωμάτ**ων**
|| dat. pl. | φύλαξ**ι(ν)** | σώμασ**ι(ν)**
> La raíz sale del genitivo, quitando -ος.
# tercera-vocal | Polis, basileus y genos; temas en vocal griego; declinacion de polis; πόλις; βασιλεύς; γένος | tercera-griega
|| | πόλις | βασιλεύς | γένος
|| ac. sg. | πόλιν | βασιλέα | γένος
|| gen. sg. | πόλεως | βασιλέως | γένους
|| dat. sg. | πόλει | βασιλεῖ | γένει
|| nom. pl. | πόλεις | βασιλεῖς | γένη
|| ac. pl. | πόλεις | βασιλέας | γένη
|| gen. pl. | πόλεων | βασιλέων | γενῶν
|| dat. pl. | πόλεσι(ν) | βασιλεῦσι(ν) | γένεσι(ν)
## Adjetivos y pronombres
# grados | Comparativo y superlativo griegos; grados del adjetivo griego; comparativo en griego; superlativo en griego | tercera-griega
| comparativo: **-τερος, -τέρα, -τερον** · superlativo: **-τατος, -τάτη, -τατον** · σοφός, σοφώ**τερος**, σοφώ**τατος**
| otros: **-ίων, -ιον** y **-ιστος** · κακός, κακ**ίων**, κάκ**ιστος**
> El segundo término va en genitivo, o tras ἤ en el mismo caso.
# relativo | Relativo griego; pronombre relativo griego; ὅς ἥ ὅ | subordinadas-griegas
|| | masc. | fem. | neutro
|| nom. sg. | ὅς | ἥ | ὅ
|| ac. sg. | ὅν | ἥν | ὅ
|| gen. sg. | οὗ | ἧς | οὗ
|| dat. sg. | ᾧ | ᾗ | ᾧ
|| nom. pl. | οἵ | αἵ | ἅ
|| ac. pl. | οὕς | ἅς | ἅ
|| gen. pl. | ὧν | ὧν | ὧν
|| dat. pl. | οἷς | αἷς | οἷς
> Es el artículo sin la τ y con espíritu áspero.
# demostrativos | Demostrativos griegos; οὗτος; ὅδε; ἐκεῖνος; demostrativos en griego | articulo-griego
| οὗτος, αὕτη, τοῦτο: este, ese · ὅδε, ἥδε, τόδε: este de aquí · ἐκεῖνος, ἐκείνη, ἐκεῖνο: aquel
> Van fuera del artículo: οὗτος ὁ ἀνήρ, este hombre.
# autos | Valores de αὐτός; autos en griego; αὐτός | articulo-griego
| ὁ **αὐτὸς** ἀνήρ, tras el artículo: el **mismo** hombre
| **αὐτὸς** ὁ ἀνήρ, fuera: el hombre **en persona**
| αὐτόν, αὐτοῦ, αὐτῷ, solo: **lo, de él, le**
# personales | Pronombres personales griegos; pronombres personales en griego; ἐγώ σύ | articulo-griego
|| | yo | tú | nosotros | vosotros
|| nominativo | ἐγώ | σύ | ἡμεῖς | ὑμεῖς
|| acusativo | ἐμέ, με | σέ | ἡμᾶς | ὑμᾶς
|| genitivo | ἐμοῦ, μου | σοῦ | ἡμῶν | ὑμῶν
|| dativo | ἐμοί, μοι | σοί | ἡμῖν | ὑμῖν
## Verbo
# eimi | Verbo εἰμί; verbo ser en griego; eimi; εἰμί | verbo-griego
|| presente | imperfecto
|| εἰμί | ἦν
|| εἶ | ἦσθα
|| ἐστί(ν) | ἦν
|| ἐσμέν | ἦμεν
|| ἐστέ | ἦτε
|| εἰσί(ν) | ἦσαν
> Infinitivo εἶναι; participio ὤν, οὖσα, ὄν; futuro ἔσομαι.
# presente | Presente griego; presente de λύω; verbo lyo; λύω; presente activo y medio en griego | verbo-griego
|| persona | activa | media y pasiva
|| yo | λύ**ω** | λύ**ομαι**
|| tú | λύ**εις** | λύ**ῃ**
|| él | λύ**ει** | λύ**εται**
|| nosotros | λύ**ομεν** | λυ**όμεθα**
|| vosotros | λύ**ετε** | λύ**εσθε**
|| ellos | λύ**ουσι(ν)** | λύ**ονται**
# imperfecto | Imperfecto griego; imperfecto en griego; aumento griego; ἔλυον | verbo-griego
|| persona | activa | media y pasiva
|| yo | **ἔ**λυ**ον** | **ἐ**λυ**όμην**
|| tú | ἔλυ**ες** | ἐλύ**ου**
|| él | ἔλυ**ε(ν)** | ἐλύ**ετο**
|| nosotros | ἐλύ**ομεν** | ἐλυ**όμεθα**
|| vosotros | ἐλύ**ετε** | ἐλύ**εσθε**
|| ellos | ἔλυ**ον** | ἐλύ**οντο**
> El aumento, ἐ-, marca el pasado. Si el verbo empieza por vocal, la alarga: ἄγω, ἦγον.
# aoristo | Aoristo griego; aoristo sigmatico; aoristo segundo; ἔλυσα; aoristo en griego | perfecto-aoristos
| sigmático: aumento + raíz + **-σα** · ἔλυ**σα**, -σας, -σε(ν), ἐλύ**σα**μεν, -σατε, ἔλυ**σα**ν
| temático: aumento + otra raíz + terminaciones del imperfecto · λαμβάνω, ἔ**λαβ**ον
| pasivo: aumento + raíz + **-θη-** · ἐλύ**θη**ν
> El hecho entero, como un punto. Se traduce por el pasado simple.
# futuro | Futuro griego; futuro en griego; λύσω | perfecto-aoristos
| raíz + **-σ-** + terminaciones del presente · λύ**σ**ω, λύ**σ**εις · media, λύ**σ**ομαι · pasiva, λυ**θήσ**ομαι
> κ, γ, χ + σ = **ξ** (ἄξω) · π, β, φ + σ = **ψ** (γράψω) · τ, δ, θ + σ = **σ** (πείσω)
# perfecto | Perfecto griego; perfecto en griego; reduplicacion griega; λέλυκα | perfecto-aoristos
| **reduplicación** + raíz + **-κα** · **λέ**λυ**κα**, -κας, -κε(ν), λελύ**κα**μεν, -κατε, -κασι(ν)
| medio y pasivo: λέλυ**μαι**, λέλυ**σαι**, λέλυ**ται**
> Un estado que dura: ya está desatado.
# modos | Subjuntivo, optativo e imperativo griegos; subjuntivo griego; optativo griego; imperativo griego | medios-participios
|| modo | señal | ejemplo
|| subjuntivo | vocal larga, **-ω-, -η-** | λύ**ω**, λύ**ῃς**, λύ**ῃ**, λύ**ω**μεν, λύ**η**τε, λύ**ω**σι(ν)
|| optativo | **-οι-, -αι-** | λύ**οι**μι, λύ**οι**ς, λύ**οι**
|| imperativo | sin aumento | λῦ**ε**, desata; λύ**ετε**, desatad
# infinitivos | Infinitivos griegos; infinitivo en griego; λύειν | medios-participios
|| tiempo | activo | medio | pasivo
|| presente | λύ**ειν** | λύ**εσθαι** | λύ**εσθαι**
|| futuro | λύσ**ειν** | λύσ**εσθαι** | λυθήσ**εσθαι**
|| aoristo | λῦσ**αι** | λύσ**ασθαι** | λυθ**ῆναι**
|| perfecto | λελυκ**έναι** | λελύ**σθαι** | λελύ**σθαι**
# participios | Participios griegos; participio en griego; λύων; λύσας; participio de aoristo | participios-griegos
|| tiempo | activo | medio | pasivo
|| presente | λύ**ων**, λύ**ουσα**, λῦ**ον** | λυ**όμενος** | λυ**όμενος**
|| aoristo | λύσ**ας**, λύσ**ασα**, λῦσ**αν** | λυσ**άμενος** | λυθ**είς**, -**εῖσα**, -**έν**
|| perfecto | λελυκ**ώς**, -**υῖα**, -**ός** | λελυ**μένος** | λελυ**μένος**
> Presente, a la vez que el verbo; aoristo, antes.
## Construcciones
# participio-valores | Valores del participio griego; participio con articulo griego; participio concertado griego | participios-griegos
| con artículo, un relativo o un nombre: ὁ **λέγων**, el que habla, el orador
| sin artículo, una circunstancia: ταῦτα **εἰπὼν** ἀπῆλθεν, **después de decir** esto se marchó
# genitivo-absoluto | Genitivo absoluto; genitivo absoluto en griego | participios-griegos
| nombre en **genitivo** + **participio** en genitivo, sin relación con el resto
| **Κύρου βασιλεύοντος**: cuando reinaba Ciro, reinando Ciro
> Es el ablativo absoluto del latín.
# acusativo-infinitivo | Oración de infinitivo en griego; acusativo con infinitivo en griego | sintaxis-griega
| verbo de decir o pensar + **acusativo** (sujeto) + **infinitivo**
| λέγουσι **Κῦρον βασιλεύειν**: dicen **que Ciro reina**
> Si el sujeto es el mismo que el del verbo principal, no se repite.
# nexos | Nexos griegos; subordinantes griegos; conjunciones griegas; ὅτι ὡς ἵνα; particulas griegas; μέν δέ | subordinadas-griegas
|| nexo | valor
|| καί, τε | y
|| ἀλλά, δέ | pero, y
|| μέν … δέ | por un lado… por otro
|| γάρ | pues
|| οὖν | así pues
|| ὅτι | que, porque
|| ὡς | que, como, cuando
|| ἵνα, ὅπως + subjuntivo u optativo | para que
|| ὅτε, ἐπεί, ἐπειδή | cuando, después de que
|| εἰ, ἐάν | si
|| ὥστε | de modo que
> γάρ, δέ, μέν y οὖν nunca van las primeras.
# preposiciones | Preposiciones griegas; preposiciones en griego; ἐν εἰς ἐκ διά μετά | sintaxis-griega
|| preposición | con genitivo | con dativo | con acusativo
|| ἐν | – | en | –
|| εἰς | – | – | a, hacia
|| ἐκ, ἐξ | de, desde dentro | – | –
|| ἀπό | de, desde | – | –
|| διά | a través de | – | por, a causa de
|| μετά | con | – | después de
|| περί | sobre, acerca de | – | alrededor de
|| ὑπό | por (agente) | debajo de | hacia debajo de
|| κατά | contra, abajo | – | según, por
|| παρά | de parte de | junto a | hacia, a lo largo de
|| ἐπί | sobre | junto a, por | contra, hacia
|| πρός | de parte de | además de | hacia, contra
# traducir | Orden para traducir una frase griega; metodo de traduccion griega; como se traduce griego | traduccion-griega
| **1.** El verbo: persona, tiempo y voz. **2.** El sujeto, en nominativo; si es neutro plural, con verbo en singular.
| **3.** El directo, en acusativo. **4.** Los artículos dicen qué va con qué. **5.** Participios e infinitivos: mira si son una oración.
`);
