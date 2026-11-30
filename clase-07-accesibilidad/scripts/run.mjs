import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'fs';
const B='https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/';
const V={v1:B, v2:B+'index-v2.html'};
const out='out'; const R={};
const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
// axe
for(const [n,u] of Object.entries(V)){
  for(const w of [1280,375]){
  const p=await (await browser.newContext({viewport:{width:w,height:800}})).newPage(); await p.goto(u,{waitUntil:'networkidle'});
  const r=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']).analyze();
  R[`axe_${n}_${w}`]=r.violations.map(v=>({id:v.id,impact:v.impact,tags:v.tags.filter(t=>t.startsWith('wcag')),help:v.help,nodes:v.nodes.map(x=>x.html.slice(0,120))}));
  fs.writeFileSync(`${out}/axe-${n}-${w}.json`,JSON.stringify(r.violations,null,1));
  await p.close();}
}
// keyboard walk v1 1280
{
 const p=await (await browser.newContext({viewport:{width:1280,height:800}})).newPage(); await p.goto(V.v1,{waitUntil:'networkidle'});
 const steps=[];
 const info=async()=>p.evaluate(()=>{const e=document.activeElement; if(!e||e===document.body) return {tag:'BODY'};
   const cs=getComputedStyle(e); const r=e.getBoundingClientRect();
   const cx=r.left+r.width/2, cy=r.top+r.height/2; const top=document.elementFromPoint(Math.max(0,Math.min(cx,innerWidth-1)),Math.max(0,Math.min(cy,innerHeight-1)));
   const covered = top && !e.contains(top) && top!==e ? (top.closest('#cookies')?'cookies':top.closest('#guia')?'modal':top.tagName+'.'+top.className) : null;
   return {tag:e.tagName,id:e.id,cls:e.className,text:(e.innerText||e.placeholder||e.getAttribute('aria-label')||'').slice(0,30),outline:cs.outlineStyle+' '+cs.outlineWidth,boxShadow:cs.boxShadow,inViewport:r.top>=0&&r.bottom<=innerHeight,coveredBy:covered,rect:[Math.round(r.top),Math.round(r.bottom)]}});
 for(let i=0;i<25;i++){ await p.keyboard.press('Tab'); const s=await info(); steps.push({i:i+1,key:'Tab',...s}); if(s.id==='email'){await p.screenshot({path:`${out}/teclado-email-tapado.png`});} if(s.id==='aceptar-cookies') break; }
 R.tabOrder=steps;
 // Comprar ahora reachable?
 R.comprarFocusable=await p.evaluate(()=>{const d=[...document.querySelectorAll('.btn-secundario')][0];return {tabIndex:d.tabIndex, tag:d.tagName, role:d.getAttribute('role')}});
 // modal
 await p.focus('#abrir-guia'); await p.keyboard.press('Enter');
 const m={opened:await p.isVisible('#guia'), focusAfterOpen:(await info())};
 await p.screenshot({path:`${out}/modal-abierto.png`});
 await p.keyboard.press('Tab'); m.afterTab1=await info();
 await p.keyboard.press('Tab'); m.afterTab2=await info();
 await p.focus('#abrir-guia'); await p.keyboard.press('Escape'); m.visibleAfterEsc=await p.isVisible('#guia');
 // can close with keyboard via X? tab until cerrar
 let reached=false; for(let i=0;i<30;i++){await p.keyboard.press('Tab'); const s=await info(); if(s.id==='cerrar-guia'){reached=i+1;break;}}
 m.tabsToReachClose=reached; await p.screenshot({path:`${out}/modal-foco-cerrar.png`});
 if(reached){await p.keyboard.press('Enter'); m.closedWithEnterOnX=!(await p.isVisible('#guia')); m.focusAfterClose=await info();}
 R.modal=m;
 // Espacio en Comprar ahora / enter
 await p.close();
}
// AX tree (substitute for screen reader)
for(const [n,u] of Object.entries(V)){
 const p=await (await browser.newContext({viewport:{width:1280,height:800}})).newPage(); await p.goto(u,{waitUntil:'networkidle'});
 fs.writeFileSync(`${out}/arbol-accesibilidad-${n}.yaml`, await p.locator('body').ariaSnapshot());
 await p.close();
}
// responsive
for(const [n,u] of Object.entries(V)){
 for(const [lab,w,h,dsf] of [['375',375,812,1],['768',768,1024,1],['1280',1280,800,1],['zoom200',640,400,2]]){
  const p=await (await browser.newContext({viewport:{width:w,height:h},deviceScaleFactor:dsf})).newPage(); await p.goto(u,{waitUntil:'networkidle'});
  const m=await p.evaluate(()=>{const q=s=>document.querySelector(s); const bb=e=>{const r=e.getBoundingClientRect();return {l:Math.round(r.left),t:Math.round(r.top+scrollY),r:Math.round(r.right),b:Math.round(r.bottom+scrollY),w:Math.round(r.width),h:Math.round(r.height),display:getComputedStyle(e).display}};
   const ov=(a,b)=>{a=a.getBoundingClientRect();b=b.getBoundingClientRect();return !(a.right<=b.left||b.right<=a.left||a.bottom<=b.top||b.bottom<=a.top)};
   const promo=q('.promo'); const tabla=q('.tabla-talles');
   return {docScrollW:document.documentElement.scrollWidth, vw:innerWidth, hScroll:document.documentElement.scrollWidth>innerWidth,
     promoClipped:promo.scrollHeight>promo.clientHeight, promoSH:promo.scrollHeight, promoCH:promo.clientHeight,
     tabla:bb(tabla), agregar:bb(q('#agregar')), comprar:bb(q('.btn-secundario')), acciones:bb(q('.acciones')), h1:bb(q('h1')), precios:bb(q('.precios')),
     accionesOverlapH1:ov(q('.acciones'),q('h1')), accionesOverlapPrecios:ov(q('.acciones'),q('.precios')), accionesOverlapStock:ov(q('.acciones'),q('.stock')),
     banner: q('.envio-gratis')?bb(q('.envio-gratis')):null, cookies:bb(q('#cookies'))}});
  R[`resp_${n}_${lab}`]=m;
  await p.screenshot({path:`${out}/${n}-${lab}.png`,fullPage:true});
  await p.screenshot({path:`${out}/${n}-${lab}-pantalla.png`});
  await p.close();
 }
}
fs.writeFileSync(`${out}/resultados-playwright.json`,JSON.stringify(R,null,1));
await browser.close();
console.log(JSON.stringify(R,null,0));
