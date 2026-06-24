import { client } from '@/sanity/client'
import { urlFor } from '@/sanity/image'
import { productosQuery, type Producto, type ProductoRaw } from '@/sanity/queries'
import Catalogo from './Catalogo'

// Revalida el contenido cada 60s para reflejar cambios del CMS sin redeploy.
export const revalidate = 60

async function getProductos(): Promise<Producto[]> {
  try {
    const data = await client.fetch<ProductoRaw[]>(productosQuery)
    return data.map((p) => ({
      id: p._id,
      nombre: p.nombre?.trim() || 'Producto sin nombre',
      precio: typeof p.precio === 'number' ? p.precio : null,
      imagen: p.imagen
        ? urlFor(p.imagen).width(900).height(900).fit('crop').auto('format').url()
        : null,
    }))
  } catch (error) {
    console.error('No se pudieron cargar los productos desde Sanity:', error)
    return []
  }
}

export default async function Home() {
  const productos = await getProductos()
  return <Catalogo productos={productos} />
}
