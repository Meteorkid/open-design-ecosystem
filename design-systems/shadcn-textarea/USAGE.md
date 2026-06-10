# Usage Guide: Shadcn Textarea

## Basic Usage

```html
<textarea class="textarea" placeholder="Enter text..."></textarea>
```

## Sizes

```html
<!-- Small -->
<textarea class="textarea sm" placeholder="Small textarea"></textarea>

<!-- Default -->
<textarea class="textarea" placeholder="Default textarea"></textarea>

<!-- Large -->
<textarea class="textarea lg" placeholder="Large textarea"></textarea>
```

## States

```html
<!-- Default -->
<textarea class="textarea" placeholder="Enter text..."></textarea>

<!-- Disabled -->
<textarea class="textarea" placeholder="Disabled" disabled></textarea>

<!-- Error -->
<textarea class="textarea error" placeholder="Invalid input">This content is invalid.</textarea>
<span class="error-message">This field is required</span>
```

## With Character Count

```html
<div class="textarea-group">
  <label class="textarea-label">Bio (max 500 chars)</label>
  <textarea class="textarea" placeholder="Tell us about yourself..." maxlength="500"></textarea>
  <span class="char-count">0 / 500</span>
</div>
```

## CSS Variables

All tokens are available as CSS custom properties:

```css
.textarea {
  background: var(--textarea-bg);
  border: 1px solid var(--textarea-border);
  color: var(--textarea-text);
  /* ... */
}
```

## Accessibility

- Use `<label>` elements associated with textareas
- Provide clear error messages
- Ensure sufficient color contrast
- Support keyboard navigation