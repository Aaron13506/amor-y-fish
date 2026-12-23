// next
import type { MetadataRoute } from 'next';

// mismo host canonico que robots.ts: www, no el apex
const BASE_URL = 'https://www.amoryfish.com';

// Se sirve en /sitemap.xml. Mismo motivo que robots.ts para vivir fuera
// de [locale]: si no, el segmento dinamico devuelve HTML en vez de XML y
// Search Console rechaza el envio.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: `${BASE_URL}/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/politica-de-privacidad`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ];
}
