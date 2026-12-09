import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per language: src/content/posts/<locale>/<slug>.md
// The same <slug> in each locale folder is the same article, translated.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string().min(1).max(120),
    description: z.string().min(1).max(240),
    tag: z.enum(['business', 'baby', 'usernames', 'passwords', 'projects']),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    readingTime: z.number().int().positive(),
    cta: z
      .object({
        title: z.string().optional(),
        text: z.string(),
        label: z.string(),
        href: z.string().startsWith('https://'),
      })
      .optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
