import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({
  label: z.string(),
  url: z.string(),
  type: z.string().optional(),
});

// Portfolio projects. `featured: true` puts a project in "Selected work"
// and gives it a case-study page at /work/<file-name>.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    featured: z.boolean().default(false),
    /** Kept in the repo but left off the site. */
    hidden: z.boolean().default(false),
    order: z.number().default(100),
    work: z.enum(['Client', 'Freelance', 'Personal', 'Internal']).optional(),
    category: z.string(),
    period: z.string(),
    icon: z.string().default('code'),
    summary: z.string(),
    metric: z.string().optional(),
    highlights: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
    links: z.array(link).default([]),
    cover: z.string().optional(),
    status: z.string().optional(),
  }),
});

// Resource pages that go with reels and shorts: /r/<file-name>.
const resources = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    keyword: z.string().optional(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    instagram: z.string().optional(),
    youtube: z.string().optional(),
    prompts: z.array(z.object({ title: z.string().optional(), text: z.string() })).default([]),
    files: z.array(z.object({ label: z.string(), file: z.string() })).default([]),
    links: z.array(link).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, resources };
