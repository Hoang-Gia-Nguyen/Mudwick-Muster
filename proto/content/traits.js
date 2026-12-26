// What makes a tough foe tough on an even-match run. The map shows it beforehand, so the player can plan. Rules are in sim.js.
export const TRAITS={
  bulwark:{mark:"◈",name:["Shield wall","Tường khiên"],text:["Each foe starts with Ward, and gains it again below half HP.","Mỗi địch vào trận đã có Khiên, tụt dưới nửa máu lại có thêm một lần."]},
  swift:{mark:"»",name:["Quick feet","Nhanh chân"],text:["Foes act 25% more often.","Địch ra tay thường xuyên hơn 25%."]},
  vengeful:{mark:"✷",name:["Payback","Báo thù"],text:["When one falls, the others gain Haste and Empower.","Khi một địch gục, những địch còn lại được Tăng tốc và Cường hóa."]},
  regrow:{mark:"✚",name:["Quick healers","Mau lành"],text:["Foes heal 6% HP every time they act. Finish one before starting on the next.","Địch hồi 6% máu mỗi lần ra tay. Bạn nên hạ xong từng con một."]},
  thorny:{mark:"✹",name:["Prickly","Gai góc"],text:["Hitting them from the next tile hurts you for 25% of the damage. It never lands the last blow.","Ai đứng sát bên mà đánh thì bị dội lại 25% sát thương, nhưng không bao giờ gục vì đòn dội."]},
  drilled:{mark:"!",name:["Well drilled","Thuộc bài"],text:["Their skills are ready at once and come back a turn sooner.","Kỹ năng của địch sẵn sàng ngay từ đầu và hồi nhanh hơn một lượt."]},
};
