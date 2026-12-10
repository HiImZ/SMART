# El Mencho Stoneworks LA

Premium marketing website for **El Mencho Stoneworks LA** — luxury slab stone fabrication and installation across the San Fernando Valley, Los Angeles, and Beverly Hills.

## Stack

- [Astro](https://astro.build) static site
- Vanilla CSS + light vanilla JS (menu, form, lightbox, reveal)
- Self-hosted Cormorant Garamond + Manrope
- Real project photography (AVIF / WebP / JPEG)

## Quick start

```bash
cd website
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Output is written to `dist/`.

## Replace placeholders

Edit **`site.config.ts`** at the project root of this folder:

| Field | Purpose |
| --- | --- |
| `phoneDisplay` / `phoneTel` / `phoneSms` | Click-to-call and click-to-text |
| `email` | Mailto + schema |
| `cslbLicense` | Trust strip + footer |
| `streetAddress`, `postalCode` | Address placeholders |
| `googleReviewsUrl`, social URLs | Optional links |
| `formEndpoint` + `formDemoMode` | Connect Formspree / Web3Forms / Netlify Forms |
| `siteUrl` | Canonical URLs, Open Graph, sitemap |

After changing `siteUrl`, update `public/robots.txt` and `public/sitemap.xml` to match (or regenerate them).

## Swap photos

1. Add optimized images to `public/images/` using descriptive filenames.
2. Prefer AVIF + WebP + JPEG, long edge ≤ 2000px, GPS/EXIF stripped.
3. Register them in `src/data/images.ts` and wire into pages / `src/data/projects.ts`.

Source HEICs from the owner Drive folder can be converted with `heif-convert` (libde265 plugin) or `pillow-heif`.

## Deploy

Any static host works:

- **Cloudflare Pages / Netlify / Vercel / GitHub Pages**: build command `npm run build`, output directory `dist`, root `website/`.
- Or publish via Cursor / Grok Build hosting from this folder.

Set `siteUrl` to the live origin before launch so canonicals and schema resolve correctly.

## Content map

- `/` Home
- `/services/` Services
- `/projects/` Filterable gallery + lightbox
- `/about/` Meet Bossman Eddie
- `/service-areas/` + 14 city pages
- `/faq/`
- `/contact/` Quote form

## Notes

- No fake reviews, awards, or stats — reviews render as a “coming soon” block until real data is added in config.
- Form defaults to demo success UI until `formEndpoint` is set and `formDemoMode` is `false`.
