# Cómo se rehace el índice de exámenes

`data/examenes/<materia>.js` solo guarda enlaces. Sale de cinco pasos, en una carpeta de trabajo fuera del repositorio:

1. **Leer las páginas guardadas** de cada organismo y sacar los enlaces: `madrid.py` (Comunidad de Madrid, UCM, UC3M), `uah.py` (Universidad de Alcalá) y `otras.py` (las demás comunidades). `enl.py` lee el HTML y `matnom.py` pasa el nombre de la asignatura a su clave.
2. **Comprobar**: `lee.py madrid` y `lee.py uah` abren cada PDF y miran que la materia y el año que dice son los de la ficha; `estado.py` mira qué enlaces de las demás comunidades responden.
3. **Juntar**: `junta.py` une todo, corrige la fecha con la del documento, quita los enlaces caídos y se queda con una fuente por convocatoria.
4. **Escribir**: `python -X utf8 escribe.py data-examenes.json fiquipedia.json <repositorio>/data/examenes` y después `node pruebas/examenes.mjs`.
5. **Abrir las carpetas** de la Universidad de Oviedo, que enlaza carpetas y no documentos: `python -I -X utf8 carpetas.py carpetas.json salida.json` lee lo que hay dentro y `python -I -X utf8 abre-carpetas.py salida.json <repositorio>/data/examenes` cambia cada carpeta por sus documentos.

Las páginas guardadas y los JSON intermedios no están en el repositorio: hay que volver a bajarlos, y las webs cambian, así que los lectores de `madrid.py`, `uah.py` y `otras.py` pueden necesitar retoques. Un hilo por servidor y con pausas.

Lo que no se ha podido leer: Castilla-La Mancha (la web de la universidad rechaza las visitas automáticas), Cantabria y UNED solo con las fichas de examenesdepau.com, y Asturias de 2010 a 2016 sin separar por materia.
