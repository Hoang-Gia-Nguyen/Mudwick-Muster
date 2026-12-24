import { CHARACTERS, EVENTS, TOWN, ITEMS } from "../data.js";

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
      return {
        label:o.label, cls, easier,
        allowed:!cls || party(j).some(k=>CHARACTERS[k].cls===cls),
        need:o.dice ? o.dice.need-(easier?1:0) : null
      };
    })
  };
}

export function settleTownEvent(j,id,index,roll) {
  const event=previewTownEvent(j,id), preview=event?.options[index];
  if (!preview?.allowed || j.node!==id || j.encounter) return null;
  const choice=EVENTS[TOWN[id].event].options[index];
  const need=preview.need, die=need ? roll(id,index) : null;
  const out=need ? (die>=need?choice.win:choice.lose) : choice.out;
  let message=out.text, got="";
  if(out.item && !j.items.includes(out.item)) {
    j.items.push(out.item);
    got=ITEMS[out.item];
    message+=` (Got: ${got})`;
  }
  if(out.flag) j.flags[out.flag]=true;
  for(const k of party(j)) {
    if(out.dignity) j.hp[k]=Math.min(1,Math.max(.15,(j.hp[k]??1)+out.dignity/100));
    if(out.xp) j.xp[k]=(j.xp[k]??0)+out.xp;
  }
  j.done[id]=true;
  j.watch++;
  return {title:event.title,message,text:out.text,got,die,need};
}
