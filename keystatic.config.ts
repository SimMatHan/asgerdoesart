import { collection, config, fields, singleton } from '@keystatic/core';

/**
 * Keystatic-CMS: brugerfladen på /keystatic.
 *
 * Felterne skal matche skemaet i src/content.config.ts. Ændrer du det ene,
 * så ret det andet.
 *
 * Lagring:
 * - Produktion (Vercel): GitHub. Ændringer bliver til commits i repoet.
 * - Lokalt (`npm run dev`): filerne på disken. Sæt PUBLIC_KEYSTATIC_MODE=github
 *   for at teste GitHub-tilstand lokalt.
 */
const useGithub = import.meta.env.PROD || import.meta.env.PUBLIC_KEYSTATIC_MODE === 'github';

/** Tekst på dansk (påkrævet) og engelsk (valgfri). */
const localizedText = (label: string, opts: { multiline?: boolean; description?: string } = {}) =>
	fields.object(
		{
			da: fields.text({
				label: `${label} (dansk)`,
				multiline: opts.multiline,
				validation: { isRequired: true },
			}),
			en: fields.text({
				label: `${label} (engelsk)`,
				description: 'Kan stå tom – så vises den danske tekst.',
				multiline: opts.multiline,
			}),
		},
		{ label, description: opts.description },
	);

const optionalLocalizedText = (label: string, opts: { description?: string } = {}) =>
	fields.object(
		{
			da: fields.text({ label: `${label} (dansk)`, multiline: true }),
			en: fields.text({
				label: `${label} (engelsk)`,
				description: 'Kan stå tom – så vises den danske tekst.',
				multiline: true,
			}),
		},
		{ label, description: opts.description },
	);

const paragraphHint = 'Lav et nyt afsnit ved at indsætte en tom linje.';

export default config({
	storage: useGithub
		? { kind: 'github', repo: { owner: 'SimMatHan', name: 'asgerdoesart' } }
		: { kind: 'local' },
	ui: {
		brand: { name: 'Asgerdoesart' },
		navigation: {
			Indhold: ['works', 'series'],
			Sider: ['settings', 'about', 'contact'],
		},
	},
	collections: {
		works: collection({
			label: 'Værker',
			path: 'src/content/works/*',
			format: 'yaml',
			slugField: 'title',
			columns: ['title', 'year'],
			entryLayout: 'form',
			schema: {
				title: fields.slug({
					name: { label: 'Titel (dansk)', validation: { isRequired: true } },
					slug: {
						label: 'Adresse (slug)',
						description: 'Bruges i webadressen, fx /vaerker/nat. Undgå at ændre den bagefter.',
					},
				}),
				titleEn: fields.text({
					label: 'Titel (engelsk)',
					description: 'Kan stå tom – så vises den danske titel.',
				}),
				// Tekstfelt i stedet for tal, så året ikke vises som "2.025".
				year: fields.text({
					label: 'År',
					validation: {
						isRequired: true,
						pattern: { regex: /^\d{4}$/, message: 'Skriv året med fire cifre, fx 2025' },
					},
				}),
				technique: localizedText('Teknik'),
				dimensions: fields.text({ label: 'Mål', description: 'Fx 120 × 90 cm' }),
				status: fields.select({
					label: 'Status',
					options: [
						{ label: 'Vis ikke', value: 'none' },
						{ label: 'Til salg', value: 'available' },
						{ label: 'Solgt', value: 'sold' },
						{ label: 'Privateje', value: 'private' },
					],
					defaultValue: 'none',
				}),
				featured: fields.checkbox({
					label: 'Udvalgt',
					description: 'Vis værket på forsiden.',
				}),
				images: fields.array(
					fields.object({
						src: fields.image({
							label: 'Billede',
							directory: 'src/assets/works',
							publicPath: '../../assets/works/',
							validation: { isRequired: true },
						}),
						alt: optionalLocalizedText('Billedbeskrivelse', {
							description:
								'Kort beskrivelse af billedet for blinde og svagtseende. Står den tom, bruges værkets titel.',
						}),
					}),
					{
						label: 'Billeder',
						description: 'Det første billede er hovedbilledet. Træk for at ændre rækkefølgen.',
						itemLabel: (props) => props.fields.alt.fields.da.value || 'Billede',
						validation: { length: { min: 1 } },
					},
				),
				description: optionalLocalizedText('Beskrivelse', { description: paragraphHint }),
				series: fields.multiRelationship({
					label: 'Serier og udstillinger',
					description: 'Vælg de serier eller udstillinger, værket hører til (valgfrit).',
					collection: 'series',
				}),
			},
		}),
		series: collection({
			label: 'Serier og udstillinger',
			path: 'src/content/series/*',
			format: 'yaml',
			slugField: 'title',
			columns: ['title', 'kind'],
			entryLayout: 'form',
			schema: {
				title: fields.slug({
					name: { label: 'Titel (dansk)', validation: { isRequired: true } },
					slug: { label: 'Adresse (slug)', description: 'Bruges i webadressen.' },
				}),
				titleEn: fields.text({
					label: 'Titel (engelsk)',
					description: 'Kan stå tom – så vises den danske titel.',
				}),
				kind: fields.select({
					label: 'Type',
					options: [
						{ label: 'Serie', value: 'series' },
						{ label: 'Udstilling', value: 'exhibition' },
					],
					defaultValue: 'series',
				}),
				period: fields.text({ label: 'Periode', description: 'Fx 2023–2024 eller Marts–april 2025' }),
				location: fields.text({ label: 'Sted', description: 'Fx galleri og by (mest til udstillinger)' }),
				description: optionalLocalizedText('Beskrivelse', { description: paragraphHint }),
			},
		}),
	},
	singletons: {
		settings: singleton({
			label: 'Forside og generelt',
			path: 'src/content/site/settings',
			format: 'yaml',
			schema: {
				name: fields.text({
					label: 'Kunstnernavn',
					description: 'Vises øverst på alle sider.',
					validation: { isRequired: true },
				}),
				intro: localizedText('Intro på forsiden', { multiline: true, description: paragraphHint }),
				email: fields.text({ label: 'E-mail', description: 'Vises på kontaktsiden.' }),
				links: fields.array(
					fields.object({
						label: fields.text({ label: 'Navn', description: 'Fx Instagram', validation: { isRequired: true } }),
						url: fields.url({ label: 'Link', validation: { isRequired: true } }),
					}),
					{
						label: 'Links (sociale medier m.m.)',
						itemLabel: (props) => props.fields.label.value || 'Link',
					},
				),
			},
		}),
		about: singleton({
			label: 'Om',
			path: 'src/content/pages/om',
			format: 'yaml',
			schema: {
				title: localizedText('Sidens titel'),
				body: localizedText('Tekst', { multiline: true, description: paragraphHint }),
			},
		}),
		contact: singleton({
			label: 'Kontakt',
			path: 'src/content/pages/kontakt',
			format: 'yaml',
			schema: {
				title: localizedText('Sidens titel'),
				body: localizedText('Tekst', { multiline: true, description: paragraphHint }),
			},
		}),
	},
});
