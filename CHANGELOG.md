# Changelog

Release notes for this fork of [nightTab](https://github.com/zombieFox/nightTab). Versions continue from the original 7.6.0. The newest release comes first.

## 7.7.0 Lunar Raccoon (2026-12-21)

### Added

- Community themes: Alabaster, Catppuccin, Dracula / Alucard, Dux Labs, Everforest, GitHub, Gruvbox, Kanagawa, One Dark Pro, Rosé Pine, Solarized and Tokyo Night.
- Dark and light variants for each community theme. With the Automatic style, pick a variant for each mode and the theme follows the system light or dark mode.
- Accent colours from the official palettes of Catppuccin, Dracula, Everforest, GitHub (Primer), Gruvbox, Kanagawa, One Dark Pro, Rosé Pine, Solarized and Tokyo Night.
- Fonts installed on the device, in Chromium-based browsers. Type the font name and allow font access once. The font is kept on the device, only the weights and styles in use are loaded, and variable fonts get their full weight range.
- Font feature settings for the display and interface fonts: OpenType tags with an optional number, `on` or `off`. Invalid input is highlighted.
- Simple Icons brand icons next to Font Awesome icons.

### Changed

- Font Awesome is updated to version 7. Some icon names have changed, so a bookmark whose icon no longer exists needs a new one.
- The Theme menu starts with Style, then Preset with its variants and accent. The original presets are in a collapsible Legacy section.
- Community themes keep the current Style. Legacy presets still change it.
- Light variants of community themes have better contrast: shades now run from the background to the text colour.
- The new tab page loads less code. The icon catalogue loads only when you search for an icon, and Simple Icons ships as WOFF2 only. The extension is about 2 MB instead of 11 MB.

### Fixed

- Importing a backup no longer drops settings added in newer versions.
- The theme variant switches with the system light or dark mode even if the settings menu has not been opened.
- Opening the settings menu after the system mode changed no longer causes an error.
- Colour changes made after applying a community theme are kept when the system mode changes.

### Upgrade notes

- If a community theme was applied before 7.7.0, select it again once so that it follows the system mode with the new colours.

### Development

- Dependencies are updated, including webpack 5.113 and ESLint 10.
- The site is deployed to GitHub Pages by GitHub Actions, which also runs lint and tests.
- `npm test` runs unit tests with the Node.js test runner.
- Third-party licences are listed in `THIRD_PARTY_NOTICES.md`.
