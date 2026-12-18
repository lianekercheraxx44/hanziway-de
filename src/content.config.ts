import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const hskLevel = z.enum(['HSK 1', 'HSK 2', 'HSK 3', 'HSK 4', 'HSK 5', 'HSK 6']);

const vocabulary = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/vocabulary' }),
  schema: z.object({
    word: z.string(),
    pinyin: z.string(),
    meaning: z.string(),
    level: hskLevel,
    pos: z.string().default('Wort'),
    topic: z.string().default('Allgemein'),
    example: z.string(),
    exampleTranslation: z.string(),
    imageAlt: z.string().optional(),
    publishedAt: z.coerce.date(),
  }),
});

const grammar = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/grammar' }),
  schema: z.object({
    title: z.string(),
    level: hskLevel,
    pattern: z.string(),
    summary: z.string(),
    publishedAt: z.coerce.date(),
  }),
});

const reading = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reading' }),
  schema: z.object({
    title: z.string(),
    level: hskLevel,
    summary: z.string(),
    wordCount: z.number(),
    readTime: z.string(),
    publishedAt: z.coerce.date(),
  }),
});

const culture = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/culture' }),
  schema: z.object({
    title: z.string(),
    category: z.string().default('Kultur'),
    summary: z.string(),
    publishedAt: z.coerce.date(),
  }),
});

export const collections = { vocabulary, grammar, reading, culture };
