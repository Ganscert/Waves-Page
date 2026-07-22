import type { NextConfig } from 'next'

// Cabeceras de seguridad aplicadas a todas las rutas.
const securityHeaders = [
  // Evita que la pagina se embeba en un iframe (clickjacking).
  { key: 'X-Frame-Options', value: 'DENY' },
  // El navegador no "adivina" el MIME type.
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // Controla la URL enviada al salir hacia WhatsApp u otros dominios.
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // Desactiva APIs del navegador que esta pagina no usa.
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
  },
]

const nextConfig: NextConfig = {
  // No revela la cabecera "X-Powered-By: Next.js".
  poweredByHeader: false,
  images: {
    remotePatterns: [
      {
        // Imagenes servidas desde Supabase Storage (bucket publico `productos`).
        protocol: 'https',
        hostname: 'hkpuajomxxpqzxiqetzf.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ]
  },
}

export default nextConfig
