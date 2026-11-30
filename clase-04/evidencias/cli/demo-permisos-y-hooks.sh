#!/usr/bin/env bash
# Clase 4 · permisos y hooks, corrido en la máquina Linux del asistente (sin sesión de Codex ni de Claude).
set -u
cd "$(dirname "$0")/../.."
export CODEX_HOME=/workspace/cli-demo/codex
run() { local d=""; for a in "$@"; do case "$a" in *[[:space:]\>\&]*) d+=" '$a'";; *) d+=" $a";; esac; done; echo "\$${d}"; "$@" 2>&1 | grep -v -e 'could not create PATH aliases' -e 'codex_api::endpoint' -e 'Reconnecting' -e 'Falling back' | uniq; echo "(código de salida: ${PIPESTATUS[0]})"; echo; }
echo "# Máquina Linux del asistente · $(date '+%Y-%m-%d %H:%M %Z') · carpeta clase-04/"; echo
echo "## 1. Modos de permisos de Codex CLI aplicados por su sandbox (codex sandbox)"; echo
run codex --version
run codex sandbox -c 'sandbox_mode="read-only"' -- sh -c 'echo prueba > tmp-permisos.txt'
run codex sandbox -c 'sandbox_mode="workspace-write"' -- sh -c 'echo prueba > tmp-permisos.txt && echo "escrito-ok dentro del proyecto"'
run codex sandbox -c 'sandbox_mode="workspace-write"' -- sh -c 'echo prueba > /etc/minimoda-prueba.txt'
rm -f tmp-permisos.txt
echo "## 2. Hook PreToolUse de Cursor (.cursor/hooks.json → scripts/cursor-pre-tests.cjs)"; echo
P1='{"tool_name":"Write","tool_input":{"path":"tests/pago.spec.ts","contents":"test.skip(\"PAGO-01\", async () => {})"}}'
P2='{"tool_name":"Write","tool_input":{"path":"tests/pago.spec.ts","contents":"test(\"PAGO-01\", async () => {})"}}'
echo "\$ echo '$P1' | node scripts/cursor-pre-tests.cjs"; echo "$P1" | node scripts/cursor-pre-tests.cjs; echo; echo
echo "\$ echo '$P2' | node scripts/cursor-pre-tests.cjs"; echo "$P2" | node scripts/cursor-pre-tests.cjs; echo; echo
echo "## 3. Hook PreToolUse de Claude Code (.claude/settings.json → scripts/claude-pre-tests.cjs)"; echo
C1='{"hook_event_name":"PreToolUse","tool_name":"Edit","tool_input":{"file_path":"tests/pago.spec.ts","old_string":"test(\"PAGO-01","new_string":"test.skip(\"PAGO-01"}}'
C2='{"hook_event_name":"PreToolUse","tool_name":"Bash","tool_input":{"command":"npx playwright test tests/pago.spec.ts"}}'
echo "\$ echo '$C1' | node scripts/claude-pre-tests.cjs"; echo "$C1" | node scripts/claude-pre-tests.cjs; echo; echo
echo "\$ echo '$C2' | node scripts/claude-pre-tests.cjs"; echo "$C2" | node scripts/claude-pre-tests.cjs; echo; echo
echo "## 4. Por qué no hay deny «en vivo» del agente: las CLI piden sesión iniciada"; echo
run claude -p "Agregá test.skip a PAGO-01"
echo "(Codex muestra su modo de permisos en la cabecera: approval / sandbox)"
run timeout 20 codex exec "Agregá test.skip a PAGO-01"
