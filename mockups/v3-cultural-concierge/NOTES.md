# NOTES — v3 "cultural concierge"

Route C per BB §13.5: bolder sans scale/weight contrast, Oxblood editorial moments,
surprising composition and cropping, campaign energy (Jacquemus alignment). Everything
not listed here follows the shared hard rules in `mockups/BRIEF.md`.

## 1. Interim wordmark

"Varenne" is the founder-supplied **interim placeholder** (BRIEF §1, PRD §2.4). It is set in
Instrument Sans 700, tracking −1.5%, Ink. It is scaffolding: no lockup rules, no monogram,
no brand narrative. Every surface would be re-set once the real name clears.

## 2. Where this variation spends its Oxblood and its serif

Oxblood is "rare editorial accent, high-emotion campaign use" (BB §7.5–7.6), and Instrument
Serif is permitted only at editorial identity moments, never on transactional surfaces
(BB §7.7, §7.11). Route C defines exactly three kinds of moment:

1. **The onboarding masthead** (`s01a`): "Life, handled." in Instrument Serif, set in Oxblood
   on Porcelain beneath a hard-cropped Deep Grove tonal field. This is the campaign frame and
   the only serif headline in the product.
2. **The member's own words**: verbatim request quotes in `s05`, `s06`, `s13`, `s17d` (panel 3,
   scenario D), `x1`, `x2` are set in Instrument Serif with a 3 pt Oxblood rule. BB §7.7
   permits serif for "quotations"; Route C makes the member's voice the editorial voice. The
   concierge's numbers, limits, and mandates stay strictly sans.
3. **Two small Oxblood signatures**: the 28 × 4 rule under Home greetings (`s03`, `s04`, `x4`)
   and the reassurance line "Start with one small thing." on the empty Home. Example-request
   quotation marks on onboarding screen 2 are also Oxblood.

No Oxblood and no serif appear on any C-05/C-07/C-08 surface, in Wallet money rows, in the
authorization sheets inside `s15/s16/s17b/s17c/s17d/x3/x5/x6`, or in any status chip. Deep
Grove remains the only action color; Moss the only completion color; Amber/Brick strictly
functional.

## 3. Composition and cropping (Route C energy)

- `s01a` crops the tonal "photograph" hard against the status area; the masthead breaks the
  field's bottom edge. Confident crop, generous negative space (BB §8.3).
- Display type is bolder and larger than the other routes: 36–64 pt at 700 weight with
  −2.5–3% tracking; section titles 17 pt at 640; body 15 pt at 430. Adjacent steps keep
  ≥1.25× contrast, so hierarchy is read in two glances.
- Home greeting is a two-beat lockup (small Graphite date line, large Ink greeting) with the
  Oxblood rule as the only flourish. No photography on populated Home; the empty Home carries
  one tonal block with an art-direction caption.
- The `components.html` sheet is laid out as labeled 393 × 852 panels so every state renders
  at true scale; long screens (`s03`, `s12`-adjacent `s13`, `s14`, `s15`–`s18`) render two
  panels (at-rest + continuation) rather than clipping content; `s17d` renders three —
  workspace, payment sheet, and the scenario D record.

## 4. Photography direction (BB §8, stand-ins only)

No network imagery. Every photographic slot is a flat warm tonal block (Deep Grove, Parchment,
or Oxblood field) plus an 11 pt art-direction caption naming the intended frame, per BRIEF §2.
Casts used: onboarding 1 "a suitcase by the door, packed before you asked"; empty Home "a
kitchen counter before the week begins"; lock-screen wallpaper "warm tonal field". Final
photography should be late-afternoon natural light, warm neutrals, subtle grain, no people
in uniform, no luxury shorthand (BB §8.2–8.7). Photography appears only on Home and
onboarding; never on transactional surfaces.

## 5. Motion intent (BB §7.14; nothing animates in these static files)

- **Sheets rise firm and controlled**: C-05/C-07/C-17 rise 480 ms, ease-out quint
  (`cubic-bezier(0.16, 1, 0.3, 1)`) with the scrim fading 320 ms. Reduce Motion replaces both
  with 320 ms cross-fades (PRD §12).
- **Cards settle, never bounce**: list rows and Home sections enter at 320 ms with 8 pt
  overshoot-free settle; stagger ≤40 ms per row.
- **Completion closes into a receipt**: C-05 confirmed → C-06 status card is a 480 ms
  collapse-and-close; the lock-screen Live Activity collapses to "Handled." over 400 ms and
  clears after 15 minutes.
- **State changes only**: no spinners, progress bars, streaming narration, pulsing dots, or
  marquee placeholders anywhere (PRD T6, slop checklist).
- **Rotating placeholder** (C-01): crossfades every 4 s between the three seeded example
  requests; a static render shows one.

## 6. Haptic intent (BB §7.15)

| Moment | Haptic |
|---|---|
| Preference option / filter / tab | Light selection (UIImpactFeedbackGenerator.light) |
| Delegate confirmed on C-05/C-17 | Firm confirmation (UITapticImpact medium-soft, once) |
| Completion verified (C-08 verified) | Subtle success (notification feedback, success, low) |
| Exception sheet presented (C-07, Amber LA) | Distinct warning (UINotificationFeedbackGenerator.warning) |
| Face ID declined (x5) | Light impact only; no warning pattern, no urgency |
| Sheet dismissed by scrim tap | None |

Sound: silent by default everywhere, including completion.

## 7. Deterministic timeline used across screens (PRD §9.1 seed, extended where the PRD is silent)

- Member: Alex Morgan, New York; household of 2; Amex Platinum ending 1005 connected Sep 7.
- Pre-seed: 6 grocery orders Jul 29–Sep 2 ($126.73, $138.44, $129.90, $117.26, $131.15,
  $142.10; placed by guest checkout — Whole Foods only connects during scenario A); 1 trip
  (Lisbon, Jun 12, $2,340); 2 cancelled subscriptions (NYT All Access Jul 14, Audible Premium
  Aug 3); 4 paid bills (Con Edison Jun $118.40, Con Edison Jul $109.72, Verizon Aug 6 $79.99,
  Con Edison revised $182.00 on Sep 4).
- Scenario D anchored early: Aug 26 variance noticed ($164 above a ~$114 average, $96 one-time
  adjustment), dispute authorized Aug 27, adjustment removed Aug 29, revised bill $182 due
  Sep 4, paid Sep 4 8:03 AM. This keeps BB §11.7's "due September 4" copy internally consistent.
- Scenario A: Sep 8 5:58 PM request → Balanced 5:59 → Whole Foods connected 6:04 → authorized
  6:12 Face ID → Sep 9 2:47 PM salmon exception → Cod 3:02 PM → delivered 5:38 PM →
  verified 5:41 PM. `s03` snapshots 5:12 PM Sep 9 (order in flight, exception resolved,
  Zurich prepared on Sep 9 11:24 AM awaiting approval).
- Scenario B: approved Sep 12, 9:41 PM (PRD §7.9 provenance example), $4,800 cap, final
  $4,418; United offered and declined. The "Booked." completion and "$382 under your
  maximum" compliance line render on `s17b` panel 1. Scenario B's later hotel-rebook beat
  (PRD §9.3 beat 6) is deliberately not mocked: PRD open question 5 leaves it open and
  BRIEF §5's required-beat list omits it. Scenario C: Paramount+ cancelled Sep 15, access ends
  Sep 18, verified Sep 19. Scenario D's full exchange — request, concierge response, the
  two-step contest-then-pay authorization, and completion — renders verbatim on `s17d`
  panel 3. Scenario F: "Groceries this week." Sep 29, routine formed (Groceries level 4),
  so `s17a` is dated Oct 1 and its routine order is scheduled, not pending approval.

## 8. PRD/BB conflict flags (flagged, not silently resolved)

1. **"No protein changes" vs the cod substitution.** BB §11.4 completion copy is verbatim
   ("Within budget. No protein changes. Receipt saved.") yet scenario A's approved exception
   is exactly a protein change. Rendered verbatim on `s11`/`s13` as the copy map requires;
   the substitution is logged in the changes log and timeline. Recommend BB revises to
   "No unapproved protein changes."
2. **Proactive notification amount.** BB §9.9's canonical proactive example says "$29.99
   next week"; the seeded Paramount+ price is $22.99. The notification copy is verbatim per
   the copy map, so the lock-screen stack shows the canonical example while Home/`s17c`
   use the seed's $22.99. Flagged for BB to reconcile.
3. **Address and household detail.** PRD §7.1 requires a "likely address" and Wallet shows
   household members; the seed names neither. Invented deterministically (128 Perry Street,
   Apt 4; Jordan Morgan, approval required over $500) and marked here. Not part of the seed.
4. **Amex lockup art.** BB §10.5 prescribes an approved endorsement lockup; none exists yet.
   Mocks use a typographic "Varenne × American Express" lockup in neutral type (no Amex blue,
   which is outside the audited palette). Partner art is pending.
5. **Protection copy.** Every protection line carries the visible [pending partner/legal]
   marker (PRD §2.4, §8 C-05; BB §10.4, §10.9). Nothing here is cleared to ship.
6. **C-09 "composing" row.** PRD §5 gives state 1 no member-facing label; the components
   sheet renders it with a muted "no label while composing" note rather than inventing one.
7. **C-17 anatomy.** PRD T3 says C-17 "reuses" the C-05 nine-block anatomy, while PRD §7.10
   itself enumerates fewer blocks for the grant ceremony (no payment block — access grants
   move no money; block 3 becomes "Cost of connecting"). Built per §7.10's enumeration; the
   deviation is recorded in MANIFEST rather than silently resolved.
8. **At-rest fit — measured, flagged, not yet remediated.** §3 claims long screens render
   continuation panels "rather than clipping content". A headless-browser render of every
   file at 393 × 852 (web fonts loaded, DOM geometry measured) found real clipping at rest
   that review rounds 1–2 passed without a renderer:
   - C-05 sheets taller than the 852 pt frame (top of the mandate cut; PRD §7.5 requires the
     full mandate readable without scrolling): `x6` −182 px, `x3` panel 2 −55, `s16` panel 2
     −36, `x5` −31, `s08` −17; `components` P3/P4 sheet content internally clipped 72/106 px.
   - Fixed-height `.content` windows clipping their last sections: `s17a` −653, `s17c` −650,
     `s17d` panels 1/3 −495/−245, `s17b` panel 1 −464, `s14` −406/−154/−51, `s13` panel 2
     −281, `s12` −277, `s04` −249, `s16` panel 1 −191, `x4` −104, `x2` −52, `s03` panels 1/2
     −39/−45.

   Remediation when scheduled: tighten the six C-05 sheet spacings first (money surfaces,
   PRD §7.5), then split the worst content panels into continuation panels per §3's own
   pattern. Flagged here rather than silently resolved; no panel splits or sheet resizes
   were made in this round.

## 9. Accessibility notes (PRD §12)

- All C-05/C-07/C-17 actions are ≥44 pt (52–60 pt in practice); radio rows 60 pt.
- C-05 blocks 3/5/6/7 are plain flowing text with no fixed heights or ellipsis, so Dynamic
  Type at large sizes wraps instead of truncating; the sheet grows upward and scrolls only
  beyond standard sizes.
- Every status chip pairs a text label with its color; the lock-screen exception surfaces the
  Amber border together with the "Needs your input" label.
- VoiceOver strings are written around outcomes and authority (e.g. "Delegate: authorize up
  to one hundred twenty dollars, expires tonight") and appear as aria-labels on primary
  actions in `s08`, `x3`, `x5`, `x6`, `s16`, `s17b`, `s17c`, `s17d`.
- Contrast pairs used: Ink on Porcelain/Parchment/White; Graphite on Porcelain/White; White on
  Deep Grove/Oxblood/Amber app icon. Stone is used for borders and expired accents only,
  never for body text.
