# Design review — v5-instrument (The Instrument)

**Reviewer:** round-2 reviewer subagent (read-only; collection untouched) · **Collection:** `mockups/v5-instrument/`
**Basis:** PRD §5–§8, §11–§12 (spot §9.2–9.3, §14.2) · Plan §3 (fixed core §3.1 binding; freed dimensions §3.2 not reviewable) · BRIEF §3–§7 · BB §6, §9.6–9.10, §10.5/10.7/10.9, §11.3–11.8, §12.2–12.4 · ai-slop-checklist.md.

**Method:** full reads — NOTES.md, tokens.css, MANIFEST.md, s01a, s03, s08, s10, s11, s12, s14, s17b, x5, components.html, index.html; targeted grep — all remaining screens (hex audit, verbatim strings, protection markers, prohibited effects, C-05 block legends across every reuse, lifecycle labels, sub-11px type, overflow, index links).

---

## Rubric findings

### R1 Completeness — PASS
All 36 design artifacts present with canonical names; `index.html` links all 36 in order; `MANIFEST.md` matches reality row for row (verified by directory listing + link count 36/36); NOTES.md and tokens.css present. `NOTES.md` flags 6 PRD/BB tensions per PRD §0 — surfaced, not silently resolved. ✓

### R2 Content conformance — 1 MAJOR, 1 MINOR
Verified: Home §7.2 order 1–5 exactly (attention → handled → coming up → one suggestion → recently handled; "See all" present); s04 empty state with verbatim "Start with one small thing." + four tiles, no fake data; s05 ritual + quoted request + interpretation ("Four healthy dinners this week, around $120"); s06 one question + "You decide" escape; s07 plan summary (no product grid) with all four BB §11.4 summary lines; s09 C-06 with cap + next event + "You can leave — I'll notify you when it's done."; s13 §7.9 order 1–6 with verbatim request, "Interpreted as", mandate miniature + provenance ("Approved Aug 5, 2:34 PM, Face ID"), timestamped timeline including the cod decision, proof, recourse trio; s14 §7.10 sections 1–6 in order with exact Amex trust copy; s16 levels 1–5 named exactly per BB §9.6 with Can-handle/Will-ask pairs and ceremony chaining; s17a/d domain emphasis blocks (substitution rules, routine card; "$164 above your recent average", autopay, proof links); s18 three states; s19a four notification types verbatim (BB §9.9); s19b/d Live Activity per §10; x1/x2 exact §11.1 strings; x4 routine paused + one-tap reconnect; deterministic seed everywhere (Alex Morgan, ending 1005).

- **[F2 · MAJOR] Travel scenario completion beat missing** — PRD §9.3 step 5, BB §11.5, BRIEF §6 verbatim map. The BB §11.5 completion block ("**Booked.** / Your itinerary, seats, fare terms, and receipt are in Activity. I will watch for schedule changes.") with the compliance line "$382 under your maximum" appears on **no screen**. Coverage is only partial and reworded: s03/s12 carry derived ledger rows ("Booked · Zurich, business class" / chip "Confirmed"), s17b shows "Fare watch · active until departure", s19d renders the generic "Handled." collapse, and the watch line exists only as a C-10 demo row in components.html. Smallest fix: add the BB §11.5 completion module (outcome word "Booked.", final $4,418, compliance line "$382 under your maximum", receipt link, follow-through line) to s13-record.html's Zurich outcome section or as a labeled completion plate in s17b after the authorization document.
- **[F3 · MINOR] s12-activity.html** — ledger claims "Records · 12 of 12" but shows **2 paid bills** (Con Edison Sep 4, Verizon Aug 8) against the §9.1 seed's "4 paid bills"; groceries (6), trip (1), cancelled subscriptions (2) all match. Fix: add the two missing paid-bill rows.

### R3 C-05 structural identity — 1 BLOCKER (broken fixed-core invariant)
s08-authorize.html renders the nine §7.5 blocks correctly (Title, Outcome, Maximum total, Payment, Allowed without asking, Will ask before, Duration, Protection+[pending partner/legal], Actions; 44-pt Edit/Delegate with outcome-style `aria-label`s). components.html renders all six C-05 states with all nine blocks intact — and its caption claims "Anatomy is identical across every reuse." The reuses do **not** hold to that:

- **[F1 · BLOCKER] Nine-block anatomy broken at four reuses:**
  - `s17b-travel.html` ("Next · authorization (C-05)"): **8 of 9** — block 5 "Allowed without asking" missing.
  - `x6-price-moved.html`: **8 of 9** — the same grocery mandate as s08 re-rendered without block 5 (internally inconsistent within one domain).
  - `s17c-subscriptions.html`: blocks 5 and 6 **replaced** by a single "Effect" block (7 of 9 + extra block).
  - `x5-face-id-declined.html`: declined state drops block 8 (protection line) and swaps block 9's actions for retry buttons, while components.html's declined frame keeps all nine — the collection contradicts itself on the same state.
  Smallest fix: render blocks 5/6 at every reuse with domain-true content (travel: e.g. "Equivalent seats and preferences within the same cabin"; subscriptions: e.g. Allowed — "Nothing further without a new authorization" / Will ask — "Any replacement subscription"), and keep the protection block in x5 above the Face ID panel. `s01c`'s 70% miniature omits only the (non-interactive) actions — acceptable per PRD §7.1.3.
- **[F4 · MINOR · informational] s15-connection.html C-17** renders PRD §7.10's own grant anatomy (title, what-it-enables, can/cannot, duration, merchant hop, Not now) rather than the full nine blocks the rubric lists for C-17. PRD §7.10 is the more specific spec (a connection grant has no payment or cap), so this is noted, not charged.

### R4 Fixed-core audit — PASS (1 MINOR)
Hex audit: only BB §7.5 source hexes; every derived color is `color-mix()` with Porcelain/White/Ink. `#006FCF` (Amex blue) appears exactly once, inside s02's simulated Amex-branded sheet — the BB §10.5 approved partner presentation, flagged in NOTES. No gradients, no gold, no pure `#000`, no glass/blur, no `<script>`. Shadows only on true modal layers (`.sheet` in tokens.css) — except:
- **[F5 · MINOR] s01c-limits.html:15** — `box-shadow` on the 70% C-05 miniature, which is not itself a modal layer (it depicts one). Defensible as depicting the modal document; strictly a shadows-only-on-modals deviation. Fix: drop the shadow (keep the Ink border).
Type: Instrument Sans everywhere; Instrument Serif exactly once (s01a masthead, 46px) + an index caption; `tabular-nums` set globally; serif never touches transactional data. Icons: single 1.5-pt line family, square caps, four domain glyphs; no sparkles/AI iconography. Canvas 393×852, light mode, static. ✓

### R5 Voice & copy — PASS (1 MINOR)
Verbatim verified: onboarding BB §11.3 (all five headlines, sublines, CTAs incl. "Set up without Amex"); grocery request/response/summary/mandate/exception title/completion incl. "Within budget. No protein changes." and "Receipt saved in Activity"; s17b travel request + recommendation line + mandate values; s17c "Access may continue through September 18. No replacement subscription will be created."; s19a all four BB §9.9 bodies; BB §10.7 connection lines (Amex/United/Whole Foods); "I am bringing in a specialist. They will have the full context."; x1/x2 strings. Failure copy owns the next step, no merchant blame. Sentence case; money/dates/times in numerals. No SaaS buzzwords, no marketing adjectives.
- **[F6 · MINOR] s10-exception.html option copy decomposed** — BB §11.4 options "Cod, same price" / "Chicken, save $14" render as "Cod + Same price + ±$0" and "Chicken + −$14" (the verb "save" is lost to a signed delta). Meaning intact, and s03's Home module renders the strings verbatim. Fix: set the option titles to the verbatim strings and keep the deltas as supplementary data. (Same decomposition pattern on s07's summary — "Budget around $120" → "Budget: Around $120" — words preserved; noted, pass.)

### R6 Prohibitions — PASS (1 MINOR)
No chat-transcript surface anywhere; no progress bars/spinners/narration (Handling/LA are state-change only); no celebration/confetti/sparkles; no raw password entry; protection lines carry the visible `[pending partner/legal]` marker at every C-05 purchase reuse (s08, s01c, s13, s17b, s17c, x3, x6, components ×5); no trust claims from BB §10.9. One primary action per screen holds everywhere except:
- **[F7 · MINOR] s17b-travel.html** — two filled Deep Grove primaries on one canvas ("Continue" on the C-03 module and "Delegate" on the inline authorization document). The document is labeled "Next · authorization," so the two-beat flow-plate intent is legible, but the invariant reads per screen. Fix: render the earlier beat's Continue as secondary once the authorization document is shown (or split the plate).

### R7 Accessibility — PASS (1 MINOR)
All C-05/C-07 actions ≥ 44 pt with outcome-style VoiceOver labels ("Delegate: authorize up to $120 at Whole Foods, expires tonight"); every status is LED + label + tinted chip (never color alone) and matches §5's ten labels/colors exactly (verified across s03/s12/components C-15); no `overflow:hidden` on required content; functional text floor 11 px — with exceptions:
- **[F8 · MINOR] Sub-11px functional labels** — `.rec-flag` "Recommended" 10px (tokens.css; used s10, s17b, components — a key decision cue), `.seqtag` 10px (s15, s18, x3), `.opt-f` "total" 10.5px (s17b), rotation index `.rn` 10px (s05). Fix: raise all to 11px. (10px `[pending partner/legal]` markers and components-sheet annotations are internal-build text, not member-facing.)

### R8 Anti-slop — PASS
No tracked-uppercase eyebrows above headings (small-caps used only as field legends/table headers — the NOTES-flagged §6.7 tension is resolved conservatively and honestly); no icon-tile-over-heading shapes; no hero-metric layouts; no nested cards; no monotonous same-gap-everywhere rhythm (tight 4–12 inside modules, 24–32 breaks); typography hierarchy steps ≥ ~1.25×; no purple/default blues (Amex blue confined to the partner mock); no crushed tracking; em-dash density sits almost entirely in internal plate captions/annotations — member-facing body copy stays within a couple; no decorative gradients/stripes/mascots; photography is the approach-defined sensor block with BB §8.9 art-direction caption, onboarding-only (Home deliberately without photography — a freed, documented choice); every screen fully visible at rest, no scroll on the 852-pt canvas.

### R9 Brand judgment — PASS
BB §12.2 decision filter: all ten answers are yes (≤ 2 "no" threshold comfortably met). §12.4 failure modes checked: no beige-minimalism drift (the panel grammar is a strong point of view, not default minimalism), no human-role costume, no security marketing, no Amex overwhelm (equal-confidence lockup; Amex hex appears once), no dashboard density for its own sake (density is always data-bearing). Scorecard below ≥ 4.

### R10 Approach commitment — PASS (strong)
See closing paragraph.

---

## Findings summary

| # | Severity | Location | Finding | Smallest fix |
|---|---|---|---|---|
| F1 | **BLOCKER** | s17b, x6, s17c, x5 | C-05 nine-block anatomy not structurally identical at every reuse (fixed core §3.1.2; contradicts components.html's own claim) | Add/restore blocks 5 & 6 in s17b, x6, s17c; keep protection block in x5's declined state |
| F2 | **MAJOR** | collection-wide (s13/s17b/s19d) | BB §11.5 travel completion beat ("Booked." + "$382 under your maximum" + "I will watch for schedule changes.") missing from all screens | Add the verbatim completion module to s13's Zurich outcome or an s17b completion plate |
| F3 | MINOR | s12-activity.html | Ledger shows 2 of 4 seeded paid bills while claiming "12 of 12" | Add the two missing bill rows |
| F4 | MINOR (info) | s15-connection.html | C-17 renders PRD §7.10's reduced grant anatomy, not nine blocks | Acceptable per §7.10; note the rubric tension in NOTES |
| F5 | MINOR | s01c-limits.html:15 | Shadow on non-modal miniature | Drop the shadow |
| F6 | MINOR | s10-exception.html | Exception option strings decomposed ("save $14" → "−$14") | Use verbatim option titles, deltas as secondary |
| F7 | MINOR | s17b-travel.html | Two filled primary actions on one canvas | Demote the C-03 beat's Continue |
| F8 | MINOR | tokens.css + s05/s15/s17b/s18/x3 | Functional labels at 10–10.5px, below the 11px floor | Raise to 11px |
| F9 | MINOR | s03-home.html | Amber "Needs your input" chip in slot 2 while §7.2 makes the attention slot Home's only Amber (C-06's needs-input state makes it defensible) | Label slot 2 Graphite "Being handled" or drop the duplicate chip |

**Counts: BLOCKER 1 · MAJOR 1 · MINOR 6 (one informational).**

## Verdict

**FAIL** — one BLOCKER (F1, C-05 structural identity at reuses) and one MAJOR (F2, missing travel completion verbatim beat). Everything else is conformant to a high standard; both fixes are narrow and mechanical.

## BB §12.3 scorecard

| Dimension | Score | Note |
|---|---:|---|
| Service | 4 | Owns outcomes end to end; the travel completion beat is the one un-owned ending (F2) |
| Restraint | 5 | State changes only; no theater anywhere; density always data-bearing |
| Trust | 4 | Ceremony, provenance, compliance lines, recourse; C-05 anatomy drift (F1) weakens legibility at reuses |
| Warmth | 4 | Cool instrument register, but the concierge's considerate copy survives intact |
| Premium quality | 5 | Machined precision: tabular figures, hairline tables, zero-radius discipline, one serif moment |
| Distinctiveness | 5 | Unmistakably its own product; could not be mistaken for v1–v4 |
| Accountability | 5 | Recourse always visible; changes logged; failure copy owns the next step |
| Usefulness | 4 | Everything scannable one tap deep; whole ledger on one screen |
| **Average** | **4.5** | |

## Approach commitment (plan §3.3)

v5 commits to The Instrument on every screen, not just Home. The chassis legend replaces the screen title everywhere (small-caps panel ID + timestamped datum); state-sequence LED strips make the lifecycle a visible object (s02, s05, s09, s17b); spec-sheet key/value tables replace paragraphs; zero radius governs modules, buttons, sheets, and the device housing itself; color is strictly functional (Deep Grove action, Moss verified, Amber input, Brick attention, Stone expired), always paired with labels; the ledger fits the entire seeded history on one 852-pt canvas with filters and search; multi-beat flows render as labeled SEQ plates and inline authorization documents rather than sheet parades; navigation is a machined three-segment rail with a docked command bar, switching to back-chassis push pages where appropriate. The single serif instant (s01a masthead) is a deliberate, documented restraint. A generic rendering of this PRD — big titles, rounded cards, tab bar, bottom sheet — is nowhere present, and this Home could not be mistaken for any other collection's. R10 is the round's strongest dimension; the failures above are contract slips in reuse discipline, not approach drift.

---

**Verdict: FAIL · Scorecard average: 4.5 · Findings: 1 BLOCKER, 1 MAJOR, 6 MINOR**

---

## Verification (fix round 1)

**Verifier:** independent verifier subagent (read-only on collection; this file appended per task). Method: per-finding reads/greps of only the files each finding names, checked against the fixed core (BRIEF §3, BB §6/§11.5).

- **F1 (BLOCKER): FIXED** — All four reuses now carry the full nine-block C-05 anatomy. `s17b-travel.html:85–118` — Title, Outcome, Maximum total $4,800, Payment, **Allowed without asking** ("Equivalent seats and preferences within the same cabin"), **Will ask before** ("Changing airline, cabin, dates, or total"), Duration, Protection + `[pending partner/legal]`, Actions (Edit/Delegate, 44-pt, outcome-style aria-label). `x6-price-moved.html` — same nine blocks (5/6 at :62–63, marker :69, actions :72–74), identical travel content to s17b (same mandate, identical anatomy; note x6 now depicts the travel authorization at the moved fare of $4,486). `s17c-subscriptions.html:105–137` — blocks 5/6 restored with exactly the prescribed domain-true content ("Nothing further without a new authorization" / "Any replacement subscription"); the "Effect" block is gone. `x5-face-id-declined.html:43–84` — protection block now present above the Face ID panel with `[pending partner/legal]` (:70), and the declined frame (nine blocks + "Use passcode"/"Try Face ID") now matches components.html's own declined frame structurally, resolving the collection's self-contradiction.
- **F2 (MAJOR): FIXED** — `s17b-travel.html` adds the labeled completion plate "After Delegate · completion (C-08)" immediately after the authorization document, exactly as prescribed: outcome word **"Booked."**, verbatim BB §11.5 follow-through "Your itinerary, seats, fare terms, and receipt are in Activity. I will watch for schedule changes.", final total **$4,418** with compliance line **"$382 under your maximum"**, and a receipt row ("Receipt — itinerary, seats, fare terms · saved in Activity").
- **F3 (MINOR): FIXED** — `s12-activity.html` now shows 4 paid bills (Con Edison revised · Sep 4; Verizon Fios · Aug 8; Con Edison · Aug 4; Verizon Fios · Jul 8), matching the §9.1 seed, and the count claim was updated to "Records · 14 of 14" against exactly 14 rendered ledger rows — internally consistent.
- **F4 (MINOR · informational): FIXED** — `NOTES.md` item 7 now documents the C-17 grant-anatomy vs. nine-block C-05 rubric tension and cites PRD §7.10 as the more specific spec, exactly as the finding prescribed.
- **F5 (MINOR): FIXED** — no `box-shadow` remains anywhere in `s01c-limits.html`; the 70% miniature keeps its hairline structure without the shadow.
- **F6 (MINOR): FIXED** — `s10-exception.html:52,57` option titles are now the verbatim BB §11.4 strings "Cod, same price" and "Chicken, save $14" (the verb "save" restored), with deltas relegated to supplementary copy/aria-labels.
- **F7 (MINOR): FIXED** — `s17b-travel.html:78` — the earlier beat's Continue is demoted to `btn-sec` (44-pt, outcome-style aria-label); Delegate (:116) is now the only filled primary on the canvas.
- **F8 (MINOR): FIXED** — all four named labels raised to 11px: `.rec-flag` tokens.css:212, `.seqtag` s15:15/x3:10/s18:15, `.opt-f` s17b:17, `.rn` s05:22. The only remaining sub-11px text is `components.html:20` `.sheetc .bl` (10.5px) — components-sheet internal-build annotation, explicitly exempted by the original finding. 10px `[pending partner/legal]` markers unchanged, as exempted.
- **F9 (MINOR): FIXED** — `s03-home.html` slot 2 now reads Graphite "Being handled" (chip-handling, LED, label); the amber "Needs your input" legend/chip appears only in the slot-1 attention module.

**Final verdict: PASS**
