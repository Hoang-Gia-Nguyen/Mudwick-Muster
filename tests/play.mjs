// Browser tests: opens the game on a save of the test's own making, and puts chosen stops in front of the party.
import assert from "node:assert/strict";
import { load } from "../proto/engine/save.js";

export const url=process.env.GAME_URL||"http://localhost:5180/", shots=process.env.SHOTS;
// A brand-new save, changed by the test before the game ever sees it. Always the same seed, so luck plays no part.
export function fresh(change=()=>{}) {
  const s=JSON.parse(JSON.stringify(load({getItem:()=>null}))); s.seed=s.J.seed=5; s.settings.lang="vi"; s.journeys=1; change(s); return s;
}
export async function open(browser,{width=390,height=844,lang="vi",change,quiet=false,...more}={}) {
  const c=await browser.newContext({viewport:{width,height},locale:lang==="vi"?"vi-VN":"en-US",...(quiet?{reducedMotion:"reduce"}:{}),...more}), p=await c.newPage(), errors=[]; p.setDefaultTimeout(12000);
  p.on("pageerror",e=>errors.push(e.message)); p.on("console",m=>{if(m.type()==="error" && !/Failed to load resource/.test(m.text()))errors.push(m.text())}); // a fault in the drawing of a fight is only logged p.on("response",r=>{if(r.status()>=400)errors.push(r.url())});
  const click=(a,x="")=>p.locator(`[data-act="${a}"]${x}:visible`).first().click(), count=x=>p.locator(x).count();
  const state=()=>p.evaluate(()=>JSON.parse(localStorage.dm2)), screen=()=>p.evaluate(()=>document.body.dataset.screen);
  const put=async s=>{ await p.evaluate(t=>{localStorage.dm2=t;},JSON.stringify(s)); await p.reload(); await p.waitForFunction(()=>document.body.dataset.screen); };
  const edit=async change=>{ const s=await state(); change(s); await put(s); };
  // The party stands before one stop of its own making; what happens there is the test's business.
  const stop=async(kind,foes,extra={},change=()=>{})=>{ await edit(s=>{ stage(s,kind,foes,extra); change(s); }); if(!foes) await click("visit"); else if(await screen()!=="setup") await click("visit"); };
  const fits=async name=>{ assert(await p.evaluate(()=>{const d=document.querySelector("dialog");return document.documentElement.scrollWidth<=innerWidth && (!d.open || d.scrollWidth<=d.clientWidth);}),`${name} overflows at ${width}`); };
  const look=async name=>{ await fits(name); if(shots) { await p.waitForTimeout(700); await p.screenshot({path:`${shots}/${name}-${width}.png`}); } };
  // Runs a fight to its end and waits for the page after it.
  const fight=async()=>{ await click("fight"); await click("stopb"); await p.waitForFunction(()=>document.body.dataset.screen!=="battle"||document.querySelector('[data-act="afterbattle"]')); };
  await p.goto(url); const s=fresh(change); s.settings.lang=lang; await put(s);
  return {p,c,errors,click,count,state,screen,put,edit,stop,fits,look,fight,done:async()=>{ assert.deepEqual(errors,[]); await c.close(); }};
}
export function stage(s,kind,foes,extra={}) {
  const j=s.J, d=j.delve, end={id:"end",row:kind==="end"?1:2,kind:"end",next:[],foes:["troll","netter"],...(kind==="end"?{...(foes?{foes}:{}),...extra}:{})};
  const own=kind==="fight" ? "one" : kind, nodes=[{id:"start",row:0,kind:"start",next:[kind==="end"?"end":own]},...(kind==="end"?[]:[{id:own,row:1,kind,next:["end"],...(foes?{foes}:{}),...extra}]),end];
  delete j.encounter; j.reward=null; j.over=null; j.loc="delve";
  j.delve={region:"marsh",tier:0,level:2,might:0,fallen:[],log:[],...d,map:{nodes},at:nodes[1].id,open:true,trail:["start",nodes[1].id]};
}
export const strong=(s,xp=940)=>{ for(const k of [s.J.main,...s.J.party]) { s.J.xp[k]=xp; if(xp>=940) s.advances[k]=0; } };
export const team=(s,keys)=>{ [s.J.main,...s.J.party]=keys; for(const k of keys) if(!s.unlocked.includes(k)) s.unlocked.push(k); };
