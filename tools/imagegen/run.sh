#!/bin/sh
# Keep every cache and temp file inside this folder (nothing on the internal drive).
D="$(cd "$(dirname "$0")" && pwd)"
export HF_HOME="$D/hf" HF_HUB_CACHE="$D/hf" TMPDIR="$D/tmp" UV_CACHE_DIR="$D/uvcache" \
       XDG_CACHE_HOME="$D/cache" MPLCONFIGDIR="$D/cache/mpl" HF_HUB_OFFLINE=1 HF_HUB_DISABLE_TELEMETRY=1
mkdir -p "$TMPDIR" "$XDG_CACHE_HOME"
exec "$D/.venv/bin/python" "$D/generate.py" "$@"
