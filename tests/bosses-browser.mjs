import assert from "node:assert/strict";
import { chromium } from "playwright";
// Source server only. All fourteen bosses turn the tables on screen: own scene, words clear of the picture, a lasting glow.
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
try {
  for (const [width,reducedMotion] of [[375,"no-preference"],[1000,"no-preference"],[1000,"reduce"]]) {
    const p = await browser.newPage({viewport:{width,height:800},reducedMotion}), errors=[]; p.on("pageerror",e=>errors.push(e.message));
    await p.goto(process.env.SOURCE_URL || "http://localhost:5180/");
    const seen = await p.evaluate(async reduced => {
      const {Replay,stageHtml,fitStage}=await import("/stage.js"), {buildSetup,simulate}=await import("/sim.js"), {FOES}=await import("/data.js"), {localize}=await import("/locale.js");
      localize("vi"); const out=[], app=document.getElementById("app"), nap=ms=>new Promise(r=>setTimeout(r,ms));
      for(const key of Object.keys(FOES).filter(k=>FOES[k].boss)) {
        const s=buildSetup([{key:"reginald",isMain:true,level:7,col:2,row:0},{key:"nell",level:7,col:1,row:1},{key:"hilda",level:7,col:0,row:2}],[key],{lvl:3});
        let r,at=-1; for(let seed=1;seed<60 && at<0;seed++) { r=simulate(s,{seed}); at=r.frames.findIndex(f=>f.kind==="turn"); }
        app.innerHTML=stageHtml(s.units); fitStage(document.querySelector(".stagebox"));
        const q=new Replay(app); q.settings={lang:"vi",camera:true,cutin:"full"}; q.reduced=reduced; q.speed=3; q.apply(r.frames[at-1],s.units);
        const boss=document.getElementById("u-e0"), before=boss.classList.contains("turned"), run=q.play([r.frames[at]],s.units,{});
        while(!document.querySelector(".cutin.turning")) await nap(10);
        await document.querySelector(".burst-art img").decode(); await nap(250);
        const box=document.querySelector(".stagebox").getBoundingClientRect(), words=document.querySelector(".cutin q").getBoundingClientRect();
        const quote=document.querySelector(".cutin q").textContent; await run;
        out.push({key,quote:quote===FOES[key].turn.quote[1],inside:words.left>=box.left-1&&words.right<=box.left+box.width*.56,before,after:boss.classList.contains("turned"),half:!!boss.querySelector(".bar.halved"),tidy:!document.querySelector(".cutin.on")});
      }
      return out;
    },reducedMotion==="reduce");
    assert.equal(seen.length,14);
    for(const s of seen) assert.ok(s.quote&&s.inside&&!s.before&&s.after&&s.half&&s.tidy,JSON.stringify({width,...s}));
    assert.deepEqual(errors,[]); await p.close();
  }
  console.log("Fourteen bosses turn the tables, phone, desktop and reduced motion OK");
} finally { await browser.close(); }
