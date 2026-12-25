import {chromium} from "playwright";
import assert from "node:assert/strict";
import { road } from "./road.mjs";

const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
  const p=await browser.newPage({viewport:{width:390,height:844}});
  const errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  p.on("response",r=>{if(r.status()>=400)errors.push(r.url())});
  p.setDefaultTimeout(8000);
  const click=(act,extra="")=>p.locator(`[data-act="${act}"]${extra}`).first().click();
  await p.goto(process.env.GAME_URL||"http://localhost:5180/");
  await p.selectOption("#lang","vi");
  for(const a of ["newjourney","inspect","main","hire","hire"])await click(a);
  const main=await p.evaluate(()=>{
    const s=JSON.parse(localStorage.dm2);
    for(const k of [s.J.main,...s.J.party])s.J.xp[k]=940;
    // A pick from before heroes had their own callings.
    s.advances={[s.J.main]:0};delete s.callings;
    localStorage.dm2=JSON.stringify(s);
    return s.J.main;
  });
  await p.reload();
  await click("advance",`[data-k="${main}"]`);
  assert.equal(await p.locator(".crossroads .tip").count(),1);
  const pics=await p.locator(".paths img").evaluateAll(images=>images.map(im=>im.getAttribute("src")));
  assert.deepEqual(pics,[0,1].map(i=>`media/advance/${main}-${i}.webp`));
  await click("ascend",'[data-i="1"]');
  await click("closedlg");
  await click("sel",'[data-id="marsh"]');
  await click("go");
  await p.locator(".side-trips>summary").click();
  assert.equal(await p.locator(".side-trips .region").count(),30);
  assert(await p.locator("dialog").evaluate(d=>d.scrollWidth<=d.clientWidth));
  await click("enterdelve",'[data-region="reeds"]');
  await p.locator("body.side-trip").waitFor();
  const guardian=await p.evaluate(()=>JSON.parse(localStorage.dm2).J.delve.map.nodes.at(-1).foes); assert.equal(guardian.length,3);
    await p.evaluate(road,["end",guardian]);
  await p.reload();
  await p.keyboard.press("ArrowDown");
  await p.locator('[data-act="fight"]').waitFor();
  await p.reload();
  const check=async()=>{
    for(const src of [pics[1],"media/foes/crownedSwampHydra.webp"])
      await p.locator(`.stage img[src="${src}"]`).first().evaluate(img=>img.decode());
  };
  await check();
  await click("fight");
  await check();
  await click("stopb");
  await click("prize",'[data-k="heal"]');
  await p.locator("body[data-screen=end]").waitFor();
  const s=await p.evaluate(()=>JSON.parse(localStorage.dm2));
  assert.equal(s.history[0].route,"reeds");
  assert(s.history[0].win);
  assert.equal(s.saga.at,0);
  assert.deepEqual(errors,[]);
  console.log("Advance, side expedition, boss, reload and victory OK");
}finally{await browser.close()}
