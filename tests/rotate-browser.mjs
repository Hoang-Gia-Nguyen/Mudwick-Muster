import assert from "node:assert/strict";
import { chromium } from "playwright";
// Source server only. Turn the phone twice in the middle of a fight: the field takes its other shape and the fight ends the same way.
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
try {
  const p = await browser.newPage({viewport:{width:390,height:800}}), errors=[]; p.on("pageerror",e=>errors.push(e.message));
  await p.goto(process.env.SOURCE_URL || "http://localhost:5180/");
  await p.evaluate(async () => {
    const {Replay,stageHtml,tilesSvg,fitStage}=await import("/stage.js"), {buildSetup,simulate}=await import("/sim.js");
    const {units}=window.setup=buildSetup([{key:"hilda",isMain:true,level:5},{key:"nell",level:5,col:0,row:0},{key:"reginald",level:5,col:2,row:0}],["troll","slinger"],{lvl:5});
    const res=simulate(window.setup,{seed:4}), app=document.getElementById("app"); document.body.dataset.screen="battle"; app.innerHTML=stageHtml(units,{tiles:tilesSvg()}); fitStage(document.getElementById("stagebox"));
    const r=window.r=new Replay(app); r.settings={lang:"vi",camera:true,cutin:"short"}; r.speed=2; window.last=res.frames.at(-1); window.frames=res.frames.length; window.n=0;
    r.play(res.frames,units,{onFrame:()=>window.n++}).then(()=>window.over=true);
  });
  const look=()=>p.evaluate(()=>{ const box=document.querySelector(".stagebox"), b=box.getBoundingClientRect(), k=b.width/parseFloat(box.querySelector(".stage").style.width);
    return {tall:box.classList.contains("tall"),w:box.querySelector(".stage").style.width,fxc:document.getElementById("fxc").width,ratio:b.height/b.width,height:b.height,top:b.top,header:document.querySelector("header").getBoundingClientRect().bottom,screen:innerHeight,n:window.n,k,
      inside:[...box.querySelectorAll(".u:not(.dead)")].every(u=>{const x=parseFloat(u.style.left),y=parseFloat(u.style.top); return x>0&&x<parseFloat(box.querySelector(".stage").style.width)&&y>0&&y<parseFloat(box.querySelector(".stage").style.height);})}; });
  const turn=async(width,height,tall)=>{ await p.setViewportSize({width,height}); await p.waitForFunction(t=>document.querySelector(".stagebox").classList.contains("tall")===t,tall,{timeout:12000}); await p.waitForTimeout(500);
    if(process.env.SHOTS) await p.screenshot({path:`${process.env.SHOTS}/rotate-${width}.png`}); return look(); };
  await p.waitForFunction(()=>window.n>5); assert.equal((await look()).tall,true);
  const side=await turn(800,390,false); assert.equal(side.w,"1000px"); assert.equal(side.fxc,1000); assert.ok(Math.abs(side.ratio-.52)<.01); assert.ok(side.top>=side.header-1 && side.top+side.height<=side.screen+1,"fits under the header on a phone on its side"); assert.ok(side.inside);
  // Also while paused between two actions. Paused in the middle of a blow, the field waits for the blow to end.
  await p.evaluate(()=>{ const r=window.r, wait=r.waitUnpaused; r.waitUnpaused=function(){ r.waitUnpaused=wait; r.paused=true; return wait.call(r); }; });
  await p.waitForFunction(()=>window.r.paused);
  const up=await turn(390,800,true); assert.equal(up.w,"640px"); assert.ok(up.inside); assert.ok(Math.abs(up.ratio-690/640)<.01);
  await p.evaluate(()=>{window.r.paused=false; window.r.speed=0;}); await p.waitForFunction(()=>window.over,null,{timeout:30000});
  assert.ok(await p.evaluate(()=>window.n===window.frames && window.last.units.every(u=>document.getElementById("u-"+u.id).classList.contains("dead")===!u.alive)));
  assert.deepEqual(errors,[]); console.log("Turning the phone mid-battle OK");
} finally { await browser.close(); }
