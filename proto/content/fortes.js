// One specialty for every hero: the thing only they do, and the reason to bring them. It works by itself during a battle.
//   on     what sets it off (see `stir` in sim.js). need: how many times that has to happen first. cd: own turns it rests afterwards.
//   times  uses per battle. when(u,e): a further condition, where e.foe and e.pal are the units involved.
//   rules  the same language as content/arts.js, plus the targets foe, pal, herd, bare and fallen. A list means one of them at random.
// Heroes without `on` have a lasting rule instead, read directly by sim.js: cover, evade, reflect, calm, front, nine, deal.
// tag is the niche in a few words, [English, Vietnamese]. Texts are written by hand: change them together with the numbers.
import { parse } from "./arts.js";

export const FORTES={};
const has=(u,k)=>!!u?.st[k];
function forte(id,name,tag,text,spec,...rules) {
  FORTES[id]={id,name,tag,text,cd:0,fx:"sparkle",...spec,...(spec.start && {start:parse(spec.start)}),rules:rules.map(parse)};
}

// ---------- Founders ----------
forte("reginald",["I’ve Got This","Để Ta Lo"],["Takes hits for friends","Đỡ đòn thay đồng đội"],
  ["When a friend is about to be hit, he jumps in the way and takes half the damage himself. Then he needs 1 turn to catch his breath.","Khi một đồng đội sắp trúng đòn, ông nhảy ra đỡ thay và chỉ chịu một nửa sát thương. Sau đó ông cần 1 lượt để lấy lại hơi."],{cover:.5,cd:1});
forte("griselda",["Quack","Cạp Cạp"],["Turns foes into ducks","Biến địch thành vịt"],
  ["When her basic attack lands on a foe who is already [[Mark]]ed, that foe turns into a duck and is [[Stun]]ned. She needs 2 turns before the next duck.","Khi đòn đánh thường trúng một kẻ đang bị [[Mark]] từ trước, kẻ đó hóa thành vịt và bị [[Stun]]. Bà cần 2 lượt trước khi biến ra con vịt tiếp theo."],
  {on:"attack",cd:2,when:(u,e)=>e.sore?.includes("mark") && !has(e.foe,"stun"),fx:"duck"},"foe hit60 stun");
forte("bardolph",["Standing Ovation","Vỗ Tay Nồng Nhiệt"],["Follows up every ultimate","Tiếp sức sau mỗi tuyệt chiêu"],
  ["Whenever another hero uses an ultimate, he starts the applause. The whole party gains 35 action points and [[Empower]].","Mỗi khi một tướng khác tung tuyệt chiêu, ông dẫn đầu tràng vỗ tay. Cả đội được 35 điểm hành động và được [[Empower]]."],{on:"palUlt"},"team boost empower");
forte("chester",["Do Not Open","Cấm Mở Nắp"],["Bites whoever touches it","Ai chạm vào là bị cắn"],
  ["When a foe on the next tile hits it, the lid snaps shut on them. The foe takes a hit at 130% power, and Chester takes away all of its good effects.","Khi kẻ địch đứng sát bên đánh trúng, nắp rương sập xuống. Kẻ đó trúng đòn bằng 130% sức mạnh và bị Chester lấy hết hiệu ứng tốt."],{on:"close",fx:"crumbs"},"foe rob hit130");
forte("hilda",["Spreading Fire","Cháy Lan"],["Burns down whole groups","Đốt sạch cả đám đông"],
  ["When she defeats a foe, the fire leaps to all the others. Each of them takes a hit at 100% power.","Khi bà hạ gục một kẻ địch, lửa bén sang tất cả những kẻ còn lại. Mỗi kẻ trúng đòn bằng 100% sức mạnh."],{on:"kill",fx:"inferno"},"enemies hit100");
forte("wick",["The Big Rock","Hòn Đá To"],["Every third shot stuns","Cứ ba phát thì choáng"],
  ["He saves the biggest rock for every third basic attack. It hits the same foe again at 100% power and [[Stun]]s it.","Cứ đến đòn đánh thường thứ ba, cậu lấy ra hòn đá to nhất. Hòn đá đánh thêm kẻ đó bằng 100% sức mạnh và gây [[Stun]]."],{on:"attack",need:3,fx:"bash"},"foe hit100 stun");

// ---------- Harbour Crew ----------
forte("nell",["Man Overboard","Có Người Rơi Xuống Nước"],["Saves whoever is in trouble","Cứu người đang nguy"],
  ["The first time a friend drops below half HP, she hauls them out of trouble. That friend heals 20% of max HP and gains [[Ward]], and the foes have to attack her instead.","Khi một đồng đội lần đầu tụt xuống dưới nửa máu, bà kéo người đó ra khỏi nguy hiểm. Người đó hồi 20% máu và được [[Ward]], còn kẻ địch phải quay sang đánh bà."],{on:"palLow",fx:"shield"},"pal cure20 ward; self taunt");
forte("red",["Dead Weight","Mỏ Neo Đè"],["Crushes slowed foes","Nghiền kẻ chậm chân"],
  ["When he hits a foe who was already [[Slow]]ed or [[Root]]ed, the anchor drops on them again for 150% power.","Khi anh đánh trúng một kẻ đang bị [[Slow]] hoặc [[Root]] từ trước, mỏ neo rơi xuống kẻ đó thêm lần nữa bằng 150% sức mạnh."],{on:"attack",when:(u,e)=>e.sore?.some(k=>k==="slow"||k==="root"),fx:"bash"},"foe hit150");
forte("tom",["Fish On!","Cá Cắn Câu"],["Reels in the back row","Câu địch phía sau lại gần"],
  ["Every 2 turns he casts his line at the farthest foe. That foe is dragged next to him and becomes [[Mark]]ed.","Cứ sau 2 lượt, anh quăng câu về phía kẻ địch đứng xa nhất. Kẻ đó bị kéo tới sát bên anh và bị [[Mark]]."],{on:"turn",need:2,fx:"jab",when:(u,e,far)=>far>1},"far hook mark");
forte("finn",["The Tide Comes In","Nước Lên"],["Heals the whole party","Hồi máu cho cả đội"],
  ["Every wound feeds the tide. After the party has been hit 6 times, the wave comes in and heals everyone for 12% of max HP.","Mỗi vết thương làm nước dâng thêm một chút. Khi phe mình đã trúng đòn 6 lần, con sóng ập tới và hồi 12% máu cho cả đội."],{on:"hurt",need:6},"team cure12");
forte("brine",["There She Blows","Mục Tiêu Đằng Kia"],["Shoots at Marked foes","Bắn bồi kẻ bị đánh dấu"],
  ["Whenever a friend’s basic attack hits a [[Mark]]ed foe, she fires at the same foe for 70% power.","Mỗi khi đòn đánh thường của đồng đội trúng kẻ đang bị [[Mark]], cô bắn bồi kẻ đó bằng 70% sức mạnh."],{on:"palAttack",when:(u,e)=>has(e.foe,"mark"),fx:"cards"},"foe hit70");
forte("lumen",["Lost in the Fog","Lạc Trong Sương"],["Makes foes miss","Làm địch đánh trượt"],
  ["Every foe starts the battle [[Dazzle]]d. When a foe misses, it stumbles, loses 35 action points and takes a hit at 70% power.","Mọi kẻ địch vào trận khi đang bị [[Dazzle]]. Kẻ nào đánh trượt sẽ vấp ngã, mất 35 điểm hành động và trúng đòn bằng 70% sức mạnh."],{on:"foeMiss",start:"enemies dazzle"},"foe hit70 delay");
forte("pouch",["Special Delivery","Giao Tận Tay"],["Gives turns away","Nhường lượt cho đồng đội"],
  ["Every basic attack ends with a delivery. The friend who would wait longest for a turn gains 35 action points.","Sau mỗi đòn đánh thường, cậu ghé qua giao hàng. Đồng đội còn phải chờ lượt lâu nhất được 35 điểm hành động."],{on:"attack",fx:"cards"},"slowest boost");
forte("pincers",["Hard Shell","Mai Cứng"],["A wall from the front","Bức tường phía trước"],
  ["Hits from the front only do half damage to him. Foes have to get behind him to hurt him properly.","Đòn đánh từ phía trước chỉ gây một nửa sát thương cho ông. Kẻ địch phải vòng ra sau lưng mới đánh đau được."],{front:.5});
forte("viola",["No Receipt","Không Hóa Đơn"],["Silences spellcasters","Khóa miệng kẻ ra chiêu"],
  ["When a foe uses a skill, she shoots it for 80% power and [[Silence]]s it. She needs 1 turn to reload.","Khi một kẻ địch dùng kỹ năng, cô bắn kẻ đó bằng 80% sức mạnh và gây [[Silence]]. Sau đó cô cần 1 lượt để nạp đạn."],{on:"foeSkill",cd:1,fx:"cards"},"foe hit80 silence");
forte("fen",["Part of the Marsh","Hòa Vào Đầm Lầy"],["Strikes from hiding","Ẩn mình rồi ra đòn"],
  ["He starts the battle in [[Veil]] and slips back into it whenever he defeats a foe.","Anh vào trận trong trạng thái [[Veil]]. Mỗi khi hạ gục một kẻ địch, anh lại ẩn mình lần nữa."],{on:"kill",start:"self veil",fx:"slash"},"self veil");

// ---------- Market Guild ----------
forte("flour",["Second Helping","Ăn Thêm Đi Con"],["Feeds whoever stands beside her","Chăm người đứng cạnh"],
  ["After each of her turns, the friends on the tiles next to her heal 10% of max HP.","Sau mỗi lượt của bà, những đồng đội đứng ở ô sát bên được hồi 10% máu."],{on:"turn",fx:"crumbs",when:(u,e,far,by)=>by>0},"beside mend");
forte("skillet",["Boiling Over","Sôi Trào"],["Hits back at everyone around","Bị đánh nhiều thì nổi nóng"],
  ["After she has been hit twice, the pan boils over. Every foe on the next tiles takes a hit at 150% power and is pushed back.","Khi cô đã trúng đòn 2 lần, chảo sôi trào. Mọi kẻ địch đứng sát bên trúng đòn bằng 150% sức mạnh và bị đẩy lùi."],{on:"hit",need:2,fx:"inferno",near:true},"adjacent hit150 push");
forte("rind",["Bigger Slice","Miếng To Hơn"],["Grows with every defeat","Càng hạ địch càng mạnh"],
  ["Each time a foe is defeated, he helps himself to their share. He heals 20% of max HP and his power grows by 30% until the battle ends.","Mỗi khi một kẻ địch bị hạ gục, cậu xơi luôn phần của kẻ đó. Cậu hồi 20% máu và mạnh thêm 30% cho tới hết trận."],{on:"foeFalls",fx:"coins"},"self cure20 grow30");
forte("sugar",["Stuck Together","Dính Chùm"],["Holds whole groups in place","Trói cả cụm địch"],
  ["When a foe is [[Root]]ed, the toffee spreads. The foes beside it are [[Root]]ed too, and all of them take a hit at 80% power. She needs 2 turns to make more toffee.","Khi một kẻ địch bị [[Root]], kẹo dẻo lan ra xung quanh. Những kẻ đứng cạnh cũng bị [[Root]], và cả cụm trúng đòn bằng 80% sức mạnh. Cô cần 2 lượt để nấu mẻ kẹo mới."],{on:"foeCursed",cd:2,when:(u,e)=>e.name==="root",fx:"crumbs"},"herd root; foe hit80; herd hit80");
forte("toll",["Toll Booth","Trạm Thu Phí"],["Taxes every foe skill","Thu phí mỗi chiêu của địch"],
  ["Whenever a foe uses a skill, it has to pay the toll. It loses 30 ultimate gauge to him and takes damage equal to 7% of his max HP, and the party gains 25 ultimate gauge.","Mỗi khi một kẻ địch dùng kỹ năng, nó phải trả phí. Nó mất tối đa 30 điểm tuyệt chiêu cho ông và chịu sát thương bằng 7% máu tối đa của ông, còn cả đội được 25 điểm tuyệt chiêu."],{on:"foeSkill",fx:"coins"},"foe steal slam7; team focus");
forte("forge",["Shields into Spears","Rèn Khiên Thành Giáo"],["Turns shields into weapons","Biến khiên thành vũ khí"],
  ["He starts the battle by giving everyone [[Ward]]. When a [[Ward]] blocks a hit, its splinters strike the attacker for 100% power.","Đầu trận, ông tặng cả đội một lớp [[Ward]]. Khi [[Ward]] chặn được đòn, mảnh vỡ văng ngược lại kẻ tấn công bằng 100% sức mạnh."],{on:"blocked",start:"team ward",fx:"ember"},"foe hit100");
forte("hem",["Always Mending","Khâu Không Ngơi Tay"],["Keeps everyone shielded","May khiên cho cả đội"],
  ["Every 3 turns she sews a [[Ward]] for the most hurt hero who does not have one.","Cứ sau 3 lượt, bà may một lớp [[Ward]] cho tướng yếu máu nhất trong số những người chưa có khiên."],{on:"turn",need:3,fx:"shield"},"bare ward");
forte("paws",["Nine Lives","Còn Tám Mạng"],["Refuses to fall","Hạ mãi không gục"],
  ["Once per battle, a blow that should finish her leaves her with 20% HP instead, and she vanishes into [[Veil]].","Một lần mỗi trận, đòn đáng lẽ hạ gục cô chỉ khiến cô còn 20% máu, rồi cô biến mất trong trạng thái [[Veil]]."],{nine:.2,times:1});
forte("bloom",["Every Rose","Hoa Hồng Có Gai"],["Healing with thorns","Vườn hoa có gai"],
  ["She starts the battle by giving everyone [[Soothe]]. A foe who hits someone with [[Soothe]] is pricked and [[Poison]]ed. The thorns need 1 turn to grow back.","Đầu trận, cô tặng cả đội [[Soothe]]. Kẻ địch nào đánh người đang có [[Soothe]] sẽ bị gai đâm và bị [[Poison]]. Gai cần 1 lượt để mọc lại."],{on:"hurt",cd:1,start:"team soothe",when:(u,e)=>has(e.pal,"soothe"),fx:"sparkle"},"foe poison");
forte("shard",["Mirror Finish","Mặt Gương"],["Throws damage back","Dội sát thương về kẻ đánh"],
  ["Whoever hits him takes 60% of that damage right back.","Ai đánh trúng cậu sẽ chịu ngay 60% lượng sát thương vừa gây ra."],{reflect:.6});

// ---------- Royal Academy ----------
forte("quill",["Three Mistakes","Sai Ba Lỗi"],["Punishes foes with many ailments","Phạt kẻ mang nhiều hiệu ứng xấu"],
  ["When a foe carries 3 different harmful effects, he fails it on the spot. It takes a hit at 170% power and loses 35 action points. He needs 1 turn to mark the next paper.","Khi một kẻ địch mang đủ 3 hiệu ứng xấu khác nhau, ông đánh trượt nó ngay tại chỗ. Kẻ đó trúng đòn bằng 170% sức mạnh và mất 35 điểm hành động. Ông cần 1 lượt để chấm bài tiếp theo."],{on:"foeCursed",cd:1,when:(u,e)=>Object.keys(e.foe.st).filter(k=>["control","debuff"].includes(e.kindOf(k))).length>=3,fx:"ledger"},"foe hit170 delay");
forte("page",["Overdue","Quá Hạn Trả Sách"],["Pushes foe turns back","Đẩy lùi lượt của địch"],
  ["She counts every turn the foes take. After 4 of them, the foe who would act next loses 70 action points and takes a hit at 100% power.","Cô đếm từng lượt của phe địch. Cứ đủ 4 lượt, kẻ địch sắp hành động nhất bị mất 70 điểm hành động và trúng đòn bằng 100% sức mạnh."],{on:"foeAct",need:4,fx:"ledger"},"fast hit100 delay delay");
forte("orrin",["Right on Schedule","Rơi Đúng Lịch"],["Meteor on a timer","Hẹn giờ thiên thạch"],
  ["He has already worked out when the meteor falls. It lands after every third turn of his and hits every foe for 110% power.","Ông đã tính sẵn giờ thiên thạch rơi. Cứ sau lượt thứ ba của ông, thiên thạch rơi xuống mọi kẻ địch bằng 110% sức mạnh."],{on:"turn",need:3,fx:"inferno"},"enemies hit110");
forte("marrow",["Reading of the Will","Đọc Di Chúc"],["Shares out what the fallen leave","Chia gia tài của kẻ gục"],
  ["Whenever anyone falls, he reads the will. Every hero inherits 45 ultimate gauge and heals 12% of max HP.","Mỗi khi có ai gục xuống, ông đọc di chúc. Mỗi tướng được thừa kế 45 điểm tuyệt chiêu và hồi 12% máu."],{on:"anyFalls",fx:"ledger"},"team inspire cure12");
forte("fizz",["What’s in This One?","Chai Này Là Gì Ấy Nhỉ"],["Throws random potions","Ném thuốc hên xui"],
  ["Every 3 turns she throws a bottle without reading the label. It may heal the party, speed it up, blind the foes, slow them or blow up in their faces.","Cứ sau 3 lượt, cô ném một chai thuốc mà không đọc nhãn. Chai đó có thể hồi máu cho cả đội, giúp cả đội nhanh hơn, làm địch chói mắt, làm địch chậm lại hoặc nổ tung vào mặt chúng."],{on:"turn",need:3,fx:"coins"},"team mend","team haste","enemies dazzle","enemies slow","enemies hit70");
forte("rune",["Bad Omen","Điềm Gở"],["Curses that go off later","Lời nguyền hẹn giờ"],
  ["Every 3 turns she sees a [[Doom]] for the foe with the most HP. The first one comes true early in the battle.","Cứ sau 3 lượt, cô nhìn thấy [[Doom]] của kẻ địch còn nhiều máu nhất. Điềm đầu tiên xuất hiện ngay khi vào trận."],{on:"turn",need:3,start:"tough doom",fx:"hex"},"tough doom");
forte("scale",["For Science","Vì Khoa Học"],["Beats foes with huge HP","Khắc tinh của địch nhiều máu"],
  ["Every basic attack that lands also takes 10% of the target’s max HP, or 5% from a boss.","Mỗi đòn đánh thường trúng đích còn lấy thêm 10% máu tối đa của mục tiêu, hoặc 5% nếu đó là trùm."],{on:"attack",fx:"jab"},"foe gnaw10");
forte("mask",["Hold Still","Ngồi Yên Nào"],["Cures ailments at once","Giải ngay hiệu ứng xấu"],
  ["When a foe puts a harmful effect on a hero, he cures it at once and heals that hero for 10% of max HP. He needs 2 turns to clean his tools.","Khi kẻ địch gây hiệu ứng xấu cho một tướng, ông chữa ngay lập tức và hồi 10% máu cho người đó. Ông cần 2 lượt để lau dụng cụ."],{on:"palCursed",cd:2},"pal clean mend");
forte("cog",["Warming Up","Máy Nóng Dần"],["Gets faster and faster","Càng đánh càng nhanh"],
  ["It gets faster with every turn it takes: 8% more speed and 6% more power each time, up to 6 times.","Cứ mỗi lượt trôi qua, cỗ máy lại nhanh thêm 8% và mạnh thêm 6%, tối đa 6 lần."],{on:"turn",times:6,fx:"bash"},"self rev8 grow6");
forte("sand",["Turn the Glass","Lật Đồng Hồ Cát"],["Brings skills back sooner","Giúp cả đội ra chiêu liên tục"],
  ["After each of her turns, the other heroes wait 1 turn less for their skill and gain 10 action points.","Sau mỗi lượt của bà, các tướng khác được giảm 1 lượt chờ kỹ năng và được thêm 10 điểm hành động."],{on:"turn",fx:"hex"},"others hasten nudge");

// ---------- Wildwood Circle ----------
forte("briar",["Keep Off the Hedge","Đừng Giẫm Lên Hàng Rào"],["Traps whoever comes close","Bẫy kẻ lại gần"],
  ["A foe who ends its turn on a tile next to her is caught in the thorns. It is [[Root]]ed and [[Poison]]ed twice.","Kẻ địch nào kết thúc lượt ở ô sát bên cô sẽ mắc vào bụi gai. Kẻ đó bị [[Root]] và bị [[Poison]] hai lần."],{on:"foeAct",when:(u,e)=>Math.abs(u.col-e.foe.col)+Math.abs(u.row-e.foe.row)===1,fx:"slash"},"foe root poison poison");
forte("burrow",["Surprise Entrance","Trồi Lên Bất Ngờ"],["Tunnels under the back row","Đào hầm đánh úp phía sau"],
  ["Every 3 turns he tunnels under the field and comes up beside the farthest foe. Every foe next to him then takes a hit at 130% power and is [[Slow]]ed.","Cứ sau 3 lượt, ông đào hầm chui sang bên kia sân và trồi lên cạnh kẻ địch xa nhất. Mọi kẻ đứng sát bên ông trúng đòn bằng 130% sức mạnh và bị [[Slow]]."],{on:"turn",need:3,fx:"bash"},"self leap; adjacent hit130 slow");
forte("cap",["Spores Everywhere","Bào Tử Khắp Nơi"],["Stacks poison","Chồng độc lên địch"],
  ["Every foe hit by one of his attacks is [[Poison]]ed. When a [[Poison]]ed foe falls, all the others are [[Poison]]ed twice.","Mọi kẻ địch trúng đòn của ông đều bị [[Poison]]. Khi một kẻ đang bị [[Poison]] gục xuống, tất cả những kẻ còn lại bị [[Poison]] hai lần."],{on:"foeFalls",when:(u,e)=>has(e.foe,"poison"),sting:"poison",fx:"crumbs"},"enemies poison poison");
forte("honey",["Queen Bee","Ong Chúa"],["Raises one champion","Dồn sức cho một người"],
  ["After each of her turns, the bees feed the strongest hero. That hero gains [[Empower]] and 15 ultimate gauge.","Sau mỗi lượt của cô, đàn ong mang mật cho tướng mạnh nhất. Người đó được [[Empower]] và 15 điểm tuyệt chiêu."],{on:"turn"},"striker empower sip");
forte("hop",["Out of My Pond","Ra Khỏi Ao Của Ta"],["Knocks foes off the field’s edge","Đẩy địch dội vào tường"],
  ["Each basic attack that lands shoves the foe back a tile for 40% more power. If there is no room behind it, the crash hurts for 130% power on top.","Mỗi đòn đánh thường trúng đích đẩy kẻ địch lùi một ô và gây thêm 40% sức mạnh. Nếu phía sau không còn chỗ, cú va đập đánh thêm 130% sức mạnh nữa."],{on:"attack",fx:"duck"},"foe hit40 crash130");
forte("wing",["From a Clear Sky","Từ Trên Trời Rơi Xuống"],["Strikes before anyone moves","Ra đòn trước tất cả"],
  ["Before anyone moves, her hawk dives at the foe with the least HP for 200% power. It dives again after each foe that falls, for 80% power.","Khi chưa ai kịp động đậy, chim ưng của cô bổ nhào xuống kẻ địch ít máu nhất bằng 200% sức mạnh. Mỗi khi có kẻ địch gục xuống, nó lại bổ nhào thêm lần nữa bằng 80% sức mạnh."],{on:"foeFalls",start:"frail hit200",fx:"slash"},"frail hit80");
forte("snow",["Frozen Solid","Đông Cứng"],["Freezes slowed foes","Đóng băng kẻ bị làm chậm"],
  ["When a foe that is already [[Slow]]ed would be slowed again, it freezes and is [[Stun]]ned. She needs 2 turns before she can freeze anyone else.","Khi một kẻ đang bị [[Slow]] lại bị làm chậm thêm lần nữa, nó đông cứng và bị [[Stun]]. Cô cần 2 lượt trước khi đóng băng kẻ khác."],{on:"foeCursed",cd:2,when:(u,e)=>e.name==="slow" && e.again && !has(e.foe,"stun"),fx:"hex"},"foe stun");
forte("jack",["Boo!","Ú Òa!"],["Scares attackers away","Dọa kẻ tấn công bỏ chạy"],
  ["A foe who hits him gets such a fright that it runs 2 tiles back and is [[Weaken]]ed. He needs 1 turn to put his face back on.","Kẻ địch nào đánh trúng cậu sẽ giật mình chạy lùi 2 ô và bị [[Weaken]]. Cậu cần 1 lượt để đeo lại cái mặt."],{on:"hit",cd:1,fx:"scream"},"foe launch weaken");
forte("zen",["Breathe","Hít Thở Nào"],["Protects the badly hurt","Che chở người yếu máu"],
  ["While he stands, heroes below half HP take 40% less damage.","Khi ông còn đứng trên sân, những tướng còn dưới nửa máu chịu ít sát thương hơn 40%."],{calm:.6});
forte("cliff",["Don’t Look Down","Đừng Nhìn Xuống"],["Acts again after a defeat","Hạ gục là được đi tiếp"],
  ["When she defeats a foe, she takes another turn right away, gains [[Empower]] and heals 15% of max HP.","Khi cô hạ gục một kẻ địch, cô được đi thêm một lượt ngay lập tức, được [[Empower]] và hồi 15% máu."],{on:"kill",fx:"bash"},"self relay empower cure15");

// ---------- Palace Guard ----------
forte("roar",["The King Is Displeased","Vua Không Hài Lòng"],["Roars at the whole field","Gầm vang cả sân"],
  ["After he has been hit 3 times, he roars. Every foe is [[Weaken]]ed, takes a hit at 60% power and has to attack him.","Khi ông đã trúng đòn 3 lần, ông gầm lên. Mọi kẻ địch bị [[Weaken]], trúng đòn bằng 60% sức mạnh và phải quay sang đánh ông."],{on:"hit",need:3,fx:"scream"},"enemies hit60 weaken; self taunt");
forte("dawn",["Riposte","Phản Kiếm"],["Answers every blow","Bị đánh là đánh trả"],
  ["When a foe on the next tile hits her, she strikes back at once for 120% power.","Khi một kẻ địch đứng sát bên đánh trúng, cô chém trả ngay lập tức bằng 120% sức mạnh."],{on:"close",fx:"slash"},"foe hit120");
forte("grin",["Repeat After Me","Nhại Lại Nè"],["Copies foe skills","Bắt chước chiêu của địch"],
  ["When a foe uses a skill, he does the same thing right back at them, only funnier. He needs 1 turn to rehearse.","Khi một kẻ địch dùng kỹ năng, hắn dùng lại đúng chiêu đó với phe địch, mà còn hài hơn. Hắn cần 1 lượt để tập lại."],{on:"foeSkill",cd:1,copycat:true,fx:"shuffle"},"near hit40");
forte("fang",["Not on My Watch","Đừng Hòng Qua Mặt"],["Avenges friends at once","Trả đũa cho đồng đội"],
  ["When a friend is hit, he runs at the attacker and bites for 90% power. He needs 1 turn before he can do it again.","Khi một đồng đội trúng đòn, anh lao tới cắn kẻ tấn công bằng 90% sức mạnh. Anh cần 1 lượt trước khi làm lại."],{on:"palHit",cd:1,fx:"slash"},"foe dash hit90");
forte("bench",["Final Verdict","Tuyên Án"],["Finishes the badly hurt","Kết liễu kẻ yếu máu"],
  ["After each of her turns, the weakest foe is sentenced if it has less than 35% HP, or 12% for a boss, and leaves the field at once.","Sau mỗi lượt của bà, kẻ địch yếu nhất sẽ bị tuyên án và rời sân ngay nếu còn dưới 35% máu, hoặc dưới 12% nếu là trùm."],{on:"turn",fx:"bash",sentence:.35},"doomed execute");
forte("brass",["Wake Up Call","Báo Thức Cả Đội"],["Lets the party go first","Cho cả đội đi trước"],
  ["When the battle begins, the other heroes gain 50 action points and [[Haste]]. He plays it again after each foe that falls, for 35 action points.","Khi vào trận, các tướng khác được 50 điểm hành động và được [[Haste]]. Mỗi khi có kẻ địch gục xuống, cậu thổi kèn lần nữa để họ được thêm 35 điểm hành động."],{on:"foeFalls",start:"others relaySmall haste",fx:"sparkle"},"others boost");
forte("lily",["Not Yet","Chưa Đến Lúc"],["Brings a fallen friend back","Gọi người gục đứng dậy"],
  ["Once per battle, when a friend falls, she calls them back with 45% HP and [[Ward]].","Một lần mỗi trận, khi một đồng đội gục xuống, cô gọi người đó đứng dậy với 45% máu và được [[Ward]]."],{on:"palFalls",times:1},"fallen raise45 ward");
forte("wisp",["Went Right Through","Xuyên Qua Người"],["Half the blows pass through","Đòn đánh xuyên qua người"],
  ["Every second hit goes straight through her and does nothing. Ultimates still hurt.","Cứ hai đòn thì có một đòn xuyên thẳng qua người cô mà không gây sát thương. Tuyệt chiêu thì vẫn đau như thường."],{evade:2});
forte("lance",["Running Start","Lấy Đà"],["Hits harder from afar","Càng xa đánh càng đau"],
  ["He hits 40% harder for every tile between him and the target beyond the first.","Ông đánh đau thêm 40% cho mỗi ô khoảng cách giữa ông và mục tiêu, tính từ ô thứ hai."],{stride:.4});
forte("chord",["Sign Here","Ký Vào Đây"],["Charges everyone’s ultimate","Nạp tuyệt chiêu cho cả đội"],
  ["After each of her turns, the other heroes sign for 25 ultimate gauge, and each of them heals 4% of max HP.","Sau mỗi lượt của cô, các tướng khác ký nhận 25 điểm tuyệt chiêu và hồi 4% máu."],{on:"turn",fx:"sparkle"},"others focus cure4");
export const forteOf=id=>FORTES[id]??null;
