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
node build.mjs
```

Sidene genereres til `docs/`, som er kilden GitHub Pages publiserer fra.

Miljøvariabler:

- `SITE_URL` — brukes til canonical, Open Graph og sitemap. Standard: `https://utbetalt.no`
- `ADSENSE_ID` — f.eks. `ca-pub-1234…`. Settes den, legges AdSense-scriptet inn på alle sider.

```bash
SITE_URL=https://dittdomene.no ADSENSE_ID=ca-pub-123 node build.mjs
```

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
