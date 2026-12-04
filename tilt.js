// Tilt: windows marked [data-tilt] lean toward the mouse.
// CSS does the 3D (perspective + rotateX/Y on .tilt-target); this only sets the angles.

const MAX = 8;    // degrees of tilt at the edge of the window
const SHIFT = 10; // px the shadow slides at the edge

const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canHover && !reducedMotion) {
  for (const wrap of document.querySelectorAll("[data-tilt]")) {
    let frame = 0;

    wrap.addEventListener("pointermove", (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = wrap.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;  // -0.5 … 0.5
        const y = (e.clientY - r.top) / r.height - 0.5;
        wrap.classList.add("is-tilting");
        // the face turns to look at the pointer
        wrap.style.setProperty("--ry", `${(x * MAX * 2).toFixed(2)}deg`);
        wrap.style.setProperty("--rx", `${(-y * MAX * 2).toFixed(2)}deg`);
        // the shadow slides away from the pointer
        wrap.style.setProperty("--sx", `${(-x * SHIFT * 2).toFixed(1)}px`);
        wrap.style.setProperty("--sy", `${(-y * SHIFT * 2).toFixed(1)}px`);
      });
    });

    wrap.addEventListener("pointerleave", () => {
      cancelAnimationFrame(frame);
      wrap.classList.remove("is-tilting");
      wrap.style.setProperty("--rx", "0deg");
      wrap.style.setProperty("--ry", "0deg");
      wrap.style.setProperty("--sx", "0px");
      wrap.style.setProperty("--sy", "0px");
    });
  }
}
