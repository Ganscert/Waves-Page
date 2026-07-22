import { supabase } from './supabase'

// Forma ya lista para la UI (cliente).
export type Producto = {
  id: string
  nombre: string
  precio: number | null
  imagen: string | null
}

// Forma cruda tal como viene de la tabla `productos` de Supabase.
type ProductoRow = {
  id: string
  nombre: string | null
  precio: number | null
  imagen_url: string | null
}

// Trae todos los productos del CMS (Supabase), los mas recientes primero.
// `imagen_url` ya es la URL publica del objeto en Supabase Storage.
export async function getProductos(): Promise<Producto[]> {
  const { data, error } = await supabase
    .from('productos')
    .select('id, nombre, precio, imagen_url')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('No se pudieron cargar los productos desde Supabase:', error.message)
    return []
  }

  return (data as ProductoRow[]).map((p) => ({
    id: p.id,
    nombre: p.nombre?.trim() || 'Producto sin nombre',
    precio: typeof p.precio === 'number' ? p.precio : null,
    imagen: p.imagen_url || null,
  }))
}
