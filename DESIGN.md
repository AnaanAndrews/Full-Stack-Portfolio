---
name: Greenhouse Range at Night
description: Anaan Andrews' portfolio as a glasshouse range after dark; each project is a lit bay.
colors:
  night: "#0b111a"
  night-2: "#101826"
  night-3: "#18233a"
  ground: "#070b11"
  frost: "#eaf0f5"
  frost-soft: "#a9bad0"
  hps: "#ffb24a"
  hps-hi: "#ffc670"
  led: "#e2569f"
  led-soft: "#f29ac8"
  tag: "#f3f5ef"
  tag-ink: "#1b231d"
  soil: "#2e2219"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "6rem"
    fontWeight: 850
    lineHeight: 0.86
    letterSpacing: "-0.025em"
  heading:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 850
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  bay-title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 850
    lineHeight: 1
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.72rem"
    fontWeight: 600
    letterSpacing: "0.1em"
  marker:
    fontFamily: "Caveat, cursive"
    fontSize: "1.35rem"
    fontWeight: 700
rounded:
  pill: "999px"
  room: "14px"
  plate: "10px"
  frame: "10px"
spacing:
  pane: "24px"
  gutter: "clamp(20px, 4vw, 48px)"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.hps}"
    textColor: "#1a1206"
    rounded: "{rounded.pill}"
    padding: "0.82em 1.5em 0.78em"
  button-primary-hover:
    backgroundColor: "{colors.hps-hi}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.frost}"
    rounded: "{rounded.pill}"
  bay-room:
    backgroundColor: "{colors.night-2}"
    textColor: "{colors.frost}"
    rounded: "{rounded.room}"
    padding: "36px"
  bay-plate:
    backgroundColor: "{colors.frost}"
    textColor: "{colors.night}"
    rounded: "{rounded.plate}"
    size: "56px"
  plant-tag:
    backgroundColor: "{colors.tag}"
    textColor: "{colors.tag-ink}"
    height: "56px"
---

# Design System: Greenhouse Range at Night

## Overview

Niagara's greenhouse ranges glow sodium-orange after dark; Anaan spent four years building the systems for one of them. The portfolio is that range: the first screen is a row of five glasshouse bays, one per project, that warm up one after another like high-pressure-sodium lamps. Every project below is a bay room with a sawtooth glass roof, its light switching on as you reach it. Skills are white plant tags pushed into bench soil. The page is dark because the world is night, and it stays plain-spoken and scannable for hiring managers: an at-a-glance table sits right under the intro.

## Colors

### Primary
**Sodium amber** (`hps`) is the light: lit bays, the primary action, results in the table, link underlines. `hps-hi` for amber text.

### Secondary
**Grow-light magenta** (`led`, `led-soft`) belongs to bay 2, Rosa Flora's internal tools, and nothing else.

### Neutral
`night` page, `night-2` raised rooms and sections, `night-3` bars, `ground` the strip under the range and the footer. `frost` text, `frost-soft` secondary text (blue-tinted, never grey). `tag`, `tag-ink` and `soil` exist only for plant tags and the email card.

### Named Rules
- **Light means lit.** Amber appears where a lamp would be on: bays, the action, outcomes. It is never decoration.
- **One always-on light.** The "Open to work" lamp is the only element with a glow.

## Typography

Archivo at heavy weights for signage and headings, uppercase; Archivo regular for reading. Martian Mono only for small labels (Visit, Code, Stack, table headers) and dates. Caveat only as marker: plant tags, captions, the diploma note.

### Hierarchy
Display (name) 6rem/850 → section heading 3.5rem/850 → bay title 2rem/850 → body 1.0625rem/400 → label 0.72rem mono. No eyebrows above headings.

## Layout

The module is one glass pane, 24px; spacing and frames step in whole panes. One 1176px column. The intro splits 7:5; bay rooms split 7:5 (screenshot, text); bays 4 and 5 sit side by side. Everything stacks below 960px, the table becomes labelled rows below 760px, and bay names collapse to numbers on the range.

## Elevation & Depth

Depth is light, not shadow: rooms are a step lighter than the night, with a radial lamp glow from above. The one drop shadow is neutral, under the email card.

## Shapes

Bay rooms: square top under a sawtooth glass roof (CSS mask), 14px bottom corners. Plates and frames 10px. Pills only for buttons and tags. Plant tags: a rectangle with a pointed foot.

## Components

### Buttons
Amber pill with dark text for the primary action (Download resume); ghost pill with a glass border for the rest.

### Range (signature)
SVG: five bays, each a glass shape filled with a sodium or LED gradient, glazing bars, two rails, a lamp row, plant silhouettes and a roofline catching the light. HTML links over each bay make it the navigation. Lamps warm up violet then amber in order on load; hovering a bay dims the others.

### Bay room
Numbered frost plate, uppercase title, meta line, screenshot in a glass frame, a list with lamp-dot bullets, and a strict control row of labelled items (Visit, Code, Stack).

### Plant tags
White tags with marker names, slightly tilted, standing on a soil strip under every line.

## Do's and Don'ts

### Do:
- Keep every claim from the resume.
- Keep the at-a-glance table right below the intro.
- Honour reduced motion: everything is lit from the start.

### Don't:
- Don't add coloured glows beyond the one open-to-work lamp.
- Don't use magenta outside bay 2.
- Don't add eyebrows, gradient text or glass blur.
