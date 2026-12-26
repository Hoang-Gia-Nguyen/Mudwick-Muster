// On a phone every fighter's name can be read: no other fighter over it, no neighbour's name across it, and the warning number stays visible.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open, stage, strong, team } from "./play.mjs";
const b=await chromium.launch({executablePath:process.env.CHROMIUM}); let names=0;
const fights=[[["toad","netter","slinger"],["hilda","chester","bardolph"]],[["troll","brute","toad"],["reginald","griselda","nell"]],[["brute","netter","troll"],["reginald","hilda","griselda"]]];
try{ for(const width of [390,320]) {
  const {p,click,stop,done}=await open(b,{width,quiet:true});
  const look=async where=>{ const r=await p.evaluate(()=>{ const box=e=>e.getBoundingClientRect(), hit=(a,b)=>Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)), out=[], stage=box(document.querySelector("#stagebox"));
      const covered=(e,own)=>{ const q=box(e); let c=0; for(let i=1;i<8;i++) for(let y=1;y<4;y++) { const top=document.elementsFromPoint(q.left+q.width*i/8,q.top+q.height*y/4).find(x=>x.closest(".u")); if(top && !own.contains(top)) c++; } return c/21; };
      const us=[...document.querySelectorAll(".u:not(.dead)")];
      for(const [i,u] of us.entries()) { const n=u.querySelector(".nm"), q=box(n), t=n.innerText; if(covered(n,u)>.1) out.push(t+" is covered"); if(q.left<stage.left-1||q.right>stage.right+1) out.push(t+" leaves the field"); if(n.scrollWidth>n.clientWidth+2) out.push(t+" is too wide");
        for(const o of us.slice(i+1)) if(hit(q,box(o.querySelector(".nm")))>.06*q.width*q.height) out.push(t+" meets "+o.innerText); const w=u.querySelector(".threat"); if(w && covered(w,u)>.3) out.push(t+" warning is covered"); }
      return {out,n:us.length}; }); names+=r.n; assert.deepEqual(r.out,[],`${width} ${where}`); };
  for(const [i,[foes,party]] of fights.entries()) {
    await stop("fight",foes,{},s=>{ team(s,party); strong(s,400); s.settings.speed=2; }); await p.locator('[data-act="fight"]').waitFor(); await p.waitForTimeout(700);
    if(process.env.SHOTS) await p.screenshot({path:`${process.env.SHOTS}/names-${width}-${i}.png`}); await look("setup "+i); await click("fight");
    for(let n=0;n<8;n++) { await p.waitForTimeout(500); if(!await p.locator('[data-act="stopb"]').count()) break; if(await p.locator(".unleashed,.cutin.on").count()) continue; await look("fight "+i); } }
  await done(); } assert(names>150,String(names)); console.log("Names on a phone can be read OK",names); } finally { await b.close(); }
