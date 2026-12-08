// Which authorized.by environment the shop is wired to, and which parts of the integration it carries.
// Change, run `node _src/build.mjs`, commit and push (GitHub Pages needs a minute or two).

export const environments = {
  // certificateSite: where the badge links its certificates when loaded from that environment's entry script
  // ("app." -> "www.", see UrlService.init in frontend-badge) - the static JSON-LD must use the same host
  dev: { entry: 'https://app.dev.authorizedpartner.com/badge-integrator/entry/main.js', certificateSite: 'https://www.dev.authorizedpartner.com' },
  stage: { entry: 'https://app.stage.authorizedpartner.com/badge-integrator/entry/main.js', certificateSite: 'https://www.stage.authorizedpartner.com' },
  prod: { entry: 'https://app.authorizedpartner.com/badge-integrator/entry/main.js', certificateSite: 'https://www.authorizedpartner.com' },
};

export const config = {
  env: 'stage',
  siteUrl: 'https://odolha.github.io',
  language: 'de',
  // the static JSON-LD block of the integrator head snippet (frontend-app badge-integrator/script/snippet.ts)
  staticJsonLd: true,
  // the optional footer link to the shop certificate
  footerLink: true,
};
