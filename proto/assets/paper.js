// Papercraft cutout kit. Everything is drawn in code (SVG strings): characters, skill effects, battlefield.
// Pieces are recolourable and effects are recipes (shapes + palette), so one recipe can serve many skills.
export const INK = "#4a2f22";
let U = 0;
export let THEME = "dark";            // "dark" (default) or "light"
export const setTheme = t => { THEME = t; };
let LIT = false;                      // true while drawing skill effects (they stay neon-bright)
let RIM = "rgb(111,240,208)";         // rim-light colour of the figure being drawn (team colour)
export const TEAM = { ally: "rgb(111,240,208)", enemy: "rgb(255,86,150)" };
const isDark = () => THEME === "dark" && !LIT;

/* ---------- colour helpers ---------- */
const hex = h => { h = h.replace("#", ""); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)); };
export const mix = (a, b, t) => { const A = hex(a), B = hex(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
export const lt = (c, t = .25) => mix(c, "#fff6e3", t);
export const dk = (c, t = .25) => mix(c, "#2b1a2e", t);
const lum = c => { const [r, g, b] = hex(c); return (r * .3 + g * .59 + b * .11) / 255; };
// dark-theme colour mapping: pull toward deep indigo, keep hue, keep lights readable
let LIFT = 0, NM = .4, NML = .3;
export const setNightTune = (lift, nm, nml) => { LIFT = lift; NM = nm; NML = nml; };
const night = c => { c = c.toLowerCase(); if (c === "#4a2f22") return "#08050f"; const l = lum(c); return mix(LIFT ? lt(c, LIFT) : c, "#150f2b", l > .8 ? NML : NM); };
const nightify = str => str.replace(/#[0-9a-fA-F]{6}\b/g, night);

/* ---------- shape helpers (return path data) ---------- */
export const P = {
  rr: (x, y, w, h, r = 4) => { r = Math.min(r, w / 2, h / 2); return `M${x + r},${y}h${w - 2 * r}a${r},${r} 0 0 1 ${r},${r}v${h - 2 * r}a${r},${r} 0 0 1 ${-r},${r}h${-(w - 2 * r)}a${r},${r} 0 0 1 ${-r},${-r}v${-(h - 2 * r)}a${r},${r} 0 0 1 ${r},${-r}z`; },
  ell: (cx, cy, rx, ry) => `M${cx - rx},${cy}a${rx},${ry} 0 1 0 ${2 * rx},0a${rx},${ry} 0 1 0 ${-2 * rx},0z`,
  poly: pts => "M" + pts.map(p => p.join(",")).join("L") + "z",
  star: (cx, cy, R, r, n, rot = -90) => { const pts = []; for (let i = 0; i < n * 2; i++) { const a = (rot + i * 180 / n) * Math.PI / 180, rad = i % 2 ? r : R; pts.push([+(cx + Math.cos(a) * rad).toFixed(2), +(cy + Math.sin(a) * rad).toFixed(2)]); } return P.poly(pts); },
  ring: (cx, cy, R, r) => P.ell(cx, cy, R, R) + P.ell(cx, cy, r, r),
  heart: (s = 1) => `M0,${10 * s}C${-18 * s},${-4 * s} ${-10 * s},${-18 * s} 0,${-8 * s}C${10 * s},${-18 * s} ${18 * s},${-4 * s} 0,${10 * s}z`,
};

/* ---------- the paper piece: shadow + cut edge + pale lip + optional decoration ---------- */
export function piece(d, fill, o = {}) {
  const id = "pc" + (U++), dark = THEME === "dark", ink = o.ink || (dark ? "#08050f" : INK), sw = o.sw ?? 2;
  let s = "";
  if (o.shadow !== false) s += `<path d="${d}" fill="#2a1a0e" ${o.fillRule ? `fill-rule="${o.fillRule}"` : ""} opacity=".22" transform="translate(1.6,2.6)"/>`;
  s += `<path d="${d}" fill="${fill}" ${o.fillRule ? `fill-rule="${o.fillRule}"` : ""} stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  s += `<clipPath id="${id}"><path d="${d}" ${o.fillRule ? `clip-rule="${o.fillRule}"` : ""}/></clipPath>`;
  s += `<g clip-path="url(#${id})">${o.deco || ""}`;
  if (o.lip !== false) s += isDark() ? `<path d="${d}" fill="none" stroke="${RIM}" stroke-opacity=".8" stroke-width="1.9" transform="translate(-1.3,-1.3)"/>` : `<path d="${d}" fill="none" stroke="#fffaf0" stroke-opacity=".55" stroke-width="2.4" transform="translate(-1.2,-1.2)"/>`;
  s += `</g>`;
  return o.tf ? `<g transform="${o.tf}">${s}</g>` : s;
}
const pc = piece;
export const useRim = flip => { RIM = flip ? TEAM.enemy : TEAM.ally; };
export const isDarkTheme = () => THEME === "dark";
export const part = (name, inner, pivot = "50% 50%") => `<g data-part="${name}" style="transform-box:fill-box;transform-origin:${pivot}">${inner}</g>`;
export const eye = (x, y, r = 2.6) => THEME === "dark" && !LIT ? `<circle cx="${x}" cy="${y}" r="${r * 2.3}" fill="${RIM}" opacity=".28"/><circle cx="${x}" cy="${y}" r="${r * 1.2}" fill="${RIM}"/><circle cx="${x}" cy="${y}" r="${r * .55}" fill="rgb(8,5,15)"/>` : `<circle cx="${x}" cy="${y}" r="${r}" fill="#2a1a22"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .38}" fill="#fff"/>`;
export const line = (d, c = INK, w = 2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const stripes = (x, y, w, h, n, c, vertical = false) => Array.from({ length: n }, (_, i) => vertical ? `<rect x="${x + (i * 2 + 1) * w / (n * 2)}" y="${y}" width="${w / (n * 2)}" height="${h}" fill="${c}"/>` : `<rect x="${x}" y="${y + (i * 2 + 1) * h / (n * 2)}" width="${w}" height="${h / (n * 2)}" fill="${c}"/>`).join("");

/* ---------- shared SVG defs (paper fibre, soft shadow) ---------- */
export const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<filter id="pp-fibre" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
 <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3" result="n"/>
 <feColorMatrix in="n" type="matrix" values="0 0 0 0 .25  0 0 0 0 .15  0 0 0 0 .1  0 0 0 .42 -.14" result="g"/>
 <feComposite in="g" in2="SourceAlpha" operator="in" result="gi"/>
 <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="gi"/></feMerge></filter>
<filter id="pp-halo-a" x="-25%" y="-25%" width="150%" height="150%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.6" result="d"/><feFlood flood-color="rgb(111,240,208)" flood-opacity=".95"/><feComposite in2="d" operator="in" result="h"/><feGaussianBlur in="h" stdDeviation=".7" result="hb"/><feMerge><feMergeNode in="hb"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="pp-halo-e" x="-25%" y="-25%" width="150%" height="150%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.6" result="d"/><feFlood flood-color="rgb(255,86,150)" flood-opacity=".95"/><feComposite in2="d" operator="in" result="h"/><feGaussianBlur in="h" stdDeviation=".7" result="hb"/><feMerge><feMergeNode in="hb"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<linearGradient id="hazeL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#e8f4ee" stop-opacity=".5"/><stop offset="1" stop-color="#e8f4ee" stop-opacity="0"/></linearGradient><linearGradient id="hazeN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a5aa8" stop-opacity="0"/><stop offset=".6" stop-color="#6a5aa8" stop-opacity=".4"/><stop offset="1" stop-color="#6a5aa8" stop-opacity="0"/></linearGradient>
<filter id="pp-blur" x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="2.6"/></filter>
</defs></svg>`;

/* ---------- figure wrapper: 120x160 box, feet on y=148 ---------- */
export function figure(inner, { flip = false, id = "", nohalo = false } = {}) {
  const dark = THEME === "dark";
  const halo = nohalo ? "" : (RIM === TEAM.enemy ? "pp-halo-e" : "pp-halo-a");
  if (dark) inner = nightify(inner);
  const body = dark ? `<g class="fig"${id ? ` data-id="${id}"` : ""}><ellipse cx="60" cy="148" rx="40" ry="8" fill="${RIM}" opacity=".16" filter="url(#pp-blur)"/><ellipse cx="60" cy="148" rx="34" ry="6" fill="none" stroke="${RIM}" stroke-opacity=".7" stroke-width="1.6"/><ellipse cx="60" cy="150" rx="36" ry="6" fill="#000" opacity=".5" filter="url(#pp-blur)"/>${halo ? `<g filter="url(#${halo})">` : ""}<g filter="url(#pp-fibre)"><g class="bob">${inner}</g></g>${halo ? "</g>" : ""}</g>` : `<g class="fig"${id ? ` data-id="${id}"` : ""}><ellipse cx="60" cy="148" rx="36" ry="6" fill="#2a1a0e" opacity=".25" filter="url(#pp-blur)"/><g filter="url(#pp-fibre)"><g class="bob">${inner}</g></g></g>`;
  return flip ? `<g transform="translate(120 0) scale(-1 1)">${body}</g>` : body;
}

/* =====================================================================
   CHARACTERS (5 silhouettes, 5 callings). Each takes a palette so it can be recoloured.
   ===================================================================== */
export const CHARS = {};

CHARS.reginald = {
  name: "Reginald", role: "Lính già · tiền vệ", note: "Khiên có hình cây chổi. Kiếm hơi mẻ.",
  variants: [
    { name: "Thép xanh", metal: "#9fb2c4", tabard: "#3f6fb5", trim: "#f2c14e", plume: "#d9453a", skin: "#f0b98a" },
    { name: "Đồng cũ", metal: "#c49a6c", tabard: "#8a3b3b", trim: "#e8d27a", plume: "#3f8f6b", skin: "#e5a77a" },
    { name: "Bạc lạnh", metal: "#c9d3dd", tabard: "#5b4a9c", trim: "#7bd3c7", plume: "#f08a3c", skin: "#f4c9a0" },
  ],
  draw(p) {
    const mD = dk(p.metal, .3), mL = lt(p.metal, .35);
    const sword = pc(P.poly([[87, 100], [93, 100], [93, 40], [90, 28], [87, 40]]), "#e7edf2", { deco: `<rect x="89.5" y="30" width="1.4" height="68" fill="#b6c2cc"/><path d="M87,56 l3,3 -3,3z" fill="#4a2f22" opacity=".5"/>` }) +
      pc(P.rr(80, 98, 18, 5, 2), p.trim) + pc(P.rr(87, 103, 6, 10, 2), "#7a4b2f") + pc(P.ell(90, 115, 4, 4), p.trim);
    return [
      pc(`M60,36 C56,16 80,4 96,12 C86,17 80,28 70,40Z`, p.plume, { deco: `<path d="M66,32 C74,20 84,14 94,12" stroke="${lt(p.plume, .5)}" stroke-width="3" fill="none"/>` }),
      pc(P.rr(44, 108, 14, 34, 4), mD), pc(P.rr(62, 108, 14, 34, 4), mD),
      pc(P.rr(39, 135, 21, 13, 5), "#7a4b2f"), pc(P.rr(60, 135, 21, 13, 5), "#7a4b2f"),
      part("armL", pc(P.rr(26, 66, 14, 32, 6), p.metal) +
        pc(P.ell(25, 100, 17, 17), p.trim, { deco: `<circle cx="25" cy="100" r="12" fill="${p.tabard}"/><circle cx="25" cy="100" r="12" fill="none" stroke="${lt(p.tabard, .5)}" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M25,90 v14" stroke="#7a4b2f" stroke-width="2.6" stroke-linecap="round"/><path d="M19,104 l6,-2 6,2 -2,8 h-8z" fill="#e9c46a" stroke="#7a4b2f" stroke-width="1.2"/>` }), "60% 0%"),
      pc(P.rr(38, 62, 44, 52, 9), p.metal),
      pc(P.poly([[48, 62], [72, 62], [77, 122], [60, 129], [43, 122]]), p.tabard, { deco: `<rect x="56" y="62" width="8" height="68" fill="${p.trim}"/><circle cx="60" cy="86" r="4" fill="${dk(p.trim, .2)}"/>` }),
      pc(P.rr(38, 100, 44, 8, 3), "#7a4b2f", { deco: `<rect x="55" y="99" width="10" height="10" fill="${p.trim}"/>` }),
      pc(P.ell(41, 66, 11, 8), mL), pc(P.ell(79, 66, 11, 8), mL),
      part("armR", pc(P.rr(80, 64, 13, 32, 6), p.metal) + pc(P.ell(87, 100, 6, 6), p.skin) + sword, "30% 8%"),
      pc(P.ell(60, 50, 15, 16), p.skin),
      pc(P.ell(60, 60, 3.6, 3), mix(p.skin, "#c8704a", .35), { lip: false, shadow: false, sw: 1 }),
      eye(53, 55), eye(67, 55), line("M48,49 L57,52 M72,49 L63,52", INK, 2.4),
      pc(`M48,64 Q54,58 60,64 Q66,58 72,64 Q70,73 62,69 Q60,68 58,69 Q50,73 48,64Z`, "#f4efe3", { sw: 1.8 }),
      pc(`M44,50 A16,18 0 0 1 76,50 Z`, p.metal, { deco: `<path d="M50,30 a12,14 0 0 1 8,-3" stroke="#fff" stroke-opacity=".6" stroke-width="3" fill="none"/><path d="M63,36 l5,5" stroke="${INK}" stroke-width="1.6" opacity=".5"/>` }),
      pc(P.rr(42, 46, 36, 6, 2.5), dk(p.metal, .15)),
    ].join("");
  },
};

CHARS.griselda = {
  name: "Griselda", role: "Pháp sư · hậu phương", note: "Sách phép in sai chính tả. Con vịt không phải lỗi của cô.",
  variants: [
    { name: "Tím sao", robe: "#7a4fb0", hat: "#5d3c92", trim: "#f2c14e", hair: "#d9d6dc", skin: "#f3c7a4", book: "#c4553a" },
    { name: "Xanh đêm", robe: "#2f6f8f", hat: "#234e6a", trim: "#f2e1a0", hair: "#e8d8c0", skin: "#e8b38a", book: "#7a3fa0" },
    { name: "Hồng kẹo", robe: "#c0508c", hat: "#8e3a6d", trim: "#ffe08a", hair: "#9a9aa8", skin: "#f6cfae", book: "#2f8f7a" },
  ],
  draw(p) {
    const stars = [[40, 100, 4], [78, 118, 5], [58, 130, 3.5], [48, 84, 3]].map(([x, y, r]) => `<path d="${P.star(x, y, r, r * .45, 5)}" fill="${p.trim}"/>`).join("");
    return [
      pc(P.ell(60, 46, 17, 17), p.hair),
      pc(`M46,68 Q60,62 74,68 L95,146 Q60,153 25,146 Z`, p.robe, { deco: `${stars}<rect x="20" y="134" width="80" height="14" fill="${p.trim}"/><path d="M20,134 q5,-4 10,0 t10,0 t10,0 t10,0 t10,0 t10,0 t10,0 t10,0" fill="none" stroke="${dk(p.trim, .3)}" stroke-width="1.6"/>` }),
      part("armR", pc(P.rr(72, 66, 12, 30, 6), dk(p.robe, .1), { tf: "rotate(-28 78 70)" }) + pc(P.ell(90, 66, 5.5, 5.5), p.skin) , "10% 10%"),
      part("book", pc(P.rr(40, 94, 40, 26, 3), p.book) + pc(P.rr(43, 96, 34, 21, 2), "#fbf5e4", { deco: `<path d="M60,96 v21" stroke="#c9b99a" stroke-width="1.5"/><path d="M46,101 h11 M46,106 h9 M46,111 h11 M63,101 h11 M63,106 h8 M63,111 h10" stroke="#9a8f7c" stroke-width="1.4" stroke-linecap="round"/><path d="M52,110 l3,3 M69,104 l3,3" stroke="#d9453a" stroke-width="1.8"/>` }), "50% 50%"),
      part("duck", pc(P.ell(48, 90, 8, 5.5), "#ffd84a") + pc(P.ell(53, 83, 4.4, 4.6), "#ffd84a") + pc(P.poly([[56.5, 83], [62, 85], [56.5, 86.5]]), "#ff8a3c", { sw: 1.4 }) + `<circle cx="54" cy="82" r="1.1" fill="#2a1a22"/>`, "50% 100%"),
      pc(P.rr(34, 70, 11, 28, 5), dk(p.robe, .1), { tf: "rotate(14 40 74)" }),
      pc(P.ell(60, 53, 14, 15), p.skin),
      `<circle cx="51" cy="60" r="3.6" fill="#ff8f8f" opacity=".45"/><circle cx="69" cy="60" r="3.6" fill="#ff8f8f" opacity=".45"/>`,
      `<circle cx="54" cy="53" r="7" fill="#fff" fill-opacity=".5" stroke="#3a2a36" stroke-width="2.4"/><circle cx="67" cy="53" r="7" fill="#fff" fill-opacity=".5" stroke="#3a2a36" stroke-width="2.4"/>${line("M61,53 h-0", "#3a2a36", 2.4)}`,
      eye(54, 54, 2.2), eye(67, 54, 2.2), pc(P.ell(60, 65, 2.4, 3), "#8a3a3a", { lip: false, shadow: false, sw: 1.2 }),
      pc(P.ell(60, 41, 26, 6.5), p.hat),
      pc(`M44,40 L58,7 Q62,-3 74,2 Q66,4 66,13 L77,40 Z`, p.hat, { deco: `<path d="${P.star(58, 26, 4.5, 2, 5)}" fill="${p.trim}"/><path d="${P.star(68, 15, 3.4, 1.5, 5)}" fill="${p.trim}"/>` }),
      pc(P.rr(44, 33, 33, 7, 2), p.trim, { deco: `<rect x="56" y="33" width="9" height="7" fill="${dk(p.trim, .25)}"/>` }),
    ].join("");
  },
};

CHARS.bardolph = {
  name: "Bardolph", role: "Nghệ sĩ · hỗ trợ", note: "Chơi đàn lute lạc tông, nhưng rất tự tin.",
  variants: [
    { name: "Cam xanh", tunic: "#e8883c", tunic2: "#f4c15a", hat: "#2f8f7a", feather: "#d9453a", skin: "#f0b98a", hose: "#2f6f8f", hose2: "#e8d27a", lute: "#b5703a" },
    { name: "Đỏ vàng", tunic: "#c8453f", tunic2: "#f2c14e", hat: "#5d3c92", feather: "#39b38f", skin: "#e5a77a", hose: "#3a3a6e", hose2: "#c8453f", lute: "#9a5a2a" },
    { name: "Xanh lá", tunic: "#3f9a5a", tunic2: "#cfe8a0", hat: "#c0508c", feather: "#f2c14e", skin: "#f4c9a0", hose: "#8a4a9a", hose2: "#f0d07a", lute: "#c27a40" },
  ],
  draw(p) {
    return [
      pc(P.rr(46, 112, 13, 32, 4), p.hose, { deco: stripes(46, 112, 13, 32, 4, p.hose2) }), pc(P.rr(62, 112, 13, 32, 4), p.hose2, { deco: stripes(62, 112, 13, 32, 4, p.hose) }),
      pc(`M41,143 h19 v6 h-24 q-3,-7 5,-6z`, "#7a4b2f"), pc(`M79,143 h-19 v6 h24 q3,-7 -5,-6z`, "#7a4b2f"),
      pc(`M38,70 Q34,98 44,118 L77,118 Q87,98 82,70 Q60,62 38,70Z`, p.tunic, { deco: stripes(30, 60, 60, 62, 6, p.tunic2) + `<rect x="30" y="104" width="60" height="7" fill="#7a4b2f"/><rect x="55" y="102" width="10" height="11" fill="#f2c14e" stroke="${INK}" stroke-width="1.2"/>` }),
      part("armL", pc(`M44,72 Q28,76 30,96 L40,98 Q42,86 52,82Z`, p.tunic) + pc(P.ell(33, 78, 9, 10), p.tunic2), "80% 10%"),
      part("lute", pc(P.rr(8, -3, 34, 6, 2), "#5a3a22", { tf: "translate(70 98) rotate(-38)" }) + pc(P.rr(40, -6, 9, 12, 3), "#3a2418", { tf: "translate(70 98) rotate(-38)" }) +
        pc(P.ell(0, 0, 15, 12), p.lute, { tf: "translate(70 98) rotate(-38)", deco: `<circle cx="0" cy="0" r="4.2" fill="#2a1a22"/><path d="M-12,-6 q12,-6 24,0" stroke="${lt(p.lute, .5)}" stroke-width="1.6" fill="none"/>` }), "20% 80%"),
      part("armR", pc(`M76,72 Q92,78 88,98 L77,98 Q77,86 70,82Z`, p.tunic) + pc(P.ell(87, 78, 9, 10), p.tunic2) + pc(P.ell(76, 100, 6, 6), p.skin), "20% 10%"),
      pc(P.ell(60, 52, 15, 15), p.skin),
      `<circle cx="50" cy="59" r="3.8" fill="#ff8f8f" opacity=".5"/><circle cx="70" cy="59" r="3.8" fill="#ff8f8f" opacity=".5"/>`,
      line("M50,52 q3,-4 6,0 M64,52 q3,-4 6,0", "#2a1a22", 2.4),
      pc(`M51,60 Q60,70 69,60 Q60,64 51,60Z`, "#fff6e3", { sw: 1.6, lip: false, shadow: false }),
      pc(`M47,62 Q42,58 44,66 Q50,66 58,62 Q60,60 62,62 Q70,66 76,66 Q78,58 73,62 Q66,58 60,62 Q54,58 47,62Z`, "#b5703a", { sw: 1.4, lip: false }),
      pc(`M72,38 C86,38 98,22 104,4 C98,26 90,44 74,46Z`, p.feather, { deco: `<path d="M76,40 C88,34 98,22 103,6" stroke="${lt(p.feather, .5)}" stroke-width="1.6" fill="none"/>` }),
      pc(P.ell(60, 44, 24, 5.5), dk(p.hat, .15)),
      pc(`M44,44 Q44,24 62,24 Q78,24 78,44 Z`, p.hat, { deco: `<rect x="40" y="36" width="42" height="7" fill="${p.tunic2}"/>` }),
    ].join("");
  },
};

CHARS.hilda = {
  name: "Hilda", role: "Rồng chủ nhà · trùm", note: "Tiền thuê nhà đến hạn vào mồng một mỗi màn.",
  variants: [
    { name: "Rồng rêu", scale: "#5fa66a", belly: "#f3e3a8", wing: "#e07a5f", horn: "#f4ead0", ledger: "#a8472f", eye: "#ffd24a" },
    { name: "Rồng ngọc", scale: "#3fa9a3", belly: "#f3ead0", wing: "#8a6fd0", horn: "#fff2c8", ledger: "#2f5f9a", eye: "#ff9f43" },
    { name: "Rồng ớt", scale: "#d9604a", belly: "#ffe3a8", wing: "#7a4fa0", horn: "#f4ead0", ledger: "#3f7a5a", eye: "#fff06a" },
  ],
  draw(p) {
    const sD = dk(p.scale, .22);
    const claws = (x, y) => [0, 5, 10].map(i => `<path d="M${x + i},${y} l2,6 l2,-6z" fill="#fff6e3" stroke="${INK}" stroke-width="1"/>`).join("");
    return [
      part("wing", pc(`M58,86 L28,46 Q34,40 40,48 Q42,38 50,44 Q54,34 60,44 Q66,50 70,60 Z`, p.wing, { deco: `<path d="M58,86 L32,46 M58,86 L46,44 M58,86 L58,46" stroke="${dk(p.wing, .3)}" stroke-width="1.8" fill="none"/>` }), "90% 100%"),
      part("tail", pc(`M46,128 C22,136 6,118 12,96 C14,90 22,92 22,100 C22,114 34,114 48,108Z`, p.scale) + pc(P.poly([[11, 90], [4, 102], [20, 100]]), p.horn, { sw: 1.6 }), "100% 60%"),
      pc(P.ell(64, 106, 30, 34), p.scale, { deco: `<path d="${P.star(40, 94, 3, 1.4, 4)}" fill="${sD}"/><path d="${P.star(34, 112, 3, 1.4, 4)}" fill="${sD}"/>` }),
      pc(P.rr(46, 132, 17, 16, 6), sD, { deco: "" }) + claws(47, 142), pc(P.rr(70, 132, 19, 16, 6), sD) + claws(72, 142),
      pc(P.ell(71, 108, 19, 27), p.belly, { deco: [96, 104, 112, 120].map(y => `<path d="M52,${y} q19,5 38,0" stroke="${dk(p.belly, .22)}" stroke-width="1.8" fill="none"/>`).join("") }),
      [0, 1, 2, 3].map(i => pc(P.poly([[46 + i * 5, 84 - i * 3], [54 + i * 5, 80 - i * 3], [52 + i * 5, 92 - i * 3]]), p.horn, { sw: 1.4, tf: `rotate(${-18 + i * 4} ${50 + i * 5} ${86 - i * 3})` })).join(""),
      part("ledger", pc(P.rr(86, 86, 28, 34, 3), p.ledger, { deco: `<rect x="86" y="86" width="5" height="34" fill="${dk(p.ledger, .25)}"/>` }) + pc(P.rr(92, 90, 19, 26, 2), "#fbf5e4", { deco: `<path d="M95,96 h13 M95,101 h13 M95,106 h9" stroke="#9a8f7c" stroke-width="1.6"/><circle cx="106" cy="110" r="3.2" fill="#f2c14e" stroke="${INK}" stroke-width="1"/>` }) + pc(P.rr(80, 96, 12, 11, 5), p.scale) + pc(P.rr(80, 109, 12, 9, 4), p.scale), "30% 50%"),
      pc(P.ell(70, 66, 21, 18), p.scale),
      pc(P.ell(91, 71, 16, 11), p.scale, { deco: `<ellipse cx="93" cy="77" rx="14" ry="5" fill="${p.belly}" opacity=".9"/>` }),
      `<circle cx="99" cy="67" r="1.8" fill="${sD}"/><circle cx="106" cy="68" r="1.8" fill="${sD}"/>`,
      pc(P.poly([[62, 52], [68, 36], [74, 52]]), p.horn, { sw: 1.8 }), pc(P.poly([[74, 52], [82, 38], [84, 54]]), p.horn, { sw: 1.8 }),
      `<ellipse cx="78" cy="62" rx="6.4" ry="6.8" fill="${p.eye}" stroke="${INK}" stroke-width="2"/><ellipse cx="79" cy="62" rx="1.8" ry="5" fill="#2a1a22"/>`,
      `<circle cx="78" cy="62" r="9" fill="#fff" fill-opacity=".28" stroke="#3a2a36" stroke-width="2.2"/><path d="M87,62 L96,66" stroke="#3a2a36" stroke-width="2"/>`,
      line("M70,52 L84,56", INK, 2.6),
      pc(`M86,77 q8,5 16,0`, "#fff", { fill: "none", lip: false, shadow: false, sw: 1.6 }),
      part("smoke", [0, 1].map(i => `<circle cx="${110 + i * 7}" cy="${62 - i * 7}" r="${3 + i * 1.6}" fill="#e6e0e8" stroke="${INK}" stroke-width="1.4"/>`).join(""), "0% 100%"),
    ].join("");
  },
};

CHARS.chester = {
  name: "Chester", role: "Rương mimic · cận chiến", note: "Trông như rương kho báu. Cắn như thuế.",
  variants: [
    { name: "Gỗ sồi", wood: "#a8642f", strap: "#f2c14e", mouth: "#8f2f3f", tongue: "#f27c8f", lid: "#6a3a1f" },
    { name: "Gỗ ma", wood: "#6d6aa8", strap: "#c9d3dd", mouth: "#3a2a5e", tongue: "#e07acb", lid: "#46427a" },
    { name: "Gỗ rêu", wood: "#6d8f4a", strap: "#e8d27a", mouth: "#7a2f3a", tongue: "#ff8f8f", lid: "#3f5a2f" },
  ],
  draw(p) {
    const wD = dk(p.wood, .3);
    const upper = Array.from({ length: 6 }, (_, i) => P.poly([[32 + i * 10, 86], [42 + i * 10, 86], [37 + i * 10, 98]])).join("");
    const lower = Array.from({ length: 6 }, (_, i) => P.poly([[37 + i * 10, 96], [47 + i * 10, 96], [42 + i * 10, 84]])).join("");
    return [
      pc(P.rr(35, 130, 18, 18, 7), wD), pc(P.rr(67, 130, 18, 18, 7), wD),
      [38, 44, 70, 76].map(x => `<path d="M${x},146 l2,5 l2,-5z" fill="#fff6e3" stroke="${INK}" stroke-width="1"/>`).join(""),
      part("lid", pc(P.rr(26, 32, 68, 56, 6), p.wood, { deco: `<rect x="26" y="32" width="68" height="9" fill="${p.strap}"/><rect x="32" y="44" width="56" height="42" rx="4" fill="${p.lid}"/>${upper.length ? "" : ""}` }) +
        `<ellipse cx="46" cy="62" rx="8.5" ry="9.5" fill="#fff6e3" stroke="${INK}" stroke-width="2"/><ellipse cx="74" cy="62" rx="8.5" ry="9.5" fill="#fff6e3" stroke="${INK}" stroke-width="2"/><circle cx="48" cy="64" r="3.6" fill="#2a1a22"/><circle cx="72" cy="64" r="3.6" fill="#2a1a22"/>${line("M36,50 L54,56 M84,50 L66,56", INK, 3)}` +
        pc(upper, "#fff6e3", { sw: 1.6, lip: false }), "50% 100%"),
      pc(P.rr(30, 84, 60, 14, 3), p.mouth, { sw: 1.6, lip: false }),
      part("tongue", pc(`M50,92 Q60,118 70,92 Z`, p.tongue, { deco: `<path d="M60,94 v12" stroke="${dk(p.tongue, .25)}" stroke-width="1.6"/>` }), "50% 0%"),
      pc(P.rr(26, 96, 68, 40, 5), p.wood, { deco: `<path d="M26,108 h68 M26,122 h68" stroke="${wD}" stroke-width="1.6"/><rect x="40" y="96" width="9" height="40" fill="${p.strap}"/><rect x="71" y="96" width="9" height="40" fill="${p.strap}"/>` + [104, 118, 130].map(y => `<circle cx="44.5" cy="${y}" r="1.7" fill="${dk(p.strap, .4)}"/><circle cx="75.5" cy="${y}" r="1.7" fill="${dk(p.strap, .4)}"/>`).join("") }),
      pc(P.rr(52, 100, 16, 16, 3), p.strap, { deco: `<circle cx="60" cy="107" r="2.6" fill="#2a1a22"/><path d="M60,108 v5" stroke="#2a1a22" stroke-width="2"/>` }),
      pc(lower, "#fff6e3", { sw: 1.6, lip: false }),
      pc(P.ell(80, 90, 5.5, 5.5), "#f2c14e", { sw: 1.4, deco: `<circle cx="80" cy="90" r="3" fill="none" stroke="${dk("#f2c14e", .3)}" stroke-width="1"/>` }),
    ].join("");
  },
};

export const CHAR_ORDER = ["reginald", "griselda", "bardolph", "hilda", "chester"];
export function drawChar(key, variant = 0, opts = {}) {
  const c = CHARS[key];
  RIM = opts.flip ? TEAM.enemy : TEAM.ally;
  return figure(c.draw(c.variants[variant % c.variants.length]), { id: key, ...opts });
}

/* =====================================================================
   SKILL EFFECTS: recipes made of a few paper pieces. Palette = {a main, b accent, c pale}
   Canvas 200x200, centre (100,100). Each .fxp animates via CSS variables (see index.html).
   ===================================================================== */
const fx = (inner, o = {}) => `<g class="fxp${o.mode ? " " + o.mode : ""}" style="--dx:${o.dx ?? 0}px;--dy:${o.dy ?? 0}px;--r:${o.r ?? 0}deg;--s:${o.s ?? 1};--dl:${o.dl ?? 0}s;--dur:${o.dur ?? .9}s">${inner}</g>`;
const rnd = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647)(7);
const spark = (c, n, R, size = 7, dl = .05) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + .3; return fx(pc(P.star(100, 100, size, size * .4, 4), c, { sw: 1.4 }), { dx: Math.cos(a) * R, dy: Math.sin(a) * R, r: 120, dl: dl + i * .02, s: 1 }); }).join("");
const cloud = (cx, cy, s, c) => pc(`M${cx - 18 * s},${cy + 10 * s} a${9 * s},${9 * s} 0 0 1 ${3 * s},${-16 * s} a${13 * s},${13 * s} 0 0 1 ${24 * s},${-6 * s} a${11 * s},${11 * s} 0 0 1 ${20 * s},${8 * s} a${8 * s},${8 * s} 0 0 1 ${-4 * s},${14 * s} z`, c, { sw: 1.6 });

export const FX = {
  slash: { name: "Vung kiếm", owner: "reginald", palette: { a: "#ef5a4a", b: "#ffd24a", c: "#fff2d6" },
    draw: ({ a, b, c }) => [
      fx(pc(`M26,164 C50,56 124,22 180,40 C122,54 76,100 26,164Z`, c, { sw: 2 }), { dx: 12, dy: -6, dl: 0 }),
      fx(pc(`M32,160 C58,66 124,34 172,46 C122,62 80,104 32,160Z`, a, { sw: 2 }), { dx: 16, dy: -8, dl: .05 }),
      fx(pc(`M44,146 C70,84 118,56 158,56 C120,76 86,106 44,146Z`, b, { sw: 1.6 }), { dx: 20, dy: -10, dl: .1 }),
      spark(b, 6, 70, 7, .12),
      [0, 1, 2].map(i => fx(cloud(100, 150, .7, c), { dx: -40 + i * 40, dy: 24 + i * 6, s: 1.3, dl: .18 + i * .05 })).join(""),
    ].join("") },
  bolt: { name: "Tia in sai", owner: "griselda", palette: { a: "#9d6bff", b: "#ffe45e", c: "#efe2ff" },
    draw: ({ a, b, c }) => [
      fx(`<g transform="translate(100 100) scale(1.18) translate(-100 -100)">${pc(P.poly([[112, 6], [66, 98], [96, 98], [76, 196], [140, 82], [108, 82], [132, 6]]), c, { sw: 2 })}</g>`, { dl: 0, s: 1.05 }),
      fx(pc(P.poly([[112, 12], [72, 96], [100, 96], [84, 184], [136, 84], [106, 84], [126, 12]]), a, { sw: 2 }), { dl: .04 }),
      fx(pc(P.poly([[114, 30], [90, 92], [108, 92], [100, 140], [122, 88], [104, 88], [118, 30]]), b, { sw: 1.4 }), { dl: .08 }),
      fx(pc(P.ring(100, 176, 46, 36), a, { sw: 1.6, fillRule: "evenodd" }), { dl: .1, s: 1.5, dy: 4 }),
      spark(b, 8, 78, 7, .1),
      [[-54, -30], [58, -52], [-60, 40]].map(([x, y], i) => fx(pc(P.star(100 + x, 100 + y, 11, 3, 4), c, { sw: 1.4 }), { dx: x * .3, dy: y * .3, r: 90, dl: .14 + i * .05 })).join(""),
    ].join("") },
  ballad: { name: "Khúc ca lạc tông", owner: "bardolph", palette: { a: "#2fbf9a", b: "#ffd24a", c: "#d9fff1" },
    draw: ({ a, b, c }) => {
      const note = (x, y, col, k, v) => `<g transform="translate(${x} ${y}) scale(${k})">${pc(P.ell(0, 0, 8, 6), col, { sw: 1.8, tf: "rotate(-20)" })}${pc(P.rr(6, -30, 3, 30, 1), col, { sw: 1.4 })}${v ? pc(`M9,-30 q13,4 10,17 q-3,-9 -10,-9z`, col, { sw: 1.4 }) : pc(P.ell(28, -2, 8, 6), col, { sw: 1.8, tf: "rotate(-20 28 -2)" }) + pc(P.rr(34, -32, 3, 30, 1), col, { sw: 1.4 }) + pc(P.rr(9, -33, 28, 5, 1), col, { sw: 1.4 })}</g>`;
      return [
        [0, 1, 2].map(i => fx(pc(P.ring(100, 100, 30 + i * 10, 24 + i * 10), i % 2 ? b : c, { sw: 1.6, fillRule: "evenodd" }), { s: 1.0 + i * .22, dl: i * .12, dur: .9 })).join(""),
        fx(note(70, 120, a, 1.1, 1), { dx: -26, dy: -60, r: -24, dl: .02 }),
        fx(note(100, 130, b, 1.2, 0), { dx: 6, dy: -76, r: 14, dl: .1 }),
        fx(note(128, 118, c, 1.05, 1), { dx: 34, dy: -56, r: 28, dl: .16 }),
        fx(note(86, 150, c, .8, 1), { dx: -40, dy: -40, r: -40, dl: .22 }),
        fx(note(122, 154, a, .9, 1), { dx: 44, dy: -36, r: 36, dl: .26 }),
        spark(b, 6, 70, 6, .2),
      ].join("");
    } },
  fire: { name: "Lửa kho báu", owner: "hilda", palette: { a: "#ff7a2f", b: "#ffd24a", c: "#ffe9b0" },
    draw: ({ a, b, c }) => {
      const flame = (k, col, dl, dy = 0) => fx(`<g transform="translate(100 ${112 + dy}) scale(${k})">${pc(`M0,-46 C12,-26 32,-14 30,8 C28,30 -28,30 -30,8 C-32,-10 -10,-20 0,-46Z`, col, { sw: 2 })}</g>`, { s: 1.15, dl, dy: -14 });
      return [
        [0, 1, 2].map(i => fx(cloud(100, 70, .8, "#e9e3ec"), { dx: -42 + i * 42, dy: -22 - i % 2 * 16, s: 1.5, dl: .12 + i * .06 })).join(""),
        flame(1.45, "#a83a2a", 0), flame(1.2, a, .04, 2), flame(.85, b, .08, 6), flame(.5, c, .12, 10),
        [0, 1, 2, 3, 4, 5].map(i => { const ang = -Math.PI * (.15 + i * .14); return fx(pc(P.ell(100, 100, 7, 7), "#f2c14e", { sw: 1.6, deco: `<circle cx="100" cy="100" r="3.6" fill="none" stroke="#b8861b" stroke-width="1.2"/>` }), { dx: Math.cos(ang) * 78, dy: Math.sin(ang) * 70 - 6, r: 360, dl: .1 + i * .03 }); }).join(""),
      ].join("");
    } },
  chomp: { name: "Cắn chặt", owner: "chester", palette: { a: "#8f2f3f", b: "#fff6e3", c: "#f27c8f" },
    draw: ({ a, b, c }) => {
      const teeth = Array.from({ length: 7 }, (_, i) => { const t = (i + .5) / 7, x = 176 - 152 * t, y = 96 - 64 * t * (1 - t); return P.poly([[x - 9, y - 3], [x + 9, y - 3], [x, y + 17]]); }).join("");
      const jaw = `${pc(`M24,96 Q100,18 176,96 Q100,64 24,96Z`, a, { sw: 2 })}${pc(teeth, b, { sw: 1.6, lip: false })}`;
      return [
        fx(`<g>${jaw}</g>`, { mode: "in", dy: -84, dl: 0, dur: .8 }),
        fx(`<g transform="translate(8 200) scale(1 -1)">${jaw}</g>`, { mode: "in", dy: 84, dl: 0, dur: .8 }),
        fx(pc(P.star(100, 100, 40, 17, 9), "#ffd24a", { sw: 2 }), { dl: .32, s: 1.2, dur: .5 }),
        spark(c, 8, 74, 7, .3),
        [0, 1, 2, 3].map(i => fx(pc(P.poly([[0, 0], [8, 3], [3, 9]]), "#a8642f", { sw: 1.4 }), { dx: -60 + i * 40, dy: 40 + (i % 2) * 20, r: 200, dl: .3 + i * .04 })).join(""),
      ].join("");
    } },
  heal: { name: "Hồi phục", owner: "bardolph", palette: { a: "#3fcf7a", b: "#ffe45e", c: "#e4ffe9" },
    draw: ({ a, b, c }) => {
      const plus = k => P.poly([[-5, -15], [5, -15], [5, -5], [15, -5], [15, 5], [5, 5], [5, 15], [-5, 15], [-5, 5], [-15, 5], [-15, -5], [-5, -5]].map(([x, y]) => [x * k, y * k]));
      return [
        fx(pc(P.ell(100, 162, 44, 12), c, { sw: 1.6 }), { s: 1.7, dl: 0, dur: 1 }),
        [[-40, 0, 1.4], [30, -10, 1.1], [-10, 20, .9], [52, 28, .8]].map(([x, y, k], i) => fx(`<g transform="translate(${100 + x} ${110 + y})">${pc(plus(k), i % 2 ? c : a, { sw: 1.8, tf: "" })}</g>`, { dy: -52 - i * 6, dl: .05 + i * .08, dur: 1.1 })).join(""),
        [[-20, -4], [44, -26], [-52, 30]].map(([x, y], i) => fx(`<g transform="translate(${100 + x} ${100 + y})">${pc(P.heart(1.1), "#ff6f91", { sw: 1.6 })}</g>`, { dy: -50, dx: i * 6 - 6, dl: .12 + i * .1, dur: 1.1 })).join(""),
        spark(b, 8, 66, 5.5, .15),
      ].join("");
    } },
  burst: { name: "Va chạm (đổi màu)", owner: "", palette: { a: "#ff7a2f", b: "#ffd24a", c: "#fff2d6" }, variants: [
    { name: "Lửa", a: "#ff7a2f", b: "#ffd24a", c: "#fff2d6" }, { name: "Băng", a: "#5ab8e8", b: "#d8f4ff", c: "#ffffff" }, { name: "Độc", a: "#8fd14a", b: "#c06cf0", c: "#f0ffd0" } ],
    draw: ({ a, b, c }) => [
      fx(pc(P.star(100, 100, 86, 50, 14), c, { sw: 2 }), { dl: 0, s: 1.1, dur: .7 }),
      fx(pc(P.star(100, 100, 66, 38, 10, -80), a, { sw: 2 }), { dl: .04, s: 1.1, dur: .7 }),
      fx(pc(P.star(100, 100, 40, 22, 8), b, { sw: 1.6 }), { dl: .08, s: 1.15, dur: .7 }),
      Array.from({ length: 8 }, (_, i) => { const ang = i / 8 * Math.PI * 2; return fx(pc(P.poly([[0, -9], [5, 0], [0, 9], [-5, 0]]), i % 2 ? b : a, { sw: 1.4, tf: "translate(100 100)" }), { dx: Math.cos(ang) * 82, dy: Math.sin(ang) * 82, r: 140, dl: .1 + i * .015 }); }).join(""),
    ].join("") },
};
export const FX_ORDER = ["slash", "bolt", "ballad", "fire", "chomp", "heal", "burst"];
export const drawFx = (key, pal) => { const f = FX[key]; LIT = true; try { return `<g class="fx">${f.draw(pal || f.palette)}</g>`; } finally { LIT = false; } };

/* =====================================================================
   BATTLEFIELD: 6 columns x 3 rows = 18 tiles, 3x3 per side. Paper layers, perspective grid.
   ===================================================================== */
export const BF = (() => {
  const W = 1200, H = 660, yb = 300, yf = 566, wB = 640, wF = 1040, cx = 600, COLS = 6, ROWS = 3;
  const rowY = i => yb + (yf - yb) * i / ROWS;
  const wAt = y => wB + (wF - wB) * (y - yb) / (yf - yb);
  const colX = (j, y) => cx - wAt(y) / 2 + wAt(y) * j / COLS;
  const cell = (c, r) => {
    const y0 = rowY(r), y1 = rowY(r + 1), ym = (y0 + y1) / 2;
    return { x: (colX(c, ym) + colX(c + 1, ym)) / 2, y: ym + 12, s: .56 + .44 * (ym - yb) / (yf - yb), poly: [[colX(c, y0), y0], [colX(c + 1, y0), y0], [colX(c + 1, y1), y1], [colX(c, y1), y1]] };
  };
  const shrink = (poly, k) => { const mx = poly.reduce((a, p) => a + p[0], 0) / 4, my = poly.reduce((a, p) => a + p[1], 0) / 4; return poly.map(([x, y]) => [mx + (x - mx) * k, my + (y - my) * k]); };
  const hills = (y, amp, n, ph, fill) => { const step = W / n; let d = `M${-step},${H} L${-step},${y}`; for (let i = 0; i < n + 2; i++) d += ` Q${-step + (i + .5) * step + ph},${y - amp * 2} ${-step + (i + 1) * step},${y}`; return pc(d + ` L${W + step},${H}Z`, fill, { sw: 2.2 }); };
  const tower = (x, y, w, h, c) => pc(P.poly([[x, y], [x, y - h], [x + w * .15, y - h], [x + w * .15, y - h - 5], [x + w * .38, y - h - 5], [x + w * .38, y - h], [x + w * .62, y - h], [x + w * .62, y - h - 5], [x + w * .85, y - h - 5], [x + w * .85, y - h], [x + w, y - h], [x + w, y]]), c, { sw: 1.6, lip: false });
  const castle = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})">${tower(-40, 0, 24, 46, c)}${tower(-14, 0, 34, 70, c)}${tower(22, 0, 22, 40, c)}${pc(P.poly([[-14, -70], [3, -98], [20, -70]]), "#c8453f", { sw: 1.6 })}${pc(P.rr(-2, -30, 10, 22, 5), THEME === "dark" ? "#ffcf6a" : "#4a2f22", { sw: 0, lip: false, shadow: false })}${THEME === "dark" ? `<rect x="-34" y="-30" width="6" height="9" fill="#ffcf6a"/><rect x="28" y="-24" width="6" height="9" fill="#ffcf6a"/>` : ""}</g>`;
  const tuft = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})">${pc(`M-9,0 L-8,-17 L-3,-6 L0,-24 L4,-6 L9,-18 L9,0Z`, c, { sw: 1.6 })}</g>`;
  const flower = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})">${line("M0,0 V12", "#3f7a4a", 2.4)}${[0, 1, 2, 3, 4].map(i => `<circle cx="${Math.cos(i * 1.2566) * 6}" cy="${Math.sin(i * 1.2566) * 6}" r="4.2" fill="${c}" stroke="${INK}" stroke-width="1.2"/>`).join("")}<circle r="3.4" fill="#ffd24a" stroke="${INK}" stroke-width="1.2"/></g>`;
  const rock = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${pc(`M-16,0 L-12,-12 L-2,-17 L10,-12 L16,0Z`, "#b3a89c", { sw: 1.8, deco: `<path d="M-2,-17 L2,-4 L10,-12Z" fill="#cdc3b6"/>` })}</g>`;

  function render({ figures = [], highlight = null } = {}) {
    const D = THEME === "dark"; if (D) RIM = "rgb(130,120,230)";
    const K = D ? { sky: "#0d0a22", sky2: "#2a1650", h1: "#2a2352", h2: "#201c45", h3: "#171538", castle: "#3a3260", ground: "#12293a", cloud: "#3a3068", tuft: ["#2f7a6a", "#276a5c", "#3a8a70"], flw: ["#c07aff", "#7fe0ff", "#ff7ab0"], ally: ["#1f3f57", "#25495f"], allySide: "#0e2233", en: ["#4a2147", "#55264f"], enSide: "#240f26", strip: "#c9a24a" } : { sky: "#bfe3ea", sky2: "#d3ecdf", h1: "#9fcf9a", h2: "#7fbb85", h3: "#63a875", castle: "#d9cdb8", ground: "#8cc58a", cloud: "#fffaf0", tuft: ["#5ea36a", "#4f9460", "#78b878"], flw: ["#ff8aa8", "#fff0a0", "#c7a6ff"], ally: ["#a9e0d2", "#8fd1c2"], allySide: "#4f9d8f", en: ["#f6c1a4", "#f0a98a"], enSide: "#c8704f", strip: "#f2c14e" };
    const moon = `<g transform="translate(960 120)"><circle r="120" fill="url(#moonGlow)"/>${pc(P.ell(0, 0, 44, 44), "#e8e6ff", { sw: 2.2, deco: `<circle cx="-14" cy="-10" r="9" fill="#c9c6ee"/><circle cx="14" cy="12" r="12" fill="#d3d0f4"/><circle cx="10" cy="-20" r="5" fill="#c9c6ee"/>` })}</g>`;
    const stars = (() => { let r = 5, o = ""; const q = () => (r = (r * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 70; i++) { const x = q() * W, y = q() * 230, z = 1 + q() * 2.2; o += i % 6 === 0 ? `<path class="tw" style="animation-delay:${(q() * 3).toFixed(1)}s" d="${P.star(x, y, z * 3, z * 1, 4)}" fill="#fff6c8"/>` : `<circle class="tw" style="animation-delay:${(q() * 3).toFixed(1)}s" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${z.toFixed(1)}" fill="#e9e6ff" opacity=".8"/>`; } return o; })();
    const sun = `<g transform="translate(980 118)"><g class="sunrays">${Array.from({ length: 12 }, (_, i) => `<g transform="rotate(${i * 30})">${pc(P.poly([[-7, -48], [7, -48], [0, -72]]), "#ffd24a", { sw: 1.6, lip: false })}</g>`).join("")}</g>${pc(P.ell(0, 0, 38, 38), "#ffe27a", { sw: 2.2, deco: `<circle cx="0" cy="0" r="26" fill="#ffd24a"/>` })}</g>`;
    let s = `<svg class="bf" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">`;
    s += `<g data-f=".04">`;
    s += D ? `<defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07051a"/><stop offset=".55" stop-color="#241448"/><stop offset="1" stop-color="#5a2a62"/></linearGradient><radialGradient id="moonGlow"><stop offset="0" stop-color="#b8b4ff" stop-opacity=".55"/><stop offset="1" stop-color="#b8b4ff" stop-opacity="0"/></radialGradient><radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#05030f" stop-opacity=".8"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#skyG)"/>${stars}` : `<rect width="${W}" height="${H}" fill="${K.sky}"/><rect y="150" width="${W}" height="${H}" fill="${K.sky2}" opacity=".6"/>`;
    s += `</g>`;
    s += `<g filter="url(#pp-fibre)"><g data-f=".06">`;
    s += D ? moon : sun;
    s += `<g class="cloudA">${cloud(180, 100, 1.5, K.cloud)}${cloud(520, 70, 1.1, K.cloud)}</g><g class="cloudB">${cloud(790, 150, 1.2, K.cloud)}${cloud(1100, 60, .9, K.cloud)}</g>`;
    s += `</g><g data-f=".14">` + hills(250, 26, 5, 0, K.h1) + castle(250, 236, 1.1, K.castle) + castle(930, 238, .8, K.castle) + `</g>`;
    s += `<g data-f=".26">` + hills(280, 22, 7, 40, K.h2) + `</g>`;
    s += `<g data-f=".42">` + hills(310, 18, 9, 10, K.h3) + `</g>`;
    s += `</g>`;
    s += `<g data-f="1"><rect x="-60" y="${yb - 80}" width="${W + 120}" height="130" fill="url(#${D ? "hazeN" : "hazeL"})" pointer-events="none"/>`;
    // paper ground sheet under the grid
    s += `<g filter="url(#pp-fibre)">${pc(`M-20,${yb - 8} Q300,${yb - 30} 600,${yb - 14} T1220,${yb - 8} L1240,${H + 20} L-40,${H + 20}Z`, K.ground, { sw: 2.4 })}`;
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const { poly } = cell(c, r), ally = c < 3, alt = (r + c) % 2;
      const top = ally ? K.ally[alt] : K.en[alt];
      const side = ally ? K.allySide : K.enSide;
      const p2 = shrink(poly, .955), th = 5 + 4 * r;
      const d = P.poly(p2.map(([x, y]) => [+x.toFixed(1), +y.toFixed(1)]));
      const hl = highlight && highlight.c === c && highlight.r === r;
      const q = shrink(poly, .9), dq = P.poly(q.map(([x, y]) => [+x.toFixed(1), +y.toFixed(1)]));
      s += `<g data-tile="${c},${r}">${pc(d, side, { sw: 2, lip: false, shadow: false, tf: `translate(0 ${th})` })}${pc(d, hl ? "#fff0a0" : top, { sw: 2, lip: !D })}${D ? `<path d="${dq}" fill="none" stroke="${ally ? TEAM.ally : TEAM.enemy}" stroke-opacity=".5" stroke-width="1.6"/>` : ""}</g>`;
    }
    // centre pennant strip between the two sides
    const ya = rowY(0), yz = rowY(ROWS);
    s += `<g opacity=".95">${pc(P.poly([[colX(3, ya) - 3, ya], [colX(3, ya) + 3, ya], [colX(3, yz) + 5, yz], [colX(3, yz) - 5, yz]]), K.strip, { sw: 1.6, lip: false })}</g>`;
    // scenery
    const rng = (seed => () => (seed = (seed * 48271) % 2147483647) / 2147483647)(11);
    const deco = [];
    for (let i = 0; i < 26; i++) { const x = rng() * W; const y = yb + 4 + rng() * 30; if (x > 120 && x < 1080 && y > yb - 8) continue; deco.push([x, y, .5 + rng() * .4]); }
    for (let i = 0; i < 16; i++) { const left = i % 2; const x = left ? 20 + rng() * 120 : 1060 + rng() * 120, y = yb + 30 + rng() * (yf - yb); deco.push([x, y, .6 + (y - yb) / (yf - yb) * .7]); }
    deco.sort((a, b) => a[1] - b[1]).forEach(([x, y, k], i) => { s += i % 5 === 0 ? flower(x, y, k * 1.1, K.flw[i % 3]) : i % 7 === 3 ? rock(x, y, k) : tuft(x, y, k, K.tuft[i % 3]); });
    s += `</g>`;
    // figures, back to front
    const sorted = [...figures].sort((a, b) => cell(a.c, a.r).y - cell(b.c, b.r).y);
    for (const f of sorted) {
      const { x, y, s: k0 } = cell(f.c, f.r), k = k0 * (f.k || 1) * 1.3;
      s += `<g class="slot" data-slot="${f.id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(3)}) translate(-60 -148)"><g class="cast" transform="translate(60 148) skewX(-48) scale(1 .28) translate(-60 -148)" style="filter:brightness(0) blur(1.6px)" opacity="${D ? .45 : .3}">${f.svg}</g><g class="mv"><g class="pop">${f.svg}</g></g></g>`;
    }
    if (D) {
      s += `<g class="fogA" opacity=".5" filter="url(#pp-blur)"><ellipse cx="200" cy="${yb + 20}" rx="260" ry="26" fill="#6a5aa8" opacity=".45"/><ellipse cx="900" cy="${yb + 10}" rx="300" ry="22" fill="#6a5aa8" opacity=".4"/><ellipse cx="600" cy="${yf + 40}" rx="520" ry="26" fill="#2a1a4a" opacity=".5"/></g>`;
      for (let i = 0; i < 18; i++) s += `<circle class="ff" style="animation-delay:${(i * .7).toFixed(1)}s;animation-duration:${(5 + (i % 5)).toFixed(0)}s" cx="${(60 + i * 63) % W}" cy="${yb + 30 + (i * 37) % 260}" r="2.4" fill="#d6ff7a"/>`;
    }
    s += `<g class="fxlayer"></g></g>`;
    if (D) s += `<rect width="${W}" height="${H}" fill="url(#vig)" pointer-events="none"/>`;
    s += `</svg>`;
    return s;
  }
  return { W, H, COLS, ROWS, cell, render };
})();
