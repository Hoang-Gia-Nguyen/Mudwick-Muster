import test from "node:test";
import assert from "node:assert/strict";
import { DARES, openDare, dareAt, dareStars, seal, sealOf } from "../proto/engine/dares.js";
import { REGIONS } from "../proto/engine/regions.js";
const fresh=(history=[],over={})=>({history,J:{...over}});
test("dares open one after another, only where the place was cleared",()=>{
  const s=fresh(); assert.equal(openDare(s,"marsh"),0); assert.equal(dareAt(s,"marsh",1),null);
  s.history.push({win:true,route:"bridge"}); assert.equal(openDare(s,"marsh"),1); assert.equal(openDare(s,"regret"),0); assert.equal(dareAt(s,"marsh",2),null);
  for(const d of DARES) { s.J.dare={at:"marsh",tier:d.tier}; assert(dareAt(s,"marsh",d.tier)); assert(seal(s)); assert(!seal(s)); assert.equal(sealOf(s,"marsh"),d.tier); }
  assert.equal(openDare(s,"marsh"),3); s.J.daily="2026-12-26"; assert.equal(openDare(s,"marsh"),0);
});
test("stars only for a win, odd values are ignored, every place has a name",()=>{
  assert.equal(dareStars({dare:{at:"marsh",tier:2}}),0); assert.equal(dareStars({over:{win:true},dare:{at:"marsh",tier:2}}),400); assert.equal(dareStars({over:{win:true}}),0);
  const s=fresh([{win:true}]); for(const t of [0,-1,1.5,NaN,"1",9]) assert.equal(dareAt(s,"marsh",t),null);
  for(const [id,r] of Object.entries(REGIONS)) if(!r.art) { assert.equal(openDare(fresh([{win:true,route:id==="marsh"?undefined:id}]),id),1,id); }
  assert.equal(openDare(fresh([{win:true}]),"reeds"),0); assert.equal(openDare(fresh([{win:true,route:"reeds"}]),"marsh"),0);
});
