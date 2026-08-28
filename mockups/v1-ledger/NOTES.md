# v1 — The Ledger

**Approach:** document / broadsheet. The app is a *ledger* in the oldest sense: a bound system
of record that a member signs. Fine newspaper × annual report (The Economist × The Row).
No cards anywhere in the collection — hierarchy is carried entirely by rules, columns, type,
and whitespace.

**Interim wordmark:** *Varenne* — scaffolding only (BRIEF §1). No brand narrative is built
around it; it appears as a running masthead, nothing more.

---

## What is structurally different from a generic rendering of the PRD

A default rendering of this PRD produces rounded cards on Porcelain with a bottom tab bar and
modal sheets. The Ledger rejects all four defaults on every screen:

| Default rendering | The Ledger |
|---|---|
| Cards with 14–20 pt radius | Zero cards, zero radius. Sections are ruled bands; lists are hairline-ruled rows; emphasis is a heavier rule (2 pt ink) or a double rule |
| Tab bar at the bottom | A broadsheet **running masthead**: date line + serif wordmark + Economist-style double rule + a letterspaced nav row (Home · Activity · Wallet) under the rule, active lens underlined. The concierge entry stays docked as an "order slip" input line |
| Authorization as a bottom sheet | Authorization as a **document page** on White: nine numbered-value blocks in label-column | hairline | value-column form, framed total, and a Delegate signature bar |
| Flows as modal stack | Flows run **inline as sequential document sections** (travel § s17b, subscriptions § s17c, bills § s17d, handoff § s18), each stamped with a roman-numeral section label |
| Chips, gradients, icon tiles | Dot-leader rows (financial-statement flavor), zebra tint rows, pull-quotes in Instrument Serif italic with Oxblood quote marks, folio footer lines |

Per freed dimension (BRIEF §3):

- **Layout architecture:** single 20-pt gutter column; every screen is one continuous ruled
  document, top masthead to bottom folio or dock. Section heads are 2-pt ink rules with
  letterspaced labels; softer sections use 1-pt stone rules.
- **Information density:** high but financial, not dashboard: baseline-aligned label|value
  columns everywhere (`.blk`: 104-pt label column, vertical hairline, value column), dot
  leaders on money rows, column heads on tables (Activity, subscriptions, bills).
- **Card usage:** none, including Home status "cards", connections, and options. The only
  bordered exceptions are functional: the modal Amex sheet (S-02), the merchant-hop mock
  (S-15), notification plates (S-19), and true instruments on White. Those are documents,
  not cards.
- **Radius:** 0 everywhere except Dynamic Island mocks (system hardware).
- **Spacing scale:** 8-pt floor with a broadsheet rhythm: rows 44–52–56 pt (target ≥ 44),
  sections 28 pt apart, masthead bands tight, 12–14 pt inside rules. Dense by intent.
- **Type scale:** 11 (labels, caps, tracked 0.08–0.14 em — navigational/structural only) ·
  13–14 (body) · 15 (row titles, buttons) · 18–21 (serif service voice) · 26–30 (serif
  section mastheads) · 34–40 (display numerals, outcome words). Six sizes, hierarchy by
  weight, case, and rules.
- **Serif weighting:** Instrument Serif carries the *voice* layer — mastheads, outcome words
  ("Handled." in Moss), the concierge's service lines, the member's verbatim request as a
  pull-quote, plate captions in italic. It never touches dense transactional data: all
  tables, timelines, mandates, money, dates, times are Instrument Sans with tabular figures.
- **Color dominance:** Ink on Porcelain is the default environment; White exists only inside
  instruments (transactional mode, PRD §7.11); Deep Grove only for the Delegate/primary bar,
  nav accents, and card-art plates; Moss only for completion/verified; Amber/Brick only as
  attention rules, labels, and chips (text always in an ink-mixed amber `color-mix(#9A681F
  74%, #171714)` for ≥ 4.5:1); Oxblood only as pull-quote marks and one plate caption.
  Parchment appears only as zebra tints (`color-mix` with White) and the onboarding plate.
- **Navigation presentation:** masthead nav row on the three lenses; flow screens carry a
  back-link + wordmark + context folio instead (still one tap to Home). Concierge entry is
  docked on Home/domains and an "Ask" link in the folio on Activity/Wallet.
- **Sheet vs page vs inline:** C-05 is always a **page-instrument on White**; flows are
  inline document sections; the only true modal in the collection is the Amex OAuth mock
  (S-02), which is the only shadowed surface.
- **Photography placeholder treatment:** the "plate" — a flat tonal field with a thin stone
  frame and an italic art-direction caption written to BB §8.9 (s01a full-bleed Deep Grove
  field; all other surfaces are typographic, per BB §7.11 no photography on transactional
  surfaces).
- **Motion/haptic intent (NOTES only; nothing animates in these static files):** the sheet
  does not "rise" — the document *sets*: a 400–600 ms major-state change where the masthead
  rule draws, blocks settle upward 8 pt with ease-out-quart, no bounce. Acknowledgment and
  completion are quiet fades at 250–400 ms. Haptics: light selection on option rows, **firm**
  confirmation on Delegate, subtle success on "Handled.", distinct warning on exception and
  cap-breach presentation. Reduce Motion: fades at identical timings.

## Fixed-core conformance notes

- **C-05 anatomy (nine blocks, PRD §7.5 order)** — the block set, order, and labels are
  identical at every live reuse: s08 (groceries), s17b (travel), s17c (subscriptions, $0 cap,
  payment line reads "No charge — cancellation only"), s17d (bills, live pay signature),
  s15/x4 (grant ceremony), x3 (fresh $150 mandate — "Raised from $120" is a note under the
  total, not a block), x5/x6 (declined / re-rendered), plus the canonical states in
  components.html. Domain specifics fold into the fixed slots — travel's itinerary into the
  block-2 outcome line, discretion entries like "Equivalent seats within the same cabin"
  into allowed/will-ask — never into new or renamed blocks. Allowed vs will-ask is always
  separated by a heavier ink rule. Completed mandates (s13, s17d first signature, s01c) render
  as read-only record miniatures, per PRD §7.9.3. Titles stay in neutral system voice; no
  first person on instruments.
- **Partner color carve-out:** Amex brand blue `#006FCF` (not a BB §7.5 source hex) appears
  only inside the S-02 Amex OAuth mock, on Amex's own presentation (BB §10.5 / slop-checklist
  carve-out). It is tokenized as `--partner-amex` in tokens.css and used nowhere else;
  every other hex in the collection is a BB source hex or a `color-mix` derivative.
- **One primary action per screen** is enforced by rendering prior flow stages as *completed
  document sections* (muted, stamped with approval provenance) so only the live stage carries
  a Delegate bar.
- **Status is label + color, never color alone** — every chip is a bordered square tag with
  a text label and a color tick; all ten lifecycle states appear in components.html C-09/C-15.
- **Home order 1–5** per PRD §7.2 exactly: attention (only Amber on Home) → being handled →
  coming up → one suggestion → recently handled; dock below.
- **Accessibility:** all actions ≥ 44 pt (buttons 50, rows 44–56, icon buttons 44×44; the
  S-12 filter chips sit in a 44-pt hit row with the chip visual unchanged); primary actions
  everywhere — including s10 option rows and every C-05/C-07 state in components.html — carry
  spoken-outcome `aria-label`s;
  no fixed text heights and no overflow:hidden on required copy anywhere (Dynamic Type
  wraps instead of clipping); tabular figures on every money/date/time string; contrast
  pairs audited (Amber text is ink-mixed; Stone is used for rules only, never functional
  text).
- **Travel completion beats (BB §11.5, copy-verbatim):** s17b renders the verbatim
  "**Booked.**" outcome word and both sentences ("Your itinerary, seats, fare terms, and
  receipt are in Activity. I will watch for schedule changes.") in a C-08 completion section,
  with the seed's final $4,418 shown as $382 under the $4,800 maximum.
- **Deterministic seed** (PRD §9.1) throughout: Alex Morgan, New York, household of 2,
  Amex Platinum •1005, 6 grocery orders / 1 trip / 2 cancellations / 4 paid bills in history,
  permission levels 2/2/2/2, connections American Express + Whole Foods (United offered,
  declined).

## PRD / BB conflict flags

1. **BB §9.9 approval notification copy** ("Ready to book: nonstop to Zurich, $1,184.")
   conflicts with scenario B's totals ($4,418 final / $4,800 cap, BB §11.5). The
   copy-verbatim map (BRIEF §6) governs: s19a renders the BB §9.9 body verbatim and the
   discrepancy is flagged here rather than silently reconciled.
2. **BB §11.6 subscription buttons** ("Keep it" / "Cancel subscription") differ from the
   PRD §7.5 standard Edit/Delegate pair. Copy-verbatim governs for the subscription flow
   (s17c); the nine-block anatomy is preserved, only the action labels follow BB.
3. **PRD §7.8/§7.10 et al. speak of "cards"** (status card, proactive card, connection
   card). BRIEF §3 frees card usage; The Ledger renders these as ruled rows/sections with
   the same required content. Content-complete, form-free.
4. **PRD §13 suggests React/SwiftUI with a shared tokens file; BRIEF §2 mandates static
   HTML/CSS.** BRIEF governs; tokens.css is the shared system.
5. **Scenario D dates** (bill due September 4) predate the collection's folio date
   (September 15). s17d renders scenario D as a completed document section with its own
   inline dates; the folio stays on the Home timeline. Flagged, not reconciled.

## Review self-check performed

Inventory complete (36 artifacts + index + notes + manifest, canonical names); slop checklist
walked rule by rule (no gradients, no glass, no icon tiles, no hero metrics, no numbered
kickers, no identical card grids, single stroke-family line icons, left-aligned text, no
JS, no network images); fixed core re-checked per screen (see conformance notes above).
