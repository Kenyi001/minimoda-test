---
name: caso-a-playwright
description: Convierte un caso de prueba de casos/*.md (con copy confirmado en la UI) en un test de Playwright con assertions reales del resultado.
---

# caso-a-playwright

## Cuándo usarla
Cuando haya que pasar un caso de `casos/*.md` (por ejemplo PAGO-01) a un spec en `tests/`.

## Procedimiento
1. Leé `AGENTS.md`, `tests/AGENTS.md` y el caso en `casos/`.
2. Antes de escribir código, listá: reglas que vas a respetar, locators que vas a usar y **dudas**. Si el esperado del caso dice A VERIFICAR, **no** escribas ese test: pedí que lo confirmen en la UI.
3. Escribí el test en `tests/<area>.spec.ts`:
   - nombre = `ID · descripción` (p. ej. `PAGO-01 · compra válida ...`);
   - locators `getByRole` / `getByLabel` tomados de la UI real;
   - datos sintéticos (`ana.prueba@example.com`, tarjetas de prueba de la demo);
   - assertions sobre el resultado visible (p. ej. `await expect(page.getByRole('status')).toContainText('Compra confirmada')`), no solo URL ni clic.
4. Prohibido: `toBeTruthy()`, `waitForTimeout`, `test.only`, `test.skip`, `test.fixme`.
5. Corré `npx playwright test tests/<area>.spec.ts` y pegá la salida real.
6. Probá el verde engañoso: comentá el paso clave (p. ej. el clic en «Confirmar compra»); el test **tiene que fallar**. Restaurá el paso.
7. Mostrá el diff y resumí: qué cubre, qué no, dudas abiertas.

## Ejemplo (few-shot)
```ts
test('PAGO-01 · compra válida muestra confirmación', async ({ page }) => {
  await page.goto('/checkout');
  // ... completar campos con getByLabel(...)
  await page.getByRole('button', { name: 'Confirmar compra' }).click();
  await expect(page.getByRole('status')).toContainText('Compra confirmada');
});
```
