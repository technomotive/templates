# Urdu Bazar Publisher Websites — Project Plan

## Overview

Build 10 static brochure websites for real publishers of Urdu Bazar, Lahore.
Each site is a fully RTL, Urdu-language, 4-page static site built with Astro and Tailwind CSS.
All 10 sites live in a single GitHub repository and deploy to GitHub Pages under subpaths.

---

## Locked Decisions

| Decision | Choice |
|---|---|
| Stack | Astro + Tailwind CSS (RTL via logical properties) |
| Scope per site | Brochure — 4 pages |
| Language | Urdu only — `lang="ur"` `dir="rtl"` |
| Design | 10 distinct visual themes |
| Publisher names | Real Urdu Bazar publishers |
| Fonts | Free (Google Fonts CDN): Noto Nastaliq Urdu, Gulzar, Mehr Nastaliq Web, Noto Naskh Arabic |
| Images | `<img>` slots with `/placeholder.svg` fallback |
| Hosting | GitHub Pages |
| Contact info | Placeholders |
| Repo structure | Single repo, one site per subpath |
| Package manager | npm workspaces |
| Font loading | Google Fonts CDN |

---

## Repository Structure

```
urdu-bazar-sites/
├── .github/
│   └── workflows/
│       └── deploy.yml              # Matrix build all 10 → gh-pages
├── shared/
│   ├── fonts.css                   # @import Google Fonts (Noto Nastaliq, Gulzar, Mehr, Naskh)
│   ├── tailwind.preset.cjs         # Base RTL Tailwind preset
│   └── components/
│       ├── BaseLayout.astro        # <html lang="ur" dir="rtl"> shell
│       ├── BookCard.astro          # <img> slot + Urdu title + author + blurb
│       └── Placeholder.astro       # SVG fallback for missing covers
├── sites/
│   ├── 01-sang-e-meel/
│   ├── 02-ferozsons/
│   ├── 03-maktaba-e-daniyal/
│   ├── 04-book-corner/
│   ├── 05-ilm-o-irfan/
│   ├── 06-al-faisal-nashran/
│   ├── 07-fiction-house/
│   ├── 08-jahangir-book-depot/
│   ├── 09-takhleeqat/
│   └── 10-mavra-publishers/
├── public-root/
│   └── index.html                  # Landing page linking to all 10 sites
├── package.json                    # npm workspaces: "sites/*"
├── plan.md                         # This file
├── PROGRESS.md                     # Updated after each phase
└── README.md                       # Dev + deploy guide
```

### Per-Site Structure

```
sites/NN-name/
├── public/
│   ├── images/
│   │   └── README.md               # "Drop your book covers here"
│   └── placeholder.svg
├── src/
│   ├── layouts/
│   │   └── SiteLayout.astro        # Extends BaseLayout, applies site theme
│   ├── pages/
│   │   ├── index.astro             # صفحہ اول (Home)
│   │   ├── about.astro             # ہمارے بارے میں (About)
│   │   ├── catalog.astro           # ہماری کتابیں (Catalog)
│   │   └── contact.astro           # رابطہ (Contact)
│   └── styles/
│       └── theme.css               # Site-specific colors, fonts, overrides
├── astro.config.mjs                # site + base set for GH Pages subpath
├── tailwind.config.cjs             # Extends shared preset + site theme vars
└── package.json
```

---

## The 10 Publishers

| # | Publisher (Urdu) | Publisher (English) | Specialty | Theme |
|---|---|---|---|---|
| 1 | سنگِ میل پبلیکیشنز | Sang-e-Meel Publications | Literature, history, classics | Heritage — maroon + gold, traditional borders |
| 2 | فیروز سنز | Ferozsons | Dictionaries, textbooks, children | Academic — navy + white, structured grid |
| 3 | مکتبۂ دانیال | Maktaba-e-Daniyal | Progressive literature (Faiz, Manto) | Literary minimal — cream + charcoal |
| 4 | بک کارنر | Book Corner | Modern bestsellers, biographies | Modern — teal accents, card-based layout |
| 5 | علم و عرفان | Ilm-o-Irfan Publishers | Religious & academic | Spiritual — emerald + geometric Islamic motifs (CSS) |
| 6 | الفیصل ناشران | Al-Faisal Nashran | Islamic & educational | Warm — beige + brown, calligraphy hero |
| 7 | فکشن ہاؤس | Fiction House | Novels, popular fiction | Bold — black + yellow, magazine-style |
| 8 | جہانگیر بک ڈپو | Jahangir Book Depot | General trade, school books | Classic bazaar — red + cream |
| 9 | تخلیقات | Takhleeqat | Poetry, modern Urdu writing | Artistic — purple → pink gradient |
| 10 | ماورا پبلشرز | Mavra Publishers | Poetry, fiction, women writers | Editorial — soft rose + ivory |

---

## Pages Per Site

All 4 pages are in Urdu. Structure is identical across all 10 sites; only styling differs.

### 1. `index.astro` — صفحہ اول (Home)
- Hero section: publisher name (large Nastaliq), tagline, featured Urdu quote
- Featured books grid: 4 `<img>` slots (BookCard components)
- About teaser: 2–3 lines of history + "مزید پڑھیں" link to about page
- CTA: "ہماری پوری فہرست دیکھیں" → catalog page

### 2. `about.astro` — ہمارے بارے میں (About)
- Founding year (placeholder)
- Mission statement (2 paragraphs, Urdu prose)
- Milestones timeline (CSS-only, RTL)
- Founder/team image slot: one `<img>` placeholder

### 3. `catalog.astro` — ہماری کتابیں (Catalog)
- Section heading + filter label (static, no JS)
- Grid of 12 BookCard components:
  - `<img src="/images/books/book-NN.jpg" onerror="this.src='/placeholder.svg'">`
  - Urdu book title
  - Author name
  - 2-line Urdu blurb

### 4. `contact.astro` — رابطہ (Contact)
- Address: `اردو بازار، لاہور، پاکستان`
- Phone: `xxx-xxxxxxx`
- Email: `info@example.pk`
- Business hours (Urdu)
- Map iframe slot: commented-out placeholder with instructions

---

## Image Slot Strategy

Every `<img>` tag follows this pattern:

```astro
<img
  src="/images/books/book-01.jpg"
  alt="کتاب کا نام"
  onerror="this.src='/placeholder.svg'"
  loading="lazy"
  width="300"
  height="420"
  class="..."
/>
```

- `public/placeholder.svg` = neutral book-cover SVG (spine + title-safe area)
- `public/images/` ships empty with a `README.md` explaining where to drop covers
- No broken images, even before any real photos are added

---

## Free Fonts Plan

All fonts loaded via single shared `fonts.css` from Google Fonts CDN.

| Font | Style | Used In |
|---|---|---|
| Noto Nastaliq Urdu | Nastaliq (traditional) | All 10 sites — body + fallback |
| Gulzar | Nastaliq decorative | Sites 1, 5, 6, 10 — display headings |
| Mehr Nastaliq Web | Nastaliq modern | Sites 4, 7, 9 — display headings |
| Noto Naskh Arabic | Naskh (clean, web-safe) | Sites 5, 6 — where Naskh suits better |

All are SIL Open Font License — safe for commercial use.

---

## GitHub Pages Deployment Strategy

### Approach
Single repo → all 10 sites deployed under one GH Pages site:

```
https://<user>.github.io/urdu-bazar-sites/                   ← root landing page
https://<user>.github.io/urdu-bazar-sites/01-sang-e-meel/
https://<user>.github.io/urdu-bazar-sites/02-ferozsons/
...
https://<user>.github.io/urdu-bazar-sites/10-mavra-publishers/
```

### Per-Site `astro.config.mjs`

```js
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://<user>.github.io',
  base: '/urdu-bazar-sites/01-sang-e-meel',
  outDir: '../../dist/01-sang-e-meel',
  integrations: [tailwind()],
});
```

### GitHub Action (`deploy.yml`)

- Trigger: push to `main`
- Steps:
  1. Checkout
  2. Setup Node
  3. `npm ci` at root (installs all workspaces)
  4. Build each site: `npm run build -w sites/NN-name`
  5. Copy `public-root/index.html` → `dist/index.html`
  6. Deploy entire `dist/` to `gh-pages` branch using `peaceiris/actions-gh-pages`

---

## Shared Components

### `BaseLayout.astro`
```astro
---
const { title, description, themeClass } = Astro.props;
---
<!doctype html>
<html lang="ur" dir="rtl" class={themeClass}>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="stylesheet" href="/fonts.css" />  <!-- or CDN link -->
</head>
<body>
  <slot />
</body>
</html>
```

### `BookCard.astro`
```astro
---
const { src, alt, title, author, blurb } = Astro.props;
---
<article class="book-card">
  <img
    src={src ?? '/placeholder.svg'}
    alt={alt}
    onerror="this.src='/placeholder.svg'"
    loading="lazy"
    width="300"
    height="420"
  />
  <h3>{title}</h3>
  <p class="author">{author}</p>
  <p class="blurb">{blurb}</p>
</article>
```

---

## Tailwind RTL Convention

All spacing, padding, margin, border, and flex classes use **logical properties**:

| Physical (avoid) | Logical (use) |
|---|---|
| `pl-4`, `pr-4` | `ps-4`, `pe-4` |
| `ml-4`, `mr-4` | `ms-4`, `me-4` |
| `text-left` | `text-start` |
| `text-right` | `text-end` |
| `border-l` | `border-s` |
| `rounded-l` | `rounded-s` |

With `dir="rtl"` on `<html>`, start = right and end = left automatically.

---

## Build Phases

### Phase 1 — Foundation
- Init root `package.json` with npm workspaces
- Create `shared/` folder with `fonts.css`, `tailwind.preset.cjs`
- Create shared `BaseLayout.astro`, `BookCard.astro`, `Placeholder.astro`
- Create `placeholder.svg`
- Create `.github/workflows/deploy.yml` skeleton
- Create root `README.md`

### Phase 2 — Pilot Site (Site 01: Sang-e-Meel)
- Scaffold Astro project in `sites/01-sang-e-meel/`
- Build all 4 pages with heritage maroon/gold theme
- Validate RTL layout and font rendering
- Validate GH Pages base path config

### Phase 3 — Batch A (Sites 02–04)
- `sites/02-ferozsons/` — Academic navy/white
- `sites/03-maktaba-e-daniyal/` — Literary minimal cream/charcoal
- `sites/04-book-corner/` — Modern teal cards

### Phase 4 — Batch B (Sites 05–07)
- `sites/05-ilm-o-irfan/` — Spiritual emerald + geometric motifs
- `sites/06-al-faisal-nashran/` — Warm beige/brown calligraphy
- `sites/07-fiction-house/` — Bold black/yellow magazine

### Phase 5 — Batch C (Sites 08–10)
- `sites/08-jahangir-book-depot/` — Classic bazaar red/cream
- `sites/09-takhleeqat/` — Artistic purple/pink gradient
- `sites/10-mavra-publishers/` — Editorial soft rose/ivory

### Phase 6 — Polish
- Root landing page (`public-root/index.html`) linking all 10
- Per-site `README.md` with "drop covers here" instructions
- Finalize and test GH Action deploy workflow
- Top-level `README.md` with local dev + deploy guide
- Lighthouse accessibility + performance review

---

## Deliverables Checklist

- [ ] 10 independently buildable Astro sites
- [ ] Each produces static `dist/` deployable to GH Pages
- [ ] All sites: `lang="ur"` `dir="rtl"`, Nastaliq fonts, Urdu content
- [ ] All `<img>` slots with `placeholder.svg` fallback
- [ ] All contact info uses placeholders
- [ ] One GitHub Action deploying all to GH Pages
- [ ] Root landing page indexing all 10
- [ ] Per-site README with image drop instructions
- [ ] Top-level README with dev + deploy guide
- [ ] PROGRESS.md updated after each phase

---

## Reference: Real Publisher Websites for Inspiration

| Publisher | URL | Notes |
|---|---|---|
| Sang-e-Meel | sangemeel.com | Oldest prestigious Lahore publisher |
| Ferozsons | ferozsons.com.pk | Famous for Feroz-ul-Lughat dictionary |
| Maktaba-e-Daniyal | maktaba-e-danyal.com | Faiz, Manto, literary |
| Book Corner | bookcornershop.com | Modern Pakistani publisher |
| Ilm-o-Irfan | ilmoirfan.com | Urdu Bazar Lahore, religious + academic |
| Rekhta Books | rekhtabooks.com | Beautiful RTL design (India) |
| Dar Al-Shorouk | shorouk.com | Major Egyptian Arabic publisher |
| Hindawi Foundation | hindawi.org | Free Arabic books, clean RTL UX |
| Jarir Bookstore | jarir.com | Saudi e-commerce RTL reference |
| Neelwafurat | neelwafurat.com | Largest Arabic online bookstore |
| Dar Al Saqi | daralsaqi.com | Beirut literary, minimal design |
