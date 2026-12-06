# AGENTS.md — Rutas del Mar Astro

Sitio estático de la Cabaña Rutas del Mar en Astro 7 + Tailwind CSS 4.3.

## Comandos

```bash
npm install
npm run dev
npm run build
npm run preview
```

Para levantar el servidor en segundo plano desde OpenCode, usar una shell en background:

```bash
npm run dev -- --port 4322
```

## Estructura y reglas

- Las páginas viven en `src/pages/`; las internas usan `<nombre>/index.astro` para generar `/<nombre>/index.html`.
- `astro.config.mjs` mantiene `build.format: 'directory'`. No cambiarlo a `file` si se quieren URLs con barra final.
- El layout general es `src/layouts/Layout.astro`; incluye `Navbar`, `Footer` y el CSS global.
- La entrada de Tailwind es `src/assets/style.css`. No crear otra hoja global. Los tokens de color, sombras, radios y animaciones se declaran en `@theme`; las utilidades se usan directamente en los componentes.
- La página de error es `src/pages/404.astro`; mantiene navegación de recuperación y el diseño del sitio.
- Los componentes reutilizables están en `src/components/`.
- Los paseos son contenido Markdown en `src/content/paseos/*.md`, validado por `src/content.config.ts`.
- Las categorías de paseos están en `src/data/categorias.ts`; el resto del contenido tipado (tarifas, servicios, equipamiento, opiniones) sigue en `src/data/`.
- `src/lib/paseos.ts` centraliza la consulta, el orden y el mapeo de paseos.
- Las vistas dinámicas de paseos son `src/pages/paseos/[slug].astro`, `src/pages/paseos/categoria/index.astro` y `src/pages/paseos/categoria/[categoria].astro`.
- Las imágenes y videos están en `public/img/`; los scripts en `public/js/`.
- Los enlaces internos usan rutas limpias (`/tarifas/`, `/servicio/`, `/paseos/<slug>/`, etc.), no `.html`.
- Mantener el contenido y los textos en español.
- Los scripts que se cargan por página se incluyen desde el slot `scripts` del layout.

## Interacciones que deben conservarse

- Carruseles, lightbox y menú responsive.
- Calendario y formulario de reserva con `localStorage` y WhatsApp.
- Filtros de Servicio/Equipamiento (`public/js/filtros.js`).
- Filtrado cruzado de paseos (`public/js/paseos.js`): categoría + dificultad + búsqueda.
- Acordeones de Paseos, cotizador de Tarifas y modal de Opiniones.
- Botones de copiar y validación del formulario de Contacto.

## Documentación

- Astro: https://docs.astro.build
- Rutas: https://docs.astro.build/en/guides/routing/
- Componentes: https://docs.astro.build/en/basics/astro-components/
- Estilos y Tailwind: https://docs.astro.build/en/guides/styling/
