// Small scenes on the road and in town: who may choose what, and what it costs.
import { CHARACTERS } from "../data.js";
import { TALES, WAYSIDE, TOWN_SCENES } from "../content/story/encounters.js";
import { SEQUELS } from "../content/story/sequels.js";
import { CLIPPINGS } from "../content/story/saga.js";
import { saga } from "./saga.js";
import { squad } from "./squad.js";
import { areaOf } from "./areas.js";
import { draw, gainRelic } from "./collection.js";
import { testers, attempt, knock, LESSON } from "./checks.js";

// state.told={id:{at,pick}}: when a scene was last met and what was chosen, kept between journeys.
// Whatever was met longest ago comes next; the seed decides between scenes that are new. A daily looks the same for everyone, so it ignores this.
const LATER=3;
const memory=(j,told)=>j.daily ? {} : told??{};
const last=(told,id)=>Number(told[id]?.at)||0;
const oldest=(list,start,told)=>list.map((_,i)=>list[(start+i)%list.length]).reduce((a,t)=>last(told,t.id)<last(told,a.id)?t:a);
const latest=told=>Math.max(0,...Object.keys(told).map(id=>last(told,id)));
export function remember(state,id,pick) {
  if(state.J?.daily) return;
  const told=state.told??={}; told[id]={at:latest(told)+1,pick};
}
export function sceneOf(j,id,told) {
  const list=TOWN_SCENES[id];
  return list && oldest(list,((j.seed>>>0)%997+Math.floor(j.watch/2)+id.length)%list.length,memory(j,told));
}
export function taleOf(j,told) {
  const d=j.delve, list=[...TALES[areaOf(d.region)?.final]??[],...WAYSIDE];
  const start=((j.seed>>>0)%991+d.region.length+j.watch)%list.length, past=memory(j,told), now=latest(past);
  // Somebody met a few scenes ago turns up again, once the party has had time to miss them.
  const back=SEQUELS.filter(t=>last(past,t.after) && now-last(past,t.after)>=LATER);
  const next=back.find(t=>!last(past,t.id)) ?? oldest([...list,...back],start,past);
  if(!next.recall) return next;
  const line=next.recall[past[next.after]?.pick]??next.recall[0];
  return {...next,text:next.text.map((x,i)=>`${line[i]} ${x}`)};
}
export function previewTale(j,tale) {
  const party=squad(j);
  return {
    ...tale,
    voices:party.flatMap((k,i)=>tale.voices[CHARACTERS[k].cls] && party.findIndex(o=>CHARACTERS[o].cls===CHARACTERS[k].cls)===i ? [{who:k,line:tale.voices[CHARACTERS[k].cls]}] : []),
    options:tale.options.map(o=>({...o,allowed:!o.cls || party.some(k=>CHARACTERS[k].cls===o.cls),testers:o.need?testers(j,o.skill,o.need):[]}))
  };
}
// Applies one choice. A bad roll hurts, but never kills.
export function settleTale(state,tale,index,roll,who) {
  const j=state.J, option=previewTale(j,tale).options[index];
  if(!option?.allowed) return null;
  const check=option.need ? attempt(j,option.skill,option.need,roll(tale.id,index),who) : null;
  if(option.need && !check) return null;
  const out=check ? (check.ok ? option.win : option.lose) : option.out, hurt=check && !check.ok && out.hp<0;
  remember(state,tale.id,index);
  const got=[], party=squad(j), walking=!!j.delve;
  for(const k of party) {
    if(out.hp && !hurt && walking) { const hp=j.hp[k]??1; j.hp[k]=out.hp>0 ? Math.min(1,hp+out.hp) : Math.max(Math.min(hp,.15),hp+out.hp); }
    if(out.xp) j.xp[k]=(j.xp[k]??0)+out.xp;
  }
  if(hurt && walking) got.push(["knock",{who:check.who,hp:knock(j,check.who,out.hp)}]);
  else if(out.hp && walking) got.push(["hp",out.hp]);
  if(out.xp) got.push(["xp",out.xp]);
  if(check && !check.ok) { j.xp[check.who]=(j.xp[check.who]??0)+LESSON; got.push(["lesson",{who:check.who,xp:LESSON}]); }
  if(out.charge) { j.charge=out.charge; got.push(["charge"]); }
  if(out.sight) { j.prep=25; got.push(["prep"]); }
  // In town there is nothing to heal, so a kind turn is remembered as a lesson instead.
  if(out.hp>0 && !walking) { for(const k of party) j.xp[k]=(j.xp[k]??0)+10; got.push(["xp",10]); }
  if(out.relic) {
    const [k]=draw(state,1,()=>roll(tale.id+":relic",0));
    if(k) { gainRelic(state,k); got.push(["relic",k]); }
    else { for(const x of party) j.xp[x]=(j.xp[x]??0)+20; got.push(["xp",20]); }
  }
  if(out.clip) {
    const s=saga(state);
    if(s.clips<CLIPPINGS.length) got.push(["clip",s.clips++]);
    else { for(const k of party) j.xp[k]=(j.xp[k]??0)+15; got.push(["xp",15]); }
  }
  return {text:out.text,check,got};
}
