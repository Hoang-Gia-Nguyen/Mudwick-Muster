import { skills, ultimates } from "../content/abilities.js";
import { rewards } from "../content/rewards.js";
import { CLASSES, weapons, ROLES, STATUS, SHAPES } from "../content/rules.js";

function buildHero(h) {
  const {id, name, cls, role, hp, power, speed, attack, status, skill, ult, bio, talent} = h;
  if (![name,attack,bio,talent].every(v=>typeof v==="string" && v.trim()) || !weapons[cls] || !ROLES[role] || !skills[skill] || !ultimates[ult] ||
      !STATUS[status] || STATUS[status].kind === "buff" ||
      ![hp,power,speed].every(n=>Number.isInteger(n) && n>0)) throw Error("Invalid build for "+id);
  const [shape, mult, effect, move] = weapons[cls];
  const ranged = move==="kite";
  return {
    name, cls, role, hp, power, speed, color:CLASSES[cls].color,
    portrait:`media/recruits/${id}.webp`,
    blurb:bio, knack:talent, terms:`${attack} applies ${STATUS[status].name} on damage.`,
    attack:{name:attack, shape, mult, effect, rider:{status}, text:`${SHAPES[shape].name}. Inflicts [[${STATUS[status].name}]].`},
    skill:skills[skill], ult:ultimates[ult],
    styles:[
      {name:ranged?"Keep distance":"Vanguard", move, home:[ranged?0:2,1], prio:["nearest","lowestHp"], variant:"a", note:ranged?"Keep out of reach.":"Engage the closest enemy."},
      {name:ranged?"Crossfire":"Hunt", move:ranged?"hold":"rush", home:[1,0], prio:["lowestHp","marked"], variant:"b", note:ranged?"Close into range and finish wounded targets.":"Rush wounded enemies first."}
    ]
  };
}

// A guild packs its recruits and their narrative arcs together. Keys survive reordering.
export function compileCatalog(founders, hints, guilds) {
  const CHARACTERS={...founders}, UNLOCK_HINT={...hints}, STORIES={};
  for (const guild of guilds) for (const h of guild.members) {
    if (!/^[a-z][a-z0-9_-]+$/.test(h.id) || h.id in CHARACTERS) throw Error("Duplicate or invalid hero "+h.id);
    if (!h.events?.length || !h.events.every(e=>e.title && e.text && e.choices?.length>=2 &&
        e.choices.every(c=>c.label && c.result && Object.hasOwn(rewards,c.reward)))) {
      throw Error("Incomplete story or invalid reward for "+h.id);
    }
    CHARACTERS[h.id]=buildHero(h);
    UNLOCK_HINT[h.id]=guild.name+" · "+h.events[0].title;
    STORIES[h.id]={guild:guild.name, events:h.events};
  }
  return { CHARACTERS, UNLOCK_HINT, STORIES };
}
