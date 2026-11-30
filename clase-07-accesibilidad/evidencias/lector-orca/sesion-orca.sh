#!/usr/bin/env bash
# Sesión con Orca en un Xvfb aparte (:77). Uso: run-session.sh URL salida.log teclas...
set -u
URL=$1; OUT=$2; shift 2
export DISPLAY=:77
Xvfb :77 -screen 0 1280x900x24 >/dev/null 2>&1 & XV=$!
sleep 1
eval $(dbus-launch --sh-syntax)
export GTK_MODULES=gail:atk-bridge NO_AT_BRIDGE=0 ACCESSIBILITY_ENABLED=1
/usr/libexec/at-spi-bus-launcher --launch-immediately >/dev/null 2>&1 &
sleep 1
gsettings set org.gnome.desktop.a11y.applications screen-reader-enabled true 2>/dev/null
rm -f /tmp/orca-debug.log
orca --replace --debug-file=/tmp/orca-debug.log >/tmp/orca-stdout.log 2>&1 & OR=$!
sleep 4
PROF=$(mktemp -d)
google-chrome --user-data-dir=$PROF --no-first-run --no-default-browser-check --force-renderer-accessibility --disable-gpu --window-size=1280,900 --lang=es "$URL" >/dev/null 2>&1 & CH=$!
sleep 9
for k in "$@"; do
  case "$k" in shot:*) ffmpeg -loglevel error -y -f x11grab -video_size 1280x900 -i :77 -frames:v 1 "${k#shot:}"; ;; sleep*) sleep ${k#sleep};; type:*) xdotool type --delay 80 "${k#type:}"; sleep 1.6;; *) xdotool key --clearmodifiers "$k"; sleep 1.6;; esac
done
sleep 2
cp /tmp/orca-debug.log "$OUT.debug" 2>/dev/null
kill $CH $OR 2>/dev/null; sleep 1; kill $XV $DBUS_SESSION_BUS_PID 2>/dev/null
