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

## Indholdsmodel (planlagt)

- **Værk**: titel (da/en), år, teknik (da/en), mål, status (til salg / solgt / privateje), billeder, beskrivelse (da/en), udvalgt, relationer til serier/udstillinger
- **Serie/Udstilling**: én type med et `type`-felt; titel, periode, sted, beskrivelse
- **Side**: fx Om og Kontakt
- Oversatte felter falder tilbage til dansk, hvis engelsk mangler.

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

## Dokumentation

- Astro: https://docs.astro.build (routing, content collections, i18n, billeder)
- Keystatic: https://keystatic.com/docs
