// Code-driven effects: recipes are data (primitive + flavor + particles); one canvas layer plays them.
export const FLAVORS = {
  steel: ["#cfd8e3", "#6f8aa6"], hex: ["#c9a7ff", "#6a3fb5"], ink: ["#9aa0c8", "#2b2d55"], fire: ["#ffcf6b", "#e8532b"],
  duck: ["#fff07a", "#e6b800"], coin: ["#ffe27a", "#b8860b"], crumb: ["#fff1d0", "#c9a36b"], paper: ["#f4efe0", "#8c8266"],
  foe: ["#ffb3a7", "#a63a2b"], holy: ["#ffffff", "#9fe3b0"],
};
export const RECIPES = {
  slash: { layers: [{ prim: "slash", flavor: "steel" }], parts: { glyph: "✦", n: 3 } },
  foehit: { layers: [{ prim: "burst", flavor: "foe" }], parts: { glyph: "✸", n: 3 } },
  bash: { layers: [{ prim: "ring", flavor: "steel", scale: 0.7 }, { prim: "burst", flavor: "steel" }], parts: { glyph: "✦", n: 4 } },
  hex: { layers: [{ prim: "beam", flavor: "hex" }], parts: { glyph: "★", n: 3 } },
  ledger: { layers: [{ prim: "beam", flavor: "ink", thin: true }, { prim: "plus", flavor: "paper" }], parts: { glyph: "▪", n: 4 } },
  jab: { layers: [{ prim: "beam", flavor: "crumb", thin: true }], parts: { glyph: "·", n: 3 } },
  cards: { layers: [{ prim: "projectile", flavor: "paper" }, { prim: "burst", flavor: "paper" }], parts: { glyph: "♠", n: 4 } },
  ember: { layers: [{ prim: "slash", flavor: "fire" }, { prim: "puff", flavor: "fire" }], parts: { glyph: "•", n: 6 } },
  shield: { layers: [{ prim: "ring", flavor: "steel", scale: 0.6 }], parts: { glyph: "◆", n: 3 } },
  duck: { layers: [{ prim: "sparkle", flavor: "duck" }, { prim: "puff", flavor: "duck" }], parts: { glyph: "🪶", n: 6 } },
  coins: { layers: [{ prim: "burst", flavor: "coin" }], parts: { glyph: "●", n: 7 } },
  crumbs: { layers: [{ prim: "plus", flavor: "crumb" }], parts: { glyph: "•", n: 6 } },
  shuffle: { layers: [{ prim: "wave", flavor: "paper" }], parts: { glyph: "♦", n: 5 } },
  scream: { layers: [{ prim: "ring", flavor: "foe" }, { prim: "ring", flavor: "foe", scale: 1.6 }], parts: { glyph: "!", n: 5 } },
  typo: { layers: [{ prim: "sparkle", flavor: "hex" }, { prim: "wave", flavor: "ink" }], parts: { glyph: "§", n: 6 } },
  sparkle: { layers: [{ prim: "sparkle", flavor: "coin" }], parts: { glyph: "★", n: 6 } },
  inferno: { layers: [{ prim: "wave", flavor: "fire" }, { prim: "puff", flavor: "fire" }], parts: { glyph: "•", n: 8 } },
  dragon: { layers: [{ prim: "wave", flavor: "fire" }, { prim: "ring", flavor: "fire", scale: 1.8 }, { prim: "puff", flavor: "fire" }], parts: { glyph: "🔥", n: 8 } },
};

const prims = {
  slash(c, p, x, y, s, [a, b]) { c.strokeStyle = a; c.lineWidth = 6 * s; c.lineCap = "round"; c.beginPath(); c.arc(x, y, 26 * s, -1.2, -1.2 + 2.2 * p); c.stroke(); c.strokeStyle = b; c.lineWidth = 2 * s; c.stroke(); },
  burst(c, p, x, y, s, [a, b]) { c.fillStyle = a; c.globalAlpha = 1 - p; for (let i = 0; i < 8; i++) { const ang = i * Math.PI / 4, r = 8 + p * 30 * s; c.beginPath(); c.arc(x + Math.cos(ang) * r, y + Math.sin(ang) * r, 4 * s * (1 - p) + 1, 0, 7); c.fill(); } c.strokeStyle = b; c.beginPath(); c.arc(x, y, p * 26 * s, 0, 7); c.stroke(); },
  ring(c, p, x, y, s, [a, b]) { c.strokeStyle = a; c.lineWidth = 4; c.globalAlpha = 1 - p * 0.8; c.beginPath(); c.arc(x, y, (8 + p * 34) * s, 0, 7); c.stroke(); c.strokeStyle = b; c.lineWidth = 1.5; c.stroke(); },
  plus(c, p, x, y, s, [a, b]) { c.fillStyle = a; c.globalAlpha = 1 - p * 0.6; const w = 6 * s, l = (10 + p * 18) * s; c.fillRect(x - w / 2, y - l, w, l * 2); c.fillRect(x - l, y - w / 2, l * 2, w); },
  puff(c, p, x, y, s, [a, b]) { c.globalAlpha = (1 - p) * 0.7; c.fillStyle = b; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(x + Math.cos(i * 1.3) * p * 20 * s, y - p * 24 * s + Math.sin(i * 1.3) * 8, (8 + p * 8) * s, 0, 7); c.fill(); } },
  sparkle(c, p, x, y, s, [a, b]) { c.fillStyle = a; c.globalAlpha = 1 - p * 0.5; for (let i = 0; i < 4; i++) { const r = (6 + p * 22) * s, ang = i * Math.PI / 2 + p * 2; c.beginPath(); c.moveTo(x + Math.cos(ang) * r, y + Math.sin(ang) * r); c.lineTo(x + Math.cos(ang + 0.3) * 3, y + Math.sin(ang + 0.3) * 3); c.lineTo(x, y); c.fill(); } },
  wave(c, p, x, y, s, [a, b]) { c.strokeStyle = a; c.lineWidth = 5; c.globalAlpha = 1 - p * 0.8; c.beginPath(); for (let i = -20; i <= 20; i++) c.lineTo(x + i * 3 * s, y + Math.sin(i * 0.5 + p * 10) * 8 * s); c.stroke(); },
  beam(c, p, x, y, s, [a, b], from, thin) { c.globalAlpha = 1 - Math.max(0, p - 0.5) * 2; c.strokeStyle = b; c.lineWidth = thin ? 3 : 7; c.beginPath(); c.moveTo(from[0], from[1]); c.lineTo(from[0] + (x - from[0]) * Math.min(1, p * 2), from[1] + (y - from[1]) * Math.min(1, p * 2)); c.stroke(); c.strokeStyle = a; c.lineWidth = thin ? 1 : 3; c.stroke(); },
  projectile(c, p, x, y, s, [a], from) { const k = Math.min(1, p * 1.6); c.fillStyle = a; c.globalAlpha = 1; c.save(); c.translate(from[0] + (x - from[0]) * k, from[1] + (y - from[1]) * k - Math.sin(k * Math.PI) * 24); c.rotate(k * 9); c.fillRect(-6, -8, 12, 16); c.restore(); },
};

export function createFx(canvas, reduced = false) {
  const c = canvas.getContext("2d");
  const fit = () => { const r = canvas.getBoundingClientRect(); canvas.width = r.width; canvas.height = r.height; };
  fit(); new ResizeObserver(fit).observe(canvas);
  const centre = ([col, row]) => [(col + 0.5) * canvas.width / 6, (row + 0.5) * canvas.height / 3];
  function play(effects, speed = 1) {
    if (!effects.length || speed === 0) return Promise.resolve();
    const dur = 460 / speed, t0 = performance.now();
    const items = [];
    for (const e of effects) {
      const rec = RECIPES[e.recipe]; if (!rec) continue;
      for (const to of e.to) {
        const [x, y] = centre(to), from = centre(e.from);
        const parts = [...Array(reduced ? 0 : rec.parts.n)].map((_, i) => ({ a: (i / rec.parts.n) * 6.28 + to[0], v: 18 + (i * 7) % 18 }));
        items.push({ rec, x, y, from, parts, fl: rec.layers.map(l => FLAVORS[l.flavor]) });
      }
    }
    return new Promise(res => {
      (function frame(now) {
        const p = Math.min(1, (now - t0) / dur);
        c.clearRect(0, 0, canvas.width, canvas.height);
        for (const it of items) {
          it.rec.layers.forEach((l, i) => {
            const lp = Math.max(0, Math.min(1, (p - i * 0.18) / (1 - i * 0.18)));
            c.save(); c.globalAlpha = 1; prims[l.prim](c, lp, it.x, it.y, (l.scale ?? 1) * canvas.width / 600 * 1.2, it.fl[i], it.from, l.thin); c.restore();
          });
          c.save(); c.globalAlpha = 1 - p; c.font = "16px serif"; c.textAlign = "center"; c.fillStyle = it.fl[0][1] ?? "#fff";
          for (const q of it.parts) c.fillText(it.rec.parts.glyph, it.x + Math.cos(q.a) * q.v * p * 1.6, it.y + Math.sin(q.a) * q.v * p * 1.6 + p * 14);
          c.restore();
        }
        if (p < 1) requestAnimationFrame(frame); else { c.clearRect(0, 0, canvas.width, canvas.height); res(); }
      })(t0);
    });
  }
  return { play };
}
