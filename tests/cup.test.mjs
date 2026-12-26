import test from "node:test";
import assert from "node:assert/strict";
import {CUP,PARTNERS,RULES} from "../proto/content/story/cup.js";
import {CHARACTERS,FOES} from "../proto/data.js";
import {arenaLevel,cupBattle,cupUp,cupWins,nextMatch,practice,winMatch} from "../proto/engine/cup.js";
import {LEVELS} from "../proto/engine/levels.js";
import {buildSetup,simulate} from "../proto/sim.js";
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

test("visitors prepare for relics always, and for levels and Advances when foes match the party", () => {
  const s=fresh(); assert.deepEqual(cupUp(s),{relics:0,party:0}); assert.equal(cupBattle(s).lvl,CUP[0].lvl);
  s.J.relics=["fang","pie"]; assert.equal(cupBattle(s).lvl,CUP[0].lvl+6);
  s.J.xp={reginald:LEVELS[13]}; s.advances={reginald:1}; assert.deepEqual(cupUp(s),{relics:6,party:21});
  s.even=false; assert.deepEqual(cupUp(s),{relics:6,party:0});
  s.cup=10; assert.deepEqual(cupUp(s),{relics:0,party:0});
});

test("at the suggested level a mixed party that changes nothing can lose, and never has no chance", () => {
  const heroes=Object.keys(CHARACTERS).filter(k=>k!=="journeyman");
  CUP.forEach((m,q)=>{
    let won=0, n=q+1; const N=120, roll=k=>{ n=(n*48271)%2147483647; return n%k; }, {headStart,dark,foeHp}=RULES[m.rule]??{};
    for(let i=0;i<N;i++) {
      const used=new Set(), left=[...heroes], party=[0,1,2].map(z=>{
        const key=left.splice(roll(left.length),1)[0], styleIndex=roll(2); let [col,row]=CHARACTERS[key].styles[styleIndex].home;
        for(let t=0;used.has(col+","+row);t++) { row=(row+1)%3; if(t%3===2) col=(col+1)%3; }
        used.add(col+","+row); return {key,isMain:!z,level:Math.max(1,m.level-(z?1:0)),styleIndex,hpPct:1,col,row};
      });
      won+=simulate(buildSetup(party,m.foes,{lvl:m.lvl,foeHp}),{seed:i+1,lethal:true,night:!!dark,relics:[],...(headStart?{headStart:{0:0,1:headStart}}:{})}).result==="victory";
    }
    assert.ok(won/N>=.45 && (q<4 || won/N<=.95),`match ${q+1}: ${won}/${N}`);
  });
});
