# Urdu Bazar Publisher Websites

10 static brochure websites for real publishers of **Urdu Bazar, Lahore**.
Each site is a fully RTL, Urdu-language, 4-page static site built with Astro and Tailwind CSS.

## Live Sites

> After deploying to GitHub Pages, all sites are accessible at:
> `https://<your-username>.github.io/urdu-bazar-sites/`
After deploying to GitHub Pages, all sites are accessible at:
`https://technomotive.github.io/templates/`

| # | Publisher | Urdu Name | Live URL |
|---|---|---|---|
| 1 | Sang-e-Meel Publications | سنگِ میل پبلیکیشنز | `/01-sang-e-meel/` |
| 2 | Ferozsons | فیروز سنز | `/02-ferozsons/` |
| 3 | Maktaba-e-Daniyal | مکتبۂ دانیال | `/03-maktaba-e-daniyal/` |
| 4 | Book Corner | بک کارنر | `/04-book-corner/` |
| 5 | Ilm-o-Irfan Publishers | علم و عرفان | `/05-ilm-o-irfan/` |
| 6 | Al-Faisal Nashran | الفیصل ناشران | `/06-al-faisal-nashran/` |
| 7 | Fiction House | فکشن ہاؤس | `/07-fiction-house/` |
| 8 | Jahangir Book Depot | جہانگیر بک ڈپو | `/08-jahangir-book-depot/` |
| 9 | Takhleeqat | تخلیقات | `/09-takhleeqat/` |
| 10 | Mavra Publishers | ماورا پبلشرز | `/10-mavra-publishers/` |

---

## Tech Stack

- **[Astro](https://astro.build/)** — Static site generator
- **[Tailwind CSS](https://tailwindcss.com/)** — Utility-first CSS (RTL logical properties)
- **Google Fonts** — Noto Nastaliq Urdu, Gulzar, Noto Naskh Arabic
- **npm workspaces** — Monorepo management
- **GitHub Actions** — Automated build + deploy to GitHub Pages

---

## Local Development

### Prerequisites
- Node.js ≥ 18
- npm ≥ 8

### Setup

```bash
# Clone the repository
git clone https://github.com/<your-username>/urdu-bazar-sites.git
cd urdu-bazar-sites

# Install all dependencies (all 10 workspace sites)
npm install
```

### Run a site in dev mode

```bash
# Site 01 — Sang-e-Meel
npm run dev:01

# Site 02 — Ferozsons
npm run dev:02

# ... and so on up to dev:10
```

Each dev server runs on a different port (4321–4330 by default).
Open `http://localhost:4321` (or whichever port Astro reports).

### Build all sites

```bash
npm run build:all
```

All 10 sites will be built into `dist/` with one subfolder per site.

### Build a single site

```bash
npm run build -w sites/01-sang-e-meel
```

---

## Deployment (GitHub Pages)

1. Push to `main` branch.
2. GitHub Action (`.github/workflows/deploy.yml`) automatically:
   - Installs dependencies
   - Builds all 10 sites
   - Copies root landing page
   - Deploys to `gh-pages` branch

**First-time setup:**
1. Go to your repo → Settings → Pages
2. Set source to `gh-pages` branch, `/ (root)` folder
3. Save — GitHub will give you the live URL

---

## Adding Real Book Cover Images

Each site has a `public/images/books/` folder.
Drop JPEG or PNG files there and update the `src` prop in the catalog page.

```
sites/01-sang-e-meel/
└── public/
    ├── images/
    │   └── books/
    │       ├── book-01.jpg   ← drop cover images here
    │       ├── book-02.jpg
    │       └── ...
    └── placeholder.svg       ← shown until real images are added
```

Image naming convention: `book-NN.jpg` (01 through 12 for catalog page).
If an image is missing, `placeholder.svg` is shown automatically.

---

## Project Structure

```
urdu-bazar-sites/
├── .github/workflows/deploy.yml   # CI/CD: build all → gh-pages
├── shared/                        # Shared assets (reference only)
│   ├── fonts.css
│   ├── tailwind.preset.cjs
│   ├── placeholder.svg
│   └── components/
├── sites/                         # The 10 publisher sites
│   ├── 01-sang-e-meel/
│   ├── 02-ferozsons/
│   └── ...
├── public-root/
│   └── index.html                 # Root landing page
├── package.json                   # npm workspaces root
├── plan.md                        # Full project plan
├── PROGRESS.md                    # Phase-by-phase progress log
└── README.md                      # This file
```

---

## Language & RTL Notes

All sites use:
- `<html lang="ur" dir="rtl">` — Urdu language, right-to-left direction
- Tailwind **logical properties**: `ps-*` / `pe-*` instead of `pl-*` / `pr-*`
- `line-height: 2` — Nastaliq script requires generous line spacing
- Base font size 18px — Nastaliq renders smaller than Latin at 16px

---

## License

Site code: MIT  
Font licenses: SIL Open Font License (Noto Nastaliq Urdu, Gulzar, Noto Naskh Arabic)  
Urdu content: Sample/placeholder — replace with actual publisher content
