# Prototype Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the company profile prototype (`prototype/index.html`) into a premium, dark-themed, glassmorphic landing page website.

**Architecture:** Use CSS Grid and Flexbox for responsive layout design. Implement glassmorphism using semi-transparent backgrounds and `backdrop-filter: blur(12px)`. Use absolute divs with radial gradients and heavy blurs for background pendaran/mesh glow effects. Insert JS event interceptors for click protection.

**Tech Stack:** HTML5, CSS3, Javascript, Google Fonts (Poppins & Inter).

## Global Constraints
- Target file: `prototype/index.html`
- Typography: Poppins (headings), Inter (body)
- Theme: Sleek Dark Theme (Bg: `#0c1520`, Text: `#e8f0f7`, Primary: `#3fb7eb`)
- Interactive features: Smooth scroll navigation, hover scale, pulse glow buttons, click prevention with animated dark toast feedback.

---

### Task 1: Setup, Typography, Global CSS Variables, and Navbar

**Files:**
- Modify: `prototype/index.html`

**Interfaces:**
- Consumes: Google Fonts API, SVG Logo assets.
- Produces: Base HTML layout, custom dark mode variables, and fixed header navigations.

- [ ] **Step 1: Write HTML Head structure with Poppins & Inter Google Fonts and Global Variables**

Import Poppins and Inter from Google Fonts. Define dark mode colors in `:root` and reset body styling:

```html
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Novarsity Digital Indonesia - Solusi Teknologi Modern</title>
    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        :root {
            --bg-dark: #0c1520;
            --surface-dark: #0b1e2e;
            --surface-card: rgba(255, 255, 255, 0.03);
            --card-border: rgba(255, 255, 255, 0.08);
            --primary: #3fb7eb;
            --primary-hover: #28a3d6;
            --secondary: #65b3d7;
            --text-main: #e8f0f7;
            --text-muted: #8ba8bf;
            --glow-color: rgba(63, 183, 235, 0.15);
        }

        html {
            scroll-behavior: smooth;
        }

        *, *::before, *::after {
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', system-ui, -apple-system, sans-serif;
            background-color: var(--bg-dark);
            color: var(--text-main);
            margin: 0;
            padding: 0;
            line-height: 1.6;
            overflow-x: hidden;
        }

        h1, h2, h3, h4 {
            font-family: 'Poppins', sans-serif;
            font-weight: 600;
            margin: 0;
        }

        .container {
            width: 100%;
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 24px;
        }
    </style>
</head>
```

- [ ] **Step 2: Add CSS and HTML for the Glassmorphic Header Navbar**

Add header layout classes with glass blur, padding, logo sizing, and hover interaction logic in CSS. Add navigation HTML structure with the Untrustnova logo inline:

```html
<!-- Inside CSS Stylesheet -->
        /* Navbar Styling */
        header {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 1000;
            background-color: rgba(12, 21, 32, 0.7);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border-bottom: 1px solid var(--card-border);
            transition: all 0.3s ease;
        }

        .nav-wrapper {
            display: flex;
            align-items: center;
            justify-content: space-between;
            height: 80px;
        }

        .logo {
            display: flex;
            align-items: center;
            gap: 12px;
            text-decoration: none;
        }

        .logo-svg {
            width: 42px;
            height: 38px;
        }

        .logo-svg path[stroke="black"] {
            stroke: #ffffff;
        }

        .logo-text {
            font-family: 'Poppins', sans-serif;
            font-weight: 700;
            font-size: 16pt;
            letter-spacing: 0.5px;
            color: #ffffff;
        }

        nav {
            display: flex;
            align-items: center;
            gap: 32px;
        }

        .nav-link {
            color: var(--text-muted);
            text-decoration: none;
            font-size: 10pt;
            font-weight: 500;
            transition: color 0.3s ease;
        }

        .nav-link:hover {
            color: var(--primary);
        }

        .btn-nav-cta {
            background-color: var(--primary);
            color: #ffffff;
            padding: 10px 20px;
            border-radius: 30px;
            font-size: 9.5pt;
            font-weight: 600;
            text-decoration: none;
            transition: all 0.3s ease;
        }

        .btn-nav-cta:hover {
            background-color: var(--primary-hover);
            box-shadow: 0 0 15px rgba(63, 183, 235, 0.4);
        }

        @media (max-width: 768px) {
            nav {
                display: none; /* simple hidden layout for prototype purposes */
            }
        }
```

```html
<!-- Inside HTML Body -->
    <header>
        <div class="container nav-wrapper">
            <a href="#" class="logo">
                <svg class="logo-svg" viewBox="0 0 77 68" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M25.0722 38.3015L33.9556 42.6474L25.0722 62.4761H4.5V4.5H26.0073M45.0619 28.1611L50.8564 30.5755L45.0619 44.0961" stroke="black" stroke-width="9"/>
                    <path d="M32.553 21.3317L22.8495 42.1645M40.0338 30.6827L51.255 5.43506H71.8272V63.4112H53.1252" stroke="#5FC8FE" stroke-width="9"/>
                </svg>
                <span class="logo-text">Novarsity</span>
            </a>
            <nav>
                <a href="#about" class="nav-link">Tentang</a>
                <a href="#vision" class="nav-link">Visi & Misi</a>
                <a href="#services" class="nav-link">Layanan</a>
                <a href="#contact" class="btn-nav-cta">Hubungi Kami</a>
            </nav>
        </div>
    </header>
```

- [ ] **Step 3: Commit**

```bash
git add prototype/index.html
git commit -m "feat: set up HTML skeleton, variables, fonts, and responsive navbar"
```

---

### Task 2: Hero Section & Background Glowing Mesh Ornaments

**Files:**
- Modify: `prototype/index.html`

**Interfaces:**
- Consumes: Navbar skeleton, custom gradients.
- Produces: Visually impressive Hero landing segment with floating abstract color mesh blurs.

- [ ] **Step 1: Write Hero layouts and glowing mesh CSS properties**

Add CSS definitions for hero spacing, text sizes, mesh glow grids, and button scaling animations:

```html
<!-- Inside CSS Stylesheet -->
        /* Background Glows */
        .glow-mesh {
            position: absolute;
            width: 500px;
            height: 500px;
            border-radius: 50%;
            background: radial-gradient(circle, var(--glow-color) 0%, rgba(12, 21, 32, 0) 70%);
            filter: blur(80px);
            z-index: -1;
            pointer-events: none;
        }

        .glow-1 {
            top: -100px;
            right: -100px;
        }

        .glow-2 {
            top: 600px;
            left: -200px;
        }

        /* Hero Section */
        .hero {
            position: relative;
            padding: 180px 0 100px 0;
            overflow: hidden;
            display: flex;
            align-items: center;
        }

        .hero-grid {
            display: grid;
            grid-template-columns: 1.2fr 0.8fr;
            align-items: center;
            gap: 40px;
        }

        .hero-text {
            display: flex;
            flex-direction: column;
            gap: 24px;
        }

        .tag-hero {
            display: inline-flex;
            align-items: center;
            align-self: flex-start;
            background-color: rgba(63, 183, 235, 0.1);
            border: 1px solid rgba(63, 183, 235, 0.2);
            color: var(--primary);
            padding: 6px 16px;
            font-size: 9pt;
            font-weight: 600;
            border-radius: 20px;
            text-transform: uppercase;
            letter-spacing: 1.5px;
        }

        .hero h1 {
            font-size: 46pt;
            font-weight: 800;
            line-height: 1.15;
            letter-spacing: -1px;
        }

        .text-gradient {
            background: linear-gradient(135deg, #ffffff 30%, var(--primary) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .hero p {
            font-size: 13pt;
            color: var(--text-muted);
            max-width: 580px;
            margin: 0;
            line-height: 1.6;
        }

        .hero-ctas {
            display: flex;
            gap: 16px;
            margin-top: 8px;
        }

        .btn-primary {
            background-color: var(--primary);
            color: #ffffff;
            padding: 14px 28px;
            border-radius: 30px;
            font-size: 10.5pt;
            font-weight: 600;
            text-decoration: none;
            transition: all 0.3s ease;
            box-shadow: 0 4px 20px rgba(63, 183, 235, 0.2);
        }

        .btn-primary:hover {
            background-color: var(--primary-hover);
            transform: translateY(-2px);
            box-shadow: 0 8px 30px rgba(63, 183, 235, 0.4);
        }

        .btn-secondary {
            background-color: transparent;
            color: #ffffff;
            border: 1px solid var(--card-border);
            padding: 14px 28px;
            border-radius: 30px;
            font-size: 10.5pt;
            font-weight: 600;
            text-decoration: none;
            transition: all 0.3s ease;
        }

        .btn-secondary:hover {
            border-color: #ffffff;
            background-color: rgba(255, 255, 255, 0.05);
            transform: translateY(-2px);
        }

        .hero-graphic {
            position: relative;
            display: flex;
            justify-content: center;
        }

        .hero-glow-card {
            background: linear-gradient(135deg, rgba(63, 183, 235, 0.1) 0%, rgba(255,255,255,0.01) 100%);
            border: 1px solid var(--card-border);
            border-radius: 24px;
            padding: 32px;
            width: 100%;
            max-width: 380px;
            backdrop-filter: blur(10px);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            text-align: center;
        }

        @media (max-width: 992px) {
            .hero-grid {
                grid-template-columns: 1fr;
                text-align: center;
                gap: 50px;
            }
            .tag-hero {
                align-self: center;
            }
            .hero h1 {
                font-size: 36pt;
            }
            .hero p {
                margin: 0 auto;
            }
            .hero-ctas {
                justify-content: center;
            }
            .hero-graphic {
                display: none; /* hide vector cards on smaller screens for mobile aesthetics */
            }
        }
```

- [ ] **Step 2: Add Hero structure HTML inside body**

```html
<!-- Inside HTML Body -->
    <!-- Hero Section -->
    <section class="hero">
        <div class="glow-mesh glow-1"></div>
        <div class="container hero-grid">
            <div class="hero-text">
                <span class="tag-hero">Digital Studio</span>
                <h1>Engineering the <span class="text-gradient">Future</span> of Technology</h1>
                <p>Novarsity Digital Indonesia (sebelumnya Untrustnova) adalah mitra rekayasa perangkat lunak modern untuk bisnis Anda. Membangun produk berkualitas standar industri tinggi yang scalable.</p>
                <div class="hero-ctas">
                    <a href="#services" class="btn-primary">Solusi Kami</a>
                    <a href="#about" class="btn-secondary">Mengenal Kami</a>
                </div>
            </div>
            <div class="hero-graphic">
                <div class="hero-glow-card">
                    <svg class="logo-svg" style="width: 100px; height: 90px; margin-bottom: 24px;" viewBox="0 0 77 68" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M25.0722 38.3015L33.9556 42.6474L25.0722 62.4761H4.5V4.5H26.0073M45.0619 28.1611L50.8564 30.5755L45.0619 44.0961" stroke="white" stroke-width="9"/>
                        <path d="M32.553 21.3317L22.8495 42.1645M40.0338 30.6827L51.255 5.43506H71.8272V63.4112H53.1252" stroke="#5FC8FE" stroke-width="9"/>
                    </svg>
                    <h3 style="font-size: 16pt; margin-bottom: 8px;">Novarsity Digital</h3>
                    <p style="font-size: 10pt; color: var(--text-muted);">Transforming business equations through clean scalable architecture.</p>
                </div>
            </div>
        </div>
    </section>
```

- [ ] **Step 3: Commit**

```bash
git add prototype/index.html
git commit -m "feat: design hero segment with glowing mesh borders"
```

---

### Task 3: About & Visi-Misi Sections with Glassmorphism Cards

**Files:**
- Modify: `prototype/index.html`

**Interfaces:**
- Consumes: CSS Variables, Flex/Grid configs.
- Produces: Detailed glassmorphic presentation cards containing Visi & Misi text.

- [ ] **Step 1: Write styling parameters for section layout and glassmorphic cards**

```html
<!-- Inside CSS Stylesheet -->
        /* Sections Layout */
        section.content-sec {
            padding: 100px 0;
            position: relative;
        }

        .sec-title-area {
            text-align: center;
            max-width: 600px;
            margin: 0 auto 60px auto;
            display: flex;
            flex-direction: column;
            gap: 16px;
        }

        .sec-title-area h2 {
            font-size: 28pt;
            font-weight: 700;
        }

        .sec-title-area p {
            color: var(--text-muted);
            font-size: 11pt;
            line-height: 1.6;
        }

        /* Glassmorphic Grid Cards */
        .glass-card {
            background-color: var(--surface-card);
            border: 1px solid var(--card-border);
            border-radius: 16px;
            padding: 32px;
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .glass-card:hover {
            transform: translateY(-5px);
            border-color: rgba(63, 183, 235, 0.3);
            box-shadow: 0 10px 30px rgba(63, 183, 235, 0.1);
        }

        /* Grid specific to Visi Misi */
        .vision-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 24px;
        }

        .vision-card h3 {
            font-size: 16pt;
            margin-bottom: 16px;
            color: var(--primary);
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .vision-card p {
            color: var(--text-muted);
            margin: 0;
            font-size: 10.5pt;
            line-height: 1.7;
        }

        .about-text {
            font-size: 11.5pt;
            color: var(--text-muted);
            line-height: 1.8;
            max-width: 800px;
            margin: 0 auto;
            text-align: center;
        }

        @media (max-width: 768px) {
            .vision-grid {
                grid-template-columns: 1fr;
            }
            section.content-sec {
                padding: 60px 0;
            }
            .sec-title-area h2 {
                font-size: 22pt;
            }
        }
```

- [ ] **Step 2: Add HTML structure for About and Vision Sections**

```html
<!-- Inside HTML Body -->
    <!-- About Section -->
    <section id="about" class="content-sec">
        <div class="container">
            <div class="sec-title-area">
                <h2>Tentang Kami</h2>
                <p>Dari Komunitas Developer Menjadi Solusi Profesional Berkelas</p>
            </div>
            <div class="glass-card" style="padding: 40px;">
                <p class="about-text" style="margin-bottom: 24px;">
                    Novarsity Digital Indonesia (sebelumnya bertransformasi dari komunitas pengembang Untrustnova) adalah entitas teknologi inovatif yang berfokus pada rekayasa perangkat lunak modern. Kami mendedikasikan diri untuk menjembatani ide-ide kreatif bisnis menjadi aplikasi digital kelas dunia yang siap pakai (production-ready) dan memiliki skalabilitas tinggi.
                </p>
                <p class="about-text">
                    Berawal dari semangat kolaborasi ekosistem engineer, kini Novarsity hadir secara profesional untuk membantu transformasi bisnis di era digital lewat pendekatan arsitektur kode terkini dan metodologi pengembangan yang tangkas.
                </p>
            </div>
        </div>
    </section>

    <!-- Vision & Mission Section -->
    <section id="vision" class="content-sec" style="background-color: rgba(255, 255, 255, 0.01);">
        <div class="container">
            <div class="sec-title-area">
                <h2>Visi & Misi</h2>
                <p>Panduan Arah Langkah Kami Membantu Bisnis Anda Berkembang</p>
            </div>
            <div class="vision-grid">
                <div class="glass-card vision-card">
                    <h3>
                        <svg style="width: 24px; height: 24px; fill: var(--primary);" viewBox="0 0 24 24">
                            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                        </svg>
                        Visi
                    </h3>
                    <p>Menjadi pionir digital agency dan software house yang membangun ekosistem teknologi modern, inklusif, serta memberikan dampak nyata bagi efisiensi bisnis skala global.</p>
                </div>
                <div class="glass-card vision-card">
                    <h3>
                        <svg style="width: 24px; height: 24px; fill: var(--primary);" viewBox="0 0 24 24">
                            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
                        </svg>
                        Misi
                    </h3>
                    <p>Menyediakan layanan software engineering berstandar industri tinggi, mewadahi talenta digital lokal untuk terus berkembang, serta melahirkan inovasi produk digital yang berdaya guna.</p>
                </div>
            </div>
        </div>
    </section>
```

- [ ] **Step 3: Commit**

```bash
git add prototype/index.html
git commit -m "feat: design glassmorphic About and Vision/Mission sections"
```

---

### Task 4: Services Grid Layout and Custom SVG Icons

**Files:**
- Modify: `prototype/index.html`

**Interfaces:**
- Consumes: Custom SVGs, CSS Grid.
- Produces: Layanan section listing Web, Desktop, and Rebranding modules.

- [ ] **Step 1: Write styling parameters for Services layout**

```html
<!-- Inside CSS Stylesheet -->
        /* Services Layout */
        .services-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 24px;
        }

        .service-card {
            display: flex;
            flex-direction: column;
            gap: 20px;
        }

        .service-icon-wrapper {
            width: 50px;
            height: 50px;
            border-radius: 12px;
            background-color: rgba(63, 183, 235, 0.1);
            display: flex;
            align-items: center;
            justify-content: center;
            border: 1px solid rgba(63, 183, 235, 0.2);
        }

        .service-icon-wrapper svg {
            width: 24px;
            height: 24px;
            stroke: var(--primary);
        }

        .service-card h3 {
            font-size: 14pt;
            color: #ffffff;
        }

        .service-card p {
            color: var(--text-muted);
            font-size: 10pt;
            line-height: 1.6;
            margin: 0;
        }

        @media (max-width: 992px) {
            .services-grid {
                grid-template-columns: 1fr;
            }
        }
```

- [ ] **Step 2: Add HTML elements for Services Section**

```html
<!-- Inside HTML Body -->
    <!-- Services Section -->
    <section id="services" class="content-sec">
        <div class="glow-mesh glow-2"></div>
        <div class="container">
            <div class="sec-title-area">
                <h2>Layanan Utama</h2>
                <p>Solusi Teknologi Berkinerja Tinggi Untuk Menopang Skala Bisnis Anda</p>
            </div>
            <div class="services-grid">
                <!-- Service 1 -->
                <div class="glass-card service-card">
                    <div class="service-icon-wrapper">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                            <line x1="8" y1="21" x2="16" y2="21"/>
                            <line x1="12" y1="17" x2="12" y2="21"/>
                        </svg>
                    </div>
                    <h3>Web Development & Optimization</h3>
                    <p>Membangun platform aplikasi berbasis web modern yang responsif, cepat, dan aman menggunakan ekosistem framework mutakhir.</p>
                </div>
                <!-- Service 2 -->
                <div class="glass-card service-card">
                    <div class="service-icon-wrapper">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="4" y="4" width="16" height="16" rx="2"/>
                            <line x1="9" y1="9" x2="15" y2="9"/>
                            <line x1="9" y1="13" x2="15" y2="13"/>
                            <line x1="9" y1="17" x2="13" y2="17"/>
                        </svg>
                    </div>
                    <h3>Desktop Integration</h3>
                    <p>Transformasi ekosistem aplikasi web ke dalam lingkungan desktop menggunakan arsitektur hybrid modern berkinerja tinggi.</p>
                </div>
                <!-- Service 3 -->
                <div class="glass-card service-card">
                    <div class="service-icon-wrapper">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="10"/>
                            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                            <path d="M2 12h20"/>
                        </svg>
                    </div>
                    <h3>Branding Solutions</h3>
                    <p>Membantu pelaku bisnis memformulasikan identitas digital baru agar relevan dengan kebutuhan pasar masa kini secara optimal.</p>
                </div>
            </div>
        </div>
    </section>
```

- [ ] **Step 3: Commit**

```bash
git add prototype/index.html
git commit -m "feat: implement layout grid and custom SVGs for Layanan section"
```

---

### Task 5: Contact Mock Form & Page Footer

**Files:**
- Modify: `prototype/index.html`

**Interfaces:**
- Consumes: Color variables, contact data.
- Produces: Dual grid containing styled contact parameters, simulation inputs, and brand footer.

- [ ] **Step 1: Write layout styles for contact input forms**

```html
<!-- Inside CSS Stylesheet -->
        /* Contact Form Layout */
        .contact-grid {
            display: grid;
            grid-template-columns: 1.1fr 0.9fr;
            gap: 32px;
        }

        .contact-form {
            display: flex;
            flex-direction: column;
            gap: 20px;
        }

        .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 16px;
        }

        .form-group {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }

        .form-group label {
            font-size: 9.5pt;
            font-weight: 500;
            color: var(--text-muted);
        }

        .form-control {
            background-color: rgba(255, 255, 255, 0.02);
            border: 1px solid var(--card-border);
            border-radius: 8px;
            padding: 12px 16px;
            color: #ffffff;
            font-size: 10pt;
            font-family: inherit;
            transition: all 0.3s ease;
        }

        .form-control:focus {
            outline: none;
            border-color: var(--primary);
            box-shadow: 0 0 10px rgba(63, 183, 235, 0.15);
            background-color: rgba(255, 255, 255, 0.05);
        }

        .contact-info-panel {
            display: flex;
            flex-direction: column;
            gap: 24px;
        }

        .info-item {
            display: flex;
            align-items: center;
            gap: 16px;
        }

        .info-icon {
            width: 44px;
            height: 44px;
            border-radius: 50%;
            background-color: rgba(63, 183, 235, 0.05);
            display: flex;
            align-items: center;
            justify-content: center;
            border: 1px solid var(--card-border);
            flex-shrink: 0;
        }

        .info-icon svg {
            width: 20px;
            height: 20px;
            fill: var(--primary);
        }

        .info-details h4 {
            font-size: 10.5pt;
            color: #ffffff;
            margin-bottom: 4px;
        }

        .info-details p {
            font-size: 9.5pt;
            color: var(--text-muted);
            margin: 0;
        }

        footer {
            border-top: 1px solid var(--card-border);
            padding: 40px 0;
            background-color: rgba(11, 30, 46, 0.4);
            text-align: center;
        }

        footer p {
            color: var(--text-muted);
            font-size: 9.5pt;
            margin: 0;
            text-align: center;
        }

        @media (max-width: 992px) {
            .contact-grid {
                grid-template-columns: 1fr;
                gap: 50px;
            }
        }
```

- [ ] **Step 2: Add Contact and Footer HTML content**

```html
<!-- Inside HTML Body -->
    <!-- Contact Section -->
    <section id="contact" class="content-sec" style="background-color: rgba(255, 255, 255, 0.01);">
        <div class="container">
            <div class="sec-title-area">
                <h2>Hubungi Kami</h2>
                <p>Bicara Dengan Tim Engineer Kami Untuk Mulai Merekayasa Solusi Anda</p>
            </div>
            <div class="contact-grid">
                <!-- Mock Form Card -->
                <div class="glass-card">
                    <form class="contact-form" onsubmit="event.preventDefault(); alert('Kirim pesan simulasi sukses (Prototype)');">
                        <div class="form-row">
                            <div class="form-group">
                                <label for="name">Nama Lengkap</label>
                                <input type="text" id="name" class="form-control" placeholder="Nama Anda" required>
                            </div>
                            <div class="form-group">
                                <label for="email">Alamat Email</label>
                                <input type="email" id="email" class="form-control" placeholder="email@bisnis.com" required>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="subject">Subjek Projek</label>
                            <input type="text" id="subject" class="form-control" placeholder="Konsultasi Pengembangan / Desain" required>
                        </div>
                        <div class="form-group">
                            <label for="message">Pesan Anda</label>
                            <textarea id="message" rows="5" class="form-control" placeholder="Deskripsikan kebutuhan teknologi Anda..." required></textarea>
                        </div>
                        <button type="submit" class="btn-primary" style="border: none; cursor: pointer; align-self: flex-start; margin-top: 8px;">Kirim Pesan</button>
                    </form>
                </div>

                <!-- Info panel -->
                <div class="contact-info-panel" style="justify-content: center; padding-left: 20px;">
                    <div class="info-item">
                        <div class="info-icon">
                            <svg viewBox="0 0 24 24">
                                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                            </svg>
                        </div>
                        <div class="info-details">
                            <h4>Email Resmi</h4>
                            <p>hello@novarsity.id / business@novarsity.id</p>
                        </div>
                    </div>
                    <div class="info-item">
                        <div class="info-icon">
                            <svg viewBox="0 0 24 24">
                                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                            </svg>
                        </div>
                        <div class="info-details">
                            <h4>Lokasi Operasional</h4>
                            <p>Indonesia (Remote / Global Service)</p>
                        </div>
                    </div>
                    <div class="info-item">
                        <div class="info-icon">
                            <svg viewBox="0 0 24 24">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                            </svg>
                        </div>
                        <div class="info-details">
                            <h4>Situs Web</h4>
                            <p>www.novarsity.id</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer>
        <div class="container">
            <p>&copy; 2026 Novarsity Digital Indonesia. All rights reserved.</p>
        </div>
    </footer>
```

- [ ] **Step 3: Commit**

```bash
git add prototype/index.html
git commit -m "feat: design responsive Mock Form and page footer for contacts"
```

---

### Task 6: Right-Click Preventer with Custom Glass Toast Notification

**Files:**
- Modify: `prototype/index.html`

**Interfaces:**
- Consumes: UI Action event trigger (right-click mouse gesture).
- Produces: Dark-themed glowing bottom toast blocking the event.

- [ ] **Step 1: Write CSS variables and HTML for custom security alerts**

```html
<!-- Inside CSS Stylesheet -->
        /* Custom Security Toast Styling */
        #toast-container {
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background-color: var(--surface-dark);
            color: #ffffff;
            padding: 14px 28px;
            border-radius: 40px;
            font-size: 9.5pt;
            font-weight: 500;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
            border: 1px solid var(--primary);
            display: flex;
            align-items: center;
            gap: 12px;
            opacity: 0;
            transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.3s ease;
            z-index: 9999;
            pointer-events: none;
            backdrop-filter: blur(10px);
        }

        #toast-container.show {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }

        #toast-container svg {
            width: 20px;
            height: 20px;
            fill: #ffb703; /* Yellow warning color for dark theme alerts */
            flex-shrink: 0;
        }
```

- [ ] **Step 2: Append Toast DOM and Javascript listener logic to block click menus**

Add elements before `</body>` closing tags:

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
            }, 3000); /* Show for 3 seconds */
        }
    </script>
```

- [ ] **Step 3: Commit**

```bash
git add prototype/index.html
git commit -m "feat: program security click blockers and animated glass alerts"
```
