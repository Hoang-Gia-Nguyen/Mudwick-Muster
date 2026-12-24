import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const read = (path) => readFileSync("dist/" + path, "utf8");
const data = (path) =>
  "data:" +
  (path.endsWith(".webp") ? "image/webp" : "font/" + path.split(".").pop()) +
  ";base64," +
  readFileSync("dist" + path).toString("base64");
const html = read("index.html");
const inline = (text) =>
  text.replace(/\/assets\/[\w.-]+\.(?:webp|woff2?)/g, data);
const page = html
  .replace(
    /<script [^>]*src="\/(.*?)"><\/script>/,
    (_, src) => '<script type="module">' + inline(read(src)) + "</script>",
  )
  .replace(
    /<link rel="stylesheet" crossorigin href="\/(.*?)">/,
    (_, src) => "<style>" + inline(read(src)) + "</style>",
  );
assert.ok(
  !page.includes("/assets/") &&
    page.includes("data:image/webp") &&
    page.includes("data:font/woff2"),
);
writeFileSync("dist/The Daily Misfortune.html", page);
