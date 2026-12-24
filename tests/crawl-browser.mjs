import { chromium } from "playwright";
import assert from "node:assert/strict";

const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try {
  const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  const errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  p.on("response",r=>{if(r.status()>=400)errors.push(r.url())});
  p.setDefaultTimeout(9000);
  const tap=(a,s="")=>p.locator(`[data-act="${a}"]${s}`).first().tap();
  const state=()=>p.evaluate(()=>JSON.parse(localStorage.dm2).J.delve);
  const capture=async name=>{
    await p.waitForTimeout(360);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    if(process.env.SHOTS) await p.screenshot({path:process.env.SHOTS+"/"+name+".png"});
  };
  await p.goto(process.env.GAME_URL||"http://localhost:5183/");
  await tap("newjourney"); await tap("inspect");await tap("main");await tap("hire");await tap("hire");
  await tap("sel",'[data-id=marsh]');await tap("go");await tap("enterdelve");
  // Isolated saved corridor with one visible chest and a sentry beyond sight.
  await p.evaluate(()=>{
    const s=JSON.parse(localStorage.dm2),d=s.J.delve;
    d.pos=[2,4];d.F.entrance=[1,4];d.F.exit=[11,4];d.rev=[];
    Object.assign(d.F,{gate:null,key:null,event:null,heal:null,altar:null,captive:null,monsters:[],
      chests:[{x:7,y:4,kind:"supply",open:false}]});
    d.F.grid=Array.from({length:9},(_,y)=>Array.from({length:13},(_,x)=>
      (y===4&&x>0&&x<12)||(x===5&&y>1&&y<7)?".":"#"));
    for(let x=0;x<10;x++)for(let y=2;y<=6;y++)d.rev.push(x+","+y);
    localStorage.dm2=JSON.stringify(s);
  });
  await p.reload();
  await capture("crawl-close");
  const initial=await state();
  await tap("zoom");
  await tap("cell",'[data-x="6"][data-y="4"]');
  assert.equal(await p.locator(".trail").count(),4);
  assert.deepEqual(await state(),initial);
  await capture("crawl-preview");
  await tap("cancelwalk");
  assert.deepEqual(await state(),initial);
  await tap("cell",'[data-x="6"][data-y="4"]');await tap("walk");
  await p.locator(".leader[data-x='6']").waitFor();
  assert.equal((await state()).turn,4);
  await tap("cell",'[data-x="9"][data-y="4"]');await tap("walk");
  await p.waitForTimeout(750);
  const loot=await state();
  assert.equal(loot.turn,5);
  assert(loot.F.chests[0].open);
  await p.reload();assert.deepEqual(await state(),loot);
  const grid=p.locator(".grid");
  await grid.dispatchEvent("pointerdown",{isPrimary:true,pointerId:1,clientX:170,clientY:210});
  await grid.dispatchEvent("pointerup",{isPrimary:true,pointerId:1,clientX:110,clientY:210});
  assert.deepEqual((await state()).pos,[6,4]);
  await p.evaluate(()=>{
    const s=JSON.parse(localStorage.dm2),d=s.J.delve;
    d.turn=11; s.J.watch=0; s.J.route="crypt"; d.floor=2;
    localStorage.dm2=JSON.stringify(s);
  });
  await p.reload();await p.keyboard.press("ArrowLeft");await capture("crawl-vault");
  assert(await p.locator("body.night .grid.vault").count());
  assert.equal((await state()).turn,12);
  await tap("zoom");await tap("cell",'[data-x="1"][data-y="4"]');
  await tap("walk");await tap("cancelwalk");
  const paused=await state();await p.waitForTimeout(450);
  assert.deepEqual(await state(),paused);
  await p.evaluate(()=>{
    const s=JSON.parse(localStorage.dm2),d=s.J.delve;
    d.pos=[2,4]; d.turn=0; d.rad=3; s.J.watch=0;
    d.F.monsters=[{id:"boss",x:6,y:4,behavior:"boss",type:"troll",alive:true}];
    localStorage.dm2=JSON.stringify(s);
  });
  await p.reload();await tap("zoom");
  assert.equal(await p.locator(".walker[data-walker=boss]").count(),0);
  await tap("cell",'[data-x="8"][data-y="4"]');await tap("walk");
  await p.waitForTimeout(800);
  assert.equal((await state()).turn,1);
  assert.equal(await p.locator(".walker[data-walker=boss]").count(),1);
  await capture("crawl-enemy");
  await p.keyboard.press("ArrowRight");await p.keyboard.press("ArrowRight");await p.locator(".contact").waitFor();await capture("intro-check");
  assert.deepEqual(errors,[]);
  console.log("Zoom, preview, walking, loot interruption, reload, swipe, night, vault, stop OK");
} finally { await b.close(); }
