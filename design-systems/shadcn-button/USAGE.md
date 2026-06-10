# Shadcn Button - Usage Guide

## Overview

The Shadcn Button plugin provides a complete set of button components following the shadcn-ui design system. It includes 6 variants, 3 sizes, and multiple states.

## Installation

1. Copy the `shadcn-button` directory to your Open Design `design-systems/` folder
2. The plugin will be automatically detected by Open Design

## Button Variants

### Primary
The default button style for main actions.

```html
<button class="btn-primary">Primary Button</button>
```

### Destructive
For dangerous or irreversible actions.

```html
<button class="btn-destructive">Delete</button>
```

### Outline
For secondary actions that need less emphasis.

```html
<button class="btn-outline">Cancel</button>
```

### Secondary
For auxiliary actions.

```html
<button class="btn-secondary">Save Draft</button>
```

### Ghost
For lightweight actions that appear on hover.

```html
<button class="btn-ghost">More Options</button>
```

### Link
For navigation and inline actions.

```html
<button class="btn-link">Learn More</button>
```

## Button Sizes

### Small (sm)
```html
<button class="btn-primary sm">Small</button>
```
- Height: 32px
- Padding: 8px 12px
- Font size: 14px

### Default (md)
```html
<button class="btn-primary md">Default</button>
```
- Height: 40px
- Padding: 8px 16px
- Font size: 16px

### Large (lg)
```html
<button class="btn-primary lg">Large</button>
```
- Height: 48px
- Padding: 12px 24px
- Font size: 16px

## Button States

### Disabled
```html
<button class="btn-primary" disabled>Disabled</button>
```

### Loading
```html
<button class="btn-primary loading">Loading</button>
```

## With Icons

```html
<button class="btn-primary">
  <span class="icon">
    <svg>...</svg>
  </span>
  Button Text
</button>
```

## CSS Variables

All button styles use CSS custom properties defined in `tokens.css`. You can customize the appearance by overriding these variables:

```css
:root {
  --button-bg: #000000;
  --button-bg-hover: #1a1a1a;
  --button-fg: #FFFFFF;
  /* ... more variables */
}
```

## Dark Mode

The plugin includes dark mode support via `@media (prefers-color-scheme: dark)`. All colors automatically adapt to dark backgrounds.

## Accessibility

- All buttons have proper focus states with visible focus rings
- Disabled buttons have `pointer-events: none` and reduced opacity
- Loading buttons announce their state to screen readers
- Color contrast meets WCAG 2.1 AA standards

## Examples

### Form Actions
```html
<div class="button-group">
  <button class="btn-primary">Submit</button>
  <button class="btn-outline">Cancel</button>
</div>
```

### Danger Zone
```html
<div class="button-group">
  <button class="btn-destructive">Delete Account</button>
  <button class="btn-outline">Export Data</button>
</div>
```

### Navigation
```html
<div class="button-group">
  <button class="btn-ghost">
    <span class="icon">←</span>
    Back
  </button>
  <button class="btn-primary">
    Next
    <span class="icon">→</span>
  </button>
</div>
```

## File Structure

```
shadcn-button/
├── manifest.json           # Plugin metadata
├── DESIGN.md              # Design documentation
├── tokens.css             # CSS custom properties
├── design-tokens.json     # Design tokens (JSON)
├── components.html        # Component showcase
├── components.manifest.json # Component manifest
├── USAGE.md               # This file
├── preview/
│   └── button.html        # Interactive preview
└── source/
    ├── evidence.md        # Source documentation
    ├── tokens.source.json # Raw token data
    └── token-contract.report.json # Token contract
```

## License

This plugin follows the same license as Open Design.
