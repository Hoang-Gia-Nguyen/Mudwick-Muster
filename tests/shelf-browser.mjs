// The relic shelf: everything in sight on a phone, and a swap in two taps.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open, stage, strong, team } from "./play.mjs"; import { RELICS } from "../proto/content/relics.js";
const b=await chromium.launch({executablePath:process.env.CHROMIUM}), all=Object.keys(RELICS);
try { for(const [width,height,lang] of [[375,667,"vi"],[320,640,"en"],[390,844,"vi"],[1280,800,"vi"]]) {
  const {p,click,count,state,edit,look,done}=await open(b,{width,height,lang,change:s=>{ s.relics=all.slice(0,12); s.J.relics=all.slice(0,3); }}), J=async()=>(await state()).J;
  await click("heroes"); await click("shelf"); assert.equal(await count(".worn-row .tile.worn"),3); assert.equal(await count(".relic-grid .tile"),9); assert.equal(await count('.relic-grid [disabled]'),0);
  if(height>800) assert(await p.evaluate(()=>{const d=document.querySelector("dialog"); return d.scrollHeight<=d.clientHeight+1;}),"nine relics need no scrolling");
  await look("shelf"); await click("shelf",`[data-k="${all[5]}"]`); assert.equal(await count(".swaps button"),3); await look("shelf-swap");
  await p.evaluate(()=>Promise.all(document.querySelector("dialog").getAnimations().map(a=>a.finished.catch(()=>0)))); const foot=await p.evaluate(()=>[...document.querySelectorAll(".sheet-foot>button,.sheet-foot .swaps button")].map(e=>{const r=e.getBoundingClientRect(); return [e.textContent,Math.round(r.bottom),Math.round(r.height)];})); assert(foot.every(([,end,tall])=>end<=height && tall>=44),`${width} ${JSON.stringify(foot)}`);
  await p.locator('.swaps [data-i="1"]').click(); assert.deepEqual((await J()).relics,[all[0],all[5],all[2]]); await look("shelf-done");
  await click("wear"); assert.deepEqual((await J()).relics,[all[0],all[2]]); assert.equal(await count(".tile.none"),1);
  await click("shelf",`[data-k="${all[7]}"]`); await click("wear"); assert.deepEqual((await J()).relics,[all[0],all[2],all[7]]); await click("closedlg");
  // A relic won with no room left can be swapped in from the page after the stage.
  await edit(s=>{ stage(s,"end",["troll"]); s.J.delve.open=false; s.J.reward={loot:"boss",xp:0,options:all.slice(14,17),last:true,foes:["troll"]}; });
  await p.locator(".relic-pick").first().click({position:{x:50,y:20}}); await p.waitForFunction(()=>document.body.dataset.screen==="end"); for(let i=0;i<9 && await p.evaluate(()=>document.querySelector("dialog").open);i++) await p.locator('dialog [data-act="closedlg"]').first().click();
  await look("shelf-won"); await p.locator('.note [data-act="shelf"]').click(); await p.locator('.swaps [data-i="0"]').click(); assert.equal((await J()).relics[0],all[14]); await click("closedlg"); assert.equal(await count(".note"),0);
  await done(); } console.log("Relic shelf: all in sight, swapped in two taps, also right after a stage OK"); } finally { await b.close(); }
