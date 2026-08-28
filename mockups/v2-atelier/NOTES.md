# v2 — The Atelier

**Approach:** premium wellness object (Aman × Calm). Every screen presents **one object at a
time**: a single hero card, a single ceremony document, or a single serif moment, floating on
Porcelain with the largest radii and softest surfaces in the system, generous air, large touch
targets, progressive disclosure, and the fewest visible elements of the five collections. The
product should feel like a beautifully made object that does one thing at a time — never a
dashboard, never a feed.

**Interim wordmark:** *Varenne* — interim wordmark (BRIEF §1, BB §2.4/§7.7). Scaffolding
only: it appears as a quiet tracked text lockup in the top line and in sheet chrome. No brand
narrative is built around it.

---

## What is structurally different from a generic rendering of the PRD

A default rendering of this PRD produces a feed of status cards on Porcelain, an icon tab
bar at the bottom, bottom-sheet modals, and dense per-domain grids. The Atelier rejects the
feed/dashboard reading on every screen:

| Default rendering | The Atelier |
|---|---|
| Home as a scrolling feed of status cards | Home opens with a **serif greeting as the hero object** ("Good afternoon, Alex."), then the PRD §7.2 order 1–5 as a single quiet stack: only the *live* items (attention, being handled, one suggestion) earn card surfaces; **coming-up and recently-handled are hairline rows, not cards** |
| Icon tab bar | A **floating text-pill dock** — Home / Activity / Wallet as words in a white pill floating over Porcelain, active lens marked by a Deep-grove dot, no icons. Above it, on Home and domains, the **ask bar**: a pill input ("Plan groceries for four dinners this week") with a grove mic button — the concierge entry is furniture, not a modal |
| Authorization as a cramped bottom sheet | Authorization is a **full-bleed White ceremony document** with a grab handle: centered title, outcome line, a framed "maximum total" plaque at display size, card art + tokenized lockup, then the nine blocks as a hairline list. It reads as a ritual object, not a checkout |
| Everything visible, everything modal | **Progressive disclosure**: detail is one tap deeper — onboarding 3 shows a ~70% miniature of the ceremony (`cz-preview`), the record shows a mandate miniature, the dock hides domains behind a four-lens row on Home, workspaces are one tap from Home |
| Photography tiles everywhere | The only photography in the collection is **the tonal arch** — used twice (onboarding 1 and the empty Home, s04; BB §7.11 permits photography on Home): a Parchment field with a pale-grove arch, captioned per BB §8.9. No imagery on any transactional surface |
| Shadows and glass on every card | **No drop shadows anywhere.** Cards are White objects separated by surface color alone; outlines are inset ring strokes (`box-shadow: inset`), so nothing floats. The only "modal" is rendered as a full-bleed page, so the brief's modal-shadow allowance is never needed |

Per freed dimension (BRIEF §3):

- **Layout architecture:** single column, 24-pt content margins (the widest in the round),
  one composition per screen. Vertical rhythm is object → air → object: the hero sits high,
  the primary action docks low, and the middle is allowed to stay empty. Multi-panel screens
  (s02 OAuth mock, x3 two-step flow, s18 C-18 states) render as stacked panels on the stage
  rather than crowding one canvas.
- **Information density:** lowest of the five collections — roughly 5–7 visible elements per
  view. Long histories collapse to labeled summaries ("Full history · 16 records"), filters
  are pills not sidebars, and no screen shows a product grid. Density increases *only* where
  the PRD demands audit: the Activity ledger (s12), the record timeline (s13), and the
  subscription/bill tables (s17c/d), which trade air for scannability inside one card.
- **Card usage:** restrained to a **hierarchy of one**: at most one primary White card per
  view (the live status, the plan, the ceremony), secondary material in soft tint cards
  (`card--soft`, Parchment mixes), reference material in hairline rows (`brow`/`arow`).
  Cards never tile — no identical card grids anywhere (slop rule), and workspaces open with
  one routine object, not a wall of widgets.
- **Radius:** the largest scale in the system, all within the brief's 24-pt ceiling:
  `--r-xl: 24` for hero cards and the photograph, 20 for standard cards, 16 for plaques,
  12 for small tiles, and a full pill for buttons, chips, the dock, and the ask bar. The
  device canvas itself rounds at 52. Radius signals softness, never geometry decoration.
- **Spacing scale:** 8-pt floor, expressed as *air*: margins 24, section gaps 10–24, card
  padding 14–18, row heights 40–58. The scale is deliberately short (4–6–8–10–12–14–16–18–
  20–24) because a wellness object repeats few rhythms rather than many.
- **Type scale:** compact sans ladder — 12.5 (labels/micro) · 14.5 (sub) · 15.5 (body) ·
  16.5 (h3/buttons) · 20–26 (h2/h1) — plus the serif display moments at 27 (greeting,
  exception headline) and 40–46 (onboarding mastheads, "Life, handled."). Money is sans
  600 with tabular figures; the one display numeral, the ceremony's authorized maximum
  ($120 at 44 pt), is also sans — authority is stated in the transactional face, not
  decorated in serif.
- **Serif weighting:** serif is the **human voice only**: the greeting, onboarding
  mastheads, the exception headline ("I need your input on one change."), completion
  moments ("Handled."), and italic accents. It never appears on dense transactional data
  (BB §7.7): the ledger, mandate blocks, ceremony amounts, timelines, and wallet tables
  are entirely Instrument Sans with tabular figures.
- **Color dominance:** **Porcelain is the world; White is the object.** Porcelain fills the
  canvas, White appears only as card/dock/ceremony surfaces, so the interface reads as
  objects resting in a warm room. Deep grove carries action (primary pills, mic button,
  active dot, "recommended" tint) and never decorates text bodies. Moss, Amber, Brick
  appear only as labeled status chips and glyph tints; Amber text is ink-mixed
  (`--amber-deep`, 62% amber + ink) for contrast. Oxblood survives only inside the arch
  placeholder variants. All derived tones are `color-mix()` of a BB hex with Porcelain,
  White, or Ink; no gradients, no pure black, no glass.
- **Navigation presentation:** the floating **text-pill dock** keeps Home/Activity/Wallet
  reachable on every primary screen (PRD §6); domains are a four-lens row directly under
  the Home greeting (one tap to each workspace); flow and sheet screens replace the dock
  with sheet chrome — back chevron, Varenne wordmark, grab handle — and Activity/Wallet
  carry a mic icon button back into the concierge.
- **Sheet vs page vs inline:** C-05 is always the **full-bleed White ceremony** (sheet
  chrome, page-real-estate — works identically presented either way, PRD §7.5 explicitly
  frees presentation). Exceptions (s10, s19c) reuse the same ceremony surface because a
  decision deserves the same gravity as an authorization. Domain flows (s17b/c/d) run as
  workspace pages; x5 demonstrates the sheet persisting unchanged after a declined Face ID.
  Nothing in the collection is inline-embedded except the onboarding 3 miniature preview.
- **Photography placeholder treatment:** **the tonal arch** — a Parchment field carrying a
  single soft arch (Deep grove mixed 17% into Parchment; Oxblood and Moss variants exist
  for tonal range), rounded at the hero radius, captioned bottom-left in graphite mixed
  with Parchment, written to BB §8.9 art direction ("Late-afternoon kitchen, prepared for
  the week. Still life, natural light, generous negative space."). Used exactly twice
  (s01a onboarding and the empty Home s04 — BB §7.11 permits photography on Home); never on
  any transactional surface.
- **Motion/haptic intent (NOTES only; nothing animates in these static files, per BB
  §7.14–7.15):** cards *settle* into place rather than bounce (ease-out-quart, 8-pt rise,
  400–600 ms major state changes); the ceremony sheet rises with a **firm, controlled**
  transition, never a spring; a completed request closes into its compact "Handled."
  receipt (400–600 ms); handling is a quiet state change — no progress bars, no narration,
  no looping animation (T6). Small feedback 150–220 ms, standard transitions 250–400 ms.
  Haptics: light selection on option cards and pills, **firm confirmation on Delegate**,
  subtle success on completion, **distinct warning** on exception and cap-breach arrival.
  Sound: silent by default. Reduce Motion: identical state changes as cross-fades at the
  same timings.

## Fixed-core conformance notes

- **C-05 anatomy (nine blocks, PRD §7.5 order)** — title, outcome, maximum total, payment,
  allowed without asking, will ask before, duration, protection, actions — is structurally
  identical at every reuse: s08 (groceries), s17b (travel), s17c (subscription $0), s17d
  (bills — the $0 contest and the chained pay), s15 (grant ceremony; x4 offers one-tap
  reconnect into it), x3 (fresh $140 mandate), x5/x6 (declined/re-rendered),
  and all required states in components.html. "Allowed without asking" is labeled in grove,
  "Will ask before" in ink-mixed amber; the protection line renders with the visible
  `[pending partner/legal]` marker.
- **One primary action per screen**: the ceremony always ends in a single Delegate pill
  (Edit is secondary); prior flow stages are never actionable.
- **Status is label + color, never color alone**: every chip pairs a text label with a
  color dot; all lifecycle states appear in components.html C-09/C-15.
- **Home order 1–5** per PRD §7.2 exactly: attention → being handled → coming up → one
  suggestion → recently handled; ask bar + dock below.
- **Accessibility:** primary buttons 54 pt, secondary 46, icon buttons 44×44, dock/ask bar
  46–52, every list row ≥ 40 with grouped targets ≥ 44; no fixed heights on copy (Dynamic
  Type wraps); tabular figures on every money/date/time string (`.tnum`); Amber functional
  text uses the ink-mixed deep tone for contrast; Stone is borders only, never text.
- **Format:** every artifact is a fixed 393 × 852 canvas, light mode only, centered on a
  neutral stage; no JS anywhere; the only external dependency is Google Fonts Instrument
  Sans/Serif with system fallbacks; no network images.
- **Deterministic seed (PRD §9.1)** throughout: Alex Morgan, New York, household of 2,
  Amex Platinum •1005, 6 grocery orders / 1 trip / 2 cancellations / 4 paid bills,
  levels 2/2/2/2, connections American Express (+ Whole Foods during scenario A, United
  during B).

## PRD / BB conflict flags

1. **BB §9.9 approval notification copy** ("Ready to book: nonstop to Zurich, $1,184.")
   conflicts with scenario B's totals ($4,418 final / $4,800 cap, BB §11.5). The
   copy-verbatim map (BRIEF §6) governs: s19a renders the BB §9.9 body verbatim; the
   discrepancy is flagged here, not silently reconciled.
2. **BB §11.6 subscription buttons** ("Keep it" / "Cancel subscription") differ from the
   PRD §7.5 Edit/Delegate pair. Copy-verbatim governs in s17c; the nine-block anatomy is
   preserved, only the action labels follow BB.
3. **PRD §7.8/§7.10 speak of "cards"** (status card, connection card, proactive card).
   BRIEF §3 frees card usage; The Atelier uses cards deliberately (one hero object per
   view) and renders the required content wherever the PRD names it. Content-complete,
   form-free.
4. **PRD §13 suggests React/SwiftUI with shared tokens; BRIEF §2 mandates static HTML/CSS
   with no JS.** BRIEF governs; `tokens.css` is the shared system.
5. **Scenario D dates** (electricity bill due Sep 4) predate the collection's timeline
   (Home reads Wednesday, Sep 16). s17d renders scenario D with its own inline dates;
   the ledger keeps the Home timeline. Flagged, not reconciled.

## Review self-check performed

Inventory complete (36 artifacts + index + notes + manifest + tokens, canonical names —
see MANIFEST.md); fixed core re-checked per screen (typefaces, BB-only source colors with
color-mix derivatives, line icons single stroke family, 8-pt floor, sentence case, tabular
figures, no serif on dense data, no gradients/glass/gold/pure black, no drop shadows, no
JS, no network images, no lorem ipsum or random data); C-05 nine-block order verified at
every reuse; copy-verbatim map honored with the two BB/PRD copy conflicts flagged above
rather than resolved.
