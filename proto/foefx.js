// Draws the skills of ordinary foes from content/looks.js. Same clock as fx.js: it flies until .56, lands, and is gone at 1.
import { LOOKS } from "./content/looks.js";
export { LOOKS };
// light, middle, dark
export const TINTS={
  red:["#ffc1ad","#e2503f","#7d1b22"],stone:["#eef0ee","#a4abad","#50585d"],paper:["#fffdf0","#ecdfbd","#8a7750"],sand:["#fff0c4","#d9b36b","#7c5a2b"],mud:["#dcb68a","#8d6039","#452c19"],
  green:["#e2ffac","#74bd4b","#2b6131"],wood:["#f0c58c","#ad713c","#59351b"],pink:["#ffe3ec","#f58fae","#99405f"],violet:["#ecd6ff","#a86df0","#4c2a89"],bone:["#fffbe8","#e3d8b8","#85785a"],
  blue:["#d6f6ff","#4eb2e8","#1c5588"],ink:["#c3c9f0","#4d5399","#1b1d40"],fire:["#fff0a0","#ff8a2e","#b52d17"],orange:["#ffe0a6","#f39a3a","#93480f"],yellow:["#fffbc0","#f8d63f","#94700e"],
  steel:["#f2f8ff","#9fb4c8","#445a70"],ghost:["#ffffff","#bfe9ee","#5b949f"]
};
const tau=Math.PI*2, clamp=n=>Math.max(0,Math.min(1,n)), out=t=>1-(1-t)**3, sin=Math.sin, cos=Math.cos;

// ---------- props: about 36 px, centred on 0,0; [light, middle, dark] is the tint ----------
const shape=(c,fill,line,draw,w=2.5)=>{ c.beginPath(); draw(); c.fillStyle=fill; c.fill(); c.strokeStyle=line; c.lineWidth=w; c.lineJoin="round"; c.stroke(); };
const poly=(c,...p)=>{ for(let i=0;i<p.length;i+=2) c.lineTo(p[i],p[i+1]); c.closePath(); };
const strokes=(c,color,w,draw)=>{ c.strokeStyle=color; c.lineWidth=w; c.lineCap="round"; c.beginPath(); draw(); c.stroke(); };
const lines=(c,color,...ys)=>strokes(c,color,2,()=>{ for(const y of ys) { c.moveTo(-8,y); c.lineTo(8,y); } });
// A round blot: bumps of uneven size joined by curves.
const blob=(c,x,y,rx,ry,n=9)=>{ const at=i=>{ const q=i*tau/n, k=[1,.8,.94,.74,1.04,.86,.7,.98,.82][i%n%9]; return [x+cos(q)*rx*k,y+sin(q)*ry*k]; }, mid=i=>{ const [a,b]=at(i),[d,e]=at((i+1)%n); return [(a+d)/2,(b+e)/2]; }; c.moveTo(...mid(n-1)); for(let i=0;i<n;i++) c.quadraticCurveTo(...at(i).map((v,k)=>v+(v-(k?y:x))*.28),...mid(i)); c.closePath(); };
const teeth=(c,[a,m,d],n,r)=>{ shape(c,m,d,()=>{ for(let i=0;i<n*4;i++) { const q=(i+.5)*tau/(n*4), k=i%4<2?r:r*.74; c.lineTo(cos(q)*k,sin(q)*k); } c.closePath(); }); shape(c,a,d,()=>c.arc(0,0,r*.3,0,tau)); };
export const PROPS={
  glove(c,[a,m,d]) { shape(c,m,d,()=>c.ellipse(3,-2,16,14,0,0,tau)); shape(c,m,d,()=>c.ellipse(-3,-12,8,5,-.4,0,tau)); shape(c,a,d,()=>c.rect(-20,-8,9,15)); },
  pebble(c,[a,m,d]) { shape(c,m,d,()=>poly(c,-14,3,-9,-10,4,-13,14,-3,10,10,-5,12)); strokes(c,a,3,()=>{ c.moveTo(-6,-5); c.lineTo(2,-8); }); },
  ticket(c,[a,m,d]) { shape(c,a,d,()=>{ c.moveTo(-17,-10); c.lineTo(17,-10); c.arc(17,0,4,-1.5,1.5,true); c.lineTo(17,10); c.lineTo(-17,10); c.arc(-17,0,4,1.5,-1.5,true); c.closePath(); }); c.fillStyle=d; c.font="bold 15px serif"; c.textAlign="center"; c.fillText("99",0,5); },
  rope(c,[a,m,d]) { for(const [w,col] of [[9,d],[5,m]]) strokes(c,col,w,()=>c.ellipse(0,0,15,11,.3,0,tau)); strokes(c,a,2,()=>c.ellipse(0,-1,15,11,.3,3.4,5.4)); },
  mud(c,[a,m,d]) { shape(c,m,d,()=>blob(c,0,0,17,14)); strokes(c,a,3,()=>c.arc(-3,-3,7,3.2,4.6)); },
  pot(c,[a,m,d]) { shape(c,m,d,()=>{ c.moveTo(-13,-7); c.quadraticCurveTo(-22,15,0,16); c.quadraticCurveTo(22,15,13,-7); c.closePath(); }); shape(c,a,d,()=>c.ellipse(0,-8,15,5,0,0,tau)); },
  crumb(c,[a,m,d]) { for(const [x,y,r] of [[-8,-3,7],[6,-7,5],[4,7,7],[-9,10,4]]) shape(c,m,d,()=>c.arc(x,y,r,0,tau),2); },
  fang(c,[a]) { for(const x of [-8,8]) shape(c,"#fffdf2","#5d2233",()=>{ c.moveTo(x-6,-12); c.quadraticCurveTo(x+5,-4,x,14); c.quadraticCurveTo(x+9,-2,x+6,-12); c.closePath(); }); },
  paper(c,[a,m,d]) { shape(c,a,d,()=>c.rect(-12,-16,24,32)); lines(c,m,-8,-2,4,10); },
  sign(c,[a,m,d]) { shape(c,m,d,()=>c.rect(-3,-2,6,24)); shape(c,a,d,()=>c.rect(-20,-18,40,20)); c.fillStyle=d; c.font="900 19px serif"; c.textAlign="center"; c.fillText("!!!",0,-2); },
  drop(c,[a,m,d]) { shape(c,m,d,()=>{ c.moveTo(0,-18); c.bezierCurveTo(4,-8,14,0,12,7); c.arc(0,6,12,0,Math.PI); c.bezierCurveTo(-14,0,-4,-8,0,-18); }); strokes(c,a,3,()=>c.arc(-1,6,7,2,3.3)); },
  leaf(c,[a,m,d]) { shape(c,m,d,()=>{ c.moveTo(-17,6); c.quadraticCurveTo(-4,-20,18,-6); c.quadraticCurveTo(6,16,-17,6); }); strokes(c,d,2,()=>{ c.moveTo(-17,6); c.lineTo(10,-4); }); },
  letter(c,[a,m,d]) { c.font="900 34px serif"; c.textAlign="center"; c.lineWidth=6; c.strokeStyle=d; c.lineJoin="round"; c.strokeText("Æ",0,12); c.fillStyle=a; c.fillText("Æ",0,12); },
  pen(c,[a,m,d]) { shape(c,m,d,()=>poly(c,-20,-5,8,-5,20,0,8,5,-20,5)); shape(c,a,d,()=>poly(c,8,-5,20,0,8,5)); },
  eye(c,[a,m,d]) { shape(c,"#fff",d,()=>{ c.moveTo(-19,0); c.quadraticCurveTo(0,-20,19,0); c.quadraticCurveTo(0,20,-19,0); }); shape(c,m,d,()=>c.arc(0,0,7,0,tau)); },
  note(c,[a,m,d]) { for(const [w,col] of [[7,d],[3,a]]) strokes(c,col,w,()=>{ c.moveTo(-5,10); c.lineTo(-5,-14); c.lineTo(12,-18); c.lineTo(12,6); }); for(const [x,y] of [[-10,11],[7,7]]) shape(c,m,d,()=>c.ellipse(x,y,7,5,-.3,0,tau)); },
  straw(c,[a,m,d]) { shape(c,"#fff",d,()=>c.rect(-22,-4,44,8)); for(let x=-18;x<20;x+=10) shape(c,m,m,()=>poly(c,x,-3,x+4,-3,x+1,3,x-3,3),1); },
  shell(c,[a,m,d]) { shape(c,m,d,()=>{ c.moveTo(0,14); for(let i=0;i<=6;i++) { const q=Math.PI+i*Math.PI/6; c.lineTo(cos(q)*18,sin(q)*18+4); } c.closePath(); }); strokes(c,a,2,()=>{ for(const x of [-10,0,10]) { c.moveTo(0,12); c.lineTo(x,-9); } }); },
  tear(c) { PROPS.drop(c,TINTS.blue); },
  flame(c) { shape(c,"#ff7a29","#9b2712",()=>{ c.moveTo(0,-21); c.bezierCurveTo(4,-9,17,-3,12,10); c.quadraticCurveTo(0,21,-12,10); c.bezierCurveTo(-17,-2,-5,-5,0,-21); }); shape(c,"#ffe879","#ffb43c",()=>{ c.moveTo(0,-5); c.quadraticCurveTo(11,8,0,13); c.quadraticCurveTo(-11,8,0,-5); },1); },
  yarn(c,[a,m,d]) { shape(c,m,d,()=>c.arc(0,0,15,0,tau)); strokes(c,a,2,()=>{ for(const k of [-8,0,8]) { c.moveTo(-11,k-3); c.quadraticCurveTo(0,k+7,11,k-3); } }); },
  heart(c,[a,m,d]) { shape(c,m,d,()=>{ c.moveTo(0,15); c.bezierCurveTo(-26,-3,-13,-21,0,-8); c.bezierCurveTo(13,-21,26,-3,0,15); }); strokes(c,a,3,()=>c.arc(-7,-6,4,3,4.6)); },
  clock(c,[a,m,d]) { shape(c,m,d,()=>c.arc(0,0,17,0,tau)); shape(c,"#fffdf0",d,()=>c.arc(0,0,12,0,tau),1.5); strokes(c,"#333",2.5,()=>{ c.moveTo(0,-9); c.lineTo(0,0); c.lineTo(6,3); }); },
  carrot(c,[a,m,d]) { for(const x of [-6,0,6]) shape(c,"#6fbd4b","#2b6131",()=>c.ellipse(x,-15,3,8,x*.06,0,tau),1.5); shape(c,m,d,()=>{ c.moveTo(-9,-8); c.quadraticCurveTo(0,-13,9,-8); c.lineTo(0,20); c.closePath(); }); },
  feather(c,[a,m,d]) { shape(c,a,d,()=>{ c.moveTo(-18,8); c.quadraticCurveTo(-8,-14,18,-10); c.quadraticCurveTo(8,12,-18,8); }); strokes(c,m,2,()=>{ c.moveTo(-22,11); c.lineTo(12,-7); }); },
  mushroom(c,[a,m,d]) { shape(c,"#fff3dc",d,()=>c.rect(-6,0,12,15)); shape(c,m,d,()=>{ c.arc(0,1,18,Math.PI,0); c.closePath(); }); for(const [x,y] of [[-8,-6],[2,-11],[9,-5]]) shape(c,a,a,()=>c.arc(x,y,3,0,tau),1); },
  pearl(c,[a,m,d]) { shape(c,"#fbf6ff",d,()=>c.arc(0,0,13,0,tau)); shape(c,"#fff","#fff",()=>c.arc(-4,-5,4,0,tau),1); },
  anchor(c,[a,m,d]) { for(const [w,col] of [[10,d],[5,m]]) { strokes(c,col,w,()=>{ c.moveTo(0,-12); c.lineTo(0,17); c.moveTo(-9,-5); c.lineTo(9,-5); }); strokes(c,col,w,()=>c.arc(0,2,16,.3,2.84)); strokes(c,col,w*.7,()=>c.arc(0,-17,5,0,tau)); } },
  coin(c) { shape(c,"#ffd34d","#8f6410",()=>c.arc(0,0,14,0,tau)); strokes(c,"#fff3a8",3,()=>c.arc(0,0,9,3,5)); },
  bulb(c,[a,m,d]) { shape(c,"#fff7b0",d,()=>c.arc(0,-4,14,0,tau)); shape(c,m,d,()=>c.rect(-6,9,12,9)); },
  star(c,[a,m,d]) { shape(c,a,d,()=>{ for(let i=0;i<10;i++) { const q=-Math.PI/2+i*tau/10,r=i%2?7:17; c.lineTo(cos(q)*r,sin(q)*r); } c.closePath(); }); },
  chip(c,[a,m,d]) { for(const [x,r] of [[-8,-.25],[0,0],[8,.25]]) { c.save(); c.rotate(r); shape(c,m,d,()=>c.rect(x-3,-17,7,30),2); c.restore(); } shape(c,"#e2503f","#7d1b22",()=>poly(c,-13,2,13,2,10,18,-10,18)); },
  spring(c,[a,m,d]) { for(const [w,col] of [[7,d],[3,a]]) strokes(c,col,w,()=>{ for(let i=0;i<=6;i++) c.lineTo(i%2?11:-11,-17+i*6); }); },
  bubble(c,[a,m,d]) { shape(c,"#ffffff38",a,()=>c.arc(0,0,16,0,tau)); strokes(c,"#fff",3,()=>c.arc(0,0,11,3.4,4.6)); },
  log(c,[a,m,d]) { shape(c,m,d,()=>c.rect(-24,-9,44,18)); shape(c,a,d,()=>c.ellipse(20,0,6,9,0,0,tau)); strokes(c,d,1.5,()=>c.ellipse(20,0,3,4,0,0,tau)); },
  bone(c,[a,m,d]) { const b=(col,k)=>{ strokes(c,col,8+k,()=>{ c.moveTo(-12,0); c.lineTo(12,0); }); for(const [x,y] of [[-15,-5],[-15,5],[15,-5],[15,5]]) { c.fillStyle=col; c.beginPath(); c.arc(x,y,6+k/2,0,tau); c.fill(); } }; b(d,5); b(a,0); },
  blanket(c,[a,m,d]) { shape(c,m,d,()=>{ c.moveTo(-19,-13); c.quadraticCurveTo(0,-5,19,-13); c.lineTo(16,14); c.quadraticCurveTo(0,20,-16,14); c.closePath(); }); lines(c,a,-3,6); },
  bell(c) { shape(c,"#f3c64a","#7d5510",()=>{ c.moveTo(-17,10); c.quadraticCurveTo(-10,4,-10,-6); c.arc(0,-6,10,Math.PI,0); c.quadraticCurveTo(10,4,17,10); c.closePath(); }); shape(c,"#ffe89a","#7d5510",()=>c.arc(0,13,4,0,tau)); },
  ring(c) { for(const [w,col] of [[8,"#8f6410"],[4,"#ffd34d"]]) strokes(c,col,w,()=>c.arc(0,4,11,0,tau)); shape(c,"#b7f4ff","#2e7d99",()=>poly(c,-7,-10,0,-18,7,-10,0,-4)); },
  needle(c,[a,m,d]) { strokes(c,d,5,()=>{ c.moveTo(-20,0); c.lineTo(16,0); }); strokes(c,"#f4f8ff",2.5,()=>{ c.moveTo(-20,0); c.lineTo(19,0); }); shape(c,m,d,()=>c.arc(-19,0,6,0,tau)); },
  shoe(c,[a,m,d]) { shape(c,"#8d5a35","#3d2413",()=>{ c.moveTo(-13,-15); c.lineTo(0,-15); c.lineTo(2,-2); c.quadraticCurveTo(18,0,18,10); c.lineTo(-13,10); c.closePath(); }); strokes(c,a,2,()=>{ c.moveTo(-5,-6); c.lineTo(4,-5); c.moveTo(-4,0); c.lineTo(6,1); }); },
  book(c,[a,m,d]) { shape(c,m,d,()=>c.rect(-16,-14,32,28)); shape(c,"#fffdf0",d,()=>poly(c,-13,-11,-1,-8,-1,11,-13,8)); shape(c,"#fffdf0",d,()=>poly(c,13,-11,1,-8,1,11,13,8)); },
  plane(c,[a,m,d]) { shape(c,a,d,()=>poly(c,21,0,-18,-13,-9,0)); shape(c,m,d,()=>poly(c,21,0,-9,0,-15,12)); },
  envelope(c,[a,m,d]) { shape(c,"#fffaf0",d,()=>c.rect(-18,-12,36,24)); strokes(c,d,2,()=>{ c.moveTo(-18,-12); c.lineTo(0,3); c.lineTo(18,-12); }); shape(c,m,d,()=>c.arc(0,3,5,0,tau)); },
  clip(c,[a,m,d]) { for(const [w,col] of [[7,d],[3.5,a]]) strokes(c,col,w,()=>{ c.moveTo(-6,10); c.lineTo(-6,-10); c.arc(0,-10,6,Math.PI,0); c.lineTo(6,10); c.arc(-3,12,9,0,Math.PI); c.lineTo(-12,-6); }); },
  gear(c,t) { teeth(c,t,8,18); },
  magnet(c) { for(const [w,col] of [[15,"#5b1620"],[10,"#e2503f"]]) strokes(c,col,w,()=>{ c.moveTo(-10,14); c.lineTo(-10,-2); c.arc(0,-2,10,Math.PI,0); c.lineTo(10,14); }); for(const x of [-10,10]) shape(c,"#f2f8ff","#445a70",()=>c.rect(x-6,11,12,8),1.5); },
  screw(c,[a,m,d]) { shape(c,m,d,()=>c.rect(-19,-10,8,20)); shape(c,a,d,()=>poly(c,-11,-5,12,-4,21,0,12,4,-11,5)); strokes(c,d,2,()=>{ for(const x of [-6,1,8]) { c.moveTo(x,-5); c.lineTo(x+3,5); } }); },
  horn(c,[a,m,d]) { for(const [w,col] of [[13,d],[8,a]]) strokes(c,col,w,()=>{ for(let i=0;i<=16;i++) { const q=i*.36,r=17-i*.9; c.lineTo(cos(q)*r,sin(q)*r); } }); }
};

const lib={props:PROPS,hits:null,flights:null};
const put=(c,prop,tint,x,y,size=1,turn=0,alpha=1)=>{ if(alpha<=0 || size<=0) return; c.save(); c.globalAlpha=clamp(alpha); c.translate(x,y); c.rotate(turn); c.scale(size,size); lib.props[prop](c,tint); c.restore(); };
const puff=(c,color,x,y,r,alpha)=>{ if(r<=0) return; c.globalAlpha=clamp(alpha); c.fillStyle=color; c.beginPath(); c.arc(x,y,r,0,tau); c.fill(); };

// ---------- flights: k runs 0 to 1 from the caster to the target ----------
export const FLIGHTS={
  none() {},
  throw(c,{from:[x,y],x:tx,y:ty},k,prop,t) { // tumbles over in an arc
    const lift=Math.min(120,40+Math.hypot(tx-x,ty-y)*.22), at=q=>[x+(tx-x)*q,y+(ty-y)*q-4*lift*q*(1-q)];
    for(let i=1;i<7;i++) { const q=k-i*.045; if(q>0) puff(c,t[0],...at(q),9-i,.5-i*.07); }
    put(c,prop,t,...at(k),1.45,k*tau*Math.sign(tx-x||1));
  },
  roll(c,{from:[x,y],x:tx,y:ty},k,prop,t) { // along the ground, growing
    const gx=x+(tx-x)*k, gy=y+(ty-y)*k+30;
    for(let i=1;i<6;i++) { const q=k-i*.07; if(q>0) puff(c,t[1],x+(tx-x)*q,y+(ty-y)*q+44-i*2,5+i*2,.42-i*.07); }
    put(c,prop,t,gx,gy-Math.abs(sin(k*9))*12,1.2+k*.6,k*tau*1.5*Math.sign(tx-x||1));
  },
  dash(c,{from:[x,y],x:tx,y:ty},k,prop,t) { // speed lines with the prop out in front
    const q=k*k, px=x+(tx-x)*q, py=y+(ty-y)*q, a=Math.atan2(ty-y,tx-x), len=Math.min(150,Math.hypot(px-x,py-y));
    c.save(); c.translate(px,py); c.rotate(a);
    for(let i=0;i<7;i++) { c.globalAlpha=.85-i*.08; strokes(c,i%2?t[0]:t[1],6-i*.6,()=>{ c.moveTo(-14,(i-3)*9); c.lineTo(-14-len*(1-Math.abs(i-3)*.17),(i-3)*9); }); }
    c.restore(); const back=Math.abs(a)>Math.PI/2; c.save(); c.translate(px,py); if(back && !["ticket","letter","sign"].includes(prop)) c.scale(-1,1); put(c,prop,t,0,0,1.6); c.restore();
  },
  under(c,{from:[x,y],x:tx,y:ty},k,prop,t) { // a mound of earth runs to the target
    const gx=x+(tx-x)*k, gy=y+(ty-y)*k+46;
    for(let i=0;i<9;i++) { const q=k-i*.05; if(q<0) break; c.globalAlpha=1-i*.1; shape(c,i%2?"#8d6039":"#6d4a2c","#3b2616",()=>{ c.arc(x+(tx-x)*q,y+(ty-y)*q+46,Math.max(3,18-i*1.6),Math.PI,0); c.closePath(); }); }
    put(c,prop,t,gx,gy-14-Math.abs(sin(k*14))*6,.9,k*8);
  },
  beam(c,{from:[x,y],x:tx,y:ty},k,prop,t) { // a cone of light opens
    const a=Math.atan2(ty-y,tx-x), len=Math.hypot(tx-x,ty-y)*out(k);
    c.save(); c.translate(x,y); c.rotate(a); c.globalAlpha=.62*sin(Math.min(1,k*1.4)*Math.PI/2);
    const g=c.createLinearGradient(0,0,Math.max(1,len+50),0); g.addColorStop(0,"#ffffff"); g.addColorStop(.3,t[0]); g.addColorStop(1,t[1]+"00"); c.fillStyle=g;
    c.beginPath(); c.moveTo(0,-7); c.lineTo(len+50,-54); c.lineTo(len+50,54); c.lineTo(0,7); c.fill(); c.restore();
    put(c,prop,t,x,y,1.3+.3*sin(k*Math.PI));
  }
};

// ---------- hits: p runs 0 to 1 after it lands ----------
export const HITS={
  stamp(c,{x,y,from:[fx]},p,prop,t) { const drop=clamp(p/.18), s=drop<1?3.4-1.5*drop:1.9; // comes down flat and big
    if(drop===1) { c.globalAlpha=1-p; strokes(c,t[0],7*(1-p)+1,()=>c.ellipse(x,y+38,30+80*out(p),12+26*out(p),0,0,tau)); for(let i=0;i<8;i++) { const q=i*tau/8; puff(c,t[1],x+cos(q)*(28+62*out(p)),y+40+sin(q)*20,11*(1-p),.7); } }
    c.save(); c.translate(x,y-70*(1-drop)); if(fx>x && ["glove","horn"].includes(prop)) c.scale(-1,1); put(c,prop,t,0,0,s,-.18,p<.65?1:(1-p)/.35); c.restore(); },
  splat(c,{x,y},p,prop,t) { const g=out(clamp(p/.35)), fade=p<.6?1:(1-p)/.4; // a blot that drips
    c.globalAlpha=fade; shape(c,t[1],t[2],()=>blob(c,x,y,56*g,46*g),3);
    for(const [dx,w] of [[-26,9],[3,12],[27,8]]) { c.globalAlpha=fade; shape(c,t[1],t[1],()=>c.roundRect(x+dx-w/2,y+10,w,(18+Math.abs(dx))*g+44*p,w/2),1); }
    c.globalAlpha=fade; strokes(c,t[0],6,()=>c.arc(x-12,y-12,17*g,3.3,4.7)); for(let i=0;i<7;i++) { const q=i*.9+.4; puff(c,t[1],x+cos(q)*(40+58*g),y+sin(q)*(34+44*g)+50*p*p,6*(1-p),fade); } },
  rain(c,{x,y},p,prop,t) { for(let i=0;i<9;i++) { const q=clamp((p-i*.05)/.2); if(q<=0) continue; const px=x+((i*37)%98)-49, land=y+34-((i*23)%30); // one after another, then they bounce
      put(c,prop,t,px+(q===1?(i%2?1:-1)*(p-i*.05-.2)*46:0),q<1?land-150*(1-q*q):land-24*sin(clamp((p-i*.05-.2)/.3)*Math.PI),.92,i+q*3,(1-p)/.3); } },
  net(c,{x,y},p,prop,t) { const g=out(clamp(p/.3)), fade=p<.7?1:(1-p)/.3, w=62*g,h=66*g; c.globalAlpha=fade;
    for(const [lw,col] of [[6,t[2]],[3,t[0]]]) strokes(c,col,lw,()=>{ for(let i=-3;i<=3;i++) { c.moveTo(x+i*w/3,y-h*(1-Math.abs(i)*.16)); c.quadraticCurveTo(x+i*w/2.5,y,x+i*w/3.4,y+h*.8); c.moveTo(x-w*(1-Math.abs(i)*.12),y+i*h/3.6); c.quadraticCurveTo(x,y+i*h/3.6+12,x+w*(1-Math.abs(i)*.12),y+i*h/3.6); } });
    for(const s of [-1,1]) put(c,prop,t,x+s*w,y+h*.75,.75,p*3*s,fade); },
  wrap(c,{x,y},p,prop,t) { const fade=p<.7?1:(1-p)/.3; // coils round and pulls tight
    for(let i=0;i<5;i++) { const g=clamp(p*4.2-i*.5); if(!g) continue; const w=(58-13*out(clamp(p*1.6))), yy=y-38+i*21; c.globalAlpha=fade; for(const [lw,col] of [[11,t[2]],[7,t[1]],[2,t[0]]]) strokes(c,col,lw,()=>c.ellipse(x,yy,w,12,-.12,Math.PI,Math.PI+tau*g)); }
    const q=p*13; put(c,prop,t,x+cos(q)*56,y-38+Math.min(84,p*150)+sin(q)*10,.85,q,fade); },
  bite(c,{x,y},p,prop,t) { const shut=p<.3?out(p/.3):1-clamp((p-.55)/.3), gap=62*(1-shut)+4, fade=p<.75?1:(1-p)/.25; // two rows of teeth
    for(const s of [-1,1]) { c.globalAlpha=fade; shape(c,t[1],t[2],()=>{ c.moveTo(x-64,y+s*(gap+34)); c.quadraticCurveTo(x,y+s*(gap+62),x+64,y+s*(gap+34)); c.lineTo(x+58,y+s*gap); c.lineTo(x-58,y+s*gap); c.closePath(); },3); for(let i=0;i<6;i++) shape(c,"#fffdf2",t[2],()=>poly(c,x-57+i*19,y+s*gap,x-39+i*19,y+s*gap,x-48+i*19,y+s*(gap-21)),2); }
    if(p>.28) for(let i=0;i<5;i++) put(c,prop,t,x+cos(i*1.26+.6)*110*out(p-.28),y+sin(i*1.26+.6)*70*out(p-.28)+60*p*p,.62,i+p*6,fade); },
  claw(c,{x,y},p,prop,t) { for(let i=0;i<3;i++) { const g=clamp(p*4.5-i*.6), fade=1-clamp((p-.45)/.45); if(!g) continue; const x0=x-48+i*30,y0=y-54; // three cuts
      for(const [w,col] of [[11,t[2]],[7.5,t[1]],[3,"#fff"]]) { c.globalAlpha=fade; shape(c,col,col,()=>{ c.moveTo(x0+26,y0); c.quadraticCurveTo(x0+26-10*g+w,y0+54*g,x0+26-34*g,y0+108*g); c.quadraticCurveTo(x0+26-10*g-w,y0+54*g,x0+26,y0); },1); } }
    for(let i=0;i<4;i++) put(c,prop,t,x+(i-1.5)*34*(1+p),y-20+i%2*22+90*p*p,.7,i+p*5,1-p); },
  drain(c,{x,y,from:[fx,fy]},p,prop,t) { const self=Math.hypot(fx-x,fy-y)<2; c.globalAlpha=1-p; strokes(c,t[0],5,()=>c.arc(x,y,58*(1-out(p))+6,0,tau)); // it goes back to whoever took it
    for(let i=0;i<7;i++) { const q=clamp((p-i*.07)/.55), e=q*q*(3-2*q); if(q<=0||q>=1) continue; const bend=sin(e*Math.PI)*(i%2?-46:38), px=x+(fx-x)*e, py=y+(fy-y)*e+bend; if(i%2) puff(c,t[1],px,py,9-4*e,.95); else put(c,self?"star":prop,t,px,py,.95-.3*e,i+e*4); } },
  cloud(c,{x,y},p,prop,t) { for(let i=0;i<13;i++) { const q=i*2.4, g=out(clamp(p*1.7)), r=(16+i%4*6)*g; c.globalAlpha=(1-p)*.78; puff(c,[t[0],t[1],t[1]][i%3],x+cos(q)*(14+i*4)*g,y+16+sin(q)*(8+i*2.4)*g-34*p,r,(1-p)*.8); }
    for(let i=0;i<4;i++) put(c,prop,t,x+(i-1.5)*32,y+20-(54+i%2*26)*out(p),.85,sin(p*7+i)*.5,(1-p)*1.6); },
  shout(c,{x,y,from:[fx,fy]},p,prop,t) { const self=Math.hypot(fx-x,fy-y)<2, a=self?-Math.PI/2:Math.atan2(y-fy,x-fx), w=self?Math.PI:.85; // rings of noise that shake the target
    for(let i=0;i<4;i++) { const q=clamp(p*1.5-i*.16); if(q<=0||q>=1) continue; c.globalAlpha=1-q; const cx=x-cos(a)*52*(self?0:1), cy=y-sin(a)*52*(self?0:1); for(const [lw,col] of [[12,t[2]],[7,i%2?t[0]:t[1]]]) strokes(c,col,lw*(1-q*.4),()=>c.arc(cx,cy,14+112*q,a-w,a+w)); }
    put(c,prop,t,x+sin(p*50)*7*(1-p),y-58-20*p,1.4+.5*sin(clamp(p*3)*Math.PI),sin(p*38)*.25,(1-p)*2); },
  gust(c,{x,y,from:[fx]},p,prop,t) { const s=x>=fx?1:-1; // streaks of wind carry things past
    for(let i=0;i<8;i++) { const q=clamp(p*1.5-i*.06); if(q<=0||q>=1) continue; const yy=y-56+i*16, head=x+s*(-120+250*q); c.globalAlpha=sin(q*Math.PI); strokes(c,i%2?t[0]:t[1],7-i%3*2,()=>{ c.moveTo(head-s*(70+i%3*22),yy); c.lineTo(head,yy); c.arc(head,yy-9,9,Math.PI/2,s>0?-1.2:Math.PI+1.2,s>0); }); }
    for(let i=0;i<4;i++) { const q=clamp(p*1.35-i*.1); put(c,prop,t,x+s*(-110+230*q),y-34+i*24+sin(q*8+i)*16,.95,s*q*9,sin(q*Math.PI)*1.6); } },
  wave(c,{x,y,from:[fx]},p,prop,t) { const s=x>=fx?1:-1, rise=sin(clamp(p*1.25)*Math.PI), cx=x+s*(-60+110*p); if(rise<=0) return; c.globalAlpha=Math.min(1,(1-p)*2.4); // a crest that folds over
    c.save(); c.translate(cx,y+50); c.scale(s,1); shape(c,t[1],t[2],()=>{ c.moveTo(-76,0); c.quadraticCurveTo(-24,-26*rise,-6,-112*rise); c.quadraticCurveTo(44,-128*rise,54,-66*rise); c.quadraticCurveTo(32,-92*rise,20,-60*rise); c.quadraticCurveTo(24,-14,72,0); c.closePath(); },3); strokes(c,t[0],6,()=>{ c.moveTo(-40,-10); c.quadraticCurveTo(-8,-28*rise,4,-96*rise); }); c.restore();
    for(let i=0;i<6;i++) put(c,prop,t,cx+s*(20+i*13*p*2),y-40*rise-((i*29)%46)+90*p*p,.5+.08*i,i,(1-p)*1.8); },
  crack(c,{x,y},p,prop,t) { const g=out(clamp(p*3)), fade=p<.6?1:(1-p)/.4; c.globalAlpha=fade; // the ground opens
    for(const [k,col] of [[1,"#5b3d24"],[.8,"#17100b"]]) shape(c,col,col,()=>{ for(let i=0;i<20;i++) { const q=i*tau/20+.15, r=(i%2?20:[92,54,78,62,88][(i>>1)%5])*g*k; c.lineTo(x+cos(q)*r,y+46+sin(q)*r*.42); } c.closePath(); },1);
    for(let i=0;i<8;i++) { const q=(i-3.5)/3.5, h=sin(clamp(p*1.2)*Math.PI)*(70+(i*31)%46); if(i%2) put(c,prop,t,x+q*70*out(p),y+34-h,.8,i+p*7,fade); else { c.globalAlpha=fade; c.save(); c.translate(x+q*66*out(p),y+36-h); c.rotate(i+p*6); shape(c,"#8d6039","#3b2616",()=>poly(c,-9,6,-6,-8,7,-7,10,5)); c.restore(); } } },
  shock(c,{x,y},p,prop,t) { const beat=Math.floor(p*13), zig=(ax,ay,bx,by,k)=>{ c.moveTo(ax,ay); for(let i=1;i<6;i++) { const j=((k*7+i*13+beat*5)%11-5)*3.4, q=i/6; c.lineTo(ax+(bx-ax)*q+(i%2?j:-j),ay+(by-ay)*q+j*.6); } c.lineTo(bx,by); }; // jumps to a new path each blink
    puff(c,t[0],x,y,58,(beat%2?.34:.14)*(1-p));
    for(let k=0;k<7;k++) { if((beat+k)%4===0) continue; const q=k*tau/7+beat*.5; c.globalAlpha=1-p*.8; for(const [w,col] of [[8,t[1]],[3,"#fffef0"]]) strokes(c,col,w,()=>zig(x+cos(q)*34,y+sin(q)*46,x+cos(q+.8)*78,y+sin(q+.8)*70,k)); }
    put(c,prop,t,x,y-82,1.3,0,beat%3?1-p*.6:.25*(1-p)); },
  glint(c,{x,y},p,prop,t) { c.save(); c.translate(x,y-22); c.rotate(p*.9); const r=(1-p)*105*Math.min(1,p*7); // too bright to look at
    for(let i=0;i<12;i++) { c.rotate(tau/12); c.globalAlpha=1-p; c.fillStyle=i%2?t[0]:"#fff"; c.beginPath(); c.moveTo(0,-5); c.lineTo(r*(i%2?.62:1),0); c.lineTo(0,5); c.fill(); } c.restore(); puff(c,"#fff",x,y-22,40*(1-p),.95); put(c,prop,t,x,y-22-46*p,1.2,0,(1-p)*1.3); },
  burst(c,{x,y},p,prop,t) { const g=out(p); c.globalAlpha=1-p; shape(c,t[0],t[1],()=>{ for(let i=0;i<16;i++) { const q=i*tau/16+.2,r=(i%2?64:30)*Math.min(1,p*5)*(1-p*.4); c.lineTo(x+cos(q)*r,y+sin(q)*r); } c.closePath(); },4);
    for(let i=0;i<8;i++) { const q=i*tau/8+.4; put(c,prop,t,x+cos(q)*118*g,y+sin(q)*84*g+52*p*p,1-.35*p,q+p*5,(1-p)*1.7); } },
  orbit(c,{x,y},p,prop,t) { const fade=sin(clamp(p*1.02)*Math.PI)**.5, items=[0,1,2,3,4].map(i=>i*tau/5+p*7); // round and round the head
    c.globalAlpha=.6*fade; strokes(c,t[0],3,()=>c.ellipse(x,y-34,66,21,0,0,tau)); for(const q of items.sort((a,b)=>sin(a)-sin(b))) put(c,prop,t,x+cos(q)*66,y-34+sin(q)*21,.85+.25*sin(q),sin(q)*.4,fade); },
  rise(c,{x,y},p,prop,t) { const g=c.createLinearGradient(0,y+52,0,y-92); g.addColorStop(0,t[1]+"bb"); g.addColorStop(1,t[0]+"00"); c.globalAlpha=sin(p*Math.PI); c.fillStyle=g; c.fillRect(x-46,y-92,92,144); strokes(c,t[0],4,()=>c.ellipse(x,y+50,50,15,0,0,tau)); // help comes up in a column
    for(let i=0;i<7;i++) { const q=(p*1.2+i/7)%1; put(c,prop,t,x+sin(i*2.1+p*3)*36,y+48-128*q,.8,sin(p*6+i)*.35,sin(q*Math.PI)*sin(p*Math.PI)*1.7); } },
  dome(c,{x,y},p,prop,t) { const g=out(clamp(p*3)), fade=p<.65?1:(1-p)/.35; c.globalAlpha=.34*fade; c.fillStyle=t[1]; c.beginPath(); c.ellipse(x,y+48,70*g,112*g,0,Math.PI,0); c.fill(); // a shell closes over
    c.globalAlpha=fade; for(const [w,col] of [[8,t[2]],[4,t[0]]]) strokes(c,col,w,()=>{ c.ellipse(x,y+48,70*g,112*g,0,Math.PI,0); c.moveTo(x-70*g,y+48); c.ellipse(x,y+48,70*g,15*g,0,Math.PI,0,true); }); strokes(c,"#fff",5,()=>c.ellipse(x,y+48,56*g,95*g,0,Math.PI+.35,Math.PI+.95)); put(c,prop,t,x,y-44+8*sin(p*9),1.45*g,sin(p*9)*.12,fade); }
};

lib.hits=HITS; lib.flights=FLIGHTS;
// The drawing tools, shared with the heroes' moves in movefx.js, which also adds its own props, hits and flights.
export const kit={shape,poly,strokes,puff,blob,put,tau,clamp,out,sin,cos,extend(props,hits,flights) { Object.assign(lib,{props,hits,flights}); }};

export function readLook(id) { const [flight,prop,hit,tint]=(LOOKS[id]??"").split(" "); return FLIGHTS[flight]&&PROPS[prop]&&HITS[hit]&&TINTS[tint] ? {flight,prop,hit,tint} : null; }
// Where a foe's skill is drawn, each tile once. A skill often does two things ("dash and hit; step back"), and the picture shows one:
// a shield or a gift stays with the foes, a blow lands only on the party. A blow that misses everybody leaves no mark at home.
export const GIFTS=["dome","rise"];
export function lookTiles(fx,look) {
  const all=fx.flatMap(e=>e.to.map((to,i)=>({from:e.from,to,side:e.sides[i]}))), struck=all.filter(t=>t.side===0), home=all.filter(t=>t.side!==0);
  const kept=GIFTS.includes(look.hit)?home:struck.length?struck:look.flight==="none"?all:[];
  return kept.filter((t,i)=>kept.findIndex(o=>o.to.join()===t.to.join())===i);
}
// body: a fighter who carries the blow there in person needs nothing in its hands first.
export function drawTrick(c,item,age,look,body=false) {
  const t=TINTS[look.tint], [fx,fy]=item.from, self=Math.hypot(item.x-fx,item.y-fy)<2;
  c.save();
  if(age<.3 && !body) { // the thing appears in the creature's hands
    const w=age/.3; c.globalAlpha=sin(w*Math.PI); strokes(c,t[0],4,()=>c.ellipse(fx,fy+46,52*w+12,17*w+4,0,0,tau)); put(c,look.prop,t,fx,fy-52-10*sin(w*Math.PI),1.5*Math.min(1,w*2.4),sin(w*9)*.18,look.flight==="none"||self?1:(1-w)*4);
  }
  c.restore(); c.save();
  if(!body && (self || look.flight==="none") && age>=.3 && age<.56) { const w=(age-.3)/.26; put(c,look.prop,t,fx,fy-52-26*w,1.5+.5*w,sin(w*22)*.16,1-w*w*.5); } // held up high until it happens
  if(!self && age>.24 && age<.56) lib.flights[look.flight](c,item,clamp((age-.24)/.32),look.prop,t);
  c.restore(); c.save();
  if(age>=.56) lib.hits[look.hit](c,item,clamp((age-.56)/.44),look.prop,t);
  c.restore();
}
