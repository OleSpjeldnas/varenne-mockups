# MANIFEST — v5 considered object

All 36 design artifacts present, plus `index.html`, `NOTES.md`, `tokens.css`, this file.
Beat dates per artifact are stated in each file’s plate caption and in NOTES §5.

| # | ID | File | Content per PRD | States covered | Present |
|---|---|---|---|---|---|
| 1 | S-01a | `s01a-life.html` | Onboarding 1, copy verbatim BB §11.3; serif masthead permitted; full-bleed warm tonal field + §8.9 caption | Continue | ✅ |
| 2 | S-01b | `s01b-ask.html` | Onboarding 2, copy verbatim; three quiet example cards, no photography | — | ✅ |
| 3 | S-01c | `s01c-limits.html` | Onboarding 3, copy verbatim; non-interactive C-05 preview at ~70% scale | — | ✅ |
| 4 | S-01d | `s01d-amex.html` | Onboarding 4, copy verbatim; equal-confidence lockup BB §10.5; primary + secondary CTA | — | ✅ |
| 5 | S-01e | `s01e-begin.html` | Onboarding 5, copy verbatim; four starter tiles + ask-else, opens S-05 pre-seeded | — | ✅ |
| 6 | S-02 | `s02-amex-connect.html` | Amex OAuth mock: partner sheet + Face ID → confirmation (identity, card 1005, address, BB §10.7 card) | approval · confirmation | ✅ |
| 7 | S-03 | `s03-home.html` | Populated Home, §7.2 order 1–5, docked C-01, seed data §9.1 | attention · handling · coming up · one suggestion · recently handled | ✅ |
| 8 | S-04 | `s04-home-empty.html` | New-member empty state: greeting, 4 tiles, “Start with one small thing.” | C-19 home | ✅ |
| 9 | S-05 | `s05-compose.html` | Concierge entry; responsibility-transfer ritual; quoted raw request + interpretation | C-01 submitted | ✅ |
| 10 | S-06 | `s06-clarify.html` | Preference card C-02; one question, 3 options, “You decide” escape | C-02 default | ✅ |
| 11 | S-07 | `s07-recommend.html` | Grocery plan summary card (BB §11.4), no product grid; grant chip; Continue only | plan · grant chip | ✅ |
| 12 | S-08 | `s08-authorize.html` | Authorization sheet C-05, nine blocks per §7.5, White, no scroll | C-05 default | ✅ |
| 13 | S-09 | `s09-handling.html` | Handling status card C-06; “You can leave — I’ll notify you”; no progress theater | C-06 handling | ✅ |
| 14 | S-10 | `s10-exception.html` | Exception sheet C-07 per §7.7 with BB §11.4 copy; mandate-effect line | C-07 within-mandate | ✅ |
| 15 | S-11 | `s11-completion.html` | Completion + proof C-08 per §7.8; compliance line, changes log, receipt link, follow-through | C-08 completed | ✅ |
| 16 | S-12 | `s12-activity.html` | Ledger, C-09 rows, filter row (All/attention/in progress/completed + 4 domains), search | all-filters view | ✅ |
| 17 | S-13 | `s13-record.html` | Record detail §7.9 order 1–6; mandate miniature w/ provenance; timeline; recourse | C-10 w/ exception + follow-through | ✅ |
| 18 | S-14 | `s14-wallet.html` | Wallet §7.10 sections 1–6; exact Amex trust copy BB §10.7 | overview | ✅ |
| 19 | S-15 | `s15-connection.html` | Connection detail + C-17 grant ceremony | detail · proposed · merchant approval · confirmed (declined in components) | ✅ |
| 20 | S-16 | `s16-limits.html` | Limits & approvals; C-13 view; C-14 levels 1–5; can/ask pairs; changes chain to C-05 | C-13 view · C-14 level 4 current | ✅ |
| 21 | S-17a | `s17a-groceries.html` | Groceries workspace §7.11: plan, routine card, preference chips, substitution rules, filtered ledger + routine authorization sheet (scenario F step 4) | level-4 header · routine C-05 (standing, Level 3→4) | ✅ |
| 22 | S-17b | `s17b-travel.html` | Travel workspace + C-03 three options (recommended first) + travel C-05 (BB §11.5) | C-03 recommended/default/booked · itinerary · loyalty declined · disruption | ✅ |
| 23 | S-17c | `s17c-subscriptions.html` | Subscriptions workspace + cancel C-05 (BB §11.6) | recurring list · price flag · usage note · cancel/pause/switch/negotiate | ✅ |
| 24 | S-17d | `s17d-bills.html` | Bills workspace + pay C-05 (BB §11.7 chain) | due list · autopay · variance flag · proof links | ✅ |
| 25 | S-18 | `s18-handoff.html` | Human handoff C-18, context-preserved indicator, BB §9.10 copy | offered · connecting · connected | ✅ |
| 26 | S-19a | `s19a-notifications.html` | Four notification types, BB §9.9 copy verbatim, subjects per BB §11.8 | approval · exception · completion · proactive | ✅ |
| 27 | S-19b | `s19b-la-handling.html` | Live Activity: glyph, status, next event, cap; state changes only | handling | ✅ |
| 28 | S-19c | `s19c-la-exception.html` | Live Activity exception: Amber, single decision deep-link | exception | ✅ |
| 29 | S-19d | `s19d-la-completion.html` | Live Activity collapse to “Handled.” for 15 minutes | completed | ✅ |
| 30 | C | `components.html` | All components C-01…C-19 in every state required by PRD §8 | all (see below) | ✅ |
| 31 | X-1 | `x1-auth-expired.html` | §11.1 expired: “Authorization expired — nothing was purchased.” + Prepare again | expired | ✅ |
| 32 | X-2 | `x2-cancelled.html` | §11.1 cancelled: “Cancelled by you. No charge was made.” | cancelled-by-member | ✅ |
| 33 | X-3 | `x3-cap-breach.html` | §11.1 cap breach: C-07 exceeds-mandate → fresh C-05, both steps in one file | both steps | ✅ |
| 34 | X-4 | `x4-connection-revoked.html` | §11.1 revoked mid-routine: paused, explained, one-tap reconnect via C-17 | paused + reconnect | ✅ |
| 35 | X-5 | `x5-face-id-declined.html` | §11.1 Face ID failure: sheet remains, neutral copy, no urgency | declined (biometric) | ✅ |
| 36 | X-6 | `x6-price-moved.html` | §11.1 price moved: re-rendered total + one-line notice, current truth authorized | re-rendered | ✅ |
| — | — | `index.html` | Links every artifact in order | — | ✅ |
| — | — | `NOTES.md` | Variation decisions, motion/haptics, photography, wordmark, conflict flags | — | ✅ |
| — | — | `tokens.css` | BB §7.5 palette as custom properties + semantic aliases + shared system | — | ✅ |

### Component-state coverage inside `components.html`

- C-01 idle · focused · listening · submitted ✅
- C-02 default · selected · skipped (chip form) ✅
- C-03 default · recommended · selected · unavailable ✅
- C-04 collapsed · expanded ✅
- C-05 default · editing · Face ID prompt · confirmed · expired · declined ✅
- C-06 handling · needs input (Amber) · needs attention (Brick) ✅
- C-07 within-mandate · exceeds-mandate ✅
- C-08 completed · verified ✅
- C-09 all ten lifecycle states ✅
- C-10 with/without exceptions · with/without follow-through ✅
- C-11 active · paused · revoked · never used ✅
- C-12 default · selected in C-05 ✅
- C-13 view · editing ✅
- C-14 per level 1–5 · changing ✅
- C-15 all ten states ✅
- C-16 default · acted · dismissed ✅
- C-17 proposed · merchant approval · confirmed · declined ✅
- C-18 offered · connecting · connected ✅
- C-19 home · activity · per-domain ✅

**36/36 design artifacts complete.**
