export const categorias = [
  {
    slug: 'costa',
    nombre: 'Costa',
    descripcion: 'Playa, marea, costanera y la calma del mar interior de Chiloé.',
  },
  {
    slug: 'patrimonio',
    nombre: 'Patrimonio',
    descripcion: 'Iglesias de madera, fuertes y la memoria cultural del archipiélago.',
  },
  {
    slug: 'naturaleza',
    nombre: 'Naturaleza',
    descripcion: 'Fauna marina, senderos, bosque nativo y paisajes abiertos al océano.',
  },
  {
    slug: 'aventura',
    nombre: 'Aventura',
    descripcion: 'Caminatas y excursiones para quienes quieren recorrer un poco más.',
  },
] as const;

export type CategoriaSlug = (typeof categorias)[number]['slug'];

export const categoriaPorSlug = (slug: string) =>
  categorias.find((categoria) => categoria.slug === slug);
