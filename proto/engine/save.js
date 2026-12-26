import { convertXp } from "./levels.js";
import { catchUp } from "./errands.js";
import { STARTERS } from "../content/founders.js";
import { moveIn } from "./frame.js";

const KEY="dm2";
const defaults={cutin:"full",camera:true,lang:"en",speed:1};

export function load(storage=localStorage) {
  const raw=storage.getItem(KEY);
  const state=raw ? JSON.parse(raw) : {
    seed:(Date.now()%1e9)|1, unlocked:[...STARTERS], history:[], journeys:0, J:null
  };
  if (!Array.isArray(state.unlocked) || !Array.isArray(state.history) || state.version>2) {
    throw Error("Unsupported Mudwick save");
  }
  // A first visit follows the browser language; afterwards the player's own choice is kept.
  const lang=globalThis.document && /^vi\b/i.test(globalThis.navigator?.language??"") ? "vi" : "en";
  state.settings={...defaults,...(raw?{}:{lang}),...state.settings};
  state.endings ??= {};
  state.advances ??= {};
  // Callings used to be shared by class. Picks made then are set aside so each hero can choose again once.
  if (state.callings!==2) {
    if (Object.keys(state.advances).length) { state.oldAdvances=state.advances; state.advances={}; }
    state.callings=2;
  }
  state.saga ??= {at:0,step:0,picks:[],clips:0};
  state.falls ??= {at:0,gift:null};
  state.bonds ??= {};
  state.told ??= {};
  state.cup ??= 0;
  if (state.J) {
    state.J.stories ??= {};
    // Levels cost more than they used to. A journey already under way keeps the levels it earned.
    if (!state.J.curve) { for (const k of Object.keys(state.J.xp ?? {})) state.J.xp[k]=convertXp(state.J.xp[k]); state.J.curve=2; }
  }
  // Half-finished guild stories from before quest lines keep their first choice.
  state.petitions ??= Object.fromEntries(Object.entries(state.J?.stories ?? {})
    .filter(([id,picks])=>picks.length===1 && !state.unlocked.includes(id))
    .map(([id,picks])=>[id,{picks:[...picks]}]));
  moveIn(state);
  catchUp(state);
  state.version=2;
  return state;
}

export function save(state,storage=localStorage) {
  storage.setItem(KEY,JSON.stringify(state,(_,v)=>v instanceof Set ? [...v] : v));
}
