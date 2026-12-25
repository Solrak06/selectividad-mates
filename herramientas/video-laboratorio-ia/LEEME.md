# Vídeo de presentación de Laboratorio IA

De aquí sale `data/ialab/presentacion.mp4` (42,1 s, 1920×1080, 30 fps). Está hecho con [HyperFrames](https://hyperframes.studio): una página que se dibuja fotograma a fotograma.

- `index.html` monta el lienzo; `assets/pelicula.js` es la película entera: `window.PINTA(t)` dibuja el instante `t`. Los tiempos van en pulsos de la música (134 por minuto).
- `assets/intentos.js` son los 112 intentos del cubo, sacados de verdad con `js/aprende.js`: los rehace `node intentos.mjs`.
- `assets/piezas.js` es una copia de `js/piezas.js`. Si los personajes cambian allí, se copia otra vez.
- `assets/ui/` son grabaciones y capturas del programa de verdad (la ventana del cubo antes y después, la rata, el cerebro con y sin ocho neuronas y ocho viñetas).
- Las cifras de la carrera (312, 44, 1472 y 2520 prácticas en El laberinto) son las que da el programa. No se cambian a ojo.
- `sonidos.json`: qué suena en cada momento. Música «Fun Cute Simple Song», de Seth_Makes_Sounds (CC0, freesound.org/s/701610). Los efectos son de Freesound, también CC0: el número de cada nombre es el de su página.

Para rehacerlo, desde esta carpeta:

    npx hyperframes check
    npx hyperframes render --output mudo.mp4 --fps 30 --quality high
    ffmpeg -i mudo.mp4 -i mezcla.wav -map 0:v -map 1:a -c:v libx264 -crf 22 -preset slow -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 160k -shortest presentacion.mp4

La mezcla de sonido (`mezcla.wav`) no está aquí por su tamaño: se saca del propio vídeo con `ffmpeg -i ../../data/ialab/presentacion.mp4 -vn mezcla.wav`. La portada, `presentacion.webp`, es el segundo 14,6.

## La idea

Un cubo que no sabe nada llega a una bandera a base de fallar. Después el programa abre su cabeza, y al final cuatro personajes compiten por aprender lo mismo. Se descartaron dos historias: una visita guiada por los botones (parecía un tutorial) y una clase sobre redes neuronales (contaba teoría y no el programa).

| Pulsos | Se ve | Se lee |
| --- | --- | --- |
| 0 a 8 | El cubo, solo en el tapete | Este cubo no sabe nada |
| 8 a 20 | Sus 112 intentos, cada vez más deprisa | Prueba. Choca. Y vuelve. Llega |
| 20 a 34 | El programa, antes y después de entrenar | Aprende delante de ti. En un segundo |
| 34 a 44 | La rata en el laberinto, con sus flechas | Mira lo que piensa. Cada flecha, una idea |
| 44 a 55 | La red del cubo; se apagan ocho neuronas y sigue llegando | Ábrele el cerebro. Apágale ocho neuronas |
| 55 a 64 | Ocho lecciones del programa | Tú pones las trampas |
| 64 a 84 | La carrera de los cuatro | ¿Quién aprende antes? Ninguno gana siempre |
| 84 a 94 | Los cuatro saltan | Laboratorio IA. Totalmente gratis, para Windows |
