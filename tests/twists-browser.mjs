// The second fight of a stage has its own situation: told before the fight, seen on the field, and played to the end.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open, strong, team } from "./play.mjs"; import { ORDER } from "../proto/engine/areas.js"; import { TWISTS } from "../proto/content/traits.js";
const b=await chromium.launch({executablePath:process.env.CHROMIUM}), kinds=Object.keys(TWISTS);
try { for(const [n,id,width,height,lang] of [[0,"reeds",375,667,"vi"],[1,"lotus",320,640,"en"],[2,"mill",375,667,"vi"],[3,"duckkeep",375,667,"en"],[3,"duckkeep",1280,800,"vi"]]) {
  const {p,click,errors,fight,state,look,done}=await open(b,{width,height,lang,change:s=>{ team(s,["hilda","chester","bardolph"]); strong(s,900); s.stages=Object.fromEntries(ORDER.slice(0,n).map(x=>[x,[1]])); }});
  await click("areas"); await click("enterstage"); assert.equal(await p.locator(".heads.trait").count(),0,"the first fight is an ordinary one"); const first=(await state()).J.encounter.foes;
  await fight(); await click("prize"); if(await p.locator("[data-act=visit]:visible").count()) await click("visit"); await p.locator('[data-act="fight"]').waitFor();
  const e=(await state()).J.encounter, twist=TWISTS[kinds[n]]; assert.equal(e.trait,kinds[n]); assert(e.foes.some(k=>!first.includes(k)),"somebody new"); assert(!e.chief);
  assert((await p.locator(".heads.trait").innerText()).includes(twist.name[lang==="vi"?1:0])); assert.equal(await p.locator(".u.foe .trait-tag").count(),e.foes.length); assert.equal(e.foes.length,kinds[n]==="giant"?1:n<2&&kinds[n]!=="pack"?2:3);
  // No style name is torn apart in the middle of a word it could have kept whole.
  assert(await p.locator('[data-act="swapstyle"] b').evaluateAll(l=>l.filter(b=>b.offsetParent).every(b=>{ const r=document.createRange(), n=b.lastChild, at=n.data.lastIndexOf(" ")+1; r.setStart(n,at); r.setEnd(n,n.length); return r.getClientRects().length===1; })),"whole words");
  const box=await p.locator('[data-act="fight"]').boundingBox(); assert(box.y+box.height<=height); await p.waitForTimeout(1300); await look("twist-"+kinds[n]);
  if(kinds[n]==="giant") { const tall=s=>p.locator(s).first().evaluate(x=>x.getBoundingClientRect().height); assert(await tall(".u.foe .fig>*")>1.2*await tall(".u.ally .fig>*"),"drawn bigger"); }
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)); await fight(); assert.deepEqual(errors,[]); await done(); }
  console.log("Second fights: asleep, family, ambush and giant OK"); } finally { await b.close(); }
