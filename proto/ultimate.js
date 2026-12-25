import { HERO_BRANCHES } from "./content/advance.js";
import { FOES } from "./data.js";
import { BOSS_ULTS } from "./content/bosses.js";
// Trajectory, signature shape and light colour for each caster.
export const signatures = {
  reginald:["orbit","shield","83dfff"], griselda:["vortex","rune","83ffbf"],
  bardolph:["wave","note","ffcb55"], chester:["storm","coin","ff9d43"],
  hilda:["flare","flame","ff6439"], wick:["storm","stone","93fe6b"],
  journeyman:["flare","blade","bacaff"], librarian:["wave","letter","48e0a4"], editor:["quake","letter","f4ead0"], troll:["quake","stone","ff8955"],
  nell:["slash","wave","58e9ff"], red:["quake","anchor","ff9e66"],
  tom:["wave","hook","5ddbcf"], finn:["vortex","wave","6efbff"], brine:["orbit","compass","ffcf75"],
  lumen:["flare","star","ffd559"], pouch:["storm","letter","9de6ff"], pincers:["quake","shield","64adff"],
  viola:["slash","star","ff89ef"], fen:["storm","leaf","d1ff6d"],
  flour:["wave","star","ffe3ac"], skillet:["quake","flame","ff6b22"], rind:["orbit","coin","ffc347"],
  sugar:["vortex","heart","ff95dc"], toll:["wave","coin","ffbd45"],
  inspector:["orbit","blade","d8b4ff"], crownedSwampHydra:["wave","leaf","8dff7a"], colossalLotusGolem:["quake","flower","ffb0d8"],
  crownedKraken:["vortex","anchor","6fb7ff"], stormWalrusKing:["storm","wave","9fe4ff"], crownedLichBishop:["flare","rune","b48cff"],
  toweringBoneGiant:["storm","claw","f3ead2"], crownedArchiveSphinx:["orbit","hourglass","ffd98a"], giantInkDevil:["quake","bubble","8f9bff"],
  royalClockworkDragon:["flare","gear","ffc45e"], giantFurnaceTitan:["orbit","flame","ff7a3a"],
  forge:["storm","flame","ff6d34"], hem:["slash","needle","ff98d8"], paws:["slash","claw","ff5c75"],
  bloom:["wave","flower","ffe582"], shard:["flare","crystal","6eeaff"],
  quill:["vortex","letter","fbcc70"], page:["orbit","letter","e592ff"], orrin:["vortex","star","81aaff"],
  marrow:["slash","letter","ffd974"], fizz:["flare","bubble","b3ff59"],
  rune:["orbit","crystal","dbaaff"], scale:["vortex","bubble","96f575"], mask:["wave","feather","ff637f"],
  cog:["orbit","gear","ffbf59"], sand:["storm","hourglass","d5bdff"],
  briar:["vortex","leaf","aeff65"], burrow:["quake","claw","ff9850"], cap:["wave","bubble","ff8273"],
  honey:["orbit","hive","ffdb48"], hop:["quake","wave","94ff97"],
  wing:["storm","feather","ffde9b"], snow:["storm","snow","adf3ff"], jack:["vortex","flame","ff933a"],
  zen:["orbit","flower","ffb75b"], cliff:["slash","stone","fbc48d"],
  roar:["flare","shield","ffd46c"], dawn:["slash","blade","fff4bb"], grin:["storm","suit","ff657d"],
  fang:["orbit","claw","91b7ff"], bench:["quake","rune","ef996b"],
  brass:["flare","note","fff389"], lily:["vortex","flower","ffe8f5"], wisp:["wave","rune","c9a0ff"],
  lance:["flare","needle","ffd676"], chord:["vortex","note","ff7ada"]
};
// Printed foes borrow a hero's figure. The Final Draft borrows the current leader's.
let double="journeyman";
export const setDouble=key=>{double=key??"journeyman";};
export const lookOf=key=>FOES[key]?.look==="leader" ? double : FOES[key]?.look ?? key;
export const advancedArt=(key,branch)=>`media/advance/${key}-${branch}.webp`;
// Bosses without a large picture of their own use their field cut-out.
export const cutout=key=>key==="inspector" || (!!BOSS_ULTS[key] && !!FOES[key]?.art);
export const splash = (key,branch) => branch===0 || branch===1 ? advancedArt(key,branch) : cutout(key) ? `media/foes/${key}.webp` : `media/ultimate/${lookOf(key)}.webp`;
// The scene each ultimate plays on the field (spectacle.js). No two casters share both a scene and a symbol.
const cast=`breath crownedSwampHydra royalClockworkDragon hilda lumen shard scale roar lance troll
meteor toweringBoneGiant giantFurnaceTitan chester wick red sugar orrin fizz
tide crownedKraken reginald nell skillet mask briar
slash viola marrow paws wing cliff dawn lily rind
vortex colossalLotusGolem griselda tom cap sand jack grin librarian
pillar inspector crownedArchiveSphinx page brine fen rune snow zen brass
stamp journeyman pincers toll forge burrow hop bench editor
storm stormWalrusKing quill cog honey fang wisp chord
rain crownedLichBishop giantInkDevil bardolph finn pouch flour hem bloom`;
export const scenes=Object.fromEntries(cast.split("\n").flatMap(line=>{const [scene,...keys]=line.split(" ");return keys.map(k=>[k,scene]);}));
export const shapes = {
  shield:"M0 -11L9 -7 8 3 0 11 -8 3 -9 -7Z M0 -5V6 M-5 0H5",
  rune:"M0 -11L8 2 -5 8 -8 -2 0 3 6 -9 M-10 3H9",
  note:"M-6 6V-7L7 -10V3M-6 6a4 3 0 1 1-1 -2M7 3a4 3 0 1 1-1 -2",
  coin:"M0 -10a8 10 0 1 0 .1 0ZM0 -5V5M-4 0H4",
  flame:"M-1 -12Q-1 -6 -6 -2Q-12 6 0 10Q14 7 6 -6L4 -2Z",
  stone:"M-9 -3L-2 -11 7 -6 10 2 2 9 -7 7Z M-8 -3L0 1 8 -5 M0 1L2 9",
  blade:"M-6 3L11 -11 0 7ZM-9 0L1 10 M-4 5L-10 11",
  wave:"M-11 6Q-7 -10 7 -6Q-4 -1 9 4Q4 10 -11 6",
  anchor:"M0 8V-6a3 3 0 1 1 .1 0M-6 -3H6M-10 1Q0 16 10 1 M-6 2L-10 1 -9 5 M6 2L10 1 9 5",
  hook:"M-7 -10V3C-7 14 8 11 8 0L4 4",
  compass:"M-9 10L-2 -2 9 -10 2 2Z M-8 -8L-1 -2M2 2L8 8",
  star:"M0 -12L3 -3 11 0 3 3 0 12 -3 3 -11 0 -3 -3Z",
  letter:"M-11 -7H11V7H-11ZM-11 -7L0 2 11 -7",
  leaf:"M-7 8Q-11 -6 9 -10Q11 8 -7 8L4 -4",
  heart:"M0 9L-9 0C-14 -10 -3 -11 0 -5C5 -13 13 -7 9 0Z",
  needle:"M-11 10L6 -10Q14 -11 10 -5Z",
  claw:"M-11 6L-3 -9M-5 10L5 -10M3 9L10 -6",
  flower:"M0 0C-14 -9 14 -9 0 0C9 -14 9 14 0 0C14 9 -14 9 0 0C-9 14 -9 -14 0 0",
  crystal:"M0 -12L7 -4 5 7 0 11 -5 7 -7 -4Z M-7 -4H7L0 11Z",
  bubble:"M0 -9a9 9 0 1 0 .1 0 M-6 0Q-5 -6 1 -6",
  feather:"M-9 11L7 -7M-6 7Q-7 -11 10 -10Q11 6 -6 7",
  gear:"M-10 0H10M0 -10V10M-8 -8L8 8M-8 8L8 -8M0 -7a7 7 0 1 0 .1 0",
  hourglass:"M-7 -10H7C7 -1 -7 1 -7 10H7C7 1 -7 -1 -7 -10",
  hive:"M0 -10L9 -5V5L0 10 -9 5V-5Z",
  snow:"M0 -12V12M-10 -6L10 6M10 -6L-10 6M-4 -9L0 -6 4 -9M-4 9L0 6 4 9",
  suit:"M0 -11L8 0 0 11 -8 0Z"
};

export function signatureOf(key,index){
  const branch=HERO_BRANCHES[key]?.[index];
  return branch?[branch.motion,branch.symbol,signatures[key][2]]:signatures[key];
}
export function flourish(canvas,key,index) {
  const [motion,symbol,tint]=signatureOf(key,index);
  const shape=new Path2D(shapes[symbol]), c=canvas.getContext("2d");
  c.lineJoin="round"; c.lineCap="round";
  const tau=Math.PI*2;
  return t=>{
    c.clearRect(0,0,1000,520);
    c.save();
    c.globalCompositeOperation="lighter";
    c.shadowColor="#"+tint; c.strokeStyle="#"+tint; c.shadowBlur=9;
    c.globalAlpha=Math.min(1,t*6,(1-t)*5);
    for(let i=0;i<22;i++){
      const a=tau*i/22, p=(t*.94+i*.383)%1, r=58+210*p;
      let x,y,angle=a+t*2;
      switch(motion){
        case "orbit": x=298+310*Math.cos(a+t*3); y=256+192*Math.sin(a+t*3);break;
        case "vortex": x=295+r*Math.cos(a+t*6); y=255+r*Math.sin(a+t*6);break;
        case "slash": x=p*1100; y=550-p*680+i%5*46; angle=-.68;break;
        case "wave": x=p*1060; y=339+95*Math.sin(p*10+t*5)+i%4*22;break;
        case "storm": x=i*52-220*p; y=600*p-40;break;
        case "quake": x=240+Math.cos(a)*p*490; y=488-1450*p*(1-p)*(1+i%3*.23);break;
        case "flare": x=270+r*2.6*Math.cos(a); y=260+r*1.5*Math.sin(a);break;
      }
      c.save();c.translate(x,y);c.rotate(angle);
      const s=.6+i%4*.28;
      c.scale(s,s);c.globalAlpha*=Math.sin(p*Math.PI)*.85;
      c.lineWidth=1.9;c.stroke(shape);c.restore();
    }
    c.lineWidth=2;
    for(let n=0;n<3;n++){
      const u=(t*1.5+n/3)%1;
      c.beginPath(); c.globalAlpha=(1-u)*.76*Math.min(1,t*6,(1-t)*6);
      if(motion==="slash" || motion==="storm"){
        c.moveTo(0,460+u*120);c.lineTo(1000,-135+u*150);
      }else{
        c.ellipse(260,motion==="quake"?455:250,125+310*u,(motion==="quake"?30:110)+95*u,
          motion==="orbit"?-.45:0,u*tau,u*tau+4.5);
      }
      c.stroke();
    }
    c.restore();
  };
}
