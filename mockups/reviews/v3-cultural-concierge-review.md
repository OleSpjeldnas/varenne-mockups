<status>
FINAL: FAIL after 2 fix rounds - KNOWN FINDINGS OPEN (see Verification round 2 below) | BB §12.3 scorecard average: 4.25
</status>

## Verification round 2

All evidence gathered. The four Round-2 MAJORs are verifiably fixed, but the C-05 reuse periphery regressed/lapsed (x5, components P7/P8, P19), s14 still lacks the §6.1 Ask entry, and NOTES §8.8 discloses un-remediated at-rest clipping. Composing the verification report.

## Verification round 2

Re-verification of `mockups/v3-cultural-concierge/` after the Round-2 fix wave. Basis: PRD §5–§8, §11, §12; BB §6, §7, §10, §12; `mockups/BRIEF.md`; `mockups/ai-slop-checklist.md`. Prior round = "Round 2" section of `mockups/reviews/v3-cultural-concierge-review.md`. Files, not prior-round claims, are ground truth.

### Round-2 finding fix verification — all four MAJORs FIXED

- **Fixed — MAJOR 1 (pending marker on miniatures).** `s01c-limits.html:69` and `s13-record.html:101` now render `<span class="pending-tag mt4">pending partner/legal</span>` under "Protected purchase — covered up to the authorized total". Grep census: 12 `pending-tag` instances = every rendered protection line (10 full sheets + 2 miniatures) + the index.html footer note.
- **Fixed — MAJOR 2 (Scenario B completion).** `s17b-travel.html` panel 1 renders "Booked." (Moss) + "Your itinerary, seats, fare terms, and receipt are in Activity. I will watch for schedule changes." — character-for-character BB §11.5 (BB:2285–2287) — plus "Authorized $4,800 · paid $4,418 · **$382 under your maximum**", exactly PRD §9.3 beat 5. Caption and NOTES §7 updated; MANIFEST row updated.
- **Fixed — MAJOR 3 (Scenario D verbatim copy).** `s17d-bills.html` panel 3 renders the BB §11.7 concierge response verbatim (BB:2321, character-for-character), the completion verbatim ("Resolved." + BB:2327), the original request quoted, and the two-step authorization chain "Contest the adjustment, do not pay yet" → "Pay the revised bill, $182" matching PRD §9.5 steps 3–5. Payment source ("via Amex ·1005") added to due rows (minor 14 fixed).
- **Fixed — MAJOR 4 (x3 recommendation contradiction).** `x3-cap-breach.html` step 1 now puts the `rec` treatment, the "Recommended" tag, and the aria "Recommended" on the same row ("Remove two premium items, save $14"); the raise-cap option is unstyled. Matches the s10 / components P10 pattern.

Round-2 minors: 5 (s14 last-used + Verified-via-Amex badge), 6 (s12 all 8 filters), 7 (s17a "Scheduled · Oct 7"), 8 ("1 seat left in cabin" + de-duplicated will-ask line), 9 ("·" separator in s19c + P11), 10 (s03 "Aug 29"), 11 (`mt20` defined in tokens.css), 12 (s18 "Connected"), 13 ("under your limit" in s15 and P16), 15 (C-10 merge documented in MANIFEST) — all **fixed**. Minor 16 (one-off display sizes) not consolidated, but NOTES §3 now documents the Route C display scale as deliberate; kept minor.

### New and residual findings

**BLOCKER — B1 (R3/R1/R6): C-05 nine-block identity broken on three reuse surfaces, and MANIFEST overclaims it.**
- `x5-face-id-declined.html` — the sheet renders 8 of 9 blocks: the protection row (block 8) is absent; the Face ID neutral note occupies its slot between duration and actions. The page caption claims "nine blocks unchanged" — false in the file. Sibling `x6-price-moved.html` demonstrates the correct convention (notice inserted, all nine blocks intact, pending-tag at :94). PRD §7.5 invariant ("identical structure…") + §11.1 ("sheet remains"); after "Try again" the member could authorize without ever seeing the protection line. Smallest fix: restore the protection row (with `pending-tag`) after the Face ID note, as x6 does.
- `components.html` P8 (C-05 declined) — same block-8 omission. Same fix.
- `components.html` P7 (C-05 expired) — renders ~5 of 9 blocks (no payment row, no allowed/will-ask pair, no protection). Neither of Round 1's prescribed resolutions was taken: not restored, not re-captioned as a record-style summary with a NOTES entry.
- `MANIFEST.md`, "C-05 structural identity" section — still asserts "Identical nine-block sheet appears in: … `x5` (declined) … plus `components.html` P3–P8". False for three of the listed surfaces; NOTES §8 covers only the C-17 deviation, so these are silent. Smallest fix: restore block 8 in x5 and P8, resolve P7 per Round 1's option (a) or (b), and the MANIFEST sentence becomes true.
- Note on history: Round 2's report claimed x5/P7/P8 held nine blocks — contradicted by its own "ten full-size sheets have it" marker count. The defect appears to predate the latest fix wave; it was never actually repaired.

**MAJOR — M1 (R2/§6.1): `s14-wallet.html` (all three panels) has no compact concierge entry.** PRD §6.1: the concierge entry is "a compact entry button in the navigation bar of Activity **and Wallet**". `s12-activity.html:41` carries it; s14's title rows do not. This was Round 1's M3 (MAJOR), never landed and missed by the Round-2 pass. Smallest fix: copy the `Ask` nav-action into all three Wallet title rows.

**MAJOR — M2 (R4/§7.5, §12): disclosed, un-remediated at-rest clipping on the money surfaces.** NOTES §8.8 records a measured 393×852 render: C-05 sheets taller than the frame (x6 −182 px, x3 P2 −55, s16 P2 −36, x5 −31, s08 −17; components P3/P4 clipped 72/106 px) and fixed-height content windows clipping last sections on 12+ screens, with "no panel splits or sheet resizes were made in this round." PRD §7.5 hard rule: the full mandate readable without scrolling. I could not independently reproduce (no renderer in this environment); I verified the claim is un-remediated in the current files (same fixed geometries, no splits). Treat as a hold until a render pass confirms. Smallest fix: tighten the six C-05 sheets' vertical rhythm first (per NOTES' own plan), then split the worst content panels per §3's continuation pattern.

**MAJOR — M3 (R3): the C-17 "proposed" state renders two different anatomies.** `s15-connection.html` panel 2 carries the protection row (pending-tag at :143); `components.html` P19 — the same component state — does not. MANIFEST now documents the divergence ("protection line carried only on the `s15` sheet"), which satisfies the no-silent-resolution rule and answers Round 2's wording note, but a component catalog cannot render one required state two ways, and the catalog variant is the one missing the trust line. Smallest fix: paste the s15 protection block into P19 and drop the qualifier from MANIFEST.

**MINOR —** `x5-face-id-declined.html` primary button: visible label "Try again" vs aria-label "Delegate: authorize up to one hundred twenty dollars…" — VoiceOver announces a different action (Round 1 m12, still present). Fix: "Try again: authorize up to one hundred twenty dollars, expires tonight."
**MINOR —** 10.5 px functional text (`pending-tag`, `tab-label`, `tag-rec` in tokens.css/s10/s17b) below the 11 px floor (Round 1 m9, still present). Fix: bump to 11 px.
**MINOR —** One-off display sizes (36/32/30/28/26 px) still override the token scale; now documented as Route C intent in NOTES §3, but the scale isn't systematized. Fix (optional): add display tokens rather than inline overrides.
**Note —** s03's "Being handled" C-06 card carries the cap folded into the interpretation ("under $120") rather than as a distinct cap element; §7.2 order-2 content is present, so accepted.

### Rubric re-checks

- **R1 Completeness — PASS.** All 36 canonical artifacts (s01a–e, s02–s16, s17a–d, s18, s19a–d, components, x1–x6) + `index.html` + `NOTES.md` + `MANIFEST.md` + `tokens.css`; every MANIFEST row matches a real file; index links all 36 in inventory order. (MANIFEST's anatomy sentence is B1's false claim, not an inventory error.)
- **R3 C-05 identity — FAIL** (B1, M3). The ten full-size nine-block sheets verified clean: s08 (blocks numbered 1–9 in-source), s16 P2, s17b P3, s17c P2, s17d P2, x3 P2, x6, s15 P2, components P3/P4, plus both miniatures.
- **R4 BB §7 hard rules — PASS on hex/type/shadow/radius; fit at risk (M2).** Literal-hex audit: zero `#rgb`/`rgb()`/`hsl()` outside tokens.css; tokens.css holds exactly the eleven BB §7.5 values plus token-only `color-mix()` tints. Shadows only on true modal layers (`--sheet-shadow`, Face ID card; miniatures explicitly none). No gradients/blur/sparkles/keyframes/`<img>`/lorem (grep). Serif/Oxblood confined to masthead, member quotes, and ink rules; none on any sheet. Line icons 1.6 stroke.
- **R6 Prohibitions — PASS on rendered lines.** No progress narration, spinners, or celebration copy (grep clean); status always label+color; marker present on all 12 rendered protection lines. Coverage gaps on x5/P8/P19 are B1/M3.
- **R8 Anti-slop — PASS.** No tracked-uppercase kickers, icon tiles, nested-card grids, hero metrics, buzzwords, or exclamation copy; findings above are the residue.
- **Spot checks:** s08 nine blocks ✓; components required states — C-01×4, C-02×3, C-03×4, C-05 six states (P7/P8 defective per B1), C-09/C-15 all ten, C-17 four (P19 defective per M3); x5 edge file = B1's primary instance.

### BB §12.3 brand scorecard (1–5)

| Dimension | Score | Basis |
|---|---:|---|
| Service | 4 | Both scenario completions now verbatim end-to-end; Wallet Ask entry still missing (§6.1) |
| Restraint | 5 | Zero theater, narration, or filler across 37 files; audits clean |
| Trust | 4 | Markers on every rendered protection line; but the trust line is absent on x5/P8 and catalog P19 |
| Warmth | 4 | Greeting lockups, member's words in serif; formal exactly where authority requires |
| Premium quality | 4 | Disciplined rhythm and tokens; held at 4 only because the disclosed C-05 at-rest clipping (M2) is scheduled, not yet fixed |
| Distinctiveness | 4 | Oxblood rules, serif quotes, campaign crop — recognizable within hard rules |
| Accountability | 5 | Recourse always visible; §11.7 chain (contest→pay) now fully rendered; handoff preserves context |
| Usefulness | 4 | A-vs-F contrast explicit; steady-state surfaces; Ask gap in Wallet |
| **Average** | **4.25** | ≥ 4 met, contingent on M2 remediation |

Decision filter (BB §12.2): ≤1 "no" — passes. Failure modes (BB §12.4): none observed.

Four Round-2 majors fixed and ten of eleven minors swept — real progress. But the collection cannot pass while the C-05 reuse periphery contradicts its own MANIFEST (B1), the Wallet entry point is missing (M1), the money-sheet fit rule is disclosed-broken (M2), and the C-17 catalog state forks (M3). All fixes remain small and localized.

```acceptance-report
{
  "criteriaSatisfied": [
    {
      "id": "criterion-1",
      "status": "satisfied",
      "evidence": "Every Round-2 BLOCKER/MAJOR verified against current files with line citations (all 4 majors fixed: s01c:69/s13:101 markers, s17b §11.5 + $382 compliance line, s17d panel 3 §11.7 verbatim + contest-then-pay chain, x3 tag+treatment on one row); rubric rows R1/R3/R4/R6/R8 re-run with grep audits; findings carry severity, file, and smallest fix"
    }
  ],
  "changedFiles": [],
  "testsAddedOrUpdated": [],
  "commandsRun": [
    {
      "command": "grep '#hex|rgb(|hsl(' across *.html",
      "result": "passed",
      "summary": "Zero literal colors outside tokens.css; tokens.css contains exactly the eleven BB §7.5 values + color-mix token tints"
    },
    {
      "command": "grep 'pending partner/legal'",
      "result": "passed",
      "summary": "12 pending-tag instances = all rendered protection lines (10 full sheets + 2 miniatures) + index footer; majors 1 fixed"
    },
    {
      "command": "grep gradient|blur|sparkle|congrat|celebrat|img|lorem|buzzwords|progress-narration|text-transform",
      "result": "passed",
      "summary": "R6/R8 prohibitions clean; only an HTML comment matched ('no celebration')"
    },
    {
      "command": "diff verbatim copy vs BB §11.5/§11.7 and PRD §9.3/§9.5",
      "result": "passed",
      "summary": "Scenario B completion sentence, $382 compliance line, §11.7 response and completion, and contest-then-pay scope all character-for-character"
    },
    {
      "command": "C-05 nine-block overlay across 17 sheet instances",
      "result": "failed",
      "summary": "x5 8/9 and components P8 8/9 (protection row absent), P7 ~5/9; MANIFEST claims identical nine-block sheet for all three — blocker B1"
    },
    {
      "command": "grep Ask nav-action in s14 vs s12",
      "result": "failed",
      "summary": "s14 Wallet lacks the §6.1 compact concierge entry in all three panels (s12:41 has it) — major M1"
    }
  ],
  "validationOutput": [
    "Round-2 majors: 4/4 verified fixed; Round-2 minors: 10/11 fixed (type-scale consolidation remains, documented as Route C intent)",
    "R1 PASS · R3 FAIL (B1, M3) · R4 PASS on hex/type/shadow with at-rest-fit hold (M2, self-disclosed in NOTES §8.8, not independently reproduced) · R6 PASS on rendered lines · R8 PASS",
    "BB §12.3 scorecard: Service 4, Restraint 5, Trust 4, Warmth 4, Premium 4, Distinctiveness 4, Accountability 5, Usefulness 4 — average 4.25",
    "VERDICT: FAIL (1 blocker, 3 majors)"
  ],
  "residualRisks": [
    "M2 at-rest clipping numbers come from the collection's own headless-browser audit in NOTES §8.8; this environment has no renderer, so treat the measurements as author-reported until a render pass confirms",
    "Round 2's report asserted x5/P7/P8 held nine-block anatomy while its own marker count contradicted it; future rounds should trust grep/file evidence over prior-round prose",
    "PRD open question 5 (hotel-rebook beat) remains un-mocked by design and is now recorded in NOTES §7",
    "Amex lockup art and protection copy remain partner-pending; nothing here is cleared to ship"
  ],
  "noStagedFiles": true,
  "diffSummary": "Review-only verification run; no files modified. Complete report returned for persistence as the verification-round-2 section of mockups/reviews/v3-cultural-concierge-review.md",
  "reviewFindings": [
    "blocker: x5-face-id-declined.html - C-05 renders 8 of 9 blocks; protection row (block 8) absent, Face ID note occupies its slot, caption falsely claims 'nine blocks unchanged'; fix: restore protection row + pending-tag after the note, as x6 does",
    "blocker: components.html P8 (C-05 declined) - same block-8 omission; fix: restore the protection row",
    "blocker: components.html P7 (C-05 expired) - ~5 of 9 blocks (no payment, allowed/will-ask pair, or protection); fix: restore skeleton at reduced opacity or re-caption as record-style summary AND record in NOTES",
    "blocker: MANIFEST.md 'C-05 structural identity' section - claims identical nine-block sheet for x5 and P3-P8; false for three surfaces; fix: repair the sheets and the sentence becomes true",
    "major: s14-wallet.html all three panels - no compact Ask entry in the nav bar (PRD §6.1 requires it in Activity and Wallet; s12-activity.html:41 has it); fix: add the same nav-action to the Wallet title rows",
    "major: NOTES.md §8.8 + affected sheets - self-reported un-remediated at-rest clipping (x6 -182px, x3 P2 -55, s16 P2 -36, x5 -31, s08 -17; components P3/P4 clipped) violates PRD §7.5 'full mandate readable without scrolling'; not independently reproduced here; fix per NOTES plan: tighten C-05 rhythm, then split worst panels",
    "major: components.html P19 (C-17 proposed) vs s15-connection.html P2 - same component state, two anatomies (protection row only on s15; documented in MANIFEST but still a forked catalog state); fix: add the s15 protection block to P19 and update the MANIFEST qualifier",
    "minor: x5 primary action - visible 'Try again' vs aria 'Delegate: authorize up to one hundred twenty dollars, expires tonight' (mismatched announced action); fix: 'Try again: authorize up to...'",
    "minor: tokens.css/s10/s17b - 10.5px functional text (pending-tag, tab-label, tag-rec) below the 11px floor; fix: bump to 11px",
    "minor: type-scale - one-off display sizes (36/32/30/28/26px) still override the token scale; documented as Route C intent in NOTES §3; optional fix: tokenize the display scale",
    "no missing screens: all 36 artifacts + index + NOTES + MANIFEST + tokens.css present with canonical BRIEF §4 names"
  ],
  "manualNotes": "All four Round-2 MAJORs are genuinely fixed, verified against BB/PRD source strings character-for-character, and ten of eleven minors were swept. The FAIL is driven by the C-05 reuse periphery: x5 and components P7/P8 break the nine-block invariant (and the MANIFEST overclaims it), the Wallet concierge entry required by §6.1 is still missing, NOTES §8.8 discloses un-remediated at-rest clipping on the money surfaces, and the C-17 catalog state forks from its in-flow twin. Round 2's report had asserted R3 PASS for x5/P7/P8 in contradiction with its own pending-marker count, so this is a carried-forward defect, not a fresh regression. Every fix remains localized; recommend one more fix wave (B1, M1, M3 are copy-paste-scale; M2 needs a renderer) then a render-verified final pass."
}
```

VERDICT: FAIL

---

## Verification round 1

All evidence is gathered. Composing the verification report.

## Verification round 1

**Scope.** Verified all four Round 2 MAJOR findings against the current files, re-ran the high-regression rubric rows (R1, R3, R4, R6, R8) with fresh audits, and spot-checked S-08, components.html, and the X- edge files (x3 read in full; x5, x6 read in full as they sit on the R3 fault line). Basis: PRD §2.4, §7.5, §7.10, §8, §11, §12; BB §7.5, §11.5, §11.7, §12.3; BRIEF; ai-slop-checklist.

### 1. Round 2 MAJOR verification — all four fixed

- **MAJOR 1 (pending marker) — FIXED.** `s01c-limits.html:69` and `s13-record.html:101` now carry `<span class="pending-tag mt4">pending partner/legal</span>`. Grep: all 12 "Protected purchase" lines in the collection carry the marker (s01c, s13, s08, s15, s16, s17b, s17c, s17d, x3, x6, components ×2). 12/12.
- **MAJOR 2 (Scenario B completion) — FIXED.** `s17b-travel.html` panel 1 renders "Booked." (Moss), the BB §11.5 sentence **verbatim** (character-checked against BB lines 2285–2287), and "Authorized $4,800 · paid $4,418 · **$382 under your maximum**". MANIFEST row and NOTES §7 updated accordingly.
- **MAJOR 3 (Scenario D copy) — FIXED.** `s17d-bills.html` panel 3 (new) renders the request verbatim, the BB §11.7 concierge response **verbatim** (character-checked against BB line 2321), the two-step chain ("Contest the adjustment, do not pay yet · Aug 27 · no spend · Face ID" → "Pay the revised bill, $182 · Sep 4", with "Nothing was paid while the adjustment was in dispute"), and the completion verbatim ("Resolved." + sentence).
- **MAJOR 4 (x3 recommendation contradiction) — FIXED.** `x3-cap-breach.html` step 1: `rec` treatment (grove border, tint, filled radio) and "Recommended" tag now both on "Remove two premium items, save $14"; the aria-label names the same option. Single recommendation signal, as in s10/P10.

### 2. Regression checks

- **R1 Completeness — PASS.** 36 artifacts with canonical BRIEF §4 names (s01a–e, s02–s16, s17a–d, s18, s19a–d, components, x1–x6) + `index.html` (links all 36 in inventory order + NOTES + MANIFEST) + `NOTES.md` + `MANIFEST.md` + `tokens.css`. Every MANIFEST row matches disk; component-state table matches the 21 built panels.
- **R4 BB §7 hard rules — PASS.** Fresh literal-hex audit: zero `#hex`/`rgb()`/`hsl()` outside `tokens.css`; tokens.css holds exactly the eleven BB §7.5 values (verified against the BB palette table, BB 1080–1090) plus token-only `color-mix()` tints. Shadows confined to modal layers; hairlines throughout; pills only on buttons/chips; line icons at 1.6 stroke; no gradients/blur.
- **R6 Prohibitions — PASS.** No progress narration, no celebration/urgency theater, no sparkles (greps clean; the single "animation" match is the negative annotation "No animation loops" in s19b). No `<script>`, no `<img>`, no password fields, no exclamation-mark copy. Marker present on every rendered protection line (see above).
- **R8 Anti-slop — PASS.** No tracked-uppercase kickers or `text-transform`, no numbered "01 /" labels, no lorem, tabular figures on money/dates/times, no buzzword copy. Residual polish items below.
- **R3 C-05 structural identity — PASS for every live money-mandate sheet; FAIL on the declined state (see findings).** Nine-block anatomy verified block-by-block on: s08, s16 P2, s17b P3, s17c P2, s17d P2, x3 P2, x6, s01c mini, s13 mini, components P3/P4 — all on White, all with protection + marker. x6 demonstrates the correct state-notice pattern (notice **inserted** between blocks 3 and 4, anatomy intact).

### 3. Spot-checks

- **S-08:** nine blocks exactly per PRD §7.5 in order, cap framing "A cap, not a charge," payment row, separated allowed/will-ask, duration, protection + marker + disclosure chevron, Edit/Delegate with outcome aria-label. Clean.
- **components.html:** 21 panels; C-05 renders all six required states (PRD §8); C-09/C-15 all ten lifecycle states with label+color; C-11 four states in BB §10.7 can/cannot/last-used format; C-14 levels 1–5 + changing; C-18 three states. C-10's mixed-variant merge is now stated in MANIFEST (satisfies Round 2 minor 15). Content defects on P7/P8/P19 under findings.
- **X- files:** x3 both steps correct and the fix holds; x6 exemplary; x5 carries the MAJOR below.

### Findings

- **MAJOR — `x5-face-id-declined.html` + `components.html` P8 (declined state): block 8 (protection) is deleted, and two self-descriptions claim otherwise.** x5 renders 8 of 9 blocks — the neutral Face ID note sits where block 8 belongs and the protection line is gone; P8 mirrors it. x5's own caption claims "nine blocks unchanged" (false), and `MANIFEST.md:73–75` claims the "Identical nine-block sheet appears in … `x5` (declined) … plus `components.html` P3–P8" (false for x5 and P8 at 8/9, and for P7 at ~5 blocks; P6 "confirmed" is also a collapsed receipt, not a nine-block sheet). This is the unfixed remnant of Round 1 blocker B1(a) — the Round 1→Round 2 fix wave failed to spawn, and Round 2's "Correct" bullet ("all C-05/C-07 sheets … mandated nine-block order") mis-cleared it. Contrast x6, which inserts its state notice and keeps all nine blocks. T3/PRD §7.5 requires structural identity; PRD §2.4 requires the marker on protection lines in internal builds; and the declined sheet is a live surface whose primary action re-attempts a $120 mandate without the protection disclosure. **Smallest fix:** in x5 and P8, render the Face ID note as an inserted row between blocks 7 and 8 (x6 pattern) and restore block 8 with its `pending-tag`; the caption and MANIFEST claims then become true. (Alternative: keep the deviation but correct the x5 caption and scope the MANIFEST sentence to live-mandate states, and log it in NOTES §8.)
- **MINOR — `components.html` P7 (C-05 expired):** collapsed expired summary (~5 blocks). Design-defensible for a lapsed mandate ("Prepare again" opens a new sheet; PRD §11.1 frames expiry as record-style), but the MANIFEST "P3–P8" claim overstates it. Fix: scope the MANIFEST sentence (P3/P4 overlay-identical; P6 collapses per BB §7.14; P7 is the lapsed summary) or restore the skeleton at reduced opacity.
- **MINOR — C-17 asymmetry:** `s15-connection.html` P2 carries the protection line; `components.html` P19 does not (7 vs 8 blocks; both lack the payment slot). Now explicitly documented (MANIFEST: "protection line carried only on the `s15` sheet"; NOTES §8.7 flags the T3-vs-§7.10 conflict), so the no-silent-resolution rule is satisfied — but the component library's reference panel and the in-flow render of the same state still disagree. Fix: add the protection block to P19 to match s15.
- **MINOR — undefined `mt20`:** used at `s16:50`, `s17a:42`, `s17b:53/149/183`, `s17c:49`, `s17d:50` but never defined in tokens.css (only mt4/8/12/16/24/32), so intended top margins silently drop. Round 2's minor 11 was fixed only in s04. Fix: add `.mt20 { margin-top: 20px; }` to tokens.css helpers.
- **MINOR — residuals carried from Round 2 (non-gating, not required by this wave):** type-scale drift (one-off 36/32/30/28/26 px overrides vs d1/d2/h1/h2); 10.5 px functional text (`.tab-label`, `.pending-tag`, `.step-labels`) below the 11 px floor; s13 nested hairline-in-hairline card; 36 px `.act` pills in s17d below the 44 pt general-target guidance.

### BB §12.3 scorecard (1–5)

| Dimension | Score | Basis |
|---|---:|---|
| Service | 5 | Travel and bill scenarios now complete end-to-end: verbatim completions, chained contest-then-pay authorization, schedule-change watch |
| Restraint | 5 | No theater, narration, or filler anywhere in 39 files; motion described as state changes only |
| Trust | 4 | Markers 12/12 on live sheets; docked for the protection line dropping out of the declined state (x5/P8) and the C-17 asymmetry |
| Warmth | 4 | Greeting lockups, member-voice serif quotes, "Start with one small thing."; formal exactly where authority demands |
| Premium quality | 4 | Precise rhythm, tabular figures, hairlines; docked for undefined `mt20` dropping spacing in 7 spots and residual type-scale drift |
| Distinctiveness | 4 | Oxblood rules, serif member voice, campaign crop — recognizable Route C within hard rules |
| Accountability | 5 | Recourse always visible, failure voice verbatim, handoff preserves context, "Nothing was paid while the adjustment was in dispute" |
| Usefulness | 4 | A-vs-F atrophy contrast explicit; scenario D record now teaches the two-step pattern |
| **Average** | **4.38** | ≥ 4 target met |

### Residual risks

- Static files cannot be screenshot-rendered here; at-rest fit at 393×852 was judged from CSS geometry, not pixels — a browser render pass of the multi-panel screens is still advisable before sign-off.
- Protection copy and Amex lockup remain partner-pending by design; nothing here is cleared to ship (NOTES §8.4–8.5).
- PRD open question 5 (hotel-rebook beat) remains open; the omission is now recorded in NOTES §7.

**Bottom line.** The fix wave did its job: all four Round 2 MAJORs are verifiably fixed, most minors were swept, and no fixed item regressed. One MAJOR remains on the R3 row — the declined-state sheet drops the protection block while both the x5 caption and the MANIFEST claim the nine-block anatomy is intact — a one-file-pair fix (restore block 8, x6-style) away from passing.

VERDICT: FAIL

```acceptance-report
{
  "criteriaSatisfied": [
    {
      "id": "criterion-1",
      "status": "satisfied",
      "evidence": "Findings carry severity, file:line, and smallest fix: 4/4 Round 2 MAJORs verified fixed with verbatim copy checks (s01c:69, s13:101, s17b P1, s17d P3, x3 step 1); 1 MAJOR residual on R3 (x5 + components P8 declined state drops protection block while x5 caption and MANIFEST:73-75 claim nine blocks intact); 4 MINORs (P7 MANIFEST scoping, C-17 P19 asymmetry, undefined mt20 in 7 files, carried polish residuals)"
    }
  ],
  "changedFiles": [],
  "testsAddedOrUpdated": [],
  "commandsRun": [
    {
      "command": "grep literal-hex audit (#hex, rgb(, hsl() across *.html)",
      "result": "passed",
      "summary": "Zero literal colors outside tokens.css; tokens.css contains exactly the eleven BB §7.5 hexes (checked against BB palette table) plus color-mix() token derivations"
    },
    {
      "command": "grep 'Protected purchase' + 'pending partner/legal'",
      "result": "passed",
      "summary": "All 12 protection lines carry the [pending partner/legal] marker, including the two Round-2 offenders s01c:69 and s13:101 — MAJOR 1 fixed"
    },
    {
      "command": "verbatim copy check vs Brand book (§11.5 line 2285-2287, §11.7 line 2321)",
      "result": "passed",
      "summary": "s17b travel completion and $382 compliance line, s17d response + 'Resolved.' completion + two-step contest-then-pay chain all character-exact — MAJORs 2 and 3 fixed"
    },
    {
      "command": "grep prohibitions (gradient/blur/sparkle/animation/congratulations/scripts/img/password/lorem/exclamation/tracked-uppercase)",
      "result": "passed",
      "summary": "No prohibited patterns; single 'animation' match is the negative annotation 'No animation loops' in s19b; R6 and R8 sweeps clean"
    },
    {
      "command": "R3 nine-block overlay comparison across 15 C-05 renders",
      "result": "failed",
      "summary": "Live mandate sheets (s08, s16 P2, s17b P3, s17c P2, s17d P2, x3 P2, x6, s01c, s13, P3, P4) all hold nine blocks; x5 and components P8 render 8/9 with block 8 (protection) deleted while x5's caption and MANIFEST claim nine blocks — MAJOR residual"
    }
  ],
  "validationOutput": [
    "Round 2 MAJOR verification: 4/4 fixed (marker 12/12; Scenario B completion verbatim + $382 line; Scenario D response/completion/two-step chain verbatim; x3 single recommendation signal)",
    "R1 PASS (36 artifacts + index + NOTES + MANIFEST + tokens.css, canonical names, rows match disk)",
    "R3 PASS on all live mandate sheets; FAIL on declined state (x5/P8, 8 of 9, false nine-block claims in x5 caption and MANIFEST:73-75)",
    "R4 PASS (hex audit clean, eleven §7.5 values only, shadows modal-only, hairlines, pills, 1.6 stroke)",
    "R6 PASS (no narration/celebration/sparkles; marker on every rendered protection line; no scripts/img/passwords)",
    "R8 PASS (no kickers/numbered labels/lorem/buzzwords; tabular figures), residual polish minors",
    "Spot-checks: S-08 nine blocks exact; components 21 panels with all six C-05 states and ten C-09/C-15 states; x3/x5/x6 read in full",
    "BB §12.3 average 4.38 (target ≥4 met)"
  ],
  "residualRisks": [
    "Declined-state protection drop (x5, components P8) is one fix away: insert the Face ID note between blocks 7 and 8 x6-style and restore block 8 with pending-tag, or document the deviation and correct the two false claims",
    "MANIFEST C-05-identity sentence also overstates P6 (confirmed collapse) and P7 (expired summary); scope it to live-mandate states",
    "Static review only: at-rest 393x852 fit judged from CSS geometry; a browser render pass of multi-panel screens is still advisable",
    "Protection copy and Amex lockup remain partner-pending by design; nothing is cleared to ship",
    "Undefined .mt20 class silently drops intended top margins in 7 files (s16, s17a, s17b x3, s17c, s17d)"
  ],
  "noStagedFiles": true,
  "diffSummary": "Review-only verification run; no files modified. Full report returned for persistence per the round protocol.",
  "reviewFindings": [
    "major: x5-face-id-declined.html (~lines 96-106) + components.html P8 (declined) - block 8 (protection + pending marker) deleted in the declined state; x5 caption claims 'nine blocks unchanged' and MANIFEST:73-75 claims x5 and P3-P8 render the identical nine-block sheet - both false; smallest fix: render the Face ID note as an inserted row between blocks 7 and 8 (x6 pattern) and restore block 8 with pending-tag in both files (or correct the caption, scope the MANIFEST claim, and log the deviation in NOTES §8)",
    "minor: MANIFEST.md:73-75 - nine-block claim also overstates components P6 (collapsed receipt per BB §7.14) and P7 (expired lapsed summary, ~5 blocks); scope the sentence to live-mandate states",
    "minor: components.html P19 (C-17 proposed) lacks the protection block that s15-connection.html P2 carries - same component state, two anatomies; deviation is documented (MANIFEST + NOTES §8.7) but P19 should match s15",
    "minor: tokens.css - .mt20 used in 7 places (s16:50, s17a:42, s17b:53/149/183, s17c:49, s17d:50) but never defined; add .mt20 { margin-top:20px }",
    "minor: carried polish residuals from Round 2 (non-gating) - type-scale drift (one-off 36/32/30/28/26px overrides), 10.5px functional text below the 11px floor (.tab-label/.pending-tag/.step-labels), s13 nested hairline-in-hairline card, 36px .act pills in s17d",
    "no blockers; all four Round 2 MAJOR findings verified fixed"
  ],
  "manualNotes": "The post-Round-2 fix wave performed well: all four MAJORs are verifiably fixed (verbatim copy character-checked against the brand book), and 11 of the 16 Round 2 minors were also swept (s03 date, s04 spacing, s12 filters, s14 badge + last-used, s17a routine chip, s17b copy, s17d payment source, s19c separator, s18 chip, s15 phrasing, P14 MANIFEST merge). No fix regressed R1/R4/R6/R8, and the live money-mandate C-05 family overlays clean. The single gating MAJOR is a pre-existing latent defect, not a regression: the declined-state sheet deletes the protection block, and Round 2 mis-cleared it as 'nine-block order' while the files and their own captions contradict that claim. One localized fix (restore block 8 in x5 and P8, or true-up the two false claims and document the deviation) plus the MANIFEST scoping puts this collection in pass condition; everything else is polish."
}
```

---

# Round 2 (current state)

I have now read every artifact in the collection, all reference documents, and run the audits. Here is the complete review.

# Review — mockups/v3-cultural-concierge (Round 2)

```
## Round 2

Re-review of mockups/v3-cultural-concierge/ against PRD_Private_Concierge_App.md, Brand_and_Positioning_Book.md,
mockups/BRIEF.md, and mockups/ai-slop-checklist.md.

Previous-round verification: no Round 1 report exists at mockups/reviews/v3-cultural-concierge-review.md
(the reviews/ directory is empty), so there were no recorded BLOCKER/MAJOR findings to verify as fixed.
The full rubric (R1–R9) was therefore re-run from scratch against the current files. This file starts the
report history; Round 1 (where it existed) was evidently not persisted to the repo.

### Review

**Correct** — verified from the files, not assumed:

- **R1 Completeness — PASS.** All 36 canonical artifacts exist with BRIEF §4 names (s01a–e, s02–s16, s17a–d,
  s18, s19a–d, components, x1–x6) plus index.html, NOTES.md, MANIFEST.md, tokens.css. Every MANIFEST row matches
  a real file; index.html links every artifact in inventory order. MANIFEST's component-state table matches what
  components.html actually renders (21 panels, P1–P21).
- **R4 BB §7.5 hard rules — PASS.** Literal-hex audit clean: zero `#rgb`/`rgb()`/`hsl()` literals outside
  tokens.css; tokens.css contains exactly the eleven BB §7.5 values plus token-only `color-mix()` tints. Shadows
  appear only on true modal layers (.sheet, the Face ID modal). Hairline borders throughout; radii within 14–20
  for cards (full-pill only for chips/buttons/input pill); line icons at 1.6 stroke; no gradients/blur/glass/
  sparkles (grep-verified); photography (tonal block + §8.9 art-direction caption) only on s01a, s04, and lock
  screens. Instrument Serif confined to the s01a masthead and member-quote blocks; no serif or Oxblood on any
  C-05/C-07/C-08 surface. All C-05/C-07 sheets are on White with the mandated nine-block order.
- **R2 core conformance is strong**: onboarding copy verbatim BB §11.3 on all five screens; s02 renders the exact
  BB §10.7 Amex three-line card plus Face ID OAuth mock and address confirmation; s03 renders §7.2 order 1–5
  across two panels with no Amber outside the attention slot; s05/s06 carry the responsibility-transfer ritual,
  quoted request, one-question card, and "You decide" escape; s07 is a plan summary with "Continue" (never
  "Buy"); s08 is the nine-block C-05 with the exact PRD §12 VoiceOver example on Delegate; s09/s10/s11 render
  T6 handling, the §7.7 exception, and the §7.8 compliance line verbatim; s13 renders §7.9 order 1–6 across two
  panels including grant provenance and always-visible recourse; s16 renders C-13/C-14 with levels 1–5 per
  BB §9.6 and chains changes through C-05; s19a carries all four notification bodies verbatim BB §9.9 with
  subjects per §11.8; x1/x2/x4/x5/x6 each carry their §11.1 headline copy verbatim and the required recovery
  action; grocery flow (§11.4) is verbatim end-to-end; subscription flow (§11.6) is verbatim including the
  "Keep it / Cancel subscription" buttons.
- **R7 Accessibility — PASS.** All C-05/C-07 primary/secondary actions are 52–60 pt; exception rows 60 pt;
  outcome-style aria-labels present on s08, s10, x3, x5, x6, s16, s17b, s17c, s17d; every status is label+color
  (C-09/C-15 render all ten lifecycle states with labels); sheet blocks are flowing text with no fixed heights;
  contrast pairs used are Graphite-on-Porcelain/Parchment/White (≈8.1/7.2/8.9:1), White-on-Grove (≈12:1),
  Oxblood masthead on Porcelain (≈8.1:1), amber tag text on white ≈4.8:1.
- **R8 Anti-slop — largely clean**: no tracked-uppercase kickers, no icon tiles above headings, no nested-card
  grids, no hero metrics, no gradient/glow/blob shapes, no marketing adjectives, no lorem (grep-verified), no
  JS at all. Headings have more space above than below; text left-aligned; money/dates/times in tabular figures.
- **R9 Brand judgment — decision filter passes (≤1 "no" of 10); no beige-minimalism drift (Route C accents,
  campaign crop, serif quotes), no ChatGPT-with-checkout (every request becomes a structured record), no Amex
  overwhelm (Amex only at trust moments, typographic lockup only). Scorecard below averages 4.25.

**Blocker** — none.

**Major findings** (each must be fixed before this collection can pass):

1. **[R6] Missing `[pending partner/legal]` marker on protection lines in the two C-05 miniatures.**
   - `s01c-limits.html` (~line 67) and `s13-record.html` (~line 99) render "Protected purchase — covered up to
     the authorized total" without the marker. PRD §2.4 and BRIEF §6 require the marker visible on every
     protection line in internal builds; all ten full-size sheets have it (`.pending-tag`), so these two are
     omissions, not a design decision.
   - Smallest fix: append the same `<span class="pending-tag mt4">pending partner/legal</span>` used on the
     full sheets (sizer can match the miniature scale).

2. **[R2/R5] Scenario B completion is never rendered.**
   - BB §11.5 completion "Booked. Your itinerary, seats, fare terms, and receipt are in Activity. I will watch
     for schedule changes." and the compliance line "$382 under your maximum" (PRD §9.3 beat 5, BRIEF §5 seed
     beats and §6 copy map) appear nowhere. s17b panel 1 shows only the follow-through sentence and "$4,418
     paid"; grep confirms no "382", no "itinerary, seats", no travel C-08 anywhere in the collection.
   - Smallest fix: extend the s17b panel-1 itinerary card with an outcome row "Booked." (Moss), the verbatim
     BB §11.5 sentence, and a cap-vs-final line (e.g., "Authorized $4,800 · paid $4,418 · $382 under your
     maximum").

3. **[R2/R5] Scenario D resolution copy is not rendered as specified.**
   - BB §11.7's concierge response ("The bill is $164 above your recent average. Most of the increase is a
     one-time adjustment. I can request an explanation before payment or pay it now and dispute the adjustment
     separately. I recommend requesting the explanation first.") and the completion sentence ("Resolved. The
     provider removed the $96 adjustment. Your revised bill is $182 and is due September 4.") exist only as a
     paraphrase on s17d ("$164 above your recent average. The provider removed the $96 adjustment. Revised bill
     $182, paid September 4."). The lightweight no-spend authorization (scope "contest the adjustment, do not
     pay yet", PRD §9.5 step 3) is absent entirely. BRIEF §6 lists BB §11.7 in the copy-verbatim map.
   - Smallest fix: in s17d, render the "Resolved together" card as an expandable detail containing the verbatim
     response and completion sentence, and add one line acknowledging the two-step authorization chain
     (contest → pay).

4. **[R2/R8] x3-cap-breach.html step 1 shows contradictory recommendation signals.**
   - The "Recommended" tag sits on "Remove two premium items, save $14" while the `.rec` visual treatment
     (grove border, tint, filled radio) is applied to "Raise the cap to $140". Two options simultaneously claim
     the recommendation on a consequential decision surface — PRD §7.7 requires the recommended option marked,
     BB §6.6 one clear recommendation. (Compare s10 and components P10, which apply both signals to one option.)
   - Smallest fix: move the `rec` class to the tagged option (or the tag to the styled option) so tag and
     treatment land on the same row.

**Minor findings** (polish; fix before final):

5. `s14-wallet.html` — the connections section (§7.10.3) omits "Last used" (spec says "exactly in the BB §10.7
   format: merchant, can/cannot lines, last used"), and the identity section omits the "verified via Amex"
   badge (§7.10.2); the unused `.badge` style at ~line 14 shows the badge was intended. Fix: add last-used to
   both connection rows and the badge beside "Alex Morgan".
6. `s12-activity.html` — filter row renders 6 of the 8 §7.9 filters; Subscriptions and Bills are demoted to an
   ellipsis caption. Fix: render all eight chips (wrapped) instead of the caption.
7. `s17a-groceries.html` — "This week" row is "Ready for your approval" while the header reads "Level 4 ·
   routine" and the routine card says it asks only about protein changes; a standing routine shouldn't pend
   approval. Fix: change the chip to "Scheduled · Oct 7" or show an exception-only ask.
8. `s17b-travel.html` — garbled copy "Sold to 1 seat in cabin" (presumably "1 seat left in cabin"); and the
   travel sheet duplicates "Ask before" inside the "Will ask before" block. Fix: reword the unavailable line;
   change the will-ask line to "Changing the airline, cabin, dates, or total."
9. `s19c-la-exception.html` + components P11 — compressed options read "Cod, same price or chicken, save $14"
   without a separator. Fix: "Cod, same price · or chicken, save $14".
10. `s03-home.html` — "Electricity bill · Resolved · $96 removed" dated Sep 1 conflicts with the NOTES
    deterministic timeline (adjustment removed Aug 29; revised bill paid Sep 4). Fix: date it Aug 29 or show the
    Sep 4 "Paid $182" completion row instead.
11. `s04-home-empty.html` — class `mt20` is not defined in tokens.css (only mt16/mt24), so the "Start with one
    small thing." line loses its intended spacing. Fix: use mt24 or define mt20.
12. `s18-handoff.html` panel 2 — captioned "connected" but the chip says "Connecting" while a 2:14 call timer
    runs; states are mixed. Fix: chip "Connected" (pure Connecting already lives in components P21).
13. `s15-connection.html` — the Whole Foods capability line copies BB's Walmart example verbatim ("place
    grocery orders under $150"), conflicting with the seeded $120 cap and "under your limit" phrasing used
    everywhere else. Fix: "under your limit" or "$120".
14. `s17d-bills.html` — due rows omit payment source (§7.11 bills emphasis: amount, due date, autopay status,
    payment source). Fix: add "via Amex ·1005" to the row subs.
15. `components.html` P14 — C-10 renders only 2 of the 4 required with/without exception × follow-through
    states (PRD §8). Fix: add the two mixed variants or state the merge in MANIFEST.
16. Type-scale drift — one-off display sizes (36/34/32/30/28/26/24/22) override the d1/d2/h1/h2 scale on nearly
    every screen-context heading; the slop checklist asks for fewer sizes, more contrast. Fix: consolidate to
    the token scale.

**Notes** (observations, no severity):

- R3 overlay check: the true C-05s (s08, s17b, s17c, s17d, s16, x3, x5, x6, components P3/P4/P7/P8) hold the
  nine-block anatomy identically (labels, order, White surface). The C-17 sheets (s15 P2, components P19) omit
  the payment block and rename block 3 to "Cost of connecting" — defensible because PRD §7.10's own C-17
  enumeration lists fewer blocks, but MANIFEST's "same anatomy" claim overstates it; reconcile the wording.
- Scenario B beat 6 (hotel-rate rebook) is absent; PRD open question 5 explicitly leaves it open, and BRIEF's
  required-beat list omits it — acceptable, but state the omission in NOTES.md.
- Unavailable option cards use 0.68–0.72 opacity, dropping text-secondary below 4.5:1; disabled-state
  exemptions arguably apply, but keep the "Unavailable" label at full contrast.
- s12 filter chips are ~36 pt tall (below the 44-pt HIG target); PRD §12's hard 44-pt rule is scoped to
  C-05/C-07 actions, so this is a note only.
- NOTES.md is exemplary: deterministic timeline, six conflict flags (all real, none silently resolved), motion
  and haptic intent per screen.

### Verdict

**FAIL** — no blockers, but four MAJOR findings (1–4 above) must be resolved: two protection-marker omissions,
the missing scenario B and D completion copy, and the contradictory recommendation in x3. Everything else is
polish (5–16).

### BB §12.3 brand scorecard (1–5)

| Dimension | Score | Basis |
|---|---:|---|
| Service | 4 | End-to-end delegation and proof everywhere; travel/bill completion beats missing keeps it from 5 |
| Restraint | 5 | No theater, no narration, no filler anywhere in 37 files |
| Trust | 4 | Caps/provenance/recourse exemplary; pending-marker omissions are a trust-copy compliance slip |
| Warmth | 4 | Greeting lockups, member's words in serif; formal exactly where it should be |
| Premium quality | 4 | Precise rhythm and typography; one-off sizes and a few garbled copy lines |
| Distinctiveness | 4 | Oxblood rules, serif quotes, campaign crop — recognizable without breaking hard rules |
| Accountability | 5 | Recourse always visible, failure voice verbatim, handoff preserves context |
| Usefulness | 4 | Scenario A-vs-F contrast explicit; steady-state chip and routine surfaces |
| **Average** | **4.25** | ≥ 4 target met |

Decision filter (BB §12.2): 0–1 "no" of 10 — passes. Failure modes (BB §12.4): none observed.
```

```acceptance-report
{
  "criteriaSatisfied": [
    {
      "id": "criterion-1",
      "status": "satisfied",
      "evidence": "Full rubric R1–R9 re-run over all 39 files in mockups/v3-cultural-concierge/ plus PRD, BB, BRIEF, ai-slop-checklist; findings carry severity, file, line-approximate location, and smallest fix"
    }
  ],
  "changedFiles": [],
  "testsAddedOrUpdated": [],
  "commandsRun": [
    {
      "command": "grep literal-hex audit (#hex, rgb(, hsl() outside tokens.css)",
      "result": "passed",
      "summary": "Zero literal colors outside tokens.css; tokens.css contains exactly the eleven BB §7.5 values"
    },
    {
      "command": "grep prohibited-pattern audit (gradient/blur/sparkles/uppercase/animation/buzzwords/password-entry/img/lorem)",
      "result": "passed",
      "summary": "No gradients, blur, sparkles, keyframes, password fields, <img>, or lorem; matches were false positives (width:100%) or negative statements"
    },
    {
      "command": "grep copy-verbatim audit (§11.5 completion, §11.7 response/completion, $382, pending marker)",
      "result": "failed",
      "summary": "Travel completion and bill-resolution copy absent; [pending partner/legal] marker missing on s01c and s13 miniatures — source of MAJOR findings 1–3"
    },
    {
      "command": "manual contrast computation on used pairs",
      "result": "passed",
      "summary": "Graphite/Porcelain 8.1:1, Graphite/White 8.9:1, White/Grove 12.1:1, Oxblood/Porcelain 8.1:1, amber tag/white 4.8:1; only disabled-state cards fall below 4.5"
    }
  ],
  "validationOutput": [
    "R1 PASS (36 canonical artifacts + index + NOTES + MANIFEST, rows match disk)",
    "R2/R5 FAIL (scenario B completion, scenario D copy, x3 recommendation contradiction)",
    "R3 PASS with C-17 note (nine-block identity holds across all true C-05 reuses)",
    "R4 PASS (hex/type/rhythm/radius/hairline/shadow/icon/photography/transactional-White)",
    "R6 FAIL (pending partner/legal marker missing on two miniature protection lines)",
    "R7 PASS (targets, aria outcome labels, label+color, Dynamic Type feasibility)",
    "R8 PASS minus three minor copy/consistency items",
    "R9 PASS (decision filter ≤1 no; scorecard average 4.25; no failure modes)"
  ],
  "residualRisks": [
    "Round 1 report was never persisted to mockups/reviews/, so prior-round fix verification could not be performed; fixes for the four MAJORs should be re-reviewed in round 3",
    "PRD open question 5 (hotel-rebook beat) left unresolved; omission should be recorded in NOTES.md",
    "Amex lockup art and protection copy remain partner-pending by design; nothing here is cleared to ship"
  ],
  "noStagedFiles": true,
  "diffSummary": "Review only; no files modified. Report returned in full for persistence to mockups/reviews/v3-cultural-concierge-review.md",
  "reviewFindings": [
    "major: s01c-limits.html:67 and s13-record.html:99 - protection line rendered without the required [pending partner/legal] marker (PRD §2.4, BRIEF §6)",
    "major: collection-wide - BB §11.5 travel completion ('Booked. Your itinerary...') and '$382 under your maximum' compliance line never rendered (s17b has only the follow-through sentence)",
    "major: s17d-bills.html:83 - BB §11.7 response and 'Resolved.' completion only paraphrased; scenario D lightweight authorization (contest, do not pay yet) absent",
    "major: x3-cap-breach.html step 1 - 'Recommended' tag and .rec visual treatment applied to two different options, contradictory recommendation signals",
    "minor: s14-wallet.html - connection rows missing 'Last used' (BB §10.7 format) and identity missing 'verified via Amex' badge (.badge style defined but unused)",
    "minor: s12-activity.html - filter row shows 6 of 8 §7.9 filters; Subscriptions/Bills demoted to a caption",
    "minor: s17a-groceries.html - 'Ready for your approval' row contradicts Level 4 standing-routine semantics",
    "minor: s17b-travel.html - garbled 'Sold to 1 seat in cabin' copy; duplicated 'Ask before' inside 'Will ask before' block",
    "minor: s19c-la-exception.html + components P11 - 'Cod, same price or chicken, save $14' missing separator",
    "minor: s03-home.html - 'Resolved · $96 removed' dated Sep 1 conflicts with NOTES timeline (Aug 29 / Sep 4)",
    "minor: s04-home-empty.html - undefined utility class mt20 drops intended spacing",
    "minor: s18-handoff.html panel 2 - 'Connecting' chip mixed into the connected/on-call state",
    "minor: s15-connection.html - '$150' copied from BB Walmart example conflicts with seeded $120 cap phrasing",
    "minor: s17d-bills.html - due rows omit payment source per §7.11",
    "minor: components.html P14 - C-10 renders 2 of 4 with/without exception × follow-through states",
    "minor: type-scale drift - many one-off display sizes override the token scale"
  ],
  "manualNotes": "Round 2 executed as a fresh full-rubric pass because no Round 1 report exists in the repo (mockups/reviews/ is empty). No BLOCKER findings; four MAJOR findings force FAIL per the acceptance rule. The collection is otherwise strong: completeness, hex audit, C-05 structural identity, accessibility, and voice are all in order, and the BB §12.3 scorecard already averages 4.25. All four MAJORs have one-file, one-line-scale fixes."
}
```

VERDICT: FAIL

---

# Round 1

All evidence gathered. The reviews directory is empty (no earlier rounds), so this is Round 1. Composing the complete review artifact now.

---

```markdown
# Design review — mockups/v3-cultural-concierge/ (Round 1)

Reviewer basis (in authority order): PRD_Private_Concierge_App.md (§5, §6.2, §7, §8, §11, §12) ·
Brand_and_Positioning_Book.md (§6, §7, §9–§12) · mockups/BRIEF.md · mockups/ai-slop-checklist.md.
Every file in the collection was read; audits run: literal-hex scan, verbatim-copy scan,
prohibited-phrase scan, pending-marker scan, C-05 nine-block overlay comparison, contrast
arithmetic on the used color pairs.

## Rubric results at a glance

| Row | Result | Driver findings |
|---|---|---|
| R1 Completeness | PASS (with one MANIFEST overstatement) | all 36 artifacts + index + NOTES + tokens.css present, canonical names; B1 makes two MANIFEST claims false |
| R2 PRD conformance | FAIL | M2, M3, M4; m1–m4, m11, m14 |
| R3 C-05 structural identity | FAIL | B1 |
| R4 BB §7 hard rules | PASS | hex audit clean; type/shape/shadow/photography rules hold |
| R5 Voice & copy | FAIL | M4, M5; m5–m8 |
| R6 Prohibitions | FAIL (partial) | M1 + block-8 omissions inside B1; all other prohibitions clean |
| R7 Accessibility | PASS with notes | m9, m12, m13 |
| R8 Anti-slop | PASS with notes | m9, m15; otherwise every checklist item holds |
| R9 Brand judgment | PASS | filter ≤1 "no"; scorecard average 4.5; no §12.4 failure mode |

**Verdict: FAIL** (1 blocker, 5 majors). The collection is close: the canonical money sheets are
excellent and overlay-identical, the voice is disciplined, and Route C has a real point of view.
The failures are concentrated in the C-05 reuse set and a handful of spec'd elements — all cheaply
fixable.

---

## R1 — Completeness

**Correct.** All 36 design artifacts exist with canonical names (`s01a`–`s01e`, `s02`–`s18`,
`s19a`–`s19d`, `components`, `x1`–`x6`) plus `index.html`, `NOTES.md`, `MANIFEST.md`, `tokens.css`.
`index.html` links every artifact in inventory order. Component-state coverage in
`components.html` (21 panels) matches PRD §8 row for row, including C-09/C-15 all ten lifecycle
states and C-17 all four states.

**Note (MINOR, MANIFEST.md, "C-05 structural identity" section).** The MANIFEST asserts "same
anatomy" for the C-17 grant sheets and that `x5` renders the nine-block sheet; both claims are
false as built (see B1). Fix: after correcting B1, the claims become true; alternatively flag the
C-17 deviation in NOTES §8 as a PRD-internal conflict (T3 "reuses this anatomy" vs §7.10's C-17
block enumeration) — as it stands it is resolved silently, which BRIEF §0 forbids.

## R2 — PRD conformance (per screen)

**Correct.** Verified conformance: S-01a–e copy verbatim BB §11.3 (serif on 1a masthead only);
S-02 Amex OAuth mock + Face ID + prefilled identity + "Amex Platinum ending 1005" + suggested
address + exact three-line BB §10.7 card, no other connection (T5); S-03 §7.2 order 1–5 across
two panels, rotating placeholder, single C-16, no "all clear" filler when the attention slot is
empty; S-05 ritual "I can take care of that." + quoted raw request + interpretation, no streaming
indicator; S-06 one question, 3 options, "You decide" escape; S-07 plan summary verbatim, no
product grid, Continue-only primary; S-08 nine blocks on White, no scroll; S-09 cap + next event
+ "You can leave — I'll notify you when it's done."; S-10 verbatim exception with recommended
option, mandate-effect line, escape; S-11 compliance line + changes log + receipt link +
follow-through; S-13 §7.9 order 1–6 with provenance "Sep 8, 6:12 PM · Face ID"; S-14 six sections
with exact Amex trust copy; S-15 capability detail, provenance, pause/revoke without guilt copy;
S-16 stepper levels 1–5 named per BB §9.6, can/will-ask pairs, change chains to C-05; S-17a–d
domain emphasis blocks with shared grammar; S-18 verbatim BB §6.11 failure copy + C-18; S-19a
four notification types verbatim BB §9.9, subjects per §11.8; S-19b–d LA states per §10; X-1–X-6
all match §11.1. Scenario A beats A1–A8 all rendered; B1–B5 rendered (B6 held, allowed by PRD
open question 5); C rendered; E verbatim; F rendered via s17a + components P14 contrast note.

**MAJOR — M2 (s03-home.html:73–85, §7.2 order 2).** The "Being handled" C-06 card on populated
Home shows glyph, interpretation, status chip, and time context but omits the **cap amount**
("Each shows: domain glyph, one-line interpretation, status label, cap amount, and time
context"). Fix: add the `Cap $120` chip exactly as s09-handling.html does.

**MAJOR — M3 (s14-wallet.html, all three panels, §6.1).** Wallet renders no compact concierge
entry. §6.1: the concierge entry is "a compact entry button in the navigation bar of Activity
**and Wallet**." s12 has the `Ask` nav-action; s14 has only a large title + micro label. Fix: add
the identical `Ask` nav-action to the Wallet title row in all three panels.

**MAJOR — M4 (s17b-travel.html:47–64; §7.8 + BRIEF §5 scenario B).** The Zurich completion has
no compliance line. BRIEF §5 requires the beat: final $4,418 shown as "$382 under your maximum"
(grep confirms the string appears nowhere in the collection; only the grocery "$5.18 under your
maximum" exists). §7.8 makes the compliance line "the heart of T7" on every completion. Fix: add
"Within budget · $382 under your maximum" to the Booked itinerary card (or render a travel C-08).

**MINOR — m1 (s12-activity.html:88–96).** Filter row shows All · Needs attention · In progress ·
Completed · Groceries · Travel with an ellipsis note; §7.9 names all four domains in the row.
Acceptable static-scroll compromise, but the two missing chips should be visible. Fix: second
chip row or narrower chips so Subscriptions and Bills render at rest.

**MINOR — m2 (s12-activity.html:80 vs 86; s17c ledger).** Two identical seed record types render
different lifecycle chips: Audible = "Cancelled by you" (state 9, Graphite) while NYT and
Paramount+ = "Cancelled" (state 6, Moss). Seed §9.1 calls both pre-seeded cancellations completed
history. Fix: state 6 for all three (keep state 9 for x2, where the member cancelled mid-flow).

**MINOR — m3 (s13-record.html panel 2, §7.9 item 5).** "Outcome and proof" carries receipt and
compliance line but no changes log; the cod substitution lives only in the timeline. Fix: add the
"One substitution, approved by you" row to the outcome card, as s11 does.

**MINOR — m4 (s17a-groceries.html:66–73).** Under a Level-4 routine whose card says "Asks only
about protein changes," the next week's order shows chip "Ready for your approval" — a routine
order should not require approval. Fix: chip → "Scheduled · Wed, Oct 7".

**MINOR — m11 (s17d-bills.html:52–64, §7.11).** Due-list rows show amount, due date, autopay
status but omit payment source. Fix: add "Amex Platinum ··1005" to each due row.

**MINOR — m14 (s16-limits.html panel 2).** A groceries Level-3 authorization dated ~Sep 13
matches no scripted scenario (seed: Groceries 2 until the Sep 29 routine jumps to Level 4
language). Deterministic-seed drift. Fix: re-anchor to Sep 29 with "Level 4 · routine" framing, or
mark it as an illustrative mechanism state in NOTES §7.

## R3 — C-05 structural identity (T3 overlay comparison)

**Correct.** The canonical money-mandate sheets overlay-identical, nine blocks, all with the
pending tag: `s08`, `s16` P2, `s17b` P3, `s17c` P2, `s17d` P2, `x3` P2, `x6`, `components` P3
(default) and P4 (editing). Block-order, labels, "Maximum total" cap framing, payment row,
separated allowed/will-ask boxes, duration row, protection row, Edit/Delegate pair — all match.
Sensible per-domain content fills identical slots (e.g. `s17c` "No payment involved" keeps block
4; BB §11.6's "Keep it / Cancel subscription" keeps the secondary/primary pair per PRD §9.4).

**BLOCKER — B1. Broken T3 invariant on four reuse surfaces (five sheets):**

1. `components.html` P19 (C-17 proposed, ~lines 729–761) — **7 of 9 blocks**: block 4 (payment)
   and block 8 (protection + pending tag) both absent, while its own spec-label says "C-05
   anatomy reused for access."
2. `s15-connection.html` panel 2 (C-17 proposed, lines 105–152) — **8 of 9 blocks**: block 4
   absent, block 3 relabeled "Cost of connecting"; and it disagrees with components P19 (which
   also drops block 8). The same component state renders two different anatomies — precisely what
   T3 exists to prevent.
3. `x5-face-id-declined.html` (lines 44–92) — **8 of 9 blocks**: block 8 (protection) deleted and
   replaced by the Face ID note. §11.1 requires the *sheet to remain*; x6 shows the correct
   pattern (state notice *inserted*, anatomy intact). The page caption's "nine blocks unchanged"
   is false.
4. `components.html` P8 (C-05 declined, lines 335–367) — same block-8 deletion as x5.
5. `components.html` P7 (C-05 expired, lines 306–333) — blocks 4, 5, 6, 8 dropped (5 of 9). Most
   defensible of the set (mandate lapsed), but it still fails the overlay.

Smallest correct fixes: (a) in x5 and P8, restore the protection block and render the Face ID
note as an inserted row between blocks 7 and 8, exactly as x6 handles its change-note; (b) give
both C-17 sheets a block-4 slot (e.g. "No payment credential involved · access only" in the
payment-row anatomy) and the protection block with pending tag, and make the two renders byte-
identical apart from context; (c) either restore the nine-block skeleton in P7 at reduced opacity
or re-caption it as a record-style expired summary and say so in NOTES. Then the MANIFEST claims
become true.

## R4 — BB §7 hard rules

**PASS.** Literal-hex audit: zero literal colors outside `tokens.css`; `tokens.css` contains
exactly the eleven §7.5 values plus `color-mix()` derivations of those tokens only. Type: one
sans (Instrument Sans) doing structure, Instrument Serif confined to the s01a masthead and
quotation moments (s01b quote marks, s05/s06/s13/s18/x1/x2 member quotes) — never on a
transactional surface; tabular figures on every money/date/time. Geometry: card padding 20–24,
section breaks 32–48 (`mt32`/40), radii 14–20 with full pills only on buttons/tags/chips and the
input dock; hairline borders throughout (1.5 px only for selection emphasis); shadows only on
the modal `.sheet` and Face ID card — verified nowhere else. Icons: single line set, 1.6 stroke,
no sparkles, icons inline in flow (glyph squares sit beside text, never stacked above headings).
Photography (tonal blocks + BB §8.9 captions) only on s01a, s04, and lock-screen wallpaper; no
photography on any sheet. Transactional mode: all C-05/C-07 on `--transactional-surface` White,
reduced color, no Oxblood, no serif, cap near top with "A cap, not a charge."

## R5 — Voice & copy

**Correct.** Verbatim confirmed exact: onboarding §11.3 (all five screens), grocery §11.4
end-to-end (summary, mandate, exception, completion, compliance line), travel §11.5 (request,
recommendation line, mandate block, follow-through line), subscription §11.6 (proactive,
authorization, buttons, completion body), notifications §9.9 bodies + §11.8 subjects, failure
copy §6.11, Amex §10.7 three-line card, connection capability lines. Sentence case throughout;
numerals for all money/dates/times; no exclamation points; no SaaS vocabulary (grep clean).

**MAJOR — M4 (above).** Scenario B's "$382 under your maximum" beat never rendered.

**MAJOR — M5 (s17d-bills.html:83; BRIEF §6 copy map).** BB §11.7 completion is paraphrased:
rendered "$164 above your recent average. The provider removed the $96 adjustment. Revised bill
$182, paid September 4." vs the mandated "Resolved. The provider removed the $96 adjustment.
Your revised bill is $182 and is due September 4." The outcome word appears only as a chip, and
the §11.7 concierge response ("I can request an explanation before payment or pay it now…")
appears nowhere in the collection. Fix: render the §11.7 completion block verbatim in the
"Resolved together" card and add the concierge response line (it can live in the record or the
workspace card).

**MINOR — m5 (s17b-travel.html:160).** "Sold to 1 seat in cabin" is garbled. Fix: "1 seat left in
cabin."

**MINOR — m6 (s19c-la-exception.html).** "Cod, same price or chicken, save $14" runs the two
options together. Fix: "Cod, same price · chicken, save $14."

**MINOR — m7 (s18-handoff.html panel 2).** The connected screen still carries the "Connecting"
chip alongside "On the call together · 2:14." Fix: use the components P21 "Connected" chip.

**MINOR — m8 (s14-wallet.html:225; s06-clarify.html).** Demo annotations leak into member-facing
copy: "(BB §9.7)" citation in Wallet, "There is no send step." on S-06. Fix: move to the page
captions under each canvas.

## R6 — Prohibitions

**Correct.** No chat-transcript primary surface (S-05 quotes the request into a structured
object); no progress narration, spinners, or progress bars anywhere; no celebration theater
(completion is a Moss word plus proof; LA collapses to "Handled."); no sparkles/AI iconography;
no raw password entry for any merchant ("Cannot access your password" everywhere, no password
fields anywhere); failure copy owns the next step without blaming merchants.

**MAJOR — M1 (s01c-limits.html:67; s13-record.html:99).** Protection copy rendered without the
**[pending partner/legal]** marker: both miniatures show "Protected purchase — covered up to the
authorized total" with no `pending-tag`, violating PRD §2.4/§8 C-05 and R6. Every other sheet
carries the tag (grep: 10 instances). Fix: add the same `pending-tag` to both miniatures.
Related: the block-8 deletions in B1 also remove protection copy entirely on three sheets.

## R7 — Accessibility (PRD §12)

**Correct.** Contrast (computed): Ink on Porcelain 17.3:1; Graphite on Porcelain 8.2:1, on
Parchment 7.3:1, on White 9.0:1; White on Deep Grove 12.1:1; Oxblood masthead on Porcelain 8.0:1;
Amber pending-tag on White 4.8:1. Stone is borders/expired accents only, never body text. Every
status chip and the lock-screen exception pair label + color. All C-05/C-07 primary actions are
52–60 pt with outcome-and-authority aria-labels on every sheet file (s08, s16, s17b, s17c, s17d,
x3, x5, x6, s10 options). Sheets use flowing text with no fixed heights or ellipsis, so Dynamic
Type wraps rather than truncating blocks 3/5/6/7; both miniatures fit their fixed windows at
rest. Reduce Motion documented in NOTES §5.

**MINOR — m9 (tokens.css `.tab-label`, `.pending-tag`; s10/s17b `.tag-rec`; s16 `.step-labels`).**
Functional text at 10.5 px — below the 11 pt floor (slop checklist + BB §7.16 spirit). Fix: bump
to 11 px.

**MINOR — m12 (x5-face-id-declined.html:88).** Visible label "Try again" vs aria-label
"Delegate: authorize up to…" — VoiceOver announces a different action than the one shown. Fix:
"Try again: authorize up to one hundred twenty dollars, expires tonight."

**MINOR — m13 (s17c-subscriptions.html:14; s17d-bills.html:59–60; s05-compose.html:50–51).**
Sub-44 pt targets: 36 px `.act` pills (cancel/pause/switch/negotiate; pay/question) and 38 px
composer buttons. Not C-05/C-07 actions, but BB §7.16 asks for large tap targets generally. Fix:
`min-height:44px`.

## R8 — Anti-slop checklist

**PASS.** No decorative grid backgrounds; no thick accent borders (1.5 px selection emphasis
only); no glassmorphism/blur/glow; no hairline+shadow pairing (shadow is modal-only); no
gradients anywhere; no over-rounding (pills only on buttons/tags); no SVG mascots or scene
illustration (tonal blocks + art-direction captions only); no tracked-uppercase kickers or pill
eyebrows; no icon tiles above headings; no display-serif gimmick (serif is quotation-moment
only, regular weight); no full-sentence display headlines dominating transactional screens;
no crushed tracking or all-caps body; documented type system only; no purple/cyan/radial glows;
no washed-out gray-on-color pairs; no pure black (Ink used); no gold; no framework blues (Amex
presented in neutral type, flagged pending partner art); no numbered "01 /" labels; no repeated
icon+heading card grids; spacing has real rhythm; no hero metrics; measure ≤ 80 ch; no motion
theater in the static files and none described beyond state changes; no repeated identical
labels; em-dashes only in PRD-verbatim lines; no buzzwords or aphorism sections; no lorem or
random data (deterministic seed everywhere); no broken image srcs; every panel renders complete
at rest at 393 × 852 (long screens split into continuation panels per NOTES §3).

**MINOR — m15 (s13-record.html:88–99).** Nested card: the bordered mandate miniature sits inside
a bordered `.card`. Fix: drop the outer card border and let the miniature's own hairline carry
the edge (as s01c does).

## R9 — Brand judgment

**BB §12.2 decision filter:** at most one "no" across the ten questions (the quietest-answer
candidate, Q4, is a "yes" nearly everywhere; the C-17/deviation surfaces cost nothing here
because they under-decorate rather than over-decorate). Pass.

**BB §12.4 failure modes:** beige-minimalism drift — avoided; Route C's Oxblood rule, serif
member-voice quotes, hard crop on s01a, and the 64 pt masthead give restraint a point of view.
ChatGPT-with-checkout — avoided; every request becomes a structured record with ledger, mandate,
proof. Amex overwhelm — avoided; Amex appears at onboarding lockup, payment row, and trust copy
only, secondary everywhere else. No exclusivity theater, no security marketing, no servant
costume.

**BB §12.3 scorecard (1–5):**

| Dimension | Score | Basis |
|---|---:|---|
| Service | 5 | End-to-end ownership: ritual → mandate → exception → proof → recourse on every record |
| Restraint | 4 | Quiet throughout; docked for annotation copy leaks (m8) and one garbled line (m5) |
| Trust | 4 | Caps, provenance, compliance lines are exemplary; docked for protection-marker lapses (M1, B1) |
| Warmth | 4 | Member-voice serif quotes and "Start with one small thing." land; never saccharine |
| Premium quality | 4 | Precise tokens, confident crop, exact spacing; minor type-below-11 pt lapses (m9) |
| Distinctiveness | 4 | Recognizably Route C, not generic fintech; Oxblood discipline keeps it on-brand |
| Accountability | 5 | Failure copy owns the next step; handoff preserves context; recourse always visible |
| Usefulness | 5 | Every surface removes work; A-vs-F atrophy contrast stated in P14 |

**Average: 4.5** (target ≥ 4 — met).

---

## Verdict

**FAIL** — one blocker (B1: C-05 nine-block identity broken on the C-17 pair, both declined
sheets, and the expired sheet), five majors (M1 protection marker missing on two miniatures; M2
Home C-06 cap; M3 Wallet concierge entry; M4 missing "$382 under your maximum" compliance beat;
M5 §11.7 completion paraphrased). All fixes are small and localized; nothing requires rethinking
a screen. The canonical sheets, voice, tokens, and Route C identity are already at or above bar —
correct B1 and M1–M5, sweep the minors, and this collection should pass round 2 cleanly.
```

```acceptance-report
{
  "criteriaSatisfied": [
    {
      "id": "criterion-1",
      "status": "satisfied",
      "evidence": "Full rubric R1–R9 review with per-finding severity, file, line citations, and smallest fixes: 1 blocker (components.html P19/P7/P8, s15-connection.html P2, x5-face-id-declined.html — C-05 nine-block overlay failures), 5 majors (s01c:67 + s13:99 missing [pending partner/legal] marker; s03:73–85 missing cap on Home C-06; s14 missing Wallet concierge entry per §6.1; '$382 under your maximum' beat absent collection-wide; s17d:83 paraphrases BB §11.7 verbatim copy), 15 minors, plus BB §12.3 scorecard avg 4.5."
    }
  ],
  "changedFiles": [
    "mockups/reviews/v3-cultural-concierge-review.md (Round 1, authored this run; persisted by runtime)"
  ],
  "testsAddedOrUpdated": [],
  "commandsRun": [
    {
      "command": "grep literal-hex audit across *.html in mockups/v3-cultural-concierge/",
      "result": "passed",
      "summary": "Zero literal hex values outside tokens.css; tokens.css holds exactly the 11 BB §7.5 values + color-mix derivations"
    },
    {
      "command": "grep '382|under your maximum'",
      "result": "failed",
      "summary": "Scenario B compliance beat '$382 under your maximum' appears nowhere (only grocery '$5.18'); finding M4"
    },
    {
      "command": "grep 'Protected purchase' + 'pending partner/legal'",
      "result": "failed",
      "summary": "Protection line rendered without the pending marker in s01c-limits.html:67 and s13-record.html:99; finding M1"
    },
    {
      "command": "grep prohibited phrases (seamless|effortless|amazing|streamline|empower|…)",
      "result": "passed",
      "summary": "No SaaS buzzwords, no exclamation copy, no celebration adjectives"
    },
    {
      "command": "C-05 nine-block overlay comparison across 17 sheet instances",
      "result": "failed",
      "summary": "Canonical money sheets identical; C-17 (components P19 7/9 blocks, s15 P2 8/9, mutually inconsistent), declined (x5, P8 drop block 8), expired (P7 5/9) fail T3; finding B1"
    }
  ],
  "validationOutput": [
    "R1 PASS (MANIFEST overstates C-17/x5 anatomy claims) · R2 FAIL · R3 FAIL · R4 PASS · R5 FAIL · R6 FAIL-partial · R7 PASS w/ notes · R8 PASS w/ notes · R9 PASS",
    "BB §12.3 scorecard: Service 5, Restraint 4, Trust 4, Warmth 4, Premium 4, Distinctiveness 4, Accountability 5, Usefulness 5 — average 4.5",
    "Verdict FAIL: 1 blocker, 5 majors, 15 minors; all fixes localized"
  ],
  "residualRisks": [
    "Static files cannot be screenshot-rendered in this environment; at-rest-fit at 393×852 was judged from CSS geometry (absolute panels, fixed heights) rather than pixels — recommend a browser render pass of the multi-panel screens (s03, s13–s18, components) before round 2",
    "Contrast ratios were computed arithmetically from §7.5 hexes; final calibration per BB §7.5 note still belongs to the design system owner",
    "PRD-internal tension (T3 nine-block anatomy vs §7.10's shorter C-17 enumeration) needs an orchestrator/BB ruling; fix for B1 assumes the review contract reading (nine blocks everywhere)"
  ],
  "noStagedFiles": true,
  "diffSummary": "Review-only run: one new report file, mockups/reviews/v3-cultural-concierge-review.md, Round 1 prepended (no prior rounds existed; directory was empty). No mockup, token, or doc files touched.",
  "reviewFindings": [
    "blocker: components.html P19 (C-17 proposed, ~729–761) — 7 of 9 C-05 blocks (payment + protection missing); s15-connection.html:105–152 — 8 of 9 (payment missing) and inconsistent with P19; x5-face-id-declined.html:78–88 + components.html P8:335–367 — block 8 protection deleted in declined state; components.html P7:306–333 — blocks 4/5/6/8 dropped in expired state. T3 invariant broken; MANIFEST/Captions claim otherwise.",
    "major: s01c-limits.html:67 and s13-record.html:99 — protection copy without [pending partner/legal] marker (PRD §2.4, R6)",
    "major: s03-home.html:73–85 — Home C-06 card missing cap amount (PRD §7.2 order 2)",
    "major: s14-wallet.html (all panels) — no compact concierge entry in Wallet nav (PRD §6.1)",
    "major: collection-wide — scenario B compliance line '$382 under your maximum' ($4,418 vs $4,800) never rendered (BRIEF §5, PRD §7.8)",
    "major: s17d-bills.html:83 — BB §11.7 completion paraphrased; verbatim copy map violated; §11.7 concierge response absent",
    "minor: s12:88–96 filter row truncates Subscriptions/Bills; s12:80/86 + s17c inconsistent cancelled-state chips for identical seed records; s13 changes log missing from Outcome & proof; s17a 'Ready for your approval' contradicts Level-4 routine; s17b:160 'Sold to 1 seat in cabin' garbled; s19c option list missing separator; s18 P2 mixed Connecting/Connected chips; s14 '(BB §9.7)' + s06 'There is no send step.' annotation leaks; 10.5 px functional text below 11 pt floor; s04 undefined .mt20; s17d due rows omit payment source; x5:88 aria-label/visible-label mismatch; 36–38 pt sub-44 targets in s17c/s17d/s05; s16 P2 unanchored Level-3 state; s13 nested card",
    "no missing screens: all 36 artifacts + index + NOTES + tokens.css present with canonical names"
  ],
  "manualNotes": "The collection is genuinely close to passing: canonical C-05 money sheets, voice, tokens, and the Route C identity all clear the bar (R4/R9 clean, scorecard 4.5). The single blocker is concentrated in the C-05 reuse periphery (C-17 pair, declined, expired) and every fix is an additive slot or a re-labeled note, not a redesign. Recommend round 2 after B1 + M1–M5 land; the 15 minors can ride along. PRD-internal conflict (T3 vs §7.10 C-17 enumeration) should get an explicit ruling so the fix direction is settled before edits."
}
```

VERDICT: FAIL