# Phase 12 — Discoverability, Persistence, Terminal Depth & Re-verification

> Handoff plan for another agent. Phases 1–11 are done and live on GitHub Pages
> (`https://tamthong1115.github.io/portfolio/`). Do not commit unless the user asks.
> Rules: no new dependencies, no backend, keep the existing patterns (`WorkspaceContext`, `terminalCommands.js`,
> `soundEffects.js`, Tailwind tokens). Honor `prefers-reduced-motion` and the low-tier poster fallback in every feature.

## Why this phase

The 3D interactions (Phase 11) are **hover-discovered**, which does not work on touch devices and is invisible to
keyboard/screen-reader users. Preferences (theme, sound, lamp) reset on every visit. The terminal is fun but shallow.
Phase 12 fixes those three gaps, then re-verifies performance, since Phases 9–11 added a live CRT canvas texture,
raycasting and Web Audio after the last Lighthouse run (Phase 5).

Read first: `src/components/canvas/Desk.jsx`, `src/context/WorkspaceContext*.jsx` (provider + instance),
`src/components/ui/WorkspaceHUD.jsx`, `src/components/terminal/terminalCommands.js`, `src/components/terminal/useTerminal.js`.

---

## Part A — Features

### A1. Touch & keyboard access to 3D objects (highest value)

Problem: `hoveredObject` HUD pill only appears on pointer hover; mobile and keyboard users never learn the desk is clickable.

- [ ] In `WorkspaceHUD.jsx`, add a compact "Explore desk" disclosure (a real `<button aria-expanded>` + list) listing every
  interactive object from the same item list `Desk.jsx` uses for raycasting (keyboard, CRT, lamp, chair, pen holder, CPU, …).
  Each entry is a `<button>` that calls the existing `interactWithObject(item)`. Single source of truth: export the item list
  from one module and import it in both places — do not duplicate it.
- [ ] On touch (`(hover: none)`), a tap on a 3D object should call `interactWithObject` directly and show the existing toast
  (the HUD pill text is not enough because there is no hover).
- [ ] First-visit hint (one line, auto-dismiss after ~6 s or on first interaction): "Tap the desk objects, or open Explore desk".
  Use the existing toast mechanism; show once per browser (see A2 for storage).
- [ ] Low-tier poster mode has no 3D objects: still show the list, but only entries that work without 3D (terminal, theme,
  sound; lamp toggles only the state, not the scene).

Acceptance: on a 390×844 viewport every desk interaction is reachable without hover; axe audit still 0 violations;
list is fully operable with Tab/Enter/Escape.

### A2. Persist preferences

- [ ] Persist `currentTheme`, `soundEnabled`, `lampOn`, and the "hint seen" flag in `localStorage` under one key
  (`portfolio:prefs`). Read once on provider init, write on change.
- [ ] Wrap every storage access in try/catch (private mode / blocked storage must not crash the app).
- [ ] Validate on read: unknown theme name → default; non-boolean → default. Never trust stored values.
- [ ] Sound must stay **off until a user gesture** even if stored `true` (autoplay policy; iOS needs a gesture to unlock
  `AudioContext`). Resume the context on the first gesture.

Acceptance: change theme + sound, reload → same state; corrupt the key by hand → app loads with defaults.

### A3. Terminal depth

Add to `COMMAND_LIST`, the `help` text, and `executeCommand` (keep the existing output shape `{type, content}`):

- [ ] `ls` — lists project ids (so `cat`/`open` are discoverable).
- [ ] `cat <project-id|1-4>` — alias of `project <…>`; `cat resume` already exists, keep it.
- [ ] `open <project-id|1-4> [live|repo]` — opens the link in a new tab (`rel="noopener noreferrer"`); if the link is empty
  (e.g. `links.live === ""`) print a friendly message instead of opening a blank tab.
- [ ] `history` — prints this session's commands (already tracked for UP/DOWN).
- [ ] `sudo <anything>` — joke refusal (`"<user> is not in the sudoers file. This incident will be reported."`).
- [ ] `fortune` — random one-liner from a small array in the same file (5–8 dev/retro quotes).
- [ ] Unknown command: suggest the nearest command (simple prefix match against `COMMAND_LIST` is enough; no fuzzy lib).

Acceptance: each new command appears in `help` and TAB-autocomplete; no regressions in existing commands.

### A4. Deep link into the terminal

- [ ] If the URL hash is `#terminal`, open `RetroTerminalModal` after the scene is ready (not during the loader).
  Closing it clears the hash (`history.replaceState`) so refresh doesn't reopen it.
- [ ] Add the link form to the README so it can be put on a CV ("try `…/portfolio/#terminal`").

### A5. Konami easter egg (optional, only if time remains)

- [ ] `↑ ↑ ↓ ↓ ← → ← → B A` anywhere on the page triggers the existing matrix-rain mode. Listener must ignore events
  from inputs/textarea and be removed on unmount.

---

## Part B — Re-verification (do this AFTER Part A, record in `docs/phase-12-qa.md`)

- [ ] `npm run lint` and `npm run build` clean.
- [ ] `node scripts/run-axe-audit.mjs` — 0 violations (desktop, mobile, menu open, `?tier=low`, **and** the new Explore-desk list open).
- [ ] `node scripts/test-keyboard-nav.mjs` — passes; extend it to reach the Explore-desk list and operate one entry.
- [ ] Lighthouse mobile + desktop against the **deployed** URL, compared with `docs/lighthouse-phase5.md`
  (budgets: A11y/SEO/BP ≥ 95, CLS < 0.05, low-tier Perf ≥ 70). Report regressions honestly; do not tune the numbers.
- [ ] Verify on `?tier=low|mid|high` that the CRT canvas texture and raycasting do not run on low tier.
- [ ] Manual device checklist (only the user can do these — list them as pending, do not tick them):
  iOS Safari (WebGL, audio unlock, touch tap on objects), macOS Safari (Draco), Android Chrome (tier detection),
  LinkedIn Post Inspector / Discord preview cache bust.

## Part C — Hygiene & docs

- [ ] Write `docs/phase-12-qa.md` (results from Part B) in the style of `docs/post-launch-qa.md`.
- [ ] README: add `#terminal` deep link and the terminal command list pointer.
- [ ] Root `desk_test.glb` / `hacker_room_test.glb` are gitignored test files: list them for the user, **do not delete**.
- [ ] Confirm the CC-BY 4.0 attribution for `desk.glb` is visible on the site (Footer) — add if missing; ask the user for
  the author/title if it is not in the repo.

## Definition of done

1. Every desk interaction works on touch and via keyboard; hint shown once.
2. Theme/sound/lamp persist across reloads; corrupt storage cannot break the app.
3. New terminal commands + `#terminal` deep link work and are listed in `help`.
4. Lint, build, axe, keyboard test green; Lighthouse numbers recorded in `docs/phase-12-qa.md`.

## Out of scope

Guestbook/contact backend, analytics, blog/CMS, new 3D models, post-processing, i18n.
Propose separately if the user wants them.
