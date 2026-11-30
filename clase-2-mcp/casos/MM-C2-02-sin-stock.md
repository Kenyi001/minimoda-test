# Tienda: producto sin stock no se puede agregar
- Tipo: negative · Prioridad: high
- Precondiciones: /tienda abierta.
- Pasos: 1) Ubicar "Enterito de Algodón Nubes" (Rosa, 12M). 2) Intentar agregar al carrito.
- Resultado esperado: muestra "Sin stock" y el botón dice "Sin stock" y está deshabilitado (confirmado); el carrito no cambia.
- Cómo lo verifiqué (30/11/2026): 1) script de Playwright `evidencia/verificar-casos-tienda.cjs` (salida en `evidencia/verificar-casos-tienda.salida.txt`); 2) **con Playwright MCP**, usando solo sus tools `browser_navigate`, `browser_snapshot`, `browser_select_option` y `browser_wait_for` desde un cliente MCP (`mcp-casos-de-prueba/verificar-casos-con-playwright-mcp.mjs`; salida en `evidencia/07-verificar-casos-playwright-mcp-salida.txt` y `evidencia/07-verificar-casos-playwright-mcp.png`). No fue desde la CLI de Dax con un modelo, sino un cliente MCP con script.
