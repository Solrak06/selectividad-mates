/* Ejercicios de Geografía. El formato, en js/ejercicios.js. */
EJER('geografia', String.raw`
# espana-mundo
caso: Dos países inventados tienen el mismo PIB por habitante. En el primero la gente vive 82 años y casi todos acaban la secundaria. En el segundo, 63 años, y la mitad no termina la primaria.
r: ¿Qué indicador los distingue? | El IDH | El PIB por habitante => Es igual en los dos: justo por eso no sirve. | La densidad de población => Dice cuánta gente hay, no cómo vive.
s: El PIB por habitante mide lo que se produce, repartido por igual.
s: No dice en qué se gasta ni cómo se reparte.
s: El índice de desarrollo humano junta tres cosas: esperanza de vida, educación y renta.
s: El primer país tendrá un IDH mucho más alto con la misma renta.
clave: El dinero es un medio. El IDH mira en qué se ha convertido.
caza: Dónde está España | España tiene unos ((506 000 km²)). Está entre dos mares y dos continentes: del norte de África la separan [[140 km => 14 km => Es la parte más estrecha del estrecho de Gibraltar.]]. Con el resto de Europa la unen y la separan ((los Pirineos)). La globalización hace que [[cada país sea más independiente => los países dependan más unos de otros => En comercio, información y personas.]]. Los ODS son objetivos de ((la ONU para 2030)).

# union-europea
caso: Se prepara una norma europea para que todos los móviles usen el mismo cargador.
r: ¿Quién la propone y quién la aprueba? | La Comisión propone; Parlamento y Consejo aprueban | El Parlamento propone; la Comisión aprueba => La Comisión es la única que presenta propuestas de ley, y no las vota. | El Tribunal de Justicia propone; la Comisión aprueba => El Tribunal solo vigila que se cumpla el derecho europeo.
s: La Comisión es el gobierno de la Unión: tiene la iniciativa.
s: El Parlamento representa a los ciudadanos, que lo eligen cada cinco años.
s: El Consejo de la UE representa a los gobiernos: un ministro por país.
s: La norma sale cuando los dos están de acuerdo.
clave: No confundas el Consejo de la UE (ministros) con el Consejo Europeo (jefes de Estado o de Gobierno) ni con el Consejo de Europa (otra organización).
caza: La Unión crece | La Comunidad Económica Europea nació en 1957 con ((seis países)). España entró en [[1978 => 1986 => A la vez que Portugal.]]. En 2020 salió ((el Reino Unido)) y quedaron [[28 => 27 => Eran 28 antes de la salida.]]. El FEDER ayuda a ((las regiones menos desarrolladas)). La PAC es la política [[pesquera => agraria => Política Agraria Común.]]. Quien marca el rumbo político es ((el Consejo Europeo)).

# territorio
caso: Una persona pide cita en un hospital, recoge el título de bachillerato y se queja de una farola rota.
r: ¿A qué administración corresponde cada cosa? | Comunidad, comunidad y ayuntamiento | Estado, comunidad y ayuntamiento => La sanidad la gestionan las comunidades. | Comunidad, Estado y comunidad => La educación también la gestionan las comunidades, y el alumbrado es del municipio.
s: El Estado guarda la defensa, las relaciones exteriores o la moneda (hoy, a través del euro).
s: Las comunidades gestionan sanidad y educación: es donde va casi todo su gasto.
s: Los ayuntamientos, lo más cercano: alumbrado, basuras, parques, padrón.
clave: Cuanto más cerca de tu puerta, más probable es que sea del ayuntamiento.
caza: Cajas dentro de cajas | España tiene ((17 comunidades autónomas)) y dos ciudades autónomas: Ceuta y [[Gibraltar => Melilla => Gibraltar es británico.]]. Las provincias son [[52 => 50 => Ceuta y Melilla no son provincias.]] y se dibujaron en [[1978 => 1833 => Las hizo Javier de Burgos. En 1978 llegan las autonomías.]]. Los municipios son más de ((8000)). El País Vasco y Navarra tienen un régimen de financiación ((foral)): recaudan ellas los impuestos y pagan al Estado una parte.

# desequilibrios
gen: densidad
caso: Un mapa pinta de oscuro las zonas con más habitantes por km²: la costa, Madrid y el valle del Ebro. El resto queda casi en blanco.
r: ¿Cuál es la causa principal del blanco? | El éxodo rural del siglo XX | La falta de lluvia en verano => Hay zonas húmedas del norte también despobladas. | Las guerras del siglo XIX => El interior perdió peso sobre todo entre 1950 y 1975.
s: Describe: población en la periferia, un punto fuerte en el centro y un interior vacío.
s: Causa: la mecanización del campo deja a gente sin trabajo y la industria la atrae a las ciudades.
s: Consecuencia: quien se va es joven. Quedan pueblos envejecidos, sin servicios, y se va más gente.
s: Los ejes que crecen: el mediterráneo, el valle del Ebro y Madrid.
clave: Un mapa se comenta en tres pasos: qué se ve, por qué y qué trae consigo.

# conceptos-mapa-relieve
gen: escala-mapa
caza: Líneas en un mapa | El paralelo de 0° es ((el ecuador)). La distancia a él se llama [[longitud => latitud => La longitud se mide desde Greenwich.]]. Una línea que une puntos con la misma altitud es ((una curva de nivel)). Si las curvas están muy juntas, la pendiente es [[suave => fuerte => Se sube mucho en poco espacio.]]. La que une puntos con la misma lluvia es la [[isoterma => isoyeta => La isoterma une puntos con la misma temperatura.]]. Un mapa 1:25 000 tiene una escala ((más grande)) que uno 1:1 000 000.
vf: Leer el mapa
- La escala 1:1 000 000 enseña más detalle que la 1:50 000 => Enseña más territorio y menos detalle: cada centímetro son 10 km.
+ La declinación magnética es el ángulo entre los dos nortes => El geográfico no se mueve; el magnético cambia un poco cada año.
- Toda España está al oeste del meridiano de Greenwich => El meridiano cruza Aragón y la Comunidad Valenciana: el este de la península queda al otro lado.

# relieve
caso: Viajas en línea recta de Santander a Granada y anotas lo que cruzas.
r: ¿Cuál es el orden? | Cordillera Cantábrica, submeseta norte, Sistema Central, submeseta sur, Sierra Morena, Guadalquivir, Béticas | Pirineos, submeseta norte, Sistema Ibérico, submeseta sur, Guadalquivir, Béticas => Los Pirineos y el Sistema Ibérico quedan al este del viaje. | Cordillera Cantábrica, Ebro, Sistema Central, Sierra Morena, Béticas, Guadalquivir => El Guadalquivir está antes de las Béticas, y falta la Meseta.
s: Sales de la costa y subes la Cordillera Cantábrica.
s: Bajas a la submeseta norte, a unos 800 m. Cruzas el Sistema Central, que parte la Meseta en dos.
s: Sigues por la submeseta sur, más baja, y pasas Sierra Morena.
s: Caes a la depresión del Guadalquivir y subes a las Béticas.
clave: Montaña, llano alto, montaña, llano alto, escalón, llano bajo, montaña.
caza: Las piezas del relieve | La pieza central es ((la Meseta)). La divide en dos [[el Sistema Ibérico => el Sistema Central => El Ibérico la cierra por el este.]]. Entre Galicia y la Meseta está ((el Macizo Galaico-Leonés)). El pico más alto de España es [[el Mulhacén => el Teide => El Mulhacén es el más alto de la península.]], con 3715 m. La depresión del Ebro está entre ((los Pirineos y el Sistema Ibérico)). Sierra Morena es el escalón de la Meseta hacia [[el Ebro => el Guadalquivir => El reborde del Ebro es el Sistema Ibérico.]].

# formacion-relieve
caso: Un mapa pinta tres zonas: el oeste, el sureste y las cuencas de los grandes ríos. En una hay granito, en otra caliza y en otra arcilla.
r: ¿Qué roca va con cada zona? | Granito, caliza y arcilla | Caliza, granito y arcilla => El oeste es lo más antiguo: roca silícea. | Arcilla, caliza y granito => La arcilla está en las cuencas, donde se acumularon sedimentos.
s: Oeste: rocas del Paleozoico, muy antiguas. Granito y pizarra: España silícea.
s: Este y sureste: sedimentos marinos del Mesozoico, plegados en el Cenozoico. España caliza, con forma de Z al revés.
s: Cuencas: se rellenaron con lo que bajaba de las montañas, en el Cenozoico. España arcillosa.
clave: Antigua y dura al oeste; del mar, al este; de relleno, en las cuencas.
caza: Doblar y romper | En el Paleozoico la orogenia ((herciniana o varisca)) formó el macizo que hoy es la Meseta. En el Mesozoico hubo sobre todo [[montañas nuevas => sedimentos en el mar => Fue una época tranquila.]]. Los Pirineos y las Béticas se levantan en el ((Cenozoico)), con la orogenia [[herciniana => alpina => África empujó contra Europa.]]. Si la roca es rígida, no se pliega: ((se rompe en fallas)). El bloque que queda levantado se llama [[fosa => horst => La fosa es el que se hunde.]].

# paisajes-roca
caso: Una foto muestra enormes bolas de piedra gris, unas encima de otras, entre encinas.
r: ¿Qué paisaje es? | Un berrocal | Un lapiaz => Son surcos en la caliza, no bolas. | Unas cárcavas => Son barrancos en arcilla, sin rocas redondas.
s: La roca gris y con granos es granito.
s: El agua entra por las grietas, que forman cuadrículas, y deshace las esquinas.
s: Quedan bolos redondeados, a veces en equilibrio.
s: Se ve en la Pedriza de Madrid o en Los Barruecos de Cáceres.
clave: Roca, proceso y forma: con esas tres palabras se comenta cualquier paisaje.
caza: Palabras del paisaje | La caliza se deshace porque el agua ((la disuelve)). Un hundimiento con forma de embudo en caliza es [[una cárcava => una dolina => La cárcava es de arcilla.]]. Un campo de lava rota es ((un malpaís)). Una llanura vieja y suave, gastada por la erosión, es [[un páramo => una penillanura => El páramo es una llanura alta y dura, de caliza.]]. Los escalones que un río deja a los lados al hundir su cauce son ((terrazas)). La vega es la zona [[más alta => más llana y fértil => Junto al río, donde se cultiva.]] del valle.

# clima
caso: Climograma: temperatura media de 14 °C; julio, 25 °C; enero, 6 °C. Lluvia total, 420 mm. Julio y agosto, por debajo de 15 mm.
r: ¿Qué clima es? | Mediterráneo de interior | Oceánico => Llovería más de 800 mm y sin meses secos. | Mediterráneo de costa => El invierno sería más suave, por encima de 9 o 10 °C. | Árido => La lluvia no llegaría a 300 mm.
s: Lluvia: 420 mm, escasa, con julio y agosto secos. Es mediterráneo.
s: Temperatura: amplitud de $25-6=19$ °C. Es alta: está lejos del mar.
s: Invierno frío, de 6 °C. No es costa.
s: Es el clima de la Meseta. La causa: la distancia al mar y las montañas que lo cierran.
clave: Primero la lluvia, después la amplitud. Entre las dos deciden casi siempre.
caza: Leer un climograma | Las barras son ((la lluvia)) y la línea, ((la temperatura)). La escala de la lluvia es [[igual que => el doble que => 10 °C van a la misma altura que 20 mm.]] la de la temperatura. Un mes es seco si la barra queda ((por debajo de la línea)). La amplitud térmica es [[la media de todos los meses => la diferencia entre el más cálido y el más frío => La media es otra cosa.]]. Al subir 100 metros la temperatura baja unos [[6 °C => 0,6 °C => Son unos 6 °C por cada kilómetro.]].

# climas-peninsula
caso: Dos ciudades con playa. En la primera llueven 1100 mm, repartidos todo el año. En la segunda, 450 mm, la mitad entre septiembre y noviembre.
r: ¿Cuáles pueden ser? | Santander y Valencia | Valencia y Santander => La que recibe lluvia todo el año está en el Cantábrico. | Santander y Almería => En Almería no se llega a 300 mm.
s: Lluvia abundante y regular: clima oceánico, la costa norte. Llegan las borrascas del Atlántico todo el año.
s: Lluvia escasa y concentrada en otoño: mediterráneo de costa.
s: En otoño el mar sigue caliente. Si llega aire frío en altura, descarga de golpe.
clave: No mires solo cuánto llueve: mira cuándo.
vf: Oceánico y mediterráneo
+ En el clima oceánico no hay ningún mes seco => Las borrascas llegan todo el año.
- El verano es la estación más lluviosa en el Mediterráneo => Es la más seca. Manda el anticiclón de las Azores.
- La amplitud térmica de Madrid es menor que la de Valencia => Es mayor: está lejos del mar, que es quien suaviza.

# climas-extremos
caso: Un climograma tiene 18 °C en enero y 25 °C en agosto, y 220 mm de lluvia al año.
r: ¿Qué clima es? | Subtropical, en Canarias | Árido, en Almería => El invierno estaría en torno a 12 o 13 °C. | De montaña, en Navacerrada => Sería mucho más frío y lluvioso.
s: Ningún mes baja de 17 °C. En la península eso no pasa.
s: La amplitud es de 7 °C: el mar y los alisios la mantienen baja.
s: Llueve poco, como en Almería, pero lo que decide es el invierno.
s: Es la costa de Canarias.
clave: Si enero pasa de 17 °C, son las islas Canarias.
caza: Tres climas extremos | En el clima árido caen menos de ((300 mm)) al año. Está en ((el sureste)). Llueve poco porque las Béticas [[atraen => frenan => Las borrascas del Atlántico descargan antes de llegar.]] las borrascas. En el clima de montaña la media anual no llega a [[20 °C => 10 °C => Y caen más de 1000 mm, muchos en forma de nieve.]]. En Canarias, el norte de las islas es más [[seco => húmedo => Los alisios chocan ahí y forman el mar de nubes.]] que el sur.

# conceptos-clima-agua
caso: Sopla viento húmedo del oeste contra una sierra. En la ladera oeste llueve y hace 8 °C. En la otra luce el sol y hay 16 °C.
r: ¿Cómo se llama el fenómeno? | Efecto foehn | Inversión térmica => Es aire frío atrapado bajo aire caliente en un valle. | DANA => Es aire frío aislado en altura, no depende de una sierra.
s: El aire sube por barlovento, se enfría y suelta su agua.
s: Al otro lado, sotavento, baja ya seco.
s: Al bajar se comprime y se calienta, más de lo que se había enfriado al subir.
s: Por eso hay sierras con bosque a un lado y campo seco al otro.
clave: Barlovento recibe el viento y la lluvia. Sotavento, el aire seco.
caza: Quién manda en el tiempo | En un anticiclón el aire [[sube => baja => Por eso no se forman nubes.]] y el tiempo es ((estable)). El anticiclón que marca el tiempo de España es el de ((las Azores)). En verano se coloca [[más al sur => más al norte => Y cierra el paso a las borrascas.]]. La ladera que recibe más sol es ((la solana)), que en España mira [[al norte => al sur => La que mira al norte es la umbría.]]. El día más largo del año es el del ((solsticio de verano)).

# clima-riesgo
caso: A finales de octubre una bolsa de aire muy frío se queda aislada a 9 km de altura sobre el Mediterráneo. El mar está a 23 °C. En ocho horas cae la lluvia de un año.
r: ¿Por qué ocurre en otoño? | El mar guarda el calor del verano | En otoño hace más frío que en invierno => No: lo que cuenta es la diferencia entre el mar cálido y el aire frío. | El anticiclón de las Azores está encima => Con él encima no llovería.
s: El mar templado da mucho vapor y aire caliente, que tiende a subir.
s: Arriba hay aire helado. El contraste hace que el aire suba muy deprisa.
s: Se forman nubes enormes que descargan en poco tiempo y en poco espacio.
s: Es una DANA. El daño depende también de si se ha construido en ramblas y zonas inundables.
clave: Agua caliente debajo y frío arriba. El peligro lo completa lo que haya en el camino del agua.
vf: Un clima que cambia
+ Una noche es tropical si no baja de 20 °C => Son cada vez más frecuentes en las ciudades.
- La lluvia ácida la causa el dióxido de carbono => La causan los óxidos de azufre y de nitrógeno.
- Una sola DANA demuestra el cambio climático => Un caso no basta. Lo que se estudia es si son más intensas y frecuentes a lo largo de los años.

# agua-vegetacion
gen: caudal-rio
caso: Un río corto baja con fuerza desde la montaña y lleva agua todo el año. Otro, muy largo, lleva mucha en primavera y casi nada en agosto. Un tercero está seco y dos días al año arrasa.
r: ¿A qué vertientes corresponden? | Cantábrica, atlántica y mediterránea | Atlántica, cantábrica y mediterránea => El corto y regular es del Cantábrico: la montaña está al lado del mar. | Mediterránea, atlántica y cantábrica => Un cauce seco que se llena de golpe es una rambla mediterránea.
s: Cantábrico: la cordillera está cerca de la costa, así que ríos cortos. Llueve todo el año: régimen regular.
s: Atlántico: la Meseta se inclina hacia el oeste. Ríos largos (Duero, Tajo, Guadiana, Guadalquivir), con estiaje en verano.
s: Mediterráneo: ríos cortos e irregulares y ramblas. La excepción es el Ebro.
clave: La forma del relieve decide lo largo del río. El clima, cuánta agua lleva.
caza: Palabras del agua | El territorio cuyas aguas van a un mismo río es ((una cuenca)). El río que desemboca en otro es ((un afluente)). El nivel más bajo del año es [[la crecida => el estiaje => La crecida es el más alto.]]. El río más caudaloso de España es ((el Ebro)) y el más largo de la península, [[el Duero => el Tajo => Con unos 1000 km.]]. Los ríos que nacen en alta montaña llevan más agua [[en invierno => en primavera => Cuando se funde la nieve.]].

# agua-guardada
caso: En un pueblo hay más regadíos cada año. Los pozos son cada vez más hondos y la laguna de al lado, con flamencos, se ha secado.
r: ¿Qué está pasando? | El acuífero se sobreexplota | La laguna se ha evaporado por el sol => Siempre ha habido sol. Lo que falta es el agua que llegaba por debajo. | Un trasvase se ha llevado el agua => No se habla de ningún canal: el agua sale de los pozos.
s: El acuífero alimenta los pozos y también la laguna.
s: Se saca más de lo que la lluvia repone. El nivel baja.
s: Cuando queda por debajo del fondo de la laguna, esta se seca.
s: Es lo ocurrido en las Tablas de Daimiel. Doñana corre el mismo riesgo.
clave: El agua de debajo y la de encima son la misma agua.
caza: Mover y guardar | El trasvase más conocido lleva agua del Tajo ((al Segura)). Va de una cuenca con agua a otra ((con escasez)). El agua que corre por la superficie es la [[infiltración => escorrentía => La que se cuela es la infiltración.]]. El convenio que protege los humedales es el de [[Kioto => Ramsar => Kioto trata de los gases de efecto invernadero.]]. Si se saca demasiada agua junto al mar, el acuífero ((se saliniza)). La mayor parte del agua en España la gasta [[la industria => el regadío => En torno a dos tercios o más.]].

# vegetacion
caso: Subes una montaña del Pirineo. Pasas por encinas, después hayas, luego pinos negros y al final solo hierba.
r: ¿A qué se parece el viaje? | A ir hacia el norte | A ir hacia el sur => Encontrarías plantas de más calor, no de menos. | A ir hacia el mar => El mar suaviza la temperatura: no cambian así los bosques.
s: Cada 100 m baja unos 0,6 °C.
s: Cada planta crece donde su temperatura y su agua se lo permiten: se forman pisos.
s: Encinas abajo, caducifolios en medio, coníferas arriba y pradera alpina en lo alto.
s: Es el mismo orden que verías al viajar de España a Noruega.
clave: Mil metros hacia arriba cambian el bosque como mil kilómetros hacia el norte.
caza: Qué bosque es | En el norte crecen bosques de ((hoja caduca)), como el haya y el roble. En el clima mediterráneo domina [[el haya => la encina => El haya necesita humedad y sombra.]]. Sus hojas son pequeñas y duras para ((perder menos agua)). El alcornoque da ((corcho)). La laurisilva se encuentra en [[Baleares => Canarias => Es un bosque húmedo, resto de hace millones de años.]]. Un pino es una [[frondosa => conífera => Tiene hojas en forma de aguja y piñas.]].

# proteger-medio
caso: Un encinar se quema. A los cinco años hay arbustos altos y cerrados. Vuelve a arder y quedan matas bajas. Tras otro fuego y mucha oveja, solo hay hierba seca.
r: ¿Cuál es el orden de lo que queda? | Maquia, garriga, estepa | Garriga, maquia, estepa => La maquia es la más alta y espesa: viene antes. | Estepa, garriga, maquia => Ese es el orden de la recuperación.
s: El bosque mediterráneo retrocede por pasos.
s: Maquia: arbustos de más de un metro, muy cerrados. Garriga: matas bajas, romero y tomillo.
s: Estepa: hierbas sueltas y suelo desnudo.
s: Cada paso deja menos suelo. Por eso recuperar el bosque cuesta mucho más que perderlo.
clave: Alta y cerrada, baja, casi nada.
vf: Perder y proteger
- Desertización y desertificación son lo mismo => La desertización es natural; la desertificación la provocan las personas.
+ Un parque nacional protege un paisaje de gran valor para todo el país => En España hay 16.
- La Red Natura 2000 es solo española => Es europea: protege hábitats en toda la Unión.
+ Los árboles frenan la erosión => Sus raíces sujetan el suelo y sus copas paran la lluvia.

# poblacion
caso: Una pirámide actual tiene la base estrecha, un saliente muy ancho entre los 50 y los 67 años y mucha gente por encima de 80, sobre todo mujeres.
r: ¿Qué explica el saliente? | El baby boom | La Guerra Civil => Dejó un entrante, no un saliente: nacieron menos niños. | La inmigración de los años dos mil => También ensancha esas edades, pero no es la causa principal.
s: Resta: quien hoy tiene entre 50 y 67 años nació entre 1958 y 1976, más o menos.
s: Son los años del desarrollo: empleo, optimismo y muchas bodas.
s: La base estrecha indica que ahora nacen pocos: es una pirámide regresiva.
s: Consecuencia: cuando esa generación se jubile, habrá más pensiones y menos cotizantes.
clave: Convierte cada edad en un año de nacimiento y busca qué pasaba entonces.
caza: Las tres formas | Una base ancha indica ((muchos nacimientos)) y es propia de países [[ricos => en desarrollo => Se llama progresiva.]]. Si la base es estrecha la pirámide es ((regresiva)). Los hombres se dibujan [[a la derecha => a la izquierda => Y las mujeres, a la derecha.]]. En la parte alta hay más [[hombres => mujeres => Viven más años.]]. Un entrante puede deberse a ((una guerra o una crisis)).

# conceptos-poblacion-ciudad
gen: crecimiento-real
gen: tasa-paro
caza: Quién cuenta a la gente | El padrón lo hace ((cada ayuntamiento)). La EPA mide [[los nacimientos => el empleo y el paro => Es una encuesta que se hace cada trimestre.]]. Quien hace las estadísticas oficiales es ((el INE)). Un estudiante que no busca trabajo es población [[activa => inactiva => Activa es la que trabaja o busca.]]. La tasa de natalidad cuenta nacimientos por cada [[cien => mil => Se da en tanto por mil.]] habitantes. Si las llegadas superan a las salidas, el saldo migratorio es ((positivo)).

# envejecimiento
caso: En un país la natalidad sigue en 35 por mil, pero la mortalidad ha bajado de 30 a 12 por mil en treinta años.
r: ¿En qué fase de la transición demográfica está? | En plena transición | En el régimen antiguo => La mortalidad sería también muy alta. | En el régimen moderno => La natalidad habría bajado también.
s: Régimen antiguo: nacen muchos y mueren muchos. Crece poco.
s: Primero baja la mortalidad: vacunas, agua limpia, comida. La natalidad tarda más.
s: En ese hueco la población se dispara: aquí crece $35-12=23$ por mil al año.
s: Régimen moderno: bajan las dos. España lo alcanzó hacia 1975.
clave: La población crece porque se deja de morir, no porque se empiece a nacer más.
caza: Menos hijos, más mayores | Para que una generación se reemplace hacen falta ((2,1 hijos por mujer)). España tiene unos [[1,9 => 1,1 => Es de los más bajos de Europa.]]. La esperanza de vida supera los ((80 años)). Que haya más mayores [[abarata => encarece => Suben las pensiones, la sanidad y los cuidados.]] el estado del bienestar. La despoblación afecta sobre todo [[a la costa => al interior => La gente se concentra en la costa y en Madrid.]].

# migraciones
caso: Tres maletas: una sale de Vigo hacia Buenos Aires en 1912, otra de Jaén hacia Alemania en 1965 y otra llega de Quito a Madrid en 2003.
r: ¿Qué tienen en común? | Van adonde hay trabajo | Huyen de una guerra => Lo que atrae en los tres casos es el empleo. | Van a países más pobres => Van a lugares que en ese momento crecían más.
s: 1912: Galicia tiene poca tierra para muchos. América necesita brazos.
s: 1965: la mecanización expulsa del campo andaluz. Alemania reconstruye su industria.
s: 2003: España crece con la construcción y los servicios. Ecuador sale de una crisis bancaria.
s: Cada migración tiene un empujón en el origen y un tirón en el destino.
clave: Busca siempre las dos causas: por qué salen y por qué van justo allí.
caza: Irse y llegar | Entre 1900 y 1930 se emigró sobre todo a ((América)). Desde 1959, a ((Francia, Alemania y Suiza)). Las divisas de los emigrantes [[hundieron => ayudaron a => Pagaron buena parte de lo que España compraba fuera.]] la economía. En esos años hubo también un gran movimiento [[de la ciudad al campo => del campo a la ciudad => El éxodo rural.]]. Desde los años noventa España es país de ((llegada)). Hoy la población crece gracias [[a los nacimientos => a la inmigración => Mueren más personas de las que nacen.]].

# ciudad
caso: Un plano tiene cuatro zonas: calles torcidas y estrechas; una cuadrícula de manzanas iguales; bloques altos separados por zonas verdes; casas con jardín lejos del centro.
r: ¿En qué orden se construyeron? | Tal como están escritas | Cuadrícula, calles torcidas, bloques, casas => Las calles torcidas son medievales: van primero. | Bloques, cuadrícula, casas, calles torcidas => Los bloques son del siglo XX.
s: Calles torcidas: casco antiguo, medieval o musulmán, dentro de la muralla.
s: Cuadrícula: ensanche del siglo XIX, para la burguesía.
s: Bloques: polígonos de viviendas de los años cincuenta a setenta, para quien llegaba del campo.
s: Casas con jardín: periferia reciente, ligada al coche.
clave: Una ciudad se lee de dentro afuera, como los anillos de un árbol.
caza: Cuatro dibujos de calles | El plano de cuadrícula se llama ((ortogonal)). El que sale de un punto central como una rueda es el [[lineal => radioconcéntrico => El lineal sigue una calle o un río.]]. El ensanche de Barcelona lo diseñó ((Ildefonso Cerdá)) y el de Madrid, [[Arturo Soria => Carlos María de Castro => Arturo Soria hizo la Ciudad Lineal.]]. Las esquinas cortadas se llaman ((chaflanes)). El uso principal del centro hoy es [[agrícola => comercial y de oficinas => Con menos vecinos cada vez.]].

# red-urbana
caso: Una persona vive en un municipio de casas baratas a 25 km de Madrid. Sale a las 6:45, trabaja en la capital y vuelve a dormir.
r: ¿Cómo se llama su viaje diario? | Movimiento pendular | Éxodo rural => Es un cambio de casa definitivo, del campo a la ciudad. | Conurbación => Es la unión de dos ciudades que crecen hasta tocarse.
s: Va y vuelve cada día, como un péndulo.
s: Su municipio es una ciudad dormitorio: de día se queda medio vacío.
s: Los dos forman parte de un área metropolitana: municipios que dependen de una ciudad central.
s: Consecuencias: atascos, contaminación y necesidad de buen transporte público.
clave: Una ciudad central y municipios alrededor donde se duerme o se trabaja: eso es un área metropolitana.
caza: Unas ciudades mandan sobre otras | Las metrópolis nacionales de España son ((Madrid y Barcelona)). Valencia, Sevilla, Bilbao o Zaragoza son metrópolis ((regionales)). El territorio que usa los servicios de una ciudad es su ((área de influencia)). Cuanto más importante es una ciudad, más [[pequeña => grande => Vienen de más lejos por un hospital o una universidad.]] es. Dos ciudades que se juntan al crecer forman una [[megalópolis => conurbación => Una megalópolis une muchas, a lo largo de cientos de kilómetros.]]. La red española es [[solo de grandes ciudades => de varios niveles => Desde metrópolis hasta villas.]].

# vivir-ciudad
caso: Se arregla un barrio viejo. Abren cafeterías, suben los alquileres, los pisos se alquilan a turistas y los vecinos de siempre se mudan.
r: ¿Cómo se llama el proceso? | Gentrificación | Rehabilitación => Es solo arreglar. Puede hacerse sin echar a nadie. | Despoblación => El barrio sigue lleno, con otra gente.
s: Empieza con algo bueno: mejorar un barrio degradado.
s: Al hacerse atractivo, suben los precios.
s: Se va quien no puede pagarlos y llegan vecinos con más dinero o turistas.
s: Para evitarlo: vivienda pública, límites a los pisos turísticos, ayudas a los vecinos.
clave: La rehabilitación arregla casas. La gentrificación cambia vecinos.
vf: Ciudades y pueblos
+ En la ciudad de 15 minutos lo necesario está cerca de casa => Se llega andando o en bici: colegio, tiendas, médico, parque.
- El hábitat disperso es típico de Castilla => Allí las casas están juntas en pueblos. El disperso es de Galicia y el norte.
+ Más zonas verdes bajan la temperatura en verano => Los árboles dan sombra y sueltan vapor de agua.

# economia-espacios
caso: Dos fincas producen tomates. Una tiene 2 hectáreas bajo plástico, con riego y tres cosechas. La otra, 40 hectáreas al aire libre, con poca inversión y una cosecha.
r: ¿Cómo es cada una? | Intensiva y extensiva | Minifundio y latifundio => Eso habla del tamaño, no de cómo se cultiva. | De secano y de regadío => La primera riega; de la segunda no lo sabemos.
s: Intensiva: mucho producto en poco terreno, con mucho riego, abono y trabajo.
s: Extensiva: mucho terreno y poca inversión por hectárea.
s: Tamaño, forma de cultivar y riego son tres preguntas distintas. Puede haber un latifundio intensivo.
clave: No mezcles cuánto mide con cómo se trabaja.
caza: Fincas y riego | En Galicia domina ((el minifundio)). En Andalucía y Extremadura, ((el latifundio)). El cereal de la Meseta suele ser de [[regadío => secano => Vive de la lluvia.]]. Cultivar una sola planta es ((un monocultivo)). En España trabaja en el campo cerca del [[40 % => 4 % => Era cerca de la mitad en 1950.]] de la gente ocupada. La mecanización hizo que hiciera falta [[más => menos => Y provocó el éxodo rural.]] mano de obra.

# paisajes-agrarios
caso: Una foto aérea del Campo de Dalías, en Almería: una mancha blanca enorme junto al mar.
r: ¿Cuál es su mayor problema ambiental? | El fin del agua subterránea | El exceso de lluvia en otoño => Es una de las zonas más secas de Europa. | La falta de sol en invierno => Le sobra: por eso están ahí.
s: Son invernaderos: agricultura intensiva de exportación.
s: Ventajas: sol, temperatura suave, varias cosechas y mucho empleo.
s: El agua sale del subsuelo, más deprisa de lo que se repone, y entra agua del mar.
s: Otros problemas: residuos de plástico y condiciones de trabajo de muchos temporeros.
clave: Un paisaje agrario se comenta con cuatro palabras: relieve y clima, cultivo, sistema y problemas.
caza: Paisajes del campo | En el norte el paisaje es de prados con ((ganado vacuno)). La Mancha y Jaén son tierras de vid y ((olivo)). En la dehesa hay encinas y [[vacas estabuladas => cerdo ibérico => Come bellotas al aire libre.]]. La trilogía mediterránea es trigo, vid y ((olivo)). Un animal estabulado vive [[suelto => en una nave => Suelto es ganadería extensiva.]]. Una cañada es [[un río pequeño => un camino para el ganado => Por ahí iba la trashumancia.]].

# pac-pesca
caso: La PAC de los años setenta aseguraba un buen precio para toda la leche que se produjera. Hoy paga más a quien cuida setos, suelos y animales.
r: ¿Por qué cambió? | Sobraba comida | Faltaba comida => Faltaba al principio, en los años cincuenta. En los ochenta sobraba. | España no quería cobrar => España ha sido de los países que más ayudas recibe.
s: La PAC nació en 1962 para que no faltaran alimentos y el agricultor viviera bien.
s: Pagar por producir llenó los almacenes: montañas de mantequilla y lagos de vino.
s: Además, producir más gastaba suelo y agua.
s: Desde 1992 se paga por superficie, y con la reforma de 2003 hay que cumplir normas ambientales para cobrar.
clave: Lo que se paga es lo que se consigue: cambiar la ayuda cambia el campo.
caza: El mar | Una zona con mucha pesca es ((un caladero)). La pesca que vuelve a puerto cada día es la [[de altura => de bajura => La de altura pasa semanas fuera.]]. La Unión Europea limita las capturas con ((cuotas)). Criar peces o mejillones es ((la acuicultura)). La región que más pesca es [[Andalucía => Galicia => Y también es la que más mejillón cría.]]. Las cuotas sirven para [[proteger los precios => que no se agoten los peces => Si se pesca más de lo que nace, el caladero se pierde.]].

# industria-energia
caso: En 1983 un gobierno cierra astilleros y altos hornos que perdían dinero. Hay huelgas en Ferrol, Sagunto y Bilbao.
r: ¿Cómo se llama ese proceso? | Reconversión industrial | Revolución industrial => Es el nacimiento de la industria, en el siglo XIX. | Deslocalización => Es llevarse la fábrica a otro país.
s: Tras la crisis del petróleo de 1973 la industria pesada produce caro.
s: Además, para entrar en Europa hay que dejar de sostenerla con dinero público.
s: Se cierran las plantas que no son rentables y se modernizan otras.
s: Coste: mucho paro en zonas que vivían de una sola fábrica.
clave: Reconvertir es cambiar una industria vieja por otra que pueda competir.
caza: Cuatro etapas | La industria empezó con el textil en ((Cataluña)) y la siderurgia en [[Andalucía occidental => el País Vasco => Aunque los primeros altos hornos del XIX fueron los de Málaga.]]. En los sesenta el Estado creó ((los polos de desarrollo)). El gran crecimiento fue entre [[1939 y 1959 => 1959 y 1975 => Antes fue la autarquía.]]. La crisis de los setenta la causó la subida del ((petróleo)). Desde 1986 la industria [[se aisló => se abrió a Europa => Llegaron inversión y competencia.]].

# areas-industriales
caso: Una fábrica de coches de una comarca se va a un país donde los salarios son la mitad.
r: ¿Qué puede evitar que pase lo mismo con las demás? | Invertir en I+D+i y formación | Bajar los salarios hasta igualarlos => Siempre habrá un sitio más barato. | Prohibir vender coches de fuera => Las normas europeas no lo permiten y encarecería todo.
s: Lo que ha hecho la empresa es deslocalizar.
s: Compite por precio, y en eso otros ganan.
s: La alternativa es ofrecer algo que no se copia fácil: técnica, diseño, gente formada, buenas comunicaciones.
s: Por eso las empresas nuevas se juntan en parques tecnológicos, cerca de las universidades.
clave: Si compites por barato, te vas cuando aparece otro más barato.
caza: Dónde están las fábricas | Las dos grandes áreas industriales son ((Madrid y Barcelona)). La zona de vieja industria en declive es [[el valle del Ebro => la cornisa cantábrica => El Ebro crece, por su buena posición.]]. Convertir leche en yogur es ((agroindustria)). Un conjunto de naves con servicios comunes es ((un polígono industrial)). Un puerto seco está [[en una costa sin agua => en el interior, unido por tren al mar => Allí se revisan y reparten contenedores.]]. El tubo que lleva gas es un [[oleoducto => gasoducto => El oleoducto lleva petróleo.]].

# energia-espana
caso: Un país gasta 120 unidades de energía al año. Produce 36 y el resto lo compra fuera.
r num: ¿Cuál es su dependencia energética, en %? | 70 | %
s: Lo que compra fuera: $120-36=84$.
s: En proporción: $\dfrac{84}{120}\cdot100=70$ %.
s: Es parecida a la de España, que compra casi todo el petróleo y el gas.
s: Las renovables la bajan: el sol y el viento no se importan.
clave: Dependencia no es gastar mucho, sino no producir lo que gastas.
caza: De dónde sale la energía | El sol, el viento y el agua son energías ((renovables)). La que más electricidad produce en España en los últimos años entre las renovables es [[la biomasa => la eólica => España es uno de los países con más molinos de Europa.]]. La energía nuclear es [[renovable => no renovable => El uranio se acaba, aunque no emita dióxido de carbono.]]. El carbón [[sube cada año => casi ha desaparecido => Las centrales de carbón se han ido cerrando.]] como fuente de electricidad. La biomasa quema ((restos vegetales y animales)).

# conceptos-economia
gen: balanza
caso: Un panadero compra harina por 200 €, la convierte en pan y vende el pan por 700 €.
r num: ¿Cuál es el valor añadido? | 500 | €
s: El valor añadido es lo que se suma en cada paso.
s: $700-200=500$ €: lo que aporta la panadería con su trabajo y su horno.
s: Si sumas el valor añadido de todas las empresas y los impuestos sobre los productos, y restas las subvenciones, tienes el PIB.
s: Así la harina no se cuenta dos veces.
clave: El PIB suma valores añadidos, no ventas.
vf: Sectores y riqueza
+ En España los servicios ocupan a unas tres de cada cuatro personas => Es un país terciarizado.
- La renta per cápita dice lo que gana cada persona => Es una media: no dice nada del reparto.
- Un camionero trabaja en el sector secundario => El transporte es un servicio: sector terciario.

# turismo-transporte
caso: Un pueblo de playa tiene 6000 vecinos en enero y 60 000 en agosto.
r: ¿Qué problema es? | Estacionalidad | Gentrificación => Es la expulsión de vecinos por los precios, aunque también puede darse. | Despoblación => El pueblo no pierde gente: se llena y se vacía.
s: La población se multiplica por 10 en agosto.
s: El agua, la basura y el hospital se calculan para agosto y sobran en enero.
s: El empleo es temporal: en invierno muchos hoteles cierran.
s: Soluciones: turismo cultural, de congresos, deportivo o rural, que reparten las visitas por el año.
clave: El problema no es cuántos vienen, sino que vengan todos a la vez.
caza: El turismo en España | El turismo de masas empezó en ((los años sesenta)). Trajo ((divisas)) para comprar maquinaria. El tipo dominante es el de [[nieve => sol y playa => En la costa mediterránea y las islas.]]. En 2024 llegaron unos [[9 => 94 => Un récord. España es de los países más visitados del mundo.]] millones de turistas extranjeros. Un impuesto por noche para cuidar el entorno es ((una ecotasa)). El ecoturismo busca [[hoteles más grandes => disfrutar de la naturaleza sin dañarla => Con grupos pequeños.]].

# transporte
caso: Quieres enviar un contenedor de naranjas de Valencia a Francia por tren. Casi todas las líneas rápidas salen de Madrid.
r: ¿Qué obra lo arreglaría? | El corredor mediterráneo | Otra autovía a Madrid => Refuerza el mismo problema: todo pasa por el centro. | Un aeropuerto nuevo => Las naranjas pesan mucho y valen poco: en avión saldrían carísimas.
s: La red española es radial: nació en el siglo XVIII con seis carreteras desde Madrid.
s: Es cómoda para ir a la capital y mala para unir la periferia entre sí.
s: El corredor mediterráneo une por la costa las regiones que más exportan.
s: El tren contamina menos que el camión y quita tráfico.
clave: Una red en estrella une bien el centro y mal las puntas.
caza: Puertas al mundo | La primera línea de AVE unió Madrid con ((Sevilla)) en ((1992)). La mayor parte de las mercancías dentro de España va [[en tren => por carretera => El tren lleva una parte muy pequeña, menos que en otros países de Europa.]]. Casi todo el comercio con otros continentes entra ((por mar)). El puerto que mueve más contenedores está entre los de [[Bilbao y Gijón => Algeciras, Valencia y Barcelona => Están en la ruta entre Asia y Europa.]].
`);
