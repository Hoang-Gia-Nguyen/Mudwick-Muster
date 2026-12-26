// Plain words about a battle: who is in danger before it starts, and why it went the way it did afterwards.
import { attackRange } from "./sim.js";
import { WORDS } from "./content/vi/words.js";

const pct=(part,whole)=>Math.round(part/Math.max(1,whole)*100);
const reach=u=>attackRange(u.attack).max;

// Foes after each hero: {p0:{now:[names], soon:[names]}}
export function threats(setup,aims) {
  const out={};
  for(const {from,to,now} of aims) (out[to]??={now:[],soon:[]})[now?"now":"soon"].push(setup.units.find(u=>u.id===from).name);
  return out;
}
export function threatLine(threat,tr) {
  if(!threat) return `<p class="aimed calm">${tr("Nobody is after them yet","Chưa bị ai nhắm tới")}</p>`;
  const part=(list,text)=>list.length?`${text} <b>${list.join(", ")}</b>`:"";
  return `<p class="aimed ${threat.now.length?"hot":""}">⚠ ${[part(threat.now,tr("These foes can hit them right away:","Kẻ có thể đánh ngay:")),part(threat.soon,tr("These foes are after them:","Kẻ đang nhắm tới:"))].filter(Boolean).join(" · ")}</p>`;
}
// One line of advice about where somebody stands before the fight, or nothing.
export function standAdvice(setup,aims,tr) {
  const team=setup.units.filter(u=>!u.side), after=u=>aims.filter(a=>a.to===u.id).length;
  const far=team.find(u=>reach(u)>=3 && u.col===2);
  if(far) return tr(`${far.name} fights from range, so the back column is safer.`,`${far.name} đánh từ xa nên đứng cột sau sẽ an toàn hơn.`);
  const hurt=team.find(u=>u.hp<u.maxHp*.4 && after(u));
  if(hurt) return tr(`${hurt.name} is badly hurt and a foe is after them. Keep them at the back.`,`${hurt.name} đang yếu máu mà địch lại nhắm vào. Bạn nên xếp họ lùi về sau.`);
  const crowded=team.find(u=>after(u)>=3);
  return crowded ? tr(`All the foes are after ${crowded.name}. Try moving them back.`,`Cả ba kẻ địch đều nhắm vào ${crowded.name}. Bạn thử xếp họ lùi lại xem.`) : "";
}

// What the replays of a lost fight showed, in one sentence. name(key) and style(key,index) give the words on screen.
export function lessonLine({base,runs,best},{name,style},tr) {
  if(base>=runs*.7) return tr(`So close: this line-up wins ${base} of ${runs} fights like this one.`,`Suýt thắng: đánh ${runs} trận tương tự thì đội hình này thắng ${base}.`);
  if(!best) return tr("No single change of place or style would have turned this fight. More levels or relics would.","Trận này đổi một chỗ đứng hay một lối đánh cũng không cứu được. Bạn cần thêm cấp hoặc cổ vật.");
  const what=change(best,{name,style},tr);
  return tr(`Worth trying: ${what}. That wins ${best.wins} of ${runs} fights like this one; your line-up wins ${base}.`,`Nên thử: ${what}. Đánh ${runs} trận tương tự thì thắng ${best.wins}, còn giữ đội hình cũ chỉ thắng ${base}.`);
}
function change(best,{name,style},tr) {
  const col=[["back","sau"],["middle","giữa"],["front","trước"]][best.col], row=[["top","trên"],["middle","giữa"],["bottom","dưới"]][best.row];
  return {
    move:()=>tr(`${name(best.key)} in the ${col[0]} column, ${row[0]} row`,`xếp ${name(best.key)} ở cột ${col[1]}, hàng ${row[1]}`),
    swap:()=>tr(`${name(best.key)} and ${name(best.with)} trading places`,`đổi chỗ ${name(best.key)} với ${name(best.with)}`),
    style:()=>tr(`${name(best.key)} using “${style(best.key,best.style)}”`,`cho ${name(best.key)} đổi sang lối đánh “${style(best.key,best.style)}”`),
    heal:()=>tr("everyone at full HP","cả đội vào trận khi đầy máu")
  }[best.kind]();
}
// The same search before the fight, after the change was made for the player.
export function coachLine({base,runs,best},words,tr) {
  if(!best) return tr("No single change of place or style helps much here. Try other heroes, or raise their levels first.","Đổi một chỗ đứng hay một lối đánh cũng không khá hơn mấy. Bạn thử đổi tướng, hoặc lên thêm cấp rồi quay lại.");
  return tr(`Done: ${change(best,words,tr)}. Rehearsals won go from ${base} to ${best.wins} of ${runs}.`,`Đã ${change(best,words,tr)}. Diễn tập ${runs} lần, số trận thắng tăng từ ${base} lên ${best.wins}.`);
}
// Why it ended like this. `setup` is the field before the fight, `result` comes from simulate().
export function recap(setup,result,{foeLevel=1,partyLevel=1,night=false,taught=""},tr) {
  const party=result.units.filter(u=>!u.side), foes=result.units.filter(u=>u.side);
  const best=[...party].sort((a,b)=>b.dealt-a.dealt)[0], wall=[...party].sort((a,b)=>b.taken-a.taken)[0];
  const dealt=party.reduce((n,u)=>n+u.dealt,0), taken=party.reduce((n,u)=>n+u.taken,0);
  const out=[];
  if(result.result==="victory") {
    out.push(tr(`${best.name} dealt the most damage (${pct(best.dealt,dealt)}%).`,`${best.name} gây nhiều sát thương nhất (${pct(best.dealt,dealt)}%).`));
    if(wall!==best && taken) out.push(tr(`${wall.name} took the most hits for the team (${pct(wall.taken,taken)}%).`,`${wall.name} chịu đòn nhiều nhất cho cả đội (${pct(wall.taken,taken)}%).`));
    const star=[...party].filter(u=>u.fired).sort((a,b)=>b.fired-a.fired)[0];
    if(star) out.push(tr(`${star.name}’s specialty “${star.forte.name[0]}” worked ${star.fired} ${star.fired>1?"times":"time"}.`,`Sở trường “${star.forte.name[1]}” của ${star.name} phát huy ${star.fired} lần.`));
    const weak=party.filter(u=>u.alive).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];
    if(weak && weak.hp<weak.maxHp*.3) out.push(tr(`${weak.name} has only ${pct(weak.hp,weak.maxHp)}% HP left. Heal before the next fight.`,`${weak.name} chỉ còn ${pct(weak.hp,weak.maxHp)}% máu. Nên hồi máu trước trận tới.`));
    return out;
  }
  if(result.result==="standoff") {
    out.push(tr(`Not enough damage: the foes kept ${pct(foes.reduce((n,u)=>n+u.hp,0),foes.reduce((n,u)=>n+u.maxHp,0))}% of their HP.`,`Phe mình đánh chưa đủ mạnh: địch vẫn còn ${pct(foes.reduce((n,u)=>n+u.hp,0),foes.reduce((n,u)=>n+u.maxHp,0))}% máu.`));
    if(taught) out.push(taught);
    return out;
  }
  // The first to fall is where the fight started to go wrong.
  const first=result.died.find(id=>party.some(u=>u.id===id)), lead=party.find(u=>u.id===first) ?? wall, start=setup.units.find(u=>u.id===lead.id);
  const [killer,amount]=Object.entries(lead.hitBy).sort((a,b)=>b[1]-a[1])[0]??[], foe=foes.find(u=>u.id===killer);
  if(foe) out.push(tr(`${foe.name} did the most harm to ${lead.name}: ${amount} damage, ${pct(amount,lead.taken)}% of what they took.`,`${foe.name} đánh ${lead.name} đau nhất: ${amount} sát thương, chiếm ${pct(amount,lead.taken)}% số đòn phải chịu.`));
  if(taught) return [taught,...out]; // the useful line first: on a phone the rest may sit below the fold
  const tips=[];
  if(start.hp<start.maxHp*.6) tips.push(tr(`${lead.name} went in with only ${pct(start.hp,start.maxHp)}% HP. Heal first next time.`,`${lead.name} vào trận khi chỉ còn ${pct(start.hp,start.maxHp)}% máu. Lần sau hãy hồi máu trước.`));
  if(foeLevel>partyLevel+1) tips.push(tr(`The foes were level ${foeLevel}, your best hero level ${partyLevel}. Replay an easier stage first.`,`Địch cấp ${foeLevel} còn phe mình mới cấp ${partyLevel}. Bạn đánh lại một màn dễ hơn để lên cấp nhé.`));
  if(reach(start)>=3 && start.col===2) tips.push(tr(`${lead.name} fights from range but started in front. Try the back column.`,`${lead.name} đánh từ xa mà lại đứng hàng đầu. Thử xếp ở cột sau.`));
  if(taken && lead.taken/taken>.5) tips.push(tr(`${pct(lead.taken,taken)}% of all hits landed on ${lead.name}. Put a sturdier friend in front.`,`${pct(lead.taken,taken)}% sát thương dồn vào ${lead.name}. Hãy cho một đồng đội khỏe hơn đứng trước.`));
  if(lead.col>2) tips.push(tr(`${lead.name} ended up on the enemy side, where hits hurt 25% more.`,`${lead.name} đã lấn sang sân địch, ở đó bị đánh đau hơn 25%.`));
  if(night) tips.push(tr("Skills miss more often at night. Sleep at the inn first to fight by day.","Ban đêm kỹ năng dễ trượt hơn. Ngủ ở nhà trọ trước thì sẽ được đánh vào ban ngày."));
  if(!tips.length) tips.push(tr(`The foes still had ${pct(foes.reduce((n,u)=>n+u.hp,0),foes.reduce((n,u)=>n+u.maxHp,0))}% HP. More levels or relics would help.`,`Địch vẫn còn ${pct(foes.reduce((n,u)=>n+u.hp,0),foes.reduce((n,u)=>n+u.maxHp,0))}% máu. Bạn cần thêm cấp hoặc cổ vật.`));
  return [...out,...tips.slice(0,2)];
}
export const whyBox=(lines,title)=>lines?.length?`<div class="why"><b>${title}</b><ul>${lines.map(x=>`<li>${x}</li>`).join("")}</ul></div>`:"";

// What a boss will do, said before the fight: nothing in it should come as an unfair surprise.
export const bossCard=(units,tr,kw)=>units.filter(u=>u.side && u.turn).map(u=>`<div class="bossplan"><b>♛ ${u.name}</b>
  <p><b>${tr("Ultimate","Tuyệt chiêu")} · ${u.ult.name}</b> ${kw(tr(u.ult.text,u.ult.vi ?? WORDS[u.ult.text]))}</p>
  <p><b>${tr("Below half HP","Khi còn dưới nửa máu")} · ${u.turn.name}</b> ${kw(tr(u.turn.text,u.turn.vi))} ${tr("It also shakes off harmful effects.","Hiệu ứng xấu trên người cũng mất hết.")}</p></div>`).join("");
// The same for ordinary foes, one line per kind.
export const foeSkills=(units,tr,kw,token)=>units.filter((u,i)=>u.side && u.skill && units.findIndex(x=>x.key===u.key)===i).map(u=>
  `<p>${token(u.key,"38px")}<span><b>${u.name} · ${u.skill.name}</b> ${kw(tr(u.skill.text.a,u.skill.vi[0]))} <small>${tr(`Every ${u.skill.cd} turns.`,`Cứ ${u.skill.cd} lượt một lần.`)}</small></span></p>`).join("");
