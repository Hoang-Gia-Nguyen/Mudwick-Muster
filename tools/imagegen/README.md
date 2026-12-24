# Local artwork generator

FLUX.2 klein 4B (4-bit, Apache 2.0) through mflux, running on the Mac's GPU. No account, no per-image cost.
Everything lives in this folder, including the Python environment, the 4.3 GB model, and all caches and temp files, and is git-ignored.

    tools/imagegen/run.sh tools/imagegen/prompts/portraits.json --only hilda,chester

Prompt lists are JSON: one shared `style` (prefix and suffix) plus `images` with `id`, `seed`, `prompt`. Existing files are skipped unless `--force`. Output goes to `art/generated/`, with prompts and timings in `log.json`.

Timing on the M4 with 16 GB: about 45 s per 832x1040 image when memory is free, about 100 s when other apps push the Mac into swap. Close heavy apps before a batch.

Reinstall: `uv venv --python <python3.12> tools/imagegen/.venv`, install `mflux` into it, then
`hf download mflux-community/flux2-klein-4b-mflux-q4 --local-dir tools/imagegen/models/flux2-klein-4b-q4`, all with the cache variables from `run.sh` set.
