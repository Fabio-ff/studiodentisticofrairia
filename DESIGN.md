---
name: Studio Dentistico Frairia
description: The dental site patients expect, executed at the level of the best care brands.
colors:
  action: "#1f6f87"
  action-hover: "#185a6e"
  teal: "#4f9bb3"
  ink: "#16323c"
  ink-soft: "#44606a"
  white: "#ffffff"
  tint: "#eef5f7"
  tint-strong: "#dfecef"
  line: "#cfe0e5"
  field-border: "#6b8a94"
  error: "#a3261c"
typography:
  display:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5.2vw, 4rem)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.4375rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.6vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.5
  body-large:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.45
  button:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.2
  small:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  control: "12px"
  row: "14px"
  panel: "18px"
  frame: "24px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 5vw, 48px)"
  section: "clamp(64px, 9vw, 120px)"
  card-gap: "clamp(14px, 2vw, 24px)"
  split-gap: "clamp(28px, 5vw, 80px)"
  control-gap: "12px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0.85em 1.35em"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
    textColor: "{colors.white}"
  button-primary-on-ink:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.85em 1.35em"
  button-primary-on-ink-hover:
    backgroundColor: "{colors.tint-strong}"
    textColor: "{colors.ink}"
  button-soft:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0.85em 1.35em"
  button-soft-hover:
    backgroundColor: "{colors.tint-strong}"
    textColor: "{colors.ink}"
  button-outline:
    textColor: "{colors.action}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0.85em 1.35em"
  button-outline-hover:
    backgroundColor: "{colors.action}"
    textColor: "{colors.white}"
  button-large:
    rounded: "{rounded.control}"
    padding: "1em 1.5em"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "13px 14px"
  panel-tint:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "clamp(22px, 2.4vw, 30px)"
  need-row:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.row}"
    padding: "18px 22px"
  review-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "28px"
  person-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "20px"
  ink-box:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.frame}"
    padding: "clamp(28px, 4.5vw, 56px)"
  step-number:
    backgroundColor: "{colors.action}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    size: "40px"
  mobile-bar-action:
    backgroundColor: "{colors.action}"
    textColor: "{colors.white}"
    rounded: "{rounded.control}"
    height: "48px"
  mobile-bar-contact:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "48px"
---

# Design System: Studio Dentistico Frairia

Recorded on 2026-12-03 from the phase 4 homepage mockup (`mockups/home/`), which is static and throwaway. The Next.js + Payload site is built from this system; values here are what the mockup ships, not what was planned.

## Overview

**Creative North Star: "The Category Standard, Played Straight"**

This is the dental site a patient expects to find: white ground, calm teal, real photographs of the team, a familiar layout. Nothing about it is unusual, and that is the decision. The quality bar is Small Door Vet, Paste Dental and Team Løvetand: the convention executed with care, large readable type, generous space and one obvious next step always in reach. It refuses quirk, not convention.

The system is quiet so that the content can be specific. Colour comes from three places only: deep teal on anything you can press, pale teal tint on panels and bands, and the blue of the real treatment room in photographs. Headings are heavy and plain. Shapes are soft. Motion happens once, on the hero, and then the page holds still.

It does not look like a dental chain or a discount clinic: no stock smiles, no offer banners, no lists of jargon.

**Key Characteristics:**
- White ground with pale teal tint panels; deep teal reserved for actions.
- One typeface, Manrope, with heavy (800) headings and regular body.
- Rounded photo frames and soft panels; flat at rest.
- The appointment request is reachable from every screen: header button, in-page buttons, mobile action bar, all opening the same form in place.
- Real photographs only; missing content is labelled as missing, never invented.
- Built for phones and for older or anxious patients: large tap targets (44px and up), 17px body text, plain language.

## Colors

A single cool family: one deep teal that acts, one lighter teal that decorates, a dark slate for text, and three pale tints of the same hue for surfaces and lines.

### Primary
- **Deep Clinic Teal** (`action`): every button, link, focus ring, form accent and numbered step. Also the one full-bleed colour field on the homepage (the need picker band), where it carries white text. Passes AA for text on white and on tint.
- **Deep Clinic Teal, pressed** (`action-hover`): hover state for primary buttons and links.

### Secondary
- **Logo Teal** (`teal`): the lighter teal taken from the existing logo. Decoration only: the navigation hover underline, check discs on the ink box, the bullet dots on plain feature lists. Never text, never a control fill.

### Neutral
- **Slate Ink** (`ink`): all headings and body text; also a surface for the footer and the informative-campaign box.
- **Soft Slate** (`ink-soft`): supporting copy, captions, hints. Passes AA on white and on tint.
- **White** (`white`): the page ground, cards placed on tint, form fields.
- **Pale Teal Tint** (`tint`): panels, full-width bands, the soft button, the form's side column.
- **Stronger Tint** (`tint-strong`): hover for tinted surfaces, map ground.
- **Hairline** (`line`): 1px dividers and card borders; doubles as the soft text colour on Slate Ink surfaces.
- **Field Stroke** (`field-border`): the resting border of form fields; a mid grey-blue that clears 3:1 against white so an empty field is visible as a field.
- **Error Red** (`error`): invalid field border and error messages only.

### Named Rules
**The Pressable Teal Rule.** Deep Clinic Teal means "you can act here". It fills buttons, colours links and numbers steps; it is not used for decoration. Decoration uses Logo Teal.

**The Photographs Bring The Colour Rule.** The interface stays white, tint and slate. Saturated colour arrives through real photographs of the studio's blue rooms, not through added hues.

## Typography

**Display Font:** Manrope (with system-ui, sans-serif)
**Body Font:** Manrope (with system-ui, sans-serif)

**Character:** One friendly geometric sans doing every job. Weight carries the hierarchy: 800 for headings and names, 700 for actions and labels, 600 for navigation, 400 to 500 for reading.

### Hierarchy
- **Display** (800, fluid 40px to 64px, 1.12, -0.02em): the page headline, once per page. Balanced wrapping.
- **Headline** (800, fluid 28px to 40px, 1.12, -0.02em): section headings.
- **Title** (800, 23px, 1.2, -0.015em): item titles inside a section: assurance panels, steps, treatment groups, people's names.
- **Lead** (400, fluid 18px to 21px, 1.5, Soft Slate): the single supporting line under the display heading; max 34em.
- **Body large** (400, 18px, 1.6): section introductions and list rows; max 26em to 40em.
- **Body** (400, 17px, 1.6): default reading text.
- **Label** (700, 15px): form labels, legends, small card footers. Button text is 700 at 16px (17px on large buttons).
- **Small** (400 to 600, 14px): hints, error messages, legal and side notes.

### Named Rules
**The Three Steps Rule.** Between body text and a section heading there is exactly one intermediate size, Title (23px). Item titles do not invent sizes of their own.

**The Sentence Case Rule.** Headings, buttons and labels are written in sentence case with normal tracking. No uppercase labels, no letter-spaced small caps.

## Layout

A centred column (max 1200px) with a fluid side gutter (20px to 48px). Sections are separated by one fluid interval (64px to 120px); full-width tinted bands use the same interval as inner padding and carry their own side gutter so text never touches the band's edge.

Sections alternate between a small set of arrangements: a two-column split (text beside photo, or intro beside list, with ratios around 0.8 : 1.2 and a 28px to 80px gap), a row of three equal panels (14px to 24px gap), and a heading row with a link aligned to its baseline on the right. In a split, the intro column may stay sticky while a long list scrolls beside it.

Responsive behaviour, as built:
- **Below 1040px:** the five navigation links collapse into a labelled "Menu" button opening a full-width panel under the header.
- **Below 860px:** every split and every three-panel row becomes a single column, and in the hero the photograph moves up directly under the buttons so faces sit in the first screen; the request form's side column compresses its three steps into one compact row.
- **Below 720px:** the header request button is replaced by a fixed bottom action bar (call, WhatsApp, request appointment; the request button is the widest). The bar slides in only after the hero's own buttons have scrolled out of view. Hero buttons go full width; the header drops from 76px to 64px.

The header is sticky on a near-opaque white with a light blur; a hairline appears under it only once the page has scrolled.

## Elevation & Depth

Mostly flat, with tonal layering doing the work: white on tint, tint on white, ink blocks for emphasis. One soft, wide, slate-tinted shadow exists and is used in two ways: at rest under photographs, and on hover under clickable cards.

### Shadow Vocabulary
- **Soft lift** (`box-shadow: 0 10px 30px -12px rgb(22 50 60 / .28)`): under framed photographs at rest; under clickable rows and person cards on hover.
- **Dialog** (`box-shadow: 0 30px 80px -20px rgb(22 50 60 / .5)`): the request form dialog, over a slate backdrop (`rgb(22 50 60 / .55)`, 3px blur).
- **Menu drop** (`box-shadow: 0 24px 30px -24px rgb(22 50 60 / .35)`): under the open mobile menu panel.
- **Focus halo** (`box-shadow: 0 0 0 3px rgb(31 111 135 / .28)`): focused form fields.

### Named Rules
**The Panels Stay Flat Rule.** Tinted panels and cards carry no shadow at rest. Shadow belongs to photographs, to hover on something clickable, and to layers that float above the page (dialog, open menu).

## Shapes

Soft and consistent, scaled to the size of the thing: controls 12px, list rows 14px, panels and cards 18px, photographs and large boxes 24px. Avatars, step numbers, the row arrow discs and the dialog close button are circles. Borders are thin: 1px hairlines for dividers and card outlines, 2px for button outlines and the rule above each step.

Photographs are always cropped to a fixed ratio (5:4 for the hero, 16:10 on phones; 4:5 for portrait-format feature photos; 1:1 circles for people) with rounded corners. Plain feature lists use a 10px Logo Teal dot as their bullet.

**The smile curve.** One motif echoes the logo: a single upward-curving smile arc. It appears once, in the action-coloured band, as a round-capped white stroke at 20% opacity (220px to 340px wide) sitting in the lower left of the band under the intro column. It is hidden at 860px and below, where the band is a single column. Both logo routes under consideration contain a smile, so the motif is safe whichever is chosen; it is not repeated as bullets, dividers or pattern.

## Components

Rounded, plain and generously sized; every interactive element has a visible hover and a 3px Deep Clinic Teal focus outline (white on teal or ink surfaces).

### Buttons
- **Shape:** softly rounded (12px), 2px transparent border so outline and filled variants align; text 700; optional leading line icon with a 0.55em gap. Large size (1em 1.5em padding, 17px text) for the hero and form submit.
- **Primary:** Deep Clinic Teal fill, white text (0.85em 1.35em padding). On Slate Ink surfaces the primary inverts to white fill with ink text.
- **Soft:** Pale Teal Tint fill, ink text. The secondary action next to a primary (WhatsApp beside the request button).
- **Outline:** 2px Deep Clinic Teal border and text on transparent; fills teal with white text on hover. Tertiary actions such as directions.
- **Hover / Focus:** colour shifts over 0.2s on `cubic-bezier(.16, 1, .3, 1)`; a 1px downward press on active.
- **Text link with arrow:** 700 teal text, no underline, trailing arrow icon that slides 4px right on hover. The "see everything" link closing a section.

### Cards / Containers
- **Tinted panel:** Pale Teal Tint, 18px corners, 22px to 30px padding, no border, no shadow. Title plus one or two lines.
- **White card on tint:** white, 18px corners, 28px padding (reviews).
- **Person card:** white with a 1px Hairline border, 18px corners, 20px padding; circular photo (96px to 148px) beside name, role and an underlined teal profile link. The whole card is the link; border turns teal and the soft lift appears on hover.
- **Ink box:** Slate Ink, 24px corners, 28px to 56px padding, white text with Hairline-coloured supporting text; check discs in Logo Teal. Used for the informative campaign, which appears only when one is active.

### Need rows (signature)
White rows (14px corners, 18px 22px padding) stacked with a 10px gap on the action-coloured band. Each row is a whole-row link: a bold 18px statement in the patient's own words, a 15px Soft Slate line naming where it leads, and a 36px tinted disc with a teal arrow on the right that nudges 3px on hover while the row gains a white border and the soft lift.

### Numbered steps
A sequence of three: a 40px Deep Clinic Teal disc with a white 800 numeral, above a Title and one paragraph, each under a 2px Hairline rule. The same numbered discs (34px, 26px on phones) repeat in the request form's side column. Numbers are used only for real sequences.

### Treatment rows
One full-width list of whole-row links separated by 1px Hairlines: the group name in plain words at Title size on the left (column up to 22rem), the technical names in Soft Slate on the right, aligned on the baseline. At 860px and below the terms stack under the name. On hover the row tints, indents from 8px to 16px, and the name turns teal.

### Fact list
Label and value pairs in two columns (label 9.5rem, 700; value Soft Slate) separated by 1px Hairlines; stacks on phones. Used for hours, phone, directions.

### Inputs / Fields
- **Style:** white fill, 1.5px Field Stroke border, 12px corners, 13px 14px padding, 16px text at 500. Label above in 700 at 15px; optional hint below in 14px Soft Slate.
- **Hover / Focus:** stroke turns Deep Clinic Teal; focus adds the 3px focus halo in place of the outline.
- **Error:** stroke turns Error Red, with a 14px 600 red message below that names the problem and the fix.
- **Checks and radios:** native controls (18px to 20px) tinted with Deep Clinic Teal via `accent-color`; consent text in 15px Soft Slate.

### Navigation
- **Header:** sticky, 76px (64px on phones); logo lockup left, five 600-weight ink links, primary request button right. Link hover is a 2px Logo Teal underline, not a colour change.
- **Menu (below 1040px):** a 48px bordered "Menu" button with icon and word; the panel lists links at 18px with 16px vertical padding and Hairline separators. Closes on link tap or Escape.
- **Mobile action bar (below 720px):** fixed to the bottom, white with a top Hairline, three 48px rounded actions; honours the safe-area inset.
- **Footer:** Slate Ink, 15px text, three columns (identity and address, page links in two columns, legal data), white links.

### Request dialog (signature)
The appointment request opens in place from anywhere, as a modal dialog (max 960px, 24px corners). Left, on Pale Teal Tint: the heading and the three numbered steps "Scrivici, Ti richiamiamo, Ci vediamo in studio". Right: the short form (name, phone, reason, preferred times, existing patient, optional notes, consent, large primary submit) with a 44px round close button. On success the fields are replaced by a confirmation with a soft close button. A row that states a reason (for example pain) pre-selects it in the form.

### Icons
Inline line icons drawn on a 24px grid: 1.75px stroke, round caps and joins, no fill, sized 1.25em and coloured by the surrounding text.

### Logo (open decision)
Not settled; the studio chooses between two routes shown in the mockup, and neither is part of the system yet:
- **"Attuale rifinito":** the existing mark redrawn: two smiling teeth in a white circle with a Logo Teal ring, beside "Studio Dentistico Frairia" set in Manrope 800.
- **"Nuova proposta":** a single white tooth with a smile on a Deep Clinic Teal rounded square, beside "Frairia" in large Manrope 800 over a small "Studio dentistico · Torino" line.

Both sit in the same slots (46px mark in the header, 40px on phones, about 100px in the footer), so the layout does not depend on the choice.

### Motion
One entrance, on the hero only: the copy rises 14px and fades in with a short stagger (0.8s) while the photo is unveiled top to bottom (1.1s), all on `cubic-bezier(.16, 1, .3, 1)`. Everything below the hero is still; state changes (hover, focus, the dialog and mobile bar appearing) take 0.2s to 0.35s. With reduced motion requested, entrances are removed and transitions are effectively instant.

## Do's and Don'ts

### Do:
- **Do** keep Deep Clinic Teal for things that can be pressed, and use Logo Teal for decoration.
- **Do** give every screen a route to the appointment request: the header button on desktop, the bottom action bar on phones.
- **Do** use Title (23px, 800) for every item title inside a section, and nothing in between it and the section heading.
- **Do** frame photographs with 24px corners, a fixed crop ratio and the soft lift shadow; use real photographs of the studio and its people.
- **Do** make the whole row or card the link when it leads somewhere, with a visible hover (border, lift or tint).
- **Do** keep tap targets at 44px or more and body text at 17px.
- **Do** write headings, buttons and labels in sentence case, in plain Italian.
- **Do** honour reduced motion and keep entrances to the hero.

### Don't:
- **Don't** use Logo Teal for text or as a control fill; it does not have the contrast.
- **Don't** put shadows on resting panels or cards; shadow is for photographs, hover and floating layers.
- **Don't** add hues outside the teal and slate family; Error Red is for form errors only.
- **Don't** use stock smile photography, offer or discount banners, or bare lists of technical terms. That is the dental-chain look this system exists to avoid.
- **Don't** show prices, discounts or promotional claims in any component; campaigns are informative.
- **Don't** number things that are not a sequence.
- **Don't** carry the mockup's draft devices into the site: the dark draft banner, the logo switch, the yellow "Bozza" notes and the dashed placeholder boxes exist only to mark unconfirmed content.
- **Don't** treat either logo route as decided until the studio chooses.
