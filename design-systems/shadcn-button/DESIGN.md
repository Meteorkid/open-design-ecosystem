# Design System: Shadcn Button

> Category: Components
> shadcn-ui Button component with 6 variants, 3 sizes, and clean minimal design.

## 1. Visual Theme & Atmosphere

shadcn-ui Button component with minimal, clean design, monochrome palette, and utility-first patterns.

- **Visual style:** minimal, clean
- **Color stance:** primary, secondary, destructive
- **Design intent:** Keep outputs recognizable to shadcn style while preserving usability and accessibility.

## 2. Color

- **Primary:** `#000000` — Default variant background.
- **Destructive:** `#DC2626` — Destructive variant background.
- **Secondary:** `#F3F4F6` — Secondary variant background.
- **Outline:** `transparent` — Outline variant background with border.
- **Ghost:** `transparent` — Ghost variant background.
- **Link:** `transparent` — Link variant with underline.
- **Text on Primary:** `#FFFFFF` — White text on dark backgrounds.
- **Text on Destructive:** `#FFFFFF` — White text on red backgrounds.
- **Text on Secondary:** `#111827` — Dark text on light backgrounds.
- **Border:** `#E5E7EB` — Default border color.
- **Focus Ring:** `#3B82F6` — Focus ring color.

- Favor Primary (#000000) for main CTA emphasis.
- Use Destructive (#DC2626) for irreversible actions.
- Keep Secondary for less prominent actions.

## 3. Typography

- **Scale:** 14/16
- **Families:** primary=Geist, display=Geist, mono=Fira Code
- **Weights:** 500, 600
- Button text should be clear, concise, and action-oriented.

## 4. Spacing & Grid

- **Button padding (sm):** 8px 12px
- **Button padding (default):** 8px 16px
- **Button padding (lg):** 12px 24px
- Keep vertical rhythm consistent across button sizes.

## 5. Layout & Composition

- Buttons should have clear visual hierarchy.
- Use whitespace to separate buttons in groups.
- Align buttons to grid system.

## 6. Components

### Button Variants

| Variant | Background | Text | Border | Use Case |
|---------|------------|------|--------|----------|
| default | #000000 | #FFFFFF | none | Primary actions |
| destructive | #DC2626 | #FFFFFF | none | Dangerous actions |
| outline | transparent | #000000 | #E5E7EB | Secondary actions |
| secondary | #F3F4F6 | #111827 | none | Auxiliary actions |
| ghost | transparent | #000000 | none | Lightweight actions |
| link | transparent | #000000 | none | Navigation links |

### Button Sizes

| Size | Height | Padding | Font Size |
|------|--------|---------|-----------|
| sm | 32px | 8px 12px | 14px |
| default | 40px | 8px 16px | 16px |
| lg | 48px | 12px 24px | 16px |

### Button States

- **Default:** Normal appearance
- **Hover:** Slightly darker background or border
- **Active/Pressed:** Even darker or pressed effect
- **Disabled:** Reduced opacity (50%), no pointer events
- **Loading:** Spinner icon, disabled interaction

## 7. Motion & Interaction

- Use subtle transitions for hover and focus states.
- Default transition: 150ms ease-in-out.
- Ensure hover, focus-visible, active, disabled, and loading states are explicit.

## 8. Voice & Brand

- Button labels should be action-oriented (e.g., "Submit", "Cancel", "Delete").
- Keep text concise (1-3 words).
- Use sentence case for button text.

## 9. Anti-patterns

- Do not use multiple primary buttons in the same view.
- Do not use destructive variant for non-dangerous actions.
- Do not disable buttons without clear visual indication.
- Do not use vague labels like "Click here" or "OK".
