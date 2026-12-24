// Side-view battle sprites (profile, facing right; enemies are mirrored by figure({flip})).
// Palettes and props follow the painted portraits: Reginald's broom shield, Griselda's mallard duck with glowing eyes,
// Bardolph's floppy hat with a red feather and wooden lute, Hilda's glasses and leather coat, Chester's tongue and bow tie.
import { THEME, setTheme, setNightTune, piece as pc, P, part, figure, eye, line, mix, dk, lt, useRim } from "./paper.js";
const EMBER = "rgb(255,150,60)", RUNE = "rgb(190,120,255)", BONE = "#d8d0bc", YEYE = "rgb(255,222,70)";
const hem = (xa, xb, y, n, d) => { const o = []; for (let i = 0; i <= n; i++) o.push([+(xa + (xb - xa) * i / n).toFixed(1), y + (i % 2 ? d * (.45 + (i * 37 % 5) / 7) : 0)]); return o; };
const glow = (cx, cy, r, c, o = .9) => `<circle cx="${cx}" cy="${cy}" r="${r * 2.2}" fill="${c}" opacity="${o * .3}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" opacity="${o}"/>`;
const wisp = (x, y, n = 3) => Array.from({ length: n }, (_, i) => `<circle cx="${x + i * 6}" cy="${y - i * 5}" r="${2.6 + i * 1.3}" fill="rgb(170,170,190)" opacity="${.6 - i * .13}"/>`).join("");
const spikes = (pts, c, sw = 1.2) => pts.map(p => pc(P.poly(p), c, { sw, lip: false })).join("");

export const SIDE = {};

SIDE.reginald = { variants: [
  { name: "Thép xanh rỉ", metal: "#7a9aa2", cloth: "#9a3a3a", rust: "#b8742e", skin: "#c9a58a" },
  { name: "Đồng cũ", metal: "#a08a6a", cloth: "#3f6a52", rust: "#d08a3a", skin: "#c9a58a" },
  { name: "Xương tro", metal: "#98a0ac", cloth: "#5a4a9a", rust: "#a8703a", skin: "#bda898" } ],
  // Silhouette: tallest, horned helm, huge raised sword behind, big kite shield held forward, long ragged cape.
  draw(p) {
    const mD = dk(p.metal, .3), mL = lt(p.metal, .3);
    return [
      pc(P.poly([[52, 64], [44, 62], [28, 86], [10, 126], [18, 138], [26, 130], [34, 142], [44, 132], [54, 136], [56, 108]]), p.cloth),
      pc(P.poly([[46, 108], [58, 108], [56, 134], [54, 148], [36, 148], [42, 134]]), mD),
      pc(P.poly([[58, 108], [72, 108], [74, 134], [84, 148], [54, 148], [60, 134]]), p.metal),
      pc(P.poly([[46, 62], [68, 62], [72, 90], [68, 112], [48, 112], [44, 90]]), p.metal, { deco: `<path d="M50,70 l8,16 M64,76 l-4,12" stroke="#0b0714" stroke-width="1.4" opacity=".55"/><circle cx="52" cy="78" r="6" fill="${p.rust}" opacity=".5"/>` }),
      pc(P.poly([[56, 100], [70, 100], [72, 124], ...hem(72, 55, 124, 4, 9)]), p.cloth),
      pc(P.rr(44, 102, 28, 7, 2), "#3a2a22", { deco: `<circle cx="62" cy="105.5" r="3.6" fill="${BONE}"/>` }),
      part("armR", pc(P.poly([[54, 64], [62, 70], [54, 86], [44, 80]]), mD) + pc(P.ell(47, 82, 6, 6), mD) +
        `<g transform="rotate(-30 47 82)">${pc(P.poly([[44, 80], [50, 80], [52, 12], [48, -2], [44, 12]]), "#dfe6ee", { deco: `<path d="M48,78 V10" stroke="#8a929c" stroke-width="1.6"/><path d="M45,40 l3,3 -3,3z" fill="#0b0714" opacity=".5"/>` })}${pc(P.poly([[36, 80], [58, 80], [58, 85], [36, 85]]), p.rust)}${pc(P.rr(44, 85, 6, 12, 2), "#3a2a22")}</g>`, "40% 30%"),
      pc(P.poly([[52, 64], [64, 56], [72, 66], [66, 76], [54, 76]]), p.metal), spikes([[[56, 60], [52, 42], [64, 56]], [[64, 56], [70, 40], [74, 58]]], mL),
      pc(P.poly([[64, 66], [96, 72], [104, 94], [92, 128], [70, 114], [62, 90]]), mD, { sw: 2.2, deco: `<path d="M69,72 L94,77 L99,94 L89,122 L72,110 L67,90Z" fill="${lt(p.cloth, .1)}"/><path d="M83,80 v32" stroke="#e0c070" stroke-width="3.6" stroke-linecap="round"/><path d="M74,112 l9,-12 9,12 -3,10 h-12z" fill="#d6b45a" stroke="#6a4a2a" stroke-width="1.2"/><path d="M72,84 l10,12 M96,100 l-8,6" stroke="#0b0714" stroke-width="1.4" opacity=".7"/>` }),
      pc(P.poly([[44, 26], [34, 12], [30, 24], [24, 20], [32, 34], [42, 38]]), p.cloth),
      pc(P.poly([[56, 32], [64, 22], [70, 8], [74, 22], [66, 32]]), BONE, { sw: 1.6 }),
      pc(P.poly([[50, 34], [34, 20], [26, 0], [44, 14], [54, 28]]), BONE, { sw: 1.6 }),
      pc(P.poly([[48, 28], [70, 24], [80, 38], [80, 56], [72, 68], [56, 66], [48, 52]]), p.metal, { deco: `<path d="M56,30 l-3,14 M66,28 l6,16" stroke="#0b0714" stroke-width="1.4" opacity=".55"/><rect x="58" y="40" width="26" height="8" fill="#08050f"/>` }),
      eye(72, 44, 2),
      pc(P.poly([[70, 66], [84, 62], [92, 68], [84, 74], [76, 70]]), "#e8e2d4", { sw: 1.6 }),
    ].join("");
  } };

SIDE.griselda = { variants: [
  { name: "Lục đen", robe: "#27362f", trim: "#a8803a", hair: "#6a3a22", skin: "#c9b09a", book: "#5a4a2a", duck: "#7a5a3a" },
  { name: "Tím mực", robe: "#3b2756", trim: "#b8903a", hair: "#2a2030", skin: "#cdbfd0", book: "#3a1f3a", duck: "#6a5a4a" },
  { name: "Đỏ rượu", robe: "#4a1f2a", trim: "#c8a05a", hair: "#8a8a98", skin: "#d8c4c0", book: "#2f2a1f", duck: "#8a6a4a" } ],
  draw(p) {
    return [
      `<g transform="rotate(7 56 148)">`,
      pc(P.poly([[52, 38], [44, 20], [38, 34], [28, 10], [26, 36], [14, 28], [20, 52], [10, 70], [24, 78], [20, 104], [34, 92], [44, 70], [54, 52]]), p.hair),
      pc(P.poly([[52, 66], [68, 66], [74, 100], [86, 146], ...hem(86, 20, 146, 9, 11), [38, 100]]), p.robe, { deco: `<path d="M46,96 l-14,50 M62,90 l6,56 M54,92 l-4,54" stroke="${dk(p.robe, .5)}" stroke-width="2" fill="none"/><path d="M24,140 h64" stroke="${p.trim}" stroke-width="2" stroke-dasharray="6 4"/>` + [[40, 130], [62, 134]].map(([x, y]) => `<path d="${P.star(x, y, 4, 1.6, 4)}" fill="${RUNE}"/>`).join("") }),
      pc(P.poly([[52, 68], [68, 68], [66, 76], [60, 74], [54, 78]]), BONE, { sw: 1.4 }),
      part("armR", pc(P.poly([[58, 72], [72, 80], [86, 96], [80, 102], [64, 88]]), dk(p.robe, .15)) + pc(P.poly([[82, 98], [94, 96], [96, 102], [84, 106]]), p.skin, { sw: 1.4 }), "10% 10%"),
      part("book", pc(P.poly([[66, 86], [94, 78], [98, 104], [70, 112]]), p.book, { deco: `<path d="M70,92 L94,85 M72,102 L96,95" stroke="#cdbf9a" stroke-width="2" stroke-dasharray="3 2"/>` + glow(84, 96, 4, RUNE, .55) }) + wisp(86, 76, 3), "30% 50%"),
      pc(P.poly([[52, 42], [66, 38], [72, 46], [76, 52], [72, 55], [74, 62], [68, 69], [54, 69], [50, 56]]), p.skin, { deco: `<path d="M60,48 l4,10 M56,58 l5,3" stroke="#8a2a2a" stroke-width="1.4"/>` }),
      eye(66, 49, 2), `<path d="M62,45 L72,43" stroke="#08050f" stroke-width="1.8"/><path d="M66,62 h6" stroke="#6a2a2a" stroke-width="1.8"/>`,
      pc(P.poly([[48, 36], [60, 30], [72, 36], [66, 44], [52, 48]]), p.hair),
      part("duck", pc(P.ell(52, 63, 9, 6), p.duck, { deco: `<path d="M44,62 l10,4" stroke="#3a2a1a" stroke-width="1.4"/>` }) + pc(P.poly([[60, 60], [70, 56], [68, 66], [62, 66]]), p.duck, { sw: 1.4 }) + pc(P.ell(66, 54, 4.4, 4.6), "#2f5a3a") + pc(P.poly([[69, 54], [76, 56], [69, 58]]), "#c8702a", { sw: 1.3 }) + glow(66.5, 53.5, 1.5, YEYE, 1), "50% 100%"),
    `</g>`,
    ].join("");
  } };

SIDE.bardolph = { variants: [
  { name: "Ô liu", coat: "#6a6a34", trim: "#c8a04a", hat: "#55553a", skin: "#d4aa84", feather: "#d03a3a", lute: "#d89a44" },
  { name: "Mận đêm", coat: "#6a3a80", trim: "#d8b050", hat: "#3a2a58", skin: "#d8c0aa", feather: "#9a6aff", lute: "#c8803a" },
  { name: "Lam sương", coat: "#3a5a88", trim: "#b8d0d8", hat: "#2a4058", skin: "#c8ccd0", feather: "#ffd24a", lute: "#d08a48" } ],
  // Silhouette: giant floppy hat with long feather, dancing kicked-back leg, flying coat tails, huge diagonal lute.
  draw(p) {
    return [
      pc(P.poly([[50, 112], [60, 112], [48, 128], [36, 134], [28, 126], [34, 122], [42, 118]]), "#33283a"), pc(P.poly([[24, 118], [38, 122], [30, 134], [18, 126]]), "#241a2e"),
      pc(P.poly([[58, 112], [70, 112], [72, 138], [88, 148], [54, 148], [58, 138]]), "#40344a"), pc(P.rr(58, 126, 14, 4, 1), p.trim, { sw: 1 }),
      pc(P.poly([[50, 64], [68, 64], [72, 100], [76, 120], [64, 128], [44, 126], [26, 136], [32, 116], [22, 112], [38, 102], [44, 100]]), p.coat, { deco: `<path d="M52,70 L48,120" stroke="${p.trim}" stroke-width="2.4" stroke-dasharray="5 3"/>` }),
      pc(P.poly([[48, 64], [38, 50], [54, 60]]), p.coat),
      part("lute", `<g transform="translate(66 98) rotate(-56)">${pc(P.rr(10, -3, 62, 5.5, 1.5), "#4a2e1a", { sw: 1.4 })}${pc(P.poly([[68, -9], [82, -6], [82, 6], [68, 9]]), "#4a2e1a", { sw: 1.4 })}${[0, 1, 2].map(i => `<circle cx="${70 + i * 5}" cy="${i % 2 ? 11 : -11}" r="2.8" fill="#e8b050" stroke="#08050f" stroke-width="1"/>`).join("")}${pc(P.ell(0, 0, 19, 15), p.lute, { sw: 1.8, deco: `<circle cx="3" cy="0" r="5.6" fill="#08050f"/><path d="M-14,-7 q12,-7 26,-3" stroke="${lt(p.lute, .5)}" stroke-width="1.8" fill="none"/><rect x="-10" y="6" width="7" height="2.6" fill="#8a8a92"/>` })}<path d="M3,0 H70" stroke="#e8d8b0" stroke-width="1" opacity=".85"/></g>`, "20% 80%"),
      part("armR", pc(P.poly([[60, 70], [72, 78], [78, 98], [68, 102], [60, 84]]), p.coat) + pc(P.poly([[66, 90], [80, 92], [78, 102], [66, 102]]), "#4a4056") + pc(P.ell(76, 100, 5, 5), p.skin, { sw: 1.4 }), "20% 10%"),
      pc(P.poly([[56, 40], [68, 38], [76, 44], [80, 52], [76, 56], [78, 62], [70, 68], [58, 68], [54, 54]]), p.skin, { deco: `<path d="M60,52 l7,12" stroke="#6a2a2a" stroke-width="1.6"/>` }),
      pc(P.poly([[56, 56], [60, 70], [70, 74], [76, 66], [70, 66], [62, 62]]), "#3a2a22", { sw: 1.2 }),
      `<path d="M66,50 q3,-4 6,0" stroke="#08050f" stroke-width="2.2" fill="none"/>${glow(69, 51, 1.4, EMBER, .8)}`,
      pc(P.poly([[62, 61], [76, 60], [74, 65], [64, 66]]), "#fff6e3", { sw: 1.4, deco: `<path d="M66,60 v6 M70,60 v6" stroke="#08050f" stroke-width="1"/>` }),
      pc(P.poly([[58, 38], [30, 36], [10, 22], [-2, 2], [14, 14], [36, 22], [62, 30]]), p.feather, { sw: 1.2 }),
      pc(P.poly([[14, 48], [40, 40], [84, 40], [108, 46], [84, 54], [40, 54]]), p.hat),
      pc(P.poly([[48, 46], [48, 22], [60, 8], [80, 4], [98, 12], [86, 18], [74, 20], [76, 46]]), p.hat, { deco: `<rect x="46" y="38" width="32" height="6" fill="${p.trim}"/>` }),
    ].join("");
  } };

SIDE.hilda = { variants: [
  { name: "Rồng rêu", scale: "#4f8a4f", coat: "#5a3a22", plate: "#c8b078", horn: "#d8cfa8", ledger: "#d8c8a0" },
  { name: "Rồng huyết", scale: "#8a3a3a", coat: "#2a2a30", plate: "#d8c090", horn: "#d8cfba", ledger: "#cdbf9a" },
  { name: "Rồng băng", scale: "#4a7a90", coat: "#3a3a4a", plate: "#d0d0c0", horn: "#e0e0d4", ledger: "#d8d0b0" } ],
  draw(p) {
    const sD = dk(p.scale, .3), claw = (x, y) => [0, 5, 10].map(i => `<path d="M${x + i},${y} l2,6 l2,-6z" fill="${BONE}" stroke="#08050f" stroke-width="1"/>`).join("");
    return [
      `<g transform="translate(-7.2 11.8) scale(1.12 .92)">`,
      part("tail", pc(P.poly([[48, 114], [22, 124], [6, 140], [20, 144], [34, 136], [52, 130]]), p.scale) + spikes([[[16, 134], [10, 124], [22, 130]], [[28, 130], [24, 118], [36, 126]]], p.horn), "100% 60%"),
      pc(P.poly([[48, 130], [62, 130], [60, 148], [40, 148]]), sD) + claw(40, 142), pc(P.poly([[64, 128], [80, 132], [92, 148], [60, 148]]), p.scale) + claw(78, 142),
      pc(P.poly([[42, 82], [66, 70], [84, 84], [86, 112], [90, 138], ...hem(90, 36, 140, 7, 8), [40, 112]]), p.coat, { deco: `<path d="M60,76 l6,60 M76,90 l6,46" stroke="${dk(p.coat, .45)}" stroke-width="2" fill="none"/><circle cx="48" cy="100" r="2" fill="#a8a8b0"/><circle cx="48" cy="114" r="2" fill="#a8a8b0"/><rect x="40" y="108" width="46" height="6" fill="#241a14"/>` }),
      pc(P.poly([[40, 78], [52, 64], [66, 66], [72, 76], [56, 84]]), dk(p.coat, .15)),
      spikes([[[50, 70], [38, 60], [46, 76]], [[42, 82], [28, 76], [38, 90]]], p.horn),
      part("ledger", pc(P.poly([[84, 88], [108, 84], [110, 108], [86, 112]]), p.ledger, { deco: `<path d="M88,94 L106,91 M88,100 L106,97 M88,106 L100,104" stroke="#7a6a52" stroke-width="1.6"/>` }) + pc(P.poly([[72, 88], [86, 92], [86, 106], [74, 104]]), p.coat) + pc(P.poly([[84, 96], [96, 98], [94, 108], [84, 106]]), p.scale, { sw: 1.4 }) + claw(86, 104), "20% 50%"),
      spikes([[[62, 52], [50, 40], [60, 46]], [[58, 44], [48, 30], [62, 40]], [[66, 40], [60, 26], [72, 38]], [[56, 56], [42, 50], [54, 62]]], p.horn),
      pc(P.poly([[56, 52], [68, 42], [82, 46], [100, 56], [106, 66], [94, 74], [78, 74], [66, 72], [58, 64]]), p.scale, { deco: `<path d="M64,50 l8,10 M72,46 l8,10" stroke="#08050f" stroke-width="1.4" opacity=".55"/><path d="M82,72 l4,6 4,-6 4,6" stroke="${BONE}" stroke-width="1.6" fill="none"/>` }),
      pc(P.poly([[62, 44], [48, 34], [44, 44], [56, 52]]), p.scale, { sw: 1.4 }),
      glow(84, 56, 3.6, "rgb(255,190,60)", 1) + `<ellipse cx="85" cy="56" rx="1.3" ry="3.4" fill="#08050f"/>`,
      `<path d="M76,50 L92,56" stroke="#08050f" stroke-width="2.8"/><circle cx="84" cy="57" r="8" fill="rgb(255,255,255)" fill-opacity=".22" stroke="#d8d0b0" stroke-width="1.8"/><path d="M76,56 L66,54" stroke="#d8d0b0" stroke-width="1.6"/>`,
      part("smoke", wisp(104, 68, 4), "0% 100%"),
    `</g>`,
    ].join("");
  } };

SIDE.chester = { variants: [
  { name: "Gỗ sồi", wood: "#6a4426", brass: "#c8a040", mouth: "#4a1030", tongue: "#c8405a", tie: "#a8222a" },
  { name: "Gỗ ma", wood: "#403a68", brass: "#9aa0b0", mouth: "#220f3a", tongue: "#a84aa8", tie: "#d8c04a" },
  { name: "Gỗ nấm", wood: "#4a5a30", brass: "#c8b870", mouth: "#2a1a10", tongue: "#c84a4a", tie: "#2a4a8a" } ],
  draw(p) {
    const wD = dk(p.wood, .35);
    const claw = (x, y) => [0, 6, 12].map(i => `<path d="M${x + i},${y} l2,7 l2,-7z" fill="${BONE}" stroke="#08050f" stroke-width="1"/>`).join("");
    const teeth = (y, dir, x0, n, w) => Array.from({ length: n }, (_, i) => P.poly([[x0 + i * w, y], [x0 + (i + 1) * w, y], [x0 + (i + .5) * w, y + dir * (7 + (i * 5 % 4))]])).join("");
    return [
      pc(P.poly([[30, 134], [54, 134], [58, 148], [26, 148]]), wD) + claw(30, 142), pc(P.poly([[70, 134], [92, 134], [98, 148], [66, 148]]), wD) + claw(72, 142),
      `<path d="M26,118 q-12,6 -14,22" stroke="#8a8a92" stroke-width="2" stroke-dasharray="3 3" fill="none"/>`,
      pc(P.poly([[24, 100], [98, 100], [98, 138], [24, 138]]), p.wood, { deco: `<path d="M24,114 h74 M24,127 h74" stroke="${wD}" stroke-width="2"/><rect x="38" y="100" width="9" height="38" fill="${p.brass}"/><rect x="72" y="100" width="9" height="38" fill="${p.brass}"/>` + [106, 120, 132].map(y => `<circle cx="42.5" cy="${y}" r="1.7" fill="${dk(p.brass, .45)}"/><circle cx="76.5" cy="${y}" r="1.7" fill="${dk(p.brass, .45)}"/>`).join("") + `<path d="M30,104 l8,14" stroke="#08050f" stroke-width="1.4" opacity=".5"/>` }),
      pc(P.poly([[28, 94], [98, 94], [98, 102], [28, 102]]), p.mouth, { sw: 1.4, lip: false }),
      pc(P.ell(52, 96, 5, 4), "#f2c14e", { sw: 1.2 }), pc(P.ell(62, 94, 4.5, 3.6), "#f2c14e", { sw: 1.2 }),
      part("tongue", pc(P.poly([[78, 98], [104, 102], [118, 112], [110, 122], [98, 114], [80, 108]]), p.tongue, { deco: `<path d="M84,104 l24,8" stroke="#08050f" stroke-width="1.4" opacity=".55"/>` }), "0% 20%"),
      pc(teeth(102, -1, 32, 7, 9), "#e8e0c8", { sw: 1.3, lip: false }),
      `<g transform="rotate(-26 26 98)">` + part("lid", pc(P.poly([[24, 100], [98, 100], [98, 64], [90, 58], [32, 58], [24, 64]]), p.wood, { deco: `<rect x="24" y="58" width="74" height="9" fill="${p.brass}"/><path d="M34,76 L90,76 L92,96 L30,96Z" fill="${dk(p.wood, .55)}"/>` + [30, 92].map(x => `<path d="${P.poly([[x - 4, 58], [x, 48], [x + 4, 58]])}" fill="#9aa2ac" stroke="#08050f" stroke-width="1.2"/>`).join("") }) +
        eye(46, 84, 4.2) + eye(62, 80, 4.6) + eye(78, 84, 3.8) + line("M38,74 L54,80 M70,73 L84,79", "#08050f", 3) +
        pc(teeth(100, 1, 32, 7, 9), "#e8e0c8", { sw: 1.3, lip: false }), "0% 100%") + `</g>`,
      pc(P.poly([[92, 112], [102, 108], [102, 124], [92, 120]]), p.tie, { sw: 1.4 }), pc(P.poly([[110, 108], [102, 114], [110, 126]]), p.tie, { sw: 1.4 }), pc(P.ell(102, 116, 3, 3.6), dk(p.tie, .25), { sw: 1.2 }),
    ].join("");
  } };

export const SIDE_NAMES = { reginald: "Tướng giữ cổng: khiên chổi, kiếm mẻ, ria trắng", griselda: "Phù thủy tóc rối, sách phép cũ, vịt mắt vàng", bardolph: "Nhạc sĩ mũ rộng lông đỏ, đàn lute gỗ", hilda: "Rồng chủ nhà áo da, kính tròn, sổ nợ", chester: "Rương mimic thắt nơ, lè lưỡi lịch sự" };
export function drawSide(key, variant = 0, opts = {}) {
  const c = SIDE[key];
  useRim(opts.flip);
  const t = THEME; setTheme("dark"); setNightTune(.2, .2, .12);
  try { return figure(c.draw(c.variants[variant % c.variants.length]), { id: key, ...opts }); } finally { setTheme(t); setNightTune(0, .4, .3); }
}
