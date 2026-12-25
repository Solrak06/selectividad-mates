/* Ejercicios de Inglés. El formato, en js/ejercicios.js. */
EJER('ingles', String.raw`
# reading
caso: Text: «Many teenagers say they read less than their parents did. However, a new survey shows they buy more books than any other age group.» Statement: *Teenagers buy fewer books than adults.*
r: True or false, and why? | False: «they buy more books than any other age group» | True: «they read less than their parents did» => Esa frase habla de leer, no de comprar. | False: «Many teenagers say they read less» => Es falsa, pero la prueba no es esa.
s: La pregunta habla de comprar: busca *buy* en el texto.
s: Está en la segunda frase, después de *However*.
s: El texto dice lo contrario: compran más. Es falsa.
s: Copia solo la parte que lo demuestra, entre comillas.
clave: La trampa usa palabras del texto para otra idea. Busca el verbo de la pregunta.
vf: Contestar bien
+ Conviene leer las preguntas antes que el texto => Así sabes qué buscas.
- Si la pregunta repite palabras del texto, la respuesta es verdadera => Es la trampa más habitual.
- En una pregunta abierta hay que copiar la frase entera => Se contesta con tus palabras.

# reading-words
caso: *She has few friends in the city, so she feels lonely.*
r: What does «few friends» mean here? | Casi ningún amigo | Algunos amigos => Sería *a few friends*, y no encajaría con sentirse sola. | Demasiados amigos => Sería *too many friends*.
s: *Few* es negativo: pocos, casi ninguno.
s: *A few* es positivo: unos cuantos.
s: *So she feels lonely* confirma el sentido negativo.
s: Con lo que no se cuenta pasa igual: *little time* y *a little time*.
clave: Una letra, *a*, cambia el sentido de la frase.
caza: Faux friends | *Actually* quiere decir [[actualmente => en realidad => Actualmente es *currently*.]]. *Library* es ((biblioteca)). *Sensible* es [[sensible => sensato => Sensible es *sensitive*.]]. *However* anuncia ((un contraste)). *Therefore* anuncia [[una causa => una consecuencia => La causa va con *because* o *due to*.]].

# exam-text
caso: Text: «The council has planted 200 trees. Nobody knows yet whether they will survive the summer.» Statement: *All the trees died in summer.*
r: What do you write? | Not stated | True => El texto no dice que murieran. | False => Tampoco lo niega: dice que no se sabe.
s: *False* es cuando el texto dice lo contrario.
s: *Not stated* es cuando el texto no lo dice.
s: Aquí nadie lo sabe todavía.
s: En el examen de tu comunidad puede no existir esta opción: mira el modelo.
clave: Que no lo diga no es lo mismo que decir que no.
caza: Paso a paso | Lo primero es sacar ((la idea general)). Para buscar un sinónimo de *huge*, un adjetivo, buscas [[un verbo => un adjetivo => Tiene que ser del mismo tipo.]]. Para comprobarlo, lo ((sustituyes en la frase)). En las respuestas abiertas usas [[las palabras del texto => tus palabras => Copiar baja la nota.]].

# tenses
caso: *I ___ (live) in Madrid since 2019.* Sigues viviendo allí.
r hueco: I [have lived/have been living/'ve lived/'ve been living] in Madrid since 2019.
s: Primera pregunta: ¿ha terminado? No, sigue.
s: *Since* marca el momento en que empezó.
s: Algo que empezó antes y sigue pide *present perfect*.
s: *I live since 2019* es el error más habitual: es la traducción palabra a palabra.
clave: Si dices «llevo» en español, en inglés es *have* más participio.
caza: Fix the message | I [[am knowing => have known => *Know* no va en *continuous*, y además es algo que sigue.]] Ana ((for ten years)). We [[have met => met => Hay una fecha cerrada: *in 2015*.]] in 2015. She ((works)) in a hospital, but today she [[works => is working => Está pasando ahora.]] at home. I haven't seen her ((since Monday)).

# past-stories
caso: *When I got to the station, the train ___ (leave).* No pudiste cogerlo.
r hueco: When I got to the station, the train [had left/'d left/had already left].
s: Hay dos pasados: llegar y salir.
s: ¿Cuál pasó antes? El tren salió antes de que llegaras.
s: Lo que ya había pasado va en *past perfect*: *had left*.
s: Con *left* a secas parecería que salió justo al llegar tú.
clave: El pasado del pasado es *had* más participio.
caza: A bad night | I [[watched => was watching => Es la acción larga, de fondo.]] a film when the lights ((went out)). I [[was going => went => Es una acción corta que sigue a otra.]] to the kitchen and saw that somebody ((had left)) the window open. While I ((was closing)) it, the cat [[was jumping => jumped => Un golpe: *past simple*.]] on me.

# future-forms
caso: Miras el cielo, negro. Dices lo que va a pasar.
r: Which one? | It's going to rain | It rains tomorrow => El presente simple es para horarios fijos, como los trenes. | It will be raining since noon => *Since* no va con el futuro.
s: Hay una prueba delante de tus ojos: las nubes.
s: Con pruebas o planes decididos, *be going to*.
s: *Will* es para lo que decides en el momento, o lo que crees sin prueba.
s: Mañana a esta hora: *I'll be flying to Rome*, *future continuous*.
clave: Lo ves venir, *going to*. Lo decides ahora, *will*.
caza: Plans | I'll call you when I [[will arrive => arrive => Detrás de *when* no va *will*.]]. This time tomorrow I ((will be lying)) on the beach. «The phone is ringing.» «I [[am going to => 'll => Lo decides en ese momento.]] get it.» As soon as she ((finishes)), we ((will leave)).

# conditionals-passive
caso: *If I ___ (know) the answer, I would tell you.* No la sabes.
r hueco: If I [knew] the answer, I would tell you.
s: No la sabes: es algo irreal ahora.
s: *Second conditional*: pasado en la parte de *if* y *would* en la otra.
s: Es pasado solo por la forma: habla del presente.
s: *If I would know* no existe.
clave: En la parte de *if*, nunca *would*.
caza: Three kinds | If it rains, we [[would stay => will stay => Es posible: *first conditional*.]] at home. If I ((were)) you, I would say sorry. If you had studied, you ((would have passed)). If I [[would have => had => *If* con irreal lleva pasado.]] more time, I would learn Chinese. If she [[knew => had known => Habla del pasado, que ya no se puede cambiar.]] it, she would have come yesterday.

# unless-wish
caso: Tienes un examen mañana y no has estudiado. Te arrepientes.
r hueco: I wish I [had studied/'d studied] more.
s: Lo que lamentas ya pasó.
s: *I wish* con algo del pasado pide *past perfect*.
s: Si fuera algo de ahora: *I wish I had more time*.
s: Si te molesta lo que hace otro: *I wish you would stop*.
clave: *Wish* da siempre un paso atrás en el tiempo.
vf: Unless and wish
+ «Unless you hurry, you'll be late» quiere decir que si no te das prisa llegarás tarde => *Unless* es *if not*.
- «Unless you don't hurry» es correcto para decir lo mismo => Lleva la negación dentro: sobraría una.
- «I wish I am taller» es correcto => Es irreal: *I wish I were taller*.

# passive-voice
caso: Pasa a pasiva: *They are building a new school.*
r hueco: A new school [is being built].
s: El objeto, *a new school*, pasa delante.
s: El tiempo es *present continuous*: *are building*.
s: *Be* hereda ese tiempo: *is being*. Singular, porque manda *school*.
s: Participio: *built*. No hace falta *by them*.
clave: Copia el tiempo en *be* y añade el participio.
caza: Passive repairs | The letter ((was written)) by my grandmother. English [[is spoke => is spoken => Hace falta el participio.]] all over the world. The work must [[finished => be finished => Tras un modal, *be* y participio.]] today. The bridge has [[being repaired => been repaired => *Have* pide *been*.]]. He ((was given)) a prize.

# reported-speech
caso: Ella dijo: *«I will call you tomorrow».* Lo cuentas una semana después.
r hueco: She said that she [would call me/'d call me] the next day.
s: *Said* está en pasado: todo da un paso atrás.
s: *Will* pasa a *would*.
s: *You* eras tú: *me*. Y *I* es ella: *she*.
s: *Tomorrow* ya no es mañana: *the next day*.
clave: Cambia el verbo, las personas y el tiempo.
caza: What they asked | He asked me where [[did I live => I lived => Ya no es una pregunta: sujeto y verbo.]]. She asked me ((if)) I was hungry. He told me [[to not worry => not to worry => El *not* va delante del *to*.]]. She [[said me => told me => *Say* no lleva persona sin *to*.]] the truth. They said they ((had seen)) the film.

# comparison-quantity
caso: Reescribe: *It was such a cold day that we stayed in.*
r hueco: The day was [so cold that] we stayed in.
s: *Such* va con nombre: *such a cold day*.
s: *So* va con adjetivo solo: *so cold*.
s: Al quitar *day* del grupo, cambia *such* por *so*.
s: El *that* se queda.
clave: ¿Hay un nombre detrás? *Such*. ¿Solo adjetivo? *So*.
caza: Comparing | This bag is [[more heavy => heavier => Los cortos llevan -er.]] than mine. She is ((as tall as)) her brother. It's the [[most bad => worst => *Bad, worse, the worst*.]] film I've ever seen. You aren't [[enough old => old enough => *Enough* va detrás del adjetivo.]] to drive. The more you practise, ((the better)) you get.

# rephrasing
caso: *«Let's go to the beach», said Tom.* Empieza por *Tom suggested…*
r hueco: Tom suggested [going to the beach/that we should go to the beach/we should go to the beach/that we go to the beach/that they should go to the beach].
s: *Suggest* no lleva *to*.
s: Lo más corto es *suggest* más -ing.
s: También vale *suggested that we should go*.
s: Comprueba: mismo sentido y una sola pieza cambiada.
clave: Cada verbo de decir trae su propia construcción: apréndela pegada a él.
caza: Six families | I started playing the piano six years ago: I [[play => have played => Sigue: *present perfect*.]] the piano for six years. People say he is rich: he ((is said to be)) rich. I didn't bring an umbrella, so I got wet: if I ((had brought)) one, I [[wouldn't get => wouldn't have got => Los dos pasados: *third conditional*.]] wet. «Sorry I'm late»: she apologised [[to be => for being => *Apologise for* más -ing.]] late.

# relative-modals
caso: Une: *That's the girl. Her brother plays in our team.*
r hueco: That's the girl [whose] brother plays in our team.
s: *Her* es posesivo: de ella.
s: El relativo posesivo es *whose*.
s: Detrás va el nombre sin artículo: *whose brother*.
s: Al ponerlo desaparece *her*.
clave: *Whose* sustituye a *his*, *her* o *their*.
caza: Glue | The book [[who => that => *Who* es para personas.]] I'm reading is great. The town ((where)) I was born is small. My father, [[that => who => Entre comas no se usa *that*.]] is a chef, cooks every Sunday. The man ((who)) called you left a message. The film [[what => which => *What* quiere decir lo que.]] we saw was boring.

# modal-verbs
caso: Un cartel del museo dice: *Entrada gratuita*.
r: Which sentence is right? | You don't have to pay | You mustn't pay => Querría decir que está prohibido pagar. | You can't pay => Querría decir que no es posible pagar.
s: *Mustn't*: prohibido.
s: *Don't have to*: no hace falta, pero puedes.
s: En español los dos pueden sonar parecido con «no tienes que».
clave: *Mustn't* prohíbe. *Don't have to* dice que no hace falta.
caza: How sure are you? | The lights are off. They [[must => can't => Es seguro que no.]] be at home. She got full marks. She ((must have)) studied a lot. The ground is wet. It must [[rain => have rained => Es una deducción sobre algo que ya ha pasado.]]. You look tired. You ((should)) go to bed. He might [[to come => come => Los modales van sin *to*.]] later.

# ing-or-to
caso: *He stopped to smoke* y *He stopped smoking*.
r: What's the difference? | Paró para fumar; dejó de fumar | Dejó de fumar; paró para fumar => Con *to* es la finalidad: se detuvo para fumar. | Las dos quieren decir lo mismo => Son casi contrarias.
s: *Stop to do*: te detienes para hacer algo.
s: *Stop doing*: dejas de hacerlo.
s: Con *remember* pasa algo parecido: *remember to lock* es acordarse antes; *remember locking*, recordarlo después.
clave: -ing mira hacia atrás. *To* mira hacia delante.
caza: Choose one | I enjoy [[to swim => swimming => *Enjoy* pide -ing.]]. She decided ((to leave)). I'm looking forward to [[see => seeing => Ese *to* es preposición.]] you. He is good at ((drawing)). Remember [[locking => to lock => Es algo que tienes que hacer.]] the door when you go out. I'd like ((to help)).

# vocabulary
caso: *He was very ___ (care) and broke the glass.*
r hueco: He was very [careless] and broke the glass.
s: Hace falta un adjetivo: va detrás de *was very*.
s: De *care* salen dos: *careful* y *careless*.
s: Rompió el vaso: no tuvo cuidado. *Careless*.
s: El sentido decide el final: -ful es con, -less es sin.
clave: Primero qué tipo de palabra falta, después si es positiva o negativa.
caza: Families | The opposite of *possible* is ((impossible)). The opposite of *legal* is [[unlegal => illegal => Ante l, il-.]]. The noun from *happy* is ((happiness)). She speaks very [[quick => quickly => Dice cómo habla: adverbio.]]. The opposite of *honest* is [[unhonest => dishonest => Lleva dis-.]]. *Readable* means ((easy to read)).

# phrasal-verbs
caso: *We've ___ milk. Can you buy some?* No queda leche.
r hueco: We've run [out of] milk. Can you buy some?
s: *Run out of*: quedarse sin algo.
s: Son tres piezas: si quitas *of*, no puede llevar objeto.
s: Las otras que salen mucho: *give up*, dejar; *put off*, aplazar; *look forward to*, tener ganas.
clave: Un *phrasal verb* se aprende entero, con todas sus piezas.
caza: Look, make, do | I'm looking [[after => for => *Look after* es cuidar.]] my keys. She looks ((after)) her little brother. I have to [[make => do => Los deberes se hacen con *do*.]] my homework. Don't ((make)) a mistake. He gave [[off => up => *Give up* es dejar un hábito.]] smoking. We ((took)) a photo.

# confusing-words
caso: *I ___ the bus and ___ my phone at home.* Perdiste el bus y olvidaste el móvil.
r: Which two verbs? | missed / left | lost / forgot => El bus no se te cae del bolsillo, y con un lugar no se usa *forget*. | missed / forgot => Con *at home* se dice *left*.
s: *Miss* es no llegar a tiempo, y también echar de menos.
s: *Lose* es no encontrar algo.
s: *Leave* es dejar algo en un sitio.
s: *I forgot my phone* vale si no dices dónde.
clave: Dejar en un sitio, *leave*. No llegar a tiempo, *miss*.
caza: Sounds and pairs | *Worked* ends with the sound ((/t/)). *Wanted* ends with [[/t/ => /ɪd/ => Detrás de t o d se añade una sílaba.]]. She ((earns)) a lot of money. We [[won => beat => Se gana un partido, pero se vence a alguien.]] the other team. Can you [[borrow => lend => *Lend* es prestar y *borrow*, pedir prestado.]] me a pen? *Though* rhymes with ((go)).

# writing
caso: Un ensayo de opinión empieza así: *«There are advantages and disadvantages. I will talk about them.»*
r: What's missing? | La opinión del autor | Un dato con cifras => Puede ayudar, pero no es lo que falta. | Una pregunta al lector => Es un adorno, no la tesis.
s: Es un ensayo de opinión: la tuya va en el primer párrafo.
s: Segundo y tercero: un argumento cada uno, con ejemplo.
s: Cuarto: la conclusión, con otras palabras.
s: En uno de a favor y en contra, en cambio, tu opinión espera al final.
clave: Opinión, primero. A favor y en contra, al final.
caza: Hinges | ((Although)) it was raining, we went out. Despite [[it was raining => the rain => *Despite* va con nombre o -ing.]], we went out. It was raining. ((However,)) we went out. *However* lleva [[punto detrás => coma detrás => Y empieza frase.]]. In spite of [[be => being => Preposición: -ing.]] tired, she finished.

# emails-letters
caso: Escribes a una directora que no conoces para pedir información.
r: How do you start? | Dear Sir or Madam, | Hi there, => Es para un amigo. | Hello Mrs Director, => El cargo no se usa así en inglés.
s: Registro formal: sin formas cortas, *I am* y no *I'm*.
s: Primera frase: *I am writing to ask about…*
s: Cierre: *I look forward to hearing from you.*
s: Si empiezas con *Dear Sir or Madam*, acabas con *Yours faithfully*. Con el apellido, *Yours sincerely*.
clave: El saludo y la despedida van en pareja.
caza: Repeated mistakes | People [[is => are => *People* es plural.]] worried about the climate. [[Is => It is => El sujeto no se puede quitar.]] important to sleep well. I need some ((information)). She gave me [[an advice => some advice => *Advice* no se cuenta.]]. He ((likes)) football. I have [[three informations => three pieces of information => *Information* no tiene plural.]].

# mediation
caso: Un amigo inglés alérgico a los frutos secos va a una cafetería. La carta explica la historia del local, los horarios y los ingredientes de cada tarta.
r: What do you tell him? | Which cakes have nuts | La historia del local => No le sirve para elegir. | Everything on the menu => Tendría que buscar él lo que le importa.
s: Pregunta: ¿qué necesita esta persona?
s: Quita lo demás.
s: Dilo con tus palabras: *The carrot cake has walnuts, but the lemon one is safe.*
s: Si algo no existe allí, explícalo: *It's a kind of…*
clave: No traduces un texto: ayudas a alguien.
vf: In the middle
+ «Tener lugar» no se traduce palabra por palabra => Es *take place*.
- En una mediación se da tu opinión => Se transmite lo que dice el texto.
+ Para una tortilla puedes decir «a Spanish omelette with potatoes» => Explica lo que allí no se conoce así.

# data-politeness
caso: En 2015 el precio era de 20 €. En 2025, de 30 €.
r hueco: The price rose [by] 10 euros.
s: *By* dice cuánto ha cambiado: 10 €.
s: *To* dice hasta dónde: *rose to 30 euros*.
s: Los dos números son verdad, pero no son el mismo dato.
clave: *By*, la diferencia. *To*, el final.
caza: Numbers and manners | Half [[of the students is => of the students are => El verbo va con *students*.]] at home. More ((than)) 60 % voted. One in three [[student => students => Uno de cada tres: plural.]] walks to school. ((Could you)) open the window, please? *I want a coffee* sounds [[polite => rude => Mejor *I'd like a coffee, please*.]]. I'm afraid ((I can't come)).
`);
