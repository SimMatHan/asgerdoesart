# Asgerdoesart – kunstnerwebsite

Website for kunstneren **Asgerdoesart**. Sitet skal både give overblik over værkerne og på sigt være en udstilling i sig selv: eksplorativt, visuelt og med plads til at eksperimentere. Fundamentet skal være enkelt, neutralt og nemt at bygge videre på; det kunstneriske design kommer senere.

- Repo: https://github.com/SimMatHan/asgerdoesart (offentligt)
- Ejer/udvikler: Simon (giver opgaver i Claude Code). Kunstneren (Asger) redigerer indhold via CMS'et.
- Sprog: **dansk og engelsk**. Dansk er standard på `/`, engelsk under `/en/`. Kommunikation med Simon foregår på dansk.

## Stack

- **Astro** (statisk output) + **TypeScript** (strict)
- **Content collections** til indhold; indholdsfiler ligger i repoet
- **Keystatic** som git-baseret CMS (GitHub-mode), brugerflade på `/keystatic`
- **Vercel**: preview-deploy per PR, produktion ved merge til `main`
- Billeder via Astros billedoptimering (`<Image>` / `<Picture>`, AVIF/WebP, responsive størrelser)
- Ren CSS med CSS-variabler, ingen CSS-framework
- Node 24 LTS (se `.nvmrc`)

Princip: **ingen unødvendige afhængigheder**. Tilføj kun en pakke, hvis den løser et reelt problem, og nævn den i PR-beskrivelsen.

## Indholdsmodel

Skemaet er defineret **to steder, som skal holdes i sync**: `src/content.config.ts` (Astro/Zod, bruges af sitet) og `keystatic.config.ts` (CMS-felterne). Indhold er YAML-filer i `src/content/`, skrevet af Keystatic:

- **Værk** (`works/<slug>.yaml`): `title` (dansk, giver filnavnet) + `titleEn`, `year` (tekst, 4 cifre), `technique`, `dimensions`, `status` (`none`/`available`/`sold`/`private`), `featured`, `images` (liste af `src` + `alt`; første er hovedbillede), `description`, `series` (liste af serie-slugs)
- **Serie/Udstilling** (`series/<slug>.yaml`): `title` + `titleEn`, `kind` (`series`/`exhibition`), `period`, `location`, `description`
- **Side** (Keystatic-singletons `pages/om.yaml`, `pages/kontakt.yaml`): `title`, `body`
- **Indstillinger** (singleton `site/settings.yaml`): kunstnernavn, intro, e-mail, links
- Øvrige oversatte felter er objekter `{ da, en }`. Dansk er påkrævet; tom engelsk (`""`) falder tilbage til dansk (`t()` i `src/i18n.ts`). `title`/`titleEn` samles til `{ da, en }` af en transform i `content.config.ts`. Lange tekster er ren tekst; tom linje = nyt afsnit.
- Værkbilleder ligger i `src/assets/works/<slug>/images/<n>/src.<ext>` (Keystatics navngivning) og refereres relativt fra YAML (`../../assets/works/...`), så Astro optimerer dem.

## CMS (Keystatic)

- Brugerflade på `/keystatic`. Kører som serverless-funktion via `@astrojs/vercel`; resten af sitet er statisk. React bruges kun af Keystatic.
- Lokalt (`npm run dev`) gemmer den til disken (`kind: 'local'`); i produktion via GitHub (`kind: 'github'`). `PUBLIC_KEYSTATIC_MODE=github` tvinger GitHub-tilstand lokalt.
- Miljøvariabler: se `.env.example` (sættes i Vercel). Commit aldrig `.env`.
- Asgers ændringer i produktion bliver commits direkte på `main` og deployes automatisk.

## Struktur og i18n

- `src/i18n.ts`: sprog, URL'er per sprog (`paths`), UI-tekster (`ui`) og `t()`.
- `src/views/*.astro`: selve siderne, som tager `lang` som prop.
- `src/pages/`: tynde route-filer. Dansk i roden (`/vaerker/`, `/serier/`, `/om/`, `/kontakt/`), engelsk under `/en/` (`/en/works/`, `/en/series/`, `/en/about/`, `/en/contact/`). En ny side kræver en route-fil per sprog + en entry i `paths`.
- `src/layouts/Layout.astro`: header/nav/sprogskifter/footer, hreflang. Hver side giver `alternate` (samme side på det andet sprog).
- `src/styles/global.css`: CSS-variabler og grundstil. Mobil først.
- Billeder: `<Image>` i grids (små bredder), `<Picture>` med AVIF/WebP og op til 2400px på værksider.

## Kommandoer

```sh
npm install        # installer afhængigheder
npm run dev        # dev-server på http://localhost:4321
npm run check      # typetjek (astro check)
npm run build      # produktionsbuild til ./dist (SKAL gå igennem før PR)
npm run preview    # se produktionsbuild lokalt
```

Start dev-serveren i baggrunden med `npx astro dev --background` (styr den med `astro dev stop|status|logs`).

## Workflow-regler (skal altid følges)

1. Simon giver en opgave.
2. Opret en **ny branch** fra opdateret `main` (`git switch main && git pull && git switch -c <type>/<kort-navn>`, fx `feat/vaerkoversigt`, `fix/billedstorrelser`).
3. Lav ændringerne, **kør `npm run check` og `npm run build` lokalt og sørg for at begge går igennem**.
4. Commit, push branchen og åbn en PR med `gh pr create` med en kort beskrivelse af **hvad** og **hvorfor**.
5. Vercel laver automatisk et preview-link på PR'en. Simon merger; merge til `main` deployer til produktion.

Regler:
- **Commit og push aldrig direkte til `main`.** (Eneste undtagelse var det allerførste initial commit.)
- **Én opgave = én branch = én PR.**
- Merge aldrig selv PR'er – det gør Simon.
- Sig tydeligt til, når Simon selv skal gøre noget (konti, hosting, miljøvariabler, GitHub-indstillinger osv.).
- Indholdsændringer fra Asger kommer via Keystatic som commits; rør ikke hans indhold uden at blive bedt om det.
- Asgers commits lander direkte på `main`: kør altid `git pull` på `main`, før du opretter en ny branch.

Håndhævelse:
- GitHub-ruleset `main` blokerer kun sletning og force-push. PR og byggetjek er **ikke** påkrævet af GitHub, fordi Keystatic skal kunne committe direkte til `main` for Asger (Keystatic gemmer som den indloggede bruger, så en app-undtagelse virker ikke).
- Derfor håndhæves reglerne for Claude af hooken `.claude/hooks/beskyt-main.sh` (PreToolUse på Bash): den blokerer `git commit` på `main`, `git push` til/fra `main` og `gh pr merge`. Omgå den aldrig; bliver et kald blokeret, så opret en branch.
- GitHub Actions kører stadig typetjek og build på hver PR – vent på grønt, før du melder en PR klar.

## Dokumentation

- Astro: https://docs.astro.build (routing, content collections, i18n, billeder)
- Keystatic: https://keystatic.com/docs
