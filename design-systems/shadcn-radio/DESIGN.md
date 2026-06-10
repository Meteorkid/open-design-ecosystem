# Design System: Shadcn Radio

> Category: Components
> shadcn-ui Radio component with single selection, 3 sizes, and clean minimal design.

## 1. Visual Theme & Atmosphere

shadcn-ui Radio component with minimal, clean design, monochrome palette, and utility-first patterns.

- **Visual style:** minimal, clean
- **Color stance:** primary, secondary, destructive
- **Design intent:** Keep outputs recognizable to shadcn style while preserving usability and accessibility.

## 2. Color

- **Background:** `#FFFFFF` — Default radio background.
- **Border:** `#E5E7EB` — Default border color.
- **Selected Background:** `#000000` — Selected radio background.
- **Selected Border:** `#000000` — Selected radio border.
- **Inner Circle:** `#FFFFFF` — Inner circle color.
- **Border Focus:** `#3B82F6` — Focus ring color.
- **Border Error:** `#DC2626` — Error state border.
- **Disabled Background:** `#F3F4F6` — Disabled radio background.
- **Disabled Border:** `#E5E7EB` — Disabled radio border.
- **Disabled Inner Circle:** `#9CA3AF` — Disabled inner circle color.

- Use black background for selected state.
- Use focus ring (#3B82F6) for keyboard navigation.
- Use error color (#DC2626) for validation errors.

## 3. Typography

- **Scale:** 14/16
- **Families:** primary=Geist, display=Geist, mono=Fira Code
- **Weights:** 400, 500
- Radio labels should be clear and readable.

## 4. Spacing & Grid

- **Radio size (sm):** 16px
- **Radio size (default):** 20px
- **Radio size (lg):** 24px
- Keep vertical rhythm consistent across radio sizes.

## 5. Layout & Composition

- Radios should have clear visual hierarchy.
- Use labels next to radios for better usability.
- Align radios to grid system.

## 6. Components

### Radio Sizes

| Size | Width | Height | Border Radius |
|------|-------|--------|---------------|
| sm | 16px | 16px | 50% |
| default | 20px | 20px | 50% |
| lg | 24px | 24px | 50% |

### Radio States

- **Default:** Normal appearance
- **Selected:** Black background with white inner circle
- **Focus:** Blue border, ring effect
- **Error:** Red border, error message
- **Disabled:** Gray background, reduced opacity

## 7. Motion & Interaction

- Use subtle transitions for select/deselect states.
- Default transition: 150ms ease-in-out.
- Ensure selected, focus, error, and disabled states are explicit.

## 8. Voice & Brand

- Radio labels should be clear and descriptive.
- Use concise language for options.
- Error messages should be helpful and specific.

## 9. Anti-patterns

- Do not use radios for multiple selection (use checkboxes).
- Do not use red color for non-error states.
- Do not disable radios without clear visual indication.
- Do not use vague labels like "Select here".