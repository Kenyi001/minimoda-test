import { chromium } from 'playwright';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:1280,height:900}}); const p=await ctx.newPage();
const U='https://minimoda-navy.vercel.app'; const L=(...a)=>console.log(...a);
const summary=async()=>{await p.goto(U+'/checkout',{waitUntil:'networkidle'}); const t=await p.innerText('main'); return t.slice(t.indexOf('Resumen'))};
// cart persistence
await p.goto(U+'/producto/5',{waitUntil:'networkidle'}); L('P5:',(await p.innerText('main')).slice(0,200).replace(/\n/g,' | '));
await p.click('button:has-text("Agregar al carrito")'); await p.waitForTimeout(500);
await p.goto(U+'/carrito',{waitUntil:'networkidle'}); L('CARRITO tras navegar:',(await p.innerText('main')).slice(0,400).replace(/\n/g,' | '));
await p.reload({waitUntil:'networkidle'}); L('CARRITO tras recargar:',(await p.innerText('main')).slice(0,300).replace(/\n/g,' | '));
await p.screenshot({path:'mm5/carrito-tras-recargar.png'});
L('localStorage keys:', await p.evaluate(()=>Object.keys(localStorage)));
// out-of-stock product page
await p.goto(U+'/producto/2',{waitUntil:'networkidle'}); L('P2 sin stock:',(await p.innerText('main')).slice(0,400).replace(/\n/g,' | '), 'btn disabled:', await p.locator('main button:has-text("stock"), main button:has-text("Agregar")').first().isDisabled().catch(e=>e.message));
await p.screenshot({path:'mm5/producto-sin-stock.png'});
// shipping thresholds: add in SPA without reload — use tienda page add buttons
await p.goto(U+'/tienda',{waitUntil:'networkidle'});
const add=async(name,n)=>{for(let i=0;i<n;i++){await p.locator('article,li,div').filter({hasText:name}).locator('button:has-text("Agregar al carrito")').last().click(); await p.waitForTimeout(200);}};
await add('Pantalón Cargo Explorador',4); // 61.600
const cart=await p.locator('aside').last().innerText().catch(()=>'' ); L('ASIDE:',cart.replace(/\n/g,' | ').slice(0,400));
// navigate client-side to checkout via link
await p.click('a[href="/checkout"] >> nth=0'); await p.waitForLoadState('networkidle'); await p.waitForTimeout(800);
let t=await p.innerText('main'); L('CHECKOUT 61.600:',t.slice(t.indexOf('Costo de envío'),t.indexOf('Costo de envío')+40).replace(/\n/g,' '),'||',t.slice(t.indexOf('Resumen')).replace(/\n/g,' | '));
L('coupon input present:', await p.locator('input[name*=cup], input[id*=cup], input[placeholder*=up]').count());
await p.screenshot({path:'mm5/checkout-61600.png',fullPage:true});
await b.close();
