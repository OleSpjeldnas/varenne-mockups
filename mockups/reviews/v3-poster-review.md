# v3-poster (The Poster) — design review, round 2

Reviewer: strict read-only pass. Basis, in authority order: PRD (§5–§12, §14.2) → plan §3
(fixed core §3.1 binding; freed dimensions §3.2 are NOT findings) → Brand book (§6 voice,
§10 Amex, §12 guardrails) → `mockups/ai-slop-checklist.md`. Rubric: plan §7 rows R1–R10.
Severities: BLOCKER / MAJOR / MINOR. Every finding names file + section + smallest correct fix.

## Method

Full-read: plan §3/§7, BRIEF §1–§7, PRD §5–§14, BB §6/§9.3/§9.9–9.10/§10.4–10.9/§11.3–11.8/§12.1–12.4,
v3 NOTES.md / MANIFEST.md / tokens.css; key screens s01a, s03, s05, s08, s10, s11, s12, s14,
s17b, s19a, components.html; s13/s15/s17c/s17d/x1/x5 read in relevant part. All other artifacts
via targeted greps (hex literals; BRIEF §6 verbatim strings; `[pending partner/legal]`;
script/gradient/backdrop-filter/sparkle/confetti; status label+color pairs; nine C-05 blocks;
44-pt action targets; `<p>` margin-reset audit; box-shadow audit).

**Verification caveat (disclosed):** no browser/Chromium binary was installable in this
environment (download blocked). Canvas-fit findings below are established by static CSS
analysis: the UA stylesheet gives every `<p>` 1em block margins, no author rule resets them,
and `.phone` is fixed 393 × 852 with `overflow:hidden`. Arithmetic per screen is conservative
(±10%); the conclusions do not depend on the margin of error.

---

## Findings

### F1 — BLOCKER · Canvas fit: screens exceed the fixed 852-pt canvas and clip required content
**Files:** `tokens.css` (`.phone`, no typographic margin reset), all content-rich screens:
s03, s05(borderline), s07, s09, s11, s12, s13, s14, s15 (frames 1–2), s16, s17a–d, s19a, x1.

Two stacked causes, both objective in the source:

1. **No typographic margin reset exists.** `tokens.css` resets only `html,body{margin:0}` and
   `*{box-sizing:border-box}`. 57 `<p class="section-t">`, 45 `<p class="row-t">`, 35 `.row-s`,
   25 `.tl-time`, 13 `.h-t`, 12 `.ledger-t`, 8 `.lg-t`, 22 `.amount`, 29 `.captionline` — none
   of these classes declare full margins (`row-t`, `section-t`, `ledger-t`, `banner-t`,
   `level-name`, `opt-times`, `tl-time`, `amount`, `conn-name`, `captionline` declare none at
   all). In any real browser every ruled row renders ≈ 95–105 pt tall instead of the documented
   44–48-pt pitch (NOTES.md §"What is structurally different" claims 44–48-pt rows), and each
   section header gains ~26 pt.
2. **Content volume exceeds 852 pt even at intended (zeroed-margin) metrics** on most screens:
   s03 ≈ 1035, s12 ≈ 1050, s13 ≈ 1590, s14 ≈ 1300, s16 ≈ 900+, s17a ≈ 1100, s19a ≈ 900
   (as-designed); with UA margins, s03 ≈ 1400, s12 ≈ 1500, s13 ≈ 1900, s14 ≈ 1900. `.phone`
   has `overflow:hidden` — the tail is invisible at rest, not scrollable.

Consequences include PRD-required elements invisible at rest: the docked concierge input bar
on s03 (PRD §7.2 "input bar docked at the bottom" — the collection's signature element), the
Timeline / Outcome-and-proof / Recourse blocks on s13 (PRD §7.9 items 4–6), Household and
Privacy & memory on s14 (PRD §7.10 sections 5–6), the ledger tail on s12. This violates the
fixed core (plan §3.1.3 "overflow:hidden on required content is a blocker"; §3.1.4 canvas),
PRD §12, and the slop checklist ("every screen renders fully at rest… no clipped elements").

**Smallest correct fix:** (a) add `p,h1,h2,h3,ul{margin:0}` to `tokens.css` and restore the
intended 3–9 pt inter-line margins via the existing utility classes; (b) re-measure every
screen against 852 pt in a browser and trim content (or tighten the poster/catalog rhythm) on
the screens listed above until each renders fully at rest. BRIEF §2 permits scrolling only
beyond standard Dynamic Type sizes, not at rest.

### F2 — MAJOR · Copy-verbatim map only partially honored (BRIEF §6)
**Files:** `s17b-travel.html`, `s17c-subscriptions.html`, `s17d-bills.html`, `components.html`.

Verbatim beats that are absent or paraphrased anywhere in the collection:
- BB §11.5 travel completion — **"Booked."** outcome word and **"Your itinerary, seats, fare
  terms, and receipt are in Activity. I will watch for schedule changes."**: the watch line
  appears in s17b, but the completion copy itself never renders (no C-08 travel variant;
  s12 shows only a "Booked" chip). The recommendation sentence "I found three nonstop options.
  I recommend the 6:10 PM departure…" is likewise absent (s17b paraphrases; PRD §7.4's shorter
  reason line is used — defensible for the reason line, not for the missing completion).
- BB §11.6 subscription scenario — proactive message **"You appear to pay $22.99 each month
  for Paramount+. It renews Friday. Cancel it?"** never appears (the s19a "Proactive" banner is
  BB §9.9's different streaming-plan example, correctly used); completion **"Cancelled. /
  Access continues through September 18. No further charges are scheduled."** is reworded in
  s17c ("· no further charges scheduled") and the outcome word "Cancelled." is absent.
- BB §11.7 bill scenario — concierge response ("The bill is $164 above your recent average.
  Most of the increase is a one-time adjustment… I recommend requesting the explanation
  first.") and completion ("Resolved. / The provider removed the $96 adjustment. Your revised
  bill is $182 and is due September 4.") are paraphrased in s17d ("$96 adjustment removed",
  "revised bill $182 paid") — the quoted sentences never render verbatim.
- Scenario B request string ("Get me to Zurich next Thursday evening and back Sunday.
  Business class, preferably Swiss.") appears nowhere.

Scenario A (groceries) end-to-end is verbatim and complete (s05/s06/s07/s08/s10/s11) — the
pattern is proven, just not extended to scenarios B/C/D.
**Smallest correct fix:** add the missing quoted beats where they naturally live — a C-08
"Booked." travel variant in `components.html`, the Paramount+ proactive card as a C-16 state,
and the BB §11.7 response/completion copy inside the s17d "Resolved variance" plate.

### F3 — MAJOR · s17b Travel workspace misses two PRD §7.11 required elements
**File:** `s17b-travel.html`. PRD §7.11 Travel names "upcoming trips as itinerary cards,
**traveler profile**, loyalty connections, active fare watches, disruption status", and every
workspace must include "a filtered ledger of that domain's records" (s17a has "Grocery
records", s17c "Cancelled this year", s17d "Paid this quarter" — s17b has neither). Traveler
profile (e.g., Alex Morgan · aisle preference per seed §9.1) is absent entirely.
**Smallest correct fix:** add a compact traveler-profile row and a "Travel records" section
(Zurich, Sep 12, Booked, $4,418; plus the seeded prior trip), trimming the C-03 block's height
to compensate.

### F4 — MAJOR · All-clear filler on Home
**File:** `s03-home.html` (hero meta). PRD §7.2 slot 1: "If empty, the section does not render
(**no 'all clear' filler**)." The section is correctly not rendered, but the hero meta reads
"September 15 · New York · **Nothing needs your attention**" — an all-clear message the PRD
explicitly excludes. **Smallest correct fix:** drop the final clause ("· Nothing needs your
attention"); the date and city carry the hero.

### F5 — MAJOR · Internal taxonomy and designer annotations rendered as on-surface copy
**Files:** s05, s09, s11, s12, s13, s15, s16, s17b, s19a, s03. Member-visible section titles
and captions carry component IDs and source references: "Status card (C-06) — state changes
only" (s09), "Proof (C-08)" / "Follow-through (Ritual 6)" (s11), "What this connection allows
(C-11)" (s15), "Permission level (C-14)" / "Cap (C-13)" (s16), "Five triggers, no more (BB
§9.9)" in the s19a masthead, "Subjects follow BB §11.8…" (s19a caption). Related: review-note
captions presented as UI copy — "A quiet state transition. No confetti, ever." (s11),
"Warning haptic on arrival…" (s10), "No thinking indicator…" (s05), "Primary action is always
Continue… never a direct 'Book.'" (s17b), "14 records · one ledger, many lenses…" (s12). BB §6.5
("Tool call — never expose"; plain service language) and BB §6.1 make internal machinery
inadmissible in member-facing surfaces. **Smallest correct fix:** strip C-xx/§-refs/Ritual/T
labels from on-canvas text; move designer notes to the frame-labels, which already exist for
exactly this purpose.

### F6 — MINOR · Sub-44-pt stepper targets in C-05 editing / C-13
**File:** `components.html` lines ~189/191 (C-05 editing −/+ steppers at 32 × 40) and ~503/505
(C-13 editing at 36 × 44). All primary/secondary action buttons comply (52–58 pt), and PRD §12
binds 44 pt to "actions" — but these steppers are the cap-editing controls the ceremony turns
on; 32-pt width in particular will mis-tap. **Smallest correct fix:** bump both stepper pairs
to ≥ 44 × 44.

### F7 — MINOR · Tracked-uppercase eyebrow above the s01a masthead
**File:** `s01a-life.html` — "VARENNE · INTERIM WORDMARK" at 12 pt, .16em tracking, above the
84-pt "Life, handled." hero. The slop checklist bans tracked-caps kickers above headings
("short uppercase labels allowed only where BB/PRD define them… nothing member-facing here
does"). The nav links' uppercase tracking is fine (BB §6.7 compact navigational labels); this
eyebrow is not. **Smallest correct fix:** set the wordmark in its standard form (sans
semibold + Oxblood period) and keep the "interim wordmark" note in NOTES.md/frame label only.

### F8 — MINOR · Off-grid spacing against the 8-pt rhythm floor
**File:** `tokens.css` (+ inline styles). Structural paddings/margins of 5, 9, 13, 14, 18, 26 pt
(`.h-row` 9, `.as-block` 13, `.row-s` 3, section `margin-top:26`, plate paddings 14/18) sit off
even a 4-pt half-grid. Plan §3.2/BRIEF §3 keep "8-pt grid as the rhythm floor" while freeing
the scale. **Smallest correct fix:** snap structural paddings to 4/8-pt increments (12/16/24/28);
no compositional change required.

### F9 — MINOR · Wallet memory section claims more than it shows
**File:** `s14-wallet.html` — caption "5 remembered preferences, visible and editable" over 3
rendered rows (seed §9.1 lists five: balanced meals, Wednesday delivery, nonstop flights,
aisle preference, avoided brand). **Smallest correct fix:** render the two remaining rows, or
correct the caption.

---

## Rubric rows R1–R10

| # | Row | Result | Notes |
|---|---|---|---|
| R1 | Completeness | **PASS** | All 36 canonical artifacts + index + NOTES + MANIFEST exist; MANIFEST rows match reality; index links every artifact in order. |
| R2 | Content conformance | **FAIL** | F3 (s17b missing §7.11 elements), F4 (all-clear filler); Home §7.2 order 1–5 otherwise correct and attention-slot rule respected structurally; s13 order 1–6 correct; s14 sections 1–6 all present (but clipped per F1). |
| R3 | C-05 structural identity | **PASS** | One `authsheet` markup pattern, nine blocks in §7.5 order, byte-comparable across s08, s13 (miniature), s15 grant (scope slot), x3, x5, x6, components (6 states + travel/subscription/no-spend/routine/grant variants); `[pending partner/legal]` marker present in every render; exposure block says "Maximum" and is the sheet's largest type (62 pt). |
| R4 | Fixed-core audit | **PASS with F8** | Hex audit clean: the only literals in the whole collection are the 11 BB §7.5 hexes inside `tokens.css`; every other color is a token or `color-mix()` with Porcelain/White/Ink. No gradients, no `backdrop-filter`, no `<script>`, no animation, no gold/pure black/purple; shadows only on true modal layers (.sheet, x5 prompt, sheet miniatures). Instrument Sans/Serif only with system fallbacks; serif never on dense transactional data; tabular figures on all money/dates/times. F8 is the single (minor) grid finding. |
| R5 | Voice & copy | **FAIL** | F2 (verbatim gaps for scenarios B/C/D), F5 (internal IDs/annotations as UI copy). Otherwise excellent: sentence case throughout, no exclamation points, no buzzwords, PRD §5 status labels exact, Amex trust copy exact (BB §10.7), notifications verbatim (BB §9.9), neutral sheet voice. |
| R6 | Prohibitions audit | **PASS** | No chat-transcript surface (S-05 is a document, not a transcript), no progress bars/narration, no celebration/confetti/sparkles, no raw password entry ("no password is typed into Varenne, ever" + tokenized copy), protection copy only inside the approved pattern with marker retained. |
| R7 | Accessibility | **FAIL (F1)** | Contrast pairs all pass by computation (white/Oxblood 8.7:1; Amber-text ≥4.8:1; Graphite/Porcelain 8.2:1; Moss-text 7.5:1); every status = label + dot, never color alone; Stone-expired pairs a Graphite label with a Stone dot; VoiceOver outcome labels on Delegate/options ("Delegate: authorize up to $120, expires tonight"); no `overflow:hidden`/ellipsis/line-clamp on text. But F1 (required content clipped by the canvas) is an accessibility failure, and F6 lists sub-44 steppers. |
| R8 | Anti-slop | **FAIL (F1, F7)** | Checklist otherwise clean: no icon tiles over headings, no nested cards, no hero-metric trios, no numbered kickers (s01a eyebrow aside), real rhythm, measure ≤80 chars, no pulsing dots, ≥11 pt functional text, deterministic seed, photography-as-tonal-plate only on Home/onboarding (+ flat color field for the lock-screen LA, not imagery), left-aligned text. Canvas integrity (general-quality row) fails per F1. |
| R9 | Brand judgment | **PASS on judgment, FAIL overall via R2/R5/R7** | BB §12.2 filter: no more than one "no" (Q10 "proved in the product" is weakened by F1's clipping). §12.3 average 4.5 (≥4). Failure modes: no beige-minimalism drift (strong point of view), no ChatGPT-with-checkout, no Amex overwhelm (Amex blue correctly withheld; conflict flagged in NOTES), no security-marketing trust claims. |
| R10 | Approach commitment | **PASS** | See paragraph below. |

## Verdict

**FAIL** — 1 BLOCKER (F1), 4 MAJOR (F2–F5), 4 MINOR (F6–F9).
The fixed core is honored everywhere it is checkable (palette, type, C-05 anatomy,
prohibitions, voice when quoted), but the collection does not actually render inside its
binding 393 × 852 canvas on most content screens, which hides required elements at rest, and
the copy-verbatim contract is unmet for three of six scenarios.

## BB §12.3 scorecard

| Dimension | 1–5 | Basis |
|---|---:|---|
| Service | 5 | Owns the outcome end to end: cap-first sheets, provenance, compliance lines, recourse always visible, one-tap "Prepare again". |
| Restraint | 4 | Bold scale but quiet surfaces; reduced color count on the sheet; annotation noise (F5) is the leak. |
| Trust | 5 | Bounded, visible, provable: "Maximum total" never mistaken for a charge, "Up to $cap" in progress rows, mandate miniature in every record. |
| Warmth | 4 | "Leave it with me.", the member's own words hung as the exhibit; never saccharine. |
| Premium quality | 3 | Deeply considered system, but precision failures (F1 canvas fit, F8 off-grid, internal IDs on-canvas) undercut "precise". |
| Distinctiveness | 5 | Unmistakably a poster collection; no other round-2 lane could be mistaken for it. |
| Accountability | 5 | Failure copy owns the next step (x1, x4, C-06 brick state); handoff preserves context; receipts and decisions in the record. |
| Usefulness | 5 | Assumptions chip, routines, filtered ledgers, weekly-brief batching — real work removed. |
| **Average** | **4.5** | |

## Approach commitment (plan §3.3)

The Poster commits on every screen and the commitment is structural, not cosmetic. Each
artifact is composed as field / catalog / margin: a dominant typographic moment ("Tuesday" at
62-pt serif; the member's request as a 37-pt serif quotation on S-05; "$120" at 62-pt tabular
as the largest element of the authorization sheet; "Handled." at 88-pt Moss; "Four notes,
ever." on notifications), a tight hairline catalog beneath it marked by the 30×3 Oxblood bar,
and a top gallery masthead with tracked-caps links replacing the tab bar — a navigation
presentation genuinely unlike a default iOS rendering while keeping Home/Activity/Wallet and
the persistent concierge entry (dock on Home, mic button in Activity/Wallet) per PRD §6.
Radius is 0 for all structure with pills reserved for chips; Oxblood is structural (dock,
markers, links, wordmark period) while Deep Grove keeps every primary action; the
authorization sheet stays a pure-White sans document — the one place the poster voice
deliberately goes silent, which is exactly the right brand instinct (authority moments are
formal). The litmus test passes: this Home could not be mistaken for a generic rendering or
another lane. The commitment is not the problem; the execution is — the screens were composed
without being measured against the 852-pt canvas they must render in, and internal scaffolding
leaked into member-facing copy. Fix F1–F5 and this is the strongest kind of round-2 artifact:
a genuinely different product that still passes the fixed core.

---

### Observations (not findings)

- The s12 ledger shows a partial sample of the seed history (caption "14 records"); the
  components C-09 catalog covers all ten lifecycle states, so the seed is represented in kind.
- s13 renders the grocery record in its post-delivery Verified state while s03/s12 show the
  request in Handling — legitimate different moments of one flow, internally consistent
  (timeline dates match C-10).
- PRD/BB conflicts are properly flagged, not silently resolved (NOTES: Amex blue vs palette
  lock, serif scope on onboarding, United seed vs declined grant, weekly-brief placement).

---

v3-poster review · round 2 · read-only reviewer · report path: mockups/reviews/v3-poster-review.md

VERDICT: FAIL
SCORECARD AVERAGE: 4.5 / 5
FINDINGS: 1 BLOCKER · 4 MAJOR · 4 MINOR

---

## Verification (fix round 1)

Method: read-only verification of each finding's named files, plus a direct render measurement
for F1 (headless Chrome for Testing 151 via CDP; `Instrument Sans` confirmed loaded in-page;
each screen served locally; `.phone` is 393 × 852 with `overflow:hidden`; overflow = scrollHeight −
clientHeight of `.phone`, element positions relative to the phone's top edge). This replaces the
round-2 static-analysis caveat with measured numbers.

- F1: NOT FIXED (partially). Fix (a) is applied — `tokens.css` now has
  `p,h1,h2,h3,h4,ul,ol{margin:0}` and 25 of 35 screens fit 852 at rest. Fix (b) is not complete:
  10 screens still overflow at rest — s01c +73, s04 +88, s11 +34, s13 +439, s14 +429, s16 +120,
  s17a +176, s17b +222, s17d +68, s18 +100 px. Required content is still clipped: s13
  "Outcome and proof" (970–1111) and "Recourse" (1123–1246) — PRD §7.9 items 5–6; s14
  "Household" (904–1009) and "Privacy & memory" (1021–1236) — §7.10 sections 5–6; the concierge
  dock (persistent entry per PRD §6) is clipped on s04, s17a, s17b, s17d.
- F2: FIXED. components.html C-08 "Completed — travel (BB §11.5, scenario B)" renders the
  "Booked." outcome word, "Your itinerary, seats, fare terms, and receipt are in Activity. I
  will watch for schedule changes.", and the scenario-B request string verbatim; C-16
  "Proactive message — subscriptions (BB §11.6)" renders "You appear to pay $22.99 each month
  for Paramount+. It renews Friday. Cancel it?"; the subscriptions completion renders
  "Cancelled." + "Access continues through September 18. No further charges are scheduled."
  (components.html and s17c); s17d renders the BB §11.7 verbatim response ("The bill is $164
  above your recent average. … I recommend requesting the explanation first.") and completion
  ("Resolved. The provider removed the $96 adjustment. Your revised bill is $182 and is due
  September 4.").
- F3: FIXED. s17b now has the traveler-profile row ("Alex Morgan · aisle seat · nonstop
  preferred"), Loyalty & watches (United MileagePlus connection + fare watch), disruption
  status (hero meta "disruption watch on" + "I will watch for schedule changes."), and a
  "Travel records" filtered ledger (Zurich, Sep 12, Booked, $4,418 + seeded London prior trip).
  Caveat: the prescribed compensating trim of the C-03 block was not applied — s17b now
  overflows 852 by 222 px (see F1).
- F4: FIXED. s03 hero meta is now "<b>September 15</b> · New York"; the all-clear clause no
  longer appears anywhere on the screen.
- F5: FIXED. C-xx/§-refs/Ritual/T labels and the review-note captions ("no confetti",
  "haptic", "thinking indicator", "many lenses", "never a direct 'Book.'") now appear only in
  frame-labels and HTML comments — no on-canvas matches remain in s03, s05, s09, s11, s12, s13,
  s15, s16, s17b, s19a.
- F6: FIXED. Both stepper pairs are 44 × 44 (components.html C-05 editing ~189/191 and C-13
  ~520/522).
- F7: FIXED. The tracked-caps eyebrow is gone from s01a; the wordmark renders in standard form
  ("Varenne" + period; white period on the dark field) with the interim-wordmark note moved to
  the frame label.
- F8: NOT FIXED (partially). The named tokens snapped to the 4-pt grid (.as-block 12, section
  margin-top 24, .plate 16/20, .row-s 4, s03 .h-row 8), but the banned 14/18/26 paddings
  remain inline — s01c (14px 16px, 18px 26px), s01d (26px 20px), s01e/s02/s06 (18px), s03/s09
  (12px 14px), s19d (14px 18px) — and `.la-next{margin-top:9px}` remains in tokens.css.
- F9: FIXED. The s14 caption was corrected to "3 remembered preferences, visible and editable",
  matching the 3 rendered rows (one of the two prescribed options).

Final verdict: FAIL — the BLOCKER F1 is not fixed: 10 of 35 screens still exceed the 852-pt
canvas at rest with real fonts loaded, clipping PRD-required blocks (s13 proof/recourse, s14
household/privacy, concierge dock on s04/s17a/s17b/s17d). All four MAJOR findings F2–F5 are
fixed on their own terms; note the F3 additions to s17b were made without the prescribed
compensating trim and enlarged that screen's overflow. Remaining minors: F6, F7, F9 fixed; F8
partially applied.

---

## Verification (fix round 2)

Scope: F1 only. Method identical to round 1 — headless Chrome for Testing via CDP
(puppeteer driving the playwright chromium build), every screen served locally,
`document.fonts.ready` awaited before measuring, overflow = scrollHeight − clientHeight of
`.phone` (393 × 852, `overflow:hidden`), element positions relative to the phone's top edge.
For completeness all 35 content screens were re-measured, not just the 10 named below.

Per-screen verdicts (round-1 overflow → now):

- **s01c-limits.html — PASS.** Was +73, now 0. The 42-pt sans hero ("You set the limits.") and
  the miniature authorization sheet ("You will see this sheet before anything is spent",
  267–283) are fully visible. Poster hero intact.
- **s04-home-empty.html — PASS.** Was +88, now 0. The concierge dock is fully inside the canvas
  (dock 763–851; field + mic within it) with the 50-pt serif "Good evening, Alex." hero above it.
- **s11-completion.html — PASS.** Was +34, now 0. "Proof" (272–288) and "Follow-through"
  (535–551) fully visible; the 88-pt "Handled." Moss hero is untouched.
- **s13-record.html — PASS.** Was +439, now 0. Resolved by splitting into "1 of 2 / 2 of 2"
  frames (explicit continuation via frame labels), both fitting. PRD §7.9 items 5–6 render fully
  visible on frame 2: "Outcome and proof" (411–427) and "Recourse" (564–580). Frame 1 keeps
  items 1–3 led by the 88-pt verbatim-request quotation; frame 2's "Handled." is 34-pt serif.
- **s14-wallet.html — PASS.** Was +429, now 0. Split into two frames, both fitting. PRD §7.10
  sections 5–6 render fully visible on frame 2: "Household" (370–386) and "Privacy & memory"
  (487–503). Frame 1 keeps sections 1–3 under the 47-pt "Wallet" serif hero.
- **s16-limits.html — PASS.** Was +120, now 0. "Permission level" (213–229), "Cap" (467–483)
  and "At this level" (571–587) all fully visible; 40-pt "Groceries" hero intact.
- **s17a-groceries.html — PASS.** Was +176, now 0. Routine / This week's plan / Substitution
  rules / Grocery records headers all fully visible; concierge dock fully visible (775–851);
  42-pt hero intact.
- **s17b-travel.html — PASS.** Was +222, now 0. Upcoming trip / nonstop options / Loyalty &
  watches / Travel records all fully visible (F3 additions retained); dock fully visible
  (779–851); 38-pt "Travel" hero intact.
- **s17d-bills.html — PASS.** Was +68, now 0. Due / Resolved variance / Paid this quarter fully
  visible; dock fully visible (771–851); 42-pt "Bills" hero intact.
- **s18-handoff.html — PASS.** Was +100, now 0. Split into two fitting frames with the 46-pt
  "One thing I can't finish alone." and 58-pt "A person, briefed." serif heroes intact.

Poster-approach check (b): every named screen still opens with a dominant Instrument Serif
moment (34–88 pt; s01c's 42-pt sans onboarding statement) and retains Oxblood structural
elements (4–8 elements per screen: markers, links, dock accents, wordmark period). Nothing was
squashed into genericness to make the fit — content was split or re-flowed, heroes preserved.

**Regression sweep of the full collection:** 24 of the other screens + components/index all
measure overflow 0 — except **s02-amex-connect.html frame 2, now +114**, which was NOT in the
round-1 overflow list. The consent line "No other connection is requested at onboarding…" is
half-clipped (+17) and the frame's primary **"Continue" button sits 81 px below the canvas,
invisible at rest** — the same F1 failure class (plan §3.1.3) on a screen outside the named 10.

Observation (not F1): s18 renders "C-18 · offered" and "C-18 · connecting → connected" as
on-canvas section titles — F5-style internal IDs; s18 was not in F5's round-1 audit list, so
this predates this fix round. Flagged for the next review pass, no action taken here.

Final verdict: FAIL — all 10 previously-overflowing screens now fit the 393 × 852 canvas with
required content fully visible (s13 §7.9 items 5–6, s14 §7.10 sections 5–6, concierge dock on
s04/s17a/s17b/s17d) and the Poster approach intact, but F1 is not closed collection-wide:
s02-amex-connect frame 2 clips its primary "Continue" action by 81 px (new since round 1), so
PRD-actionable content is still invisibly clipped at rest on one screen.

---

## Verification (fix round 3)

Scope: F1 residual on s02-amex-connect.html frame 2 (the +114 regression found in the round-2
sweep). Method identical to rounds 1–2: headless Chrome for Testing via CDP, file served
locally, `document.fonts.ready` awaited before measuring, `.phone` 393 × 852 with
`overflow:hidden`, overflow = scrollHeight − clientHeight of `.phone`, action positions relative
to the phone's top edge. **Both panels of s02 re-measured** (page loaded fresh, twice, to confirm
stability).

Fix applied (frame 2 only — spacing/scale trims, no content change): hero padding-top 28→16,
hero-title 58→44 pt (still the dominant Instrument Serif moment), title/meta margins 18/12→8/8,
section margins 26/18/18→16/16/16, plate margins 8→4, BB §10.7 plate padding 16/20→12/16 and
line-height 1.65→1.5, detail-row padding 12→8, action container padding 0 26px 32px → 0 24px 24px.
Frame 1 (Amex OAuth mock, BB §10.5) untouched. BB §10.7 three-line card verbatim intact
("Can use selected card for approved purchases / Cannot access your password / Payment authority
follows the limits you set") plus its consent caption; Amex mock copy intact ("Confirm it's you",
Face ID, sharing/not-shared rows).

Measured (both fresh loads identical):

- **Frame 1 — Amex OAuth mock — PASS.** Overflow 0 (scrollHeight 850 − clientHeight 850). Primary
  action "Use Face ID" fully visible: top 767 → bottom 821 (31 px clearance inside 852).
- **Frame 2 — Confirmation — PASS.** Overflow 0, was +114. Primary action "Continue" fully
  visible: top 775 → bottom 827 (25 px clearance; previously bottom 933 — 81 px below the canvas,
  invisible at rest). The consent caption "No other connection is requested at onboarding…" now
  fully visible; the BB §10.7 plate and both detail rows render complete.

Collection status: with this fix, every screen measured across rounds 2–3 — including all 35
content screens plus s02's both panels — renders inside the 393 × 852 canvas at rest with primary
actions visible. The Poster look is preserved on s02 (44-pt serif confirmation hero, Oxblood
markers, 30×3 marker bars, grove primary action).

Final verdict: PASS
