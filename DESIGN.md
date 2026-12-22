# Diseño: «Piezas»

Cada materia es un personaje de color plano, dibujado en código (`js/piezas.js`), que se pone de pie sobre una línea, mira al puntero y reacciona a lo que haces. El estudio va por sesiones de cuatro pasos. Dirección elegida el 22 de diciembre de 2026 entre tres; todo sale de variables CSS en `css/styles.css`.

## Sistema

| | Claro | Oscuro |
|---|---|---|
| Fondo y hoja | `#ffffff` | `#171a36` y `#20244a` |
| Tinta, secundaria | `#1b1b1f`, `#5c5c66` | `#f4f2ec`, `#b9bbd6` |
| Botón | `#1b1b1f` con texto blanco | `#f4f2ec` con texto `#171a36` |
| Materia | `--k`: su color plano. `--t`: su tinte de fondo | `--k` igual, `--t` `#20244a` |

- **Letras** (OFL, en `fuentes/`): Gabarito 800 en titulares y botones; Instrument Sans en texto; Inter para el griego. Se cargan en `css/letras.css`.
- **Tamaños**: titular 40 a 76 px, sección 30, lectura 17 a 21, dato 15.
- **Espacios** en múltiplos de 4. **Radios**: 14 en controles, 20 y 32 en superficies.
- **Movimiento**: una curva, `cubic-bezier(.2,.7,.2,1)`, de 0,15 a 0,7 s. Al pulsar, las fichas se hunden 4 px. Con «reducir movimiento» no se anima nada.
- **Gesto de firma**: el personaje de la materia. Aparece uno grande por pantalla y nunca de relleno.

## La sesión

Míralo (láminas animadas que avanzan solas, con voz si se pide), Tócalo (gráfico para mover o juego de ordenar, emparejar o clasificar), Hazlo (ejercicio guiado paso a paso; cada opción explica su fallo) y Así cayó (cómo se pregunta, problemas reales y errores típicos). Fondo del tinte de la materia, sin menú y con una sola acción a la derecha.

## Reglas

- Una acción principal por pantalla. El resto son enlaces subrayados.
- El color grande es de la materia. Botones y texto, siempre en tinta.
- Las listas son un índice (título y dato), no tarjetas.
- Las soluciones de examen se destapan renglón a renglón; el original se respeta. En el móvil cada renglón ancho sigue en la línea de abajo, nunca se encoge hasta no leerse.
- Los gráficos leen `--ana`, `--geo`, `--ok`… Siempre en `#rrggbb`.
- Textos en frase normal, sin exclamaciones, sin emojis y sin prometer nada que no esté.
- La presentación de Universalis usa la interfaz real y las piezas. **Nunca la imagen del profesor.**

## Lo que no se hace

Fondos grafito con cian, serif de película, antetítulos en mayúsculas, rejillas de tarjetas iguales, sombras de color, brillos, degradados, partículas, tarjetas dentro de tarjetas, rachas ni medallas.

## Referencias

De la galería: Family (personajes y pasos que se transforman uno en otro), Ableton (color plano a sangre y titulares grandes) y Teenage Engineering (una pieza protagonista y mucho aire).
