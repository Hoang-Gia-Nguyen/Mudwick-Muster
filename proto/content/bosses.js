// What makes a boss a boss: an ultimate, and a turn. The turn comes once, right after the action that takes the boss
// below half HP: it shrugs off harmful effects, does something at once, and swaps its basic attack until the end.
// Rules use the same words as arts.js, seen from the boss: "foes" are the party. The texts are written by hand, so change both.
import { parse } from "./arts.js";

const ULT={}, TURN={};
// ult: [name, tên, effect, rules, text, chữ]; turn: [name, tên, effect, rules, text, chữ, line, câu nói]; attack: what replaces the basic attack
function boss(id,ult,turn,[name,viName,shape,mult,effect,more={}]) {
  if(ult) ULT[id]={id:"boss:"+id,name:ult[0],viName:ult[1],cd:9,open:3,fx:ult[2],rules:parse(ult[3]),text:ult[4],vi:ult[5]};
  TURN[id]={name:turn[0],viName:turn[1],fx:turn[2],rules:parse(turn[3]),text:turn[4],vi:turn[5],quote:[turn[6],turn[7]],attack:{name,viName,shape,mult,effect,...more}};
}
const near={min:1,max:3}, gives=status=>({rider:{status}});

boss("troll",null,
  ["Exact Change Only","Chỉ Nhận Tiền Lẻ","coins","enemies hit20; self empower",
    "Pelts the whole party, gains [[Empower]], then throws coins that burst up to 3 tiles away.","Ném xu vào cả đội, được [[Empower]], rồi đánh bằng những nắm xu nổ xa tới 3 ô.",
    "The bridge is closed. Pay from over there!","Cầu đóng rồi. Đứng đó mà trả tiền!"],
  ["Loose Change","Ném Tiền Lẻ","burst",.68,"coins",near]);
boss("inspector",
  ["Full Audit","Kiểm Tra Toàn Diện","ledger","enemies hit70 mark","Hits the whole party and [[Mark]]s them.","Đánh cả đội và gây [[Mark]]."],
  ["Calls a Supervisor","Gọi Cấp Trên","shield","team ward; self empower",
    "Its whole side gains [[Ward]] and it gains [[Empower]], then it fines an entire column at once.","Cả phe được [[Ward]], riêng Thanh Tra được [[Empower]]. Từ đó mỗi lần phạt nguyên một cột.",
    "I’ll need to speak to your manager.","Cho gặp quản lý của các vị."],
  ["In Triplicate","Biên Bản Ba Liên","sweep",.8,"ledger"]);
boss("librarian",null,
  ["Closing Time","Đến Giờ Đóng Cửa","typo","enemies slow",
    "[[Slow]]s the whole party, then her attacks [[Root]].","Gây [[Slow]] cho cả đội. Từ đó, đòn đánh của bà còn gây [[Root]].",
    "The library closes in five minutes. You are staying.","Năm phút nữa thư viện đóng cửa. Còn các vị thì ở lại."],
  ["Reference Only","Chỉ Đọc Tại Chỗ","burst",.62,"hex",{...near,...gives("root")}]);
boss("editor",null,
  ["Second Draft","Bản Nháp Thứ Hai","typo","strong copy hit40; self ward",
    "Copies the strongest hero’s good effects, hits them, gains [[Ward]], then rewrites groups up to 3 tiles away.","Sao chép hiệu ứng tốt của nhân vật mạnh nhất, đánh người đó và được [[Ward]]. Từ đó đánh lan xa tới 3 ô.",
    "I’ve read you, and I can write you better.","Tôi đọc bạn xong rồi. Để tôi viết lại cho hay hơn."],
  ["Rewrite","Viết Lại","burst",.75,"typo",near]);
boss("crownedSwampHydra",
  ["All Three Heads","Ba Đầu Cùng Cắn","hex","enemies hit70 weaken","Bites the whole party and [[Weaken]]s them.","Cắn cả đội và gây [[Weaken]]."],
  ["Grow One More","Mọc Thêm Cái Đầu","sparkle","self cure12 haste",
    "Heals 12% HP and gains [[Haste]], then bites harder with four heads.","Hồi 12% máu và được [[Haste]], sau đó cắn đau hơn bằng cả bốn đầu.",
    "Meet my brother. He’s hungry.","Đây là em trai tôi. Nó đang đói."],
  ["Fourfold Venom","Độc Bốn Đầu","burst",.75,"hex",{...near,...gives("weaken")}]);
boss("colossalLotusGolem",
  ["Full Bloom","Hoa Nở Rộ","sparkle","enemies hit55 slow; team cure8","Hits and [[Slow]]s the whole party, and heals its own side by 8%.","Đánh cả đội, gây [[Slow]] và hồi 8% máu cho phe mình."],
  ["Fold the Petals","Khép Cánh Sen","shield","self ward soothe; adjacent launch",
    "Throws off anyone next to it, gains [[Ward]] and [[Soothe]], then rains petals up to 3 tiles away.","Hất văng ai đứng sát, được [[Ward]] và [[Soothe]]. Từ đó rải cánh sen xa tới 3 ô.",
    "We are closed for meditation. Please step back.","Tới giờ thiền rồi. Xin mời lùi lại."],
  ["Falling Petals","Mưa Cánh Sen","burst",.72,"cards",near]);
boss("crownedKraken",
  ["Everyone Below Deck","Lôi Hết Xuống Khoang","shuffle","enemies pull hit80","Drags the whole party one tile closer and hits them.","Kéo cả đội lại gần một ô rồi đánh."],
  ["Ink Cloud","Phun Mực Mù Mịt","hex","enemies dazzle; self haste",
    "[[Dazzle]]s the whole party and gains [[Haste]], then grabs a whole column at a time.","Gây [[Dazzle]] cho cả đội và được [[Haste]]. Từ đó mỗi lần quật trúng nguyên một cột.",
    "I have eight arms. You blocked two.","Ta có tám cái vòi, mà ngươi mới đỡ được hai."],
  ["Eight at Once","Tám Vòi Cùng Lúc","sweep",.9,"shuffle",gives("root")]);
boss("stormWalrusKing",
  ["Thunder Belly Flop","Cú Ụp Bụng Sấm Sét","bash","strong dash hit140; adjacent dazzle","Lands on the strongest hero for a heavy hit and [[Dazzle]]s everyone beside him.","Ụp thẳng xuống nhân vật mạnh nhất, đánh rất đau và gây [[Dazzle]] cho mọi người đứng sát."],
  ["Break the Ice","Đập Vỡ Mặt Băng","bash","enemies slow; self haste",
    "[[Slow]]s the whole party, gains [[Haste]], then his tusks knock people back.","Gây [[Slow]] cho cả đội và được [[Haste]]. Từ đó cú húc đẩy lùi đối thủ.",
    "Who are you calling fat? Say it again!","Ai bảo ta béo? Nói lại nghe coi!"],
  ["Royal Charge","Cú Húc Hoàng Gia","touch",1.2,"bash",{push:true}]);
boss("crownedLichBishop",
  ["Mass for the Living","Thánh Lễ Cho Người Sống","hex","enemies drain40 silence","Drains the whole party, heals himself and [[Silence]]s them.","Hút máu cả đội để hồi cho mình và gây [[Silence]]."],
  ["Please Be Upstanding","Mời Cộng Đoàn Đứng Dậy","sparkle","team cure10; self ward",
    "Heals his side by 10% and gains [[Ward]], then his rites reach whole groups.","Hồi 10% máu cho phe mình và được [[Ward]]. Từ đó đánh lan cả nhóm đứng gần nhau.",
    "Sit down, the sermon has a part two.","Ngồi xuống, bài giảng còn phần hai."],
  ["Second Rites","Lễ Cầu Hồn Lần Hai","burst",.62,"hex",{...near,...gives("silence")}]);
boss("toweringBoneGiant",
  ["Bone to Pick","Trút Cả Bộ Xương","bash","enemies hit85","Buries the whole party in bones.","Trút xương xuống đầu cả đội."],
  ["Out of Joint","Trật Khớp Tập Thể","shuffle","enemies scramble weaken",
    "The whole party trades places and is [[Weaken]]ed, then he throws bones 2 to 4 tiles.","Xáo trộn vị trí cả đội và gây [[Weaken]]. Từ đó ném xương xa 2 đến 4 ô.",
    "A hip bone, a neck bone… now where do you go?","Xương hông đây, xương cổ đây… còn bạn thì đặt ở đâu nhỉ?"],
  ["Thrown Shin","Ném Xương Ống","arc",1.15,"cards"]);
boss("crownedArchiveSphinx",
  ["Wrong Answer","Trả Lời Sai","cards","strong hit130; enemies mark","Hits the strongest hero hard and [[Mark]]s the whole party.","Đánh rất đau nhân vật mạnh nhất và gây [[Mark]] cho cả đội."],
  ["Trick Question","Câu Hỏi Mẹo","typo","enemies strip silence",
    "Strips the party’s good effects and [[Silence]]s them, then quizzes groups up to 3 tiles away.","Xóa hiệu ứng tốt và gây [[Silence]] cho cả đội. Từ đó đánh lan xa tới 3 ô.",
    "This is the final question, so no talking.","Đây là câu hỏi cuối. Cấm nhắc bài."],
  ["Pop Quiz","Kiểm Tra Đột Xuất","burst",.7,"cards",{...near,...gives("mark")}]);
boss("giantInkDevil",
  ["The Whole Bottle","Đổ Cả Lọ Mực","hex","enemies hit80 dazzle","Splashes the whole party and [[Dazzle]]s them.","Tạt mực vào cả đội và gây [[Dazzle]]."],
  ["Redacted","Bôi Đen Hết","typo","enemies steal; self ward",
    "Steals up to 30 ultimate gauge from each hero and gains [[Ward]], then his ink [[Mark]]s.","Lấy của mỗi người tối đa 30 điểm tuyệt chiêu và được [[Ward]]. Từ đó vết mực gây [[Mark]].",
    "I’ve just crossed out your best part.","Tôi vừa gạch bỏ đoạn hay nhất của bạn rồi."],
  ["Permanent Stain","Vết Mực Không Phai","burst",.85,"hex",{...near,...gives("mark")}]);
boss("royalClockworkDragon",
  ["Overwound","Lên Cót Quá Tay","inferno","enemies hit80; self boost haste","Burns the whole party, gains [[Haste]] and acts again sooner.","Phun lửa vào cả đội, được [[Haste]] và sớm đến lượt tiếp theo."],
  ["Turn Back the Clock","Vặn Ngược Đồng Hồ","sparkle","self cure20; enemies delay",
    "Heals 20% HP and sets the party’s turns back, then his tail sweeps a whole column.","Hồi 20% máu và làm cả đội đến lượt muộn hơn. Từ đó quật đuôi trúng nguyên một cột.",
    "Five minutes ago I was winning.","Năm phút trước tôi đang thắng mà."],
  ["Second Hand","Kim Giây Quét Ngang","sweep",.95,"shuffle",gives("slow")]);
boss("giantFurnaceTitan",
  ["Open the Door","Mở Cửa Lò","inferno","around@1-4 hit125","A blast on one hero that also burns everyone beside them.","Phụt lửa vào một nhân vật và thiêu cả những ai đứng cạnh."],
  ["Overheat","Quá Nhiệt","inferno","enemies hit20 mark; self empower",
    "Scorches and [[Mark]]s the whole party, gains [[Empower]], then rains metal up to 3 tiles away.","Thiêu cả đội và gây [[Mark]], được [[Empower]]. Từ đó rải kim loại nóng xa tới 3 ô.",
    "Who opened a window?","Đứa nào mở cửa sổ đấy?"],
  ["Molten Rain","Mưa Kim Loại","burst",.75,"ember",near]);
export { ULT as BOSS_ULTS, TURN as BOSS_TURNS };
