// Grimdark redesign of the 5 Notables: angular silhouettes, armour, scars, tatters, smoke.
// Each keeps one absurd comedy hook as contrast (broom crest, undead duck, skull lute, reading glasses, polite mimic).
import { THEME, setTheme, piece as pc, P, part, figure, eye, line, mix, dk, lt, useRim } from "./paper.js";
const EMBER = "rgb(255,150,60)", RUNE = "rgb(190,120,255)", BONE = "#d8d0bc";
const hem = (xa, xb, y, n, d) => { const o = []; for (let i = 0; i <= n; i++) o.push([+(xa + (xb - xa) * i / n).toFixed(1), y + (i % 2 ? d * (.45 + (i * 37 % 5) / 7) : 0)]); return o; };
const glow = (cx, cy, rx, ry, c, o = .5) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx * 2}" ry="${ry * 2}" fill="${c}" opacity="${o * .35}"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`;
const mirror = pts => pts.map(([x, y]) => [120 - x, y]);
const wisp = (x, y, n = 3) => Array.from({ length: n }, (_, i) => `<circle cx="${x + i * 5}" cy="${y - i * 6}" r="${3 + i * 1.4}" fill="rgb(70,60,100)" opacity="${.55 - i * .12}"/>`).join("");

export const GRIM = {};

GRIM.reginald = { variants: [
  { name: "Thép đen", metal: "#5a6270", cloth: "#7a1f2b", rust: "#a8572b", skin: "#c9a58a" },
  { name: "Đồng gỉ", metal: "#6e5a46", cloth: "#2f4a3a", rust: "#b8742e", skin: "#c9a58a" },
  { name: "Xương tro", metal: "#7a7f8a", cloth: "#3a2f5a", rust: "#8a5a3a", skin: "#bda898" } ],
  draw(p) {
    const mD = dk(p.metal, .35), mL = lt(p.metal, .25), spike = (pts, c = mL) => pc(P.poly(pts), c, { sw: 1.6 });
    return [
      pc(P.poly([[44, 62], [78, 62], [86, 100], ...hem(92, 28, 134, 8, 14), [32, 100]]), p.cloth, { deco: `<path d="M54,70 l-6,60 M66,70 l2,64 M76,76 l8,52" stroke="${dk(p.cloth, .4)}" stroke-width="2" fill="none"/>` }),
      pc(P.poly([[46, 108], [58, 108], [57, 134], [61, 148], [38, 148], [44, 134]]), mD), pc(P.poly([[62, 108], [74, 108], [76, 134], [82, 148], [59, 148], [63, 134]]), mD),
      spike([[44, 120], [36, 124], [45, 130]]), spike([[76, 120], [84, 124], [75, 130]]),
      part("armL", pc(P.poly([[28, 70], [40, 66], [40, 98], [30, 100]]), mD) + pc(P.poly([[6, 86], [26, 76], [36, 86], [33, 112], [20, 132], [7, 110]]), mD, { deco: `<path d="M9,88 L24,80 L33,88 L30,110 L20,127 L10,108Z" fill="${p.cloth}"/><path d="M20,92 v22" stroke="#8a6a3a" stroke-width="3" stroke-linecap="round"/><path d="M13,114 l7,-6 8,6 -3,8 h-9z" fill="${p.rust}"/><path d="M12,92 l8,10 M30,96 l-7,6" stroke="#0b0714" stroke-width="1.4" opacity=".7"/>` }), "60% 0%"),
      pc(P.poly([[40, 62], [80, 62], [78, 90], [72, 112], [48, 112], [42, 90]]), p.metal, { deco: `<path d="M60,62 V112" stroke="${mD}" stroke-width="2.4"/><path d="M48,70 l12,18 M70,72 l-6,14" stroke="#0b0714" stroke-width="1.4" opacity=".6"/><circle cx="50" cy="96" r="2" fill="${mD}"/><circle cx="70" cy="96" r="2" fill="${mD}"/><circle cx="52" cy="78" r="6" fill="${p.rust}" opacity=".55"/>` }),
      pc(P.poly([[53, 98], [67, 98], [69, 126], ...hem(69, 51, 126, 4, 9)]), p.cloth),
      pc(P.rr(40, 102, 40, 7, 2), "#3a2a22", { deco: `<circle cx="60" cy="105.5" r="4.4" fill="${BONE}"/>` }),
      spike([[26, 66], [40, 56], [48, 70], [38, 80], [28, 78]], p.metal), spike([[28, 62], [22, 46], [36, 58]]), spike([[38, 58], [38, 42], [46, 56]]),
      spike(mirror([[26, 66], [40, 56], [48, 70], [38, 80], [28, 78]]), p.metal), spike(mirror([[28, 62], [22, 46], [36, 58]])),
      part("armR", pc(P.poly([[80, 66], [93, 72], [94, 98], [83, 100], [82, 82]]), mD) + pc(P.ell(88, 102, 6, 6), mD) +
        pc(P.poly([[87, 101], [94, 101], [95, 52], [92, 46], [96, 40], [92, 30], [89, 38], [86, 50]]), "#c9d0d8", { deco: `<path d="M90,100 V34" stroke="#8a929c" stroke-width="1.6"/>` }) + pc(P.poly([[78, 100], [104, 98], [100, 104], [82, 105]]), p.rust) + pc(P.rr(87, 105, 6, 11, 2), "#3a2a22"), "30% 8%"),
      pc(P.poly([[56, 26], [50, 6], [60, 18], [64, 2], [68, 18], [76, 8], [68, 28]]), p.cloth),
      pc(P.poly([[44, 34], [28, 18], [22, 2], [34, 12], [48, 26]]), BONE, { sw: 1.6 }), pc(P.poly(mirror([[44, 34], [28, 18], [22, 2], [34, 12], [48, 26]])), BONE, { sw: 1.6 }),
      pc(P.poly([[46, 26], [74, 26], [80, 44], [76, 62], [64, 68], [56, 68], [44, 62], [40, 44]]), p.metal, { deco: `<path d="M52,28 l-3,14 M64,26 l6,22" stroke="#0b0714" stroke-width="1.4" opacity=".55"/><rect x="40" y="43" width="40" height="9" fill="#08050f"/>` }),
      eye(53, 47.5, 2), eye(67, 47.5, 2),
      pc(P.poly([[49, 68], [60, 62], [71, 68], [66, 78], [60, 72], [54, 78]]), "#e8e2d4", { sw: 1.6 }),
    ].join("");
  } };

GRIM.griselda = { variants: [
  { name: "Tím mực", robe: "#3b2756", hat: "#2a1c40", trim: "#b8903a", hair: "#9a98a8", skin: "#cdbfd0", book: "#3a1f3a" },
  { name: "Xanh mục", robe: "#1f4a4a", hat: "#16343a", trim: "#9ab08a", hair: "#b8b4a0", skin: "#c4cfc6", book: "#2a2a3a" },
  { name: "Đỏ máu", robe: "#5a1f2f", hat: "#3a1220", trim: "#c8a05a", hair: "#a89aa0", skin: "#d8c4c0", book: "#1f1f2e" } ],
  draw(p) {
    return [
      pc(P.poly([[44, 52], [34, 64], [34, 84], [44, 74]]), p.hair), pc(P.poly([[76, 52], [86, 64], [86, 84], [76, 74]]), p.hair),
      pc(P.poly([[44, 68], [76, 68], [88, 100], [97, 146], ...hem(97, 22, 146, 10, 11), [30, 100]]), p.robe, { deco: `<path d="M50,90 l-10,56 M70,86 l6,60 M60,86 v62" stroke="${dk(p.robe, .45)}" stroke-width="2" fill="none"/><path d="M26,140 h72" stroke="${p.trim}" stroke-width="2" stroke-dasharray="6 4"/>` + [[36, 128], [58, 134], [82, 128]].map(([x, y]) => `<path d="${P.star(x, y, 4, 1.6, 4)}" fill="${RUNE}"/>`).join("") }),
      pc(P.poly([[46, 70], [74, 70], [70, 80], [60, 76], [50, 80]]), BONE, { sw: 1.4 }),
      part("armR", pc(P.poly([[72, 68], [84, 74], [98, 56], [90, 50]]), dk(p.robe, .15), { deco: "" }) + pc(P.poly([[92, 56], [102, 50], [104, 44], [100, 46], [98, 40], [95, 46], [90, 50]]), p.skin, { sw: 1.4 }), "10% 90%"),
      part("book", pc(P.poly([[38, 92], [82, 92], [84, 122], [36, 122]]), p.book, { deco: `<path d="M38,100 h46 M38,114 h46" stroke="#8a8a96" stroke-width="2" stroke-dasharray="3 2"/>` + glow(60, 107, 8, 5, RUNE, .9) + `<ellipse cx="60" cy="107" rx="8" ry="5" fill="none" stroke="#0b0714" stroke-width="1.6"/><ellipse cx="60" cy="107" rx="2.2" ry="4" fill="#0b0714"/><rect x="78" y="104" width="6" height="8" fill="${p.trim}"/>` }) + wisp(44, 90), "50% 50%"),
      pc(P.poly([[34, 72], [44, 70], [48, 96], [38, 100]]), dk(p.robe, .15)),
      part("duck", pc(P.ell(34, 70, 8.5, 5.8), "#d8c96a", { deco: `<path d="M30,66 l5,8 M35,66 l-5,8" stroke="#3a2a22" stroke-width="1.4"/>` }) + pc(P.ell(29, 62, 4.6, 4.8), "#d8c96a") + pc(P.poly([[25, 62], [19, 64], [25, 66]]), "#c8702a", { sw: 1.4 }) + glow(29, 61, 1.4, 1.4, "rgb(255,60,60)", 1), "50% 100%"),
      pc(P.poly([[48, 40], [72, 40], [74, 58], [66, 70], [54, 70], [46, 58]]), p.skin, { deco: `<path d="M54,70 v-4 M60,70 v-4 M66,70 v-4" stroke="#3a2a36" stroke-width="1.2"/>` }),
      `<path d="M52,67 h16" stroke="#3a2a36" stroke-width="1.8"/>`,
      glow(54, 54, 6.5, 6.5, RUNE, .8), glow(67, 54, 6.5, 6.5, RUNE, .8),
      `<circle cx="54" cy="54" r="7.4" fill="none" stroke="#08050f" stroke-width="2.4"/><circle cx="67" cy="54" r="7.4" fill="none" stroke="#08050f" stroke-width="2.4"/><path d="M61,54 h-0.5" stroke="#08050f" stroke-width="2.4"/>`,
      `<circle cx="54" cy="54" r="1.8" fill="#08050f"/><circle cx="67" cy="54" r="1.8" fill="#08050f"/>`,
      pc(P.poly([[26, 42], [44, 36], [76, 36], [94, 42], [84, 46], [78, 43], [70, 48], [62, 44], [54, 49], [46, 44], [38, 48]]), p.hat),
      pc(P.poly([[44, 40], [76, 40], [70, 22], [76, 12], [66, 0], [58, 4], [60, 10], [54, 24]]), p.hat, { deco: `<path d="M50,32 l8,-10 M64,28 l-2,-14" stroke="#0b0714" stroke-width="1.4" opacity=".6"/>` }),
      pc(P.rr(44, 33, 33, 7, 1.5), p.trim, { deco: `<circle cx="60" cy="36.5" r="3.4" fill="${BONE}"/>` }),
    ].join("");
  } };

GRIM.bardolph = { variants: [
  { name: "Mận đêm", coat: "#4a2a5a", trim: "#c8a04a", hat: "#1f1630", skin: "#cdb8a8", bone: "#d8d0bc", feather: "#14101f" },
  { name: "Đỏ than", coat: "#6a2430", trim: "#d8b060", hat: "#251a1a", skin: "#c8b09a", bone: "#d0c8b4", feather: "#1a1214" },
  { name: "Lam sương", coat: "#2a3f5f", trim: "#a8c0c8", hat: "#14202a", skin: "#bfc4c8", bone: "#dcd8c8", feather: "#101820" } ],
  draw(p) {
    const spk = (x, y, d = 1) => pc(P.poly([[x, y], [x + 3 * d, y - 9], [x + 6 * d, y]]), "#9aa2ac", { sw: 1.2 });
    return [
      pc(P.poly([[40, 66], [80, 66], [86, 108], [92, 138], ...hem(92, 28, 138, 9, 12), [34, 108]]), p.coat, { deco: `<path d="M60,66 V140" stroke="${p.trim}" stroke-width="2.4" stroke-dasharray="5 3"/><path d="M44,100 l-6,38 M76,98 l8,40" stroke="${dk(p.coat, .4)}" stroke-width="2"/>` }),
      pc(P.poly([[46, 112], [58, 112], [56, 138], [60, 148], [38, 148], [44, 138]]), "#241a2e"), pc(P.poly([[62, 112], [74, 112], [76, 138], [82, 148], [60, 148], [64, 138]]), "#241a2e"),
      pc(P.poly([[40, 64], [32, 48], [48, 60]]), p.coat), pc(P.poly(mirror([[40, 64], [32, 48], [48, 60]])), p.coat),
      part("armL", pc(P.poly([[42, 70], [30, 78], [30, 100], [42, 100], [46, 84]]), p.coat) + pc(P.poly([[28, 88], [44, 88], [44, 100], [28, 100]]), "#3a3446") + spk(30, 88) + spk(38, 88), "80% 10%"),
      part("lute", `<g transform="translate(70 98) rotate(-38)">${pc(P.rr(10, -3, 34, 5, 1.5), "#2a1f2e", { sw: 1.4 })}${pc(P.poly([[42, -7], [52, -4], [52, 4], [42, 7]]), "#2a1f2e", { sw: 1.4 })}${pc(P.poly([[-13, -4], [-9, -12], [3, -14], [12, -8], [13, 4], [8, 10], [-6, 10], [-12, 6]]), p.bone, { sw: 1.8, deco: `<ellipse cx="-3" cy="-1" rx="4" ry="3.6" fill="#08050f"/><ellipse cx="7" cy="0" rx="3" ry="3.2" fill="#08050f"/>${glow(-3, -1, 1.8, 1.8, EMBER, 1)}${glow(7, 0, 1.4, 1.4, EMBER, 1)}<path d="M-6,8 v4 M-1,8 v4 M4,8 v4" stroke="#08050f" stroke-width="1.4"/>` })}<path d="M10,-0.5 H48" stroke="${EMBER}" stroke-width="1" opacity=".8"/></g>`, "20% 80%"),
      part("armR", pc(P.poly([[76, 70], [90, 78], [88, 100], [76, 100], [74, 84]]), p.coat) + pc(P.poly([[74, 90], [90, 90], [90, 102], [74, 102]]), "#3a3446") + spk(76, 90) + spk(84, 90), "20% 10%"),
      pc(P.poly([[48, 40], [72, 40], [75, 56], [66, 70], [54, 70], [45, 56]]), p.skin, { deco: `<path d="M64,44 l8,18" stroke="#6a2a2a" stroke-width="1.8"/><path d="M66,48 l-3,2 M68,53 l-3,2" stroke="#6a2a2a" stroke-width="1.2"/>` }),
      eye(66, 54, 2.2), pc(P.poly([[47, 48], [58, 46], [58, 59], [48, 58]]), "#08050f", { sw: 1.4 }), `<path d="M47,50 L72,42" stroke="#08050f" stroke-width="1.8"/>`,
      pc(P.poly([[49, 62], [60, 67], [71, 62], [68, 69], [60, 72], [52, 69]]), "#f2ecdc", { sw: 1.4, deco: `<rect x="56" y="64" width="4" height="5" fill="#e8b830"/><path d="M52,62 v6 M64,62 v6 M68,62 v5" stroke="#08050f" stroke-width="1"/>` }),
      pc(P.poly([[48, 60], [40, 64], [46, 66], [56, 61]]), "#2a1f2e", { sw: 1.2 }), pc(P.poly([[72, 60], [80, 64], [74, 66], [64, 61]]), "#2a1f2e", { sw: 1.2 }),
      pc(P.poly([[72, 38], [90, 34], [104, 16], [108, 2], [100, 14], [88, 24], [74, 32]]), p.feather, { deco: `<path d="M76,34 L104,6" stroke="rgb(190,120,255)" stroke-width="1.2" opacity=".8"/>` }),
      pc(P.poly([[24, 46], [40, 42], [80, 42], [96, 46], [80, 48], [40, 48]]), p.hat),
      pc(P.poly([[44, 44], [46, 26], [60, 22], [74, 26], [76, 44]]), p.hat, { deco: `<rect x="40" y="36" width="42" height="6" fill="${p.trim}"/><circle cx="60" cy="39" r="2.6" fill="${BONE}"/>` }),
    ].join("");
  } };

GRIM.hilda = { variants: [
  { name: "Rồng than", scale: "#3a4a42", plate: "#6a5a40", wing: "#4a2a3a", horn: "#cfc6b0", ledger: "#3a2a2a" },
  { name: "Rồng huyết", scale: "#5a2a30", plate: "#7a5a3a", wing: "#2a1f3a", horn: "#d8cfba", ledger: "#2a2a3a" },
  { name: "Rồng băng", scale: "#2f4a5a", plate: "#8a8a7a", wing: "#3a3a5a", horn: "#e0e0d4", ledger: "#3a2f2a" } ],
  draw(p) {
    const sD = dk(p.scale, .3), claw = (x, y) => [0, 6, 12].map(i => `<path d="M${x + i},${y} l2,8 l2,-8z" fill="${BONE}" stroke="#08050f" stroke-width="1"/>`).join("");
    return [
      part("wing", pc(P.poly([[58, 90], [20, 28], [30, 44], [32, 18], [42, 42], [52, 14], [56, 44], [68, 34], [68, 70]]), p.wing, { deco: `<path d="M58,90 L22,30 M58,90 L34,22 M58,90 L52,16 M58,90 L68,36" stroke="${BONE}" stroke-width="1.8" fill="none"/><path d="M40,56 l4,6 -5,4z" fill="#08050f" opacity=".6"/>` }), "90% 100%"),
      part("tail", pc(P.poly([[46, 126], [20, 132], [4, 112], [10, 90], [22, 100], [20, 114], [34, 114], [48, 106]]), p.scale) + pc(P.poly([[10, 88], [0, 100], [18, 98]]), p.horn, { sw: 1.6 }) + [[14, 108], [26, 118]].map(([x, y]) => pc(P.poly([[x, y], [x - 4, y - 10], [x + 5, y - 5]]), p.horn, { sw: 1.2 })).join(""), "100% 60%"),
      pc(P.poly([[38, 118], [38, 98], [56, 74], [84, 76], [97, 100], [92, 130], [72, 142], [48, 138]]), p.scale, { deco: `<path d="M50,92 l8,6 -4,8 M84,88 l-4,10" stroke="${EMBER}" stroke-width="1.6" fill="none" opacity=".85"/><path d="M42,112 l8,-4 M88,118 l-8,-6" stroke="#08050f" stroke-width="1.4" opacity=".6"/>` }),
      pc(P.poly([[50, 138], [64, 134], [64, 148], [46, 148]]), sD) + claw(47, 142), pc(P.poly([[70, 134], [86, 138], [90, 148], [70, 148]]), sD) + claw(72, 142),
      pc(P.poly([[58, 86], [84, 88], [88, 112], [80, 134], [64, 134], [56, 110]]), p.plate, { deco: glow(72, 112, 12, 16, EMBER, .75) + [96, 106, 116, 126].map(y => `<path d="M56,${y} l32,3" stroke="#08050f" stroke-width="2" opacity=".75"/>`).join("") }),
      [0, 1, 2, 3, 4].map(i => pc(P.poly([[42 + i * 7, 88 - i * 5], [48 + i * 7, 74 - i * 5], [52 + i * 7, 88 - i * 5]]), p.horn, { sw: 1.4 })).join(""),
      part("ledger", pc(P.rr(86, 88, 28, 34, 2), p.ledger, { deco: `<rect x="86" y="88" width="5" height="34" fill="#08050f" opacity=".5"/><rect x="86" y="100" width="28" height="4" fill="#6a6a72"/><circle cx="104" cy="110" r="5" fill="#a8222a"/>` }) + `<path d="M114,100 q8,8 0,18" stroke="#6a6a72" stroke-width="2" fill="none"/>` + pc(P.poly([[80, 98], [92, 96], [92, 112], [82, 114]]), p.scale), "30% 50%"),
      pc(P.poly([[60, 58], [76, 46], [92, 56], [110, 66], [108, 80], [90, 82], [72, 80], [62, 72]]), p.scale, { deco: `<path d="M80,52 l8,14 M84,50 l8,14" stroke="#08050f" stroke-width="1.6" opacity=".7"/><path d="M76,78 l3,6 3,-6 3,6 3,-6 3,6 3,-6" stroke="${BONE}" stroke-width="1.6" fill="none"/>` }),
      pc(P.poly([[68, 52], [58, 32], [46, 20], [50, 34], [62, 48]]), p.horn, { sw: 1.6 }), pc(P.poly([[78, 48], [74, 30], [66, 14], [70, 30], [82, 46]]), p.horn, { sw: 1.6 }),
      glow(79, 62, 5.4, 4.2, "rgb(255,190,60)", 1) + `<ellipse cx="80" cy="62" rx="1.5" ry="4.2" fill="#08050f"/>`,
      `<path d="M72,54 L88,60" stroke="#08050f" stroke-width="2.8"/>`,
      `<path d="M85,64 a7,7 0 0 0 10,6 L95,64Z" fill="rgb(255,255,255)" fill-opacity=".25" stroke="#08050f" stroke-width="2"/>`,
      part("smoke", wisp(108, 70, 4), "0% 100%"),
    ].join("");
  } };

GRIM.chester = { variants: [
  { name: "Gỗ mục", wood: "#5a3a26", iron: "#4a4e58", mouth: "#3a1030", tongue: "#a8324a", lid: "#2a1a14" },
  { name: "Gỗ ma", wood: "#403a68", iron: "#5a6070", mouth: "#220f3a", tongue: "#8a3a8a", lid: "#1c1838" },
  { name: "Gỗ nấm", wood: "#4a5a30", iron: "#4a4e48", mouth: "#2a1a10", tongue: "#9a3a3a", lid: "#1f2a14" } ],
  draw(p) {
    const wD = dk(p.wood, .35), tooth = (x, y, w, h, up) => P.poly([[x, y], [x + w, y], [x + w / 2 + (x % 3 - 1), y + (up ? -h : h)]]);
    const upper = [30, 38, 47, 56, 66, 75, 83].map((x, i) => tooth(x, 86, 9, 8 + (i * 7 % 6), false)).join("");
    const lower = [32, 41, 51, 60, 70, 79].map((x, i) => tooth(x, 98, 9, 8 + (i * 5 % 7), true)).join("");
    return [
      `<path d="M30,120 v30 M90,126 v26" stroke="#6a6a72" stroke-width="2" stroke-dasharray="3 3"/>`,
      pc(P.poly([[32, 130], [52, 130], [54, 148], [28, 148]]), wD) + claw5(34, 144), pc(P.poly([[66, 130], [88, 130], [92, 148], [64, 148]]), wD) + claw5(68, 144),
      part("lid", pc(P.poly([[24, 30], [96, 30], [98, 88], [22, 88]]), p.wood, { deco: `<rect x="22" y="30" width="76" height="10" fill="${p.iron}"/><path d="M32,48 L88,48 L92,84 L28,84Z" fill="${p.lid}"/>` + [0, 1].map(i => `<path d="${P.poly([[28 + i * 58, 30], [34 + i * 58, 20], [40 + i * 58, 30]])}" fill="${p.iron}" stroke="#08050f" stroke-width="1.4"/>`).join("") }) +
        eye(42, 62, 4.4) + eye(60, 56, 4.8) + eye(78, 62, 4.4) + line("M34,50 L50,58 M70,50 L86,56 M52,48 L66,52", "#08050f", 3) +
        pc(upper, "#e0d8c0", { sw: 1.4, lip: false }), "50% 100%"),
      pc(P.poly([[30, 86], [90, 86], [90, 100], [30, 100]]), p.mouth, { sw: 1.4, lip: false, deco: `<circle cx="74" cy="94" r="4" fill="${BONE}"/><circle cx="72" cy="93" r="1" fill="#08050f"/><circle cx="76" cy="93" r="1" fill="#08050f"/>` }),
      part("tongue", pc(P.poly([[50, 92], [70, 92], [72, 112], [64, 126], [56, 112]]), p.tongue, { deco: `<path d="M61,94 v26" stroke="#08050f" stroke-width="1.4" opacity=".6"/>` }) + `<path d="M58,124 v8" stroke="rgb(190,120,255)" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`, "50% 0%"),
      pc(P.poly([[24, 98], [96, 98], [98, 136], [22, 136]]), p.wood, { deco: `<path d="M24,114 h72 M24,126 h72" stroke="${wD}" stroke-width="2"/><rect x="38" y="98" width="10" height="38" fill="${p.iron}"/><rect x="72" y="98" width="10" height="38" fill="${p.iron}"/>` + [104, 118, 130].map(y => `<path d="M43,${y} l-3,-5 6,0z M77,${y} l-3,-5 6,0z" fill="#9aa2ac"/>`).join("") + `<path d="M28,104 l10,14 M92,108 l-8,12" stroke="#08050f" stroke-width="1.4" opacity=".5"/>` }),
      pc(P.poly([[52, 102], [68, 102], [68, 120], [52, 120]]), p.iron, { deco: `<circle cx="60" cy="109" r="2.8" fill="#08050f"/><path d="M60,110 v6" stroke="#08050f" stroke-width="2"/>` }),
      pc(lower, "#e0d8c0", { sw: 1.4, lip: false }),
      pc(P.poly([[88, 104], [96, 100], [100, 112], [92, 116]]), "#8a8a92", { sw: 1.4 }),
    ].join("");
    function claw5(x, y) { return [0, 7, 14].map(i => `<path d="M${x + i},${y} l2,8 l2,-8z" fill="${BONE}" stroke="#08050f" stroke-width="1"/>`).join(""); }
  } };

export const GRIM_NAMES = { reginald: "Tướng giữ cổng, khiên có hình cây chổi", griselda: "Phù thủy sách cấm, vịt xác sống trên vai", bardolph: "Nhạc sĩ lang thang, đàn lute hình đầu lâu", hilda: "Rồng chủ nhà, đeo kính đọc sổ nợ", chester: "Rương mimic, lịch sự đến phát sợ" };
export function drawGrim(key, variant = 0, opts = {}) {
  const c = GRIM[key];
  useRim(opts.flip);
  const t = THEME; setTheme("dark");   // grimdark figures always render with rim light + glowing eyes, so they read on Day and Night fields
  try { return figure(c.draw(c.variants[variant % c.variants.length]), { id: key, ...opts }); } finally { setTheme(t); }
}
