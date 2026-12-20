# MM Coir Products — Premium Website

A complete, production-ready premium website for MM Coir Products, a coco peat and coco husk manufacturer and exporter based in Coimbatore, India.

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | [Astro 7](https://astro.build/) (Static Site Generation) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| Language | TypeScript |
| Sitemap | @astrojs/sitemap |
| Hosting | Cloudflare Pages (recommended) or Netlify |

## Project Structure

```
src/
├── config/
│   ├── site.ts         ← Company info, contact details, SEO (rebrand here)
│   └── products.ts     ← Product catalogue (add/update products here)
├── layouts/
│   └── Layout.astro    ← Main page layout with SEO head
├── components/
│   ├── global/         ← Header, Footer, WhatsApp float button
│   └── ...
├── pages/
│   ├── index.astro         ← Homepage
│   ├── about.astro         ← About Us
│   ├── products/
│   │   ├── index.astro     ← Product catalogue
│   │   ├── coco-peat.astro ← Coco Peat product detail
│   │   └── coco-husk.astro ← Coco Husk product detail
│   ├── gallery.astro       ← Photo gallery
│   ├── contact.astro       ← Contact + enquiry form (WhatsApp)
│   └── 404.astro           ← Custom 404 page
└── styles/
    └── global.css      ← Design system, Tailwind theme
public/
├── images/             ← Company images
│   └── gallery/        ← Gallery photos (gallery-01.jpeg … gallery-23.jpeg)
├── _headers            ← Cloudflare Pages security headers
├── _redirects          ← Legacy URL redirects
└── robots.txt          ← Set to Disallow during demo/dev
```

## Getting Started

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # Build to dist/
npm run preview    # Preview built site
```

## Key Features

- **WhatsApp enquiry flow** — form builds a pre-filled WhatsApp message
- **Floating contact buttons** — WhatsApp + Call on every page
- **Responsive** — tested at 375px, 768px, 1024px, 1440px
- **SEO** — meta tags, OG, JSON-LD schema, sitemap, canonical URLs
- **Sitemap** — auto-generated at `/sitemap-index.xml`
- **Security headers** — via `public/_headers`
- **Legacy URL redirects** — `.html` → clean URLs

## Deployment (Cloudflare Pages)

The live site is https://mmcoir.pages.dev. It is a direct-upload project, so pushing to GitHub does **not** redeploy it. To publish changes:

```bash
npm run build
npx wrangler@4 pages deploy dist --project-name mmcoir --branch main
```

To set up a new project that redeploys on every push instead:

1. Push project to a GitHub/GitLab repository
2. Create a Cloudflare Pages project, connect the repository
3. Build command: `npm run build`
4. Output directory: `dist`
5. Node version is read from `.node-version`
6. Connect your custom domain in Cloudflare Pages settings
7. **Before going live:**
   - Set the `SITE_URL` environment variable to the actual domain (default: `https://mmcoir.pages.dev`)
   - Edit `public/robots.txt` → change `Disallow: /` to `Allow: /`
   - Re-deploy

## Deployment (Netlify)

Build command: `npm run build`  
Publish directory: `dist`

## Rebranding for Another Coir Company

See [`REBRANDING.md`](./REBRANDING.md) for a complete step-by-step guide.

The key files to change are:
1. `src/config/site.ts` — all company info, contact details, social links
2. `src/config/products.ts` — product catalogue and specifications
3. `public/images/` — replace logo and product images
4. `public/images/gallery/` — replace gallery images
5. `src/styles/global.css` → `@theme { ... }` — brand colours

## Missing / Unverified Information

The following items were not found on the existing website and should be confirmed with MM Coir Products before the production launch:

- [ ] Social media profile URLs (Facebook, Instagram, LinkedIn, YouTube)
- [ ] Google Maps embed coordinates for the office location
- [ ] Specific export country list
- [ ] Production capacity figures
- [ ] Any certifications or quality standards achieved
- [ ] Professional product photography (current images from existing website)
- [ ] EC (Electrical Conductivity) specifications for Coco Peat (value used is industry-typical; verify)

## Notes

- The enquiry form uses a **WhatsApp-only flow** (no backend required). It opens WhatsApp with a pre-filled message. No data is stored or transmitted to any server. A backend / email integration can be added later (Netlify Forms, Cloudflare Workers, etc.).
- `robots.txt` is set to `Disallow: /` during development. Remove or update this line before production deployment.
- This website was designed as an independent demonstration. It is not an officially commissioned project by MM Coir Products.
