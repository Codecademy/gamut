## 3.0.29 (2026-12-14)

### 🧱 Updated Dependencies

- Updated gamut to 74.0.2

## 3.0.28 (2026-11-02)

### 🧱 Updated Dependencies

- Updated gamut to 74.0.1

## 3.0.27 (2026-10-15)

### 🧱 Updated Dependencies

- Updated gamut to 74.0.0

## 3.0.26 (2026-10-13)

### 🧱 Updated Dependencies

- Updated gamut to 73.6.3

## 3.0.25 (2026-10-01)

### 🧱 Updated Dependencies

- Updated gamut to 73.6.2

## 3.0.24 (2026-09-10)

### 🧱 Updated Dependencies

- Updated gamut to 73.6.1

## 3.0.23 (2026-09-10)

### 🧱 Updated Dependencies

- Updated gamut to 73.6.0

## 3.0.22 (2026-09-02)

### 🧱 Updated Dependencies

- Updated gamut to 73.5.0

## 3.0.21 (2026-09-01)

### 🧱 Updated Dependencies

- Updated gamut-icons to 10.2.0
- Updated gamut to 73.4.0

## 3.0.20 (2026-08-25)

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 1.1.0
- Updated gamut-patterns to 1.1.0
- Updated gamut-styles to 21.2.0
- Updated gamut-icons to 10.1.0
- Updated gamut-tests to 7.1.0
- Updated variance to 1.1.0
- Updated gamut to 73.3.0

## 3.0.19 (2026-08-24)

### 🧱 Updated Dependencies

- Updated gamut to 73.2.0

## 3.0.18 (2026-08-24)

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 1.0.1
- Updated gamut-patterns to 1.0.1
- Updated gamut-styles to 21.1.0
- Updated gamut-icons to 10.0.1
- Updated gamut-tests to 7.0.1
- Updated variance to 1.0.1
- Updated gamut to 73.1.0

## 3.0.17 (2026-08-20)

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 1.0.0
- Updated gamut-patterns to 1.0.0
- Updated gamut-styles to 21.0.0
- Updated gamut-icons to 10.0.0
- Updated gamut-tests to 7.0.0
- Updated variance to 1.0.0
- Updated gamut to 73.0.0

## 3.0.16 (2026-08-14)

### 🧱 Updated Dependencies

- Updated gamut to 72.5.3

## 3.0.15 (2026-08-13)

### 🧱 Updated Dependencies

- Updated gamut to 72.5.2

## 3.0.14 (2026-08-06)

### 🧱 Updated Dependencies

- Updated gamut to 72.5.1

## 3.0.13 (2026-08-03)

### 🧱 Updated Dependencies

- Updated gamut to 72.5.0

## 3.0.12 (2026-08-03)

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 0.58.16
- Updated gamut-patterns to 0.10.35
- Updated gamut-styles to 20.1.0
- Updated gamut-icons to 9.57.11
- Updated gamut-tests to 6.0.6
- Updated gamut to 72.4.0

## 3.0.11 (2026-07-30)

### 🧱 Updated Dependencies

- Updated gamut to 72.3.1

## 3.0.10 (2026-07-22)

### 🧱 Updated Dependencies

- Updated gamut to 72.3.0

## 3.0.9 (2026-07-20)

### 🧱 Updated Dependencies

- Updated gamut to 72.2.5

## 3.0.8 (2026-07-08)

### 🧱 Updated Dependencies

- Updated gamut to 72.2.4

## 3.0.7 (2026-07-06)

### 🧱 Updated Dependencies

- Updated gamut-icons to 9.57.10
- Updated gamut to 72.2.3

## 3.0.6 (2026-06-25)

### 🩹 Fixes

- fix a11y errors and enable SB addon-a11y to error ([#3347](https://github.com/Codecademy/gamut/pull/3347))

### 🧱 Updated Dependencies

- Updated gamut to 72.2.2

### ❤️ Thank You

- Amy Resnik

## 3.0.5 (2026-06-24)

### 🧱 Updated Dependencies

- Updated gamut to 72.2.1

## 3.0.4 (2026-06-24)

### 🧱 Updated Dependencies

- Updated gamut to 72.2.0

## 3.0.3 (2026-06-24)

### 🧱 Updated Dependencies

- Updated gamut to 72.1.0

## 3.0.2 (2026-06-16)

### 🧱 Updated Dependencies

- Updated gamut to 72.0.2

## 3.0.1 (2026-06-16)

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 0.58.15
- Updated gamut-patterns to 0.10.34
- Updated gamut-styles to 20.0.2
- Updated gamut-icons to 9.57.9
- Updated gamut-tests to 6.0.5
- Updated gamut to 72.0.1

# 3.0.0 (2026-06-15)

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
- Updated gamut to 72.0.0

### ❤️ Thank You

- Kenny Lin @LinKCoding

# 2.0.0 (2026-06-04)

### ⚠️ Breaking Changes

- Remove deprecated `HiddenText` component ([#3361](https://github.com/Codecademy/gamut/pull/3361))
  **BREAKING:** `HiddenText` is no longer exported from `@codecademy/gamut`- Migrate to `<Text screenreader>` for visually hidden, screen-reader-accessible text- Removed Storybook docs for `HiddenText`; use the `Text` screenreader utility docs instead

### 🧱 Updated Dependencies

- Updated gamut to 71.0.0

### ❤️ Thank You

- Kenny Lin @LinKCoding

# 1.0.0 (2026-06-01)

### ⚠️ Breaking Changes

- Remove deprecated colors from gamut-styles ([#3349](https://github.com/Codecademy/gamut/pull/3349))

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 0.58.13
- Updated gamut-patterns to 0.10.32
- Updated gamut-styles to 20.0.0
- Updated gamut-icons to 9.57.7
- Updated gamut-tests to 6.0.3
- Updated gamut to 70.0.0

### ❤️ Thank You

- Kenny Lin @LinKCoding

## 0.6.603 (2026-06-01)

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 0.58.12
- Updated gamut-patterns to 0.10.31
- Updated gamut-styles to 19.0.0
- Updated gamut-icons to 9.57.6
- Updated gamut-tests to 6.0.2
- Updated gamut to 69.0.0

## 0.6.602 (2026-05-28)

### 🧱 Updated Dependencies

- Updated gamut to 68.7.1

## 0.6.601 (2026-05-27)

### 🧱 Updated Dependencies

- Updated gamut to 68.7.0

## 0.6.600 (2026-05-26)

### 🧱 Updated Dependencies

- Updated gamut to 68.6.2

## 0.6.599 (2026-05-20)

### 🧱 Updated Dependencies

- Updated gamut to 68.6.1

## 0.6.598 (2026-05-14)

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 0.58.11
- Updated gamut-patterns to 0.10.30
- Updated gamut-styles to 18.0.0
- Updated gamut-icons to 9.57.5
- Updated gamut-tests to 6.0.1
- Updated gamut to 68.6.0

## 0.6.597 (2026-05-08)

### 🧱 Updated Dependencies

- Updated gamut to 68.5.1

## 0.6.596 (2026-05-04)

### 🧱 Updated Dependencies

- Updated gamut-icons to 9.57.4
- Updated gamut-tests to 6.0.0
- Updated gamut to 68.5.0

## 0.6.595 (2026-05-04)

### 🧱 Updated Dependencies

- Updated gamut to 68.4.1

## 0.6.594 (2026-05-04)

### 🧱 Updated Dependencies

- Updated gamut to 68.4.0

## 0.6.593 (2026-04-29)

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 0.58.10
- Updated gamut-patterns to 0.10.29
- Updated gamut-styles to 17.14.0
- Updated gamut-icons to 9.57.3
- Updated gamut-tests to 5.3.4
- Updated gamut to 68.3.0

## 0.6.592 (2026-03-26)

### 🩹 Fixes

- minor type changes due to typescript upgrade ([#3254](https://github.com/Codecademy/gamut/pull/3254))

### 🧱 Updated Dependencies

- Updated gamut-illustrations to 0.58.9
- Updated gamut-patterns to 0.10.28
- Updated gamut-styles to 17.13.1
- Updated gamut-icons to 9.57.2
- Updated gamut-tests to 5.3.3
- Updated variance to 0.26.1
- Updated gamut to 68.2.2

### ❤️ Thank You

- Copilot @Copilot
- jakemhiller @jakemhiller

### [0.6.591](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.590...@codecademy/gamut-kit@0.6.591) (2026-03-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.590](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.589...@codecademy/gamut-kit@0.6.590) (2026-03-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.589](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.588...@codecademy/gamut-kit@0.6.589) (2026-03-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.588](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.587...@codecademy/gamut-kit@0.6.588) (2026-03-18)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.587](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.586...@codecademy/gamut-kit@0.6.587) (2026-03-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.586](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.585...@codecademy/gamut-kit@0.6.586) (2026-03-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.585](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.584...@codecademy/gamut-kit@0.6.585) (2026-03-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.584](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.583...@codecademy/gamut-kit@0.6.584) (2026-03-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.583](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.582...@codecademy/gamut-kit@0.6.583) (2026-03-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.582](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.581...@codecademy/gamut-kit@0.6.582) (2026-02-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.581](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.580...@codecademy/gamut-kit@0.6.581) (2026-02-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.580](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.579...@codecademy/gamut-kit@0.6.580) (2026-02-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.579](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.578...@codecademy/gamut-kit@0.6.579) (2026-01-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.578](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.577...@codecademy/gamut-kit@0.6.578) (2026-01-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.577](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.576...@codecademy/gamut-kit@0.6.577) (2026-01-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.576](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.575...@codecademy/gamut-kit@0.6.576) (2026-01-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.575](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.574...@codecademy/gamut-kit@0.6.575) (2026-01-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.574](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.573...@codecademy/gamut-kit@0.6.574) (2025-12-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.573](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.572...@codecademy/gamut-kit@0.6.573) (2025-12-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.572](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.571...@codecademy/gamut-kit@0.6.572) (2025-12-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.571](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.570...@codecademy/gamut-kit@0.6.571) (2025-12-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.570](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.569...@codecademy/gamut-kit@0.6.570) (2025-12-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.569](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.568...@codecademy/gamut-kit@0.6.569) (2025-12-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.568](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.567...@codecademy/gamut-kit@0.6.568) (2025-12-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.567](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.566...@codecademy/gamut-kit@0.6.567) (2025-12-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.566](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.565...@codecademy/gamut-kit@0.6.566) (2025-12-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.565](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.564...@codecademy/gamut-kit@0.6.565) (2025-12-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.564](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.563...@codecademy/gamut-kit@0.6.564) (2025-11-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.563](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.562...@codecademy/gamut-kit@0.6.563) (2025-11-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.562](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.561...@codecademy/gamut-kit@0.6.562) (2025-11-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.561](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.560...@codecademy/gamut-kit@0.6.561) (2025-11-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.560](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.559...@codecademy/gamut-kit@0.6.560) (2025-11-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.559](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.558...@codecademy/gamut-kit@0.6.559) (2025-11-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.558](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.557...@codecademy/gamut-kit@0.6.558) (2025-10-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.557](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.556...@codecademy/gamut-kit@0.6.557) (2025-10-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.556](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.555...@codecademy/gamut-kit@0.6.556) (2025-10-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.555](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.554...@codecademy/gamut-kit@0.6.555) (2025-10-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.554](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.553...@codecademy/gamut-kit@0.6.554) (2025-10-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.553](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.552...@codecademy/gamut-kit@0.6.553) (2025-10-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.552](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.551...@codecademy/gamut-kit@0.6.552) (2025-10-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.551](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.550...@codecademy/gamut-kit@0.6.551) (2025-10-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.550](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.549...@codecademy/gamut-kit@0.6.550) (2025-10-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.549](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.548...@codecademy/gamut-kit@0.6.549) (2025-10-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.548](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.547...@codecademy/gamut-kit@0.6.548) (2025-10-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.547](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.546...@codecademy/gamut-kit@0.6.547) (2025-10-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.546](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.545...@codecademy/gamut-kit@0.6.546) (2025-09-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.545](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.544...@codecademy/gamut-kit@0.6.545) (2025-09-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.544](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.543...@codecademy/gamut-kit@0.6.544) (2025-09-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.543](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.542...@codecademy/gamut-kit@0.6.543) (2025-09-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.542](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.541...@codecademy/gamut-kit@0.6.542) (2025-09-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.541](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.540...@codecademy/gamut-kit@0.6.541) (2025-09-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.540](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.539...@codecademy/gamut-kit@0.6.540) (2025-09-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.539](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.538...@codecademy/gamut-kit@0.6.539) (2025-09-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.538](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.537...@codecademy/gamut-kit@0.6.538) (2025-08-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.537](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.536...@codecademy/gamut-kit@0.6.537) (2025-08-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.536](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.535...@codecademy/gamut-kit@0.6.536) (2025-08-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.535](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.534...@codecademy/gamut-kit@0.6.535) (2025-08-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.534](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.533...@codecademy/gamut-kit@0.6.534) (2025-08-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.533](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.532...@codecademy/gamut-kit@0.6.533) (2025-08-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.532](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.531...@codecademy/gamut-kit@0.6.532) (2025-08-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.531](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.530...@codecademy/gamut-kit@0.6.531) (2025-08-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.530](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.529...@codecademy/gamut-kit@0.6.530) (2025-08-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.529](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.528...@codecademy/gamut-kit@0.6.529) (2025-08-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.528](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.527...@codecademy/gamut-kit@0.6.528) (2025-07-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.527](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.526...@codecademy/gamut-kit@0.6.527) (2025-07-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.526](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.525...@codecademy/gamut-kit@0.6.526) (2025-07-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.525](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.524...@codecademy/gamut-kit@0.6.525) (2025-07-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.524](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.523...@codecademy/gamut-kit@0.6.524) (2025-07-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.523](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.522...@codecademy/gamut-kit@0.6.523) (2025-07-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.522](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.521...@codecademy/gamut-kit@0.6.522) (2025-07-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.521](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.520...@codecademy/gamut-kit@0.6.521) (2025-07-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.520](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.519...@codecademy/gamut-kit@0.6.520) (2025-07-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.519](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.518...@codecademy/gamut-kit@0.6.519) (2025-07-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.518](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.517...@codecademy/gamut-kit@0.6.518) (2025-07-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.517](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.516...@codecademy/gamut-kit@0.6.517) (2025-06-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.516](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.515...@codecademy/gamut-kit@0.6.516) (2025-06-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.515](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.514...@codecademy/gamut-kit@0.6.515) (2025-06-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.514](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.513...@codecademy/gamut-kit@0.6.514) (2025-06-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.513](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.512...@codecademy/gamut-kit@0.6.513) (2025-06-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.512](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.511...@codecademy/gamut-kit@0.6.512) (2025-06-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.511](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.510...@codecademy/gamut-kit@0.6.511) (2025-06-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.510](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.509...@codecademy/gamut-kit@0.6.510) (2025-06-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.509](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.508...@codecademy/gamut-kit@0.6.509) (2025-06-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.508](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.507...@codecademy/gamut-kit@0.6.508) (2025-05-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.507](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.506...@codecademy/gamut-kit@0.6.507) (2025-05-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.506](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.505...@codecademy/gamut-kit@0.6.506) (2025-05-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.505](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.504...@codecademy/gamut-kit@0.6.505) (2025-05-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.504](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.503...@codecademy/gamut-kit@0.6.504) (2025-05-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.503](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.502...@codecademy/gamut-kit@0.6.503) (2025-05-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.502](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.501...@codecademy/gamut-kit@0.6.502) (2025-05-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.501](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.500...@codecademy/gamut-kit@0.6.501) (2025-04-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.500](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.499...@codecademy/gamut-kit@0.6.500) (2025-04-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.499](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.498...@codecademy/gamut-kit@0.6.499) (2025-04-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.498](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.497...@codecademy/gamut-kit@0.6.498) (2025-04-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.497](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.496...@codecademy/gamut-kit@0.6.497) (2025-04-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.496](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.495...@codecademy/gamut-kit@0.6.496) (2025-04-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.495](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.494...@codecademy/gamut-kit@0.6.495) (2025-04-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.494](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.493...@codecademy/gamut-kit@0.6.494) (2025-04-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.493](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.492...@codecademy/gamut-kit@0.6.493) (2025-04-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.492](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.491...@codecademy/gamut-kit@0.6.492) (2025-04-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.491](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.490...@codecademy/gamut-kit@0.6.491) (2025-04-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.490](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.489...@codecademy/gamut-kit@0.6.490) (2025-04-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.489](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.488...@codecademy/gamut-kit@0.6.489) (2025-03-31)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.488](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.487...@codecademy/gamut-kit@0.6.488) (2025-03-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.487](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.486...@codecademy/gamut-kit@0.6.487) (2025-03-18)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.486](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.485...@codecademy/gamut-kit@0.6.486) (2025-03-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.485](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.484...@codecademy/gamut-kit@0.6.485) (2025-03-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.484](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.483...@codecademy/gamut-kit@0.6.484) (2025-03-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.483](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.482...@codecademy/gamut-kit@0.6.483) (2025-03-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.482](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.481...@codecademy/gamut-kit@0.6.482) (2025-03-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.481](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.480...@codecademy/gamut-kit@0.6.481) (2025-03-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.480](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.479...@codecademy/gamut-kit@0.6.480) (2025-02-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.479](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.478...@codecademy/gamut-kit@0.6.479) (2025-02-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.478](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.477...@codecademy/gamut-kit@0.6.478) (2025-02-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.477](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.476...@codecademy/gamut-kit@0.6.477) (2025-02-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.476](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.475...@codecademy/gamut-kit@0.6.476) (2025-02-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.475](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.474...@codecademy/gamut-kit@0.6.475) (2025-02-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.474](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.473...@codecademy/gamut-kit@0.6.474) (2025-02-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.473](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.472...@codecademy/gamut-kit@0.6.473) (2025-02-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.472](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.471...@codecademy/gamut-kit@0.6.472) (2025-02-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.471](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.470...@codecademy/gamut-kit@0.6.471) (2025-02-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.470](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.469...@codecademy/gamut-kit@0.6.470) (2025-02-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.469](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.468...@codecademy/gamut-kit@0.6.469) (2025-02-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.468](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.467...@codecademy/gamut-kit@0.6.468) (2025-02-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.467](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.466...@codecademy/gamut-kit@0.6.467) (2025-02-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.466](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.465...@codecademy/gamut-kit@0.6.466) (2025-01-31)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.465](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.464...@codecademy/gamut-kit@0.6.465) (2025-01-31)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.464](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.463...@codecademy/gamut-kit@0.6.464) (2025-01-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.463](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.462...@codecademy/gamut-kit@0.6.463) (2025-01-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.462](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.461...@codecademy/gamut-kit@0.6.462) (2025-01-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.461](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.460...@codecademy/gamut-kit@0.6.461) (2025-01-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.460](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.459...@codecademy/gamut-kit@0.6.460) (2025-01-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.459](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.458...@codecademy/gamut-kit@0.6.459) (2025-01-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.458](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.457...@codecademy/gamut-kit@0.6.458) (2025-01-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.457](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.456...@codecademy/gamut-kit@0.6.457) (2024-12-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.456](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.455...@codecademy/gamut-kit@0.6.456) (2024-12-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.455](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.454...@codecademy/gamut-kit@0.6.455) (2024-12-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.454](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.453...@codecademy/gamut-kit@0.6.454) (2024-11-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.453](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.452...@codecademy/gamut-kit@0.6.453) (2024-11-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.452](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.451...@codecademy/gamut-kit@0.6.452) (2024-11-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.451](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.450...@codecademy/gamut-kit@0.6.451) (2024-10-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.450](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.449...@codecademy/gamut-kit@0.6.450) (2024-10-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.449](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.448...@codecademy/gamut-kit@0.6.449) (2024-10-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.448](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.447...@codecademy/gamut-kit@0.6.448) (2024-10-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.447](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.446...@codecademy/gamut-kit@0.6.447) (2024-10-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.446](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.445...@codecademy/gamut-kit@0.6.446) (2024-10-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.445](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.444...@codecademy/gamut-kit@0.6.445) (2024-10-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.444](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.443...@codecademy/gamut-kit@0.6.444) (2024-10-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.443](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.442...@codecademy/gamut-kit@0.6.443) (2024-09-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.442](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.441...@codecademy/gamut-kit@0.6.442) (2024-09-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.441](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.440...@codecademy/gamut-kit@0.6.441) (2024-09-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.440](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.439...@codecademy/gamut-kit@0.6.440) (2024-09-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.439](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.438...@codecademy/gamut-kit@0.6.439) (2024-08-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.438](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.437...@codecademy/gamut-kit@0.6.438) (2024-08-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.437](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.436...@codecademy/gamut-kit@0.6.437) (2024-08-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.436](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.435...@codecademy/gamut-kit@0.6.436) (2024-08-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.435](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.434...@codecademy/gamut-kit@0.6.435) (2024-08-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.434](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.433...@codecademy/gamut-kit@0.6.434) (2024-08-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.433](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.432...@codecademy/gamut-kit@0.6.433) (2024-08-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.432](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.431...@codecademy/gamut-kit@0.6.432) (2024-08-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.431](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.430...@codecademy/gamut-kit@0.6.431) (2024-08-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.430](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.429...@codecademy/gamut-kit@0.6.430) (2024-07-31)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.429](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.428...@codecademy/gamut-kit@0.6.429) (2024-07-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.428](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.427...@codecademy/gamut-kit@0.6.428) (2024-07-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.427](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.426...@codecademy/gamut-kit@0.6.427) (2024-07-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.426](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.425...@codecademy/gamut-kit@0.6.426) (2024-07-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.425](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.424...@codecademy/gamut-kit@0.6.425) (2024-07-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.424](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.423...@codecademy/gamut-kit@0.6.424) (2024-07-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.423](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.422...@codecademy/gamut-kit@0.6.423) (2024-07-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.422](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.421...@codecademy/gamut-kit@0.6.422) (2024-07-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.421](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.420...@codecademy/gamut-kit@0.6.421) (2024-06-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.420](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.419...@codecademy/gamut-kit@0.6.420) (2024-06-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.419](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.418...@codecademy/gamut-kit@0.6.419) (2024-06-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.418](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.417...@codecademy/gamut-kit@0.6.418) (2024-06-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.417](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.416...@codecademy/gamut-kit@0.6.417) (2024-06-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.416](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.415...@codecademy/gamut-kit@0.6.416) (2024-06-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.415](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.414...@codecademy/gamut-kit@0.6.415) (2024-06-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.414](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.413...@codecademy/gamut-kit@0.6.414) (2024-06-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.413](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.412...@codecademy/gamut-kit@0.6.413) (2024-06-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.412](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.411...@codecademy/gamut-kit@0.6.412) (2024-06-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.411](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.410...@codecademy/gamut-kit@0.6.411) (2024-06-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.410](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.409...@codecademy/gamut-kit@0.6.410) (2024-05-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.409](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.408...@codecademy/gamut-kit@0.6.409) (2024-05-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.408](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.407...@codecademy/gamut-kit@0.6.408) (2024-05-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.407](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.406...@codecademy/gamut-kit@0.6.407) (2024-05-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.406](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.405...@codecademy/gamut-kit@0.6.406) (2024-05-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.405](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.404...@codecademy/gamut-kit@0.6.405) (2024-05-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.404](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.403...@codecademy/gamut-kit@0.6.404) (2024-05-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.403](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.402...@codecademy/gamut-kit@0.6.403) (2024-04-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.402](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.401...@codecademy/gamut-kit@0.6.402) (2024-04-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.401](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.400...@codecademy/gamut-kit@0.6.401) (2024-04-18)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.400](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.399...@codecademy/gamut-kit@0.6.400) (2024-04-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.399](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.398...@codecademy/gamut-kit@0.6.399) (2024-04-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.398](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.397...@codecademy/gamut-kit@0.6.398) (2024-04-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.397](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.396...@codecademy/gamut-kit@0.6.397) (2024-04-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.396](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.395...@codecademy/gamut-kit@0.6.396) (2024-04-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.395](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.394...@codecademy/gamut-kit@0.6.395) (2024-04-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.394](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.393...@codecademy/gamut-kit@0.6.394) (2024-04-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.393](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.392...@codecademy/gamut-kit@0.6.393) (2024-04-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.392](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.391...@codecademy/gamut-kit@0.6.392) (2024-04-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.391](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.390...@codecademy/gamut-kit@0.6.391) (2024-03-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.390](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.389...@codecademy/gamut-kit@0.6.390) (2024-03-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.389](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.388...@codecademy/gamut-kit@0.6.389) (2024-03-18)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.388](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.387...@codecademy/gamut-kit@0.6.388) (2024-03-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.387](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.386...@codecademy/gamut-kit@0.6.387) (2024-03-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.386](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.385...@codecademy/gamut-kit@0.6.386) (2024-03-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.385](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.384...@codecademy/gamut-kit@0.6.385) (2024-03-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.384](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.383...@codecademy/gamut-kit@0.6.384) (2024-02-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.383](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.382...@codecademy/gamut-kit@0.6.383) (2024-02-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.382](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.381...@codecademy/gamut-kit@0.6.382) (2024-02-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.381](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.380...@codecademy/gamut-kit@0.6.381) (2024-02-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.380](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.379...@codecademy/gamut-kit@0.6.380) (2024-02-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.379](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.378...@codecademy/gamut-kit@0.6.379) (2024-02-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.378](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.377...@codecademy/gamut-kit@0.6.378) (2024-02-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.377](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.376...@codecademy/gamut-kit@0.6.377) (2024-01-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.376](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.375...@codecademy/gamut-kit@0.6.376) (2024-01-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.375](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.374...@codecademy/gamut-kit@0.6.375) (2024-01-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.374](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.373...@codecademy/gamut-kit@0.6.374) (2024-01-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.373](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.372...@codecademy/gamut-kit@0.6.373) (2024-01-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.372](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.371...@codecademy/gamut-kit@0.6.372) (2023-12-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.371](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.370...@codecademy/gamut-kit@0.6.371) (2023-12-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.370](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.369...@codecademy/gamut-kit@0.6.370) (2023-11-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.369](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.368...@codecademy/gamut-kit@0.6.369) (2023-11-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.368](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.367...@codecademy/gamut-kit@0.6.368) (2023-11-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.367](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.366...@codecademy/gamut-kit@0.6.367) (2023-11-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.366](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.365...@codecademy/gamut-kit@0.6.366) (2023-11-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.365](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.364...@codecademy/gamut-kit@0.6.365) (2023-11-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.364](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.363...@codecademy/gamut-kit@0.6.364) (2023-11-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.363](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.362...@codecademy/gamut-kit@0.6.363) (2023-11-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.362](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.361...@codecademy/gamut-kit@0.6.362) (2023-11-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.361](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.360...@codecademy/gamut-kit@0.6.361) (2023-11-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.360](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.359...@codecademy/gamut-kit@0.6.360) (2023-10-31)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.359](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.358...@codecademy/gamut-kit@0.6.359) (2023-10-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.358](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.357...@codecademy/gamut-kit@0.6.358) (2023-10-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.357](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.356...@codecademy/gamut-kit@0.6.357) (2023-10-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.356](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.355...@codecademy/gamut-kit@0.6.356) (2023-10-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.355](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.354...@codecademy/gamut-kit@0.6.355) (2023-10-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.354](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.353...@codecademy/gamut-kit@0.6.354) (2023-10-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.353](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.352...@codecademy/gamut-kit@0.6.353) (2023-10-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.352](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.351...@codecademy/gamut-kit@0.6.352) (2023-10-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.351](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.350...@codecademy/gamut-kit@0.6.351) (2023-10-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.350](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.349...@codecademy/gamut-kit@0.6.350) (2023-09-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.349](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.348...@codecademy/gamut-kit@0.6.349) (2023-09-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.348](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.347...@codecademy/gamut-kit@0.6.348) (2023-09-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.347](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.346...@codecademy/gamut-kit@0.6.347) (2023-09-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.346](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.345...@codecademy/gamut-kit@0.6.346) (2023-09-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.345](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.344...@codecademy/gamut-kit@0.6.345) (2023-09-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.344](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.343...@codecademy/gamut-kit@0.6.344) (2023-09-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.343](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.342...@codecademy/gamut-kit@0.6.343) (2023-09-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.342](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.341...@codecademy/gamut-kit@0.6.342) (2023-09-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.341](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.340...@codecademy/gamut-kit@0.6.341) (2023-08-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.340](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.339...@codecademy/gamut-kit@0.6.340) (2023-08-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.339](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.338...@codecademy/gamut-kit@0.6.339) (2023-08-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.338](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.337...@codecademy/gamut-kit@0.6.338) (2023-08-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.337](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.336...@codecademy/gamut-kit@0.6.337) (2023-08-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.336](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.335...@codecademy/gamut-kit@0.6.336) (2023-07-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.335](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.334...@codecademy/gamut-kit@0.6.335) (2023-07-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.334](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.333...@codecademy/gamut-kit@0.6.334) (2023-07-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.333](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.332...@codecademy/gamut-kit@0.6.333) (2023-07-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.332](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.331...@codecademy/gamut-kit@0.6.332) (2023-07-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.331](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.330...@codecademy/gamut-kit@0.6.331) (2023-07-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.330](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.329...@codecademy/gamut-kit@0.6.330) (2023-07-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.329](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.328...@codecademy/gamut-kit@0.6.329) (2023-06-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.328](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.327...@codecademy/gamut-kit@0.6.328) (2023-06-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.327](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.326...@codecademy/gamut-kit@0.6.327) (2023-06-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.326](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.325...@codecademy/gamut-kit@0.6.326) (2023-06-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.325](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.324...@codecademy/gamut-kit@0.6.325) (2023-05-31)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.324](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.323...@codecademy/gamut-kit@0.6.324) (2023-05-31)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.323](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.322...@codecademy/gamut-kit@0.6.323) (2023-05-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.322](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.321...@codecademy/gamut-kit@0.6.322) (2023-05-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.321](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.320...@codecademy/gamut-kit@0.6.321) (2023-05-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.320](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.319...@codecademy/gamut-kit@0.6.320) (2023-05-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.319](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.318...@codecademy/gamut-kit@0.6.319) (2023-05-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.318](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.317...@codecademy/gamut-kit@0.6.318) (2023-05-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.317](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.316...@codecademy/gamut-kit@0.6.317) (2023-05-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.316](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.315...@codecademy/gamut-kit@0.6.316) (2023-05-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.315](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.314...@codecademy/gamut-kit@0.6.315) (2023-05-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.314](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.313...@codecademy/gamut-kit@0.6.314) (2023-05-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.313](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.312...@codecademy/gamut-kit@0.6.313) (2023-05-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.312](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.311...@codecademy/gamut-kit@0.6.312) (2023-05-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.311](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.310...@codecademy/gamut-kit@0.6.311) (2023-04-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.310](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.309...@codecademy/gamut-kit@0.6.310) (2023-04-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.309](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.308...@codecademy/gamut-kit@0.6.309) (2023-04-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.308](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.307...@codecademy/gamut-kit@0.6.308) (2023-04-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.307](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.306...@codecademy/gamut-kit@0.6.307) (2023-04-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.306](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.305...@codecademy/gamut-kit@0.6.306) (2023-04-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.305](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.304...@codecademy/gamut-kit@0.6.305) (2023-04-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.304](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.303...@codecademy/gamut-kit@0.6.304) (2023-04-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.303](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.302...@codecademy/gamut-kit@0.6.303) (2023-04-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.302](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.301...@codecademy/gamut-kit@0.6.302) (2023-04-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.301](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.300...@codecademy/gamut-kit@0.6.301) (2023-04-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.300](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.299...@codecademy/gamut-kit@0.6.300) (2023-03-31)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.299](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.298...@codecademy/gamut-kit@0.6.299) (2023-03-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.298](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.297...@codecademy/gamut-kit@0.6.298) (2023-03-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.297](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.296...@codecademy/gamut-kit@0.6.297) (2023-03-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.296](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.295...@codecademy/gamut-kit@0.6.296) (2023-03-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.295](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.294...@codecademy/gamut-kit@0.6.295) (2023-03-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.294](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.293...@codecademy/gamut-kit@0.6.294) (2023-03-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.293](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.292...@codecademy/gamut-kit@0.6.293) (2023-03-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.292](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.291...@codecademy/gamut-kit@0.6.292) (2023-03-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.291](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.290...@codecademy/gamut-kit@0.6.291) (2023-03-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.290](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.289...@codecademy/gamut-kit@0.6.290) (2023-03-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.289](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.288...@codecademy/gamut-kit@0.6.289) (2023-03-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.288](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.287...@codecademy/gamut-kit@0.6.288) (2023-03-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.287](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.286...@codecademy/gamut-kit@0.6.287) (2023-02-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.286](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.285...@codecademy/gamut-kit@0.6.286) (2023-02-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.285](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.284...@codecademy/gamut-kit@0.6.285) (2023-02-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.284](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.283...@codecademy/gamut-kit@0.6.284) (2023-02-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.283](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.282...@codecademy/gamut-kit@0.6.283) (2023-02-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.282](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.281...@codecademy/gamut-kit@0.6.282) (2023-02-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.281](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.280...@codecademy/gamut-kit@0.6.281) (2023-02-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.280](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.279...@codecademy/gamut-kit@0.6.280) (2023-02-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.279](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.278...@codecademy/gamut-kit@0.6.279) (2023-02-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.278](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.277...@codecademy/gamut-kit@0.6.278) (2023-02-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.277](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.276...@codecademy/gamut-kit@0.6.277) (2023-02-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.276](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.275...@codecademy/gamut-kit@0.6.276) (2023-02-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.275](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.274...@codecademy/gamut-kit@0.6.275) (2023-02-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.274](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.273...@codecademy/gamut-kit@0.6.274) (2023-02-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.273](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.272...@codecademy/gamut-kit@0.6.273) (2023-02-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.272](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.271...@codecademy/gamut-kit@0.6.272) (2023-02-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.271](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.270...@codecademy/gamut-kit@0.6.271) (2023-01-31)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.270](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.269...@codecademy/gamut-kit@0.6.270) (2023-01-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.269](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.268...@codecademy/gamut-kit@0.6.269) (2023-01-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.268](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.267...@codecademy/gamut-kit@0.6.268) (2023-01-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.267](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.266...@codecademy/gamut-kit@0.6.267) (2023-01-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.266](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.265...@codecademy/gamut-kit@0.6.266) (2023-01-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.265](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.264...@codecademy/gamut-kit@0.6.265) (2023-01-18)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.264](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.263...@codecademy/gamut-kit@0.6.264) (2023-01-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.263](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.262...@codecademy/gamut-kit@0.6.263) (2023-01-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.262](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.261...@codecademy/gamut-kit@0.6.262) (2023-01-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.261](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.260...@codecademy/gamut-kit@0.6.261) (2023-01-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.260](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.259...@codecademy/gamut-kit@0.6.260) (2023-01-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.259](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.258...@codecademy/gamut-kit@0.6.259) (2023-01-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.258](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.257...@codecademy/gamut-kit@0.6.258) (2022-12-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.257](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.256...@codecademy/gamut-kit@0.6.257) (2022-12-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.256](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.255...@codecademy/gamut-kit@0.6.256) (2022-12-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.255](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.254...@codecademy/gamut-kit@0.6.255) (2022-12-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.254](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.253...@codecademy/gamut-kit@0.6.254) (2022-12-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.253](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.252...@codecademy/gamut-kit@0.6.253) (2022-12-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.252](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.251...@codecademy/gamut-kit@0.6.252) (2022-12-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.251](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.250...@codecademy/gamut-kit@0.6.251) (2022-12-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.250](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.249...@codecademy/gamut-kit@0.6.250) (2022-12-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.249](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.248...@codecademy/gamut-kit@0.6.249) (2022-12-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.248](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.247...@codecademy/gamut-kit@0.6.248) (2022-12-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.247](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.246...@codecademy/gamut-kit@0.6.247) (2022-12-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.246](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.245...@codecademy/gamut-kit@0.6.246) (2022-12-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.245](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.244...@codecademy/gamut-kit@0.6.245) (2022-12-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.244](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.243...@codecademy/gamut-kit@0.6.244) (2022-12-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.243](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.242...@codecademy/gamut-kit@0.6.243) (2022-12-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.242](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.241...@codecademy/gamut-kit@0.6.242) (2022-12-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.241](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.240...@codecademy/gamut-kit@0.6.241) (2022-12-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.240](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.239...@codecademy/gamut-kit@0.6.240) (2022-11-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.239](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.238...@codecademy/gamut-kit@0.6.239) (2022-11-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.238](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.237...@codecademy/gamut-kit@0.6.238) (2022-11-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.237](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.236...@codecademy/gamut-kit@0.6.237) (2022-11-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.236](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.235...@codecademy/gamut-kit@0.6.236) (2022-11-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.235](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.234...@codecademy/gamut-kit@0.6.235) (2022-11-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.234](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.233...@codecademy/gamut-kit@0.6.234) (2022-11-18)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.233](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.232...@codecademy/gamut-kit@0.6.233) (2022-11-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.232](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.231...@codecademy/gamut-kit@0.6.232) (2022-11-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.231](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.230...@codecademy/gamut-kit@0.6.231) (2022-11-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.230](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.229...@codecademy/gamut-kit@0.6.230) (2022-11-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.229](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.228...@codecademy/gamut-kit@0.6.229) (2022-11-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.228](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.227...@codecademy/gamut-kit@0.6.228) (2022-11-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.227](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.226...@codecademy/gamut-kit@0.6.227) (2022-11-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.226](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.225...@codecademy/gamut-kit@0.6.226) (2022-11-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.225](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.224...@codecademy/gamut-kit@0.6.225) (2022-11-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.224](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.223...@codecademy/gamut-kit@0.6.224) (2022-11-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.223](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.222...@codecademy/gamut-kit@0.6.223) (2022-11-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.222](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.221...@codecademy/gamut-kit@0.6.222) (2022-11-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.221](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.220...@codecademy/gamut-kit@0.6.221) (2022-10-31)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.220](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.219...@codecademy/gamut-kit@0.6.220) (2022-10-31)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.219](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.218...@codecademy/gamut-kit@0.6.219) (2022-10-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.218](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.217...@codecademy/gamut-kit@0.6.218) (2022-10-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.217](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.216...@codecademy/gamut-kit@0.6.217) (2022-10-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.216](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.215...@codecademy/gamut-kit@0.6.216) (2022-10-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.215](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.214...@codecademy/gamut-kit@0.6.215) (2022-10-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.214](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.213...@codecademy/gamut-kit@0.6.214) (2022-10-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.213](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.212...@codecademy/gamut-kit@0.6.213) (2022-10-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.212](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.211...@codecademy/gamut-kit@0.6.212) (2022-10-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.211](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.210...@codecademy/gamut-kit@0.6.211) (2022-10-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.210](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.209...@codecademy/gamut-kit@0.6.210) (2022-10-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.209](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.208...@codecademy/gamut-kit@0.6.209) (2022-10-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.208](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.207...@codecademy/gamut-kit@0.6.208) (2022-10-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.207](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.206...@codecademy/gamut-kit@0.6.207) (2022-09-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.206](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.205...@codecademy/gamut-kit@0.6.206) (2022-09-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.205](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.204...@codecademy/gamut-kit@0.6.205) (2022-09-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.204](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.203...@codecademy/gamut-kit@0.6.204) (2022-09-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.203](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.202...@codecademy/gamut-kit@0.6.203) (2022-09-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.202](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.201...@codecademy/gamut-kit@0.6.202) (2022-09-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.201](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.200...@codecademy/gamut-kit@0.6.201) (2022-09-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.200](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.199...@codecademy/gamut-kit@0.6.200) (2022-09-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.199](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.198...@codecademy/gamut-kit@0.6.199) (2022-09-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.198](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.197...@codecademy/gamut-kit@0.6.198) (2022-09-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.197](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.196...@codecademy/gamut-kit@0.6.197) (2022-09-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.196](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.195...@codecademy/gamut-kit@0.6.196) (2022-09-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.195](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.194...@codecademy/gamut-kit@0.6.195) (2022-08-31)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.194](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.193...@codecademy/gamut-kit@0.6.194) (2022-08-31)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.193](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.192...@codecademy/gamut-kit@0.6.193) (2022-08-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.192](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.191...@codecademy/gamut-kit@0.6.192) (2022-08-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.191](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.190...@codecademy/gamut-kit@0.6.191) (2022-08-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.190](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.189...@codecademy/gamut-kit@0.6.190) (2022-08-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.189](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.188...@codecademy/gamut-kit@0.6.189) (2022-08-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.188](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.187...@codecademy/gamut-kit@0.6.188) (2022-08-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.187](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.186...@codecademy/gamut-kit@0.6.187) (2022-08-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.186](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.185...@codecademy/gamut-kit@0.6.186) (2022-08-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.185](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.184...@codecademy/gamut-kit@0.6.185) (2022-08-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.184](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.183...@codecademy/gamut-kit@0.6.184) (2022-08-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.183](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.182...@codecademy/gamut-kit@0.6.183) (2022-08-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.182](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.181...@codecademy/gamut-kit@0.6.182) (2022-08-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.181](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.180...@codecademy/gamut-kit@0.6.181) (2022-08-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.180](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.179...@codecademy/gamut-kit@0.6.180) (2022-08-18)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.179](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.178...@codecademy/gamut-kit@0.6.179) (2022-08-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.178](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.177...@codecademy/gamut-kit@0.6.178) (2022-08-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.177](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.176...@codecademy/gamut-kit@0.6.177) (2022-08-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.176](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.175...@codecademy/gamut-kit@0.6.176) (2022-08-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.175](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.174...@codecademy/gamut-kit@0.6.175) (2022-08-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.174](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.173...@codecademy/gamut-kit@0.6.174) (2022-08-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.173](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.172...@codecademy/gamut-kit@0.6.173) (2022-08-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.172](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.171...@codecademy/gamut-kit@0.6.172) (2022-08-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.171](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.170...@codecademy/gamut-kit@0.6.171) (2022-08-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.170](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.169...@codecademy/gamut-kit@0.6.170) (2022-08-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.169](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.168...@codecademy/gamut-kit@0.6.169) (2022-08-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.168](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.167...@codecademy/gamut-kit@0.6.168) (2022-07-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.167](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.166...@codecademy/gamut-kit@0.6.167) (2022-07-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.166](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.165...@codecademy/gamut-kit@0.6.166) (2022-07-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.165](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.164...@codecademy/gamut-kit@0.6.165) (2022-07-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.164](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.163...@codecademy/gamut-kit@0.6.164) (2022-07-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.163](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.162...@codecademy/gamut-kit@0.6.163) (2022-07-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.162](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.161...@codecademy/gamut-kit@0.6.162) (2022-07-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.161](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.160...@codecademy/gamut-kit@0.6.161) (2022-07-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.160](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.159...@codecademy/gamut-kit@0.6.160) (2022-07-18)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.159](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.158...@codecademy/gamut-kit@0.6.159) (2022-07-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.158](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.157...@codecademy/gamut-kit@0.6.158) (2022-07-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.157](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.156...@codecademy/gamut-kit@0.6.157) (2022-07-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.156](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.155...@codecademy/gamut-kit@0.6.156) (2022-07-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.155](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.154...@codecademy/gamut-kit@0.6.155) (2022-07-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.154](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.153...@codecademy/gamut-kit@0.6.154) (2022-07-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.153](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.152...@codecademy/gamut-kit@0.6.153) (2022-07-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.152](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.151...@codecademy/gamut-kit@0.6.152) (2022-06-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.151](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.150...@codecademy/gamut-kit@0.6.151) (2022-06-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.150](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.149...@codecademy/gamut-kit@0.6.150) (2022-06-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.149](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.148...@codecademy/gamut-kit@0.6.149) (2022-06-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.148](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.147...@codecademy/gamut-kit@0.6.148) (2022-06-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.147](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.146...@codecademy/gamut-kit@0.6.147) (2022-06-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.146](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.145...@codecademy/gamut-kit@0.6.146) (2022-06-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.145](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.144...@codecademy/gamut-kit@0.6.145) (2022-06-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.144](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.143...@codecademy/gamut-kit@0.6.144) (2022-06-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.143](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.142...@codecademy/gamut-kit@0.6.143) (2022-06-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.142](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.141...@codecademy/gamut-kit@0.6.142) (2022-06-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.141](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.140...@codecademy/gamut-kit@0.6.141) (2022-06-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.140](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.139...@codecademy/gamut-kit@0.6.140) (2022-06-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.139](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.138...@codecademy/gamut-kit@0.6.139) (2022-06-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.138](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.137...@codecademy/gamut-kit@0.6.138) (2022-06-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.137](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.136...@codecademy/gamut-kit@0.6.137) (2022-06-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.136](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.135...@codecademy/gamut-kit@0.6.136) (2022-06-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.135](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.134...@codecademy/gamut-kit@0.6.135) (2022-06-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.134](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.133...@codecademy/gamut-kit@0.6.134) (2022-06-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.133](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.132...@codecademy/gamut-kit@0.6.133) (2022-06-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.132](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.131...@codecademy/gamut-kit@0.6.132) (2022-06-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.131](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.130...@codecademy/gamut-kit@0.6.131) (2022-05-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.130](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.129...@codecademy/gamut-kit@0.6.130) (2022-05-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.129](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.128...@codecademy/gamut-kit@0.6.129) (2022-05-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.128](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.127...@codecademy/gamut-kit@0.6.128) (2022-05-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.127](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.126...@codecademy/gamut-kit@0.6.127) (2022-05-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.126](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.125...@codecademy/gamut-kit@0.6.126) (2022-05-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.125](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.124...@codecademy/gamut-kit@0.6.125) (2022-05-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.124](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.123...@codecademy/gamut-kit@0.6.124) (2022-05-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.123](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.122...@codecademy/gamut-kit@0.6.123) (2022-05-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.122](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.121...@codecademy/gamut-kit@0.6.122) (2022-05-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.121](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.120...@codecademy/gamut-kit@0.6.121) (2022-05-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.120](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.119...@codecademy/gamut-kit@0.6.120) (2022-05-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.119](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.118...@codecademy/gamut-kit@0.6.119) (2022-05-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.118](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.117...@codecademy/gamut-kit@0.6.118) (2022-05-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.117](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.116...@codecademy/gamut-kit@0.6.117) (2022-04-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.116](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.115...@codecademy/gamut-kit@0.6.116) (2022-04-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.115](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.114...@codecademy/gamut-kit@0.6.115) (2022-04-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.114](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.113...@codecademy/gamut-kit@0.6.114) (2022-04-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.113](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.112...@codecademy/gamut-kit@0.6.113) (2022-04-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.112](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.111...@codecademy/gamut-kit@0.6.112) (2022-04-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.111](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.110...@codecademy/gamut-kit@0.6.111) (2022-04-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.110](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.109...@codecademy/gamut-kit@0.6.110) (2022-04-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.109](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.108...@codecademy/gamut-kit@0.6.109) (2022-04-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.108](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.107...@codecademy/gamut-kit@0.6.108) (2022-04-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.107](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.106...@codecademy/gamut-kit@0.6.107) (2022-04-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.106](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.105...@codecademy/gamut-kit@0.6.106) (2022-04-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.105](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.104...@codecademy/gamut-kit@0.6.105) (2022-04-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.104](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.103...@codecademy/gamut-kit@0.6.104) (2022-04-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.103](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.102...@codecademy/gamut-kit@0.6.103) (2022-04-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.102](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.101...@codecademy/gamut-kit@0.6.102) (2022-04-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.101](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.100...@codecademy/gamut-kit@0.6.101) (2022-04-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.100](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.99...@codecademy/gamut-kit@0.6.100) (2022-04-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.99](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.98...@codecademy/gamut-kit@0.6.99) (2022-04-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.98](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.97...@codecademy/gamut-kit@0.6.98) (2022-04-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.97](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.96...@codecademy/gamut-kit@0.6.97) (2022-04-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.96](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.95...@codecademy/gamut-kit@0.6.96) (2022-04-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.95](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.94...@codecademy/gamut-kit@0.6.95) (2022-04-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.94](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.93...@codecademy/gamut-kit@0.6.94) (2022-04-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.93](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.92...@codecademy/gamut-kit@0.6.93) (2022-04-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.92](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.91...@codecademy/gamut-kit@0.6.92) (2022-03-31)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.91](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.90...@codecademy/gamut-kit@0.6.91) (2022-03-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.90](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.89...@codecademy/gamut-kit@0.6.90) (2022-03-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.89](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.88...@codecademy/gamut-kit@0.6.89) (2022-03-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.88](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.87...@codecademy/gamut-kit@0.6.88) (2022-03-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.87](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.86...@codecademy/gamut-kit@0.6.87) (2022-03-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.86](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.85...@codecademy/gamut-kit@0.6.86) (2022-03-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.85](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.84...@codecademy/gamut-kit@0.6.85) (2022-03-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.84](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.83...@codecademy/gamut-kit@0.6.84) (2022-03-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.83](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.82...@codecademy/gamut-kit@0.6.83) (2022-03-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.82](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.81...@codecademy/gamut-kit@0.6.82) (2022-03-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.81](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.80...@codecademy/gamut-kit@0.6.81) (2022-03-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.80](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.79...@codecademy/gamut-kit@0.6.80) (2022-03-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.79](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.78...@codecademy/gamut-kit@0.6.79) (2022-03-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.78](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.77...@codecademy/gamut-kit@0.6.78) (2022-03-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.77](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.76...@codecademy/gamut-kit@0.6.77) (2022-03-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.76](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.75...@codecademy/gamut-kit@0.6.76) (2022-03-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.75](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.74...@codecademy/gamut-kit@0.6.75) (2022-03-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.74](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.73...@codecademy/gamut-kit@0.6.74) (2022-03-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.73](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.72...@codecademy/gamut-kit@0.6.73) (2022-03-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.72](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.71...@codecademy/gamut-kit@0.6.72) (2022-03-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.71](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.70...@codecademy/gamut-kit@0.6.71) (2022-03-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.70](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.69...@codecademy/gamut-kit@0.6.70) (2022-03-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.69](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.68...@codecademy/gamut-kit@0.6.69) (2022-03-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.68](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.67...@codecademy/gamut-kit@0.6.68) (2022-03-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.67](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.66...@codecademy/gamut-kit@0.6.67) (2022-02-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.66](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.65...@codecademy/gamut-kit@0.6.66) (2022-02-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.65](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.64...@codecademy/gamut-kit@0.6.65) (2022-02-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.64](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.63...@codecademy/gamut-kit@0.6.64) (2022-02-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.63](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.62...@codecademy/gamut-kit@0.6.63) (2022-02-18)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.62](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.61...@codecademy/gamut-kit@0.6.62) (2022-02-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.61](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.60...@codecademy/gamut-kit@0.6.61) (2022-02-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.60](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.59...@codecademy/gamut-kit@0.6.60) (2022-02-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.59](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.58...@codecademy/gamut-kit@0.6.59) (2022-02-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.58](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.57...@codecademy/gamut-kit@0.6.58) (2022-02-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.57](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.56...@codecademy/gamut-kit@0.6.57) (2022-02-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.56](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.55...@codecademy/gamut-kit@0.6.56) (2022-02-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.55](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.54...@codecademy/gamut-kit@0.6.55) (2022-02-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.54](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.53...@codecademy/gamut-kit@0.6.54) (2022-02-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.53](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.52...@codecademy/gamut-kit@0.6.53) (2022-02-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.52](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.51...@codecademy/gamut-kit@0.6.52) (2022-02-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.51](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.50...@codecademy/gamut-kit@0.6.51) (2022-01-31)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.50](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.49...@codecademy/gamut-kit@0.6.50) (2022-01-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.49](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.48...@codecademy/gamut-kit@0.6.49) (2022-01-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.48](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.47...@codecademy/gamut-kit@0.6.48) (2022-01-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.47](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.46...@codecademy/gamut-kit@0.6.47) (2022-01-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.46](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.45...@codecademy/gamut-kit@0.6.46) (2022-01-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.45](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.44...@codecademy/gamut-kit@0.6.45) (2022-01-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.44](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.43...@codecademy/gamut-kit@0.6.44) (2022-01-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.43](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.42...@codecademy/gamut-kit@0.6.43) (2022-01-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.42](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.41...@codecademy/gamut-kit@0.6.42) (2022-01-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.41](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.40...@codecademy/gamut-kit@0.6.41) (2022-01-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.40](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.39...@codecademy/gamut-kit@0.6.40) (2022-01-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.39](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.38...@codecademy/gamut-kit@0.6.39) (2022-01-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.38](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.37...@codecademy/gamut-kit@0.6.38) (2022-01-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.37](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.36...@codecademy/gamut-kit@0.6.37) (2021-12-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.36](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.35...@codecademy/gamut-kit@0.6.36) (2021-12-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.35](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.34...@codecademy/gamut-kit@0.6.35) (2021-12-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.34](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.33...@codecademy/gamut-kit@0.6.34) (2021-12-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.33](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.32...@codecademy/gamut-kit@0.6.33) (2021-12-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.32](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.31...@codecademy/gamut-kit@0.6.32) (2021-12-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.31](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.30...@codecademy/gamut-kit@0.6.31) (2021-12-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.30](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.29...@codecademy/gamut-kit@0.6.30) (2021-12-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.29](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.28...@codecademy/gamut-kit@0.6.29) (2021-12-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.28](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.27...@codecademy/gamut-kit@0.6.28) (2021-12-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.27](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.26...@codecademy/gamut-kit@0.6.27) (2021-12-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.26](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.25...@codecademy/gamut-kit@0.6.26) (2021-12-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.25](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.24...@codecademy/gamut-kit@0.6.25) (2021-12-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.24](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.23...@codecademy/gamut-kit@0.6.24) (2021-12-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.23](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.22...@codecademy/gamut-kit@0.6.23) (2021-11-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.22](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.21...@codecademy/gamut-kit@0.6.22) (2021-11-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.21](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.20...@codecademy/gamut-kit@0.6.21) (2021-11-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.20](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.19...@codecademy/gamut-kit@0.6.20) (2021-11-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.19](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.18...@codecademy/gamut-kit@0.6.19) (2021-11-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.18](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.17...@codecademy/gamut-kit@0.6.18) (2021-11-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.17](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.16...@codecademy/gamut-kit@0.6.17) (2021-11-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.16](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.15...@codecademy/gamut-kit@0.6.16) (2021-11-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.15](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.14...@codecademy/gamut-kit@0.6.15) (2021-11-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.14](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.13...@codecademy/gamut-kit@0.6.14) (2021-11-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.13](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.12...@codecademy/gamut-kit@0.6.13) (2021-11-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.12](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.11...@codecademy/gamut-kit@0.6.12) (2021-11-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.11](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.10...@codecademy/gamut-kit@0.6.11) (2021-11-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.9...@codecademy/gamut-kit@0.6.10) (2021-11-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.8...@codecademy/gamut-kit@0.6.9) (2021-11-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.7...@codecademy/gamut-kit@0.6.8) (2021-11-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.6...@codecademy/gamut-kit@0.6.7) (2021-11-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.5...@codecademy/gamut-kit@0.6.6) (2021-11-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.4...@codecademy/gamut-kit@0.6.5) (2021-11-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.3...@codecademy/gamut-kit@0.6.4) (2021-10-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.2...@codecademy/gamut-kit@0.6.3) (2021-10-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.1...@codecademy/gamut-kit@0.6.2) (2021-10-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.6.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.6.0...@codecademy/gamut-kit@0.6.1) (2021-10-27)

**Note:** Version bump only for package @codecademy/gamut-kit

## 0.6.0 (2021-10-26)

### ⚠ BREAKING CHANGES

- Update dependencies to latest
- Create Gamut-kit

### Features

- **Patterns:** Add SVGR build process and SVGO settings ([e8433ce](https://github.com/Codecademy/gamut/commit/e8433ceace8b617fcaa45f13a11ce1367cff0e0b))
- Migrate final gamut-system docs + functions to variance [WEB-1413] ([f966933](https://github.com/Codecademy/gamut/commit/f966933ac814d228072e781ee2a3d75a33190a85))
- **Variance:** Initial Props and Refactor Tests [WEB-1390] ([9f29489](https://github.com/Codecademy/gamut/commit/9f294894b49915ea0504749ecdca7e62d46d475e))
- Create Gamut-kit ([6e6fff4](https://github.com/Codecademy/gamut/commit/6e6fff4a52ee08939beaa24bd0be95f1f02589a6))

### Bug Fixes

- added component-test-setup to gamut-kit ([#1610](https://github.com/Codecademy/gamut/issues/1610)) ([3a723ce](https://github.com/Codecademy/gamut/commit/3a723ce78070ebef5360bf013b859eda695ab0c2))
- Update dependencies to latest ([659ed94](https://github.com/Codecademy/gamut/commit/659ed94d7f905ccbc499b23f819cd87c7922a0f9))

### [0.5.125](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.124...@codecademy/gamut-kit@0.5.125) (2021-10-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.124](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.123...@codecademy/gamut-kit@0.5.124) (2021-10-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.123](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.122...@codecademy/gamut-kit@0.5.123) (2021-10-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.122](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.121...@codecademy/gamut-kit@0.5.122) (2021-10-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.121](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.120...@codecademy/gamut-kit@0.5.121) (2021-10-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.120](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.119...@codecademy/gamut-kit@0.5.120) (2021-10-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.119](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.118...@codecademy/gamut-kit@0.5.119) (2021-10-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.118](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.117...@codecademy/gamut-kit@0.5.118) (2021-10-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.117](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.116...@codecademy/gamut-kit@0.5.117) (2021-10-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.116](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.115...@codecademy/gamut-kit@0.5.116) (2021-10-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.115](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.114...@codecademy/gamut-kit@0.5.115) (2021-10-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.114](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.113...@codecademy/gamut-kit@0.5.114) (2021-10-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.113](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.112...@codecademy/gamut-kit@0.5.113) (2021-10-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.112](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.111...@codecademy/gamut-kit@0.5.112) (2021-10-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.111](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.110...@codecademy/gamut-kit@0.5.111) (2021-10-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.110](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.109...@codecademy/gamut-kit@0.5.110) (2021-10-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.109](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.108...@codecademy/gamut-kit@0.5.109) (2021-10-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.108](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.107...@codecademy/gamut-kit@0.5.108) (2021-10-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.107](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.106...@codecademy/gamut-kit@0.5.107) (2021-10-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.106](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.105...@codecademy/gamut-kit@0.5.106) (2021-10-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.105](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.104...@codecademy/gamut-kit@0.5.105) (2021-10-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.104](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.103...@codecademy/gamut-kit@0.5.104) (2021-10-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.103](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.102...@codecademy/gamut-kit@0.5.103) (2021-10-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.102](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.101...@codecademy/gamut-kit@0.5.102) (2021-10-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.101](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.100...@codecademy/gamut-kit@0.5.101) (2021-10-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.100](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.99...@codecademy/gamut-kit@0.5.100) (2021-10-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.99](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.98...@codecademy/gamut-kit@0.5.99) (2021-10-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.98](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.97...@codecademy/gamut-kit@0.5.98) (2021-09-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.97](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.96...@codecademy/gamut-kit@0.5.97) (2021-09-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.96](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.95...@codecademy/gamut-kit@0.5.96) (2021-09-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.95](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.94...@codecademy/gamut-kit@0.5.95) (2021-09-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.94](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.93...@codecademy/gamut-kit@0.5.94) (2021-09-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.93](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.92...@codecademy/gamut-kit@0.5.93) (2021-09-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.92](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.91...@codecademy/gamut-kit@0.5.92) (2021-09-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.91](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.90...@codecademy/gamut-kit@0.5.91) (2021-09-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.90](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.89...@codecademy/gamut-kit@0.5.90) (2021-09-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.89](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.88...@codecademy/gamut-kit@0.5.89) (2021-09-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.88](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.87...@codecademy/gamut-kit@0.5.88) (2021-09-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.87](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.86...@codecademy/gamut-kit@0.5.87) (2021-09-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.86](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.85...@codecademy/gamut-kit@0.5.86) (2021-09-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.85](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.84...@codecademy/gamut-kit@0.5.85) (2021-09-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.84](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.83...@codecademy/gamut-kit@0.5.84) (2021-09-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.83](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.82...@codecademy/gamut-kit@0.5.83) (2021-09-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.82](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.81...@codecademy/gamut-kit@0.5.82) (2021-09-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.81](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.80...@codecademy/gamut-kit@0.5.81) (2021-09-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.80](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.79...@codecademy/gamut-kit@0.5.80) (2021-09-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.79](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.78...@codecademy/gamut-kit@0.5.79) (2021-09-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.78](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.77...@codecademy/gamut-kit@0.5.78) (2021-09-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.77](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.76...@codecademy/gamut-kit@0.5.77) (2021-09-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.76](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.75...@codecademy/gamut-kit@0.5.76) (2021-09-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.75](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.74...@codecademy/gamut-kit@0.5.75) (2021-09-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.74](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.73...@codecademy/gamut-kit@0.5.74) (2021-09-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.73](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.72...@codecademy/gamut-kit@0.5.73) (2021-09-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.72](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.71...@codecademy/gamut-kit@0.5.72) (2021-09-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.71](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.70...@codecademy/gamut-kit@0.5.71) (2021-09-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.70](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.69...@codecademy/gamut-kit@0.5.70) (2021-09-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.69](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.68...@codecademy/gamut-kit@0.5.69) (2021-09-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.68](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.67...@codecademy/gamut-kit@0.5.68) (2021-09-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.67](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.66...@codecademy/gamut-kit@0.5.67) (2021-09-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.66](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.65...@codecademy/gamut-kit@0.5.66) (2021-09-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.65](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.64...@codecademy/gamut-kit@0.5.65) (2021-09-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.64](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.63...@codecademy/gamut-kit@0.5.64) (2021-09-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.63](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.62...@codecademy/gamut-kit@0.5.63) (2021-09-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.62](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.61...@codecademy/gamut-kit@0.5.62) (2021-09-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.61](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.60...@codecademy/gamut-kit@0.5.61) (2021-09-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.60](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.59...@codecademy/gamut-kit@0.5.60) (2021-09-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.59](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.58...@codecademy/gamut-kit@0.5.59) (2021-09-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.58](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.57...@codecademy/gamut-kit@0.5.58) (2021-09-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.57](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.56...@codecademy/gamut-kit@0.5.57) (2021-09-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.56](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.55...@codecademy/gamut-kit@0.5.56) (2021-09-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.55](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.54...@codecademy/gamut-kit@0.5.55) (2021-09-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.54](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.53...@codecademy/gamut-kit@0.5.54) (2021-09-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.53](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.52...@codecademy/gamut-kit@0.5.53) (2021-09-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.52](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.51...@codecademy/gamut-kit@0.5.52) (2021-08-31)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.51](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.50...@codecademy/gamut-kit@0.5.51) (2021-08-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.50](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.49...@codecademy/gamut-kit@0.5.50) (2021-08-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.49](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.48...@codecademy/gamut-kit@0.5.49) (2021-08-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.48](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.47...@codecademy/gamut-kit@0.5.48) (2021-08-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.47](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.46...@codecademy/gamut-kit@0.5.47) (2021-08-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.46](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.45...@codecademy/gamut-kit@0.5.46) (2021-08-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.45](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.44...@codecademy/gamut-kit@0.5.45) (2021-08-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.44](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.43...@codecademy/gamut-kit@0.5.44) (2021-08-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.43](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.42...@codecademy/gamut-kit@0.5.43) (2021-08-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.42](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.41...@codecademy/gamut-kit@0.5.42) (2021-08-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.41](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.40...@codecademy/gamut-kit@0.5.41) (2021-08-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.40](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.39...@codecademy/gamut-kit@0.5.40) (2021-08-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.39](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.38...@codecademy/gamut-kit@0.5.39) (2021-08-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.38](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.37...@codecademy/gamut-kit@0.5.38) (2021-08-18)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.37](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.36...@codecademy/gamut-kit@0.5.37) (2021-08-18)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.36](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.35...@codecademy/gamut-kit@0.5.36) (2021-08-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.35](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.34...@codecademy/gamut-kit@0.5.35) (2021-08-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.34](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.33...@codecademy/gamut-kit@0.5.34) (2021-08-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.33](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.32...@codecademy/gamut-kit@0.5.33) (2021-08-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.32](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.31...@codecademy/gamut-kit@0.5.32) (2021-08-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.31](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.30...@codecademy/gamut-kit@0.5.31) (2021-08-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.30](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.29...@codecademy/gamut-kit@0.5.30) (2021-08-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.29](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.28...@codecademy/gamut-kit@0.5.29) (2021-08-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.28](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.27...@codecademy/gamut-kit@0.5.28) (2021-08-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.27](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.26...@codecademy/gamut-kit@0.5.27) (2021-08-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.26](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.25...@codecademy/gamut-kit@0.5.26) (2021-08-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.25](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.24...@codecademy/gamut-kit@0.5.25) (2021-08-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.24](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.23...@codecademy/gamut-kit@0.5.24) (2021-08-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.23](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.22...@codecademy/gamut-kit@0.5.23) (2021-08-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.22](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.21...@codecademy/gamut-kit@0.5.22) (2021-08-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.21](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.20...@codecademy/gamut-kit@0.5.21) (2021-08-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.20](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.19...@codecademy/gamut-kit@0.5.20) (2021-08-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.19](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.18...@codecademy/gamut-kit@0.5.19) (2021-08-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.18](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.17...@codecademy/gamut-kit@0.5.18) (2021-08-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.17](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.16...@codecademy/gamut-kit@0.5.17) (2021-08-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.16](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.15...@codecademy/gamut-kit@0.5.16) (2021-08-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.15](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.14...@codecademy/gamut-kit@0.5.15) (2021-08-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.14](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.13...@codecademy/gamut-kit@0.5.14) (2021-08-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.13](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.12...@codecademy/gamut-kit@0.5.13) (2021-08-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.12](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.11...@codecademy/gamut-kit@0.5.12) (2021-08-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.11](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.10...@codecademy/gamut-kit@0.5.11) (2021-08-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.9...@codecademy/gamut-kit@0.5.10) (2021-08-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.8...@codecademy/gamut-kit@0.5.9) (2021-08-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.7...@codecademy/gamut-kit@0.5.8) (2021-08-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.6...@codecademy/gamut-kit@0.5.7) (2021-08-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.5...@codecademy/gamut-kit@0.5.6) (2021-08-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.4...@codecademy/gamut-kit@0.5.5) (2021-08-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.3...@codecademy/gamut-kit@0.5.4) (2021-07-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.2...@codecademy/gamut-kit@0.5.3) (2021-07-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.1...@codecademy/gamut-kit@0.5.2) (2021-07-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.5.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.5.0...@codecademy/gamut-kit@0.5.1) (2021-07-27)

**Note:** Version bump only for package @codecademy/gamut-kit

## [0.5.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.73...@codecademy/gamut-kit@0.5.0) (2021-07-27)

### Features

- **Patterns:** Add SVGR build process and SVGO settings ([56e50ff](https://github.com/Codecademy/gamut/commit/56e50ffe021102b84a7f9e5d7bb33ea6de890994))

### [0.4.73](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.72...@codecademy/gamut-kit@0.4.73) (2021-07-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.72](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.71...@codecademy/gamut-kit@0.4.72) (2021-07-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.71](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.70...@codecademy/gamut-kit@0.4.71) (2021-07-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.70](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.69...@codecademy/gamut-kit@0.4.70) (2021-07-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.69](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.68...@codecademy/gamut-kit@0.4.69) (2021-07-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.68](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.67...@codecademy/gamut-kit@0.4.68) (2021-07-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.67](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.66...@codecademy/gamut-kit@0.4.67) (2021-07-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.66](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.65...@codecademy/gamut-kit@0.4.66) (2021-07-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.65](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.64...@codecademy/gamut-kit@0.4.65) (2021-07-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.64](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.63...@codecademy/gamut-kit@0.4.64) (2021-07-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.63](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.62...@codecademy/gamut-kit@0.4.63) (2021-07-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.62](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.61...@codecademy/gamut-kit@0.4.62) (2021-07-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.61](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.60...@codecademy/gamut-kit@0.4.61) (2021-07-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.60](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.59...@codecademy/gamut-kit@0.4.60) (2021-07-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.59](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.58...@codecademy/gamut-kit@0.4.59) (2021-07-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.58](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.57...@codecademy/gamut-kit@0.4.58) (2021-06-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.57](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.56...@codecademy/gamut-kit@0.4.57) (2021-06-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.56](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.55...@codecademy/gamut-kit@0.4.56) (2021-06-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.55](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.54...@codecademy/gamut-kit@0.4.55) (2021-06-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.54](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.53...@codecademy/gamut-kit@0.4.54) (2021-06-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.53](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.52...@codecademy/gamut-kit@0.4.53) (2021-06-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.52](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.51...@codecademy/gamut-kit@0.4.52) (2021-06-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.51](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.50...@codecademy/gamut-kit@0.4.51) (2021-06-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.50](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.49...@codecademy/gamut-kit@0.4.50) (2021-06-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.49](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.48...@codecademy/gamut-kit@0.4.49) (2021-06-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.48](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.47...@codecademy/gamut-kit@0.4.48) (2021-06-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.47](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.46...@codecademy/gamut-kit@0.4.47) (2021-06-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.46](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.45...@codecademy/gamut-kit@0.4.46) (2021-06-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.45](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.44...@codecademy/gamut-kit@0.4.45) (2021-06-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.44](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.43...@codecademy/gamut-kit@0.4.44) (2021-06-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.43](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.42...@codecademy/gamut-kit@0.4.43) (2021-06-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.42](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.41...@codecademy/gamut-kit@0.4.42) (2021-06-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.41](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.40...@codecademy/gamut-kit@0.4.41) (2021-06-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.40](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.39...@codecademy/gamut-kit@0.4.40) (2021-06-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.39](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.38...@codecademy/gamut-kit@0.4.39) (2021-06-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.38](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.37...@codecademy/gamut-kit@0.4.38) (2021-06-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.37](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.36...@codecademy/gamut-kit@0.4.37) (2021-06-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.36](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.35...@codecademy/gamut-kit@0.4.36) (2021-06-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.35](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.34...@codecademy/gamut-kit@0.4.35) (2021-06-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.34](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.33...@codecademy/gamut-kit@0.4.34) (2021-06-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.33](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.32...@codecademy/gamut-kit@0.4.33) (2021-06-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.32](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.31...@codecademy/gamut-kit@0.4.32) (2021-06-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.31](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.30...@codecademy/gamut-kit@0.4.31) (2021-06-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.30](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.29...@codecademy/gamut-kit@0.4.30) (2021-06-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.29](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.28...@codecademy/gamut-kit@0.4.29) (2021-06-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.28](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.27...@codecademy/gamut-kit@0.4.28) (2021-06-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.27](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.26...@codecademy/gamut-kit@0.4.27) (2021-06-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.26](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.25...@codecademy/gamut-kit@0.4.26) (2021-06-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.25](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.24...@codecademy/gamut-kit@0.4.25) (2021-06-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.24](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.23...@codecademy/gamut-kit@0.4.24) (2021-06-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.23](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.22...@codecademy/gamut-kit@0.4.23) (2021-06-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.22](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.21...@codecademy/gamut-kit@0.4.22) (2021-06-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.21](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.20...@codecademy/gamut-kit@0.4.21) (2021-06-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.20](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.19...@codecademy/gamut-kit@0.4.20) (2021-06-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.19](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.18...@codecademy/gamut-kit@0.4.19) (2021-06-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.18](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.17...@codecademy/gamut-kit@0.4.18) (2021-06-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.17](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.16...@codecademy/gamut-kit@0.4.17) (2021-06-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.16](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.15...@codecademy/gamut-kit@0.4.16) (2021-06-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.15](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.14...@codecademy/gamut-kit@0.4.15) (2021-06-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.14](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.13...@codecademy/gamut-kit@0.4.14) (2021-06-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.13](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.12...@codecademy/gamut-kit@0.4.13) (2021-06-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.12](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.11...@codecademy/gamut-kit@0.4.12) (2021-06-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.11](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.10...@codecademy/gamut-kit@0.4.11) (2021-06-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.9...@codecademy/gamut-kit@0.4.10) (2021-06-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.8...@codecademy/gamut-kit@0.4.9) (2021-06-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.7...@codecademy/gamut-kit@0.4.8) (2021-06-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.6...@codecademy/gamut-kit@0.4.7) (2021-06-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.5...@codecademy/gamut-kit@0.4.6) (2021-06-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.4...@codecademy/gamut-kit@0.4.5) (2021-06-02)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.3...@codecademy/gamut-kit@0.4.4) (2021-05-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.2...@codecademy/gamut-kit@0.4.3) (2021-05-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.1...@codecademy/gamut-kit@0.4.2) (2021-05-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.4.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.4.0...@codecademy/gamut-kit@0.4.1) (2021-05-28)

**Note:** Version bump only for package @codecademy/gamut-kit

## [0.4.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.119...@codecademy/gamut-kit@0.4.0) (2021-05-27)

### Features

- Migrate final gamut-system docs + functions to variance [WEB-1413] ([67c8651](https://github.com/Codecademy/gamut/commit/67c8651dc4985dd656c8d488af4cf56ca21a813b))

### [0.3.119](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.118...@codecademy/gamut-kit@0.3.119) (2021-05-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.118](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.117...@codecademy/gamut-kit@0.3.118) (2021-05-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.117](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.116...@codecademy/gamut-kit@0.3.117) (2021-05-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.116](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.115...@codecademy/gamut-kit@0.3.116) (2021-05-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.115](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.114...@codecademy/gamut-kit@0.3.115) (2021-05-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.114](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.113...@codecademy/gamut-kit@0.3.114) (2021-05-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.113](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.112...@codecademy/gamut-kit@0.3.113) (2021-05-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.112](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.111...@codecademy/gamut-kit@0.3.112) (2021-05-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.111](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.110...@codecademy/gamut-kit@0.3.111) (2021-05-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.110](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.109...@codecademy/gamut-kit@0.3.110) (2021-05-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.109](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.108...@codecademy/gamut-kit@0.3.109) (2021-05-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.108](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.107...@codecademy/gamut-kit@0.3.108) (2021-05-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.107](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.106...@codecademy/gamut-kit@0.3.107) (2021-05-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.106](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.105...@codecademy/gamut-kit@0.3.106) (2021-05-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.105](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.104...@codecademy/gamut-kit@0.3.105) (2021-05-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.104](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.103...@codecademy/gamut-kit@0.3.104) (2021-05-18)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.103](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.102...@codecademy/gamut-kit@0.3.103) (2021-05-17)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.102](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.101...@codecademy/gamut-kit@0.3.102) (2021-05-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.101](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.100...@codecademy/gamut-kit@0.3.101) (2021-05-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.100](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.99...@codecademy/gamut-kit@0.3.100) (2021-05-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.99](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.98...@codecademy/gamut-kit@0.3.99) (2021-05-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.98](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.97...@codecademy/gamut-kit@0.3.98) (2021-05-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.97](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.96...@codecademy/gamut-kit@0.3.97) (2021-05-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.96](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.95...@codecademy/gamut-kit@0.3.96) (2021-05-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.95](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.94...@codecademy/gamut-kit@0.3.95) (2021-05-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.94](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.93...@codecademy/gamut-kit@0.3.94) (2021-05-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.93](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.92...@codecademy/gamut-kit@0.3.93) (2021-05-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.92](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.91...@codecademy/gamut-kit@0.3.92) (2021-05-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.91](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.90...@codecademy/gamut-kit@0.3.91) (2021-05-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.90](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.89...@codecademy/gamut-kit@0.3.90) (2021-05-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.89](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.88...@codecademy/gamut-kit@0.3.89) (2021-05-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.88](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.87...@codecademy/gamut-kit@0.3.88) (2021-05-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.87](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.86...@codecademy/gamut-kit@0.3.87) (2021-05-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.86](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.85...@codecademy/gamut-kit@0.3.86) (2021-05-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.85](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.84...@codecademy/gamut-kit@0.3.85) (2021-05-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.84](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.83...@codecademy/gamut-kit@0.3.84) (2021-05-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.83](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.82...@codecademy/gamut-kit@0.3.83) (2021-05-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.82](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.81...@codecademy/gamut-kit@0.3.82) (2021-05-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.81](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.80...@codecademy/gamut-kit@0.3.81) (2021-05-06)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.80](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.79...@codecademy/gamut-kit@0.3.80) (2021-05-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.79](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.78...@codecademy/gamut-kit@0.3.79) (2021-05-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.78](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.77...@codecademy/gamut-kit@0.3.78) (2021-05-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.77](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.76...@codecademy/gamut-kit@0.3.77) (2021-05-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.76](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.75...@codecademy/gamut-kit@0.3.76) (2021-05-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.75](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.74...@codecademy/gamut-kit@0.3.75) (2021-05-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.74](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.73...@codecademy/gamut-kit@0.3.74) (2021-05-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.73](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.72...@codecademy/gamut-kit@0.3.73) (2021-05-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.72](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.71...@codecademy/gamut-kit@0.3.72) (2021-05-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.71](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.70...@codecademy/gamut-kit@0.3.71) (2021-05-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.70](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.69...@codecademy/gamut-kit@0.3.70) (2021-05-04)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.69](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.68...@codecademy/gamut-kit@0.3.69) (2021-05-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.68](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.67...@codecademy/gamut-kit@0.3.68) (2021-05-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.67](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.66...@codecademy/gamut-kit@0.3.67) (2021-05-03)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.66](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.65...@codecademy/gamut-kit@0.3.66) (2021-04-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.65](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.64...@codecademy/gamut-kit@0.3.65) (2021-04-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.64](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.63...@codecademy/gamut-kit@0.3.64) (2021-04-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.63](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.62...@codecademy/gamut-kit@0.3.63) (2021-04-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.62](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.61...@codecademy/gamut-kit@0.3.62) (2021-04-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.61](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.60...@codecademy/gamut-kit@0.3.61) (2021-04-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.60](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.59...@codecademy/gamut-kit@0.3.60) (2021-04-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.59](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.58...@codecademy/gamut-kit@0.3.59) (2021-04-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.58](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.57...@codecademy/gamut-kit@0.3.58) (2021-04-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.57](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.56...@codecademy/gamut-kit@0.3.57) (2021-04-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.56](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.55...@codecademy/gamut-kit@0.3.56) (2021-04-28)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.55](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.54...@codecademy/gamut-kit@0.3.55) (2021-04-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.54](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.53...@codecademy/gamut-kit@0.3.54) (2021-04-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.53](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.52...@codecademy/gamut-kit@0.3.53) (2021-04-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.52](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.51...@codecademy/gamut-kit@0.3.52) (2021-04-27)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.51](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.50...@codecademy/gamut-kit@0.3.51) (2021-04-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.50](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.49...@codecademy/gamut-kit@0.3.50) (2021-04-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.49](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.48...@codecademy/gamut-kit@0.3.49) (2021-04-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.48](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.47...@codecademy/gamut-kit@0.3.48) (2021-04-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.47](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.46...@codecademy/gamut-kit@0.3.47) (2021-04-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.46](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.45...@codecademy/gamut-kit@0.3.46) (2021-04-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.45](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.44...@codecademy/gamut-kit@0.3.45) (2021-04-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.44](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.43...@codecademy/gamut-kit@0.3.44) (2021-04-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.43](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.42...@codecademy/gamut-kit@0.3.43) (2021-04-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.42](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.41...@codecademy/gamut-kit@0.3.42) (2021-04-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.41](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.40...@codecademy/gamut-kit@0.3.41) (2021-04-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.40](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.39...@codecademy/gamut-kit@0.3.40) (2021-04-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.39](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.38...@codecademy/gamut-kit@0.3.39) (2021-04-21)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.38](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.37...@codecademy/gamut-kit@0.3.38) (2021-04-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.37](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.36...@codecademy/gamut-kit@0.3.37) (2021-04-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.36](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.35...@codecademy/gamut-kit@0.3.36) (2021-04-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.35](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.34...@codecademy/gamut-kit@0.3.35) (2021-04-20)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.34](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.33...@codecademy/gamut-kit@0.3.34) (2021-04-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.33](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.32...@codecademy/gamut-kit@0.3.33) (2021-04-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.32](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.31...@codecademy/gamut-kit@0.3.32) (2021-04-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.31](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.30...@codecademy/gamut-kit@0.3.31) (2021-04-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.30](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.29...@codecademy/gamut-kit@0.3.30) (2021-04-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.29](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.28...@codecademy/gamut-kit@0.3.29) (2021-04-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.28](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.27...@codecademy/gamut-kit@0.3.28) (2021-04-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.27](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.26...@codecademy/gamut-kit@0.3.27) (2021-04-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.26](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.25...@codecademy/gamut-kit@0.3.26) (2021-04-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.25](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.24...@codecademy/gamut-kit@0.3.25) (2021-04-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.24](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.23...@codecademy/gamut-kit@0.3.24) (2021-04-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.23](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.22...@codecademy/gamut-kit@0.3.23) (2021-04-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.22](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.21...@codecademy/gamut-kit@0.3.22) (2021-04-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.21](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.20...@codecademy/gamut-kit@0.3.21) (2021-04-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.20](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.19...@codecademy/gamut-kit@0.3.20) (2021-04-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.19](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.18...@codecademy/gamut-kit@0.3.19) (2021-04-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.18](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.17...@codecademy/gamut-kit@0.3.18) (2021-04-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.17](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.16...@codecademy/gamut-kit@0.3.17) (2021-04-14)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.16](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.15...@codecademy/gamut-kit@0.3.16) (2021-04-14)

### Bug Fixes

- added component-test-setup to gamut-kit ([#1610](https://github.com/Codecademy/gamut/issues/1610)) ([9604955](https://github.com/Codecademy/gamut/commit/9604955a8760b0ca04004fd2c87de3af90e1184c))

### [0.3.15](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.14...@codecademy/gamut-kit@0.3.15) (2021-04-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.14](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.13...@codecademy/gamut-kit@0.3.14) (2021-04-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.13](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.12...@codecademy/gamut-kit@0.3.13) (2021-04-13)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.12](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.11...@codecademy/gamut-kit@0.3.12) (2021-04-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.11](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.10...@codecademy/gamut-kit@0.3.11) (2021-04-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.9...@codecademy/gamut-kit@0.3.10) (2021-04-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.8...@codecademy/gamut-kit@0.3.9) (2021-04-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.7...@codecademy/gamut-kit@0.3.8) (2021-04-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.6...@codecademy/gamut-kit@0.3.7) (2021-04-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.5...@codecademy/gamut-kit@0.3.6) (2021-04-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.4...@codecademy/gamut-kit@0.3.5) (2021-04-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.3...@codecademy/gamut-kit@0.3.4) (2021-04-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.2...@codecademy/gamut-kit@0.3.3) (2021-04-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.1...@codecademy/gamut-kit@0.3.2) (2021-04-07)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.3.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.3.0...@codecademy/gamut-kit@0.3.1) (2021-04-07)

**Note:** Version bump only for package @codecademy/gamut-kit

## [0.3.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.47...@codecademy/gamut-kit@0.3.0) (2021-04-06)

### Features

- **Variance:** Initial Props and Refactor Tests [WEB-1390] ([e4b5177](https://github.com/Codecademy/gamut/commit/e4b5177544643fec274d20f37be594b140a4cba3))

### [0.2.47](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.46...@codecademy/gamut-kit@0.2.47) (2021-04-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.46](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.45...@codecademy/gamut-kit@0.2.46) (2021-04-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.45](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.44...@codecademy/gamut-kit@0.2.45) (2021-04-01)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.44](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.43...@codecademy/gamut-kit@0.2.44) (2021-03-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.43](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.42...@codecademy/gamut-kit@0.2.43) (2021-03-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.42](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.41...@codecademy/gamut-kit@0.2.42) (2021-03-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.41](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.40...@codecademy/gamut-kit@0.2.41) (2021-03-30)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.40](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.39...@codecademy/gamut-kit@0.2.40) (2021-03-29)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.39](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.38...@codecademy/gamut-kit@0.2.39) (2021-03-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.38](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.37...@codecademy/gamut-kit@0.2.38) (2021-03-26)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.37](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.36...@codecademy/gamut-kit@0.2.37) (2021-03-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.36](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.35...@codecademy/gamut-kit@0.2.36) (2021-03-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.35](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.34...@codecademy/gamut-kit@0.2.35) (2021-03-25)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.34](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.33...@codecademy/gamut-kit@0.2.34) (2021-03-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.33](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.32...@codecademy/gamut-kit@0.2.33) (2021-03-24)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.32](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.31...@codecademy/gamut-kit@0.2.32) (2021-03-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.31](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.30...@codecademy/gamut-kit@0.2.31) (2021-03-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.30](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.29...@codecademy/gamut-kit@0.2.30) (2021-03-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.29](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.28...@codecademy/gamut-kit@0.2.29) (2021-03-23)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.28](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.27...@codecademy/gamut-kit@0.2.28) (2021-03-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.27](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.26...@codecademy/gamut-kit@0.2.27) (2021-03-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.26](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.25...@codecademy/gamut-kit@0.2.26) (2021-03-22)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.25](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.24...@codecademy/gamut-kit@0.2.25) (2021-03-19)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.24](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.23...@codecademy/gamut-kit@0.2.24) (2021-03-18)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.23](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.22...@codecademy/gamut-kit@0.2.23) (2021-03-18)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.22](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.21...@codecademy/gamut-kit@0.2.22) (2021-03-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.21](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.20...@codecademy/gamut-kit@0.2.21) (2021-03-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.20](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.19...@codecademy/gamut-kit@0.2.20) (2021-03-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.19](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.18...@codecademy/gamut-kit@0.2.19) (2021-03-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.18](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.17...@codecademy/gamut-kit@0.2.18) (2021-03-16)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.17](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.16...@codecademy/gamut-kit@0.2.17) (2021-03-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.16](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.15...@codecademy/gamut-kit@0.2.16) (2021-03-15)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.15](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.14...@codecademy/gamut-kit@0.2.15) (2021-03-12)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.14](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.13...@codecademy/gamut-kit@0.2.14) (2021-03-11)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.13](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.12...@codecademy/gamut-kit@0.2.13) (2021-03-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.12](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.11...@codecademy/gamut-kit@0.2.12) (2021-03-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.11](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.10...@codecademy/gamut-kit@0.2.11) (2021-03-10)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.10](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.9...@codecademy/gamut-kit@0.2.10) (2021-03-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.9](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.8...@codecademy/gamut-kit@0.2.9) (2021-03-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.8](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.7...@codecademy/gamut-kit@0.2.8) (2021-03-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.7](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.6...@codecademy/gamut-kit@0.2.7) (2021-03-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.6](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.5...@codecademy/gamut-kit@0.2.6) (2021-03-09)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.5](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.4...@codecademy/gamut-kit@0.2.5) (2021-03-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.4](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.3...@codecademy/gamut-kit@0.2.4) (2021-03-08)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.3](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.2...@codecademy/gamut-kit@0.2.3) (2021-03-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.2](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.1...@codecademy/gamut-kit@0.2.2) (2021-03-05)

**Note:** Version bump only for package @codecademy/gamut-kit

### [0.2.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.2.0...@codecademy/gamut-kit@0.2.1) (2021-03-05)

**Note:** Version bump only for package @codecademy/gamut-kit

## [0.2.0](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.1.1...@codecademy/gamut-kit@0.2.0) (2021-03-04)

### ⚠ BREAKING CHANGES

- Update dependencies to latest

### Bug Fixes

- Update dependencies to latest ([cd3d2a1](https://github.com/Codecademy/gamut/commit/cd3d2a180185d0b7c246d54a635343e028aaabc3))

### [0.1.1](https://github.com/Codecademy/gamut/compare/@codecademy/gamut-kit@0.1.0...@codecademy/gamut-kit@0.1.1) (2021-03-04)

**Note:** Version bump only for package @codecademy/gamut-kit

## 0.1.0 (2021-03-04)

### ⚠ BREAKING CHANGES

- Create Gamut-kit

### Features

- Create Gamut-kit ([1b13bd6](https://github.com/Codecademy/gamut/commit/1b13bd6d13591498806abda5f76cb4854c2a08ce))
