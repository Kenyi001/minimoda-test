#!/usr/bin/env node
// Hook afterFileEdit de Cursor: si se editó un spec de clase-04/tests, corre la suite de pago.
const { spawnSync } = require('node:child_process');
const path = require('node:path');
let raw = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (c) => (raw += c));
process.stdin.on('end', () => {
  let input = {};
  try { input = JSON.parse(raw || '{}'); } catch {}
  const ruta = String(input.file_path || '');
  if (!/tests[\\/].*\.spec\.ts$/.test(ruta)) return;
  const cwd = path.join(__dirname, '..');
  const r = spawnSync('npx', ['playwright', 'test', 'tests/pago.spec.ts', '--reporter=line'], { cwd, encoding: 'utf8' });
  process.stderr.write(r.stdout + r.stderr);
});
