# Product Requirements Document

## [Brand] — iOS application

**Scope of this PRD:** high-fidelity mockups and an interactive UI demo
**Version:** 1.0
**Date:** August 2026
**Companion document:** *Brand and Positioning Book — A Private Concierge for Everyday Life*, v1.0 (referenced throughout as **BB §x.y**)
**Status:** Ready for design and front-end prototyping. Final name not selected; use the placeholder wordmark convention in §2.4.

---

# 0. How to use this document

This PRD defines **what to build and how it behaves**. The brand book defines **how it looks, sounds, and feels**. Together, the two documents are the complete input for producing mockups and UI demos; nothing else is required.

Division of authority:

| Question | Authoritative source |
|---|---|
| Screens, navigation, components, states, interactions, data shown | This PRD |
| Request lifecycle, object model, demo scripts, edge cases | This PRD |
| Color, typography, spacing, iconography, motion character and timing | BB §7 |
| Voice, vocabulary, all member-facing copy patterns | BB §6, §11 |
| Positioning, personality, what the product must never do | BB §1–4, §12 |
| American Express presentation and language | BB §10 |

Where this PRD includes member-facing copy, it is either quoted from the brand book or written to its voice rules (BB §6). Copy in this PRD is demo copy: good enough to test comprehension, not final marketing language. Anything marked **[pending partner/legal]** must not appear in any external material.

The brand decision filter (BB §12.2) and scorecard (BB §12.3) apply to every screen in this document. If a design decision here ever appears to conflict with the brand book, flag it — do not silently resolve it in either direction.

---

# 1. Product summary

[Brand] is a private concierge for everyday life. A member expresses a request in natural language; the concierge clarifies only what matters, recommends, obtains explicit authorization within limits, completes the task in the real world, returns only for meaningful exceptions, and shows proof when done (BB §9.4).

Launch scope is four domains (BB §13.1):

1. **Groceries** — recurring household food orders
2. **Travel** — flight search, booking, monitoring, disruption handling
3. **Subscriptions** — audit, cancel, pause, and price-increase interception
4. **Bills** — payment, variance detection, and charge resolution

The demo exists to prove one thing: that a member understands, **without explanation**, the six questions in BB §13.6 —

1. what the concierge is allowed to do
2. whether money has already been spent
3. when it will ask again
4. how to stop or change a request
5. what protection applies
6. where to find proof afterward

Every screen specification below should be evaluated against those six questions.

---

# 2. Scope

## 2.1 In scope

- Native-feel iOS mockups (iPhone 15/16 Pro frame, light mode) for all screens in §6.2
- An interactive click-through demo covering the six scripted scenarios in §9
- The component library in §8, with all listed states
- Notification and Live Activity mockups (§10)
- Empty, loading, exception, failure, and human-handoff states (§11)

## 2.2 Out of scope

- Production backend, real payments, real merchant integrations, real Amex connection — all merchant and Amex responses in the demo are simulated with the seeded data in §9.1
- Android, iPad, web, dark mode
- Onboarding personalization logic, real AI behavior, latency modeling
- Final naming, final logo, final photography (use the placeholder conventions below)

## 2.3 Simulated systems

The demo simulates: Amex identity/OAuth, tokenized card issuance, merchant availability and pricing, order status webhooks, delivery confirmation, refund posting, and the app-to-app merchant grant ceremony (§8, C-17). Simulations must be deterministic so the scripted scenarios always play identically.

## 2.4 Placeholder conventions

- **Wordmark:** a temporary 5–7 letter Latin placeholder set in the primary sans (BB §7.7), supplied by the founder before design starts. Never invent brand narrative around it; it is scaffolding.
- **Photography:** use the art-direction brief in BB §8 to select temporary licensed imagery; only Home and onboarding use photography, and never on transactional surfaces (BB §7.11).
- **Protection copy:** wherever this PRD shows a protection line, render the pattern in §8 C-05 with the **[pending partner/legal]** marker in internal builds.

---

# 3. Design tenets

These are product-behavior rules that every screen must satisfy. They extend the brand book from tone into mechanics.

**T1. Conversation is the front door; delegation is the product** (BB §9.1). Natural language begins a request, but every request immediately becomes a persistent, structured object (§4) that can be reviewed, changed, paused, repeated, or audited. There is no endless transcript.

**T2. One intake, one ledger, many lenses.** There is a single way to ask (the concierge entry), a single system of record (Activity), and domain workspaces are *filtered views* over that record — never separate products, brands, or bots (BB §1.7-3). A grocery request and a flight booking are the same object rendered differently.

**T3. Authorization is a ceremony.** One standardized, hardened surface — the authorization sheet — is used for every consequential action across all domains. It is visually stricter than the rest of the app (BB §7.11), biometrically confirmed, and structurally identical everywhere so members learn to read it once. Nothing spends money, commits the member, or expands access except through this sheet.

**T4. Clarification atrophies.** Preference questions appear only when the answer is unknown *and* consequential (BB §12.1: "Ask only consequential questions"). Once a preference is learned, the same flow defaults silently and shows a compact, tappable summary of the assumptions used ("Using your usual preferences — change"). The demo must show both the first-time state and the steady state (§9, scenarios A and F).

**T5. Access is granted just in time** (BB §10.6–10.7). Onboarding connects Amex and nothing else. Merchant connections, loyalty accounts, and elevated limits are requested at the exact moment they create visible value, inside the task that needs them, with a plain statement of what the connection can and cannot do.

**T6. Status is glanceable, not narrated.** The member can leave at any moment during handling (BB §12.1: "Let the member leave while work continues"). Progress is shown through state changes on a status card, not streaming narration or loading theater (BB §7.14).

**T7. Proof closes every loop.** Every completed request renders outcome against mandate: what was authorized, what actually happened, the delta, any substitutions or exceptions, the receipt, and the recourse path (BB §10.8). Completion without proof is not completion.

**T8. Authority never expands silently.** Any deviation beyond the authorized envelope — amount, merchant, primary attributes, timing — halts handling and produces an exception (§5). The exception sheet states what changed and what it does to the mandate.

---

# 4. Object model

These are the nouns of the product. Every screen renders some projection of them; front-end engineers should model demo state around them.

## 4.1 Member

Profile (name, photo optional), verified identity source (Amex), addresses, household members, contact preferences.

## 4.2 Request

The unit of delegation. One member intent, from utterance to proof.

| Field | Notes |
|---|---|
| `id`, `created_at` | |
| `raw_request` | The member's verbatim words (text or voice transcript). Always preserved and always visible in the record. |
| `interpretation` | The concierge's one-line restatement of the outcome to be achieved. |
| `domain` | groceries · travel · subscriptions · bills · other |
| `status` | See lifecycle, §5 |
| `mandate` | See 4.3; null until authorized |
| `clarifications[]` | Questions asked + answers given |
| `options[]` | Prepared options and the recommendation |
| `exceptions[]` | See 4.4 |
| `outcome` | See 4.5; null until completed |

## 4.3 Mandate

The authorized envelope. Created only by the authorization sheet; immutable once granted (changes create a new version, preserving history).

| Field | Notes |
|---|---|
| `summary` | What will happen, one sentence |
| `cap_amount` | Maximum total exposure, prominent everywhere |
| `instrument` | Payment credential used (card + token identifier) |
| `discretion[]` | What the concierge may do without asking (e.g., "equivalent produce and brand substitutions") |
| `escalation[]` | What forces an exception (e.g., "changing primary proteins", "exceeding the limit") |
| `type` | one-time · domain · standing (maps to permission levels, BB §9.6) |
| `expires_at` | One-time mandates always expire |
| `granted_at`, `granted_context` | Provenance: where and during what task the member approved. Shown in the Activity record and Wallet. |
| `protection` | Protection module reference **[pending partner/legal]** |

## 4.4 Exception

A halt in handling that requires member input.

Fields: `trigger` (what changed), `options[]` (2–3, each with price/impact delta), `recommended_option`, `mandate_effect` (stays within cap · requires cap increase · requires new authorization), `decision`, `decided_at`.

## 4.5 Outcome / Proof

Fields: `merchant`, `final_amount`, `delta_vs_cap`, `changes[]` (substitutions and exception decisions), `receipt` (artifact), `follow_through[]` (scheduled verifications: delivery arrived, refund posted, cancellation took effect — BB §9.5, Ritual 6), `verified_at`, `recourse[]` (available actions: report a problem, return, dispute, talk to a person).

## 4.6 Connection

A merchant or account grant (BB §10.7).

Fields: `merchant`, `capabilities_can[]`, `capabilities_cannot[]`, `granted_at`, `granted_context` (provenance — e.g., "approved while booking Zurich, Sep 12"), `last_used`, `status` (active · paused · revoked).

## 4.7 Instrument

A payment credential: card art, display name ("Amex Platinum ending 1005"), tokenized indicator, and the note that [Brand] never holds the card password (BB §6.8).

## 4.8 Routine

A standing mandate plus cadence plus exception rules ("Weekly groceries, under $150, Wednesdays, ask before protein changes"). Rendered in the relevant domain workspace and in Wallet → Limits.

## 4.9 Permission level

Per-domain autonomy setting, levels 1–5 exactly as defined in BB §9.6 (Prepare → One-time → Domain → Standing routine → Proactive). Always visible in the domain workspace header and adjustable in Wallet.

---

# 5. Request lifecycle

Single state machine for all domains. Status labels are member-facing (BB §6.5: plain-language status labels).

| # | State | Member-facing label | Color accent (BB §7.5) | Rendered primarily on |
|---|---|---|---|---|
| 1 | Composing | — | — | Concierge entry |
| 2 | Clarifying | "One choice before I continue" | Ink | Preference card |
| 3 | Prepared | "Ready for your approval" | Deep Grove | Recommendation + authorization sheet |
| 4 | Handling | "Being handled" | Graphite | Status card, Home, Live Activity |
| 5 | Exception | "Needs your input" | Amber | Exception sheet, notification |
| 6 | Completed | "Handled" / "Booked" / "Cancelled" / "Paid" / "Resolved" | Moss | Completion card |
| 7 | Verified | "Confirmed" (delivery arrived, refund posted…) | Moss | Activity record, quiet notification |
| 8 | Needs attention | "Needs attention" | Brick | Home priority slot, record |
| 9 | Cancelled by member | "Cancelled by you" | Graphite | Activity |
| 10 | Expired | "Authorization expired" | Stone | Activity |

Transitions:

- 1→2 only if an unknown, consequential preference exists (T4); otherwise 1→3 directly.
- 3→4 only via the authorization sheet with biometric confirmation. There is no other path to Handling.
- 4→5 whenever an `escalation[]` condition or cap would be breached (T8). 5→4 after decision within the mandate; 5→3 if the decision requires a new or enlarged mandate (new authorization sheet).
- 4→6 on real-world completion; 6→7 after follow-through checks pass.
- 4→8 on failure the concierge cannot resolve; 8 always offers a human handoff (BB §9.10) and a prepared next step (BB §6.11, error example).
- Member may cancel from 2, 3, 4 (where reversible), and 5. Pausing is available for routines.

Failure language never blames merchants or tools (BB §12.1); it states what happened and owns the next step.

---
# 6. Information architecture

## 6.1 Navigation model

**Three tabs, one persistent entry point.**

- **Home** — the calm operating view (BB §9.2)
- **Activity** — the system of record
- **Wallet** — the trust and authority center

The **concierge entry** is not a tab. It is a persistent input bar docked at the bottom of Home (text + microphone) and a compact entry button in the navigation bar of Activity and Wallet. Rationale: conversation is the front door (T1), so it should be reachable everywhere, but it is not a destination the member "visits" — a Concierge tab would recreate the endless-transcript failure mode (BB §12.4, Failure 4).

**Domain workspaces (Groceries, Travel, Subscriptions, Bills) are lenses, not tabs** (T2). They are reached from Home tiles and from Activity filters. Each renders the same underlying objects with domain-appropriate emphasis (BB §9.3). They must share the identical delegation grammar, authorization sheet, and record format — one concierge, one memory, one wallet (BB §9.3).

## 6.2 Screen inventory

| ID | Screen | Section |
|---|---|---|
| S-01 | Onboarding sequence (5 screens) | §7.1 |
| S-02 | Amex connection (OAuth mock) | §7.1 |
| S-03 | Home — populated | §7.2 |
| S-04 | Home — new member (empty state) | §7.2 |
| S-05 | Concierge entry + request composition | §7.3 |
| S-06 | Clarification (preference card) | §7.3 |
| S-07 | Recommendation / options | §7.4 |
| S-08 | Authorization sheet | §7.5 |
| S-09 | Handling status (in-app) | §7.6 |
| S-10 | Exception sheet | §7.7 |
| S-11 | Completion + proof | §7.8 |
| S-12 | Activity ledger | §7.9 |
| S-13 | Activity record detail | §7.9 |
| S-14 | Wallet overview | §7.10 |
| S-15 | Connection detail + grant ceremony | §7.10, C-17 |
| S-16 | Limits & approvals (permission levels) | §7.10 |
| S-17 | Domain workspace ×4 | §7.11 |
| S-18 | Human handoff | §11.3 |
| S-19 | Notifications + Live Activity | §10 |

---

# 7. Screen specifications

All screens: Porcelain background, Ink text, 8-pt grid, card padding 20–24 pt, section spacing 32–48 pt, corner radius 14–20 pt, hairline borders, one primary decision per screen (BB §7.5–7.8). Sentence case throughout (BB §6.7).

## 7.1 Onboarding (S-01, S-02)

Five screens, copy verbatim from BB §11.3. Editorial serif is permitted for the screen-1 masthead only (BB §7.7); everything else is the primary sans.

1. "Life, handled." — full-bleed photograph per BB §8 (evidence of being looked after), masthead bottom-left, single Continue.
2. "Ask naturally." — three example requests rendered as quiet cards, no photography.
3. "You set the limits." — a miniature, non-interactive preview of the authorization sheet (C-05) at ~70% scale. This is deliberate: the member sees the ceremony before they ever spend. Copy per BB §11.3.
4. "Continue with American Express" — equal-confidence lockup (BB §10.5), primary CTA, secondary "Set up without Amex". Tapping the CTA presents S-02.
5. "Where should we begin?" — four starter tiles (groceries, subscriptions, trip, bill) + "Ask for something else". Selecting one opens S-05 pre-seeded.

**S-02 Amex connection (mock):** a simulated Amex-branded sheet (approved partner presentation, BB §10.5) with Face ID, returning to a confirmation state: identity prefilled, one card added ("Amex Platinum ending 1005"), likely address suggested for confirmation (BB §10.2). Show the three-line connection card for American Express exactly as written in BB §10.7. No other connection is requested at onboarding (T5).

## 7.2 Home (S-03, S-04)

Home should feel prepared, not busy (BB §9.2). Vertical order, top to bottom:

1. **Needs your attention** — zero or more exception/approval cards. This slot is the only place Amber appears on Home. If empty, the section does not render (no "all clear" filler).
2. **Being handled** — compact status cards (C-06) for active requests. Each shows: domain glyph, one-line interpretation, status label, cap amount, and time context ("delivery 5–6 PM"). Tap → S-13 record.
3. **Coming up** — upcoming deliveries, trips, renewals, bill due dates as a quiet list. Each row shows the next relevant date (BB §10.8).
4. **One suggestion** — at most one proactive card (C-16), only if it passes all three proactivity conditions (BB §9.8). Never more than one.
5. **Recently handled** — last 3 completions as compact Moss-accented rows. "See all" → Activity.

The concierge input bar is docked at the bottom: placeholder text rotates between example requests ("Plan groceries for four dinners this week", "Get me to Zurich by Friday morning"…), microphone icon at right.

**S-04 empty state (new member):** greeting, the four starter tiles from onboarding screen 5, and one line of reassurance: "Start with one small thing." No fake data, no confetti, no tour.

## 7.3 Concierge entry and clarification (S-05, S-06)

**S-05 composition.** The input expands to a focused sheet. As the member types or speaks, no streaming "thinking" indicator — on submit, the concierge acknowledges with the responsibility-transfer ritual (BB §9.5): "I can take care of that." followed immediately by either a clarification (S-06) or the prepared recommendation (S-07). The acknowledgment and the request's structured interpretation appear together: the raw request is shown quoted, with the interpretation underneath ("Four healthy dinners this week, around $120").

**S-06 clarification (C-02 preference card).** One question, 2–4 tappable options, phrased per BB §6.10 ("Which direction feels right?" / "Which matters more here: timing or price?"). Rules:

- Maximum one clarification screen per request in the demo. If two are truly needed, the second rides on the recommendation screen as an inline choice.
- Options are buttons, not chat replies. Selection advances immediately; no send step.
- Every preference card has a "You decide" escape (the concierge chooses using known preferences).
- **Steady state (T4):** for a repeated request, S-06 is skipped entirely and S-07 carries a one-line assumptions chip: "Using your usual: balanced, Wednesday delivery, under $120 — change". Tapping the chip reopens the preference card. Scenario F demonstrates this.

## 7.4 Recommendation (S-07)

The prepared-recommendation ritual (BB §9.5): a point of view, not raw search results.

- **Groceries:** one plan summary card (BB §11.4 summary block) — no product grid. "Edit" opens item-level detail; default view is the plan, not the basket.
- **Travel:** exactly three option cards (C-03), the recommended one first and visually distinguished by a one-line reason ("Best schedule, remains changeable" — BB §11.5). Each card: times, carrier, cabin, fare terms, price. No endless option grids (BB §12.1).
- **Subscriptions / bills:** typically no options screen; the proactive card or the concierge response leads directly to the authorization sheet with a recommendation sentence (BB §11.6–11.7).

Primary action on S-07 is always "Continue" into the authorization sheet — never a direct "Book"/"Buy". Money is only ever committed on C-05.

## 7.5 Authorization sheet (S-08 / C-05) — the centerpiece

This is the product's signature surface and the demo's most important component. It is the concierge placing a document in front of the member for signature (BB §7.11).

**Presentation:** rises as a modal sheet with the firm, controlled transition (BB §7.14), on a White surface (the only routine use of pure White — BB §7.6), no photography, reduced color count, increased contrast. The full mandate must be readable without scrolling on a standard device (BB §7.16).

**Anatomy, top to bottom:**

1. **Title** — neutral system voice, not first person (BB §6.4): "Authorize this grocery order" / "Ready to book".
2. **Outcome line** — one sentence stating what will happen.
3. **Total exposure** — "Maximum total: **$120**". Largest text on the sheet, bold, tabular figures (BB §7.7). This is a cap, and the label must say "maximum" — the member must never confuse the cap with a charge (demo goal 2).
4. **Payment** — instrument card art thumbnail + "Amex Platinum ending 1005" (BB §10.5).
5. **Allowed without asking** — the `discretion[]` list, 1–3 lines.
6. **Will ask before** — the `escalation[]` list, 1–3 lines. Visually separated from block 5 (BB §7.11: separate allowed discretion from required approval).
7. **Duration** — "One-time authorization. Expires tonight." (or the standing cadence for routines).
8. **Protection line** — one line + disclosure chevron. Internal placeholder: "Protected purchase — covered up to the authorized total" **[pending partner/legal — copy must not ship without approval; see BB §10.4, §10.9]**. The disclosure sheet explains protection and recourse in plain language. Underlying infrastructure (delta) is never named (BB §5.10).
9. **Actions** — secondary "Edit" (returns to S-07 with the mandate fields editable), primary "Delegate" in Deep Grove. Tapping Delegate invokes Face ID; on success, firm confirmation haptic (BB §7.15) and transition to Handling.

**Invariants:** identical structure across all four domains and for connection grants (C-17 reuses this anatomy). Amounts, dates, and limits always in numerals (BB §6.7). Nothing on this sheet uses first-person concierge voice — authority moments are formal (BB §6.4).

## 7.6 Handling (S-09)

After Delegate: the sheet closes into a compact status card (C-06) — "a completed task closes into a compact receipt" motion pattern applies in reverse here (BB §7.14). The card shows the status label ("Being handled"), the cap, and the next expected event ("I'll confirm by 3 PM"). One line under the card: "You can leave — I'll notify you when it's done." The member is never required to watch progress (BB §12.1). No progress bars, no percentage, no narration; state changes only (T6).

## 7.7 Exception (S-10 / C-07)

Triggered by T8. Arrives as a notification (§10) and as the Amber card in Home's attention slot.

**Anatomy:** title "I need your input on one change." (BB §6.10) · what changed, one sentence ("Salmon is unavailable.") · 2–3 option rows, each with its impact delta ("Cod, same price" / "Chicken, save $14"), recommended option marked · a mandate-effect line when relevant ("Either choice stays within your $120 limit") · escape option ("Choose another option" / "Keep looking"). Decisions within the mandate resume handling instantly; decisions exceeding it open a fresh authorization sheet (never a silent cap raise — T8, demo goal 1).

Warning haptic on presentation (BB §7.15). Exceptions are rare by design; the demo shows exactly one (scenario A) plus one variance flag (scenario D).

## 7.8 Completion and proof (S-11 / C-08)

Quiet state transition, no celebration theater (BB §7.12).

**Anatomy:** outcome word ("Handled." / "Booked." / "Cancelled." / "Resolved.") with a restrained Moss accent · merchant, final amount, and delivery/effect window (copy per BB §11.4–11.7) · **compliance line** rendering outcome against mandate: "Within budget. No protein changes." (this line is the heart of T7) · changes log if any exception occurred · "Receipt saved in Activity" link · follow-through line where applicable: "I will watch for schedule changes." / "I'll confirm the credit posts within five business days." Success haptic, subtle (BB §7.15).

## 7.9 Activity (S-12, S-13)

**S-12 ledger.** The system of record and the spine of the app (T2). A single reverse-chronological list of request rows (C-09): domain glyph · interpretation · status chip (C-15) · amount · date. Filter row at top: All · Needs attention · In progress · Completed · then the four domains. Filters are the *only* categorization mechanism — no separate per-domain histories. Search across raw requests and merchants.

**S-13 record detail.** The full audit of one request, in this order:

1. Original request, verbatim, quoted (the member's words are the anchor)
2. Interpretation
3. Mandate as authorized — rendered as a read-only miniature of the authorization sheet, including grant provenance ("Approved Sep 12, 9:41 PM, Face ID")
4. Timeline — clarifications, handling events, exceptions and the decisions taken, completion, follow-through verifications; each timestamped
5. Outcome and proof — receipt artifact, compliance line, changes log
6. Recourse — "Report a problem", "Return or dispute", "Talk to a person" (BB §9.10, §10.8). Recourse is always visible on completed records, not buried.

For routines, the record links to its Routine object (repeat, pause, edit limits).

## 7.10 Wallet (S-14, S-15, S-16)

The trust and authority center (BB §9.2). Wallet centralizes **permissions, not passwords** (BB §10.6).

**S-14 overview sections:**

1. **Payment** — instrument cards (C-12). Amex Platinum with the exact trust copy from BB §10.7 ("Cannot access your password. Payment authority follows the limits you set.")
2. **Identity & addresses** — verified via Amex badge; addresses list.
3. **Connections** — connection cards (C-11), each exactly in the BB §10.7 format: merchant, can/cannot lines, last used. Tap → S-15.
4. **Limits & approvals** — per-domain caps and permission levels. Tap → S-16.
5. **Household** — members and their approval rights (display-only in demo).
6. **Privacy & memory** — visible, editable preference memory (BB §9.7): stable preferences listed as plain statements with delete affordances ("Prefers nonstop flights", "Avoids the brand returned in July").

**S-15 connection detail:** full capability list, grant provenance ("Connected while booking Zurich, Sep 12"), last-used history, Pause and Revoke actions. Revoke is immediate, one confirmation, no guilt copy.

**Grant ceremony (C-17):** when a task needs a new connection (T5), the flow presents a grant sheet reusing the C-05 anatomy — title ("Connect United"), what it enables *for this task* ("Use your MileagePlus status and manage this trip"), can/cannot lines, duration, then a simulated app-to-app hop: merchant-branded approval mock with Face ID, returning to the task with a confirmation chip. The ceremony happens mid-task, never as an onboarding checklist.

**S-16 limits & approvals:** per domain — current permission level (1–5, BB §9.6) shown as a labeled stepper with plain descriptions, current caps ("Weekly groceries under $150"), and what each level means rendered as "Can handle without asking / Will ask before" pairs (BB §6.5 vocabulary). Changing a level or cap requires the authorization ceremony (it is an expansion of authority — T3).

## 7.11 Domain workspaces (S-17)

Each workspace is: header (domain name, current permission level chip, relevant routine if any) · domain-specific emphasis blocks per BB §9.3 · a filtered ledger of that domain's records · the shared concierge entry. They must be recognizably the same product — same components, same grammar, different data emphasis:

- **Groceries:** this week's plan, routine card (cadence, budget, delivery window), dietary preferences chip, substitution rules.
- **Travel:** upcoming trips as itinerary cards, traveler profile, loyalty connections, active fare watches, disruption status.
- **Subscriptions:** recurring-cost list (name, price, renewal date, price-change flags), estimated-usage note, per-row actions: cancel · pause · switch · negotiate (BB §9.3), each action flowing into the standard grammar.
- **Bills:** due list (amount, due date, autopay status, payment source), variance flags ("$164 above your recent average"), proof-of-payment links.

---
# 8. Component library

Build these once; reuse everywhere. Every component needs the listed states designed. Global styling per BB §7 (hairline borders, mostly flat surfaces, no blur/glassmorphism, restrained line icons with labels on consequential actions).

| ID | Component | Anatomy | Required states |
|---|---|---|---|
| C-01 | Concierge input bar | Text field, rotating placeholder, mic button | idle · focused · listening · submitted |
| C-02 | Preference card | Question line + 2–4 option buttons + "You decide" | default · selected · skipped (steady-state chip form) |
| C-03 | Option card | Title, key attributes, price, recommendation reason line | default · recommended · selected · unavailable |
| C-04 | Assumptions chip | "Using your usual: … — change" | collapsed · expanded (reopens C-02) |
| C-05 | Authorization sheet | Nine blocks per §7.5 | default · editing · Face ID prompt · confirmed · expired · declined |
| C-06 | Status card | Domain glyph, interpretation, status label, cap, next event | handling · needs input (Amber) · needs attention (Brick) |
| C-07 | Exception sheet | Per §7.7 | within-mandate · exceeds-mandate (chains to C-05) |
| C-08 | Completion card | Outcome word, summary, compliance line, receipt link, follow-through | completed · verified |
| C-09 | Ledger row | Glyph, interpretation, status chip, amount, date | all ten lifecycle states (§5) |
| C-10 | Record timeline | Timestamped event list | with/without exceptions · with/without follow-through |
| C-11 | Connection card | Merchant, can/cannot, last used | active · paused · revoked · never used |
| C-12 | Instrument card | Card art, label, tokenized note | default · selected in C-05 |
| C-13 | Limit control | Cap amount editor | view · editing (chains to C-05) |
| C-14 | Permission-level stepper | Levels 1–5 with plain descriptions (BB §9.6) | per level · changing (chains to C-05) |
| C-15 | Status chip | Label + color per §5 table | all ten states |
| C-16 | Proactive card | Insight line, one clear action, dismiss (BB §9.8) | default · acted · dismissed |
| C-17 | Grant ceremony | C-05 anatomy + merchant hop mock | proposed · merchant approval · confirmed · declined |
| C-18 | Human-handoff card | "I am bringing in a specialist. They will have the full context." + context-preserved indicator (BB §9.10) | offered · connecting · connected |
| C-19 | Empty states | Home (S-04), Activity, per-domain | one per surface |

Icons: one restrained line set, consistent stroke, no sparkles (BB §7.10). Domain glyphs: four custom line icons (groceries, travel, subscriptions, bills) in the same system.

---

# 9. Demo scenarios

Six scripted scenarios. Copy is quoted from BB §11 where it exists; deltas are written to BB §6 voice rules. The click-through must play each beat in order with deterministic seeded data.

## 9.1 Demo member seed

- Member: "Alex Morgan", New York; household of 2; Amex Platinum ending 1005 connected at onboarding.
- Pre-seeded history (visible in Activity for scenarios B–F to feel lived-in): 6 completed grocery orders, 1 completed trip, 2 cancelled subscriptions, 4 paid bills.
- Preference memory: balanced meals, Wednesday delivery, nonstop flights preferred, aisle preference, one avoided brand (BB §9.7).
- Connections at start: American Express only. Whole Foods connects during scenario A; United during scenario B.
- Permission levels at start: Groceries 2, Travel 2, Subscriptions 2, Bills 2.

## 9.2 Scenario A — Groceries, first time (full grammar, with exception)

Copy: BB §11.4 end-to-end.

1. Home (S-04 fresh or S-03) → input: "Buy groceries for four healthy dinners this week. Keep it around $120."
2. Acknowledgment: "I can take care of that. Which direction feels right?" → preference card: Fish-forward · Balanced · Mostly vegetarian. Member taps Balanced.
3. Grant moment (T5): "To place the order, connect Whole Foods." → C-17 ceremony → confirmed chip.
4. Summary card (BB §11.4) → authorization sheet exactly per §7.5 with BB §11.4 mandate copy. Face ID → Delegate.
5. Handling status card; member navigates away; Live Activity visible (§10).
6. Exception notification → S-10: "Salmon is unavailable." Cod, same price / Chicken, save $14 / Choose another option. Member taps Cod. Handling resumes.
7. Completion (BB §11.4): "Handled. Whole Foods, $114.82, delivery Wednesday 5:00–6:00 PM. Within budget. No protein changes. Receipt saved."
8. Later beat: follow-through verification — quiet notification "Delivered." Record moves to Verified.

## 9.3 Scenario B — Travel (high-value mandate, JIT loyalty connection, follow-through watch)

Copy: BB §11.5.

1. Input: "Get me to Zurich next Thursday evening and back Sunday. Business class, preferably Swiss."
2. No clarification needed (preferences known). Recommendation: three option cards, 6:10 PM recommended with reason line.
3. Grant moment: "Connect United to apply your status on the return leg?" — member declines ("Not now"). The flow proceeds unaffected; declining a grant never blocks the task, it only forfeits the benefit. (Demonstrates T5's non-coercive framing.)
4. Authorization sheet: BB §11.5 block (max $4,800, ask before changing airline, cabin, dates, or total). Face ID → Delegate.
5. Completion: "Booked." Final amount $4,418 vs $4,800 cap shown as the compliance line ("$382 under your maximum"). "I will watch for schedule changes."
6. Later beat: proactive card (BB §9.8): "The hotel rate for your booking dropped by $180 and remains refundable. Rebook?" — demonstrates level-5 style proactivity as an *offer*, still gated by the ceremony.

## 9.4 Scenario C — Subscription cancellation (proactive origin)

Copy: BB §11.6.

1. Proactive card on Home: "You appear to pay $22.99 each month for Paramount+. It renews Friday. Cancel it?"
2. Authorization sheet (no options screen): "Cancel Paramount+ — access may continue through September 18. No replacement subscription will be created." Keep it / Cancel subscription.
3. Completion: "Cancelled. Access continues through September 18. No further charges are scheduled."
4. Follow-through: on the 19th, quiet verification "Confirmed: no renewal charge posted." → Verified.

## 9.5 Scenario D — Bill variance and charge resolution

Copy: BB §11.7.

1. Input: "Why is my electricity bill so high this month?"
2. Concierge response (BB §11.7): variance explanation, recommendation to request an explanation before paying.
3. Member approves the resolution path via a lightweight authorization (no spend; scope = "contest the adjustment, do not pay yet").
4. Handling → Completion: "Resolved. The provider removed the $96 adjustment. Your revised bill is $182 and is due September 4."
5. Chained authorization: "Pay $182 to [provider] on September 4?" → standard sheet → Paid → receipt.

## 9.6 Scenario E — Failure and human handoff

1. Input: "Cancel my gym membership."
2. Handling → Needs attention: "I could not complete the cancellation because the merchant requires a phone verification. I can call with you now or remind you tomorrow." (BB §6.11.)
3. Member taps "Call with me now" → C-18 handoff card: "I am bringing in a specialist. They will have the full context." Context-preserved indicator; record logs the handoff.

## 9.7 Scenario F — Steady state (clarification atrophy + routine formation)

1. Input (three weeks later): "Groceries this week."
2. No preference card. Recommendation appears immediately with the assumptions chip: "Using your usual: balanced, Wednesday delivery, under $120 — change."
3. Authorization sheet → Delegate (one tap + Face ID; total elapsed member effort ≈ 10 seconds).
4. Post-completion offer: "Make this a weekly routine? I'll handle it every Wednesday under $120 and ask only about protein changes." → routine authorization sheet (type: standing, Level 3→4 language per BB §9.6) → routine card visible in Groceries workspace and Wallet → Limits.

Scenario F is the retention argument rendered as UI: the demo must make the contrast between A (7 beats) and F (2 beats) viscerally obvious.

---

# 10. Notifications and Live Activity

Philosophy: fewer notifications after installing [Brand], not more (BB §9.9). Only five triggers: required approval, meaningful exception, time-sensitive risk, confirmed completion, high-value proactive opportunity.

Mock the four notification types with BB §9.9 copy verbatim (Approval, Exception, Completion, Proactive). Subject-line rules per BB §11.8.

**Live Activity (lock screen / Dynamic Island):** one compact surface per active request in Handling — domain glyph, status label, next expected event, cap. State changes only; no animation loops. Exception state turns the surface Amber with the single decision deep-linking to S-10. Completion collapses it to "Handled." for 15 minutes, then clears.

Weekly brief (email/notification digest) is out of demo scope; reserve a Home entry point.

---

# 11. States, edge cases, and failure design

## 11.1 Must-design states

- Authorization expired (member returned too late): record shows "Authorization expired — nothing was purchased." One-tap "Prepare again".
- Member cancels mid-handling: "Cancelled by you. No charge was made." (or the reversal status if a charge existed).
- Cap breach attempt: never silently exceeded; always Exception → new sheet (T8).
- Connection revoked mid-routine: routine pauses, Needs attention card explains, one-tap reconnect via C-17.
- Face ID failure/decline: sheet remains, neutral copy, no urgency theater.
- Price moved between recommendation and authorization: sheet re-renders with the new total and a one-line notice — the member always authorizes the current truth.

## 11.2 Failure voice

Accountable and specific (BB §6.3, §6.11): what happened, what the concierge has prepared, what the member can do now. Never "unfortunately, due to limitations outside my control." Never blame merchants or tools (BB §12.1).

## 11.3 Human handoff (S-18)

Available from: Needs attention records, disputes, high-value purchases, and any record's recourse section (BB §9.10). Handoff preserves full context; the member never retells the story. Demo simulates the connect state only.

---

# 12. Accessibility

All BB §7.16 requirements are hard requirements for the mockups, not post-hoc fixes. Additional PRD-level specifics:

- The authorization sheet must pass Dynamic Type at the largest standard size without truncating blocks 3, 5, 6, or 7 (scrolling is acceptable only beyond standard sizes).
- Lifecycle states must be distinguishable without color: every status chip pairs label + color (never color alone).
- All C-05 and C-07 actions: minimum 44-pt targets, VoiceOver labels written around outcomes and authority ("Delegate: authorize up to one hundred twenty dollars, expires tonight").
- Reduce Motion replaces sheet transitions with fades at the same timings.

---

# 13. Front-end implementation notes

- **Type:** prototype stack per BB §7.7 — Instrument Sans (primary), Instrument Serif (editorial, onboarding screen 1 only), SF Pro where native controls demand it. Tabular figures for all money, dates, times.
- **Tokens:** implement the BB §7.5 palette as named tokens (`porcelain`, `parchment`, `ink`, `graphite`, `stone`, `grove`, `moss`, `oxblood`, `amber`, `brick`, `white`); semantic aliases: `bg`, `surface`, `text-primary`, `text-secondary`, `border`, `action`, `success`, `warning`, `danger`, `transactional-surface`.
- **Grid and shape:** 8-pt spacing, card padding 20–24, section spacing 32–48, radius 14–20 by hierarchy, hairline borders, shadows only on true modal layers (BB §7.8).
- **Motion:** timings per BB §7.14 (feedback 150–220 ms, standard 250–400 ms, major state 400–600 ms). Cards settle; the authorization sheet rises firmly; completions close into compact receipts. No loading animations advertising invisible work.
- **Haptics:** per BB §7.15 — light selection, firm authorization confirm, subtle success, distinct warning.
- **Demo build:** React or SwiftUI click-through acceptable; deterministic scripted state machine per §5; all merchant/Amex responses stubbed per §2.3. Persist demo state across screens so Activity and Wallet always reflect scenario history.

---

# 14. Deliverables and acceptance criteria

## 14.1 Deliverables

1. High-fidelity mockups for S-01 through S-19, covering every required component state in §8
2. Interactive demo playing scenarios A–F end to end
3. Component library file (Figma) with tokens, and the notification/Live Activity set
4. A 90-second screen recording of scenario A and scenario F back to back (the atrophy contrast)

## 14.2 Acceptance criteria

1. Covers all 11 prototype surfaces listed in BB §13.6.
2. An untrained tester answers the six comprehension questions (§1) correctly after playing scenarios A and B, without any explanation from the team.
3. Every screen passes the brand decision filter (BB §12.2) and averages ≥4 on the brand scorecard (BB §12.3).
4. The authorization sheet is structurally identical across all six scenarios (T3 verified by overlay comparison).
5. No screen contains: chat-transcript UI as the primary surface, progress narration, celebration theater, sparkles/AI iconography, raw password entry for any merchant, or any co-brand or protection copy outside the approved patterns (BB §10.4, §10.9).
6. Accessibility checks in §12 pass.

## 14.3 Suggested sequence

1. Tokens + type + C-05 authorization sheet (the ceremony is the keystone; everything else references it)
2. Lifecycle states + C-06/C-07/C-08 + scenario A vertical slice
3. Activity + record detail + Wallet
4. Remaining scenarios, domain workspaces, notifications, empty/failure states

---

# 15. Open questions

1. Final name and wordmark — blocks app icon, S-01 masthead, and C-05 title lockup (process per BB §13.4).
2. Protection copy and Amex endorsement language — all instances remain **[pending partner/legal]** (BB §10.4).
3. Voice entry depth — demo mocks the microphone state only; full voice UX is a follow-on PRD.
4. Household approvals — displayed in Wallet but non-interactive in demo; interaction model TBD.
5. Whether the proactive hotel-rebook beat (scenario B, step 6) ships in the launch demo or is held for the investor cut.
6. Android and dark mode intentionally deferred; confirm no partner requirement forces either earlier.
