import { STORIES, CHARACTERS } from "../data.js";

import { rewards } from "../content/rewards.js";
import { line, stage } from "./petition.js";
import { catchUp } from "./levels.js";
import { teamOf } from "./squad.js";

// A duplicate permit or a fully charged bonus would otherwise waste the choice.
function prize(j, key) {
  const r=rewards[key];
  return (r.item && j.items.includes(r.item)) || (r.prep && j.prep) || (r.charge && j.charge) ? rewards.drill : r;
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
  if (!j || j.delve || j.encounter || j.loc!=="town" || !arc) return null;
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
  if (reward.prep) j.prep=reward.prep;
  const complete=step+1===arc.events.length;
  if (complete) {
    if (!state.unlocked.includes(id)) state.unlocked.push(id);
    state.endings ??= {};
    state.endings[id]=[...picks];
    state.petition=null;
    catchUp(j,id);
  }
  for (const k of teamOf(j)) if (reward.xp) j.xp[k]=(j.xp[k]??0)+reward.xp;
  return {complete, text:choice.result, hero:CHARACTERS[id].name, reward:reward.label};
}
