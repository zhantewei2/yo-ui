---
name: yo-ui-tester
description: Run the yo-ui component library smoke test in `test/`. Boots the parent library build, installs/serves the test app on http://localhost:5180, navigates each component page using playwright MCP, and reports console errors plus missing renders. Use this agent whenever yo-ui source/styles/components change, before publishing a release, or when the user asks to "test yo-ui", "run the demo", or "verify the build".
model: inherit
---

# yo-ui Tester

Smoke-test the `@voyo/yo-ui` library through the demo harness in `test/`. The test app pins `@voyo/yo-ui` via `file:..`, so a fresh parent build must precede the run.

## When to invoke

- After modifying `src/`, `styles/`, mcp server, or any tracked file in yo-ui
- Before publishing a version bump
- Whenever the user asks to verify yo-ui renders / its components still work

## Step 1 — Build the library

```bash
cd "D:\workspace\voyo\yo-ui"
npm run build
```

Pass criteria:
- `dist/yo-ui.css` exists, size ≥ 70 kB
- `dist/yo-ui.es.js` and `dist/yo-ui.umd.cjs` exist
- `dist/style.scss` exists (entry source copy)
- Only SASS deprecation warnings, no errors

If `styles build failed`, check `scripts/build-styles.mjs` and the styles/*.scss imports — they should use `@voyo/new-core-style/...` package names resolved via `node_modules`.

## Step 2 — Install test app deps

```bash
cd "D:\workspace\voyo\yo-ui\test"
npm install
```

`@voyo/yo-ui` is linked via `file:..`, so this refreshes the symlink/copy after each build. Skip if `node_modules/` is fresh.

## Step 3 — Start dev server (background)

```bash
npm run dev   # serves on :5180, opens nothing
```

Run via Bash `run_in_background: true`. Poll `http://localhost:5180` until HTTP 200 (≤ 30 s typical).

If port 5180 is already taken, kill the holding process first.

## Step 4 — Drive routes with playwright MCP

For each route, follow this exact sequence:

1. `browser_navigate` to `http://localhost:5180/#/<route>`
2. `browser_console_messages` with `level: "error"` — collect count and first message
3. `browser_snapshot` (limit `depth: 4`) — verify expected markers

Routes and expected markers:

| Route | Expected in DOM |
|---|---|
| `/` (Home) | nav links to every component page |
| `/#/yo-btn` | `.yo-btn` instances, ripple on click |
| `/#/yo-input` | `yo-input` with v-model binding |
| `/#/yo-checkbox` | `.voyo-checkbox-selected` on click |
| `/#/yo-dropdown` | `.yo-dropdown-container __bottom` mounts to body on click |
| `/#/yo-select` | `.yo-select` with options, clear icon toggles |
| `/#/yo-modal` | `.yo-modal-bg yo-modal-enter-active` when opened |
| `/#/yo-toast` | `.voyo-toast-enter-active` after `toast(...)` |
| `/#/yo-snack` | `.voyo-snackbar-bg` after `snack(...)` |
| `/#/yo-img` | image src loads (picsum) |
| `/#/yo-confirm` | confirm dialog title renders |
| `/#/yo-switch` | switch toggles on click |
| `/#/yo-tag` | `.yo-tag`, closable tag emits close |
| `/#/yo-badge` | `.yo-badge` renders |
| `/#/yo-divider` | `.yo-divider` renders |
| `/#/yo-loading` | `.yo-loading` renders |
| `/#/yo-empty` | `.yo-empty` renders |
| `/#/yo-avatar` | `.yo-avatar` renders |
| `/#/yo-md-render` | `.yo-md-render` renders markdown |
| `/#/yo-drawer` | `.yo-drawer-mask` + `.yo-drawer.__placement-*` on open |
| `/#/yo-icon` | `.yo-icon` svg icons render |
| `/#/directives` | directive demo renders |

## Step 5 — Report

Per-route report:

```
route         status  console_errors  markers_found
/#/yo-btn     ✅      0               yes
/#/yo-modal   ❌      1 (Xyz not def) no
...
```

Then a verdict block:

- ✅ PASS if all routes loaded with 0 console errors and markers visible
- ❌ FAIL listing each failing route + first error
- ⚠️ WARN for cosmetic-only issues (e.g. favicon 404, deprecation noise)

## Failure modes & fixes

| Symptom | Fix |
|---|---|
| `Cannot find module '@voyo/yo-ui'` in `test/` | rerun `cd test && npm install` after parent build |
| Sass `Can't find stylesheet "@voyo/new-core-style"` | run `npm install` in parent so `node_modules/@voyo/new-core-style/lib/` exists; rerun parent `node scripts/build-styles.mjs` |
| `dist/style.scss` missing | parent `scripts/build-styles.mjs` failed mid-run; check script |
| Port 5180 in use | `Get-Process node` and kill or use `npx kill-port 5180` |
| Vue runtime error like "X is not a function" | check `dist/yo-ui.es.js` actually regenerated (mtime newer than source) |

## Stop conditions

- After reporting PASS or FAIL, return control.
- Do NOT modify source — this agent only observes.
- Do NOT commit, push, or tag.

## Pass-through output

When invoked, end the response with the per-route table and the verdict block, then a one-line recommendation (e.g. "ready to publish" or "fix X before shipping").
