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

/**
 * Keystatic kræver en enkelt tekst-titel (bruges til filnavnet), så titlen
 * gemmes som `title` (dansk) + `titleEn`. Her samles de til `{ da, en }`,
 * så siderne kan bruge `t()` som for alle andre tekster.
 */
const titled = {
	title: z.string(),
	titleEn: z.string().optional(),
};
const toLocalizedTitle = <T extends { title: string; titleEn?: string | undefined }>({
	titleEn,
	...rest
}: T) => ({ ...rest, title: { da: rest.title, en: titleEn } });

const works = defineCollection({
	loader: glob({ pattern: '*.yaml', base: './src/content/works' }),
	schema: ({ image }) =>
		z
			.object({
			...titled,
			// Keystatic gemmer året som tekst; begge dele accepteres.
			year: z.coerce.number().int(),
			technique: localized,
			dimensions: z.string().optional(),
			// 'none' = vis ingen status
			status: z.enum(['available', 'sold', 'private', 'none']).optional(),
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
		})
			.transform(toLocalizedTitle),
});

const series = defineCollection({
	loader: glob({ pattern: '*.yaml', base: './src/content/series' }),
	schema: z
		.object({
		...titled,
		kind: z.enum(['series', 'exhibition']),
		period: z.string().optional(),
		location: z.string().optional(),
		description: localized.optional(),
	})
		.transform(toLocalizedTitle),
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
