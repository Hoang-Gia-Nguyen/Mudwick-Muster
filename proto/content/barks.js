// One-line shouts over the battlefield, [English, Vietnamese]. Presentation only: the simulation never reads them.
const hero={
  reginald:[["Another Tuesday ambush?","Lại bị phục kích vào thứ Ba à?"],["That shield’s rented!","Khiên đi thuê đấy!"],["Can we go home yet?","Về nhà được chưa?"]],
  griselda:[["Abraca… close enough!","Úm ba… thôi kệ!"],["My duck says run!","Vịt bảo chạy đi!"],["I asked for a sandwich!","Tôi gọi bánh mì cơ mà!"]],
  bardolph:[["That’s my next verse!","Có lời mới rồi!"],["Save the applause!","Để lát hãy vỗ tay!"],["What rhymes with pain?","Đau vần với gì nhỉ?"]],
  chester:[["Chests fight back!","Rương cũng biết đánh!"],["No peeking inside!","Cấm nhìn trộm!"],["Watch the hinges!","Coi chừng bản lề!"]],
  hilda:[["Where’s my rent?","Tiền trọ đâu rồi?"],["Hands off the wool!","Buông áo len ra!"],["I’m calm. See?","Ta vẫn bình tĩnh đấy!"]],
  wick:[["Keep that net away!","Cất cái lưới đi!"],["My best pebble!","Viên sỏi quý của tôi!"],["Get me a receipt!","Đưa biên lai đây!"]]
};
const foe={
  brawler:[["Where’s my soup?","Súp của tôi đâu?"],["Take it outside! Oh.","Ra ngoài đánh! À, quên."]],
  slinger:[["I work for free here!","Tôi làm không công đấy!"],["Sign my hours first!","Ký chấm công đã!"]],
  clerk:[["Did you book a fight?","Đặt lịch đánh chưa?"],["Back of the line!","Xuống cuối hàng!"]],
  netter:[["Croak if you surrender!","Chịu thua thì kêu ộp!"],["Into the net you go!","Vào lưới nào!"]],
  brute:[["OINK! Scared yet?","Ủn ỉn! Sợ chưa?"]],
  toad:[["Being a prince was dull.","Làm hoàng tử chán lắm."],["Have some mud!","Ăn bùn đi!"]],
  mimic:[["Free gold! Come closer!","Vàng đây! Lại gần đi!"]],
  piglet:[["Can’t catch me!","Đố bắt được ta!"]],
  troll:[["No change given!","Không trả tiền thừa!"],["Double toll today!","Hôm nay phí gấp đôi!"]],
  inspector:[["I’m writing you up.","Tôi lập biên bản đây."],["Three fines so far!","Ba phiếu phạt rồi!"]],
  bat:[["Lights out, everyone!","Tắt đèn đi ngủ!"],["Like my cape?","Áo choàng đẹp chứ?"]],
  memo:[["Read my last letter!","Đọc công văn trước đi!"],["Still waiting for a reply.","Chết rồi vẫn đợi thư."]],
  skeleton:[["We want our skin back!","Trả da cho bọn tôi!"],["That’s my good knee!","Chân lành của tôi!"]],
  drowned:[["Mind the puddle!","Coi chừng trượt!"],["Still croaking down here.","Chìm rồi vẫn ộp được."]],
  gargoyle:[["My knees are crumbling!","Đầu gối vỡ vụn rồi!"],["Off my grass!","Đừng giẫm cỏ!"]],
  typo:[["I never make mitsakes!","Tôi viết đún mà!"]],
  extra:[["Breaking news! You lose!","Tin nóng! Bạn thua!"]],
  redpen:[["Cross that hero out!","Gạch tên kẻ đó!"],["Cut three more words!","Bớt ba chữ nữa!"]],
  knight:[["I’m the brave one!","Ta mới là kẻ gan dạ!"]],
  columnist:[["I hear you’re losing!","Nghe đồn sắp thua rồi!"]],
  editor:[["I’m your replacement.","Tôi đến thay bạn đây."],["Hold still for edits!","Đứng yên cho tôi sửa!"]],
  librarian:[["Quiet in the stacks!","Trong thư viện, nói khẽ!"],["You folded that page!","Ai cho gấp góc sách?"],["A day late already!","Quá hạn một ngày rồi!"]]
};
const challenge=[["Enjoy the detour?","Đường vòng vui không?"],["My stairs, my rules!","Cầu thang của ta!"],["Visiting hours are over!","Hết giờ tham quan rồi!"]];
const start=[["Stay close!","Đi sát nhau!"],["Who brought the plan?","Ai cầm bản kế hoạch?"],["Did I turn the stove off?","Tắt bếp chưa nhỉ?"]];
const cheer=[["We did it!","Mình thắng rồi!"],["Put that in the paper!","Đăng báo đi!"],["Who’s buying lunch?","Ai khao cơm đây?"]];
const pain=[["Ow! I felt that!","Ái! Đau đấy!"],["Spare the face!","Chừa mặt ra!"],["Did I offend you?","Tôi đắc tội gì à?"]];
const pick=(list,n)=>list[Math.abs(n)%list.length];
export function bark(kind,key,side,n,lang) {
  const own=side?foe[key]:hero[key];
  const list=kind==="cheer"?cheer:kind==="pain"&&(!own||n%2)?pain:own??(side?challenge:start);
  return list ? pick(list,n)[lang==="vi"?1:0] : "";
}
