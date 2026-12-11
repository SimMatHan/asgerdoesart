// @ts-check
import { defineConfig } from 'astro/config';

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
});
