// Browser tests: puts one chosen stop right in front of the party in the saved game. Runs inside the page.
export function road([kind,foes,floor,extra={}]) {
  const s=JSON.parse(localStorage.dm2), d=s.J.delve, end={id:"end",row:kind==="end"?1:2,col:1.5,kind:"end",next:[],...(kind==="end"&&foes?{foes}:{})};
  const nodes=[{id:"0-0",row:0,col:1.5,kind:"start",next:[kind==="end"?"end":"1-1"]}];
  if(kind!=="end") nodes.push({id:"1-1",row:1,col:1,kind,next:["end"],...(foes?{foes}:{}),...extra});
  Object.assign(d,{map:{rows:nodes.length-1,nodes:[...nodes,end]},at:"0-0",open:false,trail:["0-0"],seen:["1-1"]});
  if(floor) d.floor=floor;
  localStorage.dm2=JSON.stringify(s);
}
