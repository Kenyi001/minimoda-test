#!/usr/bin/env bash
# Conecta el MCP propio casos-de-prueba a Codex CLI y a Claude Code y muestra su estado.
# Usa carpetas de configuración de demo (no la config personal) para no tocar nada más.
set -u
cd "$(dirname "$0")/../mcp-casos-de-prueba"
SRV="$(pwd)/server.mjs"
DEMO=/workspace/cli-demo
rm -rf "$DEMO/codex" "$DEMO/claude-home"; mkdir -p "$DEMO/codex" "$DEMO/claude-home"
run() { echo "\$ $*"; "$@" 2>&1 | grep -v 'could not create PATH aliases'; echo; }
export CODEX_HOME="$DEMO/codex"
echo "# Máquina Linux del asistente · $(date '+%Y-%m-%d %H:%M %Z')"; echo
run node --version
run codex --version
run codex mcp add casos-de-prueba -- node "$SRV"
run codex mcp list
run codex mcp get casos-de-prueba
run claude --version
HOME="$DEMO/claude-home" run claude mcp add -s user casos-de-prueba -- node "$SRV"
HOME="$DEMO/claude-home" run claude mcp list
HOME="$DEMO/claude-home" run claude mcp get casos-de-prueba
