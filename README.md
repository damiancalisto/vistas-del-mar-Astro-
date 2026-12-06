# Cabaña Rutas del Mar — Astro

Sitio estático de la Cabaña Rutas del Mar (sector Linao, Ancud, Región de Los Lagos, Chile), construido con **Astro 7** y **Tailwind CSS 4.3**. Incluye páginas informativas, catálogo de paseos con Content Collections, vistas dinámicas, filtros cruzados e interacciones en JavaScript vanilla.

## Stack

- Astro 7 con `build.format: 'directory'` y rutas limpias.
- Tailwind CSS 4.3 mediante `@tailwindcss/vite`, con `@import "tailwindcss"` y tokens en `@theme`.
- Content Collections de Astro para los paseos en Markdown.
- HTML, CSS y JavaScript vanilla para las interacciones.
- Node.js 22 o superior.

## Instalación

```bash
git clone https://github.com/damiancalisto/vistas-del-mar-Astro-.git
cd vistas-del-mar-Astro-
npm install
npm run dev
```

El servidor de desarrollo queda en `http://localhost:4321`. Para usar otro puerto:

```bash
npm run dev -- --port 4322
```

## Estructura

```text
rutas-del-mar-astro/
├─ astro.config.mjs          # build.format: 'directory' + plugin de Tailwind
├─ public/
│  ├─ img/                   # imágenes y videos del sitio
│  └─ js/                    # app.js, menu.js, filtros.js, paseos.js, opiniones.js
└─ src/
   ├─ assets/style.css       # entrada de Tailwind y tema
   ├─ components/            # Navbar, Footer, Hero, carruseles, tarjetas, filtros, etc.
   ├─ content.config.ts      # colección de paseos en Markdown
   ├─ content/paseos/        # 6 paseos con frontmatter + contenido
   ├─ data/                  # categorías y contenido tipado (tarifas, servicios...)
   ├─ layouts/Layout.astro   # layout general del sitio
   ├─ lib/paseos.ts          # consultas y mapeo de la colección
   └─ pages/
      ├─ index.astro         # /
      ├─ tarifas/index.astro        # /tarifas/
      ├─ servicio/index.astro       # /servicio/
      ├─ paseos/index.astro         # /paseos/
      ├─ paseos/[slug].astro        # /paseos/<slug>/
      ├─ paseos/categoria/index.astro        # /paseos/categoria/
      ├─ paseos/categoria/[categoria].astro  # /paseos/categoria/<categoria>/
      ├─ equipamiento/index.astro   # /equipamiento/
      ├─ opiniones/index.astro      # /opiniones/
      └─ contacto/index.astro       # /contacto/
```

Cada página vive en su propia carpeta como `index.astro`, por lo que el build genera rutas limpias con `<carpeta>/index.html`. Las vistas de paseos se generan dinámicamente desde la colección Markdown.

## Comandos

```bash
npm install       # instalar dependencias
npm run dev       # servidor de desarrollo (http://localhost:4321)
npm run build     # generar el sitio en dist/
npm run preview   # previsualizar el build
```

## Rutas generadas

Páginas base:

- `/`
- `/tarifas/`
- `/servicio/`
- `/paseos/`
- `/equipamiento/`
- `/opiniones/`
- `/contacto/`

Vistas dinámicas de paseos:

- `/paseos/playa-de-linao/`
- `/paseos/ruta-iglesias-patrimoniales/`
- `/paseos/isla-aucar/`
- `/paseos/muelle-de-las-almas/`
- `/paseos/fuerte-san-antonio/`
- `/paseos/pinguineras/`
- `/paseos/categoria/`
- `/paseos/categoria/costa/`
- `/paseos/categoria/patrimonio/`
- `/paseos/categoria/naturaleza/`
- `/paseos/categoria/aventura/`

Página de error:

- `/404.html` (personalizada, con navegación de recuperación)

En total, el build genera **19 páginas**.

## Datos dinámicos

Los paseos se definen como **Markdown estructurado** en `src/content/paseos/*.md`:

- Frontmatter: título, resumen, imagen, duración, dificultad, categorías, destacados y orden.
- Cuerpo Markdown: guía completa de cada paseo.
- `src/content.config.ts` valida el esquema con Zod.
- `src/lib/paseos.ts` centraliza la consulta y el mapeo de datos.

Las vistas interconectadas son:

1. Listado general filtrable por categoría, dificultad y búsqueda libre.
2. Detalle dinámico `[slug]` con contenido Markdown, datos y paseos relacionados.
3. Categorías dinámicas `[categoria]` con su propio listado y navegación cruzada.

## Interacciones

- Carruseles y lightbox de imágenes.
- Calendario de reserva con disponibilidad en `localStorage` y envío por WhatsApp.
- Filtros por categoría en Servicio y Equipamiento.
- Filtrado cruzado de paseos por categoría, dificultad y texto.
- Acordeones de paseos.
- Cotizador de noches en Tarifas.
- Opiniones guardadas en `localStorage` y modal para agregar reseñas.
- Botones para copiar datos de contacto y validación del formulario.

## Diseño y sistema visual

- Tokens de diseño declarados en `@theme` dentro de `src/assets/style.css`: tipografías, paleta de marca (`brand`, `deep`, `sand`), radios, sombras y curvas de animación.
- Variables CSS modernas para color, foco visible, selección de texto y movimiento.
- Micro-interacciones sutiles: elevación de tarjetas, escalado de imágenes, revelado con `animate-rise` y transiciones respetando `prefers-reduced-motion`.
- Jerarquía tipográfica editorial con Cormorant Garamond, Great Vibes y Nunito.
- Paleta slate/teal inspirada en el mar interior de Chiloé, con contraste accesible.

## Responsive y accesibilidad

- Diseño mobile-first verificado en **360px, 768px y 1440px** sin desbordamiento horizontal.
- Menú móvil funcional con `aria-expanded`, cierre por `Escape` y clic fuera.
- Skip link, `aria-current` en la navegación activa, `alt` en imágenes y jerarquía de encabezados corregida.
- Lighthouse: **100 en Accesibilidad, 100 en Best Practices y 100 en SEO** en las páginas principales.
- Estados vacíos visibles en filtros sin resultados, categorías sin paseos y página 404 personalizada.

## Recursos

Las imágenes y videos se sirven desde `public/img/` y los scripts desde `public/js/`.
Las fotografías se optimizaron a un máximo de 2000 px y calidad web para mantener el repositorio liviano y la carga rápida.
El CSS se importa en `src/layouts/Layout.astro` y se genera con Tailwind durante el build.

## Repositorio

- GitHub: <https://github.com/damiancalisto/vistas-del-mar-Astro->
- Rama principal: `main`
- El historial usa commits semánticos (`feat`, `fix`, `docs`, `chore`).
