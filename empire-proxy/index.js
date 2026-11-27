// Serves hpasham12's Empire Game (GitHub Pages) at empire.gauravraj.tech.
// The build references assets as /empire-game/..., so both "/" and
// "/empire-game/..." map onto the same upstream path.

export const UPSTREAM = "https://hpasham12.github.io";
export const BASE = "/empire-game";

const FORWARDED_HEADERS = [
  "accept",
  "accept-encoding",
  "accept-language",
  "if-modified-since",
  "if-none-match",
  "range",
  "user-agent",
];

export function upstreamUrl(requestUrl) {
  const url = new URL(requestUrl);
  const path = url.pathname === BASE || url.pathname.startsWith(BASE + "/")
    ? url.pathname
    : BASE + url.pathname;
  return new URL(path + url.search, UPSTREAM);
}

export function rewriteLocation(location, origin) {
  if (!location) return location;
  const prefix = UPSTREAM + BASE;
  if (location === prefix || location.startsWith(prefix + "/")) {
    return origin + (location.slice(prefix.length) || "/");
  }
  return location;
}

export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", { status: 405, headers: { allow: "GET, HEAD" } });
    }
    const headers = new Headers();
    for (const name of FORWARDED_HEADERS) {
      const value = request.headers.get(name);
      if (value) headers.set(name, value);
    }
    const res = await fetch(upstreamUrl(request.url), {
      method: request.method,
      headers,
      redirect: "manual",
    });
    const out = new Response(res.body, res);
    const location = res.headers.get("location");
    if (location) out.headers.set("location", rewriteLocation(location, new URL(request.url).origin));
    return out;
  },
};
