// What a relic looks like at work: its picture jumps up over the fighter, moves in its own way and throws its own bits.
import { RELICS } from "./content/relics.js";
import { relicImage, TINT } from "./relic-art.js";

// How the picture moves. Every list starts and ends unseen.
const MOVES={
  slam:[{opacity:0,translate:"0 -150px",scale:"1.5"},{opacity:1,offset:.28,translate:"0 0",scale:"1.15 .8"},{offset:.4,scale:"1"},{opacity:1,offset:.8,scale:"1"},{opacity:0,scale:".9"}],
  open:[{opacity:0,scale:".1 .5",rotate:"-40deg"},{opacity:1,offset:.25,scale:"1.35 1.1",rotate:"8deg"},{offset:.4,scale:"1",rotate:"0deg"},{opacity:1,offset:.8,translate:"0 -8px"},{opacity:0,translate:"0 -34px"}],
  swing:[{opacity:0,rotate:"-40deg"},{opacity:1,offset:.15,rotate:"34deg"},{offset:.32,rotate:"-28deg"},{offset:.5,rotate:"20deg"},{offset:.66,rotate:"-12deg"},{opacity:1,offset:.82,rotate:"0deg"},{opacity:0,scale:".8"}],
  boil:[{opacity:0,scale:".6"},{opacity:1,offset:.15,scale:"1",rotate:"-7deg"},{offset:.25,rotate:"7deg"},{offset:.35,rotate:"-8deg",scale:"1.08"},{offset:.45,rotate:"8deg"},{offset:.55,rotate:"-8deg",scale:"1.16"},{opacity:1,offset:.72,rotate:"0deg",scale:"1.3"},{opacity:0,scale:"1.5"}],
  spin:[{opacity:0,rotate:"-300deg",scale:".3"},{opacity:1,offset:.35,rotate:"0deg",scale:"1.12"},{opacity:1,offset:.78,rotate:"14deg",scale:"1"},{opacity:0,rotate:"60deg",scale:".7"}],
  dash:[{opacity:0,translate:"-150px 0",rotate:"-16deg"},{opacity:1,offset:.25,translate:"8px 0",rotate:"10deg"},{offset:.4,translate:"0 -14px"},{offset:.52,translate:"0 0"},{opacity:1,offset:.74,translate:"0 0"},{opacity:0,translate:"150px 0",rotate:"18deg"}],
  beat:[{opacity:0,scale:".7"},{opacity:1,offset:.12,scale:"1.25 .85"},{offset:.25,scale:"1"},{offset:.4,scale:"1.28 .82"},{offset:.52,scale:"1"},{offset:.66,scale:"1.32 .8"},{opacity:1,offset:.82,scale:"1"},{opacity:0,scale:".9"}],
  tip:[{opacity:0,translate:"0 -30px"},{opacity:1,offset:.2,translate:"0 0",rotate:"0deg"},{offset:.38,rotate:"-52deg"},{offset:.5,rotate:"-40deg"},{offset:.62,rotate:"-54deg"},{opacity:1,offset:.8,rotate:"-44deg"},{opacity:0,rotate:"0deg"}],
  flare:[{opacity:0,scale:".4",filter:"brightness(3)"},{opacity:1,offset:.2,scale:"1.4",filter:"brightness(2.4)"},{offset:.4,scale:"1",filter:"brightness(1)"},{offset:.6,scale:"1.12",filter:"brightness(1.6)"},{opacity:1,offset:.8,scale:"1",filter:"brightness(1)"},{opacity:0,translate:"0 -30px"}],
};
// move, where the bits go, the bits, how many
const LOOK={
  shell:["slam","ring","◆",8],umbrella:["open","rain","💧",9],needles:["spin","burst","╱",14],receipt:["tip","fall","▤",6],helmet:["slam","side","✚",6],
  watch:["swing","orbit","◷",6],salt:["tip","fall","▪",14],pen:["dash","splash","●",12],echo:["beat","wave","❯",6],jar:["boil","burst","☹",9],
  fang:["slam","cross","✖",6],temper:["boil","burst","✸",12],bandage:["spin","rise","✚",7],candle:["flare","rise","✦",10],pie:["beat","rise","♥",8],
  boots:["dash","wave","➤",5],drum:["beat","ring","♪",7],kettle:["boil","rise","●",12],bell:["swing","wave","♫",6],ticket:["dash","burst","★",8],
  spoon:["spin","side","✧",8],earplugs:["slam","ring","✕",6],lantern:["flare","burst","✺",14],cushion:["open","orbit","⚑",5],
};
// End point of bit i of n, in pixels from the middle of the picture.
const PATHS={
  burst:(i,n)=>{ const a=i/n*6.283+.3, r=74+i%3*20; return [Math.cos(a)*r,Math.sin(a)*r]; },
  ring:(i,n)=>{ const a=i/n*6.283; return [Math.cos(a)*92,Math.sin(a)*56+20]; },
  splash:(i,n)=>{ const a=-3+i/n*2.9, r=58+i%4*20; return [Math.cos(a)*r,Math.sin(a)*r*.5+56]; },
  rain:(i,n)=>[(i-(n-1)/2)*21,92],
  fall:(i,n)=>[(i-(n-1)/2)*9-20,88+i%3*16],
  rise:(i,n)=>[(i-(n-1)/2)*15,-78-i%3*20],
  side:(i,n)=>[(i%2?1:-1)*(72+Math.floor(i/2)*17),(i%4-1.5)*15],
  wave:(i)=>[66+i*21,(i%3-1)*13],
  orbit:(i,n)=>{ const a=i/n*6.283; return [Math.cos(a)*68,Math.sin(a)*68]; },
  cross:(i)=>[(i%2?1:-1)*(50+(i>>1)*22),(i%4<2?-1:1)*(38+(i>>1)*15)],
};
export function relicBurst(field,id,x,y,{big,speed=1,still=false,name=""}) {
  const [move,path,bit,n]=LOOK[id], box=document.createElement("div"), ms=(big?1350:760)/speed;
  box.className="relic-burst"+(big?" big":""); box.setAttribute("aria-hidden","true"); box.dataset.relic=id;
  box.style.cssText=`left:${x}px;top:${y}px;--tint:${TINT[RELICS[id].fam]}`;
  box.innerHTML=`<i class="halo"></i><img src="${relicImage(id)}" alt="">${big&&name?`<b>${name}</b>`:""}`;
  field.append(box); setTimeout(()=>box.remove(),ms);
  if(still) return;
  box.querySelector("img").animate(MOVES[move],{duration:ms,easing:"ease-out"});
  box.querySelector(".halo").animate([{scale:".2",opacity:.95},{scale:"1.5",opacity:0}],{duration:ms*.6,easing:"ease-out",fill:"forwards"});
  const count=big?n:Math.ceil(n/3), reach=big?1:.6;
  for(let i=0;i<count;i++) {
    const [dx,dy]=PATHS[path](i,count), dot=document.createElement("i"); dot.className="bit"; dot.textContent=bit; box.append(dot);
    const from=path==="rain" ? `${dx*reach}px -70px` : "0 0";
    dot.animate([{translate:from,scale:".3",opacity:0},{offset:.3,opacity:1,scale:"1.1"},{translate:`${dx*reach}px ${dy*reach}px`,scale:".7",opacity:0,rotate:path==="orbit"?"180deg":`${i%2?50:-50}deg`}],
      {duration:ms*.75,delay:ms*(.12+i%4*.03),easing:"cubic-bezier(.15,.7,.4,1)",fill:"both"});
  }
}
