import { createClient } from '@sanity/client'

// Mismo proyecto y dataset que el Studio de la carpeta `waves`.
export const client = createClient({
  projectId: 'qq9njfxe',
  dataset: 'production',
  apiVersion: '2024-10-01',
  useCdn: true, // CDN: lecturas rapidas para contenido publicado.
})
