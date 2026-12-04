---
name: Harbour Light
description: Anaan Andrews' portfolio is a lighthouse on a small cliff at sunset; scrolling the page passes the night, through midnight and dawn to noon.
colors:
  lamp: "#ffc861"
  lamp-hi: "#ffd88a"
  red: "#b8293a"
  red-hi: "#a12232"
  go: "#3fbf7a"
  sunset-sky: "#1b1a3a"
  dusk-panel: "#241c38"
  night-panel: "#111735"
  midnight-panel: "#080c1e"
  dawn-panel: "#fbebe3"
  noon-panel: "#f4f8fb"
  cream: "#fff3e6"
  noon-ink: "#10263b"
typography:
  display:
    fontFamily: "Big Shoulders Display, Archivo, sans-serif"
    fontSize: "6rem"
    fontWeight: 900
    lineHeight: 0.86
    textTransform: uppercase
  heading:
    fontFamily: "Big Shoulders Display, Archivo, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 900
    lineHeight: 0.95
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.72rem"
    fontWeight: 600
rounded:
  pill: "999px"
  shot: "10px"
  panel-cut: "22px"
spacing:
  gutter: "clamp(16px, 4vw, 48px)"
  panel-gap: "30vh"
components:
  button-night:
    backgroundColor: "{colors.lamp}"
    textColor: "{colors.sunset-sky}"
    rounded: "{rounded.pill}"
  button-day:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
---

# Design System: Harbour Light

## Overview

A flat, travel-poster scene sits fixed behind the page: water on the left, the sun setting in the middle, a lighthouse with a keeper's cottage on a small faceted cliff to the right. The page is a clock. Scrolling moves the time from sunset (hero) through night (the work) and midnight (skills) to dawn (about) and noon (contact). Content sits on chamfered panels that scroll over the scene, with sky showing between them so the time passing is always visible.

## Colors

The scene's colours are keyframed per time of day in `lighthouse.js` and blended in OKLab; the stylesheet holds the sunset values as defaults.

- **Lamp yellow** is the light itself and the primary action at night.
- **Tower red**, the stripes on the lighthouse, is the primary action by day (dawn and noon panels).
- Panels are lit for the time they sit in: dusk plum, night navy and midnight black with cream text; dawn peach and noon white with dark text. Each panel's colours are fixed, so contrast never passes through a muddy midpoint.

### Named Rules
- **The light is the action.** Yellow (night) or red (day) marks only what you can press.
- **Flat bands, crisp shapes.** Sky and sea are hard-stop bands; the cliff is cut in facets. No soft glows, no grain.

## Typography

Big Shoulders Display, heavy and uppercase, for the name, headings, project titles and results. Archivo for reading. Martian Mono only for the clock, dates, table headers and spec labels.

## Layout

Hero is a full screen of scene. Panels are at most 1100px wide, so the lighthouse stays visible beside them on laptops. Panels are separated by 30vh of sky (16vh between projects); on phones, 24vh and 12vh.

## Elevation & Depth

Depth comes from the scene's layers (sky, sun or moon, sea, cliff), not from shadows. Only screenshots carry a soft drop shadow.

## Shapes

Panels have two chamfered corners (top left, bottom right), cut with `clip-path`. Pills for buttons and tags. Screenshots have 10px corners.

## Components

### The beam (signature motion)
anime.js runs a linear 9s loop over `turn`. The beam is a wedge from the lamp; its `scaleX` is `cos(angle)`, so it sweeps, narrows as it faces you (the lamp flares), and dims while it points away. Its overall strength follows the time of day and is 0 at noon. With reduced motion the beam holds still.

### The clock
The top bar shows the scene's time, from 7:52 pm to 12:00 pm, in tabular mono figures.

## Do's and Don'ts

### Do:
- Keep every claim from the resume.
- Keep the at-a-glance table right after the hero.
- Pin each time of day to a section, not to a raw scroll percentage.

### Don't:
- Don't put body text straight on the sky; it goes on a panel.
- Don't add glows, eyebrows or numbered labels.
