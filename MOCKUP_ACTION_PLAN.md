# Mockup production plan — [Brand] iOS app

**Version:** 2.0 · **Status:** Ready to execute
**Changelog:** 1.0 shipped five collections that converged to near-identical results — the 1.0 hard-rules block locked layout, geometry, and type weighting, and the rubric punished deviation. 2.0 replaces it with a **fixed core** (product + brand contract) and a **divergence mandate**: everything visual is free, each collection must be a distinct UX/UI approach. Round 1 remains recoverable in git history (commit 3a18abb).
**Inputs:** `PRD_Private_Concierge_App.md` (the PRD) · `Brand_and_Positioning_Book.md` (the BB)
**Executor:** an orchestrator agent in this repo (pi harness). The orchestrator **never authors mockups itself** — it prepares briefs, launches skilled subagents, routes review reports, and ships. All mockup authoring and all reviewing happens in subagents (§5–§7).

---

## 1. Deliverable (definition of done)

Five independent collections of high-fidelity iOS mockups, each a **genuinely different design approach** — different layout architecture, information density, hierarchy, presentation of flows, and vibe — while every one carries the full product contract. Each contains **every screen defined by the PRD**:

```
mockups/
├── BRIEF.md                  # shared brief written by orchestrator (Phase 0)
├── ai-slop-checklist.md      # distilled from impeccable.style/designing (Phase 0)
├── v1-ledger/                # variation 1 — document/broadsheet, list-first, no cards
├── v2-atelier/               # variation 2 — soft premium object, single-focus screens
├── v3-poster/                # variation 3 — editorial poster energy, hero-first
├── v4-correspondence/        # variation 4 — human correspondence, note/letter metaphor
├── v5-instrument/            # variation 5 — precision instrument, dense and tabular
├── reviews/                  # one review report per collection
└── INDEX.md                  # final comparison index written by orchestrator
```

**Format:** static HTML/CSS mockups, one file per screen artifact, each rendering a fixed 393 × 852 pt iPhone 15/16 Pro canvas (light mode only), self-contained (shared `tokens.css` per collection allowed, no JS frameworks, no external dependencies except Google Fonts `Instrument Sans` + `Instrument Serif` with system-font fallback stacks). Deterministic: copy and data fixed by the PRD/BB, no lorem ipsum, no placeholder API data. An `index.html` per collection links every artifact; a `NOTES.md` documents the approach's UX/UI/vibe decisions (what is structurally different from a generic rendering of the PRD), motion and haptic intent (BB §7.14–7.15), and photography art direction.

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

## 3. Fixed core and the five approaches

### 3.1 Fixed core (product + brand contract — violations are blockers)

1. **Content:** every screen carries every PRD-required element and state; PRD-specified orderings (e.g. Home §7.2 order 1–5) are product logic and stay. Copy-verbatim map in BRIEF §6 stays verbatim.
2. **Invariants:** C-05 nine blocks (structurally identical at every reuse within a collection), one primary action per screen, no chat-transcript primary surface, no progress theater/narration, no celebration, status = label + color, lifecycle labels/colors per PRD §5.
3. **Accessibility:** contrast pairs, 44-pt targets on C-05/C-07 actions, Dynamic Type feasibility, VoiceOver-style outcome labels.
4. **Canvas/format:** 393 × 852 pt, light mode, static HTML/CSS, no JS, no network images, deterministic seed data.
5. **Type system:** Instrument Sans + Instrument Serif only (plus SF Pro in native controls); tabular figures for money/dates/times; sentence case. Serif may be weighted per approach but never on dense transactional data surfaces (BB §7.7's readability intent).
6. **Color:** BB §7.5 hexes are the only source colors; tints/shades must be derived from them via `color-mix()` with Porcelain/White/Ink. No gradients, no gold, no pure black, no glassmorphism/blur, shadows only on true modal layers.
7. **Iconography:** line icons, single stroke family, no sparkles/AI iconography.

### 3.2 Freed (the divergence mandate — using these is required, not optional)

Layout architecture and composition · information density · card usage (all-cards, no-cards/rules, mixed) · radius (0–24) · padding/spacing scale (8-pt grid remains the rhythm floor) · type scale and serif weighting within §3.1.5 · color dominance (which BB colors lead; light mode overall but tinted surfaces allowed) · navigation presentation (tab bar, dock, rail — Home/Activity/Wallet reachability per PRD §6) · sheet vs page vs inline presentation of flows including C-05 · photography placeholder treatment (tonal block, duotone shapes, swatch grid, pattern — each approach defines its own) · motion/haptic intent.

**Litmus test:** if two collections' Home screens could be mistaken for each other at a glance, the round has failed.

### 3.3 The five approaches

| ID | Name | UX/UI approach | Vibe (alignment) |
|---|---|---|---|---
| v1 | `v1-ledger/` | **The Ledger** — no cards at all: hairline rules, baseline columns, dense tabular rows, serif mastheads and display numerals, flows presented inline as document sections, not sheets | Fine newspaper / annual report (The Economist × The Row) |
| v2 | `v2-atelier/` | **The Atelier** — single-focus screens: one hero card or object per view, generous whitespace, largest radius + softest surfaces, big touch targets, progressive disclosure, fewest visible elements | Premium wellness object (Aman × Calm) |
| v3 | `v3-poster/` | **The Poster** — hero-first editorial composition: one dominant typographic or tonal-image moment per screen, bold scale contrast, Oxblood structural accents, daring crops, static editorial spreads | Gallery campaign (Jacquemus × museum signage) |
| v4 | `v4-correspondence/` | **The Correspondence** — note/letter metaphor: each update is a dated note from the concierge, serif salutations, generous reading measure, postmark/stamp iconography, telegraphic low density. Explicitly NOT chat: no bubbles, no transcript, no threading UI | Personal stationery / grand-hotel correspondence |
| v5 | `v5-instrument/` | **The Instrument** — precision tool: compact dense grid, small-caps labels, hairline data tables, functional status color system, everything scannable one tap deep, tightest spacing | Swiss modernist instrument panel (Braun × Dieter Rams) |

All five keep BB voice (§6) and the BB §13.5 routes as *atmospheric reference only* — no collection is "the Route A mockup"; each is its own approach.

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
  ['v1-ledger',          'The Ledger: document/broadsheet — no cards, hairline rules, dense tabular rows, serif mastheads + display numerals, flows inline as document sections (fine newspaper / annual report)'],
  ['v2-atelier',         'The Atelier: soft premium object — single-focus screens, one hero card per view, generous whitespace, largest radius + softest surfaces, progressive disclosure (Aman × Calm)'],
  ['v3-poster',          'The Poster: hero-first editorial — one dominant typographic or tonal-image moment per screen, bold scale contrast, Oxblood structural accents, daring crops, editorial spreads (Jacquemus × museum signage)'],
  ['v4-correspondence',  'The Correspondence: note/letter metaphor — dated notes from the concierge, serif salutations, generous reading measure, postmark/stamp iconography, telegraphic low density; NOT chat, no bubbles/transcript (personal stationery / grand-hotel correspondence)'],
  ['v5-instrument',      'The Instrument: precision tool — compact dense grid, small-caps labels, hairline data tables, functional status colors, everything scannable one tap deep (Swiss modernist / Braun)'],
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

Your approach: {{VARIATION}}
Your output directory: mockups/{{DIR}}/ — write ONLY there.

This is round 2. Round 1 shipped five near-identical collections because designers treated the
brand rules as a template. They are not a template. Everything visual is yours to decide
(plan §3.2); the fixed core (plan §3.1) is the only contract. Commit to your approach on every
screen — if your Home could be mistaken for another collection's Home, you have failed.

Fixed core (violations are review blockers):
- Content: every PRD-required element/state per screen; PRD-specified orderings stay (Home §7.2
  order 1–5 etc.); copy-verbatim map in BRIEF §6 stays verbatim.
- Invariants: authorization sheet (S-08) carries PRD §7.5's nine blocks, structurally identical
  at every reuse within your collection (travel/subscriptions/bills sheets, C-17); one primary
  action per screen; no chat-transcript primary surface; no progress bars or narration in
  Handling; no celebration/confetti/sparkles; status is label + color, never color alone;
  lifecycle labels/colors per PRD §5.
- Accessibility (PRD §12): 44-pt targets on all C-05/C-07 actions, contrast pairs, Dynamic Type
  at large sizes must not truncate or clip (overflow:hidden on required content is a blocker).
- Format: 393 × 852 pt canvas, light mode, static HTML/CSS, no JS, no network images;
  deterministic demo seed (PRD §9.1) — Alex Morgan, Amex Platinum ending 1005.
- Type: Instrument Sans + Instrument Serif only; tabular figures for money/dates/times;
  sentence case; serif never on dense transactional data surfaces.
- Color: BB §7.5 hexes only as source colors; derived tints via color-mix() with Porcelain/
  White/Ink allowed; no gradients, no gold, no pure black, no glassmorphism/blur; shadows only
  on true modal layers.
- Icons: line icons, one stroke family; photography placeholders per your own art direction.

Freed — decide these from your approach, not from habit: layout architecture, density, card
usage (including none), radius, spacing scale (8-pt grid as rhythm floor), type scale, serif
weighting, color dominance, navigation presentation, sheet vs page vs inline for C-05 and all
flows, photography placeholder treatment, motion/haptic intent.

Produce every artifact in the BRIEF.md inventory table (S-01a…X-6, components.html,
index.html, NOTES.md), following the canonical file names. 36 design artifacts, no fewer.
Document your approach's UX/UI/vibe decisions in NOTES.md: what is structurally different
from a generic rendering of the PRD, per §3.2 dimension.

Workflow: build in PRD §14.3's order — tokens + type + C-05 presentation first, then lifecycle
states, then Activity/Wallet, then domains, notifications, edge states, components sheet.
Self-check against BRIEF.md's inventory, the slop checklist, and the fixed core above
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
2. Plan §3 — fixed core (§3.1) is binding; the freed dimensions (§3.2) are NOT reviewable
   findings. Do not flag layout, density, radius, spacing, sheet-vs-page, navigation
   presentation, or color dominance choices as violations — they are the point of round 2.
3. Brand book — voice (§6), Amex presentation (§10), guardrails (§12: decision filter,
   scorecard, failure modes).
4. mockups/ai-slop-checklist.md.

Apply the rubric below row by row. For every finding: severity (BLOCKER = wrong/missing
screen, broken invariant, brand-prohibited element; MAJOR = missing required state,
copy violating voice, accessibility failure; MINOR = polish), the file + section, and
the smallest correct fix. End with: verdict PASS or FAIL (FAIL if any BLOCKER or MAJOR),
plus the BB §12.3 scorecard scored 1–5 on all eight dimensions with the average.
```

| # | Rubric row | Check |
|---|---|---|
| R1 | Completeness | Every inventory row in §4/BRIEF exists with canonical name; MANIFEST matches reality |
| R2 | Content conformance | Every screen carries every PRD-required element, state, and flow beat (incl. scenarios A–F) and PRD-specified orderings; visual presentation is free — judge content, not layout |
| R3 | C-05 structural identity | Nine §7.5 blocks present and structurally identical at every reuse within the collection (S-08, domain flows, C-17) — presentation (sheet/page/inline) is free, anatomy is not |
| R4 | Fixed-core audit | Hex audit: only BB §7.5 source hexes + color-mix derivatives; Instrument Sans/Serif only; serif never on dense transactional data; tabular figures; no gradients/gold/pure black/glass/shadows-on-non-modals; single line-icon family; slop-prohibited effects |
| R5 | Voice & copy | Quoted copy verbatim; all other member-facing copy in BB §6 voice; sentence case; numerals for money/dates/times; no prohibited phrases |
| R6 | Prohibitions audit | PRD §14.2.5: no chat-transcript primary surface, no progress narration, no celebration theater, no sparkles/AI iconography, no raw password entry, no co-brand/protection copy outside approved patterns (marker retained) |
| R7 | Accessibility | PRD §12: contrast, label+color status, 44-pt targets, VoiceOver-style outcome labels on C-05/C-07 actions, Dynamic Type feasibility; no clipped/overflow-hidden required content |
| R8 | Anti-slop | Every item on ai-slop-checklist.md, judged per screen |
| R9 | Brand judgment | BB §12.2 decision filter (flag if >2 "no" answers) and §12.3 scorecard average ≥ 4; check BB §12.4 failure modes (esp. beige-minimalism drift, ChatGPT-with-checkout, Amex overwhelm) |
| R10 | Approach commitment | The collection visibly commits to its approach (plan §3.3) on every screen — distinct layout architecture, density, hierarchy, vibe. A collection that reads as a generic PRD rendering FAILS this row (MAJOR), even if fully conformant otherwise |

---

## 8. Phase D — acceptance, commit, push (orchestrator only)

Mechanical checks before shipping:

1. All five collection dirs exist with `index.html`, `NOTES.md`, `MANIFEST.md`, and the 36 artifacts.
2. Every `mockups/reviews/*-review.md` ends in PASS (or carries the "known findings open" note from Phase C round 2).
3. Spot-check: each collection's S-08 renders the nine §7.5 blocks; grep across all collections for `#7c3aed|glass|backdrop-filter|sparkle|confetti` returns nothing (slop hexes/effects quick-audit).
4. `[pending partner/legal]` markers present on all protection lines.
5. Write `mockups/INDEX.md`: table of the five collections with their approach, scorecard averages, and links; include the round-2 divergence check (pairwise comparison of Home/Compose/Activity across collections — flag any two that read as siblings). No default recommendation in round 2: present the approaches for decision.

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
