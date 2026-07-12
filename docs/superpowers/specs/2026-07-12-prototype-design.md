# Design Spec: Prototype Enhancements and Security Controls

## Goal Description
Enhance the visual presentation of the company profile prototype (`prototype/index.html`) using the project's brand identity, custom typography, logo integration, and basic security measures (disabling right-click with toast notification).

## User Review Required
No major architectural changes or breaking risks have been identified. The document style is optimized for both screen viewing and high-fidelity A4 printing.

## Proposed Design Details

### Typography
- Google Fonts: Poppins (headings) and Inter (body).
- Text "Novarsity" will styled with Poppins, matching the primary branding of Untrustnova.

### Color Palette
- `--primary`: `#3fb7eb`
- `--secondary`: `#65b3d7`
- `--brand-border`: `#c9e5f4`
- `--surface-dark`: `#0b1e2e` (Cover Page Background)
- `--background`: `#f1f5f9` (Web Viewer Canvas Background)
- `--text-main`: `#0f172a`
- `--text-muted`: `#475569`

### Visual Components
- **Canvas Container**: Melayang (centered) on screen with subtle drop shadow, mimicking a premium PDF/document reader.
- **Responsive Layout**: Adjusts margins and layout for tablet/mobile.
- **Logo Integration**: Inline SVG with adaptive CSS color strokes for visibility on dark vs. light sections.
- **Print Optimization**: `@media print` directives to ensure that standard printing ignores canvas frames, backgrounds, and toast components.

### Security
- **Disable Right-Click**: Prevent `contextmenu` events.
- **Unobtrusive Toast**: Informative animation informing user that right-click is disabled.

## Verification Plan
1. Visual inspection in browser.
2. Verify print layout simulation (Ctrl+P / Command+P preview).
3. Test right-click behavior.
