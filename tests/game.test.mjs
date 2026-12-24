import test from "node:test";
import assert from "node:assert/strict";
import {
  fresh,
  act,
  preview,
  level,
  choices,
  hero,
  masks,
  leads,
  offers,
  objective,
} from "../src/game.ts";
import { replay } from "../src/save.ts";
function doAll(s, ...keys) {
  for (const k of keys) act(s, k);
}
function start() {
  const s = fresh(12);
  doAll(s, "play0", "go0");
  s.roll = [5, 2, 3];
  return s;
}
function finish(s, lethal = false, fail = false) {
  let limit = 40;
  while (s.phase !== "end") {
    assert.ok(limit-- > 0);
    if (s.phase === "scene") {
      if (s.act === 2) s.roll = lethal ? [1, 1, 1] : [6, 6, 6];
      act(
        s,
        s.act === 2 && lethal
          ? s.step
            ? "use6"
            : "use1"
          : s.step
            ? "use4"
            : "use3",
      );
    } else if (
      s.phase === "preview" &&
      fail &&
      s.act === 0 &&
      s.step &&
      preview(s).rank < 2
    )
      act(s, "refuse");
    else {
      if (s.phase === "trait" && s.act < 2) assert.equal(offers(s).length, 3);
      act(
        s,
        s.phase === "trait" && s.act < 2 && lethal ? "take2" : choices(s)[0],
      );
    }
  }
}
test("two histories, one witness and distinct next opportunities", () => {
  for (const key of ["pay", "refuse"]) {
    const s = start();
    doAll(s, "use3", "pay", "continue", "use4", key);
    finish(s);
    const paid = key === "pay";
    assert.equal(s.owners[0], paid ? 0 : 1);
    assert.equal(s.won, paid);
    assert.match(s.history[0].body, /fines/);
    assert.ok(!JSON.stringify(s.history).includes("brother"));
    assert.equal(
      objective(s, s.people[3]),
      paid ? "Protect the night crossing" : "Open a rival crossing",
    );
    assert.throws(() => act(s, "continue"));
    assert.equal(s.history.length, 1);
    doAll(s, "paper", "play3");
    assert.deepEqual(leads(s), paid ? [0, 1] : [5, 1]);
  }
});
test("216 allocations, non-consuming preview, both prices, all tiers", () => {
  let viable = 0;
  for (let n = 0; n < 216; n++) {
    const s = start();
    s.roll = [n % 6, Math.floor(n / 6) % 6, Math.floor(n / 36)].map(
      (x) => x + 1,
    );
    if (s.roll.some((x) => x >= 4 && s.roll.reduce((a, b) => a + b) - x >= 7))
      viable++;
    for (const m of masks(s)) {
      const t = structuredClone(s);
      act(t, "use" + m);
      const p = preview(t);
      assert.equal(t.spent, 0);
      for (const key of p.rank < 2 ? ["pay", "refuse"] : ["pay"]) {
        const u = structuredClone(t);
        doAll(u, key, "continue");
        assert.equal(u.phase, "scene");
        assert.ok(masks(u).length > 0);
        assert.ok(masks(u).every((k) => !(k & m)));
        assert.deepEqual(u.roll, s.roll);
      }
    }
  }
  assert.equal(viable, 93);
  assert.deepEqual(
    [1, 2, 3, 4, 5, 6].map((n) => level(n, false)),
    [0, 1, 1, 2, 2, 3],
  );
  assert.deepEqual(
    Array.from({ length: 11 }, (_, i) => level(i + 2, true)),
    [0, 0, 0, 1, 1, 2, 2, 2, 2, 3, 3],
  );
});
test("victory independent of survival, explicit change of goal", () => {
  for (const death of [true, false])
    for (const change of [true, false]) {
      const s = start();
      doAll(s, "use3", "pay", "continue", "use4", "refuse", "continue");
      if (change) act(s, "switch");
      finish(s, death);
      assert.equal(s.won, change);
      assert.equal(!!hero(s).dead, death);
      assert.equal(hero(s).legacy === -1, death);
    }
});
test("long campaigns retain three living candidates and protected portraits", () => {
  for (const lethal of [true, false]) {
    const s = fresh(22);
    for (let n = 1; n <= 60; n++) {
      s.power[0] += 10;
      assert.equal(new Set(s.roster).size, 3);
      for (const i of s.roster) assert.ok(!s.people[i].dead);
      act(s, "play" + s.roster[0]);
      assert.equal(leads(s).length, 2);
      finish(s, lethal);
      assert.equal(s.history.length, n);
      if (lethal) assert.ok(s.dead);
      const ids = s.people.filter((c) => c.face >= 0).map((c) => c.face);
      assert.equal(ids.length, new Set(ids).size);
      act(s, "paper");
    }
  }
});
test("backups reject invalid histories and preserve pending choice", () => {
  const a = { version: 1, seed: 13, actions: ["play0", "go1", "use3"] };
  const s = fresh(13);
  doAll(s, ...a.actions);
  assert.deepEqual(replay(a).state, s);
  for (const bad of [
    null,
    {},
    { ...a, version: 2 },
    { ...a, actions: ["play99"] },
    { ...a, actions: ["pay"] },
  ])
    assert.throws(() => replay(bad));
});
test("early death, unlock persistence and new routes", () => {
  const s = start();
  doAll(s, "use3", "pay", "continue", "use4", "refuse");
  finish(s);
  assert.ok(s.unlocks.includes("Night pilots"));
  assert.ok(s.unlocks.includes("Lantern League"));
  doAll(s, "paper", "play3", "go5");
  doAll(s, "use1", "pay", "continue", "use2", "pay", "continue", "take0");
  assert.equal(leads(s).length, 3);
  assert.ok(s.unlocks.includes("Night pilots"));
  assert.equal(s.owners[0], 0);
  const t = fresh(1);
  t.history.push({}, {});
  doAll(t, "play0", "go4");
  t.people[0].dice = [2, 1, 4];
  t.roll = [1, 1, 1];
  act(t, "use1");
  assert.ok(preview(t).danger);
  doAll(t, "pay", "continue");
  assert.equal(t.phase, "end");
  assert.ok(t.dead && !t.won);
});
