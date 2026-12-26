// Dice checks on screen, then a real defeat, the scene it opens and the gift the next stage finds.
import {chromium} from "playwright";
import assert from "node:assert/strict";
import { open, stage, strong, team } from "./play.mjs";
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{ for(const [width,lang] of [[1280,"vi"],[375,"vi"],[800,"en"]].filter(([w])=>!process.env.WIDTH || w===Number(process.env.WIDTH))) {
  const {p,click,count,state,edit,stop,fight,look:shot,done}=await open(browser,{width,lang,change:s=>{ s.J.watch=1; }});
  // Town check: three heroes, each with the chance the rules give, and the roll adds up on screen.
  await click("town"); await click("sel",'[data-id="customs"]'); await click("go"); await shot("customs");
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

  // The same three may try to free the captive out in a stage.
  await stop("captive"); assert.equal(await p.locator('.try[data-act="rescue"]').count(),3); await shot("rescue");
  // A hopeless fight, played for real.
  await stop("end",["troll","netter"],{},s=>{ s.J.delve.level=20; for(const k of [s.J.main,...s.J.party]) s.J.hp[k]=.05; }); await fight();
  let s=await state(); assert.equal(s.J.over.win,false); assert.equal(s.J.over.fall.by,"troll"); assert.equal(s.falls.at,0);
  await shot("end"); await click("fall"); await shot("scene");
  while(await p.locator('[data-act="nextline"]').count()) await click("nextline");
  await shot("gifts"); assert.equal(await p.locator('[data-act="gift"]').count(),3);
  await click("gift",'[data-k="keepsake"]'); await shot("gift-result"); await click("closedlg");
  await p.reload(); s=await state(); assert.equal(s.falls.at,1); assert.equal(s.falls.gift,"keepsake");
  await click("fall"); assert.equal(await p.locator('[data-act="gift"]').count(),0); await click("closedlg");

  // The next stage finds the gift, and the scrapbook keeps the scene.
  await click("areas"); await click("enterstage"); s=await state(); assert.equal(s.J.prep,50); assert.equal(s.falls.gift,null); await shot("next");
  await edit(s=>{ delete s.J.encounter; s.J.delve=null; s.J.loc="town"; }); await click("home"); await click("book"); assert.equal(await count("details.fall"),1); await shot("book"); await click("closedlg");

  // The visitor in black, and the last scene with the watch.
  await edit(s=>{ s.falls.at=7; s.J.over={win:false,id:"reeds",tier:0,stars:0,foe:"toad",felled:[],xp:0,gain:{},closer:[],fresh:[],given:[],fall:{at:7,by:"editor",gift:null}}; });
  await click("fall"); await click("nextline"); await shot("visitor");
  while(await p.locator('[data-act="nextline"]').count()) await click("nextline");
  await click("gift",'[data-k="lesson"]'); await shot("watch"); assert.equal((await state()).falls.at,8);
  console.log(width,lang,"checks, defeat, gift and watch passed"); await done();
}} finally { await browser.close(); }
