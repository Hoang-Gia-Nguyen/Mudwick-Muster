import { EXPEDITIONS } from "../content/expeditions.js";

// Places beyond the town. A delve without a region is the Moat Marsh, so older saves keep working.
export const REGIONS={
  marsh:{
    name:["Moat Marsh","Đầm lầy"], floors:2, foeLevel:0, advice:1, bonus:0,
    text:["Two floors of frogs, fog and unpaid tolls. The bridge forks halfway.","Hai tầng đầy ếch, sương mù và phí cầu chưa trả. Giữa đường có ngã rẽ."],
    won:["The marsh is crossed and the toll falls. The Daily Misfortune prints it twice.","Đầm lầy đã vượt qua, phí cầu bị bãi bỏ. Báo Vận Rủi Hằng Ngày in tin này hai lần."], title:["MARSH CROSSED","ĐÃ VƯỢT ĐẦM LẦY"],
    boss:["Toll Troll or Guild Inspector","Troll Thu Phí hoặc Thanh Tra Hội"]
  },
  regret:{
    name:["Crypt of Mild Regret","Hầm Mộ Hối Tiếc Nhẹ"], floors:3, foeLevel:4, advice:4, bonus:600,
    text:["Three floors under the old library. The dead are not angry, just disappointed.","Ba tầng dưới thư viện cũ. Người chết ở đây không giận, họ chỉ thất vọng thôi."],
    won:["The Late Librarian puts down her stamp. The dead go back to sleep, mildly relieved.","Thủ Thư Quá Cố đặt con dấu xuống. Người chết ngủ lại, nhẹ nhõm đôi chút."], title:["REGRETS WITHDRAWN","MỌI HỐI TIẾC ĐƯỢC RÚT LẠI"],
    locked:["Ada at the Library knows how to open it.","Ada ở Thư viện biết cách mở cửa hầm."],
    boss:["The Late Librarian","Thủ Thư Quá Cố"],
    monsters:{1:["bat","memo","skeleton","mimic","drowned"],2:["skeleton","drowned","memo","mimic","gargoyle"],3:["gargoyle","memo","drowned","mimic","bat"]},
    guardian:"librarian", guards:["skeleton","memo"]
  },
  press:{
    name:["The Printing House","Nhà In Ngày Mai"], floors:3, foeLevel:6, advice:7, bonus:1200,
    text:["Three floors of machinery under the newsroom, printing people who never make mistakes.","Ba tầng máy móc dưới tòa soạn, ngày đêm in ra những con người không bao giờ mắc lỗi."],
    boss:["The Final Draft, who looks like you","Bản Thảo Cuối Cùng, trông y hệt bạn"],
    won:["The press coughs, once, and stops. Tomorrow has nothing written on it yet.","Máy in ho một tiếng rồi dừng hẳn. Ngày mai chưa có chữ nào trên đó cả."], title:["PRESSES STOPPED","MÁY IN ĐÃ DỪNG"],
    locked:["Pip at the Newsroom will explain, later in the story.","Pip ở Tòa soạn sẽ kể bạn nghe khi câu chuyện đi xa hơn."],
    monsters:{1:["extra","typo","columnist","mimic","redpen"],2:["knight","columnist","typo","mimic","redpen"],3:["knight","extra","redpen","mimic","typo"]},
    guardian:"editor", guards:["columnist","knight"]
  },
  // The far end of the ladder. Every floor ends at a table with other old guardians, drawn anew for each trip.
  reunion:{
    name:["The Villains’ Reunion","Tiệc Họp Mặt Trùm Cũ"], floors:3, foeLevel:14, advice:15, bonus:3000, invited:12, scene:"media/novel/tavern.webp",
    text:["Once a year the guardians of every region have dinner together. You are on the menu, under Starters.","Mỗi năm một lần, trùm khắp các vùng lại ăn tối cùng nhau. Tên bạn nằm trong thực đơn, mục Khai vị."],
    boss:["Different guests each time, two at the last table","Mỗi lần một nhóm khác, bàn cuối có hai trùm"],
    won:["The guests put down their forks. Somebody proposes a toast to you, through gritted teeth. The bill is enormous and it is not yours.","Cả bàn tiệc buông nĩa. Có kẻ nghiến răng nâng ly chúc mừng bạn. Hóa đơn dài dằng dặc, và không phải bạn trả."], title:["DINNER IS OVER","TIỆC TÀN"],
    locked:["The invitation goes to leaders of level 12 or more.","Thư mời chỉ gửi cho đội trưởng từ cấp 12."],
    monsters:{1:["pistonBoxer","vampireCat","brineLobster","knight","redpen","mimic"],2:["marbleLion","ironRam","bookWyrm","columnist","stampRhino","mimic"],3:["clockKnight","origamiDragon","tombSpider","shroudOwl","knight","mimic"]},
    guardian:"crownedLichBishop", guards:["knight","columnist"]
  },
  ...EXPEDITIONS
};
// On an even match half the crowd comes from somewhere else, so a place walked before still has surprises. pick(n) is a seeded roll.
const EVERYONE=[...new Set(Object.values(REGIONS).flatMap(r=>Object.values(r.monsters??{}).flat()))].filter(k=>k!=="mimic");
export function mixed(pool,roll) {
  const own=pool.filter(k=>k!=="mimic"), away=EVERYONE.filter(k=>!pool.includes(k)), out=[];
  for(let i=0;i<3;i++) out.push(own.splice(roll(i)%own.length,1)[0],away.splice(roll(i+9)%away.length,1)[0]);
  return [...out.filter(Boolean),...(pool.includes("mimic")?["mimic"]:[])];
}
// Who sits at the end of a floor of the reunion. One seeded shuffle per trip, so nobody turns up twice.
const GUESTS=["troll","inspector",...new Set(Object.values(REGIONS).map(r=>r.guardian).filter(Boolean))];
export function hosts(floor,roll) {
  const left=[...GUESTS], order=[0,1,2,3].map(i=>left.splice(roll(i)%left.length,1)[0]);
  return floor<3 ? [order[floor-1]] : order.slice(2);
}
export const regionOf=j=>REGIONS[j?.delve?.region] ? j.delve.region : "marsh";
export const lastFloor=j=>REGIONS[regionOf(j)].floors;
