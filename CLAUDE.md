# Selectividad: web para preparar la PAU

Web estática, sin compilar y sin dependencias por red: se abre con doble clic en `index.html` o con `Abrir.bat`. HTML, CSS y JS clásicos (`<script>`, sin módulos ni `fetch` de archivos propios, para que funcione con `file://`). Diseño y tono: `DESIGN.md`.

## Dónde está cada cosa

- `js/materias.js`: catálogo de 37 materias y 18 territorios, y el lector del formato de temas (explicado en su cabecera: apartados, `orden`, `parejas`, `clasifica`, `guia`/`paso`/`fin`, `?`, `!`, `=`, tarjetas).
- `js/temas/*.js`: temario de todas las materias menos matemáticas, en texto plano. Para añadir un tema basta con escribirlo ahí. `cooficiales.js`: catalán, valenciano y gallego (en su lengua) y euskera (explicado en castellano).
- `js/temario.js` y `js/temario/*.js`: apuntes de Matemáticas II y CCSS, en HTML. `js/temario/sesiones.js`: la sesión de cada uno de esos 50 temas, en el mismo formato de texto. `titulos.js` se genera con `node herramientas/generar-titulos.mjs`.
- `js/sesion.js`: la sesión en cuatro etapas (`window.SESION`). `js/solucion.js`: soluciones de examen renglón a renglón (`window.SOL`). `js/piezas.js`: los personajes. `js/universalis.js` y `data/universalis/`: presentación de la app.
- `_headers`: política de seguridad (la aplican `herramientas/servidor.py` y, si se publica, Netlify o Cloudflare Pages). `js/inicio.js`: pone el tema claro u oscuro antes de pintar. `js/nucleo.js`: guardado (`localStorage`, prefijo `sm:`), ajustes, carga bajo demanda, tarjetas y plan. `js/app.js`: rutas y vistas. `js/mates.js`: exámenes de Madrid, problemas y tablas.
- `js/plan.js`: reparto de temas hasta la PAU, repasos espaciados y calendario `.ics`.
- `js/cerebro.js` (entiende y responde) y `js/asistente.js` (panel «Preguntar» e IA opcional). `js/calculo.js`: cálculo simbólico exacto.
- `js/plot.js`, `js/widgets.js`, `js/widgets2.js`: gráficos y animaciones. En un tema se ponen con `@ nombre {opciones}`.
- `data/mat.js`, `data/cs.js`, `data/img/`, `data/explicaciones.js`: exámenes de Isaac Musat. Las imágenes se recortan de sus dos PDF con `herramientas/generar-imagenes.py` (dice de dónde bajarlos); después, `python -I herramientas/generar-renglones.py` rehace `data/renglones.js` (por dónde se corta cada solución) y `data/movil-*.js` (cómo se recoloca cada hoja en pantallas de menos de 620 px) y `node herramientas/generar-figuras.mjs` rehace `data/figuras.js` (gráficos de las soluciones, solo los comprobados). `data/examenes.js`: índice de PDF de FiQuiPedia y de comunidades de examenesdepau.com; se rehace con `python -I herramientas/generar-examenes.py`.

## Antes de dar algo por bueno

`node pruebas/calculo.mjs`, `node pruebas/plan.mjs`, `node pruebas/examenes.mjs`, `node pruebas/cerebro.mjs`, `node pruebas/temario.mjs` (pregunta al asistente por cada apartado) y `node pruebas/estructura.mjs` (cada tema trae su sesión completa y todas las fórmulas se pintan). Después, mirar en claro y en oscuro a 1440 y a 390 px.

## Reglas

- No inventar datos: ni fechas de la PAU, ni notas de corte, ni enunciados. Lo orientativo se dice.
- Los PDF ajenos se enlazan, no se copian. Se cita siempre la fuente.
- La clave de la IA solo vive en el navegador del usuario; nunca va en el código ni en la copia de seguridad.
- Todo lo que venga de una IA o de un campo de texto se escapa antes de pintarlo.
- La imagen del profesor de Universalis no se usa nunca, ni en la web ni en maquetas.
