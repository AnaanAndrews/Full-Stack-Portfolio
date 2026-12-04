# Full Stack Portfolio

My personal portfolio: who I am, what I've built, and how to reach me.

**Live:** [anaanandrews.netlify.app](https://anaanandrews.netlify.app)

![The hero: "Hi, I'm Anaan. I design & build web apps" beside a code editor typing out anaan.js](docs/screenshot.png)

Built from scratch with plain HTML, CSS and JavaScript, bundled with [Vite](https://vite.dev). No UI framework. The only runtime dependency is [three.js](https://threejs.org), for a disc golf basket I modelled in Blender.

## What's on the page

A lighthouse on a small cliff, with the sun setting over the water. Scroll down and the night goes by: sunset at the top, midnight at the skills, dawn at the about section and noon at the end.

| Section | What it shows |
| --- | --- |
| **Hero** | My name and role over the sunset, with the lighthouse beam turning |
| **At a glance** | The whole resume in one table: project, role, years, stack and result |
| **The work** | Each project with a screenshot, the result, what I built and links. Internal tools are described, since they aren't public |
| **Skills** | Front end, back end, data, and tools & AI |
| **After hours** | About me, a photo from the disc golf course and the 3D basket I modelled |
| **Contact** | Email (with a copy button), resume, LinkedIn and GitHub |

## Details I'm proud of

- **The beam** (`lighthouse.js`): anime.js turns it. Seen side-on, a turning beam is a wedge whose length is the cosine of its angle, so it sweeps, narrows and flares as it faces you, then swings away dimmer.
- **Scroll as a clock**: each section is pinned to a time of day; colours between them blend in OKLab, and the clock in the top bar keeps time. Each panel is lit for the hour it sits in.
- **3D basket** (`basket-scene.js`): three.js loads only when you scroll near it (dynamic `import()` + `IntersectionObserver`).
- **Accessibility**: real headings, a real `<table>`, alt text, and a still beam for `prefers-reduced-motion`.

## Design

See [DESIGN.md](DESIGN.md). Drafting paper and ink, graphite for pencil, blue-pencil notes, sticky-note yellow for results, and tomato only for the handle and main button. Archivo for type, Caveat for handwriting, Martian Mono for labels. Fonts are self-hosted in `public/fonts/`.
## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build locally
```

## Deploy (Netlify)

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Publish directory | `dist` |
| Environment variable | `NODE_VERSION` = `22` |

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The page |
| `public/styles.css` | All styles. The palette is at the top |
| `lighthouse.js` | Turns the beam (anime.js), sets the time of day from the scroll, copy-email button, lazy-loads the 3D basket |
| `PRODUCT.md`, `DESIGN.md` | Who the site is for, and the design system |
| `basket-scene.js` | three.js scene for the basket |
| `public/basket.glb` | The basket model, exported from Blender |
| `public/work/` | Project screenshots and photos |
| `public/Anaan Andrews Resume 2027.pdf` | My resume |
| `saved/` | Earlier hero experiments |
| `basket.html`, `main.js` | A bare page that only shows the 3D basket |
