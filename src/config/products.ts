export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  heroImage: string;
  heroImageAlt: string;
  features: string[];
  specifications: ProductSpec[];
  applications: string[];
  packaging: string[];
  relatedProducts: string[];
}

export const products: Product[] = [
  {
    id: 'coco-peat',
    name: 'Coco Peat',
    slug: '/products/coco-peat/',
    shortDescription:
      'A 100% sustainable, organic growing medium produced from coconut husks — ideal for hydroponics, horticulture, and soil improvement.',
    fullDescription:
      "MM Coir's Coco Peat is a natural, eco-friendly, and versatile growing medium made from the fibrous husks of coconuts. This highly absorbent, pH-balanced product is ideal for a wide variety of horticultural and agricultural applications, providing excellent water retention, aeration, and root support.",
    heroImage: '/images/Coco-Peat.png',
    heroImageAlt: 'MM Coir Coco Peat growing medium',
    features: [
      '100% organic and eco-friendly — free from harmful chemicals',
      'pH range of 5.2–6.8: neutral to slightly acidic, suitable for most plants',
      'Retains moisture up to 8× its own volume',
      'Excellent aeration for healthy root development',
      'Reusable for up to 4 years',
      'Resistant to bacterial and fungal growth',
      'Decomposes slowly — benefits last up to 10 years',
      'Consistent, uniform texture — easy to handle',
      'Compatible with soil, manure, and other amendments',
    ],
    specifications: [
      { label: 'pH', value: '5.2 – 6.8' },
      { label: 'EC (Electrical Conductivity)', value: '<0.5 mS/cm (washed)' },
      { label: 'Moisture Content', value: '< 20%' },
      { label: 'Water Retention', value: 'Up to 8× own volume' },
      { label: 'Reuse Life', value: 'Up to 4 years' },
      { label: 'Decomposition', value: 'Begins after 10 years' },
      { label: 'Texture', value: 'Uniform, non-muddy' },
      { label: 'Nature', value: '100% organic, biodegradable' },
    ],
    applications: [
      'Hydroponic cultivation',
      'Soilless growing systems',
      'Potting soil mix',
      'Greenhouses',
      'Mushroom casing',
      'Horticulture',
      'Floriculture',
      'Soil amendment',
      'Seed raising',
      'Moisture absorbent',
      'Home gardening',
    ],
    packaging: [
      '5 kg compressed blocks',
      '650 g compressed bricks',
      'Loose bulk supply available',
      'Custom packaging on request',
    ],
    relatedProducts: ['coco-husk'],
  },
  {
    id: 'coco-husk',
    name: 'Coco Husk',
    slug: '/products/coco-husk/',
    shortDescription:
      'Natural, durable coco husk chips made from the outer shell of coconuts — perfect for orchids, pot plants, and soil improvement.',
    fullDescription:
      "MM Coir's Coco Husk Chips are uniformly cut and processed pieces of coconut husk, offering excellent drainage, aeration, and long-lasting performance. An ideal eco-friendly alternative to traditional bark mulch and soil amendments.",
    heroImage: '/images/husk.png',
    heroImageAlt: 'MM Coir Coco Husk chips',
    features: [
      '100% organic and eco-friendly — no chemicals or synthetic additives',
      'Excellent drainage while maintaining ideal moisture balance',
      'Improves soil aeration and root development',
      'Highly durable — does not compact or break down quickly',
      'pH balanced for most plant types',
      'Resistant to pests including termites',
      'Low maintenance — consistent long-term performance',
      'Biodegradable and environmentally responsible',
    ],
    specifications: [
      { label: 'pH', value: 'Neutral (balanced)' },
      { label: 'Size', value: 'Uniform chips (custom sizes available)' },
      { label: 'Moisture Content', value: '< 20%' },
      { label: 'Nature', value: '100% organic, biodegradable' },
      { label: 'Pest Resistance', value: 'Termite and pest resistant' },
      { label: 'Durability', value: 'Slow decomposition, long-lasting' },
    ],
    applications: [
      'Orchid and epiphyte cultivation',
      'Hydroponic cultivation',
      'Soilless growing systems',
      'Potting media for containers',
      'Greenhouses',
      'Mushroom cultivation',
      'Horticulture',
      'Floriculture',
      'Soil amendment and mulching',
      'Seed germination',
      'Home and balcony gardening',
    ],
    packaging: [
      'Standard sacks (20–25 kg)',
      'Compressed blocks available',
      'Bulk supply on request',
      'Custom packaging on request',
    ],
    relatedProducts: ['coco-peat'],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
