import { chromium } from 'playwright'; import fs from 'fs';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const c=await b.newContext({viewport:{width:1280,height:800}}); const p=await c.newPage();
await p.goto('https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/',{waitUntil:'networkidle'});
await p.click('#aceptar-cookies'); await p.fill('#email','correo-malo'); await p.click('text=Suscribirme');
const r=await p.evaluate(()=>{const i=document.getElementById('email');return {cls:i.className,ariaInvalid:i.getAttribute('aria-invalid'),describedby:i.getAttribute('aria-describedby'),msgs:[...document.querySelectorAll('.newsletter *')].map(e=>e.tagName+':'+(e.innerText||'')).join(' | ')}});
await p.locator('.newsletter').screenshot({path:'out/email-invalido.png'});
await p.click('#agregar'); const a=await p.evaluate(()=>{const e=document.getElementById('aviso');return {role:e.getAttribute('role'),live:e.getAttribute('aria-live'),visible:getComputedStyle(e).display}});
const c2=await b.newContext({viewport:{width:375,height:812}}); const p2=await c2.newPage();
await p2.goto('https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/index-v2.html',{waitUntil:'networkidle'});
fs.writeFileSync('out/arbol-accesibilidad-v2-375.yaml',await p2.locator('body').ariaSnapshot());
console.log(JSON.stringify({r,a}));
// zoom 200 cookies share of screen
await b.close();
