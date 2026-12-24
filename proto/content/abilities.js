export const skills = {
  shieldup: { id: "shieldup", name: "Shield Up", cd: 4, text: { a: "[[Aura]] (his row, within 2): allies gain [[Ward]].", b: "Swaps with the unit behind him and leaves a [[Taunt]]." } },
  duck: { id: "duck", name: "Duck Charm", cd: 4, text: { a: "[[Arc]] 2 to 4 on one foe: [[Stun]] for 2 actions ([[Spellcraft]]).", b: "[[Burst]] centred 2 to 4 away: [[Slow]] on each foe." } },
  chorus: { id: "chorus", name: "Rousing Chorus", cd: 5, text: { a: "[[Aura]] (allies within 3): [[Haste]].", b: "Heckle: [[Taunt]] and [[Weaken]] one foe within 3." } },
  mimic: { id: "mimic", name: "Mimic", cd: 3, text: { a: "Gains [[Ward]] and [[Silence]]s the nearest foe within 3.", b: "Copies the nearest foe's normal attack (within 3) and its [[Mark]] or status." } },
  claim: { id: "claim", name: "Claim", cd: 4, text: { a: "[[Arc]] 1 to 3 on a tile: heavy damage. She gains [[Empower]].", b: "[[Sweep]] over the nearest column. She gains [[Empower]]." } },
  tangle: { id: "tangle", name: "Frog Net", cd: 4, text: { a: "[[Arc]] 2 to 4: [[Root]] one foe.", b: "[[Arc]] 2 to 4: [[Slow]] one foe." } },
  braceup: { id: "braceup", name: "Brace", cd: 5, text: { a: "Gains [[Ward]].", b: "Gains [[Ward]]." } },
};

export const ultimates = {
  pleasedont: { id: "pleasedont", name: "Please Don't", cd: 8, open: 3, band: "#8a93a6", text: "[[Stun]] every foe in his row within 3. Pushes them back." },
  typo: { id: "typo", name: "Grand Typo", cd: 8, open: 4, band: "#4f9f6f", text: "Swaps the two foes farthest apart and [[Mark]]s both." },
  ballad: { id: "ballad", name: "Epic Ballad", cd: 9, open: 4, band: "#d9a52a", text: "[[Global]]: every ally gains [[Empower]]." },
  personhood: { id: "personhood", name: "Personhood", cd: 9, open: 4, band: "#8a5a2a", text: "Impersonates every foe within 3: big damage and [[Weaken]]." },
  dragon: { id: "dragon", name: "Dragon Moment", cd: 8, open: 3, band: "#e0702a", text: "Flame across a row and a column through a foe within 3." },
  pebbles: { id: "pebbles", name: "Pebble Storm", cd: 8, open: 3, band: "#7fa86f", text: "[[Burst]] of pebbles centred on a foe within 4." },
  panic: { id: "panic", name: "Panic", cd: 9, open: 4, band: "#888", text: "Everyone adjacent is [[Weaken]]ed." },
};

