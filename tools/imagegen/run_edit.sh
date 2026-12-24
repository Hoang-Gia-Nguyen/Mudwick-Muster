#!/bin/sh
# Derive an image from reference image(s) with FLUX.2 klein (local, no cost).
# Usage: run_edit.sh "ref1.png[,ref2.png]" OUT.png "prompt" SEED [W H]
D="$(cd "$(dirname "$0")" && pwd)"
export HF_HOME="$D/hf" HF_HUB_CACHE="$D/hf" TMPDIR="$D/tmp" UV_CACHE_DIR="$D/uvcache" XDG_CACHE_HOME="$D/cache" MPLCONFIGDIR="$D/cache/mpl" HF_HUB_OFFLINE=1 HF_HUB_DISABLE_TELEMETRY=1
REFS=$(echo "$1" | tr ',' ' ')
# shellcheck disable=SC2086
exec "$D/.venv/bin/mflux-generate-flux2-edit" --model "$D/models/flux2-klein-4b-q4" --base-model flux2-klein-4b \
  --image-paths $REFS --output "$2" --prompt "$3" --seed "${4:-1}" --width "${5:-768}" --height "${6:-768}" --steps 4
