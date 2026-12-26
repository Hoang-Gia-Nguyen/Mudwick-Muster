import { EXPEDITIONS } from "../content/expeditions.js";

// Every place a stage can happen in. engine/areas.js puts them in order.
export const REGIONS={
  marsh:{
    name:["The Toll Bridge","Cầu Thu Phí"], scene:new URL("../marsh.webp",import.meta.url).href,
    text:["The only bridge out of the marsh. Everybody pays, and nobody has ever got a receipt.","Cây cầu duy nhất ra khỏi đầm lầy. Ai qua cũng phải nộp tiền, mà chưa ai từng được đưa biên lai."],
    monsters:{1:["netter","toad","piglet","slinger","brute"]}, guardian:"troll",
    won:["The marsh is crossed and the toll falls. The Daily Misfortune prints it twice.","Đầm lầy đã vượt qua, phí cầu bị bãi bỏ. Báo Vận Rủi Hằng Ngày in tin này hai lần."], title:["MARSH CROSSED","ĐÃ VƯỢT ĐẦM LẦY"],
    boss:["Toll Troll or Guild Inspector","Troll Thu Phí hoặc Thanh Tra Hội"]
  },
  pier:{
    name:["The Last Pier","Cầu Tàu Cuối Cùng"], scene:"media/dungeons/vortex.webp",
    text:["Two storm kings share one pier and have not spoken since the towel incident.","Hai vị vua bão dùng chung một cầu tàu và không nhìn mặt nhau từ sau vụ chiếc khăn tắm."],
    won:["The two kings agree on one thing at last: they would like you to leave. The sea lies down.","Cuối cùng hai vị vua cũng đồng ý với nhau một điều: mong bạn về cho. Mặt biển nằm im trở lại."], title:["THE SEA SITS DOWN","BIỂN ĐÃ LẶNG"],
    boss:["Two storm kings at once","Hai vị vua bão cùng lúc"],
    monsters:{1:["anchorOgre","tideHorse","pufferKnight","driftwoodElk"]}, guardian:"crownedKraken", guards:[]
  },
  regret:{
    name:["Crypt of Mild Regret","Hầm Mộ Hối Tiếc Nhẹ"], scene:"media/crypt.webp",
    text:["A long stair under the old library. The dead are not angry, just disappointed.","Dưới thư viện cũ có một cầu thang rất dài. Người chết ở đây không giận, họ chỉ thất vọng thôi."],
    won:["The Late Librarian puts down her stamp. The dead go back to sleep, mildly relieved.","Thủ Thư Quá Cố đặt con dấu xuống. Người chết ngủ lại, nhẹ nhõm đôi chút."], title:["REGRETS WITHDRAWN","MỌI HỐI TIẾC ĐƯỢC RÚT LẠI"],
    boss:["The Late Librarian","Thủ Thư Quá Cố"],
    monsters:{1:["bat","memo","skeleton","mimic","drowned"],2:["skeleton","drowned","memo","mimic","gargoyle"],3:["gargoyle","memo","drowned","mimic","bat"]},
    guardian:"librarian", guards:["skeleton","memo"]
  },
  press:{
    name:["The Printing House","Nhà In Ngày Mai"], scene:"media/novel/press.webp",
    text:["The machinery under the newsroom, printing people who never make mistakes.","Dàn máy dưới tòa soạn, ngày đêm in ra những con người không bao giờ mắc lỗi."],
    boss:["The Final Draft, who looks like you","Bản Thảo Cuối Cùng, trông y hệt bạn"],
    won:["The press coughs, once, and stops. Tomorrow has nothing written on it yet.","Máy in ho một tiếng rồi dừng hẳn. Ngày mai chưa có chữ nào trên đó cả."], title:["PRESSES STOPPED","MÁY IN ĐÃ DỪNG"],
    monsters:{1:["extra","typo","columnist","mimic","redpen"],2:["knight","columnist","typo","mimic","redpen"],3:["knight","extra","redpen","mimic","typo"]},
    guardian:"editor", guards:["columnist","knight"]
  },
  // The far end of the ladder. Every floor ends at a table with other old guardians, drawn anew for each trip.
  reunion:{
    name:["The Villains’ Reunion","Tiệc Họp Mặt Trùm Cũ"], invited:true, scene:"media/novel/tavern.webp",
    text:["Once a year the guardians of every region have dinner together. You are on the menu, under Starters.","Mỗi năm một lần, trùm khắp các vùng lại ăn tối cùng nhau. Tên bạn nằm trong thực đơn, mục Khai vị."],
    boss:["Different guests each time, two at the last table","Mỗi lần một nhóm khác, bàn cuối có hai trùm"],
    won:["The guests put down their forks. Somebody proposes a toast to you, through gritted teeth. The bill is enormous and it is not yours.","Cả bàn tiệc buông nĩa. Có kẻ nghiến răng nâng ly chúc mừng bạn. Hóa đơn dài dằng dặc, và không phải bạn trả."], title:["DINNER IS OVER","TIỆC TÀN"],
    monsters:{1:["pistonBoxer","vampireCat","brineLobster","knight","redpen","mimic"],2:["marbleLion","ironRam","bookWyrm","columnist","stampRhino","mimic"],3:["clockKnight","origamiDragon","tombSpider","shroudOwl","knight","mimic"]},
    guardian:"crownedLichBishop", guards:["knight","columnist"]
  },
  ...EXPEDITIONS
};
// Who sits at the boss table of the reunion: two old guardians, different ones each time.
const GUESTS=[...new Set(["troll","inspector",...Object.values(REGIONS).map(r=>r.guardian).filter(Boolean)])];
export function hosts(roll) {
  const left=[...GUESTS];
  return [0,1].map(i=>left.splice(roll(i)%left.length,1)[0]);
}
export const regionOf=j=>REGIONS[j?.delve?.region] ? j.delve.region : "marsh";
