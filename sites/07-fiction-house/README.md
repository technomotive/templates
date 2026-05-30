# فکشن ہاؤس (07-fiction-house)

**Theme:** Bold Dark — black + yellow magazine
**Specialty:** عوامی ناول، سسپنس، ترجمے

## Pages

| Page | Urdu | Route |
|---|---|---|
| Home | صفحہ اول | `/` |
| About | ہمارے بارے میں | `/about/` |
| Catalog | ہماری کتابیں | `/catalog/` |
| Contact | رابطہ | `/contact/` |

## Adding Book Cover Images

Drop JPEG or PNG files into:
```
public/images/books/
```

**Naming:** `book-01.jpg` through `book-12.jpg`

If an image is missing, `placeholder.svg` is shown automatically via `onerror` fallback.

**Recommended size:** 240 × 336 px (portrait, 5:7 ratio)

## Adding Team / Founder Image (About Page)

Drop into: `public/images/team/founder.jpg`

## Local Development

```bash
# From monorepo root
npm run dev:07   # e.g. dev:01 for site 01

# Or from this folder
npx astro dev
```

## Build

```bash
# From monorepo root
npm run build -w sites/07-fiction-house

# Output: dist/07-fiction-house/
```

## Updating Contact Info

Edit `src/layouts/SiteLayout.astro`:
- `address` prop on `<Footer>`
- `phone` prop on `<Footer>`
- `email` prop on `<Footer>`

And update `src/pages/contact.astro` for the detailed contact page.

## Updating Publisher Name / Details

Edit `src/layouts/SiteLayout.astro` — change the `siteName`, `foundedYear` props.

## Changing GitHub Pages Base URL

Edit `astro.config.mjs`:
```js
export default defineConfig({
  site: 'https://YOUR-USERNAME.github.io',
  base: '/urdu-bazar-sites/07-fiction-house',
  ...
});
```
