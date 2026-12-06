# Phase 13 — Editorial / Poster Redesign (whole site)

> Handoff plan for another agent. Do not commit unless the user asks. Do not add features beyond the redesign.

## Context
The current UI is a dark, glassmorphic card layout (rounded-3xl, `bg-surface/75 backdrop-blur-xl`, indigo accent, gradient headline)
floating over the fixed 3D desk scene. The user wants the **whole site** redesigned in an **editorial / poster** direction:
typography-led, magazine-style layout, strong single accent, the 3D scene as a bold backdrop instead of something hidden behind cards.
Scope: the 2D UI layer. The 3D scene, terminal skin and camera system stay, apart from the retuning in step 6.

## Read first
`src/index.css`, `src/main.jsx`, `src/App.jsx`, `src/components/layout/{Header,Footer,Container}.jsx`,
`src/sections/{Hero,About,Projects,Contact}.jsx`, `src/components/ui/{ProjectCard,Loader,WorkspaceHUD}.jsx`,
`src/components/canvas/{Scene,ThreeCanvas,CameraRig}.jsx`, `src/data/{cameraStops,sections,profile,projects}.js`,
`scripts/run-axe-audit.mjs`, `scripts/test-keyboard-nav.mjs`, `index.html`.

## Design direction
- **Type**: oversized display headlines (clamp ~4rem to 12rem, tight leading, uppercase or mixed), small mono labels
  for metadata ("01 / ABOUT", roles), readable body. Display = a heavy grotesque or serif display face,
  body = Inter (already installed), mono = a mono face. Needs 1–2 new `@fontsource-variable/*` packages (self-hosted, same
  approach as today); pick final faces at implementation time and swap the imports in `src/main.jsx` and the `--font-*` tokens.
- **Color**: keep the dark page (`--color-bg #0b0f19`) because the 3D scene is dark. Replace indigo with a **warm signal accent**
  (vermilion/orange, matches the lamp light `#ffb366`). Verify AA contrast of text and accent on bg, and on top of the canvas/poster.
- **Layout**: no glass cards. Flat sections with hairline rules, a 12-column grid, numbered section markers, huge type bleeding
  across the 3D scene, solid or near-solid (not blurred) text panels only where legibility needs it.
- **Projects**: a numbered index list (big title row, role, stack, arrow link) with the cover image revealed
  on hover/focus, replacing the 2-column card grid. Mobile: stacked rows with the image shown inline.
- **Hero**: full-viewport poster composition: name set huge, title and one-line tagline in mono, CTAs as underlined text links.
- **Motion**: restrained; reuse GSAP already installed for headline reveals, all gated by `useReducedMotion`.

## Constraints from the codebase (must hold)
- `main#main-content` keeps its id and `pointer-events-none`; interactive children opt in with `pointer-events-auto`.
  Never use full-bleed opaque sections: the canvas must stay visible and the lamp hit-proxy clickable.
- Camera is driven by total scroll progress of `#main-content` (stops at 0/33/67/100%, `src/components/canvas/CameraRig.jsx`);
  reduced-motion mode relies on elements with ids `hero`, `about`, `projects`, `contact`. Keep these ids and four sections.
- Projects as a tall list shifts the mid stops. Check the camera still lands sensibly at About and Projects.
- Lamp sits at world `[-1.2, 0.9, 0.4]` (left). Keep large type from covering it in hero/about views, or retune `src/data/cameraStops.js`.
- Header: keep the skip link as the first focusable element ("Skip to content"), `button[aria-controls="mobile-navigation"]` with
  `aria-expanded` toggling and Escape-to-close, drawer id `#mobile-navigation`. The drawer offset `top-[57px] sm:top-[65px]` is hard-coded
  to header height; update it if the header height changes.
- Keep landmarks, one `h1`, heading order (h1, h2, h3), unique nav labels, the CC-BY model credit in the Footer, and the HUD `aside`
  with its aria-label.
- Hard-coded colors that will not follow the token change (update manually): `emerald-*`/`amber-*`/`rose-*` classes in
  `Hero.jsx`, `About.jsx`, `WorkspaceHUD.jsx`; `rgba(129,140,248,.12)` in `ProjectCard.jsx`; `bg-[#0b0f19]/30` in `Scene.jsx`;
  `slate-800`/`--font-display` in `Loader.jsx`. The CRT themes (`screenThemes.js`), terminal and matrix keep their own colors.
- If the bg color changes: also update hemisphere light in `ThreeCanvas.jsx`, the poster overlay, and `<meta name="theme-color">` in `index.html`.

## Implementation steps
1. **Tokens and fonts** — `src/index.css` (`@theme`: new accent, add `--font-mono`, drop the inert `--text-*`/`--spacing-*` overrides),
   `package.json` + `src/main.jsx` font imports. Add shared utility classes in `index.css` only if reused 3+ times (e.g. mono label, hairline rule).
2. **Layout shell** — `Header.jsx` (slim editorial bar, same a11y behavior), `Footer.jsx` (big wordmark + links, keep credit), `Container.jsx`.
3. **Sections** — rewrite `Hero.jsx`, `About.jsx`, `Projects.jsx`, `Contact.jsx` using the same data. Remove the glass recipe.
   About's hard-coded four-tile strip becomes a mono definition list.
4. **Project list** — replace `ProjectCard.jsx` with a row component (or rewrite in place); hover/focus image reveal;
   links shown only if non-empty (existing behavior).
5. **Chrome** — restyle `Loader.jsx` (typographic counter instead of spinner; keep `role=status`, progressbar label,
   "Skip 3D Intro", 400 ms min) and `WorkspaceHUD.jsx` (flat mono pills, accent token, drop emoji-colored glow).
6. **3D retune** — adjust `src/data/cameraStops.js` for the new text placement; align poster overlay and hemisphere light with the final bg;
   regenerate `src/assets/poster-desk.webp` (`scripts/capture-poster.mjs`) and `public/og.png` (`scripts/capture-og.mjs`) so previews match.
7. **Cleanup** — remove dead classes and unused imports; update README notes and `docs/concept.md` palette/typography tables.

## Verification
- `npm run lint` and `npm run build` clean.
- `npm run preview`, then `node scripts/run-axe-audit.mjs` (desktop, mobile, drawer open, `?tier=low`): 0 violations.
  The script only prints counts, so read the output; check contrast over the canvas and poster by eye too.
- `node scripts/test-keyboard-nav.mjs`: skip link first, drawer toggles and closes on Escape.
- Run the other scripts in `scripts/` (`test-terminal.mjs`, `test-raycasting.mjs`, `verify-live.mjs`); they may depend on selectors that change.
- Visual check at 320, 390, 768, 1280 and 1920 px, across `?tier=low|mid|high`, reduced motion on and off:
  lamp still clickable, camera stops sensible at each section, no horizontal scroll, no layout shift (CLS < 0.05).
- Lighthouse mobile and desktop vs `docs/lighthouse-phase5.md` budgets (A11y/SEO/BP >= 95, CLS < 0.05); new fonts must not regress LCP.

## Open risks
- New font packages add bytes; use variable subsets (latin + latin-ext + vietnamese for the name).
- Huge headline type can overflow on narrow phones; test "Truong Tam Thong" at 320 px.
- Not inspected when planning: `Desk.jsx`, `screenTexture.js`, `LenisContext`, and the other `scripts/*.mjs`.
