# Evaluación · Playwright MCP (antes de instalar)

| Campo | Dato |
|---|---|
| Fuente | https://github.com/microsoft/playwright-mcp (repo oficial de Microsoft) |
| Autor | Microsoft (org `microsoft`), licencia Apache-2.0 |
| Versión revisada | `v0.0.86` (release del 18/11/2026), README leído el 30/11/2026 |
| Paquete | `@playwright/mcp` (se corre con `npx @playwright/mcp@latest`) |
| Qué es | Un **servidor MCP** que le da al agente herramientas para manejar un navegador: `browser_navigate`, `browser_snapshot`, `browser_click`, `browser_type`, `browser_fill_form`, `browser_select_option`, `browser_take_screenshot`, `browser_evaluate`, `browser_run_code_unsafe`, `browser_network_requests`, `browser_tabs`, etc. Capacidades extra opt-in con `--caps` (storage/cookies, network, vision, pdf, devtools). |
| Qué **no** es | No es el runner de tests. `npx playwright test` ejecuta **mis** specs y da un resultado repetible; el MCP solo le da "manos" al agente durante una sesión. Un recorrido del agente con MCP no reemplaza `tests/pago.spec.ts`. |

## Qué toca
- **Red:** el navegador puede ir a cualquier origen salvo que se limite con `--allowed-origins` / `--blocked-origins`. El README aclara que esos flags **no son un límite de seguridad** y no afectan redirecciones.
- **Sesión:** por defecto usa un **perfil persistente** (cookies y logins quedan guardados en disco). Con `--isolated` el perfil vive en memoria. Hay un modo extensión que se conecta a **tu navegador real** (con tus sesiones).
- **Archivos:** puede subir archivos (`browser_file_upload`), guardar capturas/PDF, y `--secrets` lee un archivo dotenv.
- **Código:** `browser_evaluate` y `browser_run_code_unsafe` ejecutan JavaScript/código arbitrario que decide el modelo.

## 3 beneficios (para el checkout de la demo)
1. El agente **ve** la página real (snapshot de accesibilidad) y puede proponer locators `getByRole`/`getByLabel` que existen, en vez de inventarlos.
2. Sirve para la exploración inicial (encontrar el copy de «Compra confirmada» o el error de CVV) antes de escribir el caso.
3. Ayuda a diagnosticar un test rojo: el agente reproduce el paso y mira consola/red.

## 3 riesgos
1. **Sesión:** con perfil persistente o modo extensión el agente podría usar sesiones reales (GitHub, mail). En la demo no hace falta login.
2. **Red / alcance:** puede navegar fuera de la demo (y una página con texto malicioso puede inyectarle instrucciones al agente, *prompt injection*). Los filtros de origen no son una barrera de seguridad.
3. **Ejecución y archivos:** `browser_run_code_unsafe`/`browser_evaluate` y la subida de archivos amplían lo que puede hacer el agente más allá de "probar". Además, que esté en un marketplace **no** significa que esté auditado.

## Mitigaciones
- Si se instala: `--isolated`, `--allowed-origins https://minimoda-navy.vercel.app`, sin `--caps` extra, sin modo extensión, y approvals activados en la CLI para cada tool call.
- Mantener el hook `preToolUse` y las reglas de `AGENTS.md`. El resultado que cuenta sigue siendo `npx playwright test`.

## Decisión
**No instalar por ahora.** Para esta práctica, el locator y el copy ya se confirmaron con Playwright Test en la demo y la suite corre sola (3 passed). El MCP sumaría acceso (sesión, red, ejecución de código) sin hacer falta. Lo reconsideraría para exploración de pantallas nuevas, con la configuración de las mitigaciones.
