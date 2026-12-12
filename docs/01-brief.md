# 01 — Brief

Status: approved by Fabio on 2026-12-03. Alice's answers to the open questions are pending.

## The studio

Studio Dentistico Frairia, Via Frejus 100, 10139 Torino. A family dental practice and a reference point in the neighbourhood. Fabrizio Frairia built it; his daughter Alice now works alongside him. The handover is gradual: both practise and share patients. Roberto Frairia no longer works there.

Digital presence today: Instagram, a Google Maps listing, and a few stale directory entries. Agenda and patient records are on paper; digital tools are used only for imaging.

## Why a website, why now

- Give the studio a proper digital home that keeps its familiar, neighbourhood character.
- Acquire new patients and raise conversions (contacts and appointment requests).
- Start collecting data, as the first step of a wider digital transformation (CRM and practice management come later).

## Decisions

- **Language:** Italian only at launch; every text and label translatable.
- **Appointment path:** short request form, one-tap WhatsApp and call. The studio confirms by phone. Requests are stored in the CMS. Doctolib is not used and is not linked.
- **Editors:** Alice and studio staff, non-technical. Simple Italian admin with guard rails.
- **Content:** The agent drafts all Italian copy as proposals; Alice corrects clinical and factual parts. Photos, Instagram material, treatment list and bios to be supplied; the design must not depend on photos arriving early.
- **Positioning (Fabio, 2026-12-03):** the family is NOT the main brand or the homepage driver. Many patients now lean towards dental companies because of their aggressive marketing, and may assume a family studio is more expensive. The homepage leads with competence, clarity and ease of access; the family history lives inside the profile and studio pages as supporting material.
- **Team shown:** individual profile pages for Fabrizio and Alice (plus any staff Alice confirms), with some family history there.
- **Prices:** no prices or tariffs anywhere on the site.
- **Logo:** UI proposals show both routes, the current logo refined and a new identity that keeps the warmth.
- **First release beyond core pages:** Google reviews, newsletter sign-up, informative campaign pages with tracked requests. An articles section comes later.
- **Insurance conventions:** editable block, hidden until the studio confirms the list.
- **Stack preference:** Next.js and Payload CMS (confirmed in phase 5).
- **Validation:** Fabio at every stop; Alice at brief, UI directions and staging.

## Assumptions

- All three patient groups are addressed (families with children, adults seeking aesthetics, implants and prosthetics), with families setting the lead tone until Alice sets a priority.
- "Promotions" are informative campaigns, not discounts: Italian law (L. 145/2018, art. 1 c. 525) limits healthcare advertising to informative content. Alice confirms the limits with OMCeO/CAO Torino.
- The site shows the direttore sanitario and albo registration, with privacy and cookie pages.
- Forms collect the minimum, with no clinical detail, with explicit consent; data is hosted in the EU.
- Privacy-friendly analytics with a conversion event on every contact action.

## Anti-goals

- Looking like a dental chain or a discount clinic.
- A site that staff cannot update on their own.
- Anything that reads as promotional healthcare advertising.

## Open questions for Alice

1. Priority among the three patient groups.
2. Other team members (hygienist, assistants, reception) and how each should be presented.
3. Correct phone (011 386910 in directories; 011 389257 on an insurance listing), email, opening hours.
4. Current list of insurance conventions.
5. Treatment list; Instagram handle; access to the Google Business Profile.
6. Domain: `studiodentisticofrairia.it` appears unregistered. Who registers it, and is a studio email on that domain wanted?

## Housekeeping for the studio (outside the build)

Correct or remove the unused Doctolib profile and old directory listings (wrong hours, Roberto at the same address) so they do not contradict the new site.

## Recon notes

- Reference site studiodentisticodomini.it: two real pages, a menu mixing anchors and pages, a duplicated section, placeholder texts, no address or map, no legal footer, no call to action beyond a form. Worth borrowing: the family-history story, team cards with credentials, a clear list of treatment categories.
- Instagram and Google Maps could not be read automatically; rating and reviews are unknown.
