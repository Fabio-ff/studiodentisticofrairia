# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js frontend with Payload CMS (Fabio's stated preference; versions, database and hosting are confirmed in phase 5, `docs/05-architecture.md`). Phase 4 mockups are static HTML/CSS and are throwaway.

## Users

- **Primary:** people living or working around Via Frejus (Torino, 10139) who need a dentist and are deciding whom to contact, mostly on a phone. Three groups, with no priority set yet (Alice decides): families with children, adults seeking aesthetic work, adults needing implants or prosthetics. Many compare the studio with dental chains and with a direct competitor on the same street.
- **Secondary:** existing patients looking for hours, phone, WhatsApp and directions.
- **Editors:** Alice Frairia and studio staff, non-technical, updating content in an Italian admin.

## Product Purpose

The studio's first real digital home. It must turn visitors into contacts: an appointment request (short form, studio calls back), a WhatsApp message or a phone call. It also starts the studio's data collection (tracked requests, newsletter sign-ups) as the first step of a wider digital transformation. Success is more new-patient requests and measurable conversion events.

## Positioning

An independent studio that delivers what chains promise, more personally: clear paths by need, a first visit with no surprises, an estimate explained before any treatment, modern imaging technology, easy contact, real reviews. The family is NOT the main brand or the homepage driver (patients may read "family studio" as expensive); family history is supporting material on profile and studio pages only. "Neighbourhood dentist" alone does not differentiate: a competitor at Via Fréjus 17 already claims it.

## Operating Context

- Appointments are confirmed by phone; the agenda and patient records are on paper. No online booking.
- Two dentists practise and share patients: Fabrizio Frairia and his daughter Alice Frairia. Other staff exist (four people appear in the team photo); names and roles are not confirmed.
- The studio has digital panoramic imaging (a MyRay unit is visible in a photo).
- Current presence: Instagram and a Google Maps listing.
- Structure, navigation and page outlines are fixed in `docs/03-ia.md`.

## Capabilities and Constraints

- Italian only at launch; every text and label translatable.
- Healthcare communication must be informative, never promotional (L. 145/2018 art. 1 c. 525): no discounts, no "visita gratuita", no before/after galleries, no scale claims. "Promotions" are informative campaigns.
- No prices or tariffs anywhere.
- Forms collect minimal data, no clinical detail, explicit consent; EU hosting.
- Legal footer: direttore sanitario, albo numbers, P.IVA, autorizzazione sanitaria.
- Insurance conventions block exists but stays hidden until confirmed.
- Undecided or unknown (do not invent): phone numbers, email, opening hours, Google rating and review count, treatment list, staff names and roles, callback time, first-visit duration, domain.

## Brand Commitments

- Name: Studio Dentistico Frairia, Via Frejus 100, 10139 Torino.
- Existing logo: two smiling cartoon teeth in a white circle on a teal-blue ground, rounded hand-drawn wordmark (`inbox/`). Not binding: phase 4 shows both a refined version and a new identity, and the studio chooses.
- Visual direction (Fabio, 2026-12-03): the category standard, played straight: white, calm teal, team photography, familiar layout. Quality bar: Small Door Vet, Paste Dental, Team Løvetand. A more unusual direction was offered and not taken.
- Voice: plain Italian, warm and direct, no jargon without explanation, no hard sell.
- Anti-goals: looking like a dental chain or a discount clinic; a site staff cannot update; anything that reads as promotional healthcare advertising.

## Evidence on Hand

- Logo screenshot, a team photo (four people in a treatment room with bright blue walls) and a photo of the panoramic imaging unit, all in `inbox/` as phone screenshots, low resolution.
- No reviews, ratings, testimonials, treatment list, bios or professional photography yet. None of these may be fabricated; mockups label placeholder content as such.
- Copy is drafted by the agent as proposals; Alice corrects clinical and factual parts.

## Product Principles

1. Every page offers the next step: request, WhatsApp or call, never more than one tap away.
2. Say what will happen before it happens (first visit, estimate, callback).
3. Show competence through clarity and specifics, not through claims.
4. Inform, never promote.
5. Anything the studio must maintain has to be simple enough for non-technical staff.

## Accessibility & Inclusion

WCAG 2.1 AA as the working target (confirmed formally in phase 5). Audience includes older patients and anxious patients: large tap targets, readable type, plain language.
