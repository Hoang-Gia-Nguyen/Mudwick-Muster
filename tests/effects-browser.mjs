import { chromium } from "playwright";
import assert from "node:assert/strict";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try {
  const p=await b.newPage({viewport:{width:1100,height:760}});
  const errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  await p.goto(process.env.SOURCE_URL||"http://localhost:5183/");
  const counts=await p.evaluate(async()=>{
    const {RECIPES,createFx}=await import("/fx.js");
    const {stageHtml,tilesSvg,fitStage,project}=await import("/stage.js");
    const {buildSetup}=await import("/sim.js");
    const {units}=buildSetup([{key:"hilda",row:1,col:2},{key:"bardolph",row:0,col:0}],["clerk","slinger"]);
    document.body.dataset.screen="battle";
    document.body.classList.add("night","marsh");
    document.querySelector("#app").innerHTML=stageHtml(units,{tiles:tilesSvg()});
    fitStage(document.querySelector("#stagebox"));
    const canvas=document.getElementById("fxc");
    const fx=createFx(canvas,([x,y])=>{const pt=project(x,y);return [pt.x,pt.y-65]});
    const result={recipes:Object.keys(RECIPES).length,hits:0,casts:0};
    for(const recipe of Object.keys(RECIPES)){
      await fx.play({kind:"skill",fx:[{recipe,from:[2,1],to:[[3,1],[5,0]]}]},{speed:10},()=>result.casts++,()=>result.hits++);
    }
    window.sample=(recipe,kind,t)=>{
      const replay={speed:1};
      const frame={kind,fx:[{recipe,from:[2,1],to:[recipe==="hex"?[5,0]:[3,1]]}]};
      const timer={set currentTime(value){if(value>=t)replay.paused=true}};
      window.playback=fx.play(frame,replay,()=>{},()=>{},timer);
      window.resumeSample=()=>{replay.paused=false;replay.speed=0;return window.playback};
      window.samplePaused=()=>replay.paused;
    };
    return result;
  });
  assert.equal(counts.hits,counts.recipes);
  assert.equal(counts.casts,counts.recipes);
  for(const [recipe,kind,time] of [["ember","attack",514],["hex","attack",445],["shield","skill",715],["inferno","skill",654]]) {
    await p.evaluate(args=>window.sample(...args),[recipe,kind,time]);
    await p.waitForFunction(()=>window.samplePaused());
    const pixels=await p.evaluate(()=>document.querySelector("#fxc").getContext("2d").getImageData(0,0,1000,520).data.some(n=>n));
    assert(pixels);
    if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+"/effect-"+recipe+".png"});
    await p.evaluate(()=>window.resumeSample());
  }
  assert.deepEqual(errors,[]);
  console.log(counts);
}finally{await b.close()}

