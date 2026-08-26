# Utbetalt

Norske økonomikalkulatorer. Statisk nettsted, null avhengigheter, null byggetid av betydning.

## Kalkulatorer

| Side | Regner ut |
|---|---|
| `/` | Bruttolønn → nettolønn, med trinnskatt, trygdeavgift og marginalskatt |
| `/feriepenger/` | Feriepenger med 10,2 / 12 / 12,5 / 14,3 % |
| `/timelonn/` | Timelønn ↔ månedslønn ↔ årslønn |
| `/boliglan/` | Terminbeløp, annuitet vs. serielån, rentefradrag, stresstest |
| `/laneevne/` | Maks lån etter utlånsforskriften |
| `/mva/` | Merverdiavgift, 25 / 15 / 12 % |

## Kjøre lokalt

```bash
node build.mjs && npx http-server docs -p 4321
```

## Bygge

```bash
npm run build
```

Sidene genereres til `docs/`.

Miljøvariabler:

- `SITE_URL` — canonical, Open Graph og sitemap. Overstyrer alt annet.
- `ADSENSE_ID` — f.eks. `ca-pub-1234…`. Settes den, legges AdSense-scriptet inn på alle sider.

```bash
SITE_URL=https://dittdomene.no ADSENSE_ID=ca-pub-123 npm run build
```

## Deploy

### Vercel

`vercel.json` er ferdig satt opp — byggkommando, output-katalog og trailing slash.
Koble repoet til Vercel, så trengs ingen innstillinger i dashbordet.

Finner `SITE_URL` seg selv på Vercel: er den ikke satt eksplisitt, brukes
produksjonsdomenet fra `VERCEL_PROJECT_PRODUCTION_URL`. Preview-deployer får
`noindex` og en `robots.txt` som stenger alt ute, men beholder canonical mot
produksjon — slik havner aldri preview-URL-er i søkeresultatene.

Har du eget domene, sett `SITE_URL` som miljøvariabel i Vercel-prosjektet.

### GitHub Pages

Publiserer fra `main` → `/docs`. Fordi `docs/` er committet, må du bygge med
riktig `SITE_URL` før du pusher:

```bash
SITE_URL=https://sondrewiger.github.io/utbetalt npm run build
```

> Kjører du begge samtidig, ligger samme innhold på to domener. Velg ett av dem
> som canonical — ellers konkurrerer de mot hverandre i søk.

## Node-versjoner

`package.json` har bevisst **ingen** `"type": "module"`:

- `build.mjs`, `test.mjs` og `src/pages/*.mjs` er ESM via filendelsen — entydig på alle Node-versjoner.
- `src/assets/app.js` er en nettleser-IIFE som eksponerer seg via `module.exports`, og må tolkes som CommonJS av testene.

Sidemodulene *må* hete `.mjs`. Med `.js` og uten `"type"`-felt virker de bare på
Node 22.7+ der syntaksdeteksjon er på, og bygget knekker på eldre Node.

## Teste skattemotoren

```bash
node test.mjs
```

28 tester som dekker skattetrinn, opptrappingssonen for trygdeavgift, minstefradragstaket,
rentefradrag, marginalskatt og begge lånetypene.

## Oppdatere satser for nytt skatteår

Alt ligger i ett objekt: `SATSER` øverst i [`src/assets/app.js`](src/assets/app.js).
Oppdater tallene der, kjør `node test.mjs` (forventede verdier i testen må også oppdateres),
og bygg på nytt. Tallene i brødteksten må endres manuelt i `src/pages/*.js`.

## Struktur

```
build.mjs          statisk sidegenerator
test.mjs           tester for skattemotoren
src/assets/app.js  alle kalkulatorene + SATSER
src/assets/style.css
src/pages/*.js     én fil per side: meta, kalkulator-HTML, innhold, FAQ
docs/              generert output (committes — GitHub Pages serverer herfra)
```
