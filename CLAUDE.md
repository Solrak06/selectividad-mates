# Selectividad: web para preparar la PAU

Web estática, sin compilar y sin dependencias por red: se abre con doble clic en `index.html` o con `Abrir.bat`. HTML, CSS y JS clásicos (`<script>`, sin módulos ni `fetch` de archivos propios, para que funcione con `file://`). Diseño y tono: `DESIGN.md`.

## Dónde está cada cosa

- `js/materias.js`: catálogo de 37 materias y 18 territorios, y el lector del formato de temas (explicado en su cabecera: apartados, `%` escena, `^n` paso de la escena, `orden`, `parejas`, `clasifica`, `guia`/`paso`/`num`/`hueco`/`fin`, `ver:`, `*`, `?`, `!`, `=`).
- `js/escenas.js` (generales), `js/escenas-mates.js`, `js/escenas-ciencias.js` (dibujo libre y Física) `js/escenas-quimica.js`, `js/escenas-bio.js` `js/escenas-geo.js`, `js/escenas-mundo.js` (Generales), `js/escenas-tecno.js` `js/escenas-dibujo.js` (regla y compás, y cuerpos en 3D) y `js/escenas-mapas.js` (`atlas`: mapas físicos, por provincias, comunidades, Europa o mundo que cambian paso a paso) y `js/escenas-geografia.js` (climogramas con los datos de `data/climas.js`, pirámides, ciudad, relieve y ríos) y `js/escenas-lengua.js` (`hoja` y `poema` para subrayar un texto, `palabra` en piezas, `oracion` con sus funciones, `libros`, `teatro`, `callejon` para el espejo del esperpento, `estructura`), `js/escenas-figuras.js` (personas, animales, edificios y objetos planos que se ponen con `fig` en un `dib`) y `js/escenas-filosofia.js` (`caverna`, `torre` que se levanta o se derrumba, `cosmos`) y `js/escenas-arte.js` (`obra` y `galeria`: obras reales con sus partes señaladas; bóvedas, arcos, naves, plantas, templo y capiteles) y `js/escenas-clasicas.js` (latín y griego: `muda` letra a letra, `declina` con la terminación que rueda, `version` para traducir una frase palabra a palabra, `alfabeto`, `graderio`) y `js/escenas-empresa.js` (umbral, balance por masas, cascada de resultados, DAFO, cinco fuerzas, lienzo Canvas, VAN, lote de Wilson…). Las obras salen de `data/arte.js` y `data/arte/*.webp`, que rehace `herramientas/generar-arte.py` desde Wikimedia Commons (solo dominio público, CC0, CC BY y CC BY-SA; la autoría se ve en cada escena y en `#/creditos`): los dibujos animados que acompañan a cada frase. La sintaxis de cada tipo está en la cabecera del archivo. `js/iconos.js` se genera con `node herramientas/generar-iconos.mjs <carpeta de iconos de lucide>` cuando un tema usa un `[icono]` nuevo; `data/mapas.js`, con `herramientas/generar-mapas.py`. Banco para verlas: `pruebas/escenas.html`.
- `js/temas/*.js`: temario de todas las materias menos matemáticas, en texto plano. Para añadir un tema basta con escribirlo ahí. `cooficiales.js`: catalán, valenciano y gallego (en su lengua) y euskera (explicado en castellano).
- `js/temario.js` y `js/temario/*.js`: apuntes de Matemáticas II y CCSS, en HTML. `js/temario/sesiones-*.js`: la sesión de cada uno de esos 50 temas, en el mismo formato de texto. `titulos.js` se genera con `node herramientas/generar-titulos.mjs`.
- `js/sesion.js`: la sesión en cuatro etapas (`window.SESION`). `js/solucion.js`: soluciones de examen renglón a renglón (`window.SOL`). `js/piezas.js`: los personajes. `js/universalis.js` y `data/universalis/`: presentación de la app.
- `_headers`: política de seguridad (la aplican `herramientas/servidor.py` y, si se publica, Netlify o Cloudflare Pages). `js/inicio.js`: pone el tema claro u oscuro antes de pintar. `js/nucleo.js`: guardado (`localStorage`, prefijo `sm:`), ajustes, carga bajo demanda, tarjetas y materias elegidas. `js/app.js`: rutas y vistas. `js/mates.js`: exámenes de Madrid, problemas y tablas.
- `js/repaso.js`: cuándo vuelve a salir cada tarjeta. No hay plan de estudio: el usuario solo elige materias.
- `js/cerebro.js` (entiende y responde) y `js/asistente.js` (panel «Preguntar» e IA opcional). `js/calculo.js`: cálculo simbólico exacto.
- `js/plot.js`, `js/widgets.js`, `js/widgets2.js`: gráficos y animaciones. En un tema se ponen con `@ nombre {opciones}`.
- `data/mat.js`, `data/cs.js`, `data/img/`, `data/explicaciones.js`: exámenes de Isaac Musat. Las imágenes se recortan de sus dos PDF con `herramientas/generar-imagenes.py` (dice de dónde bajarlos); después, `python -I herramientas/generar-renglones.py` rehace `data/renglones.js` (por dónde se corta cada solución) y `data/movil-*.js` (cómo se recoloca cada hoja en pantallas de menos de 620 px) y `node herramientas/generar-figuras.mjs` rehace `data/figuras.js` (gráficos de las soluciones, solo los comprobados). `data/examenes.js`: índice de PDF de FiQuiPedia y de comunidades de examenesdepau.com; se rehace con `python -I herramientas/generar-examenes.py`.

## Antes de dar algo por bueno

`node pruebas/calculo.mjs`, `node pruebas/repaso.mjs`, `node pruebas/examenes.mjs`, `node pruebas/cerebro.mjs`, `node pruebas/temario.mjs` (pregunta al asistente por cada apartado) y `node pruebas/estructura.mjs` (cada tema trae su sesión completa, sus escenas existen, no hay preguntas dobles ni tarjetas que dependan de otra, y todas las fórmulas se pintan). Después, mirar en claro y en oscuro a 1440 y a 390 px.

## Reglas

- Cada apartado lleva su escena: se explica con el objeto en pantalla y se señalan sus partes. Cada pregunta pregunta una sola cosa, con opciones del mismo tipo y longitud parecida. Cada tarjeta se entiende sin haber visto otra.
- No inventar datos: ni fechas de la PAU, ni notas de corte, ni enunciados. Lo orientativo se dice.
- Los PDF ajenos se enlazan, no se copian. Se cita siempre la fuente.
- La clave de la IA solo vive en el navegador del usuario; nunca va en el código ni en la copia de seguridad.
- Todo lo que venga de una IA o de un campo de texto se escapa antes de pintarlo.
- La imagen del profesor de Universalis no se usa nunca, ni en la web ni en maquetas.
