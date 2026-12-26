// The Moat Cup: the card on the Arena panel, a match with a house rule, the prize, a reload and the record.
import {chromium} from "playwright";
import assert from "node:assert/strict";
import { open, stage, strong, team } from "./play.mjs";

const widths=process.env.WIDTH?[Number(process.env.WIDTH)]:[375,1280];
const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
try{
  for(const width of widths) {
    // Two matches already won, and a party strong enough for the third.
    const {p,click,state,edit,look,done}=await open(browser,{width,quiet:true,change:s=>{ s.cup=2; strong(s); }}), arena=async()=>{ await click("town"); await click("sel",'[data-id="brawl"]'); };
    await arena();
    assert.match(await p.locator(".cup").innerText(),/2\/10[\s\S]*Ca Đêm Nghĩa Địa[\s\S]*Tắt hết đèn/);
    await p.locator(".cup").scrollIntoViewIfNeeded(); await look("card");
    await click("cup"); assert.match(await p.locator(".muster h2").innerText(),/Ca Đêm Nghĩa Địa/);
    assert(await p.locator("body.night").count(),"lamps out by day"); await look("setup");
    await p.reload(); await p.locator('[data-act="fight"]').waitFor();
    assert.equal((await state()).J.encounter.cup,2);
    await click("fight"); await click("stopb"); await p.locator('[data-act="afterbattle"]').waitFor();
    assert.match(await p.locator("#after").innerText(),/3\/10[\s\S]*cấp 5/);
    await p.locator("#after .cup").scrollIntoViewIfNeeded(); await look("prize");
    let s=await state(); assert.equal(s.cup,3); assert.equal(s.J.watch,1); assert.equal(s.J.xp[s.J.main],940+56);
    await click("afterbattle"); assert(await p.locator('[data-act="cup"]').isDisabled());
    // The next day brings the next team, and new practice partners.
    await click("town"); await click("sel",'[data-id="inn"]'); await click("go"); await click("sel",'[data-id="brawl"]');
    assert.match(await p.locator(".cup").innerText(),/Đồ Dùng Văn Phòng/);
    await click("cup"); await click("cancelsetup"); assert.equal((await state()).cup,3);
    // Relics and a grown party make the visitors stronger, and the card says so.
    await edit(s=>{ s.J.relics=["fang","pie"]; for(const k of [s.J.main,...s.J.party]) s.J.xp[k]=2910; }); await arena(); assert.match(await p.locator(".cup").innerText(),/mạnh thêm 6 cấp vì bạn mang cổ vật/);
    await p.locator(".cup .primary").scrollIntoViewIfNeeded(); await look("stronger");
    // A finished cup, then the record.
    await edit(s=>{ s.cup=10; }); await arena(); assert(await p.locator(".cup.won").count()); assert.equal(await p.locator('[data-act="cup"]').count(),0);
    await click("home"); await click("book"); assert.match(await p.locator("dialog").innerText(),/Cúp Hào Nước 10\/10/);
    await click("closedlg"); 
    await done();
    console.log(`Cup card, house rule, prize, next day and record OK at ${width}`);
  }
}finally{await browser.close()}
