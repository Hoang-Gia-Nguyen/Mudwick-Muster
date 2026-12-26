// On a phone every fighter's name can be read: no other fighter over it, no neighbour's name across it, and the warning number stays visible.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { road } from "./road.mjs";
const b=await chromium.launch({executablePath:process.env.CHROMIUM}); let names=0;
const fights=[[["toad","netter","slinger"],["hilda","chester","bardolph"]],[["troll","brute","toad"],["reginald","griselda","nell"]],[["brute","netter","troll"],["reginald","hilda","griselda"]]];
try{ for(const width of [390,320]) {
  const p=await (await b.newContext({viewport:{width,height:844},locale:"vi-VN",reducedMotion:"reduce"})).newPage(), errors=[]; p.setDefaultTimeout(9000); p.on("pageerror",e=>errors.push(e.message)); const click=(a,s="")=>p.locator(`[data-act="${a}"]${s}:visible`).first().click();
  await p.goto(process.env.GAME_URL); for(const a of ["newjourney","inspect","main","hire","hire"]) await click(a); await click("sel",'[data-id="marsh"]'); await click("go"); await click("enterdelve",'[data-region="marsh"]'); await p.locator(".pathmap").waitFor();
  const saved=await p.evaluate(()=>localStorage.dm2);
  const look=async where=>{ const r=await p.evaluate(()=>{ const box=e=>e.getBoundingClientRect(), hit=(a,b)=>Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)), out=[], stage=box(document.querySelector("#stagebox"));
      const covered=(e,own)=>{ const q=box(e); let c=0; for(let i=1;i<8;i++) for(let y=1;y<4;y++) { const top=document.elementsFromPoint(q.left+q.width*i/8,q.top+q.height*y/4).find(x=>x.closest(".u")); if(top && !own.contains(top)) c++; } return c/21; };
      const us=[...document.querySelectorAll(".u:not(.dead)")];
      for(const [i,u] of us.entries()) { const n=u.querySelector(".nm"), q=box(n), t=n.innerText; if(covered(n,u)>.1) out.push(t+" is covered"); if(q.left<stage.left-1||q.right>stage.right+1) out.push(t+" leaves the field"); if(n.scrollWidth>n.clientWidth+2) out.push(t+" is too wide");
        for(const o of us.slice(i+1)) if(hit(q,box(o.querySelector(".nm")))>.06*q.width*q.height) out.push(t+" meets "+o.innerText); const w=u.querySelector(".threat"); if(w && covered(w,u)>.3) out.push(t+" warning is covered"); }
      return {out,n:us.length}; }); names+=r.n; assert.deepEqual(r.out,[],`${width} ${where}`); };
  for(const [i,[foes,party]] of fights.entries()) {
    await p.evaluate(([saved,party])=>{const s=JSON.parse(saved),j=s.J; [j.main,...j.party]=party; for(const k of party){j.hp[k]=1;j.xp[k]=400;} s.settings.speed=2; localStorage.dm2=JSON.stringify(s);},[saved,party]);
    await p.evaluate(road,["fight",foes,null,{}]); await p.reload(); await p.locator(".pathmap").waitFor(); await p.keyboard.press("ArrowDown"); await p.locator('[data-act="fight"]').waitFor(); await p.waitForTimeout(700);
    if(process.env.SHOTS) await p.screenshot({path:`${process.env.SHOTS}/names-${width}-${i}.png`}); await look("setup "+i); await click("fight");
    for(let n=0;n<8;n++) { await p.waitForTimeout(500); if(!await p.locator('[data-act="stopb"]').count()) break; if(await p.locator(".unleashed,.cutin.on").count()) continue; await look("fight "+i); } }
  assert.deepEqual(errors,[]); await p.close(); } assert(names>150,String(names)); console.log("Names on a phone can be read OK",names); } finally { await b.close(); }
