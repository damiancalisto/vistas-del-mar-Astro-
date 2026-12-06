import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Sitio estático con rutas limpias: cada página genera <carpeta>/index.html.
export default defineConfig({
  build: {
    format: 'directory',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
