# MANIFEST — v5-instrument

All 36 design artifacts + index + notes + shared tokens. Every row checked against PRD §6.2/§7/§8/§11, BRIEF §4, and the fixed core.

| ID | File | Content per PRD | Done |
|---|---|---|---|
| S-01a | `s01a-life.html` | Onboarding 1, BB §11.3 verbatim, full-bleed sensor photo placeholder, serif masthead, Continue | ✓ |
| S-01b | `s01b-ask.html` | Onboarding 2, “Ask naturally.”, three example request cards, See how it works | ✓ |
| S-01c | `s01c-limits.html` | Onboarding 3, “You set the limits.”, C-05 miniature at 70% scale, Continue | ✓ |
| S-01d | `s01d-amex.html` | Onboarding 4, equal-confidence lockup BB §10.5, primary + “Set up without Amex” | ✓ |
| S-01e | `s01e-begin.html` | Onboarding 5, “Where should we begin?”, four starter tiles + Ask for something else | ✓ |
| S-02 | `s02-amex-connect.html` | Amex OAuth mock, Face ID sequence, identity prefilled, card added, address confirm, BB §10.7 connection card, T5 | ✓ |
| S-03 | `s03-home.html` | Populated Home, §7.2 order 1–5, rotating placeholder set, seed data §9.1, command bar + rail | ✓ |
| S-04 | `s04-home-empty.html` | New-member empty state, greeting, four tiles, “Start with one small thing.”, no fake data | ✓ |
| S-05 | `s05-compose.html` | Concierge entry, responsibility-transfer ritual, quoted raw request + interpretation, placeholder rotation | ✓ |
| S-06 | `s06-clarify.html` | C-02 preference card, one question, 3 options, “You decide” escape, state 2 of 10 | ✓ |
| S-07 | `s07-recommend.html` | Grocery plan summary card (BB §11.4, no product grid), Edit/Continue, Whole Foods grant chip | ✓ |
| S-08 | `s08-authorize.html` | C-05 nine blocks per §7.5, modal document, Edit/Delegate 44-pt, Face ID note, protection [pending partner/legal] | ✓ |
| S-09 | `s09-handling.html` | C-06 status card, cap + next event, “You can leave — I'll notify you”, state strip, no progress theater | ✓ |
| S-10 | `s10-exception.html` | C-07 per §7.7, BB §11.4 exception copy, recommended option, mandate-effect line, 44-pt options | ✓ |
| S-11 | `s11-completion.html` | C-08 per §7.8, “Handled.” verbatim, compliance line, receipt link, follow-through, quiet | ✓ |
| S-12 | `s12-activity.html` | Ledger, C-09 rows across lifecycle states, filter row (8 filters), search, 14 seeded records, no scroll | ✓ |
| S-13 | `s13-record.html` | Record detail §7.9 order 1–6, verbatim request, mandate miniature + provenance, timeline, proof, recourse | ✓ |
| S-14 | `s14-wallet.html` | Wallet §7.10 sections 1–6, exact Amex trust copy BB §10.7, connections, limits, household, memory with delete | ✓ |
| S-15 | `s15-connection.html` | Connection detail + C-17 grant ceremony (proposed / merchant approval / confirmed), provenance, Pause/Revoke | ✓ |
| S-16 | `s16-limits.html` | C-13 cap view/editing + C-14 stepper levels 1–5 (BB §9.6), can/will-ask pairs, ceremony chaining | ✓ |
| S-17a | `s17a-groceries.html` | Groceries workspace: plan, routine card, preference chips, substitution rules, filtered ledger | ✓ |
| S-17b | `s17b-travel.html` | Travel workspace + C-03 three options, recommended first + reason, United decline beat, inline C-05 (BB §11.5), monitors, completion plate “Booked.” + “$382 under your maximum” | ✓ |
| S-17c | `s17c-subscriptions.html` | Subscriptions workspace: recurring list, price-change flag, usage note, cancel/pause/switch/negotiate, inline C-05 (BB §11.6) | ✓ |
| S-17d | `s17d-bills.html` | Bills workspace: due list, autopay/source, variance flag, resolution + chained authorization, proof links | ✓ |
| S-18 | `s18-handoff.html` | C-18 offered/connecting/connected, context-preserved indicator, BB §9.10 copy, record logging | ✓ |
| S-19a | `s19a-notifications.html` | Four notification types, BB §9.9 copy verbatim, §11.8 subjects, five-trigger philosophy | ✓ |
| S-19b | `s19b-la-handling.html` | Live Activity handling: glyph, status, next event, cap, state changes only | ✓ |
| S-19c | `s19c-la-exception.html` | Live Activity exception (Amber) with single deep-link decision | ✓ |
| S-19d | `s19d-la-completion.html` | Live Activity collapsed “Handled.” for 15 minutes | ✓ |
| C | `components.html` | C-01…C-19 in every required PRD §8 state (11 frames) | ✓ |
| X-1 | `x1-auth-expired.html` | “Authorization expired — nothing was purchased.” + Prepare again (state 10, Stone) | ✓ |
| X-2 | `x2-cancelled.html` | “Cancelled by you. No charge was made.” (state 9, Graphite), reversal note | ✓ |
| X-3 | `x3-cap-breach.html` | Cap breach → exception (exceeds mandate) → fresh C-05, both steps in one flow file | ✓ |
| X-4 | `x4-connection-revoked.html` | Routine paused, Needs attention explanation, one-tap reconnect via C-17 | ✓ |
| X-5 | `x5-face-id-declined.html` | Sheet remains, neutral copy, no urgency theater | ✓ |
| X-6 | `x6-price-moved.html` | Re-rendered total + one-line notice, current truth authorized | ✓ |
| — | `index.html` | Links every artifact in order | ✓ |
| — | `NOTES.md` | Approach, freed-dimension decisions, motion/haptics, photography, flags | ✓ |
| — | `tokens.css` | Shared BB §7.5 tokens + instrument component framework | ✓ |

**Fixed-core self-check:** C-05 nine blocks structurally identical at every reuse (s08, s17b, s17c, x3, x5, x6, components; s01c miniature omits only the non-interactive actions per PRD §7.1.3; s15 renders C-17's reduced §7.10 grant anatomy — flagged in NOTES) · one primary action per screen · no chat-transcript surface · no progress bars/narration · no celebration/sparkles · status = label + color (LED chips) · lifecycle labels/colors per §5 · 44-pt C-05/C-07 actions · tabular figures · Instrument Sans/Serif only (serif once: s01a) · BB hexes + color-mix() only (Amex blue solely inside the S-02 approved partner mock, flagged in NOTES) · no gradients/gold/pure black/glass · shadows only on modal layers · line icons, one 1.5-pt stroke family · 393×852 light-mode static HTML/CSS, no JS, no network images · deterministic seed (Alex Morgan, Amex Platinum ending 1005).
