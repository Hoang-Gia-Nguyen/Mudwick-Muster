// A journey started on one device goes on in a separate browser, by code and by file, and can be undone there.
import {chromium} from "playwright";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const browser=await chromium.launch({executablePath:process.env.CHROMIUM}), url=process.env.GAME_URL||"http://localhost:5183";
try{ for(const [width,lang] of [[1280,"vi"],[375,"vi"],[800,"en"]].filter(([w])=>!process.env.WIDTH || w===Number(process.env.WIDTH))) {
  const errors=[];
  const device=async()=>{
    const c=await browser.newContext({viewport:{width,height:830},acceptDownloads:true}), p=await c.newPage(); p.setDefaultTimeout(20000);
    p.on("pageerror",e=>errors.push(e.message)); p.on("response",r=>{if(r.status()>=400)errors.push(r.url())});
    await p.goto(url); await p.selectOption("#lang",lang);
    return {c,p,click:(a,x="")=>p.locator(`[data-act="${a}"]${x}`).first().click(),state:()=>p.evaluate(()=>JSON.parse(localStorage.dm2)),
      shot:async name=>{ await p.waitForTimeout(500);
        assert(await p.evaluate(()=>{const d=document.querySelector("dialog");return document.documentElement.scrollWidth<=innerWidth && (!d.open || d.scrollWidth<=d.clientWidth)}),name+" overflow");
        if(process.env.SHOTS) await p.screenshot({path:`${process.env.SHOTS}/transfer-${width}-${name}.png`}); }};
  };
  const code=async d=>{ await d.p.waitForFunction(()=>document.querySelector("#mycode")?.value.startsWith("MM")); return d.p.locator("#mycode").inputValue(); };
  const a=await device(), b=await device();
  // Device A walks into the marsh.
  await a.click("newjourney"); await a.click("inspect"); await a.click("main"); await a.click("hire"); await a.click("hire");
  await a.click("sel",'[data-id="marsh"]'); await a.click("go"); await a.click("enterdelve");
  await a.click("settings"); await a.click("transfer"); const text=await code(a); await a.shot("code");
  await a.click("copycode"); await a.p.waitForFunction(()=>document.querySelector("#copied").textContent);
  const [file]=await Promise.all([a.p.waitForEvent("download"),a.click("filecode")]);
  assert.match(file.suggestedFilename(),/^mudwick-.*\.txt$/); assert.equal(await readFile(await file.path(),"utf8"),text);
  // Device B is new: the title offers it, a cut code changes nothing, the full one shows both saves first.
  await b.shot("title"); await b.click("transfer"); await b.p.fill("#theircode",text.slice(0,-20)); await b.click("readcode");
  await b.p.locator('[role="alert"]').waitFor(); await b.shot("cut"); const before=await b.p.evaluate(()=>localStorage.dm2??null);
  await b.p.fill("#theircode",text); await b.click("readcode"); await b.p.locator('[data-act="usecode"]').waitFor(); await b.shot("compare");
  assert.equal(await b.p.evaluate(()=>localStorage.dm2??null),before);
  await Promise.all([b.p.waitForEvent("load"),b.click("usecode")]); await b.p.locator("[data-screen]").first().waitFor();
  const [sa,sb]=[await a.state(),await b.state()]; assert.deepEqual(sb.J,sa.J); assert.deepEqual(sb.unlocked,sa.unlocked); assert.equal(sb.J.delve.floor,1);
  if(await b.p.locator('[data-act="continue"]').count()) await b.click("continue");
  await b.p.locator(".pathmap").waitFor(); await b.shot("arrived");
  // A file works as well, and the earlier save can be brought back.
  await a.click("closedlg"); await b.click("settings"); await b.click("transfer"); await code(b);
  await b.p.setInputFiles("#codefile",await file.path()); await b.p.locator('[data-act="usecode"]').waitFor(); await b.click("transfer"); await code(b);
  assert.equal(await b.p.locator('[data-act="oldsave"]').count(),1);
  await Promise.all([b.p.waitForEvent("load"),b.click("oldsave")]); assert.equal((await b.state()).J,null);
  // A save that reads well but cannot be opened gives way to the one it replaced.
  await b.p.evaluate(()=>{const s=JSON.parse(localStorage["dm2-before"]);s.J.loc="delve";s.J.delve={};localStorage["dm2-before"]=localStorage.dm2;localStorage.dm2=JSON.stringify(s);sessionStorage["dm2-trial"]="1";});
  await b.p.reload(); await b.p.waitForFunction(()=>JSON.parse(localStorage.dm2).J===null && !sessionStorage["dm2-trial"]);
  await b.p.locator('[data-act="newjourney"]').waitFor();
  assert.deepEqual(errors,[]); console.log(width,lang,"code, file, undo and rescue passed"); await a.c.close(); await b.c.close();
}} finally { await browser.close(); }
