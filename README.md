# Asgerdoesart

Website for kunstneren Asgerdoesart, bygget med [Astro](https://astro.build).

## Til Asger: sådan redigerer du indhold

> Kommer snart. Når CMS'et (Keystatic) er sat op, beskriver dette afsnit trin for trin, hvordan du logger ind, opretter værker, uploader billeder og redigerer tekster på dansk og engelsk.

## Til udvikling

Kræver Node 24 (se `.nvmrc`).

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # typetjek
npm run build    # produktionsbuild til ./dist
npm run preview  # se buildet lokalt
```

Arbejdsgang: ny branch per opgave → `npm run build` skal gå igennem → pull request. Der pushes aldrig direkte til `main`; merge til `main` deployer automatisk til produktion. Se `CLAUDE.md` for detaljer.
