# Werkstatt & Garten - authorized.by test shop

A small, realistic static shop (GitHub Pages, branch `auby`, https://odolha.github.io) to test the universal badge
integrator and the seals against a real, public URL.

- `_src/catalog.mjs` - shop data: brands, categories, products (GTINs get their check digit at build time).
  Product pages use different markup on purpose (`jsonld`, `group`, `microdata`, `og`, `none`) to exercise the
  badge's scraping. `Werkhaus` is a brand without authorization.
- `_src/config.mjs` - which environment (dev/stage/prod) the integrator entry script comes from, and whether the
  static JSON-LD head block and the footer certificate link are included.
- `assets/style.css`, `assets/shop.js` - hand-written; everything else is generated.

Build: `node _src/build.mjs`, then commit and push. Pages takes a minute or two to update.

The retailer behind it on dev is "Seal Test Shop GmbH" (website https://odolha.github.io), partnered with the test
brands Nordhammer, Gartenglück and Lumivolt. Seal placement (the integrator installation) is stored with the
retailer's badge configuration, not here.

On stage the retailer is "odolha" (company 14), partnered with Lego, OviBrand and "lapp" - LAPP, which made the shop a
PREMIUM partner, so the content seal shows on the LAPP cable's product page. `integration: false` in `config.mjs` builds
the shop without any authorized.by code, as a shop that has not added it yet.
