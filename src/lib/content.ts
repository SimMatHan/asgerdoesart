import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Work = CollectionEntry<'works'>;
export type Series = CollectionEntry<'series'>;

/** Alle værker, nyeste først (derefter alfabetisk på dansk titel). */
export async function getWorks(): Promise<Work[]> {
	const works = await getCollection('works');
	return works.sort(
		(a, b) => b.data.year - a.data.year || a.data.title.da.localeCompare(b.data.title.da, 'da'),
	);
}

export async function getFeaturedWorks(): Promise<Work[]> {
	return (await getWorks()).filter((w) => w.data.featured);
}

export async function getAllSeries(): Promise<Series[]> {
	return (await getCollection('series')).sort((a, b) =>
		(b.data.period ?? '').localeCompare(a.data.period ?? ''),
	);
}

export async function getWorksInSeries(id: string): Promise<Work[]> {
	return (await getWorks()).filter((w) => w.data.series.some((s) => s.id === id));
}

export async function getSettings() {
	const entry = await getEntry('site', 'settings');
	if (!entry) throw new Error('Mangler src/content/site/settings.yaml');
	return entry.data;
}

export async function getPage(id: 'om' | 'kontakt') {
	const entry = await getEntry('pages', id);
	if (!entry) throw new Error(`Mangler src/content/pages/${id}.yaml`);
	return entry.data;
}
