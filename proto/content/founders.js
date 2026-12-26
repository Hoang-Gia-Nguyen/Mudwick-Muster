import { skills, ultimates } from "./abilities.js";

// Characters: five with approved chibi sprites. Style variant "a"/"b" picks the skill version.
export const FOUNDERS = {
  reginald: {
    name: "Sir Reginald", cls: "Brandisher", role: "Tank", hp: 115, power: 10, speed: 9, knack: "Back Door", color: "#6fa8dc", sprite: true,
    blurb: "He carries a shield and a sword, and he would rather not stand in front.", terms: "Terms: he refuses to fight on Tuesdays (and it is always Tuesday).",
    attack: { name: "Shield Bash", shape: "touch", mult: 1.0, push: true, text: "[[Touch]]. Pushes the foe back a tile." },
    skill: skills.shieldup,
    ult: ultimates.pleasedont,
    styles: [
      { name: "Bulwark", move: "hold", home: [2, 1], prio: ["nearest", "sameRow"], variant: "a", note: "Stands in front and fights any foe within reach." },
      { name: "Tactical Retreat", move: "hitrun", home: [1, 1], prio: ["lowestHp", "nearest"], variant: "b", note: "Strikes, then steps back out of reach." },
    ],
  },
  griselda: {
    name: "Griselda", cls: "Muddler", role: "Control", hp: 62, power: 11, speed: 10, knack: "Sideways Door", color: "#6fbf8f", sprite: true,
    blurb: "Her spells are mostly misprinted, and the duck on her shoulder disapproves.", terms: "Terms: every spell arrives with a small typo.",
    attack: { name: "Hex Bolt", shape: "line", mult: 1.0, rider: { status: "mark" }, text: "[[Line]] 1 to 3. Leaves a [[Mark]] (Typo)." },
    skill: skills.duck,
    ult: ultimates.typo,
    styles: [
      { name: "Careful Casting", move: "kite", home: [0, 0], prio: ["marked", "lowestHp"], variant: "a", note: "Stays at the back and [[Kite]]s." },
      { name: "Wild Magic", move: "stepup", home: [1, 1], prio: ["highestPower", "nearest"], variant: "b", note: "Steps up to the middle of the field to fight." },
    ],
  },
  bardolph: {
    name: "Bardolph", cls: "Muddler", role: "Support", hp: 88, power: 9, speed: 10, knack: "Work the Crowd", color: "#e0b04a", sprite: true,
    blurb: "A ballad is a spell if it works on a crowd.", terms: "Terms: he must be introduced before every fight, and again afterwards.",
    attack: { name: "Strum", shape: "burst", min: 1, max: 2, mult: 0.65, text: "[[Burst]] 1 to 2." },
    skill: skills.chorus,
    ult: ultimates.ballad,
    styles: [
      { name: "Ballad", move: "hold", home: [0, 1], prio: ["nearest"], variant: "a", note: "Sings from the back and moves closer when nobody is in range." },
      { name: "Heckle", move: "stepup", home: [1, 1], prio: ["nearest", "highestPower"], variant: "b", note: "Steps up to be rude to foes from a distance." },
    ],
  },
  chester: {
    name: "Chester", cls: "Skulker", role: "Hybrid", hp: 98, power: 11, speed: 10, knack: "Crate", color: "#b07a4a", sprite: true,
    blurb: "A polite mimic. He is a chest, and he is also a person.", terms: "Terms: he refuses to be opened by anyone he has not met.",
    attack: { name: "Snap", shape: "touch", mult: 1.0, rider: { status: "silence" }, text: "[[Touch]]. [[Silence]]s the foe." },
    skill: skills.mimic,
    ult: ultimates.personhood,
    styles: [
      { name: "Chest", move: "hold", home: [2, 2], prio: ["lastAttacker", "nearest"], variant: "a", note: "Stands still while a foe is in range, and moves when he can use Mimic." },
      { name: "Impression", move: "flank", home: [2, 0], prio: ["highestPower", "nearest"], variant: "b", note: "Goes around and [[Flank]]s to hit from behind." },
    ],
  },
  hilda: {
    name: "Dame Hilda", cls: "Flailer", role: "Damage", hp: 98, power: 12, speed: 9, opensGate: true, knack: "Meltdown", color: "#e07040", sprite: true,
    blurb: "A dragon in a landlady's cardigan, losing her temper.", terms: "Terms: rent is due on the first of every act.",
    attack: { name: "Eviction Notice", shape: "touch", mult: 1.15, text: "[[Touch]]. Hits harder as her Dignity falls ([[Frenzy]])." },
    skill: skills.claim,
    ult: ultimates.dragon,
    styles: [
      { name: "Landlady", move: "hold", home: [2, 2], prio: ["nearest", "sameRow"], variant: "a", note: "Stands in front and fights any foe within reach." },
      { name: "Dragon Mode", move: "rush", home: [2, 1], prio: ["frontMost", "nearest"], variant: "b", note: "[[Rush]]es the nearest foe." },
    ],
  },
  wick: { // unlocked by rescuing him in the Moat Marsh; no sprite yet, so he fights as a token
    name: "Wick Slingshot", cls: "Plinker", role: "Debuff", hp: 69, power: 11, speed: 11, knack: "Lockpick", color: "#93c47d", sprite: false, face: "🪨", unlockable: true,
    blurb: "A goblin who got caught in a frog net and would like it noted.", terms: "Terms: he wants to be paid in pebbles.",
    attack: { name: "Slingshot", shape: "arc", mult: 0.95, rider: { status: "dazzle" }, text: "[[Arc]] 2 to 4. [[Dazzle]]s the foe." },
    skill: skills.tangle,
    ult: ultimates.pebbles,
    styles: [
      { name: "Sniper", move: "kite", home: [0, 2], prio: ["acting", "lowestHp"], variant: "a", note: "[[Kite]]s from as far away as possible." },
      { name: "Skirmisher", move: "stepup", home: [1, 2], prio: ["nearest", "lowestHp"], variant: "b", note: "Steps up closer to fight." },
    ],
  },
  journeyman: {
    name: "Journeyman", cls: "Brandisher", role: "Damage", hp: 80, power: 9, speed: 9, knack: "—", color: "#a0a0a0", sprite: false, face: "🧑",
    blurb: "A plain citizen with no Calling and one fight style.", terms: "",
    attack: { name: "Swing", shape: "touch", mult: 1.0, text: "[[Touch]]." },
    skill: skills.braceup,
    ult: ultimates.panic,
    styles: [{ name: "Plain", move: "stepup", home: [2, 1], prio: ["nearest"], variant: "a", note: "Walks forward." }, { name: "Plain", move: "stepup", home: [2, 1], prio: ["nearest"], variant: "a", note: "Walks forward." }],
  },
};
export const STARTERS = ["reginald", "griselda", "bardolph", "chester", "hilda"];
export const HINTS = { wick: "People in the marsh say a goblin is tangled in the frogs’ nets." };

