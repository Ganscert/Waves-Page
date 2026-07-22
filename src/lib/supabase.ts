import { createClient } from '@supabase/supabase-js'

// Cliente de Supabase para lecturas publicas del catalogo.
// La "publishable key" es segura en el navegador: la tabla `productos` tiene
// Row Level Security con una politica de solo-lectura para el rol anonimo,
// asi que esta clave no permite escribir ni leer nada fuera de lo permitido.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    'Faltan NEXT_PUBLIC_SUPABASE_URL o NEXT_PUBLIC_SUPABASE_ANON_KEY. Definelos en .env.local.',
  )
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
  // La pagina es publica y de solo lectura: no necesitamos sesiones de usuario.
  auth: { persistSession: false },
})
