# Prototype Enhancements Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Enhance the company profile prototype (`prototype/index.html`) with a premium digital document viewer layout, custom Google Fonts, adaptive Untrustnova logo, and disabled right-click with a custom toast.

**Architecture:** Use modern Vanilla CSS for styling (separated layout canvas wrapper for screen viewing and print styles optimized for A4 output), inline SVG logo modification for dark background compatibility, and a lightweight event listener for disabling right-click with a custom animated toast notification.

**Tech Stack:** HTML5, CSS3, Javascript, Google Fonts (Poppins & Inter).

## Global Constraints
- Target file: `prototype/index.html`
- Typography: Poppins (headings), Inter (body)
- Colors: Brand palette from `src/app/globals.css`
- Functionality: Right-click protection with toast feedback

---

### Task 1: Document Structure, External Fonts, and CSS Design Tokens Setup

**Files:**
- Modify: `prototype/index.html:1-37`

**Interfaces:**
- Consumes: Google Fonts (Poppins, Inter), Brand Color definitions.
- Produces: CSS design tokens in `:root` and font family declarations.

- [ ] **Step 1: Set up the external Google Font imports, metadata, and custom CSS variables**

Add `<link>` tags for Poppins (weight 300, 400, 500, 600, 700) and Inter (weight 400, 500, 600) fonts. Configure the CSS variables (`:root`) with color definitions matching the root project's layout:
  - Primary color: `#3fb7eb`
  - Secondary color: `#65b3d7`
  - Surface dark: `#0b1e2e` (brand dark)
  - Surface dark cta: `#0d2035`
  - Background canvas: `#f1f5f9` (Light Slate for the document viewer background on screen)
  - Page background: `#ffffff`
  - Text main: `#0f172a`
  - Text muted: `#475569`
  - Brand border: `#c9e5f4`
  - Brand gray: `#eef6fb`

```html
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Company Profile - Novarsity Digital Indonesia</title>
    <!-- External Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        :root {
            --primary: #3fb7eb;
            --primary-hover: #28a3d6;
            --primary-light: #e0f2fc;
            --secondary: #65b3d7;
            --accent: #9fcef8;
            --brand-gray: #eef6fb;
            --brand-border: #c9e5f4;
            --surface-dark: #0b1e2e;
            --surface-cta: #0d2035;
            --bg-canvas: #f1f5f9;
            --page-bg: #ffffff;
            --text-main: #0f172a;
            --text-muted: #475569;
        }

        *, *::before, *::after {
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', system-ui, sans-serif;
            color: var(--text-main);
            margin: 0;
            padding: 0;
            line-height: 1.6;
            background-color: var(--bg-canvas);
        }
    </style>
</head>
```

- [ ] **Step 2: Commit**

```bash
git add prototype/index.html
git commit -m "feat: add Google fonts and CSS variables for prototype styling"
```

---

### Task 2: Digital Canvas Layout and Print Optimization

**Files:**
- Modify: `prototype/index.html` (CSS classes for layout and printing)

**Interfaces:**
- Consumes: Setup variables from Task 1.
- Produces: Styled print-friendly container layouts.

- [ ] **Step 1: Write responsive styles for the A4-style document pages on screen**

Apply standard dimensions for A4 sheet pages in CSS for the container classes, with print-specific directives that strip away screen styling when printing. Add styles for header logo layout, layout spacing, headings, grid rows, and table layouts:

```html
        /* Screen Document Viewer Styling */
        .document-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 40px 20px;
            gap: 40px;
        }

        .page {
            background-color: var(--page-bg);
            width: 210mm;
            min-height: 297mm;
            padding: 20mm 15mm;
            box-shadow: 0 10px 25px rgba(15, 23, 42, 0.08);
            border-radius: 8px;
            position: relative;
            box-sizing: border-box;
        }

        /* Cover Page specific styles */
        .page.cover {
            padding: 0;
            background: linear-gradient(135deg, var(--surface-dark) 0%, var(--surface-cta) 100%);
            color: #ffffff;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }

        .cover-content {
            padding: 40mm 20mm 30mm 20mm;
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: flex-end;
        }

        /* Typography & Headings */
        h1, h2, h3, h4 {
            font-family: 'Poppins', sans-serif;
            font-weight: 600;
        }

        .tag {
            display: inline-block;
            background-color: var(--primary);
            color: #ffffff;
            padding: 6px 16px;
            font-size: 10pt;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 2px;
            margin-bottom: 20px;
            border-radius: 4px;
            align-self: flex-start;
        }

        .cover h1 {
            font-size: 42pt;
            margin: 0 0 10px 0;
            font-weight: 700;
            letter-spacing: -1px;
            line-height: 1.1;
        }

        .cover h2 {
            font-size: 20pt;
            color: #93c5fd;
            margin: 0 0 30px 0;
            font-weight: 300;
        }

        .cover .line {
            width: 80px;
            height: 4px;
            background-color: var(--primary);
            margin-bottom: 30px;
        }

        .cover p {
            font-size: 13pt;
            color: #cbd5e1;
            max-width: 540px;
            margin: 0;
            line-height: 1.6;
        }

        h2.section-title {
            font-size: 20pt;
            color: var(--surface-dark);
            border-left: 5px solid var(--primary);
            padding-left: 14px;
            margin-top: 40px;
            margin-bottom: 20px;
            page-break-after: avoid;
        }

        h3 {
            font-size: 14pt;
            color: var(--surface-dark);
            margin-top: 24px;
            margin-bottom: 12px;
        }

        p {
            margin-top: 0;
            margin-bottom: 18px;
            text-align: justify;
            color: var(--text-muted);
            font-size: 10.5pt;
        }

        /* Layout Grid */
        .grid-table {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin: 25px 0;
        }

        .grid-cell {
            background-color: var(--brand-gray);
            border: 1px solid var(--brand-border);
            border-radius: 8px;
            padding: 20px;
        }

        .grid-cell h3 {
            margin-top: 0;
            color: var(--surface-dark);
        }

        /* Services Section */
        .services-list {
            display: flex;
            flex-direction: column;
            gap: 15px;
            margin-top: 20px;
        }

        .service-item {
            background-color: var(--brand-gray);
            border-left: 4px solid var(--primary);
            padding: 16px 20px;
            border-radius: 0 8px 8px 0;
        }

        .service-item h4 {
            margin: 0 0 6px 0;
            color: var(--surface-dark);
            font-size: 12pt;
        }

        .service-item p {
            margin: 0;
            font-size: 10pt;
        }

        /* Contact Details */
        .contact-table {
            width: 100%;
            margin-top: 20px;
            border-collapse: collapse;
        }

        .contact-table td {
            padding: 10px 0;
            font-size: 10.5pt;
            border-bottom: 1px solid #e2e8f0;
        }

        .contact-label {
            font-weight: 600;
            color: var(--surface-dark);
            width: 140px;
        }

        /* Responsive design for screen */
        @media (max-width: 220mm) {
            .page {
                width: 100%;
                min-height: auto;
                padding: 15mm 10mm;
            }
            .cover-content {
                padding: 20mm 10mm 15mm 10mm;
            }
        }

        /* Print Media Styles */
        @media print {
            body {
                background-color: #ffffff;
                color: #000000;
            }
            .document-container {
                padding: 0;
                gap: 0;
            }
            .page {
                width: 100%;
                min-height: 100vh;
                box-shadow: none;
                padding: 20mm 15mm;
                page-break-after: always;
                border-radius: 0;
            }
            .page.cover {
                background: linear-gradient(135deg, var(--surface-dark) 0%, var(--surface-cta) 100%) !important;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
            }
        }
```

- [ ] **Step 2: Commit**

```bash
git add prototype/index.html
git commit -m "feat: design responsive document-like grid layouts and print style rules"
```

---

### Task 3: Logo Integration and Vector Styling adaptation

**Files:**
- Modify: `prototype/index.html` (Embed and style the inline logo)

**Interfaces:**
- Consumes: `prototype/Logo Untrustnova.svg` paths.
- Produces: Adaptive branding logo header visible on dark cover page and light inner page.

- [ ] **Step 1: Extract and Embed Logo Untrustnova SVG**

Replace placeholder tags with the inlined version of `Logo Untrustnova.svg`. Wrap the SVG logo in a custom styled container on both the Cover Page and the top header of the content page:
  - Modify paths to use CSS colors so that the black strokes transition into white on the dark cover page using style directives.

```html
<!-- Inside CSS Stylesheet -->
        .logo-container {
            padding: 30px;
            display: flex;
            align-items: center;
            gap: 12px;
        }
        
        .logo-svg {
            width: 54px;
            height: 48px;
        }

        /* Adaptive logo colors for Dark Backgrounds */
        .cover .logo-svg path[stroke="black"] {
            stroke: #ffffff;
        }

        .logo-text {
            font-family: 'Poppins', sans-serif;
            font-weight: 700;
            font-size: 18pt;
            letter-spacing: 0.5px;
            color: #ffffff;
        }

        /* Inner Page Header Logo */
        .inner-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 2px solid var(--brand-border);
            padding-bottom: 12px;
            margin-bottom: 30px;
        }

        .inner-header .logo-container {
            padding: 0;
        }

        .inner-header .logo-text {
            color: var(--surface-dark);
            font-size: 14pt;
        }
        
        .inner-header .logo-svg path[stroke="black"] {
            stroke: var(--surface-dark);
        }

        .page-indicator {
            font-size: 9.5pt;
            color: var(--text-muted);
            font-weight: 500;
        }
```

Add inside the Cover page structure:
```html
    <div class="document-container">
        <!-- Cover Page -->
        <div class="page cover">
            <div class="logo-container">
                <svg class="logo-svg" viewBox="0 0 77 68" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M25.0722 38.3015L33.9556 42.6474L25.0722 62.4761H4.5V4.5H26.0073M45.0619 28.1611L50.8564 30.5755L45.0619 44.0961" stroke="black" stroke-width="9"/>
                    <path d="M32.553 21.3317L22.8495 42.1645M40.0338 30.6827L51.255 5.43506H71.8272V63.4112H53.1252" stroke="#5FC8FE" stroke-width="9"/>
                </svg>
                <span class="logo-text">Novarsity</span>
            </div>
            <div class="cover-content">
                <span class="tag">Company Profile</span>
                <h1>Novarsity</h1>
                <h2>Digital Indonesia</h2>
                <div class="line"></div>
                <p>Engineering the Future of Digital Innovation. Transformasi solusi teknologi modern, handal, dan scalable.</p>
            </div>
        </div>
```

- [ ] **Step 2: Commit**

```bash
git add prototype/index.html
git commit -m "feat: embed adaptive inline SVG logo on cover and inner pages"
```

---

### Task 4: Disable Right-Click and Toast Notification Implementation

**Files:**
- Modify: `prototype/index.html` (Insert right-click listener and styled Toast toast-container)

**Interfaces:**
- Consumes: User interaction events (contextmenu).
- Produces: Visually animated notification component preventing standard right-click context menu.

- [ ] **Step 1: Set up CSS Styling for the Custom Toast**

Add styling rules for the toast layout, colors, position, and transition animations:

```html
        /* Toast Notification Styling */
        #toast-container {
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background-color: var(--surface-dark);
            color: #ffffff;
            padding: 12px 24px;
            border-radius: 30px;
            font-size: 9.5pt;
            font-weight: 500;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            border: 1px solid var(--brand-border);
            display: flex;
            align-items: center;
            gap: 8px;
            opacity: 0;
            transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.3s ease;
            z-index: 9999;
            pointer-events: none;
        }

        #toast-container.show {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }

        #toast-container svg {
            width: 16px;
            height: 16px;
            fill: var(--primary);
        }

        @media print {
            #toast-container {
                display: none !important;
            }
        }
```

- [ ] **Step 2: Add HTML Toast Element and Javascript handler**

Insert the Toast markup at the bottom of the `<body>`, and implement the logic to disable right-click events and animate the Toast:

```html
    <!-- Toast Notification -->
    <div id="toast-container">
        <svg viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
        </svg>
        <span>Klik kanan dinonaktifkan untuk melindungi konten.</span>
    </div>

    <!-- Security Javascript -->
    <script>
        document.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            showToast();
        });

        let toastTimeout;
        function showToast() {
            const toast = document.getElementById('toast-container');
            toast.classList.add('show');
            
            clearTimeout(toastTimeout);
            toastTimeout = setTimeout(function() {
                toast.classList.remove('show');
            }, 2500);
        }
    </script>
```

- [ ] **Step 3: Commit**

```bash
git add prototype/index.html
git commit -m "feat: disable right-click event and implement animated toast notification"
```
