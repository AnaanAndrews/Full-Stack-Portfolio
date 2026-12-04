---
name: Home Course
description: Anaan Andrews' portfolio as a disc golf course; each project is a hole with its own tee sign.
colors:
  sign: "#1d4631"
  sign-deep: "#143322"
  ground: "#e6eae3"
  ground-2: "#dbe3d1"
  paper: "#f7f8f3"
  ink: "#16211a"
  ink-soft: "#435348"
  rule: "#cdd2c2"
  cream: "#f3f1e8"
  cream-soft: "#b3dcbf"
  rough: "#dfe7cc"
  fairway: "#a8ce86"
  tree: "#4c8a5c"
  water: "#9ccbd9"
  yellow: "#f5c43c"
  yellow-hi: "#ffd55c"
  orange: "#f26a2e"
  orange-ink: "#b4461b"
  ob: "#d8412f"
typography:
  display:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "6rem"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.02em"
  heading:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "3.6rem"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.015em"
  sign-title:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "1.85rem"
    fontWeight: 900
    lineHeight: 1
  body:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  figures:
    fontFamily: "Overpass Mono, ui-monospace, monospace"
    fontSize: "0.92rem"
    fontWeight: 400
  pencil:
    fontFamily: "Caveat, cursive"
    fontSize: "1.45rem"
    fontWeight: 700
    lineHeight: 1.2
rounded:
  pill: "999px"
  sign: "16px"
  card: "14px"
  photo: "12px"
  pin: "8px"
spacing:
  gutter: "clamp(20px, 4vw, 40px)"
  section: "clamp(72px, 9vw, 112px)"
  hole-gap: "clamp(48px, 7vw, 88px)"
components:
  button-primary:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.8em 1.45em 0.72em"
  button-primary-hover:
    backgroundColor: "{colors.yellow-hi}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  tee-sign:
    backgroundColor: "{colors.sign}"
    textColor: "{colors.cream}"
    rounded: "{rounded.sign}"
    padding: "26px 22px 22px"
  hole-number:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    size: "64px"
  scorecard:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  map-pin:
    backgroundColor: "{colors.sign-deep}"
    textColor: "{colors.cream}"
    rounded: "{rounded.pin}"
---

# Design System: Home Course

## Overview

The portfolio is a disc golf course Anaan designed. Every project is a hole: it gets a printed tee sign with a big yellow hole number, a top-down hole map whose flight line passes through what was built, and the outcome at the basket. A scorecard table summarizes the whole course for a hiring manager in one scan. The world is municipal park signage: course-green plates bolted to posts, cool aluminum ground, fairway maps, and pencil on a scorecard. It is plain, friendly and a little funny, like Anaan's writing, and never a costume of a code editor.

## Colors

### Primary
**Course green** (`sign`, #1d4631) owns whole regions: the entrance, every tee sign, the clubhouse. Text on it is `cream`; secondary text on it is `cream-soft`, a green-tinted cream, never grey.

### Secondary
**Basket yellow** (`yellow`, #f5c43c) marks hole numbers, pin letters and the primary action. Nothing else is yellow.

### Tertiary
**Disc orange** (`orange`, #f26a2e) is a disc in flight: flight lines, list bullets, link underlines, the Driver disc. `orange-ink` carries orange text on light map ground at AA contrast.

### Neutral
`ground` (cool sign aluminum) for the page, `ground-2` for the bag, `paper` for the scorecard and email, `ink` for text, `rule` for table lines. Map colors (`rough`, `fairway`, `tree`, `water`, `ob`) appear only inside maps.

### Named Rules
- **One yellow job.** Yellow means "hole number or the thing to press".
- **Field, not sprinkles.** Green covers whole sections; it is never a thin accent on grey.

## Typography

Overpass (an open interpretation of the Highway Gothic road-sign face) for everything set, from the 6rem uppercase name to body copy. Overpass Mono only for figures in the scorecard. Caveat only for pencil notes: the scorecard diploma line, map notes, photo captions and asides.

### Hierarchy
Display (name) 6rem/900 uppercase → section heading 3.6rem/900 uppercase → sign title 1.85rem/900 uppercase → body 1.0625rem/400. No labels or kickers above headings.

## Layout

One 1180px column with fluid gutters. The entrance splits 5:7 (sign text, course map). Each hole splits 6:5 (tee sign, details), alternating sides; holes 4 and 5 sit side by side as short holes. Everything stacks below 960px; the scorecard becomes labelled rows below 760px.

## Elevation & Depth

Signs and the map sit on the ground with one soft, offset shadow (`0 26px 40px -26px`). Photos lift 3px on hover. No borders under shadows except the deliberate 2px ink frame on the scorecard, photos and email.

## Shapes

Signs 16px radius with two bolt dots in the top corners. Scorecard 14px. Photos 12px. Map pins 8px. Pills only for buttons, tags and chips. Circles for hole numbers, pin letters and discs.

## Components

### Buttons
Yellow pill with ink text for the primary action (Download resume). Ghost pill on green, outline pill on ground for secondary actions. 160ms colour transitions, scale(0.97) on press.

### Tee sign (signature)
Green plate: hole number circle, uppercase title, meta line, hole map, stack tags. The hole map is an SVG: rough ground, tree circles, a 36px fairway, an orange flight line with cream stop markers labelled with what was built, and the result in `orange-ink` at the basket. Hole 2 uses alternate pin positions A–D instead, with a legend beside the sign.

### Course map (signature)
The hero map: five holes with tee pads, fairways and baskets, a pond with an out-of-bounds line, and HTML tee-sign pins that are real links. Hover or focus a pin and a disc flies that hole.

### Scorecard
Real table on paper with ink grid lines, green header row, yellow hole chips linking to each hole, and a pencil footer.

### Bag
Four discs (Driver: front end, Midrange: back end, Putter: data, Utility: tools & AI), each a coloured circle with a rotated stamp, over a ruled list.

## Do's and Don'ts

### Do:
- Keep every claim from the resume; label nothing invented.
- Let the flight line carry the story of each project.
- Keep motion to the disc flight and the flight lines drawing once; honour reduced motion.

### Don't:
- Don't add eyebrow labels, gradient text or glass.
- Don't put yellow on anything that isn't a hole number or the primary action.
- Don't turn the page back into a code-editor or terminal portfolio.
