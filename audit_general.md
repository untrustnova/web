# 🔍 Audit General — Novarsity Web Project

> **Auditor:** Antigravity AI  
> **Tanggal:** 7 Juni 2026  
> **Stack:** Next.js 16 · React 19 · Tailwind CSS v4 · Framer Motion · Lenis

---

## Ringkasan Eksekutif

Novarsity adalah website studio teknologi kreatif berbasis Next.js 16 dengan fitur multi-bahasa (EN/ID), dark mode, dan arsitektur component-based. Secara keseluruhan, codebase sudah cukup rapi dan well-organized, namun terdapat beberapa **isu arsitektur kritis**, **kebocoran performa**, dan **potensi improvement** yang signifikan.

### Skor Keseluruhan

| Kategori | Skor | Catatan |
|---|---|---|
| Arsitektur & Struktur | ⭐⭐⭐⭐ | Baik, tapi layout.jsx bermasalah |
| Performa | ⭐⭐⭐ | Banyak peluang optimasi |
| SEO | ⭐⭐⭐ | Metadata baik, tapi SSR terhambat |
| Keamanan | ⭐⭐⭐⭐ | Cukup aman, minor fixes |
| Kualitas Kode | ⭐⭐⭐⭐ | Konsisten, beberapa duplikasi |
| Internationalisasi | ⭐⭐⭐ | Fungsional, tapi inkonsisten |
| Fitur & Kelengkapan | ⭐⭐⭐ | Beberapa fitur di-comment out |

---

## 1. Arsitektur & Struktur Kode

### 🔴 Kritis: `layout.jsx` menggunakan `"use client"`

**File:** `src/app/layout.jsx` (baris 1)

Ini adalah masalah **paling kritis** di seluruh project. Root layout di Next.js App Router seharusnya adalah **Server Component**, bukan Client Component.

**Dampak:**
- **Metadata `export const metadata`** di `page.jsx` **tidak akan berfungsi** karena parent layout-nya sudah client component. Next.js hanya memproses metadata export di tree Server Component.
- **Seluruh halaman** menjadi client-rendered, menghilangkan keunggulan SSR/SSG Next.js.
- **Bundle size membesar** karena semua komponen ikut masuk ke client bundle.
- **SEO rusak** — crawler tidak mendapat meta tag dari server.

**Solusi yang Direkomendasikan:**
```jsx
// layout.jsx — hapus "use client"
// Pindahkan LanguageProvider dan ReactLenis ke wrapper client terpisah
// Gunakan generateMetadata() atau metadata export di layout
```

### 🟡 `root.jsx` Tidak Digunakan

**File:** `src/app/root.jsx`

File ini hanya me-render `{children}` tanpa logika apapun. Dead code yang bisa dihapus.

### 🟡 Duplikasi `ReactLenis`

**File:** `src/app/layout.jsx` (baris 51) dan `src/app/page.jsx` (baris 82)

`ReactLenis root` di-render **dua kali** — di layout dan di halaman home. Ini bisa menyebabkan konflik smooth scrolling dan overhead performa.

### 🟢 Struktur Folder

Struktur folder cukup clean:
```
src/
├── app/          → Routing (page.jsx per route)
├── components/   → Reusable UI components  
│   ├── meta/     → Header, Footer, Motd
│   ├── sections/ → Homepage sections
│   └── icons/    → (kosong)
├── data/         → Static data (homepage.js)
└── lib/          → Context, utils, translations
```

**Saran:** Folder `icons/` kosong, bisa dihapus. Pertimbangkan menambahkan folder `hooks/` untuk custom hooks.

---

## 2. Optimalisasi Performa

### 🔴 Semua Halaman `"use client"` — Tidak Ada SSR

**Setiap halaman** di project ini menggunakan `"use client"`:
- `src/app/page.jsx` → imports client component `Home.jsx`
- `src/app/contact/page.jsx` → `"use client"` (baris 1)
- `src/app/services/page.jsx` → `"use client"` (baris 1)
- `src/app/pricing/page.jsx` → `"use client"` (baris 1)
- `src/app/projects/page.jsx` → `"use client"` (baris 1)
- `src/app/team/page.jsx` → `"use client"` (baris 1)
- `src/app/blog/page.jsx` → `"use client"` (baris 1)
- `src/app/blog/[slug]/page.jsx` → `"use client"` (baris 1)

**Dampak:**
- Seluruh konten dikirim sebagai JavaScript dan di-render di client → **FCP/LCP lambat**
- Google bot mungkin tidak melihat konten → **SEO terpengaruh**
- **Tidak ada caching** di server level

**Solusi:** Refactor ke pola Server Component + Client Component boundary:
- Halaman statis (services, team, projects) → Server Component
- Interaktivitas (form, filter, toggle) → Client Component kecil

### 🔴 Penggunaan `<img>` Bukan `<Image>` dari Next.js

**File yang terdampak:**
- `Home.jsx` (baris 55) — Team member images
- `ProjectsSection.jsx` (baris 49) — Project images
- `BlogSection.jsx` (baris 48) — Blog images
- `blog/page.jsx` (baris 153, 213) — Blog listing images
- `blog/[slug]/page.jsx` (baris 295, 327, 393) — Blog detail images
- `team/page.jsx` (baris 94) — Team images
- `projects/page.jsx` (baris 155) — Project images

Semua menggunakan tag `<img>` standar HTML dengan `eslint-disable-next-line @next/next/no-img-element`.

**Dampak:**
- **Tidak ada lazy loading otomatis** (meskipun ada `loading="lazy"`)
- **Tidak ada responsive image generation** (srcSet, sizes)
- **Tidak ada blur placeholder** — layout shift saat loading
- **Tidak ada automatic format conversion** (WebP/AVIF)

**Solusi:** Gunakan `<Image>` dari `next/image` dengan remote patterns yang sudah dikonfigurasi.

### 🟡 Bundle Size — 3 Icon Libraries Sekaligus

Project menggunakan **3 library icon** secara bersamaan:
1. `lucide-react` — digunakan di hampir semua file
2. `@tabler/icons-react` — hanya untuk GitHub, Instagram, LinkedIn, dll
3. `@gravity-ui/icons` — terdaftar di dependencies tapi **tidak digunakan sama sekali**

**Dampak:** Setiap library menambah bundle size. Tabler icons + Lucide icons overlap.

**Solusi:**
- Hapus `@gravity-ui/icons` dari dependencies
- Pertimbangkan konsolidasi ke satu library (Lucide sudah sangat lengkap)

### 🟡 Translations File Terlalu Besar (51KB)

**File:** `src/lib/translations.js` — 1191 baris, 51KB

Seluruh translations (EN + ID) dimuat sebagai **satu bundle JavaScript** ke client. Ini termasuk data pricing yang di-duplikasi antara `translations.js` dan `pricing/page.jsx`.

**Solusi:**
- Split translations per-halaman menggunakan dynamic import
- Atau pindahkan ke i18n framework yang mendukung lazy loading (next-intl, dll)

### 🟡 Data Hardcoded di Page Components

**File yang terdampak:**
- `projects/page.jsx` — data projects di-hardcode di baris 11-87
- `blog/page.jsx` — data blog di-hardcode di baris 15-61
- `blog/[slug]/page.jsx` — data blog lengkap + MDX content di baris 22-151
- `pricing/page.jsx` — pricing plans di baris 21-303

Data yang sama juga ada di `data/homepage.js`. Terjadi **duplikasi data** antara:
- `homepage.js` → `latestProjects` vs `projects/page.jsx` → `projects`
- `homepage.js` → `latestBlogs` vs `blog/page.jsx` → `blogPosts`
- `homepage.js` → `homepageSamplePlans` vs `pricing/page.jsx` → `pricingPlansByService`

**Solusi:** Sentralisasi semua data ke `src/data/` dan import dari sana.

### 🟢 React Compiler Diaktifkan

`next.config.mjs` sudah mengaktifkan `reactCompiler: true` — ini bagus untuk auto-memoization.

### 🟢 Lenis Smooth Scrolling

Penggunaan Lenis untuk smooth scrolling sudah tepat dan memberikan UX premium.

---

## 3. SEO & Metadata

### 🔴 Metadata Export Tidak Efektif

**File:** `src/app/page.jsx` (baris 10-77)

`export const metadata` hanya bekerja di **Server Components**. Karena `layout.jsx` sudah `"use client"`, metadata ini kemungkinan besar **tidak di-render ke HTML** oleh Next.js.

**Dampak sangat besar pada:**
- Open Graph tags
- Twitter Card tags
- Google indexing
- Canonical URLs
- Robots directives

### 🟡 Halaman Lain Tidak Punya Metadata

Halaman-halaman berikut **tidak memiliki `export const metadata`**:
- `/services` — tidak ada title/description
- `/pricing` — tidak ada title/description
- `/projects` — tidak ada title/description
- `/team` — tidak ada title/description
- `/blog` — tidak ada title/description
- `/blog/[slug]` — tidak ada dynamic metadata (generateMetadata)
- `/contact` — tidak ada title/description

### 🟡 Typo di Metadata

**File:** `src/app/page.jsx` (baris 6)

```js
const title = "Novarsity - Solution for Your Bussiness";
//                                          ^^^^^^^^^ Typo: seharusnya "Business"
```

### 🟡 Verifikasi Google Belum Dikonfigurasi

```js
verification: { google: "verification-code" }  // Masih placeholder
```

### 🟡 OG Image Tidak Ada

```js
images: [{ url: "/image.webp" }]  // File ini tidak ada di /public
```

Hanya ada `icon.png`, `icon.svg`, `icon-reverse.png`, dan `shiroko-up-lift.png` di `/public`.

---

## 4. Keamanan

### 🟢 Email Obfuscation

**File:** `contact/page.jsx` (baris 16)
```js
const emailTarget = atob("dW50cnVzdG5vdmEyNUBnbWFpbC5jb20=");
```
Email di-encode dengan base64 untuk menghindari scraping bot. Baik.

### 🟢 External Links Aman

Semua external links menggunakan `rel="noopener noreferrer"` — sudah benar.

### 🟡 `suppressHydrationWarning` di `<html>`

**File:** `layout.jsx` (baris 26)

Ini bisa menyembunyikan hydration errors yang sebenarnya perlu di-fix.

### 🟡 Wildcard Remote Image Patterns

**File:** `next.config.mjs` (baris 6-11)
```js
images: {
  remotePatterns: [{ protocol: "https", hostname: "**", pathname: "**" }]
}
```

Mengizinkan **semua hostname** untuk remote images. Ini membuka potensi SSRF jika ada user-generated content.

**Solusi:** Batasi ke hostname yang digunakan saja:
```js
remotePatterns: [
  { protocol: "https", hostname: "images.unsplash.com" },
  { protocol: "https", hostname: "github.com" },
]
```

### 🟡 Scroll Handler Tanpa Throttle/Debounce

**File:** `Header.jsx` (baris 43-53)

Scroll event listener berjalan di **setiap pixel scroll** tanpa throttle. Ini bisa menyebabkan janky scrolling terutama di mobile.

**Solusi:** Gunakan `requestAnimationFrame` atau throttle via Lenis scroll callback.

---

## 5. Internationalisasi (i18n)

### 🟡 Inkonsistensi Penggunaan Translations

Beberapa halaman menggunakan translations system, beberapa tidak:

| Halaman | Menggunakan `translations`? |
|---|---|
| Home | ✅ Ya |
| Services | ✅ Ya |
| Pricing | ✅ Sebagian |
| Contact | ✅ Ya |
| Team | ✅ Ya |
| Projects | ❌ Hardcoded English |
| Blog | ❌ Hardcoded English |
| Blog [slug] | ❌ Hardcoded English |
| Not Found | ❌ Hardcoded English |
| Motd | ❌ Hardcoded English |
| Partners | ❌ Hardcoded English |

### 🟡 Inline Translation Logic di Components

Beberapa komponen menggunakan inline ternary (`lang === "id" ? ... : ...`) alih-alih sistem translations. Contoh:

- `ProjectsSection.jsx` (baris 20-28)
- `contact/page.jsx` (baris 108-112, 149-154, 276, dst.)
- `pricing/page.jsx` (baris 368-372, 569-574)

Ini membuat maintenance lebih sulit dan rentan inkonsistensi.

### 🟡 Language Flash

Saat initial load, bahasa default di `LanguageContext.jsx` adalah `"id"` (baris 8), tetapi script di `layout.jsx` membaca `localStorage`. Ini bisa menyebabkan flash of wrong language content sebelum `useEffect` selesai.

---

## 6. Fitur & Kelengkapan

### 🟡 Banyak Fitur Di-Comment Out

Fitur-fitur berikut ada kodenya tapi di-comment out:
- **PartnersSection** — `Home.jsx` baris 5, 24
- **PricingSection** — `Home.jsx` baris 8, 99
- **BlogSection** — `Home.jsx` baris 10, 101
- **Pricing nav link** — `Header.jsx` baris 127-136
- **Blog nav link** — `Header.jsx` baris 158-166

Namun, **halaman-halaman ini tetap bisa diakses** via URL (`/pricing`, `/blog`) dan **ada di footer sitemap** (`Footer.jsx` baris 120-139). Ini membuat UX tidak konsisten — user bisa sampai ke halaman pricing/blog dari footer tapi tidak dari nav.

### 🟡 Newsletter Form Tidak Fungsional

**File:** `Footer.jsx` — `NewsletterForm` (baris 27-82)

Form newsletter hanya melakukan visual feedback (`setSubscribed(true)`) tanpa integrasi email service. Tidak ada API call atau third-party integration.

### 🟡 Contact Form Hanya `mailto:`

**File:** `contact/page.jsx` (baris 38-67)

Form contact "mengirim" pesan dengan membuka `mailto:` link. Ini bukan pengalaman yang ideal — banyak user tidak memiliki email client yang terkonfigurasi.

**Saran:** Integrasikan dengan service seperti Formspree, EmailJS, atau backend API.

### 🟡 Blog Tidak Memiliki CMS

Semua blog content hardcoded di `blog/[slug]/page.jsx` sebagai string MDX. Untuk production, pertimbangkan:
- Markdown files di filesystem
- Headless CMS (Contentlayer, Sanity, Strapi)
- MDX files di `content/` folder

### 🟡 Internship Link di Motd Mengarah ke Route Tidak Ada

**File:** `Motd.jsx` (baris 11)
```jsx
href="/internship?sc=&ca_source=homepage&type=content-affiliate"
```
Route `/internship` tidak ada di project — akan menampilkan 404.

---

## 7. Developer Experience

### 🟢 Biome Linter Terkonfigurasi

`biome.json` sudah well-configured dengan rules untuk React dan Next.js. Organize imports juga aktif.

### 🟢 React Compiler

`babel-plugin-react-compiler` sudah diinstal dan diaktifkan — mengurangi kebutuhan manual `useMemo`/`useCallback`.

### 🟡 Path Alias `@/` Terkonfigurasi Tapi Tidak Digunakan

`jsconfig.json` mendefinisikan `@/*` → `./src/*`, tapi semua import menggunakan relative paths:
```js
import { useLanguage } from "../../lib/LanguageContext";  // Bisa jadi @/lib/LanguageContext
```

### 🟡 Tidak Ada Testing

Tidak ditemukan:
- Unit tests
- Integration tests
- E2E tests
- Test configuration

### 🟡 `cn()` Utility Tidak Digunakan

**File:** `src/lib/utils.js`

Fungsi `cn()` (clsx + tailwind-merge) tersedia tapi **tidak digunakan di manapun**. Semua className ditulis sebagai template literal.

---

## 8. Dependencies

### Analisis Dependencies

| Package | Versi | Status |
|---|---|---|
| next | 16.0.5 | ✅ Terbaru |
| react | 19.2.0 | ✅ Terbaru |
| tailwindcss | ^4.3.0 | ✅ v4 |
| framer-motion | ^12.40.0 | ✅ Terbaru |
| @heroui/react | ^3.1.0 | 🟡 Diimpor tapi jarang digunakan |
| @heroui/styles | ^3.1.0 | 🟡 Hanya di globals.css `@import` |
| @gravity-ui/icons | ^2.18.0 | 🔴 Tidak digunakan |
| simple-icons | ^16.22.0 | 🟡 Tidak terlihat digunakan |
| vaul | ^1.1.2 | 🟡 Tidak terlihat digunakan |
| sonner | ^2.0.7 | 🟡 Tidak terlihat digunakan |
| next-mdx-remote | ^5.0.0 | ✅ Digunakan di blog |
| lenis | ^1.3.23 | ✅ Digunakan untuk smooth scroll |
| axios | ^1.17.0 | 🟡 Tidak terlihat digunakan (fetch dipakai) |

**Dependencies yang bisa dihapus:** `@gravity-ui/icons`, `simple-icons`, `vaul`, `sonner`, `axios` — total bisa mengurangi ~200KB+ dari `node_modules`.

---

## 9. Prioritas Perbaikan

### 🔴 Prioritas Tinggi (Harus Segera)

1. **Hapus `"use client"` dari `layout.jsx`** — Buat wrapper client component terpisah
2. **Hapus duplikasi `ReactLenis`** — Cukup di layout saja
3. **Migrasi ke `<Image>` dari Next.js** — Untuk semua gambar
4. **Fix metadata** — Pastikan berfungsi dengan Server Component layout
5. **Tambahkan metadata ke semua halaman**

### 🟡 Prioritas Menengah

6. Konsolidasi icon libraries (hapus yang tidak terpakai)
7. Sentralisasi data — hapus duplikasi antara `homepage.js` dan page files
8. Konsistenkan penggunaan translations di semua halaman
9. Throttle scroll handler di Header
10. Batasi remote image patterns di `next.config.mjs`

### 🟢 Prioritas Rendah

11. Migrasi import ke path alias `@/`
12. Hapus file unused (`root.jsx`, folder `icons/`)
13. Hapus dependencies yang tidak terpakai
14. Tambahkan testing framework
15. Integrasikan contact form dengan email service

---

## 10. Checklist Quick Wins

- [ ] Fix typo "Bussiness" → "Business" di `page.jsx`
- [ ] Tambahkan file `/public/image.webp` untuk OG image
- [ ] Hapus `@gravity-ui/icons` dari `package.json`
- [ ] Hapus `root.jsx`
- [ ] Fix link `/internship` di `Motd.jsx` atau hapus Motd
- [ ] Gunakan `cn()` utility yang sudah ada
- [ ] Ganti `google: "verification-code"` dengan kode verifikasi asli atau hapus
