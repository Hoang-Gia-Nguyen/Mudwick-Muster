// What makes a tough foe tough on an even-match run. The map shows it beforehand, so the player can plan. Rules are in sim.js.
export const TRAITS={
  bulwark:{mark:"◈",name:["Shield wall","Tường khiên"],text:["Each foe starts with Ward, and gains it again below half HP.","Mỗi địch vào trận đã có Khiên, tụt dưới nửa máu lại có thêm một lần."]},
  swift:{mark:"»",name:["Quick feet","Nhanh chân"],text:["Foes act 25% more often.","Địch ra tay thường xuyên hơn 25%."]},
  vengeful:{mark:"✷",name:["Payback","Báo thù"],text:["When one falls, the others gain Haste and Empower.","Khi một địch gục, những địch còn lại được Tăng tốc và Cường hóa."]},
  regrow:{mark:"✚",name:["Quick healers","Mau lành"],text:["Foes heal 6% HP every time they act. Finish one before starting on the next.","Địch hồi 6% máu mỗi lần ra tay. Bạn nên hạ xong từng con một."]},
  thorny:{mark:"✹",name:["Prickly","Gai góc"],text:["Hitting them from the next tile hurts you for 25% of the damage. It never lands the last blow.","Ai đứng sát bên mà đánh thì bị dội lại 25% sát thương, nhưng không bao giờ gục vì đòn dội."]},
  drilled:{mark:"!",name:["Well drilled","Thuộc bài"],text:["Their skills are ready at once and come back a turn sooner.","Kỹ năng của địch sẵn sàng ngay từ đầu và hồi nhanh hơn một lượt."]},
};
// What is going on in the second fight of a stage, so that it never feels like the first one again. Rules are in sim.js.
export const TWISTS={
  asleep:{mark:"☾",name:["Fast asleep","Ngủ say"],text:["The foes are asleep and lose their first turn. They wake up cross and hit 20% harder.","Địch đang ngủ nên mất lượt đầu tiên. Lúc tỉnh dậy chúng cáu, nên đánh mạnh hơn 20%."]},
  pack:{mark:"❖",name:["One big family","Cả nhà kéo tới"],text:["Three of a kind. Each hits 15% harder for every relative still standing, so finish one quickly.","Ba con cùng một loài. Cứ còn một con khác đứng bên thì mỗi con đánh mạnh hơn 15%, nên bạn hãy hạ nhanh một con."]},
  ambush:{mark:"◐",name:["Ambush","Phục kích"],text:["Every foe starts with [[Veil]], so its first blow lands harder.","Địch nào vào trận cũng có [[Veil]], nên đòn đầu tiên của chúng đau hơn."]},
  giant:{mark:"▲",name:["Overgrown","To quá cỡ"],text:["There is only one foe, but it has grown far too big. It has several times the HP and hits much harder.","Địch chỉ có một con, nhưng nó lớn quá cỡ. Nó nhiều máu gấp mấy lần và đánh đau hơn hẳn."]},
};
// Everything that can be marked on a foe's name.
export const MARKS={...TRAITS,...TWISTS};
