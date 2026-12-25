import { BESTIARY, BOSS_MOVES } from "./bestiary.js";
import { TRICKS } from "./tricks.js";
import { BOSS_ULTS, BOSS_TURNS } from "./bosses.js";

// Foes. behaviour is used on delve maps. boss halves control; immune lists statuses it ignores.
export const FOES = {
  brawler: { name: "Dock Brawler", cls: "Brandisher", role: "Damage", face: "🥊", hp: 80, power: 9, speed: 9, attack: { name: "Haymaker", shape: "touch", mult: 1.1 }, home: [3, 2], move: "stepup", prio: ["nearest", "lowestHp"], behavior: "chaser" },
  slinger: { name: "Goblin Intern", cls: "Plinker", role: "Debuff", face: "🪨", hp: 50, power: 9, speed: 11, attack: { name: "Pebble", shape: "arc", mult: 0.9, rider: { status: "dazzle" } }, home: [5, 0], move: "kite", prio: ["lowestHp"], behavior: "wanderer" },
  clerk: { name: "Customs Clerk", cls: "Poker", role: "Control", face: "📎", hp: 55, power: 8, speed: 8, attack: { name: "Form 27-B", shape: "pole", mult: 1.0 }, home: [3, 1], move: "hold", prio: ["nearest"], behavior: "sentry" },
  netter: { name: "Frog Netter", cls: "Poker", role: "Control", face: "🐸", hp: 60, power: 9, speed: 10, attack: { name: "Net Throw", shape: "line", mult: 0.8, rider: { status: "root" } }, home: [4, 1], move: "hold", prio: ["nearest"], behavior: "sentry" },
  brute: { name: "Marsh Brute", cls: "Flailer", role: "Damage", face: "🐗", hp: 100, power: 11, speed: 7, attack: { name: "Gore", shape: "touch", mult: 1.2 }, home: [3, 1], move: "rush", prio: ["nearest"], behavior: "heavy" },
  toad: { name: "Bog Muddler", cls: "Muddler", role: "Control", face: "🐸", hp: 55, power: 10, speed: 10, attack: { name: "Splash", shape: "burst", min: 1, max: 3, mult: 0.7, rider: { status: "slow" } }, home: [5, 1], move: "kite", prio: ["lowestHp", "nearest"], behavior: "wanderer" },
  mimic: { name: "Mimic Cousin", cls: "Skulker", role: "Hybrid", face: "📦", hp: 70, power: 11, speed: 11, attack: { name: "Chomp", shape: "touch", mult: 1.1, rider: { status: "silence" } }, home: [4, 2], move: "rush", prio: ["backMost", "lowestHp"], behavior: "ambusher" },
  piglet: { name: "Greased Piglet", cls: "Galloper", role: "Damage", face: "🐖", hp: 40, power: 6, speed: 13, attack: { name: "Squeal", shape: "touch", mult: 0.7 }, home: [4, 0], move: "kite", prio: ["nearest"], behavior: "skittish" },
  troll: { name: "Toll Troll", cls: "Flailer", role: "Damage", face: "🧌", hp: 215, power: 15, speed: 8, boss: true, immune: ["silence"], attack: { name: "Toll Smash", shape: "sweep", mult: 0.9 }, ult: { id: "tollhike", name: "Toll Hike", cd: 9, open: 3, text: "Smashes the row ahead and [[Weaken]]s it." }, home: [4, 1], move: "rush", prio: ["frontMost", "nearest"], behavior: "boss" },
  inspector: { name: "Guild Inspector", cls: "Brandisher", role: "Tank", face: "🧐", hp: 125, power: 10, speed: 9, boss: true, attack: { name: "Citation", shape: "touch", mult: 1.1 }, home: [3, 1], move: "hold", prio: ["nearest", "highestPower"], behavior: "boss" },
  // Crypt of Mild Regret. Each has its own cut-out in media/foes.
  bat: { name: "Cardigan Bat", art: true, cls: "Skulker", role: "Damage", face: "🦇", hp: 52, power: 9, speed: 13, attack: { name: "Tutting Bite", shape: "touch", mult: 0.95 }, home: [4, 0], move: "rush", prio: ["backMost", "lowestHp"], behavior: "chaser" },
  memo: { name: "Ghost Clerk", art: true, cls: "Plinker", role: "Debuff", face: "👻", hp: 46, power: 9, speed: 10, attack: { name: "Flying Memo", shape: "arc", mult: 0.9, effect: "cards", rider: { status: "mark" } }, home: [5, 2], move: "kite", prio: ["unmarked", "lowestHp"], behavior: "wanderer" },
  skeleton: { name: "Union Skeleton", art: true, cls: "Brandisher", role: "Tank", face: "💀", hp: 92, power: 9, speed: 8, attack: { name: "List of Demands", shape: "touch", mult: 1.05, effect: "bash" }, home: [3, 1], move: "stepup", prio: ["nearest"], behavior: "sentry" },
  drowned: { name: "Drowned Netter", art: true, cls: "Poker", role: "Control", face: "🐸", hp: 62, power: 9, speed: 9, attack: { name: "Wet Floor", shape: "pole", mult: 0.9, effect: "shuffle", rider: { status: "slow" } }, home: [4, 1], move: "hold", prio: ["nearest"], behavior: "wanderer" },
  gargoyle: { name: "Garden Gargoyle", art: true, cls: "Flailer", role: "Damage", face: "🗿", hp: 118, power: 11, speed: 6, attack: { name: "Bad Back", shape: "sweep", mult: 1.0, effect: "bash" }, home: [3, 1], move: "stepup", prio: ["nearest"], behavior: "heavy" },
  librarian: { name: "The Late Librarian", art: true, cls: "Muddler", role: "Control", face: "📖", hp: 170, power: 11, speed: 9, boss: true, immune: ["silence"], attack: { name: "Sharp Shush", shape: "burst", min: 1, max: 3, mult: 0.7, effect: "hex", rider: { status: "weaken" } }, ult: { id: "overdue", name: "Long Overdue", cd: 8, open: 3, band: "#48e0a4", text: "Fines everyone within 4 and [[Silence]]s them." }, home: [4, 1], move: "hold", prio: ["nearest", "highestPower"], behavior: "boss" },
  // The Printing House. Paper copies of townspeople: `look` borrows a hero's figure, printed in newsprint.
  typo: { name: "Living Typo", look: "griselda", cls: "Muddler", role: "Control", face: "✎", hp: 60, power: 10, speed: 10, attack: { name: "Misprint", shape: "burst", min: 1, max: 3, mult: 0.55, effect: "typo", rider: { status: "dazzle" } }, home: [5, 1], move: "kite", prio: ["lowestHp", "nearest"], behavior: "wanderer" },
  extra: { name: "Special Edition", look: "lance", cls: "Galloper", role: "Damage", face: "!", hp: 66, power: 10, speed: 13, attack: { name: "Read All About It", shape: "touch", mult: 1.0 }, home: [4, 0], move: "rush", prio: ["backMost", "nearest"], behavior: "chaser" },
  redpen: { name: "Red Pen", look: "hem", cls: "Poker", role: "Control", face: "✗", hp: 72, power: 10, speed: 9, attack: { name: "Strike Out", shape: "pole", mult: 0.95, rider: { status: "weaken" } }, home: [4, 1], move: "hold", prio: ["nearest"], behavior: "sentry" },
  knight: { name: "Proof Knight", look: "reginald", cls: "Brandisher", role: "Tank", face: "♞", hp: 88, power: 9, speed: 8, attack: { name: "Bold Type", shape: "touch", mult: 1.1, effect: "bash" }, home: [3, 1], move: "stepup", prio: ["nearest"], behavior: "sentry" },
  columnist: { name: "Gossip Columnist", look: "viola", cls: "Plinker", role: "Debuff", face: "✉", hp: 48, power: 9, speed: 11, attack: { name: "I Heard That", shape: "arc", mult: 0.9, effect: "cards", rider: { status: "mark" } }, home: [5, 2], move: "kite", prio: ["unmarked", "lowestHp"], behavior: "wanderer" },
  editor: { name: "The Final Draft", look: "leader", cls: "Brandisher", role: "Damage", face: "✦", hp: 230, power: 14, speed: 10, boss: true, immune: ["silence"], attack: { name: "Correction", shape: "sweep", mult: 0.95 }, ult: { id: "deadline", name: "Deadline", cd: 8, open: 3, band: "#f4ead0", text: "Hits everyone within 4 and [[Mark]]s them." }, home: [4, 1], move: "hold", prio: ["nearest", "highestPower"], behavior: "boss" },
};
// Inherit targeting and attack shape, with independent stats and localized moves.
BESTIARY.forEach(([key,name,,style],i)=>{
  const base=FOES[style], move=BOSS_MOVES[key], boss=!!move;
  FOES[key]={...base, name, art:true, boss, attack:{...base.attack,...(move && {name:move[0],rider:{status:move[2]},effect:move[3]})},
    hp:boss ? 135+i%7*6 : base.hp-6+i%13,
    speed:base.speed+i%3-1, power:base.power+(boss?3:Math.floor(i/3)%3-1),
    ...(boss && {behavior:"boss",immune:["silence"],home:[4,1]})
  };
});
for(const [id,f] of Object.entries(FOES)) f.skill=TRICKS[id] ? {...TRICKS[id],open:f.speed<9?1:2} : null; // bosses have none; slow creatures start sooner, or the fight ends first
for(const id of Object.keys(BOSS_TURNS)) { FOES[id].ult??=BOSS_ULTS[id]; FOES[id].turn=BOSS_TURNS[id]; }

export const FORMATIONS = {
  brawl: { name: "Dockside Brawl", foes: ["brawler", "slinger"], lvl: 1 },
  frogs: { name: "Frog Patrol", foes: ["netter", "toad"], lvl: 1 },
  brutes: { name: "Marsh Brutes", foes: ["brute", "slinger"], lvl: 2 },
  mimic: { name: "Not a Chest", foes: ["mimic"], lvl: 1 },
  piglet: { name: "Piglet Chase", foes: ["piglet"], lvl: 1 },
  boss: { name: "The Toll Troll", foes: ["troll", "netter", "slinger"], lvl: 2 },
  captors: { name: "Frog Captors", foes: ["netter", "netter"], lvl: 1 },
};

