// Builds the static test shop into the repository root. No dependencies: `node _src/build.mjs`.
import { mkdirSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { shop, brands, categories, products } from './catalog.mjs';
import { config, environments } from './config.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const env = environments[config.env];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const euro = n => n.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const json = obj => JSON.stringify(obj, null, 2).replace(/</g, '\\u003c');

/** GTIN-13 check digit for a 12 digit body */
const gtin13 = body => {
  const sum = [...body].reduce((acc, d, i) => acc + Number(d) * (i % 2 ? 3 : 1), 0);
  return body + ((10 - (sum % 10)) % 10);
};
products.forEach(p => {
  p.gtin = gtin13(p.gtin);
  (p.variants || []).forEach(v => (v.gtin = gtin13(v.gtin)));
});

const url = path => `${config.siteUrl}/${path}`;
const shopHost = new URL(config.siteUrl).hostname.replace(/^www\./, '');
const certificateUrl = `${env.certificateSite}/certificate/${config.language}/authorized-partner/${encodeURIComponent(shopHost)}`;

// ---- authorized.by integration (same output as frontend-app's snippet.ts, but for the configured environment) ----

const authorizedByHead = () => {
  if (!config.integration) {
    return '';
  }
  const entry = `<script type="application/javascript" data-authorizedby-entry src="${env.entry}"></script>`;
  if (!config.staticJsonLd) {
    return entry;
  }
  const block = {
    '@context': 'https://schema.org',
    // untyped, as snippet.ts writes it: the shop's own Organization markup stays the only organization
    '@id': `${certificateUrl}#shop`,
    url: config.siteUrl,
    subjectOf: {
      '@type': 'WebPage',
      '@id': certificateUrl,
      url: certificateUrl,
      publisher: { '@type': 'Organization', '@id': 'https://www.authorized.by/#organization', name: 'authorized.by', url: 'https://www.authorized.by' },
    },
  };
  return `<!-- authorized.by | head snippet -->\n<script type="application/ld+json">\n${json(block)}\n</script>\n${entry}`;
};

const authorizedByFooter = () => config.integration && config.footerLink
  ? `<a href="${certificateUrl}" rel="nofollow" data-authorizedby-certificate-link>Markenautorisierungen prüfen</a>`
  : '';

// ---- images ----

const productImage = (p, variant = 0) => {
  const b = brands[p.brand];
  const shades = ['#f4f6f8', '#eef2ee', '#f7f3ec'];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" role="img" aria-label="${esc(p.name)}">
  <rect width="600" height="600" fill="${shades[variant % shades.length]}"/>
  <circle cx="300" cy="260" r="170" fill="${b.color}" opacity="0.12"/>
  <text x="300" y="320" font-size="190" text-anchor="middle" fill="${b.color}" font-family="DejaVu Sans, Arial, sans-serif">${b.symbol}</text>
  <text x="300" y="500" font-size="34" text-anchor="middle" fill="#263238" font-family="Arial, sans-serif" font-weight="bold">${esc(b.name.toUpperCase())}</text>
  <text x="300" y="545" font-size="24" text-anchor="middle" fill="#546e7a" font-family="Arial, sans-serif">${esc(p.name)}${variant ? ` · Ansicht ${variant + 1}` : ''}</text>
</svg>`;
};

// ---- page shell ----

const shopJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': `${config.siteUrl}/#organization`, name: shop.name, legalName: shop.legalName, url: config.siteUrl,
      logo: url('assets/logo.svg'), address: { '@type': 'PostalAddress', streetAddress: shop.street, postalCode: shop.zip, addressLocality: shop.city, addressCountry: 'DE' } },
    { '@type': 'WebSite', '@id': `${config.siteUrl}/#website`, url: config.siteUrl, name: shop.name, publisher: { '@id': `${config.siteUrl}/#organization` } },
  ],
};

const page = ({ path, title, description, head = '', body, breadcrumb, type = 'website', image }) => {
  const canonical = url(path);
  const crumbs = breadcrumb ? `<nav class="crumbs" aria-label="Breadcrumb">${breadcrumb.map((c, i) => i < breadcrumb.length - 1 ? `<a href="/${c.path}">${esc(c.name)}</a>` : `<span>${esc(c.name)}</span>`).join(' / ')}</nav>` : '';
  const crumbsLd = breadcrumb ? `\n<script type="application/ld+json">\n${json({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumb.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: url(c.path) })) })}\n</script>` : '';
  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | ${esc(shop.name)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="de" href="${canonical}">
<link rel="alternate" hreflang="x-default" href="${canonical}">
<meta property="og:site_name" content="${esc(shop.name)}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
${image ? `<meta property="og:image" content="${url(image)}">\n` : ''}<link rel="icon" href="/assets/logo.svg">
<link rel="stylesheet" href="/assets/style.css">
<script type="application/ld+json">
${json(shopJsonLd)}
</script>${crumbsLd}
${head}
${authorizedByHead()}
</head>
<body>
<header class="top">
  <div class="bar">Kostenloser Versand ab 50 € · 30 Tage Rückgabe · Fachberatung ${esc(shop.phone)}</div>
  <div class="wrap head">
    <a class="logo" href="/"><img src="/assets/logo.svg" alt="" width="36" height="36"><span>${esc(shop.name)}</span></a>
    <form class="search" action="/suche.html" role="search"><input name="q" placeholder="Suche nach Produkten, Marken …" aria-label="Suche"><button>Suchen</button></form>
    <a class="cart" href="#" aria-label="Warenkorb">🛒 <span data-cart-count>0</span></a>
  </div>
  <nav class="wrap nav">${categories.map(c => `<a href="/kategorie/${c.slug}.html">${esc(c.name)}</a>`).join('')}<a href="/marken.html">Marken</a></nav>
</header>
<main class="wrap">
${crumbs}
${body}
</main>
<footer class="foot">
  <div class="wrap cols">
    <div><strong>${esc(shop.name)}</strong><p>${esc(shop.legalName)}<br>${esc(shop.street)}<br>${esc(shop.zip)} ${esc(shop.city)}</p></div>
    <div><strong>Service</strong><p><a href="/impressum.html">Impressum</a><br><a href="/datenschutz.html">Datenschutz</a><br><a href="/impressum.html#agb">AGB</a></p></div>
    <div><strong>Vertrauen</strong><p>Sichere Zahlung · Rechnungskauf<br>${authorizedByFooter()}</p></div>
  </div>
  <div class="wrap small">Testshop für die authorized.by-Integration (${esc(config.env)}). Keine echten Bestellungen.</div>
</footer>
<script src="/assets/shop.js" defer></script>
</body>
</html>
`;
};

// ---- building blocks ----

const card = p => `<article class="card">
  <a href="/produkt/${p.slug}.html"><img src="/assets/img/${p.slug}-1.svg" alt="${esc(p.name)}" loading="lazy" width="300" height="300"></a>
  <div class="brand">${esc(brands[p.brand].name)}</div>
  <h3><a href="/produkt/${p.slug}.html">${esc(p.name)}</a></h3>
  <div class="price">${p.oldPrice ? `<s>${euro(p.oldPrice)}</s> ` : ''}${euro(p.price)}</div>
</article>`;

const offer = p => ({ '@type': 'Offer', price: p.price.toFixed(2), priceCurrency: 'EUR', availability: 'https://schema.org/InStock', url: url(`produkt/${p.slug}.html`), seller: { '@id': `${config.siteUrl}/#organization` } });

const productMarkup = p => {
  const brand = { '@type': 'Brand', name: brands[p.brand].name };
  const images = [1, 2, 3].map(i => url(`assets/img/${p.slug}-${i}.svg`));
  if (p.markup === 'jsonld') {
    return { head: `<script type="application/ld+json">\n${json({ '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.text, sku: p.slug, gtin13: p.gtin, image: images, brand, offers: offer(p) })}\n</script>`, attrs: {} };
  }
  if (p.markup === 'group') {
    return { head: `<script type="application/ld+json">\n${json({ '@context': 'https://schema.org', '@type': 'ProductGroup', name: p.name, description: p.text, productGroupID: p.slug, brand, variesBy: 'https://schema.org/color',
      hasVariant: p.variants.map(v => ({ '@type': 'Product', name: `${p.name} - ${v.name}`, color: v.name, gtin13: v.gtin, image: images[0], offers: offer(p) })) })}\n</script>`, attrs: {} };
  }
  if (p.markup === 'og') {
    return { head: `<meta property="product:brand" content="${esc(brands[p.brand].name)}">\n<meta property="product:price:amount" content="${p.price.toFixed(2)}">\n<meta property="product:price:currency" content="EUR">\n<meta property="og:gtin13" content="${p.gtin}">`, attrs: {} };
  }
  if (p.markup === 'microdata') {
    return { head: '', attrs: { microdata: true } };
  }
  return { head: '', attrs: {} };
};

// ---- pages ----

const out = (path, content) => {
  const file = join(root, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
};

for (const dir of ['kategorie', 'produkt', 'assets/img']) {
  rmSync(join(root, dir), { recursive: true, force: true });
}

// images
for (const p of products) {
  [0, 1, 2].forEach(v => out(`assets/img/${p.slug}-${v + 1}.svg`, productImage(p, v)));
}
out('assets/logo.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1f4e3d"/><path d="M14 44 L26 20 L32 32 L38 20 L50 44" stroke="#f2c14e" stroke-width="6" fill="none" stroke-linejoin="round"/></svg>`);

// home
out('index.html', page({
  path: '', title: `${shop.name} - ${shop.claim}`, description: `${shop.claim}. Marken wie ${Object.values(brands).filter(b => b.authorized).map(b => b.name).join(', ')}.`,
  body: `<section class="hero"><div><h1>${esc(shop.claim)}</h1><p>Über 10 000 Artikel ab Lager - geprüfte Marken, schnelle Lieferung, ehrliche Beratung.</p><a class="btn" href="/kategorie/werkzeug.html">Jetzt entdecken</a></div></section>
<h2>Beliebte Kategorien</h2>
<div class="cats">${categories.map(c => `<a class="cat" href="/kategorie/${c.slug}.html"><strong>${esc(c.name)}</strong><span>${esc(c.intro)}</span></a>`).join('')}</div>
<h2>Bestseller</h2>
<div class="grid">${products.slice(0, 8).map(card).join('\n')}</div>`,
}));

// categories
for (const c of categories) {
  const items = products.filter(p => p.category === c.slug);
  out(`kategorie/${c.slug}.html`, page({
    path: `kategorie/${c.slug}.html`, title: c.name, description: c.intro,
    breadcrumb: [{ name: 'Startseite', path: '' }, { name: c.name, path: `kategorie/${c.slug}.html` }],
    head: `<script type="application/ld+json">\n${json({ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: items.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: url(`produkt/${p.slug}.html`) })) })}\n</script>`,
    body: `<h1>${esc(c.name)}</h1><p class="lead">${esc(c.intro)}</p>
<div class="toolbar">${items.length} Artikel · Sortieren nach: <select aria-label="Sortierung"><option>Beliebtheit</option><option>Preis aufsteigend</option></select></div>
<div class="grid">${items.map(card).join('\n')}</div>`,
  }));
}

// products
for (const p of products) {
  const b = brands[p.brand];
  const c = categories.find(x => x.slug === p.category);
  const m = productMarkup(p);
  const md = m.attrs.microdata;
  const variants = p.variants ? `<label class="variants">Farbe: <select data-variant>${p.variants.map(v => `<option value="${v.gtin}">${esc(v.name)}</option>`).join('')}</select></label>` : '';
  out(`produkt/${p.slug}.html`, page({
    path: `produkt/${p.slug}.html`, title: `${b.name} ${p.name}`, description: p.text, type: 'product', image: `assets/img/${p.slug}-1.svg`,
    breadcrumb: [{ name: 'Startseite', path: '' }, { name: c.name, path: `kategorie/${c.slug}.html` }, { name: p.name, path: `produkt/${p.slug}.html` }],
    head: m.head,
    body: `<div class="product"${md ? ' itemscope itemtype="https://schema.org/Product"' : ''}>
  <div class="gallery">
    <img class="main" src="/assets/img/${p.slug}-1.svg" alt="${esc(p.name)}" width="600" height="600"${md ? ' itemprop="image"' : ''}>
    <div class="thumbs">${[1, 2, 3].map(i => `<img src="/assets/img/${p.slug}-${i}.svg" alt="Ansicht ${i}" width="90" height="90" data-thumb>`).join('')}</div>
  </div>
  <div class="buy">
    <a class="brand" href="/marken.html#${p.brand}"${md ? ' itemprop="brand" itemscope itemtype="https://schema.org/Brand"' : ''}>${md ? `<span itemprop="name">${esc(b.name)}</span>` : esc(b.name)}</a>
    <h1${md ? ' itemprop="name"' : ''}>${esc(p.name)}</h1>
    <div class="meta">Art.-Nr. ${esc(p.slug)} · EAN <span data-gtin${md ? ' itemprop="gtin13"' : ''}>${p.gtin}</span></div>
    <div class="price big"${md ? ' itemprop="offers" itemscope itemtype="https://schema.org/Offer"' : ''}>${p.oldPrice ? `<s>${euro(p.oldPrice)}</s> ` : ''}${md ? `<meta itemprop="priceCurrency" content="EUR"><span itemprop="price" content="${p.price.toFixed(2)}">${euro(p.price)}</span>` : euro(p.price)}</div>
    <div class="vat">inkl. MwSt., zzgl. Versand</div>
    ${variants}
    <div class="stock">● Auf Lager - Lieferung in 1-3 Werktagen</div>
    <div class="qty"><input type="number" value="1" min="1" aria-label="Menge"><button class="btn" data-add-to-cart>In den Warenkorb</button></div>
    <ul class="usp"><li>30 Tage Rückgaberecht</li><li>Original-Herstellergarantie</li><li>Kauf auf Rechnung</li></ul>
    <div data-seal-slot class="seal-slot"></div>
  </div>
</div>
<section class="details">
  <h2>Beschreibung</h2><p${md ? ' itemprop="description"' : ''}>${esc(p.text)}</p>
  <h2>Technische Daten</h2><table>${Object.entries(p.specs).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</table>
</section>
<h2>Das könnte Ihnen auch gefallen</h2>
<div class="grid">${products.filter(x => x.category === p.category && x.slug !== p.slug).map(card).join('\n')}</div>`,
  }));
}

// brands, legal, search
out('marken.html', page({
  path: 'marken.html', title: 'Unsere Marken', description: 'Alle Marken bei Werkstatt & Garten.',
  breadcrumb: [{ name: 'Startseite', path: '' }, { name: 'Marken', path: 'marken.html' }],
  body: `<h1>Unsere Marken</h1><div class="cats">${Object.entries(brands).map(([k, b]) => `<div class="cat" id="${k}"><strong style="color:${b.color}">${b.symbol} ${esc(b.name)}</strong><span>${products.filter(p => p.brand === k).length} Artikel</span></div>`).join('')}</div>`,
}));
out('impressum.html', page({
  path: 'impressum.html', title: 'Impressum', description: 'Impressum',
  body: `<h1>Impressum</h1><p>${esc(shop.legalName)}<br>${esc(shop.street)}<br>${esc(shop.zip)} ${esc(shop.city)}<br>Telefon ${esc(shop.phone)}<br>E-Mail ${esc(shop.email)}</p><p>Dies ist ein Testshop ohne Geschäftsbetrieb.</p><h2 id="agb">AGB</h2><p>Es werden keine Bestellungen angenommen.</p>`,
}));
out('datenschutz.html', page({ path: 'datenschutz.html', title: 'Datenschutz', description: 'Datenschutzerklärung', body: '<h1>Datenschutz</h1><p>Dieser Testshop speichert nur den Warenkorbzähler lokal im Browser.</p>' }));
out('suche.html', page({ path: 'suche.html', title: 'Suche', description: 'Suche', body: `<h1>Suchergebnisse</h1><div class="grid">${products.map(card).join('\n')}</div>` }));
out('404.html', page({ path: '404.html', title: 'Seite nicht gefunden', description: '404', body: '<h1>Seite nicht gefunden</h1><p><a href="/">Zur Startseite</a></p>' }));

if (!existsSync(join(root, '.nojekyll'))) {
  writeFileSync(join(root, '.nojekyll'), '');
}
console.log(`built ${products.length} products, ${categories.length} categories for env=${config.env}`);
