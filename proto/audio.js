// Music and sound effects, synthesised on the fly. Nothing is downloaded, so the game stays offline and small.
// Safe to import without a browser: the audio context appears only after the first tap.
let ac=null, master, musicBus, fxBus, room, noise;
let settings={}, mood=null, step=0, nextAt=0, timer=null;

const hz=n=>440*2**((n-69)/12);
const scales={
  dorian:[0,2,3,5,7,9,10], minor:[0,2,3,5,7,8,10], major:[0,2,4,5,7,9,11], harmonic:[0,2,3,5,7,8,11]
};
// Melodies are scale degrees; "." rests. Each string of cells is one bar of eight steps.
const bars=text=>text.trim().split(/\s*\|\s*/).map(bar=>bar.trim().split(/\s+/));
const SONGS={
  title:{root:62,scale:"dorian",bpm:84,chords:[0,3,4,0,5,3,6,4],lead:"harp",pad:.5,bass:"long",
    tune:bars("4 . . 6 7 . 6 4 | 3 . . 4 5 . . . | 6 . 4 . 8 . 7 6 | 4 . . . . . . . | 7 . . 9 8 . 7 5 | 5 . 4 . 3 . . . | 1 . 3 . 5 . 6 . | 4 . . . . . . .")},
  town:{root:62,scale:"dorian",bpm:118,chords:[0,6,3,0,0,6,4,0],lead:"lute",pad:.18,bass:"oompah",drum:"tap",
    tune:bars("0 2 4 . 4 5 4 2 | 1 . 3 1 -1 . 1 . | 3 5 7 . 6 5 3 5 | 4 . 2 . 0 . . . | 0 2 4 . 7 . 6 4 | 5 6 5 3 1 . 3 . | 4 . 3 2 1 2 1 -1 | 0 . . 0 0 . . .")},
  marsh:{root:57,scale:"minor",bpm:76,chords:[0,5,3,4],lead:"bell",pad:.6,bass:"long",drum:"drip",
    tune:bars(". . 4 . . . 7 . | . . 5 . . 2 . . | . 3 . . 7 . . . | . . 4 . . . . 1")},
  crypt:{root:60,scale:"harmonic",bpm:96,chords:[0,3,4,0,5,3,4,0],lead:"box",pad:.45,bass:"waltz",drum:"tick",
    tune:bars("7 . 4 . 2 . 4 . | 5 . 3 . 0 . 3 . | 6 . 4 . 1 . 4 . | 7 . . . . 9 8 7 | 9 . 7 . 5 . 7 . | 8 . 7 . 5 . 3 . | 6 . 8 . 6 . 4 . | 7 . . . . . . .")},
  battle:{root:57,scale:"minor",bpm:148,chords:[0,0,5,6,0,0,3,4],lead:"brass",pad:.22,bass:"drive",drum:"march",
    tune:bars("0 . 0 2 4 . . 3 | 2 . 0 . 4 . 2 . | 5 . 5 4 5 . 7 . | 6 . 4 . 3 . 1 . | 7 . 7 6 4 . . 2 | 4 . 5 . 4 . 2 . | 3 . 5 . 7 . 5 . | 4 3 4 6 8 . . .")},
  boss:{root:55,scale:"harmonic",bpm:160,chords:[0,0,1,0,5,5,4,4],lead:"brass",pad:.35,bass:"drive",drum:"war",
    tune:bars("7 . . 6 7 . 4 . | 2 . 4 . 7 . . . | 8 . . 7 8 . 5 . | 7 . 6 . 4 . . . | 9 . 9 8 7 . 5 . | 7 . 5 . 2 . 5 . | 6 . 8 . 10 . 8 . | 6 5 4 3 1 . . .")},
  story:{root:65,scale:"major",bpm:72,chords:[0,5,3,4],lead:"harp",pad:.5,bass:"long",
    tune:bars("4 . 2 . 4 . 7 . | 5 . . 4 2 . . . | 3 . 5 . 7 . 5 . | 4 . . . 1 . . .")}
};

function build() {
  const AC=globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if(!AC) return false;
  ac=new AC();
  const limiter=ac.createDynamicsCompressor();
  limiter.threshold.value=-14; limiter.ratio.value=5;
  master=ac.createGain(); musicBus=ac.createGain(); fxBus=ac.createGain();
  noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);
  noise.getChannelData(0).forEach((_,i,a)=>a[i]=Math.random()*2-1);
  room=ac.createConvolver();
  const tail=ac.createBuffer(2,ac.sampleRate*1.9,ac.sampleRate);
  for(let ch=0;ch<2;ch++){
    const data=tail.getChannelData(ch);
    for(let i=0;i<data.length;i++) data[i]=(Math.random()*2-1)*(1-i/data.length)**3.2;
  }
  room.buffer=tail;
  const wet=ac.createGain(); wet.gain.value=.3;
  musicBus.connect(master); fxBus.connect(master);
  musicBus.connect(room); fxBus.connect(room);
  room.connect(wet).connect(master);
  master.connect(limiter).connect(ac.destination);
  applyVolume();
  return true;
}
function applyVolume() {
  if(!ac) return;
  const on=!document.hidden;
  master.gain.setTargetAtTime(on?(settings.volume??70)/100:0,ac.currentTime,.05);
  musicBus.gain.setTargetAtTime(settings.music===false?0:.42,ac.currentTime,.12);
  fxBus.gain.setTargetAtTime(settings.sfx===false?0:.85,ac.currentTime,.05);
}
export function configure(next) { settings=next; applyVolume(); }

// One enveloped oscillator, optionally filtered and gliding.
function tone(bus,at,note,length,{type="triangle",gain=.2,attack=.005,cut,to,detune=0}={}) {
  const o=ac.createOscillator(), g=ac.createGain();
  o.type=type; o.frequency.setValueAtTime(note,at); o.detune.value=detune;
  if(to) o.frequency.exponentialRampToValueAtTime(to,at+length);
  g.gain.setValueAtTime(0.0001,at);
  g.gain.exponentialRampToValueAtTime(gain,at+attack);
  g.gain.exponentialRampToValueAtTime(.0001,at+length);
  let out=o;
  if(cut){ const f=ac.createBiquadFilter(); f.type="lowpass"; f.frequency.setValueAtTime(cut,at); f.frequency.exponentialRampToValueAtTime(Math.max(120,cut*.3),at+length); o.connect(f); out=f; }
  out.connect(g).connect(bus);
  o.start(at); o.stop(at+length+.03);
}
function hiss(bus,at,length,{gain=.2,from=1200,to=from,q=1,type="bandpass",attack=.002}={}) {
  const s=ac.createBufferSource(), f=ac.createBiquadFilter(), g=ac.createGain();
  s.buffer=noise; s.loop=true; f.type=type; f.Q.value=q;
  f.frequency.setValueAtTime(from,at); f.frequency.exponentialRampToValueAtTime(to,at+length);
  g.gain.setValueAtTime(.0001,at); g.gain.exponentialRampToValueAtTime(gain,at+attack);
  g.gain.exponentialRampToValueAtTime(.0001,at+length);
  s.connect(f).connect(g).connect(bus); s.start(at,Math.random()*.8); s.stop(at+length+.02);
}

const voices={
  lute:(t,n)=>{tone(musicBus,t,n,.42,{type:"sawtooth",gain:.13,cut:2600});tone(musicBus,t,n*2,.2,{gain:.05});},
  harp:(t,n)=>{tone(musicBus,t,n,1.5,{gain:.18});tone(musicBus,t,n*2.001,.8,{type:"sine",gain:.06});},
  bell:(t,n)=>{tone(musicBus,t,n*2,2.2,{type:"sine",gain:.11});tone(musicBus,t,n*5.42,.7,{type:"sine",gain:.025});},
  box:(t,n)=>{tone(musicBus,t,n*2,1.1,{type:"sine",gain:.13});tone(musicBus,t,n*6,.25,{type:"sine",gain:.035});},
  brass:(t,n)=>{for(const d of [-7,7])tone(musicBus,t,n,.34,{type:"sawtooth",gain:.075,attack:.025,cut:1900,detune:d});}
};
function pitch(song,degree,octave=0) {
  const s=scales[song.scale], n=((degree%7)+7)%7;
  return hz(song.root+s[n]+12*(Math.floor(degree/7)+octave));
}
function playStep(song,i,t) {
  const beat=60/song.bpm/2, bar=Math.floor(i/8), k=i%8;
  const chord=song.chords[bar%song.chords.length], cell=song.tune[bar%song.tune.length][k];
  // Every second pass thins the melody out so that long sessions do not grate.
  const pass=Math.floor(bar/song.tune.length)%3;
  if(cell!=="." && (pass<2 || k%4===0)) voices[song.lead](t,pitch(song,Number(cell)));
  if(k===0 && song.pad) for(const d of [0,2,4])
    tone(musicBus,t,pitch(song,chord+d,-1),beat*8.4,{type:"sawtooth",gain:.035*song.pad*2,attack:beat*2,cut:760,detune:d*3-6});
  const low=(d,len,gain=.24)=>tone(musicBus,t,pitch(song,chord+d,-2),len,{type:"triangle",gain,cut:900});
  if(song.bass==="long" && k===0) low(0,beat*6,.2);
  if(song.bass==="oompah" && k%2===0) k%4===0?low(k?4:0,beat*1.7):[2,4].forEach(d=>tone(musicBus,t,pitch(song,chord+d,-1),beat*.8,{gain:.07}));
  if(song.bass==="waltz") { if(k===0) low(0,beat*3); else if(k===3||k===6) low(2,beat*1.4,.12); }
  if(song.bass==="drive") low([0,0,7,0,4,0,7,4][k],beat*.9,.2);
  const kick=g=>tone(musicBus,t,130,.17,{type:"sine",gain:g,to:42});
  if(song.drum==="tap") { if(k===0||k===4) kick(.22); if(k===2||k===6) hiss(musicBus,t,.06,{gain:.05,from:3800}); }
  if(song.drum==="tick" && k%2===0) hiss(musicBus,t,.03,{gain:k?.02:.045,from:6200,q:4});
  if(song.drum==="drip" && (i*7)%13===0) tone(musicBus,t,900+(i*37)%500,.13,{type:"sine",gain:.035,to:1700});
  if(song.drum==="march"||song.drum==="war") {
    if(k===0||k===3||k===4&&song.drum==="war") kick(.4);
    if(k===2||k===6) hiss(musicBus,t,.13,{gain:.13,from:1900,to:900,q:.6});
    if(k%2) hiss(musicBus,t,.03,{gain:.035,from:7500});
    if(song.drum==="war" && k===0 && bar%4===0) tone(musicBus,t,70,1.3,{type:"sine",gain:.45,to:36});
  }
}
function schedule() {
  if(!ac || !mood || document.hidden || ac.state!=="running") { if(ac) nextAt=Math.max(nextAt,ac.currentTime+.08); return; }
  if(settings.music===false) { nextAt=ac.currentTime+.08; return; }
  const song=SONGS[mood];
  while(nextAt<ac.currentTime+.35) {
    playStep(song,step++,nextAt);
    nextAt+=60/song.bpm/2;
  }
}
export function music(next) {
  if(mood===next) return;
  mood=next; step=0;
  if(ac) nextAt=ac.currentTime+.18;
}
export const nowPlaying=()=>({mood,running:ac?.state==="running",step});

const run=(notes,gap,length,opts)=>notes.forEach((n,i)=>tone(fxBus,ac.currentTime+i*gap,hz(n),length,opts));
const SOUNDS={
  tap:t=>tone(fxBus,t,620,.07,{gain:.09,to:880}),
  page:t=>hiss(fxBus,t,.16,{gain:.1,from:2500,to:5200,q:.7,attack:.04}),
  step:t=>{hiss(fxBus,t,.07,{gain:.1,from:520,to:260,q:.8});tone(fxBus,t,110,.07,{type:"sine",gain:.1,to:70});},
  bump:t=>tone(fxBus,t,120,.12,{gain:.16,to:60}),
  swing:t=>hiss(fxBus,t,.17,{gain:.13,from:700,to:3200,q:1.4,attack:.05}),
  hit:t=>{tone(fxBus,t,190,.16,{type:"square",gain:.13,to:55,cut:1500});hiss(fxBus,t,.11,{gain:.26,from:1700,to:400,q:.6});},
  heavy:t=>{tone(fxBus,t,120,.5,{type:"sine",gain:.55,to:32});hiss(fxBus,t,.4,{gain:.32,from:1500,to:160,q:.5});},
  magic:t=>run([76,81,88,93],.045,.4,{type:"sine",gain:.09}),
  ward:t=>{tone(fxBus,t,880,.55,{type:"sine",gain:.13});tone(fxBus,t,1318,.5,{type:"sine",gain:.09});},
  curse:t=>{tone(fxBus,t,420,.4,{type:"sawtooth",gain:.07,to:140,cut:1100});tone(fxBus,t+.05,300,.4,{type:"square",gain:.04,to:95,cut:800});},
  heal:()=>run([72,76,79,84],.07,.5,{gain:.1}),
  ko:t=>{tone(fxBus,t,520,.55,{type:"square",gain:.08,to:75,cut:1600});},
  ult:t=>{hiss(fxBus,t,.85,{gain:.24,from:260,to:6500,q:.8,attack:.6});tone(fxBus,t,110,.8,{type:"sawtooth",gain:.12,to:660,cut:2500,attack:.3});
    tone(fxBus,t+.78,65,1,{type:"sine",gain:.6,to:30});},
  charge:t=>{hiss(fxBus,t,.7,{gain:.16,from:180,to:3800,q:1.2,attack:.55});tone(fxBus,t,82,.72,{type:"sawtooth",gain:.1,to:392,cut:1800,attack:.4});},
  boom:t=>{tone(fxBus,t,150,1.1,{type:"sine",gain:.75,to:26});tone(fxBus,t,74,.7,{type:"square",gain:.16,to:28,cut:420});hiss(fxBus,t,.9,{gain:.42,from:3200,to:90,q:.4});hiss(fxBus,t+.12,1.1,{gain:.12,from:900,to:120,q:.5});},
  chest:()=>run([67,71,74,79,83],.07,.55,{gain:.13}),
  key:()=>run([91,98],.08,.3,{type:"sine",gain:.11}),
  alarm:t=>{for(const d of [0,.16])tone(fxBus,t+d,330,.14,{type:"sawtooth",gain:.13,cut:2200});tone(fxBus,t+.32,494,.4,{type:"sawtooth",gain:.14,cut:2600});},
  win:()=>{run([67,67,67,72],.13,.3,{type:"sawtooth",gain:.1,cut:3000});[76,79,84].forEach(n=>tone(fxBus,ac.currentTime+.52,hz(n),1.3,{type:"sawtooth",gain:.08,attack:.03,cut:3200}));},
  lose:()=>run([62,58,55,50],.24,.6,{gain:.16,cut:1200}),
  level:()=>run([72,76,79,84,88,91],.06,.6,{type:"triangle",gain:.12}),
  ascend:t=>{run([60,64,67,72,76,79,84,88],.09,1.2,{gain:.13});tone(fxBus,t,65,2,{type:"sine",gain:.35,to:55});}
};
export function sfx(name) {
  if(!ac || ac.state!=="running" || settings.sfx===false || document.hidden) return;
  SOUNDS[name]?.(ac.currentTime+.001);
}

if(globalThis.document) {
  const wake=()=>{
    if(!ac && !build()) return;
    if(ac.state!=="running") ac.resume?.().then(()=>{nextAt=ac.currentTime+.1;}).catch(()=>{});
    timer??=setInterval(schedule,70);
  };
  for(const type of ["pointerdown","keydown"]) addEventListener(type,wake,{passive:true});
  document.addEventListener("visibilitychange",()=>{applyVolume(); if(!document.hidden && ac) wake();});
}
