/* Utbetalt — statisk sidegenerator. Null avhengigheter. */
import { readdir, readFile, writeFile, mkdir, rm, cp } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SRC = join(__dirname, "src");
const OUT = join(__dirname, "docs");

/* Canonical-, OG- og sitemap-URL.
   Prioritet: eksplisitt SITE_URL > Vercels produksjonsdomene > standard.
   Preview-bygg på Vercel peker bevisst på produksjonsdomenet, slik at
   canonical alltid viser til versjonen som faktisk skal indekseres. */
function resolveSiteUrl() {
  const explicit = process.env.SITE_URL;
  if (explicit) return explicit;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (process.env.VERCEL_URL) return "https://" + process.env.VERCEL_URL;
  return "https://utbetalt.no";
}
const SITE_URL = resolveSiteUrl().replace(/\/$/, "");

/* Preview-deployer skal aldri havne i søkeresultatene. */
const IS_PREVIEW = process.env.VERCEL_ENV === "preview";

const SITE_NAME = "Utbetalt";
const ADSENSE_ID = process.env.ADSENSE_ID || "";   // f.eks. "ca-pub-1234567890123456"

const BUILD_DATE = new Date().toISOString().slice(0, 10);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
  .replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* ---------------- layout ---------------- */
function layout(page, pages) {
  const depth = page.slug === "" ? 0 : 1;
  const up = depth ? "../" : "";
  const canonical = SITE_URL + (page.slug === "" ? "/" : `/${page.slug}/`);

  const nav = pages
    .filter((p) => !p.hideNav)
    .slice().sort((a, b) => a.navOrder - b.navOrder)
    .map((p) => {
      const href = p.slug === "" ? (up || "./") : `${up}${p.slug}/`;
      const cur = p.slug === page.slug ? ' aria-current="page"' : "";
      return `<a href="${href}"${cur}>${esc(p.nav)}</a>`;
    }).join("\n        ");

  /* --- strukturerte data: gir rike resultater i Google --- */
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: page.h1,
      url: canonical,
      applicationCategory: "FinanceApplication",
      operatingSystem: "All",
      inLanguage: "nb-NO",
      description: page.description,
      offers: { "@type": "Offer", price: "0", priceCurrency: "NOK" },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL + "/" }
    }
  ];
  if (page.faq?.length) {
    ld.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a.replace(/<[^>]+>/g, "") }
      }))
    });
  }
  if (page.slug !== "") {
    ld.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Forsiden", item: SITE_URL + "/" },
        { "@type": "ListItem", position: 2, name: page.nav, item: canonical }
      ]
    });
  }

  const faqHtml = page.faq?.length ? `
      <h2 id="sporsmal">Ofte stilte spørsmål</h2>
      <div class="faq">
        ${page.faq.map((f) => `<details>
          <summary>${esc(f.q)}</summary>
          <div class="ans">${f.a}</div>
        </details>`).join("\n        ")}
      </div>` : "";

  const related = (page.related || [])
    .map((slug) => pages.find((p) => p.slug === slug))
    .filter(Boolean);

  const relatedHtml = related.length ? `
      <h2>Andre kalkulatorer</h2>
      <div class="tools-grid">
        ${related.map((p) => `<a class="tool-card" href="${up}${p.slug === "" ? "" : p.slug + "/"}">
          <span class="t">${esc(p.nav)}</span>
          <span class="d">${esc(p.cardText || p.description.slice(0, 78))}</span>
        </a>`).join("\n        ")}
      </div>` : "";

  const adsenseHead = ADSENSE_ID
    ? `\n  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}" crossorigin="anonymous"></script>`
    : "";

  return `<!doctype html>
<html lang="no">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}">
  <link rel="canonical" href="${canonical}">
  <meta name="robots" content="${IS_PREVIEW ? "noindex, nofollow" : "index, follow, max-snippet:-1, max-image-preview:large"}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="nb_NO">
  <meta property="og:site_name" content="${SITE_NAME}">
  <meta property="og:title" content="${esc(page.title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:url" content="${canonical}">
  <meta name="twitter:card" content="summary">
  <meta name="theme-color" content="#0d6b5a" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0d1715" media="(prefers-color-scheme: dark)">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%230d6b5a'/%3E%3Ctext x='16' y='23' font-family='-apple-system,sans-serif' font-size='19' font-weight='700' fill='white' text-anchor='middle'%3Ekr%3C/text%3E%3C/svg%3E">
  <link rel="stylesheet" href="${up}assets/style.css">
  <script defer src="${up}assets/app.js"></script>${adsenseHead}
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
  <header class="site-head">
    <div class="wrap">
      <a class="brand" href="${up || "./"}">Utbetalt<span>.</span></a>
      <nav class="nav">
        ${nav}
      </nav>
    </div>
  </header>

  <main>
    <div class="wrap">
      <div class="hero">
        <h1>${esc(page.h1)}</h1>
        <p class="lede">${page.lede}</p>
      </div>

      ${page.calc}

      <div class="ad-slot" data-slot="top"></div>

      <div class="content">
        ${page.content}
        ${faqHtml}
        ${page.offer || ""}
        ${relatedHtml}
        <p class="updated">Oppdatert ${BUILD_DATE} med satser for inntektsåret 2026.</p>
      </div>
    </div>
  </main>

  <footer class="site-foot">
    <div class="wrap">
      <div class="foot-links">
        ${pages.slice().sort((a, b) => a.navOrder - b.navOrder)
          .map((p) => `<a href="${up}${p.slug === "" ? "" : p.slug + "/"}">${esc(p.nav)}</a>`).join("\n        ")}
      </div>
      <p><strong>${SITE_NAME}</strong> er en gratis samling norske økonomikalkulatorer.
      Satsene følger Skatteetaten og Finansdepartementet for inntektsåret ${new Date().getFullYear()}.</p>
      <p>Beregningene er forenklede og gir et estimat. De tar ikke hensyn til alle fradrag,
      særregler eller din individuelle situasjon, og er ikke økonomisk rådgivning.
      Sjekk alltid mot Skatteetaten eller banken din før du tar en beslutning.</p>
    </div>
  </footer>
</body>
</html>
`;
}

/* ---------------- build ---------------- */
const files = (await readdir(join(SRC, "pages"))).filter((f) => f.endsWith(".mjs"));
const pages = [];
for (const f of files) {
  const mod = await import(join(SRC, "pages", f));
  pages.push(mod.default);
}
pages.sort((a, b) => a.navOrder - b.navOrder);

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });
await cp(join(SRC, "assets"), join(OUT, "assets"), { recursive: true });

for (const page of pages) {
  const dir = page.slug === "" ? OUT : join(OUT, page.slug);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "index.html"), layout(page, pages));
  console.log(`  ${page.slug === "" ? "/" : "/" + page.slug + "/"}  ${page.title.length} tegn tittel`);
}

/* sitemap */
const urls = pages.map((p) => {
  const loc = SITE_URL + (p.slug === "" ? "/" : `/${p.slug}/`);
  return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${BUILD_DATE}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${p.slug === "" ? "1.0" : "0.8"}</priority>\n  </url>`;
}).join("\n");
await writeFile(join(OUT, "sitemap.xml"),
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`);

await writeFile(join(OUT, "robots.txt"), IS_PREVIEW
? `User-agent: *
Disallow: /
`
: `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`);

/* GitHub Pages: ikke kjør Jekyll over output */
await writeFile(join(OUT, ".nojekyll"), "");

console.log(`\n✓ ${pages.length} sider bygget til docs/`);
console.log(`  SITE_URL = ${SITE_URL}`);
console.log(`  AdSense  = ${ADSENSE_ID || "(ikke satt — sett ADSENSE_ID for å aktivere)"}`);
