# Cómo se rehace el índice de exámenes

`data/examenes/<materia>.js` solo guarda enlaces; los pocos exámenes que no se pueden enlazar uno a uno están copiados en `data/pdf/<comunidad>/`. Sale de seis pasos, en una carpeta de trabajo fuera del repositorio:

1. **Leer las páginas guardadas** de cada organismo y sacar los enlaces: `madrid.py` (Comunidad de Madrid, UCM, UC3M), `uah.py` (Universidad de Alcalá) y `otras.py` (las demás comunidades). `enl.py` lee el HTML y `matnom.py` pasa el nombre de la asignatura a su clave.
2. **Comprobar**: `lee.py madrid` y `lee.py uah` abren cada PDF y miran que la materia y el año que dice son los de la ficha; `estado.py` mira qué enlaces de las demás comunidades responden.
3. **Juntar**: `junta.py` une todo, corrige la fecha con la del documento, quita los enlaces caídos y se queda con una fuente por convocatoria.
4. **Escribir**: `python -X utf8 escribe.py data-examenes.json fiquipedia.json <repositorio>/data/examenes` y después `node pruebas/examenes.mjs`.
5. **Abrir las carpetas** de la Universidad de Oviedo, que enlaza carpetas y no documentos: `python -I -X utf8 carpetas.py carpetas.json salida.json` lee lo que hay dentro y `python -I -X utf8 abre-carpetas.py salida.json <repositorio>/data/examenes` cambia cada carpeta por sus documentos.
6. **Añadir fuentes sueltas** sin rehacer el resto: `python -I -X utf8 anade.py filas.json <repositorio>/data/examenes`. El formato de `filas.json` está en su cabecera; no repite direcciones. Así entraron las colecciones que se buscaron después: Universidad de Salamanca, CIUG (Galicia), Junta de Andalucía de 2008 a 2023, Dibujo Técnico de la Universidad de Almería, selecat.cat (Cataluña de 2000 a 2021, que la Generalitat ya no publica) y las copias de `data/pdf/`. Si la fuente es nueva, su página se apunta en `FUENTE`.

Las páginas guardadas y los JSON intermedios no están en el repositorio: hay que volver a bajarlos, y las webs cambian, así que los lectores de `madrid.py`, `uah.py` y `otras.py` pueden necesitar retoques. Un hilo por servidor y con pausas.

Lo que no se ha podido leer o no se copia:

- **Castilla-La Mancha**: la web de la universidad rechaza a los programas. Se enlazan sus PDF oficiales, pero no se han comprobado: hay que abrirlos en un navegador.
- **UNED**: prohíbe publicar los exámenes de las pruebas de competencias específicas. No se añaden.
- **Murcia, Castilla y León y País Vasco antes de 2010; Aragón, Comunidad Valenciana y Extremadura antes de 2006; Baleares antes de 2004**: no se ha encontrado una colección que los tenga. Quedan los sueltos.
- **Asturias de 2010 a 2016**: sin separar por materia.

Un bloqueo no se rodea: si una web rechaza a los programas, se deja el enlace o se busca otra fuente.
