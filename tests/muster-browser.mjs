import {chromium} from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({executablePath:process.env.CHROMIUM});
const errors=[];
const url=process.env.GAME_URL || "http://localhost:5183/";
function step(d){
  const F=d.F, locked=F.gate&&!d.hasKey&&!d.gateOpen;
  const target=locked?F.key:F.exit;
  const q=[[d.pos,null]], seen=new Set();
  for(const [p,first] of q){
    if(String(p)===String(target)) return first;
    for(const [dx,dy] of [[1,0],[0,1],[0,-1],[-1,0]]){
      const n=[p[0]+dx,p[1]+dy];
      if(seen.has(String(n))||F.grid[n[1]][n[0]]==="#"||(locked&&String(n)===String(F.gate))) continue;
      seen.add(String(n)); q.push([n,first||[dx,dy]]);
    }
  }
  throw Error("No path to "+target);
}
// A doomed party walks into every fight nearly spent, so the losing road is always played too.
async function play(seed,route,width,doomed=false){
  const p=await browser.newPage({viewport:{width,height:820}, reducedMotion:"reduce"});
  p.setDefaultTimeout(4500);
  p.on("pageerror",e=>errors.push(e.message));
  p.on("response",r=>{if(r.status()>=400) errors.push(r.url())});
  const click=(a,extra="")=>p.locator(`[data-act="${a}"]${extra}`).first().dispatchEvent("click");
  const state=()=>p.evaluate(()=>JSON.parse(localStorage.dm2));
  const screen=()=>p.evaluate(()=>document.body.dataset.screen);
  await p.goto(url);
  await click("daily");
  const daily=(await state()).J;
  await click("home"); await click("daily");
  assert.deepEqual((await state()).J.offers,daily.offers);
  await p.evaluate(seed=>{const s=JSON.parse(localStorage.dm2);s.J=null;s.seed=seed;localStorage.dm2=JSON.stringify(s)},seed);
  await p.reload();
  await click("newjourney");
  await click("inspect");await click("main"); await click("hire"); await click("hire");
  await click("sel",'[data-id="marsh"]'); await click("go"); await click("enterdelve");
  let battles=0, rewards=0;
  for(let n=0;n<220;n++){
    if(errors.length) throw Error(errors.join());
    const s=await screen(),j=(await state()).J;
    if(s==="end"){
      await p.reload();
      assert.equal(await screen(),"end");
      assert.equal((await state()).history.length,1);
      console.log({seed,route,width,battles,rewards,steps:j.steps,won:j.over.win});
      await p.close();return j.over.win;
    }
    if(s==="setup"){
      if(!battles++){await p.reload();assert.equal(await screen(),"setup")}
      if(doomed){
        await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2);for(const x of s.J.encounter.party)x.hpPct=.05;localStorage.dm2=JSON.stringify(s)});
        await p.reload();
      }
      await click("fight"); await click("stopb");
      await p.waitForFunction(()=>document.body.dataset.screen!=="battle"||document.querySelector('[data-act=afterbattle]')!==null);
      if(await screen()==="battle") await click("afterbattle");
    }else if(s==="reward"){
      if(!rewards++){await p.reload();assert.equal(await screen(),"reward")}
      await click("prize",j.hp[j.main]<.68?'[data-k=heal]':"");
    }else if(s==="route"){
      await p.reload();assert.equal(await screen(),"route");
      await click("route",`[data-k="${route}"]`);
    }else if(await p.locator("dialog").isVisible()){
      if(await p.locator("[data-act=rescue]").count()) await click("rescue");
      else if(await p.locator("[data-act=tale]").count()) { await click("tale"); await click("closedlg"); }
      else if(await p.locator("[data-act=declinealtar]").count()) await click("declinealtar");
      else await click("closedlg");
    }else{
      assert.equal(s,"delve");
      const [x,y]=step(j.delve);
      await click("mv",`[data-dx="${x}"][data-dy="${y}"]`);
    }
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),s+" overflow");
  }
  throw Error("Journey did not end");
}
try{
  for(const route of ["bridge","crypt"]){
    let wins=0;
    for(const seed of [5,71,123]){
      if(await play(seed,route,route==="bridge"?390:1280)) wins++;
    }
    assert(wins>1,route+" won "+wins);
  }
  assert.equal(await play(5,"bridge",390,true),false);
  assert.deepEqual(errors,[]);
}finally{await browser.close()}

