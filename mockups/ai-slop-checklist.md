# AI-slop checklist

Distilled from `https://impeccable.style/designing/` and its anti-pattern catalog
(`https://impeccable.style/slop/`), fetched at plan-execution time. This file replaces the
plan's Appendix A baseline wholesale and is the anti-slop contract for reviewers (rubric R8).

**How to apply.** This project has a documented design system: Brand_and_Positioning_Book §7
(palette, type roles, shape, spacing). Rules below that flag *defaults* ("cream palette",
"overused font", "single font") exist to catch systems with no documented palette/type system.
Where BB §7 documents a choice, BB §7 governs and deviation from it is the blocker — e.g.
Porcelain `#F7F5F0` backgrounds and Instrument Sans/Serif are mandated here, not defaults.
Every rule still applies to everything BB §7 leaves open. A finding needs the rule + the file.

**Design mode.** These are app screens, not landing pages: "Operate" mode per Impeccable —
the visitor completes a task; scanability and native expectations outrank expression; brand
lives in precise details. Marketing-page tells (hero metrics, feature grids, aphorisms) are
slop *doubly* here.

## Visual details

- [ ] No decorative grid-line backgrounds (unless supporting a canvas/map/measurement task).
- [ ] No thick colored accent borders on rounded cards or side-tab stripes on cards — the most recognizable AI-UI tell.
- [ ] No glassmorphism: blur, glass cards, or glow borders as decoration (BB §7 also bans it).
- [ ] No hairline border paired with a wide diffuse shadow on the same card — commit to edge OR elevation (BB allows shadow only on modal layers anyway).
- [ ] No repeating-gradient stripes as surface decoration; no gradients on surfaces or text anywhere (BB hard rule).
- [ ] No blob over-rounding: cards top out at the BB 14–20 pt range; full-pill only for tags/buttons.
- [ ] No hand-coded SVG mascots, scene illustrations, or shape-assembled hero art. If real imagery is unavailable, use the BB §8.9 tonal block + art-direction caption. Ship no illustration rather than a sketchy fallback.

## Typography

- [ ] No tracked-uppercase kicker/eyebrow label above a heading, and no pill-chip eyebrow (short uppercase labels allowed only where BB/PRD define them, e.g. nothing member-facing here does).
- [ ] No flat hierarchy: adjacent type steps at least ~1.25× apart; fewer sizes, more contrast.
- [ ] No icon tile (rounded-square container) stacked above a heading — the universal AI feature-card shape. Icons sit inline or in flow.
- [ ] No oversized italic-serif hero headline as a display gimmick; serif only where BB §7.7/§7.11 permit editorial serif in this variation, set appropriately.
- [ ] No full-sentence display-size headlines that dominate the viewport.
- [ ] No destructively crushed letter spacing; no all-caps body text.
- [ ] Functional text ≥ 11 pt equivalent; nothing below it.
- [ ] Exactly the documented type system: Instrument Sans (primary) / Instrument Serif (editorial only, per variation) / SF Pro (native controls); tabular figures for all money/dates/times; sentence case.
- [ ] No more than one font family doing everything without hierarchy — but also no decorative third face.

## Color & contrast

- [ ] Only BB §7.5 hex values via tokens — the personalized-detector rule: any literal color outside the documented palette is a finding.
- [ ] No purple/violet, cyan-on-dark, radial glows, spotlight hazes, gradient text, ambient halos.
- [ ] No gray (Stone/Graphite) text washed out on colored backgrounds — use proper pairs; contrast per PRD §12.
- [ ] No pure `#000000`; Ink `#171714` is the black. No gold. No default framework blues (Amex blue only inside approved partner presentation, BB §10.5).

## Layout & space

- [ ] No tiny numbered section labels ("01 / Discover") imitating editorial structure.
- [ ] No identical card grids with icon + heading + text repeated — the default AI layout; BB §7.8 forbids dashboard density for its own sake.
- [ ] No monotonous spacing: 8-pt grid with real rhythm (tight groups, generous section breaks 32–48) — not the same gap everywhere.
- [ ] No nested cards (card inside card). Flatten with spacing, type, dividers.
- [ ] No hero-metric layout (big number, small label, three stats, gradient accent).
- [ ] Text measure ≤ ~80 characters; no text occluded, clipped, or overflowing its container.
- [ ] Headings have more space above than below; no cramped padding (< 8 pt) inside bordered or colored containers.

## Motion (motion intent in NOTES.md; nothing animated in the static files)

- [ ] No pulsing status dots, blinking-caret fakes, auto-scrolling marquees.
- [ ] No bounce/elastic easing on interface elements; ease-out (quart/quint/expo) per BB §7.14.
- [ ] No image hover scale/rotate gimmicks.
- [ ] No progress bars, spinners-as-theater, or streaming "thinking" narration anywhere (PRD T6).

## Copy

- [ ] No repeated identical label inside one container.
- [ ] No more than a couple of em-dashes in body copy — an AI cadence tell.
- [ ] No SaaS buzzwords (streamline, empower, supercharge, world-class, enterprise-grade, seamless, effortless…). BB §6 voice: plain verbs, specific nouns.
- [ ] No aphorism-pattern sections ("Not a feature. A platform.") and no marketing adjectives inside product UI ("Amazing!", "Great choice!").
- [ ] No "theater" framing tic; no lorem ipsum or filler data — deterministic PRD §9.1 seed only.
- [ ] Quoted PRD/BB copy is verbatim; everything else in BB §6 voice; sentence case; numerals for money/dates/times.

## Imagery

- [ ] Photography only on Home and onboarding (BB §7.11); never on transactional surfaces.
- [ ] No broken/placeholder `<img>` src. Warm tonal block + BB §8.9 art-direction caption where real imagery is unavailable.

## General quality

- [ ] Every screen renders fully at rest at 393 × 852 pt — no invisible-at-rest content, no overflow scrollbars, no clipped elements.
- [ ] No uncaught script errors (files are static HTML/CSS; no JS frameworks at all).
- [ ] Left-aligned body text (no justification), consistent gutters, visible hierarchy.
