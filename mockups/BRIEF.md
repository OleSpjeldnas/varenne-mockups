# Shared brief — mockup collections v1–v5

Written by the orchestrator (Phase 0). Every designer and reviewer subagent reads this file
completely, together with the PRD, the brand book (BB), and `mockups/ai-slop-checklist.md`.
Conflicts between PRD and BB are flagged in the collection's NOTES.md, never silently resolved.

## 1. Wordmark

**Varenne** — confirmed by the founder as the interim placeholder wordmark (5–7 letters, set
in the primary sans, BB §2.4/§7.7). It is scaffolding: mark it `interim wordmark` in every
NOTES.md and build no brand narrative around it.

## 2. Format spec (binding)

- Static HTML/CSS mockups. One file per screen artifact, canonical names from §4 below.
- Each file renders a fixed **393 × 852 pt** iPhone 15/16 Pro canvas, **light mode only**,
  centered on a neutral page background.
- Self-contained: a shared `tokens.css` per collection is allowed; **no JS frameworks, no JS
  at all beyond none** (pure static), no external dependencies except Google Fonts
  `Instrument Sans` + `Instrument Serif` with system-font fallback stacks
  (`-apple-system, SF Pro Text, ...`). No images from the network: photography is a warm
  tonal block + art-direction caption per BB §8.9 (real imagery is out of scope).
- Deterministic: all copy and data fixed by PRD/BB. No lorem ipsum, no placeholder API data,
  no randomization.
- Per collection: `index.html` (links every artifact in order), `NOTES.md` (variation
  decisions, motion + haptic intent per BB §7.14–7.15, photography art direction, interim
  wordmark note, any PRD/BB conflict flags), `MANIFEST.md` (inventory table, every row checked).
- Out of scope (do not build): interactivity/click-through, backend, dark mode, Android/iPad/web.

## 3. Tokens

Implement the BB §7.5 palette as named CSS custom properties in `tokens.css`; semantic aliases
per PRD §13. Only these hex values may appear anywhere (reviewers run a literal-hex audit):

| Color | Hex | Primary use |
|---|---:|---|
| Porcelain | `#F7F5F0` | Main background, editorial space |
| Parchment | `#ECE7DE` | Secondary surfaces, cards, dividers |
| Ink | `#171714` | Primary text, wordmark |
| Graphite | `#4B4A45` | Secondary text |
| Stone | `#CFC8BC` | Borders, inactive states |
| Deep grove | `#263A31` | Primary action, brand anchor, dark surfaces |
| Moss | `#3E5B49` | Completion, positive confirmation |
| Oxblood | `#6A4038` | Rare editorial accent, high-emotion campaign use |
| Amber | `#9A681F` | Attention and noncritical warning |
| Brick | `#863D35` | Error or consequential exception |
| White | `#FFFFFF` | High-clarity transactional surfaces |

Semantic aliases: `bg`, `surface`, `text-primary`, `text-secondary`, `border`, `action`,
`success`, `warning`, `danger`, `transactional-surface`.

Geometry: 8-pt grid · card padding 20–24 · section spacing 32–48 · radius 14–20 · hairline
borders · shadows only on true modal layers (the C-05 sheet is one). No gradients, no gold,
no pure black, no glassmorphism/blur. Type: Instrument Sans primary; Instrument Serif only
where BB §7.7 permits editorial serif for the variation (never on transactional surfaces);
SF Pro in native controls; tabular figures for all money/dates/times; sentence case.

## 4. Screen inventory (completeness contract — 36 design artifacts + index + notes)

Copy this table into `MANIFEST.md` and check every row. File names are canonical.

| ID | File | Content per PRD |
|---|---|---|
| S-01a–e | `s01a-life.html` … `s01e-begin.html` | Onboarding 1–5, copy verbatim BB §11.3; serif permitted on 1a masthead only |
| S-02 | `s02-amex-connect.html` | Amex OAuth mock, equal-confidence lockup BB §10.5/§10.7 connection card, T5 |
| S-03 | `s03-home.html` | Populated Home, §7.2 order 1–5, rotating placeholders, seed data §9.1 |
| S-04 | `s04-home-empty.html` | New-member empty state |
| S-05 | `s05-compose.html` | Concierge entry, responsibility-transfer ritual, quoted raw request + interpretation |
| S-06 | `s06-clarify.html` | Preference card C-02, one question, "You decide" escape |
| S-07 | `s07-recommend.html` | Grocery plan summary card (no product grid); travel variant lives in s17b |
| S-08 | `s08-authorize.html` | Authorization sheet C-05, nine blocks exactly per §7.5 |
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
| — | `NOTES.md` | Variation decisions, motion/haptic intent, photography direction, interim wordmark note |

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

## 7. The five variations (BB §13.5 dimensions — everything else is shared hard rules)

| ID | Directory | Direction |
|---|---|---|
| v1 | `v1-modern-house/` | Route A "modern house": serif-led identity moments, Porcelain/Ink forward, editorial still-life, maximum restraint (The Row alignment) |
| v2 | `v2-quiet-host/` | Route B "quiet host": sans-led, Deep Grove + warm neutrals dominant, intimate residential imagery, softest surface separation (Aman alignment) |
| v3 | `v3-cultural-concierge/` | Route C "cultural concierge": bolder sans contrast, Oxblood editorial moments, surprising composition/cropping, campaign energy (Jacquemus alignment) |
| v4 | `v4-the-document/` | Route A×B synthesis: serif titles + sans body, quietest transactional surfaces, document-like authority — BB-recommended final direction |
| v5 | `v5-considered-object/` | Route B×C synthesis: sans-led with one confident typographic gesture per surface, warmer photography direction, larger-radius end of range |

v4 is first among equals; the five exist to be compared, not skipped.
