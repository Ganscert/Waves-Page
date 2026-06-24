import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'wave — Catálogo',
  description: 'Explora nuestros productos y consúltanos directamente por WhatsApp.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
