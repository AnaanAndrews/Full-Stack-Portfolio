# Full Stack Portfolio

My personal portfolio: who I am, what I've built, and how to reach me.

**Live:** [anaanandrews.netlify.app](https://anaanandrews.netlify.app)

![The hero: "Hi, I'm Anaan. I design & build web apps" beside a code editor typing out anaan.js](docs/screenshot.png)

Built from scratch with plain HTML, CSS and JavaScript, bundled with [Vite](https://vite.dev). No UI framework. The only runtime dependency is [three.js](https://threejs.org), for a disc golf basket I modelled in Blender.

## What's on the page

| Section | What it shows |
| --- | --- |
| **Hero** | A code editor that types out `anaan.js`, one character at a time |
| **Work** | Hamilton Wrestling Club, Rosa Flora (including the internal tools behind the login), Grow Community Centre and my first portfolio |
| **Skills** | An interactive web of how my skills connect. Hover a skill to light up its neighbours |
| **About** | A photo from the disc golf course next to the 3D basket I modelled |
| **Contact** | Email (with a copy button), LinkedIn and my resume |

## Details I'm proud of

- **Skills web** (`skills.js`): a hand-rolled SVG layout with no chart library. Groups sit on a ring around me, skills fan out from each group, and overlapping pills are nudged apart before the first paint. The SVG's viewBox is fitted to the nodes, so it scales to any screen. On phones it becomes a vertical tree of chips that pops in as you scroll.
- **3D basket** (`basket-scene.js`): the three.js scene is loaded only when you scroll near it (dynamic `import()` + `IntersectionObserver`), so the hero never waits on WebGL. It renders only while visible.
- **Hover tilt** (`tilt.js`): the code editor and the email window lean toward the mouse in 3D, with their shadows following. This uses CSS transforms rather than WebGL, so the text stays sharp.
- **Angled sections**: the dividers and the dark About section are drawn with `clip-path` polygons, so the edges stay smooth at any width.
- **Accessibility**: real headings and lists, alt text, a screen-reader version of the skills web, and every animation turned off for `prefers-reduced-motion`.

## Design

- **Palette:** forest, cream and coral in a 60/30/10 split. Cream for surfaces, forest for text and dark panels, coral only for accents.
- **Type:** Bebas Neue for headings, Roboto for body text, JetBrains Mono for code, and Caveat for the handwritten notes.
- **Doodles:** small outline drawings (a cat on the divider, a disc, a basket, pine trees) drawn as inline SVG.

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
| `code.js` | Hero typing animation, copy-email button, lazy-loads the 3D basket |
| `skills.js` | Skills web layout, hover highlighting and the mobile tree animation |
| `tilt.js` | Hover tilt for the editor and email windows |
| `basket-scene.js` | three.js scene for the basket |
| `public/basket.glb` | The basket model, exported from Blender |
| `public/work/` | Project screenshots and photos |
| `public/resume.pdf` | My resume |
| `saved/` | Earlier hero experiments |
| `basket.html`, `main.js` | A bare page that only shows the 3D basket |
