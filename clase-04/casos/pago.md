# Casos de pago · checkout MiniModa

Demo: https://minimoda-navy.vercel.app/checkout · Datos sintéticos · Copy observado en la UI el 30/11/2026 (Playwright/Chromium, ver `evidencias/`).

Precondición común (desde el 30/11, auditoría): 1 prenda en el carrito, agregada desde /tienda; se entra a /checkout con el link del menú, porque escribir la URL deja el carrito vacío.

Datos comunes: Nombre `Ana Prueba` · Dirección `Calle Falsa 123` · Email `ana.prueba@example.com` · País `Bolivia` · Vencimiento `12/30`.
Tarjetas de prueba publicadas por la demo (desplegable «Tarjetas de prueba (bypass)»): aprueban `4111111111111111`, `4242424242424242`, …; rechazan `4000000000000002` (Tarjeta rechazada), `4000000000009995` (Fondos insuficientes), `4000000000000069` (Tarjeta vencida).

| ID | Entrada | Esperado (confirmado en UI) | Evidencia |
|---|---|---|---|
| PAGO-01 | Agregar 1 prenda desde /tienda y entrar a Checkout por el menú (sin recargar) + datos válidos + tarjeta `4111111111111111` + CVV `123` → «Confirmar compra» | Caja `role="status"`: «✅ Compra confirmada. Orden MM-…. Envío a Bolivia: $ 9.000. Te enviamos un email de confirmación (ver Bandeja).» | `evidencias/compra-confirmada-PAGO-01.png` |
| PAGO-02 | Datos válidos + CVV `12` → «Confirmar compra» | Alerta general «Revisá los campos marcados.» y bajo el campo: «El CVV debe tener 3 o 4 dígitos.» (campo CVV `invalid`). No hay `role="status"`; seguís en `/checkout`. | `evidencias/error-cvv-12-PAGO-02.png` |
| PAGO-03 | Datos válidos + tarjeta `4000000000000002` + CVV `123` | Alertas «Revisá los campos marcados.» y «Tarjeta rechazada». No hay confirmación. | `evidencias/tarjeta-rechazada-PAGO-03.png` |

Notas:
- La guía llama «PAGO-0X» al caso de CVV; acá quedó como **PAGO-02**. PAGO-03 es un extra.
- Ya no queda ningún «A VERIFICAR» abierto: los tres textos se vieron en pantalla.
- Con el carrito vacío el resumen muestra «Todavía no hay prendas en el carrito.» y la demo igual confirma la compra (cobra solo el envío). Lo anoto como **pregunta para el equipo**: ¿debería permitirse comprar con el carrito vacío?
