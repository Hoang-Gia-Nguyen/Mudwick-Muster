export const skills = {
  shieldup: { id: "shieldup", name: "Shield Up", cd: 4, text: { a: "[[Aura]]: he and every ally within 2 gain [[Ward]].", b: "He and the most hurt ally within 3 gain [[Ward]]. He [[Taunt]]s the foes." } },
  duck: { id: "duck", name: "Duck Charm", cd: 4, text: { a: "[[Arc]] 2 to 4 on one foe: [[Stun]] for 2 actions ([[Spellcraft]]).", b: "[[Burst]] centred 2 to 4 away: [[Slow]] on each foe." } },
  chorus: { id: "chorus", name: "Rousing Chorus", cd: 5, text: { a: "[[Aura]] (allies within 3): [[Haste]].", b: "Heckle: a foe within 3 and those beside it are [[Weaken]]ed and [[Slow]]ed." } },
  mimic: { id: "mimic", name: "Mimic", cd: 3, text: { a: "Gains [[Ward]] and [[Silence]]s the nearest foe within 3.", b: "Copies the nearest foe's normal attack (within 3) and its [[Mark]] or status." } },
  claim: { id: "claim", name: "Claim", cd: 4, text: { a: "[[Arc]] 1 to 3 on a tile: heavy damage. She gains [[Empower]].", b: "[[Sweep]] over the nearest column and [[Slow]] everyone in it. She gains [[Empower]] and [[Ward]]." } },
  tangle: { id: "tangle", name: "Frog Net", cd: 4, text: { a: "[[Arc]] 2 to 4: [[Root]] and [[Mark]] one foe.", b: "[[Arc]] 2 to 4: [[Slow]] one foe." } },
  braceup: { id: "braceup", name: "Brace", cd: 5, text: { a: "Gains [[Ward]].", b: "Gains [[Ward]]." } },
};

export const ultimates = {
  pleasedont: { id: "pleasedont", name: "Please Don't", cd: 8, open: 3, band: "#8a93a6", text: "Hits every foe in his row for 200% power, [[Stun]]s them and pushes them back." },
  typo: { id: "typo", name: "Grand Typo", cd: 8, open: 4, band: "#4f9f6f", text: "Swaps the two foes farthest apart, [[Mark]]s both and hits them for 130% power." },
  ballad: { id: "ballad", name: "Epic Ballad", cd: 9, open: 4, band: "#d9a52a", text: "[[Global]]: every ally gains [[Empower]] and [[Haste]]. The others also gain 35 action points." },
  personhood: { id: "personhood", name: "Personhood", cd: 9, open: 4, band: "#8a5a2a", text: "Impersonates every foe within 3: 210% power each and [[Weaken]]." },
  dragon: { id: "dragon", name: "Dragon Moment", cd: 8, open: 3, band: "#e0702a", text: "Flame across a row and a column through a foe within 3, for 260% power." },
  pebbles: { id: "pebbles", name: "Pebble Storm", cd: 8, open: 3, band: "#7fa86f", text: "[[Burst]] of pebbles centred on a foe within 4, for 200% power." },
  panic: { id: "panic", name: "Panic", cd: 9, open: 4, band: "#888", text: "Everyone adjacent is [[Weaken]]ed." },
};


const skillsVI={
  shieldup:["Bản thân và mọi đồng đội trong 2 ô được [[Ward]].","Bản thân và đồng đội yếu máu nhất trong 3 ô được [[Ward]]. Rồi hút đòn của địch về mình."],
  duck:["Làm choáng một mục tiêu cách 2–4 ô.","Làm chậm một cụm địch cách 2–4 ô."],
  chorus:["Tăng tốc đồng minh trong phạm vi 3 ô.","Chế giễu một địch trong 3 ô và những kẻ đứng cạnh: làm yếu và làm chậm."],
  mimic:["Nhận khiên và khiến địch trong 3 ô câm lặng.","Sao chép đòn đánh và hiệu ứng của địch trong 3 ô."],
  claim:["Gây sát thương lớn trong 3 ô và tăng sức mạnh bản thân.","Quét cột trước mặt và làm chậm mọi kẻ trong cột. Tăng sức mạnh bản thân và nhận một lớp khiên."],
  tangle:["Trói và đánh dấu mục tiêu cách 2–4 ô.","Làm chậm mục tiêu cách 2–4 ô."],
  braceup:["Nhận một lớp khiên.","Nhận một lớp khiên."]
};
const ultVI={
  pleasedont:"Địch cùng hàng trúng đòn bằng 200% sức mạnh, bị choáng và đẩy lùi một ô.",
  typo:"Đổi chỗ hai kẻ địch cách xa nhau nhất trong 4 ô, đánh dấu rồi giáng cả hai một đòn bằng 130% sức mạnh.",
  ballad:"Cả đội mạnh hơn và nhanh hơn. Các đồng đội khác được thêm 35 điểm hành động.",personhood:"Mọi địch trong 3 ô trúng đòn bằng 210% sức mạnh và bị làm yếu.",
  dragon:"Phun lửa xuyên cả hàng và cột của một địch trong 3 ô, mỗi kẻ trúng đòn bằng 260% sức mạnh.",
  pebbles:"Trút mưa đá xuống một nhóm địch trong 4 ô, mỗi kẻ trúng đòn bằng 200% sức mạnh.",
  panic:"Làm yếu mọi kẻ địch kề bên."
};
for(const [id,s] of Object.entries(skills)) s.vi=skillsVI[id];
for(const [id,u] of Object.entries(ultimates)) u.vi=ultVI[id];
