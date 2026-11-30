# Defecto para Qase (pegar en Defects › Create new defect)

Cargado el 30/11/2026 (hora de Bolivia, UTC-4) en mi proyecto privado de Qase **MM** como **D-1** (Severity: Major, Status: Open): https://app.qase.io/defect/MM/view/1. Captura: `evidencias/clase8-defecto.png`. Lo reportó Dax Kenji Tellez Duran a las 14:03:19 (hora de Bolivia, UTC-4). El enlace es privado: hay que entrar con mi cuenta para verlo. El segundo defecto opcional (stock negativo de la Campera Puffer Rosa) también está cargado, como **D-2** (ver abajo).

**Defect title:** MODA15 descuenta también sobre el envío en la versión 2.4.0 (16 de 44 pedidos)

**Severity:** Major. La compra se completa, pero se cobra de menos en cada pedido afectado y Finanzas ya detectó la diferencia.

**Actual result** (pegar todo esto en el campo):

- **Entorno:** página de práctica de MiniModa, dataset v1 (https://simonethg.github.io/minimoda-test/practicas/clase-08/kit/).
- **Requisito:** regla 1. El descuento del cupón es un porcentaje del subtotal. El envío no tiene descuento.
- **Pasos para reproducir:**
  1. Abrir la página de práctica.
  2. Pegar la consulta 2A de la evidencia y tocar «Ejecutar».
  3. Pegar la consulta 2B y tocar «Ejecutar».
- **Resultado esperado:** 0 filas en 2A (todo descuento MODA15 = 15 % del subtotal).
- **Resultado obtenido:** 16 filas en 2A. En todas, `diferencia` = 525 (15 % de los $3.500 de envío). En 2B, los 16 errores están en versión 2.4.0 y con envío (app 11 de 11, web 5 de 5). Hay 0 errores en 2.3.1 y 0 en pedidos sin envío.
- **Evidencia:**

  ```sql
  -- 2A
  SELECT id, canal, version, subtotal, envio, descuento,
    ROUND(subtotal * 0.15) AS esperado,
    descuento - ROUND(subtotal * 0.15) AS diferencia
  FROM pedidos
  WHERE cupon = 'MODA15'
    AND descuento <> ROUND(subtotal * 0.15);
  ```

  Pedidos afectados (16): 1074, 1080, 1082, 1095, 1096, 1100, 1101, 1102, 1122, 1136, 1138, 1148, 1154, 1157, 1159, 1171. Ejemplo: pedido 1074, subtotal 38.000, envío 3.500, descuento 6.225, esperado 5.700, diferencia 525.

  ```sql
  -- 2B
  SELECT version, canal, envio > 0 AS con_envio,
    COUNT(*) AS pedidos,
    SUM(descuento <> ROUND(subtotal * 0.15)) AS con_error
  FROM pedidos
  WHERE cupon = 'MODA15'
  GROUP BY version, canal, con_envio;
  ```

  | version | canal | con_envio | pedidos | con_error |
  |---|---|---|---|---|
  | 2.3.1 | app | 0 | 3 | 0 |
  | 2.3.1 | app | 1 | 6 | 0 |
  | 2.3.1 | web | 0 | 2 | 0 |
  | 2.3.1 | web | 1 | 7 | 0 |
  | 2.4.0 | app | 0 | 8 | 0 |
  | 2.4.0 | app | 1 | 11 | 11 |
  | 2.4.0 | web | 0 | 2 | 0 |
  | 2.4.0 | web | 1 | 5 | 5 |

- **Lo que prueba la consulta:** en 2.4.0, con envío, el descuento guardado es exactamente 15 % de (subtotal + envío). Pasa en app y en web. Diferencia total: 16 × $525 = $8.400.
- **Suposición (falta confirmar con el equipo):** que el cálculo del descuento cambió en la versión 2.4.0. Confirmar también si afecta a otros cupones (con la misma consulta, CYBER20 da 9 de 19 y BIENVENIDA10 3 de 10).
- **Prioridad sugerida:** alta. En Qase Free el defecto no tiene campo de prioridad, así que va en este texto.

---

# Defecto 2 (opcional): stock negativo de la Campera Puffer Rosa

Cargado el 30/11/2026 a las 15:00 (hora de Bolivia, UTC-4) en Qase como **D-2** (Severity: Major, Status: Open): https://app.qase.io/defect/MM/view/2. Captura: `evidencias/clase8-defecto-2.png`. Enlace privado: hay que entrar con mi cuenta.

**Defect title:** Se vendieron 3 Camperas Puffer Rosa sin stock (stock_actual = −3)

**Severity:** Major.

- **Entorno:** página de práctica de MiniModa, dataset v1.
- **Requisito:** regla 5. No se vende más de lo que hay; stock_actual nunca es negativo.
- **Pasos:** correr la consulta 3B de `consultas.sql` (unidades pagadas acumuladas del producto 7 contra `stock_inicial`).
- **Resultado esperado:** el acumulado nunca supera 12 (stock_inicial).
- **Resultado obtenido:** 11 pedidos pagados, 15 unidades. El stock llega a 0 en el pedido 1114 (14/11 23:09:13 UTC) y después se pagan 1115, 1116 y 1117 (23:15:02, 23:15:03 y 23:15:05 UTC), 1 unidad cada uno → −3.
- **Lo que prueba la consulta:** los 3 pedidos que pasaron el stock entraron en 3 segundos, en versión 2.4.0, con CYBER20, por app y web.
- **Suposición:** no se valida el stock al pagar o hay una condición de carrera con pedidos simultáneos.
