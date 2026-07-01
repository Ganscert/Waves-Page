// Configuracion central del sitio (usada por metadata, sitemap, robots, JSON-LD).
// Define NEXT_PUBLIC_SITE_URL en produccion con tu dominio real (sin barra final).
const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const SITE = {
  name: 'wave',
  title: 'wave — Catálogo de productos',
  description:
    'Explora el catálogo de wave y consúltanos al instante por WhatsApp. Productos con precios, listos para pedir.',
  url: rawUrl.replace(/\/$/, ''),
  locale: 'es_DO',
  currency: 'DOP',
} as const
