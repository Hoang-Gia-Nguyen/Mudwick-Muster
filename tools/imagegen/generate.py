"""Batch-generate artwork locally with FLUX.2 klein 4B (4-bit) through mflux.

Usage:  ./run.sh prompts/portraits.json [--only reginald,hilda] [--force]
Everything (venv, model, caches, temp files) lives inside tools/imagegen.
"""
import argparse, json, sys, time
from pathlib import Path

HERE = Path(__file__).resolve().parent
MODEL = HERE / "models" / "flux2-klein-4b-q4"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("prompts", type=Path)
    ap.add_argument("--only", help="comma-separated ids")
    ap.add_argument("--force", action="store_true", help="regenerate existing files")
    ap.add_argument("--steps", type=int, default=4)
    args = ap.parse_args()

    spec = json.loads(args.prompts.read_text())
    out = (HERE / spec.get("output", "../../art/generated")).resolve()
    out.mkdir(parents=True, exist_ok=True)
    style = spec["style"]
    only = set(args.only.split(",")) if args.only else None
    todo = [i for i in spec["images"] if (not only or i["id"] in only)
            and (args.force or not (out / f"{i['id']}.png").exists())]
    if not todo:
        print("nothing to do"); return

    from mflux.models.common.config.model_config import ModelConfig
    from mflux.models.flux2.variants.txt2img.flux2_klein import Flux2Klein
    t0 = time.time()
    model = Flux2Klein(model_path=str(MODEL), model_config=ModelConfig.flux2_klein_4b())
    print(f"model loaded in {time.time()-t0:.1f}s")

    log = []
    for img in todo:
        prompt = f"{style['prefix']} {img['prompt']} {style['suffix']}".strip()
        w, h = img.get("width", spec.get("width", 832)), img.get("height", spec.get("height", 1040))
        t = time.time()
        res = model.generate_image(seed=img.get("seed", 1), prompt=prompt,
                                   num_inference_steps=args.steps, width=w, height=h)
        res.save(path=str(out / f"{img['id']}.png"))
        dt = time.time() - t
        print(f"{img['id']}: {dt:.1f}s ({w}x{h})")
        log.append({"id": img["id"], "seconds": round(dt, 1), "seed": img.get("seed", 1), "prompt": prompt})
    (out / "log.json").write_text(json.dumps(log, indent=1, ensure_ascii=False))


if __name__ == "__main__":
    sys.exit(main())
