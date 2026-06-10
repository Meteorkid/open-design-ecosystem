# Open Color Design System Index

> Complete color system for Open Design - 190 colors across 13 hues

## Overview

Open Color provides a comprehensive color palette with 13 hues, each containing 10 shades (0-9). This system is designed for versatility, accessibility, and seamless integration with Open Design.

## Color Hues

| Hue | Primary | Description | Semantic Roles |
|------|---------|-------------|----------------|
| [Gray](open-color-gray/DESIGN.md) | `#adb5bd` | Neutral, text, backgrounds | text, background, border, neutral |
| [Red](open-color-red/DESIGN.md) | `#e03131` | Error, danger, destructive | error, danger, destructive, negative |
| [Pink](open-color-pink/DESIGN.md) | `#e64980` | Accent, playful | accent, feminine, playful |
| [Grape](open-color-grape/DESIGN.md) | `#9775f0` | Accent, creative | accent, creative, unique |
| [Violet](open-color-violet/DESIGN.md) | `#7950f2` | Accent, premium | accent, royal, premium |
| [Indigo](open-color-indigo/DESIGN.md) | `#4c6ef5` | Primary, brand | primary, link, info, brand |
| [Blue](open-color-blue/DESIGN.md) | `#339af0` | Primary, brand | primary, link, info, brand |
| [Cyan](open-color-cyan/DESIGN.md) | `#20c997` | Info, data | info, data, visualization |
| [Teal](open-color-teal/DESIGN.md) | `#20c997` | Success, positive | success, positive, health |
| [Green](open-color-green/DESIGN.md) | `#51cf66` | Success, nature | success, positive, nature |
| [Lime](open-color-lime/DESIGN.md) | `#94d82d` | Growth, vitality | success, growth, vitality |
| [Yellow](open-color-yellow/DESIGN.md) | `#fcc419` | Warning, caution | warning, caution, attention |
| [Orange](open-color-orange/DESIGN.md) | `#ff922b` | Warning, energy | warning, attention, energy |

## Shade System

Each hue contains 10 shades (0-9):

| Shade | Usage | Example |
|-------|-------|---------|
| 0 | Backgrounds, subtle tints | `#f8f9fa` (gray-0) |
| 1 | Hover states, secondary backgrounds | `#f1f3f5` (gray-1) |
| 2 | Borders, dividers | `#e9ecef` (gray-2) |
| 3 | Disabled states | `#dee2e6` (gray-3) |
| 4 | Default states | `#ced4d6` (gray-4) |
| 5 | Primary brand color | `#adb5bd` (gray-5) |
| 6 | Hover states | `#868e96` (gray-6) |
| 7 | Pressed states | `#495057` (gray-7) |
| 8 | Emphasis | `#343a40` (gray-8) |
| 9 | Text on light backgrounds | `#212529` (gray-9) |

## Semantic Mapping

For quick reference, here are the recommended semantic color assignments:

### Primary Colors
- **Primary**: Blue-5 (`#339af0`) or Indigo-5 (`#4c6ef5`)
- **Secondary**: Gray-6 (`#868e96`)
- **Accent**: Violet-5 (`#7950f2`)

### Status Colors
- **Success**: Teal-5 (`#20c997`) or Green-5 (`#51cf66`)
- **Warning**: Yellow-5 (`#fcc419`) or Orange-5 (`#ff922b`)
- **Error**: Red-5 (`#e03131`)
- **Info**: Cyan-5 (`#20c997`) or Blue-5 (`#339af0`)

## Tailwind CSS Integration

Open Color shades map directly to Tailwind CSS color utilities:

```css
/* Open Color to Tailwind mapping */
--oc-gray-0: #f8f9fa;    /* gray-50 */
--oc-gray-1: #f1f3f5;    /* gray-100 */
--oc-gray-2: #e9ecef;    /* gray-200 */
--oc-gray-3: #dee2e6;    /* gray-300 */
--oc-gray-4: #ced4d6;    /* gray-400 */
--oc-gray-5: #adb5bd;    /* gray-500 */
--oc-gray-6: #868e96;    /* gray-600 */
--oc-gray-7: #495057;    /* gray-700 */
--oc-gray-8: #343a40;    /* gray-800 */
--oc-gray-9: #212529;    /* gray-900 */
```

## Usage Guidelines

### Do's
- ✅ Use lighter shades (0-3) for backgrounds and borders
- ✅ Use medium shades (4-6) for interactive elements
- ✅ Use darker shades (7-9) for text and emphasis
- ✅ Maintain WCAG 2.1 AA contrast ratios
- �| Use semantic colors consistently across your design

### Don'ts
- ❌ Don't use colors alone to convey information
- ❌ Don't use very light shades for text
- ❌ Don't mix too many hues in one component
- ❌ Don't ignore accessibility requirements

## Files

- `tokens.css` - CSS custom properties for all colors
- `design-tokens.json` - JSON format for design tools
- `manifest.json` - System metadata and configuration

---

*Open Color Design System*
*Version: 1.0.0*
*Last updated: 2026-06-09*
