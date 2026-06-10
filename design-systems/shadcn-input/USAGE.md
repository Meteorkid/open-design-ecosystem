# Usage Guide: Shadcn Input

## Basic Usage

```html
<input type="text" class="input" placeholder="Enter text...">
```

## Sizes

```html
<!-- Small -->
<input type="text" class="input sm" placeholder="Small input">

<!-- Default -->
<input type="text" class="input" placeholder="Default input">

<!-- Large -->
<input type="text" class="input lg" placeholder="Large input">
```

## States

```html
<!-- Default -->
<input type="text" class="input" placeholder="Enter text...">

<!-- Disabled -->
<input type="text" class="input" placeholder="Disabled" disabled>

<!-- Error -->
<input type="text" class="input error" value="Invalid input">
<span class="error-message">This field is required</span>
```

## Types

```html
<!-- Text -->
<input type="text" class="input" placeholder="Text input">

<!-- Email -->
<input type="email" class="input" placeholder="email@example.com">

<!-- Password -->
<input type="password" class="input" placeholder="Enter password">

<!-- Number -->
<input type="number" class="input" placeholder="0">

<!-- Search -->
<input type="search" class="input" placeholder="Search...">

<!-- URL -->
<input type="url" class="input" placeholder="https://example.com">
```

## With Icons

```html
<div style="position: relative;">
  <svg style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); width: 16px; height: 16px; color: #9CA3AF;" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>
  <input type="search" class="input" style="padding-left: 36px;" placeholder="Search...">
</div>
```

## CSS Variables

All tokens are available as CSS custom properties:

```css
.input {
  background: var(--input-bg);
  border: 1px solid var(--input-border);
  color: var(--input-text);
  /* ... */
}
```

## Accessibility

- Use `<label>` elements associated with inputs
- Provide clear error messages
- Ensure sufficient color contrast
- Support keyboard navigation