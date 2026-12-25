# Publicar la web con dominio propio y anuncios

La web ya está hecha para esto. Falta lo que solo puede hacer su dueño: comprar un dominio, abrir tres cuentas y rellenar `sitio.json`. Mirado el 25-12-2026; los precios y las condiciones cambian.

## Lo que hay que tener

| Qué | Dónde | Cuánto |
| --- | --- | --- |
| Un dominio (mejor `.es` o `.com`) | Cualquier registrador | Mira la renovación, no la oferta del primer año. Un `.es` renueva entre unos 7 € (OVHcloud, Infomaniak) y 25 € al año (Arsys); un `.com`, entre 14 y 25 € |
| Alojamiento | Cloudflare Pages, plan gratuito | 0 € |
| Buscadores | Google Search Console | 0 € |
| Anuncios | Google AdSense, con una cuenta de una persona mayor de edad | 0 € |

**Por qué Cloudflare y no GitHub Pages.** GitHub Pages funciona hoy y admite dominio propio, pero sus condiciones no dejan usarlo para «llevar un negocio en línea», limita el tráfico a 100 GB al mes y no aplica `_headers`, donde están las cabeceras de seguridad. Cloudflare Pages las aplica, y la web cabe en su plan gratuito: 3325 archivos de 20 000, y el mayor pesa 7 MB de 25.

## Paso 1. El dominio

1. Compra el nombre. Antes, busca si es marca de otro en la [OEPM](https://consultas2.oepm.es/LocalizadorWeb/).
2. En `sitio.json`, escribe el nombre en `"dominio"`, sin `https` ni barras, y tus datos:

```json
{
  "nombre": "Selectividad",
  "direccion": "",
  "dominio": "midominio.es",
  "alojamiento": "cloudflare",
  "repositorio": "https://github.com/Solrak06/selectividad",
  "verificacion": "",
  "titular": "Nombre y apellidos",
  "nif": "00000000X",
  "domicilio": "Calle, número, código postal y ciudad",
  "correo": "hola@midominio.es",
  "adsense": { "cliente": "", "bloque": "" }
}
```

   `"alojamiento"` es quién aloja la web, `github` o `cloudflare`: la página de privacidad dice cuál es, así que cámbialo el mismo día que la mudes. `"repositorio"` es donde se avisa de los fallos mientras no haya `"correo"`; en cuanto lo pongas, «Avisar de un fallo» escribe a ese correo.

3. Pasa los datos a toda la web: `node herramientas/configurar-sitio.mjs`.

Si algún día el nombre de la web cambia, es la línea `"nombre"` más la palabra «Selectividad» de la barra, en `index.html`.

El titular, el NIF, el domicilio y el correo salen en el aviso legal. Los pide el artículo 10 de la LSSI en cuanto la web gana dinero, también con anuncios, y el programa no deja poner anuncios sin ellos. Usa un correo nuevo, no el personal: queda a la vista de todos.

## Paso 2. Subirla a Cloudflare Pages

1. Crea la cuenta y añade el dominio. Cloudflare da dos servidores de nombres: cópialos en el registrador donde lo compraste.
2. «Workers & Pages», «Create», «Pages», «Connect to Git», y elige el repositorio.
3. Orden de construcción: `node herramientas/montar-salida.mjs`. Carpeta de salida: `salida`. Rama: `main`.
4. Cuando termine, en «Custom domains», añade el dominio y su versión con `www`.
5. Abre la web y comprueba tres cosas: que carga con `https`, que una lección se abre y que un examen se lee en la sala.
6. Desactiva GitHub Pages en los ajustes del repositorio. Si no, la misma web queda en dos direcciones.

**Avisa antes a quien ya la use.** Lo estudiado se guarda en el navegador y va con la dirección: en el dominio nuevo la web empieza de cero. Antes de desactivar la antigua hay que bajar la copia en «Ajustes» y cargarla en la nueva. Deja las dos en marcha un par de semanas si hay gente usándola.

Cada vez que se sube un cambio a `main`, Cloudflare la publica sola.

## Paso 3. Que Google la encuentre

1. En [Search Console](https://search.google.com/search-console), añade el dominio y verifícalo con el registro DNS que te da. Si prefieres hacerlo con una etiqueta, copia su código en `"verificacion"` y pasa `configurar-sitio.mjs`.
2. En «Sitemaps», envía `sitemap.xml`: lleva 1124 direcciones.
3. Espera. Las primeras páginas tardan días en aparecer, y el resto, semanas.

## Paso 4. AdSense

Pídelo cuando la web lleve unas semanas en su dominio y Google ya enseñe páginas. Con la dirección gratuita de GitHub o de Cloudflare no conviene: la dirección es de ellos, y si la cambias hay que volver a empezar.

1. En [AdSense](https://adsense.google.com), añade el dominio. Te da un identificador, `ca-pub-` y 16 cifras.
2. Ponlo en `sitio.json`, en `"cliente"`; vuelve a pasar `configurar-sitio.mjs` y sube el cambio. Con eso la web lleva el código de la cuenta y `ads.txt`.
3. En «Privacidad y mensajería», crea el mensaje para Europa con los botones **Consentir**, **No consentir** y **Gestionar opciones**, todos a la vista. Es la plataforma de consentimiento de Google, que está certificada, y Google exige una certificada para poner anuncios en Europa. El botón de rechazar tiene que verse igual que el de aceptar: lo pide la guía de cookies de la Agencia Española de Protección de Datos. Dirección de la política: `https://midominio.es/legal/privacidad.html`.
4. **Deja apagados los anuncios automáticos.** Pondrían anuncios encima de los ejercicios y de los botones, que Google no permite y a quien estudia le molesta.
5. Pide la revisión. Puede tardar desde unos días hasta varias semanas.
6. Cuando la aprueben, crea un bloque «Display» adaptable y copia su número (`data-ad-slot`) en `"bloque"`. Pasa `configurar-sitio.mjs` y sube.

### Dónde salen los anuncios

Solo en las páginas de lectura: los apuntes (`apuntes/`) y los exámenes resueltos (`resueltos/`). No salen en las lecciones, la práctica, los laboratorios, la sala de examen ni las páginas legales. Son pantallas de hacer cosas, y allí un anuncio se pulsa sin querer. Google no paga esos clics, y si son muchos puede cerrar la cuenta.

Todos se piden con el trato que Google da a los adolescentes (`data-tag-for-age-treatment="2"`): sin personalizar. Pagan menos, pero quien usa la web tiene 16 o 17 años, y el Reglamento de Servicios Digitales (artículo 28) prohíbe a las plataformas la publicidad basada en el perfil de un menor.

### Lo que no hay que hacer nunca

- Pulsar tus anuncios o pedir que los pulsen.
- Poner más anuncios que contenido.
- Escribir cerca «ayúdanos» o «enlaces recomendados».

## Paso 5. Cuando empiece a ganar dinero

Los ingresos de AdSense se declaran aunque sean pocos, y para pagarlos Google pide datos fiscales. Si hay que darse de alta, y de qué, depende de cada caso: pregúntalo en una gestoría antes de activar los anuncios. Esta guía no lo resuelve.

## Cada curso

- `data/fechas-pau.js`: las fechas oficiales de la PAU, con su página. Las de ahora son de 2027.
- `data/examenes/`: los exámenes nuevos, con `herramientas/examenes/`.
- `.well-known/security.txt` caduca el 25-12-2027: la fecha está en `configurar-sitio.mjs`.

## Antes de subir cualquier cambio

Las pruebas de `CLAUDE.md` en verde y `node herramientas/montar-salida.mjs` sin avisos.

Una vez por curso, `node pruebas/enlaces.mjs "" 0`: dice qué exámenes han quitado de su web las universidades. Tarda más de una hora.
