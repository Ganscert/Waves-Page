# pagina — Catálogo wave

Página pública (solo vista) que consume el CMS de Sanity de la carpeta `waves`
(proyecto `qq9njfxe`, dataset `production`).

- **Sin carrito.** Cada producto se muestra en tarjeta con su imagen, nombre y precio.
- **Consulta individual:** botón que abre WhatsApp con un mensaje sobre ese producto.
- **Consulta múltiple:** marca varios productos y la barra inferior arma un único
  mensaje de WhatsApp con todos ellos.

## Configurar el número de WhatsApp

Edita `.env.local` y pon el número real del negocio (solo dígitos, formato internacional):

```
NEXT_PUBLIC_WHATSAPP_NUMERO=18095551234
```

## Desarrollo

```bash
npm install
npm run dev
```

Abre http://localhost:3000

Los productos se administran desde el Studio de Sanity (carpeta `../waves`).
La página revalida el contenido cada 60 segundos.
