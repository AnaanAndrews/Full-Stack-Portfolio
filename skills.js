// Skills web: a small force layout, run once at load, drawn as SVG.
// Hover a node to light up what it connects to.

const GROUPS = {
  front: { label: "Front end", skills: ["Vue", "Nuxt", "React", "Next.js", "TypeScript", "JavaScript", "HTML & CSS", "Sass", "three.js"] },
  back:  { label: "Back end",  skills: ["ASP.NET Core", "C#", "Node.js", "REST APIs", "Supabase"] },
  data:  { label: "Data",      skills: ["SQL", "SQLite", "Data Analytics", "Power BI", "Reporting"] },
  design:{ label: "Design & SEO", skills: ["Web Design", "SEO", "Accessibility", "Responsive", "Blender"] },
  ops:   { label: "DevOps",    skills: ["Git & GitHub", "AWS", "Netlify", "Linux"] },
  ai:    { label: "AI",        skills: ["LLM APIs", "Prompt design", "AI-assisted dev"] },
};

// Skills that belong together across groups
const CROSS = [
  ["Vue", "Nuxt"], ["React", "Next.js"], ["TypeScript", "Next.js"], ["TypeScript", "Node.js"],
  ["JavaScript", "Node.js"], ["C#", "ASP.NET Core"], ["SQL", "ASP.NET Core"], ["SQL", "Supabase"],
  ["SQL", "Data Analytics"], ["Data Analytics", "Power BI"], ["SQL", "Reporting"],
  ["three.js", "Blender"], ["Web Design", "Responsive"], ["Web Design", "Accessibility"],
  ["SEO", "Data Analytics"], ["Nuxt", "AWS"], ["Next.js", "AWS"], ["React", "Netlify"],
  ["LLM APIs", "Node.js"], ["Sass", "HTML & CSS"],
];

const W = 1200, H = 760;
const svgNS = "http://www.w3.org/2000/svg";
const container = document.getElementById("skills-web");

// Seeded random so the layout is the same on every visit
let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

function measure(text, font) {
  const ctx = measure.ctx || (measure.ctx = document.createElement("canvas").getContext("2d"));
  ctx.font = font;
  return ctx.measureText(text).width;
}

function build() {
  const nodes = [];
  const links = [];
  const byId = new Map();
  const add = (n) => { nodes.push(n); byId.set(n.id, n); return n; };

  const me = add({ id: "me", label: "Anaan", type: "me", x: W / 2, y: H / 2, fixed: true });
  const keys = Object.keys(GROUPS);

  // Hubs sit on a wide ring around me; each group's skills fan out around its hub,
  // facing away from the centre, alternating near/far so the pills don't stack.
  keys.forEach((key, i) => {
    const angle = (i / keys.length) * Math.PI * 2 - Math.PI / 2;
    const hub = add({
      id: key, label: GROUPS[key].label, type: "hub", group: key, fixed: true,
      x: W / 2 + Math.cos(angle) * 340, y: H / 2 + Math.sin(angle) * 200,
    });
    links.push({ a: me, b: hub, kind: "spine" });

    const skills = GROUPS[key].skills;
    const spread = Math.min(2.7, 0.42 * skills.length);
    skills.forEach((label, k) => {
      const phi = angle - spread / 2 + (spread * (k + 0.5)) / skills.length;
      const r = 135 + (k % 2) * 55;
      const s = add({
        id: label, label, type: "skill", group: key,
        x: hub.x + Math.cos(phi) * r * 1.3, y: hub.y + Math.sin(phi) * r * 0.8,
      });
      links.push({ a: hub, b: s, kind: "branch" });
    });
  });

  for (const [a, b] of CROSS) {
    if (byId.has(a) && byId.has(b)) links.push({ a: byId.get(a), b: byId.get(b), kind: "cross" });
  }

  // Sizes for collision
  for (const n of nodes) {
    if (n.type === "skill") {
      n.w = measure(n.label, "500 15px Roboto") + 28;
      n.h = 34;
    } else if (n.type === "hub") {
      n.w = measure(n.label, "26px 'Bebas Neue'") + 36;
      n.h = 46;
    } else {
      n.w = 120; n.h = 120;
    }
  }

  // Nudge overlapping pills apart (hubs and the centre stay put)
  const gap = 10;
  for (let t = 0; t < 300; t++) {
    let moved = false;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const p = nodes[i], q = nodes[j];
        if (p.fixed && q.fixed) continue;
        const ox = (p.w + q.w) / 2 + gap - Math.abs(q.x - p.x);
        const oy = (p.h + q.h) / 2 + gap - Math.abs(q.y - p.y);
        if (ox <= 0 || oy <= 0) continue;
        moved = true;
        // push along the axis with the smaller overlap
        const [axis, amount, sign] = oy < ox
          ? ["y", oy, Math.sign(q.y - p.y) || 1]
          : ["x", ox, Math.sign(q.x - p.x) || 1];
        const pShare = p.fixed ? 0 : q.fixed ? 1 : 0.5;
        const qShare = 1 - pShare;
        p[axis] -= sign * amount * pShare;
        q[axis] += sign * amount * qShare;
      }
    }
    if (!moved) break;
  }

  return { nodes, links };
}

function render({ nodes, links }) {
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("class", "web");
  svg.setAttribute("aria-hidden", "true");

  const lineLayer = document.createElementNS(svgNS, "g");
  const nodeLayer = document.createElementNS(svgNS, "g");
  svg.append(lineLayer, nodeLayer);

  const neighbours = new Map(nodes.map((n) => [n, new Set([n])]));
  for (const l of links) {
    neighbours.get(l.a).add(l.b);
    neighbours.get(l.b).add(l.a);
    l.el = document.createElementNS(svgNS, "line");
    l.el.setAttribute("class", `link link-${l.kind}`);
    lineLayer.append(l.el);
  }

  for (const n of nodes) {
    const g = document.createElementNS(svgNS, "g");
    g.setAttribute("class", `node node-${n.type}`);
    if (n.type === "me") {
      const c = document.createElementNS(svgNS, "circle");
      c.setAttribute("r", 56);
      g.append(c);
    } else {
      const r = document.createElementNS(svgNS, "rect");
      r.setAttribute("x", -n.w / 2);
      r.setAttribute("y", -n.h / 2);
      r.setAttribute("width", n.w);
      r.setAttribute("height", n.h);
      r.setAttribute("rx", n.h / 2);
      g.append(r);
    }
    const text = document.createElementNS(svgNS, "text");
    text.textContent = n.label;
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("dominant-baseline", "central");
    g.append(text);
    nodeLayer.append(g);
    n.el = g;

    g.addEventListener("mouseenter", () => {
      svg.classList.add("is-focused");
      const near = neighbours.get(n);
      for (const m of nodes) m.el.classList.toggle("is-lit", near.has(m));
      for (const l of links) l.el.classList.toggle("is-lit", l.a === n || l.b === n);
    });
    g.addEventListener("mouseleave", () => {
      svg.classList.remove("is-focused");
      for (const m of nodes) m.el.classList.remove("is-lit");
      for (const l of links) l.el.classList.remove("is-lit");
    });
  }

  // Fit the drawing to the nodes, so there's no empty band above or below
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const n of nodes) {
    x0 = Math.min(x0, n.x - n.w / 2); x1 = Math.max(x1, n.x + n.w / 2);
    y0 = Math.min(y0, n.y - n.h / 2); y1 = Math.max(y1, n.y + n.h / 2);
  }
  const pad = 16;
  svg.setAttribute("viewBox", `${x0 - pad} ${y0 - pad} ${x1 - x0 + pad * 2} ${y1 - y0 + pad * 2}`);

  container.append(svg);
  return svg;
}

function place({ nodes, links }, time = 0) {
  for (const n of nodes) {
    // gentle drift so the web feels alive
    const dx = n.fixed ? 0 : Math.sin(time / 1800 + n.x) * 3;
    const dy = n.fixed ? 0 : Math.cos(time / 2100 + n.y) * 3;
    n.px = n.x + dx; n.py = n.y + dy;
    n.el.setAttribute("transform", `translate(${n.px} ${n.py})`);
  }
  for (const l of links) {
    l.el.setAttribute("x1", l.a.px); l.el.setAttribute("y1", l.a.py);
    l.el.setAttribute("x2", l.b.px); l.el.setAttribute("y2", l.b.py);
  }
}

// Phones: pop the skill tree in, group by group, the first time it scrolls into view.
// CSS only hides/animates it when motion is allowed; this sets the stagger and the trigger.
const list = document.querySelector(".skills-list");
if (list && "IntersectionObserver" in window) {
  list.querySelector(".skills-root")?.style.setProperty("--d", 0);
  list.querySelectorAll(".skills-group").forEach((group, g) => {
    const start = 200 + g * 220;
    group.querySelector("h3").style.setProperty("--d", start);
    group.querySelectorAll("li").forEach((li, k) => li.style.setProperty("--d", start + 80 + k * 45));
  });
  list.classList.add("will-pop");
  const io = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    list.classList.add("is-in");
    io.disconnect();
  }, { threshold: 0.15 });
  io.observe(list);
}

if (container) {
  document.fonts.ready.then(() => {
    const graph = build();
    render(graph);
    place(graph);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion) {
      let visible = false;
      new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(container);
      const loop = (t) => { if (visible) place(graph, t); requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    }
  });
}
