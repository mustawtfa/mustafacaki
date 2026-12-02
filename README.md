# Mustafa Çakı

The personal site for mustafacaki.com. Turkish is served at `/`. The other 15 localized homepages are listed in the language menu and sitemap.

## Local development

Use Node.js 20 or newer. The build has no package dependencies.

```sh
node build.mjs
python3 -m http.server 4173 --directory dist
```

Edit Turkish and English in `src/content.mjs` and the other translations in `src/locales.mjs`. The shared page templates are in `src/page.mjs`, and styles and browser scripts are in `site/assets/`. Image and font files are stored in `asset-source/` and decoded during the build. Run the build again to see source changes. Do not commit `dist/`.

## Cloudflare Pages

Connect this repository with Git integration and use `main` as the production branch.

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Root directory | Repository root |
| Build command | `node build.mjs` |
| Build output directory | `dist` |
| Custom domain | `mustafacaki.com` |

The hero is generated artwork inspired by the Orkhon Valley and the Göktürk monuments. The portrait and Vertex mark come from the official Vertex website. Instrument Serif and Manrope are distributed under their included SIL Open Font Licenses.
