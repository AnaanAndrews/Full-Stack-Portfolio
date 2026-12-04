# Full Stack Portfolio

Personal portfolio for Anaan Andrews, full stack developer in Welland, Ontario.

Plain HTML, CSS and JavaScript, built with [Vite](https://vite.dev). The only runtime dependency is [three.js](https://threejs.org), for the 3D disc golf basket I modelled in Blender.

## Sections

- **Hero**: a code editor that types out `anaan.js`, plus a scrolling band of skills
- **Work**: Hamilton Wrestling Club, Rosa Flora (including the internal tools), Grow Community Centre and my first portfolio
- **Skills**: an interactive web of how my skills connect (`skills.js`)
- **About**: a photo from the disc golf course next to the 3D basket (`basket-scene.js`)
- **Contact**: email, LinkedIn and resume download

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The page |
| `public/styles.css` | All styles. The palette (forest, cream, coral) is at the top |
| `code.js` | Hero typing animation, copy-email button, lazy-loads the 3D basket |
| `skills.js` | Skills web layout and hover highlighting |
| `basket-scene.js` | three.js scene for the basket |
| `public/basket.glb` | The basket model |
| `public/work/` | Project screenshots and photos |
| `saved/` | Earlier versions of the hero |
| `basket.html`, `main.js` | Bare 3D basket viewer |
