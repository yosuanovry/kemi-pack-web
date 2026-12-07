---
name: Kemi-Pack
description: Primary packaging, stocked in Indonesia. A company profile and catalog built as a working stockroom of labelled cartons.
colors:
  navy: "#1f3559"
  navy-deep: "#0f1e36"
  navy-ink: "#14243f"
  frame: "#4a9ad4"
  orange: "#ef7d22"
  orange-hover: "#f38d39"
  orange-ink: "#a8500b"
  stock: "#f4f3ef"
  label-white: "#ffffff"
  gray: "#e6e6e6"
  rule: "#14243f"
  steel: "#9db2d1"
  muted: "#4c5a73"
  error: "#b3261e"
  error-wash: "#fdf3f2"
typography:
  stencil:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(4.5rem, 3rem + 7vw, 9.5rem)"
    fontWeight: 700
    lineHeight: 0.8
  display:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(2.375rem, 1.3rem + 4.4vw, 4.75rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.2rem + 2.2vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 1.1rem + 1vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Poppins, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.14em"
rounded:
  none: "0px"
  focus: "2px"
spacing:
  2xs: "0.375rem"
  xs: "0.625rem"
  s: "1rem"
  m: "1.5rem"
  l: "2.5rem"
  xl: "clamp(3rem, 2rem + 4vw, 5.5rem)"
  2xl: "clamp(4.5rem, 3rem + 6vw, 8.5rem)"
  gutter: "clamp(1.25rem, 0.6rem + 3vw, 3rem)"
  max: "80rem"
components:
  tag:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.navy-deep}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.5rem 0.75rem 2.2rem"
    height: "3.25rem"
  tag-hover:
    backgroundColor: "{colors.orange-hover}"
    textColor: "{colors.navy-deep}"
  tag-disabled:
    backgroundColor: "{colors.gray}"
    textColor: "{colors.muted}"
  tag-small:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.navy-deep}"
    padding: "0.55rem 1.5rem 0.55rem 2.2rem"
    height: "2.75rem"
  link-arrow:
    textColor: "{colors.navy-ink}"
    typography: "{typography.body}"
    height: "2.75rem"
  label-sheet:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.none}"
    padding: "1.5rem"
  label-face:
    backgroundColor: "{colors.label-white}"
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.none}"
    padding: "clamp(1.25rem, 3vw, 2rem)"
  stub:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.navy-ink}"
    padding: "0.35rem 0.75rem"
    height: "3.1rem"
  stub-hover:
    backgroundColor: "{colors.label-white}"
    textColor: "{colors.navy-ink}"
  stub-pull-hover:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.navy-deep}"
    size: "1.75rem"
  runner-item:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.muted}"
    padding: "0 0.85rem"
    height: "3.25rem"
  runner-item-active:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.navy-deep}"
  nav-link:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.label-white}"
    padding: "0.6rem 0"
  chip:
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.none}"
    padding: "0.3rem 0.75rem"
  input:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.none}"
    padding: "0.7rem 0.85rem"
    height: "3rem"
  input-focus:
    backgroundColor: "{colors.label-white}"
  input-error:
    backgroundColor: "{colors.error-wash}"
    textColor: "{colors.navy-ink}"
---

# Design System: Kemi-Pack

## Overview

**Creative North Star: "The Stock Label"**

Kemi-Pack is shown as a working stockroom. Every product family is a labelled carton from the Tangerang warehouse, and the site is built from the materials of that carton: navy grounds that own whole bands edge to edge, off-white label stock ruled in navy, field captions in small tracked caps, authored barcodes, perforated tear lines, and huge stencil letters A to G that code each family. Nothing is decorated for its own sake; every device is something a printed shipping label actually carries.

The system is dense and factual in the way a procurement reader wants: specs, sizes, standards and addresses set as label fields, not as marketing cards. Orange is the one loud thing and it is scarce. It marks the primary action (the orange tag) and the item currently in hand (a pulled stub, the running header's active family, the current nav page). Everything else is navy, stock, and rule.

Depth is physical rather than digital. A label sitting on a navy band casts a soft paper shadow and sits a fraction of a degree off square, as if stuck on by hand. Interaction is the same physics: stubs tear slightly upward when you reach for them, the tag tilts on its notch.

**Key Characteristics:**
- Navy owns full-bleed bands; content sits on label stock with 1.5px navy rules.
- Square corners everywhere; the only silhouettes are the notched tag and the perforation.
- Field captions in 11px tracked caps label data, never introduce headings.
- Orange marks the primary action and the active item only.
- Stencil letters A to G are the catalog's code system.
- One typeface, Poppins, carrying the whole hierarchy by size and weight.

## Colors

A two-ground palette, navy and paper, with one scarce orange signal and a handful of tuned text tones for each ground.

### Primary
- **Cover Navy** (navy): the brand ground from the company-profile cover. Owns hero, catalog index, page heads and the sticky header as full-bleed bands. Also the ink of stencil letters on stock.
- **Night Navy** (navy-deep): the deeper band for the closing call to action and footer, and the text color on orange (tag, active stub, selection).
- **Label Ink** (navy-ink): body text on stock, the default ink of every label.

### Secondary
- **Tag Orange** (orange): the primary action's fill, the pulled stub's arrow, the running header's active family, the current nav underline, and text selection. Never a text color on stock.
- **Tag Orange, lifted** (orange-hover): the tag's hover fill only.
- **Burnt Orange Ink** (orange-ink): the orange that passes AA as text on stock; used for the input caret.

### Tertiary
- **Cover Frame Blue** (frame): the cover's blue frame border, used only as the 3px focus outline.

### Neutral
- **Label Stock** (stock): the off-white page and label ground; also the input fill.
- **Label Face** (label-white): pure white for a sheet set on stock (product item cards, art panels, the contact form) and for a stub lifted on hover.
- **Logo Panel Gray** (gray): the alternate light band (pull quote), the notice box, the disabled tag.
- **Rule Navy** (rule): every 1.5px label rule and border; same value as Label Ink.
- **Steel** (steel): secondary text, captions, stroked stencils and dashed rules on navy grounds (5.3:1 on navy).
- **Muted Ink** (muted): secondary text and captions on stock (6.6:1).
- **Error Red** (error) / **Error Wash** (error-wash): invalid field border, wash and message on the contact form only.

### Named Rules
**The Navy Owns the Band Rule.** Navy and Night Navy are grounds for whole sections, edge to edge, never boxes floating on stock. A page alternates bands: navy, stock, gray, deep.

**The Scarce Orange Rule.** Orange fills exactly two kinds of thing: the primary action and the active item. If two oranges compete in a viewport that is not the action and its active item, one is wrong.

**The Ground-Tuned Secondary Rule.** Secondary text is Steel on navy and Muted Ink on stock or gray. Never lower opacity on white or navy-ink to fake a secondary tone.

## Typography

**Display Font:** Poppins (with system-ui, sans-serif)
**Body Font:** Poppins (with system-ui, sans-serif)

**Character:** One geometric sans, pinned by the brand, does the whole job. Headings are semibold and tightly tracked; the stencil letters are bold and set near solid; captions are tiny, bold and widely tracked like printed label fields.

### Hierarchy
- **Stencil** (700, clamp 4.5rem to 9.5rem, line-height 0.8): the family code letters A to G. Solid navy on stock; stroked 1.5 to 2px in Steel (transparent fill) on navy, filling white on hover.
- **Display** (600, clamp 2.375rem to 4.75rem, 1.02, -0.035em): one per page, the hero and page-head h1, and the closing call to action. Measure 12 to 16ch.
- **Headline** (600, clamp 1.75rem to 2.75rem, 1.1, -0.025em): section heads, family names on the catalog, the pull quote.
- **Title** (600, clamp 1.375rem to 1.75rem, 1.2, -0.02em): manifest row terms, family rows, product item names, prev/next links.
- **Lead** (400, 1.1875rem, 1.55): the support line under a heading and manifest definitions. Measure 46 to 60ch.
- **Body** (400, 1rem, 1.6): running text, capped at 68ch in prose.
- **Small** (0.8125rem to 0.9375rem): field values on the carton, hints, chips and nav (0.875 to 0.9375rem, weight 500).
- **Label** (600, 0.6875rem, 0.14em, uppercase, 1.3): field captions. Steel on navy, Muted Ink on stock and inside labels.

### Named Rules
**The Field Caption Rule.** Tracked caps caption a value, the way a label names its fields (Ship from, Contents, Email, Range). They sit directly above or beside the data they name, never above a section heading as an introduction.

**The Tabular Numbers Rule.** Phone numbers, SKUs and figures that line up take tabular numerals (`.num`).

## Layout

A single centered column, `min(100% - 2 × gutter, 80rem)`, with a fluid gutter (1.25rem to 3rem). Sections are full-bleed grounds with 2xl block padding (4.5rem to 8.5rem); the catalog family blocks use xl. The spacing scale is 2xs 0.375rem, xs 0.625rem, s 1rem, m 1.5rem, l 2.5rem, xl and 2xl fluid. Section heads are a grid of heading plus lead, max 42rem, with xl below.

Content is laid out as label structures rather than card grids: the manifest is a two-column term/definition list (minmax(14rem, 1fr) 2fr) between dashed rows; the catalog index is a ruled list of rows (stencil, name and lede, art, go box); a family block is stencil column, body, and art label (clamp(5rem,10vw,9rem) 1fr minmax(12rem,18rem)).

Breakpoints are content-driven: 60rem collapses hero, quote and manifest to one column; 52rem swaps the nav for a menu button and stacks product layouts; 40rem hides the page-head stencil; 30rem squares the carton, hides its ship-from block and stacks its stubs to one column. The header is sticky at 4.5rem; the catalog's running header sticks directly under it.

## Elevation & Depth

Flat by default. Depth is conveyed by ground changes (navy band against stock) and rules, not by shadow. The one exception is physical: a label sheet sitting on a navy ground lifts off it with a long, soft paper shadow and a slight hand-placed rotation (0.6deg on the hero carton, -0.8deg on the pull-quote label).

### Shadow Vocabulary
- **Label lift** (`box-shadow: 0 1.5rem 3rem -1.25rem rgb(4 10 22 / 0.55), 0 0.25rem 0.75rem -0.25rem rgb(4 10 22 / 0.35)`): applied automatically to any label on a navy or deep ground.

### Named Rules
**The Paper on a Ground Rule.** Only a label sheet on a dark band casts a shadow. Cards, chips, buttons and inputs on stock are flat and ruled.

## Shapes

Square corners throughout (0 radius); the only rounding is the 2px on the focus outline. Edges are drawn with two strokes: a solid 1.5px navy rule for the label's outer edge and field dividers, and a 2px dashed perforation for tear lines between rows, stubs, list items and bands. On stock the perforation is navy-ink at 30 to 45% opacity; on navy it is Steel at 30 to 45%.

The one silhouette is the orange tag: a rectangle with a pointed left end (a 1.1rem notch) and a punched eyelet hole cut through near the point, like a shipping tag.

### Named Rules
**The Two Strokes Rule.** Solid 1.5px rule means "edge of the label or a field boundary"; 2px dashed means "tear here, the next item starts". Do not use dashed for a container edge or solid for a list separator.

## Components

### Buttons
The orange tag is the site's one primary action; everything else is a quiet underlined link.
- **Shape:** notched shipping tag, square right end, punched eyelet near the point; 3.25rem tall (2.75rem in the header).
- **Primary (tag):** Tag Orange fill, Night Navy semibold 1rem text, trailing arrow.
- **Hover / Focus:** fill lifts to Tag Orange lifted and the tag tilts -2.5deg on its eyelet (0.5s ease-out); the arrow nudges 3px right. Focus shows the same tilt with a 3px inset Night Navy ring in place of the outline. Active straightens and scales to 0.98.
- **Disabled:** Logo Panel Gray fill, Muted Ink text, no motion.
- **Secondary (link-arrow):** semibold text, 1.5px underline at 0.3em offset, trailing arrow that slides 4px on hover; min height 2.75rem. On navy the underline is Steel.

### Chips
- **Style:** square, 1.5px navy rule, 0.875rem medium text, no fill (white fill on the catalog). Used for standards, industries and product items. Not interactive.

### Cards / Containers (label sheets)
- **Corner Style:** square.
- **Background:** Label Stock with a 1.5px Rule Navy border (`.label`); Label Face white when the sheet sits on stock.
- **Shadow Strategy:** label lift on dark grounds only.
- **Internal Padding:** 1.25rem to 3rem fluid; a solid rule separates the sheet's header field from its body.

### Inputs / Fields
- **Style:** square, 3rem tall, Label Stock fill, 1.5px navy-ink rule at 55%, Burnt Orange caret. Legends are field captions over a solid rule.
- **Focus:** fill turns white, border goes full Rule Navy, 3px Frame Blue outline at 0 offset.
- **Error:** Error Red border and Error Wash fill, message in Error Red 0.8125rem medium.

### Navigation (the running header)
- **Site header:** a sticky navy strip read as the label's top field. The brand mark sits in a ship-from block closed off by a dashed perforation; the strip's lower edge is a dashed perforation in Steel. Links are white medium 0.9375rem with a 2px underline that shows Steel on hover and Tag Orange for the current page. Under 52rem a square ruled menu button opens a full-width navy drawer with dashed separators; the current page turns orange there.
- **Catalog running header:** a sticky stock strip under the site header, ruled below, listing families as bold code plus short name. It names the range in view: as each family scrolls through the middle of the viewport, that family's item takes the orange tag fill and scrolls itself into view.

### Carton label and tear-off stubs (signature)
The first-viewport carton is a full label sheet on navy: logo and ship-from field over a solid rule, Contents and For fields, a perforated two-column grid of A to G stubs plus Full catalog, then a barcode and est. caption. Each stub is a 3.1rem row: bold navy code letter, medium name, and a faint pull box with an arrow. On hover and focus the stub tears: it lifts 2px and rotates -0.8deg (0.45s ease-out), turns Label Face white, and its pull box takes the orange tag fill. The sheet arrives with a 1.1s settle from a lower, more tilted position.

### Catalog family row
On the navy catalog index, each family is a full-width row between Steel perforations: stroked stencil letter, title-size name and Steel lede, line art, and a square 3rem go box. Hover and focus fill the stencil white and the go box orange.

## Do's and Don'ts

### Do:
- **Do** give navy and Night Navy whole bands, edge to edge, and alternate them with stock and gray.
- **Do** put content on label stock with a 1.5px navy rule, captioned by 0.6875rem tracked caps fields.
- **Do** separate repeated items with the 2px dashed perforation, Steel on navy and navy-ink on stock.
- **Do** keep orange for the orange tag and the active item (pulled stub, running-header family, current page) only.
- **Do** code product families with stencil letters A to G, solid on stock, stroked on navy.
- **Do** keep corners square and focus outlines 3px Frame Blue.
- **Do** honor reduced motion: every tilt, tear and settle collapses to an instant change.

### Don't:
- **Don't** round corners or add shadows to anything but a label sheet on a dark ground.
- **Don't** use orange as text on stock, as a section ground, or for more than one action per view.
- **Don't** introduce a second typeface; Poppins is pinned by the brand.
- **Don't** use tracked caps as a kicker above a heading; caps caption data.
- **Don't** lay out an equal card row or an icon feature strip; use manifest rows, family rows and label sheets.
