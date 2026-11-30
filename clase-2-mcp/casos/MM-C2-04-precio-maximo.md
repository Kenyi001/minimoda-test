# Tienda: filtro "Precio máx." en valor límite
- Tipo: boundary · Prioridad: medium
- Precondiciones: /tienda abierta, sin otros filtros. El control «Precio máx.» va de $ 5.000 a $ 30.000 en pasos de $ 500.
- Pasos: 1) Fijar "Precio máx." en $ 24.500. 2) Observar Campera Rompeviento Deportiva ($ 24.500 con descuento; original $ 30.600). 3) Bajar a $ 24.000 y volver a observar.
- Resultado esperado (observado el 30/11/2026): con $ 24.500 la Campera **se muestra** (11 productos); con $ 24.000 **desaparece** (10 productos). El filtro compara contra el **precio final con descuento** (no contra el original de $ 30.600) y el límite es **inclusivo (≤)**.
- Cómo lo ejecuté: script de Playwright `evidencia/verificar-precio-maximo.cjs` (salida en `evidencia/verificar-precio-maximo.salida.txt`, captura `evidencia/04-precio-maximo-24500.png`). El valor del control se fijó por script, no arrastrando el deslizador a mano.
