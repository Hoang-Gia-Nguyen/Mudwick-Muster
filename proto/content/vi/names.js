// Vietnamese display names: one line per hero, "id | name | basic attack | knack".
const heroes=`
reginald | Hiệp Sĩ Reginald | Húc Khiên | Lối cửa sau
griselda | Griselda | Tia Nguyền | Cửa đi ngang
bardolph | Bardolph | Gảy Đàn | Khuấy động đám đông
chester | Chester | Ngoạm Nhẹ | Giả làm thùng hàng
hilda | Quý Bà Hilda | Lệnh Đuổi Nhà | Nung chảy
wick | Wick Ná Cao Su | Bắn Ná | Mở khóa
journeyman | Lính Tập Sự | Vung Kiếm | Chưa có
nell | Thuyền Trưởng Nell | Quăng Mái Chèo | Đọc thủy triều
red | Red Barlow | Thả Mỏ Neo | Trục vớt
tom | Tom Tackle | Lưỡi Câu Ngạnh | Câu cá
finn | Finn Pearl | Sóng Ngọc Trai | Hát với vỏ ốc
brine | Brine | Ống Nhòm Dài | Dẫn đường biển
lumen | Lumen Grey | Chớp Hải Đăng | Soi đường
pouch | Pouch | Chuyển Phát Nhanh | Thư đường bay
pincers | Hiệp Sĩ Càng Cua | Khóa Càng | Lối cửa hông
viola | Viola Vane | Biên Lai Trống | Buôn lậu
fen | Fen Reed | Gai Sậy | Ngụy trang
flour | Bea Flour | Cây Cán Bột | Ủ bột
skillet | Meg Chảo Gang | Hất Chảo | Nấu bữa sáng
rind | Rind | Dây Cắt Phô Mai | Nếm thử
sugar | Sugarplum | Kẹo Dính Răng | Làm bánh kẹo
toll | Tolliver | Sừng Sổ Cái | Kế toán
forge | Forge Flint | Búa Nguội | Tôi thép
hem | Bà Hem | Dao Rạch Chỉ | May vá
paws | Velvet Paws | Dao Bỏ Túi | Móc túi
bloom | June Bloom | Hạt Gai | Bó hoa
shard | Shard | Nắm Đấm Lăng Kính | Khúc xạ
quill | Viện Trưởng Quill | Mực Đỏ | Chú thích cuối trang
page | Ada Page | Gõ Gáy Sách | Tra mục lục
orrin | Orrin North | Sao Rơi | Thiên văn
marrow | Marrow Gold | Bút Xương | Thư pháp
fizz | Fizz Copper | Pháo Chai | Chưng cất
rune | Rue Amethyst | Bùa Thủy Tinh | Bói toán
scale | Giáo Sư Scale | Thước Kẹp | Đo đạc
mask | Bác Sĩ Sable | Dao Mổ Đen | Chẩn bệnh
cog | Cog Số Bảy | Bánh Cóc | Máy đồng hồ
sand | Phu Nhân Sand | Bão Cát | Trì hoãn
briar | Briar Hart | Gậy Gai | Ghép cây
burrow | Bram Burrow | Rìu Đào Hầm | Đào hầm
cap | Cap Morel | Mây Bào Tử | Hái nấm
honey | Honey Vale | Đạn Tổ Ong | Thụ phấn
hop | Hoàng Tử Hop | Cú Nhảy Hoàng Gia | Phép xã giao
wing | Kit Wing | Vuốt Chim Ưng | Luyện chim ưng
snow | Snow Bell | Cánh Hoa Sương | Tạc băng
jack | Jack Củ Cải | Lốc Rơm | Làm mồi nhử
zen | Sư Huynh Zen | Chuông Tre | Thiền
cliff | Mara Cliff | Móc Leo Núi | Leo trèo
roar | Roar Đệ Cửu | Huy Hiệu Sư Tử | Gia huy
dawn | Dawn Vale | Tia Nắng Đầu | Đấu tay đôi
grin | Grin | Tiếng Cười Cuối | Nói bằng bụng
fang | Thống Chế Fang | Tuần Đêm | Lần dấu
bench | Thẩm Phán Bench | Trật Tự! | Hòa giải
brass | Pip Brass | Hồi Kèn | Thổi kèn chào
lily | Lily Mourne | Huệ Trắng | Tiễn đưa
wisp | Wisp | Hơi Lạnh | Hù dọa
lance | Giles Lance | Xông Pha Mạ Vàng | Cưỡi ngựa đấu thương
chord | Cora Chord | Hợp Âm Quỷ | Hòa âm`;
export const HEROES=Object.fromEntries(heroes.trim().split("\n").map(line=>{
  const [id,name,attack,knack]=line.split(" | ");
  return [id,{name,attack,knack}];
}));
// What the founders ask for before joining, and their two fight styles.
export const TERMS={
  reginald:"Điều kiện: không đánh nhau vào thứ Ba (mà hôm nào cũng là thứ Ba).",
  griselda:"Điều kiện: câu thần chú nào cũng kèm một lỗi chính tả nhỏ.",
  bardolph:"Điều kiện: phải được giới thiệu trước trận, và thêm lần nữa sau trận.",
  chester:"Điều kiện: người lạ không được mở nắp.",
  hilda:"Điều kiện: tiền thuê nộp vào đầu mỗi chương.",
  wick:"Điều kiện: trả công bằng sỏi.",
};
export const STYLES={
  "Bulwark":"Giữ tuyến đầu","Tactical Retreat":"Rút lui chiến thuật","Careful Casting":"Niệm chú cẩn thận","Wild Magic":"Phép thuật bừa bãi",
  "Ballad":"Hát cổ vũ","Heckle":"Chọc tức địch","Chest":"Giả làm rương","Impression":"Bắt chước","Landlady":"Bà chủ nhà","Dragon Mode":"Hóa rồng",
  "Sniper":"Bắn tỉa","Skirmisher":"Đánh áp sát","Plain":"Đánh bình thường","Keep distance":"Giữ khoảng cách","Crossfire":"Đứng gần bắn","Vanguard":"Đi đầu","Hunt":"Săn kẻ yếu",
};
// Classes, roles, guilds, skills and ultimates.
export const TITLES={
  Brandisher:"Đấu Sĩ",Plinker:"Xạ Thủ",Poker:"Lính Giáo",Galloper:"Kỵ Sĩ",Muddler:"Pháp Sư",Skulker:"Đạo Tặc",Flailer:"Cuồng Chiến",
  Tank:"Đỡ đòn",Control:"Khống chế",Support:"Hỗ trợ",Debuff:"Quấy phá",Damage:"Sát thương",Hybrid:"Đa năng",
  "Harbour Crew":"Hội Bến Cảng","Market Guild":"Hội Chợ Phiên","Royal Academy":"Học Viện Hoàng Gia","Wildwood Circle":"Hội Rừng Già","Palace Guard":"Đội Cận Vệ",
  "Shield Up":"Giơ Khiên","Duck Charm":"Bùa Hóa Vịt","Rousing Chorus":"Đồng Ca Cổ Vũ","Mimic":"Nhại","Claim":"Đòi Đất","Frog Net":"Lưới Ếch","Brace":"Thủ Thế",
  "Please Don't":"Xin Đừng Mà","Grand Typo":"Lỗi Chính Tả Vĩ Đại","Epic Ballad":"Bản Hùng Ca","Personhood":"Ai Cũng Là Tôi","Dragon Moment":"Hóa Rồng","Pebble Storm":"Bão Sỏi","Panic":"Hoảng Loạn",
};
