# Tienda: producto sin stock no se puede agregar
- Tipo: negative · Prioridad: high
- Precondiciones: /tienda abierta.
- Pasos: 1) Ubicar "Enterito de Algodón Nubes" (Rosa, 12M). 2) Intentar agregar al carrito.
- Resultado esperado: muestra "Sin stock" y el botón dice "Sin stock" y está deshabilitado (confirmado); el carrito no cambia.
- Cómo lo verifiqué: script de Playwright `evidencia/verificar-casos-tienda.cjs` (30/11/2026, salida en `evidencia/verificar-casos-tienda.salida.txt`). No se ejecutó con un MCP de navegador (Playwright MCP / Chrome DevTools MCP): eso queda PENDIENTE para hacerlo desde tu agente.
