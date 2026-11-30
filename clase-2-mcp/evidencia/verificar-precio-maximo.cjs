// Verifica MM-C2-04 (filtro «Precio máx.» en valor límite) en la demo pública. Solo lectura.
const { chromium } = require('@playwright/test');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  await p.goto('https://minimoda-navy.vercel.app/tienda', { waitUntil: 'networkidle' });
  const slider = p.getByRole('slider').first();
  console.log('Slider:', JSON.stringify(await slider.evaluate(e => ({ label: e.labels?.[0]?.innerText, min: e.min, max: e.max, step: e.step, value: e.value }))));
  const campera = p.getByRole('article').filter({ hasText: 'Campera Rompeviento' });
  console.log('Tarjeta:', (await campera.innerText()).replace(/\n+/g, ' | '));
  for (const v of ['30000', '24500', '24000']) {
    await slider.evaluate((e, v) => { const s = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; s.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, v);
    await p.waitForTimeout(400);
    const cont = await p.getByText(/^\d+ productos?$/).innerText();
    const real = await slider.evaluate(e => e.value);
    console.log(`Precio máx. ${real}: contador «${cont}» · Campera Rompeviento ($ 24.500 final, $ 30.600 original) visible: ${await campera.count() > 0}`);
    if (v === '24500') await p.screenshot({ path: __dirname + '/04-precio-maximo-24500.png' });
  }
  await b.close();
})();
