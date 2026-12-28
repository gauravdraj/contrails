import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const at = (p) => new URL(p, import.meta.url);
const html = readFileSync(at("./public/index.html"), "utf8");
const mod = { exports: {} };
new Function("module", readFileSync(at("./public/app.js"), "utf8"))(mod);
const { shopStatus, message, link, KINDS } = mod.exports;
const ist = (s) => shopStatus(new Date(`${s}+05:30`));

test("opening status follows Dhanbad time", () => {
  assert.deepEqual(ist("2026-12-28T12:30"), { open: true, text: "Open now until 9 PM" });
  assert.deepEqual(ist("2026-12-28T10:59"), { open: false, text: "Closed now, opens at 11 AM" });
  assert.deepEqual(ist("2026-12-28T21:00"), { open: false, text: "Closed now, opens at 11 AM tomorrow" });
  assert.deepEqual(ist("2026-12-27T15:59"), { open: true, text: "Open now until 4 PM" });
  assert.equal(ist("2026-12-27T16:00").open, false);
  assert.equal(ist("2026-12-29T00:30").text, "Closed now, opens at 11 AM");
});

test("each kind of enquiry carries only its own extra field", () => {
  const f = { name: "Asha", detail: "MacBook Air", budget: "₹90,000", address: "Hirapur", org: "BCCL" };
  assert.match(message("buy", f), /MacBook Air\nName: Asha\nBudget: ₹90,000$/);
  assert.match(message("repair", f), /Pickup address: Hirapur$/);
  assert.match(message("office", f), /Company or office: BCCL$/);
  assert.ok(!message("buy", { ...f, budget: "" }).includes("Budget"));
  assert.equal(new URL(link(message("buy", f))).searchParams.get("text"), message("buy", f));
});

test("the page and the script agree", () => {
  const kinds = [...html.matchAll(/name="kind" value="(\w+)"/g)].map((m) => m[1]);
  assert.deepEqual(kinds, Object.keys(KINDS));
  for (const [, k] of html.matchAll(/data-(?:for|pick)="(\w+)"/g)) assert.ok(KINDS[k], k);
});

test("local files exist and only the shop's two numbers appear", () => {
  for (const [, p] of html.matchAll(/(?:src|href)="(\/[^"]+)"/g)) assert.ok(existsSync(at(`./public${p}`)), p);
  const numbers = new Set([...html.matchAll(/(?:tel:\+|wa\.me\/)(\d+)/g)].map((m) => m[1]));
  assert.deepEqual([...numbers].sort(), ["917783868690", "919835338162"]);
});

test("a draft stays out of search engines", () => {
  assert.equal(/not approved it yet/.test(html), /content="noindex"/.test(html));
});
