# Project Progress Log — Urdu Bazar Publisher Websites

---

## Phase 1 — Foundation ✅ COMPLETE

**Date:** 2026-05-31

### Completed
- [x] `plan.md` written with full project spec
- [x] Root `package.json` with npm workspaces (`sites/*`)
- [x] `shared/fonts.css` — Google Fonts CDN imports + CSS custom properties
- [x] `shared/tailwind.preset.cjs` — RTL Tailwind preset (logical properties, Urdu font sizes)
- [x] `shared/components/BaseLayout.astro` — `<html lang="ur" dir="rtl">` shell (reference)
- [x] `shared/components/BookCard.astro` — `<img>` slot + title + author + blurb + badge
- [x] `shared/components/NavBar.astro` — RTL sticky nav, CSS-only mobile toggle
- [x] `shared/components/Footer.astro` — 3-column RTL footer
- [x] `shared/placeholder.svg` — decorative Urdu book cover SVG
- [x] `.github/workflows/deploy.yml` — GitHub Action: builds all 10 sites → deploys to gh-pages
- [x] `README.md` — full project README with dev + deploy guide
- [x] All 10 site directories scaffolded under `sites/`
- [x] All 10 `package.json` files (Astro 4.16 + Tailwind + @astrojs/tailwind)
- [x] All 10 `astro.config.mjs` files (GH Pages base path + outDir per site)
- [x] All 10 `tailwind.config.cjs` files (extends shared preset + site theme colors)
- [x] Shared components + `placeholder.svg` copied into all 10 sites
- [x] `public/images/books/README.md` created in all 10 sites
- [x] `npm install` — all workspace dependencies installed

---

## Phase 2 — Pilot Site 01: Sang-e-Meel ✅ COMPLETE

**Date:** 2026-05-31

**Theme:** Heritage — deep maroon (#6b1f2a) + antique gold (#c8a96e) + parchment cream  
**Publisher:** سنگِ میل پبلیکیشنز — literature, history, classics

### Files Created
- [x] `src/env.d.ts`
- [x] `src/styles/theme.css` — full heritage theme (hero, cards, timeline, contact, footer)
- [x] `src/layouts/SiteLayout.astro`
- [x] `src/pages/index.astro` — hero, 4 featured books, about teaser, stats banner
- [x] `src/pages/about.astro` — history, mission, 8-milestone timeline, founder image slot
- [x] `src/pages/catalog.astro` — 12 BookCards with image slots (Urdu literature classics)
- [x] `src/pages/contact.astro` — address, phone, email, hours, map placeholder
- [x] Build: **4 pages — clean, no errors, no warnings**

### Urdu Content
Books: آگ کا دریا، خاک اور خون، بانگِ درا، میرا داغستان، ٹوبہ ٹیک سنگھ، راجہ گدھ، نقشِ فریادی، اداس نسلیں، شکست، پیارِ کا پہلا شہر، زمین اور فلک، ہم سفر

---

## Phase 3 — Batch A: Sites 02–04 ✅ COMPLETE

**Date:** 2026-05-31

### Site 02: Ferozsons ✅
- **Theme:** Academic — navy (#1a2f5e) + red (#c0392b) + white
- **Publisher:** فیروز سنز — dictionaries, textbooks, educational, children's
- **Font:** Noto Nastaliq Urdu (no Gulzar — structured academic feel)
- **Built:** 4 pages — clean
- **Books:** Feroz-ul-Lughat, Urdu grammar, Quaid-e-Azam biography, children's books

### Site 03: Maktaba-e-Daniyal ✅
- **Theme:** Literary Minimal — cream (#f5f0e8) + charcoal (#2c2c2c) + warm brown
- **Publisher:** مکتبۂ دانیال — Faiz, Manto, Ismat, progressive literature
- **Font:** Gulzar headings + Noto Nastaliq Urdu body
- **Built:** 4 pages — clean
- **Books:** Faiz, Manto, Ismat Chughtai, Qurratulain Hyder, Ahmad Faraz

### Site 04: Book Corner ✅
- **Theme:** Modern — teal (#0d7c7c) + amber (#f0a500), rounded cards
- **Publisher:** بک کارنر — modern bestsellers, biographies, self-help
- **Font:** Noto Nastaliq Urdu
- **Built:** 4 pages — clean
- **Books:** Imran Khan, Malala, Pervez Musharraf, self-help, popular fiction

---

## Phase 4 — Batch B: Sites 05–07 ✅ COMPLETE

**Date:** 2026-05-31

### Site 05: Ilm-o-Irfan Publishers ✅
- **Theme:** Spiritual — emerald (#1a5c2e) + gold (#c8a96e), CSS geometric Islamic patterns
- **Publisher:** علم و عرفان پبلشرز — Islamic books, Tafseer, Hadith, Seerah
- **Font:** Gulzar headings + Noto Nastaliq Urdu body + Noto Naskh Arabic
- **Built:** 4 pages — clean
- **Special:** Bismillah in Arabic in hero, Islamic geometric CSS pattern in background
- **Books:** Tafseer Ibn Kathir, Riyadh-us-Saliheen, Seerah Ibn Hisham, Sahih Bukhari

### Site 06: Al-Faisal Nashran ✅
- **Theme:** Warm — beige (#fdf8f2) + dark brown (#5c3d1e) + antique gold
- **Publisher:** الفیصل ناشران — Islamic educational, school textbooks, curriculum
- **Font:** Gulzar headings + Noto Nastaliq Urdu body
- **Built:** 4 pages — clean
- **Books:** Islamic Studies textbooks (grade-wise), Urdu grammar, Arabic learning, Seerah for students

### Site 07: Fiction House ✅
- **Theme:** Bold DARK — black (#111111) background, yellow (#f5c518) accent, magazine style
- **Publisher:** فکشن ہاؤس — popular fiction, thriller, romance, international translations
- **Font:** Noto Nastaliq Urdu
- **Built:** 4 pages — clean
- **Special:** Full dark theme — only site with dark body background
- **Books:** Nimra Ahmad, Farhat Ishtiaq, Dan Brown/Sidney Sheldon/Jeffrey Archer Urdu translations

---

## Phase 5 — Batch C: Sites 08–10 ✅ COMPLETE

**Date:** 2026-05-31

### Site 08: Jahangir Book Depot ✅
- **Theme:** Classic Bazaar — deep red (#8b1c1c) + cream (#f5e6c8), traditional layout
- **Publisher:** جہانگیر بک ڈپو — oldest general bookseller (est. ~1925), all subjects
- **Font:** Noto Nastaliq Urdu
- **Built:** 4 pages — clean
- **Books:** Textbooks, dictionary, encyclopedia, atlas, school reference books

### Site 09: Takhleeqat ✅
- **Theme:** Artistic — purple (#6b21a8) → pink (#ec4899) gradient, vibrant creative
- **Publisher:** تخلیقات — contemporary poetry, modern Urdu writing, emerging writers
- **Font:** Gulzar headings + Noto Nastaliq Urdu body
- **Built:** 4 pages — clean
- **Special:** Purple→pink gradient hero, poetry sher (Ahmad Faraz) as centerpiece
- **Books:** Faraz, Parveen Shakir, Kishwar Naheed, Fahmida Riaz, Zehra Nigah

### Site 10: Mavra Publishers ✅
- **Theme:** Editorial — soft rose (#9d4e6b) + ivory (#fff9fb) + gold, elegant feminine
- **Publisher:** ماورا پبلشرز — women writers, quality fiction, poetry by women
- **Font:** Gulzar headings + Noto Nastaliq Urdu body
- **Built:** 4 pages — clean
- **Special:** Floral SVG ornament, Parveen Shakir sher in hero, خواتین قلمکار feature
- **Books:** Parveen Shakir, Bano Qudsia, Fahmida Riaz, Ismat Chughtai, Zehra Nigah

---

## Phase 6 — Polish ✅ COMPLETE

**Date:** 2026-05-31

### Completed
- [x] `public-root/index.html` — RTL root landing page in Urdu, links to all 10 sites, color-coded publisher cards
- [x] Per-site `README.md` created for all 10 sites (image drop instructions, dev/build commands, config guide)
- [x] `dist/index.html` — root landing page copied to dist
- [x] `dist/.nojekyll` — GitHub Pages `_astro/` folder fix
- [x] Full build verified: **all 10 sites × 4 pages = 40 pages built successfully**
- [x] Individual build verification for all 10 sites — all clean with no errors
- [x] `PROGRESS.md` updated

---

## Final Build Summary

| Site | Publisher | Pages | Status |
|---|---|---|---|
| 01-sang-e-meel | سنگِ میل پبلیکیشنز | 4 | ✅ |
| 02-ferozsons | فیروز سنز | 4 | ✅ |
| 03-maktaba-e-daniyal | مکتبۂ دانیال | 4 | ✅ |
| 04-book-corner | بک کارنر | 4 | ✅ |
| 05-ilm-o-irfan | علم و عرفان پبلشرز | 4 | ✅ |
| 06-al-faisal-nashran | الفیصل ناشران | 4 | ✅ |
| 07-fiction-house | فکشن ہاؤس | 4 | ✅ |
| 08-jahangir-book-depot | جہانگیر بک ڈپو | 4 | ✅ |
| 09-takhleeqat | تخلیقات | 4 | ✅ |
| 10-mavra-publishers | ماورا پبلشرز | 4 | ✅ |
| **TOTAL** | **10 sites** | **40 pages** | **✅ ALL COMPLETE** |

---

## Deliverables Checklist

- [x] 10 independently buildable Astro sites
- [x] Each produces static `dist/` deployable to GH Pages
- [x] All sites: `lang="ur"` `dir="rtl"`, Nastaliq fonts, Urdu content
- [x] All `<img>` slots with `placeholder.svg` onerror fallback
- [x] All contact info uses placeholders
- [x] One GitHub Action deploying all to GH Pages (`deploy.yml`)
- [x] Root landing page indexing all 10 (`public-root/index.html`)
- [x] Per-site README with image drop instructions
- [x] Top-level README with dev + deploy guide
- [x] `plan.md` with full project specification
- [x] `PROGRESS.md` updated after each phase

---

---

## Phase 7 — Real Book Cover Images ✅ COMPLETE

**Date:** 2026-05-31

### What was done
- Sourced real book cover image URLs from **Open Library** (covers.openlibrary.org) — all free, no auth required
- Verified 30 cover IDs return real JPEG images (>5KB each)
- Fixed `BookCard.astro` in all 10 sites to handle absolute external URLs (added `src.startsWith('http')` check)
- Updated **index.astro** (4 featured books) and **catalog.astro** (12 books) in all 10 sites
- **Total: 160 book cover image slots now show real covers** (10 sites × 16 images each)
- All 10 sites rebuilt and verified — 40 pages, clean builds

### Cover sources used
- `https://covers.openlibrary.org/b/id/{ID}-L.jpg`
- 30 verified working cover IDs covering: Iqbal, Faiz, Manto, Ismat Chughtai, Qurratulain Hyder, Bano Qudsia, Intizar Hussain, Parveen Shakir, Fahmida Riaz, Kishwar Naheed, Ahmad Faraz, Umera Ahmed, Malala, Dan Brown, Sidney Sheldon, Jeffrey Archer, Tafsir Ibn Kathir, Sahih Bukhari, Masnavi Rumi, and more

### Per-site cover theme
| Site | Cover Theme |
|---|---|
| 01-sang-e-meel | Urdu literary classics (Qurratulain Hyder, Iqbal, Faiz, Bano Qudsia) |
| 02-ferozsons | Academic/educational (Malala, Pakistan history, children's books) |
| 03-maktaba-e-daniyal | Progressive literature (Manto, Faiz, Ismat, Intizar Hussain) |
| 04-book-corner | Modern bestsellers (Malala, Imran Khan, Dan Brown, Jeffrey Archer) |
| 05-ilm-o-irfan | Islamic books (Tafsir Ibn Kathir, Bukhari, Rumi, Islamic Studies) |
| 06-al-faisal-nashran | Islamic educational (Islamic Studies, Tafsir, Iqbal, Pakistan history) |
| 07-fiction-house | Popular fiction (Da Vinci Code, Sidney Sheldon, Kane & Abel, Urdu novels) |
| 08-jahangir-book-depot | General trade (Iqbal, Pakistan history, school books, Islamic Studies) |
| 09-takhleeqat | Contemporary poetry (Ahmad Faraz, Kishwar Naheed, Fahmida Riaz, Urdu poets) |
| 10-mavra-publishers | Women writers (Kishwar Naheed, Bano Qudsia, Fahmida Riaz, Umera Ahmed) |

---

## Next Steps for Publishing

1. **Add real book cover images** → `sites/NN-name/public/images/books/book-01.jpg` etc.
2. **Update contact details** → edit `SiteLayout.astro` Footer props + `contact.astro`
3. **Update publisher info** → founding year, mission text, milestones in `about.astro`
4. **Set GitHub username** → replace `your-username` in all `astro.config.mjs` files
5. **Create GitHub repo** → `git init && git remote add origin ...`
6. **Push to main** → GitHub Action auto-deploys to GH Pages
7. **Enable GH Pages** → Settings → Pages → Source: `gh-pages` branch
