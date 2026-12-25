import { catchUp } from "./levels.js";
const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// Three random unlocked, non-Wary characters, seeded so a reload shows the same three.
export function draw(state, main=null) {
  const random=rng(main ? state.J.seed ^ 0x9e37 : state.J.seed);
  const pool=state.unlocked.filter(k=>k!==main && !state.wary.includes(k));
  for (let i=pool.length-1;i>0;i--) {
    const j=Math.floor(random()*(i+1));
    [pool[i],pool[j]]=[pool[j],pool[i]];
  }
  return pool.slice(0,3);
}

export function recruit(j,id,swap) {
  if (!j?.main || j.loc!=="town" || j.over || j.encounter || j.deceased.includes(id) ||
      j.party.includes(id) || j.main===id) return false;
  if (!j.bench.includes(id) && !j.cands.some(c=>c.key===id && c.at===j.node)) return false;
  if (swap ? !j.party.includes(swap) : j.party.length>=2) return false;
  j.cands=j.cands.filter(c=>c.key!==id);
  j.bench=j.bench.filter(k=>k!==id);
  if (swap) {
    j.party[j.party.indexOf(swap)]=id;
    j.bench.push(swap);
  } else j.party.push(id);
  catchUp(j,id);
  return true;
}
