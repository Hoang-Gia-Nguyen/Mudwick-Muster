// Vietnamese for fixed English strings in the rules content, keyed by the original text, and for the battle log.
import { BESTIARY, BOSS_MOVES } from "../bestiary.js";
import { RELICS } from "../relics.js";
import { TITLES } from "./names.js";
import { HERO_BRANCHES } from "../advance.js";
const CALLINGS=Object.fromEntries(Object.values(HERO_BRANCHES).flat().map(b=>b.name));
export const WORDS={
  ...TITLES,...Object.fromEntries(Object.values(RELICS).flatMap(r=>[[r.name,r.vi[0]],[r.text,r.vi[1]]])),
  // foes
  ...Object.fromEntries(Object.values(BOSS_MOVES).map(([en,vi])=>[en,vi])),
  ...Object.fromEntries(BESTIARY.map(([,en,vi])=>[en,vi])),
  "Dock Brawler":"Võ Sĩ Bến Tàu","Goblin Intern":"Yêu Tinh Thực Tập","Customs Clerk":"Nhân Viên Hải Quan","Frog Netter":"Ếch Quăng Lưới","Marsh Brute":"Lợn Lòi Đầm Lầy","Bog Muddler":"Cóc Pháp Sư","Mimic Cousin":"Em Họ Rương Quái","Greased Piglet":"Heo Con Bôi Mỡ","Toll Troll":"Troll Thu Phí","Guild Inspector":"Thanh Tra Hội",
  "Cardigan Bat":"Dơi Áo Len","Ghost Clerk":"Thư Ký Ma","Union Skeleton":"Bộ Xương Công Đoàn","Drowned Netter":"Ếch Chết Đuối","Garden Gargoyle":"Lợn Đá Canh Vườn","The Late Librarian":"Thủ Thư Quá Cố",
  "Living Typo":"Lỗi Chính Tả Sống","Special Edition":"Số Đặc Biệt","Red Pen":"Bút Đỏ","Proof Knight":"Hiệp Sĩ In Thử","Gossip Columnist":"Cây Bút Lá Cải","The Final Draft":"Bản Thảo Cuối Cùng",
  Misprint:"In Sai","Read All About It":"Tin Nóng Đây","Strike Out":"Gạch Bỏ","Bold Type":"Chữ In Đậm","I Heard That":"Nghe Nói Là","Correction":"Đính Chính",Deadline:"Giờ Chốt Bài",
  "Hits everyone within 4 and [[Mark]]s them.":"Đánh mọi người trong 4 ô và gây [[Mark]] cho họ.",
  // foe moves
  "Haymaker":"Đấm Vòng Cầu","Pebble":"Ném Sỏi","Form 27-B":"Mẫu Đơn 27-B","Net Throw":"Quăng Lưới","Gore":"Húc","Splash":"Tạt Bùn","Chomp":"Ngoạm","Squeal":"Eng Éc","Toll Smash":"Nện Thu Phí","Citation":"Biên Bản Phạt","Toll Hike":"Tăng Phí",
  "Tutting Bite":"Cắn Tặc Lưỡi","Flying Memo":"Công Văn Bay","List of Demands":"Bản Yêu Sách","Wet Floor":"Sàn Ướt","Bad Back":"Đau Lưng","Sharp Shush":"Suỵt!","Long Overdue":"Quá Hạn Trả",
  "Smashes the row ahead and [[Weaken]]s it.":"Nện cả hàng trước mặt và gây [[Weaken]].","Fines everyone within 4 and [[Silence]]s them.":"Phạt mọi người trong 4 ô và gây [[Silence]].",
  // places and formations
  "Dockside Brawl":"Ẩu Đả Bến Tàu","Frog Patrol":"Đội Tuần Tra Ếch","Frog Captors.":"Bọn ếch bắt cóc.",
  "Sneak attack: your party starts with a head start.":"Phe mình đánh lén nên được ra tay sớm.","Ambush! The enemy starts with a head start.":"Phe mình bị phục kích nên địch được ra tay sớm.","A normal start.":"",
  // relics and items
  "Permit A (damp)":"Giấy phép A (hơi ẩm)","Permit A":"Giấy phép A",
  // rewards
  "+15 XP":"+15 XP","+10 XP":"+10 XP","+25 ultimate gauge next battle":"Trận tới cả đội có sẵn 25 điểm tuyệt chiêu","+25 starting charge next battle":"Trận tới được ra tay sớm hơn","+20 XP":"+20 XP",
  // Customs House
  "Customs House":"Sở Hải Quan","The clerk hands you a form. “Fill this in for Permit A. Yes, the first box asks for your Permit A number.”":"Viên chức đưa bạn tờ đơn. “Điền vào đây để xin giấy phép A. Vâng, ô đầu tiên hỏi số giấy phép A của bạn.”",
  "The guard nods off. The ledger snores. The stamp you need is right there on the desk.":"Lính gác ngủ gật. Cả cuốn sổ cái cũng ngáy khò khò. Con dấu bạn cần nằm ngay trên bàn.",
  "Fill the forms out honestly":"Thật thà điền đơn","Forty minutes later you hold a Permit. It is slightly damp.":"Bốn mươi phút sau bạn cầm được giấy phép. Nó hơi ẩm.","Sneak the stamp":"Lén đóng dấu","Permit stamped. Nobody was awake enough to mind.":"Bạn đã đóng được dấu. Chẳng ai đủ tỉnh táo để phàn nàn.","The guard catches you and writes a fine. By habit he stamps your permit too.":"Lính gác bắt quả tang rồi viết giấy phạt. Theo thói quen, anh ta đóng dấu luôn vào giấy phép của bạn.",
  "Break the desk":"Đập vỡ bàn","The desk splits in two. A signed permit slips out of the drawer.":"Bàn vỡ làm đôi. Một giấy phép có sẵn chữ ký rơi ra từ ngăn kéo.","Lift the keys":"Móc chùm chìa khóa","The keys open a drawer. Inside are a permit and a warning about frog traps in the marsh.":"Chìa khóa mở được ngăn kéo. Bên trong có giấy phép và lời cảnh báo về bẫy của bọn ếch trong đầm.",
  // fight style notes
  "Stands in front and fights any foe within reach.":"Đứng ở tuyến đầu và đánh bất cứ địch nào trong tầm.","[[Kite]]s from the back column.":"[[Kite]] từ cột sau.","Stays at the back and [[Kite]]s.":"Đứng ở phía sau và luôn [[Kite]].","Steps up to the middle of the field to fight.":"Tiến lên giữa sân để đánh.","Sings from the back and moves closer when nobody is in range.":"Đứng phía sau hát, và tiến lại gần khi chưa ai ở trong tầm.","Steps up to be rude to foes from a distance.":"Tiến lên để buông lời khiếm nhã với địch từ xa.","Stands still while a foe is in range, and moves when he can use Mimic.":"Đứng yên khi có địch trong tầm, chỉ di chuyển để dùng chiêu Nhại.","Goes around and [[Flank]]s to hit from behind.":"Đi vòng để [[Flank]] từ sau lưng.","[[Rush]]es the nearest foe.":"[[Rush]] kẻ địch gần nhất.","[[Kite]]s from as far away as possible.":"Luôn [[Kite]] ở mức xa nhất có thể.","Steps up closer to fight.":"Tiến lại gần hơn để đánh.","Walks forward.":"Đi thẳng tới.","Keep out of reach.":"Luôn đứng ngoài tầm với của địch.","Keeps out of the foes’ reach.":"Luôn đứng ngoài tầm với của địch.","Engage the closest enemy.":"Giao chiến kẻ gần nhất.","Close into range and finish wounded targets.":"Vào tầm và kết liễu kẻ bị thương.","Rush wounded enemies first.":"Lao vào kẻ bị thương trước.",
  // targeting
  nearest:"gần nhất",sameRow:"cùng hàng",frontMost:"trước nhất",backMost:"sau nhất",lowestHp:"ít máu nhất",lowestHpPct:"tỉ lệ máu thấp nhất",marked:"bị đánh dấu",unmarked:"chưa bị đánh dấu",highestPower:"mạnh nhất",acting:"sắp ra đòn",lastAttacker:"kẻ vừa đánh mình",isolated:"đứng một mình",healthiest:"còn nhiều máu nhất",richest:"nhiều điểm tuyệt chiêu nhất",afflicted:"dính nhiều hiệu ứng xấu nhất",clustered:"đứng tụm với đồng bọn",byFront:"gần người đứng trước nhất",
  "most HP":"còn nhiều máu nhất","fullest gauge":"nhiều điểm tuyệt chiêu nhất","most harmful effects":"dính nhiều hiệu ứng xấu nhất","in a group":"đứng tụm với đồng bọn","nearest your front-most hero":"gần người đứng trước nhất",
  "Walks up until a foe is in range, then stands and fights.":"Tiến lên tới khi địch vào tầm rồi đứng lại đánh.","Goes straight for its chosen target.":"Lao thẳng tới mục tiêu đã chọn.","Strikes, then steps back out of reach.":"Đánh xong lùi lại một bước cho khỏi bị đánh trả.","Looks for a tile behind its target.":"Tìm đường vòng ra sau lưng mục tiêu.",
  "same row":"cùng hàng","front-most":"trước nhất","back-most":"sau nhất","lowest HP":"ít máu nhất","lowest share of HP":"tỉ lệ máu thấp nhất","strongest":"mạnh nhất","acting soonest":"sắp ra đòn","last attacker":"kẻ vừa đánh mình",
  // keyword names and groups
  Aura:"Hào quang",Global:"Toàn sân",Hurry:"Giục giã",Guard:"Đỡ đòn",Pierce:"Đâm xuyên",Lob:"Bắn cầu vồng",Charge:"Phi thẳng",Frenzy:"Say máu",Spellcraft:"Giỏi phép",Backstab:"Đâm lén",Flustered:"Bối rối",Watch:"Buổi","Night sight":"Nhìn trong đêm",
  Status:"Trạng thái",Range:"Tầm đánh",Battle:"Trong trận",Class:"Riêng từng nghề",Term:"Luật chơi",
  // pops
  "Second wind!":"Gượng dậy!","Still standing!":"Chưa gục!","Sent back":"Hất trả","Not heard":"Không ai nghe","Legend":"Huyền thoại","Shield wall":"Tường khiên","Quick feet":"Nhanh chân",Payback:"Báo thù","Quick healers":"Mau lành",Prickly:"Gai góc","Well drilled":"Thuộc bài","Fast asleep":"Ngủ say","One big family":"Cả nhà kéo tới",Ambush:"Phục kích",Overgrown:"To quá cỡ","Side by side":"Kề vai","Passed on":"Tiếp sức",
  Mud:"Lún bùn",Souls:"Hồn tiếp sức","Deep mud":"Bùn lún","Sea wind":"Gió biển","Hungry souls":"Hồn đói","Open books":"Sách mở","One beat":"Chung một nhịp",
  Miss:"Trượt",Poison:"Độc",Doom:"Điềm gở",Veil:"Ẩn mình",Specialty:"Sở trường",Stronger:"Mạnh thêm",Faster:"Nhanh thêm","Back on their feet!":"Đứng dậy rồi!","It came true!":"Điềm gở ứng nghiệm!",Immune:"Miễn nhiễm","Warded!":"Khiên đỡ!",Pushed:"Bị đẩy",Stunned:"Choáng",Stun:"Choáng",Slow:"Chậm",Silence:"Câm lặng",Root:"Trói",Taunt:"Khiêu khích",Dazzle:"Chói mắt",Mark:"Đánh dấu",Weaken:"Suy yếu",Haste:"Tăng tốc",Ward:"Khiên",Empower:"Cường hóa",Soothe:"Xoa dịu",Tenacity:"Kiên cường",
  Touch:"Kề bên",Pole:"Đâm thẳng",Line:"Bắn thẳng",Arc:"Vòng cung",Burst:"Nổ",Sweep:"Quét",Kite:"Giữ khoảng cách",Rush:"Lao vào",Flank:"Đánh úp",Cooldown:"Hồi chiêu",Gauge:"Thanh tuyệt chiêu",Ultimate:"Tuyệt chiêu",Scuffle:"Xô xát",Exposed:"Hở sườn",Standoff:"Hòa",Fallen:"Gục",
  Move:"Di chuyển",Wait:"Chờ"
};
const S={Stunned:"[[Stun]]",Slowed:"[[Slow]]",Silenced:"[[Silence]]",Rooted:"[[Root]]",Taunting:"[[Taunt]]",Dazzled:"[[Dazzle]]",Marked:"[[Mark]]",Weakened:"[[Weaken]]",Hasted:"[[Haste]]",Warded:"[[Ward]]",Empowered:"[[Empower]]",Soothed:"[[Soothe]]",Poisoned:"[[Poison]]",Doomed:"[[Doom]]",Veiled:"[[Veil]]"};
const st=x=>S[x]??x, w=x=>WORDS[x]??x;
const LOG=[
  [/^(.+) gets a second wind\.$/,a=>`${a} gượng dậy nhờ có đồng đội bên cạnh.`],
  [/^(.+) covers (.+) and draws the attacks\.$/,(a,b)=>`${a} che cho ${b} và hút đòn về mình.`],
  [/^(.+) covers (.+)\.$/,(a,b)=>`${a} che cho ${b}.`],
  [/^(.+) wants payback for (.+)\.$/,(a,b)=>`${a} quyết trả đũa cho ${b}.`],
  [/^(.+) and (.+) start side by side\.$/,(a,b)=>`${a} và ${b} kề vai vào trận.`],
  [/^(.+) passes the energy on to (.+)\.$/,(a,b)=>`${a} tiếp sức cho ${b}.`],
  [/^(.+) refuses to fall\.$/,a=>`${a} nhất quyết không gục.`],
  [/^(.+) is (\w+) \((\d+) actions left\)\.$/,(a,b,n)=>`${a} ${/Hasted|Warded|Empowered|Soothed|Veiled/.test(b)?"được":"bị"} ${st(b)} (còn ${n} lượt).`],
  [/^(.+) uses (.+) on (.+) \((.+)\)\.$/,(a,b,c,d)=>`${a} dùng ${w(b)} lên ${c} (${w(d)}).`],
  [/^(.+)'s Ward absorbs the hit\.$/,a=>`Khiên của ${a} chặn đòn.`],
  [/^(.+) (?:is Flustered|dies|is Fallen|is Humiliated) and leaves the field\.$/,a=>`${a} gục và rời sân.`],
  [/^(.+)'s (.+) misses (.+) \((\d+)% to hit\)\.$/,(a,b,c,d)=>`${w(b)} của ${a} trượt ${c} (tỉ lệ trúng ${d}%).`],
  [/^(.+) misses (.+) \((\d+)%\)\.$/,(a,b,c)=>`${a} đánh trượt ${b} (${c}%).`],
  [/^(.+) moves to column (\d), row (\d)\.$/,(a,b,c)=>`${a} chuyển tới cột ${b}, hàng ${c}.`],
  [/^(.+) Scuffles with (.+)\.$/,(a,b)=>`${a} xô xát với ${b}.`],
  [/^(.+) waits \((Rooted|path blocked)\)\.$/,(a,b)=>`${a} đứng chờ (${b==="Rooted"?"bị trói":"bị chặn đường"}).`],
  [/^(.+) is Stunned and loses the action\.$/,a=>`${a} bị choáng, mất lượt.`],
  [/^(.+) backs off to keep range\.$/,a=>`${a} lùi lại giữ khoảng cách.`],
  [/^Hurry! Everyone steps up and gains Haste\.$/,()=>"Nhanh lên! Mọi người tiến lên và được [[Haste]]."],
  [/^(.+) raises Shield Up over everyone near him\.$/,a=>`${a} giơ khiên che cả nhóm.`],
  [/^(.+) casts Duck Charm on (.+) \(Arc, (\d) away\)\.$/,(a,b)=>`${a} niệm Bùa Hóa Vịt lên ${b}.`],
  [/^The spell misses \(night\)\.$/,()=>"Câu thần chú trượt trong đêm."],
  [/^(.+) bursts Duck Charm around (.+)\.$/,(a,b)=>`${a} tung Bùa Hóa Vịt quanh ${b}.`],
  [/^(.+) sings Rousing Chorus\. Allies gain Haste\.$/,a=>`${a} hát Đồng Ca Cổ Vũ. Cả đội được [[Haste]].`],
  [/^(.+) heckles (.+)\.$/,(a,b)=>`${a} chế giễu ${b}.`],
  [/^(.+) plays dead \(Ward\) and snaps at (.+)\.$/,(a,b)=>`${a} giả chết ([[Ward]]) rồi đớp ${b}.`],
  [/^(.+) impersonates (.+)'s (.+)\.$/,(a,b,c)=>`${a} bắt chước ${w(c)} của ${b}.`],
  [/^(.+) Claims (.+)'s tile\.$/,(a,b)=>`${a} đòi lại ô của ${b}.`],
  [/^(.+) Claims the column ahead\.$/,a=>`${a} đòi lại cả cột trước mặt.`],
  [/^(.+) throws a Frog Net at (.+)\.$/,(a,b)=>`${a} quăng lưới ếch vào ${b}.`],
  [/^(.+) braces\.$/,a=>`${a} thủ thế.`],
  [/^(.+): "PLEASE DON'T\."$/,a=>`${a}: "XIN ĐỪNG MÀ!"`],
  [/^(.+) casts Grand Typo: (.+) and (.+) trade places\.$/,(a,b,c)=>`${a} niệm Lỗi Chính Tả Vĩ Đại: ${b} và ${c} đổi chỗ.`],
  [/^(.+) performs Epic Ballad for the whole party\.$/,a=>`${a} trình diễn Bản Hùng Ca cho cả đội.`],
  [/^(.+) does a very convincing impression of everyone\.$/,a=>`${a} bắt chước tất cả mọi người, giống đến đáng ngờ.`],
  [/^(.+) has a Dragon Moment!$/,a=>`${a} hóa rồng trong giây lát!`],
  [/^(.+) unleashes Pebble Storm\.$/,a=>`${a} trút cơn bão sỏi.`],
  [/^(.+) turns the tables: (.+)\.$/,(a,b)=>`${a} trở mặt: ${b}.`],
  [/^(.+) unleashes (.+)\.$/,(a,b)=>`${a} tung ${b}.`],
  [/^(.+) uses ([^(]+)\.$/,(a,b)=>`${a} dùng ${b}.`],
  [/^(.+) is a legend and is not done yet\.$/,a=>`${a} là huyền thoại, chưa chịu dừng.`],
  [/^(.+) answers a calling: (.+)\.$/,(a,b)=>`${a} phát huy nhánh ${CALLINGS[b]??b}.`],
  [/^(.+) panics loudly\.$/,a=>`${a} hoảng loạn rất to.`],
  [/^(.+) raises the toll!$/,a=>`${a} tăng phí qua cầu!`],
  [/^(.+) calls the DEADLINE\.$/,a=>`${a} hô tới GIỜ CHỐT BÀI.`],
  [/^(.+) stamps everyone OVERDUE\.$/,a=>`${a} đóng dấu QUÁ HẠN lên mọi người.`],
  [/^The foes are Flustered\. Victory!$/,()=>"Địch bối rối bỏ chạy hết. Phe mình thắng rồi!"],
  [/^Nobody hears (.+)'s (.+)\.$/,(a,b)=>`Không ai nghe thấy ${b} của ${a}.`],
  [/^Specialty · (.+)\.$/,a=>`${a} phát huy sở trường.`],
  [/^(.+) gets up again\.$/,a=>`${a} lại đứng dậy.`],
  [/^The omen catches up with (.+)\.$/,a=>`Điềm gở ứng nghiệm với ${a}.`],
  [/^Law of the area · (.+)\.$/,a=>`Luật của khu vực · ${WORDS[a]??a}.`],
  [/^The souls give (.+) new strength\.$/,a=>`Hồn ma tiếp thêm sức cho ${a}.`],
  [/^Trait · (.+)\.$/,a=>`Đặc tính của địch · ${WORDS[a]??a}.`],
  [/^Relic · (.+)\.$/,a=>`Cổ vật · ${WORDS[a]??a}.`],
  [/^The party falls\.$/,()=>"Cả đội gục ngã."],
  [/^Time runs out.*$/,()=>"Hết giờ. Hai bên bất phân thắng bại."]
];
export function translateLog(line) {
  for(const [re,fn] of LOG) { const m=line.match(re); if(m) return fn(...m.slice(1)); }
  return line;
}
