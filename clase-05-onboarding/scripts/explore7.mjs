import { chromium } from 'playwright';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const U='https://minimoda-navy.vercel.app'; const L=(...a)=>console.log(...a);
const ctx=await b.newContext({viewport:{width:1280,height:900}}); const p=await ctx.newPage();
await p.goto(U+'/registro',{waitUntil:'networkidle'});
L(await p.$$eval('form >> nth=0',()=>1).catch(()=>0));
L(await p.$$eval('input,select',es=>es.map(e=>`${e.id}|${e.name}|${e.type}|min=${e.min}|max=${e.max}|minlength=${e.minLength}|lbl=${e.labels?.[0]?.textContent?.trim()}`)));
async function reg(label,pw,edad){
  await p.goto(U+'/registro',{waitUntil:'networkidle'});
  const f=p.locator('form').first();
  await f.getByLabel('Nombre').fill('Ana Prueba'); await f.getByLabel('Email').fill(`ana.${label}@ejemplo.test`);
  await f.getByLabel('Contraseña',{exact:true}).fill(pw); await f.getByLabel('Confirmar contraseña').fill(pw);
  await f.getByLabel('Edad').fill(String(edad)); await f.getByLabel('País').selectOption({label:'Bolivia'});
  await f.getByLabel(/Acepto/).check();
  await f.locator('button[type=submit], button:has-text("Crear cuenta")').first().click(); await p.waitForTimeout(1200);
  const t=await f.innerText(); const out=await p.innerText('main');
  const m=(out.match(/(✅|❌|⚠)[^\n]*/g)||[]).join(' / ');
  const errs=t.split('\n').filter(x=>/debe|mínimo|inválid|obligatori|entre|error|cread|Bienvenid/i.test(x));
  L(`[${label}] pw=${pw.length} edad=${edad} -> ${m} || ${JSON.stringify(errs)}`);
  await p.screenshot({path:`mm5/registro-${label}.png`,fullPage:true});
}
await reg('pw7-edad30','Abcdef1',30);
await reg('pw8-edad30','Abcdefg1',30);
await reg('pw8-edad12','Abcdefg1',12);
await reg('pw8-edad13','Abcdefg1',13);
await reg('pw8-edad17','Abcdefg1',17);
await reg('pw6-edad18','Abcde1',18);
await b.close();
