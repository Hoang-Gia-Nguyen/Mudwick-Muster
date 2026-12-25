import { BESTIARY } from "./bestiary.js";

const sites = [
  ["reeds","Whistling Reeds","Đường Hầm Lau Sáo"],
  ["lotus","Lotus Shrine","Đền Sen"],
  ["mill","The Drowned Mill","Cối Xay Chìm"],
  ["duckkeep","Fort Quack","Pháo Đài Cạp Cạp"],
  ["caps","Toadstool Hollow","Hốc Nấm Độc"],
  ["thorns","Maze of Thorns","Mê Cung Gai"],
  ["coral","Coral Grotto","Động San Hô"],
  ["wreck","The Lost Payroll","Tàu Chở Lương Mất Tích"],
  ["cliffside","Saltwind Abbey","Tu Viện Gió Mặn"],
  ["beacon","Storm Beacon","Hải Đăng Bão Tố"],
  ["arches","Low Tide Arches","Vòm Đá Triều Rút"],
  ["vortex","The Blue Maw","Họng Xoáy Xanh"],
  ["candles","Candle Catacombs","Hầm Mộ Ngàn Nến"],
  ["webs","Violet Web","Mạng Nhện Tím"],
  ["graves","Last Stop Cemetery","Nghĩa Trang Bến Cuối"],
  ["bones","The Ossuary","Nhà Chứa Cốt"],
  ["bells","Midnight Belfry","Tháp Chuông Nửa Đêm"],
  ["fangkeep","Castle Bloodmoon","Lâu Đài Trăng Máu"],
  ["stacks","The Overdue Stacks","Kho Sách Quá Hạn"],
  ["inkfalls","Ink Falls","Thác Mực"],
  ["charts","Cartographer’s Dome","Đài Thiên Văn Địa Đồ"],
  ["folds","Folded Palace","Cung Điện Giấy Gấp"],
  ["seals","Cathedral of Seals","Thánh Đường Sáp Niêm"],
  ["leaves","Forest of Loose Pages","Rừng Trang Rời"],
  ["gears","The Clockwork Vault","Hầm Bánh Răng"],
  ["steam","Boiler Nine","Nồi Hơi Số Chín"],
  ["copper","Copper Run","Hầm Đồng"],
  ["coils","Lightning Workshop","Xưởng Sấm Sét"],
  ["forgepit","The Bottomless Furnace","Lò Lửa Không Đáy"],
  ["hours","The Thirteenth Hour","Giờ Thứ Mười Ba"]
];

export const EXPEDITIONS = Object.fromEntries(sites.map(([id,en,vi],i)=>{
  const set=Math.floor(i/6)*20, start=set+(i%6)*3;
  const foes=BESTIARY.slice(start,start+3);
  const [guardian,boss,bossVi]=BESTIARY[set+18+Math.floor(i%6/3)];
  const trio=foes.map(([key])=>key), advice=3+Math.floor(i/6);
  return [id,{
    name:[en,vi], art:`media/dungeons/${id}.webp`, floors:1, advice, foeLevel:advice-2, bonus:0,
    monsters:{1:trio}, guardian, guards:trio.slice(0,2), boss:[boss,bossVi],
    text:[foes.map(f=>f[1]).join(" · "),foes.map(f=>f[2]).join(" · ")],
    title:["EXPEDITION COMPLETE","ĐÃ HOÀN THÀNH THÁM HIỂM"],
    won:[`${en} is safe again. The guild has already booked a tour.`,`${vi} đã an toàn. Hội đã đặt ngay một chuyến tham quan.`]
  }];
}));
