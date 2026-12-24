import assert from "node:assert/strict";
import { chromium } from "playwright";

// Run against the source server to exercise the presentation without spending a turn.
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
try {
  const p = await browser.newPage();
  await p.goto(process.env.SOURCE_URL || "http://localhost:5183/");
  const result = await p.evaluate(async () => {
    const { Replay, stageHtml, sprite } = await import("/stage.js");
    const { CHARACTERS, FOES, STATUS } = await import("/data.js");
    const { buildSetup } = await import("/sim.js");
    const { signatures, splash } = await import("/ultimate.js");
    const heroes = Object.entries({...CHARACTERS,...FOES}).filter(([,h])=>h.ult);
    const poses = new Set();
    for (const [key,hero] of heroes.filter(([,h])=>h.sprite)) {
      for (const pose of ["idle","wind","strike","hurt"]) {
        const img=new Image();
        img.src=sprite(key,pose);
        await img.decode();
        if(!img.naturalWidth) throw Error(hero.name+" "+pose);
        poses.add(img.src);
      }
    }
    if(poses.size<20) throw Error("Founder poses missing");
    const paths = new Set(), effects = new Set();
    const app = document.getElementById("app");
    const { units } = buildSetup([{key:"reginald",col:0,row:2}],["slinger"]);
    app.innerHTML = stageHtml(units) + '<div id="status-list"></div>';
    const replay = new Replay(app);
    replay.settings = {lang:"en",camera:true};
    const images = await Promise.all(heroes.map(async ([key])=>{
      const image = new Image();
      image.src = splash(key);
      await image.decode();
      return image;
    }));
    for (const [key,h] of heroes) {
      const run = replay.cutIn({...h.ult,key,who:h.name,side:FOES[key]?1:0},"full");
      const img=document.querySelector(".burst-art img");
      await img.decode();
      paths.add(img.src);
      effects.add(signatures[key].slice(0,2).join());
      await new Promise(requestAnimationFrame);
      replay.skipCut=true;
      await run;
    }
    replay.setCam(1.2,900,80);
    await new Promise(done=>setTimeout(done,450));
    const box=document.querySelector(".stage").getBoundingClientRect();
    const fits=[...document.querySelectorAll(".u")].every(el=>{
      const r=el.getBoundingClientRect();
      return r.left>=box.left && r.right<=box.right && r.bottom<=box.bottom;
    });
    for (const key of Object.keys(STATUS)) {
      replay.apply({units:units.map(u=>({...u,tenacity:0,st:[{k:key,n:1,dur:3}]}))},units);
      if(document.querySelectorAll(".sts .glyph").length!==units.length ||
        document.querySelector(".sts small").textContent!=="3") throw Error(key);
    }
    replay.apply({units:units.map(u=>({...u,st:[],tenacity:0}))},units);
    if(document.querySelector(".sts") || document.querySelector("#status-list .condition")) throw Error("Expired status");
    return {casters:heroes.length,images:images.length,paths:paths.size,effects:effects.size,fits};
  });
  console.log(result);
  assert.ok(result.fits && result.casters>=58);
  // The Final Draft is printed from the leader's own art, so it brings no picture of its own.
  assert.equal(result.paths,result.casters-1);
  assert.equal(result.effects,result.casters);
} finally { await browser.close(); }
