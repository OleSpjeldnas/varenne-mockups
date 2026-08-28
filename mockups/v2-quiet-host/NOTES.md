# NOTES — v2 “quiet host”

Variation: **Route B “quiet host”** (BB §13.5) — sans-led, Deep Grove + warm neutrals
dominant, intimate residential imagery, softest surface separation. Aman alignment.
Collection: `mockups/v2-quiet-host/`. 36 design artifacts + index + this file + MANIFEST.

## 1. Interim wordmark

**Varenne** is the interim placeholder wordmark (BB §2.4, BRIEF §1), set in Instrument Sans
600 with slight positive tracking (0.02em), capital V. It is scaffolding: no brand narrative
is built around it anywhere in this collection. It appears as: nav wordmark (onboarding),
notification banner icon (“V” monogram on a Deep Grove rounded square — the app-icon
direction, BB §7.4), and lockup partner on S-01d/S-02 (“Varenne × American Express”).

## 2. Variation decisions (what makes this v2)

- **Sans-led.** Instrument Sans carries everything. Instrument Serif appears **only** on the
  S-01a masthead (“Life, handled.”) — the single editorial identity moment this variation
  defines. Completion words, exception titles, everything transactional: sans only
  (BB §7.7: never serif on transactional surfaces).
- **Deep Grove presence.** Beyond the universal primary button, Deep Grove anchors: the Home
  host band (S-03/S-04), the Live Activity / lock-screen surfaces (S-19a–d), the instrument
  card (S-14), solid status glyphs, tab-bar active state. Porcelain-on-Deep-Grove text
  (11.1:1) and Stone-on-Deep-Grove secondary text (7.3:1) both clear contrast.
- **Softest surface separation.** Cards are Parchment tonal fills on Porcelain with **no
  borders** (inset-grouped rhythm with 8 pt gaps); hairlines (Stone) appear only inside
  multi-part cards, lists, and the authorization sheet. No shadow on any card — shadows exist
  only on true modal layers (C-05, C-07, C-17 grant sheet, their inline panels).
- **Intimate residential imagery.** Photography (as warm tonal blocks + BB §8.9-style
  art-direction captions, per BRIEF §2) appears only on Home (S-03 host band) and onboarding
  (S-01a full-bleed). Direction: entryways, kitchens, late-afternoon light, warm wood/linen/
  stone, no people, no logos, no delivery bags — evidence of being looked after.
- **Radius:** 14 for rows/compact, 16 for standard cards, 20 for sheets and lock cards — the
  middle-soft end of the 14–20 range, suiting the “quiet host” atmosphere.

## 3. Motion intent (BB §7.14; nothing animated in these static files)

- Feedback 150–220 ms (ease-out): chip selection, option rows, filter pills.
- Standard 250–400 ms: navigation pushes; the docked input expanding into the compose sheet
  (S-05); tab switches.
- Major 400–600 ms, firm and controlled: **the C-05 sheet rises** (S-08) and settles without
  bounce; after Delegate it **closes into the compact C-06 status card** (the §7.6 inverse of
  “a completed task closes into a compact receipt”).
- Completion: quiet state change to Moss — no confetti, no oversized checks.
- Live Activity: state changes only; the exception state colors the surface Amber; completion
  collapses to “Handled.” for 15 minutes, then clears.
- **Reduce Motion:** all sheet rises/collapses become fades at identical timings.

## 4. Haptic intent (BB §7.15)

- Light selection: preference options (S-06), exception rows (S-10), filters, starter tiles.
- **Firm confirmation:** Delegate success after Face ID (S-08) and every C-05 reuse
  (travel/bills/routine sheets, C-17 grant acceptance).
- Subtle success: completion (S-11) and follow-through verification.
- **Distinct warning:** exception sheet presentation (S-10) and cap-breach state (X-3).

## 5. Accessibility notes (PRD §12)

- Contrast pairs used (all ≥ 4.5:1 unless noted): Ink/Graphite on Porcelain, Parchment,
  White; Porcelain on Deep Grove (11.1:1); White on Amber (4.84:1), Brick (7.7:1), Moss
  (7.5:1), Graphite (8.8:1); Ink on Stone chip (10.3:1). Stone is never text on light
  surfaces. Amber is never used as text: it appears as a chip fill (White label, 4.84:1)
  and as accents (the S-19c chevron); the S-19c decision label is Graphite on Porcelain
  (8.2:1).
- Every status chip pairs label + color (C-15 renders all ten; lifecycle states are
  distinguishable by label alone).
- All C-05/C-07 actions ≥ 44 pt (primary 50 pt, option rows 56 pt); aria-labels written
  around outcomes and authority (e.g. “Delegate: authorize up to one hundred twenty dollars,
  expires tonight”).
- Secondary controls rendered below 44 pt keep their visual size — 32 pt memory-delete
  buttons (S-14), 34–36 pt action chips and filter pills — with invisible padding specified
  to ≥ 44 pt hit areas in implementation.
- Dynamic Type: C-05 blocks 3/5/6/7 wrap — no fixed heights, no ellipsis, no white-space
  truncation — so they reflow at large sizes; scrolling begins only beyond standard sizes,
  per PRD §12. The default sheet fits 852 pt without scrolling.
- Tabular figures (`font-variant-numeric: tabular-nums`) on every money, date, and time.

## 6. Deterministic seed (PRD §9.1 / BRIEF §5) as rendered here

“Now” = Wednesday, September 30, 2026, 9:41 (status-bar time per Apple convention). Two
fixed frames share that 9:41 convention; every date in the collection resolves inside one
of them:

- **Populated frame — Wednesday, September 30, 9:41 AM** (the “Good morning” host band):
  Home, Activity ledger, the four workspaces, Wallet, notifications and Live Activity, and
  X-4 (Whole Foods revoked and the routine paused today, September 30). Today’s routine
  grocery order is confirming (update by 10:30 AM) for delivery today 5:00–6:00 PM.
- **Grammar frame — Saturday, September 12, 9:41 PM** (“Expires tonight”, update by
  10:30 PM): scenario A composition S-05–S-11, the S-13 record (delivered Wednesday,
  September 16, 5:41 PM), scenario B (Zurich booked Sep 12 for Sep 17–20), and the C-05
  edge states X-3/X-5/X-6.

Alex Morgan, New York, household of 2 (Jamie), Amex Platinum ending 1005 (tokenized).
Connections: Amex (onboarding), Whole Foods (Sep 12, groceries), United (Sep 12, Zurich —
MileagePlus). Levels: Groceries 4 (standing routine after scenario F), Travel/Subscriptions/
Bills 2. Ledger shows the seeded history (≥6 grocery completions incl. Sep 9 $121.37, Sep 2
$116.90, Aug 26 $118.02; Boston trip Aug 14 $862; Audible cancelled Aug 18; paid bills
Sep 4 $182) plus scenario outcomes (Paramount+ cancelled/verified; Zurich booked $4,418;
grocery routine Sep 23 $109.44) and the live states (groceries handling today, gym Needs
attention, expired table reservation, cancelled duplicate). Scenario A beat data verbatim:
cod same price / chicken save $14; “Handled. Whole Foods, $114.82, delivery Wednesday
5:00–6:00 PM”; “$382 under your maximum” is rendered on the S-17b Zurich trip card as the
travel compliance line ($4,418 paid against the $4,800 maximum, Moss) beside the BB §11.5
completion (“Booked.” and the itinerary/receipt sentence); travel recommendation/reason
per BB §11.5.

## 7. PRD/BB conflict flags (flagged, not silently resolved)

1. **Amex blue.** BB §10.5 permits Amex blue inside the approved partner presentation
   (S-01d/S-02), but the BRIEF hard rule restricts every color to BB §7.5 hexes via tokens
   and the slop checklist flags default blues. Resolution: Amex appears **typographically**
   (equal-confidence lockup, verbatim trust copy, card-art placeholder in Graphite). Flagged
   for the partner-guidelines pass.
2. **Grocery compliance line.** BB §11.4 completion reads “Within budget. No protein
   changes.” while the same scenario substitutes cod for salmon (an approved primary-protein
   change) and PRD §7.8 requires a changes log. Resolution: the verbatim compliance line
   stands (copy-verbatim map), and the changes log records the cod substitution; the tension
   is noted here rather than harmonized away.
3. **Subscription sheet actions.** BB §11.6 gives the cancellation sheet “Keep it / Cancel
   subscription” while PRD §7.5/T3 fixes the C-05 anatomy with Edit/Delegate slots. S-17c
   renders the nine-block anatomy with BB’s two labels in the secondary/primary slots and
   a $0 maximum (no spend); flagged rather than silently normalized to Edit/Delegate.
4. **Rotating placeholder.** PRD §7.2 rotates the input-bar placeholder; static files render
   one deterministic example per screen (C-01 lists the convention).
5. **Ceremony day counts.** “Expires in 24 hours” (travel sheet) approximates PRD’s “one-time
   mandates always expire” for a booking context; flagged in case legal wants a wall-clock
   time like the grocery sheet’s “Expires tonight.”
6. **Grant-ceremony blocks.** The C-17 grant sheet (S-15) follows PRD §7.10’s own grant
   anatomy: title, outcome, allowed, will ask, duration, actions. No cap or payment block is
   rendered because no money moves on a connection grant; every other block keeps the
   identical order and styling of C-05.

## 8. Self-check summary

- Hex audit: only BB §7.5 values in `tokens.css`; the only rgba() uses are Ink-derived
  alpha for the modal scrim and modal-only shadows (no gradients anywhere; grep-clean for
  `#7c3aed|glass|backdrop-filter|sparkle|confetti`).
- No JS anywhere; single external dependency (Google Fonts) per BRIEF.
- `[pending partner/legal]` marker present on every protection line (S-01c, S-08, S-13, S-16,
  S-17b, S-17d, X-3, X-5, X-6, components C-05/C-17).
- One primary action per screen; no progress bars, no narration, no celebration, no
  sparkles; icons are one line set (1.5 stroke) with the four domain glyphs in-system.
- Copy pass: BB §11.4 mandate sentence (blocks 5–6), §11.5 recommendation, §11.6
  cancellation sheet and completion, §11.7 variance response and resolution, §9.9
  notification bodies, §11.3 onboarding, §10.7 connection cards all verbatim. Em-dashes
  outside quoted copy were rewritten to periods/colons; the only remaining em-dashes are
  in PRD/BB-verbatim strings, a member’s quoted request, and invisible comments.
