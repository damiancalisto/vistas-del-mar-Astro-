import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const paseos = defineCollection({
  loader: glob({ base: './src/content/paseos', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    image: z.string(),
    imageAlt: z.string(),
    distance: z.string().optional(),
    duration: z.string(),
    difficulty: z.enum(['Fácil', 'Moderada', 'Exigente']),
    categories: z.array(z.enum(['costa', 'patrimonio', 'naturaleza', 'aventura'])).min(1),
    highlights: z.array(z.string()).min(1),
    featured: z.boolean().default(false),
    order: z.number().int().default(99),
  }),
});

export const collections = { paseos };
