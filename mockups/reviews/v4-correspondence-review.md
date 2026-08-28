# v4-correspondence — design review (round 2)

**Reviewer:** strict, read-only · **Collection:** `mockups/v4-correspondence/` · **Status: FINAL**

Review basis (authority order): 1. PRD (§5 lifecycle, §6.2 inventory, §7 screens, §8 components, §9 scenarios, §11 edge states, §12 accessibility, §14.2) · 2. Plan §3 (§3.1 fixed core binding; §3.2 freed dimensions are NOT findings) · 3. Brand book (§6 voice, §10 Amex, §12 guardrails) · 4. `mockups/ai-slop-checklist.md`.
Rubric R1–R10 (plan §7). Method: full reads of plan §3, BRIEF §3–§7, NOTES, MANIFEST, tokens.css, key screens (s01a, s03, s05, s07, s08, s10, s11, s12, s13, s14, s15, s17a–d, s19a–d, x1–x6, s04, s06, s09, s16, s18, components, index) + targeted greps (hex audit, verbatim strings, pending markers, scripts/gradients/blur/sparkles, status label+color pairs, nine C-05 blocks, 44-pt targets).

## Findings

### MAJOR

**M-1 · R2 content conformance — cross-screen chronology drift on the record surfaces (`s12-activity.html`, `s13-record.html`, `s17a-groceries.html`).**
PRD §7.9 makes Activity "a single reverse-chronological list" — ordering is product logic (plan §3.1.1), not presentation. Concrete defects, all one root cause (the Sep 15 scenario-A replay vs. the Sep 16 steady-state frame never reconciled):
- s12 row order is not most-recent-first: "Cancel my gym membership · Yesterday, 8:20 AM" sits above "Weekly groceries · Today, 9:39 AM."
- s12 verified row "Groceries, four balanced dinners · Sep 15 · delivered 5:48 PM · $114.82" contradicts s11 ("Handled" Sep 15, 4:52 PM; "Delivery Wednesday, September 16, 5:00–6:00 PM") and s19d ("arrives Wednesday 5:00–6:00 PM").
- s13 timeline repeats it: "Sep 15 · 5:48 PM — Delivered. Follow-through confirmed."
- s17a "This week" note says "Handled today, $114.82" on the Wednesday Sep 16 letterhead (it was handled Sep 15; delivery is still pending today 5–6 PM, per s03).
- Seed sampling: Lisbon (Aug 28) and the phone bill (Sep 1) appear on s03/s17b but are absent from the s12 ledger while older rows (Aug 30, Aug 21) render, with no "earlier requests" affordance.
**Smallest correct fix:** fix one timeline (A: request→handled Sep 15, delivered Sep 16 5:48 PM; steady state = Wed Sep 16), reorder s12 strictly reverse-chronologically, relabel the affected rows ("delivering today 5:00–6:00 PM"), and add an "Earlier requests" link.

**M-2 · R5/R6 copy conformance — `s01c-limits.html` protection line missing the `[pending partner/legal]` marker.**
BRIEF §6: "Protection lines render as PRD §8 C-05 with the **[pending partner/legal]** marker visible." The marker is present on the other nine C-05 instances (s08, x3, x5, x6, s13, s15, s17b, s17c, s17d — verified by grep) but absent in s01c's preview, so the one place new members first meet the ceremony shows the protection claim unflagged. **Fix:** append the `.pending` marker pill to s01c's Protection block.

**M-3 · R3 C-05 structural identity — `x3-cap-breach.html` Payment block drops the instrument card art.**
Every other full-size C-05 (s08, x5, x6, s17b, s17c, s17d) renders block 4 with the `.instrument` inset (card-art thumbnail + "Amex Platinum ending 1005"); s01c keeps it even at 70% scale. X-3's fresh sheet — a live authorization state, not a miniature — renders Payment as a bare text line. Under PRD §14.2.4's overlay-comparison test this reuse does not match. **Fix:** swap in the `.instrument` inset (4 lines).

### MINOR

**m-1 · R4 color derivation — `tokens.css`.** `--rule-strong` and `.postmark--stone` mix Stone with Graphite (two source hues). BRIEF §3 / plan §3.1.6 permit derived tones only as color-mix of *a BB hex with Porcelain, White, or Ink*. Fix: `color-mix(in srgb, var(--stone) 80%, var(--ink))` (and 45%/Ink for the postmark).

**m-2 · R5 consistency — s07 vs s08 delivery window.** S-07 (verbatim BB §11.4) promises "Delivery Wednesday before 6:30 PM"; the S-08 outcome line one minute later states "5:00–6:00 PM," narrowing the window with no explanation. Fix: align the S-08 outcome to "before 6:30 PM" or annotate the narrowing.

**m-3 · R2 data consistency — `s17b-travel.html`.** Letterhead "Tuesday, September 15" + ledger "departs tomorrow" (departure is Thu Sep 17 — two days out; the phrase is only true on Sep 16, as s12 renders it). Fix: date the letterhead Sep 16 or write "departs Thursday."

**m-4 · R5/PRD — `s15-connection.html` revoke helper.** "Revoking is immediate. No confirmation ceremony, no questions." can be read as promising zero confirmation; PRD §7.10: "Revoke is immediate, **one confirmation**, no guilt copy." Fix: "Revoking takes one confirmation and is immediate. No questions."

**m-5 · documentation accuracy — NOTES conflict flag 6 vs s15.** NOTES says C-17 maps C-05 block 4 (payment) to the account ("MileagePlus"); the rendered proposed letter has no payment/account block (eight blocks). The screen is defensible (PRD's own C-17 anatomy omits payment); the NOTES description is what misstates the artifact. Fix: amend NOTES or add the account line in the exposure position.

**m-6 · R7 sub-legibility — decorative micro-text.** Postmark ring text at 6.2–6.4 px and `instrument-art` "PLATINUM" at 6.5–7.5 px sit below the checklist's 11-px floor. Both are `aria-hidden` art duplicating adjacent readable information (NOTES flag 3 covers postmarks). Acceptable as iconography; state the judgment for the card art too, or nudge sizes up.

**m-7 · R8 polish — scaffolding leak in captions.** s01a and the s03 postcard render "… Placeholder per BB §8.9." as member-visible copy. The art-direction sentence already satisfies BRIEF §2/BB §8.9. Fix: drop the document reference.

**m-8 · PRD/plan tension unflagged — serif headings on onboarding 1b–1e.** PRD §7.1 and §13 permit editorial serif for the screen-1 masthead only; s01b–s01e set 36–38 px serif display headings. Plan §3.1.5/§3.2 free serif weighting outside dense data surfaces, so the choice is defensible under the round-2 contract — but BRIEF requires PRD conflicts be flagged in NOTES, and this one is not. Fix: add the conflict flag (or set 1b–1e in sans).

**m-9 · R5 typo — `components.html` C-11.** Revoked-row sub copy "Cancelled through in June" is garbled. Fix: "Cancelled in June."

**m-10 · R2 data typo — `s13-record.html` provenance.** "Approved September 15, 9:41 **PM**" contradicts the same screen's timeline and s09 ("9:41 AM"). Fix: AM.

## Reviewed and cleared (judgment notes)

- **C-05 identity system.** All nine reuses carry the nine blocks in §7.5 order with identical labels and copy ("Maximum total / Payment / Allowed without asking / Will ask before / Duration / Protection" + head/title/outcome/actions — grep-verified). The protection block renders as a chevron disclosure on modal instances (s08, x5, x6) and as a flat line on inline letters (s17b–d, x3, s13) — a coherent context-dependent affordance system, not an anatomy break; s01c and s13 correctly use the inert/read-only preview idiom.
- **Composite flow files** (s02, s15, s17b–d, x3) stack sequential states per BRIEF §4; each *state* carries exactly one primary action, so the one-primary-action invariant is read per state. s17b's live Delegate inside "the letter it leads to" is the one place the inert-preview idiom isn't carried through — polish note only.
- **s17b's $1,184 option vs $4,800 cap vs $4,418 final** inherits BB §11.5's own framing; the sheet's "Fare quoted $1,184 · the cap is the ceiling" handles it honestly. x6's $130 cap is an explicit, visible re-authorization of current truth (not a silent raise; x3 covers the handling-time variant).
- **United connected in the steady state** (s14/s15) follows PRD §9.1's seed even though §9.3 beat 3 shows a decline — a PRD-internal tension the collection resolves toward the seed and acknowledges in copy ("Declining the grant never blocks the task").
- **Numbered section labels** on s13/x3/s15 ("1 · …") are PRD-mandated orderings (§7.9 order 1–6) and flow-step markers, not the "01 / Discover" editorial tic.
- **Uppercase** appears only in postmark stamps (iconography, flagged in NOTES #3), the "AMERICAN EXPRESS" partner signature (brand name, 0.02 em), and "PLATINUM" card art. All UI labels are sentence case.
- **Hex audit clean:** only Ink `#171714` (status-bar SVG strokes) outside tokens; the eleven source hexes live in tokens.css; every other color is a color-mix derivative. No JS, no gradients, no blur/glass, no sparkles/confetti, no gold, no pure black, no Amex blue. Shadows only on true modal layers (raised C-05, Amex partner sheet).
- **Contrast:** computed pairs pass — Graphite on Porcelain 8.1:1 / on Parchment 7.2:1; amber-ink on amber-tint ≈6.2:1; moss-ink on moss-tint ≈8.0:1; white on Amber 4.8:1 (island/CTA); white on Deep Grove 12.1:1. Status is label + color everywhere (C-15 renders all ten lifecycle states with PRD §5 words). C-05/C-07 actions ≥44 pt (choices 48–56 pt, buttons 50 pt); Delegate/exception VoiceOver labels are outcome-and-authority phrased. Tabular figures global; serif never on dense transactional surfaces (ledger, wallet lists, auth block content are sans — verified).
- **Approach-specific treatments verified:** Oxblood appears exactly once (s05 postmark); photography only on s01a and the s03 postcard; interim wordmark marked in NOTES/index with no brand narrative; deterministic seed respected (names, amounts, dates, history counts).

## Rubric summary

| Row | Verdict | Notes |
|---|---|---|
| R1 Completeness | **Pass** | All 36 artifacts + index/NOTES/MANIFEST/tokens, canonical names, manifest matches reality, index links in order |
| R2 Content conformance | **Fail (M-1, m-3, m-10)** | Every PRD element/state/beat and ordering present; chronology drift on record surfaces |
| R3 C-05 identity | **Fail (M-3)** | Nine blocks in order at all reuses; one inner-structure deviation (x3 payment) |
| R4 Fixed-core audit | **Pass (m-1)** | Hex/type/figures/icons/shadows clean; two color-mix operand violations |
| R5 Voice & copy | **Pass (m-2, m-4, m-7, m-9)** | Verbatim map honored except s01c marker (M-2); voice exemplary |
| R6 Prohibitions | **Pass (M-2)** | No transcript UI, no narration, no celebration, no sparkles, no passwords, no off-pattern co-brand copy |
| R7 Accessibility | **Pass (m-6)** | Contrast, label+color, 44-pt targets, outcome labels, Dynamic Type feasibility all hold |
| R8 Anti-slop | **Pass (m-7)** | No slop tells found; measure ≤44 ch; real spacing rhythm; no nested-card slop |
| R9 Brand judgment | **Pass** | Decision filter >2 "no" nowhere; failure modes (beige drift, ChatGPT-with-checkout, Amex overwhelm) all avoided |
| R10 Approach commitment | **Pass** | See judgment below — the strongest row in the collection |

## Verdict

**FAIL** — 0 BLOCKER, 3 MAJOR, 10 MINOR. All three MAJORs are small, precisely bounded fixes (ledger relabel/reorder; one marker pill; one inset swap); none requires rethinking any screen. With M-1–M-3 applied, this collection would pass cleanly.

## BB §12.3 scorecard

| Dimension | Score | Basis |
|---|---:|---|
| Service | 5 | Owns outcomes end to end: follow-through lines, routine formation from records, verified closures |
| Restraint | 5 | Telegraphic density, one note one idea, no celebration, no narration; state changes only |
| Trust | 4 | Caps labeled as caps, provenance, compliance lines, recourse always visible; date drift on record surfaces dents the "current truth" promise |
| Warmth | 5 | Salutations, postcards, "Not even one." — considerate without overfamiliarity |
| Premium quality | 5 | Letterhead double rule, postmarks, 34–36 ch measure, exact kerning discipline |
| Distinctiveness | 5 | Unmistakably stationery, not a card app; could not be mistaken for any sibling collection |
| Accountability | 4 | Failure copy owns the next step everywhere; the system-of-record surfaces carry the collection's only data errors |
| Usefulness | 5 | Visible work removed; A-vs-F effort contrast embodied (S-05–S-11 vs s03/s17a steady state) |
| **Average** | **4.75** | 38 / 8 |

## Approach commitment judgment (plan §3.3)

The Correspondence was specified as: each update a dated note, serif salutations, generous reading measure, postmark/stamp iconography, telegraphic low density, explicitly not chat. The collection commits to every clause on every screen, and — more importantly — the metaphor does structural work rather than decorative work. The letterhead chrome (serif Varenne mark, "For Alex Morgan" dateline, thick-Ink-over-thin-Stone double rule) turns navigation into correspondence furniture; the bottom file rail reads as index tabs on a desk; status becomes stamped ink (graphite routine, Amber exception, Moss completion seal, Stone expiry, Oxblood used exactly once, verified, for the responsibility-transfer postmark on S-05); the member's words are always serif italic behind a hairline rule while dense surfaces (ledger, wallet, the auth blocks' content) stay sans with tabular figures — the "voice is literally typographic" claim in NOTES is true in the files. The authorization letter as countersignable White paper with a seal, rising with the collection's only shadow, makes C-05 feel like an artifact rather than a modal; the inline flat letters (x3, s17b–d) and the inert previews (s01c, s13) form a consistent document family. Density is genuinely telegraphic — Home is five small notes — yet every PRD element survives. The one place commitment wobbles is s17b, where the workspace stacks an itinerary, options note, and live authorization letter on one page and the "letter it leads to" framing has to do the sequencing work a flow state would; it still reads as correspondence, not as a generic PRD rendering. A generic rendering of this PRD is a white card app with a bottom sheet; nothing in these 39 files could be mistaken for it. This row passes without reservation.

---

**Counts: 0 BLOCKER · 3 MAJOR · 10 MINOR — verdict FAIL — scorecard average 4.75**

## Verification (fix round 1)

Scope: every BLOCKER/MAJOR/MINOR finding re-checked against the named files only, under the fixed core (BRIEF §3).

- **M-1: FIXED** — One timeline now holds everywhere. `s12-activity.html`: letterhead "The record · Wednesday, September 16"; rows strictly reverse-chronological (Sep 15 groceries 9:38 AM → Sep 15 gym "Yesterday, 8:20 AM" → Sep 12 → Sep 9 → Sep 3 → Aug 30 → Aug 21); groceries row relabeled "Sep 15 · delivering today 5:00–6:00 PM" (the contradictory "delivered 5:48 PM" verified row is gone); "Earlier requests" affordance added (and NOTES explains Lisbon/phone-bill sit behind it). `s13-record.html` timeline: "Sep 15 · 4:52 PM — Handled. Whole Foods, $114.82" then "Sep 16 · 5:48 PM — Delivered. Follow-through confirmed" — exactly the prescribed timeline A. `s17a-groceries.html` "This week" now reads "Handled Sep 15, $114.82. Delivering today, 5:00–6:00 PM." on the Wednesday Sep 16 letterhead. Cross-refs consistent: s03 "delivery today 5:00–6:00 PM", s11/s19d "Wednesday … 5:00–6:00 PM".
- **M-2: FIXED** — `s01c-limits.html` Protection block now ends `<em class="pending">[pending partner/legal]</em>`; grep confirms all 10 C-05-family instances carry the marker (s01c, s08, s13, s15, s17b–d, x3, x5, x6).
- **M-3: FIXED** — `x3-cap-breach.html` Payment block now renders the `.instrument` inset (`PLATINUM` art aria-hidden + "Amex Platinum ending 1005"), matching s08/x5/x6/s17b–d.
- **m-1: FIXED** — `tokens.css` L39 `--rule-strong:color-mix(in srgb,var(--stone) 80%,var(--ink))`; L171 `.postmark--stone{color:color-mix(in srgb,var(--stone) 45%,var(--ink))}` — both now Stone+Ink, single derivation path as prescribed.
- **m-2: FIXED** — `s08-authorize.html` outcome now "delivered Wednesday, September 16, before 6:30 PM", matching s07's verbatim "Delivery Wednesday before 6:30 PM" (s13 miniature agrees).
- **m-3: FIXED** — `s17b-travel.html` letterhead now "Wednesday, September 16"; ledger "Sep 12 · departs tomorrow" is true against the Thu Sep 17 departure.
- **m-4: FIXED** — `s15-connection.html` revoke helper now "Revoking takes one confirmation and is immediate. No questions." — the prescribed wording.
- **m-5: FIXED** — NOTES flag 6 amended: states no payment block is rendered because PRD's own C-17 anatomy omits payment for a grant that moves no money, and MileagePlus is named in the connection note/letterhead — the description now matches the artifact.
- **m-6: FIXED** — NOTES flag 3 now states the iconography judgment for the card-art "PLATINUM" mark (6.5–7.5 px, aria-hidden, duplicating the readable instrument name), alongside the postmark judgment.
- **m-7: FIXED** — `s01a-life.html` and `s03-home.html` no longer render "… Placeholder per BB §8.9."; only the aria-label "Photograph placeholder" remains, and the art-direction caption stands alone.
- **m-8: FIXED** — NOTES flag 7 added: serif display headings on S-01b–1e documented as a kept PRD tension (the flag-or-sans option resolved by flagging; s01b–e remain 38 px serif).
- **m-9: FIXED** — `components.html` C-11 revoked row now "Cancelled in June"; the garbled "Cancelled through in June" is gone.
- **m-10: FIXED** — `s13-record.html` provenance now "Approved September 15, 9:41 AM · Face ID", matching the same screen's timeline and s09.

Final verdict: PASS
