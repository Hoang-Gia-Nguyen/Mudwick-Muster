// After the main story the town names one big goal that fits the party, and one press leads to it.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open, stage, strong, team } from "./play.mjs"; import { ORDER } from "../proto/engine/areas.js";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try{ for(const width of [390,320]) {
  const {p,click,edit,look,done}=await open(b,{width});
  for(const [name,xp,done_,id,tier] of [["road",1200,{to:7,tiers:0},"coral",0],["hard",2700,{to:35,tiers:0},"reeds",1],["mad",6950,{to:35,tiers:2},"reeds",3]]) {
    await edit(s=>{ s.saga={at:3,step:0,picks:[0,0,0],clips:0}; s.cup=10; s.stages=Object.fromEntries(ORDER.slice(0,done_.to).map(id=>[id,Array(done_.tiers+1).fill(1)])); s.readEndings=Object.fromEntries(s.unlocked.map(k=>[k,1])); strong(s,xp); }); await click("town"); await look("end-"+name);
    await click("ledger"); assert(await p.locator(".strand.pick").count()); await look("end-ledger-"+name); await p.locator(".strand").nth(1).click(); await p.locator(".stage-panel").waitFor();
    assert.equal(await p.locator(".stage-node.on").getAttribute("data-k"),id,name); if(tier) assert.equal(await p.locator(".tiers .on").getAttribute("data-i"),String(tier)); assert(await p.locator('[data-act="enterstage"]').isEnabled());
  } await done(); } console.log("After the story: one fitting big goal, one press away OK"); } finally { await b.close(); }
