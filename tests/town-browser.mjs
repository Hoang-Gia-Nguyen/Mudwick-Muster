// On a phone a tapped place opens right above the dock, in reach of the thumb, and the map stays in sight.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open } from "./play.mjs";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try { for(const [width,height,lang] of [[375,667,"vi"],[320,640,"en"],[390,844,"vi"],[1280,800,"vi"]]) {
  const {p,click,count,look,done}=await open(b,{width,height,lang}), phone=width<641; await click("town");
  assert.equal(await p.locator("#place").isVisible(),!phone,"nothing is open until a place is tapped");
  for(const id of ["library","inn","square","newsroom","customs","tavern","ferry","marsh","brawl"]) {
    await click("sel",`[data-id="${id}"]`); await p.waitForTimeout(300);
    const r=await p.evaluate(()=>{ const box=s=>document.querySelector(s)?.getBoundingClientRect(), a=box("#place [data-act=saga],#place [data-act=personal],#place [data-act=petition],#place [data-act=go]"), m=box(".atlas"), s=box("#place"), h=box("header"), d=box("#dock"); return {act:a&&[a.top,a.bottom],map:[m.top,m.bottom],sheet:[s.top,s.bottom],head:h.bottom,dock:d.top,wide:document.documentElement.scrollWidth-innerWidth,tip:getComputedStyle(document.querySelector(".landmark.chosen .landmark-tip")).visibility}; });
    assert.equal(r.tip,"hidden"); assert(r.wide<=0,id+" "+r.wide);
    if(phone) { assert(Math.abs(r.sheet[1]-r.dock)<2,`${id} sits on the dock ${r.sheet} ${r.dock}`); assert(r.map[0]>=r.head-2 && r.map[1]<=r.sheet[0]+2,`${width} ${id} map in sight ${JSON.stringify(r)}`); if(id!=="ferry") assert(r.act && r.act[0]>=r.sheet[0] && r.act[1]<=r.dock,`${width} ${id} ${JSON.stringify(r)}`); }
    if(["library","brawl"].includes(id)) await look("town-"+id);
  }
  if(phone) { await click("unsel"); assert.equal(await p.locator("#place").isVisible(),false); await look("town-closed"); await click("sel",'[data-id="inn"]'); }
  await done(); } console.log("Town: a tapped place opens above the dock, map in sight OK"); } finally { await b.close(); }
