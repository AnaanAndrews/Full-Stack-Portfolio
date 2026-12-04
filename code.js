// Types out a short, syntax-highlighted anaan.js in the hero editor.
// Each line is a list of [tokenClass, text] pairs.
const k = "kw", s = "str", p = "prop", c = "cmt", f = "fn", t = "txt";

const lines = [
  [[c, "// anaan.js"]],
  [[k, "const"], [t, " anaan = {"]],
  [[p, "  role"], [t, ": "], [s, '"Full stack developer"'], [t, ","]],
  [[p, "  home"], [t, ": "], [s, '"Welland, ON"'], [t, ","]],
  [[p, "  stack"], [t, ": ["], [s, '"Vue"'], [t, ", "], [s, '"Nuxt"'], [t, ", "], [s, '"React"'], [t, ","]],
  [[t, "          "], [s, '"TypeScript"'], [t, ", "], [s, '".NET"'], [t, ", "], [s, '"SQL"'], [t, "],"]],
  [[p, "  forFun"], [t, ": ["], [s, '"disc golf"'], [t, ", "], [s, '"bowling"'], [t, "],"]],
  [[t, "};"]],
  [],
  [[k, "await"], [t, " anaan."], [f, "build"], [t, "("], [s, '"your next app"'], [t, ");"]],
];

const code = document.getElementById("code");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const lineEls = lines.map((_, i) => {
  const el = document.createElement("span");
  el.className = "line";
  el.dataset.n = i + 1;
  code.appendChild(el);
  return el;
});

const cursor = document.createElement("span");
cursor.className = "cursor";

function renderAll() {
  lines.forEach((tokens, i) => {
    for (const [cls, text] of tokens) {
      const span = document.createElement("span");
      span.className = cls;
      span.textContent = text;
      lineEls[i].appendChild(span);
    }
  });
  lineEls.at(-1).appendChild(cursor);
}

async function type() {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  await sleep(500);
  for (let i = 0; i < lines.length; i++) {
    lineEls[i].appendChild(cursor);
    for (const [cls, text] of lines[i]) {
      const span = document.createElement("span");
      span.className = cls;
      lineEls[i].insertBefore(span, cursor);
      for (const ch of text) {
        span.textContent += ch;
        if (ch !== " ") await sleep(28 + Math.random() * 40);
      }
    }
    await sleep(160);
  }
}

if (reducedMotion) renderAll();
else type();

// Copy-email button
for (const btn of document.querySelectorAll("[data-copy]")) {
  btn.addEventListener("click", async () => {
    const label = btn.querySelector(".copy-label");
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      label.textContent = "Copied!";
    } catch {
      label.textContent = "Press Ctrl+C";
    }
    setTimeout(() => (label.textContent = "Copy"), 1800);
  });
}

// Load three.js and the basket model only when the About section gets close
const basket = document.getElementById("basket-canvas");
if (basket) {
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        import("./basket-scene.js");
      }
    },
    { rootMargin: "600px 0px" }
  );
  io.observe(basket);
}
