import test from "node:test"; import assert from "node:assert/strict";
import { mapOrder } from "../proto/engine/saga.js";
const S=(at,step,wins=[],x={})=>({saga:{at,step,picks:[],clips:0},history:wins.map(route=>({win:true,route})),unlocked:[],J:{main:"hilda",xp:{hilda:x.xp??0},retreat:x.retreat}});
test("the place that matters now leads the world map, and none is lost",()=>{
  for(const [state,level,lead,why] of [
    [S(0,0),1,"marsh","new"],[S(0,2),1,"marsh","story"],[S(1,0,["bridge"]),6,"marsh","fit"],[S(1,2,["bridge"]),6,"regret","story"],[S(2,2,["bridge","regret"]),9,"press","story"],
    [S(3,0,["bridge","regret","press"]),5,"regret","fit"],[S(3,0,["bridge","regret","press"]),10,"press","fit"],[S(3,0,["bridge","regret","press"],{xp:6000}),19,"reunion","new"],
    [S(1,2,["bridge"],{retreat:{region:"marsh",floor:2}}),6,"marsh","paused"]]) {
    const {ids,why:w}=mapOrder(state,level); assert.equal(ids[0],lead); assert.equal(w,why); assert.deepEqual([...ids].sort(),["marsh","press","regret","reunion"]);
  }
});
