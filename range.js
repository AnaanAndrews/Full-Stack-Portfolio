// Greenhouse Range at Night: bays warm up like sodium lamps, one after another;
// hovering a bay brightens it and dims the rest; each bay room lights when reached.
// Also: the copy-email button and the lazy-loaded 3D basket.

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reducedMotion) document.documentElement.classList.add("motion");

// ---------- The range ----------
const range = document.querySelector(".range");
if (range) {
  const bays = [...range.querySelectorAll(".bay")];
  const links = [...range.querySelectorAll(".bay-link")];

  // Lamps come on left to right, a beat apart, then the sky above picks up the glow
  if (!reducedMotion) {
    bays.forEach((bay, i) => setTimeout(() => bay.classList.add("is-lit"), 300 + i * 320));
    setTimeout(() => range.classList.add("is-lit"), 300 + bays.length * 320);
  }

  const setHot = (id) => {
    range.classList.toggle("has-hot", id != null);
    for (const b of bays) b.classList.toggle("is-hot", b.dataset.bay === id);
    for (const l of links) l.classList.toggle("is-hot", l.dataset.bay === id);
  };
  for (const link of links) {
    link.addEventListener("pointerenter", () => setHot(link.dataset.bay));
    link.addEventListener("focus", () => setHot(link.dataset.bay));
    link.addEventListener("pointerleave", () => setHot(null));
    link.addEventListener("blur", () => setHot(null));
  }
}

// ---------- Bay rooms: lights switch on as each one comes into view ----------
const rooms = document.querySelectorAll(".bay-room");
if (!reducedMotion && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("is-lit");
        io.unobserve(e.target);
      }
    },
    { threshold: 0.25 }
  );
  rooms.forEach((r) => io.observe(r));
} else {
  rooms.forEach((r) => r.classList.add("is-lit"));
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
