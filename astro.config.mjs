// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
	// Opdateres, når der er et rigtigt domæne.
	site: 'https://asgerdoesart.vercel.app',
	i18n: {
		defaultLocale: 'da',
		locales: ['da', 'en'],
		routing: {
			// Dansk i roden (/vaerker), engelsk under /en (/en/works).
			prefixDefaultLocale: false,
		},
	},
	// Sitet er statisk. React og adapteren bruges kun af Keystatic-brugerfladen
	// (/keystatic) og dens API, som kører som serverless-funktion på Vercel.
	integrations: [react(), keystatic()],
	adapter: vercel(),
});
