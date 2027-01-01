import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    cover: z.string().optional(),
    /** Open Graph / Twitter share image. Falls back to cover when omitted. */
    ogImage: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()).default([]),
    status: z.enum(['live', 'in-progress', 'archived']).default('in-progress'),
    kind: z.enum(['cli', 'web', 'product']).optional(),
    openSource: z.boolean().default(false),
    url: z.string().url().optional(),
    github: z.string().url().optional(),
    install: z.string().optional(),
    image: z.string().optional(),
    order: z.number().default(99),
  }),
});

export const collections = { blog, projects };
