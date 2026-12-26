// In a real battle a foe's skill plays its own picture (foefx.js), not the heroes' effects; with less motion it draws nothing.
import {chromium} from "playwright";
import assert from "node:assert/strict";
import { open, shots, stage, strong, team } from "./play.mjs";
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try {
  for(const [width,reducedMotion] of [[375,"no-preference"],[1280,"no-preference"],[1280,"reduce"]]) {
    const {p,click,done}=await open(browser,{width,quiet:reducedMotion==="reduce",change:s=>{ s.cup=2; s.seed=s.J.seed=7; team(s,["hilda","chester","bardolph"]); strong(s,300); }});
    await click("town"); await click("sel",'[data-id="brawl"]'); await click("cup"); await p.locator(".foeplan summary").click();
    const names=(await p.locator(".foeplan p b").allInnerTexts()).map(x=>x.split(" · ")[1].trim());
    await p.evaluate(names=>{ // the heroes' effects glow with radial gradients, the foes' pictures never do
      window.seen={drawn:0,glows:0,skills:0,frames:0}; let was=false;
      const g=CanvasRenderingContext2D.prototype, glow=g.createRadialGradient; window.now=()=>{ const b=document.getElementById("banner"); return !!b && b.className.includes("on red") && names.some(n=>b.textContent.endsWith(" · "+n)); };
      g.createRadialGradient=function(...a){ if(this.canvas.id==="fxc" && now()) seen.glows++; return glow.apply(this,a); };
      const tick=()=>{ const on=now(), cv=document.getElementById("fxc"); if(on&&!was) seen.skills++; was=on;
        if(on&&cv) { seen.frames++; const d=cv.getContext("2d").getImageData(0,0,cv.width,cv.height).data; let n=0; for(let i=3;i<d.length;i+=64) if(d[i]) n++; if(n) seen.drawn++; window.big=n; }
        requestAnimationFrame(tick); }; tick();
    },names);
    await click("fight");
    if(reducedMotion==="no-preference") { await p.waitForFunction(()=>seen.drawn>12 && big>150,null,{timeout:120000}); if(shots) await p.screenshot({path:`${shots}/looks-${width}.png`}); }
    const over=await p.waitForFunction(()=>seen.skills>1 && !now() ? "seen" : !!document.querySelector('[data-act="afterbattle"]') && "over",null,{timeout:120000}).then(h=>h.jsonValue());
    assert.equal(over,"seen","the battle ended before two foe skills were seen");
    const seen=await p.evaluate(()=>window.seen);
    assert.equal(seen.glows,0); if(reducedMotion==="reduce") assert.equal(seen.drawn,0); else assert.ok(seen.drawn>12);
    await done();
  }
  console.log("Foe skills play their own pictures; none with less motion OK");
} finally { await browser.close(); }
