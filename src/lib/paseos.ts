import { getCollection, type CollectionEntry } from 'astro:content';
import { categorias } from '../data/categorias';

export type Paseo = CollectionEntry<'paseos'>;

export async function obtenerPaseos() {
  const paseos = await getCollection('paseos');

  return paseos.sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title, 'es'),
  );
}

export function datosTarjeta(paseo: Paseo) {
  const { title, summary, image, imageAlt, distance, duration, difficulty, categories } = paseo.data;

  return {
    slug: paseo.id,
    title,
    summary,
    image,
    imageAlt,
    distance,
    duration,
    difficulty,
    categories: [...categories],
  };
}

export function categoriasDePaseo(paseo: Paseo) {
  return paseo.data.categories
    .map((slug) => categorias.find((categoria) => categoria.slug === slug))
    .filter((categoria) => categoria !== undefined);
}
