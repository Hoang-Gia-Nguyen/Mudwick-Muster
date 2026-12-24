// One-line shouts over the battlefield, [English, Vietnamese]. Presentation only: the simulation never reads them.
const hero={
  reginald:[["Is it Tuesday? It feels like Tuesday.","Hôm nay thứ Ba à? Nghe mùi thứ Ba lắm."],["Mind the shield. It is rented.","Cẩn thận cái khiên. Đồ thuê đấy."],["I would like to go home now.","Ta muốn về nhà rồi."]],
  griselda:[["Abracadavra! ...close enough.","Úm ba la xì bùm! ...gần đúng."],["The duck advises against this.","Con vịt khuyên không nên."],["That was meant to be a sandwich.","Đáng lẽ nó phải thành bánh mì kẹp."]],
  bardolph:[["This goes in verse nine!","Cái này vào khổ thứ chín!"],["Applause later, please.","Vỗ tay sau nhé."],["Nothing rhymes with ouch!","Chẳng gì vần với chữ ái!"]],
  chester:[["I am a person. Watch me.","Tôi là người. Nhìn đây."],["Please do not open me.","Xin đừng mở tôi."],["My hinges!","Bản lề của tôi!"]],
  hilda:[["Rent. Is. Due.","Tiền. Nhà. Đâu."],["Mind the cardigan!","Coi chừng cái áo len!"],["I am perfectly calm.","Ta hoàn toàn bình tĩnh."]],
  wick:[["No nets this time!","Lần này không có lưới đâu!"],["That was my good pebble.","Viên sỏi xịn của tôi đấy."],["I want this in writing!","Tôi muốn có giấy tờ!"]]
};
const foe={
  brawler:[["I was told there would be soup!","Người ta bảo có súp cơ mà!"],["Outside! We are outside? Good.","Ra ngoài! Đang ở ngoài à? Tốt."]],
  slinger:[["This is unpaid, you know.","Việc này không lương đâu đấy."],["Can you sign my timesheet?","Ký bảng chấm công giúp được không?"]],
  clerk:[["Do you have an appointment?","Anh chị có hẹn trước không?"],["Wrong queue!","Sai hàng rồi!"]],
  netter:[["Ribbit. Legally.","Ộp. Theo luật."],["Catch and do not release!","Bắt và không thả!"]],
  brute:[["OINK, but threatening.","ỦN ỈN, nhưng đe dọa."]],
  toad:[["I was a prince. It was dull.","Ta từng là hoàng tử. Chán lắm."],["Behold! Mud.","Chiêm ngưỡng đi! Bùn."]],
  mimic:[["Free treasure! Honest!","Kho báu miễn phí! Thật đấy!"]],
  piglet:[["You will never hold me!","Không ai giữ nổi ta!"]],
  troll:[["Exact change only!","Chỉ nhận tiền lẻ!"],["Toll just went up.","Phí vừa tăng."]],
  inspector:[["This will go in your file.","Chuyện này sẽ vào hồ sơ."],["Three violations already.","Đã ba lỗi vi phạm rồi."]],
  bat:[["It is past your bedtime.","Quá giờ đi ngủ rồi đấy."],["Knitted it myself.","Tự đan đấy."]],
  memo:[["As per my last memo...","Như công văn trước tôi đã nêu..."],["I died waiting for a reply.","Tôi chết trong lúc chờ phản hồi."]],
  skeleton:[["What do we want? Skin!","Chúng ta đòi gì? Da!"],["I have a bone to pick.","Tôi có chuyện xương xẩu cần nói."]],
  drowned:[["Caution: wet everything.","Cẩn thận: cái gì cũng ướt."],["Ribbit. Posthumously.","Ộp. Truy tặng."]],
  gargoyle:[["Gravel in my knees again.","Lại sỏi trong đầu gối."],["Get off the lawn.","Tránh xa bãi cỏ."]],
  typo:[["I mean every wrod!","Tôi nói thạt lòng đấy!"]],
  extra:[["Extra! Extra! You!","Tin nóng! Tin nóng! Là bạn!"]],
  redpen:[["This sentence is you. Delete.","Câu này là bạn. Xóa."],["Too many adjectives.","Nhiều tính từ quá."]],
  knight:[["I am the brave version.","Tôi là bản dũng cảm."]],
  columnist:[["Sources say you are losing.","Nguồn tin cho biết bạn đang thua."]],
  editor:[["I am you, minus the mistakes.","Tôi là bạn, trừ đi những lỗi sai."],["Hold still. You are being improved.","Đứng yên. Bạn đang được cải thiện."]],
  librarian:[["Shhh. Forever.","Suỵt. Mãi mãi."],["You bent a page in 1204.","Năm 1204 ngươi làm quăn một trang."],["This is due back yesterday.","Hạn trả là hôm qua."]]
};
const start=[["Together, then!","Cùng lên nào!"],["Everyone remembers the plan? No? Good.","Ai nhớ kế hoạch không? Không à? Tốt."],["I left the stove on.","Tôi quên tắt bếp."]];
const cheer=[["Did we win? We won!","Thắng à? Thắng rồi!"],["Somebody write this down!","Ai đó ghi lại đi!"],["Lunch?","Ăn trưa chứ?"]];
const pain=[["Ow. Noted.","Ái. Đã ghi nhận."],["Not the face!","Đừng đánh vào mặt!"],["That felt personal.","Đòn đó có thù riêng."]];
const pick=(list,n)=>list[Math.abs(n)%list.length];
export function bark(kind,key,side,n,lang) {
  const own=side?foe[key]:hero[key];
  const list=kind==="cheer"?cheer:kind==="pain"&&(!own||n%2)?pain:own??(side?null:start);
  return list ? pick(list,n)[lang==="vi"?1:0] : "";
}
