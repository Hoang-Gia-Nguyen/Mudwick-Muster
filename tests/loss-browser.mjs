// A lost fight says what would have helped, or says plainly that no single change would.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open, stage, strong, team } from "./play.mjs";
const b=await chromium.launch({executablePath:process.env.CHROMIUM});
try{ for(const [width,lang,xp] of [[390,"vi",0],[320,"en",0],[390,"vi",2920]]) {
  const {p,stop,fight,look,done}=await open(b,{width,lang,quiet:true}), kinds=new Set();
  for(const [hp,level] of [...[1,.8,.4].flatMap(hp=>(xp?[15,17,19,20]:[1,2,3,4,5,6,8]).map(n=>[hp,n])),[.15,20]]) { if(kinds.has("try") && level<20) continue;
    await stop("end",["troll","netter","slinger"],{},s=>{ s.seed=s.J.seed=7; team(s,["griselda","hilda","reginald"]); strong(s,xp); for(const k of [s.J.main,...s.J.party]) s.J.hp[k]=hp; Object.assign(s.J.delve,{level,might:level<20?0:40}); }); await fight();
    const why=p.locator(".result.lost .why").first(); await p.waitForTimeout(300); if(!await why.count()) continue; const text=await why.innerText(); kinds.add(/Nên thử|Worth trying/.test(text)?"try":/Trận này đổi|No single/.test(text)?"none":"close"); console.log(width,lang,hp,level,text.replace(/\n/g," | "));
    assert.match(text,lang==="vi"?/Nên thử|Suýt thắng|Trận này đổi/:/Worth trying|So close|No single change/); assert.doesNotMatch(text,/undefined|null|NaN/); await look(`loss-${xp}-${level}`); }
  assert((xp || kinds.has("try")) && kinds.has("none"),[...kinds].join()); await done(); } console.log("A loss names what would have helped OK"); } finally { await b.close(); }
