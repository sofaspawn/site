import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    technologies: z.array(z.string()).nonempty(),
    order: z.number(),
    status: z.string(),
    repository: z.url(),
    demo: z.url().optional(),
    demoLabel: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    published: z.coerce.date().optional(),
    updated: z.coerce.date().optional(),
    originalUrl: z.url().optional(),
    relatedProjects: z.array(z.string()).default([]),
    draft: z.boolean().default(true),
  }).refine(entry => entry.draft || Boolean(entry.published), {
    message: 'Published notes require a publication date.',
  }).refine(entry => !entry.updated || !entry.published || entry.updated >= entry.published, {
    message: 'The modification date must be on or after the publication date.',
  }),
});

export const collections = { projects, writing };
