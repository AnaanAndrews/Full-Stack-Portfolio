# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: engineering hiring managers and tech leads at companies hiring a full stack developer (or an in-house developer / IT role). They arrive from a resume, LinkedIn or an application link, skim for a minute or two, and decide whether to book an interview. They look for real shipped work, the stack behind it, and evidence of how Anaan thinks.

## Product Purpose

Anaan Andrews' personal portfolio. Its one job is to get Anaan a full-time full stack developer or IT development role. Success: a hiring manager leaves knowing what he has built, what he builds it with, that he is someone they'd like on the team, and how to contact him or grab his resume.

## Positioning

Four years as the sole in-house developer at Rosa Flora, one of Canada's largest cut-flower growers: he built the public site, the wholesale store, retailer accounts and the internal business tools (accounting, logistics routing with Samsara, production planning, 100+ SQL reports) end to end, working directly with non-technical teams. Not a bootcamp portfolio of toy apps: production systems a real business runs on, plus freelance and team projects.

## Operating Context

Visitors are usually on a desktop during hiring work, sometimes on a phone from a LinkedIn or email link. They compare several candidates in a sitting. The resume PDF is a direct download from the page.

## Capabilities and Constraints

- Static site: Vite multi-page build, vanilla HTML/CSS/JS, three.js. No UI framework. Deployed on Netlify (`npm run build`, publish `dist`).
- Sections today: hero, work (Hamilton Wrestling Club, Rosa Flora + internal tools, Grow Community Centre, first portfolio), skills, about, contact.
- Rosa Flora's internal tools are not public; they are described, never shown.
- Contact: email (AnaanAndrews@gmail.com, with copy button), LinkedIn, GitHub (AnaanAndrews), resume PDF at `/Anaan Andrews Resume 2027.pdf`.

## Brand Commitments

- Name: Anaan Andrews, Full Stack Developer, Welland, Ontario.
- Personality must survive the redesign: hand-drawn doodles, the cat, disc golf and bowling as hobbies, self-deprecating humour ("Am I good? No."), the "You're hired" draft-email joke.
- Voice: plain, friendly, first person, short sentences, no buzzwords.
- Must not feel corporate or bland, and must not be hard to scan.

## Evidence on Hand

- Resume: `public/Anaan Andrews Resume 2027.pdf` (2027 version).
- Screenshots: `public/work/hwc.jpg`, `rosaflora.jpg`, `grow.jpg`, `portfolio-v1.jpg`; photo `public/work/disc-golf.jpg`.
- 3D basket model `public/basket.glb` (modelled in Blender).
- Real metrics (from resume): rosaflora.com 40% faster; search impressions 10x, new-user click rate +30%, session length +15%; 100+ SQL reports; ~20 client revisions for HWC; 4+ years; club founded 1967.
- No testimonials, references or employer quotes exist; do not invent any.

## Product Principles

1. Proof before claims: show shipped systems and real numbers, not adjectives.
2. Scannable in under a minute: role, experience, projects, stack and contact findable instantly.
3. A person, not a template: humour and hobbies are part of the pitch.
4. Built by hand: the site itself is evidence of front-end craft.

## Accessibility & Inclusion

WCAG AA contrast, semantic headings and lists, keyboard access, alt text, and every animation disabled under `prefers-reduced-motion`.
