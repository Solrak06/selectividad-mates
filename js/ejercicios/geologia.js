/* Ejercicios de Geología. El formato, en js/ejercicios.js. */
EJER('geologia', String.raw`
# trabajo-geologico
gen: escala-mapa
caza: Tres dibujos del mismo terreno | El corte geológico enseña el terreno [[desde arriba => de lado => Desde arriba lo enseña el mapa.]]. El mapa geológico pinta de cada color ((la roca que aflora)), quitando el suelo y las plantas. La columna estratigráfica ordena los estratos con el más antiguo [[arriba => abajo => Se dibujan en el orden en que se depositaron.]] y enseña su ((espesor)). Un yacimiento de fósiles único es ((patrimonio geológico)). Para ver los minerales de una roca se usa [[el GPS => el microscopio petrográfico => El GPS solo dice dónde estás.]].

# leer-mapa
caso: En un mapa, una franja central es del Jurásico y las dos bandas de fuera, del Cretácico. El Jurásico es más antiguo.
r: ¿Qué pliegue es? | Un anticlinal | Un sinclinal => Tendría en el centro la capa más joven. | Una falla => Las capas se repiten a los dos lados, como en un espejo: es un pliegue.
s: Las capas se repiten a los lados de un eje: es un pliegue que la erosión ha cortado.
s: Mira la edad del centro. El Jurásico es más antiguo que el Cretácico.
s: Las capas antiguas estaban debajo. Si asoman en el centro es porque el pliegue las subió: anticlinal.
clave: Viejo en el centro, anticlinal. Joven en el centro, sinclinal.
vf: Capas inclinadas
+ El buzamiento es el ángulo que forma la capa con la horizontal => Una capa horizontal tiene buzamiento 0° y una vertical, 90°.
- La dirección de una capa es hacia donde se inclina => Es la línea horizontal que se puede dibujar en ella. La inclinación es perpendicular a esa línea.
- Una capa vertical dibuja en el mapa una línea que sigue las curvas de nivel => Dibuja una recta que corta el relieve sin desviarse. La que sigue las curvas de nivel es la horizontal.

# tectonica
caso: Tras un terremoto en Japón, una estación al otro lado del planeta recibe ondas P, pero no ondas S.
r: ¿Qué han encontrado por el camino? | Una capa líquida | Una capa muy dura => Las ondas S cruzan los sólidos, y más deprisa cuanto más rígidos. | Un hueco vacío => Tampoco habrían pasado las P.
s: Las ondas P comprimen y estiran: cruzan sólidos y líquidos.
s: Las S mueven el material de lado. Un líquido no vuelve a su sitio al moverlo así: no las deja pasar.
s: Las S han desaparecido y las P no. En medio hay algo líquido: el núcleo externo.
clave: Nadie ha bajado hasta el núcleo. Lo sabemos por lo que le pasa a las ondas.
caza: Lo que hay debajo | La capa más grande de la Tierra es [[la corteza => el manto => Ocupa más de cuatro quintas partes. La corteza es finísima, como la piel de una manzana.]]. El núcleo externo es ((líquido)) y el interno, [[gaseoso => sólido => La presión es tan grande que el hierro no se funde.]]. Una placa es un trozo de ((litosfera)), que incluye la corteza y [[el núcleo => la parte de arriba del manto => Corteza y manto rígido se mueven juntos.]]. Las placas se mueven sobre todo porque ((la parte que se hunde tira del resto)).

# bordes
caso: Una costa tiene una fosa muy profunda en el mar, una fila de volcanes paralela en tierra y terremotos cada vez más hondos hacia el interior.
r: ¿Qué borde de placas es? | Convergente con subducción | Divergente => Habría una dorsal con basalto y terremotos poco profundos. | Transformante => No tendría volcanes ni fosa. | Choque de continentes => Habría montañas muy altas, pero no fosa.
s: La fosa marca el sitio donde una placa se dobla y se hunde.
s: Los terremotos más hondos hacia el interior dibujan la placa que baja: es el plano de Benioff.
s: Esa placa suelta agua al hundirse, el manto de encima se funde y salen volcanes.
s: Es lo que ocurre en los Andes.
clave: Fosa, volcanes y terremotos cada vez más hondos: subducción.
caza: Cuatro bordes | En una dorsal las placas ((se separan)) y sale [[granito => basalto => El granito se forma en el interior de los continentes.]]. Si chocan dos continentes [[uno se hunde => se pliegan y forman montañas => La corteza continental es demasiado ligera para hundirse.]], como en ((el Himalaya)). En un borde transformante [[se crea litosfera => ni se crea ni se destruye => Las placas solo se rozan.]]. Allí son frecuentes ((los terremotos)).

# pruebas-placas
caso: A 200 km de una dorsal, la roca del fondo del mar tiene 10 millones de años.
r num: ¿A qué velocidad se ha alejado de ella, en cm al año? | 2 | cm/año
s: Esa roca se formó en la dorsal y desde entonces ha viajado 200 km.
s: En centímetros: $200\ \text{km}=2\cdot10^{7}$ cm.
s: $\dfrac{2\cdot10^{7}}{10^{7}\ \text{años}}=2$ cm al año. Es lo que crecen tus uñas en medio año.
s: El otro lado se aleja igual: el océano se abre 4 cm al año.
clave: Distancia a la dorsal entre edad: así se mide la velocidad de una placa.
vf: Pruebas y puntos calientes
+ Las islas de Hawái son más viejas cuanto más lejos del volcán activo => La placa se mueve sobre un punto caliente que está quieto.
- El fondo del océano es más antiguo cerca de la dorsal => Ahí acaba de formarse. Lo más viejo está lejos.
- Los volcanes de Hawái están en un borde de placa => Están en medio de la placa del Pacífico: por eso hizo falta otra explicación.
+ Las bandas magnéticas son simétricas a los dos lados de la dorsal => Las rocas de cada lado se formaron a la vez y guardan el mismo campo.

# pliegues-fallas
caso: En una carretera ves una capa cortada por una falla inclinada. El bloque que está encima del plano de falla ha bajado.
r: ¿Qué falla es y qué fuerza la hizo? | Normal, por estiramiento | Inversa, por compresión => En la inversa el bloque de encima sube. | De desgarre, por cizalla => Los bloques se moverían en horizontal.
s: Localiza el plano inclinado y cuál de los bloques se apoya encima.
s: Ese bloque ha bajado respecto al otro.
s: Para que baje tiene que haber hueco: el terreno se ha estirado.
s: Es una falla normal. Aparece donde las placas se separan.
clave: Baja el de encima, normal y estiramiento. Sube, inversa y compresión.
caza: Doblar o romper | Una roca se dobla si está ((caliente y a mucha presión)). Cerca de la superficie es más fácil que [[se doble => se rompa => Fría y con poca presión se comporta de forma frágil.]]. Un pliegue con forma de arco, abierto hacia abajo, es [[un sinclinal => un anticlinal => El sinclinal tiene forma de cuenco.]]. Una grieta en la que los bloques no se han movido es ((una diaclasa)). La falla de San Andrés es [[inversa => de desgarre => Los dos lados se deslizan en horizontal.]].

# minerales-rocas
caso: Tienes un mineral transparente. No se raya con una navaja, pero él sí raya el vidrio. No burbujea con ácido.
r: ¿Cuál es? | Cuarzo | Calcita => Se raya con la navaja y burbujea con el ácido. | Yeso => Se raya con la uña. | Halita => Es blanda y sabe a sal.
s: Una navaja tiene una dureza de unos 5,5 en la escala de Mohs. No lo raya: es más duro.
s: Raya el vidrio, que está también en torno a 5,5. Es más duro: pasa de 5,5.
s: No burbujea con el ácido: se descarta la calcita.
s: El cuarzo tiene dureza 7. Encaja con todo.
clave: Con una uña, una moneda, una navaja y un trozo de vidrio ya puedes ordenar la dureza.
caza: Qué es un mineral | Un mineral es un sólido ((natural e inorgánico)), con ((una composición y una estructura definidas)). El granito es [[un mineral => una roca => Está hecho de cuarzo, feldespato y mica.]]. El diamante y el grafito tienen [[distinta composición => distinta estructura => Los dos son carbono puro: son polimorfos.]]. El grupo de minerales más abundante de la corteza es el de los [[carbonatos => silicatos => Oxígeno y silicio son los elementos más abundantes.]]. El color de la raya ((es más fiable que el del mineral)).

# igneas
caso: Una roca clara tiene cristales de medio centímetro que se ven a simple vista: cuarzo, feldespato y mica.
r: ¿Cómo se formó? | Despacio, en el interior | Deprisa, en la superficie => No habría dado tiempo a que crecieran los cristales. | En el fondo de un lago => Tendría granos sueltos pegados, no cristales encajados.
s: Los cristales están encajados unos en otros: crecieron a partir de un magma. Es ígnea.
s: Son grandes: tuvieron tiempo. El magma se enfrió despacio, así que estaba bajo tierra. Es plutónica.
s: Es clara y lleva cuarzo: el magma era ácido, con mucha sílice.
s: Es un granito. El mismo magma, enfriado deprisa en la superficie, daría riolita.
clave: El tamaño del cristal cuenta dónde se enfrió; el color, de qué magma venía.
vf: Magmas
+ Un magma con mucha sílice es más viscoso => Le cuesta fluir, atrapa los gases y da erupciones explosivas.
- El basalto es la versión plutónica del gabro => Es al revés: el basalto es volcánico y el gabro, plutónico.
+ Al enfriarse un magma, los primeros minerales que se forman son ricos en hierro y magnesio => Lo que queda líquido es cada vez más rico en sílice.
- La obsidiana tiene cristales muy grandes => Se enfría tan deprisa que no le da tiempo a formar ninguno: es un vidrio.

# sedimentarias-metamorficas
caso: Una roca tiene láminas brillantes de mica, todas paralelas. No quedan restos de fósiles.
r: ¿De qué tipo es? | Metamórfica | Sedimentaria => Las capas serían de granos o de barro, no de cristales de mica alineados. | Ígnea plutónica => Sus cristales no estarían alineados.
s: Láminas paralelas de mica: es foliación.
s: La mica se orienta en perpendicular a la presión que aplastó la roca.
s: Esa presión y el calor formaron minerales nuevos sin fundir la roca: metamorfismo.
s: Es un esquisto. Pudo empezar siendo una arcilla.
clave: Foliación quiere decir presión en una dirección.
caza: De arena a roca | Un sedimento se convierte en roca por ((compactación y cementación)). Los fósiles aparecen casi siempre en rocas [[ígneas => sedimentarias => Un magma los quemaría.]]. Las rocas metamórficas se forman [[al fundirse => sin llegar a fundirse => Si se funde, lo que sale es una roca ígnea.]]. Si una caliza sufre metamorfismo se convierte en [[cuarcita => mármol => La cuarcita sale de la arenisca.]]. La pizarra viene de ((la arcilla)). Cualquier roca puede convertirse en ((cualquier otra)).

# procesos-externos
caso: En lo alto de la sierra, al pie de una pared de granito, hay un montón de trozos con aristas afiladas. Por la noche hiela y por el día no.
r: ¿Qué ha roto la pared? | El agua al helarse en las grietas | El agua al disolver el granito => El granito casi no se disuelve, y los trozos no tendrían aristas. | Un río => Los cantos estarían redondeados.
s: De día el agua entra en las grietas. De noche se congela.
s: Al helarse ocupa un 9 % más y empuja: la grieta se abre un poco.
s: Tras cientos de noches se suelta el trozo. Es la gelifracción.
s: Las aristas están afiladas porque apenas ha viajado: ha caído al pie.
clave: Afilado, cerca de casa. Redondeado, muchos kilómetros de río.
vf: El viaje de una piedra
- Meteorización y erosión son lo mismo => La meteorización rompe la roca en su sitio. La erosión se lleva los trozos.
+ En un clima cálido y húmedo domina la meteorización química => El agua y el calor aceleran las reacciones.
- Las raíces de un árbol no pueden romper una roca => Entran en las grietas y hacen de cuña al crecer: es meteorización biológica.

# rio
gen: caudal-rio
caso: Un meandro de un río se desplaza unos metros cada década. Quieres construir una casa y puedes elegir entre las dos orillas de la curva.
r: ¿Cuál es peor? | La de fuera | La de dentro => Ahí el agua va más despacio y deja arena: la orilla crece. | Las dos igual => El agua no va a la misma velocidad en los dos lados.
s: En una curva el agua va más deprisa por fuera: la inercia la lleva hacia esa orilla.
s: Rápida, erosiona: come la orilla de fuera y la deja en escarpe.
s: Por dentro va despacio y suelta la arena.
s: El meandro se desplaza hacia fuera, hacia la casa.
clave: Agua rápida, se lleva. Agua lenta, deja.
caza: De la montaña al mar | En la montaña el río corta hacia abajo y hace un valle en [[U => V => La U la hacen los glaciares.]]. Primero deposita [[lo más fino => lo más grueso => Es lo que más cuesta mover: al perder fuerza, lo suelta antes.]]. Donde sale de la montaña al llano forma ((un abanico aluvial)). Si en la desembocadura deja más de lo que el mar se lleva, hay ((un delta)); si no, [[una terraza => un estuario => Una terraza es un antiguo fondo del río que ha quedado alto.]].

# hielo-viento-mar
caso: Un valle tiene fondo ancho y paredes casi verticales. En su final hay un montón de rocas de todos los tamaños mezcladas con barro.
r: ¿Quién lo hizo? | Un glaciar | Un río => El valle sería en V y los sedimentos estarían ordenados por tamaños. | El viento => Solo puede con la arena y el polvo.
s: El perfil en U es de algo ancho y pesado que empuja el fondo y los lados a la vez: hielo.
s: El hielo lleva todo junto, desde barro hasta bloques, y al fundirse lo suelta sin ordenar.
s: Ese montón es una morrena.
clave: Sin ordenar, hielo. Ordenado, agua o viento.
caza: Viento y mar | El viento solo levanta [[bloques => arena y polvo => El aire es mucho menos denso que el agua.]]. Una duna avanza porque la arena ((sube por la cara suave y cae por la otra)). El polvo muy fino que se acumula lejos es ((el loess)). Las olas socavan la base de un acantilado y este [[avanza hacia el mar => retrocede => La parte de arriba se queda sin apoyo y cae.]]. Un arco que se derrumba deja ((un pilar)). Un tómbolo es una lengua de arena que une [[dos acantilados => una isla con la costa => La isla frena las olas y la arena se queda detrás.]].

# karst
caso: En una región de caliza apenas hay ríos en la superficie, aunque llueve mucho. De pronto, al pie de un monte, sale un río entero.
r: ¿Dónde estaba el agua? | Bajo tierra, por conductos en la caliza | Bajo tierra, entre granos de arena => La región es de caliza. | Se evaporaba antes de correr => Entonces no saldría un río.
s: La lluvia coge dióxido de carbono del aire y del suelo y se vuelve algo ácida.
s: Esa agua disuelve la caliza por las grietas y las va ensanchando: conductos, cuevas y simas.
s: La lluvia se cuela y viaja por dentro. Donde encuentra una salida, brota: es una surgencia.
clave: Donde la roca se disuelve, el paisaje está por dentro.
vf: Cuevas
- Las estalactitas crecen desde el suelo => Cuelgan del techo. Las del suelo son las estalagmitas.
+ Al gotear, el agua pierde dióxido de carbono y deja caliza => Es la reacción contraria a la que hizo la cueva.
+ Una dolina es un hundimiento con forma de embudo => Aparece donde la caliza se disuelve más o donde se cae el techo de una cueva.
- Las cárcavas se forman en granito => Se forman en arcillas y margas, blandas, con lluvias fuertes y poca vegetación.

# tiempo-geologico
caso: En un corte hay tres estratos plegados, A, B y C. Un dique recto, sin plegar, corta los tres. Encima, un estrato D horizontal tapa el conjunto y el dique no lo atraviesa.
r: ¿En qué orden pasó? | Depósito, plegamiento, dique, erosión y D | Depósito, dique, plegamiento, erosión y D => Si el dique fuera anterior al plegamiento, estaría doblado con las capas. | Depósito, plegamiento, erosión, D y dique => Entonces el dique cortaría también a D.
s: A, B y C se depositaron horizontales, con el de abajo primero.
s: Están doblados: el plegamiento vino después.
s: El dique corta las capas ya plegadas: es más joven que el pliegue.
s: D está horizontal y tapa todo: antes la erosión lo dejó plano. Esa superficie es una discordancia angular.
clave: Empieza por lo de abajo y pregunta a cada elemento a quién corta y quién lo tapa.
caza: Reglas para leer | En una serie sin deformar, el estrato más antiguo está ((abajo)). Los estratos se depositan [[inclinados => horizontales => Si están inclinados, algo los movió después.]]. Una falla es [[más antigua => más joven => Para cortar una capa, la capa tiene que existir.]] que las capas que corta. Una discordancia indica ((un tiempo del que no hay registro)): o no se depositó nada o [[se fundió => lo quitó la erosión => Es una página arrancada.]].

# datacion
gen: edad-roca
caso: Un estrato con ammonites está entre dos capas de ceniza volcánica. La de abajo tiene 160 millones de años y la de arriba, 150.
r: ¿Qué sabes de la edad del estrato? | Entre 150 y 160 millones de años | 155 millones de años exactos => La media no es un dato: pudo depositarse en cualquier momento del intervalo. | No se puede saber nada => Las dos cenizas lo encierran.
s: La ceniza es ígnea: se puede fechar con elementos radiactivos. Es edad absoluta.
s: El estrato está encima de la de 160 y debajo de la de 150: por superposición, su edad está en medio. Es edad relativa.
s: Los ammonites lo confirman: vivieron en el Mesozoico, de 252 a 66 millones de años.
clave: Los estratos se fechan por lo que tienen encima y debajo.
vf: Fósiles que fechan
+ Un buen fósil guía vivió poco tiempo y en muchos sitios => Así señala un momento concreto y sirve para comparar lugares lejanos.
- Los trilobites son del Mesozoico => Son del Paleozoico: desaparecieron al final de esa era.
- El carbono-14 sirve para fechar rocas de millones de años => A partir de unos 50 000 años casi no queda.

# eras
caso: Si la historia de la Tierra, 4550 millones de años, durase un día entero, los dinosaurios desaparecieron hace 66 millones de años.
r num: ¿Cuántos minutos antes de medianoche fue? | 20,9 | minutos
s: Un día tiene $24\cdot60=1440$ minutos.
s: Se reparte en proporción: $\dfrac{66}{4550}\cdot1440=20{,}9$ minutos.
s: Es decir, hacia las 23:39. Y el Precámbrico ocupa hasta cerca de las nueve de la noche.
clave: Casi toda la historia de la Tierra es Precámbrico.
caza: La Tierra y España | El actualismo dice que ((el presente explica el pasado)). El orden de las eras es Precámbrico, [[Mesozoico, Paleozoico => Paleozoico, Mesozoico => Paleo es antiguo; meso, medio.]] y Cenozoico. Los Pirineos y las Béticas se formaron en la orogenia [[varisca => alpina => La varisca es más antigua y formó el Macizo Ibérico.]]. En el oeste de la península dominan las rocas [[más jóvenes => más antiguas => Es el Macizo Ibérico, del Paleozoico y anterior.]]. Canarias es ((de origen volcánico)).

# capas-fluidas
caso: Subes en un avión. Fuera, la temperatura baja unos 6,5 °C por cada kilómetro. En tierra hay 20 °C.
r num: ¿Qué temperatura hay a 10 km? | -45 | °C
s: Hasta unos 12 km estás en la troposfera: allí la temperatura baja con la altura.
s: En 10 km baja $6{,}5\cdot10=65$ °C.
s: $20-65=-45$ °C.
s: Más arriba, en la estratosfera, vuelve a subir: el ozono absorbe luz ultravioleta y calienta el aire.
clave: El aire se calienta desde el suelo. Por eso arriba hace más frío, aunque estés más cerca del Sol.
caza: La gran rueda de aire | El gas más abundante del aire es [[el oxígeno => el nitrógeno => Es un 78 %. El oxígeno, un 21 %.]]. En el ecuador el aire caliente ((sube)) y descarga lluvia. Hacia los 30° ese aire [[sube => baja => Baja seco: por eso ahí están los desiertos.]]. Los vientos que vuelven al ecuador son ((los alisios)). En el hemisferio norte el efecto Coriolis los desvía hacia [[la izquierda => la derecha => En el sur es al revés.]].

# tiempo-corrientes
caso: Es enero. El mapa del tiempo tiene una A enorme sobre la península. No hay nubes, no sopla el viento y en el valle hay niebla y mucho frío.
r: ¿Por qué hace frío si no hay borrasca? | Sin nubes, el suelo pierde calor de noche | Los anticiclones traen siempre aire polar => Traen estabilidad: en verano, calor, y en invierno, frío y nieblas. | El aire que baja llega frío => Al bajar se comprime y se calienta.
s: En un anticiclón el aire baja, se comprime y se seca: no se forman nubes.
s: Sin nubes, por la noche el suelo pierde su calor deprisa.
s: El aire junto al suelo se enfría, pesa más y se queda en el valle. Se forma niebla.
clave: Anticiclón es tiempo estable, no buen tiempo a secas.
vf: Agua y corrientes
+ En una borrasca el aire sube => Al subir se enfría, el vapor se condensa y llueve.
- La mayor parte del agua dulce está en los ríos => Está en el hielo. Después, bajo tierra.
+ La corriente del Golfo suaviza el clima de Europa => Trae agua cálida desde el Caribe.

# contaminacion
caso: Un río recibe durante meses restos de abono. El lago al que llega se pone verde y, semanas después, aparecen peces muertos.
r: ¿De qué han muerto los peces? | De falta de oxígeno | Envenenados por el abono => El abono no los mata: alimenta a las algas. | Porque las algas los atacan => Las algas solo tapan la luz.
s: El nitrógeno y el fósforo del abono hacen crecer muchísimas algas.
s: La capa verde tapa la luz. Las plantas del fondo mueren, y las algas también.
s: Las bacterias descomponen todo eso y gastan el oxígeno del agua.
s: Sin oxígeno, los peces se asfixian. Es la eutrofización.
clave: No falta comida: sobra. El exceso de vida acaba con el oxígeno.
caza: Dos problemas distintos | El efecto invernadero es, en principio, [[un invento humano => natural y necesario => Sin él la Tierra estaría a unos 18 °C bajo cero.]]. Lo que preocupa es ((su aumento)). El agujero de ozono lo causaron [[el dióxido de carbono => los CFC => Eran los gases de los aerosoles y las neveras.]], y mejoró tras ((el protocolo de Montreal)). La lluvia ácida viene de óxidos de ((azufre y nitrógeno)). Con una inversión térmica, los humos de la ciudad [[suben => quedan atrapados => El aire caliente de arriba hace de tapadera.]].

# recursos-suelo
caso: Un acuífero recibe 10 hm³ de agua de lluvia al año. Se le sacan 14 hm³ al año y hoy guarda 200.
r num: ¿En cuántos años se agota? | 50 | años
s: Cada año pierde lo que sale menos lo que entra: $14-10=4$ hm³.
s: $\dfrac{200}{4}=50$ años.
s: El agua subterránea se renueva, pero si se saca más deprisa de lo que entra se comporta como un recurso no renovable.
clave: Renovable no es el recurso, sino el ritmo al que lo usas.
vf: Minas y energía
+ Una reserva puede crecer sin que se descubra nada nuevo => Si sube el precio, se vuelve rentable sacar mineral que antes no lo era.
- Recurso y reserva significan lo mismo => El recurso es todo lo que hay. La reserva, lo que se puede sacar hoy con beneficio.
- La ganga es la parte valiosa del yacimiento => Esa es la mena. La ganga es lo que la acompaña y se tira.

# suelo-residuos
caso: Se va a construir una autovía que corta el paso de unos linces. En el proyecto se incluye un puente cubierto de vegetación para que crucen.
r: ¿Qué tipo de medida es? | Correctora | Preventiva => Lo sería cambiar el trazado para no cortar su paso. | Compensatoria => Lo sería crear otro hábitat en un lugar distinto.
s: La medida preventiva evita el daño: por ejemplo, mover la carretera.
s: La correctora acepta que el impacto existe y lo reduce: el paso para los linces.
s: La compensatoria se usa cuando el daño no se puede evitar ni reducir: se mejora otra cosa a cambio.
clave: Evitar, reducir y compensar, en ese orden.
caza: Un suelo por dentro | Un suelo se forma a partir de ((la roca madre)). El horizonte A es oscuro porque tiene [[hierro => humus => Son restos de seres vivos descompuestos.]]. La lluvia arrastra sales y arcilla hasta ((el horizonte B)). Formar unos centímetros de suelo cuesta [[unos meses => siglos => Por eso se considera un recurso que no se renueva a nuestra escala.]]. Si se cortan los árboles de una ladera, la erosión [[disminuye => aumenta => Las raíces sujetaban el suelo.]]. Regar con agua salada ((lo saliniza)).

# acuiferos
caso: En un pueblo de la costa se bombea mucha agua de los pozos en verano. En agosto el agua empieza a salir salada.
r: ¿Qué ha ocurrido? | El mar ha entrado en el acuífero | El agua se ha evaporado y ha dejado la sal => Bajo tierra casi no hay evaporación. | Los pozos han llegado a una mina de sal => El agua no habría cambiado con el bombeo de un verano.
s: Bajo la costa, el agua dulce empuja hacia el mar y mantiene a raya la salada.
s: Al sacar mucha, el nivel freático baja y ese empuje desaparece.
s: El agua del mar avanza por debajo hasta los pozos: intrusión salina.
s: Limpiar el acuífero después puede costar décadas.
clave: En la costa, sacar demasiada agua no solo vacía el acuífero: lo sala.
vf: Agua bajo tierra
- Un acuífero es un lago dentro de una cueva => Es roca con poros o grietas llenos de agua, como una esponja.
+ En un pozo artesiano el agua sube sola => Viene de un acuífero confinado, a presión.
+ En una depuradora trabajan bacterias => Se comen la materia orgánica del agua usada.

# riesgos-ambiente
caso: En un valle hay peligro de inundación. Un pueblo decide dibujar un mapa de zonas inundables y prohibir construir en ellas.
r: ¿Qué factor del riesgo reduce? | La exposición | La peligrosidad => El río se desbordará igual de a menudo. | La vulnerabilidad => Esa baja si las casas se hacen más resistentes.
s: Riesgo = peligrosidad × exposición × vulnerabilidad.
s: El río sigue siendo el mismo: la peligrosidad no cambia.
s: Lo que cambia es que no habrá más casas en el camino del agua: baja la exposición.
s: Como los tres se multiplican, si uno llega a cero el riesgo también.
clave: Casi nunca se puede quitar el peligro. Sí se puede quitar lo que hay delante.
caza: Tres maneras de protegerse | Decir dónde, cuándo y con qué fuerza ocurrirá algo es ((predecir)). Hacer edificios que aguanten un terremoto reduce [[la peligrosidad => la vulnerabilidad => El terremoto llega igual; lo que cambia es el daño.]]. Un volcán en una isla desierta es ((un peligro, pero no un riesgo)). Un terremoto es un riesgo [[externo => interno => Su energía sale del interior de la Tierra.]]. Una inundación es un riesgo [[interno => externo => Su motor es el Sol, que mueve el agua y el aire.]].

# terremotos-volcanes
caso: Un terremoto tiene magnitud 5 y otro, magnitud 7. Cada punto de magnitud multiplica la energía por unas 32 veces.
r num: ¿Cuántas veces más energía libera el segundo? | 1024 | veces
s: De 5 a 7 hay dos puntos.
s: Cada uno multiplica por 32: $32\cdot32=1024$.
s: No es el doble ni un poco más: es unas mil veces.
clave: La magnitud es una escala logarítmica: sumar puntos es multiplicar energía.
caza: Medir y clasificar | Un terremoto empieza en ((el foco)). El punto de la superficie que está justo encima es ((el epicentro)). La magnitud mide [[los daños => la energía liberada => Los daños los mide la intensidad.]] y es [[distinta en cada pueblo => una sola para cada terremoto => La que cambia de un sitio a otro es la intensidad.]]. Un volcán de lava fluida tiene erupciones [[explosivas => efusivas => Los gases salen con facilidad y la lava corre.]]. Lo más mortal de una erupción explosiva suele ser ((la nube ardiente)).

# inundaciones
caso: Una ladera de arcilla tiene una carretera a media altura. Cada vez que llueve mucho, se desliza un poco.
r: ¿Qué medida ataca la causa? | Drenar el agua de la ladera | Poner una señal de peligro => Avisa, pero la ladera sigue moviéndose. | Cortar la base para ensanchar la carretera => Le quita apoyo: se deslizará más.
s: La arcilla mojada pesa más y resbala: el agua es lo que dispara el movimiento.
s: Si se saca el agua con zanjas y tubos, la arcilla recupera firmeza.
s: Un muro ayuda, pero si el agua se acumula detrás acaba empujándolo.
clave: En una ladera, casi siempre el problema es el agua.
vf: Agua, laderas y huecos
+ Una llanura de inundación es parte del río => La ha formado él, desbordándose. Volverá a ocuparla.
- Encauzar un río con hormigón elimina el riesgo aguas abajo => El agua llega más deprisa al siguiente pueblo.
- Un hundimiento en terreno de yeso avisa siempre con tiempo => Puede pasar de repente: hay que estudiar el terreno antes de construir.
`);
