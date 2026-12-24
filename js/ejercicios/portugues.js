/* Ejercicios de Portugués. El formato, en js/ejercicios.js. */
EJER('portugues', String.raw`
# leitura
caso: *Achei o polvo esquisito, mas gostei.*
r: ¿Qué quiere decir? | El pulpo me pareció raro, pero me gustó | El polvo me pareció exquisito, pero me gustó => *Polvo* es pulpo y *esquisito*, raro. | Encontré un pulpo exquisito, y me gustó => *Esquisito* no es bueno: es extraño.
s: *Achar* es encontrar o parecer.
s: *Polvo*: pulpo. El polvo es *pó*.
s: *Esquisito*: raro. Exquisito sería *delicioso*.
s: La pista está en *mas*: anuncia un contraste.
clave: Si la palabra es igual que en español y el contraste no encaja, es un falso amigo.
vf: Responder bem
+ «Embora» quiere decir aunque => Lo que sigue va en conjuntivo.
- «Uma rua larga» es una calle larga => Es ancha. Larga se dice *comprida*.
- En una respuesta abierta se copia la frase del texto => Se contesta con tus palabras.

# palavras-que-viram
caso: *Está doente. ___, foi trabalhar.*
r: ¿Qué conector encaja? | No entanto | Portanto => Es por lo tanto: iría si se hubiera quedado en casa. | Já que => Es ya que: introduce la causa.
s: Está enfermo y va a trabajar: las dos ideas chocan.
s: *No entanto*, sin embargo.
s: *Portanto* y *logo* anuncian la consecuencia.
s: *Já que* y *como*, la causa.
clave: Primero decide si las ideas chocan o si una lleva a la otra.
caza: Do espanhol ao português | Puerta es ((porta)). Hijo es [[hijo => filho => La h- del español suele ser f-.]]. Fuego es ((fogo)). Hacer es [[hacer => fazer => Otra vez f-.]]. Cielo es [[cielo => céu => Sin diptongo.]]. Noche es ((noite)).

# tempos
caso: Dices que has estudiado esta mañana, una sola vez.
r hueco: [Estudei] esta manhã.
s: *Tenho estudado* no es he estudiado: es vengo estudiando, muchas veces hasta hoy.
s: Una acción terminada va en pretérito: *estudei*.
s: Vale aunque sea de hoy.
s: *Tenho estudado muito este mês* sí es correcto.
clave: Una vez, *estudei*. Repetido hasta ahora, *tenho estudado*.
caza: Ser, estar, ficar e companhia | A biblioteca [[está => fica => Para dónde está un edificio se usa *ficar*.]] no centro. Gosto [[música => de música => *Gostar* pide *de*.]]. Preciso ((de)) ajuda. Ela disse que [[está => estava => Un paso atrás.]] cansada. Disse que vinha ((no dia seguinte)).

# futuro-conjuntivo
caso: *Quando ___ (chegar) a casa, telefono-te.* Aún no has llegado.
r hueco: Quando [chegar] a casa, telefono-te.
s: Aún no ha pasado: con *quando*, futuro do conjuntivo.
s: Sale de *chegaram* sin -am: *chegar*.
s: En los regulares coincide con el infinitivo.
s: En los irregulares, no: *quando tiver*, *quando for*, *quando vier*.
clave: Tercera del plural del pasado, sin -am.
caza: Três momentos | Se [[tenho => tiver => Con *se* y futuro, futuro do conjuntivo.]] tempo, vou. Espero que ((fales)) com ela. Se eu ((falasse)) chinês, viajava mais. Quando ela [[venha => vier => Con *quando*, no presente.]], jantamos. Assim que [[puede => puder => De *puderam*.]], ligo.

# conjuntivo
caso: *Se eu ___ (ter) dinheiro, comprava uma casa.* No lo tienes.
r hueco: Se eu [tivesse] dinheiro, comprava uma casa.
s: Es irreal: imperfeito do conjuntivo.
s: Sale de *tiveram*: *tive-sse*.
s: En la otra parte, condicional o imperfeito: *compraria*, *comprava*.
s: *Se tiver* querría decir que es posible.
clave: Posible, *se tiver*. Imaginado, *se tivesse*.
caza: Talvez, embora e ordens | Talvez ela [[vem => venha => *Talvez* pide conjuntivo.]]. Embora [[chove => chova => *Embora* también.]], saímos. Digo isto para que ((saibas)). A un amigo: ((fala)) mais alto. A un amigo, en negativo: não [[fala => fales => Lo negativo va en conjuntivo.]] alto. A un desconocido: ((fale)) mais devagar.

# infinitivo-pronomes
caso: *Trouxe os documentos para vocês ___ (assinar).*
r hueco: Trouxe os documentos para vocês [assinarem].
s: El infinitivo tiene su propio sujeto: *vocês*.
s: Es el infinitivo pessoal: *assinar* más -em.
s: Así no hace falta *para que* con conjuntivo.
s: Con nosotros: *para assinarmos*. Contigo: *para assinares*.
clave: Un infinitivo con persona: no existe en español.
caza: Passiva e pessoas | A casa foi [[construído => construída => Concuerda con *casa*.]] pelo avô. O livro foi escrito [[para => por => El agente va con *por*.]] ela. A carta foi lida ((pela)) professora. É melhor nós [[sair => sairmos => Sujeto propio: *-mos*.]] agora. Antes de ((partires)), liga-me.

# contracoes
caso: *Estou ___ (em + a) praia e gosto ___ (de + este) lugar.*
r: ¿Qué falta? | na / deste | no / deste => *Praia* es femenino: *na*. | na / de este => La contracción es obligatoria.
s: *Em* y *a*: *na*.
s: *De* y *este*: *deste*.
s: *Por* y *o*: *pelo*. *A* y *a*: *à*.
s: Aquí no se puede elegir: siempre se sueldan.
clave: Si ves preposición y artículo separados, sospecha.
caza: Com artigo | [[Meu irmão => O meu irmão => En Portugal el posesivo lleva artículo.]] vive em Braga. O carro ((dela)) é azul. ((Este)) livro que tenho na mão é bom. Vou [[a a => à => Se funden, con acento grave.]] escola. Passo ((pelo)) parque. Penso [[em ele => nele => Se sueldan.]].

# lugar-do-pronome
caso: *Vou comprar o bolo.* Sustituye *o bolo* por un pronombre.
r hueco: Vou [comprá-lo].
s: El pronombre va detrás, con guion.
s: *Comprar* acaba en -r: la pierde, y *o* pasa a *lo*.
s: La vocal se marca: *comprá-lo*.
s: Con *compram*: *compram-no*.
clave: Tras -r, -s, -z: *lo*. Tras nasal: *no*.
caza: Quem atrai o pronome | [[Me chamo => Chamo-me => No se empieza con pronombre.]] Rita. Não ((me chamo)) Rita. Não [[vi-o => o vi => *Não* lo atrae hacia delante.]]. Já ((te disse)). Ela [[me deu => deu-me => Sin nada que atraiga, detrás.]] um livro. Quem ((te disse)) isso?

# lexico
caso: *Meti água na entrevista.*
r: ¿Qué pasó? | Metió la pata | Se le cayó un vaso => Es la traducción palabra por palabra. | Bebió mucha agua => No habla de beber.
s: *Meter água* es equivocarse, meter la pata.
s: *Entrevista* es entrevista: de esa fíate.
s: Otras: *estar-se nas tintas*, pasar de todo; *um bicho de sete cabeças*, algo dificilísimo.
clave: Una expresión se aprende entera.
caza: Regras de tradução | Canción es ((canção)). Viaje es [[o viagem => a viagem => Las palabras en -agem son femeninas.]]. Llave es ((chave)). Trabajo es [[trabajo => trabalho => La j española es a menudo lh.]]. Lo contrario de *feliz* es ((infeliz)). *Tenho saudades de ti* es ((te echo de menos)). Llover es [[llover => chover => Ll- es ch-.]].

# temas-de-hoje
caso: *Chumbei no exame de condução.*
r: ¿Qué le ha pasado? | Ha suspendido | Ha aprobado => Aprobar es *passar*. | Ha copiado => Copiar es *copiar* o *cabular*.
s: *Chumbar* es suspender. *Chumbo* es plomo.
s: *Exame de condução* es el del carné.
s: En el instituto se usa igual.
clave: *Passar*, aprobar. *Chumbar*, suspender.
caza: Ambiente e ecrãs | El calentamiento global es ((o aquecimento global)). La basura es [[a basura => o lixo => Masculino.]]. En Portugal el móvil es ((o telemóvel)); en Brasil, [[o móvel => o celular => *Móvel* es mueble.]]. La pantalla es ((o ecrã)). Unas prácticas son [[as práticas => o estágio => *Estágio* es masculino.]].

# escrita
caso: *Quero ir, ___ não tenho ___ dinheiro.*
r: ¿Qué falta? | mas / mais | mais / mas => *Mas* es pero y *mais*, más. | mas / mas => La segunda es más.
s: *Mas*: pero.
s: *Mais*: más.
s: Suenan parecido y se confunden mucho por escrito.
clave: La i suma: *mais* es más.
caza: Plurais e comparações | Un pan, dos ((pães)). Una mano, dos [[mães => mãos => *Mães* son las madres.]]. Una canción, dos ((canções)). Un animal, dos [[animales => animais => -al pasa a -ais.]]. Ela é mais alta [[que de => do que => *Mais… do que*.]] eu. Este é [[mais bom => melhor => Irregular.]]. É tão alto ((como)) o pai.

# planear-um-texto
caso: Te piden 150 palabras sobre los exámenes. Empiezas: *«Vou falar sobre os exames, que é um tema muito importante».*
r: ¿Qué falla en esa frase? | No dice ninguna opinión | Está en futuro => El tiempo no es el problema. | Es demasiado corta => Puede ser corta y buena.
s: Vale para cualquier tema: no dice nada.
s: Mejor: *Hoje em dia, os exames medem a memória, mas não o esforço.*
s: Ya hay tema, tesis y un contraste.
s: Después, dos razones con ejemplo y un cierre.
clave: Si la primera frase sirve para cualquier redacción, cámbiala.
caza: Dobradiças | Para sumar: ((além disso)). Para el contraste: [[portanto => no entanto => *Portanto* es consecuencia.]]. Para cerrar: ((em conclusão)). La mayor parte de las palabras va en [[a introdução => o desenvolvimento => Ahí están las razones.]].

# redacao
caso: *Estimada senhora, quero que me envies informação.*
r: ¿Cuál es la versión formal? | Gostaria que me enviasse informação | Quero que me envies informação já => Sigue tratando de tú y suena a orden. | Manda-me informação, por favor => Es de tú.
s: Registro formal: tercera persona.
s: *Quero* suena seco: *gostaria de* o *gostaria que*.
s: Saludo: *Exma. Senhora*. Despedida: *Com os melhores cumprimentos*.
s: No mezcles tú y usted en la misma carta.
clave: Formal: verbo en tercera y condicional.
caza: O que delata o espanhol | Gosto [[as praias => das praias => Falta *de*, soldado al artículo.]]. Tenho [[mucho => muito => Se escribe con i.]] sono. É verdade que é caro; ((no entanto)), vale a pena. Se ((tiveres)) dúvidas, escreve-me. A casa [[de o => do => Se sueldan.]] meu tio.
`);
