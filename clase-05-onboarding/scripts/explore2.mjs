import { chromium } from 'playwright';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();
const U='https://minimoda-navy.vercel.app';
await p.goto(U,{waitUntil:'networkidle'});
console.log('FOOTER AYUDA:', await p.$$eval('footer a, footer button',as=>as.map(a=>a.tagName+' '+a.textContent.trim()+' -> '+(a.getAttribute('href')||''))).catch(e=>e.message));
for(const path of ['/ayuda','/tienda','/producto/1','/legal/envios','/legal/cambios','/creditos','/registro','/checkout','/bandeja','/carrito']){
  const r=await p.goto(U+path,{waitUntil:'networkidle'});
  const t=await p.innerText('main').catch(async()=>await p.innerText('body'));
  console.log(`\n######## ${path} status=${r.status()}\n`+t.slice(0,2500));
  await p.screenshot({path:`mm5/${path.replace(/\//g,'_')||'home'}.png`,fullPage:true});
}
await b.close();
