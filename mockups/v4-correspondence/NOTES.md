# The Correspondence — v4 collection notes

**Interim wordmark:** Varenne — placeholder per BRIEF §1, scaffolding only. No brand
narrative is built around it; every use is typographic, not narrative.

**One-line approach:** every update is a dated note from the concierge — letterhead,
dateline, postmark, generous reading measure, one decision per page. Explicitly not chat:
no bubbles, no transcript, no threading UI anywhere in the collection. The app reads as a
desk (Parchment) on which stationery (Porcelain sheets and White paper) is passed back
and forth between one member and one concierge.

## What is structurally different from a generic rendering of the PRD

A generic rendering of this PRD is a card-based tab app: white background, rounded cards,
a bottom sheet for authorization, status chips, a hamburger of settings. This collection
replaces that architecture wholesale, while keeping every PRD-required element, ordering,
and state:

1. **The letterhead chrome.** Every screen opens with a stationery letterhead: serif
   “Varenne” mark, a “For Alex Morgan” / dateline line (tabular figures), and a double
   rule (thick Ink over thin Stone — the classic letterhead rule). Screens are pages of
   correspondence, not app views. Navigation is a bottom **file rail** (Home · Activity ·
   Wallet) styled as index tabs on the desk.
2. **The postmark stamp.** Every concierge note carries a circular line postmark (inline
   SVG, ring text, date) in the note’s corner: graphite for routine notes, Amber for
   exceptions, Moss for completion seals, Stone for expired. Oxblood, the rare editorial
   accent, appears exactly once in the whole collection — the red postmark on the
   acknowledgment note (S-05), where responsibility transfers. Status is thus stamped,
   labeled, and colored — never color alone.
3. **Notes, not cards.** The container unit is the “note”: a Porcelain sheet with a
   dateline row (“The concierge · 9:39 AM”), a serif salutation where the moment is
   personal, and a 34–36ch reading measure for body text. Telegraphic density: a note
   carries one thought. Home is five small notes, not a dashboard.
4. **The authorization letter (C-05).** Presented as a letter of instruction risen for
   counter-signature: White paper, a small circular “V” seal, the nine blocks in fixed
   order, “Delegate” as the countersign action confirmed with Face ID. Modal contexts get
   the only shadow in the collection; inline contexts (X-3, the S-13 miniature) reuse the
   identical anatomy flat on the desk. The identical nine-block anatomy appears at every
   reuse: groceries (S-08, X-3, X-6, X-5, the S-01c preview), travel (S-17b, BB §11.5
   “Ready to book”), subscriptions (S-17c, BB §11.6 “Cancel Paramount+” with Keep it /
   Cancel subscription), bills (S-17d, the chained “pay $182” letter), and the connection
   grant (S-15, C-17).
5. **The member’s words are set as quotation.** The raw request is always serif italic
   behind a thin left rule — the anchor of the record (S-05, S-13). The concierge’s
   interpretation is always sans beneath it. Voice is literally typographic.
6. **Ledger rows are the exception to serif.** Activity, wallets, due lists, and the
   timeline are dense transactional surfaces: sans only, tabular figures, hairline rules
   — the “day-book” of the correspondence.
7. **The proactive suggestion is a postcard** — photograph plate on the left, one
   italic question on the right. Photography exists only here and on onboarding screen 1,
   per BB §7.11.

## Freed dimensions — decisions

- **Layout architecture:** single-column letter pages, 24pt gutters, letterhead header,
  file-rail footer; flows are inline documents on the desk except the authorization
  letter, which rises modally (with dimmed note behind).
- **Information density:** telegraphic — the lowest of the five collections. One note,
  one idea, one decision. Long content (record detail, wallet) becomes a sequence of
  short sheets rather than one tall card stack.
- **Card usage:** sheets with hairline Stone borders only; no shadows anywhere except
  the true modal (C-05 risen, the Amex partner sheet).
- **Radius:** 3pt sheets, 2pt insets, 4pt buttons — nearly square stationery. Pills are
  reserved for status chips and filters, per the slop checklist.
- **Spacing scale:** 8pt floor, but weighted long: 8/16 inside a note, 20–24 between
  sheets, 40–48 between desk sections. Letters breathe more than screens.
- **Type scale:** 12 / 13 / 15–16 / 20–27 serif / 34–46 serif display; adjacent steps
  ≥1.25× apart. Bold is reserved for decisions and totals (BB §7.7). Tabular figures
  everywhere (`font-variant-numeric` on body), sentence case throughout.
- **Serif weighting:** heavy — salutations, outcome words (“Handled.”), the member’s
  quoted words, the Home greeting, postcard copy, onboarding masthead. Never on dense
  transactional data (ledger, wallet lists, auth block content — those are sans; only
  the seal mark “V” and titles stay formal sans semibold).
- **Color dominance:** the desk is Parchment; sheets Porcelain; the only White paper is
  transactional (authorization, exceptions, attention). Ink and Graphite carry almost
  everything. Deep Grove appears only as the primary action. Amber/Brick/Moss only with
  their labels. Oxblood is used exactly once, as the S-05 postmark ink.
- **Navigation:** bottom file rail with envelope / tray / card line icons; the concierge
  entry is the pen line — a nib icon, a writing field with the PRD’s rotating
  placeholders, and a 44pt mic. Activity and Wallet carry the compact nib button.
- **Sheet vs page vs inline:** authorization rises (S-08, X-5, X-6); exception arrives as
  an Amber-edged telegram note in flow (S-10) and chains to a fresh authorization
  rendered flat on the desk (X-3); connection grants show the full three-beat ceremony as
  filed documents (S-15); everything else is inline correspondence.
- **Photography placeholder:** the “mounted photograph” — a flat tonal block
  (Deep Grove over Porcelain), an inner keyline, four album corner marks, and a serif
  italic caption naming the art direction (BB §8.9). No illustration, no fake imagery.
- **Motion/haptic intent (static files; documented only):** paper settles — sheets fade
  and rise 4pt over 320ms ease-out-quart; the authorization letter rises firmly
  400–500ms with the desk dimming; completions close into a compact receipt (520ms);
  exceptions stamp in with a distinct warning haptic; Delegate confirms with a firm
  haptic; selections give light haptic feedback. Reduce Motion swaps all transitions for
  same-duration fades. No loops, no progress animation, no narration — state changes only.

## Accessibility notes

- Status is always label + color; the ten lifecycle chips all carry their PRD §5 words.
- All C-05/C-07 actions and option rows meet/exceed 44pt heights.
- Contrast pairs: Ink on Porcelain/Parchment/White; Graphite (≥7:1 on Porcelain);
  Amber/Brick/Moss text always darkened toward Ink via color-mix before use as text.
- No `overflow:hidden` on required content; text containers wrap; Dynamic Type scaling
  is intended to grow the sheet with content (blocks reflow, never clip). VoiceOver
  labels are outcome-and-authority phrased on Delegate and exception choices.

## Deterministic seed and internal state

All screens use PRD §9.1: Alex Morgan, New York, household of 2, Amex Platinum ending
1005. The populated screens (S-03, S-12, S-14, S-17a) depict the steady state *after*
scenario F: the weekly routine exists, Groceries sits at Level 3, other domains at Level 2;
Zurich is booked and monitored; the electricity variance is resolved. S-05–S-11 replay
scenario A’s original first-time beats (September 15 datelines) to show both the
first-time and steady-state grammar required by T4.

One reconciled timeline governs the record surfaces: scenario A’s groceries were asked
and handled Tuesday, September 15 (handled 4:52 PM) and delivered Wednesday,
September 16, 5:48 PM. The steady-state screens (S-03, S-12, S-17a, S-17b) are the
morning of Wednesday, September 16, so they show that delivery still pending
(“delivering today 5:00–6:00 PM”); S-13 files the closed record, delivery included.
Activity’s ledger is strictly reverse-chronological by request date, with earlier
history (Lisbon, the phone bill) behind the “Earlier requests” affordance.

## PRD/BB conflict flags (per BRIEF: flagged, never silently resolved)

1. **Amex brand blue.** BB §10.5 permits Amex blue inside approved partner presentation,
   but the round-2 color contract allows only BB §7.5 hexes as source colors. Resolved
   toward the stricter rule: the S-02 partner sheet is White paper with the American
   Express name in Ink — no Amex blue anywhere. Needs a real co-brand decision later.
2. **“No protein changes” vs the cod substitution.** BB §11.4’s verbatim completion line
   is kept verbatim on S-11; the cod decision is logged transparently in the changes log
   and timeline (S-13). The line is read as “no *unapproved* protein changes,” matching
   the mandate language, but the wording tension is flagged.
3. **Postmark ring text is uppercase.** The slop checklist bans tracked-uppercase eyebrow
   labels above headings. Postmarks are stamps (iconography), not labels; ring text uses
   normal spacing at 6–7px. The card-art “PLATINUM” mark in the C-05 payment inset
   (6.5–7.5px) is judged the same way: aria-hidden iconography duplicating the readable
   instrument name set beside it. Flagged for reviewer judgment.
4. **“[provider]” in scenario D.** Kept as the PRD’s bracketed placeholder in prose where
   PRD §9.4 writes it; screens otherwise say “the provider” / “electricity.”
5. **S-13 mandate miniature.** PRD asks for a read-only miniature of C-05; blocks are
   identical in structure at reduced scale, with “Read-only copy” in the letterhead —
   the small “V” seal remains for structural identity.
6. **C-17 block mapping.** PRD says the grant ceremony “reuses the C-05 anatomy” but a
   connection moves no money. Mapping used, identical everywhere: block 3 (exposure)
   becomes the principal term “Scope: this trip only,” set in the exposure position and
   scale; no payment block is rendered — PRD’s own C-17 anatomy omits payment for a
   grant that moves no money, and the connected account (“MileagePlus”) is named in the
   connection note and letterhead instead; blocks 5–8 and 9 carry
   can / cannot / duration / protection / actions. Flagged for reviewer confirmation.
7. **Serif display headings on onboarding 1b–1e.** PRD §7.1 and §13 permit editorial
   serif for the screen-1 masthead only; S-01b–S-01e set 36–38px serif display headings.
   Plan §3.1.5/§3.2 free serif weighting outside dense data surfaces, so the choice is
   kept — but it is a PRD tension, flagged here rather than silently resolved.
