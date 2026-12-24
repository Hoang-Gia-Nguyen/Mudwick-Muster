import { CHARACTERS, EVENTS, TOWN, ITEMS } from "../data.js";
import { testers, attempt, knock, LESSON } from "./checks.js";

function party(j) {
  return [j.main, ...j.party];
}

export function previewTownEvent(j, id) {
  const place=TOWN[id], event=EVENTS[place?.event];
  if (!event || j.loc!=="town" || j.over || j.done[id]) return null;
  const night=j.watch%2===1;
  return {
    title:event.title,
    text:typeof event.text==="string" ? event.text : event.text[night?"night":"day"],
    options:event.options.map(o=>{
      const cls=o.req?.cls;
      const easier=place.tag==="guarded" && night && o.tags?.includes("sneak");
      const need=o.dice ? o.dice.need-(easier?1:0) : null;
      return {
        label:o.label, cls, easier, need, skill:o.dice?.skill, testers:need?testers(j,o.dice.skill,need):[],
        allowed:!cls || party(j).some(k=>CHARACTERS[k].cls===cls)
      };
    })
  };
}

export function settleTownEvent(j,id,index,roll,who) {
  const event=previewTownEvent(j,id), preview=event?.options[index];
  if (!preview?.allowed || j.node!==id || j.encounter) return null;
  const choice=EVENTS[TOWN[id].event].options[index];
  const check=preview.need ? attempt(j,preview.skill,preview.need,roll(id,index),who) : null;
  if(preview.need && !check) return null;
  const out=check ? (check.ok?choice.win:choice.lose) : choice.out, failed=check && !check.ok;
  let message=out.text, got="";
  if(out.item && !j.items.includes(out.item)) {
    j.items.push(out.item);
    got=ITEMS[out.item];
    message+=` (Got: ${got})`;
  }
  if(out.flag) j.flags[out.flag]=true;
  for(const k of party(j)) {
    if(out.dignity && !failed) j.hp[k]=Math.min(1,Math.max(.15,(j.hp[k]??1)+out.dignity/100));
    if(out.xp) j.xp[k]=(j.xp[k]??0)+out.xp;
  }
  if(failed) {
    if(out.dignity) knock(j,check.who,out.dignity/100);
    j.xp[check.who]=(j.xp[check.who]??0)+LESSON;
  }
  j.done[id]=true;
  j.watch++;
  return {title:event.title,message,text:out.text,got,check};
}
