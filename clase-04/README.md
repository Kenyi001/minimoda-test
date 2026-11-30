# Clase 4 · MiniModa: checkout automatizado con Playwright

TestingAI · AcademiaQA · Práctica de la Clase 4 (guía v7). Rama `practica/clase4-checkout` → PR a `main` de este repo.

Demo bajo prueba: https://minimoda-navy.vercel.app/checkout (pública, datos sintéticos).

## Cómo correrlo
```bash
cd clase-04
npm ci
npx playwright install chromium
npx playwright test tests/pago.spec.ts      # 3 passed
npx playwright show-report                   # reporte HTML
```

## Qué hay
| Entregable de la guía | Archivo |
|---|---|
| Spec PAGO-01 + CVV (PAGO-02) + extra PAGO-03 | `tests/pago.spec.ts` |
| Casos con copy confirmado en UI | `casos/pago.md` |
| Reglas nivel repo / tests | `AGENTS.md`, `tests/AGENTS.md` (+ `.cursor/rules/minimoda-testing.mdc`) |
| Skill `caso-a-playwright` (camino Cursor) | `.cursor/skills/caso-a-playwright/SKILL.md` |
| Control que no depende del chat (hooks Cursor) | `.cursor/hooks.json`, `scripts/cursor-pre-tests.cjs`, `scripts/cursor-after-edit.cjs` |
| Nota de evaluación MCP/plugin | `docs/evaluacion-playwright-mcp.md` |
| Evidencia | `evidencias/` |

> Nota: los hooks y la rule de Cursor están pensados para abrir **`clase-04/` como carpeta del proyecto** en Cursor CLI (`cd clase-04 && agent`), porque las rutas son relativas a esa carpeta.

## Evidencia (corridas reales del 30/11/2026)
- `evidencias/salida-pago-spec.txt`: `npx playwright test tests/pago.spec.ts` → **3 passed**.
- `evidencias/salida-suite-completa.txt`: `npx playwright test` → **5 passed** (pago + `example.spec.ts` que genera `npm init playwright`).
- `evidencias/reporte-html/` y `evidencias/reporte-html.png`: reporte HTML de Playwright.
- `evidencias/verde-enganoso-sin-clic.txt`: con el clic en «Confirmar compra» comentado, PAGO-01 **falla** (`getByRole('status')` no aparece). La assertion prueba la compra, no solo que la página abrió.
- `evidencias/hook-pre-deny.txt`: simulación del hook `preToolUse`: `test.skip` en `tests/` → `{"permission":"deny", "user_message":"No saltees tests para conseguir verde."}`; un test normal → `allow`.
- Capturas de la UI real: `compra-confirmada-PAGO-01.png`, `error-cvv-12-PAGO-02.png`, `tarjeta-rechazada-PAGO-03.png`.
- Revisión del diff: `grep -rn "toBeTruthy\|test.only\|test.skip\|test.fixme" tests/` no encuentra nada (y `forbidOnly: true` en la config).

## Honestidad sobre el proceso (qué falta / qué hizo quién)
- La guía pide hacerlo **con una CLI de agente** (Claude Code, Codex o Cursor CLI). Este trabajo lo armó un asistente de IA (Grok Bot) en una máquina Linux, con Playwright Test real contra la demo; **no** se usó una sesión interactiva de Cursor/Codex/Claude CLI. Por eso:
  - **PENDIENTE (Paso 2):** abrir la CLI en `clase-04/` y capturar el modo de permisos/approvals que muestra la propia CLI.
  - **PENDIENTE (Paso 3, nivel usuario):** agregar la preferencia "español + A VERIFICAR" en tu config personal de la CLI (fuera de Git).
  - **PENDIENTE (Paso 5):** pedirle al agente en Cursor CLI que agregue `test.skip` y capturar el deny real del hook (la simulación con `printf | node` ya está hecha).
- El anexo `practica-clase4-v6-anexo.md` no estaba disponible en la web de AcademiaQA (404), así que `AGENTS.md`, la skill y los scripts de hooks se escribieron siguiendo lo que describe la guía v7, no copiados del anexo.
- Pregunta para el equipo: la demo confirma la compra con el **carrito vacío** (cobra solo el envío). Ver `casos/pago.md`.
