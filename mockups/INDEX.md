# Mockup index — five collections (v1–v5)

Produced by the subagent plan in [MOCKUP_ACTION_PLAN.md](../MOCKUP_ACTION_PLAN.md):
five independent variations, each containing all 36 screen artifacts + component sheet,
from the [shared brief](BRIEF.md). Wordmark throughout: **Varenne** *(interim — final
naming per BB §13.4 is still open; no brand narrative is built on it)*.

Open each collection's `index.html`; every artifact links from there. Design decisions,
motion/haptic intent, and photography direction are documented per collection in `NOTES.md`;
completeness is tracked in `MANIFEST.md`; review history in `reviews/`.

| Collection | Direction (BB §13.5) | Scorecard avg | Verdict |
|---|---|---:|---|
| [v1-modern-house](v1-modern-house/) | Route A — serif-led identity, Porcelain/Ink forward, editorial still-life, maximum restraint | 4.60 | **PASS** |
| [v2-quiet-host](v2-quiet-host/) | Route B — sans-led, Deep Grove + warm neutrals, intimate residential imagery, softest surfaces | 4.88 | **PASS** |
| [v3-cultural-concierge](v3-cultural-concierge/) | Route C — bolder sans contrast, Oxblood editorial moments, surprising composition, campaign energy | 4.25 | Known findings open |
| [v4-the-document](v4-the-document/) | Route A×B synthesis — serif titles + sans body, quietest transactional surfaces, document-like authority | 4.63 | Known findings open |
| [v5-considered-object](v5-considered-object/) | Route B×C synthesis — one confident typographic gesture per surface, warmer photography, larger radius end | 4.63 | **PASS** |

## Recommendation (presented, not final — plan §9)

The plan's default recommendation is **v4-the-document** (the brand book's A×B synthesis).
The review evidence qualifies it: v4 carries **one open MAJOR** (`s12-activity.html` filter
row missing the Subscriptions and Bills chips, clipping at rest — a one-file fix), while
**v2-quiet-host** passed fully with the highest scorecard (4.88). Read v4 and v2 side by
side before committing to a direction; v4's open finding is small and localized, so it does
not disqualify the direction — it disqualifies shipping that file as-is.

## Known findings open (after the plan's maximum of two fix rounds)

**v3-cultural-concierge** — full detail in [its review](reviews/v3-cultural-concierge-review.md),
Verification round 2:
- B1: C-05 nine-block identity broken on three reuse periphery surfaces (x5, components P7/P8, P19)
- M1: `s14-wallet.html` lacks the compact concierge entry in the nav bar (PRD §6.1)
- M2: disclosed, un-remediated at-rest clipping on several money surfaces (see NOTES §8.8)
- M3: C-17 "proposed" state renders two anatomies (s15 vs components P19)

**v4-the-document** — full detail in [its review](reviews/v4-the-document-review.md),
Verification round 2:
- MAJOR: `s12-activity.html:82–88` — Subscriptions and Bills filter chips absent;
  `.filters` uses `overflow:hidden` so the required set cannot render at rest (PRD §7.9)
- Two MINORs (MANIFEST S-12 row overclaims; noted in review)

All other BLOCKER/MAJOR findings across all five collections were verified fixed by
independent re-review. Residual MINORs are listed inside each review report.

## Scorecard note

Averages are the reviewers' BB §12.3 scores from the final verification round per collection
(v1 4.60, v2 4.88, v3 4.25, v4 4.625, v5 4.63) — all at or above the ≥4 bar; the FAIL
verdicts for v3/v4 reflect the open conformance findings above, not scorecard shortfalls.
