# Asgerdoesart

Website for kunstneren Asgerdoesart: https://asgerdoesart.vercel.app

---

## Til Asger: sådan redigerer du indholdet

Alt indhold – værker, serier, udstillinger og teksterne på siderne – redigeres i en web-brugerflade. Du skal ikke røre kode.

### Første gang

1. Du skal have en (gratis) konto på [github.com](https://github.com) og være inviteret til projektet. Simon sender invitationen; du får en mail fra GitHub, som du skal acceptere.
2. Gå til **https://asgerdoesart.vercel.app/keystatic**
3. Klik **Log in with GitHub** og godkend. Næste gang er du logget ind automatisk.

Tip: Gem adressen som bogmærke. Brugerfladen virker også på mobil og tablet.

> Knapperne i brugerfladen er på engelsk (fx **Save**, **Create**, **Add**, **Delete**), mens felterne er på dansk.

### Opret et nyt værk

1. Vælg **Værker** i menuen og klik **Add** (øverst til højre).
2. Udfyld felterne:
   - **Titel (dansk)** – påkrævet. *Adresse (slug)* udfyldes automatisk ud fra titlen og bliver værkets webadresse, fx `/vaerker/nat`. Lad den være, når værket først er udgivet.
   - **Titel (engelsk)** – kan stå tom; så vises den danske.
   - **År** – fire cifre, fx `2025`.
   - **Teknik** – fx "Olie på lærred" / "Oil on canvas".
   - **Mål** – fx `120 × 90 cm`.
   - **Status** – Til salg, Solgt, Privateje eller *Vis ikke*.
   - **Udvalgt** – sæt flueben, hvis værket skal vises på forsiden.
3. **Billeder**: klik **Add**, vælg en billedfil og skriv gerne en kort *billedbeskrivelse* (bruges af blinde og svagtseende og af søgemaskiner). Tilføj flere billeder på samme måde. **Det første billede er hovedbilledet**; træk i billederne for at ændre rækkefølgen.
4. **Beskrivelse** – fri tekst. Lav et nyt afsnit ved at indsætte en tom linje.
5. **Serier og udstillinger** – vælg evt. hvilke serier/udstillinger værket hører til.
6. Klik **Create**.

### Ret eller slet et værk

Vælg **Værker**, klik på værket, ret felterne og klik **Save**. Slet med menuen **⋯** øverst til højre → **Delete**.

### Serier og udstillinger

Under **Serier og udstillinger** opretter du en serie eller en udstilling på samme måde. Vælg **Type** (Serie eller Udstilling) og udfyld periode, sted og beskrivelse. Hver får sin egen side, der viser de værker, der er knyttet til den. Selve tilknytningen laves inde på værket.

### Forside, Om og Kontakt

- **Forside og generelt**: kunstnernavn, introteksten på forsiden, e-mail og links (fx Instagram).
- **Om** og **Kontakt**: sidernes titel og tekst.

### Dansk og engelsk

Alle tekster har et dansk og et engelsk felt. Dansk er påkrævet. Står det engelske felt tomt, vises den danske tekst på den engelske side – så du kan sagtens skrive engelsk senere.

### Hvornår kan man se ændringerne?

Når du klikker **Save** eller **Create**, gemmes ændringen i projektet på GitHub, og sitet bygges automatisk igen. **Efter 1–2 minutter er ændringen live** på https://asgerdoesart.vercel.app. Se den ikke? Genindlæs siden.

### Gode råd om billeder

- Upload gerne i høj kvalitet (JPG eller PNG, fx 2500–4000 px på den længste side). Sitet laver selv mindre og hurtigere versioner til mobil og computer.
- Hold dig under ca. 10 MB pr. billede.
- Fotografér værket lige forfra, i jævnt lys og beskåret til kanten af værket.

### Hvis noget går galt

Intet forsvinder: alle tidligere versioner gemmes på GitHub, så Simon kan altid hente en ældre version frem. Skriv til Simon, hvis noget ser forkert ud.

---

## Til udvikling

Kræver Node 24 (se `.nvmrc`). Se `CLAUDE.md` for stack, struktur og arbejdsgang.

```sh
npm install
npm run dev      # http://localhost:4321 (CMS lokalt: http://localhost:4321/keystatic)
npm run check    # typetjek
npm run build    # produktionsbuild
npm run preview  # se buildet lokalt
```

Arbejdsgang: ny branch per opgave → `npm run check` og `npm run build` skal gå igennem → pull request. Der pushes aldrig direkte til `main`; merge til `main` deployer automatisk til produktion.

### CMS (Keystatic)

- Konfiguration: `keystatic.config.ts` (felterne skal matche `src/content.config.ts`).
- Lokalt (`npm run dev`) gemmer Keystatic direkte i filerne på disken – brug det til at teste, og commit via en branch som normalt.
- I produktion gemmer Keystatic via GitHub (GitHub App). Det kræver miljøvariablerne i `.env.example`, sat i Vercel.
- For at teste GitHub-tilstand lokalt: `PUBLIC_KEYSTATIC_MODE=github npm run dev` (kræver en lokal `.env`).
