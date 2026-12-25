// Dice checks on screen, then a real defeat, the scene it opens and the gift the next journey finds.
import {chromium} from "playwright";
import assert from "node:assert/strict";
import { road } from "./road.mjs";
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{ for(const [width,lang] of [[1280,"vi"],[375,"vi"],[800,"en"]].filter(([w])=>!process.env.WIDTH || w===Number(process.env.WIDTH))) {
  const p=await browser.newPage({viewport:{width,height:830}}), errors=[];
  p.setDefaultTimeout(20000);
  p.on("pageerror",e=>errors.push(e.message)); p.on("response",r=>{if(r.status()>=400)errors.push(r.url())});
  const state=()=>p.evaluate(()=>JSON.parse(localStorage.dm2));
  const click=(a,x="")=>p.locator(`[data-act="${a}"]${x}`).first().click();
  const edit=async (f,a)=>{await p.evaluate(f,a);await p.reload();};
  const shot=async name=>{
    await p.waitForTimeout(900);
    assert(await p.evaluate(()=>{const d=document.querySelector("dialog");return document.documentElement.scrollWidth<=innerWidth && (!d.open || d.scrollWidth<=d.clientWidth)}),name+" overflow");
    if(process.env.SHOTS) await p.screenshot({path:`${process.env.SHOTS}/falls-${width}-${name}.png`});
  };
  const begin=async()=>{ await click("newjourney"); await click("inspect"); await click("main"); };
  await p.goto(process.env.GAME_URL||"http://localhost:5183"); await p.selectOption("#lang",lang);
  await begin(); await click("hire"); await click("hire");

  // Town check: three heroes, each with the chance the rules give, and the roll adds up on screen.
  await edit(()=>{const s=JSON.parse(localStorage.dm2);s.J.watch=1;localStorage.dm2=JSON.stringify(s);});
  await click("sel",'[data-id="customs"]'); await click("go"); await shot("customs");
  assert.equal(await p.locator('.try[data-act="opt"]').count(),3);
  const before=(await state()).J, weakest=p.locator('.try[data-act="opt"]').last(), who=await weakest.getAttribute("data-who");
  await weakest.click(); await p.locator(".rolling").waitFor({state:"detached"}); await shot("customs-result");
  assert((await p.locator(".die").innerText()).length>10);
  const after=(await state()).J, failed=await p.locator(".die.bad").count();
  for(const id of [before.main,...before.party]) {
    // Failure gives the party 5 XP and the acting hero a further 15 XP.
    assert.equal((after.xp[id]??0)-(before.xp[id]??0),failed ? (id===who ? 20 : 5) : 20);
  }
  await click("closedlg");

  // Captive check below ground.
  await click("sel",'[data-id="marsh"]'); await click("go"); await click("enterdelve");
  await edit(road,["captive"]); await p.keyboard.press("ArrowDown"); await p.locator('.try[data-act="rescue"]').first().waitFor();
  assert.equal(await p.locator('.try[data-act="rescue"]').count(),3); await shot("rescue");
  // A hopeless fight, played for real. Alone at 1% HP: with a friend standing, the leader's second wind can still win it.
  await edit(()=>{const s=JSON.parse(localStorage.dm2);delete s.J.encounter;s.J.route="bridge";s.J.party=[];s.J.hp[s.J.main]=.01;localStorage.dm2=JSON.stringify(s);});
  await edit(road,["end",["troll"],2]);
  await p.keyboard.press("ArrowDown"); await click("fight"); await p.waitForTimeout(500); await click("stopb");
  await p.waitForFunction(()=>document.body.dataset.screen!=="battle"||document.querySelector("[data-act=afterbattle]"));
  if(await p.evaluate(()=>document.body.dataset.screen)==="battle") await click("afterbattle");
  let s=await state(); if(!s.J.over) console.log(await p.evaluate(()=>document.body.dataset.screen+" "+document.querySelector("#app")?.innerText.slice(0,500)),s.J.hp,s.J.main);
  assert.equal(s.J.over.win,false); assert.equal(s.J.over.fall.by,"troll"); assert.equal(s.falls.at,0);
  await shot("end"); await click("fall"); await shot("scene");
  while(await p.locator('[data-act="nextline"]').count()) await click("nextline");
  await shot("gifts"); assert.equal(await p.locator('[data-act="gift"]').count(),3);
  await click("gift",'[data-k="keepsake"]'); await shot("gift-result"); await click("closedlg");
  await p.reload(); s=await state(); assert.equal(s.falls.at,1); assert.equal(s.falls.gift,"keepsake");
  await click("fall"); assert.equal(await p.locator('[data-act="gift"]').count(),0); await click("closedlg");

  // The next journey finds the gift, and the scrapbook keeps the scene.
  await click("home"); await begin(); s=await state(); assert.equal(s.J.gift,"keepsake"); assert.equal(s.J.relics.length>=1,true); assert.equal(s.falls.gift,null);
  await shot("next"); await click("home"); await click("book"); assert.equal(await p.locator("details.fall").count(),1); await shot("book"); await click("closedlg");

  // The visitor in black, and the last scene with the watch.
  await edit(()=>{const s=JSON.parse(localStorage.dm2);s.falls.at=7;s.J.over={win:false,how:"x",why:null,epitaph:"x",fall:{at:7,by:"editor",gift:null}};localStorage.dm2=JSON.stringify(s);});
  if(await p.locator('[data-act="continue"]').count()) await click("continue");
  await click("fall"); await click("nextline"); await shot("visitor");
  while(await p.locator('[data-act="nextline"]').count()) await click("nextline");
  await click("gift",'[data-k="lesson"]'); await shot("watch"); assert.equal((await state()).falls.at,8);
  assert.deepEqual(errors,[]); console.log(width,lang,"checks, defeat, gift and watch passed"); await p.close();
}} finally { await browser.close(); }
