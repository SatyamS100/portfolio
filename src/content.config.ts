import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    domain: z.enum(['CV', 'DL / Multimodal', 'Agentic / NLP', 'ML']),
    role: z.string(),
    org: z.string(),
    timeframe: z.string(),
    sortOrder: z.number(),
    featured: z.boolean().default(true),
    bboxLabel: z.string(),
    bboxScore: z.string(),
    metricPrimary: z.string(),
    metricLabel: z.string(),
    secondaryMetric: z.string().optional(),
    architecture: z.string(),
    dataset: z.string(),
    stack: z.array(z.string()),
    summary: z.string(),
    figure: z.enum(['musiq', 'perfios', 'yoshi', 'jhumpa', 'venture', 'sentiment', 'interview']),
    repoUrl: z.string().optional(),
    demoUrl: z.string().optional(),
    highlights: z.array(z.string()),
  }),
});

const log = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/log' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    status: z.enum(['building', 'experiment', 'reading', 'shipped']),
    summary: z.string(),
    tag: z.string().optional(),
  }),
});

export const collections = { projects, log };
