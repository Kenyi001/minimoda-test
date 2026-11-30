# Tienda: precio con 20 % de descuento y cuotas
- Tipo: functional · Prioridad: medium
- Precondiciones: /tienda abierta.
- Pasos: 1) Revisar "Remera Dino Aventurero" (Verde, talla 4).
- Resultado esperado: precio original $ 12.300, "20% menos", precio final $ 9.800 y "3 cuotas sin interés de $ 3.267" (confirmado; 9.800/3 = 3.266,67 redondea hacia arriba).
- Cómo lo verifiqué: script de Playwright `evidencia/verificar-casos-tienda.cjs` (30/11/2026, salida en `evidencia/verificar-casos-tienda.salida.txt`). No se ejecutó con un MCP de navegador (Playwright MCP / Chrome DevTools MCP): eso queda PENDIENTE para hacerlo desde tu agente.
