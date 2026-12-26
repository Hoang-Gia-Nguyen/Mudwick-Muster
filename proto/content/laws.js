// The law of each area. It holds from the Hard difficulty on, in every fight there, and for both sides alike.
// So a team that did well on Normal may not be the right one any more. The rules themselves are in sim.js.
export const LAWS={
  marsh:{mark:"≈",name:["Deep mud","Bùn lún"],text:["Whoever walks gets [[Slow]] until their next turn. Fighters who never need to walk do well here.","Ai phải bước đi thì bị [[Slow]] đến hết lượt sau. Tướng đứng yên mà vẫn đánh tới được sẽ rất có lợi."]},
  coast:{mark:"〰",name:["Sea wind","Gió biển"],text:["Hits from the next tile deal 20% more damage. Hits from further away deal 20% less.","Đánh từ ô sát bên thì mạnh hơn 20%, còn đánh từ xa thì yếu đi 20%."]},
  crypt:{mark:"☽",name:["Hungry souls","Hồn đói"],text:["Healing only does half as much. Whoever takes someone down gets 25% of their HP back.","Mọi cách hồi máu chỉ còn tác dụng một nửa. Ai hạ gục được đối thủ thì hồi 25% máu."]},
  library:{mark:"✎",name:["Open books","Sách mở"],text:["Skills and ultimates come back twice as fast. Heroes who live by their skills shine here.","Kỹ năng và tuyệt chiêu của ai cũng hồi nhanh gấp đôi. Tướng sống nhờ kỹ năng sẽ rất có lợi."]},
  clockwork:{mark:"⚙",name:["One beat","Chung một nhịp"],text:["The great clock sets the pace, so every fighter has the same speed. Slow heroes with heavy blows shine here.","Đồng hồ lớn giữ nhịp cho cả trận nên ai cũng nhanh như nhau. Tướng chậm mà đánh nặng tay sẽ rất có lợi."]},
};
export const WIND={near:1.2,far:.8}, SOULS={heal:.5,feast:.25};
