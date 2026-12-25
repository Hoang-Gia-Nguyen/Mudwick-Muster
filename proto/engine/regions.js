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
  ...EXPEDITIONS
};
// On an even match half the crowd comes from somewhere else, so a place walked before still has surprises. pick(n) is a seeded roll.
const EVERYONE=[...new Set(Object.values(REGIONS).flatMap(r=>Object.values(r.monsters??{}).flat()))].filter(k=>k!=="mimic");
export function mixed(pool,roll) {
  const own=pool.filter(k=>k!=="mimic"), away=EVERYONE.filter(k=>!pool.includes(k)), out=[];
  for(let i=0;i<3;i++) out.push(own.splice(roll(i)%own.length,1)[0],away.splice(roll(i+9)%away.length,1)[0]);
  return [...out.filter(Boolean),...(pool.includes("mimic")?["mimic"]:[])];
}
export const regionOf=j=>REGIONS[j?.delve?.region] ? j.delve.region : "marsh";
export const lastFloor=j=>REGIONS[regionOf(j)].floors;
