import { STORIES, CHARACTERS } from "../data.js";

import { rewards } from "../content/rewards.js";
import { line, stage } from "./petition.js";

// A duplicate permit or a fully charged bonus would otherwise waste the choice.
function prize(j, key) {
  const r=rewards[key];
  const full=r.heal>0 && [j.main,...j.party].every(k=>(j.hp[k]??1)>=1);
  if (full || (r.item && j.items.includes(r.item)) || (r.sight && j.sight) || (r.charge && j.charge)) return rewards.drill;
  return r;
}

// Preview returns only the public scene and available actions.
export function scene(state, id) {
  const j = state.J, arc = STORIES[id], past = state.petitions?.[id]?.picks ?? [];
  if (arc && stage(state,id)===3) return null;
  const event = arc?.events[past.length];
  if (!event) return null;
  const prior = past.length ? arc.events[past.length-1].choices[past.at(-1)].result : "";
  return {
    step:past.length, title:event.title, text:event.text, prior,
    options:event.choices.map(c=>({label:c.label, reward:prize(j,c.reward).label}))
  };
}

export function decide(state, id, step, index) {
  const j=state.J, arc=STORIES[id];
  if (!j?.main || j.over || j.encounter || j.loc!=="town" || !arc) return null;
  // A scene plays only for the tracked quest line, at its meeting place, once the deed is done.
  const at=stage(state,id);
  if (state.petition!==id || (at!==0 && at!==2) || j.node!==(at===0?line(id).meet:line(id).final) ||
      (state.petitions[id].picks.length)!==step) return null;
  const choice=arc.events[step]?.choices[index];
  if (!choice || !Number.isInteger(index) || !Number.isInteger(step)) return null;
  const reward=prize(j,choice.reward);
  if (!reward) throw Error("Unknown reward "+choice.reward);
  const picks=state.petitions[id].picks;
  picks.push(index);
  j.watch++;
  if (reward.item && !j.items.includes(reward.item)) j.items.push(reward.item);
  if (reward.charge) j.charge=reward.charge;
  if (reward.sight) j.sight=reward.sight;
  const complete=step+1===arc.events.length;
  if (complete) {
    if (!state.unlocked.includes(id)) state.unlocked.push(id);
    state.endings ??= {};
    state.endings[id]=[...picks];
    state.petition=null;
    if (![j.main,...j.party,...j.bench,...j.deceased,...state.wary].includes(id)) {
      j.cands=j.cands.filter(c=>c.key!==id);
      j.bench.push(id);
    }
  }
  for (const k of [j.main,...j.party]) {
    if (reward.heal) j.hp[k]=Math.min(1, Math.max(.15,(j.hp[k]??1)+reward.heal));
    if (reward.xp) j.xp[k]=(j.xp[k]??0)+reward.xp;
  }
  return {complete, text:choice.result, hero:CHARACTERS[id].name, reward:reward.label};
}
