import {chromium} from "playwright";
import assert from "node:assert/strict";
import {chronicles} from "../proto/engine/chronicle.js";

const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
  for (const [width,id,branch] of [[375,"reginald",0],[1280,"finn",1]]) {
    const p=await browser.newPage({viewport:{width,height:830}});
    p.setDefaultTimeout(9000);
    const errors=[];
    p.on("pageerror",e=>errors.push(e.message));
    p.on("response",r=>{if(r.status()>=400)errors.push(r.url())});
    const state=()=>p.evaluate(()=>JSON.parse(localStorage.dm2));
    const click=(name,s="")=>p.locator(`[data-act="${name}"]${s}`).first().click();
    const shot=async name=>{
      await p.waitForTimeout(450);
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth && (!document.querySelector("dialog").open || document.querySelector("dialog").scrollWidth<=document.querySelector("dialog").clientWidth)),name);
      if(process.env.SHOTS)await p.screenshot({path:`${process.env.SHOTS}/vn-${width}-${name}.png`});
    };
    await p.goto(process.env.GAME_URL||"http://localhost:5183");
    await p.selectOption("#lang","vi");
    await click("newjourney");
    await p.evaluate(id=>{
      const s=JSON.parse(localStorage.dm2);
      if(!s.unlocked.includes(id))s.unlocked.push(id);
      s.J.offers=[id,"hilda","chester"];
      localStorage.dm2=JSON.stringify(s);
    },id);
    await p.reload();
    const before=await state();
    await click("inspect");await shot("intro");
    assert.equal(await p.locator(".moves p").count(),4); // class trait, attack, skill, ultimate
    assert.match(await p.locator(".moves p").first().innerText(),id==="reginald"?/Đỡ đòn[\s\S]*20%/:/Giỏi phép/);
    await click("closedlg");
    assert.deepEqual(await state(),before);
    await click("inspect");await click("main");
    await click("personal");await click("nextline");
    await p.waitForTimeout(650);await shot("witness");
    await click("prevline");await click("nextline");await click("nextline");await click("nextline");
    await click("accept");
    assert.equal((await state()).J.personal.stage,1);
    await p.reload();
    await click("sel",'[data-id="marsh"]');await click("go");await click("enterdelve");
    // Put the clue next to the party in isolated local storage to test both dialog types.
    await p.evaluate(id=>{
      const s=JSON.parse(localStorage.dm2),d=s.J.delve;
      d.pos=[1,3];d.rev=["1,3","2,3"];d.F.grid[3][1]=".";d.F.grid[3][2]=".";
      d.F.monsters=[];d.F.captive=null;d.F.chests=[];d.F.gate=null;d.F.key=null;d.F.event=null;
      d.F.altar=id==="reginald"?[2,3]:null;d.F.heal=id==="finn"?[2,3]:null;
      localStorage.dm2=JSON.stringify(s);
    },id);
    await p.reload();
    assert.equal(await p.locator(".personal-site").count(),1);
    await p.keyboard.press("ArrowRight");
    if(id==="reginald")await click("declinealtar");
    await p.reload();
    assert.equal((await state()).J.personal.stage,2);
    await click("personal");await click("nextline");await shot("fork");
    await click("branch",`[data-i="${branch}"]`);
    await click("nextline");await click("closedlg");
    const selected=await state();
    assert.equal(selected.J.personal.choice,branch);
    await p.evaluate(()=>{
      const s=JSON.parse(localStorage.dm2),d=s.J.delve;
      d.floor=2;d.F.exit=[3,3];d.F.grid[3][3]=".";s.J.route="bridge";
      localStorage.dm2=JSON.stringify(s);
    });
    await p.reload();
    await p.keyboard.press("ArrowRight");
    await click("nextline");await click("nextline");
    await p.waitForFunction(t=>document.querySelector(".spoken")?.textContent===t,chronicles[id].choices[branch].ending[1]);
    await shot("ending");
    await p.reload();
    assert.equal((await state()).history.length,1);
    assert.equal((await state()).readEndings[id],1<<branch);
    await click("revisit");await click("nextline");await click("nextline");
    assert.deepEqual(errors,[]);
    console.log(id,width,"preview, witness, discovery, branch, ending, archive passed");
    await p.close();
  }
}finally{await browser.close()}
