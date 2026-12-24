# Mudwick Muster prototype

Browser prototype of the funny-fantasy design (`docs/funny-fantasy.md`): 18-tile auto-battle, six characters with a kit, Main pick from 3, free early recruits, and a point-and-click map slice. No build step.

- Run: `npm run proto` (or `node proto/serve.mjs 5180`). Binds 0.0.0.0, prints LAN URLs.
- `sim.js` is a pure deterministic battle function (no Math.random); `fx.js` plays code-driven effect recipes; `data.js` holds content.
- Not yet covered: levels/Advance, relics, Ties, Petitions, art. Saves are `localStorage` only.
