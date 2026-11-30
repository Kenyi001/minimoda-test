import { chromium } from 'playwright';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:1280,height:900}}); const p=await ctx.newPage();
const U='https://minimoda-navy.vercel.app'; const L=(...a)=>console.log(...a);
// 1 empty cart confirm
await p.goto(U+'/checkout',{waitUntil:'networkidle'});
const bypass=await p.locator('text=Tarjetas de prueba').first(); await bypass.click().catch(()=>{}); await p.waitForTimeout(500);
L('BYPASS block:', (await p.locator('text=Tarjetas de prueba').first().locator('xpath=..').innerText()).slice(0,600));
await p.fill('#input-nombre','Ana Prueba'); await p.fill('#input-direccion','Calle Falsa 123'); await p.fill('#input-email','ana.prueba@ejemplo.test');
await p.fill('#input-tarjeta','4111111111111111'); await p.fill('#input-vencimiento','12/29'); await p.fill('#input-cvv','123');
await p.click('button[type=submit]'); await p.waitForTimeout(1500);
L('EMPTY CART after confirm url=',p.url()); L((await p.innerText('main')).slice(0,1500));
await p.screenshot({path:'mm5/checkout-carrito-vacio.png',fullPage:true});
await b.close();
