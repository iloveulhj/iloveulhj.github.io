import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
export const collections = {
  articles: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: process.env.BLOG_FIXTURE_TEST === '1' ? './tests/fixtures/articles' : './src/content/articles' }),
    schema: z.object({
      title: z.string(), description: z.string(), date: z.coerce.date(),
      category: z.string(), tags: z.array(z.string()).default([]),
      lang: z.enum(['ko','en']).default('ko'),
      section: z.enum(['knowledge','radar','lab','journey']).default('knowledge'),
      stage: z.enum(['Adopt','Trial','Assess','Hold']).optional(),
    }),
  }),
};
