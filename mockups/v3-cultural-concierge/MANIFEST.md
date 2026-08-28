# MANIFEST — v3 cultural concierge

36 design artifacts + index + notes. Every row checked against the built file.

| ID | File | Content per PRD | Checked |
|---|---|---|---|
| S-01a | `s01a-life.html` | Onboarding 1, copy verbatim BB §11.3; serif masthead only here | ✅ |
| S-01b | `s01b-ask.html` | Onboarding 2, verbatim; three quiet example cards, no photography | ✅ |
| S-01c | `s01c-limits.html` | Onboarding 3, verbatim; non-interactive C-05 miniature at ~70% | ✅ |
| S-01d | `s01d-amex.html` | Onboarding 4, verbatim; equal-confidence lockup, T5 | ✅ |
| S-01e | `s01e-begin.html` | Onboarding 5, verbatim; four starter tiles + ask for something else | ✅ |
| S-02 | `s02-amex-connect.html` | Amex OAuth mock + Face ID; identity prefilled, card added, address suggested; BB §10.7 three-line card | ✅ |
| S-03 | `s03-home.html` | Populated Home, §7.2 order 1–5 across two panels, rotating placeholder, seed §9.1 | ✅ |
| S-04 | `s04-home-empty.html` | New-member empty state; starter tiles; "Start with one small thing." | ✅ |
| S-05 | `s05-compose.html` | Concierge entry; ritual "I can take care of that."; raw request quoted + interpretation | ✅ |
| S-06 | `s06-clarify.html` | C-02 preference card; one question; "You decide" escape | ✅ |
| S-07 | `s07-recommend.html` | Grocery plan summary card (BB §11.4 verbatim), no product grid | ✅ |
| S-08 | `s08-authorize.html` | C-05 authorization sheet, nine blocks exactly per §7.5, White, no scroll | ✅ |
| S-09 | `s09-handling.html` | C-06 handling; "You can leave — I'll notify you when it's done."; no progress theater | ✅ |
| S-10 | `s10-exception.html` | C-07 per §7.7; BB §11.4 exception copy verbatim | ✅ |
| S-11 | `s11-completion.html` | C-08 per §7.8; BB §11.4 completion verbatim; compliance line, receipt link, follow-through | ✅ |
| S-12 | `s12-activity.html` | Ledger; C-09 rows; filter row; search; seeded history | ✅ |
| S-13 | `s13-record.html` | Record detail §7.9 order 1–6; mandate miniature + provenance; timeline; recourse | ✅ |
| S-14 | `s14-wallet.html` | Wallet §7.10 sections 1–6; exact Amex trust copy BB §10.7 | ✅ |
| S-15 | `s15-connection.html` | Connection detail + C-17 grant ceremony (proposed; all states in components) | ✅ |
| S-16 | `s16-limits.html` | Limits & approvals; C-13/C-14; levels 1–5 per BB §9.6; change chains to C-05 | ✅ |
| S-17a | `s17a-groceries.html` | Groceries workspace §7.11; plan, routine card, preferences, filtered ledger | ✅ |
| S-17b | `s17b-travel.html` | Travel workspace; three-option recommendation C-03; travel C-05 and "Booked." completion with "$382 under your maximum" (BB §11.5 verbatim) | ✅ |
| S-17c | `s17c-subscriptions.html` | Subscriptions workspace; recurring list, usage notes, per-row actions; cancellation C-05 (BB §11.6) | ✅ |
| S-17d | `s17d-bills.html` | Bills workspace; due list with payment source; payment C-05; scenario D record with request, response, and completion verbatim BB §11.7 (3 panels) | ✅ |
| S-18 | `s18-handoff.html` | Human handoff; C-18 offered + connected; BB §9.10, §6.11 copy | ✅ |
| S-19a | `s19a-notifications.html` | Four notification types, BB §9.9 bodies verbatim, subjects per §11.8 | ✅ |
| S-19b | `s19b-la-handling.html` | Live Activity handling; glyph, label, next event, cap | ✅ |
| S-19c | `s19c-la-exception.html` | Live Activity exception (Amber, label + color, deep-link) | ✅ |
| S-19d | `s19d-la-completion.html` | Live Activity collapsed "Handled." | ✅ |
| C | `components.html` | C-01…C-19 in every state listed in PRD §8 (21 panels) | ✅ |
| X-1 | `x1-auth-expired.html` | §11.1 expired; "Authorization expired — nothing was purchased."; Prepare again | ✅ |
| X-2 | `x2-cancelled.html` | §11.1 cancelled; "Cancelled by you. No charge was made." | ✅ |
| X-3 | `x3-cap-breach.html` | §11.1 cap breach; Exception → fresh C-05, both steps in one file | ✅ |
| X-4 | `x4-connection-revoked.html` | §11.1 revoked; routine paused, one-tap reconnect | ✅ |
| X-5 | `x5-face-id-declined.html` | §11.1 Face ID declined; sheet remains, neutral copy | ✅ |
| X-6 | `x6-price-moved.html` | §11.1 price moved; re-rendered total, one-line notice | ✅ |
| — | `index.html` | Links every artifact in order | ✅ |
| — | `NOTES.md` | Variation decisions, motion/haptics, photography, wordmark, conflict flags | ✅ |
| — | `tokens.css` | BB §7.5 palette as custom properties + semantic aliases | ✅ |

## Component-state coverage in `components.html`

| Component | States rendered |
|---|---|
| C-01 | idle · focused · listening · submitted |
| C-02 | default · selected · skipped (chip form) |
| C-03 | default · recommended · selected · unavailable |
| C-04 | collapsed · expanded |
| C-05 | default · editing · Face ID prompt · confirmed · expired · declined |
| C-06 | handling · needs input (Amber) · needs attention (Brick) |
| C-07 | within-mandate · exceeds-mandate |
| C-08 | completed · verified |
| C-09 | all ten lifecycle states |
| C-10 | with exception + follow-through · without either (the two mixed variants are not separately paneled — they merge into these two canonical runs; every timeline beat shown composes from the same event vocabulary) |
| C-11 | active · paused · revoked · never used |
| C-12 | default · selected in C-05 |
| C-13 | view · editing (chains to C-05) |
| C-14 | levels 1–5 · changing (chains to C-05) |
| C-15 | all ten states (label + color) |
| C-16 | default · acted · dismissed |
| C-17 | proposed · merchant approval · confirmed · declined |
| C-18 | offered · connecting · connected |
| C-19 | Home · Activity · per-domain (groceries, travel) |

## C-05 structural identity (T3, overlay-checkable)

Identical nine-block sheet appears in: `s08` (grocery), `s17b` (travel), `s17c` (subscription),
`s17d` (bill payment), `s16` (level change), `x3` panel 2 (fresh cap), `x5` (declined), `x6`
(re-rendered total), plus `components.html` P3–P8 and the `s01c` / `s13` miniatures.

The C-17 access grants (`s15` panel 2 and the `components.html` C-17 panel) are a documented
deviation, not an overlay match: they carry no payment block (access grants move no money;
block 3 becomes "Cost of connecting · $0") and follow PRD §7.10's own shorter C-17 block
enumeration — title, outcome, cost, can/cannot, duration, actions — with the protection
line carried only on the `s15` sheet. PRD T3 says C-17 "reuses this anatomy" while §7.10
enumerates fewer blocks for it; flagged in NOTES §8 rather than silently resolved.
