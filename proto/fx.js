// Code-driven effects: recipes are data (primitive + flavor + particles); one canvas layer plays them.
import { drawUltimate, STRIKE } from "./spectacle.js";
import { drawTrick, lookTiles } from "./foefx.js";
import { aimMove } from "./movefx.js";
import { TRAVELS } from "./acts.js";
export const FLAVORS = {
  steel: ["#cfd8e3", "#6f8aa6"], hex: ["#c9a7ff", "#6a3fb5"], ink: ["#9aa0c8", "#2b2d55"], fire: ["#ffcf6b", "#e8532b"],
  duck: ["#fff07a", "#e6b800"], coin: ["#ffe27a", "#b8860b"], crumb: ["#fff1d0", "#c9a36b"], paper: ["#f4efe0", "#8c8266"],
  foe: ["#ffb3a7", "#a63a2b"], holy: ["#ffffff", "#9fe3b0"],
};
export const RECIPES = {
  slash: { layers: [{ prim: "slash", flavor: "steel" }], parts: { glyph: "✦", n: 3 } },
  foehit: { layers: [{ prim: "burst", flavor: "foe" }], parts: { glyph: "✸", n: 3 } },
  bash: { layers: [{ prim: "ring", flavor: "steel", scale: 0.7 }, { prim: "burst", flavor: "steel" }], parts: { glyph: "✦", n: 4 } },
  hex: { layers: [{ prim: "beam", flavor: "hex" }], parts: { glyph: "★", n: 3 } },
  ledger: { layers: [{ prim: "beam", flavor: "ink", thin: true }, { prim: "plus", flavor: "paper" }], parts: { glyph: "▪", n: 4 } },
  jab: { layers: [{ prim: "beam", flavor: "crumb", thin: true }], parts: { glyph: "·", n: 3 } },
  cards: { layers: [{ prim: "projectile", flavor: "paper" }, { prim: "burst", flavor: "paper" }], parts: { glyph: "♠", n: 4 } },
  ember: { layers: [{ prim: "slash", flavor: "fire" }, { prim: "puff", flavor: "fire" }], parts: { glyph: "•", n: 6 } },
  shield: { layers: [{ prim: "ring", flavor: "steel", scale: 0.6 }], parts: { glyph: "◆", n: 3 } },
  duck: { layers: [{ prim: "sparkle", flavor: "duck" }, { prim: "puff", flavor: "duck" }], parts: { glyph: "🪶", n: 6 } },
  coins: { layers: [{ prim: "burst", flavor: "coin" }], parts: { glyph: "●", n: 7 } },
  crumbs: { layers: [{ prim: "plus", flavor: "crumb" }], parts: { glyph: "•", n: 6 } },
  shuffle: { layers: [{ prim: "wave", flavor: "paper" }], parts: { glyph: "♦", n: 5 } },
  scream: { layers: [{ prim: "ring", flavor: "foe" }, { prim: "ring", flavor: "foe", scale: 1.6 }], parts: { glyph: "!", n: 5 } },
  typo: { layers: [{ prim: "sparkle", flavor: "hex" }, { prim: "wave", flavor: "ink" }], parts: { glyph: "§", n: 6 } },
  sparkle: { layers: [{ prim: "sparkle", flavor: "coin" }], parts: { glyph: "★", n: 6 } },
  inferno: { layers: [{ prim: "wave", flavor: "fire" }, { prim: "puff", flavor: "fire" }], parts: { glyph: "•", n: 8 } },
  dragon: { layers: [{ prim: "wave", flavor: "fire" }, { prim: "ring", flavor: "fire", scale: 1.8 }, { prim: "puff", flavor: "fire" }], parts: { glyph: "🔥", n: 8 } },
};

const prims = {
  burst(c, p, x, y, s, [a, b]) { c.fillStyle = a; c.globalAlpha = 1 - p; for (let i = 0; i < 8; i++) { const ang = i * Math.PI / 4, r = 8 + p * 30 * s; c.beginPath(); c.arc(x + Math.cos(ang) * r, y + Math.sin(ang) * r, 4 * s * (1 - p) + 1, 0, 7); c.fill(); } c.strokeStyle = b; c.beginPath(); c.arc(x, y, p * 26 * s, 0, 7); c.stroke(); },
  ring(c, p, x, y, s, [a, b]) { c.strokeStyle = a; c.lineWidth = 4; c.globalAlpha = 1 - p * 0.8; c.beginPath(); c.arc(x, y, (8 + p * 34) * s, 0, 7); c.stroke(); c.strokeStyle = b; c.lineWidth = 1.5; c.stroke(); },
  plus(c, p, x, y, s, [a, b]) { c.fillStyle = a; c.globalAlpha = 1 - p * 0.6; const w = 6 * s, l = (10 + p * 18) * s; c.fillRect(x - w / 2, y - l, w, l * 2); c.fillRect(x - l, y - w / 2, l * 2, w); },
  puff(c, p, x, y, s, [a, b]) { c.globalAlpha = (1 - p) * 0.7; c.fillStyle = b; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(x + Math.cos(i * 1.3) * p * 20 * s, y - p * 24 * s + Math.sin(i * 1.3) * 8, (8 + p * 8) * s, 0, 7); c.fill(); } },
  sparkle(c, p, x, y, s, [a, b]) { c.fillStyle = a; c.globalAlpha = 1 - p * 0.5; for (let i = 0; i < 4; i++) { const r = (6 + p * 22) * s, ang = i * Math.PI / 2 + p * 2; c.beginPath(); c.moveTo(x + Math.cos(ang) * r, y + Math.sin(ang) * r); c.lineTo(x + Math.cos(ang + 0.3) * 3, y + Math.sin(ang + 0.3) * 3); c.lineTo(x, y); c.fill(); } },
  wave(c, p, x, y, s, [a, b]) { c.strokeStyle = a; c.lineWidth = 5; c.globalAlpha = 1 - p * 0.8; c.beginPath(); for (let i = -20; i <= 20; i++) c.lineTo(x + i * 3 * s, y + Math.sin(i * 0.5 + p * 10) * 8 * s); c.stroke(); },
};

const tau = Math.PI*2;
const clamp = n => Math.max(0,Math.min(1,n));
function glow(c,x,y,r,color) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,"#ffffffed");g.addColorStop(.24,color+"cd");g.addColorStop(1,color+"00");
  c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
}

function sigil(c,x,y,t,color,points) {
  c.save();c.translate(x,y);c.scale(1,.56);
  c.strokeStyle=color;c.shadowColor=color;c.shadowBlur=8;
  c.globalAlpha=Math.sin(t*Math.PI);
  const radius=24+52*Math.sqrt(t);
  c.lineWidth=3;
  c.beginPath();c.arc(0,0,radius,0,tau);c.stroke();
  c.rotate(t*2);c.lineWidth=1.5;
  for(let i=0;i<points;i++){
    c.rotate(tau/points);
    c.beginPath();c.moveTo(radius-12,0);c.lineTo(radius+9,0);c.stroke();
    c.beginPath();c.moveTo(radius,0);c.lineTo(Math.cos(tau*2/points)*radius,Math.sin(tau*2/points)*radius);c.stroke();
  }
  c.restore();
}

function travel(c,item,t) {
  const {from:[x,y],x:tx,y:ty,recipe,color}=item;
  const dx=tx-x,dy=ty-y,dist=Math.hypot(dx,dy);
  if(dist<2) return;
  const lift=recipe==="hex"?0:Math.min(105,dist*.28);
  const point=k=>[x+k*dx,y+k*dy-4*lift*k*(1-k)];
  c.save();c.shadowBlur=12;c.shadowColor=color;c.lineCap="round";
  for(let i=0;i<12;i++) {
    const a=t-i*.028;
    if(a<=0) break;
    c.strokeStyle=i<3?"#fff9d7":color;c.lineWidth=(12-i)*.93;c.globalAlpha=1-i/12;
    c.beginPath();c.moveTo(...point(a));c.lineTo(...point(Math.max(0,a-.03)));c.stroke();
  }
  c.globalAlpha=1;
  const [cx,cy]=point(t);
  glow(c,cx,cy,25,color);
  c.translate(cx,cy);
  c.rotate(recipe==="cards"?t*tau*1.4:Math.atan2(dy-4*lift*(1-2*t),dx));
  c.fillStyle="#fffbea";
  if (recipe==="cards") c.fillRect(-7,-10,14,20);
  else {c.beginPath();c.moveTo(15,0);c.lineTo(-8,-6);c.lineTo(-5,0);c.lineTo(-8,6);c.fill();}
  c.restore();
}

function sweep(c,item,t) {
  const {from:[x,y],x:tx,y:ty,color}=item;
  c.save();c.translate(tx,ty);
  c.rotate(Math.atan2(ty-y,tx-x)-.8);
  c.globalAlpha=Math.sin(t*Math.PI);
  c.shadowBlur=14;c.shadowColor=color;
  const end=-1.65+3.4*Math.min(1,t*1.55);
  for(let i=0;i<18;i++){
    const a=end-i*.155;
    c.strokeStyle=i<6?"#fffcec":color;
    c.lineWidth=(19-i)*.86;
    c.beginPath();c.ellipse(-26,0,50,80,0,a-.17,a);c.stroke();
  }
  c.restore();
}

function impact(c,item,t,spell) {
  const {rec,x,y,color,recipe}=item;
  c.save();c.shadowBlur=7;c.shadowColor=color;
  glow(c,x,y,Math.max(1, (spell?87:63)*(1-t)),color);
  rec.layers.forEach((l,i)=>{
    if(["projectile","beam","slash"].includes(l.prim))return;
    const lp=clamp((t-i*.12)/(1-i*.12));
    c.save();prims[l.prim](c,lp,x,y,(l.scale??1)*1.6,FLAVORS[l.flavor],item.from,l.thin);c.restore();
  });
  c.globalAlpha=1-t;
  if(recipe==="shield") {
    c.strokeStyle="#b9faff";c.lineWidth=4;c.beginPath();
    c.moveTo(x,y-47);c.lineTo(x+42,y-31);c.quadraticCurveTo(x+39,y+26,x,y+50);
    c.quadraticCurveTo(x-39,y+26,x-42,y-31);c.closePath();c.fillStyle="#54bcff66";c.fill();c.stroke();
  } else if(recipe==="shuffle") {
    c.strokeStyle=color;c.lineWidth=3;
    for(let i=-2;i<=2;i++){
      c.beginPath();c.ellipse(x,y,13,55,i*.63,0,tau);c.stroke();
    }
  }
  c.font="bold 20px serif";c.textAlign="center";
  for(let i=0;i<rec.parts.n+5;i++) {
    const a=tau*i/(rec.parts.n+5)+x, r=(18+(i*17)%48)*(1-(1-t)**3);
    const px=x+Math.cos(a)*r, py=y+Math.sin(a)*r+36*t*t;
    c.strokeStyle=i%2?color:"#fff";c.lineWidth=3*(1-t);
    c.beginPath();c.moveTo(px,py);c.lineTo(px+Math.cos(a)*18*(1-t),py+Math.sin(a)*18*(1-t));c.stroke();
    if(spell && i%2===0){c.fillStyle=color;c.fillText(rec.parts.glyph,px,py-45*t);}
  }
  c.restore();
}

export function createFx(canvas, centre, reduced = false) {
  const c=canvas.getContext("2d");
  // look: the picture of this move (movefx.js), or of a foe's skill. Only moves without one use the recipes above.
  async function play(frame,replay,release,hit,motion,look=null) {
    const spell=frame.kind!=="attack";
    const items=frame.fx.flatMap(effect=>{
      const recipe=effect.recipe,rec=RECIPES[recipe]??RECIPES.foehit;
      const color=({shield:"#65deff",sparkle:"#ffe880",hex:"#bc8aff",shuffle:"#74ffba",inferno:"#ff8838",dragon:"#ff6738"})[recipe]??FLAVORS[rec.layers[0].flavor][0];
      return effect.to.map(to=>{
        const [x,y]=centre(to),from=centre(effect.from);
        const melee=!spell && Math.hypot(x-from[0],y-from[1])<184 && !["cards","hex","sparkle"].includes(recipe);
        return {x,y,from,rec,recipe,color,melee};
      });
    });
    const aimed=look?.act && !look.foe ? aimMove(frame.fx,look,look.side) : null, body=!!aimed && !aimed.home && look.flight==="none" && TRAVELS.includes(look.act), picture=aimed?.look??look;
    const drawn=look?(aimed?.tiles??lookTiles(frame.fx,look)).map(t=>{ const [x,y]=centre(t.to); return {x,y,from:centre(t.from)}; }):[];
    let age=0,last=performance.now(),released=false,landed=false,hold=0;
    while(replay.speed && !replay.cancel && age<1){
      const now=await new Promise(requestAnimationFrame);
      const dt=Math.max(0,now-last);last=now;
      if(replay.paused)continue;
      if(hold>0) { hold-=dt*replay.speed; continue; } // a blow that lands stops the picture for a blink
      age=clamp(age+dt*replay.speed/(look?(spell?1050:860):spell?875:685));
      if(motion)motion.currentTime=age*1000;
      if(!released && age>=.24){release(); released=true;}
      if(!landed && age>=.56){hit();landed=true;if(!reduced && look && frame.hurt?.length)hold=spell?80:55;}
      c.clearRect(0,0,canvas.width,canvas.height);
      if(reduced)continue;
      if(look) { for(const item of drawn) drawTrick(c,item,age,picture,body); continue; }
      for(const item of items){
        const {x,y,from,color,melee}=item;
        if(spell && age<.55) sigil(c,from[0],from[1]+42,age/.55,color,7);
        if(age<.32) glow(c,...from,Math.max(1,32*Math.sin(age/.32*Math.PI)),color);
        if(melee && age>.29 && age<.86)sweep(c,item,(age-.29)/.57);
        if(!melee && age>.22 && age<.56)travel(c,item,(age-.22)/.34);
        if(age>=.56){
          const progress=(age-.56)/.44;
          if(spell)sigil(c,x,y+30,progress,color,6);
          impact(c,item,progress,spell);
        }
      }
    }
    if(!landed&&!replay.cancel) hit();
    c.clearRect(0,0,canvas.width,canvas.height);
  }
  // An ultimate gets the whole field and about twice the time. The blow freezes the picture for a moment.
  async function ultimate(scene,replay,release,hit,motion) {
    let age=0,last=performance.now(),released=false,hold=0;
    while(replay.speed && !replay.cancel && age<1) {
      const now=await new Promise(requestAnimationFrame), dt=Math.max(0,now-last); last=now;
      if(replay.paused) continue;
      if(hold>0) { hold-=dt*replay.speed; continue; }
      const before=age;
      age=clamp(age+dt*replay.speed/1900);
      if(motion) motion.currentTime=Math.min(999,age<STRIKE?age/STRIKE*560:560+(age-STRIKE)/(1-STRIKE)*440);
      if(!released && age>=.24) { release(); released=true; }
      if(before<STRIKE && age>=STRIKE) { age=STRIKE+.001; hit(); hold=reduced?0:110; }
      c.clearRect(0,0,canvas.width,canvas.height);
      if(!reduced) drawUltimate(c,canvas.width,canvas.height,scene,age);
    }
    if(age<=STRIKE && !replay.cancel) hit();
    c.clearRect(0,0,canvas.width,canvas.height);
  }
  return {play,ultimate};
}
