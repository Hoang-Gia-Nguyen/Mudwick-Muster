// Every word that jumps off a figure in battle has a Vietnamese version.
import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {popVi} from "../proto/content/vi/pops.js";
import {STATUS,OPPOSITE} from "../proto/data.js";
test("Battle pop-ups are all in Vietnamese",()=>{
  const sim=readFileSync(new URL("../proto/sim.js",import.meta.url),"utf8");
  const fixed=[...sim.matchAll(/\.pop\(\w+(?:\.\w+)?, *"([A-Z][^"]*)"/g)].map(m=>m[1]);
  assert.ok(fixed.length>15);
  const made=[...Object.values(STATUS).map(s=>s.name),...Object.entries(OPPOSITE).map(([a,b])=>`${STATUS[a].name} cancels ${STATUS[b].name}`)];
  for(const text of new Set([...fixed,...made])) assert.notEqual(popVi(text),text,text);
  assert.doesNotMatch(popVi("Slow cancels Haste"),/Slow|Haste|cancels/);
});
