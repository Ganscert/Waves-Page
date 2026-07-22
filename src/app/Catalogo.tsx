'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import type { Producto } from '@/lib/productos'

// Numero de WhatsApp (solo digitos, formato internacional). Se define en .env.local
const WHATSAPP_NUMERO = (process.env.NEXT_PUBLIC_WHATSAPP_NUMERO || '18095551234').replace(
  /\D/g,
  '',
)

const formatPrecio = (precio: number | null) =>
  precio == null
    ? null
    : new Intl.NumberFormat('es-DO', {
        style: 'currency',
        currency: 'DOP',
        maximumFractionDigits: 0,
      }).format(precio)

function lineaProducto(p: Producto) {
  const precio = formatPrecio(p.precio)
  return precio ? `${p.nombre} — ${precio}` : p.nombre
}

function waLink(mensaje: string) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`
}

function linkUno(p: Producto) {
  return waLink(
    `Hola!, estoy interesado en el producto: *${lineaProducto(p)}*. ¿Me podrías dar más información?`,
  )
}

function linkVarios(items: Producto[]) {
  const lista = items.map((p) => `• ${lineaProducto(p)}`).join('\n')
  return waLink(
    `Hola 👋, estoy interesado en los siguientes productos:\n${lista}\n\n¿Me podrías dar más información?`,
  )
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  )
}

export default function Catalogo({ productos }: { productos: Producto[] }) {
  const [seleccion, setSeleccion] = useState<Set<string>>(new Set())

  const toggle = (id: string) =>
    setSeleccion((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  const limpiar = () => setSeleccion(new Set())

  const seleccionados = useMemo(
    () => productos.filter((p) => seleccion.has(p.id)),
    [productos, seleccion],
  )

  return (
    <div className="page">
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top">
            <span className="brand-mark">wave</span>
            <span className="brand-tag">catálogo</span>
          </a>
          <a
            className="header-cta"
            href={waLink('Hola 👋, me gustaría más información sobre sus productos.')}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon className="icon" />
            <span>Escríbenos</span>
          </a>
        </div>
        <div className="header-accent" />
      </header>

      <main id="top" className="container main">
        <section className="hero">
          <p className="hero-eyebrow">Nuestra colección</p>
          <h1 className="hero-title">
            Descubre y consulta <span className="accent-blue">al instante</span>
          </h1>
          <p className="hero-sub">
            Explora los productos, marca los que te interesen y pregúntanos por{' '}
            <span className="accent-orange">WhatsApp</span> en un solo toque.
          </p>
        </section>

        {productos.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">🌊</div>
            <h2>Aún no hay productos publicados</h2>
            <p>
              Agrega productos desde el panel de Supabase y aparecerán aquí
              automáticamente.
            </p>
          </div>
        ) : (
          <>
            <div className="toolbar">
              <span className="toolbar-count">
                {productos.length}{' '}
                {productos.length === 1 ? 'producto' : 'productos'}
              </span>
              {seleccion.size > 0 && (
                <button className="link-clear" onClick={limpiar}>
                  Limpiar selección
                </button>
              )}
            </div>

            <ul className="grid">
              {productos.map((p) => {
                const activo = seleccion.has(p.id)
                const precio = formatPrecio(p.precio)
                return (
                  <li
                    key={p.id}
                    className={`card${activo ? ' is-selected' : ''}`}
                  >
                    <div className="card-media">
                      {p.imagen ? (
                        <Image
                          src={p.imagen}
                          alt={p.nombre}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
                          className="card-img"
                        />
                      ) : (
                        <div className="card-img-placeholder">Sin imagen</div>
                      )}

                      <button
                        type="button"
                        className={`select-toggle${activo ? ' is-on' : ''}`}
                        onClick={() => toggle(p.id)}
                        aria-pressed={activo}
                        aria-label={
                          activo
                            ? `Quitar ${p.nombre} de la consulta`
                            : `Agregar ${p.nombre} a la consulta`
                        }
                      >
                        {activo ? (
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              d="M5 12.5l4.5 4.5L19 7"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              d="M12 5v14M5 12h14"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                            />
                          </svg>
                        )}
                      </button>
                    </div>

                    <div className="card-body">
                      <h3 className="card-name">{p.nombre}</h3>
                      <p className="card-price">{precio ?? 'Consultar precio'}</p>

                      <div className="card-actions">
                        <a
                          className="btn btn-primary"
                          href={linkUno(p)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <WhatsAppIcon className="icon" />
                          Consultar
                        </a>
                        <button
                          type="button"
                          className={`btn btn-select${activo ? ' is-on' : ''}`}
                          onClick={() => toggle(p.id)}
                        >
                          {activo ? 'Seleccionado' : 'Seleccionar'}
                        </button>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </main>

      <footer className="site-footer">
        <div className="container">
          <span className="brand-mark small">wave</span>
          <p>Catálogo de productos · Consulta directa por WhatsApp</p>
        </div>
      </footer>

      {seleccionados.length > 0 && (
        <div className="consult-bar" role="region" aria-label="Consulta múltiple">
          <div className="consult-inner">
            <div className="consult-info">
              <span className="consult-count">{seleccionados.length}</span>
              <span className="consult-text">
                {seleccionados.length === 1
                  ? 'producto seleccionado'
                  : 'productos seleccionados'}
              </span>
            </div>
            <div className="consult-actions">
              <button className="btn btn-ghost" onClick={limpiar}>
                Limpiar
              </button>
              <a
                className="btn btn-primary btn-lg"
                href={linkVarios(seleccionados)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="icon" />
                Consultar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
