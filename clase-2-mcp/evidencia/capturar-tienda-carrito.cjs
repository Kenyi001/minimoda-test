// Captura 01-tienda.png y 02-carrito.png con Playwright (Chromium) en la demo pública de MiniModa.
// Uso: NODE_PATH=<carpeta con node_modules de playwright> node capturar-tienda-carrito.cjs
const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto('https://minimoda-navy.vercel.app/tienda', { waitUntil: 'networkidle' });
  const tarjeta = page.getByRole('article').filter({ hasText: 'Gorrito de Lana Osito' });
  await tarjeta.scrollIntoViewIfNeeded();
  console.log('Tarjeta:', (await tarjeta.innerText()).replace(/\n+/g, ' | '));
  await page.screenshot({ path: '01-tienda.png' });
  await tarjeta.getByRole('button', { name: /Agregar al carrito/ }).click();
  console.log('Badge carrito:', await page.getByRole('link', { name: /Carrito,/ }).getAttribute('aria-label') ?? await page.getByRole('link', { name: /Carrito,/ }).innerText());
  // Navegación dentro de la app (clic en el ícono del carrito), igual que haría un usuario.
  await page.getByRole('link', { name: /Carrito,/ }).click();
  await page.waitForURL('**/carrito');
  await page.getByText('Gorrito de Lana Osito').first().waitFor();
  console.log('Carrito:', (await page.locator('main').innerText()).replace(/\n+/g, ' | '));
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: '02-carrito.png' });
  await browser.close();
})();
