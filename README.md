# Full Stack Portfolio

My personal portfolio: who I am, what I've built, and how to reach me.

**Live:** [anaanandrews.netlify.app](https://anaanandrews.netlify.app)

![The hero: "Hi, I'm Anaan. I design & build web apps" beside a code editor typing out anaan.js](docs/screenshot.png)

Built from scratch with plain HTML, CSS and JavaScript, bundled with [Vite](https://vite.dev). No UI framework. The only runtime dependency is [three.js](https://threejs.org), for a disc golf basket I modelled in Blender.

## What's on the page

The site is a greenhouse range at night: every project is a lit glasshouse bay, a nod to the cut-flower grower where I spent four years.

| Section | What it shows |
| --- | --- |
| **The range** | Five greenhouse bays, one per project. They warm up one after another like sodium lamps; hover one to light it, click to go there |
| **At a glance** | The whole resume in one table: project, role, years, stack and result |
| **The work** | A bay room per project: screenshot, what I built, and links |
| **Skills, by bench** | Skills on plant tags, one bench per area |
| **After hours** | About me, a photo from the disc golf course and the 3D basket I modelled |
| **Contact** | Email (with a copy button), resume, LinkedIn and GitHub |

## Details I'm proud of

- **The range** (`range.js`): one SVG with gradient-lit glass, pattern glazing bars and plant silhouettes, with real links laid over each bay. The lamps warm up violet then amber, in order.
- **Bay rooms**: the sawtooth roof is a CSS mask, and each room's light switches on as it scrolls into view.
- **3D basket** (`basket-scene.js`): three.js loads only when you scroll near it (dynamic `import()` + `IntersectionObserver`).
- **Accessibility**: real headings, a real `<table>`, alt text, keyboard-reachable bay links, and every animation off for `prefers-reduced-motion`.

## Design

See [DESIGN.md](DESIGN.md). Night ground, sodium amber for light and the main button, grow-light magenta only for the internal-tools bay. Archivo for type, Martian Mono for labels, Caveat for marker. Fonts are self-hosted in `public/fonts/`.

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
| `range.js` | Range lamps and hover, bay rooms lighting up, copy-email button, lazy-loads the 3D basket |
| `PRODUCT.md`, `DESIGN.md` | Who the site is for, and the design system |
| `basket-scene.js` | three.js scene for the basket |
| `public/basket.glb` | The basket model, exported from Blender |
| `public/work/` | Project screenshots and photos |
| `public/resume.pdf` | My resume |
| `saved/` | Earlier hero experiments |
| `basket.html`, `main.js` | A bare page that only shows the 3D basket |
