// Every relic's own picture, drawn in code on a 96x96 board. To use painted art instead, put a file path in PAINTED.
import { RELICS } from "./content/relics.js";
const PAINTED={};

// [light, mid, dark] of each material, used as a top-left lit gradient.
const PAINT={
  gold:["#fff3a8","#f4b93c","#a8621a"],steel:["#f4fbff","#a9bfd0","#566f88"],wood:["#e2a765","#a8632f","#5f3018"],red:["#ff9a83","#d93b3b","#7e1730"],
  green:["#c8f28a","#56a94a","#1f5a3c"],teal:["#a7fff0","#2fb0a4","#125863"],blue:["#b7dcff","#4b83dc","#243a86"],purple:["#e6b9ff","#9150cf","#48217e"],
  ivory:["#fffdf0","#efdcb2","#b28f5f"],paper:["#fffef4","#f3e2bb","#c9a56d"],pink:["#ffd9e1","#f08ba2","#a83c62"],ink:["#7a86c9","#333a78","#141536"],
  fire:["#fffbc0","#ffb02e","#e8412a"],crust:["#ffdf9b","#d9933f","#8a4a1c"],glass:["#f4fffb","#a5ddd4","#4f8f96"],leather:["#d99a5e","#8f4f2b","#4a2417"],
};
const INK="#20122b";
const p=(d,fill,more="")=>`<path d="${d}" fill="${PAINT[fill]?`url(#${fill})`:fill}" ${more}/>`;
const c=(x,y,r,fill,more="")=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${PAINT[fill]?`url(#${fill})`:fill}" ${more}/>`;
const e=(x,y,rx,ry,fill,more="")=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${PAINT[fill]?`url(#${fill})`:fill}" ${more}/>`;
const line=(d,w=2.6,color=INK)=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"/>`;
const shine=(d,w=3.4)=>`<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="${w}"/>`;
const turn=(deg,body,x=48,y=48)=>`<g transform="rotate(${deg} ${x} ${y})">${body}</g>`;

const ART={
  // A charter written on a turtle, sealed with wax.
  shell:p("M70 52q16-12 19 1 1 11-15 11z","green")+c(82,53,2.2,INK,'stroke="none"')+p("M22 66l-7 14h14l5-10zM62 66l3 14h14l-5-15z","green")+p("M12 64Q14 22 46 22T78 64Q46 74 12 64Z","teal")+p("M34 40l13-9 13 9-4 15H38Z","gold")+line("M34 40 20 38M60 40l12-2M38 55l-9 12M56 55l9 12M47 31v-8")+p("M9 62q36 13 72 0l1 7Q46 82 8 69Z","ivory")+c(47,46,5,"red")+shine("M22 44q5-11 14-15"),
  // Half open, with a duck-head handle.
  umbrella:turn(-14,p("M46 40h5v36q0 9-9 9t-9-9h5q0 4 4 4t4-4Z","gold")+p("M8 48Q12 12 48 10q36 2 40 38-7-7-14 0-6-8-13 0-6-8-13 0-6-8-13 0-7-8-13 0-7-7-14 0Z","red")+p("M35 48Q36 22 48 10q12 12 13 38-6-8-13 0-7-8-13 0Z","ivory")+line("M22 48Q26 24 48 10 70 24 74 48")+c(48,9,4,"gold")+shine("M18 34q6-11 15-15")),
  // A tin of polish that grew spikes.
  needles:`${[-70,-45,-20,5,30,55,80].map(a=>turn(a,p("M44 34 48 3l4 31Z","ivory"),48,56)).join("")}`+p("M16 50h64v24q0 9-32 9t-32-9Z","leather")+e(48,50,32,10,"gold")+e(48,49,23,6,"ink")+p("M20 60q28 11 56 0v12q-28 10-56 0Z","red")+line("M34 70q5-6 9 0M53 70q5-6 9 0",3)+shine("M24 56v14"),
  // Far too long.
  receipt:p("M24 10h44v58q0 7 9 7t9-8l-3-4H64v12q0 12-13 12H22q9-3 9-13Z","paper")+p("M24 10l5 5 5-5 6 5 5-5 6 5 5-5 6 5 6-5v9H24Z","ivory")+line("M36 27h24M36 35h17M36 43h24M36 51h13",3,"#8c6a4b")+line("M36 61h26",4,"#c33a3a")+turn(-12,c(65,62,14,"none",'stroke="#d5353f" stroke-width="4"')+line("M58 62l5 6 10-12",4.6,"#d5353f"),65,62),
  // Two faces' worth of helmet, one plume.
  helmet:p("M44 26Q34 4 58 6q26 2 28 25-13-13-28-9Z","red")+p("M10 72V50q0-28 38-28t38 28v22H64l-5-13H37l-5 13Z","steel")+p("M43 21h10v40H43Z","gold")+p("M16 51h22v9H20ZM58 51h22l-4 9H58Z",INK)+c(29,55,2.4,"#ffe36b",'stroke="none"')+c(67,55,2.4,"#ffe36b",'stroke="none"')+c(17,68,2.4,"gold")+c(79,68,2.4,"gold")+shine("M19 44q4-11 15-14"),
  // Its spring has had enough.
  watch:line("M58 10q22-8 27 8t-10 18",4,"#f4b93c")+p("M40 6h14v12H40Z","gold")+c(46,52,35,"gold")+c(46,52,26,"paper")+line("M46 30v5M46 69v5M24 52h5M63 52h5",3.6)+line("M46 52 33 41",5)+line("M46 52v15",4,"#c33a3a")+c(46,52,4,"red")+line("M69 62q12 0 9 8t-9 4 2-9 13 1 1 14",3.4,"#7f97ac")+shine("M20 41q6-13 18-17"),
  // Pours itself.
  salt:turn(-38,p("M30 34h36l7 44q-25 10-50 0Z","glass")+p("M28 56h41l3 21q-24 9-47 0Z","ivory",'stroke="none"')+p("M30 34Q30 12 48 12t18 22Z","steel")+[[41,22],[48,18],[55,22],[44,28],[52,28]].map(([x,y])=>c(x,y,1.8,INK,'stroke="none"')).join("")+line("M30 34h36l7 44q-25 10-50 0Z")+shine("M36 42l-3 24"),52,50)+[[14,50],[9,64],[21,62],[15,77],[27,74],[7,84]].map(([x,y],i)=>`<rect x="${x-3}" y="${y-3}" width="6" height="6" fill="#fff" stroke-width="2" transform="rotate(${i*31} ${x} ${y})"/>`).join(""),
  // A quill that cannot hold it.
  pen:e(34,78,27,9,"ink")+c(66,82,5,"ink")+c(12,68,3.6,"ink")+p("M34 66Q30 26 86 7 84 50 46 60Z","blue")+p("M34 66Q50 34 86 7 60 24 42 44Z","ivory")+line("M34 66Q54 34 78 15")+p("M38 56l10 6-20 18Z","gold")+line("M29 78l10-14")+p("M27 78q-9 11 0 13 9-2 0-13Z","ink")+line("M60 45l9 3M54 52l8 4"),
  // Gossip, amplified.
  echo:p("M42 60l8 24q-9 6-14 0l-7-22Z","leather")+p("M18 40 64 14v60L18 60Z","red")+p("M9 41q0-4 9-4v26q-9 0-9-4Z","gold")+e(64,44,11,31,"gold")+e(65,44,6.5,23,INK)+p("M66 34q11 2 9 11t-10 9Z","pink")+line("M81 30q8 14 0 28M88 22q12 22 0 44",4.2,"#ffd45c")+shine("M26 43l27-15"),
  // Keep the lid on.
  jar:p("M22 34q-10 8-10 24 0 28 36 28t36-28q0-16-10-24Z","glass")+p("M16 58q32-9 64 0 0 24-32 24T16 58Z","purple",'stroke="none"')+line("M22 34q-10 8-10 24 0 28 36 28t36-28q0-16-10-24Z",3.6)+c(35,62,8,"ivory")+c(58,68,9.5,"pink")+line("M31 60l3 2M39 60l-3 2M32 67q3-3 6 0M53 65l4 2M63 65l-4 2M54 73q4-4 8 0",2.4)+turn(-7,p("M22 20h52v14H22Z","wood")+line("M30 20v14M48 20v14M66 20v14"))+line("M44 9q-6-6 1-9M60 10q8-5 3-10",3.6,"#c17bff")+shine("M20 50q1-7 6-11"),
  // One hard stamp.
  fang:p("M34 8Q62 2 66 24L60 50H36L30 26Q28 12 34 8Z","ivory")+line("M40 12q14-4 19 9M36 38h25")+p("M26 50h44l6 14H20Z","gold")+p("M16 64h64v12H16Z","red")+p("M42 26l6-8 6 8-6 9Z","red")+line("M10 86h14M34 88h28M72 86h14",4.6,"#d93b3b")+shine("M37 17q-3 6 0 12"),
  // Shorter than it looks.
  temper:c(44,58,30,"ink")+p("M56 26l12 8-7 10-12-8Z","steel")+line("M63 30Q70 12 80 18",5,"#c99258")+p("M80 2l3 9 9-3-5 8 8 5-9 2 1 9-7-6-7 6 1-9-9-2 8-5-4-8 8 3Z","fire")+line("M29 53l11 5M60 53l-11 5",4,"#ff6b4a")+c(36,62,3.4,"#ffe36b",'stroke="none"')+c(53,62,3.4,"#ffe36b",'stroke="none"')+line("M35 75q9-7 19 0",3.8,"#ff6b4a")+shine("M22 48q4-10 12-14"),
  // Used. Clean, though.
  bandage:p("M54 60 88 66l-3 17-36-5Z","paper")+c(40,48,32,"paper")+c(40,48,21,"ivory")+c(40,48,10,"leather")+line("M40 27q18 2 21 20M19 48q1-14 14-20M23 60q6 9 18 9",2.4,"#b18c5d")+p("M65 68l3-4 4 1 1-4 5 1-1 4 4 2-2 4-4-1-1 4-5-1 1-4Z","red",'stroke-width="1.8"')+shine("M14 41q5-14 16-19"),
  // It will not go out.
  candle:p("M12 76q36-12 72 0-4 13-36 13T12 76Z","gold")+p("M82 74q12-7 9 5t-14 5","none",'stroke="#f4b93c" stroke-width="5"')+p("M31 52q17-8 34 0v24q-17 7-34 0Z","ivory")+p("M31 53q17-9 34 0 2 12-4 12t-5-6q-3 12-8 7t-7-4-5 5-5-14Z","paper")+line("M48 50v-8",3.6)+p("M48 4q21 21 12 33-5 8-12 8t-12-8Q29 26 40 21q4-6 8-17Z","fire")+p("M48 24q8 9 4 15-4 4-8 0-4-6 4-15Z","#fff9d6",'stroke="none"')+c(42,62,2,INK,'stroke="none"')+c(54,62,2,INK,'stroke="none"')+line("M44 69q4 3 8 0",2.4),
  // Still warm.
  pie:line("M30 20q-7-7 0-14M48 17q-7-7 0-15M66 20q-7-7 0-14",4,"#fff3d8")+p("M12 58h72l-9 24q-27 8-54 0Z","steel")+line("M26 62l4 18M40 64l2 19M56 64l-2 19M70 62l-4 18",2.2)+p("M10 56Q12 27 48 27t38 29q-6 10-12 2-7 9-13 1-7 8-13 0-7 8-13 0-7 8-13-1-7 8-12-2Z","crust")+p("M37 42l5-6 6 5 6-5 5 6-2 9H39Z","gold")+c(26,48,2.6,"red")+c(70,48,2.6,"red")+shine("M22 43q6-8 16-10"),
  // Wings sold separately.
  boots:p("M58 34Q84 14 92 26q-3 7-11 8 5 4-1 9-5 3-9 1 2 6-5 7-7 0-10-6Z","ivory")+line("M64 34q12-7 19-6M66 42q7-3 11-1")+p("M28 12h32l-2 40q22 4 26 14 4 10-4 12H26q-4-2-3-8Z","leather")+p("M25 9h38v12H25Z","red")+p("M22 72h62q3 12-4 12H26q-6-3-4-12Z","ink")+line("M50 58l-7 7M58 60l-6 8",3.6,"#f4b93c")+shine("M34 27l-2 30"),
  // Keeps its own time.
  drum:p("M14 34q34 15 68 0v36q-34 20-68 0Z","red")+e(48,34,34,13,"paper")+p("M14 34q34 21 68 0v7q-34 21-68 0ZM14 66q34 20 68 0v7q-34 20-68 0Z","gold")+line("M20 48l12 26 15-21 16 21 13-26",3.4,"#fff0c2")+turn(28,p("M44-2h7v34h-7Z","wood")+c(47,33,6,"ivory"),47,16)+turn(-32,p("M50-4h7v34h-7Z","wood")+c(53,31,6,"ivory"),53,14)+shine("M24 33q9-6 20-7"),
  // Whistles when angry.
  kettle:line("M22 40Q12 8 48 8t26 32",6,"#8f4f2b")+p("M72 52q14-3 13-19l9 1q0 26-20 33Z","teal")+p("M14 60q0-28 34-28t34 28-14 25H28Q14 84 14 60Z","teal")+p("M30 34q18-10 36 0-18 9-36 0Z","gold")+c(48,27,5,"red")+line("M34 54l9 4M62 54l-9 4",3.6)+c(39,62,3.2,INK,'stroke="none"')+c(57,62,3.2,INK,'stroke="none"')+e(48,73,6,4.5,INK)+line("M89 24q-6-7 1-12M80 24q-7-9 0-16",4.2,"#fff")+shine("M22 58q1-9 9-15"),
  // Nobody is late for this one.
  bell:p("M40 14q0-9 8-9t8 9-3 8h-10q-3-1-3-8Z","leather")+p("M48 18q26 0 27 34 1 12 9 17v6H12v-6q8-5 9-17 1-34 27-34Z","gold")+c(48,80,8,"red")+p("M12 69h72v7H12Z","crust")+line("M36 40v12M31 40v7q5 5 10 0v-7M60 40v12M60 40q-7 6 0 12",3,"#7b4313")+line("M7 36Q2 46 6 56M89 36q5 10 1 20",4,"#ffe58d")+shine("M30 50q0-17 9-23"),
  // Valid all season, on every line.
  ticket:turn(-14,p("M8 28h80v12q-8 2-8 8t8 8v12H8V56q8-2 8-8t-8-8Z","teal")+p("M24 34h34v28H24Z","paper")+line("M64 30v5M64 41v5M64 52v5M64 62v4",3.4)+p("M41 38l3 7 8 .6-6 5 2 7-7-4-6 4 2-7-6-5 7-.6Z","gold",'stroke-width="2.4"')+line("M70 42h5M70 49h5M70 56h5",3)+shine("M14 33h7"))+line("M72 12q11 0 14 10M66 88q14 2 20-9",4,"#ffe36b"),
  // Reflects everything, including remarks.
  spoon:turn(32,p("M43 48h10l3 38q-8 8-16 0Z","steel")+e(48,28,21,25,"steel")+e(48,28,14.5,18,"glass")+line("M41 24q2-4 5 0M52 24q2-4 5 0M42 35q6 6 12 0",3)+shine("M35 31q-1-13 8-18"))+p("M80 10l2.6 7 7 2.6-7 2.6-2.6 7-2.6-7-7-2.6 7-2.6Z","#fff")+p("M18 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z","#fff"),
  // Two corks and a bit of string.
  earplugs:line("M28 44q-16 40 20 40t22-40",4.6,"#d93b3b")+turn(-20,p("M18 16h20l5 28q-15 8-30 0Z","crust")+e(28,16,10,4.6,"ivory")+line("M22 26l3 2M33 30l-3 3M25 37l2 2"),28,30)+turn(20,p("M58 16h20l5 28q-15 8-30 0Z","crust")+e(68,16,10,4.6,"ivory")+line("M62 26l3 2M73 30l-3 3M65 37l2 2"),68,30)+p("M41 72q7-6 14 0v11q-7 5-14 0Z","gold")+line("M44 77h8",2.6),
  // Refuses to admit it is night.
  lantern:line("M32 20Q32 4 48 4t16 16",5,"#a8621a")+p("M28 28 36 16h24l8 12Z","gold")+p("M26 28h44l6 42H20Z","glass")+p("M30 34h36l4 34H26Z","fire",'stroke="none"')+p("M48 34q13 13 7 24-3 6-7 6t-7-6q-6-11 7-24Z","#fffbd4")+line("M40 28 35 70M56 28l5 42",3.4)+p("M18 70h60v13q-30 7-60 0Z","gold")+line("M9 40H2M12 25l-6-4M87 40h7M84 25l6-4",4.2,"#ffe36b")+line("M43 50h2M52 50h2M45 57q3 2 6 0",2.6),
  // Comfortable where it should not be.
  cushion:p("M16 26Q6 14 14 12t16 8q18-5 36 0 9-10 16-8t-2 14q6 22 0 44 10 12 2 14t-16-8q-18 5-36 0-8 10-16 8t2-14q-6-22 0-44Z","purple")+line("M25 27q23-6 46 0 5 21 0 42-23 6-46 0-5-21 0-42Z",2.4,"#e6b9ff")+p("M46 26h4v44h-4Z","wood",'stroke-width="2.4"')+p("M50 28q12-6 22 2-9 6-1 14-10 5-21-1Z","red")+c(14,12,4,"gold")+c(82,12,4,"gold")+c(14,84,4,"gold")+c(82,84,4,"gold")+shine("M27 36q-1 8 0 15"),
};
export const relicSvg=id=>{
  const body=ART[id], used=Object.keys(PAINT).filter(k=>body.includes(`url(#${k})`));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 104 104"><defs>${used.map(k=>`<linearGradient id="${k}" x1=".15" y1="0" x2=".8" y2="1"><stop stop-color="${PAINT[k][0]}"/><stop offset=".45" stop-color="${PAINT[k][1]}"/><stop offset="1" stop-color="${PAINT[k][2]}"/></linearGradient>`).join("")}</defs><g stroke="${INK}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
};
const made={};
export const relicImage=id=>PAINTED[id] ?? (made[id]??="data:image/svg+xml,"+encodeURIComponent(relicSvg(id)));
export const TINT={ward:"#7fd4ff",hex:"#c58bff",blood:"#ff7a5c",rush:"#ffd94f",odd:"#7df0c0"};
// The picture on its little plinth of light. Decorative: the relic's name always stands beside it.
export const relicArt=(id,size="56px")=>`<span class="relic-art" style="--tint:${TINT[RELICS[id].fam]};width:${size};height:${size}"><img src="${relicImage(id)}" alt="" draggable="false"></span>`;
