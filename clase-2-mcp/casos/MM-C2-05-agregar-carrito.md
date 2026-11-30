# Carrito: agregar un producto con stock
- Tipo: functional · Prioridad: high
- Precondiciones: carrito vacío.
- Pasos: 1) En /tienda, "Gorrito de Lana Osito" (Stock: 25) → "Agregar al carrito". 2) Ir a /carrito.
- Resultado esperado: el carrito muestra 1 Gorrito de Lana Osito a $ 5.600 y el total es $ 5.600. (confirmado: el carrito muestra "Gorrito de Lana Osito", cantidad 1, $ 5.600 y "Total $ 5.600").
- Cómo lo ejecuté: con Playwright (`evidencia/capturar-tienda-carrito.cjs`, capturas 01 y 02). La versión generada por el MCP propio está en `agregar-un-producto-con-stock-al-carrito.md`.
