#!/usr/bin/env node
// Cliente MCP mínimo (SDK oficial) que levanta server.mjs por stdio, lista las tools
// y llama a crear_caso_prueba + listar_casos. Sirve como prueba de punta a punta del servidor.
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const transport = new StdioClientTransport({ command: 'node', args: [path.join(aqui, 'server.mjs')] });
const client = new Client({ name: 'cliente-prueba-clase2', version: '1.0.0' });
await client.connect(transport);

const info = client.getServerVersion();
console.log(`Conectado al servidor MCP: ${info.name} v${info.version} (stdio)`);

const { tools } = await client.listTools();
console.log(`\nTools disponibles (${tools.length}):`);
for (const t of tools) {
  const params = Object.keys(t.inputSchema?.properties || {});
  console.log(`  • ${t.name} — ${t.description}`);
  console.log(`      parámetros: ${params.length ? params.join(', ') : '(ninguno)'}`);
}

console.log('\n> crear_caso_prueba');
const r1 = await client.callTool({
  name: 'crear_caso_prueba',
  arguments: {
    titulo: 'Agregar un producto con stock al carrito',
    tipo: 'functional',
    prioridad: 'high',
    precondiciones: 'Carrito vacío (badge del carrito en 0) en https://minimoda-navy.vercel.app/tienda',
    pasos: [
      'Abrir /tienda.',
      'En la tarjeta "Gorrito de Lana Osito" (Bebé (0-2) · $ 5.600 · "Stock: 25") hacer clic en "Agregar al carrito".',
      'Hacer clic en el ícono del carrito del encabezado para ir a /carrito.',
    ],
    resultado_esperado:
      'Aparece el aviso "Listo, lo sumamos al carrito.", el ícono pasa a "Carrito, 1 producto" y /carrito muestra 1 "Gorrito de Lana Osito" a $ 5.600 con Total $ 5.600 (observado con Playwright el 30/11/2026).',
    evidencia: 'evidencia/01-tienda.png, evidencia/02-carrito.png',
    sobrescribir: process.argv.includes('--sobrescribir'),
  },
});
console.log('  ' + r1.content.map((c) => c.text).join('\n  ') + (r1.isError ? '  [isError]' : ''));

console.log('\n> listar_casos');
const r2 = await client.callTool({ name: 'listar_casos', arguments: {} });
console.log('  ' + r2.content.map((c) => c.text).join('\n').replace(/\n/g, '\n  '));

await client.close();
