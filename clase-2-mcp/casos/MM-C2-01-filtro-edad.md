# Tienda: filtrar por edad "Bebé (0-2)"
- Tipo: functional · Prioridad: high
- Precondiciones: abrir https://minimoda-navy.vercel.app/tienda (12 productos visibles).
- Pasos: 1) En "Edad" elegir "Bebé (0-2)".
- Resultado esperado: solo se ven productos Bebé (0-2): Body Manga Larga Estrellitas, Enterito de Algodón Nubes, Gorrito de Lana Osito. El contador pasa de "12 productos" a "3 productos" (confirmado).
- Cómo lo verifiqué (30/11/2026): 1) script de Playwright `evidencia/verificar-casos-tienda.cjs` (salida en `evidencia/verificar-casos-tienda.salida.txt`); 2) **con Playwright MCP**, usando solo sus tools `browser_navigate`, `browser_snapshot`, `browser_select_option` y `browser_wait_for` desde un cliente MCP (`mcp-casos-de-prueba/verificar-casos-con-playwright-mcp.mjs`; salida en `evidencia/07-verificar-casos-playwright-mcp-salida.txt` y `evidencia/07-verificar-casos-playwright-mcp.png`). No fue desde la CLI de Dax con un modelo, sino un cliente MCP con script.
