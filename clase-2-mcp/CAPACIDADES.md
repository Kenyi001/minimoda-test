# CAPACIDADES.md (Clase 2 · Conexión con MCP y optimización de tareas)

> Todo lo que dice "confirmado" se corrió de verdad el 30/11/2026. Lo que no se pudo hacer queda marcado **PENDIENTE** y explicado.

## 1. Agente y entorno
- Agente usado: **Grok Bot** (asistente de IA) trabajando en una máquina Linux con Node 24. No hubo una sesión de Codex / Claude Code / Cursor con modelo, porque eso requiere la cuenta de Dax.
- **Conexión desde CLI (30/11/2026, máquina del asistente):** registré el MCP propio en **Codex CLI 0.172.0** (`codex mcp add` → `codex mcp list` lo muestra `enabled`) y en **Claude Code 2.1.312** (`claude mcp add` → `claude mcp list` hace el chequeo de salud y responde **✔ Connected**). Esto no necesita iniciar sesión. Evidencia: `evidencia/06-cli-mcp.png`, `evidencia/06-cli-mcp-salida.txt` y el script `evidencia/06-cli-mcp.sh`. Lo que sí necesita sesión es abrir la CLI y escribir `/mcp`: eso queda para Dax (punto 7).
- MCP probado (uno que ya existe): **Playwright MCP** (`@playwright/mcp`, v1.66.0-alpha), conectado por stdio con el cliente del SDK (`mcp-casos-de-prueba/cliente-playwright-mcp.mjs`): expone 25 tools; `browser_navigate` abrió /tienda y `browser_snapshot` devolvió «12 productos», el Gorrito con «Stock: 25» y los botones «Sin stock» deshabilitados. Salida: `evidencia/05-playwright-mcp-salida.txt`. Las capturas 01 y 02 y la verificación de los casos se hicieron con **Playwright (librería)**.
- MCP propio creado: **`casos-de-prueba`** (`mcp-casos-de-prueba/server.mjs`, Node + `@modelcontextprotocol/sdk` 1.32.2, transporte stdio). Expone 2 tools:
  - `crear_caso_prueba` (titulo, tipo, prioridad, precondiciones, pasos[], resultado_esperado, evidencia, sobrescribir) → guarda `casos/<titulo-en-slug>.md`.
  - `listar_casos` → lista los `.md` de `casos/`.

## 2. Qué es MCP (en mis palabras)
MCP (Model Context Protocol) es un estándar para conectar un agente de IA con herramientas y datos externos. El agente es el cliente y el servidor MCP expone "tools" (acciones), "resources" (datos) y "prompts". Así el agente puede, por ejemplo, abrir un navegador, leer la página de MiniModa o guardar un caso de prueba en el repo, en lugar de que yo copie y pegue.

## 3. Qué se pudo hacer
| Capacidad | ¿Funcionó? | Evidencia |
|---|---|---|
| Navegar a /tienda y leer productos | Sí, con Playwright (no MCP). Se leyó la tarjeta "Gorrito de Lana Osito · $ 5.600 · Stock: 25". | `evidencia/01-tienda.png`, `evidencia/capturar-tienda-carrito.salida.txt` |
| Aplicar filtros (edad) | Sí, con Playwright: "Bebé (0-2)" → "3 productos". Precio máx. $ 24.500 → 11 productos (incluye la Campera de $ 24.500 final); $ 24.000 → 10. | `evidencia/verificar-casos-tienda.salida.txt`, `evidencia/verificar-precio-maximo.salida.txt`, `evidencia/04-precio-maximo-24500.png` |
| Agregar al carrito y leer /carrito | Sí, con Playwright: "Carrito, 1 producto", 1 Gorrito $ 5.600, Total $ 5.600. | `evidencia/02-carrito.png` |
| Verificar casos con un MCP de navegador | Sí, con **Playwright MCP**: «12 productos» → filtro Edad «Bebé (0-2)» → «3 productos» (Body, Enterito, Gorrito); Enterito con botón «Sin stock» deshabilitado; Remera Dino «$ 12.300 20% menos», «$ 9.800», «3 cuotas sin interés de $ 3.267». | `evidencia/07-verificar-casos-playwright-mcp.png`, `evidencia/07-verificar-casos-playwright-mcp-salida.txt` |
| Generar casos en casos/ con un MCP | Sí: el cliente MCP llamó a `crear_caso_prueba` y se creó `casos/agregar-un-producto-con-stock-al-carrito.md`; `listar_casos` devolvió 6 casos. | `evidencia/03-mcp.png`, `evidencia/03-mcp-salida.txt` |

> Sobre `03-mcp.png`: es la salida real de un **cliente MCP** (script `mcp-casos-de-prueba/cliente-prueba.mjs` con el SDK oficial) renderizada como terminal; ahí se ven las 2 tools. `06-cli-mcp.png` muestra el mismo servidor conectado desde Codex CLI y Claude Code. Ninguna de las dos es la pantalla `/mcp` dentro de la CLI.

## 4. Límites / errores observados
- Si se abre `/carrito` con una carga completa de la página (escribir la URL), el producto agregado **no aparece**: el carrito solo se vio al navegar con el ícono del carrito. Puede que el carrito no persista al recargar. **A VERIFICAR** a mano (¿bug o diseño de la demo?).
- Algunas fotos de producto tardan en cargar (en la captura 01 hay tarjetas sin imagen).
- En la página hay dos elementos con nombre "Edad" (la navegación "Edades" y el select): un locator `getByLabel('Edad')` falla por ambigüedad; hubo que usar `getByRole('combobox', { name: 'Edad', exact: true })`.
- El MCP propio no valida que el contenido sea verdadero: guarda lo que el agente le pase. Por eso el resultado esperado se escribió con lo observado en pantalla y lo dudoso va como "A VERIFICAR".

## 5. Optimización de tareas (tokens/tiempo)
- En un solo paso: la herramienta `crear_caso_prueba` recibe el caso ya estructurado (título, pasos, esperado), así el agente no tiene que generar el formato Markdown cada vez y no gasta tokens repitiendo la plantilla.
- En pasos: primero observar la tienda (captura + texto), después crear el caso con lo observado y al final listar para comprobar.
- Regla para que no invente: "si no lo ves en la página, escribí A VERIFICAR" (aplicada en MM-C2-04 hasta verificarlo, y en el punto 4).

## 6. Casos generados
Carpeta `casos/`:
- `agregar-un-producto-con-stock-al-carrito.md` → **generado por el MCP propio**.
- `MM-C2-01` a `MM-C2-05` → escritos antes; 01 a 05 confirmados contra https://minimoda-navy.vercel.app/tienda el 30/11/2026 (04 con `evidencia/verificar-precio-maximo.cjs`).

## 7. Captura de `/mcp` desde mi propia CLI (PENDIENTE, lo hace Dax)
```bash
cd clase-2-mcp/mcp-casos-de-prueba && npm install
# Codex CLI
codex mcp add casos-de-prueba -- node "$(pwd)/server.mjs"
# después, dentro de codex: /mcp  → tiene que listar crear_caso_prueba y listar_casos
```
En Claude Code es igual: `claude mcp add casos-de-prueba -- node "$(pwd)/server.mjs"` y después `/mcp` dentro de `claude`.
Guardá la captura como `evidencia/07-mcp-mi-cli.png`.
