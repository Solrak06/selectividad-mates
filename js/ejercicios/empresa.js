/* Ejercicios de Empresa y Diseño de Modelos de Negocio. El formato, en js/ejercicios.js. */
EJER('empresa', String.raw`
# empresa-entorno
caso: Una panadera ve que en su barrio nadie vende pan sin gluten, aunque muchas personas lo buscan. Lo ofrece ella y gana dinero.
r: ¿Qué teoría explica mejor su beneficio? | La de Kirzner | La de Knight => Explica el beneficio como premio por correr un riesgo. | La de Schumpeter => Lo explica como premio por innovar, y ella no ha cambiado nada: ha visto un hueco. | La de Galbraith => Habla de grandes empresas dirigidas por técnicos.
s: Kirzner dice que quien emprende está atento: ve una oportunidad que otros no ven.
s: El pan sin gluten ya existía y la necesidad, también. Lo que faltaba era alguien que las juntara.
s: Si hubiera inventado una harina nueva, sería Schumpeter.
s: Si lo importante fuera que puede perder su dinero, sería Knight.
clave: Busca la palabra clave: riesgo, innovación, oportunidad o técnicos.
caza: Qué hace una empresa | Una empresa transforma recursos en ((bienes o servicios)). Lo que suma en ese paso es ((el valor añadido)). Las pymes tienen menos de [[1000 => 250 => Es el límite de la Unión Europea, junto con el de ventas o balance.]] trabajadores. En España, la mayoría de las empresas son [[grandes => muy pequeñas => Más del 90 % tiene menos de diez trabajadores.]]. Una fábrica de cemento se coloca cerca de ((la materia prima)). Una peluquería, cerca de [[la autopista => sus clientes => El cliente tiene que ir hasta ella.]].

# formas-juridicas
caso: Tres amigas montan un estudio de diseño. Ponen 3000 € entre las tres. No quieren perder su casa si va mal ni que entre gente desconocida.
r: ¿Qué forma les conviene? | Sociedad limitada | Sociedad anónima => Pide 60 000 € y sus acciones se venden con libertad. | Autónomas => Cada una respondería con sus propios bienes.
s: Responsabilidad: quieren arriesgar solo lo que ponen. Descarta trabajar como autónomas.
s: Capital: tienen 3000 €. En la S. A. el mínimo es de 60 000 €.
s: Socios: en la S. L. las participaciones no se venden libremente a cualquiera.
s: La S. L. cumple las tres condiciones. También podrían valorar una cooperativa.
clave: Tres preguntas: quién responde, cuánto dinero hay y quién puede entrar.
caza: Quién responde de las deudas | El autónomo responde con ((todos sus bienes)). En una S. L. se responde [[con todo => solo con lo aportado => Eso es la responsabilidad limitada.]]. El capital de una S. A. se divide en [[participaciones => acciones => Las participaciones son de la S. L.]]. Solo pueden cotizar en bolsa ((las S. A.)). En una cooperativa cada socio tiene [[un voto por euro => un voto => Decide igual quien puso más y quien puso menos.]].

# entorno-innovacion
caso: Una marca de ropa pinta sus etiquetas de verde y escribe «moda consciente». Fabrica igual que antes y no publica ningún dato.
r: ¿Qué está haciendo? | *Greenwashing* | Responsabilidad social => Sería cambiar algo de verdad y poder demostrarlo. | Innovación disruptiva => No hay nada nuevo en cómo fabrica.
s: Busca los hechos detrás del mensaje: ninguno.
s: Es lavado de imagen verde: vender como ecológico lo que no lo es.
s: La responsabilidad social supone actuar mejor de lo que obliga la ley con trabajadores, entorno y clientes.
s: La forma de distinguirlas es pedir datos: cuánta agua, qué salarios, quién lo certifica.
clave: Una promesa sin dato es publicidad.
vf: Lo que rodea a la empresa
+ Una subida de los tipos de interés afecta a todas las empresas => Es el entorno general. Un competidor que abre al lado es el específico.
- Innovar es inventar un producto => También se innova en cómo se fabrica, cómo se vende o cómo se cobra.
- La innovación incremental cambia por completo un mercado => Esa es la disruptiva. La incremental mejora poco a poco lo que ya hay.

# ansoff
caso: Una marca española de helados abre tiendas en Portugal con los mismos sabores de siempre.
r: ¿Qué estrategia de Ansoff es? | Desarrollo de mercado | Penetración => Sería vender más helados donde ya está. | Desarrollo de producto => Sería lanzar algo nuevo a sus clientes de siempre. | Diversificación => Haría falta cambiar las dos cosas.
s: Hazte dos preguntas. ¿El producto es nuevo? No.
s: ¿El mercado es nuevo? Sí: Portugal.
s: Producto actual y mercado nuevo: desarrollo de mercado.
s: Si allí vendiera café, serían nuevas las dos cosas: diversificación.
clave: Producto y mercado, actual o nuevo. Cuatro casillas y dos preguntas.
caza: Crecer | Bajar el precio para vender más a los mismos clientes es ((penetración de mercado)). La estrategia con más riesgo es [[la penetración => la diversificación => Todo es nuevo: ni conoces el producto ni a quien lo compra.]]. Si una empresa de zumos empieza a vender yogures a clientes nuevos, la diversificación es ((relacionada)). Si empieza a vender seguros, [[también es relacionada => no es relacionada => No comparte clientes, técnica ni canales.]].

# crecer-investigar
caso: Una fábrica de chocolate compra una plantación de cacao.
r: ¿Qué tipo de crecimiento es? | Integración vertical hacia atrás | Integración vertical hacia delante => Sería comprar las tiendas que venden el chocolate. | Integración horizontal => Sería comprar otra fábrica de chocolate.
s: Dibuja la cadena: cacao, fábrica, tienda, cliente.
s: La fábrica compra un paso anterior al suyo: hacia atrás.
s: Gana control sobre el precio y la calidad del cacao.
s: Además, es crecimiento externo: compra algo que ya existía, no lo construye.
clave: Colócate en la fábrica: el proveedor está detrás; el cliente, delante; el competidor, al lado.
caza: Construir o comprar | Abrir una segunda tienda propia es crecimiento ((interno)). Dos empresas que desaparecen y crean una nueva hacen una [[absorción => fusión => En la absorción una de las dos sigue viva.]]. En una franquicia, quien abre la tienda paga por usar ((la marca y el modo de trabajar)). Una multinacional tiene la sede en un país y [[solo exporta => actividad propia en otros => Exportar no basta para serlo.]]. Se la critica por ((los salarios bajos o los impuestos que evita)).

# estrategia
caso: Un cine pequeño nota cinco cosas. Una es que mucha gente prefiere ver series en casa.
r: ¿Qué fuerza de Porter es? | Producto sustitutivo | Competidor actual => Lo sería otro cine de la ciudad. | Nuevo competidor => Lo sería un cine que fuera a abrir. | Poder del proveedor => Lo tendría la distribuidora que le alquila las películas.
s: Las series en casa no son un cine, pero cubren la misma necesidad: ver una historia.
s: Eso es un sustitutivo: distinto producto, misma función.
s: Limita el precio: si la entrada sube mucho, la gente se queda en el sofá.
s: Defensa: dar algo que en casa no hay, como pantalla grande, estrenos o coloquios.
clave: El competidor hace lo mismo que tú. El sustitutivo resuelve lo mismo de otra manera.
caza: Mirar alrededor | PESTEL estudia el entorno ((general)). La T es de [[trabajo => tecnología => Político, económico, social, tecnológico, ecológico y legal.]]. Si hay un solo proveedor, su poder es ((alto)). Una licencia que cuesta un millón de euros es ((una barrera de entrada)), y protege [[a quien quiere entrar => a quien ya está dentro => Dificulta la llegada de otros.]]. Cuanto más fácil les resulta a los clientes irse a otra marca, [[menos => más => Si se van sin coste, pueden exigir.]] poder tienen.

# dafo
caso: Una librería tiene un equipo que sabe recomendar, no vende por internet, está en un barrio con cada vez más familias y compite con una web que entrega en un día.
r: ¿Dónde va «un barrio con cada vez más familias»? | Oportunidades | Fortalezas => Las fortalezas son de dentro: el equipo que recomienda. | Amenazas => Le ayuda, no la perjudica.
s: Primera pregunta: ¿es de dentro o de fuera? El barrio está fuera.
s: Segunda: ¿ayuda o perjudica? Ayuda. Es una oportunidad.
s: Equipo: fortaleza. No vender por internet: debilidad. La web rápida: amenaza.
s: Con eso se decide: aprovechar el equipo para hacer cuentacuentos a esas familias.
clave: Dentro o fuera, ayuda o perjudica. No hace falta nada más.
caza: Qué hago con el DAFO | Las debilidades se ((corrigen)), las amenazas se afrontan, las fortalezas se ((mantienen)) y las oportunidades se [[ignoran => explotan => Para eso se buscan.]]. Producir más barato que nadie, para poder bajar el precio, es liderazgo en [[diferenciación => costes => Diferenciarse es ofrecer algo distinto por lo que se paga más.]]. Centrarse en zapatos para pies muy grandes es ((buscar un nicho)). Un nuevo impuesto es [[una debilidad => una amenaza => Viene de fuera.]].

# validar
caso: Alguien quiere montar una aplicación para compartir herramientas entre vecinos. Antes de programar, cuelga un cartel en su portal con un teléfono y anota cuántos llaman en dos semanas.
r: ¿Qué ha hecho? | Un producto mínimo viable | Un prototipo final => No hay producto terminado: solo lo justo para aprender. | Una patente => No ha protegido nada.
s: Su hipótesis: los vecinos quieren compartir herramientas.
s: Busca la forma más barata de comprobarla: un cartel.
s: Mira lo que la gente hace, llamar, y no lo que dice.
s: Si no llama nadie, cambia la idea: pivota. Le ha costado un folio y no un año.
clave: Aprende antes de gastar.
caza: Probar y proteger | Una opinión como «qué buena idea» [[vale como prueba => no vale como prueba => Lo que cuenta es lo que hacen: pagar, llamar, volver.]]. Un invento técnico se protege con ((una patente)), que dura [[siempre => 20 años => Después cualquiera puede usarlo.]]. El nombre y el logotipo, con ((una marca)). Una canción, con [[una patente => derechos de autor => Nacen con la obra, sin registrarla.]]. La forma de una silla, con ((un diseño industrial)).

# modelo-negocio
caso: Un taller arregla bicis a domicilio. Vas a rellenar su lienzo Canvas con esta frase: «Te ahorramos el viaje al taller».
r: ¿En qué casilla va? | Propuesta de valor | Canales => Es cómo llega al cliente: aquí, una furgoneta y una web. | Actividades clave => Es lo que hace: reparar y repartir. | Relación con clientes => Es cómo los conserva: por ejemplo, un aviso de revisión anual.
s: La propuesta de valor responde a qué problema resuelves.
s: El cliente no quiere «una reparación»: quiere no perder la mañana.
s: Es la casilla central: todo lo demás se ordena a su alrededor.
s: A la derecha, los clientes y los ingresos. A la izquierda, lo que hace falta y lo que cuesta.
clave: Escribe la propuesta desde el cliente: qué gana, no qué vendes.
caza: Toda la empresa en una hoja | El lienzo tiene ((nueve)) casillas. La primera que conviene rellenar es [[la de costes => la de clientes => Sin saber para quién, no se puede decidir el resto.]]. La furgoneta es ((un recurso clave)). El proveedor de piezas es ((un socio clave)). Lo que se paga cada mes va en [[ingresos => estructura de costes => Los ingresos son lo que entra.]]. Nadie compra un taladro: compra [[una broca => un agujero en la pared => Se paga por el resultado.]].

# pensar-diseno
caso: Un grupo tiene que mejorar la cola del comedor. En diez minutos escriben 60 ideas sin criticar ninguna. Después las agrupan y eligen tres.
r: ¿Cómo se llaman las dos partes? | Divergir y convergir | Convergir y divergir => Primero se abre y después se cierra. | Prototipar y probar => Eso viene más tarde, con las tres ideas elegidas.
s: Divergir: cantidad, sin juicio. Una idea rara puede llevar a una buena.
s: Convergir: agrupar, comparar con criterios y elegir.
s: Si se critica mientras se inventa, la gente se calla.
s: Antes de todo hay un paso: hacer cola con ellos y mirar qué les pasa. Es empatizar.
clave: Abre sin juzgar y cierra con criterio. Nunca a la vez.
vf: Entender a la persona
+ El mapa de empatía recoge lo que una persona ve, oye, dice y piensa => Ayuda a separar lo que dice de lo que hace.
- El *design thinking* empieza por construir un prototipo => Empieza por entender a la persona.
- Un prototipo tiene que funcionar perfectamente => Puede ser de papel: sirve para descubrir fallos pronto.

# ingresos-modelos
caso: Una aplicación de música se usa gratis con anuncios. Quien paga 10 € al mes no los oye.
r: ¿Qué modelo es? | *Freemium* | Cebo y anzuelo => Es vender barata la máquina y caro lo que gasta, como las cápsulas de café. | Franquicia => Es alquilar una marca y una forma de trabajar.
s: *Free* y *premium*: una versión gratis para todos y otra de pago con más.
s: La gratis atrae a mucha gente y se paga con anuncios.
s: Un pequeño porcentaje se pasa a la de pago, y es quien sostiene el negocio.
s: Además la de pago es una suscripción: un modelo puede combinar varios.
clave: Pregunta quién paga, por qué y cada cuánto.
caza: De qué viven | Una web que une a conductores y pasajeros es ((una plataforma)) y gana con [[la venta de coches => una comisión => Por cada viaje que se acuerda.]]. Vender la impresora barata y la tinta cara es ((cebo y anzuelo)). En una plataforma lo difícil es al principio: sin conductores [[hay más => no hay => Y sin pasajeros no vienen conductores.]] pasajeros. Un *elevator pitch* dura ((un minuto o menos)) y tiene que decir ((qué problema resuelves)).

# produccion
gen: umbral
caza: Costes | El alquiler del local es un coste ((fijo)). La harina de una panadería es un coste [[fijo => variable => Cuanto más pan, más harina.]]. Si la fábrica cierra en agosto, el coste fijo de ese mes es [[cero => el mismo => Se paga aunque no se produzca.]]. El coste total es ((la suma de los dos)). En el umbral de rentabilidad el beneficio es [[máximo => cero => Es el punto en que se deja de perder.]]. Si sube el precio de venta, el umbral ((baja)).

# fabricar-comprar
gen: fabricar-comprar
caso: Un periódico escribe sus noticias, pero contrata a otra empresa la limpieza y el reparto.
r: ¿Qué está haciendo? | Externalizar lo que no es clave | Integrarse hacia atrás => Sería comprar la empresa que le vende el papel. | Reducir su calidad => No necesariamente: el reparto puede hacerlo mejor quien se dedica a ello.
s: Lo que lo distingue es la información: eso lo hace dentro.
s: La limpieza y el reparto los hacen otros que tienen más clientes y menos coste por unidad.
s: Ventaja: convierte un coste fijo en uno variable.
s: Riesgo: depende de otros. Si falla el reparto, el lector culpa al periódico.
clave: Se encarga fuera lo que no te hace especial.

# productividad
gen: productividad
caza: Mejorar sin parar | La productividad del trabajo es producción entre ((horas de trabajo)). Si produces lo mismo con menos horas, la productividad [[baja => sube => Cada hora rinde más.]]. La productividad global compara el valor de lo producido con ((el de todos los recursos usados)). El ciclo de Deming es: planificar, hacer, [[vender => comprobar => Se mira si ha funcionado antes de darlo por bueno.]] y actuar. La calidad total implica a [[un solo departamento => toda la empresa => El fallo se evita en cada paso, no al final.]].

# almacen-maduracion
gen: wilson
gen: fifo
gen: pmp
caza: Cuánto guardar | Tener muchas existencias cuesta ((espacio, seguros y dinero parado)). Tener pocas, arriesga ((quedarse sin nada que vender)). El modelo de Wilson busca el pedido que [[vende más => cuesta menos en total => Suma el coste de pedir y el de guardar.]]. FIFO significa que sale primero [[lo último => lo primero que entró => *First in, first out*.]]. Si los precios suben, el almacén vale más con [[PMP => FIFO => Quedan las unidades más nuevas, que son las más caras.]].

# marketing-rrhh
caso: Una marca de bicis descubre tres grupos: quien va al trabajo, quien hace montaña y familias con niños. Hace un modelo y una campaña para cada uno.
r: ¿Qué ha hecho primero? | Segmentar | Posicionarse => Es el lugar que ocupa en la cabeza del cliente. Viene después. | Fijar el precio => No se dice nada de precios.
s: Segmentar es dividir el mercado en grupos con necesidades parecidas.
s: Un segmento útil se puede medir, es bastante grande y se puede alcanzar.
s: Después se elige a quién atender y qué sitio ocupar: el posicionamiento.
s: Una misma bici para todos no contentaría a ninguno.
clave: Primero dividir, después elegir y al final colocarse.
caza: Investigar antes de gastar | Los datos que ya existen, como los del INE, son ((secundarios)). Los que recoges tú son [[secundarios => primarios => Cuestan más, pero responden justo a tu pregunta.]]. Conviene empezar por [[los primarios => los secundarios => Son más baratos, y a veces bastan.]]. Una encuesta sirve para ((muchas respuestas cortas)). Para entender por qué alguien no compra es mejor ((una entrevista)). Mirar cómo elige la gente en la tienda es [[un experimento => observación => No se pregunta ni se cambia nada.]].

# cuatro-p
caso: Un zumo cuesta 0,80 € de fabricar. La competencia vende a 1,50 € y una encuesta dice que nadie pagaría más de 2 €.
r: ¿Entre qué precios se puede mover? | Entre 0,80 € y 2 € | Entre 0 € y 0,80 € => Perdería dinero en cada botella. | Entre 1,50 € y 2 € => Puede poner menos que la competencia mientras cubra el coste.
s: El suelo es el coste: por debajo se pierde.
s: El techo es lo que el cliente está dispuesto a pagar.
s: En medio, la referencia es la competencia: 1,50 €.
s: Si el zumo ofrece algo más, como fruta de la zona, puede acercarse al techo.
clave: El coste marca el suelo, la demanda el techo y la competencia, el centro.
caza: Las cuatro P | Son producto, precio, distribución y ((promoción)). La garantía y el envase forman parte del ((producto)). Fabricante, mayorista, tienda y cliente es un canal [[corto => largo => Hay dos intermediarios o más.]]. Vender desde tu propia web es un canal ((directo)). Un descuento por San Valentín es [[distribución => promoción => Es un incentivo por tiempo limitado.]]. Cada intermediario [[baja => sube => Añade su margen, y a cambio acerca el producto.]] el precio final.

# vida-cuota
gen: cuota-mercado
caso: Las ventas de unos auriculares crecieron tres años. Ahora llevan un año planas, hay diez marcas parecidas y los precios bajan.
r: ¿En qué fase están? | Madurez | Crecimiento => Las ventas seguirían subiendo. | Declive => Las ventas caerían, no se quedarían planas.
s: Mira la curva: ventas que se estabilizan.
s: Mira el mercado: muchos competidores y guerra de precios.
s: Es la madurez. Se vende mucho y con pocos gastos nuevos, aunque la competencia aprieta los precios.
s: Para alargarla: mejorar el producto, buscar otros usos u otros mercados.
clave: Las ventas dicen la fase; los competidores lo confirman.

# direccion-organizacion
caso: Una directora fija el objetivo de abrir dos tiendas este año. En junio comprueba que ha abierto una y que la otra se ha retrasado. Cambia de proveedor.
r: ¿Qué función está haciendo en junio? | Controlar | Planificar => Es fijar el objetivo, en enero. | Organizar => Es repartir tareas y medios.
s: Planificar: qué queremos y cómo.
s: Organizar: quién hace qué. Gestionar: que las personas lo hagan.
s: Controlar: comparar lo previsto con lo logrado y corregir.
s: Lo que descubre en junio cambia el plan: las cuatro funciones forman un círculo.
clave: Controlar no es vigilar a la gente: es comparar con el plan.
caza: Mandar o preguntar | Un jefe que decide solo es ((autoritario)). El que consulta y decide con el equipo es ((participativo)). El que deja hacer es [[participativo => liberal => También se le llama *laissez-faire*.]]. La teoría X supone que la gente [[quiere => evita => Por eso hay que vigilarla. La teoría Y supone lo contrario.]] trabajar. En una emergencia puede funcionar mejor el estilo [[liberal => autoritario => No hay tiempo para debatir.]].

# organigrama
caso: En una empresa cada trabajador tiene dos jefes: el de su departamento y el del proyecto en el que está.
r: ¿Qué estructura es? | Matricial | Lineal => En ella cada persona tiene un solo jefe. | Lineal y *staff* => Tiene un solo jefe, y además asesores que no mandan.
s: Dibuja dos ejes: departamentos en columnas y proyectos en filas.
s: Cada persona está en un cruce: es una matriz.
s: Ventaja: junta especialistas de varias áreas.
s: Problema: dos jefes pueden pedir cosas distintas el mismo día.
clave: Mira los jefes de cada persona: uno, lineal; dos, el del departamento y el del proyecto, matricial.
caza: Por dónde viaja un mensaje | Una orden del jefe es comunicación ((descendente)). Una sugerencia de un empleado es ((ascendente)). Entre dos personas del mismo nivel es [[ascendente => horizontal => Ayuda a coordinarse.]]. El *staff* [[da órdenes => aconseja => No tiene autoridad sobre la línea.]]. El grupo que toma café junto cada mañana es organización ((informal)) y [[aparece => no aparece => Nadie lo ha decidido, pero influye.]] en el organigrama.

# motivacion
caso: Una empresa pinta la oficina, arregla la calefacción y sube un poco el sueldo. Las quejas desaparecen, pero nadie trabaja con más ganas.
r: ¿Cómo lo explica Herzberg? | Ha mejorado factores de higiene | Ha mejorado factores de motivación => Son otros: logro, reconocimiento, responsabilidad. | Ha satisfecho la autorrealización => Es de Maslow, y no se consigue con calefacción.
s: Herzberg separa dos listas.
s: Higiene: sueldo, condiciones, seguridad. Si faltan, hay malestar. Si están, no pasa nada especial.
s: Motivación: retos, reconocimiento, aprender. Esos sí dan ganas.
s: La empresa ha quitado el malestar. Le falta dar motivos.
clave: Lo contrario de estar descontento no es estar motivado: es no estar descontento.
caza: Qué mueve a una persona | En la base de la pirámide de Maslow están ((las necesidades básicas)). En la cima, [[el reconocimiento => la autorrealización => El reconocimiento está justo debajo.]]. Según Maslow, una necesidad cubierta [[sigue motivando => deja de motivar => Y aparece la siguiente.]]. Un contrato fijo cubre la necesidad de ((seguridad)). Un equipo en el que te sientes a gusto, la ((social)). Dejar que alguien decida cómo hacer su trabajo encaja con la teoría [[X => Y => Confía en la persona.]] de McGregor.

# contratar
caso: Una heladería necesita a tres personas de junio a septiembre todos los años.
r: ¿Qué contrato encaja? | Fijo discontinuo | Temporal cada verano => Desde la reforma de 2021, el trabajo que se repite por temporadas va con fijo discontinuo. | De prácticas => Es para quien acaba de titularse, relacionado con sus estudios.
s: El trabajo es de temporada, pero se repite siempre en las mismas fechas.
s: No es un imprevisto: es una necesidad fija que va y viene.
s: Con el fijo discontinuo se llama a las mismas personas cada verano y conservan su antigüedad.
clave: No mires cuántos meses dura, sino si vuelve cada año.
caza: Encontrar a la persona | Reclutar es ((atraer candidatos)) y seleccionar, ((elegir entre ellos)). Subir de puesto a alguien de la casa es reclutamiento [[externo => interno => Es más rápido y motiva, aunque no trae ideas nuevas.]]. El contrato normal en España es [[el temporal => el indefinido => El temporal necesita una causa.]]. El convenio colectivo lo acuerdan ((empresas y sindicatos)). El plan de igualdad es obligatorio desde [[500 => 50 => Bajó por fases desde 250, y es de 50 desde 2022.]] trabajadores.

# contabilidad
caso: Una papelería tiene un local de 60 mil euros, mercancía por 8 mil y 2 mil en el banco. Debe 30 mil de hipoteca y 5 mil a proveedores.
r num: ¿Cuánto vale su patrimonio neto, en miles de euros? | 35 | mil €
s: Activo, lo que tiene: $60+8+2=70$.
s: Pasivo, lo que debe: $30+5=35$.
s: Patrimonio neto: lo que quedaría a los dueños tras pagar todo. $70-35=35$.
s: El balance siempre cuadra: activo es igual a patrimonio neto más pasivo.
clave: El activo dice en qué está el dinero. El otro lado, de quién es.
caza: Cada cosa en su sitio | Un ordenador es activo ((no corriente)). El dinero que te deben los clientes es [[pasivo => activo => Es un derecho: te lo tienen que pagar.]]. Un préstamo a diez años es pasivo ((no corriente)). El capital que pusieron los socios es [[activo => patrimonio neto => Es el origen del dinero, y no hay que devolverlo.]]. Lo corriente es lo que se mueve en ((menos de un año)). En el activo se ordena de menos a más [[valor => liquidez => De lo que más tarda en ser dinero al propio dinero.]].

# liquidez
gen: fondo-maniobra
caza: Poder pagar | El fondo de maniobra es activo corriente menos ((pasivo corriente)). Si es negativo, la empresa [[está siempre en quiebra => puede tener problemas para pagar a corto => Un supermercado vive así: cobra al contado y paga a 60 días.]]. La ratio de liquidez compara activo corriente con ((pasivo corriente)). Si vale 0,6, la empresa [[va sobrada => no cubre sus deudas a corto => Por cada euro que vence tiene 60 céntimos.]]. Cuanto más alta es la ratio de endeudamiento, [[menos => más => Compara lo que debe con todo lo que tiene.]] depende de otros.

# resultados
gen: beneficio-neto
caso: Una furgoneta cuesta 24 000 € y se usará 6 años. Al final no valdrá nada.
r num: ¿Cuánto se amortiza cada año? | 4000 | €
s: La furgoneta se paga de golpe, pero se gasta poco a poco.
s: Su coste se reparte entre los años que se usa: $\dfrac{24\,000}{6}=4000$ €.
s: Cada año se apunta ese gasto, aunque no salga dinero de la caja.
s: Si al final se pudiera vender por 3000 €, se repartirían solo 21 000.
clave: Un gasto no es lo mismo que un pago.

# rentabilidad
gen: rentabilidad
caso: Dos tiendas ganan 20 mil euros cada una. En la primera los dueños pusieron 100 mil; en la segunda, 400 mil.
r: ¿Cuál es más rentable para sus dueños? | La primera: 20 % | La segunda: 5 % => Es la que menos rinde: gana lo mismo con cuatro veces más dinero. | Son iguales => Ganan lo mismo, pero no con el mismo dinero.
s: Rentabilidad financiera: beneficio neto entre patrimonio neto.
s: Primera: $\dfrac{20}{100}=20$ %. Segunda: $\dfrac{20}{400}=5$ %.
s: Cada euro puesto en la primera rinde cuatro veces más.
clave: El beneficio es una cantidad. La rentabilidad, una comparación.

# finanzas
caso: Una clínica necesita un aparato de 90 mil euros que en cuatro años estará anticuado. Prefiere pagar una cuota al mes, con el mantenimiento incluido, y cambiarlo al final.
r: ¿Qué le conviene? | *Renting* | *Leasing* => También es un alquiler, pero pensado para poder comprar el bien al final, y el mantenimiento va aparte. | *Factoring* => Sirve para cobrar antes las facturas, no para usar una máquina.
s: No quiere ser dueña: quiere usarlo y renovarlo.
s: El *renting* es un alquiler con mantenimiento y seguro.
s: El *leasing* incluye una opción de compra: tiene sentido si el bien va a durar.
s: Así no inmoviliza 90 mil euros ni pide un préstamo.
clave: Si te lo quieres quedar, *leasing*. Si solo usarlo, *renting*.
caza: De dónde sale el dinero | Guardar beneficios es ((autofinanciación)), y es financiación propia e ((interna)). El capital que aportan los socios es propio pero [[interno => externo => Viene de fuera de la empresa, aunque no se devuelve.]]. Un préstamo es financiación [[propia => ajena => Hay que devolverlo con intereses.]]. Una nave que durará 20 años conviene pagarla con dinero [[a corto => a largo plazo => Si no, habría que devolverlo antes de haberla amortizado.]]. Vender las facturas sin cobrar es ((*factoring*)).

# inversion
gen: van
gen: payback
caza: Tres varas de medir | Actualizar es [[multiplicar => dividir => Se divide entre (1 + i) por cada año.]] para traer un cobro futuro a hoy. Si el VAN es positivo, la inversión ((conviene)). La TIR es el tipo de interés que hace que el VAN sea ((cero)). Una inversión interesa si su TIR [[es menor => es mayor => Rinde más de lo que cuesta el dinero.]] que el tipo de interés. El *pay-back* mide [[cuánto se gana => cuánto se tarda en recuperar => No tiene en cuenta lo que llega después.]].

# maduracion
gen: maduracion
caso: Un supermercado vende lo que compra en 10 días y cobra en caja. A sus proveedores les paga a los 60.
r num: ¿Cuántos días dura su periodo medio de maduración financiero? | -50 | días
s: Periodo económico: 10 días de almacén y 0 de cobro. Total, 10.
s: Paga a los 60 días. Restamos: $10-60=-50$ días.
s: Sale negativo: tiene el dinero de sus clientes 50 días antes de pagar.
s: Por eso puede funcionar con fondo de maniobra negativo.
clave: Negativo aquí es bueno: trabaja con el dinero de otros.
`);
