// What an ultimate looks like on the field: the lights go down, the caster gathers power, then one big scene plays out.
// Drawn in code from each caster's own symbol and colour (ultimate.js), so nothing extra is downloaded.
import { shapes, signatureOf, scenes } from "./ultimate.js";

const tau=Math.PI*2, clamp=n=>Math.max(0,Math.min(1,n)), lerp=(a,b,t)=>a+(b-a)*t;
const easeIn=t=>t*t*t, easeOut=t=>1-(1-t)**3;
const seeded=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453; return x-Math.floor(x);};
export const STRIKE=.5; // the moment, as a share of the scene, when the blow lands
const CHARGE=.24;

const paths={};
const pathOf=name=>paths[name]??=new Path2D(shapes[name]);
function symbol(c,name,x,y,size,angle,color,alpha=1,squash=1) {
  if(alpha<=.01) return;
  const path=pathOf(name), s=size/12;
  c.save(); c.translate(x,y); c.scale(s,s*squash); c.rotate(angle); c.lineJoin=c.lineCap="round";
  c.globalAlpha=alpha*.3; c.fillStyle=color; c.fill(path);
  c.globalAlpha=alpha*.4; c.strokeStyle=color; c.lineWidth=5; c.stroke(path);
  c.globalAlpha=alpha; c.lineWidth=2.4; c.stroke(path);
  c.strokeStyle="#fff"; c.lineWidth=1; c.stroke(path);
  c.restore();
}
function glow(c,x,y,r,color,alpha=1,core="#ffffff") {
  if(r<1 || alpha<=.01) return;
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,core); g.addColorStop(.22,color); g.addColorStop(1,color+"00");
  c.globalAlpha=alpha; c.fillStyle=g; c.fillRect(x-r,y-r,r*2,r*2);
}
function ring(c,x,y,r,color,width,alpha,squash=.42) {
  if(alpha<=.01 || width<=0) return;
  c.globalAlpha=alpha*.5; c.strokeStyle=color; c.lineWidth=width*2.4; c.beginPath(); c.ellipse(x,y,r,r*squash,0,0,tau); c.stroke();
  c.globalAlpha=alpha; c.strokeStyle="#fff"; c.lineWidth=width*.7; c.stroke();
}
function streak(c,x0,y0,x1,y1,width,color,alpha) {
  if(alpha<=.01 || width<=0) return;
  c.lineCap="round";
  for(const [w,a,col] of [[3,.22,color],[1.6,.6,color],[.6,1,"#fff"]]) {
    c.globalAlpha=alpha*a; c.strokeStyle=col; c.lineWidth=width*w; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke();
  }
}
// The burst every heavy blow ends in: flash, two rings, flying symbols, embers.
function blast(c,o,x,y,q,size=1,n=9) {
  const {color,sym}=o;
  glow(c,x,y-26,165*size*(1-q*.55),color,.8*(1-q)**2.6);
  ring(c,x,y+18,(30+190*easeOut(q))*size,color,11*(1-q),1-q);
  ring(c,x,y+18,(10+110*easeOut(q))*size,color,7*(1-q),(1-q)*.8);
  for(let i=0;i<n;i++) {
    const a=tau*(i+seeded(i))/n, r=(40+150*seeded(i+9))*easeOut(q)*size;
    symbol(c,sym,x+Math.cos(a)*r,y-34+Math.sin(a)*r*.7+130*q*q,(9+13*seeded(i+3))*size,a+q*7,color,(1-q)**.8);
  }
  for(let i=0;i<14;i++) {
    const a=tau*seeded(i+40), r=(60+220*seeded(i+50))*easeOut(q)*size, px=x+Math.cos(a)*r, py=y-30+Math.sin(a)*r*.6+90*q*q;
    streak(c,px,py,px-Math.cos(a)*30*(1-q),py-Math.sin(a)*20*(1-q),2.6*(1-q),color,1-q);
  }
}

// Every scene gets p (0 to 1 on the way to the blow) and q (0 to 1 after it).
const SCENES={
  // A stream of fire, light or bubbles poured across the field.
  breath(c,o,p,q) {
    const {from,spots,color,sym,dir,W}=o, sx=from.x+dir*34, sy=from.y-74, reach=easeOut(clamp(p*1.3)), fade=1-clamp(q*1.5);
    for(const s of spots) {
      const dx=s.x-sx, dy=s.y-34-sy, len=Math.hypot(dx,dy)||1, over=1+150/len;
      for(let i=0;i<22;i++) {
        const k=((i/22+o.t*3.2)%1)*over*reach; if(q && k<clamp(q*1.3)*over) continue;
        const wob=Math.sin(i*2.4+o.t*26)*(6+30*k), r=(20+74*k)*(.75+.25*Math.sin(i+o.t*30));
        glow(c,sx+dx*k-dy/len*wob,sy+dy*k+dx/len*wob*.6,r,color,.5*(1-.45*k)/Math.sqrt(spots.length)*(q?fade:1),i%3?color:"#ffffff");
        if(i%5===0) symbol(c,sym,sx+dx*k+dy/len*wob*1.4,sy+dy*k-wob,12+20*k,i+o.t*9,color,.8*(q?fade:1));
      }
    }
    if(p>0 && !q) glow(c,sx,sy,60+26*Math.sin(o.t*60),color,.95);
    if(q) for(const s of spots) blast(c,o,s.x,s.y,q,.9,6);
  },
  // One huge symbol falls on each target.
  meteor(c,o,p,q) {
    const {spots,color,sym,dir}=o;
    spots.forEach((s,i)=>{
      const k=easeIn(clamp(p*1.25-i*.09)), x=lerp(s.x-dir*330,s.x,k), y=lerp(-150-i*30,s.y-30,k);
      if(!q && p>0) {
        ring(c,s.x,s.y+18,70*(1.3-.4*p),color,3,p*.8);
        for(let n=1;n<13;n++) glow(c,x-dir*n*20,y-n*15*(1+(1-k)*.4),62-n*4,color,.42*(1-n/13));
        symbol(c,sym,x,y,62,o.t*11*dir,color,1);
      }
      if(q) blast(c,o,s.x,s.y,q,1.25);
    });
  },
  // A wall of energy rolls from the caster's side to the other.
  tide(c,o,p,q) {
    const {color,sym,dir,W,H,from}=o, k=p<1?easeIn(p)*.62:.62+.5*easeOut(q), x=dir>0?lerp(from.x-120,W+240,k):lerp(from.x+120,-240,k), a=q?1-q:clamp(p*3);
    const top=H*.18, bottom=H*.98, face=n=>i=>x-dir*n*34+dir*(Math.sin(i*Math.PI*.92)*92+Math.sin(i*9+o.t*30+n)*7);
    for(let n=4;n>=0;n--) { // each sheet of the wave fades out behind its crest
      const edge=face(n), g=c.createLinearGradient(x-dir*n*34+dir*90,0,x-dir*n*34-dir*210,0);
      g.addColorStop(0,color); g.addColorStop(1,color+"00"); c.fillStyle=g; c.globalAlpha=a*(.55-.08*n);
      c.beginPath(); c.moveTo(edge(0)-dir*260,bottom); for(let i=0;i<=28;i++) c.lineTo(edge(i/28),lerp(bottom,top+n*22,i/28)); c.lineTo(edge(1)-dir*200,bottom); c.fill();
      if(n<2) { c.globalAlpha=a*(n?.45:.95); c.strokeStyle=n?color:"#fff"; c.lineWidth=n?14:5; c.beginPath(); for(let i=0;i<=28;i++) c.lineTo(edge(i/28),lerp(bottom,top+n*22,i/28)); c.stroke(); }
    }
    for(let i=0;i<15;i++) { const y=lerp(top,bottom,seeded(i)), u=Math.sin((y-top)/(bottom-top)*Math.PI)*90; symbol(c,sym,x+dir*(u-50*seeded(i+5)),y-18*Math.abs(Math.sin(o.t*20+i)),16+22*seeded(i+7),i+o.t*6*dir,color,a); }
    if(q) for(const s of o.spots) blast(c,o,s.x,s.y,q,.85,5);
  },
  // The world stops, then thin lines open into huge cuts.
  slash(c,o,p,q) {
    const {spots,color,sym,W}=o, list=spots.length>1?spots:[spots[0],spots[0],spots[0]];
    list.forEach((s,i)=>{
      const a=[-.62,.55,-.12,.95,-1.1][i%5], L=W*.62, dx=Math.cos(a)*L, dy=Math.sin(a)*L, y=s.y-46, grow=easeOut(clamp(p*2.1-i*.32));
      if(!q) { if(grow>0) streak(c,s.x-dx,y-dy,s.x-dx+dx*2*grow,y-dy+dy*2*grow,2.4,color,.95); }
      else { const w=36*(1-easeOut(q)); c.save(); c.globalAlpha=1-q; for(const [m,col] of [[1.8,color],[1,"#fff"]]) { c.fillStyle=col; c.globalAlpha=(1-q)*(m>1?.6:1); c.beginPath(); c.moveTo(s.x-dx,y-dy); c.lineTo(s.x-Math.sin(a)*w*m,y+Math.cos(a)*w*m); c.lineTo(s.x+dx,y+dy); c.lineTo(s.x+Math.sin(a)*w*m,y-Math.cos(a)*w*m); c.fill(); } c.restore(); }
    });
    if(q) spots.forEach(s=>blast(c,o,s.x,s.y,q,.95,8));
    else if(p>.75) for(const s of spots) symbol(c,sym,s.x,s.y-46,lerp(120,46,(p-.75)*4),0,color,(p-.75)*3);
  },
  // Everything is dragged round and round, then thrown out.
  vortex(c,o,p,q) {
    const {color,sym,spots}=o, x=spots.reduce((n,s)=>n+s.x,0)/spots.length, y=spots.reduce((n,s)=>n+s.y,0)/spots.length-20;
    const R=230, grow=q?1+q*1.1:easeOut(clamp(p*1.5)), a=q?1-q:clamp(p*3);
    for(let arm=0;arm<4;arm++) for(let i=0;i<20;i++) {
      const k=i/20, r=R*k*grow, an=arm*tau/4+k*4.6-o.t*17; glow(c,x+Math.cos(an)*r,y+Math.sin(an)*r*.52,12+34*k,color,a*.55*(1-k*.5));
    }
    for(let i=0;i<16;i++) { const k=.25+.75*seeded(i), an=i*tau/16-o.t*(20-9*k), r=R*k*grow; symbol(c,sym,x+Math.cos(an)*r,y+Math.sin(an)*r*.52-40*Math.sin(p*3)*k,15+22*seeded(i+4),an+1.5,color,a); }
    glow(c,x,y,q?30:40+60*p,color,a); if(q) { blast(c,o,x,y,q,1.4,14); }
  },
  // Light, ice or thorns burst out of the ground.
  pillar(c,o,p,q) {
    const {spots,color,sym}=o;
    spots.forEach((s,i)=>{
      const k=clamp(p*1.3-i*.12);
      if(!q) { ring(c,s.x,s.y+18,78*easeOut(k),color,5,k); symbol(c,sym,s.x,s.y+18,58*easeOut(k),o.t*8,color,k*.9,.42); return; }
      const h=430*easeOut(clamp(q*3.4)), w=62*(1-q**2), a=(1-q)**.7, g=c.createLinearGradient(0,s.y+20,0,s.y+20-h);
      g.addColorStop(0,"#fff"); g.addColorStop(.25,color); g.addColorStop(1,color+"00");
      c.fillStyle=g; for(const [m,al] of [[1.7,.35],[1,.75],[.4,1]]) { c.globalAlpha=a*al; c.beginPath(); c.moveTo(s.x-w*m,s.y+22); c.lineTo(s.x-w*m*.55,s.y-h); c.lineTo(s.x+w*m*.55,s.y-h); c.lineTo(s.x+w*m,s.y+22); c.fill(); }
      for(let n=0;n<9;n++) { const up=(seeded(n+i)+q*1.1)%1; symbol(c,sym,s.x+Math.sin(n*2.3+q*7)*w*1.2,s.y+10-up*330,13+15*seeded(n),n+q*5,color,a*(1-up)); }
      ring(c,s.x,s.y+18,60+150*easeOut(q),color,9*(1-q),1-q);
    });
  },
  // One verdict, the size of a house.
  stamp(c,o,p,q) {
    const {spots,color,sym}=o, x=spots.reduce((n,s)=>n+s.x,0)/spots.length, y=spots.reduce((n,s)=>n+s.y,0)/spots.length;
    if(!q) { const k=easeIn(p); c.globalAlpha=.55*k; c.fillStyle="#000"; c.globalCompositeOperation="source-over"; c.beginPath(); c.ellipse(x,y+16,150*k,60*k,0,0,tau); c.fill(); c.globalCompositeOperation="lighter"; symbol(c,sym,x,lerp(-210,y-50,k),lerp(210,132,k),lerp(-.7,0,k),color,clamp(p*3)); return; }
    symbol(c,sym,x,y+12,132+24*q,0,color,(1-q)**.6,.5);
    for(let i=0;i<11;i++) { const a=tau*(i+seeded(i)*.6)/11, L=(90+190*seeded(i+2))*easeOut(clamp(q*4)); let px=x,py=y+14; for(let n=1;n<=4;n++) { const nx=x+Math.cos(a+(seeded(i*5+n)-.5)*.5)*L*n/4, ny=y+14+Math.sin(a+(seeded(i*5+n)-.5)*.5)*L*n/4*.42; streak(c,px,py,nx,ny,(5-n)*1.3*(1-q),color,1-q); px=nx; py=ny; } }
    blast(c,o,x,y,q,1.5,10); for(const s of spots) blast(c,o,s.x,s.y,q,.7,4);
  },
  // Lightning from a clear sky, jumping from one to the next.
  storm(c,o,p,q) {
    const {spots,color,sym}=o, bolt=(x0,y0,x1,y1,w,a,seed)=>{ let px=x0,py=y0; const n=9; for(let i=1;i<=n;i++) { const k=i/n, j=i<n?(seeded(seed+i+Math.floor(o.t*46))-.5)*66:0, nx=lerp(x0,x1,k)+j, ny=lerp(y0,y1,k)+j*.3; streak(c,px,py,nx,ny,w,color,a); px=nx;py=ny; } };
    if(!q) for(let i=0;i<14;i++) { const a=i*tau/14+o.t*7, s=spots[i%spots.length], r=lerp(210,34,p); symbol(c,sym,s.x+Math.cos(a)*r,s.y-60+Math.sin(a)*r*.5-90*(1-p),14+16*p,a,color,clamp(p*2)); }
    spots.forEach((s,i)=>{
      if(!q && p>.55+.1*i && seeded(i+Math.floor(o.t*40))>.45) bolt(s.x+(seeded(i)-.5)*200,-20,s.x,s.y-20,1.6,.6,i*31);
      if(q) { if(q<.62) { bolt(s.x+(seeded(i)-.5)*240,-20,s.x,s.y,6*(1-q),1-q,i*17); bolt(s.x+(seeded(i+3)-.5)*330,-20,s.x,s.y,3*(1-q),1-q,i*29); const m=spots[(i+1)%spots.length]; if(m!==s) bolt(s.x,s.y-40,m.x,m.y-40,3.4*(1-q),1-q,i*41); } blast(c,o,s.x,s.y,q,1.05,8); }
    });
  },
  // Notes, petals and parcels come down on everyone.
  rain(c,o,p,q) {
    const {spots,color,sym,W,H}=o, a=q?(1-q)**.6:clamp(p*2.4), t=p*.55+q*.7;
    for(let i=0;i<46;i++) { const s=spots[i%spots.length], x=i%3?s.x+(seeded(i)-.5)*250:W*seeded(i), y=((seeded(i+20)+t*1.3)%1)*(H+60)-60; symbol(c,sym,x+Math.sin(t*9+i)*20,y,12+22*seeded(i+8),Math.sin(t*6+i)*.8,color,a*(.5+.5*seeded(i+2))); }
    if(q) for(const s of spots) { glow(c,s.x,s.y-40,170*(1-q*.4),color,(1-q)*.75); ring(c,s.x,s.y+18,40+110*easeOut(q),color,7*(1-q),1-q); }
  }
};
// Allies in the same ultimate: a soft column and rising symbols, never mistaken for a blow.
function bless(c,o,s,q) {
  const a=(1-q)**.7, h=230*easeOut(clamp(q*3)), g=c.createLinearGradient(0,s.y+20,0,s.y+20-h); g.addColorStop(0,"#8dffc2"); g.addColorStop(1,"#8dffc200");
  c.globalAlpha=a*.55; c.fillStyle=g; c.fillRect(s.x-42,s.y+20-h,84,h); ring(c,s.x,s.y+18,34+44*easeOut(q),"#8dffc2",6*(1-q),1-q);
  for(let i=0;i<7;i++) symbol(c,o.sym,s.x+(seeded(i)-.5)*84,s.y-20-150*((seeded(i+3)+q)%1),11+7*seeded(i),q*3+i,"#8dffc2",a);
}

export const sceneOf=key=>scenes[key]??"meteor";
// t runs from 0 to 1. foes and allies are floor positions; the blow lands at STRIKE.
export function drawUltimate(c,W,H,{key,branch,from,foes,allies,dir},t) {
  const [,sym,tint]=signatureOf(key,branch), color="#"+tint, spots=foes.length?foes:allies.length?allies:[from];
  const o={t,from,spots,color,sym,dir,W,H}, p=clamp((t-CHARGE)/(STRIKE-CHARGE)), q=clamp((t-STRIKE)/(1-STRIKE));
  c.save(); c.globalCompositeOperation="lighter";
  if(t<STRIKE) { // power runs in from all sides
    const k=clamp(t/CHARGE), a=t<CHARGE?1:1-p;
    ring(c,from.x,from.y+18,lerp(190,62,easeOut(k)),color,6,a*k); symbol(c,sym,from.x,from.y+18,74*easeOut(k),t*14,color,a*k,.42); glow(c,from.x,from.y-56,54+76*k,color,.62*a*k);
    for(let i=0;i<26;i++) { const an=tau*seeded(i), u=(seeded(i+30)+t*5)%1, r=lerp(300,24,u), x=from.x+Math.cos(an)*r, y=from.y-56+Math.sin(an)*r*.7; streak(c,x,y,x+Math.cos(an)*34*(1-u),y+Math.sin(an)*24*(1-u),2.6,color,a*u); }
  }
  if(p>0) { const draw=SCENES[sceneOf(key)]; draw(c,o,p,q); }
  if(q && foes.length) for(const s of allies) bless(c,o,s,q);
  c.restore();
}
