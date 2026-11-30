#!/usr/bin/env node
// Servidor MCP "casos-de-prueba" (Clase 2 · TestingAI).
// Expone 2 tools por stdio:
//   - crear_caso_prueba: guarda un caso de prueba como .md en la carpeta casos/
//   - listar_casos: lista los .md que hay en casos/
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { mkdir, readdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = path.dirname(fileURLToPath(import.meta.url));
// Por defecto escribe en clase-2-mcp/casos (carpeta hermana). Se puede cambiar con CASOS_DIR.
const CASOS_DIR = path.resolve(process.env.CASOS_DIR || path.join(aqui, '..', 'casos'));

// "Agregar un producto con stock al carrito" -> "agregar-un-producto-con-stock-al-carrito"
function slug(texto) {
  return texto
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

const server = new McpServer({ name: 'casos-de-prueba', version: '1.0.0' });

server.registerTool(
  'crear_caso_prueba',
  {
    title: 'Crear caso de prueba',
    description: 'Crea un caso de prueba en Markdown dentro de casos/. El nombre del archivo sale del título.',
    inputSchema: {
      titulo: z.string().min(3).describe('Título del caso, p. ej. "Agregar un producto con stock al carrito"'),
      tipo: z.enum(['functional', 'negative', 'boundary', 'usability']).default('functional'),
      prioridad: z.enum(['high', 'medium', 'low']).default('medium'),
      precondiciones: z.string().describe('Estado inicial necesario'),
      pasos: z.array(z.string()).min(1).describe('Pasos numerados, uno por elemento'),
      resultado_esperado: z.string().describe('Lo que se tiene que ver; si no se observó, escribir A VERIFICAR'),
      evidencia: z.string().optional().describe('Ruta a captura u otra evidencia'),
      sobrescribir: z.boolean().default(false),
    },
  },
  async ({ titulo, tipo, prioridad, precondiciones, pasos, resultado_esperado, evidencia, sobrescribir }) => {
    await mkdir(CASOS_DIR, { recursive: true });
    const archivo = `${slug(titulo)}.md`;
    const ruta = path.join(CASOS_DIR, archivo);
    const existe = await access(ruta).then(() => true, () => false);
    if (existe && !sobrescribir) {
      return { isError: true, content: [{ type: 'text', text: `Ya existe casos/${archivo}. Pasá sobrescribir=true si querés reemplazarlo.` }] };
    }
    const md = [
      `# ${titulo}`,
      `- Tipo: ${tipo} · Prioridad: ${prioridad}`,
      `- Precondiciones: ${precondiciones}`,
      '- Pasos:',
      ...pasos.map((p, i) => `  ${i + 1}. ${p}`),
      `- Resultado esperado: ${resultado_esperado}`,
      ...(evidencia ? [`- Evidencia: ${evidencia}`] : []),
      `- Creado por: MCP casos-de-prueba (tool crear_caso_prueba)`,
      '',
    ].join('\n');
    await writeFile(ruta, md, 'utf8');
    return { content: [{ type: 'text', text: `Caso guardado en casos/${archivo}` }] };
  },
);

server.registerTool(
  'listar_casos',
  {
    title: 'Listar casos de prueba',
    description: 'Lista los archivos .md de la carpeta casos/.',
    inputSchema: {},
  },
  async () => {
    await mkdir(CASOS_DIR, { recursive: true });
    const archivos = (await readdir(CASOS_DIR)).filter((f) => f.endsWith('.md')).sort();
    const texto = archivos.length ? archivos.map((f) => `- casos/${f}`).join('\n') : '(no hay casos todavía)';
    return { content: [{ type: 'text', text: `${archivos.length} caso(s):\n${texto}` }] };
  },
);

await server.connect(new StdioServerTransport());
