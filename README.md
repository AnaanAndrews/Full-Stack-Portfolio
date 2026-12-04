# Full Stack Portfolio

My personal portfolio: who I am, what I've built, and how to reach me.

**Live:** [anaanandrews.netlify.app](https://anaanandrews.netlify.app)

![The hero: "Hi, I'm Anaan. I design & build web apps" beside a code editor typing out anaan.js](docs/screenshot.png)

Built from scratch with plain HTML, CSS and JavaScript, bundled with [Vite](https://vite.dev). No UI framework. The only runtime dependency is [three.js](https://threejs.org), for a disc golf basket I modelled in Blender.

## What's on the page

The site is laid out like a disc golf course: every project is a hole.

| Section | What it shows |
| --- | --- |
| **Entrance** | Who I am, plus a course map of my projects. Hover a hole and a disc flies down it; click to jump there |
| **Scorecard** | The whole resume in one table: project, role, years, stack and result |
| **The holes** | A tee sign per project, with a hole map whose flight line passes through what I built |
| **What's in my bag** | Skills as discs: drivers (front end), midranges (back end), putters (data), utility (tools & AI) |
| **Clubhouse** | About me, a photo from the course and the 3D basket I modelled |
| **Contact** | Email (with a copy button), resume, LinkedIn and GitHub |

## Details I'm proud of

- **Course map** (`course.js`): SVG fairways with real links on top. A hovered or focused hole throws a disc along its flight path with `getPointAtLength`.
- **Hole maps**: each flight line draws itself once as the sign scrolls into view (`pathLength` + `stroke-dashoffset`).
- **3D basket** (`basket-scene.js`): the three.js scene is loaded only when you scroll near it (dynamic `import()` + `IntersectionObserver`), so the page never waits on WebGL.
- **Accessibility**: real headings, a real `<table>` for the scorecard, alt text, keyboard-reachable map pins, and every animation turned off for `prefers-reduced-motion`.

## Design

See [DESIGN.md](DESIGN.md). In short: course-green sign plates on cool aluminum, basket yellow for hole numbers and the main button, disc orange for anything in flight. Overpass (a road-sign face) for type, Caveat for pencil notes. Self-hosted fonts in `public/fonts/`.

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
| `course.js` | Course map disc flights, hole maps drawing in, copy-email button, lazy-loads the 3D basket |
| `PRODUCT.md`, `DESIGN.md` | Who the site is for, and the design system |
| `basket-scene.js` | three.js scene for the basket |
| `public/basket.glb` | The basket model, exported from Blender |
| `public/work/` | Project screenshots and photos |
| `public/resume.pdf` | My resume |
| `saved/` | Earlier hero experiments |
| `basket.html`, `main.js` | A bare page that only shows the 3D basket |
