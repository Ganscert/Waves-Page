// Trae todos los productos del CMS, los mas recientes primero.
export const productosQuery = `*[_type == "producto"] | order(_createdAt desc){
  _id,
  nombre,
  precio,
  imagen
}`

export type ProductoRaw = {
  _id: string
  nombre?: string
  precio?: number
  imagen?: unknown
}

// Forma ya lista para la UI (cliente).
export type Producto = {
  id: string
  nombre: string
  precio: number | null
  imagen: string | null
}
