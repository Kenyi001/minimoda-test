import { test, expect, type Page } from '@playwright/test';

// Casos: ver casos/pago.md (copy confirmado en la UI de la demo el 30/11/2026).
// Solo datos sintéticos y tarjetas de prueba publicadas por la propia demo.
const comprador = {
  nombre: 'Ana Prueba',
  direccion: 'Calle Falsa 123',
  email: 'ana.prueba@example.com',
  pais: 'Bolivia',
};

async function completarCheckout(page: Page, tarjeta: string, cvv: string) {
  await page.goto('/checkout');
  await page.getByLabel('Nombre').fill(comprador.nombre);
  await page.getByLabel('Dirección').fill(comprador.direccion);
  await page.getByLabel('Email').fill(comprador.email);
  await page.getByLabel('País de envío').selectOption(comprador.pais);
  await page.getByLabel('Número de tarjeta').fill(tarjeta);
  await page.getByLabel('Vencimiento (MM/AA)').fill('12/30');
  await page.getByLabel('CVV').fill(cvv);
}

test('PAGO-01 · compra con datos sintéticos válidos muestra la confirmación con número de orden', async ({ page }) => {
  await completarCheckout(page, '4111111111111111', '123');
  await page.getByRole('button', { name: 'Confirmar compra' }).click();

  const confirmacion = page.getByRole('status');
  await expect(confirmacion).toContainText('Compra confirmada');
  await expect(confirmacion).toContainText(/Orden MM-\d+/);
  await expect(confirmacion).toContainText(`Envío a ${comprador.pais}`);
});

test('PAGO-02 · CVV de 2 dígitos muestra error de formato y no confirma la compra', async ({ page }) => {
  await completarCheckout(page, '4111111111111111', '12');
  await page.getByRole('button', { name: 'Confirmar compra' }).click();

  await expect(page.getByText('El CVV debe tener 3 o 4 dígitos.')).toBeVisible();
  await expect(page.getByLabel('CVV')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByRole('status')).toHaveCount(0);
  await expect(page).toHaveURL(/\/checkout$/);
});

test('PAGO-03 · tarjeta de prueba rechazada (4000000000000002) muestra «Tarjeta rechazada» y no confirma', async ({ page }) => {
  await completarCheckout(page, '4000000000000002', '123');
  await page.getByRole('button', { name: 'Confirmar compra' }).click();

  await expect(page.getByText('Tarjeta rechazada', { exact: true })).toBeVisible();
  await expect(page.getByRole('status')).toHaveCount(0);
});
