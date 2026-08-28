# v3-poster — The Poster

**Approach:** hero-first editorial composition. Every screen is a small exhibition: one
dominant typographic or tonal moment (the *field*), a catalog of quiet entries beneath it
(the *catalog*), and a wayfinding edge (the *margin*). Bold scale contrast, Oxblood as a
structural accent, daring crops, static editorial spreads. Vibe: Jacquemus × museum signage.

**Wordmark:** *Varenne* is the interim placeholder wordmark (BRIEF §1, BB §2.4). It is
scaffolding; no brand narrative is built around it. It renders as `Varenne` in Instrument
Sans semibold with an Oxblood full stop — the period is the house's only "logo" move.
(Onboarding 1 sets the same lockup in white over the Oxblood campaign field, so the
period reads there as white.)

---

## What is structurally different from a generic PRD rendering

A generic rendering of this PRD would produce: rounded 16-pt cards on Porcelain, a bottom
tab bar, section cards for everything, serif nowhere, one safe 17-pt title per screen, and
an authorization sheet that looks like a settings panel. The Poster rejects all of it:

1. **Every screen is a poster.** A single dominant moment carries the screen — the huge
   serif weekday on Home ("Tuesday"), the member's own request set as a 37-pt serif
   quotation on S-05, "$120" at 62-pt tabular as the hero of the authorization sheet,
   "Handled." at 88-pt serif in Moss on completion, "Nothing was purchased." in Graphite on
   expiry. Content beneath is a *catalog*: hairline-ruled entries, museum wall-text
   section labels above a 30×3 Oxblood marker bar. Scale contrast is extreme and
   deliberate (76-pt hero vs 13-pt catalog labels ≈ 5.8×; adjacent steps never under ~1.3×).
2. **Radius 0 everywhere.** Museum signage is right-angled. Plates, buttons, banners,
   option cards, Live Activities: all sharp rectangles with 1-pt borders. The only
   radii in the collection are functional pills (filter chips, status chips, the grabber,
   the Dynamic Island). No other collection in this round will read like this.
3. **Navigation is a top gallery masthead, not a tab bar.** `Varenne.` at left; HOME ·
   ACTIVITY · WALLET as tracked uppercase text links at right (BB §6.7 permits all-caps
   for compact navigational labels), active link marked by a 2-pt Oxblood underline.
   This frees the entire bottom of Home for the concierge dock and satisfies PRD §6.1
   (three tabs, one persistent entry) with a completely different presentation. Activity
   and Wallet carry the compact concierge entry button (mic, sharp square) in the masthead.
4. **The concierge dock is a structural Oxblood slab.** BB §7.6 allows Oxblood as a rare
   editorial accent; here it is structural — the one full-bleed UI element that says
   "this is where you ask," present on Home and in miniature on every domain workspace.
   White-on-Oxblood contrast is 8.7:1. Deep Grove remains the only primary-action color.
5. **Serif weighting: statements, never data.** Instrument Serif carries exactly five
   roles: screen-title heroes; the member's verbatim request (BB §7.7 lists quotations as
   serif territory); the acknowledgment and handoff statements; the outcome word; the
   greeting/date. It never touches a dense transactional surface: the authorization
   sheet, ledger rows, option-card attributes, chips, timelines, and banners are 100%
   Instrument Sans with tabular figures.
6. **The authorization sheet is a document, not a dialog.** White full-bleed sheet, sharp
   top rule, hairline-separated nine blocks, and the exposure numeral set as the largest
   element — the "signature moment" the member learns once (T3). Blocks 5/6 are separated
   by hairlines + paired line icons (check / question), not color. One structural markup
   pattern (`authsheet`) is reused byte-identically in s08, x3, x5, x6, s15 (grant), and
   the components catalog (six states + four domain variants + standing routine + grant),
   with slot semantics documented in tokens.css.
7. **Photography is a tonal plate, not a picture.** Placeholder treatment: a single flat
   BB-color field (Oxblood for onboarding 1, Parchment cropped past the right edge on
   Home-empty, Deep Grove as the lock-screen field for Live Activities) with a hairline
   mat inset and an 11.5-pt art-direction caption per BB §8.9. Crops bleed past the canvas
   edge (daring crop) while all text stays fully inside the frame.
8. **Density is poster-low, catalog-tight.** Big air above the fold, tight hairline rows
   below it — a real rhythm (34–88-pt hero moments vs 36–52-pt row pitch, 8–24-pt section
   breaks) rather than uniform card gaps. No icon tiles, no numbered kickers, no nested
   cards, no side accent stripes, no gradients, no shadows outside true modal layers.
9. **Every screen fits its 393 × 852 canvas at rest.** A global typographic margin reset
   (`p,h1,h2,h3,ul{margin:0}` in tokens.css) makes the ruled-row pitch measure what it
   was always drawn as; all inter-line spacing is carried by the utility classes. Every
   screen was re-measured against 852 pt in a real browser (Chrome for Testing 151,
   `Instrument Sans` loaded); no `.phone` frame overflows, and no required content is
   clipped (see “Canvas-fit notes” below).

## Canvas-fit notes (round 2 → round 3)

Every `.phone` frame was re-measured at rest (Chrome for Testing 151 headless, `Instrument
Sans` loaded, overflow = scrollHeight − clientHeight of `.phone`): all 37 files — 35 phone
artifacts (multi-frame artifacts measured per frame) + components catalog + index — report
0 overflow with no clipped content. Round 3 closed the last two gaps without touching content:

- **S-02 confirmation panel (round 3):** the second frame (identity prefilled · card added ·
  address suggested · three-line BB §10.7 connection card · Continue) was the one frame still
  over 852 (+114). Tightened inside the poster language: hero 58→44, hero top padding 28→16,
  chip→title 18→8, section rhythm 16, detail rows 12→8 vertical, trust plate 12/16 at 1.5
  leading, button rail 0 24/24. Verbatim BB §10.7 lines untouched.
- **4-pt grid completed (round 3):** every structural padding/margin/gap/inset across the
collection now snaps to 4-pt increments — tokens (`.row`/`.ledger-row` gaps 14/13→12,
`.pill` 14→12, `.search` 14→16, `.as-confirmed`/`.exc-opt.primary` 14→16, `.la-next` 9→8,
photo-caption inset 26→24) and the inline stragglers (onboarding gutters 26→24, s01d plate
26→24, s01e/s02/s06 18→16, s03/s09 plates 12/16, s03 5→4, s19b–d 18→16, s19d plate 12/16,
x-series 18/26→16/24, components 9/14/18→8/16/16).

- **Workspace + onboarding compression (fit in one frame):** s01c, s04, s11, s16, s17a,
  s17b, s17d, s18 — display type reduced (workspace/sans heroes 38–50, mini70 cap 44→36,
  s16 cap editor 34→28), section rhythm 12→8 on workspaces, plate vertical padding 8–12,
  row pitch 36–52 pt, dock entry 44-pt field/mic with 20-pt home padding. All F2/F3
  verbatim copy and PRD-required sections retained verbatim.
- **Panel splits (two frames per artifact, the S-18 pattern):** S-13 Record (§7.9 items
  1–3 / 4–6) and S-14 Wallet (§7.10 sections 1–3 / 4–6). The nine-block mandate miniature
  keeps its `mini` markup byte-comparable; frame labels carry the continuation
  (“1 of 2 / 2 of 2”).
- Every frame ends flush: docks (s04, s17a–d) and safebars sit fully inside 852.

## Freed dimensions — decisions

| Dimension | Decision |
|---|---|
| Layout architecture | Field / catalog / margin masthead on every screen; single-column, no dashboards |
| Information density | Very low above the fold, catalog-tight in lists; Home sections compress to hairline rows |
| Card usage | White "plates" with hairline borders for grouped evidence only; everything else is ruled rows on Porcelain |
| Radius | 0 for all structure; 999-px pills only for chips/tags; grabber and Dynamic Island rounded |
| Spacing scale | 8-pt floor; 24-pt gutters; 12–16-pt section breaks (8-pt on dense workspaces); hero top padding 4–34 (4–12 on dense workspaces) |
| Type scale | Serif hero 34–88; sans hero 38–58; exposure numeral 62 tabular on full sheets (30–44 in miniatures); row title 14–17; secondary 12–13; caption 11.5; nav 11 uppercase tracked |
| Serif weighting | Statements + quotations + outcome words only; never on transactional data |
| Color dominance | Porcelain ground ~85%; White reserved for transactional surfaces and plates; Oxblood structural (marker bars, dock, links, wordmark period); Deep Grove only for primary actions; lifecycle colors exactly per PRD §5 |
| Navigation presentation | Top text masthead with Oxblood underline; concierge dock on Home; mic entry in Activity/Wallet masthead |
| Sheet vs page vs inline | C-05/C-07/C-17 and Face ID as true modal sheets over a dimmed ground (the collection's only shadows); flows that are records or workspaces are pages; preferences and assumptions are inline |
| Photography placeholder | Tonal plate + mat + BB §8.9 caption; cropped past canvas edges; never on transactional surfaces |
| Motion / haptics intent | (Static files; intent only.) Sheet rises firm 400 ms ease-out-quart; completion closes into the compact receipt 500 ms; cards settle, never bounce; light selection haptic on option taps, firm confirmation on Delegate, subtle success on completion, distinct warning on exception; Reduce Motion swaps sheet rises for 200-ms fades at identical timings. No spinners, no pulsing dots, no streaming narration anywhere. |

## Fixed-core compliance notes

- **C-05 structural identity:** one markup pattern, nine blocks in PRD order, reused
  across groceries / travel / subscriptions / bills (no-spend and payment) / standing
  routine / grant (scope slot) / cap-breach / Face-ID / price-moved. Overlay-comparable.
- **One primary action per screen:** verified per artifact; Home and workspaces carry no
  primary button at all (the dock is an entry, not an action).
- **Status = label + color:** every chip pairs text with a dot; Stone (expired) uses a
  Graphite label with a Stone dot so contrast never depends on the pale accent. Money in
  progress reads "Up to $cap," so "has money been spent?" is answerable from any row.
- **Copy-verbatim map (BRIEF §6):** all six scenario scripts render their quoted beats
  somewhere in the collection — groceries end-to-end (S-05…S-11), the scenario-B request
  and "Booked." travel completion (components C-08), the Paramount+ proactive message
  (components C-16) and "Cancelled." subscription completion (S-17c), and the §11.7
  concierge response / "Resolved." bill completion inside S-17d's resolved-variance plate.
- **Internal IDs stay off the canvas.** Component IDs, §-refs, Ritual/T labels, and
  designer annotations (haptic/motion notes, "no confetti ever") live in frame labels
  and NOTES, never in member-facing copy.
- **Accessibility:** all C-05/C-07 actions ≥ 44 pt (52–58 pt in practice); body text
  ≥ 11 pt; no `overflow:hidden` on text containers; text wraps rather than clamps (the
  cap numeral and all nine sheet blocks wrap and the sheet scrolls beyond standard
  Dynamic Type sizes — scrolling is acceptable only there, per PRD §12); aria-labels on
  consequential actions written around authority.
- **No chat transcript, no progress bars, no narration, no celebration, no sparkles.**

## PRD/BB conflict flags

1. **Amex blue vs palette lock.** BRIEF §3 allows only BB §7.5 hexes as source colors,
   while BB §10.5 contemplates approved Amex partner presentation (blue box logo).
   Resolution: card art and the partner sheet render in Deep Grove/Porcelain neutrals
   with a typeset "American Express" lockup; no Amex blue appears. Flagged for partner
   review — final co-brand guidelines may require the approved blue inside S-02/C-12.
2. **Serif scope.** PRD §7.1 permits serif on onboarding screen 1 only; BRIEF §3 frees
   serif weighting app-wide (except dense transactional surfaces). Resolution: onboarding
   2–5 stay sans (PRD wins locally); elsewhere serif follows the BRIEF per the weighting
   above. Flagged, not silently resolved.
3. **Seed vs scenario B.** BRIEF §5 says "United connects during scenario B," but the
   scripted flow declines the grant ("Not now"). Resolution: Wallet lists only American
   Express + Whole Foods as active connections; the United ceremony appears in s15 with
   proposed/confirmed states and the declined state in components.html.
4. **Weekly brief.** PRD §10 says a Home entry point is reserved; §7.2 fixes the Home
   order 1–5. Resolution: the brief entry renders as the last Coming-up row ("Weekly
   brief · Sundays · reserved"), after deliveries/trips, without disturbing the order.
5. **Record/Wallet depth vs 852-pt canvas — resolved by panel split (round 2).** S-13
   renders all six §7.9 items and S-14 all six §7.10 sections; at readable sizes (≥11 pt,
   nine-block mandate miniature intact) that volume cannot compress into one 852-pt
   frame. Resolution: each renders as two panels in its artifact — S-13 · 1 of 2 (§7.9
   items 1–3: verbatim request, interpretation, mandate miniature) / 2 of 2 (items 4–6:
   timeline, outcome and proof, recourse); S-14 · 1 of 2 (§7.10 sections 1–3) /
   2 of 2 (sections 4–6: limits, household, privacy & memory) — the same two-panels-per-
   artifact pattern S-18 already uses. Nothing is clipped and nothing is below the fold
   of its panel.

## Timeline coherence (deterministic seed)

"Now" is Tuesday, September 15, 2026. Zurich booked Sep 12 9:41 PM (PRD §7.9 provenance);
groceries handling for Wednesday Sep 16 delivery 5:00–6:00 PM; Paramount+ cancelled Sep 11
with access through Sep 18; electricity resolved/paid Sep 3 ($96 adjustment removed,
$182 revised). Scenario F artifacts (s17a routine) are marked as the October 6 state.
