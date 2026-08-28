# NOTES — v4 “The document”

**Collection:** `mockups/v4-the-document/` · **Variation:** Route A×B synthesis (BB §13.5:
Route A editorial identity + Route B product atmosphere) — the BB-recommended final
direction. 36 design artifacts + this file + `MANIFEST.md` + `index.html` + `tokens.css`.

All screens: 393 × 852 pt canvas, light mode only, static HTML/CSS (no JavaScript),
deterministic seed data per PRD §9.1 / BRIEF §5. Snapshot moment for populated screens:
**Tuesday, September 15, 2026** (dates verified against the 2026 calendar: Sep 2/9/16 are
Wednesdays, Sep 17 Thursday, Sep 20 Sunday, Sep 4/11 Fridays).

---

## 1. Variation decisions (what makes this “The document”)

**Serif map (the entire editorial-serif surface of this collection).** Instrument Serif
appears in exactly these places and nowhere else:

1. `s01a-life.html` — the onboarding screen-1 masthead (“Life, handled.”), explicitly
   permitted by PRD §7.1 / BB §7.7.
2. `s01b`–`s01e` — the four remaining onboarding headlines. BB §7.7 itself permits serif
   for “selected onboarding moments”; onboarding is a narrative sequence, not a
   transactional surface. Flagged below as a deliberate extension of the PRD’s narrower
   “screen-1 masthead only” wording.
3. `s04-home-empty.html` — the new-member greeting (“Good evening, Alex.”), the one
   editorial identity moment on the calm operating view. Populated Home (`s03`) carries no
   greeting and therefore no serif.

Serif never appears on: any C-05/C-07 sheet, completion, handling, activity, wallet,
domain workspaces, notifications, Live Activities, edge states, or `components.html`
(the type specimen swatch excepted, as documentation). The wordmark “Varenne” is **always
the primary sans** (BRIEF §1 binds this; BB §2.4/§7.7).

**Document-like authority, concretely:**
- Ledger-type content (Activity, Coming up, connection history, subscription lists) is a
  **ruled list** on Porcelain — hairline rows, no boxed cards. Cards are reserved for
  grouped objects (status, plans, connections).
- The C-05 sheet reads as a signed instrument: grabber, neutral title, outcome sentence,
  then ruled block rows; block 6 (“Will ask before”) gets an **Ink-weight rule** above it
  so the allowed/ask boundary is visible at a glance (BB §7.11 “separate allowed
  discretion from required approval”).
- Tabular figures on every amount, date, and time; amounts right-aligned in ledgers.
- Sentence case everywhere; no all-caps labels anywhere in the collection.

**Quietest transactional surfaces:** Porcelain field → Parchment cards (hairline Stone
borders, no shadows) → White only on true modal sheets (C-05, C-07, grant sheets, Amex
partner sheet), their specimen miniatures, and small controls (chips, pills, the input
bar, icon discs). Every non-modal card surface — status, proactive, preference, plan,
variance, failure, attention, steppers, mandate/recourse miniatures — is Parchment, so
the one routine pure-White surface remains the authorization sheet itself (PRD §7.5).
Shadows exist only on those modal layers (BB §7.8; enforced by construction). Deep Grove
is the only fill used for primary actions; it never appears as decoration.

**Type system:** steps 11 · 14 · 18 · 23 · 29 · 37 px (adjacent ratios ≥ 1.25), Instrument
Sans 400/500/600; SF Pro (system stack) only in the status bar and lock-screen clock, per
PRD §13. Body 14, secondary Graphite 14/11, headings 18/23, large title 29, cap amount 37
semibold (largest text on any sheet).

**Geometry:** 8-pt grid; card padding 18–24; section spacing 12–32 within screens (the
BRIEF's 32–48 is used for top-level section rhythm where space allows — Home, Wallet,
record detail, and Activity use tighter 12–16 pt rhythm to keep every screen complete at
rest within 852 pt with no clipping);
radius 16 (cards) / 20 (sheets) / 14 (buttons) / pill (chips only). One primary action
per screen: the single Deep Grove button (or single recommended option) on each surface.

**Iconography:** one hand-built line set, 1.5 px stroke, round joins: four domain glyphs
(groceries basket, travel plane, subscriptions repeat, bills document) plus a small
utility set (mic, search, chevrons, check, face ID, receipt, person, clock, phone).
No sparkles, no robot/chat heads, no shields as marks; icons label consequential actions,
never replace them.

## 2. Motion intent (BB §7.14 — nothing is animated in these static files)

- Feedback 150–220 ms: option selection on C-02, chip taps, filter changes — light
  selection haptic; cards settle (ease-out quart), never bounce.
- Standard 250–400 ms: sheet rise for the concierge entry and domain pushes.
- Major 400–600 ms: the **C-05 authorization sheet rises with a firm, controlled
  transition** over a flat ink scrim; on Delegate + Face ID success it **closes into the
  compact status card** (the BB §7.14 “completed task closes into a compact receipt”
  pattern run in reverse on entry); completions close into the C-08 card and the
  collapsed “Handled.” Live Activity.
- No progress bars, no spinners, no streaming narration, no pulsing dots anywhere (T6);
  handling is state changes only. Reduce Motion swaps sheet rises for fades at identical
  timings (PRD §12).
- Live Activities change state only; the C-18 “connecting” line is a state change, not a
  loop.

## 3. Haptic intent (BB §7.15)

- Light selection: preference options, filters, tab switches, option cards.
- **Firm authorization confirm**: Face ID success on Delegate / Cancel subscription /
  Connect — the moment authority transfers.
- Subtle success: C-08 completion and the “Delivered.” verification.
- Distinct warning: exception presentation (S-10, S-19c) and cap-breach chain (X-3).
- Silent by default otherwise; no completion sounds.

## 4. Photography direction (placeholder handling, BRIEF §2 / BB §8.9)

Real imagery is out of scope, so photography is a **flat warm tonal block** (Parchment
field with a Porcelain inset plate) plus an art-direction caption quoting BB §8.9 — no
illustrations, no gradients, no fake imagery. It appears only where BB §7.11 permits
photography: onboarding screen 1 (`s01a`). Art direction for the eventual shoot:
late-afternoon natural light, a lived-in city kitchen, four dinners suggested through a
restrained arrangement of ingredients, warm stone/wood/linen tones, generous negative
space, subtle grain, no people, no logos, no delivery bags. The remaining onboarding
screens use no photography, per BB §11.3.

## 5. Interim wordmark

**“Varenne”** is the founder-confirmed interim placeholder (BRIEF §1), set in Instrument
Sans 600 with generous tracking, treated as scaffolding only. No monogram, app icon, or
brand narrative is built around it in this collection; nothing here should survive a
rename unchanged.

## 6. PRD / BB conflict flags (surfaced, not silently resolved — 12 total)

1. **Serif beyond screen 1.** PRD §7.1 permits editorial serif for the screen-1 masthead
   only; the v4 brief directs “serif titles” and lets the variation define equivalents.
   Resolution used: onboarding headlines + empty-Home greeting only (§1 above). Flag for
   review.
2. **Scenario A completion line.** BB §11.4 / PRD §9.2 render “Within budget. No protein
   changes.” on an order that includes an approved cod-for-salmon substitution. Kept
   verbatim as the compliance line; the approved substitution is listed separately in the
   changes log so the record is honest. The line is read as “no *unapproved* protein
   changes.” Flagged to copy review.
3. **Scenario C buttons.** PRD §7.5 fixes C-05 actions as “Edit / Delegate,” but BB §11.6
   specifies “Keep it / Cancel subscription.” The sheet keeps the nine-block structure
   and substitutes the domain-appropriate action pair, with Face ID on the consequential
   action. Flagged.
4. **Travel C-05 “Allowed without asking.”** BB §11.5 provides “Ask before changing
   airline, cabin, dates, or total” but no discretion line. A minimal, authority-neutral
   line (“Book the recommended itinerary exactly as shown.”) was written in BB §6 voice to
   preserve the nine-block contract. Flagged for copy review.
5. **Notification specimens vs. seed.** BB §9.9 bodies are verbatim specimens (e.g.
   “nonstop to Zurich, $1,184”) whose numbers don’t match the seeded Zurich booking
   ($4,418). Kept verbatim per BRIEF §6 and labeled as specimens.
6. **Amex brand color.** BB §10.5 permits Amex blue in approved partner presentation, but
   BRIEF §3 hard-limits the collection to the BB §7.5 palette. The S-02 partner sheet is
   therefore set in palette neutrals; partner-guideline color application is deferred.
7. **Permission levels at start vs. snapshot.** Seed says all domains start at Level 2;
   the populated snapshot is post-scenario-F, so Groceries shows Level 4 (standing
   routine) in `s14`/`s16`/`s17a`. First-time flows (`s06`–`s11`) show the Level 2 world.
8. **“Last 3 completions” / seed history.** The seed’s 6 grocery orders, 1 trip, 2
   cancellations, 4 paid bills are honored; only the most recent rows fit each screen at
   rest, with quiet “earlier” affordances.
9. **Section spacing.** BB §7.8 prefers 32–48 pt section spacing; dense audit surfaces
   (Home, Wallet, record detail, Activity) compress toward the low end (12–16) to satisfy the
   no-clip “complete at rest” rule within 852 pt. Treated as within the document-density
   intent of this variation; flagged for reviewer judgment.
10. **Weekly brief.** PRD §10 reserves (but does not specify) a Home entry point; it
    appears as one quiet row on `s03` only.
11. **X-6 secondary action.** PRD §7.5 fixes the C-05 action pair as “Edit / Delegate”;
    `x6` relabels the secondary action “Back to options” because the fare changed under
    review — editing the sheet cannot restore the price the member saw. Structure,
    authority, and Face ID gating are unchanged. Flagged.
12. **$0-cancellation protection line.** PRD §8 fixes block 8 as “Protected purchase —
    covered up to the authorized total,” which reads falsely against a $0 cap. `s17c`
    adapts the line to “Protected cancellation — no charge is made under this
    authorization” for no-purchase mandates, keeping the `[pending partner/legal]` marker.
    Flagged for legal copy review.

## 7. Accessibility notes (PRD §12)

- Status is always label + color (chips pair a text label with a dot); lifecycle states
  are distinguishable without color.
- All C-05/C-07 action targets ≥ 50 pt; option rows 48–58 pt; exception options and
  sheet buttons comfortably above 44 pt.
- Contrast pairs used: Ink on Porcelain/Parchment/White; Graphite on Porcelain/Parchment/
  White (≥ 7:1); White on Grove (12:1); Moss/Brick text on White or Porcelain; **Amber
  text only on White (≈ 4.8:1)** — on Parchment/Porcelain surfaces the Amber signal is
  carried by the icon, dot, or border with the label set in Graphite (Amber on Porcelain
  computes ≈ 4.41:1 and is not used for text); on Ink surfaces secondary text is Stone
  (≈ 10:1), never Graphite; small text is never set in Amber on Ink.
- The C-05 sheet fits with all nine blocks visible at rest at standard size; blocks
  3/5/6/7 use full-width ruled rows that reflow under Dynamic Type at large sizes (the
  block rows are single-column and wrap rather than truncate).
- VoiceOver labels are written around outcomes and authority on every consequential
  C-05/C-07 action surface — e.g. “Delegate: authorize up to $120, expires tonight”
  (s08), “Delegate: book New York to Zurich up to $4,800, expires tonight” (s17b),
  “Cancel Paramount+: no further charges, confirms with Face ID” (s17c) — and on every
  exception option row (s10, x3).
