// Prototype content: characters, foes, map, events. Example content from docs/funny-fantasy.md.
export const CLASSES = {
  Brandisher: { glyph: "⚔", color: "#6fa8dc", passive: "Guard" },
  Plinker: { glyph: "➶", color: "#93c47d", passive: "Over the Top" },
  Poker: { glyph: "⟊", color: "#ffd966", passive: "Reach" },
  Galloper: { glyph: "♞", color: "#e69138", passive: "Mounted" },
  Muddler: { glyph: "✦", color: "#b4a7d6", passive: "Spellcraft" },
  Skulker: { glyph: "☾", color: "#8e7cc3", passive: "Backstab" },
  Flailer: { glyph: "✹", color: "#e06666", passive: "Frenzy" },
};

// kit: attack {name, pattern, mult, rider}, skill {id,name}, ult {id,name}
// styles: two ways to run the kit: move style, home tile [col,row], priority keys, skill variant
export const CHARACTERS = {
  reginald: {
    name: "Sir Reginald", cls: "Brandisher", hp: 100, power: 9, speed: 9, knack: "Back Door", face: "🛡",
    blurb: "Shield and sword. A front liner who would rather not be.",
    terms: "Terms: refuses to fight on Tuesdays (it is always Tuesday).",
    attack: { name: "Shield Bash", pattern: "melee", mult: 1.0, rider: "push" },
    skill: { id: "shield", name: "Shield Up" }, ult: { id: "scream", name: "Please Don't" },
    styles: [
      { name: "Bulwark", move: "hold", home: [2, 1], prio: ["nearest", "sameRow"], variant: "a", note: "Holds the front. Shield Up guards his whole row." },
      { name: "Tactical Retreat", move: "kite", home: [0, 1], prio: ["lowestHp", "nearest"], variant: "b", note: "Kites from the back. Shield Up swaps with the ally behind and leaves a taunt." },
    ],
  },
  griselda: {
    name: "Griselda", cls: "Muddler", hp: 70, power: 12, speed: 10, knack: "Sideways Door", face: "🧙",
    blurb: "Spells, mostly misprinted.",
    terms: "Terms: all spells arrive with a small typo.",
    attack: { name: "Hex Bolt", pattern: "lance", mult: 1.0, rider: "mark" },
    skill: { id: "duck", name: "Duck Charm" }, ult: { id: "typo", name: "Grand Typo" },
    styles: [
      { name: "Careful Casting", move: "kite", home: [0, 0], prio: ["marked", "lowestHp"], variant: "a", note: "Stays at the back. Duck Charm turns one foe into a duck (skips two actions)." },
      { name: "Wild Magic", move: "stepup", home: [1, 1], prio: ["highestPower", "nearest"], variant: "b", note: "Steps up. Duck Charm is a burst: each foe skips one action." },
    ],
  },
  nib: {
    name: "Nib", cls: "Skulker", hp: 75, power: 11, speed: 12, knack: "Paperwork", face: "📒",
    blurb: "Marks, ledgers and getting to people from behind.",
    terms: "Terms: bills you for each adventure, itemised.",
    attack: { name: "Mark", pattern: "lance", mult: 0.9, rider: "mark" },
    skill: { id: "collect", name: "Collect" }, ult: { id: "notice", name: "Final Notice" },
    styles: [
      { name: "Audit", move: "kite", home: [0, 2], prio: ["marked", "highestPower"], variant: "a", note: "Collects from range." },
      { name: "Collections", move: "rush", home: [1, 2], prio: ["marked", "nearest"], variant: "b", note: "Rushes in. Collect hits double on a marked foe." },
    ],
  },
  mugwort: {
    name: "Brother Mugwort", cls: "Poker", hp: 90, power: 8, speed: 8, knack: "Hush", face: "🥖",
    blurb: "Fights with a quarterstaff and a flask of tea.",
    terms: "Terms: stops for elevenses. Not negotiable.",
    attack: { name: "Staff Jab", pattern: "lance", mult: 1.1, rider: null },
    skill: { id: "elevenses", name: "Elevenses" }, ult: { id: "hour", name: "Eleventh Hour" },
    styles: [
      { name: "Stillness", move: "hold", home: [2, 0], prio: ["nearest", "sameRow"], variant: "a", note: "Holds the front. Elevenses deflects the next hit." },
      { name: "Snack Break", move: "hold", home: [1, 0], prio: ["nearest", "sameRow"], variant: "b", note: "Holds the middle. Elevenses heals adjacent allies." },
    ],
  },
  lucky: {
    name: "Lucky", cls: "Plinker", hp: 70, power: 10, speed: 11, knack: "Lockpick", face: "🎴",
    blurb: "Throws cards. Some of them are sharp.",
    terms: "Terms: pays in IOUs, collects in IOUs.",
    attack: { name: "Thrown Cards", pattern: "lob", mult: 0.9, rider: null },
    skill: { id: "shuffle", name: "Shuffle" }, ult: { id: "house", name: "House Wins" },
    styles: [
      { name: "Marked Cards", move: "kite", home: [0, 1], prio: ["backMost", "lowestHp"], variant: "a", note: "Stays back. Shuffle swaps two foes." },
      { name: "All In", move: "rush", home: [1, 1], prio: ["isolated", "nearest"], variant: "b", note: "Rushes in. Shuffle swaps herself with a foe." },
    ],
  },
  hilda: {
    name: "Dame Hilda", cls: "Flailer", hp: 95, power: 11, speed: 9, knack: "Meltdown", face: "🐉",
    blurb: "A dragon in a landlady's cardigan, losing her temper.",
    terms: "Terms: rent is due on the first of every act.",
    attack: { name: "Eviction Notice", pattern: "melee", mult: 1.1, rider: "burn" },
    skill: { id: "claim", name: "Claim" }, ult: { id: "dragon", name: "Dragon Moment" },
    styles: [
      { name: "Landlady", move: "hold", home: [2, 2], prio: ["nearest", "sameRow"], variant: "a", note: "Holds the front. Claim sweeps one column." },
      { name: "Dragon Mode", move: "rush", home: [2, 1], prio: ["frontMost", "nearest"], variant: "b", note: "Rushes in. Claim sweeps a column from the front." },
    ],
  },
};
export const START_UNLOCKED = ["reginald", "griselda", "nib", "mugwort", "lucky"]; // five unlocked at start; Hilda is earned.

// Foes use the same unit model. Hp scaled per node.
export const FOES = {
  clerk: { name: "Customs Clerk", cls: "Poker", hp: 55, power: 8, speed: 8, face: "📎", attack: { name: "Form 27-B", pattern: "lance", mult: 1.0 }, home: [3, 1], move: "hold", prio: ["nearest"] },
  brawler: { name: "Dock Brawler", cls: "Brandisher", hp: 80, power: 9, speed: 9, face: "🥊", attack: { name: "Haymaker", pattern: "melee", mult: 1.1 }, home: [3, 2], move: "stepup", prio: ["nearest", "lowestHp"] },
  slinger: { name: "Goblin Slinger", cls: "Plinker", hp: 50, power: 9, speed: 11, face: "🪨", attack: { name: "Pebble", pattern: "lob", mult: 0.9 }, home: [5, 0], move: "kite", prio: ["lowestHp"] },
  smuggler: { name: "Smuggler", cls: "Skulker", hp: 60, power: 10, speed: 12, face: "🦝", attack: { name: "Sack Swing", pattern: "melee", mult: 1.0 }, home: [4, 2], move: "rush", prio: ["backMost", "lowestHp"] },
  troll: { name: "Toll Troll", cls: "Flailer", hp: 120, power: 11, speed: 8, face: "🧌", attack: { name: "Toll Smash", pattern: "sweep", mult: 0.9 }, home: [3, 0], move: "rush", prio: ["frontMost", "nearest"] },
  inspector: { name: "Guild Inspector", cls: "Brandisher", hp: 130, power: 11, speed: 9, face: "🧐", attack: { name: "Citation", pattern: "melee", mult: 1.1 }, home: [3, 1], move: "hold", prio: ["nearest", "highestPower"], skill: "shield" },
  rat: { name: "Sewer Rat Mob", cls: "Skulker", hp: 45, power: 8, speed: 12, face: "🐀", attack: { name: "Nibble", pattern: "melee", mult: 0.8 }, home: [4, 0], move: "rush", prio: ["lowestHp"] },
  dowser: { name: "Pond Muddler", cls: "Muddler", hp: 55, power: 11, speed: 10, face: "🪄", attack: { name: "Splash", pattern: "burst", mult: 0.8 }, home: [5, 1], move: "kite", prio: ["lowestHp", "nearest"] },
};

export const FORMATIONS = {
  brawl: { name: "Dockside Brawl", foes: ["brawler", "slinger"], scale: 1, lethal: false },
  rats: { name: "Rat Mob", foes: ["rat", "rat", "dowser"], scale: 0.9, lethal: false },
  toll: { name: "Toll Troll", foes: ["troll", "clerk"], scale: 1, lethal: false },
  guild: { name: "The Guild Inspection", foes: ["inspector", "clerk", "slinger"], scale: 1.1, lethal: false },
  smugglers: { name: "Smugglers' Cove", foes: ["smuggler", "smuggler"], scale: 1, lethal: false },
};

// Map: 13 nodes, 3 regions. x/y in 0..100. Node types: rest, event, battle, secret, landmark, gate.
export const REGIONS = { docks: "Moat Docks", market: "Market Row", under: "Undertown" };
export const NODES = {
  tavern: { type: "rest", region: "docks", x: 12, y: 62, name: "The Leaky Tankard", text: "Tavern. Rest, read the Classifieds, swap your party." },
  ferry: { type: "landmark", region: "docks", x: 30, y: 38, name: "Ferry Landing", text: "A hub. A banner reads: HAULIER SEEKS GENTLE EMPLOYMENT (a Haunt)." },
  customs: { type: "event", region: "docks", x: 34, y: 76, name: "Customs House", event: "customs", text: "A scene. Forms are in triplicate." },
  brawl: { type: "battle", region: "docks", x: 50, y: 52, name: "Dockside Brawl", battle: "brawl", text: "A battle against a Dock Brawler and a goblin slinger." },
  pier: { type: "secret", region: "docks", x: 18, y: 18, name: "Rowboat Under the Pier", event: "pier", hidden: true, text: "A secret. Someone left a stamp in a boat." },
  toll: { type: "gate", region: "docks", x: 62, y: 30, name: "Toll Gate", gate: { knack: ["Paperwork", "Meltdown"], item: "stamp" }, text: "Blocked. Opens with Paperwork, Meltdown, or a Stamp of Approval." },
  market: { type: "landmark", region: "market", x: 76, y: 44, name: "Market Square", text: "A hub. Swap your party here." },
  bakery: { type: "event", region: "market", x: 88, y: 24, name: "Bakery of Elevenses", event: "bakery", text: "A scene. Smells of toast and trouble." },
  guild: { type: "battle", region: "market", x: 90, y: 62, name: "Guildhall", battle: "guild", lead: true, text: "The Inspection. A lead: win here and the guild's toll falls." },
  dispute: { type: "event", region: "docks", x: 48, y: 14, name: "The Ferry Dispute", event: "dispute", lead: true, text: "The ferry operator vs. the guild. A lead: settle it with words." },
  drain: { type: "gate", region: "under", x: 62, y: 84, name: "Rusted Drain", gate: { knack: ["Sideways Door", "Back Door"], item: "ladle" }, text: "Blocked. Opens with Sideways Door, Back Door or a Soup Ladle." },
  cove: { type: "battle", region: "under", x: 80, y: 88, name: "Smugglers' Cove", battle: "smugglers", text: "Optional. Smugglers and a drain full of ducks." },
  rats: { type: "battle", region: "market", x: 70, y: 66, name: "Rat Mob", battle: "rats", text: "Optional battle on the way." },
};
export const EDGES = [
  ["tavern", "ferry"], ["tavern", "customs"], ["ferry", "brawl"], ["ferry", "pier"], ["customs", "brawl"],
  ["brawl", "toll"], ["toll", "market"], ["ferry", "dispute"], ["market", "bakery"], ["market", "guild"],
  ["market", "rats"], ["customs", "drain"], ["drain", "cove"], ["rats", "drain"],
];

// Events. option.req: {cls} | {knack} | {item}; option.dice: {need, bonus?} d6 roll; success/fail outcomes.
export const EVENTS = {
  customs: {
    title: "Customs House",
    text: "The clerk slides three forms across the desk. 'You'll need Permit A. For Permit A, Form A-bis. For A-bis, Permit A.'",
    options: [
      { label: "Fill the forms out honestly", out: { text: "Forty minutes later you hold a Permit. It is slightly damp.", item: "permit", xp: 10 } },
      { label: "Smash it", req: { cls: "Flailer" }, out: { text: "The desk is now two desks. The clerk files a complaint against the furniture. The way through is open.", item: "permit", reveal: "pier", xp: 15 } },
      { label: "Lift the keys", req: { cls: "Skulker" }, out: { text: "Nib has the clerk's keys, a ledger page, and a rumour about a boat under the pier.", item: "permit", reveal: "pier", xp: 15 } },
      { label: "Argue about the font", dice: { need: 4 }, win: { text: "The clerk is persuaded the font is illegal. Permit stamped in a rush.", item: "permit", reveal: "pier", xp: 20 }, lose: { text: "The clerk is persuaded your font is illegal. The Permit comes with a fine.", item: "permit", xp: 5, dignity: -15 } },
    ],
  },
  pier: {
    title: "Rowboat Under the Pier",
    text: "A rowboat sits in the mud, and in the rowboat, wedged under a bench, sits a Stamp of Approval.",
    options: [{ label: "Take the stamp", out: { text: "The Stamp of Approval is yours. It approves things quite vigorously.", item: "stamp", xp: 20 } }],
  },
  bakery: {
    title: "Bakery of Elevenses",
    text: "The baker has run out of flour. The nearby guild has run out of patience. A line is forming.",
    options: [
      { label: "Buy a bun and listen", out: { text: "Between bites, you hear the Inspector means to close the ferry. The baker gives you a Soup Ladle for luck.", item: "ladle", xp: 10 } },
      { label: "Hold the door until the crowd has passed", req: { cls: "Brandisher" }, out: { text: "Order restored. The baker names a loaf after you. A guard's rota changes: the Guildhall will be less guarded.", flag: "guardsDown", item: "ladle", xp: 15 } },
      { label: "Heckle the guild", dice: { need: 4 }, win: { text: "The crowd laughs. The Inspector is rattled and arrives to the Guildhall flustered.", flag: "flustered", xp: 20 }, lose: { text: "The crowd does not laugh. You are asked to leave.", xp: 5 } },
    ],
  },
  dispute: {
    title: "The Ferry Dispute",
    text: "Operator Wynn and the guild's Inspector both claim the ferry. Wynn is willing to settle if someone brings a signed Permit.",
    needs: "permit",
    options: [
      { label: "Hand over the Permit", req: { item: "permit" }, out: { text: "Wynn reads the Permit twice, signs it and gives the guild a polite stare. The ferry stays open. The guild withdraws, grumbling.", victory: "Settled by paper." } },
      { label: "Read the Classifieds aloud as a peace offering", dice: { need: 5 }, win: { text: "An unnatural calm falls. The guild agrees to a toll holiday.", victory: "Settled by gossip." }, lose: { text: "Nobody listens. The Inspector doubles the toll.", xp: 5, dignity: -10 } },
    ],
  },
};
export const ITEMS = {
  permit: "Permit A (damp)",
  stamp: "Stamp of Approval",
  ladle: "Soup Ladle of Passage",
};
