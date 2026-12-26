// Always the same party and dice, so each boss lives long enough. In Vietnamese, the ultimates of the three story bosses play to the end and the battle goes on.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open, stage, strong, team } from "./play.mjs";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
const run=async boss=>{
  const {p,errors,click,stop,done}=await open(b); await stop("fight",[boss,"toad"],{},s=>{ s.seed=s.J.seed=7; team(s,["hilda","chester","bardolph"]); });
  await click("fight"); await p.locator('[data-act="spd"]',{hasText:"2"}).first().click();
  let seen=false, after=0, end=false; const t0=Date.now();
  while(Date.now()-t0<100000 && !errors.length){
    const st=await p.evaluate(()=>({ult:!!document.querySelector(".cutin.on.enemy:not(.turning)"),on:!!document.querySelector(".banner.on"),fighting:!!document.querySelector('[data-act="stopb"]')}));
    if(st.ult) seen=true; else if(seen && st.on) after++;
    if(!st.fighting){end=true;break;} if(after>12) break; await p.waitForTimeout(80);
  }
  assert.deepEqual(errors,[],boss); assert(seen,boss+" used its ultimate"); assert(after>0||end,boss+": the battle goes on"); await done();
};
try{ await Promise.all(["troll","librarian","editor"].map(run)); console.log("Boss ultimates in Vietnamese OK"); } finally { await b.close(); }
