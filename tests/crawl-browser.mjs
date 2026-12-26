// The expedition map: choosing, walking, every kind of stop, reloads, keys, and saves from the old tile maze.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { road } from "./road.mjs";

const maze=JSON.parse(readFileSync(new URL("./fixtures/maze.json",import.meta.url)));
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try {
  const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  const errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  p.on("response",r=>{if(r.status()>=400)errors.push(r.url())});
  p.setDefaultTimeout(9000);
  const tap=(a,s="")=>p.locator(`[data-act="${a}"]${s}`).first().tap();
  // A relic's text can hold a keyword that opens its own explanation, so aim for the relic's name in the corner.
  const take=()=>p.locator('[data-act="prize"]').first().tap({position:{x:60,y:18}});
  const J=()=>p.evaluate(()=>JSON.parse(localStorage.dm2).J);
  const edit=async(f,a)=>{ await p.evaluate(f,a); await p.reload(); await p.locator(".pathmap").waitFor(); };
  const capture=async name=>{
    await p.waitForTimeout(360);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name);
    if(process.env.SHOTS) await p.screenshot({path:process.env.SHOTS+"/"+name+".png"});
  };
  // One stop straight ahead, then wait until it has been settled.
  const visit=async(kind,foes,extra)=>{ await edit(road,[kind,foes,null,extra]); await p.keyboard.press("ArrowDown"); };
  await p.goto(process.env.GAME_URL||"http://localhost:5183/");
  await p.locator("select").first().selectOption("vi");
  await tap("newjourney"); await tap("inspect");await tap("main");await tap("hire");await tap("hire");
  await tap("sel",'[data-id=marsh]');await tap("go");await tap("enterdelve");
  await p.locator(".pathmap").waitFor(); await capture("path-start");
  // Party health sits above the map, and town errands stay out of the way out here.
  assert.equal(await p.locator(".party-strip .hpbar").count(),3); assert.equal(await p.locator(".party-strip").isVisible(),await p.evaluate(()=>innerWidth<=820)); assert.equal(await p.locator(".storyline").count(),0);

  // Looking at a stop costs nothing. Far stops keep their secret, and only linked stops can be reached.
  const before=await J();
  assert(await p.locator(".stop.hidden").count()>0); assert(await p.locator(".stop.open").count()>1);
  await tap("stop",".open"); assert(await p.locator(".stop-info .foechip").count()); assert.deepEqual(await J(),before); await capture("path-pick");
  await p.locator(".stop.stairs").tap(); assert.equal(await p.locator('[data-act="walk"]').count(),0); await tap("stop",".stairs"); assert.deepEqual(await J(),before);
  // A mouse or finger on a stop must not push it off its place on the road.
  const spot=await p.locator(".stop.open").first().evaluate(e=>[e.offsetLeft,getComputedStyle(e).translate]); await p.locator(".stop.open").first().hover();
  assert.deepEqual(await p.locator(".stop.open").first().evaluate(e=>[e.offsetLeft,getComputedStyle(e).translate]),spot);
  await p.mouse.down(); await p.waitForTimeout(250); assert.deepEqual(await p.locator(".stop.open").first().evaluate(e=>[e.offsetLeft,getComputedStyle(e).translate]),spot); await p.mouse.move(5,5); await p.mouse.up();
  // Go: one stop, one step, straight into the fight, and a reload keeps it.
  await tap("stop",".open"); await tap("walk"); await p.locator('[data-act="fight"]').waitFor();
  let j=await J(); assert.equal(j.steps,1); assert.equal(j.delve.trail.length,2); assert(j.delve.open);
  await p.reload(); await p.locator('[data-act="fight"]').waitFor(); await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2);s.J.encounter=null;localStorage.dm2=JSON.stringify(s)});

  // On a short phone every stop to choose from is in sight above the bar, however far down the road the party is.
  const keep=await p.evaluate(()=>localStorage.dm2), size=p.viewportSize(); await p.setViewportSize({width:375,height:600});
  await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2);s.J.delve.open=false;localStorage.dm2=JSON.stringify(s);});
  for(let step=0;step<20;step++) {
    await p.reload(); await p.locator(".pathmap").waitFor(); await p.waitForTimeout(150);
    const seen=await p.locator(".stop.open").evaluateAll(l=>l.map(e=>{const r=e.getBoundingClientRect(),top=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return !!top && (top===e || e.contains(top));}));
    assert(seen.length && seen.every(Boolean),`step ${step}: a stop to choose is covered`);
    const more=await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2),d=s.J.delve,id=document.querySelector(".stop.open").dataset.id;if(document.querySelector(`.stop.stairs[data-id="${id}"]`)) return false;d.at=id;d.trail.push(id);d.open=false;localStorage.dm2=JSON.stringify(s);return true;});
    if(!more) break;
  }
  await p.setViewportSize(size); await p.evaluate(k=>{localStorage.dm2=k;},keep);

  // Rest: one choice, half a day passes, and only here can the party leave.
  await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2);for(const k of [s.J.main,...s.J.party])s.J.hp[k]=.3;localStorage.dm2=JSON.stringify(s)});
  await visit("rest"); await p.locator('[data-act="rest"]').first().waitFor(); await capture("path-rest");
  const watch=(await J()).watch; await p.reload(); await tap("visit"); await tap("rest",'[data-k="sleep"]');
  j=await J(); assert.equal(j.watch,watch+1); assert.equal(j.hp[j.main],.8); assert(!j.delve.open); assert.equal(await p.locator('[data-act="retreat"]').count(),1);
  await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2),k=s.J.party.pop();s.J.delve.fallen.push({key:k});localStorage.dm2=JSON.stringify(s)});
  await visit("rest"); await tap("restore"); j=await J(); assert.equal(j.party.length,2); assert.equal(j.hp[j.party[1]],.5); assert(j.delve.restored[j.party[1]]);
  const xp=j.xp[j.main]??0; await visit("rest"); await tap("rest",'[data-k="train"]'); assert((await J()).xp[j.main]>xp);
  // Every trade in the party has its own idea at the fire, and each one ends the stop.
  await visit("rest"); await p.locator(".fire-idea").first().waitFor(); const ideas=await p.locator(".fire-idea").evaluateAll(l=>l.map(e=>e.dataset.k)); assert(ideas.length>0 && ideas.length<=3); assert.equal(await p.locator(".hearth .seat").count(),1+(await J()).party.length); await capture("path-fire");
  for(const k of ideas) { await visit("rest"); const was=(await J()).watch; await tap("rest",`[data-k="${k}"]`); assert.equal((await J()).delve.open,false); assert.equal((await J()).watch-was,k==="Skulker"?0:1); }

  // Chest and iron door give relics; a chest with teeth and an ambush give a fight.
  await visit("chest"); await p.locator('[data-act="prize"]').first().waitFor(); await capture("path-chest"); const relics=(await J()).relics.length;
  await p.reload(); await take(); assert.equal((await J()).relics.length,relics+1); assert(!(await J()).delve.open);
  await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2);s.J.items.push("permit");localStorage.dm2=JSON.stringify(s)});
  await visit("vault"); await p.locator('[data-act="vault"]').first().waitFor(); await capture("path-vault"); await tap("vault"); assert.equal(await p.locator('[data-act="prize"]').count(),4); await tap("prize",'[data-k="heal"]');
  await visit("vault"); await tap("skipstop"); assert(!(await J()).delve.open);
  await visit("chest",["mimic"]); await p.locator('[data-act="fight"]').waitFor(); assert.equal((await J()).encounter.headStart[1],30);
  await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2);s.J.encounter=null;localStorage.dm2=JSON.stringify(s)});
  await visit("fight",["toad","netter"],{nap:true}); await p.locator('[data-act="fight"]').waitFor(); assert.equal((await J()).encounter.headStart[0],30);
  await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2);s.J.encounter=null;localStorage.dm2=JSON.stringify(s)});
  // The spoils of a fight show on the map and are paid out after it.
  await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2);for(const k of [s.J.main,...s.J.party]){s.J.xp[k]=940;s.J.hp[k]=1}localStorage.dm2=JSON.stringify(s)});
  await edit(road,["fight",["toad"],null,{spoils:"feast"}]); assert.equal(await p.locator(".pathmap .spoil.feast").count(),1);
  await p.keyboard.press("ArrowDown"); await tap("fight"); await tap("stopb"); await p.locator("body[data-screen=reward]").waitFor();
  assert.equal((await J()).reward.spoils,"feast"); assert.equal(await p.locator('[data-act="prize"]').count(),3); await capture("path-feast"); await tap("prize",'[data-k="heal"]');
  // The swap stall takes a relic or health, never both, and looking is free.
  await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2);s.J.relics=["fang","shell"];for(const k of [s.J.main,...s.J.party])s.J.hp[k]=.9;localStorage.dm2=JSON.stringify(s)});
  await visit("trader"); await p.locator('[data-act="paystall"]').waitFor(); await capture("path-trader"); assert.equal(await p.locator('[data-act="swapstall"]').count(),2);
  await tap("swapstall",'[data-k="fang"]'); j=await J(); assert.equal(j.relics.length,2); assert(!j.relics.includes("fang")); assert.equal(j.hp[j.main],.9); assert(!j.delve.open);
  await visit("trader"); await tap("paystall"); j=await J(); assert.equal(j.relics.length,3); assert(Math.abs(j.hp[j.main]-.7)<.001);
  await visit("trader"); await tap("skipstop"); assert.deepEqual((await J()).relics,j.relics);
  await visit("event"); await tap("tale"); await tap("closedlg"); assert.equal((await J()).delve.tales,1);
  // Somebody met on an earlier trip turns up again and remembers what was done.
  await p.evaluate(()=>{const s=JSON.parse(localStorage.dm2);s.told={campfire:{at:1,pick:2},heron:{at:9,pick:0}};localStorage.dm2=JSON.stringify(s)});
  await visit("event"); await p.locator('[data-act="tale"]').first().waitFor(); assert.match(await p.locator("dialog").first().innerText(),/cái nồi tốt nhất của bà/); await capture("path-sequel"); await tap("tale"); await tap("closedlg");
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.dm2).told.campfire2.at),10);

  // The stairs lead to the fork, and from there to the last floor with its guardian.
  await visit("end"); await tap("route",'[data-k="crypt"]'); await p.locator(".map-window.vaulted .stop.guardian").waitFor(); await capture("path-vaulted"); assert.equal((await J()).delve.floor,2);
  // Leaving keeps the exact stop.
  await visit("rest"); await tap("rest",'[data-k="sleep"]'); const kept=(await J()).delve; await tap("retreat"); await tap("doretreat");
  assert.equal((await J()).loc,"town"); assert.deepEqual((await J()).retreat.map,kept.map); assert.equal((await J()).retreat.at,"1-1");

  // A save from the tile maze opens on the same floor. One that stood before the guardian still does.
  await p.evaluate(maze=>{const s=JSON.parse(localStorage.dm2);delete s.J.retreat;s.J.loc="delve";s.J.route="regret";s.J.delve=maze;localStorage.dm2=JSON.stringify(s)},maze);
  await p.reload(); await p.locator(".pathmap").waitFor(); await tap("stop",".open"); await tap("walk"); await p.locator('[data-act="fight"]').waitFor();
  j=await J(); assert.equal(j.delve.region,"regret"); assert.equal(j.delve.floor,2); assert.equal(j.delve.F,undefined);
  const last=structuredClone(maze); last.floor=3; last.F.monsters.find(m=>m.id==="boss").alive=false;
  await p.evaluate(maze=>{const s=JSON.parse(localStorage.dm2);s.J.encounter=null;s.J.delve=maze;localStorage.dm2=JSON.stringify(s)},last);
  await p.reload(); await tap("visit"); await p.locator("body[data-screen=end]").waitFor(); assert((await J()).over.win);
  assert.deepEqual(errors,[]);
  console.log("Map, preview, every stop, reload, retreat and old saves OK");
} finally { await b.close(); }
