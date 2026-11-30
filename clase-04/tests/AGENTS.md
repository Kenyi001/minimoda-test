# tests/AGENTS.md · reglas solo para specs de Playwright

- Locators accesibles: `getByRole`, `getByLabel`, `getByText`. Evitá CSS/XPath frágiles y `data-testid` salvo que no haya otra opción.
- Prohibido `page.waitForTimeout`: usá las esperas automáticas de `expect(...)`.
- El **ID del caso** va en el nombre del test (`PAGO-01 · ...`), igual que en `casos/pago.md`.
- Cada test termina con **assertions del resultado de UI** (mensaje `role="status"`, error de campo, etc.). Una URL sola no alcanza.
- Prohibido `toBeTruthy()` sobre `page`/locators, `test.only`, `test.skip`, `test.fixme`.
- Demo permitida: `https://minimoda-navy.vercel.app/` (está como `baseURL` en `playwright.config.ts`; usá rutas relativas como `/checkout`).
- Datos sintéticos únicamente. Copy que no esté confirmado en la UI → **A VERIFICAR**.
