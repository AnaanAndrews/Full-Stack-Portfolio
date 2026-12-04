// Home Course: the course map's disc flights, hole maps drawing in,
// the copy-email button, and the lazy-loaded 3D basket.

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reducedMotion) document.documentElement.classList.add("motion");

// ---------- Course map: hover or focus a hole to throw it ----------
const map = document.querySelector(".course-map");
if (map) {
  const holes = new Map(
    [...map.querySelectorAll(".map-hole")].map((g) => {
      const path = g.querySelector(".flight");
      return [g.dataset.hole, { g, path, disc: g.querySelector(".flier"), len: path.getTotalLength(), frame: 0 }];
    })
  );
  const pins = map.querySelectorAll(".pin[data-hole]");
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const place = (h, d) => {
    const pt = h.path.getPointAtLength(h.len * d);
    h.disc.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
  };

  function throwHole(id) {
    const h = holes.get(id);
    if (!h) return;
    for (const [key, other] of holes) if (key !== id) rest(other);
    h.g.classList.add("is-active");
    pins.forEach((p) => p.classList.toggle("is-active", p.dataset.hole === id));
    h.disc.style.opacity = 1;
    cancelAnimationFrame(h.frame);

    if (reducedMotion) {
      h.path.style.strokeDashoffset = 0;
      place(h, 1);
      return;
    }
    // A thrown disc leaves fast and settles into the basket: one ease-out flight
    const start = performance.now();
    const duration = 950;
    const step = (now) => {
      const d = easeOut(Math.min(1, (now - start) / duration));
      h.path.style.strokeDashoffset = 1 - d;
      place(h, d);
      if (d < 1) h.frame = requestAnimationFrame(step);
    };
    h.frame = requestAnimationFrame(step);
  }

  function rest(h) {
    cancelAnimationFrame(h.frame);
    h.g.classList.remove("is-active");
    h.path.style.strokeDashoffset = "";
    h.disc.style.opacity = 0;
  }

  for (const pin of pins) {
    pin.addEventListener("pointerenter", () => throwHole(pin.dataset.hole));
    pin.addEventListener("focus", () => throwHole(pin.dataset.hole));
  }
  map.addEventListener("pointerleave", () => {
    holes.forEach(rest);
    pins.forEach((p) => p.classList.remove("is-active"));
  });

  // Tee off hole 1 once, so the map shows what it does before anyone touches it
  if (!reducedMotion) setTimeout(() => {
    if (!map.querySelector(".is-active")) throwHole("1");
  }, 700);
}

// ---------- Hole maps: the flight line draws once, when the sign comes into view ----------
const holeMaps = document.querySelectorAll(".hole-map");
if (!reducedMotion && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("is-drawn");
        io.unobserve(e.target);
      }
    },
    { threshold: 0.45 }
  );
  holeMaps.forEach((m) => io.observe(m));
} else {
  holeMaps.forEach((m) => m.classList.add("is-drawn"));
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

// ---------- 3D basket: load three.js only when the clubhouse gets close ----------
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
