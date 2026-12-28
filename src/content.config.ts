import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const wikis = defineCollection({
  loader: glob({ base: './src/content/wikis', pattern: '**/*.{yaml,yml}' }),
  schema: z.object({
    title: z.string(),
    url: z.string().url(),
    background: z.string(),
    logo: z.string().optional(),
    order: z.number().default(0),
    hidden: z.boolean().default(false),
  }),
});

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdoc}' }),
  schema: z.object({
    title: z.string(),
    author: z.string().default('Winter'),
    published: z.coerce.date(),
    keywords: z.array(z.string()).default([]),
    description: z.string(),
  }),
});

export const collections = { wikis, posts };
