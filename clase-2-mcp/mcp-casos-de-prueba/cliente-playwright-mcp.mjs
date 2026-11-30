#!/usr/bin/env node
// Prueba de un MCP que ya existe: Playwright MCP (@playwright/mcp, de Microsoft), por stdio,
// con el mismo SDK de cliente. Abre /tienda en modo headless y pide el snapshot de accesibilidad.
// Uso: node cliente-playwright-mcp.mjs   (descarga @playwright/mcp con npx la primera vez)
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const transport = new StdioClientTransport({ command: 'npx', args: ['-y', '@playwright/mcp@latest', '--headless', '--isolated'] });
const client = new Client({ name: 'cliente-prueba-clase2', version: '1.0.0' });
await client.connect(transport);
const info = client.getServerVersion();
console.log(`Conectado al servidor MCP: ${info.name} v${info.version} (stdio)`);
const { tools } = await client.listTools();
console.log(`Tools disponibles (${tools.length}): ${tools.map(t => t.name).join(', ')}`);

console.log('\n> browser_navigate https://minimoda-navy.vercel.app/tienda');
const nav = await client.callTool({ name: 'browser_navigate', arguments: { url: 'https://minimoda-navy.vercel.app/tienda' } });
const texto = nav.content.map(c => c.text || '').join('\n');
const lineas = texto.split('\n');
console.log(lineas.filter(l => /Page URL|Page Title/.test(l)).join('\n'));
console.log('\n> browser_snapshot');
const snap = await client.callTool({ name: 'browser_snapshot', arguments: {} });
const sl = snap.content.map(c => c.text || '').join('\n').split('\n');
console.log(`Snapshot: ${sl.length} líneas. Extracto (contador, Gorrito y botones sin stock):`);
for (const l of sl.filter(l => /\d+ productos|Gorrito de Lana Osito|Sin stock|Stock: 25/.test(l)).slice(0, 10)) console.log(l.trim());
await client.callTool({ name: 'browser_close', arguments: {} }).catch(() => {});
await client.close();
