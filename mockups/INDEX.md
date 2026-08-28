# Mockup index — five collections (v1–v5), round 2

Round 2 of the [MOCKUP_ACTION_PLAN.md](../MOCKUP_ACTION_PLAN.md) (v2.0, divergence mandate):
five genuinely different UX/UI approaches, each carrying the full product contract (all 36
screen artifacts + component sheet, PRD copy verbatim, BB palette/type system, accessibility
gate). Round 1's near-identical collections live in git history (commit 3a18abb) for reference.
Wordmark throughout: **Varenne** *(interim — final naming per BB §13.4 still open; no brand
narrative is built on it)*.

| Collection | Approach | What makes it different | Scorecard | Verdict |
|---|---|---|---:|---|
| [v1-ledger](v1-ledger/) | **The Ledger** — fine newspaper / annual report | No cards anywhere; hairline rules, baseline columns, dense tabular rows, serif mastheads, display numerals; flows render inline as document sections, not sheets | 4.75 | **PASS** |
| [v2-atelier](v2-atelier/) | **The Atelier** — premium wellness object (Aman × Calm) | Single-focus screens: one hero object per view, largest radii + softest surfaces, generous air, big touch targets, progressive disclosure | 4.75 | **PASS** |
| [v3-poster](v3-poster/) | **The Poster** — gallery campaign (Jacquemus × museum) | Every screen is a small exhibition: one dominant typographic/tonal moment (up to 120-pt display), bold scale contrast, Oxblood structural accents, daring crops | 4.50 | **PASS** |
| [v4-correspondence](v4-correspondence/) | **The Correspondence** — grand-hotel stationery | Every update is a dated note from the concierge: letterhead, serif salutations, generous reading measure, postmark iconography. Not chat — no bubbles/transcript | 4.75 | **PASS** |
| [v5-instrument](v5-instrument/) | **The Instrument** — Swiss modernist panel (Braun × Rams) | Compact dense grid, small-caps legends, hairline data tables, LED-chip status system, tightest spacing, everything one tap deep | 4.50 | **PASS** |

## Divergence check (round-2 litmus test)

Pairwise fingerprints across the five (measured on Home): display scale ranges from 27 px
(v2) to 120 px (v3); card usage from zero (v1, v5 — rules instead) to hero-card composition
(v2); nav from masthead-plus-rules (v1) to compact tab instrument (v5); surface from
Porcelain rules (v1) to softest-radius objects (v2) to Parchment letterhead (v4). No two
Home screens read as siblings. All five share only what the fixed core requires: the BB
§7.5 palette as source colors, the Instrument typefaces, PRD content order, verbatim copy,
the nine-block authorization anatomy, and the accessibility gate.

## Review history

One review per collection in [reviews/](reviews/), each ending in an independent
verification section (fix rounds 1–3 as needed). All five collections closed their
BLOCKER/MAJOR findings; residual MINORs are listed inside each report. Notable round-2
events: the Poster collection required three rounds on canvas fit (its 120-pt heroes
fought the 852-pt physics); everything else cleared in one round.

## Choosing between them (presented, not decided)

No default recommendation in round 2 — the five approaches are the decision. Things worth
weighing side by side: v1 vs v5 (two non-card answers: editorial document vs precision
tool), v2 vs v4 (two low-density answers: object-focus vs human correspondence), and v3
(the only campaign-energy answer). Open each collection's `index.html`.
