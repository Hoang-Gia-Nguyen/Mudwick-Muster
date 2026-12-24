# Papercraft asset sample

Hand-coded SVG cutout art, no image files. Preview: serve `proto/` (`node proto/serve.mjs`) and open `/assets/`.

- `paper.js`: `piece()` (cut edge, pale lip, drop shadow), 5 characters (`CHARS`, each with palette variants), 7 skill effects (`FX`, recipes recoloured by `{a,b,c}`), and `BF.render()` for the 6x3 battlefield (3x3 per side).
- `index.html`: preview page with a demo battle.

Status: sample for style review, not wired into the game or the simulation.
