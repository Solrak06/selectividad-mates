TEMARIO_DE('quimica', String.raw`
# estructura-atomica | El átomo: de la órbita al orbital | Estructura de la materia
idea: Un electrón no puede tener cualquier energía. Los colores de su luz lo delatan.
## Por qué hubo que cambiar el modelo
% dib 100 56 | bola n 50 28 5 rojo + & arco 50 28 18 0 360 gris & bola e 68 28 2.6 azul − & gira e 50 28 0.3 :: Rutherford: el electrón gira alrededor del núcleo | ! bola n 50 28 5 rojo + & curva azul 68,28 64,39 52,44 38,38 36,25 45,15 57,18 61,27 55,35 47,33 & curva ambar 71,25 75,21 79,25 83,21 87,25 91,21 & t 82 15 luz :: Pero al girar perdería energía y caería | ! bola n 50 28 5 rojo + & arco 50 28 11 0 360 verde & arco 50 28 18 0 360 verde & arco 50 28 25 0 360 verde & bola e 68 28 2.6 azul − & gira e 50 28 0.3 :: Bohr: solo hay unas órbitas permitidas
- Rutherford imaginó electrones girando alrededor de un núcleo positivo. ^0
- Problema: una carga que gira emite luz y pierde energía. Caería al núcleo enseguida. ^1
- Bohr propuso que solo hay ciertas órbitas permitidas, y que en ellas el electrón no pierde energía. ^2
## Saltos de nivel
% bohr en 3 | baja 3 2 | sube 2 4
- Cada nivel tiene su energía fija. ^0
- Al **bajar**, el átomo suelta un fotón con la energía justa de la diferencia. ^1
- Para **subir** necesita absorber un fotón de esa energía exacta. ^2
= Energía de los niveles del hidrógeno: $E_n=-\dfrac{13{,}6}{n^2}\ \text{eV}$
= Energía del fotón: $\Delta E=h\nu=\dfrac{hc}{\lambda}$
## El espectro es la huella del átomo
% bohr baja 3 2 | baja 4 2 | baja 5 2
- Cada salto da una raya de un color. ^0
- Un salto mayor lleva más energía: el color se acerca al violeta. ^1
- El conjunto de rayas es distinto en cada elemento y sirve para reconocerlo. ^2
- Si la energía pudiera valer cualquier cosa, veríamos un arcoíris continuo. ^2
= Fórmula de Rydberg: $\dfrac1\lambda=R_H\left(\dfrac1{n_1^2}-\dfrac1{n_2^2}\right)$
pre: Analizas la luz de una estrella y ves las mismas rayas que en un tubo de helio. ¿Qué sabes? | Que en la estrella hay helio => Cada elemento tiene su juego de rayas. | Que la estrella está cerca => Las rayas no miden distancias. | Que es de color violeta => El color depende de cada salto, no del elemento entero.
## De la órbita a la nube
% nube s | p | d
- El electrón se comporta también como una **onda** (De Broglie), y no se pueden conocer a la vez su posición y su velocidad exactas (Heisenberg). ^0
- Por eso se habla de **orbital**: la zona donde es muy probable encontrarlo. Donde hay más puntos, más probable. ^0
- Los orbitales **s** son esferas; los **p** tienen dos lóbulos. ^1
- Los **d** tienen, casi todos, cuatro lóbulos. ^2
! Llamar órbita a un orbital: la órbita es un camino exacto; el orbital, una zona probable.
> Calcular la energía o la longitud de onda del fotón de un salto entre niveles.
parejas: Une cada idea con quien la propuso | Órbitas con energía fija = Bohr ; El electrón también es onda = De Broglie ; Posición y velocidad no se conocen a la vez = Heisenberg ; Núcleo pequeño y positivo = Rutherford
escribe: Explica el espectro del hidrógeno con el modelo de Bohr y qué cambia en el modelo actual. | El electrón solo puede estar en ciertos niveles de energía ; Al bajar de nivel emite un fotón: $\Delta E=h\nu$ ; Por eso salen rayas sueltas y cada elemento tiene las suyas ; Hoy no hay órbitas: el orbital es la zona donde es más probable encontrar el electrón
* ¿Por qué el espectro de un átomo son rayas sueltas? | Porque solo hay ciertos niveles de energía => Cada raya es un salto entre dos niveles. | Porque sus electrones giran muy rápido => La rapidez no explica que falten colores. | Porque emite muy poca luz => Con más luz seguirían siendo rayas.
ver: bohr baja 3 2 | baja 4 2 | baja 5 2 ^0
* Un electrón baja de $n=4$ a $n=2$. ¿Qué hace el átomo? | emite un fotón => Suelta la energía que sobra. | absorbe un fotón => Lo haría para subir. | pierde el electrón => Sigue dentro del átomo.
* ¿Qué fallo tenía el modelo de Rutherford? | el electrón caería al núcleo => Una carga que gira pierde energía. | le faltaba el núcleo => Fue quien lo descubrió. | tenía demasiados niveles => Los niveles son de Bohr.
* ¿Qué forma tienen los orbitales p? | dos lóbulos => Uno a cada lado del núcleo. | una esfera => Son los s. | cuatro lóbulos => Son casi todos los d.
? ¿Qué es un orbital atómico? :: La zona alrededor del núcleo donde es muy probable encontrar al electrón.
? ¿Qué aportó el modelo de Bohr? :: Que el electrón solo puede estar en ciertos niveles, y en ellos no pierde energía.
? ¿Para qué sirve el espectro de un elemento? :: Para reconocerlo: sus rayas son distintas de las de cualquier otro.
guia: Un electrón del hidrógeno baja de $n=3$ a $n=2$. ¿Qué luz emite?
ver: bohr en 3 | en 3 :: Baja de nivel: le sobra energía | en 3 :: Le sobran 1,89 eV | baja 3 2 ^0
paso: ¿Qué hace el átomo al bajar el electrón? | Emite un fotón => Suelta la energía que le sobra. | Absorbe un fotón => Eso ocurre al subir. | Pierde un electrón => El electrón sigue en el átomo, en otro nivel.
paso num: ¿Qué energía tiene el fotón, en eV? | 1,89 | eV => $13{,}6\left(\dfrac14-\dfrac19\right)$: la resta de los dos niveles.
paso num: ¿Qué longitud de onda tiene, si $hc=1240$ eV·nm? | 656 | nm => $\lambda=\dfrac{1240}{1{,}89}$.
fin: 656 nm: luz roja, la raya más conocida del hidrógeno.

# configuracion | Números cuánticos y configuración electrónica | Estructura de la materia
idea: Cada electrón tiene una dirección de cuatro números. No hay dos iguales.
## Cuatro números para cada electrón
% dib 100 56 | poli suave 8,46 8,34 92,34 92,46 & poli suave 8,32 8,20 92,20 92,32 & poli suave 8,18 8,6 92,6 92,18 & +t 14 40 n = 1 & +t 14 26 n = 2 & +t 14 12 n = 3 & fig e 96 40.5 8 azul nino :: $n$, el piso: cuanto más alto, más lejos del núcleo | +poli verde 24,45 24,35 34,35 34,45 & +poli verde 24,31 24,21 34,21 34,31 & +poli ambar 38,31 38,21 62,21 62,31 & +poli verde 24,17 24,7 34,7 34,17 & +poli ambar 38,17 38,7 62,7 62,17 & +poli rosa 65,17 65,7 91,7 91,17 & t 29 51 s & t 50 51 p & t 78 51 d :: $l$, la puerta: qué forma tiene, s, p o d | +poli papel 39.8,29.6 39.8,22.4 45.8,22.4 45.8,29.6 & +poli papel 47,29.6 47,22.4 53,22.4 53,29.6 & +poli papel 54.2,29.6 54.2,22.4 60.2,22.4 60.2,29.6 & +t 42.8 26 −1 & +t 50 26 0 & +t 57.2 26 +1 :: $m$, la habitación: hacia dónde apunta. En la p hay tres | +poli papel 24.8,44.4 24.8,35.6 33.2,35.6 33.2,44.4 & +flecha 27.2 43.4 27.2 36.8 azul & +flecha 30.8 36.6 30.8 43.2 rojo & t 47 40 +½ y −½ :: $s$, la cama: en cada orbital duermen dos, uno en cada sentido
- Son como una dirección cada vez más precisa. $n$ es el nivel: cuanto mayor, más lejos y más energía. ^0
- $l$ da la forma: 0 es s, 1 es p, 2 es d y 3 es f. ^1
- $m$ dice hacia dónde apunta. Con $l=1$ hay tres orbitales p: −1, 0 y 1. ^2
- $s$ distingue a los dos electrones que comparten orbital. ^3
## Cuántos caben en cada nivel
% dib 100 56 | t 9 41 nivel 1 & poli papel 18,37 24,37 24,44 18,44 & +bola a0a 19.9 40.5 1.15 azul & +bola a0b 22.3 40.5 1.15 azul & t 21 49 1s & t 91 41 2 :: Un orbital, dos electrones | t 9 26 nivel 2 & poli papel 18,22 24,22 24,29 18,29 & +bola b0a 19.9 25.5 1.15 azul & +bola b0b 22.3 25.5 1.15 azul & poli papel 27,22 33,22 33,29 27,29 & +bola c0a 28.9 25.5 1.15 rojo & +bola c0b 31.3 25.5 1.15 rojo & poli papel 34,22 40,22 40,29 34,29 & +bola c1a 35.9 25.5 1.15 rojo & +bola c1b 38.3 25.5 1.15 rojo & poli papel 41,22 47,22 47,29 41,29 & +bola c2a 42.9 25.5 1.15 rojo & +bola c2b 45.3 25.5 1.15 rojo & t 21 33 2s & t 37 33 2p & t 91 26 8 :: Uno s y tres p: cuatro orbitales | t 9 11 nivel 3 & poli papel 18,7 24,7 24,14 18,14 & +bola d0a 19.9 10.5 1.15 azul & +bola d0b 22.3 10.5 1.15 azul & poli papel 27,7 33,7 33,14 27,14 & +bola e0a 28.9 10.5 1.15 rojo & +bola e0b 31.3 10.5 1.15 rojo & poli papel 34,7 40,7 40,14 34,14 & +bola e1a 35.9 10.5 1.15 rojo & +bola e1b 38.3 10.5 1.15 rojo & poli papel 41,7 47,7 47,14 41,14 & +bola e2a 42.9 10.5 1.15 rojo & +bola e2b 45.3 10.5 1.15 rojo & poli papel 50,7 56,7 56,14 50,14 & +bola f0a 51.9 10.5 1.15 verde & +bola f0b 54.3 10.5 1.15 verde & poli papel 57,7 63,7 63,14 57,14 & +bola f1a 58.9 10.5 1.15 verde & +bola f1b 61.3 10.5 1.15 verde & poli papel 64,7 70,7 70,14 64,14 & +bola f2a 65.9 10.5 1.15 verde & +bola f2b 68.3 10.5 1.15 verde & poli papel 71,7 77,7 77,14 71,14 & +bola f3a 72.9 10.5 1.15 verde & +bola f3b 75.3 10.5 1.15 verde & poli papel 78,7 84,7 84,14 78,14 & +bola f4a 79.9 10.5 1.15 verde & +bola f4b 82.3 10.5 1.15 verde & t 21 18 3s & t 37 18 3p & t 67 18 3d & t 91 11 18 :: Se suman cinco d: nueve orbitales
- En cada orbital caben 2 electrones. ^0
- En el nivel 2 hay 4 orbitales: 8 electrones. ^1
- En el nivel 3 hay 9 orbitales: 18 electrones. ^2
= Electrones que caben en un nivel: $2n^2$
## Llenar los orbitales
% config 2 :: Se empieza por el de menor energía | 6 :: Los dos electrones de 2p van a cajas distintas | 7 :: Nitrógeno: tres 2p con un electrón cada uno | 8 :: Oxígeno: el siguiente ya tiene que emparejarse
- **Aufbau**: se llena antes el de menor energía. Es el de menor $n+l$ y, si empatan, el de menor $n$. ^0
- **Pauli**: en un orbital caben 2 electrones, con espines opuestos. ^0
- **Hund**: en orbitales de igual energía, primero uno en cada uno. ^1
- Cuando ya hay uno en cada caja, se empieza a emparejar. ^3
- Orden de llenado: 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p. ^3
- Dos excepciones que caen: Cr, [Ar] 3d⁵ 4s¹, y Cu, [Ar] 3d¹⁰ 4s¹. ^3
pre: Tienes tres electrones para tres orbitales 2p. ¿Cómo los colocas? | Uno en cada orbital => Es la regla de Hund. | Dos en uno y uno en otro => Antes de emparejar hay que ocuparlos todos. | Los tres en el mismo => En un orbital solo caben dos.
## Al quitar electrones, salen primero los 4s
% capas_e Fe 2 8 14 2 | carga :: 26 protones y 26 electrones | pierde 2 :: Se van los dos de la capa exterior
- El hierro neutro es [Ar] 3d⁶ 4s². ^1
- Los 4s se llenan antes que los 3d, pero están más lejos del núcleo. ^1
- Por eso, al formar $\mathrm{Fe^{2+}}$, se pierden los 4s: queda [Ar] 3d⁶. ^2
ej: ¿Es posible la combinación (2, 2, 0, +1/2)? || No: si $n=2$, $l$ solo puede valer 0 o 1.
! Al formar cationes de metales de transición, quitar antes los electrones 3d que los 4s. Es al revés: salen primero los 4s.
> Te dan combinaciones de números cuánticos y hay que decir cuáles son posibles, por qué y a qué orbital corresponden.
clasifica: ¿Son posibles estos números cuánticos (n, l, m, s)? | Sí: (2; 1; 0; +½), (3; 2; −2; −½) ; No: (1; 1; 0; +½), (2; 0; 1; −½), (3; 2; 3; +½)
escribe: Escribe la configuración electrónica del $\text{Fe}$ ($Z=26$) y del $\text{Fe}^{2+}$ y los números cuánticos de un electrón $3d$. | $\text{Fe}$: $[\text{Ar}]\,3d^6\,4s^2$ ; $\text{Fe}^{2+}$: $[\text{Ar}]\,3d^6$, porque salen antes los $4s$ ; Un electrón $3d$: $n=3$, $l=2$, $m_l$ entre $-2$ y $2$ y $m_s=\pm\frac12$ ; Citas Aufbau, Pauli y Hund
* ¿Cuál es la configuración de $\mathrm{Fe^{2+}}$ ($Z=26$)? | $[\mathrm{Ar}]\,3d^6$ => Salen primero los electrones de $4s$. | $[\mathrm{Ar}]\,3d^4\,4s^2$ => Los $4s$ se van antes que los $3d$. | $[\mathrm{Ar}]\,3d^6\,4s^2$ => Ese es el átomo neutro.
ver: capas_e Fe 2 8 14 2 | carga | pierde 2 ^1
* ¿Qué dice el principio de exclusión de Pauli? | Dos electrones no comparten los cuatro números cuánticos => Por eso caben dos por orbital, con espín opuesto. | Los electrones se reparten antes de emparejarse => Esa es la regla de Hund. | Posición y velocidad no se conocen a la vez => Ese es el principio de Heisenberg.
num: ¿Cuántos electrones sin emparejar tiene el nitrógeno ($Z=7$)? | 3 | => Sus tres electrones 2p van a orbitales distintos.
ver: config 4 :: Hasta 2s² | 7 :: Los tres 2p, cada uno en su caja ^0
* ¿Cuál de estas combinaciones es imposible? | (2, 2, 0, ½) => Con $n=2$, $l$ vale 0 o 1. | (3, 1, −1, ½) => Es un electrón 3p. | (1, 0, 0, −½) => Es un electrón 1s.
* ¿Qué orbital se llena justo después del 3p? | el 4s => Tiene menos energía que el 3d. | el 3d => Va después del 4s. | el 4p => Va después del 3d.
? ¿Cuántos electrones caben en el nivel n = 3? :: 18, porque caben $2n^2$.
? ¿Cuántos orbitales d hay en un nivel? :: Cinco: m va de −2 a +2.
? ¿Qué dice el principio de exclusión de Pauli? :: Que en un átomo no puede haber dos electrones con los cuatro números cuánticos iguales.
? ¿Qué dice la regla de Hund? :: Que en orbitales de igual energía los electrones ocupan primero uno cada uno, con espines paralelos.
? ¿Qué electrones pierde primero el hierro al ionizarse? :: Los dos del orbital 4s; los 3d se quedan.

# tabla-periodica | Por qué la tabla está ordenada así | Estructura de la materia
idea: Las mismas capas y un núcleo que tira más. Con esa idea se explica casi todo.
## Cómo está ordenada
% tp bloques :: Cada bloque dice qué orbital se está llenando | periodo 3 :: Periodo: una fila. Mismo número de capas | grupo 17 :: Grupo: una columna. Los mismos electrones de valencia
- Los elementos van en orden de protones. ^0
- El color dice qué orbital se está llenando: s, d o p. ^0
- Un **periodo** es una fila: todos tienen las mismas capas. ^1
- Un **grupo** es una columna: todos tienen los mismos electrones de valencia y por eso reaccionan parecido. ^2
## La idea que lo explica todo
% dib 100 56 | bola a 26 26 15 suave & bola b 26 26 3.4 rojo +11 & t 26 47 sodio: 186 pm & t 26 53 3 capas :: Sodio: 11 protones | bola c 74 26 8 suave & bola d 74 26 3.4 rojo +17 & t 74 47 cloro: 99 pm & t 74 53 3 capas :: Cloro: las mismas capas y 6 protones más | flecha 59 26 65 26 verde & flecha 89 26 83 26 verde & flecha 74 10 74 17 verde :: Más protones tiran con más fuerza: el átomo encoge
- El sodio y el cloro están en la misma fila: los dos tienen 3 capas. ^0
- Pero el cloro tiene más protones en el núcleo. ^1
- Los electrones externos notan más atracción. A lo que notan se le llama **carga nuclear efectiva**. ^2
- Resultado: el átomo es más pequeño y le cuesta más soltar electrones. ^2
## Radio atómico
% tp radio
- Hacia **abajo** aumenta: hay una capa más. ^0
- Hacia la **derecha** disminuye: las mismas capas, con un núcleo que tira más. ^0
pre: El litio y el sodio están en la misma columna. ¿Cuál es más grande? | El sodio => Tiene una capa más. | El litio => Está más arriba: menos capas. | Miden lo mismo => Hacia abajo el radio aumenta.
## Energía de ionización
% dib 100 56 | bola a 32 28 15 suave & bola b 32 28 4 rojo + & bola e 47 28 2.6 azul − :: Átomo en estado gaseoso | flecha 52 28 66 28 ambar energía & mueve e 82 28 :: Hay que aportar energía para arrancarle un electrón | T 32 50 catión :: Queda un ion positivo
- Es la energía mínima para arrancar un electrón a un átomo gaseoso en su estado fundamental. ^1
- Si el electrón está cerca y bien sujeto, cuesta más. ^1
- Por eso **aumenta hacia la derecha** y **disminuye hacia abajo**, justo al revés que el radio. ^2
## El salto que delata las capas
% barras kJ/mol | Primer electrón 496 ; *Segundo electrón 4562 ; Tercer electrón 6910
- Al sodio se le arranca el primero con facilidad: está solo en la tercera capa. ^0
- El segundo cuesta nueve veces más: habría que romper una capa completa. ^1
- Un salto así te dice cuántos electrones de valencia tiene un elemento. ^2
! Responder solo con la tendencia. Sin la justificación con capas y carga nuclear efectiva no dan los puntos.
> Comparar dos elementos y justificarlo con capas y carga nuclear.
clasifica: ¿Qué pasa hacia la derecha en un periodo? | Aumenta: energía de ionización, electronegatividad, carga nuclear efectiva ; Disminuye: radio atómico, carácter metálico
escribe: Ordena $\text{Na}$, $\text{Mg}$ y $\text{K}$ por radio y por energía de ionización, y justifícalo. | Radio: $\text{Mg}<\text{Na}<\text{K}$ ; Energía de ionización: $\text{K}<\text{Na}<\text{Mg}$ ; En un periodo sube la carga nuclear efectiva y el átomo se encoge ; Al bajar en un grupo hay una capa más y el electrón está más suelto
* ¿Por qué la segunda energía de ionización del sodio es enorme? | Porque rompería una capa completa => El $\mathrm{Na^+}$ ya tiene la configuración del neón. | Porque el sodio es un átomo grande => Eso explica que la primera sea baja. | Porque el sodio es un no metal => Es un metal alcalino.
ver: barras kJ/mol | Primer electrón 496 ; *Segundo electrón 4562 ^0
* ¿Cuál de estos átomos es el más pequeño? | Cloro => Está a la derecha del periodo: 17 protones para las mismas 3 capas. | Sodio => Tiene solo 11 protones: es el mayor de los tres. | Fósforo => Está entre los otros dos.
ver: tp marca Na P Cl ^0
* Un elemento acaba en $3s^2\,3p^4$. ¿En qué periodo está? | en el 3 => Lo dice el mayor $n$. | en el 4 => Es el exponente del 3p. | en el 6 => Son sus electrones de valencia.
* ¿Cuál de estos átomos tiene mayor radio? | potasio => Tiene cuatro capas. | sodio => Tiene tres. | litio => Tiene dos.
? ¿Qué es la energía de ionización? :: La energía mínima para arrancar un electrón a un átomo gaseoso en su estado fundamental.
? ¿Por qué la segunda energía de ionización del sodio es enorme? :: Porque habría que romper una capa completa, la configuración de gas noble del Na⁺.
? ¿Por qué el radio atómico disminuye hacia la derecha en un periodo? :: Porque hay más protones con las mismas capas: la carga nuclear efectiva crece y el átomo encoge.
guia: Un elemento tiene la configuración $1s^2\,2s^2\,2p^6\,3s^2\,3p^5$.
ver: tp bloques :: Busca el que acaba en $3p^5$ | marca Cl :: Grupo 17: siete electrones de valencia | marca F Cl :: El flúor, justo encima ^0
paso: ¿Dónde está en la tabla? | Periodo 3, grupo 17 => El nivel más alto es 3 y tiene 7 electrones de valencia: es el cloro. | Periodo 5, grupo 3 => El periodo lo da el nivel, no el superíndice. | Periodo 3, grupo 5 => Suma también los dos electrones de $3s$.
paso: ¿Qué ion forma? | $\mathrm{Cl^-}$ => Le falta un electrón para la configuración del argón. | $\mathrm{Cl^+}$ => Es muy electronegativo: prefiere ganar. | $\mathrm{Cl^{7-}}$ => Tiene 7 de valencia, pero solo le falta uno.
paso: ¿Cómo es su energía de ionización frente a la del flúor? | Menor => Está debajo: su electrón exterior queda más lejos. | Mayor => Tiene más protones, pero también una capa más. | Igual => Comparten grupo, no energía.
fin: Cloro: periodo 3, grupo 17, y forma $\mathrm{Cl^-}$.

# iones | Iones, electronegatividad y excepciones | Estructura de la materia
idea: Al perder electrones encoge; al ganarlos, se hincha. Y el oxígeno rompe la regla.
## Los iones cambian de tamaño
% capas_e Na 2 8 1 | carga :: Los dos con 3 capas | pierde 1 :: El sodio pierde su capa exterior; el cloro gana un electrón y Cl 2 8 7 | carga | gana 1
- El sodio pierde el electrón de su última capa y se queda con una menos: el **catión es menor** que su átomo. ^2
- El cloro gana uno: los electrones se repelen más y el **anión es mayor** que su átomo. ^2
## Mismos electrones, distinto núcleo
% dib 100 56 | bola a 14 26 12 rojo $\mathrm{O^{2-}}$ & t 14 46 8 protones | bola b 40 26 11.4 naranja $\mathrm{F^-}$ & t 40 46 9 protones | bola c 64 26 8.7 ambar $\mathrm{Na^+}$ & t 64 46 11 protones | bola d 85 26 6.2 verde $\mathrm{Mg^{2+}}$ & t 85 46 12 protones :: Los cuatro tienen 10 electrones
- Estos cuatro iones tienen 10 electrones: son **isoelectrónicos**. ^0
- Con más protones, el mismo grupo de electrones queda más apretado. ^2
- A más protones, menor radio: $\text{Mg}^{2+}<\text{Na}^+<\text{F}^-<\text{O}^{2-}$. ^3
@ atomo
## Electronegatividad y afinidad electrónica
% tp en | ea
- La **electronegatividad** es la fuerza con que un átomo atrae los electrones de un enlace. El máximo es el flúor. ^0
- La **afinidad electrónica** es la energía que se intercambia cuando un átomo gaseoso capta un electrón. ^1
- Las dos aumentan hacia la derecha y hacia arriba. Los gases nobles quedan fuera. ^1
pre: ¿Qué átomo se lleva hacia sí los electrones en un enlace entre hidrógeno y flúor? | El flúor => Es el más electronegativo de todos. | El hidrógeno => Atrae bastante menos. | Ninguno de los dos => Así sería entre dos átomos iguales.
## Una excepción que cae
% config 7 :: Nitrógeno: los tres 2p con un electrón cada uno | 8 :: Oxígeno: hay una pareja en el mismo orbital
- El nitrógeno tiene la subcapa 2p a medio llenar, que es muy estable. ^0
- En el oxígeno, dos electrones comparten orbital y se repelen: uno sale mejor. ^1
- Por eso la ionización del N es mayor que la del O, aunque esté a su izquierda. ^1
ej: Ordena por energía de ionización creciente: Na, Mg, K. || K < Na < Mg. K está debajo de Na (una capa más); Mg está a la derecha de Na (mayor carga nuclear efectiva).
! Creer que un anión es menor porque tiene más electrones: se repelen más y ocupa más.
> Identifica elementos por su configuración electrónica y compara dos o tres propiedades.
orden: De mayor a menor radio | $\mathrm{S^{2-}}$ > $\mathrm{Cl^-}$ > $\mathrm{Ar}$ > $\mathrm{K^+}$ > $\mathrm{Ca^{2+}}$
escribe: Compara el tamaño de $\text{Na}^+$, $\text{F}^-$ y $\text{Ne}$. | Los tres tienen 10 electrones: son isoelectrónicos ; Cambia el número de protones: 11, 9 y 10 ; A más protones, más atraen a los mismos electrones ; $\text{Na}^+<\text{Ne}<\text{F}^-$
* ¿Por qué la ionización del nitrógeno es mayor que la del oxígeno? | Por su subcapa 2p a medio llenar => Es una configuración especialmente estable. | Por su menor tamaño atómico => El oxígeno es algo más pequeño. | Por su mayor número de protones => Tiene 7; el oxígeno, 8.
ver: config 7 | 8 ^0
* ¿Cuál es mayor, el cloro o el ion $\mathrm{Cl^-}$? | el ion => Un electrón más y el mismo núcleo. | el cloro => Tiene menos repulsión. | son iguales => El ion está más hinchado.
* $\mathrm{Na^+}$, $\mathrm{F^-}$ y $\mathrm{O^{2-}}$ tienen 10 electrones. ¿Cuál es el menor? | $\mathrm{Na^+}$ => Tiene más protones. | $\mathrm{F^-}$ => Tiene 9 protones. | $\mathrm{O^{2-}}$ => Tiene 8: es el mayor.
* ¿Qué elemento es el más electronegativo? | flúor => Está arriba a la derecha. | cesio => Es de los que menos. | helio => Los gases nobles quedan fuera.
? ¿Qué es mayor, un átomo o su catión? :: El átomo: el catión ha perdido electrones, y a menudo una capa entera.
? ¿Qué son especies isoelectrónicas? :: Las que tienen el mismo número de electrones. La de más protones es la más pequeña.
? ¿Qué es la electronegatividad? :: La tendencia de un átomo a atraer los electrones de un enlace.

# enlace | Ceder o compartir electrones | Estructura de la materia
idea: Todos buscan la última capa llena. Unos la consiguen dando, otros compartiendo.
## Enlace iónico: uno cede y otro gana
% capas_e Na 2 8 1 | carga :: Al sodio le sobra uno y al cloro le falta uno | pierde 1 :: Pasa un electrón: quedan $\mathrm{Na^+}$ y $\mathrm{Cl^-}$, que se atraen y Cl 2 8 7 | carga | gana 1
- Los átomos se unen para quedarse con la última capa completa. ^1
- Un **metal** cede electrones y un **no metal** los gana. ^2
- Los iones de signo contrario se atraen: eso es el enlace iónico. ^2
## Enlace covalente: compartir
% dib 100 56 | bola a 34 28 13 suave & bola c 66 28 13 suave & bola b 34 28 4 rojo H & bola d 66 28 4 rojo H & bola e 47 28 2.4 azul & bola f 53 28 2.4 azul :: Dos hidrógenos: cada uno con un electrón | mueve a 40 28 & mueve b 40 28 & mueve c 60 28 & mueve d 60 28 & mueve e 50 24 & mueve f 50 32 :: Se acercan y comparten la pareja
- Dos **no metales** comparten electrones. ^0
- La pareja compartida atrae a los dos núcleos y los mantiene unidos. ^1
- Pueden compartir una, dos o tres parejas: enlace sencillo, doble o triple. ^1
pre: A cada oxígeno le faltan dos electrones para llenar su capa. ¿Qué enlace forma el $\mathrm{O_2}$? | Doble => Comparten dos parejas. | Sencillo => Aún les faltaría un electrón a cada uno. | Triple => Es el del $\mathrm{N_2}$, donde faltan tres.
## Estructura de Lewis, paso a paso
% lewis NH3 | une | libres | octeto
- Cuenta los electrones de valencia de todos los átomos. ^0
- Une cada átomo al central con un par. ^1
- Reparte los que quedan hasta que cada átomo tenga 8 (el H, 2; el Be y el B se quedan con menos). Los que no enlazan son **pares libres**. ^2
- Cuenta alrededor de cada uno: si a alguno le faltan, haz dobles o triples enlaces. ^3
! Olvidar los pares libres al dibujar la estructura de Lewis: cuentan para la forma.
> Estructura de Lewis, geometría, hibridación y polaridad de dos moléculas. Es la pregunta más repetida.
orden: Pasos de una estructura de Lewis | contar los electrones de valencia > unir cada átomo al central > repartir los que quedan > formar dobles enlaces si faltan
escribe: Explica qué enlace forman $\text{NaCl}$ y $\text{Cl}_2$ y dibuja la estructura de Lewis de $\text{Cl}_2$. | $\text{NaCl}$: iónico, el sodio cede un electrón y el cloro lo gana ; Forman una red de iones, no moléculas ; $\text{Cl}_2$: covalente, comparten un par ; Cada cloro queda con tres pares libres y su octeto
* ¿Qué enlace se forma entre un metal como el sodio y un no metal como el cloro? | Iónico => El metal cede electrones y el no metal los gana. | Covalente => Se da entre no metales. | Metálico => Se da entre átomos de metal.
ver: capas_e Na 2 8 1 | carga | pierde 1 y Cl 2 8 7 | carga | gana 1 ^1
num: ¿Cuántos pares libres tiene el oxígeno en el agua? | 2 | => Tiene 6 electrones de valencia y usa 2 en los enlaces: quedan 4, que son 2 pares.
ver: mol H2O | libres ^0
* ¿Cuántas parejas de electrones comparten los átomos en $\mathrm{N_2}$? | tres => Es un triple enlace. | una => No llegarían a ocho. | dos => Es el caso del $\mathrm{O_2}$.
* ¿Qué fórmula tiene el compuesto de $\mathrm{Al^{3+}}$ y $\mathrm{O^{2-}}$? | $\mathrm{Al_2O_3}$ => $2\cdot3=3\cdot2$ cargas. | $\mathrm{AlO}$ => Sobraría una carga positiva. | $\mathrm{Al_3O_2}$ => Los números van cruzados.
num: ¿Cuántos electrones de valencia hay que repartir en la molécula de $\mathrm{NH_3}$? | 8 | => 5 del nitrógeno y 3 de los hidrógenos.
? ¿Qué es un enlace covalente? :: El que se forma cuando dos no metales comparten uno o varios pares de electrones.
? ¿Qué es un enlace iónico? :: La atracción entre un catión y un anión, después de que uno ceda electrones al otro.
? ¿Qué es un par libre de electrones? :: El que pertenece a un solo átomo y no forma enlace.

# geometria | La forma de las moléculas | Estructura de la materia
idea: Los pares se empujan y se colocan lo más lejos posible. De ahí salen la forma y la polaridad.
## Los pares se repelen
% mol CH4 | ang :: Cuatro pares: lo más separados posible, un tetraedro
- Todos los pares que rodean al átomo central se repelen. ^0
- Se colocan lo más lejos posible unos de otros: es el modelo **TRPECV**. ^0
- Con 4 pares sale un tetraedro, con ángulos de 109,5°. ^1
## El par libre también empuja
% mol NH3 | libres | ang
- El nitrógeno del amoniaco tiene 3 enlaces. ^0
- Y un par libre, que también ocupa sitio. Son 4 pares en total. ^1
- El par libre aprieta a los demás: el ángulo baja a 107° y la molécula es una **pirámide trigonal**. ^2
## Dos pares libres: el agua
% mol H2O | libres | ang | dip
- El oxígeno tiene 2 enlaces y 2 pares libres. ^1
- Los átomos forman un ángulo de 104,5°: molécula **angular**. ^2
- El oxígeno tira más de los electrones, y los dos tirones suman hacia el mismo lado: el agua es **polar**. ^3
pre: Si el agua fuera recta, como el $\mathrm{CO_2}$, ¿qué perdería? | La polaridad => Los dos tirones se anularían. | Los enlaces covalentes => Seguiría compartiendo electrones. | Los pares libres => Son del oxígeno, pero dejarían de doblarla.
@ molecula
## Enlaces polares, molécula apolar
% mol CO2 | ang | dip
- El oxígeno es más electronegativo que el carbono: cada enlace es polar. ^0
- Pero la molécula es recta. ^1
- Los dos tirones son iguales y opuestos: se anulan. El $\mathrm{CO_2}$ es **apolar**. ^2
- Por eso, para decidir la polaridad, hace falta la forma. ^2
## La tabla que hay que saber
% tabla Pares ; Libres ; Forma ; Ejemplo ; Hibridación / 2 ; 0 ; Lineal ; $\mathrm{BeCl_2}$, $\mathrm{CO_2}$ ; $sp$ / 3 ; 0 ; Triangular plana ; $\mathrm{BF_3}$ ; $sp^2$ / 3 ; 1 ; Angular ; $\mathrm{SO_2}$ ; $sp^2$ / 4 ; 0 ; Tetraédrica ; $\mathrm{CH_4}$ ; $sp^3$ / 4 ; 1 ; Pirámide trigonal ; $\mathrm{NH_3}$ ; $sp^3$ / 4 ; 2 ; Angular ; $\mathrm{H_2O}$ ; $sp^3$ | col 1 Cuenta los pares alrededor del átomo central. Un doble enlace cuenta como uno | col 5 La hibridación sale del número de pares: 2, sp; 3, sp²; 4, sp³
- Primero cuenta los pares alrededor del átomo central. ^0
- El total da la **hibridación**: orbitales mezclados que apuntan en esas direcciones. ^1
- Los pares libres deciden qué forma se ve. ^1
ej: ¿Por qué el agua hierve a 100 °C y el H₂S a −60 °C, si el azufre es más pesado? || Entre moléculas de agua hay puentes de hidrógeno, mucho más intensos que las fuerzas dipolo-dipolo y de London del H₂S.
! Decir que el CO₂ es polar: sus enlaces lo son, pero se anulan por ser lineal.
! Explicar un punto de ebullición con los enlaces de dentro de la molécula. Lo que se rompe son las fuerzas **entre** moléculas.
> Di geometría, hibridación y polaridad de una molécula, con su dibujo.
parejas: Molécula y geometría | $\mathrm{CO_2}$ = lineal ; $\mathrm{H_2O}$ = angular ; $\mathrm{BF_3}$ = triangular plana ; $\mathrm{CCl_4}$ = tetraédrica
clasifica: ¿Es polar la molécula? | Polar: $\mathrm{H_2O}$, $\mathrm{NH_3}$, $\mathrm{HCl}$ ; Apolar: $\mathrm{CO_2}$, $\mathrm{CH_4}$, $\mathrm{BF_3}$
escribe: Compara la geometría y la polaridad de $\text{CO}_2$ y $\text{H}_2\text{O}$. | $\text{CO}_2$: dos zonas de electrones, lineal, $180^\circ$ ; $\text{H}_2\text{O}$: cuatro pares, dos libres, angular, unos $104{,}5^\circ$ ; Los dos tienen enlaces polares ; En el $\text{CO}_2$ se anulan y es apolar; en el agua no, y es polar
* ¿Por qué es apolar la molécula de $\mathrm{CO_2}$? | Porque es lineal y sus dipolos se anulan => La geometría decide. | Porque sus enlaces son apolares => El O es más electronegativo que el C. | Porque tiene enlaces dobles => El número de enlaces no decide la polaridad.
ver: mol CO2 | dip ^0
* ¿Qué hibridación tiene el boro en el $\mathrm{BF_3}$? | $sp^2$ => Tres pares alrededor del boro. | $sp^3$ => Harían falta cuatro pares. | $sp$ => Sería con dos pares.
ver: mol BF3 | ang ^0
* ¿Qué ángulo hay entre los enlaces del metano, $\mathrm{CH_4}$? | 109,5° => Es un tetraedro sin pares libres. | 90° => Los pares estarían más cerca. | 120° => Es el de tres pares.
* ¿Por qué el ángulo del agua es menor que el del metano? | por sus dos pares libres => Aprietan los enlaces. | por el tamaño del oxígeno => Cuenta la repulsión. | por el doble enlace => No tiene ninguno.
? ¿Qué geometría tiene el NH₃? :: Pirámide trigonal, con unos 107°, por el par libre del nitrógeno.
? ¿Qué geometría tiene el agua? :: Angular, con 104,5°: el oxígeno tiene dos enlaces y dos pares libres.
? ¿Qué dos cosas hacen falta para que una molécula sea polar? :: Que tenga enlaces polares y que sus dipolos no se anulen por simetría.
? ¿Qué hibridación corresponde a cuatro pares de electrones alrededor de un átomo? :: $sp^3$.
? ¿Qué dice el modelo TRPECV? :: Que los pares de electrones que rodean a un átomo se repelen y se colocan lo más separados posible.
guia: Decide la forma y la polaridad del amoniaco, $\mathrm{NH_3}$.
ver: mol NH3 | libres | libres :: Cuatro pares: tetraedro de pares, pirámide de átomos | ang | dip ^0
paso: ¿Cuántos pares de electrones rodean al nitrógeno? | 4 => Tres enlaces y un par libre: el N tiene 5 electrones de valencia y usa 3. | 3 => Falta contar el par sin compartir. | 5 => Son 5 electrones, no 5 pares.
paso: ¿Qué geometría tiene la molécula? | Pirámide trigonal => Los pares forman un tetraedro, pero uno no lleva átomo. | Triangular plana => Eso es el $\mathrm{BF_3}$, sin par libre. | Tetraédrica => Es la de los pares, no la de los átomos.
paso: ¿Cuánto mide el ángulo H−N−H? | 107° => El par libre empuja más y cierra el ángulo. | 109,5° => Eso es el metano, sin pares libres. | 120° => Corresponde a tres pares.
paso: ¿Cómo es la molécula? | Polar => Los tres tirones suman hacia el nitrógeno. | Apolar => El $\mathrm{BF_3}$ sí se anula, porque es plano y simétrico. | Iónica => N y H son no metales: comparten.
fin: Pirámide trigonal, 107°, $sp^3$ y polar.

# fuerzas-solidos | Cuatro tipos de sólidos | Estructura de la materia
idea: Sal, cobre, diamante y hielo. Dime qué los une y te digo cómo se portan.
## Sólidos iónicos: duros, pero frágiles
% solido ionico | golpe | funde
- Iones positivos y negativos se alternan en una red: cada uno sujeta a sus vecinos. ^0
- Por eso son duros y funden a temperaturas altas. ^0
- Con un golpe, una capa se desplaza y quedan enfrentados iones iguales: se repelen y el cristal **se rompe**. ^1
- En sólido no conducen: los iones están fijos. **Fundidos o disueltos**, sí. ^2
## Metales: un mar de electrones
% solido metal | corriente
- Los átomos sueltan sus electrones externos, que se mueven por todo el sólido. ^0
- Esos electrones sujetan a los iones positivos, aunque se deslicen: por eso el metal se dobla sin romperse. ^0
- Y por eso conduce la electricidad y el calor también en sólido. ^1
## Redes covalentes
% solido diamante | grafito
- En el diamante, cada carbono está unido a otros cuatro. Todo el cristal es una red de enlaces fuertes. ^0
- Funde a temperaturas altísimas y es durísimo. El cuarzo, $\mathrm{SiO_2}$, es parecido. ^0
- El **grafito** es el mismo carbono en capas, unidas entre sí por fuerzas débiles: por eso el lápiz pinta. ^1
- Entre capa y capa hay electrones libres: el grafito **conduce**. ^1
pre: El grafito y el diamante son carbono puro. ¿Por qué el lápiz pinta y el diamante no? | Porque el grafito va en capas => Se deslizan y se quedan en el papel. | Porque el grafito lleva tinta => Es carbono, igual que el diamante. | Porque el diamante es iónico => Es una red covalente.
## Sustancias moleculares
% solido molecular | calor
- Aquí las piezas son moléculas enteras, sujetas por fuerzas débiles. ^0
- Con poco calor se separan: funden y hierven a temperaturas bajas. ^1
- Al hervir, cada molécula sigue entera: no se rompe ningún enlace. ^1
- No conducen: no hay iones ni electrones libres. ^1
! Decir que el $\mathrm{NaCl}$ sólido conduce: sus iones están fijos.
> Te dan varias sustancias: di el tipo de sólido y justifica si conduce y si funde alto.
clasifica: ¿Qué tipo de sólido es? | Iónico: $\mathrm{NaCl}$, $\mathrm{CaF_2}$ ; Metálico: Fe, Cu ; Red covalente: diamante, $\mathrm{SiO_2}$ ; Molecular: $\mathrm{I_2}$, hielo
escribe: Explica por qué el $\text{NaCl}$ no conduce en sólido y sí fundido, y el cobre conduce siempre. | En el sólido iónico los iones están fijos ; Al fundir o disolver, los iones se mueven ; En el metal hay electrones libres ; El iónico es duro y frágil; el metal se deforma sin romperse
* Al hervir agua, ¿qué se rompe? | Las fuerzas entre moléculas => El vapor sigue siendo $\mathrm{H_2O}$. | Los enlaces entre O y H => Eso sería descomponerla. | Los núcleos de los átomos => Eso solo ocurre en reacciones nucleares.
ver: solido molecular | calor ^0
* ¿Por qué se rompe un cristal de sal al golpearlo? | Porque quedan enfrentados iones iguales => Se repelen y las capas se separan. | Porque sus enlaces son muy débiles => Son fuertes: por eso es duro. | Porque sus electrones se escapan => En la sal los electrones están en cada ion.
ver: solido ionico | golpe ^0
* ¿Qué sustancia conduce la electricidad en sólido? | Cobre => Sus electrones se mueven por todo el metal. | Sal común => En sólido los iones están fijos. | Diamante => Todos sus electrones están en enlaces.
ver: solido metal | corriente ^0
* ¿Por qué el grafito conduce y el diamante no? | tiene electrones libres => Se mueven a lo largo de sus capas. | está hecho de metal => Los dos son carbono. | tiene iones sueltos => No hay iones.
? ¿Por qué los metales conducen la electricidad? :: Porque sus electrones externos se mueven con libertad por todo el sólido.
? ¿Por qué el diamante es duro y el grafito blando, si los dos son carbono? :: En el diamante hay una red de enlaces en las tres direcciones; el grafito son capas unidas por fuerzas débiles.
? ¿Cuándo conduce la electricidad una sal iónica? :: Fundida o disuelta en agua, porque entonces los iones pueden moverse.

# intermoleculares | Fuerzas entre moléculas y energía de red | Estructura de la materia
idea: El agua debería ser un gas. La salva un hidrógeno pegado a un oxígeno.
## Tres fuerzas entre moléculas
% dib 100 56 | bola a 34 10 6 suave δ+ & bola b 46 10 6 suave δ− & bola c 60 10 6 suave δ+ & bola d 72 10 6 suave δ− & t 14 10 London :: Todas las moléculas: dipolos que duran un instante | bola e 34 28 5 naranja H & bola f 43 28 7 verde Cl & bola g 58 28 5 naranja H & bola h 67 28 7 verde Cl & punt 50 28 53 28 tinta & t 14 28 Dipolo-dipolo :: Moléculas polares: el lado + de una atrae al − de otra | bola i 34 46 7 rojo O & bola j 43 46 4 papel H & punt 47.5 46 58 46 azul & bola k 66 46 7 rojo O & bola l 75 46 4 papel H & t 14 46 De hidrógeno :: H unido a F, O o N: la más fuerte de las tres
- **London** existe siempre. Crece con el tamaño de la molécula, porque tiene más electrones. ^0
- **Dipolo-dipolo**: solo entre moléculas polares. ^1
- **Enlace de hidrógeno**: hace falta un H unido a **F, O o N**, átomos pequeños y muy electronegativos. ^2
## La sorpresa del agua
% escala -80 120 °C | -60 $\mathrm{H_2S}$ ; -41 $\mathrm{H_2Se}$ ; -2 $\mathrm{H_2Te}$ ; 100 $\mathrm{H_2O}$
- En las tres primeras, a mayor tamaño, más fuerzas de London y mayor punto de ebullición. ^2
- El agua es la más pequeña y debería hervir la primera. ^2
- Pero tiene enlaces de hidrógeno: hierve a 100 °C. ^3
## Energía reticular y ciclo de Born-Haber
% dib 100 56 | linea 6 33 28 33 tinta & t 17 37.5 Na(s) + ½ Cl₂ :: Se parte de los elementos | flecha 32 33 32 6 rojo & t 45 19 +725 & linea 34 6 58 6 tinta & t 46 2.5 iones Na⁺ y Cl :: Sublimar, ionizar y romper el Cl₂ cuesta energía | flecha 62 6 62 14 verde & t 69 10 −349 & linea 64 14 84 14 tinta & t 74 18 Na⁺ y Cl⁻ :: El cloro capta el electrón | flecha 88 14 88 48 verde & t 80 31 U = −787 & linea 34 48 92 48 tinta & t 52 44.5 NaCl(s) :: Los iones se juntan: se suelta la energía reticular | flecha 17 41 17 48 azul & linea 6 48 34 48 tinta & t 17 52.5 −411 :: La suma de todo es la entalpía de formación (kJ/mol)
- La **energía reticular** $U$ se libera cuando los iones gaseosos se juntan para formar el cristal. ^3
- No se mide directamente: se calcula con un ciclo que lleva al mismo sitio por dos caminos. ^4
- Es mayor con iones **pequeños y muy cargados**: el $\mathrm{MgO}$ funde a mucha más temperatura que el $\mathrm{NaCl}$. ^4
= Ciclo de Born-Haber: $\Delta H_f=\Delta H_{sub}+EI+\frac12\Delta H_{dis}+AE+U$
pre: ¿Cuál necesita más temperatura para fundir: $\mathrm{NaCl}$ o $\mathrm{MgO}$? | El $\mathrm{MgO}$ => Sus iones tienen carga 2 y se atraen más. | El $\mathrm{NaCl}$ => Sus iones solo tienen carga 1. | Funden igual => La carga de los iones cambia mucho la red.
## Conductores, semiconductores y aislantes
% dib 100 56 | caja a 18 38 20 14 k llena & caja b 18 24.5 20 13 papel vacía & t 18 51 metal :: Las bandas se tocan: los electrones pasan sin esfuerzo | caja c 50 40 20 12 k llena & caja d 50 20 20 12 papel vacía & t 50 51 semiconductor & flecha 50 33 50 27 naranja :: Un salto pequeño: con un poco de energía, pasan | caja e 82 40 20 12 k llena & caja f 82 9 20 12 papel vacía & t 82 51 aislante & cota 82 33 82 16 gris :: Un salto demasiado grande
- En un sólido, los niveles de energía se juntan en **bandas**. ^0
- Para conducir, los electrones necesitan sitios vacíos a los que saltar. ^0
- En un semiconductor, como el silicio, basta calor o luz para que salten. ^1
- En un aislante el salto es demasiado grande. ^2
ej: Ordena por punto de fusión: $\mathrm{NaCl}$, $\mathrm{MgO}$, $\mathrm{I_2}$. || $\mathrm{I_2}<\mathrm{NaCl}<\mathrm{MgO}$. El yodo es molecular: solo hay que vencer fuerzas de London. Los otros dos son iónicos, y el $\mathrm{MgO}$ tiene iones con carga 2 y más pequeños, así que su energía reticular es mayor.
! Llamar «enlace» roto a lo que solo es una fuerza intermolecular.
> Pregunta casi fija: comparar puntos de fusión o ebullición y justificar por el tipo de fuerza.
nombra: Tres maneras de atraerse | 1 | London ; Dipolo-dipolo ; De hidrógeno
orden: De más débil a más fuerte (en moléculas parecidas) | Dispersión (London) > Dipolo-dipolo > Enlace de hidrógeno
escribe: ¿Por qué el agua hierve a $100\ ^\circ\text{C}$ y el $\text{H}_2\text{S}$ a unos $-60\ ^\circ\text{C}$? | Al hervir se rompen fuerzas entre moléculas, no enlaces ; El agua forma puentes de hidrógeno: H unido a O ; En el $\text{H}_2\text{S}$ hay dipolo-dipolo y London, más débiles ; El azufre no es bastante electronegativo ni pequeño para formar puentes
* ¿Qué sal tiene mayor energía reticular? | $\mathrm{MgO}$ => Iones pequeños y con carga 2. | $\mathrm{NaCl}$ => Carga 1 en los dos iones. | $\mathrm{KBr}$ => Carga 1 y además iones grandes.
* ¿Entre qué moléculas hay enlaces de hidrógeno? | entre las de $\mathrm{NH_3}$ => Tiene H unido a N. | entre las de $\mathrm{CH_4}$ => El carbono no basta. | entre las de $\mathrm{H_2S}$ => El azufre es demasiado grande.
* El $\mathrm{Br_2}$ es líquido y el $\mathrm{Cl_2}$, gas. ¿Por qué? | tiene más fuerzas de London => Es más grande, con más electrones. | tiene enlaces de hidrógeno => No tiene hidrógeno. | es una molécula polar => Son dos átomos iguales.
* ¿Qué tiene de especial un semiconductor como el silicio? | un salto pequeño entre bandas => Un poco de calor o luz basta. | ningún salto entre bandas => Es un metal. | un salto enorme entre bandas => Es un aislante.
? ¿Qué sustancias forman enlace de hidrógeno? :: Las que tienen H unido a F, O o N.
? ¿Qué hace mayor la energía reticular de una sal? :: Más carga y menos radio en los iones.
? ¿Entre qué moléculas actúan las fuerzas de London? :: Entre todas, y crecen con el número de electrones.
guia: Ordena los puntos de ebullición de $\mathrm{H_2O}$, $\mathrm{H_2S}$ y $\mathrm{H_2Se}$.
ver: dib 100 56 | bola a 18 24 7 rojo H₂O & bola b 48 24 9.5 ambar H₂S & bola c 80 24 12 naranja H₂Se :: Cuanto mayor, más electrones | t 18 42 enlace de hidrógeno | t 48 42 hierve a −60 °C & t 80 42 hierve a −41 °C & t 18 48 hierve a 100 °C ^0
paso: ¿Cuál de las tres tiene enlace de hidrógeno? | $\mathrm{H_2O}$ => El O es pequeño y muy electronegativo. | $\mathrm{H_2S}$ => El azufre no es bastante electronegativo. | $\mathrm{H_2Se}$ => Hace falta F, O o N.
paso: Entre $\mathrm{H_2S}$ y $\mathrm{H_2Se}$, ¿cuál hierve antes? | $\mathrm{H_2S}$ => Es menor: tiene menos electrones y fuerzas de London más débiles. | $\mathrm{H_2Se}$ => Tiene más electrones, así que más fuerza de London. | Las dos a la vez => Cambia el tamaño, y con él la fuerza.
fin: $\mathrm{H_2S}<\mathrm{H_2Se}<\mathrm{H_2O}$: el agua rompe la tendencia gracias al enlace de hidrógeno.

# termoquimica | El calor de una reacción | Energía y velocidad de las reacciones
idea: Romper cuesta y formar suelta. La diferencia es el calor que notas.
## Calor y trabajo
% dib 100 56 | linea 32 4 32 46 tinta & linea 68 4 68 46 tinta & linea 32 46 68 46 tinta & caja p 50 30 35 4 gris & bola a 39 40 1.8 azul & bola b 47 37 1.8 azul & bola c 55 41 1.8 azul & bola d 62 37 1.8 azul :: Un gas encerrado por un émbolo | flecha 50 55 50 48 rojo & t 63 52.5 calor que entra :: Le das calor: el gas gana energía | mueve p 50 14 & mueve a 39 30 & mueve b 47 38 & mueve c 55 25 & mueve d 62 33 & flecha 76 30 76 14 verde trabajo :: El gas empuja el émbolo: hace trabajo y gasta parte
- La **energía interna** ($U$) es toda la energía que guardan las partículas. ^0
- El calor que entra la hace subir. ^1
- Si el gas se expande, hace trabajo y gasta parte de esa energía. ^2
- Lo que entra en el sistema es positivo; lo que sale, negativo. ^2
= Primer principio: $\Delta U=q+w$
## Reacción exotérmica
% perfil -90 60 | dh
- Los productos tienen menos energía que los reactivos. ^0
- La diferencia sale en forma de calor: $\Delta H<0$. Es lo que pasa en una combustión. ^1
## Reacción endotérmica
% perfil 40 90 | dh
- Los productos tienen más energía que los reactivos. ^0
- Hay que aportar calor: $\Delta H>0$. Así ocurre al descomponer la caliza en un horno. ^1
pre: Una bolsa de frío se enfría al romperla. ¿Qué signo tiene $\Delta H$? | Positivo => Toma calor de lo que la rodea. | Negativo => Se calentaría. | Cero => Está intercambiando calor.
## De dónde sale ese calor
% barras kJ | Romper los enlaces de $\mathrm{CH_4}+2\mathrm{O_2}$ 2648 ; *Formar los de $\mathrm{CO_2}+2\mathrm{H_2O}$ 3450
- **Romper** enlaces cuesta energía. ^0
- **Formar** enlaces la suelta. ^1
- En la combustión del metano se suelta más de lo que se gasta: $2648-3450=-802$ kJ. ^1
= Con energías de enlace: $\Delta H=\sum E(\text{rotos})-\sum E(\text{formados})$
! Restar los enlaces al revés: son rotos menos formados.
> Calcular la entalpía con energías de enlace, dibujando antes las moléculas.
nombra: El perfil de una reacción | 3 | energía ; reactivos ; productos
clasifica: ¿Suelta o absorbe calor? | Exotérmica: quemar gas, neutralizar un ácido ; Endotérmica: descomponer la caliza, evaporar agua
escribe: Explica qué es una reacción exotérmica y calcula la entalpía si se rompen enlaces por 1400 kJ y se forman por 1850 kJ. | Exotérmica: desprende calor y $\Delta H<0$ ; Romper enlaces cuesta energía y formarlos la da ; $\Delta H=1400-1850=-450$ kJ ; En el diagrama, los productos quedan más bajos que los reactivos
* ¿Qué signo tiene $\Delta H$ en una combustión? | Negativo => Se desprende calor: es exotérmica. | Positivo => Sería endotérmica: habría que aportar calor. | Cero => Solo si no hubiera intercambio de calor.
ver: perfil -90 60 | dh ^0
num: Un gas recibe 300 J de calor y hace un trabajo de 100 J. ¿Cuánto varía su energía interna, en julios? | 200 | J => $300-100$.
num: Se rompen enlaces por 700 kJ y se forman por 900 kJ. ¿Cuánto vale $\Delta H$, en kJ? | -200 | kJ => $700-900$: es exotérmica.
* En un diagrama, los productos están por encima de los reactivos. ¿Cómo es la reacción? | endotérmica => Absorbe calor. | exotérmica => Estarían por debajo. | instantánea => El diagrama no dice eso.
? ¿Cómo se calcula $\Delta H$ con energías de enlace? :: Enlaces rotos menos enlaces formados.
? ¿Qué es una reacción endotérmica? :: La que absorbe calor: sus productos tienen más energía que los reactivos.
? ¿Qué dice el primer principio de la termodinámica? :: Que la energía interna cambia lo que entra de calor y de trabajo: $\Delta U=q+w$.

# hess | La ley de Hess y las entalpías de formación | Energía y velocidad de las reacciones
idea: Da igual el camino: la altura ganada es la misma. Por eso se pueden sumar reacciones.
## Ley de Hess: da igual el camino
% dib 100 56 | linea 14 7 86 7 tinta & t 50 3 C + O₂ & linea 14 49 86 49 tinta & t 50 53 CO₂ & flecha 22 8 22 48 rojo & t 33 28 −393,5 kJ :: Camino directo | linea 52 19 86 19 tinta & t 60 15.5 CO + ½ O₂ & flecha 76 8 76 18 azul & t 87 13 −110,5 :: Otro camino: primero a CO | flecha 76 20 76 48 azul & t 87 34 −283,0 :: Y después a CO₂ | T 58 34 suman lo mismo :: $-110{,}5-283{,}0=-393{,}5$
- La entalpía solo depende del principio y del final. ^0
- Puedes ir por un camino con etapas. ^1
- La suma de las etapas da lo mismo que el camino directo. ^3
- Por eso puedes sumar reacciones, darles la vuelta (cambia el signo) o multiplicarlas. ^3
## Con entalpías de formación
% dib 100 56 | linea 8 8 92 8 tinta & t 28 4.5 elementos: 0 kJ :: Los elementos en su forma más estable valen cero | linea 8 15 44 15 tinta & t 24 19 CH₄ + 2 O₂: −74,8 :: Los reactivos están a −74,8 | linea 50 49 92 49 tinta & t 72 53 CO₂ + 2 H₂O: −965,1 :: Los productos están a −965,1 | punt 44 15 72 15 gris & flecha 68 16 68 48 rojo & t 82 32 −890,3 kJ :: Productos menos reactivos
- La **entalpía de formación** es el calor al formar 1 mol de compuesto a partir de sus elementos en su estado más estable. ^1
- La de un elemento en ese estado es **cero** por definición. ^0
- $\Delta H$ es la distancia entre productos y reactivos. ^3
= Entalpía de reacción: $\Delta H=\sum n\,\Delta H_f(\text{productos})-\sum n\,\Delta H_f(\text{reactivos})$
! Olvidar los coeficientes: cada entalpía de formación se multiplica por los moles.
pre: ¿Qué reacción define la entalpía de formación del agua? | $\mathrm{H_2}+\tfrac12\mathrm{O_2}\to \mathrm{H_2O}$ => Un mol, a partir de sus elementos. | $2\mathrm{H_2}+\mathrm{O_2}\to 2\mathrm{H_2O}$ => Forma dos moles, no uno. | $\mathrm{H^+}+\mathrm{OH^-}\to \mathrm{H_2O}$ => No parte de los elementos.
> Problema típico: Hess o entalpías de formación, y cuestión de espontaneidad según la temperatura.
escribe: Halla la entalpía de combustión del metano con $\Delta H_f$: $\text{CH}_4$, $-75$; $\text{CO}_2$, $-394$; $\text{H}_2\text{O(l)}$, $-286$ kJ/mol. | Ajustas $\text{CH}_4+2\text{O}_2\to\text{CO}_2+2\text{H}_2\text{O}$ ; Productos menos reactivos, con sus coeficientes; el $\text{O}_2$ vale 0 ; $\Delta H=-394+2(-286)-(-75)=-891$ kJ/mol ; El signo menos indica que desprende calor
* Das la vuelta a una reacción con $\Delta H=-50$ kJ. ¿Cuánto vale ahora? | +50 kJ => Cambia el signo. | −50 kJ => El sentido cuenta. | 0 kJ => Solo se anularía al sumar las dos.
* Multiplicas por 2 una reacción con $\Delta H=-100$ kJ. ¿Cuánto vale ahora? | −200 kJ => El doble de moles, el doble de calor. | −100 kJ => Depende de la cantidad. | +200 kJ => El signo no cambia.
* ¿Cuál de estas sustancias tiene entalpía de formación cero? | $\mathrm{O_2}$ gas => Es un elemento en su estado más estable. | $\mathrm{CO_2}$ gas => Es un compuesto. | $\mathrm{O_3}$ gas => El oxígeno estable es el $\mathrm{O_2}$.
num: $A\rightarrow B$ vale −30 kJ y $B\rightarrow C$ vale −20 kJ. ¿Cuánto vale $A\rightarrow C$, en kJ? | -50 | kJ => Se suman las etapas.
? ¿Qué es la entalpía de formación? :: El calor al formar 1 mol de compuesto a partir de sus elementos en su estado más estable.
? ¿Qué dice la ley de Hess? :: Que la entalpía de una reacción es la misma se haga en una etapa o en varias.
? ¿Qué entalpía de formación tiene un elemento en su estado estándar? :: Cero, por definición.
guia: Calcula el calor de combustión del metano: $\mathrm{CH_4}+2\,\mathrm{O_2}\rightarrow \mathrm{CO_2}+2\,\mathrm{H_2O}(l)$. Entalpías de formación en kJ/mol: $\mathrm{CH_4}$ −74,8; $\mathrm{CO_2}$ −393,5; $\mathrm{H_2O}$ −285,8.
ver: dib 100 56 | linea 8 8 92 8 tinta & t 28 4.5 elementos: 0 kJ | t 74 12 O₂: 0 kJ | linea 50 49 92 49 tinta & t 72 53 productos: −965,1 | linea 8 15 44 15 tinta & t 24 19 reactivos: −74,8 & flecha 68 16 68 48 rojo & t 82 32 −890,3 kJ ^0
paso num: ¿Qué entalpía de formación tiene el $\mathrm{O_2}$? | 0 | kJ/mol => Es un elemento en su forma más estable.
paso num: ¿Cuánto suman los productos? | -965,1 | kJ => $-393{,}5+2\cdot(-285{,}8)$: hay 2 moles de agua.
paso num: ¿Cuánto vale $\Delta H$? | -890,3 | kJ => $-965{,}1-(-74{,}8)$: restar un negativo es sumar.
fin: Se liberan 890,3 kJ por cada mol de metano.

# espontaneidad | ¿Ocurrirá sola? | Energía y velocidad de las reacciones
idea: Soltar calor ayuda y desordenar también. Cuando no se ponen de acuerdo, decide la temperatura.
## Entropía: la medida del desorden
% dib 100 56 | caja s 18 28 26 36 papel & bola a 11 30 2.6 azul & bola b 18 30 2.6 azul & bola c 25 30 2.6 azul & bola d 11 38 2.6 azul & bola e 18 38 2.6 azul & bola f 25 38 2.6 azul & t 18 51 sólido :: Ordenado: poca entropía | caja l 50 28 26 36 papel & bola g 41 34 2.6 cian & bola h 49 31 2.6 cian & bola i 58 35 2.6 cian & bola j 43 41 2.6 cian & bola k2 51 39 2.6 cian & bola m 59 42 2.6 cian & t 50 51 líquido & vibra g 1.5 1 & vibra i 1 1.5 & vibra j 1.2 1 & vibra m 1 1.4 :: Más desorden | caja v 82 28 26 36 papel & bola n 74 18 2.6 naranja & bola o 88 17 2.6 naranja & bola p 80 26 2.6 naranja & bola q 90 32 2.6 naranja & bola r 73 37 2.6 naranja & bola u 84 42 2.6 naranja & t 82 51 gas & vibra n 2 4 & vibra o 4 2 & vibra p 5 3 & vibra q 2 5 & vibra r 2 4 & vibra u 5 2 :: Máximo desorden
- La **entropía** ($S$) mide el desorden. ^0
- Aumenta al pasar de sólido a líquido. ^1
- Y mucho más al pasar a gas, o si la reacción produce más moles de gas. ^2
## ¿Ocurrirá sola?
% formula \p1{\Delta G}=\p2{\Delta H}-\p3{T}\,\p4{\Delta S} | si sale negativo, ocurre sola ; el calor: ayuda si se suelta ; temperatura, en kelvin ; el desorden: ayuda si aumenta
- La **energía de Gibbs** junta las dos cosas. ^0
- Soltar calor ayuda. ^1
- Aumentar el desorden también, y pesa más cuanto más caliente está. ^3
- **Espontánea** quiere decir que puede ocurrir sin aportar energía de forma continua, no que sea rápida. ^3
= Energía de Gibbs: $\Delta G=\Delta H-T\Delta S$
pre: El diamante se convierte en grafito de forma espontánea. ¿Por qué no se te estropea el anillo? | Porque es lentísimo => Espontáneo no quiere decir rápido. | Porque necesita aire => El cambio no gasta oxígeno. | Porque la gema es pequeña => El tamaño no lo impide.
## Los cuatro casos
% dib 100 56 | linea 50 3 50 49 tinta & linea 6 26 94 26 tinta & t 12 23 $\Delta H<0$ & t 88 23 $\Delta H>0$ & t 58.5 5 $\Delta S>0$ & t 58.5 47.5 $\Delta S<0$ & poli verde 14,8 40,8 40,19 14,19 & +t 27 13.5 siempre :: Suelta calor y gana desorden: todo a favor | poli rojo 62,31 88,31 88,42 62,42 & +t 75 36.5 nunca :: Pide calor y se ordena: todo en contra | poli azul 14,31 40,31 40,42 14,42 & +t 27 36.5 en frío & ico f 8 45 4 azul snowflake :: El calor ayuda; el orden estorba, y más al calentar | poli naranja 66,8 92,8 92,19 66,19 & +t 79 13.5 en caliente & ico g 95 6 4 naranja flame :: Hay que calentar para que gane el desorden
- Si los dos ayudan, ocurre a cualquier temperatura. ^0
- Si ninguno ayuda, a ninguna. ^1
- Si se contradicen, decide la temperatura. Con $\Delta H$ y $\Delta S$ negativos, solo en frío. ^2
- Con los dos positivos, solo en caliente. El límite está donde $\Delta G=0$, en $T=\dfrac{\Delta H}{\Delta S}$. ^3
ej: Calcula $\Delta H$ de $\mathrm{H_2}+\mathrm{Cl_2}\rightarrow2\,\mathrm{HCl}$ con las energías de enlace (kJ/mol): H−H 436, Cl−Cl 243, H−Cl 432. || Se rompen $436+243=679$ kJ y se forman $2\cdot432=864$ kJ. $\Delta H=679-864=-185$ kJ: exotérmica.
! Mezclar kJ (entalpía) con J/K (entropía).
> Decir a qué temperaturas es espontánea una reacción a partir de los signos.
clasifica: ¿Qué pasa con la entropía? | Aumenta: evaporar agua, disolver sal, sublimar yodo ; Disminuye: congelar agua, condensar vapor, $\mathrm{N_2}+3\mathrm{H_2}\rightarrow2\mathrm{NH_3}$
escribe: Una reacción tiene $\Delta H>0$ y $\Delta S>0$. ¿Cuándo es espontánea? | Es espontánea si $\Delta G<0$, con $\Delta G=\Delta H-T\Delta S$ ; $\Delta H$ va en contra y $T\Delta S$, a favor ; Solo lo es a temperatura alta: $T>\frac{\Delta H}{\Delta S}$ ; Espontánea no quiere decir rápida
num: Para $\mathrm{N_2}+3\mathrm{H_2}\rightarrow2\mathrm{NH_3}$, $\Delta H=-92{,}2$ kJ y $\Delta S=-198{,}7$ J/K. ¿Hasta qué temperatura es espontánea? | 464 | K => $T=\dfrac{92\,200}{198{,}7}$, con las dos en julios.
ver: graf 0 800 -100 80 | f -92.2+0.1987*x :: $\Delta G$ sube con la temperatura | p 464 aquí $\Delta G=0$ ^0
* ¿Qué significa que una reacción sea espontánea? | Que puede ocurrir sin aporte continuo de energía => No dice nada de la velocidad. | Que ocurre en muy poco tiempo una vez empieza => El diamante pasa a grafito de forma espontánea, pero en miles de millones de años. | Que siempre desprende calor => Las hay endotérmicas, como disolver algunas sales.
* ¿Cuándo es espontánea una reacción con $\Delta H>0$ y $\Delta S>0$? | A temperatura alta => El término $T\Delta S$ crece hasta superar a $\Delta H$. | A temperatura baja => Entonces gana $\Delta H$, que está en contra. | A cualquier temperatura => Haría falta que los dos ayudaran.
* ¿Dónde hay más desorden? | en el vapor de agua => Las moléculas van sueltas. | en el agua líquida => Está entre las otras dos. | en el hielo => Están ordenadas en una red.
? ¿Cuándo aumenta la entropía? :: Al pasar de sólido a líquido o a gas, al aumentar los moles de gas y, casi siempre, al disolver un sólido.
? ¿Qué signo de $\Delta G$ indica que una reacción es espontánea? :: Negativo.
? ¿A qué temperatura está en equilibrio una reacción? :: A la que hace $\Delta G=0$: $T=\Delta H/\Delta S$.

# cinetica | Choques, barrera y catalizadores | Energía y velocidad de las reacciones
idea: No basta con encontrarse: hay que chocar con ganas. Un catalizador rebaja la cuesta.
## Reaccionar es chocar
% gas 10 1 :: Pocas partículas y lentas: pocos choques fuertes | 10 2,2 :: Más temperatura: van más rápido y chocan con más fuerza | 24 1 :: Más concentración: hay más con quien chocar
- Para que dos moléculas reaccionen tienen que chocar. ^0
- No vale cualquier choque: hace falta **energía suficiente** y buena **orientación**. Los que se marcan en rojo son los fuertes. ^0
- Con más temperatura, más choques fuertes. ^1
- Con más concentración, más choques. ^2
## La barrera
% perfil -60 80 | ea
- Entre reactivos y productos hay una cuesta. ^0
- Arriba está el **complejo activado**: los enlaces viejos a medio romper y los nuevos a medio formar. ^0
- La altura desde los reactivos es la **energía de activación** ($E_a$). ^1
- Cuanto más alta, menos moléculas la superan y más lenta es la reacción. ^1
## Por qué calentar acelera tanto
% graf 0 12 0 0.45 | f x*exp(-x) & vert 4 $E_a$ :: En frío: cuántas moléculas hay con cada energía | area 4 12 las que pueden :: Solo reaccionan las que superan $E_a$ | f x*exp(-x/2)/4 & area 4 12 :: En caliente hay muchas más por encima de la barrera
- No todas las moléculas tienen la misma energía. ^0
- Solo reaccionan las que llegan a $E_a$. ^1
- Al calentar, la curva se desplaza y muchas más superan la barrera. ^2
= Ecuación de Arrhenius: $k=A\,e^{-E_a/RT}$
pre: La leche se agria antes fuera de la nevera. ¿Qué cambia con el calor? | Cuántas moléculas superan la barrera => Muchas más llegan a $E_a$. | Lo alta que es la barrera => Eso lo cambia un catalizador. | El calor que da la reacción => El balance es casi el mismo.
## Qué hace un catalizador
% perfil -90 60 | ea | dh | cat
- Un catalizador ofrece otro camino con una barrera más baja. ^3
- La salida y la llegada son las mismas: **no cambia** $\Delta H$ ni el equilibrio. ^3
- Baja igual la barrera de ida que la de vuelta. ^3
- Al final se recupera: no se gasta. ^3
@ choques
! Decir que un catalizador desplaza el equilibrio: solo hace que se llegue antes.
> Dibujar el diagrama de energía con y sin catalizador y señalar $E_a$ y $\Delta H$.
clasifica: Un catalizador… | Cambia: la velocidad, la energía de activación, el mecanismo ; No cambia: la entalpía, la constante de equilibrio, la espontaneidad
escribe: Explica con la teoría de las colisiones por qué una reacción va más deprisa al calentar o con un catalizador. | Las moléculas tienen que chocar con energía suficiente y buena orientación ; Al calentar, más moléculas superan la energía de activación ; El catalizador abre un camino con una barrera más baja ; No cambia $\Delta H$ ni el equilibrio
* ¿Qué le pasa a la reacción si añades un catalizador? | Baja su energía de activación => Va por otro camino, con menos barrera. | Baja su entalpía de reacción => Los reactivos y los productos son los mismos. | Sube su constante de equilibrio => Se llega al mismo equilibrio, pero antes.
ver: perfil -90 60 | ea | cat ^1
* ¿Por qué un sólido en polvo reacciona más deprisa que en un trozo? | Porque tiene más superficie de contacto => Más partículas quedan expuestas a los choques. | Porque tiene más masa disponible => La masa es la misma. | Porque tiene menor energía de activación => La barrera no cambia por triturarlo.
* ¿Por qué se guarda la comida en la nevera? | hay menos choques eficaces => Las reacciones van más lentas. | baja la energía de activación => La barrera es la misma. | desaparecen los reactivos => Siguen ahí.
num: $E_a$ de ida es 60 kJ y $\Delta H$, −40 kJ. ¿Cuánto vale la energía de activación de la vuelta, en kJ? | 100 | kJ => $60+40$.
? ¿Qué es la energía de activación? :: La energía mínima que necesitan los reactivos para formar el complejo activado.
? ¿Qué le pasa a la energía de activación de la reacción inversa si añades un catalizador? :: Baja lo mismo que la directa.
? ¿Qué dos condiciones debe cumplir un choque para que haya reacción? :: Energía suficiente y buena orientación.
? ¿Qué es el complejo activado? :: El estado de máxima energía, con los enlaces viejos a medio romper y los nuevos a medio formar.

# ecuacion-velocidad | La ecuación de velocidad | Energía y velocidad de las reacciones
idea: Dobla un reactivo y mira qué pasa. El laboratorio decide los órdenes, no los coeficientes.
## Medir la velocidad
% graf -0.4 10 -0.12 1.25 | f exp(-x/2.5) :: La concentración de un reactivo baja con el tiempo | tan 0.6 al principio, deprisa :: Mucha pendiente: mucha velocidad | tan 6 al final, despacio :: Queda poco reactivo: hay menos choques
- La velocidad es cuánto cambia la concentración en cada segundo. ^0
- Es la pendiente de la curva, sin el signo. ^1
- Al gastarse el reactivo, la reacción se frena. ^2
## Los órdenes salen del laboratorio
% tabla Ensayo ; [A] ; [B] ; Velocidad / 1 ; 0,1 ; 0,1 ; 0,002 / 2 ; 0,2 ; 0,1 ; 0,008 / 3 ; 0,1 ; 0,2 ; 0,002 | fila 2 Del 1 al 2 solo se dobla A, y la velocidad se multiplica por 4: orden 2 | fila 3 Del 1 al 3 solo se dobla B, y la velocidad no cambia: orden 0
- Compara dos ensayos en los que **solo cambie un reactivo**. ^0
- Si al doblar A la velocidad se multiplica por $4=2^2$, el orden en A es 2. ^0
- Si al doblar B no cambia nada, el orden en B es 0. ^1
- Los órdenes **no** son los coeficientes de la reacción. ^1
## La ecuación de velocidad
% formula v=\p1{k}\,[A]^{\p2{\alpha}}\,[B]^{\p3{\beta}} | constante: depende de la temperatura ; orden en A ; orden en B
- $k$ solo cambia con la temperatura o con un catalizador. ^0
- El orden total es la suma: $\alpha+\beta$. ^2
= Ecuación de velocidad: $v=k[A]^\alpha[B]^\beta$
= Unidades de k: $\text{mol}^{1-n}\,\text{L}^{n-1}\,\text{s}^{-1}$, siendo $n$ el orden total
pre: Echas más reactivo a una reacción. ¿Qué le pasa a $k$? | Se queda igual => Cambia la velocidad, no la constante. | Aumenta => Haría falta calentar o un catalizador. | Disminuye => La cantidad de reactivo no la toca.
## La etapa lenta manda
% dib 100 56 | linea 8 4 8 52 gris & linea 8 52 96 52 gris & curva k 10,36 20,36 30,12 40,30 46,32 56,24 66,42 78,44 92,44 & t 15 31 A + B & t 85 39 productos :: Dos etapas: dos barreras | flecha 30 36 30 13 naranja lenta & punt 18 36 34 36 gris :: La primera es la más alta: por ahí se atasca | flecha 56 32 56 25 verde rápida :: La segunda pasa enseguida
- Muchas reacciones van por etapas: es el **mecanismo**. ^0
- La etapa con más barrera es la más lenta. ^1
- Como en un atasco, es la que marca la velocidad de todo. ^2
ej: Al duplicar [A], la velocidad se multiplica por 4; al duplicar [B], no cambia. ¿Cuál es la ecuación de velocidad? || Orden 2 en A y 0 en B: $v=k[A]^2$. Unidades de $k$: L·mol⁻¹·s⁻¹.
! Sacar los órdenes de los coeficientes estequiométricos.
> Tabla de experimentos con concentraciones y velocidades: divide dos filas en las que solo cambie un reactivo.
escribe: Al duplicar $[A]$ la velocidad se multiplica por 4, y al duplicar $[B]$ no cambia. Escribe la ecuación de velocidad y las unidades de $k$. | Orden 2 en A y orden 0 en B ; $v=k[A]^2$ ; Orden total 2: $k$ en $\text{L}\cdot\text{mol}^{-1}\cdot\text{s}^{-1}$ ; Los órdenes salen de los experimentos, no de los coeficientes
* ¿Qué etapa marca la velocidad en un mecanismo con varias? | La más lenta => Como en un atasco: manda el carril cortado. | La primera => Solo si además es la más lenta. | La última => Solo si además es la más lenta.
num: En $v=k[A][B]^2$, ¿por cuánto se multiplica la velocidad si se dobla $[B]$? | 4 | => El exponente de B es 2: $2^2$.
* Triplicas $[A]$ y la velocidad se multiplica por 9. ¿Cuál es el orden en A? | 2 => $3^2=9$. | 3 => Se multiplicaría por 27. | 1 => Se multiplicaría por 3.
* En $v=k[A]^2[B]$, ¿cuál es el orden total? | 3 => $2+1$. | 2 => Es solo el de A. | 1 => Es solo el de B.
? ¿Cómo se determina el orden de una reacción? :: Con experimentos: se cambia la concentración de un solo reactivo y se mira cuánto cambia la velocidad.
? ¿De qué depende la constante de velocidad $k$? :: De la temperatura y de la energía de activación, no de las concentraciones.
? ¿Qué es la etapa limitante de un mecanismo? :: La más lenta: marca la velocidad de toda la reacción.
guia: En $A\rightarrow$ productos, con $[A]=0{,}1$ M la velocidad es $2\cdot10^{-3}$ mol/(L·s), y con $[A]=0{,}2$ M es $8\cdot10^{-3}$.
ver: tabla [A] ; Velocidad / 0,1 ; 0,002 / 0,2 ; 0,008 | fila 2 La concentración se dobla y la velocidad se multiplica por 4 | fila 1 Con esta fila se despeja $k$ | col 2 $v=0{,}2\,[A]^2$ ^0
paso num: ¿Cuál es el orden de la reacción? | 2 | => Al doblar la concentración, la velocidad se multiplica por $4=2^2$.
paso num: ¿Cuánto vale la constante $k$? | 0,2 | => $k=\dfrac{2\cdot10^{-3}}{0{,}1^2}$, despejada de $v=k[A]^2$.
paso: ¿Qué unidades tiene $k$? | L·mol⁻¹·s⁻¹ => Las que hacen que $v$ salga en mol/(L·s). | s⁻¹ => Son las de una reacción de orden 1. | mol·L⁻¹·s⁻¹ => Son las de la velocidad, y las de $k$ si el orden es 0.
fin: $v=0{,}2\,[A]^2$.

# equilibrio | Cuando van y vuelven a la vez | Equilibrio químico
idea: Parece parado, pero nadie ha dejado de moverse. Una constante dice en qué punto se queda.
## Va y vuelve
% equil A ; B | 20 0 :: Al principio solo hay A | 8 12 :: Ya no cambian las cantidades, pero siguen reaccionando
@ chatelier
- Al principio solo hay reactivo, y se va transformando. ^0
- En cuanto hay producto, algunas moléculas hacen el camino de vuelta. ^1
- Llega un momento en que van y vuelven **a la misma velocidad**: las cantidades se quedan fijas. ^1
- Es un equilibrio **dinámico**: mira cómo algunas bolas siguen cambiando de color. ^1
## La constante de equilibrio
% formula K_c=\frac{\p1{[C]^{c}\,[D]^{d}}}{\p2{[A]^{a}\,[B]^{b}}} | productos arriba, cada uno elevado a su coeficiente ; reactivos abajo, igual
- Para $aA+bB\rightleftharpoons cC+dD$, este cociente vale siempre lo mismo a cada temperatura. ^0
- Si $K_c$ es grande, en el equilibrio hay sobre todo productos; si es pequeña, reactivos. ^1
- Los sólidos y los líquidos puros **no aparecen**. ^1
= Constante de concentraciones: $K_c=\dfrac{[C]^c[D]^d}{[A]^a[B]^b}$
## ¿Hacia dónde irá?
% dib 100 56 | linea 10 30 90 30 tinta & linea 50 22 50 38 rojo & t 50 43 $K$ & t 16 37 solo reactivos & t 84 37 solo productos & bola q 26 30 4.5 azul $Q$ :: $Q<K$: faltan productos | mueve q 45 30 & flecha 27 18 43 18 azul :: Avanza hacia los productos | ! linea 10 30 90 30 tinta & linea 50 22 50 38 rojo & t 50 43 $K$ & t 16 37 solo reactivos & t 84 37 solo productos & bola q 74 30 4.5 naranja $Q$ :: $Q>K$: sobran productos | mueve q 55 30 & flecha 73 18 57 18 naranja :: Vuelve hacia los reactivos
- $Q$ se calcula igual que $K$, pero con las cantidades que haya **en ese momento**. ^0
- Si $Q<K$, la reacción avanza hacia los productos. ^1
- Si $Q>K$, retrocede hacia los reactivos. ^3
- Si $Q=K$, ya está en equilibrio. ^3
pre: Una mezcla tiene $Q=0{,}2$ y $K=5$. ¿Hacia dónde va? | Hacia los productos => $Q<K$: faltan productos. | Hacia los reactivos => Eso sería con $Q>K$. | Hacia ningún lado => Solo está en equilibrio si $Q=K$.
## La tabla que resuelve el problema
% tabla mol/L ; $\mathrm{N_2O_4}$ ; $2\,\mathrm{NO_2}$ / Inicio ; 0,10 ; 0 / Cambio ; −0,02 ; +0,04 / Equilibrio ; 0,08 ; 0,04 | fila 1 Lo que metes | fila 2 Se disocia el 20 %. Por cada $\mathrm{N_2O_4}$ salen dos $\mathrm{NO_2}$ | fila 3 Suma las dos filas y sustituye en $K_c$
- Escribe la reacción ajustada y lo que hay al principio. ^0
- El cambio respeta los coeficientes: si uno pierde $x$, el otro gana $2x$. ^1
- Suma y sustituye: $K_c=\dfrac{0{,}04^2}{0{,}08}=0{,}02$. ^2
- Si el volumen no es 1 L, divide los moles entre el volumen antes de sustituir. ^2
= Grado de disociación: $\alpha=\dfrac{\text{moles disociados}}{\text{moles iniciales}}$
## Con presiones
% formula K_p=\p1{K_c}\,(\p2{R\,T})^{\p3{\Delta n}} | la de concentraciones ; $R=0{,}082$ y $T$ en kelvin ; moles de gas de productos menos los de reactivos
- En gases se puede usar la presión de cada uno en lugar de su concentración. ^0
- Si no cambia el número de moles de gas, $\Delta n=0$ y las dos constantes coinciden. ^2
= Relación entre constantes: $K_p=K_c(RT)^{\Delta n}$
! Poner moles en lugar de concentraciones en $K_c$.
> Tabla de moles iniciales, cambio y equilibrio para sacar $K_c$ y $K_p$.
escribe: En 1 L pones 1 mol de A y ocurre $A\rightleftharpoons2B$. En el equilibrio queda 0,6 mol de A. Halla $K_c$. | Se gastan 0,4 mol de A ; Se forman $2\cdot0{,}4=0{,}8$ mol de B ; $K_c=\frac{[B]^2}{[A]}=\frac{0{,}64}{0{,}6}=1{,}07$ ; La tabla lleva inicial, cambio y equilibrio
* ¿Qué ocurre cuando $Q>K$? | La reacción va hacia los reactivos => Sobran productos. | La reacción va hacia los productos => Eso ocurre con $Q<K$. | La reacción está en equilibrio => Entonces $Q=K$.
* ¿Qué ocurre en una reacción en equilibrio? | Los dos sentidos van a la misma velocidad => Por eso las cantidades no cambian. | Los dos sentidos se han detenido => Es un equilibrio dinámico: siguen reaccionando. | Hay la misma cantidad de todo => Las cantidades dependen de $K$.
ver: equil A ; B | 20 0 | 8 12 :: Las cantidades ya no cambian ^0
* $K_c$ vale $10^{8}$. ¿Qué hay sobre todo en el equilibrio? | productos => La constante es enorme. | reactivos => Sería muy pequeña. | mitad y mitad => Rondaría el 1.
* En $\mathrm{CaCO_3}(s)\rightleftharpoons \mathrm{CaO}(s)+\mathrm{CO_2}(g)$, ¿qué entra en $K_c$? | solo el $\mathrm{CO_2}$ => Los sólidos no aparecen. | las tres sustancias => Dos son sólidos puros. | solo los dos sólidos => Es justo al revés.
? ¿Cuándo coinciden $K_c$ y $K_p$? :: Cuando no cambia el número de moles de gas ($\Delta n=0$).
? ¿Qué sustancias no aparecen en la constante de equilibrio? :: Los sólidos y los líquidos puros.
? ¿Qué es el cociente de reacción $Q$? :: Se calcula como $K$, pero con las cantidades de ese momento: dice hacia dónde irá.
guia: En 1 L se ponen 0,10 mol de $\mathrm{N_2O_4}$, y se disocia el 20 % según $\mathrm{N_2O_4}\rightleftharpoons2\,\mathrm{NO_2}$.
ver: tabla mol/L ; $\mathrm{N_2O_4}$ ; $2\,\mathrm{NO_2}$ / Inicio ; 0,10 ; 0 / Cambio ; $-x$ ; $+2x$ / Equilibrio ; $0{,}10-x$ ; $2x$ | fila 1 Lo que metes | fila 2 $x=0{,}02$ | fila 3 0,08 y 0,04 mol/L ^0
paso num: ¿Cuántos moles de $\mathrm{N_2O_4}$ se disocian? | 0,02 | mol => El 20 % de 0,10.
paso num: ¿Qué concentración de $\mathrm{NO_2}$ hay en el equilibrio? | 0,04 | mol/L => Se forman 2 por cada uno que se disocia.
paso num: ¿Cuánto vale $K_c$? | 0,02 | => $\dfrac{0{,}04^2}{0{,}08}$: el coeficiente va como exponente.
fin: $K_c=0{,}02$ a esa temperatura.

# le-chatelier | Le Châtelier: llevar la contraria | Equilibrio químico
idea: Empujas y el sistema empuja al revés. Añadir, apretar y calentar.
## Le Châtelier: añadir una sustancia
% equil A ; B | 8 12 :: En equilibrio | 16 12 > 11 17 :: Añades A: parte se transforma en B hasta un equilibrio nuevo
- Si cambias algo, el equilibrio se mueve para **contrarrestarlo**. ^0
- Añades reactivo: se gasta parte de lo añadido y aparece más producto. ^1
- La constante **no cambia**: $\dfrac{12}{8}$ y $\dfrac{17}{11}$ valen casi lo mismo. ^1
## Le Châtelier: apretar
% dib 100 56 | caja v 50 30 60 40 papel & caja p 50 9 60 3 gris & bola a 30 22 3 naranja & bola b 38 40 3 naranja & bola c 54 24 3 naranja & bola d 62 42 3 naranja & bola e 46 32 4.4 azul & bola f 72 26 4.4 azul :: $\mathrm{N_2O_4}$ en azul y $\mathrm{NO_2}$ en naranja: 6 moléculas | mueve p 50 26 & mueve a 30 34 & mueve b 35 43 & mueve c 56 34 & mueve d 60 43 & mueve e 45 38 & mueve f 72 38 :: Reduces el volumen: aumenta la presión | mueve a 32 38.5 & mueve b 32 38.5 & crece a 4.4 & crece b 4.4 & tinte a azul & tinte b azul :: Dos naranjas se unen en una azul: quedan 5 moléculas
- Si aumentas la presión, el sistema busca **ocupar menos**. ^1
- Va hacia el lado con **menos moles de gas**: aquí, hacia el $\mathrm{N_2O_4}$. ^2
- Si hay los mismos moles de gas a los dos lados, la presión no lo mueve. ^2
## Le Châtelier: calentar
% equil A ; B | 6 14 :: A ⇌ B + calor: exotérmica hacia la derecha | 6 14 > 12 8 :: Subes la temperatura: vuelve hacia A, que es el sentido que absorbe calor
- Trata el calor como si fuera una sustancia más. ^0
- Al calentar, el equilibrio va en el sentido **endotérmico**, el que gasta ese calor. ^1
- La temperatura es lo único que **cambia el valor de $K$**. ^1
pre: Una reacción desprende calor y la calientas. ¿Hacia dónde se mueve? | Hacia los reactivos => El sentido que gasta calor es el de vuelta. | Hacia los productos => Soltaría aún más calor. | Hacia ningún lado => La temperatura cambia hasta el valor de $K$.
## Resumen de cambios
% tabla Cambio ; Se mueve hacia ; ¿Cambia $K$? / Añadir reactivo ; Productos ; No / Aumentar presión ; Menos moles de gas ; No / Subir temperatura ; El lado endotérmico ; Sí / Catalizador ; Ninguno ; No / Gas inerte, mismo volumen ; Ninguno ; No | fila 3 El único que cambia la constante | fila 4 Solo hace que se llegue antes
- Antes de contestar, pregúntate qué intentará compensar el sistema. ^0
- Un catalizador no desplaza nada: acelera igual la ida y la vuelta. ^1
ej: En un recipiente de 1 L se introduce 1 mol de N₂O₄ y se disocia el 20 % en NO₂. Calcula $K_c$. || N₂O₄ ⇌ 2 NO₂. En equilibrio: 0,8 M y 0,4 M. $K_c=\dfrac{0{,}4^2}{0{,}8}=0{,}2$
! Decir que al añadir reactivo cambia la constante.
> Cálculo de $K_c$ y $K_p$ más un apartado de Le Châtelier razonado con temperatura y presión.
clasifica: $\mathrm{N_2}+3\mathrm{H_2}\rightleftharpoons2\mathrm{NH_3}$ + calor. ¿Hacia dónde va? | Hacia el amoniaco: añadir $\mathrm{N_2}$, aumentar la presión, retirar $\mathrm{NH_3}$ ; Hacia los reactivos: calentar, añadir $\mathrm{NH_3}$, aumentar el volumen
escribe: $\text{N}_2+3\text{H}_2\rightleftharpoons2\text{NH}_3$, con $\Delta H<0$. Explica cómo obtener más amoniaco. | Subir la presión: va hacia donde hay menos moles de gas, de 4 a 2 ; Bajar la temperatura, porque es exotérmica; pero así va más lenta ; Añadir reactivo o retirar amoniaco ; Un catalizador no cambia la cantidad, solo la rapidez
* En $\mathrm{N_2}+3\mathrm{H_2}\rightleftharpoons2\mathrm{NH_3}$, exotérmica, ¿qué condiciones dan más amoniaco? | Presión alta y temperatura baja => Hay menos moles de gas a la derecha, y el frío favorece el sentido que suelta calor. | Presión alta y temperatura alta => El calor empuja hacia los reactivos. | Presión baja y temperatura baja => Con poca presión va hacia donde hay más moles de gas.
* ¿Qué cambio modifica el valor de $K$? | Subir la temperatura => Es lo único que cambia la constante. | Añadir un reactivo => Mueve el equilibrio hasta que $Q$ vuelve a valer $K$. | Poner un catalizador => Acelera, pero el equilibrio es el mismo.
* En $\mathrm{H_2}+\mathrm{I_2}\rightleftharpoons2\mathrm{HI}$ aumentas la presión. ¿Qué ocurre? | nada => Hay los mismos moles de gas a cada lado. | va a productos => Harían falta menos moles allí. | va a reactivos => Harían falta menos moles allí.
* Vas retirando el producto según se forma. ¿Hacia dónde va el equilibrio? | hacia los productos => Repone lo que quitas. | hacia los reactivos => Ocurriría al añadir producto. | hacia ningún lado => Has cambiado una cantidad.
? En una reacción exotérmica, ¿qué pasa con $K$ al subir la temperatura? :: Disminuye, porque el equilibrio se desplaza hacia los reactivos.
? ¿Qué efecto tiene sobre un equilibrio añadir un gas inerte a volumen constante? :: Ninguno: no cambian las concentraciones ni las presiones parciales.
? ¿Qué dice el principio de Le Châtelier? :: Que si se altera un equilibrio, se desplaza en el sentido que contrarresta el cambio.
? ¿Hacia dónde va un equilibrio de gases si reduces el volumen? :: Hacia el lado con menos moles de gas.

# solubilidad | El tope de una sal | Equilibrio químico
idea: Echas sal y llega un momento en que se disuelve tanta como vuelve. Ese tope es una constante.
## Una sal que casi no se disuelve
% sal Ag+ Cl- | 0 :: Cloruro de plata recién echado al agua | 5 :: Algunos iones se sueltan, y el resto se queda en el fondo
- Echas cloruro de plata en agua. ^0
- Algunos iones pasan a la disolución. ^1
- Pronto se sueltan tantos como vuelven al sólido: es un equilibrio, y la disolución está **saturada**. ^1
- La **solubilidad** ($s$) son los moles que se disuelven por litro. ^1
## El tope: el producto de solubilidad
% formula K_{ps}=\p1{[Ag^+]}\,\p2{[Cl^-]} | plata disuelta ; cloruro disuelto
- Al multiplicar las concentraciones de los iones sale siempre lo mismo a cada temperatura. ^1
- El sólido no aparece en la constante. ^1
= Producto de solubilidad: $A_mB_n\rightleftharpoons mA^{n+}+nB^{m-},\quad K_{ps}=[A^{n+}]^m[B^{m-}]^n$
pre: En un vaso con sal sin disolver añades más sal. ¿Qué pasa con la concentración de los iones? | Se mantiene => Ya había llegado al tope. | Aumenta => La sal nueva se queda en el fondo. | Disminuye => No se ha quitado nada.
## De la solubilidad a la constante
% tabla Sal ; Iones que da ; $K_{ps}$ / $\mathrm{AgCl}$ ; $s$ y $s$ ; $s\cdot s=s^2$ / $\mathrm{PbI_2}$ ; $s$ y $2s$ ; $s\,(2s)^2=4s^3$ / $\mathrm{Al}(\mathrm{OH})_3$ ; $s$ y $3s$ ; $s\,(3s)^3=27s^4$ | fila 1 Un ion de cada | fila 2 Dos yoduros por cada plomo: $2s$, y al cuadrado | fila 3 Tres hidróxidos por cada aluminio
- Mira cuántos iones suelta cada unidad de sal. ^0
- Si suelta dos, su concentración es $2s$ y además va elevada al cuadrado. ^1
= Sal 1:1 (AgCl): $K_{ps}=s^2$
= Sal 1:2 (PbI₂): $K_{ps}=4s^3$
! Olvidar elevar a los coeficientes: en PbI₂, [I⁻] es $2s$ y va al cuadrado.
> Pasar de solubilidad a $K_{ps}$ y al revés, también en gramos por litro.
parejas: ¿Cómo se escribe $K_{ps}$? | $\mathrm{AgCl}$ = $s^2$ ; $\mathrm{CaF_2}$ = $4s^3$ ; $\mathrm{Al}(\mathrm{OH})_3$ = $27s^4$
escribe: Halla la solubilidad del $\text{AgCl}$ si $K_{ps}=1{,}8\cdot10^{-10}$. | $\text{AgCl}\rightleftharpoons\text{Ag}^++\text{Cl}^-$ ; $K_{ps}=[\text{Ag}^+][\text{Cl}^-]=s^2$ ; $s=1{,}3\cdot10^{-5}$ mol/L ; El sólido no aparece en la constante
num: Se disuelven $10^{-3}$ mol/L de una sal $AB_2$. ¿Cuántos milimoles de B hay en cada litro? | 2 | mmol => Cada unidad suelta dos iones B.
* ¿Qué se necesita para pasar de mol/L a g/L? | la masa molar => Se multiplica por ella. | la constante $K_{ps}$ => Relaciona concentraciones. | la temperatura => No interviene en ese paso.
* La solubilidad de una sal $AB$ es $s$. ¿Cuánto vale su $K_{ps}$? | $s^2$ => $s$ por $s$. | $2s$ => Se multiplican, no se suman. | $4s^3$ => Es para una sal 1:2.
* ¿Qué ocurre en una disolución saturada con sólido en el fondo? | entran y salen iones a la vez => Es un equilibrio dinámico. | el sólido deja de cambiar => Sigue intercambiando iones. | el sólido acaba por disolverse => Ya ha llegado al tope.
? ¿Se puede comparar la solubilidad de dos sales mirando solo $K_{ps}$? :: Solo si dan el mismo número de iones de cada clase.
? ¿Qué es la solubilidad de una sal? :: Los moles de sal que se disuelven como máximo en un litro.
? ¿Qué relación hay entre $K_{ps}$ y $s$ en el PbI₂? :: $K_{ps}=4s^3$, porque hay $s$ de plomo y $2s$ de yoduro.

# precipitacion | Precipitar y redisolver | Equilibrio químico
idea: Si te pasas del tope, aparece un sólido. Si quitas un ion, desaparece.
## ¿Precipita o no?
% sal Ag+ Cl- | 2 :: $Q<K_{ps}$: todavía caben más iones | 5 :: $Q=K_{ps}$: saturada | 9 :: $Q>K_{ps}$: hay más iones de los que caben | 5 :: Los que sobran caen al fondo: precipitado
- $Q$ es el mismo producto, con lo que haya en ese momento. ^0
- Si no llega al tope, se puede disolver más sal. ^0
- Si lo supera, aparece **precipitado** hasta volver al tope. ^3
## El ion común
% sal Ag+ Cl- | 5 :: En agua pura | 2 +7 :: Con cloruro añadido, se disuelve menos
- En agua pura se disuelve una cantidad. ^0
- Si añades $\mathrm{NaCl}$, ya hay mucho cloruro en el agua. ^1
- Para que el producto no pase del tope, tiene que haber menos plata: la sal se disuelve **menos**. ^1
- Cambia la solubilidad, no $K_{ps}$. ^1
## Al mezclar, el volumen es la suma
% dib 100 56 | caja a 20 34 22 24 cian & t 20 34 100 mL & t 20 50 Ag⁺ 0,02 M & caja b 48 34 22 24 cian & t 48 34 100 mL & t 48 50 Cl⁻ 0,02 M :: Dos disoluciones por separado | flecha 61 34 67 34 naranja & caja c 83 28 26 36 cian & t 83 24 200 mL & t 83 50 0,01 M de cada :: Al juntarlas, cada ion se reparte en el doble de volumen
- Antes de calcular $Q$, halla las concentraciones **después** de mezclar. ^0
- Mismo número de moles en el doble de volumen: la mitad de concentración. ^1
- Aquí $Q=0{,}01\cdot0{,}01=10^{-4}$, mucho mayor que $K_{ps}$: precipita. ^1
pre: Juntas 100 mL de una disolución 0,2 M con 100 mL de otra. ¿Qué concentración tiene ahora la primera sal? | 0,1 M => Los mismos moles en el doble de volumen. | 0,2 M => El volumen ha cambiado. | 0,4 M => Al diluir no puede subir.
## Cómo redisolver un precipitado
% dib 100 56 | poli #cfe6ff 20,20 64,20 64,46 20,46 & linea 20 12 20 46 tinta & linea 20 46 64 46 tinta & linea 64 46 64 12 tinta & s=poli #f4f1ea 21,38 63,38 63,45.4 21,45.4 & t 42 52 Mg(OH)₂ sólido & bola m 28 28 4 verde Mg & bola o1 42 26 3.4 azul OH & bola o2 55 30 3.4 azul OH :: Hay sólido en el fondo y unos pocos iones sueltos | bola h1 38 7 2.8 ambar H⁺ & bola h2 50 7 2.8 ambar H⁺ & t 22 7 un ácido & mueve h1 38 14 & mueve h2 50 14 :: Se añade un ácido | mueve h1 42 21 & mueve h2 55 25 & tinte o1 cian & tinte o2 cian & t 82 26 H⁺ + OH⁻ & t 82 32 dan agua :: Cada H⁺ se lleva un OH⁻ y forma agua | t 82 42 faltan OH⁻ :: Con menos OH⁻, el producto Q baja del tope | quita s & poli #f4f1ea 34,42.4 50,42.4 50,45.4 34,45.4 & bola m2 26 36 4 verde Mg & bola m3 57 38 4 verde Mg :: El equilibrio repone lo que falta: se disuelve más sólido
- Quita uno de los iones y el equilibrio repone lo que falta. ^2
- Con los hidróxidos basta añadir un ácido. ^4
ej: El $K_{ps}$ del AgCl es $1{,}8\cdot10^{-10}$. ¿Cuál es su solubilidad en agua? ¿Y en NaCl 0,1 M? || En agua: $s=\sqrt{1{,}8\cdot10^{-10}}=1{,}3\cdot10^{-5}$ M. En NaCl 0,1 M: $s\cdot0{,}1\approx1{,}8\cdot10^{-10}\Rightarrow s=1{,}8\cdot10^{-9}$ M.
! Usar las concentraciones de antes de mezclar: el volumen final es la suma.
> Mezclan dos disoluciones y preguntan si precipita: calcula las concentraciones nuevas, halla $Q$ y compara.
clasifica: ¿Qué hace con la solubilidad de $\mathrm{Mg}(\mathrm{OH})_2$? | La aumenta: añadir ácido, retirar magnesio ; La disminuye: añadir NaOH, añadir una sal de magnesio
escribe: Explica cómo saber si precipita una sal al mezclar dos disoluciones y qué hace el ion común. | Recalculas las concentraciones con el volumen total ; Comparas $Q$ con $K_{ps}$: si $Q>K_{ps}$, precipita ; Un ion que ya estaba desplaza el equilibrio hacia el sólido ; Por eso la sal se disuelve menos
* Mezclas dos disoluciones y sale $Q>K_{ps}$. ¿Qué pasa? | Aparece un precipitado => Hay más iones de los que caben disueltos. | Se disuelve más sal => Eso pasaría con $Q<K_{ps}$. | Se queda todo disuelto => El producto ha pasado el tope.
ver: sal Ag+ Cl- | 9 :: $Q>K_{ps}$ | 5 ^0
num: Mezclas 100 mL de $\mathrm{Ag^+}$ 0,02 M con 100 mL de otra disolución. ¿Qué concentración de $\mathrm{Ag^+}$ queda? | 0,01 | mol/L => Los mismos moles en el doble de volumen.
* ¿Qué le pasa al $K_{ps}$ del $\mathrm{AgCl}$ si añades $\mathrm{NaCl}$? | Sigue igual => Solo cambia con la temperatura. | Aumenta mucho => Lo que cambia es cuánta sal se disuelve. | Disminuye mucho => Baja la solubilidad, no la constante.
ver: sal Ag+ Cl- | 5 | 2 +7 ^0
* ¿En cuál de estos líquidos se disuelve menos $\mathrm{AgCl}$? | en agua con $\mathrm{NaCl}$ => Ya hay cloruro: ion común. | en agua pura => No hay iones antes. | en agua con $\mathrm{KNO_3}$ => No comparte ningún ion.
? ¿Cómo afecta el ion común a la solubilidad de una sal? :: La disminuye, por Le Châtelier.
? ¿Cuándo se forma precipitado al mezclar dos disoluciones? :: Cuando el producto iónico $Q$ supera a $K_{ps}$.
? ¿Cómo se puede redisolver un precipitado de hidróxido? :: Añadiendo un ácido, que gasta los OH⁻.
guia: El producto de solubilidad del $\mathrm{AgCl}$ es $1{,}8\cdot10^{-10}$. ¿Cuánto se disuelve en agua y cuánto en agua salada?
ver: sal Ag+ Cl- | 5 :: Un ion de plata por cada cloruro | 5 :: Se disuelve hasta que el producto llega al tope | 5 :: $s=1{,}34\cdot10^{-5}$ M en agua pura | 2 +7 :: Con 0,1 M de cloruro ^0
paso: ¿Qué relación hay entre $K_{ps}$ y la solubilidad $s$? | $K_{ps}=s^2$ => $\mathrm{AgCl}$ da un ion de cada. | $K_{ps}=2s$ => Las concentraciones se multiplican, no se suman. | $K_{ps}=4s^3$ => Eso es para sales como $\mathrm{PbCl_2}$.
paso: ¿Cuánto vale $s$ en agua pura? | $1{,}34\cdot10^{-5}$ M => La raíz cuadrada de $K_{ps}$. | $1{,}8\cdot10^{-10}$ M => Ese es el producto, no la solubilidad. | $9\cdot10^{-11}$ M => Hay que hacer la raíz, no la mitad.
paso: ¿Cuánto vale $s$ en $\mathrm{NaCl}$ 0,1 M? | $1{,}8\cdot10^{-9}$ M => $s\cdot0{,}1=1{,}8\cdot10^{-10}$: ya hay mucho cloruro. | $1{,}34\cdot10^{-5}$ M => El cloruro añadido sí influye. | $1{,}8\cdot10^{-11}$ M => Hay que dividir entre 0,1, no multiplicar.
fin: De $1{,}34\cdot10^{-5}$ a $1{,}8\cdot10^{-9}$ M solo por añadir sal común.

# acido-base | Protones que cambian de dueño y pH | Equilibrio químico
idea: Uno da, otro recibe. El pH cuenta cuántos hay sueltos, y va al revés.
## Un protón que cambia de dueño
% dib 100 56 | bola a 26 28 9 verde Cl & bola h 38 28 4.6 papel H & t 30 45 ácido & bola o 70 28 9 rojo O & bola h1 63 38 4.4 papel H & bola h2 77 38 4.4 papel H & t 70 50 agua :: El HCl y el agua, antes de tocarse | mueve h 59 22 & flecha 42 14 56 14 naranja H⁺ :: El HCl le pasa un protón al agua | tinte h ambar & T 26 12 Cl⁻ & T 82 12 H₃O⁺ :: Quedan $\mathrm{Cl^-}$ y $\mathrm{H_3O^+}$
- Un protón es un hidrógeno sin su electrón: $\mathrm{H^+}$. ^0
- Según **Brønsted y Lowry**, el **ácido** cede un protón y la **base** lo acepta. ^1
- Aquí el agua ha hecho de base. Con el amoniaco, en cambio, hace de ácido. ^2
- Lo que puede hacer las dos cosas, como el agua o el $\mathrm{HCO_3^-}$, se llama **anfótero**. ^2
- Para **Arrhenius**, más antiguo, un ácido da $\mathrm{H^+}$ en agua y una base da $\mathrm{OH^-}$. No explicaba por qué el $\mathrm{NH_3}$ es una base. ^2
## Parejas conjugadas
% dib 100 56 | bola a 22 22 9 verde Cl & +bola h 32 22 4 papel H & n1=t 22 37 $\mathrm{HCl}$, ácido :: Un ácido lleva un protón que puede dar | bola w 76 22 7 rojo O & bola w1 70 28 3 papel H & bola w2 82 28 3 papel H & mueve h 32 22 50 10 72 12.6 & flecha 36 13 62 9 tinta & quita n1 & t 22 37 $\mathrm{Cl^-}$, su base & t 76 37 $\mathrm{H_3O^+}$ :: Lo suelta. Lo que queda es su base conjugada | ! linea 14 36 86 16 tinta & poli gris 46,46 54,46 50,26 & bola p 20 26.5 8 verde fuerte & bola q 80 13 5 azul & t 30 14 $\mathrm{HCl}$ & t 82 24 $\mathrm{Cl^-}$, debilísima :: Si uno es muy fuerte, el otro es muy débil
- El ácido clorhídrico tiene un protón y no lo quiere. ^0
- Al ceder su protón, el ácido se convierte en su **base conjugada**. Entre los dos solo hay un $\mathrm{H^+}$ de diferencia. ^1
- Cuanto más fuerte es uno, más débil es el otro. El agua, ácido muy débil, tiene una base fuerte: $\mathrm{OH^-}$. ^2
= Constantes conjugadas: $K_a\cdot K_b=10^{-14}$
## El pH
% escala 0 14 pH | 2 zumo de limón ; 3 vinagre ; 7 agua pura ; 8 agua de mar ; 13 lejía
- El **pH** dice cuántos $\mathrm{H_3O^+}$ hay sueltos. ^0
- Va al revés: cuantos más hay, **menor** es el pH. ^1
- 7 es neutro a 25 °C. Por debajo, ácido; por encima, básico. ^2
- Cada unidad es un factor 10: a pH 2 hay diez veces más que a pH 3. ^4
= pH: $\text{pH}=-\log[\text{H}_3\text{O}^+]$
= Producto iónico del agua: $[\text{H}_3\text{O}^+][\text{OH}^-]=10^{-14}$ a 25 °C
= pH y pOH: $\text{pH}+\text{pOH}=14$
pre: Echas unas gotas de vinagre en agua pura. ¿Qué le pasa al pH? | Baja de 7 => Hay más $\mathrm{H_3O^+}$ sueltos. | Sube de 7 => Eso pasa al echar una base. | Sigue en 7 => Ya no hay los mismos $\mathrm{H_3O^+}$ que $\mathrm{OH^-}$.
## Fuerte no es lo mismo que concentrado
% acido fuerte | debil
- Un ácido **fuerte** suelta todos sus protones: HCl, HBr, HI, HNO₃, HClO₄ y la primera disociación del H₂SO₄. ^0
- Un ácido **débil** solo suelta unos pocos: el acético, el HF. ^1
- Las bases fuertes son los hidróxidos como NaOH y KOH. El amoniaco es débil. ^1
- Con la misma concentración, el fuerte tiene un pH más bajo. ^1
! Tratar un ácido débil como si fuera fuerte.
> Decir quién es ácido y quién base en una reacción, con sus parejas conjugadas.
clasifica: ¿Fuerte o débil? | Fuertes: $\mathrm{HCl}$, $\mathrm{HNO_3}$, $\mathrm{NaOH}$ ; Débiles: $\mathrm{CH_3COOH}$, $\mathrm{NH_3}$, $\mathrm{HF}$
parejas: Une cada ácido con su base conjugada | $\mathrm{H_2O}$ = $\mathrm{OH^-}$ ; $\mathrm{NH_4^+}$ = $\mathrm{NH_3}$ ; $\mathrm{HSO_4^-}$ = $\mathrm{SO_4^{2-}}$ ; $\mathrm{H_2CO_3}$ = $\mathrm{HCO_3^-}$
escribe: Halla el pH de $\text{HCl}$ 0,01 M y explica qué son los pares conjugados. | El $\text{HCl}$ es fuerte: se disocia entero ; $[\text{H}_3\text{O}^+]=0{,}01$, así que pH = 2 ; Un ácido cede un protón y se convierte en su base conjugada ; Cuanto más fuerte es el ácido, más débil es su base conjugada
num: ¿Qué pH tiene un HCl 0,01 M? | 2 | => Es fuerte: $[\mathrm{H_3O^+}]=0{,}01=10^{-2}$.
ver: acido fuerte ^0
* ¿Qué es un anfótero? | Una especie que puede ceder o aceptar protones => Como el agua o el $\mathrm{HCO_3^-}$. | Una especie que cede todos sus protones => Eso es un ácido fuerte. | Una mezcla de un ácido débil con su sal => Eso es una disolución reguladora.
* ¿Cuál es la base conjugada del $\mathrm{NH_4^+}$? | $\mathrm{NH_3}$ => Ha cedido un protón. | $\mathrm{NH_2^-}$ => Habría cedido dos. | $\mathrm{OH^-}$ => Es la del agua.
* Una disolución pasa de pH 5 a pH 3. ¿Cuánto cambia su $\mathrm{H_3O^+}$? | sube 100 veces => Cada unidad es un factor 10. | sube 2 veces => La escala no es lineal. | baja 100 veces => Menos pH es más ácido.
? ¿Cuál es la base conjugada del HSO₄⁻? :: SO₄²⁻.
? ¿Qué es una sustancia anfótera? :: La que puede actuar como ácido y como base, como el agua o el HCO₃⁻.
? ¿Qué diferencia hay entre ácido fuerte y ácido concentrado? :: Fuerte es que se disocia por completo; concentrado, que hay muchos moles por litro.
? ¿Por qué el amoniaco es una base? :: Porque acepta un protón y pasa a NH₄⁺.

# acidos-debiles | Ácidos débiles y sales | Equilibrio químico
idea: El débil solo suelta unos pocos. Y hay sales que, al disolverse, cambian el pH.
## El pH de un ácido débil
% tabla mol/L ; $HA$ ; $\mathrm{H_3O^+}$ ; $A^-$ / Inicio ; 0,1 ; 0 ; 0 / Cambio ; $-x$ ; $+x$ ; $+x$ / Equilibrio ; $0{,}1-x$ ; $x$ ; $x$ | fila 2 Lo que se rompe es $x$ | fila 3 Sustituye: $K_a=\dfrac{x^2}{0{,}1-x}$ | col 3 El pH sale de $x$
- Es un equilibrio, así que se resuelve con la misma tabla. ^0
- Lo que se disocia es $x$. ^0
- Sustituye en $K_a$ y despeja $x$. Si $K_a$ es muy pequeña, puedes tomar $0{,}1-x\approx0{,}1$. ^1
- El pH es $-\log x$. ^2
= Ácido débil: $K_a=\dfrac{c\,\alpha^2}{1-\alpha}$
## Sales que cambian el pH
% dib 100 56 | bola a 22 24 11 azul $A^-$ & t 22 41 acetato & bola o 66 24 9 rojo O & bola h1 58 33 4.4 ambar H & bola h2 74 33 4.4 papel H & t 66 47 agua :: El acetato es la base conjugada de un ácido débil | mueve h1 36 24 & flecha 54 12 40 12 naranja H⁺ :: Le quita un protón al agua | T 22 7 HA & T 78 12 OH⁻ :: Queda $\mathrm{OH^-}$ suelto: la disolución es básica
- Al disolver una sal, sus iones pueden reaccionar con el agua: es la **hidrólisis**. ^0
- Solo lo hacen los que vienen de un ácido o una base **débil**. ^1
- El acetato deja $\mathrm{OH^-}$ sueltos: disolución básica. ^2
- El amonio, $\mathrm{NH_4^+}$, hace lo contrario y deja una disolución ácida. ^2
## Qué pH da cada sal
% dib 100 56 | poli #e5383b 8,34 20,34 20,42 8,42 & poli #f26b38 20,34 32,34 32,42 20,42 & poli #f7b32b 32,34 44,34 44,42 32,42 & poli #b9d35a 44,34 56,34 56,42 44,42 & poli #3fae6a 56,34 68,34 68,42 56,42 & poli #3c8dd6 68,34 80,34 80,42 68,42 & poli #5b5bd6 80,34 92,34 92,42 80,42 & t 8 46 0 & t 50 46 7 & t 92 46 14 & ico n 50 16 6 verde equal & flecha 50 23 50 32 tinta & t 50 6 $\mathrm{NaCl}$, neutra & t 74 16 fuerte + fuerte :: Ninguno de los dos reacciona con el agua | ico b 68 25 4.6 azul droplet & flecha 65.6 29 63 32.6 azul & t 83 25.5 $\mathrm{CH_3COONa}$ & t 74 51 básica :: Ácido débil y base fuerte: manda la base | ico a 32 25 4.6 rojo flask-conical & flecha 34.4 29 37 32.6 rojo & t 17 25.5 $\mathrm{NH_4Cl}$ & t 26 51 ácida :: Ácido fuerte y base débil: manda el ácido
- Pregúntate de qué ácido y de qué base viene la sal. Si los dos son fuertes, sale neutra. ^0
- Si la base es la fuerte, sale básica: el acetato le quita protones al agua. ^1
- Si el ácido es el fuerte, sale ácida: el amonio cede protones. ^2
pre: Disuelves una sal de ácido débil y base fuerte. ¿Cómo queda el agua? | Básica => Manda la que es fuerte. | Ácida => Haría falta que el fuerte fuera el ácido. | Neutra => Eso pasa si los dos son fuertes.
## Lluvia ácida
% dib 100 56 | poli #cfe8a9 2,44 98,44 98,53 2,53 & ico f 13 36 7 tierra factory :: Se queman carbón y derivados del petróleo | bola b1 18 26 2 gris & bola b2 23 21 2.6 gris & bola b3 29 16 3 gris & t 15 14 $\mathrm{SO_2}$ y $NO_x$ :: Salen óxidos de azufre y de nitrógeno | bola n1 47 13 6 gris & bola n2 55 10 7.5 gris & bola n3 64 13 6 gris & poli gris 46,13 65,13 65,19 46,19 & t 83 12 $\mathrm{H_2SO_4}$, $\mathrm{HNO_3}$ :: Con el agua de la nube forman ácidos | linea 48 24 45 32 cian & linea 54 24 51 32 cian & linea 60 24 57 32 cian & linea 66 24 63 32 cian & forma azul 34,47 46,44.5 60,47 46,50 & fig a 74 35 18 tierra brote & fig e 90 34 20 gris estatua & t 46 54 lagos & t 74 50 bosques & t 91 50 edificios :: La lluvia cae con un pH más bajo y lo daña todo
- Los óxidos de azufre y de nitrógeno reaccionan con el agua de las nubes. ^2
- La lluvia cae con un pH más bajo de lo normal. ^3
ej: ¿Qué pH tiene el ácido acético 0,1 M? ($K_a=1{,}8\cdot10^{-5}$) || $x\approx\sqrt{1{,}8\cdot10^{-5}\cdot0{,}1}=1{,}34\cdot10^{-3}$ M, así que $\text{pH}=2{,}87$.
! Dar por neutra cualquier sal: depende de lo fuertes que sean su ácido y su base.
> pH de un ácido débil, su grado de disociación y el volumen de base para neutralizarlo.
escribe: Halla el pH de ácido acético 0,1 M ($K_a=1{,}8\cdot10^{-5}$) y di qué pH da el acetato de sodio. | $K_a=\frac{x^2}{0{,}1-x}\approx\frac{x^2}{0{,}1}$ ; $x=1{,}34\cdot10^{-3}$ y pH ≈ 2,9 ; El acetato es base conjugada de un ácido débil: se hidroliza ; Su disolución es básica, pH mayor que 7
* ¿Cómo es una disolución de $\mathrm{NH_4Cl}$? | Ácida => El $\mathrm{NH_4^+}$ cede protones al agua; el $\mathrm{Cl^-}$ no hace nada. | Básica => Lo sería si viniera de un ácido débil y una base fuerte. | Neutra => Lo sería si el ácido y la base fueran fuertes.
* ¿Cómo es una disolución de $\mathrm{NaCl}$? | neutra => Viene de ácido y base fuertes. | ácida => El sodio no reacciona con el agua. | básica => El cloruro no reacciona con el agua.
* ¿Qué ion hace básica una disolución de acetato de sodio? | el acetato => Le quita un protón al agua. | el sodio => No reacciona con el agua. | los dos a la vez => Solo reacciona el débil.
* ¿Qué gases provocan la lluvia ácida? | los óxidos de azufre => También los de nitrógeno. | el ozono y el helio => No forman ácidos así. | el metano y el argón => No reaccionan con el agua.
? ¿Es ácida, básica o neutra una disolución de NH₄Cl? :: Ácida: el NH₄⁺ se hidroliza y libera protones.
? ¿Qué es la hidrólisis de una sal? :: La reacción de uno de sus iones con el agua, que cambia el pH.
? ¿Qué es el grado de disociación de un ácido? :: La parte de sus moléculas que ha soltado el protón.
guia: Calcula el pH de un ácido acético 0,1 M ($K_a=1{,}8\cdot10^{-5}$).
ver: tabla mol/L ; $HA$ ; $\mathrm{H_3O^+}$ ; $A^-$ / Inicio ; 0,1 ; 0 ; 0 / Equilibrio ; $0{,}1-x$ ; $x$ ; $x$ | fila 1 Es débil: solo se rompe una parte | fila 2 $K_a=\dfrac{x^2}{0{,}1-x}$ | col 3 $x=1{,}33\cdot10^{-3}$ ^0
paso: ¿Cómo es el ácido acético? | Débil => $K_a$ es muy pequeña: solo se ioniza un poco. | Fuerte => Entonces no tendría un $K_a$ tan pequeño. | Neutro => Cede el protón del grupo $-\mathrm{COOH}$.
paso: Si $x$ es la concentración de $\mathrm{H_3O^+}$, ¿qué ecuación planteas? | $\dfrac{x^2}{0{,}1-x}=1{,}8\cdot10^{-5}$ => Productos arriba, reactivo abajo. | $\dfrac{x}{0{,}1-x}=1{,}8\cdot10^{-5}$ => Falta la otra $x$, la del acetato. | $\dfrac{0{,}1-x}{x^2}=1{,}8\cdot10^{-5}$ => Está al revés.
paso num: Sale $x=1{,}33\cdot10^{-3}$. ¿Cuál es el pH? | 2,88 | => $-\log(1{,}33\cdot10^{-3})\approx2{,}88$. El HCl de la misma concentración tendría pH 1.
fin: pH 2,88: solo se ioniza el 1,3 % del ácido.

# valoraciones | Valoraciones y disoluciones reguladoras | Equilibrio químico
idea: Gota a gota hasta el salto. Y una mezcla que aguanta los golpes sin cambiar de pH.
## Valorar: contar moles gota a gota
% valora fuerte
@ goteo
- Tienes un ácido de concentración desconocida y vas echando base de concentración conocida. ^0
- Al principio el pH apenas cambia. ^1
- En el **punto de equivalencia** has echado tantos moles de $\mathrm{OH^-}$ como $\mathrm{H^+}$ había. El pH da un salto enorme. ^2
- Se elige un indicador que cambie de color cerca de ahí: así sabes cuándo parar. ^3
= Neutralización: $n_a\,M_aV_a=n_b\,M_bV_b$, con $n$ = protones o hidróxidos por molécula
## Si el ácido es débil, la equivalencia pasa de 7
% valora debil
- Empieza en un pH más alto. ^0
- En el punto de equivalencia solo queda su base conjugada, que es básica: el pH es **mayor que 7**. ^2
- Por eso se usa **fenolftaleína**, que cambia entre 8 y 10. ^3
pre: El naranja de metilo cambia entre pH 3,1 y 4,4. ¿Por qué no sirve para valorar vinagre con sosa? | Cambia demasiado pronto => La equivalencia está por encima de 7. | Cambia demasiado tarde => La valoración empieza en pH ácido. | Reacciona con el vinagre => Se echan dos gotas: no altera nada.
## Disoluciones reguladoras
% dib 100 56 | poli #cfe6ff 20,20 64,20 64,46 20,46 & linea 20 12 20 46 tinta & linea 20 46 64 46 tinta & linea 64 46 64 12 tinta & bola a1 27 27 4 rojo HA & bola a2 39 38 4 rojo HA & bola a3 52 27 4 rojo HA & bola b1 28 39 4 azul A⁻ & bola b2 40 26 4 azul A⁻ & bola b3 56 39 4 azul A⁻ & t 42 52 ácido débil y su base :: Hay mucho de los dos: del ácido y de su base conjugada | bola h 42 6 2.6 ambar H⁺ & flecha 30 5 37 5 ambar & t 18 5 ácido :: Cae un poco de ácido | mueve h 42 14 43 24 & tinte b2 rojo :: Una base A⁻ lo atrapa y pasa a ser HA | t 84 22 pH antes & t 84 34 pH después & caja m1 84 28 24 3 verde & caja m2 83.4 40 23 3 verde :: El H⁺ no queda suelto: el pH casi no cambia
- Una disolución **reguladora** resiste los cambios de pH. ^0
- Si añades ácido, lo captura la base conjugada; si añades base, la neutraliza el ácido débil. ^2
- Tu sangre lo hace con el par $\mathrm{H_2CO_3}/\mathrm{HCO_3^-}$. ^3
! Decir que en toda valoración el pH de equivalencia es 7: lo es cuando ácido y base son fuertes.
> Calcular la concentración de un ácido por valoración y elegir el indicador.
clasifica: ¿Qué pH hay en la equivalencia? | Igual a 7: $\mathrm{HCl}$ con $\mathrm{NaOH}$ ; Mayor que 7: acético con $\mathrm{NaOH}$ ; Menor que 7: $\mathrm{NH_3}$ con $\mathrm{HCl}$
escribe: Se gastan 20 mL de $\text{NaOH}$ 0,1 M para neutralizar 25 mL de $\text{HCl}$. Halla la concentración del ácido y describe el montaje. | En la equivalencia, moles de ácido = moles de base ; $0{,}1\cdot20=c\cdot25$ y $c=0{,}08$ M ; La base va en la bureta y el ácido con indicador, en el erlenmeyer ; Fuerte con fuerte: el pH de equivalencia es 7
* Al valorar ácido acético con $\mathrm{NaOH}$, ¿cómo es el pH en el punto de equivalencia? | Mayor que 7 => Queda acetato, que es básico. | Igual a 7 => Solo con ácido y base fuertes. | Menor que 7 => Eso ocurre con base débil y ácido fuerte.
ver: valora debil ^1
num: 10 mL de $\mathrm{HCl}$ gastan 20 mL de $\mathrm{NaOH}$ 0,1 M. ¿Qué concentración tiene el ácido? | 0,2 | M => $0{,}1\cdot20/10$.
* ¿Dónde se pone la disolución de concentración conocida? | en la bureta => Así se mide lo que gastas. | en el matraz => Ahí va la desconocida. | en el embudo => Solo sirve para llenar.
* ¿Qué mezcla es una disolución reguladora? | ácido acético y acetato => Un ácido débil y su sal. | ácido clorhídrico y sal => El ácido es fuerte. | sosa disuelta en agua => Falta la pareja conjugada.
? ¿Qué es una disolución reguladora? :: La que resiste cambios de pH: un ácido débil y su base conjugada en cantidades parecidas.
? ¿Qué se cumple en el punto de equivalencia de una valoración? :: Que los moles de H⁺ del ácido igualan a los de OH⁻ de la base.
? ¿Para qué sirve el indicador en una valoración? :: Para ver, por un cambio de color, que se ha llegado al punto de equivalencia.

# redox | Perder y ganar electrones | Electrones que se mueven: redox
idea: Lo que uno pierde lo gana el otro. Ajustar es llevar bien esa cuenta.
## Electrones que cambian de sitio
% dib 100 56 | bola z 28 28 13 gris Zn & bola c 74 28 12 naranja Cu²⁺ & bola e 32 13 2.6 azul − & bola f 24 13 2.6 azul − :: Un átomo de zinc y un ion de cobre | mueve e 50 10 78 14 & mueve f 48 6 70 14 :: Dos electrones pasan del zinc al cobre | ! bola z 28 28 13 cian Zn²⁺ & bola c 74 28 12 tierra Cu & t 28 48 se ha oxidado & t 74 48 se ha reducido :: El zinc pierde, el cobre gana
- **Oxidarse** es perder electrones. ^1
- **Reducirse** es ganarlos. ^1
- Las dos cosas ocurren siempre a la vez: lo que uno pierde lo gana el otro. ^2
- El que se reduce es el **oxidante**, porque oxida al otro. Aquí, el $\mathrm{Cu^{2+}}$. ^2
## Número de oxidación
% resuelve MnO_4^- => x+4\cdot(-2)=-1 :: cada O vale −2 y el ion tiene carga −1 => x-8=-1 => x=+7 :: el manganeso, +7
- Es la carga que tendría cada átomo si los enlaces fueran iónicos. ^0
- El oxígeno suele valer −2, el hidrógeno +1 y los elementos solos, 0. ^1
- La suma tiene que dar la carga total. ^1
- Si **sube** en una reacción, se ha oxidado; si **baja**, se ha reducido. ^3
pre: El hierro pasa de 0 a +3. ¿Qué le ha ocurrido? | Se ha oxidado => Su número sube: ha perdido electrones. | Se ha reducido => Su número tendría que bajar. | Ha ganado protones => El núcleo no cambia en una reacción química.
## Ajustar una semirreacción en medio ácido
% resuelve MnO_4^-\rightarrow Mn^{2+} :: el manganeso ya está ajustado => MnO_4^-\rightarrow Mn^{2+}+4H_2O :: 4 oxígenos: 4 aguas => MnO_4^-+8H^+\rightarrow Mn^{2+}+4H_2O :: 8 hidrógenos: 8 protones => MnO_4^-+8H^++5e^-\rightarrow Mn^{2+}+4H_2O :: +7 a la izquierda, +2 a la derecha: 5 electrones
- Primero ajusta los átomos que no son O ni H. ^0
- El **oxígeno**, con agua. ^1
- El **hidrógeno**, con $\mathrm{H^+}$. ^2
- La **carga**, con electrones. ^3
- Después multiplica las dos semirreacciones para igualar los electrones y súmalas. En medio básico, añade a cada lado tantos $\mathrm{OH^-}$ como $\mathrm{H^+}$ haya. ^3
! Creer que el oxidante se oxida: se reduce, y al hacerlo oxida al otro.
> Ajustar por el método del ion-electrón y nombrar oxidante y reductor.
orden: Pasos para ajustar en medio ácido | Átomos que no son O ni H > Oxígeno, con agua > Hidrógeno, con $\mathrm{H^+}$ > Carga, con electrones > Igualar electrones y sumar
escribe: Ajusta en medio ácido $\text{MnO}_4^-+\text{Fe}^{2+}\to\text{Mn}^{2+}+\text{Fe}^{3+}$ y di quién se oxida. | Reducción: $\text{MnO}_4^-+8\text{H}^++5e^-\to\text{Mn}^{2+}+4\text{H}_2\text{O}$ ; Oxidación: $\text{Fe}^{2+}\to\text{Fe}^{3+}+e^-$, multiplicada por 5 ; El hierro se oxida y es el reductor; el permanganato es el oxidante ; Compruebas átomos y cargas
num: ¿Qué número de oxidación tiene el cromo en $\mathrm{Cr_2O_7^{2-}}$? | 6 | => $2x+7\cdot(-2)=-2$, así que $x=6$.
* En $\mathrm{Zn}+\mathrm{Cu^{2+}}\rightarrow \mathrm{Zn^{2+}}+\mathrm{Cu}$, ¿quién se oxida? | el Zn => Pierde dos electrones. | el $\mathrm{Cu^{2+}}$ => Los gana. | los dos => Uno pierde y otro gana.
* ¿Cuánto vale el número de oxidación del nitrógeno en $\mathrm{NO_3^-}$? | +5 => $x-6=-1$. | +6 => Olvidas la carga del ion. | −3 => Es el que tiene en $\mathrm{NH_3}$.
* Un átomo pasa de +7 a +2. ¿Qué le ha ocurrido? | se ha reducido => Ha ganado cinco electrones. | se ha oxidado => Habría subido. | se ha partido => Los números no dicen eso.
? ¿Qué es oxidarse? :: Perder electrones: el número de oxidación sube.
? ¿Qué es el agente oxidante en una reacción redox? :: El que se reduce: gana los electrones que le quita al otro.
? ¿Con qué se ajusta el oxígeno de una semirreacción en medio ácido? :: Con moléculas de agua; después el hidrógeno, con H⁺.
guia: Ajusta en medio ácido $\mathrm{MnO_4^-}+\mathrm{Fe^{2+}}\rightarrow \mathrm{Mn^{2+}}+\mathrm{Fe^{3+}}$.
ver: tabla Elemento ; Antes ; Después / Mn ; +7 ; +2 / Fe ; +2 ; +3 | fila 1 El manganeso baja: se reduce | fila 1 De +7 a +2: gana 5 electrones | fila 2 Cede 1 electrón: hacen falta 5 hierros ^0
paso: ¿Qué elemento se reduce? | Manganeso => De +7 a +2: gana electrones. | Hierro => De +2 a +3: se oxida. | Oxígeno => Sigue en −2.
paso num: ¿Cuántos electrones gana cada manganeso? | 5 | => De +7 a +2 hay 5 unidades.
paso num: ¿Cuántos $\mathrm{Fe^{2+}}$ hacen falta por cada $\mathrm{MnO_4^-}$? | 5 | => Cada hierro cede un solo electrón.
fin: $\mathrm{MnO_4^-}+5\mathrm{Fe^{2+}}+8\mathrm{H^+}\rightarrow \mathrm{Mn^{2+}}+5\mathrm{Fe^{3+}}+4\mathrm{H_2O}$.

# pilas | Pilas: electricidad de una reacción | Electrones que se mueven: redox
idea: Separa las dos mitades, une con un cable y los electrones trabajan para ti.
## La pila: electrones por un cable
% pila Zn Cu 1,10
@ electrodos
- Separa las dos semirreacciones y une los metales con un cable. ^0
- En el **ánodo** está la oxidación: el zinc suelta electrones. ^1
- Los electrones recorren el cable. ^2
- En el **cátodo** está la reducción: el cobre los recoge. ^3
- El puente salino compensa las cargas: sus aniones van hacia el ánodo. ^4
- El voltímetro marca 1,10 V. ^5
## Quién gana los electrones
% escala -1 1 V | -0,76 $\mathrm{Zn^{2+}}/\mathrm{Zn}$ ; 0 $\mathrm{H^+}/\mathrm{H_2}$, la referencia ; 0,34 $\mathrm{Cu^{2+}}/\mathrm{Cu}$ ; 0,80 $\mathrm{Ag^+}/\mathrm{Ag}$
- El **potencial de reducción** dice cuánto le gusta a cada uno ganar electrones. ^0
- Se compara con el hidrógeno, que vale 0. ^1
- Al juntar dos, se reduce el de **mayor** potencial: ese es el cátodo. ^2
- La pila da la distancia entre los dos: $0{,}34-(-0{,}76)=1{,}10$ V. ^2
= Potencial de la pila: $E^0=E^0_{\text{cátodo}}-E^0_{\text{ánodo}}$
= Espontaneidad: $\Delta G^0=-nFE^0$: espontánea si $E^0>0$
pre: Unes cobre ($+0{,}34$ V) y plata ($+0{,}80$ V). ¿Cuál es el cátodo? | La plata => Se reduce el de mayor potencial. | El cobre => Tiene menor potencial: se oxida. | Los dos => Uno cede electrones y el otro los gana.
## El óxido es una pila sin querer
% dib 100 56 | poli gris 6,32 94,32 94,46 6,46 & +forma azul 26,32 34,23 50,19 66,23 74,32 50,33 & t 18 39 hierro & t 50 24 agua :: Una gota de agua sobre el hierro | +bola f1 50 34 2.4 naranja & mueve f1 45 29 & +bola f2 53 34 2.4 naranja & mueve f2 55 29.4 & t 50 52 ánodo: se oxida :: En el centro, el hierro cede electrones y se disuelve | +flecha 53 38 71 35 ambar & t 64 42 e⁻ & flecha 90 12 75 28 cian & t 92 8 O₂ :: En el borde los recoge el oxígeno del aire: es el cátodo | +poli #b5551f 68,28.6 80,28.6 83,32 66,32 & t 88 24 herrumbre :: Donde se juntan aparece la herrumbre | +poli #c8ccd6 6,23 22,23 22,32 6,32 & t 14 18 zinc & +flecha 14 28 14 36 ambar :: Un trozo de zinc cede antes sus electrones y el hierro queda a salvo
- El hierro cede electrones al oxígeno húmedo. ^2
- Se evita con pintura, que lo aísla, o con un metal que se oxide antes: **protección catódica**. ^4
- En una **pila de combustible**, el hidrógeno y el oxígeno dan electricidad y agua. ^4
ej: ¿Qué masa de cobre se deposita al pasar 2 A durante 1 hora por una disolución de Cu²⁺? ($M=63{,}5$) || $m=\dfrac{63{,}5\cdot2\cdot3600}{2\cdot96485}\approx2{,}37$ g
! Multiplicar $E^0$ por el número de electrones: el potencial no depende de la cantidad.
> Montar una pila con dos potenciales dados: di cuál es el ánodo y cuál el cátodo, escribe las dos semirreacciones y calcula el potencial.
nombra: Las partes de una pila | 1 | ánodo (−): oxidación ; cátodo (+): reducción ; puente salino
clasifica: ¿Qué ocurre en cada electrodo de una pila? | Ánodo: oxidación, salen electrones, polo negativo ; Cátodo: reducción, llegan electrones, polo positivo
escribe: Con $E^\circ(\text{Cu}^{2+}/\text{Cu})=0{,}34$ V y $E^\circ(\text{Zn}^{2+}/\text{Zn})=-0{,}76$ V, describe la pila. | Se reduce el de mayor potencial, el cobre: es el cátodo ; El zinc se oxida en el ánodo ; $E^\circ=0{,}34-(-0{,}76)=1{,}10$ V ; Los electrones van por el cable del zinc al cobre, y el puente salino cierra el circuito
* En la pila de zinc y cobre ($E^0$: Cu 0,34 V; Zn −0,76 V), ¿qué metal se oxida? | El zinc => Tiene el potencial de reducción más bajo. | El cobre => Tiene el potencial mayor: se reduce. | Los dos => Si uno se oxida, el otro se reduce.
ver: pila Zn Cu 1,10 ^0
num: Una pila une $\mathrm{Ag^+}/\mathrm{Ag}$ (0,80 V) y $\mathrm{Zn^{2+}}/\mathrm{Zn}$ (−0,76 V). ¿Qué potencial da? | 1,56 | V => $0{,}80-(-0{,}76)$: cátodo menos ánodo.
* ¿Por dónde pasan los electrones en una pila? | por el cable => Del ánodo al cátodo. | por el puente salino => Por él pasan iones. | por la disolución => En ella se mueven los iones.
* ¿Qué metal protege al hierro oxidándose en su lugar? | el zinc => Tiene un potencial menor. | el cobre => Aceleraría el óxido. | el oro => Casi no se oxida.
? ¿Hacia dónde van los aniones del puente salino de una pila? :: Hacia el ánodo, para compensar la carga positiva que se genera.
? ¿Un metal con potencial de reducción negativo reacciona con ácido clorhídrico? :: Sí: se oxida y desprende H₂, porque el potencial total es positivo.
? ¿Qué es la protección catódica? :: Unir el hierro a un metal que se oxida antes, como el zinc, para que se gaste ese y no el hierro.

# electrolisis | Electrólisis: forzar la reacción | Electrones que se mueven: redox
idea: La pila al revés: pagas electricidad y consigues un metal.
## Electrólisis: forzar la reacción
% cuba
- Si la reacción no ocurre sola, puedes obligarla con una pila. ^1
- Los iones positivos van al cátodo y los negativos, al ánodo. ^1
- Así se recubren objetos de metal o se obtiene el aluminio. ^2
## Pila y electrólisis, frente a frente
% dib 100 56 | punt 50 3 50 52 gris & poli suave 8,26 8,44 42,44 42,26 & +poli gris 13,20 17,20 17,40 13,40 & +poli naranja 33,20 37,20 37,40 33,40 & linea 15 20 15 11 tinta & linea 15 11 20.4 11 tinta & linea 29.6 11 35 11 tinta & linea 35 11 35 20 tinta & t 10 17 − & t 40 17 + & ico b 25 11 4.6 ambar lightbulb & flecha 17 6.4 33 6.4 azul & t 25 3 electrones & t 25 53.4 pila :: Pila: la reacción sale sola y enciende la bombilla | poli suave 58,26 58,44 92,44 92,26 & +poli gris 63,20 67,20 67,40 63,40 & +poli naranja 83,20 87,20 87,40 83,40 & linea 65 20 65 11 tinta & linea 65 11 70.4 11 tinta & linea 79.6 11 85 11 tinta & linea 85 11 85 20 tinta & t 60 17 + & t 90 17 − & ico c 75 11 4.6 rojo battery & flecha 67 6.4 83 6.4 azul & t 75 53.4 electrólisis :: Electrólisis: una batería fuerza la reacción | +t 15 47.5 ánodo & +t 36 47.5 cátodo & +t 65 47.5 ánodo & +t 86 47.5 cátodo :: Ánodo, siempre oxidación. Cátodo, siempre reducción
- En una pila, la energía química pasa a eléctrica: $E^0>0$. ^0
- En la electrólisis es al revés: hay que pagar energía para que ocurra. ^1
- En las dos, **ánodo es oxidación y cátodo es reducción**. Lo que cambia es el signo de los polos. ^2
pre: En una electrólisis se deposita cobre en una placa. ¿Qué placa es? | El cátodo => Allí siempre hay reducción. | El ánodo => Allí siempre hay oxidación. | Cualquiera de las dos => El cobre necesita ganar electrones.
## De la corriente a los gramos
% dib 100 56 | ico c 12 14 7 ambar zap & t 12 25 $Q=It$ & corre azul 8 10 20,14 62,14 62,22 & linea 20 14 62 14 gris & linea 62 14 62 22 gris & poli suave 50,26 50,46 92,46 92,26 & +poli naranja 59,20 65,20 65,42 59,42 & t 41 8 electrones & t 80 51 $\mathrm{Cu^{2+}}$ en agua :: Corriente por tiempo: culombios | caja m 24 36 34 9 azul entre 96 500 & t 24 45 moles de electrones :: Un mol de electrones lleva 96 500 C | +bola u1 82 34 3.6 cian 2+ & +bola u2 86 41 3.6 cian 2+ & +bola e1 74 31 1.4 azul & +bola e2 74 36 1.4 azul & +flecha 77.6 34 68 34 tinta & t 84 20 entre 2 :: Cada ion de cobre necesita dos electrones | +poli #c4622d 57,30 59,30 59,42 65,42 65,30 67,30 67,44 57,44 & ico p 92 9 6 verde scale & t 76 9 por 63,5 & t 40 51 gramos de cobre :: Por la masa molar: el cobre que se deposita
- Multiplica la corriente por los segundos: tienes los culombios. ^0
- Cada mol de electrones lleva unos 96 500 culombios: es la constante de **Faraday**. ^1
- Cada $\mathrm{Cu^{2+}}$ necesita 2 electrones. ^2
- Multiplica por la masa molar y tienes los gramos. ^3
= Ley de Faraday: $m=\dfrac{M\,I\,t}{n\,F}$ con $F=96\,485$ C/mol
! Olvidar que $n$ son los electrones por ion: 2 para el Cu²⁺.
> Masa depositada en una electrólisis con la ley de Faraday.
nombra: La cuba electrolítica | 1 | ánodo (+) ; cátodo (−) ; +  pila  −
escribe: Pasa una corriente de 2 A durante 1 h por una disolución de $\text{Cu}^{2+}$. ¿Qué masa de cobre se deposita? ($M=63{,}5$) | $Q=I\,t=2\cdot3600=7200$ C ; Moles de electrones: $\frac{7200}{96500}=0{,}0746$ ; Cada $\text{Cu}^{2+}$ gana 2: 0,0373 mol de cobre ; $m\approx2{,}37$ g, en el cátodo
* ¿Qué ocurre siempre en el ánodo? | Una oxidación => En una pila y en una electrólisis. | Una reducción => Esa es la del cátodo. | Un depósito de metal => Suele ocurrir en el cátodo, donde los iones ganan electrones.
* En una electrólisis, ¿adónde van los cationes? | al cátodo => Es el polo negativo y allí hay electrones que ganar. | al ánodo => Van los aniones. | al puente salino => Es una pieza de la pila.
* Una electrólisis dura el doble con la misma corriente. ¿Cuánto metal sale? | el doble => Es proporcional al tiempo. | lo mismo => Pasa el doble de carga. | la mitad => Crece con el tiempo.
num: ¿Cuántos moles de electrones hacen falta para depositar 1 mol de $\mathrm{Al}$ desde $\mathrm{Al^{3+}}$? | 3 | mol => Tres por cada ion.
? ¿Qué signo tiene el ánodo en una pila y en una electrólisis? :: Negativo en la pila y positivo en la electrólisis; en los dos hay oxidación.
? ¿Qué diferencia una pila de una electrólisis? :: La pila da corriente con una reacción espontánea; la electrólisis gasta corriente para forzar una que no lo es.
? ¿Qué es la constante de Faraday? :: La carga de un mol de electrones: unos 96 500 culombios.
guia: Pasan 2 A durante 1930 s por una disolución de $\mathrm{Cu^{2+}}$. ¿Cuánto cobre se deposita? ($M=63{,}5$ g/mol; $F=96\,500$ C/mol)
ver: cadena [zap] 2 A durante 1930 s: 3860 C > [divide] Entre 96 500 > [atom] Entre 2 > [weight] Por 63,5 ^0
paso num: ¿Cuántos moles de electrones pasan? | 0,04 | mol => $\dfrac{2\cdot1930}{96\,500}$.
paso num: ¿Cuántos moles de cobre se forman? | 0,02 | mol => Cada $\mathrm{Cu^{2+}}$ necesita 2 electrones.
paso num: ¿Cuántos gramos son? | 1,27 | g => $0{,}02\cdot63{,}5$.
fin: 1,27 g de cobre en el cátodo.

# organica | El carbono, sus grupos y sus nombres | Química orgánica
idea: Cuatro brazos por carbono y un grupo que manda. El nombre lo cuenta todo.
## El carbono forma siempre cuatro enlaces
% org CH3-CH2-CH3 :: Enlaces sencillos: propano | y CH2=CH-CH3 :: Un enlace doble: propeno | y CH≡C-CH3 :: Un enlace triple: propino
- Cada carbono tiene **cuatro enlaces**. ^0
- Un enlace doble cuenta por dos, así que lleva menos hidrógenos. ^1
- Uno triple, por tres. ^2
- Las terminaciones lo dicen: **-ano**, **-eno**, **-ino**. ^2
## El grupo funcional
% org CH3-CH2-OH | marca 3 alcohol :: Etanol | y CH3-CHO | marca 2 aldehído :: Etanal | y CH3-COOH | marca 2 ácido :: Ácido etanoico
- La cadena de carbonos es casi siempre poco reactiva. ^0
- Lo interesante pasa en el **grupo funcional**. ^1
- El mismo esqueleto con otro grupo es otra sustancia, con otro nombre y otras reacciones. ^5
## Los que tienes que reconocer
% tabla Función ; Grupo ; Terminación / Ácido carboxílico ; $-\mathrm{COOH}$ ; ácido -oico / Éster ; $-\mathrm{COO}-$ ; -oato de -ilo / Amida ; $-\mathrm{CONH_2}$ ; -amida / Aldehído ; $-\mathrm{CHO}$ ; -al / Cetona ; $-\mathrm{CO}-$ ; -ona / Alcohol ; $-\mathrm{OH}$ ; -ol / Amina ; $-\mathrm{NH_2}$ ; -amina | fila 1 El primero de la lista manda | fila 5 Igual que el aldehído, pero en medio de la cadena | fila 7 El último: si hay otro, la amina pasa a ser un prefijo
- Van en orden de **prioridad**: si hay dos, el de más arriba da el nombre. ^0
- Aldehído y cetona llevan el mismo $\mathrm{C=O}$: el aldehído, en un extremo; la cetona, en medio. ^1
pre: Una cadena lleva un $\mathrm{C=O}$ en un carbono de en medio. ¿Qué es? | Una cetona => El aldehído lo lleva en un extremo. | Un aldehído => Tendría que estar en la punta. | Un alcohol => Llevaría un grupo $\mathrm{OH}$.
## Poner nombre, paso a paso
% org CH3-CH(CH3)-CH2-CH2-OH | marca 5 el grupo manda :: Es un alcohol: terminará en -ol | marca 4 1 :: Numera desde su lado | marca 3 2 | marca 2 3 y rama :: En el 3 hay un metilo: **3-metilbutan-1-ol**
- Busca el grupo principal: da la terminación. ^1
- Elige la cadena más larga que lo contenga y numera desde el extremo más cercano a él. ^2
- Las ramas se nombran delante, con su número. ^4
! Dibujar carbonos con cinco enlaces. Cuenta siempre cuatro.
> Formular y nombrar: caen siempre varios compuestos.
clasifica: ¿Qué grupo funcional? | Alcohol: etanol, propan-2-ol ; Aldehído: etanal, metanal ; Cetona: propanona ; Ácido: ácido etanoico ; Éster: etanoato de metilo
escribe: Nombra y di el grupo funcional de $\text{CH}_3\text{CH}_2\text{OH}$, $\text{CH}_3\text{COOH}$ y $\text{CH}_3\text{COCH}_3$. | Etanol: alcohol, $-\text{OH}$ ; Ácido etanoico: ácido carboxílico, $-\text{COOH}$ ; Propanona: cetona, $\text{C=O}$ entre carbonos ; La cadena se numera para que el grupo principal lleve el número más bajo
* ¿Qué compuesto es $\mathrm{CH_3}-\mathrm{CO}-\mathrm{CH_3}$? | Propanona => El $\mathrm{C=O}$ está en medio: cetona. | Propanal => El grupo estaría en un extremo: $-\mathrm{CHO}$. | Ácido propanoico => Llevaría $-\mathrm{COOH}$.
ver: org CH3-CO-CH3 | marca 2 $\mathrm{C=O}$ en medio ^0
* ¿Qué terminación tiene un compuesto con $-\mathrm{COOH}$? | -oico => Es un ácido carboxílico. | -ol => Es la de un alcohol. | -ona => Es la de una cetona.
* ¿Cuántos hidrógenos tiene el propano? | 8 => $2n+2$. | 6 => Es el propeno. | 4 => Es el propino.
* Un compuesto tiene un $-\mathrm{OH}$ y un doble enlace. ¿Quién decide la terminación? | el $-\mathrm{OH}$ => Es el grupo principal. | el doble enlace => Se indica dentro del nombre. | la rama más larga => Va delante.
? ¿En qué se diferencian un aldehído y una cetona? :: En el aldehído el C=O está en un extremo de la cadena; en la cetona, en medio.
? ¿Qué es un grupo funcional? :: Los átomos de una molécula orgánica que deciden cómo reacciona.
? ¿Desde qué extremo se numera una cadena? :: Desde el más cercano al grupo principal.

# isomeria | Isómeros: mismas piezas, otra molécula | Química orgánica
idea: La misma fórmula y sustancias distintas. A veces, la única diferencia es el espejo.
## Isómeros de cadena
% org CH3-CH2-CH2-CH3 :: Butano: los cuatro seguidos | y CH3-CH(CH3)-CH3 :: Metilpropano: tres seguidos y una rama
- Los **isómeros** tienen la misma fórmula molecular y son moléculas distintas. ^1
- Aquí las dos son $\mathrm{C_4H_{10}}$: cambia el esqueleto. ^1
## Isómeros de posición y de función
% org CH3-CH2-CH2-OH :: Propan-1-ol | y CH3-CH(OH)-CH3 :: Propan-2-ol: el grupo en otro sitio | y CH3-O-CH2-CH3 :: Metoxietano: otro grupo, un éter
- Las tres son $\mathrm{C_3H_8O}$. ^0
- **De posición**: mismo grupo en otro carbono. ^1
- **De función**: otro grupo distinto. ^2
## Isomería geométrica: cis y trans
% dib 100 56 | linea 18 30 36 30 rojo & linea 18 33 36 33 rojo & T 18 31.5 C & T 36 31.5 C & linea 15 26 9 15 azul & linea 39 26 45 15 azul & T 8 10 CH₃ & T 44 10 CH₃ & linea 15 37 10 45 gris & linea 39 37 44 45 gris & T 9 49 H & T 45 49 H :: **Cis**: los dos grupos al mismo lado | linea 66 30 84 30 rojo & linea 66 33 84 33 rojo & T 66 31.5 C & T 84 31.5 C & linea 63 26 57 15 azul & linea 87 37 92 45 azul & T 58 10 CH₃ & T 92 49 CH₃ & linea 63 37 58 45 gris & linea 87 26 93 15 gris & T 57 49 H & T 94 10 H :: **Trans**: en lados opuestos
- Un enlace doble no puede girar. ^0
- Por eso el mismo but-2-eno existe en dos formas. ^1
- Solo ocurre si **cada** carbono del doble enlace lleva dos grupos distintos. ^1
pre: El propeno tiene un doble enlace, pero no tiene formas cis y trans. ¿Por qué? | Un carbono lleva dos hidrógenos => Hacen falta dos grupos distintos en cada uno. | Su doble enlace puede girar => Un doble enlace no gira. | Su cadena es muy larga => Solo tiene tres carbonos.
## Isomería óptica: imagen en el espejo
% dib 100 56 | linea 26 28 26 14 tinta & linea 26 28 13 36 tinta & linea 26 28 39 36 tinta & linea 26 28 27 44 tinta & bola c 26 28 5.5 gris C & bola a 26 11 4.5 azul & bola b 11 37 4.5 rojo & bola d 41 37 4.5 ambar & bola e 27 47 4.5 verde :: Un carbono con cuatro grupos distintos | punt 50 4 50 54 gris & t 50 54 espejo & linea 74 28 74 14 tinta & linea 74 28 87 36 tinta & linea 74 28 61 36 tinta & linea 74 28 73 44 tinta & bola c2 74 28 5.5 gris C & bola a2 74 11 4.5 azul & bola b2 89 37 4.5 rojo & bola d2 59 37 4.5 ambar & bola e2 73 47 4.5 verde :: Su reflejo: por mucho que lo gires, no coincide
- Un carbono con **cuatro grupos distintos** es **quiral**. ^0
- La molécula y su reflejo son como tus dos manos: iguales, pero no superponibles. ^1
- Se diferencian en hacia dónde giran la luz polarizada. ^1
! Decir que hay isomería cis-trans cuando un carbono del doble enlace tiene dos grupos iguales.
> Formular y nombrar, completar reacciones diciendo el tipo, y buscar isómeros de una fórmula molecular.
parejas: ¿Qué isomería es? | butano y metilpropano = de cadena ; propan-1-ol y propan-2-ol = de posición ; etanol y dimetil éter = de función ; cis y trans = geométrica
escribe: Escribe dos isómeros de $\text{C}_3\text{H}_8\text{O}$ y explica cuándo hay isomería cis-trans y óptica. | Propan-1-ol y propan-2-ol son isómeros de posición ; El metoxietano, un éter, es isómero de función ; Cis-trans: doble enlace con dos grupos distintos en cada carbono ; Óptica: un carbono unido a cuatro grupos distintos
* ¿Cuál de estos compuestos tiene isómeros cis y trans? | But-2-eno => Cada carbono del doble enlace lleva un H y un $\mathrm{CH_3}$. | But-1-eno => Uno de los carbonos lleva dos hidrógenos. | Butano => Sin doble enlace, puede girar.
* ¿Qué relación hay entre el etanol y el metoximetano, los dos $\mathrm{C_2H_6O}$? | Son isómeros de función => Uno es un alcohol y el otro, un éter. | Son isómeros de posición => Tendrían el mismo grupo en otro carbono. | Son isómeros de cadena => Tendrían el mismo grupo y otro esqueleto.
ver: org CH3-CH2-OH | y CH3-O-CH3 ^1
* ¿Qué son el butano y el metilpropano? | isómeros de cadena => Cambia el esqueleto. | isómeros de función => Tienen el mismo grupo. | la misma sustancia => Son moléculas distintas.
* ¿Qué carbono del butan-2-ol es quiral? | el carbono 2 => Lleva H, OH, metilo y etilo. | el carbono 1 => Lleva tres hidrógenos. | el carbono 3 => Lleva dos hidrógenos.
? ¿Qué isómero de función tiene el etanol? :: El dimetil éter (metoximetano).
? ¿Qué es un carbono quiral? :: El que está unido a cuatro grupos distintos.
? ¿Qué hace falta para que un alqueno tenga isómeros cis y trans? :: Que cada carbono del doble enlace lleve dos grupos distintos.

# reacciones-organicas | Adición, eliminación y sustitución | Química orgánica
idea: Enganchar, soltar o cambiar una pieza por otra. Casi todas las reacciones son una de las tres.
## Adición: se abre el enlace doble
% org CH2=CH-CH3 + HBr | marca 1 más hidrógenos :: El H irá a este carbono | -> CH3-CH(Br)-CH3 :: 2-bromopropano
- El doble enlace se abre y cada carbono engancha una pieza. ^0
- Regla de **Markovnikov**: el H va al carbono que ya tiene más hidrógenos. ^1
- El bromo queda en el centro. ^2
## Eliminación: aparece un enlace doble
% org CH3-CH2-OH :: Etanol | -> CH2=CH2 + H2O :: Con ácido sulfúrico y calor: eteno y agua
- Es lo contrario de la adición: sale una molécula pequeña. ^1
- Entre los dos carbonos queda un doble enlace. ^1
- Regla de **Saytzeff** (o Zaitsev): si hay varias opciones, se forma sobre todo el alqueno más sustituido. ^1
pre: A un alcohol le quitas una molécula de agua. ¿Qué aparece entre dos carbonos? | Un enlace doble => Es una eliminación: da un alqueno. | Un grupo ácido => Eso sale de una oxidación. | Un átomo de oxígeno => El oxígeno se va con el agua.
## Sustitución: uno por otro
% org CH3-Cl + NaOH :: Clorometano con sosa | -> CH3-OH + NaCl :: El OH ocupa el sitio del cloro: metanol
- Un grupo sale y otro ocupa su lugar. ^1
- El esqueleto no cambia. ^1
! Poner el halógeno en el extremo en la adición: por Markovnikov, el H va al carbono con más H.
> Completar una reacción y decir su tipo y el producto mayoritario.
escribe: Completa y clasifica: propeno + $\text{HBr}$, y butan-2-ol con $\text{H}_2\text{SO}_4$ y calor. | Propeno: adición, se abre el doble enlace ; Markovnikov: el H va al carbono con más H y sale 2-bromopropano ; Butan-2-ol: eliminación de agua ; Saytzeff: el producto mayoritario es el but-2-eno
* ¿Qué tipo de reacción es $\mathrm{CH_2}=\mathrm{CH_2}+\mathrm{Br_2}\rightarrow \mathrm{CH_2Br}-\mathrm{CH_2Br}$? | adición => Se abre el doble enlace. | sustitución => Nada ha salido. | eliminación => Aparecería un doble enlace.
* Un cloroalcano reacciona con $\mathrm{KOH}$ en agua. ¿Qué se forma? | un alcohol => El OH ocupa el sitio del Cl. | un alqueno => Se forma con $\mathrm{KOH}$ en etanol. | un ácido => Haría falta oxidar.
* Calientas butan-2-ol con ácido sulfúrico. ¿Qué sale sobre todo? | but-2-eno => Es el más sustituido, por Saytzeff. | but-1-eno => Sale en menor cantidad. | butano => Haría falta añadir hidrógeno.
* ¿Qué se obtiene al añadir $\mathrm{H_2}$ al eteno? | etano => Se abre el doble enlace. | etino => Tendría menos hidrógenos. | etanol => Haría falta agua.
? ¿Qué dice la regla de Markovnikov? :: Que, al añadir HX a un doble enlace, el H va al carbono que ya tiene más hidrógenos.
? ¿Qué se obtiene al calentar etanol con ácido sulfúrico? :: Eteno y agua: es una eliminación.
? ¿Qué dice la regla de Saytzeff? :: Que en una eliminación se forma sobre todo el alqueno más sustituido.
guia: El propeno reacciona con $\mathrm{HBr}$. ¿Qué se obtiene?
ver: org CH2=CH-CH3 + HBr | marca 2 se abre :: El doble enlace se abre | -> CH3-CH(Br)-CH3 :: El H, al extremo; el Br, al centro ^0
paso: ¿Qué tipo de reacción es? | Adición => Desaparece el doble enlace y no sale nada. | Sustitución => Ningún grupo se va de la molécula. | Eliminación => Es lo contrario: formaría un doble enlace.
paso: ¿A qué carbono va el hidrógeno? | Al del extremo, $\mathrm{CH_2}=$ => Ya tiene más hidrógenos: Markovnikov. | Al del centro, $=\mathrm{CH}-$ => Ahí irá el bromo. | Al del metilo, $-\mathrm{CH_3}$ => No forma parte del doble enlace.
fin: Se obtiene sobre todo 2-bromopropano.

# oxidacion-esteres | Oxidar alcoholes y formar ésteres | Química orgánica
idea: El vino se vuelve vinagre, y un ácido con un alcohol acaba oliendo a fruta.
## Oxidar un alcohol
% org CH3-CH2-OH :: Alcohol primario | -> CH3-CHO :: Primero, aldehído | -> CH3-COOH :: Si sigue, ácido carboxílico
- Un alcohol **primario** da un aldehído y después un ácido. Es lo que le pasa al vino que se avinagra. ^2
- Uno **secundario** da una cetona y ahí se queda. ^2
- Uno **terciario** no se oxida con facilidad. ^2
## Esterificación
% org CH3-COOH + HO-CH3 :: Ácido etanoico y metanol | -> CH3-COO-CH3 + H2O :: Un éster, el etanoato de metilo, y agua
- Un ácido y un alcohol se unen y sueltan agua: es una **condensación**. ^1
- El producto es un **éster**. Muchos huelen a fruta. ^1
- En una **combustión**, completa, un compuesto de carbono, hidrógeno y oxígeno da $\mathrm{CO_2}$ y agua. ^1
ej: ¿Qué sale de unir ácido propanoico y etanol? || Propanoato de etilo y agua. El ácido da la primera parte del nombre; el alcohol, el final en -ilo.
! Oxidar un alcohol secundario hasta ácido: se queda en cetona.
pre: Mezclas un ácido orgánico con un alcohol y huele a plátano. ¿Qué se ha formado? | Un éster => Y se ha soltado agua. | Un aldehído => Saldría de oxidar un alcohol. | Un alcano => No sale de unir un ácido y un alcohol.
> Seguir una cadena de reacciones desde un alcohol hasta un éster.
parejas: ¿Qué se obtiene? | Alcohol primario, oxidado del todo = Ácido ; Alcohol secundario, oxidado = Cetona ; Ácido y alcohol = Éster y agua ; Alcohol con $\mathrm{H_2SO_4}$ y calor = Alqueno y agua
escribe: Explica qué sale al oxidar un alcohol primario y uno secundario, y escribe la formación de etanoato de etilo. | Primario: aldehído y después ácido carboxílico ; Secundario: cetona; el terciario no se oxida con facilidad ; $\text{CH}_3\text{COOH}+\text{CH}_3\text{CH}_2\text{OH}\rightleftharpoons\text{CH}_3\text{COOCH}_2\text{CH}_3+\text{H}_2\text{O}$ ; Es un equilibrio y se cataliza con ácido
* ¿Qué da la oxidación de un alcohol secundario? | Una cetona => No puede seguir oxidándose sin romper la cadena. | Un ácido => Sale de un alcohol primario, pasando por aldehído. | Un éster => Sale de un ácido y un alcohol.
* ¿Qué da al final la oxidación del etanol? | ácido etanoico => Pasa antes por etanal. | propanona => Tiene tres carbonos. | eteno => Es una eliminación.
* ¿Qué se obtiene de ácido etanoico y metanol? | etanoato de metilo => El ácido se nombra primero. | metanoato de etilo => Va al revés. | etanal y agua => No es una oxidación.
* ¿Qué se suelta al formar un éster? | agua => Es una condensación. | hidrógeno => El H y el OH salen juntos. | dióxido de carbono => Es lo que da una combustión.
? ¿Qué se obtiene al oxidar un alcohol secundario? :: Una cetona.
? ¿Qué se obtiene de un ácido carboxílico y un alcohol? :: Un éster y agua (esterificación).
? ¿Qué productos da la combustión completa de un compuesto orgánico? :: Dióxido de carbono y agua.

# polimeros | Cómo se hace un plástico | Química orgánica
idea: Miles de piezas iguales, enganchadas. A veces no sobra nada; a veces, agua.
## Adición: abrir y enganchar
% polimero adicion
- Un **monómero** es la pieza pequeña. ^0
- Aquí tiene un doble enlace, que se abre y engancha a los vecinos. ^1
- La cadena crece y no sobra nada. ^1
- La unidad que se repite se escribe entre corchetes, con una $n$. ^2
- Así se hacen el polietileno, el PVC, el teflón y el poliestireno. ^2
## Condensación: unir y soltar agua
% polimero condensacion
- Los monómeros tienen un grupo que reacciona en cada extremo. ^0
- Cada unión suelta una molécula pequeña, casi siempre **agua**. ^1
- Así se hacen el nailon, el PET y la baquelita, y también tus proteínas. ^2
pre: Al fabricar nailon sale también agua. ¿Qué tipo de polimerización es? | Condensación => Cada unión suelta una molécula pequeña. | Adición => Ahí no sobra nada. | Combustión => Daría $\mathrm{CO_2}$, no una cadena.
## Del monómero al plástico
% org CH2=CHCl :: Cloroeteno, el monómero | -> CH2-CHCl :: Se abre el doble enlace: esta unidad se repite en el PVC
- Para encontrar el monómero, mira la unidad entre corchetes. ^1
- Si es de adición, devuélvele el doble enlace. ^1
- Ese doble enlace **ya no está** en el polímero. ^1
! Escribir el polímero de adición conservando el doble enlace.
> Se pide identificar monómeros, escribir la reacción y decir si es adición o condensación.
clasifica: ¿Adición o condensación? | Adición: polietileno, PVC, teflón ; Condensación: nailon, PET, proteínas
parejas: Monómero y polímero | Eteno = polietileno ; Cloroeteno = PVC ; Tetrafluoroeteno = teflón ; Estireno = poliestireno ; Aminoácido = proteína
escribe: Compara la polimerización por adición y por condensación con un ejemplo de cada una. | Adición: se abre el doble enlace y no se pierde nada ; Ejemplo: eteno que da polietileno ; Condensación: dos grupos distintos se unen y sueltan una molécula pequeña, como agua ; Ejemplo: el nailon o el PET
* ¿Qué se suelta al formar un polímero de condensación? | Una molécula pequeña, como el agua => Una por cada unión. | Uno de los monómeros que se unían => Los monómeros se quedan en la cadena. | Un átomo de carbono del esqueleto => El esqueleto se conserva.
ver: polimero condensacion ^1
* ¿Qué necesita el eteno para formar polietileno? | su doble enlace => Se abre y engancha a los vecinos. | dos grupos ácidos => Es para la condensación. | una molécula de agua => No interviene.
* El nailon une un ácido y una amina. ¿Qué clase de polímero es? | una poliamida => Cada unión es un grupo amida. | un poliéster => Haría falta un alcohol. | un polialqueno => No viene de un doble enlace.
* ¿De qué monómero viene $-[\mathrm{CF_2}-\mathrm{CF_2}]_n-$? | de $\mathrm{CF_2}=\mathrm{CF_2}$ => Se le devuelve el doble enlace. | de $\mathrm{CF_3}-\mathrm{CF_3}$ => No tiene doble enlace. | de $\mathrm{CHF}=\mathrm{CHF}$ => Le faltan flúores.
? ¿Qué es un monómero? :: La molécula pequeña que se repite para formar un polímero.
? ¿Qué necesita un monómero para polimerizar por adición? :: Un doble enlace que pueda abrirse.
? ¿De qué monómeros están hechas las proteínas? :: De aminoácidos, unidos por condensación.
? ¿De qué monómero se obtiene el PVC? :: Del cloroeteno, también llamado cloruro de vinilo.
guia: Un plástico tiene la unidad $-[\mathrm{CH_2}-\mathrm{CHCl}]_n-$. ¿De dónde viene?
ver: org CH2-CHCl | y CH2=CHCl :: Con el doble enlace de vuelta | marca 2 lleva el cloro ^0
paso: ¿De qué monómero procede? | $\mathrm{CH_2}=\mathrm{CHCl}$ => Los mismos átomos, con el doble enlace de vuelta. | $\mathrm{CH_3}-\mathrm{CH_2Cl}$ => Sin doble enlace no puede abrirse. | $\mathrm{CH_2Cl}-\mathrm{CH_2Cl}$ => Tiene un cloro de más.
paso: ¿Cómo se ha formado el polímero? | Por adición => El doble enlace se abre y no sobra nada. | Por condensación => Se habría soltado una molécula pequeña. | Por eliminación => Eso forma dobles enlaces, no cadenas.
fin: Es PVC, policloruro de vinilo, y viene del cloroeteno.

# tipos-plasticos | Plásticos que se funden y plásticos que no | Química orgánica
idea: Lo que decide es si las cadenas están sueltas, atadas o a medio atar.
## Tres maneras de comportarse
% dib 100 56 | curva azul 6,14 14,10 22,16 30,12 & curva azul 6,24 14,20 22,26 30,22 & curva azul 6,34 14,30 22,36 30,32 & t 18 44 termoplástico & t 18 50 bolsa, botella :: Cadenas sueltas: al calentar resbalan y se funde | linea 40 12 60 12 rojo & linea 40 22 60 22 rojo & linea 40 32 60 32 rojo & linea 44 12 44 32 rojo & linea 50 12 50 32 rojo & linea 56 12 56 32 rojo & t 50 44 termoestable & t 50 50 enchufe, mango :: Cadenas atadas entre sí: se quema antes de fundir | curva verde 70,12 74,20 78,10 82,20 86,10 90,18 94,12 & curva verde 70,30 74,22 78,32 82,22 86,32 90,24 94,30 & linea 78 10 78 32 naranja & linea 86 10 86 32 naranja & t 82 44 elastómero & t 82 50 goma :: Cadenas enrolladas con pocas uniones: se estira y vuelve
- **Termoplásticos**: se funden y se pueden volver a moldear. Son los que se reciclan mejor. ^0
- **Termoestables**: las cadenas están unidas y no se funden. ^1
- **Elastómeros**: se estiran y recuperan su forma. ^2
## Mismo monómero, dos plásticos
% dib 100 56 | linea 8 18 40 18 azul & linea 14 18 18 10 azul & linea 24 18 28 26 azul & linea 34 18 37 10 azul & linea 8 34 40 34 azul & linea 13 34 17 42 azul & linea 25 34 29 27 azul & t 24 50 baja densidad: bolsa :: Con ramas, las cadenas no se juntan bien | linea 60 14 92 14 rojo & linea 60 20 92 20 rojo & linea 60 26 92 26 rojo & linea 60 32 92 32 rojo & linea 60 38 92 38 rojo & t 76 50 alta densidad: bidón :: Rectas, se empaquetan muy juntas
- Los dos son polietileno. ^0
- Con cadenas **ramificadas** queda blando y ligero. ^0
- Con cadenas **rectas** queda rígido y denso. ^1
pre: Quieres hacer una bolsa flexible con polietileno. ¿Qué cadenas eliges? | Ramificadas => No encajan bien entre ellas y queda blando. | Rectas => Se empaquetan y queda rígido. | Unidas en red => Sería un plástico que no se funde.
## También los fabrica la naturaleza
% dib 100 56 | ico a 8 8 4.6 verde leaf & t 20 8 celulosa & linea 31.0 6.4 37.1 9.6 gris & linea 37.1 9.6 43.2 6.4 gris & linea 43.2 6.4 49.3 9.6 gris & linea 49.3 9.6 55.4 6.4 gris & linea 55.4 6.4 61.5 9.6 gris & linea 61.5 9.6 67.6 6.4 gris & linea 67.6 6.4 73.7 9.6 gris & bola a0 31.0 6.4 2.7 ambar & bola a1 37.1 9.6 2.7 ambar & bola a2 43.2 6.4 2.7 ambar & bola a3 49.3 9.6 2.7 ambar & bola a4 55.4 6.4 2.7 ambar & bola a5 61.5 9.6 2.7 ambar & bola a6 67.6 6.4 2.7 ambar & bola a7 73.7 9.6 2.7 ambar & t 93 8 glucosa :: Celulosa y almidón: glucosas en cadena | ico b 8 20 4.6 azul dna & t 18 20 ADN & linea 31.0 18.4 37.1 21.6 gris & linea 37.1 21.6 43.2 18.4 gris & linea 43.2 18.4 49.3 21.6 gris & linea 49.3 21.6 55.4 18.4 gris & linea 55.4 18.4 61.5 21.6 gris & linea 61.5 21.6 67.6 18.4 gris & linea 67.6 18.4 73.7 21.6 gris & bola b0 31.0 18.4 2.7 azul & bola b1 37.1 21.6 2.7 rojo & bola b2 43.2 18.4 2.7 verde & bola b3 49.3 21.6 2.7 ambar & bola b4 55.4 18.4 2.7 verde & bola b5 61.5 21.6 2.7 rojo & bola b6 67.6 18.4 2.7 azul & bola b7 73.7 21.6 2.7 rojo & t 93 20 nucleótidos :: El ADN: cuatro nucleótidos que se repiten | ico c 8 32 4.6 rojo dumbbell & t 20 32 proteína & linea 31.0 30.4 37.1 33.6 gris & linea 37.1 33.6 43.2 30.4 gris & linea 43.2 30.4 49.3 33.6 gris & linea 49.3 33.6 55.4 30.4 gris & linea 55.4 30.4 61.5 33.6 gris & linea 61.5 33.6 67.6 30.4 gris & linea 67.6 30.4 73.7 33.6 gris & bola c0 31.0 30.4 2.7 rojo & bola c1 37.1 33.6 2.7 lila & bola c2 43.2 30.4 2.7 cian & bola c3 49.3 33.6 2.7 naranja & bola c4 55.4 30.4 2.7 rosa & bola c5 61.5 33.6 2.7 verde & bola c6 67.6 30.4 2.7 ambar & bola c7 73.7 33.6 2.7 azul & t 93 32 aminoácidos :: Una proteína: hasta veinte aminoácidos distintos | ico d 8 44 4.6 tierra trees & t 19 44 caucho & linea 31.0 42.4 37.1 45.6 gris & linea 37.1 45.6 43.2 42.4 gris & linea 43.2 42.4 49.3 45.6 gris & linea 49.3 45.6 55.4 42.4 gris & linea 55.4 42.4 61.5 45.6 gris & linea 61.5 45.6 67.6 42.4 gris & linea 67.6 42.4 73.7 45.6 gris & bola d0 31.0 42.4 2.7 tierra & bola d1 37.1 45.6 2.7 tierra & bola d2 43.2 42.4 2.7 tierra & bola d3 49.3 45.6 2.7 tierra & bola d4 55.4 42.4 2.7 tierra & bola d5 61.5 45.6 2.7 tierra & bola d6 67.6 42.4 2.7 tierra & bola d7 73.7 45.6 2.7 tierra & t 93 44 isopreno :: El caucho sale de un árbol: isopreno
- La celulosa de la madera y el almidón del pan son cadenas de glucosa. ^0
- El ADN también es un polímero. ^1
- Y las proteínas. ^2
- El caucho natural es una cadena de isopreno. ^3
ej: ¿Por qué el PET es un poliéster? || Se forma al unir un ácido con dos grupos $-\mathrm{COOH}$ y un alcohol con dos grupos $-\mathrm{OH}$. Cada unión es un enlace éster y suelta agua: es una condensación.
! Pensar que todos los plásticos se reciclan fundiéndolos: los termoestables no se funden.
> Relacionar la estructura de un polímero con sus propiedades y su uso.
parejas: Cada objeto, con su tipo de polímero | botella = termoplástico ; enchufe = termoestable ; goma elástica = elastómero ; madera = polímero natural
escribe: Explica por qué un termoplástico se puede reciclar fundiéndolo y un termoestable no. | Termoplástico: cadenas sueltas, unidas por fuerzas débiles ; Al calentar resbalan y al enfriar se fijan de nuevo ; Termoestable: cadenas unidas por enlaces covalentes en red ; Al calentarlo mucho se quema en vez de fundirse
* ¿Qué plástico se puede fundir y moldear otra vez? | Un termoplástico => Sus cadenas no están unidas entre sí. | Un termoestable => Se quema antes de fundir. | Un caucho vulcanizado => Sus cadenas están unidas por puentes.
* ¿Por qué el polietileno de alta densidad es más rígido? | Porque sus cadenas son rectas y se empaquetan => Cuanto más juntas, más fuerza entre ellas. | Porque su monómero es distinto => Los dos vienen del eteno. | Porque conserva los dobles enlaces => Se abren todos al formarse la cadena.
* ¿Qué tipo de plástico es el mango de una sartén? | termoestable => No se funde con el calor. | termoplástico => Se ablandaría. | elastómero => Se estiraría.
* ¿De qué está hecha la celulosa? | de glucosa => Muchas unidas en cadena. | de aminoácidos => Son las piezas de las proteínas. | de eteno => Es la pieza del polietileno.
? ¿Qué diferencia un termoplástico de un termoestable? :: El termoplástico se ablanda con calor y se puede remoldear; el termoestable no.
? ¿Por qué cuesta reciclar algunos plásticos? :: Porque mezclan materiales o son termoestables, con enlaces entre cadenas.
? ¿Qué es un elastómero? :: Un polímero que se estira y recupera su forma, como el caucho.
`);
