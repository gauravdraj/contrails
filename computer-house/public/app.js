(function (root) {
  const WHATSAPP = "917783868690";
  // Opening hours in shop time, indexed by weekday (0 = Sunday).
  const HOURS = [[11, 16], [11, 21], [11, 21], [11, 21], [11, 21], [11, 21], [11, 21]];
  const clock = (h) => `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`;

  // Dhanbad is UTC+5:30 all year, whatever the visitor's own time zone is.
  function shopStatus(now) {
    const ist = new Date(now.getTime() + 330 * 60000);
    const day = ist.getUTCDay();
    const hour = ist.getUTCHours() + ist.getUTCMinutes() / 60;
    const [from, to] = HOURS[day];
    if (hour >= from && hour < to) return { open: true, text: `Open now until ${clock(to)}` };
    if (hour < from) return { open: false, text: `Closed now, opens at ${clock(from)}` };
    return { open: false, text: `Closed now, opens at ${clock(HOURS[(day + 1) % 7][0])} tomorrow` };
  }

  const KINDS = {
    buy: { first: "I want to buy something.", label: "What are you looking for?", hint: "A laptop for college, or an exact model" },
    repair: { first: "I need a repair.", label: "Which device, and what is wrong with it?", hint: "Lenovo IdeaPad, the screen flickers" },
    office: { first: "I need a quote for an office order.", label: "What do you need, and how many?", hint: "10 laptops with i5 and 16 GB, and 2 printers" },
  };
  const EXTRAS = { buy: ["budget", "Budget"], repair: ["address", "Pickup address"], office: ["org", "Company or office"] };

  function message(kind, f) {
    const [key, label] = EXTRAS[kind];
    const lines = [`Hello Computer House, ${KINDS[kind].first}`, f.detail, `Name: ${f.name}`];
    if (f[key]) lines.push(`${label}: ${f[key]}`);
    return lines.join("\n");
  }
  const link = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

  if (typeof module !== "undefined") module.exports = { shopStatus, message, link, KINDS };
  if (!root.document) return;

  const el = document.getElementById("status");
  const s = shopStatus(new Date());
  el.textContent = s.text;
  el.classList.add(s.open ? "open" : "shut");

  const form = document.getElementById("form");
  function pick(kind) {
    form.elements.kind.value = kind;
    for (const l of form.querySelectorAll("[data-for]")) l.hidden = l.dataset.for !== kind;
    document.getElementById("detail-label").textContent = KINDS[kind].label;
    form.elements.detail.placeholder = KINDS[kind].hint;
  }
  form.addEventListener("change", (e) => { if (e.target.name === "kind") pick(e.target.value); });
  for (const a of document.querySelectorAll("[data-pick]")) a.addEventListener("click", () => pick(a.dataset.pick));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
    location.href = link(message(f.kind, f));
  });
  pick(form.elements.kind.value || "buy");
})(typeof window === "undefined" ? {} : window);
