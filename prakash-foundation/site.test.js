import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const at = (p) => new URL(p, import.meta.url);
const read = (p) => readFileSync(at(p), "utf8");
const pages = { en: read("./public/index.html"), hi: read("./public/hi/index.html") };

test("the committed pages match what build.mjs writes", () => {
  execFileSync(process.execPath, [fileURLToPath(at("./build.mjs"))]);
  assert.equal(read("./public/index.html"), pages.en);
  assert.equal(read("./public/hi/index.html"), pages.hi);
});

test("every citation points at a listed source, in both languages", () => {
  for (const [lang, html] of Object.entries(pages)) {
    const cited = new Set([...html.matchAll(/href="#(s\d+)"/g)].map((m) => m[1]));
    const listed = new Set([...html.matchAll(/<li id="(s\d+)"/g)].map((m) => m[1]));
    assert.deepEqual([...cited].sort(), [...listed].sort(), lang);
  }
});

test("both languages carry the same figures", () => {
  const figures = (h) => (h.match(/₹[\d.,]*\d/g) ?? []).sort();
  assert.deepEqual(figures(pages.en), figures(pages.hi));
});

test("the pages link to each other and the share image exists", () => {
  assert.ok(pages.en.includes('href="/hi/"'));
  assert.ok(pages.hi.includes('<a href="/" hreflang="en"'));
  assert.ok(existsSync(at("./public/share.png")));
});

test("every photo exists, has alt text and appears in both languages", () => {
  const imgs = (h) => [...h.matchAll(/<img src="([^"]+)"[^>]*alt="([^"]*)"/g)];
  assert.deepEqual(imgs(pages.en).map((m) => m[1]), imgs(pages.hi).map((m) => m[1]));
  assert.equal(imgs(pages.en).length, 7);
  for (const h of Object.values(pages)) for (const [, src, alt] of imgs(h)) {
    assert.ok(alt, src);
    assert.ok(existsSync(at(`./public${src}`)), src);
  }
});

test("no phone number or email address is published", () => {
  for (const html of Object.values(pages)) {
    const text = html.replace(/<[^>]+>/g, " ");
    assert.ok(!/\d{10}/.test(text));
    assert.ok(!/[\w.]+@[\w.]+\.\w+/.test(text));
  }
});
