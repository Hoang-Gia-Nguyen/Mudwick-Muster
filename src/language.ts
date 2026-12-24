// The saved action log is independent of language. Replaying it localizes old issues too.
function vietnamese() {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem("misfortune-language") !== "en";
  } catch {
    return true;
  }
}
export const vi = vietnamese();
export const t = (english: string, vietnamese: string) =>
  vi ? vietnamese : english;
const unlocks: Record<string, string> = {
  Amnesty: "Ân xá",
  "Night pilots": "Lái phà đêm",
  Solidarity: "Đoàn kết",
  "Debt collectors": "Người đòi nợ",
  "Lantern League": "Hội Đèn Lồng",
  "Shrine keepers": "Người trông miếu",
};
export const unlockName = (key: string) => (vi ? (unlocks[key] ?? key) : key);
