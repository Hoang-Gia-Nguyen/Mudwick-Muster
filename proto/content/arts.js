// One skill, one ultimate and two fight styles for every guild hero. Nobody shares a set.
// A rule reads "who action action; who action". Text in both languages is written from the rules, so it always says what happens.
//   who    aim (picked by the fight style), around, cross, front, or any target in advance.js. "@1-3" limits the distance.
//   action any effect in advance.js, or one of the moves below. A number is a percentage.
import { TARGETS, EFFECTS } from "./advance.js";

const who={
  aim:["a foe","một địch"],around:["a foe","một địch"],cross:["a foe","một địch"],
  front:["foes in the column ahead","địch ở cột ngay trước mặt",1],beside:["adjacent allies","đồng đội đứng sát bên",1],
  tough:["the foe with the most HP","địch còn nhiều máu nhất"],...TARGETS,
  // Only for content/fortes.js, whose texts are written by hand.
  foe:["that foe","kẻ đó"],pal:["that hero","tướng đó"],herd:["the foes beside it","những kẻ đứng cạnh",1],bare:["the most hurt hero without Ward","tướng yếu máu nhất chưa có Khiên"],
  fallen:["the fallen hero","tướng vừa gục"],doomed:["the weakest foe","kẻ yếu nhất"]
};
const moves={
  hit:["takes|take a hit at #% power","trúng đòn bằng #% sức mạnh"],
  drain:["takes|take a draining hit at #% power (half of it heals this hero)","trúng đòn hút máu bằng #% sức mạnh (nhân vật này hồi lại một nửa)"],
  finish:["takes|take a hit at #% power (doubled below 40% HP)","trúng đòn bằng #% sức mạnh (gấp đôi nếu còn dưới 40% máu)"],
  punish:["takes|take a hit at #% power (plus 40% per harmful effect carried)","trúng đòn bằng #% sức mạnh (đau thêm 40% cho mỗi hiệu ứng xấu đang mang)"],
  slam:["takes|take damage equal to #% of this hero's max HP","chịu sát thương bằng #% máu tối đa của nhân vật này"],
  lucky:["takes|take a coin-toss hit at #% power (half or one and a half times)","trúng đòn may rủi bằng #% sức mạnh (tung xu: còn một nửa hoặc gấp rưỡi)"],
  dash:["is|are run down at once","bị lao tới áp sát"],
  behind:["is|are caught from behind","bị vòng ra sau lưng"],
  hook:["is|are dragged next to this hero","bị kéo tới sát bên"],
  spread:["passes|pass its harmful effects to adjacent foes (except Stun)","lây hiệu ứng xấu cho địch đứng cạnh (trừ Choáng)"],
  prolong:["keeps|keep harmful effects for 2 more turns","mang hiệu ứng xấu lâu thêm 2 lượt"],
  mend:["heals|heal 10% of max HP","hồi 10% máu tối đa"],
  cure:["heals|heal #% of max HP","hồi #% máu tối đa"],
  pay:["loses|lose 10% of current HP","mất 10% số máu đang có"],
  rob:["loses|lose all good effects to this hero","bị nhân vật này lấy hết hiệu ứng tốt"],
  grow:["gets|get #% stronger","mạnh thêm #%"],rev:["gets|get #% faster","nhanh thêm #%"],
  gnaw:["loses|lose #% of max HP","mất #% máu tối đa"],crash:["is|are pushed back, or takes a hit at #% power","bị đẩy lùi, hoặc trúng đòn bằng #% sức mạnh"],
  hasten:["waits|wait 1 turn less for the skill","hồi kỹ năng nhanh hơn 1 lượt"],nudge:["gains|gain 10 action points","được 10 điểm hành động"],
  sip:["gains|gain 15 ultimate gauge","được 15 điểm tuyệt chiêu"],
  execute:["leaves|leave the field","rời sân"],raise:["gets up with #% HP","đứng dậy với #% máu"],
  poison:["is|are Poisoned","bị trúng Độc"],veil:["is|are Veiled","được Ẩn mình"],doom:["has|have a bad omen","mang Điềm gở"]
};
const effectOf=action=>{ const [,name,n]=action.match(/^([a-zA-Z]+?)(\d*)$/); return {name,n:Number(n)}; };
export function parse(rules) {
  return rules.split(";").map(rule=>{
    const [head,...actions]=rule.trim().split(/\s+/), [target,reach]=head.split("@");
    if(!who[target] || !actions.length) throw Error("Bad rule "+rule);
    return {who:target,reach:reach?reach.split("-").map(Number):null,actions:actions.map(a=>{
      const e=effectOf(a); if(!moves[e.name] && !EFFECTS[e.name]) throw Error("Bad action "+a); return e;
    })};
  });
}
// The same words told about a creature: the reader leads the heroes, and creatures are the foes.
const creature={
  aim:["a hero","một nhân vật"],around:["a hero","một nhân vật"],cross:["a hero","một nhân vật"],
  front:["heroes in the column ahead","nhân vật ở cột ngay trước mặt nó",1],beside:["foes next to it","quái đứng sát bên nó",1],
  tough:["the hero with the most HP","nhân vật còn nhiều máu nhất"],frail:["the hero with the least HP","nhân vật còn ít máu nhất"],
  self:["it","nó"],team:["every foe","cả bầy quái"],others:["the other foes","các quái khác",1],
  weak:["the most hurt foe","quái mất máu nhiều nhất"],slowest:["the foe who acts last","quái đến lượt muộn nhất"],striker:["the strongest foe","quái mạnh nhất"],
  near:["the nearest hero","nhân vật gần nhất"],far:["the farthest hero","nhân vật xa nhất"],fast:["the hero who acts next","nhân vật sắp đến lượt nhất"],
  rich:["the hero with the most ultimate gauge","nhân vật có nhiều điểm tuyệt chiêu nhất"],strong:["the strongest hero","nhân vật mạnh nhất"],
  enemies:["your whole party","cả phe mình"],line:["heroes in its row","nhân vật cùng hàng với nó",1],marked:["Marked heroes","nhân vật đang bị Đánh dấu",1],
  adjacent:["heroes next to it","nhân vật đứng sát nó",1]
};
const asCreature=(text,i)=>i ? text.replace("hồi kỹ năng chậm hơn 2 lượt (không có kỹ năng thì mất 35 điểm hành động)","hồi kỹ năng chậm hơn 2 lượt").replace("nhảy tới cạnh địch xa nhất","nhảy tới cạnh nhân vật xa nhất").replace("trở thành mục tiêu của cả đội","trở thành mục tiêu của cả bầy").replace("những kẻ đứng cạnh","những người đứng cạnh").replace("mọi kẻ chung hàng, chung cột với nó","những người chung hàng, chung cột").replace("hút đòn của địch","hút đòn của phe mình").replaceAll("nhân vật này","nó")
  : text.replace("(half of it heals this hero)","(it heals half of that)").replace("everyone in its row and column","everyone in that hero's row and column").replace("trades places with each other","is shuffled around").replace(" (or loses 35 action points without one)","").replace("the farthest foe","the farthest hero").replace("the whole party's attacks","every foe's attacks").replace("draw enemy attacks","draw your attacks").replace("draws enemy attacks","draws your attacks").replaceAll("this hero's","its").replaceAll("this hero","it");
function where(reach,i) {
  if(!reach) return "";
  const [lo,hi]=reach;
  if(hi===1) return i?" ở ô sát bên":" next to this hero";
  return lo===1 ? (i?` trong ${hi} ô`:` within ${hi}`) : (i?` cách ${lo}–${hi} ô`:` ${lo} to ${hi} tiles away`);
}
function subject(r,i,words) {
  const base=words[r.who][i]+where(r.reach,i);
  if(r.who==="around") return base+(i?" và những kẻ đứng cạnh":" and those beside it");
  if(r.who==="cross") return base+(i?" cùng mọi kẻ chung hàng, chung cột với nó":" and everyone in its row and column");
  return base;
}
const listed=(parts,and)=>parts.length<2 ? parts.join("") : parts.slice(0,-1).join(", ")+and+parts.at(-1);
// "is Marked and is Slowed" reads better as "is Marked and Slowed"; the same effect twice is said once.
function tidy(parts,i) {
  const once=[];
  for(const p of parts) { if(once.at(-1)===p) once[once.length-1]=p+(i?" hai lần":" twice"); else once.push(p); }
  return once.map((p,n)=>{
    const verb=p.match(/^(gains?|is|are|bị|được|loses?|takes?) /)?.[0];
    return n && verb && once[n-1].startsWith(verb) && !/ nhân vật này/.test(p) && !/ (and|và) /.test(once[n-1]) ? p.slice(verb.length) : p;
  });
}
export function describeRules(rules,i,beast=false) {
  const words=beast?creature:who;
  return rules.map(r=>{
    const plural=words[r.who][2] || r.who==="around" || r.who==="cross";
    const said=tidy(r.actions.map(a=>(moves[a.name]??EFFECTS[a.name])[i].replace("#",a.n).replace(/(\w+)\|(\w+)/g,(_,one,many)=>plural?many:one)),i);
    const plain=subject(r,i,words)+" "+listed(said,i?" và ":" and "), text=beast?asCreature(plain,i):plain;
    return text[0].toUpperCase()+text.slice(1)+".";
  }).join(" ");
}

export const ARTS={};
// skill: [name, tên, cooldown, effect, rules for style 1, rules for style 2]; ult: [name, tên, effect, rules]
// style: [name, tên, "movement column,row target target"]
function art(id,skill,ult,...styles) {
  const a=parse(skill[4]), b=parse(skill[5]), u=parse(ult[3]);
  const texts=i=>({a:describeRules(a,i),b:describeRules(b,i)});
  ARTS[id]={
    skill:{id:"art:"+id,name:skill[0],viName:skill[1],cd:skill[2],fx:skill[3],rules:{a,b},text:texts(0),vi:Object.values(texts(1))},
    ult:{id:"art:"+id,name:ult[0],viName:ult[1],cd:8,open:3,fx:ult[2],rules:u,text:describeRules(u,0),vi:describeRules(u,1)},
    styles:styles.map(([name,viName,plan],i)=>{
      const [move,home,...prio]=plan.split(" ");
      return {name,viName,move,home:home.split(",").map(Number),prio,variant:"ab"[i],note:NOTES[move]};
    })
  };
}
export const NOTES={
  hold:"Walks up until a foe is in range, then stands and fights.",kite:"Keeps out of the foes’ reach.",
  rush:"Goes straight for its chosen target.",hitrun:"Strikes, then steps back out of reach.",stalk:"Looks for a tile behind its target."
};

// ---------- Harbour Crew ----------
art("nell",["All Aboard","Lên Phà Nào",4,"shield","beside ward; self taunt","aim@1-2 hit110 push; beside boost"],
  ["Wrong Harbour","Cập Nhầm Bến","coins","near@1-3 slam35 launch; team boost"],
  ["Harbour Wall","Đê Chắn Sóng","hold 2,1 byFront nearest"],["Ramming Speed","Hết Tốc Lực","rush 2,0 frontMost lowestHp"]);
art("red",["Drop Anchor","Quăng Neo",4,"bash","front hit90 slow","aim@1-3 hook hit120"],
  ["Anchors Aweigh","Nhổ Neo","inferno","around@1-2 hit250 root"],
  ["Union Break","Nghỉ Giữa Ca","hold 2,2 nearest healthiest"],["Heave-Ho","Hò Dô Ta","rush 2,1 healthiest nearest"]);
art("tom",["Cast a Line","Quăng Câu",4,"jab","far@2-4 hook root","aim@1-3 hit70 lure weaken"],
  ["The One That Got Away","Con Cá Sổng To Lắm","shuffle","enemies pull; adjacent hit230 root"],
  ["Patient Line","Kiên Nhẫn Chờ Cá","hold 1,0 backMost nearest"],["Hard Pull","Giật Cần","hitrun 2,0 acting nearest"]);
art("finn",["Shell Song","Khúc Hát Vỏ Ốc",4,"sparkle","weak heal clean","others mend focus ward"],
  ["High Tide","Triều Cường","shuffle","team cure30; enemies hit80 push"],
  ["Quiet Cove","Vịnh Lặng","kite 0,0 nearest unmarked"],["Spring Tide","Con Nước Lớn","hold 1,2 clustered nearest"]);
art("brine",["Plot a Course","Vẽ Hải Trình",4,"ledger","aim@1-4 mark prolong","strong@1-4 hit90 mark"],
  ["Here Be Sandbanks","Coi Chừng Bãi Cạn","typo","enemies hit90 mark mark slow"],
  ["Crow's Nest","Chòi Quan Sát","kite 0,2 unmarked backMost"],["Shore Party","Đổ Bộ","hold 1,1 marked nearest"]);
art("lumen",["Warning Flash","Chớp Cảnh Báo",4,"sparkle","fast@1-4 hit50 dazzle delay","line dazzle delay"],
  ["All Hands, Look Away","Nhắm Mắt Lại","sparkle","enemies hit80 dazzle; fast stun"],
  ["Steady Lamp","Đèn Canh Đêm","kite 0,1 acting highestPower"],["Wrecker's Light","Đèn Dụ Tàu","hold 1,1 sameRow nearest"]);
art("pouch",["Priority Mail","Thư Hỏa Tốc",4,"cards","slowest relaySmall","aim@1-3 dash hit80 weaken; poor focus boost"],
  ["Signed For","Ký Nhận Giùm","cards","others relay focus; self haste"],
  ["Morning Round","Tuyến Buổi Sáng","hitrun 1,2 nearest acting"],["Express Route","Đường Tắt","rush 1,1 backMost lowestHp"]);
art("pincers",["Sidestep","Đi Ngang",4,"bash","near@1-1 hit110 root; self taunt ward soothe","front slam10; self taunt"],
  ["Legal Pinch","Kẹp Đúng Luật","bash","adjacent slam32 root"],
  ["Shell Wall","Tường Mai Cua","hold 2,2 sameRow nearest"],["Crabwise","Bò Ngang","stalk 2,0 nearest acting"]);
art("viola",["Creative Paperwork","Giấy Tờ Sáng Tạo",4,"ledger","rich@1-4 hit110 steal","frail@1-4 finish110"],
  ["Nothing to Declare","Không Có Gì Để Khai","cards","strong@1-5 hit350 delay"],
  ["Paper Trail","Lần Theo Giấy Tờ","kite 0,0 richest lowestHp"],["Broadside","Nã Thẳng","hold 1,2 lowestHpPct nearest"]);
art("fen",["Reed Snare","Bẫy Sậy",4,"slash","aim@1-3 behind hit80 slow","near@1-2 hit80 silence slow; self retreat ward"],
  ["The Marsh Was Here First","Đầm Lầy Có Trước","hex","enemies hit110 root"],
  ["Unseen","Chẳng Ai Thấy","stalk 1,0 isolated backMost"],["Sudden Reeds","Sậy Bất Ngờ","hitrun 2,2 nearest lowestHpPct"]);

// ---------- Market Guild ----------
art("flour",["Fresh Loaf","Bánh Mới Ra Lò",4,"crumbs","weak heal soothe","near@1-2 dazzle; beside empower; self soothe"],
  ["Baker's Dozen","Một Tá Mười Ba Ổ","crumbs","team cure20 soothe empower"],
  ["Warm Oven","Lò Ấm","hold 1,1 byFront acting"],["Rolling Start","Lăn Bột Xông Lên","hold 2,0 nearest highestPower"]);
art("skillet",["Hot Pan","Chảo Nóng",4,"ember","front hit100 weaken; self ward","near@1-1 hit150 launch"],
  ["Full Breakfast","Bữa Sáng Thịnh Soạn","inferno","cross@1-2 hit220; team cure15"],
  ["Low Heat","Lửa Nhỏ","hold 2,1 clustered lowestHp"],["High Heat","Lửa Lớn","rush 2,2 highestPower nearest"]);
art("rind",["Fine Print","Điều Khoản Chữ Nhỏ",3,"ledger","strong@1-3 drain80 weaken","aim@1-2 drain110"],
  ["Claim Denied","Từ Chối Bồi Thường","typo","enemies drain110 steal"],
  ["Risk Assessment","Đánh Giá Rủi Ro","stalk 1,1 highestPower backMost"],["Small Bites","Gặm Từng Miếng","hitrun 2,0 lowestHp isolated"]);
art("sugar",["Toffee Trap","Bẫy Kẹo Dẻo",4,"crumbs","aim@1-4 hit60 root delay","around@1-3 hit50 root"],
  ["Sugar Crash","Tụt Đường","coins","enemies hit80 delay weaken"],
  ["Slow Boil","Nấu Lửa Riu Riu","kite 0,2 frontMost nearest"],["Sweet Talk","Lời Đường Mật","hold 1,0 clustered acting"]);
art("toll",["Compound Interest","Lãi Mẹ Đẻ Lãi Con",4,"coins","near@1-2 hit80 steal weaken; self ward","aim@1-2 slam12 delay"],
  ["Foreclosure","Siết Nợ","coins","enemies slam13 steal; self taunt ward ward"],
  ["Closed Books","Khóa Sổ","hold 2,1 richest nearest"],["Debt Collector","Đi Đòi Nợ","rush 2,2 richest frontMost"]);
art("forge",["Temper","Tôi Thép",4,"ember","self taunt; striker empower","front hit140; self soothe"],
  ["Strike While It's Hot","Rèn Lúc Sắt Nóng","ember","near@1-2 slam42; team ward"],
  ["Anvil","Cái Đe","hold 2,0 nearest frontMost"],["Hammer","Cái Búa","rush 2,1 frontMost healthiest"]);
art("hem",["Quick Stitch","Khâu Vội",4,"slash","weak ward mend","aim@1-2 hit60 silence; front ward; self ward"],
  ["Made to Measure","May Đo Theo Người","sparkle","team ward ward clean"],
  ["Invisible Seam","Đường Chỉ Ẩn","hitrun 1,1 byFront nearest"],["Sharp Scissors","Kéo Bén","hold 2,2 acting lowestHp"]);
art("paws",["Light Fingers","Nhón Tay",4,"shuffle","fast@1-3 behind hit150 siphon weaken","frail@1-3 behind finish120; self soothe"],
  ["Everything Must Go","Dọn Sạch Túi","shuffle","enemies siphon; frail hit320"],
  ["Soft Landing","Tiếp Đất Êm","stalk 1,2 acting isolated"],["Nine Lives","Chín Mạng","hitrun 2,1 lowestHp nearest"]);
art("bloom",["Get Well Soon","Chóng Khỏe Nhé",5,"sparkle","team soothe","aim@2-4 hit70; weak heal"],
  ["Bouquet Toss","Tung Hoa Cưới","sparkle","team cure25 haste"],
  ["Flower Bed","Luống Hoa","kite 0,1 byFront nearest"],["Thorny Reply","Lời Đáp Có Gai","hold 1,0 highestPower nearest"]);
art("shard",["Refraction","Khúc Xạ",4,"hex","self ward; near@1-2 dazzle","line hit90 dazzle"],
  ["Window Display","Tủ Kính Trưng Bày","sparkle","near@1-3 slam30; self ward ward; others echoBuff"],
  ["Shop Window","Ô Kính Mặt Tiền","hold 2,1 highestPower nearest"],["Loose Edge","Cạnh Sắc","rush 2,0 sameRow lowestHp"]);

// ---------- Royal Academy ----------
art("quill",["Objection!","Phản Đối!",4,"ledger","rich@1-4 hit60 silence delay","around@1-3 hit40 weaken"],
  ["See Footnote 40","Xem Chú Thích Số 40","typo","enemies hit90 weaken prolong"],
  ["Tenured","Ngồi Vững Ghế","kite 0,0 richest highestPower"],["Oral Exam","Thi Vấn Đáp","hold 1,1 clustered highestPower"]);
art("page",["Overdue Notice","Giấy Báo Quá Hạn",4,"ledger","fast@1-4 delay mark","aim@1-2 hit90 silence"],
  ["Closed Stacks","Đóng Kho Sách","typo","enemies scramble hit90 silence"],
  ["Reading Room","Phòng Đọc","hold 1,2 acting nearest"],["Late Fee","Phí Trễ Hạn","rush 1,0 acting highestPower"]);
art("orrin",["Falling Debt","Nợ Rơi Từ Trời",4,"hex","aim@2-4 hit140 slow","around@1-3 hit80"],
  ["Meteor Due","Thiên Thạch Đến Hạn","inferno","enemies hit160"],
  ["Observatory","Đài Thiên Văn","kite 0,1 healthiest backMost"],["Close Pass","Bay Sát Mặt Đất","hold 1,2 clustered lowestHp"]);
art("marrow",["Last Will","Di Chúc",4,"ledger","strong@1-3 hit70 weaken mark","aim@1-2 behind punish80"],
  ["Contested Estate","Tranh Chấp Gia Tài","typo","aim@1-3 hit200 weaken mark spread"],
  ["Night Notary","Công Chứng Đêm","hitrun 1,1 highestPower nearest"],["Grave Matter","Chuyện Dưới Mồ","stalk 1,0 afflicted lowestHp"]);
art("fizz",["Shake Well","Lắc Đều Trước Khi Dùng",4,"coins","aim@2-4 lucky140 slow dazzle","striker empower haste boost; self haste"],
  ["Bottled Luck","Vận May Đóng Chai","coins","enemies lucky170; team focus"],
  ["Long Fuse","Ngòi Dài","kite 0,2 clustered nearest"],["Free Samples","Hàng Dùng Thử","hold 1,1 nearest clustered"]);
art("rune",["Cracked Omen","Điềm Nứt",4,"hex","strong@1-4 weaken slow","around@1-3 hit80 mark slow"],
  ["Bad Fortune","Quẻ Xấu","hex","fast hit150 stun; strong hit150 stun"],
  ["Tea Leaves","Bã Trà","kite 0,0 highestPower acting"],["Broken Cup","Tách Vỡ","hold 1,2 unmarked nearest"]);
art("scale",["Precise Measure","Đo Cho Chuẩn",4,"jab","tough@1-3 hit130 mark","aim@1-2 drain90; self haste"],
  ["Peer Review","Hội Đồng Phản Biện","ledger","aim@1-3 mark mark hit290"],
  ["Field Notes","Ghi Chép Thực Địa","hold 1,1 healthiest marked"],["Live Subject","Mẫu Vật Sống","rush 2,2 healthiest lowestHpPct"]);
art("mask",["House Call","Khám Tại Nhà",4,"slash","weak mend clean rewind","aim@1-2 punish80; weak mend"],
  ["Strict Quarantine","Cách Ly Nghiêm Ngặt","scream","team cure30 clean; near hit150 launch"],
  ["Bedside Manner","Ân Cần Bên Giường","hitrun 1,0 byFront lowestHp"],["Second Opinion","Khám Lại Lần Hai","stalk 1,1 afflicted nearest"]);
art("cog",["Wind Up","Lên Dây Cót",4,"bash","self ward boost; front hit70 slow","aim@1-1 hit130; self haste; others rewind"],
  ["All Gears","Chạy Hết Công Suất","bash","team rewind relaySmall; self ward ward taunt"],
  ["Idle Mode","Chế Độ Chờ","hold 2,0 sameRow nearest"],["Overclock","Quá Tải","rush 2,1 acting nearest"]);
art("sand",["Borrowed Time","Giờ Đi Vay",4,"hex","slowest boost rewind","fast@1-4 siphon slow"],
  ["Long Afternoon","Buổi Chiều Dài Lê Thê","hex","enemies slow delay; team haste focus"],
  ["Slow Hourglass","Đồng Hồ Cát Chậm","kite 0,1 acting nearest"],["Running Out","Sắp Hết Giờ","hold 1,0 lowestHpPct acting"]);

// ---------- Wildwood Circle ----------
art("briar",["Boundary Hedge","Hàng Rào Ranh Giới",4,"slash","line hit80 root; self ward","aim@1-3 hit70 pull root"],
  ["The Trees Object","Cây Cối Phản Đối","slash","line hit190 root; team soothe"],
  ["Deep Roots","Rễ Sâu","hold 2,1 sameRow highestPower"],["Creeping Vine","Dây Leo Lan Tới","hold 1,2 isolated nearest"]);
art("burrow",["Dig In","Đào Lối Tắt",4,"bash","aim@1-2 behind hit90 mark","front hit125; self ward"],
  ["Cave-In","Sập Hầm","inferno","cross@1-3 hit230 slow"],
  ["Back Tunnel","Hầm Phía Sau","stalk 1,1 backMost nearest"],["Front Door","Cửa Chính","hold 2,1 frontMost nearest"]);
art("cap",["Spore Print","Bản In Bào Tử",4,"duck","aim@1-4 hit50 dazzle spread","around@1-3 dazzle weaken"],
  ["Evening Edition","Số Báo Chiều","duck","enemies prolong punish120"],
  ["Underground Press","Tòa Báo Ngầm","kite 0,2 afflicted nearest"],["Door to Door","Giao Báo Tận Cửa","hold 1,0 clustered nearest"]);
art("honey",["Royal Jelly","Sữa Ong Chúa",4,"sparkle","weak heal empower","aim@2-4 hit90 slow; slowest boost"],
  ["Swarm Choir","Dàn Đồng Ca Ong","sparkle","enemies hit80; team soothe inspire"],
  ["Beekeeper","Người Nuôi Ong","kite 0,0 nearest highestPower"],["Angry Hive","Tổ Ong Vỡ","hold 1,1 acting nearest"]);
art("hop",["Royal Splash","Cú Tõm Hoàng Gia",4,"duck","aim@1-4 dash push","near@1-2 hit90 launch root"],
  ["Long Live the Pond","Cái Ao Muôn Năm","duck","self leap taunt ward; adjacent hit150 stun"],
  ["Lily Pad","Lá Súng","hitrun 1,0 backMost nearest"],["Royal Decree","Chiếu Chỉ","rush 2,0 nearest highestPower"]);
art("wing",["Stoop","Bổ Nhào",4,"slash","far@2-5 hit115","aim@2-4 hit85 mark"],
  ["The Hawk Has Questions","Chim Ưng Có Câu Hỏi","slash","far hit230 mark; strong hit190"],
  ["High Perch","Đậu Trên Cao","kite 0,1 backMost lowestHp"],["Low Pass","Lượn Thấp","hold 1,2 isolated lowestHp"]);
art("snow",["Cold Snap","Rét Đột Ngột",5,"hex","aim@1-4 slow siphon","line hit50 slow"],
  ["Frozen Invoice","Hóa Đơn Đóng Băng","hex","enemies hit90; fast stun slow"],
  ["First Frost","Sương Đầu Mùa","kite 0,2 acting frontMost"],["Black Ice","Băng Trơn","hold 1,1 sameRow acting"]);
art("jack",["Scare Tactics","Hù Một Cái",4,"scream","self taunt ward; front hit60 dazzle weaken","front lucky140; self ward"],
  ["Harvest Home","Mùa Gặt","ember","adjacent drain230 dazzle"],
  ["Scarecrow","Bù Nhìn","hold 2,2 frontMost nearest"],["Card Night","Đêm Đánh Bài","rush 2,0 lowestHpPct clustered"]);
art("zen",["One Breath","Một Hơi Thở",4,"sparkle","team mend; self focus","aim@1-2 hit70 delay; weak soothe"],
  ["The Echo Returns","Tiếng Vọng Trở Về","sparkle","team cure30 rewind clean"],
  ["Still Water","Mặt Nước Lặng","hold 1,0 nearest acting"],["Walking Meditation","Thiền Hành","hitrun 1,2 highestPower acting"]);
art("cliff",["Rope Swing","Đu Dây",4,"slash","aim@1-4 dash hit165","frail@1-4 dash finish90"],
  ["Summit Push","Chinh Phục Đỉnh","bash","self leap empower; adjacent hit290"],
  ["Base Camp","Trại Dưới Chân Núi","hitrun 1,1 healthiest nearest"],["Free Climb","Leo Không Dây","rush 2,1 lowestHpPct backMost"]);

// ---------- Palace Guard ----------
art("roar",["Licensed Roar","Gầm Có Giấy Phép",4,"scream","self taunt; adjacent hit90 weaken","line hit60 weaken"],
  ["Emergency Roar","Gầm Khẩn Cấp","scream","enemies hit80 weaken push; team empower"],
  ["State Portrait","Chân Dung Hoàng Gia","hold 2,1 highestPower byFront"],["Loose Lion","Sư Tử Sổng Chuồng","rush 2,1 highestPower lowestHp"]);
art("dawn",["First Cut","Nhát Kiếm Đầu Tiên",4,"slash","strong@1-2 hit140; self ward","aim@1-2 finish120; self haste"],
  ["Sunrise Duel","Đấu Tay Đôi Lúc Rạng Đông","slash","strong@1-4 dash hit420"],
  ["Formal Duel","Đấu Đúng Nghi Thức","hold 2,0 highestPower healthiest"],["Before Breakfast","Xong Trước Bữa Sáng","rush 2,2 lowestHpPct nearest"]);
art("grin",["Whose Voice?","Giọng Ai Đấy?",4,"shuffle","strong@1-3 hit70 lure silence","aim@1-3 behind dazzle delay"],
  ["The Last Word","Câu Chốt","scream","enemies scramble hit90; strong lure dazzle; fast silence"],
  ["Straight Face","Mặt Tỉnh Bơ","hitrun 1,2 highestPower backMost"],["Pratfall","Giả Vờ Ngã","stalk 1,2 acting backMost"]);
art("fang",["Pick Up the Scent","Đánh Hơi",4,"slash","frail@1-4 dash mark; self ward","fast@1-4 dash hit90 slow"],
  ["Case Closed","Phá Án","slash","enemies mark; frail dash hit230; self taunt"],
  ["Stakeout","Nằm Vùng","hold 2,2 marked byFront"],["Hot Pursuit","Truy Đuổi","rush 1,2 marked lowestHp"]);
art("bench",["Overruled","Bác Bỏ",4,"bash","strong@1-3 silence weaken","front hit80 delay"],
  ["Community Service","Lao Động Công Ích","bash","front hit190 stun"],
  ["Court in Session","Phiên Tòa Bắt Đầu","hold 2,0 richest acting"],["Recess","Nghỉ Giải Lao","rush 2,0 acting sameRow"]);
art("brass",["Reveille","Kèn Báo Thức",4,"sparkle","others boost","striker haste rewind"],
  ["Royal Fanfare","Kèn Đón Vua","sparkle","others inspire boost; team haste"],
  ["Rear Guard Band","Ban Nhạc Hậu Quân","kite 0,0 frontMost nearest"],["Front Row","Hàng Ghế Đầu","hold 1,0 frontMost acting"]);
art("lily",["Moment of Silence","Phút Mặc Niệm",4,"slash","frail@1-3 finish100 silence","aim@1-2 hit70 weaken prolong"],
  ["One Empty Seat","Một Ghế Để Trống","scream","frail@1-4 finish280; team cure15"],
  ["Vigil","Thức Canh","hold 1,2 lowestHpPct afflicted"],["Procession","Đoàn Đưa Tiễn","hitrun 2,1 afflicted highestPower"]);
art("wisp",["Polite Chill","Rùng Mình Lịch Sự",3,"hex","aim@1-3 swap slow","around@1-2 drain60"],
  ["Through the Wall","Xuyên Tường","hex","strong swap stun; adjacent hit220"],
  ["Knock First","Gõ Cửa Trước Đã","stalk 1,1 isolated lowestHp"],["Cold Draught","Gió Lùa","hitrun 1,0 clustered nearest"]);
art("lance",["Full Tilt","Phi Hết Cỡ",4,"slash","line hit110 push","far@2-5 dash hit150 slow"],
  ["Unhorsed","Ngã Ngựa","slash","line hit310 launch"],
  ["Tilt Yard","Sân Đấu Thương","hold 1,1 sameRow healthiest"],["No Horse Needed","Không Cần Ngựa","rush 1,0 backMost highestPower"]);
art("chord",["Encore Clause","Điều Khoản Diễn Lại",4,"sparkle","poor inspire empower haste","aim@1-3 hit60 dazzle; others focus"],
  ["Contractual Encore","Diễn Lại Theo Hợp Đồng","scream","others encore empower haste"],
  ["Quiet Room","Phòng Yên Tĩnh","kite 0,2 highestPower nearest"],["Loud Room","Phòng Ồn Ào","hold 1,2 clustered highestPower"]);
