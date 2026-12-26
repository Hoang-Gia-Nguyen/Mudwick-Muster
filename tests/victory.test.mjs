import test from "node:test";
import assert from "node:assert/strict";
import { FOES } from "../proto/data.js";
import { LAST_WORDS } from "../proto/content/story/lastwords.js";
test("every boss, and only a boss, has last words in both languages",()=>{
  assert.deepEqual(Object.keys(LAST_WORDS).sort(),Object.keys(FOES).filter(k=>FOES[k].boss).sort());
  const all=Object.values(LAST_WORDS); for(const w of all) { assert.equal(w.length,2); for(const s of w) assert(s.length>8 && s.length<76,s); }
  assert.equal(new Set(all.flat()).size,all.length*2);
});
