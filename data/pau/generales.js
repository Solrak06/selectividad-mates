/* Ciencias Generales: exámenes de la PAU de Madrid con su enunciado y una solución propia (formato en la cabecera de js/pau.js). */
PAU.examen('generales', '27m', 2027, 'Modelo', 'https://www.ucm.es/file/2027-modelo-cc-generales', String.raw`
# 1 | 2,5 | Fuerzas y movimiento | Un ciclista en tres tramos
Un ciclista circula en línea recta y, durante los primeros tres segundos, avanza con una velocidad constante de 6 m/s. A partir de ese instante comienza a frenar de manera uniforme, de modo que entre el segundo tres y el segundo siete su velocidad disminuye progresivamente hasta quedar en 2 m/s. Finalmente, desde el segundo siete hasta el segundo diez, el ciclista acelera de forma constante hasta alcanzar una velocidad de 8 m/s.
La siguiente gráfica representa la evolución de la velocidad del ciclista en función del tiempo:
%e dib 100 56 | linea 12 48 97 48 tinta & linea 12 48 12 3 tinta & t 54 57 tiempo (s) & t 24 3 velocidad (m/s) & t 8 38.6 2 & punt 12 38.6 95 38.6 claro & t 8 29.2 4 & punt 12 29.2 95 29.2 claro & t 8 19.8 6 & punt 12 19.8 95 19.8 claro & t 8 10.4 8 & punt 12 10.4 95 10.4 claro & t 36.6 52 3 & t 69.4 52 7 & t 94.0 52 10 & +linea 12.0 19.8 36.6 19.8 tinta & +linea 36.6 19.8 69.4 38.6 tinta & +linea 69.4 38.6 94.0 10.4 tinta
a) (0,5 puntos) Explique qué tipo de movimiento realiza en cada tramo (MRU, MRUA, positivo o negativo).
b) (1 punto) Calcule la aceleración en cada tramo. Indique el signo.
c) (1 punto) Calcule la distancia recorrida en cada tramo.
~ Movimiento rectilíneo | fuerzas-energia
%s dib 100 56 | linea 12 48 97 48 tinta & linea 12 48 12 3 tinta & t 54 57 tiempo (s) & t 24 3 velocidad (m/s) & t 8 38.6 2 & punt 12 38.6 95 38.6 claro & t 8 29.2 4 & punt 12 29.2 95 29.2 claro & t 8 19.8 6 & punt 12 19.8 95 19.8 claro & t 8 10.4 8 & punt 12 10.4 95 10.4 claro & t 36.6 52 3 & t 69.4 52 7 & t 94.0 52 10 & +linea 12.0 19.8 36.6 19.8 tinta & +linea 36.6 19.8 69.4 38.6 tinta & +linea 69.4 38.6 94.0 10.4 tinta :: Tres tramos, tres movimientos | +linea 12.0 19.8 36.6 19.8 azul & t 24.3 14.6 MRU :: Horizontal: la velocidad no cambia | +linea 36.6 19.8 69.4 38.6 rojo & t 61.2 23.1 frena :: Baja: aceleración negativa | +linea 69.4 38.6 94.0 10.4 verde & t 79.2 13.7 acelera :: Sube: aceleración positiva | poli azul 12.0,48.0 12.0,19.8 36.6,19.8 36.6,48.0 & +t 24.3 35.8 18 m :: Área de un rectángulo: 6 · 3 | poli rojo 36.6,48.0 36.6,19.8 69.4,38.6 69.4,48.0 & +t 50.5 40.5 16 m :: Un trapecio: velocidad media 4, por 4 s | poli verde 69.4,48.0 69.4,38.6 94.0,10.4 94.0,48.0 & +t 84.2 40.5 15 m :: Otro: velocidad media 5, por 3 s
> En una gráfica velocidad-tiempo, la **inclinación** es la aceleración, y el **área de debajo**, la distancia.
## a)
- **De 0 a 3 s:** la línea es horizontal. La velocidad no cambia: **MRU**. ^1
- **De 3 a 7 s:** la línea baja. Frena siempre al mismo ritmo: **MRUA con aceleración negativa**. ^2
- **De 7 a 10 s:** la línea sube. Gana velocidad al mismo ritmo: **MRUA con aceleración positiva**. ^3
: De 0 a 3 s | *MRU ; MRUA positivo ; MRUA negativo | 0.16
: De 3 a 7 s | MRU ; MRUA positivo ; *MRUA negativo | 0.17
: De 7 a 10 s | MRU ; *MRUA positivo ; MRUA negativo | 0.17
## b)
- La aceleración es lo que cambia la velocidad dividido entre el tiempo que tarda: $$a=\frac{v_f-v_i}{\Delta t}$$
- **Tramo 1:** $a_1=\frac{6-6}{3}=0$. ^1
- **Tramo 2:** $a_2=\frac{2-6}{7-3}=\frac{-4}{4}=-1\ \mathrm{m/s^2}$. Negativa: frena. ^2
- **Tramo 3:** $a_3=\frac{8-2}{10-7}=\frac{6}{3}=2\ \mathrm{m/s^2}$. Positiva: acelera. ^3
= $a_1=0$ m/s²; $a_2=-1$ m/s²; $a_3=2$ m/s²
## c)
- La distancia es el **área** que queda debajo de la línea.
- **Tramo 1,** un rectángulo: $d_1=6*3=18$ m. ^4
- **Tramo 2,** un trapecio: la velocidad media, por el tiempo: $d_2=\frac{6+2}{2}*4=16$ m. ^5
- **Tramo 3,** otro trapecio: $d_3=\frac{2+8}{2}*3=15$ m. ^6
- Con la fórmula sale lo mismo: $d_2=6*4+\frac12*(-1)*4^2=24-8=16$ m.
= $d_1=18$ m; $d_2=16$ m; $d_3=15$ m
! Usar el instante en vez de lo que dura el tramo. El tramo 2 acaba en 7 s, pero dura 4 s.
! Poner la aceleración del tramo 2 en positivo «porque avanza». Avanza, sí, pero cada vez más despacio.

# 2A | 2,5 | La vida | La glucosa y los glúcidos
La figura representa una molécula importante para los seres vivos:
%e dib 100 56 | linea 32.0 28.0 41.0 14.5 tinta & linea 41.0 14.5 58.1 14.5 tinta & linea 58.1 14.5 68.0 28.0 tinta & linea 68.0 28.0 59.0 41.5 tinta & linea 59.0 41.5 41.0 41.5 tinta & linea 41.0 41.5 32.0 28.0 tinta & linea 41.0 14.5 41.0 7 tinta & t 42.0 4 CH₂OH & +bola o 58.1 14.5 3.4 rojo O & linea 32.0 28.0 32.0 37 tinta & t 31.0 40 HO & linea 41.0 41.5 41.0 32 tinta & t 42.0 29 OH & linea 59.0 41.5 59.0 49 tinta & t 59.0 52 OH & linea 68.0 28.0 68.0 37 tinta & t 69.0 40 OH
a) (0,5 puntos) Indique cuál es. ¿A qué grupo de biomoléculas pertenece?
b) (0,4 puntos) Indique al menos dos propiedades de este grupo de moléculas en la naturaleza.
c) (0,6 puntos) ¿A qué grupo de moléculas pertenece la sacarosa? ¿Qué moléculas la componen?
d) (1 punto) Indique qué importancia tienen este grupo de alimentos en la dieta y explique efectos perjudiciales y beneficiosos de algunos de ellos.
~ Biomoléculas y dieta | biologia-general evolucion-salud
%s dib 100 54 | poli azul 43.0,26.0 36.5,37.3 23.5,37.3 17.0,26.0 23.5,14.7 36.5,14.7 & +t 30 26 glucosa :: Glucosa: una sola unidad | poli rojo 72.0,13.0 84.4,22.0 79.6,36.5 64.4,36.5 59.6,22.0 & +t 72 27 fructosa :: Fructosa: otra unidad | +linea 43 26 60 24 tinta & +bola o 51.5 25 3.4 ambar O & t 51 46 sacarosa :: Unidas: sacarosa, un disacárido
> Seis carbonos, un anillo y muchos grupos −OH: es un azúcar. La glucosa es el combustible de la célula.
## a)
- **Es la glucosa,** $\mathrm{C_6H_{12}O_6}$, en su forma de anillo. ^0
- Pertenece a los **glúcidos** o hidratos de carbono. Es una sola unidad, así que es un **monosacárido**. ^0
: La molécula | ~Glucosa/Es la glucosa/La glucosa | 0.25
: Su grupo | ~Glúcidos/Glúcido/Hidratos de carbono/Carbohidratos/Monosacáridos/Azúcares/Hidrato de carbono | 0.25
## b)
- **Dan energía rápida:** la célula rompe la glucosa en la respiración y saca unas 4 kcal de cada gramo.
- **Guardan energía:** almidón en las plantas, glucógeno en el hígado y los músculos.
- **Construyen:** la celulosa forma la pared de las células vegetales; la quitina, el caparazón de los insectos.
- Los sencillos, además, son **dulces** y se **disuelven en agua**.
+ 0.2 | Una propiedad o función | energia/energetica/energetico
+ 0.2 | Otra | reserva/almacenan/almidon/glucogeno/estructural/celulosa/estructura/dulces/dulce/solubles/soluble/cristalinos
## c)
- La sacarosa es el azúcar de mesa. Es un glúcido con **dos** unidades: un **disacárido**. ^2
- La forman una **glucosa** y una **fructosa**, unidas por un oxígeno al soltar una molécula de agua. ^2
: Grupo de la sacarosa | ~Disacáridos/Disacárido/Glúcidos/Glúcido/Hidratos de carbono/Carbohidratos | 0.2
: La componen | ~Glucosa y fructosa/Fructosa y glucosa/Una glucosa y una fructosa | 0.4
## d)
- **Importancia:** son la fuente principal de energía. Se recomienda que den en torno a la **mitad** de las calorías del día.
- **Beneficiosos: los complejos.** Legumbres, pan integral, verduras. Se digieren despacio y no disparan el azúcar en sangre. La **fibra**, que no se digiere, ayuda al intestino y sacia.
- **Perjudiciales en exceso: los azúcares sencillos** añadidos, como refrescos y bollería. Suben la glucosa de golpe, favorecen la **caries**, la **obesidad** y la **diabetes tipo 2**.
+ 0.4 | Importancia: principal fuente de energía de la dieta | energia/energetica
+ 0.3 | Un efecto beneficioso | fibra/intestinal/transito/integrales/complejos/lenta/saciedad/legumbres
+ 0.3 | Un efecto perjudicial | caries/obesidad/diabetes/sobrepeso/exceso
! Confundir la sacarosa con la glucosa. La glucosa es una pieza; la sacarosa, dos piezas unidas.

# 2B | 2,5 | La vida | Antibióticos, transgénicos y CRISPR
Conteste a las preguntas siguientes:
a) (1,5 puntos) Las enfermedades infecciosas son causadas por distintos tipos de microorganismos. ¿Sobre qué tipo de microorganismos son efectivos los antibióticos? (0,5 puntos) Explique por qué debemos reducir la automedicación con antibióticos. (1 punto)
b) (0,5 puntos) Explique qué es un organismo modificado genéticamente y ponga un par de ejemplos de su uso.
c) (0,5 puntos) Explique qué es el sistema CRISPR-CAS9 y para qué sirve.
~ Salud y biotecnología | evolucion-salud gen-insulina
%s dib 100 56 | bola b0 12 12 3.6 verde & bola b1 24 22 3.6 verde & bola b2 14 34 3.6 verde & bola b3 30 9 3.6 verde & bola b4 34 33 3.6 rojo & bola b5 24 44 3.6 verde & bola b6 43 20 3.6 verde & bola b7 44 42 3.6 verde & bola b8 33 21 3.6 verde & bola b9 9 23 3.6 verde & ico p 72 26 9 azul pill & t 72 42 antibiótico :: Millones de bacterias; una, por azar, resiste | quita b0 & quita b1 & quita b2 & quita b3 & quita b5 & quita b6 & quita b7 & quita b8 & quita b9 :: El antibiótico mata a las sensibles | bola r0 12 12 3.6 rojo & bola r1 24 22 3.6 rojo & bola r2 14 34 3.6 rojo & bola r3 30 9 3.6 rojo & bola r5 24 44 3.6 rojo & bola r6 43 20 3.6 rojo & bola r7 44 42 3.6 rojo :: La resistente se queda sola y se multiplica | t 72 50 ya no hace nada & linea 63 17 81 35 rojo :: La próxima vez, el antibiótico no sirve
> Un antibiótico no vuelve resistente a ninguna bacteria: mata a las demás y deja sitio a la que ya lo era.
## a)
- **Solo contra bacterias.** No hacen nada a los **virus** (gripe, resfriado), que no tienen pared ni ribosomas propios que atacar. ^0
- **La automedicación crea resistencias.** Entre millones de bacterias, alguna resiste por una mutación. Si tomas antibiótico sin necesitarlo, o lo dejas antes de tiempo, mueren las sensibles y **la resistente se queda sola y se multiplica**. ^2
- Además, las bacterias se pasan el gen de la resistencia unas a otras. El resultado son infecciones que **ningún antibiótico cura**. ^3
- También matan bacterias buenas del intestino y pueden dar alergias.
+ 0.5 | Los antibióticos actúan sobre bacterias | bacterias/bacteria/bacteriano/bacterianas
+ 0.6 | Aparecen bacterias resistentes | resistentes/resistencia/resistencias/resistente
+ 0.4 | Por qué: selección, o dejan de ser útiles en el futuro | seleccion/sobreviven/sobrevive/multiplican/multiplica/mutacion/mutaciones/futuro/eficacia/eficaces/ineficaces/funcionar/virus
## b)
- Un **organismo modificado genéticamente** es aquel al que se le ha cambiado el ADN en el laboratorio, por ejemplo metiéndole un **gen de otra especie**.
- **Dos usos:** bacterias con el gen humano de la **insulina**, que la fabrican para los diabéticos; y **maíz Bt**, que lleva un gen de una bacteria y resiste al taladro, un insecto. También el arroz dorado, con más vitamina A.
+ 0.3 | Su ADN se ha modificado con ingeniería genética | adn/gen/genes/genoma/genetico/material
+ 0.2 | Dos ejemplos | insulina/bacterias/medicamentos/vacunas/hormona, maiz/soja/arroz/plagas/cultivos/salmon/algodon/herbicidas/herbicida/plantas
## c)
- Es una herramienta para **editar el ADN**. Tiene dos piezas: un **ARN guía**, que busca el punto exacto, y la proteína **Cas9**, que corta como unas tijeras.
- Al reparar el corte, se puede **quitar, corregir o añadir** un gen. Sirve para investigar, mejorar cultivos y tratar enfermedades genéticas, como la anemia falciforme.
- Viene de la defensa de las bacterias contra los virus. La entendió el microbiólogo Francis Mojica, de la Universidad de Alicante, al estudiar microbios de las salinas de Santa Pola.
+ 0.3 | Herramienta que corta y edita el ADN en un punto concreto | corta/cortar/tijeras/editar/edicion/edita/modificar, adn/gen/genes/genoma/genetica/genetico
+ 0.2 | Para qué sirve | enfermedades/enfermedad/terapia/corregir/cultivos/investigacion/investigar/eliminar/insertar
! Decir que «el cuerpo se hace resistente al antibiótico». Quien se hace resistente es la bacteria.

# 3A | 2,5 | Los ecosistemas | Las algas que cuentan el clima
| ¿Sabías que los sedimentos de los fondos marinos son como una especie de libro que nos cuenta cosas sobre la evolución del clima en el pasado?
| Esta información registrada en los sedimentos marinos, sin embargo, no es fácil de leer; ya que está codificada de múltiples maneras, como por ejemplo en forma de relaciones de elementos químicos, de moléculas orgánicas o de relaciones isotópicas […]. La codificación a través de determinadas moléculas orgánicas, los llamados biomarcadores moleculares, nos proporciona información, por ejemplo, sobre la temperatura superficial del agua del mar en el pasado. En este caso en concreto se estudian unos compuestos llamados alquenonas que son sintetizados en las capas más superficiales de la columna de agua por las haptofitas, un grupo de algas unicelulares que forman parte del fitoplancton.
| En aguas más calientes, estas algas producen más alquenonas con dobles enlaces, mientras que, en aguas más frías, producen más alquenonas con tres dobles enlaces. Estos compuestos son muy resistentes a la degradación y, cuando las algas mueren, caen a través de la columna de agua y van acumulándose en los sedimentos del lecho marino.
| *Institut de Ciències del Mar (CSIC), icm.csic.es*
Responda a las siguientes cuestiones:
a) (1 punto) Según la estructura trófica de los ecosistemas (niveles tróficos), ¿cómo se clasifican y qué adaptaciones presentan las haptofitas para sobrevivir en la columna de agua?
b) (0,5 puntos) ¿Cómo fluye la energía desde las haptofitas hasta otros niveles tróficos en el ecosistema marino?
c) (1 punto) ¿Qué son los biomarcadores moleculares y qué tipo de información proporcionan según el texto? Los biomarcadores no solo se emplean en paleoclimatología, cite dos usos más.
~ Energía en los ecosistemas | ecosistemas clima-riesgos
%s dib 100 56 | poli #7fd0ee 2,8 98,8 98,22 2,22 & poli #2f6fd0 2,22 98,22 98,44 2,44 & poli #a08c6a 2,44 98,44 98,53 2,53 & +ico sol 12 4 4 ambar sun & +bola a0 14 14 1.5 verde & +bola a1 24 17 1.5 verde & +bola a2 34 12 1.5 verde & +bola a3 20 19 1.5 verde & +bola a4 42 16 1.5 verde & +bola a5 30 18 1.5 verde & +t 28 27 haptofitas: arriba, con luz :: Productoras: hacen la fotosíntesis | +ico z 58 15 3.4 ambar bug & +ico f 74 17 4.4 naranja fish & +ico g 90 19 6 rojo fish & +flecha 46 15 53 15 tinta & +flecha 62 15 68.5 16 tinta & +flecha 79 17 83 18 tinta :: La energía pasa de una a otro, y se pierde en cada paso | +corre verde s 5 34,22 34,46 & +corre verde s2 5 22,22 22,46 & +bola m0 16 47 1.2 verde & +bola m1 22 47 1.2 verde & +bola m2 28 47 1.2 verde & +bola m3 34 47 1.2 verde & +bola m4 40 47 1.2 verde :: Al morir caen, y sus alquenonas quedan en el fondo | +bola c 62 48.5 2.6 rojo & +t 74 48.5 agua cálida & +bola d 62 38 2.6 cian & +t 73 38 agua fría :: Según la proporción, se sabe la temperatura
> Son algas: hacen la fotosíntesis. De ahí sale casi todo: son productoras y tienen que quedarse donde llega la luz.
## a)
- Son **productores**, el primer nivel: seres **autótrofos** que fabrican su materia orgánica con la luz. ^0
- **Adaptaciones para no hundirse:** son **muy pequeñas**, de una sola célula, y tienen flagelos o formas que frenan la caída. Así siguen arriba, en la **zona iluminada**. ^0
- **Adaptaciones para la luz:** pigmentos, como la clorofila, que la captan. Muchas llevan además placas de carbonato de calcio, que las protegen.
+ 0.4 | Productores, autótrofos | productores/productor/autotrofos/autotrofas/fotosinteticos/productoras
+ 0.3 | Una adaptación | pequeño/tamaño/unicelulares/flotar/flotacion/flotabilidad/pequeñas/flagelos/hundirse
+ 0.3 | Otra | pigmentos/clorofila/luz/fotosintesis/superficie/placas/flagelos/caparazon/cocolitos
## b)
- **En una sola dirección:** sol → haptofitas → zooplancton → peces pequeños → peces grandes. ^1
- En cada paso solo llega **alrededor del 10 %**: el resto se gasta en vivir y se pierde como **calor**. Por eso las cadenas son cortas. ^1
+ 0.25 | De productores a consumidores, al comerse unos a otros | consumidores/zooplancton/peces/primarios/herbivoros
+ 0.25 | Se pierde energía en cada paso | 10/diez/calor/pierde/perdida/unidireccional/disminuye
## c)
- **Qué son:** **moléculas orgánicas** que fabrica un ser vivo y que quedan en el sedimento sin degradarse. Son una huella suya. ^2
- **Qué cuentan aquí:** la **temperatura** de la superficie del mar en el pasado. Más alquenonas con tres dobles enlaces, agua más fría. ^3
- **Otros dos usos:** en **medicina**, para detectar enfermedades en un análisis (la glucosa, el PSA o la troponina del infarto); y en **medio ambiente**, para saber de dónde viene una contaminación. También en la búsqueda de petróleo.
+ 0.3 | Moléculas orgánicas producidas por seres vivos | moleculas/molecula/compuestos/sustancias
+ 0.3 | Informan de la temperatura del mar en el pasado | temperatura/clima
+ 0.4 | Dos usos más | medicina/diagnostico/enfermedades/cancer/enfermedad/tumores/medico/medica, contaminacion/petroleo/forense/ambiental/alimentos/farmacos/dopaje/contaminantes/diagnostico/seguimiento/tratamiento
! Llamar consumidoras a las haptofitas porque son «plancton». El fitoplancton produce; el zooplancton consume.

# 3B | 2,5 | Los ecosistemas | De la red a la pirámide
En la imagen se representa una red trófica ecológica de un ecosistema mediterráneo.
%e dib 100 56 | flecha 13.9 23.5 28.8 12.7 #8a8fa3 & flecha 15.0 27.2 29.6 27.8 #8a8fa3 & flecha 14.4 29.5 44.2 43.3 #8a8fa3 & flecha 40.0 8.8 59.6 8.2 #8a8fa3 & flecha 41.0 24.7 60.7 11.6 #8a8fa3 & flecha 42.0 27.8 57.6 27.2 #8a8fa3 & flecha 70.8 11.6 85.9 23.1 #8a8fa3 & flecha 70.0 27.0 84.6 27.0 #8a8fa3 & flecha 55.4 43.5 85.2 29.7 #8a8fa3 & curva #8a8fa3 14,24 28,19 46,20 57,24 & flecha 55 23.2 58.2 24.6 #8a8fa3 & +ico planta 9 27 5 verde flower-2 & +ico caracol 34 9 4.6 ambar snail & +ico saltamontes 36 28 4.6 lima bug & +ico musarana 50 46 4.6 gris rat & +ico paloma 64 27 4.6 azul bird & +bola sapo 66 8 4.6 #6f9b58 & +ico halcon 91 27 5 rojo feather & +bola q1 64.2 4 1.5 #6f9b58 & +bola q2 67.8 4 1.5 #6f9b58 & +bola q3 64.2 3.8 .6 papel & +bola q4 67.8 3.8 .6 papel & t 9 35 planta & t 34 2 caracol & t 36 35.5 saltamontes & t 50 53 musaraña & t 64 34.5 paloma & t 77 7 sapo & t 91 35 halcón
a) (0,7 puntos) Dibuje la pirámide ecológica correspondiente organizando los seres vivos representados dentro del nivel trófico que les corresponda.
b) (0,8 puntos) Indique el nombre de cada nivel trófico.
c) (0,4 puntos) Cite los tres tipos de pirámides ecológicas e indique de qué tipo es la que ha dibujado si los datos de cada nivel trófico vinieran dados en J m⁻² año⁻¹.
d) (0,6 puntos) En la imagen no están representados los organismos que reciclan la materia muerta; indique el nombre de dicho nivel trófico y los dos tipos de seres vivos que se encargan de dicho reciclaje.
*En el examen la red lleva fotografías; aquí va dibujada con los mismos seres vivos y las mismas flechas.*
~ Redes y pirámides | ecosistemas
%s dib 100 56 | t 50 26 ¿quién no se come a nadie? & ico p 50 40 7 verde flower-2 :: Empieza por la planta | ! poli verde 14,42 86,42 86,52 14,52 & +ico p1 50 47 3.6 papel flower-2 & +t 26 47 planta :: Base: productores | poli ambar 22,31 78,31 78,41 22,41 & +ico c1 34 36 3.2 papel snail & +ico c2 45 36 3.2 papel bug & +ico c3 56 36 3.2 papel rat & +ico c4 67 36 3.2 papel bird :: Encima: los que comen planta | poli naranja 30,20 70,20 70,30 30,30 & +bola s1 40 25.6 3 #6f9b58 & +bola s2 38.8 23 1 #6f9b58 & +bola s3 41.2 23 1 #6f9b58 & +t 50 25 sapo & +ico c5 62 25 3.2 papel bird :: Después: los que se comen a esos. La paloma está en dos | poli rojo 39,9 61,9 61,19 39,19 & +ico h1 50 14 3.4 papel feather & t 74 14 halcón :: Arriba: a quien no se come nadie | t 91 34 J/m² al año & flecha 93 50 93 39 tinta :: De energía: siempre se estrecha hacia arriba | t 9 30 hongos y & t 9 34 bacterias & flecha 7 38 7 47 tinta & flecha 7 47 13 47 tinta :: Los descomponedores devuelven las sales a la base
> La flecha va de quien es comido a quien come: sigue la energía, no el bocado.
## a)
- Busca primero a quien **no come a nadie**: la planta. Es la base. ^1
- Luego, a quien come **solo planta**: caracol, saltamontes y musaraña. ^2
- **La paloma** come planta y también saltamontes: es consumidora primaria y secundaria. **El sapo** come caracoles y saltamontes: consumidor secundario. ^3
- **El halcón** se come a sapo, paloma y musaraña y nadie se lo come: arriba del todo. ^4
= Base: planta. Encima: caracol, saltamontes, musaraña y paloma. Después: sapo. Arriba: halcón
## b)
- **Productores:** planta. ^1
- **Consumidores primarios,** herbívoros: caracol, saltamontes y musaraña, y la paloma cuando come planta. ^2
- **Consumidores secundarios,** carnívoros: sapo, y la paloma cuando come saltamontes. ^3
- **Consumidores terciarios** o superdepredadores: halcón. ^4
: Nivel de la planta | ~Productores/Productor/Productores primarios/Autótrofos | 0.2
: Nivel del caracol | ~Consumidores primarios/Consumidor primario/Herbívoros/Primarios | 0.2
: Nivel del sapo | ~Consumidores secundarios/Consumidor secundario/Secundarios/Carnívoros | 0.2
: Nivel del halcón | ~Consumidores terciarios/Consumidor terciario/Superdepredadores/Superdepredador/Terciarios/Depredadores | 0.2
## c) i)
- Hay pirámides **de números** (cuántos individuos), **de biomasa** (cuánta materia, en g/m²) y **de energía** (cuánta pasa por cada nivel en un tiempo).
+ 0.3 | De números, de biomasa y de energía | numeros/individuos/numero, biomasa, energia
## c) ii)
- El julio mide energía: J m⁻² año⁻¹ es **energía** por superficie y por año. Es la de **energía**, que nunca puede estar invertida. ^5
: La dibujada, con esos datos, es de… | Números ; Biomasa ; *Energía | 0.1
## d)
- Son los **descomponedores**. Convierten restos y cadáveres en sales minerales que la planta vuelve a tomar. ^6
- Los hacen dos tipos de seres vivos: **bacterias** y **hongos**. ^6
: Nivel trófico | ~Descomponedores/Descomponedor/Desintegradores | 0.2
: Un tipo | ~Bacterias/Hongos/Bacteria/Hongo | 0.2
: Otro tipo | ~Hongos/Bacterias/Hongo/Bacteria | 0.2
! Dibujar las flechas al revés, del que come al comido. La flecha dice adónde va la energía.
! Poner a la paloma en un solo nivel. Come de dos: es omnívora.
! Contestar con lo que sabes del animal en vez de leer la red. En la naturaleza la musaraña come sobre todo insectos; aquí su flecha sale de la planta, y se corrige lo que está dibujado.

# 4A | 2,5 | Materia y reacciones | El átomo de hidrógeno
En la imagen se representa un átomo de hidrógeno, formado por un protón que forma el núcleo y un electrón orbitando alrededor de ese núcleo. El radio del átomo de hidrógeno es $R=5*10^{-11}$ m. La masa del electrón es $m_e=9.1*10^{-31}$ kg y la masa del protón $m_p=1.7*10^{-27}$ kg, mientras que la carga en valor absoluto del electrón y del protón es la misma y vale $q=1.6*10^{-19}$ C.
%e dib 100 52 | arco 50 27 21 0 360 azul & bola p 50 27 3.4 rojo + & t 50 35 protón & bola e 35 12 2.2 azul − & t 24 9 electrón & punt 50 27 71 27 gris & t 61 24 R
Responda a las siguientes cuestiones:
a) (0,8 puntos) Calcule la fuerza eléctrica con la que el protón atrae al electrón teniendo en cuenta que la constante de Coulomb vale $K=9*10^9$ N m²/C². ¿La fuerza calculada es atractiva o repulsiva? Indique el resultado con notación científica.
b) (0,8 puntos) Razone cómo varía el radio atómico en la Tabla Periódica: si crece o decrece a lo largo de un grupo, y si crece o decrece a lo largo de un período.
c) (0,3 puntos) El protón y el electrón son dos partículas subatómicas. ¿Cuál es la tercera? ¿Tiene carga? ¿Dónde se encuentra?
d) (0,6 puntos) ¿Cuál es el número atómico del hidrógeno? ¿Y el número másico? ¿Qué diferencia hay entre ambos?
~ Átomos y tabla periódica | materia-reacciones
%s dib 100 52 | arco 50 27 21 0 360 azul & bola p 50 27 3.4 rojo + & bola e 50 6 2.2 azul − & punt 50 24 50 9 gris & t 45 16 R :: Un protón y un electrón, a una distancia R | +flecha 50 9 50 16 verde & +flecha 50 23 50 18 verde & t 66 18 se atraen :: Cargas de distinto signo: atracción
> La masa no hace falta para la fuerza eléctrica. El enunciado la da de más: usa solo las cargas y la distancia.
## a) i)
- Es la **ley de Coulomb**. La distancia es el radio: ^0 $$F=K\frac{q_1 q_2}{R^2}=9*10^9*\frac{(1.6*10^{-19})^2}{(5*10^{-11})^2}$$
- Arriba: $(1.6*10^{-19})^2=2.56*10^{-38}$. Abajo: $(5*10^{-11})^2=2.5*10^{-21}$.
- $F=9*10^9*1.024*10^{-17}=9.2*10^{-8}$ N.
= $F=9.2*10^{-8}$ N
## a) ii)
- Es **atractiva**: las cargas tienen signo contrario. ^1
: La fuerza es | *Atractiva ; Repulsiva | 0.2
## b) i)
%a tp radio :: Hacia abajo crece; hacia la derecha mengua
- **Al bajar por un grupo, crece. Al avanzar por un período, decrece.** ^0
: Al bajar por un grupo | *Crece ; Decrece | 0.2
: Al avanzar por un período | Crece ; *Decrece | 0.2
## b) ii)
%a dib 100 52 | bola n1 26 26 3 rojo + & arco 26 26 8 0 360 azul & t 26 45 1 capa & bola n2 72 26 3 rojo + & arco 72 26 8 0 360 azul & arco 72 26 13 0 360 azul & arco 72 26 18 0 360 azul & t 72 49 3 capas :: Bajar en el grupo: más capas, más grande | ! bola n3 26 26 3 rojo +3 & arco 26 26 17 0 360 azul & t 26 48 3 protones & bola n4 72 26 4 rojo +9 & arco 72 26 11 0 360 azul & t 72 48 9 protones :: Avanzar en el período: misma capa, más tirón, más pequeño
- **En el grupo,** cada fila añade una **capa** de electrones, más lejos del núcleo. ^0
- **En el período,** la capa es la misma, pero el núcleo tiene más **protones** y tira con más fuerza de los electrones. ^1
+ 0.2 | Por qué en el grupo: hay más capas | capas/capa/niveles/nivel
+ 0.2 | Por qué en el período: más carga del núcleo que atrae | protones/nuclear/nucleo/atraccion/atrae/atraidos/carga
## c)
- Es el **neutrón**. **No tiene carga** y está en el **núcleo**, con los protones. El hidrógeno más común es el único átomo que no lleva ninguno.
: Tercera partícula | ~Neutrón/El neutrón/Neutrones | 0.1
: ¿Tiene carga? | Sí ; *No | 0.1
: Dónde está | ~Núcleo/En el núcleo/El núcleo | 0.1
## d) i)
- **Número atómico, Z = 1.** Tiene un protón. **Número másico, A = 1.** El hidrógeno común no tiene neutrones: 1 + 0.
: Número atómico | 1/Z=1/Z = 1 | 0.15
: Número másico | 1/A=1/A = 1 | 0.15
## d) ii)
- **El atómico** cuenta los **protones**: dice qué elemento es. **El másico** suma **protones y neutrones**.
- **La diferencia** entre los dos, A − Z, es el **número de neutrones**. En el deuterio, otro isótopo, A = 2.
+ 0.3 | El atómico cuenta protones; el másico, protones y neutrones | protones, neutrones
! Olvidar elevar al cuadrado la distancia. Es el fallo más caro: cambia el resultado por miles de millones.

# 4B | 2,5 | Materia y reacciones | De qué están hechos la corteza, tu cuerpo y el Sol
La siguiente figura muestra la composición elemental en la corteza terrestre (A), el cuerpo humano (B) y el sistema solar (C).
%e dib 100 62 | t 32.0 5.0 A: corteza terrestre (%) & linea 2 28 62 28 tinta & poli naranja 3.1,10.0 6.9,10.0 6.9,28 3.1,28 & t 5.0 7.8 46 & t 5.0 30.6 O & poli naranja 9.1,17.0 12.9,17.0 12.9,28 9.1,28 & t 11.0 14.8 28 & t 11.0 30.6 Si & poli naranja 15.1,24.9 18.9,24.9 18.9,28 15.1,28 & t 17.0 22.7 8 & t 17.0 30.6 Al & poli naranja 21.1,25.7 24.9,25.7 24.9,28 21.1,28 & t 23.0 23.5 6 & t 23.0 30.6 Fe & poli naranja 27.1,26.4 30.9,26.4 30.9,28 27.1,28 & t 29.0 24.2 4 & t 29.0 30.6 Ca & poli naranja 33.1,27.2 36.9,27.2 36.9,28 33.1,28 & t 35.0 25.0 2 & t 35.0 30.6 Na & poli naranja 39.1,27.2 42.9,27.2 42.9,28 39.1,28 & t 41.0 25.0 2 & t 41.0 30.6 Mg & poli naranja 45.1,27.2 48.9,27.2 48.9,28 45.1,28 & t 47.0 25.0 2 & t 47.0 30.6 K & poli naranja 51.1,27.5 54.9,27.5 54.9,28 51.1,28 & t 53.0 25.3 <1 & t 53.0 30.6 Ti & poli naranja 57.1,27.5 60.9,27.5 60.9,28 57.1,28 & t 59.0 25.3 <1 & t 59.0 30.6 H & t 83.0 5.0 C: sistema solar (%) & linea 68 28 98 28 tinta & poli lila 69.8,10.0 76.2,10.0 76.2,28 69.8,28 & t 73.0 7.8 94 & t 73.0 30.6 H & poli lila 79.8,26.9 86.2,26.9 86.2,28 79.8,28 & t 83.0 24.7 6 & t 83.0 30.6 He & poli lila 89.8,27.5 96.2,27.5 96.2,28 89.8,28 & t 93.0 25.3 0,1 & t 93.0 30.6 resto & t 46.0 36.0 B: cuerpo humano (%) & linea 16 58 76 58 tinta & poli azul 18.2,41.0 25.8,41.0 25.8,58 18.2,58 & t 22.0 38.8 61 & t 22.0 60.6 O & poli azul 30.2,51.6 37.8,51.6 37.8,58 30.2,58 & t 34.0 49.4 23 & t 34.0 60.6 C & poli azul 42.2,55.2 49.8,55.2 49.8,58 42.2,58 & t 46.0 53.0 10 & t 46.0 60.6 H & poli azul 54.2,57.4 61.8,57.4 61.8,58 54.2,58 & t 58.0 55.2 2 & t 58.0 60.6 Ca & poli azul 66.2,56.9 73.8,56.9 73.8,58 66.2,58 & t 70.0 54.7 4 & t 70.0 60.6 K, Mg, Na…
Responda a las siguientes cuestiones:
a) (0,8 puntos) Según la figura A, mencione una propiedad física o química de cada uno de los dos metales más abundantes en la corteza terrestre. Diga qué tipo de enlace forman dos o más átomos de un mismo metal y en qué consiste.
b) (0,8 puntos) La combinación de los tres elementos más abundantes que aparecen en la figura B puede originar dos tipos de biomoléculas presentes e indispensables en todos los seres vivos. ¿Qué biomoléculas son? Indique dos diferencias en cuanto a la producción de energía entre ellas.
c) (0,9 puntos) El hidrógeno es el elemento mayoritario en el Universo y también en el Sistema Solar. Este elemento puede convertirse en helio por una reacción química. ¿Qué reacción es esta y en qué consiste? ¿Qué tipo de elemento es el He y qué enlaces formaría con otros elementos?
~ Elementos, enlaces y fusión | materia-reacciones universo-tierra
%s barras % | *O 46 ; Si 28 ; *Al 8 ; *Fe 6 ; Ca 4
> Ojo con el silicio: es el segundo más abundante, pero no es un metal. Los dos metales son el aluminio y el hierro.
## a)
- **Aluminio:** ligero (poca densidad) y no se oxida por dentro, porque se cubre de una capa fina de óxido. ^2
- **Hierro:** duro, atraído por los imanes, y se **oxida** con el aire húmedo. ^3
- **Enlace metálico:** los átomos sueltan electrones que se mueven entre todos, como una **nube** que mantiene unidos los iones positivos. Por eso conducen la corriente y se pueden doblar.
+ 0.2 | Aluminio con una propiedad | aluminio/al, ligero/densidad/conductor/conduce/maleable/ductil/anfotero/oxida/oxido/reciclable/brillo
+ 0.2 | Hierro con una propiedad | hierro/fe, magnetico/ferromagnetico/imanes/oxida/duro/ductil/conductor/conduce/maleable/denso/iman
+ 0.2 | Enlace metálico | metalico
+ 0.2 | Electrones libres compartidos por todos los cationes | electrones/nube/mar/deslocalizados
## b) i)
- Con **O, C y H** se forman los **glúcidos** y los **lípidos**.
: Una biomolécula | ~Glúcidos/Lípidos/Hidratos de carbono/Carbohidratos/Glúcido/Lípido/Grasas/Azúcares | 0.2
: La otra | ~Lípidos/Glúcidos/Hidratos de carbono/Carbohidratos/Lípido/Glúcido/Grasas/Azúcares | 0.2
## b) ii)
- **Cuánta energía:** un gramo de grasa da unas **9 kcal**; uno de glúcido, unas **4**.
- **Cuándo:** los glúcidos son energía **rápida**, la primera que se gasta; los lípidos, **reserva** a largo plazo. Y los glúcidos pueden dar energía sin oxígeno, en la fermentación; los lípidos, no.
+ 0.2 | Los lípidos dan más energía por gramo | 9/4/mas/doble/gramo
+ 0.2 | Los glúcidos, inmediata; los lípidos, de reserva | reserva/rapida/inmediata/lenta/largo/anaerobia/oxigeno
## c)
- Es la **fusión nuclear**, la reacción del Sol: **cuatro núcleos de hidrógeno** acaban formando uno de **helio**. Hacen falta millones de grados.
- Se pierde un poco de masa, que se convierte en muchísima **energía**. El enunciado la llama química, pero es **nuclear**: cambian los núcleos, no los electrones.
- **El helio es un gas noble.** Tiene su única capa llena, con dos electrones, así que es estable y **no forma enlaces** con otros elementos.
+ 0.2 | Fusión nuclear | fusion
+ 0.3 | Núcleos de hidrógeno que se unen y liberan energía | unen/une/union/nucleos/unirse/fusionan, energia/calor/temperatura/temperaturas
+ 0.2 | El helio es un gas noble | noble/nobles/inerte
+ 0.2 | No forma enlaces | ninguno/no/ningun/estable
! Contestar fisión. La fisión parte núcleos grandes, como el uranio; la fusión une núcleos pequeños.
`);
PAU.examen('generales', '26o', 2026, 'Ordinaria', 'https://www.ucm.es/file/ciencias-generales-5', String.raw`
# 1 | 2,5 | La vida | El mono obeso y el genotipo ahorrador
| En las sociedades desarrolladas y en algunos países emergentes, las enfermedades de la opulencia afectan a gran parte de la población mayor de cuarenta años y, últimamente están amenazando a nuestros hijos. Nuestros genes juegan un papel fundamental en el desarrollo de estas enfermedades; muchas de ellas proceden de la incompatibilidad entre el diseño evolutivo de nuestro organismo y el uso inadecuado que de él hacemos. Se ha dicho que somos hijos del hambre, ya que nuestra especie tuvo que adaptarse a cientos de miles de años de penuria alimentaria. […] Estos genes hoy, en una época de abundancia permanente, pueden ser responsables de la obesidad y de las enfermedades de la opulencia (síndrome metabólico y enfermedades relacionadas).
| *Modificado de «El mono obeso», José Enrique Campillo Álvarez (2004). El texto entero está en el examen oficial.*
a) (0,4 puntos) En el texto se hace referencia a la obesidad. Indique si se trata de una enfermedad infecciosa o no y explique por qué.
b) (1,2 puntos) Cite dos ejemplos más de cada tipo (enfermedades infecciosas y no infecciosas) e indique cuáles estarían relacionadas con la obesidad (enfermedades de la opulencia) y por qué.
c) (0,3 puntos) Explique qué quiere decir el autor con el «genotipo ahorrador».
d) (0,6 puntos) Además de factores genéticos, cite tres factores que puedan contribuir a aumentar la obesidad o a disminuirla.
~ Salud y evolución | evolucion-salud
%s dib 100 54 | ico a 20 16 7 verde leaf & t 20 29 pocos días con comida & ico b 50 16 7 ambar piggy-bank & t 50 29 genes que guardan & ico c 80 16 7 azul heart & t 80 29 sobrevive :: Hace cien mil años, guardar grasa salvaba la vida | ! ico a2 20 16 7 rojo store & t 20 29 comida todos los días & ico b2 50 16 7 ambar piggy-bank & t 50 29 los mismos genes & ico c2 80 16 7 rojo heart-crack & t 80 29 obesidad :: Hoy, los mismos genes guardan de más | t 50 42 el cuerpo no ha cambiado; la despensa, sí :: Genotipo ahorrador
> Infecciosa quiere decir que la causa un **microorganismo** y que se puede contagiar. Pregúntate eso en cada caso.
## a)
- **No es infecciosa.** No la causa ningún **microorganismo** ni se contagia. Aparece por la suma de genes, dieta y poca actividad.
+ 0.1 | No es infecciosa | no
+ 0.3 | No la causa ni la transmite ningún patógeno | microorganismo/microorganismos/patogeno/patogenos/bacteria/virus/contagia/contagiosa/transmite
## b)
- **Infecciosas:** la **gripe**, por un virus, y la **tuberculosis**, por una bacteria.
- **No infecciosas:** la **diabetes tipo 2** y la **hipertensión**.
- **Relacionadas con la obesidad:** esas dos últimas, además de la arteriosclerosis y los infartos.
- **Por qué:** la grasa de más se deposita en las **arterias**, que se estrechan, y el corazón tiene que empujar con más fuerza. Y las células dejan de hacer caso a la **insulina**, así que sube el azúcar en sangre.
+ 0.4 | Dos infecciosas | gripe/covid/sida/vih/hepatitis/sarampion/varicela/malaria/resfriado, tuberculosis/colera/neumonia/salmonelosis/covid/sida/malaria/tetanos/hepatitis/sarampion/varicela/gripe
+ 0.4 | Dos no infecciosas | diabetes/hipertension/cancer/colesterol/alzheimer/arteriosclerosis, hipertension/cancer/colesterol/infarto/cardiovasculares/arteriosclerosis/alzheimer/ictus/diabetes/asma
+ 0.4 | Cuáles se relacionan con la obesidad y por qué | grasa/grasas/arterias/azucar/azucares/colesterol/insulina
## c)
- Son los **genes que ayudan a guardar energía** en forma de grasa. Fueron una ventaja cuando faltaba comida: quien los tenía aguantaba mejor el hambre y dejaba más hijos. ^0
- Hoy, con comida siempre a mano, esos genes siguen guardando y nos hacen engordar. ^2
+ 0.3 | Genes para acumular reservas en épocas de escasez | acumular/almacenar/reservas/guardar/ahorrar/acumulaba, escasez/hambre/penuria/evolucion/comida
## d)
- **La aumentan:** el **sedentarismo**; la **comida rápida** y los azúcares; la **ansiedad** o dormir poco.
- **La disminuyen:** el **ejercicio**, una dieta equilibrada o, en casos extremos, la cirugía.
+ 0.2 | Un factor | sedentarismo/sedentaria/ejercicio/deporte/actividad
+ 0.2 | Otro | dieta/alimentacion/azucares/azucar/grasas/comida/ultraprocesados/bolleria
+ 0.2 | Un tercero | estres/ansiedad/sueño/dormir/psicologicos/sociales/cirugia/pantallas/economicos/publicidad/calorias/hormonas/medicamentos
! Decir que la obesidad no es una enfermedad porque no se contagia. Hay enfermedades que no son infecciosas.

# 2A | 2,5 | La vida | Una enfermedad ligada al cromosoma X
Imagine una enfermedad recesiva ligada al cromosoma X en el que las mujeres son portadoras. Suponga que un hombre no enfermo tiene hijos con una mujer portadora.
a) (0,5 puntos) Haga un esquema del cruzamiento.
b) (1 punto) Indique el porcentaje de hijas normales y de portadoras y el de hijos normales y el de los que padezcan la enfermedad.
c) (0,2 puntos) Ponga un ejemplo de una enfermedad de este tipo.
d) (0,8 puntos) Explique cuál es la diferencia entre fenotipo y genotipo. Ponga un ejemplo reflejado en el cuadro de cruzamiento del apartado a.
~ Herencia ligada al sexo | gen-insulina biologia-general
%s cruce X^H X^h ; X^H Y | padres :: Madre portadora, padre sano | hijos :: Cuatro casos, igual de probables | marca X^hY :: Uno de cada cuatro, enfermo: siempre varón | marca X^HX^h :: Una de cada cuatro, portadora: sana, pero puede transmitirla
> El hombre tiene una sola X. Si le toca la mala, no hay otra que la tape: por eso enferman ellos.
## a)
- Llama $X^H$ a la X sana y $X^h$ a la que lleva la enfermedad. ^0
- **Padre sano:** $X^HY$. **Madre portadora:** $X^HX^h$. ^1
- El padre da $X^H$ o $Y$; la madre, $X^H$ o $X^h$. Se cruzan en un cuadro de cuatro casillas. ^2
= $X^HX^H$, $X^HX^h$, $X^HY$ y $X^hY$
## b)
- Cada casilla es **una de cuatro, el 25 %**. ^2
- Hijas sanas $X^HX^H$, 25 %; portadoras $X^HX^h$, 25 %; hijos sanos $X^HY$, 25 %; **enfermos** $X^hY$, 25 %. ^3
- Visto por sexos: la mitad de las hijas es portadora y **la mitad de los hijos varones, enferma**. ^4
: Hijas normales | 25/25 %/25%/1/4 | 0.25
: Hijas portadoras | 25/25 %/25%/1/4 | 0.25
: Hijos normales | 25/25 %/25%/1/4 | 0.25
: Hijos enfermos | 25/25 %/25%/1/4 | 0.25
## c)
- La **hemofilia**, en la que la sangre no coagula bien. También el **daltonismo**, que impide distinguir algunos colores.
: Un ejemplo | ~Hemofilia/Daltonismo/La hemofilia/El daltonismo/Distrofia muscular de Duchenne/Distrofia muscular | 0.2
## d)
- **Genotipo:** la información genética, los alelos que llevas. **Fenotipo:** lo que se ve o se puede medir de ella.
- **Ejemplo:** la hija $X^HX^H$ y la hija $X^HX^h$ tienen **distinto genotipo** y el **mismo fenotipo**: las dos están sanas. ^4
+ 0.4 | Genotipo: genes; fenotipo: caracteres que se observan | genes/alelos/genetica/adn, observables/observable/visible/manifiesta/caracteres/externo/ve/expresion/observa
+ 0.4 | Ejemplo del cuadro: XᴴXᴴ y XᴴXʰ, las dos sanas | portadora/xhxh/xx/sana/sanas/normal
! Decir que las portadoras están «un poco enfermas». Son sanas: el alelo dominante tapa al otro.

# 2B | 2,5 | La vida | El ribosoma y los tres ARN
La síntesis de proteínas se produce en el interior celular mediante la unión de los aminoácidos de uno en uno. El aminoácido que se incorpora en cada paso de la síntesis de una proteína corresponde al indicado por la secuencia de nucleótidos del ADN, conforme al denominado código genético que establece qué triplete de nucleótidos codifica para cada aminoácido.
a) (0,5 puntos) Mencione cómo se denomina la estructura celular/orgánulo compuesta por dos subunidades en la que se desarrolla el proceso de síntesis de proteínas.
b) (1,8 puntos) Nombre los tres tipos de ARN que participan en el proceso de síntesis proteica, y señale la función de cada uno de ellos.
c) (0,2 puntos) ¿Cómo se denomina también el proceso de síntesis de proteínas a partir de ARN?
~ Del gen a la proteína | gen-insulina
%s traduce TACGGACTTATC | molde :: La receta, en el ADN | arn :: Una copia sale del núcleo: el ARN mensajero | codones :: Se lee de tres en tres letras | lee 1 :: El ribosoma lee y el ARN de transferencia trae el aminoácido | lee 2 :: Uno detrás de otro | fin :: La proteína, terminada
> Piensa en una cocina: el mensajero es la receta copiada, el ribosoma es el cocinero y el de transferencia trae los ingredientes.
## a)
- El **ribosoma**. Tiene una subunidad grande y otra pequeña, que se cierran sobre el ARN mensajero. ^4
: Se llama | ~Ribosoma/El ribosoma/Ribosomas/Los ribosomas | 0.5
## b)
- **ARN mensajero (ARNm):** **copia** la información del ADN y la lleva del núcleo al ribosoma. ^2
- **ARN de transferencia (ARNt):** **trae el aminoácido** que toca. Por un lado lo lleva cogido y por el otro tiene el **anticodón**, tres letras que encajan con el codón del mensajero. ^4
- **ARN ribosómico (ARNr):** **forma parte del ribosoma**, junto con proteínas, y une los aminoácidos. ^5
+ 0.6 | ARN mensajero: lleva la información del ADN al ribosoma | mensajero/arnm, informacion/copia/adn/mensaje
+ 0.6 | ARN de transferencia: lleva los aminoácidos | transferencia/transferente/arnt, aminoacidos/aminoacido/anticodon
+ 0.6 | ARN ribosómico: forma el ribosoma | ribosomico/ribosomal/arnr, forma/forman/estructura/compone/parte/constituye
## c)
- **Traducción:** se pasa de un idioma de letras, el del ARN, a otro de aminoácidos. ^6
: También se llama | ~Traducción/La traducción | 0.2
! Confundir transcripción y traducción. Transcribir es copiar de ADN a ARN; traducir, pasar de ARN a proteína.

# 3A | 2,5 | Fuerzas y movimiento | Un satélite siempre encima del mismo punto
Desde los años 60, los satélites geoestacionarios han permitido las telecomunicaciones, la previsión meteorológica y la observación de la Tierra. Un satélite geoestacionario se mueve alrededor del planeta describiendo una órbita circular en el plano del ecuador. Su periodo de revolución coincide con el de rotación de la Tierra, es decir tarda 24 h en completar una vuelta alrededor de la Tierra, por lo que siempre se mantiene sobre el mismo punto del planeta. En la figura se representa la órbita geoestacionaria de un satélite de masa $m=1.2*10^3$ kg respecto a la Tierra. La masa de la Tierra es de $M=5.97*10^{24}$ kg.
%e dib 100 46 | curva rojo 94.0,24.0 92.5,26.8 88.1,29.5 81.1,31.8 72.0,33.5 61.4,34.6 50.0,35.0 38.6,34.6 28.0,33.5 18.9,31.8 11.9,29.5 7.5,26.8 6.0,24.0 7.5,21.2 11.9,18.5 18.9,16.2 28.0,14.5 38.6,13.4 50.0,13.0 61.4,13.4 72.0,14.5 81.1,16.2 88.1,18.5 92.5,21.2 94.0,24.0 & +bola T 50 24 10 azul & +t 50 24 Tierra & +ico s 94 24 4 gris satellite & cota 60 24 90 24 tinta 36 000 km
a) (1,2 puntos) Enumere las cuatro fuerzas fundamentales de la naturaleza y describa brevemente cómo actúa cada una de ellas.
b) (0,8 puntos) Calcule la fuerza gravitatoria con la que la Tierra atrae al satélite teniendo en cuenta que la constante de gravitación universal vale $G=6.67*10^{-11}$ N m²/kg². Puede despreciar el radio de la Tierra. ¿La fuerza calculada es atractiva o repulsiva? Indique el resultado con notación científica.
c) (0,5 puntos) Ahora el satélite deja de ser geoestacionario y tarda dos días en dar la vuelta a la Tierra. Razone si su velocidad angular aumenta o disminuye y en qué proporción con respecto al satélite geoestacionario.
~ Gravitación y fuerzas | fuerzas-energia
%s dib 100 52 | arco 50 27 21 0 360 rojo & +bola T 50 27 7 azul Tierra & +ico s 71 27 3.6 gris satellite & corre gris n 3 50,6 71,27 50,48 29,27 50,6 :: Una vuelta al día, a la vez que la Tierra | +flecha 67 27 59 27 verde & t 63 21 F :: La gravedad tira hacia la Tierra | t 50 1 dos días por vuelta: gira la mitad de rápido :: El doble de tiempo, la mitad de velocidad angular
> Pasa los kilómetros a metros antes de nada: 36 000 km son 3,6·10⁷ m. Ahí se pierden la mitad de los puntos.
## a)
- **Gravitatoria:** atrae a todo lo que tiene **masa**. Es la más débil, pero llega a cualquier distancia. ^1
- **Electromagnética:** actúa entre **cargas**. Atrae o repele. Sujeta los electrones al núcleo.
- **Nuclear fuerte:** mantiene unidos **protones y neutrones** en el núcleo. Es la más intensa y solo llega dentro de él.
- **Nuclear débil:** aparece en la **radiactividad**: convierte unas partículas en otras, como un neutrón en un protón.
+ 0.3 | Gravitatoria: entre masas | gravitatoria/gravedad, masa/masas
+ 0.3 | Electromagnética: entre cargas | electromagnetica, carga/cargas/cargadas/electrica
+ 0.3 | Nuclear fuerte: une el núcleo | fuerte, nucleo/protones/neutrones
+ 0.3 | Nuclear débil: desintegración radiactiva | debil, radiactiva/radiactividad/desintegracion/desintegraciones/beta/transforma
## b) i)
- $R=36\,000$ km $=3.6*10^7$ m. ^0
- **Ley de gravitación universal:** $$F=G\frac{M m}{R^2}=6.67*10^{-11}*\frac{5.97*10^{24}*1.2*10^3}{(3.6*10^7)^2}$$
- Arriba: $4.78*10^{17}$. Abajo: $1.296*10^{15}$. ^1
- $F=3.69*10^2$ N. ^1
= $F=3.69*10^2$ N
## b) ii)
- Es **atractiva**: la gravedad nunca repele. ^1
: La fuerza es | *Atractiva ; Repulsiva | 0.2
## c)
- La velocidad angular dice qué ángulo gira por segundo: $\omega=\frac{2\pi}{T}$. ^0
- El período $T$ pasa de un día a **dos: el doble**. Como está dividiendo, $\omega$ se queda en la **mitad**. ^2
: La velocidad angular | Aumenta ; *Disminuye | 0.3
: En qué proporción | *A la mitad ; Al doble ; A la cuarta parte | 0.2
! Dejar la distancia en kilómetros: el resultado sale un millón de veces mayor.

# 3B | 2,5 | Fuerzas y movimiento | Empujar una caja con rozamiento
Una persona empuja una caja de 20 kg sobre una superficie horizontal. El coeficiente de rozamiento cinético entre la caja y el suelo es $\mu=0.2$. La persona aplica una fuerza constante de 60 N en dirección horizontal. Se toma $g=9.8$ m/s².
a) (0,4 puntos) Dibuje el diagrama de fuerzas que actúan sobre la caja.
b) (0,8 puntos) Calcule la fuerza de rozamiento que actúa sobre la caja.
c) (0,8 puntos) Calcule la fuerza resultante y explique qué ocurriría con el movimiento de la caja si la persona dejara de empujarla.
d) (0,5 puntos) Calcule la desaceleración que tendría la caja si la persona dejara de empujarla.
~ Fuerzas y rozamiento | fuerzas-energia energia-trabajo
%s dib 100 54 | linea 6 42 94 42 tinta & caja c 50 33 22 18 ambar 20 kg :: Una caja en el suelo | +flecha 50 42 50 53 rojo & t 57 50 P & +flecha 50 24 50 9 azul & t 56 12 N :: Hacia abajo, el peso; hacia arriba, el suelo | +flecha 61 30 86 30 verde & t 80 25 60 N :: El empujón | +flecha 39 38 24 38 lila & t 18 34 39,2 N :: El rozamiento, siempre en contra | t 80 14 resultante: 20,8 N :: Gana el empujón: acelera | ! linea 6 42 94 42 tinta & caja d 50 33 22 18 ambar 20 kg & flecha 39 38 24 38 lila & t 18 34 39,2 N & t 50 12 a = −1,96 m/s² :: Sin empujón solo queda el rozamiento: frena
> Dos ejes, dos cuentas: en vertical las fuerzas se anulan y dan la normal; en horizontal, empujón menos rozamiento.
## a)
- **Peso** $P$, hacia abajo. **Normal** $N$, hacia arriba. ^1
- **Fuerza aplicada** de 60 N, hacia delante. **Rozamiento** $F_r$, hacia atrás. ^3
= Cuatro fuerzas: P abajo, N arriba, 60 N adelante y F_r atrás
## b)
- En vertical no se mueve, así que la normal iguala al peso: $N=m g=20*9.8=196$ N. ^1
- $F_r=\mu N=0.2*196=39.2$ N. ^3
= $F_r=39.2$ N
## c) i)
- $F=60-39.2=20.8$ N hacia delante: la caja **acelera**. ^4
= $F=20.8$ N
## c) ii)
- **Si deja de empujar,** solo queda el rozamiento, en contra del movimiento. La caja no se para de golpe: **frena poco a poco hasta detenerse**. ^5
+ 0.4 | Solo actúa el rozamiento: la caja frena hasta pararse | rozamiento, frena/frenaria/frenar/parar/pararse/detiene/detenerse/detendra/desacelera/para/detendria
## d)
- Segunda ley de Newton con la única fuerza que queda: $-F_r=m a$. ^5 $$a=\frac{-39.2}{20}=-1.96\ \mathrm{m/s^2}$$
- El signo menos dice que va contra el movimiento.
= $a=-1.96$ m/s²
! Dividir los 20,8 N entre la masa en el apartado d. Esa era la resultante con empujón; sin él, solo están los 39,2 N.

# 4A | 2,5 | Materia y reacciones | Enlaces, Lewis y puentes de hidrógeno
Resuelva las siguientes cuestiones:
a) (0,6 puntos) Explique brevemente en qué consisten los enlaces iónico, covalente y metálico. Mencione una propiedad característica de las sustancias con estos enlaces.
b) (0,6 puntos) Dibuje el diagrama de Lewis de la molécula de agua (H₂O). Explique cómo se aplica la regla del octeto en esta molécula.
c) (0,7 puntos) Defina qué es un puente de hidrógeno e indique un ejemplo de molécula que lo contenga.
d) (0,6 puntos) Defina reacción exotérmica y endotérmica y ponga un ejemplo de cada una.
~ Enlaces y reacciones | materia-reacciones cambios-reacciones
%s solido ionico :: Iones de signo contrario, ordenados | metal :: Iones positivos en una nube de electrones
> Fíjate en qué pasa con los electrones: se ceden (iónico), se comparten (covalente) o van sueltos (metálico).
## a)
- **Iónico:** un metal **cede** electrones a un no metal; quedan iones que se atraen. NaCl. **Propiedad:** funde a temperatura muy alta y conduce disuelto en agua. ^0
- **Covalente:** dos no metales **comparten** electrones. $\mathrm{H_2O}$. **Propiedad:** si son moléculas, funden y hierven a temperaturas bajas y no conducen.
- **Metálico:** los electrones van **sueltos** entre los iones del metal. Fe. **Propiedad:** conduce muy bien la electricidad y se deja doblar. ^1
+ 0.2 | Iónico y su propiedad | ionico/ionica, transferencia/cede/ceden/iones/atraccion/cationes, fusion/soluble/solubles/fragil/fragiles/conduce/conductores/disolucion/duros
+ 0.2 | Covalente y su propiedad | covalente, comparten/comparte/compartir/comparticion, bajos/bajo/conducen/conduce/aislantes/fusion/insolubles
+ 0.2 | Metálico y su propiedad | metalico/metal, nube/libres/deslocalizados/mar, conducen/conductores/conductor/conductividad/maleables/ductiles/conduce/brillo
## b)
%a lewis H2O | une | libres | octeto
- El oxígeno trae **6** electrones de valencia y cada hidrógeno, **1**. ^0
- Comparte un par con cada hidrógeno y le quedan **dos pares libres**. ^2
- **El oxígeno cumple el octeto:** 4 de los enlaces y 4 libres, 8. **El hidrógeno, no:** le bastan **2**, como al helio. ^3
+ 0.3 | Dibujo: O en el centro, dos enlaces y dos pares libres | pares/par/libres/enlaces/solitarios
+ 0.3 | El oxígeno llega a 8; el hidrógeno, a 2 | 8/ocho/octeto, 2/dos/dueto/helio
## c)
%a mol H2O | libres | dip
- Es una **atracción entre moléculas**: un **hidrógeno** unido a un átomo muy electronegativo (**N, O o F**) se siente atraído por el par libre de otro N, O o F. ^2
- No es un enlace dentro de la molécula: es más débil, pero suma mucho. Por eso el **agua** es líquida a temperatura ambiente. También $\mathrm{HF}$ y $\mathrm{NH_3}$, y las dos cadenas del ADN.
+ 0.5 | Atracción entre un H unido a N, O o F y otro átomo de N, O o F | hidrogeno, electronegativo/electronegativos/oxigeno/fluor/nitrogeno/n/o/f, fuerza/atraccion/interaccion/intermolecular/une/union
+ 0.2 | Un ejemplo | agua/h2o/hf/nh3/amoniaco/adn/etanol/alcohol
## d)
%a perfil -90 60 | ea :: La cuesta de entrada: energía de activación | dh :: Acaba más abajo: ha soltado energía
- **Exotérmica: desprende** energía. Los productos tienen menos que los reactivos. La combustión del metano. ^2
- **Endotérmica: absorbe** energía. Los productos tienen más. La fotosíntesis, o descomponer la caliza calentándola.
+ 0.3 | Exotérmica: libera energía, con un ejemplo | libera/desprende/desprenden/liberan, combustion/quemar/metano/madera/neutralizacion/oxidacion
+ 0.3 | Endotérmica: absorbe energía, con un ejemplo | absorbe/necesita/absorben, fotosintesis/descomposicion/caliza/carbonato/electrolisis
! Dibujar el agua en línea recta y sin los pares libres. Los dos pares libres valen puntos.

# 4B | 2,5 | Materia y reacciones | El diagrama de fases del CO₂
La figura muestra el diagrama de fases del CO₂. Responda a las siguientes cuestiones:
%e dib 100 56 | linea 14 50 92 50 tinta & linea 14 50 14 4 tinta & t 10 4 P & t 92 54 T & curva azul 22,44 32,38 42,31 & linea 42 31 49 8 naranja & curva azul 42,31 54,31 68,24 82,9 & punt 14 19 88 19 gris & +bola pt 42 31 1.4 tinta & t 30 28 punto triple & T 26 15 sólido & T 59 12 líquido & T 64 41 gas & +bola A 45.7 19 2.8 papel A & +bola B 73.6 19 2.8 papel B
a) (0,2 puntos) Si se mantiene constante la temperatura, ¿qué variable hay que modificar y cómo para convertir el CO₂ gaseoso en líquido?
b) (0,4 puntos) Para un determinado valor de presión, ¿cómo se denominan los fenómenos que ocurren en los puntos A y B si hacemos aumentar la temperatura? ¿Y si la hacemos descender?
c) (0,7 puntos) ¿A qué se llama calor específico de una sustancia?
d) (1,2 puntos) Calcule el calor necesario para que 0,5 L de CO₂ pasen de 25 °C a 75 °C. Datos: $C_e(\mathrm{CO_2})=849$ J kg⁻¹ K⁻¹; densidad del CO₂ $=1.9*10^{-3}$ kg/L.
~ Cambios de estado y calor | cambios-reacciones calor
%s dib 100 56 | linea 14 50 92 50 tinta & linea 14 50 14 4 tinta & t 10 4 P & t 92 54 T & curva azul 22,44 32,38 42,31 & linea 42 31 49 8 naranja & curva azul 42,31 54,31 68,24 82,9 & punt 14 19 88 19 gris & +bola pt 42 31 1.4 tinta & t 30 28 punto triple & T 26 15 sólido & T 59 12 líquido & T 64 41 gas & +bola A 45.7 19 2.8 papel A & +bola B 73.6 19 2.8 papel B :: Tres zonas y las líneas que las separan | v1=+flecha 56 38 56 24 rojo & v2=+t 78 32 más presión :: Hacia arriba, sin tocar la temperatura: gas a líquido | quita v1 & quita v2 & v3=+flecha 34 23 88 23 rojo & v4=+t 53 26 fusión & v5=+t 84 27 ebullición :: Calentar: hacia la derecha | quita v3 & quita v4 & quita v5 & +flecha 88 23 34 23 azul & +t 55 26.4 solidificación & +t 86 27 condensación :: Enfriar: hacia la izquierda
> Lee el diagrama como un mapa: hacia la derecha, más temperatura; hacia arriba, más presión. Al cruzar una línea, cambia de estado.
## a)
- Ponte en la zona del gas y sube en vertical, sin mover la temperatura: cruzas la línea y llegas al líquido. Hay que **aumentar la presión**. ^1
: Qué variable | *La presión ; La densidad ; El volumen de la botella | 0.1
: Cómo | *Aumentarla ; Disminuirla | 0.1
## b)
- **Al calentar** vas hacia la derecha. En A, de sólido a líquido: **fusión**. En B, de líquido a gas: **ebullición** o vaporización. ^2
- **Al enfriar** vas hacia la izquierda. En B, de gas a líquido: **condensación** o licuefacción. En A, de líquido a sólido: **solidificación**. ^3
: A, al calentar | ~Fusión | 0.1
: B, al calentar | ~Ebullición/Vaporización/Evaporación | 0.1
: A, al enfriar | ~Solidificación/Congelación | 0.1
: B, al enfriar | ~Condensación/Licuefacción/Licuación | 0.1
## c)
- Es la **energía en forma de calor** que hay que dar a **un kilogramo** (o un gramo) de una sustancia para que su temperatura suba **un grado**.
- Cuanto mayor es, más cuesta calentarla. El agua tiene un valor muy alto, 4180 J kg⁻¹ K⁻¹: por eso el mar tarda en calentarse.
+ 0.7 | Calor para subir un grado la unidad de masa | calor/energia, masa/kilogramo/kilo/gramo/kg, grado/temperatura/kelvin
## d)
- **La masa,** con la densidad: $m=d V=1.9*10^{-3}*0.5=9.5*10^{-4}$ kg.
- **La subida:** $\Delta T=75-25=50$ K. Da igual en grados Celsius que en kelvin: la diferencia es la misma. $$Q=m c_e\Delta T=9.5*10^{-4}*849*50=40.3\ \mathrm{J}$$
= $Q=40.3$ J
! Sumar 273 a la diferencia. Se suma a cada temperatura, y al restar se va: ΔT son 50 K.
`);
PAU.examen('generales', '26e', 2026, 'Extraordinaria', 'https://www.ucm.es/file/ciencias-generales-6', String.raw`
# 1 | 2,5 | La vida | El hayedo: quién vive, dónde y de qué
[pdf Lee el texto entero en el examen oficial]
| En Navarra los hayedos son importantes, ya que por encima de los 600-700 metros, son la formación dominante. Se dan en climas suaves con temperaturas frescas, indiferentes al sustrato y la pendiente, y necesitan humedad a lo largo de todo el año, aunque a veces no la obtienen de la lluvia sino a través de la niebla […]. Forman zonas sombrías y el sustrato suele estar lleno de hojarasca. La sombra es tan tupida que apenas crecen otras especies […] y por ello, son bosques en los que es fácil caminar, por ejemplo, para buscar setas.
| *Modificado de AralarNatura, «Hayedo». Fragmento.*
a) (0,8 puntos) Identifique en el texto dos componentes bióticos y dos abióticos del bioma descrito.
b) (0,4 puntos) Defina hábitat y nicho ecológico de una especie.
c) (0,8 puntos) Cite cuatro ejemplos de biomas diferentes al hayedo.
d) (0,5 puntos) Elija uno de los cuatro biomas citados en el apartado anterior y una especie característica de dicho bioma y explique cuál podría ser su hábitat y su nicho ecológico.
~ Ecosistemas, hábitat y nicho | ecosistemas relaciones-nicho
%s dib 100 56 | caja s 50 48 92 5 tierra & fig a 16 29 33 verde arbol & fig b 40 29 33 verde arbol & fig c 64 29 33 verde arbol & +caja q1 80 44 1.6 4 papel & +bola q2 80 41.4 2.3 rojo & +caja q3 85 44.4 1.4 3.4 papel & +bola q4 85 42.2 1.9 rojo & t 91 38 setas & t 90 28 hayas :: Lo vivo es biótico: hayas, hojas, setas | ico n 88 9 5.5 gris cloud & t 88 19 niebla & curva #dfe6f2 4,12 22,9 40,13 60,9 76,12 & t 50 54.5 suelo :: Lo que no vive es abiótico: niebla, frescor, suelo | t 40 2 hábitat: fresco y húmedo :: El hábitat es la dirección: dónde vive | +flecha 28 8 28 18 ambar & t 28 40 nicho: produce :: El nicho es el oficio: el haya fabrica alimento con la luz
> Un truco para b) y d): el hábitat es la **dirección** de la especie; el nicho, su **oficio**.
## a)
- **Bióticos**, lo que vive o ha vivido: las **hayas**, con sus hojas y troncos, y las **setas**. También vale la hojarasca. ^0
- **Abióticos**, lo que no vive: la **temperatura** fresca y la **humedad** de la niebla o la lluvia. También el sustrato, la pendiente o la luz. ^1
+ 0.4 | Dos bióticos | hayas/haya/arboles/hojarasca/hojas/troncos/arbol, setas/especies/hojarasca/hojas/sotobosque/troncos/hongos
+ 0.4 | Dos abióticos | temperatura/temperaturas/clima/altitud, humedad/niebla/agua/lluvia/sustrato/suelo/pendiente/luz
## b)
- **Hábitat:** el **lugar** donde vive una especie, porque allí encuentra las condiciones que necesita. ^2
- **Nicho ecológico:** su **papel** en el ecosistema: qué come, quién se la come, cuándo está activa, cómo se relaciona con las demás. ^3
+ 0.2 | Hábitat: el lugar donde vive | lugar/sitio/entorno/zona/medio/espacio, vive/viven/habita/condiciones
+ 0.2 | Nicho: la función que cumple | funcion/papel/oficio/rol, ecosistema/trofica/alimentacion/recursos/come/comunidad
## c)
- **Desierto**, **tundra**, **taiga** y **bosque mediterráneo**.
- También valen la sabana, la selva tropical, la estepa, la alta montaña o los biomas marinos.
+ 0.8 | Cuatro biomas distintos | desierto/tundra/taiga/sabana/selva/estepa/mediterraneo/marino/pradera/polar, tundra/taiga/sabana/selva/estepa/mediterraneo/marino/pradera/polar/montaña, taiga/sabana/selva/estepa/mediterraneo/marino/pradera/polar/montaña, sabana/selva/estepa/mediterraneo/marino/pradera/polar/montaña/encinar
## d)
%a dib 100 54 | caja s 50 46 96 6 #e0b872 & ico o 14 10 6 ambar sun & fig c 40 32 24 tierra camello & +bola j 40 25.4 4.3 tierra & t 40 51 dromedario :: Bioma: el desierto cálido. Especie: el dromedario | t 50 7 mucho calor, poca agua & t 50 12.5 suelo de arena o piedra :: Hábitat: dónde vive | fig b 74 38 10 verde brote & flecha 66 38 57 36 verde & t 78 24 plantas secas & t 78 29 y espinosas :: Nicho: herbívoro. Es un consumidor primario
- **Bioma y especie:** el **desierto cálido** y el **dromedario**. ^0
- **Su hábitat:** llanuras de arena y piedra del norte de África y Arabia, con mucho calor de día, frío de noche y lluvias muy escasas. ^1
- **Su nicho:** **herbívoro**, consumidor primario. Come plantas secas y espinosas que casi nadie quiere, aguanta días sin beber y, con sus excrementos, abona el suelo y reparte semillas. ^2
+ 0.2 | El hábitat de la especie elegida, con sus condiciones | calor/frio/seco/humedo/arena/lluvia/lluvias/temperatura/temperaturas/agua/nieve/suelo/hielo
+ 0.3 | Su nicho: de qué vive y qué nivel ocupa | herbivoro/carnivoro/productor/consumidor/depredador/omnivoro/descomponedor, come/alimenta/fotosintesis/presa/caza/plantas/luz
! Contestar el nicho con un lugar: «su nicho es el bosque». Eso es el hábitat.

# 2A | 2,5 | La vida | Del ADN a la cadena de aminoácidos
Con relación a las figuras representadas en la siguiente imagen, correspondientes a una célula eucariota:
%e dib 100 66 | t 38 4 A T G A T C T C G T A A & t 38 9.5 T A C T A G A G C A T T & linea 10 1 66 1 cian & linea 10 12.5 66 12.5 cian & T 92 7 1 & flecha 38 14 38 18.5 tinta & linea 10 20.5 66 20.5 cian & t 38 23.5 A T G A T C T C G T A A & t 30 29.5 A U G A U C U… & flecha 14 32.6 50 32.6 rojo & t 38 36 T A C T A G A G C A T T & linea 10 39 66 39 cian & T 92 30 2 & flecha 38 40.5 38 45 tinta & linea 10 47 66 47 rojo & t 38 50.5 A U G A U C U C G U A A & T 92 49 3 & flecha 38 53 38 57 tinta & bola a 27 62 4.2 lila Met & bola b 38 62 4.2 lila Ile & bola c 49 62 4.2 lila Ser & linea 31.2 62 33.8 62 tinta & linea 42.2 62 44.8 62 tinta & T 92 62 4
*Esquema redibujado. El del examen está modificado de Khan Academy.*
a) (0,6 puntos) Indique el nombre de las moléculas representadas con los números 1, 3 y 4.
b) (0,5 puntos) Identifique el nombre del proceso que está ocurriendo en la figura número 2 e indique en qué consiste y dónde ocurre.
c) (0,4 puntos) Nombre cuál es el proceso que ocurre para pasar de la molécula 3 a la 4 y dónde ocurre.
d) (1 punto) Indique qué técnica emplearía para obtener múltiples copias de ADN a partir de una muestra pequeña del mismo y cuál para editar un gen (quitar un gen y sustituirlo por otro).
~ Del gen a la proteína | gen-insulina
%s traduce TACTAGAGCATT | molde :: 1. El ADN: la hebra que se copia | arn :: 2 y 3. La copia, con U en lugar de T: ARN mensajero | codones :: Se lee de tres en tres letras | lee 1 :: 4. El ribosoma lee y coloca aminoácidos | fin :: Metionina, isoleucina, serina. UAA es la señal de parar
> Busca la letra **U**: donde aparece, ya no es ADN sino ARN. Y las bolitas con nombre de tres letras son aminoácidos.
## a)
- **1: ADN.** Doble hélice, con T. ^0
- **3: ARN mensajero.** Una sola cadena, con U en vez de T. ^1
- **4: un péptido**, el principio de una **proteína**: tres aminoácidos unidos, metionina, isoleucina y serina. ^4
: Molécula 1 | ADN/DNA/acido desoxirribonucleico | 0.2
: Molécula 3 | ARN mensajero/ARNm/ARN/mRNA | 0.2
: Molécula 4 | peptido/proteina/polipeptido/cadena de aminoacidos/aminoacidos | 0.2
## b)
- **Transcripción.** Se copia un gen en forma de **ARN**, usando de molde **una** de las dos hebras del ADN. La enzima que lo hace es la ARN polimerasa. ^1
- En una célula eucariota ocurre en el **núcleo**. También en las mitocondrias y los cloroplastos, que tienen su propio ADN.
+ 0.2 | El proceso: transcripción | transcripcion
+ 0.3 | Copiar ADN en ARN, en el núcleo | arn, nucleo, copia/copiar/molde/sintesis/hebra/cadena
## c)
- **Traducción.** Los **ribosomas** leen el ARN mensajero de tres en tres letras y unen los aminoácidos. Ocurre en el **citoplasma**. ^3
+ 0.2 | El proceso: traducción | traduccion
+ 0.2 | En los ribosomas, en el citoplasma | ribosomas/ribosoma/citoplasma
## d)
%a pcr separa :: Con calor se separan las dos hebras | ceba :: Los cebadores marcan dónde empezar | copia :: Y cada hebra se completa | cuenta :: En cada vuelta, el doble de copias
- **Para copiar: la PCR**, reacción en cadena de la polimerasa. Se calienta y se enfría la muestra una y otra vez, y en cada ciclo se **duplica** el ADN. En 30 ciclos, unos mil millones de copias. ^3
- **Para editar: CRISPR-Cas.** Una guía de ARN busca el gen exacto y la enzima **Cas9** lo corta, como unas tijeras. En el corte se puede meter el gen nuevo.
+ 0.5 | Para copiar ADN: la PCR | pcr/polimerasa
+ 0.5 | Para editar un gen: CRISPR-Cas | crispr/cas9/crispr-cas/crispr-cas9
! Cambiar los nombres. Se **transcribe** de ADN a ARN, mismo idioma; se **traduce** de ARN a proteína, otro idioma.

# 2B | 2,5 | La vida | Margarina y mantequilla, leídas en la etiqueta
Información nutricional de una margarina 100 % vegetal y de una mantequilla (por cada 100 g):
[tabla Cantidad (g) por cada 100 g ; Margarina ; Mantequilla | Grasas ; 59 ; 83 | Saturadas ; 12 ; 45 | Monoinsaturadas ; 28 ; 21 | Poliinsaturadas ; 18 ; 2,1 | Colesterol ; — ; 0,21 | Hidratos de carbono ; < 0,5 ; 0,4 | Proteínas ; < 0,5 ; 0,6 | Sal ; 0,2 ; 0,03]
A la vista de la composición nutricional de la margarina y de la mantequilla, responda a las siguientes cuestiones:
a) (1 punto) ¿A qué se deben las diferencias en composición nutricional de ambos productos? La margarina no contiene colesterol. Explique a qué es debido.
b) (0,8 puntos) ¿Cuál es el porcentaje de grasa de cada uno de los dos productos? ¿Qué producto es más energético y por tanto aporta más calorías?
c) (0,7 puntos) Valore nutricionalmente la composición de grasas de ambos productos.
~ Biomoléculas y salud | biologia-general evolucion-salud
%s dib 100 58 | caja m0 26 35 22 26.5 claro 59 g & caja n0 74 29.6 22 37.4 claro 83 g & t 26 52 margarina & t 74 52 mantequilla & linea 8 48.6 92 48.6 tinta :: De cada 100 g, tantos son grasa | quita m0 n0 & caja s1 26 45.4 22 5.4 rojo 12 & caja s2 74 38 22 20.2 rojo 45 & t 50 43 saturadas :: En rojo, las saturadas: la mantequilla tiene casi cuatro veces más | caja i1 26 36.3 22 12.6 verde 28 & caja i2 74 23 22 9.5 verde 21 & caja j1 26 26 22 8 cian 18 & caja j2 74 17.7 22 1 cian & t 50 27 insaturadas :: En verde y azul, las insaturadas: en la margarina son la mayoría
> Todo sale de una idea: una viene de **plantas** y la otra de la **leche**. Y las cifras de la tabla están para usarlas: cita alguna.
## a)
- **El origen.** La margarina de la tabla se hace con aceites **vegetales**; la mantequilla, con la nata de la **leche**, que es animal. Las plantas acumulan sobre todo grasas insaturadas; los animales terrestres, más saturadas.
- **El colesterol** es un lípido de las membranas de las células **animales**. Las plantas no lo acumulan: usan otros parecidos, los fitoesteroles. Por eso un producto cien por cien vegetal no lleva.
+ 0.5 | Origen vegetal frente a origen animal | vegetal/vegetales/plantas/aceites, animal/animales/leche
+ 0.5 | El colesterol solo está en productos animales | colesterol, animal/animales/membranas/membrana
## b)
- **Grasa:** **59 %** en la margarina y **83 %** en la mantequilla. ^0
- **La más energética, la mantequilla.** La grasa da unas 9 kcal por gramo, más del doble que azúcares o proteínas, 4.
- Con números, por 100 g: margarina, $59\cdot9=531$ kcal; mantequilla, $83\cdot9=747$ kcal. Lo demás casi no suma.
+ 0.3 | 59 % y 83 % | 59, 83
+ 0.5 | La mantequilla, porque tiene más grasa | mantequilla, grasa/grasas/lipidos/kcal
## c)
- **Mantequilla:** 45 g de **saturadas**. En exceso suben el colesterol LDL y el riesgo de enfermedades del corazón. Además lleva colesterol. ^1
- **Margarina:** 46 g de **insaturadas**, casi cuatro de cada cinco partes de su grasa. Son más saludables, y entre las poliinsaturadas están las **omega 3** y **omega 6**, que el cuerpo no sabe fabricar. ^2
- **En contra de la margarina:** algo más de sal, 0,2 g frente a 0,03. Y las dos son casi todo grasa: con moderación.
+ 0.3 | Margarina: insaturadas, omega 3 y 6, más saludables | insaturadas/insaturados/poliinsaturadas/omega/monoinsaturadas
+ 0.3 | Mantequilla: saturadas, menos saludables | saturadas/saturados
+ 0.1 | La sal: menos en la mantequilla | sal
! Decir que la margarina «no tiene grasa» o «no engorda». Son 59 g de cada 100.

# 3A | 2,5 | Materia y reacciones | Mezclas, un ajuste y una molaridad
Resuelva las siguientes cuestiones:
a) (0,8 puntos) Clasifique los siguientes sistemas materiales y justifique su clasificación: disolución de cloruro potásico, $\mathrm{CO_2}$, hierro y bebida carbonatada. Cite un ejemplo de cada sistema material distinto de los mencionados.
b) (0,7 puntos) Cuando el ácido sulfúrico reacciona con el hidróxido de sodio, se produce sulfato sódico y agua. Escriba y ajuste dicha reacción.
c) (1 punto) Se disuelven 9,8 g de ácido sulfúrico en agua hasta completar un volumen total de 500 mL. Calcule la molaridad (M) de la disolución. Pesos atómicos: H = 1, S = 32 y O = 16.
~ Materia, reacciones y mol | materia-reacciones cambios-reacciones mol
%s dib 100 54 | poli #4a86c0 5,12 21,12 21,28 5,28 & t 13 34 agua con KCl & bola c 38 20 4 gris C & bola o1 31.6 20 3.2 rojo O & bola o2 44.4 20 3.2 rojo O & t 38 34 CO₂ & bola f1 56 14 2.6 gris & bola f2 62 14 2.6 gris & bola f3 68 14 2.6 gris & bola f4 56 20 2.6 gris & bola f5 62 20 2.6 gris & bola f6 68 20 2.6 gris & bola f7 56 26 2.6 gris & bola f8 62 26 2.6 gris & bola f9 68 26 2.6 gris & t 62 34 hierro & poli #7d4a26 79,12 95,12 95,28 79,28 & +bola b1 83 24 1.1 papel & +bola b2 87 17 1.3 papel & +bola b3 91 22 1.1 papel & +bola b4 86 26 .9 papel & +bola b5 91.5 15 1.2 papel & t 87 34 refresco :: ¿Una sustancia o varias juntas? | t 13 42 mezcla & t 13 47 homogénea & t 87 42 mezcla & t 87 47 heterogénea :: Dos mezclas: en una no se distingue nada; en la otra, burbujas | t 38 42 pura & t 38 47 compuesto & t 62 42 pura & t 62 47 elemento :: Dos sustancias puras: una con dos clases de átomos, la otra con una
> Dos preguntas en orden: ¿hay una sustancia o varias? Si hay varias, ¿se ven las partes? Si hay una, ¿cuántas clases de átomos?
## a)
- **Disolución de cloruro potásico: mezcla homogénea.** Hay dos sustancias, agua y sal, pero no se distinguen. Otro ejemplo: el agua con azúcar. ^1
- **Bebida carbonatada: mezcla heterogénea.** Al abrirla se ven las burbujas de gas en el líquido. Otro ejemplo: agua con arena. ^1
- **$\mathrm{CO_2}$: sustancia pura, compuesto.** Todas las moléculas son iguales, con dos elementos. Otro ejemplo: el agua. ^2
- **Hierro: sustancia pura, elemento.** Solo hay una clase de átomos. Otro ejemplo: el oro. ^2
- **Un matiz:** en la botella cerrada, sin burbujas, el gas está disuelto y la mezcla es homogénea. Si lo explicas, mejor; los criterios piden heterogénea.
+ 0.4 | Las cuatro, bien clasificadas y justificadas | homogenea, heterogenea, compuesto, elemento
+ 0.4 | Un ejemplo más de cada clase | azucar/aleacion/bronce/vinagre/aire/acero, arena/granito/aceite/ensalada/sangre, agua/amoniaco/metano/sal, oro/plata/cobre/oxigeno/aluminio
## b)
%a resuelve H_2SO_4+NaOH\rightarrow Na_2SO_4+H_2O :: sin ajustar => H_2SO_4+2NaOH\rightarrow Na_2SO_4+H_2O :: hay dos sodios a la derecha: 2 NaOH => H_2SO_4+2NaOH\rightarrow Na_2SO_4+2H_2O :: cuatro hidrógenos a la izquierda: 2 aguas
- **Fórmulas:** ácido sulfúrico, $\mathrm{H_2SO_4}$; hidróxido de sodio, $\mathrm{NaOH}$; sulfato de sodio, $\mathrm{Na_2SO_4}$. ^0
- **Sodio:** hay dos a la derecha, así que hacen falta $2\,\mathrm{NaOH}$. ^1
- **Hidrógeno:** a la izquierda, $2+2=4$; salen $2\,\mathrm{H_2O}$. El oxígeno cuadra solo: seis y seis. ^2
= $\mathrm{H_2SO_4+2\,NaOH\rightarrow Na_2SO_4+2\,H_2O}$
## c)
- **Masa molar:** $2\cdot1+32+4\cdot16=98$ g/mol.
- **Moles:** $n=\dfrac{9{,}8}{98}=0{,}1$ mol.
- **Volumen en litros:** 500 mL son 0,5 L.
- **Molaridad:** $M=\dfrac{n}{V}=\dfrac{0{,}1}{0{,}5}=0{,}2$ mol/L.
= $0{,}2$ M
! Dividir por 500 en vez de por 0,5. La molaridad va en moles por **litro**.

# 3B | 2,5 | Materia y reacciones | El neón y los tres enlaces
Un elemento químico se escribe como $^{A}_{Z}\mathrm{X}$. Responda a las siguientes cuestiones:
a) (0,6 puntos) ¿Qué representan en esa expresión las letras X, A y Z?
b) (1 punto) Escriba la configuración electrónica del siguiente elemento: $^{20}_{10}\mathrm{X}$. ¿De qué elemento se trata? ¿A qué grupo de la Tabla Periódica pertenece? ¿Con qué elementos de la Tabla Periódica tenderá a combinarse y por qué?
c) (0,9 puntos) Cite los tres tipos de enlaces químicos que existen, explique brevemente en qué consisten y ponga un ejemplo de compuesto para cada uno de ellos.
~ Átomos, tabla y enlaces | materia-reacciones
%s config 2 :: Los dos primeros electrones, en 1s | 4 :: Los dos siguientes, en 2s | 10 :: Y seis en 2p: la capa está llena
> El neón ya tiene ocho electrones en la última capa. Los demás se enlazan para llegar a eso: es la clave de b) y también de c).
## a)
- **X:** el **símbolo** del elemento.
- **Z:** el **número atómico**, los protones. Dice qué elemento es.
- **A:** el **número másico**, protones más neutrones.
: X es el | simbolo/simbolo quimico/elemento | 0.2
: A es el número | masico/numero masico/protones mas neutrones/masa | 0.2
: Z es el número | atomico/numero atomico/protones/numero de protones | 0.2
## b)
- $Z=10$: diez protones y, si es neutro, diez electrones. $1s^2\,2s^2\,2p^6$. ^2
- Es el **neón**, del grupo 18, los **gases nobles**.
- **No se combina con ninguno.** Tiene ocho electrones en la última capa: está completa y es muy estable. No gana nada cediendo, cogiendo ni compartiendo. ^2
+ 0.4 | La configuración: 1s² 2s² 2p⁶ | 2p6/2p/1s2
+ 0.3 | Neón, gas noble | neon, noble/nobles/18
+ 0.3 | Con ninguno: su última capa está completa | ninguno/ningun/no/nada, completa/llena/estable/octeto/ocho
## c)
%a dib 100 52 | bola na 11 20 6 ambar Na & bola cl 27 20 7 verde Cl & +bola e 15.5 14.6 1.4 papel & t 19 35 iónico & t 19 40 NaCl | mueve e 23 13.6 :: Iónico: uno da un electrón, el otro lo coge, y se atraen | bola h1 46 20 7.4 azul Cl & bola h2 57 20 7.4 azul Cl & +bola e1 51.5 17.6 1.4 papel & +bola e2 51.5 22.4 1.4 papel & t 51.5 35 covalente & t 51.5 40 Cl₂ :: Covalente: comparten un par de electrones | bola m1 77 14 3.8 gris + & bola m2 86 14 3.8 gris + & bola m3 95 14 3.8 gris + & bola m4 77 25 3.8 gris + & bola m5 86 25 3.8 gris + & bola m6 95 25 3.8 gris + & corre ambar n 5 73,19.5 99,19.5 & t 86 35 metálico & t 86 40 Fe :: Metálico: los electrones se mueven entre todos
- **Iónico.** Un metal **cede** electrones y un no metal los **coge**: quedan iones de signo contrario que se atraen. $\mathrm{NaCl}$, la sal. ^1
- **Covalente.** Dos no metales **comparten** pares de electrones. $\mathrm{Cl_2}$, $\mathrm{H_2O}$, $\mathrm{CH_4}$. ^2
- **Metálico.** Los átomos de un metal ponen en común sus electrones, que se mueven **libres** por toda la red. $\mathrm{Fe}$, $\mathrm{Cu}$. ^3
+ 0.3 | Iónico, con ejemplo | ionico, cede/ceden/transferencia/iones/atraen/atraccion, nacl/sal/kbr/kcl/cloruro
+ 0.3 | Covalente, con ejemplo | covalente, comparten/compartir/comparte/comparticion, agua/h2o/ch4/o2/cl2/metano/co2/h2
+ 0.3 | Metálico, con ejemplo | metalico, libres/nube/mar/red/deslocalizados, hierro/fe/cobre/cu/oro/aluminio/plata/mg
! Escribir $1s^2\,2s^2\,2p^8$. En un subnivel $p$ caben seis: en total, 10 electrones.

# 4A | 2,5 | Fuerzas y movimiento | Una patinadora que frena a tiempo
En una pista de patinaje ligeramente mojada tras la lluvia, Laura, una patinadora de 60 kg, se desliza a 36 km/h después de una carrera de velocidad. De pronto, ve a un niño que ha entrado en la pista a cierta distancia y tarda 0,8 segundos en reaccionar antes de comenzar a frenar. Desde ese instante, los frenos de sus patines ejercen una fuerza constante de frenado que produce una aceleración de −5 m/s² hasta detenerla completamente. Exprese todos los resultados en unidades del sistema internacional.
a) (0,4 puntos) Calcule la distancia recorrida durante el tiempo de reacción (entre 0 s y 0,8 s).
b) (0,8 puntos) Calcule la distancia recorrida y el tiempo que tarda en frenar desde que reacciona y comienza a frenar.
c) (0,9 puntos) Dibuje el gráfico velocidad vs. tiempo desde que la patinadora ve el objeto (t = 0) hasta que frena por completo. Indique el tipo de movimiento en cada tramo.
d) (0,4 puntos) Determine la distancia total de parada y comente cómo influyen la velocidad inicial y el tiempo de reacción en la distancia de parada.
~ Movimiento y frenado | energia-trabajo fuerzas-energia
%s dib 100 48 | linea 2 30 98 30 cian & fig p 8 19 20 rojo persona & fig n 95 24 11 ambar nino & flecha 14 14 26 14 verde & t 27 8 10 m/s :: Ve al niño a 36 km/h: 10 metros cada segundo | mueve p 41 19 & cota 8 38 41 38 ambar 8 m & t 24.5 45 piensa: 0,8 s :: Mientras reacciona no frena: sigue a la misma velocidad | mueve p 82 19 & cota 41 38 82 38 rojo 10 m & t 62 45 frena: 2 s :: Y al frenar, cada vez más despacio
> Son dos movimientos seguidos: primero velocidad constante, luego frenado. Resuélvelos por separado y suma al final. La masa no hace falta.
## a)
- **Al sistema internacional:** $36\ \text{km/h}=\dfrac{36\,000}{3600}=10$ m/s. ^0
- Mientras reacciona, la velocidad no cambia: $d_1=v\,t=10\cdot0{,}8=8$ m. ^1
= $d_1=8$ m
## b)
- **Tiempo:** se para cuando $v=0$. $0=10-5t$, así que $t=2$ s.
- **Distancia:** $d_2=v_0t+\tfrac12at^2=10\cdot2-\tfrac12\cdot5\cdot2^2=20-10=10$ m. ^2
= $t=2$ s; $d_2=10$ m
## c)
%a graf -0.25 3.3 -2 13 | f 10 en 0 0.8 :: Tramo 1: raya plana. Velocidad constante, MRU | f 10-5*(x-0.8) en 0.8 2.8 & p 0.8 10 0,8 s & p 2.8 0 2,8 s :: Tramo 2: baja en línea recta. Frena siempre igual, MRUA | f 10 en 0 0.8 & area 0 0.8 8 m & f 10-5*(x-0.8) en 0.8 2.8 & area 0.8 2.8 10 m :: El área de debajo es la distancia: 8 y 10 metros
- **De 0 a 0,8 s:** línea **horizontal** a 10 m/s. Movimiento rectilíneo **uniforme**, MRU. ^0
- **De 0,8 a 2,8 s:** línea recta que **baja** de 10 a 0. Movimiento rectilíneo **uniformemente acelerado**, MRUA, con la aceleración en contra. ^1
- **Para comprobar:** el área bajo la línea es la distancia. Un rectángulo, $0{,}8\cdot10=8$ m, y un triángulo, $\tfrac12\cdot2\cdot10=10$ m. ^2
= MRU hasta 0,8 s y MRUA hasta 2,8 s
## d)
- **Total:** $8+10=18$ m.
- **El tiempo de reacción** alarga el primer tramo: cada décima de más son 1 m. Por eso es peligroso el móvil o el alcohol.
- **La velocidad inicial** cuenta en los dos tramos, y en el de frenado va **al cuadrado**: al doble de velocidad, cuatro veces más frenada. A 72 km/h serían $16+40=56$ m.
= $d=18$ m
! Poner los 36 km/h tal cual. Con metros y segundos, primero hay que pasarlos a 10 m/s.

# 4B | 2,5 | Materia y reacciones | El radio de los Curie
Marie y Pierre Curie descubrieron en 1898 que el radio era una sustancia que emitía una radiación muy intensa, incluso sin ninguna fuente de energía externa. Este fenómeno se conoce como radiactividad, y se debe a que los núcleos atómicos inestables se transforman espontáneamente en otros más estables, emitiendo partículas o radiación. El isótopo Ra-226 (radio-226) se desintegra espontáneamente en Rn-222 (radón-222) emitiendo una partícula alfa (α). Su periodo de semidesintegración es de 1.600 años.
a) (0,5 puntos) Indique qué tipo de radiación emite el radio-226 y explique qué ocurre en su núcleo durante la desintegración.
b) (0,5 puntos) Explique brevemente la diferencia entre las radiaciones alfa, beta y gamma, indicando su poder de penetración con un ejemplo de material empleado para detenerla.
c) (1 punto) Describa la diferencia entre fisión nuclear y fusión nuclear, indicando un ejemplo de cada una.
d) (0,5 puntos) Indique una aplicación de las radiaciones ionizantes.
~ El átomo y su núcleo | materia-reacciones
%s dib 100 50 | bola r 30 22 14 ambar Ra-226 & t 30 42 88 protones & t 30 47 138 neutrones :: Un núcleo demasiado grande para estar tranquilo | ! bola n 30 22 12.6 cian Rn-222 & t 30 42 86 protones & t 30 47 136 neutrones & bola a 48 22 4.6 rojo α | mueve a 82 22 & t 82 31 2 protones & t 82 36 2 neutrones :: Suelta un trocito: la partícula alfa. Ya es otro elemento
> El enunciado te da medio apartado a): emite **alfa** y pasa a radón. Falta contar qué pierde el núcleo.
## a)
- Radiación **alfa**. El núcleo expulsa **dos protones y dos neutrones** juntos, un núcleo de helio-4. ^2
- El número másico baja 4, de 226 a 222, y el atómico 2, de 88 a 86: ya no es radio, sino **radón**. $^{226}_{88}\mathrm{Ra}\rightarrow{}^{222}_{86}\mathrm{Rn}+{}^{4}_{2}\mathrm{He}$. ^2
+ 0.2 | Emite radiación alfa | alfa
+ 0.3 | Pierde dos protones y dos neutrones, un núcleo de helio | protones, neutrones/helio
## b)
%a radia alfa :: Alfa: la para una hoja de papel | beta :: Beta: hace falta una lámina de aluminio | gamma :: Gamma: plomo u hormigón gruesos
- **Alfa:** núcleos de helio. Pesadas y con carga: las para una hoja de **papel**. ^0
- **Beta:** electrones, o positrones, muy rápidos. Atraviesan el papel; las para una lámina de **aluminio**. ^1
- **Gamma:** no son partículas con masa, sino ondas como la luz, de muchísima energía. Hace falta **plomo** u hormigón gruesos. ^2
+ 0.1 | Alfa: núcleos de helio, papel | papel/piel, helio/protones
+ 0.2 | Beta: electrones, aluminio | electrones/positrones/electron, aluminio
+ 0.2 | Gamma: radiación electromagnética, plomo | plomo/hormigon, electromagnetica/ondas/onda/fotones/energia/luz
## c)
%a dib 100 56 | bola n 8 13 1.7 tinta & flecha 11 13 18 13 tinta & bola u 28 13 8 ambar U-235 & flecha 39 13 48 13 tinta & bola f1 58 7 5 naranja & bola f2 58 19 5 rojo & bola n1 70 5 1.7 tinta & bola n2 72 13 1.7 tinta & bola n3 70 21 1.7 tinta & ico k 87 11 5 ambar zap & t 87 20 energía :: Fisión: un núcleo grande se parte en dos | bola h1 12 37 4 azul H & bola h2 12 47 4 azul H & flecha 20 42 30 42 tinta & bola he 41 42 6 verde He & bola n4 53 37 1.7 tinta & flecha 60 42 72 42 tinta & ico k2 87 40 6 ambar zap & t 87 50 energía :: Fusión: dos núcleos pequeños se juntan en uno
- **Fisión.** Un núcleo **grande**, como el uranio-235, recibe un neutrón y **se parte** en dos menores. Suelta energía y más neutrones, que rompen otros núcleos. Ejemplo: las **centrales nucleares**. ^0
- **Fusión.** Dos núcleos **pequeños**, de hidrógeno, **se unen** y forman helio. Da aún más energía por cada gramo, pero exige millones de grados. Ejemplo: el **Sol**. ^1
+ 0.5 | Fisión: un núcleo pesado se divide; centrales nucleares o uranio | fision, divide/parte/rompe/dividen/division/parten, uranio/centrales/central/bomba/plutonio
+ 0.5 | Fusión: dos núcleos ligeros se unen; el Sol | fusion, unen/une/juntan/union/unirse, sol/estrellas/hidrogeno/helio
## d)
- **Radioterapia:** se dirige la radiación a un tumor para destruir sus células.
- **También valen** las radiografías y otras pruebas de imagen, esterilizar material médico o alimentos, y buscar grietas en soldaduras.
+ 0.5 | Una aplicación | radioterapia/cancer/tumores/tumor/radiografia/radiografias/esterilizar/esterilizacion/diagnostico/gammagrafia/soldaduras/datacion/conservacion/alimentos
! Cambiar fisión y fusión. **Fi**sión es de **fi**sura, grieta: se parte. Fusión es de fundirse: se juntan.
`);
