import { chromium } from 'playwright';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const U='https://minimoda-navy.vercel.app'; const L=(...a)=>console.log(...a);
async function scenario(label,name,n,email='ana.prueba@ejemplo.test',pais='Argentina'){
  const ctx=await b.newContext({viewport:{width:1280,height:900}}); const p=await ctx.newPage();
  await p.goto(U+'/tienda',{waitUntil:'networkidle'});
  await p.getByLabel('Buscar').fill(name); await p.waitForTimeout(600);
  for(let i=0;i<n;i++){ await p.locator('main button:has-text("Agregar al carrito")').first().click(); await p.waitForTimeout(250);}
  await p.locator('a[href="/checkout"]').first().click(); await p.waitForURL('**/checkout'); await p.waitForTimeout(800);
  await p.selectOption('#input-pais',{label:pais}); await p.waitForTimeout(300);
  let t=await p.innerText('main');
  const res=t.slice(t.indexOf('Resumen')).replace(/\n+/g,' | ');
  const costo=(t.match(/Costo de envío: [^\n]*/)||[''])[0];
  await p.fill('#input-nombre','Ana Prueba'); await p.fill('#input-direccion','Calle Falsa 123'); await p.fill('#input-email',email);
  await p.fill('#input-tarjeta','4111111111111111'); await p.fill('#input-vencimiento','12/29'); await p.fill('#input-cvv','123');
  await p.screenshot({path:`mm5/checkout-${label}.png`,fullPage:true});
  await p.click('button[type=submit]'); await p.waitForTimeout(1500);
  t=await p.innerText('main'); const msg=(t.match(/(✅|❌|⚠)[^\n]*/)||['(sin mensaje)'])[0];
  const errs=await p.$$eval('[role=alert],.error,[aria-invalid=true]',es=>es.map(e=>e.textContent.trim()||e.id)).catch(()=>[]);
  await p.screenshot({path:`mm5/checkout-${label}-confirmado.png`,fullPage:true});
  L(`[${label}] ${costo} || ${res} || ${msg} || errs=${JSON.stringify(errs)}`);
  await ctx.close();
}
await scenario('49k','Pollera',4);          // 44.800
await scenario('61k','Pantalón Cargo',4);   // 61.600
await scenario('84k','Jean Slim',4);        // 84.000
await scenario('email-con','Jean Slim',1,'ana@gmail.con');
await scenario('bolivia','Jean Slim',1,'ana.prueba@ejemplo.test','Bolivia');
await b.close();
