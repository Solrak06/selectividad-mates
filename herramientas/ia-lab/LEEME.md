# IA Lab, guardado

La página de Laboratorio IA se retiró de la web el 25 de diciembre de 2026 por decisión del usuario («de momento, no hace falta»). Aquí está entera, sin cargarse en ningún sitio. El vídeo se rehace desde `../video-laboratorio-ia/`.

Para devolverla:

1. `js/ialab.js`, `js/aprende.js`, `css/ialab.css` y `data/ialab/`, a sus carpetas de la raíz; `pruebas/ialab.mjs`, a `pruebas/`.
2. `js/corredores.txt` (los cuatro corredores), dentro de `js/piezas.js`, y `P[id] || X[id] || P.mat` en `pieza` y `color`.
3. Las líneas que la enlazaban (menú de `index.html`, grupo `ia-lab` de `js/nucleo.js`, ruta y título de `js/app.js`, `js/buscar.js`, `js/casos.js`, Cookies en `herramientas/paginas/legales.mjs`): se ven con `git diff 97a94f6 -- index.html js herramientas/paginas`.
