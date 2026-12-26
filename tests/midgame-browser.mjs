// Level 10: the way to Advance is at the top of town, for each hero in turn. The guild list says who everyone is.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open, stage, strong, team } from "./play.mjs";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try{ for(const [width,lang] of [[390,"vi"],[1280,"en"],[320,"vi"]]) {
  const {p,click,state:S,edit,look,done}=await open(b,{width,lang}); await click("heroes");
  assert.equal(await p.locator(".rise").count(),0,"nobody is ready at level 1");
  await edit(s=>{ for(const k of [s.J.main,...s.J.party]) s.J.xp[k]=960; }); await click("heroes");
  assert.equal(await p.locator(".slot .rise").count(),3); assert(await p.locator("#dock .dot, #dock [class*=dot]").count(),"the dock says so too"); await look("rise");
  for(let left=3;left>0;left--) { await p.locator(".slot:has(.rise)").first().click(); const k=await p.locator(".advance-call").getAttribute("data-k"); await click("advance"); await click("ascend"); while(await p.locator("dialog[open]").count()) { await click("closedlg"); await p.waitForTimeout(150); } assert.notEqual((await S()).advances[k],undefined); assert.equal(await p.locator(".slot .rise").count(),left-1); }
  await click("town"); await click("board"); const rows=p.locator(".postings button"), said=await p.locator(".postings em").allTextContents(); assert.equal(await rows.count(),10); assert.equal(new Set(said).size,10,"ten different introductions"); assert(said.every(x=>x.length>15)); if(lang==="vi") assert(said.every(x=>/[à-ỹđ]/i.test(x)),"introductions in Vietnamese");
  if(width<700) assert(await rows.nth(1).evaluate(e=>e.getBoundingClientRect().bottom<innerHeight),"two heroes in sight at once"); await look("guild");
  await done(); } console.log("Advance call and guild introductions OK"); } finally { await b.close(); }
