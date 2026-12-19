import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    category: z.string(),
    pos: z.string(),
    stripe: z.enum(['red', 'yellow', 'cobalt', 'silver']),
    period: z.string(),
    stack: z.array(z.string()),
    repoUrl: z.string().optional(),
    order: z.number(),
    summary: z.string(),
  }),
});

export const collections = { projects };
