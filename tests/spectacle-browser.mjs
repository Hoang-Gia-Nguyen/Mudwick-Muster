import assert from "node:assert/strict";
import { chromium } from "playwright";
// Source server only. One caster per scene: the field darkens, light is drawn, the blow lands once and everything is tidied up.
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
try {
  for (const reducedMotion of ["no-preference","reduce"]) for(const width of [375,1000]) {
    const p = await browser.newPage({viewport:{width,height:800},reducedMotion}), errors=[]; p.on("pageerror",e=>errors.push(e.message));
    await p.goto(process.env.SOURCE_URL || "http://localhost:5180/");
    const seen = await p.evaluate(async reduced => {
      const {Replay,stageHtml}=await import("/stage.js"), {createFx}=await import("/fx.js"), {scenes}=await import("/ultimate.js"), {buildSetup}=await import("/sim.js"), {CHARACTERS}=await import("/data.js");
      const out=[], done=new Set();
      for(const [key,scene] of Object.entries(scenes)) {
        if(done.has(scene) || !CHARACTERS[key]) continue; done.add(scene);
        const {units}=buildSetup([{key,isMain:true,col:1,row:1},{key:key==="reginald"?"nell":"reginald",col:0,row:0}],["troll","slinger"]), app=document.getElementById("app"); app.innerHTML=stageHtml(units);
        const r=new Replay(app); r.settings={lang:"vi",camera:true}; r.reduced=reduced; r.speed=3;
        const canvas=document.getElementById("fxc"), stage=document.getElementById("stage"); let hits=0,lit=0,dark=false,run=true;
        const lights=()=>canvas.getContext("2d").getImageData(0,0,canvas.width,canvas.height).data.some((v,i)=>i%4===3&&v>40);
        const watch=(async()=>{while(run){await new Promise(requestAnimationFrame); if(!run) break; dark||=stage.classList.contains("unleashed"); if(!lit&&lights())lit=1;}})();
        await r.unleash(createFx(canvas,()=>[0,0],reduced),{fx:[{from:[1,1],to:[[4,1],[0,0]],sides:[1,0]}],pops:[{id:"e0",kind:"dmg",text:"-40"},{id:"p1",kind:"heal",text:"+9"}]},units[0],()=>hits++);
        run=false; await watch;
        out.push({scene,hits,lit,dark,tally:stage.querySelector(".tally")?.textContent,tidy:!lights()&&!stage.classList.contains("unleashed")});
      }
      return out;
    },reducedMotion==="reduce");
    assert.equal(seen.length,9);
    for(const s of seen) { assert.equal(s.hits,1,s.scene); assert.ok(s.dark&&s.tidy,s.scene); assert.equal(!!s.lit,reducedMotion!=="reduce",s.scene); assert.match(s.tally,/40.*9/,s.scene); }
    assert.deepEqual(errors,[]); await p.close();
  }
  console.log("Nine ultimate scenes, one blow each, tidy afterwards, reduced motion OK");
} finally { await browser.close(); }
