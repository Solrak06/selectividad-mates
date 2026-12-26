TEMARIO_DE('dibujoaplicado', String.raw`
# aplicado | Tangencias: redondear y enlazar | Curvas que se tocan
idea: Detrás de casi todo objeto hay una curva que toca a otra sin que se note la unión.
## Mira cualquier objeto
% dib 100 56 | forma ambar 14,10 19,16 22,25 20,33 14,36 8,33 6,25 9,16 & t 14 44 huevo & t 14 49 ovoide | poli azul 32,18 44,18 44,32 32,32 & arco 32 25 7 90 270 azul & arco 44 25 7 -90 90 azul & t 38 44 pista & t 38 49 rectas y arcos | curva rojo 54,14 57,26 63,32 69,26 72,14 & linea 63 32 63 40 & bola 63 20 1.6 rojo & t 63 44 antena & t 63 49 parábola | arco 87 24 2 0 180 verde & arco 89 24 4 180 360 verde & arco 87 24 6 0 180 verde & arco 89 24 8 180 360 verde & arco 87 24 10 0 180 verde & t 87 44 concha & t 87 49 espiral
- Detrás de casi todo hay una curva que puedes **trazar**. ^3
- El truco está en que las piezas se unan sin que se note.
## Tocar sin cortar
% traza p O 50 24 n & c O 15 azul :: Una circunferencia y su centro | e=hz 39 rojo :: Una recta que la toca en un solo punto | pie T O e s & r O T verde & p _q 80 39 & recto T O _q :: El radio cae a 90°
- **Tangente**: toca en un punto y sigue de largo. ^1
- El radio que llega a ese punto es **perpendicular** a la recta. ^2
- Con esa regla se resuelve casi todo el tema.
## Redondear una esquina
% traza p V 26 46 so & p _h 88 46 & p _v 26 5 & h=r V _h azul & v=r V _v azul :: Una esquina que pincha | p _a 46 46 & p _b 26 26 & l=perp _a h fina & j=perp _b v fina & cota V _a 20 :: Dos paralelas, a 20 de cada lado | x O j l ne :: Donde se cortan está el centro | pie T1 O h s & pie T2 O v o & r O T1 trazos & r O T2 trazos :: Las perpendiculares dan los puntos de tangencia | a O T2 T1 rojo :: Y el arco entra y sale sin salto
- Es la esquina del icono de tu móvil. ^4
- Primero el **centro**, luego los **puntos de tangencia** y, al final, el arco. ^3
pre: Redondeas una esquina y el arco no llega a tocar los lados. ¿Qué te saltaste? | Los puntos de tangencia => Dicen dónde empieza y acaba el arco. | El repaso con tinta fina => Es lo último. | La medida del ángulo => La paralela a cada lado ya lo resuelve.
## Dos curvas que se dan la mano
% dib 100 56 | curva azul 8,40 20,40 30,36 38,28 & curva azul 38,28 44,14 56,10 & linea 30 38 46 16 rojo & bola 38 28 1.8 rojo & t 26 50 la misma tangente: ni se nota | curva naranja 62,40 74,40 82,34 & curva naranja 82,34 84,20 94,12 & bola 82 34 1.8 rojo & linea 74 40 90 28 rojo & linea 82 36 84 18 rojo & t 80 50 dos direcciones: hay un pico
- **Enlace**: en el punto de unión, las dos líneas comparten **tangente**. ^0
- Si no la comparten, el ojo lo nota al momento. ^1
! Entregar sin marcar centros y puntos de tangencia.
! Elegir el punto de unión a ojo: sale de unir los centros o de la perpendicular a la recta.
> Se pide la construcción a la vista: centros, puntos de tangencia y arco.
parejas: ¿Qué curva hay detrás? | Un huevo = ovoide ; Una pista de atletismo = rectas enlazadas con arcos ; Una antena parabólica = parábola ; Una concha de nautilo = espiral
orden: Redondear una esquina recta | paralelas a los lados, a la distancia del radio > centro donde se cortan > perpendiculares desde el centro > puntos de tangencia > arco
escribe: Redondea la esquina de un tablero en ángulo recto con radio 30 mm y escribe los pasos. | El centro está a 30 mm de los dos lados: paralelas a esa distancia ; Los puntos de tangencia salen con perpendiculares desde el centro ; Arco de un punto al otro
* Una recta toca una circunferencia en un punto. ¿Qué ángulo forma con el radio? | 90° => Siempre, en el punto de tangencia. | 45° => La cortaría en dos puntos. | 180° => Sería la prolongación del radio.
ver: traza p O 50 24 n & c O 15 azul & e=hz 39 rojo & pie T O e s | r O T verde & p _q 80 39 & recto T O _q ^0
* Al unir dos arcos se ve un pico. ¿Qué ha fallado? | no comparten tangente => El cambio de dirección se nota. | no tienen el mismo radio => Pueden tener radios distintos. | no tienen el mismo color => Eso no hace un pico.
* Para redondear una esquina recta con radio 10, ¿a cuánto está el centro de cada lado? | a 10 => Por eso se trazan paralelas a 10. | a 5 => El arco no llegaría a tocar. | a 20 => El arco sería mayor.
* ¿Qué se marca antes de trazar el arco? | dónde empieza y acaba => Son los puntos de tangencia. | cuánto mide de largo => La cota va al final. | hacia dónde da sombra => No hace falta.
? ¿Qué es una recta tangente a una circunferencia? :: La que la toca en un solo punto.
? ¿Qué condición tiene un enlace entre dos líneas? :: Que en el punto de unión las dos compartan tangente.
? ¿Qué ángulo forman una tangente y el radio en el punto de contacto? :: 90°.
? ¿Qué es un ovoide? :: Una curva cerrada con forma de huevo, con un solo eje de simetría.
? ¿Dónde está el centro de un arco que redondea una esquina recta? :: Donde se cortan dos paralelas a los lados, a una distancia igual al radio.
? ¿Qué curva tiene una antena parabólica? :: Una parábola: refleja la señal hacia su foco.
? ¿En qué orden se redondea una esquina con un arco? :: Primero el centro, luego los puntos de tangencia y al final el arco.
guia: Quieres redondear la esquina recta de un icono con un arco de radio 10.
ver: traza p V 26 46 so & p _h 88 46 & p _v 26 5 & h=r V _h azul & v=r V _v azul | p _a 46 46 & p _b 26 26 & l=perp _a h fina & j=perp _b v fina & x O j l ne & cota V _a 10 | pie T1 O h s & pie T2 O v o & r O T1 trazos & r O T2 trazos | a O T2 T1 rojo ^0
paso: ¿Dónde está el centro del arco? | a 10 de cada lado => Donde se cortan dos paralelas a los lados. | en la misma esquina => El arco no sería tangente. | en el centro del icono => Quedaría lejos de la esquina.
paso: ¿Dónde empieza y acaba el arco? | al pie de las perpendiculares => Son los puntos de tangencia. | donde quede más bonito => Se notaría el salto. | a 20 de la misma esquina => Con 90° son 10.
paso: ¿Qué trazas ahora? | el arco entre esos dos puntos => Con centro en O y radio 10. | la circunferencia entera => Sobra casi toda. | una recta entre los dos => Cortaría la esquina en chaflán.
fin: Paralelas, centro, perpendiculares y arco: el ejercicio más útil del curso.

# ovalo-espiral | Óvalo, espiral y pieza | Curvas que se tocan
idea: Cuatro arcos hacen un óvalo y dos centros, una espiral. Después, se cuenta la pieza con vistas.
## Un óvalo con cuatro arcos
% traza p A 20 27.5 o & p B 80 27.5 e & r A B :: El eje mayor | en O1 A B 0.3333 so & en O2 A B 0.6667 se & c1=c O1 A azul fina & c2=c O2 B azul fina :: Se parte en tres y se trazan dos circunferencias | x C c1 c2 1 n & x D c1 c2 2 s :: Se cortan en dos puntos | en T1 C O1 2 s & en T2 C O2 2 s & en T3 D O1 2 n & en T4 D O2 2 n & r C T1 trazos fina & r C T2 trazos fina & r D T3 trazos fina & r D T4 trazos fina :: Desde ellos, líneas por los centros | a C T1 T2 rojo & a D T3 T4 rojo & a O1 T1 T3 rojo & a O2 T2 T4 rojo :: Cuatro arcos que enlazan
- El **óvalo** son arcos de circunferencia enlazados. ^4
- La **elipse** no tiene ni un arco: nace de dos focos.
## Una espiral con dos centros
% dib 100 56 | bola 48 27 1 rojo & bola 52 27 1 rojo & linea 20 27 84 27 & t 50 53 dos centros | arco 48 27 4 0 180 azul | arco 52 27 8 180 360 azul | arco 48 27 12 0 180 azul | arco 52 27 16 180 360 azul | arco 48 27 20 0 180 azul
- Medias vueltas: una con cada centro. ^2
- El radio crece cada vez lo que separa los dos centros. ^5
pre: En una espiral de dos centros separados 10 mm, la primera media vuelta tiene radio 10. ¿Y la segunda? | 20 mm => Crece lo que separa los centros. | 10 mm => Entonces cerraría un círculo. | 100 mm => Se suma, no se multiplica.
## El mismo mueble, dicho de otras maneras
% pieza 3 1 1 / 3 1 1 / 3 1 1 | iso :: Isométrica: se entiende de un vistazo | vistas :: Vistas: se puede medir y fabricar
@ sombras
- La **perspectiva** convence; las **vistas** mandan en el taller. ^1
! Llamar elipse a un óvalo: el óvalo son arcos de circunferencia; la elipse no tiene ninguno.
> Trazado geométrico de una pieza y su representación en perspectiva.
nombra: Las tres vistas | 3 | alzado ; planta ; perfil izquierdo
orden: Óvalo a partir del eje mayor | Divide el eje en tres partes iguales > Dos circunferencias de radio un tercio > Se cortan en dos puntos > Une esos puntos con los centros y prolonga > Arcos grandes entre los puntos de tangencia
clasifica: ¿Cónica o no? | Cónica: elipse, parábola, hipérbola ; No cónica: óvalo, espiral, ovoide
escribe: Dibuja un óvalo de eje mayor 90 mm y una espiral de dos centros, y explica la diferencia con la elipse. | Óvalo: arcos de circunferencia tangentes ; Divides el eje en tres partes y usas dos circunferencias que se cortan ; Espiral: arcos que cambian de centro y de radio ; La elipse no tiene arcos de circunferencia: cumple una suma de distancias
* ¿Con qué se construye un óvalo? | con arcos de circunferencia => Cuatro, enlazados. | con dos focos y un hilo => Así sale la elipse. | con segmentos muy cortos => Sería un polígono.
* Una espiral tiene los dos centros a 5 mm. ¿Cuántos milímetros crece el radio en cada media vuelta? | 5 => Lo que separa los dos centros. | 10 => Es lo que crece en una vuelta entera. | 2,5 => Se suma la distancia completa.
* La curva de una antena parabólica, ¿es una cónica? | es una cónica => La parábola lo es. | es un óvalo => No tiene arcos. | es una espiral => No da vueltas.
* ¿Qué dibujo entiende mejor quien va a fabricar un mueble? | las vistas acotadas => Llevan todas las medidas. | la perspectiva => Convence, pero no se mide bien. | la foto => No lleva medidas.
? ¿Qué diferencia un óvalo de una elipse? :: El óvalo se hace con arcos de circunferencia; la elipse, con dos focos y sin arcos.
? ¿Cómo se traza una espiral de dos centros? :: Con semicircunferencias, cambiando de centro en cada una y aumentando el radio.
? En una espiral de dos centros, ¿cuánto crece el radio en cada media vuelta? :: Lo que separa los dos centros.

# trazado-examen | El trazado del examen, paso a paso | Curvas que se tocan
idea: Primero los ejes, luego lo que te dan y al final los enlaces.
## Leer la figura antes de tocar el compás
% traza p _a 50 2 & p _b 50 53 & r _a _b trazos :: Ejes: ¿es simétrica? | p O 50 36 se & c O 11 azul & p Q 50 13 se & c Q 6 azul :: Lo que ya se sabe: centros y radios dados | p T 60.7 33.6 e & p S 55.9 11.7 e & r T S rojo & p _t 39.3 33.6 & p _s 44.1 11.7 & r _t _s rojo :: Lo que falta: los enlaces
- Primero, los **ejes** de simetría. ^0
- Luego lo que el enunciado **da**. ^1
- Los **enlaces** quedan para el final: de lo seguro a lo dudoso. ^2
## Un arco entre una recta y una circunferencia
% traza s=hz 44 azul & p A 66 26 e & c A 12 azul :: Datos: una recta y una circunferencia de radio 12 | t 22 10 radio del enlace: 10 & l=hz 34 trazos :: Paralela a la recta, a 10 | c1=c A 22 trazos :: Circunferencia de radio 12 + 10 | x O l c1 1 no :: Donde se cortan, el centro | pie T O s s & r O T verde & r O A verde & x U cA O-A cerca:O ne :: Los puntos de tangencia | a O T U rojo :: Y el arco
- El centro tiene que estar a **10** de la recta: paralela. ^1
- Y a **12 + 10** del otro centro: circunferencia auxiliar. ^2
- El corte es el **centro**. ^3
- Marca los **puntos de tangencia** antes del arco. ^4
pre: Un arco de radio 8 toca una recta. ¿Dónde está su centro? | En una paralela a 8 mm => Todos los puntos de ahí sirven. | En la propia recta => El arco la cortaría. | En una paralela a 16 mm => Ese es el diámetro.
## El ovoide: un huevo con cuatro arcos
% traza p O 38 27 s & c O 15 azul & p _z 80 27 & R O _z trazos :: Una circunferencia y su eje | p A 38 12 n & p B 38 42 s & r A B :: El diámetro perpendicular | p C 53 27 se & R A C trazos & R B C trazos :: Desde A y B, por C | c2=c A B fina trazos & c3=c B A fina trazos :: Dos circunferencias grandes, de radio AB | x D c2 A-C cerca:C se & x E c3 B-C cerca:C ne :: Donde las rectas las cortan, los puntos de unión | p _w 23 27 & a O A _w rojo & a O _w B rojo & a A B D rojo & a B A E rojo & a C D E rojo :: Y la punta, con centro en C
- Medio círculo da la parte ancha. ^0
- Desde **A** y **B**, dos arcos grandes. ^3
- Con centro en **C**, la punta. ^5
! Trazar un arco sin haber marcado el punto de tangencia: el lápiz se pasa y el enlace queda roto.
> En Madrid, el trazado geométrico vale tres puntos.
escribe: Explica el orden para resolver un trazado de examen con enlaces. | Analizas: qué está dado y qué se busca ; Centros y puntos de tangencia antes que los arcos ; Recta y circunferencia: el centro está a $r$ de la recta y a $R+r$ del otro centro ; Líneas auxiliares finas y resultado grueso
* ¿Qué trazas primero en una figura simétrica? | el eje => Todo se mide desde él. | el arco más grande => Puede depender de otros. | las cotas => Van al final.
* Dos arcos se enlazan. ¿Qué tres puntos están en línea recta? | los dos centros y el punto de unión => Es la condición de tangencia. | los extremos de los arcos => No tienen por qué. | el centro y las dos puntas => Tampoco.
* Arco de radio 10 que toca por fuera a una circunferencia de radio 12. ¿A qué distancia están los centros? | 22 => Por fuera, los radios se suman. | 2 => Sería por dentro. | 10 => Faltaría el otro radio.
* ¿Cuántos ejes de simetría tiene un ovoide? | uno => Tiene una punta y una parte ancha. | dos => Es el caso del óvalo. | ninguno => Los dos lados son iguales.
? En un trazado, ¿dónde está el centro de un arco de radio 10 tangente a una recta? :: En una paralela a la recta, a distancia 10.
? Si un arco enlaza por fuera con una circunferencia, ¿los radios se suman o se restan? :: Se suman: el centro está a la suma de los dos radios.
? ¿Qué diferencia hay entre un óvalo y un ovoide? :: El óvalo tiene dos ejes de simetría; el ovoide, uno solo.
guia: Enlaza con un arco de radio 8 una circunferencia de radio 14 y otra de radio 10, por fuera.
ver: traza p A 32 34 s & c A 14 azul & p B 66 34 s & c B 10 azul & t 50 8 radio del enlace: 8 ^0
paso: ¿A qué distancia de A está el centro del arco? | 22 => 14 + 8, por fuera. | 6 => Sería por dentro. | 14 => Es solo el primer radio.
paso: ¿Y a qué distancia de B? | 18 => 10 + 8. | 2 => Sería por dentro. | 10 => Es solo el segundo radio.
paso: ¿Dónde pinchas el compás para el arco? | donde se cortan las auxiliares => Cumple las dos distancias. | en el punto medio de AB => No está a 22 y a 18. | en el centro de la primera => Ese arco ya está hecho.
fin: Auxiliares de 22 y 18, su corte es el centro, y los puntos de tangencia están en las rectas que lo unen con A y con B.

# poligonos-escala | Polígonos, escala y entrega | Curvas que se tocan
idea: El radio cabe seis veces, Tales cambia el tamaño y la construcción no se borra.
## Polígonos con compás
% traza p O 50 29 s & c O 18 azul & p A 50 11 n :: Una circunferencia y un punto | c1=c A O fina trazos & x B cO c1 2 ne & x F cO c1 1 no :: Pincha en A con el mismo radio | pol C O 18 330 se & pol D O 18 270 s & pol E O 18 210 so & r A B rojo & r B C rojo & r C D rojo & r D E rojo & r E F rojo & r F A rojo :: Seis veces: el hexágono | r A C verde & r C E verde & r E A verde :: Uno sí y uno no: el triángulo
- Pincha con el **mismo radio**. ^1
- Cabe **seis** veces: hexágono. ^2
- Uno sí y uno no: **triángulo** equilátero. ^3
## Cambiar de escala sin calcular
% traza p V 10 48 so & p A 90 48 & r V A & p _b 82 12 & r V _b :: Un ángulo cualquiera | p C 40 48 s & p D 55 48 s & et C 0 -4 2 & et D 0 -4 3 :: En un lado, 2 partes y 3 partes | llev E V _b 26 n & r C E verde :: La medida del dibujo, en el otro lado | l=par D C-E verde & x F l V-_b n :: Paralela: VF mide 3/2 de VE
- Es el teorema de **Tales** hecho herramienta. ^1
- En un lado, la **razón**; en el otro, tus medidas. ^2
- Cada **paralela** da la medida nueva. ^3
pre: Quieres pasar un dibujo a escala 3:5 sin calculadora. ¿Qué pones en el lado de la razón? | 3 y 5 => Las paralelas hacen el resto. | Las medidas del dibujo => Van en el otro lado. | El resultado => Es lo que buscas.
## Lo que se entrega
% traza p _a 50 2 & p _b 50 53 & r _a _b trazos fina & p O 50 36 se & c O 11 fina & p Q 50 13 se & c Q 6 fina & p _T 60.7 33.6 & p _S 55.9 11.7 & p _U 39.3 33.6 & p _V 44.1 11.7 & R _T _S fina & R _U _V fina :: Construcción: línea fina y visible | r _T _S azul & r _U _V azul & re _T-_S azul & re _U-_V azul & p _W 50 47 & b1=a O _T _W azul & b3=a O _W _U azul & b2=a Q _V _S azul & re b1 azul & re b2 azul & re b3 azul :: Resultado: línea gruesa | p T1 60.7 33.6 e & p T2 55.9 11.7 e & p T3 39.3 33.6 o & p T4 44.1 11.7 o :: Tangencias: marcadas | t 84 48 E 1:2 :: Escala: indicada
- La construcción **no se borra**. ^0
- El resultado, más **grueso**. ^1
- Puntos de tangencia, con una marca. ^2
- Y la **escala**, escrita. ^3
! Borrar las líneas auxiliares: demuestran cómo lo has hecho.
> Se valora la limpieza: construcción fina, resultado grueso y puntos marcados.
orden: Un trazado con enlaces | ejes > circunferencias conocidas > centros de enlace > puntos de tangencia > arcos > repaso con línea gruesa
orden: Un triángulo equilátero con compás | trazar la circunferencia > llevar el radio seis veces > unir uno sí y uno no
escribe: Dibuja un hexágono de 40 mm de lado y amplíalo a escala 3:2. | Radio igual al lado: el compás da los seis vértices ; Escala 3:2: 40 pasa a 60 mm ; Escala gráfica o Tales para no calcular ; Entregas limpio, con datos y trazado auxiliar visible
* Una figura se pide a escala 2:1. ¿Qué pasa con sus ángulos? | siguen igual => La escala solo cambia longitudes. | se duplican => Cambiaría la forma. | se reducen a la mitad => También la cambiaría.
* ¿Cuántas veces cabe el radio alrededor de su circunferencia, como cuerda? | seis => Sale el hexágono. | cinco => El pentágono pide otra construcción. | ocho => El octógono pide otra construcción.
* Una figura se amplía a escala 2:1. ¿Qué pasa con un lado de 3 cm? | mide 6 cm => Todos los lados se duplican. | mide 1,5 cm => Sería reducir. | mide 3 cm => Los lados sí cambian.
* ¿Cómo se deja el resultado final de un trazado? | con línea gruesa => Se distingue de la construcción. | con línea de trazos => Es la de lo oculto. | con color rojo => No hace falta.
? ¿Por qué el hexágono se dibuja solo con el compás? :: Porque su lado mide lo mismo que el radio.
? ¿Qué teorema permite cambiar de escala con paralelas? :: El de Tales.
? ¿Se borran las líneas de construcción en un trazado de examen? :: No: van finas y a la vista, porque puntúan.

# modulos | Piezas que llenan el plano | Módulos y mosaicos
idea: Alrededor de un punto hay 360°. Y lo que quitas de un lado, lo pones en el de enfrente.
## Tres que encajan y uno que no
% mosaico triangulo | cuadrado | hexagono | pentagono
- Alrededor de un punto hay **360°**. ^0
- **Triángulo, cuadrado y hexágono** los llenan justos: 60, 90 y 120. ^2
- El **pentágono** deja un hueco. ^3
## Cuatro maneras de repetir
% isometria traslacion | giro | simetria | deslizada
- **Traslación**: se desplaza. ^0
- **Giro**: da vueltas alrededor de un punto. ^1
- **Simetría axial**: se refleja. ^2
- **Deslizamiento**: se refleja y avanza, como las huellas en la arena. ^3
- Ninguna cambia la forma ni el tamaño: son **isometrías**.
pre: Un azulejo pasa a otro sitio sin girar ni reflejarse. ¿Qué movimiento es? | Traslación => Solo se desplaza. | Giro => Daría vueltas alrededor de un punto. | Simetría axial => Se vería como en un espejo.
@ modulo
## Lo que quitas, lo pones
% tesela cuadrado | corta | mueve | llena
- Recorta un trozo de un lado y pégalo en el de enfrente. ^2
- El área no cambia, así que sigue llenando el plano. ^3
- Así trabajaba **M. C. Escher** con pájaros y peces.
! Repetir el módulo sin comprobar cómo encajan los bordes.
> Se pide diseñar un módulo y repetirlo indicando el movimiento.
clasifica: ¿Cubre el plano él solo? | Sí: triángulo equilátero, cuadrado, hexágono regular ; No: pentágono regular, octógono regular
orden: Una tesela que encaja | cuadrado > recorta un trozo de un lado > pégalo en el lado opuesto > comprueba que el área no cambia > repítela sin huecos
escribe: Explica qué polígonos regulares llenan el plano solos y diseña un módulo a partir del cuadrado. | Triángulo, cuadrado y hexágono ; Sus ángulos suman $360^\circ$ en cada vértice; los del pentágono no ; Repetir por traslación, giro, simetría o deslizamiento ; Lo que recortas de un lado lo pones en el opuesto
* ¿Por qué el octógono regular no llena el plano él solo? | su ángulo, 135°, no divide a 360° => Hace falta añadir cuadrados. | tiene demasiados lados => El hexágono tiene seis y sí sirve. | sus lados no son iguales => Es regular.
* Unas huellas en la arena: izquierda, derecha, izquierda. ¿Qué movimiento es? | deslizamiento => Refleja y avanza. | giro => No hay un centro. | traslación => Todos los pies serían iguales.
ver: isometria deslizada ^0
* Recortas un triángulo de un lado y lo pegas en el lado opuesto. ¿Qué pasa con el área? | sigue igual => Quitas y pones lo mismo. | se hace menor => Has vuelto a pegar el trozo. | se hace mayor => No has añadido nada nuevo.
* ¿Cuántos hexágonos regulares caben alrededor de un punto? | tres => 120 por 3 son 360. | cuatro => Serían 480. | seis => Son los triángulos los que caben seis veces.
? ¿Qué movimientos conservan forma y tamaño? :: Las isometrías: traslación, giro, simetría y deslizamiento.
? ¿Qué polígonos regulares cubren el plano por sí solos? :: El triángulo equilátero, el cuadrado y el hexágono.
? ¿Por qué el pentágono regular no cubre el plano? :: Porque su ángulo, 108°, no divide a 360°.
? ¿Qué es un deslizamiento en el plano? :: Una simetría axial seguida de una traslación, como las huellas al andar.
? ¿Cómo se deforma una tesela para que siga encajando? :: Se recorta un trozo de un lado y se pega en el lado opuesto: el área no cambia.
? ¿Cuánto suman los ángulos de las teselas que se juntan en un punto? :: 360°, ni más ni menos.

# red-modular | La Alhambra, la red modular y las ilusiones | Módulos y mosaicos
idea: El hueso nazarí gira 90°, cuatro azulejos hacen un círculo y un triángulo no puede existir.
## El hueso de la Alhambra
% dib 100 56 | poli azul 38,16 62,16 62,40 38,40 & t 50 53 un cuadrado | ! poli azul 28,17 32,13 44,13 48,17 44,21 44,33 48,37 44,41 32,41 28,37 32,33 32,21 & t 50 53 quitas a los lados y pones arriba y abajo | poli ambar 68,17 72,21 72,33 68,37 64,33 52,33 48,37 44,33 44,21 48,17 52,21 64,21 | ! poli azul 8,5 10.8,2.2 19.2,2.2 22,5 19.2,7.8 19.2,16.2 22,19 19.2,21.8 10.8,21.8 8,19 10.8,16.2 10.8,7.8 & poli ambar 22,19 24.8,21.8 24.8,30.2 22,33 19.2,30.2 10.8,30.2 8,33 5.2,30.2 5.2,21.8 8,19 10.8,21.8 19.2,21.8 & poli azul 8,33 10.8,30.2 19.2,30.2 22,33 19.2,35.8 19.2,44.2 22,47 19.2,49.8 10.8,49.8 8,47 10.8,44.2 10.8,35.8 & poli ambar 36,5 38.8,7.8 38.8,16.2 36,19 33.2,16.2 24.8,16.2 22,19 19.2,16.2 19.2,7.8 22,5 24.8,7.8 33.2,7.8 & poli azul 22,19 24.8,16.2 33.2,16.2 36,19 33.2,21.8 33.2,30.2 36,33 33.2,35.8 24.8,35.8 22,33 24.8,30.2 24.8,21.8 & poli ambar 36,33 38.8,35.8 38.8,44.2 36,47 33.2,44.2 24.8,44.2 22,47 19.2,44.2 19.2,35.8 22,33 24.8,35.8 33.2,35.8 & poli azul 36,5 38.8,2.2 47.2,2.2 50,5 47.2,7.8 47.2,16.2 50,19 47.2,21.8 38.8,21.8 36,19 38.8,16.2 38.8,7.8 & poli ambar 50,19 52.8,21.8 52.8,30.2 50,33 47.2,30.2 38.8,30.2 36,33 33.2,30.2 33.2,21.8 36,19 38.8,21.8 47.2,21.8 & poli azul 36,33 38.8,30.2 47.2,30.2 50,33 47.2,35.8 47.2,44.2 50,47 47.2,49.8 38.8,49.8 36,47 38.8,44.2 38.8,35.8 & poli ambar 64,5 66.8,7.8 66.8,16.2 64,19 61.2,16.2 52.8,16.2 50,19 47.2,16.2 47.2,7.8 50,5 52.8,7.8 61.2,7.8 & poli azul 50,19 52.8,16.2 61.2,16.2 64,19 61.2,21.8 61.2,30.2 64,33 61.2,35.8 52.8,35.8 50,33 52.8,30.2 52.8,21.8 & poli ambar 64,33 66.8,35.8 66.8,44.2 64,47 61.2,44.2 52.8,44.2 50,47 47.2,44.2 47.2,35.8 50,33 52.8,35.8 61.2,35.8 & poli azul 64,5 66.8,2.2 75.2,2.2 78,5 75.2,7.8 75.2,16.2 78,19 75.2,21.8 66.8,21.8 64,19 66.8,16.2 66.8,7.8 & poli ambar 78,19 80.8,21.8 80.8,30.2 78,33 75.2,30.2 66.8,30.2 64,33 61.2,30.2 61.2,21.8 64,19 66.8,21.8 75.2,21.8 & poli azul 64,33 66.8,30.2 75.2,30.2 78,33 75.2,35.8 75.2,44.2 78,47 75.2,49.8 66.8,49.8 64,47 66.8,44.2 66.8,35.8 & poli ambar 92,5 94.8,7.8 94.8,16.2 92,19 89.2,16.2 80.8,16.2 78,19 75.2,16.2 75.2,7.8 78,5 80.8,7.8 89.2,7.8 & poli azul 78,19 80.8,16.2 89.2,16.2 92,19 89.2,21.8 89.2,30.2 92,33 89.2,35.8 80.8,35.8 78,33 80.8,30.2 80.8,21.8 & poli ambar 92,33 94.8,35.8 94.8,44.2 92,47 89.2,44.2 80.8,44.2 78,47 75.2,44.2 75.2,35.8 78,33 80.8,35.8 89.2,35.8 & t 50 55 el hueso nazarí
- Dos bocados a los lados, los mismos arriba y abajo. ^1
- La siguiente pieza va girada **90°**. ^2
- Y la pared se llena sola. ^3
- En la **Alhambra** hay también **pajaritas**: nacen de un triángulo.
## Cuatro azulejos, un círculo
% dib 100 56 | poli #f4ead6 32,10 50,10 50,28 32,28 & poli #f4ead6 50,10 68,10 68,28 50,28 & poli #f4ead6 32,28 50,28 50,46 32,46 & poli #f4ead6 50,28 68,28 68,46 50,46 & punt 50 10 50 46 & punt 32 28 68 28 & arco 50 28 11 90 180 azul & arco 68 28 11 90 180 azul & arco 50 46 11 90 180 azul & arco 68 46 11 90 180 azul & t 50 52 todos iguales | ! poli #f4ead6 32,10 50,10 50,28 32,28 & poli #f4ead6 50,10 68,10 68,28 50,28 & poli #f4ead6 32,28 50,28 50,46 32,46 & poli #f4ead6 50,28 68,28 68,46 50,46 & punt 50 10 50 46 & punt 32 28 68 28 & arco 50 28 11 90 180 rojo & arco 50 28 11 0 90 rojo & arco 50 28 11 270 360 rojo & arco 50 28 11 180 270 rojo & t 50 52 cada uno, girado 90°
- El mismo azulejo, dos suelos distintos. ^1
- Un **módulo** más una **regla de movimiento**: eso es una red modular.
## Un triángulo que no puede existir
% dib 100 56 | poli azul 11.2,38.5 14.4,44 52.8,44 36.8,16.3 33.6,21.8 43.2,38.5 | poli ambar 52.8,44 56,38.5 36.8,5.2 20.8,32.9 27.2,32.9 36.8,16.3 | poli rojo 36.8,5.2 30.4,5.2 11.2,38.5 43.2,38.5 40,32.9 20.8,32.9 & t 84 14 cada esquina & t 84 19 es posible | t 84 32 las tres & t 84 37 juntas, no
- El triángulo de **Penrose**. ^2
- Tapa una esquina con el dedo: todo encaja. Quita el dedo: ya no. ^3
pre: Tapas una esquina del triángulo de Penrose y parece normal. ¿Qué demuestra? | Que cada parte es posible => Lo imposible es juntarlas. | Que está mal dibujado => Está dibujado con toda la intención. | Que es un triángulo rectángulo => El truco no está en los ángulos.
## Paralelas que se tuercen
% dib 100 56 | linea 6 14 94 14 & linea 6 28 94 28 & linea 6 42 94 42 & t 50 51 tres rectas paralelas | linea 9.5 10 14.5 18 & linea 17.5 10 22.5 18 & linea 25.5 10 30.5 18 & linea 33.5 10 38.5 18 & linea 41.5 10 46.5 18 & linea 49.5 10 54.5 18 & linea 57.5 10 62.5 18 & linea 65.5 10 70.5 18 & linea 73.5 10 78.5 18 & linea 81.5 10 86.5 18 & linea 14.5 24 9.5 32 & linea 22.5 24 17.5 32 & linea 30.5 24 25.5 32 & linea 38.5 24 33.5 32 & linea 46.5 24 41.5 32 & linea 54.5 24 49.5 32 & linea 62.5 24 57.5 32 & linea 70.5 24 65.5 32 & linea 78.5 24 73.5 32 & linea 86.5 24 81.5 32 & linea 9.5 38 14.5 46 & linea 17.5 38 22.5 46 & linea 25.5 38 30.5 46 & linea 33.5 38 38.5 46 & linea 41.5 38 46.5 46 & linea 49.5 38 54.5 46 & linea 57.5 38 62.5 46 & linea 65.5 38 70.5 46 & linea 73.5 38 78.5 46 & linea 81.5 38 86.5 46 | t 50 55 siguen siendo paralelas
- Las rayas cortas engañan al ojo. ^1
- El ***op art*** hace cuadros enteros con este truco. Mídelo con una regla. ^2
! Llamar mosaico a cualquier repetición: en un mosaico no quedan huecos ni solapes.
> Diseñar un módulo y su red, indicando los movimientos.
escribe: Explica cómo se construye el «hueso» de la Alhambra. | Parte de un cuadrado de la red ; Recortas dos trapecios de dos lados opuestos ; Los giras y los pones en los otros dos ; El área no cambia y las piezas encajan alternando su posición
* ¿Qué giro lleva cada hueso nazarí respecto al de al lado? | 90° => Uno de pie y otro tumbado. | 45° => Dejaría huecos. | 180° => Quedaría igual que antes.
* Un azulejo lleva un cuarto de círculo en una esquina. ¿Qué forman cuatro? | un círculo => Si giras cada uno 90°. | una espiral => El radio no crece. | un cuadrado => Las curvas miran al centro.
* ¿Qué busca el *op art*? | engañar al ojo => Las líneas paralelas parecen torcidas. | contar una historia => No es narrativo. | copiar la realidad => Es geometría.
* El triángulo de Penrose tiene tres esquinas correctas. ¿Qué es imposible? | las tres juntas => Cada una por separado sí existe. | cada esquina sola => Tapa dos y encaja. | dibujarlo => Se dibuja sin problema.
? ¿Qué es una red modular? :: La trama geométrica sobre la que se repite un módulo.
? ¿Qué es el hueso nazarí? :: Una tesela de la Alhambra que nace de un cuadrado, quitando dos trozos y añadiéndolos en los otros lados.
? ¿Qué es el triángulo de Penrose? :: Una figura imposible: cada esquina parece correcta, pero el conjunto no puede construirse.
guia: Diseñas un azulejo cuadrado para que cuatro juntos formen un círculo.
ver: dib 100 56 | poli #f4ead6 32,10 50,10 50,28 32,28 & t 50 52 un azulejo | arco 50 28 11 90 180 azul | poli #f4ead6 50,10 68,10 68,28 50,28 & poli #f4ead6 32,28 50,28 50,46 32,46 & poli #f4ead6 50,28 68,28 68,46 50,46 & arco 50 28 11 90 180 azul & arco 50 28 11 0 90 rojo & arco 50 28 11 270 360 verde & arco 50 28 11 180 270 naranja ^0
paso: ¿Qué dibujas en cada uno? | un cuarto de circunferencia => En una esquina: al girar, los cuatro se unen. | un círculo entero en el centro => Saldrían cuatro. | una diagonal de lado a lado => Formaría un rombo.
paso: ¿Qué movimiento usas? | giros de 90° => Alrededor de la esquina común. | traslaciones => Los arcos no se encontrarían. | una sola simetría => Solo colocaría dos.
fin: Un módulo, cuatro giros, mil suelos distintos.

# espacio-luces | Isométrica o cónica | Perspectiva, cuerpos y sombras
idea: Una para medir el mueble, otra para creerte la habitación.
## Un mueble, para medirlo
% axo iso | caballera
- **Isométrica**: los tres ejes a 120°. Buena para muebles. ^0
- **Caballera**: un frente se ve tal cual es. ^1
- En las dos, las líneas paralelas siguen paralelas.
## Una habitación, para creérsela
% fuga frontal | oblicua
- **Cónica frontal**: pasillos y salas. ^0
- **Cónica oblicua**: edificios en esquina. ^1
- Un rascacielos mirado desde el suelo tiene **tres** fugas.
## Tus ojos mandan
% dib 100 56 | poli papel 8,6 92,6 92,48 8,48 & punt 8 20 92 20 rojo & fig 30 32 30 azul persona & t 62 16 de pie: 1,60 m | ! poli papel 8,6 92,6 92,48 8,48 & punt 8 31 92 31 rojo & caja 30 43 12 8 tierra & fig 30 33 22 azul persona & t 62 27 en una silla: más bajo
- El **horizonte** va a la altura de los ojos de quien mira. ^0
- Si se sienta, baja con él. ^1
- Decídelo antes de trazar nada.
pre: Dibujas una cocina para alguien que va en silla de ruedas. ¿Dónde pones el horizonte? | En sus ojos => Más bajo que el de alguien de pie. | En el techo => Sería mirar desde arriba. | En el suelo => Nadie mira desde ahí.
## Un círculo tumbado
% dib 100 56 | poli papel 14,12 42,12 42,40 14,40 & forma azul 28,12 37.9,16.1 42,26 37.9,35.9 28,40 18.1,35.9 14,26 18.1,16.1 & t 28 48 de frente: un círculo | poli papel 74,12 98,26 74,40 50,26 & forma azul 62,19 74,16 86,19 91,26 86,33 74,36 62,33 57,26 & t 74 48 en isométrica: un óvalo
- El cuadrado se vuelve **rombo** y el círculo, **óvalo**. ^1
- Toca los cuatro lados justo en su punto medio.
! Usar la cónica para dar medidas: lo que está lejos se acorta.
clasifica: ¿Qué sistema elegirías? | Para medir: un mueble, una pieza de máquina ; Para ambientar: el interior de una sala, una calle con edificios
escribe: Explica cuándo usarías isométrica y cuándo cónica para un proyecto de interior. | Isométrica: se puede medir sobre los ejes; explica cómo es un mueble ; Cónica: parece lo que ve el ojo; vende el ambiente ; El horizonte se pone a la altura de los ojos ; Un círculo tumbado se ve como un óvalo o una elipse
* Dibujas un sofá para que alguien lo mida. ¿Qué sistema usas? | isométrica => Las medidas se toman sobre los ejes. | cónica oblicua => Lo lejano se ve más pequeño. | cónica frontal => Solo la cara de delante guarda la proporción.
* Dibujas una sala vista por un niño. ¿Qué cambia? | el horizonte baja => Va a la altura de sus ojos. | el horizonte sube => Subiría con alguien más alto. | las fugas desaparecen => Siguen ahí.
* Miras un edificio por la esquina. ¿Cuántos puntos de fuga hay? | dos => Es una cónica oblicua. | uno => Sería mirarlo de frente. | tres => Haría falta mirar hacia arriba.
* ¿Cómo se ve una circunferencia dibujada en isométrica? | como un óvalo => El cuadrado que la rodea es un rombo. | como un círculo => Solo de frente. | como un cuadrado => No cambia tanto.
? ¿Dónde está la línea de horizonte de un interior? :: A la altura de los ojos: a 1,60 m si estás de pie, más baja si estás sentado.
? ¿Cómo se ve una circunferencia en isométrica? :: Como un óvalo dentro de un rombo.
? ¿Cuántos puntos de fuga tiene un rascacielos visto desde el suelo? :: Tres.

# poliedros-sombras | Poliedros, cúpulas y sombras | Perspectiva, cuerpos y sombras
idea: Solo hay cinco cuerpos perfectos. Y la sombra cae donde el rayo se encuentra con el suelo.
## Cinco cuerpos perfectos
% cuerpos tetra | cubo | octa | dode | ico
- Todas las caras iguales y los vértices iguales: **sólidos platónicos**. ^4
## ¿Por qué solo cinco?
% dib 100 56 | poli azul 16,24 16,14 24.7,19 & poli ambar 16,24 24.7,19 24.7,29 & poli rojo 16,24 24.7,29 16,34 & t 16 44 3: 180° & t 16 49 tetraedro | poli azul 40,24 40,14 48.7,19 & poli ambar 40,24 48.7,19 48.7,29 & poli rojo 40,24 48.7,29 40,34 & poli verde 40,24 40,34 31.3,29 & t 40 44 4: 240° & t 40 49 octaedro | poli azul 64,24 64,14 72.7,19 & poli ambar 64,24 72.7,19 72.7,29 & poli rojo 64,24 72.7,29 64,34 & poli verde 64,24 64,34 55.3,29 & poli lila 64,24 55.3,29 55.3,19 & t 64 44 5: 300° & t 64 49 icosaedro | poli azul 88,24 88,14 96.7,19 & poli ambar 88,24 96.7,19 96.7,29 & poli rojo 88,24 96.7,29 88,34 & poli verde 88,24 88,34 79.3,29 & poli lila 88,24 79.3,29 79.3,19 & poli naranja 88,24 79.3,19 88,14 & t 88 44 6: 360° & t 88 49 plano
- Para doblar un vértice hace falta **hueco**: menos de 360°. ^2
- Con seis triángulos ya no hay hueco: queda plano. ^3
- Con cuadrados solo caben tres; con pentágonos, tres. Total: cinco cuerpos.
## Una cúpula de triángulos
% dib 100 56 | linea 16 44 18.6 44 & linea 18.6 44 26 44 & linea 26 44 37 44 & linea 37 44 50 44 & linea 50 44 63 44 & linea 63 44 74 44 & linea 74 44 81.4 44 & linea 81.4 44 84 44 & linea 20 28 22.3 28 & linea 22.3 28 28.8 28 & linea 28.8 28 38.5 28 & linea 38.5 28 50 28 & linea 50 28 61.5 28 & linea 61.5 28 71.2 28 & linea 71.2 28 77.7 28 & linea 77.7 28 80 28 & linea 30 16.5 32.7 16.5 & linea 32.7 16.5 40 16.5 & linea 40 16.5 50 16.5 & linea 50 16.5 60 16.5 & linea 60 16.5 67.3 16.5 & linea 67.3 16.5 70 16.5 & linea 42.9 10.7 46.5 10.7 & linea 46.5 10.7 53.5 10.7 & linea 53.5 10.7 57.1 10.7 & linea 16 44 20 28 & linea 16 44 22.3 28 & linea 18.6 44 20 28 & linea 18.6 44 22.3 28 & linea 26 44 28.8 28 & linea 26 44 22.3 28 & linea 37 44 38.5 28 & linea 37 44 28.8 28 & linea 50 44 50 28 & linea 50 44 38.5 28 & linea 63 44 61.5 28 & linea 63 44 71.2 28 & linea 74 44 71.2 28 & linea 74 44 77.7 28 & linea 81.4 44 80 28 & linea 81.4 44 77.7 28 & linea 84 44 80 28 & linea 84 44 77.7 28 & linea 20 28 30 16.5 & linea 20 28 32.7 16.5 & linea 22.3 28 30 16.5 & linea 22.3 28 32.7 16.5 & linea 28.8 28 30 16.5 & linea 28.8 28 32.7 16.5 & linea 38.5 28 40 16.5 & linea 38.5 28 32.7 16.5 & linea 50 28 50 16.5 & linea 50 28 40 16.5 & linea 61.5 28 60 16.5 & linea 61.5 28 67.3 16.5 & linea 71.2 28 70 16.5 & linea 71.2 28 67.3 16.5 & linea 77.7 28 70 16.5 & linea 77.7 28 67.3 16.5 & linea 80 28 70 16.5 & linea 80 28 67.3 16.5 & linea 30 16.5 42.9 10.7 & linea 30 16.5 46.5 10.7 & linea 32.7 16.5 42.9 10.7 & linea 32.7 16.5 46.5 10.7 & linea 40 16.5 42.9 10.7 & linea 40 16.5 46.5 10.7 & linea 50 16.5 46.5 10.7 & linea 50 16.5 53.5 10.7 & linea 60 16.5 57.1 10.7 & linea 60 16.5 53.5 10.7 & linea 67.3 16.5 57.1 10.7 & linea 67.3 16.5 53.5 10.7 & linea 70 16.5 57.1 10.7 & linea 70 16.5 53.5 10.7 & t 50 52 ligera y muy resistente
- **Buckminster Fuller** partió las caras del **icosaedro** en triángulos más pequeños. ^0
- Es la **cúpula geodésica**: mucho espacio con poco material.
pre: ¿Por qué una cúpula geodésica aguanta tanto con barras tan finas? | Por sus triángulos => No cambian de forma. | Por su gran peso => Pesa muy poco. | Por el hormigón => Suele ser de barras ligeras.
## El sol y la bombilla
% sombra sol 45 | sol 20 | bombilla
- El **sol**: rayos paralelos, sombras paralelas. ^0
- Más bajo, sombra más larga. ^1
- La **bombilla**: los rayos salen de un punto y las sombras se abren. ^2
## Dónde cae la sombra
% dib 100 56 | poli #efe4c8 4,40 96,40 96,50 4,50 & linea 36 42 36 14 & t 36 9 poste & t 29 54 pie | ico 10 6 5 ambar sun & flecha 16 5.5 70 45 naranja & t 62 26 rayo | flecha 36 42 70 46 azul & t 60 54 su huella en el suelo | bola 71 46 2 rojo & t 86 36 aquí
- Hacen falta dos rectas: el **rayo** y su **proyección** en el suelo. ^2
- Donde se cortan, cae la sombra de la punta. ^3
! Poner cada sombra en una dirección.
> Representar un objeto de diseño en perspectiva, con sombras si se piden.
nombra: Poliedros regulares | 2 | tetraedro ; octaedro ; icosaedro ; plano
parejas: Caras | Tetraedro = 4 triángulos ; Cubo = 6 cuadrados ; Octaedro = 8 triángulos ; Dodecaedro = 12 pentágonos ; Icosaedro = 20 triángulos
clasifica: ¿Rayos paralelos o de un foco? | Paralelos: sol ; De un punto: vela, farola
escribe: Explica por qué solo hay cinco poliedros regulares y cómo cambia la sombra con el sol y con una bombilla. | En un vértice se juntan al menos tres caras y sus ángulos suman menos de $360^\circ$ ; Tetraedro, cubo, octaedro, dodecaedro e icosaedro ; Sol: rayos paralelos ; Bombilla: rayos que salen de un punto y sombra que se agranda
* ¿Cuántos triángulos equiláteros en un vértice dejan el papel plano? | seis => 6 · 60° = 360°. | cinco => Queda hueco: sale un icosaedro. | tres => Sale un tetraedro.
* ¿De qué cuerpo sale la cúpula geodésica? | del icosaedro => Se parten sus caras en triángulos. | del cubo => Daría una caja. | del tetraedro => Tiene muy pocas caras.
* El Sol baja hacia el horizonte. ¿Qué le pasa a tu sombra? | se alarga => El rayo llega más tumbado. | se acorta => Ocurre a mediodía. | desaparece => Solo de noche.
* ¿Qué forma la luz de una bombilla con las sombras de una mesa? | sombras que se abren => Los rayos salen de un punto. | sombras paralelas => Eso lo hace el Sol. | sombras iguales => Cambian con la distancia.
? ¿Qué es una cúpula geodésica? :: Una semiesfera hecha de triángulos, muy ligera y resistente.
? ¿Qué cinco sólidos platónicos hay? :: Tetraedro, cubo, octaedro, dodecaedro e icosaedro.
? ¿Por qué solo hay cinco sólidos platónicos? :: Porque los ángulos que se juntan en cada vértice deben sumar menos de 360°.
? ¿Cómo son las sombras que da el sol? :: Paralelas entre sí, porque sus rayos llegan paralelos.
? ¿Cuánto mide la sombra de un poste con el sol a 45°? :: Lo mismo que el poste.
guia: Un poste vertical de 2 m y un sol a 45°, con los rayos paralelos al cuadro.
ver: sombra sol 45 | sol 20 | bombilla ^0
paso num: ¿Cuántos metros mide la sombra? | 2 | m => A 45°, sombra y altura son iguales.
paso: El sol baja hacia el horizonte. ¿Qué hace la sombra? | se alarga => El rayo llega más tumbado. | se acorta => Eso pasa al mediodía. | se queda igual => Depende de la altura del sol.
paso: Cambias el sol por una bombilla cercana. ¿Cómo quedan las sombras? | abiertas en abanico => Los rayos salen de un punto. | paralelas entre sí => Eso es con el sol. | todas de 2 m => Cambian con la distancia al foco.
fin: Primero decide la luz; después, todas las sombras obedecen.

# conica-sombra | Perspectiva cónica con su sombra | Perspectiva, cuerpos y sombras
idea: Primero el suelo, luego las alturas y al final la sombra: en ese orden no hay sorpresas.
## Las cuatro líneas de partida
% dib 100 56 | linea 6 18 94 18 azul & t 84 14 línea de horizonte | linea 6 46 94 46 rojo & t 84 50 línea de tierra | bola 50 18 1.6 tinta & t 50 13 P, punto principal | cota 6 18 6 46 & t 18 32 altura de los ojos
- **Línea de tierra**: donde el cuadro toca el suelo. Ahí se mide de verdad. ^1
- **Horizonte**: a la altura de los ojos. ^0
- **Punto principal**: justo enfrente del ojo. ^2
- La distancia entre las dos líneas es la **altura de los ojos**. ^3
## Frontal: un punto de fuga
% dib 100 56 | linea 6 16 94 16 azul & linea 6 48 94 48 rojo & bola 50 16 1.6 tinta & t 50 11 P | bola 20 48 1.2 tinta & bola 44 48 1.2 tinta & punt 20 48 50 16 & punt 44 48 50 16 & t 32 53 ancho real | linea 84 16 20 48 ambar & bola 84 16 1.6 ambar & t 84 11 D | poli ambar 20,48 44,48 46.5,34.8 32.4,34.8
- Lo que se aleja va a **P**. ^1
- La profundidad se mide con el punto de **distancia**, D. ^2
- Donde la línea a D corta la fuga, ahí acaba el **cuadrado**. ^3
## Oblicua: dos puntos de fuga
% fuga oblicua | ojos | bajo
- La esquina, delante; las caras se van hacia **dos** fugas. ^0
- Las dos están en el **horizonte**. ^1
- Las verticales siguen verticales. ^2
pre: Una caja está de esquina y dibujas sus aristas verticales. ¿Cómo quedan? | Verticales => Solo fugan las horizontales. | Hacia una fuga => Allí van las de cada cara. | Cruzadas arriba => Eso pasa si miras desde el suelo.
## Las alturas se miden en un solo sitio
% dib 100 56 | linea 6 16 94 16 azul & linea 6 48 94 48 rojo & bola 50 16 1.6 tinta | linea 20 48 20 26 verde & cota 14 48 14 26 & t 22 21 altura real | punt 20 48 50 16 & punt 20 26 50 16 & t 50 11 P | linea 33.5 33.6 33.5 21.5 verde & t 40 40 más lejos, más corta
- En el cuadro, la **altura real**. ^1
- Dos fugas, desde la base y desde la punta. ^2
- Entre las dos, cualquier copia **más lejana**. ^3
## La sombra, con dos rectas
% dib 100 56 | linea 6 14 94 14 azul & linea 30 44 30 24 verde & t 24 34 poste | bola 78 14 1.8 ambar & t 78 9 S' & bola 78 50 1.8 naranja & t 87 52 S | punt 30 44 78 14 & punt 30 24 78 50 | linea 30 44 47.1 33.3 tinta & bola 47.1 33.3 1.4 tinta & t 63 34 punta de la sombra
- El pie y la **dirección** de la luz, en el suelo: una recta. ^2
- La punta y el **rayo**: otra recta. ^2
- Donde se cortan, la **punta de la sombra**. ^3
! Medir una altura en un punto que no toca el cuadro: solo la línea de tierra da medidas reales.
> En Madrid, la figura en cónica con su sombra es el ejercicio que más vale: cuatro puntos.
nombra: Las líneas de la perspectiva | 1 | línea de horizonte ; línea de tierra ; P, punto principal ; altura de los ojos
orden: Un cubo en cónica con su sombra | horizonte y línea de tierra > puntos de fuga > planta en el suelo > alturas > sombra > línea final
escribe: Explica los pasos para dibujar un cubo en cónica oblicua con su sombra. | Línea de tierra, horizonte y dos puntos de fuga ; La arista vertical en el cuadro mide de verdad ; Las demás alturas salen fugando desde ella ; Sombra: rayo de luz y su proyección en el suelo se cruzan
* Una persona se sienta en el suelo a mirar la escena. ¿Qué cambia en el dibujo? | el horizonte baja => Va con sus ojos. | la línea de tierra sube => Es del cuadro, no del ojo. | las verticales se inclinan => Siguen verticales.
* El Sol está detrás de los objetos, de frente a ti. ¿Hacia dónde caen las sombras? | hacia ti => Huyen de la luz. | hacia el fondo => Irían hacia el Sol. | hacia un lado => El Sol no está de lado.
* Dos farolas iguales, una más lejos. ¿Cómo sabes la altura de la segunda? | con las dos fugas de la primera => Las de su base y su punta encierran la misma altura. | con la línea de tierra => La segunda no toca el cuadro. | con un tercio menos => La reducción no es fija.
* ¿A qué altura se pone el horizonte? | la de los ojos => Los de quien mira. | la del techo => Solo si miras desde allí. | la del suelo => Solo si te tumbas.
? En la perspectiva cónica, ¿dónde se miden las longitudes reales? :: En la línea de tierra, donde el cuadro toca el suelo.
? ¿Qué distancia separa la línea de tierra del horizonte? :: La altura de los ojos de quien mira, a la escala del dibujo.
? ¿Para qué sirve el punto de distancia en la cónica frontal? :: Para medir la profundidad: las rectas a 45° fugan a él.
? En la cónica oblicua, ¿dónde están los dos puntos de fuga de las horizontales? :: En la línea de horizonte.
? ¿Cómo se halla la sombra de la punta de un poste? :: Cortando el rayo que pasa por la punta con su dirección en el suelo, que pasa por el pie.
? ¿Qué líneas no fugan en una perspectiva cónica frontal? :: Las paralelas al cuadro: horizontales de frente y verticales.
guia: Dibuja en cónica un cubo con una arista vertical en el cuadro. ¿Por dónde empiezas y cómo sigues?
ver: dib 100 56 | linea 6 16 94 16 azul & t 80 12 horizonte & linea 6 48 94 48 rojo & t 80 52 línea de tierra & linea 40 48 40 26 verde ^0
paso: ¿Cuánto mide en el papel la arista que toca el cuadro? | su medida real, a escala => El cuadro no deforma. | algo menos => Eso pasa detrás del cuadro. | depende de la fuga => No en el cuadro.
paso: ¿Hacia dónde van las aristas que salen de su base? | a los puntos de fuga => Dos, en el horizonte. | al centro del papel => Solo si P está ahí. | en paralelo => Eso es axonometría.
paso: ¿Y las que salen de la punta? | a las mismas fugas => Son paralelas a las de la base. | a otras más altas => Las paralelas comparten fuga. | a la línea de tierra => Nunca fugan ahí.
fin: Arista real en el cuadro, base y punta a las mismas fugas, verticales para cerrar las caras y, al final, la sombra.

# iso-vistas | De la pieza isométrica a sus vistas | Del croquis al plano
idea: Mirar la pieza desde tres sitios y dibujar solo lo que cada uno ve.
## Tres personas miran la misma pieza
% pieza 3 1 1 / 3 1 1 / 1 1 1 | iso | alzado | planta | perfil
- De frente: el **alzado**. ^1
- Desde arriba: la **planta**. ^2
- De lado: el **perfil**. ^3
## Colocarlas en su sitio
% dib 100 56 | caja 34 16 26 18 azul alzado | caja 34 42 26 14 verde planta | caja 74 16 14 18 ambar perfil | punt 21 26 21 34 & punt 47 26 47 34 & punt 48 7 66 7 & punt 48 25 66 25 & t 74 29 izquierdo & t 74 42 alineadas
- La planta, **debajo** del alzado. ^1
- El perfil izquierdo, a la **derecha**. ^2
- Comparten medidas: por eso van **alineadas**. ^3
## Lo que no se ve, a trazos
% dib 100 56 | poli papel 11,13 45,13 45,43 11,43 & t 28 50 de frente | punt 22 13 22 43 & punt 34 13 34 43 & t 28 8 un agujero la atraviesa | poli papel 57,13 91,13 91,43 57,43 & bola 74 28 6 azul & t 74 50 desde arriba, un círculo
- Una arista escondida va con **trazos**. ^1
- Desde otra vista, el mismo agujero se ve **redondo**. ^2
pre: Miras de frente un cubo con un taladro vertical, de arriba abajo. ¿Cómo se ve el agujero? | Como dos trazos => Está dentro: va con línea de trazos. | Como un círculo => Eso se ve desde arriba. | Como un óvalo => Eso sale en la isométrica.
## Contar cubos para no perderse
% pieza 2 1 2 / 2 1 2 / 2 2 2 | caja | iso | vistas
- Mete la pieza en su **caja**. ^0
- Cuenta cuántos cubos ocupa cada **columna**. ^1
- Cada vista sale de mirar las **alturas**. ^2
## Acotar sin repetir
% dib 100 56 | poli papel 22,42 22,16 46,16 46,30 74,30 74,42 & linea 22 42 22 16 tinta & linea 22 16 46 16 tinta & linea 46 16 46 30 tinta & linea 46 30 74 30 tinta & linea 74 30 74 42 tinta & linea 74 42 22 42 tinta | cota 22 48 74 48 & t 48 53 60 | cota 14 42 14 16 & t 8 29 30 | cota 22 10 46 10 & t 34 6 28 & cota 82 42 82 30 & t 88 36 14
- Primero, las medidas **totales**. ^2
- Después, las que faltan para poder **fabricarla**. ^3
- Lo que se puede restar, **no** se pone. ^3
! Medir una línea inclinada sobre la isométrica: solo valen las paralelas a los ejes.
> En Madrid, este ejercicio vale tres puntos: sacar las vistas de una pieza o acotarla.
nombra: Las vistas, en su sitio | 2 | alzado ; planta ; perfil
parejas: Vistas que comparten medida | alzado y planta = anchura ; alzado y perfil = altura ; planta y perfil = profundidad
escribe: Explica cómo sacas alzado, planta y perfil de una pieza en isométrica. | Eliges el alzado: la cara que más información da ; Planta debajo y perfil izquierdo a la derecha, alineados ; Lo oculto, a trazos ; Cuentas cubos para no perder medidas y acotas sin repetir
* Un agujero redondo atraviesa la pieza de arriba abajo. ¿En qué vista es un círculo? | en la planta => Se mira en su dirección. | en el alzado => Serían dos trazos. | en el perfil => También dos trazos.
* La planta te ha salido más ancha que el alzado. ¿Qué significa? | que hay un error => Comparten la anchura. | que la pieza es larga => La anchura es la misma en las dos. | que falta un corte => No tiene que ver.
* ¿Qué ves si miras una rampa justo de lado? | un triángulo => Se ve la pendiente. | un rectángulo => Así es de frente. | una línea => Así es una cara de canto.
* ¿Qué vista se saca mirando desde arriba? | la planta => Va debajo del alzado. | el alzado => Es de frente. | el perfil => Es de lado.
? En el sistema europeo de vistas, ¿dónde va la planta? :: Debajo del alzado.
? En el sistema europeo, ¿dónde se coloca el perfil izquierdo? :: A la derecha del alzado.
? ¿Qué medida comparten el alzado y la planta? :: La anchura.
? ¿Cómo se dibuja una arista oculta en una vista? :: Con línea a trazos.
? ¿Qué líneas se pueden medir directamente en una isométrica? :: Las paralelas a los tres ejes.
? ¿Qué cota sobra en una acotación? :: La que se puede calcular a partir de otras.
guia: De esta pieza, di cuántos cuadrados de alto tiene su alzado en cada columna.
ver: pieza 1 1 3 / 1 2 3 / 2 2 3 | iso ^0
paso: ¿Desde dónde se mira el alzado? | de frente => Se ve la altura máxima de cada columna. | desde arriba => Eso es la planta. | de lado => Es el perfil.
paso: En la primera columna hay alturas 1, 1 y 2, de delante a atrás. ¿Qué altura se ve? | 2 => La más alta asoma por detrás. | 1 => Es solo la de delante. | 4 => No se suman.
paso: ¿Y en la tercera, con 3, 3 y 3? | 3 => Todas iguales. | 9 => No se suman. | 1 => Contaría una sola pieza.
fin: Alzado de alturas 2, 2 y 3: en cada columna manda la más alta.

# proyecto-aplicado | Vistas, cotas y cortes | Del croquis al plano
idea: Cada hoja contesta una pregunta. Las vistas justas, las medidas reales y un corte si hay algo dentro.
## Seis hojas
% dib 100 56 | poli papel 4,3 30,3 30,21 4,21 & +curva gris 11,5 14.6,5.4 15,13.6 24,14 24.4,18 11.4,18.4 11,5 & t 17 25.5 croquis :: A mano alzada | poli papel 37,3 63,3 63,21 37,21 & +poli azul 40,5 43.6,5 43.6,13.1 51.7,13.1 51.7,16.7 40,16.7 & +poli azul 55,5 59,5 59,16.7 55,16.7 & +linea 40 19 51.7 19 rojo & t 50 25.5 vistas :: Con sus cotas | poli papel 70,3 96,3 96,21 70,21 & +poli #cfd6ff 76,5 80,5 80,14 89,14 89,18 76,18 & +linea 76.4 8.4 79.4 5.4 rojo & +linea 76.4 12.4 79.6 9.2 rojo & +linea 76.4 16.8 79.6 13.6 rojo & +linea 80 17.6 83.2 14.4 rojo & +linea 84.4 17.6 87.6 14.4 rojo & t 83 25.5 cortes :: Y detalles | poli papel 4,30 30,30 30,48 4,48 & +poli azul 9,35 14,37 14,47 9,45 & +poli #7fa0ff 9,35 15,33 20,35 14,37 & +poli #1f49b8 14,37 20,35 20,42 14,44 & +poli #7fa0ff 14,44 20,42 28,44 22,46.6 & +poli #1f49b8 14,44 22,46.6 14,47 & t 17 52.5 perspectiva :: Para verlo | poli papel 37,30 63,30 63,48 37,48 & +poli tierra 40,32 44,32 44,41 53,41 53,45 40,45 & +ico ma 57 37 3.8 gris hammer & t 50 52.5 prototipo :: Para probarlo | poli papel 70,30 96,30 96,48 70,48 & +linea 74 34 91 34 gris & +linea 74 38 91 38 gris & +linea 74 42 91 42 gris & +linea 74 45.6 84 45.6 gris & t 83 52.5 memoria :: Para defenderlo
- Cada hoja contesta una pregunta distinta. El **croquis**: ¿qué idea tengo? ^0
- Las **vistas**: ¿cuánto mide? ^1
- El **corte**: ¿qué hay dentro? ^2
- La **perspectiva**: ¿cómo se verá? ^3
- El **prototipo**: ¿funciona? ^4
- La **memoria**: ¿por qué así? ^5
## Tres miradas a la misma pieza
% pieza 3 1 1 / 3 1 1 / 1 1 1 | caja | alzado | planta | perfil | vistas
- **Alzado**: de frente. ^1
- **Planta**: desde arriba. En primer diedro va **debajo** del alzado. ^2
- **Perfil**: de lado. ^3
## Las vistas justas
% dib 100 56 | poli #d9a66c 26,10 44,10 44,42 26,42 & bola 35 17 3 papel & t 35 48 alzado: la forma | poli #d9a66c 60,10 66,10 66,34 76,34 76,42 60,42 & t 68 48 perfil: el gancho
- Un colgador se entiende con dos vistas. ^1
- La tercera no diría nada nuevo: sobra.
pre: El alzado y el perfil de un vaso son iguales. ¿Qué haces? | Dejar uno => El otro no diría nada nuevo. | Dibujar los dos => Repites trabajo. | Quitar los dos => Faltaría la forma del vaso.
## Medidas que mandan
% dib 100 56 | poli #d9a66c 34,12 66,12 66,40 34,40 & bola 50 20 4 papel & t 50 54 un colgador | cota 34 45 66 45 & t 50 49 80 | cota 28 12 28 40 & t 20 26 70 | flecha 72 10 54 18 rojo & t 80 8 Ø 10 & t 82 26 y a 20 & t 82 31 del borde
- La **cota** lleva la medida **real** en milímetros, no la del dibujo. ^1
- Las justas, y ninguna repetida. ^2
- El agujero se acota donde se ve redondo. ^3
## Mirar por dentro
% casquillo contorno | oculta | corta
- Por fuera no se ve el hueco. ^0
- A trazos, se adivina. ^1
- En **corte**, se ve: el material cortado va rayado. ^2
! Acotar con la medida del dibujo en vez de la real.
> Proyecto completo: idea, trazado, vistas y perspectiva.
orden: Documentos | Croquis a mano alzada > Vistas acotadas > Cortes y detalles > Perspectiva > Prototipo > Memoria
escribe: Explica qué planos entregarías para fabricar una caja de madera con tapa. | Boceto, conjunto, despiece y perspectiva ; Vistas justas de cada pieza ; Cotas: total, posición y forma ; Un corte para ver el interior y las uniones
* Una pieza tiene un hueco que no se ve desde fuera. ¿Qué dibujas? | un corte => Enseña el interior. | otra planta igual => Repetiría lo mismo. | una sombra => No explica el hueco.
ver: casquillo contorno | corta ^0
* Una arista mide 50 mm y en el papel la has dibujado de 25. ¿Qué cota escribes? | 50 => Siempre la medida real. | 25 => Esa es la del dibujo. | 1:2 => Eso es la escala.
* ¿Cuántas vistas necesita un colgador plano? | dos => La tercera no dice nada nuevo. | seis => Se repetiría todo. | una => Faltaría el grosor.
* En un corte, ¿cómo se marca el material cortado? | rayado => Así se distingue del hueco. | en negro => Taparía las cotas. | con puntos => No es la norma.
? ¿Qué es un plano de taller? :: El que lleva todo lo necesario para fabricar la pieza.
? ¿Dónde se coloca la planta en el sistema del primer diedro? :: Debajo del alzado.
? ¿Qué medida se escribe en una cota? :: La real de la pieza, no la del dibujo.
? ¿Para qué sirve un corte en un plano? :: Para enseñar lo que hay dentro de una pieza.
? ¿Qué es un croquis? :: Un dibujo a mano alzada, sin escala, con la idea y las medidas principales.
? ¿Cómo se acota un agujero redondo? :: Con el símbolo Ø, su diámetro y la distancia de su centro a los bordes.
guia: Diseñas un colgador de madera.
ver: dib 100 56 | poli #d9a66c 26,10 44,10 44,42 26,42 & bola 35 17 3 papel & t 35 52 un colgador | poli #d9a66c 60,10 66,10 66,34 76,34 76,42 60,42 & t 68 52 y su perfil | cota 20 10 20 42 & t 12 26 200 & t 86 8 1:2 | flecha 50 8 38 15 rojo & t 53 5 Ø 8 ^0
paso: ¿Qué vistas hacen falta? | alzado y perfil => Una para la forma y otra para el grosor. | las seis posibles => Sobran cuatro. | solo la perspectiva => No da medidas claras.
paso: ¿Qué escala pones si mide 20 cm? | 1:2 => Cabe en el papel y se lee bien. | 1:100 => Sería de 2 mm. | 10:1 => Mediría dos metros.
paso: ¿Dónde acotas el agujero del tornillo? | donde se ve redondo => Con Ø y su distancia a los bordes. | en las dos vistas => Repetir confunde. | en la memoria => Va en el plano.
fin: Vistas justas, escala clara y cotas útiles.

# escala-formatos | Escala y formatos | Del croquis al plano
idea: Que quepa en el papel, que se agrande sin romperse y que se pueda tener en la mano.
## Caber en el papel
% dib 100 56 | poli #d9a66c 8,8 48,8 48,40 8,40 & t 28 46 real: 20 cm | poli papel 60,8 92,8 92,48 60,48 & poli #d9a66c 66,18 86,18 86,34 66,34 & t 76 53 1:2 → 10 cm
- **Escala 1:2**: 1 cm en el papel son 2 en la realidad. ^1
- Un colgador va a 1:1 o 1:2; una habitación, a 1:50.
## Agrandar sin romper
% pixel igual | amplia
- **Mapa de bits**: cuadraditos. Bien para fotos. ^0
- **Vectorial**: puntos y curvas. Se amplía sin perder: logotipos y planos. ^1
pre: El logotipo de una tienda sale a cuadros en la lona de la fachada. ¿Qué archivo usaron? | Una foto pequeña => El mapa de bits se rompe al ampliar. | Un dibujo vectorial => Se amplía sin perder. | Un plano a escala => La escala no pixela.
## De la pantalla a la mano
% cad extruye | resta | cambia
- Un modelo **3D** se gira, se corrige y se prueba antes de gastar material. ^2
- Y se puede **imprimir** para tenerlo en la mano.
! Ampliar un logotipo en mapa de bits: se ven los cuadraditos.
> Se pregunta qué escala usar y qué formato entregar, y por qué.
clasifica: ¿Vectorial o mapa de bits? | Vectorial: logotipo, plano, tipografía ; Mapa de bits: fotografía, textura escaneada
escribe: Un mueble mide 1800 × 900 mm. ¿Cabe a escala 1:10 en un A4? Explícalo. | A 1:10 mide 180 × 90 mm ; A4: 297 × 210 mm ; Cabe una vista con sus cotas; para tres vistas, mejor A3 o 1:20
num: Un estante mide 90 cm y lo dibujas a escala 1:10. ¿Cuántos centímetros mide en el papel? | 9 | cm => 90 : 10 = 9.
* ¿En qué formato entregas un logotipo a una imprenta? | vectorial => Vale para un bolígrafo y para una fachada. | una foto del móvil => Se pixela. | una captura de pantalla => También se pixela.
* Un salón de 5 m se dibuja a escala 1:50. ¿Cuántos centímetros mide en el papel? | 10 => 500 cm entre 50. | 50 => Sería a escala 1:10. | 5 => Sería a escala 1:100.
* ¿Qué ventaja tiene un modelo 3D? | probar sin gastar => Se gira y se corrige antes de fabricar. | dibujar sin medir => Lleva todas las medidas. | diseñar sin idea => La idea va antes.
? ¿Qué quiere decir escala 1:5? :: Que un centímetro del dibujo son cinco de la realidad.
? ¿Qué es una imagen vectorial? :: La hecha con puntos y curvas, que se amplía sin perder calidad.
? ¿Qué es un mapa de bits? :: Una imagen hecha de cuadraditos de color, buena para fotos; al ampliarla se pixela.
`);
