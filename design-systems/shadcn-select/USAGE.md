# Usage Guide: Shadcn Select

## Basic Usage

```html
<select class="select">
  <option value="" disabled selected>Select an option</option>
  <option value="1">Option 1</option>
  <option value="2">Option 2</option>
</select>
```

## Sizes

```html
<!-- Small -->
<select class="select sm">
  <option value="" disabled selected>Select an option</option>
</select>

<!-- Default -->
<select class="select">
  <option value="" disabled selected>Select an option</option>
</select>

<!-- Large -->
<select class="select lg">
  <option value="" disabled selected>Select an option</option>
</select>
```

## States

```html
<!-- Default -->
<select class="select">
  <option value="" disabled selected>Select an option</option>
</select>

<!-- Disabled -->
<select class="select" disabled>
  <option value="" disabled selected>Disabled</option>
</select>

<!-- Error -->
<select class="select error">
  <option value="" disabled selected>Select an option</option>
</select>
<span class="error-message">This field is required</span>
```

## With Groups

```html
<select class="select">
  <option value="" disabled selected>Select a category</option>
  <optgroup label="Fruits">
    <option value="apple">Apple</option>
    <option value="banana">Banana</option>
  </optgroup>
  <optgroup label="Vegetables">
    <option value="carrot">Carrot</option>
    <option value="potato">Potato</option>
  </optgroup>
</select>
```

## CSS Variables

All tokens are available as CSS custom properties:

```css
.select {
  background: var(--select-bg);
  border: 1px solid var(--select-border);
  color: var(--select-text);
  /* ... */
}
```

## Accessibility

- Use `<label>` elements associated with selects
- Provide clear error messages
- Ensure sufficient color contrast
- Support keyboard navigation