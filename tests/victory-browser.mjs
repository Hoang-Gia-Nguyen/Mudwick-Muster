// The page after a win: short on a phone, grand after a boss, supper last when nobody is hurt.
import assert from "node:assert/strict"; import { open, stage, strong, team } from "./play.mjs";
import { chromium } from "playwright";
const b=await chromium.launch({executablePath:process.env.CHROMIUM}), shots=process.env.SHOTS;
try { for(const [width,height] of [[390,844],[320,700],[1280,800]]) {
  const {p,click,edit,done}=await open(b,{width,height});
  const show=async(reward,hp)=>{ await edit(s=>{ stage(s,"fight",["toad"]); const j=s.J; for(const k of [j.main,...j.party]) j.hp[k]=hp; j.delve.open=false; j.reward={xp:40,drill:16,options:[],why:null,closer:[],fresh:[],fallen:[],camp:{id:"spark"},...reward}; }); await p.locator(".triumph").waitFor(); assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)); };
  const look=async n=>{ if(shots) { await p.waitForTimeout(2300); await p.screenshot({path:`${shots}/${n}${width}.png`}); } }, order=()=>p.locator('[data-act="prize"]').evaluateAll(e=>e.map(x=>x.dataset.k));
  await show({},.6); assert.equal((await order())[0],"heal"); assert.equal(await p.locator(".felled").count(),0); await look("win");
  if(width===390) assert(await p.locator('[data-act="prize"]').first().evaluate(e=>{const r=e.getBoundingClientRect(); return r.bottom<=innerHeight && r.top>innerHeight*.4;}),"the choice is in sight");
  assert.equal(await p.locator(".upnext .who>*").count(),2,"who is next"); assert((await p.locator(".upnext").innerText()).length>8);
  if(width<900) assert(await p.locator(".next-steps").evaluate(e=>e.getBoundingClientRect().height<innerHeight*.5 && [...e.querySelectorAll(".opt")].every(x=>x.offsetWidth>innerWidth*.8 && x.offsetHeight>=48)),"three full lines under the thumb");
  await show({},1); assert.equal((await order()).at(-1),"heal");
  for(const felled of [["troll"],["crownedKraken","giantInkDevil"]]) { await show({felled,options:["pen","drum","pie"]},.8); assert.equal(await p.locator(".felled figure").count(),felled.length); assert(await p.locator(".felled img").evaluateAll(e=>e.every(i=>i.naturalWidth))); await look("boss"+felled.length); }
  await click("prize",'[data-k="heal"]'); await p.locator('[data-act="fight"]').waitFor(); await done();
} console.log("Victory page: short, grand after a boss, supper last OK"); } finally { await b.close(); }
