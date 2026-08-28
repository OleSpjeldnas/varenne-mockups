# Mockup production plan — [Brand] iOS app

**Version:** 1.0 · **Status:** Ready to execute
**Inputs:** `PRD_Private_Concierge_App.md` (the PRD) · `Brand_and_Positioning_Book.md` (the BB)
**Executor:** an orchestrator agent in this repo (pi harness). The orchestrator **never authors mockups itself** — it prepares briefs, launches skilled subagents, routes review reports, and ships. All mockup authoring and all reviewing happens in subagents (§5–§7).

---

## 1. Deliverable (definition of done)

Five independent collections of high-fidelity iOS mockups, each a **different variation that satisfies the brand book's hard rules**, and each containing **every screen defined by the PRD**:

```
mockups/
├── BRIEF.md                  # shared brief written by orchestrator (Phase 0)
├── ai-slop-checklist.md      # distilled from impeccable.style/designing (Phase 0)
├── v1-modern-house/          # variation 1  (BB §13.5 Route A)
├── v2-quiet-host/            # variation 2  (BB §13.5 Route B)
├── v3-cultural-concierge/    # variation 3  (BB §13.5 Route C)
├── v4-the-document/          # variation 4  (Route A identity × Route B atmosphere — BB's recommended synthesis)
├── v5-considered-object/     # variation 5  (Route B atmosphere × Route C confidence)
├── reviews/                  # one review report per collection
└── INDEX.md                  # final comparison index written by orchestrator
```

**Format:** static HTML/CSS mockups, one file per screen artifact, each rendering a fixed 393 × 852 pt iPhone 15/16 Pro canvas (light mode only), self-contained (shared `tokens.css` per collection allowed, no JS frameworks, no external dependencies except Google Fonts `Instrument Sans` + `Instrument Serif` with system-font fallback stacks). Deterministic: copy and data fixed by the PRD/BB, no lorem ipsum, no placeholder API data. An `index.html` per collection links every artifact; a `NOTES.md` documents the variation's type/color/spacing decisions, motion and haptic intent (BB §7.14–7.15), and photography art direction.

Every collection passes the review gate in §7 at least once before shipping. No BLOCKER/MAJOR findings may remain.

Out of scope (from PRD §2.2, restated so no one gold-plates): interactive click-through demo, backend, dark mode, Android/iPad/web, real photography licensing, final naming/logo.

---

## 2. Inputs and required tooling

| Input | Use |
|---|---|
| PRD | Screens, navigation, components, states, flows, copy |
| BB §5–§13 | Voice, palette, type, spacing, iconography, motion, guardrails, scorecard |
| iOS design skill | Design craft for every designer subagent |
| `https://impeccable.style/designing/` | AI-slop detection criteria, distilled into `mockups/ai-slop-checklist.md` |
| `PLACEHOLDER_WORDMARK` | 5–7 letter placeholder per PRD §2.4. Ask the user in Phase 0. If unavailable, default to **"Varenne"** (BB §5.6 directional example) and mark it `interim wordmark` in every NOTES.md. Never build brand narrative around it. |

### 2.1 Skill installation (Phase 0, first action)

The user-designated install path:

```
/plugin marketplace add https://github.com/vermont42/iOS-Design-Agent-Skill
/plugin install ios-design-agent-skill
```

If the executing harness is pi (this repo's harness) and `/plugin` commands are unavailable, the equivalent is:

```
pi install git:github.com/vermont42/iOS-Design-Agent-Skill
```

**Requirement:** before Phase A, the skill `ios-design-agent-skill` (verify exact discovered name via the skill list / `pi list`) is installed and loadable. It must be passed to every designer and reviewer subagent via the subagent `skill:` parameter. Do not proceed to Phase A if the skill is not installed; report and stop.

---

## 3. The five variations

All five share the BB §7 hard rules — palette tokens (BB §7.5), 8-pt grid, card padding 20–24, section spacing 32–48, radius 14–20, hairline borders, shadows only on modal layers, Instrument Sans primary / Instrument Serif editorial-only / SF Pro in native controls, line icons with no sparkles, transactional mode on White, completion restraint. The variations differ only in the dimensions BB §13.5 explicitly leaves open:

| ID | Name | Direction (BB §13.5) | Emphasis differentiators |
|---|---|---|---|
| v1 | Modern house | Route A | Serif-led identity moments (masthead, section openers, onboarding), Porcelain/Ink forward, editorial still-life photography, maximum restraint, The Row alignment |
| v2 | Quiet host | Route B | Sans-led, Deep Grove + warm neutrals dominant, intimate residential imagery, softest surface separation, Aman alignment |
| v3 | Cultural concierge | Route C | Bolder sans scale/weight contrast, Oxblood editorial moments, more surprising composition and cropping, campaign energy, Jacquemus alignment |
| v4 | The document | A × B synthesis (BB's recommended final direction) | Route A editorial identity + Route B product atmosphere: serif titles, sans everything else, quietest transactional surfaces, document-like authority |
| v5 | Considered object | B × C synthesis | Route B atmosphere + Route C confidence: sans-led with one confident typographic gesture per surface, warmer photography direction, slightly larger radius end of the allowed range |

v4 is the recommended candidate; treat it as first among equals, not as a shortcut to skip the others — the five exist to be compared.

---

## 4. Screen inventory (the completeness contract)

Each collection must contain **all** artifacts below (36 design artifacts + index + notes). Designers copy this table into their collection as `MANIFEST.md` and check it off; reviewers verify every row. File names are canonical.

| ID | File | Content per PRD |
|---|---|---|
| S-01a–e | `s01a-life.html` … `s01e-begin.html` | Onboarding screens 1–5, copy verbatim BB §11.3; serif permitted on 1a masthead only |
| S-02 | `s02-amex-connect.html` | Amex OAuth mock, equal-confidence lockup, BB §10.5/§10.7 connection card, T5 |
| S-03 | `s03-home.html` | Populated Home, §7.2 order 1–5, rotating placeholders, seeded data §9.1 |
| S-04 | `s04-home-empty.html` | New-member empty state |
| S-05 | `s05-compose.html` | Concierge entry, responsibility-transfer ritual, quoted raw request + interpretation |
| S-06 | `s06-clarify.html` | Preference card C-02, one question, "You decide" escape |
| S-07 | `s07-recommend.html` | Grocery plan summary card (no product grid); travel variant lives in `s17b` |
| S-08 | `s08-authorize.html` | Authorization sheet C-05, nine blocks exactly per §7.5 |
| S-09 | `s09-handling.html` | Status card C-06, "You can leave — I'll notify you", no progress theater |
| S-10 | `s10-exception.html` | Exception sheet C-07 per §7.7, BB §11.4 exception copy |
| S-11 | `s11-completion.html` | Completion + proof C-08 per §7.8, compliance line, receipt link, follow-through |
| S-12 | `s12-activity.html` | Ledger, C-09 rows, filter row, search |
| S-13 | `s13-record.html` | Record detail §7.9 order 1–6, mandate miniature, timeline, recourse |
| S-14 | `s14-wallet.html` | Wallet overview §7.10 sections 1–6, exact Amex trust copy BB §10.7 |
| S-15 | `s15-connection.html` | Connection detail + C-17 grant ceremony (proposed/approval/confirmed states) |
| S-16 | `s16-limits.html` | Limits & approvals, C-13/C-14, levels 1–5 per BB §9.6 |
| S-17a–d | `s17a-groceries.html` … `s17d-bills.html` | Four domain workspaces §7.11; s17b carries the travel three-option recommendation (C-03) |
| S-18 | `s18-handoff.html` | Human handoff, C-18 states, BB §9.10 |
| S-19a | `s19a-notifications.html` | Four notification types, BB §9.9 copy verbatim |
| S-19b–d | `s19b-la-handling.html`, `s19c-la-exception.html`, `s19d-la-completion.html` | Live Activity: handling / exception (Amber) / collapsed "Handled." |
| C | `components.html` | All components C-01…C-19 rendered in **every** required state listed in PRD §8 |
| X-1 | `x1-auth-expired.html` | §11.1: "Authorization expired — nothing was purchased." |
| X-2 | `x2-cancelled.html` | §11.1: "Cancelled by you. No charge was made." |
| X-3 | `x3-cap-breach.html` | §11.1: cap breach chains Exception → fresh C-05 (both steps in one flow file) |
| X-4 | `x4-connection-revoked.html` | §11.1: routine paused, one-tap reconnect |
| X-5 | `x5-face-id-declined.html` | §11.1: sheet remains, neutral copy |
| X-6 | `x6-price-moved.html` | §11.1: re-rendered total with one-line notice |
| — | `index.html` | Links every artifact in order |
| — | `NOTES.md` | Variation decisions, motion/haptic intent, photography direction, interim wordmark note |

Copy rules: where the PRD/BB quote member-facing copy (onboarding, scenarios A–F in §9/BB §11, connection cards BB §10.7, notifications BB §9.9), use it **verbatim**. Protection lines render with the `[pending partner/legal]` marker visible (internal build, PRD §2.4). Photography appears only on Home and onboarding (BB §7.11); where real imagery is unavailable use a warm tonal block with an art-direction caption from BB §8.9.

---

## 5. Execution model

Waves, not pipelines. The orchestrator runs `{ action: "list" }` once first to confirm available agents; then:

1. **Phase 0 — prep (orchestrator, direct).** Install skill (§2.1). Fetch `https://impeccable.style/designing/` and distill `mockups/ai-slop-checklist.md` (if no web access: launch one read-only subagent with web access to do it; if that fails too, use the embedded baseline in Appendix A). Write `mockups/BRIEF.md` from this plan: format spec, tokens, inventory table §4, seed data, copy-verbatim list, variation one-liners. Ask the user for `PLACEHOLDER_WORDMARK`. Create the directory skeleton.
2. **Phase A — five designer subagents in parallel** (`runs.all`, one per collection). Fresh context, `skill: "ios-design-agent-skill"`, distinct output directory per child, task from the template in §6. No turn/tool/usage budgets on these mutation workers.
3. **Phase B — five reviewer subagents in parallel.** Fresh context, read-only instructions, `skill: "ios-design-agent-skill"`, each reviews exactly one collection against PRD + BB + slop checklist and writes `mockups/reviews/vN-review.md`.
4. **Phase C — fix loop.** For each FAILING collection, `resume` its designer child (same run id) with the review report. Reviewer re-verifies (new reviewer child or resume of reviewer). Max 2 fix rounds per collection; still failing → mark `INDEX.md` as "known findings open", list them, move on. Do not loop forever.
5. **Phase D — acceptance + ship (orchestrator, direct).** Mechanical checks (§8), write `mockups/INDEX.md`, commit, push.

Subagents never spawn further subagents; children receive only their lane. Worktrees are not needed — children write to disjoint directories.

### 5.1 Orchestration skeleton

```js
// Phase A + B + C, wave form
const lanes = [
  ['v1-modern-house',     'Route A "modern house": serif-led identity, Porcelain/Ink forward, editorial still-life, maximum restraint'],
  ['v2-quiet-host',       'Route B "quiet host": sans-led, Deep Grove + warm neutrals, intimate residential imagery, softest surfaces'],
  ['v3-cultural-concierge','Route C "cultural concierge": bolder sans contrast, Oxblood editorial moments, surprising composition, campaign energy'],
  ['v4-the-document',     'Route A×B synthesis: serif titles + sans body, quietest transactional surfaces, document-like authority (BB-recommended)'],
  ['v5-considered-object','Route B×C synthesis: sans-led with one confident typographic gesture per surface, warmer photography, larger radius end'],
];
const design = await runs.all(lanes.map(([dir, variation]) => ({
  key: `design-${dir}`, agent: 'worker', context: 'fresh',
  skill: 'ios-design-agent-skill',
  task: DESIGNER_TASK.replaceAll('{{DIR}}', dir).replaceAll('{{VARIATION}}', variation),
})));
const review = await runs.all(lanes.map(([dir]) => ({
  key: `review-${dir}`, agent: 'reviewer', context: 'fresh',
  skill: 'ios-design-agent-skill',
  task: REVIEWER_TASK.replaceAll('{{DIR}}', dir),
})));
// Phase C: for each collection whose report verdict is FAIL, resume the designer
// child with the report, then resume/relaunch the reviewer. Max 2 rounds.
```

`DESIGNER_TASK` / `REVIEWER_TASK` are the templates in §6/§7, stored in `mockups/BRIEF.md` by the orchestrator so children can be pointed at them (`task` may inline the template directly — templates, not files, are the contract).

---

## 6. Designer subagent task template

```text
You are producing one complete collection of high-fidelity iOS mockups.

Read first, completely, before designing anything:
1. PRD_Private_Concierge_App.md — the entire file. Authority for screens, components,
   states, flows, copy.
2. Brand_and_Positioning_Book.md — §5–§13 at minimum; §6 (voice), §7 (visual identity),
   §9.6–9.10, §10, §12 (guardrails) are binding.
3. mockups/BRIEF.md — format spec, tokens, inventory, seed data.
4. mockups/ai-slop-checklist.md — read it and design against it.
5. The iOS design skill (already loaded) — apply it for iOS platform craft.

Your variation: {{VARIATION}}
Your output directory: mockups/{{DIR}}/ — write ONLY there.

Produce every artifact in the BRIEF.md inventory table (S-01a…X-6, components.html,
index.html, NOTES.md), following the canonical file names. 36 design artifacts, no fewer.

Hard rules (violations are review blockers):
- Palette: only BB §7.5 hex values via tokens; no gradients, no gold, no pure black, no
  glassmorphism/blur, shadows only on true modal layers (the C-05 sheet is one).
- Type: Instrument Sans primary; Instrument Serif ONLY where BB §7.7 permits editorial
  serif (onboarding screen 1 masthead and equivalent editorial identity moments your
  variation defines in NOTES.md — never on transactional surfaces); tabular figures for
  all money/dates/times; sentence case everywhere.
- Geometry: 8-pt grid, card padding 20–24, section spacing 32–48, radius 14–20,
  hairline borders.
- The authorization sheet (S-08) follows PRD §7.5's nine blocks exactly, on White, full
  mandate readable without scrolling, and is structurally identical wherever C-05 is
  reused (travel/subscriptions/bills sheets inside those flows, grant ceremony C-17).
- One primary action per screen; no progress bars or narration in Handling; no
  celebration/confetti/sparkles anywhere; status is label + color, never color alone.
- Copy: use PRD/BB quoted copy verbatim where quoted; write any remaining copy in BB §6
  voice. Keep the [pending partner/legal] marker on protection lines.
- Accessibility (PRD §12): 44-pt targets on all C-05/C-07 actions, contrast pairs meet
  standards, every status chip pairs label + color, Dynamic Type at large sizes must not
  truncate authorization blocks 3/5/6/7.
- Data: deterministic, from the demo seed (PRD §9.1) — Alex Morgan, Amex Platinum
  ending 1005, the seeded history and connections.

Workflow: build in PRD §14.3's order — tokens + type + C-05 sheet first, then lifecycle
states, then Activity/Wallet, then domains, notifications, edge states, components sheet.
Self-check against BRIEF.md's inventory, the slop checklist, and the hard rules above
before finishing; fix what you find. Complete MANIFEST.md with every row checked.

You have no subagents and no budgets; when you run out of room, stop cleanly after the
current artifact and say so in your final output — the orchestrator will resume you.
```

---

## 7. Reviewer subagent task template + rubric

```text
You are a strict design reviewer. You review ONE mockup collection: mockups/{{DIR}}/
You do NOT modify any file. Your only output is a report at mockups/reviews/{{DIR}}-review.md
(the orchestrator has set your output path accordingly).

Review basis, in this order of authority:
1. PRD — screen inventory (§6.2), per-screen specs (§7), components + states (§8),
   lifecycle colors/labels (§5), edge states (§11), accessibility (§12).
2. Brand book — visual identity (§7), voice (§6), Amex presentation (§10), guardrails
   (§12: decision filter, scorecard, failure modes).
3. mockups/ai-slop-checklist.md.

Apply the rubric below row by row. For every finding: severity (BLOCKER = wrong/missing
screen, broken invariant, brand-prohibited element; MAJOR = missing required state,
copy violating voice, accessibility failure; MINOR = polish), the file + section, and
the smallest correct fix. End with: verdict PASS or FAIL (FAIL if any BLOCKER or MAJOR),
plus the BB §12.3 scorecard scored 1–5 on all eight dimensions with the average.
```

| # | Rubric row | Check |
|---|---|---|
| R1 | Completeness | Every inventory row in §4/BRIEF exists with canonical name; MANIFEST matches reality |
| R2 | PRD conformance | Every screen checked against its §7 spec: content order, required elements, states, flows (incl. scenario beats A–F rendered in the relevant screens) |
| R3 | C-05 structural identity | Authorization sheet anatomy identical across every surface that reuses it (S-08, domain flows, C-17) — overlay-compare the nine blocks |
| R4 | BB §7 hard rules | Hex audit (only BB §7.5 tokens), type roles, 8-pt rhythm, radius range, hairline borders, shadows only modals, line icons, photography only where allowed, transactional mode on White |
| R5 | Voice & copy | Quoted copy verbatim; all other member-facing copy in BB §6 voice; sentence case; numerals for money/dates/times; no prohibited phrases |
| R6 | Prohibitions audit | PRD §14.2.5: no chat-transcript primary surface, no progress narration, no celebration theater, no sparkles/AI iconography, no raw password entry, no co-brand/protection copy outside approved patterns (marker retained) |
| R7 | Accessibility | PRD §12: contrast, label+color status, 44-pt targets, VoiceOver-style outcome labels on C-05/C-07 actions, Dynamic Type feasibility |
| R8 | Anti-slop | Every item on ai-slop-checklist.md, judged per screen |
| R9 | Brand judgment | BB §12.2 decision filter (flag if >2 "no" answers) and §12.3 scorecard average ≥ 4; check BB §12.4 failure modes (esp. beige-minimalism drift, ChatGPT-with-checkout, Amex overwhelm) |

---

## 8. Phase D — acceptance, commit, push (orchestrator only)

Mechanical checks before shipping:

1. All five collection dirs exist with `index.html`, `NOTES.md`, `MANIFEST.md`, and the 36 artifacts.
2. Every `mockups/reviews/*-review.md` ends in PASS (or carries the "known findings open" note from Phase C round 2).
3. Spot-check: each collection's S-08 renders the nine §7.5 blocks; grep across all collections for `#7c3aed|glass|backdrop-filter|sparkle|confetti` returns nothing (slop hexes/effects quick-audit).
4. `[pending partner/legal]` markers present on all protection lines.
5. Write `mockups/INDEX.md`: table of the five collections with their variation direction, scorecard averages, and links; recommend v4 per §3 unless review evidence says otherwise.

Then:

```bash
git add mockups MOCKUP_ACTION_PLAN.md README.md
git commit -m "Add mockup production plan"   # or, at plan-execution time: "Add five mockup collections (v1–v5)"
git push origin main
```

---

## 9. Guardrails for the orchestrator

- The orchestrator writes only: `mockups/BRIEF.md`, `mockups/ai-slop-checklist.md`, `mockups/INDEX.md`, README table updates, git operations. If it catches itself writing `s0*.html`, it has broken this plan.
- One writer per directory; children never touch other lanes' dirs or `reviews/` (reviewers write only their own report).
- Never render the six comprehension questions' answers for the user as "obvious" — that's the demo's job later; mockups just have to make them answerable.
- PRD/BB conflicts are flagged in the collection's NOTES.md and surfaced to the user, never silently resolved (PRD §0).
- Escalate, don't decide: wordmark choice, partner/legal copy, and the v4 recommendation are presented, not committed, as final.

---

## Appendix A — embedded AI-slop baseline

Used only if `https://impeccable.style/designing/` is unreachable in Phase 0. Once fetched, the distilled checklist replaces this baseline wholesale.

A mockup is slop if it shows: generic purple/blue-indigo gradients; glassmorphism/backdrop blur; sparkle/magic-wand/robot AI iconography; emoji in headers or CTAs; uniform card grids with identical rounding everywhere (dashboard sameness); decorative shadows stacking on every element; lorem ipsum or obviously fake filler data; inconsistent icon strokes or mixed icon families; pure `#000000` text on white (this brand uses Ink); gradient buttons as primary actions; marketing adjectives inside product UI ("Amazing!", "Great choice!"); progress bars or streaming-narration "thinking" states; celebration confetti; default framework blues. This list is a floor, not a ceiling — the fetched checklist governs.

## Appendix B — README update (Phase D)

Add one row to the README contents table:

```markdown
| [MOCKUP_ACTION_PLAN.md](MOCKUP_ACTION_PLAN.md) | Executable plan producing five mockup collections (v1–v5) via skilled subagents. |
```
