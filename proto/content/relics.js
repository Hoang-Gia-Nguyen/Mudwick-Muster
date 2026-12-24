// Relics: one party-wide rule each. `fam` groups the ones that feed each other; the reward screen points out matches.
// Text is English; `vi` holds [name, text] in Vietnamese. The rules themselves live in sim.js.
export const FAMILIES = {
  ward: ["Shields", "Khiên"], hex: ["Hexes", "Hiệu ứng xấu"], blood: ["Fury", "Máu lửa"], rush: ["Tempo", "Tốc độ"], odd: ["Useful", "Tiện dụng"],
};
export const MAX_RELICS = 5;
export const RELICS = {
  shell: { fam: "ward", name: "Turtle charter", text: "Everyone gains 20% maximum HP.", vi: ["Hiến Chương Rùa", "Cả đội tăng 20% máu tối đa."] },
  umbrella: { fam: "ward", name: "Borrowed Umbrella", text: "Everyone starts battle with a [[Ward]].", vi: ["Chiếc Ô Đi Mượn", "Cả đội vào trận với một lớp [[Ward]]."] },
  needles: { fam: "ward", name: "Porcupine Polish", text: "When a [[Ward]] blocks a hit, the attacker takes damage equal to 90% of the hero's power.", vi: ["Sáp Lông Nhím", "Khi [[Ward]] chặn đòn, kẻ đánh chịu sát thương bằng 90% sức mạnh của người được che."] },
  receipt: { fam: "ward", name: "Itemised Receipt", text: "When a [[Ward]] blocks a hit, that hero heals 8% HP and gains 20 ultimate gauge.", vi: ["Hóa Đơn Chi Tiết", "Khi [[Ward]] chặn đòn, người được che hồi 8% máu và nhận 20 điểm tuyệt chiêu."] },
  helmet: { fam: "ward", name: "Second Helmet", text: "Heroes standing next to a friend take 15% less damage.", vi: ["Mũ Đội Chung", "Ai đứng cạnh đồng đội chịu ít hơn 15% sát thương."] },

  watch: { fam: "hex", name: "Pocket Watch, Wound Down", text: "Every status you apply lasts one action longer (cap 5).", vi: ["Đồng Hồ Hết Cót", "Mọi hiệu ứng đội bạn gây ra kéo dài thêm 1 lượt (tối đa 5)."] },
  salt: { fam: "hex", name: "Salt for Wounds", text: "+15% damage for each harmful status on the target, up to 45%.", vi: ["Muối Xát Vết Thương", "Tăng 15% sát thương cho mỗi hiệu ứng xấu trên mục tiêu, tối đa 45%."] },
  pen: { fam: "hex", name: "Leaky Pen", text: "The first hit on each foe also [[Mark]]s it.", vi: ["Bút Rỉ Mực", "Đòn đầu tiên trúng mỗi kẻ địch gây thêm [[Mark]]."] },
  echo: { fam: "hex", name: "Gossip's Megaphone", text: "A harmful status you apply also spreads to one foe next to the target.", vi: ["Loa Phường", "Hiệu ứng xấu đội bạn gây ra lan sang một kẻ địch đứng cạnh."] },
  jar: { fam: "hex", name: "Jar of Complaints", text: "Applying a harmful status gives that hero 10 ultimate gauge.", vi: ["Hũ Đựng Lời Than", "Mỗi lần gây hiệu ứng xấu, nhân vật nhận 10 điểm tuyệt chiêu."] },

  fang: { fam: "blood", name: "Ivory seal", text: "Everyone gains 18% power.", vi: ["Con Dấu Ngà", "Cả đội tăng 18% sức mạnh."] },
  temper: { fam: "blood", name: "Short Fuse", text: "Heroes below half HP deal 35% more damage.", vi: ["Ngòi Nổ Ngắn", "Ai còn dưới nửa máu gây thêm 35% sát thương."] },
  bandage: { fam: "blood", name: "Reused Bandage", text: "Everyone heals 15% of the damage they deal.", vi: ["Băng Dùng Lại", "Cả đội hồi máu bằng 15% sát thương gây ra."] },
  candle: { fam: "blood", name: "Stub of a Candle", text: "The first friend who would fall stays up with 1 HP and a [[Ward]]. Once per battle.", vi: ["Mẩu Nến Cuối", "Người đầu tiên sắp gục sẽ trụ lại với 1 máu và một lớp [[Ward]]. Mỗi trận một lần."] },
  pie: { fam: "blood", name: "Victory Pie", text: "Whenever a foe falls, everyone heals 12% HP.", vi: ["Bánh Mừng Công", "Mỗi khi hạ một kẻ địch, cả đội hồi 12% máu."] },

  boots: { fam: "rush", name: "Borrowed boots", text: "Everyone gains 2 speed.", vi: ["Đôi Ủng Mượn", "Cả đội tăng 2 tốc độ."] },
  drum: { fam: "rush", name: "Marching Drum", text: "Everyone starts battle with [[Haste]].", vi: ["Trống Hành Quân", "Cả đội vào trận với [[Haste]]."] },
  kettle: { fam: "rush", name: "Boiling Kettle", text: "Heroes with [[Haste]] deal 25% more damage.", vi: ["Ấm Nước Sôi", "Ai đang có [[Haste]] gây thêm 25% sát thương."] },
  bell: { fam: "rush", name: "Dinner Bell", text: "Everyone starts battle with 40 ultimate gauge.", vi: ["Chuông Báo Cơm", "Cả đội vào trận với 40 điểm tuyệt chiêu."] },
  ticket: { fam: "rush", name: "Season Ticket", text: "After an ultimate, that hero acts again much sooner and gains [[Haste]].", vi: ["Vé Tháng", "Sau khi tung tuyệt chiêu, nhân vật nhận [[Haste]] và sớm được đi lượt nữa."] },

  spoon: { fam: "odd", name: "Cleansing Spoon", text: "Each hero shrugs off the first harmful status of a battle.", vi: ["Chiếc Thìa Thanh Tẩy", "Mỗi nhân vật bỏ qua hiệu ứng xấu đầu tiên trong trận."] },
  earplugs: { fam: "odd", name: "Earplugs", text: "The whole party is immune to [[Silence]].", vi: ["Nút Bịt Tai", "Cả đội miễn nhiễm [[Silence]]."] },
  lantern: { fam: "odd", name: "Stubborn Lantern", text: "Night no longer lowers your hit chance. +12% damage at night.", vi: ["Đèn Lồng Bướng Bỉnh", "Ban đêm không còn bị giảm tỉ lệ trúng, lại gây thêm 12% sát thương."] },
  cushion: { fam: "odd", name: "Trespasser's Cushion", text: "On the enemy side of the field, heroes take no extra damage and deal 15% more.", vi: ["Đệm Xâm Nhập", "Khi đứng bên sân địch, đội bạn không chịu thêm sát thương mà còn gây thêm 15%."] },
};
// Relics you already hold that work with this one.
export const matches = (id, held) => held.filter(k => k !== id && RELICS[k] && (RELICS[k].fam === RELICS[id].fam && RELICS[id].fam !== "odd" || PAIRS.some(p => p.includes(k) && p.includes(id))));
const PAIRS = [["candle", "temper"], ["candle", "needles"], ["shell", "temper"], ["bell", "ticket"], ["jar", "ticket"], ["receipt", "ticket"], ["cushion", "drum"], ["cushion", "boots"], ["pen", "bandage"], ["shell", "pie"]];
