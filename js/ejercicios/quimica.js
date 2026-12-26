/* Ejercicios de Química. El formato, en js/ejercicios.js. */
EJER('quimica', String.raw`
# estructura-atomica
gen: salto-hidrogeno
caza: Del átomo de Bohr al orbital | En el modelo de Bohr el electrón solo puede estar en ((órbitas con una energía fija)). Al subir de nivel el átomo [[emite => absorbe => Para subir necesita energía: se la quita a un fotón.]] luz. Al bajar la devuelve en forma de ((fotón)). El espectro de emisión es [[continuo, como el arcoíris => de rayas sueltas => Solo hay unos saltos posibles, y cada uno da un color.]]. Hoy se habla de orbitales: la zona donde [[el electrón gira => es más probable encontrar el electrón => No hay camino que seguir, solo probabilidad.]].

# configuracion
caso: El hierro tiene número atómico 26.
r: ¿Cuál es la configuración del ion $\mathrm{Fe^{2+}}$? | $[\mathrm{Ar}]\,3d^6$ | $[\mathrm{Ar}]\,3d^4\,4s^2$ => Los electrones que salen primero son los 4s, no los 3d. | $[\mathrm{Ar}]\,3d^6\,4s^2$ => Ese es el átomo neutro: faltan por quitar dos electrones.
s: El argón tiene 18 electrones: quedan 8 por colocar.
s: Al llenar, el 4s va antes que el 3d: $[\mathrm{Ar}]\,3d^6\,4s^2$.
s: Para formar $\mathrm{Fe^{2+}}$ se quitan dos. Salen los de la capa más externa, que es la 4.
s: Queda $[\mathrm{Ar}]\,3d^6$.
clave: El 4s se llena el primero y se vacía el primero.
vf: Números cuánticos
- La combinación $n=2$, $l=2$, $m=0$ es posible => El número $l$ va de 0 a $n-1$: con $n=2$ solo valen 0 y 1. No hay orbital 2d.
+ En un orbital 3p caben dos electrones como máximo => En cualquier orbital caben dos, con espines contrarios. Es el principio de Pauli.
+ En el nivel 3 caben 18 electrones => Son $2n^2$: dos en el 3s, seis en el 3p y diez en el 3d.
- El nitrógeno tiene dos electrones 2p emparejados => Según Hund ocupan un orbital cada uno, con el mismo espín.

# tabla-periodica
caso: Las energías de ionización sucesivas de un elemento son 738, 1451, 7733 y 10 540 kJ/mol.
r: ¿En qué grupo está? | En el 2 | En el 3 => Haría falta que el salto grande viniera después del tercer electrón. | En el 1 => En ese caso el segundo electrón ya costaría muchísimo más que el primero.
s: Cada electrón cuesta más que el anterior, porque el ion es más positivo.
s: Busca el salto que no encaja: de 1451 a 7733, más de cinco veces más.
s: Eso pasa al sacar el tercero: ya es de una capa interior, más cerca del núcleo.
s: Por tanto en la última capa había dos electrones: grupo 2. Es el magnesio.
clave: El salto grande está justo después del último electrón de valencia.
caza: Recorrer la tabla | En un periodo todos los elementos tienen el mismo número de ((capas)). Hacia la derecha el radio atómico [[aumenta => disminuye => Hay más protones tirando de la misma capa.]]. Al bajar en un grupo el radio ((aumenta)), porque hay una capa más. La energía de ionización, al bajar, [[aumenta => disminuye => El electrón está más lejos y más protegido: cuesta menos sacarlo.]]. De los elementos del periodo 3, el más grande es [[el cloro => el sodio => Está a la izquierda: es el que tiene menos protones.]].

# iones
caso: Los iones $\mathrm{O^{2-}}$, $\mathrm{F^-}$, $\mathrm{Na^+}$ y $\mathrm{Mg^{2+}}$ tienen 10 electrones cada uno. Sus números atómicos son 8, 9, 11 y 12.
r: ¿Cuál es el más pequeño? | $\mathrm{Mg^{2+}}$ | $\mathrm{O^{2-}}$ => Es el más grande: solo 8 protones para sujetar los mismos 10 electrones. | $\mathrm{F^-}$ => Tiene menos protones que el sodio y el magnesio.
s: Son isoelectrónicos: la misma nube de 10 electrones en todos.
s: Lo que cambia es cuántos protones tiran de ella: 8, 9, 11 y 12.
s: A más protones, más apretada: el menor es $\mathrm{Mg^{2+}}$ y el mayor, $\mathrm{O^{2-}}$.
clave: Con los mismos electrones, manda el número de protones.
vf: Iones y electronegatividad
+ Un catión es más pequeño que su átomo => Pierde electrones, a veces una capa entera, y el núcleo sujeta mejor los que quedan.
- El elemento más electronegativo es el oxígeno => Es el flúor. El oxígeno es el segundo.
- El oxígeno tiene mayor energía de ionización que el nitrógeno => Es la excepción que cae: en el oxígeno hay dos electrones en el mismo orbital p, se repelen y uno sale con más facilidad.

# enlace
caso: Vas a dibujar la estructura de Lewis del dióxido de carbono, $\mathrm{CO_2}$. El carbono tiene 4 electrones de valencia y el oxígeno, 6.
r: ¿Cómo quedan los enlaces? | Dos enlaces dobles | Dos enlaces simples => Al carbono le faltarían cuatro electrones para el octeto. | Un doble y un simple => Uno de los dos oxígenos o el carbono se quedaría sin octeto.
s: Cuenta los electrones de valencia: $4+2\cdot6=16$.
s: Pon el carbono en el centro y un enlace simple a cada oxígeno. Se gastan 4 y quedan 12, seis para cada oxígeno.
s: Los oxígenos ya tienen octeto, pero el carbono solo tiene 4 electrones alrededor.
s: Cada oxígeno pasa un par libre al enlace: $\mathrm{O=C=O}$, con dos pares libres en cada oxígeno. Ahora todos tienen ocho.
clave: Si al átomo central le faltan electrones, se comparten más pares: no se añaden electrones nuevos.
caza: Dos maneras de unirse | En la sal común, el sodio ((cede un electrón)) al cloro. Se unen por [[los electrones que comparten => la atracción entre cargas opuestas => En el enlace iónico no se comparte nada: hay iones que se atraen.]]. El enlace covalente se da entre [[un metal y un no metal => dos no metales => Los dos quieren ganar electrones, así que los comparten.]]. La molécula $\mathrm{N_2}$ tiene ((un enlace triple)). Un par de electrones que no participa en ningún enlace es ((un par libre)).

# geometria
caso: El boro tiene 3 electrones de valencia y el nitrógeno, 5. Compara $\mathrm{BF_3}$ y $\mathrm{NF_3}$.
r: ¿Cuál de las dos moléculas es polar? | Solo $\mathrm{NF_3}$ | Solo $\mathrm{BF_3}$ => Es plana y simétrica: sus tres enlaces polares se anulan. | Las dos => La fórmula se parece, pero la forma no.
s: En $\mathrm{BF_3}$ el boro usa sus tres electrones en tres enlaces: no le queda ningún par libre. Tres pares, forma plana triangular.
s: Los enlaces B–F son polares, pero apuntan a las esquinas de un triángulo: se compensan y la molécula es apolar.
s: En $\mathrm{NF_3}$ al nitrógeno le sobra un par libre. Cuatro pares, pirámide trigonal.
s: Los tres enlaces quedan hacia el mismo lado y no se anulan: es polar.
clave: Para la polaridad hacen falta dos cosas: enlaces polares y una forma que no los anule.
vf: Formas de las moléculas
- El agua es lineal porque tiene dos enlaces => Tiene además dos pares libres, que empujan los enlaces: es angular, con 104,5°.
+ En el metano los ángulos son de 109,5° => Cuatro pares iguales se separan todo lo posible: un tetraedro.
- En $\mathrm{BeCl_2}$ el berilio tiene hibridación $sp^3$ => Hay dos direcciones: hibridación $sp$ y forma lineal.
+ $\mathrm{CO_2}$ tiene enlaces polares y es apolar => Es lineal: los dos enlaces tiran en sentidos contrarios con la misma fuerza.

# fuerzas-solidos
caso: Un sólido blanco se funde a 801 °C. No conduce la corriente en sólido, pero sí cuando se funde o se disuelve en agua.
r: ¿Qué tipo de sólido es? | Iónico | Metálico => Un metal conduce también en estado sólido. | Red covalente => No se disuelve en agua ni conduce al fundirse. | Molecular => Se fundiría a temperaturas mucho más bajas.
s: El punto de fusión es alto: las partículas están unidas con fuerza. Se descarta el molecular.
s: En sólido no conduce: no hay cargas libres. Se descarta el metal.
s: Al fundirse o disolverse conduce: aparecen cargas que se mueven. Son iones, que en el cristal estaban fijos.
s: Es un sólido iónico. Por el dato de fusión, la sal común.
clave: La pregunta que más separa es cuándo conduce: siempre, nunca o solo fundido.
caza: Romper, doblar, fundir | Un cristal iónico golpeado se rompe porque quedan enfrentadas ((cargas iguales)). Un metal se deja doblar porque [[sus átomos no están unidos => sus electrones se mueven con él => El mar de electrones sigue sujetando los iones cuando las capas resbalan.]]. El diamante es ((una red de enlaces covalentes)). El grafito, también de carbono, [[no conduce => conduce la electricidad => Tiene electrones que se mueven por las capas.]]. Cuando el hielo se funde se rompen [[los enlaces O–H => las uniones entre moléculas => Las moléculas de agua siguen enteras.]].

# intermoleculares
caso: Los puntos de ebullición son: $\mathrm{HF}$, 20 °C; $\mathrm{HCl}$, −85 °C; $\mathrm{HBr}$, −67 °C.
r: ¿Por qué el $\mathrm{HF}$ hierve mucho más alto? | Forma enlaces de hidrógeno | Tiene más electrones => Es el que menos tiene de los tres. | Su enlace H–F es más fuerte => Al hervir no se rompe ese enlace, sino las uniones entre moléculas.
s: Al hervir, las moléculas se separan entre sí. Cuenta la fuerza entre moléculas, no el enlace de dentro.
s: Si solo contara el tamaño, el $\mathrm{HF}$ sería el que hierve más bajo.
s: Tiene un hidrógeno unido a flúor, muy electronegativo y pequeño. Se forma un enlace de hidrógeno con el flúor de la molécula vecina.
s: Entre $\mathrm{HCl}$ y $\mathrm{HBr}$ ya no hay enlaces de hidrógeno: gana el que tiene más electrones, por las fuerzas de London.
clave: Busca primero H unido a F, O o N. Si no lo hay, compara tamaños.
vf: Energía de red
+ El $\mathrm{MgO}$ tiene mayor energía reticular que el $\mathrm{NaCl}$ => Sus iones tienen carga 2 y son pequeños: se atraen mucho más.
- Las fuerzas de London solo existen en las moléculas apolares => Existen en todas. En las apolares son las únicas.
- Un aislante tiene electrones libres => Entre su banda llena y la vacía hay un salto muy grande que los electrones no pueden dar.

# termoquimica
caso: Para romper un mol de enlaces hacen falta: H–H, 436 kJ; Cl–Cl, 243 kJ; H–Cl, 432 kJ. Reacción: $\mathrm{H_2+Cl_2\to2HCl}$.
r num: ¿Cuánto vale su entalpía? | -185 | kJ
s: Primero se rompen los enlaces de los reactivos. Cuesta energía: $436+243=679$ kJ.
s: Después se forman los de los productos. Devuelve energía: son dos H–Cl, $2\cdot432=864$ kJ.
s: $\Delta H=\text{rotos}-\text{formados}=679-864=-185$ kJ.
s: Es negativa: se devuelve más de lo que se gastó. La reacción es exotérmica.
clave: Con energías de enlace es reactivos menos productos, al revés que con entalpías de formación.
caza: Calor que entra y sale | En una reacción exotérmica los productos tienen [[más => menos => La diferencia es lo que se ha ido en forma de calor.]] energía que los reactivos, y su entalpía es ((negativa)). Romper un enlace [[libera energía => cuesta energía => Hay que separar átomos que se atraen.]] y formarlo ((la libera)). Una bolsa de frío instantáneo usa una reacción [[exotérmica => endotérmica => Absorbe calor de tu mano, y por eso la notas fría.]].

# hess
gen: hess-formacion
caso: Se conocen dos reacciones: $\mathrm{C+O_2\to CO_2}$, con $\Delta H=-393{,}5$ kJ, y $\mathrm{CO+\tfrac12O_2\to CO_2}$, con $\Delta H=-283$ kJ.
r num: ¿Qué entalpía tiene $\mathrm{C+\tfrac12O_2\to CO}$? | -110,5 | kJ
s: Coloca las dos para que al sumarlas salga la que buscas. El carbono va a la izquierda: la primera se queda como está.
s: El $\mathrm{CO}$ tiene que quedar a la derecha: la segunda se da la vuelta, y su entalpía cambia de signo, $+283$ kJ.
s: Al sumar, el $\mathrm{CO_2}$ aparece a los dos lados y se va. También medio $\mathrm{O_2}$.
s: $\Delta H=-393{,}5+283=-110{,}5$ kJ.
clave: Dar la vuelta cambia el signo. Multiplicar la reacción multiplica la entalpía.

# espontaneidad
gen: temperatura-gibbs
vf: Orden, desorden y Gibbs
+ La entropía aumenta cuando un líquido se evapora => En el gas las moléculas tienen muchísimas más maneras de colocarse.
- Una reacción espontánea es siempre rápida => Espontánea quiere decir que puede ocurrir sola, no que tenga prisa. El diamante se convierte en grafito sin que nadie lo vea.
- Si $\Delta H<0$ y $\Delta S>0$, solo es espontánea en caliente => Los dos términos ayudan: es espontánea a cualquier temperatura.
- En la reacción $\mathrm{N_2+3H_2\to2NH_3}$ la entropía aumenta => De cuatro moles de gas se pasa a dos: hay menos desorden.

# cinetica
caza: La barrera | Para reaccionar, las moléculas tienen que chocar con ((energía suficiente y buena orientación)). La energía mínima que necesitan es [[la entalpía => la energía de activación => La entalpía es la diferencia entre el final y el principio, no la altura de la barrera.]]. Al calentar, la barrera [[baja => queda igual => Lo que cambia es que hay más moléculas capaces de saltarla.]]. Un catalizador ((ofrece un camino con menos barrera)). Con él, la reacción da [[más producto => el mismo producto en menos tiempo => No cambia la entalpía ni el equilibrio, solo la velocidad.]].
caso: Una reacción tiene una energía de activación de 80 kJ/mol y una entalpía de −30 kJ/mol.
r num: ¿Cuál es la energía de activación de la reacción inversa? | 110 | kJ/mol
s: Dibuja el diagrama: los reactivos, la cima a 80 kJ por encima y los productos 30 kJ por debajo de los reactivos.
s: La inversa empieza en los productos y tiene que subir hasta la misma cima.
s: Primero recupera los 30 kJ y después sube los 80: $80-(-30)=110$ kJ/mol.
clave: La cima es la misma en los dos sentidos: solo cambia desde dónde empiezas a subir.

# ecuacion-velocidad
gen: orden-reaccion
caso: La reacción $\mathrm{2A+B\to C}$ tiene la ecuación de velocidad $v=k[\mathrm{A}]^2$.
r: ¿Qué pasa si se duplica solo la concentración de B? | La velocidad no cambia | Se duplica => Lo haría si el orden respecto a B fuera 1, pero B no aparece. | Se hace cuatro veces mayor => Eso pasaría al duplicar A.
s: Mira la ecuación de velocidad, no la reacción ajustada.
s: B no aparece: su orden es cero.
s: B hace falta para reaccionar, pero echar más no acelera la etapa lenta, que es la que marca el ritmo.
clave: Reacción ajustada y ecuación de velocidad son dos cosas distintas. La segunda sale del laboratorio.
vf: Medir la velocidad
+ La velocidad de una reacción suele bajar con el tiempo => Quedan menos reactivos y hay menos choques.
- La constante $k$ no depende de la temperatura => Crece al calentar. De las concentraciones, en cambio, no depende.
- Una reacción de orden 1 tiene $k$ en $\text{mol}\,\text{L}^{-1}\,\text{s}^{-1}$ => Esas son las unidades de la velocidad. Con orden 1, $k$ se mide en $\text{s}^{-1}$.

# equilibrio
gen: constante-equilibrio
caso: A cierta temperatura $K_c=50$ para $\mathrm{H_2+I_2\rightleftharpoons2HI}$. En un recipiente hay 0,1 M de $\mathrm{H_2}$, 0,1 M de $\mathrm{I_2}$ y 1 M de $\mathrm{HI}$.
r: ¿Hacia dónde avanza la reacción? | Hacia los reactivos | Hacia los productos => Pasaría si el cociente fuera menor que 50. | Ya está en equilibrio => El cociente no coincide con la constante.
s: Calcula el cociente con lo que hay ahora: $Q=\dfrac{[\mathrm{HI}]^2}{[\mathrm{H_2}][\mathrm{I_2}]}=\dfrac{1^2}{0{,}1\cdot0{,}1}=100$.
s: Compáralo con la constante: $100>50$.
s: Hay demasiado producto. Para bajar hasta 50 tiene que gastarse $\mathrm{HI}$: avanza hacia la izquierda.
clave: Q mayor que K, hacia atrás. Q menor que K, hacia delante.
caza: Un equilibrio no es un reposo | En el equilibrio las dos reacciones [[se han parado => siguen a la misma velocidad => Es un equilibrio dinámico: se forma tanto como se deshace.]]. Las concentraciones ((ya no cambian)). En la constante no aparecen [[los gases => los sólidos ni los líquidos puros => Su concentración no varía.]]. Una constante muy grande indica que al final hay sobre todo ((productos)).

# le-chatelier
caso: $\mathrm{N_2(g)+3H_2(g)\rightleftharpoons2NH_3(g)}$, con $\Delta H=-92$ kJ. Una fábrica quiere más amoniaco.
r: ¿Qué cambio de presión y temperatura le conviene al equilibrio? | Más presión y menos temperatura | Más presión y más temperatura => La reacción suelta calor: si calientas, el equilibrio se va hacia atrás. | Menos presión y menos temperatura => Con menos presión va hacia donde hay más moles de gas, que son los reactivos.
s: Moles de gas: 4 a la izquierda y 2 a la derecha. Al apretar, el sistema ocupa menos yendo hacia la derecha.
s: Es exotérmica: el calor es como un producto. Si lo quitas enfriando, el sistema lo repone yendo hacia la derecha.
s: Las dos cosas favorecen el amoniaco. En la fábrica usan unos 450 °C porque en frío tardaría demasiado.
clave: El equilibrio dice cuánto se forma; la cinética, cuánto tarda. La industria busca un punto medio.
caza: Llevar la contraria | Si añades un reactivo, el equilibrio va hacia ((los productos)) y la constante [[aumenta => no cambia => Solo la temperatura cambia el valor de K.]]. Si quitas producto, se forma ((más producto)). Un catalizador desplaza el equilibrio [[hacia los productos => hacia ningún lado => Acelera por igual la reacción de ida y la de vuelta.]]. Si la reacción es endotérmica, calentar [[la perjudica => la favorece => El sistema gasta el calor que le das.]]. Con los mismos moles de gas a los dos lados, la presión ((no tiene efecto)).

# solubilidad
gen: solubilidad-ks
caso: En una disolución saturada de $\mathrm{CaF_2}$ la concentración de $\mathrm{Ca^{2+}}$ es $2\cdot10^{-4}$ M.
r num: ¿Qué concentración de $\mathrm{F^-}$ hay, en mM? | 0,4 | mM
s: Escribe cómo se disuelve: $\mathrm{CaF_2(s)\rightleftharpoons Ca^{2+}+2F^-}$.
s: Por cada ion calcio aparecen dos iones fluoruro.
s: $[\mathrm{F^-}]=2\cdot2\cdot10^{-4}=4\cdot10^{-4}$ M $=0{,}4$ mM.
s: Con esto, $K_s=2\cdot10^{-4}\cdot(4\cdot10^{-4})^2=3{,}2\cdot10^{-11}$.
clave: Escribe siempre la disociación antes de la fórmula: de ahí salen los 2 y los exponentes.

# precipitacion
caso: Se mezclan 50 mL de $\mathrm{AgNO_3}$ $2\cdot10^{-4}$ M con 50 mL de $\mathrm{NaCl}$ $2\cdot10^{-4}$ M. Para el $\mathrm{AgCl}$, $K_s=1{,}8\cdot10^{-10}$.
r: ¿Aparece precipitado? | Sí, porque $Q>K_s$ | No, porque $Q<K_s$ => Compara otra vez: $10^{-8}$ es mayor que $10^{-10}$. | No, porque las dos sales son solubles => Lo son, pero sus iones mezclados forman otra que no lo es.
s: Al mezclar, el volumen pasa a 100 mL: cada concentración se queda en la mitad, $10^{-4}$ M.
s: Calcula el producto con lo que hay: $Q=[\mathrm{Ag^+}][\mathrm{Cl^-}]=10^{-4}\cdot10^{-4}=10^{-8}$.
s: $10^{-8}>1{,}8\cdot10^{-10}$: hay más iones de los que admite la disolución. El sobrante precipita.
clave: Primero la dilución y después el producto. Olvidar que el volumen se suma es el fallo típico.
vf: Más o menos soluble
- El $\mathrm{AgCl}$ se disuelve mejor en agua con sal que en agua pura => Es el ion común: ya hay cloruro, así que cabe menos $\mathrm{AgCl}$.
+ El $\mathrm{Mg(OH)_2}$ se disuelve al añadir un ácido => El ácido gasta los $\mathrm{OH^-}$ y el equilibrio repone más: el sólido se va disolviendo.
- Al añadir ion común cambia el valor de $K_s$ => Cambia la solubilidad. El producto $K_s$ solo depende de la temperatura.

# acido-base
gen: ph-fuerte
caza: Protones | Según Brønsted, un ácido ((cede un protón)). Al hacerlo se convierte en [[su ácido conjugado => su base conjugada => Lo que queda podría volver a coger el protón: es una base.]]. El agua puede hacer de las dos cosas: es ((anfótera)). Una disolución de pH 3 tiene [[el doble de => cien veces más => Cada unidad de pH es un factor 10, y de 5 a 3 hay dos.]] protones que una de pH 5. Un ácido débil es el que [[está muy diluido => se disocia solo en parte => Débil habla de cuánto se disocia. Diluido, de cuánto hay.]].

# acidos-debiles
gen: ph-debil
caso: Se disuelven en agua, por separado, $\mathrm{NaCl}$, $\mathrm{NH_4Cl}$ y $\mathrm{CH_3COONa}$.
r: ¿Cuál da una disolución ácida? | $\mathrm{NH_4Cl}$ | $\mathrm{NaCl}$ => Viene de un ácido fuerte y una base fuerte: pH 7. | $\mathrm{CH_3COONa}$ => El acetato es la base conjugada de un ácido débil: da pH básico.
s: Separa cada sal en sus iones y pregunta de dónde viene cada uno.
s: $\mathrm{Na^+}$ y $\mathrm{Cl^-}$ vienen de una base y un ácido fuertes: no reaccionan con el agua.
s: $\mathrm{NH_4^+}$ viene del amoniaco, una base débil. Sí cede su protón: $\mathrm{NH_4^++H_2O\rightleftharpoons NH_3+H_3O^+}$.
s: Aparece $\mathrm{H_3O^+}$, así que el pH baja de 7.
clave: Solo reacciona con el agua el ion que viene del débil. El pH se inclina hacia el fuerte.

# valoraciones
gen: valoracion
caza: Gota a gota | En el punto de equivalencia ((los moles de ácido y de base se han compensado)). Si valoras un ácido fuerte con una base fuerte, el pH en ese punto es ((7)). Si el ácido es débil, el pH es [[menor que 7 => mayor que 7 => Queda la base conjugada del ácido débil, que reacciona con el agua.]]. El indicador tiene que cambiar de color [[a pH 7 siempre => cerca del pH de equivalencia => Con un ácido débil sirve la fenolftaleína, que vira entre 8 y 10.]]. Una disolución reguladora se prepara con [[un ácido fuerte y su sal => un ácido débil y su sal => Hace falta una pareja que pueda coger y soltar protones.]].

# redox
caso: Hay que ajustar en medio ácido la semirreacción $\mathrm{MnO_4^-\to Mn^{2+}}$.
r num: ¿Cuántos electrones gana cada $\mathrm{MnO_4^-}$? | 5 | electrones
s: Número de oxidación del manganeso: en $\mathrm{MnO_4^-}$, $x+4\cdot(-2)=-1$, así que $x=+7$. Al final es $+2$.
s: Baja de 7 a 2: gana 5 electrones. Se reduce.
s: Para ajustar, los 4 oxígenos se compensan con 4 aguas a la derecha, y los 8 hidrógenos de esas aguas, con $\mathrm{8H^+}$ a la izquierda.
s: $\mathrm{MnO_4^-+8H^++5e^-\to Mn^{2+}+4H_2O}$. Comprueba las cargas: $-1+8-5=+2$ y a la derecha $+2$.
clave: El orden: oxígenos con agua, hidrógenos con protones y cargas con electrones. Los electrones, al final.
vf: Quién gana y quién pierde
- El oxidante se oxida => El oxidante oxida al otro. Él gana los electrones: se reduce.
+ Si el número de oxidación sube, el elemento se oxida => Ha perdido electrones, que son negativos.
- Puede haber oxidación sin reducción => Los electrones que uno suelta los tiene que coger otro. Van siempre juntas.
+ En $\mathrm{H_2SO_4}$ el azufre tiene $+6$ => $2\cdot1+x+4\cdot(-2)=0$.

# pilas
gen: pila
caza: Dentro de una pila | En el ánodo ocurre ((la oxidación)). Los electrones van por el cable [[del cátodo al ánodo => del ánodo al cátodo => Salen de donde se sueltan, en la oxidación.]]. El puente salino deja pasar [[electrones => iones => Compensa las cargas para que la pila siga funcionando.]]. Se reduce el que tiene el potencial de reducción ((mayor)). Para proteger un barco de hierro se le pone un bloque de zinc, que [[se reduce => se oxida en su lugar => El zinc pierde electrones con más facilidad que el hierro. Se llama protección catódica.]].

# electrolisis
gen: faraday
vf: Pila y electrólisis
+ En la electrólisis, el ánodo también es donde ocurre la oxidación => Lo que cambia es el signo, no la reacción.
- Una electrólisis produce electricidad => La gasta: fuerza una reacción que sola no ocurriría.
- Con la misma carga se depositan los mismos gramos de cualquier metal => Depende de su masa atómica y de cuántos electrones necesita cada ion.
+ Al doblar el tiempo se deposita el doble => La masa es proporcional a la carga, y la carga es intensidad por tiempo.

# organica
caso: Una molécula tiene esta cadena: $\mathrm{CH_3-CH(CH_3)-CH_2-CH_2OH}$.
r: ¿Cómo se llama? | 3-metilbutan-1-ol | 2-metilbutan-4-ol => El grupo OH manda: tiene que llevar el número más bajo. | Pentan-1-ol => Tiene los mismos átomos, pero la cadena más larga es de cuatro carbonos.
s: El grupo principal es el alcohol: el nombre acaba en *-ol*.
s: La cadena más larga que lo contiene tiene 4 carbonos: butano.
s: Se numera desde el extremo del OH, para que lleve el número más bajo: el OH queda en el 1.
s: En el carbono 3 cuelga un metilo: 3-metilbutan-1-ol.
clave: Primero el grupo que manda, después la cadena y al final los números.
caza: Familias | El carbono forma siempre ((cuatro enlaces)). Un hidrocarburo con un enlace doble acaba en [[-ano => -eno => -ano es para los que solo tienen enlaces simples.]] y con uno triple, en ((-ino)). El grupo –COOH es de [[un aldehído => un ácido carboxílico => El aldehído es –CHO, con un solo oxígeno.]]. El grupo –O– entre dos carbonos es de [[un éster => un éter => El éster es –COO–, con dos oxígenos.]]. Si hay un ácido y un alcohol, en el nombre manda ((el ácido)).

# isomeria
caso: Cuatro moléculas: but-1-eno, but-2-eno, butan-2-ol y propan-2-ol.
r: ¿Cuál tiene isomería óptica? | Butan-2-ol | Propan-2-ol => El carbono del OH lleva dos metilos iguales. | But-2-eno => Tiene isomería cis-trans, no óptica. | But-1-eno => No tiene ningún carbono con cuatro grupos distintos.
s: Busca un carbono unido a cuatro grupos distintos: un carbono quiral.
s: En el butan-2-ol, el carbono 2 lleva H, OH, $\mathrm{CH_3}$ y $\mathrm{C_2H_5}$. Los cuatro son diferentes.
s: En el propan-2-ol, el carbono central lleva dos $\mathrm{CH_3}$: no vale.
s: Las dos formas del butan-2-ol son como la mano izquierda y la derecha.
clave: Escribe los cuatro grupos de cada carbono. Si dos coinciden, ese carbono no es quiral.
vf: Mismas piezas
+ El etanol y el dimetil éter son isómeros => Los dos son $\mathrm{C_2H_6O}$. Cambia el grupo funcional: isomería de función.
- El but-1-eno tiene formas cis y trans => Uno de los carbonos del doble enlace lleva dos hidrógenos iguales.
- El butano y el metilpropano son isómeros de posición => Son de cadena: cambia el esqueleto, no el lugar de un grupo.

# reacciones-organicas
caso: Se añade $\mathrm{HBr}$ al propeno, $\mathrm{CH_3-CH=CH_2}$.
r: ¿Cuál es el producto principal? | 2-bromopropano | 1-bromopropano => Se forma, pero poco: el hidrógeno prefiere el carbono que ya tiene más. | 1,2-dibromopropano => Para eso haría falta añadir $\mathrm{Br_2}$.
s: Es una adición: se abre el enlace doble y cada carbono recibe un trozo del $\mathrm{HBr}$.
s: Regla de Markovnikov: el hidrógeno va al carbono que ya tiene más hidrógenos, el $\mathrm{CH_2}$ del extremo.
s: El bromo va al otro, el del centro: $\mathrm{CH_3-CHBr-CH_3}$, 2-bromopropano.
clave: En la adición, el hidrógeno va al carbono que más tiene. En la eliminación (Saytzeff), sale del que menos tiene.
caza: Tres reacciones | En una adición ((desaparece el enlace doble)). En una eliminación [[se abre un enlace doble => aparece un enlace doble => Salen dos trozos de carbonos vecinos y entre ellos se forma el doble.]]. Al calentar un alcohol con ácido sulfúrico sale ((agua)) y queda [[un alcano => un alqueno => Es una deshidratación: se forma un enlace doble.]]. Cambiar un H del benceno por un $\mathrm{NO_2}$ es [[una adición => una sustitución => Entra uno y sale otro. El anillo conserva sus enlaces.]].

# oxidacion-esteres
caso: Se calientan ácido etanoico y etanol con unas gotas de ácido sulfúrico. El frasco huele a pegamento.
r: ¿Qué se ha formado? | Etanoato de etilo y agua | Etanoato de etilo solo => Falta una molécula: la que sale al unirse las dos. | Etanal y agua => El etanal se obtiene oxidando el etanol, no con un ácido orgánico.
s: Un ácido y un alcohol dan un éster: es una esterificación.
s: El ácido pierde su OH y el alcohol, un H. Salen juntos en forma de agua: es una condensación.
s: $\mathrm{CH_3COOH+CH_3CH_2OH\rightleftharpoons CH_3COOCH_2CH_3+H_2O}$.
s: El nombre: primero la parte del ácido, etanoato, y después la del alcohol, de etilo.
clave: La reacción va en los dos sentidos. Quitando el agua sale más éster.
vf: Oxidar un alcohol
+ Un alcohol primario puede acabar en ácido carboxílico => Pasa antes por aldehído. Con un oxidante fuerte no se detiene ahí.
- Al oxidar el propan-2-ol se obtiene propanal => Es un alcohol secundario: da una cetona, la propanona.
+ Un alcohol terciario no se oxida con facilidad => Su carbono no tiene ningún hidrógeno que perder. Habría que romper la cadena.

# polimeros
caso: Una cadena de polietileno tiene una masa molar de 56 000 g/mol. El eteno, $\mathrm{C_2H_4}$, tiene 28 g/mol.
r num: ¿Cuántos monómeros la forman? | 2000 | monómeros
s: Es un polímero de adición: el monómero abre su enlace doble y se engancha al siguiente.
s: No se pierde ningún átomo, así que la masa de la cadena es la suma de las de sus piezas.
s: $\dfrac{56\,000}{28}=2000$ monómeros.
clave: En la condensación habría que descontar el agua que sale en cada unión.
caza: Hacer cadenas | El PVC se fabrica con ((cloruro de vinilo)). Es un polímero de [[condensación => adición => El monómero tiene un enlace doble y no sale ninguna molécula.]]. El nailon se forma uniendo ((un diácido y una diamina)), y en cada unión sale [[oxígeno => agua => El ácido pone el OH y la amina, el H.]]. En el polietileno ya hecho [[siguen => ya no están => Se abrieron para enganchar las piezas.]] los enlaces dobles.

# tipos-plasticos
caso: Una botella se ablanda con el calor y se puede volver a moldear. El mango de una sartén no se funde: si lo calientas mucho, se quema.
r: ¿Qué tipo de plástico es el mango? | Termoestable | Termoplástico => Es el de la botella: se ablanda con el calor. | Elastómero => Es el que se estira y vuelve, como una goma.
s: Mira qué une las cadenas entre sí.
s: En la botella solo hay fuerzas débiles: con calor resbalan y se puede moldear otra vez.
s: En el mango las cadenas están unidas por enlaces covalentes, en una red. No pueden resbalar.
s: Por eso aguanta el calor de la sartén y no se puede reciclar fundiéndolo.
clave: Pocas uniones entre cadenas, elástico. Muchas, rígido para siempre. Ninguna, se funde.
vf: Plásticos y naturaleza
+ El polietileno de alta densidad tiene cadenas rectas => Se empaquetan mejor: sale más rígido y denso.
- Todos los polímeros son artificiales => El almidón, la celulosa, las proteínas y el ADN son polímeros naturales.
- Vulcanizar el caucho es fundirlo para moldearlo => Es unir sus cadenas con puentes de azufre, para que recupere la forma.
`);
