# V5 — The Instrument · approach notes

**Collection:** `mockups/v5-instrument/` · **Wordmark:** “Varenne” — **interim wordmark** (placeholder per
PRD §2.4 / BRIEF §1; no brand narrative is built around it; it appears only as a small-caps panel legend).
**Vibe:** Swiss modernist instrument panel (Braun × Dieter Rams). **Litmus commitment:** this Home reads as
a calibrated readout panel, not a card feed, not a letter, not a poster, not a document.

## What is structurally different from a generic PRD rendering

A generic rendering of this PRD produces: a large screen title, rounded 16-pt cards in a single column,
padded 20–24, one item per card, an iOS tab bar, and a bottom-sheet for authorization. **The Instrument
rejects all of that** and replaces it with a machine-panel grammar, applied identically on every screen:

1. **The chassis legend replaces the screen title.** Every screen is headed by a persistent engraved
   strip: small-caps panel legend left (`VARENNE · HOME · OVERVIEW`) and a **timestamped context datum**
   right (`SEP 16 · 3:45 PM`). Screens are timestamped instruments, not titled pages. No large display
   headings anywhere except onboarding mastheads and the C-05 document itself — the opposite hierarchy
   of a generic rendering (and of v1–v4).
2. **State strips replace hero moments.** Instead of a big status hero, every flow screen carries a
   **state-sequence strip** — the lifecycle as LED squares and labels (`Requested → Authorized →
   Being handled → Handled → Delivered`). The state machine is a first-class visible object (S-02
   connect sequence, S-05, S-09, S-17b header pair).
3. **Density by design.** Tightest rhythm of the five collections: module padding 12–16 (min 8 inside
   borders), section gaps 16/24, module headers 5–7px tall legends, ledger rows at 42–44 pt with four
   data columns (glyph · text · status chip · amount/date). S-12 fits **14 seeded records plus filters
   and search on one 852-pt canvas** with no scroll. Every screen is fully visible at rest.
4. **Spec-sheet key/value tables** (128-pt label column, small-caps legends, right-aligned tabular
   values) instead of paragraphs for all structured data. Money, dates, times always tabular figures.
5. **Zero radius.** Modules, buttons, chips, sheets, the device housing itself — all square (0–2 pt).
   Machined, not molded. This is the only collection where even the phone renders as a slab.
6. **Functional color only.** Ink/Graphite/Porcelain carry ~90% of every screen. Color appears
   exclusively as function: Deep Grove = action, Moss = completion/verified, Amber = needs input,
   Brick = needs attention/error, Stone = expired/inactive. Status is always **LED square + label**
   (label + color, never color alone — PRD §5/§12). No decorative color anywhere, no Oxblood in UI.
7. **Buttons are machined controls:** square, 44-pt minimum, sentence case, no shadows; one filled
   (Deep Grove) primary per screen; secondary = 1-pt Ink border on White; destructive = Brick outline.
8. **Flows render as inline document sections and SEQ plates, not a parade of sheets.** C-05 renders as
   a true modal document (White, Ink border, shadow — the only shadows in the collection, true modal
   layers only). Domain reuses (travel s17b, subscriptions s17c, cap-breach x3 step 2) render the *same
   nine-block anatomy* inline in the flow, labeled `NEXT · AUTHORIZATION`, and multi-beat flows (x3,
   s15 C-17, s18 C-18) render as labeled sequence plates (`SEQ A/B/C`, `STEP 1 OF 2`) — instrument
   calibration steps, not chat, not cards.
9. **Navigation:** a machined bottom rail — three equal square segments (Home / Activity / Wallet),
   active marked by LED square + Ink, separated from content by the docked **command bar** (C-01) with
   its 3-pt Deep Grove command tick. Detail/record pages (s13, s15, s16, x1, x2) use a back-chevron
   chassis instead of the rail — iOS push semantics, Home/Activity/Wallet stay reachable.
10. **Serif weighting: exactly one serif moment.** Instrument Serif appears only on the S-01a masthead
    (“Life, handled.”), the single BB-permitted editorial instant. Everything else — including all
    dense transactional surfaces, per the fixed core — is Instrument Sans. This restraint is the
    approach’s serif decision.

## Freed dimensions, decided from the approach (plan §3.2)

| Dimension | Decision |
|---|---|
| Layout architecture | Chassis legend + stacked hairline modules; two-column spec grids inside modules; state strips; no hero blocks |
| Information density | Highest of the five; whole seeded ledger on one screen; labels at 11-pt floor, never below |
| Card usage | Bordered flat modules (1-pt Stone, White ground) with module-header legends; no nested cards; no floating cards — modules sit directly on Porcelain |
| Radius | 0 (modules, buttons, sheets, device housing); 2 pt only on legacy micro-elements |
| Spacing scale | 4 / 8 / 12 / 16 / 24 / 32 — tight inner rhythm, 24–32 section breaks (8-pt floor) |
| Type scale | 11 legend · 13 body/data · 15–16 emphasis · 18–20 document title · 24–34 cap numerals · 46 masthead (serif, once) |
| Serif weighting | Single use: S-01a masthead only |
| Color dominance | Ink/Graphite monochrome data; functional color as LEDs, chips, action fill only |
| Navigation | Machined 3-segment rail + docked command bar; back-chassis on pushed pages |
| Sheet vs page vs inline | C-05 = modal document on scrim; domain/reuse C-05 = inline labeled document section; multi-state components = SEQ plates |
| Photography | “Sensor block”: flat tone `color-mix(Deep Grove 68%, Ink)`, hairline inset frame, registration crosshair, small-caps art-direction caption plate (BB §8.9). Home carries no photography — a deliberate instrument choice; only onboarding uses the sensor block |
| Motion/haptic intent | See below |

## Motion & haptic intent (static files; BB §7.14–7.15)

- Sheets **rise firmly** 480 ms ease-out-quart; nothing bounces. Reduce Motion → cross-fade at the same timings.
- Status changes read as **counter flips / LED state changes** (400–600 ms major state): one LED
  extinguishes, the next lights. No spinners, no progress bars, no narration (T6).
- Completions **close into a compact receipt** (S-11 card → Activity row) in 400 ms.
- Option rows **snap** like switchgear: 180 ms ease-out-quart, light selection haptic.
- Haptics: light selection on choices; **firm confirmation** on Delegate; subtle success on
  Handled/Confirmed; distinct **warning** on exception presentation (S-10, S-19c).
- The command tick pulses once (150 ms) on submit — a shutter, not a spinner.

## Accessibility decisions (PRD §12)

- Every status is LED + label + tinted plate; Stone (low contrast) is used only for LED/border, never
  for label text — expired states label in Graphite on Parchment tint.
- All C-05/C-07 actions ≥ 44 pt with VoiceOver-style outcome labels in `aria-label`
  (“Delegate: authorize up to $120, expires tonight”).
- C-05 fits its nine blocks on one 852-pt canvas with no scroll at standard sizes; blocks wrap rather
  than truncate (no `overflow:hidden` on required content anywhere).
- Functional text floor 11 px; legends are 11 px / 600 weight; contrast pairs verified against BB hexes
  (Amber on its 9% White tint ≈ 4.8:1; Grove/Moss/Brick/Graphite/Ink all ≥ 4.5:1 on their tints).

## Deterministic demo timeline (all screens dated on-canvas)

Aug 5 (Wed) onboarding + scenario A end-to-end · Sep 4 bill resolved/paid · Sep 9 weekly groceries +
cancelled-by-you beat · Sep 12 (Sat) Zurich booking, United ceremony, approval 9:41 PM · Sep 15 gym
handoff · Sep 16 (Wed) Home/Activity/Wallet/Subscriptions/Bills snapshot 3:45 PM · Sep 10 unused
upgrade expires · Oct 7+ routine steady state (groceries level 4) · Oct 14 connection-revoked beat.
Seed per PRD §9.1: Alex Morgan, New York, household of 2, Amex Platinum ending 1005; 6 completed
grocery orders, 1 completed trip, 2 cancelled subscriptions, 4 paid bills; prefs: balanced, Wednesday
delivery, nonstop, aisle, one avoided brand; levels all 2 at start (groceries → 4 after scenario F).

## PRD / BB flags (PRD §0 — surfaced, not silently resolved)

1. **Small-caps legends vs BB §6.7 “avoid all caps” and the anti-slop “no tracked uppercase eyebrow”
   rule.** The v5 approach (BRIEF §7 / plan §3.3) mandates small-caps labels. Resolution applied:
   small-caps are used **only as instrument field legends and module/table headers** (the compact
   structural labels BB §6.7 permits), never as decorative eyebrows stacked above display headings,
   never in body copy, tracking 0.06–0.10 em (never crushed). Flagged for the reviewer’s judgment.
2. **Scenario B seed conflict:** BRIEF seed says “United during scenario B,” while PRD §9.3 step 3 has
   the member declining the grant. Resolution: s17b shows the declined “Not now” beat (T5
   non-coercive); s15 shows the full proposed → approval → confirmed ceremony with provenance
   “Connected while booking Zurich, Sep 12” (BB §10.7 format). Both truths coexist on the timeline.
3. **Verbatim completion copy vs changes log:** BB §11.4 completion says “No protein changes” although
   the member approved cod-for-salmon. Resolution: completion copy rendered verbatim; the member’s
   approved substitution is logged as the changes-log/timeline entry in S-13, not contradicted on S-11.
4. **Card padding:** PRD §7 states card padding 20–24 pt; spacing is a freed dimension in round 2
   (plan §3.2) and this approach uses 12–16 pt module padding on an 8-pt floor, ≥ 8 pt inside every
   bordered container (anti-slop floor). Flagged per PRD §0.
5. **Amex blue (`#006FCF`)** appears only inside the approved partner presentation on S-02 (the
   simulated Amex-branded sheet, BB §10.5/§10.7 carve-out in the brief’s color rule); it is the single
   non-palette hex in the collection and appears nowhere else. Merchant mocks (United) render in
   palette neutrals only.
6. **“Last used” values** in connection cards follow the BB §10.7 *format* exactly; values are set to
   deterministic seed dates (“today”, “Sep 12”) rather than BB’s illustrative “yesterday/Monday”.
7. **C-17 grant anatomy vs the nine-block C-05 rubric:** the design rubric lists the C-05 nine-block
   anatomy at “every C-05 reuse,” while PRD §7.10 specifies a reduced connection-grant anatomy for
   C-17 (no payment, no cap — a grant has nothing to charge). S-15 renders the §7.10 anatomy (title,
   what-it-enables, can/cannot, duration, merchant hop, Not now), not nine blocks. Noted as a rubric
   tension per PRD §0, not silently resolved.
