# Tienda: filtrar por edad "Bebé (0-2)"
- Tipo: functional · Prioridad: high
- Precondiciones: abrir https://minimoda-navy.vercel.app/tienda (12 productos visibles).
- Pasos: 1) En "Edad" elegir "Bebé (0-2)".
- Resultado esperado: solo se ven productos Bebé (0-2): Body Manga Larga Estrellitas, Enterito de Algodón Nubes, Gorrito de Lana Osito. El contador pasa de "12 productos" a "3 productos" (confirmado).
- Cómo lo verifiqué: script de Playwright `evidencia/verificar-casos-tienda.cjs` (30/11/2026, salida en `evidencia/verificar-casos-tienda.salida.txt`). No se ejecutó con un MCP de navegador (Playwright MCP / Chrome DevTools MCP): eso queda PENDIENTE para hacerlo desde tu agente.
