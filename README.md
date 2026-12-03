# esferamedia.mx

Sitio de Esfera. Astro + Cloudflare Pages. Costo: $0.

## Editar contenido (sin tocar diseño)

Todo el texto que cambia seguido vive en `src/data/`:

| Archivo | Qué cambias |
| --- | --- |
| `sitio.json` | WhatsApp, Instagram, link del formulario, cupo semanal |
| `paquetes.json` | Los 4 paquetes principales (nombre, precio, qué incluye) |
| `extras.json` | La tabla de "Más servicios" |
| `trabajo.json` | Las fotos de Trabajo. Las 3 primeras salen en el inicio |

Fotos nuevas: ponlas en `src/assets/fotos/` (jpg) y agrégalas a `trabajo.json` con el mismo nombre, sin `.jpg`.
Astro las comprime solo.

Guarda, haz commit y push. Cloudflare publica en 1 minuto.

## Probar en tu Mac

```
npm install
npm run dev
```
Abre http://localhost:4321

## Estructura

- `src/pages/` páginas: inicio, paquetes, trabajo, estudio, 404
- `src/components/` Header, Footer, Lente (isotipo animado), Indice, Paquetes, Foto
- `src/styles/global.css` colores, tipografías y botones
- `public/` logos, favicon y og.png (vista previa en WhatsApp)
