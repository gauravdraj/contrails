import { test } from "node:test";
import assert from "node:assert/strict";
import worker, { upstreamUrl, rewriteLocation } from "./index.js";

test("maps root and asset paths onto the Pages project", () => {
  assert.equal(upstreamUrl("https://empire.gauravraj.tech/").href, "https://hpasham12.github.io/empire-game/");
  assert.equal(
    upstreamUrl("https://empire.gauravraj.tech/empire-game/assets/index.js?v=1").href,
    "https://hpasham12.github.io/empire-game/assets/index.js?v=1",
  );
  assert.equal(upstreamUrl("https://empire.gauravraj.tech/hfavicon.svg").href, "https://hpasham12.github.io/empire-game/hfavicon.svg");
  assert.equal(upstreamUrl("https://empire.gauravraj.tech/empire-gamex").href, "https://hpasham12.github.io/empire-game/empire-gamex");
});

test("rewrites Pages redirects back onto the custom domain", () => {
  const origin = "https://empire.gauravraj.tech";
  assert.equal(rewriteLocation("https://hpasham12.github.io/empire-game/", origin), origin + "/");
  assert.equal(rewriteLocation("https://hpasham12.github.io/empire-game", origin), origin + "/");
  assert.equal(rewriteLocation("https://hpasham12.github.io/empire-game/levels/", origin), origin + "/levels/");
  assert.equal(rewriteLocation("https://example.com/x", origin), "https://example.com/x");
});

test("proxies GET with filtered headers and rejects writes", async () => {
  const calls = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    return new Response(null, { status: 301, headers: { location: "https://hpasham12.github.io/empire-game/" } });
  };
  const res = await worker.fetch(new Request("https://empire.gauravraj.tech/empire-game", {
    headers: { cookie: "secret=1", accept: "text/html" },
  }));
  assert.equal(res.status, 301);
  assert.equal(res.headers.get("location"), "https://empire.gauravraj.tech/");
  assert.equal(calls[0].url, "https://hpasham12.github.io/empire-game");
  assert.equal(calls[0].init.headers.get("cookie"), null);
  assert.equal(calls[0].init.headers.get("accept"), "text/html");

  const post = await worker.fetch(new Request("https://empire.gauravraj.tech/", { method: "POST" }));
  assert.equal(post.status, 405);
});
