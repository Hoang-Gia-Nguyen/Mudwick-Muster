// Plays the whole main story in one save: conversations, three regions, decisions and carrying on.
// Set WIDTH to 1280, 375 or 800 to run one layout, so the three can run side by side.
import {chromium} from "playwright";
import assert from "node:assert/strict";
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{ for(const [width,lang] of [[1280,"vi"],[375,"vi"],[800,"en"]].filter(([w])=>!process.env.WIDTH || w===Number(process.env.WIDTH))) {
  const p=await browser.newPage({viewport:{width,height:830}}), errors=[];
  p.setDefaultTimeout(30000);
  p.on("pageerror",e=>errors.push(e.message)); p.on("response",r=>{if(r.status()>=400)errors.push(r.url())});
  const state=()=>p.evaluate(()=>JSON.parse(localStorage.dm2));
  const click=(a,x="")=>p.locator(`[data-act="${a}"]${x}`).first().click();
  const edit=async f=>{await p.evaluate(f);await p.reload();};
  const shot=async name=>{
    await p.waitForTimeout(650);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth && (!document.querySelector("dialog").open || document.querySelector("dialog").scrollWidth<=document.querySelector("dialog").clientWidth)),name+" overflow");
    if(process.env.SHOTS) await p.screenshot({path:`${process.env.SHOTS}/saga-${width}-${name}.png`});
  };
  const talk=async()=>{ await click("saga"); while(await p.locator('[data-act="nextline"]').count()) await click("nextline"); };
  await p.goto(process.env.GAME_URL||"http://localhost:5183"); await p.selectOption("#lang",lang);
  await click("newjourney"); await shot("front"); await click("inspect"); await click("main"); await click("hire"); await click("hire"); await shot("town");
  await click("sel",'[data-id="library"]'); await click("go"); await shot("scene"); await click("townscene"); await shot("scene-result"); await click("closedlg");
  assert((await state()).J.done.library);
  for(const [at,region] of ["marsh","regret","press"].entries()) {
    assert.equal((await state()).saga.at,at);
    await click("saga"); await shot("talk"+at); await click("closedlg");
    await talk(); await click("sagago");
    if(at<2) { await talk(); await click("sagago"); }
    else {
      assert.equal((await state()).saga.step,1);
      await click("saga"); assert(await p.locator(".board").count()); await click("closedlg");
      await edit(()=>{const s=JSON.parse(localStorage.dm2);s.unlocked.push("nell","red","tom");localStorage.dm2=JSON.stringify(s);});
    }
    assert.equal((await state()).saga.step===2 || at===2,true);
    await click("saga"); await shot("map"+at);
    assert.equal(await p.locator('[data-act="enterdelve"]:visible').count(),at+1);
    await click("enterdelve",`[data-region="${region}"]`); await shot("floor"+at);
    // Stand next to the meeting, then next to the final stairs with the guardian gone.
    await edit(()=>{const s=JSON.parse(localStorage.dm2),d=s.J.delve;
      d.F.grid[3][1]=d.F.grid[3][2]=".";d.pos=[1,3];d.F.monsters=[];d.F.chests=[];d.F.captive=d.F.gate=d.F.key=d.F.heal=d.F.altar=null;d.F.event=[2,3];d.F.exit=[11,7];d.eventDone=false;
      d.rev=["1,3","2,3"];localStorage.dm2=JSON.stringify(s);});
    assert.equal(await p.locator(".rumour").count(),1);
    await p.keyboard.press("ArrowRight"); await shot("tale"+at); await click("tale"); await shot("tale-result"+at); await click("closedlg");
    assert.equal(await p.locator(".rumour").count(),0);
    await edit(()=>{const s=JSON.parse(localStorage.dm2),d=s.J.delve;
      d.floor={marsh:2,regret:3,press:3}[d.region];if(d.region==="marsh")s.J.route="bridge";d.F.grid[3][3]=".";d.F.exit=[3,3];d.pos=[2,3];
      d.F.monsters=[{id:"boss",type:{marsh:"troll",regret:"librarian",press:"editor"}[d.region],x:3,y:3,behavior:"boss",noticed:true,alive:true}];
      for(const k of [s.J.main,...s.J.party]) s.J.xp[k]=940; localStorage.dm2=JSON.stringify(s);});
    await p.keyboard.press("ArrowRight"); await p.locator('[data-act="fight"]').waitFor(); await shot("boss"+at);
    await click("fight"); await p.waitForTimeout(2600); await shot("fight"+at);
    // The fight itself is covered elsewhere. Clear the guardian and take the stairs.
    await edit(()=>{const s=JSON.parse(localStorage.dm2),d=s.J.delve;delete s.J.encounter;s.J.reward=null;d.F.monsters=[];s.J.hp={};localStorage.dm2=JSON.stringify(s);});
    await p.keyboard.press("ArrowRight"); await p.locator(".novel").waitFor(); await shot("decision"+at);
    while(await p.locator('[data-act="nextline"]').count()) await click("nextline");
    await shot("choices"+at); await click("sagapick",`[data-i="${at===2?2:at}"]`); await shot("result"+at); await click("closedlg");
    await shot("end"+at);
    if(at<2) { await click("onward"); const s=await state(); assert.equal(s.J.over,null); assert.equal(s.J.loc,"town"); assert.equal(s.J.wins,at+1); }
  }
  const done=await state();
  assert.deepEqual(done.saga.picks,[0,1,2]); assert.equal(done.history.length,3);
  await click("home"); await click("book"); await shot("book"); await click("closedlg");
  await click("newjourney"); await click("inspect"); await click("main"); await shot("epilogue");
  assert.equal((await state()).J.startXp,140);
  assert.deepEqual(errors,[]); console.log(width,lang,"main story passed"); await p.close();
}} finally { await browser.close(); }
