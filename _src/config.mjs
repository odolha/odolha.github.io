// Which authorized.by environment the shop is wired to, and which parts of the integration it carries.
// Change, run `node _src/build.mjs`, commit and push (GitHub Pages needs a minute or two).

export const environments = {
  // certificateSite: where that environment's certificate pages are canonical (the badge's @ids use it; its links
  // on authorizedpartner.com redirect there) - the static JSON-LD and the footer link must use the same host
  // ("app." -> "www.", see UrlService.init in frontend-badge) - the static JSON-LD must use the same host
  dev: { entry: 'https://app.dev.authorizedpartner.com/badge-integrator/entry/main.js', certificateSite: 'https://www.dev.authorized.by' },
  stage: { entry: 'https://app.stage.authorizedpartner.com/badge-integrator/entry/main.js', certificateSite: 'https://www.stage.authorized.by' },
  prod: { entry: 'https://app.authorizedpartner.com/badge-integrator/entry/main.js', certificateSite: 'https://www.authorized.by' },
};

export const config = {
  env: 'stage',
  siteUrl: 'https://odolha.github.io',
  language: 'de',
  // the authorized.by code at all (head snippet and footer link) - false: a shop that has not added it yet
  integration: false,
  // the static JSON-LD block of the integrator head snippet (frontend-app badge-integrator/script/snippet.ts)
  staticJsonLd: true,
  // the optional footer link to the shop certificate
  footerLink: true,
};
