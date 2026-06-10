# Usage Guide: Shadcn Radio

## Basic Usage

```html
<div class="radio-group">
  <input type="radio" class="radio" name="option" id="option1">
  <label class="radio-label" for="option1">Option 1</label>
</div>
```

## Sizes

```html
<!-- Small -->
<div class="radio-group">
  <input type="radio" class="radio sm" name="size" id="sm-radio">
  <label class="radio-label" for="sm-radio">Small</label>
</div>

<!-- Default -->
<div class="radio-group">
  <input type="radio" class="radio" name="size" id="default-radio">
  <label class="radio-label" for="default-radio">Default</label>
</div>

<!-- Large -->
<div class="radio-group">
  <input type="radio" class="radio lg" name="size" id="lg-radio">
  <label class="radio-label" for="lg-radio">Large</label>
</div>
```

## States

```html
<!-- Unselected -->
<div class="radio-group">
  <input type="radio" class="radio" name="state" id="unselected">
  <label class="radio-label" for="unselected">Unselected</label>
</div>

<!-- Selected -->
<div class="radio-group">
  <input type="radio" class="radio" name="state" id="selected" checked>
  <label class="radio-label" for="selected">Selected</label>
</div>

<!-- Disabled -->
<div class="radio-group">
  <input type="radio" class="radio" name="state-disabled" id="disabled" disabled>
  <label class="radio-label disabled" for="disabled">Disabled</label>
</div>

<!-- Error -->
<div class="radio-group">
  <input type="radio" class="radio error" name="state-error" id="error">
  <label class="radio-label" for="error">Error</label>
</div>
```

## Radio Group

```html
<fieldset class="radio-fieldset">
  <legend class="radio-legend">Select a plan</legend>
  <div class="radio-group">
    <input type="radio" class="radio" name="plan" id="free" checked>
    <label class="radio-label" for="free">Free - $0/month</label>
  </div>
  <div class="radio-group">
    <input type="radio" class="radio" name="plan" id="pro">
    <label class="radio-label" for="pro">Pro - $9/month</label>
  </div>
</fieldset>
```

## CSS Variables

All tokens are available as CSS custom properties:

```css
.radio {
  background: var(--radio-bg);
  border: 1px solid var(--radio-border);
  /* ... */
}
```

## Accessibility

- Use `<label>` elements associated with radios
- Group radios with `<fieldset>` and `<legend>`
- Provide clear error messages
- Ensure sufficient color contrast
- Support keyboard navigation