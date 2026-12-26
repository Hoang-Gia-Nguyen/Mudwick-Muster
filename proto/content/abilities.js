export const skills = {
  shieldup: { id: "shieldup", name: "Shield Up", cd: 4, text: { a: "He and every ally within 2 tiles gain [[Ward]].", b: "He and the most hurt ally within 3 tiles gain [[Ward]]. Then he [[Taunt]]s the foes." } },
  duck: { id: "duck", name: "Duck Charm", cd: 4, text: { a: "[[Stun]]s one foe 2 to 4 tiles away for 2 turns.", b: "[[Slow]]s a group of foes 2 to 4 tiles away." } },
  chorus: { id: "chorus", name: "Rousing Chorus", cd: 5, text: { a: "Every ally within 3 tiles gains [[Haste]].", b: "Heckles a foe within 3 tiles. It and the foes beside it are [[Weaken]]ed and [[Slow]]ed." } },
  mimic: { id: "mimic", name: "Mimic", cd: 3, text: { a: "Gains [[Ward]] and [[Silence]]s the nearest foe within 3 tiles.", b: "Copies the basic attack of the nearest foe within 3 tiles, along with the effect it causes." } },
  claim: { id: "claim", name: "Claim", cd: 4, text: { a: "Deals heavy damage to one foe up to 3 tiles away. Then she gains [[Empower]].", b: "Hits and [[Slow]]s every foe in the nearest column. Then she gains [[Empower]] and [[Ward]]." } },
  tangle: { id: "tangle", name: "Frog Net", cd: 4, text: { a: "[[Root]]s and [[Mark]]s one foe 2 to 4 tiles away.", b: "[[Slow]]s one foe 2 to 4 tiles away." } },
  braceup: { id: "braceup", name: "Brace", cd: 5, text: { a: "Gains [[Ward]].", b: "Gains [[Ward]]." } },
};

export const ultimates = {
  pleasedont: { id: "pleasedont", name: "Please Don't", cd: 8, open: 3, band: "#8a93a6", text: "Hits every foe in his row for 200% power, [[Stun]]s them and pushes them back." },
  typo: { id: "typo", name: "Grand Typo", cd: 8, open: 4, band: "#4f9f6f", text: "Swaps the two foes farthest apart, [[Mark]]s both and hits them for 130% power." },
  ballad: { id: "ballad", name: "Epic Ballad", cd: 9, open: 4, band: "#d9a52a", text: "The whole party gains [[Empower]] and [[Haste]]. The other allies also gain 35 action points." },
  personhood: { id: "personhood", name: "Personhood", cd: 9, open: 4, band: "#8a5a2a", text: "Impersonates every foe within 3 tiles, hits each of them for 210% power and [[Weaken]]s them." },
  dragon: { id: "dragon", name: "Dragon Moment", cd: 8, open: 3, band: "#e0702a", text: "Breathes fire at a foe within 3 tiles. Everyone in its row and column is hit for 260% power." },
  pebbles: { id: "pebbles", name: "Pebble Storm", cd: 8, open: 3, band: "#7fa86f", text: "Pebbles rain on a foe within 4 tiles and on those beside it, for 200% power each." },
  panic: { id: "panic", name: "Panic", cd: 9, open: 4, band: "#888", text: "[[Weaken]]s every foe on the next tile." },
};


const skillsVI={
  shieldup:["Bản thân và mọi đồng đội trong 2 ô được [[Ward]].","Bản thân và đồng đội yếu máu nhất trong 3 ô được [[Ward]]. Sau đó [[Taunt]] để hút đòn của địch về mình."],
  duck:["Gây [[Stun]] cho một địch cách 2–4 ô trong 2 lượt.","Gây [[Slow]] cho một nhóm địch cách 2–4 ô."],
  chorus:["Mọi đồng đội trong 3 ô được [[Haste]].","Chế giễu một địch trong 3 ô. Kẻ đó và những kẻ đứng cạnh bị [[Weaken]] và [[Slow]]."],
  mimic:["Được [[Ward]] và gây [[Silence]] cho địch gần nhất trong 3 ô.","Bắt chước đòn đánh thường của địch gần nhất trong 3 ô, kèm cả hiệu ứng của đòn đó."],
  claim:["Đánh rất đau một địch trong 3 ô, sau đó được [[Empower]].","Đánh và gây [[Slow]] cho mọi địch ở cột gần nhất. Sau đó được [[Empower]] và [[Ward]]."],
  tangle:["Gây [[Root]] và [[Mark]] cho một địch cách 2–4 ô.","Gây [[Slow]] cho một địch cách 2–4 ô."],
  braceup:["Được [[Ward]].","Được [[Ward]]."]
};
const ultVI={
  pleasedont:"Địch cùng hàng trúng đòn bằng 200% sức mạnh, bị [[Stun]] và bị đẩy lùi một ô.",
  typo:"Đổi chỗ hai kẻ địch cách xa nhau nhất trong 4 ô, gây [[Mark]] cho cả hai rồi đánh mỗi kẻ một đòn bằng 130% sức mạnh.",
  ballad:"Cả đội được [[Empower]] và [[Haste]]. Các đồng đội khác được thêm 35 điểm hành động.",personhood:"Mọi địch trong 3 ô trúng đòn bằng 210% sức mạnh và bị [[Weaken]].",
  dragon:"Phun lửa xuyên cả hàng và cột của một địch trong 3 ô, mỗi kẻ trúng đòn bằng 260% sức mạnh.",
  pebbles:"Trút mưa đá xuống một nhóm địch trong 4 ô, mỗi kẻ trúng đòn bằng 200% sức mạnh.",
  panic:"Gây [[Weaken]] cho mọi kẻ địch đứng sát bên."
};
for(const [id,s] of Object.entries(skills)) s.vi=skillsVI[id];
for(const [id,u] of Object.entries(ultimates)) u.vi=ultVI[id];
