# Design System: Shadcn Checkbox

> Category: Components
> shadcn-ui Checkbox component with multiple selection, 3 sizes, and clean minimal design.

## 1. Visual Theme & Atmosphere

shadcn-ui Checkbox component with minimal, clean design, monochrome palette, and utility-first patterns.

- **Visual style:** minimal, clean
- **Color stance:** primary, secondary, destructive
- **Design intent:** Keep outputs recognizable to shadcn style while preserving usability and accessibility.

## 2. Color

- **Background:** `#FFFFFF` — Default checkbox background.
- **Border:** `#E5E7EB` — Default border color.
- **Checked Background:** `#000000` — Checked checkbox background.
- **Checked Border:** `#000000` — Checked checkbox border.
- **Checkmark:** `#FFFFFF` — Checkmark color.
- **Border Focus:** `#3B82F6` — Focus ring color.
- **Border Error:** `#DC2626` — Error state border.
- **Disabled Background:** `#F3F4F6` — Disabled checkbox background.
- **Disabled Border:** `#E5E7EB` — Disabled checkbox border.
- **Disabled Checkmark:** `#9CA3AF` — Disabled checkmark color.

- Use black background for checked state.
- Use focus ring (#3B82F6) for keyboard navigation.
- Use error color (#DC2626) for validation errors.

## 3. Typography

- **Scale:** 14/16
- **Families:** primary=Geist, display=Geist, mono=Fira Code
- **Weights:** 400, 500
- Checkbox labels should be clear and readable.

## 4. Spacing & Grid

- **Checkbox size (sm):** 16px
- **Checkbox size (default):** 20px
- **Checkbox size (lg):** 24px
- Keep vertical rhythm consistent across checkbox sizes.

## 5. Layout & Composition

- Checkboxes should have clear visual hierarchy.
- Use labels next to checkboxes for better usability.
- Align checkboxes to grid system.

## 6. Components

### Checkbox Sizes

| Size | Width | Height | Border Radius |
|------|-------|--------|---------------|
| sm | 16px | 16px | 4px |
| default | 20px | 20px | 4px |
| lg | 24px | 24px | 6px |

### Checkbox States

- **Default:** Normal appearance
- **Checked:** Black background with white checkmark
- **Indeterminate:** Partial selection
- **Focus:** Blue border, ring effect
- **Error:** Red border, error message
- **Disabled:** Gray background, reduced opacity

## 7. Motion & Interaction

- Use subtle transitions for check/uncheck states.
- Default transition: 150ms ease-in-out.
- Ensure checked, focus, error, disabled, and indeterminate states are explicit.

## 8. Voice & Brand

- Checkbox labels should be clear and descriptive.
- Use positive language for options.
- Error messages should be helpful and specific.

## 9. Anti-patterns

- Do not use checkboxes for mutually exclusive options (use radio buttons).
- Do not use red color for non-error states.
- Do not disable checkboxes without clear visual indication.
- Do not use vague labels like "Check here".