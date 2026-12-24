// Recruit quest line (docs/funny-fantasy.md, "Petitions"): meet, prove yourself in the
// world (either of two routes), meet again. Progress is kept across journeys.
import { STORIES } from "../data.js";

export const LINES = {
  "Harbour Crew":   { meet:"tavern",  final:"ferry",   goals:["brawl","chest"] },
  "Market Guild":   { meet:"tavern",  final:"customs", goals:["customs","chest"] },
  "Royal Academy":  { meet:"inn",     final:"customs", goals:["customs","kill"] },
  "Wildwood Circle":{ meet:"ferry",   final:"inn",     goals:["kill","brawl"] },
  "Palace Guard":   { meet:"customs", final:"brawl",   goals:["brawl","kill"] }
};
export const line = id => LINES[STORIES[id]?.guild];

// 0 meet, 1 deed, 2 final meeting, 3 done. Heroes unlocked before quest lines existed are done.
export function stage(state, id) {
  const p=state.petitions?.[id];
  if (!p) return state.unlocked.includes(id) ? 3 : 0;
  if (p.picks.length>=STORIES[id].events.length) return 3;
  return p.picks.length===0 ? 0 : p.deed ? 2 : 1;
}
export const placeOf = (state, id) => [line(id).meet, null, line(id).final, null][stage(state,id)];

// One tracked quest line at a time. Accepting a finished one starts it over.
export function accept(state, id) {
  if (!STORIES[id]) return false;
  state.petitions ??= {};
  if (!state.petitions[id] || stage(state,id)===3) state.petitions[id]={picks:[]};
  state.petition=id;
  return true;
}

// Report something the party did. Returns the hero id when it completes the active deed.
export function notify(state, deed) {
  const id=state.petition;
  if (!id || stage(state,id)!==1 || !line(id).goals.includes(deed)) return null;
  state.petitions[id].deed=true;
  return id;
}
