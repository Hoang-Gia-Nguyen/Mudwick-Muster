// One skill for every ordinary foe. Bosses have an ultimate and a turn instead (bosses.js).
// Rules use the same words as arts.js, seen from the creature: "enemies" are the party. Texts are written from the rules,
// but from the player's side: creatures are "foes", the party are "heroes".
import { parse, describeRules } from "./arts.js";

const TRICKS={};
function trick(id,name,viName,cd,fx,rules) {
  const a=parse(rules);
  TRICKS[id]={id:"trick:"+id,name,viName,cd,fx,rules:{a},text:{a:describeRules(a,0,true)},vi:[describeRules(a,1,true)]};
}

// ---------- The bridge, the marsh and the town ----------
trick("brawler","Wind-Up Punch","Lấy Đà Đấm",4,"bash","aim@1-1 hit140 push");
trick("slinger","Handful of Pebbles","Ném Cả Nắm Sỏi",4,"cards","around@2-4 hit60 dazzle");
trick("clerk","Take a Number","Mời Lấy Số Thứ Tự",4,"ledger","fast@1-4 hit60 delay slow");
trick("netter","Family-Size Net","Lưới Cỡ Gia Đình",5,"shuffle","around@1-3 hit40 root");
trick("brute","Mud Charge","Lao Qua Vũng Bùn",4,"bash","strong dash hit110");
trick("toad","Swamp Soup","Canh Đầm Lầy",4,"hex","around@1-3 hit50 weaken");
trick("mimic","Free Sample","Mời Dùng Thử",4,"crumbs","aim@1-3 hook hit90");
trick("piglet","Slip Away","Trơn Tuột",4,"crumbs","self haste retreat; near slow");
// ---------- Crypt of Mild Regret ----------
trick("bat","Swoop and Tut","Sà Xuống Cằn Nhằn",4,"slash","aim@1-4 behind drain90");
trick("memo","Reply All","Trả Lời Tất Cả",5,"cards","enemies mark hit20");
trick("skeleton","Picket Line","Hàng Rào Đình Công",4,"shield","others ward; self taunt");
trick("drowned","Mind the Puddle","Coi Chừng Trơn Trượt",4,"shuffle","line hit60 slow");
trick("gargoyle","Garden Ornament","Giả Làm Tượng Vườn",4,"shield","self ward soothe; adjacent hit60");
// ---------- The Printing House ----------
trick("typo","Autocorrect","Tự Động Sửa Lỗi",5,"typo","enemies scramble hit30");
trick("extra","Breaking News","Tin Nóng Hổi",4,"scream","far@1-4 dash hit80 dazzle");
trick("redpen","See Me After Class","Gặp Tôi Sau Giờ Học",5,"ledger","strong@1-3 hit70 silence");
trick("knight","Bold and Underlined","In Đậm Gạch Chân",4,"bash","aim@1-1 hit110; self ward");
trick("columnist","Open Secret","Bí Mật Ai Cũng Biết",4,"scream","marked hit80; far mark");
// ---------- Marsh ----------
trick("reedSnail","The Four-Day Song","Bài Ca Bốn Ngày",5,"sparkle","enemies slow");
trick("lilyShark","Nothing to See Here","Có Gì Đâu Mà Nhìn",4,"slash","frail@1-3 dash finish80");
trick("bogMosquito","Long Straw","Ống Hút Dài",4,"jab","aim@2-4 drain100");
trick("cattailCrab","Not a Cat","Không Phải Mèo",4,"scream","aim@1-2 hit90 lure");
trick("willowImp","Very Sad Story","Chuyện Buồn Cây Liễu",4,"hex","around@2-4 weaken steal");
trick("peatBoar","Six-Hour Burn","Cháy Âm Ỉ",4,"inferno","adjacent burn; self empower");
trick("pondSquid","Eight-Armed Scarf","Khăn Len Tám Tay",4,"shuffle","cross@1-3 hit35 slow");
trick("mossLeech","Clingy","Bám Dai Như Đỉa",4,"hex","aim@1-2 drain80 root");
trick("mudOtter","Holding Hands","Nắm Tay Không Buông",4,"shuffle","aim@1-3 pull hit60 root");
trick("bellFrog","Eleven Minutes Fast","Nhanh Mười Một Phút",4,"sparkle","team boost");
trick("sproutTurtle","Guarded Carrots","Cà Rốt Có Người Canh",4,"sparkle","weak cure15 ward");
trick("duckKnight","Quack!","Cạp!",4,"duck","line hit80 push");
trick("rotMushroom","Library Smell","Mùi Thư Viện Dột",4,"hex","adjacent hit60 weaken");
trick("eelWitch","Curse by the Metre","Lời Nguyền Tính Theo Mét",4,"hex","far@2-5 hit70 weaken slow");
trick("stiltHeron","Step Over","Bước Qua Đầu",4,"slash","self leap; adjacent hit75");
trick("shellHermit","No Visitors","Miễn Tiếp Khách",4,"shield","adjacent push; self ward ward");
trick("fenWasp","Complaints Desk","Quầy Khiếu Nại",4,"jab","strong@1-4 hit70 delay");
trick("thornRat","The Annual Hug","Cái Ôm Thường Niên",4,"crumbs","aim@1-1 hit90 mark weaken");
// ---------- Coast ----------
trick("saltScorpion","Season to Taste","Nêm Cho Đậm Vị",4,"crumbs","aim@1-2 punish90 mark");
trick("pearlOyster","Definitely Real","Ngọc Thật Trăm Phần Trăm",4,"sparkle","near@1-4 dazzle; self ward");
trick("coralWolf","Howl at the Tide","Hú Đuổi Thủy Triều",5,"scream","team haste");
trick("shipwreckGhost","Just Parked","Chỉ Đang Đậu Thôi",4,"hex","aim@1-4 hit60 root");
trick("barnacleBear","Rent Is Due","Tới Hạn Tiền Trọ",4,"coins","tough@1-3 drain85");
trick("lanternFish","High Beams","Bật Đèn Pha",5,"sparkle","around@2-4 dazzle mark");
trick("ropeSnake","Forty Knots","Bốn Mươi Nút Thắt",5,"shuffle","fast@1-3 root weaken");
trick("anchorOgre","Reel Them In","Quăng Neo Kéo Về",4,"bash","far@2-5 hook hit80");
trick("tideHorse","High Tide","Triều Dâng",4,"shuffle","front hit80 push");
trick("bottleGenie","Three Wishes","Ba Điều Ước",6,"sparkle","weak ward; slowest haste; striker empower");
trick("pirateGull","Your Chips, Please","Xin Miếng Khoai",4,"coins","rich@1-4 steal hit45");
trick("sandFlea","Hop, Hop","Nhảy Tưng Tưng",4,"jab","aim@1-4 behind hit40 hit40");
trick("clamMonk","Quiet Reflection","Phút Tĩnh Tâm",5,"sparkle","team soothe clean");
trick("foamSprite","Bubble Bath","Bồn Tắm Bọt",4,"sparkle","slowest ward boost");
trick("brineLobster","Two Pinches of Salt","Hai Nhúm Muối",4,"slash","aim@1-2 hit65 hit65");
trick("sailBat","Crosswind","Gió Tạt Ngang",4,"shuffle","cross@1-3 hit45 push");
trick("pufferKnight","Puff Up","Phồng Mang",4,"scream","adjacent hit45 launch; self empower");
trick("driftwoodElk","Timber!","Cây Đổ!",4,"bash","line hit95");
// ---------- Graves ----------
trick("candleSkull","Blow Me Out","Thổi Thử Xem",4,"ember","aim@1-3 burn dazzle");
trick("tombSpider","Wrapped to Go","Gói Mang Về",4,"shuffle","frail@1-4 pull root");
trick("dustRabbit","Dust Cloud","Bụi Mù Mịt",4,"crumbs","adjacent dazzle; self retreat haste");
trick("boneDog","Fetch!","Nhặt Xương!",4,"slash","far dash hit90; self retreat");
trick("urnGhost","Lid Off","Mở Nắp Bình",4,"hex","around@2-4 hit45 mark");
trick("mourningMoth","Moment for the Coat","Phút Khóc Áo Len",5,"hex","enemies weaken");
trick("shroudOwl","Tucked In","Đắp Chăn Đi Ngủ",5,"hex","fast@1-4 slow silence");
trick("shovelMole","The Long Way Under","Đào Đường Vòng",4,"crumbs","far behind hit90");
trick("bellWraith","Bong","Boong",5,"scream","enemies hit25 delay");
trick("marbleLion","Statue Roar","Tượng Đá Gầm",4,"scream","front hit60 weaken push");
trick("graveRaven","Ooh, Shiny","Ồ, Lấp Lánh",4,"coins","strong@1-4 hit60 steal strip");
trick("coffinBeetle","Do Not Disturb","Xin Đừng Làm Phiền",4,"shield","self ward cure12");
trick("cursedDoll","Pins and Needles","Châm Kim",4,"hex","strong@1-3 hit60 weaken prolong");
trick("waxMonk","Hot Drip","Nhỏ Sáp Nóng",4,"ember","near@1-2 hit50 slow root");
trick("vampireCat","Eight Lives Left","Còn Tám Mạng",4,"slash","frail@1-2 drain110");
trick("skullCentipede","Hundred Left Shoes","Trăm Chiếc Giày Trái",5,"bash","line hit50 root");
trick("ghostHound","Good Dog, Bad Dog","Chó Ngoan Chó Hư",4,"slash","aim@1-2 hit90; others haste");
trick("garnetSerpent","Price Tag","Dán Giá Bán",4,"coins","rich@1-4 mark mark");
// ---------- Archive ----------
trick("bookWyrm","Skip to the End","Nhai Luôn Chương Cuối",4,"slash","aim@1-1 hit125 strip");
trick("quillHedgehog","Rough Draft","Phóng Bút",4,"jab","enemies hit45");
trick("scrollMummy","Unrolled","Bung Cuộn Giấy",5,"cards","front hit50 root");
trick("inkSquid","Oops, Ink","Lỡ Đổ Mực",4,"hex","cross@1-3 hit30 dazzle");
trick("bookmarkFox","Lost Your Place","Mất Dấu Trang",5,"shuffle","far swap hit70");
trick("parchmentFalcon","Air Mail","Thư Hỏa Tốc",4,"cards","frail@1-5 behind hit80");
trick("atlasTortoise","Continental Drift","Lục Địa Trôi",5,"shuffle","enemies pull; adjacent hit60");
trick("inkwellGoblin","Blot","Vẩy Mực",4,"hex","fast@1-4 hit60 dazzle");
trick("penNibWasp","Sign Here","Ký Vào Đây",4,"jab","strong@2-4 hit90 mark");
trick("paperTiger","All Roar","Chỉ Được Cái Gầm",4,"scream","near@1-2 weaken push");
trick("waxSealSlime","Sealed Envelope","Niêm Phong",5,"ledger","strong@1-3 silence slow");
trick("dictionaryMimic","Word for Word","Chép Từng Chữ",4,"typo","strong@1-3 copy hit90");
trick("origamiDragon","Refold","Gấp Lại Từ Đầu",4,"cards","self cure15 empower");
trick("letterBat","Return to Sender","Trả Về Người Gửi",4,"cards","far@1-4 behind hit60 delay");
trick("eraserMouse","Rubbed Out","Tẩy Sạch",4,"crumbs","enemies strip; near@1-4 hit70");
trick("stampRhino","Rejected","Đóng Dấu Từ Chối",4,"bash","near@1-1 hit110 launch");
trick("compassCrab","Wrong Turn","Rẽ Nhầm Đường",5,"shuffle","enemies scramble; self ward");
trick("paperclipMantis","Please Find Attached","Kẹp Chung Một Bộ",5,"ledger","cross@1-3 root");
// ---------- Machines ----------
trick("gearSpider","Grind to a Halt","Kẹt Bánh Răng",5,"bash","fast@1-3 delay root");
trick("boilerPig","Let Off Steam","Xả Hơi",4,"ember","adjacent hit70 dazzle");
trick("brassOwl","Night Shift","Bắt Trực Ca Đêm",4,"sparkle","strong@2-4 dazzle delay");
trick("copperSnake","Short Circuit","Chập Điện",4,"sparkle","around@1-2 hit55 delay");
trick("clockKnight","Overtime","Tăng Ca",4,"shield","self boost ward");
trick("springHare","Boing","Tưng!",4,"bash","self leap haste; adjacent hit45");
trick("drillMole","Mind the Hole","Khoan Thủng Sàn",4,"bash","line hit70 strip");
trick("steamBull","Full Steam Ahead","Hết Tốc Lực",4,"ember","strong dash hit80 push");
trick("magnetSlime","Personal Magnetism","Sức Hút Khó Cưỡng",5,"shuffle","enemies pull hit30");
trick("pistonBoxer","One, Two","Một, Hai",4,"bash","aim@1-1 hit65 hit65 push");
trick("furnaceLizard","Sneeze","Hắt Hơi Ra Lửa",4,"ember","cross@1-3 hit55");
trick("cogBeetle","Spare Parts","Linh Kiện Thay Thế",4,"sparkle","weak mend boost");
trick("tinSoldier","Present Arms","Bồng Súng Chào",4,"shield","others empower; self taunt");
trick("screwShark","Righty Tighty","Siết Thêm Vòng Nữa",4,"slash","aim@1-2 finish75 slow");
trick("lampGhost","Flicker","Chớp Tắt",6,"sparkle","enemies dazzle");
trick("ironRam","Orderly Queue","Xếp Hàng Chờ Húc",4,"bash","front hit80 launch");
trick("sootGremlin","Loose Screw","Tháo Trộm Ốc",4,"crumbs","rich@1-3 hit60 disrupt");
trick("turbineFalcon","Updraft","Gió Lốc",4,"shuffle","enemies hit35 push");
export { TRICKS };
