# Design Spec: Premium Glassmorphic Landing Page Prototype

## Goal Description
Redesign the company profile prototype (`prototype/index.html`) from an A4 print document layout into a modern, sleek, premium glassmorphic landing page website. The design leverages the root project's color palette (dark theme by default), Google Fonts (Poppins & Inter), adaptive Untrustnova logo, and click prevention with custom toast notifications.

## User Review Required
No major architectural changes or breaking risks. The prototype is standalone and will not affect Next.js codebase.

## Proposed Design Details

### Typography
- Google Fonts: Poppins (headings/hero text) and Inter (body content).
- Headings are styled heavy and large.

### Color Palette
- Primary Brand Blue: `#3fb7eb`
- Dark Background: `#0c1520` (root project dark mode bg)
- Secondary Surface: `#0b1e2e`
- Light Text: `#e8f0f7`
- Muted Text: `#8ba8bf`
- Border: `rgba(255, 255, 255, 0.08)`
- Glow Accent: `rgba(63, 183, 235, 0.15)`

### Visual Components & Sections
1. **Glassmorphic Navigation Bar**: Fixed transparent navbar with `backdrop-filter: blur(12px)`.
2. **Hero Section**: Large typography with glowing mesh backgrounds.
3. **About Section**: Two-column responsive view displaying history and focus points.
4. **Visi & Misi Section**: Grid layout with styled interactive glass cards.
5. **Layanan Section**: Service cards displaying modern technical options with custom SVG icons.
6. **Hubungi Kami Section**: Interactive mockup contact form next to official contact table.
7. **Security**: JavaScript click-blocker triggering a bottom center floating notification toast.

## Verification Plan
1. Visual review in standard browser.
2. Check responsiveness (desktop, tablet, mobile viewports).
3. Test right-click block functionality and toast visibility.
