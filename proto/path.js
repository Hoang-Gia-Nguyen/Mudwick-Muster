// Expedition maps: rows of stops joined by forking paths. The party walks from the entrance (row 0) to the last stop
// and never turns back. Everything here is seeded and free of the page, so tests and balance scripts can walk it too.
import { TRAITS } from "./content/traits.js";
export const COLS=4;
// What a stop can be. "end" is the way down, or the guardian on the last floor.
export const KINDS=["start","fight","elite","event","rest","chest","vault","trader","captive","end"];
// What a won fight leaves behind, shown on the map beforehand: a head start for the next fight, food or a lesson.
// Relics are rare: only tough fights, guardians, chests, iron doors, the swap stall and a few meetings have them.
export const SPOILS=["spark","feast","lesson"];

const MARSH={1:["netter","toad","piglet","mimic","slinger"],2:["brute","netter","mimic","toad","piglet"]}, OFFICE=["clerk","slinger","mimic","brawler","netter"];
export const poolOf=(region,floor,route)=>region.monsters?.[floor] ?? (route==="crypt" && floor>1 ? OFFICE : MARSH[Math.min(2,floor)]);

function rng(seed) { let a=seed>>>0; return ()=>{ a=(a+0x6d2b79f5)>>>0; let t=a; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; }; }
const WEIGHTS={fight:40,event:30,chest:5,rest:13,elite:9,vault:4,trader:5};

// o: pool (foes), rows, long (one of several deep floors), boss (guardian key, last floor only), guards, captive (is somebody waiting here?), gentle (first steps of a new party)
export function genMap(seed,floor,o) {
  const r=rng(seed*31+floor*977), rows=o.rows??6, pick=list=>list[Math.floor(r()*list.length)];
  const nodes=[{id:"0-0",row:0,col:1.5,kind:"start",next:[]}], at=(row,col)=>nodes.find(n=>n.row===row&&n.col===col);
  const add=(row,col)=>at(row,col) ?? (nodes.push({id:row+"-"+col,row,col,kind:null,next:[]}),nodes.at(-1));
  const join=(a,b)=>{ if(!a.next.includes(b.id)) a.next.push(b.id); };
  const crosses=(row,from,to)=>from!==to && !!at(row,to)?.next.includes((row+1)+"-"+from);
  // Four walkers leave the entrance and wander down. Where they meet, paths join.
  const first=[0,1,2,3].sort(()=>r()-.5);
  for(let w=0;w<4;w++) {
    let col=first[w%3]; join(nodes[0],add(1,col));
    for(let row=1;row<rows;row++) {
      const to=pick([col-1,col,col+1].filter(c=>c>=0&&c<COLS&&!crosses(row,col,c)));
      join(at(row,col),add(row+1,to)); col=to;
    }
  }
  // Some dead-straight stretches get a second way out, so there is something to decide.
  for(const n of nodes.filter(n=>n.row>0&&n.row<rows&&n.next.length===1)) {
    const more=[n.col-1,n.col+1].filter(c=>at(n.row+1,c)&&!n.next.includes((n.row+1)+"-"+c)&&!crosses(n.row,n.col,c));
    if(more.length&&r()<.6) join(n,at(n.row+1,pick(more)));
  }
  const end={id:"end",row:rows+1,col:1.5,kind:"end",next:[]};
  if(o.boss) {
    // Every road meets at one camp before the guardian.
    const camp={id:rows+"-camp",row:rows,col:1.5,kind:"rest",next:["end"]};
    for(const n of nodes) if(n.row===rows-1) n.next=[camp.id];
    nodes.splice(0,nodes.length,...nodes.filter(n=>n.row<rows),camp);
  } else for(const n of nodes.filter(n=>n.row===rows)) n.next.push("end");
  nodes.push(end); nodes.sort((a,b)=>a.row-b.row||a.col-b.col);

  const byId=Object.fromEntries(nodes.map(n=>[n.id,n])), parents=n=>nodes.filter(p=>p.next.includes(n.id));
  const special=k=>k!=="fight"&&k!=="event";
  // Nobody is ever forced into an elite, and the same special stop never comes twice in a row.
  const fits=(n,kind)=>{
    const up=parents(n), beside=up.flatMap(p=>p.next).filter(id=>id!==n.id).map(id=>byId[id]);
    if(kind==="elite" && (n.row<3 || up.some(p=>p.next.length<2) || beside.some(b=>b.kind==="elite"))) return false;
    if(kind==="trader" && n.row<3) return false;
    return !special(kind) || ![...up,...beside,...n.next.map(id=>byId[id])].some(m=>m.kind===kind);
  };
  const free=nodes.filter(n=>n.row>0&&n.row<=rows);
  for(const n of free) {
    if(n.row===1) { n.kind="fight"; continue; }
    if(n.kind) continue;
    const open=Object.keys(WEIGHTS).filter(k=>fits(n,k)); let roll=r()*open.reduce((s,k)=>s+WEIGHTS[k],0);
    n.kind=open.find(k=>(roll-=WEIGHTS[k])<0)??"fight";
  }
  if(o.captive) { const row2=free.filter(n=>n.row===2); row2.sort((a,b)=>parents(b).length-parents(a).length)[0].kind="captive"; }
  for(const kind of ["rest","event","elite"]) if(!free.some(n=>n.kind===kind)) {
    const spare=free.filter(n=>n.row>1 && !(n.row===rows&&o.boss) && n.kind!=="captive" && fits(n,kind) && (n.kind==="fight" || free.filter(m=>m.kind===n.kind).length>1));
    if(spare.length) pick(spare).kind=kind;
  }
  // Long expeditions start small and fill up floor by floor; a short trip is busy from the start.
  const crowd=o.long ? [0,.08,.2][Math.min(2,floor-1)] : .48;
  const plain=o.pool.filter(k=>k!=="mimic"), squad=size=>{ const bag=[...plain], out=[]; while(out.length<size) out.push(bag.length ? bag.splice(Math.floor(r()*bag.length),1)[0] : pick(plain)); return out; };
  for(const n of free) {
    if(n.kind==="fight") { n.foes=squad(o.gentle&&n.row<4 ? 2 : n.row===1 ? (o.long&&floor===1&&r()<.7 ? 1 : 2) : r()<crowd ? 3 : 2); if(n.row>1&&r()<.22) n.nap=true; }
    else if(n.kind==="elite") n.foes=squad(3);
    else if(n.kind==="event" && n.row>2 && r()<.18) n.foes=squad(2);
    else if(n.kind==="chest" && o.pool.includes("mimic") && r()<.25) n.foes=["mimic"];
  }
  // Roads that part offer different spoils, so two fights side by side are still a choice.
  for(const n of free) if(n.kind==="fight") {
    const taken=parents(n).flatMap(p=>p.next).map(id=>byId[id].spoils), left=SPOILS.filter(s=>!taken.includes(s));
    n.spoils=pick(left.length ? left : SPOILS);
  }
  // An even match: every tough fight has a trait of its own, never the same twice on one floor while there are others left.
  if(o.wild) { const bag=[]; for(const n of free) if(n.kind==="elite") { if(!bag.length) bag.push(...Object.keys(TRAITS)); n.trait=bag.splice(Math.floor(r()*bag.length),1)[0]; } }
  if(o.boss) end.foes=[o.boss,...(o.guards??[])];
  return {rows,nodes};
}

export const nodeOf=(d,id=d.at)=>d.map.nodes.find(n=>n.id===id);
export const nexts=d=>d.open ? [] : nodeOf(d).next.map(id=>nodeOf(d,id));
// Everything still ahead, the present stop included, nearest first.
export function ahead(d) {
  const list=[nodeOf(d)];
  for(const n of list) for(const id of n.next) if(!list.some(m=>m.id===id)) list.push(nodeOf(d,id));
  return list;
}
// How many rows ahead the party can tell what waits there. Paths and the last stop always show.
export const sightRadius=(night,nightSight)=>(night ? 1 : 3)+(nightSight ? 1 : 0);
export const known=(d,n)=>n.kind==="start" || n.kind==="end" || d.seen.includes(n.id);
export function look(d,rad) {
  const row=nodeOf(d).row; d.rad=rad;
  d.seen=[...new Set([...d.seen,...d.map.nodes.filter(n=>n.row<=row+rad).map(n=>n.id)])];
}
export const enter=(d,map)=>Object.assign(d,{map,at:"0-0",open:false,seen:[],trail:["0-0"]});
export function step(d,id) {
  if(!nexts(d).some(n=>n.id===id)) return null;
  d.at=id; d.open=true; d.trail.push(id); d.turn=(d.turn??0)+1;
  return nodeOf(d);
}
