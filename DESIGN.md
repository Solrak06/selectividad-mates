# Diseño: «Piezas»

Cada materia es un personaje de color plano, dibujado en código (`js/piezas.js`), que se pone de pie sobre una línea, mira al puntero y reacciona a lo que haces. El estudio va por sesiones de cuatro etapas. Dirección elegida el 22 de diciembre de 2026 entre tres; todo sale de variables CSS en `css/styles.css`.

## Sistema

| | Claro | Oscuro |
|---|---|---|
| Fondo y hoja | `#ffffff` | `#171a36` y `#20244a` |
| Tinta, secundaria | `#1b1b1f`, `#5c5c66` | `#f4f2ec`, `#b9bbd6` |
| Botón | `#1b1b1f` con texto blanco | `#f4f2ec` con texto `#171a36` |
| Materia | `--k`: su color plano. `--t`: su tinte de fondo | `--k` igual, `--t` `#20244a` |
| Papeles de la materia | `--kt`: letra sobre `--k`. `--via`: la parte de una línea o barra que falta. `--d1` y `--d2`: los dos tintes del decorado | igual, medidos para el fondo oscuro |
| Fallo | fondo `--mal` con letra `--mal-t` | igual |

- **Letras** (OFL, en `fuentes/`): Gabarito 800 en titulares y botones; Instrument Sans en texto; Inter para el griego. Se cargan en `css/letras.css`.
- **Tamaños**: titular 40 a 76 px, sección 30, lectura 17 a 21, dato 15.
- **Espacios** en múltiplos de 4. **Radios**: 14 en controles, 20 y 32 en superficies.
- **Movimiento** de la interfaz: una curva, `cubic-bezier(.2,.7,.2,1)`, de 0,15 a 0,7 s. Al pulsar, las fichas se hunden 4 px. Con «reducir movimiento» no se anima nada.
- **Gesto de firma**: el personaje de la materia. Aparece uno grande por pantalla y nunca de relleno. Cada uno tiene nombre, y detrás lleva el mundo de su materia en dos tintes planos (`js/decorado.js`), que sube del suelo a su turno.
- **Cómo es un personaje**: cuerpo en dos tonos planos (la misma silueta corrida hacia la luz sobre su sombra), un detalle de su materia, mejillas, botas y dos brazos. Los gestos son ángulos de los brazos y una cara, no dibujos nuevos: saluda al empezar, enseña el dibujo de un apartado nuevo, piensa en la pregunta, celebra al terminar y deja caer los brazos si fallas. El vídeo de Universalis usa los mismos (`herramientas/video-universalis/assets/piezas.js` es una copia).
- **La línea del suelo** es la barra de progreso: el personaje está de pie sobre ella y se llena a medida que avanzas. Lo mismo hace el índice de una materia y la guarda de una lección.

## La sesión

Cuatro etapas. **Míralo**: láminas animadas que avanzan solas, con voz si se pide. La letra crece hasta llenar su hueco (de 19 a 30 px). Cada apartado acaba con un ejemplo, que dice el personaje en su bocadillo; las fracciones van ahí a tamaño normal. La última lámina, «Lo que te llevas», junta los dibujos de la lección en pequeño, y cada uno lleva a su apartado; debajo, dónde más se falla. Mientras la lección carga ya se ven su título y su personaje, en el mismo sitio.

En Míralo, «Más a fondo» cambia el resumen por la explicación larga con su ejemplo (en móvil, junto al título, para que se vea siempre). A mitad de la explicación, una pregunta en pantalla propia pide aplicar lo que se acaba de ver. **Practica**: un juego, un laboratorio o un ejercicio guiado; cada opción explica su fallo. Detrás de los juegos se ve, muy suave, el mundo de la materia, y al acabar se dice cuántas han salido a la primera, sin puntos ni medallas. Los juegos son cuatro y ninguno es una lista de botones: una escalera por la que sube el personaje, piezas que encajan de dos en dos, una carta que se lanza a su caja y el dibujo de la lección con los nombres en blanco. **Ejercicios**: de los que caen, con la solución explicada paso a paso se acierte o no; si se falla, los pasos se destapan de uno en uno y el dibujo avanza con ellos. Hay casos con datos, textos con errores que hay que cazar, frases verdaderas o falsas y, en ciencias, problemas con números nuevos cada vez. Al fallar se enseña el dibujo del apartado que más se le parece. **Prueba**: las preguntas de la lección seguidas, una de ellas para contestar por escrito y comparar con las claves, con nota «N de M», «Repetir las falladas» y lo que hay que repasar. Un punto por pregunta se enciende en el orden en que se contestaron, y al lado está ya la lámina de la lección siguiente, con su dibujo. Fondo del tinte de la materia, sin menú y con una sola acción a la derecha.

## El temario

La portada de una materia es un camino: cada lección es una lámina con un dibujo suyo, no un icono, de pie sobre una línea que va y viene como en un juego de mesa y se llena con lo hecho. El personaje, en pequeño, está sobre la que toca y salta a la siguiente al terminar una; al final de cada bloque, la bandera de su prueba. El dibujo se anima al señalarlo (con el dedo, al pasar por el centro), nunca todos a la vez. Es el único sitio con dos personajes en pantalla. Ningún bloque se come a los demás (de 2 a 8 lecciones) y ninguna lección pasa de 6 apartados. Cada bloque tiene su prueba, con la mejor nota a la vista. Los apuntes llevan resumen, explicación, ejemplo y error típico a la izquierda y la escena a la derecha; impresos, las respuestas salen abiertas.

## La carrera

Un minuto de preguntas rápidas de una materia o de un bloque. Arriba, el mundo de la materia pasa por detrás del personaje, que corre; cada acierto es una valla que salta y cada fallo, una que tira. Con el fallo el reloj se para y se enseña la buena. Sin sonido, sin confeti y sin clasificación: solo los metros y tu mejor marca. Quien no quiera reloj hace veinte sin él, y con «reducir movimiento» el fondo se queda quieto. Al final, lo que se ha escapado, cada cosa con el enlace a su lección.

## Preguntar

El panel lo abre el personaje de la materia en la que estás, con los apartados de la lección que tienes delante como primeras preguntas. Al empezar a hablar sube a la cabecera, piensa mientras busca y, si no lo sabe, lo dice. Un apartado se contesta con su resumen, su explicación a fondo y su ejemplo.

## Los laboratorios

La lista de laboratorios enseña el dibujo de cada uno, no el personaje repetido: se elige mirando.

Un dibujo que se maneja: se arrastra la propia pieza, se gira una rueda o se mueve un mando, y el resultado se ve en el acto. Cada uno trae tres retos que se comprueban solos, sin botón de «corregir». El reto se escribe con lo que hay que conseguir, no con lo que hay que tocar. Todo se puede hacer también con el teclado.

Antes de los retos va **la apuesta**: una pregunta sobre lo que va a pasar, con tres respuestas y los mandos quietos. Al elegir, el laboratorio se mueve solo y lo demuestra. Sale la primera vez y no regala ningún reto. El personaje de la materia está encima del banco, reacciona a lo que haces y cuenta los movimientos: la siguiente vez se juega contra la mejor marca. **Cinco retos al azar** (`#/laboratorio/ronda`) mezcla materias, con reloj, para entrar sin elegir.

Dentro de unos apuntes el banco puede ser estrecho en un monitor ancho: la cabecera cambia de orden por el ancho del propio banco, no por el de la ventana.

## La sala de examen

Todo examen se lee sin salir de la web: el PDF llega de su sitio oficial y lo dibuja nuestro visor. A un lado el examen y al otro el reloj, los criterios de corrección y tu nota. En el móvil, el papel ocupa la pantalla y lo demás espera en una barra abajo. Si un sitio no deja leer su PDF, se enmarca su ficha y se dice; el bloqueo no se rodea. Siempre se ve de dónde viene.

## Las preguntas de examen

El enunciado siempre a la vista y, al lado (debajo en el móvil), **Tu respuesta**, con el personaje sobre la línea. Lo que da un número se escribe y se comprueba, y si falla se dice por dónde: el signo, una coma, una división al revés. Lo que se redacta se escribe o se hace en papel y se compara con la lista de lo que tiene que llevar, con sus puntos. La solución se destapa renglón a renglón y el dibujo la sigue; «Hacerla con ayuda» deja elegir cada paso. Las pistas van de una en una. El título de una pregunta dice de qué va, no qué número es.

Cuando el documento de corrección trae un error, se dice con una frase. Cuando la pregunta es abierta, se elige un autor o una obra y se dice que es un ejemplo.

## Encontrar las cosas

Cuatro sitios en el menú y un buscador que se abre con la lupa, con `/` o con Ctrl+K desde cualquier pantalla: entiende «lengua madrid 2025» o «derivada de un cociente». Si nada lo tiene todo, enseña «Lo más parecido». La portada abre siempre por donde lo dejaste. En Repaso, las tarjetas son un mazo: a la derecha si te la sabías, a la izquierda si no, y también con botones y teclado.

## Como aplicación

El icono es la campana de la portada, azul sobre amarillo. Instalada, abre sin barra del navegador y funciona sin conexión con lo que se haya guardado. Lo que necesita red (los PDF oficiales, el vídeo) lo dice con una frase, sin pantallas rotas.

## Tocar para saber

Las palabras del glosario llevan un subrayado de puntos: al tocarlas, el personaje las explica en una ficha y se pueden guardar para Repaso. Nunca más de las que hacen falta: la que la lección explica no se subraya. En Míralo, algunos dibujos se quedan con un rótulo en blanco y preguntan «¿Dónde va?»; al acertar, el dibujo queda entero.

## Las escenas

El dibujo que acompaña a cada apartado (y a muchas preguntas). Se explica con el objeto delante y se señalan sus partes.

- **Una frase, un paso.** El texto y el dibujo avanzan a la vez. Lo que se nombra es lo que se mueve o se ilumina; lo demás espera.
- **De la base hacia arriba.** Primero el objeto limpio, después sus partes y al final la regla.
- **Nada adelanta la respuesta.** En una pregunta el dibujo enseña lo que hace falta para pensarla y se completa al acertar.
- **Cada cosa con su color.** Dentro de una escena, un color significa lo mismo de principio a fin. Rojo no quiere decir «mal».
- **Dibujo propio antes que esquema.** Una tabla o una cadena de fichas solo vale cuando el contenido es de verdad una tabla o una cadena. Si hay un objeto, un sitio o un gesto, se dibuja.
- **Rótulos cortos** junto a la pieza, sin leyendas aparte. Tienen que leerse a 366 × 330 px: si no caben, sobra texto.
- **Obras de arte reales**, solo de dominio público o con licencia libre, siempre con su autoría a la vista. Si una obra tiene derechos, se hace un esquema propio y se dice.
- **Mapas y datos aproximados** lo avisan en la propia escena.
- **Sonido** solo en las materias de música y solo al pulsar «Escuchar». Se fabrica en el navegador, sin archivos. Ninguna escena depende de oírlo: lo que suena también se ve.
- Con «reducir movimiento», cada paso aparece ya terminado.

## Reglas

- Una acción principal por pantalla. El resto son enlaces subrayados.
- El color grande es de la materia. Botones y texto, siempre en tinta.
- Las listas son un índice (título y dato), no tarjetas.
- Las soluciones de examen se destapan renglón a renglón; el original se respeta. En el móvil cada renglón ancho sigue en la línea de abajo, nunca se encoge hasta no leerse. El que no se puede partir (una integral grande) se arrastra de lado.
- Los gráficos leen `--ana`, `--geo`, `--ok`… Siempre en `#rrggbb`.
- Textos en frase normal, sin exclamaciones, sin emojis y sin prometer nada que no esté.
- La presentación de Universalis usa la interfaz real y las piezas, en la página y en el vídeo. La primera pantalla dice qué es desde el principio: las piezas y los papeles sueltos («Ondas, jueves», «¿Qué nota me falta?») caen, y al poner orden los papeles entran en la ventana. El vídeo no arranca solo con sonido y la página se entiende sin verlo. **Nunca la imagen del profesor.**
- El vídeo de Universalis va al final de su página, con portada, duración y lo que cuenta escrito para quien no lo ve. No arranca solo ni se baja hasta que se pide.
- La web entera se comprueba además en tableta (820 × 1180), en pantalla ancha (2560 × 1300) y en oscuro: son las que más se olvidan.
- La portada de cada lección enseña al personaje en su mundo, sobre un suelo que llega al borde. El texto no pasa de 640 px y nunca pisa el dibujo.
- En la línea de apartados de la sesión solo se lee el nombre de la parte en la que estás, o el de la que señalas.
- La sesión se comprueba en cinco ventanas: móvil de 390 y de 360 px, móvil tumbado (844 × 390), portátil bajo (1366 × 650) y escritorio. En las cinco, el botón de seguir está a la vista.
- El texto sobre el color de una materia sale de `PIEZAS.sobre(color)`, que en la sesión es `--kt`: nunca se elige a mano.
- Los símbolos de los elementos químicos van en redonda (`\mathrm{Na^+}`); las magnitudes, en cursiva.

## Lo que no se hace

Fondos grafito con cian, serif de película, antetítulos en mayúsculas, rejillas de tarjetas iguales, sombras de color, brillos, degradados, partículas, tarjetas dentro de tarjetas, rachas ni medallas.

## Referencias

De la galería: Family (personajes y pasos que se transforman uno en otro), Ableton (color plano a sangre y titulares grandes) y Teenage Engineering (una pieza protagonista y mucho aire).
