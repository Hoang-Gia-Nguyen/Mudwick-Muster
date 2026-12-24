import { act, fresh } from "./game.ts";
export type Save = { version: 1; seed: number; actions: string[] };
export function replay(input: unknown) {
  const data = input as Save;
  if (
    data?.version !== 1 ||
    !Number.isInteger(data.seed) ||
    data.seed < 0 ||
    data.seed > 4294967295 ||
    !Array.isArray(data.actions) ||
    data.actions.length > 50000
  )
    throw Error("Unsupported backup");
  const s = fresh(data.seed);
  for (const command of data.actions) act(s, command);
  return {
    state: s,
    save: { version: 1 as const, seed: data.seed, actions: data.actions },
  };
}
export const newSave = (): Save => ({
  version: 1,
  seed: crypto.getRandomValues(new Uint32Array(1))[0],
  actions: [],
});
export function connect() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open("daily-misfortune", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("game");
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
export function snapshot(db: IDBDatabase, revision?: number, save?: Save) {
  return new Promise<{ rev: number; save: Save } | undefined>(
    (resolve, reject) => {
      const t = db.transaction("game", save ? "readwrite" : "readonly"),
        store = t.objectStore("game");
      const read = store.get("district");
      let result: { rev: number; save: Save } | undefined;
      read.onsuccess = () => {
        result = read.result;
        if (!save) return;
        if ((result?.rev ?? 0) !== revision) {
          t.abort();
          return;
        }
        if (result && result.save.seed !== save.seed)
          store.put(result, "previous");
        result = { rev: revision! + 1, save };
        store.put(result, "district");
      };
      t.oncomplete = () => resolve(result);
      t.onabort = () =>
        reject(
          Error(
            "Save conflict or storage full. Reload to check your last saved turn.",
          ),
        );
    },
  );
}
