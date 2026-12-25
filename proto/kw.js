import { icon } from "./icons.js";
// Keyword markup [[Name]] -> highlighted span; tooltips on hover (250 ms), focus and tap. One shared component.
import { KEYWORDS, STATUS } from "./data.js";
import { WORDS } from "./content/vi/words.js";
let lang = "en", onOpen = null, onClose = null;
export const setLang = l => (lang = l);
export const hooks = (o, c) => { onOpen = o; onClose = c; };
const ICON = Object.fromEntries(Object.entries(STATUS).map(([k,s]) => [s.name, icon(k)]));
export const label = n => (lang === "vi" ? WORDS[n] ?? n : n);
export function kw(text) {
  return String(text).replace(/\[\[([^\]]+)\]\]/g, (_, n) => KEYWORDS[n] ? `<span class="kw g-${KEYWORDS[n].g}" tabindex="0" role="button" data-kw="${n}">${ICON[n] ?? ""}${label(n)}</span>` : n);
}
const body = n => { const k = KEYWORDS[n]; const t = k[lang] ?? k.en; const also = [...(k.en.matchAll(/\[\[([^\]]+)\]\]/g))].map(m => m[1]).filter(x => KEYWORDS[x]).slice(0, 3);
  return `<b>${ICON[n] ?? ""} ${label(n)}</b> <small>${label(k.g)}</small><p>${kw(t)}</p>${also.length ? `<small>${lang==="vi"?"Xem thêm":"Also see"}: ${also.map(a => kw(`[[${a}]]`)).join(", ")}</small>` : ""}`; };
let tip, timer;
function ensure() { if (!tip) { tip = document.createElement("div"); tip.id = "kwtip"; tip.setAttribute("role", "tooltip"); document.body.appendChild(tip); } return tip; }
export function openTip(el) {
  const n = el.dataset.kw; if (!KEYWORDS[n]) return; const t = ensure(); t.innerHTML = body(n); t.className = "on"; t.dataset.for = n;
  const r = el.getBoundingClientRect(), w = Math.min(280, innerWidth - 16); t.style.width = w + "px";
  const x = Math.max(8, Math.min(innerWidth - w - 8, r.left)), below = r.bottom + 8 + 120 < innerHeight;
  t.style.left = x + "px"; t.style.top = below ? r.bottom + 8 + "px" : Math.max(8, r.top - t.offsetHeight - 8) + "px";
  el.setAttribute("aria-describedby", "kwtip"); onOpen?.();
}
export function closeTip() { if (tip?.classList.contains("on")) { tip.className = ""; onClose?.(); } }
// A word that appears under a resting mouse is not a hover: opening it would pause a battle nobody asked to pause.
let at = "";
const moved = e => { const now = e.clientX + "," + e.clientY, yes = now !== at; at = now; return yes; };
document.addEventListener("mousemove", moved);
document.addEventListener("mouseover", e => { const real = moved(e), k = e.target.closest?.(".kw"); if (k && real && matchMedia("(hover:hover)").matches) { clearTimeout(timer); timer = setTimeout(() => openTip(k), 250); } });
document.addEventListener("mouseout", e => { if (e.target.closest?.(".kw")) { clearTimeout(timer); closeTip(); } });
document.addEventListener("focusin", e => { const k = e.target.closest?.(".kw"); if (k) openTip(k); });
document.addEventListener("focusout", e => { if (e.target.closest?.(".kw")) closeTip(); });
document.addEventListener("click", e => { const k = e.target.closest?.(".kw"); if (k) { e.stopPropagation(); openTip(k); } else if (!e.target.closest?.("#kwtip")) closeTip(); }, true);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeTip(); });
