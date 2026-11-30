# Agregar un producto con stock al carrito
- Tipo: functional · Prioridad: high
- Precondiciones: Carrito vacío (badge del carrito en 0) en https://minimoda-navy.vercel.app/tienda
- Pasos:
  1. Abrir /tienda.
  2. En la tarjeta "Gorrito de Lana Osito" (Bebé (0-2) · $ 5.600 · "Stock: 25") hacer clic en "Agregar al carrito".
  3. Hacer clic en el ícono del carrito del encabezado para ir a /carrito.
- Resultado esperado: Aparece el aviso "Listo, lo sumamos al carrito.", el ícono pasa a "Carrito, 1 producto" y /carrito muestra 1 "Gorrito de Lana Osito" a $ 5.600 con Total $ 5.600 (observado con Playwright el 30/11/2026).
- Evidencia: evidencia/01-tienda.png, evidencia/02-carrito.png
- Creado por: MCP casos-de-prueba (tool crear_caso_prueba)
