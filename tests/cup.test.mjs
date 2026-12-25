import test from "node:test";
import assert from "node:assert/strict";
import {CUP,PARTNERS,RULES} from "../proto/content/story/cup.js";
import {CHARACTERS,FOES} from "../proto/data.js";
import {arenaLevel,cupBattle,cupWins,nextMatch,practice,winMatch} from "../proto/engine/cup.js";
import {buildSetup} from "../proto/sim.js";
import {pack,unpack} from "../proto/engine/transfer.js";
import {load} from "../proto/engine/save.js";

const fresh=()=>{ const s=load({getItem:()=>null}); s.J={main:"reginald",party:[],relics:[],xp:{},hp:{},watch:0,seed:1}; return s; };

test("every match has known visitors, two languages and room on the field", () => {
  assert.equal(CUP.length,10);
  CUP.forEach((m,i)=>{
    for(const f of m.foes) assert.ok(FOES[f],f);
    assert.ok(!m.rule || RULES[m.rule]);
    assert.ok(!i || m.level>=CUP[i-1].level);
    for(const [who,en,vi] of [m.before,m.after]) assert.ok(CHARACTERS[who] && en && vi && en!==vi);
    const spots=buildSetup([{key:"reginald",isMain:true}],m.foes,{lvl:m.lvl}).units.filter(u=>u.side).map(u=>u.col+","+u.row);
    assert.equal(new Set(spots).size,m.foes.length);
  });
  for(const pair of PARTNERS) for(const f of pair) assert.ok(FOES[f],f);
});

test("a match pays once, in order, and practice teaches further for good", () => {
  const s=fresh(); assert.equal(arenaLevel(s),4);
  assert.equal(winMatch(s,3,0),null); assert.equal(cupWins(s),0);
  CUP.forEach((m,i)=>{
    assert.equal(cupBattle(s).cup,i); s.J.relics=[];
    const won=winMatch(s,i,7);
    assert.equal(!!won.relic,m.prize==="relic"); assert.equal(won.last,i===9);
    assert.equal(winMatch(s,i,7),null);
  });
  assert.equal(nextMatch(s),null); assert.equal(cupBattle(s),null); assert.equal(arenaLevel(s),7);
});

test("full hands keep their relics, and daily journeys have no cup", () => {
  const s=fresh(); s.cup=1; s.J.relics=["a","b","c","d","e"];
  assert.equal(winMatch(s,1,0).relic,null); assert.equal(s.J.relics.length,5);
  s.J.daily="2026-12-25"; assert.equal(nextMatch(s),null); assert.equal(arenaLevel(s),4); assert.equal(winMatch(s,2,0),null);
  s.J.watch=6; assert.deepEqual(practice(s,9),{foes:["brawler","slinger"],lvl:1});
});

test("practice starts with the known pair, then changes partners by day", () => {
  const s=fresh(); assert.deepEqual(practice(s,1).foes,["brawler","slinger"]);
  s.J.watch=2; const a=practice(s,3); s.J.watch=4; const b=practice(s,1);
  assert.notDeepEqual(a.foes,b.foes); assert.equal(a.lvl,2); assert.equal(b.lvl,1);
});

test("the cup travels with the save and a broken count is refused", async () => {
  const s=fresh(); s.J=null; s.cup=4;
  assert.equal((await unpack(await pack(s))).cup,4);
  s.cup="4"; await assert.rejects(unpack(await pack(s)),/damaged/);
  assert.equal(load({getItem:()=>JSON.stringify({unlocked:[],history:[],version:2})}).cup,0);
});
