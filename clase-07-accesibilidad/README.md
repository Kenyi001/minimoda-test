# Clase 7 · Accesibilidad y testing visual · Ficha «Campera polar infantil»

**Alumno:** Dax Tellez (Kenyi001) · **Fecha de las pruebas:** lunes 30 de noviembre de 2026, 11:47–11:55 (hora de Bolivia, UTC-4)

**Páginas probadas**
- Versión 1: https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/
- Versión 2: https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/index-v2.html
- Cambio pedido en v2 (notas-v2.md, ticket MM-217): solo un banner «Envío gratis» sobre la foto principal.

## Cómo se probó (entorno)

| Herramienta | Uso | Evidencia |
|---|---|---|
| Lighthouse 13.6.0 (CLI, Chrome headless) | Solo categoría Accesibilidad, v1 y v2 (perfil móvil por defecto) y v2 también con `--preset=desktop` | `evidencias/lighthouse/` |
| axe-core vía Playwright (`@axe-core/playwright`) | Reglas WCAG 2.0/2.1/2.2 A y AA + best practices, en 1280 px y 375 px | `evidencias/axe/` |
| Playwright + Chrome | Recorrido solo con teclado (Tab/Enter/Esc), sin aceptar cookies; comprobación de foco visible y de si algo lo tapa | `evidencias/resultados-playwright.json` → `tabOrder`, `modal` |
| Playwright | Capturas en 375, 768 y 1280 px y zoom 200 % (ventana de 1280×800 al 200 % = 640×400 px CSS) en v1 y v2; medición de scroll horizontal y solapamientos | `evidencias/capturas/` |
| Árbol de accesibilidad de Chrome (ARIA snapshot de Playwright) | Muestra el rol y el nombre que recibe un lector | `evidencias/arbol-accesibilidad/` |
| **Lector de pantalla Orca 48.1** + Chrome (Linux, pantalla virtual) | Recorrido real con Tab, teclas G y B, Enter en «Agregar al carrito» y email inválido; se grabó lo que Orca dice | `evidencias/lector-orca/` |

Scripts usados: `scripts/run.mjs` y `scripts/extra.mjs` (se pueden volver a correr).

**Resultado Lighthouse:** v1 = **71/100**, v2 = **71/100** (móvil y escritorio).

## Tabla de hallazgos

Solo van los hallazgos confirmados en la página (regla de la clase).

| # | Hallazgo | Criterio WCAG 2.2 (nivel) | Cómo lo encontré | ¿Lo detectó Lighthouse? |
|---|---|---|---|---|
| 1 | El botón del carrito (solo ícono SVG) no tiene nombre: el árbol lo expone como `button` vacío | 4.1.2 Nombre, función, valor (A) | Lighthouse + axe (`button-name`); confirmado en el árbol de accesibilidad y en el recorrido con Tab (paso 6, botón sin texto) | **Sí** |
| 2 | La foto principal no tiene `alt` | 1.1.1 Contenido no textual (A) | Lighthouse + axe (`image-alt`); en el árbol aparece `img` sin nombre | **Sí** |
| 3 | La miniatura tiene `alt="IMG_2041.jpg"`: el lector anunciaría un nombre de archivo que no describe el detalle del cierre | 1.1.1 Contenido no textual (A) | Árbol de accesibilidad: `img "IMG_2041.jpg"` + Orca dijo «IMG_2041.jpg image» | **No** (tiene alt, así que pasa la regla automática) |
| 4 | «Agregar al carrito» tiene `aria-label="btn-primary"`: el lector diría «btn-primary» y el control por voz con «Agregar al carrito» no coincide | 2.5.3 Etiqueta en el nombre (A) y 4.1.2 (A) | Lighthouse + axe (`label-content-name-mismatch`); árbol: `button "btn-primary": Agregar al carrito` | **Sí** en v1 (y v2 en escritorio). En v2 móvil **no**, porque el botón está oculto (ver V1) |
| 5 | La página no declara idioma (`<html>` sin `lang`) | 3.1.1 Idioma de la página (A) | Lighthouse + axe (`html-has-lang`) | **Sí** |
| 6 | El precio de oferta «$ 31.500» en #999999 sobre blanco tiene contraste 2,84:1 (mínimo 3:1 para texto grande) | 1.4.3 Contraste mínimo (AA) | Lighthouse + axe (`color-contrast`), medición de axe | **Sí** |
| 7 | Los botones de talle miden 18×18 px y están pegados (gap 0) | 2.5.8 Tamaño del objetivo mínimo (AA) | Lighthouse + axe (`target-size`); visible en las capturas | **Sí** |
| 8 | No se ve el foco en ningún elemento: `*:focus{outline:none}` y sin reemplazo. En los 18 pasos de Tab el contorno fue `none` y sin `box-shadow` | 2.4.7 Foco visible (AA) | Recorrido con teclado (Playwright, `tabOrder`) + CSS | **No** |
| 9 | Sin aceptar cookies, el banner fijo (120 px) tapa el campo de email y el botón «Suscribirme» cuando reciben el foco | 2.4.11 Foco no oscurecido (mínimo) (AA) | Recorrido con teclado: en los pasos 16 y 17 el elemento en el centro del control es el banner de cookies. Captura `teclado-email-tapado.png` | **No** |
| 10 | «Comprar ahora» es un `<div onclick>`: no recibe foco con Tab (`tabIndex = -1`), no tiene rol de botón y el árbol lo muestra como texto | 2.1.1 Teclado (A) y 4.1.2 (A) | Recorrido con teclado (nunca aparece en el orden) + árbol: `text: Comprar ahora` | **No** |
| 11 | Al abrir la «Guía de talles» con Enter el foco no entra al modal: queda en el botón de atrás, y Tab sigue por la página tapada (Cantidad, Agregar…). Llegar a «×» toma 6 Tabs. Al cerrar, el foco se pierde (queda en un elemento oculto) | 2.4.3 Orden del foco (A) | Recorrido con teclado (`modal` en `resultados-playwright.json`), captura `modal-abierto.png` | **No** |
| 12 | Esc no cierra la «Guía de talles» (sí se cierra con Enter sobre «×», así que no es una trampa de teclado 2.1.2) | A CONFIRMAR: patrón de diálogo de ARIA APG, no un criterio WCAG en sí | Recorrido con teclado: tras Esc el modal sigue visible | **No** |
| 13 | El campo de email no tiene etiqueta visible, solo `placeholder="Tu email"`; al enviar un email inválido solo se pone el borde rojo, sin texto de error ni `aria-invalid` | 3.3.2 Etiquetas o instrucciones (A); 3.3.1 Identificación de errores (A); 1.4.1 Uso del color (A) | Árbol (`textbox "Tu email"`, sale del placeholder) + prueba con «correo-malo» (`email-invalido.png`) | **No** |
| 14 | El aviso «Producto agregado al carrito» no tiene `role="status"` ni `aria-live`: un lector no lo anuncia | 4.1.3 Mensajes de estado (AA) | Inspección del elemento tras hacer clic en «Agregar al carrito» + Orca no dijo nada al aparecer el aviso (`evidencias/lector-orca/v1-agregar.txt`) | **No** |
| 15 | En 375 px la tabla de talles (min-width 620 px) obliga a desplazarse de costado: el documento mide 636 px de ancho | 1.4.10 Reajuste (reflow) (AA) | Captura `v1-375.png` / `v2-375.png` + medición `scrollWidth` | **No** |
| 16 | Zoom 200 %: scroll horizontal (644 px en 640), la franja de promoción corta el texto (altura fija 34 px, overflow hidden; el texto necesita 57 px) y los botones de compra tapan el precio y el stock | 1.4.4 Cambio de tamaño del texto (AA) y 1.4.10 (AA) | Captura `v1-zoom200-pantalla.png` + mediciones | **No** |

### Visual / responsive (v1 vs v2)

| # | Hallazgo | Tipo | Cómo lo encontré | ¿Lo detectó Lighthouse? |
|---|---|---|---|---|
| V1 | **En v2, en 375 px desaparece el botón «Agregar al carrito».** La regla nueva `@media (max-width:599px){.acciones .btn-primario{display:none}}` no fue pedida (MM-217 solo pedía el banner). En celular el usuario no puede agregar al carrito | Regresión visual / funcional no pedida | Comparación de capturas `v1-375.png` vs `v2-375.png`, `display:none` medido, y diff del HTML. En el árbol v2 375 ya no existe el botón | **No**. Al revés: Lighthouse móvil en v2 deja de marcar el error #4 porque el botón ya no existe, y el puntaje queda igual (71) |
| V2 | El banner «Envío gratis» (cambio pedido) aparece arriba a la izquierda de la foto en 375, 768 y 1280 px | Cambio pedido, OK | Capturas v2 | n/a |
| V3 | En 768 px (v1 y v2) los botones «Agregar al carrito» y «Comprar ahora» quedan en posición absoluta encima del precio de oferta y del texto de stock (se lee «$ 31.50…» y «actualiza…») | Defecto visual responsive (existe en las dos versiones) | Captura `v1-768-pantalla.png` + solapamiento medido | **No** |
| V4 | En 375 px la franja de promoción corta el texto (necesita 80 px y tiene 34) | Defecto visual | Captura `v1-375-pantalla.png` | **No** |

## Qué detectó la herramienta y qué encontré a mano

- **Lighthouse y axe encontraron 6 problemas** (#1, #2, #4, #5, #6, #7). axe agregó una advertencia de buena práctica (`region`: contenido fuera de landmarks).
- **A mano (teclado, árbol de accesibilidad, capturas) aparecieron 10 más** y los 4 visuales, entre ellos los más graves para comprar: foco invisible, foco tapado por las cookies, «Comprar ahora» inaccesible con teclado y, en v2, «Agregar al carrito» oculto en celular.
- Lighthouse da 71 en las dos versiones: **el puntaje no mostró la regresión de la v2**. La herramienta encuentra una parte; la persona confirma todo.

## Lector de pantalla: Orca (sesión real, 30/11/2026)

Usé **Orca 48.1**, el lector de pantalla libre de Linux, con **Chrome 156** en una pantalla virtual de la máquina del asistente. No hubo audio: grabé lo que Orca manda a la voz (líneas `SPEECH OUTPUT` de su log de depuración). Orca habla en inglés porque el sistema está en inglés; los nombres de los elementos son los de la página. No es NVDA ni Narrador, pero sí es un lector de pantalla real recorriendo la página con el teclado.

Archivos en [`evidencias/lector-orca/`](evidencias/lector-orca/): `v1-tab.txt` (Tab ×20), `v1-graficos.txt` (tecla G), `v1-botones.txt` (tecla B), `v1-agregar.txt`, `v1-email.txt`, la imagen `orca-recorrido-tab.png`, las capturas `orca-agregar-al-carrito.png` y `orca-email-invalido.png`, y el script `sesion-orca.sh`.

| Elemento | Qué dijo Orca | Debería anunciar | Hallazgo |
|---|---|---|---|
| Carrito (ícono) | «button.» (sin nombre) | «Carrito, botón» | #1 confirmado |
| Foto principal | «Unlabeled image» | «Campera polar infantil verde con cierre y dos bolsillos» | #2 confirmado |
| Miniatura | «IMG_2041.jpg image» | «Detalle del cierre» | #3 confirmado |
| Agregar al carrito | «btn-primary button.» | «Agregar al carrito, botón» | #4 confirmado |
| Comprar ahora | No aparece ni con Tab ni con la tecla B (botones). Solo leyendo el texto: «Comprar ahora. clickable.» | «Comprar ahora, botón» | #10 confirmado |
| Email | «Tu email entry.» (sale del placeholder); con «correo-malo» + «Suscribirme» no anunció ningún error | etiqueta «Email» y el mensaje de error | #13 confirmado |
| Aviso «Producto agregado al carrito» | Después de Enter en «Agregar al carrito», Orca **no dijo nada**, aunque el aviso se ve en pantalla (`orca-agregar-al-carrito.png`) | «Producto agregado al carrito» | #14 confirmado |

Además, Orca anuncia los talles como «2 toggle button not pressed», …, «6 toggle button pressed»: ahí el estado sí llega bien.

**Opcional para Dax:** repetir lo mismo con Narrador (Ctrl+Win+Enter) o NVDA en Windows. No hace falta para cerrar la tarea.

## Issues abiertos

| Issue | Tipo | Hallazgo |
|---|---|---|
| [#1](https://github.com/Kenyi001/minimoda-test/issues/1) El foco no se ve y el banner de cookies lo tapa | accesibilidad | #8 y #9 |
| [#2](https://github.com/Kenyi001/minimoda-test/issues/2) «Comprar ahora» no se puede usar con teclado | accesibilidad | #10 |
| [#3](https://github.com/Kenyi001/minimoda-test/issues/3) v2: «Agregar al carrito» desaparece en 375 px | visual | V1 |
