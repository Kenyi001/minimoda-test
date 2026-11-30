# 3 casos para Qase · Suite «Clase 5 · Exploratorio MiniModa»

> **PENDIENTE (Dax):** crear la suite y cargar estos 3 casos en tu proyecto MiniModa de Qase Free, y ejecutar el run «Exploratorio MiniModa» adjuntando las capturas de `evidencias/`. No tengo acceso a tu cuenta de Qase. Los resultados de abajo son los que **observé yo** en la app el 30/11/2026 (hora de Bolivia); al ejecutar el run, confirmalos en tu pantalla.

---

## Caso 1

**Título:** No se puede confirmar la compra con el carrito vacío (fuente: manual §3, criterios HIST-18, CHANGELOG 0.9.1)

**Descripción:** Cubre: bloqueo de la confirmación con carrito vacío.

**Precondiciones:** navegador sin prendas en el carrito (sesión nueva). App https://minimoda-navy.vercel.app

**Pasos y datos (sintéticos):**
1. Abrir https://minimoda-navy.vercel.app/checkout directamente (carrito vacío).
2. Nombre: «Ana Prueba» · Dirección: «Calle Falsa 123» · Email: «ana.prueba@ejemplo.test» · País: Argentina.
3. Tarjeta: 4111111111111111 · Vencimiento: 12/29 · CVV: 123.
4. Tocar «Confirmar compra».

**Resultado esperado:** Según el manual (sección 3) y el CHANGELOG 0.9.1, «no se puede confirmar una compra si el carrito está vacío: el botón no debería completar la orden». No se crea orden.

**Tipo / prioridad:** Funcional / negativo · Alta

**Resultado observado (30/11):** FALLADO. «✅ Compra confirmada. Orden MM-818183. Envío a Argentina: $ 3.500.» Evidencia: `evidencias/checkout-carrito-vacio.png`.

---

## Caso 2

**Título:** Envío gratis en Argentina con subtotal ≥ $80.000 (fuente: CHANGELOG 0.9.0, chat de Lucas, banner del sitio; el manual y los criterios dicen $50.000)

**Descripción:** Cubre: umbral de envío gratis en Argentina.

**Precondiciones:** carrito vacío al empezar.

**Pasos y datos (sintéticos):**
1. Ir a /tienda, buscar «Jean Slim» y tocar «Agregar al carrito» 4 veces (4 × $21.000 = $84.000).
2. Ir a Checkout con el enlace del menú (sin recargar).
3. País de envío: Argentina. Mirar «Costo de envío» y el resumen.

**Resultado esperado:** Según el CHANGELOG 0.9.0 y el chat de Lucas (12/10), el umbral es $80.000: con $84.000 el envío es $0 y el estimado $84.000.

**Tipo / prioridad:** Funcional / valor límite · Alta

**Resultado observado (30/11):** FALLADO. Envío $3.500, estimado $87.500; la orden confirma «Envío a Argentina: $ 3.500». Evidencia: `evidencias/checkout-84k.png`, `evidencias/checkout-84k-confirmado.png`. Nota: con $44.800 y $61.600 también $3.500, así que tampoco aplica el umbral de $50.000.

---

## Caso 3

**Título:** El registro rechaza contraseñas de menos de 8 caracteres (fuente: manual §4; los criterios HIST-12 dicen 6)

**Descripción:** Cubre: longitud mínima de la contraseña en /registro.

**Precondiciones:** ninguna.

**Pasos y datos (sintéticos):**
1. Ir a /registro.
2. Nombre «Ana Prueba» · Email «ana.pw7@ejemplo.test» · Contraseña y confirmación «Abcdef1» (7) · Edad 30 · País Bolivia · aceptar términos.
3. Tocar «Crear cuenta».
4. Repetir con «Abcdefg1» (8) y email «ana.pw8@ejemplo.test».

**Resultado esperado:** Según el manual (sección 4), mínimo 8 caracteres («este manual pisa esa cifra»): con 7 se muestra un error y no se crea la cuenta; con 8 el registro es exitoso.

**Tipo / prioridad:** Funcional / valor límite · Media

**Resultado observado (30/11):** PASADO. Con 7: «La contraseña debe tener al menos 8 caracteres.» Con 8: «¡Registro exitoso!». Evidencia: `evidencias/registro-pw7-edad30.png`.
