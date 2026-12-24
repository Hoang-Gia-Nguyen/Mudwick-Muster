// Image-based battle sprites (AI chibi cutouts and their pixel-art versions), same contract as drawSide():
// returns an SVG fragment in the 120x160 figure box with feet on y=148, so BF.render() and the lunge/hit animations work unchanged.
// Files: sprites/<key>_chibi_<pose>.png (HD) and sprites/<key>_pix_<pose>.png (pixel). Poses: idle, wind, strike, hurt.
// Frames of one character share a crop box so they stay aligned; the sprite is scaled by height, `k` evens out character sizes.
export const CHIBI = {
  reginald: { name: "Reginald", k: 1.0, aspect: 624 / 715 },
  griselda: { name: "Griselda", k: 1.0, aspect: 608 / 709 },
  hilda:    { name: "Hilda",    k: 1.12, aspect: 606 / 684 },
  bardolph: { name: "Bardolph", k: 1.0, aspect: 595 / 697 },
  chester:  { name: "Chester",  k: 0.85, aspect: 588 / 609 },
};
export const CHIBI_NAMES = {
  reginald: "Tướng giữ cổng: mũ sắt móp, ria xám, khiên chổi",
  griselda: "Phù thủy tóc rối, sách phép, vịt ma trên vai",
  hilda: "Rồng chủ nhà, kính nhỏ, sổ nợ",
  bardolph: "Nhạc sĩ lang thang, mũ lông đỏ, đàn sọ người",
  chester: "Mimic rương lịch sự, nơ con bướm",
};
export const CHIBI_VARIANTS = Object.fromEntries(Object.keys(CHIBI).map(k => [k, [{ name: "Gốc" }]]));
export const POSES = ["idle", "wind", "strike", "hurt"];
export const src = (key, pose = "idle", style = "hd") => `sprites/${key}_${style === "pix" ? "pix" : "chibi"}_${pose}.png`;

export function drawChibi(key, _variant = 0, { flip = false, id = "", style = "hd", pose = "idle", nohalo = false } = {}) {
  const c = CHIBI[key];
  const H = 150 * c.k, W = H * c.aspect;
  const px = style === "pix" ? ' style="image-rendering:pixelated"' : "";
  const body = `<g class="fig"${id ? ` data-id="${id}"` : ""}><ellipse cx="60" cy="148" rx="${34 * c.k}" ry="6" fill="#000" opacity=".28"/>` +
    `<g class="bob"><image class="sp" data-key="${key}" data-style="${style}" href="${src(key, pose, style)}" x="${60 - W / 2}" y="${148 - H}" width="${W}" height="${H}" preserveAspectRatio="xMidYMax meet"${px}/></g></g>`;
  return flip ? `<g transform="translate(120 0) scale(-1 1)">${body}</g>` : body;
}

// swap a figure to a pose for `ms`, then back to idle
export function setPose(root, pose, ms = 0) {
  const im = root && root.querySelector && root.querySelector("image.sp");
  if (!im) return;
  im.setAttribute("href", src(im.dataset.key, pose, im.dataset.style));
  if (ms) setTimeout(() => im.setAttribute("href", src(im.dataset.key, "idle", im.dataset.style)), ms);
}
export const preload = style => POSES.forEach(p => Object.keys(CHIBI).forEach(k => { const i = new Image(); i.src = src(k, p, style); }));
