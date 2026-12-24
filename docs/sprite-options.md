# Sprite options (research, replaces the code-drawn papercraft look)

**Status · Research with one tested sample.** Sample page: `proto/assets/sprites.html` (serve `proto/`, open `/assets/sprites.html`). Nothing is wired into the game or the simulation.

**Why.** The code-drawn SVG papercraft sprites read as plain next to the painted portraits. Needs: side view (allies face right, enemies mirrored), strong silhouette, 5 to 10 characters, 2.5D field, cut-ins keep using the portraits, everything local, little RAM (16 GB Mac), no per-image cost.

## Options compared

| # | Option | Style fit | Animation | Cost / speed on this Mac | Effort | Main risk |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Portrait to sprite with FLUX.2 klein edit (reference image) + chroma-key cutout** (tested) | Excellent: same face, armor and props as the portrait, ink outline reads well on the field | Pose keyframes made the same way (idle, wind-up, strike, hurt) plus a slice-warp rig for breathing and leaning | Free. About 80 s per 768x1024 frame, 4.7 GB peak, about 2 to 4 min when memory is tight | Low: one script per character | Poses do not always follow the prompt exactly, so pick the best of 2 to 3 seeds. Frames can drift a little in scale |
| 2 | Same as 1, then **pixel-art downscale** (tested) | Good for readability at small size, but the dark palette turns murky | Same keyframes, snapped to a pixel grid | Free, instant | Very low on top of 1 | Needs a brighter palette pass or a hand cleanup to look intentional |
| 3 | **Cutout skeletal rig** from a layered character (Spine, Rigby2D, Bone-2D, open-bone, DragonBones-style) | Best motion quality and unlimited animations | Bones plus mesh deform, IK | Spine is paid and its runtimes are licensed. Free editors exist (Bone-2D, Rigby2D, open-bone) | High: each character must be split into layers (head, torso, arms, legs, weapon) with hidden parts painted in | AI art does not come layered, so the layer split is manual or needs a segmentation step. Biggest time sink |
| 4 | Sprite-sheet LoRA or grid workflow (identity LoRA per character, 4x4 sheet template, ComfyUI) | Very consistent across many frames | Full walk, run and attack cycles | Free but training a LoRA on a 16 GB Mac is slow and heavy | High | Training time, memory, and mflux LoRA training is the least proven piece here |
| 5 | Hosted sprite services (Scenario, Dreamina, ChatGPT image, others) | Good | Sheets in one go | Per-image credits, needs accounts | Low | Breaks the local and no-account rule, style drifts from portraits |
| 6 | Vector or SVG rigging (current approach, polished) | Limited, reads as flat | Easy tweening | Free | Medium | The look the user already finds boring |
| 7 | Live2D-style mesh puppets (iki, Live2D-lite) | Great for talking-head cut-ins, overkill for small field sprites | Smooth | Free options exist | High | Needs layered art too |

## Recommendation

Use **option 1** as the base for every character, with **option 2** as an optional alternate skin.

1. Generate one full-body side-view sprite per character from its portrait (flat magenta background, `tools/imagegen/run_edit.sh`), then cut it out (`tools/imagegen/keyout.py`).
2. Keep animation cheap: a slice-warp idle (feet planted, torso breathes and leans), plus 3 to 4 generated keyframes per character (idle, wind-up, strike, hurt) tweened with squash, stretch and a lunge. This is the Dead Cells and Darkest Dungeon school of "few strong poses, strong easing" and fits the turn-based camera.
3. Spend extra effort only on characters that animate a lot. If one needs real limb motion later, split that one into layers and rig it (option 3) without changing the rest.

Result for Reginald: identity held across all four poses, silhouette reads clearly, total about 6 minutes of generation. Weak spots seen: the strike pose has the sword raised behind instead of swung forward (reseed or reprompt), and the pixel version loses detail in the dark armor.

## Rules kept

Everything stays inside the game folder, no remote service, assets are plain PNGs, so saves and portability are unaffected. The simulation still owns facts: sprites only show state.

## Commands

    tools/imagegen/run_edit.sh art/generated/portraits/NAME.png art/sprites/NAME.png "PROMPT" SEED 768 1024
    tools/imagegen/.venv/bin/python tools/imagegen/keyout.py art/sprites/NAME.png out.png --box x0,y0,x1,y1

Use one shared `--box` per character so frames stay aligned.

## Update: chibi and pixel samples (user picked pixel art or anime chibi)

Reginald now has an **anime chibi** set (FLUX.2 edit from the portrait, 4 poses: idle, wind-up, thrust, hurt, about 90 s each) and a **pixel art** set made from it with `tools/imagegen/pixelize.py` (112 px tall, 20 colors, 1 px dark outline, rim light). Both are on `/assets/sprites.html` with the code animations and silhouettes at field size.

- Chibi keeps the portrait's details (moustache, dented helmet, broom shield) and reads far better than the realistic cutout at 96 px.
- Pixel keeps the silhouette and shield, loses some face detail; the hurt frame lost the sword and shield and the face washes out slightly.
- Chibi came out three-quarter facing rather than strict profile; it reads fine, but mirroring enemies shows the shield on the other side.

## Decision: anime chibi approved (2026-12-22)

The person approved the **anime chibi** style. All five characters now have four poses (idle, wind-up, strike, hurt) in `proto/assets/sprites/<key>_chibi_<pose>.png`, with pixel versions `<key>_pix_<pose>.png`. `proto/assets/chibi.js` draws them into the same 120x160 figure box as the SVG sprites, so the battlefield, lunge and hit animations work unchanged; the `/assets/` page defaults to chibi and its style button also cycles pixel and the old SVG styles. Lunges and ranged casts swap to the wind-up and strike poses, hits to the hurt pose.

Known gaps: Griselda reads younger and less haggard than her portrait and the duck looks like a small bird; Chester was regenerated because the first pass drew a boy wearing a chest; sprites are 3/4 facing, not strict profile; no walk cycle yet; raw magenta renders live in `art/sprites/` (the page uses the keyed copies).
