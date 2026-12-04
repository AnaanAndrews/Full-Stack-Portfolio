// Harbour Light
// - anime.js turns the lighthouse beam (a rotating light seen side-on: it sweeps,
//   narrows as it faces you, flares, then swings away).
// - The scroll is the clock: sunset at the top, midnight at the skills,
//   dawn at the about section, noon at the end. Colours blend in OKLab.
// Also: the copy-email button and the lazy-loaded 3D basket.
import { animate } from "animejs";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const scene = document.querySelector(".scene");
const topbar = document.querySelector(".topbar");
const clockTime = document.querySelector(".clock-time");
const clockAmPm = document.querySelector(".clock-ampm");
const themeColor = document.querySelector('meta[name="theme-color"]');

// ---------- Times of day ----------
// Colours are written to the scene as CSS custom properties; numbers are % or vmin.
const TIMES = {
  sunset: {
    minutes: 19 * 60 + 52,
    "sky-1": "#1b1a3a", "sky-2": "#3a2550", "sky-3": "#6b3462", "sky-4": "#b24e66", "sky-5": "#f08a4b",
    "sea-1": "#4a2f55", "sea-2": "#2e2346", "sea-3": "#191a33",
    sun: "#ffd27a", "sun-x": 50, "sun-y": 70, "sun-size": 15,
    moon: "#f4ecd8", "moon-x": 30, "moon-y": 34, "moon-o": 0,
    stars: 0,
    glint: "#ffcf7a", "glint-x": 50, "glint-o": 0.9,
    rock: "#241828", "rock-d": "#1a1220", "rock-l": "#2e1f33", grass: "#2b1d30",
    tower: "#2a1e30", band: "#3b2440", trim: "#160f1c", house: "#2a1e30",
    pane: "#ffcf7a", lantern: "#ffe3a3", beam: 0.55, "beam-c": "#fff0c4",
    bar: "#1b1a3a",
  },
  night: {
    minutes: 22 * 60 + 40,
    "sky-1": "#0d1230", "sky-2": "#161b40", "sky-3": "#222656", "sky-4": "#33305f", "sky-5": "#4a3a6a",
    "sea-1": "#262a56", "sea-2": "#151a3c", "sea-3": "#0a0d24",
    sun: "#ff9a5a", "sun-x": 52, "sun-y": 92, "sun-size": 15,
    moon: "#f4ecd8", "moon-x": 22, "moon-y": 40, "moon-o": 0.9,
    stars: 0.6,
    glint: "#f4ecd8", "glint-x": 22, "glint-o": 0.45,
    rock: "#141a33", "rock-d": "#0e1226", "rock-l": "#1b2140", grass: "#161c36",
    tower: "#1f2546", band: "#2b2f55", trim: "#0b0e22", house: "#1c2242",
    pane: "#ffcf7a", lantern: "#fff0c4", beam: 0.8, "beam-c": "#fff0c4",
    bar: "#0d1230",
  },
  midnight: {
    minutes: 24 * 60,
    "sky-1": "#050816", "sky-2": "#0a0f26", "sky-3": "#10173a", "sky-4": "#172048", "sky-5": "#1d2853",
    "sea-1": "#1c2650", "sea-2": "#0e1534", "sea-3": "#060a1c",
    sun: "#ff9a5a", "sun-x": 30, "sun-y": 96, "sun-size": 14,
    moon: "#f7f0de", "moon-x": 48, "moon-y": 20, "moon-o": 1,
    stars: 1,
    glint: "#f4ecd8", "glint-x": 48, "glint-o": 0.55,
    rock: "#0f1428", "rock-d": "#0a0d1e", "rock-l": "#151b35", grass: "#11162e",
    tower: "#1a2040", band: "#252a50", trim: "#080a1a", house: "#161b38",
    pane: "#ffcf7a", lantern: "#fff0c4", beam: 0.9, "beam-c": "#fff0c4",
    bar: "#050816",
  },
  dawn: {
    minutes: 30 * 60 + 12,
    "sky-1": "#2f3d73", "sky-2": "#5b5a92", "sky-3": "#a8789e", "sky-4": "#e7a0a0", "sky-5": "#ffc9a3",
    "sea-1": "#9a86a8", "sea-2": "#5f5f8e", "sea-3": "#343a6a",
    sun: "#ffb27a", "sun-x": 24, "sun-y": 71, "sun-size": 13,
    moon: "#f7f0de", "moon-x": 78, "moon-y": 14, "moon-o": 0.25,
    stars: 0.12,
    glint: "#ffd2ae", "glint-x": 24, "glint-o": 0.8,
    rock: "#4a4058", "rock-d": "#3a3248", "rock-l": "#5c5068", grass: "#4d5a52",
    tower: "#d9cfd2", band: "#a14a5a", trim: "#2e2a3e", house: "#cfc3c6",
    pane: "#ffcf7a", lantern: "#ffe3b8", beam: 0.25, "beam-c": "#fff3d6",
    bar: "#2f3d73",
  },
  noon: {
    minutes: 36 * 60,
    "sky-1": "#2f7fc8", "sky-2": "#4a92d2", "sky-3": "#69a8dc", "sky-4": "#8cbfe5", "sky-5": "#b5d7ef",
    "sea-1": "#5aa8d2", "sea-2": "#2f7fb5", "sea-3": "#1a5a8a",
    sun: "#fff4d6", "sun-x": 62, "sun-y": 13, "sun-size": 10,
    moon: "#f7f0de", "moon-x": 85, "moon-y": 10, "moon-o": 0,
    stars: 0,
    glint: "#ffffff", "glint-x": 62, "glint-o": 0.6,
    rock: "#6e6458", "rock-d": "#574e45", "rock-l": "#857a6c", grass: "#5f8a4a",
    tower: "#f6f1e8", band: "#b8293a", trim: "#2a2f36", house: "#ece4d6",
    pane: "#3a4a5e", lantern: "#cfe6f2", beam: 0, "beam-c": "#fff3d6",
    bar: "#164a75",
  },
};

// Where each time sits on the page: the time is reached when that element's top
// crosses the middle of the screen.
const STOPS = [
  ["sunset", () => 0],
  ["sunset", () => top("#glance")],
  ["night", () => top("#p2")],
  ["midnight", () => top("#skills")],
  ["dawn", () => top("#about")],
  ["noon", () => top("#contact")],
];
const top = (sel) => {
  const el = document.querySelector(sel);
  return el ? el.getBoundingClientRect().top + window.scrollY : 0;
};

// ---------- OKLab colour blending ----------
const toLin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toSrgb = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
function hexToLab(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = toLin(((n >> 16) & 255) / 255), g = toLin(((n >> 8) & 255) / 255), b = toLin((n & 255) / 255);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}
function labToHex([L, A, B]) {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return "#" + rgb.map((c) => Math.round(Math.max(0, Math.min(1, toSrgb(c))) * 255).toString(16).padStart(2, "0")).join("");
}
const LAB = {};
for (const [name, t] of Object.entries(TIMES)) {
  LAB[name] = {};
  for (const [k, v] of Object.entries(t)) if (typeof v === "string") LAB[name][k] = hexToLab(v);
}
const lerp = (a, b, t) => a + (b - a) * t;

// ---------- Scroll → time of day ----------
let stops = [];
const measure = () => { stops = STOPS.map(([name, at]) => [name, at()]); };

function paint() {
  const probe = window.scrollY + window.innerHeight * 0.5;
  let i = 0;
  while (i < stops.length - 2 && probe > stops[i + 1][1]) i++;
  const [aName, aAt] = stops[i];
  const [bName, bAt] = stops[i + 1];
  const t = Math.max(0, Math.min(1, (probe - aAt) / Math.max(1, bAt - aAt)));
  const a = TIMES[aName], b = TIMES[bName];

  for (const k of Object.keys(a)) {
    if (k === "minutes") continue;
    const v = typeof a[k] === "string"
      ? labToHex(LAB[aName][k].map((x, j) => lerp(x, LAB[bName][k][j], t)))
      : String(+lerp(a[k], b[k], t).toFixed(3));
    if (k === "bar") {
      topbar.style.background = v;
      themeColor?.setAttribute("content", v);
    } else {
      scene.style.setProperty(`--${k}`, v);
    }
  }

  const mins = Math.round(lerp(a.minutes, b.minutes, t)) % (24 * 60);
  const h = Math.floor(mins / 60), m = mins % 60;
  clockTime.textContent = `${h % 12 || 12}:${String(m).padStart(2, "0")}`;
  clockAmPm.textContent = h < 12 ? "am" : "pm";
}

let queued = false;
const onScroll = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; paint(); });
};
measure();
paint();
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", () => { measure(); onScroll(); });
// Images and fonts change the page's height: measure again once they're in.
window.addEventListener("load", () => { measure(); paint(); });
document.fonts?.ready.then(() => { measure(); paint(); });

// ---------- Stars ----------
const stars = document.querySelector(".stars");
if (stars) {
  stars.setAttribute("preserveAspectRatio", "xMidYMid slice");
  let seed = 11;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  let dots = "";
  for (let i = 0; i < 110; i++) {
    const x = rand() * 1000, y = rand() * 560, r = 0.7 + rand() * rand() * 2;
    dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}"/>`;
  }
  stars.innerHTML = dots;
}

// ---------- The beam ----------
const beam = document.querySelector(".beam");
const flare = document.querySelector(".flare");
const light = { turn: 0.06 };
function renderBeam() {
  const a = light.turn * Math.PI * 2;
  const c = Math.cos(a), s = Math.sin(a);
  // Side-on, a turning beam is a wedge whose length is cos(angle).
  beam.style.transform = `scaleX(${c.toFixed(4)})`;
  // Swinging away from us it's dimmer; facing us, the lamp flares.
  beam.style.opacity = s >= 0 ? "1" : (0.55 + 0.45 * Math.abs(c)).toFixed(3);
  flare.style.opacity = s > 0 ? Math.max(0, 1 - Math.abs(c) * 2.4).toFixed(3) : "0";
}
renderBeam();
if (!reducedMotion) {
  animate(light, {
    turn: [0.06, 1.06],
    duration: 9000,
    ease: "linear",
    loop: true,
    onUpdate: renderBeam,
  });
}

// ---------- Copy email ----------
for (const btn of document.querySelectorAll("[data-copy]")) {
  let timer = 0;
  btn.addEventListener("click", async () => {
    const label = btn.querySelector(".copy-label");
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      label.textContent = "Copied";
    } catch {
      label.textContent = "Press Ctrl+C";
    }
    clearTimeout(timer);
    timer = setTimeout(() => (label.textContent = "Copy"), 1800);
  });
}

// ---------- 3D basket: load three.js only when the about section gets close ----------
const basket = document.getElementById("basket-canvas");
if (basket) {
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      import("./basket-scene.js");
    },
    { rootMargin: "600px 0px" }
  );
  io.observe(basket);
}
