# Mustafa Çakı

The bilingual personal site for mustafacaki.com. The Turkish homepage is at `/` and the English homepage is at `/en/`.

## Local development

Use Node.js 20 or newer. The build has no package dependencies.

```sh
node build.mjs
python3 -m http.server 4173 --directory dist
```

Edit both languages in `src/content.mjs`. The shared page templates are in `src/page.mjs`, and styles and browser scripts are in `site/assets/`. Image and font files are stored in `asset-source/` and decoded during the build. Run the build again to see source changes. Do not commit `dist/`.

## Cloudflare Pages

Connect this repository with Git integration and use `main` as the production branch.

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Root directory | Repository root |
| Build command | `node build.mjs` |
| Build output directory | `dist` |
| Custom domain | `mustafacaki.com` |

The editorial hero is generated artwork. The portrait and Vertex and Cortex marks come from their respective official websites. Instrument Serif and Manrope are distributed under their included SIL Open Font Licenses.
