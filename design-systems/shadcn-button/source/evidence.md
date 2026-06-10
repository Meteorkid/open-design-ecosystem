# Source Evidence - Shadcn Button

## Origin

This button component is derived from the shadcn-ui library, specifically the Button component.

## Source Repository

- **Repository:** https://github.com/shadcn-ui/ui
- **Component:** Button
- **Documentation:** https://ui.shadcn.com/docs/components/button

## Conversion Process

1. **Analysis:** Studied shadcn-ui Button component structure and variants
2. **Token Extraction:** Identified all design tokens (colors, spacing, typography)
3. **CSS Generation:** Created CSS custom properties for all tokens
4. **HTML Prototype:** Built component showcase with all variants and states
5. **Documentation:** Generated design documentation following Open Design format

## Key Decisions

### Variant Selection
Selected 6 core variants that cover most use cases:
- Primary (default)
- Destructive (danger)
- Outline (secondary)
- Secondary (auxiliary)
- Ghost (lightweight)
- Link (navigation)

### Size System
Implemented 3 sizes following shadcn conventions:
- Small (32px height)
- Default (40px height)
- Large (48px height)

### Color Palette
Used shadcn's monochrome palette with semantic colors:
- Primary: #000000 (black)
- Destructive: #DC2626 (red)
- Secondary: #F3F4F6 (light gray)
- Focus: #3B82F6 (blue)

## Token Mapping

| shadcn Token | Open Design Token |
|--------------|-------------------|
| --primary | --button-bg |
| --primary-foreground | --button-fg |
| --destructive | --button-destructive-bg |
| --destructive-foreground | --button-destructive-fg |
| --outline | --button-outline-border |
| --outline-background | --button-outline-bg |
| --secondary | --button-secondary-bg |
| --secondary-foreground | --button-secondary-fg |
| --ghost | --button-ghost-bg |
| --ghost-foreground | --button-ghost-fg |
| --link | --button-link-fg |

## Testing

- Verified all variants render correctly
- Tested hover, active, and disabled states
- Confirmed focus states are visible
- Validated color contrast for accessibility

## License

This conversion follows the MIT license from shadcn-ui.
