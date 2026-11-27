/**
 * MM Coir Products — Site Configuration
 *
 * To rebrand for another coir company:
 * 1. Update every field in this file with the new company's details.
 * 2. Replace logo files in /public/images/.
 * 3. Update product catalog in src/config/products.ts.
 * 4. Update gallery images in /public/images/gallery/.
 * 5. Adjust brand colours in src/styles/global.css (@theme block).
 * 6. See REBRANDING.md for the complete checklist.
 */

export const site = {
  name: 'MM Coir Products',
  tagline: '100% Natural Coco Peat & Coco Husk Products',
  description:
    'MM Coir Products is a trusted manufacturer and exporter of premium coco peat and coco husk products from Coimbatore, India. We supply 100% organic coir growing media to horticulture and agriculture markets worldwide.',
  url: 'https://mohilias.github.io/MMCoir',
  locale: 'en_IN',
  /**
   * Demo/staging: false adds <meta name="robots" content="noindex, nofollow"> to every page.
   * Set to true only when launching on the client's live domain.
   */
  indexable: false,
  logo: '/images/MM-coir-logo.png',
  logoAlt: 'MM Coir Products Logo',
  ogImage: '/images/home.jpg',

  contact: {
    phone1: '+91 9976366611',
    phone2: '+91 9842294680',
    whatsapp: '+918973919194',
    whatsappDisplay: '+91 8973919194',
    email: 'mmcoir@gmail.com',
    officeAddress: '405, 6th Street Extn. Gandhipuram, Coimbatore – 641 012, Tamil Nadu, India',
    factoryAddress: '367/3, Vadachitur Road, Kinathukadavu, Pollachi, Coimbatore – 642 109, Tamil Nadu, India',
    googleMapsUrl: 'https://maps.google.com/?q=Gandhipuram,Coimbatore,Tamil+Nadu,India',
    googleMapsEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.2!2d76.9558!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sGandhipuram%2C+Coimbatore!5e0!3m2!1sen!2sin!4v1',
  },

  social: {
    facebook: '',
    instagram: '',
    linkedin: '',
    youtube: '',
    twitter: '',
  },

  seo: {
    keywords:
      'coco peat, coco husk, cocopeat exporter India, coir products manufacturer, coir growing medium, cocopeat supplier Coimbatore, coco peat blocks, coir husk chips, hydroponic growing media, organic growing medium',
  },
};

export const nav = [
  { label: 'Home', href: '/' },
  {
    label: 'Products',
    href: '/products/',
    children: [
      { label: 'Coco Peat', href: '/products/coco-peat/' },
      { label: 'Coco Husk', href: '/products/coco-husk/' },
    ],
  },
  { label: 'About Us', href: '/about/' },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Contact', href: '/contact/' },
];

export const footer = {
  about:
    'MM Coir Products is a leading manufacturer and exporter of 100% organic coco peat and coco husk products from Coimbatore, India — supplying premium coir growing media to horticulture markets worldwide.',
  companyLinks: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about/' },
    { label: 'Products', href: '/products/' },
    { label: 'Gallery', href: '/gallery/' },
    { label: 'Contact', href: '/contact/' },
  ],
  productLinks: [
    { label: 'Coco Peat', href: '/products/coco-peat/' },
    { label: 'Coco Husk', href: '/products/coco-husk/' },
  ],
};
