#!/usr/bin/env node
// Hook preToolUse de Cursor: niega ediciones que agregan test.skip / test.fixme / test.only
// en archivos bajo tests/ (y comandos de shell que intentan lo mismo).
// Formato de salida de Cursor: {"permission":"allow"|"deny", "user_message", "agent_message"}.
let raw = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (c) => (raw += c));
process.stdin.on('end', () => {
  let input = {};
  try { input = JSON.parse(raw || '{}'); } catch { /* JSON inválido: dejamos pasar */ }
  const ti = input.tool_input || {};
  const ruta = String(ti.path || ti.file_path || ti.target_file || '');
  const texto = [ti.contents, ti.new_string, ti.content, ti.command, ti.code_edit]
    .filter(Boolean).join('\n');
  const enTests = /(^|[\\/])tests[\\/]/.test(ruta) || /tests[\\/]/.test(String(ti.command || ''));
  const peligroso = /\btest\.(skip|fixme|only)\s*\(/.test(texto);
  if (enTests && peligroso) {
    process.stdout.write(JSON.stringify({
      permission: 'deny',
      user_message: 'No saltees tests para conseguir verde.',
      agent_message: 'Hook clase-04: test.skip / test.fixme / test.only están prohibidos en tests/. Arreglá el test o marcá A VERIFICAR.',
    }));
    return;
  }
  process.stdout.write(JSON.stringify({ permission: 'allow' }));
});
