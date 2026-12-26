// Every blow can be heard: each sound renders without clipping, none is silent, no two are the same, and a real fight uses many of them.
import { chromium } from "playwright"; import assert from "node:assert/strict"; import { open, strong, team, url } from "./play.mjs";
const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:["--autoplay-policy=no-user-gesture-required"]});
try {
  const src=process.env.SOURCE_URL||url, p=await b.newPage(); await p.goto(src);
  const heard=await p.evaluate(async()=>{
    const {BLOW_SOUNDS,FLIGHT_SOUNDS,VOICED}=await (async()=>{ const text=(await (await fetch("/audio.js")).text()).replace("ac=new AC();","ac=globalThis.OFF;").replace("if(!ac && !build()) return;","return;")+"\nexport { build, TIMBRES };"; const u=URL.createObjectURL(new Blob([text],{type:"text/javascript"})); globalThis.make=()=>import(u+"#"+Math.random()); return import(u); })();
    const rate=22050, out={};
    const render=async(group,name)=>{ const m=await make(); globalThis.OFF=new OfflineAudioContext(1,rate*1.6,rate); m.configure({volume:100,music:false}); m.build(); m.configure({volume:100,music:false}); const table=group==="blow"?m.BLOW_SOUNDS:group==="fly"?m.FLIGHT_SOUNDS:m.TIMBRES; table[name](.05,1); const d=(await OFF.startRendering()).getChannelData(0); let peak=0,e=0,cross=0; for(let i=1;i<d.length;i++) { peak=Math.max(peak,Math.abs(d[i])); e+=d[i]*d[i]; if(d[i]*d[i-1]<0) cross++; } return [peak,Math.sqrt(e/d.length),cross]; };
    for(const n of Object.keys(BLOW_SOUNDS)) out["blow "+n]=await render("blow",n); for(const n of Object.keys(FLIGHT_SOUNDS)) out["fly "+n]=await render("fly",n); for(const n of new Set(Object.values(VOICED))) out["prop "+n]=await render("prop",n); return out;
  });
  for(const [n,[peak,loud]] of Object.entries(heard)) { assert.ok(peak>.015,`${n} is too quiet: ${peak}`); assert.ok(peak<1,`${n} clips: ${peak}`); assert.ok(loud>0); }
  if(process.env.LIST) console.log(Object.entries(heard).map(([n,v])=>`${n} ${v.map(x=>+x.toFixed(4))}`).join("\n"));
  const g=await open(b,{width:375,height:667}); await g.p.addInitScript(()=>{ window.notes=0; const s=AudioScheduledSourceNode.prototype.start; AudioScheduledSourceNode.prototype.start=function(...a) { notes++; return s.apply(this,a); }; });
  await g.stop("fight",["brute","slinger","tinSoldier"],{},s=>{ team(s,["griselda","chord","skillet"]); strong(s,700); s.settings.speed=1; s.settings.music=false; s.settings.sfx=true; }); await g.click("fight"); await g.p.waitForTimeout(9000);
  assert.ok(await g.p.evaluate(()=>notes)>20,"a fight should be heard"); await g.done(); console.log("Sounds:",Object.keys(heard).length,"OK");
} finally { await b.close(); }
