# Design review — v1-ledger (The Ledger)

- Reviewer: strict design review per plan §7 rubric (R1–R10)
- Collection: `mockups/v1-ledger/` — 40 files: 36 design artifacts + `index.html` + `components.html` (the C artifact) + `NOTES.md` + `MANIFEST.md` + `tokens.css`
- Basis, in authority order: PRD §5–§8, §11–§12 · plan §3.1 fixed core (§3.2 freed dimensions are **not** findings — layout, density, radius, spacing, card usage, sheet-vs-page, navigation presentation, color dominance were judged as approach, never as violations) · BB §6 voice, §10 Amex, §12 guardrails · `mockups/ai-slop-checklist.md`
- Method: full reads of tokens.css, NOTES.md, MANIFEST.md, and key screens (s01a, s03, s08, s11, s12, s14, s16, s17b, s17c, components.html); targeted grep audits across all 40 files for hex literals, prohibited effects, BRIEF §6 verbatim strings, `[pending partner/legal]`, status labels, C-05 block anatomy, and target sizes.

## Findings

### BLOCKER-1 · R3 — C-05 nine-block anatomy drifts at reuse; NOTES claim is false

PRD §7.5 fixes the anatomy (nine numbered blocks) and states "identical structure across all four domains"; plan §3.1.2 makes this a fixed-core invariant ("structurally identical at every reuse within a collection"). The canonical instance is correct, but reuses deviate:

- `s08-authorize.html` — correct: title · outcome · total · payment · allowed · will-ask · duration · protection · actions, allowed/will-ask separated by a heavier rule.
- `s17b-travel.html` (§ "The signature") — block 5 "Allowed without asking" **absent**; a foreign "Itinerary" block inserted between total and payment.
- `s17c-subscriptions.html` — block 4 (Payment) and block 5 (Allowed) absent; blocks 5/6 relabeled "Will happen" / "Will not happen".
- `s17d-bills.html` (live "Second signature") — block 5 absent. (The "First signature" is a completed-record miniature, which PRD §7.9.3 legitimately renders read-only.)
- `x3-cap-breach.html` (fresh $150 mandate) — Payment absent; foreign "Raised from" block inserted.

`NOTES.md` ("Fixed-core conformance notes") claims the anatomy is "byte-identical in structure at every reuse: s08 … s17b … s17c … s17d … x3" — demonstrably false against the files; `components.html` C-05 header repeats the same claim ("Identical structure in every domain"). Two of the three sub-findings also drop block 4 (Payment) entirely.

Likely cause is the copy-verbatim tension (BB §11.5/§11.6 give no allowed-list for travel/subscriptions) — but NOTES flags only the §11.6 *button* conflict, not the anatomy substitutions, so the deviation reads as drift, not a declared reconciliation.

Smallest correct fix: restore the standard block set and labels at every reuse — fold itinerary facts into the block-2 outcome line (already partly there), add a one-line discretion entry for travel (e.g. "Equivalent seats within the same cabin"), keep Payment on subscriptions ("No charge — cancellation only") and x3, move "Raised from $120" to a small note under the total; then correct the NOTES/components claim. (Completed mandates rendered as record miniatures — s13, s17d first signature, s01c — are fine as-is.)

### MAJOR-1 · R2/R5 — Travel completion beats missing (scenario B, BB §11.5)

BRIEF §6 maps the travel scenario copy verbatim, including completion: "**Booked.** / Your itinerary, seats, fare terms, and receipt are in Activity. I will watch for schedule changes." None of this appears anywhere in the collection (`grep 'fare terms'`, `'I will watch for schedule changes'` → no hits). `s17b-travel.html` renders the trip post-booking as kv rows ("Paid $4,418 of $4,800 max", "schedule watched") — the fact without the ritual. The seed beat "final $4,418 ('$382 under your maximum')" (BRIEF §5) is also absent (rendered instead as "of $4,800 max"). "Booked." exists only as a chip/timeline label in components.html.

Smallest fix: add a completed "Booked." document section to s17b (outcome word in Moss + the two verbatim sentences + the $382-under-maximum line), matching the groceries pattern already used in s11.

### MAJOR-2 · R5 — s10 rewrites the verbatim exception delta

BB §11.4 exception options are "Cod, same price" / "Chicken, save $14" (BRIEF §6 verbatim map; PRD §7.7 requires each row's impact delta). `s10-exception.html` renders Chicken correctly ("Save $14") but replaces Cod's delta with "Same recipe, Thursday's fish night" — "same price" is gone. The collection itself renders the correct copy in `components.html` C-07 ("Cod, same price, or chicken, save $14") and `s19c-la-exception.html`, so s10 deviates from BB and from its own component.

Smallest fix: restore "Same price" as Cod's delta subline (the extra flavor line may stay beneath it).

### MINOR-1 · R4 — Non-palette hex in s02 (Amex blue)

`s02-amex-connect.html:40` uses `#006FCF` for the AMERICAN EXPRESS wordmark inside the Amex OAuth mock. Plan §3.1.6 says BB §7.5 hexes are the only source colors; the slop checklist permits Amex blue "only inside approved partner presentation (BB §10.5)" — S-02 is that context, so this is a justified carve-out, but it is neither tokenized nor documented in NOTES, so it reads as an audit failure. Fix: name it (e.g. `--partner-amex` in tokens.css, used only in the S-02 mock) and note the carve-out in NOTES. (All other hex literals in the collection — `#FFFFFF`, `#F7F5F0` in s19b/c/d — are BB source hexes.)

### MINOR-2 · R7 — Filter chips render below the 44-pt target

`s12-activity.html` filter row chips (`chip` ≈ 26 px tall) are the interactive categorization mechanism per PRD §7.9 but render under 44 pt. Same chip sizing appears in interactive-looking rows in components.html C-11. All C-05/C-07 actions, `.btn`, `.opt`, `.act`, `.steps`, nav and icon buttons are ≥ 44 pt, so this is the only gap. Fix: give the s12 filter chips a 44-pt hit row (padding/min-height on the row, chip visual unchanged).

### MINOR-3 · R7 — VoiceOver outcome labels missing on s10 and components.html C-05/C-07

Every flow-screen Delegate button carries a spoken-outcome `aria-label` (s08, s17b, s17c, s17d, x3, x5, x6 — verified). Missing: `s10-exception.html` option rows (should read e.g. "Choose cod: same price, stays within your $120 limit") and all C-05/C-07 action buttons in `components.html`. Fix: add outcome-style aria-labels to those buttons.

## Considered and cleared (not findings)

- **Freed-dimension choices** (no cards, radius 0, masthead nav instead of tab bar, C-05 as page-instrument instead of sheet, high density, Ink/Porcelain dominance) — approach commitment, per plan §3.2; PRD "card" surfaces are content-complete in ruled form (declared as NOTES conflict #3).
- **Roman-numeral section labels** ("I · Payment", "II · The fresh signature") — document structure native to the ledger approach, not the banned "01 / Discover" marketing kicker.
- **Letterspaced 11 px uppercase labels** — structural/navigational only; all member-facing body copy is sentence case (BB §6.7).
- **x1/x2 copy split** — PRD §11.1 one-liners ("Authorization expired — nothing was purchased.") render as headline + serif line with the em dash removed; all words preserved verbatim, punctuation adapted. Acceptable; also friendlier to the em-dash cadence rule.
- **Em-dash density** (3 each in s09/s18) — instances sit inside PRD-verbatim strings ("You can leave — I'll notify you…"), not generated cadence.
- **Amex blue coverage** — equal-confidence lockup on s01d uses Ink; Amex brand blue appears only on Amex's own mock surface (see MINOR-1).
- **s07 summary block** — BB §11.4 summary decomposed into label|value rows ("Prep · Standard / Delivery · Wednesday before 6:30 PM / Budget · Around $120"); words verbatim, presentation free.
- **No `<img>` anywhere** — all photography placeholders are tonal plates with BB §8.9 art-direction captions; no network or broken images; no `<script>`, gradients, blur, sparkles, confetti, or shadows off the one true modal (S-02).
- **Contrast pairs** — Graphite/Porcelain ≈ 7.7:1, white/Deep Grove ≈ 8.7:1, Stone-on-Grove caption ≈ 7.2:1; amber text always ink-mixed (`--warning-ink`); Stone never used for functional text on light surfaces. Status is always label + color (bordered chip with text label + tick); all ten lifecycle labels/colors per PRD §5 in components C-09/C-15.
- **BB §9.9 $1,184 discrepancy** — rendered verbatim per the copy-verbatim map and flagged in NOTES (conflict #1), the prescribed behavior.

## Rubric verdicts

| Row | Verdict | Note |
|---|---|---|
| R1 Completeness | PASS | 36 artifacts at canonical names; MANIFEST matches the directory exactly; index links all in order |
| R2 Content conformance | MAJOR | All screens carry PRD elements/states/orderings (Home 1–5 exact; s13 order 1–6; s14 sections 1–6; s16 ladder 1–5; s19a four types verbatim; x1–x6 correct) except travel completion beats (MAJOR-1) |
| R3 C-05 structural identity | BLOCKER | Anatomy drift at s17b/s17c/s17d/x3; false claim in NOTES (BLOCKER-1) |
| R4 Fixed-core audit | MINOR | Palette, type system, tabular figures, serif-free transactional data, no gradients/gold/black/glass, shadow only on the S-02 modal, single 1.5 px line-icon family — all clean; one non-palette hex (MINOR-1) |
| R5 Voice & copy | MAJOR | Onboarding, ritual, summary, mandate, notifications, connection cards, handoff line verbatim; two deviations (MAJOR-1, MAJOR-2) |
| R6 Prohibitions | PASS | No chat-transcript surface (compose is ritual + quoted request + interpretation), no progress theater, no celebration, no sparkles, no password entry, `[pending partner/legal]` markers on all protection lines |
| R7 Accessibility | MINOR | Contrast and 44-pt C-05/C-07 actions good, no clipped copy, Dynamic Type feasible; chip targets and two aria-label gaps (MINOR-2, MINOR-3) |
| R8 Anti-slop | PASS | Checklist walked item by item: no icon tiles, no hero metrics, no identical card grids, no glass, no pulsing/spinner theater, no buzzwords, no lorem; measure ≤ ~80ch; left-aligned text |
| R9 Brand judgment | PASS | §12.2 filter: no dominant "no"; §12.3 average 4.75 ≥ 4; failure modes checked — the ledger has a strong point of view (no beige-minimalism drift), structured delegation (not ChatGPT-with-checkout), Amex present but secondary everywhere outside its own mock |
| R10 Approach commitment | PASS | See paragraph below |

## Verdict

**FAIL** — 1 BLOCKER, 2 MAJOR, 3 MINOR. All findings are localized copy/anatomy repairs; no screen is missing or wrong, and the design system itself is exemplary. One editing pass on the four drifted C-05 reuses plus the two copy fixes should clear everything to PASS.

## BB §12.3 scorecard

| Dimension | Score | Rationale |
|---|---:|---|
| Service | 5 | Full chain owned: request → interpretation → mandate → proof → follow-through, with prepared next steps on every failure state |
| Restraint | 5 | No celebration, no narration, no decoration; hierarchy carried entirely by rules, columns, and type |
| Trust | 5 | Caps always labeled "maximum", provenance on every signature, recourse visible on completed records, privacy memory deletable line by line |
| Warmth | 4 | The service voice (serif lines, pull-quotes, "You can leave") is considerate; the document register is deliberately cool — right for the approach, a half-step from BB's ideal warmth |
| Premium quality | 5 | Exceptional typographic discipline: dot leaders, label|hairline|value columns, tabular figures everywhere, double rules, folio lines |
| Distinctiveness | 5 | Unmistakably a broadsheet ledger; could not be mistaken for any generic rendering or sibling collection |
| Accountability | 5 | Who did what, when, under what authority — on every surface, in writing |
| Usefulness | 4 | Work removed is visible and legible; the density asks more of the reader than a calmer surface would (a fair price for the approach, but a real one) |

**Average: 4.75** (target ≥ 4 — met).

## Approach commitment (plan §3.3 / R10)

The Ledger commits completely and consistently. Every freed dimension is exercised in one direction, on every screen: zero cards and zero radius (the only bordered exceptions are the true modal Amex sheet, the merchant-hop mock, notification plates, and the White instruments — all declared in NOTES and all documents, not cards); a running broadsheet masthead with an Economist-style double rule and an underlined letterspaced nav row instead of a tab bar; authorization as a page-instrument on White with a framed total and heavier ink rule separating allowed from will-ask; flows as inline roman-numeral document sections with prior stages stamped as completed records (which is also how one-primary-action is enforced); dot-leader money rows, zebra tints, column heads on Activity/subscriptions/bills; serif confined to the voice layer (mastheads, outcome words, pull-quotes, captions) and never on dense transactional data; Ink-on-Porcelain dominance with White reserved for transactional mode and color accents reduced to rules, labels, and ticks. A generic rendering of this PRD would be rounded cards on Porcelain with a bottom tab bar and modal sheets — this collection rejects all four defaults everywhere, and its Home could not be mistaken for any sibling collection's. This is what round 2 asked for.

## Final summary

- Verdict: **FAIL** (1 BLOCKER, 2 MAJOR — all repairable in one pass)
- Scorecard average: **4.75 / 5**
- Findings: **1 BLOCKER · 2 MAJOR · 3 MINOR**

## Verification (fix round 1)

Independent verification of every finding against the post-fix collection. Method: per-finding reads/greps of only the named files, plus a full-collection hex audit for MINOR-1 and a nine-block marker count for every C-05 reuse.

- BLOCKER-1: FIXED — All four drifted reuses now carry the canonical nine blocks (title · outcome · total · payment · allowed · will-ask · duration · protection · actions) with the heavier `auth-sep` rule; marker count = 9 + auth-sep = 1 in s08, s17b, s17c, s17d, x3, x5, x6. s17b (l. 96–121): itinerary folded into the block-2 outcome line (separate "Upcoming · Zurich" record table outside the instrument), "Equivalent seats within the same cabin" added as the allowed entry. s17c (l. 67–94): Payment restored as "No charge — cancellation only"; "Will happen / Will not happen" relabeled back to Allowed/Will ask. s17d second signature (l. 71–99): Allowed block restored. x3 (l. 54–88): Payment restored; "Raised from $120 — the earlier mandate is closed, not amended" moved to a small note under the total. NOTES.md and components.html C-05 header claims rewritten to state the actual rule ("Nine blocks, always in order… never into new or renamed blocks") and the reconciliation choices. Residual wording nit (not drift, does not change the verdict): the rewritten claims also say the identical anatomy applies "for connection grants" / list "s15/x4 (grant ceremony)" — but s15/x4 render the C-17 grant ceremony (Can/Cannot, no Payment/Protection), a distinct component per components.html C-17; that parenthetical over-reaches and should name C-17 instead.
- MAJOR-1: FIXED — s17b-travel.html:36–46 adds a C-08 completion section: "Booked." in `.outcome-word` (serif, Moss via `--success: var(--moss)`, tokens.css:37/136), both verbatim sentences ("Your itinerary, seats, fare terms, and receipt are in Activity. I will watch for schedule changes."), and the under-maximum seed beat as "Under your maximum … $382.00" against Spent $4,418 / max $4,800 — matching the s11 groceries pattern.
- MAJOR-2: FIXED — s10-exception.html:40 restores "Same price" as Cod's `.od` delta (line 39 keeps "Same price · same recipe, Thursday's fish night" as the flavor subline); Chicken "Save $14" intact at line 44. Now matches components.html C-07 and s19c.
- MINOR-1: FIXED — tokens.css:26 `--partner-amex:#006FCF`; s02-amex-connect.html:40 is the sole consumer (`color:var(--partner-amex)`); NOTES.md "Partner color carve-out" documents the BB §10.5 justification. Hex audit across all 40 files: raw hexes now exist only in tokens.css (BB §7.5 source palette + the tokenized Amex blue); HTML files contain no non-BB hex literals.
- MINOR-2: FIXED — s12-activity.html:40 filter row now carries `min-height:44px;padding:12px 0 5px`; chip visuals unchanged, exactly as prescribed.
- MINOR-3: FIXED — s10-exception.html:38/42/46: all three option rows carry outcome-style aria-labels (e.g. "Choose cod: same price, stays within your $120 limit"). components.html C-05 states with buttons (Default, Editing, Expired, Declined) all carry spoken-outcome aria-labels; C-07's "Open the new authorization" button (l. 249) also does. Confirmed/Face-ID-prompt states have no buttons.

Final verdict: PASS
