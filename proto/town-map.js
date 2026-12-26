import {chronicles} from "./engine/chronicle.js";
import { icon } from "./icons.js";

// Landmark outlines follow media/town.webp in its original 1536 × 1024 coordinates.
const landmarks = {
  inn:[15,24,"105 148 164 80 279 88 327 140 321 188 363 184 370 225 294 247 124 222"],
  guild:[50,26,"533 189 540 103 574 110 600 25 626 86 680 49 721 67 777 5 844 72 916 55 925 122 958 58 984 120 992 202 860 236 690 230"],
  marsh:[85,25,"1164 191 1170 146 1223 140 1228 82 1297 65 1345 93 1315 110 1265 138 1267 198 1367 218 1366 135 1410 123 1475 191 1498 268 1360 249"],
  tavern:[21,56,"97 536 121 473 189 444 164 421 259 360 288 325 315 363 407 391 441 427 397 461 490 476 500 532 384 586 236 584 141 561"],
  customs:[76,55,"988 551 1040 435 1058 367 1126 377 1121 299 1157 224 1192 307 1190 369 1286 370 1302 424 1349 455 1342 539 1183 573"],
  ferry:[22,83,"56 806 125 718 167 789 255 774 279 723 394 696 440 742 528 758 539 810 414 844 352 912 231 889 202 844 129 855"],
  library:[36,9,"418 164 420 118 455 92 494 116 498 160 458 172"],
  square:[48,46,"706 470 722 430 762 386 800 388 830 440 832 492 770 528 716 510"],
  newsroom:[53,66,"868 548 896 512 936 510 970 562 964 604 902 612 874 590"],
  brawl:[78,86,"979 751 990 652 1084 605 1184 582 1281 604 1373 666 1391 768 1349 851 1226 914 1114 875 1035 823"]
};
export const placeNames={
  inn:["Inn","Nhà trọ"],guild:["Guild quests","Nhiệm vụ hội"],marsh:["Town gate","Cổng thành"],
  tavern:["Tavern","Quán rượu"],customs:["Customs","Hải quan"],ferry:["Ferry","Bến phà"],brawl:["Arena","Đấu trường"],
  library:["Old Library","Thư viện cũ"],square:["Square","Quảng trường"],newsroom:["Newsroom","Tòa soạn"]
};
function purposes(j,tr) {
  return {
    inn:[tr("Sleep","Ngủ"),tr("Sleep until dawn to reopen the town’s events.","Ngủ tới sáng để mở lại các sự kiện trong thị trấn.")],
    guild:[tr("Recruit heroes","Chiêu mộ tướng"),tr("Finish a hero’s quest to recruit them. Each choice costs one watch.","Làm xong nhiệm vụ của một tướng để mời họ theo mình. Mỗi lựa chọn tốn một buổi.")],
    marsh:[tr("Stages","Chọn màn"),tr("This road leads out of town, to the areas and their stages.","Đường này dẫn ra khỏi trấn, tới các khu vực và màn chơi.")],
    tavern:[tr("Your heroes","Các tướng"),tr("Your heroes sit here between stages. Change the team or hear their stories.","Các tướng ngồi đây khi không đi đánh. Bạn đổi đội hình hoặc nghe chuyện của họ.")],
    customs:[tr("Get permit","Lấy giấy phép"),tr("Get a permit for the iron doors out in the stages. It costs one watch.","Lấy giấy phép để mở các cửa sắt trong màn chơi. Việc này tốn một buổi.")],
    ferry:[tr("The pier","Cầu tàu"),tr("Travellers wait here. Some of them have a story for you.","Khách đi đường đợi thuyền ở đây. Vài người có chuyện muốn kể với bạn.")],
    library:[tr("Lore & rest","Tra cứu"),tr("Ada looks after old maps and books that bite. There is a new scene each day. A visit costs one watch.","Ada trông coi bản đồ cũ và những cuốn sách biết cắn. Mỗi ngày có một chuyện mới. Vào đây tốn một buổi.")],
    square:[tr("Town talk","Chuyện phố"),tr("People come here for speeches, wishes and second-hand luck. There is a new scene each day. A visit costs one watch.","Người ta tới đây diễn thuyết, xin điều ước và mua vận may cũ. Mỗi ngày có một chuyện mới. Vào đây tốn một buổi.")],
    newsroom:[tr("Tomorrow’s news","Tin ngày mai"),tr("This is where bad news is written before it happens. There is a new scene each day. A visit costs one watch.","Đây là nơi viết tin xấu trước khi nó xảy ra. Mỗi ngày có một chuyện mới. Vào đây tốn một buổi.")],
    brawl:[tr("Train · XP","Luyện lấy XP"),tr("Earn a little XP in a practice fight. Losing costs nothing. It takes one watch.","Đấu tập ở đây để lấy thêm XP, thua cũng không mất gì. Mỗi trận tốn một buổi.")]
  };
}
export function townMap(j,sel,tr,lead,saga) {
  const actions=purposes(j,tr);
  const markers=Object.entries(landmarks).map(([id,[x,y,points]])=>{
    const here=id===j.node, active=id===sel, visited=j.done[id];
    const label=tr(...placeNames[id]);
    const [purpose,hint]=visited ? [tr("Done today","Đã xong"),tr("Rest at the inn to reopen this destination.","Nghỉ tại nhà trọ để mở lại địa điểm này.")] : actions[id];
    return `<button class="landmark ${active?"chosen":""} ${visited?"visited":""}" data-act="${id==="guild"?"board":"sel"}" data-id="${id}"
      aria-label="${label} · ${purpose}" aria-describedby="tip-${id}" ${here?'aria-current="location"':""} ${id!=="guild"?`aria-pressed="${active}" aria-controls="place"`:""}
      style="--x:${x}%;--y:${y}%;--mx:${x}cqw;--my:${y*2/3}cqw">
      <svg viewBox="0 0 1536 1024" class="outline" aria-hidden="true"><polygon points="${points}"/></svg>
      <span class="pin">${saga===id?'<i class="lead-star story">★</i>':j.personal?.stage===0 && chronicles[j.follow].place===id?'<i class="lead-star">✦</i>':lead===id?'<i class="lead-star">◆</i>':""}${icon(id)}<span>${label}<small>${purpose}</small></span></span>
      <span class="landmark-tip" id="tip-${id}" role="tooltip">${hint}</span>
    </button>`;
  }).join("");
  return `<div class="atlas" role="group" aria-label="Mudwick">${markers}</div>`;
}
