// The road through a stage: a line of stops the party walks from the entrance to the boss. engine/areas.js draws it.
export const nodeOf=(d,id=d.at)=>d.map.nodes.find(n=>n.id===id);
export const nexts=d=>d.open ? [] : nodeOf(d).next.map(id=>nodeOf(d,id));
// Everything still ahead, the present stop included, nearest first.
export function ahead(d) {
  const list=[nodeOf(d)];
  for(const n of list) for(const id of n.next) if(!list.some(m=>m.id===id)) list.push(nodeOf(d,id));
  return list;
}
export const enter=(d,map)=>Object.assign(d,{map,at:map.nodes[0].id,open:false,trail:[map.nodes[0].id]});
export function step(d,id) {
  if(!nexts(d).some(n=>n.id===id)) return null;
  d.at=id; d.open=true; d.trail.push(id);
  return nodeOf(d);
}
