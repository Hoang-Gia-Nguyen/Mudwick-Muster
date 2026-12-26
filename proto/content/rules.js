// Content for the rebuilt prototype (docs/funny-fantasy.md: ranges, statuses, cooldowns, keywords, cut-ins, delves).
export const CLASSES = {
  Brandisher: { glyph: "⚔", color: "#6fa8dc" }, Plinker: { glyph: "➶", color: "#93c47d" }, Poker: { glyph: "⟊", color: "#ffd966" },
  Galloper: { glyph: "♞", color: "#e69138" }, Muddler: { glyph: "✦", color: "#b4a7d6" }, Skulker: { glyph: "☾", color: "#8e7cc3" }, Flailer: { glyph: "✹", color: "#e06666" },
};
export const ROLES = { Tank: "🛡", Control: "🌀", Support: "💚", Debuff: "☠", Damage: "💥", Hybrid: "⚖" };

// status rules (4a). dur counts the afflicted unit's own actions.
export const STATUS = {
  stun: { name: "Stun", hard: true, dur: 1, icon: "💫", kind: "control" },
  slow: { name: "Slow", dur: 3, icon: "🫧", kind: "control" },
  silence: { name: "Silence", hard: true, dur: 2, icon: "🤐", kind: "control" },
  root: { name: "Root", hard: true, dur: 3, icon: "🌿", kind: "control" },
  taunt: { name: "Taunt", dur: 2, icon: "❗", kind: "control" },
  dazzle: { name: "Dazzle", dur: 3, icon: "✨", kind: "control" },
  mark: { name: "Mark", dur: 3, max: 2, icon: "◎", kind: "debuff" },
  weaken: { name: "Weaken", dur: 3, icon: "🪶", kind: "debuff" },
  poison: { name: "Poison", dur: 3, max: 5, icon: "☣", kind: "debuff" },
  doom: { name: "Doom", dur: 3, icon: "⌛", kind: "debuff" },
  haste: { name: "Haste", dur: 3, icon: "🌊", kind: "buff" },
  ward: { name: "Ward", dur: 3, max: 2, icon: "🛡", kind: "buff" },
  empower: { name: "Empower", dur: 3, icon: "🔥", kind: "buff" },
  soothe: { name: "Soothe", dur: 4, icon: "💗", kind: "buff" },
  veil: { name: "Veil", dur: 3, icon: "🌫", kind: "buff" },
};
// Poison: share of the poisoner's power per dose and turn. Doom: how hard it strikes. Veil: how much harder the first blow lands.
export const DOSE=.2, DOOM=3, AMBUSH=1.6;
export const OPPOSITE = { haste: "slow", slow: "haste", empower: "weaken", weaken: "empower" };

// shapes: touch (1), pole (1-2 straight line), line (row), arc (min-max, ignores blocking), burst (plus), sweep (column ahead)
export const SHAPES = {
  touch: { name: "Touch", min: 1, max: 1 }, pole: { name: "Pole", min: 1, max: 2 }, line: { name: "Line", min: 1, max: 3 },
  arc: { name: "Arc", min: 2, max: 4 }, burst: { name: "Burst", min: 1, max: 3 }, sweep: { name: "Sweep", min: 1, max: 1 },
};

// Per class: targeting shape, damage multiplier, animation recipe and movement.
export const weapons = {
  Brandisher: ["touch", 1, "bash", "stepup"],
  Poker: ["pole", .92, "slash", "stepup"],
  Plinker: ["arc", .92, "cards", "kite"],
  Galloper: ["line", 1, "coins", "rush"],
  Muddler: ["burst", .63, "hex", "kite"],
  Skulker: ["touch", .95, "shuffle", "rush"],
  Flailer: ["sweep", .84, "ember", "stepup"],
};

