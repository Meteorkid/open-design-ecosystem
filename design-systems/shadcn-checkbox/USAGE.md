# Usage Guide: Shadcn Checkbox

## Basic Usage

```html
<div class="checkbox-group">
  <input type="checkbox" class="checkbox" id="terms">
  <label class="checkbox-label" for="terms">I agree to the terms</label>
</div>
```

## Sizes

```html
<!-- Small -->
<div class="checkbox-group">
  <input type="checkbox" class="checkbox sm" id="sm-check">
  <label class="checkbox-label" for="sm-check">Small</label>
</div>

<!-- Default -->
<div class="checkbox-group">
  <input type="checkbox" class="checkbox" id="default-check">
  <label class="checkbox-label" for="default-check">Default</label>
</div>

<!-- Large -->
<div class="checkbox-group">
  <input type="checkbox" class="checkbox lg" id="lg-check">
  <label class="checkbox-label" for="lg-check">Large</label>
</div>
```

## States

```html
<!-- Unchecked -->
<div class="checkbox-group">
  <input type="checkbox" class="checkbox" id="unchecked">
  <label class="checkbox-label" for="unchecked">Unchecked</label>
</div>

<!-- Checked -->
<div class="checkbox-group">
  <input type="checkbox" class="checkbox" id="checked" checked>
  <label class="checkbox-label" for="checked">Checked</label>
</div>

<!-- Disabled -->
<div class="checkbox-group">
  <input type="checkbox" class="checkbox" id="disabled" disabled>
  <label class="checkbox-label disabled" for="disabled">Disabled</label>
</div>

<!-- Error -->
<div class="checkbox-group">
  <input type="checkbox" class="checkbox error" id="error">
  <label class="checkbox-label" for="error">Error</label>
</div>
```

## Checkbox Group

```html
<div class="checkbox-group">
  <input type="checkbox" class="checkbox" id="option1" checked>
  <label class="checkbox-label" for="option1">Option 1</label>
</div>
<div class="checkbox-group">
  <input type="checkbox" class="checkbox" id="option2">
  <label class="checkbox-label" for="option2">Option 2</label>
</div>
```

## CSS Variables

All tokens are available as CSS custom properties:

```css
.checkbox {
  background: var(--checkbox-bg);
  border: 1px solid var(--checkbox-border);
  /* ... */
}
```

## Accessibility

- Use `<label>` elements associated with checkboxes
- Provide clear error messages
- Ensure sufficient color contrast
- Support keyboard navigation