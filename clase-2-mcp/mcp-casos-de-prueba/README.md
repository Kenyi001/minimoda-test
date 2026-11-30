# MCP `casos-de-prueba`

Servidor MCP (stdio) en Node con `@modelcontextprotocol/sdk`. Guarda casos de prueba como Markdown en `../casos/` (o en `CASOS_DIR`).

| Tool | Qué hace |
|---|---|
| `crear_caso_prueba` | Crea `casos/<slug-del-titulo>.md` con tipo, prioridad, precondiciones, pasos, resultado esperado y evidencia. No pisa un archivo existente salvo `sobrescribir: true`. |
| `listar_casos` | Lista los `.md` de `casos/`. |

```bash
npm install
npm run probar          # cliente MCP de prueba: lista tools, crea el caso del carrito y lista casos
npm run probar -- --sobrescribir
```

Conectarlo a Codex: `codex mcp add casos-de-prueba -- node /ruta/a/server.mjs` (en Claude Code: `claude mcp add casos-de-prueba -- node /ruta/a/server.mjs`).
