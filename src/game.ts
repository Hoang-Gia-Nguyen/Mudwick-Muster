import { t, vi } from "./language.ts";
import {
  voices,
  skills,
  places,
  issues,
  goals,
  roles,
  names,
  pairs,
  consequences,
  motives,
  factions,
} from "./world.ts";

export type Citizen = {
  id: number;
  name: string;
  role: string;
  face: number;
  job: number;
  dice: number[];
  traits: number[];
  legacy: number;
  played: number;
  dead: number;
  favors: number;
  ally: number;
};
export type Issue = {
  title: string;
  body: string;
  elsewhere: string;
  obituary: string;
  legacy: string;
};
type Phase = "paper" | "map" | "scene" | "preview" | "result" | "trait" | "end";
export type State = {
  seed: number;
  phase: Phase;
  people: Citizen[];
  owners: number[];
  power: number[];
  unlocks: string[];
  history: Issue[];
  secrets: { from: number; to: number; fact: string }[];
  roster: number[];
  actor: number;
  topic: number;
  act: number;
  step: number;
  loc: number;
  roll: number[];
  spent: number;
  mask: number;
  aim: string;
  alternative: boolean;
  support: number;
  marks: number;
  notes: string[];
  result: string;
  refused: boolean;
  won: boolean;
  dead: boolean;
  used: number[];
  favored: number;
  contact: number;
};
function random(s: State, n: number) {
  s.seed = (Math.imul(s.seed, 1664525) + 1013904223) >>> 0;
  return Math.floor((s.seed / 4294967296) * n);
}
function add(s: State) {
  const id = s.people.length,
    job = id % 4;
  const dice = [
    [0, 3, 1],
    [4, 0, 2],
    [1, 5, 0],
    [3, 2, 5],
    [1, 4, 2],
    [0, 5, 3],
  ][id % 6].slice();
  if (s.unlocks.includes("Solidarity") && id % 3 === 0) dice[1] = 6;
  const face =
    [0, 1, 2, 3].find(
      (i) =>
        !s.people.some(
          (c) =>
            c.face === i &&
            (c.played || !c.dead || s.history.length - c.dead < 5),
        ),
    ) ?? -1;
  s.people.push({
    id,
    face,
    job,
    dice,
    name: names[id % 30] + (id >= 30 ? " " + (1 + Math.floor(id / 30)) : ""),
    role: roles[id % roles.length],
    traits: [],
    legacy: -1,
    played: 0,
    dead: 0,
    favors: 0,
    ally: -1,
  });
}
export function fresh(seed: number): State {
  const s: State = {
    seed,
    phase: "paper",
    people: [],
    owners: [0, 1, 2],
    power: [3, 3, 3],
    unlocks: [],
    history: [],
    secrets: [],
    roster: [0, 1, 2],
    actor: 0,
    topic: 0,
    act: 0,
    step: 0,
    loc: 0,
    roll: [],
    spent: 0,
    mask: 0,
    aim: "",
    alternative: false,
    support: 0,
    marks: 0,
    notes: [],
    result: "",
    refused: false,
    won: false,
    dead: false,
    used: [],
    favored: 0,
    contact: 1,
  };
  for (let i = 0; i < 30; i++) add(s);
  return s;
}
export const hero = (s: State) => s.people[s.actor];
export const topicFor = (s: State, c: Citizen) =>
  s.history.length === 0 ||
  (c.id === 3 && s.history.length === 1) ||
  (c.job === 1 && s.history.length === 1)
    ? 0
    : (s.history.length + c.job) % 3;
export function objective(s: State, c: Citizen) {
  const i = topicFor(s, c);
  if (i === 0 && s.history.length) {
    if (c.job === 1 && s.owners[0] !== 1)
      return t(
        "Challenge the crew’s charter",
        "Khiếu nại giấy phép của đội lái phà",
      );
    if (c.job === 3 && s.owners[0] !== 1)
      return t("Protect the night crossing", "Bảo vệ tuyến phà đêm");
    if (c.job === 0 && s.owners[0] === 1)
      return t("Break the ferry monopoly", "Phá thế độc quyền bến phà");
  }
  return goals[i][c.job];
}
export function profession(s: State, c: Citizen) {
  if (s.unlocks.includes("Shrine keepers") && c.job === 0)
    return t("Shrine keeper", "Người trông miếu");
  if (s.unlocks.includes("Debt collectors") && c.job === 2)
    return s.owners[2] === 1
      ? t("Debt collector", "Người đòi nợ")
      : t("Debt counselor", "Cố vấn trả nợ");
  if (s.unlocks.includes("Night pilots") && c.job === 3)
    return s.owners[0] === 1
      ? t("Outlaw pilot", "Lái phà chui")
      : t("Night pilot", "Lái phà đêm");
  return c.role;
}
export function leads(s: State) {
  if (s.act === 1 && s.unlocks.includes("Lantern League")) {
    const place = (s.topic + 1) % 3;
    return [...issues[place].places, issues[(place + 1) % 3].places[1]];
  }
  if (s.act === 0 && s.topic === 0 && s.history.length) {
    if (s.owners[0] === 1 && hero(s).job === 3) return [5, 1];
    if (s.owners[0] !== 1 && hero(s).job === 1) return [0, 4];
  }
  return issues[(s.topic + s.act) % 3].places;
}
export const namesOf = (s: State, m: number) =>
  hero(s).dice.filter((_, i) => m & (1 << i));
export const masks = (s: State) =>
  [1, 2, 4, 3, 5, 6].filter((m) => !(m & s.spent));
export const dieValue = (s: State, i: number) =>
  Math.min(6, s.roll[i] + Number(hero(s).traits.includes(hero(s).dice[i] * 3)));
export function level(n: number, pair: boolean) {
  return pair
    ? n < 5
      ? 0
      : n < 7
        ? 1
        : n < 11
          ? 2
          : 3
    : n < 2
      ? 0
      : n < 4
        ? 1
        : n < 6
          ? 2
          : 3;
}
export function preview(s: State, m = s.mask) {
  const c = hero(s),
    v = namesOf(s, m).sort((a, b) => a - b),
    pair = v.length === 2;
  const [label, impact] = pair
    ? (pairs[v.join("")] ?? [
        t("Stand together", "Kề vai sát cánh"),
        t("Organize a river union", "Lập nghiệp đoàn đường sông"),
      ])
    : [places[s.loc].actions[v[0]], ""];
  const raw = s.roll.reduce(
    (n, _, i) => n + (m & (1 << i) ? dieValue(s, i) : 0),
    0,
  );
  const extra = 21 + s.topic * 3 + (s.step === 0 ? 0 : s.act);
  const sum =
    raw +
    Number(c.traits.includes(extra)) +
    Number(v.some((x) => c.traits.includes(x * 3 + (pair ? 1 : 2)))) +
    Number(s.act === 2 && s.step === 1 && s.support >= 2);
  const rank = level(sum, pair);
  const danger =
    rank === 0 &&
    ((s.act === 2 && s.step === 1) ||
      (s.loc === 4 && s.step === 0 && v.includes(2)));
  const price =
    s.step && s.act === 0 ? issues[s.topic].cost : consequences[s.loc];
  return {
    label,
    impact,
    raw,
    sum,
    rank,
    danger,
    price: danger
      ? s.step
        ? t(
            "Hold the gate at the cost of your life",
            "Hy sinh tính mạng để giữ cổng",
          )
        : t(
            "Take the guard’s bullet to save the letter",
            "Đỡ đạn của lính gác để cứu lá thư",
          )
      : rank === 0
        ? price +
          t(" and surrender a district favor", " và hy sinh thêm một ân huệ")
        : price,
    pairId: pair ? v.join("") : "",
    voice: v[0],
    pair,
  };
}
function beginAct(s: State) {
  s.roll = hero(s).dice.map(() => random(s, 6) + 1);
  s.spent = s.mask = s.step = 0;
  s.phase = "map";
}
export function offers(s: State) {
  const c = hero(s);
  const order = [...new Set([...s.used].reverse().concat(c.dice))];
  const result = order
    .flatMap((v) => [v * 3, v * 3 + 1, v * 3 + 2])
    .filter((t) => !c.traits.includes(t));
  if (s.support && s.unlocks.includes("Solidarity")) {
    const specialty = [0, 1, 2]
      .map((a) => 21 + s.topic * 3 + a)
      .find(
        (t) =>
          !c.traits.includes(t) && ((t - 21) % 3 > s.act || (t - 21) % 3 === 0),
      );
    if (specialty !== undefined) result.splice(1, 0, specialty);
  }
  return result.slice(0, 3);
}
const specialties = [
  t("Harbor eye", "Mắt thần bến cảng"),
  t("Quay broker", "Tay môi giới bến tàu"),
  t("Captain’s voice", "Uy thuyền trưởng"),
  t("Mill whistle", "Còi xưởng xay"),
  t("Sack counter", "Tay đếm bao"),
  t("Baker’s dozen", "Mua tá tặng một"),
  t("Habeas corpus", "Quyền được xét xử"),
  t("Bail fund", "Quỹ bảo lãnh"),
  t("Last appeal", "Kháng cáo lần cuối"),
];
export const traitName = (t: number) =>
  t >= 21 ? specialties[t - 21] : skills[Math.floor(t / 3)][t % 3];
export function benefit(t: number) {
  if (vi) {
    if (t >= 21)
      return `+1 điểm ở ${(t - 21) % 3 === 0 ? "cảnh đầu mỗi hồi" : "cảnh thứ hai của hồi " + (1 + ((t - 21) % 3))} khi tranh chấp ${issues[Math.floor((t - 21) / 3)].thing}.`;
    const v = voices[Math.floor(t / 3)];
    return [
      `+1 điểm cho xúc xắc ${v}, tối đa 6.`,
      `+1 điểm khi ghép ${v} với viên khác.`,
      `+1 điểm khi chỉ dùng ${v}.`,
    ][t % 3];
  }
  if (t >= 21)
    return `+1 during ${(t - 21) % 3 === 0 ? "each first encounter" : "the second encounter of act " + (1 + ((t - 21) % 3))} in a ${issues[Math.floor((t - 21) / 3)].thing} dispute.`;
  const voice = voices[Math.floor(t / 3)];
  return [
    `+1 to ${voice} rolls, up to six.`,
    `+1 when ${voice} joins another die.`,
    `+1 when you spend ${voice} alone.`,
  ][t % 3];
}
export const alternate = (s: State) =>
  [
    t("Give the witness safe passage", "Đưa nhân chứng đến nơi an toàn"),
    t("Feed the families on the quay", "Lo bữa ăn cho các gia đình ven bến"),
    t("Get the prisoners to sanctuary", "Đưa tù nhân tới nơi trú ẩn"),
  ][s.topic];
function resolve(s: State, pay: boolean) {
  const c = hero(s),
    p = preview(s),
    q = issues[s.topic],
    other = s.people[s.contact];
  s.refused = !pay;
  s.spent |= s.mask;
  s.used.push(...namesOf(s, s.mask));
  let report: string[] = [];
  if (pay) {
    s.marks++;
    report.push(
      [
        t(
          "A heavy price. The way opens.",
          "Cái giá thật đắt, nhưng đường đã thông.",
        ),
        t(
          "You make a promise. Someone will collect.",
          "Bạn đã hứa. Sẽ có người đến đòi.",
        ),
        t("No strings attached.", "Mọi chuyện êm xuôi, không kèm điều kiện."),
        t(
          "Someone in the crowd takes your side.",
          "Có người trong đám đông đứng về phía bạn.",
        ),
      ][p.rank],
    );
    if (p.rank < 2) {
      c.favors -= 2 - p.rank;
      s.secrets.push({ from: c.id, to: other.id, fact: p.price });
      if (p.danger) s.dead = true;
    }
    if (p.rank === 3) {
      s.support++;
      c.favors++;
    }
    if (p.pair) {
      s.support++;
      c.ally = other.id;
      s.notes.push(p.impact);
      if (p.pairId === "35") unlock(s, "Shrine keepers");
      report.push(
        p.impact +
          ". " +
          other.name +
          t(" will remember your part in it.", " sẽ nhớ việc bạn đã làm."),
      );
      if (s.topic === 0 && p.pairId === "03") unlock(s, "Amnesty");
    }
  } else
    report.push(
      t(
        "You walk away. The price goes unpaid and the opportunity slips through your fingers.",
        "Bạn quay đi. Chẳng mất gì ngoài cơ hội vừa tuột khỏi tay.",
      ),
    );
  if (s.dead && !s.step) {
    s.won = false;
    report.push(
      t(
        "The letter gets out. You do not. Your petition dies with you.",
        "Lá thư thoát ra ngoài. Còn bạn thì không. Lá đơn cũng chết theo bạn.",
      ),
    );
  } else if (!s.step)
    report.push(
      pay
        ? t("You secure ", "Bạn có được ") + places[s.loc].object + "."
        : t(
            "You reach the next meeting empty-handed.",
            "Bạn đến cuộc hẹn tiếp theo với hai bàn tay trắng.",
          ),
    );
  if (s.step && s.act === 0) {
    const rival = s.favored === 1 ? 0 : 1;
    s.owners[s.topic] = pay ? s.favored : rival;
    report.push(
      q.news[s.owners[s.topic]] +
        ". " +
        (pay
          ? t(
              "The statement carries the vote.",
              "Lời khai đã thuyết phục được hội đồng.",
            )
          : t(
              "The council rules without your statement.",
              "Hội đồng phán quyết mà không có lời khai của bạn.",
            )),
    );
    s.notes.push(q.news[s.owners[s.topic]]);
  } else if (s.step && s.act === 1) {
    if (pay) {
      s.support++;
      report.push(
        t(
          "A second name goes on your petition. The crowd will stand with you.",
          "Đơn kiến nghị có thêm chữ ký thứ hai. Đám đông đứng về phía bạn.",
        ),
      );
    } else
      report.push(
        t(
          "Your petition comes back with a blank line where a name should be.",
          "Đơn kiến nghị được trả lại. Dòng dành cho chữ ký vẫn bỏ trống.",
        ),
      );
  } else if (s.step && s.act === 2) {
    s.won =
      pay && s.marks >= 3 && (s.alternative || s.owners[s.topic] === s.favored);
    report.push(
      s.won
        ? t(
            "The vote goes your way. You did it — ",
            "Bạn thắng cuộc bỏ phiếu. Bạn đã làm được điều mình muốn — ",
          ) +
            s.aim.toLowerCase() +
            "."
        : pay && !s.alternative && s.owners[s.topic] !== s.favored
          ? t(
              "The first ruling stands. Without testimony the petition has no force.",
              "Phán quyết đầu tiên vẫn có hiệu lực. Thiếu lời khai, đơn kiến nghị không có giá trị.",
            )
          : pay
            ? t(
                "The final motion passes, but too few signatures survived the day.",
                "Đề nghị cuối cùng được thông qua, nhưng đến cuối ngày chẳng còn đủ chữ ký.",
              )
            : t(
                "The last bell rings. The chair closes your case.",
                "Hồi chuông cuối vang lên. Chủ tọa khép hồ sơ của bạn.",
              ),
    );
  }
  s.result = report.join(" ");
  s.phase = "result";
}
function unlock(s: State, u: string) {
  if (!s.unlocks.includes(u)) s.unlocks.push(u);
}
function settle(s: State) {
  const c = hero(s),
    day = s.history.length + 1,
    q = issues[s.topic];
  c.played = day;
  if (s.dead) c.dead = day;
  const other = (s.topic + 1 + (day % 2)) % 3;
  const survivors = s.people.filter((a) => a.played && !a.dead && a !== c);
  const mover = survivors.length
    ? survivors[random(s, survivors.length)]
    : null;
  const league = s.unlocks.includes("Lantern League") && day % 3 === 0;
  const patron = league ? 0 : (mover?.legacy ?? (s.owners[other] + 1) % 3);
  const side = s.alternative ? 2 : s.favored;
  s.power[side] += Number(s.won) + Number(s.support >= 2);
  s.power[patron] += mover
    ? 1 +
      Number(mover.traits.some((t) => t % 3 === other)) +
      Number(mover.favors > 0)
    : 1;
  const before = s.owners[other];
  const challenger = before === patron ? (patron + 1) % 3 : patron;
  const defended = s.power[before] > s.power[challenger] + 2 && day % 3 !== 0;
  if (!defended) s.owners[other] = challenger;
  if (s.owners[0] === 1) unlock(s, "Night pilots");
  if (s.support >= 2 || day >= 3) unlock(s, "Solidarity");
  if (s.support >= 3 || s.unlocks.includes("Amnesty"))
    unlock(s, "Lantern League");
  if (s.unlocks.includes("Lantern League") && s.loc === 1 && s.marks >= 3)
    s.power[0]++;
  if (c.favors < 0) unlock(s, "Debt collectors");
  const change = league
    ? t(
        "The Lantern League lit up the waterfront in support of the Free Hands.",
        "Hội Đèn Lồng thắp sáng cả bờ sông để ủng hộ Hội Tay Trắng.",
      )
    : defended
      ? t(
          "The incumbents beat back a challenge.",
          "Phe đương quyền đã giữ được ghế.",
        )
      : mover
        ? `${mover.name} ${t("used", "dùng tài")} ${traitName(mover.traits[0])} ${t("to campaign for", "để vận động cho")} ${factions[patron]}. ${before === patron ? t("Opponents rallied.", "Phe đối lập tập hợp lực lượng.") : t("The vote carried.", "Đề nghị được thông qua.")}`
        : t(
            "While the council sat, a second vote took place.",
            "Trong lúc hội đồng họp, một cuộc bỏ phiếu khác đã diễn ra.",
          );
  s.history.push({
    title: q.news[s.owners[s.topic]],
    body: `${c.name} ${s.won ? t("won a petition to", "đã thuyết phục được hội đồng") : t("lost a petition to", "đã thất bại khi kiến nghị")} ${s.aim.toLowerCase()}. ${s.notes.includes(pairs["03"][1]) ? t("The crew’s fines were struck from the books.", "Tiền phạt của đội lái phà đã được xóa khỏi sổ.") : ""}`,
    elsewhere: change + " " + issues[other].news[s.owners[other]] + ".",
    obituary: s.dead
      ? `${t("In memoriam", "Tưởng niệm")} · ${c.name}, ${c.role.toLowerCase()}`
      : "",
    legacy: c.legacy >= 0 ? motives[c.legacy] : "",
  });
  if (c.favors < 0 && !s.dead) s.people[s.contact].favors++;
  const available = s.people.filter((a) => !a.played);
  while (available.length < 3) {
    add(s);
    available.push(s.people.at(-1)!);
  }
  const next = available.slice(0, 3);
  if (day === 1 && s.owners[0] !== 1 && !next.some((a) => a.job === 1))
    next[next[1].job === 3 ? 0 : 1] = available.find((a) => a.job === 1)!;
  const returning = survivors.find(
    (a) =>
      day - a.played >= 4 &&
      a.legacy === before &&
      a.traits.length <= 4 &&
      !defended,
  );
  if (day % 5 === 0 && returning) next[2] = returning;
  if (s.unlocks.includes("Solidarity"))
    for (const a of next)
      if (!a.played && a.id >= 4 && a.id % 3 === 1) a.dice[1] = 6;
  s.roster = next.map((a) => a.id);
  s.phase = "end";
}
export function choices(s: State): string[] {
  switch (s.phase) {
    case "paper":
      return s.roster.map((i) => "play" + i);
    case "map":
      return leads(s).map((i) => "go" + i);
    case "scene":
      return masks(s).map((i) => "use" + i);
    case "preview":
      return preview(s).rank < 2 ? ["pay", "refuse", "back"] : ["pay", "back"];
    case "result":
      return ["continue"];
    case "trait":
      return [0, 1, 2]
        .map((i) => "take" + i)
        .concat(s.act === 0 ? ["switch"] : []);
    case "end":
      return ["paper"];
  }
}
export function act(s: State, key: string) {
  if (!choices(s).includes(key))
    throw Error(t("Invalid or stale choice", "Lựa chọn không còn hợp lệ."));
  const n = Number(key.match(/\d+$/)?.[0]);
  switch (s.phase) {
    case "paper": {
      s.actor = n;
      const c = hero(s);
      s.topic = topicFor(s, c);
      s.favored = [0, 1, 2, 0][c.job];
      s.contact =
        s.people.find((a) => a.id !== n && !a.dead && a.id === c.ally)?.id ??
        s.roster.find((i) => i !== n)!;
      s.aim = objective(s, c);
      s.alternative = s.dead = s.won = false;
      s.marks = s.act = 0;
      s.support = Number(c.ally >= 0 && !s.people[c.ally].dead);
      s.used = [];
      s.notes = [];
      s.result = "";
      beginAct(s);
      break;
    }
    case "map":
      s.loc = n;
      s.phase = "scene";
      break;
    case "scene":
      s.mask = n;
      s.phase = "preview";
      break;
    case "preview":
      if (key === "back") s.phase = "scene";
      else resolve(s, key === "pay");
      break;
    case "result":
      if (s.dead) settle(s);
      else if (s.step) s.phase = "trait";
      else {
        s.step = 1;
        s.phase = "scene";
      }
      break;
    case "trait":
      if (key === "switch") {
        s.alternative = !s.alternative;
        s.aim = s.alternative ? alternate(s) : objective(s, hero(s));
        break;
      }
      if (s.act === 2) {
        hero(s).legacy = n;
        settle(s);
      } else {
        hero(s).traits.push(offers(s)[n]);
        s.act++;
        beginAct(s);
      }
      break;
    case "end":
      s.phase = "paper";
      break;
  }
}
