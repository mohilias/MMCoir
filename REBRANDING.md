# Rebranding Guide — Coir Manufacturer Website

This guide explains how to adapt this website for a different coir manufacturer or exporter.

## Step 1 — Update Company Configuration

Edit **`src/config/site.ts`**:

```typescript
export const site = {
  name: 'Your Company Name',
  tagline: 'Your Tagline',
  description: 'Your SEO meta description…',
  url: 'https://yourcompany.com',
  logo: '/images/your-logo.png',
  logoAlt: 'Your Company Logo',
  ogImage: '/images/hero.jpg',

  contact: {
    phone1: '+XX XXXXXXXXXX',
    phone2: '+XX XXXXXXXXXX',          // or leave empty string
    whatsapp: 'XXXXXXXXXXX',           // digits only, no + or spaces
    whatsappDisplay: '+XX XXXXXXXXXX',
    email: 'info@yourcompany.com',
    officeAddress: 'Your office address…',
    factoryAddress: 'Your factory address…',
    googleMapsUrl: 'https://maps.google.com/?q=YOUR+ADDRESS',
    googleMapsEmbed: 'https://www.google.com/maps/embed?pb=…',
  },

  social: {
    facebook: 'https://facebook.com/yourpage',
    instagram: 'https://instagram.com/yourhandle',
    linkedin: 'https://linkedin.com/company/yourcompany',
    youtube: '',
    twitter: '',
  },
  // …
};
```

## Step 2 — Update Product Catalogue

Edit **`src/config/products.ts`** to change product names, descriptions, features, specifications, applications, and packaging details.

Add a new product by adding a new object to the `products` array.

## Step 3 — Replace Logo and Images

| File | Purpose |
|---|---|
| `public/images/your-logo.png` | Company logo (transparent PNG) |
| `public/images/home.jpg` | Hero background image |
| `public/images/Coco-Peat.png` | Coco peat product image |
| `public/images/husk.png` | Coco husk product image |
| `public/images/gallery/gallery-*.jpeg` | Gallery photos |
| `public/images/hydroponic.jpg` etc. | Application images |

**Important:** Only use images that the client has authorised you to use. Never reuse MM Coir Products' proprietary images for another client.

## Step 4 — Update Brand Colours

Edit the `@theme` block in **`src/styles/global.css`**:

```css
@theme {
  --color-green-700: #YOUR_PRIMARY;    /* Primary button, nav accent */
  --color-green-900: #YOUR_DARK;       /* Hero gradient dark */
  --color-brown-600: #YOUR_SECONDARY;  /* Packaging icons */
  --color-gold-400:  #YOUR_ACCENT;     /* CTA gold buttons */
  --color-cream:     #YOUR_CREAM;      /* Light section background */
}
```

## Step 5 — Update SEO and Site URL

In **`src/config/site.ts`**:
- Set `site.url` to the new domain
- Update `site.seo.keywords` with relevant terms for the new company

In **`astro.config.mjs`**:
```js
export default defineConfig({
  site: 'https://newdomain.com',
  // …
});
```

## Step 6 — Update Redirects

Edit **`public/_redirects`** to match the old URL structure of the previous website (if migrating).

## Step 7 — Production Checklist

- [ ] All company info updated in `src/config/site.ts`
- [ ] Product catalogue updated in `src/config/products.ts`
- [ ] Logo and all images replaced with authorised assets
- [ ] Brand colours updated in `global.css`
- [ ] `site.url` updated in `astro.config.mjs` and `site.ts`
- [ ] `public/robots.txt` updated (`Disallow: /` → `Allow: /`)
- [ ] Google Maps embed URL added
- [ ] Social media URLs added
- [ ] `npm run build` runs without errors
- [ ] All pages tested on desktop and mobile
- [ ] WhatsApp enquiry form tested with the new number
- [ ] Deployed and custom domain configured

## Intellectual Property

- Each client's logo, images, product specifications, and business information are their own property.
- The website's design system, layout code, and components are reusable across clients.
- Never carry across one client's proprietary images, text, or branding to another client's deployment without explicit written permission.
