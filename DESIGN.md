---
name: "URUZ"
description: "Agencia de producción, diseño y marketing"
colors:
  ink: "#031e28"
  sun: "#fabe4a"
  paper: "#f6f2e9"
  muted: "#a8b5b5"
  line: "rgba(246, 242, 233, 0.22)"
  field: "rgba(3, 14, 18, 0.55)"
  error: "#f08a7a"
typography:
  display:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(4.4rem, 8vw, 8.5rem)"
    fontWeight: 600
    lineHeight: 0.86
    letterSpacing: "-0.07em"
  headline:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.2rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "DM Mono, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.08em"
  action:
    fontFamily: "DM Mono, monospace"
    fontSize: "10px"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  sm: "10px"
  md: "14px"
  lg: "18px"
  circle: "50%"
spacing:
  compact: "18px"
  section: "88px"
components:
  button-primary:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
    typography:
      fontFamily: "Space Grotesk, sans-serif"
      fontSize: "16px"
      fontWeight: 700
    rounded: "{rounded.sm}"
    padding: "16px 22px"
  button-primary-hover:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
  nav-cta:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.ink}"
    rounded: "0"
    padding: "10px 14px"
  field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "14px 16px"
  card:
    backgroundColor: "rgba(5, 28, 36, 0.45)"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "22px 20px 24px"
---

# Design System: URUZ

## Overview
**Creative North Star: "The Technical Atelier"**

URUZ presents itself as a precise, production-minded creative studio. The interface combines the visual authority of a technical blueprint with warm, cinematic yellow accents, keeping the brand direct without becoming ornamental. Dark field tones establish a disciplined canvas while oversized editorial type carries the strongest expression.

The system is technical and cinematic rather than playful or corporate. Geometric rings, crosshairs, numbering, and sparse coordinates add a studio-production character, while broad open space keeps the experience readable and confident.

**Key Characteristics:**
- Blueprint-like precision with warm sun-yellow emphasis
- Oversized, tightly tracked typography
- Thin technical dividers and rounded, tonal panels
- Monospaced labels and coordinates for operational detail

## Colors
The palette is deliberately narrow: deep teal ink, warm paper, and a single saturated sun accent form an unmistakable studio identity.

### Primary
- **Ink** (#031e28): Dominant page background and primary text on sun-yellow surfaces.
- **Sun** (#fabe4a): Accent, calls to action, active states, section labels, and the signature visual mark.

### Neutral
- **Paper** (#f6f2e9): Main foreground text and high-value content.
- **Muted** (#a8b5b5): Supporting copy and quiet status text.
- **Line** (rgba(246, 242, 233, 0.22)): Structural borders and technical rules.
- **Field** (rgba(3, 14, 18, 0.55)): Dark control surfaces and form fields.
- **Error** (#f08a7a): Validation and delivery errors.

**The Single Signal Rule.** Reserve the sun-yellow color for decisive actions and the few moments that identify URUZ; do not use it for decorative volume.

## Typography
**Display, Headline, and Body Font:** Space Grotesk, with a sans-serif fallback, provides the direct geometric voice. **Label and Action Fonts:** DM Mono supplies technical numbering, eyebrows, status, and coordinate details.

### Hierarchy
- **Display** (600, 4.4rem–8.5rem responsively, 0.86 line-height, -0.07em tracking): Hero statement and brand expression.
- **Headline** (600, 2rem–3.2rem responsively, 1.1 line-height, -0.04em tracking): Section titles.
- **Body** (400, 16px, 1.55 line-height): Lead copy and general supporting text.
- **Label** (DM Mono 400, 11px, 1.2 line-height, 0.08em tracking): Technical eyebrows and statuses.
- **Action** (DM Mono 400, 10px, 1.2 line-height, 0.08em tracking): Compact navigation and utility actions.

**The Tight Display Rule.** Keep display and headline tracking intentionally negative, but never compress body copy; supporting text remains readable at a 1.55 line-height.

## Layout
The layout uses a centered 1280px desktop container with 88px side breathing room and a 112px top bar. At tablet widths, service and logo grids become less dense; below 700px, the container narrows to 20px on each side and primary content stacks vertically.

The six-card service grid holds six columns on wide screens, shifts to two columns below 1100px, and becomes one column below 700px. Form fields use a two-column field grid that collapses to one column on mobile.

**The Wide-Frame Rule.** Preserve the 1280px maximum and one-viewport editorial rhythm; mobile must retain generous spacing rather than simply shrinking desktop columns.

## Elevation & Depth
Elevation is tonal rather than shadow-based. The page uses flat dark surfaces, fine translucent rules, and subtly differentiated dark panels to create hierarchy. No canonical shadow tokens are used.

**Tonal Layering Rule.** Separate meaningful regions with borders and low-opacity fills, not heavy drop shadows.

## Shapes
Controls use restrained 10px corners. Cards use 14px corners, the large hiring panel uses 18px corners, and the hero mark and dot details use circular geometry. Borders remain thin, pale, and evenly applied.

**The Controlled-Radius Rule.** Keep corners softened but secondary to the grid and typography; avoid pill shapes, except for circular geometry inside the hero mark.

## Components
**Primary Button:** A confident yellow rectangular action with 10px rounded corners, 16px vertical and 22px horizontal padding, bold Space Grotesk text, and a slight brightness lift on hover.

**Navigation CTA:** A compact, zero-radius DM Mono action using sun-yellow, ink text, 10px 14px padding, and 10px uppercase tracking.

**Field:** A dark, translucent control with 10px corners, 1px translucent borders, 14px 16px padding, and paper text. Focus is indicated by a sun-yellow border.

**Checkbox Row:** A full-width 10px-rounded choice surface with dark translucent fill and a 16px sun-accented native checkbox. Selected rows receive a sun-yellow border.

**Card:** A low-opacity dark panel with 14px corners and 1px translucent borders. Service cards add 22px 20px 24px padding and remain structurally flat.

**Status:** A small muted label with DM Mono uppercase styling, a 8px sun dot, and a soft 5px yellow halo.

**Logo Tile:** A 14px-rounded, 118px minimum-height desktop tile with a thin translucent border. On mobile it becomes 10px-rounded and 58px tall.

## Do's and Don'ts
### Do:
- **Do** use Ink (#031e28) as the dominant canvas.
- **Do** use Sun (#fabe4a) for actions, labels, and selected states.
- **Do** use thin translucent Line borders to structure panels.
- **Do** use Space Grotesk for display and supporting copy.
- **Do** use DM Mono with 0.08em tracking for technical metadata.

### Don't:
- **Don't** introduce additional accent colors outside Sun and the Error state.
- **Don't** add heavy shadows or a generic card elevation system.
- **Don't** replace monospaced eyebrows with large or prose-like labels.
- **Don't** use pill-shaped buttons or controls.
- **Don't** loosen the hero headline's tight negative tracking.
