// Town map: Mudwick (safe). Time advances one watch per content action; walking is free.
export const TOWN = {
  tavern: { type: "rest", x: 12, y: 60, name: "The Leaky Tankard", tag: "crowd", text: "Tavern. Hire your party, read the Classifieds. Lively at night, nearly empty at noon." },
  ferry: { type: "landmark", x: 32, y: 30, name: "Ferry Landing", text: "A hub and a Haunt: a candidate may be waiting here (see the banner)." },
  customs: { type: "event", x: 36, y: 78, name: "Customs House", event: "customs", tag: "guarded", text: "A scene. Guards are laxer at night: sneaking is one tier better." },
  brawl: { type: "battle", x: 56, y: 56, name: "Dockside Brawl", battle: "brawl", text: "A battle. In a safe area a defeat only Humiliates the party." },
  inn: { type: "inn", x: 14, y: 22, name: "The Inn", text: "Sleep to dawn: heals everyone, refreshes the town's events." },
  library: { type: "scene", name: "Old Library" },
  square: { type: "scene", name: "Fountain Square" },
  newsroom: { type: "scene", name: "The Newsroom" },
  marsh: { type: "gate", x: 86, y: 50, name: "Moat Marsh", text: "A dangerous area. A delve: random map, fog, and the Main's death ends the Journey." },
};
export const TOWN_EDGES = [["tavern", "ferry"], ["tavern", "customs"], ["tavern", "inn"], ["ferry", "brawl"], ["customs", "brawl"], ["brawl", "marsh"]];
export const EVENTS = {
  customs: {
    title: "Customs House",
    text: { day: "A clerk slides three forms across the desk. 'You'll need Permit A. For Permit A, Form A-bis. For A-bis, Permit A.'", night: "A single yawning guard, a snoring ledger, and a Permit stamp on the open desk." },
    options: [
      { label: "Fill the forms out honestly", out: { text: "Forty minutes later you hold a Permit. It is slightly damp.", item: "permit", xp: 10 } },
      { label: "Sneak the stamp", tags: ["sneak"], dice: { need: 4 }, win: { text: "Permit stamped. Nobody was awake enough to mind.", item: "permit", xp: 20 }, lose: { text: "The guard wakes, offended. A fine, and a Permit anyway.", item: "permit", xp: 5, dignity: -15 } },
      { label: "Smash it", req: { cls: "Flailer" }, out: { text: "The desk is now two desks. The Permit is in one of them.", item: "permit", xp: 15 } },
      { label: "Lift the keys", req: { cls: "Skulker" }, out: { text: "The party holds the clerk's keys, a Permit, and a rumour about a nest of frog nets in the marsh.", item: "permit", flag: "frogRumour", xp: 15 } },
    ],
  },
};
export const ITEMS = { permit: "Permit A (damp)" };
