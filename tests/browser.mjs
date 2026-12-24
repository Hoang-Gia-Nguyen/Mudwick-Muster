import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(3500);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e));
  page.on("dialog", (d) => d.accept());
  const check = async () => {
    assert.equal(await page.locator("#notice").textContent(), "");
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    assert.deepEqual(errors, []);
  };
  const click = async (name) => {
    await page
      .locator('[data-action="' + name + '"]')
      .first()
      .click();
    await page.waitForTimeout(65);
    await check();
  };
  const action = async (prefix) =>
    await page
      .locator('[data-action^="' + prefix + '"]')
      .first()
      .getAttribute("data-action");
  const html = () => page.locator("main").innerText();
  await page.goto(process.env.GAME_URL || "http://127.0.0.1:5173/");
  await page.waitForSelector(".candidate");
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator(".candidate").count(), 3);
  await page.setViewportSize({ width: 360, height: 760 });
  await check();
  await click("help");
  await page.keyboard.press("Escape");
  await click("play0");
  await click("go0");
  await click("use3");
  const prompt = await html();
  assert.match(prompt, /Làm giả lệnh phóng thích/);
  const toggle = async (lang) => {
    await page.locator('[data-action="language"]').click();
    await page.waitForSelector(
      'html[lang="' + lang + '"] [data-action="language"]',
    );
    await check();
  };
  const dice = () => page.locator(".die b").allTextContents();
  const rolls = await dice();
  await toggle("en");
  assert.match(await html(), /Forge a release order/);
  assert.deepEqual(await dice(), rolls);
  await page.reload();
  await page.waitForSelector("html[lang=en] .dice");
  await toggle("vi");
  assert.equal(await html(), prompt);
  await page.reload();
  await page.waitForSelector("[data-action=pay]");
  assert.equal(await html(), prompt);
  await click("save");
  const download = page.waitForEvent("download");
  await click("export");
  const buf = await readFile(await (await download).path());
  await page.keyboard.press("Escape");
  await click("back");
  await click("save");
  const upload = (buffer) =>
    page.locator("input").setInputFiles({
      name: "test.json",
      mimeType: "application/json",
      buffer,
    });
  await upload(buf);
  await page.waitForSelector("[data-action=pay]");
  assert.equal(await html(), prompt);
  await click("save");
  await upload(Buffer.from("invalid"));
  await page.waitForSelector("#notice:not(:empty)");
  assert.equal(await html(), prompt);
  await page.reload();
  await page.waitForSelector("[data-action=pay]");
  for (let run = 0; run < 2; run++) {
    if (run) await click(await action("play"));
    for (let i = 0; i < 3; i++) {
      if (i || run) await click(await action("go"));
      for (let step = 0; step < 2; step++) {
        if (run || i || step) await click(step ? "use4" : "use3");
        await click("pay");
        await click("continue");
      }
      if (!i) await click("switch");
      if (await page.locator("[data-action=take0]").count())
        await click("take0");
    }
    await page.reload();
    await click("paper");
    assert.equal(await page.locator(".candidate").count(), 3);
    if (run === 0) {
      const issue = await html();
      await toggle("en");
      await click("history");
      assert.match(await page.locator("article").innerText(), /petition/);
      await page.keyboard.press("Escape");
      await toggle("vi");
      assert.equal(await html(), issue);
    }
    await click("history");
    assert.doesNotMatch(
      await page.locator("#modal").innerText(),
      /petition|crew|Lantern League|the council|Guild takes/,
    );
    assert.equal(await page.locator("article").count(), run + 1);
    await page.keyboard.press("Escape");
    await page.setViewportSize({ width: 1280, height: 850 });
  }
  console.log(
    "Passed two runs, three candidates, reload, export, restore, malformed import, archive, mobile and desktop widths",
  );
} finally {
  await browser.close();
}
