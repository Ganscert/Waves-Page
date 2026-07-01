import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'

// Por ahora solo existe la portada (catálogo en una sola página).
// Cuando se agreguen páginas individuales por producto, se añaden aquí.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
  ]
}
