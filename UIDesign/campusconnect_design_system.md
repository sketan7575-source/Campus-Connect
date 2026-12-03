---
name: "CampusConnect Design System"
description: "A clean, modern light-mode design system for CampusConnect, a campus event discovery and registration platform built on an 8px grid."
---

## Overview

CampusConnect is a campus event discovery and registration platform built for university students. The interface is energetic, approachable, and structured—balancing the clarity of a modern academic utility with the warmth of campus community life.

The visual direction is **Minimalism & Corporate/Modern**: crisp white elevated cards resting on a cool light-slate canvas (`#F8FAFC`), anchored by high-contrast Dark Navy (`#111827`) typography and a vibrant Violet (`#6D5EF8`) primary brand accent. Generous whitespace, strict 8px grid alignment, and clear semantic status indicators (Emerald Green for confirmed registrations, Coral for capacity alerts) keep scanning effortless across desktop and mobile viewports.

## Colors

The color system preserves CampusConnect's exact brand and semantic palette while providing accessible container tints and text tones derived from tonal spreads.

- **Violet (`#6D5EF8`)**: Primary brand color for primary actions, active navigation states, and key highlights.
- **Light Slate (`#F8FAFC`)**: Page canvas background, paired with pure white (`#FFFFFF`) elevated card surfaces.
- **Dark Navy (`#111827`)**: Primary text color for headings, event titles, and high-emphasis labels.
- **Slate (`#475569`)**: Secondary text color for metadata, locations, timestamps, and supporting copy.
- **Emerald Green (`#10B981`)**: Success accent for confirmed registration badges and checkmarks; paired with deep emerald (`#003824`) text on soft mint (`#BEFFDB`) containers for WCAG AA contrast.
- **Coral (`#F97360`)**: Danger and warning accent for capacity alerts ("Registration is full"); paired with deep coral-brown (`#670602`) text on soft blush (`#FFEDEA`) containers.

```yaml
colors:
  violet: "#6D5EF8"
  violet-hover: "#5543DF"
  violet-container: "#F3EEFF"
  on-violet-container: "#2600A1"
  light-slate: "#F8FAFC"
  dark-navy: "#111827"
  slate: "#475569"
  emerald-green: "#10B981"
  emerald-dark: "#005236"
  emerald-container: "#BEFFDB"
  on-emerald-container: "#003824"
  coral: "#F97360"
  coral-dark: "#872015"
  coral-container: "#FFEDEA"
  on-coral-container: "#670602"
  light:
    primary: "#6D5EF8"
    on-primary: "#FFFFFF"
    primary-container: "#F3EEFF"
    on-primary-container: "#2600A1"
    surface: "#F8FAFC"
    on-surface: "#111827"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F1F5F9"
    surface-container: "#E2E8F0"
    on-surface-variant: "#475569"
    outline: "#94A3B8"
    outline-variant: "#E2E8F0"
```

## Typography

CampusConnect pairs **Jost** (a geometric sans-serif with clean circular proportions) for display and section headings with **Radio Canada Big** (a legible neo-grotesque) for body copy, metadata, and UI controls, plus **Red Hat Mono** for dates, seat counts, and tabular figures.

```yaml
typography:
  display-lg:
    fontFamily: "Jost"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Jost"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Jost"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Jost"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Radio Canada Big"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Radio Canada Big"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Radio Canada Big"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

CampusConnect uses a **Fixed-Max-Width Grid** (`1200px` max container) on desktop with a 12-column / 3-column card grid and a **Fluid Grid** on mobile (`1` column) and tablet (`2` columns). Every margin, padding, and gap adheres strictly to the **8px grid** (`8px`, `16px`, `24px`, `32px`).

```yaml
spacing:
  gutter-xs: 8px
  gutter-sm: 16px
  gutter-md: 24px
  gutter-lg: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** and **low-contrast hairline borders** rather than heavy drop shadows. The page canvas sits at `#F8FAFC` (`light-surface`), while interactive cards sit at `#FFFFFF` (`light-surface-container-lowest`) with a `1px` `light-outline-variant` (`#E2E8F0`) border and a subtle ambient shadow on hover (`0 4px 16px rgba(17, 24, 39, 0.06)`). Sticky top navigation bars use a solid white surface with a bottom `1px` hairline border.

## Shapes

Corner radii follow a crisp two-tier system: **12px** (`md` / `card`) for cards, banners, and modal containers, and **8px** (`DEFAULT` / `button`) for buttons, inputs, and search fields. Filter chips and status pills use full pill rounding (`9999px`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  button: 8px
  md: 12px
  card: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel crisp and immediate. Button hovers, chip toggles, and card focus states transition color and subtle transform over `150ms` with `ease-out`. Nothing loops, and `prefers-reduced-motion` is respected.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice**: Clear, welcoming, and student-centric. Direct without being bureaucratic.
- **Capitalisation**: Title Case for navigation links, event titles, and button labels ("Explore Events", "Register Now", "View Details"); Sentence case for headlines ("Find your next campus experience.") and descriptions.
- **Dates & numbers**: Use concise, scannable formats (`Apr 12, 2025`, `12 Nov`, `5:00 PM`, `8 seats left`) with `tabular-nums` for alignment.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Breadcrumb** → `@components/breadcrumb.html` — `breadcrumb-standard`, `breadcrumb-with-icon`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
