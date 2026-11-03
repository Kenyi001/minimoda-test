# CAPACIDADES.md (Clase 2 · Conexión con MCP y optimización de tareas)
> Completar con TU experiencia real. Todo lo marcado ___ lo llenás vos.

## 1. Agente y entorno
- Agente usado (Claude Code / Codex / Cursor / Gemini): ___
- MCP probado (uno que ya existe, p. ej. Playwright MCP o Chrome DevTools MCP): ___
- MCP propio creado en clase: ___nombre y qué herramienta expone___

## 2. Qué es MCP (en mis palabras)
MCP (Model Context Protocol) es un estándar para conectar un agente de IA con herramientas y datos externos. El agente es el cliente y el servidor MCP expone "tools" (acciones), "resources" (datos) y "prompts". Así el agente puede, por ejemplo, abrir un navegador, leer la página de MiniModa y ejecutar pasos, en lugar de que yo copie y pegue.

## 3. Qué pudo hacer el agente con MCP
| Capacidad | ¿Funcionó? | Evidencia |
|---|---|---|
| Navegar a /tienda y leer productos | ___ | captura 1 |
| Aplicar filtros (edad, color, precio) | ___ | ___ |
| Agregar al carrito y leer /carrito | ___ | captura 2 |
| Generar casos en casos/ a partir de lo observado | ___ | captura 3 |

## 4. Límites / errores observados
- ___ (ej. inventó un texto de mensaje, no vio contenido cargado por JS, pidió permisos)

## 5. Optimización de tareas (tokens/tiempo)
- Qué le pedí en un solo prompt vs. en pasos: ___
- Reglas o skill que usé para que no invente ("si no lo ves, marcá A VERIFICAR"): ___

## 6. Casos generados
Ver carpeta `casos/` (MM-C2-01 a MM-C2-05), revisados contra https://minimoda-navy.vercel.app/tienda.
