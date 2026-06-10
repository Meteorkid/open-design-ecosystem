# Design System: Shadcn Textarea

> Category: Components
> shadcn-ui Textarea component with multi-line text input, 3 sizes, and clean minimal design.

## 1. Visual Theme & Atmosphere

shadcn-ui Textarea component with minimal, clean design, monochrome palette, and utility-first patterns.

- **Visual style:** minimal, clean
- **Color stance:** primary, secondary, destructive
- **Design intent:** Keep outputs recognizable to shadcn style while preserving usability and accessibility.

## 2. Color

- **Background:** `#FFFFFF` — Default textarea background.
- **Border:** `#E5E7EB` — Default border color.
- **Border Focus:** `#3B82F6` — Focus ring color.
- **Border Error:** `#DC2626` — Error state border.
- **Text:** `#111827` — Default text color.
- **Placeholder:** `#9CA3AF` — Placeholder text color.
- **Disabled Background:** `#F3F4F6` — Disabled textarea background.
- **Disabled Text:** `#9CA3AF` — Disabled text color.

- Use white background for default state.
- Use focus ring (#3B82F6) for keyboard navigation.
- Use error color (#DC2626) for validation errors.

## 3. Typography

- **Scale:** 14/16
- **Families:** primary=Geist, display=Geist, mono=Fira Code
- **Weights:** 400, 500
- Textarea text should be clear and readable.

## 4. Spacing & Grid

- **Textarea padding (sm):** 8px 12px
- **Textarea padding (default):** 8px 16px
- **Textarea padding (lg):** 12px 16px
- Keep vertical rhythm consistent across textarea sizes.

## 5. Layout & Composition

- Textareas should have clear visual hierarchy.
- Use labels above textareas for better usability.
- Align textareas to grid system.

## 6. Components

### Textarea Sizes

| Size | Min Height | Padding | Font Size |
|------|------------|---------|-----------|
| sm | 64px | 8px 12px | 14px |
| default | 80px | 8px 16px | 16px |
| lg | 96px | 12px 16px | 16px |

### Textarea States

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

- Textarea labels should be clear and descriptive.
- Placeholder text should provide examples.
- Error messages should be helpful and specific.

## 9. Anti-patterns

- Do not use placeholder as label.
- Do not use red color for non-error states.
- Do not disable textareas without clear visual indication.
- Do not use vague labels like "Enter here".