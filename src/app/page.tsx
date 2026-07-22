import { getProductos, type Producto } from '@/lib/productos'
import { SITE } from '@/lib/site'
import Catalogo from './Catalogo'

// Revalida el contenido cada 60s para reflejar cambios del CMS sin redeploy.
export const revalidate = 60

function buildJsonLd(productos: Producto[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    ...(productos.length > 0 && {
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Catálogo de productos',
        itemListElement: productos.map((p) => ({
          '@type': 'Offer',
          ...(p.precio != null && {
            price: p.precio,
            priceCurrency: SITE.currency,
          }),
          availability: 'https://schema.org/InStock',
          itemOffered: {
            '@type': 'Product',
            name: p.nombre,
            ...(p.imagen && { image: p.imagen }),
          },
        })),
      },
    }),
  }
}

export default async function Home() {
  const productos = await getProductos()
  const jsonLd = buildJsonLd(productos)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Catalogo productos={productos} />
    </>
  )
}
