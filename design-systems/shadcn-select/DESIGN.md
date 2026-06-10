# Design System: Shadcn Select

> Category: Components
> shadcn-ui Select component with dropdown selection, 3 sizes, and clean minimal design.

## 1. Visual Theme & Atmosphere

shadcn-ui Select component with minimal, clean design, monochrome palette, and utility-first patterns.

- **Visual style:** minimal, clean
- **Color stance:** primary, secondary, destructive
- **Design intent:** Keep outputs recognizable to shadcn style while preserving usability and accessibility.

## 2. Color

- **Background:** `#FFFFFF` — Default select background.
- **Border:** `#E5E7EB` — Default border color.
- **Border Focus:** `#3B82F6` — Focus ring color.
- **Border Error:** `#DC2626` — Error state border.
- **Text:** `#111827` — Default text color.
- **Placeholder:** `#9CA3AF` — Placeholder text color.
- **Disabled Background:** `#F3F4F6` — Disabled select background.
- **Disabled Text:** `#9CA3AF` — Disabled text color.
- **Dropdown Background:** `#FFFFFF` — Dropdown menu background.
- **Dropdown Item Hover:** `#F3F4F6` — Dropdown item hover state.
- **Dropdown Item Selected:** `#F3F4F6` — Dropdown item selected state.

- Use white background for default state.
- Use focus ring (#3B82F6) for keyboard navigation.
- Use error color (#DC2626) for validation errors.

## 3. Typography

- **Scale:** 14/16
- **Families:** primary=Geist, display=Geist, mono=Fira Code
- **Weights:** 400, 500
- Select text should be clear and readable.

## 4. Spacing & Grid

- **Select padding (sm):** 8px 12px
- **Select padding (default):** 8px 16px
- **Select padding (lg):** 12px 16px
- Keep vertical rhythm consistent across select sizes.

## 5. Layout & Composition

- Selects should have clear visual hierarchy.
- Use labels above selects for better usability.
- Align selects to grid system.

## 6. Components

### Select Sizes

| Size | Height | Padding | Font Size |
|------|--------|---------|-----------|
| sm | 32px | 8px 12px | 14px |
| default | 40px | 8px 16px | 16px |
| lg | 48px | 12px 16px | 16px |

### Select States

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

- Select labels should be clear and descriptive.
- Placeholder text should indicate selection is required.
- Error messages should be helpful and specific.

## 9. Anti-patterns

- Do not use placeholder as label.
- Do not use red color for non-error states.
- Do not disable selects without clear visual indication.
- Do not use vague labels like "Select here".