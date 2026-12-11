export const languages = ['da', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'da';

export type Localized = { da: string; en?: string | undefined };

/** Vælg tekst på sproget; tom/manglende engelsk falder tilbage til dansk. */
export function t(text: Localized | undefined, lang: Lang): string {
	if (!text) return '';
	if (lang === 'en' && text.en?.trim()) return text.en;
	return text.da;
}

/** Del en flerlinjet tekst op i afsnit (adskilt af tomme linjer). */
export function paragraphs(text: string): string[] {
	return text
		.split(/\n\s*\n/)
		.map((p) => p.trim())
		.filter(Boolean);
}

/** URL'er per sprog. Danske stier ligger i roden, engelske under /en. */
export const paths = {
	home: (lang: Lang) => (lang === 'da' ? '/' : '/en/'),
	works: (lang: Lang) => (lang === 'da' ? '/vaerker/' : '/en/works/'),
	work: (lang: Lang, slug: string) => `${paths.works(lang)}${slug}/`,
	series: (lang: Lang, slug: string) =>
		lang === 'da' ? `/serier/${slug}/` : `/en/series/${slug}/`,
	about: (lang: Lang) => (lang === 'da' ? '/om/' : '/en/about/'),
	contact: (lang: Lang) => (lang === 'da' ? '/kontakt/' : '/en/contact/'),
};

/** Faste tekster i brugerfladen. */
export const ui = {
	da: {
		'nav.works': 'Værker',
		'nav.about': 'Om',
		'nav.contact': 'Kontakt',
		'lang.switch': 'English',
		'lang.switchLabel': 'Read in English',
		'home.featured': 'Udvalgte værker',
		'home.allWorks': 'Se alle værker',
		'works.title': 'Værker',
		'works.seriesTitle': 'Serier og udstillinger',
		'work.year': 'År',
		'work.technique': 'Teknik',
		'work.dimensions': 'Mål',
		'work.status': 'Status',
		'work.partOf': 'Del af',
		'work.back': 'Alle værker',
		'status.available': 'Til salg',
		'status.sold': 'Solgt',
		'status.private': 'Privateje',
		'kind.series': 'Serie',
		'kind.exhibition': 'Udstilling',
		'series.works': 'Værker',
		'contact.email': 'E-mail',
		'contact.links': 'Find mig også her',
		'notFound.title': 'Siden findes ikke',
		'notFound.back': 'Til forsiden',
		'skip': 'Gå til indhold',
	},
	en: {
		'nav.works': 'Works',
		'nav.about': 'About',
		'nav.contact': 'Contact',
		'lang.switch': 'Dansk',
		'lang.switchLabel': 'Læs på dansk',
		'home.featured': 'Selected works',
		'home.allWorks': 'See all works',
		'works.title': 'Works',
		'works.seriesTitle': 'Series and exhibitions',
		'work.year': 'Year',
		'work.technique': 'Technique',
		'work.dimensions': 'Dimensions',
		'work.status': 'Status',
		'work.partOf': 'Part of',
		'work.back': 'All works',
		'status.available': 'Available',
		'status.sold': 'Sold',
		'status.private': 'Private collection',
		'kind.series': 'Series',
		'kind.exhibition': 'Exhibition',
		'series.works': 'Works',
		'contact.email': 'Email',
		'contact.links': 'Also find me here',
		'notFound.title': 'Page not found',
		'notFound.back': 'Go to the front page',
		'skip': 'Skip to content',
	},
} as const;

export type UiKey = keyof (typeof ui)['da'];

export function useTranslations(lang: Lang) {
	return (key: UiKey) => ui[lang][key];
}
