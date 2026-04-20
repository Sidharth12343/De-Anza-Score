#!/usr/bin/env bash
# Run this in your normal Terminal (not a restricted sandbox) so the tunnel can reach the internet.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

PORT=5173
while lsof -ti ":$PORT" >/dev/null 2>&1; do
  PORT=$((PORT + 1))
  if [ "$PORT" -gt 5200 ]; then
    echo "No free port between 5173–5200. Stop other dev servers or set PORT manually."
    exit 1
  fi
done

# Use 127.0.0.1 so Vite does not call os.networkInterfaces() (breaks in sandboxes / some VPNs).
# Localtunnel only needs loopback. For same-LAN without a tunnel, run: VITE_PUBLIC_HOST=0.0.0.0 npm run public
HOST_BIND="${VITE_PUBLIC_HOST:-127.0.0.1}"
echo "Starting Vite on http://${HOST_BIND}:${PORT}/"
rm -f tunnel-url.txt tunnel-error.txt

npm run dev -- --host "$HOST_BIND" --port "$PORT" --strictPort > .vite-public.log 2>&1 &
VITE_PID=$!

CLEANED=0
cleanup() {
  [ "$CLEANED" = "1" ] && return
  CLEANED=1
  echo ""
  echo "Stopping tunnel and Vite…"
  kill "${TUNNEL_PID:-0}" 2>/dev/null || true
  kill "${VITE_PID:-0}" 2>/dev/null || true
}
trap cleanup INT TERM EXIT

for _ in $(seq 1 60); do
  if curl -sf "http://127.0.0.1:${PORT}/" >/dev/null; then
    break
  fi
  sleep 1
done

if ! curl -sf "http://127.0.0.1:${PORT}/" >/dev/null; then
  echo "Vite did not respond on port ${PORT}. See .vite-public.log"
  tail -40 .vite-public.log || true
  exit 1
fi

echo "Vite is ready. Opening public tunnel (localtunnel)…"
TUNNEL_PORT="$PORT" node scripts/public-tunnel.mjs > .tunnel-public.log 2>&1 &
TUNNEL_PID=$!

for _ in $(seq 1 45); do
  if [ -f tunnel-url.txt ]; then
    URL="$(tr -d ' \n' < tunnel-url.txt)"
    echo ""
    echo "Public link (open on your phone or send to others):"
    echo "  ${URL}"
    echo ""
    echo "If the browser shows a localtunnel warning page, click Continue once."
    echo "Press Ctrl+C here to stop sharing."
    echo ""
    wait "${TUNNEL_PID}"
    exit 0
  fi
  if [ -f tunnel-error.txt ]; then
    echo "Tunnel failed to start. See tunnel-error.txt and .tunnel-public.log"
    cat tunnel-error.txt || true
    tail -40 .tunnel-public.log || true
    exit 1
  fi
  sleep 1
done

echo "Tunnel did not become ready in time. See .tunnel-public.log:"
tail -80 .tunnel-public.log || true
exit 1
