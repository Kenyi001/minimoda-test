# Tienda: precio con 20 % de descuento y cuotas
- Tipo: functional · Prioridad: medium
- Precondiciones: /tienda abierta.
- Pasos: 1) Revisar "Remera Dino Aventurero" (Verde, talla 4).
- Resultado esperado: precio original $ 12.300, "20% menos", precio final $ 9.800 y "3 cuotas sin interés de $ 3.267" (confirmado; 9.800/3 = 3.266,67 redondea hacia arriba).
- Cómo lo verifiqué (30/11/2026): 1) script de Playwright `evidencia/verificar-casos-tienda.cjs` (salida en `evidencia/verificar-casos-tienda.salida.txt`); 2) **con Playwright MCP**, usando solo sus tools `browser_navigate`, `browser_snapshot`, `browser_select_option` y `browser_wait_for` desde un cliente MCP (`mcp-casos-de-prueba/verificar-casos-con-playwright-mcp.mjs`; salida en `evidencia/07-verificar-casos-playwright-mcp-salida.txt` y `evidencia/07-verificar-casos-playwright-mcp.png`). No fue desde la CLI de Dax con un modelo, sino un cliente MCP con script.
