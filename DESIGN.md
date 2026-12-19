# Design notes

The look is the original one (charcoal `#262626` and light grey `#e6e6e6` sections, white cards, Nunito,
centered hero on the mountain photo, zig-zag timeline, logo tiles). This document describes the patterns that
keep it consistent. Everything lives in `src/theme/`.

## Typography (`components/typography`)

Nunito Variable, self-hosted via `@fontsource-variable/nunito`. One component defines every style, with a fluid
`clamp()` scale and semantic tags:

| Variant | Tag | Weight | Use |
|---|---|---|---|
| `h1` | h1 | 400 | name in the hero |
| `h2` | h2 | 300, tracking .12em | section titles |
| `h3` | h3 | 300 | sub titles, skill group names |
| `h4` | h4 | 400 | timeline job titles |
| `lead` / `body` | p | 300 / 400 | prose, capped at `42rem` |
| `caption` | span | 400 | timeline lines, small print |

## Spacing: the one rule

**An element never sets its own outer margin; its parent sets the gap.** All values come from the 4px scale
`theme.space[1..9]` (4, 8, 12, 16, 24, 32, 48, 64, 96 px). Do not hard-code pixel spacing.

- `Section`: full-height band; vertical padding `theme.layout.sectionSpace` (`clamp(4rem, 9vw, 7rem)`),
  horizontal padding `theme.layout.gutter` (`clamp(1.25rem, 5vw, 3.125rem)`).
- `Container`: centered, max width `62.5rem` (`$size="narrow"` = `44rem`).
- `Stack`: vertical flow with `gap` (`$gap` = scale step, `$align="center"` centers children and text).
- `Cluster`: wrapping row with the same gap rule.

## Symmetry

Everything is centered on one vertical axis.

- Timeline: two equal columns with a gutter centered on the line, so the card and the date are always the same
  distance from it; identical padding above the first and below the last event (dot height + one gap).
- Skills: all tiles are the same size, sized for the widest group, with equal gaps; rows are centered and the
  column count avoids lone tiles.
- Contact form, button and footer are centered on the same axis as the rest.

## Breakpoints

Mobile-first: `theme.media.sm|md|lg` = 40 / 48 / 64 em. The two-column timeline starts at 40em.

## Content

Experience text lives in `src/content/experience.js` (newest first, `start`/`end` as `YYYY-MM`), and the profile
text in `src/content/profile.js`. Skill logos are in `routes/main/containers/skills-section/const.js`.
