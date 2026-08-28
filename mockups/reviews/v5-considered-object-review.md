<status>
FINAL: PASS | BB §12.3 scorecard average: 4.63
</status>

## Verification round 2

All checks are complete. The four Round 2 MAJORs are verified fixed, the regression rows are clean, and both spot-checks pass. Compiling the verification report.

## Verification round 1

Reviewer: verification subagent (round V1) · Basis: PRD_Private_Concierge_App.md (§5, §7.5, §9.7, §10, §11, §12, §13), Brand_and_Positioning_Book.md (§6, §7, §9–§12), mockups/BRIEF.md, mockups/ai-slop-checklist.md, prior rounds in mockups/reviews/v5-considered-object-review.md.
Method: full read of x6, s19c, s17a (both canvases), s08, components.html, s19a, NOTES.md, MANIFEST.md, index.html, tokens.css; grep audits (hex/rgba/gradient/blur/text-transform across all HTML; `data-block` markers per reuse; prohibition vocabulary; ellipses/demo-copy/amount consistency); targeted reads of s15/s17c/s17b/x3/x5 block 3, s09/s11/s14/s19b/s19d, s06, s03; token hex cross-check against BB §7.5 and PRD §7.5.

### Round 2 BLOCKER/MAJOR verification — all four fixed

- **MAJOR-1 (x6 delta contradiction) — FIXED.** `x6-price-moved.html` now reads as one consistent story: outcome line "The hotel rate for your booking dropped by $180" (block 2), block 3 "Maximum total $986", and the notice "Rate update — the total is now $986, $180 lower than the $1,166 you reviewed" (line 53). Arithmetic checks: 1,166 − 180 = 986. The device aria-label matches ("986 dollars, 180 lower than the 1,166 reviewed"). NOTES.md §5 conflict flag #6 was updated in lockstep ("hotel total $1,166 reviewed → $986 after the $180 rate drop … a separate figure from the $1,184 notification and the $4,418 itinerary") — no stale contradiction left anywhere.
- **MAJOR-2 (inert Amber border on s19c) — FIXED.** `s19c-la-exception.html` line 12 now defines `.la{…;border:1px solid var(--border);…}`, so the inline `border-color:var(--amber)` on the exception card (line 44) actually renders an Amber hairline on the Live Activity surface, per PRD §10, alongside the Amber "Needs your input" chip. The prior failure mode (border-color with no border-style/width) is gone.
- **MAJOR-3 (missing standing/routine authorization sheet) — FIXED.** `s17a-groceries.html` gained a second canvas (lines 131–210): a full C-05, type standing — grab/brand/title/outcome, block 3 "Maximum total $120 / Each week. A cap, not a charge.", blocks 4–8 in order, block 7 carrying the standing cadence "Standing routine — every Wednesday. Ask before protein changes." plus the Level 3→4 line "Groceries moves to Level 4 — repeats a known task, subject to exception rules." (PRD §9.7 step 4 / §7.5 block 7 variant / BB §9.6), Face ID on Delegate. Dated Wed Oct 7, 6:08 PM, which reconciles with the seed ("routine formed Oct 7, after the fourth weekly order"; deliveries Sep 16/23/30, Oct 7). MANIFEST row 21 and NOTES §5/§6 were updated to record it — no doc drift.
- **MAJOR-4 (C-05 block 3 label drift) — FIXED.** Grep over all 17 `data-block="3"` instances: every reuse (s08, s17a-routine, s17b, s17c, s17d, s15, x3, x5, x6, components ×4 + edit sheet) renders the label "Maximum total", including the $0 grants — s15 ("Maximum total $0 · Account access only. No payment method involved.") and s17c ("Maximum total $0 · No charge. Cancellation only."). PRD §7.5's own text ("Total exposure — 'Maximum total: **$120**' … the label must say 'maximum'") confirms the standardized pattern is the authority-conformant one. x6's rate notice moved out of block 3 into an un-numbered line between blocks 3 and 4, mirroring x5's Face ID note placement (x5:55–61 comment even cross-references the convention). NOTES §6 documents the rule and the un-numbered-notice convention.

### Regression re-checks (task step 2)

- **R1 Completeness — PASS, no regression.** 40 files on disk: 36 artifacts with canonical names (s01a–e, s02–s16, s17a–d, s18, s19a–d, components, x1–x6) + `index.html` + `NOTES.md` + `MANIFEST.md` + `tokens.css`. MANIFEST table 36/36 matches the directory row for row (including the updated S-17a row). index.html links all 36 artifacts plus NOTES/MANIFEST/tokens/components. Bonus: prior MINOR-11 also fixed — components.html now sits after S-19d and before the X-1…X-6 group.
- **R3 C-05 structural identity — PASS, improved.** Every full reuse carries blocks 3–9 in order, marked `data-block="3…9"`, block 6 on `a-sep` hairline + extra spacing, White sheet surface, scrim + sheet shadow, identical action-row anatomy (secondary + primary with Face ID glyph). Labels standardized; the two state notices (x5, x6) are un-numbered lines at the same insertion convention. components.html's default C-05 shows the full anatomy; editing/confirmed/expired/declined remain compact state exhibits, consistent with prior accepted practice.
- **R4 BB §7 hard rules — PASS, no regression.** Grep for hex/`rgba(`/gradient/blur/text-transform across all 36 HTML files: zero matches. All color resolves through tokens.css, which contains exactly the eleven BB §7.5 values (cross-checked literal-for-literal against BB §7.5: F7F5F0, ECE7DE, 171714, 4B4A45, CFC8BC, 263A31, 3E5B49, 6A4038, 9A681F, 863D35, FFFFFF) plus PRD §13 semantic aliases and the two Ink-alpha rgba notations confined to `.sheet` shadow/scrim. Shadows still modal-only; hairline borders throughout; radii 14/20 with pills on chips/buttons/input bar; sentence case; no JS, no `<img>`.
- **R6 Prohibitions — PASS, no regression.** No progress narration, spinners, or streaming states anywhere (s09:57 "You can leave — I'll notify you when it's done."; "state changes only — no animation loops" now lives in figcaptions, not the canvas). No celebration/confetti/gamification. No star/sparkle glyphs — the s06 "You decide" escape is now a bare text button (prior MINOR-3 fixed; grep for sparkle/star iconography clean). `[pending partner/legal]` marker present on every protection line: s08:106, s13:78, s15:160, s17a:199, s17b:200, s17c:172, s17d:188, x3:160, x5:86, x6:87, components:163. No raw password entry (only the approved BB §10.7 trust copy).
- **R8 Anti-slop — PASS.** The Round 2 dents in this row were fixed during the wave: exhibit annotations moved out of the canvas into figcaptions (s19b:56, s19c:57, s19d:45); "Listening"/"Connecting" labels lost their ellipses (components C-01, C-18); "display only in demo" removed from s14; duplicate "Handled." + chip resolved (s11 has no chip; components C-08 pairs "Delivered." with "Confirmed"); "$182.00" unified to "$182" in s17d; concierge-entry glyph unified to "+" across all seven instances (s11, s12, s14, s17a–d); s19a captioned explicitly as a type catalog. Residuals are minor and listed below.

### Spot-checks (task step 3)

- **S-08 nine blocks — PASS.** Grab → brand → title → outcome → block 3 ($120, largest text, tabular, "A cap, not a charge." qualifier) → payment → discretion → escalation behind `a-sep` → duration → protection + marker + chevron → Edit/Delegate with Face ID. White surface, scrim + shadow only, 44-pt actions with outcome-and-authority aria-labels.
- **components.html required states — PASS.** C-01 idle/focused/listening/submitted; C-02 default/selected/skipped-chip; C-03 default/recommended/selected/unavailable; C-04 collapsed/expanded; C-05 default/editing/Face ID prompt/confirmed/expired/declined; C-06 handling/needs-input/needs-attention; C-07 within/exceeds; C-08 completed/verified; C-09 all ten lifecycle states in label+color form; C-10 with/without exception + follow-through; C-11 active/paused/revoked/never-used (BB §10.7 lines); C-12 default/selected; C-13 view/editing; C-14 levels 1–5 + changing; C-15 all ten chips; C-16 default/acted/dismissed; C-17 proposed/merchant-approval/confirmed/declined; C-18 offered/connecting/connected; C-19 home/activity/per-domain.
- **X-6 edge file (least-trusted, full re-read) — PASS.** Consistent arithmetic, standardized block 3, un-numbered notice, protection marker, both actions with outcome-and-authority labels, beat (Tue Sep 15, hotel rebook, BB §9.8 "$180 … remains refundable") coherent with NOTES flag #6 and scenario B.

### Findings

- **Blocker:** none.
- **Major:** none.
- **Minor 1 · `components.html:305` (C-09 composing row)** — `<span class="lr-ic">…</span>` uses a literal ellipsis character as the intake-state icon; it is the only rendered ellipsis left in the collection and sits adjacent to the BB §6.7 ellipsis/typing-indicator tell (in a component exhibit, not a live surface). Smallest fix: replace with the mic glyph or a dot-trio SVG (or the bag glyph at reduced opacity).
- **Minor 2 · `s03-home.html:11,50` (carryover, unfixed)** — section rhythm still 22–24 px against the 32–48 pt band, with the documented fold-fit rationale in-file. Smallest fix: restore ≥ 32 pt and let the documented scroll absorb the fold, or keep with the standing justification.
- **Minor 3 · `components.html:175` and C-13 editing field (geometry residue)** — the −/+ stepper mini-controls remain 32 × 32 at 9 px radius (below the 14 control floor); `.appicon` at 9 px is defensible as a platform artifact. The icon-container drift Round 2 flagged (`.del`, `.lr-ic`, `.row-ic`, `.stat-ic`, `.la-ic`) was snapped to 14 px, and `.del` is now 44 × 44. Smallest fix: 14 px radius (circle) on the steppers.

### BB §12.3 scorecard

| Dimension | Score | Evidence |
|---|---:|---|
| Service | 5 | Mandate → handling → proof → recourse now closed end-to-end including the standing-routine beat (s17a second canvas), so scenario F's one-tap arc is fully rendered |
| Restraint | 5 | One gesture per surface holds; the Round 2 dents (duplicate label, in-canvas annotations, ellipsis labels, demo meta-copy) are all removed; only the composing-row glyph remains, outside live surfaces |
| Trust | 5 | x6's two-delta contradiction resolved ($1,166 → $986 everywhere); caps never read as charges ("A cap, not a charge." on every reuse, $0 truths on grants); provenance, receipts, markers throughout |
| Warmth | 4 | Greeting, "Start with one small thing.", plain steady-state memory; transactional surfaces correctly cooler — unchanged by design |
| Premium quality | 4 | Precise tokens, tabular figures, disciplined sheets; sub-floor stepper radii and the s03 compressed rhythm keep this at 4 |
| Distinctiveness | 4 | Sans + one typographic gesture + cap-as-hero + Oxblood field reads recognizably Varenne, not generic fintech |
| Accountability | 5 | Recourse visible on records, handoff preserves context, failures own the next step and never blame merchants; exception surfaces now correctly Amber |
| Usefulness | 5 | A-vs-F contrast is visceral and complete: 7 beats → assumptions chip → routine → standing authorization |

**Average: 4.63 / 5** (target ≥ 4 — met).

VERDICT: PASS

```acceptance-report
{
  "criteriaSatisfied": [
    {
      "id": "criterion-1",
      "status": "satisfied",
      "evidence": "All four Round-2 MAJORs verified fixed with file+line evidence (x6 arithmetic 1,166-180=986 + NOTES flag #6 aligned; s19c .la now border:1px solid so Amber renders; s17a second canvas = standing C-05 with Level 3-4 language, MANIFEST/NOTES updated; all 17 data-block=3 instances read 'Maximum total' incl. $0 grants); regression rows R1/R3/R4/R6/R8 re-verified clean; spot-checks S-08, components.html, X-6 pass; 3 residual MINORs reported with smallest fixes"
    }
  ],
  "changedFiles": [],
  "testsAddedOrUpdated": [],
  "commandsRun": [
    {
      "command": "grep '#hex|rgba(|gradient|blur(|text-transform' across mockups/v5-considered-object/*.html",
      "result": "passed",
      "summary": "Zero matches; all color resolves via tokens.css which carries exactly the 11 BB §7.5 values + aliases + two Ink-alpha modal rgba"
    },
    {
      "command": "grep 'data-block=\"[0-9]\"' across collection",
      "result": "passed",
      "summary": "Every C-05 reuse renders blocks 3-9 in order with a-sep on block 6; all block-3 labels standardized to 'Maximum total'"
    },
    {
      "command": "grep prohibitions (pending partner/legal, celebration/spinner/loading vocabulary, star/sparkle, ellipses, demo meta-copy, $182.00, nav-compact-entry glyphs)",
      "result": "passed",
      "summary": "Marker on all 11 protection lines; no progress/celebration/sparkle language; s06 star removed; annotations in figcaptions; glyphs unified to '+'"
    },
    {
      "command": "manual inventory vs MANIFEST.md and index.html",
      "result": "passed",
      "summary": "36/36 artifacts + index + NOTES + MANIFEST + tokens.css on disk with canonical names; index links all 36; MANIFEST rows match directory incl. updated S-17a"
    },
    {
      "command": "manual arithmetic/seed coherence (x6 deltas, routine formation date, ledger amounts)",
      "result": "passed",
      "summary": "1,166-180=986 consistent across outcome line, notice, aria-label, NOTES; routine formed Oct 7 after 4th weekly order per seed; $182 unified"
    }
  ],
  "validationOutput": [
    "Round-2 MAJOR verification: 4/4 fixed (x6 contradiction, s19c Amber border, standing/routine C-05 sheet, block-3 label standardization)",
    "Regression rows: R1 PASS, R3 PASS (improved), R4 PASS, R6 PASS, R8 PASS",
    "Spot-checks: S-08 nine blocks PASS; components.html all required states PASS; X-6 edge file PASS",
    "BB §12.3 scorecard: 5/5/5/4/4/4/5/5 = 4.63 average (target >= 4 met)",
    "Residuals: 3 MINOR (components.html:305 composing-row ellipsis glyph; s03 22-24px section rhythm carryover; 9px stepper radii)"
  ],
  "residualRisks": [
    "Static review only — no browser render; supervisor should visually confirm the s19c Amber hairline and x6 numbers once rendered at 393x852",
    "s03's below-band section rhythm (24px) carries an in-file fold-fit justification but remains an unresolved MINOR against the PRD's 32-48pt band",
    "Round-1 MINORs outside this verification's scope (e.g., s04 serif vs PRD §13, tab-label 10.5px) were status-quo in Round 2 and were not re-litigated here"
  ],
  "noStagedFiles": true,
  "diffSummary": "Review-only verification run; no repository files modified. Complete verification report returned as artifact",
  "reviewFindings": [
    "no blockers, no majors",
    "minor: components.html:305 - C-09 composing row uses literal '…' as icon glyph (only rendered ellipsis left; adjacent to BB §6.7 tell); swap for mic/dot-trio SVG",
    "minor: s03-home.html:11,50 - section rhythm 22-24px vs 32-48pt band (documented carryover); restore >=32pt or keep standing justification",
    "minor: components.html:175 (+C-13 editing) - 32x32 stepper controls at 9px radius below the 14px control floor; snap to 14px or circle"
  ],
  "manualNotes": "All four Round-2 MAJORs were fixed with matching documentation updates (MANIFEST row 21, NOTES §5 flag #6 and §6), which is the usual place fix waves fail — here it held. 12 of 14 Round-2 minors were also fixed in the wave (index order, star glyph, demo copy, in-canvas annotations, duplicate label, ellipsis labels, 44pt delete targets, $182.00, glyph unification, s19a catalog caption, s11 timing, routine formation date); the two unfixed items and one new nit are MINOR and non-gating."
}
```

---

# Round 2 (current state)

All 39 collection files, the three authority documents, MANIFEST, NOTES, and tokens.css have been read in full; hex/gradient/shadow/uppercase/buzzword greps and contrast computations are complete. The previous-round report file does not exist in the tree (`mockups/reviews/` is empty), so this round re-runs the full rubric. Here is the complete review artifact.

```markdown
# Review — mockups/v5-considered-object/ (Round 2)

Reviewer: design review subagent (round 2) · Basis: PRD_Private_Concierge_App.md (§5, §6.2, §7, §8, §9, §11, §12) → Brand_and_Positioning_Book.md (§6, §7, §9–§12) → mockups/BRIEF.md + mockups/ai-slop-checklist.md.
Method: full read of all 39 files (36 artifacts + index + NOTES + MANIFEST + tokens.css), literal-hex/gradient/shadow/uppercase/buzzword greps across the directory, contrast ratios computed from the token hex values, nine-block overlay comparison of every C-05/C-17 reuse.

**Round-1 verification note.** `mockups/reviews/v5-considered-object-review.md` does not exist in the working tree (`mockups/reviews/` is empty). There was no Round-1 section with BLOCKER/MAJOR findings to verify as fixed; if a Round 1 exists outside this repo, it should be re-attached and this section re-run. Round 2 below is therefore a complete rubric re-run (regressions and new findings included), not a delta review.

## Rubric results

### R1 Completeness — PASS
- All 36 design artifacts present with canonical BRIEF §4 names (s01a–e, s02–s16, s17a–d, s18, s19a–d, components, x1–x6), plus `index.html`, `NOTES.md`, `tokens.css`, `MANIFEST.md`. Directory listing matches the MANIFEST table row for row (36/36 checked ✅).
- `index.html` links every artifact; `components.html` verified to contain C-01…C-19 with every state required by PRD §8 (C-01 idle/focused/listening/submitted; C-05 all six; C-09 and C-15 all ten lifecycle labels/colors per PRD §5; C-17 all four; C-19 home/activity/per-domain). Notes claims (two clocks, beat captions) match file content.
- Note: index places `components.html` after the X-1…X-6 group; BRIEF's inventory order lists C before the X files — MINOR-11.

### R2 PRD conformance — FAIL (2 MAJOR)
- Verified conformant: onboarding 1–5 verbatim BB §11.3 incl. masthead serif (1a only), quiet cards (1b), ~70 % non-interactive C-05 preview (1c), equal-confidence lockup + both CTAs (1d), four starter tiles + ask-else (1e); S-02 two-step OAuth mock with BB §10.7 connection card verbatim; S-03 §7.2 order 1–5 with empty-slot rule honored, C-06 anatomy complete, one C-16 max; S-04 empty state verbatim; S-05 ritual + quoted request + interpretation; S-06 one question, 3 options, "You decide"; S-07 plan card (no grid), grant chip, Continue-only; S-08 nine blocks exactly per §7.5 on White; S-09 "You can leave — I'll notify you when it's done." with no progress theater; S-10 per §7.7 with mandate-effect line and both escapes; S-11 per §7.8 with compliance line, changes log, receipt link, follow-through; S-12 filter row exactly (All · Needs attention · In progress · Completed · 4 domains) + search; S-13 §7.9 order 1–6 with provenance; S-14 §7.10 sections 1–6; S-15 detail + ceremony; S-16 levels 1–5 per BB §9.6 with can/ask pairs; S-17a–d all emphasis blocks; S-18 three C-18 states; S-19a BB §9.9 verbatim + BB §11.8 subjects; X-1…X-6 all §11.1 copies present.
- Beats: A (s05–s11, s13, s15), B (s15, s17b, x6, s19a), C (s17c), D (s17d), E (s03/s12/s18), F (s17a/s16 + assumptions chip in components) — except the routine-authorization sheet, see MAJOR-3.
- Failures: MAJOR-1 (x6 data contradiction), MAJOR-3 (missing standing-mandate sheet); MINOR-1 (s11 timing), MINOR-2 (s17a routine provenance), MINOR-13 ($182 vs $182.00).

### R3 C-05 structural identity — FAIL (1 MAJOR)
- Every reuse (s08, s17b, s17c, s17d, s15, x3 step 2, x5, x6, components) renders all nine blocks in order, marked `data-block="3"…"9"`, with block 6 separated by `a-sep` hairline + extra spacing, identical action-row anatomy, White surface, modal scrim + sheet shadow. Content varies per domain as intended.
- MAJOR-4: block 3's label is not identical across reuses — "Maximum total" (s08, s17b, s17d, x3, x5, components) vs "Total exposure" (s15 C-17, s17c) vs no label with the qualifier folded into the side note (x6). PRD §7.5 says "the label must say 'maximum'" and the structure is identical for connection grants. Also the state-notice insertion point differs: x5 inserts an un-numbered Face ID note between blocks 4 and 5, x6 embeds its rate notice inside block 3. Smallest fix: standardize block 3 to the s08 pattern (a-label "Maximum total" + amount + qualifier; $0 grants render "Maximum total: $0") and render x6's rate notice as an un-numbered line like x5's.

### R4 BB §7 hard rules — PASS with notes
- Literal-hex audit clean: hex values exist only in `tokens.css` (plus prose mentions in NOTES.md); only the two Ink-alpha rgba notations for modal shadow/scrim, used solely on true modal layers. No gradients, no gold, no pure black (Dynamic Island is Ink), no glassmorphism, no blur. Shadows only on sheets/scrim/Face ID prompt. Hairline 1 px borders everywhere; no thick accent stripes. Radii 14/20 with pills confined to chips/buttons/input bar (device 48 pt is hardware). Type system exactly Instrument Sans/Serif + SF Pro native in status bar/LA clock; tabular figures on all money/dates/times (`.num`); sentence case throughout (no `text-transform` anywhere). Photography only on s01a as Oxblood tonal field + BB §8.9 caption; transactional surfaces on White with reduced color.
- Notes: serif on s04 is a documented variation judgment against PRD §13's "onboarding screen 1 only" (flagged, not silent — NOTES §3); acceptable under BRIEF §3's variation latitude, keep flagged. MINOR-9 (s03 24-pt section rhythm vs 32–48), MINOR-10 (sub-14 pt icon-container radii; frequent 9/11/13 px half-steps).

### R5 Voice & copy — PASS with notes
- Copy-verbatim map honored: onboarding 1–5, grocery summary/mandate/exception/completion, travel recommendation/mandate/completion, subscription proactive/mandate/completion, bill response/completion, four notifications, Amex + merchant connection cards, neutral sheet vocabulary — all verbatim, with the [pending partner/legal] marker retained at every block 8 and in the s13 miniature. Failure copy owns the next step and never blames merchants (x4, s18, x1). Sentence case and numerals everywhere; no buzzwords, no exclamation points, no marketing adjectives (greps clean).
- Notes: MINOR-4 (demo meta-copy in s14), MINOR-6 (duplicate "Handled"), MINOR-7 (ellipses), MINOR-1/2/13 (continuity/format slips). The "Protected purchase — covered up to the authorized total" line on the $0 grant/cancellation sheets (s15, s17c) follows the copy map literally but is semantically wrong for a non-purchase grant (PRD's own C-17 enumeration omits protection) — recommend a grant-appropriate variant still carrying the marker at copy-final; MINOR-5-adjacent note, not scored as MAJOR because the pattern, marker, and placement are exactly as briefed.

### R6 Prohibitions — PASS with one note
- No chat-transcript primary surface (s05 is a structured card; bubbles nowhere). No progress narration, no spinners, no streaming states (C-01 "listening" is a labeled state, not theater). No celebration/confetti/gamification. No raw password entry anywhere; merchant mock states "Cannot redeem miles or store your password". Protection copy only within the approved pattern with marker. MINOR-3: the small star glyph beside "You decide" (s06) sits adjacent to the sparkle/AI-iconography shorthand — drop it.

### R7 Accessibility (PRD §12) — PASS with one note
- Contrast computed from tokens: White on Amber 4.8:1, on Brick 7.7:1, on Moss 7.5:1, on Graphite 8.9:1, on Grove 12.2:1; Ink on Parchment 14.4:1; Graphite on Porcelain 8.1:1 / on Parchment 7.1:1; Ink on Stone 10.8:1; Parchment on Oxblood ≈ 7:1; Parchment on Grove ≈ 9.8:1 — all pass for their sizes.
- Every status is label + color (chips always carry text; timeline markers pair with words); the ten lifecycle states are readable without color in components (C-09/C-15). C-05/C-07 actions are 44–52 pt with outcome-and-authority VoiceOver labels ("Delegate: authorize up to $120…, expires tonight", "Cancel the subscription… access continues through September 18"). Dynamic Type: blocks 3/5/6/7 use ≤ 2-line values and every full sheet fits the 852-pt canvas unscrolled (claimed in NOTES §6 and consistent with markup). Icon-only controls carry aria-labels. MINOR-8: Wallet memory-delete affordances are 32 × 32 pt.

### R8 Anti-slop — PASS with notes
Checklist applied per screen; passes: no grid-line decoration, no glass, no gradient stripes, no blob radii, no hand-coded illustration (tonal field + caption per BB §8.9), no uppercase kickers, no crushed tracking, functional text ≥ 11 pt (captions/tag at 11 px floor; card-art micro-text is a hardware miniature), type steps ≥ 1.25× apart, no "01 /" labels, no hero-metric patterns (the 40 pt cap is the PRD-mandated block 3), no nested cards, measure ≤ 80 chars, nothing animated, left-aligned text, deterministic seed everywhere except the x6 contradiction. Notes → MINOR-3 (star), MINOR-5 (exhibit annotations inside the canvas), MINOR-6 (repeated label), MINOR-12 (composite lock screen).

### R9 Brand judgment — PASS
- BB §12.2 decision filter: all ten questions answered "yes" for the collection as built (0 "no" answers; threshold is >2). §12.4 failure modes: beige-minimalism guarded by the one-gesture-per-surface rule, Oxblood photographic field, and tabular-figure confidence; no ChatGPT-with-checkout (every request becomes a persistent object; filters, not transcripts); no Amex overwhelm (equal-confidence lockup only at onboarding/connection/trust moments; Amex otherwise absent from product surfaces).
- §12.3 scorecard at end.

## Findings

### Blockers
None.

### Majors
1. **MAJOR · `x6-price-moved.html` (block 3 notice)** — The sheet states "the total is now $986, $18 lower than the $1,004 you reviewed" while its own outcome line says "The hotel rate for your booking dropped by $180 and remains refundable." Two different deltas on the one surface whose job is "the member always authorizes the current truth"; also mismatches NOTES §5 flag #6 ("$1,184 → higher-total pattern"). Fix: reconcile the arithmetic (e.g., "$986, $180 lower than the $1,166 you reviewed" — or change the outcome line to "$18").
2. **MAJOR · `s19c-la-exception.html` (style block, `.la`)** — The local `.la` rule defines no `border`, so the inline `style="border-color:var(--amber)"` is inert (no border-style/width ⇒ nothing renders). The exception Live Activity surface stays Parchment; PRD §10's "Exception state turns the surface Amber" is delivered only by the inner chip. Fix: add `border:1px solid` to the local `.la` rule so the Amber hairline actually renders.
3. **MAJOR · Missing standing/routine authorization sheet (scenario F beat 4)** — PRD §9.7 step 4 chains the routine offer into a routine C-05 (type: standing, Level 3→4 language), and §7.5 block 7 names "the standing cadence for routines" as a sheet variant. No file renders it: s17a quotes the offer text, s16/components show the C-14 change offer but never the resulting sheet. Fix: add the standing-cadence C-05 as a second canvas in s17a (Duration: "Standing routine — every Wednesday. Ask before protein changes.", Level 3→4 language) or as a C-05 state in components.html.
4. **MAJOR · C-05 block 3 label drift (R3)** — "Maximum total" (s08, s17b, s17d, x3, x5, components) vs "Total exposure" (s15, s17c) vs absent (x6, qualifier carries it). Overlay comparison of the nine blocks fails on the cap block — the one the PRD says must always say "maximum". Fix: standardize every reuse to the s08 pattern (a-label "Maximum total" + amount + qualifier; $0 grants render "Maximum total: $0"); move x6's rate notice to an un-numbered line (same placement convention as x5's Face ID note).

### Minors (each with smallest fix)
1. `s11-completion.html` — "I'll confirm delivery tonight, then file the receipt." contradicts "Delivery Wed, 5:00–6:00 PM" on the same card (beat is Tue, Sep 15, 2:24 PM). Fix: "…on Wednesday evening…".
2. `s17a-groceries.html` routine card — "Formed Oct 5, after your third weekly order": the seeded third weekly order completed Sep 30; deliveries are Wednesdays, so a post-completion routine forms Sep 30 or Oct 7. NOTES §5 repeats the slip. Fix: "Formed Oct 7, after your fourth weekly order" and align NOTES.
3. `s06-clarify.html` — decorative star glyph beside "You decide"; star/sparkle iconography is adjacent to the prohibited AI shorthand (BB §7.10). Fix: remove the icon.
4. `s14-wallet.html` Household — "Can approve up to $200 · display only in demo" leaks demo meta-copy into member-facing UI. Fix: product copy in the row ("Approval rights set by Alex"); move the demo note to the plate caption.
5. `s19b/s19c/s19d` — exhibit annotations rendered inside the device canvas ("State changes only — no animation loops", etc.). Fix: move to `figcaption`.
6. `s11` + components C-08 — "Handled." outcome word paired with chip "Handled" (repeated identical label in one container). Fix: drop the chip on completion surfaces or use the record-state label ("Delivered").
7. `components.html` — "Listening…" (C-01) and "Connecting…" (C-18) use ellipses (BB §6.7). Fix: "Listening" / "Connecting".
8. `s14` privacy & memory — `.del` delete affordances are 32 × 32 pt (below the 44-pt target, BB §7.16). Fix: 44 × 44.
9. `s03-home.html` — section rhythm compressed to 22–24 pt vs the 32–48 pt rule (in-file comment justifies the fold fit). Fix: accept with justification or trim a section to restore 32-pt rhythm.
10. Geometry drift — sub-14 pt radii on small icon containers (`.del` 9, `.up-ic` 10, `.lr-ic` 11, `.row-ic` 12, `.stat-ic` 13) and frequent 9/11/13 px half-steps. Fix: snap icon radii to 14 pt (or circles) and paddings to the 4/8 rhythm.
11. `index.html` — `components.html` listed after the X-1…X-6 group; BRIEF inventory order puts C before the X files. Fix: move it up one group.
12. `s19a-notifications.html` — composite lock screen mixes beats ("now", "8:12 AM", "2:24 PM", "Yesterday" under a single 9:41 PM Sep 12 clock). Fix: caption explicitly as a type catalog or unify the stamps.
13. `s17d-bills.html` — same amount rendered "$182" (sheet) and "$182.00" (Paid row). Fix: "$182" everywhere.
14. Concierge compact-entry glyph inconsistent — "+" in s12/s14/s17 vs an info glyph in s11. Fix: one glyph system-wide.

## BB §12.3 scorecard

| Dimension | Score | Evidence |
|---|---:|---|
| Service | 5 | Owns outcome end-to-end: mandate → handling → proof → follow-through → recourse on every flow |
| Restraint | 4 | One gesture per surface, chips quiet; dents: duplicate outcome label, in-canvas annotations, ellipses |
| Trust | 5 | Caps, will-ask lists, provenance, exception chaining, [pending partner/legal] markers everywhere; dented only by x6's delta contradiction |
| Warmth | 4 | Greeting, "Start with one small thing.", plain steady-state memory; transactional surfaces correctly cooler |
| Premium quality | 4 | Precise tokens, tabular figures, disciplined sheets; grid/radius half-steps and demo meta-copy cost the point |
| Distinctiveness | 4 | Sans + single typographic gesture + cap-as-hero reads recognizably Varenne, not generic fintech |
| Accountability | 5 | Recourse visible on records, handoff with context, failures own the next step, never blame merchants |
| Usefulness | 5 | A-vs-F contrast is visceral: 7 beats → assumptions chip + routine |

**Average: 4.5 / 5** (target ≥ 4 — met).

## Verdict

**FAIL** — 0 blockers, 4 MAJOR findings (x6 delta contradiction; inert Amber border on the exception Live Activity; missing standing/routine authorization sheet; C-05 block 3 label drift). All four are small, localized fixes; the collection is otherwise complete, on-voice, and on-brand, and should pass re-review once the four majors are closed.
```

```acceptance-report
{
  "criteriaSatisfied": [
    {
      "id": "criterion-1",
      "status": "satisfied",
      "evidence": "Row-by-row rubric R1–R9 over all 39 files with 0 blockers, 4 MAJOR and 14 MINOR findings, each with file + section + smallest fix; BB §12.3 scorecard scored (avg 4.5)"
    }
  ],
  "changedFiles": [],
  "testsAddedOrUpdated": [],
  "commandsRun": [
    {
      "command": "grep literal-hex across mockups/v5-considered-object",
      "result": "passed",
      "summary": "Hex values only in tokens.css; rgba only as Ink-alpha modal shadow/scrim"
    },
    {
      "command": "grep gradients/blur/box-shadow/text-transform/buzzwords across collection",
      "result": "passed",
      "summary": "No gradients, no glass, shadows only modal layers, no uppercase transforms, no prohibited phrases"
    },
    {
      "command": "manual inventory check vs MANIFEST.md",
      "result": "passed",
      "summary": "36/36 artifacts + index + NOTES + tokens present with canonical names; component states verified in components.html"
    },
    {
      "command": "manual CSS trace of s19c .la border-color",
      "result": "failed",
      "summary": "border-color set without border-style/width → Amber border never renders (MAJOR-2)"
    }
  ],
  "validationOutput": [
    "R1 PASS (index-order nit), R2 FAIL (2 MAJOR), R3 FAIL (1 MAJOR), R4 PASS w/ notes, R5 PASS w/ notes, R6 PASS w/ note, R7 PASS w/ note, R8 PASS w/ notes, R9 PASS (filter 0 'no'; scorecard 4.5)",
    "Contrast computed from tokens: all used pairs ≥ 4.5:1 at their sizes",
    "Round-1 report file absent from repo (mockups/reviews/ empty) — full rubric re-run performed instead of delta verification"
  ],
  "residualRisks": [
    "Static review only; browser rendering not executable here — supervisor should visually confirm MAJOR-2 (s19c missing Amber border) and the x6 numbers once fixed",
    "Dynamic Type at the largest standard size and 44-pt hit areas are asserted in NOTES/markup but not runtime-verified",
    "If a Round-1 report exists outside this working tree, its BLOCKER/MAJOR items were not verifiable here and should be re-checked against this Round 2 list"
  ],
  "noStagedFiles": true,
  "diffSummary": "Review-only run; no repository files modified. Complete Round-2 review report returned as artifact for mockups/reviews/v5-considered-object-review.md",
  "reviewFindings": [
    "major: x6-price-moved.html block 3 — '$986, $18 lower than $1,004' contradicts 'dropped by $180' on the same sheet; reconcile deltas",
    "major: s19c-la-exception.html .la — inline border-color:var(--amber) is inert (no border-style/width); exception surface does not turn Amber per PRD §10",
    "major: standing/routine authorization sheet (scenario F beat 4, PRD §7.5 block 7 variant) never rendered anywhere in the collection",
    "major: C-05 block 3 label drift across reuses — 'Maximum total' vs 'Total exposure' vs absent (x6); PRD requires the label to say 'maximum' and identical structure",
    "minor: s11 'I'll confirm delivery tonight' vs Wednesday delivery window on same screen",
    "minor: s17a 'Formed Oct 5, after your third weekly order' inconsistent with seeded weekly orders",
    "minor: s06 decorative star icon beside 'You decide' (adjacent to prohibited sparkle/AI shorthand)",
    "minor: s14 Household row leaks 'display only in demo' meta-copy into UI",
    "minor: s19b/c/d exhibit annotations rendered inside the device canvas",
    "minor: s11 + C-08 duplicate 'Handled.' outcome word and status chip in one container",
    "minor: ellipsis labels 'Listening…'/'Connecting…' vs BB §6.7",
    "minor: s14 memory-delete affordances 32×32 pt (below 44-pt target)",
    "minor: s03 22–24 pt section rhythm vs 32–48 pt rule; sub-14 pt icon-container radii and 9/11/13 px half-steps",
    "minor: index.html orders components.html after X-1…X-6; s19a composite lock screen mixes beats; '$182.00' vs '$182' in s17d; concierge-entry glyph inconsistent (+ vs info)"
  ],
  "manualNotes": "Previous-round verification could not be performed: mockups/reviews/ contains no Round-1 file. Verdict FAIL is driven by four localized MAJORs; no blockers. BB §12.2 filter passes (0 'no' answers) and §12.3 averages 4.5/5, so the brand layer is sound — the failures are data-continuity and structural-identity items, all with one-to-three-line fixes."
}
```

VERDICT: FAIL

---

# Round 1

All 41 files are read and every rubric row is verified. Compiling the review.

Key verified facts for the record: literal-hex audit clean (only `tokens.css` carries hex/rgba, all Ink-derived); no JS, no gradients, no `<img>` tags; serif appears only on s01a + s04; the BB §11.6 proactive copy ("$22.99 … It renews Friday") appears nowhere in the collection (grep-verified); s12's filter row uses `overflow:hidden` over ~700 px of non-shrinking pills in a 353 px row; s01a's caption is anchored `bottom:88px` and grows up to ≈137–154 px into the masthead anchored at `bottom:118px`.

The runtime will persist this artifact; returning the complete review file content:

````markdown
# Review — mockups/v5-considered-object/ (round 1)

Reviewer: design review subagent, round 1 · Basis: PRD (authority 1) → Brand Book (2) → BRIEF + ai-slop-checklist (3).
Method: full read of all 41 files (36 artifacts + index.html, NOTES.md, MANIFEST.md, tokens.css); grep audits for literal hex, rgba, JS, gradients, sparkles/celebration, password UI, prohibited voice phrases, and BB-verbatim copy coverage; CSS-metric analysis for at-rest layout (no browser rendering available to this reviewer).

## Round 1

### Verdict summary

FAIL — 3 MAJOR findings (no BLOCKERs). Completeness (R1) and prohibitions (R6) are fully clean; the failures are two at-rest rendering defects on required screens (s12 filter row, s01a masthead collision) and one missing verbatim scenario beat (BB §11.6 proactive card). All fixes are small and localized.

---

### R1 · Completeness — PASS

- Correct: All 36 design artifacts exist with canonical names (s01a–e, s02–s16, s17a–d, s18, s19a–d, components, x1–x6), plus `index.html`, `NOTES.md`, `MANIFEST.md`, `tokens.css`. MANIFEST table matches reality row-for-row; index.html links all 36 artifacts in order plus NOTES/MANIFEST/tokens/components. NOTES.md contains every BRIEF §2 requirement: variation decisions, motion + haptic intent (§7), photography direction, interim wordmark note ("Varenne", no brand narrative), and seven explicit PRD/BB conflict flags (§9).
- Correct: Format compliance — fixed 393 × 852 canvases on a neutral (Parchment) page field, light mode only, zero JavaScript, zero `<img>` tags (no broken images possible), Google Fonts Instrument Sans/Serif with system fallbacks, single shared `tokens.css`.

### R2 · PRD conformance — PASS with one MAJOR

- Correct: Every screen renders its §7 spec. Verified in detail: s01a–e copy verbatim BB §11.3 (serif on 1a masthead only); s02 OAuth mock with Face ID → prefilled identity, card 1005, suggested address, three-line BB §10.7 card; s03 Home in §7.2 order 1–5 with Brick-only attention slot; s04 empty state per spec; s05 quoted raw request + interpretation + "I can take care of that."; s06 C-02 with one question, buttons, "You decide"; s07 plan summary (BB §11.4 rows verbatim), no product grid, Continue-not-Buy; s08 nine blocks exact; s09 "You can leave — I'll notify you when it's done." with zero progress theater; s10 exception per §7.7 with mandate-effect line; s11 compliance line, receipt link, changes log, follow-through; s12 ledger + search + filters; s13 §7.9 order 1–6 with mandate miniature and provenance; s14 §7.10 sections 1–6 with BB §10.7 Amex copy verbatim; s15 detail + C-17 ceremony; s16 levels 1–5 per BB §9.6 with can/ask pairs; s17a–d per §7.11 including cancel/pause/switch/negotiate and the travel three-option C-03 with "Best schedule, remains changeable"; s18 C-18 three states; s19a–d all four notification types (BB §9.9 verbatim, subjects per BB §11.8) and the three LA states; x1–x6 all §11.1 states with verbatim lines.
- Correct: Scenario beats A (s05→s06→s07→s08→s09→s10→s11→s13), B (s17b + x6 hotel-rebook with BB §9.8 copy), D (s17d end-to-end, verbatim), E (s18 + s03/s12 gym), F (routine card s17a, assumptions chip C-02/C-04, level 4 in s14/s16) are all rendered and cross-consistent with the documented two-clock seed.
- MAJOR (F3): Scenario C's origin beat is missing. The BB §11.6 proactive message — "You appear to pay $22.99 each month for Paramount+. It renews Friday. Cancel it?" — appears nowhere in the collection (grep: no "$22.99", "You appear to pay", or "renews Friday" hits). s17c renders only the §11.6 authorization and completion halves; s03's C-16 slot (mobile plan) and s19a's proactive notification (BB §9.9 streaming copy) are different, correctly-sourced beats and do not substitute. BRIEF §6 copy map requires the §11.6 block verbatim; PRD §9.4 opens scenario C with this card. Fix (smallest): add a second small canvas to `s17c-subscriptions.html` showing Home's proactive slot at Thu Sep 10 with the verbatim card, or swap one C-16 exhibit in `components.html` to this copy.

### R3 · C-05 structural identity — PASS (with note)

- Correct: Overlay comparison across all nine C-05 reuses (s08 grocery, s15 C-17, s17b travel, s17c cancel, s17d pay, x3 step 2, x5 declined, x6 re-rendered, components.html) confirms identical anatomy: grab → Varenne brand line → neutral title → one-sentence outcome → block 3 amount (largest text, tabular) → block 4 instrument → block 5 discretion list → block 6 escalation list behind an `a-sep` hairline + extra spacing (BB §7.11 separation honored) → block 7 duration → block 8 protection + disclosure chevron → block 9 secondary/primary actions with Face ID glyph. Blocks carry `data-block="3…9"` markers as claimed in NOTES §6. All sheets sit on White (`--transactional-surface`), no photography, shadows only on the modal layer.
- Note: Block 3's label varies by grant type — "Maximum total" on money sheets, "Total exposure" on the $0 access sheets (s15, s17c), and on x6 the label lives in the side qualifier rather than the label row. This is a consistent internal rule, not an anatomy break; PRD §7.5 itself names the block "Total exposure" while requiring the word "maximum" where money is at stake, and v5 satisfies both intents. No action required; flagging for the overlay record.

### R4 · BB §7 hard rules — PASS with MINORs

- Correct: Literal-hex audit clean — the only hex values in the entire collection are the eleven BB §7.5 tokens in `tokens.css`; the only rgba()s are the Ink-derived modal shadow/scrim, disclosed in NOTES §4 and confined to true modal layers. Semantic aliases all present (PRD §13). No gradients, no gold, no pure black (Dynamic Island is Ink). Type: Instrument Sans everywhere; tabular figures (`tnum` + `.num`) on every money/date/time value checked; sentence case throughout. Radius discipline: 20 cards/sheets, 14 controls, pills only for chips/input bar; nothing exceeds 20 except the 48 pt device hardware corner. Hairline 1 px borders everywhere; the Brick/Amber card borders are 1 px functional state, not decorative accent stripes. Line icons only (1.6–1.8 stroke, consistent joins); domain glyphs render in one system. Photography (warm Oxblood tonal field + BB §8.9 caption) appears on s01a only. Transactional mode on White verified on every C-05/C-07/C-17 instance.
- MINOR (M5): `s04-home-empty.html:14` sets the reassurance line in Instrument Serif. PRD §13 permits the serif "onboarding screen 1 only"; s04 is Home, not onboarding. NOTES §3 discloses this as the variation's second gesture under BB §7.7 "selected onboarding moments" + BRIEF §3's variation clause — a genuine documented tension, not a silent deviation, but the PRD is authority #1. Smallest fix: reset `.reassure` to the sans at the same size/weight (it remains the surface's gesture via scale), or obtain an explicit ruling to keep it.
- MINOR (M10): Section spacing on `s03-home.html` (`​.sec{margin-top:24px}` override) and `s14-wallet.html` sits below the PRD's 32–48 pt band (documented fold-fit rationale in the s03 CSS comment; both surfaces scroll regardless). Fix: restore 32 pt minimum and let the documented scroll handle the fold.
- MINOR (M11): Tab labels are 10.5 px (`tokens.css` `.t-lb`) — below the 11 pt functional-text floor in the anti-slop checklist (native iOS uses 10 pt, but the checklist is the contract here). Fix: 11 px.
- Note: `s01c-limits.html`'s C-05 miniature renders 9–10.5 px text, below the 11 pt floor, but the PRD itself mandates the "~70% scale" miniature — PRD-mandated tension, no designer fault; recommend a footnote in NOTES.

### R5 · Voice & copy — PASS with MINORs

- Correct: Every mapped verbatim string checked against source and matching: onboarding ×5 (BB §11.3), grocery summary/mandate/exception/completion (§11.4), travel recommendation/sheet/completion (§11.5 incl. "$382 under your maximum", "I will watch for schedule changes"), subscription authorization/completion (§11.6), bill response/completion (§11.7), four notification bodies (§9.9), Amex + connection cards (§10.7), exception/acknowledgment/handoff phrases (§6.10, §9.10), x1/x2 §11.1 lines, scenario-F routine offer. Protection lines always retain the visible `[pending partner/legal]` marker (s08, s13, s15, s17b–d, x3, x5, x6, components). All other copy reads in BB §6 voice; sentence case, numerals for money/dates/times; zero hits on prohibited phrases ("unfortunately", "great choice", "happy to help", "as an AI", SaaS buzzwords).
- MINOR (M6): Clock-coherence slips. `s11-completion.html` is captioned Tuesday, Sep 15, 2:24 PM, yet its own Delivery column says "Wed, 5:00–6:00 PM" while the follow-through line says "I'll confirm delivery **tonight**" (delivery is tomorrow evening; s19d's 2:26 PM collapse and s13's Sep 16 6:02 PM verification confirm the intended story). Related: `s09-handling.html` still shows "expires tonight" at Tue 8:16 AM for a mandate s13 records as "expired Sep 15". Fix: "I'll confirm delivery Wednesday evening" on s11; "Authorized $120 · expired this morning · Face ID" on s09.
- MINOR (M7): `s14-wallet.html` renders "display only in demo" as member-facing row copy (a literal reading of the PRD's parenthetical). Fix: move the note to the plate caption.
- MINOR (M12): The protection placeholder "Protected purchase — covered up to the authorized total" also appears on the $0 sheets (s15 C-17 "No payment method involved", s17c "this action cannot spend"), where it is semantically empty. Fix: a grant-appropriate placeholder (e.g., "Account access protected — no payment authority [pending partner/legal]") on $0 instances; keep the marker.
- Note: s17b's duration line "Expires when booked or tonight" is slightly awkward; "Expires tonight if not booked" would be cleaner. Polish only.

### R6 · Prohibitions — PASS

- Correct: No chat-transcript primary surface anywhere (s05 renders a structured object, not a thread). No progress narration, spinners, or loading theater (s09 is state-changes only). No celebration theater or gamification. No gradients/sparkles/glassmorphism. No raw password entry — the only "password" strings are the approved BB §10.7/§6.8 trust lines ("Cannot access your password", "Varenne never receives your American Express password"). Amex appears only at trust moments with equal-confidence lockups (s01d, s02); it never overwhelms the service brand. Authority never expands silently (x3 chains Exception → fresh sheet; s16 changes chain to C-05).
- MINOR (M9): `s06-clarify.html` uses a five-pointed star line icon on the "You decide" escape — sparkle-adjacent iconography under the R6/§7.10 ban. Fix: swap to a neutral glyph (check-in-circle or arrow).

### R7 · Accessibility (PRD §12) — PASS with MINORs

- Correct: Status is always label + color — every chip carries text; timelines pair markers with words; all ten lifecycle states are text-distinguishable in components.html (C-09/C-15, colors per the §5 table: Ink/Grove/Graphite/Amber/Moss/Moss/Brick/Graphite/Stone). C-05/C-07 actions are 44–52 pt targets and carry outcome-and-authority VoiceOver labels ("Delegate: authorize up to $120, expires tonight", "Confirm cod, same price, within the 120 dollar limit"). Icon-only controls carry aria-labels; whole-device role="img" descriptions are substantive. Contrast computed for every pair used: Ink/Graphite on Porcelain/Parchment/White ≈ 7–16:1; White on Amber ≈ 4.85:1, on Brick ≈ 7.7:1, on Moss/Grove/Graphite/Ink ≥ 7:1; Parchment on Oxblood ≈ 7.3:1; Ink on Stone ≈ 10:1 — all pass at their sizes. Dynamic Type: sheets fit without scroll at 393×852 with ≤2-line block values (feasibility argument documented in NOTES §8).
- MAJOR-adjacent accessibility impact is carried by F1/F2 below (clipped filters = unlabeled/absent controls; occluded masthead copy).
- MINOR (M11) covers the 10.5 px tab labels.

### R8 · Anti-slop checklist — FAIL items only via F1/F2

- Correct: No decorative grid backgrounds; no thick accent borders or side stripes; no hairline+shadow on the same card (shadows are modal-only); no gradient anything; radii inside 14–20 with pills only on tags/buttons/input; no SVG mascots/scene illustration (photography = sanctioned tonal block + §8.9 caption); no tracked-uppercase kickers or pill eyebrows; type steps well contrasted (≥1.25×); no icon-tile-over-heading patterns (icons inline); serif only in the two disclosed non-transactional gestures, appropriately sized; no full-sentence display headlines dominating; functional text ≥ 11 pt except the PRD-mandated s01c miniature and the 10.5 px tab labels (M11); exactly the documented type system; no purple/cyan/glow/gradient text; no washed-out gray-on-color; no pure black; no numbered editorial section labels; no icon+heading+text card grids (starter tiles are PRD-mandated buttons in flow); spacing rhythm real (with the M10 exception); no nested cards; no hero-metric layouts; left-aligned text, consistent 20 px gutters; no pulsing dots/carets/marquees/bounce/hover gimmicks; copy clean of repeated-label, em-dash-cadence, buzzword, aphorism, and filler-data tells (seed is deterministic and internally cross-referenced — e.g., $21.97 = 11.99+2.99+6.99, x3's $118.06 Oct 21 completion reconciles with the trim decision).
- MAJOR (F1): `s12-activity.html:10` — `.filters{display:flex;gap:8px;overflow:hidden}` with eight `flex:none` pills (~700 px of content at 12.5 px/600) inside a 353 px row. At rest, roughly "All / Needs attention / In progress" fill the row; "Completed" is partially clipped and the four **domain filters (Groceries, Travel, Subscriptions, Bills) are entirely invisible and unreachable** (hidden overflow, no scroll). PRD §7.9 requires all eight; the checklist forbids clipped content. Fix (smallest): `flex-wrap:wrap` so the row becomes two clean rows (all on the 8-pt grid), or a two-row grid.
- MAJOR (F2): `s01a-life.html:16` — the art-direction caption is anchored `bottom:88px` and grows upward to ≈137–154 px (≈185 characters at 11 px in a 345 px measure = 3–4 lines), colliding with the masthead anchored `bottom:118px` whose last line ("A private concierge for everyday life.") occupies ≈[118, 140]. Text-on-text occlusion of the onboarding sub-line; it also grazes the CTA top. Fix (smallest): raise `.mast` to `bottom:172px` (88 + ~50 caption + ~34 gap), or cut the caption to one short line.
- MINOR (M8): s19b/c/d render designer annotations inside the device canvas ("State changes only — no animation loops", "Exception state turns Amber…", "Collapses for 15 minutes, then clears"). Fix: move to the figcaption plates, as every other screen does.

### R9 · Brand judgment — PASS

- Correct: BB §12.2 decision filter — no question scores "no" more than twice on any surface; the collection removes work (structured objects, receipts, recourse), stays quieter after every addition, keeps authority legible (caps, provenance, $0 states), and keeps Amex accurate and secondary. §12.4 failure modes checked: beige-minimalism drift countered (Oxblood photo field, 40 pt tabular caps, one confident gesture per surface); no ChatGPT-with-checkout (conversation is a front door only); no Amex overwhelm (equal-confidence lockups at trust moments only, per §10.5); no exclusivity theater; failures own the next step (s18, x1, x4).

#### BB §12.3 scorecard

| Dimension | Score | Basis |
|---|---:|---|
| Service | 5 | End-to-end ownership: mandate → handling → proof → recourse on every flow |
| Restraint | 4 | Quiet, one gesture per surface; docked for in-frame annotations and demo-note leak |
| Trust | 5 | Caps never read as charges; provenance, $0 truths, receipts, one-tap reversal |
| Warmth | 4 | Greeting, "You can leave", first-person service voice; never saccharine |
| Premium quality | 4 | Precise rhythm and tabular figures; docked for the two layout defects (F1/F2) |
| Distinctiveness | 4 | Oxblood field + confident sans scale is recognizable; adjacent to quiet-luxury generic risk |
| Accountability | 5 | Recourse always visible; handoff preserves context; failures prepare the next step |
| Usefulness | 5 | Concrete delegation across four domains with visible follow-through |
| **Average** | **4.5** | Passes the ≥ 4 bar |

---

### Findings register

| # | Severity | File · location | Finding | Smallest fix |
|---|---|---|---|---|
| F1 | MAJOR | s12-activity.html:10 (.filters) | Eight non-shrinking filter pills in overflow:hidden 353 px row; four domain filters invisible/unreachable at rest (PRD §7.9) | `flex-wrap:wrap` (two rows) or two-row grid |
| F2 | MAJOR | s01a-life.html:16 (.photo-cap2 vs .mast) | Art-direction caption (bottom:88, ~3–4 lines) overlaps masthead sub-line (bottom:118) — text-on-text occlusion | Raise `.mast` to `bottom:172px`, or caption to one line |
| F3 | MAJOR | collection-wide (s17c / components) | BB §11.6 proactive copy ("You appear to pay $22.99… It renews Friday. Cancel it?") rendered nowhere; scenario C origin beat missing | Add the Sep 10 proactive-card canvas to s17c or one C-16 exhibit |
| M5 | MINOR | s04-home-empty.html:14 | Serif on Home vs PRD §13 "onboarding screen 1 only" (disclosed in NOTES §3) | Sans at same size, or explicit ruling to keep |
| M6 | MINOR | s11-completion.html (follow line, plate) + s09-handling.html (mandate row) | "delivery tonight" vs Wed window on same screen; "expires tonight" stale on Tue morning | "Wednesday evening"; "expired this morning" |
| M7 | MINOR | s14-wallet.html (Household row) | "display only in demo" as member-facing copy | Move to plate caption |
| M8 | MINOR | s19b/c/d | Designer annotations inside the device canvas | Move to figcaption |
| M9 | MINOR | s06-clarify.html (You decide icon) | Star glyph is sparkle-adjacent | Neutral line glyph |
| M10 | MINOR | s03/s14 (.sec 24 px) | Section spacing below the 32–48 band | Restore ≥ 32 pt |
| M11 | MINOR | tokens.css (.t-lb 10.5 px) | Below 11 pt functional-text floor | 11 px |
| M12 | MINOR | s15/s17c ($0 sheets) | "Protected purchase" placeholder semantically empty on no-spend grants | Grant-appropriate placeholder, keep [pending partner/legal] |

### Residual risks / verification notes for the orchestrator

- This review could not execute a browser; F1/F2 rest on CSS geometry (both have wide error margins — F1 overflows even with only the four status filters; F2 overlaps unless the caption is one line, impossible at ~185 chars). Recommend one 393×852 render pass of s01a and s12 to confirm before fixing.
- Deterministic-world coherence is otherwise remarkably tight (cross-screen amounts, dates, levels, connection states, and the x3→Oct 21 $118.06 reconciliation all check out). The s09/s11 clock slips (M6) are the only seed inconsistencies found.
- If M5 is resolved in favor of keeping the s04 serif, record it as an approved PRD §13 exception in NOTES §9 rather than a variation note.

### Verdict

**FAIL** — three MAJOR findings (F1–F3). No BLOCKERs. Completeness, prohibitions, brand judgment, and voice are strong; the scorecard average is 4.5 (≥ 4). The three fixes are localized (one CSS property, one position value, one added canvas) and would move this collection to PASS in a follow-up round.
````

```acceptance-report
{
  "criteriaSatisfied": [
    {
      "id": "criterion-1",
      "status": "satisfied",
      "evidence": "12 numbered findings with severity, file:line, and smallest fix (F1 s12-activity.html:10; F2 s01a-life.html:16; F3 missing BB §11.6 copy; M5–M12), plus rubric-by-rubric R1–R9 findings with pass/fail and the BB §12.3 scorecard at 4.5 average"
    }
  ],
  "changedFiles": [],
  "testsAddedOrUpdated": [],
  "commandsRun": [
    {
      "command": "grep hex/rgba/JS/gradient/sparkle/password/buzzword/verbatim-copy audits over mockups/v5-considered-object/",
      "result": "passed",
      "summary": "Literal-hex clean (tokens.css only); no JS/gradients/img; no prohibited phrases; confirmed BB §11.6 proactive copy absent"
    },
    {
      "command": "Full read of all 41 collection files + PRD + Brand Book + BRIEF + ai-slop-checklist",
      "result": "passed",
      "summary": "R1 inventory 36/36 verified; R3 nine-block overlay verified across all nine C-05 reuses"
    }
  ],
  "validationOutput": [
    "R1 completeness PASS; R2 MAJOR (missing scenario C proactive beat); R3 PASS; R4 PASS w/ minors; R5 PASS w/ minors; R6 PASS w/ one minor; R7 PASS w/ minors; R8 two MAJOR layout defects; R9 PASS (scorecard avg 4.5)",
    "Verdict FAIL: 0 blockers, 3 majors, 9 minors"
  ],
  "residualRisks": [
    "No browser rendering available to reviewer; F1/F2 derive from CSS geometry with wide margins — confirm with one 393×852 render pass of s01a and s12",
    "M5 (serif on s04) needs an explicit PRD §13 ruling; report assumes strictest reading",
    "Report file mockups/reviews/v5-considered-object-review.md must be persisted by the runtime from the returned artifact; reviews/ is currently empty (round 1, no prior rounds to preserve)"
  ],
  "noStagedFiles": true,
  "diffSummary": "No files modified; review-only run. Complete round-1 review returned as the artifact for persistence to mockups/reviews/v5-considered-object-review.md",
  "reviewFindings": [
    "MAJOR: s12-activity.html:10 — filter row overflow:hidden clips the four required domain filters entirely at rest (PRD §7.9)",
    "MAJOR: s01a-life.html:16 — art-direction caption collides with masthead sub-line (text occlusion on onboarding screen 1)",
    "MAJOR: BB §11.6 proactive copy ('$22.99… renews Friday') rendered nowhere; scenario C origin beat missing",
    "MINOR ×9: s04 serif vs PRD §13; s11/s09 clock slips; 'display only in demo' copy leak; s19 in-frame annotations; s06 star glyph; 24px section spacing; 10.5px tab labels; $0-sheet protection placeholder"
  ],
  "manualNotes": "Strengths worth preserving in a fix round: verbatim-copy fidelity, deterministic seed coherence, C-05 structural identity with data-block markers, clean token/hex discipline, and full NOTES/MANIFEST hygiene. All three major fixes are localized."
}
```

VERDICT: FAIL