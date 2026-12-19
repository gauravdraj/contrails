import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("./public/index.html", import.meta.url), "utf8");

test("page lists every package and its starting rate", () => {
  for (const [name, price] of [
    ["The First Dance", "$1,950"],
    ["The Sangeet", "$4,800"],
    ["The Grand Production", "$8,500"],
  ]) {
    assert.ok(html.includes(`<h3>${name}</h3>`), name);
    assert.ok(html.includes(price), price);
  }
});

test("every Inquire button names a service the form offers", () => {
  const options = [...html.matchAll(/<option[^>]*>([^<]+)<\/option>/g)].map((m) => m[1]);
  const services = [...html.matchAll(/data-service="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(services.length, 3);
  for (const s of services) assert.ok(options.includes(s), s);
});

test("the email address is never written out in the markup", () => {
  assert.ok(!html.includes("hpasham12@gmail.com"));
});
