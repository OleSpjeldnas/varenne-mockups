# v1-modern-house — collection notes

Route A **“modern house”**: serif-led identity moments, Porcelain/Ink forward, editorial still-life
photography direction, maximum restraint (The Row alignment, BB §1.6, §13.5).

Interim wordmark: **Varenne** — placeholder per PRD §2.4 / BRIEF §1. Set in Instrument Sans. No brand
narrative is built around it; it is scaffolding until the naming sprint concludes (BB §13.4).

## 1. Format

- Static HTML/CSS only; one file per artifact; shared `tokens.css` (palette tokens per BB §7.5,
  semantic aliases per PRD §13, geometry, type scale, and the shared base layer).
- 393 × 852 pt iPhone 15/16 Pro canvas, light mode, centered on a Parchment page. The 56 pt frame
  radius represents hardware, not a UI radius; UI radii stay in the 14–20 pt band.
- Long artifacts (S-13 record, S-14 Wallet, S-15, S-17b/c/d, S-18, X-3) render two or three
  phone frames in one file so nothing is clipped at rest; S-17b/c/d carry a third C-08
  completion frame (workspace → C-05 sheet → completion); multi-frame flow files follow the
  X-3 pattern the brief itself prescribes.
- `components.html` is a specimen sheet: every component in 393 pt columns, every required state
  from PRD §8 rendered.
- Status bar reads 9:41 (iOS convention); it is not the scenario clock.

## 2. Demo clock (deterministic)

“Now” for populated surfaces is **Wednesday, September 16** mid-afternoon. Other screens show the
moment their scenario requires (all seeded, PRD §9.1 / BRIEF §5):

- Sep 12 — Zurich booked (Swiss 53, $4,418 under a $4,800 cap, Face ID 9:41 PM); United grant
  declined, task unaffected.
- Sep 15, 7:03 PM — scenario A request; Whole Foods connected 7:06 PM; authorized 7:11 PM.
- Sep 16, 9:02 AM — salmon unavailable; cod approved 9:05 AM; handled $114.82 at 10:14 AM;
  delivered 6:12 PM (Verified state shown in S-13 and C-08).
- Sep 4 — Con Edison variance resolved ($96 adjustment removed, revised $182 paid).
- Sep 16, 2:47–2:49 PM — Paramount+ cancellation scenario (requested, authorized, completed),
  rendered on S-17c frame 3 and the C-10 timeline.
- Subscriptions active: Paramount+ $22.99 (renews Fri Sep 18), Spotify $11.99, iCloud+ $2.99,
  NYT $25.00. Cancelled history: Audible (Aug 14), Adobe Photography (Aug 28).
- Permission levels: start state all domains Level 2; S-16/S-17a/S-14 render the post-scenario-F
  state (Groceries Level 4 with the Wednesday routine), noted on each artifact label.
- Connections: American Express (onboarding), Whole Foods (Sep 15), United declined (Sep 12).

## 3. Where editorial serif appears (variation decision)

PRD §7.1 permits serif on the onboarding screen-1 masthead only; BB §7.7 permits serif for
“campaign statements … selected onboarding moments … quotations and manifesto material.” This
variation defines its serif-led identity moments as the **onboarding headlines only**:
S-01a masthead (“Life, handled.”, 44 pt) and the S-01b–S-01e headline lines (32 pt). Everything
else — every transactional, conversational, and record surface — is Instrument Sans. The member’s
quoted request is rendered as a hairline-quoted block in the sans, deliberately not in serif, to
keep quotations inside the product calm. No serif on any C-05-derived surface, ever.

## 4. Color and material decisions

- Only BB §7.5 values, always via `tokens.css` custom properties; derived tones (scrim, modal
  shadow, disabled fill) are `color-mix()` of palette values — no new hex anywhere.
- Routine cards are Parchment on Porcelain with Stone hairlines (BB §7.8: hairline borders instead
  of shadows). Pure White is reserved for the transactional surfaces: the C-05/C-07 sheets, the
  needs-attention card, and notification/Live-Activity banners. Shadows exist only on the true
  modal sheet layers.
- Amber text is used only on White (contrast ≈ 4.8:1); on Porcelain/Parchment, Amber appears as a
  chip dot with a Stone-bordered White chip so the label stays legible. Every status pairs label +
  color (PRD §12); Expired uses a Graphite label with a Stone dot so text contrast never relies on
  Stone. Verified contrast pairs: Ink/Porcelain 15.9:1, Graphite/Porcelain 7.0:1, Moss/White 7.5:1,
  Deep Grove/White 12.1:1, Brick/White 6.4:1, White/Deep Grove 12.1:1.
- Oxblood appears exactly twice, both editorial: the ceramic in the S-01a still life, and nowhere
  else. No gradients, no gold, no glassmorphism, no blur anywhere.

## 5. Photography direction (BB §8)

Real imagery is out of scope; photography is represented by warm tonal compositions plus an
art-direction caption, per BRIEF §2. Photography exists only on S-01a (full-bleed still life).
Home and every transactional surface stay photography-free (BB §7.11), which this variation reads
as restraint.

Art direction for the collection (BB §8.9): ordinary life observed with care — a lived-in city
kitchen in late-afternoon light, four dinners implied by a restrained arrangement (stone counter,
linen, one oxblood ceramic, two pieces of produce, a wood board), generous negative space,
asymmetry with precise balance, subtle grain, no people, no logos, no delivery bags, no abundance.
Campaign extensions would follow “Already done” / “Ask once”: the packed suitcase by the door, the
return box gone from the hall, the boarding pass with the passport. Rejected shorthand: private
jets, champagne, gold cards, black marble, white gloves, any staff figure.

## 6. Motion intent (BB §7.14; files are static)

- Feedback (chips, options, steppers): 150–220 ms, ease-out quart, light selection haptic.
- Standard transitions (Home ↔ workspaces, filters, record push): 250–400 ms, ease-out quart.
  Cards settle into place; no bounce, no elastic easing.
- The authorization sheet rises with a firm, controlled 400–600 ms transition over an Ink scrim;
  it never slides playfully. Reduce Motion replaces the rise with a same-timing cross-fade.
- Completion closes into a compact receipt: the C-05 sheet contracts into the C-06 status card
  (400–600 ms); at verification the Live Activity collapses to “Handled.” for 15 minutes.
- No progress bars, spinners, streaming “thinking” states, or pulsing dots anywhere (T6). The
  listening state shows a static level mark, never an animated waveform.

## 7. Haptic intent (BB §7.15)

- Light selection: preference options, filter chips, stepper segments.
- Firm confirmation: Delegate on every C-05 and the grant ceremony’s Connect.
- Subtle success: “Handled.” / “Booked.” / “Paid.” — never a triumphant buzz.
- Distinct warning: exception presentation (S-10, S-19c) and cap-breach notices (X-3).
- Silent by default otherwise; no completion sounds in the demo.

## 8. Accessibility notes (PRD §12 / BB §7.16)

- All C-05/C-07 actions are ≥ 50 pt tall (buttons) or 56 pt (option rows); icon buttons 40–44 pt
  with `aria-label`s written around outcomes and authority (e.g., “Delegate: authorize up to one
  hundred twenty dollars, expires tonight”).
- Every status chip pairs a text label with a colored dot; color never carries meaning alone.
- Tabular figures (`.num`) on every amount, date, and time.
- The C-05 sheet fits its nine blocks without scrolling at standard size; blocks 3, 5, 6, 7 use
  wrapping text with no fixed heights, no ellipsis, no overflow clipping, so Dynamic Type at the
  largest standard size grows the sheet rather than truncating (scrolling is acceptable only beyond
  standard sizes). S-01c’s miniature preview is `aria-hidden` decorative.
- Contrast pairs listed in §4 all meet WCAG AA for their sizes.

## 9. PRD/BB conflict flags (not silently resolved)

1. **Serif scope.** PRD §7.1 says serif is permitted on the onboarding screen-1 masthead only;
   the collection brief authorizes variation-defined “equivalent editorial identity moments.”
   This collection uses serif on onboarding headlines only (see §3) and flags the PRD/collection
   divergence for the naming-and-identity pass.
2. **Approval notification copy.** BB §9.9 verbatim (“Ready to book: nonstop to Zurich, $1,184.”)
   conflicts with scenario B’s actual cap/final ($4,800 / $4,418). The verbatim-map rule wins;
   the number difference is flagged here for the copy pass.
3. **“No protein changes.”** BB §11.4’s completion copy is verbatim even though the member
   approved one substitution (salmon → cod). The changes log carries the substitution explicitly
   so the compliance line and the audit never contradict each other in the record.
4. **Amex blue and card art.** BB §10.5 sanctions Amex-blue partner presentation, but the
   collection hard rule admits only BB §7.5 hex values. S-02 therefore renders the partner surface
   typographically (Ink on White, equal-confidence lockup) and the card art as a Deep Grove tile
   with the last four digits. Partner-approved assets remain pending, like the protection copy.
5. **Protection copy.** Every protection line renders with the **[pending partner/legal]** marker
   visible (PRD §2.4); none of it may ship without approval (BB §10.4, §10.9).
6. **Seed vs. scenario levels.** BRIEF §5 start levels are all 2; scenario F ends at Groceries
   Level 4. Screens state which clock they render (§2) so Wallet, Limits, and the Groceries
   workspace agree with each other (Level 4) while C-14 documents the Level-2 start state.
7. **Weekly digest.** Reserved as a Home entry point only, out of demo scope (PRD §10); no
   placeholder UI was invented for it.

## 10. File-format notes for reviewers

- `index.html` links all 36 artifacts in BRIEF order plus the three library files.
- Artifact labels above each frame name the screen, component, and state shown.
- No JS anywhere; no network images; Google Fonts (Instrument Sans/Serif) is the only external
  reference, with system-font fallback stacks intact.
