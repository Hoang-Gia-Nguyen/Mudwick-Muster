// Everything around the fighters: painted floor, drifting light, confetti. Drawn with code from art the game already has.
import { SW, SH, colX, rowY } from "./stage.js";

export const place=()=>document.body.classList.contains("press")?"press":document.body.classList.contains("regret")?"crypt":document.body.classList.contains("marsh")?"marsh":"town";
const images={};
function image(src) {
  return images[src]??=new Promise(done=>{const i=new Image(); i.onload=()=>done(i); i.onerror=()=>done(null); i.src=src;});
}
// The field narrows towards the back, so the texture is laid one line at a time.
export async function paintFloor(canvas) {
  const art=await image(`media/floor-${place()==="press"?"town":place()}.webp`);
  if(!art || !canvas?.isConnected) return;
  const c=canvas.getContext("2d"), top=rowY(-.5)+34, bottom=rowY(2.5)+34;
  c.clearRect(0,0,canvas.width,canvas.height);
  const depth=15;
  c.fillStyle="#0b1420"; c.globalAlpha=.55; c.filter="blur(12px)";
  c.beginPath();c.moveTo(colX(0,-.5)-16,top+4);c.lineTo(colX(6,-.5)+16,top+4);c.lineTo(colX(6,2.5)+26,bottom+30);c.lineTo(colX(0,2.5)-26,bottom+30);c.fill();
  c.filter="none"; c.globalAlpha=1;
  for(let y=top;y<bottom;y++){
    const v=(y-top)/(bottom-top)*3-.5, x=colX(0,v), w=colX(6,v)-x;
    c.drawImage(art,0,Math.min(art.height-1,(v+.5)/3*art.height),art.width,1,x,y,w,1.6);
  }
  // Front face of the slab, then light from the top and shade towards the edges.
  const x0=colX(0,2.5), x1=colX(6,2.5);
  c.drawImage(art,0,art.height*.9,art.width,art.height*.1,x0,bottom,x1-x0,depth);
  c.fillStyle="#0a1222b8"; c.fillRect(x0,bottom,x1-x0,depth);
  c.globalCompositeOperation="source-atop";
  const g=c.createLinearGradient(0,top,0,bottom);
  g.addColorStop(0,"#0a183a66");g.addColorStop(.45,"#0a183a10");g.addColorStop(1,"#fff0c81f");
  c.fillStyle=g;c.fillRect(0,0,canvas.width,canvas.height);
  const side=c.createRadialGradient(SW/2,rowY(1)+34,160,SW/2,rowY(1)+34,560);
  side.addColorStop(0,"#0000");side.addColorStop(1,"#040a1ca6");
  c.fillStyle=side;c.fillRect(0,0,canvas.width,canvas.height);
  c.globalCompositeOperation="source-over";
}

const kinds={
  town:{n:26,make:r=>({x:r()*1000,y:r()*520,vx:14+r()*22,vy:12+r()*16,s:3+r()*4,spin:r()*6,hue:r()<.5?"#ffc2d9":"#ffe2a0"}),
    draw(c,p,t){c.translate(p.x,p.y);c.rotate(p.spin+t*1.4);c.globalAlpha=.75;c.fillStyle=p.hue;c.beginPath();c.ellipse(0,0,p.s,p.s*.5*Math.abs(Math.cos(t*2+p.spin))+.6,0,0,7);c.fill();}},
  marsh:{n:34,make:r=>({x:r()*1000,y:120+r()*400,vx:-6+r()*12,vy:-5+r()*8,s:1.6+r()*2.2,spin:r()*7,hue:r()<.7?"#d8ff8a":"#8affea"}),
    draw(c,p,t){const a=.5+.5*Math.sin(t*1.7+p.spin);c.translate(p.x+Math.sin(t+p.spin)*16,p.y+Math.cos(t*.8+p.spin)*10);halo(c,p.s*6,p.hue,a*.5);c.globalAlpha=a;c.fillStyle="#fffde0";c.beginPath();c.arc(0,0,p.s*.7,0,7);c.fill();}},
  press:{n:26,make:r=>({x:r()*1000,y:r()*520,vx:-10+r()*20,vy:16+r()*20,s:7+r()*6,spin:r()*7}),
    draw(c,p,t){const f=Math.cos(t*1.3+p.spin);c.translate(p.x+Math.sin(t*.8+p.spin)*30,p.y);c.rotate(Math.sin(t*.7+p.spin)*.8);c.globalAlpha=.62;c.fillStyle="#f3ead4";c.fillRect(-p.s,-p.s*1.3*Math.abs(f)-1,p.s*2,p.s*2.6*Math.abs(f)+2);
      if(Math.abs(f)>.4){c.fillStyle="#5a5044";for(let i=-1;i<2;i++)c.fillRect(-p.s*.7,i*p.s*.6*Math.abs(f),p.s*1.4,1.5);}}},
  crypt:{n:30,make:r=>({x:r()*1000,y:r()*520,vx:-5+r()*10,vy:-(9+r()*18),s:2+r()*4,spin:r()*7,page:r()<.22,hue:r()<.6?"#66f0dc":"#b58cff"}),
    draw(c,p,t){
      if(p.page){c.translate(p.x+Math.sin(t*.7+p.spin)*24,p.y);c.rotate(Math.sin(t*.9+p.spin)*.7);c.globalAlpha=.5;c.fillStyle="#efe6ff";c.fillRect(-7,-9*Math.abs(Math.cos(t+p.spin))-1,14,18*Math.abs(Math.cos(t+p.spin))+2);return;}
      const f=.6+.4*Math.sin(t*3+p.spin);c.translate(p.x+Math.sin(t*1.1+p.spin)*9,p.y);halo(c,p.s*5*f+3,p.hue,.5);c.globalAlpha=.85;c.fillStyle="#f1fffb";c.beginPath();c.ellipse(0,0,p.s*.45,p.s*f,0,0,7);c.fill();}}
};
function halo(c,r,color,a){const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,color);g.addColorStop(1,color+"00");c.globalAlpha=a;c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2);}
// Runs until its canvas leaves the page, so no screen has to stop it.
export function ambience(canvas) {
  const kind=kinds[place()], c=canvas.getContext("2d");
  const parts=Array.from({length:kind.n},()=>kind.make(Math.random));
  let last=performance.now(), t=0;
  const tick=now=>{
    if(!canvas.isConnected) return;
    const dt=Math.min(.05,(now-last)/1000); last=now; t+=dt;
    c.clearRect(0,0,SW,SH);
    for(const p of parts){
      p.x=(p.x+p.vx*dt+SW+40)%(SW+40); p.y=(p.y+p.vy*dt+SH+40)%(SH+40);
      c.save(); kind.draw(c,p,t); c.restore();
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
export function confetti(host) {
  const canvas=document.createElement("canvas");
  canvas.className="confetti"; canvas.width=1000; canvas.height=600; canvas.setAttribute("aria-hidden","true");
  host.append(canvas);
  const c=canvas.getContext("2d"), colors=["#ffd45e","#ff7d6b","#6fe0c5","#8fb6ff","#ff9fd6","#fff3cf"];
  const bits=Array.from({length:130},(_,i)=>{const left=i%2, a=(left?-.35:Math.PI+.35)-Math.random()*.95*(left?1:-1), v=420+Math.random()*560;
    return {x:left?0:1000,y:430,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:6+Math.random()*8,r:Math.random()*7,w:4+Math.random()*9,color:colors[i%colors.length]};});
  const start=performance.now(); let last=start;
  const tick=now=>{
    if(!canvas.isConnected) return;
    const dt=Math.min(.04,(now-last)/1000), age=(now-start)/1000; last=now;
    if(age>3.4) return canvas.remove();
    c.clearRect(0,0,1000,600);
    for(const b of bits){
      b.vy+=620*dt; b.vx*=1-1.1*dt; b.vy*=1-.9*dt; b.x+=b.vx*dt; b.y+=b.vy*dt;
      c.save();c.translate(b.x,b.y);c.rotate(b.r+age*b.w*.5);c.scale(1,Math.cos(age*b.w));c.globalAlpha=Math.min(1,(3.4-age)*1.4);c.fillStyle=b.color;c.fillRect(-b.s/2,-b.s/3,b.s,b.s*.66);c.restore();
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
