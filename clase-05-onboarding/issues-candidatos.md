# Issues abiertos en Simonethg/minimoda-test

Abiertos el 30/11/2026 desde la cuenta Kenyi001, con el formato de la guía de la Clase 5 (título: qué se observó en la pantalla; hipótesis sin cerrar el problema). Evidencias: capturas reales en [`evidencias/`](evidencias/).

| # | Título | Issue |
|---|---|---|
| 1 | La compra se confirma con el carrito vacío en /checkout | [Simonethg/minimoda-test#15](https://github.com/Simonethg/minimoda-test/issues/15) |
| 2 | El envío no es gratis en Argentina ni con $84.000 en /checkout | [Simonethg/minimoda-test#16](https://github.com/Simonethg/minimoda-test/issues/16) |
| 3 | No hay campo de cupón en /checkout (MINIMODA10) | [Simonethg/minimoda-test#17](https://github.com/Simonethg/minimoda-test/issues/17) |
| 4 | /creditos dice «10% de interés» (el kit dice «sin interés») | [Simonethg/minimoda-test#18](https://github.com/Simonethg/minimoda-test/issues/18) |
| 5 | /registro acepta edad 17 (criterios HIST-12: mínimo 18) | [Simonethg/minimoda-test#19](https://github.com/Simonethg/minimoda-test/issues/19) |

Abajo queda el texto que se usó en cada issue.

---

## Issue 1 · [abierto en #15](https://github.com/Simonethg/minimoda-test/issues/15)

**Título:** La compra se confirma con el carrito vacío en /checkout

**¿Qué afirma el kit?**
«No se puede confirmar una compra si el carrito está vacío: el botón no debería completar la orden.» (manual-de-uso.pdf, sección 3). También criterios-aceptacion-sprint-14.pdf (HIST-18) y CHANGELOG.md 0.9.1 («Se bloqueó la confirmación de compra con carrito vacío»).

**Pasos (datos sintéticos):**
1. En una sesión nueva, abrir https://minimoda-navy.vercel.app/checkout (carrito vacío).
2. Completar: Ana Prueba · Calle Falsa 123 · ana.prueba@ejemplo.test · Argentina · 4111111111111111 · 12/29 · 123.
3. Tocar «Confirmar compra».

**Esperado (según esa fuente):** no se completa la orden.
**Actual (qué hizo la app):** «✅ Compra confirmada. Orden MM-818183. Envío a Argentina: $ 3.500. Te enviamos un email de confirmación (ver Bandeja).» El resumen dice «Todavía no hay prendas en el carrito».
**Evidencia:** captura del mensaje de confirmación con el resumen vacío (30/11/2026).

**Hipótesis (no estoy cerrando cuál es el problema):**
- [x] Puede ser un problema de la app
- [ ] Puede ser documentación desactualizada o una discrepancia
- [ ] No puedo decidirlo: necesito una decisión del equipo

**Pregunta para el equipo:** ¿el bloqueo de 0.9.1 llegó a producción?

---

## Issue 2 · [abierto en #16](https://github.com/Simonethg/minimoda-test/issues/16)

**Título:** El envío no es gratis en Argentina ni con $84.000 en /checkout (el banner dice desde $80.000)

**¿Qué afirma el kit?**
CHANGELOG.md 0.9.0: «Se subió el umbral de envío gratis en Argentina a $80.000». Chat de Lucas (12/10): «ya no es 50 lucas, es 80». El manual (sección 3) y los criterios HIST-18 todavía dicen $50.000.

**Pasos (datos sintéticos):**
1. /tienda → buscar «Jean Slim» → «Agregar al carrito» 4 veces (subtotal $84.000).
2. Ir a Checkout desde el menú, país Argentina.

**Esperado (según changelog y chat):** envío $0.
**Actual:** «Costo de envío: $ 3.500», estimado $87.500; la orden confirma «Envío a Argentina: $ 3.500». Lo mismo con $44.800, $61.600 y $111.200. La franja superior del sitio dice «Envío gratis desde $80.000».
**Evidencia:** capturas del checkout con $84.000 y $111.200 y de la confirmación.

**Hipótesis:**
- [x] Puede ser un problema de la app
- [x] Puede ser documentación desactualizada o una discrepancia (manual y criterios con $50.000)
- [x] No puedo decidirlo: necesito una decisión del equipo

**Pregunta para el equipo:** ¿cuál es el umbral vigente y desde qué versión? ¿Hay alguna condición extra para el envío gratis?

---

## Issue 3 · [abierto en #17](https://github.com/Simonethg/minimoda-test/issues/17)

**Título:** No hay campo de cupón en /checkout (MINIMODA10 según manual y changelog 0.9.1)

**¿Qué afirma el kit?**
Manual §3: «Cupón de descuento (opcional). El de bienvenida es MINIMODA10 (10% off sobre el subtotal de prendas).» CHANGELOG 0.9.1: «Se agregó el cupón MINIMODA10». Chat de Lucas: «si no anda avisame porque lo mergeé un viernes a las 8».

**Pasos:**
1. Agregar cualquier prenda y abrir /checkout.
2. Buscar el campo de cupón.

**Esperado:** un campo para ingresar MINIMODA10 que descuente 10 % del subtotal.
**Actual:** los campos son Nombre, Dirección, Email, País de envío, Número de tarjeta, Vencimiento y CVV. No hay campo de cupón.
**Evidencia:** captura del checkout con prendas.

**Hipótesis:**
- [x] Puede ser un problema de la app
- [x] Puede ser documentación desactualizada o una discrepancia
- [x] No puedo decidirlo: necesito una decisión del equipo

**Pregunta para el equipo:** ¿el cupón está desplegado? Lucas pidió que le avisen si no anda.

---

## Issue 4 · [abierto en #18](https://github.com/Simonethg/minimoda-test/issues/18)

**Título:** /creditos dice «10% de interés» y el resto del sitio y el kit dicen «sin interés»

**¿Qué afirma el kit?** README («cuotas sin interés, es el gancho comercial»), criterios HIST-21 («Las cuotas son sin interés»), manual §5 («siempre sin interés»).

**Pasos:**
1. Abrir /creditos.
2. Monto 30000, 3 cuotas, «Solicitar crédito».

**Esperado:** 3 cuotas de $10.000, sin interés.
**Actual:** texto «Financiá tus compras en cuotas con 10% de interés»; resultado «3 cuotas de $ 11.000 (interés $ 3.000)». Las fichas siguen diciendo «3 cuotas sin interés».
**Evidencia:** captura de /creditos con el historial.

**Hipótesis:**
- [ ] Puede ser un problema de la app
- [ ] Puede ser documentación desactualizada o una discrepancia
- [x] No puedo decidirlo: necesito una decisión del equipo

**Pregunta para el equipo:** ¿cambió la política comercial de Créditos?

---

## Issue 5 · [abierto en #19](https://github.com/Simonethg/minimoda-test/issues/19)

**Título:** /registro acepta edad 17; los criterios HIST-12 dicen mínimo 18

**¿Qué afirma el kit?** criterios HIST-12 (julio 2026): «La edad mínima para registrarse es 18 años». El manual dice que «el rango exacto está en el formulario», y el formulario dice 13 a 120.
**Pasos:** registrarse con edad 17 (resto de datos válidos y sintéticos).
**Esperado (criterios):** rechazo. **Actual:** «¡Registro exitoso!». Con 12: «La edad debe estar entre 13 y 120.»
**Hipótesis:** [x] No puedo decidirlo: necesito una decisión del equipo (criterio viejo o cambio sin documentar).
**Pregunta:** ¿13 o 18?
