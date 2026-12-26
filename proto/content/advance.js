// The Advance: at level 10 a hero settles who they are. The choice is permanent; the bonus applies whenever they reach level 10.
// Original class-based format, superseded by the triggers below.
// Rules read by the simulation: hp/power (multipliers), speed (added), gauge, start/startAll (opening status),
// rider (status on basic hits), drain (heal from damage), finisher (bonus below half Dignity), fury (bonus as own Dignity falls),
// ultAll/ultHeal (what the ultimate also does for allies). Text is [English, Vietnamese].
export const TRIGGERS={
  open:["When battle begins","Khi vào trận"],
  skill:["After using a skill","Sau khi dùng kỹ năng"],
  attack:["After a basic attack","Sau đòn đánh thường"],
  second:["Every second turn","Cứ sau hai lượt"],
  third:["Every third turn","Cứ sau ba lượt"],
  move:["After moving, and on the first turn","Sau khi di chuyển và ở lượt đầu tiên"],
  ult:["After the ultimate","Sau khi tung tuyệt chiêu"]
};
// [English, Vietnamese, English is plural]
export const TARGETS={
  self:["this hero","nhân vật này"],team:["all allies","cả đội",1],others:["the other allies","các đồng đội khác",1],
  weak:["the most hurt ally","đồng minh mất máu nhiều nhất"],front:["your front-most hero","người đứng trước nhất"],
  slowest:["the ally who acts last","đồng đội đến lượt muộn nhất"],poor:["the ally with the least ultimate gauge","đồng minh có ít điểm tuyệt chiêu nhất"],
  striker:["the strongest ally","đồng minh mạnh nhất"],near:["the nearest foe","địch gần nhất"],far:["the farthest foe","địch xa nhất"],
  fast:["the foe who acts next","địch sắp đến lượt nhất"],slowfoe:["the foe who acts last","địch đến lượt muộn nhất"],
  rich:["the foe with the most ultimate gauge","địch có nhiều điểm tuyệt chiêu nhất"],strong:["the strongest foe","địch mạnh nhất"],
  enemies:["all foes","mọi kẻ địch",1],line:["foes in the same row","địch cùng hàng",1],marked:["Marked foes","địch đang bị Đánh dấu",1],
  adjacent:["adjacent foes","địch đứng sát bên",1],frail:["the foe with the least HP","địch còn ít máu nhất"]
};
// English verbs are written "singular|plural".
export const EFFECTS={
  swap:["swaps|swap places with this hero","đổi chỗ với nhân vật này"],leap:["jumps|jump next to the farthest foe","nhảy tới cạnh địch xa nhất"],
  retreat:["steps|step back one tile","lùi một ô"],pull:["is|are pulled one tile closer","bị kéo lại gần một ô"],push:["is|are pushed back one tile","bị đẩy lùi một ô"],
  launch:["is|are pushed back two tiles","bị đẩy lùi hai ô"],scramble:["trades|trade places with each other","bị xáo trộn vị trí"],
  mark:["is|are Marked","bị Đánh dấu"],lure:["draws|draw the whole party's attacks","trở thành mục tiêu của cả đội"],root:["is|are Rooted","bị Trói"],slow:["is|are Slowed","bị làm Chậm"],
  silence:["is|are Silenced","bị Câm lặng"],stun:["is|are Stunned","bị Choáng"],dazzle:["is|are Dazzled","bị Chói mắt"],weaken:["is|are Weakened","bị Suy yếu"],
  ward:["gains|gain Ward","được Khiên"],soothe:["gains|gain Soothe","được Xoa dịu"],empower:["gains|gain Empower","được Cường hóa"],taunt:["draws|draw enemy attacks","khiêu khích để hút đòn của địch"],haste:["gains|gain Haste","được Tăng tốc"],
  focus:["gains|gain 25 ultimate gauge","được 25 điểm tuyệt chiêu"],steal:["loses|lose up to 30 ultimate gauge to this hero","bị nhân vật này lấy tối đa 30 điểm tuyệt chiêu"],
  siphon:["loses|lose up to 25 action points to this hero","bị nhân vật này lấy tối đa 25 điểm hành động"],
  clean:["is|are cured of harmful effects","được xóa hiệu ứng xấu"],strip:["loses|lose all good effects","mất hết hiệu ứng tốt"],
  copy:["has|have good effects copied by this hero","bị nhân vật này sao chép hiệu ứng tốt"],echoBuff:["gains|gain this hero's good effects","được chép hiệu ứng tốt của nhân vật này"],
  boost:["gains|gain 35 action points","được 35 điểm hành động"],delay:["loses|lose 35 action points","mất 35 điểm hành động"],
  inspire:["gains|gain 45 ultimate gauge","được 45 điểm tuyệt chiêu"],encore:["gains|gain 50 ultimate gauge and waits|wait half as long for the next ultimate","được 50 điểm tuyệt chiêu và chờ tuyệt chiêu kế tiếp ngắn hơn một nửa"],
  rewind:["waits|wait 2 turns less for the skill","hồi kỹ năng nhanh hơn 2 lượt"],disrupt:["waits|wait 2 turns more for the skill (or loses 35 action points without one)","hồi kỹ năng chậm hơn 2 lượt (không có kỹ năng thì mất 35 điểm hành động)"],
  relay:["gets|get a full action bar","được đầy thanh hành động"],relaySmall:["gains|gain 50 action points","được 50 điểm hành động"],
  heal:["heals|heal 18% of max HP","hồi 18% máu tối đa"],burn:["takes|take a fire hit at 100% power","trúng đòn lửa bằng 100% sức mạnh"],
  echo:["takes|take an extra hit at 65% power","trúng thêm một đòn bằng 65% sức mạnh"],sight:["ignores|ignore the night penalty","không bị bất lợi ban đêm"]
};
const listed=(parts,and)=>parts.length<2 ? parts.join("") : parts.slice(0,-1).join(", ")+and+parts.at(-1);
function describe(trigger,rules,gauge,i){
  const said=rules.map(([who,...actions])=>{
    const plural=TARGETS[who][2]?1:0;
    return TARGETS[who][i]+" "+listed(actions.map(a=>EFFECTS[a][i].replace(/(\w+)\|(\w+)/g,(_,one,many)=>plural?many:one)),i?" và ":" and ");
  });
  const start=i ? `Vào trận với ${gauge} điểm tuyệt chiêu.` : `Starts battle with ${gauge} ultimate gauge.`;
  return `${start} ${TRIGGERS[trigger][i]}: ${said.join("; ")}.`;
}
function calling(name,trigger,motion,symbol,rules,vow){
  const gauge=trigger==="ult"?70:25;
  return {name,trigger,motion,symbol,rules,gauge,vow:vow??TRIGGERS[trigger],text:[0,1].map(i=>describe(trigger,rules,gauge,i))};
}

export const HERO_BRANCHES={
  reginald:[
    calling(["The Prudent","Người Cẩn Trọng"], "skill", "orbit", "shield", [["weak","swap","ward"],["self","taunt"]], ["I am afraid, and I am still standing here. Put that on the shield.","Ta sợ, nhưng ta vẫn đứng đây. Hãy khắc câu đó lên khiên."]),
    calling(["The Reckless Paladin","Hiệp Sĩ Liều Lĩnh"], "second", "slash", "blade", [["self","leap","empower"],["near","push"]], ["I have been careful for forty years. It was very quiet.","Ta đã cẩn thận suốt bốn mươi năm, và cuộc đời yên tĩnh quá."]),
  ],
  griselda:[
    calling(["The Proofreader","Người Hiệu Đính"], "skill", "wave", "letter", [["weak","clean","focus"],["self","haste"]], ["Every spell in this book is now spelled correctly. The duck checked.","Mọi câu thần chú giờ đã đúng chính tả. Con vịt đã kiểm tra rồi."]),
    calling(["The Madness","Cơn Điên"], "third", "vortex", "rune", [["enemies","scramble","dazzle"],["self","focus"]], ["I stopped correcting the typos. They have started correcting me.","Ta không sửa lỗi chính tả nữa. Giờ đến lượt chúng sửa ta."]),
  ],
  bardolph:[
    calling(["Honest Troubadour","Người Hát Rong Thật Thà"], "third", "wave", "note", [["weak","heal"],["slowest","boost"]], ["This one is true. That is why it is short.","Chuyện trong bài này có thật, nên nó mới ngắn."]),
    calling(["Legend in His Own Mind","Huyền Thoại Tự Phong"], "ult", "flare", "star", [["others","inspire","haste","empower","ward"],["self","encore"]], ["In verse four I defeat death. Death has not objected.","Ở khổ thơ thứ tư, ta đánh bại thần chết. Thần chết chưa phản đối."]),
  ],
  chester:[
    calling(["A Person at Last","Cuối Cùng Cũng Là Người"], "skill", "orbit", "heart", [["weak","swap","heal"],["self","ward"]], ["I would like a coat, a name day, and an opinion about soup.","Tôi muốn một cái áo khoác, một ngày sinh nhật và một ý kiến về món súp."]),
    calling(["Pure Treasure","Kho Báu Thuần Khiết"], "second", "storm", "coin", [["self","taunt","soothe"],["near","steal","mark"]], ["Everyone wants what is inside me. Fine, come and see.","Ai cũng muốn thứ ở bên trong tôi. Được thôi, lại đây mà xem."]),
  ],
  hilda:[
    calling(["Mortgage","Thế Chấp"], "attack", "wave", "coin", [["rich","steal"],["weak","focus","soothe"]], ["I am keeping the cardigan on, and I am still charging interest.","Áo len ta vẫn mặc, còn tiền lãi thì ta vẫn tính."]),
    calling(["Full Dragon","Rồng Toàn Phần"], "third", "flare", "flame", [["line","burn","push"],["self","leap"]], ["I only wore the cardigan as a kindness to you.","Bấy lâu ta mặc áo len là để nương tay với các người."]),
  ],
  wick:[
    calling(["Employee of the Month","Nhân Viên Của Tháng"], "skill", "flare", "coin", [["front","boost","empower"],["self","focus"]], ["They finally spelled my name right, even if it was on the wanted poster.","Cuối cùng họ cũng viết đúng tên tôi, dù là trên lệnh truy nã."]),
    calling(["Self-Employed","Làm Riêng"], "second", "storm", "stone", [["far","echo"],["near","echo"]], ["I have no boss, no net and a great many pebbles.","Tôi không còn sếp, không còn mắc lưới, và có rất nhiều sỏi."]),
  ],
  nell:[
    calling(["Captain of the Lifeboat","Thuyền Trưởng Cứu Hộ"], "second", "orbit", "anchor", [["weak","swap","clean"],["others","haste"]]),
    calling(["Boarding Party","Đội Đổ Bộ"], "skill", "slash", "wave", [["self","leap"],["line","mark"],["others","boost"]]),
  ],
  red:[
    calling(["Harbour Mooring","Neo Giữ Bến"], "attack", "quake", "anchor", [["near","pull","root","weaken"],["self","soothe","focus"]]),
    calling(["Chain Reaction","Dây Xích Liên Hoàn"], "third", "orbit", "hook", [["enemies","pull"],["adjacent","burn"]]),
  ],
  tom:[
    calling(["Deepwater Angler","Cần Câu Nước Sâu"], "skill", "wave", "hook", [["far","pull","slow"],["self","boost"]]),
    calling(["Live Bait","Mồi Sống"], "second", "vortex", "bubble", [["strong","mark","lure"],["others","empower","boost"]]),
  ],
  finn:[
    calling(["Pearl Cantor","Ca Sĩ Vỏ Trai"], "second", "orbit", "note", [["weak","soothe"],["slowest","focus"]]),
    calling(["Breaker Rider","Lướt Sóng Bạc Đầu"], "skill", "wave", "wave", [["enemies","push"],["self","boost"]]),
  ],
  brine:[
    calling(["True North","Sao Dẫn Lối"], "open", "orbit", "compass", [["far","mark","lure"],["team","haste"]]),
    calling(["Wreck Diver","Thợ Lặn Tàu Đắm"], "third", "slash", "hook", [["rich","pull","steal"],["self","ward"]]),
  ],
  lumen:[
    calling(["Lamplighter","Người Thắp Đèn"], "second", "flare", "hourglass", [["team","sight"],["weak","haste"]]),
    calling(["Moth Queen","Nữ Hoàng Bướm Đêm"], "skill", "vortex", "feather", [["fast","dazzle","pull"],["self","taunt"]]),
  ],
  pouch:[
    calling(["Air Mail","Thư Đường Không"], "attack", "storm", "letter", [["slowest","boost"],["self","haste"]]),
    calling(["Return to Sender","Hoàn Thư"], "third", "orbit", "letter", [["fast","delay"],["front","rewind"]]),
  ],
  pincers:[
    calling(["Chain Dancer","Vũ Công Dây Neo"], "attack", "slash", "anchor", [["far","pull"],["near","mark"]]),
    calling(["Shell Orchestra","Dàn Nhạc Vỏ Sò"], "third", "wave", "hive", [["team","boost"],["line","dazzle"]]),
  ],
  viola:[
    calling(["Cursed Dividend","Cổ Tức Bị Nguyền"], "skill", "vortex", "coin", [["rich","steal","silence"],["others","focus"]]),
    calling(["Two Smoking Receipts","Biên Lai Hai Nòng"], "third", "slash", "star", [["fast","echo"],["slowfoe","echo"]]),
  ],
  fen:[
    calling(["Reed Whisper","Tiếng Sậy"], "second", "wave", "leaf", [["far","silence","mark"],["self","retreat","boost"]]),
    calling(["Heron Strider","Cà Kheo Diệc"], "skill", "storm", "feather", [["line","root"],["self","retreat","boost"]]),
  ],
  flour:[
    calling(["Mother Dough","Men Cái"], "third", "flare", "heart", [["team","soothe"],["weak","clean"]]),
    calling(["Baguette Express","Chổi Bánh Mì"], "move", "slash", "letter", [["far","echo"],["others","focus"]]),
  ],
  skillet:[
    calling(["Flambé Artist","Nghệ Sĩ Chảo Lửa"], "skill", "quake", "flame", [["near","launch","burn"],["self","empower"]]),
    calling(["Kitchen Concert","Hòa Tấu Nắp Nồi"], "third", "wave", "gear", [["enemies","disrupt"],["others","boost"]]),
  ],
  rind:[
    calling(["Rat King","Vua Đàn Chuột"], "skill", "flare", "claw", [["others","haste","boost"],["marked","echo"]]),
    calling(["Cheese Trap","Bẫy Phô Mai"], "second", "orbit", "stone", [["near","root","delay"],["self","ward"]]),
  ],
  sugar:[
    calling(["Cloud Spinner","Thợ Kéo Kẹo Mây"], "skill", "vortex", "heart", [["strong","root","weaken"],["weak","ward"]]),
    calling(["Candy Comet","Sao Chổi Kẹo"], "third", "storm", "star", [["enemies","echo"],["slowfoe","mark"]]),
  ],
  toll:[
    calling(["Keeper of the Turnstile","Gác Cổng Xoay"], "second", "quake", "gear", [["fast","push","slow"],["weak","boost"]]),
    calling(["The Fair Exchange","Cân Công Bằng"], "skill", "orbit", "coin", [["rich","steal"],["slowest","rewind","boost"],["self","ward"]]),
  ],
  forge:[
    calling(["Edge Temperer","Thợ Tôi Lưỡi Kiếm"], "second", "storm", "blade", [["striker","empower","focus"],["self","soothe"]]),
    calling(["Steam Hammer","Búa Hơi Nước"], "attack", "quake", "blade", [["near","push"],["self","boost"]]),
  ],
  hem:[
    calling(["Carpet Pilot","Hoa Tiêu Thảm Bay"], "skill", "wave", "feather", [["weak","swap","haste"],["others","clean"]]),
    calling(["Fate Cutter","Kéo Cắt Duyên"], "third", "slash", "needle", [["strong","strip","silence"],["weak","rewind"]]),
  ],
  paws:[
    calling(["The Pickpocket’s Watch","Đồng Hồ Móc Túi"], "attack", "orbit", "hourglass", [["fast","siphon"],["self","retreat"]]),
    calling(["Skeleton Keys","Chìa Vạn Năng"], "skill", "storm", "needle", [["team","clean"],["far","strip"]]),
  ],
  bloom:[
    calling(["Garden of Second Chances","Vườn Mầm Hồi Sinh"], "skill", "orbit", "flower", [["weak","soothe","rewind","ward"],["self","focus"]]),
    calling(["Sunseed Battery","Pháo Hạt Hướng Dương"], "third", "flare", "leaf", [["marked","burn"],["enemies","mark"]]),
  ],
  shard:[
    calling(["Prism Splitter","Tán Sắc"], "skill", "flare", "crystal", [["line","dazzle"],["striker","haste"]]),
    calling(["Shattered Orbit","Quỹ Đạo Vỡ"], "second", "orbit", "crystal", [["adjacent","echo"],["self","retreat","ward"]]),
  ],
  quill:[
    calling(["Red Seal","Ấn Son"], "attack", "quake", "letter", [["rich","disrupt","mark"]]),
    calling(["Burn After Reading","Đọc Xong Xin Đốt"], "third", "storm", "flame", [["marked","burn"],["strong","silence"]]),
  ],
  page:[
    calling(["Flying Folio","Trang Sách Bay"], "skill", "wave", "rune", [["slowest","swap","boost"],["self","haste"]]),
    calling(["Chained Edition","Ấn Bản Xiềng Xích"], "second", "slash", "gear", [["fast","pull","root"],["near","delay"]]),
  ],
  orrin:[
    calling(["Star Surveyor","Người Đo Sao"], "second", "vortex", "star", [["far","mark"],["marked","slow"],["self","focus"]]),
    calling(["Comet Rider","Kỵ Sĩ Sao Chổi"], "ult", "slash", "flame", [["enemies","burn"],["self","encore","haste"]]),
  ],
  marrow:[
    calling(["Counsel for the Dead","Luật Sư Âm Phủ"], "skill", "storm", "rune", [["strong","weaken","silence"],["weak","clean","boost","ward"]]),
    calling(["Ribcage Sonata","Khúc Nhạc Xương Sườn"], "third", "vortex", "note", [["enemies","slow"],["team","focus"]]),
  ],
  fizz:[
    calling(["Unstable Mixture","Hỗn Hợp Bất Ổn"], "second", "quake", "bubble", [["near","launch"],["far","dazzle"]]),
    calling(["Bottle Pilot","Phi Công Chai Lọ"], "move", "storm", "bubble", [["self","focus","empower"],["near","push"]]),
  ],
  rune:[
    calling(["Mirror Broker","Người Buôn Gương"], "skill", "orbit", "suit", [["strong","copy","strip","weaken"],["self","focus","ward"]]),
    calling(["Shard Puppeteer","Rối Thủy Tinh"], "third", "slash", "crystal", [["enemies","scramble"],["fast","delay","mark"]]),
  ],
  scale:[
    calling(["Exact Measure","Đong Đếm Chuẩn Xác"], "second", "orbit", "bubble", [["rich","steal"],["poor","focus","haste"]]),
    calling(["Unlicensed Experiment","Thí Nghiệm Chui"], "skill", "quake", "claw", [["self","copy","haste","ward"],["near","launch"]]),
  ],
  mask:[
    calling(["Spice Physician","Thầy Thuốc Hương Liệu"], "second", "wave", "bubble", [["weak","clean","soothe"],["near","dazzle"]]),
    calling(["Raven Host","Bầy Quạ Đen"], "skill", "storm", "claw", [["far","silence"],["marked","echo"],["self","leap"]]),
  ],
  cog:[
    calling(["Clockwinder","Thợ Lên Dây Cót"], "third", "vortex", "gear", [["team","rewind","boost"],["self","focus"]]),
    calling(["Pocket Factory","Nhà Máy Bỏ Túi"], "attack", "storm", "gear", [["far","echo"],["poor","focus"]]),
  ],
  sand:[
    calling(["Hour Reclaimer","Người Tua Ngược"], "second", "vortex", "hourglass", [["others","rewind","boost"],["self","rewind"]]),
    calling(["Relay of Dunes","Tiếp Sức Cồn Cát"], "skill", "wave", "hourglass", [["slowest","relay"],["self","focus"]]),
  ],
  briar:[
    calling(["Rose Covenant","Giao Ước Hoa Hồng"], "skill", "wave", "flower", [["adjacent","root"],["others","soothe"]]),
    calling(["Thorn Lasso","Thòng Lọng Gai"], "attack", "slash", "leaf", [["fast","pull"],["near","weaken"]]),
  ],
  burrow:[
    calling(["Underpass","Đường Hầm Tắt"], "second", "vortex", "claw", [["self","leap"],["far","mark"],["others","haste"]]),
    calling(["Powder Keg","Thùng Thuốc Nổ"], "third", "quake", "stone", [["adjacent","burn","launch"],["self","ward"]]),
  ],
  cap:[
    calling(["Spore Piper","Sáo Bào Tử"], "third", "wave", "heart", [["fast","slow"],["weak","soothe"]]),
    calling(["Fairy Ring","Vòng Nấm Tiên"], "skill", "orbit", "leaf", [["self","ward"],["others","echoBuff","focus"]]),
  ],
  honey:[
    calling(["Keeper of the Comb","Người Giữ Tổ"], "third", "orbit", "hive", [["team","soothe","focus"]]),
    calling(["Swarm Regent","Chúa Đàn Ong"], "skill", "storm", "hive", [["frail","lure","mark"],["marked","echo"]]),
  ],
  hop:[
    calling(["Lily Pad Acrobat","Xiếc Lá Sen"], "second", "quake", "leaf", [["self","leap","ward","boost"],["near","root","weaken"]]),
    calling(["Royal Procession","Kiệu Nhà Vua"], "skill", "wave", "shield", [["others","relaySmall"],["self","taunt","ward"]]),
  ],
  wing:[
    calling(["Sky Scout","Trinh Sát Trên Không"], "open", "storm", "compass", [["enemies","mark"],["team","sight"]]),
    calling(["Talon Dive","Bổ Nhào Vuốt Sắt"], "second", "slash", "feather", [["self","leap"],["far","echo","delay"]]),
  ],
  snow:[
    calling(["Rime Skater","Trượt Băng Giá"], "move", "wave", "snow", [["line","slow"],["self","focus"],["team","haste"]]),
    calling(["Heart of Ice","Lõi Băng"], "third", "orbit", "snow", [["fast","stun"],["self","ward"]]),
  ],
  jack:[
    calling(["Crow Parliament","Nghị Viện Quạ"], "second", "vortex", "leaf", [["far","lure","dazzle"],["others","focus"]]),
    calling(["Headless Harvest","Mùa Gặt Không Đầu"], "skill", "flare", "stone", [["adjacent","burn"],["self","retreat","haste"]]),
  ],
  zen:[
    calling(["Temple Resonance","Chuông Chùa Vọng"], "third", "quake", "note", [["team","clean"],["fast","disrupt"]]),
    calling(["Bamboo Balance","Thế Trúc"], "attack", "slash", "flower", [["near","launch"],["self","soothe"]]),
  ],
  cliff:[
    calling(["Belay Master","Bậc Thầy Dây Leo"], "second", "slash", "stone", [["weak","swap","boost"],["far","pull"]]),
    calling(["First Ascent","Chinh Phục Đỉnh Cao"], "open", "flare", "letter", [["team","focus"],["front","haste"]]),
  ],
  roar:[
    calling(["Call of the Pride","Tiếng Gọi Bầy Sư Tử"], "skill", "wave", "claw", [["line","push"],["others","empower"]]),
    calling(["Crown Bearer","Người Truyền Ngôi"], "second", "orbit", "star", [["poor","empower","boost"],["self","taunt"]]),
  ],
  dawn:[
    calling(["Sunrise Rite","Lễ Bình Minh"], "open", "flare", "shield", [["team","sight","ward"],["front","focus"]]),
    calling(["Twin Eclipse","Nhật Thực Kép"], "third", "orbit", "blade", [["rich","silence","steal"],["poor","focus","empower"]]),
  ],
  grin:[
    calling(["Three Faces","Ba Gương Mặt"], "third", "vortex", "suit", [["strong","copy"],["others","echoBuff","focus"],["fast","strip","weaken"]]),
    calling(["Punchline","Cú Chốt Hạ"], "skill", "quake", "suit", [["near","launch","dazzle"],["self","leap"]]),
  ],
  fang:[
    calling(["Scent Trail","Lần Theo Dấu"], "attack", "orbit", "claw", [["frail","lure","slow"],["self","boost"]]),
    calling(["Moon Pack","Bầy Sói Trăng"], "third", "storm", "shield", [["others","haste"],["frail","echo","mark"]]),
  ],
  bench:[
    calling(["Contempt of Court","Tội Khinh Tòa"], "second", "quake", "rune", [["fast","silence","delay"]]),
    calling(["Royal Pardon","Lệnh Ân Xá"], "skill", "flare", "rune", [["team","clean"],["weak","relay"]]),
  ],
  brass:[
    calling(["The Long Call","Hồi Kèn Dài"], "second", "flare", "note", [["others","focus"],["fast","push","weaken","delay"]]),
    calling(["Marching Band","Đội Trống Diễu Hành"], "third", "quake", "shield", [["team","boost","haste"]]),
  ],
  lily:[
    calling(["Flowers for the Living","Hoa Cho Người Sống"], "attack", "storm", "flower", [["weak","heal"],["self","focus"]]),
    calling(["The Last Bell","Hồi Chuông Cuối"], "third", "vortex", "flower", [["frail","silence","burn"],["rich","disrupt"]]),
  ],
  wisp:[
    calling(["Lantern Haunt","Ma Đèn"], "skill", "flare", "bubble", [["near","dazzle","weaken"],["self","ward"]]),
    calling(["Will-o’-the-Wisps","Đốm Ma Trơi"], "second", "storm", "snow", [["enemies","scramble"],["self","haste"]]),
  ],
  lance:[
    calling(["Carousel Knight","Hiệp Sĩ Vòng Quay"], "skill", "orbit", "needle", [["slowest","swap"],["others","haste","boost"]]),
    calling(["Vaulting Champion","Vô Địch Nhảy Sào"], "move", "slash", "compass", [["self","leap"],["far","mark","echo"]]),
  ],
  chord:[
    calling(["Infernal Organist","Đại Phong Cầm Địa Ngục"], "third", "wave", "flame", [["enemies","weaken"],["marked","silence"],["others","focus"]]),
    calling(["Feedback Loop","Vòng Lặp Hú Âm"], "ult", "storm", "note", [["self","encore","empower"],["others","focus"]]),
  ],
};
export const branchesOf=(key)=>HERO_BRANCHES[key];
export const branchOf=(key,cls,index)=>index===0||index===1 ? branchesOf(key)?.[index]??null : null;
export const ADVANCE_LEVEL=10;
