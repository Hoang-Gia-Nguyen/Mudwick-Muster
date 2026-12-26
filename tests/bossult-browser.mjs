// Always the same party and dice, so each boss lives long enough. In Vietnamese, the ultimates of the three story bosses play to the end and the battle goes on.
import { chromium } from "playwright"; import assert from "node:assert/strict";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
const run=async boss=>{
  const p=await (await b.newContext({viewport:{width:390,height:844},locale:"vi-VN"})).newPage(), errors=[]; p.setDefaultTimeout(15000); p.on("pageerror",e=>errors.push(e.message)); p.on("console",m=>m.type()==="error" && /Error/.test(m.text()) && errors.push(m.text()));
  const click=a=>p.locator(`[data-act="${a}"]:visible`).first().click();
  await p.goto(process.env.GAME_URL); for(const a of ["newjourney","inspect","main","quickstart"]) await click(a); await p.locator(".pathmap").waitFor();
  await p.evaluate(boss=>{const s=JSON.parse(localStorage.dm2),j=s.J,d=j.delve,m=d.map.nodes.find(n=>n.row===1); d.at=m.id; d.trail.push(m.id); d.open=true; m.kind="fight"; m.foes=[boss,"toad"]; delete m.nap; s.seed=j.seed=d.seed=7; j.wins=0; [j.main,...j.party]=["hilda","chester","bardolph"]; for(const k of [j.main,...j.party]){j.hp[k]=1;j.xp[k]=0;} localStorage.dm2=JSON.stringify(s);},boss); await p.reload();
  await click("visit"); await click("fight"); await p.locator('[data-act="spd"]',{hasText:"2"}).first().click();
  let seen=false, after=0, end=false; const t0=Date.now();
  while(Date.now()-t0<100000 && !errors.length){
    const st=await p.evaluate(()=>({ult:!!document.querySelector(".cutin.on.enemy:not(.turning)"),on:!!document.querySelector(".banner.on"),fighting:!!document.querySelector('[data-act="stopb"]')}));
    if(st.ult) seen=true; else if(seen && st.on) after++;
    if(!st.fighting){end=true;break;} if(after>12) break; await p.waitForTimeout(80);
  }
  assert.deepEqual(errors,[],boss); assert(seen,boss+" used its ultimate"); assert(after>0||end,boss+": the battle goes on"); await p.close();
};
try{ await Promise.all(["troll","librarian","editor"].map(run)); console.log("Boss ultimates in Vietnamese OK"); } finally { await b.close(); }
