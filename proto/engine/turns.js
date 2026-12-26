// Who acts next, worked out from what a frame shows of everyone's charge. Nothing that has yet to happen is given away.
export function upcoming(units,count=6) {
  const all=units.filter(u=>u.alive).map(u=>({id:u.id,charge:u.charge??0,speed:u.speed??50,beat:!!u.beat,rate:1+(u.st.some(s=>s.k==="haste")?.4:0)-(u.st.some(s=>s.k==="slow")?.4:0)})), out=[];
  // Within one tick the fullest goes first. Whoever already had this tick waits for the next one.
  let queue=all.filter(u=>!u.beat); if(!queue.length) queue=[...all];
  for(let n=0;n<400 && out.length<count && all.length;n++) {
    for(const u of [...queue].sort((a,b)=>b.charge-a.charge || (a.id<b.id?-1:1))) { u.charge+=u.speed*u.rate; if(u.charge>=100) { u.charge-=100; out.push(u.id); } }
    queue=all;
  }
  return out.slice(0,count);
}
