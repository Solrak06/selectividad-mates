# Vídeo de presentación de Universalis

De aquí sale `data/universalis/presentacion.mp4` (44,4 s, 1920×1080, 30 fps). Está hecho con [HyperFrames](https://hyperframes.studio): una página que se dibuja fotograma a fotograma.

- `index.html` monta el lienzo; `assets/pelicula.js` es la película entera: `window.PINTA(t)` dibuja el instante `t`. Los tiempos van en pulsos de la música (162 por minuto).
- `assets/ui/` son capturas de la aplicación de verdad, con un curso inventado. Sin la imagen del profesor.
- `SPEC.md` y `STORYLINES.md`: la idea, los planos y lo que se descartó.
- `sonidos.json`: qué suena en cada momento. Música «Cute Happy Background Music», de Seth_Makes_Sounds (CC0, freesound.org/s/666720). Los efectos son de Freesound, también CC0: el número de cada nombre es el de su página.

Para rehacerlo, desde esta carpeta:

    npx hyperframes check
    npx hyperframes render --output mudo.mp4 --fps 30 --quality high
    ffmpeg -i mudo.mp4 -i mezcla.wav -map 0:v -map 1:a -c:v libx264 -crf 22 -preset slow -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 160k -shortest presentacion.mp4

La mezcla de sonido (`mezcla.wav`) no está aquí por su tamaño: se saca del propio vídeo con `ffmpeg -i ../../data/universalis/presentacion.mp4 -vn mezcla.wav`. La portada, `presentacion.webp`, es el segundo 38.
