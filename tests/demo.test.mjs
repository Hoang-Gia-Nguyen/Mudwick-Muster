import test from "node:test"; import assert from "node:assert/strict";
import { CHARACTERS } from "../proto/data.js"; import { demo } from "../proto/engine/demo.js";
test("every hero shows an ultimate and at least one more thing of their own in a short show fight",()=>{
  const short=[]; for(const key of Object.keys(CHARACTERS)) for(const style of [0,1]) { const d=demo({key,level:8,style,mates:[{key:"reginald",level:8},{key:"bardolph",level:8}]}); if(!d.kinds.includes("ult") || d.kinds.length<2) short.push(`${key}/${style}: ${d.kinds}`); assert(d.frames.length<=38,key); }
  assert.deepEqual(short,[]);
});
