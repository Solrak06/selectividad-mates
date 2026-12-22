TEMARIO_DE('quimica', String.raw`
# estructura-atomica | Estructura del átomo | Estructura de la materia
idea: Los electrones ocupan orbitales con energías fijas, y cuatro números bastan para identificar a cada uno.
## De Bohr al modelo actual
Bohr propuso órbitas con energía fija: explica el espectro del hidrógeno, pero no el de los demás átomos. El modelo mecanocuántico habla de **orbitales**, regiones donde es muy probable encontrar al electrón.
= Energía del fotón emitido: $\Delta E=hf=\dfrac{hc}{\lambda}$
= Fórmula de Rydberg: $\dfrac1\lambda=R_H\left(\dfrac1{n_1^2}-\dfrac1{n_2^2}\right)$
## Números cuánticos
| Número | Valores | Qué indica |
| Principal n | 1, 2, 3… | Tamaño y energía |
| Secundario l | de 0 a n − 1 | Forma: s, p, d, f |
| Magnético m | de −l a +l | Orientación |
| Espín s | +1/2 o −1/2 | Giro del electrón |
## Configuración electrónica
1. **Aufbau**: se llenan antes los de menor $n+l$ (a igualdad, el de menor $n$).
2. **Pauli**: no hay dos electrones con los cuatro números iguales; caben 2 por orbital.
3. **Hund**: en orbitales de igual energía, primero uno en cada uno con espines paralelos.
Orden: 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p. Excepciones que caen: Cr ([Ar] 3d⁵ 4s¹) y Cu ([Ar] 3d¹⁰ 4s¹).
ej: ¿Es posible la combinación (2, 2, 0, +1/2)? || No: si $n=2$, $l$ solo puede valer 0 o 1.
! Al formar cationes de metales de transición, quitar antes los electrones 3d que los 4s. Es al revés: salen primero los 4s.
> Te dan combinaciones de números cuánticos y hay que decir cuáles son posibles, por qué y a qué orbital corresponden.
? ¿Cuántos electrones caben en el nivel n = 3? :: 18, porque caben $2n^2$.
? ¿Cuántos orbitales d hay en un nivel? :: Cinco: m va de −2 a +2.
? ¿Qué dice el principio de exclusión de Pauli? :: Que en un átomo no puede haber dos electrones con los cuatro números cuánticos iguales.
## Por qué cambió el modelo
flujo: Rutherford: electrones girando > deberían perder energía y caer > pero los espectros son **rayas**, no un arcoíris > Bohr: solo hay ciertas energías > De Broglie y Heisenberg: el electrón no es una bolita con trayectoria > orbital: zona de probabilidad
= Energía en el hidrógeno: $E_n=-\dfrac{13{,}6}{n^2}\ \text{eV}$
= Energía de un fotón: $\Delta E=h\nu=\dfrac{hc}{\lambda}$
guia: ¿Qué color emite el hidrógeno cuando el electrón baja de $n=3$ a $n=2$? ($hc=1240$ eV·nm)
paso: ¿Emite o absorbe? | Emite => Baja de nivel: suelta la energía que le sobra. | Absorbe => Eso es al subir. | Ninguna => Cambia de energía, así que hay fotón.
paso: ¿Cuánta energía? | $13{,}6\left(\dfrac14-\dfrac19\right)=1{,}89$ eV => Resta de los dos niveles. | $13{,}6\cdot(3-2)=13{,}6$ eV => Los niveles no están igual de separados. | $\dfrac{13{,}6}{9}=1{,}51$ eV => Es la energía del nivel 3.
paso: ¿Longitud de onda? | $\dfrac{1240}{1{,}89}\approx656$ nm => Rojo: la raya más conocida del hidrógeno. | 2344 nm => Has multiplicado. | 65 nm => Revisa los decimales.
fin: 656 nm, la raya roja de la serie de Balmer.
clasifica: ¿Son posibles estos números cuánticos (n, l, m, s)? | Sí: (2; 1; 0; +½), (3; 2; −2; −½) ; No: (1; 1; 0; +½), (2; 0; 1; −½), (3; 2; 3; +½)
* ¿Cuál es la configuración de $Fe^{2+}$ ($Z=26$)? | $[Ar]\,3d^6$ => Salen primero los electrones de $4s$. | $[Ar]\,3d^4\,4s^2$ => Los $3d$ se quedan. | $[Ar]\,3d^6\,4s^2$ => Ese es el átomo neutro.
* ¿Qué dice el principio de exclusión de Pauli? | Que no hay dos electrones con los cuatro números cuánticos iguales => Por eso caben dos por orbital, con espín opuesto. | Que los electrones se reparten sin aparear => Esa es la regla de Hund. | Que no se conocen posición y velocidad a la vez => Ese es Heisenberg.

# tabla-periodica | Propiedades periódicas | Estructura de la materia
idea: Casi todo se explica con dos cosas: cuántas capas hay y con cuánta fuerza tira el núcleo.
## Tendencias
| Propiedad | En un periodo (hacia la derecha) | En un grupo (hacia abajo) |
| Radio atómico | Disminuye | Aumenta |
| Energía de ionización | Aumenta | Disminuye |
| Afinidad electrónica (en valor absoluto) | Aumenta | Disminuye |
| Electronegatividad | Aumenta | Disminuye |
## Cómo justificarlo
En un periodo, los electrones entran en la misma capa pero la **carga nuclear efectiva** crece: el núcleo atrae más y el átomo encoge. En un grupo hay una capa más, los electrones externos están más lejos y apantallados.
## Radios de iones
Un catión es **menor** que su átomo; un anión es **mayor**. En iones isoelectrónicos (mismos electrones), a más protones, menor radio: $\text{Mg}^{2+}<\text{Na}^+<\text{F}^-<\text{O}^{2-}$.
ej: Ordena por energía de ionización creciente: Na, Mg, K. || K < Na < Mg. K está debajo de Na (una capa más); Mg está a la derecha de Na (mayor carga nuclear efectiva).
! Responder solo con la tendencia. Sin la justificación con capas y carga nuclear efectiva no dan los puntos.
> Identifica elementos por su configuración electrónica y compara dos o tres propiedades.
? ¿Qué es la energía de ionización? :: La energía mínima para arrancar un electrón a un átomo gaseoso en su estado fundamental.
? ¿Por qué la segunda energía de ionización del sodio es enorme? :: Porque habría que romper una capa completa, la configuración de gas noble del Na⁺.
## Una sola idea explica casi todo
flujo: más protones en el núcleo con las mismas capas (hacia la derecha) > la **carga nuclear efectiva** crece > los electrones están más atraídos > el átomo es más pequeño > cuesta más arrancar un electrón
Hacia abajo hay más capas: el átomo crece y suelta mejor sus electrones.
| Propiedad | Hacia la derecha | Hacia abajo |
| Radio atómico | Disminuye | Aumenta |
| Energía de ionización | Aumenta | Disminuye |
| Afinidad electrónica (en valor absoluto) | Aumenta | Disminuye |
| Electronegatividad | Aumenta | Disminuye |
Un **catión** es menor que su átomo; un **anión**, mayor. Entre especies con los mismos electrones (**isoelectrónicas**), manda el núcleo: más protones, menos radio.
orden: De mayor a menor radio | $S^{2-}$ > $Cl^-$ > $Ar$ > $K^+$ > $Ca^{2+}$
guia: Un elemento tiene configuración $1s^2\,2s^2\,2p^6\,3s^2\,3p^5$.
paso: ¿Dónde está? | Periodo 3, grupo 17 => $n$ máximo 3 y 7 electrones de valencia: es el cloro. | Periodo 5, grupo 3 => El periodo lo da la capa, no el superíndice. | Periodo 3, grupo 5 => Suma también los de $3s$.
paso: ¿Qué ion forma? | $Cl^-$ => Le falta uno para la configuración del argón. | $Cl^+$ => Es muy electronegativo. | $Cl^{5+}$ => No pierde cinco electrones.
paso: Frente al flúor, su primera energía de ionización es… | menor => Está debajo: su electrón está más lejos. | mayor => Tiene más protones, pero también una capa más. | igual => Comparten grupo, no valor.
fin: Cloro: periodo 3, grupo 17, y forma $Cl^-$.
* La segunda energía de ionización del sodio es enorme comparada con la primera. ¿Por qué? | Porque ya tiene configuración de gas noble => Arrancar el segundo rompe una capa completa. | Porque el sodio es muy grande => Eso explica que la primera sea baja. | Porque es un no metal => Es un metal alcalino.
* ¿Por qué la ionización del nitrógeno es mayor que la del oxígeno? | Porque el N tiene $2p^3$ semilleno, especialmente estable => En el O, dos electrones se repelen en el mismo orbital. | Porque el N es más pequeño => El O es algo menor. | Es al revés => Es una excepción conocida a la tendencia.

# enlace | Enlace químico y geometría | Estructura de la materia
idea: Los pares de electrones se repelen y se colocan lo más lejos posible: de ahí sale la forma de cada molécula.
## Tipos de enlace
| Sustancia | Punto de fusión | Conductividad | Ejemplo |
| Iónica | Alto | Fundida o disuelta | NaCl |
| Molecular | Bajo | No conduce | CO₂, H₂O |
| Red covalente | Muy alto | No (salvo el grafito) | Diamante, SiO₂ |
| Metálica | Variable | Sí, en sólido | Fe, Cu |
La **energía reticular** de una sal crece con las cargas de los iones y disminuye con su tamaño. Más energía reticular significa mayor punto de fusión y menor solubilidad.
## Geometría (TRPECV)
| Pares enlazantes | Pares libres | Geometría | Ejemplo | Hibridación |
| 2 | 0 | Lineal | BeCl₂, CO₂ | sp |
| 3 | 0 | Triangular plana | BF₃ | sp² |
| 4 | 0 | Tetraédrica | CH₄ | sp³ |
| 3 | 1 | Pirámide trigonal | NH₃ | sp³ |
| 2 | 2 | Angular | H₂O | sp³ |
## Polaridad y fuerzas intermoleculares
Una molécula es polar si sus enlaces lo son **y** los dipolos no se anulan por simetría. Entre moléculas actúan las fuerzas de London (todas), dipolo-dipolo (polares) y puentes de hidrógeno (H unido a F, O o N).
ej: ¿Por qué el agua hierve a 100 °C y el H₂S a −60 °C, si el azufre es más pesado? || Entre moléculas de agua hay puentes de hidrógeno, mucho más intensos que las fuerzas dipolo-dipolo y de London del H₂S.
! Decir que el CO₂ es polar: sus enlaces lo son, pero se anulan por ser lineal.
! Explicar un punto de ebullición con los enlaces de dentro de la molécula. Lo que se rompe son las fuerzas **entre** moléculas.
> Estructura de Lewis, geometría, hibridación y polaridad de dos moléculas. Es la pregunta más repetida.
? ¿Qué geometría tiene el NH₃? :: Pirámide trigonal, con unos 107°, por el par libre del nitrógeno.
? ¿Qué condición hace falta para un puente de hidrógeno? :: Un H unido a un átomo pequeño y muy electronegativo: F, O o N.
guia: Decide la geometría y la polaridad del amoniaco, $NH_3$.
paso: ¿Cuántos pares de electrones rodean al nitrógeno? | 4: tres enlaces y un par libre => N tiene 5 electrones de valencia y usa 3. | 3 => Falta contar el par sin compartir. | 5 => Son 5 electrones, no 5 pares.
paso: ¿Qué hibridación y geometría salen? | $sp^3$, pirámide trigonal => Los pares forman un tetraedro; los átomos, una pirámide. | $sp^2$, triangular plana => Eso es el $BF_3$, sin par libre. | $sp^3$, tetraédrica => Es la de los pares, no la de la molécula.
paso: ¿El ángulo es 109,5°? | Es algo menor, unos 107° => El par libre empuja más. | Sí, exacto => Eso es el metano. | Es de 120° => Corresponde a $sp^2$.
paso: ¿Es polar? | Sí => Los enlaces N-H no se anulan y el par libre suma. | No, porque es simétrica => El $BF_3$ sí es simétrico. | No tiene enlaces polares => N es más electronegativo que H.
fin: Pirámide trigonal, 107°, polar y con enlaces de hidrógeno.
| Pares | Hibridación | Sin pares libres | Con pares libres |
| 2 | $sp$ | Lineal: $BeCl_2$ | |
| 3 | $sp^2$ | Triangular plana: $BF_3$ | Angular: $SO_2$ |
| 4 | $sp^3$ | Tetraédrica: $CH_4$ | Pirámide: $NH_3$; angular: $H_2O$ |
parejas: Molécula y geometría | $CO_2$ = lineal ; $H_2O$ = angular ; $BF_3$ = triangular plana ; $CCl_4$ = tetraédrica
* El $CO_2$ tiene enlaces polares. ¿La molécula es polar? | No: es lineal y los dipolos se anulan => La geometría decide. | Sí, porque el O es muy electronegativo => El enlace sí es polar; la molécula, no. | Depende de la temperatura => Es cuestión de forma.

# fuerzas-solidos | Fuerzas intermoleculares y sólidos | Estructura de la materia
idea: El enlace mantiene unido al átomo con sus vecinos; las fuerzas entre moléculas deciden si algo es gas, líquido o sólido.
## Cuatro tipos de sustancia
| Tipo | Qué lo une | Funde | Conduce | Ejemplo |
| Iónica | Atracción entre iones | Alto | Fundida o disuelta | $NaCl$ |
| Metálica | Nube de electrones | Variable, suele ser alto | Siempre | $Cu$ |
| Red covalente | Enlaces covalentes en toda la red | Muy alto | No (salvo grafito) | Diamante, $SiO_2$ |
| Molecular | Fuerzas intermoleculares | Bajo | No | $H_2O$, $I_2$ |
La **teoría de bandas** explica los metales: la banda llena y la vacía se tocan. En un **semiconductor** hay un salto pequeño; en un **aislante**, grande.
## Fuerzas entre moléculas
orden: De más débil a más fuerte (en moléculas parecidas) | Dispersión (London) > Dipolo-dipolo > Enlace de hidrógeno
**London** existe siempre y crece con el tamaño. **Dipolo-dipolo**, solo en polares. El **enlace de hidrógeno** exige H unido a **F, O o N**.
## Energía reticular
flujo: metal sólido > se sublima > se ioniza > el no metal se disocia > capta electrones > los iones se juntan y sueltan la energía reticular
= Ciclo de Born-Haber: $\Delta H_f=\Delta H_{sub}+EI+\frac12\Delta H_{dis}+AE+U$
La red es más fuerte con iones **pequeños y muy cargados**: $MgO$ funde a mucha más temperatura que $NaCl$.
guia: Ordena los puntos de ebullición de $H_2O$, $H_2S$ y $H_2Se$.
paso: ¿Cuál tiene enlace de hidrógeno? | Solo $H_2O$ => El O es pequeño y muy electronegativo. | Los tres, porque llevan H => Hace falta F, O o N. | Ninguno => El agua es el caso clásico.
paso: Entre $H_2S$ y $H_2Se$, ¿cuál hierve antes? | $H_2S$ => Es menor: fuerzas de London más débiles. | $H_2Se$ => Tiene más electrones, así que más London. | Los dos igual => Cambia el tamaño.
fin: $H_2S<H_2Se<H_2O$: el agua rompe la tendencia gracias al enlace de hidrógeno.
* Al hervir agua, ¿qué se rompe? | Las fuerzas entre moléculas => El vapor sigue siendo $H_2O$. | Los enlaces O-H => Eso sería descomponerla. | Los átomos => Haría falta energía nuclear.
* ¿Por qué el diamante es duro y el grafito no? | En el diamante la red es en tres dimensiones; el grafito tiene capas unidas por fuerzas débiles => El mismo carbono, distinta estructura. | Porque el diamante tiene otro elemento => Los dos son carbono puro. | Porque el grafito es metálico => Conduce, pero sus enlaces son covalentes.
! Decir que el $NaCl$ sólido conduce: sus iones están fijos.
! Llamar «enlace» roto a lo que solo es una fuerza intermolecular.
> Pregunta casi fija: comparar puntos de fusión o ebullición y justificar por el tipo de fuerza.
? ¿Qué sustancias forman enlace de hidrógeno? :: Las que tienen H unido a F, O o N.
? ¿Qué hace mayor la energía reticular? :: Más carga y menos radio en los iones.

# termoquimica | Termoquímica y espontaneidad | Reacciones químicas
idea: Una reacción ocurre sola si le conviene en energía, en desorden o en el balance de los dos.
## Calor y trabajo
= Primer principio: $\Delta U=q+w$
= Entalpía de reacción: $\Delta H=\sum n\,\Delta H_f(\text{productos})-\sum n\,\Delta H_f(\text{reactivos})$
= Con energías de enlace: $\Delta H=\sum E(\text{rotos})-\sum E(\text{formados})$
**Exotérmica**: $\Delta H<0$, suelta calor. **Endotérmica**: $\Delta H>0$. La entalpía de formación de un **elemento** en su estado estándar es cero.
**Ley de Hess**: la entalpía solo depende del principio y del final. Puedes sumar, invertir (cambia el signo) o multiplicar reacciones.
guia: Entalpía de combustión del metano: $CH_4+2\,O_2\rightarrow CO_2+2\,H_2O(l)$. $\Delta H_f$ en kJ/mol: $CH_4$ −74,8; $CO_2$ −393,5; $H_2O$ −285,8.
paso: ¿Qué vale la del $O_2$? | 0 => Es un elemento en su forma más estable. | −285,8 => Esa es la del agua. | No se puede saber => Por definición es cero.
paso: ¿Suma de los productos? | $-393{,}5+2(-285{,}8)=-965{,}1$ kJ => No olvides el coeficiente 2. | $-679{,}3$ kJ => Falta un mol de agua. | $+965{,}1$ kJ => Cuidado con los signos.
paso: ¿Y $\Delta H$? | $-965{,}1-(-74{,}8)=-890{,}3$ kJ => Restar un negativo es sumar. | $-1039{,}9$ kJ => Has sumado el metano en vez de restarlo. | $+890{,}3$ kJ => Una combustión siempre desprende calor.
fin: Se liberan 890,3 kJ por cada mol de metano.
## ¿Ocurrirá sola?
La **entropía** ($S$) mide el desorden: aumenta de sólido a líquido y a gas, y si aparecen más moles de gas.
= Energía de Gibbs: $\Delta G=\Delta H-T\Delta S$
| $\Delta H$ | $\Delta S$ | ¿Espontánea ($\Delta G<0$)? |
| − | + | Siempre |
| + | − | Nunca |
| − | − | A temperatura baja |
| + | + | A temperatura alta |
* Para $N_2+3H_2\rightarrow2NH_3$, $\Delta H=-92{,}2$ kJ y $\Delta S=-198{,}7$ J/K. ¿Hasta qué temperatura es espontánea? | Hasta unos 464 K => $T=\Delta H/\Delta S=92\,200/198{,}7$. | Hasta 0,46 K => Los dos en la misma unidad: kJ y J no se mezclan. | A cualquiera => $\Delta S$ es negativa: al calentar deja de serlo.
* Que una reacción sea espontánea quiere decir que… | puede ocurrir sin aportar energía de forma continua => No dice nada de la velocidad. | es muy rápida => El diamante pasa a grafito espontáneamente… en millones de años. | desprende calor => Las hay endotérmicas, como disolver algunas sales.
! Mezclar kJ (entalpía) con J/K (entropía).
! Restar los enlaces al revés: rotos menos formados.
> Problema típico: Hess o entalpías de formación, y cuestión de espontaneidad según la temperatura.
? ¿Qué es la entalpía de formación? :: El calor al formar 1 mol de compuesto a partir de sus elementos en su estado más estable.
? ¿Cuándo aumenta la entropía? :: Al pasar a gas, al disolver un sólido o al aumentar los moles de gas.

# cinetica | Cinética química | Reacciones químicas
idea: Para reaccionar, las moléculas tienen que chocar con energía suficiente y bien orientadas.
## Velocidad y orden
= Ecuación de velocidad: $v=k[A]^\alpha[B]^\beta$
Los órdenes $\alpha$ y $\beta$ se determinan **experimentalmente**: no son los coeficientes de la reacción. El orden total es su suma.
= Unidades de k: $\text{mol}^{1-n}\,\text{L}^{n-1}\,\text{s}^{-1}$, siendo $n$ el orden total
## Qué la modifica
= Ecuación de Arrhenius: $k=A\,e^{-E_a/RT}$
- **Temperatura**: más choques eficaces, $k$ aumenta.
- **Concentración o presión**: más choques, pero $k$ no cambia.
- **Catalizador**: baja la energía de activación. No cambia $\Delta H$ ni el equilibrio.
- **Superficie de contacto**: más superficie, más rápido.
ej: Al duplicar [A], la velocidad se multiplica por 4; al duplicar [B], no cambia. ¿Cuál es la ecuación de velocidad? || Orden 2 en A y 0 en B: $v=k[A]^2$. Unidades de $k$: L·mol⁻¹·s⁻¹.
! Sacar los órdenes de los coeficientes estequiométricos.
! Decir que un catalizador desplaza el equilibrio: solo hace que se llegue antes.
> Tabla de experimentos con concentraciones y velocidades: divide dos filas en las que solo cambie un reactivo.
? ¿Qué es la energía de activación? :: La energía mínima que necesitan los reactivos para formar el complejo activado.
? ¿Qué le pasa a la energía de activación de la reacción inversa si añades un catalizador? :: Baja lo mismo que la directa.
guia: Para $A\rightarrow$ productos: con $[A]=0{,}1$ M la velocidad es $2\cdot10^{-3}$ mol/(L·s); con $[A]=0{,}2$ M, $8\cdot10^{-3}$.
paso: ¿Cuál es el orden? | 2 => Al doblar la concentración, la velocidad se multiplica por $4=2^2$. | 4 => 4 es el factor, no el exponente. | 1 => Entonces se habría duplicado.
paso: ¿Constante de velocidad? | $k=\dfrac{2\cdot10^{-3}}{0{,}1^2}=0{,}2$ => Despejada de $v=k[A]^2$. | 0,02 => Es para orden 1. | 2 => Revisa la potencia: $0{,}1^2=0{,}01$.
paso: ¿Sus unidades? | L·mol⁻¹·s⁻¹ => Las que hacen que $v$ salga en mol/(L·s). | s⁻¹ => Son las de orden 1. | mol/(L·s) => Son las de la velocidad (orden 0).
fin: $v=0{,}2\,[A]^2$.
| Si… | Colisiones | Velocidad |
| Sube la temperatura | Más y más energéticas | Sube mucho |
| Sube la concentración o la presión | Más | Sube |
| Se tritura un sólido | Más superficie | Sube |
| Pones un catalizador | Otro camino, menor energía de activación | Sube |
= Ecuación de Arrhenius: $k=A\,e^{-E_a/RT}$
clasifica: Un catalizador… | Cambia: la velocidad, la energía de activación, el mecanismo ; No cambia: la entalpía, la constante de equilibrio, la espontaneidad
* ¿Qué paso marca la velocidad en un mecanismo de varias etapas? | La etapa más lenta => Como en un atasco: manda el carril cortado. | La primera => Solo si es la más lenta. | La más rápida => Espera a la lenta.

# equilibrio | Equilibrio químico | Reacciones químicas
idea: Una reacción en equilibrio no está parada: va y vuelve a la misma velocidad.
@ equilibrio
## Constantes
= Constante de concentraciones: $K_c=\dfrac{[C]^c[D]^d}{[A]^a[B]^b}$
= Constante de presiones: $K_p=K_c(RT)^{\Delta n}$ con $\Delta n$ = moles de gas de productos − reactivos
= Grado de disociación: $\alpha=\dfrac{\text{moles disociados}}{\text{moles iniciales}}$
Los sólidos y los líquidos puros **no aparecen** en la constante. Compara $Q$ con $K$: si $Q<K$, la reacción avanza hacia los productos.
## Cómo resolver un problema
1. Escribe la reacción ajustada.
2. Haz la tabla: inicio, cambio ($-x$, $+x$…) y equilibrio.
3. Pasa a concentraciones dividiendo entre el volumen.
4. Sustituye en $K_c$ y despeja $x$.
5. Descarta la solución que dé cantidades negativas.
## Principio de Le Châtelier
| Cambio | El equilibrio se desplaza |
| Añadir un reactivo | Hacia los productos |
| Retirar un producto | Hacia los productos |
| Aumentar la presión (menos volumen) | Hacia donde hay menos moles de gas |
| Aumentar la temperatura | En el sentido endotérmico |
| Catalizador | No se desplaza |
Solo la **temperatura** cambia el valor de $K$.
ej: En un recipiente de 1 L se introduce 1 mol de N₂O₄ y se disocia el 20 % en NO₂. Calcula $K_c$. || N₂O₄ ⇌ 2 NO₂. En equilibrio: 0,8 M y 0,4 M. $K_c=\dfrac{0{,}4^2}{0{,}8}=0{,}2$
! Poner moles en lugar de concentraciones en $K_c$.
! Decir que al añadir reactivo cambia la constante.
> Cálculo de $K_c$ y $K_p$ más un apartado de Le Châtelier razonado con temperatura y presión.
? ¿Cuándo coinciden Kc y Kp? :: Cuando no cambia el número de moles de gas ($\Delta n=0$).
? En una reacción exotérmica, ¿qué pasa con K al subir la temperatura? :: Disminuye, porque el equilibrio se desplaza hacia los reactivos.
? ¿Qué efecto tiene añadir un gas inerte a volumen constante? :: Ninguno: no cambian las concentraciones ni las presiones parciales.
guia: En 1 L se ponen 0,10 mol de $N_2O_4$. En $N_2O_4\rightleftharpoons2\,NO_2$ se disocia el 20 %.
paso: ¿Cuántos moles han reaccionado? | 0,02 => El 20 % de 0,10. | 0,2 => 20 % es 0,2 en tanto por uno, no moles. | 0,08 => Son los que quedan.
paso: ¿Cuánto $NO_2$ hay en el equilibrio? | 0,04 M => Se forman 2 por cada uno que reacciona. | 0,02 M => Falta el coeficiente. | 0,08 M => Es el $N_2O_4$ que queda.
paso: ¿$K_c$? | $\dfrac{0{,}04^2}{0{,}08}=0{,}02$ => El coeficiente va como exponente. | $\dfrac{0{,}04}{0{,}08}=0{,}5$ => Falta el cuadrado. | $\dfrac{0{,}08}{0{,}04^2}=50$ => Es la reacción inversa.
fin: $K_c=0{,}02$ a esa temperatura.
flujo: cambias algo > el equilibrio se desplaza para contrarrestarlo > se llega a un equilibrio nuevo
| Cambio | Se desplaza hacia | ¿Cambia $K$? |
| Añadir reactivo | Productos | No |
| Aumentar presión (menos volumen) | Donde haya menos moles de gas | No |
| Subir temperatura | Lado que absorbe calor | **Sí** |
| Catalizador | Ninguno | No |
| Gas inerte a volumen constante | Ninguno | No |
= Relación entre constantes: $K_p=K_c(RT)^{\Delta n}$
* En $N_2+3H_2\rightleftharpoons2NH_3$ (exotérmica), ¿qué favorece el amoniaco? | Presión alta y temperatura baja => En la industria se usa temperatura media para que no sea lentísimo (Haber-Bosch). | Temperatura alta => La reacción es exotérmica: el calor la frena. | Quitar $N_2$ => Desplaza hacia los reactivos.
* Si $Q>K$… | la reacción va hacia los reactivos => Sobran productos. | va hacia los productos => Eso es con $Q<K$. | está en equilibrio => Entonces $Q=K$.

# solubilidad | Equilibrios de solubilidad | Reacciones químicas
idea: Una sal poco soluble se disuelve hasta que el producto de sus iones llega a un tope: Kps.
## Producto de solubilidad
= Producto de solubilidad: $A_mB_n\rightleftharpoons mA^{n+}+nB^{m-},\quad K_{ps}=[A^{n+}]^m[B^{m-}]^n$
= Sal 1:1 (AgCl): $K_{ps}=s^2$
= Sal 1:2 (PbI₂): $K_{ps}=4s^3$
Hay precipitado cuando el producto iónico $Q$ supera a $K_{ps}$.
## Efecto del ion común
Si la disolución ya contiene uno de los iones, la sal se disuelve **menos**. Cambia la solubilidad, no $K_{ps}$.
ej: El $K_{ps}$ del AgCl es $1{,}8\cdot10^{-10}$. ¿Cuál es su solubilidad en agua? ¿Y en NaCl 0,1 M? || En agua: $s=\sqrt{1{,}8\cdot10^{-10}}=1{,}3\cdot10^{-5}$ M. En NaCl 0,1 M: $s\cdot0{,}1\approx1{,}8\cdot10^{-10}\Rightarrow s=1{,}8\cdot10^{-9}$ M.
! Olvidar elevar a los coeficientes: en PbI₂, [I⁻] es $2s$ y va al cuadrado.
! No recalcular las concentraciones al mezclar dos disoluciones: el volumen es la suma.
> Mezclan dos disoluciones y preguntan si precipita: calcula las concentraciones nuevas, halla $Q$ y compara.
? ¿Cómo afecta el ion común a la solubilidad? :: La disminuye, por Le Châtelier.
? ¿Se puede comparar la solubilidad de dos sales mirando solo Kps? :: Solo si tienen la misma estequiometría.
guia: El producto de solubilidad del $AgCl$ es $1{,}8\cdot10^{-10}$.
paso: ¿Relación con la solubilidad $s$? | $K_{ps}=s\cdot s=s^2$ => $AgCl$ da un ion de cada. | $K_{ps}=2s$ => Se multiplican, no se suman. | $K_{ps}=4s^3$ => Eso es para sales como $PbCl_2$.
paso: ¿Cuánto vale $s$ en agua pura? | $1{,}34\cdot10^{-5}$ M => Raíz cuadrada. | $1{,}8\cdot10^{-10}$ M => Es el producto, no la solubilidad. | $9\cdot10^{-11}$ M => No es la mitad.
paso: ¿Y en $NaCl$ 0,1 M? | $1{,}8\cdot10^{-9}$ M => Efecto del ion común: hay ya mucho $Cl^-$. | Igual => El cloruro añadido empuja hacia el sólido. | Más que en agua => Es unas 7500 veces menor.
fin: De $1{,}34\cdot10^{-5}$ a $1{,}8\cdot10^{-9}$ M solo por añadir sal común.
parejas: ¿Cómo se escribe $K_{ps}$? | $AgCl$ = $s^2$ ; $CaF_2$ = $4s^3$ ; $Al(OH)_3$ = $27s^4$
clasifica: ¿Qué aumenta la solubilidad de $Mg(OH)_2$? | La aumenta: añadir ácido, retirar magnesio ; La disminuye: añadir NaOH, añadir una sal de magnesio
* Mezclas dos disoluciones y sale $Q>K_{ps}$. ¿Qué pasa? | Aparece precipitado => Hay más iones de los que caben disueltos. | Nada => Eso es con $Q<K_{ps}$. | Se disuelve más sal => Está sobresaturada.

# acido-base | Ácidos y bases | Reacciones químicas
idea: Un ácido da protones y una base los acepta; el pH mide cuántos hay sueltos.
@ valoracion
## Definiciones
Según Brönsted y Lowry, un ácido cede un protón y se convierte en su base conjugada. Cuanto más fuerte es el ácido, más débil es su base conjugada.
= pH: $\text{pH}=-\log[\text{H}_3\text{O}^+]$
= Producto iónico del agua: $[\text{H}_3\text{O}^+][\text{OH}^-]=10^{-14}$ a 25 °C
= pH y pOH: $\text{pH}+\text{pOH}=14$
= Constantes conjugadas: $K_a\cdot K_b=10^{-14}$
## Fuertes y débiles
Los fuertes se disocian por completo: HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄ (primera disociación), NaOH, KOH. Los débiles, solo en parte.
= Ácido débil: $K_a=\dfrac{c\,\alpha^2}{1-\alpha}$
## Hidrólisis de sales
| Sal de | Ejemplo | pH |
| Ácido fuerte y base fuerte | NaCl | Neutro |
| Ácido débil y base fuerte | CH₃COONa | Básico |
| Ácido fuerte y base débil | NH₄Cl | Ácido |
## Valoración
En el punto de equivalencia los moles de protones igualan a los de hidróxido. El indicador debe cambiar de color cerca de ese pH.
= Neutralización: $n_a\,M_aV_a=n_b\,M_bV_b$, con $n$ = protones o hidróxidos por molécula
ej: ¿Qué pH tiene el ácido acético 0,1 M? ($K_a=1{,}8\cdot10^{-5}$) || $x\approx\sqrt{1{,}8\cdot10^{-5}\cdot0{,}1}=1{,}34\cdot10^{-3}$ M, así que $\text{pH}=2{,}87$.
! Tratar un ácido débil como si fuera fuerte.
! Decir que en toda valoración el pH de equivalencia es 7: solo si ambos son fuertes.
> pH de un ácido débil, su grado de disociación y el volumen de base para neutralizarlo.
? ¿Cuál es la base conjugada del HSO₄⁻? :: SO₄²⁻.
? ¿Es ácida, básica o neutra una disolución de NH₄Cl? :: Ácida: el NH₄⁺ se hidroliza y libera protones.
? ¿Qué es una sustancia anfótera? :: La que puede actuar como ácido y como base, como el agua o el HCO₃⁻.
guia: Calcula el pH de un ácido acético 0,1 M ($K_a=1{,}8\cdot10^{-5}$).
paso: ¿Es fuerte o débil? | Débil: solo se ioniza un poco => $K_a$ es muy pequeña. | Fuerte => Entonces el pH sería 1. | No es ácido => Cede un protón del grupo $-COOH$.
paso: ¿Qué ecuación planteas? | $\dfrac{x^2}{0{,}1-x}=1{,}8\cdot10^{-5}$ => $x=[H_3O^+]$. | $x=0{,}1$ => Solo si fuera fuerte. | $x=1{,}8\cdot10^{-5}\cdot0{,}1$ => Falta el cuadrado.
paso: Resuelve y halla el pH. | $x=1{,}33\cdot10^{-3}$; pH = 2,87 => Menos ácido que el HCl de la misma concentración. | pH = 1 => Sería HCl. | pH = 4,74 => Ese es el $pK_a$.
fin: pH 2,87, con un grado de ionización del 1,3 %.
| Sal de | Ejemplo | Disolución |
| Ácido fuerte y base fuerte | $NaCl$ | Neutra |
| Ácido débil y base fuerte | $CH_3COONa$ | Básica |
| Ácido fuerte y base débil | $NH_4Cl$ | Ácida |
clasifica: ¿Fuerte o débil? | Fuertes: $HCl$, $HNO_3$, $NaOH$ ; Débiles: $CH_3COOH$, $NH_3$, $HF$
= Neutralización: $V_a\,M_a\,n_a=V_b\,M_b\,n_b$
= Constantes conjugadas: $K_a\cdot K_b=K_w=10^{-14}$
* Al valorar ácido acético con $NaOH$, el pH en el punto de equivalencia es… | mayor que 7 => Queda acetato, que es básico: se usa fenolftaleína. | 7 => Solo con ácido y base fuertes. | menor que 7 => Eso ocurre con base débil y ácido fuerte.
* ¿Qué es un anfótero? | Una especie que puede ceder o aceptar protones => Como el agua o el $HCO_3^-$. | Un ácido muy fuerte => No va de fuerza. | Una mezcla reguladora => Eso es un ácido débil con su sal.
? ¿Qué es una disolución reguladora? :: La que resiste cambios de pH: un ácido débil y su base conjugada en cantidades parecidas.
Dos teorías: para **Arrhenius**, un ácido da $H^+$ en agua y una base da $OH^-$. Para **Brønsted y Lowry**, un ácido **cede** un protón y una base lo **acepta**; por eso el $NH_3$ es base aunque no lleve $OH$.
La **lluvia ácida** viene de los óxidos de azufre y de nitrógeno, que con el agua forman ácido sulfúrico y ácido nítrico.

# redox | Oxidación-reducción y electroquímica | Reacciones químicas
idea: Unos pierden electrones y otros los ganan; si los haces pasar por un cable, tienes una pila.
@ pila
## Conceptos
**Oxidarse** es perder electrones (sube el número de oxidación). **Reducirse** es ganarlos. El oxidante es el que se reduce.
## Ajuste por el método del ion-electrón (medio ácido)
1. Halla los números de oxidación y escribe las dos semirreacciones.
2. Ajusta los átomos que no son H ni O.
3. Ajusta el O con H₂O y el H con H⁺.
4. Ajusta la carga con electrones.
5. Multiplica para igualar los electrones y suma.
En medio básico, añade al final tantos OH⁻ como H⁺ haya en cada lado.
## Pilas
En el **ánodo** ocurre la oxidación y en el **cátodo** la reducción. En una pila el ánodo es el polo negativo; en una cuba electrolítica, el positivo. Los electrones van siempre del ánodo al cátodo.
= Potencial de la pila: $E^0=E^0_{\text{cátodo}}-E^0_{\text{ánodo}}$
= Espontaneidad: $\Delta G^0=-nFE^0$: espontánea si $E^0>0$
## Electrólisis
= Ley de Faraday: $m=\dfrac{M\,I\,t}{n\,F}$ con $F=96\,485$ C/mol
ej: ¿Qué masa de cobre se deposita al pasar 2 A durante 1 hora por una disolución de Cu²⁺? ($M=63{,}5$) || $m=\dfrac{63{,}5\cdot2\cdot3600}{2\cdot96485}\approx2{,}37$ g
! Multiplicar $E^0$ por el número de electrones: el potencial no depende de la cantidad.
! Olvidar que $n$ son los electrones por ion: 2 para el Cu²⁺.
> Ajustar una reacción con permanganato o dicromato y hacer un cálculo estequiométrico, o montar una pila con dos potenciales dados.
? ¿Hacia dónde van los aniones del puente salino? :: Hacia el ánodo, para compensar la carga positiva que se genera.
? ¿Un metal con potencial de reducción negativo reacciona con ácido clorhídrico? :: Sí: se oxida y desprende H₂, porque el potencial total es positivo.
guia: Ajusta en medio ácido: $MnO_4^-+Fe^{2+}\rightarrow Mn^{2+}+Fe^{3+}$.
paso: ¿Quién se reduce? | El manganeso: de +7 a +2 => Gana 5 electrones: es el oxidante. | El hierro => Pasa de +2 a +3: se oxida. | El oxígeno => Sigue en −2.
paso: Semirreacción de reducción. | $MnO_4^-+8H^++5e^-\rightarrow Mn^{2+}+4H_2O$ => El oxígeno se ajusta con agua y el hidrógeno con $H^+$. | $MnO_4^-+5e^-\rightarrow Mn^{2+}+2O_2$ => En medio ácido se forma agua. | $MnO_4^-+4H^++3e^-\rightarrow Mn^{2+}+2H_2O$ => No cuadran ni cargas ni oxígenos.
paso: ¿Cuántos $Fe^{2+}$ hacen falta? | 5 => Cada uno cede un electrón. | 1 => El manganeso necesita 5 electrones. | 8 => 8 son los protones.
fin: $MnO_4^-+5Fe^{2+}+8H^+\rightarrow Mn^{2+}+5Fe^{3+}+4H_2O$.
| | Pila | Electrólisis |
| Energía | Química a eléctrica | Eléctrica a química |
| ¿Espontánea? | Sí ($E^0>0$) | No: hay que forzarla |
| Ánodo | Oxidación, polo − | Oxidación, polo + |
| Cátodo | Reducción, polo + | Reducción, polo − |
= Potencial de una pila: $E^0=E^0_{cátodo}-E^0_{ánodo}$
= Leyes de Faraday: $m=\dfrac{M\,I\,t}{n\,F}$
guia: Pasan 2 A durante 1930 s por una disolución de $Cu^{2+}$ ($M=63{,}5$; $F=96\,500$ C/mol).
paso: ¿Moles de electrones? | $\dfrac{2\cdot1930}{96\,500}=0{,}04$ => $Q=It$. | 3860 => Eso son culombios. | 0,08 => Divide una sola vez.
paso: ¿Masa de cobre? | $0{,}02\cdot63{,}5=1{,}27$ g => Hacen falta 2 electrones por átomo. | 2,54 g => Has olvidado el 2. | 0,64 g => Has dividido dos veces.
fin: 1,27 g de cobre en el cátodo.
* En la pila Daniell ($E^0$: Cu 0,34 V; Zn −0,76 V), ¿qué pasa? | El Zn se oxida y la pila da 1,10 V => $0{,}34-(-0{,}76)$. | El Cu se oxida y da 0,42 V => Reduce el de mayor potencial. | Da −1,10 V => Una pila que funciona tiene potencial positivo.
La **corrosión** es una pila sin querer: el hierro es el ánodo y el oxígeno húmedo se reduce. Se evita con pintura o con un metal que se oxide antes, como el zinc (**protección catódica**). En una **pila de combustible**, el hidrógeno y el oxígeno dan electricidad y agua.

# organica | Química orgánica | Química orgánica
idea: El grupo funcional manda: dice cómo se nombra la molécula y cómo reacciona.
## Grupos funcionales
| Función | Grupo | Terminación | Ejemplo |
| Ácido carboxílico | −COOH | ácido -oico | Ácido etanoico |
| Éster | −COO− | -oato de -ilo | Etanoato de metilo |
| Amida | −CONH₂ | -amida | Etanamida |
| Aldehído | −CHO | -al | Propanal |
| Cetona | −CO− | -ona | Propanona |
| Alcohol | −OH | -ol | Etanol |
| Amina | −NH₂ | -amina | Metilamina |
| Alqueno / alquino | C=C / C≡C | -eno / -ino | Eteno, etino |
La tabla va en orden de prioridad para nombrar.
## Isomería
- **De cadena, de posición y de función**: cambia cómo se conectan los átomos.
- **Geométrica (cis-trans)**: doble enlace con dos grupos distintos en **cada** carbono.
- **Óptica**: hay un carbono unido a cuatro grupos distintos (quiral).
## Reacciones
| Tipo | Qué ocurre | Ejemplo |
| Adición | Se abre un enlace múltiple | CH₂=CH₂ + HBr → CH₃CH₂Br |
| Eliminación | Se forma un doble enlace | Alcohol + H₂SO₄ y calor → alqueno + H₂O |
| Sustitución | Un grupo cambia por otro | CH₃Br + OH⁻ → CH₃OH + Br⁻ |
| Condensación | Dos moléculas se unen y sueltan agua | Ácido + alcohol → éster + H₂O |
| Oxidación | Alcohol primario → aldehído → ácido; secundario → cetona | Etanol → ácido etanoico |
**Markovnikov**: en la adición, el H va al carbono que ya tiene más hidrógenos. **Saytzeff**: en la eliminación se forma el alqueno más sustituido.
## Polímeros
Los de **adición** se forman abriendo dobles enlaces (polietileno, PVC). Los de **condensación**, soltando moléculas pequeñas (nailon, poliéster).
ej: ¿Qué producto mayoritario se obtiene de propeno más HBr? || 2-bromopropano: por Markovnikov, el H va al CH₂ y el Br al carbono central.
! Dibujar carbonos con cinco enlaces. Cuenta siempre cuatro.
! Decir que hay isomería cis-trans cuando un carbono del doble enlace tiene dos grupos iguales.
> Formular y nombrar, completar reacciones diciendo el tipo, y buscar isómeros de una fórmula molecular.
? ¿Qué se obtiene al oxidar un alcohol secundario? :: Una cetona.
? ¿Qué isómero de función tiene el etanol? :: El dimetil éter (metoximetano).
? ¿Qué se obtiene de un ácido carboxílico y un alcohol? :: Un éster y agua (esterificación).
## Isomería: misma fórmula, otra molécula
| Tipo | Qué cambia | Ejemplo |
| De cadena | El esqueleto | butano y metilpropano |
| De posición | Dónde está el grupo | propan-1-ol y propan-2-ol |
| De función | El grupo | etanol y metoximetano |
| Geométrica (cis-trans) | Lado del doble enlace | but-2-eno |
| Óptica | Imagen en el espejo | Hay un carbono con 4 sustituyentes distintos |
clasifica: ¿Qué grupo funcional? | Alcohol: etanol, propan-2-ol ; Aldehído: etanal, metanal ; Cetona: propanona ; Ácido: ácido etanoico ; Éster: etanoato de metilo
## Las reacciones que entran
| Reacción | Qué pasa | Ejemplo |
| Sustitución | Un grupo por otro | $CH_3Cl+NaOH\rightarrow CH_3OH$ |
| Eliminación | Sale una molécula pequeña y aparece un doble enlace | etanol → eteno + agua |
| Adición | Se abre el doble enlace | eteno + $HBr$ → bromoetano |
| Oxidación | Alcohol primario → aldehído → ácido; secundario → cetona | |
| Esterificación | Ácido + alcohol → éster + agua | |
| Combustión | $CO_2$ y agua | |
En la adición a un doble enlace asimétrico manda **Markovnikov**: el H va al carbono que ya tiene más H.
guia: Propeno + $HBr$: ¿qué sale?
paso: ¿Tipo de reacción? | Adición => Desaparece el doble enlace. | Sustitución => No sale nada de la molécula. | Eliminación => Es lo contrario.
paso: ¿Dónde va el H? | Al carbono del extremo, $CH_2=$ => Ya tiene más hidrógenos. | Al del centro => Ahí va el Br. | A los dos por igual => Hay un producto mayoritario.
fin: Se obtiene sobre todo 2-bromopropano.
* ¿Qué da la oxidación de un alcohol secundario? | Una cetona => No puede seguir oxidándose sin romper la cadena. | Un ácido => Eso es de un primario, pasando por aldehído. | Un éster => Sale de ácido más alcohol.

# polimeros | Polímeros | Química orgánica
idea: Una molécula pequeña repetida miles de veces: así están hechos el plástico, la seda y tu ADN.
## Dos maneras de encadenar
| | Adición | Condensación |
| Necesita | Doble enlace | Dos grupos que reaccionen |
| ¿Sobra algo? | No | Una molécula pequeña, casi siempre agua |
| Ejemplos | Polietileno, PVC, teflón, poliestireno | Nailon, PET, baquelita, proteínas |
flujo: se abre el doble enlace del monómero > cada extremo engancha otro > la cadena crece > polímero
Según su comportamiento: **termoplásticos** (se funden y se reciclan), **termoestables** (se queman antes de fundir) y **elastómeros** (se estiran y vuelven). Los hay **naturales**: celulosa, caucho, proteínas, ADN.
parejas: Monómero y polímero | Eteno = polietileno ; Cloroeteno = PVC ; Tetrafluoroeteno = teflón ; Estireno = poliestireno ; Aminoácido = proteína
clasifica: ¿Adición o condensación? | Adición: polietileno, PVC, teflón ; Condensación: nailon, PET, proteínas
* ¿De qué monómero viene $-[CH_2-CHCl]_n-$? | $CH_2=CHCl$, cloroeteno => Une los dos carbonos con un doble enlace. | $CH_3-CH_2Cl$, cloroetano => Sin doble enlace no puede abrirse. | $CH_2Cl-CH_2Cl$ => Tiene un cloro de más.
* ¿Por qué el PET es un poliéster? | Porque ácido y alcohol se unen con enlaces éster y sueltan agua => Es una condensación. | Porque lleva éter => El enlace es $-COO-$. | Porque se obtiene del poliestireno => No tienen relación.
! Escribir el polímero de adición conservando el doble enlace.
> Se pide identificar monómeros, escribir la reacción y decir si es adición o condensación.
? ¿Qué diferencia un termoplástico de un termoestable? :: El termoplástico se ablanda con calor y se puede remoldear; el termoestable no.
? ¿Por qué cuesta reciclar algunos plásticos? :: Porque mezclan materiales o son termoestables, con enlaces entre cadenas.
Un mismo monómero puede dar materiales muy distintos: el polietileno de **baja densidad**, con cadenas ramificadas, es una bolsa blanda; el de **alta densidad**, con cadenas rectas y juntas, un bidón rígido.
`);
