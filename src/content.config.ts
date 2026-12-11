import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Tekst på dansk og engelsk. Dansk er påkrævet; tom eller manglende engelsk
 * falder tilbage til dansk (se `t()` i src/i18n.ts).
 */
const localized = z.object({
	da: z.string(),
	en: z.string().optional(),
});

const works = defineCollection({
	loader: glob({ pattern: '*.yaml', base: './src/content/works' }),
	schema: ({ image }) =>
		z.object({
			title: localized,
			year: z.number().int(),
			technique: localized,
			dimensions: z.string().optional(),
			status: z.enum(['available', 'sold', 'private']).optional(),
			featured: z.boolean().default(false),
			images: z
				.array(
					z.object({
						src: image(),
						alt: localized.optional(),
					}),
				)
				.min(1),
			description: localized.optional(),
			series: z.array(reference('series')).default([]),
		}),
});

const series = defineCollection({
	loader: glob({ pattern: '*.yaml', base: './src/content/series' }),
	schema: z.object({
		title: localized,
		kind: z.enum(['series', 'exhibition']),
		period: z.string().optional(),
		location: z.string().optional(),
		description: localized.optional(),
	}),
});

const pages = defineCollection({
	loader: glob({ pattern: '*.yaml', base: './src/content/pages' }),
	schema: z.object({
		title: localized,
		body: localized,
	}),
});

const site = defineCollection({
	loader: glob({ pattern: '*.yaml', base: './src/content/site' }),
	schema: z.object({
		name: z.string(),
		intro: localized,
		email: z.string().optional(),
		links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
	}),
});

export const collections = { works, series, pages, site };
