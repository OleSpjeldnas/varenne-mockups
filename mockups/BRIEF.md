# Shared brief — mockup collections v1–v5, round 2

Written by the orchestrator (Phase 0). Every designer and reviewer subagent reads this file
completely, together with the PRD, the brand book (BB), and `mockups/ai-slop-checklist.md`.
Conflicts between PRD and BB are flagged in the collection's NOTES.md, never silently resolved.

**Round 2 context:** round 1 shipped five near-identical collections because the brief locked
layout, geometry, and type weighting. This round fixes only the product + brand core
(plan §3.1) and **requires** visual divergence (plan §3.2). Read plan §3 before designing.

## 1. Wordmark

**Varenne** — interim placeholder wordmark (5–7 letters, BB §2.4/§7.7). It is scaffolding:
mark it `interim wordmark` in every NOTES.md and build no brand narrative around it.

## 2. Format spec (binding)

- Static HTML/CSS mockups. One file per screen artifact, canonical names from §4 below.
- Each file renders a fixed **393 × 852 pt** iPhone 15/16 Pro canvas, **light mode only**,
  centered on a neutral page background.
- Self-contained: a shared `tokens.css` per collection is allowed; **no JS at all** (pure
  static), no external dependencies except Google Fonts `Instrument Sans` + `Instrument
  Serif` with system-font fallback stacks. No images from the network: photography is an
  art-directed placeholder treatment **defined by your approach** (plan §3.2) — tonal
  block, duotone shapes, swatch grid, pattern are all valid; caption it per BB §8.9.
- Deterministic: all copy and data fixed by PRD/BB. No lorem ipsum, no placeholder API data,
  no randomization.
- Per collection: `index.html` (links every artifact in order), `NOTES.md` (see below),
  `MANIFEST.md` (inventory table, every row checked).
- Out of scope (do not build): interactivity/click-through, backend, dark mode,
  Android/iPad/web.

## 3. Fixed core vs freed dimensions

**Fixed (blockers if violated):**

- Typefaces: Instrument Sans + Instrument Serif only (SF Pro for native controls). Tabular
  figures for all money/dates/times. Sentence case. Serif never on dense transactional
  data surfaces (BB §7.7 readability intent) — everywhere else, serif weighting is yours.
- Color: BB §7.5 hexes below are the only **source** colors. Derived tints/shades must be
  `color-mix()` combinations of a BB hex with Porcelain, White, or Ink. No gradients, no
  gold, no pure black `#000`, no glassmorphism/blur, shadows only on true modal layers.
- Icons: line icons, single stroke family, no sparkles/AI iconography.
- 8-pt grid as the rhythm floor. All other geometry (radius 0–24, spacing scale, padding,
  card usage including none) is yours.

| Color | Hex | Notes |
|---|---:|---|
| Porcelain | `#F7F5F0` | editorial space |
| Parchment | `#ECE7DE` | warm surfaces |
| Ink | `#171714` | primary text |
| Graphite | `#4B4A45` | secondary text |
| Stone | `#CFC8BC` | borders, inactive |
| Deep grove | `#263A31` | brand anchor, actions |
| Moss | `#3E5B49` | completion |
| Oxblood | `#6A4038` | editorial accent |
| Amber | `#9A681F` | attention |
| Brick | `#863D35` | error/consequential |
| White | `#FFFFFF` | high-clarity surfaces |

Semantic aliases (PRD §13): `bg`, `surface`, `text-primary`, `text-secondary`, `border`,
`action`, `success`, `warning`, `danger`, `transactional-surface` — how boldly you weight
them (which colors dominate, which recede) is an approach decision.

**Freed (required to exercise, plan §3.2):** layout architecture · information density ·
card usage · radius · spacing scale · type scale · serif weighting · color dominance ·
navigation presentation (Home/Activity/Wallet must stay reachable per PRD §6) ·
sheet vs page vs inline for C-05 and all flows · photography placeholder treatment ·
motion/haptic intent (NOTES only).

**Litmus test:** if your Home could be mistaken for another collection's Home at a glance,
the round has failed.

## 4. Screen inventory (completeness contract — 36 design artifacts + index + notes)

Copy this table into `MANIFEST.md` and check every row. File names are canonical.

| ID | File | Content per PRD |
|---|---|---|
| S-01a–e | `s01a-life.html` … `s01e-begin.html` | Onboarding 1–5, copy verbatim BB §11.3 |
| S-02 | `s02-amex-connect.html` | Amex OAuth mock, equal-confidence lockup BB §10.5/§10.7 connection card, T5 |
| S-03 | `s03-home.html` | Populated Home, §7.2 order 1–5, rotating placeholders, seed data §9.1 |
| S-04 | `s04-home-empty.html` | New-member empty state |
| S-05 | `s05-compose.html` | Concierge entry, responsibility-transfer ritual, quoted raw request + interpretation |
| S-06 | `s06-clarify.html` | Preference card C-02, one question, "You decide" escape |
| S-07 | `s07-recommend.html` | Grocery plan summary card (no product grid); travel variant lives in s17b |
| S-08 | `s08-authorize.html` | Authorization C-05, nine blocks exactly per §7.5 (presentation free: sheet, page, or inline document section) |
| S-09 | `s09-handling.html` | Status card C-06, "You can leave — I'll notify you", no progress theater |
| S-10 | `s10-exception.html` | Exception sheet C-07 per §7.7, BB §11.4 exception copy |
| S-11 | `s11-completion.html` | Completion + proof C-08 per §7.8, compliance line, receipt link, follow-through |
| S-12 | `s12-activity.html` | Ledger, C-09 rows, filter row, search |
| S-13 | `s13-record.html` | Record detail §7.9 order 1–6, mandate miniature, timeline, recourse |
| S-14 | `s14-wallet.html` | Wallet overview §7.10 sections 1–6, exact Amex trust copy BB §10.7 |
| S-15 | `s15-connection.html` | Connection detail + C-17 grant ceremony (proposed/approval/confirmed states) |
| S-16 | `s16-limits.html` | Limits & approvals, C-13/C-14, levels 1–5 per BB §9.6 |
| S-17a–d | `s17a-groceries.html`, `s17b-travel.html`, `s17c-subscriptions.html`, `s17d-bills.html` | Four domain workspaces §7.11; s17b carries the travel three-option recommendation (C-03) |
| S-18 | `s18-handoff.html` | Human handoff, C-18 states, BB §9.10 |
| S-19a | `s19a-notifications.html` | Four notification types, BB §9.9 copy verbatim |
| S-19b–d | `s19b-la-handling.html`, `s19c-la-exception.html`, `s19d-la-completion.html` | Live Activity: handling / exception (Amber) / collapsed "Handled." |
| C | `components.html` | All components C-01…C-19 rendered in **every** required state in PRD §8 |
| X-1 | `x1-auth-expired.html` | §11.1: "Authorization expired — nothing was purchased." |
| X-2 | `x2-cancelled.html` | §11.1: "Cancelled by you. No charge was made." |
| X-3 | `x3-cap-breach.html` | §11.1: cap breach chains Exception → fresh C-05 (both steps in one flow file) |
| X-4 | `x4-connection-revoked.html` | §11.1: routine paused, one-tap reconnect |
| X-5 | `x5-face-id-declined.html` | §11.1: sheet remains, neutral copy |
| X-6 | `x6-price-moved.html` | §11.1: re-rendered total with one-line notice |
| — | `index.html` | Links every artifact in order |
| — | `NOTES.md` | Approach statement: UX/UI/vibe decisions per §3.2 dimension, what is structurally different from a generic PRD rendering; motion/haptic intent; photography direction; interim wordmark note; PRD/BB conflict flags |

## 5. Demo seed (deterministic, everywhere the same) — PRD §9.1

- Member: **Alex Morgan**, New York; household of 2; **Amex Platinum ending 1005** connected at onboarding.
- Pre-seeded history: 6 completed grocery orders, 1 completed trip, 2 cancelled subscriptions, 4 paid bills.
- Preference memory: balanced meals, Wednesday delivery, nonstop flights preferred, aisle preference, one avoided brand.
- Connections at start: American Express only (Whole Foods connects during scenario A; United during scenario B).
- Permission levels at start: Groceries 2, Travel 2, Subscriptions 2, Bills 2.
- Scenario A copy beats: exception "Salmon is unavailable." → Cod, same price / Chicken, save $14; completion "Handled. Whole Foods, $114.82, delivery Wednesday 5:00–6:00 PM."
- Scenario B beats: Zurich trip, cap $4,800, final $4,418 ("$382 under your maximum"), "I will watch for schedule changes."

## 6. Copy-verbatim map (use exactly as written in the source)

| Where | Source |
|---|---|
| Onboarding 1–5 | BB §11.3 |
| Groceries scenario end-to-end (summary card, mandate copy, exception, completion) | BB §11.4 |
| Travel scenario (options, reason line, mandate, completion) | BB §11.5 |
| Subscription cancellation | BB §11.6 |
| Bill variance + resolution | BB §11.7 |
| Notification subjects/bodies (4 types) | BB §9.9 |
| Amex + merchant connection cards (can/cannot/last used) | BB §10.7 |
| Authorization sheet neutral titles, status labels, vocabulary | PRD §5, §7.5, BB §6.5 |

Protection lines render as PRD §8 C-05 with the **[pending partner/legal]** marker visible.
All remaining member-facing copy is written to BB §6 voice. Failure copy owns the next step
and never blames merchants or tools (BB §6.11, §12.1).

## 7. The five approaches (plan §3.3)

| ID | Directory | Approach — UX/UI | Vibe |
|---|---|---|---|
| v1 | `v1-ledger/` | **The Ledger** — no cards at all: hairline rules, baseline columns, dense tabular rows, serif mastheads and display numerals, flows presented inline as document sections, not sheets | Fine newspaper / annual report |
| v2 | `v2-atelier/` | **The Atelier** — single-focus screens: one hero card or object per view, generous whitespace, largest radius + softest surfaces, big touch targets, progressive disclosure, fewest visible elements | Premium wellness object (Aman × Calm) |
| v3 | `v3-poster/` | **The Poster** — hero-first editorial composition: one dominant typographic or tonal-image moment per screen, bold scale contrast, Oxblood structural accents, daring crops, static editorial spreads | Gallery campaign (Jacquemus × museum signage) |
| v4 | `v4-correspondence/` | **The Correspondence** — note/letter metaphor: each update is a dated note from the concierge, serif salutations, generous reading measure, postmark/stamp iconography, telegraphic low density. Explicitly NOT chat: no bubbles, no transcript, no threading UI | Personal stationery / grand-hotel correspondence |
| v5 | `v5-instrument/` | **The Instrument** — precision tool: compact dense grid, small-caps labels, hairline data tables, functional status color system, everything scannable one tap deep, tightest spacing | Swiss modernist instrument panel (Braun × Rams) |

Each collection commits to its approach on every screen. The five exist to be compared as
genuinely different products; no default recommendation in this round.
