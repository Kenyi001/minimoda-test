# Clase 2 · Conexión con MCP y optimización de tareas

**Qué pedía la guía:** probar un MCP que ya existe, crear un MCP propio que guarde casos de prueba y entregar esta carpeta con `casos/`, `CAPACIDADES.md` y capturas.

| Qué | Dónde | Estado |
|---|---|---|
| MCP que ya existe: Playwright MCP (25 tools, lee /tienda) | `evidencia/05-playwright-mcp-salida.txt` | ✅ |
| Casos verificados con Playwright MCP (MM-C2-01, 02 y 03) | `evidencia/07-verificar-casos-playwright-mcp.png` | ✅ |
| MCP propio `casos-de-prueba` (tools `crear_caso_prueba` y `listar_casos`) | `mcp-casos-de-prueba/server.mjs` | ✅ |
| Caso generado por el MCP propio | `casos/agregar-un-producto-con-stock-al-carrito.md`, `evidencia/03-mcp.png` | ✅ |
| 5 casos escritos y confirmados contra la tienda | `casos/MM-C2-01` a `MM-C2-05` | ✅ |
| `CAPACIDADES.md` (qué funcionó, límites, optimización) | `CAPACIDADES.md` | ✅ |
| Capturas de la tienda y del carrito | `evidencia/01-tienda.png`, `evidencia/02-carrito.png` | ✅ |
| MCP conectado desde una CLI de agente | `evidencia/06-cli-mcp.png`: Codex CLI (`codex mcp list`) y Claude Code (`claude mcp list` → ✔ Connected), en la máquina del asistente | ✅ |
| Pantalla `/mcp` dentro de mi propia CLI, con mi sesión | falta: `evidencia/08-mcp-mi-cli.png` | 🟡 lo hago yo |

Cómo correr todo: ver `mcp-casos-de-prueba/README.md` y el script `evidencia/06-cli-mcp.sh`.
