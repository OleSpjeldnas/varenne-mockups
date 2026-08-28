# NOTES — v5 “considered object” (Route B×C synthesis)

Collection: `mockups/v5-considered-object/` · 36 design artifacts + `index.html` + `tokens.css` + this file + `MANIFEST.md`.
Format: static HTML/CSS, no JavaScript, fixed 393 × 852 pt iPhone 15/16 Pro canvas, light mode only, centered on a Parchment page field with a Stone hairline around the device. All styles resolve through `tokens.css` (the collection’s single shared stylesheet, as permitted by BRIEF §2).

## 1. Interim wordmark

**“Varenne”** is the founder-confirmed interim placeholder wordmark (BRIEF §1; PRD §2.4). It is set in the primary sans (Instrument Sans 600), sentence case, wherever it appears (sheet headers, lockups, notification app name, index). The app-icon monogram is a “V” in Porcelain on a Deep Grove field. No brand narrative is built around it anywhere; it is scaffolding.

## 2. Variation decisions (Route B×C)

**Sans-led with one confident typographic gesture per surface.** Instrument Sans carries everything. Each surface owns exactly one large typographic moment; everything else steps down:

| Surface | The one gesture |
|---|---|
| s01a | Serif masthead “Life, handled.” (the PRD-permitted editorial serif) |
| s01b–e | 34/32/30 pt sans headings (“Ask naturally.” etc.) |
| s02 | 21 pt “Connected to American Express” + equal-confidence lockup |
| s03 | 26 pt “Good afternoon, Alex” date greeting |
| s04 | Serif reassurance line “Start with one small thing.” (see §3) |
| s05 | The member’s own words quoted at 22 pt medium |
| s06 | The question “Which direction feels right?” at 23 pt |
| s07 | “Four balanced dinners” plan title at 25 pt |
| s08 | **$120 at 40 pt bold tabular** — the cap is the hero of the sheet |
| s09 | Status card interpretation + “Being handled” chip pair |
| s10 | “I need your input on one change.” at sheet-title scale |
| s11 | “Handled.” at 40 pt in Moss |
| s12–s17 | 22–26 pt large titles / domain names |
| s18 | The handoff sentence at 21 pt |
| s19 | Lock-screen clock (SF Pro) + LA cards |
| x1/x2 | The outcome sentences (“Authorization expired — nothing was purchased.”) |

**Warmer photography direction (Route C warmth inside Route B restraint).** Real imagery is out of scope, so photography renders as a single flat warm tonal field — always **Oxblood** (`#6A4038`), the palette’s editorial/photography accent (BB §7.6 “Oxblood appears primarily in photography”) — with an 11 pt art-direction caption written to BB §8.9. Photography appears on s01a (full-bleed) only among the onboarding set (s01b is explicitly “no photography”; s01c–e are system/transactional presentations), which honors both BB §7.11 (“only Home and onboarding use photography”) and the PRD’s tighter onboarding spec. Captions are placeholder direction, not product copy.

**Larger-radius end of the allowed range.** Cards and modal sheets: **20 pt**; buttons, inputs, option rows, notice panels: **14 pt**; chips and the input bar are full pills (permitted for tags/buttons only). Nothing exceeds 20 except the 48 pt device-canvas corner radius, which represents iPhone hardware, not a UI surface.

**Route C confidence, Route B atmosphere.** Confidence comes from scale contrast and tabular figures (all money/dates/times use `tnum`), not from color: Porcelain/Parchment surfaces, hairline Stone borders, Deep Grove as the only action color, solid status chips that always pair label + color.

## 3. Where the editorial serif appears (defined by this variation)

BB §7.7 permits the serif for “selected onboarding moments”; the PRD permits it for the **onboarding screen-1 masthead only**. This variation defines exactly two editorial identity moments, both non-transactional:

1. **s01a masthead** — “Life, handled.” (PRD-permitted).
2. **s04 reassurance line** — “Start with one small thing.” (first-run Home; no transactional content on the surface).

Instrument Serif appears nowhere else — not on any C-05/C-07/C-17 sheet, not on completion/proof, not in Wallet, Activity, or any domain workspace. Completion’s “Handled.” is deliberately sans: proof is a transactional-adjacent surface and the gesture there is scale + Moss, not letterform.

## 4. Palette, shadow, and derivative-color discipline

Only BB §7.5 hex values appear, always via `tokens.css` custom properties (semantic aliases per PRD §13). Audited: no literal hex outside `tokens.css`, no gradients, no gold, no pure black (the Dynamic Island is Ink `#171714`, the nearest palette value to hardware black). Two derived notations exist and are palette-derived only:
- **Modal shadows/scrim:** `rgba(23,23,20,…)` = Ink at alpha, used solely on true modal layers (C-05/C-07/C-17 sheets, the Face ID prompt card, s02’s partner sheet). No card in the app carries a shadow.
- **No tinted backgrounds were introduced:** status chips are solid palette fills with Porcelain/White labels; soft panels are Porcelain/Parchment with Stone hairlines.

## 5. Deterministic demo world (single seed, two clocks)

Member **Alex Morgan**, New York, household of 2, **Amex Platinum ending 1005**. All copy and numbers are fixed and cross-referenced between screens:

**Master clock for populated surfaces (s03, s12–s17, s14–s16): Wednesday, October 28, 2026, 4:41 PM.** By then the seed is fully visible: 6 completed grocery deliveries (Sep 16, 23, 30, Oct 7, 14, 21 — first one is scenario A), 1 completed trip (Zurich, Sep 17–20, $4,418 of a $4,800 cap), 2 cancelled subscriptions (Paramount+ Sep 10; language app Sep 2), 4 paid bills (electricity $182 Sep 4; internet $79.99 Sep 18; mobile $84.50 Oct 2; water $41.20 Sep 25). Groceries sit at permission level 4 (routine formed Oct 7, after the fourth weekly order, scenario F); Travel/Subscriptions/Bills at level 2. Connections: American Express (onboarding) + Whole Foods (Sep 14, scenario A). United was offered Sep 12 during scenario B and **declined** — the travel workspace shows it as “not connected, offered Sep 12,” which is the PRD’s non-coercive T5 beat; the seed’s “United during scenario B” is satisfied by the ceremony occurring (see conflict flag #2).

**Scenario beats** (each artifact’s plate caption states its beat): A = Mon Sep 14, 9:38 PM → Wed Sep 16, 6:02 PM; B = Sat Sep 12 (booking) with the hotel-rebook proactive on Tue Sep 15; C = Thu Sep 10; D = Fri Sep 4; E = Sat Oct 24 (gym, still open at the master clock); F = the routine weeks ending Oct 28 — step 4 renders the routine authorization sheet (s17a, second canvas: type standing, Level 3→4 language per PRD §9.7 / BB §9.6; by the Oct 7 beat Groceries has reached Level 3 over the routine weeks, since the seed’s start-of-demo Level 2 precedes scenario A). Edge states render at their own captioned beats (x1 Sep 16–17; x2 Nov 4; x4 Oct 26) and are labeled as exhibits.

## 6. Structural identity of the authorization sheet

C-05 renders all nine PRD §7.5 blocks in order on White, with block 6 (“Will ask before”) visually separated from block 5 by a hairline plus extra spacing (BB §7.11), and block 3 (maximum total) as the largest text on the sheet with the “A cap, not a charge” qualifier so the cap can never read as a charge. Block 3’s label reads **“Maximum total” in every reuse — including the $0 grants (s15, s17c) — so the PRD §7.5 rule that the label must say “maximum” holds everywhere. The same anatomy — marked `data-block="3"…9` in the markup for overlay comparison — is reused verbatim in: s08 (grocery), s17a (routine, standing cadence in block 7, PRD §9.7 step 4), s17b (travel, BB §11.5), s17c (subscription cancel, BB §11.6), s17d (bill pay, BB §11.7 chain), s15 (C-17 grant, $0 maximum), x3 step 2 (fresh cap), x5 (Face ID declined), x6 (re-rendered total), and components.html (all six states). State notices that are not part of the mandate — x5’s Face ID retry note and x6’s rate update — render as un-numbered lines between the numbered blocks, never as a tenth block. Action labels vary per quoted PRD/BB copy (Edit/Delegate; Keep it/Cancel subscription; Not now/Connect) — the anatomy does not. The full mandate fits without scrolling at 393 × 852 in every instance; blocks 3/5/6/7 use ≤ 2-line values so the largest standard Dynamic Type size reflows without truncation.

## 7. Motion + haptic intent (BB §7.14–7.15; static files animate nothing)

- **Sheets rise firmly:** C-05/C-07/C-17 and s02 rise 400–500 ms, ease-out quint, from the bottom with the scrim fading in over 250 ms. Reduce Motion: cross-fade at identical timings.
- **Cards settle:** preference options, option cards, and ledger rows settle 150–220 ms, no bounce, 2–4 pt settle distance only.
- **Completion closes into a receipt:** s11’s card compacts from sheet to card over 450 ms; the Live Activity collapses to “Handled.” (s19d) at the same timing and clears after 15 minutes.
- **State changes only in Handling** (s09): no progress bars, no spinners, no streaming narration anywhere in the collection.
- **Haptics:** light selection on option taps (s06/s10/x3); **firm confirmation** on Delegate after Face ID (s08 and every C-05 reuse); subtle success on completion/verified (s11, s19d); distinct warning on exception presentation (s10, s19c) and cap-breach (x3).

## 8. Accessibility notes (PRD §12)

- All C-05/C-07 primary and secondary actions are ≥ 44 pt (50–52 pt rendered); every icon-only control carries an aria-label, and Delegate buttons carry outcome-and-authority labels (“Delegate: authorize up to $120, expires tonight”).
- Every status is label + color (chips always carry text; timelines pair markers with words); the ten lifecycle states are distinguishable without color in components.html (C-09/C-15).
- Contrast pairs used: Ink on Porcelain/Parchment/White; Graphite on Porcelain/Parchment; Porcelain on Deep Grove/Oxblood; White on Moss/Amber/Brick/Graphite/Ink/Grove (all ≥ 4.5:1 for their sizes).
- Tabular figures on all money, dates, and times (`.num`).
- List-type surfaces (s03, s12, s13, s14, s16, s17a–d) are natively scrollable iOS views: every row is present in the file and reachable by scroll, scrollbars are hidden, and each at-rest composition is sized so the fold falls at a section or card boundary (Home ends after “Coming up”; the ledger's seven at-rest rows end on a full row). Summary and ceremony surfaces (s01–s11, s15, s18, s19, x-states) fit fully with no scrolling.

## 9. PRD/BB conflict flags (flagged, not silently resolved)

1. **“Within budget. No protein changes.”** (BB §11.4 completion, used verbatim in s11/s13) sits against the same scenario’s cod-for-salmon exception. Rendered verbatim per the copy map, with the change log (“Cod substituted for salmon · same price”) shown alongside per PRD §7.8. Reading: the compliance line means “no *unapproved* protein changes”; recommend BB clarify at copy-final.
2. **Seed “United during scenario B” vs PRD §9.3 step 3** (member declines the grant). The PRD script governs the beat: United is offered and declined Sep 12; the ceremony (C-17) still occurs, satisfying the seed’s intent. The declined and never-used states are shown in s17b/components.
3. **PRD §7.9 provenance example “Approved Sep 12, 9:41 PM, Face ID”** is Zurich’s authorization in this timeline; scenario A’s grocery record uses Sep 14, 9:41 PM (the 9:41 convention kept, the date reconciled with scenario A’s Monday-evening beat).
4. **PRD §9.4’s “[provider]” placeholder** is rendered as the fictional **“Hudson Power”** for the electricity provider (s17d, and the $182 sheet) so no template bracket ships in mockups.
5. **Seed “6 completed grocery orders” vs scenario A “first time”:** reconciled by the two-clock structure (§5) — the first-time beats happen Sep 14–16; the seed’s six completions accrue through the routine weeks and are fully visible at the Oct 28 master clock.
6. **BB §9.9 approval notification “nonstop to Zurich, $1,184”** vs scenario B’s $4,800 cap: the notification copy is verbatim from BB; treated as a different (earlier, lower-priced) approval beat than the booked $4,418 itinerary. x6’s price-moved case is the hotel-rebook beat with reconciled arithmetic: hotel total $1,166 reviewed → $986 after the $180 rate drop (BB §9.8 proactive copy, verbatim, on the outcome line) — a separate figure from the $1,184 notification and the $4,418 itinerary.
7. **BB §11.4 summary says “Delivery Wednesday before 6:30 PM” while completion says “5:00–6:00 PM”** — both verbatim in s07 and s11 respectively (plan estimate vs booked window).

## 10. Out-of-scope reminders honored

No interactivity, no click-through, no dark mode, no photography files (tonal fields + captions only), no weekly-brief surface (a Home entry point is reserved by the proactive slot, not built). Nothing was written outside `mockups/v5-considered-object/`.
