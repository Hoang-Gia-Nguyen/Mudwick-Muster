// Two shared wins open a talk between friends, the talk sets a habit, and the habit shows up in the next fight.
import {chromium} from "playwright";
import assert from "node:assert/strict";
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{ for(const [width,lang] of [[1280,"vi"],[375,"vi"],[800,"en"]].filter(([w])=>!process.env.WIDTH || w===Number(process.env.WIDTH))) {
  const p=await browser.newPage({viewport:{width,height:830}}), errors=[];
  p.setDefaultTimeout(20000);
  p.on("pageerror",e=>errors.push(e.message)); p.on("response",r=>{if(r.status()>=400)errors.push(r.url())});
  const state=()=>p.evaluate(()=>JSON.parse(localStorage.dm2));
  const click=(a,x="")=>p.locator(`[data-act="${a}"]${x}`).first().click();
  const edit=async(f,arg)=>{await p.evaluate(f,arg);await p.reload();if(await p.locator('[data-act="continue"]').count()) await click("continue");};
  const shot=async name=>{
    await p.waitForTimeout(900);
    assert(await p.evaluate(()=>{const d=document.querySelector("dialog");return document.documentElement.scrollWidth<=innerWidth && (!d.open || d.scrollWidth<=d.clientWidth)}),name+" overflow");
    if(process.env.SHOTS) await p.screenshot({path:`${process.env.SHOTS}/bonds-${width}-${name}.png`});
  };
  const spar=async()=>{
    await click("sel",'[data-id="brawl"]'); await click("go"); await p.locator('[data-act="fight"]').waitFor();
    return async name=>{ if(name) await shot(name); await click("fight"); await p.waitForTimeout(400); await click("stopb"); await p.locator('[data-act="afterbattle"]').waitFor(); };
  };
  await p.goto(process.env.GAME_URL||"http://localhost:5183"); await p.selectOption("#lang",lang);
  await click("newjourney"); await click("inspect"); await click("main"); await click("hire"); await click("hire");
  assert.equal(await p.locator('[data-act="bond"]').count(),0); await click("sel",'[data-id="brawl"]');
  // Strong heroes, one win short of a heart, then a real arena win.
  await edit(()=>{const s=JSON.parse(localStorage.dm2),k=[s.J.main,...s.J.party].sort();for(const x of k)s.J.xp[x]=99999;
    s.bonds={[`${k[0]}+${k[1]}`]:{wins:1,habit:null}};localStorage.dm2=JSON.stringify(s);});
  await (await spar())(); assert.equal(await p.locator(".bond-news").count(),1); await shot("win"); await click("afterbattle");
  let s=await state(); const pair=Object.keys(s.bonds).find(k=>s.bonds[k].wins===2); assert(pair); assert.equal(Object.keys(s.bonds).length,3);
  assert.equal(await p.locator("button.talk.bond").count(),1); await p.locator("button.talk.bond").scrollIntoViewIfNeeded(); await shot("town");
  await p.locator("button.talk.bond").click(); await shot("talk");
  while(await p.locator('[data-act="nextline"]').count()) await click("nextline");
  assert.equal(await p.locator('[data-act="habit"]').count(),2); await shot("choice");
  const habit=await p.locator('[data-act="habit"]').last().getAttribute("data-h");
  await p.locator('[data-act="habit"]').last().click(); await shot("made"); await click("closedlg");
  await p.reload(); s=await state(); assert.equal(s.bonds[pair].habit,habit);
  // The habit is named before the next fight, and can be changed afterwards.
  await edit(()=>{const s=JSON.parse(localStorage.dm2);s.J.done={};localStorage.dm2=JSON.stringify(s);});
  const fight=await spar(); assert.equal(await p.locator(".habits span").count(),1); await fight("setup"); await click("afterbattle");
  await p.locator(".bonds summary").click(); await p.locator('.bonds [data-act="bond"]').click();
  while(await p.locator('[data-act="nextline"]').count()) await click("nextline");
  assert.equal(await p.locator('.decision[aria-pressed="true"]').getAttribute("data-h"),habit);
  await click("habit"); assert.notEqual((await state()).bonds[pair].habit,habit); await click("closedlg");
  // Below ground the strip is there too, and the scrapbook keeps the talk.
  await click("sel",'[data-id="marsh"]'); await click("go"); await click("enterdelve"); await p.locator(".bonds summary").click(); await shot("delve");
  await click("home"); await click("book"); await p.locator("details.fall").first().locator("summary").click(); await shot("book");
  assert.deepEqual(errors,[]); console.log(width,lang,"win, talk, habit, setup and scrapbook passed"); await p.close();
}} finally { await browser.close(); }
