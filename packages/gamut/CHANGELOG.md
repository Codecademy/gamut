## 74.0.2 (2026-12-14)

### 🩹 Fixes

- Non-searchable SelectDropdown now exposes a select-only combobox, so screen readers no longer announce it as editable text. The trigger also announces `required` (aria-required) when the `required` prop is set, matching the searchable SelectDropdown. ([#3443](https://github.com/Codecademy/gamut/pull/3443))

### ❤️ Thank You

- cassie spain @dreamwasp

## 74.0.1 (2026-11-02)

### 🩹 Fixes

- Fix `Video` YouTube/Vimeo splash not fitting its frame after the react-player v3 upgrade. The frame now uses `aspect-ratio: 16 / 9` instead of a `padding-top` ratio, so a consumer can size it through `className` and the provider's own splash fills it rather than overflowing. `Video` also passes `wrapper="div"` so a `placeholderImage` splash shares the player's wrapper element, as in react-player v2. ([#3442](https://github.com/Codecademy/gamut/pull/3442))

  `Markdown` no longer rewrites `<video>` tags before parsing, so a literal `<video>` in inline code or a fenced code block is left alone. A single-line `<video></video>` is still rendered without a wrapping `<p>`.

### ❤️ Thank You

- cassie spain @dreamwasp

# 74.0.0 (2026-10-15)

### ⚠️  Breaking Changes

- Move Video out of barrel and update ([#3439](https://github.com/Codecademy/gamut/pull/3439))

  - `Video` is now imported from `@codecademy/gamut/Video` instead of `@codecademy/gamut`.
  - `@vidstack/react` and `react-player` are now peer dependencies. If you use `Video` (or the Markdown `Iframe`/`MarkdownVideo` overrides), install them: `yarn add @vidstack/react@~1.12.12 react-player@^3.4.0`. Gamut supports `@vidstack/react` 1.12.x only; note that its npm `latest` tag still points to 0.6.x.

### ❤️ Thank You

- cassie spain @dreamwasp
- Claude Sonnet 5

## 73.6.3 (2026-10-13)

### 🩹 Fixes

- Fix Card border radius to align to theme values ([#3441](https://github.com/Codecademy/gamut/pull/3441))

### ❤️ Thank You

- Kenny Lin @LinKCoding

## 73.6.2 (2026-10-01)

### 🩹 Fixes

- Update Spinner component for Safari browser support ([#3440](https://github.com/Codecademy/gamut/pull/3440))

### ❤️ Thank You

- Jeffery Brown @jybrownSkillsoft

## 73.6.1 (2026-09-10)

### 🩹 Fixes

- update translations key from clearAllLabel to removeAllLabel for consistency ([#3433](https://github.com/Codecademy/gamut/pull/3433))

### ❤️ Thank You

- Amy Resnik
- Claude Opus 4.8 (1M context)

## 73.6.0 (2026-09-10)

### 🚀 Features

- SelectDropdown: add i18n translationsprop for customizable UI/microcopy (placeholder, empty-state, creatable label, and remove/clear/focus a11y strings), deprecating the standaloneplaceholder, formatCreateLabel, and validationMessageprops in favor of theirtranslations equivalents. ([#3428](https://github.com/Codecademy/gamut/pull/3428))

### ❤️ Thank You

- Amy Resnik
- Claude Opus 4.8 (1M context)

## 73.5.0 (2026-09-02)

### 🚀 Features

- Updates Popover to always render with the outlined border style and deprecates the now-no-op outline prop ([#3427](https://github.com/Codecademy/gamut/pull/3427))

### ❤️ Thank You

- Amy Resnik
- Claude Opus 4.8 (1M context)

## 73.4.0 (2026-09-01)

### 🚀 Features

- Promote deep-import-only paths to public exports (GMT-1740): InteractiveSelectors, buttonProps, Tip/shared/types, Form/types, PopoverContainer/types, Markdown override factories, and IconStyleProps. The Menu/elements (MenuList\*) and IconOptionComponent renames are moved to a separate PR for independent review. ([#3412](https://github.com/Codecademy/gamut/pull/3412))

### 🧱 Updated Dependencies

- Updated gamut-icons to 10.2.0

### ❤️ Thank You

- cassie spain @dreamwasp

## 73.3.0 (2026-08-25)

### 🚀 Features

- Bumps Jest from 29.6.4 → 30.x across the gamut monorepo, refreshes the testing-library family to match, and removes some dead jest-related deps. ([#3413](https://github.com/Codecademy/gamut/pull/3413))

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 1.1.0
- Updated gamut-patterns to 1.1.0
- Updated gamut-styles to 21.2.0
- Updated gamut-icons to 10.1.0
- Updated gamut-tests to 7.1.0
- Updated variance to 1.1.0

### ❤️ Thank You

- Amy Resnik
- Claude Opus 4.8 (1M context)

## 73.2.0 (2026-08-24)

### 🚀 Features

- Adds inline, localizable validation errors to typed date entry in DatePicker, plus accessibility polish on the calendar trigger and weekday headers. Feature-level change to a single component; no dependency or theme changes. ([#3395](https://github.com/Codecademy/gamut/pull/3395))

### ❤️ Thank You

- Amy Resnik
- Claude Opus 4.8 (1M context)

## 73.1.0 (2026-08-24)

### 🚀 Features

- Just whitespace changes in the changelog for eslint-plugin-gamut, gamut-illustrations, gamut-patterns, gamut-icons, gamut-tests, and variance packages. ([#3410](https://github.com/Codecademy/gamut/pull/3410))
  For gamut-styles, adds a themed elevation scale for shadows to Gamut and updates Card to use this new theme.

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 1.0.1
- Updated gamut-patterns to 1.0.1
- Updated gamut-styles to 21.1.0
- Updated gamut-icons to 10.0.1
- Updated gamut-tests to 7.0.1
- Updated variance to 1.0.1

### ❤️ Thank You

- Kenny Lin @LinKCoding

# 73.0.0 (2026-08-20)

### ⚠️ Breaking Changes

- React 18+19 compatibility: workspace on React 19; peers support React 18.3 and 19. Includes eslint-plugin-gamut and core Gamut packages (major bumps per plan). ([#3328](https://github.com/Codecademy/gamut/pull/3328), [#3384](https://github.com/Codecademy/gamut/issues/3384))

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 1.0.0
- Updated gamut-patterns to 1.0.0
- Updated gamut-styles to 21.0.0
- Updated gamut-icons to 10.0.0
- Updated gamut-tests to 7.0.0
- Updated variance to 1.0.0

### ❤️ Thank You

- Amy Resnik @aresnik11
- cassie spain @dreamwasp
- Kenny Lin @LinKCoding

## 72.5.3 (2026-08-14)

### 🩹 Fixes

- fix(Markdown): Details summary detection at index 0 ([#3411](https://github.com/Codecademy/gamut/pull/3411))

  - Fixed hasSummary check that incorrectly treated summaryIndex === 0 as falsy, causing <summary> elements at the first child position to be ignored
  - Fixed getStyledDetailChildren guard from if (children && summaryIndex) to if (children), so details without a <summary> now correctly render the fallback "Details" label

### ❤️ Thank You

- Claude Sonnet 4.6
- Smith Gajjar @smithgajjar09

## 72.5.2 (2026-08-13)

### 🩹 Fixes

- Set temporary zindex values for Popover related components ([#3403](https://github.com/Codecademy/gamut/pull/3403))

### ❤️ Thank You

- Claude Sonnet 5
- Kenny Lin @LinKCoding

## 72.5.1 (2026-08-06)

### 🩹 Fixes

- Updates Agent skills to better reflect how components and themes work ([#3400](https://github.com/Codecademy/gamut/pull/3400))

### ❤️ Thank You

- Kenny Lin @LinKCoding

## 72.5.0 (2026-08-03)

### 🚀 Features

- feat(SelectDropdown): add isCreatable prop + remove SearchIcon ([#3371](https://github.com/Codecademy/gamut/pull/3371))

### ❤️ Thank You

- Amy Resnik
- cassie spain @dreamwasp
- Kenny Lin @LinKCoding

## 72.4.0 (2026-08-03)

### 🚀 Features

- remove scss from video ([#3390](https://github.com/Codecademy/gamut/pull/3390))
- remove scss from video component and all configs ([#3390](https://github.com/Codecademy/gamut/pull/3390))

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 0.58.16
- Updated gamut-patterns to 0.10.35
- Updated gamut-styles to 20.1.0
- Updated gamut-icons to 9.57.11
- Updated gamut-tests to 6.0.6

### ❤️ Thank You

- Amy Resnik
- Claude Haiku 4.5
- Claude Opus 4.8 (1M context)

## 72.3.1 (2026-07-30)

### 🩹 Fixes

- update flyout close iconbutton aria label to be closeLabel prop ([#3401](https://github.com/Codecademy/gamut/pull/3401))

### ❤️ Thank You

- Amy Resnik

## 72.3.0 (2026-07-22)

### 🚀 Features

- update read-only tag colors ([#3399](https://github.com/Codecademy/gamut/pull/3399))

### ❤️ Thank You

- Amy Resnik

## 72.2.5 (2026-07-20)

### 🩹 Fixes

- enable dismissal of ToolTip via onClick for interactive components like IconButton, MenuItem (icon-only), and FloatingToolTip + InlineToolTip ([#3388](https://github.com/Codecademy/gamut/pull/3388))

### ❤️ Thank You

- Kenny Lin @LinKCoding

## 72.2.4 (2026-07-08)

### 🩹 Fixes

- Bumping react-use to 17.6.1 updates past js-cookie 2.2.1 vulnerability to js-cookie 3.0.7 ([#3393](https://github.com/Codecademy/gamut/pull/3393))

### ❤️ Thank You

- Kenny Lin @LinKCoding

## 72.2.3 (2026-07-06)

### 🧱 Updated Dependencies

- Updated gamut-icons to 9.57.10

## 72.2.2 (2026-06-25)

### 🩹 Fixes

- fix a11y errors and enable SB addon-a11y to error ([#3347](https://github.com/Codecademy/gamut/pull/3347))
- fix a11y errors and enable SB addon-a11y to error ([#3347](https://github.com/Codecademy/gamut/pull/3347))

### ❤️ Thank You

- Amy Resnik

## 72.2.1 (2026-06-24)

### 🩹 Fixes

- Removed "content" as a size variant for DataGrid (DataTable + DataList) ([#3378](https://github.com/Codecademy/gamut/pull/3378))

### ❤️ Thank You

- Kenny Lin @LinKCoding

## 72.2.0 (2026-06-24)

### 🚀 Features

- Adding customValidations for Connected fields, allowing field level validations to overwrite form-level ones. ([#3252](https://github.com/Codecademy/gamut/pull/3252))

### ❤️ Thank You

- cassie spain @dreamwasp
- Troy Chryssos

## 72.1.0 (2026-06-24)

### 🚀 Features

- Update ai-skills with better setup instructions + DESIGN.md generation ([#3369](https://github.com/Codecademy/gamut/pull/3369))

### ❤️ Thank You

- cassie spain @dreamwasp

## 72.0.2 (2026-06-16)

### 🩹 Fixes

- remove lingering scss files from AccordionButtonDeprecated ([#3375](https://github.com/Codecademy/gamut/pull/3375))

### ❤️ Thank You

- Kenny Lin @LinKCoding

## 72.0.1 (2026-06-16)

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 0.58.15
- Updated gamut-patterns to 0.10.34
- Updated gamut-styles to 20.0.2
- Updated gamut-icons to 9.57.9
- Updated gamut-tests to 6.0.5

# 72.0.0 (2026-06-15)

### ⚠️ Breaking Changes

- Remove deprecated accordion components ([#3366](https://github.com/Codecademy/gamut/pull/3366))

  **BREAKING (`@codecademy/gamut`):** Remove `AccordionDeprecated`, `AccordionAreaDeprecated`, `AccordionButtonDeprecated`, and associated exported types

  - Migrate to `Disclosure` for expandable sections; use `List` with expandable rows when multiple accordions are needed
  - Internal `ButtonDeprecated` and `ButtonDeprecatedBase` (accordion-only, not re-exported) are removed with the accordion stack
  - Removed Storybook docs for deprecated accordion components
  - Accordion SCSS that imported legacy `@codecademy/gamut-styles` utils is removed with the accordion stack; use `Disclosure` and current gamut-styles APIs instead

  **`@codecademy/gamut-styles`:** Patch release (CHANGELOG heading whitespace only; no package code changes in this PR)

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 0.58.14
- Updated gamut-patterns to 0.10.33
- Updated gamut-styles to 20.0.1
- Updated gamut-icons to 9.57.8
- Updated gamut-tests to 6.0.4

### ❤️ Thank You

- Kenny Lin @LinKCoding

# 71.0.0 (2026-06-04)

### ⚠️ Breaking Changes

- Remove deprecated `HiddenText` component ([#3361](https://github.com/Codecademy/gamut/pull/3361))
  **BREAKING:** `HiddenText` is no longer exported from `@codecademy/gamut`- Migrate to `<Text screenreader>` for visually hidden, screen-reader-accessible text- Removed Storybook docs for `HiddenText`; use the `Text` screenreader utility docs instead

### ❤️ Thank You

- Kenny Lin @LinKCoding

# 70.0.0 (2026-06-01)

### ⚠️ Breaking Changes

- Remove deprecated colors from gamut-styles ([#3349](https://github.com/Codecademy/gamut/pull/3349))

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 0.58.13
- Updated gamut-patterns to 0.10.32
- Updated gamut-styles to 20.0.0
- Updated gamut-icons to 9.57.7
- Updated gamut-tests to 6.0.3

### ❤️ Thank You

- Kenny Lin @LinKCoding

# 69.0.0 (2026-06-01)

### ⚠️ Breaking Changes

- removes deprecated scss mixins and variables ([#3340](https://github.com/Codecademy/gamut/pull/3340))

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 0.58.12
- Updated gamut-patterns to 0.10.31
- Updated gamut-styles to 19.0.0
- Updated gamut-icons to 9.57.6
- Updated gamut-tests to 6.0.2

### ❤️ Thank You

- Amy Resnik

## 68.7.1 (2026-05-28)

### 🩹 Fixes

- Update DESIGN.md for theme changes ([#3359](https://github.com/Codecademy/gamut/pull/3359))

### ❤️ Thank You

- cassie spain @dreamwasp

## 68.7.0 (2026-05-27)

### 🚀 Features

- feat: AI Tools for Claude and Cursor ([#3329](https://github.com/Codecademy/gamut/pull/3329), [#3351](https://github.com/Codecademy/gamut/issues/3351), [#3355](https://github.com/Codecademy/gamut/issues/3355))

### ❤️ Thank You

- cassie spain @dreamwasp
- Claude Sonnet 4.6
- dreamwasp
- Evan Yamanishi @sh0ji

## 68.6.2 (2026-05-26)

### 🩹 Fixes

- fix DatePicker lint for React 19 ([#3357](https://github.com/Codecademy/gamut/pull/3357))

### ❤️ Thank You

- Amy Resnik

## 68.6.1 (2026-05-20)

### 🩹 Fixes

- Update InternalFloatingCard, renamed to PatternBackdrop and pared down to needed functionality for Toast + ModalContainer needs ([#3353](https://github.com/Codecademy/gamut/pull/3353))

### ❤️ Thank You

- Kenny Lin @LinKCoding
- LinKCoding @LinKCoding

## 68.6.0 (2026-05-14)

### 🚀 Features

- Updates LXStudio theme to new guidelines ([#3341](https://github.com/Codecademy/gamut/pull/3341))

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 0.58.11
- Updated gamut-patterns to 0.10.30
- Updated gamut-styles to 18.0.0
- Updated gamut-icons to 9.57.5
- Updated gamut-tests to 6.0.1

### ❤️ Thank You

- cassie spain @dreamwasp

## 68.5.1 (2026-05-08)

### 🩹 Fixes

- pin formatjs/intl-locale version ([#3343](https://github.com/Codecademy/gamut/pull/3343))

### ❤️ Thank You

- Amy Resnik

## 68.5.0 (2026-05-04)

### 🚀 Features

- remove setupEnzyme and remove deprecated comment for RadialProgress ([#3337](https://github.com/Codecademy/gamut/pull/3337))

### 🧱 Updated Dependencies

- Updated gamut-icons to 9.57.4
- Updated gamut-tests to 6.0.0

### ❤️ Thank You

- Amy Resnik

## 68.4.1 (2026-05-04)

### 🩹 Fixes

- update Input padding to use logical properties ([#3338](https://github.com/Codecademy/gamut/pull/3338))

### ❤️ Thank You

- Amy Resnik

## 68.4.0 (2026-05-04)

### 🚀 Features

- New DatePicker component ([#3286](https://github.com/Codecademy/gamut/pull/3286), [#3335](https://github.com/Codecademy/gamut/issues/3335))

### ❤️ Thank You

- Amy Resnik
- Kenny Lin @LinKCoding

## 68.3.0 (2026-04-29)

### 🚀 Features

- Updates the Pagination component to have its Previous/Next buttons' icon reflect the correct dir ([#3306](https://github.com/Codecademy/gamut/pull/3306), [#3319](https://github.com/Codecademy/gamut/issues/3319), [#3316](https://github.com/Codecademy/gamut/issues/3316), [#3331](https://github.com/Codecademy/gamut/issues/3331), [#3326](https://github.com/Codecademy/gamut/issues/3326), [#3330](https://github.com/Codecademy/gamut/issues/3330), [#3332](https://github.com/Codecademy/gamut/issues/3332), [#3333](https://github.com/Codecademy/gamut/issues/3333))
- feat: add useLogicalProperties + useElementDir hooks. fix: RTL left-center + right-center ToolTip and Pagination issues. ([#3306](https://github.com/Codecademy/gamut/pull/3306), [#3319](https://github.com/Codecademy/gamut/issues/3319), [#3316](https://github.com/Codecademy/gamut/issues/3316), [#3331](https://github.com/Codecademy/gamut/issues/3331), [#3326](https://github.com/Codecademy/gamut/issues/3326), [#3330](https://github.com/Codecademy/gamut/issues/3330), [#3332](https://github.com/Codecademy/gamut/issues/3332), [#3333](https://github.com/Codecademy/gamut/issues/3333))

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 0.58.10
- Updated gamut-patterns to 0.10.29
- Updated gamut-styles to 17.14.0
- Updated gamut-icons to 9.57.3
- Updated gamut-tests to 5.3.4

### ❤️ Thank You

- cassie spain @dreamwasp
- Kenny Lin @LinKCoding

## 68.2.2 (2026-03-26)

### 🩹 Fixes

- minor type changes due to typescript upgrade ([#3254](https://github.com/Codecademy/gamut/pull/3254))

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 0.58.9
- Updated gamut-patterns to 0.10.28
- Updated gamut-styles to 17.13.1
- Updated gamut-icons to 9.57.2
- Updated gamut-tests to 5.3.3
- Updated variance to 0.26.1

### ❤️ Thank You

- Copilot @Copilot
- jakemhiller @jakemhiller

### [68.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@68.2.0...@codecademy/gamut@68.2.1) (2026-03-25)

### Bug Fixes

- **DataList:** Go back to first-of-type approach for padding ([f0dd919](https://github.com/Codecademy/gamut/commit/f0dd9194f8c2c347b7566e77466e719c85901786))

## [68.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@68.1.4...@codecademy/gamut@68.2.0) (2026-03-25)

### Features

- **BarChart:** new component ([f6242fd](https://github.com/Codecademy/gamut/commit/f6242fdbc517128e8afcc80f8d0128d03577e96d))

### [68.1.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@68.1.3...@codecademy/gamut@68.1.4) (2026-03-19)

### Bug Fixes

- **DataList:** Padding on first column and alignment for headers ([1b55acd](https://github.com/Codecademy/gamut/commit/1b55acdaba8c33be5e3cc7a19b0c9a3b50987ab5))

### [68.1.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@68.1.2...@codecademy/gamut@68.1.3) (2026-03-18)

**Note:** Version bump only for package @codecademy/gamut

### [68.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@68.1.1...@codecademy/gamut@68.1.2) (2026-03-17)

**Note:** Version bump only for package @codecademy/gamut

### [68.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@68.1.0...@codecademy/gamut@68.1.1) (2026-03-17)

**Note:** Version bump only for package @codecademy/gamut

## [68.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@68.0.5...@codecademy/gamut@68.1.0) (2026-03-12)

### Features

- Logical properties ([4c340c3](https://github.com/Codecademy/gamut/commit/4c340c3949bad30fce4f9ffabb2018763df5c4ba))

### [68.0.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@68.0.4...@codecademy/gamut@68.0.5) (2026-03-04)

### Bug Fixes

- **pkgs:** downgrade react-aria components for CSP ([9bb66e8](https://github.com/Codecademy/gamut/commit/9bb66e8f9960e2564c91d8c9cf682b5424346c2c))

### [68.0.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@68.0.3...@codecademy/gamut@68.0.4) (2026-03-02)

### Bug Fixes

- **GamutProvider:** CSP improvements ([1026353](https://github.com/Codecademy/gamut/commit/10263537c190aff0e5686872da2be2a30b1d9201)), closes [/github.com/adobe/react-spectrum/issues/8273#issuecomment-3897820426](https://github.com/Codecademy//github.com/adobe/react-spectrum/issues/8273/issues/issuecomment-3897820426)

### [68.0.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@68.0.2...@codecademy/gamut@68.0.3) (2026-02-19)

**Note:** Version bump only for package @codecademy/gamut

### [68.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@68.0.1...@codecademy/gamut@68.0.2) (2026-02-12)

**Note:** Version bump only for package @codecademy/gamut

### [68.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@68.0.0...@codecademy/gamut@68.0.1) (2026-02-04)

**Note:** Version bump only for package @codecademy/gamut

## [68.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.6.5...@codecademy/gamut@68.0.0) (2026-01-29)

### ⚠ BREAKING CHANGES

- **InfoTip:** Remove aria-live and implement focus mgmt

### Bug Fixes

- **InfoTip:** Remove aria-live and implement focus mgmt ([af60f80](https://github.com/Codecademy/gamut/commit/af60f80b48657b3c8d9c646cb04b32cf14211747))

### [67.6.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.6.4...@codecademy/gamut@67.6.5) (2026-01-28)

**Note:** Version bump only for package @codecademy/gamut

### [67.6.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.6.3...@codecademy/gamut@67.6.4) (2026-01-26)

**Note:** Version bump only for package @codecademy/gamut

### [67.6.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.6.2...@codecademy/gamut@67.6.3) (2026-01-12)

**Note:** Version bump only for package @codecademy/gamut

### [67.6.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.6.1...@codecademy/gamut@67.6.2) (2026-01-05)

### Bug Fixes

- **Card:** correct isInteractive prop's related boxshadow animation ([63098cd](https://github.com/Codecademy/gamut/commit/63098cd635643eae914af4f08d48a0ebc22bffbf))

### [67.6.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.6.0...@codecademy/gamut@67.6.1) (2025-12-23)

**Note:** Version bump only for package @codecademy/gamut

## [67.6.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.5.4...@codecademy/gamut@67.6.0) (2025-12-10)

### Features

- **ConnectedForm, GridForm:** Add aria-controls to nested checkboxes ([2a7a7ad](https://github.com/Codecademy/gamut/commit/2a7a7ade029972c2e7f990cc140d270b17123d9f))

### [67.5.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.5.3...@codecademy/gamut@67.5.4) (2025-12-08)

**Note:** Version bump only for package @codecademy/gamut

### [67.5.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.5.2...@codecademy/gamut@67.5.3) (2025-12-05)

**Note:** Version bump only for package @codecademy/gamut

### [67.5.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.5.1...@codecademy/gamut@67.5.2) (2025-12-04)

### Bug Fixes

- **InfoTip:** wrap focus ([77457a2](https://github.com/Codecademy/gamut/commit/77457a2b918eea5601b77e74ba2517fc22484a7c))

### [67.5.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.5.0...@codecademy/gamut@67.5.1) (2025-12-03)

**Note:** Version bump only for package @codecademy/gamut

## [67.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.4.2...@codecademy/gamut@67.5.0) (2025-12-03)

### Features

- **Tabs:** add shouldForceMount prop to TabPanel ([4fda27c](https://github.com/Codecademy/gamut/commit/4fda27c61defa9e80795fb3e0e17b9cc75c0b126))

### [67.4.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.4.1...@codecademy/gamut@67.4.2) (2025-12-03)

**Note:** Version bump only for package @codecademy/gamut

### [67.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.4.0...@codecademy/gamut@67.4.1) (2025-12-02)

**Note:** Version bump only for package @codecademy/gamut

## [67.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.3.3...@codecademy/gamut@67.4.0) (2025-12-01)

### Features

- Disable inline `style` prop for components ([e695579](https://github.com/Codecademy/gamut/commit/e695579fdeb2de526a42d2aff2b75537918a9096))

### [67.3.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.3.2...@codecademy/gamut@67.3.3) (2025-11-13)

### Bug Fixes

- **PopoverContainer:** Add all scrolling parents to closeOnViewportExit ([f8d0ce5](https://github.com/Codecademy/gamut/commit/f8d0ce59c923169ea4502b646e4d82f3d275880e))

### [67.3.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.3.1...@codecademy/gamut@67.3.2) (2025-11-10)

### Bug Fixes

- **PopoverContainer, Overlay:** out of view close fix + increase default zIndex for Overlay ([957c50e](https://github.com/Codecademy/gamut/commit/957c50edbb5e9da9f0ae904f0613de44c7cf5d3e))

### [67.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.3.0...@codecademy/gamut@67.3.1) (2025-11-07)

### Bug Fixes

- **List, DataList, DataTable:** fix background colors + non-interactive table header spacing ([ceb1162](https://github.com/Codecademy/gamut/commit/ceb116292ee92ef716c59a504b2a45c348877602))

## [67.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.2.1...@codecademy/gamut@67.3.0) (2025-11-04)

### Features

- **InfoTip:** Add global escape close ([dcffe03](https://github.com/Codecademy/gamut/commit/dcffe0325e42b50b199db7d8015028e44adcc113))

### [67.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.2.0...@codecademy/gamut@67.2.1) (2025-11-03)

### Bug Fixes

- ListRow zebra striping ([85e2bdc](https://github.com/Codecademy/gamut/commit/85e2bdc3a263454f95679dd1fe4a8b49468b7576))

## [67.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.1.5...@codecademy/gamut@67.2.0) (2025-11-03)

### Features

- **Tip:** L/R center narrow maxWidth ([e9b8543](https://github.com/Codecademy/gamut/commit/e9b8543c01d4a07b2926cbb473f1bcfbad8b89cc))

### [67.1.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.1.4...@codecademy/gamut@67.1.5) (2025-10-29)

**Note:** Version bump only for package @codecademy/gamut

### [67.1.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.1.3...@codecademy/gamut@67.1.4) (2025-10-28)

**Note:** Version bump only for package @codecademy/gamut

### [67.1.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.1.2...@codecademy/gamut@67.1.3) (2025-10-23)

**Note:** Version bump only for package @codecademy/gamut

### [67.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.1.1...@codecademy/gamut@67.1.2) (2025-10-22)

**Note:** Version bump only for package @codecademy/gamut

### [67.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.1.0...@codecademy/gamut@67.1.1) (2025-10-22)

### Bug Fixes

- revert Markdown changes ([9f08997](https://github.com/Codecademy/gamut/commit/9f08997ed8766bc97556013de408e33fb1548b42))

## [67.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.0.3...@codecademy/gamut@67.1.0) (2025-10-22)

### Features

- **GridForm, ConnectedForm:** Add nested checkboxes ([1ea044e](https://github.com/Codecademy/gamut/commit/1ea044e94cf587c83f8f01ab4aadc2bf0303b36a))

### [67.0.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.0.2...@codecademy/gamut@67.0.3) (2025-10-21)

**Note:** Version bump only for package @codecademy/gamut

### [67.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.0.1...@codecademy/gamut@67.0.2) (2025-10-15)

### Bug Fixes

- **SelectDropdown:** adding optional zIndex prop ([36b13fc](https://github.com/Codecademy/gamut/commit/36b13fc397fec852d59924433420ffcf4a3a6c17))

### [67.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@67.0.0...@codecademy/gamut@67.0.1) (2025-10-15)

**Note:** Version bump only for package @codecademy/gamut

## [67.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.5.3...@codecademy/gamut@67.0.0) (2025-10-14)

### ⚠ BREAKING CHANGES

- **Modal, Dialog, and Alert:** add new accessibility props to Modal, Dialog, and Alert's close Button

### Features

- **Modal, Dialog, and Alert:** add new accessibility props to Modal, Dialog, and Alert's close Button ([c10b4e5](https://github.com/Codecademy/gamut/commit/c10b4e5124ca75eae9e3d1b19ff40a67e6b34388))

### [66.5.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.5.2...@codecademy/gamut@66.5.3) (2025-10-14)

**Note:** Version bump only for package @codecademy/gamut

### [66.5.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.5.1...@codecademy/gamut@66.5.2) (2025-10-01)

**Note:** Version bump only for package @codecademy/gamut

### [66.5.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.5.0...@codecademy/gamut@66.5.1) (2025-09-30)

### Bug Fixes

- **DataList:** move aria-sort to th ([d872073](https://github.com/Codecademy/gamut/commit/d872073d27daa12d17135dc7c938b906575570ae))

## [66.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.4.2...@codecademy/gamut@66.5.0) (2025-09-23)

### Features

- add attrs to combobox ([0e49416](https://github.com/Codecademy/gamut/commit/0e49416a19c958874dbbee6ac9d3ba8c40c27c6c))

### [66.4.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.4.1...@codecademy/gamut@66.4.2) (2025-09-22)

**Note:** Version bump only for package @codecademy/gamut

### [66.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.4.0...@codecademy/gamut@66.4.1) (2025-09-15)

**Note:** Version bump only for package @codecademy/gamut

## [66.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.3.1...@codecademy/gamut@66.4.0) (2025-09-12)

### Features

- add abbreviations to SelectDropdown, fixed grouped select + formatting issues ([1f01312](https://github.com/Codecademy/gamut/commit/1f013125d104d24d7b9f9b1fca275a49812ebda0))

### [66.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.3.0...@codecademy/gamut@66.3.1) (2025-09-09)

**Note:** Version bump only for package @codecademy/gamut

## [66.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.2.3...@codecademy/gamut@66.3.0) (2025-09-05)

### Features

- fix Checkbox + Radio color tokens ([3df9da8](https://github.com/Codecademy/gamut/commit/3df9da8377cb517f3bd17a30565259e46ac80a13))

### [66.2.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.2.2...@codecademy/gamut@66.2.3) (2025-09-02)

### Bug Fixes

- **DataGrid:** misc layout fixes and visual bugs ([55f28e9](https://github.com/Codecademy/gamut/commit/55f28e9e719c38eae2755d0bd492fb09e992f005))

### [66.2.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.2.1...@codecademy/gamut@66.2.2) (2025-08-25)

**Note:** Version bump only for package @codecademy/gamut

### [66.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.2.0...@codecademy/gamut@66.2.1) (2025-08-21)

### Bug Fixes

- **MenuItem:** add disabled state ([015f486](https://github.com/Codecademy/gamut/commit/015f48699ab74ca030d5b13e54eb7656bad37969))

## [66.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.1.1...@codecademy/gamut@66.2.0) (2025-08-20)

### Features

- **List, DataTable, DataList, + SystemProps:** add new base container query and List/DataGrid prop ([caae6ac](https://github.com/Codecademy/gamut/commit/caae6acdb9cc1d9a0fea0afd3d9204067fa8764b))

### [66.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.1.0...@codecademy/gamut@66.1.1) (2025-08-20)

**Note:** Version bump only for package @codecademy/gamut

## [66.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.0.11...@codecademy/gamut@66.1.0) (2025-08-14)

### Features

- **Tabs:** Remove manual keyboard activation ([440cde1](https://github.com/Codecademy/gamut/commit/440cde1432c134d614a6fa9566fff82b62e0c1d1))

### [66.0.11](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.0.10...@codecademy/gamut@66.0.11) (2025-08-12)

**Note:** Version bump only for package @codecademy/gamut

### [66.0.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.0.9...@codecademy/gamut@66.0.10) (2025-08-12)

**Note:** Version bump only for package @codecademy/gamut

### [66.0.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.0.8...@codecademy/gamut@66.0.9) (2025-08-08)

**Note:** Version bump only for package @codecademy/gamut

### [66.0.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.0.7...@codecademy/gamut@66.0.8) (2025-08-07)

**Note:** Version bump only for package @codecademy/gamut

### [66.0.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.0.6...@codecademy/gamut@66.0.7) (2025-08-06)

### Bug Fixes

- **Popover:** Add ResizeObserver for text reflow bugs ([6308ae2](https://github.com/Codecademy/gamut/commit/6308ae2e6d186d3244aa81d6e37c19c619a2df09))

### [66.0.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.0.5...@codecademy/gamut@66.0.6) (2025-07-25)

### Bug Fixes

- **PopoverContainer:** Give popover better scroll awareness ([58e7b80](https://github.com/Codecademy/gamut/commit/58e7b809cd59c8251852c1d2ea6ca7b1c4b6ad5b))

### [66.0.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.0.4...@codecademy/gamut@66.0.5) (2025-07-25)

**Note:** Version bump only for package @codecademy/gamut

### [66.0.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.0.3...@codecademy/gamut@66.0.4) (2025-07-24)

### Bug Fixes

- **Pagination:** allow for text variant to render ([b5ab3b5](https://github.com/Codecademy/gamut/commit/b5ab3b5792d64ae4d473a1e4ff257de63351a150))

### [66.0.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.0.2...@codecademy/gamut@66.0.3) (2025-07-22)

**Note:** Version bump only for package @codecademy/gamut

### [66.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.0.1...@codecademy/gamut@66.0.2) (2025-07-21)

### Bug Fixes

- **Shimmer:** make it colormode responsive ([8ee97de](https://github.com/Codecademy/gamut/commit/8ee97deef220670d2972f4cf509ade02b9517eeb))

### [66.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@66.0.0...@codecademy/gamut@66.0.1) (2025-07-17)

**Note:** Version bump only for package @codecademy/gamut

## [66.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@65.1.0...@codecademy/gamut@66.0.0) (2025-07-16)

### ⚠ BREAKING CHANGES

- **List:** Add spacing system props to List & remove deprecated props

### Features

- **List:** Add spacing system props to List & remove deprecated props ([097e9eb](https://github.com/Codecademy/gamut/commit/097e9ebbc0b81f211642372fdbda38aeddfded78))

## [65.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@65.0.1...@codecademy/gamut@65.1.0) (2025-07-11)

### Features

- **Checkbox:** indeterminate checkboxes ([66ab4f7](https://github.com/Codecademy/gamut/commit/66ab4f70592bc58d84aab6f2e2d86be30a0945b5))

### [65.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@65.0.0...@codecademy/gamut@65.0.1) (2025-07-10)

### Bug Fixes

- **PreviewTip:** move text below anchor in previewtip ([001c6da](https://github.com/Codecademy/gamut/commit/001c6da29b35600f6df5b1f12897d5ed5c03dfef))

## [65.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@64.1.5...@codecademy/gamut@65.0.0) (2025-07-08)

### ⚠ BREAKING CHANGES

- **Logo:** Remove logo from gamut

### Code Refactoring

- **Logo:** Remove logo from gamut ([cdc47a2](https://github.com/Codecademy/gamut/commit/cdc47a28062f62ff5c9a9093ae33b580d79c1e2c))

### [64.1.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@64.1.4...@codecademy/gamut@64.1.5) (2025-07-01)

### Bug Fixes

- **Card:** remove extra transition from shadow variant ([57c04a1](https://github.com/Codecademy/gamut/commit/57c04a1bec8bf2b08a2c9e3d542fa82ee6835c19))

### [64.1.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@64.1.3...@codecademy/gamut@64.1.4) (2025-06-17)

**Note:** Version bump only for package @codecademy/gamut

### [64.1.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@64.1.2...@codecademy/gamut@64.1.3) (2025-06-16)

**Note:** Version bump only for package @codecademy/gamut

### [64.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@64.1.1...@codecademy/gamut@64.1.2) (2025-06-12)

**Note:** Version bump only for package @codecademy/gamut

### [64.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@64.1.0...@codecademy/gamut@64.1.1) (2025-06-10)

### Bug Fixes

- **ConnectedFormGroup:** Have screen reader read form input error ([5d86b54](https://github.com/Codecademy/gamut/commit/5d86b543ed0434d707feab7aad9df53d54a729f7))

## [64.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@64.0.3...@codecademy/gamut@64.1.0) (2025-06-10)

### Features

- left/right tooltips ([caaba79](https://github.com/Codecademy/gamut/commit/caaba79f8d1a0de2f4a456d9c9e1609656a9880a))

### [64.0.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@64.0.2...@codecademy/gamut@64.0.3) (2025-06-10)

**Note:** Version bump only for package @codecademy/gamut

### [64.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@64.0.1...@codecademy/gamut@64.0.2) (2025-06-04)

**Note:** Version bump only for package @codecademy/gamut

### [64.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@64.0.0...@codecademy/gamut@64.0.1) (2025-06-04)

**Note:** Version bump only for package @codecademy/gamut

## [64.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@63.1.0...@codecademy/gamut@64.0.0) (2025-06-03)

### ⚠ BREAKING CHANGES

- **Tabs:** Update Tabs to use react aria tabs

### Features

- **Tabs:** Update Tabs to use react aria tabs ([eb87396](https://github.com/Codecademy/gamut/commit/eb87396b21e5e696359c8fb49b3cd2b01609e14a))

## [63.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@63.0.2...@codecademy/gamut@63.1.0) (2025-05-30)

### Features

- **input:** add small size prop ([757d7af](https://github.com/Codecademy/gamut/commit/757d7af1b3abed9f4aef396ad1c2af6c64985b84))

### [63.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@63.0.1...@codecademy/gamut@63.0.2) (2025-05-30)

**Note:** Version bump only for package @codecademy/gamut

### [63.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@63.0.0...@codecademy/gamut@63.0.1) (2025-05-27)

**Note:** Version bump only for package @codecademy/gamut

## [63.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@62.0.7...@codecademy/gamut@63.0.0) (2025-05-21)

### ⚠ BREAKING CHANGES

- **ToolTip:** remove aria-describedby

### Bug Fixes

- **ToolTip:** remove aria-describedby ([1c676f5](https://github.com/Codecademy/gamut/commit/1c676f5b51896cd3703b802c77bff2e6c2d6347f))

### [62.0.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@62.0.6...@codecademy/gamut@62.0.7) (2025-05-16)

**Note:** Version bump only for package @codecademy/gamut

### [62.0.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@62.0.5...@codecademy/gamut@62.0.6) (2025-05-01)

### Bug Fixes

- **coachmark:** provide a default for skipfocustrap ([d2508c9](https://github.com/Codecademy/gamut/commit/d2508c9017e35fd6151302292d862d0d267b289a))

### [62.0.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@62.0.4...@codecademy/gamut@62.0.5) (2025-05-01)

### Bug Fixes

- **SelectDropdown:** align styling of multi selection tags with Tag component ([31484e6](https://github.com/Codecademy/gamut/commit/31484e64023115021dc1b656a2196497ca1ada40))

### [62.0.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@62.0.3...@codecademy/gamut@62.0.4) (2025-04-25)

**Note:** Version bump only for package @codecademy/gamut

### [62.0.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@62.0.2...@codecademy/gamut@62.0.3) (2025-04-25)

**Note:** Version bump only for package @codecademy/gamut

### [62.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@62.0.1...@codecademy/gamut@62.0.2) (2025-04-24)

### Bug Fixes

- **expandable components:** Add/update aria attributes to expandable components ([71fd235](https://github.com/Codecademy/gamut/commit/71fd235132575086fa95403678e001926d8f8f3a))

### [62.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@62.0.0...@codecademy/gamut@62.0.1) (2025-04-21)

### Bug Fixes

- **modal + dialog:** updating aria attributes per a11y team feedback ([36b0fd0](https://github.com/Codecademy/gamut/commit/36b0fd0524aba879d2dee23be589933748acde88))

## [62.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@61.1.2...@codecademy/gamut@62.0.0) (2025-04-21)

### ⚠ BREAKING CHANGES

- **Modal:** add multiview options for back and danger variant

### Features

- **Modal:** add multiview options for back and danger variant ([567dcac](https://github.com/Codecademy/gamut/commit/567dcacf35a7a3bc9e2b6574693d0eebfabff906))

### [61.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@61.1.1...@codecademy/gamut@61.1.2) (2025-04-10)

**Note:** Version bump only for package @codecademy/gamut

### [61.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@61.1.0...@codecademy/gamut@61.1.1) (2025-04-10)

**Note:** Version bump only for package @codecademy/gamut

## [61.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@61.0.0...@codecademy/gamut@61.1.0) (2025-04-08)

### Features

- icon-only menu items + tooltips ([feb84ff](https://github.com/Codecademy/gamut/commit/feb84ff0499837b47248442b8ff59ef1e842841d))

## [61.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@60.1.1...@codecademy/gamut@61.0.0) (2025-04-07)

### ⚠ BREAKING CHANGES

- **Checkbox:** require aria-label when label is ReactNode

### Features

- **Checkbox:** require aria-label when label is ReactNode ([1f628a4](https://github.com/Codecademy/gamut/commit/1f628a40f6df4842a6a1bb12d6447c667aed1a54))
- **DataList:** Update sort control color ([bbea9ff](https://github.com/Codecademy/gamut/commit/bbea9ff8710bc2babded30f21a9ef89bf10a5f65))
- **SelectDropdown:** Update border color ([9b21ff2](https://github.com/Codecademy/gamut/commit/9b21ff21f0bdc225abbf6d1f8efce666e3044eaf))

### [60.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@60.1.0...@codecademy/gamut@60.1.1) (2025-04-04)

### Bug Fixes

- **Tip:** Update InlineTooltip beak border color ([de7ffff](https://github.com/Codecademy/gamut/commit/de7ffffffe7954f9bed022b341ce1be41b9194f1))

## [60.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@60.0.1...@codecademy/gamut@60.1.0) (2025-04-02)

### Features

- **Badge:** add new custom variant to allow styling of background ([8b2f9fd](https://github.com/Codecademy/gamut/commit/8b2f9fd1f8399b7879f20f2d377b37414c72b640))

### [60.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@60.0.0...@codecademy/gamut@60.0.1) (2025-04-01)

**Note:** Version bump only for package @codecademy/gamut

## [60.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.3.1...@codecademy/gamut@60.0.0) (2025-03-31)

### ⚠ BREAKING CHANGES

- **Card + FloatingCard:** changing FloatCard to internal use and refactoring Card

### Code Refactoring

- **Card + FloatingCard:** changing FloatCard to internal use and refactoring Card ([0bb9872](https://github.com/Codecademy/gamut/commit/0bb987253b3fe0201fef375d37ed9460bf941b92))

### [59.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.3.0...@codecademy/gamut@59.3.1) (2025-03-27)

**Note:** Version bump only for package @codecademy/gamut

## [59.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.2.1...@codecademy/gamut@59.3.0) (2025-03-18)

### Features

- **Anchor:** New standard-secondary variant ([91679c2](https://github.com/Codecademy/gamut/commit/91679c2e24498eefeb34ca539506ce3baa19cfc5))

### [59.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.2.0...@codecademy/gamut@59.2.1) (2025-03-13)

### Bug Fixes

- **FeatureShimmer:** Fade out shimmer ([6375a95](https://github.com/Codecademy/gamut/commit/6375a952439b31d14e16a6d3613bdc966f4c0ebd))

## [59.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.1.2...@codecademy/gamut@59.2.0) (2025-03-10)

### Features

- **FeatureShimmer:** New FeatureShimmer component ([6c2b47f](https://github.com/Codecademy/gamut/commit/6c2b47ffc1aa2e147e2b2fdf894da4b24fdd254d))

### [59.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.1.1...@codecademy/gamut@59.1.2) (2025-03-07)

### Bug Fixes

- default to react-player ([85dccc0](https://github.com/Codecademy/gamut/commit/85dccc023e04410102fa28ab9ed6bb87dcf025c0))

### [59.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.1.0...@codecademy/gamut@59.1.1) (2025-03-06)

**Note:** Version bump only for package @codecademy/gamut

## [59.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.0.12...@codecademy/gamut@59.1.0) (2025-03-06)

### Features

- **Video:** Adds Accessible Video Component ([7476fea](https://github.com/Codecademy/gamut/commit/7476feaf7a95452564b613fe1d32f383e453fd5d))

### [59.0.12](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.0.11...@codecademy/gamut@59.0.12) (2025-03-03)

**Note:** Version bump only for package @codecademy/gamut

### [59.0.11](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.0.10...@codecademy/gamut@59.0.11) (2025-02-28)

**Note:** Version bump only for package @codecademy/gamut

### [59.0.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.0.9...@codecademy/gamut@59.0.10) (2025-02-20)

### Bug Fixes

- **Overlay:** updating shroud to be a static color ([f3bebc8](https://github.com/Codecademy/gamut/commit/f3bebc834aa781376ac571b636e155923c486832))

### [59.0.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.0.8...@codecademy/gamut@59.0.9) (2025-02-19)

**Note:** Version bump only for package @codecademy/gamut

### [59.0.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.0.7...@codecademy/gamut@59.0.8) (2025-02-12)

### Bug Fixes

- **Alert:** aria-expanded on the wrong element ([e9a87a1](https://github.com/Codecademy/gamut/commit/e9a87a1878144137bf9c3579f4406501b11af51b))

### [59.0.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.0.6...@codecademy/gamut@59.0.7) (2025-02-12)

**Note:** Version bump only for package @codecademy/gamut

### [59.0.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.0.5...@codecademy/gamut@59.0.6) (2025-02-11)

**Note:** Version bump only for package @codecademy/gamut

### [59.0.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.0.4...@codecademy/gamut@59.0.5) (2025-02-11)

**Note:** Version bump only for package @codecademy/gamut

### [59.0.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.0.3...@codecademy/gamut@59.0.4) (2025-02-10)

**Note:** Version bump only for package @codecademy/gamut

### [59.0.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.0.2...@codecademy/gamut@59.0.3) (2025-02-05)

**Note:** Version bump only for package @codecademy/gamut

### [59.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.0.1...@codecademy/gamut@59.0.2) (2025-02-05)

**Note:** Version bump only for package @codecademy/gamut

### [59.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@59.0.0...@codecademy/gamut@59.0.1) (2025-02-05)

### Bug Fixes

- **ProgressBar:** adds focus outline ([d12d013](https://github.com/Codecademy/gamut/commit/d12d013eeae847678f06e992ac9be20d46fd8be2))

## [59.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@58.0.2...@codecademy/gamut@59.0.0) (2025-02-04)

### ⚠ BREAKING CHANGES

- **Tag:** Creating new Tag variants and removing old variants

### Features

- **Tag:** Creating new Tag variants and removing old variants ([fede875](https://github.com/Codecademy/gamut/commit/fede875ee64ede926f8c65eeae6096ac8a4d8fe1))

### [58.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@58.0.1...@codecademy/gamut@58.0.2) (2025-02-03)

**Note:** Version bump only for package @codecademy/gamut

### [58.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@58.0.0...@codecademy/gamut@58.0.1) (2025-02-03)

**Note:** Version bump only for package @codecademy/gamut

## [58.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.7.4...@codecademy/gamut@58.0.0) (2025-01-31)

### ⚠ BREAKING CHANGES

- **Menu:** updates menu variants and usage guidance

### Features

- **Menu:** updates menu variants and usage guidance ([3b3e1f6](https://github.com/Codecademy/gamut/commit/3b3e1f662f457f9200b1377b095455874d3f7123))

### [57.7.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.7.3...@codecademy/gamut@57.7.4) (2025-01-31)

### Bug Fixes

- **Tip:** Fixes hover gap and click issues with ToolTips and PreviewTips ([84030ff](https://github.com/Codecademy/gamut/commit/84030ff4b4cd1f676a706e8961a4dd95b242445c))

### [57.7.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.7.2...@codecademy/gamut@57.7.3) (2025-01-29)

### Bug Fixes

- DataGrid reformatted to `table` and aria-sort added ([9903099](https://github.com/Codecademy/gamut/commit/99030998cba981215a56ce260c588385f78b398a))

### [57.7.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.7.1...@codecademy/gamut@57.7.2) (2025-01-22)

**Note:** Version bump only for package @codecademy/gamut

### [57.7.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.7.0...@codecademy/gamut@57.7.1) (2025-01-15)

### Bug Fixes

- **FormGroupLabel:** enable screenreaders to read a label's "optional" text ([3b1a3a5](https://github.com/Codecademy/gamut/commit/3b1a3a5f48be3291de25267bb436d0f446f84e8f))

## [57.7.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.6.4...@codecademy/gamut@57.7.0) (2025-01-14)

### Features

- **borderColors:** adding semantic and colormode compatible colors for borderColor ([5e61c28](https://github.com/Codecademy/gamut/commit/5e61c289ce2eec83ef23d83633aca062247f1f61))

### [57.6.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.6.3...@codecademy/gamut@57.6.4) (2025-01-09)

**Note:** Version bump only for package @codecademy/gamut

### [57.6.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.6.2...@codecademy/gamut@57.6.3) (2025-01-06)

**Note:** Version bump only for package @codecademy/gamut

### [57.6.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.6.1...@codecademy/gamut@57.6.2) (2025-01-06)

### Bug Fixes

- **selectdropdown:** fixes tests with fresh git history ([753eaec](https://github.com/Codecademy/gamut/commit/753eaec7f15167b1359a67b25077be94e770dc2d))

### [57.6.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.6.0...@codecademy/gamut@57.6.1) (2024-12-17)

**Note:** Version bump only for package @codecademy/gamut

## [57.6.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.5.2...@codecademy/gamut@57.6.0) (2024-12-13)

### Features

- Storybook 8 Feature Branch ([300ef37](https://github.com/Codecademy/gamut/commit/300ef37da570c8425f7ac1aed52e87392b44fadf))

### [57.5.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.5.1...@codecademy/gamut@57.5.2) (2024-12-03)

**Note:** Version bump only for package @codecademy/gamut

### [57.5.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.5.0...@codecademy/gamut@57.5.1) (2024-11-20)

**Note:** Version bump only for package @codecademy/gamut

## [57.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.4.4...@codecademy/gamut@57.5.0) (2024-11-11)

### Features

- **Icons:** MoneyBackGuarantee ([0e4f27e](https://github.com/Codecademy/gamut/commit/0e4f27e26e20a00dce388dfa127ad7cab2e5671b))

### [57.4.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.4.3...@codecademy/gamut@57.4.4) (2024-11-06)

**Note:** Version bump only for package @codecademy/gamut

### [57.4.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.4.2...@codecademy/gamut@57.4.3) (2024-10-21)

**Note:** Version bump only for package @codecademy/gamut

### [57.4.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.4.1...@codecademy/gamut@57.4.2) (2024-10-16)

### Bug Fixes

- **Alert:** Update alert to be based on component width ([9367531](https://github.com/Codecademy/gamut/commit/936753191363a9e3f822e12d37bb279d9d55ded4))

### [57.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.4.0...@codecademy/gamut@57.4.1) (2024-10-16)

### Bug Fixes

- **Markdown:** filter styles from video ([51e34e4](https://github.com/Codecademy/gamut/commit/51e34e407221feb4ca3bca44f3b9ef0ef0a3d474))

## [57.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.3.3...@codecademy/gamut@57.4.0) (2024-10-15)

### Features

- **Video + Markdown:** update react player + put videos in markdown ([4170f40](https://github.com/Codecademy/gamut/commit/4170f401374295ae0cbbc4f52c1cf612fe1239f8))

### [57.3.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.3.2...@codecademy/gamut@57.3.3) (2024-10-09)

**Note:** Version bump only for package @codecademy/gamut

### [57.3.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.3.1...@codecademy/gamut@57.3.2) (2024-10-07)

### Bug Fixes

- **InfoTip:** background hover ([21686f3](https://github.com/Codecademy/gamut/commit/21686f3cdaaec71fa73cacd559e5afcc4e19ccd4))

### [57.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.3.0...@codecademy/gamut@57.3.1) (2024-10-04)

### Bug Fixes

- **FloatingTip:** fixes delay timeouts for hover + mouseover ([b644cac](https://github.com/Codecademy/gamut/commit/b644cac7b419933e6a20dcab308b050ad2d1d7c0))

## [57.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.2.2...@codecademy/gamut@57.3.0) (2024-10-01)

### Features

- **PreviewTip:** add preview tip ([fc90775](https://github.com/Codecademy/gamut/commit/fc90775bdfead2cc5e9b6dbc36fef3796403a109))

### [57.2.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.2.1...@codecademy/gamut@57.2.2) (2024-09-23)

**Note:** Version bump only for package @codecademy/gamut

### [57.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.2.0...@codecademy/gamut@57.2.1) (2024-09-23)

**Note:** Version bump only for package @codecademy/gamut

## [57.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.1.0...@codecademy/gamut@57.2.0) (2024-09-12)

### Features

- **Button:** Update hover background ([38e2b68](https://github.com/Codecademy/gamut/commit/38e2b68e72af94e2a8bb37323c80dad5443fc92d))

## [57.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@57.0.0...@codecademy/gamut@57.1.0) (2024-09-04)

### Features

- **Flyout:** Add as prop for Flyout title ([6bdc1d6](https://github.com/Codecademy/gamut/commit/6bdc1d65847bff7a313c719b94ee52f530600d6f))

## [57.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@56.3.2...@codecademy/gamut@57.0.0) (2024-08-27)

### ⚠ BREAKING CHANGES

- **BorderRadius token:** Adding a border radius scale

### Features

- **BorderRadius token:** Adding a border radius scale ([915834b](https://github.com/Codecademy/gamut/commit/915834ba3798c5d7be19a57001e8814ebebe7956))

### [56.3.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@56.3.1...@codecademy/gamut@56.3.2) (2024-08-23)

**Note:** Version bump only for package @codecademy/gamut

### [56.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@56.3.0...@codecademy/gamut@56.3.1) (2024-08-19)

### Bug Fixes

- **Disclosure:** remove aria-label ([ad9c44f](https://github.com/Codecademy/gamut/commit/ad9c44ffbad4e2a83311354dd2f13947aaf66b40))

## [56.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@56.2.0...@codecademy/gamut@56.3.0) (2024-08-14)

### Features

- **Flyout:** focus container on open ([c690c32](https://github.com/Codecademy/gamut/commit/c690c32c09ea68082ccc3886514ae460cdae48f3))

## [56.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@56.1.3...@codecademy/gamut@56.2.0) (2024-08-14)

### Features

- **Dialog:** a new optional prop for the close button ([54eaddc](https://github.com/Codecademy/gamut/commit/54eaddc426140d55510ab4a7570be4a2755e6134))

### [56.1.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@56.1.2...@codecademy/gamut@56.1.3) (2024-08-07)

**Note:** Version bump only for package @codecademy/gamut

### [56.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@56.1.1...@codecademy/gamut@56.1.2) (2024-08-05)

### Bug Fixes

- **Drawer,Flyout:** alignment ([3a931d9](https://github.com/Codecademy/gamut/commit/3a931d99e9cf69b409643ff689cec69b39e695a9))

### [56.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@56.1.0...@codecademy/gamut@56.1.1) (2024-08-05)

**Note:** Version bump only for package @codecademy/gamut

## [56.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@56.0.5...@codecademy/gamut@56.1.0) (2024-08-05)

### Features

- **List:** Ordered lists ([db8dd68](https://github.com/Codecademy/gamut/commit/db8dd683029e5a69631d8f91f19c20061b2ac435))

### [56.0.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@56.0.4...@codecademy/gamut@56.0.5) (2024-07-31)

**Note:** Version bump only for package @codecademy/gamut

### [56.0.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@56.0.3...@codecademy/gamut@56.0.4) (2024-07-25)

**Note:** Version bump only for package @codecademy/gamut

### [56.0.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@56.0.2...@codecademy/gamut@56.0.3) (2024-07-24)

### Bug Fixes

- **GridForm:** properly align gridform infotips ([ec08fd8](https://github.com/Codecademy/gamut/commit/ec08fd8647aef12ae65c6829e71446b7f5aacba4))

### [56.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@56.0.1...@codecademy/gamut@56.0.2) (2024-07-23)

### Bug Fixes

- **Modal:** Give Modal programmatic focus instead of close button ([5de79dc](https://github.com/Codecademy/gamut/commit/5de79dc362267d5c66293ef08772db6d1bb7530a))

### [56.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@56.0.0...@codecademy/gamut@56.0.1) (2024-07-22)

### Bug Fixes

- **InfoTip:** fix DOM ordering + tip not being reread ([08e8b6a](https://github.com/Codecademy/gamut/commit/08e8b6ad26b8ea8e84b15a363c4229b21eb7f7ff))

## [56.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.25.3...@codecademy/gamut@56.0.0) (2024-07-16)

### ⚠ BREAKING CHANGES

- Remove `ButtonDeprecated`, `ButtonDeprecatedBase` and `InputStepper`

### Miscellaneous Chores

- Remove `ButtonDeprecated`, `ButtonDeprecatedBase` and `InputStepper` ([9425567](https://github.com/Codecademy/gamut/commit/942556773e7df3b7d0d44429f06d5819589d0231))

### [55.25.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.25.2...@codecademy/gamut@55.25.3) (2024-07-08)

### Bug Fixes

- **Alert:** height and alignment ([fae2fb7](https://github.com/Codecademy/gamut/commit/fae2fb7bd2ba84e4faf916c35fff6160c854f05d))

### [55.25.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.25.1...@codecademy/gamut@55.25.2) (2024-07-08)

### Bug Fixes

- **Radio:** add infotip type to radio fields ([19cb620](https://github.com/Codecademy/gamut/commit/19cb620b334b80786ee5707c7258a8cc759a228c))

### [55.25.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.25.0...@codecademy/gamut@55.25.1) (2024-07-01)

### Bug Fixes

- **Radio:** infotip prop ([f7f1aa6](https://github.com/Codecademy/gamut/commit/f7f1aa64fd2ad5986119710b795c3aafd1cc564c))

## [55.25.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.24.0...@codecademy/gamut@55.25.0) (2024-06-26)

### Features

- **IconButton:** aria-describedby override ([ca12c0b](https://github.com/Codecademy/gamut/commit/ca12c0bd063df52c7dae215731b6333591348ced))

## [55.24.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.23.0...@codecademy/gamut@55.24.0) (2024-06-26)

### Features

- **Disclosure:** creating an Disclosure component ([a45825f](https://github.com/Codecademy/gamut/commit/a45825fbe343db9c66d29fe5359508a4099a5479))

## [55.23.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.22.6...@codecademy/gamut@55.23.0) (2024-06-25)

### Features

- **Anchor:** Add icon to Anchor ([8d32f85](https://github.com/Codecademy/gamut/commit/8d32f859f569543b4548af3441698f40fc6131ca))

### [55.22.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.22.5...@codecademy/gamut@55.22.6) (2024-06-24)

**Note:** Version bump only for package @codecademy/gamut

### [55.22.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.22.4...@codecademy/gamut@55.22.5) (2024-06-21)

**Note:** Version bump only for package @codecademy/gamut

### [55.22.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.22.3...@codecademy/gamut@55.22.4) (2024-06-17)

### Bug Fixes

- Use child selector for li in markdown ([#2888](https://github.com/Codecademy/gamut/issues/2888)) ([5790726](https://github.com/Codecademy/gamut/commit/57907268f548b2b99b9904926503ff4ed531d843))

### [55.22.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.22.2...@codecademy/gamut@55.22.3) (2024-06-12)

**Note:** Version bump only for package @codecademy/gamut

### [55.22.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.22.1...@codecademy/gamut@55.22.2) (2024-06-12)

**Note:** Version bump only for package @codecademy/gamut

### [55.22.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.22.0...@codecademy/gamut@55.22.1) (2024-06-10)

**Note:** Version bump only for package @codecademy/gamut

## [55.22.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.21.2...@codecademy/gamut@55.22.0) (2024-06-07)

### Features

- **Modal:** add large size option to Modal ([a5f97f9](https://github.com/Codecademy/gamut/commit/a5f97f94a90c576348698dd8154ff164d5c20508))

### [55.21.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.21.1...@codecademy/gamut@55.21.2) (2024-06-05)

**Note:** Version bump only for package @codecademy/gamut

### [55.21.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.21.0...@codecademy/gamut@55.21.1) (2024-05-30)

**Note:** Version bump only for package @codecademy/gamut

## [55.21.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.20.0...@codecademy/gamut@55.21.0) (2024-05-29)

### Features

- **Form + GridForm:** Add actual required optional + required form text ([e712b44](https://github.com/Codecademy/gamut/commit/e712b4476554a7816ba556fe5482ad0451ebde33))

## [55.20.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.19.1...@codecademy/gamut@55.20.0) (2024-05-22)

### Features

- **badge:** adding `leading-icon` to badge ([ce73c59](https://github.com/Codecademy/gamut/commit/ce73c594265f8678ddd2e9bc56118b8be6d91706))

### [55.19.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.19.0...@codecademy/gamut@55.19.1) (2024-05-13)

### Bug Fixes

- **Button:** remove button as default role ([3a66628](https://github.com/Codecademy/gamut/commit/3a66628f372f65f4a09a730365944ac88b782f0f))

## [55.19.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.18.1...@codecademy/gamut@55.19.0) (2024-05-02)

### Features

- **SelectDropdown:** updated aria-live to be assertive and added aria-selected attribute to SelectDropdown ([7733904](https://github.com/Codecademy/gamut/commit/7733904899c0cc3d599a2bc508bcd05f81382ead))

### [55.18.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.18.0...@codecademy/gamut@55.18.1) (2024-05-01)

### Performance Improvements

- Cherry-pick Lodash imports for smaller bundles ([0ee58af](https://github.com/Codecademy/gamut/commit/0ee58afe79297a6213e87453271391375fde8568))

## [55.18.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.17.6...@codecademy/gamut@55.18.0) (2024-05-01)

### Features

- **SelectDropdown:** Add checkmark to selected option ([d953291](https://github.com/Codecademy/gamut/commit/d953291a5e8147beda25397c6aee188becefbdbd))

### [55.17.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.17.5...@codecademy/gamut@55.17.6) (2024-04-25)

### Bug Fixes

- **Icons:** remove default title ([7ac11a1](https://github.com/Codecademy/gamut/commit/7ac11a1e233b4bc9bc5ca9deb8cf04e8b0928f88))

### [55.17.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.17.4...@codecademy/gamut@55.17.5) (2024-04-24)

**Note:** Version bump only for package @codecademy/gamut

### [55.17.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.17.3...@codecademy/gamut@55.17.4) (2024-04-18)

**Note:** Version bump only for package @codecademy/gamut

### [55.17.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.17.2...@codecademy/gamut@55.17.3) (2024-04-16)

**Note:** Version bump only for package @codecademy/gamut

### [55.17.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.17.1...@codecademy/gamut@55.17.2) (2024-04-15)

**Note:** Version bump only for package @codecademy/gamut

### [55.17.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.17.0...@codecademy/gamut@55.17.1) (2024-04-15)

**Note:** Version bump only for package @codecademy/gamut

## [55.17.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.16.1...@codecademy/gamut@55.17.0) (2024-04-11)

### Features

- **Icons:** Add DiscordIcon and GaugeDashboardIcon ([075e370](https://github.com/Codecademy/gamut/commit/075e370e212e9b88bd8ac9858073b7d83ff3402e))

### [55.16.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.16.0...@codecademy/gamut@55.16.1) (2024-04-08)

### Bug Fixes

- **Alert:** padding issue when no dismiss button ([8232a19](https://github.com/Codecademy/gamut/commit/8232a1948ab967f21fcf35f9e932f0fd12d9a19a))

## [55.16.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.15.0...@codecademy/gamut@55.16.0) (2024-04-04)

### Features

- **ToolTip:** New + Improved ([6aaf2f8](https://github.com/Codecademy/gamut/commit/6aaf2f8f82edb9c5b88a06e2dd4e39f2510da506))

## [55.15.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.14.5...@codecademy/gamut@55.15.0) (2024-04-04)

### Features

- **List:** add overflow prop ([2ebd754](https://github.com/Codecademy/gamut/commit/2ebd7549828e017e9f1250d22d90d858aa41ff77))

### [55.14.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.14.4...@codecademy/gamut@55.14.5) (2024-04-03)

### Bug Fixes

- **storybook:** fix storybook bug with connectedform story ([344cd8b](https://github.com/Codecademy/gamut/commit/344cd8b125a145ccfdc38dc6f0ac5bf2036027d3))

### [55.14.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.14.3...@codecademy/gamut@55.14.4) (2024-04-02)

### Bug Fixes

- **HiddenText:** updated status to deprecated ([ba04142](https://github.com/Codecademy/gamut/commit/ba04142b6645ad461189b8f9ea4c991fb599f10e))

### [55.14.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.14.2...@codecademy/gamut@55.14.3) (2024-03-29)

### Bug Fixes

- Color Mode BoxShadow for cards ([bd84e2b](https://github.com/Codecademy/gamut/commit/bd84e2b518403b7d94f70f00cd22ec927e63f15e))

### [55.14.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.14.1...@codecademy/gamut@55.14.2) (2024-03-21)

**Note:** Version bump only for package @codecademy/gamut

### [55.14.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.14.0...@codecademy/gamut@55.14.1) (2024-03-18)

### Bug Fixes

- **MenuItem:** outline styles blocking clickTarget ([4bce850](https://github.com/Codecademy/gamut/commit/4bce850857428074bcde9321a9fbc82fb9c3c4b2))

## [55.14.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.13.6...@codecademy/gamut@55.14.0) (2024-03-15)

### Features

- **ProgressBar:** adds flat prop to progressBar ([df8f6f6](https://github.com/Codecademy/gamut/commit/df8f6f6c0a3e87f2c61a817f4849afb3b5044350))

### [55.13.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.13.5...@codecademy/gamut@55.13.6) (2024-03-11)

**Note:** Version bump only for package @codecademy/gamut

### [55.13.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.13.4...@codecademy/gamut@55.13.5) (2024-03-06)

**Note:** Version bump only for package @codecademy/gamut

### [55.13.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.13.3...@codecademy/gamut@55.13.4) (2024-03-01)

### Bug Fixes

- maintain open state when hovering over 'floating' tooltip content ([cde4828](https://github.com/Codecademy/gamut/commit/cde48283dac4b6a994cf3529bceef5aafcb759f1))

### [55.13.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.13.2...@codecademy/gamut@55.13.3) (2024-02-29)

**Note:** Version bump only for package @codecademy/gamut

### [55.13.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.13.1...@codecademy/gamut@55.13.2) (2024-02-26)

**Note:** Version bump only for package @codecademy/gamut

### [55.13.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.13.0...@codecademy/gamut@55.13.1) (2024-02-21)

**Note:** Version bump only for package @codecademy/gamut

## [55.13.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.12.3...@codecademy/gamut@55.13.0) (2024-02-14)

### Features

- **Buttons:** Leading + trailing icons ([5209b31](https://github.com/Codecademy/gamut/commit/5209b31e84909d476d44ced7989496dd666259bc))

### [55.12.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.12.2...@codecademy/gamut@55.12.3) (2024-02-07)

### Bug Fixes

- **Alert:** href error ([93ee979](https://github.com/Codecademy/gamut/commit/93ee97916002becd36a1043f2ff68f5adf3251a4))

### [55.12.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.12.1...@codecademy/gamut@55.12.2) (2024-02-07)

### Bug Fixes

- **Button:** button typing issues ([4eefddf](https://github.com/Codecademy/gamut/commit/4eefddf31fc9729d4bc9795de9b657839eff1bca))

### [55.12.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.12.0...@codecademy/gamut@55.12.1) (2024-02-07)

**Note:** Version bump only for package @codecademy/gamut

## [55.12.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.11.0...@codecademy/gamut@55.12.0) (2024-01-26)

### Features

- **Menu:** add optional menu role ([f3efc3f](https://github.com/Codecademy/gamut/commit/f3efc3f9406bcca68efc549e8c3cf68de091d259))

## [55.11.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.10.11...@codecademy/gamut@55.11.0) (2024-01-24)

### Features

- **Alert:** wrap button under text + remove truncation on smaller screensizes ([0f9fb69](https://github.com/Codecademy/gamut/commit/0f9fb6989b9b3ad43844ea463f13d102e7c46577))

### [55.10.11](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.10.10...@codecademy/gamut@55.10.11) (2024-01-11)

**Note:** Version bump only for package @codecademy/gamut

### [55.10.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.10.9...@codecademy/gamut@55.10.10) (2024-01-10)

**Note:** Version bump only for package @codecademy/gamut

### [55.10.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.10.8...@codecademy/gamut@55.10.9) (2024-01-05)

**Note:** Version bump only for package @codecademy/gamut

### [55.10.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.10.7...@codecademy/gamut@55.10.8) (2023-12-13)

**Note:** Version bump only for package @codecademy/gamut

### [55.10.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.10.6...@codecademy/gamut@55.10.7) (2023-12-06)

**Note:** Version bump only for package @codecademy/gamut

### [55.10.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.10.5...@codecademy/gamut@55.10.6) (2023-11-30)

**Note:** Version bump only for package @codecademy/gamut

### [55.10.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.10.4...@codecademy/gamut@55.10.5) (2023-11-30)

### Bug Fixes

- **Badge:** color of secondary badges ([a9b41ba](https://github.com/Codecademy/gamut/commit/a9b41ba7e17c6a309e09067506ddc2a7ebdc7f44))

### [55.10.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.10.3...@codecademy/gamut@55.10.4) (2023-11-27)

**Note:** Version bump only for package @codecademy/gamut

### [55.10.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.10.2...@codecademy/gamut@55.10.3) (2023-11-27)

**Note:** Version bump only for package @codecademy/gamut

### [55.10.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.10.1...@codecademy/gamut@55.10.2) (2023-11-09)

**Note:** Version bump only for package @codecademy/gamut

### [55.10.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.10.0...@codecademy/gamut@55.10.1) (2023-11-09)

**Note:** Version bump only for package @codecademy/gamut

## [55.10.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.9.2...@codecademy/gamut@55.10.0) (2023-11-08)

### Features

- **Button:** add large size ([5e0a811](https://github.com/Codecademy/gamut/commit/5e0a811e10ce3a9e6180719de23e778d4f461b45))

### [55.9.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.9.1...@codecademy/gamut@55.9.2) (2023-11-07)

**Note:** Version bump only for package @codecademy/gamut

### [55.9.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.9.0...@codecademy/gamut@55.9.1) (2023-11-06)

**Note:** Version bump only for package @codecademy/gamut

## [55.9.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.8.5...@codecademy/gamut@55.9.0) (2023-11-02)

### Features

- add listStyle props to Box and Column ([77d2f13](https://github.com/Codecademy/gamut/commit/77d2f138ae5dccf465be0f414b372b8d7bc0d917))

### [55.8.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.8.4...@codecademy/gamut@55.8.5) (2023-10-31)

**Note:** Version bump only for package @codecademy/gamut

### [55.8.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.8.3...@codecademy/gamut@55.8.4) (2023-10-30)

**Note:** Version bump only for package @codecademy/gamut

### [55.8.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.8.2...@codecademy/gamut@55.8.3) (2023-10-30)

**Note:** Version bump only for package @codecademy/gamut

### [55.8.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.8.1...@codecademy/gamut@55.8.2) (2023-10-24)

**Note:** Version bump only for package @codecademy/gamut

### [55.8.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.8.0...@codecademy/gamut@55.8.1) (2023-10-13)

**Note:** Version bump only for package @codecademy/gamut

## [55.8.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.7.5...@codecademy/gamut@55.8.0) (2023-10-11)

### Features

- **Anchor:** bold standard ([bc91c3a](https://github.com/Codecademy/gamut/commit/bc91c3a31b08b28f9337f25e7d371cf159185661))

### [55.7.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.7.4...@codecademy/gamut@55.7.5) (2023-10-10)

**Note:** Version bump only for package @codecademy/gamut

### [55.7.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.7.3...@codecademy/gamut@55.7.4) (2023-10-10)

### Bug Fixes

- **MenuItem_Anchor_tooltipTarget:** Focus state fixes ([28ccb9d](https://github.com/Codecademy/gamut/commit/28ccb9d552e856d2d9440d6a96e733806f7d3a86))

### [55.7.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.7.2...@codecademy/gamut@55.7.3) (2023-10-05)

**Note:** Version bump only for package @codecademy/gamut

### [55.7.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.7.1...@codecademy/gamut@55.7.2) (2023-10-03)

### Bug Fixes

- **Toggle:** add border to dark mode circle ([ac407ff](https://github.com/Codecademy/gamut/commit/ac407ff145a7270b96257a666cedc919a054aed8))

### [55.7.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.7.0...@codecademy/gamut@55.7.1) (2023-09-27)

**Note:** Version bump only for package @codecademy/gamut

## [55.7.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.6.2...@codecademy/gamut@55.7.0) (2023-09-27)

### Features

- Rename accordion to deprecated ([80ba1dc](https://github.com/Codecademy/gamut/commit/80ba1dc1c2265e50bb81efbc63ba0fe090302d88))

### [55.6.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.6.1...@codecademy/gamut@55.6.2) (2023-09-27)

### Bug Fixes

- **Input:** use activatedStyle from props when value is provided ([59d4513](https://github.com/Codecademy/gamut/commit/59d4513aa9345aec550f75f8a51a38a4e08bb74e))

### [55.6.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.6.0...@codecademy/gamut@55.6.1) (2023-09-25)

**Note:** Version bump only for package @codecademy/gamut

## [55.6.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.5.0...@codecademy/gamut@55.6.0) (2023-09-25)

### Features

- **Tooltip:** add aria-described by to floating tooltip ([6caabd8](https://github.com/Codecademy/gamut/commit/6caabd8969ef3d4b32d3d25ecc86490be25b1eca))

## [55.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.4.2...@codecademy/gamut@55.5.0) (2023-09-21)

### Features

- **GridFormTextArea:** add rows to text-area field ([9742130](https://github.com/Codecademy/gamut/commit/9742130e097acf5e2e947bda6baed9d9cb8ad9e7))

### [55.4.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.4.1...@codecademy/gamut@55.4.2) (2023-09-14)

**Note:** Version bump only for package @codecademy/gamut

### [55.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.4.0...@codecademy/gamut@55.4.1) (2023-09-13)

**Note:** Version bump only for package @codecademy/gamut

## [55.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.3.1...@codecademy/gamut@55.4.0) (2023-09-11)

### Features

- **Markdown:** Allow overrides in Markdown without passing skipDefaultOverrides ([1ce6487](https://github.com/Codecademy/gamut/commit/1ce6487a9b50590f2c3bcb6f629ea90d5e02c32b))

### [55.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.3.0...@codecademy/gamut@55.3.1) (2023-08-21)

**Note:** Version bump only for package @codecademy/gamut

## [55.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.2.2...@codecademy/gamut@55.3.0) (2023-08-07)

### Features

- **RadialProgress:** updated with option to render outline around progress indicator ([442a6aa](https://github.com/Codecademy/gamut/commit/442a6aa6b38e512eaaa988a00cb2ccedcc6caf73))

### [55.2.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.2.1...@codecademy/gamut@55.2.2) (2023-08-04)

### Bug Fixes

- Refactor Shimmer styles for SWC compatibility ([735dd81](https://github.com/Codecademy/gamut/commit/735dd81ea213c386b522856f4e18658bceef88ed))

### [55.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.2.0...@codecademy/gamut@55.2.1) (2023-08-02)

**Note:** Version bump only for package @codecademy/gamut

## [55.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.1.14...@codecademy/gamut@55.2.0) (2023-08-01)

### Features

- **Modal:** adding aria-live as a prop to ModalContainer ([e5d9543](https://github.com/Codecademy/gamut/commit/e5d9543b76c921293b554efbb30c1cd82d71630c))

### [55.1.14](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.1.13...@codecademy/gamut@55.1.14) (2023-07-28)

**Note:** Version bump only for package @codecademy/gamut

### [55.1.13](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.1.12...@codecademy/gamut@55.1.13) (2023-07-27)

**Note:** Version bump only for package @codecademy/gamut

### [55.1.12](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.1.11...@codecademy/gamut@55.1.12) (2023-07-20)

**Note:** Version bump only for package @codecademy/gamut

### [55.1.11](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.1.10...@codecademy/gamut@55.1.11) (2023-07-13)

**Note:** Version bump only for package @codecademy/gamut

### [55.1.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.1.9...@codecademy/gamut@55.1.10) (2023-07-12)

### Bug Fixes

- **MenuItem:** add active state to screenreader ([a957b86](https://github.com/Codecademy/gamut/commit/a957b866766cca94c5c922b03cdcccd86dfa8738))

### [55.1.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.1.8...@codecademy/gamut@55.1.9) (2023-07-12)

**Note:** Version bump only for package @codecademy/gamut

### [55.1.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.1.7...@codecademy/gamut@55.1.8) (2023-07-05)

### Bug Fixes

- **Popover:** move position with target when in scroll container ([184c8d4](https://github.com/Codecademy/gamut/commit/184c8d4eb4bb2dc852aa96b257eb948fc15501d6))

### [55.1.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.1.6...@codecademy/gamut@55.1.7) (2023-06-21)

**Note:** Version bump only for package @codecademy/gamut

### [55.1.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.1.5...@codecademy/gamut@55.1.6) (2023-05-31)

**Note:** Version bump only for package @codecademy/gamut

### [55.1.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.1.4...@codecademy/gamut@55.1.5) (2023-05-31)

**Note:** Version bump only for package @codecademy/gamut

### [55.1.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.1.3...@codecademy/gamut@55.1.4) (2023-05-30)

### Bug Fixes

- added aria-live to SubmitButton component to annouce loading state ([b6d52c3](https://github.com/Codecademy/gamut/commit/b6d52c3ac77fdffa0096fea890801fa5c4a79e99))

### [55.1.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.1.2...@codecademy/gamut@55.1.3) (2023-05-25)

**Note:** Version bump only for package @codecademy/gamut

### [55.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.1.1...@codecademy/gamut@55.1.2) (2023-05-24)

**Note:** Version bump only for package @codecademy/gamut

### [55.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.1.0...@codecademy/gamut@55.1.1) (2023-05-23)

### Bug Fixes

- **ModalView:** fix onRequestClose type ([718ec33](https://github.com/Codecademy/gamut/commit/718ec3373a260348719196daabac021f24e04681))

## [55.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.0.1...@codecademy/gamut@55.1.0) (2023-05-19)

### Features

- **Modal + Dialog:** add image prop to modal ([adb60c4](https://github.com/Codecademy/gamut/commit/adb60c49b18b0ac25038f97f468b0ea9a3b62522))

### [55.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@55.0.0...@codecademy/gamut@55.0.1) (2023-05-19)

**Note:** Version bump only for package @codecademy/gamut

## [55.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@54.1.0...@codecademy/gamut@55.0.0) (2023-05-16)

### ⚠ BREAKING CHANGES

- **GridForm:** Update section break

### Features

- **GridForm:** Update section break ([9a82549](https://github.com/Codecademy/gamut/commit/9a8254982bcbbf641c809740e1fa2ff86b66d6fd))

## [54.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@54.0.0...@codecademy/gamut@54.1.0) (2023-05-16)

### Features

- **Popover:** Creating a center beak for Popover ([e97df14](https://github.com/Codecademy/gamut/commit/e97df14a11adfe57953550c24d64a30c8a8ebf6d))

## [54.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@53.2.0...@codecademy/gamut@54.0.0) (2023-05-16)

### ⚠ BREAKING CHANGES

- **ProgressBar:** add border to yellow variant and use color mode

### Features

- **ProgressBar:** add border to yellow variant and use color mode ([46421f7](https://github.com/Codecademy/gamut/commit/46421f750f8d2323c22a366e0345a869decfa4c5))

## [53.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@53.1.2...@codecademy/gamut@53.2.0) (2023-05-02)

### Features

- **Popover:** allow passing container ref into popover ([ac82195](https://github.com/Codecademy/gamut/commit/ac821953136b1d2b5f5421b3218c5d5c17f10f0c))

### [53.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@53.1.1...@codecademy/gamut@53.1.2) (2023-04-20)

**Note:** Version bump only for package @codecademy/gamut

### [53.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@53.1.0...@codecademy/gamut@53.1.1) (2023-04-14)

**Note:** Version bump only for package @codecademy/gamut

## [53.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@53.0.3...@codecademy/gamut@53.1.0) (2023-04-14)

### Features

- **Alert:** Add subtle light and dark variants to inline alerts ([37aa3a8](https://github.com/Codecademy/gamut/commit/37aa3a85ace90261ada31ff5470e6823bd72f9a2))

### [53.0.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@53.0.2...@codecademy/gamut@53.0.3) (2023-04-10)

### Bug Fixes

- Resolve sass division warnings ([#2701](https://github.com/Codecademy/gamut/issues/2701)) ([65ea2b2](https://github.com/Codecademy/gamut/commit/65ea2b2b2c1d29f5afa3438f13b2b89a9c306596))

### [53.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@53.0.1...@codecademy/gamut@53.0.2) (2023-03-29)

### Bug Fixes

- order of operations for color-brightness function ([108f331](https://github.com/Codecademy/gamut/commit/108f3310a54059c5a2e08e839ffbf012a850d11a))

### [53.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@53.0.0...@codecademy/gamut@53.0.1) (2023-03-27)

**Note:** Version bump only for package @codecademy/gamut

## [53.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@52.2.1...@codecademy/gamut@53.0.0) (2023-03-20)

### ⚠ BREAKING CHANGES

- **ColorMode:** add new navy weights

### Features

- **ColorMode:** add new navy weights ([4babb66](https://github.com/Codecademy/gamut/commit/4babb66348b8c64457e0df6765df1376be880140))

### [52.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@52.2.0...@codecademy/gamut@52.2.1) (2023-03-20)

### Bug Fixes

- **GridForm:** cancel + submit button ([14244a8](https://github.com/Codecademy/gamut/commit/14244a8490ff71fa9e78338a331252176befe953))

## [52.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@52.1.2...@codecademy/gamut@52.2.0) (2023-03-15)

### Features

- **GlobalHeader:** Enterprise view ([0d7551b](https://github.com/Codecademy/gamut/commit/0d7551bad700b5f89d851350257041b36ead2b3c))

### [52.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@52.1.1...@codecademy/gamut@52.1.2) (2023-03-14)

### Bug Fixes

- storybook for shimmer + spinner stories now in a single folder ([12ecf7b](https://github.com/Codecademy/gamut/commit/12ecf7bbaad5c68a8862c0d2aa1335773861dfd9))

### [52.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@52.1.0...@codecademy/gamut@52.1.1) (2023-03-14)

### Bug Fixes

- **TabButton:** fixes focus outline on tabs ([f5808d8](https://github.com/Codecademy/gamut/commit/f5808d844a62075056060de61362f63b3681a24b))

## [52.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@52.0.8...@codecademy/gamut@52.1.0) (2023-03-07)

### Features

- **PlanCard:** Adds PlanCard ([0160d3e](https://github.com/Codecademy/gamut/commit/0160d3e8f3a70cda9cdb0058cd60f82a6e56656b))

### [52.0.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@52.0.7...@codecademy/gamut@52.0.8) (2023-03-03)

**Note:** Version bump only for package @codecademy/gamut

### [52.0.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@52.0.6...@codecademy/gamut@52.0.7) (2023-03-03)

**Note:** Version bump only for package @codecademy/gamut

### [52.0.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@52.0.5...@codecademy/gamut@52.0.6) (2023-02-16)

**Note:** Version bump only for package @codecademy/gamut

### [52.0.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@52.0.4...@codecademy/gamut@52.0.5) (2023-02-09)

### Bug Fixes

- React 18 updates for hydration warnings ([d7f8829](https://github.com/Codecademy/gamut/commit/d7f88297d640c05d624318cddf5fe67601f5bfac))

### [52.0.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@52.0.3...@codecademy/gamut@52.0.4) (2023-02-09)

**Note:** Version bump only for package @codecademy/gamut

### [52.0.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@52.0.2...@codecademy/gamut@52.0.3) (2023-02-09)

### Bug Fixes

- React 18 react-player compatibility ([5ec107c](https://github.com/Codecademy/gamut/commit/5ec107c802886550ac16f355d92d9e71e6c3b0ba))

### [52.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@52.0.1...@codecademy/gamut@52.0.2) (2023-02-06)

**Note:** Version bump only for package @codecademy/gamut

### [52.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@52.0.0...@codecademy/gamut@52.0.1) (2023-02-03)

### Bug Fixes

- **GridFormSubmit:** delete `fill` GridFormSubmit + fix `stretch` GridForm submit ([5032467](https://github.com/Codecademy/gamut/commit/503246754cfb48622292c2256ae93e645a70bb6d))

## [52.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.7.3...@codecademy/gamut@52.0.0) (2023-01-19)

### ⚠ BREAKING CHANGES

- Support React 18 [WEB-2055]

### Miscellaneous Chores

- Support React 18 [WEB-2055] ([89d6b22](https://github.com/Codecademy/gamut/commit/89d6b224831dd62d7bcd9a424142eaab02232a00))

### [51.7.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.7.2...@codecademy/gamut@51.7.3) (2023-01-09)

**Note:** Version bump only for package @codecademy/gamut

### [51.7.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.7.1...@codecademy/gamut@51.7.2) (2023-01-09)

### Bug Fixes

- **SelectDropDown:** fix option voice over announcement bug ([6abcfe7](https://github.com/Codecademy/gamut/commit/6abcfe7fd976694586bc4aeefcfd648c6165e05b))

### [51.7.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.7.0...@codecademy/gamut@51.7.1) (2023-01-06)

**Note:** Version bump only for package @codecademy/gamut

## [51.7.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.6.2...@codecademy/gamut@51.7.0) (2023-01-04)

### Features

- **FormGroupLabel, GridForm:** assorted embedded user-form features ([5528b76](https://github.com/Codecademy/gamut/commit/5528b7632021988bedd96fdbbf2654f009d764e0))

### [51.6.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.6.1...@codecademy/gamut@51.6.2) (2022-12-16)

### Bug Fixes

- **Flyout:** move background color to fix overflow ([de5b8ca](https://github.com/Codecademy/gamut/commit/de5b8ca22ade5e5d9313e92dba3345bddea26bfb))

### [51.6.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.6.0...@codecademy/gamut@51.6.1) (2022-12-16)

**Note:** Version bump only for package @codecademy/gamut

## [51.6.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.5.2...@codecademy/gamut@51.6.0) (2022-12-15)

### Features

- **Flyout:** Added optional background prop ([#2627](https://github.com/Codecademy/gamut/issues/2627)) ([ad14636](https://github.com/Codecademy/gamut/commit/ad14636cd35831bb661d6351ed605b4dc25a4930))

### [51.5.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.5.1...@codecademy/gamut@51.5.2) (2022-12-06)

### Bug Fixes

- **Checkbox:** increase contrast and fix VO for checkbox labels in fi… ([60cb532](https://github.com/Codecademy/gamut/commit/60cb5328e6d1537488662a7112ca863ea2320ba4))

### [51.5.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.5.0...@codecademy/gamut@51.5.1) (2022-12-06)

**Note:** Version bump only for package @codecademy/gamut

## [51.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.4.6...@codecademy/gamut@51.5.0) (2022-12-02)

### Features

- **Toaster:** Use current color mode in `Toaster` ([f0615d5](https://github.com/Codecademy/gamut/commit/f0615d52f2489f748da43ff2a22becb2a1409126)), closes [#2430](https://github.com/Codecademy/gamut/issues/2430)

### [51.4.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.4.5...@codecademy/gamut@51.4.6) (2022-11-29)

**Note:** Version bump only for package @codecademy/gamut

### [51.4.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.4.4...@codecademy/gamut@51.4.5) (2022-11-29)

### Bug Fixes

- **SelectDropdown:** fix remove + remove all buttons + medium sizing change bug for `multiple` variant ([3e181ea](https://github.com/Codecademy/gamut/commit/3e181ea93708d00a3495968e5afe3da619b22ebd))

### [51.4.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.4.3...@codecademy/gamut@51.4.4) (2022-11-22)

**Note:** Version bump only for package @codecademy/gamut

### [51.4.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.4.2...@codecademy/gamut@51.4.3) (2022-11-17)

### Reverts

- upgrades to auto-id and react-use ([ffa2c87](https://github.com/Codecademy/gamut/commit/ffa2c8736bd6a069f28d6bc11338acbd49cfd9b7))

### [51.4.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.4.1...@codecademy/gamut@51.4.2) (2022-11-17)

**Note:** Version bump only for package @codecademy/gamut

### [51.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.4.0...@codecademy/gamut@51.4.1) (2022-11-15)

**Note:** Version bump only for package @codecademy/gamut

## [51.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.3.1...@codecademy/gamut@51.4.0) (2022-11-14)

### Features

- **Card:** Have outline shadow variant to inherit variant color ([5f18683](https://github.com/Codecademy/gamut/commit/5f186835cbe286dbca7fa75c52efc54991aa9940))

### [51.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.3.0...@codecademy/gamut@51.3.1) (2022-11-02)

**Note:** Version bump only for package @codecademy/gamut

## [51.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.2.1...@codecademy/gamut@51.3.0) (2022-11-02)

### Features

- **Card:** Add outline shadow variant ([199805b](https://github.com/Codecademy/gamut/commit/199805b92bce1f4637d25b2ec4cc9aa50661baad))

### [51.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.2.0...@codecademy/gamut@51.2.1) (2022-11-01)

**Note:** Version bump only for package @codecademy/gamut

## [51.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.1.2...@codecademy/gamut@51.2.0) (2022-11-01)

### Features

- **Toggle:** allow react node for labels ([bab3aaa](https://github.com/Codecademy/gamut/commit/bab3aaaac31ca398490f805d44f5d12fe4e68dac))

### [51.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.1.1...@codecademy/gamut@51.1.2) (2022-10-31)

**Note:** Version bump only for package @codecademy/gamut

### [51.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.1.0...@codecademy/gamut@51.1.1) (2022-10-31)

### Bug Fixes

- **MenuItem:** fixes focus outlines and onClick support ([6fe141f](https://github.com/Codecademy/gamut/commit/6fe141f1250bcaabb3887a30e110b98b1c8c7af8))

## [51.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.0.1...@codecademy/gamut@51.1.0) (2022-10-26)

### Features

- **SelectDropdown:** Add search icon to SelectDropdown based on isSearchable ([ac02a2b](https://github.com/Codecademy/gamut/commit/ac02a2b77b7b4d9df4be4d2a71a73d1716b242be))

### [51.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@51.0.0...@codecademy/gamut@51.0.1) (2022-10-25)

**Note:** Version bump only for package @codecademy/gamut

## [51.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.10.0...@codecademy/gamut@51.0.0) (2022-10-20)

### ⚠ BREAKING CHANGES

- **Container:** Remove `Container`

### Miscellaneous Chores

- **Container:** Remove `Container` ([9508eab](https://github.com/Codecademy/gamut/commit/9508eabbf66bd193e2057ebe795154fdd6ec96c1))

## [50.10.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.9.0...@codecademy/gamut@50.10.0) (2022-10-19)

### Features

- **SelectDropdown:** make multi value look like tag ([5e45750](https://github.com/Codecademy/gamut/commit/5e457500f9c880a726e0d60fbab790cd4ecbc383))

## [50.9.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.8.1...@codecademy/gamut@50.9.0) (2022-10-14)

### Features

- **Toggle:** Set toggle as type button when set as button ([1635a21](https://github.com/Codecademy/gamut/commit/1635a2185c54e8530efeb3eebc8f86fc00d1a4d9))

### [50.8.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.8.0...@codecademy/gamut@50.8.1) (2022-10-06)

**Note:** Version bump only for package @codecademy/gamut

## [50.8.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.7.1...@codecademy/gamut@50.8.0) (2022-10-05)

### Features

- **Selectdropdown:** Add subtitle, rightlabel, disabled, and divider options ([1a1b9b6](https://github.com/Codecademy/gamut/commit/1a1b9b6b510ebac183be092c15f36091b1b462c2))

### [50.7.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.7.0...@codecademy/gamut@50.7.1) (2022-10-04)

**Note:** Version bump only for package @codecademy/gamut

## [50.7.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.6.6...@codecademy/gamut@50.7.0) (2022-10-03)

### Features

- **Markdown:** add indentation to details ([8aded87](https://github.com/Codecademy/gamut/commit/8aded876a22b906838675ba88a7060174b99d531))

### [50.6.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.6.5...@codecademy/gamut@50.6.6) (2022-09-22)

**Note:** Version bump only for package @codecademy/gamut

### [50.6.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.6.4...@codecademy/gamut@50.6.5) (2022-09-14)

**Note:** Version bump only for package @codecademy/gamut

### [50.6.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.6.3...@codecademy/gamut@50.6.4) (2022-09-12)

**Note:** Version bump only for package @codecademy/gamut

### [50.6.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.6.2...@codecademy/gamut@50.6.3) (2022-09-08)

### Bug Fixes

- **AccordionRow, ListRow:** remove incorrect aria-expanded ([f347777](https://github.com/Codecademy/gamut/commit/f3477779899ba45ed2d9758a478397aea498928e))

### [50.6.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.6.1...@codecademy/gamut@50.6.2) (2022-09-06)

**Note:** Version bump only for package @codecademy/gamut

### [50.6.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.6.0...@codecademy/gamut@50.6.1) (2022-08-31)

### Bug Fixes

- **useDebouncedField:** fixing helpers logic ([0273258](https://github.com/Codecademy/gamut/commit/0273258e3c3fb2cb4d63d50aa1e67efac5bef0cd))

## [50.6.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.5.4...@codecademy/gamut@50.6.0) (2022-08-29)

### Features

- **Modal:** change overlay shroud opacity and make modals use dark by default ([#2499](https://github.com/Codecademy/gamut/issues/2499)) ([74e9301](https://github.com/Codecademy/gamut/commit/74e93010035c430bec921108d20ae27bd833bc01))

### [50.5.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.5.3...@codecademy/gamut@50.5.4) (2022-08-29)

**Note:** Version bump only for package @codecademy/gamut

### [50.5.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.5.2...@codecademy/gamut@50.5.3) (2022-08-25)

**Note:** Version bump only for package @codecademy/gamut

### [50.5.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.5.1...@codecademy/gamut@50.5.2) (2022-08-25)

### Bug Fixes

- **useDebouncedField:** Exporting dirtying key, fixing re-dirty on watch key change, adding `shouldDirtyOnChange` arg ([9625b35](https://github.com/Codecademy/gamut/commit/9625b359411d87bd1819c4aaf3b96ed226193b88))

### [50.5.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.5.0...@codecademy/gamut@50.5.1) (2022-08-24)

### Bug Fixes

- **Tooltip:** fix useLayoutEffect ssr warning ([9377266](https://github.com/Codecademy/gamut/commit/9377266a116b7e2cbee4712729ac0a75a93d042c))

## [50.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.4.3...@codecademy/gamut@50.5.0) (2022-08-24)

### Features

- **ConnectedForm:** pass onError prop through to react-hook-form ([07973a3](https://github.com/Codecademy/gamut/commit/07973a37cd7074ebf2520cb6dbc20fdd601c07f0))

### [50.4.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.4.2...@codecademy/gamut@50.4.3) (2022-08-23)

**Note:** Version bump only for package @codecademy/gamut

### [50.4.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.4.1...@codecademy/gamut@50.4.2) (2022-08-22)

**Note:** Version bump only for package @codecademy/gamut

### [50.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.4.0...@codecademy/gamut@50.4.1) (2022-08-19)

**Note:** Version bump only for package @codecademy/gamut

## [50.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.3.0...@codecademy/gamut@50.4.0) (2022-08-19)

### Features

- **List:** add breakpoint prop and variants ([67b36cf](https://github.com/Codecademy/gamut/commit/67b36cff375c533e2ad2eb3c124c6daac2f4776f))

## [50.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.2.0...@codecademy/gamut@50.3.0) (2022-08-17)

### Features

- **MobileBookmarks:** Add support for mobile screen window pane ([6ff2636](https://github.com/Codecademy/gamut/commit/6ff2636675efbaeeb76c7d0f5652cded2299615d))

## [50.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.1.4...@codecademy/gamut@50.2.0) (2022-08-11)

### Features

- **ConnectedForm:** forward ref to html form element in ConnectedForm and Form ([e90150f](https://github.com/Codecademy/gamut/commit/e90150f19732bdf71bf6c8997319e7257448b5ff))

### [50.1.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.1.3...@codecademy/gamut@50.1.4) (2022-08-10)

### Bug Fixes

- **tooltip:** floating tooltip ([04ca678](https://github.com/Codecademy/gamut/commit/04ca6786f1831164bd0c6ba22690a59604915c6f))

### [50.1.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.1.2...@codecademy/gamut@50.1.3) (2022-08-10)

**Note:** Version bump only for package @codecademy/gamut

### [50.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.1.1...@codecademy/gamut@50.1.2) (2022-08-09)

**Note:** Version bump only for package @codecademy/gamut

### [50.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.1.0...@codecademy/gamut@50.1.1) (2022-08-04)

**Note:** Version bump only for package @codecademy/gamut

## [50.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@50.0.0...@codecademy/gamut@50.1.0) (2022-08-04)

### Features

- **Markdown:** render MarkdownCheckboxes ([87a36ff](https://github.com/Codecademy/gamut/commit/87a36ff10fd862e86be8184d1e9bd3cd563ad46e))

## [50.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@49.1.1...@codecademy/gamut@50.0.0) (2022-08-02)

### ⚠ BREAKING CHANGES

- **Truncate:** Remove `Truncate`

### Miscellaneous Chores

- **Truncate:** Remove `Truncate` ([5c0812d](https://github.com/Codecademy/gamut/commit/5c0812d80d7c16f3d0ae555cd260fb2100474a10))

### [49.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@49.1.0...@codecademy/gamut@49.1.1) (2022-08-01)

**Note:** Version bump only for package @codecademy/gamut

## [49.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@49.0.1...@codecademy/gamut@49.1.0) (2022-07-29)

### Features

- **ConnectedInput:** Creating a "debounced" ConnectedInput component ([1e8b8c0](https://github.com/Codecademy/gamut/commit/1e8b8c01b7bb8848fb8d3ee3d73c26238840b220))

### [49.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@49.0.0...@codecademy/gamut@49.0.1) (2022-07-29)

**Note:** Version bump only for package @codecademy/gamut

## [49.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@48.4.0...@codecademy/gamut@49.0.0) (2022-07-27)

### ⚠ BREAKING CHANGES

- **Text:** highlighted text

### Features

- **Text:** highlighted text ([4b1d299](https://github.com/Codecademy/gamut/commit/4b1d2995267e90fe21cb7934598f140963fd4780))

## [48.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@48.3.0...@codecademy/gamut@48.4.0) (2022-07-27)

### Features

- **Badge:** add navy stroke variant ([8e3df04](https://github.com/Codecademy/gamut/commit/8e3df04d6a0dbafe5037036bfdbebca22fa344ac))

## [48.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@48.2.1...@codecademy/gamut@48.3.0) (2022-07-20)

### Features

- **Modal:** create TwoScreenModal variant ([6290cb9](https://github.com/Codecademy/gamut/commit/6290cb94297ff1d861b598ef368acced13008d83))

### [48.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@48.2.0...@codecademy/gamut@48.2.1) (2022-07-19)

**Note:** Version bump only for package @codecademy/gamut

## [48.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@48.1.0...@codecademy/gamut@48.2.0) (2022-07-18)

### Features

- **Tag:** add Tag component ([10e5b11](https://github.com/Codecademy/gamut/commit/10e5b11e2f807478cfb838525c300efcd4be38d4))

## [48.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@48.0.6...@codecademy/gamut@48.1.0) (2022-07-15)

### Features

- **Tooltip:** Add tooltip placements ([8bb047c](https://github.com/Codecademy/gamut/commit/8bb047c61f783b919b04b7c0cc08c5e88fbed00b))

### [48.0.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@48.0.5...@codecademy/gamut@48.0.6) (2022-06-27)

**Note:** Version bump only for package @codecademy/gamut

### [48.0.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@48.0.4...@codecademy/gamut@48.0.5) (2022-06-23)

**Note:** Version bump only for package @codecademy/gamut

### [48.0.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@48.0.3...@codecademy/gamut@48.0.4) (2022-06-22)

### Bug Fixes

- allow FloatingCard wrapper to have layout modified ([bbb8c74](https://github.com/Codecademy/gamut/commit/bbb8c742c8a1e6e4bd512b816a1b6b5d0281c9f4))

### [48.0.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@48.0.2...@codecademy/gamut@48.0.3) (2022-06-16)

### Bug Fixes

- **Modal:** add aria-live polite ([bbbd6b8](https://github.com/Codecademy/gamut/commit/bbbd6b872d3f195774ad0ab4564f54ee4a41a870))

### [48.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@48.0.1...@codecademy/gamut@48.0.2) (2022-06-16)

### Bug Fixes

- **ListRow:** remove double onClick call ([b48d16e](https://github.com/Codecademy/gamut/commit/b48d16efff2dd80468f9b8146d672d0d85dc6c14))

### [48.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@48.0.0...@codecademy/gamut@48.0.1) (2022-06-13)

### Bug Fixes

- TabNavLink not semantically a tab ([ee91094](https://github.com/Codecademy/gamut/commit/ee9109463663143e9926c225dbbf1d170ac62c61))

## [48.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@47.4.0...@codecademy/gamut@48.0.0) (2022-06-08)

### ⚠ BREAKING CHANGES

- move components to proper repositories

### Miscellaneous Chores

- move components to proper repositories ([3f68e23](https://github.com/Codecademy/gamut/commit/3f68e234aeb0ce4fcdfe61ccf9c13302d314d01c))

## [47.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@47.3.4...@codecademy/gamut@47.4.0) (2022-06-07)

### Features

- **GridForm:** re-read errors on submit ([ff0d003](https://github.com/Codecademy/gamut/commit/ff0d003b0a8aae501eb0d336f06886a965f0468e))

### [47.3.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@47.3.3...@codecademy/gamut@47.3.4) (2022-06-06)

**Note:** Version bump only for package @codecademy/gamut

### [47.3.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@47.3.2...@codecademy/gamut@47.3.3) (2022-05-24)

**Note:** Version bump only for package @codecademy/gamut

### [47.3.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@47.3.1...@codecademy/gamut@47.3.2) (2022-05-17)

**Note:** Version bump only for package @codecademy/gamut

### [47.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@47.3.0...@codecademy/gamut@47.3.1) (2022-05-16)

**Note:** Version bump only for package @codecademy/gamut

## [47.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@47.2.1...@codecademy/gamut@47.3.0) (2022-05-12)

### Features

- **Tab:** add block variant ([e7fca17](https://github.com/Codecademy/gamut/commit/e7fca17b7a4abef1c1ecc0e51292c99ecb39ff43))

### [47.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@47.2.0...@codecademy/gamut@47.2.1) (2022-05-10)

**Note:** Version bump only for package @codecademy/gamut

## [47.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@47.1.1...@codecademy/gamut@47.2.0) (2022-05-09)

### Features

- **DataTable + DataGrid:** hideSelectAll, scrollToTopOnUpdate, conditional horizontal scroll shadow, headers overlap fix, docs update ([eb23cbe](https://github.com/Codecademy/gamut/commit/eb23cbe0dd3d12c77aa73f718d27a09fc4e417c1))

### [47.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@47.1.0...@codecademy/gamut@47.1.1) (2022-05-03)

### Bug Fixes

- **Pagination:** fix bad setState call in controlled pagination ([51bdf6d](https://github.com/Codecademy/gamut/commit/51bdf6d22ce1633045ecadcc2f80adb5d24607cb))

## [47.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@47.0.1...@codecademy/gamut@47.1.0) (2022-04-29)

### Features

- **Test:** isolate body output markdown ([ebbd62f](https://github.com/Codecademy/gamut/commit/ebbd62f780e7fcf833f9b6316f098fe3f042e865))

### [47.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@47.0.0...@codecademy/gamut@47.0.1) (2022-04-26)

### Bug Fixes

- **Pagination:** fix totalPages ([#2328](https://github.com/Codecademy/gamut/issues/2328)) ([bf8e610](https://github.com/Codecademy/gamut/commit/bf8e610169439f7a8052b278d1e4a479f7d8bc0a))

## [47.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@46.1.4...@codecademy/gamut@47.0.0) (2022-04-26)

### ⚠ BREAKING CHANGES

- **Toggle:** colors, labels, + elements

### Features

- **Toggle:** colors, labels, + elements ([2fc160d](https://github.com/Codecademy/gamut/commit/2fc160dae06b718622c14041027a8517f89ac2c4))

### [46.1.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@46.1.3...@codecademy/gamut@46.1.4) (2022-04-25)

**Note:** Version bump only for package @codecademy/gamut

### [46.1.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@46.1.2...@codecademy/gamut@46.1.3) (2022-04-21)

**Note:** Version bump only for package @codecademy/gamut

### [46.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@46.1.1...@codecademy/gamut@46.1.2) (2022-04-15)

### Bug Fixes

- **Alert:** Remove unused alert type ([3c3658f](https://github.com/Codecademy/gamut/commit/3c3658f166268a3eca7c2146463dd40209e4d6c1))

### [46.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@46.1.0...@codecademy/gamut@46.1.1) (2022-04-13)

**Note:** Version bump only for package @codecademy/gamut

## [46.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@46.0.2...@codecademy/gamut@46.1.0) (2022-04-05)

### Features

- **ConnectedForm:** Exports clearErrors from rhf ([48c2edc](https://github.com/Codecademy/gamut/commit/48c2edc07c80e9254207dbefa1b657904e6259c9))

### [46.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@46.0.1...@codecademy/gamut@46.0.2) (2022-03-29)

**Note:** Version bump only for package @codecademy/gamut

### [46.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@46.0.0...@codecademy/gamut@46.0.1) (2022-03-25)

**Note:** Version bump only for package @codecademy/gamut

## [46.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@45.4.0...@codecademy/gamut@46.0.0) (2022-03-25)

### ⚠ BREAKING CHANGES

- **eslint-plugin-gamut:** gamut eslint-pkg + add no .scss / themed rules

### Features

- **eslint-plugin-gamut:** gamut eslint-pkg + add no .scss / themed rules ([4be6d9d](https://github.com/Codecademy/gamut/commit/4be6d9ddfbebb8b588f671c5f665d94a5e429384))

## [45.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@45.3.0...@codecademy/gamut@45.4.0) (2022-03-24)

### Features

- **List:** add overflowHidden prop to List ([c798c41](https://github.com/Codecademy/gamut/commit/c798c4180a152e784d9df0f0f1df20ca33787a7b))

## [45.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@45.2.1...@codecademy/gamut@45.3.0) (2022-03-22)

### Features

- **Alert:** Add Notice + Feature variants to inline Alert ([972b890](https://github.com/Codecademy/gamut/commit/972b8900bf6f8e2f325bce47c536723cad65c489))

### [45.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@45.2.0...@codecademy/gamut@45.2.1) (2022-03-15)

**Note:** Version bump only for package @codecademy/gamut

## [45.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@45.1.3...@codecademy/gamut@45.2.0) (2022-03-15)

### Features

- **FormValues:** adding form type ([46dc9d9](https://github.com/Codecademy/gamut/commit/46dc9d9ebbc8525d8946a2106c8e66e5efeaa4a4))

### [45.1.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@45.1.2...@codecademy/gamut@45.1.3) (2022-03-11)

### Bug Fixes

- Allow links with no href in Markdown ([ea48d36](https://github.com/Codecademy/gamut/commit/ea48d369058eb9d52fae15deb3e619196019d786))

### [45.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@45.1.1...@codecademy/gamut@45.1.2) (2022-03-10)

**Note:** Version bump only for package @codecademy/gamut

### [45.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@45.1.0...@codecademy/gamut@45.1.1) (2022-03-10)

### Bug Fixes

- Markdown Updates ([02e79f9](https://github.com/Codecademy/gamut/commit/02e79f9961535d3a1c40e440b8580c132dee9ef1))

## [45.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@45.0.2...@codecademy/gamut@45.1.0) (2022-03-10)

### Features

- **MenuItem:** add rel to MenuItem anchor type ([6d32743](https://github.com/Codecademy/gamut/commit/6d3274311c7e09c2f6f331fc5b731a32eb14bf35))

### [45.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@45.0.1...@codecademy/gamut@45.0.2) (2022-03-08)

**Note:** Version bump only for package @codecademy/gamut

### [45.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@45.0.0...@codecademy/gamut@45.0.1) (2022-03-08)

**Note:** Version bump only for package @codecademy/gamut

## [45.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@44.7.1...@codecademy/gamut@45.0.0) (2022-03-03)

### ⚠ BREAKING CHANGES

- **ConnectedForm:** update react-hook-form to v7

### Features

- **ConnectedForm:** update react-hook-form to v7 ([b7671a6](https://github.com/Codecademy/gamut/commit/b7671a6c4fbf295c58e50c95179574b5ef1c9f6c))

### [44.7.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@44.7.0...@codecademy/gamut@44.7.1) (2022-02-28)

### Bug Fixes

- **Pagination:** aria-hidden added for hidden buttons ([61746ab](https://github.com/Codecademy/gamut/commit/61746ab22d33a4f723944e9a4e8efbd471b12478))

## [44.7.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@44.6.1...@codecademy/gamut@44.7.0) (2022-02-25)

### Features

- **List:** allow access to `plain` variant + extend focus styles to focus-within ([b1751c6](https://github.com/Codecademy/gamut/commit/b1751c6104f90bdb2ff7213a8b10fb2e42261f4d))

### [44.6.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@44.6.0...@codecademy/gamut@44.6.1) (2022-02-18)

**Note:** Version bump only for package @codecademy/gamut

## [44.6.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@44.5.2...@codecademy/gamut@44.6.0) (2022-02-16)

### Features

- Basic implementation of styling in multi-select SelectDropdown ([16c8d83](https://github.com/Codecademy/gamut/commit/16c8d83584b01244da065bc2e1e466391c5237a3))

### [44.5.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@44.5.1...@codecademy/gamut@44.5.2) (2022-02-08)

### Bug Fixes

- DataGrid respects `emptyMessage` props now ([dc5e5a0](https://github.com/Codecademy/gamut/commit/dc5e5a0736ed0466666b96741fa775ce05d89825))

### [44.5.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@44.5.0...@codecademy/gamut@44.5.1) (2022-02-08)

### Bug Fixes

- Markdown details element styles ([5aa71ad](https://github.com/Codecademy/gamut/commit/5aa71ad077bfaf17c3ee154d1a25bb130fdc66d5))

## [44.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@44.4.0...@codecademy/gamut@44.5.0) (2022-02-04)

### Features

- (MenuLink) Allows for link to open in new window ([901d1ef](https://github.com/Codecademy/gamut/commit/901d1ef3cdba69b8a7ee8fc237dd20c9994e65ed))

## [44.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@44.3.2...@codecademy/gamut@44.4.0) (2022-02-04)

### Features

- **Pagination:** controlled pagination ([9601492](https://github.com/Codecademy/gamut/commit/960149259c14ce6dd02368025cb4ad0d8f7db990))

### [44.3.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@44.3.1...@codecademy/gamut@44.3.2) (2022-02-04)

### Bug Fixes

- Passing id to react-select ([d95f092](https://github.com/Codecademy/gamut/commit/d95f092e84da221f6d473e4a614072da4028b22f))

### [44.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@44.3.0...@codecademy/gamut@44.3.1) (2022-02-03)

### Bug Fixes

- Right Align TableHeaders when Justify-Right ([cb27d7d](https://github.com/Codecademy/gamut/commit/cb27d7d2900300258e1ef21bd433c9a5d46eff23))

## [44.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@44.2.3...@codecademy/gamut@44.3.0) (2022-02-02)

### Features

- **Pagination:** add pagination component ([5016301](https://github.com/Codecademy/gamut/commit/50163013e66f18769542a3aeef07781afae08f8b))

### [44.2.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@44.2.2...@codecademy/gamut@44.2.3) (2022-02-02)

### Bug Fixes

- **SelectDropdown:** fixed isSearchable prop ([f4edba1](https://github.com/Codecademy/gamut/commit/f4edba1e145ef572357a6e54a56dfedd66e5a3fc))

### [44.2.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@44.2.1...@codecademy/gamut@44.2.2) (2022-02-01)

**Note:** Version bump only for package @codecademy/gamut

### [44.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@44.2.0...@codecademy/gamut@44.2.1) (2022-01-31)

### Bug Fixes

- **GlobalHeader:** Regression fixes ([1667861](https://github.com/Codecademy/gamut/commit/1667861ffe6e50d70aa4a5fe5ac6da003d277d7f))

## [44.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@44.1.0...@codecademy/gamut@44.2.0) (2022-01-28)

### Features

- **Modal:** add optional headingLevel prop ([4972272](https://github.com/Codecademy/gamut/commit/497227203d3f82e8c59105b48a6d69a9ac88fa03))

## [44.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@44.0.1...@codecademy/gamut@44.1.0) (2022-01-27)

### Features

- Allowing overflow in DataTable ([86f00f1](https://github.com/Codecademy/gamut/commit/86f00f12b7b4f86d3e261e8c608f908129e7ea7c))

### [44.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@44.0.0...@codecademy/gamut@44.0.1) (2022-01-26)

### Bug Fixes

- **Form:** remove noSelect from form radios ([a067d84](https://github.com/Codecademy/gamut/commit/a067d8453ff485adae7ba0bee689be39f0f1be6b))

## [44.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@43.1.2...@codecademy/gamut@44.0.0) (2022-01-25)

### ⚠ BREAKING CHANGES

- bumped React to 17

### Features

- bumped React to 17 ([c074ecb](https://github.com/Codecademy/gamut/commit/c074ecbfa026ed8e37cf41e874d345574a46e5e4))

### [43.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@43.1.1...@codecademy/gamut@43.1.2) (2022-01-24)

**Note:** Version bump only for package @codecademy/gamut

### [43.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@43.1.0...@codecademy/gamut@43.1.1) (2022-01-21)

### Bug Fixes

- **SectionBreak, AvatarChooser:** accessibility improvements, use roles & aria-live ([34d612f](https://github.com/Codecademy/gamut/commit/34d612fcc997b70f59e99768597936ea54606b94))

## [43.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@43.0.0...@codecademy/gamut@43.1.0) (2022-01-14)

### Features

- (SelectDropdown multi select) Allow value to override internal state ([44e0a43](https://github.com/Codecademy/gamut/commit/44e0a43345fb59156ed917074ea1f05ef23020ed))

## [43.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@42.3.0...@codecademy/gamut@43.0.0) (2022-01-13)

### ⚠ BREAKING CHANGES

- **Text:** update truncation in Text component

### Features

- **Text:** update truncation in Text component ([43e948c](https://github.com/Codecademy/gamut/commit/43e948cd307bba56dd2d5db76c53a8e529d74e8c))

## [42.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@42.2.1...@codecademy/gamut@42.3.0) (2022-01-07)

### Features

- **DataTable:** prop comments ([101e241](https://github.com/Codecademy/gamut/commit/101e241c181260a3b85e14cc9028fbc1e9d5f1dc))

### Bug Fixes

- **GlobalHeader:** Accessibility & Tests Fix ([ba8e643](https://github.com/Codecademy/gamut/commit/ba8e643f2c50ae1bea1ca8036b1ef8bf8a2daa9b))

### [42.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@42.2.0...@codecademy/gamut@42.2.1) (2021-12-17)

### Bug Fixes

- **List:** pass id to containing wrapper for List element ([9a4fc4b](https://github.com/Codecademy/gamut/commit/9a4fc4b990b002d16b25491a848cc4afb1cde083))

## [42.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@42.1.2...@codecademy/gamut@42.2.0) (2021-12-16)

### Features

- **GlobalHeader:** Accessible GlobalHeader! ([9467629](https://github.com/Codecademy/gamut/commit/946762989c41c9356d784fb5b14ddce6054bb51f))

### [42.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@42.1.1...@codecademy/gamut@42.1.2) (2021-12-15)

### Bug Fixes

- fix index prop forwarding for Tabs component ([371f062](https://github.com/Codecademy/gamut/commit/371f0629e50aed79758450ea7184e53c7454774b))

### [42.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@42.1.0...@codecademy/gamut@42.1.1) (2021-12-14)

**Note:** Version bump only for package @codecademy/gamut

## [42.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@42.0.0...@codecademy/gamut@42.1.0) (2021-12-13)

### Features

- **NotificationItem:** add notification image for cohorts ([3632379](https://github.com/Codecademy/gamut/commit/36323793bc22a27d3a865f3fd2599dfeb66bf2eb))

## [42.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@41.1.0...@codecademy/gamut@42.0.0) (2021-12-10)

### ⚠ BREAKING CHANGES

- New Tabs

### Features

- New Tabs ([0b10bde](https://github.com/Codecademy/gamut/commit/0b10bdee5ee4493df3857b5756c27049320f362a))

## [41.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@41.0.0...@codecademy/gamut@41.1.0) (2021-12-10)

### Features

- **ConnectedForm:** new ConnectedForm component + useConnectedForm hook ([902b82e](https://github.com/Codecademy/gamut/commit/902b82e94cff563e3dacdd759a24e26be8bb7eaa))

## [41.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@40.5.3...@codecademy/gamut@41.0.0) (2021-12-08)

### ⚠ BREAKING CHANGES

- **Badges:** color + size variants

### Features

- **Badges:** color + size variants ([1651e6c](https://github.com/Codecademy/gamut/commit/1651e6c0e46c8d57272df29138091af660be33ce))

### [40.5.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@40.5.2...@codecademy/gamut@40.5.3) (2021-12-07)

**Note:** Version bump only for package @codecademy/gamut

### [40.5.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@40.5.1...@codecademy/gamut@40.5.2) (2021-11-30)

**Note:** Version bump only for package @codecademy/gamut

### [40.5.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@40.5.0...@codecademy/gamut@40.5.1) (2021-11-30)

### Bug Fixes

- **DataGrid/DataTable:** text align bug ([89ae2ad](https://github.com/Codecademy/gamut/commit/89ae2ad92bd1a61047092e3a8322f908c45a8584))

## [40.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@40.4.1...@codecademy/gamut@40.5.0) (2021-11-29)

### Features

- Add multi-select to select dropdown ([0ce809a](https://github.com/Codecademy/gamut/commit/0ce809a2363559c566de044943cff76be5b886e2))

### [40.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@40.4.0...@codecademy/gamut@40.4.1) (2021-11-23)

**Note:** Version bump only for package @codecademy/gamut

## [40.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@40.3.3...@codecademy/gamut@40.4.0) (2021-11-22)

### Features

- **Menu:** tweak nav variant + add nav condensed example ([7eb8bfe](https://github.com/Codecademy/gamut/commit/7eb8bfea279e0ebdd2b84f215a08876ee6e596fc))

### [40.3.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@40.3.2...@codecademy/gamut@40.3.3) (2021-11-17)

### Bug Fixes

- **ListRow:** add expandedRowAriaLabel prop to ListRow ([50d8dce](https://github.com/Codecademy/gamut/commit/50d8dce7bc5cc194d30427c44dd35d7d540a4458))

### [40.3.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@40.3.1...@codecademy/gamut@40.3.2) (2021-11-15)

**Note:** Version bump only for package @codecademy/gamut

### [40.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@40.3.0...@codecademy/gamut@40.3.1) (2021-11-10)

### Bug Fixes

- **List:** add block type to private list prop type ([d43e7ba](https://github.com/Codecademy/gamut/commit/d43e7ba02e774947ee1e7d3dd1dfcd04fd8b776c))

## [40.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@40.2.0...@codecademy/gamut@40.3.0) (2021-11-10)

### Features

- Expandable List Row, Accessibility Tweaks, Rotation Animation ([213bf21](https://github.com/Codecademy/gamut/commit/213bf214f7e7ce8964f3e0c96c931ba045c01667))

## [40.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@40.1.2...@codecademy/gamut@40.2.0) (2021-11-08)

### Features

- **DataTable:** Sort header click target + hover styles ([1504608](https://github.com/Codecademy/gamut/commit/1504608bfbcda68580e99362b87229d0af98e006))

### [40.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@40.1.1...@codecademy/gamut@40.1.2) (2021-11-08)

### Bug Fixes

- **button base:** dont set href if disabled is true ([593a7e8](https://github.com/Codecademy/gamut/commit/593a7e8a84c40e779ee304ea98759d8daa65ad40))

### [40.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@40.1.0...@codecademy/gamut@40.1.1) (2021-11-05)

### Bug Fixes

- **DataGrid/Table:** DataGrid/Table fixes ([1a46168](https://github.com/Codecademy/gamut/commit/1a4616822939ddb20ce860300a13794914989da4))

## [40.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@40.0.0...@codecademy/gamut@40.1.0) (2021-11-05)

### Features

- **DataGrid:** default empty loading state ([7c6a1a8](https://github.com/Codecademy/gamut/commit/7c6a1a8b7fc0d4a40bd821b57d1bce1d4136e4a8))

## [40.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@39.1.1...@codecademy/gamut@40.0.0) (2021-11-01)

### ⚠ BREAKING CHANGES

- bumped framer-motion to v4

### Miscellaneous Chores

- bumped framer-motion to v4 ([7590c77](https://github.com/Codecademy/gamut/commit/7590c77ecc01381fcd4a19ec8b2c73b792c9d960))

### [39.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@39.1.0...@codecademy/gamut@39.1.1) (2021-10-29)

### Bug Fixes

- **ProgressBar:** fix progress bar pattern ([60e02b2](https://github.com/Codecademy/gamut/commit/60e02b2b1c8bd757e6842826b8f02bdc51d648ce))

## [39.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@39.0.2...@codecademy/gamut@39.1.0) (2021-10-28)

### Features

- **GlobalPage:** add banner to global page ([44724e8](https://github.com/Codecademy/gamut/commit/44724e80016be619ebc926b8f0ec507e76c7812e))

### [39.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@39.0.1...@codecademy/gamut@39.0.2) (2021-10-28)

### Bug Fixes

- make video component more accessible ([ef3bd4b](https://github.com/Codecademy/gamut/commit/ef3bd4b565adb2b460fb5268cfa994db625d2d27))

### [39.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@39.0.0...@codecademy/gamut@39.0.1) (2021-10-27)

**Note:** Version bump only for package @codecademy/gamut

## [39.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.3.7...@codecademy/gamut@39.0.0) (2021-10-26)

### ⚠ BREAKING CHANGES

- **Pattern:** remove name-based Pattern component
- **Card:** Add color mode to card
- **GridForm:** remove business button
- **progress bar:** reduces size of large variant, creates xl for old size
- release -kit-4.7
- **Modal:** Deprecating Modal component
- add new dot Pattern and rename old dots to checker
- auto-centered ToolTips (#1614)
- **NotificationList:** Replaced old NotificationList & NotificationListItem w/ upgraded components
- converted ToolTip to Emotion (#1409)
- **ContentContainer:** update responsive padding
- **Card:** Animation Fixes and Gamut migration
- **Alert:** New Visual Identity Alert [GM-119]
- **Banner:** Banner new visual identity [GM-123]
- progress bar theme => variant
- converted ToolTip to Emotion (#1357)
- bumped ESLint packages to latest and added recommended & Jest linting
- **Alert:** open cta in new tab by default (#1350)
- **Toggle:** refactor to emotion and add focus styles
- replace VisualTheme enum with string type union (#1166)
- used Emotion for Anchor
- deprecate Button and ButtonBase (#1069)
- Swapped default font family to Apercu (#935)
- Added import/no-default-export to ESLint config (#929)
- **Gamut:** Enable Emotion (#917)
- **Accordion:** Decoupled AccordionArea and AccordionButton (#889)
- **Icons:** Streamline Icon Set Full [GM-30] (#838)
- **GridForm:** Simplified GridForm labels to allow React.ReactNode or be hidden (#844)
- Strict TypeScript with react-hook-form@6 (#852)
- **Gamut:** Added text-decoration: underline to Markdown links (#793)
- Refactor Modal and Overlay components [GM-24] (#806)
- **Typography:** Heading Primitives and reconfigured responsive styles (#722)
- moved Logo atom to brand-components (#718)
- **Gamut:** removed deprecated primary, blue, red, and yellow button colors (#714)
- **Gamut:** removed easily replaceable deprecated swatches- colors (#717)
- reorganized stories into Atomic Design and TypeScript (#695)
- Changes the path of all files in gamut from the root to a `dist` folder.

This means all imports that formerly pointed to the root:

```
import Button from '@codecademy/gamut/Button'
```

now need to include the dist folder:

```
import Button from '@codecademy/gamut/dist/Button'
```

or, preferably, import the named export instead:

```
import { Button } from '@codecademy/gamut'
```

### Features

- added data-testid for GlobalPage's PageWrapper ([6e593b8](https://github.com/Codecademy/gamut/commit/6e593b87380e06ef4a8d8c9b0b36cd92cd0ca0ee))
- Lists & Tables GM-372 ([3c32f8a](https://github.com/Codecademy/gamut/commit/3c32f8ac4396e29182a0e6b72f754cfd835063e7))
- **Accordion:** Accordion alignment: 'large' size; no outline in plain ([#870](https://github.com/Codecademy/gamut/issues/870)) ([97bb12a](https://github.com/Codecademy/gamut/commit/97bb12a8c7fd45a4d87bc25ed03c7d6510bd60f5))
- **BetaSticker:** Add beta sticker ([531c96a](https://github.com/Codecademy/gamut/commit/531c96a443c53e9d887aaaf937516c1778d677dd))
- **Buttons:** Color + Structure Redux [GM-237] ([#1809](https://github.com/Codecademy/gamut/issues/1809)) ([698aa2a](https://github.com/Codecademy/gamut/commit/698aa2a184e59e32821c58686ac133cb043c8f65))
- **PageAlerts:** porting PageAlerts from Portal-App ([6087481](https://github.com/Codecademy/gamut/commit/60874815803fb8263fc88639047698580c38fcae))
- **PopoverContainer:** Decoupled Positioning Logic [GM-222] ([0aa3d67](https://github.com/Codecademy/gamut/commit/0aa3d677f0358df65e3c46adaac6a95d39d9639b))
- Toaster ([cdf6ed2](https://github.com/Codecademy/gamut/commit/cdf6ed27c40d8a7c98bfee62b83ead456c48fd0f))
- **Alert:** open cta in new tab by default ([#1350](https://github.com/Codecademy/gamut/issues/1350)) ([854cfd1](https://github.com/Codecademy/gamut/commit/854cfd1e98e6d2392fcac3fb925a38384f3a4d41)), closes [#1330](https://github.com/Codecademy/gamut/issues/1330)
- **Card:** Add color mode to card ([b1abe4e](https://github.com/Codecademy/gamut/commit/b1abe4e4b7174fd7a02bd89f85b57cd032c7e47f))
- **Drawer:** extract Drawer from Flyout ([e2352f9](https://github.com/Codecademy/gamut/commit/e2352f98dec94c539bbbbd4e1b87069e40a88e3d))
- **FloatingCard:** Add FloatingCard add it to Dialog GM-182 ([fac5be8](https://github.com/Codecademy/gamut/commit/fac5be8950383433b45b3eedf96815f440e3f350))
- **FloatingCard:** Adds shadow offset direction and pattern ([352521b](https://github.com/Codecademy/gamut/commit/352521b77cc207091f018ad63829d6e38bdda261))
- **GridForm:** Add optional sections to GridForm ([3e3f434](https://github.com/Codecademy/gamut/commit/3e3f43438ca3374e56caf25f5418b3e14cbeda62))
- **GridForm:** add placeholder field for TextArea in GridForm ([56a7deb](https://github.com/Codecademy/gamut/commit/56a7debab0cfc23294ce4614c8b7a234a384aeef))
- **GridForm:** Allow ReactNode for GridForm Radio label ([9d73636](https://github.com/Codecademy/gamut/commit/9d73636e2ab8cc4e2e34ae1561484b0d817deda0))
- **GridForm:** resetOnSubmit ([2c21a58](https://github.com/Codecademy/gamut/commit/2c21a58a062476bd1e732d35397a3d8e7c3c247f))
- **GridFormRadioGroupInput:** Can use a ReactNode for labels ([8af07b9](https://github.com/Codecademy/gamut/commit/8af07b991ebec1f15ae6b38d662518c37ab591ee))
- **GridFormSectionTitle:** Add Text variant to GridFormSection ([936639e](https://github.com/Codecademy/gamut/commit/936639e842ef8d96d52a908ab96492ab33cc70fc))
- **List:** Adds List presentation components GM-185 ([7c2124d](https://github.com/Codecademy/gamut/commit/7c2124de746f45b3014ddbd46bd8682140c4efbd))
- **Markdown:** Add default bottom margin ([44bd80b](https://github.com/Codecademy/gamut/commit/44bd80bf4e38cefb55a45477d52d413f100dd25b))
- **Markdown:** remove max-height of tables ([e2b3579](https://github.com/Codecademy/gamut/commit/e2b35797810cb553021cc6132c45e55578fb7801))
- **Menu:** `<Menu>` Components GM-252 ([063c2b8](https://github.com/Codecademy/gamut/commit/063c2b846419e8594c5f5b7a5a0c76f20c68edd8))
- **Menu:** Add icon support and convert DropdownButton to use action menus GM-301 ([c09a952](https://github.com/Codecademy/gamut/commit/c09a9521717f38644a8d05ff08593a7e2653c33d))
- **modal:** scrollable prop to Modal ([93197af](https://github.com/Codecademy/gamut/commit/93197af00bc3fa7c0166f783fc2e2ae83021724d))
- **Pattern:** add dot patterns ([#1348](https://github.com/Codecademy/gamut/issues/1348)) ([745d582](https://github.com/Codecademy/gamut/commit/745d582e2d3f85a2b53509a7c5ff0394b75f57a7))
- **Patterns:** Add SVGR build process and SVGO settings ([e8433ce](https://github.com/Codecademy/gamut/commit/e8433ceace8b617fcaa45f13a11ce1367cff0e0b))
- **progress bar:** overrides bg color to transparent when pattern is defined ([49937f7](https://github.com/Codecademy/gamut/commit/49937f7f43efa5e29a675ab894c0ba8fb10b241c))
- **progress bar:** reduces size of large variant, creates xl for old size ([21722c3](https://github.com/Codecademy/gamut/commit/21722c35c8b2cb36abd33aea3dd78f15a28be1ff))
- **ProLabel:** Changes text color to 'background-current' ([bfec642](https://github.com/Codecademy/gamut/commit/bfec642494bcdb0be7d7f1f19915d0e7246fd740))
- **props:** Support `color` and other HTML attributes as system props without type collision GM-247 ([ff93f0c](https://github.com/Codecademy/gamut/commit/ff93f0c9b7ca64ed9819586709f58436ca4502b9))
- **SelectDropdown:** ColorModes ([d0401a9](https://github.com/Codecademy/gamut/commit/d0401a90fe29a33e15054f8131a3df58df169eae))
- **SelectDropdown:** small variant ([4c825e5](https://github.com/Codecademy/gamut/commit/4c825e5167e33ad2ad6d9751c04e781466dc4dda))
- **Toggle:** refactor to emotion and add focus styles ([fa81cee](https://github.com/Codecademy/gamut/commit/fa81ceee7bee8f5ce2e300babf6704e3fbf4292c))
- **Tooltip:** introduced widthMode ([c0b30e0](https://github.com/Codecademy/gamut/commit/c0b30e05eaa857fed6a9de290a17892a832ea0bc))
- add 3-video gallery component ([0ccb6f0](https://github.com/Codecademy/gamut/commit/0ccb6f02376ef549fe27e2a81182d0ed261682bc))
- add notifications to GlobalHeader ([015e605](https://github.com/Codecademy/gamut/commit/015e60539dd2dd96d3eac69873555b4db390bd3e))
- Adding option to set GridForm breakType to "none" ([2e24f87](https://github.com/Codecademy/gamut/commit/2e24f87d5b91b26998110d6e3c66c33db6d83acf))
- bump ESLint configs to latest ([4e3cf77](https://github.com/Codecademy/gamut/commit/4e3cf77928bdd69bce3eeca8a7f07439627b4f08))
- GridForm disableFieldsOnSubmit ([3c83282](https://github.com/Codecademy/gamut/commit/3c832825324cad948d94682dd412fb766f0ac16b))
- **Anchor:** add variants to anchor ([80a2e36](https://github.com/Codecademy/gamut/commit/80a2e360c97efe6b4cad35dd3b0278b3e7d4ae72))
- **Box:** Adds a set of utility Box components using system props ([a68f635](https://github.com/Codecademy/gamut/commit/a68f6354c674bdba9f8e5ae5ea9444abbc039d95))
- **Button:** Automatically switch to anchor tag when href is defined ([#1172](https://github.com/Codecademy/gamut/issues/1172)) ([01c053c](https://github.com/Codecademy/gamut/commit/01c053cc80a117dd46a6955948d4523e379b246c))
- **Emotion:** Upgrade to Emotion 11 ([#944](https://github.com/Codecademy/gamut/issues/944)) ([f87f19c](https://github.com/Codecademy/gamut/commit/f87f19c2578fe047561e62b806a44af2238e17ef))
- **Interstitial:** add focus mgmt to Interstitial ([bb45338](https://github.com/Codecademy/gamut/commit/bb45338062a759939e4afa1f6b55fcfa4fa7e171))
- **LayoutGrid:** add rowspan to LayoutGrid and fix colors for ProLogo ([#1056](https://github.com/Codecademy/gamut/issues/1056)) ([c5377a4](https://github.com/Codecademy/gamut/commit/c5377a45172df3200564264bc796cef9e15e35d7))
- **modal:** add aria-modal="true" ([9878031](https://github.com/Codecademy/gamut/commit/98780314faea9f5d6d57b07b5eee39a6e778c478))
- **Pattern:** add new Pattern component ([#1271](https://github.com/Codecademy/gamut/issues/1271)) ([5bc5f15](https://github.com/Codecademy/gamut/commit/5bc5f15989ab7dd96f9d127b553c1740e4fdb41d))
- **SelectDropdown:** icons in options ([d3804fd](https://github.com/Codecademy/gamut/commit/d3804fda4d1a0e6c7b54a7b127c65656bef4b793))
- **SelectDropdown:** onInputChange ([e05c3d9](https://github.com/Codecademy/gamut/commit/e05c3d904661027bcc531431c14c54e3c2cc7e7c))
- **SelectDropdown:** shownOptionsLimit ([d8bb535](https://github.com/Codecademy/gamut/commit/d8bb5350b92d7c915b65a00342105ecb975d0f9a))
- **SubmitButton:** The mission for submission GM-315 ([79b8bde](https://github.com/Codecademy/gamut/commit/79b8bdebd390e0d41fba59b3274a3eade39e310a))
- **Toggle:** adds a className prop to the Toggle component ([26b0afc](https://github.com/Codecademy/gamut/commit/26b0afc19615cb2babc03e1d2af2c4cf8cbf7aad))
- Add a popover component ([#846](https://github.com/Codecademy/gamut/issues/846)) ([c5a805d](https://github.com/Codecademy/gamut/commit/c5a805d3c399f49f09a32ca10fa5ac044c5dbebc))
- Add AvatarChooser component ([c42472b](https://github.com/Codecademy/gamut/commit/c42472bc35eb41e10a004a74bfa95307b0cf7919))
- add custom error messaging ([801b8c7](https://github.com/Codecademy/gamut/commit/801b8c7b9212cca0b20edb281de04ea19c19908f))
- add ID prop to BaseFormField and test that GridForm renders them ([1080153](https://github.com/Codecademy/gamut/commit/1080153d99aeda6e182379155bb31f51d0db4fe0))
- add Id props for GridFormInputGroups ([#824](https://github.com/Codecademy/gamut/issues/824)) ([b3be46b](https://github.com/Codecademy/gamut/commit/b3be46b0770429a6ab718cc18eb3107d3380f98a))
- add idSuffix prop to Pattern ([3158d21](https://github.com/Codecademy/gamut/commit/3158d21c5d54a706b9ce21f0b8f1ed61cb759286))
- add new Button ([#1119](https://github.com/Codecademy/gamut/issues/1119)) ([1e654ef](https://github.com/Codecademy/gamut/commit/1e654ef989e19109ea31854bb3beb5bf5d3facce))
- add system props to form + formwrapper ([8a50cb2](https://github.com/Codecademy/gamut/commit/8a50cb261159ecd4f6d84394936dc6bad182871a))
- add testId prop to Container ([#1242](https://github.com/Codecademy/gamut/issues/1242)) ([60b08ef](https://github.com/Codecademy/gamut/commit/60b08ef982ecbd73c4c9481ed48e193415b05d07))
- added focus-visible to newer buttons and similar ([5da241e](https://github.com/Codecademy/gamut/commit/5da241e75251bcd5fbb811ed685c0da399d447cd))
- Added import/no-default-export to ESLint config ([#929](https://github.com/Codecademy/gamut/issues/929)) ([b677393](https://github.com/Codecademy/gamut/commit/b6773938882c8ac50a7721f7eb640546c0f02e1e))
- added size prop for buttons ([aa4dcfc](https://github.com/Codecademy/gamut/commit/aa4dcfc5082c0712113643f0043e8899a04770f7))
- **Markdown:** Add onAnchorClick prop ([8f44e58](https://github.com/Codecademy/gamut/commit/8f44e584599a227a3b9323e62a46527bf6664873))
- Added basic Anchor component ([#883](https://github.com/Codecademy/gamut/issues/883)) ([68dc0a1](https://github.com/Codecademy/gamut/commit/68dc0a1d15465a602dc183b710b3a1227f89c0e0))
- Added HiddenText component ([#949](https://github.com/Codecademy/gamut/issues/949)) ([ec76cd8](https://github.com/Codecademy/gamut/commit/ec76cd8cf414f4182bd1cf11e1c425a979e6ff8e))
- Badge Variant Text Color Edit ([cae50e8](https://github.com/Codecademy/gamut/commit/cae50e8dbafee374813e725b7e03ecf8adc8f751))
- Badge Variants ([6346cf6](https://github.com/Codecademy/gamut/commit/6346cf6805f94e7a36503447cfb18de2029ce89c))
- Create default main export for gamut-styles [WEB-895] ([#820](https://github.com/Codecademy/gamut/issues/820)) ([540e710](https://github.com/Codecademy/gamut/commit/540e710390245a725ef0bcf229dd0f733f4ead0e))
- deprecate Button and ButtonBase ([#1069](https://github.com/Codecademy/gamut/issues/1069)) ([7bb2d0a](https://github.com/Codecademy/gamut/commit/7bb2d0ac558be1a97c4c50642b72cd2646ca1203))
- enable @typescript-eslint/prefer-optional-chain ([2776ecb](https://github.com/Codecademy/gamut/commit/2776ecbb0b23594cdd0ab460763db91b31d4f466))
- enable non-nullable-type-assertion-style ([d014d2d](https://github.com/Codecademy/gamut/commit/d014d2d529dd2902adf6bd7cfdac74d776cfa4d0))
- FormWrapper ([45230b3](https://github.com/Codecademy/gamut/commit/45230b3a8905620d2861e93ad03dbcc3c6ac9e82))
- Hyper Badge Variant ([2a93b68](https://github.com/Codecademy/gamut/commit/2a93b6830be264834fb8b8e8fa3e78a638393101))
- Make Dialog body a <div> ([0c5dee9](https://github.com/Codecademy/gamut/commit/0c5dee91625f59c7a8c0ce7b582935655b3cb862))
- Migrate final gamut-system docs + functions to variance [WEB-1413] ([f966933](https://github.com/Codecademy/gamut/commit/f966933ac814d228072e781ee2a3d75a33190a85))
- Minimally added focus-visible with postcss-focus-visible ([#1129](https://github.com/Codecademy/gamut/issues/1129)) ([c9fa4bc](https://github.com/Codecademy/gamut/commit/c9fa4bcf6e67977c2e1a571872077696096cfb15))
- Modal GM-179 ([7d4110f](https://github.com/Codecademy/gamut/commit/7d4110f9bf6b20326fbcbfe0e4f513297b5edd59))
- onboarded eslint-plugin-simple-import-sort into ESLint plugin ([89520d0](https://github.com/Codecademy/gamut/commit/89520d0e50c85b325616c0963c22199eedbfb8b7))
- used Emotion for Anchor ([6ec6547](https://github.com/Codecademy/gamut/commit/6ec6547f89d69f203cf614f27d21afdbc54285d6))
- **Accordion:** Decoupled AccordionArea and AccordionButton ([#889](https://github.com/Codecademy/gamut/issues/889)) ([8fdb96f](https://github.com/Codecademy/gamut/commit/8fdb96fb2fde9bcf7ab0e75621620de09cf847bd))
- **Emotion:** Add Emotion Dependency to Next WEB-982 ([#888](https://github.com/Codecademy/gamut/issues/888)) ([7cfde27](https://github.com/Codecademy/gamut/commit/7cfde27834a71b119231b88f96e506167ef50311))
- **Gamut:** Add docs/command for working with Gamut pre-publish ([#807](https://github.com/Codecademy/gamut/issues/807)) ([79595db](https://github.com/Codecademy/gamut/commit/79595db2696a454338d40b84cbcf7211f081d009))
- **Gamut:** Add focus state to Checkbox [GM-28] ([#825](https://github.com/Codecademy/gamut/issues/825)) ([ae3df82](https://github.com/Codecademy/gamut/commit/ae3df82a6f12a95e2ff062cde872678407de1da1))
- **Gamut:** Add Input Stepper ([#753](https://github.com/Codecademy/gamut/issues/753)) ([e34bced](https://github.com/Codecademy/gamut/commit/e34bcedad2757901f7b3e7bee6650755da0b7ffe))
- **Gamut:** Added Accordion component ([#826](https://github.com/Codecademy/gamut/issues/826)) ([d097c50](https://github.com/Codecademy/gamut/commit/d097c509ef674061469e32ba09a5568b8a348df0))
- **Gamut:** added RadioGroup inputs for GridForm ([#759](https://github.com/Codecademy/gamut/issues/759)) ([bb73365](https://github.com/Codecademy/gamut/commit/bb73365c9bdee52bd17364a35ef83498fbd04153))
- **Gamut:** Added text-decoration: underline to Markdown links ([#793](https://github.com/Codecademy/gamut/issues/793)) ([074f015](https://github.com/Codecademy/gamut/commit/074f015ed9a5bac9edde6b4371e0c4e5efd57490))
- **Gamut:** Allowed Alert to receive a class name ([#784](https://github.com/Codecademy/gamut/issues/784)) ([90bc91c](https://github.com/Codecademy/gamut/commit/90bc91cfbc28cbbc0283885fae9e72ee0b8e29ed))
- **Gamut:** Allowed GridForm text fields to be of type 'date' ([#783](https://github.com/Codecademy/gamut/issues/783)) ([78729f8](https://github.com/Codecademy/gamut/commit/78729f81687542f9fffd6bd2d127455542137ef8))
- **Gamut:** Checkbox default style changes and add multiline prop ([#796](https://github.com/Codecademy/gamut/issues/796)) ([1d1bfd6](https://github.com/Codecademy/gamut/commit/1d1bfd66c063dfdcabf2bccad4ed948becb7968e))
- **Gamut:** Disable GridForm submit until required field are complete ([#798](https://github.com/Codecademy/gamut/issues/798)) ([110a99e](https://github.com/Codecademy/gamut/commit/110a99ea6bb809a6ece5575f2860dfac184b2fd9))
- **GridForm:** Allow overriding submit's disabled and outline props ([#881](https://github.com/Codecademy/gamut/issues/881)) ([f3328d4](https://github.com/Codecademy/gamut/commit/f3328d4ca1998e10c2ba35e6274889aa711f7a46))
- **GridForm:** Simplified GridForm labels to allow React.ReactNode or be hidden ([#844](https://github.com/Codecademy/gamut/issues/844)) ([277ed24](https://github.com/Codecademy/gamut/commit/277ed24890a7bb249d9d906bdde80b2804276598))
- **Icons:** Streamline Icon Set Full [GM-30] ([#838](https://github.com/Codecademy/gamut/issues/838)) ([705424f](https://github.com/Codecademy/gamut/commit/705424fae13b0cde9efebe1b7ed979f0836e3852))
- **Icons:** Update Delete & Check Icons and add contributing guide GM-63 GM-67 ([#912](https://github.com/Codecademy/gamut/issues/912)) ([d385119](https://github.com/Codecademy/gamut/commit/d3851190a75970d58675e91b08f6eb1273f107fb))
- **Overlay:** Adds Overlay body scroll lock [GM-26] ([#857](https://github.com/Codecademy/gamut/issues/857)) ([aadffb4](https://github.com/Codecademy/gamut/commit/aadffb430dbece31007e5d85f95113c044f3c61b))
- **Styles:** Create system styles and gamut theme ([#1127](https://github.com/Codecademy/gamut/issues/1127)) ([57abf97](https://github.com/Codecademy/gamut/commit/57abf970d7f326a9cb59bdab4fd8f96d93f6a735))
- Refactor Modal and Overlay components [GM-24] ([#806](https://github.com/Codecademy/gamut/issues/806)) ([f220679](https://github.com/Codecademy/gamut/commit/f2206790a915823ca8331126beeb2d19d5ae925a))
- release -kit-4.7 ([f574c83](https://github.com/Codecademy/gamut/commit/f574c8317c2e6128eaead047146a774acc257293))
- Swapped default font family to Apercu ([#935](https://github.com/Codecademy/gamut/issues/935)) ([2fee178](https://github.com/Codecademy/gamut/commit/2fee17808514a9d91dfcd541c4ceef6491f22547)), closes [#943](https://github.com/Codecademy/gamut/issues/943)
- tight variant for Checkbox ([40b00e6](https://github.com/Codecademy/gamut/commit/40b00e6b59741ec421ebdfa6bea54fa57029c3d0))
- **Alert:** Adds alert banner and new status themes ([#703](https://github.com/Codecademy/gamut/issues/703)) ([492b20e](https://github.com/Codecademy/gamut/commit/492b20eab6dd2a865a24efab70c658590e8e2b17))
- **Alert:** New Visual Identity Alert [GM-119] ([4d96f11](https://github.com/Codecademy/gamut/commit/4d96f11cb26636abcaf19b9e7260fa2ebda0f1e1))
- **Alert/Banner:** Adds ColorModes for backwards compatibility and uses most recent props [GM-224] ([23a8560](https://github.com/Codecademy/gamut/commit/23a85605a21f20f572f5f2ff330cde7b1752a928))
- **Anchor:** Variance Migration + ColorMode [GM-203] ([dd0058b](https://github.com/Codecademy/gamut/commit/dd0058b0ba96a2f8cca804884c2d2fcf66951ee4))
- **AppBar:** Move AppBar into gamut ([#696](https://github.com/Codecademy/gamut/issues/696)) ([202dfe8](https://github.com/Codecademy/gamut/commit/202dfe89837f55bb695ee7d3819f5b7ec47cf0fa))
- **Banner:** Banner new visual identity [GM-123] ([374aff2](https://github.com/Codecademy/gamut/commit/374aff29426022856ecc488c12ece3aef0850055))
- **Box:** Migration + Simplification [GM-202] ([9b5cbee](https://github.com/Codecademy/gamut/commit/9b5cbeee714c136814c6f9dc1406aaf541cecba3)), closes [/github.com/Codecademy/client-modules/pull/1658/files#diff-0a88d99d132d11cc2e6fbc3af0befc3973e56db2e35842fe02a35c92d58b9](https://github.com/Codecademy//github.com/Codecademy/client-modules/pull/1658/files/issues/diff-0a88d99d132d11cc2e6fbc3af0befc3973e56db2e35842fe02a35c92d58b9)
- **Button:** Alternative (secondary) modes and consistent height [GM-126] ([11d3466](https://github.com/Codecademy/gamut/commit/11d3466a083e0abb8be57a1fcfb6d11f26624d19))
- **Buttons:** ColorModes + Props + Refactor + Refs Oh My! [GM-211] [REACH-856] [GM-192] ([998c2cc](https://github.com/Codecademy/gamut/commit/998c2cc01945e8b675a01f60a38bc2a03250ac8e))
- **ColorModes:** Base ColorMode support and serialization of color variables [GM-177] ([9f322b4](https://github.com/Codecademy/gamut/commit/9f322b4ed959e1245a18dbddb42f33be3e0d9356))
- **component:** New notification menu component ([eac25fb](https://github.com/Codecademy/gamut/commit/eac25fbadc05e213b26c86acb812ab02598b5629))
- **ContentContainer:** update responsive padding ([4b6fb50](https://github.com/Codecademy/gamut/commit/4b6fb50171f412f2238c4f7519f227319cc686ff))
- **Dialog:** Add new Dialog Modal component [GM-18] ([b887fe6](https://github.com/Codecademy/gamut/commit/b887fe6499748c2953a20d1fcece8546c134f5ea))
- **Dialog:** Migrate to Variance + ColorModes ([49b8166](https://github.com/Codecademy/gamut/commit/49b81662ff2b6b8aa05b6fd99f25a5a978fb11b0))
- **Form:** Input, Select, TextArea, + Error Updates ([#1439](https://github.com/Codecademy/gamut/issues/1439)) ([1ea44bc](https://github.com/Codecademy/gamut/commit/1ea44bc6739ea182c0a036765a84cb3276cd13d2))
- **FormDescription:** it is now navy ([a7cdfe2](https://github.com/Codecademy/gamut/commit/a7cdfe225b423f0ab74d9bb17cdced181329869d))
- **gamut:** Add GridForm Submit Button functionality ([#732](https://github.com/Codecademy/gamut/issues/732)) ([6123358](https://github.com/Codecademy/gamut/commit/612335815ec0d208bb0c31f631384215abf49846))
- **Gamut:** added 'custom' field type to GridForm ([#733](https://github.com/Codecademy/gamut/issues/733)) ([8d7f2d0](https://github.com/Codecademy/gamut/commit/8d7f2d0ffa184220ca092c91352cc822c4a83bfc))
- **Gamut:** added AccordionTop molecule ([#725](https://github.com/Codecademy/gamut/issues/725)) ([bc6b6e8](https://github.com/Codecademy/gamut/commit/bc6b6e886ff29d19ca4d488879f2805047123fc5))
- **Gamut:** added ProgressBar minimumPercent and theme props ([#739](https://github.com/Codecademy/gamut/issues/739)) ([07dd940](https://github.com/Codecademy/gamut/commit/07dd940cf88145be7f19b45dcfda8bc49ebc3dea))
- **Gamut:** Enable Emotion ([#917](https://github.com/Codecademy/gamut/issues/917)) ([9b25901](https://github.com/Codecademy/gamut/commit/9b2590148018d07b889618b5dc2588a6a375bfd3))
- **Gamut:** switched ProgressBar back to taking in a 'style' prop ([#752](https://github.com/Codecademy/gamut/issues/752)) ([c797858](https://github.com/Codecademy/gamut/commit/c797858fb49c47306f7783598dc945a8f722e59a))
- **GamutProvider:** Adds single provider for Theme + Cache + Globals + Assets [WEB-1352] [GM-173] ([afa9c7f](https://github.com/Codecademy/gamut/commit/afa9c7f647c005f2d17517726bf3409cafdbb6fc))
- **GlobalHeader:** header animation on scroll ([#1430](https://github.com/Codecademy/gamut/issues/1430)) ([73152a9](https://github.com/Codecademy/gamut/commit/73152a90f0dae058a4aaf660a9f6c216ac7daa5f))
- **grid-form:** add onUpdate to GridForm fields ([#751](https://github.com/Codecademy/gamut/issues/751)) ([9b6e850](https://github.com/Codecademy/gamut/commit/9b6e850933a1b491ee984651b12b5566f56bc355))
- **GridForm:** Add tooltip to gridform fields ([d7b410d](https://github.com/Codecademy/gamut/commit/d7b410d4454e66fddbfb0e80f8ca79f42d185110))
- **GridForm:** added hidden input functionality ([a8251de](https://github.com/Codecademy/gamut/commit/a8251deba93d50c1e4127dd8174f549ccba63ed9))
- **GridForm:** Update the buttons for GridForm submit ([37a9089](https://github.com/Codecademy/gamut/commit/37a9089773daec5837c3d1dc747eeadb0603984a))
- **Icon:** Adds system props to all icons [GM-218] ([50f39d3](https://github.com/Codecademy/gamut/commit/50f39d3b940e7431bc4d8a63cdb543351f4d3da7))
- **Input:** Add custom gamut-icons to Input components ([6e12d39](https://github.com/Codecademy/gamut/commit/6e12d39f63d619a0bbbc9cc6e1f26577c5073618))
- **Input:** React-Recurly edits ([7541430](https://github.com/Codecademy/gamut/commit/7541430b8891182d80247ab8cb9f4b8eb38df9e2))
- **LayoutGrid:** Adds XS size to layout grid responsive components ([#684](https://github.com/Codecademy/gamut/issues/684)) ([e7ab15f](https://github.com/Codecademy/gamut/commit/e7ab15fc94dbcdb8998897dcfb9253d2ac4ea782))
- **LayoutGrid:** LayoutGrid conversion + Initial Variance Props [GM-81] ([14a753e](https://github.com/Codecademy/gamut/commit/14a753e2850bd381aa9f6819c5bac623b39e4036))
- **Logo / Labels:** Consolidation + Props + Modes [GM-149] [GM-146] ([eff6cb6](https://github.com/Codecademy/gamut/commit/eff6cb61686a4e744bab1c582f5e78add965262f))
- **Markdown:** allow generated heading ids [CET-617] ([b337613](https://github.com/Codecademy/gamut/commit/b33761300e605612b9be1a765a2ce25e1c45a75d))
- **New Notifications components:** notifications list & notification ([4f353e5](https://github.com/Codecademy/gamut/commit/4f353e5ace4359872bde7d6592b49d63df4845ac))
- **NotificationItem:** add support for forum mentions ([6bf3c49](https://github.com/Codecademy/gamut/commit/6bf3c4953f9b0d57621c02625c91718292f5df54))
- **NotificationList:** Replaced old NotificationList & NotificationListItem w/ upgraded components ([d7eca21](https://github.com/Codecademy/gamut/commit/d7eca21ad160958e9c82c5b685e5e41e1ae6e1ca))
- **Overlay:** Add inline option for locking the offset parent only [GM-225] ([b19f83c](https://github.com/Codecademy/gamut/commit/b19f83c14db8804745d9651f9df3c40a93927dd2))
- **Text:** Add more common utility variants / states as props GM-248 ([ae5d92b](https://github.com/Codecademy/gamut/commit/ae5d92b7091ba2786890eb1a5aecdf93123eb3b0))
- **theme:** createTheme self containment ([87a203c](https://github.com/Codecademy/gamut/commit/87a203c56df8002406552208b8b5ffc55b228262)), closes [#666666](https://github.com/Codecademy/gamut/issues/666666) [#666666](https://github.com/Codecademy/gamut/issues/666666)
- **Toast:** Allow JSX icons GM-262 ([6e87b77](https://github.com/Codecademy/gamut/commit/6e87b77161c2016581710e9c4cfc6f36d1e54810))
- **Truncate:** Add truncate wrapper ([#700](https://github.com/Codecademy/gamut/issues/700)) ([087a668](https://github.com/Codecademy/gamut/commit/087a668d8b242f7d8778f7af7f815ccefbedcadd))
- **Typography:** Heading Primitives and reconfigured responsive styles ([#722](https://github.com/Codecademy/gamut/issues/722)) ([52b73f8](https://github.com/Codecademy/gamut/commit/52b73f8fe167ee50b7811d849609555c8ad9c8c0))
- **variance:** Computed styles, and configurable CSSType narrowing [GM-233] ([ddb4091](https://github.com/Codecademy/gamut/commit/ddb40917fe41b0dc741d34f5c34ec6d0bf29dad1))
- add column offsets to layoutgrid ([#644](https://github.com/Codecademy/gamut/issues/644)) ([3f5f8e6](https://github.com/Codecademy/gamut/commit/3f5f8e6733c899c72a0d79203f2f79b9ac0c6c97))
- add edit icon ([#126](https://github.com/Codecademy/gamut/issues/126)) ([438b213](https://github.com/Codecademy/gamut/commit/438b2134f38678a162b62ae8cbad92ed1e72767e))
- Add Grid Primitive Components ([60d7d84](https://github.com/Codecademy/gamut/commit/60d7d84eb44a0412aaebfe1c2f92b1ff21b7441e))
- add honeypot to grid form grow 2336 ([#1735](https://github.com/Codecademy/gamut/issues/1735)) ([06aa216](https://github.com/Codecademy/gamut/commit/06aa216c552c0d03913c6297b5427046f4d08d38))
- add new dot Pattern and rename old dots to checker ([027c50e](https://github.com/Codecademy/gamut/commit/027c50eb3c71997978e8c0d9146ba136a3fb8ceb))
- Add PageSection molecule ([f80ea47](https://github.com/Codecademy/gamut/commit/f80ea47964a897bc85675d78da04b0ad1639f63a))
- added basic Modal primitive to Gamut ([#641](https://github.com/Codecademy/gamut/issues/641)) ([f0a6eb1](https://github.com/Codecademy/gamut/commit/f0a6eb16837b71b6a72e41f34083179a7d906a06))
- added GlobalPage organism ([2287dae](https://github.com/Codecademy/gamut/commit/2287dae67c79fe64794a6ef1e1d8e34b70319aa0))
- added GridForm component ([#605](https://github.com/Codecademy/gamut/issues/605)) ([390ada3](https://github.com/Codecademy/gamut/commit/390ada37908f972dd69e05327e4c6be20a3e7735))
- Adds dynamic tag name for NotificationItem ([2eb46b5](https://github.com/Codecademy/gamut/commit/2eb46b570fe9737618a88bb03fdb76f985acc6ab))
- allows 0 width column size for column offset ([#671](https://github.com/Codecademy/gamut/issues/671)) ([6e0ab7b](https://github.com/Codecademy/gamut/commit/6e0ab7bd9ea62f38683701664378c498839a0fd0))
- auto-centered ToolTips ([#1614](https://github.com/Codecademy/gamut/issues/1614)) ([d7f9204](https://github.com/Codecademy/gamut/commit/d7f920408553fe098346bc1956c72ea6546c78e3))
- GridForm checkbox and select required validation ([#729](https://github.com/Codecademy/gamut/issues/729)) ([7da666f](https://github.com/Codecademy/gamut/commit/7da666feb7d469c8af13466a8a39c74ac6b2d6d1))
- moved Logo atom to brand-components ([#718](https://github.com/Codecademy/gamut/issues/718)) ([eabf318](https://github.com/Codecademy/gamut/commit/eabf3184ba3564812d0a7e1151a24c945566c543))
- Navy scale + color alias changes GM-237 ([3c8a772](https://github.com/Codecademy/gamut/commit/3c8a772271492e0ecc8d724f296f0bfe5ef17112)), closes [#10162](https://github.com/Codecademy/gamut/issues/10162)
- new ToolTip designs and centered alignments ([#1628](https://github.com/Codecademy/gamut/issues/1628)) ([72f5cd0](https://github.com/Codecademy/gamut/commit/72f5cd0f1a485139eeae9afc35114eaaba3cea57))
- SelectDropdown: controlled component + inputProps + docs restructuring ([d2c552a](https://github.com/Codecademy/gamut/commit/d2c552af02f6e611565b14ce242bd6415dbaf846))
- **GridForm:** added columnGap and rowGap as props to GridForm ([#713](https://github.com/Codecademy/gamut/issues/713)) ([3110df7](https://github.com/Codecademy/gamut/commit/3110df7385db191a87878654aa229aee7237d84a))
- **GridForm:** added placeholder, stretch submit options ([#737](https://github.com/Codecademy/gamut/issues/737)) ([3d6a775](https://github.com/Codecademy/gamut/commit/3d6a775d225aea40b1988732decf3bd404878926))
- **GridForm:** drilled error states through GridForm to inputs ([#698](https://github.com/Codecademy/gamut/issues/698)) ([bd25f2d](https://github.com/Codecademy/gamut/commit/bd25f2d43527b41a0fd9b66bae377f619756e734))
- **GridForm:** Update GridFormField label type to accept ReactNodes. ([#809](https://github.com/Codecademy/gamut/issues/809)) ([b8e9ac0](https://github.com/Codecademy/gamut/commit/b8e9ac03d4392fd9292c5ec3717b7aca5cdcbf25))
- **NotificationItem:** Open internal notification links in same tab ([363a71f](https://github.com/Codecademy/gamut/commit/363a71f292620f0b962d56cc1d841e905964635d))
- **NotificationItemNew:** add new forum notification icons ([4e3f7e9](https://github.com/Codecademy/gamut/commit/4e3f7e9319fe580ad4b8de5ee51fe91b48127c65))
- **NotificationItemNew:** map notif type to icon if no image url provided ([9de9656](https://github.com/Codecademy/gamut/commit/9de96560624020aed19e93fd9ddffa93d63965fb))
- **NotificationListNew:** add empty notification ([f3d614c](https://github.com/Codecademy/gamut/commit/f3d614c240407306d998627b2f5071f05d0f37ce))
- **Overlay:** Support allowOutsideClick prop ([88a055d](https://github.com/Codecademy/gamut/commit/88a055d99057acd49170de5447afe89b02302a2b))
- **PageWrapper:** Extend stacking context reset element for pages with a background color ([8a42aca](https://github.com/Codecademy/gamut/commit/8a42aca9b6e9bc833f5b4dcb63c18a962fb45762))
- **props:** Adds custom shouldForwardProp to omit system props ([5a02ac4](https://github.com/Codecademy/gamut/commit/5a02ac41ecd7200b0ded8cfff4406c09d8c48cd5))
- **Radio:** changes color and adds hover behavior ([#1416](https://github.com/Codecademy/gamut/issues/1416)) ([036f468](https://github.com/Codecademy/gamut/commit/036f468df2c50cf75341e9e8a3315108d2e965ba))
- **SelectDropdown:** Select with styled dropdown ([f0a6ddf](https://github.com/Codecademy/gamut/commit/f0a6ddfe7f4c33d42e00d5b602fc1ca7b1e3a00c))
- **SkipToContent:** SkipToContent + SkipToContent target visual identity + emotion [GM-158] [EGG-701] ([b74e32c](https://github.com/Codecademy/gamut/commit/b74e32c09feea39ff2dc29a3d95cba6a7e603cad))
- **StackingContext:** Adds consistent reset for root nodes [WEB-1329] ([8d647a6](https://github.com/Codecademy/gamut/commit/8d647a6a1067502cc3a9779722821012fb47552f))
- **Tab:** Forward data attributes ([#810](https://github.com/Codecademy/gamut/issues/810)) ([ceb6a50](https://github.com/Codecademy/gamut/commit/ceb6a5054edf75bdcc2e37995fecb110397da1cf))
- **Text:** Deprecate Text / Heading and add more robust UI Text Component [GM-162] ([56dc03c](https://github.com/Codecademy/gamut/commit/56dc03c4d4eb8e7c2b31524775bf4c13424ac47c))
- **Text:** Migrate to variance and add new semantic variants [GM-204] ([152ac4e](https://github.com/Codecademy/gamut/commit/152ac4ef25a986a790b3f20da8f080ab1c389542))
- **Toggle:** create alternative toggle ([#885](https://github.com/Codecademy/gamut/issues/885)) ([8fe5850](https://github.com/Codecademy/gamut/commit/8fe58502ff393073f1d49eb242e1bd002fdf3844))
- **variance:** states boolean toggle styles GM-233 ([a4fa8cf](https://github.com/Codecademy/gamut/commit/a4fa8cf473a1b22648fa480025630a9d1827f84d))
- **Variance:** Initial Props and Refactor Tests [WEB-1390] ([9f29489](https://github.com/Codecademy/gamut/commit/9f294894b49915ea0504749ecdca7e62d46d475e))
- **Video:** a new video component ([#842](https://github.com/Codecademy/gamut/issues/842)) ([211b216](https://github.com/Codecademy/gamut/commit/211b21660657f2bc45b57350745d7b24099e0bca))
- Add clipboard icon ([5473e6e](https://github.com/Codecademy/gamut/commit/5473e6e817808261e448ff5f0123a4b023c45ac2))
- Add file input and text area to GridForm ([#709](https://github.com/Codecademy/gamut/issues/709)) ([761279d](https://github.com/Codecademy/gamut/commit/761279da9942507513a5f68284d42361d56ab616))
- Add Markdown Component ([#155](https://github.com/Codecademy/gamut/issues/155)) ([30f88a0](https://github.com/Codecademy/gamut/commit/30f88a022547fa5e4eb0dd61851884f47e363abb))
- add search icon ([#161](https://github.com/Codecademy/gamut/issues/161)) ([59b6467](https://github.com/Codecademy/gamut/commit/59b646710c832e2dfafaec3942d00ab3de0d3d2a))
- Add shared config modules for eslint & prettier ([#224](https://github.com/Codecademy/gamut/issues/224)) ([8d9a6b8](https://github.com/Codecademy/gamut/commit/8d9a6b81179db6325ffb55a4ccbfe065ad72042e))
- added gamut-tests package around component-test-setup ([#1285](https://github.com/Codecademy/gamut/issues/1285)) ([f163d48](https://github.com/Codecademy/gamut/commit/f163d4872966ca2269fdfa2382b2eb2d15d9fec0))
- Added optional (aria-)label to Icon component ([af389f4](https://github.com/Codecademy/gamut/commit/af389f45f3ae502741978c9336b1f66863d3b97e))
- Adds mar 2019 colors, deprecates colors ([#211](https://github.com/Codecademy/gamut/issues/211)) ([057e0d9](https://github.com/Codecademy/gamut/commit/057e0d942df08047bf89c561280d37341d3412bd))
- Allow custom Tab activeClassName ([#128](https://github.com/Codecademy/gamut/issues/128)) ([1839350](https://github.com/Codecademy/gamut/commit/1839350c054dbaf2e18c94064961daf71e12c603))
- allowed disabled inputs for GridForm ([a14442b](https://github.com/Codecademy/gamut/commit/a14442be4860f80c0e8e8e20ec43f0e81a9abbbf))
- allowed for checkbox inputs in GridForm ([#686](https://github.com/Codecademy/gamut/issues/686)) ([8138e39](https://github.com/Codecademy/gamut/commit/8138e39ff4bbb366f8f88b2b38de09bf8d8e41d6))
- Banner Simplification ([2b0937a](https://github.com/Codecademy/gamut/commit/2b0937a17f54ca4d92aacc8cd0ae125879991336))
- bumped ESLint packages to latest and added recommended & Jest linting ([0cecc5c](https://github.com/Codecademy/gamut/commit/0cecc5ca58883616a78c5429c1f6ec41fa03c4ba))
- compile gamut using babel ([#583](https://github.com/Codecademy/gamut/issues/583)) ([6fcf99f](https://github.com/Codecademy/gamut/commit/6fcf99f9e98bdf941f19e7ca24a68c12da5a6030))
- Conversion team pairings on docs: Badge, HighlightedText, ToolTip ([#1337](https://github.com/Codecademy/gamut/issues/1337)) ([d93040f](https://github.com/Codecademy/gamut/commit/d93040fb8627644a56bc784a0f73f46035861af3))
- create contentContainer component ([a34b6ba](https://github.com/Codecademy/gamut/commit/a34b6ba919cd458594a57c9808e5b5a50d0be5b2))
- created ProgressBar primitive for Gamut ([#685](https://github.com/Codecademy/gamut/issues/685)) ([7a96547](https://github.com/Codecademy/gamut/commit/7a96547f155766407bbff127e3f01a4a0e7e6b2a))
- Enabled noImplicitAny globally ([#188](https://github.com/Codecademy/gamut/issues/188)) ([7421187](https://github.com/Codecademy/gamut/commit/7421187d776cd22cab8c02eceaaca8e31952e6a6))
- export all components ([#284](https://github.com/Codecademy/gamut/issues/284)) ([895b46c](https://github.com/Codecademy/gamut/commit/895b46c3c32a0e9542ddb9da69d67f45a85a2eba))
- make text field labels optional ([#837](https://github.com/Codecademy/gamut/issues/837)) ([67e4f18](https://github.com/Codecademy/gamut/commit/67e4f1860a384d4b47f41bae836ef714c13955e8))
- map column offset 0 to grid-column-start: auto ([#678](https://github.com/Codecademy/gamut/issues/678)) ([4f65074](https://github.com/Codecademy/gamut/commit/4f65074d9e70c6642a9d7421ee4ed652ac0cab29))
- progress bar theme => variant ([89a50ab](https://github.com/Codecademy/gamut/commit/89a50ab9393854093189b7d6117d6075f1ef5080))
- removes link generation from tabs and adds aria attributes ([#661](https://github.com/Codecademy/gamut/issues/661)) ([7111bd5](https://github.com/Codecademy/gamut/commit/7111bd5fcb68afc241ef5cf55e3d0431f3353aa9))
- renamed Modal element to Overlay ([#683](https://github.com/Codecademy/gamut/issues/683)) ([8609a52](https://github.com/Codecademy/gamut/commit/8609a52356b1cb89a54cdd1d7aeba59a83082321))
- use export \* on all exported modules ([#658](https://github.com/Codecademy/gamut/issues/658)) ([0ac7537](https://github.com/Codecademy/gamut/commit/0ac7537ffab05b70f64326bcaf04ff4a8464503a))
- **Button:** allow component override ([0c70030](https://github.com/Codecademy/gamut/commit/0c70030a25ae82227e43954e51ba9fc8925b7a57))
- **Card:** Add card components ([33cc782](https://github.com/Codecademy/gamut/commit/33cc782b4ad880a3b77eea383abb5e3fc5bbf51c))
- **icons:** add menu icon, adjust close icon ([#222](https://github.com/Codecademy/gamut/issues/222)) ([0862bb6](https://github.com/Codecademy/gamut/commit/0862bb630035b00a013c52b6cc4f730d40df737d))
- **icons:** PathIcon ([04e0243](https://github.com/Codecademy/gamut/commit/04e0243bca6362641b7cab0440baa4157283fc82))
- **Markdown:** add allowedAttributes config to custom markdown overrides ([#221](https://github.com/Codecademy/gamut/issues/221)) ([f70d5ce](https://github.com/Codecademy/gamut/commit/f70d5ce0fccd903e6dc4755e8b9658ea487e7fa6))
- **Markdown:** add default table override component ([#307](https://github.com/Codecademy/gamut/issues/307)) ([5f4398e](https://github.com/Codecademy/gamut/commit/5f4398eb9ecdb93a569442c3625c16da7dfea3f4))
- **Markdown:** Modify styles in markdown to be classname-based to prevent leaking into custom overrides ([#486](https://github.com/Codecademy/gamut/issues/486)) ([83e76b6](https://github.com/Codecademy/gamut/commit/83e76b6a1f417a6120c72e7cd794931dbbc81786))
- **ToolTip:** add optional 'tipClassName' override prop ([929686d](https://github.com/Codecademy/gamut/commit/929686dc46a58270f0db6d8653c82a2947642c55))
- **Typography:** Typography tweaks and format documentation ([#750](https://github.com/Codecademy/gamut/issues/750)) ([72d5d94](https://github.com/Codecademy/gamut/commit/72d5d94f9264a239287782beeb80e47a5d5bfe86))
- Support React v16 ([#132](https://github.com/Codecademy/gamut/issues/132)) ([09c3dba](https://github.com/Codecademy/gamut/commit/09c3dba074f9e3a49e2a91d11b453cd294fd55b4))
- update markdown component to include an explicit codeblock override ([9ab2490](https://github.com/Codecademy/gamut/commit/9ab2490d7bd2da38ca0dd494ffb3b6bd81f9145b))
- use correct parser for eslint files by default ([#336](https://github.com/Codecademy/gamut/issues/336)) ([f8f7391](https://github.com/Codecademy/gamut/commit/f8f7391f18ebbb9199dbcba3479afc9dae15e259))

### Bug Fixes

- **a11y:** fixes screen reader readout for progress components ([01109e2](https://github.com/Codecademy/gamut/commit/01109e20bd4b47c78cec1a8d476394f213032b58))
- **Alert:** re-add default props ([245ef95](https://github.com/Codecademy/gamut/commit/245ef95dc708a86a70e45efbb5d8e0ce962c6ada))
- **Alert:** Vertically centering alert CTA button ([4ef8e04](https://github.com/Codecademy/gamut/commit/4ef8e04e1cc62ca0a43d170a492aeecd933a4500))
- **Anchor:** Interface hover => primary GM-314 ([1937e0c](https://github.com/Codecademy/gamut/commit/1937e0c49c07320b213586f4cedf3ed7d263bd3d))
- **Checkbox:** adds aria-label prop ([ef32fbc](https://github.com/Codecademy/gamut/commit/ef32fbc31036efe92bc41db6a0e18ccf07f3a4d2))
- **Checkbox:** do not read checkbox label separately for a11y ([4ba01e7](https://github.com/Codecademy/gamut/commit/4ba01e73f10ab55bd769e2b9246bf3cd497f77c7))
- **Checkbox:** Safari + Firefox accessibility but better this time ([462974a](https://github.com/Codecademy/gamut/commit/462974a7aca3507c8084f0c700f44a9ff0947ebc))
- **Checkbox:** safari and ff labelling ([a6f74e4](https://github.com/Codecademy/gamut/commit/a6f74e469a9389740e1ebeda2a762a0040cf577d))
- **colors:** Red Swap for accessible errors GM-281 ([51ec3d4](https://github.com/Codecademy/gamut/commit/51ec3d4d2732563517619b991396264b09aab44a))
- **Column:** allow rowspan of up to 6 ([dff7530](https://github.com/Codecademy/gamut/commit/dff7530df5054491b8a99f15b70db231d7678dfa))
- **FormGroup:** export interface from FormGroup ([dc6d558](https://github.com/Codecademy/gamut/commit/dc6d5584b610067080149330252f4cc184b270a3))
- **FormGroupLabel:** fix(FormGroupLabel): ([2674519](https://github.com/Codecademy/gamut/commit/2674519e49d28a1d525a743f21ed026b22108210))
- **GridForm:** Add keyboard focus on form tooltips ([8c01f99](https://github.com/Codecademy/gamut/commit/8c01f9992b64d11e5624e151d42e7bd531f5db26))
- **GridForm:** custom errors ([d3a28b5](https://github.com/Codecademy/gamut/commit/d3a28b5878959b844b5eb21273cbc7e786322082))
- **GridForm:** supports interfaces as form value type ([1f9b294](https://github.com/Codecademy/gamut/commit/1f9b294afe5f032f745d7d485c93c43bffb2a796))
- **GridForm/FormGroup:** error message spacing + tooltip overflow ([c713058](https://github.com/Codecademy/gamut/commit/c713058f2805671d830e0ab73c3f16ae4d273412))
- **GridFormCheckbox:** tight variant error spacing ([4c826d0](https://github.com/Codecademy/gamut/commit/4c826d04a02a224333cfdac6b5cee279f7c6dbf5))
- **Input:** add aria-hidden for to Input icons ([36edafc](https://github.com/Codecademy/gamut/commit/36edafce3e84756bd5832014d3498cc8f89ea370))
- **Markdown:** fix bulletpoint color ([3bc65bf](https://github.com/Codecademy/gamut/commit/3bc65bf0e88ba18f2fea63c24c5c8342e299b9cc))
- **Markdown:** use empty content for li::before ([e1acb66](https://github.com/Codecademy/gamut/commit/e1acb6655d1a15a95a85a7ae5728151eac97ee37))
- **NotificationList:** a11y improvements ([b0a4d37](https://github.com/Codecademy/gamut/commit/b0a4d37160c42cc7afbb644425f4042d535a97d1))
- **Radio:** fix background color ([c71387d](https://github.com/Codecademy/gamut/commit/c71387da5b9c5b984e19aa54c81eb56d8c1c1309))
- **SelectDropdown:** event props ([2b7c3b3](https://github.com/Codecademy/gamut/commit/2b7c3b374aec171cf482648d4781be9a9b7c3ee1))
- (Checkbox) remove ref + fix default value ([708b2d0](https://github.com/Codecademy/gamut/commit/708b2d03d31675de39b9255f0985f09672b6aa9b))
- blur ToolTip target on escape key down ([6718c81](https://github.com/Codecademy/gamut/commit/6718c8114d953b58dd86a2249d79f866eb652331))
- Cards now correctly set color mode for their contents GM-308 ([ea2d8ac](https://github.com/Codecademy/gamut/commit/ea2d8ac97121558fe0a45065364f0b04d172588a))
- clear errors on input change in GridForm ([befa88d](https://github.com/Codecademy/gamut/commit/befa88d42ad17dd08913110e2b6159c698057718))
- custom-group ([db9f3fa](https://github.com/Codecademy/gamut/commit/db9f3fa85af22ff823c2a59e597e4cd2ac7270f4))
- Default Card Border ([6dd2b19](https://github.com/Codecademy/gamut/commit/6dd2b19cc0d25cfb31e27dba12400d085ae9a52a))
- F firefox ([ed9650d](https://github.com/Codecademy/gamut/commit/ed9650d64841feaade5f1ea39051adc546c67f7a))
- **SelectDropdown:** parse options fix for select dropdown ([6a719a5](https://github.com/Codecademy/gamut/commit/6a719a587bd2ab971ab2db64c608c72f4fcacdc6))
- add role to ToolTip for axe ([5969747](https://github.com/Codecademy/gamut/commit/596974781d04cf13e0f4c6b591a6ca3dabe471da))
- ErrorSpan - switch to initial variant ([f66a3de](https://github.com/Codecademy/gamut/commit/f66a3de1879b2b7fab66af2d48f37d2d09f5e4e3))
- Form ([fe1909b](https://github.com/Codecademy/gamut/commit/fe1909bdf4aa0dc62047b7db66715574a8dff807))
- Hiding checkbox svg from accessibility api ([639c73e](https://github.com/Codecademy/gamut/commit/639c73eb3f200b2ed198566672ee1d478e554340))
- Hover + Shadow regression ([a2a3414](https://github.com/Codecademy/gamut/commit/a2a3414fe37c1280fcbd59efaa5764873c377d35))
- Omit html onSubmit type from FormWrapper ([f73e67f](https://github.com/Codecademy/gamut/commit/f73e67f497af05ef1778aa57f949d54a113367b0))
- Performance boost for <Truncate /> ([17f5a06](https://github.com/Codecademy/gamut/commit/17f5a06a30bb03c76619a7455399de6cdc8fb542))
- prevent Radio label from getting squished ([499b0a6](https://github.com/Codecademy/gamut/commit/499b0a62d63ecf55b7c956098493e512bdb3f600))
- Set `Card` non variant text color to ensure no inheritance GM-347 ([e5140cf](https://github.com/Codecademy/gamut/commit/e5140cf22ec7f5d73abf83e8b2b0502f87d59bbc))
- **ProLabel:** add title ([7c11501](https://github.com/Codecademy/gamut/commit/7c11501e190cba14de7d45154179e1150578c73f))
- **SelectDropdown:** Fix axe accessibility input issue + styling inconsistencies ([4430a49](https://github.com/Codecademy/gamut/commit/4430a49202ba74067b619cb583d8e34a1fd71e78))
- **ToolTip:** fix ternary for focusable ([93d7727](https://github.com/Codecademy/gamut/commit/93d7727e29517deef9605cb2f66245b857d67696))
- **ToolTip:** role button conditional on focusable prop ([a5b52d3](https://github.com/Codecademy/gamut/commit/a5b52d36767e8e446590edda8cea0c8a0607e5f8))
- FormGroupLabel Tooltip ([96fb3d0](https://github.com/Codecademy/gamut/commit/96fb3d068db443a452024bf4e64a7c7d7a6b367b))
- Icon titleId and Size Defaults ([c6ff02e](https://github.com/Codecademy/gamut/commit/c6ff02efa51c65fa5cc2882a9266e00ba5fbbefc))
- revert "fix: clear errors on input change in GridForm" ([aaf061a](https://github.com/Codecademy/gamut/commit/aaf061a741d09767743086588a81a4b9f36245e7)), closes [Codecademy/client-modules#1815](https://github.com/Codecademy/client-modules/issues/1815)
- Set region and label on STC ([3015f80](https://github.com/Codecademy/gamut/commit/3015f80af49d8f5a964196b561857a2c32fb91c7))
- SkipToContent z :( ([701e555](https://github.com/Codecademy/gamut/commit/701e555426b2f8f89a74aff94e1447b5ffd1e4ad))
- sweet containers should not cause scroll on tab ([c06637f](https://github.com/Codecademy/gamut/commit/c06637f6b84f5a7451f9c9219c6f32508fd9c04e))
- ToolTip icons can't be aria-hidden ([f928923](https://github.com/Codecademy/gamut/commit/f92892341ea4a4d05661511b83e4e10a247f684a))
- **AccordionButton:** bump specificity of accordion button styles ([2573594](https://github.com/Codecademy/gamut/commit/2573594411840d28becc6d26edccad6d4b796f07))
- **Alert:** Prevent JS test loop for line defaults ([a930477](https://github.com/Codecademy/gamut/commit/a930477ea024939b0d761d7ee0c2eb6a225f6da4))
- **Anchor:** Allow inline anchors to wrap correctly ([8d068f8](https://github.com/Codecademy/gamut/commit/8d068f81f7204923bd449960275d3c494687fbb5))
- **Anchor:** Fixes pseudo state text decoration mismatches ([b1c16ea](https://github.com/Codecademy/gamut/commit/b1c16ea9e708e58e10a63b9e5edf6cc262e00856))
- **Column:** Make Columns statically 12 on the base ([ca31e73](https://github.com/Codecademy/gamut/commit/ca31e73558cfb7d72080d41089b04f222d003514))
- **Emotion:** Add mode and variant to base `shouldForwardProp` filters and keep static list of all system props ([2946b43](https://github.com/Codecademy/gamut/commit/2946b4330a4f57cc46353455d622731713eb299e))
- **GridForm:** add optional Cancel button ([852db8f](https://github.com/Codecademy/gamut/commit/852db8f05f13117ee2688f5f4bd7320714724c06))
- allow override of tooltip alignment ([92a9126](https://github.com/Codecademy/gamut/commit/92a912655facd66915d39057a6e0763978c64739))
- GridForm Sweet Container - add missing label ([38d0a70](https://github.com/Codecademy/gamut/commit/38d0a70f46c8f689553f3daea027d127e393f65e))
- **Alerts:** Add more Y padding for inline alerts (multiline looks weird) [GM-189] ([9463c33](https://github.com/Codecademy/gamut/commit/9463c339761cd2847048f7c78596c3421ed3acdc))
- **app header mobile & notifs empty container:** add + fix test ids ([bc6a1a3](https://github.com/Codecademy/gamut/commit/bc6a1a3c26a8ff490d1e1b4d762260e31e52d11a))
- **Button:** fix negligent selectors ([8cafc23](https://github.com/Codecademy/gamut/commit/8cafc23dd279268b763f8b97ffa56e3aad5f91ea))
- **Card:** Animation Fixes and Gamut migration ([856896d](https://github.com/Codecademy/gamut/commit/856896df6c310cad7fbfbcb513a7a52903cda248))
- **GridForm:** Add aria labels to GridForm Radio ([#1410](https://github.com/Codecademy/gamut/issues/1410)) ([b6adf03](https://github.com/Codecademy/gamut/commit/b6adf031b772be352fd89067897452f8b830a36f))
- **Input:** cursor weirdness ([0f9605e](https://github.com/Codecademy/gamut/commit/0f9605edabf6c19f3a3b04477f301a09d6b92a8e))
- **Input:** fixed hidden field empty spaces ([c0587da](https://github.com/Codecademy/gamut/commit/c0587da17978b2585c020fdf7767532528c3b241))
- **LayoutGrid:** Add ordered fallback ([737ed6e](https://github.com/Codecademy/gamut/commit/737ed6e465486fad59818bdb17353a20002c0ad6))
- **Markdown:** Relative <code> fontSize [TR2-440] ([db43516](https://github.com/Codecademy/gamut/commit/db43516d0687e2e3e1c6c708c556a2eb8b2d23b8))
- **Modal:** add aria-label prop ([aa38640](https://github.com/Codecademy/gamut/commit/aa3864067c4b89e88e7287013d9a7fcbf1cc9468))
- **NotificationItemNew:** dismiss icon hover ([b09e5a4](https://github.com/Codecademy/gamut/commit/b09e5a426b06c3b926bf774fe04c8b8c5f7fdd79))
- **NotificationItemNew:** tracking fix & accessibility improvement ([80483c1](https://github.com/Codecademy/gamut/commit/80483c1bd04b9199ca8db5f4f5b0932257093221))
- **NotificationListNew:** Key and spacing issues ([db5decd](https://github.com/Codecademy/gamut/commit/db5decd4ff41a6e89ebc09e8f90c5dbe240fcc11))
- **NotificationListNew:** remove top pattern ([bd4fbd8](https://github.com/Codecademy/gamut/commit/bd4fbd861179046dd276ff1294c1bfa2723482c2))
- **Props/Dialog/Button:** Prop Fixes for Button / Dialog ([7f7d789](https://github.com/Codecademy/gamut/commit/7f7d789a07ad43a3731598e2b9c02d2507b48b8c))
- **Select:** add aria-hidden to ArrowDownChevron ([c02558c](https://github.com/Codecademy/gamut/commit/c02558c5e14a0b56576362f2314b5ee444785c2b))
- **Select:** add labels back ([11991c9](https://github.com/Codecademy/gamut/commit/11991c9634c094159aa1a02091c0b36afbc0ec26))
- added component-test-setup to gamut-kit ([#1610](https://github.com/Codecademy/gamut/issues/1610)) ([3a723ce](https://github.com/Codecademy/gamut/commit/3a723ce78070ebef5360bf013b859eda695ab0c2))
- Adding a11y fixes to NotificationListNew ([c59939b](https://github.com/Codecademy/gamut/commit/c59939bd27ff624d23431bb2cf0520cec38c57b3))
- allow empty strings for anchor and button hrefs ([#1601](https://github.com/Codecademy/gamut/issues/1601)) ([50d2aac](https://github.com/Codecademy/gamut/commit/50d2aace2212ea0097c8e23ab9d711aaf29d2bad))
- Circular dependency on ButtonOutline Broke focus states ([ebcfc7d](https://github.com/Codecademy/gamut/commit/ebcfc7d3a4c227a63d8d66e1fa9e60b681c18619))
- **Text:** Fontweight for body text and none scalar typings ([fe31fb2](https://github.com/Codecademy/gamut/commit/fe31fb239b9e958022585275025e976c6b559ddd))
- adding aria-required for required GridForm fields ([8c6b2df](https://github.com/Codecademy/gamut/commit/8c6b2df3b151e237f70f46dc97713d652c05cf12))
- guard against undefined body in Overlay ([ddd6094](https://github.com/Codecademy/gamut/commit/ddd609465e94ba69c9cd784af165dd98c4331e67))
- Link Color ([9562c3d](https://github.com/Codecademy/gamut/commit/9562c3d432fa54dfe8d6a8f6c56941781073eedc))
- remove deprecated elseif scss syntax ([2274d28](https://github.com/Codecademy/gamut/commit/2274d28ad3ddda6bf31df50cc21145f02d13c749))
- stop providing flat to ButtonDeprecatedBase in AccordionButton ([dd7913f](https://github.com/Codecademy/gamut/commit/dd7913f77eceba0fd355afa9ee592516402b2fea))
- switch gamut-tests to an internal devDependency ([#1460](https://github.com/Codecademy/gamut/issues/1460)) ([c48ab81](https://github.com/Codecademy/gamut/commit/c48ab81ad1b6cf1dbe458de060ed508424d7c663))
- **ToolTip:** A11y Update ([587091a](https://github.com/Codecademy/gamut/commit/587091ac405c8c45a5835bd325d932a98236021a))
- **ToolTip:** A11y Updates (revert of revert) ([569fd28](https://github.com/Codecademy/gamut/commit/569fd2891980e5a12a32f655691d7eb79363fbbb))
- **ToolTip:** Revert A11y Update ([7ac220c](https://github.com/Codecademy/gamut/commit/7ac220cf2c781306b8550e329231dfb621728ea9)), closes [Codecademy/client-modules#1604](https://github.com/Codecademy/client-modules/issues/1604)
- pattern should have aria-hidden ([dbd4196](https://github.com/Codecademy/gamut/commit/dbd41966e68fce21f342139a337b4ba1eb02f1f5))
- Replace focus-trap with focus-lock-on ([7282911](https://github.com/Codecademy/gamut/commit/72829115cc9dba57945b46dc55c20a20ff6d306b))
- Updated icon sizes for condensed MenuItems ([6993c0a](https://github.com/Codecademy/gamut/commit/6993c0a68a4b94c0890419683055c96e4c22c741))
- use sm columns in xs viewports by default for GridForm ([6acbea0](https://github.com/Codecademy/gamut/commit/6acbea078723a9651e73d716ab55a57173ddfe1a))
- **Toggle:** remove aria-label ([84e714e](https://github.com/Codecademy/gamut/commit/84e714eafeccf8e3bfb0dbe3e2daa35d81b0dac1))
- **Truncate:** Fix truncation markup and makes props more flexible ([65e24b4](https://github.com/Codecademy/gamut/commit/65e24b42117e4fca05918c7db91a2099655fd622))
- **video:** include wrapper in type ([f7655e3](https://github.com/Codecademy/gamut/commit/f7655e3529bae8f7e2777579c1013b66a3c71102))
- re-add accordion animation ([c3ebed4](https://github.com/Codecademy/gamut/commit/c3ebed41bcc4639bf5167ee4201d91dfddfb4969))
- used 'sanitize-markdown' fork of 'insane' ([af52bd1](https://github.com/Codecademy/gamut/commit/af52bd168295da5aa8819c48e680bc6bedee5070))
- **Alert:** Export BannerType enum to be used from root ([#748](https://github.com/Codecademy/gamut/issues/748)) ([99f31f3](https://github.com/Codecademy/gamut/commit/99f31f3c50dd5fa05e2a2e16228e95e6c66c4dc3))
- **Alert:** make alert tabbable for voiceover ([#903](https://github.com/Codecademy/gamut/issues/903)) ([0a47483](https://github.com/Codecademy/gamut/commit/0a47483631107d6ec20af277de710a96bb83037e))
- **Button:** Add rel by default if none is set when target=blank ([#973](https://github.com/Codecademy/gamut/issues/973)) ([67c2bab](https://github.com/Codecademy/gamut/commit/67c2bab0688084b1ff770a9cc923d15a6bd96360))
- **Button:** Added align-items: center to Button styles ([#884](https://github.com/Codecademy/gamut/issues/884)) ([80cc78b](https://github.com/Codecademy/gamut/commit/80cc78bf224694ef76b899d22b94f99640066f34))
- **CardShell:** Add Cardshell to the sideEffect list ([#910](https://github.com/Codecademy/gamut/issues/910)) ([b236761](https://github.com/Codecademy/gamut/commit/b236761f05bb2430ed3e89915d58f895c8cc9565))
- **Checkbox:** Fixes :checked + :disabled styles ([4d8d97f](https://github.com/Codecademy/gamut/commit/4d8d97f32715f17d300e2f0e5f2cb1c8564855eb))
- **Checkbox:** Remove overwritten data-testids on checkboxes ([3e4a6dd](https://github.com/Codecademy/gamut/commit/3e4a6dda70901a9b3f5043cd5d9662ce71f54cfb))
- **DeprecatedTabs:** Remove DeprecatedTabs component GM-54 ([#1140](https://github.com/Codecademy/gamut/issues/1140)) ([c0af628](https://github.com/Codecademy/gamut/commit/c0af628676693f092e40d342a206c70c157e4682))
- **Form:** Remove flex-start declaration ([e7dd940](https://github.com/Codecademy/gamut/commit/e7dd9403e8ea573323a9919cb5eefd78f69002c1))
- **Gamut:** Standardizes node type props as "as" GM-53 ([#1141](https://github.com/Codecademy/gamut/issues/1141)) ([1772f1f](https://github.com/Codecademy/gamut/commit/1772f1fb062d8c35d0e35333563be3541a4d6680))
- **Markdown:** Don't wrap MarkdownAnchor component in tag overrides ([#1286](https://github.com/Codecademy/gamut/issues/1286)) ([25689dd](https://github.com/Codecademy/gamut/commit/25689dd351852ff80433e14057885285fcfe8e96))
- Converting from SCSS to emotion for Form and GridForm components ([baf39b0](https://github.com/Codecademy/gamut/commit/baf39b0567ab4142a33a690ca433150f1d217d8c))
- **FillButton:** corrected hover styles on FillButton in dark mode ([330fe9a](https://github.com/Codecademy/gamut/commit/330fe9add330949384358d169554bf736f4720db))
- **GridForm:** only set aria-live on first error component ([#960](https://github.com/Codecademy/gamut/issues/960)) ([851c2b2](https://github.com/Codecademy/gamut/commit/851c2b2182be0ec75facf19295ca36e2faee7dbb))
- **Markdown:** allow flexible vimeo videos in markdown ([#853](https://github.com/Codecademy/gamut/issues/853)) ([774074c](https://github.com/Codecademy/gamut/commit/774074c843b514b8f11a7c4267ce687a80f6a029))
- **Overlay:** Body overflow hidden iOS bug ([5b1710f](https://github.com/Codecademy/gamut/commit/5b1710f7853b4ee7da0938f937a402244ad3f8f4)), closes [/github.com/streamich/react-use/issues/1477#issuecomment-749788126](https://github.com/Codecademy//github.com/streamich/react-use/issues/1477/issues/issuecomment-749788126)
- added fontSmoothing to buttons ([eabf22d](https://github.com/Codecademy/gamut/commit/eabf22d13ecf4e51696f44c82ef7763db018fa8f))
- **IconButton:** make children prop optional ([0b2ffe2](https://github.com/Codecademy/gamut/commit/0b2ffe20ae53229bb1a1b38e72033531eb81d85a))
- **Markdown:** prevent re-renders caused by default prop ([4668757](https://github.com/Codecademy/gamut/commit/4668757ff1fb95fe511a0a41b5d849833ea7ffdb))
- **Notification:** Remove moment from notification and remove rendundancies WEB-1093 ([#1162](https://github.com/Codecademy/gamut/issues/1162)) ([20c153a](https://github.com/Codecademy/gamut/commit/20c153a39d2478021aef23d0764e21e32310d9e6))
- **Popover:** Switch Popover to use allowOutsideClick ([#1194](https://github.com/Codecademy/gamut/issues/1194)) ([b19fc27](https://github.com/Codecademy/gamut/commit/b19fc27ac8fa4d7d59a14e9ef293f7a6b9260b7f))
- **toggle:** aria-label typo ([78e1b44](https://github.com/Codecademy/gamut/commit/78e1b44e920764e631c471f1e196e326e3a673fc))
- accessibility changes ([#863](https://github.com/Codecademy/gamut/issues/863)) ([d948195](https://github.com/Codecademy/gamut/commit/d948195066f72a169b31bf0bef0e7f11daa4e9db))
- add sideEffects globs that catch all components ([#932](https://github.com/Codecademy/gamut/issues/932)) ([4169e83](https://github.com/Codecademy/gamut/commit/4169e8349a8373f433d0ed41c974104649da2f20))
- allow field props to GridForm to contain IDs ([#835](https://github.com/Codecademy/gamut/issues/835)) ([4d32eb5](https://github.com/Codecademy/gamut/commit/4d32eb5704f973332309371bdd275bd9322d482f))
- Automatically add display names to anonymous function components ([#878](https://github.com/Codecademy/gamut/issues/878)) ([14e0cca](https://github.com/Codecademy/gamut/commit/14e0ccae696b4c6e23784c4ac62d7bfa09abfe90))
- corrected GridForm Values to allow FileList ([#983](https://github.com/Codecademy/gamut/issues/983)) ([c3244f7](https://github.com/Codecademy/gamut/commit/c3244f73942c2a990d802b7239c609e907b1925b))
- fixes an a11y bug in Alert component ([#1117](https://github.com/Codecademy/gamut/issues/1117)) ([df40acb](https://github.com/Codecademy/gamut/commit/df40acb310711873db7253c08bf7bf164eeb8c60))
- fixes an a11y bug in the MenuItem component ([#1139](https://github.com/Codecademy/gamut/issues/1139)) ([e7fad6d](https://github.com/Codecademy/gamut/commit/e7fad6d331751cc3ec11290f26d6180081d6f50f))
- fixes export/import of bodyportal ([#1078](https://github.com/Codecademy/gamut/issues/1078)) ([e4b175b](https://github.com/Codecademy/gamut/commit/e4b175bb74049a0260ad1000affe0d825beeb072))
- gridform validation ([#875](https://github.com/Codecademy/gamut/issues/875)) ([4315b71](https://github.com/Codecademy/gamut/commit/4315b71c634f68f766526e477323707b90209e1a))
- MarkdownAnchor should still render children ([#909](https://github.com/Codecademy/gamut/issues/909)) ([b75a51b](https://github.com/Codecademy/gamut/commit/b75a51b6cb37c1598d1414935d6ff8afdf31f11d))
- preserve display name on card shell ([#812](https://github.com/Codecademy/gamut/issues/812)) ([eb84954](https://github.com/Codecademy/gamut/commit/eb84954f3cdb9a2c6916c2e7899be4475423b74c))
- prevent VO from reading Close Icon in Alert ([#1197](https://github.com/Codecademy/gamut/issues/1197)) ([4fd4743](https://github.com/Codecademy/gamut/commit/4fd474374b556b241f34dc480eab54314e1f0598))
- prevent VO from saying "group" for ProgressBar ([#1184](https://github.com/Codecademy/gamut/issues/1184)) ([86a929d](https://github.com/Codecademy/gamut/commit/86a929d8e7a76e158f40f5e8a066d798bd4d6fa1))
- RadialProgress inner circle shouldn't show at value 0 ([#947](https://github.com/Codecademy/gamut/issues/947)) ([465646d](https://github.com/Codecademy/gamut/commit/465646db129f8fa1a1fa4cb3d22807500eb5467c))
- revert "feat: add testId prop to Container ([#1242](https://github.com/Codecademy/gamut/issues/1242))" ([#1248](https://github.com/Codecademy/gamut/issues/1248)) ([63b4756](https://github.com/Codecademy/gamut/commit/63b475631a1ae149ad29e2e6c1e3a8dda0b4f6b4))
- stop using CardBody padding in ToolTip ([d7351b2](https://github.com/Codecademy/gamut/commit/d7351b25a41b35fd31d6a5b21a2346c860363932))
- Strict TypeScript with react-hook-form@6 ([#852](https://github.com/Codecademy/gamut/issues/852)) ([08b4e5c](https://github.com/Codecademy/gamut/commit/08b4e5c9e9c6e307080dca516293866f26419dd8))
- updated Select key to take in id ([#959](https://github.com/Codecademy/gamut/issues/959)) ([32e6503](https://github.com/Codecademy/gamut/commit/32e6503f313a084f360f125ed175c8a6942dc5fb))
- used type-only export for ButtonProps ([#1147](https://github.com/Codecademy/gamut/issues/1147)) ([6b3ff3e](https://github.com/Codecademy/gamut/commit/6b3ff3ed6b7273ddda1924462b4a534c9e539f41))
- **CheckboxField:** allow react nodes for checkbox description ([#840](https://github.com/Codecademy/gamut/issues/840)) ([8ae968d](https://github.com/Codecademy/gamut/commit/8ae968dd658689c9395e7ded35f092cde40cb821))
- **Documentation:** Rework Foundation Documentation ([#763](https://github.com/Codecademy/gamut/issues/763)) ([86c7735](https://github.com/Codecademy/gamut/commit/86c7735ac924248349327080f6527b88907df3e1))
- **Gamut:** Correctly hooked up GridForm's radio-group inputs for validation updates ([#795](https://github.com/Codecademy/gamut/issues/795)) ([6ad14f9](https://github.com/Codecademy/gamut/commit/6ad14f9a8bd79ca7fb0825e695cfa767ca198a03))
- **Gamut:** Removed unnecessary useEffect registers in GridForm ([#767](https://github.com/Codecademy/gamut/issues/767)) ([6aa5fea](https://github.com/Codecademy/gamut/commit/6aa5fea0c6e302b87d061de85e6438c8e9cf0e19))
- a Col should be able to accept just one element ([2bb152b](https://github.com/Codecademy/gamut/commit/2bb152b520dbefcdcf31a416bc2b6c7e23decee0))
- add sideeffects for css and scss ([#157](https://github.com/Codecademy/gamut/issues/157)) ([657f42c](https://github.com/Codecademy/gamut/commit/657f42c1a6f10bf78d3e8dbf1782b588cda9d9fb))
- allow all textarea React props on TextArea form component ([8af05f5](https://github.com/Codecademy/gamut/commit/8af05f5450b4b15c7ccdc3bab22227c9ffe9f9bd))
- allow certain class names in Markdown component ([#183](https://github.com/Codecademy/gamut/issues/183)) ([274315a](https://github.com/Codecademy/gamut/commit/274315a52f960f7edda58d07be706b7a14a47c37))
- allow font element in markdown, fix storybook build ([#184](https://github.com/Codecademy/gamut/issues/184)) ([edb2a7e](https://github.com/Codecademy/gamut/commit/edb2a7e00f64aaafb483769a72fe282ef4e625d7))
- bump html-to-react ([a7e56bc](https://github.com/Codecademy/gamut/commit/a7e56bc3b13b03a412fdda8292bf7190e876a9ff))
- Default Form component to POST & Form Typescript cleanup ([#492](https://github.com/Codecademy/gamut/issues/492)) ([be4661d](https://github.com/Codecademy/gamut/commit/be4661dbc92b0a9bf3312f2443a778deca272861))
- don't pass undefined classname to elements ([#575](https://github.com/Codecademy/gamut/issues/575)) ([e27955f](https://github.com/Codecademy/gamut/commit/e27955f1bb0997e6020c8255482fbf119dbdec56))
- fix broken compiled typings in gamut ([#586](https://github.com/Codecademy/gamut/issues/586)) ([84d9058](https://github.com/Codecademy/gamut/commit/84d90582bbb6973e31b7e0e9e51ca3873c26791c))
- Fix issue where markdown CodeBlock consumers receive an array instead of a string ([#182](https://github.com/Codecademy/gamut/issues/182)) ([e130863](https://github.com/Codecademy/gamut/commit/e1308639e39330fb9c6c7dd6c904b462bad9cd6c))
- Fix malformed image tags in Markdown Component ([#172](https://github.com/Codecademy/gamut/issues/172)) ([a1a774c](https://github.com/Codecademy/gamut/commit/a1a774cb6e248a7df290f20ebe4d5ab23a162afb))
- Fix more inline html weirdness in the Markdown component ([#167](https://github.com/Codecademy/gamut/issues/167)) ([24e5f69](https://github.com/Codecademy/gamut/commit/24e5f69a0fd1e054f36f2642fa78c160a5a05bde))
- Fix notification styles ([184b7e2](https://github.com/Codecademy/gamut/commit/184b7e2405a7198ef4b69e73608ae84298e48377))
- fix overflowing words and code in markdown ([#529](https://github.com/Codecademy/gamut/issues/529)) ([35cdebf](https://github.com/Codecademy/gamut/commit/35cdebfd3fd63c01fc136f6fc2544819b037e432))
- fixes phone icon size ([ddae811](https://github.com/Codecademy/gamut/commit/ddae8115182a3f66e857b5570fb37deddee6d68a))
- fixes responsive prop configs for layout grid ([#648](https://github.com/Codecademy/gamut/issues/648)) ([4f4e68c](https://github.com/Codecademy/gamut/commit/4f4e68ce3c5804fae3c436414efa00b2fc726f00))
- FormGroupDescription and Toggle accessibility ([#558](https://github.com/Codecademy/gamut/issues/558)) ([eefebf3](https://github.com/Codecademy/gamut/commit/eefebf3105f753021784335f5d218b1173be43cd))
- Fully reset BaseButton styles ([#166](https://github.com/Codecademy/gamut/issues/166)) ([5c4b9a2](https://github.com/Codecademy/gamut/commit/5c4b9a21ffb6583fd2d572029a758cf90e917734))
- Markdown component - Fix url access for server rendering ([#194](https://github.com/Codecademy/gamut/issues/194)) ([344297b](https://github.com/Codecademy/gamut/commit/344297b5a8258ce672b24dcc35cbb8b713b71267))
- Markdown Component - Add anchor override, fix image spacing ([#192](https://github.com/Codecademy/gamut/issues/192)) ([ca6d3c0](https://github.com/Codecademy/gamut/commit/ca6d3c06304f780e14774fbbc9bc24b03e6ee6cc))
- Markdown component - fix Invalid URL errors ([#195](https://github.com/Codecademy/gamut/issues/195)) ([08507ba](https://github.com/Codecademy/gamut/commit/08507ba1cc9b33fd7ce7b4da4392db22ddd4b43d))
- markdown styling: do not override code color ([#621](https://github.com/Codecademy/gamut/issues/621)) ([f84d49a](https://github.com/Codecademy/gamut/commit/f84d49a938d5fea0a93061e78769e5039cc49280))
- Markdown version 2.0 ([#176](https://github.com/Codecademy/gamut/issues/176)) ([3fb20aa](https://github.com/Codecademy/gamut/commit/3fb20aaf0e1e077a36d28365381c11699df93435))
- minor core stylesheet tweaks ([#159](https://github.com/Codecademy/gamut/issues/159)) ([3c7ba69](https://github.com/Codecademy/gamut/commit/3c7ba697e6017b7347c64129636307fdc659a9a8))
- More defensive markdown formatting fixes ([#162](https://github.com/Codecademy/gamut/issues/162)) ([e633617](https://github.com/Codecademy/gamut/commit/e6336179c8ef5d364766f6c94f977cfa78d6a370))
- more defensive url ([c6febf8](https://github.com/Codecademy/gamut/commit/c6febf8ff6c0f426e877baea54dbde3dcbc125c2))
- pass onClick through to base button element ([40494ab](https://github.com/Codecademy/gamut/commit/40494abb0f9cfc0202aa58c98673056eeaddbc3b))
- remove all unused local variables ([#208](https://github.com/Codecademy/gamut/issues/208)) ([5b42253](https://github.com/Codecademy/gamut/commit/5b422532b06ca9e7b5af556a6b0c30b2b3830759))
- remove markdown lookbehind regex for firefox compatibility ([#175](https://github.com/Codecademy/gamut/issues/175)) ([e5e23a1](https://github.com/Codecademy/gamut/commit/e5e23a1d5a0bcb0b4bf6412bb5018cf6eb35efd9))
- rename scss files ([#704](https://github.com/Codecademy/gamut/issues/704)) ([85ad766](https://github.com/Codecademy/gamut/commit/85ad7666d73087d54e546dabb91f5ccd8b761951))
- reset gamut ButtonBase styles to default ([#614](https://github.com/Codecademy/gamut/issues/614)) ([b1defde](https://github.com/Codecademy/gamut/commit/b1defdebfee44c9bcb86cab56bb82de51977438e))
- **component:** Spread and render extra props for Radio components ([#152](https://github.com/Codecademy/gamut/issues/152)) ([54e0dae](https://github.com/Codecademy/gamut/commit/54e0dae0b2546cb8cfc75e84dcb21d9c65788da0))
- **gamut:** remove button underline on hover ([36e8b7f](https://github.com/Codecademy/gamut/commit/36e8b7fdcaff7609fe70cb737a94156302e3dbfb))
- **Gamut:** Pass down error to GridFormCustomInput ([#804](https://github.com/Codecademy/gamut/issues/804)) ([a38d927](https://github.com/Codecademy/gamut/commit/a38d9276206f2703fbbb539b017f1a165299d0b8))
- **Markdown:** Add missing blockquote styles to markdown ([#624](https://github.com/Codecademy/gamut/issues/624)) ([14349ea](https://github.com/Codecademy/gamut/commit/14349ea8fc106e94c8d394fc88868f94f91685a3))
- revert changes to ButtonBase ([#218](https://github.com/Codecademy/gamut/issues/218)) ([2eafaf2](https://github.com/Codecademy/gamut/commit/2eafaf20fae7edc06fcd9238c5955575a664c2d4))
- Update storybook & Gamut component exports ([#496](https://github.com/Codecademy/gamut/issues/496)) ([42f5e08](https://github.com/Codecademy/gamut/commit/42f5e083e0fb3ae0bca5d9aafc10c9272dc4e5c1))
- use safer method to pull out markdown language prop ([#588](https://github.com/Codecademy/gamut/issues/588)) ([c191fdb](https://github.com/Codecademy/gamut/commit/c191fdbfcad81cba2aadb25f406e0c9b9f23a595))
- **Markdown:** Add smart dash support, fix &mdash; showing up in text. ([#226](https://github.com/Codecademy/gamut/issues/226)) ([70e11c6](https://github.com/Codecademy/gamut/commit/70e11c603a0db5bfd76afec3ed7dcdbf35affa23))
- **Markdown:** catch invalid url errors ([#315](https://github.com/Codecademy/gamut/issues/315)) ([0e249e1](https://github.com/Codecademy/gamut/commit/0e249e1b1b454ddcd11548c52350635fab6e9190))
- **Markdown:** remove noreferrer from external links ([#466](https://github.com/Codecademy/gamut/issues/466)) ([65936cc](https://github.com/Codecademy/gamut/commit/65936ccbb790752bd48d78f6c980f7f036ece2e2))
- **Markdown:** Update code tag specificity to prevent incorrect white-space ([#490](https://github.com/Codecademy/gamut/issues/490)) ([60bcfa5](https://github.com/Codecademy/gamut/commit/60bcfa5473a14cc91de409ec63e9fe924f85a35e))
- **Overlay:** Fixed Overlay click-outside functionality ([#817](https://github.com/Codecademy/gamut/issues/817)) ([25f266b](https://github.com/Codecademy/gamut/commit/25f266b7440aaf131a2b9b63d31963b7cd18b067))
- **Toggle:** Convert rem to px-rem() ([#897](https://github.com/Codecademy/gamut/issues/897)) ([64966fc](https://github.com/Codecademy/gamut/commit/64966fcec09fd0ad461663fe407a1375a32d6e7c))
- **Video:** add onPlay prop to Video for tracking purposes ([#845](https://github.com/Codecademy/gamut/issues/845)) ([3fbad71](https://github.com/Codecademy/gamut/commit/3fbad71c7be26925697328812073ebef4518e140))
- **Video:** add onReady prop ([#847](https://github.com/Codecademy/gamut/issues/847)) ([637b5f2](https://github.com/Codecademy/gamut/commit/637b5f2dd565f91fa4656b388b9d7f1e3b21ffd8))
- **Video:** check if onReady exists ([#851](https://github.com/Codecademy/gamut/issues/851)) ([ac37a53](https://github.com/Codecademy/gamut/commit/ac37a53d94a2cd1945cb2145afdec27a450b9f33))
- **Video:** make video styles more flexible ([#854](https://github.com/Codecademy/gamut/issues/854)) ([660f57f](https://github.com/Codecademy/gamut/commit/660f57fb78a32f83f03ff230c6f10ac70b149cee))
- pass data-attributes through omitProps util & use on markdown component ([#165](https://github.com/Codecademy/gamut/issues/165)) ([ad16b67](https://github.com/Codecademy/gamut/commit/ad16b67b6bb9a27c960dad2d294c4a1ed7cd7950))
- set Input border color for accessibility ([#832](https://github.com/Codecademy/gamut/issues/832)) ([e677da1](https://github.com/Codecademy/gamut/commit/e677da1cccb7d3304bc636dd20526c04952a49a9))
- update tabs colors ([#374](https://github.com/Codecademy/gamut/issues/374)) ([fb12496](https://github.com/Codecademy/gamut/commit/fb12496510b54f81721517028662b03aba1aeeb5))
- updates loading icon ([f34f0c6](https://github.com/Codecademy/gamut/commit/f34f0c634a0d9368cae615df0ace6297d4344cc7))
- used useIsomorphicLayoutEffect instead of useLayoutEffect ([b5319ae](https://github.com/Codecademy/gamut/commit/b5319ae36ee59eb4676b2a74b847e560c1eb6bb7))
- **RadialProgress:** convert value to percent ([#207](https://github.com/Codecademy/gamut/issues/207)) ([1413cf8](https://github.com/Codecademy/gamut/commit/1413cf8f488c818b68df98b1d246d711ca00878a))

### Reverts

- Revert "fix(Select): add labels back" (#1751) ([0fda554](https://github.com/Codecademy/gamut/commit/0fda5543210f4a759a3c1c39253ce04b80606870)), closes [#1751](https://github.com/Codecademy/gamut/issues/1751)
- fix(AccordionButton) bump specificity of accordion button styles ([68e4378](https://github.com/Codecademy/gamut/commit/68e4378b519f38700c8c763c7114a9b873650141)), closes [Codecademy/client-modules#1383](https://github.com/Codecademy/client-modules/issues/1383)
- Revert "chore: set packages to have publishConfig: access: public (#970)" (#981) ([c7fed45](https://github.com/Codecademy/gamut/commit/c7fed4565437b1a4505e1b3dd37f5bc88ffc208c)), closes [#970](https://github.com/Codecademy/gamut/issues/970) [#981](https://github.com/Codecademy/gamut/issues/981)
- Revert "Replace manual import & naming with contextual require & localized naming" ([e432a97](https://github.com/Codecademy/gamut/commit/e432a9767c42222a5a5a45fd2535e3f88031317c))

### Code Refactoring

- **GridForm:** remove business button ([61076d1](https://github.com/Codecademy/gamut/commit/61076d1062dce14dd879778809b949cf442f8cd3))
- **Modal:** Deprecating Modal component ([548432e](https://github.com/Codecademy/gamut/commit/548432e03076258097aacfaad13f6ee2f58f214f))
- converted ToolTip to Emotion ([#1409](https://github.com/Codecademy/gamut/issues/1409)) ([175e4b6](https://github.com/Codecademy/gamut/commit/175e4b68b8185e569e0c7ba0364befb2cb9abfa0))
- move gamut out of root folder ([#494](https://github.com/Codecademy/gamut/issues/494)) ([ecb93a9](https://github.com/Codecademy/gamut/commit/ecb93a929b476a7b77e6c0cbec3127a8aef6a626))

### Miscellaneous Chores

- **Pattern:** remove name-based Pattern component ([4175f67](https://github.com/Codecademy/gamut/commit/4175f6719bdf092bb098d900d0922ab593e16508))
- converted ToolTip to Emotion ([#1357](https://github.com/Codecademy/gamut/issues/1357)) ([1df115e](https://github.com/Codecademy/gamut/commit/1df115e128dabf01fee142456ae1c59ccb0e862b))
- replace VisualTheme enum with string type union ([#1166](https://github.com/Codecademy/gamut/issues/1166)) ([cc6356e](https://github.com/Codecademy/gamut/commit/cc6356e921a03c02543c70bdd6b1b67ed99a9ab9))
- **Gamut:** removed deprecated primary, blue, red, and yellow button colors ([#714](https://github.com/Codecademy/gamut/issues/714)) ([316b450](https://github.com/Codecademy/gamut/commit/316b450237ef472bbab762f7fd219fd2dba8e60d))
- **Gamut:** removed easily replaceable deprecated swatches- colors ([#717](https://github.com/Codecademy/gamut/issues/717)) ([4598854](https://github.com/Codecademy/gamut/commit/45988548474989dd77ac8a592f13856cde3a13d6))
- reorganized stories into Atomic Design and TypeScript ([#695](https://github.com/Codecademy/gamut/issues/695)) ([8e2a477](https://github.com/Codecademy/gamut/commit/8e2a47787b441b33647cbd31d7e7774fb8532ebc))

### [38.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@38.0.0...@codecademy/gamut@38.0.1) (2021-10-26)

### Bug Fixes

- **Column:** allow rowspan of up to 6 ([b912d5b](https://github.com/Codecademy/gamut/commit/b912d5bae35894ab5d97055de92a7f21b71af414))

## [38.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.11.1...@codecademy/gamut@38.0.0) (2021-10-26)

### ⚠ BREAKING CHANGES

- **Pattern:** remove name-based Pattern component

### Features

- Lists & Tables GM-372 ([88bb480](https://github.com/Codecademy/gamut/commit/88bb480ef3e921585b766025d55c030d4eabf45c))

### Miscellaneous Chores

- **Pattern:** remove name-based Pattern component ([0096880](https://github.com/Codecademy/gamut/commit/009688010e5026cb04a7aeb47b11dd90b53ec2c8))

### [37.11.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.11.0...@codecademy/gamut@37.11.1) (2021-10-21)

### Bug Fixes

- **Alert:** re-add default props ([ef9f292](https://github.com/Codecademy/gamut/commit/ef9f292a3a73b10917b86d0c0a02ce131300c040))

## [37.11.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.10.10...@codecademy/gamut@37.11.0) (2021-10-20)

### Features

- **PageAlerts:** porting PageAlerts from Portal-App ([9ab0dc1](https://github.com/Codecademy/gamut/commit/9ab0dc1d8d15e3534fb85267abcf7430e6528665))

### [37.10.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.10.9...@codecademy/gamut@37.10.10) (2021-10-19)

### Bug Fixes

- **Checkbox:** adds aria-label prop ([9d3a4d5](https://github.com/Codecademy/gamut/commit/9d3a4d5c65d73a5d28e8297b0978b8690905a797))

### [37.10.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.10.8...@codecademy/gamut@37.10.9) (2021-10-15)

**Note:** Version bump only for package @codecademy/gamut

### [37.10.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.10.7...@codecademy/gamut@37.10.8) (2021-10-15)

### Bug Fixes

- **FormGroupLabel:** fix(FormGroupLabel): ([b093308](https://github.com/Codecademy/gamut/commit/b093308f39de5962a61ef94063f103ae1dd539b0))

### [37.10.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.10.6...@codecademy/gamut@37.10.7) (2021-10-14)

### Bug Fixes

- **FormGroup:** export interface from FormGroup ([b4d5d20](https://github.com/Codecademy/gamut/commit/b4d5d20f38811c71c7d37b78b4b137a445850fbc))

### [37.10.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.10.5...@codecademy/gamut@37.10.6) (2021-10-14)

### Bug Fixes

- **SelectDropdown:** event props ([c5c21e7](https://github.com/Codecademy/gamut/commit/c5c21e701d8e82d6daf3cabc38d0bb1bafee6133))

### [37.10.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.10.4...@codecademy/gamut@37.10.5) (2021-10-14)

### Bug Fixes

- **GridForm/FormGroup:** error message spacing + tooltip overflow ([e3d8350](https://github.com/Codecademy/gamut/commit/e3d8350143810146184c9e464646774386cfa36d))

### [37.10.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.10.3...@codecademy/gamut@37.10.4) (2021-10-14)

### Bug Fixes

- **Checkbox:** do not read checkbox label separately for a11y ([79305fb](https://github.com/Codecademy/gamut/commit/79305fb7b073c1ee8781b3be40165caf08a35d9d))

### [37.10.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.10.2...@codecademy/gamut@37.10.3) (2021-10-07)

### Bug Fixes

- **Markdown:** fix bulletpoint color ([f69cc65](https://github.com/Codecademy/gamut/commit/f69cc65a154390be70b77c45fe3da767957d2f5c))

### [37.10.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.10.1...@codecademy/gamut@37.10.2) (2021-10-06)

### Bug Fixes

- F firefox ([b1da19b](https://github.com/Codecademy/gamut/commit/b1da19b22402c837e8e1dd8f9a62610f3c8c29be))

### [37.10.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.10.0...@codecademy/gamut@37.10.1) (2021-10-06)

### Bug Fixes

- **GridForm:** supports interfaces as form value type ([1d6e346](https://github.com/Codecademy/gamut/commit/1d6e3469d2ea8e4073ed626ad601251409ecfd49))

## [37.10.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.9.0...@codecademy/gamut@37.10.0) (2021-10-05)

### Features

- **PopoverContainer:** Decoupled Positioning Logic [GM-222] ([2ecbb4e](https://github.com/Codecademy/gamut/commit/2ecbb4e7680b274ce1c8413b1b0c6f5aeffad771))

## [37.9.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.8.0...@codecademy/gamut@37.9.0) (2021-10-01)

### Features

- Toaster ([06dc6fa](https://github.com/Codecademy/gamut/commit/06dc6fad67369857c31887f213dab4ebd154bea9))

## [37.8.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.7.1...@codecademy/gamut@37.8.0) (2021-09-30)

### Features

- **Drawer:** extract Drawer from Flyout ([76f261c](https://github.com/Codecademy/gamut/commit/76f261cc7840bd640de368f70e125b5585638412))

### [37.7.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.7.0...@codecademy/gamut@37.7.1) (2021-09-29)

### Bug Fixes

- **GridForm:** Add keyboard focus on form tooltips ([a021828](https://github.com/Codecademy/gamut/commit/a021828f3585a52828ac43eaff5193e4aca72082))

## [37.7.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.6.3...@codecademy/gamut@37.7.0) (2021-09-29)

### Features

- **Tooltip:** introduced widthMode ([903a358](https://github.com/Codecademy/gamut/commit/903a358d93e87543f2c4f913016404ac059f4060))

### [37.6.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.6.2...@codecademy/gamut@37.6.3) (2021-09-22)

### Bug Fixes

- **SelectDropdown:** parse options fix for select dropdown ([f92e8a5](https://github.com/Codecademy/gamut/commit/f92e8a527f5470038e41c38776612f2336225896))

### [37.6.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.6.1...@codecademy/gamut@37.6.2) (2021-09-20)

**Note:** Version bump only for package @codecademy/gamut

### [37.6.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.6.0...@codecademy/gamut@37.6.1) (2021-09-20)

**Note:** Version bump only for package @codecademy/gamut

## [37.6.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.5.2...@codecademy/gamut@37.6.0) (2021-09-20)

### Features

- **modal:** scrollable prop to Modal ([e9796d7](https://github.com/Codecademy/gamut/commit/e9796d72c9f9f92c5535601e5559fd7709eaa176))

### [37.5.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.5.1...@codecademy/gamut@37.5.2) (2021-09-16)

### Bug Fixes

- **NotificationList:** a11y improvements ([da9c7ee](https://github.com/Codecademy/gamut/commit/da9c7ee9219983be2b669426e9e09ed262e8a504))

### [37.5.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.5.0...@codecademy/gamut@37.5.1) (2021-09-15)

**Note:** Version bump only for package @codecademy/gamut

## [37.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.4.1...@codecademy/gamut@37.5.0) (2021-09-15)

### Features

- **GridForm:** resetOnSubmit ([83be450](https://github.com/Codecademy/gamut/commit/83be45087b3a66360011f92f3d4d86070f51e9d0))

### [37.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.4.0...@codecademy/gamut@37.4.1) (2021-09-14)

### Bug Fixes

- **Markdown:** use empty content for li::before ([0082d0c](https://github.com/Codecademy/gamut/commit/0082d0cb151d6474777e7cb5e4228498b357bc4e))

## [37.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.3.2...@codecademy/gamut@37.4.0) (2021-09-14)

### Features

- **List:** Adds List presentation components GM-185 ([d95aa95](https://github.com/Codecademy/gamut/commit/d95aa955380935a3579f298d45d94ff25012b461))

### [37.3.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.3.1...@codecademy/gamut@37.3.2) (2021-09-13)

**Note:** Version bump only for package @codecademy/gamut

### [37.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.3.0...@codecademy/gamut@37.3.1) (2021-09-10)

### Bug Fixes

- **GridFormCheckbox:** tight variant error spacing ([21b1974](https://github.com/Codecademy/gamut/commit/21b19748484051df9bb250603cb91dbebed6cede))

## [37.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.2.0...@codecademy/gamut@37.3.0) (2021-09-10)

### Features

- bump ESLint configs to latest ([e0a201a](https://github.com/Codecademy/gamut/commit/e0a201abcc5f49718538d3d91af21cb37db4470e))

## [37.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.1.2...@codecademy/gamut@37.2.0) (2021-09-09)

### Features

- add notifications to GlobalHeader ([867d35c](https://github.com/Codecademy/gamut/commit/867d35c8471c6173b37f0d26c9952cc5ceab3461))

### [37.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.1.1...@codecademy/gamut@37.1.2) (2021-09-08)

### Bug Fixes

- Set `Card` non variant text color to ensure no inheritance GM-347 ([1d5d440](https://github.com/Codecademy/gamut/commit/1d5d440c0e0c5362e26cb4da54b9567381553f12))

### [37.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.1.0...@codecademy/gamut@37.1.1) (2021-09-08)

### Bug Fixes

- **GridForm:** custom errors ([b37ccfe](https://github.com/Codecademy/gamut/commit/b37ccfe8497f19934a4b8b22d14b631beb75b2cd))

## [37.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@37.0.0...@codecademy/gamut@37.1.0) (2021-09-03)

### Features

- GridForm disableFieldsOnSubmit ([792e324](https://github.com/Codecademy/gamut/commit/792e3243d5775442516826cc126a1ee11424200b))

## [37.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.9.2...@codecademy/gamut@37.0.0) (2021-09-03)

### ⚠ BREAKING CHANGES

- **Card:** Add color mode to card

### Features

- **Card:** Add color mode to card ([d3309b4](https://github.com/Codecademy/gamut/commit/d3309b41450ecc4071e8017d8bed55d0adb50e91))

### [36.9.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.9.1...@codecademy/gamut@36.9.2) (2021-09-03)

### Bug Fixes

- **Checkbox:** Safari + Firefox accessibility but better this time ([46f605b](https://github.com/Codecademy/gamut/commit/46f605bcb1698d1742560960ac43efcf4e2305aa))

### [36.9.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.9.0...@codecademy/gamut@36.9.1) (2021-09-02)

### Bug Fixes

- **Checkbox:** safari and ff labelling ([ef22f59](https://github.com/Codecademy/gamut/commit/ef22f5998ea1c0f13f26963582bfc10d3ace09bc))

## [36.9.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.8.4...@codecademy/gamut@36.9.0) (2021-09-01)

### Features

- Adding option to set GridForm breakType to "none" ([3b1d4f4](https://github.com/Codecademy/gamut/commit/3b1d4f4e3ceb286d7d248cbca948b7fc500b35e7))

### [36.8.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.8.3...@codecademy/gamut@36.8.4) (2021-09-01)

### Bug Fixes

- Hiding checkbox svg from accessibility api ([36b6e65](https://github.com/Codecademy/gamut/commit/36b6e65aa56c47d27e4dcda2d45e5096c29ca52c))

### [36.8.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.8.2...@codecademy/gamut@36.8.3) (2021-08-31)

**Note:** Version bump only for package @codecademy/gamut

### [36.8.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.8.1...@codecademy/gamut@36.8.2) (2021-08-30)

**Note:** Version bump only for package @codecademy/gamut

### [36.8.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.8.0...@codecademy/gamut@36.8.1) (2021-08-27)

**Note:** Version bump only for package @codecademy/gamut

## [36.8.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.7.2...@codecademy/gamut@36.8.0) (2021-08-26)

### Features

- **FloatingCard:** Adds shadow offset direction and pattern ([7a4a069](https://github.com/Codecademy/gamut/commit/7a4a069efa729e6c1931fbb4b6aa37df73bc6189))

### [36.7.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.7.1...@codecademy/gamut@36.7.2) (2021-08-25)

**Note:** Version bump only for package @codecademy/gamut

### [36.7.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.7.0...@codecademy/gamut@36.7.1) (2021-08-24)

### Bug Fixes

- Omit html onSubmit type from FormWrapper ([d4d1ca5](https://github.com/Codecademy/gamut/commit/d4d1ca57185273b41bc1e623a61a05af392f7ace))

## [36.7.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.6.0...@codecademy/gamut@36.7.0) (2021-08-20)

### Features

- **SubmitButton:** The mission for submission GM-315 ([0df7859](https://github.com/Codecademy/gamut/commit/0df7859fb84d6e4f01437b1202a12b0761709d0a))

## [36.6.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.5.0...@codecademy/gamut@36.6.0) (2021-08-20)

### Features

- **SelectDropdown:** onInputChange ([cfdb56c](https://github.com/Codecademy/gamut/commit/cfdb56c71a9f1eb49436eee7c8b020fa4763c483))

## [36.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.4.7...@codecademy/gamut@36.5.0) (2021-08-20)

### Features

- **SelectDropdown:** icons in options ([7d9f898](https://github.com/Codecademy/gamut/commit/7d9f898e82378c071f85c53fc1c1a49337258786))

### [36.4.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.4.6...@codecademy/gamut@36.4.7) (2021-08-19)

### Bug Fixes

- **ToolTip:** fix ternary for focusable ([ca5af1f](https://github.com/Codecademy/gamut/commit/ca5af1f3ac0bf468685daa7ea16f128ea6912bea))

### [36.4.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.4.5...@codecademy/gamut@36.4.6) (2021-08-19)

### Bug Fixes

- **ToolTip:** role button conditional on focusable prop ([d759960](https://github.com/Codecademy/gamut/commit/d75996089f5928f99bceede8c3485827b58c0588))

### [36.4.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.4.4...@codecademy/gamut@36.4.5) (2021-08-18)

### Bug Fixes

- add role to ToolTip for axe ([7c9de8a](https://github.com/Codecademy/gamut/commit/7c9de8a105b2e01cf01b5cbebf07e82ce1b7c4c2))

### [36.4.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.4.3...@codecademy/gamut@36.4.4) (2021-08-16)

**Note:** Version bump only for package @codecademy/gamut

### [36.4.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.4.2...@codecademy/gamut@36.4.3) (2021-08-16)

**Note:** Version bump only for package @codecademy/gamut

### [36.4.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.4.1...@codecademy/gamut@36.4.2) (2021-08-16)

**Note:** Version bump only for package @codecademy/gamut

### [36.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.4.0...@codecademy/gamut@36.4.1) (2021-08-13)

### Bug Fixes

- Performance boost for <Truncate /> ([7d15b2f](https://github.com/Codecademy/gamut/commit/7d15b2fd5abb39d44e87214706c4ab52c00a305f))

## [36.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.3.0...@codecademy/gamut@36.4.0) (2021-08-13)

### Features

- Modal GM-179 ([9fbb540](https://github.com/Codecademy/gamut/commit/9fbb540adc32089ad971a71fa3cadf0257c02e3d))

## [36.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.2.0...@codecademy/gamut@36.3.0) (2021-08-13)

### Features

- **SelectDropdown:** shownOptionsLimit ([82b9cb0](https://github.com/Codecademy/gamut/commit/82b9cb08bf14a1565cdf1648714f3660f7c97cf9))

## [36.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.1.2...@codecademy/gamut@36.2.0) (2021-08-13)

### Features

- **SelectDropdown:** small variant ([de29b2d](https://github.com/Codecademy/gamut/commit/de29b2db2339be52200931a5643ab071d2e3198e))

### [36.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.1.1...@codecademy/gamut@36.1.2) (2021-08-13)

**Note:** Version bump only for package @codecademy/gamut

### [36.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.1.0...@codecademy/gamut@36.1.1) (2021-08-12)

**Note:** Version bump only for package @codecademy/gamut

## [36.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.0.1...@codecademy/gamut@36.1.0) (2021-08-11)

### Features

- **SelectDropdown:** ColorModes ([c867505](https://github.com/Codecademy/gamut/commit/c867505c509a042c9217f1b7608f8e27a1fc4063))

### [36.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@36.0.0...@codecademy/gamut@36.0.1) (2021-08-11)

### Bug Fixes

- **Anchor:** Interface hover => primary GM-314 ([0f462e0](https://github.com/Codecademy/gamut/commit/0f462e0b1b3669d6d8130c81ca1aeac47eca18cb))

## [36.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.14.0...@codecademy/gamut@36.0.0) (2021-08-10)

### ⚠ BREAKING CHANGES

- **GridForm:** remove business button

### Code Refactoring

- **GridForm:** remove business button ([6458188](https://github.com/Codecademy/gamut/commit/64581888cef91c8ff6e27ceecabedfa67f939274))

## [35.14.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.13.0...@codecademy/gamut@35.14.0) (2021-08-09)

### Features

- Badge Variant Text Color Edit ([43846a6](https://github.com/Codecademy/gamut/commit/43846a633f51ceaf227f434cb656dc3d98c8f35a))

## [35.13.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.12.3...@codecademy/gamut@35.13.0) (2021-08-09)

### Features

- **Markdown:** Add default bottom margin ([38b4774](https://github.com/Codecademy/gamut/commit/38b4774ba3a4b6cd7228a7019a7c25f5311485d7))

### [35.12.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.12.2...@codecademy/gamut@35.12.3) (2021-08-06)

### Bug Fixes

- Updated icon sizes for condensed MenuItems ([b8fce6d](https://github.com/Codecademy/gamut/commit/b8fce6dfd3da2d957b129b7759b49a120e3866f4))

### [35.12.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.12.1...@codecademy/gamut@35.12.2) (2021-08-05)

### Bug Fixes

- Default Card Border ([bc445ec](https://github.com/Codecademy/gamut/commit/bc445ec38c450b9b45cb14c34c34e708213f0c0b))

### [35.12.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.12.0...@codecademy/gamut@35.12.1) (2021-08-05)

### Bug Fixes

- Cards now correctly set color mode for their contents GM-308 ([7621edc](https://github.com/Codecademy/gamut/commit/7621edc5bfb908b1e26bc8a77933ea0e310d76e7))

## [35.12.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.11.0...@codecademy/gamut@35.12.0) (2021-08-05)

### Features

- add system props to form + formwrapper ([44acb2e](https://github.com/Codecademy/gamut/commit/44acb2e804c23b448f95e6b1752fd06c4416bf6a))
- tight variant for Checkbox ([6d6857a](https://github.com/Codecademy/gamut/commit/6d6857ac3664a4c257cec8b774e10057cd85c1ee))

### Bug Fixes

- Form ([c8df306](https://github.com/Codecademy/gamut/commit/c8df30697dab7705dbc469cb3aa86368ad1eb1a0))

## [35.11.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.10.1...@codecademy/gamut@35.11.0) (2021-08-04)

### Features

- **Markdown:** remove max-height of tables ([d100d0c](https://github.com/Codecademy/gamut/commit/d100d0cd87c49389234d5d2f8fbd881cc6c00209))

### [35.10.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.10.0...@codecademy/gamut@35.10.1) (2021-08-03)

**Note:** Version bump only for package @codecademy/gamut

## [35.10.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.9.0...@codecademy/gamut@35.10.0) (2021-08-03)

### Features

- FormWrapper ([b84cb2d](https://github.com/Codecademy/gamut/commit/b84cb2d4390333878d34a424e71d2105753e629f))

## [35.9.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.8.0...@codecademy/gamut@35.9.0) (2021-08-03)

### Features

- Hyper Badge Variant ([0c83443](https://github.com/Codecademy/gamut/commit/0c83443eba41d782ddf0f7604f921ea6e2d45f19))

## [35.8.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.7.1...@codecademy/gamut@35.8.0) (2021-08-03)

### Features

- **ProLabel:** Changes text color to 'background-current' ([6548dc2](https://github.com/Codecademy/gamut/commit/6548dc297c73e817896ecc654f6f84382ff99672))

### [35.7.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.7.0...@codecademy/gamut@35.7.1) (2021-08-03)

**Note:** Version bump only for package @codecademy/gamut

## [35.7.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.6.0...@codecademy/gamut@35.7.0) (2021-08-03)

### Features

- **Menu:** Add icon support and convert DropdownButton to use action menus GM-301 ([2b9ca76](https://github.com/Codecademy/gamut/commit/2b9ca7657630b099c77d84bf1324371ebcf492f8))

## [35.6.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.5.0...@codecademy/gamut@35.6.0) (2021-08-02)

### Features

- add custom error messaging ([8d5dc0e](https://github.com/Codecademy/gamut/commit/8d5dc0e20508c141cc7a9ada5bdb421483afe771))

## [35.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.4.4...@codecademy/gamut@35.5.0) (2021-08-02)

### Features

- Badge Variants ([2ec8996](https://github.com/Codecademy/gamut/commit/2ec8996aa1e26fd182589bf10aef08e5f585ec6e))

### [35.4.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.4.3...@codecademy/gamut@35.4.4) (2021-07-30)

### Bug Fixes

- **a11y:** fixes screen reader readout for progress components ([1e81c5d](https://github.com/Codecademy/gamut/commit/1e81c5d64cfc697129d9932100dcbd998e9886b0))

### [35.4.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.4.2...@codecademy/gamut@35.4.3) (2021-07-29)

### Bug Fixes

- **colors:** Red Swap for accessible errors GM-281 ([c09d9f4](https://github.com/Codecademy/gamut/commit/c09d9f4ad8254042ebdec9b02675e89f6a9aaac3))

### [35.4.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.4.1...@codecademy/gamut@35.4.2) (2021-07-27)

### Bug Fixes

- (Checkbox) remove ref + fix default value ([a489f85](https://github.com/Codecademy/gamut/commit/a489f855291a2c917873c9cd92287f07866b5123))

### [35.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.4.0...@codecademy/gamut@35.4.1) (2021-07-27)

**Note:** Version bump only for package @codecademy/gamut

## [35.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.3.1...@codecademy/gamut@35.4.0) (2021-07-27)

### Features

- **Patterns:** Add SVGR build process and SVGO settings ([56e50ff](https://github.com/Codecademy/gamut/commit/56e50ffe021102b84a7f9e5d7bb33ea6de890994))

### [35.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.3.0...@codecademy/gamut@35.3.1) (2021-07-26)

### Bug Fixes

- **Alert:** Vertically centering alert CTA button ([decb56d](https://github.com/Codecademy/gamut/commit/decb56df23150abfc74875361e8f8d79baa81a76))

## [35.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.2.0...@codecademy/gamut@35.3.0) (2021-07-26)

### Features

- **BetaSticker:** Add beta sticker ([a1d3470](https://github.com/Codecademy/gamut/commit/a1d3470c57d6aace31e3c255e6e1f3175844db00))

## [35.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.1.1...@codecademy/gamut@35.2.0) (2021-07-22)

### Features

- **progress bar:** overrides bg color to transparent when pattern is defined ([f845288](https://github.com/Codecademy/gamut/commit/f84528863e456028d2c1bdae016616c010650729))

### [35.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.1.0...@codecademy/gamut@35.1.1) (2021-07-22)

### Bug Fixes

- **SelectDropdown:** Fix axe accessibility input issue + styling inconsistencies ([b6cf7ca](https://github.com/Codecademy/gamut/commit/b6cf7ca984c1faa32f1de4fa0c51f0b1eaa5aa7b))

## [35.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.0.1...@codecademy/gamut@35.1.0) (2021-07-19)

### Features

- **Menu:** `<Menu>` Components GM-252 ([34649cf](https://github.com/Codecademy/gamut/commit/34649cf36dd93ccef2ee112edd778568c18cd7b5))

### [35.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@35.0.0...@codecademy/gamut@35.0.1) (2021-07-19)

**Note:** Version bump only for package @codecademy/gamut

## [35.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.15.0...@codecademy/gamut@35.0.0) (2021-07-19)

### ⚠ BREAKING CHANGES

- **progress bar:** reduces size of large variant, creates xl for old size

### Features

- **progress bar:** reduces size of large variant, creates xl for old size ([1130240](https://github.com/Codecademy/gamut/commit/1130240873d6d369c2ff8eb98fd55edd06fccf74))

## [34.15.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.14.4...@codecademy/gamut@34.15.0) (2021-07-16)

### Features

- **Toast:** Allow JSX icons GM-262 ([3a14a2d](https://github.com/Codecademy/gamut/commit/3a14a2d6592c6bf98e356483ea9bd87878f6a377))

### [34.14.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.14.3...@codecademy/gamut@34.14.4) (2021-07-16)

**Note:** Version bump only for package @codecademy/gamut

### [34.14.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.14.2...@codecademy/gamut@34.14.3) (2021-07-15)

**Note:** Version bump only for package @codecademy/gamut

### [34.14.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.14.1...@codecademy/gamut@34.14.2) (2021-07-15)

**Note:** Version bump only for package @codecademy/gamut

### [34.14.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.14.0...@codecademy/gamut@34.14.1) (2021-07-12)

**Note:** Version bump only for package @codecademy/gamut

## [34.14.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.13.2...@codecademy/gamut@34.14.0) (2021-07-12)

### Features

- **GridFormSectionTitle:** Add Text variant to GridFormSection ([98c16e8](https://github.com/Codecademy/gamut/commit/98c16e8fa2a5b17a789b4786bedb5284e1bc9f42))

### [34.13.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.13.1...@codecademy/gamut@34.13.2) (2021-07-01)

**Note:** Version bump only for package @codecademy/gamut

### [34.13.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.13.0...@codecademy/gamut@34.13.1) (2021-06-29)

**Note:** Version bump only for package @codecademy/gamut

## [34.13.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.12.0...@codecademy/gamut@34.13.0) (2021-06-28)

### Features

- **GridForm:** Add optional sections to GridForm ([ea2b6d0](https://github.com/Codecademy/gamut/commit/ea2b6d03312310632e71b7ed63bf7f8c09818067))

## [34.12.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.11.0...@codecademy/gamut@34.12.0) (2021-06-28)

### Features

- enable non-nullable-type-assertion-style ([622ca70](https://github.com/Codecademy/gamut/commit/622ca706e874c9eaa02ef0dc9d2cba409d9510d4))

## [34.11.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.10.12...@codecademy/gamut@34.11.0) (2021-06-25)

### Features

- add idSuffix prop to Pattern ([f887926](https://github.com/Codecademy/gamut/commit/f887926348b5e4816acbed1d72ef2e49d03e7417))

### [34.10.12](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.10.11...@codecademy/gamut@34.10.12) (2021-06-25)

**Note:** Version bump only for package @codecademy/gamut

### [34.10.11](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.10.10...@codecademy/gamut@34.10.11) (2021-06-24)

### Bug Fixes

- **Input:** add aria-hidden for to Input icons ([1f9b0fc](https://github.com/Codecademy/gamut/commit/1f9b0fcfb241b98ae037446b3cbf2ad43443b14b))

### [34.10.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.10.9...@codecademy/gamut@34.10.10) (2021-06-24)

### Bug Fixes

- FormGroupLabel Tooltip ([d9460a3](https://github.com/Codecademy/gamut/commit/d9460a319017b2cdafea974e0a26602e281dad80))

### [34.10.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.10.8...@codecademy/gamut@34.10.9) (2021-06-24)

### Bug Fixes

- Icon titleId and Size Defaults ([7f73eba](https://github.com/Codecademy/gamut/commit/7f73eba306d7eedda32bd488b8db7b83efbc29b8))

### [34.10.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.10.7...@codecademy/gamut@34.10.8) (2021-06-23)

### Bug Fixes

- ToolTip icons can't be aria-hidden ([12da9eb](https://github.com/Codecademy/gamut/commit/12da9eb4d70bdae8f2450d119737627f646588e3))

### [34.10.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.10.6...@codecademy/gamut@34.10.7) (2021-06-21)

**Note:** Version bump only for package @codecademy/gamut

### [34.10.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.10.5...@codecademy/gamut@34.10.6) (2021-06-21)

### Bug Fixes

- **ProLabel:** add title ([9a8cb07](https://github.com/Codecademy/gamut/commit/9a8cb073958626932b7bfd3ded7768e7e2177930))

### [34.10.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.10.4...@codecademy/gamut@34.10.5) (2021-06-21)

### Bug Fixes

- sweet containers should not cause scroll on tab ([9f50bab](https://github.com/Codecademy/gamut/commit/9f50bab654e749833bc867d9c8d18649dc691720))

### [34.10.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.10.3...@codecademy/gamut@34.10.4) (2021-06-21)

**Note:** Version bump only for package @codecademy/gamut

### [34.10.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.10.2...@codecademy/gamut@34.10.3) (2021-06-21)

### Bug Fixes

- prevent Radio label from getting squished ([a4bdd2e](https://github.com/Codecademy/gamut/commit/a4bdd2e0a0eb6952a640ab4caffdd2d9c1660fd8))

### [34.10.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.10.1...@codecademy/gamut@34.10.2) (2021-06-17)

### Bug Fixes

- **Radio:** fix background color ([f42e6f1](https://github.com/Codecademy/gamut/commit/f42e6f10d514dfa5e434378e93820e957f8bb1d6))

### [34.10.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.10.0...@codecademy/gamut@34.10.1) (2021-06-17)

### Bug Fixes

- Hover + Shadow regression ([d044952](https://github.com/Codecademy/gamut/commit/d044952f2fdda508aeab9c277dcac2327f5dcc00))

## [34.10.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.9.0...@codecademy/gamut@34.10.0) (2021-06-16)

### Features

- **variance:** Computed styles, and configurable CSSType narrowing [GM-233] ([c258c19](https://github.com/Codecademy/gamut/commit/c258c19b7970b41361b6cfafe76e2a52b7b4c828))

## [34.9.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.8.0...@codecademy/gamut@34.9.0) (2021-06-16)

### Features

- **Buttons:** Color + Structure Redux [GM-237] ([#1809](https://github.com/Codecademy/gamut/issues/1809)) ([743c248](https://github.com/Codecademy/gamut/commit/743c2488ad5b62d41bfe3aec30504d9191a8c83c))

## [34.8.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.7.1...@codecademy/gamut@34.8.0) (2021-06-16)

### Features

- **Text:** Add more common utility variants / states as props GM-248 ([85b541c](https://github.com/Codecademy/gamut/commit/85b541cbb85ef5c60b8012196680e1062d469ad1))

### [34.7.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.7.0...@codecademy/gamut@34.7.1) (2021-06-15)

### Bug Fixes

- ErrorSpan - switch to initial variant ([68541cd](https://github.com/Codecademy/gamut/commit/68541cdbd01b509ce60a472b82dddfd37845a069))

## [34.7.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.6.2...@codecademy/gamut@34.7.0) (2021-06-15)

### Features

- **props:** Support `color` and other HTML attributes as system props without type collision GM-247 ([50a8b43](https://github.com/Codecademy/gamut/commit/50a8b43b27eff2d75307d317d724383156e5a3ed))

### [34.6.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.6.1...@codecademy/gamut@34.6.2) (2021-06-15)

**Note:** Version bump only for package @codecademy/gamut

### [34.6.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.6.0...@codecademy/gamut@34.6.1) (2021-06-14)

### Bug Fixes

- revert "fix: clear errors on input change in GridForm" ([fbee690](https://github.com/Codecademy/gamut/commit/fbee690400956dfa09a5bf6e7ac7f2739f13f77b)), closes [Codecademy/gamut#1815](https://github.com/Codecademy/gamut/issues/1815)

## [34.6.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.5.2...@codecademy/gamut@34.6.0) (2021-06-11)

### Features

- enable @typescript-eslint/prefer-optional-chain ([ddb0f57](https://github.com/Codecademy/gamut/commit/ddb0f57d94d7dd414b1ca3ee50903c16e8e6a593))

### [34.5.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.5.1...@codecademy/gamut@34.5.2) (2021-06-11)

### Bug Fixes

- clear errors on input change in GridForm ([a131021](https://github.com/Codecademy/gamut/commit/a131021e2d1e7f396f79012a749b0ca6775c83f5))

### [34.5.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.5.0...@codecademy/gamut@34.5.1) (2021-06-10)

### Bug Fixes

- blur ToolTip target on escape key down ([e92656c](https://github.com/Codecademy/gamut/commit/e92656cbac5ef28bbd028fbea30c0cbddb2fc65b))

## [34.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.4.0...@codecademy/gamut@34.5.0) (2021-06-10)

### Features

- Navy scale + color alias changes GM-237 ([bf896dd](https://github.com/Codecademy/gamut/commit/bf896dd3fcf0435ef557694740d96df38d12173b)), closes [#10162](https://github.com/Codecademy/gamut/issues/10162)

## [34.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.3.0...@codecademy/gamut@34.4.0) (2021-06-10)

### Features

- **FloatingCard:** Add FloatingCard add it to Dialog GM-182 ([ddbe870](https://github.com/Codecademy/gamut/commit/ddbe870134bd587a140960c70d44c8e8266061bc))

## [34.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.2.0...@codecademy/gamut@34.3.0) (2021-06-10)

### Features

- **variance:** states boolean toggle styles GM-233 ([e463f0e](https://github.com/Codecademy/gamut/commit/e463f0e77802a3565ddda4de2e14050372923678))

## [34.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.1.0...@codecademy/gamut@34.2.0) (2021-06-09)

### Features

- Add AvatarChooser component ([86471e3](https://github.com/Codecademy/gamut/commit/86471e36c7c8304661a45ae7b9e1083bf74a4574))

## [34.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.0.2...@codecademy/gamut@34.1.0) (2021-06-09)

### Features

- **GridFormRadioGroupInput:** Can use a ReactNode for labels ([990113b](https://github.com/Codecademy/gamut/commit/990113bc1c4ed5aab38a3d9656f36810e070a940))

### [34.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.0.1...@codecademy/gamut@34.0.2) (2021-06-07)

**Note:** Version bump only for package @codecademy/gamut

### [34.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@34.0.0...@codecademy/gamut@34.0.1) (2021-06-04)

### Bug Fixes

- custom-group ([cc6697a](https://github.com/Codecademy/gamut/commit/cc6697a54f3f1696b56ddc24e990ccdc51bddbdf))

## [34.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@33.4.3...@codecademy/gamut@34.0.0) (2021-06-03)

### ⚠ BREAKING CHANGES

- release -kit-4.7

### Features

- release -kit-4.7 ([1066f7b](https://github.com/Codecademy/gamut/commit/1066f7b87f5fc37d5595324953964945c3d2b082))

### [33.4.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@33.4.2...@codecademy/gamut@33.4.3) (2021-06-02)

**Note:** Version bump only for package @codecademy/gamut

### [33.4.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@33.4.1...@codecademy/gamut@33.4.2) (2021-05-28)

### Bug Fixes

- Set region and label on STC ([133290c](https://github.com/Codecademy/gamut/commit/133290c77c425e8b3b31f6584e5241b64a9b55de))

### [33.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@33.4.0...@codecademy/gamut@33.4.1) (2021-05-28)

### Bug Fixes

- SkipToContent z :( ([1443c9c](https://github.com/Codecademy/gamut/commit/1443c9c8d901e91fb7cfcf0a05598178aa4fbf4f))

## [33.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@33.3.0...@codecademy/gamut@33.4.0) (2021-05-28)

### Features

- **GridForm:** add placeholder field for TextArea in GridForm ([ad87eb3](https://github.com/Codecademy/gamut/commit/ad87eb3453ae28a0bcd3f5857714db51023f3118))

## [33.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@33.2.0...@codecademy/gamut@33.3.0) (2021-05-28)

### Features

- **GridForm:** Allow ReactNode for GridForm Radio label ([30f8e1f](https://github.com/Codecademy/gamut/commit/30f8e1f944c20307f3abb625080965b3c3cf30c1))

## [33.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@33.1.5...@codecademy/gamut@33.2.0) (2021-05-27)

### Features

- Migrate final gamut-system docs + functions to variance [WEB-1413] ([67c8651](https://github.com/Codecademy/gamut/commit/67c8651dc4985dd656c8d488af4cf56ca21a813b))

### [33.1.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@33.1.4...@codecademy/gamut@33.1.5) (2021-05-26)

**Note:** Version bump only for package @codecademy/gamut

### [33.1.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@33.1.3...@codecademy/gamut@33.1.4) (2021-05-26)

### Bug Fixes

- **GridForm:** add optional Cancel button ([8022b54](https://github.com/Codecademy/gamut/commit/8022b544f1fb4bbad7adf52aacb0f907430fb2a6))

### [33.1.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@33.1.2...@codecademy/gamut@33.1.3) (2021-05-25)

**Note:** Version bump only for package @codecademy/gamut

### [33.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@33.1.1...@codecademy/gamut@33.1.2) (2021-05-25)

**Note:** Version bump only for package @codecademy/gamut

### [33.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@33.1.0...@codecademy/gamut@33.1.1) (2021-05-25)

### Bug Fixes

- GridForm Sweet Container - add missing label ([4a8837b](https://github.com/Codecademy/gamut/commit/4a8837bd8244549b7ace933755b85183fadd2409))

## [33.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@33.0.0...@codecademy/gamut@33.1.0) (2021-05-25)

### Features

- Make Dialog body a <div> ([4333529](https://github.com/Codecademy/gamut/commit/4333529fd7d92fff46e06e4ef372b889cc935f01))

## [33.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.20.1...@codecademy/gamut@33.0.0) (2021-05-24)

### ⚠ BREAKING CHANGES

- **Modal:** Deprecating Modal component

### Code Refactoring

- **Modal:** Deprecating Modal component ([6f23ef6](https://github.com/Codecademy/gamut/commit/6f23ef687de25f650e0893e375a2e3ff04d6c96b))

### [32.20.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.20.0...@codecademy/gamut@32.20.1) (2021-05-24)

### Bug Fixes

- allow override of tooltip alignment ([3930e15](https://github.com/Codecademy/gamut/commit/3930e158c7f430acabc5ac5d66ab19d2b1fe9b76))

## [32.20.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.19.2...@codecademy/gamut@32.20.0) (2021-05-19)

### Features

- added data-testid for GlobalPage's PageWrapper ([024eba0](https://github.com/Codecademy/gamut/commit/024eba0560804d575ea04a8a150b4f80cdd6fefc))

### [32.19.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.19.1...@codecademy/gamut@32.19.2) (2021-05-19)

**Note:** Version bump only for package @codecademy/gamut

### [32.19.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.19.0...@codecademy/gamut@32.19.1) (2021-05-19)

**Note:** Version bump only for package @codecademy/gamut

## [32.19.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.18.8...@codecademy/gamut@32.19.0) (2021-05-18)

### Features

- **theme:** createTheme self containment ([59ddff7](https://github.com/Codecademy/gamut/commit/59ddff7224cd8e0972212dd6ba1696f40ccac835)), closes [#666666](https://github.com/Codecademy/gamut/issues/666666) [#666666](https://github.com/Codecademy/gamut/issues/666666)

### [32.18.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.18.7...@codecademy/gamut@32.18.8) (2021-05-17)

### Bug Fixes

- **Input:** fixed hidden field empty spaces ([8c06673](https://github.com/Codecademy/gamut/commit/8c06673f5fa8bc1f9fb50eb4309c988408a2c9e3))

### [32.18.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.18.6...@codecademy/gamut@32.18.7) (2021-05-13)

**Note:** Version bump only for package @codecademy/gamut

### [32.18.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.18.5...@codecademy/gamut@32.18.6) (2021-05-13)

**Note:** Version bump only for package @codecademy/gamut

### [32.18.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.18.4...@codecademy/gamut@32.18.5) (2021-05-13)

### Reverts

- Revert "fix(Select): add labels back" (#1751) ([8257e2f](https://github.com/Codecademy/gamut/commit/8257e2feacb9aaafad0cf8bac86def17a5cfadea)), closes [#1751](https://github.com/Codecademy/gamut/issues/1751)

### [32.18.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.18.3...@codecademy/gamut@32.18.4) (2021-05-12)

### Bug Fixes

- **Select:** add labels back ([4d0f01f](https://github.com/Codecademy/gamut/commit/4d0f01f30f926dff67ef153438291ed73d11d281))

### [32.18.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.18.2...@codecademy/gamut@32.18.3) (2021-05-12)

**Note:** Version bump only for package @codecademy/gamut

### [32.18.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.18.1...@codecademy/gamut@32.18.2) (2021-05-11)

### Bug Fixes

- **Input:** cursor weirdness ([c7ccfa4](https://github.com/Codecademy/gamut/commit/c7ccfa42451a83277c922f22dd81944894e9dfac))

### [32.18.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.18.0...@codecademy/gamut@32.18.1) (2021-05-11)

**Note:** Version bump only for package @codecademy/gamut

## [32.18.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.17.0...@codecademy/gamut@32.18.0) (2021-05-11)

### Features

- new ToolTip designs and centered alignments ([#1628](https://github.com/Codecademy/gamut/issues/1628)) ([81144a7](https://github.com/Codecademy/gamut/commit/81144a79461997122cc9b025755318b30c6129a0))

## [32.17.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.16.0...@codecademy/gamut@32.17.0) (2021-05-11)

### Features

- **Overlay:** Add inline option for locking the offset parent only [GM-225] ([53aed51](https://github.com/Codecademy/gamut/commit/53aed5140d6043594844458e6fb71c79ddfb241e))

## [32.16.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.15.2...@codecademy/gamut@32.16.0) (2021-05-10)

### Features

- add honeypot to grid form grow 2336 ([#1735](https://github.com/Codecademy/gamut/issues/1735)) ([e92dec8](https://github.com/Codecademy/gamut/commit/e92dec8021313594c13ece4fbbd0d91eaa6c796b))

### [32.15.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.15.1...@codecademy/gamut@32.15.2) (2021-05-10)

**Note:** Version bump only for package @codecademy/gamut

### [32.15.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.15.0...@codecademy/gamut@32.15.1) (2021-05-07)

**Note:** Version bump only for package @codecademy/gamut

## [32.15.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.14.0...@codecademy/gamut@32.15.0) (2021-05-06)

### Features

- **Alert/Banner:** Adds ColorModes for backwards compatibility and uses most recent props [GM-224] ([d2042ad](https://github.com/Codecademy/gamut/commit/d2042ad8c04e27e26ccfc5bc67422498f7bb0cbd))

## [32.14.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.13.0...@codecademy/gamut@32.14.0) (2021-05-06)

### Features

- **Icon:** Adds system props to all icons [GM-218] ([4354d91](https://github.com/Codecademy/gamut/commit/4354d919a561af58975014c8ff1bfd2d5c72077a))

## [32.13.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.12.2...@codecademy/gamut@32.13.0) (2021-05-06)

### Features

- SelectDropdown: controlled component + inputProps + docs restructuring ([e4d6e56](https://github.com/Codecademy/gamut/commit/e4d6e56c2fd51cf2aa606525bc69913e365010a9))

### [32.12.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.12.1...@codecademy/gamut@32.12.2) (2021-05-05)

**Note:** Version bump only for package @codecademy/gamut

### [32.12.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.12.0...@codecademy/gamut@32.12.1) (2021-05-05)

### Bug Fixes

- **Select:** add aria-hidden to ArrowDownChevron ([0da8610](https://github.com/Codecademy/gamut/commit/0da8610b47362959175482e8329cec7ea7facc83))

## [32.12.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.11.1...@codecademy/gamut@32.12.0) (2021-05-05)

### Features

- **GridForm:** added hidden input functionality ([d735b5d](https://github.com/Codecademy/gamut/commit/d735b5db043fc13fce18f1c89a568b7aa37baea7))

### [32.11.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.11.0...@codecademy/gamut@32.11.1) (2021-05-05)

**Note:** Version bump only for package @codecademy/gamut

## [32.11.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.10.1...@codecademy/gamut@32.11.0) (2021-05-05)

### Features

- **PageWrapper:** Extend stacking context reset element for pages with a background color ([0a22b34](https://github.com/Codecademy/gamut/commit/0a22b3489625e524085ffd2076730e05b9a4d898))

### [32.10.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.10.0...@codecademy/gamut@32.10.1) (2021-05-04)

### Bug Fixes

- **LayoutGrid:** Add ordered fallback ([38c64de](https://github.com/Codecademy/gamut/commit/38c64de38baa5fdbdba8ebf72d95191307e80362))

## [32.10.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.9.1...@codecademy/gamut@32.10.0) (2021-05-04)

### Features

- added GlobalPage organism ([56075b7](https://github.com/Codecademy/gamut/commit/56075b78a0b8cc344640656e48a392762a856dcc))

### [32.9.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.9.0...@codecademy/gamut@32.9.1) (2021-05-04)

**Note:** Version bump only for package @codecademy/gamut

## [32.9.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.8.3...@codecademy/gamut@32.9.0) (2021-05-04)

### Features

- **Box:** Migration + Simplification [GM-202] ([8e60ea2](https://github.com/Codecademy/gamut/commit/8e60ea2a0be36cb4443aed2018738ab7e568ae73)), closes [/github.com/Codecademy/gamut/pull/1658/files#diff-0a88d99d132d11cc2e6fbc3af0befc3973e56db2e35842fe02a35c92d58b9](https://github.com/Codecademy//github.com/Codecademy/gamut/pull/1658/files/issues/diff-0a88d99d132d11cc2e6fbc3af0befc3973e56db2e35842fe02a35c92d58b9)

### [32.8.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.8.2...@codecademy/gamut@32.8.3) (2021-05-04)

### Bug Fixes

- **Props/Dialog/Button:** Prop Fixes for Button / Dialog ([9b03d03](https://github.com/Codecademy/gamut/commit/9b03d0336f545f5107ba600a953f6f04edcf97da))

### [32.8.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.8.1...@codecademy/gamut@32.8.2) (2021-05-03)

**Note:** Version bump only for package @codecademy/gamut

### [32.8.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.8.0...@codecademy/gamut@32.8.1) (2021-05-03)

**Note:** Version bump only for package @codecademy/gamut

## [32.8.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.7.3...@codecademy/gamut@32.8.0) (2021-05-03)

### Features

- **NotificationItem:** add support for forum mentions ([bb76467](https://github.com/Codecademy/gamut/commit/bb7646744c87f0d4244135971b51fe047af5ed85))

### [32.7.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.7.2...@codecademy/gamut@32.7.3) (2021-04-30)

### Bug Fixes

- **Emotion:** Add mode and variant to base `shouldForwardProp` filters and keep static list of all system props ([19b34e4](https://github.com/Codecademy/gamut/commit/19b34e40abf9bf1ec2a92f4828c734ec67ee879e))

### [32.7.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.7.1...@codecademy/gamut@32.7.2) (2021-04-30)

**Note:** Version bump only for package @codecademy/gamut

### [32.7.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.7.0...@codecademy/gamut@32.7.1) (2021-04-29)

### Bug Fixes

- Circular dependency on ButtonOutline Broke focus states ([966d5c5](https://github.com/Codecademy/gamut/commit/966d5c5ab161d070663fd82902a522583919a1c6))

## [32.7.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.6.1...@codecademy/gamut@32.7.0) (2021-04-29)

### Features

- **Dialog:** Migrate to Variance + ColorModes ([f666c81](https://github.com/Codecademy/gamut/commit/f666c813aa19eccd1d9a9da9e857d88b5e81f128))

### [32.6.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.6.0...@codecademy/gamut@32.6.1) (2021-04-29)

**Note:** Version bump only for package @codecademy/gamut

## [32.6.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.5.0...@codecademy/gamut@32.6.0) (2021-04-29)

### Features

- **Buttons:** ColorModes + Props + Refactor + Refs Oh My! [GM-211] [REACH-856] [GM-192] ([c4643db](https://github.com/Codecademy/gamut/commit/c4643db64d3684319f8d5fc6f68d05197ec1f61e))

## [32.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.4.3...@codecademy/gamut@32.5.0) (2021-04-29)

### Features

- **Logo / Labels:** Consolidation + Props + Modes [GM-149] [GM-146] ([9b24a1b](https://github.com/Codecademy/gamut/commit/9b24a1b7798c604efb3e7b3009fb862f57296cea))

### [32.4.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.4.2...@codecademy/gamut@32.4.3) (2021-04-29)

### Bug Fixes

- **Anchor:** Fixes pseudo state text decoration mismatches ([8a33cfd](https://github.com/Codecademy/gamut/commit/8a33cfd67d762e70021a7d8ef2e30b1726a4c2ab))

### [32.4.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.4.1...@codecademy/gamut@32.4.2) (2021-04-28)

**Note:** Version bump only for package @codecademy/gamut

### [32.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.4.0...@codecademy/gamut@32.4.1) (2021-04-27)

### Bug Fixes

- **Text:** Fontweight for body text and none scalar typings ([aa113dc](https://github.com/Codecademy/gamut/commit/aa113dcaee4bffd7a23c9acf87308c32816f07fe))

## [32.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.3.3...@codecademy/gamut@32.4.0) (2021-04-27)

### Features

- **NotificationItem:** Open internal notification links in same tab ([4639cea](https://github.com/Codecademy/gamut/commit/4639ceae982417585e8b02427bc906b606ba8812))

### [32.3.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.3.2...@codecademy/gamut@32.3.3) (2021-04-26)

**Note:** Version bump only for package @codecademy/gamut

### [32.3.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.3.1...@codecademy/gamut@32.3.2) (2021-04-26)

### Bug Fixes

- **Anchor:** Allow inline anchors to wrap correctly ([924fb0a](https://github.com/Codecademy/gamut/commit/924fb0aded1e26e9a2e2369e0be324d6aa68290c))

### [32.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.3.0...@codecademy/gamut@32.3.1) (2021-04-26)

### Bug Fixes

- Link Color ([2dd284c](https://github.com/Codecademy/gamut/commit/2dd284c1b46ae7d455aa1657ca8a0fecd528a84a))

## [32.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.2.1...@codecademy/gamut@32.3.0) (2021-04-26)

### Features

- **Anchor:** Variance Migration + ColorMode [GM-203] ([d5ae675](https://github.com/Codecademy/gamut/commit/d5ae6758c65a837066562eb0ed8b964176889148))

### [32.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.2.0...@codecademy/gamut@32.2.1) (2021-04-26)

### Bug Fixes

- **Column:** Make Columns statically 12 on the base ([0933f31](https://github.com/Codecademy/gamut/commit/0933f31842bdb282908687bc31063098d0ef8ddd))

## [32.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.1.4...@codecademy/gamut@32.2.0) (2021-04-26)

### Features

- **Text:** Migrate to variance and add new semantic variants [GM-204] ([463b873](https://github.com/Codecademy/gamut/commit/463b87341bf6692ffc103ca87ad0989d1fd5408d))

### [32.1.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.1.3...@codecademy/gamut@32.1.4) (2021-04-23)

**Note:** Version bump only for package @codecademy/gamut

### [32.1.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.1.2...@codecademy/gamut@32.1.3) (2021-04-23)

**Note:** Version bump only for package @codecademy/gamut

### [32.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.1.1...@codecademy/gamut@32.1.2) (2021-04-22)

### Bug Fixes

- stop providing flat to ButtonDeprecatedBase in AccordionButton ([8426ec7](https://github.com/Codecademy/gamut/commit/8426ec7280d891e71cb7e54fc236d28bdcf09086))

### [32.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.1.0...@codecademy/gamut@32.1.1) (2021-04-22)

**Note:** Version bump only for package @codecademy/gamut

## [32.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@32.0.0...@codecademy/gamut@32.1.0) (2021-04-21)

### Features

- Add PageSection molecule ([ccfb21f](https://github.com/Codecademy/gamut/commit/ccfb21fd77c4741256ee4d282248033680f17fdc))

## [32.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@31.1.0...@codecademy/gamut@32.0.0) (2021-04-20)

### ⚠ BREAKING CHANGES

- add new dot Pattern and rename old dots to checker

### Features

- add new dot Pattern and rename old dots to checker ([cd1919b](https://github.com/Codecademy/gamut/commit/cd1919bbe5552991b336db4f5857082040d1debe))

## [31.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@31.0.7...@codecademy/gamut@31.1.0) (2021-04-20)

### Features

- **SelectDropdown:** Select with styled dropdown ([a362de9](https://github.com/Codecademy/gamut/commit/a362de94527a5a438ba8e3e93047feccfbc89daf))

### [31.0.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@31.0.6...@codecademy/gamut@31.0.7) (2021-04-20)

**Note:** Version bump only for package @codecademy/gamut

### [31.0.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@31.0.5...@codecademy/gamut@31.0.6) (2021-04-20)

**Note:** Version bump only for package @codecademy/gamut

### [31.0.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@31.0.4...@codecademy/gamut@31.0.5) (2021-04-19)

**Note:** Version bump only for package @codecademy/gamut

### [31.0.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@31.0.3...@codecademy/gamut@31.0.4) (2021-04-19)

**Note:** Version bump only for package @codecademy/gamut

### [31.0.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@31.0.2...@codecademy/gamut@31.0.3) (2021-04-19)

**Note:** Version bump only for package @codecademy/gamut

### [31.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@31.0.1...@codecademy/gamut@31.0.2) (2021-04-19)

**Note:** Version bump only for package @codecademy/gamut

### [31.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@31.0.0...@codecademy/gamut@31.0.1) (2021-04-15)

**Note:** Version bump only for package @codecademy/gamut

## [31.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@30.1.2...@codecademy/gamut@31.0.0) (2021-04-15)

### ⚠ BREAKING CHANGES

- auto-centered ToolTips (#1614)

### Features

- auto-centered ToolTips ([#1614](https://github.com/Codecademy/gamut/issues/1614)) ([1a257b4](https://github.com/Codecademy/gamut/commit/1a257b4381f5b2f093baa7ee3a598c637c276898))

### [30.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@30.1.1...@codecademy/gamut@30.1.2) (2021-04-15)

**Note:** Version bump only for package @codecademy/gamut

### [30.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@30.1.0...@codecademy/gamut@30.1.1) (2021-04-15)

### Bug Fixes

- adding aria-required for required GridForm fields ([fe41e4b](https://github.com/Codecademy/gamut/commit/fe41e4bf3548cc8c8d9049c8f973660d8b1f12f7))

## [30.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@30.0.1...@codecademy/gamut@30.1.0) (2021-04-15)

### Features

- **LayoutGrid:** LayoutGrid conversion + Initial Variance Props [GM-81] ([2b51494](https://github.com/Codecademy/gamut/commit/2b514940871759b66f91aa1f333be558e1ee517a))

### [30.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@30.0.0...@codecademy/gamut@30.0.1) (2021-04-15)

**Note:** Version bump only for package @codecademy/gamut

## [30.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.9.8...@codecademy/gamut@30.0.0) (2021-04-14)

### ⚠ BREAKING CHANGES

- **NotificationList:** Replaced old NotificationList & NotificationListItem w/ upgraded components

### Features

- **NotificationList:** Replaced old NotificationList & NotificationListItem w/ upgraded components ([063fd39](https://github.com/Codecademy/gamut/commit/063fd39c95d6355ae711953d8cd8818285ae2f53))

### [29.9.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.9.7...@codecademy/gamut@29.9.8) (2021-04-14)

### Bug Fixes

- added component-test-setup to gamut-kit ([#1610](https://github.com/Codecademy/gamut/issues/1610)) ([9604955](https://github.com/Codecademy/gamut/commit/9604955a8760b0ca04004fd2c87de3af90e1184c))

### [29.9.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.9.6...@codecademy/gamut@29.9.7) (2021-04-13)

**Note:** Version bump only for package @codecademy/gamut

### [29.9.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.9.5...@codecademy/gamut@29.9.6) (2021-04-13)

**Note:** Version bump only for package @codecademy/gamut

### [29.9.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.9.4...@codecademy/gamut@29.9.5) (2021-04-12)

### Bug Fixes

- Adding a11y fixes to NotificationListNew ([fe3a757](https://github.com/Codecademy/gamut/commit/fe3a757a4c98965f0cacd743961bd71b59fd000c))

### [29.9.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.9.3...@codecademy/gamut@29.9.4) (2021-04-12)

**Note:** Version bump only for package @codecademy/gamut

### [29.9.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.9.2...@codecademy/gamut@29.9.3) (2021-04-09)

**Note:** Version bump only for package @codecademy/gamut

### [29.9.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.9.1...@codecademy/gamut@29.9.2) (2021-04-08)

### Bug Fixes

- switch gamut-tests to an internal devDependency ([#1460](https://github.com/Codecademy/gamut/issues/1460)) ([e12d005](https://github.com/Codecademy/gamut/commit/e12d00501bff58e0a5365b950793201fb9f6c640))

### [29.9.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.9.0...@codecademy/gamut@29.9.1) (2021-04-08)

### Bug Fixes

- **ToolTip:** A11y Updates (revert of revert) ([074cdd6](https://github.com/Codecademy/gamut/commit/074cdd6df37dd63b1950ee533c96281d24f4a6b0))

## [29.9.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.8.3...@codecademy/gamut@29.9.0) (2021-04-08)

### Features

- **ColorModes:** Base ColorMode support and serialization of color variables [GM-177] ([b588132](https://github.com/Codecademy/gamut/commit/b5881326ace09f0b1b7052f24e59ecb5b8326aef))

### [29.8.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.8.2...@codecademy/gamut@29.8.3) (2021-04-07)

### Bug Fixes

- **ToolTip:** Revert A11y Update ([995da1a](https://github.com/Codecademy/gamut/commit/995da1a757862f7523844786c9d4199f75f3f130)), closes [Codecademy/gamut#1604](https://github.com/Codecademy/gamut/issues/1604)

### [29.8.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.8.1...@codecademy/gamut@29.8.2) (2021-04-07)

### Bug Fixes

- **ToolTip:** A11y Update ([8cca675](https://github.com/Codecademy/gamut/commit/8cca675e69d421f44d4e910ae75769f3b45d01cf))

### [29.8.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.8.0...@codecademy/gamut@29.8.1) (2021-04-07)

### Bug Fixes

- allow empty strings for anchor and button hrefs ([#1601](https://github.com/Codecademy/gamut/issues/1601)) ([3d6c342](https://github.com/Codecademy/gamut/commit/3d6c342c8a4074ee95d137031cec1c41fb5f4101))

## [29.8.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.7.1...@codecademy/gamut@29.8.0) (2021-04-06)

### Features

- **Variance:** Initial Props and Refactor Tests [WEB-1390] ([e4b5177](https://github.com/Codecademy/gamut/commit/e4b5177544643fec274d20f37be594b140a4cba3))

### [29.7.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.7.0...@codecademy/gamut@29.7.1) (2021-04-05)

**Note:** Version bump only for package @codecademy/gamut

## [29.7.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.6.0...@codecademy/gamut@29.7.0) (2021-04-01)

### Features

- **Input:** React-Recurly edits ([1d2a286](https://github.com/Codecademy/gamut/commit/1d2a28670b6b218a891462191a80e97a982482c9))

## [29.6.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.5.2...@codecademy/gamut@29.6.0) (2021-04-01)

### Features

- **GridForm:** Update the buttons for GridForm submit ([cb03dd2](https://github.com/Codecademy/gamut/commit/cb03dd2a7bce0d2b9baa99349bae22824c0e614b))

### [29.5.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.5.1...@codecademy/gamut@29.5.2) (2021-03-30)

### Bug Fixes

- **NotificationListNew:** remove top pattern ([84c7750](https://github.com/Codecademy/gamut/commit/84c775054992491e57a8b82f62365517fd216c78))

### [29.5.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.5.0...@codecademy/gamut@29.5.1) (2021-03-30)

**Note:** Version bump only for package @codecademy/gamut

## [29.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.4.8...@codecademy/gamut@29.5.0) (2021-03-30)

### Features

- **Text:** Deprecate Text / Heading and add more robust UI Text Component [GM-162] ([78e284f](https://github.com/Codecademy/gamut/commit/78e284f3ce80f14e583af3133f692a7cd91e2196))

### [29.4.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.4.7...@codecademy/gamut@29.4.8) (2021-03-30)

**Note:** Version bump only for package @codecademy/gamut

### [29.4.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.4.6...@codecademy/gamut@29.4.7) (2021-03-29)

### Bug Fixes

- pattern should have aria-hidden ([10b87be](https://github.com/Codecademy/gamut/commit/10b87bee2b9f3a9a261f3560f28a7295b91bb7d4))

### [29.4.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.4.5...@codecademy/gamut@29.4.6) (2021-03-26)

**Note:** Version bump only for package @codecademy/gamut

### [29.4.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.4.4...@codecademy/gamut@29.4.5) (2021-03-26)

### Bug Fixes

- **Alerts:** Add more Y padding for inline alerts (multiline looks weird) [GM-189] ([0b5bc45](https://github.com/Codecademy/gamut/commit/0b5bc45119029be4c8c18140c5342d8be242ffb7))

### [29.4.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.4.3...@codecademy/gamut@29.4.4) (2021-03-25)

**Note:** Version bump only for package @codecademy/gamut

### [29.4.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.4.2...@codecademy/gamut@29.4.3) (2021-03-25)

**Note:** Version bump only for package @codecademy/gamut

### [29.4.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.4.1...@codecademy/gamut@29.4.2) (2021-03-24)

**Note:** Version bump only for package @codecademy/gamut

### [29.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.4.0...@codecademy/gamut@29.4.1) (2021-03-24)

**Note:** Version bump only for package @codecademy/gamut

## [29.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.3.1...@codecademy/gamut@29.4.0) (2021-03-23)

### Features

- **Input:** Add custom gamut-icons to Input components ([cfb3fbe](https://github.com/Codecademy/gamut/commit/cfb3fbe390a88f7e2e513bc76ef90a54051de665))

### [29.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.3.0...@codecademy/gamut@29.3.1) (2021-03-23)

**Note:** Version bump only for package @codecademy/gamut

## [29.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.2.0...@codecademy/gamut@29.3.0) (2021-03-23)

### Features

- **GamutProvider:** Adds single provider for Theme + Cache + Globals + Assets [WEB-1352] [GM-173] ([9eac700](https://github.com/Codecademy/gamut/commit/9eac7009b4d773621a0993cc125d6878b76977ce))

## [29.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.1.0...@codecademy/gamut@29.2.0) (2021-03-23)

### Features

- **Dialog:** Add new Dialog Modal component [GM-18] ([349faa9](https://github.com/Codecademy/gamut/commit/349faa911f61fbf08aa14234d8dfc7ae50135fd7))
- **Markdown:** allow generated heading ids [CET-617] ([34148f4](https://github.com/Codecademy/gamut/commit/34148f4207d7a4ed7ad476a53121f3c2a53b9c0e))

## [29.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.0.1...@codecademy/gamut@29.1.0) (2021-03-22)

### Features

- **FormDescription:** it is now navy ([513b714](https://github.com/Codecademy/gamut/commit/513b7144c3055047920255bb2418ab4d7ef8c075))

### [29.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@29.0.0...@codecademy/gamut@29.0.1) (2021-03-22)

**Note:** Version bump only for package @codecademy/gamut

## [29.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@28.0.1...@codecademy/gamut@29.0.0) (2021-03-22)

### ⚠ BREAKING CHANGES

- converted ToolTip to Emotion (#1409)

### Code Refactoring

- converted ToolTip to Emotion ([#1409](https://github.com/Codecademy/gamut/issues/1409)) ([0a8428f](https://github.com/Codecademy/gamut/commit/0a8428fb59998e98d053b880c92d884fe5639a1d))

### [28.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@28.0.0...@codecademy/gamut@28.0.1) (2021-03-19)

**Note:** Version bump only for package @codecademy/gamut

## [28.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@27.1.1...@codecademy/gamut@28.0.0) (2021-03-18)

### ⚠ BREAKING CHANGES

- **ContentContainer:** update responsive padding

### Features

- **ContentContainer:** update responsive padding ([4f66f22](https://github.com/Codecademy/gamut/commit/4f66f22a3572f1e721b5da0a8c41ebe3dd385279))

### [27.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@27.1.0...@codecademy/gamut@27.1.1) (2021-03-18)

### Bug Fixes

- **NotificationItemNew:** dismiss icon hover ([fe3740e](https://github.com/Codecademy/gamut/commit/fe3740e400e053d1390d0f242dfba5a87aedea81))

## [27.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@27.0.1...@codecademy/gamut@27.1.0) (2021-03-16)

### Features

- **NotificationItemNew:** add new forum notification icons ([cc10d77](https://github.com/Codecademy/gamut/commit/cc10d7773b145c7b11f54e0be9603000d86f4735))

### [27.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@27.0.0...@codecademy/gamut@27.0.1) (2021-03-16)

**Note:** Version bump only for package @codecademy/gamut

## [27.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@26.5.1...@codecademy/gamut@27.0.0) (2021-03-16)

### ⚠ BREAKING CHANGES

- **Card:** Animation Fixes and Gamut migration

### Bug Fixes

- **Card:** Animation Fixes and Gamut migration ([c44ac2f](https://github.com/Codecademy/gamut/commit/c44ac2f096ed36018c5eb41eac5d56ffca8bd74f))

### [26.5.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@26.5.0...@codecademy/gamut@26.5.1) (2021-03-16)

### Bug Fixes

- **NotificationItemNew:** tracking fix & accessibility improvement ([52c73f8](https://github.com/Codecademy/gamut/commit/52c73f884206f404aacd072106dc5024ab9225f0))

## [26.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@26.4.0...@codecademy/gamut@26.5.0) (2021-03-16)

### Features

- **Form:** Input, Select, TextArea, + Error Updates ([#1439](https://github.com/Codecademy/gamut/issues/1439)) ([68f955a](https://github.com/Codecademy/gamut/commit/68f955ae05bfdd76aac64630377298c9d9b2d288))

## [26.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@26.3.0...@codecademy/gamut@26.4.0) (2021-03-15)

### Features

- **GlobalHeader:** header animation on scroll ([#1430](https://github.com/Codecademy/gamut/issues/1430)) ([3c46b5a](https://github.com/Codecademy/gamut/commit/3c46b5ada775471e021de2ead4e2b03b9d4fe126))

## [26.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@26.2.3...@codecademy/gamut@26.3.0) (2021-03-12)

### Features

- **GridForm:** Add tooltip to gridform fields ([e4245d5](https://github.com/Codecademy/gamut/commit/e4245d517b4612e4da0bf215bb98c10d261ae091))

### [26.2.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@26.2.2...@codecademy/gamut@26.2.3) (2021-03-11)

### Bug Fixes

- **Modal:** add aria-label prop ([403f4d4](https://github.com/Codecademy/gamut/commit/403f4d46fd957f170264956dd118a5c47cc9d91f))

### [26.2.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@26.2.1...@codecademy/gamut@26.2.2) (2021-03-09)

### Bug Fixes

- Replace focus-trap with focus-lock-on ([d65e3de](https://github.com/Codecademy/gamut/commit/d65e3de3149a16603039218c81204a914da6c7cd))

### [26.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@26.2.0...@codecademy/gamut@26.2.1) (2021-03-09)

**Note:** Version bump only for package @codecademy/gamut

## [26.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@26.1.0...@codecademy/gamut@26.2.0) (2021-03-09)

### Features

- **SkipToContent:** SkipToContent + SkipToContent target visual identity + emotion [GM-158] [EGG-701] ([6e35189](https://github.com/Codecademy/gamut/commit/6e351891cf499968d2ebd846c36cb299788b0ab5))

## [26.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@26.0.1...@codecademy/gamut@26.1.0) (2021-03-08)

### Features

- **NotificationItemNew:** map notif type to icon if no image url provided ([7198f23](https://github.com/Codecademy/gamut/commit/7198f23e64b79ab7b68489c7ea1df11d7c62a704))

### [26.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@26.0.0...@codecademy/gamut@26.0.1) (2021-03-04)

**Note:** Version bump only for package @codecademy/gamut

## [26.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@25.5.1...@codecademy/gamut@26.0.0) (2021-03-04)

### ⚠ BREAKING CHANGES

- **Alert:** New Visual Identity Alert [GM-119]

### Features

- **Alert:** New Visual Identity Alert [GM-119] ([c170e6f](https://github.com/Codecademy/gamut/commit/c170e6ff3e78327ccc6f4875940ea19e26dd65b9))

### [25.5.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@25.5.0...@codecademy/gamut@25.5.1) (2021-03-04)

**Note:** Version bump only for package @codecademy/gamut

## [25.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@25.4.4...@codecademy/gamut@25.5.0) (2021-03-04)

### Features

- **StackingContext:** Adds consistent reset for root nodes [WEB-1329] ([c107fec](https://github.com/Codecademy/gamut/commit/c107fec7ab2e57e5d706d25f2ff22caaab05a297))

### [25.4.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@25.4.3...@codecademy/gamut@25.4.4) (2021-03-04)

**Note:** Version bump only for package @codecademy/gamut

### [25.4.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@25.4.2...@codecademy/gamut@25.4.3) (2021-03-04)

**Note:** Version bump only for package @codecademy/gamut

### [25.4.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@25.4.1...@codecademy/gamut@25.4.2) (2021-03-04)

**Note:** Version bump only for package @codecademy/gamut

### [25.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@25.4.0...@codecademy/gamut@25.4.1) (2021-03-02)

**Note:** Version bump only for package @codecademy/gamut

## [25.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@25.3.6...@codecademy/gamut@25.4.0) (2021-03-02)

### Features

- **props:** Adds custom shouldForwardProp to omit system props ([2048045](https://github.com/Codecademy/gamut/commit/2048045c2710333a79b4b1f60a41d74128029cfd))

### [25.3.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@25.3.5...@codecademy/gamut@25.3.6) (2021-03-01)

**Note:** Version bump only for package @codecademy/gamut

### [25.3.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@25.3.4...@codecademy/gamut@25.3.5) (2021-03-01)

### Bug Fixes

- use sm columns in xs viewports by default for GridForm ([5aff967](https://github.com/Codecademy/gamut/commit/5aff967e76b305e30737ab4a5b692e39886c2dba))

### [25.3.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@25.3.3...@codecademy/gamut@25.3.4) (2021-02-25)

### Bug Fixes

- **video:** include wrapper in type ([c70d48e](https://github.com/Codecademy/gamut/commit/c70d48e8a4a70a7244a7c4baa31118eb2a371d43))

### [25.3.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@25.3.2...@codecademy/gamut@25.3.3) (2021-02-24)

### Bug Fixes

- **app header mobile & notifs empty container:** add + fix test ids ([cb3b235](https://github.com/Codecademy/gamut/commit/cb3b235f38c104809d887e2d77b812c7dcc60ed6))

### [25.3.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@25.3.1...@codecademy/gamut@25.3.2) (2021-02-23)

**Note:** Version bump only for package @codecademy/gamut

### [25.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@25.3.0...@codecademy/gamut@25.3.1) (2021-02-23)

### Bug Fixes

- **Button:** fix negligent selectors ([f86150b](https://github.com/Codecademy/gamut/commit/f86150bbef7df0c25f06cf045a5b8e2a46a5e440))

## [25.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@25.2.2...@codecademy/gamut@25.3.0) (2021-02-23)

### Features

- **NotificationListNew:** add empty notification ([e1cc1ec](https://github.com/Codecademy/gamut/commit/e1cc1ecd58cb3b644bc4cd2392addc4e9733a33c))

### [25.2.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@25.2.1...@codecademy/gamut@25.2.2) (2021-02-23)

### Bug Fixes

- **NotificationListNew:** Key and spacing issues ([7527e18](https://github.com/Codecademy/gamut/commit/7527e18e560e53f41fe0474675ae44bee38eb064))

### [25.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@25.2.0...@codecademy/gamut@25.2.1) (2021-02-22)

**Note:** Version bump only for package @codecademy/gamut

## [25.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@25.1.0...@codecademy/gamut@25.2.0) (2021-02-22)

### Features

- **Radio:** changes color and adds hover behavior ([#1416](https://github.com/Codecademy/gamut/issues/1416)) ([d397646](https://github.com/Codecademy/gamut/commit/d397646d8fb2583a0d7d6ad352eb5305894a74a6))

## [25.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@25.0.0...@codecademy/gamut@25.1.0) (2021-02-22)

### Features

- **New Notifications components:** notifications list & notification ([3c1b92d](https://github.com/Codecademy/gamut/commit/3c1b92d1e049f161ff5386f16cd48405d4c0bc2d))

## [25.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@24.0.0...@codecademy/gamut@25.0.0) (2021-02-18)

### ⚠ BREAKING CHANGES

- **Banner:** Banner new visual identity [GM-123]

### Features

- **Banner:** Banner new visual identity [GM-123] ([07c26fb](https://github.com/Codecademy/gamut/commit/07c26fbfcfcc0a3fbb2eba84adcc9dac6645876f))

## [24.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@23.2.1...@codecademy/gamut@24.0.0) (2021-02-18)

### ⚠ BREAKING CHANGES

- progress bar theme => variant

### Features

- progress bar theme => variant ([867e974](https://github.com/Codecademy/gamut/commit/867e974613f89708096886aeba4ad71e37ea508a))

### [23.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@23.2.0...@codecademy/gamut@23.2.1) (2021-02-17)

### Bug Fixes

- **GridForm:** Add aria labels to GridForm Radio ([#1410](https://github.com/Codecademy/gamut/issues/1410)) ([79262f5](https://github.com/Codecademy/gamut/commit/79262f5b1fce8c5116dc9e33e7c46926873deaf3))

## [23.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@23.1.0...@codecademy/gamut@23.2.0) (2021-02-17)

### Features

- **Button:** Alternative (secondary) modes and consistent height [GM-126] ([d96d47f](https://github.com/Codecademy/gamut/commit/d96d47fbdc8b94f9251ec7c123d101d38c4e3667))

## [23.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@23.0.1...@codecademy/gamut@23.1.0) (2021-02-17)

### Features

- allowed disabled inputs for GridForm ([1627bf8](https://github.com/Codecademy/gamut/commit/1627bf8d1b4d5d3e24f6e1cd6fabda1573d23a24))

### [23.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@23.0.0...@codecademy/gamut@23.0.1) (2021-02-16)

**Note:** Version bump only for package @codecademy/gamut

## [23.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@22.0.3...@codecademy/gamut@23.0.0) (2021-02-16)

### ⚠ BREAKING CHANGES

- converted ToolTip to Emotion (#1357)

### Miscellaneous Chores

- converted ToolTip to Emotion ([#1357](https://github.com/Codecademy/gamut/issues/1357)) ([3f8a045](https://github.com/Codecademy/gamut/commit/3f8a045f29b15f02da66fb10069064866c44a9e7))

### [22.0.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@22.0.2...@codecademy/gamut@22.0.3) (2021-02-16)

### Bug Fixes

- used 'sanitize-markdown' fork of 'insane' ([f1863bf](https://github.com/Codecademy/gamut/commit/f1863bf00015cf9f9a7551574c1ad842ebd38561))

### [22.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@22.0.1...@codecademy/gamut@22.0.2) (2021-02-16)

**Note:** Version bump only for package @codecademy/gamut

### [22.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@22.0.0...@codecademy/gamut@22.0.1) (2021-02-16)

### Bug Fixes

- **Markdown:** Relative <code> fontSize [TR2-440] ([e401a2f](https://github.com/Codecademy/gamut/commit/e401a2fcc9ea605dfbfa91c7210af2553701a838))

## [22.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@21.3.8...@codecademy/gamut@22.0.0) (2021-02-12)

### ⚠ BREAKING CHANGES

- bumped ESLint packages to latest and added recommended & Jest linting

### Features

- bumped ESLint packages to latest and added recommended & Jest linting ([2e8af11](https://github.com/Codecademy/gamut/commit/2e8af111b372f35f1cfca28cbc22744f7489615d))

### [21.3.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@21.3.7...@codecademy/gamut@21.3.8) (2021-02-12)

**Note:** Version bump only for package @codecademy/gamut

### [21.3.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@21.3.6...@codecademy/gamut@21.3.7) (2021-02-11)

### Bug Fixes

- **Toggle:** remove aria-label ([812065d](https://github.com/Codecademy/gamut/commit/812065d9867d6f162b9a49ba2fa0855cb4fd4bb7))

### [21.3.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@21.3.5...@codecademy/gamut@21.3.6) (2021-02-10)

### Reverts

- fix(AccordionButton) bump specificity of accordion button styles ([c44961f](https://github.com/Codecademy/gamut/commit/c44961f35ed1b8c71443e53b10d30ef02d4d6056)), closes [Codecademy/gamut#1383](https://github.com/Codecademy/gamut/issues/1383)

### [21.3.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@21.3.4...@codecademy/gamut@21.3.5) (2021-02-10)

### Bug Fixes

- **AccordionButton:** bump specificity of accordion button styles ([cde5cee](https://github.com/Codecademy/gamut/commit/cde5cee236788a4cbaeabf0ab63715b9cf3972b9))

### [21.3.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@21.3.3...@codecademy/gamut@21.3.4) (2021-02-09)

**Note:** Version bump only for package @codecademy/gamut

### [21.3.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@21.3.2...@codecademy/gamut@21.3.3) (2021-02-08)

**Note:** Version bump only for package @codecademy/gamut

### [21.3.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@21.3.1...@codecademy/gamut@21.3.2) (2021-02-05)

### Bug Fixes

- remove deprecated elseif scss syntax ([6b36886](https://github.com/Codecademy/gamut/commit/6b3688675eebcfbfe97d4e83462f000ffbdc07e6))

### [21.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@21.3.0...@codecademy/gamut@21.3.1) (2021-02-05)

**Note:** Version bump only for package @codecademy/gamut

## [21.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@21.2.3...@codecademy/gamut@21.3.0) (2021-02-05)

### Features

- added gamut-tests package around component-test-setup ([#1285](https://github.com/Codecademy/gamut/issues/1285)) ([42f10fd](https://github.com/Codecademy/gamut/commit/42f10fd7932d91ac7a7caceb6c875ace53a8e1b0))

### [21.2.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@21.2.2...@codecademy/gamut@21.2.3) (2021-02-04)

**Note:** Version bump only for package @codecademy/gamut

### [21.2.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@21.2.1...@codecademy/gamut@21.2.2) (2021-02-04)

**Note:** Version bump only for package @codecademy/gamut

### [21.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@21.2.0...@codecademy/gamut@21.2.1) (2021-02-03)

**Note:** Version bump only for package @codecademy/gamut

## [21.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@21.1.1...@codecademy/gamut@21.2.0) (2021-02-02)

### Features

- Conversion team pairings on docs: Badge, HighlightedText, ToolTip ([#1337](https://github.com/Codecademy/gamut/issues/1337)) ([a5bc4b4](https://github.com/Codecademy/gamut/commit/a5bc4b46e6d6bd14ed87e8557d869d6499860d26))

### [21.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@21.1.0...@codecademy/gamut@21.1.1) (2021-02-02)

**Note:** Version bump only for package @codecademy/gamut

## [21.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@21.0.0...@codecademy/gamut@21.1.0) (2021-02-02)

### Features

- **Overlay:** Support allowOutsideClick prop ([21a876d](https://github.com/Codecademy/gamut/commit/21a876deab9a788d55bd0e6f86204dbc2423e50c))

## [21.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@20.1.0...@codecademy/gamut@21.0.0) (2021-02-02)

### ⚠ BREAKING CHANGES

- **Alert:** open cta in new tab by default (#1350)

### Features

- **Alert:** open cta in new tab by default ([#1350](https://github.com/Codecademy/gamut/issues/1350)) ([c45ab6f](https://github.com/Codecademy/gamut/commit/c45ab6fb49e9c94b8eb2610f80f12242dd85d006)), closes [#1330](https://github.com/Codecademy/gamut/issues/1330)

## [20.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@20.0.5...@codecademy/gamut@20.1.0) (2021-02-01)

### Features

- **Pattern:** add dot patterns ([#1348](https://github.com/Codecademy/gamut/issues/1348)) ([cf52343](https://github.com/Codecademy/gamut/commit/cf52343bcb17d70db056fe65d2954c385c360a23))

### [20.0.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@20.0.4...@codecademy/gamut@20.0.5) (2021-01-29)

**Note:** Version bump only for package @codecademy/gamut

### [20.0.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@20.0.3...@codecademy/gamut@20.0.4) (2021-01-29)

### Bug Fixes

- guard against undefined body in Overlay ([a8eab2b](https://github.com/Codecademy/gamut/commit/a8eab2b3c6b2ca1ef6df3d0252287bd2f21693cd))

### [20.0.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@20.0.2...@codecademy/gamut@20.0.3) (2021-01-28)

### Bug Fixes

- used useIsomorphicLayoutEffect instead of useLayoutEffect ([2475942](https://github.com/Codecademy/gamut/commit/247594238dc33f7712d20c3c0b724c249429b482))

### [20.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@20.0.1...@codecademy/gamut@20.0.2) (2021-01-28)

### Bug Fixes

- **Alert:** Prevent JS test loop for line defaults ([2c1c467](https://github.com/Codecademy/gamut/commit/2c1c467248c9161d0290feebcf7855f4e3cdeedd))

### [20.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@20.0.0...@codecademy/gamut@20.0.1) (2021-01-28)

### Bug Fixes

- **Truncate:** Fix truncation markup and makes props more flexible ([4f0f710](https://github.com/Codecademy/gamut/commit/4f0f71050ce9b8dff5fe167d81ddd79bbbffc88f))

## [20.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.12.0...@codecademy/gamut@20.0.0) (2021-01-28)

### ⚠ BREAKING CHANGES

- **Toggle:** refactor to emotion and add focus styles

### Features

- **Toggle:** refactor to emotion and add focus styles ([54a17f4](https://github.com/Codecademy/gamut/commit/54a17f4d25832416a33a7a4e09911c6fb1015999))

## [19.12.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.11.7...@codecademy/gamut@19.12.0) (2021-01-27)

### Features

- add 3-video gallery component ([a9175ec](https://github.com/Codecademy/gamut/commit/a9175ece067e716476c85609d904f1e5e3ea9155))

### [19.11.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.11.6...@codecademy/gamut@19.11.7) (2021-01-27)

### Bug Fixes

- re-add accordion animation ([cde0235](https://github.com/Codecademy/gamut/commit/cde0235b8fbfea3f970a080efbb68b926ad2bf3a))

### [19.11.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.11.5...@codecademy/gamut@19.11.6) (2021-01-27)

**Note:** Version bump only for package @codecademy/gamut

### [19.11.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.11.4...@codecademy/gamut@19.11.5) (2021-01-25)

**Note:** Version bump only for package @codecademy/gamut

### [19.11.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.11.3...@codecademy/gamut@19.11.4) (2021-01-25)

### Bug Fixes

- **Checkbox:** Fixes :checked + :disabled styles ([b06c2e4](https://github.com/Codecademy/gamut/commit/b06c2e4819c47644e12632ab15d34ad91a2c96ed))

### [19.11.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.11.2...@codecademy/gamut@19.11.3) (2021-01-22)

**Note:** Version bump only for package @codecademy/gamut

### [19.11.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.11.1...@codecademy/gamut@19.11.2) (2021-01-20)

### Bug Fixes

- **Checkbox:** Remove overwritten data-testids on checkboxes ([a7792e7](https://github.com/Codecademy/gamut/commit/a7792e73f84f65cf2139322bd4a56de443e5c6c8))

### [19.11.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.11.0...@codecademy/gamut@19.11.1) (2021-01-19)

### Bug Fixes

- **Markdown:** Don't wrap MarkdownAnchor component in tag overrides ([#1286](https://github.com/Codecademy/gamut/issues/1286)) ([74d4fe3](https://github.com/Codecademy/gamut/commit/74d4fe36b58e2c75380fd94c19fd0cb05c56ecdc))

## [19.11.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.10.2...@codecademy/gamut@19.11.0) (2021-01-19)

### Features

- **Interstitial:** add focus mgmt to Interstitial ([18fcc9f](https://github.com/Codecademy/gamut/commit/18fcc9f8bf7567b9df2b8dbed9c8c4ef6979a5aa))

### [19.10.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.10.1...@codecademy/gamut@19.10.2) (2021-01-18)

### Bug Fixes

- Converting from SCSS to emotion for Form and GridForm components ([dee4938](https://github.com/Codecademy/gamut/commit/dee4938ece08e3e66f5cfb24ed2edff467b609f1))

### [19.10.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.10.0...@codecademy/gamut@19.10.1) (2021-01-15)

### Bug Fixes

- **Overlay:** Body overflow hidden iOS bug ([c5a2057](https://github.com/Codecademy/gamut/commit/c5a205713ab44c11ac2eb93b79c70ca63bc4a4b3)), closes [/github.com/streamich/react-use/issues/1477#issuecomment-749788126](https://github.com/Codecademy//github.com/streamich/react-use/issues/1477/issues/issuecomment-749788126)

## [19.10.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.9.3...@codecademy/gamut@19.10.0) (2021-01-13)

### Features

- **Pattern:** add new Pattern component ([#1271](https://github.com/Codecademy/gamut/issues/1271)) ([c392c8f](https://github.com/Codecademy/gamut/commit/c392c8fe647811354dff89a0cddf198cb4cb0b2b))

### [19.9.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.9.2...@codecademy/gamut@19.9.3) (2021-01-12)

**Note:** Version bump only for package @codecademy/gamut

### [19.9.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.9.1...@codecademy/gamut@19.9.2) (2021-01-08)

### Bug Fixes

- added fontSmoothing to buttons ([6afbe95](https://github.com/Codecademy/gamut/commit/6afbe9532aa16282a370910c0bb5955ae1033478))

### [19.9.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.9.0...@codecademy/gamut@19.9.1) (2021-01-08)

### Bug Fixes

- **toggle:** aria-label typo ([8d948ac](https://github.com/Codecademy/gamut/commit/8d948ac624760b6300d7aa00d3030b161c3da6b5))

## [19.9.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.8.2...@codecademy/gamut@19.9.0) (2021-01-07)

### Features

- **Anchor:** add variants to anchor ([e3ad3c3](https://github.com/Codecademy/gamut/commit/e3ad3c311ba1342c9c3e0e09d1f11b27bbb6c549))

### [19.8.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.8.1...@codecademy/gamut@19.8.2) (2021-01-07)

### Bug Fixes

- **IconButton:** make children prop optional ([57c4226](https://github.com/Codecademy/gamut/commit/57c422644b876ec651f6026163cc661e113e8930))

### [19.8.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.8.0...@codecademy/gamut@19.8.1) (2021-01-06)

### Bug Fixes

- **Markdown:** prevent re-renders caused by default prop ([b54253f](https://github.com/Codecademy/gamut/commit/b54253fc9b39e9831fced3f6c66a8bd9db9fe50b))

## [19.8.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.7.3...@codecademy/gamut@19.8.0) (2020-12-21)

### Features

- **Toggle:** adds a className prop to the Toggle component ([f032766](https://github.com/Codecademy/gamut/commit/f0327664a735140e4ebb5619e283011249c543a3))

### [19.7.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.7.2...@codecademy/gamut@19.7.3) (2020-12-18)

**Note:** Version bump only for package @codecademy/gamut

### [19.7.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.7.1...@codecademy/gamut@19.7.2) (2020-12-18)

**Note:** Version bump only for package @codecademy/gamut

### [19.7.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.7.0...@codecademy/gamut@19.7.1) (2020-12-16)

### Bug Fixes

- revert "feat: add testId prop to Container ([#1242](https://github.com/Codecademy/gamut/issues/1242))" ([#1248](https://github.com/Codecademy/gamut/issues/1248)) ([5a69644](https://github.com/Codecademy/gamut/commit/5a69644499ec9f684d670aa11250e3ab1db767cd))

## [19.7.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.6.0...@codecademy/gamut@19.7.0) (2020-12-16)

### Features

- added focus-visible to newer buttons and similar ([a105d03](https://github.com/Codecademy/gamut/commit/a105d03d7753e22dc91db76b05ba9684fcd7acdb))

## [19.6.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.5.0...@codecademy/gamut@19.6.0) (2020-12-16)

### Features

- added size prop for buttons ([da17d06](https://github.com/Codecademy/gamut/commit/da17d069e5ec4d9b7635d7900efb13190d0aa349))

## [19.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.4.0...@codecademy/gamut@19.5.0) (2020-12-15)

### Features

- add testId prop to Container ([#1242](https://github.com/Codecademy/gamut/issues/1242)) ([3db2a8f](https://github.com/Codecademy/gamut/commit/3db2a8fbcdcd3abba25c32771f7d53e95f8d068d))

## [19.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.3.3...@codecademy/gamut@19.4.0) (2020-12-14)

### Features

- **Markdown:** Add onAnchorClick prop ([110c263](https://github.com/Codecademy/gamut/commit/110c263214e620c808abf5e9a1a91b8c2a7a7e96))

### [19.3.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.3.2...@codecademy/gamut@19.3.3) (2020-12-14)

### Bug Fixes

- **FillButton:** corrected hover styles on FillButton in dark mode ([bcde7ab](https://github.com/Codecademy/gamut/commit/bcde7abfeaf94c5b288a30806c2eb8b333abdddf))

### [19.3.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.3.1...@codecademy/gamut@19.3.2) (2020-12-14)

**Note:** Version bump only for package @codecademy/gamut

### [19.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.3.0...@codecademy/gamut@19.3.1) (2020-12-11)

**Note:** Version bump only for package @codecademy/gamut

## [19.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.2.0...@codecademy/gamut@19.3.0) (2020-12-11)

### Features

- onboarded eslint-plugin-simple-import-sort into ESLint plugin ([59d6fe5](https://github.com/Codecademy/gamut/commit/59d6fe54d9af4b3ba2a88f7c234f65fc63506c0c))

## [19.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.1.3...@codecademy/gamut@19.2.0) (2020-12-10)

### Features

- **Box:** Adds a set of utility Box components using system props ([3a2353e](https://github.com/Codecademy/gamut/commit/3a2353e00b22fa2e93a5fa287dcd1f972b00c731))

### [19.1.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.1.2...@codecademy/gamut@19.1.3) (2020-12-08)

### Bug Fixes

- **Form:** Remove flex-start declaration ([40b5316](https://github.com/Codecademy/gamut/commit/40b53168d3d3b9b041ecfc9446d133c83ce3f080))

### [19.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.1.1...@codecademy/gamut@19.1.2) (2020-12-08)

### Bug Fixes

- stop using CardBody padding in ToolTip ([0b9a90b](https://github.com/Codecademy/gamut/commit/0b9a90b6baa12446ff44d7f966f28d7fcd6698e0))

### [19.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.1.0...@codecademy/gamut@19.1.1) (2020-12-08)

**Note:** Version bump only for package @codecademy/gamut

## [19.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.0.5...@codecademy/gamut@19.1.0) (2020-12-07)

### Features

- **modal:** add aria-modal="true" ([7ca7db6](https://github.com/Codecademy/gamut/commit/7ca7db65fe4a5be80cde32df5157b0cf6327f52b))

### [19.0.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.0.4...@codecademy/gamut@19.0.5) (2020-12-07)

**Note:** Version bump only for package @codecademy/gamut

### [19.0.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.0.3...@codecademy/gamut@19.0.4) (2020-12-03)

**Note:** Version bump only for package @codecademy/gamut

### [19.0.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.0.2...@codecademy/gamut@19.0.3) (2020-12-02)

### [19.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.0.1...@codecademy/gamut@19.0.2) (2020-12-02)

### 🐛 Bug Fixes

- prevent VO from reading Close Icon in Alert ([#1197](https://github.com/Codecademy/gamut/issues/1197)) ([5c0fec3](https://github.com/Codecademy/gamut/commit/5c0fec3b98ba39dabc8472209613a4afd1ca9ac7))

### [19.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@19.0.0...@codecademy/gamut@19.0.1) (2020-12-01)

### 🐛 Bug Fixes

- **Popover:** Switch Popover to use allowOutsideClick ([#1194](https://github.com/Codecademy/gamut/issues/1194)) ([8becd84](https://github.com/Codecademy/gamut/commit/8becd8421b57928cff569088f06303ba51697195))

## [19.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@18.0.0...@codecademy/gamut@19.0.0) (2020-12-01)

### ⚠ BREAKING CHANGES

- replace VisualTheme enum with string type union (#1166)

### Other Changes

- replace VisualTheme enum with string type union ([#1166](https://github.com/Codecademy/gamut/issues/1166)) ([30827e3](https://github.com/Codecademy/gamut/commit/30827e3f47610b074f23cc51f3ab51dbb55bc609))

## [18.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.4.4...@codecademy/gamut@18.0.0) (2020-12-01)

### ⚠ BREAKING CHANGES

- used Emotion for Anchor

### ✨ Features

- used Emotion for Anchor ([3d32ceb](https://github.com/Codecademy/gamut/commit/3d32ceb1c3c242254712a50d154121d7ffa19032))

### [17.4.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.4.3...@codecademy/gamut@17.4.4) (2020-11-30)

### [17.4.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.4.2...@codecademy/gamut@17.4.3) (2020-11-30)

### [17.4.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.4.1...@codecademy/gamut@17.4.2) (2020-11-24)

### 🐛 Bug Fixes

- **Notification:** Remove moment from notification and remove rendundancies WEB-1093 ([#1162](https://github.com/Codecademy/gamut/issues/1162)) ([fa69aea](https://github.com/Codecademy/gamut/commit/fa69aeace0a9f71efca92764327ef57ea25cb2a5))

### [17.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.4.0...@codecademy/gamut@17.4.1) (2020-11-24)

### 🐛 Bug Fixes

- prevent VO from saying "group" for ProgressBar ([#1184](https://github.com/Codecademy/gamut/issues/1184)) ([2b755a8](https://github.com/Codecademy/gamut/commit/2b755a8c671720a8b6daca89edb2b379070ba2c5))

## [17.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.3.11...@codecademy/gamut@17.4.0) (2020-11-20)

### ✨ Features

- **Button:** Automatically switch to anchor tag when href is defined ([#1172](https://github.com/Codecademy/gamut/issues/1172)) ([a7f539e](https://github.com/Codecademy/gamut/commit/a7f539ed083100980610542b9052d7d519a50ca9))

### [17.3.11](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.3.10...@codecademy/gamut@17.3.11) (2020-11-19)

### [17.3.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.3.9...@codecademy/gamut@17.3.10) (2020-11-19)

### Other Changes

- Bump to true emotion 11 release ([#1148](https://github.com/Codecademy/gamut/issues/1148)) ([d0ba23d](https://github.com/Codecademy/gamut/commit/d0ba23d07a3a59e8b407ac3f24abedd8e8521e69))

### [17.3.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.3.8...@codecademy/gamut@17.3.9) (2020-11-19)

### [17.3.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.3.7...@codecademy/gamut@17.3.8) (2020-11-17)

### [17.3.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.3.6...@codecademy/gamut@17.3.7) (2020-11-16)

### [17.3.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.3.5...@codecademy/gamut@17.3.6) (2020-11-13)

### [17.3.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.3.4...@codecademy/gamut@17.3.5) (2020-11-13)

### 🐛 Bug Fixes

- **Gamut:** Standardizes node type props as "as" GM-53 ([#1141](https://github.com/Codecademy/gamut/issues/1141)) ([b2473fa](https://github.com/Codecademy/gamut/commit/b2473fa84146473c0377959ab3ee009d88e9a465))

### [17.3.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.3.3...@codecademy/gamut@17.3.4) (2020-11-13)

### 🐛 Bug Fixes

- fixes an a11y bug in the MenuItem component ([#1139](https://github.com/Codecademy/gamut/issues/1139)) ([8040f95](https://github.com/Codecademy/gamut/commit/8040f95567dcf27988da6abbc602df74e6e14e64))

### [17.3.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.3.2...@codecademy/gamut@17.3.3) (2020-11-13)

### 🐛 Bug Fixes

- used type-only export for ButtonProps ([#1147](https://github.com/Codecademy/gamut/issues/1147)) ([7146bb9](https://github.com/Codecademy/gamut/commit/7146bb9a2c68d8c00891259346b6752fdcb14bf5))

### [17.3.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.3.1...@codecademy/gamut@17.3.2) (2020-11-13)

### [17.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.3.0...@codecademy/gamut@17.3.1) (2020-11-12)

### 🐛 Bug Fixes

- **DeprecatedTabs:** Remove DeprecatedTabs component GM-54 ([#1140](https://github.com/Codecademy/gamut/issues/1140)) ([1b41c89](https://github.com/Codecademy/gamut/commit/1b41c89ca139bbf27a10dbf2489fc9cc0fd580c5))

## [17.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.2.0...@codecademy/gamut@17.3.0) (2020-11-10)

### ✨ Features

- add new Button ([#1119](https://github.com/Codecademy/gamut/issues/1119)) ([a7ed112](https://github.com/Codecademy/gamut/commit/a7ed112f8bea02cb53950bf470170fe857a4cbea))

## [17.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.1.0...@codecademy/gamut@17.2.0) (2020-11-10)

### ✨ Features

- **Styles:** Create system styles and gamut theme ([#1127](https://github.com/Codecademy/gamut/issues/1127)) ([fb9d9cd](https://github.com/Codecademy/gamut/commit/fb9d9cd6f64d5ca24025731186c009b84808e812))

## [17.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@17.0.0...@codecademy/gamut@17.1.0) (2020-11-09)

### ✨ Features

- Minimally added focus-visible with postcss-focus-visible ([#1129](https://github.com/Codecademy/gamut/issues/1129)) ([6ee3065](https://github.com/Codecademy/gamut/commit/6ee30651a43c6a9fdd62d52f7b15cb96389cc8b6))

## [17.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.4.3...@codecademy/gamut@17.0.0) (2020-11-05)

### ⚠ BREAKING CHANGES

- deprecate Button and ButtonBase (#1069)

### ✨ Features

- deprecate Button and ButtonBase ([#1069](https://github.com/Codecademy/gamut/issues/1069)) ([172b2ba](https://github.com/Codecademy/gamut/commit/172b2ba023561e40cdc037c50402a7d6615cec64))

### [16.4.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.4.2...@codecademy/gamut@16.4.3) (2020-11-05)

### [16.4.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.4.1...@codecademy/gamut@16.4.2) (2020-11-04)

### Other Changes

- **Dependencies:** Deps ([#1122](https://github.com/Codecademy/gamut/issues/1122)) ([f1a68de](https://github.com/Codecademy/gamut/commit/f1a68de07fea75de02ab7f57a05108df01191397)), closes [#1079](https://github.com/Codecademy/gamut/issues/1079) [#1080](https://github.com/Codecademy/gamut/issues/1080) [#1082](https://github.com/Codecademy/gamut/issues/1082) [#1083](https://github.com/Codecademy/gamut/issues/1083) [#1085](https://github.com/Codecademy/gamut/issues/1085) [#1086](https://github.com/Codecademy/gamut/issues/1086) [#1087](https://github.com/Codecademy/gamut/issues/1087) [#1088](https://github.com/Codecademy/gamut/issues/1088) [#1090](https://github.com/Codecademy/gamut/issues/1090) [#1091](https://github.com/Codecademy/gamut/issues/1091) [#1092](https://github.com/Codecademy/gamut/issues/1092) [#1089](https://github.com/Codecademy/gamut/issues/1089) [#1093](https://github.com/Codecademy/gamut/issues/1093) [#1000](https://github.com/Codecademy/gamut/issues/1000) [#1098](https://github.com/Codecademy/gamut/issues/1098) [#1099](https://github.com/Codecademy/gamut/issues/1099) [#1100](https://github.com/Codecademy/gamut/issues/1100) [#1101](https://github.com/Codecademy/gamut/issues/1101) [#1102](https://github.com/Codecademy/gamut/issues/1102) [#1103](https://github.com/Codecademy/gamut/issues/1103) [#1104](https://github.com/Codecademy/gamut/issues/1104) [#1105](https://github.com/Codecademy/gamut/issues/1105) [#1106](https://github.com/Codecademy/gamut/issues/1106) [#1108](https://github.com/Codecademy/gamut/issues/1108) [#1107](https://github.com/Codecademy/gamut/issues/1107)

### [16.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.4.0...@codecademy/gamut@16.4.1) (2020-11-04)

### 🐛 Bug Fixes

- fixes an a11y bug in Alert component ([#1117](https://github.com/Codecademy/gamut/issues/1117)) ([51d1770](https://github.com/Codecademy/gamut/commit/51d17708f721d4edc70412c148953743d0785341))

## [16.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.3.2...@codecademy/gamut@16.4.0) (2020-11-02)

### ✨ Features

- **Emotion:** Upgrade to Emotion 11 ([#944](https://github.com/Codecademy/gamut/issues/944)) ([547c17e](https://github.com/Codecademy/gamut/commit/547c17e22c6e5d6f9074c2e7c63c73968da4bab2))

### [16.3.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.3.1...@codecademy/gamut@16.3.2) (2020-10-28)

### [16.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.3.0...@codecademy/gamut@16.3.1) (2020-10-27)

### 🐛 Bug Fixes

- fixes export/import of bodyportal ([#1078](https://github.com/Codecademy/gamut/issues/1078)) ([9543ce2](https://github.com/Codecademy/gamut/commit/9543ce2292d633c337e0149b73c0e48ff0e856d4))

## [16.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.2.7...@codecademy/gamut@16.3.0) (2020-10-22)

### ✨ Features

- Add a popover component ([#846](https://github.com/Codecademy/gamut/issues/846)) ([baaef9d](https://github.com/Codecademy/gamut/commit/baaef9db73282e868fef4f519201b64c8f54d0a2))

### [16.2.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.2.6...@codecademy/gamut@16.2.7) (2020-10-20)

### [16.2.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.2.5...@codecademy/gamut@16.2.6) (2020-10-20)

### [16.2.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.2.4...@codecademy/gamut@16.2.5) (2020-10-20)

### [16.2.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.2.3...@codecademy/gamut@16.2.4) (2020-10-20)

### Other Changes

- add stop gap themes for buttons ([#1063](https://github.com/Codecademy/gamut/issues/1063)) ([19b3835](https://github.com/Codecademy/gamut/commit/19b3835cd315922602b478d17c8b614d9f827604))

### [16.2.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.2.2...@codecademy/gamut@16.2.3) (2020-10-19)

### Other Changes

- aria hidded added to chevron in accordion button component ([#1062](https://github.com/Codecademy/gamut/issues/1062)) ([b942a50](https://github.com/Codecademy/gamut/commit/b942a50be40dbba3b7f4fa75a03f897a74485008))

### 🐛 Bug Fixes

- corrected GridForm Values to allow FileList ([#983](https://github.com/Codecademy/gamut/issues/983)) ([68f99c2](https://github.com/Codecademy/gamut/commit/68f99c223e9ed1974eaa3cae94e52ce8444fab84))

### [16.2.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.2.1...@codecademy/gamut@16.2.2) (2020-10-16)

### Other Changes

- bump a few assorted dependencies to latest ([#986](https://github.com/Codecademy/gamut/issues/986)) ([2d61eef](https://github.com/Codecademy/gamut/commit/2d61eefa4fb0d8604d99e8aae45131b93d045248)), closes [#930](https://github.com/Codecademy/gamut/issues/930) [#900](https://github.com/Codecademy/gamut/issues/900) [#987](https://github.com/Codecademy/gamut/issues/987) [#988](https://github.com/Codecademy/gamut/issues/988) [#989](https://github.com/Codecademy/gamut/issues/989) [#990](https://github.com/Codecademy/gamut/issues/990) [#991](https://github.com/Codecademy/gamut/issues/991) [#992](https://github.com/Codecademy/gamut/issues/992) [#994](https://github.com/Codecademy/gamut/issues/994) [#1002](https://github.com/Codecademy/gamut/issues/1002) [#1004](https://github.com/Codecademy/gamut/issues/1004) [#1005](https://github.com/Codecademy/gamut/issues/1005) [#1007](https://github.com/Codecademy/gamut/issues/1007) [#1006](https://github.com/Codecademy/gamut/issues/1006) [#1010](https://github.com/Codecademy/gamut/issues/1010) [#1011](https://github.com/Codecademy/gamut/issues/1011) [#996](https://github.com/Codecademy/gamut/issues/996) [#995](https://github.com/Codecademy/gamut/issues/995) [#997](https://github.com/Codecademy/gamut/issues/997) [#993](https://github.com/Codecademy/gamut/issues/993) [#1013](https://github.com/Codecademy/gamut/issues/1013) [#1014](https://github.com/Codecademy/gamut/issues/1014) [#1016](https://github.com/Codecademy/gamut/issues/1016) [#1015](https://github.com/Codecademy/gamut/issues/1015) [#1017](https://github.com/Codecademy/gamut/issues/1017) [#1008](https://github.com/Codecademy/gamut/issues/1008) [#1012](https://github.com/Codecademy/gamut/issues/1012) [#1018](https://github.com/Codecademy/gamut/issues/1018) [#1020](https://github.com/Codecademy/gamut/issues/1020) [#1021](https://github.com/Codecademy/gamut/issues/1021) [#1022](https://github.com/Codecademy/gamut/issues/1022) [#1023](https://github.com/Codecademy/gamut/issues/1023) [#1024](https://github.com/Codecademy/gamut/issues/1024) [#1025](https://github.com/Codecademy/gamut/issues/1025) [#1026](https://github.com/Codecademy/gamut/issues/1026) [#1028](https://github.com/Codecademy/gamut/issues/1028) [#1029](https://github.com/Codecademy/gamut/issues/1029) [#1031](https://github.com/Codecademy/gamut/issues/1031) [#1032](https://github.com/Codecademy/gamut/issues/1032) [#1035](https://github.com/Codecademy/gamut/issues/1035) [#1027](https://github.com/Codecademy/gamut/issues/1027) [#1034](https://github.com/Codecademy/gamut/issues/1034) [#1039](https://github.com/Codecademy/gamut/issues/1039) [#1041](https://github.com/Codecademy/gamut/issues/1041) [#1033](https://github.com/Codecademy/gamut/issues/1033) [#1042](https://github.com/Codecademy/gamut/issues/1042) [#1043](https://github.com/Codecademy/gamut/issues/1043) [#1044](https://github.com/Codecademy/gamut/issues/1044) [#1045](https://github.com/Codecademy/gamut/issues/1045) [#1047](https://github.com/Codecademy/gamut/issues/1047) [#1048](https://github.com/Codecademy/gamut/issues/1048) [#1050](https://github.com/Codecademy/gamut/issues/1050) [#1051](https://github.com/Codecademy/gamut/issues/1051) [#1052](https://github.com/Codecademy/gamut/issues/1052) [#1053](https://github.com/Codecademy/gamut/issues/1053) [#1054](https://github.com/Codecademy/gamut/issues/1054)

### [16.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.2.0...@codecademy/gamut@16.2.1) (2020-10-14)

## [16.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.1.5...@codecademy/gamut@16.2.0) (2020-10-14)

### ✨ Features

- **LayoutGrid:** add rowspan to LayoutGrid and fix colors for ProLogo ([#1056](https://github.com/Codecademy/gamut/issues/1056)) ([a820693](https://github.com/Codecademy/gamut/commit/a8206937a02909c776f63c4c391af7043f7cf5db))

### [16.1.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.1.4...@codecademy/gamut@16.1.5) (2020-10-08)

### Other Changes

- rename 's' styles to 'styles' ([#984](https://github.com/Codecademy/gamut/issues/984)) ([0cf7210](https://github.com/Codecademy/gamut/commit/0cf721035564f9050cdbcc9de689f149be0e96a2))

### [16.1.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.1.3...@codecademy/gamut@16.1.4) (2020-10-08)

### [16.1.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.1.2...@codecademy/gamut@16.1.3) (2020-10-08)

### [16.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.1.1...@codecademy/gamut@16.1.2) (2020-10-06)

### Other Changes

- This seems like it should have been there before? ([#979](https://github.com/Codecademy/gamut/issues/979)) ([e2e28e7](https://github.com/Codecademy/gamut/commit/e2e28e7052feb722130a8ded4eb8c966b240a824))

### [16.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.1.0...@codecademy/gamut@16.1.1) (2020-10-06)

### 🗑 Reverts

- Revert "chore: set packages to have publishConfig: access: public ([#970](https://github.com/Codecademy/gamut/issues/970))" ([#981](https://github.com/Codecademy/gamut/issues/981)) ([056f5ac](https://github.com/Codecademy/gamut/commit/056f5ac0df91493c2535274ec043d6e4335d71d8))

### Other Changes

- set packages to have publishConfig: access: public ([#970](https://github.com/Codecademy/gamut/issues/970)) ([bd026a8](https://github.com/Codecademy/gamut/commit/bd026a85193dbd077d0ee8661df996d105cf709c))
- set packages to have publishConfig: access: public (again) ([#982](https://github.com/Codecademy/gamut/issues/982)) ([294d355](https://github.com/Codecademy/gamut/commit/294d355f353dc307a400679ce849dd7b2388d95d)), closes [#970](https://github.com/Codecademy/gamut/issues/970) [#981](https://github.com/Codecademy/gamut/issues/981)

## [16.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.0.14...@codecademy/gamut@16.1.0) (2020-10-02)

### ✨ Features

- Added HiddenText component ([#949](https://github.com/Codecademy/gamut/issues/949)) ([68f8486](https://github.com/Codecademy/gamut/commit/68f8486d6320f67741813fac6c422880130e63fe))

### [16.0.14](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.0.13...@codecademy/gamut@16.0.14) (2020-09-29)

### [16.0.13](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.0.12...@codecademy/gamut@16.0.13) (2020-09-28)

### [16.0.12](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.0.11...@codecademy/gamut@16.0.12) (2020-09-25)

### 🐛 Bug Fixes

- **Button:** Add rel by default if none is set when target=blank ([#973](https://github.com/Codecademy/gamut/issues/973)) ([8e5bade](https://github.com/Codecademy/gamut/commit/8e5baded035cb21a151083c309665165e8d9c4b2))

### [16.0.11](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.0.10...@codecademy/gamut@16.0.11) (2020-09-25)

### Other Changes

- **TSLint:** TS 4.0.2 and Eslint 6.5.1 ([#968](https://github.com/Codecademy/gamut/issues/968)) ([b2c3ad5](https://github.com/Codecademy/gamut/commit/b2c3ad556f46d0c7589e8211c39c226dbca26d43))

### [16.0.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.0.9...@codecademy/gamut@16.0.10) (2020-09-24)

### [16.0.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.0.8...@codecademy/gamut@16.0.9) (2020-09-24)

### [16.0.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.0.7...@codecademy/gamut@16.0.8) (2020-09-24)

### Other Changes

- Fix variables ([#965](https://github.com/Codecademy/gamut/issues/965)) ([a6c3c18](https://github.com/Codecademy/gamut/commit/a6c3c1829e6456b19cbbff0d5d15e4cca4856285))

### [16.0.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.0.6...@codecademy/gamut@16.0.7) (2020-09-22)

### Other Changes

- Fix deprecation warning ([#962](https://github.com/Codecademy/gamut/issues/962)) ([2431dcc](https://github.com/Codecademy/gamut/commit/2431dcc220667119cf895564b87724c317c29a98))

### [16.0.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.0.5...@codecademy/gamut@16.0.6) (2020-09-22)

### 🐛 Bug Fixes

- updated Select key to take in id ([#959](https://github.com/Codecademy/gamut/issues/959)) ([e09587f](https://github.com/Codecademy/gamut/commit/e09587fd3ee258e82e168b0e58d6fcde010582c0))

### [16.0.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.0.4...@codecademy/gamut@16.0.5) (2020-09-22)

### 🐛 Bug Fixes

- **GridForm:** only set aria-live on first error component ([#960](https://github.com/Codecademy/gamut/issues/960)) ([2dfdaee](https://github.com/Codecademy/gamut/commit/2dfdaee0ceda9005d9a10b127e060efa7fda0156))

### [16.0.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.0.3...@codecademy/gamut@16.0.4) (2020-09-03)

### 💅 Styles

- use white-space: pre-line for Alert ([#951](https://github.com/Codecademy/gamut/issues/951)) ([ace3557](https://github.com/Codecademy/gamut/commit/ace35571bbb4c0a0c550993ac3255e5db058c321))

### [16.0.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.0.2...@codecademy/gamut@16.0.3) (2020-09-02)

### [16.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.0.1...@codecademy/gamut@16.0.2) (2020-09-01)

### [16.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@16.0.0...@codecademy/gamut@16.0.1) (2020-08-28)

### 🐛 Bug Fixes

- RadialProgress inner circle shouldn't show at value 0 ([#947](https://github.com/Codecademy/gamut/issues/947)) ([891b0de](https://github.com/Codecademy/gamut/commit/891b0de5f2d60ef00efc6a005e6fd691f9ac3f42))

## [16.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@15.0.1...@codecademy/gamut@16.0.0) (2020-08-28)

### ⚠ BREAKING CHANGES

- Swapped default font family to Apercu (#935)

### ✨ Features

- Swapped default font family to Apercu ([#935](https://github.com/Codecademy/gamut/issues/935)) ([ce20167](https://github.com/Codecademy/gamut/commit/ce20167524c2302cff218261d10a81eb3deb41c0)), closes [#943](https://github.com/Codecademy/gamut/issues/943)

### [15.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@15.0.0...@codecademy/gamut@15.0.1) (2020-08-27)

## [15.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@14.0.5...@codecademy/gamut@15.0.0) (2020-08-27)

### ⚠ BREAKING CHANGES

- Added import/no-default-export to ESLint config (#929)

### ✨ Features

- Added import/no-default-export to ESLint config ([#929](https://github.com/Codecademy/gamut/issues/929)) ([7bbc10d](https://github.com/Codecademy/gamut/commit/7bbc10d85f1090064bc98f96c2eb5218a93c7d8a))

### [14.0.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@14.0.4...@codecademy/gamut@14.0.5) (2020-08-24)

### [14.0.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@14.0.3...@codecademy/gamut@14.0.4) (2020-08-24)

### [14.0.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@14.0.2...@codecademy/gamut@14.0.3) (2020-08-21)

### 🐛 Bug Fixes

- add sideEffects globs that catch all components ([#932](https://github.com/Codecademy/gamut/issues/932)) ([5cc4204](https://github.com/Codecademy/gamut/commit/5cc4204784c73b24c30de51931fb9f4d90538120))

### [14.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@14.0.1...@codecademy/gamut@14.0.2) (2020-08-21)

### [14.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@14.0.0...@codecademy/gamut@14.0.1) (2020-08-21)

## [14.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@13.0.0...@codecademy/gamut@14.0.0) (2020-08-18)

### ⚠ BREAKING CHANGES

- **Gamut:** Enable Emotion (#917)

### ✨ Features

- **Gamut:** Enable Emotion ([#917](https://github.com/Codecademy/gamut/issues/917)) ([11c83a5](https://github.com/Codecademy/gamut/commit/11c83a58736f080abd87019990d5c8049bdf9c9a))

## [13.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@12.3.4...@codecademy/gamut@13.0.0) (2020-08-17)

### ⚠ BREAKING CHANGES

- **Accordion:** Decoupled AccordionArea and AccordionButton (#889)

### ✨ Features

- **Accordion:** Decoupled AccordionArea and AccordionButton ([#889](https://github.com/Codecademy/gamut/issues/889)) ([82ddf09](https://github.com/Codecademy/gamut/commit/82ddf099b6ce91bc437ed63e9dfa4f917ebffa0a))

### [12.3.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@12.3.3...@codecademy/gamut@12.3.4) (2020-08-14)

### [12.3.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@12.3.2...@codecademy/gamut@12.3.3) (2020-08-13)

### Other Changes

- Migrated default exports to named ([#913](https://github.com/Codecademy/gamut/issues/913)) ([5250e0c](https://github.com/Codecademy/gamut/commit/5250e0c1a104694ec6cc44d5cab45bd401b85f56))

### [12.3.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@12.3.1...@codecademy/gamut@12.3.2) (2020-08-11)

### Other Changes

- fix git urls ([00c57a1](https://github.com/Codecademy/gamut/commit/00c57a1dab9fbc196f820471729dc5a43445280e))

### [12.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@12.2.6...@codecademy/gamut@12.3.1) (2020-08-11)

### ✨ Features

- **Icons:** Update Delete & Check Icons and add contributing guide GM-63 GM-67 ([#912](https://github.com/Codecademy/gamut/issues/912)) ([3db8c74](https://github.com/Codecademy/gamut/commit/3db8c74f4f73153ca8409570bb424158495d2ce6))
- **Overlay:** Adds Overlay body scroll lock [GM-26] ([#857](https://github.com/Codecademy/gamut/issues/857)) ([04520b2](https://github.com/Codecademy/gamut/commit/04520b2002c8cb096ad97bf0c39f277fb8a794d4))

### Other Changes

- **deps:** update react-use ([8877737](https://github.com/Codecademy/gamut/commit/88777373fbf084e5dd610cb967919d33138ce122))
- fix package.json artifacts ([2bb761f](https://github.com/Codecademy/gamut/commit/2bb761fa3133b858bcef7ea369f9a7b616b09c42))

### [12.2.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@12.2.5...@codecademy/gamut@12.2.6) (2020-08-06)

### 🐛 Bug Fixes

- **CardShell:** Add Cardshell to the sideEffect list ([#910](https://github.com/Codecademy/gamut/issues/910)) ([b8ce5a1](https://github.com/Codecademy/gamut/commit/b8ce5a13ce54c543c1839eedc7d8e4c8470b871f))

### [12.2.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@12.2.4...@codecademy/gamut@12.2.5) (2020-08-06)

### 🐛 Bug Fixes

- MarkdownAnchor should still render children ([#909](https://github.com/Codecademy/gamut/issues/909)) ([1e7303c](https://github.com/Codecademy/gamut/commit/1e7303c14b38c6def962259af8a4e938e2760237))
- **Toggle:** Convert rem to px-rem() ([#897](https://github.com/Codecademy/gamut/issues/897)) ([5a7b0b1](https://github.com/Codecademy/gamut/commit/5a7b0b1494f56148fffbc241dd81f6f77eaf6889))

### [12.2.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@12.2.3...@codecademy/gamut@12.2.4) (2020-08-06)

### [12.2.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@12.2.2...@codecademy/gamut@12.2.3) (2020-08-06)

### 🐛 Bug Fixes

- **Alert:** make alert tabbable for voiceover ([#903](https://github.com/Codecademy/gamut/issues/903)) ([d29d92e](https://github.com/Codecademy/gamut/commit/d29d92e90caee12ced405a31a8cf5373e6502903))

### [12.2.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@12.2.1...@codecademy/gamut@12.2.2) (2020-07-29)

### [12.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@12.2.0...@codecademy/gamut@12.2.1) (2020-07-29)

### ✨ Features

- Added basic Anchor component ([#883](https://github.com/Codecademy/gamut/issues/883)) ([ed7d27b](https://github.com/Codecademy/gamut/commit/ed7d27b8ed033506aadc94dadf7323b8eaf0eab8))

### Other Changes

- Revert "Merge branch 'next' into master" ([#898](https://github.com/Codecademy/gamut/issues/898)) ([c055d41](https://github.com/Codecademy/gamut/commit/c055d4103ba70782ffe825053ce45e66447a220a))

## [12.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@12.1.2...@codecademy/gamut@12.2.0) (2020-07-27)

### ✨ Features

- Create default main export for gamut-styles [WEB-895] ([#820](https://github.com/Codecademy/gamut/issues/820)) ([be4e941](https://github.com/Codecademy/gamut/commit/be4e9415c6e14f2d6905d7f94587fc59d3d0ba45))
- **Emotion:** Add Emotion Dependency to Next WEB-982 ([#888](https://github.com/Codecademy/gamut/issues/888)) ([d24fda1](https://github.com/Codecademy/gamut/commit/d24fda19cd7ba7af94a0a9b42a262e4843f83a2f))

### Other Changes

- Merge branch 'next' into master ([9eb2c8e](https://github.com/Codecademy/gamut/commit/9eb2c8ef3605db8efb6e96eac043eb1d046514dd))

### [12.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@12.1.1...@codecademy/gamut@12.1.2) (2020-07-27)

### Other Changes

- Used default outline for active and focused Tabs ([#892](https://github.com/Codecademy/gamut/issues/892)) ([0d14b51](https://github.com/Codecademy/gamut/commit/0d14b519aa78c4f229aa261b8814aa4d543f1b36))

### [12.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@12.1.0...@codecademy/gamut@12.1.1) (2020-07-24)

### 🐛 Bug Fixes

- **Button:** Added align-items: center to Button styles ([#884](https://github.com/Codecademy/gamut/issues/884)) ([cc4280e](https://github.com/Codecademy/gamut/commit/cc4280ee1b324cc023cbdfcc2d0271a04fda2f1f))

## [12.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@12.0.1...@codecademy/gamut@12.1.0) (2020-07-24)

### ✨ Features

- **Toggle:** create alternative toggle ([#885](https://github.com/Codecademy/gamut/issues/885)) ([b3a8996](https://github.com/Codecademy/gamut/commit/b3a8996b65fe10947420520ac608e4e61b4a485f))

### [12.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@12.0.0...@codecademy/gamut@12.0.1) (2020-07-22)

### Other Changes

- Fix close alert acessibility ([#882](https://github.com/Codecademy/gamut/issues/882)) ([c9bfc68](https://github.com/Codecademy/gamut/commit/c9bfc683bf84a479e2bcd1d1d2b8e8ce57a5cd66))

## [12.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@11.1.0...@codecademy/gamut@12.0.0) (2020-07-22)

### ⚠ BREAKING CHANGES

- **Icons:** Streamline Icon Set Full [GM-30] (#838)

### ✨ Features

- **Icons:** Streamline Icon Set Full [GM-30] ([#838](https://github.com/Codecademy/gamut/issues/838)) ([6044658](https://github.com/Codecademy/gamut/commit/6044658c5fc97edcb100bc38b529c4837df5fd96))

## [11.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@11.0.0...@codecademy/gamut@11.1.0) (2020-07-21)

### ✨ Features

- **GridForm:** Allow overriding submit's disabled and outline props ([#881](https://github.com/Codecademy/gamut/issues/881)) ([e6cfbfb](https://github.com/Codecademy/gamut/commit/e6cfbfb15d1512ead3adb00f822575a62bf44a75))

## [11.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@10.0.0...@codecademy/gamut@11.0.0) (2020-07-21)

### ⚠ BREAKING CHANGES

- **GridForm:** Simplified GridForm labels to allow React.ReactNode or be hidden (#844)

### ✨ Features

- **GridForm:** Simplified GridForm labels to allow React.ReactNode or be hidden ([#844](https://github.com/Codecademy/gamut/issues/844)) ([8466f15](https://github.com/Codecademy/gamut/commit/8466f15e83d0946ecfc16fbc3b30fc0a45e59b53))

## [10.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.5.5...@codecademy/gamut@10.0.0) (2020-07-21)

### ⚠ BREAKING CHANGES

- Strict TypeScript with react-hook-form@6 (#852)

### 🐛 Bug Fixes

- Strict TypeScript with react-hook-form@6 ([#852](https://github.com/Codecademy/gamut/issues/852)) ([817fa8c](https://github.com/Codecademy/gamut/commit/817fa8c7e05be6556e4e2f393bbe52fe142d63e4))

### [9.5.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.5.4...@codecademy/gamut@9.5.5) (2020-07-17)

### 🐛 Bug Fixes

- Automatically add display names to anonymous function components ([#878](https://github.com/Codecademy/gamut/issues/878)) ([a6296fb](https://github.com/Codecademy/gamut/commit/a6296fb5e9e701e7e4a7740341e4dac6b04f0b96))

### [9.5.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.5.3...@codecademy/gamut@9.5.4) (2020-07-17)

### Other Changes

- Erroneous error ([#880](https://github.com/Codecademy/gamut/issues/880)) ([5228f25](https://github.com/Codecademy/gamut/commit/5228f25a17cb4c37ca6ea4baa5b449bd961dd02b))

### [9.5.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.5.2...@codecademy/gamut@9.5.3) (2020-07-17)

### Other Changes

- Used old ChevronDownIcon in AccordionButton ([#879](https://github.com/Codecademy/gamut/issues/879)) ([e5d29a4](https://github.com/Codecademy/gamut/commit/e5d29a47cc1eb6e58e3671680969b9da5edfc8ec))

### [9.5.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.5.1...@codecademy/gamut@9.5.2) (2020-07-16)

### 🐛 Bug Fixes

- gridform validation ([#875](https://github.com/Codecademy/gamut/issues/875)) ([efc757a](https://github.com/Codecademy/gamut/commit/efc757af76afd22cedd98595126087e76c2bdd06))

### [9.5.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.5.0...@codecademy/gamut@9.5.1) (2020-07-14)

### Other Changes

- **Styleguide:** Add prop descriptions Gamut A-F GM-42 ([#872](https://github.com/Codecademy/gamut/issues/872)) ([bb46a47](https://github.com/Codecademy/gamut/commit/bb46a4703f3d242eefac178f14b84007b2c4c457))

## [9.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.2.9...@codecademy/gamut@9.5.0) (2020-07-13)

### 💅 Styles

- remove right left padding on checkbox and radio labels ([#871](https://github.com/Codecademy/gamut/issues/871)) ([31c7d78](https://github.com/Codecademy/gamut/commit/31c7d78ef591a086755845fb5828330a12142bb2))

### ✨ Features

- **Accordion:** Accordion alignment: 'large' size; no outline in plain ([#870](https://github.com/Codecademy/gamut/issues/870)) ([e17ad5d](https://github.com/Codecademy/gamut/commit/e17ad5d037fd2d084fb57fe1179abeaad57b26ec))
- **Gamut:** Added Accordion component ([#826](https://github.com/Codecademy/gamut/issues/826)) ([caf52d9](https://github.com/Codecademy/gamut/commit/caf52d9e0408580ddab965750ae619b7626b28e7))

### [9.2.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.2.8...@codecademy/gamut@9.2.9) (2020-07-08)

### Other Changes

- Refactor GridFormInputGroup test assertions and renderers ([#867](https://github.com/Codecademy/gamut/issues/867)) ([0b56726](https://github.com/Codecademy/gamut/commit/0b567266236819bd0e11b8952b1677a4496d4dcd))

### [9.2.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.2.7...@codecademy/gamut@9.2.8) (2020-07-08)

### 🐛 Bug Fixes

- accessibility changes ([#863](https://github.com/Codecademy/gamut/issues/863)) ([51cce73](https://github.com/Codecademy/gamut/commit/51cce73923d59fbe39011a69e6baebc88130cf03))

### [9.2.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.2.6...@codecademy/gamut@9.2.7) (2020-06-30)

### 💅 Styles

- set default red color for form errors ([#855](https://github.com/Codecademy/gamut/issues/855)) ([ede31dd](https://github.com/Codecademy/gamut/commit/ede31dd2c4a142fbc1d23d72f7cdb1f6889b03a9))

### [9.2.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.2.5...@codecademy/gamut@9.2.6) (2020-06-30)

### 🐛 Bug Fixes

- **Markdown:** allow flexible vimeo videos in markdown ([#853](https://github.com/Codecademy/gamut/issues/853)) ([829002d](https://github.com/Codecademy/gamut/commit/829002d50d1839cf4007d64dc46b40f70b338f92))

### [9.2.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.2.4...@codecademy/gamut@9.2.5) (2020-06-29)

### 🐛 Bug Fixes

- **Video:** make video styles more flexible ([#854](https://github.com/Codecademy/gamut/issues/854)) ([cadab3a](https://github.com/Codecademy/gamut/commit/cadab3a5cf25ee23f3215428c49d0b93155bc87c))

### [9.2.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.2.3...@codecademy/gamut@9.2.4) (2020-06-25)

### 🐛 Bug Fixes

- **Video:** check if onReady exists ([#851](https://github.com/Codecademy/gamut/issues/851)) ([059d346](https://github.com/Codecademy/gamut/commit/059d34674a991ba2955a27e2ed0fe72598de35cf))

### [9.2.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.2.2...@codecademy/gamut@9.2.3) (2020-06-24)

### 🐛 Bug Fixes

- **Video:** add onReady prop ([#847](https://github.com/Codecademy/gamut/issues/847)) ([147a11e](https://github.com/Codecademy/gamut/commit/147a11e22700530cecab1a3458fe901848f8fe3d))

### [9.2.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.2.1...@codecademy/gamut@9.2.2) (2020-06-23)

### [9.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.2.0...@codecademy/gamut@9.2.1) (2020-06-22)

### 🐛 Bug Fixes

- **Video:** add onPlay prop to Video for tracking purposes ([#845](https://github.com/Codecademy/gamut/issues/845)) ([70c6ff9](https://github.com/Codecademy/gamut/commit/70c6ff9e0c579effe696592671841a251908d8c6))

## [9.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.1.2...@codecademy/gamut@9.2.0) (2020-06-18)

### ✨ Features

- **Video:** a new video component ([#842](https://github.com/Codecademy/gamut/issues/842)) ([afdd0d3](https://github.com/Codecademy/gamut/commit/afdd0d3437faa3abf302cc0fa3089b1ab8cb1302))

### [9.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.1.1...@codecademy/gamut@9.1.2) (2020-06-16)

### Other Changes

- Change FormGroupLabel styles for accessibility ([#839](https://github.com/Codecademy/gamut/issues/839)) ([dcb12ca](https://github.com/Codecademy/gamut/commit/dcb12caa95138b7c20338684f9675782291a6b9e))

### [9.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.1.0...@codecademy/gamut@9.1.1) (2020-06-16)

### 🐛 Bug Fixes

- **CheckboxField:** allow react nodes for checkbox description ([#840](https://github.com/Codecademy/gamut/issues/840)) ([9758f9f](https://github.com/Codecademy/gamut/commit/9758f9f096df4fbd8114f563dc94c15c96dd1ac1))

## [9.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.0.5...@codecademy/gamut@9.1.0) (2020-06-16)

### ✨ Features

- make text field labels optional ([#837](https://github.com/Codecademy/gamut/issues/837)) ([d9ca277](https://github.com/Codecademy/gamut/commit/d9ca2775eaf5366b422a194a7224251f0271608d))

### [9.0.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.0.4...@codecademy/gamut@9.0.5) (2020-06-12)

### 🐛 Bug Fixes

- allow field props to GridForm to contain IDs ([#835](https://github.com/Codecademy/gamut/issues/835)) ([444f56b](https://github.com/Codecademy/gamut/commit/444f56b0e4ab368f114bde3b941dd62814005efe))

### [9.0.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.0.3...@codecademy/gamut@9.0.4) (2020-06-11)

### [9.0.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.0.2...@codecademy/gamut@9.0.3) (2020-06-10)

### 🐛 Bug Fixes

- set Input border color for accessibility ([#832](https://github.com/Codecademy/gamut/issues/832)) ([f7394a7](https://github.com/Codecademy/gamut/commit/f7394a755b5ba49abd78998a6a679fb355275db1))

### [9.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.0.1...@codecademy/gamut@9.0.2) (2020-06-09)

### [9.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@9.0.0...@codecademy/gamut@9.0.1) (2020-06-09)

## [9.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@8.5.1...@codecademy/gamut@9.0.0) (2020-06-09)

### ⚠ BREAKING CHANGES

- **Gamut:** Added text-decoration: underline to Markdown links (#793)

### ✨ Features

- **Gamut:** Added text-decoration: underline to Markdown links ([#793](https://github.com/Codecademy/gamut/issues/793)) ([1f3c0ac](https://github.com/Codecademy/gamut/commit/1f3c0aced800ea2d00815654343433061890b608))

### Other Changes

- Allowed Alerts to not be passed an onClose callback ([#829](https://github.com/Codecademy/gamut/issues/829)) ([c461eaf](https://github.com/Codecademy/gamut/commit/c461eaf72330b6ccf1928f1f7f94d624e430b4ea))
- Hid SkipToContent's down arrow from narration ([#802](https://github.com/Codecademy/gamut/issues/802)) ([cdfd8da](https://github.com/Codecademy/gamut/commit/cdfd8dace9e609f79c776b89c501ff81163dd7e9))

### [8.5.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@8.5.0...@codecademy/gamut@8.5.1) (2020-06-08)

### Other Changes

- remove register from custom input ([#830](https://github.com/Codecademy/gamut/issues/830)) ([3dd7b94](https://github.com/Codecademy/gamut/commit/3dd7b94e97548dc5820cd6e4728294399fefccf4))

## [8.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@8.4.0...@codecademy/gamut@8.5.0) (2020-06-05)

### ✨ Features

- add ID prop to BaseFormField and test that GridForm renders them ([da6ac24](https://github.com/Codecademy/gamut/commit/da6ac249c27b025782a019fd6329771d00a60f23))

## [8.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@8.3.0...@codecademy/gamut@8.4.0) (2020-06-03)

### ✨ Features

- **Gamut:** Add focus state to Checkbox [GM-28] ([#825](https://github.com/Codecademy/gamut/issues/825)) ([b1f512d](https://github.com/Codecademy/gamut/commit/b1f512d751d746e9b05e8b77775e0566a1159c78))

## [8.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@8.2.1...@codecademy/gamut@8.3.0) (2020-06-03)

### ✨ Features

- add Id props for GridFormInputGroups ([#824](https://github.com/Codecademy/gamut/issues/824)) ([5d4ba4f](https://github.com/Codecademy/gamut/commit/5d4ba4ff3c256f99c517276eec120402857b7f26))

### [8.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@8.2.0...@codecademy/gamut@8.2.1) (2020-05-22)

### 🐛 Bug Fixes

- **Overlay:** Fixed Overlay click-outside functionality ([#817](https://github.com/Codecademy/gamut/issues/817)) ([0971c33](https://github.com/Codecademy/gamut/commit/0971c339a5b9dc8cde6d57be7edf914e59475b36))

## [8.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@8.1.0...@codecademy/gamut@8.2.0) (2020-05-21)

### ✨ Features

- **Tab:** Forward data attributes ([#810](https://github.com/Codecademy/gamut/issues/810)) ([e00d60d](https://github.com/Codecademy/gamut/commit/e00d60d4ef21f45e92a0428857be638109c52c7b))

## [8.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@8.0.1...@codecademy/gamut@8.1.0) (2020-05-21)

### ✨ Features

- **Gamut:** Add docs/command for working with Gamut pre-publish ([#807](https://github.com/Codecademy/gamut/issues/807)) ([e142dae](https://github.com/Codecademy/gamut/commit/e142daee977ca2ff2968f29dd15fa08d05292293))

### [8.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@8.0.0...@codecademy/gamut@8.0.1) (2020-05-20)

### 🐛 Bug Fixes

- preserve display name on card shell ([#812](https://github.com/Codecademy/gamut/issues/812)) ([ca1d3c0](https://github.com/Codecademy/gamut/commit/ca1d3c0bcb46c5220e76854a2572691943456c93))

### Other Changes

- update changelog manually ([95e7838](https://github.com/Codecademy/gamut/commit/95e7838386eca0dcb4684a03ca7c29897797f399))

## [8.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.11.0...@codecademy/gamut@8.0.0) (2020-05-20)

### ⚠ BREAKING CHANGES

- Refactor Modal and Overlay components [GM-24] (#806)

### ✨ Features

- Refactor Modal and Overlay components [GM-24] ([#806](https://github.com/Codecademy/gamut/issues/806)) ([01367fc](https://github.com/Codecademy/gamut/commit/01367fc607fd122d6b07c4244224907cfa3b0ea1))

## [7.11.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.10.1...@codecademy/gamut@7.11.0) (2020-05-20)

### ✨ Features

- **Gamut:** Add Input Stepper ([#753](https://github.com/Codecademy/gamut/issues/753)) ([1d110a0](https://github.com/Codecademy/gamut/commit/1d110a0bddc73141ba0d12b5d766c47b740a923f))

### [7.10.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.10.0...@codecademy/gamut@7.10.1) (2020-05-20)

### Other Changes

- Allowed general text inputs for GridForm ([#811](https://github.com/Codecademy/gamut/issues/811)) ([f8e5c3b](https://github.com/Codecademy/gamut/commit/f8e5c3b45695ff8d50d7b1a12afb44d77b386698))

## [7.10.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.9.0...@codecademy/gamut@7.10.0) (2020-05-19)

### ✨ Features

- **GridForm:** Update GridFormField label type to accept ReactNodes. ([#809](https://github.com/Codecademy/gamut/issues/809)) ([72d829d](https://github.com/Codecademy/gamut/commit/72d829d628097df290d794e35a79a09f14e2e382))

## [7.9.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.8.2...@codecademy/gamut@7.9.0) (2020-05-15)

### ✨ Features

- **Gamut:** Disable GridForm submit until required field are complete ([#798](https://github.com/Codecademy/gamut/issues/798)) ([cec230f](https://github.com/Codecademy/gamut/commit/cec230f92d33102d6e2e999513117f58f71e11e0))

### [7.8.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.8.1...@codecademy/gamut@7.8.2) (2020-05-15)

### 🐛 Bug Fixes

- **Gamut:** Pass down error to GridFormCustomInput ([#804](https://github.com/Codecademy/gamut/issues/804)) ([de90e1c](https://github.com/Codecademy/gamut/commit/de90e1ce35f675796f1c83f1af1225d80ba3b2c0))

### [7.8.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.8.0...@codecademy/gamut@7.8.1) (2020-05-12)

### 🐛 Bug Fixes

- **Gamut:** Correctly hooked up GridForm's radio-group inputs for validation updates ([#795](https://github.com/Codecademy/gamut/issues/795)) ([2cd6d7a](https://github.com/Codecademy/gamut/commit/2cd6d7a99e582fedf021b9cc3fb8ee8587c509fe))

## [7.8.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.7.1...@codecademy/gamut@7.8.0) (2020-05-12)

### ✨ Features

- **Gamut:** Checkbox default style changes and add multiline prop ([#796](https://github.com/Codecademy/gamut/issues/796)) ([f83b362](https://github.com/Codecademy/gamut/commit/f83b362dbcb9e9a49f052e03284cd9e6f1bd814c))

### [7.7.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.7.0...@codecademy/gamut@7.7.1) (2020-05-11)

### Other Changes

- remove appbartab and make headertab simpler ([#792](https://github.com/Codecademy/gamut/issues/792)) ([2db0e54](https://github.com/Codecademy/gamut/commit/2db0e5487d3e488e28145249311f6f64118b4ed6))

## [7.7.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.6.0...@codecademy/gamut@7.7.0) (2020-05-09)

### ✨ Features

- **Gamut:** Allowed GridForm text fields to be of type 'date' ([#783](https://github.com/Codecademy/gamut/issues/783)) ([418b32b](https://github.com/Codecademy/gamut/commit/418b32b19c0db071a2bed4f004da0370fa610043))

## [7.6.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.5.3...@codecademy/gamut@7.6.0) (2020-05-08)

### ✨ Features

- **Gamut:** Allowed Alert to receive a class name ([#784](https://github.com/Codecademy/gamut/issues/784)) ([fd29141](https://github.com/Codecademy/gamut/commit/fd2914183d603bd03dafa06b16953f9d937e07ae))

### [7.5.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.5.2...@codecademy/gamut@7.5.3) (2020-05-07)

### Other Changes

- Allowed GridForm to not take in any fields ([#787](https://github.com/Codecademy/gamut/issues/787)) ([a9bf324](https://github.com/Codecademy/gamut/commit/a9bf324d8614ad05530d9f8540542bfde6d59a97))

### [7.5.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.5.1...@codecademy/gamut@7.5.2) (2020-05-07)

### Other Changes

- Allow GridFormCheckboxInput to take in a ReactNode as its label ([#785](https://github.com/Codecademy/gamut/issues/785)) ([63ecaa1](https://github.com/Codecademy/gamut/commit/63ecaa1b879e11c109c9918552ed7048861cc55d))

### [7.5.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.5.0...@codecademy/gamut@7.5.1) (2020-05-07)

### Other Changes

- Fixed prettier issue on master ([#786](https://github.com/Codecademy/gamut/issues/786)) ([f012068](https://github.com/Codecademy/gamut/commit/f012068519da38305dc35e506dbe32384a76901d))

## [7.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.4.8...@codecademy/gamut@7.5.0) (2020-05-06)

### ✨ Features

- **Gamut:** added RadioGroup inputs for GridForm ([#759](https://github.com/Codecademy/gamut/issues/759)) ([6d969b8](https://github.com/Codecademy/gamut/commit/6d969b8b02aa200ae47dd61a05911c4070a74d7a))

### [7.4.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.4.7...@codecademy/gamut@7.4.8) (2020-05-06)

### Other Changes

- Removed unused deprecated button themes ([#774](https://github.com/Codecademy/gamut/issues/774)) ([013e403](https://github.com/Codecademy/gamut/commit/013e40398ad3cd9adcaf3cfb5e7bd4cf39b63659))

### [7.4.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.4.6...@codecademy/gamut@7.4.7) (2020-05-05)

### [7.4.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.4.5...@codecademy/gamut@7.4.6) (2020-05-05)

### [7.4.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.4.4...@codecademy/gamut@7.4.5) (2020-05-04)

### Other Changes

- Update prettier & Run prettier on packages ([#773](https://github.com/Codecademy/gamut/issues/773)) ([2f012a1](https://github.com/Codecademy/gamut/commit/2f012a122a6ff75b58274cf6060087d5b86d4200))

### [7.4.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.4.3...@codecademy/gamut@7.4.4) (2020-05-04)

### Other Changes

- Add XL size to class templating and types ([#768](https://github.com/Codecademy/gamut/issues/768)) ([8c2c717](https://github.com/Codecademy/gamut/commit/8c2c7179e6c819fda93297503d2ed1c3ace9a8cf))

### [7.4.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.4.2...@codecademy/gamut@7.4.3) (2020-05-01)

### 🐛 Bug Fixes

- **Gamut:** Removed unnecessary useEffect registers in GridForm ([#767](https://github.com/Codecademy/gamut/issues/767)) ([529878e](https://github.com/Codecademy/gamut/commit/529878e17a3447dda65ffae069856f7883e24f47))

### [7.4.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.4.1...@codecademy/gamut@7.4.2) (2020-04-30)

### 🐛 Bug Fixes

- **Documentation:** Rework Foundation Documentation ([#763](https://github.com/Codecademy/gamut/issues/763)) ([d0f3f9d](https://github.com/Codecademy/gamut/commit/d0f3f9d6d9d28aec8d50f1a62da21755b0f653c9))

### [7.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.4.0...@codecademy/gamut@7.4.1) (2020-04-30)

### Other Changes

- Corrected ProgressBar blues ([#754](https://github.com/Codecademy/gamut/issues/754)) ([b112594](https://github.com/Codecademy/gamut/commit/b112594d99f6aa353f80f4d74a2f39af64ceb62b))

## [7.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.3.1...@codecademy/gamut@7.4.0) (2020-04-29)

### ✨ Features

- **Typography:** Typography tweaks and format documentation ([#750](https://github.com/Codecademy/gamut/issues/750)) ([3a12f2a](https://github.com/Codecademy/gamut/commit/3a12f2a9e1b35b59f135371b3fe7dca3bf1d9ee4))

### [7.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.3.0...@codecademy/gamut@7.3.1) (2020-04-29)

## [7.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.2.0...@codecademy/gamut@7.3.0) (2020-04-28)

### ✨ Features

- **Gamut:** switched ProgressBar back to taking in a 'style' prop ([#752](https://github.com/Codecademy/gamut/issues/752)) ([eb4f640](https://github.com/Codecademy/gamut/commit/eb4f640d0c146f878435295021d31d82571c656a))

## [7.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.1.3...@codecademy/gamut@7.2.0) (2020-04-27)

### ✨ Features

- **grid-form:** add onUpdate to GridForm fields ([#751](https://github.com/Codecademy/gamut/issues/751)) ([b465604](https://github.com/Codecademy/gamut/commit/b465604bbabd237b33a38332cee2814042ec94fe))

### [7.1.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.1.2...@codecademy/gamut@7.1.3) (2020-04-24)

### 🐛 Bug Fixes

- reset gamut ButtonBase styles to default ([#614](https://github.com/Codecademy/gamut/issues/614)) ([a902ba7](https://github.com/Codecademy/gamut/commit/a902ba71b98f444569a2398c2ae05964c95b726b))

### [7.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.1.1...@codecademy/gamut@7.1.2) (2020-04-23)

### Other Changes

- Added a comment ([7c2a27a](https://github.com/Codecademy/gamut/commit/7c2a27a8e35629a6298e924e3c0be799ceeeacf6))

### [7.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.1.0...@codecademy/gamut@7.1.1) (2020-04-22)

### 🐛 Bug Fixes

- **Alert:** Export BannerType enum to be used from root ([#748](https://github.com/Codecademy/gamut/issues/748)) ([28449c3](https://github.com/Codecademy/gamut/commit/28449c39ebcddce23ab0efa40179790b7718f0e1))

## [7.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.0.3...@codecademy/gamut@7.1.0) (2020-04-22)

### ✨ Features

- **Gamut:** added ProgressBar minimumPercent and theme props ([#739](https://github.com/Codecademy/gamut/issues/739)) ([b17a7bc](https://github.com/Codecademy/gamut/commit/b17a7bc263fdb7d1b08c6c942bbe3849ef867496))

### [7.0.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.0.2...@codecademy/gamut@7.0.3) (2020-04-21)

### 🏗 Build System

- **Gamut:** add gamut-icons to gamut dependencies ([#747](https://github.com/Codecademy/gamut/issues/747)) ([99a204d](https://github.com/Codecademy/gamut/commit/99a204d42b62880daf3e5d7e7e571584e34306ce))

### [7.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.0.1...@codecademy/gamut@7.0.2) (2020-04-21)

### Other Changes

- Do not use definition files for exports ([#743](https://github.com/Codecademy/gamut/issues/743)) ([9eb8dab](https://github.com/Codecademy/gamut/commit/9eb8dabb0c989b8d0861a0da1ef425f86b644296))

### [7.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@7.0.0...@codecademy/gamut@7.0.1) (2020-04-21)

### Other Changes

- Exports responsive types from the root ([#742](https://github.com/Codecademy/gamut/issues/742)) ([6b0f2a8](https://github.com/Codecademy/gamut/commit/6b0f2a803ace62b0e581ba4ebf5d632cb5addb02))

## [7.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@6.1.0...@codecademy/gamut@7.0.0) (2020-04-21)

### ⚠ BREAKING CHANGES

- **Typography:** Heading Primitives and reconfigured responsive styles (#722)

### ✨ Features

- **Typography:** Heading Primitives and reconfigured responsive styles ([#722](https://github.com/Codecademy/gamut/issues/722)) ([63da7ca](https://github.com/Codecademy/gamut/commit/63da7cacd51be872cf30401343d6ed20106ec77b))

## [6.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@6.0.0...@codecademy/gamut@6.1.0) (2020-04-20)

### ✨ Features

- **Alert:** Adds alert banner and new status themes ([#703](https://github.com/Codecademy/gamut/issues/703)) ([b9b97f4](https://github.com/Codecademy/gamut/commit/b9b97f496647855b8d0f938dc12b231036a79100))

## [6.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@5.1.0...@codecademy/gamut@6.0.0) (2020-04-20)

### ⚠ BREAKING CHANGES

- moved Logo atom to brand-components (#718)

### ✨ Features

- moved Logo atom to brand-components ([#718](https://github.com/Codecademy/gamut/issues/718)) ([55c4fcc](https://github.com/Codecademy/gamut/commit/55c4fccb578241abc6cb07d302e563100f8f18a9))

## [5.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@5.0.0...@codecademy/gamut@5.1.0) (2020-04-20)

### ✨ Features

- **GridForm:** added placeholder, stretch submit options ([#737](https://github.com/Codecademy/gamut/issues/737)) ([c110b25](https://github.com/Codecademy/gamut/commit/c110b254cd62f4a9bc68b5e4a72b18b9c34a7b58))

## [5.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@4.0.0...@codecademy/gamut@5.0.0) (2020-04-17)

### ⚠ BREAKING CHANGES

- **Gamut:** removed deprecated primary, blue, red, and yellow button colors (#714)

### Other Changes

- **Gamut:** removed deprecated primary, blue, red, and yellow button colors ([#714](https://github.com/Codecademy/gamut/issues/714)) ([7f4df44](https://github.com/Codecademy/gamut/commit/7f4df44a4193b1eb4a291633e26e27d1b9971634))

## [4.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@3.7.3...@codecademy/gamut@4.0.0) (2020-04-17)

### ⚠ BREAKING CHANGES

- **Gamut:** removed easily replaceable deprecated swatches- colors (#717)

### Other Changes

- **Gamut:** removed easily replaceable deprecated swatches- colors ([#717](https://github.com/Codecademy/gamut/issues/717)) ([9b17bd5](https://github.com/Codecademy/gamut/commit/9b17bd55640e0fcb6c061c4f71b83fb7f2d04130))

### [3.7.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@3.7.2...@codecademy/gamut@3.7.3) (2020-04-17)

### [3.7.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@3.7.1...@codecademy/gamut@3.7.2) (2020-04-17)

### Other Changes

- Removed easily replaceable deprecated gamut- colors ([#716](https://github.com/Codecademy/gamut/issues/716)) ([9d52423](https://github.com/Codecademy/gamut/commit/9d52423927793284cd8404f15623fcfe03aa79b6))

### [3.7.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@3.7.0...@codecademy/gamut@3.7.1) (2020-04-16)

### Other Changes

- Tweaked AccordionButton to look more like the nice LE yellow ones ([#730](https://github.com/Codecademy/gamut/issues/730)) ([b54771e](https://github.com/Codecademy/gamut/commit/b54771edd6c00f01788289ea90c7c7541f055a3f))

## [3.7.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@3.6.0...@codecademy/gamut@3.7.0) (2020-04-16)

### ✨ Features

- **gamut:** Add GridForm Submit Button functionality ([#732](https://github.com/Codecademy/gamut/issues/732)) ([08ef6c3](https://github.com/Codecademy/gamut/commit/08ef6c3b536a260bf0e3135926af76bcc7412212))

## [3.6.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@3.5.1...@codecademy/gamut@3.6.0) (2020-04-16)

### ✨ Features

- **Gamut:** added 'custom' field type to GridForm ([#733](https://github.com/Codecademy/gamut/issues/733)) ([d67826b](https://github.com/Codecademy/gamut/commit/d67826ba2e439eeeb8b5f0ef4e6dbbef0f768afc))

### [3.5.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@3.5.0...@codecademy/gamut@3.5.1) (2020-04-16)

## [3.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@3.4.2...@codecademy/gamut@3.5.0) (2020-04-14)

### ✨ Features

- GridForm checkbox and select required validation ([#729](https://github.com/Codecademy/gamut/issues/729)) ([3dc28fd](https://github.com/Codecademy/gamut/commit/3dc28fde22dc48462557869e56a5c020994ddd4c))

### [3.4.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@3.4.1...@codecademy/gamut@3.4.2) (2020-04-13)

### Other Changes

- **GridForm:** removed unnecessary setValue calls from GridForm ([#712](https://github.com/Codecademy/gamut/issues/712)) ([863d73d](https://github.com/Codecademy/gamut/commit/863d73dc06e49ed3f4e0f544a684e4308afee7f3))

### [3.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@3.4.0...@codecademy/gamut@3.4.1) (2020-04-13)

### Other Changes

- finished moving to more permissive exports ([#724](https://github.com/Codecademy/gamut/issues/724)) ([20a8d99](https://github.com/Codecademy/gamut/commit/20a8d995e9604fd88edaf69fbf8a19cbf4518000))

## [3.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@3.3.0...@codecademy/gamut@3.4.0) (2020-04-13)

### ✨ Features

- **Gamut:** added AccordionTop molecule ([#725](https://github.com/Codecademy/gamut/issues/725)) ([ae47f3a](https://github.com/Codecademy/gamut/commit/ae47f3a101f380b88e8855d83fe71f77f490e1c0))

## [3.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@3.2.0...@codecademy/gamut@3.3.0) (2020-04-10)

### ✨ Features

- **GridForm:** added columnGap and rowGap as props to GridForm ([#713](https://github.com/Codecademy/gamut/issues/713)) ([3870cef](https://github.com/Codecademy/gamut/commit/3870cef5d2661518a49a5285794f270d54bc9dce))

## [3.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@3.1.0...@codecademy/gamut@3.2.0) (2020-04-10)

### Other Changes

- Switched ProgressBar's displayLabel prop name to be large ([#706](https://github.com/Codecademy/gamut/issues/706)) ([89f7346](https://github.com/Codecademy/gamut/commit/89f7346c5d8e8cc9baee3aa4856b564413d149c6))

### ✨ Features

- **GridForm:** drilled error states through GridForm to inputs ([#698](https://github.com/Codecademy/gamut/issues/698)) ([ff6fcc8](https://github.com/Codecademy/gamut/commit/ff6fcc8820b0d277a61ead41924fa5df2c131c9c))

## [3.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@3.0.0...@codecademy/gamut@3.1.0) (2020-04-10)

### ✨ Features

- Add file input and text area to GridForm ([#709](https://github.com/Codecademy/gamut/issues/709)) ([78eef25](https://github.com/Codecademy/gamut/commit/78eef25ebfb4b2ab0859245daf11caf00005da96))

## [3.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.18.0...@codecademy/gamut@3.0.0) (2020-04-09)

### ⚠ BREAKING CHANGES

- reorganized stories into Atomic Design and TypeScript (#695)

### Other Changes

- reorganized stories into Atomic Design and TypeScript ([#695](https://github.com/Codecademy/gamut/issues/695)) ([ffe77c9](https://github.com/Codecademy/gamut/commit/ffe77c92f1af5d0eb8f98cfcd0745d75844397c1))

## [2.18.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.17.4...@codecademy/gamut@2.18.0) (2020-04-08)

### ✨ Features

- allowed for checkbox inputs in GridForm ([#686](https://github.com/Codecademy/gamut/issues/686)) ([1d8028a](https://github.com/Codecademy/gamut/commit/1d8028a0733e3b9765e3aae314a979ec88e2f4ec))

### [2.17.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.17.3...@codecademy/gamut@2.17.4) (2020-04-07)

### Other Changes

- Removed unused Banner and Cover cards ([#705](https://github.com/Codecademy/gamut/issues/705)) ([a6c4c0a](https://github.com/Codecademy/gamut/commit/a6c4c0af1e5dce176dcf970b4cb867d51cf7ea8e))

### [2.17.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.17.2...@codecademy/gamut@2.17.3) (2020-04-07)

### 🐛 Bug Fixes

- rename scss files ([#704](https://github.com/Codecademy/gamut/issues/704)) ([c4ea130](https://github.com/Codecademy/gamut/commit/c4ea130aeee1e9d600da53daad6312d17813cd61))

### [2.17.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.17.1...@codecademy/gamut@2.17.2) (2020-04-07)

### Other Changes

- Removed legacy Modal alias for Overlay ([#687](https://github.com/Codecademy/gamut/issues/687)) ([29d6724](https://github.com/Codecademy/gamut/commit/29d672479623fe5e43b97e1b079027706f87661f))

### [2.17.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.17.0...@codecademy/gamut@2.17.1) (2020-04-07)

### Other Changes

- Added half second transition to ProgressBar ([#694](https://github.com/Codecademy/gamut/issues/694)) ([ccbc69a](https://github.com/Codecademy/gamut/commit/ccbc69a0e8a524766564b4748ac3a3e597224024))

## [2.17.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.16.0...@codecademy/gamut@2.17.0) (2020-04-07)

### ✨ Features

- **Truncate:** Add truncate wrapper ([#700](https://github.com/Codecademy/gamut/issues/700)) ([fd0bf06](https://github.com/Codecademy/gamut/commit/fd0bf06182a79b74a1e3e543320f970017f246a6))

## [2.16.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.15.0...@codecademy/gamut@2.16.0) (2020-04-07)

### ✨ Features

- **AppBar:** Move AppBar into gamut ([#696](https://github.com/Codecademy/gamut/issues/696)) ([ffdc5b1](https://github.com/Codecademy/gamut/commit/ffdc5b19f47d42621f2815b6e4ffca04ef1a921c))

## [2.15.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.14.0...@codecademy/gamut@2.15.0) (2020-04-02)

### ✨ Features

- created ProgressBar primitive for Gamut ([#685](https://github.com/Codecademy/gamut/issues/685)) ([93bd747](https://github.com/Codecademy/gamut/commit/93bd747b4ed0ae37ea2a0c3d2c6dfcd72962446b))

### Other Changes

- Moved common typings to a root-level typings/ folder ([#690](https://github.com/Codecademy/gamut/issues/690)) ([55d5066](https://github.com/Codecademy/gamut/commit/55d5066dacb40e34e3d0330b07d3686e96bd11eb))

## [2.14.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.13.0...@codecademy/gamut@2.14.0) (2020-04-02)

### ✨ Features

- create contentContainer component ([b5b89f3](https://github.com/Codecademy/gamut/commit/b5b89f35a8100f6d8843382d6a21621c69c1b457))

## [2.13.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.12.0...@codecademy/gamut@2.13.0) (2020-04-01)

### ✨ Features

- **LayoutGrid:** Adds XS size to layout grid responsive components ([#684](https://github.com/Codecademy/gamut/issues/684)) ([b4daf36](https://github.com/Codecademy/gamut/commit/b4daf363f3990f0151038b5f083748b30d71845e))
- map column offset 0 to grid-column-start: auto ([#678](https://github.com/Codecademy/gamut/issues/678)) ([415b8c1](https://github.com/Codecademy/gamut/commit/415b8c1bae4067a1062cc19371526dca48e30c04))

## [2.12.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.11.0...@codecademy/gamut@2.12.0) (2020-04-01)

### ✨ Features

- renamed Modal element to Overlay ([#683](https://github.com/Codecademy/gamut/issues/683)) ([3bb0ffb](https://github.com/Codecademy/gamut/commit/3bb0ffb9d0f078b57012bf72100d026c8c9daf15))

## [2.11.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.10.0...@codecademy/gamut@2.11.0) (2020-03-31)

### ✨ Features

- allows 0 width column size for column offset ([#671](https://github.com/Codecademy/gamut/issues/671)) ([681a461](https://github.com/Codecademy/gamut/commit/681a46148a0d90c0ecec5ad91f1b8ef295a1a982))

## [2.10.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.9.0...@codecademy/gamut@2.10.0) (2020-03-30)

### ✨ Features

- use export \* on all exported modules ([#658](https://github.com/Codecademy/gamut/issues/658)) ([67ba71b](https://github.com/Codecademy/gamut/commit/67ba71b54f2d6ff88513a140551d8997a8862c58))

## [2.9.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.7.1...@codecademy/gamut@2.9.0) (2020-03-24)

### ✨ Features

- removes link generation from tabs and adds aria attributes ([#661](https://github.com/Codecademy/gamut/issues/661)) ([d95e018](https://github.com/Codecademy/gamut/commit/d95e018eb941bd2e9e8cf7a72110895ea2cf1f55))

### [2.7.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.7.0...@codecademy/gamut@2.7.1) (2020-03-10)

### Other Changes

- Mentioned gamut-icons in deprecation messages for icons ([#655](https://github.com/Codecademy/gamut/issues/655)) ([8a96a46](https://github.com/Codecademy/gamut/commit/8a96a468c4ba269dee55017af433f0773ebfb217))

## [2.7.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.6.1...@codecademy/gamut@2.7.0) (2020-03-05)

### ✨ Features

- added basic Modal primitive to Gamut ([#641](https://github.com/Codecademy/gamut/issues/641)) ([df9fa1f](https://github.com/Codecademy/gamut/commit/df9fa1f9c3161b2ef8fcf2e8ff60700c202796cd))

### [2.6.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.6.0...@codecademy/gamut@2.6.1) (2020-03-04)

### 🐛 Bug Fixes

- fixes responsive prop configs for layout grid ([#648](https://github.com/Codecademy/gamut/issues/648)) ([6cd2d23](https://github.com/Codecademy/gamut/commit/6cd2d23b8dc07e09f68cf56de5a537f9642c3ad1))

## [2.6.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.5.0...@codecademy/gamut@2.6.0) (2020-03-04)

### ✨ Features

- add column offsets to layoutgrid ([#644](https://github.com/Codecademy/gamut/issues/644)) ([43e7042](https://github.com/Codecademy/gamut/commit/43e7042227271ae337348e4db4fddbeb889c64eb))

## [2.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.4.11...@codecademy/gamut@2.5.0) (2020-03-03)

### ✨ Features

- added GridForm component ([#605](https://github.com/Codecademy/gamut/issues/605)) ([253acad](https://github.com/Codecademy/gamut/commit/253acadc5d0775386f48d9290bda77d112c6aa54))

### [2.4.11](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.4.10...@codecademy/gamut@2.4.11) (2020-02-24)

### Other Changes

- [PREM-38] Update nav bar logos in gamut ([#638](https://github.com/Codecademy/gamut/issues/638)) ([ed566e1](https://github.com/Codecademy/gamut/commit/ed566e1a1d0d19eb1c4ffb931e5b4a81ea987102))

### [2.4.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.4.9...@codecademy/gamut@2.4.10) (2020-02-24)

### Other Changes

- Added white background and optional classname to SkipToContent ([#636](https://github.com/Codecademy/gamut/issues/636)) ([920a583](https://github.com/Codecademy/gamut/commit/920a5834446636879c8a2610bb287f8190337f9f))

### [2.4.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.4.8...@codecademy/gamut@2.4.9) (2020-02-24)

### Other Changes

- Removed outline: 0 from Select for accessibility ([#637](https://github.com/Codecademy/gamut/issues/637)) ([61c4043](https://github.com/Codecademy/gamut/commit/61c40435ecfcc681cc7a268bfa7783b58c28c60e))

### [2.4.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.4.7...@codecademy/gamut@2.4.8) (2020-02-20)

### Other Changes

- SkipToContent control ([#618](https://github.com/Codecademy/gamut/issues/618)) ([b6985ee](https://github.com/Codecademy/gamut/commit/b6985ee2d8f5d74ee935e7a14a085ce5c522f113))

### [2.4.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.4.6...@codecademy/gamut@2.4.7) (2020-02-17)

### Other Changes

- Add readOnly to RadioProps type ([#606](https://github.com/Codecademy/gamut/issues/606)) ([b0cdcdc](https://github.com/Codecademy/gamut/commit/b0cdcdc1cb641d33d8c7f2e6672288092f4fac9a)), closes [/github.com/codecademy-engineering/Codecademy/pull/15871#issuecomment-577280815](https://github.com/Codecademy//github.com/codecademy-engineering/Codecademy/pull/15871/issues/issuecomment-577280815)

### [2.4.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.4.5...@codecademy/gamut@2.4.6) (2020-02-12)

### Other Changes

- Left aligned notification button text ([#622](https://github.com/Codecademy/gamut/issues/622)) ([ea1f9ea](https://github.com/Codecademy/gamut/commit/ea1f9eaa2c5ade2a6fd51339638bcce90fe65295))

### [2.4.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.4.4...@codecademy/gamut@2.4.5) (2020-02-12)

### 🐛 Bug Fixes

- **Markdown:** Add missing blockquote styles to markdown ([#624](https://github.com/Codecademy/gamut/issues/624)) ([5aa8800](https://github.com/Codecademy/gamut/commit/5aa8800a27edd055697062332a13a33b2b62eff0))

### [2.4.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.4.3...@codecademy/gamut@2.4.4) (2020-02-07)

### 🐛 Bug Fixes

- markdown styling: do not override code color ([#621](https://github.com/Codecademy/gamut/issues/621)) ([9a0014a](https://github.com/Codecademy/gamut/commit/9a0014ae3d9c3ee192442589510dab730ffe41c8))

### [2.4.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.4.2...@codecademy/gamut@2.4.3) (2020-02-06)

### Other Changes

- Added informative aria-label to RadialProgress ([#578](https://github.com/Codecademy/gamut/issues/578)) ([0f85859](https://github.com/Codecademy/gamut/commit/0f85859b836777fea0bd2e7ca22c873e8d3aba0a))

### [2.4.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.4.1...@codecademy/gamut@2.4.2) (2020-02-05)

### Other Changes

- Allowed all notification items to be focusable ([#619](https://github.com/Codecademy/gamut/issues/619)) ([533ff48](https://github.com/Codecademy/gamut/commit/533ff48f800dda39a116e0d62ee002e57ec67b58))

### [2.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.4.0...@codecademy/gamut@2.4.1) (2020-01-30)

### Other Changes

- Used button for empty notifications list ([#612](https://github.com/Codecademy/gamut/issues/612)) ([4a83218](https://github.com/Codecademy/gamut/commit/4a832184ec2a6b61f4aae57bb30227d5c90dcfc6))

## [2.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.3.10...@codecademy/gamut@2.4.0) (2020-01-16)

### ✨ Features

- Add Grid Primitive Components ([f58ef3d](https://github.com/Codecademy/gamut/commit/f58ef3d6bcee2b2213ab12912eefbbb8015fd577))

### [2.3.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.3.9...@codecademy/gamut@2.3.10) (2020-01-15)

### Other Changes

- Used FormHTMLAttributes for Select props ([#600](https://github.com/Codecademy/gamut/issues/600)) ([72d9999](https://github.com/Codecademy/gamut/commit/72d9999f8d6f5106903a06e724eebaa0e3903c55))

### [2.3.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.3.8...@codecademy/gamut@2.3.9) (2020-01-15)

### Other Changes

- Node 12 upgrade ([#601](https://github.com/Codecademy/gamut/issues/601)) ([3a2e0ad](https://github.com/Codecademy/gamut/commit/3a2e0ad90cc119d6eded005c1fcd341bca6273f5))

### [2.3.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.3.7...@codecademy/gamut@2.3.8) (2020-01-10)

### Other Changes

- Moved SplitInterstitial back into gamut-templates ([#591](https://github.com/Codecademy/gamut/issues/591)) ([907740a](https://github.com/Codecademy/gamut/commit/907740ab62a4cc55852f0fa2be9207230dcb1968))

### [2.3.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.3.6...@codecademy/gamut@2.3.7) (2020-01-08)

### Other Changes

- TS updates for Row and Col ([#595](https://github.com/Codecademy/gamut/issues/595)) ([03335a0](https://github.com/Codecademy/gamut/commit/03335a0575ac85c45fa4fcf1455084151551659f))

### [2.3.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.3.5...@codecademy/gamut@2.3.6) (2020-01-07)

### Other Changes

- Added HTMLInputElement types to Radio props ([#580](https://github.com/Codecademy/gamut/issues/580)) ([0a63064](https://github.com/Codecademy/gamut/commit/0a6306448ecdd65c9579a8cf8da5512e1ce9f0a3))

### [2.3.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.3.4...@codecademy/gamut@2.3.5) (2020-01-06)

### [2.3.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.3.3...@codecademy/gamut@2.3.4) (2020-01-06)

### 🐛 Bug Fixes

- use safer method to pull out markdown language prop ([#588](https://github.com/Codecademy/gamut/issues/588)) ([9f13a94](https://github.com/Codecademy/gamut/commit/9f13a94fe19d72eb645e1559be05c4403bd98429))

### [2.3.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.3.2...@codecademy/gamut@2.3.3) (2020-01-03)

### 🐛 Bug Fixes

- don't pass undefined classname to elements ([#575](https://github.com/Codecademy/gamut/issues/575)) ([d60fef4](https://github.com/Codecademy/gamut/commit/d60fef41041da334781064222d57f7c7a07641db))

### [2.3.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.3.1...@codecademy/gamut@2.3.2) (2020-01-02)

### 🐛 Bug Fixes

- fix broken compiled typings in gamut ([#586](https://github.com/Codecademy/gamut/issues/586)) ([57612f8](https://github.com/Codecademy/gamut/commit/57612f86080a093782ac1f18c0716736bf4d029d))

### [2.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.3.0...@codecademy/gamut@2.3.1) (2020-01-02)

### Other Changes

- Moved SplitInterstitial back into Gamut ([#585](https://github.com/Codecademy/gamut/issues/585)) ([1bbd2b7](https://github.com/Codecademy/gamut/commit/1bbd2b79ed24e00c5b8a98f23ceea699df1a360a))

## [2.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.2.10...@codecademy/gamut@2.3.0) (2020-01-02)

### ✨ Features

- compile gamut using babel ([#583](https://github.com/Codecademy/gamut/issues/583)) ([2de0b9c](https://github.com/Codecademy/gamut/commit/2de0b9cbe9b053db351a95e5ad86cb304c1693d6))

### [2.2.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.2.9...@codecademy/gamut@2.2.10) (2019-12-20)

### Other Changes

- Used gray-500 for toggle unchecked state ([#579](https://github.com/Codecademy/gamut/issues/579)) ([884ff35](https://github.com/Codecademy/gamut/commit/884ff35b47b86b2d4621452acda80d2140cfd1bb))

### [2.2.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.2.8...@codecademy/gamut@2.2.9) (2019-12-17)

### Other Changes

- Added gamut-templates package ([#571](https://github.com/Codecademy/gamut/issues/571)) ([de1af2a](https://github.com/Codecademy/gamut/commit/de1af2a65abfb0b18c5af2a0296a9e3e1140c133))

### [2.2.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.2.7...@codecademy/gamut@2.2.8) (2019-12-12)

### Other Changes

- Added brand-orange to colors, button variables, storybook, and gamut-styles ([#569](https://github.com/Codecademy/gamut/issues/569)) ([d206040](https://github.com/Codecademy/gamut/commit/d2060402fa64e04dcc3a9a0d16b39de772b1df03))

### [2.2.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.2.6...@codecademy/gamut@2.2.7) (2019-12-12)

### Other Changes

- Move to .module.scss file suffix. ([#568](https://github.com/Codecademy/gamut/issues/568)) ([53b2377](https://github.com/Codecademy/gamut/commit/53b2377b7d469015d609720bd11bff5396874fc9))

### [2.2.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.2.5...@codecademy/gamut@2.2.6) (2019-12-09)

### Other Changes

- Corrected and standardized missing React.FC annotations ([#566](https://github.com/Codecademy/gamut/issues/566)) ([5f53448](https://github.com/Codecademy/gamut/commit/5f53448ad9488c7fb627c60a5c4d10ec33667409))

### [2.2.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.2.4...@codecademy/gamut@2.2.5) (2019-12-06)

### Other Changes

- Allowed skipping tag processing in Markdown ([#563](https://github.com/Codecademy/gamut/issues/563)) ([7241d27](https://github.com/Codecademy/gamut/commit/7241d27d09b6a251ea9da181c87e0be8836e313e))

### [2.2.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.2.3...@codecademy/gamut@2.2.4) (2019-12-06)

### Other Changes

- Added 750ms delay to tooltips appearing ([#559](https://github.com/Codecademy/gamut/issues/559)) ([92a25f6](https://github.com/Codecademy/gamut/commit/92a25f620d1544206dc214e5549192f7e93b0b39))

### [2.2.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.2.2...@codecademy/gamut@2.2.3) (2019-12-03)

### Other Changes

- UI updates and dark mode for the Tooltip component ([#556](https://github.com/Codecademy/gamut/issues/556)) ([4bf190d](https://github.com/Codecademy/gamut/commit/4bf190d5a32a3e5cc0379e54d8ca4d082fe986ef))

### [2.2.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.2.1...@codecademy/gamut@2.2.2) (2019-12-02)

### 🐛 Bug Fixes

- FormGroupDescription and Toggle accessibility ([#558](https://github.com/Codecademy/gamut/issues/558)) ([0d12c99](https://github.com/Codecademy/gamut/commit/0d12c999c603620f2b29452e7975b50967197426))

### [2.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.2.0...@codecademy/gamut@2.2.1) (2019-11-18)

### Other Changes

- Added missing aria-label to Banner's dismiss icon ([#551](https://github.com/Codecademy/gamut/issues/551)) ([c3b12a3](https://github.com/Codecademy/gamut/commit/c3b12a356f0eaf5747083d82d86f77ef7eea8048))
- Removed prop-types from gamut once and for all ([#547](https://github.com/Codecademy/gamut/issues/547)) ([fa07f47](https://github.com/Codecademy/gamut/commit/fa07f47c4f8ed84736fb92f60dedc090a3961492))

## [2.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.1.3...@codecademy/gamut@2.2.0) (2019-11-15)

### ✨ Features

- Banner Simplification ([1b6f6e5](https://github.com/Codecademy/gamut/commit/1b6f6e542a80a0e1a1a88076b648e248b3724eaf))

### [2.1.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.1.2...@codecademy/gamut@2.1.3) (2019-11-15)

### Other Changes

- Bumped typescript-eslint to 2.7; added missing airbnb rules ([#550](https://github.com/Codecademy/gamut/issues/550)) ([6523dc2](https://github.com/Codecademy/gamut/commit/6523dc27330c094f667e26469d37b4d651065e72))

### [2.1.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.1.1...@codecademy/gamut@2.1.2) (2019-11-15)

### Other Changes

- Corrected onChange prop for RadioGroup ([#545](https://github.com/Codecademy/gamut/issues/545)) ([b823e1d](https://github.com/Codecademy/gamut/commit/b823e1d6f053e494c4d2f2125ff9883bad09cd56))

### [2.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.1.0...@codecademy/gamut@2.1.1) (2019-11-13)

### Other Changes

- remove type=button attribute ([21a5d3b](https://github.com/Codecademy/gamut/commit/21a5d3ba30499cf8a1b51816de3c4f097ab52a4a))

## [2.1.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.0.6...@codecademy/gamut@2.1.0) (2019-11-13)

### ✨ Features

- **Button:** allow component override ([cfd66ff](https://github.com/Codecademy/gamut/commit/cfd66ff2f1b8cf1f85c77688923f2608f422e63e))

### [2.0.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.0.5...@codecademy/gamut@2.0.6) (2019-11-13)

### 💅 Styles

- update checkbox/radio/toggle styles ([f5f2cba](https://github.com/Codecademy/gamut/commit/f5f2cbac948e0e7b1ec26630b10201b2bf465999))

### [2.0.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.0.4...@codecademy/gamut@2.0.5) (2019-11-11)

### Other Changes

- Overhauled our lint config to use typescript-eslint ([#528](https://github.com/Codecademy/gamut/issues/528)) ([265e615](https://github.com/Codecademy/gamut/commit/265e6154695671aa9905929bfb71da3a31932c91))

### [2.0.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.0.3...@codecademy/gamut@2.0.4) (2019-11-04)

### 🐛 Bug Fixes

- Update storybook & Gamut component exports ([#496](https://github.com/Codecademy/gamut/issues/496)) ([5bed74c](https://github.com/Codecademy/gamut/commit/5bed74caf5f6ab3f72f8b5c758e990cd1bfbde09))

### [2.0.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.0.2...@codecademy/gamut@2.0.3) (2019-10-31)

### 🐛 Bug Fixes

- fix overflowing words and code in markdown ([#529](https://github.com/Codecademy/gamut/issues/529)) ([0b09a89](https://github.com/Codecademy/gamut/commit/0b09a894d40590ffb10114860a0eb532b62cb964))

### [2.0.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.0.1...@codecademy/gamut@2.0.2) (2019-10-14)

### Other Changes

- pass event data into track notification function ([#510](https://github.com/Codecademy/gamut/issues/510)) ([3ef1bca](https://github.com/Codecademy/gamut/commit/3ef1bcaa5d4ad2c84860df5a01a52a350876647a))

### [2.0.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@2.0.0...@codecademy/gamut@2.0.1) (2019-10-08)

### Other Changes

- Renamed organization path to Codecademy ([#509](https://github.com/Codecademy/gamut/issues/509)) ([a111f16](https://github.com/Codecademy/gamut/commit/a111f166629a7a15b957e9eded87fedfeb9736f1))

## [2.0.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.28.4...@codecademy/gamut@2.0.0) (2019-10-02)

### ⚠ BREAKING CHANGES

- Changes the path of all files in gamut from the root to a `dist` folder.

This means all imports that formerly pointed to the root:

```
import Button from '@codecademy/gamut/Button'
```

now need to include the dist folder:

```
import Button from '@codecademy/gamut/dist/Button'
```

or, preferably, import the named export instead:

```
import { Button } from '@codecademy/gamut'
```

### 🧹 Code Refactoring

- move gamut out of root folder ([#494](https://github.com/Codecademy/gamut/issues/494)) ([c475cdf](https://github.com/Codecademy/gamut/commit/c475cdfdb708edd783a9e1f18769a895016bf5e7))

### [1.28.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.28.3...@codecademy/gamut@1.28.4) (2019-10-02)

### 🐛 Bug Fixes

- Default Form component to POST & Form Typescript cleanup ([#492](https://github.com/Codecademy/gamut/issues/492)) ([6f44ca2](https://github.com/Codecademy/gamut/commit/6f44ca23e3e5533b62e5cf33a3ee32e95a75588c))

### [1.28.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.28.2...@codecademy/gamut@1.28.3) (2019-09-30)

### 🐛 Bug Fixes

- a Col should be able to accept just one element ([1333927](https://github.com/Codecademy/gamut/commit/1333927dea6924deaa58fa59546fbc6084e949d6))

### [1.28.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.28.1...@codecademy/gamut@1.28.2) (2019-09-26)

### 🐛 Bug Fixes

- **Markdown:** Update code tag specificity to prevent incorrect white-space ([#490](https://github.com/Codecademy/gamut/issues/490)) ([af46e2e](https://github.com/Codecademy/gamut/commit/af46e2e22d57d152f0ee2f54bdf5a7a6725a7552))

### [1.28.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.28.0...@codecademy/gamut@1.28.1) (2019-09-23)

### 🐛 Bug Fixes

- bump html-to-react ([e5c5dc7](https://github.com/Codecademy/gamut/commit/e5c5dc72e34bbf16545488979ca1fc9be1260b88))

## [1.28.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.27.3...@codecademy/gamut@1.28.0) (2019-09-23)

### ✨ Features

- **Markdown:** Modify styles in markdown to be classname-based to prevent leaking into custom overrides ([#486](https://github.com/Codecademy/gamut/issues/486)) ([f54e53f](https://github.com/Codecademy/gamut/commit/f54e53f18501b8ab1a83e6cff10f92622ff18585))

### [1.27.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.27.2...@codecademy/gamut@1.27.3) (2019-09-23)

### Other Changes

- Bm pass images into split interstitial ([#485](https://github.com/Codecademy/gamut/issues/485)) ([6fde5f9](https://github.com/Codecademy/gamut/commit/6fde5f97e5f3b161e3983c55139912f61e4224bb))

### [1.27.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.27.1...@codecademy/gamut@1.27.2) (2019-09-12)

### Other Changes

- add optional icon prop for butterbar ([#467](https://github.com/Codecademy/gamut/issues/467)) ([d0993e5](https://github.com/Codecademy/gamut/commit/d0993e57a97cb8cd0ec87b297f17cfc360ce1f4e))

### [1.27.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.27.0...@codecademy/gamut@1.27.1) (2019-09-11)

### 🐛 Bug Fixes

- **Markdown:** remove noreferrer from external links ([#466](https://github.com/Codecademy/gamut/issues/466)) ([6cfb9a2](https://github.com/Codecademy/gamut/commit/6cfb9a2d280a4ad0282ad52477f476cd7e2e5de1))

## [1.27.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.26.5...@codecademy/gamut@1.27.0) (2019-09-05)

### ✨ Features

- Adds dynamic tag name for NotificationItem ([57154b2](https://github.com/Codecademy/gamut/commit/57154b2646bbaa742932e880311578af71f9c492))

### [1.26.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.26.2...@codecademy/gamut@1.26.5) (2019-09-03)

### Other Changes

- change urls to go to codecademy-engineering ([1a9ead6](https://github.com/Codecademy/gamut/commit/1a9ead6aaff2e0ad6af39f64ecb87b5dd510991b))
- Made Gamut buttons accessible per designs ([#446](https://github.com/Codecademy/gamut/issues/446)) ([bda2f32](https://github.com/Codecademy/gamut/commit/bda2f326ad1ecd3b5854095e50da9d998afeedbb))

### [1.26.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.26.1...@codecademy/gamut@1.26.2) (2019-08-20)

### 🐛 Bug Fixes

- allow all textarea React props on TextArea form component ([4e24308](https://github.com/Codecademy/gamut/commit/4e24308ebed8ea30f0bbe53fbf5fb198faa23e09))

### [1.26.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.26.0...@codecademy/gamut@1.26.1) (2019-07-31)

### Other Changes

- Added a few more TypeScript props ([#410](https://github.com/Codecademy/gamut/issues/410)) ([f702f89](https://github.com/Codecademy/gamut/commit/f702f89c2623f418a71752f69bff54122929fa35))

## [1.26.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.25.17...@codecademy/gamut@1.26.0) (2019-07-30)

### ✨ Features

- **ToolTip:** add optional 'tipClassName' override prop ([329772d](https://github.com/Codecademy/gamut/commit/329772d9c52b05dd216cd53a18ad38eca5b47fe9))

### [1.25.17](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.25.16...@codecademy/gamut@1.25.17) (2019-07-29)

### [1.25.16](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.25.15...@codecademy/gamut@1.25.16) (2019-07-26)

### Other Changes

- fix eslint issue that was breaking formatting verification ([#407](https://github.com/Codecademy/gamut/issues/407)) ([f7b15d8](https://github.com/Codecademy/gamut/commit/f7b15d8b5e0c39db44a5b8e3ed7c2b3d0f4b9203))

### [1.25.15](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.25.14...@codecademy/gamut@1.25.15) (2019-07-25)

### Other Changes

- Added missing HTMLInputElement union to checkbox props ([#405](https://github.com/Codecademy/gamut/issues/405)) ([be60f23](https://github.com/Codecademy/gamut/commit/be60f237093b60d8fbacb5078b14a5617a4d1be9))

### [1.25.14](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.25.13...@codecademy/gamut@1.25.14) (2019-07-22)

### Other Changes

- Added a few missing props to Form typings ([#401](https://github.com/Codecademy/gamut/issues/401)) ([08d0c73](https://github.com/Codecademy/gamut/commit/08d0c734752bdb09a74f880b3e52c9d8d3517f06))

### [1.25.13](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.25.12...@codecademy/gamut@1.25.13) (2019-07-16)

### Other Changes

- **deps-dev:** bump prettier from 1.16.4 to 1.18.2 ([#366](https://github.com/Codecademy/gamut/issues/366)) ([462bf7c](https://github.com/Codecademy/gamut/commit/462bf7c453b2ce94d5e64111c690f0a2fcc59e86))

### [1.25.12](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.25.11...@codecademy/gamut@1.25.12) (2019-07-10)

### Other Changes

- [fix]: adds shadow color ([#383](https://github.com/Codecademy/gamut/issues/383)) ([daa43c1](https://github.com/Codecademy/gamut/commit/daa43c16b4f52960e5a802658ef2d6de08320298))

### [1.25.11](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.25.10...@codecademy/gamut@1.25.11) (2019-07-02)

### Other Changes

- [feat]: Adds pro lockup logo ([#381](https://github.com/Codecademy/gamut/issues/381)) ([39fbfe0](https://github.com/Codecademy/gamut/commit/39fbfe082954c6709b398e0cac41c73556b0bdad))

### [1.25.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.25.9...@codecademy/gamut@1.25.10) (2019-06-27)

### Other Changes

- Raised HighlightedText shadow from top: 57.5% to top: 50% ([#380](https://github.com/Codecademy/gamut/issues/380)) ([c5c9711](https://github.com/Codecademy/gamut/commit/c5c9711d2ceaee5da58cf7d0ddae68ce0269d548))

### [1.25.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.25.8...@codecademy/gamut@1.25.9) (2019-06-26)

### Other Changes

- SplitInterstitial touchups for the CC trial modal ([#379](https://github.com/Codecademy/gamut/issues/379)) ([71d64f3](https://github.com/Codecademy/gamut/commit/71d64f3a68224109de9879d07435c70a7afcfdb7))

### [1.25.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.25.7...@codecademy/gamut@1.25.8) (2019-06-24)

### Other Changes

- Added HighlightedText component ([#378](https://github.com/Codecademy/gamut/issues/378)) ([5137789](https://github.com/Codecademy/gamut/commit/51377898b846a7e048ba55e281a7552159190374))
- Added SplitInterstitial component ([#377](https://github.com/Codecademy/gamut/issues/377)) ([4bef54d](https://github.com/Codecademy/gamut/commit/4bef54d729fe9c0eb23efd7e73b9846b4a26eabe))

### [1.25.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.25.6...@codecademy/gamut@1.25.7) (2019-06-14)

### 🐛 Bug Fixes

- update tabs colors ([#374](https://github.com/Codecademy/gamut/issues/374)) ([a4e1b34](https://github.com/Codecademy/gamut/commit/a4e1b34e788cd160671aa36ad3426470f93d47d4))

### [1.25.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.25.5...@codecademy/gamut@1.25.6) (2019-06-13)

### Other Changes

- Added aria-live=assertive to form group descriptions ([#356](https://github.com/Codecademy/gamut/issues/356)) ([826cff9](https://github.com/Codecademy/gamut/commit/826cff91e9459ab1726e247b1603eb6b2f2c98e1))

### [1.25.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.25.4...@codecademy/gamut@1.25.5) (2019-06-05)

### Other Changes

- Added SVGProps to Logo's props type ([#361](https://github.com/Codecademy/gamut/issues/361)) ([cc49555](https://github.com/Codecademy/gamut/commit/cc49555d226dbf0def7674007055c25ef66ce0c9))

### [1.25.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.25.3...@codecademy/gamut@1.25.4) (2019-06-05)

### Other Changes

- Added missing props discovered during PaymentCheckout TypeScript conversion ([#359](https://github.com/Codecademy/gamut/issues/359)) ([c6beaca](https://github.com/Codecademy/gamut/commit/c6beacaa8a5b5431d251820d6b7b3c3fdfcedcbd))

### [1.25.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.25.2...@codecademy/gamut@1.25.3) (2019-05-23)

### Other Changes

- Added Butterbar component ([#354](https://github.com/Codecademy/gamut/issues/354)) ([902f62b](https://github.com/Codecademy/gamut/commit/902f62b6f7c61cb667c0704c7975ed5e9efafeab))

### [1.25.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.25.1...@codecademy/gamut@1.25.2) (2019-05-15)

### Other Changes

- Switched icons to const lambdas for TypeScript ([#353](https://github.com/Codecademy/gamut/issues/353)) ([d1ee39e](https://github.com/Codecademy/gamut/commit/d1ee39e66abacd2e9a7835e6e73eb775d07369fb))

### [1.25.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.25.0...@codecademy/gamut@1.25.1) (2019-05-15)

### Other Changes

- Further simplified icons to no longer support size param ([#341](https://github.com/Codecademy/gamut/issues/341)) ([0f2f386](https://github.com/Codecademy/gamut/commit/0f2f3865d77b668641f181c8647bd7df2f80dc95))

## [1.25.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.24.3...@codecademy/gamut@1.25.0) (2019-05-15)

### ✨ Features

- **Card:** Add card components ([a907a41](https://github.com/Codecademy/gamut/commit/a907a419ae83fa12b643bad98c80006d6f33f414))

### [1.24.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.24.2...@codecademy/gamut@1.24.3) (2019-05-14)

### Other Changes

- A few more added prop types on button and form elements ([#351](https://github.com/Codecademy/gamut/issues/351)) ([d7c54cc](https://github.com/Codecademy/gamut/commit/d7c54cca6b7966a8a8788cc8bb121420da0de43e))

### [1.24.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.24.1...@codecademy/gamut@1.24.2) (2019-05-13)

### Other Changes

- Again removed props from index.tsx ([#350](https://github.com/Codecademy/gamut/issues/350)) ([58effe8](https://github.com/Codecademy/gamut/commit/58effe820faafe1dc3420efdeff4e27e8102738b))
- Exported and expanded some interfaces for TypeScript ([#345](https://github.com/Codecademy/gamut/issues/345)) ([c733b37](https://github.com/Codecademy/gamut/commit/c733b3771fa70c8cfcf57e805b7c81b3fe7e05bd))

### [1.24.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.24.0...@codecademy/gamut@1.24.1) (2019-05-06)

### Other Changes

- Directly exported icons; marked iconMap as deprecated ([#339](https://github.com/Codecademy/gamut/issues/339)) ([c72ff08](https://github.com/Codecademy/gamut/commit/c72ff087c8abf1eb2082253f179fc2d45d18b85b))

## [1.24.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.23.4...@codecademy/gamut@1.24.0) (2019-05-06)

### ✨ Features

- use correct parser for eslint files by default ([#336](https://github.com/Codecademy/gamut/issues/336)) ([38ef491](https://github.com/Codecademy/gamut/commit/38ef4919fc6934c8c02ffbb4a4341eec66d2ef49))

### [1.23.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.23.3...@codecademy/gamut@1.23.4) (2019-04-30)

### 🐛 Bug Fixes

- pass onClick through to base button element ([b16ed8f](https://github.com/Codecademy/gamut/commit/b16ed8f0395412c1ae63f93ccc2b7a3009ee6707))

### [1.23.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.23.2...@codecademy/gamut@1.23.3) (2019-04-30)

### Other Changes

- LTA-0000: Adds onClick to button type ([#323](https://github.com/Codecademy/gamut/issues/323)) ([fabde43](https://github.com/Codecademy/gamut/commit/fabde43b23d7b73051ea096df4a645f5cd5a610d))

### [1.23.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.23.1...@codecademy/gamut@1.23.2) (2019-04-26)

### 🐛 Bug Fixes

- **Markdown:** catch invalid url errors ([#315](https://github.com/Codecademy/gamut/issues/315)) ([792056c](https://github.com/Codecademy/gamut/commit/792056ccd1bd019ac24bfc64a93d38272ab7dbba))

### [1.23.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.23.0...@codecademy/gamut@1.23.1) (2019-04-24)

### Other Changes

- Allowed a className in SideMenu ([#321](https://github.com/Codecademy/gamut/issues/321)) ([d279051](https://github.com/Codecademy/gamut/commit/d279051d70c4ba2c30921681441fdcfe4476ca6c))

## [1.23.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.22.4...@codecademy/gamut@1.23.0) (2019-04-12)

### ✨ Features

- **Markdown:** add default table override component ([#307](https://github.com/Codecademy/gamut/issues/307)) ([22ef5cb](https://github.com/Codecademy/gamut/commit/22ef5cbce7d5a2452a800374788379580f8e6c6a))

### [1.22.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.22.3...@codecademy/gamut@1.22.4) (2019-04-12)

### Other Changes

- Marked style prop as optional in IkonaIcon ([#305](https://github.com/Codecademy/gamut/issues/305)) ([d72093d](https://github.com/Codecademy/gamut/commit/d72093d716fb09b3923e7fcd5a6291a8cd24a213))

### [1.22.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.22.2...@codecademy/gamut@1.22.3) (2019-04-11)

### Other Changes

- Corrected class name typo for badge span ([#303](https://github.com/Codecademy/gamut/issues/303)) ([43ba2ce](https://github.com/Codecademy/gamut/commit/43ba2ce1c32a147445ff2fb877509e4bae060639))

### [1.22.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.22.1...@codecademy/gamut@1.22.2) (2019-04-11)

### Other Changes

- Added simple Badge component ([#301](https://github.com/Codecademy/gamut/issues/301)) ([caa3068](https://github.com/Codecademy/gamut/commit/caa3068f9ae09c2d7f1653098811e3fc6025f1d8))

### [1.22.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.22.0...@codecademy/gamut@1.22.1) (2019-04-10)

## [1.22.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.21.7...@codecademy/gamut@1.22.0) (2019-04-04)

### ✨ Features

- export all components ([#284](https://github.com/Codecademy/gamut/issues/284)) ([92bcf8e](https://github.com/Codecademy/gamut/commit/92bcf8ea71333e5c97aff24d557043e67be97b36))

### [1.21.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.21.6...@codecademy/gamut@1.21.7) (2019-04-03)

### 🐛 Bug Fixes

- updates loading icon ([6719276](https://github.com/Codecademy/gamut/commit/6719276dc6c52fff3083fa64e32bef7e64e9bf7a))

### [1.21.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.21.5...@codecademy/gamut@1.21.6) (2019-04-02)

### Other Changes

- Switched export default functions to arrow lambdas ([#278](https://github.com/Codecademy/gamut/issues/278)) ([ab734f8](https://github.com/Codecademy/gamut/commit/ab734f8045e584fe2db2350eb9c080f120a42fea))

### [1.21.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.21.4...@codecademy/gamut@1.21.5) (2019-04-01)

### Other Changes

- Added SideMenu and MenuItem components ([#270](https://github.com/Codecademy/gamut/issues/270)) ([3bb7c85](https://github.com/Codecademy/gamut/commit/3bb7c85669ad1fb92c959b133e75f03f648cce89))

### [1.21.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.21.3...@codecademy/gamut@1.21.4) (2019-03-27)

### [1.21.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.21.2...@codecademy/gamut@1.21.3) (2019-03-22)

### 🐛 Bug Fixes

- Fix notification styles ([f7674f8](https://github.com/Codecademy/gamut/commit/f7674f898868ddfe9377df42159bec952776298b))

### [1.21.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.21.1...@codecademy/gamut@1.21.2) (2019-03-21)

### Other Changes

- Removed PropTypes where trivially possible ([#214](https://github.com/Codecademy/gamut/issues/214)) ([6fb8388](https://github.com/Codecademy/gamut/commit/6fb8388a29cd8ecce31cd128ed9103a7b807b80e))

### [1.21.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.21.0...@codecademy/gamut@1.21.1) (2019-03-19)

## [1.21.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.20.2...@codecademy/gamut@1.21.0) (2019-03-18)

### ✨ Features

- **component:** New notification menu component ([4918516](https://github.com/Codecademy/gamut/commit/49185166e4feb52b5ce8e35acd4609a236c5ffbe))

### [1.20.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.20.1...@codecademy/gamut@1.20.2) (2019-03-18)

### Other Changes

- Fix for multiple `&mdash;` in one string ([#230](https://github.com/Codecademy/gamut/issues/230)) ([0870f0a](https://github.com/Codecademy/gamut/commit/0870f0a1260847373605cb980d3d3e2f5ebf1568))

### [1.20.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.20.0...@codecademy/gamut@1.20.1) (2019-03-14)

### 🐛 Bug Fixes

- **Markdown:** Add smart dash support, fix &mdash; showing up in text. ([#226](https://github.com/Codecademy/gamut/issues/226)) ([8deeb79](https://github.com/Codecademy/gamut/commit/8deeb79d1714e199f2ad7c425c877df90852b16c))

## [1.20.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.19.0...@codecademy/gamut@1.20.0) (2019-03-13)

### ✨ Features

- Add shared config modules for eslint & prettier ([#224](https://github.com/Codecademy/gamut/issues/224)) ([7fbeac6](https://github.com/Codecademy/gamut/commit/7fbeac653543741010003d5fce81cf6bdb1b9291))

## [1.19.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.18.0...@codecademy/gamut@1.19.0) (2019-03-13)

### ✨ Features

- Adds mar 2019 colors, deprecates colors ([#211](https://github.com/Codecademy/gamut/issues/211)) ([c5c1e7f](https://github.com/Codecademy/gamut/commit/c5c1e7fce406fddd5687d4e20644f7e778cb767f))

## [1.18.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.17.1...@codecademy/gamut@1.18.0) (2019-03-13)

### ✨ Features

- **Markdown:** add allowedAttributes config to custom markdown overrides ([#221](https://github.com/Codecademy/gamut/issues/221)) ([f3c9cf2](https://github.com/Codecademy/gamut/commit/f3c9cf244746a630fca6f07a831c77329130d4e6))

### [1.17.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.17.0...@codecademy/gamut@1.17.1) (2019-03-12)

### Other Changes

- pin react to a later version ([#223](https://github.com/Codecademy/gamut/issues/223)) ([138e751](https://github.com/Codecademy/gamut/commit/138e751839c38f06afddf230575d6d1f3876b4a5))

## [1.17.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.16.11...@codecademy/gamut@1.17.0) (2019-03-12)

### ✨ Features

- **icons:** add menu icon, adjust close icon ([#222](https://github.com/Codecademy/gamut/issues/222)) ([56b868d](https://github.com/Codecademy/gamut/commit/56b868d644fda9a7e071384cc948020f6013d293))

### [1.16.11](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.16.10...@codecademy/gamut@1.16.11) (2019-03-11)

### Other Changes

- CT-0000: Adds readOnly to Toggle input ([#219](https://github.com/Codecademy/gamut/issues/219)) ([2840891](https://github.com/Codecademy/gamut/commit/284089162f62b73e7ad4c24e1882eb09ab73aa5d))

### [1.16.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.16.9...@codecademy/gamut@1.16.10) (2019-03-07)

### 🐛 Bug Fixes

- revert changes to ButtonBase ([#218](https://github.com/Codecademy/gamut/issues/218)) ([454cfc6](https://github.com/Codecademy/gamut/commit/454cfc6d17f4a65c06fb7235f0bed8ca4404036b))

### [1.16.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.16.8...@codecademy/gamut@1.16.9) (2019-03-06)

### 🐛 Bug Fixes

- Fully reset BaseButton styles ([#166](https://github.com/Codecademy/gamut/issues/166)) ([6a9ec72](https://github.com/Codecademy/gamut/commit/6a9ec727c549cbaca8e21f898a1470d58ab34b33))

### [1.16.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.16.7...@codecademy/gamut@1.16.8) (2019-03-06)

### 🐛 Bug Fixes

- add sideeffects for css and scss ([#157](https://github.com/Codecademy/gamut/issues/157)) ([c4e06d3](https://github.com/Codecademy/gamut/commit/c4e06d3d377d0eb638dfee9e3bf111852caa407a))

### [1.16.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.16.6...@codecademy/gamut@1.16.7) (2019-03-04)

### Other Changes

- Added disabled prop to Tab ([#200](https://github.com/Codecademy/gamut/issues/200)) ([41f30dc](https://github.com/Codecademy/gamut/commit/41f30dc9721128b8beb6cc8a8d0ad9951a26409a))

### [1.16.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.16.5...@codecademy/gamut@1.16.6) (2019-03-04)

### 🐛 Bug Fixes

- remove all unused local variables ([#208](https://github.com/Codecademy/gamut/issues/208)) ([ccc044a](https://github.com/Codecademy/gamut/commit/ccc044aeb941a0589e55ea73e9be66656f91c52f))

### [1.16.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.16.4...@codecademy/gamut@1.16.5) (2019-03-04)

### 🐛 Bug Fixes

- fixes phone icon size ([4d2e0de](https://github.com/Codecademy/gamut/commit/4d2e0de49c1696685aab4632ba16d24bfe8a065e))

### [1.16.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.16.3...@codecademy/gamut@1.16.4) (2019-03-04)

### Other Changes

- adds tooltip ([#209](https://github.com/Codecademy/gamut/issues/209)) ([cede0cb](https://github.com/Codecademy/gamut/commit/cede0cb6ffd9396909c0c5b25647c7fca4680d69))

### [1.16.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.16.2...@codecademy/gamut@1.16.3) (2019-03-01)

### [1.16.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.16.1...@codecademy/gamut@1.16.2) (2019-03-01)

### 🐛 Bug Fixes

- **RadialProgress:** convert value to percent ([#207](https://github.com/Codecademy/gamut/issues/207)) ([4d738c6](https://github.com/Codecademy/gamut/commit/4d738c663bb757f226c0c7e018ce05e1b6ae309e))

### [1.16.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.16.0...@codecademy/gamut@1.16.1) (2019-02-28)

### Other Changes

- Publish ([cd83242](https://github.com/Codecademy/gamut/commit/cd8324211f62b07b1e48d554b46a5ae4805b4915))

## [1.16.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.15.15...@codecademy/gamut@1.16.0) (2019-02-28)

### ✨ Features

- Enabled noImplicitAny globally ([#188](https://github.com/Codecademy/gamut/issues/188)) ([2520733](https://github.com/Codecademy/gamut/commit/2520733b0fccf4b01c5a1e1715260f4354c34477))

### Other Changes

- Adds tooltip component ([#198](https://github.com/Codecademy/gamut/issues/198)) ([80790b2](https://github.com/Codecademy/gamut/commit/80790b2c4922fcd610ae53a717d68bc9e7a9aeeb))
- Publish ([d036c50](https://github.com/Codecademy/gamut/commit/d036c505411f6d89847ccf942a3a3fa54331aaad))

### [1.15.15](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.15.14...@codecademy/gamut@1.15.15) (2019-02-27)

### Other Changes

- Publish ([ec47476](https://github.com/Codecademy/gamut/commit/ec47476b5942096bddb80f8c07fb92e06cbc6c1a))
- Used an <em> instead of <i> in IkonaIcon ([#190](https://github.com/Codecademy/gamut/issues/190)) ([6e6bcd4](https://github.com/Codecademy/gamut/commit/6e6bcd4b0169b40997c1c42010c01c3a37f1c583))

### [1.15.14](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.15.13...@codecademy/gamut@1.15.14) (2019-02-26)

### 🐛 Bug Fixes

- Markdown component - fix Invalid URL errors ([#195](https://github.com/Codecademy/gamut/issues/195)) ([c130166](https://github.com/Codecademy/gamut/commit/c1301668fca7c3868fd4f27e74f9c1d55f154f8d))

### Other Changes

- Publish ([fd66621](https://github.com/Codecademy/gamut/commit/fd66621196564f06f1d75dc8d8194a560ca409a8))

### [1.15.13](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.15.12...@codecademy/gamut@1.15.13) (2019-02-25)

### 🐛 Bug Fixes

- more defensive url ([a328533](https://github.com/Codecademy/gamut/commit/a3285334405123efb9276ec44378dd3c8d114b3b))

### Other Changes

- Publish ([026482d](https://github.com/Codecademy/gamut/commit/026482d58f720eda7fc793b0938f2084edad31ca))

### [1.15.12](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.15.11...@codecademy/gamut@1.15.12) (2019-02-25)

### 🐛 Bug Fixes

- Markdown component - Fix url access for server rendering ([#194](https://github.com/Codecademy/gamut/issues/194)) ([c741c30](https://github.com/Codecademy/gamut/commit/c741c306c7e5768efe237674fa4ad30083e5bb5d))

### Other Changes

- Publish ([9f0c9d9](https://github.com/Codecademy/gamut/commit/9f0c9d95677df994493638774b43fe4e721df488))

### [1.15.11](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.15.10...@codecademy/gamut@1.15.11) (2019-02-25)

### Other Changes

- adds phone icon ([#193](https://github.com/Codecademy/gamut/issues/193)) ([1d19aec](https://github.com/Codecademy/gamut/commit/1d19aec45aa2de24b4dd04f6e9d4d9c90f128d6c))
- Publish ([4eaed06](https://github.com/Codecademy/gamut/commit/4eaed0629782d2e3961b25b5d087a59bf8f04f2b))

### [1.15.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.15.9...@codecademy/gamut@1.15.10) (2019-02-25)

### 🐛 Bug Fixes

- Markdown Component - Add anchor override, fix image spacing ([#192](https://github.com/Codecademy/gamut/issues/192)) ([b9e5411](https://github.com/Codecademy/gamut/commit/b9e5411dbcfd5d16c49fb2596e2ed5bee1f57914))

### Other Changes

- Publish ([6a4482d](https://github.com/Codecademy/gamut/commit/6a4482d7922f5a65a58653426710caeb90cd362a))

### [1.15.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.15.8...@codecademy/gamut@1.15.9) (2019-02-18)

### Other Changes

- Fixed noImplicitAny errors for files A-L ([#185](https://github.com/Codecademy/gamut/issues/185)) ([bfbecf8](https://github.com/Codecademy/gamut/commit/bfbecf87613a96a25b58785ecaca9d1815088ef7))
- Publish ([2f3e592](https://github.com/Codecademy/gamut/commit/2f3e592da6d506864a18697be5d75f004f0ca1c3))

### [1.15.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.15.7...@codecademy/gamut@1.15.8) (2019-02-14)

### 🐛 Bug Fixes

- allow font element in markdown, fix storybook build ([#184](https://github.com/Codecademy/gamut/issues/184)) ([79c11eb](https://github.com/Codecademy/gamut/commit/79c11ebefe86668540a415ad3c794d423158ced1))

### Other Changes

- Publish ([338bcde](https://github.com/Codecademy/gamut/commit/338bcde5593a073e8d6453f1c1ce330e9b1bb5e4))

### [1.15.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.15.6...@codecademy/gamut@1.15.7) (2019-02-14)

### 🐛 Bug Fixes

- allow certain class names in Markdown component ([#183](https://github.com/Codecademy/gamut/issues/183)) ([a38d144](https://github.com/Codecademy/gamut/commit/a38d144dc0f5fbfe7bb1af01b9fe9db671fcb9b2))

### Other Changes

- Publish ([916345e](https://github.com/Codecademy/gamut/commit/916345eb90464791f8781338931fea23e7228bed))

### [1.15.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.15.5...@codecademy/gamut@1.15.6) (2019-02-14)

### Other Changes

- Publish ([fe34b17](https://github.com/Codecademy/gamut/commit/fe34b17ff68c04adaabd9f91927d658a911de129))
- Typescript! ✨ ([#181](https://github.com/Codecademy/gamut/issues/181)) ([d664122](https://github.com/Codecademy/gamut/commit/d66412207a17067e21aa4837f6a4a9b7e51162dc))

### [1.15.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.15.4...@codecademy/gamut@1.15.5) (2019-02-12)

### 🐛 Bug Fixes

- Fix issue where markdown CodeBlock consumers receive an array instead of a string ([#182](https://github.com/Codecademy/gamut/issues/182)) ([bb5c3c5](https://github.com/Codecademy/gamut/commit/bb5c3c58a59732c48e59a3e4d7aba4b69ce982c5))

### Other Changes

- Publish ([1dde232](https://github.com/Codecademy/gamut/commit/1dde232cbd215193f50ab227598e167684ced115))

### [1.15.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.15.3...@codecademy/gamut@1.15.4) (2019-02-07)

### Other Changes

- Fixed remaining ESLint complaints; disabled unnecessary rules ([#177](https://github.com/Codecademy/gamut/issues/177)) ([8256e2a](https://github.com/Codecademy/gamut/commit/8256e2a18fad167fee765dc78cf8630f95676aca)), closes [#171](https://github.com/Codecademy/gamut/issues/171)
- Publish ([28268ac](https://github.com/Codecademy/gamut/commit/28268ac3e942614bf274034e9180d9a475ce635a))

### [1.15.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.15.2...@codecademy/gamut@1.15.3) (2019-02-01)

### 🐛 Bug Fixes

- Markdown version 2.0 ([#176](https://github.com/Codecademy/gamut/issues/176)) ([5162872](https://github.com/Codecademy/gamut/commit/5162872b2c0367e8dee768585b3432e612dd4906))

### Other Changes

- Publish ([b3c1d1c](https://github.com/Codecademy/gamut/commit/b3c1d1c1a815654b8a7ebe01ce26ea34e199e56d))

### [1.15.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.15.1...@codecademy/gamut@1.15.2) (2019-01-31)

### 🐛 Bug Fixes

- remove markdown lookbehind regex for firefox compatibility ([#175](https://github.com/Codecademy/gamut/issues/175)) ([690b561](https://github.com/Codecademy/gamut/commit/690b561c79e0c2076bc3a80b07987d898fb07d34))

### Other Changes

- Publish ([c47aea8](https://github.com/Codecademy/gamut/commit/c47aea8b440ebaae525512b6d6d7f61dde1cc185))

### [1.15.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.15.0...@codecademy/gamut@1.15.1) (2019-01-30)

### Other Changes

- changed title and removed fill from icon ([#174](https://github.com/Codecademy/gamut/issues/174)) ([ece3ff6](https://github.com/Codecademy/gamut/commit/ece3ff601233dcad70c6414f8f4905c1b70959d2))
- Publish ([e1af991](https://github.com/Codecademy/gamut/commit/e1af99144e0fd719924188259638c20659337125))

## [1.15.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.14.2...@codecademy/gamut@1.15.0) (2019-01-29)

### ✨ Features

- Add clipboard icon ([a3cc4e6](https://github.com/Codecademy/gamut/commit/a3cc4e6b14e48f990adb95bd5a954e6c6803e9f9))

### Other Changes

- Publish ([e75a1c8](https://github.com/Codecademy/gamut/commit/e75a1c8238c4fafdcf3120909b79c8766817581c))

### [1.14.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.14.1...@codecademy/gamut@1.14.2) (2019-01-29)

### 🐛 Bug Fixes

- Fix malformed image tags in Markdown Component ([#172](https://github.com/Codecademy/gamut/issues/172)) ([18f5b0b](https://github.com/Codecademy/gamut/commit/18f5b0b88a302326cda2c5617831333f98dad1c5))

### Other Changes

- Publish ([499c051](https://github.com/Codecademy/gamut/commit/499c0510ae045f0447a7fce6fc5cc4113ad1aa3a))

### [1.14.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.14.0...@codecademy/gamut@1.14.1) (2019-01-28)

### Other Changes

- Bm add get help icons lx 1961 ([#168](https://github.com/Codecademy/gamut/issues/168)) ([0d70fb8](https://github.com/Codecademy/gamut/commit/0d70fb8483ea0023dfde6158566758088ecea4e3))
- Publish ([ae09b28](https://github.com/Codecademy/gamut/commit/ae09b285f98a7f754cf163ff3ece50ad5cafc862))

## [1.14.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.13.3...@codecademy/gamut@1.14.0) (2019-01-28)

### ✨ Features

- Added optional (aria-)label to Icon component ([64778f5](https://github.com/Codecademy/gamut/commit/64778f568da39abd02df3b283b73f2e6bd6f9747))

### Other Changes

- Publish ([ee88645](https://github.com/Codecademy/gamut/commit/ee886456a162fc1430761bd6833c7d89041197d9))

### [1.13.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.13.2...@codecademy/gamut@1.13.3) (2019-01-25)

### 🐛 Bug Fixes

- Fix more inline html weirdness in the Markdown component ([#167](https://github.com/Codecademy/gamut/issues/167)) ([fd8e61c](https://github.com/Codecademy/gamut/commit/fd8e61c99e49be8a97f04d8caf9ea8bd5098b968))

### Other Changes

- Publish ([2fc54b7](https://github.com/Codecademy/gamut/commit/2fc54b7bdf471935ea67f7c031d9e37888946969))

### [1.13.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.13.1...@codecademy/gamut@1.13.2) (2019-01-25)

### 🐛 Bug Fixes

- pass data-attributes through omitProps util & use on markdown component ([#165](https://github.com/Codecademy/gamut/issues/165)) ([2d1a27d](https://github.com/Codecademy/gamut/commit/2d1a27d1e8b82103c77bc7dcaf50fe092b9323f3))

### Other Changes

- Publish ([28c26c3](https://github.com/Codecademy/gamut/commit/28c26c3085bf98c048f5c7c71f0dffe0910350d9))

### [1.13.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.13.0...@codecademy/gamut@1.13.1) (2019-01-22)

### 🐛 Bug Fixes

- More defensive markdown formatting fixes ([#162](https://github.com/Codecademy/gamut/issues/162)) ([038b0d6](https://github.com/Codecademy/gamut/commit/038b0d65592165394db313f591acd9dbf0085478))

### Other Changes

- Publish ([dedb4ad](https://github.com/Codecademy/gamut/commit/dedb4ad1aa53eff7f74d14eb5e8738d3c4ff4763))

## [1.13.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.12.0...@codecademy/gamut@1.13.0) (2019-01-17)

### ✨ Features

- add search icon ([#161](https://github.com/Codecademy/gamut/issues/161)) ([73b2c5e](https://github.com/Codecademy/gamut/commit/73b2c5e3879012ba6f1c497fd089ab81a4d566c5))

### Other Changes

- Publish ([23fa279](https://github.com/Codecademy/gamut/commit/23fa2796163b767e387735c619f3e1c4dc1bbf4f))

## [1.12.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.11.2...@codecademy/gamut@1.12.0) (2019-01-17)

### ✨ Features

- update markdown component to include an explicit codeblock override ([daec408](https://github.com/Codecademy/gamut/commit/daec408f1245b7191525232815a7826bd2ba33a6))

### Other Changes

- Publish ([1129156](https://github.com/Codecademy/gamut/commit/1129156c21fd4ba434c424cf488073fab3e22ceb))

### [1.11.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.11.1...@codecademy/gamut@1.11.2) (2019-01-16)

### Other Changes

- fix author ([#154](https://github.com/Codecademy/gamut/issues/154)) ([78a63eb](https://github.com/Codecademy/gamut/commit/78a63ebfc7890da9f65c89c5e1150566e3814fdd))
- Publish ([bc53ec4](https://github.com/Codecademy/gamut/commit/bc53ec422ddfa4b5e298fc3f67cd7c3a04b283e9))

### [1.11.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.11.0...@codecademy/gamut@1.11.1) (2019-01-16)

### 🐛 Bug Fixes

- minor core stylesheet tweaks ([#159](https://github.com/Codecademy/gamut/issues/159)) ([3dc76fc](https://github.com/Codecademy/gamut/commit/3dc76fca4a94f30a455889b7df0a6eeb4da5bfc6))

### Other Changes

- Publish ([7d29d34](https://github.com/Codecademy/gamut/commit/7d29d346afc4a43b3ed3716c6f3fba292a5e23a6))

## [1.11.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.10.9...@codecademy/gamut@1.11.0) (2019-01-14)

### ✨ Features

- Add Markdown Component ([#155](https://github.com/Codecademy/gamut/issues/155)) ([2254b8e](https://github.com/Codecademy/gamut/commit/2254b8e24c42f2b5bbf455cb48ba116d260711bb))

### Other Changes

- Publish ([1810c9b](https://github.com/Codecademy/gamut/commit/1810c9b2f75cd16c9e6c29d61143728f39bc170e))

### [1.10.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.10.8...@codecademy/gamut@1.10.9) (2018-11-14)

### 🐛 Bug Fixes

- **component:** Spread and render extra props for Radio components ([#152](https://github.com/Codecademy/gamut/issues/152)) ([eb878c0](https://github.com/Codecademy/gamut/commit/eb878c0af8bdd94fe58669662faa935353f42ee7))

### Other Changes

- Publish ([b94d9be](https://github.com/Codecademy/gamut/commit/b94d9befdf2c376d7b6b4975758d433de379e5b4))

### [1.10.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.10.7...@codecademy/gamut@1.10.8) (2018-10-04)

### Other Changes

- Publish ([92d8603](https://github.com/Codecademy/gamut/commit/92d86037072306be05b21d0ab6cdb6269043877c))

### [1.10.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.10.6...@codecademy/gamut@1.10.7) (2018-09-14)

### Other Changes

- Publish ([a253c6c](https://github.com/Codecademy/gamut/commit/a253c6cc5fa2ae8878bd10bf70b3fa6a8ee4319a))

### [1.10.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.10.5...@codecademy/gamut@1.10.6) (2018-08-02)

### Other Changes

- Add new pro logo. ([#141](https://github.com/Codecademy/gamut/issues/141)) ([b86549a](https://github.com/Codecademy/gamut/commit/b86549a619ff3b0d7f6db4cfef34464b6bb73a46))
- Publish ([3d8dc15](https://github.com/Codecademy/gamut/commit/3d8dc158e73f74021ebc56b03ae6dde361670d78))

### [1.10.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.10.4...@codecademy/gamut@1.10.5) (2018-07-13)

### Other Changes

- Add informational content icon ([#138](https://github.com/Codecademy/gamut/issues/138)) ([f97b9eb](https://github.com/Codecademy/gamut/commit/f97b9eb0c4fd7e733d33e44f7a47266f06746030))
- Publish ([1d6da51](https://github.com/Codecademy/gamut/commit/1d6da514e23a53c051ddb72825fbef96ac40c3d8))

### [1.10.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.10.3...@codecademy/gamut@1.10.4) (2018-07-10)

### Other Changes

- Publish ([e277287](https://github.com/Codecademy/gamut/commit/e277287151405a4389b501a292b555c732136def))
- update video svg to be cropped and centered ([#137](https://github.com/Codecademy/gamut/issues/137)) ([42e01cf](https://github.com/Codecademy/gamut/commit/42e01cff010caba15d75a6d95371056b7d131a71))

### [1.10.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.10.2...@codecademy/gamut@1.10.3) (2018-07-09)

### Other Changes

- add video icon for syllabus ([#136](https://github.com/Codecademy/gamut/issues/136)) ([4461f83](https://github.com/Codecademy/gamut/commit/4461f83a14e237f871ad4695342ce7ce5d94f8c9))
- Publish ([3ec9c49](https://github.com/Codecademy/gamut/commit/3ec9c49f51f0f5cc7f47cbfb4a0533ebdd10e3a5))

### [1.10.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.10.1...@codecademy/gamut@1.10.2) (2018-07-03)

### Other Changes

- play icon ([#135](https://github.com/Codecademy/gamut/issues/135)) ([b0024be](https://github.com/Codecademy/gamut/commit/b0024be8af79ced58d85bd624a61d99c4566fea8))
- Publish ([a9c5204](https://github.com/Codecademy/gamut/commit/a9c5204cfa58a581372d403c8fad49d6aa58de97))

### [1.10.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.10.0...@codecademy/gamut@1.10.1) (2018-06-22)

### Other Changes

- Publish ([772a70a](https://github.com/Codecademy/gamut/commit/772a70acc3cd91c48946e58dbd4035bdea29a413))

## [1.10.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.9.3...@codecademy/gamut@1.10.0) (2018-06-20)

### ✨ Features

- Support React v16 ([#132](https://github.com/Codecademy/gamut/issues/132)) ([fafaab2](https://github.com/Codecademy/gamut/commit/fafaab24a09f3fe0d6f94c96046ae1b876ffaf3b))

### Other Changes

- Publish ([5cece69](https://github.com/Codecademy/gamut/commit/5cece6983ce2274b6721fb2bfe7105c7adff3ffa))

### [1.9.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.9.2...@codecademy/gamut@1.9.3) (2018-06-20)

### Other Changes

- apply btn reset all the time ([#68](https://github.com/Codecademy/gamut/issues/68)) ([d399e98](https://github.com/Codecademy/gamut/commit/d399e98acb76fa28fe3c4f81f2abf52628741fc1))
- Publish ([130e0a8](https://github.com/Codecademy/gamut/commit/130e0a8e3cf012ae4345b9387ca57a13d75289dd))

### [1.9.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.9.1...@codecademy/gamut@1.9.2) (2018-06-14)

### Other Changes

- add icon ([#130](https://github.com/Codecademy/gamut/issues/130)) ([1e49aff](https://github.com/Codecademy/gamut/commit/1e49affcb880f43e47010396ccf7806ec6bc5a06))
- Publish ([90a4764](https://github.com/Codecademy/gamut/commit/90a4764b5bb3887e590f4cd5fb0b08e0b013641e))

### [1.9.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.9.0...@codecademy/gamut@1.9.1) (2018-06-14)

### Other Changes

- fix name error ([#129](https://github.com/Codecademy/gamut/issues/129)) ([c01bc93](https://github.com/Codecademy/gamut/commit/c01bc9343078134da94d9146099679eca633692d))
- Publish ([33bab0a](https://github.com/Codecademy/gamut/commit/33bab0aff94532995b79ee385ebba3916bdbd111))

## [1.9.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.8.1...@codecademy/gamut@1.9.0) (2018-06-12)

### ✨ Features

- Allow custom Tab activeClassName ([#128](https://github.com/Codecademy/gamut/issues/128)) ([034c9b8](https://github.com/Codecademy/gamut/commit/034c9b87d70bde900ca19865f7456a3d7a90fff7))

### Other Changes

- Publish ([32d9eb1](https://github.com/Codecademy/gamut/commit/32d9eb1485863085e24cbcaa4c053f21951a8a93))

### [1.8.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.8.0...@codecademy/gamut@1.8.1) (2018-06-12)

### Other Changes

- Publish ([fd69e38](https://github.com/Codecademy/gamut/commit/fd69e38ea191ec34db5a0cd69657b2b1cbc5840f))

## [1.8.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.7.12...@codecademy/gamut@1.8.0) (2018-06-11)

### ✨ Features

- add edit icon ([#126](https://github.com/Codecademy/gamut/issues/126)) ([4525bc2](https://github.com/Codecademy/gamut/commit/4525bc2efcc4232936e59fe20560141b7716414b))

### Other Changes

- Publish ([bb52721](https://github.com/Codecademy/gamut/commit/bb5272155f230d8836db97129ab8b33635c4319d))

### [1.7.12](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.7.11...@codecademy/gamut@1.7.12) (2018-06-11)

### Other Changes

- Publish ([c850917](https://github.com/Codecademy/gamut/commit/c850917131a8072eb4b1e8a73f1de2d1708adbcd))

### [1.7.11](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.7.10...@codecademy/gamut@1.7.11) (2018-05-30)

### Other Changes

- Publish ([a8b884c](https://github.com/Codecademy/gamut/commit/a8b884c4f2912587dc59d88a8f4d9be926a4e3ad))
- remove default width ([#120](https://github.com/Codecademy/gamut/issues/120)) ([1433adb](https://github.com/Codecademy/gamut/commit/1433adb01e4a26483738238bb2d394d8b4680d8e))

### [1.7.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.7.9...@codecademy/gamut@1.7.10) (2018-05-23)

### Other Changes

- Publish ([6676d81](https://github.com/Codecademy/gamut/commit/6676d81c11c8dd788baa33065c6f028f612a765b))

### [1.7.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.7.8...@codecademy/gamut@1.7.9) (2018-05-22)

### Other Changes

- Publish ([a64bf7d](https://github.com/Codecademy/gamut/commit/a64bf7de3dbdfc48267b08271cb193f083560769))
- update fonts ([#117](https://github.com/Codecademy/gamut/issues/117)) ([1458c7e](https://github.com/Codecademy/gamut/commit/1458c7e973cb5c9d0037178444685150297ff12a))

### [1.7.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.7.7...@codecademy/gamut@1.7.8) (2018-05-22)

### Other Changes

- Publish ([99265ff](https://github.com/Codecademy/gamut/commit/99265ff53b63e12f397cfbda27c537dba8bb1e83))

### [1.7.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.7.6...@codecademy/gamut@1.7.7) (2018-05-21)

### Other Changes

- Publish ([88e6935](https://github.com/Codecademy/gamut/commit/88e6935c1287d3550093034bb60eafa509f2cdeb))

### [1.7.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.7.5...@codecademy/gamut@1.7.6) (2018-05-18)

### Other Changes

- Publish ([075038a](https://github.com/Codecademy/gamut/commit/075038aab3d0c912c3a527be7b44276788e12c98))
- Upgrade Lerna and Prettier ([#112](https://github.com/Codecademy/gamut/issues/112)) ([70e3169](https://github.com/Codecademy/gamut/commit/70e3169d0554cbecaba9d8821435b58e0fe1f45f))

### [1.7.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.7.4...@codecademy/gamut@1.7.5) (2018-05-16)

### Other Changes

- Publish ([9386f11](https://github.com/Codecademy/gamut/commit/9386f111c57af6f4aedd3748c6995e7b3c2d6ad5))

### [1.7.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.7.3...@codecademy/gamut@1.7.4) (2018-05-16)

### Other Changes

- Publish ([2d97aad](https://github.com/Codecademy/gamut/commit/2d97aadaf00d6cf69af91c31ca90eb30c2f78617))

### [1.7.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.7.2...@codecademy/gamut@1.7.3) (2018-05-16)

### Other Changes

- Publish ([991b6e5](https://github.com/Codecademy/gamut/commit/991b6e596ebb02b7572314462185f21de5e29773))

### [1.7.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.7.1...@codecademy/gamut@1.7.2) (2018-05-16)

### Other Changes

- Add disabled state to Toggle component ([#108](https://github.com/Codecademy/gamut/issues/108)) ([a8aeb34](https://github.com/Codecademy/gamut/commit/a8aeb34b463a678a64b6852e85d1c18e7c015eb3))
- Publish ([f5cc9ec](https://github.com/Codecademy/gamut/commit/f5cc9ec4a2be12fe8105ac39ae63a4e74220888b))

### [1.7.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.7.0...@codecademy/gamut@1.7.1) (2018-05-10)

### Other Changes

- Ah pro trial updates ([#107](https://github.com/Codecademy/gamut/issues/107)) ([3607350](https://github.com/Codecademy/gamut/commit/360735040eb698c1007b8b0cba5efbe159a0f14e))
- Publish ([e74fb0d](https://github.com/Codecademy/gamut/commit/e74fb0dadfc75884f662f99145ff242bffa998c0))

## [1.7.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.32...@codecademy/gamut@1.7.0) (2018-05-02)

### ✨ Features

- **icons:** PathIcon ([31c1d79](https://github.com/Codecademy/gamut/commit/31c1d79b711c4895ebb14748d8ad74152fcaaa0b))

### Other Changes

- Publish ([5ad6fb0](https://github.com/Codecademy/gamut/commit/5ad6fb064c30749fac98746a0b83c3a535863471))

### [1.6.32](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.31...@codecademy/gamut@1.6.32) (2018-05-01)

### Other Changes

- Dark blue ([#105](https://github.com/Codecademy/gamut/issues/105)) ([ef296ba](https://github.com/Codecademy/gamut/commit/ef296ba36f0fe80d86d72a3c7655a0f09f309bf5))
- Publish ([a41e01b](https://github.com/Codecademy/gamut/commit/a41e01bd6394152fdc7d57e412ecc55ed5684ca2))

### [1.6.31](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.30...@codecademy/gamut@1.6.31) (2018-04-30)

### Other Changes

- add close icon ([#102](https://github.com/Codecademy/gamut/issues/102)) ([a9107a6](https://github.com/Codecademy/gamut/commit/a9107a6646aadaaf28576cb15e4b38e39f1ce4bd))
- Publish ([1359ae8](https://github.com/Codecademy/gamut/commit/1359ae8941aaca7202dac093f058ddf2412cf8bc))

### [1.6.30](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.29...@codecademy/gamut@1.6.30) (2018-04-30)

### Other Changes

- Ah gander colors ([#104](https://github.com/Codecademy/gamut/issues/104)) ([3f34267](https://github.com/Codecademy/gamut/commit/3f34267165d0597e62a8d2cd685456aeb7b53069))
- Publish ([02f4702](https://github.com/Codecademy/gamut/commit/02f47029d89680f67c7531237f123337d5ef7026))

### [1.6.29](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.28...@codecademy/gamut@1.6.29) (2018-04-30)

### Other Changes

- add brand colors ([#103](https://github.com/Codecademy/gamut/issues/103)) ([dbaf82c](https://github.com/Codecademy/gamut/commit/dbaf82c149d6ad924cf9d855db4d23efe5e23f80))
- Publish ([662ff37](https://github.com/Codecademy/gamut/commit/662ff3730dd71f45cd6b6c387796e9a121807a24))

### [1.6.28](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.27...@codecademy/gamut@1.6.28) (2018-04-30)

### Other Changes

- add lesson icon, add size width/height override prop to icon ([#100](https://github.com/Codecademy/gamut/issues/100)) ([c5f4954](https://github.com/Codecademy/gamut/commit/c5f4954377d4fbefd223e491b442cf3e5fe2eb93))
- Publish ([6dbeb3e](https://github.com/Codecademy/gamut/commit/6dbeb3e14f6e819dd619b73668ee685d0db80508))

### [1.6.27](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.26...@codecademy/gamut@1.6.27) (2018-04-27)

### Other Changes

- add rounded version ([#101](https://github.com/Codecademy/gamut/issues/101)) ([d1e7ec1](https://github.com/Codecademy/gamut/commit/d1e7ec19f2884fb13667973677a55e16d293a6b1))
- Publish ([450f31a](https://github.com/Codecademy/gamut/commit/450f31ab9fa68c9b037f8ce42929a8ae86cf9d61))

### [1.6.26](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.25...@codecademy/gamut@1.6.26) (2018-04-26)

### Other Changes

- Publish ([8a572f7](https://github.com/Codecademy/gamut/commit/8a572f7c95bc7540f4fc3da336718059616ec0e5))

### [1.6.25](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.24...@codecademy/gamut@1.6.25) (2018-04-24)

### Other Changes

- Publish ([f2b5e0c](https://github.com/Codecademy/gamut/commit/f2b5e0c839960106df7d910117986b44023cdb6c))
- should be able to apply classes to tab components ([#98](https://github.com/Codecademy/gamut/issues/98)) ([10b9872](https://github.com/Codecademy/gamut/commit/10b98726e0be4e2d2cd1f8bd7179a6ed277206f5))

### [1.6.24](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.23...@codecademy/gamut@1.6.24) (2018-04-19)

### Other Changes

- filter out null tabs ([#97](https://github.com/Codecademy/gamut/issues/97)) ([1931b5a](https://github.com/Codecademy/gamut/commit/1931b5ac4d6fee3ccdbae27bcf24fa7489860b1a))
- Publish ([85aa8de](https://github.com/Codecademy/gamut/commit/85aa8dedae5cdda54a39caf6fe40469f9c15871f))

### [1.6.23](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.22...@codecademy/gamut@1.6.23) (2018-04-16)

### Other Changes

- Publish ([fce36dd](https://github.com/Codecademy/gamut/commit/fce36ddddf56717cf1dc2401e0e0d32063452b98))

### [1.6.22](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.21...@codecademy/gamut@1.6.22) (2018-04-16)

### Other Changes

- add checkmark ([#96](https://github.com/Codecademy/gamut/issues/96)) ([c71bf74](https://github.com/Codecademy/gamut/commit/c71bf74a6527e7fdd686c0bd3cd4329432933c3b))
- Publish ([c295c04](https://github.com/Codecademy/gamut/commit/c295c04c05e26b493d6b278c5fec00148e89d7ae))

### [1.6.21](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.20...@codecademy/gamut@1.6.21) (2018-04-13)

### Other Changes

- add button colors ([#95](https://github.com/Codecademy/gamut/issues/95)) ([8ef7bba](https://github.com/Codecademy/gamut/commit/8ef7bba986e62a6bd48ff0ab175c1f2765f89b33))
- Publish ([81050de](https://github.com/Codecademy/gamut/commit/81050de74c4ed4102f0a55d1b51fed84c81006bb))

### [1.6.20](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.19...@codecademy/gamut@1.6.20) (2018-03-22)

### Other Changes

- Adds toggle component ([#90](https://github.com/Codecademy/gamut/issues/90)) ([d75664d](https://github.com/Codecademy/gamut/commit/d75664d13c6364c44554a41d966d04523deae858))
- Publish ([9d3d746](https://github.com/Codecademy/gamut/commit/9d3d7461c7ead5c2c8c4f2551ebd10eff2aa47c3))

### [1.6.19](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.18...@codecademy/gamut@1.6.19) (2018-03-20)

### Other Changes

- Publish ([f9cf26e](https://github.com/Codecademy/gamut/commit/f9cf26e0c78ba5d1970932bd40eda8f88b9217b8))
- upgrade to 4 ([#91](https://github.com/Codecademy/gamut/issues/91)) ([8b9ae7c](https://github.com/Codecademy/gamut/commit/8b9ae7c5024b89f09c3866df60d72c28a93271b4))

### [1.6.18](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.17...@codecademy/gamut@1.6.18) (2018-03-13)

### Other Changes

- Publish ([be42ffd](https://github.com/Codecademy/gamut/commit/be42ffd8d458f04837460aec8fb49e6850072e0d))
- update hover and active ([#88](https://github.com/Codecademy/gamut/issues/88)) ([2a0acf7](https://github.com/Codecademy/gamut/commit/2a0acf7199e88bb503605f5149c04ff67a166fe4))

### [1.6.17](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.16...@codecademy/gamut@1.6.17) (2018-03-07)

### Other Changes

- add glasses icon to gamut ([#84](https://github.com/Codecademy/gamut/issues/84)) ([539517d](https://github.com/Codecademy/gamut/commit/539517df9e8126af3447f7159bec87e4f60c8527))
- Publish ([0077654](https://github.com/Codecademy/gamut/commit/0077654b2c70e77fca8ad52a824e74e04b30f680))

### [1.6.16](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.15...@codecademy/gamut@1.6.16) (2018-03-07)

### 🐛 Bug Fixes

- **gamut:** remove button underline on hover ([bccd7d8](https://github.com/Codecademy/gamut/commit/bccd7d8c6febec3ab56cd22ed47adb081b691fed))

### Other Changes

- Publish ([a1ab3cd](https://github.com/Codecademy/gamut/commit/a1ab3cda8393a24f38866f825ee2b03da6ae34bd))

### [1.6.15](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.14...@codecademy/gamut@1.6.15) (2018-03-07)

### Other Changes

- Bm add dashboard icons to gamut lx 1035 ([#80](https://github.com/Codecademy/gamut/issues/80)) ([a3b3e86](https://github.com/Codecademy/gamut/commit/a3b3e861860d8ccbfa6f3211b6885ee3eb888fc9))
- Publish ([e2ff771](https://github.com/Codecademy/gamut/commit/e2ff77149302b4be4653f4792cab10c2bb337499))

### [1.6.14](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.13...@codecademy/gamut@1.6.14) (2018-03-06)

### 💅 Styles

- **gamut:** added accessible focus states to buttons ([baed772](https://github.com/Codecademy/gamut/commit/baed772840ecd0a777a0f0768b2fb2dbb3f6f193))

### Other Changes

- Publish ([c608e69](https://github.com/Codecademy/gamut/commit/c608e69a6016b9adb43f96728e6367a5bcdf02b8))

### [1.6.13](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.12...@codecademy/gamut@1.6.13) (2018-03-06)

### Other Changes

- Add Bayes icon ([#82](https://github.com/Codecademy/gamut/issues/82)) ([fbe720d](https://github.com/Codecademy/gamut/commit/fbe720d816a9449268ba6d295533ed76b8ed6cc0))
- Publish ([779a286](https://github.com/Codecademy/gamut/commit/779a286c52ddb48579c07c629695c3e065234662))

### [1.6.12](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.11...@codecademy/gamut@1.6.12) (2018-03-06)

### Other Changes

- New Button Styles ([#79](https://github.com/Codecademy/gamut/issues/79)) ([ff11efa](https://github.com/Codecademy/gamut/commit/ff11efa546a3759651eb1851b55ccf6bff758d96))
- Publish ([3078336](https://github.com/Codecademy/gamut/commit/3078336286d48a9d9af8d0c31bd3c77249cd247f))

### [1.6.11](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.10...@codecademy/gamut@1.6.11) (2018-03-02)

### Other Changes

- Publish ([42b17e7](https://github.com/Codecademy/gamut/commit/42b17e7218c75cb42428dc1c05119321940b8074))

### [1.6.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.9...@codecademy/gamut@1.6.10) (2018-02-21)

### Other Changes

- Add logo variants for the different Codecademy offerings ([#75](https://github.com/Codecademy/gamut/issues/75)) ([12fc37f](https://github.com/Codecademy/gamut/commit/12fc37f59695b9c3f5f305d4263da3a3754296d9))
- Publish ([3c30ff5](https://github.com/Codecademy/gamut/commit/3c30ff511af90b09fb4ff830b5c71e3638fcb390))

### [1.6.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.8...@codecademy/gamut@1.6.9) (2018-02-20)

### Other Changes

- Add Codecademy's Logo to Gamut ([b493c45](https://github.com/Codecademy/gamut/commit/b493c45c8e81a07a8c8d534e0c349b6da41dac84))
- Fix naming snafu ([868c288](https://github.com/Codecademy/gamut/commit/868c288d96ea291d61aa2bdb66f5c9220aa9bf3b))
- Publish ([5a4c451](https://github.com/Codecademy/gamut/commit/5a4c4511201a6d81781cf508f9b329a82961e388))
- Refactor selectableGamutColors to be used cross-story ([a17568b](https://github.com/Codecademy/gamut/commit/a17568be9ca98ee370fc2f709c13932a3be0db2b))

### [1.6.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.5...@codecademy/gamut@1.6.8) (2018-02-15)

### Other Changes

- Add loading button examples; flesh out button story ([382c5a9](https://github.com/Codecademy/gamut/commit/382c5a97bb916732df98ac6c4b9b11be9c0de65c))
- Merge branch 'ajh-loading-button' of https://github.com/Codecademy/gamut into ajh-loading-button ([8078665](https://github.com/Codecademy/gamut/commit/80786657b23fc91a81c26da47d3440e99838b45d))
- Merge branch 'master' into ajh-loading-button ([8c39e4f](https://github.com/Codecademy/gamut/commit/8c39e4fa6b83f5ec78abaaa7a2ba6888afcff289))
- Publish ([b9d0015](https://github.com/Codecademy/gamut/commit/b9d0015ed01aa369cfef9f6dada20ae81718166f))
- Publish ([c64bd0a](https://github.com/Codecademy/gamut/commit/c64bd0a03db1688216895ad3a54ba328557d7f41))
- Publish ([f682cac](https://github.com/Codecademy/gamut/commit/f682cac77e7f799097b2d95541e1dab3dc7e4b07))
- Use classnames in ButtonBase ([9afeba7](https://github.com/Codecademy/gamut/commit/9afeba7b32d9a31420b1509532c21be65957c49b))

### [1.6.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.4...@codecademy/gamut@1.6.5) (2018-02-12)

### Other Changes

- add !important override ([5f5f9c5](https://github.com/Codecademy/gamut/commit/5f5f9c5c459d2eea24a2eeb002682e5629db01c0))
- more tiny style updates ([6d9fa92](https://github.com/Codecademy/gamut/commit/6d9fa923f41697c536e77537d9d0e4c2ae302812))
- Publish ([a754de5](https://github.com/Codecademy/gamut/commit/a754de5503e9985df0685b095ad4a7b93c2cb69a))

### [1.6.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.2...@codecademy/gamut@1.6.4) (2018-02-09)

### Other Changes

- add icons to iconMap ([5733760](https://github.com/Codecademy/gamut/commit/57337606df7f6daba8f38d079f03ff25abc3d7e0))
- add icons to storybook ([1e9f516](https://github.com/Codecademy/gamut/commit/1e9f516b0891b0879edc273bfdc41d05758c2468))
- add new chevron svgs ([68a68fb](https://github.com/Codecademy/gamut/commit/68a68fb9d2a5427123b947817d4f91af8bbc7ae4))
- alphabetize ([afba06a](https://github.com/Codecademy/gamut/commit/afba06a104d0cc632938c13833d8afa819afaca1))
- incorporate feedback from review ([9568fc8](https://github.com/Codecademy/gamut/commit/9568fc893b5606f21c213ca1e44c10d662e00aee))
- Merge branch 'master' of github.com:Codecademy/gamut into bm-add-chevron-icons-LX-934 ([d25387e](https://github.com/Codecademy/gamut/commit/d25387e1c761aef12cd8714e44d6d1ce4d66fe81))
- pass in height width as props ([50cbba8](https://github.com/Codecademy/gamut/commit/50cbba82fefa1200fbd8b088ce13c701a053aff2))
- Publish ([8f01e2e](https://github.com/Codecademy/gamut/commit/8f01e2e1faa39da868105f9e39cffecb66063069))
- Publish ([278eb60](https://github.com/Codecademy/gamut/commit/278eb60cbf320e7f132d1ead5f7f9d59411319fe))

### [1.6.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.6.1...@codecademy/gamut@1.6.2) (2018-02-07)

### Other Changes

- Add a Finite loading spinner ([15ae2cf](https://github.com/Codecademy/gamut/commit/15ae2cf078da15d4b814a14aebfdb5f3baa39390))
- Add opacity fade-in to spinner ([277318d](https://github.com/Codecademy/gamut/commit/277318dc7fa3d70e39e7ca7ece83c32f09d78c8a))
- Change duration to use number-based milliseconds ([3e80a09](https://github.com/Codecademy/gamut/commit/3e80a097e9a7872693312e602bc047582965f9b8))
- Clean up button code ([33125c4](https://github.com/Codecademy/gamut/commit/33125c4844cdf9a3bd833f3c1b2dd884dc8c57ed))
- Clean up code a bit ([f8d07f4](https://github.com/Codecademy/gamut/commit/f8d07f407e5471332f5e54cb93573f5b9af58a08))
- Clean up spinner code ([fc37883](https://github.com/Codecademy/gamut/commit/fc378832046ce7a6bc2ed73cb0831ac0c4ab9bee))
- Freshen up button story ([62a7b47](https://github.com/Codecademy/gamut/commit/62a7b47a8068f79a097bd9149fcf582d5f94382d))
- Merge branch 'ajh-loading-spinner' of https://github.com/Codecademy/gamut into ajh-loading-spinner ([9ae966b](https://github.com/Codecademy/gamut/commit/9ae966befef255f0cf254da48520dce58dbba736))
- Merge branch 'master' into ajh-loading-spinner ([8628ea2](https://github.com/Codecademy/gamut/commit/8628ea2efbdcf90ef4ff06d140dc84aa10a224d6))
- Merge branch 'master' into ajh-loading-spinner ([7a9996a](https://github.com/Codecademy/gamut/commit/7a9996a676531b2f391725743a68ed7de7d3a28f))
- More playing around ([de073a0](https://github.com/Codecademy/gamut/commit/de073a0dd54d92320dc44db96e9072de876a805e))
- Playing around with gradient spinners ([1fdb381](https://github.com/Codecademy/gamut/commit/1fdb3818d7710d2f412339a2e49e536f19269030))
- Playing around with options ([2e9f8c0](https://github.com/Codecademy/gamut/commit/2e9f8c09cd1e1267fc020f6f89cac8f5418057aa))
- Publish ([ffa820e](https://github.com/Codecademy/gamut/commit/ffa820e47e8e233418d07aa0014a35bb5b2d4729))
- Quick fix to spinner story ([32ce4b4](https://github.com/Codecademy/gamut/commit/32ce4b432c124cce74847a020d5ff443316e65ed))
- Refactor Finite spinner as a RadialProgress component ([e6985f5](https://github.com/Codecademy/gamut/commit/e6985f57c769937558842792494a6f57cbf01810))
- Refactor spinner to be infinite only ([e6d6232](https://github.com/Codecademy/gamut/commit/e6d623252f55667f7230bbfabd6c8647927a36a1))
- Remove changes to the Button component ([2418168](https://github.com/Codecademy/gamut/commit/2418168e4460be06751753c1400f101739247b2d))
- Remove dev color value ([13a29b9](https://github.com/Codecademy/gamut/commit/13a29b928037d34a0dd63bbb6ab39717fe0e202a))
- Remove lint ([35d381c](https://github.com/Codecademy/gamut/commit/35d381c43a77dc20571bb6005fd8a497c9205fd3))
- Replace reset icon with new spinner ([90e4500](https://github.com/Codecademy/gamut/commit/90e4500b6f982f195c385911822830790e5ddf3d))

### [1.6.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.5.2...@codecademy/gamut@1.6.1) (2018-02-07)

### Other Changes

- accessibility tweaks ([27c1670](https://github.com/Codecademy/gamut/commit/27c1670cc6bf78488d03fc13bd0307d62c424c4a))
- add todo ([a187ab8](https://github.com/Codecademy/gamut/commit/a187ab81e5f629581cdf4c81f89aa623037f2dcc))
- added tests ([eecc399](https://github.com/Codecademy/gamut/commit/eecc399c5b054aa105c8bfa432de3173319945dc))
- addressing some of jakes feedback ([755ce3c](https://github.com/Codecademy/gamut/commit/755ce3c3bb2c7e2a77692b7bf9c2435b73c6b0d1))
- basic skeleton of accessible tabs without external library ([97b8789](https://github.com/Codecademy/gamut/commit/97b87892129b12f6ba4826c413b6142b258b2753))
- beginning work on new tabs ([14b0ebd](https://github.com/Codecademy/gamut/commit/14b0ebd3c2a56c53b0b6ec3e974ef2e5d5cdde2d))
- change active state color of button ([500d9cb](https://github.com/Codecademy/gamut/commit/500d9cba561488a1c10efcd8ebfdc143332d4163))
- change isActive to active, remove isDisabled ([af6aa17](https://github.com/Codecademy/gamut/commit/af6aa17b08e5f326856a6f803e08e3d410913434))
- convert updateTabInde to onChange ([4a83b9d](https://github.com/Codecademy/gamut/commit/4a83b9d05b1f0ed3ce5ec811785de669e4a0955c))
- dont create functions in render method ([2be418b](https://github.com/Codecademy/gamut/commit/2be418bed75b6d87a6e6d30e3dd576512b06bdec))
- eslint fix ([02330ee](https://github.com/Codecademy/gamut/commit/02330ee64794a6e363592e17a13f3284564a8f86))
- extract BasicButton component ([70b8e87](https://github.com/Codecademy/gamut/commit/70b8e877723ae58af1a5947fc7f5a286d5863146))
- make radio buttons accessible ([dfa957e](https://github.com/Codecademy/gamut/commit/dfa957ee1b63edac2ad763bb5f0b094fbe1c165f))
- Merge branch 'anh-add-basic-button' into anh-self-train ([6ed2577](https://github.com/Codecademy/gamut/commit/6ed2577858f4a9f325949c084a5af060fb46fbd9))
- Merge remote-tracking branch 'origin' into update-tabs ([4084683](https://github.com/Codecademy/gamut/commit/4084683d74cd1e7a9b1aab13367ed62855246dbf))
- Merge remote-tracking branch 'origin/ah-radio-buttons-are-not-accessible' into anh-self-train ([36b8328](https://github.com/Codecademy/gamut/commit/36b8328db4a6b931ee51305595d6ad2b4888b3d3))
- Merge remote-tracking branch 'origin/bm-active-state-color-for-form-fields-LX-884' into anh-self-train ([c404ebc](https://github.com/Codecademy/gamut/commit/c404ebc410568f808c2b8bc09cb8433aebe4afbe))
- more tabs updates ([2b9551f](https://github.com/Codecademy/gamut/commit/2b9551f40142996707da3abee30f34a6589b5198))
- move DeprecatedTabs one level up ([20648b7](https://github.com/Codecademy/gamut/commit/20648b7445d0ad62d782bc41b2e5e2eb8bad4098))
- Publish ([06ac5a3](https://github.com/Codecademy/gamut/commit/06ac5a37dffb13dae0e9679ead842e9a546eca5b))
- Publish ([01e9fc0](https://github.com/Codecademy/gamut/commit/01e9fc0bc7dffed9c6ac31012860a8c4e3f7a191))
- regression when refactoring ([81d0469](https://github.com/Codecademy/gamut/commit/81d046956fb8ace22f44fd5c0468f86cb697e516))
- remove accidental file added ([1b73157](https://github.com/Codecademy/gamut/commit/1b731572b4144728096553e1bcdbb0f044839420))
- remove unused style ([618ee4e](https://github.com/Codecademy/gamut/commit/618ee4eed87a7c1a11b41d98706af16b912b2f5b))
- rename new tabsand deprecated tabs ([43a6d33](https://github.com/Codecademy/gamut/commit/43a6d334e874e8b039080853c7b6ffbf66046fee))
- update accessibility implementation, put update storybook ([a9418f6](https://github.com/Codecademy/gamut/commit/a9418f6b0cf12267b56b95ecaae368d87c59aa4c))
- update naming to ButtonBase ([e08e60f](https://github.com/Codecademy/gamut/commit/e08e60fa79c8688e4010e5fb2368eaa41245dd12))
- update node proptypes ([4a30606](https://github.com/Codecademy/gamut/commit/4a306064b6839c6dc2b9276173d747f9885a39c7))
- updates ([2912895](https://github.com/Codecademy/gamut/commit/29128953e93430c20450eaee407a3a88258c36dd))
- updates based on alex hannans feedback ([1485a68](https://github.com/Codecademy/gamut/commit/1485a6885500b542018de9b4abc476569dd43c69))
- updates based on jakes feedback ([ef673de](https://github.com/Codecademy/gamut/commit/ef673de6b143b49349cf487cde90145b8c982b77))

### [1.5.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.5.1...@codecademy/gamut@1.5.2) (2018-01-19)

### 🗑 Reverts

- Revert "Replace manual import & naming with contextual require & localized naming" ([a78d42f](https://github.com/Codecademy/gamut/commit/a78d42fc1dc13143e563f88e468e57f8784e5fe5))

### Other Changes

- Publish ([92b5126](https://github.com/Codecademy/gamut/commit/92b512645ac95c34f81985bda8c7e594e9651d3b))

### [1.5.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.5.0...@codecademy/gamut@1.5.1) (2018-01-17)

### Other Changes

- Add new icons ([8deb42a](https://github.com/Codecademy/gamut/commit/8deb42a750b2255937c65e529b1a12658cef220b))
- Add proptypes ([10e4088](https://github.com/Codecademy/gamut/commit/10e40880d0c0d81ea81acb918d860c241edc415b))
- Add Sass & Angular to icon ([2c9a070](https://github.com/Codecademy/gamut/commit/2c9a070207a61e3fce8cbba204b014e399e98beb))
- Add the remaining icons ([7a1f801](https://github.com/Codecademy/gamut/commit/7a1f8019dccd23bf3e7e9ff5a0f94ee234373164))
- Fix a couple icon names ([31c5cb5](https://github.com/Codecademy/gamut/commit/31c5cb5a9e8e443949f04f1706f439111c49eb5e))
- Fix naming conventions ([e873a94](https://github.com/Codecademy/gamut/commit/e873a94c9067a13373c01d9ca1e0b054a9f59d3f))
- Fix naming of SciPyIcon ([b2fba15](https://github.com/Codecademy/gamut/commit/b2fba157003cf86e1aea9420bcd1b645582d28be))
- Isolate iconMap; clean up stories ([457f1de](https://github.com/Codecademy/gamut/commit/457f1ded81959b41263be66132b76b39693443ad))
- Merge branch 'ajh-course-icons' of https://github.com/Codecademy/gamut into ajh-course-icons ([c3688b4](https://github.com/Codecademy/gamut/commit/c3688b4baa5fdc1f9166e8bc290fb8ee614c4b49))
- Merge branch 'master' into ajh-course-icons ([e74fd69](https://github.com/Codecademy/gamut/commit/e74fd69f67ab230c45bfed7ad8eb855b2c46bf30))
- Publish ([8950889](https://github.com/Codecademy/gamut/commit/895088912309d9aab71000bf254ff165d0276531))
- Push fill definition into parent icon ([aa5a9b0](https://github.com/Codecademy/gamut/commit/aa5a9b0e6fe8418a5db56fa6ec12636f4f44d6b9))
- Remove unnecessary fillRules ([63b394e](https://github.com/Codecademy/gamut/commit/63b394e6c4396b8a0cb4de44edef3e621a822a61))
- Replace manual import & naming with contextual require & localized naming ([ccf0744](https://github.com/Codecademy/gamut/commit/ccf0744c120fcda9f43109b858d9ddd775ec3dc0))
- Run lerna bootstap ([c880ef6](https://github.com/Codecademy/gamut/commit/c880ef6eb626c497d4f34aef4219cd8def0b6393))
- Update icons with newest SVGs ([cc2b52b](https://github.com/Codecademy/gamut/commit/cc2b52b05247af8ad3a851c90f186e6916c1fa02))
- workspaces don't generate lockfiles for every workspace ([ee3b674](https://github.com/Codecademy/gamut/commit/ee3b6740f89704abd4bf0857c2ca7a0642feb6c1))

## [1.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.4.7...@codecademy/gamut@1.5.0) (2018-01-09)

### Other Changes

- Add new inline SVG icons as gamut/Icon ([9282565](https://github.com/Codecademy/gamut/commit/92825656eb49fc175abe4d11246b9f3dd0732695))
- Change Icon to IkonaIcon ([0502748](https://github.com/Codecademy/gamut/commit/0502748155887da23df09f006e2211569fe6ec38))
- Cleanup icon properties ([afb7622](https://github.com/Codecademy/gamut/commit/afb7622a7a3ea7d6a7bad39bcb2c5a48c485aa0f))
- Move default export to the bottom of the file ([1e8f8a1](https://github.com/Codecademy/gamut/commit/1e8f8a1a97ca6856be05f0e150f1ce5aca9c3056))
- Publish ([0624ae6](https://github.com/Codecademy/gamut/commit/0624ae624159f9f63356980ff35c5a9c7b22f35e))
- Rename IkonaIcon ([a16171e](https://github.com/Codecademy/gamut/commit/a16171ed2c525506b89cfc35b05d2de355d9aecd))
- Rename InlineIcon to Icon: ([c739c32](https://github.com/Codecademy/gamut/commit/c739c32990bea4f4d87f20d3f28b97aca95c08e1))

### [1.4.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.4.6...@codecademy/gamut@1.4.7) (2017-12-14)

### Other Changes

- Publish ([a3dbb5a](https://github.com/Codecademy/gamut/commit/a3dbb5aeece0afe8feefabf326baa8872ee3a670))

### [1.4.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.4.5...@codecademy/gamut@1.4.6) (2017-12-12)

### Other Changes

- add eslint config prettier ([524ecc0](https://github.com/Codecademy/gamut/commit/524ecc02fd98a20c9ea99e5272aa58be441bae9d))
- back to 80 width ([e79cd9f](https://github.com/Codecademy/gamut/commit/e79cd9fab6472b14f4accebad4691c0c5222411e))
- better comma options ([b4aafbf](https://github.com/Codecademy/gamut/commit/b4aafbf46e8684609a4dc407b5d4fc220d9552e5))
- check prettier status on circleci ([042a0a4](https://github.com/Codecademy/gamut/commit/042a0a4d2a08f5564d26c79563f43a9c2b378110))
- fix ([44b5fcf](https://github.com/Codecademy/gamut/commit/44b5fcf22f7fc36778627345738bf7d82dd1946c))
- fix config ([6ee1609](https://github.com/Codecademy/gamut/commit/6ee16090643a971820c08fa8eb59b99c112b0929))
- lint errything ([1b8d7b5](https://github.com/Codecademy/gamut/commit/1b8d7b5f858b24d95f7ccf569c2fb543126c474f))
- Merge remote-tracking branch 'origin/master' into jh-prettier ([248ba74](https://github.com/Codecademy/gamut/commit/248ba74720ed3598333035e301430a87063b5fa9))
- Merge remote-tracking branch 'origin/master' into jh-prettier ([cefa286](https://github.com/Codecademy/gamut/commit/cefa2865381c1e2b14a5385f58fbf812c70a88d0))
- Publish ([b9417d0](https://github.com/Codecademy/gamut/commit/b9417d0b660de3a1a7e2828266bad40fd61df995))
- remove some auto-fixed eslint rules ([bb006c7](https://github.com/Codecademy/gamut/commit/bb006c7c26ca8e50ae58462510952011ef9d5412))
- specify comma dangle rules ([3f3a9e4](https://github.com/Codecademy/gamut/commit/3f3a9e4358d27c73164b13b760c87913e2cb94f8))
- switch to 100, 80 is nuts ([915b108](https://github.com/Codecademy/gamut/commit/915b1084cf11957be92369806d23fd597d9acb08))
- trailingComma ([d93abfe](https://github.com/Codecademy/gamut/commit/d93abfe537c62c8de017bb7c6b2eb7b6dff045c6))
- update config ([64de221](https://github.com/Codecademy/gamut/commit/64de22199ddd83656f4b54bb8f351bde64eff9e4))

### [1.4.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.4.4...@codecademy/gamut@1.4.5) (2017-12-07)

### Other Changes

- add cubic bez ([0064139](https://github.com/Codecademy/gamut/commit/00641391c8943fb107689a6f5af53927a4a5c2c5))
- Publish ([b1175fa](https://github.com/Codecademy/gamut/commit/b1175fa5549ef29bae93dc0fe1aed56f8056a4ce))

### [1.4.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.4.3...@codecademy/gamut@1.4.4) (2017-11-29)

### Other Changes

- Publish ([9c28aec](https://github.com/Codecademy/gamut/commit/9c28aecd1be7158f4de05029b17725fe79c40385))

### [1.4.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.4.2...@codecademy/gamut@1.4.3) (2017-11-29)

### Other Changes

- Publish ([c4cc3cb](https://github.com/Codecademy/gamut/commit/c4cc3cb2f4fa285643cecd0249a790c1f899ea0f))

### [1.4.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.4.1...@codecademy/gamut@1.4.2) (2017-11-29)

### Other Changes

- Publish ([a76b724](https://github.com/Codecademy/gamut/commit/a76b7244d6a47bcea0f0012661aba673b448d4e3))

### [1.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.4.0...@codecademy/gamut@1.4.1) (2017-11-20)

### Other Changes

- Add deprecation warnings to Ikona files ([60cdb34](https://github.com/Codecademy/gamut/commit/60cdb34236743b8d83594f75b5f27203fcf0221c))
- Adjust comments to reflect new ikona location ([c7908db](https://github.com/Codecademy/gamut/commit/c7908dbe82b3909c5fdf3057cd29b9e083d62723))
- double quote strings ([ffda90a](https://github.com/Codecademy/gamut/commit/ffda90ab9b32c598b8ab8549d0f16e3a414d4a02))
- Fix final lint issues ([46be3e9](https://github.com/Codecademy/gamut/commit/46be3e9ecdad365c935aed7163197837ab6e1be2))
- Fix ikona lint ([a22151c](https://github.com/Codecademy/gamut/commit/a22151cc7e1213239a28236b96a997b37a3fe0c9))
- Merge branch 'master' into ajh-unification ([f806c29](https://github.com/Codecademy/gamut/commit/f806c299f71925bb1963352b2ad5f8aa819e6c9d))
- Merge branch 'master' into ajh-unification ([f570d5b](https://github.com/Codecademy/gamut/commit/f570d5b090dfc639268e02c5b813e262a5a11fa9))
- Publish ([a32ba23](https://github.com/Codecademy/gamut/commit/a32ba234401d280641cb9bb8626e23a76dac3a7d))
- Remove identity/ikona dependency; inject ikona ([bc686b8](https://github.com/Codecademy/gamut/commit/bc686b83f3afec712ee90df2c642824370246c52))
- Yarn.lock ([233677a](https://github.com/Codecademy/gamut/commit/233677ac4ca0a4321f454372c06bc867a8e1f0de))

## [1.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.3.8...@codecademy/gamut@1.4.0) (2017-11-09)

### Other Changes

- Add className passing to Card components ([d1219b6](https://github.com/Codecademy/gamut/commit/d1219b6945ee7b1bf71cddef5290ffbed0d9db2f))
- Add identity to gamut ([fe8d2a8](https://github.com/Codecademy/gamut/commit/fe8d2a81a1f121ec0a4228f7bae12c56af278ddf))
- Bootstrap directory & imports ([b007285](https://github.com/Codecademy/gamut/commit/b007285b827de0fb217394f97702b9c42be357d4))
- Change pixel values slightly to match 8px grid ([42b332b](https://github.com/Codecademy/gamut/commit/42b332b683630c33268c5d418151c9af89a2d5b6))
- Codeclimate fixes ([c5864a7](https://github.com/Codecademy/gamut/commit/c5864a7495493cbd06205ae393f55334470c3aa6))
- CodeClimate fixes; Adjust CodeClimate to be okay with camelCase classes ([a931856](https://github.com/Codecademy/gamut/commit/a9318561a7fe712ebc57f7d711f23c09dc780558))
- Default hoverShadow to false ([e5764d6](https://github.com/Codecademy/gamut/commit/e5764d6b87a2d92d83bbaef8188c29be34174d69))
- Default props ([cfba355](https://github.com/Codecademy/gamut/commit/cfba355cd1659433e2ada8001977397a6f930372))
- gamut's yarn.lock' ([4bcc0b2](https://github.com/Codecademy/gamut/commit/4bcc0b27137280e725f2cdc7e351cbb4f959bfdc))
- Mark 1 ([c32ba72](https://github.com/Codecademy/gamut/commit/c32ba726b8eae6df5be8c20ed8df8d898ade32f9))
- Publish ([88f3942](https://github.com/Codecademy/gamut/commit/88f3942b8fe5bb6f38d4b52e03bb100468102fcc))
- Standard height/padding props to footer ([8a4fa24](https://github.com/Codecademy/gamut/commit/8a4fa24b8b9a0a785c320794f26cb1c157f318fb))

### [1.3.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.3.7...@codecademy/gamut@1.3.8) (2017-11-07)

### Other Changes

- Publish ([ce24004](https://github.com/Codecademy/gamut/commit/ce24004a23fdc85311c9b3deb7f55727ddc83141))
- Replace old firefox hack with -moz-appearance ([4bcc9a0](https://github.com/Codecademy/gamut/commit/4bcc9a0c37749e48e45c905f73bc654363e090aa))

### [1.3.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.3.6...@codecademy/gamut@1.3.7) (2017-10-27)

### Other Changes

- change all React.PropTypes to prop-types ([920a0a9](https://github.com/Codecademy/gamut/commit/920a0a94be7faeb03f034155129c1c0df33edd08))
- Publish ([0c83eb2](https://github.com/Codecademy/gamut/commit/0c83eb272cfbc63be746e18869bcd0096333bed0))

### [1.3.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.3.5...@codecademy/gamut@1.3.6) (2017-10-24)

### Other Changes

- Publish ([d89ed53](https://github.com/Codecademy/gamut/commit/d89ed531ebefc25d4a887252358f87cd5abd9cba))
- update button to pass an id ([3e7adfa](https://github.com/Codecademy/gamut/commit/3e7adfa614cfe4401905edb73c7b59c13a175f1d))

### [1.3.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.3.3...@codecademy/gamut@1.3.5) (2017-10-24)

### Other Changes

- changes based on hannans feedback ([5b5d38c](https://github.com/Codecademy/gamut/commit/5b5d38c91a6f94ea4ae975e7d9807185c01b6f4f))
- fix failing test ([1acb2a2](https://github.com/Codecademy/gamut/commit/1acb2a29f901d639c9f67a760db16ba4566e6053))
- fix gamut button border radius in chrome ([d92df5c](https://github.com/Codecademy/gamut/commit/d92df5c9f1a94eb4c4edbcb4a170a9734eeb1e40))
- grid fixes ([eaf639d](https://github.com/Codecademy/gamut/commit/eaf639d3bd8506700bae99ccc3fbeff0dd03f53f))
- make error input have a red focus style ([2806e08](https://github.com/Codecademy/gamut/commit/2806e0857c09707c1fb711557aea5e78e8b91f6a))
- Merge pull request [#30](https://github.com/Codecademy/gamut/issues/30) from Codecademy/jh-component-guidelines ([1d85012](https://github.com/Codecademy/gamut/commit/1d850120255f7fb6ef539caaf57c40b45bdd0dee))
- move tab story for now ([7cf9daa](https://github.com/Codecademy/gamut/commit/7cf9daa1ffa15af0ea4fe84f3b7c96e588784687))
- pass id through gamut button ([9457b75](https://github.com/Codecademy/gamut/commit/9457b75fbbb67d2c452cb3b6f8bc0768d05f2786))
- Publish ([07fee8c](https://github.com/Codecademy/gamut/commit/07fee8c5a37665027ddf7a1d14de1b3d993c7810))
- Starting component guidelines ([83859e8](https://github.com/Codecademy/gamut/commit/83859e8c494f6bc033dcaa9cc5f74f8397773fa4))
- Update README.md ([c924224](https://github.com/Codecademy/gamut/commit/c9242246eab6a4949999b658b9edb898d1126588))

### [1.3.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.3.2...@codecademy/gamut@1.3.3) (2017-09-12)

### Other Changes

- configurable tabs styles ([56c434e](https://github.com/Codecademy/gamut/commit/56c434eb07bda600e6fcf3009a9ca44c9f14d15a))
- Publish ([b31c68d](https://github.com/Codecademy/gamut/commit/b31c68df773efc1a329af3e564b612e3c6750d7e))

### [1.3.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.3.0...@codecademy/gamut@1.3.2) (2017-09-11)

### Other Changes

- add option to render hidden tabs ([2ae4fe9](https://github.com/Codecademy/gamut/commit/2ae4fe959982a6757fc1d5a14a059bd11b394b9f))
- Publish ([f570247](https://github.com/Codecademy/gamut/commit/f5702479fddbf85ec2d8fd1d148d335c602c3e2e))
- Publish ([2ff02ec](https://github.com/Codecademy/gamut/commit/2ff02ecb475a20f7e94df8191b9b93adf68f459f))

## [1.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.2.6...@codecademy/gamut@1.3.0) (2017-09-07)

### Other Changes

- adding tabs to gamut ([1c938e4](https://github.com/Codecademy/gamut/commit/1c938e47af32c0fed1dca4e2743dccd091f627c0))
- integrate jons feedback ([f9e7829](https://github.com/Codecademy/gamut/commit/f9e78292d65a06882d6846f8221f4719544b3636))
- Publish ([c9b29cf](https://github.com/Codecademy/gamut/commit/c9b29cf569184bdd57074aabf6aa6e914404091f))
- renaming tabs test in line with the other components ([271d4f5](https://github.com/Codecademy/gamut/commit/271d4f57d2ac559bdf46d74d97ea6d2778668007))
- update test array creation method ([7c54553](https://github.com/Codecademy/gamut/commit/7c545535e7f278a11688195c0efd7ea54e550815))

### [1.2.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.2.5...@codecademy/gamut@1.2.6) (2017-08-21)

### Other Changes

- Improve checkbox accessibility ([72ca2bf](https://github.com/Codecademy/gamut/commit/72ca2bff29d3b9b3b29152f60984c994bcc08e5c))
- include sr mixin ([09b0ad5](https://github.com/Codecademy/gamut/commit/09b0ad5ff6f59be4d095cd4e519c741ea80b715b))
- initial checkbox animation ([b55aa3a](https://github.com/Codecademy/gamut/commit/b55aa3a3abcba610a84d5be70b9a50948629a6c6))
- Publish ([2fed4b6](https://github.com/Codecademy/gamut/commit/2fed4b6450ff413da411b16022168b04dc7b4bba))
- Refactored animated checkbox ([102723b](https://github.com/Codecademy/gamut/commit/102723bb8e5f590ffad811fa9b6f47ff38a76965))
- unneeded float ([16ce35c](https://github.com/Codecademy/gamut/commit/16ce35c51232e108910f53cdb3e7db4e976d9874))
- working version, still wip ([b014f3c](https://github.com/Codecademy/gamut/commit/b014f3c9b2b6df550201b98f2ed4cff15c5cb003))

### [1.2.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.2.4...@codecademy/gamut@1.2.5) (2017-08-02)

### Other Changes

- fix RadioGroup, add .DS_Store to Gitignore ([820f2b8](https://github.com/Codecademy/gamut/commit/820f2b8f6364e26b9f7be148eda6a221e92a7efd))
- Merge pull request [#23](https://github.com/Codecademy/gamut/issues/23) from Codecademy/al-fix-radiogroup-key-issue ([f8a1b5a](https://github.com/Codecademy/gamut/commit/f8a1b5abb2fd5ad459b48f2fb92c96b51cac2502))
- Publish ([d62b6ca](https://github.com/Codecademy/gamut/commit/d62b6ca1b960d0a382bcdba677d99bdbb10d12cc))
- use yarn ([c58f92d](https://github.com/Codecademy/gamut/commit/c58f92d1e787bf0df1c5c26556e4e7eba74011b3))

### [1.2.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.2.3...@codecademy/gamut@1.2.4) (2017-06-09)

### Other Changes

- Allow <Radio> and <Checkbox> to accept JSX in their label props ([ad88ced](https://github.com/Codecademy/gamut/commit/ad88ced20a92f12e1e4a622a984dc653ca0f4a8c))
- Fix sizing for Radio and Checkbox after switching to box-sizing: border-box ([da537d2](https://github.com/Codecademy/gamut/commit/da537d2ca442b01fc5c03867ac786ad91b23bfde))
- Introduce <RadioGroup>, a convenience component for sharing various props among <Radio> siblings. ([f648fa8](https://github.com/Codecademy/gamut/commit/f648fa846cca90f45323783e58fd452351276b3d))
- Make Gamut components work with box-sizing: border-box ([114942b](https://github.com/Codecademy/gamut/commit/114942b6b07623e651d65d15db86811331fdfd6c))
- Publish ([67322aa](https://github.com/Codecademy/gamut/commit/67322aa4a33ff814f021ae785f6e6430c1c22643))
- Use React.Children instead of .map on props.children directly ([645de02](https://github.com/Codecademy/gamut/commit/645de0269a4a76c45f22c9588ac640e834fdca16))

### [1.2.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.2.2...@codecademy/gamut@1.2.3) (2017-06-08)

### Other Changes

- Define required dependency prop-types ([de96ee9](https://github.com/Codecademy/gamut/commit/de96ee96ae776d528a7f57694395e9c45d6aa131))
- Introduce onChange, value and checked props for <Radio> and <Checkbox> ([de31fe3](https://github.com/Codecademy/gamut/commit/de31fe3a613f191ff7401865b28b64e5a6d37a30))
- Merge pull request [#14](https://github.com/Codecademy/gamut/issues/14) from Codecademy/el-fix-deps ([778f8fa](https://github.com/Codecademy/gamut/commit/778f8fa7ad0c0e7b6beaad0bd40099ebf7f9b2b2))
- Publish ([1878190](https://github.com/Codecademy/gamut/commit/1878190ab1d519f530d1ba81636ee586f61b0d92))
- Use shared props between two test component instances ([1ffc707](https://github.com/Codecademy/gamut/commit/1ffc70795def3c0bfa05cf7946bab897ccb292bc))

### [1.2.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.2.1...@codecademy/gamut@1.2.2) (2017-06-06)

### Other Changes

- Locked identity version instead of using latest ([46a47e5](https://github.com/Codecademy/gamut/commit/46a47e5b46167b93ced63490120ad6ff775aabae))

### [1.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut@1.1.3...@codecademy/gamut@1.2.1) (2017-06-02)

### Other Changes

- adds spinner component ([15af29d](https://github.com/Codecademy/gamut/commit/15af29db3f4a4d4d101e3acf12bfb2bcc0832d41))
- checkbox props ([43e0447](https://github.com/Codecademy/gamut/commit/43e044744cb41d46e26f2478aa2b851644cf99e4))
- clean up default styles ([be4d654](https://github.com/Codecademy/gamut/commit/be4d654a03312a4a1650cfca85d7976a11f59c73))
- ensure unused props don't get passed down to the elements ([ff26515](https://github.com/Codecademy/gamut/commit/ff26515f0b68110e78386a76d763e74412d7cedf))
- export spinner from index ([a2c983d](https://github.com/Codecademy/gamut/commit/a2c983d46514b47956a6e799626cbe5dcd1d6595))
- fix className on group label ([d49baa4](https://github.com/Codecademy/gamut/commit/d49baa418063b27d37516f90678c3527679840cd))
- Fix htmlFor link on inputs, cleans up form story ([a79ead1](https://github.com/Codecademy/gamut/commit/a79ead18ebbd00585cd18cb7a67034046b844e5d))
- fix link button ([80a6a12](https://github.com/Codecademy/gamut/commit/80a6a12e21017db0a8a30eade4b9d5b8522ac34e))
- gets rid of useless attrs ([c044ce8](https://github.com/Codecademy/gamut/commit/c044ce8ca74da6e800f927b9a737b20feaabd01b))
- introduce FormGroup for spacing ([bc2ef7e](https://github.com/Codecademy/gamut/commit/bc2ef7e0b4a29d4f4e391d7b68b5882539caadd2))
- Make label line heights consistent ([1651848](https://github.com/Codecademy/gamut/commit/16518485fafd966720eb087bed632701526edd62))
- Merge branch 'js-lerna-components' of https://github.com/Codecademy/gamut into js-lerna-components ([61378e0](https://github.com/Codecademy/gamut/commit/61378e072caa767ccb08258ec08fbfe5044a2798))
- Merge remote-tracking branch 'origin/master' into jh-button-cleanup ([02f15e9](https://github.com/Codecademy/gamut/commit/02f15e9ff62cd021354a1983cc5322dfab0fc9cf))
- move Button to a functional component, don't pass all props down ([35689d1](https://github.com/Codecademy/gamut/commit/35689d1c0cac793814db33c84b036dd735cecb68))
- one more prop ([ba4bb20](https://github.com/Codecademy/gamut/commit/ba4bb20af1621907884037ac09a8ad7c94749d66))
- Publish ([a99ebb8](https://github.com/Codecademy/gamut/commit/a99ebb8fe0a0f7796d64918d404c08d83d51276b))
- Publish ([9cedd87](https://github.com/Codecademy/gamut/commit/9cedd870d1a33173e6daa64a7106e426e67bde64))
- update readme ([aa60929](https://github.com/Codecademy/gamut/commit/aa60929c15206b4606e1a54384018949a101821d))

### [1.1.3](https://github.com/Codecademy/gamut/compare/35cbe42aafbf4cf641987d0b5348aa27150d2c2f...@codecademy/gamut@1.1.3) (2017-05-30)

### Other Changes

- basic lerna setup ([180d676](https://github.com/Codecademy/gamut/commit/180d6768afea9a0bd34df01579bbcdadf7b73b79))
- move to gamut subpackages ([35cbe42](https://github.com/Codecademy/gamut/commit/35cbe42aafbf4cf641987d0b5348aa27150d2c2f))
- moved styles ([cbe6f5b](https://github.com/Codecademy/gamut/commit/cbe6f5bb8f77e2e733b6651599929335bdf64efe))
- Publish ([34caefe](https://github.com/Codecademy/gamut/commit/34caefe2cc7f180bd3b88c38d746c6d4703f4a30))
- rename gamut-identity ([52f14f2](https://github.com/Codecademy/gamut/commit/52f14f20a98700ea00ebf5ce2374599190bdbddd))
