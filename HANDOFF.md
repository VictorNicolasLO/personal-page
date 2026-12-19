# Handoff: package upgrade (2026-12-19)

Branch: `upgrade-packages` (branched from `development` at 98ebe2a, the March 2025 "New content, update lyft, some styles etc" commit).

## What changed

| Package | Before | After |
|---|---|---|
| react, react-dom | 16.14 | 18 (`createRoot` in `src/index.js`) |
| react-router-dom | 5.3 | 6 (`BrowserRouter`, `Routes` in `src/App.js`, `src/router.js`) |
| styled-components | 4.4 | 6 |
| firebase | 11.4 | 13.5 |
| axios | 1.8.3 | 1.22 |
| react-spinners | 0.6.1 | 0.17 |
| history | 4.10 | removed (no longer needed) |

Commits are split per stage, so any stage can be reverted on its own.

## How it was checked

- `npm install --legacy-peer-deps` then `npm run build` (Node 22): compiles successfully.
- The built site was loaded in headless Chrome. The hero section rendered (photo, name, social links, "Let's talk!" button).
- NOT checked: the skills, experience and contact sections below the hero, the contact form (Firestore writes), and the `/playgroundd` route. Please click through these before merging.

## Why these versions

- React stops at 18 because `react-animate-on-scroll` declares support only below React 19, and `react-flexbox-grid` declares React 16 only (it works on 18 in the build, but is unmaintained).
- `--legacy-peer-deps` is required because of those peer ranges.

## Known issues (not fixed here)

- Route `/playgroundd` in `src/router.js` is probably a typo for `/playground`.
- `src/routes/main/containers/experience-section/const copy.js` looks like a stray backup file.
- Firestore logs a warning about overriding settings in `src/firebase.js` (use `{ merge: true }`).
- The Firebase config, including an API key, is committed in `src/firebase.js`. Firebase web keys are meant to be public, but make sure Firestore security rules restrict who can write.
- `react-scripts` 5 (Create React App) is deprecated.
- Experience content in the older `master` branch stopped at 2019; check that `development` content is current.

## Suggested next steps

1. Click through all sections and test the contact form on a preview deploy.
2. Merge into `development`, then decide what to do with `master` (it is from 2020).
3. Migrate from Create React App to Vite.
4. Update the stock Create React App `README.md` with real project docs.
5. Review the ~20 open `dependabot/*` branches and delete the ones that are now obsolete.

---

## Update: polish (branch `polish`, from `development`)

The original design is kept; this branch only refines it. See `DESIGN.md`.

- Typography: Nunito restored and self-hosted, valid CSS, fluid scale, semantic h1/h2/h3/h4, real line-heights.
- Spacing: one 4px scale and layout primitives (Section, Container, Stack, Cluster); no ad-hoc pixel margins.
- Symmetry: equal-column timeline with a centered line and identical top/bottom framing, equal-size skill tiles
  with centered rows, centered form button and footer, centered section intros.
- Accessibility: real buttons/links, labelled inputs with inline errors, visible focus, aria on icons and tiles.
- Performance: hero photo/portrait as AVIF/WebP/JPEG `<picture>`, Firebase lazy-loaded, dead code and unused
  packages removed (flexbox-grid, react-scroll, react-spinners, axios, ...).
- The `redesign` branch holds an earlier, different visual direction (not used).
- Experience/skills wording is unchanged on purpose.
