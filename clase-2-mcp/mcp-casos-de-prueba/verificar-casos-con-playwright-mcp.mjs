#!/usr/bin/env node
// Verifica MM-C2-01, 02 y 03 usando SOLO las tools de Playwright MCP (@playwright/mcp) por stdio:
// browser_navigate, browser_snapshot y browser_select_option. Uso: node verificar-casos-con-playwright-mcp.mjs
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const transport = new StdioClientTransport({ command: 'npx', args: ['-y', '@playwright/mcp@latest', '--headless', '--isolated'] });
const client = new Client({ name: 'verificar-casos-clase2', version: '1.0.0' });
await client.connect(transport);
const info = client.getServerVersion();
console.log(`Conectado a ${info.name} v${info.version} (stdio) · ${new Date().toISOString()}`);
const call = async (name, args = {}) => {
  console.log(`\n> ${name} ${Object.keys(args).length ? JSON.stringify(args) : ''}`);
  const r = await client.callTool({ name, arguments: args });
  return r.content.map((c) => c.text || '').join('\n');
};
const lineas = (t) => t.split('\n');
const mostrar = (t, re, max = 12) => lineas(t).filter((l) => re.test(l)).slice(0, max).forEach((l) => console.log('  ' + l.trim()));

await call('browser_navigate', { url: 'https://minimoda-navy.vercel.app/tienda' });
let snap = await call('browser_snapshot');
mostrar(snap, /^\s*- paragraph.*\d+ productos/);

console.log('\n## MM-C2-02 · Enterito de Algodón Nubes sin stock');
const ls = lineas(snap);
const iEnt = ls.findIndex((l) => /link "Enterito de Algodón Nubes"/.test(l));
const fin = (i) => { const j = ls.findIndex((l, k) => k > i + 1 && /^\s*- link "/.test(l) && !/Enterito|Remera Dino/.test(l)); return j < 0 ? i + 25 : j; };
ls.slice(iEnt, fin(iEnt)).filter((l) => /Enterito|Sin stock|Stock:/.test(l)).slice(0, 4).forEach((l) => console.log('  ' + l.trim()));

console.log('\n## MM-C2-03 · Remera Dino Aventurero (precio y cuotas)');
const iRem = ls.findIndex((l) => /link "Remera Dino Aventurero"/.test(l));
ls.slice(iRem - 1, fin(iRem)).filter((l) => /Remera Dino|\$|menos|cuotas/.test(l)).slice(0, 8).forEach((l) => console.log('  ' + l.trim()));

console.log('\n## MM-C2-01 · filtro Edad = Bebé (0-2)');
const combo = ls.find((l) => /combobox "Edad"/.test(l));
console.log('  ' + combo.trim());
const ref = combo.match(/\[ref=(e\d+)\]/)[1];
await call('browser_select_option', { element: 'Edad', target: ref, values: ['Bebé (0-2)'] });
await call('browser_wait_for', { text: '3 productos' });
snap = await call('browser_snapshot');
mostrar(snap, /^\s*- paragraph.*\d+ productos/);
const nav = new Set(['Saltar al contenido','miniModa','Inicio','Tienda','Créditos','Registro','Checkout','Bandeja','Todo','Bebé','Niña','Niño','Pre-teen','Carrito','Envíos','Cambios y devoluciones','Términos y condiciones','Política de privacidad','hola@minimoda.test']);
console.log('  Productos que quedan:');
lineas(snap).map((l) => l.match(/^\s*- link "([^"]+)" \[ref=e\d+\] \[cursor=pointer\]:$/)).filter(Boolean)
  .map((m) => m[1]).filter((n) => !nav.has(n) && !/^Carrito,/.test(n)).forEach((n) => console.log('  - ' + n));
await client.callTool({ name: 'browser_close', arguments: {} }).catch(() => {});
await client.close();
