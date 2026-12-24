// The Advance: at level 10 a hero settles who they are. The choice is permanent; the bonus applies whenever they reach level 10.
// Rules read by the simulation: hp/power (multipliers), speed (added), gauge, start/startAll (opening status),
// rider (status on basic hits), drain (heal from damage), finisher (bonus below half Dignity), fury (bonus as own Dignity falls),
// ultAll/ultHeal (what the ultimate also does for allies). Text is [English, Vietnamese].
const B=(name,vow,text,rules)=>({name,vow,text,...rules});

export const CLASS_BRANCHES={
  Brandisher:[
    B(["Bulwark","Thành Lũy"],["Nobody gets past me. Including me.","Không ai qua được ta. Kể cả ta."],["+22% Dignity. The party opens with Ward.","+22% máu. Cả đội mở trận với Khiên."],{hp:1.22,startAll:"ward"}),
    B(["Warbringer","Chiến Tướng"],["The best shield is a short battle.","Tấm khiên tốt nhất là trận đấu ngắn."],["+4 Speed and +35% Power. +40% damage to foes below half.","+4 Tốc độ và +35% Sức mạnh. +40% sát thương lên địch dưới nửa máu."],{speed:4,power:1.35,finisher:.4})],
  Plinker:[
    B(["Deadeye","Thiện Xạ"],["One shot. One apology.","Một phát bắn. Một lời xin lỗi."],["+22% Power. +50% damage to foes below half.","+22% Sức mạnh. +50% sát thương lên địch dưới nửa máu."],{power:1.22,finisher:.5}),
    B(["Trickshot","Xạ Thủ Tinh Quái"],["Why hit the target when you can ruin its week?","Bắn trúng làm gì, phá hỏng cả tuần của nó mới vui."],["+2 Speed. Basic hits also Weaken.","+2 Tốc độ. Đòn thường gây thêm Suy yếu."],{speed:2,rider:"weaken"})],
  Poker:[
    B(["Phalanx","Trận Giáo"],["Keep them at the far end of the pointy bit.","Cứ để địch ở đầu nhọn bên kia."],["+18% Dignity. Basic hits also Slow.","+18% máu. Đòn thường gây thêm Làm chậm."],{hp:1.18,rider:"slow"}),
    B(["Skewer","Xiên Que"],["Two foes, one stick, dinner.","Hai địch, một que, một bữa tối."],["+4 Speed and +35% Power. Opens Empowered.","+4 Tốc độ và +35% Sức mạnh. Mở trận với Cường hóa."],{speed:4,power:1.35,start:"empower"})],
  Galloper:[
    B(["Courier","Tín Sứ"],["The message must get there. So must everyone else.","Thư phải tới nơi. Mọi người cũng vậy."],["The party opens with Haste. +10% Dignity.","Cả đội mở trận với Tăng tốc. +10% máu."],{hp:1.1,startAll:"haste"}),
    B(["Stampede","Vó Cuồng"],["Brakes are a suggestion.","Phanh chỉ là gợi ý."],["+4 Speed and +25% Power.","+4 Tốc độ và +25% Sức mạnh."],{speed:4,power:1.25})],
  Muddler:[
    B(["Proofreader","Hiệu Đính Viên"],["Read it twice. Cast it once.","Đọc hai lần. Niệm một lần."],["Ultimate opens half charged and heals allies 18%.","Tuyệt chiêu nạp sẵn một nửa và hồi 18% máu cho đồng đội."],{gauge:50,ultHeal:.18}),
    B(["Madness","Cuồng Loạn"],["The typos were load-bearing.","Lỗi chính tả mới là thứ chống đỡ câu thần chú."],["+15% Power. Basic hits also Dazzle.","+15% Sức mạnh. Đòn thường gây thêm Chói mắt."],{power:1.15,rider:"dazzle"})],
  Skulker:[
    B(["Gentle Thief","Đạo Chích Tử Tế"],["I only take what you will not miss. Like blood.","Tôi chỉ lấy thứ bạn không nhớ tới. Như máu chẳng hạn."],["Heals 30% of damage dealt. +8% Dignity.","Hồi máu bằng 30% sát thương gây ra. +8% máu."],{drain:.3,hp:1.08}),
    B(["Night Terror","Ác Mộng Đêm"],["Boo, but professionally.","Hù, nhưng chuyên nghiệp."],["+4 Speed and +35% Power. +40% damage to foes below half.","+4 Tốc độ và +35% Sức mạnh. +40% sát thương lên địch dưới nửa máu."],{speed:4,power:1.35,finisher:.4})],
  Flailer:[
    B(["Tempered","Tôi Luyện"],["Count to ten. Then swing.","Đếm tới mười. Rồi hãy vung."],["+16% Dignity. Heals 20% of damage dealt.","+16% máu. Hồi máu bằng 20% sát thương gây ra."],{hp:1.16,drain:.2}),
    B(["Unhinged","Bung Bản Lề"],["I counted to ten. Backwards. Twice.","Tôi đếm tới mười rồi. Đếm ngược. Hai lần."],["+4 Speed and +25% Power, and up to +60% more as Dignity falls.","+4 Tốc độ và +25% Sức mạnh, tăng thêm tối đa 60% khi máu giảm."],{speed:4,power:1.25,fury:.6})]
};

const named=(base,name,vow)=>({...base,name,vow});
const [bw,wb]=CLASS_BRANCHES.Brandisher, [pr,ma]=CLASS_BRANCHES.Muddler, [gt,nt]=CLASS_BRANCHES.Skulker, [te,un]=CLASS_BRANCHES.Flailer, [de,tk]=CLASS_BRANCHES.Plinker;
export const HERO_BRANCHES={
  reginald:[named(bw,["The Prudent","Người Cẩn Trọng"],["Afraid, and still standing here. Put that on the shield.","Sợ, và vẫn đứng đây. Khắc câu đó lên khiên đi."]),
    {...named(wb,["The Reckless Paladin","Hiệp Sĩ Liều Lĩnh"],["I have been careful for forty years. It was very quiet.","Ta cẩn thận suốt bốn mươi năm. Yên tĩnh lắm."]),power:1.4,finisher:0,fury:.7,text:["+4 Speed and +40% Power, and up to +70% more as Dignity falls.","+4 Tốc độ và +40% Sức mạnh, tăng thêm tối đa 70% khi máu giảm."]}],
  griselda:[named(pr,["The Proofreader","Người Hiệu Đính"],["Every spell in this book is now spelled correctly. The duck checked.","Mọi câu thần chú giờ đã đúng chính tả. Con vịt kiểm tra rồi."]),
    named(ma,["The Madness","Cơn Điên"],["I stopped correcting the typos. They have started correcting me.","Ta thôi sửa lỗi chính tả. Giờ chúng quay sang sửa ta."])],
  bardolph:[named(pr,["Honest Troubadour","Người Hát Rong Thật Thà"],["This one is true. That is why it is short.","Bài này có thật. Nên nó mới ngắn."]),
    {...named(ma,["Legend in His Own Mind","Huyền Thoại Tự Phong"],["In verse four I defeat death. Death has not objected.","Khổ thơ thứ tư ta đánh bại thần chết. Thần chết chưa phản đối."]),rider:null,power:1.3,ultAll:"haste",text:["+30% Power. The ultimate also gives everyone Haste.","+30% Sức mạnh. Tuyệt chiêu cho cả đội thêm Tăng tốc."]}],
  chester:[named(gt,["A Person at Last","Cuối Cùng Cũng Là Người"],["I would like a coat, a name day, and an opinion about soup.","Tôi muốn một cái áo khoác, một ngày sinh nhật và một ý kiến về món súp."]),
    named(nt,["Pure Treasure","Kho Báu Thuần Khiết"],["Everyone wants what is inside. Fine. Come and see.","Ai cũng muốn thứ bên trong. Được thôi. Lại đây mà xem."])],
  hilda:[named(te,["Mortgage","Thế Chấp"],["The cardigan stays on. So does the interest.","Áo len vẫn mặc. Lãi suất vẫn tính."]),
    named(un,["Full Dragon","Rồng Toàn Phần"],["The cardigan was a kindness. To you.","Cái áo len là lòng tốt. Dành cho các người."])],
  wick:[named(de,["Employee of the Month","Nhân Viên Của Tháng"],["They finally spelled my name right. On the wanted poster.","Cuối cùng họ cũng viết đúng tên tôi. Trên lệnh truy nã."]),
    named(tk,["Self-Employed","Làm Riêng"],["No boss. No net. Many pebbles.","Không sếp. Không lưới. Rất nhiều sỏi."])],
};
export const branchesOf=(key,cls)=>HERO_BRANCHES[key]??CLASS_BRANCHES[cls];
export const branchOf=(key,cls,index)=>index===0||index===1 ? branchesOf(key,cls)[index] : null;
export const ADVANCE_LEVEL=10;
