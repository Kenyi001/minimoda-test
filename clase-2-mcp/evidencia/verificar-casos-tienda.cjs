// Verifica con Playwright lo observable de MM-C2-01, 02 y 03 en la demo pública (solo lectura de la tienda).
const { chromium } = require('@playwright/test');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('https://minimoda-navy.vercel.app/tienda', { waitUntil: 'networkidle' });
  const contador = () => p.getByText(/^\d+ productos?$/).innerText();
  console.log('Inicial:', await contador());
  // MM-C2-01: filtro de edad
  await p.getByRole('combobox', { name: 'Edad', exact: true }).selectOption({ label: 'Bebé (0-2)' });
  await p.waitForFunction(() => /^3 productos?$/.test([...document.querySelectorAll('*')].map(e => e.childElementCount === 0 ? e.textContent.trim() : '').find(t => /^\d+ productos?$/.test(t)) || ''), null, { timeout: 5000 }).catch(() => {});
  console.log('MM-C2-01 contador con Bebé (0-2):', await contador());
  console.log('MM-C2-01 nombres:', (await p.getByRole('article').locator('h2, h3').allInnerTexts()).join(' / '));
  await p.getByRole('button', { name: 'Limpiar filtros' }).click();
  // MM-C2-02: sin stock
  const enterito = p.getByRole('article').filter({ hasText: 'Enterito de Algodón Nubes' });
  console.log('MM-C2-02 tarjeta:', (await enterito.innerText()).replace(/\n+/g, ' | '));
  const btn = enterito.getByRole('button');
  console.log('MM-C2-02 botón:', await btn.innerText(), '· deshabilitado:', await btn.isDisabled());
  // MM-C2-03: precio con descuento
  const remera = p.getByRole('article').filter({ hasText: 'Remera Dino Aventurero' });
  console.log('MM-C2-03 tarjeta:', (await remera.innerText()).replace(/\n+/g, ' | '));
  await b.close();
})();
