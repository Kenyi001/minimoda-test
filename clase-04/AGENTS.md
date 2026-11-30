# AGENTS.md · clase-04 (raíz del proyecto de la práctica)

Reglas para cualquier agente (Cursor, Codex, Claude Code) que trabaje en esta carpeta.

## Alcance
- Trabajá **solo** dentro de este repo (`Kenyi001/minimoda-test`, carpeta `clase-04/`).
- La única aplicación bajo prueba es la demo pública de MiniModa: `https://minimoda-navy.vercel.app/` (checkout: `/checkout`).
- No abras PRs ni issues contra `Simonethg/minimoda-test`. El PR va de `practica/clase4-checkout` a `main` de este repo.

## Datos y secretos
- Solo datos sintéticos (p. ej. `Ana Prueba`, `ana.prueba@example.com`) y las tarjetas de prueba que publica la demo.
- Nunca tarjetas reales, tokens, contraseñas ni cuentas de producción. No subas `.env`.

## Tests
- No uses `test.skip`, `test.fixme` ni `test.only`, y no borres tests ni assertions para conseguir verde.
- Nada de assertions que siempre pasan (`expect(page).toBeTruthy()`).
- Después de editar cualquier archivo de `tests/`, corré `npx playwright test` y mostrá el resultado real.
- Si un locator o un texto de la UI no lo viste en la demo, marcalo **A VERIFICAR**; no lo inventes.

## Comandos
- Pedí confirmación antes de comandos destructivos (`rm`, `git push --force`, sobrescribir configs).
- No instales paquetes que no sean `@playwright/test` sin revisar fuente y necesidad.

## Idioma
- Respondé en español.
