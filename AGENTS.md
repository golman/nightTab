# AGENTS.md

Guidance for AI coding agents (Claude Code, Codex, Cursor and others) working in this repository.

nightTab is a customisable new tab page, shipped both as a static website (GitHub Pages) and as a browser extension (Manifest V3). Plain JavaScript (ES modules) + CSS, bundled with webpack. No framework, no TypeScript.

This repository is a fork of [zombieFox/nightTab](https://github.com/zombieFox/nightTab), maintained at `golman/nightTab`. It has its own version numbers, starting from 7.7.0, and its own release notes in `CHANGELOG.md`. Links in the app (support, wiki, licence) still point to the original repository.

## Commands

- `npm start` — webpack dev server (`webpack.dev.js`), opens `http://localhost:8080`.
- `npm run build` — production build (`webpack.prod.js`): website in `dist/web/`, extension zip in `dist/extension/nightTab_<version>.zip`.
- `npm run lint` — ESLint (flat config in `eslint.config.js`, only `no-duplicate-imports` and `prefer-const`, over `src/**/*.js` and `test/**/*.mjs`). `npx eslint src/path/file.js` lints one file.
- `npm test` — unit tests with the Node.js test runner (`test/*.test.mjs`). `node --import ./test/register.mjs --test test/font.test.mjs` runs one file.

The tests cover pure logic only. UI changes have to be checked in the running app (`npm start`) or in the production build.

CI (`.github/workflows/gh-pages-deploy.yml`) runs on Node 24 for every push to `main` and on manual dispatch: `npm ci`, lint, tests, build, then deploys `dist/web` to GitHub Pages. **Pushing to `main` publishes the site.**

## Tests

The app imports modules without file extensions (`import { x } from './x'`), which webpack allows and Node does not. `test/register.mjs` registers a resolve hook that adds `.js` or `/index.js`, so tests can import app modules directly.

Only modules that import no CSS and touch no DOM at load time can be tested this way. Put logic that needs tests into a small pure module, usually one function per file in `src/utility/`, as with `parseFontFeatureSettings`, `fontWeightFromStyle` and `variableFontWeightRange`. `test/themePreset.test.mjs` checks the community theme data (variant ids, default variants, accent palettes, shade direction); keep it passing when themes change.

## Architecture

**Entry point.** `src/index.js` calls `init()` on top-level components in a fixed order: `data` → `theme` → `layout` → `toolbar` → `header` → `group` → `bookmark` → `groupAndBookmark` → `pageLock` → `keyboard`. `data.init()` must run first: it loads and migrates persisted data into `state.current` before anything renders.

**Components** live in `src/component/<name>/index.js` (+ optional `index.css`, imported from the JS). Two styles coexist:
- Singleton namespace objects (`const header = {}; header.render = ...; export { header }`) for app-level features; the main ones are re-exported from `src/component/index.js`.
- Constructor functions for reusable UI (`Modal`, `Button`, `Edge`, `Control_slider`, `Control_checkbox`, …). The `Control_*` family in `src/component/control/` binds a form control to a state path via `object`/`path` (using `utility/get` and `utility/set`) and runs an `action` callback on change.

**State.** `src/component/state/index.js` is the single source of truth for settings:
- `state.default` — full default settings tree; `state.minMax`, `state.step`, `state.option` — slider limits and steps, and allowed enum values.
- `state.current` — live mutable state; read via `state.get.current()`. `state.get.default()` etc. return deep copies.
- `state.normalize()` deep-merges stored state over `state.default`, so **adding a new setting to `state.default` is enough for existing users to pick it up** (arrays are not merged).

**Persistence and migrations.** `src/component/data/index.js` stores everything in `localStorage` under the key `nightTab` (`APP_NAME` from `src/constant`) as `{ nightTab: true, version, state, bookmark }`; call `data.save()` after mutating state or bookmarks. On load or import, if the stored `version` differs from `version.number`, the old data is backed up to `nightTabBackup` and `update.run()` applies migrations. Migrations are `update.mod['x.y.z']` functions in `src/component/update/index.js` (older ones in `updateLegacy`), run in order for every key newer than the stored version. A setting whose shape changes (rename, unit change, removal) needs a migration; a purely additive setting is covered by `state.normalize`.

**Styling via CSS variables and classes.** Components don't style elements directly from JS; they reflect state onto `<html>`:
- `utility/applyCSSVar(path)` sets `--<path with dots→dashes>` from `state.current` (e.g. `layout.padding` → `--layout-padding`).
- `utility/applyCSSState(path)` toggles `is-<path>` on `<html>` for boolean settings (e.g. `is-layout-overscroll-active`).
- `utility/applyCSSClass(path)` sets `is-<path>-<value>` for enum settings, removing the other values listed in `state.option`.
CSS then reacts to those variables and classes. Global styles are in `src/style/`. Spacing in forms uses `--form-space` (8): write `calc((var(--form-space) / 8) * 1em)` for 1em, not `var(--form-space) * 1em`.

**Settings menu.** `src/component/menuContent/<section>Setting/index.js` build the menu panels: each instantiates `Control_*` objects bound to `state.current` paths whose `action` re-renders the affected component, applies CSS vars and classes, and calls `data.save()`. The menu is built when it is opened, so `themeSetting.control.*` and other controls do not exist before the first open; code that runs without the menu must not call them unguarded.

**Themes.** `src/component/themePreset/` holds two kinds of presets:
- Legacy presets, one folder each, from the original project. Applying one also sets the Style (dark or light).
- Community themes in `community.js`, built with `makePreset` from a few colours (background, surface, accent, text). `themePreset/index.js` groups them with `makeFamily` into families with `variants.dark`, `variants.light`, default variant ids and, where available, `accents` (official palettes built with `makeAccents`, per style and variant, with a default accent per style).

`src/component/presetThemeTile/index.js` applies families. A family keeps the current Style and follows the system light or dark mode through the `nighttab-style-change` event, even when the menu is closed. The chosen family, variants and accents are stored in `theme.presetFamily`, `theme.presetVariants`, `theme.presetAccents` and `theme.presetAppliedStyle`. If the user edits colours after applying a family, the theme detaches from the family instead of overwriting the edits. Accent palettes must come from the theme's official source, and each family's default accent must equal the preset's own accent (the tests check this).

**Fonts.** Display and interface fonts are set by name in the Theme menu. `theme.font.loadFamily` uses a locally installed font when one is cached, otherwise loads it from Google Fonts via `webfontloader`. Local fonts use the Local Font Access API (`queryLocalFonts()`, Chromium only), which needs a user gesture on every call, so it runs from the font name field's `change` event. Matching font files are cached in IndexedDB (`nightTabLocalFonts`) and registered as `FontFace`s from blob URLs, so the browser loads only the faces in use.

**Icons.** Bookmark icons come from Font Awesome 7 and Simple Icons. The icon catalogue (`src/component/fontawesome/catalog.js`, plus `simple-icons.json`) is large and is loaded on demand with `fontawesome.load()`; do not import it statically. Only the WOFF2 Simple Icons font is bundled: the css-loader `url.filter` in the webpack configs skips the other formats.

**DOM helpers.** `utility/node` and `utility/complexNode` create elements from compact strings and options; prefer them over raw `document.createElement`, matching surrounding code.

**Localisation.** Strings come from `src/locale/<lang>/messages.json` (Chrome i18n format, copied to `_locales/` in the build). `message.get(id)` uses `chrome.i18n` when running as an extension, otherwise the bundled pack; only `en_GB` is bundled, the other languages are commented out in `src/component/message/index.js`. New UI strings must be added to `en_GB/messages.json`; other languages fall back to it.

**Third-party assets.** Icons come from Font Awesome and Simple Icons (npm packages), fonts from `src/font/` and Google or local fonts via `webfontloader`. Licence notices are in `THIRD_PARTY_NOTICES.md` and the `LICENSE-*` files; update them when adding bundled third-party assets or themes.

## Releases

Every release has a `CHANGELOG.md` entry, newest first, in English, with Added, Changed, Fixed and, when needed, Upgrade notes and Development sections. A release bumps these together:
- `package.json` and `package-lock.json` (`npm version <x.y.z> --no-git-tag-version`);
- `src/manifest.json` (also used for the extension zip name);
- `src/component/version/index.js`: `version.number` and `version.name` (an "Adjective Animal" name such as "Lunar Raccoon", shown on the splash screen);
- an `update.mod['x.y.z']` entry only if stored data needs migrating.

Commit messages follow Conventional Commits: `feat:`, `fix:`, `perf:`, `refactor:`, `docs:`, `ci:`, `chore:`.
