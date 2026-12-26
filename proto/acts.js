// What a fighter's own figure does while it strikes. Times run 0 to 1; the blow lands at .56 (see fx.js).
// dx, dy lead to the target's tile, near stops one step short of it, dir is 1 to the right and -1 to the left.
const at=(offset,x=0,y=0,turn=0,sx=1,sy=sx,more={})=>({offset,translate:`${x.toFixed(1)}px ${y.toFixed(1)}px`,rotate:`${turn}deg`,scale:`${sx} ${sy}`,opacity:1,...more});
const near=({dx,dy,dir,whole})=>{ if(whole) return [dx,dy,dir]; const far=Math.hypot(dx,dy), k=far>70 ? (far-66)/far : 0; return [dx*k,dy*k+(k?0:-2),dir]; };
const rest=at(1);
export const ACTS={
  lunge(p) { const [x,y,d]=near(p); return [at(0),at(.24,-d*20,4,-d*9,.96,1.04),at(.5,x,y-6,d*12,1.1,.95),at(.6,x+d*12,y,d*16,1.12,.92),at(.74,x-d*6,y,0),rest]; },
  leap(p) { const [x,y,d]=near(p); return [at(0),at(.2,0,8,0,1.14,.82),at(.4,x*.55,y*.55-150,d*-14,.94,1.1),at(.5,x,y-92,d*18,1,1.12),at(.57,x,y+4,d*8,1.22,.78),at(.72,x,y,0),at(.86,x*.4,y*.4-46,0),rest]; },
  spin(p) { const [x,y,d]=near(p); return [at(0),at(.22,-d*12,4,-d*22,1.02),at(.44,x*.8,y*.8-8,d*300),at(.6,x,y,d*560,1.12),at(.72,x,y,d*720),{...at(.721,x,y,0)},rest]; },
  blink(p) { const [x,y,d]=near(p), bx=x+d*(Math.abs(p.dx)>70?132:0); return [at(0),at(.2,0,0,0,.92,1.06),at(.27,d*14,0,0,.3,1.25,{opacity:0}),at(.4,bx,y,0,-.3,1.25,{opacity:0}),at(.47,bx,y-8,-d*6,-1.05,1.05),at(.58,bx-d*24,y,-d*16,-1.12,1),at(.76,bx,y,0,-1),at(.83,bx,y,0,-.3,1.2,{opacity:0}),at(.9,0,0,0,.3,1.2,{opacity:0}),rest]; },
  charge(p) { const [x,y,d]=near(p); return [at(0),at(.16,-d*36,2,-d*7),at(.28,-d*44,2,-d*10,.95,1.05),at(.56,x+d*4,y-4,d*9,1.18,.9),at(.68,x+d*74,y-8,d*5,1.1,.95),at(.78,x+d*60,y,0,1),rest]; },
  swoop(p) { const [x,y,d]=near(p); return [at(0),at(.14,0,9,0,1.1,.86),at(.32,d*20,-330,0,.8,1.25,{opacity:.9}),at(.46,x-d*70,y-250,d*38,.9,1.15),at(.57,x,y,d*30,1.14,.95),at(.72,x+d*20,y-20,d*4),at(.86,x*.4,y*.4-70,-d*8),rest]; },
  skate(p) { const [x,y,d]=near(p); return [at(0),at(.2,-d*10,3,d*14),at(.4,x*.6,y*.6+22,d*20,1.04),at(.56,x,y,-d*16,1.1),at(.7,x-d*10,y-16,-d*20),rest]; },
  burrow(p) { const [x,y,d]=near(p); return [at(0),at(.12,0,-12,0,1.05),at(.26,0,58,0,.8,.12,{opacity:.4}),at(.3,0,60,0,.4,.05,{opacity:0}),at(.46,x,y+60,0,.4,.05,{opacity:0}),at(.56,x,y-46,d*16,1.15,1.2),at(.68,x,y,0,1.12,.88),at(.8,x,y,0),rest]; },
  stomp({dir:d}) { return [at(0),at(.2,0,8,0,1.12,.84),at(.42,d*6,-62,0,.94,1.12),at(.56,d*6,6,0,1.26,.76),at(.68,d*4,-10,0,1.02,1.03),at(.8),rest]; },
  flurry(p) { const [x,y,d]=near(p); return [at(0),at(.24,-d*16,3,-d*8),at(.44,x,y,d*10,1.08),at(.5,x-d*26,y,-d*6),at(.56,x+d*8,y-4,d*12,1.1),at(.62,x-d*26,y,-d*6),at(.68,x+d*10,y-4,d*12,1.1),at(.74,x-d*22,y,0),at(.8,x+d*12,y,d*14,1.12),rest]; },
  shoot({dir:d}) { return [at(0),at(.22,-d*10,2,-d*7,.97,1.03),at(.28,-d*12,2,-d*8,.97,1.03),at(.34,-d*34,-4,-d*17,1.06,.96),at(.5,-d*22,0,-d*6),at(.66,-d*6),rest]; },
  cast({dir:d}) { return [at(0),at(.16,0,6,0,1.06,.92),at(.34,0,-34,-d*5,1,1.06),at(.5,-d*4,-38,-d*7,1.02,1.06),at(.58,d*14,-20,d*10,1.1,.98),at(.74,d*4,-8,d*2),rest]; },
  strum({dir:d}) { return [at(0),at(.14,-d*8,-4,-d*10),at(.28,d*8,-12,d*10),at(.42,-d*8,-4,-d*10),at(.56,d*12,-22,d*14,1.12),at(.7,0,-4,-d*6),at(.84,0,0,d*4),rest]; }
};
// Some blows leave the fighter on another tile. The body goes all the way there, and the tile changes under it at the moment it lands.
export function arrive(act,p) {
  const before=ACTS[act]({...p,whole:true}), i=before.findIndex(f=>f.offset>=.56), a=before[i-1], b=before[i], k=(.56-a.offset)/(b.offset-a.offset), px=f=>f.translate.split(" ").map(parseFloat), [x0,y0]=px(a), [x1,y1]=px(b);
  return [...before.slice(0,i),{...b,offset:.56,translate:`${(x0+(x1-x0)*k).toFixed(1)}px ${(y0+(y1-y0)*k).toFixed(1)}px`,opacity:1},at(.56,0,0,0,1.16,.86),at(.72),rest];
}
// These cross the field fast enough to leave a trail of themselves.
export const TRAILS=["lunge","charge","swoop","leap","skate"];
// These bring the fighter to its target, so they make no sense for a gift to friends or a fighter who moved as part of the blow.
export const TRAVELS=["lunge","leap","spin","blink","charge","swoop","skate","burrow","flurry"];

// How a struck figure takes it. dir points away from whoever struck; a second of keyframes per second of play.
const to=(offset,x=0,y=0,turn=0,sx=1,sy=sx,glow=1)=>({offset,translate:`${x}px ${y}px`,rotate:`${turn}deg`,scale:`${sx} ${sy}`,filter:glow===1?"none":`brightness(${glow})`});
const REACTIONS={
  back:d=>[to(0,0,0,0,.92,1.06,2),to(.3,d*46,-10,d*16),to(.6,d*36,0,d*6),to(1)],
  up:d=>[to(0,0,4,0,1.12,.84,1.9),to(.38,d*14,-64,d*12,.96,1.06),to(.72,d*6,5,0,1.12,.86),to(1)],
  flat:()=>[to(0,0,0,0,1,1,1.9),to(.16,0,4,0,1.32,.52),to(.46,0,2,0,1.24,.64),to(.72,0,-8,0,.94,1.08),to(1)],
  shiver:()=>[to(0,0,0,0,1,1,1.8),...[1,2,3,4,5,6,7].map(i=>to(i/8,i%2?9-i:i-9,0,i%2?3:-3)),to(1)],
  bound:()=>[to(0,0,0,0,1,1,1.7),to(.25,0,0,-5,.84,1.05),to(.5,0,0,5,.82,1.06),to(.75,0,0,-3,.88,1.04),to(1)],
  reel:d=>[to(0,0,0,0,1,1,1.9),to(.3,d*18,-6,d*24),to(.6,d*10,0,-d*12),to(.82,d*4,0,d*6),to(1)]
};
const TAKES={back:"slam thrust boom meteor aim burst gust",up:"crack sprout wave",flat:"stamp splat rain",shiver:"shock shout freeze flurry",bound:"net wrap drain cloud",reel:"cut cross whirl claw bite"};
const TAKEN=Object.fromEntries(Object.entries(TAKES).flatMap(([k,l])=>l.split(" ").map(h=>[h,k])));
export const reactionTo=(hit,dir)=>REACTIONS[TAKEN[hit] ?? "back"](dir);
export const reactsTo=hit=>TAKEN[hit];
