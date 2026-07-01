import { ImageResponse } from 'next/og'

// Imagen que se muestra al compartir el link (WhatsApp, Facebook, etc.).
export const alt = 'wave — Catálogo de productos'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#111114',
          padding: '72px 80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', color: '#85B7EB', fontSize: 30, letterSpacing: 6 }}>
          CATÁLOGO
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', color: '#ffffff', fontSize: 150, fontWeight: 800 }}>
            wave
          </div>
          <div style={{ display: 'flex', color: '#d4d4d8', fontSize: 40, marginTop: 8 }}>
            Descubre y consulta al instante por WhatsApp
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            height: 16,
            borderRadius: 999,
            background: 'linear-gradient(90deg, #2563eb 0%, #f97316 100%)',
          }}
        />
      </div>
    ),
    { ...size },
  )
}
