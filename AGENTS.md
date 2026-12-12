# Studio Dentistico Frairia — website

Instructions for any coding agent or person working in this repository. Tool-specific files (`CLAUDE.md`) only point here.

Website for a family dental practice in Torino (Via Frejus 100). Italian only at launch, all texts translatable. First step of a wider digital transformation.

## How this project runs

- Work proceeds in phases, each ending with a validation stop. Do not start a phase before the previous one is approved.
- Approved outputs live in `docs/`. Start every session by reading `docs/` and this file.
- Fabio validates every stop. Alice Frairia (dentist, non-technical) validates the brief, UI directions and staging through a shareable page in Italian.
- Keep each phase self-contained: everything a new session or a different agent needs must be in the repo (`docs/`, this file), never only in a chat.
- Design work follows `PRODUCT.md` (product record) and `DESIGN.md` (design system as built). Implementation: written plan first, tests where logic exists, code review per milestone.
- `inbox/` collects unstructured material from Fabio (logo, photos); process it on demand. `.impeccable/` holds the homepage surface brief and a machine-readable copy of the design tokens (written by the Impeccable design tool; readable by anyone, required by no one).
- Mockups are static HTML in `mockups/` and are published by GitHub Pages on every push to `main` (`.github/workflows/pages.yml`): https://fabio-ff.github.io/studiodentisticofrairia/ . `mockups/index.html` lists the versions to review. Review notes from Fabio and Alice go in `docs/04-review-notes.md`.
- The repository is public: no secrets, no patient data, no private contact details in any file.
- Commit or push only when Fabio asks. Remote: `origin` on GitHub.

## Phase status

| # | Phase | Output | Status |
|---|-------|--------|--------|
| 1 | Brief | `docs/01-brief.md` | Approved by Fabio; Alice's answers pending |
| 2 | Benchmark | `docs/02-benchmark.md` | Validated by Fabio |
| 3 | Information architecture | `docs/03-ia.md` | Validated by Fabio |
| 4 | UI directions | `mockups/home/` + `DESIGN.md` | In progress: Fabio chose the category-standard direction (2026-12-03); homepage mockup built, awaiting Fabio's and Alice's validation |
| 5 | Tech and architecture | `docs/05-architecture.md` | Not started |
| 6 | Build (M1 foundation, M2 content model, M3 pages, M4 conversion, M5 integrations, M6 hardening) | site | Not started |
| 7 | Staging | deployed staging | Not started |

## Standing constraints

- Healthcare communication in Italy must be informative, not promotional (L. 145/2018 art. 1 c. 525). Campaigns are informative, never discounts.
- Forms collect minimal data, no clinical detail, explicit consent, EU hosting.
- Positioning: the family is not the main brand or homepage driver (patients may read "family studio" as expensive). Lead with competence, clarity, ease of access; family history only in profile and studio pages.
- No prices or tariffs on the site.
- Editors are non-technical: the admin must be simple and in Italian.
- User-facing copy is Italian; code, docs and commits are English.
