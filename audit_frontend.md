# 🎨 Audit Frontend — UI/UX & Design System

> **Auditor:** Antigravity AI  
> **Tanggal:** 7 Juni 2026  
> **Fokus:** UI/UX, Visual Design, Responsiveness, Aksesibilitas, Interaksi

---

## Ringkasan Eksekutif

Secara visual, Novarsity memiliki **desain yang bersih dan modern** dengan palet warna yang konsisten (gold primary `#e2b340`, light cream background `#fafaf8`, dark navy text `#1a1a2e`). Dark mode diimplementasi dengan baik. Namun, terdapat beberapa area di mana **UX bisa ditingkatkan secara signifikan** untuk memberikan pengalaman profesional dan enterprise-grade.

### Skor UI/UX

| Aspek | Skor | Catatan |
|---|---|---|
| Visual Design | ⭐⭐⭐⭐ | Bersih dan konsisten |
| Typography | ⭐⭐⭐⭐ | Poppins + Inter bagus |
| Color System | ⭐⭐⭐⭐ | Palet gold premium |
| Responsiveness | ⭐⭐⭐ | Beberapa isu mobile |
| Aksesibilitas | ⭐⭐⭐ | Perlu improvement |
| Interaksi & Animasi | ⭐⭐⭐⭐ | Framer Motion baik |
| Navigasi | ⭐⭐⭐ | Inkonsistensi nav/footer |
| Information Architecture | ⭐⭐⭐ | Bisa lebih terstruktur |

---

## 1. Header & Navigasi

### 🟢 Hal yang Sudah Baik

- **Sticky header** dengan efek scroll yang berubah dari full-width ke floating pill — sangat premium
- **Dark mode toggle** mudah diakses
- **Language switcher** fungsional dengan dropdown yang clean
- **Mobile drawer** dengan animasi slide-in dari kanan — UX standar dan intuitif
- **Active state** pada nav links menggunakan rounded pill dengan warna primary — jelas

### 🔴 Header Berubah Terlalu Cepat

**File:** `Header.jsx` (baris 45)

```js
if (window.scrollY > 20) { setIsScrolled(true); }
```

Threshold **20px** terlalu sensitif. User baru scroll sedikit dan header sudah berubah. Ini bisa dirasakan "jumpy", terutama di mobile yang memiliki elastic scrolling.

**Rekomendasi:** Naikkan ke 60-80px, atau gunakan hysteresis (scroll down trigger berbeda dari scroll up).

### 🟡 Language Dropdown Tidak Tutup Saat Klik di Luar

**File:** `Header.jsx` (baris 196-246)

Dropdown language switcher hanya bisa ditutup dengan klik tombol atau memilih bahasa. Tidak ada `click outside` handler.

**Rekomendasi:** Tambahkan event listener untuk menutup dropdown saat user klik area lain.

### 🟡 Mobile Menu Tidak Menutup Saat Route Berubah Secara Programmatic

Meskipun setiap `<Link>` memiliki `onClick={() => setIsOpen(false)}`, jika navigasi dipicu dari tempat lain (misalnya browser back), drawer bisa tetap terbuka.

**Rekomendasi:** Tambahkan `useEffect` yang listen `pathname` changes dan otomatis tutup drawer.

### 🟡 GitHub Button di Desktop Bisa Lebih Subtle

GitHub button saat ini memiliki visual dominance yang cukup tinggi (bg-brand-black) di header. Untuk situs studio teknologi, button ini kompetisi visual dengan CTA utama.

**Rekomendasi:** Pertimbangkan icon-only button di header, atau pindahkan ke area yang kurang prominent.

---

## 2. Hero Section

### 🟢 Hal yang Sudah Baik

- **Layout 61.8% / 38.2%** mengikuti golden ratio — bagus secara visual
- **"The Vibe" badge** memberikan personality unik
- **Mini dashboard** di kanan dengan status, stats, dan tech stack — sangat kreatif dan berbeda dari hero section standar
- **Animasi masuk** dengan Framer Motion halus dan tidak berlebihan
- **Dual CTA** (primary + secondary) — standar konversi yang baik

### 🟡 Konten Hero Tidak Langsung Visible di Mobile

Di viewport kecil, hero text + mini dashboard butuh banyak scrolling. Dashboard yang di kanan pada desktop turun ke bawah di mobile.

**Rekomendasi:**
- Pertimbangkan menyembunyikan atau menyederhanakan mini dashboard di mobile
- Atau buat versi compact untuk viewport < 768px

### 🟡 Status "Operational" Tidak Dinamis

**File:** `HeroSection.jsx` (baris 110-117)

Status indicator selalu menampilkan "operational" — ini hardcoded. User bisa menganggap ini nyata padahal tidak ada pengecekan status sebenarnya.

**Rekomendasi:** 
- Integrasikan dengan status service nyata, ATAU
- Ubah menjadi teks statis seperti "Ready to collaborate" agar tidak misleading

### 🟡 Ping Animation Terus-Menerus

Animasi `animate-ping` pada status dot berjalan **non-stop** tanpa henti. Ini bisa:
- Mengganggu konsentrasi user
- Mengkonsumsi GPU resources di mobile
- Bertentangan dengan `prefers-reduced-motion` (walau sudah ada rule, tapi user tanpa setting ini tetap terdampak)

---

## 3. Timeline Section

### 🟢 Hal yang Sudah Baik

- **Design timeline vertikal** clean dan mudah dibaca
- **Present Day** entry menggunakan warna hijau (emerald) untuk differensiasi — excellent detail
- **Dot markers** pada timeline line memberikan visual anchor yang jelas
- **Animasi scroll-triggered** natural

### 🟡 Timeline Tidak Interaktif

Timeline hanya informasional. Untuk meningkatkan engagement:

**Rekomendasi:**
- Tambahkan hover state yang menampilkan info tambahan
- Atau gunakan animasi "connect the dots" saat scrolling melewati setiap milestone

### 🟡 Responsiveness pada Small Screen

Timeline offset (`-left-[31px] sm:-left-[39px]`) bisa bermasalah di viewport sangat kecil (< 350px). Border line juga bisa terpotong.

---

## 4. Services Section

### 🟢 Hal yang Sudah Baik

- **Layout sidebar + cards** menggunakan golden ratio — konsisten
- **Sticky sidebar** di desktop — user bisa scroll cards sambil konteks tetap terlihat
- **Active Focus / Soon badges** memberikan transparansi — sangat profesional
- **CLI-style text** (Next.js / Laravel / Go) menambah nuansa teknis

### 🟡 Terlalu Banyak "Soon" Services

5 dari 6 services berlabel "Soon" — ini bisa memberi kesan bahwa studio belum siap. 

**Rekomendasi:**
- Pertimbangkan menampilkan hanya services yang aktif di homepage
- Tampilkan daftar lengkap di `/services` page saja
- Atau ubah label dari "Soon" menjadi sesuatu yang lebih positif seperti "Expanding" atau "Available on Request"

### 🟡 Service Cards Tidak Clickable

Cards tidak mengarah ke mana-mana. User mungkin mengharapkan bisa klik card untuk detail lebih lanjut.

**Rekomendasi:** Tambahkan link ke `/services#service-name` atau ke contact form yang sudah pre-fill service type.

---

## 5. Team Section (Homepage)

### 🟢 Hal yang Sudah Baik

- **Compact card design** dengan avatar, role, bio — informasi cukup
- **Hover effects** (translate-y, image scale, text color change) — smooth
- **Social links** dengan proper aria-labels

### 🟡 LinkedIn Link Generik

**File:** `Home.jsx` (baris 85)
```jsx
href="https://linkedin.com"
```

Semua LinkedIn button mengarah ke `linkedin.com` root — bukan profil individu. Ini akan membingungkan user.

**Rekomendasi:** Isi URL LinkedIn yang benar per member, atau sembunyikan jika belum ada.

### 🟡 Team Section Hardcoded di Homepage

Team section ditulis langsung di `Home.jsx` (baris 29-97) alih-alih sebagai komponen terpisah. Ini bertentangan dengan pola section components yang digunakan untuk HeroSection, ServicesSection, dll.

**Rekomendasi:** Extract ke `components/sections/TeamSection.jsx` untuk konsistensi.

---

## 6. Projects Section

### 🟢 Hal yang Sudah Baik

- **Card layout** konsisten dengan design system
- **Metadata** (stars, contributors) menambah credibility
- **Category badge** di gambar — mudah di-scan

### 🟡 Gambar Proyek dari Unsplash — Generik

Semua project images menggunakan stock photos dari Unsplash yang tidak relevan dengan project sebenarnya. Ini bisa menurunkan trust karena terlihat sebagai placeholder.

**Rekomendasi:**
- Gunakan screenshot atau mockup proyek yang sesungguhnya
- Jika belum ada, buat mockup di Figma lalu export

### 🟡 GitHub Links Semua Sama

**File:** `homepage.js` (baris 371, 383, 395)

Semua project mengarah ke `https://github.com/untrustnova` — root org, bukan repo spesifik.

**Rekomendasi:** Link ke repository spesifik untuk setiap proyek.

---

## 7. CTA Section

### 🟢 Hal yang Sudah Baik

- **Clean layout** — sederhana dan fokus
- **Dual button** (Email + Discord) memberikan pilihan
- **Subtle blur accent** di background — detail bagus

### 🟡 CTA Kurang Impactful

Secara visual, CTA section terlihat **terlalu mirip** dengan card biasa. Tidak ada elemen yang membuat section ini stand out.

**Rekomendasi:**
- Tambahkan gradient background atau warna yang berbeda
- Gunakan ukuran font yang lebih besar
- Atau tambahkan testimonial/social proof mini sebelum CTA

---

## 8. Footer

### 🟢 Hal yang Sudah Baik

- **4-column grid** terstruktur (Brand, Sitemap, Resources, Newsletter)
- **Social media links** dengan hover effects
- **Newsletter form** dengan success state
- **Product links** dengan deskripsi — informatif

### 🟡 Footer Menampilkan Links ke Halaman yang Di-comment Out

Footer sitemap menampilkan link ke:
- `/pricing` — link aktif di footer
- `/blog` — link aktif di footer

Padahal kedua nav link ini **di-comment di header**. User bisa klik dari footer tapi tidak menemukan cara kembali via navigasi utama.

**Rekomendasi:** Sinkronkan sitemap footer dengan navigasi header. Jika halaman belum siap untuk navigation, juga sembunyikan dari footer.

### 🟡 Footer Brand Name Tidak Support Dark Mode

**File:** `Footer.jsx` (baris 193-195)
```jsx
<span className="text-xl font-bold font-heading text-brand-black tracking-tight">
  Novarsity
</span>
```

Menggunakan `text-brand-black` tanpa dark mode variant. Di dark mode, brand name mungkin kurang kontras.

**Rekomendasi:** Tambahkan `dark:text-white` seperti di header.

---

## 9. Contact Page

### 🟢 Hal yang Sudah Baik

- **Two-column layout** (Form + FAQ) — standar dan efektif
- **FAQ accordion** menggunakan `<details>` — semantic HTML, accessible by default
- **Toast notification** untuk success/error — UX feedback baik
- **Dark card** untuk urgent contact — visual hierarchy bagus
- **Loading state** di submit button dengan spinner — professional

### 🟡 Form Tidak Memiliki Client-Side Validation Feedback

Form hanya menggunakan HTML5 `required` attribute. Tidak ada:
- Inline error messages
- Visual feedback saat field invalid
- Character count untuk message

**Rekomendasi:** Tambahkan real-time validation dengan visual feedback (border merah, pesan error di bawah field).

### 🟡 Placeholder Phone Menggunakan Format Lokal

```jsx
placeholder="+62 812-3456-7890"
```

Untuk audience internasional, placeholder ini kurang universal.

---

## 10. Individual Pages

### Services Page

**🟢 Baik:**
- Grid 3-column clean
- Feature bullet points per service
- CTA card di bawah

**🟡 Improvement:**
- Semua cards memiliki animasi delay yang sama (`delay: 0.1`) — seharusnya bertahap
- Tidak ada search/filter untuk services

### Pricing Page

**🟢 Baik:**
- Tab selector per service category
- Currency toggle USD/IDR dengan live exchange rate
- "Roadmap" state untuk services yang belum aktif
- Popular card dengan scale effect

**🟡 Improvement:**
- Feature comparison table tidak ada — user harus membandingkan cards secara manual
- Price cards bisa terlihat overwhelming dengan 6 kategori × 3 tiers
- Konten pricing belum diterjemahkan (plan names, descriptions, features masih English walau UI dipilih Indonesian)

### Projects Page

**🟢 Baik:**
- Filter tabs fungsional
- Layout animation via Framer Motion `layout` prop

**🟡 Improvement:**
- Tidak mendukung multi-bahasa
- Semua proyek memiliki tahun "2026" yang statis
- Tidak ada link ke live demo

### Team Page

**🟢 Baik:**
- Role stats counter bagus
- Alternating card layout (kiri-kanan) menarik
- Expertise tags informatif

**🟡 Improvement:**
- LinkedIn icon ada tapi non-functional (cursor-not-allowed) — lebih baik sembunyikan jika belum ada
- Tidak ada "availability" atau "open for collaboration" indicator

### Blog Page & Detail

**🟢 Baik:**
- Featured articles section
- Search bar fungsional
- Category filter
- Blog detail page memiliki author bio, related posts, tags, share buttons

**🟡 Improvement:**
- Blog detail page **tidak mendukung dark mode** — `bg-white` hardcoded tanpa `dark:` variant (baris 262)
- Author avatar selalu sama (`witthayanuraks.png`) untuk semua posts (baris 296, 393)
- Tags di blog detail menggunakan styling berbeda dari design system (`bg-gray-100 text-gray-600` vs primary-based)
- Discussion section adalah placeholder — pertimbangkan integrasi Giscus/Disqus atau hapus
- No table of contents untuk artikel panjang

---

## 11. Design System & Consistency

### 🟡 Inkonsistensi Warna di Dark Mode

Beberapa halaman memiliki background yang berbeda:

| Halaman | Light Background | Dark Background |
|---|---|---|
| Layout | `bg-background` | via CSS var |
| Contact | `bg-white` | `dark:bg-[#080b11]` |
| Services | `bg-white` | `dark:bg-[#080b11]` |
| Pricing | `bg-white` | `dark:bg-[#080b11]` |
| Team | `bg-white` | `dark:bg-[#080b11]` |
| Projects | `bg-white` | `dark:bg-[#080b11]` |
| Blog | `bg-white` | `dark:bg-[#080b11]` |
| Blog Detail | `bg-white` | ❌ **Tanpa dark variant** |

`#080b11` tidak sama dengan CSS variable `--background: #0d0e12`. Ini menyebabkan flash/perbedaan warna antar halaman di dark mode.

**Rekomendasi:** Gunakan `bg-background` secara konsisten di semua halaman.

### 🟡 Inkonsistensi Text Color Classes

Project mencampur beberapa pendekatan warna teks:

1. **Design system classes:** `text-foreground/60`, `text-brand-black`, `text-primary`
2. **Tailwind default classes:** `text-gray-500`, `text-gray-400`, `text-gray-600`

Halaman homepage sections konsisten menggunakan design system, tapi halaman standalone (`contact`, `services`, `pricing`, `blog`) banyak menggunakan Tailwind defaults.

**Rekomendasi:** Standarisasi ke design system classes di semua halaman.

### 🟡 Font Size yang Sangat Kecil

Beberapa elemen menggunakan font size yang **terlalu kecil** untuk readability:

| Element | Size | File |
|---|---|---|
| CLI text di services | `text-[10px]` | ServicesSection.jsx |
| Badge tags | `text-[8px]` | ServicesSection.jsx, ProjectsSection.jsx |
| Tech stack labels | `text-[9px]` | HeroSection.jsx |
| Mini stats labels | `text-[9px]` | HeroSection.jsx |
| Role badge team | `text-[10px]` | Home.jsx |

`text-[8px]` ≈ 8px — ini **di bawah standar minimum readability** (12px). Bahkan `text-[10px]` sangat sulit dibaca di mobile.

**Rekomendasi:** Minimum font size 11px untuk teks biasa, 10px hanya untuk label yang benar-benar sekunder.

---

## 12. Aksesibilitas (a11y)

### 🟡 Focus States Tidak Terlihat

Banyak interactive elements (nav links, buttons, cards) tidak memiliki visible focus state. Tailwind's default outline sering di-override oleh rounded corners dan custom styling.

**Rekomendasi:** Tambahkan `focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2` pada semua interactive elements.

### 🟡 Color Contrast Issues

Beberapa kombinasi warna tidak memenuhi WCAG AA standar:

| Text | Background | Kontras | Standar |
|---|---|---|---|
| `text-foreground/50` | `bg-background` | ~3.5:1 | ❌ Gagal AA |
| `text-foreground/40` | `bg-background` | ~2.8:1 | ❌ Gagal AA |
| `text-primary (#e2b340)` | `bg-white` | ~2.1:1 | ❌ Gagal AA untuk small text |
| `text-gray-400` | `bg-white` | ~3.6:1 | ❌ Gagal AA |

**Dampak:** User dengan low vision akan kesulitan membaca teks-teks ini.

**Rekomendasi:**
- Naikkan opacity untuk teks subteks minimum ke `/60` atau `/70`
- Pertimbangkan primary color yang lebih gelap untuk teks (bukan button)

### 🟡 Heading Hierarchy

Beberapa halaman memiliki masalah heading hierarchy:

- `blog/page.jsx` baris 140: `<h2>` digunakan sebelum `<h1>` di visual order
- Halaman home memiliki `<h2>` di setiap section tapi hanya satu `<h1>` — ini sebenarnya benar

### 🟡 Tidak Ada Skip Navigation

Tidak ada "Skip to main content" link untuk keyboard users. Ini membuat user keyboard harus tab melalui seluruh header navigation sebelum mencapai konten.

**Rekomendasi:**
```jsx
<a href="#main" className="sr-only focus:not-sr-only focus:absolute ...">
  Skip to main content
</a>
```

### 🟡 Image Alt Texts Bisa Lebih Deskriptif

Beberapa alt text hanya berisi nama/title tanpa konteks:
```jsx
alt={member.name}     // → "Muhammad Harris Maulana Saputra"
alt={project.title}    // → "Novarsity Web Framework"
```

**Rekomendasi:** Buat alt text yang lebih deskriptif:
```jsx
alt={`Portrait photo of ${member.name}, ${member.role}`}
alt={`Screenshot of ${project.title} project`}
```

---

## 13. Responsiveness & Mobile UX

### 🟡 Padding Tidak Konsisten

Halaman-halaman menggunakan padding yang berbeda:

| Halaman | Padding |
|---|---|
| Home sections | `px-8 lg:px-12` |
| Contact | `px-6` |
| Services | `px-6` |
| Pricing | `px-6` |
| Team | `px-6` |
| Projects | `px-6` |
| Blog | `px-6` |

**Rekomendasi:** Standarisasi padding ke satu nilai, misalnya `px-6 sm:px-8 lg:px-12`.

### 🟡 Pricing Cards Overlap di Tablet

**File:** `pricing/page.jsx` (baris 470)

Card yang popular memiliki `scale-105` yang bisa menyebabkan overlap dengan cards di samping pada viewport tablet.

### 🟡 Dot Background Boros di Mobile

```css
.image-dot {
  background-image: radial-gradient(var(--brand-border) 1px, transparent 1px);
  background-size: 16px 16px;
}
```

Pattern dot dengan size 16px sangat dense dan **tidak terlihat signifikan** di mobile, tapi tetap membutuhkan rendering resources.

**Rekomendasi:** Sembunyikan di mobile: `opacity-0 sm:opacity-[0.25]`

---

## 14. Animasi & Micro-Interactions

### 🟢 Hal yang Sudah Baik

- **Framer Motion** digunakan dengan `whileInView` untuk scroll-triggered animations — professional
- **Hover effects** konsisten (translate-y, scale, color transitions)
- **CSS transitions** smooth dengan `duration-300`
- **Marquee animation** untuk partners section tersedia
- **prefers-reduced-motion** sudah di-handle di `globals.css`

### 🟡 Semua Animasi `viewport: { once: true }`

Animasi hanya trigger sekali — bagus untuk performa, tapi bisa terasa "flat" saat revisit.

**Rekomendasi:** Pertimbangkan animasi ulang yang lebih halus saat kembali ke viewport (misalnya opacity subtil).

### 🟡 Tidak Ada Page Transition

Navigasi antar halaman terasa "abrupt" — tidak ada transisi masuk/keluar.

**Rekomendasi:** Implementasikan page transition dengan Framer Motion `AnimatePresence` atau Next.js `loading.jsx`.

### 🟡 404 Page Terlalu Sederhana

**File:** `not-found.jsx`

Halaman 404 hanya berisi teks sederhana tanpa:
- Ilustrasi
- Animasi
- Suggested links
- Search bar

**Rekomendasi:** Buat halaman 404 yang lebih engaging — ilustrasi custom, quick links ke halaman populer.

---

## 15. Dark Mode

### 🟢 Hal yang Sudah Baik

- **Implementasi via class strategy** (`document.documentElement.classList`) — robust
- **Flash prevention** via inline `<script>` di `<head>` — excellent
- **CSS variables** yang berubah per mode — maintainable
- **Custom scrollbar** yang mengikuti theme

### 🟡 Blog Detail Page Tidak Support Dark Mode

**File:** `blog/[slug]/page.jsx` (baris 262)

```jsx
<div className="py-20 bg-white relative">
```

Tidak ada `dark:bg-[#080b11]` — blog detail akan tetap putih di dark mode.

**Juga:**
- Tags section (baris 421): `bg-gray-100 text-gray-600` tanpa dark variant
- Author bio section (baris 386): `bg-brand-gray` — mungkin oke tapi perlu verifikasi
- Error boundary (baris 167): `bg-red-50` tanpa dark variant

### 🟡 Inkonsistensi Dark CTA Sections

CTA sections di beberapa halaman selalu dark (`bg-[#0b0f19]`), baik di light maupun dark mode. Di dark mode, ini membuat section ini **blend** dengan background dan kehilangan visual distinction.

**Rekomendasi:** Di dark mode, pertimbangkan CTA section yang lebih kontras — misalnya lighter background atau gradient.

---

## 16. Rekomendasi UI/UX Enhancement

### Prioritas Tinggi

1. **Loading/skeleton states** — Tambahkan skeleton loading untuk sections yang depend pada data
2. **Konsistenkan dark mode** di semua halaman, terutama blog detail
3. **Fix font sizes** — Minimum 11px, idealnya 12px untuk body text
4. **Tambahkan focus-visible states** pada semua interactive elements
5. **Sinkronkan footer & header navigation**

### Prioritas Menengah

6. **Page transitions** — Animasi halus antar halaman
7. **Scroll progress indicator** — Bar di atas halaman untuk blog articles
8. **Back to top button** — Floating button untuk halaman panjang
9. **Table of Contents** — Untuk blog article detail
10. **Breadcrumbs** — Untuk halaman dalam (blog detail, dll)

### Nice to Have

11. **Testimonial/social proof section** di homepage
12. **Custom 404 page** dengan ilustrasi
13. **Contact form dengan real validation**
14. **Animated number counters** di team stats
15. **Project detail pages** (bukan hanya GitHub links)
16. **Image gallery/lightbox** untuk project screenshots
17. **"Recently viewed" atau "Popular" sidebar** di blog

---

## 17. Component Extraction Suggestions

Beberapa pattern yang di-repeat dan bisa di-extract:

| Pattern | Digunakan Di | Saran Component |
|---|---|---|
| Section header (subtitle + title + desc) | Semua sections | `<SectionHeader />` |
| Page hero (badge + h1 + desc) | Semua pages | `<PageHero />` |
| Dark CTA banner | Services, Projects, Team, Pricing | `<DarkBanner />` |
| Rounded pill button | Header, Sections, Pages | `<PillButton />` |
| Social media icon row | Footer, Contact, Team | `<SocialLinks />` |
| Status badge (active/soon) | Services section/page | `<StatusBadge />` |
| Card hover animation classes | Semua cards | Tailwind `@apply` preset |

---

## 18. Design Token Audit

### Tokens yang Terdefinisi (globals.css)

```css
--background: #fafaf8 / #0d0e12
--foreground: #1a1a2e / #e8e6e1
--brand-black: #1a1a2e / #f0efe9
--brand-gray: #f0efe9 / #16171c
--brand-border: #e4e3df / #2a2b33
--primary: #e2b340
--primary-hover: #c49a2c
--primary-light: #fdf6e3 / #1a1a2e15
```

### Tokens yang TIDAK Terdefinisi tapi Sering Digunakan

| Warna | Penggunaan | Frekuensi |
|---|---|---|
| `#080b11` | Dark page backgrounds | 6 files |
| `#111622` | Dark CTA sections | 4 files |
| `#0b0f19` | Dark CTA sections | 4 files |
| `gray-400/500/600` | Text colors | 20+ instances |
| `emerald-500/400` | Status indicators | 5 files |

**Rekomendasi:** Definisikan token tambahan di CSS:
```css
:root {
  --surface-dark: #0b0f19;
  --surface-cta: #111622;
  --text-muted: theme('colors.gray.500');
  --text-subtle: theme('colors.gray.400');
  --status-success: theme('colors.emerald.500');
}
```

---

## 19. Quick Win Visual Improvements

- [ ] Tambahkan `dark:text-white` pada brand name di footer
- [ ] Fix blog detail dark mode (`dark:bg-[#080b11]` atau `bg-background`)
- [ ] Standarisasi padding halaman ke `px-6 sm:px-8 lg:px-12`
- [ ] Naikkan threshold scroll header ke 60-80px
- [ ] Fix semua LinkedIn links — isi URL asli atau sembunyikan
- [ ] Ganti stock photos projects dengan screenshots asli
- [ ] Sembunyikan dot background di mobile
- [ ] Tambahkan `focus-visible` ring pada nav links dan buttons
- [ ] Fix author avatar di blog detail — tampilkan avatar per author
- [ ] Tambahkan `loading.jsx` skeleton untuk page transitions
