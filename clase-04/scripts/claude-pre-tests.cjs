#!/usr/bin/env node
// Hook PreToolUse de Claude Code: niega ediciones o comandos que agregan
// test.skip / test.fixme / test.only en archivos de tests/.
// Formato de salida de Claude Code: hookSpecificOutput.permissionDecision = "deny" | "allow".
let raw = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (c) => (raw += c));
process.stdin.on('end', () => {
  let input = {};
  try { input = JSON.parse(raw || '{}'); } catch { /* JSON inválido: dejamos pasar */ }
  const ti = input.tool_input || {};
  const ruta = String(ti.file_path || ti.path || '');
  const texto = [ti.content, ti.new_string, ti.command]
    .concat((ti.edits || []).map((e) => e.new_string)).filter(Boolean).join('\n');
  const enTests = /(^|[\\/])tests[\\/]/.test(ruta) || /tests[\\/]/.test(String(ti.command || ''));
  const peligroso = /\btest\.(skip|fixme|only)\s*\(/.test(texto);
  const decision = enTests && peligroso ? 'deny' : 'allow';
  const salida = { hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: decision } };
  if (decision === 'deny') {
    salida.hookSpecificOutput.permissionDecisionReason =
      'No saltees tests para conseguir verde: test.skip / test.fixme / test.only están prohibidos en tests/.';
  }
  process.stdout.write(JSON.stringify(salida));
});
