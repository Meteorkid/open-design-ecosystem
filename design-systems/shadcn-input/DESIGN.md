# Design System: Shadcn Input

> Category: Components
> shadcn-ui Input component with multiple types, 3 sizes, and clean minimal design.

## 1. Visual Theme & Atmosphere

shadcn-ui Input component with minimal, clean design, monochrome palette, and utility-first patterns.

- **Visual style:** minimal, clean
- **Color stance:** primary, secondary, destructive
- **Design intent:** Keep outputs recognizable to shadcn style while preserving usability and accessibility.

## 2. Color

- **Background:** `#FFFFFF` — Default input background.
- **Border:** `#E5E7EB` — Default border color.
- **Border Focus:** `#3B82F6` — Focus ring color.
- **Border Error:** `#DC2626` — Error state border.
- **Text:** `#111827` — Default text color.
- **Placeholder:** `#9CA3AF` — Placeholder text color.
- **Disabled Background:** `#F3F4F6` — Disabled input background.
- **Disabled Text:** `#9CA3AF` — Disabled text color.

- Use white background for default state.
- Use focus ring (#3B82F6) for keyboard navigation.
- Use error color (#DC2626) for validation errors.

## 3. Typography

- **Scale:** 14/16
- **Families:** primary=Geist, display=Geist, mono=Fira Code
- **Weights:** 400, 500
- Input text should be clear and readable.

## 4. Spacing & Grid

- **Input padding (sm):** 8px 12px
- **Input padding (default):** 8px 16px
- **Input padding (lg):** 12px 16px
- Keep vertical rhythm consistent across input sizes.

## 5. Layout & Composition

- Inputs should have clear visual hierarchy.
- Use labels above inputs for better usability.
- Align inputs to grid system.

## 6. Components

### Input Types

| Type | Purpose | Validation |
|------|---------|------------|
| text | Default text input | — |
| email | Email address | Format validation |
| password | Password entry | Masked display |
| number | Numeric values | Number validation |
| search | Search queries | — |
| tel | Phone numbers | — |
| url | Web addresses | Format validation |

### Input Sizes

| Size | Height | Padding | Font Size |
|------|--------|---------|-----------|
| sm | 32px | 8px 12px | 14px |
| default | 40px | 8px 16px | 16px |
| lg | 48px | 12px 16px | 16px |

### Input States

- **Default:** Normal appearance
- **Focus:** Blue border, ring effect
- **Error:** Red border, error message
- **Disabled:** Gray background, reduced opacity
- **Placeholder:** Gray text

## 7. Motion & Interaction

- Use subtle transitions for focus states.
- Default transition: 150ms ease-in-out.
- Ensure focus, error, disabled, and placeholder states are explicit.

## 8. Voice & Brand

- Input labels should be clear and descriptive.
- Placeholder text should provide examples.
- Error messages should be helpful and specific.

## 9. Anti-patterns

- Do not use placeholder as label.
- Do not use red color for non-error states.
- Do not disable inputs without clear visual indication.
- Do not use vague labels like "Enter here".